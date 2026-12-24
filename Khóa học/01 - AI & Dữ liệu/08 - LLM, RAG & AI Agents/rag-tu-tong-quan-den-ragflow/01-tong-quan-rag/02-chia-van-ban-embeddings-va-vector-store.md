---
id: "rag-flow--02"
title: "Chia văn bản, embeddings và vector store"
description: "Giải thích cách chia tài liệu thành chunks, biến chúng thành embeddings và truy xuất nội dung liên quan bằng vector store."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "embeddings", "vector-store"]
objectives:
  - "Giải thích vai trò của chia văn bản trong pipeline RAG."
  - "Mô tả cách embeddings biểu diễn ngữ nghĩa và cách similarity search tìm đoạn liên quan."
  - "So sánh vai trò cơ bản của FAISS và Chroma trong lưu trữ, truy xuất vector."
  - "Vận dụng quy trình chia đoạn, nhúng và truy xuất để thiết kế một ví dụ hỏi đáp."
prerequisites:
  - "RAG là gì và mô hình ngôn ngữ trong hệ thống RAG"
assessment: true
---

# Chia văn bản, embeddings và vector store
> [!SUMMARY] Tóm tắt nhanh
> Tài liệu dài cần được chia thành các đoạn phù hợp, chuyển thành biểu diễn số và lưu để tìm lại theo ý nghĩa. Ba bước này tạo nền cho việc đưa đúng ngữ cảnh vào hệ thống RAG.

## 1. Tổng quan
Ở bài [RAG là gì và mô hình ngôn ngữ trong hệ thống RAG](./01-rag-la-gi-va-mo-hinh-ngon-ngu-trong-he-thong-rag.md), ta đã thấy RAG cần tìm thông tin trước khi mô hình tạo câu trả lời. Nhưng một tài liệu dài không phải lúc nào cũng có thể đưa nguyên khối vào mô hình hoặc tìm kiếm hiệu quả. Hệ thống thường chia tài liệu thành các đoạn, biến từng đoạn thành vector biểu diễn ý nghĩa, rồi tổ chức chúng trong một nơi có thể truy xuất. Bài này tập trung vào các khâu ấy; cách kết nối thành chuỗi hỏi đáp sẽ được thực hành ở [Ví dụ hệ thống hỏi đáp và chuỗi RetrievalQA](./03-vi-du-he-thong-hoi-dap-va-chuoi-retrievalqa.md).

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của chia văn bản trong pipeline RAG.
- [ ] Mô tả cách embeddings biểu diễn ngữ nghĩa và cách similarity search tìm đoạn liên quan.
- [ ] So sánh vai trò cơ bản của FAISS và Chroma trong lưu trữ, truy xuất vector.
- [ ] Vận dụng quy trình chia đoạn, nhúng và truy xuất để thiết kế một ví dụ hỏi đáp.

## 3. Kiến thức cần chuẩn bị
Đọc [RAG là gì và mô hình ngôn ngữ trong hệ thống RAG](./01-rag-la-gi-va-mo-hinh-ngon-ngu-trong-he-thong-rag.md) để nhớ rằng RAG kết hợp khâu truy xuất với mô hình sinh. Hai khái niệm cần nhớ: truy vấn là câu hỏi người dùng gửi vào; ngữ cảnh là thông tin được tìm thấy để hỗ trợ mô hình trả lời. Trong bài này, “đoạn” chỉ một phần văn bản được xử lý như một đơn vị truy xuất.

## 4. Thử đoán trước
1. Vì sao chia tài liệu thành nhiều đoạn có thể giúp tìm thông tin tốt hơn?
2. Nếu hai câu dùng từ khác nhau nhưng cùng nói một ý, tìm kiếm theo ý nghĩa có thể giúp gì?
3. Vector store lưu câu trả lời đã tạo hay lưu biểu diễn của các đoạn tài liệu?

## 5. Kiến thức cốt lõi

### 5.1. Chia văn bản thành chunks
**Text splitting** (chia văn bản) là quá trình chia tài liệu dài thành các đoạn nhỏ, thường gọi là **chunks** (đoạn văn bản). Thay vì coi cả cuốn hướng dẫn như một đơn vị, hệ thống tách nó thành những phần có thể xử lý và tìm lại riêng. Cách này giảm độ phức tạp khi xử lý dữ liệu, có thể tăng hiệu quả truy xuất vì kết quả tập trung hơn, và giúp nội dung phù hợp với giới hạn độ dài ngữ cảnh của mô hình ngôn ngữ.

