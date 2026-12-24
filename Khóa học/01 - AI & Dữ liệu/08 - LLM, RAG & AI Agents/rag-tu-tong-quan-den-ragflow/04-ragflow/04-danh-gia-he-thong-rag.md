---
id: "rag-flow--16"
title: "Đánh giá hệ thống RAG"
description: "Sau bài này, người học có thể đo chất lượng truy xuất và câu trả lời, chẩn đoán lỗi thường gặp, rồi chọn cách cải thiện hệ thống RAG."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["rag", "ragflow", "danh-gia", "retrieval"]
objectives:
  - "Giải thích precision@k, recall@k và MRR bằng ví dụ tính tay."
  - "Phân biệt độ trung thực với ngữ cảnh và độ liên quan của câu trả lời."
  - "Thiết kế bộ câu hỏi kiểm thử bao quát các trường hợp có và không có đáp án."
  - "Chẩn đoán lỗi RAG và vận dụng overlap, reranking, hybrid search hoặc metadata để cải thiện."
prerequisites:
  - "Empty response, API, so sánh và ứng dụng"
assessment: true
---

# Đánh giá hệ thống RAG
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn đo riêng chất lượng tìm kiếm và chất lượng câu trả lời để biết hệ thống RAG sai ở đâu. Đánh giá có hệ thống giúp chọn đúng thay đổi, thay vì chỉ dựa vào cảm giác khi chat thử.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
RAG có nhiều khâu: phân tích tài liệu, chia chunk, embedding, truy xuất rồi sinh câu trả lời. Một câu trả lời kém có thể bắt nguồn từ bất kỳ khâu nào trong chuỗi này. Vì vậy, chỉ xem câu trả lời cuối cùng chưa đủ để chẩn đoán. Bài này nối tiếp phần RAGFlow, API và ứng dụng bằng một quy trình đánh giá có thể áp dụng cho cả nền tảng tích hợp lẫn pipeline tự xây.

## 2. Mục tiêu học tập
- [ ] Giải thích precision@k, recall@k và MRR bằng ví dụ tính tay.
- [ ] Phân biệt độ trung thực với ngữ cảnh và độ liên quan của câu trả lời.
- [ ] Thiết kế bộ câu hỏi kiểm thử bao quát các trường hợp có và không có đáp án.
- [ ] Chẩn đoán lỗi RAG và vận dụng overlap, reranking, hybrid search hoặc metadata để cải thiện.

## 3. Kiến thức cần chuẩn bị
Đọc [Empty response, API, so sánh và ứng dụng](./03-empty-response-api-so-sanh-va-ung-dung.md). Cần nhớ rằng retriever trả về các đoạn tài liệu, còn generator dùng câu hỏi và những đoạn đó để tạo câu trả lời. Citation giúp lần lại đoạn được dùng, nhưng có citation không tự động chứng minh câu trả lời đúng.

## 4. Thử đoán trước
1. Nếu retriever tìm thấy đúng một đoạn trong hai đoạn liên quan nhưng bỏ sót đoạn còn lại, chỉ số nào phản ánh phần bị bỏ sót?
2. Một câu trả lời có đúng chủ đề nhưng thêm khẳng định không được tài liệu hỗ trợ thì mắc vấn đề gì?
3. Nếu từ khóa hiếm không được tìm thấy bằng tìm kiếm ngữ nghĩa, cách tìm kiếm nào có thể bổ sung tín hiệu từ từ khóa?

## 5. Kiến thức cốt lõi

### 5.1. Đánh giá theo từng tầng
**Đánh giá truy xuất** (retrieval evaluation) kiểm tra những chunk nào được đưa vào ngữ cảnh. Ta cần biết các chunk liên quan có được tìm thấy, và chúng xuất hiện sớm đến đâu. **Đánh giá câu trả lời** (answer evaluation) kiểm tra nội dung sinh ra: có được ngữ cảnh hỗ trợ không, có trả lời đúng câu hỏi không. Hai tầng bổ sung cho nhau; điểm câu trả lời thấp không chỉ ra ngay nguyên nhân nếu không xem retrieval.

