---
id: "rag-flow--05"
title: "Kiến trúc pipeline: retriever và generator"
description: "Giải thích được cách retriever tìm ngữ cảnh và generator dùng ngữ cảnh để tạo câu trả lời trong một pipeline RAG."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "retriever", "generator"]
objectives:
  - "Giải thích được luồng xử lý từ câu hỏi đến câu trả lời trong kiến trúc RAG."
  - "So sánh được nhiệm vụ của retriever và generator."
  - "Liệt kê được các bước tạo embeddings và lưu vào FAISS."
  - "Vận dụng sơ đồ pipeline để xác định nơi xảy ra lỗi truy xuất hoặc tạo câu trả lời."
prerequisites:
  - "Ôn tập: Tổng quan RAG"
assessment: true
---

# Kiến trúc pipeline: retriever và generator

> [!SUMMARY] Tóm tắt nhanh
> Bài này theo dấu dữ liệu từ câu hỏi, qua bước truy xuất tài liệu, đến câu trả lời do mô hình ngôn ngữ tạo ra. Hiểu rõ ranh giới giữa retriever và generator giúp bạn biết cần kiểm tra phần nào khi hệ thống trả lời thiếu căn cứ.

## 1. Tổng quan

Một mô hình ngôn ngữ có thể viết câu trả lời trôi chảy nhưng không mặc nhiên biết nội dung riêng trong tài liệu của bạn. **Retrieval-Augmented Generation** (RAG, tạo sinh có tăng cường truy xuất) kết hợp việc tìm thông tin bên ngoài với khả năng tạo văn bản của mô hình. Trong bài này, ta tập trung vào hai thành phần của pipeline: **retriever** (bộ truy xuất) và **generator** (bộ tạo câu trả lời). Bài nằm sau phần tổng quan RAG và chuẩn bị cho việc dùng FAISS trong bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích được luồng xử lý từ câu hỏi đến câu trả lời trong kiến trúc RAG.
- [ ] So sánh được nhiệm vụ của retriever và generator.
- [ ] Liệt kê được các bước tạo embeddings và lưu vào FAISS.
- [ ] Vận dụng sơ đồ pipeline để xác định nơi xảy ra lỗi truy xuất hoặc tạo câu trả lời.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Tổng quan RAG](../01-tong-quan-rag/04-on-tap-tong-quan-rag.md). Hai ý cần nhớ là: RAG bổ sung ngữ cảnh từ tài liệu bên ngoài vào đầu vào của mô hình; và văn bản thường được chia thành các đoạn nhỏ trước khi lập chỉ mục để truy xuất.

Trong bài này, **context** (ngữ cảnh) là những đoạn nội dung được đưa cho mô hình cùng câu hỏi. **Vector** (vectơ) là một dãy số biểu diễn đặc điểm của nội dung trong không gian nhiều chiều; ta không cần đọc từng con số để hiểu nghĩa, nhưng có thể so sánh các vectơ để tìm nội dung gần nhau.

## 4. Thử đoán trước

1. Nếu mô hình trả lời sai vì đoạn tài liệu cần thiết không được tìm thấy, thành phần nào cần kiểm tra trước?
2. Vì sao không đưa toàn bộ kho tài liệu vào mô hình trong mỗi lượt hỏi?
3. FAISS tham gia ở giai đoạn chuẩn bị dữ liệu, giai đoạn truy xuất, hay cả hai?

## 5. Kiến thức cốt lõi

### 5.1. RAG kết hợp tìm kiếm và tạo sinh

**Retrieval** (truy xuất) là tìm những đoạn tài liệu có liên quan đến truy vấn. **Generation** (tạo sinh) là tạo văn bản bằng mô hình ngôn ngữ. Câu hỏi của người dùng đi vào hệ thống; các đoạn phù hợp được tìm ra và đóng vai trò ngữ cảnh; mô hình dùng câu hỏi cùng ngữ cảnh để soạn câu trả lời.

Nhờ vậy, câu trả lời có thể dựa vào nguồn dữ liệu bên ngoài thay vì chỉ dựa vào những gì mô hình đã tiếp thu trong quá trình huấn luyện. Điều này không tự động bảo đảm câu trả lời đúng: nếu tìm sai đoạn, thiếu đoạn, hoặc mô hình diễn giải sai, đầu ra vẫn có thể sai.

### 5.2. Hai vai trò trong pipeline

Retriever nhận truy vấn và tìm các đoạn tài liệu liên quan. Trong kiến trúc đang xét, cách tìm chính là **vector similarity search** (tìm kiếm tương đồng vectơ). Generator nhận câu hỏi của người dùng và context do retriever trả về, rồi tạo câu trả lời cuối cùng bằng mô hình ngôn ngữ.