Chunk quá lớn có thể chứa nhiều chủ đề, khiến kết quả truy xuất kém tập trung và tốn chỗ khi đưa vào ngữ cảnh. Chunk quá nhỏ có thể làm mất mối liên hệ giữa câu giải thích và điều kiện đi kèm. Vì vậy việc chia cần giữ được đơn vị ý nghĩa: chẳng hạn tiêu đề cùng phần giải thích thuộc về nhau. Có thể chồng lấn một phần giữa các chunk để giảm nguy cơ cắt đôi ý, nhưng điều đó cũng làm tăng nội dung trùng lặp trong chỉ mục.

### 5.2. Embeddings biểu diễn ý nghĩa
**Embedding** (vector nhúng) là biểu diễn một đoạn văn bản dưới dạng một dãy số. Mô hình embedding chuyển văn bản thành vector sao cho những nội dung có ý nghĩa gần nhau thường được đặt gần nhau theo một phép đo trong không gian vector. Đây là biểu diễn số học để máy tính so sánh; bản thân vector không phải câu tóm tắt và thường không thể đọc như văn bản thông thường.

Cần dùng cùng cách biểu diễn tương thích cho tài liệu và truy vấn. Nếu vector được tạo từ hai mô hình hoặc cấu hình không tương thích, khoảng cách giữa chúng có thể không có ý nghĩa. Embedding cũng không “hiểu” chắc chắn mọi sắc thái: chất lượng phụ thuộc mô hình, ngôn ngữ, dữ liệu và cách chuẩn bị văn bản.

### 5.3. Similarity search và document retrieval
**Similarity search** (tìm kiếm tương đồng) so sánh vector của truy vấn với vector của các đoạn đã lưu, rồi xếp hạng các đoạn gần nhất theo một thước đo. **Document retrieval** (truy xuất tài liệu) là bước lấy những đoạn phù hợp từ kho để làm ngữ cảnh cho mô hình. Tìm được đoạn tương tự không đồng nghĩa đoạn đó chắc chắn trả lời đầy đủ câu hỏi; hệ thống vẫn cần đánh giá kết quả và có thể cần kết hợp tìm kiếm từ khóa hoặc sắp xếp lại.

Ví dụ tính tay để hiểu trực giác: coi hai vector đồ chơi là $q=(1,0)$ và $a=(0.9,0.1)$, còn $b=(0,1)$. Nếu dùng độ tương đồng cosine, $q$ và $a$ gần hướng nhau hơn $q$ và $b$. Đây chỉ là ví dụ hình học tính tay, không phải điểm đo của một mô hình embedding thật.

### 5.4. Vector store, FAISS và Chroma
**Vector store** (kho vector) là thành phần lưu vector cùng dữ liệu liên kết như nội dung đoạn và metadata, đồng thời hỗ trợ tìm kiếm vector. **Vector database** (cơ sở dữ liệu vector) thường nhấn mạnh khả năng lưu trữ và truy vấn vector như một hệ thống dữ liệu. Trong cách nói phổ thông, các tên gọi này đôi khi được dùng gần nghĩa, nhưng thư viện tìm kiếm và cơ sở dữ liệu đầy đủ không nhất thiết có cùng phạm vi tính năng.

FAISS là viết tắt của Facebook AI Similarity Search, thư viện tìm kiếm vector do Meta AI phát triển. Nó hỗ trợ tìm các vector tương tự với hiệu suất cao, dùng để truy xuất đoạn liên quan và có thể xử lý hiệu quả tập dữ liệu lớn tùy cấu hình. Chroma là một vector database phổ biến trong ứng dụng AI và RAG; nó lưu embeddings, hỗ trợ truy xuất theo ngữ nghĩa và tích hợp với framework như LangChain. Bảng dưới đây chỉ so sánh vai trò khái quát, không phải bảng xếp hạng hiệu năng.

| Thành phần | Vai trò thường gặp | Điều cần lưu ý |
|---|---|---|
| FAISS | Thư viện tìm kiếm vector tương tự; có thể dùng làm lõi truy xuất | Tự nó không đồng nghĩa với một dịch vụ cơ sở dữ liệu quản trị đầy đủ |
| Chroma | Lưu embeddings và dữ liệu liên quan, hỗ trợ truy xuất ngữ nghĩa | Cách triển khai và tính năng cụ thể phụ thuộc cấu hình, phiên bản |
| LangChain | Kết nối loader, splitter, embeddings, vector store và retriever | Là framework điều phối, không phải mô hình embedding |