```mermaid
flowchart LR
A["Câu hỏi kiểm thử"] --> B["Đánh giá truy xuất"]
B --> C["Các chunk được tìm thấy"]
C --> D["Đánh giá câu trả lời"]
D --> E["Chẩn đoán và cải thiện"]
```

### 5.2. Precision@k và recall@k
Với một truy vấn, lập danh sách các chunk liên quan đã được xác định trước. **Precision@k** (độ chính xác trong top k) là tỷ lệ chunk liên quan trong k kết quả đầu tiên. **Recall@k** (độ bao phủ trong top k) là tỷ lệ chunk liên quan đã tìm thấy trên tổng số chunk liên quan đã biết.

$$\text{Precision@k} = \frac{\text{số chunk liên quan trong top k}}{k}$$

$$\text{Recall@k} = \frac{\text{số chunk liên quan trong top k}}{\text{tổng chunk liên quan đã biết}}$$

Ví dụ tính tay: một câu hỏi có bốn chunk liên quan đã gán nhãn. Trong ba kết quả đầu, có hai chunk liên quan. Precision@3 là $2/3$; recall@3 là $2/4 = 1/2$. Precision cho biết kết quả đầu có lẫn nhiều đoạn không liên quan không; recall cho biết đã bỏ sót bao nhiêu phần liên quan. Hai chỉ số này phụ thuộc cách xác định chunk liên quan và tập câu hỏi kiểm thử.

### 5.3. MRR và thứ hạng kết quả
**MRR** (mean reciprocal rank, trung bình nghịch đảo thứ hạng) đo vị trí của kết quả liên quan đầu tiên. Với một câu hỏi, reciprocal rank bằng $1/r$, trong đó $r$ là thứ hạng đầu tiên; nếu không tìm thấy kết quả liên quan thì giá trị bằng 0. MRR là trung bình các reciprocal rank trên nhiều câu hỏi.

Tính tay: kết quả liên quan đầu tiên xuất hiện ở hạng 2 thì reciprocal rank là $1/2$. Với hai câu hỏi, nếu hạng đầu tiên lần lượt là 2 và 1, MRR là $(1/2 + 1)/2 = 0.75$. MRR hữu ích khi người dùng cần thấy ít nhất một đoạn tốt thật sớm; nó không đo toàn bộ số đoạn liên quan được tìm thấy.

### 5.4. Độ trung thực và độ liên quan
**Độ trung thực với ngữ cảnh** (faithfulness) hỏi liệu các khẳng định trong câu trả lời có được những chunk đưa vào hỗ trợ hay không. **Độ liên quan** (relevance) hỏi câu trả lời có đáp đúng điều người dùng hỏi hay không. Một câu có thể liên quan nhưng thiếu trung thực nếu bịa thêm chi tiết; cũng có thể trung thực với tài liệu nhưng lạc đề.

| Tiêu chí | Câu hỏi kiểm tra | Dấu hiệu yếu |
|---|---|---|
| Độ trung thực | Mỗi khẳng định có căn cứ trong ngữ cảnh không? | Thêm nguyên nhân hoặc con số không có trong chunk |
| Độ liên quan | Câu trả lời có giải quyết câu hỏi không? | Chép thông tin đúng nhưng không trả lời điều được hỏi |
| Truy xuất | Chunk cần thiết có nằm trong kết quả không? | Thiếu đoạn chứa định nghĩa hoặc điều kiện quan trọng |

### 5.5. Bộ câu hỏi kiểm thử
**Bộ câu hỏi kiểm thử** (evaluation set) là tập câu hỏi kèm thông tin tham chiếu để so sánh các phiên bản hệ thống. Với mỗi câu, nên lưu đáp án kỳ vọng hoặc các ý bắt buộc, chunk liên quan đã gán nhãn, và trường hợp câu hỏi không có căn cứ trong tài liệu. Bao gồm câu hỏi diễn đạt khác từ khóa tài liệu, câu hỏi cần kết hợp nhiều đoạn, câu hỏi về điều kiện/ngoại lệ, và câu ngoài phạm vi.

Giữ nguyên cùng bộ câu hỏi khi so sánh cấu hình giúp phép so sánh có ý nghĩa. Có thể bổ sung câu hỏi mới từ lỗi thực tế, nhưng cần tránh chỉ thêm các câu mà phiên bản mới làm tốt. Tách một phần câu hỏi để xem lại sau khi tinh chỉnh giúp hạn chế việc tối ưu quá sát tập quen thuộc.

