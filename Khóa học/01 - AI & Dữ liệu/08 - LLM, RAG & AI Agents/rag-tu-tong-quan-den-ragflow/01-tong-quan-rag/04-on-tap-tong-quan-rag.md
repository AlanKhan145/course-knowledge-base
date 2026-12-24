---
id: "rag-flow--04"
title: "Ôn tập: Tổng quan RAG"
description: "Hệ thống hóa các thành phần và luồng xử lý RAG để giải thích, phân biệt và vận dụng vào bài toán hỏi đáp trên tài liệu."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "retrieval", "embeddings"]
objectives:
  - "Giải thích mục đích và hai thành phần chính của RAG."
  - "Mô tả luồng từ chia văn bản đến truy xuất và tạo câu trả lời."
  - "Phân biệt embedding, vector store, similarity search và document retrieval."
  - "Vận dụng kiến thức để nhận diện điểm cần sửa trong một hệ thống hỏi đáp."
prerequisites:
  - "Ví dụ hệ thống hỏi đáp và chuỗi RetrievalQA"
assessment: true
---

# Ôn tập: Tổng quan RAG

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại cách RAG kết hợp truy xuất tài liệu bên ngoài với mô hình ngôn ngữ để trả lời câu hỏi. Nắm được luồng dữ liệu giúp bạn biết mỗi thành phần làm gì và phát hiện lỗi trước khi chuyển sang pipeline FAISS.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module mở đầu từ giới hạn của mô hình ngôn ngữ lớn: mô hình có thể tạo câu trả lời lưu loát, nhưng tri thức bên trong chủ yếu đến từ dữ liệu huấn luyện và không tự động cập nhật theo tài liệu mới. **Retrieval-Augmented Generation (RAG)** (tạo sinh có tăng cường truy xuất) xử lý vấn đề bằng cách tìm thông tin liên quan trong dữ liệu bên ngoài rồi đưa thông tin đó làm ngữ cảnh cho mô hình.

Các nội dung trước đã giới thiệu mô hình ngôn ngữ trong hệ thống RAG, cách chia tài liệu thành đoạn, embedding và vector store, sau đó minh họa một hệ thống hỏi đáp qua chuỗi RetrievalQA. Bài ôn này nối các mảnh đó thành một bản đồ: dữ liệu được chuẩn bị và lập chỉ mục ra sao, truy vấn đi qua đâu, và vì sao câu trả lời vẫn cần được kiểm tra.