### 5.5. Dòng chảy tổng quát

```mermaid
flowchart LR
A["Tài liệu"] --> B["Chia thành chunks"]
B --> C["Tạo embeddings"]
C --> D["Lưu vector và nội dung"]
E["Truy vấn"] --> F["Tạo embedding truy vấn"]
F --> G["Similarity search"]
D --> G
G --> H["Các đoạn làm ngữ cảnh"]
```

Quy trình có hai thời điểm. Khi chuẩn bị dữ liệu, tài liệu được chia, nhúng và lưu. Khi hỏi, truy vấn cũng được nhúng theo cách tương thích, đem so với vector đã lưu, rồi lấy các đoạn phù hợp. Các đoạn ấy mới được chuyển tiếp làm ngữ cảnh cho mô hình sinh.

## 6. Giải thích chi tiết
Lý do không nhúng nguyên tài liệu là vì truy xuất cần trả về phần liên quan cụ thể. Nếu một tài liệu hướng dẫn có mục cài đặt, cấu hình và xử lý lỗi, câu hỏi về cài đặt không nên kéo theo toàn bộ tài liệu. Chia đoạn làm đơn vị tìm kiếm nhỏ hơn; mô hình nhận được ngữ cảnh sát câu hỏi hơn và có thể dành phần ngữ cảnh còn lại cho các đoạn hữu ích khác.

Kích thước đoạn nên dựa vào cấu trúc tài liệu và mục tiêu hỏi đáp. Với tài liệu có tiêu đề, bảng và danh sách, nên giữ tiêu đề hoặc thông tin ngữ cảnh gắn với phần nội dung tương ứng. Hãy kiểm tra các trường hợp đoạn bị cụt giữa câu, mất tiêu đề, hoặc chứa nhiều chủ đề. Metadata như tên tệp, tiêu đề mục hay trang có thể giúp hiển thị nguồn và lọc kết quả, nhưng metadata không thay thế nội dung đoạn.

> [!TIP] Chọn ranh giới
> Bắt đầu từ ranh giới tự nhiên như đoạn văn, tiêu đề hoặc mục danh sách. Sau đó xem thử một số chunk để xác nhận chúng có thể hiểu được khi đứng riêng.

Similarity search chủ yếu xếp hạng mức gần nhau theo vector. Nó hữu ích khi người dùng diễn đạt khác từ ngữ trong tài liệu, nhưng có thể bỏ qua một mã định danh hoặc cụm từ chính xác. Ngược lại, tìm kiếm từ khóa có thể bắt đúng chuỗi nhưng bỏ lỡ cách diễn đạt đồng nghĩa. Trong các hệ thống thực tế, hai cách có thể bổ trợ nhau; các bài sau sẽ đi sâu hơn vào pipeline và đánh giá.

> [!WARNING] Không bảo đảm đúng
> Đoạn đứng đầu theo độ tương đồng chỉ là ứng viên truy xuất. Nếu tài liệu không có câu trả lời hoặc truy vấn mơ hồ, hệ thống vẫn có thể lấy đoạn không đủ liên quan. Cần kiểm thử với câu hỏi thực tế và thiết kế cách xử lý khi không có ngữ cảnh phù hợp.

> [!NOTE] Phạm vi công cụ
> FAISS tập trung vào tìm kiếm similarity trên vector. Chroma cung cấp cách lưu trữ và truy xuất embeddings trong ứng dụng. Việc lựa chọn còn phụ thuộc môi trường, cách triển khai và yêu cầu vận hành; không nên kết luận công cụ nào luôn nhanh hơn nếu chưa đo trên dữ liệu và phần cứng cụ thể.

## 7. Ví dụ minh họa
Giả sử một trung tâm đào tạo có tài liệu quy định: “Học viên được đổi lịch trước buổi học ít nhất hai ngày. Yêu cầu gửi qua cổng hỗ trợ.” Người học hỏi: “Tôi muốn dời buổi học thì phải báo khi nào?”