### 5.6. Lỗi và hướng cải thiện
Chunk quá to có thể chứa nhiều chủ đề làm kết quả kém tập trung; chunk quá nhỏ có thể mất quan hệ giữa điều kiện và kết luận. Truy xuất sai đưa nhầm đoạn vào prompt; khi thiếu căn cứ, mô hình có thể bịa thông tin hoặc trả lời chắc chắn quá mức.

| Dấu hiệu | Hướng thử nghiệm | Cần kiểm tra lại |
|---|---|---|
| Mất ý ở ranh giới chunk | Tăng **overlap** (phần chồng lấn giữa chunk) vừa phải | Đo lại độ nhiễu và số chunk trùng ý |
| Kết quả phù hợp nằm sâu | Dùng **reranking** (xếp hạng lại) sau bước lấy ứng viên | Kiểm tra thứ hạng kết quả liên quan |
| Bỏ sót mã, tên hoặc cụm từ hiếm | Kết hợp **hybrid search** (tìm kiếm lai ngữ nghĩa và từ khóa) | Đối chiếu recall và chất lượng top k |
| Nhầm tài liệu cùng chủ đề | Lọc theo **metadata** (siêu dữ liệu) như loại tài liệu hoặc phiên bản | Đảm bảo metadata đúng và bộ lọc không loại nhầm |

## 6. Giải thích chi tiết
Các chỉ số truy xuất là cách nhìn vào một danh sách đã xếp hạng, không phải phán quyết tuyệt đối về trải nghiệm. Precision@k có thể giảm khi tăng k vì mẫu số tăng và các kết quả sau có thể không liên quan. Recall@k thường tăng hoặc giữ nguyên khi k tăng, nhưng đưa quá nhiều chunk vào ngữ cảnh có thể làm prompt nhiễu và tăng chi phí. Vì thế, hãy chọn k theo nhu cầu và đánh giá cả retrieval lẫn câu trả lời.

Khi gán nhãn, xác định rõ thế nào là liên quan. Một chunk có thể chứa một phần đáp án nhưng không đủ điều kiện hoặc ngoại lệ. Tùy mục tiêu, người đánh giá có thể đánh dấu liên quan một phần hoặc ghi chú mức độ đủ dùng. Quan trọng là quy ước nhất quán giữa các câu và người đánh giá.

> [!TIP] Giữ bộ chuẩn
> Lưu câu hỏi, chunk liên quan và lý do gán nhãn cạnh nhau. Khi thay đổi parser, chunking hay retriever, chạy lại cùng bộ câu hỏi và xem các trường hợp cải thiện lẫn thoái lui.

> [!WARNING] Đừng gộp điểm
> Một điểm tổng hợp cao có thể che một lỗi nghiêm trọng, như câu hỏi ngoài phạm vi vẫn được trả lời bịa đặt. Hãy phân nhóm câu hỏi và xem ví dụ lỗi cụ thể trước khi kết luận.

Câu hỏi ngoài phạm vi cần được kiểm tra riêng. Nếu hệ thống dùng empty response để báo không tìm thấy thông tin, hãy xác nhận hành vi đó xảy ra khi ngữ cảnh không đủ và không chặn nhầm câu có đáp án. Citation nên dẫn tới nội dung thực sự hỗ trợ câu trả lời, thay vì chỉ tới tài liệu gần chủ đề.

Mỗi thay đổi cần có giả thuyết. Nếu chunk quá nhỏ làm mất định nghĩa kèm điều kiện, thử tăng kích thước hoặc overlap; nếu đoạn đúng có trong ứng viên nhưng xếp hạng thấp, thử reranking; nếu từ khóa chính xác bị bỏ qua, thử hybrid search; nếu tài liệu nhầm phiên bản, kiểm tra metadata và bộ lọc. Không nên thay nhiều yếu tố cùng lúc, vì khi kết quả đổi sẽ khó biết nguyên nhân.