| Thành phần | Nhận vào | Công việc chính | Kết quả |
|---|---|---|---|
| Retriever | Truy vấn, kho các đoạn đã lập chỉ mục | Tìm đoạn có biểu diễn vectơ tương đồng | Một hoặc nhiều đoạn context |
| Generator | Câu hỏi và context | Diễn giải thông tin, viết câu trả lời | Văn bản trả lời |

### 5.3. Embeddings và vector store

**Embedding** (vectơ nhúng) là biểu diễn số học của văn bản dưới dạng vectơ trong không gian nhiều chiều. Để lập chỉ mục, hệ thống chia tài liệu thành **text chunks** (các đoạn văn bản), chuyển từng đoạn thành embedding rồi lưu các vectơ cùng nội dung liên quan trong **vector store** (kho vectơ). Khi có câu hỏi, câu hỏi cũng được biểu diễn bằng embedding tương thích để tìm các đoạn gần nó.

**FAISS** (Facebook AI Similarity Search) là thư viện dùng để lưu trữ và tìm kiếm tương đồng trên vectơ. Nó hỗ trợ lưu vectơ hiệu quả và thực hiện similarity search tốc độ cao. FAISS đảm nhiệm việc tìm kiếm vectơ; nó không phải mô hình ngôn ngữ tạo câu trả lời.

### 5.4. Nhìn toàn pipeline

```mermaid
flowchart LR
A["Tài liệu"] --> B["Chia thành chunks"]
B --> C["Tạo embeddings"]
C --> D["Lưu vào FAISS"]
E["Câu hỏi"] --> F["Retriever tìm vectơ gần"]
D --> F
F --> G["Context liên quan"]
E --> H["Generator"]
G --> H
H --> I["Câu trả lời"]
```

Bốn bước đầu là chuẩn bị kho tri thức, thường được làm trước khi người dùng đặt câu hỏi. Các bước từ câu hỏi đến generator diễn ra trong lượt hỏi. Việc tách hai giai đoạn này giúp hệ thống tránh phải biến đổi lại toàn bộ tài liệu mỗi lần có truy vấn.

## 6. Giải thích chi tiết

Khi chuẩn bị dữ liệu, văn bản được chia thành các đoạn nhỏ vì truy xuất toàn bộ tài liệu thường không đủ chính xác cho một câu hỏi cụ thể. Mỗi đoạn được chuyển thành embedding; các embedding được lưu để có thể tìm nhanh những đoạn gần với câu hỏi. Bài này chỉ giới thiệu vai trò của bước chia đoạn và embedding; cách chọn kích thước chunk và xử lý dữ liệu sẽ được thực hành ở các phần sau.

Khi người dùng hỏi, retriever biểu diễn câu hỏi theo cách tương thích với các embedding đã lưu, rồi tìm các vectơ tương đồng. Tương đồng không có nghĩa là hai đoạn giống hệt nhau: hệ thống cố tìm nội dung gần về mặt biểu diễn. Kết quả thường là một tập đoạn, không phải một kết luận đã được kiểm chứng.

> [!TIP] Mẹo
> Hãy lần theo hai luồng riêng: câu hỏi đi tới retriever để tìm context, rồi câu hỏi và context cùng đi tới generator. Cách này giúp bạn nhanh chóng khoanh vùng lỗi.

Retriever quyết định thông tin nào được đưa tới mô hình. Nếu đoạn cần thiết không xuất hiện trong kết quả, generator không thể dựa vào đoạn đó để trả lời. Nếu đoạn đúng đã có nhưng câu trả lời vẫn sai, hãy kiểm tra cách generator nhận chỉ dẫn, cách ngữ cảnh được trình bày và khả năng mô hình diễn giải.

> [!WARNING] Giới hạn
> Có context không đồng nghĩa với câu trả lời có căn cứ hoàn toàn. Generator vẫn có thể bỏ qua chi tiết, ghép nhầm hai ý hoặc thêm thông tin không có trong đoạn được cung cấp. Cần đánh giá cả chất lượng truy xuất lẫn chất lượng tạo câu trả lời.

**Vector similarity search** so sánh mức độ gần nhau của các vectơ. Kết quả phụ thuộc vào mô hình embedding, cách chia đoạn, dữ liệu đã lập chỉ mục và cấu hình tìm kiếm. Vì vậy, không nên xem một điểm tương đồng là xác suất câu trả lời đúng.