1. **Chia tài liệu:** Tách quy định này thành chunk giữ cả điều kiện thời gian và kênh gửi yêu cầu. Lý do: hai ý cùng cần thiết để trả lời, không nên tách khiến một đoạn chỉ còn “hai ngày” mà mất điều kiện.
2. **Tạo embeddings:** Dùng mô hình embedding biến chunk thành vector. Khi có câu hỏi, dùng cùng mô hình và cấu hình tương thích để tạo vector truy vấn.
3. **Tìm tương đồng:** So vector truy vấn với vector các chunk. Dù câu hỏi dùng “dời buổi học” thay cho “đổi lịch”, nội dung gần nghĩa có cơ hội được xếp hạng cao.
4. **Truy xuất ngữ cảnh:** Lấy chunk quy định và chuyển cho mô hình. Mô hình có thể trả lời rằng cần báo trước ít nhất hai ngày qua cổng hỗ trợ, dựa trên đoạn được cung cấp.
5. **Kiểm tra:** Nếu chunk bị cắt mất cụm “ít nhất”, câu trả lời có thể sai mức yêu cầu. Vì vậy cần xem cả chất lượng chunk lẫn kết quả truy xuất, không chỉ kiểm tra vector đã được tạo.

## 8. Thực hành
**Đề bài:** Tự thiết kế cách chia và truy xuất cho một trang hướng dẫn có ba mục: tạo tài khoản, đổi mật khẩu và khôi phục mật khẩu. Người dùng hỏi “Tôi quên mật khẩu thì làm sao vào lại?”. Không cần chạy mã hay đo điểm.

- [ ] Chọn ranh giới chunk sao cho mỗi đoạn có tiêu đề hoặc ngữ cảnh cần thiết.
- [ ] Nêu nội dung nào sẽ được biến thành embedding.
- [ ] Mô tả cách biến truy vấn thành vector và tìm chunk liên quan.
- [ ] Nêu một lỗi có thể xảy ra nếu chunk quá nhỏ hoặc mất tiêu đề.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể tạo một chunk cho mục khôi phục mật khẩu, giữ tiêu đề cùng các bước thực hiện. Hệ thống tạo embedding cho chunk này và cho câu hỏi, sau đó tìm các vector gần nhau để truy xuất hướng dẫn khôi phục. Nếu tách riêng từng bước mà bỏ tiêu đề, đoạn như “nhấn nút tiếp tục” có thể không rõ đang nói về khôi phục hay đổi mật khẩu. Kết quả truy xuất nên được kiểm tra để chắc rằng nó chứa hướng dẫn cần thiết.

</details>

## 9. Những lỗi thường gặp
- **Nhầm chunk với embedding** — chunk là văn bản; embedding là vector số được tạo từ văn bản ấy.
- **Nhầm vector store với mô hình embedding** — mô hình tạo vector; vector store lưu và hỗ trợ tìm kiếm chúng.
- **Nhầm similarity với độ đúng** — gần nhau theo phép đo không bảo đảm đoạn trả lời câu hỏi đầy đủ.
- **Nhầm FAISS với một cơ sở dữ liệu quản trị đầy đủ** — FAISS là thư viện tìm kiếm vector; cần xem các thành phần khác nếu cần lưu metadata, quản trị hoặc vận hành dịch vụ.

## 10. Giải thích bằng lời của bạn
1. Vì sao tài liệu dài thường cần được chia thành chunks trước khi truy xuất?
2. Hãy giải thích embedding bằng một câu không dùng từ “vector”.
3. Nêu một điểm mạnh và một giới hạn của similarity search.
4. Phân biệt vai trò của FAISS và Chroma trong một hệ thống RAG.

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của text splitting trong RAG là gì?

A. Chia tài liệu thành đơn vị nhỏ hơn để xử lý và truy xuất phù hợp hơn  
B. Xóa metadata để vector không bị ảnh hưởng bởi tên tệp  
C. Biến mọi tài liệu thành câu trả lời hoàn chỉnh trước khi có truy vấn  
D. Làm cho mô hình ngôn ngữ không còn giới hạn ngữ cảnh  

**Đáp án:** A. **Giải thích:** Chia đoạn giúp giảm độ phức tạp, hỗ trợ truy xuất tập trung và phù hợp giới hạn ngữ cảnh; nó không xóa metadata hay loại bỏ giới hạn mô hình.

### Câu 2
Embedding của một đoạn văn bản thường được hiểu là gì?

A. Một bản sao nguyên văn được lưu ở định dạng nén  
B. Một dãy số biểu diễn đặc trưng ngữ nghĩa để có thể so sánh  
C. Một câu trả lời do mô hình sinh tự động  
D. Một danh sách từ khóa được sắp xếp theo bảng chữ cái  