## 7. Ví dụ minh họa
Giả sử nhóm xây chatbot hỏi đáp quy định nghỉ phép. Một câu hỏi kiểm thử là “Nhân viên cần báo trước bao lâu khi nghỉ phép?” Nhóm đã gán nhãn hai chunk liên quan: một đoạn quy định thời hạn, một đoạn nêu ngoại lệ. Retriever trả về ba chunk đầu: đoạn thời hạn ở hạng 1, một chunk không liên quan ở hạng 2, đoạn ngoại lệ ở hạng 3.

1. Tính precision@3: có hai chunk liên quan trên ba kết quả, nên bằng $2/3$.
2. Tính recall@3: đã tìm được cả hai chunk liên quan trên tổng hai chunk, nên bằng $2/2 = 1$.
3. Tính reciprocal rank: kết quả liên quan đầu tiên ở hạng 1, nên bằng $1/1 = 1$. Nếu chỉ câu hỏi này trong tập, MRR bằng 1.
4. Đọc câu trả lời và kiểm tra hai tiêu chí. Nếu câu trả lời nêu đúng thời hạn nhưng bỏ ngoại lệ, có thể liên quan và được hỗ trợ một phần, nhưng chưa đủ ý. Nếu nêu thêm một thời hạn khác không có trong hai chunk, độ trung thực thấp.
5. Chọn hành động: vì chunk ngoại lệ đã xuất hiện ở top 3, xem prompt và tổng hợp câu trả lời; nếu đoạn này bị đẩy xuống dưới trong nhiều câu, thử reranking. Sau thay đổi, chạy lại cả câu này lẫn câu hỏi ngoài phạm vi.

## 8. Thực hành
Tự tạo một câu hỏi dựa trên tài liệu bạn có và đánh dấu ba chunk liên quan. Giả sử top 4 của retriever gồm hai chunk liên quan, chunk liên quan đầu tiên ở hạng 2. Viết câu trả lời dự kiến, rồi đánh giá xem mỗi khẳng định có căn cứ và có trả lời đúng trọng tâm không.

- [ ] Tính precision@4 và recall@4.
- [ ] Tính reciprocal rank của câu hỏi.
- [ ] Ghi một lỗi có thể xảy ra nếu chunk bị cắt mất điều kiện.
- [ ] Chọn một cải thiện phù hợp và nêu chỉ số hoặc ví dụ cần kiểm tra lại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Precision@4 = $2/4 = 1/2$. Recall@4 = $2/3$. Reciprocal rank = $1/2$, vì chunk liên quan đầu tiên ở hạng 2. Nếu điều kiện bị cắt, câu trả lời có thể khái quát quá mức; thử điều chỉnh chunk hoặc overlap rồi xem chunk liên quan có được tìm thấy đầy đủ và câu trả lời có giữ điều kiện không.

</details>

## 9. Những lỗi thường gặp
- **Nhầm precision@k với recall@k** — precision tính tỷ lệ đúng trong k kết quả; recall tính phần đã tìm thấy trên tổng số liên quan.
- **Nhầm MRR với độ bao phủ** — MRR ưu tiên vị trí kết quả liên quan đầu tiên, không cho biết đã tìm đủ mọi chunk.
- **Nhầm citation với độ trung thực** — citation cần hỗ trợ khẳng định cụ thể; có dẫn nguồn không bảo đảm câu trả lời không thêm ý.
- **Nhầm điểm retrieval với điểm câu trả lời** — tìm đúng chunk không bảo đảm mô hình tổng hợp đúng; câu trả lời kém cũng có thể do truy xuất thiếu.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích precision@k và recall@k bằng một ví dụ không dùng công thức.
2. Vì sao cần nhìn vị trí kết quả đầu tiên khi đánh giá retriever?
3. Nêu khác biệt giữa câu trả lời liên quan và câu trả lời trung thực với ngữ cảnh.
4. Chọn một lỗi RAG bạn đã gặp và mô tả cách kiểm tra liệu một thay đổi có thực sự cải thiện lỗi đó.

## 11. Câu hỏi ôn tập

### Câu 1
Một truy vấn có ba chunk liên quan đã gán nhãn. Trong top 4, retriever trả về hai chunk liên quan. Recall@4 là bao nhiêu?