> [!NOTE] Phân biệt
> FAISS là công cụ tìm kiếm và quản lý chỉ mục vectơ trong pipeline. Generator là mô hình ngôn ngữ được gọi để tạo câu trả lời; hai thành phần giải quyết hai việc khác nhau.

## 7. Ví dụ minh họa

Giả sử một nhóm hỗ trợ lưu quy định đổi thiết bị thành các đoạn văn bản và muốn trả lời câu hỏi: “Khách cần làm gì để đổi thiết bị bị lỗi?”

1. **Chuẩn bị tài liệu:** nhóm chia quy định thành các chunks. Lý do là một đoạn ngắn về điều kiện đổi sẽ dễ được tìm thấy hơn cả tài liệu dài chứa nhiều chủ đề.
2. **Tạo embedding:** mỗi chunk được chuyển thành vectơ. Vectơ giúp hệ thống tìm đoạn có nội dung gần với ý hỏi, kể cả khi câu hỏi không lặp nguyên văn câu trong quy định.
3. **Lập chỉ mục:** các embedding và nội dung tương ứng được đưa vào FAISS. FAISS có thể tìm các vectơ tương đồng khi có truy vấn.
4. **Truy xuất:** câu hỏi được chuyển thành biểu diễn tương thích; retriever dùng tìm kiếm tương đồng để lấy đoạn nói về điều kiện và thủ tục đổi.
5. **Tạo câu trả lời:** generator nhận câu hỏi cùng đoạn tìm được, rồi diễn đạt các bước cần làm. Nếu retriever chỉ lấy đoạn về thời hạn mà bỏ sót điều kiện, câu trả lời có thể thiếu; nhóm nên xem kết quả truy xuất trước khi chỉ chỉnh prompt.

Pipeline vì thế tạo ra hai điểm kiểm tra rõ ràng: đoạn truy xuất có đúng và đủ không; câu trả lời có bám sát đoạn đó không.

## 8. Thực hành

Với một tài liệu hướng dẫn sử dụng máy in, phác thảo luồng xử lý câu hỏi “Làm thế nào xử lý khi giấy bị kẹt?” Hãy ghi tên thành phần ở từng bước và dự đoán lỗi thuộc retriever hay generator trong hai tình huống: (a) kết quả tìm không có đoạn về kẹt giấy; (b) đoạn đúng có trong context nhưng câu trả lời hướng dẫn sai.

- [ ] Ghi các bước chuẩn bị tài liệu từ chia chunk đến lưu FAISS.
- [ ] Vẽ luồng từ câu hỏi qua retriever đến generator.
- [ ] Gán tình huống (a) cho thành phần cần kiểm tra trước và giải thích.
- [ ] Gán tình huống (b) cho thành phần cần kiểm tra trước và giải thích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tài liệu được chia thành chunks, chuyển thành embeddings rồi lưu vào FAISS. Khi hỏi, retriever tìm các đoạn liên quan và trả chúng làm context; generator nhận câu hỏi cùng context để viết câu trả lời. Ở (a), cần kiểm tra retriever, cách chia đoạn và chỉ mục vì đoạn cần thiết không được đưa vào context. Ở (b), cần kiểm tra generator và cách trình bày/chỉ dẫn context vì đoạn đúng đã được truy xuất nhưng bị diễn giải sai.

</details>

## 9. Những lỗi thường gặp

- **Nhầm retriever với generator** — retriever tìm đoạn tài liệu; generator dùng câu hỏi và đoạn đó để tạo văn bản.
- **Nhầm embedding với câu trả lời** — embedding là biểu diễn số học phục vụ so sánh và truy xuất, không phải nội dung trả lời cho người dùng.
- **Nhầm FAISS với mô hình ngôn ngữ** — FAISS tìm kiếm vectơ; mô hình ngôn ngữ mới tạo câu trả lời.
- **Nhầm tìm thấy đoạn với đã bảo đảm đúng** — kết quả tìm kiếm chỉ cung cấp context có khả năng liên quan; vẫn phải xem chất lượng truy xuất và cách mô hình sử dụng context.

## 10. Giải thích bằng lời của bạn

1. RAG giải quyết giới hạn nào khi chỉ dùng kiến thức có sẵn trong mô hình?
2. Retriever nhận gì và trả về gì?
3. Vì sao embeddings được lưu trong FAISS trước khi có câu hỏi?
4. Hãy nêu một dấu hiệu cho thấy lỗi có thể nằm ở generator thay vì retriever.

## 11. Câu hỏi ôn tập

### Câu 1

Trong pipeline RAG, thành phần nào tìm các đoạn tài liệu liên quan đến truy vấn?