**Đáp án:** B. **Giải thích:** Embedding là biểu diễn số của văn bản; nó không phải bản sao văn bản, câu trả lời hay chỉ mục từ khóa thông thường.

### Câu 3
Similarity search dùng vector truy vấn chủ yếu để làm gì?

A. Tạo thêm nội dung mới vào tài liệu gốc  
B. Đo dung lượng lưu trữ của từng tệp  
C. Xếp hạng các vector đã lưu theo độ gần với vector truy vấn  
D. Chọn mô hình ngôn ngữ có cửa sổ ngữ cảnh lớn nhất  

**Đáp án:** C. **Giải thích:** Tìm kiếm tương đồng so sánh vector truy vấn với vector đã lưu để tìm các đoạn ứng viên; các lựa chọn còn lại mô tả nhiệm vụ khác.

### Câu 4
Phát biểu nào mô tả đúng vai trò thường gặp của FAISS và Chroma? (chọn nhiều)

A. FAISS là thư viện tìm kiếm vector tương tự, có thể dùng trong truy xuất  
B. Chroma là mô hình ngôn ngữ dùng để viết câu trả lời cuối cùng  
C. Chroma hỗ trợ lưu embeddings và truy xuất theo ngữ nghĩa  
D. FAISS và Chroma đều là tên của thuật toán chia đoạn văn bản  

**Đáp án:** A, C. **Giải thích:** FAISS hỗ trợ tìm kiếm vector; Chroma lưu embeddings và hỗ trợ truy xuất. Hai công cụ này không phải mô hình sinh hay thuật toán chia đoạn.

### Câu 5
Đúng hay sai: đoạn có vector gần truy vấn nhất luôn chứa câu trả lời chính xác và đầy đủ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Độ tương đồng chỉ giúp xếp hạng ứng viên; đoạn có thể thiếu thông tin hoặc không thật sự trả lời câu hỏi.

### Câu 6
Giả sử một chunk chỉ còn câu “Gửi yêu cầu qua cổng hỗ trợ” nhưng bị mất tiêu đề “Khôi phục mật khẩu”. Rủi ro truy xuất nào dễ xảy ra nhất?

A. Vector chắc chắn không thể được tạo vì chunk thiếu tiêu đề  
B. Hệ thống sẽ tự khôi phục tên mục từ metadata của mọi tài liệu  
C. Mô hình embedding sẽ đổi chunk thành câu trả lời có trích dẫn  
D. Đoạn có thể mất ngữ cảnh và khó phân biệt nó thuộc quy trình nào  

**Đáp án:** D. **Giải thích:** Mất tiêu đề có thể làm đoạn thiếu ngữ cảnh, nên kết quả khó phân biệt với các hướng dẫn khác; việc tạo vector vẫn có thể diễn ra.

### Câu 7
Vì sao cần tạo embedding cho truy vấn theo cách tương thích với embedding của tài liệu? Nêu một hệ quả nếu chúng không tương thích.

**Đáp án:** Vector truy vấn và vector tài liệu cần nằm trong cùng cách biểu diễn để phép so sánh có ý nghĩa. Nếu dùng hai mô hình không tương thích, kết quả xếp hạng có thể không phản ánh mức liên quan của nội dung.

## 12. Tóm tắt kiến thức
- Text splitting chia tài liệu dài thành chunks để dễ xử lý, truy xuất tập trung và phù hợp giới hạn ngữ cảnh.
- Embedding biểu diễn văn bản bằng vector số; cần so sánh truy vấn và tài liệu trong cách biểu diễn tương thích.
- Similarity search xếp hạng vector gần truy vấn; document retrieval lấy các đoạn làm ngữ cảnh, nhưng không bảo đảm câu trả lời đúng.
- Vector store lưu vector cùng dữ liệu liên quan và hỗ trợ tìm kiếm; FAISS tập trung vào tìm kiếm vector, còn Chroma hỗ trợ lưu và truy xuất embeddings.
- Chất lượng phụ thuộc cách chia đoạn, mô hình embedding, dữ liệu và kiểm thử kết quả.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa “RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow”.
- Text Splitting, Embeddings, Similarity Search, Document Retrieval.
- FAISS và Chroma.

## 14. Bài học tiếp theo
Tiếp tục với [Ví dụ hệ thống hỏi đáp và chuỗi RetrievalQA](./03-vi-du-he-thong-hoi-dap-va-chuoi-retrievalqa.md) để xem các thành phần truy xuất và sinh câu trả lời được nối thành một quy trình hỏi đáp như thế nào.