A. $2/4$  
B. $3/4$  
C. $2/3$  
D. $4/3$  

**Đáp án:** C. **Giải thích:** Recall chia số chunk liên quan tìm thấy cho tổng chunk liên quan đã biết, tức $2/3$.

### Câu 2
MRR của một câu hỏi là bao nhiêu nếu chunk liên quan đầu tiên xuất hiện ở hạng 4?

A. $1/4$  
B. $4/1$  
C. $1/2$  
D. $0$  

**Đáp án:** A. **Giải thích:** Reciprocal rank là nghịch đảo thứ hạng đầu tiên, nên bằng $1/4$.

### Câu 3
Câu trả lời diễn đạt đúng chủ đề câu hỏi nhưng thêm một khẳng định không có trong các chunk được đưa vào. Tiêu chí nào bị ảnh hưởng trực tiếp nhất?

A. Độ liên quan  
B. Độ trung thực với ngữ cảnh  
C. Số lượng dataset  
D. Định dạng citation  

**Đáp án:** B. **Giải thích:** Khẳng định không có căn cứ làm giảm độ trung thực, dù câu trả lời vẫn có thể liên quan.

### Câu 4
Nhóm muốn tìm lỗi do hệ thống bỏ sót tên sản phẩm hiếm nhưng kết quả ngữ nghĩa gần đúng. Cách cải thiện nào phù hợp để thử?

A. Tăng độ dài câu trả lời mặc định  
B. Bỏ metadata khỏi mọi tài liệu  
C. Kết hợp tìm kiếm ngữ nghĩa với tìm theo từ khóa  
D. Cho mô hình tự suy luận khi thiếu ngữ cảnh  

**Đáp án:** C. **Giải thích:** Hybrid search bổ sung tín hiệu khớp từ khóa, hữu ích với tên hoặc mã hiếm; cần đo lại để xác nhận.

### Câu 5
Trong một bộ câu hỏi, retriever tìm thấy 3 chunk liên quan trong top 5; tổng cộng có 4 chunk liên quan. Tính precision@5 và recall@5. (chọn nhiều)

A. Precision@5 bằng $3/5$.  
B. Recall@5 bằng $3/4$.  
C. Recall@5 bằng $3/5$.  
D. Precision@5 bằng $3/4$.  

**Đáp án:** A, B. **Giải thích:** Precision dùng k làm mẫu số; recall dùng tổng số chunk liên quan đã biết.

### Câu 6
Đúng hay sai: Nếu tăng k thì mọi câu trả lời cuối cùng chắc chắn trung thực hơn vì có thêm chunk làm ngữ cảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thêm chunk có thể tăng độ bao phủ nhưng cũng thêm nhiễu; cần đánh giá câu trả lời thực tế.

### Câu 7
Hãy nêu hai tiêu chí khác nhau để đánh giá câu trả lời RAG, và giải thích ngắn gọn mỗi tiêu chí.

**Đáp án:** Độ trung thực kiểm tra các khẳng định có được ngữ cảnh hỗ trợ không. Độ liên quan kiểm tra câu trả lời có giải quyết đúng câu hỏi không.

## 12. Tóm tắt kiến thức
- Đánh giá retrieval và câu trả lời riêng giúp khoanh vùng lỗi theo từng tầng.
- Precision@k đo tỷ lệ kết quả liên quan trong top k; recall@k đo phần liên quan đã tìm thấy.
- MRR phản ánh thứ hạng của kết quả liên quan đầu tiên.
- Độ trung thực với ngữ cảnh và độ liên quan là hai tiêu chí câu trả lời khác nhau.
- Bộ câu hỏi kiểm thử cần có trường hợp đa dạng, kể cả câu ngoài phạm vi.
- Overlap, reranking, hybrid search và metadata là các hướng thử nghiệm; luôn đánh giá lại sau thay đổi.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow.
- Information Retrieval: Implementing and Evaluating Search Engines.
- Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.
- Precision at k, recall at k, mean reciprocal rank, faithfulness và answer relevance.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: RAGFlow và đánh giá](./05-on-tap-ragflow-va-danh-gia.md) để hệ thống hóa các khái niệm và tự kiểm tra khả năng áp dụng.