A. Retriever  
B. Generator  
C. Bộ tạo giao diện  
D. Bộ chuẩn hóa câu trả lời  

**Đáp án:** A. **Giải thích:** Retriever tìm các đoạn liên quan; generator tạo văn bản từ câu hỏi và context.

### Câu 2

Generator trong một pipeline RAG thường nhận đầu vào nào để tạo câu trả lời?

A. Chỉ toàn bộ kho vectơ đã lưu  
B. Câu hỏi của người dùng và context được truy xuất  
C. Chỉ tên của chỉ mục FAISS  
D. Các tệp chưa được chia đoạn  

**Đáp án:** B. **Giải thích:** Generator dùng câu hỏi cùng những đoạn retriever tìm được; nó không tự nhận toàn bộ kho vectơ như một câu trả lời.

### Câu 3

Chuỗi bước nào mô tả đúng việc chuẩn bị nội dung để truy xuất bằng vectơ?

A. Lưu tài liệu nguyên khối, sinh câu trả lời, rồi tạo câu hỏi  
B. Tạo câu trả lời, chia câu trả lời, rồi lưu vào mô hình  
C. Chia tài liệu thành chunks, tạo embeddings, lưu embeddings vào vector store  
D. Đưa mọi tài liệu vào generator ở mỗi lượt hỏi  

**Đáp án:** C. **Giải thích:** Chunks được chuyển thành embeddings và lưu để retriever tìm kiếm; các lựa chọn khác đảo lộn hoặc bỏ qua các bước đó.

### Câu 4

FAISS trong kiến trúc đang xét có thể đảm nhiệm những việc nào? (chọn nhiều)

A. Lưu trữ vectơ phục vụ truy xuất  
B. Tạo văn bản trả lời bằng mô hình ngôn ngữ  
C. Tìm kiếm vectơ tương đồng  
D. Tự bảo đảm mọi context được tìm thấy đều chính xác  

**Đáp án:** A, C. **Giải thích:** FAISS hỗ trợ lưu và tìm kiếm tương đồng trên vectơ; nó không tạo câu trả lời và không bảo đảm chất lượng nội dung.

### Câu 5

Đúng hay sai: Trong RAG, mô hình ngôn ngữ có thể dùng dữ liệu bên ngoài thông qua các đoạn tài liệu được retriever đưa vào context.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các đoạn tài liệu được truy xuất cung cấp context bên ngoài cho generator khi tạo câu trả lời.

### Câu 6

Giả sử kết quả truy xuất không chứa đoạn quy định cần thiết, nhưng mô hình vẫn trả lời tự tin. Nên kiểm tra thành phần nào trước?

A. Generator, vì nó là nơi lưu toàn bộ tài liệu  
B. Giao diện, vì giao diện quyết định độ tương đồng vectơ  
C. FAISS như một mô hình tạo sinh  
D. Retriever và dữ liệu/embedding đã lập chỉ mục  

**Đáp án:** D. **Giải thích:** Đoạn cần thiết không có trong kết quả truy xuất, nên cần kiểm tra retriever, dữ liệu, chunk và chỉ mục trước.

### Câu 7

Vì sao kết quả vector similarity search không nên được hiểu là xác suất câu trả lời đúng?

**Đáp án:** Điểm tương đồng biểu thị mức gần nhau giữa các vectơ theo cách tìm kiếm đã dùng, chứ không xác nhận câu trả lời đúng. Kết quả còn phụ thuộc vào embedding, cách chia đoạn và dữ liệu được lập chỉ mục.

## 12. Tóm tắt kiến thức

- RAG kết hợp truy xuất tài liệu bên ngoài với tạo văn bản bằng mô hình ngôn ngữ.
- Retriever tìm các đoạn liên quan bằng vector similarity search; các đoạn này trở thành context.
- Generator dùng câu hỏi và context để viết câu trả lời cuối cùng.
- Tài liệu được chia thành chunks, chuyển thành embeddings rồi lưu vào vector store như FAISS.
- Khi tìm lỗi, hãy xác định đoạn cần thiết có được truy xuất hay không trước khi đánh giá cách generator sử dụng nó.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow.
- Retrieval-Augmented Generation
- Vector Similarity Search
- FAISS: Facebook AI Similarity Search

## 14. Bài học tiếp theo

Tiếp tục với [FAISS, chuỗi hỏi đáp và ứng dụng của RAG](./02-faiss-chuoi-hoi-dap-va-ung-dung-cua-rag.md) để tìm hiểu sâu hơn cách FAISS tham gia vào chuỗi hỏi đáp và các ứng dụng thực tế.