RAG không đảm bảo mọi câu trả lời đều đúng. Chất lượng phụ thuộc vào việc dữ liệu có phù hợp, đoạn văn có giữ đủ ngữ cảnh, truy xuất có tìm đúng tài liệu và mô hình có sử dụng bằng chứng đúng cách hay không. RAG cũng không đồng nghĩa với huấn luyện lại mô hình: tài liệu bên ngoài được truy xuất khi cần.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vì sao RAG cần truy xuất dữ liệu ngoài trước khi tạo câu trả lời.
- [ ] Liệt kê và mô tả các bước chính của pipeline hỏi đáp RAG.
- [ ] Phân biệt embedding, vector store, similarity search và truy xuất tài liệu.
- [ ] Phân tích một tình huống để xác định thành phần có thể gây câu trả lời thiếu căn cứ.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn có thể xem lại [RAG là gì và mô hình ngôn ngữ trong hệ thống RAG](./01-rag-la-gi-va-mo-hinh-ngon-ngu-trong-he-thong-rag.md) để nhớ vai trò của mô hình và truy xuất, cùng [Chia văn bản, embeddings và vector store](./02-chia-van-ban-embeddings-va-vector-store.md) để ôn khâu chuẩn bị dữ liệu. Phần ghép các thành phần được minh họa trong [Ví dụ hệ thống hỏi đáp và chuỗi RetrievalQA](./03-vi-du-he-thong-hoi-dap-va-chuoi-retrievalqa.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Tài liệu bên ngoài"] --> B["Chia văn bản thành chunks"]
 B --> C["Tạo embeddings"]
 C --> D["Vector store"]
 E["Câu hỏi"] --> F["Embedding truy vấn"]
 F --> G["Similarity search"]
 D --> G
 G --> H["Tài liệu liên quan"]
 H --> I["LLM tạo câu trả lời"]
```

Nhánh chuẩn bị dữ liệu thường diễn ra trước khi người dùng đặt câu hỏi: tài liệu được chia thành các đoạn, mã hóa thành vector và lưu cùng nội dung cần thiết. Khi có câu hỏi, hệ thống biến câu hỏi thành biểu diễn phù hợp rồi tìm các vector gần với nó. Kết quả tìm kiếm cần ánh xạ về đoạn văn gốc để làm ngữ cảnh dễ đọc. Cuối cùng, mô hình ngôn ngữ tạo câu trả lời dựa trên câu hỏi và ngữ cảnh được cung cấp.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Artificial Intelligence (AI)** (trí tuệ nhân tạo) | Lĩnh vực xây dựng hệ thống thực hiện các tác vụ thường cần năng lực trí tuệ. | Hệ thống hỗ trợ tìm câu trả lời trong tài liệu. |
| **Natural Language Processing (NLP)** (xử lý ngôn ngữ tự nhiên) | Lĩnh vực giúp máy xử lý ngôn ngữ con người dưới dạng văn bản hoặc lời nói. | Phân tích câu hỏi tiếng Việt. |
| **Large Language Model (LLM)** (mô hình ngôn ngữ lớn) | Mô hình học quy luật ngôn ngữ để xử lý và tạo văn bản; tri thức có thể không phản ánh tài liệu mới. | Tạo câu trả lời từ câu hỏi và đoạn ngữ cảnh. |
| **Generative Language Model** (mô hình ngôn ngữ sinh) | Thành phần sinh câu trả lời hoặc nội dung văn bản dựa trên đầu vào và ngữ cảnh. | Diễn đạt lại quy định được truy xuất. |
| **Data Retrieval System** (hệ thống truy xuất dữ liệu) | Thành phần tìm kiếm và cung cấp tài liệu liên quan từ nguồn dữ liệu bên ngoài. | Tìm đoạn nói về điều kiện đổi trả. |
| **Text Splitting** (chia văn bản) | Chia văn bản dài thành các đoạn nhỏ hơn để xử lý và truy xuất thuận tiện. | Tách một hướng dẫn dài thành các đoạn theo nội dung. |
| **Chunk** (đoạn văn bản) | Một phần văn bản sau khi chia; đoạn cần đủ nhỏ để xử lý nhưng vẫn giữ ngữ cảnh cần thiết. | Đoạn chứa các bước đặt lại mật khẩu. |
| **Embedding** (vector nhúng) | Biểu diễn số học của văn bản, thường được thiết kế để phản ánh ý nghĩa ngữ nghĩa. | Mã hóa câu hỏi và đoạn tài liệu thành vector. |
| **Vector Store / Vector Database** (kho hoặc cơ sở dữ liệu vector) | Nơi lưu embeddings và thông tin liên kết để tìm kiếm các mục gần nhau theo vector. | FAISS hoặc Chroma lưu vector gắn với đoạn văn. |
| **Similarity Search** (tìm kiếm tương đồng) | Tìm các vector gần với vector truy vấn theo phép đo tương đồng hoặc khoảng cách được chọn. | Trả về đoạn về hoàn tiền cho câu hỏi về trả hàng. |
| **Document Retrieval** (truy xuất tài liệu) | Bước lấy các tài liệu hoặc đoạn liên quan làm ngữ cảnh cho mô hình. | Lấy một số đoạn phù hợp sau khi tìm kiếm. |
| **FAISS** (thư viện tìm kiếm tương đồng vector) | Thư viện do Facebook AI phát triển, nay thuộc Meta AI, hỗ trợ tìm kiếm vector hiệu quả. | Dùng để lập chỉ mục vector và tìm vector gần truy vấn. |
| **Chroma** (cơ sở dữ liệu vector) | Công cụ lưu embeddings và hỗ trợ truy xuất ngữ nghĩa, có thể tích hợp với LangChain. | Lưu các đoạn tài liệu đã mã hóa. |
| **Retrieval Question & Answering System** (hệ thống hỏi đáp dựa trên truy xuất) | Hệ thống lấy tài liệu liên quan trước rồi dùng chúng để hỗ trợ trả lời câu hỏi. | Hỏi chính sách nội bộ dựa trên tài liệu công ty. |
| **Retrieval QA Chain** (chuỗi hỏi đáp có truy xuất) | Cách kết nối khâu truy xuất và khâu tạo câu trả lời thành một luồng xử lý. | Nhận câu hỏi, lấy ngữ cảnh rồi gọi mô hình. |
| **Pipeline** (đường ống xử lý) | Chuỗi thành phần được nối để dữ liệu đi qua theo trình tự xác định. | Loader, splitter, retriever và mô hình phối hợp. |
| **Interface** (giao diện kết nối) | Cách một thành phần giao tiếp với mô hình hoặc thành phần khác. | Lớp gọi mô hình qua một giao diện thống nhất. |
| **Component** (thành phần) | Một khối chức năng có nhiệm vụ cụ thể trong hệ thống. | Bộ chia văn bản là một thành phần. |
| **Additional Sublayer** (lớp xử lý bổ sung) | Khâu phụ được thêm vào pipeline để cải thiện xử lý hoặc chất lượng kết quả. | Một bước lọc đoạn trước khi đưa cho mô hình. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu về vai trò của vector store:** Đừng đồng nhất nơi lưu trữ với hành động tìm kiếm. Vector store giữ embeddings và liên kết đến nội dung; similarity search là thao tác so sánh vector truy vấn với các vector đã lưu. Vì vậy, phương án nói “vector store tự tạo câu trả lời” sai: việc sinh câu trả lời thuộc về mô hình ngôn ngữ.

**Câu về giới hạn của RAG:** Nếu truy xuất được đoạn cũ hoặc không liên quan, mô hình vẫn có thể trả lời sai dù hệ thống có RAG. Loại phương án khẳng định RAG loại bỏ hoàn toàn ảo giác hoặc tự cập nhật trọng số mô hình; RAG chỉ bổ sung ngữ cảnh bên ngoài trong luồng xử lý.

**Câu về thứ tự pipeline:** Với câu hỏi mới, hệ thống mã hóa câu hỏi, tìm đoạn liên quan, rồi cung cấp chúng cho mô hình. Các phương án cho mô hình trả lời trước khi truy xuất hoặc tìm vector trực tiếp trong văn bản thô đã bỏ qua vai trò của embedding và ngữ cảnh.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Embedding và vector store:** embedding là biểu diễn số; vector store là nơi lưu các biểu diễn đó và liên kết về dữ liệu.
- **Similarity search và document retrieval:** tìm kiếm tương đồng xếp hoặc chọn vector gần truy vấn; truy xuất tài liệu lấy nội dung gắn với kết quả để dùng làm ngữ cảnh.
- **Retriever và generator:** retriever tìm dữ liệu; generator tạo văn bản. Generator không tự chứng minh rằng tài liệu được tìm là đúng.
- **Chunk và tài liệu đầy đủ:** chunk giúp truy xuất tập trung, nhưng chia quá nhỏ có thể làm mất điều kiện hoặc quan hệ giữa các ý. Chia đoạn cần cân bằng với giới hạn ngữ cảnh.
- **RAG và huấn luyện lại:** RAG truy xuất dữ liệu lúc chạy; nó không mặc nhiên cập nhật trọng số của LLM.
- **Có truy xuất và có độ tin cậy:** truy xuất là một bước hỗ trợ, không phải bảo đảm. Cần kiểm tra độ phù hợp của đoạn và cách câu trả lời sử dụng bằng chứng.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

RAG kết hợp những năng lực nào để hỗ trợ trả lời câu hỏi?

A. Nén dữ liệu và huấn luyện lại mô hình sau mỗi truy vấn  
B. Truy xuất dữ liệu bên ngoài và tạo sinh câu trả lời  
C. Dịch câu hỏi và lưu kết quả vào bộ nhớ đệm  
D. Chia văn bản và loại bỏ hoàn toàn mô hình ngôn ngữ  

**Đáp án:** B. **Giải thích:** RAG đưa thông tin truy xuất được vào ngữ cảnh để mô hình tạo câu trả lời; các lựa chọn khác bỏ mất một thành phần cốt lõi.

### Câu 2

Vì sao LLM có thể trả lời thiếu cập nhật khi không truy xuất dữ liệu ngoài?

A. Vì LLM chỉ xử lý được dữ liệu dạng vector  
B. Vì mọi LLM đều không thể tạo văn bản theo câu hỏi  
C. Vì tri thức của mô hình chủ yếu đến từ dữ liệu huấn luyện trước đó  
D. Vì vector store luôn chặn các tài liệu mới  

**Đáp án:** C. **Giải thích:** Kiến thức được học trước không tự phản ánh mọi thông tin mới; A, B và D mô tả sai vai trò hoặc khả năng của thành phần.

### Câu 3

Trong pipeline RAG, Text Splitting có những ích lợi nào? (chọn nhiều)

A. Giúp xử lý văn bản dài thành các đơn vị nhỏ hơn  
B. Tự xác nhận câu trả lời của mô hình là đúng  
C. Có thể giúp truy xuất đoạn liên quan hiệu quả hơn  
D. Giúp phù hợp hơn với giới hạn ngữ cảnh của mô hình  

**Đáp án:** A, C, D. **Giải thích:** Chia văn bản hỗ trợ xử lý, truy xuất và quản lý độ dài ngữ cảnh; nó không xác minh tính đúng của câu trả lời.

### Câu 4

Đúng hay sai: embedding là nơi lưu trữ nhiều tài liệu và thực hiện truy vấn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Embedding là biểu diễn số của dữ liệu; nơi lưu trữ và tìm kiếm vector là vector store hoặc cơ sở dữ liệu vector.

### Câu 5

Giả sử người dùng hỏi “Làm sao đổi sản phẩm?” và hệ thống trả về đoạn về thời hạn hoàn tiền. Khâu nào cần được kiểm tra đầu tiên?

A. Kiểu chữ của câu trả lời do mô hình tạo  
B. Tên giao diện kết nối với LLM  
C. Việc lưu câu trả lời vào lịch sử hội thoại  
D. Mức độ phù hợp của kết quả truy xuất với câu hỏi  

**Đáp án:** D. **Giải thích:** Ngữ cảnh đang lệch chủ đề nên cần kiểm tra truy vấn, embedding, cách chia đoạn hoặc cấu hình tìm kiếm. Cách trình bày không giải quyết được lỗi bằng chứng.

### Câu 6

Vai trò chính của vector store trong hệ thống RAG là gì?

A. Lưu embeddings cùng liên kết dữ liệu để hỗ trợ tìm kiếm vector  
B. Sinh câu trả lời cuối cùng thay cho LLM  
C. Chia câu hỏi người dùng thành nhiều ngôn ngữ  
D. Cập nhật trọng số của mô hình sau mỗi lượt hỏi  

**Đáp án:** A. **Giải thích:** Vector store quản lý vector và dữ liệu liên quan; sinh văn bản là việc của mô hình, còn chia văn bản là khâu khác.

### Câu 7

Trong tìm kiếm ngữ nghĩa, similarity search thường so sánh gì?

A. Tên tệp với ngày tạo của tài liệu  
B. Câu trả lời với lịch sử người dùng  
C. Vector biểu diễn truy vấn với các vector đã lưu  
D. Kích thước chunk với số từ trong prompt  

**Đáp án:** C. **Giải thích:** Tìm kiếm tương đồng làm việc trong không gian vector; các yếu tố còn lại không phải đối tượng so sánh cốt lõi.

### Câu 8

FAISS được dùng chủ yếu cho nhiệm vụ nào trong hệ thống RAG?

A. Tạo dữ liệu huấn luyện từ câu trả lời  
B. Tìm kiếm vector tương đồng và hỗ trợ truy xuất mục liên quan  
C. Thay thế mọi mô hình ngôn ngữ  
D. Thu thập tự động mọi trang internet  

**Đáp án:** B. **Giải thích:** FAISS là thư viện tìm kiếm vector; nó không phải mô hình sinh hay công cụ thu thập mọi dữ liệu.

### Câu 9

Chroma có thể đảm nhiệm những việc nào? (chọn nhiều)

A. Lưu embeddings  
B. Tạo văn bản trả lời thay LLM  
C. Hỗ trợ truy xuất theo ngữ nghĩa  
D. Tích hợp với framework như LangChain  

**Đáp án:** A, C, D. **Giải thích:** Chroma hỗ trợ lưu trữ, truy xuất và tích hợp; việc tạo câu trả lời thường do mô hình ngôn ngữ thực hiện.

### Câu 10

Trình tự nào mô tả đúng một lượt hỏi đáp RAG cơ bản?

A. LLM trả lời, chia tài liệu, rồi tạo embedding cho câu hỏi  
B. Lưu câu trả lời, huấn luyện lại LLM, rồi tải tài liệu  
C. Tạo prompt, bỏ qua truy xuất, rồi tìm vector trong câu trả lời  
D. Mã hóa câu hỏi, tìm đoạn liên quan, đưa ngữ cảnh cho LLM tạo câu trả lời  

**Đáp án:** D. **Giải thích:** Truy vấn được biểu diễn để tìm nội dung, sau đó nội dung liên quan được đưa vào bước sinh. Các lựa chọn kia đảo thứ tự hoặc bỏ truy xuất.

### Câu 11

Đúng hay sai: Khi RAG truy xuất được tài liệu bên ngoài, câu trả lời chắc chắn chính xác và không thể chứa sai lệch.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tài liệu có thể không liên quan, lỗi thời hoặc bị diễn giải sai; truy xuất cải thiện cơ sở thông tin chứ không bảo đảm tuyệt đối.

### Câu 12

Mô tả ngắn vai trò khác nhau của retriever và generator trong một chuỗi hỏi đáp RAG.

**Đáp án:** Retriever tìm và trả về đoạn tài liệu liên quan. Generator dùng câu hỏi cùng ngữ cảnh đó để tạo câu trả lời bằng ngôn ngữ tự nhiên.

### Câu 13

Giả sử một đội đã lưu vector cho tài liệu nhưng khi hỏi vẫn không đưa đoạn văn nào vào prompt. Vì sao hệ thống chưa hoàn thành luồng RAG?

**Đáp án:** Lưu vector mới chỉ là khâu chuẩn bị. Hệ thống còn cần nhận truy vấn, tìm các mục phù hợp, lấy nội dung gốc tương ứng và chuyển ngữ cảnh cho mô hình tạo câu trả lời.

### Câu 14

Nêu một lợi ích và một rủi ro khi chia tài liệu thành chunks quá nhỏ.

**Đáp án:** Đoạn nhỏ có thể giúp tìm đúng phần nội dung hẹp hơn và vừa giới hạn ngữ cảnh. Tuy nhiên, nó có thể tách mất điều kiện hoặc ý liên kết, khiến kết quả thiếu nghĩa.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- RAG nối hệ thống truy xuất dữ liệu bên ngoài với mô hình ngôn ngữ tạo sinh.
- LLM có thể thiếu thông tin mới nếu chỉ dựa vào tri thức đã học trước đó.
- Chia văn bản tạo chunks; embedding biểu diễn văn bản thành vector; vector store lưu vector cùng liên kết nội dung.
- Similarity search tìm vector gần truy vấn; document retrieval lấy đoạn văn dùng làm ngữ cảnh.
- FAISS hỗ trợ tìm kiếm vector; Chroma hỗ trợ lưu trữ và truy xuất embeddings.
- Retrieval QA Chain kết nối truy xuất với tạo câu trả lời trong một pipeline.
- RAG hỗ trợ độ chính xác và khả năng cập nhật, nhưng kết quả vẫn phụ thuộc dữ liệu và chất lượng từng khâu.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là đánh giá và cải tiến hệ thống RAG trên dữ liệu thật của bạn (hybrid search, reranking)).

Tiếp theo, bạn sẽ tìm hiểu [Kiến trúc pipeline: retriever và generator](../02-pipeline-faiss/01-kien-truc-pipeline-retriever-va-generator.md), tập trung vào cách hai thành phần này phối hợp trong pipeline RAG.
