---
id: "rag-flow--17"
title: "Ôn tập: RAGFlow và đánh giá"
description: "Hệ thống hóa cách RAGFlow xử lý tài liệu và giúp bạn kiểm tra, đánh giá, cải tiến một hệ thống RAG."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["rag", "ragflow", "retrieval", "danh-gia"]
objectives:
  - "Giải thích được luồng xử lý tài liệu và truy xuất trong RAGFlow."
  - "So sánh được RAGFlow với các framework RAG và nhận diện vai trò của từng thành phần."
  - "Vận dụng được kiểm thử truy xuất, citation và cấu hình empty response để xử lý câu hỏi thiếu căn cứ."
  - "Phân biệt được các khía cạnh cần đánh giá và đề xuất bước cải tiến phù hợp."
prerequisites:
  - "Đánh giá hệ thống RAG"
assessment: true
---

# Ôn tập: RAGFlow và đánh giá

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối quy trình xử lý tài liệu của RAGFlow với cách kiểm tra chất lượng câu trả lời RAG. Nắm rõ từng khâu giúp bạn tìm đúng điểm gây lỗi và cải tiến hệ thống có căn cứ.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module giới thiệu RAGFlow như một RAG engine mã nguồn mở, hỗ trợ xây dựng hỏi đáp trên tài liệu. Nền tảng tích hợp phân tích tài liệu, chia chunk, tạo embedding, truy xuất, kết nối mô hình ngôn ngữ và giao diện chatbot. RAGFlow không phải LLM; nó điều phối các thành phần để câu trả lời dựa trên dữ liệu và có thể kèm trích dẫn.

Bạn đã học cách cài bằng Docker, cấu hình nhà cung cấp model, tạo dataset, nạp tài liệu, parse và chỉnh chunk, kiểm tra retrieval, tạo chatbot, dùng API và lựa chọn hành vi khi không có câu trả lời. Phần đánh giá đặt câu hỏi rộng hơn: hệ thống có tìm đúng nội dung không, câu trả lời có bám sát nội dung đó không, và người dùng có kiểm chứng được nguồn không?

Bài ôn tập giúp bạn nhớ luồng tổng thể, phân biệt các khái niệm dễ lẫn và tự kiểm tra khả năng xử lý tình huống. Một câu trả lời trôi chảy chưa đủ chứng minh hệ thống tốt; cần xem cả truy xuất, căn cứ và hành vi khi thiếu dữ liệu.

## 2. Mục tiêu học tập — danh sách

- [ ] Mô tả được các bước từ nạp tài liệu đến sinh câu trả lời trong RAGFlow.
- [ ] Phân biệt dataset, chunk, embedding, retrieval testing và citation.
- [ ] Chọn được cách cấu hình chatbot và empty response phù hợp với tình huống.
- [ ] Giải thích được cách đánh giá và cải tiến hệ thống RAG dựa trên lỗi quan sát được.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module + bài trước.

- [RAGFlow: tổng quan và cài đặt bằng Docker](./01-ragflow-tong-quan-va-cai-dat-bang-docker.md)
- [Dataset, chia chunk, kiểm thử truy xuất và chatbot](./02-dataset-chia-chunk-kiem-thu-truy-xuat-va-chatbot.md)
- [Empty response, API, so sánh và ứng dụng](./03-empty-response-api-so-sanh-va-ung-dung.md)
- [Đánh giá hệ thống RAG](./04-danh-gia-he-thong-rag.md)

Khi ôn, hãy lần theo luồng dữ liệu trước, rồi mới xem giao diện hay API. Nếu kết quả sai, cần xác định lỗi nằm ở tài liệu, chunk, tìm kiếm hay phần sinh câu trả lời.

## 4. Bản đồ kiến thức của module — sơ đồ và dẫn giải.

```mermaid
flowchart LR
A["Tài liệu"] --> B["Phân tích và chunk"]
B --> C["Embedding và chỉ mục"]
C --> D["Truy xuất đoạn liên quan"]
D --> E["LLM và prompt"]
E --> F["Câu trả lời và citation"]
G["Retrieval testing"] --> D
H["Đánh giá"] --> G
H --> E
```

Tài liệu có thể là PDF, Word, văn bản, bảng tính, ảnh hoặc slide; khả năng xử lý cụ thể phụ thuộc cấu hình và phiên bản. Parse File biến tài liệu thành các đoạn có thể tìm kiếm. Embedding biểu diễn nội dung dưới dạng vector để hỗ trợ tìm đoạn liên quan với câu hỏi. LLM tổng hợp ngữ cảnh tìm được theo chỉ dẫn của system prompt. Retrieval testing giúp xem các đoạn được lấy có liên quan hay không; citation giúp người dùng lần về đoạn nguồn. Đánh giá nên xem riêng chất lượng truy xuất và chất lượng câu trả lời để tìm đúng khâu cần sửa.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **RAGFlow** (engine RAG) | Nền tảng mã nguồn mở tích hợp các bước xử lý tài liệu, truy xuất và tạo câu trả lời hỏi đáp. | Nạp tài liệu rồi cấu hình chatbot dùng dataset đó. |
| **RAG** (sinh có tăng cường truy xuất) | Cách kết hợp tìm kiếm thông tin ngoài với khả năng sinh văn bản của LLM để câu trả lời có căn cứ hơn. | Tìm đoạn quy định trước khi trả lời câu hỏi về quy định. |
| **hallucination** (ảo giác mô hình) | Nội dung do mô hình tạo ra nhưng sai hoặc không có căn cứ kiểm chứng phù hợp. | Chatbot tự khẳng định điều tài liệu không đề cập. |
| **dataset** (tập dữ liệu) | Tập hợp tài liệu được tổ chức để hệ thống dùng trong hỏi đáp; không đồng nghĩa với dữ liệu dùng huấn luyện trọng số mô hình. | Tập tài liệu nghiên cứu được gắn vào chatbot. |
| **chunking** (chia đoạn) | Chia nội dung tài liệu thành các đoạn nhỏ để lập chỉ mục và truy xuất. | Tài liệu dài được tách thành nhiều đoạn theo cấu hình. |
| **embedding** (vector nhúng) | Biểu diễn văn bản thành vector số để so sánh mức liên quan về ngữ nghĩa. | Vector câu hỏi được dùng tìm đoạn gần nghĩa. |
| **vector index** (chỉ mục vector) | Cấu trúc hỗ trợ lưu và tìm kiếm các vector cùng dữ liệu liên kết. | Truy xuất các chunk có vector phù hợp câu hỏi. |
| **retrieval** (truy xuất) | Tìm các đoạn dữ liệu có liên quan đến câu hỏi để đưa làm ngữ cảnh. | Tìm đoạn nói về kiến trúc Transformer. |
| **citation** (trích dẫn nguồn) | Thông tin chỉ ra tài liệu hoặc đoạn làm căn cứ cho câu trả lời. | Mở chunk gốc để kiểm tra phát biểu. |
| **Retrieval Testing** (kiểm thử truy xuất) | Chức năng thử câu hỏi và xem hệ thống tìm được đoạn nào. | Kiểm tra câu “What is transformer?” và xem chunk trả về. |
| **Empty Response** (phản hồi khi không tìm thấy) | Cấu hình câu trả lời dự phòng khi hệ thống không tìm được thông tin phù hợp. | Trả lời rằng không tìm thấy câu trả lời trong dataset. |
| **System Prompt** (chỉ dẫn hệ thống) | Hướng dẫn hành vi và cách trả lời của chatbot. | Yêu cầu trả lời dựa trên ngữ cảnh được cung cấp. |
| **Chat Model** (mô hình hội thoại) | LLM tạo câu trả lời cho cuộc hội thoại. | GPT-4, Claude hoặc Qwen được cấu hình làm model chat. |
| **Image-to-Text** (mô hình ảnh sang văn bản) | Mô hình hỗ trợ diễn giải nội dung ảnh thành thông tin dạng văn bản. | Qwen-VL xử lý nội dung hình ảnh. |
| **API** (giao diện lập trình ứng dụng) | Cách ứng dụng khác gửi yêu cầu và nhận kết quả từ RAGFlow. | Backend gọi chức năng chat qua HTTP hoặc Python API. |
| **Deep document parsing** (phân tích sâu tài liệu) | Khả năng phân tích cấu trúc tài liệu phức tạp để giữ được quan hệ giữa các phần nội dung. | Xử lý tài liệu có bảng thay vì coi toàn bộ là văn bản phẳng. |
| **hybrid search** (tìm kiếm kết hợp) | Kết hợp tín hiệu tìm kiếm từ khóa và ngữ nghĩa để truy xuất. | Tìm đúng thuật ngữ hiếm đồng thời xét ý nghĩa câu hỏi. |
| **reranking** (xếp hạng lại) | Bước chấm và sắp xếp lại các kết quả đã truy xuất để đưa đoạn phù hợp hơn lên trước. | Đưa chunk trả lời trực tiếp lên đầu danh sách. |

Với các con số cấu hình, cần xem chúng như ví dụ chứ không phải quy luật. Theo tài liệu khóa học, một PDF 100 trang có thể tạo khoảng 800 chunk; số thực tế thay đổi theo độ dài chunk, cấu trúc tài liệu và thiết lập parse.

## 6. Ví dụ minh họa — giải mẫu câu khó

**Câu hỏi về phân biệt parse và retrieval:** “Hệ thống tìm đúng một đoạn trong tài liệu, nhưng đoạn đó không được đưa vào câu trả lời. Cần kiểm tra gì trước?” Trước hết xem cấu hình chatbot, dataset được gắn và ngữ cảnh được chuyển cho model; retrieval testing đã cho thấy đoạn được tìm thấy nên lỗi có thể nằm ở bước sau truy xuất. Không kết luận ngay rằng embedding sai, vì bằng chứng hiện tại cho thấy retriever đã trả về đoạn.

**Câu hỏi về Empty Response:** Khi muốn chatbot không suy đoán nếu kho tài liệu không có thông tin, đặt một câu dự phòng rõ ràng ở trường Empty Response. Để trống trường này có thể cho phép LLM tự suy luận, làm tăng nguy cơ hallucination. Câu trả lời dự phòng vẫn không thay thế việc kiểm tra xem truy xuất có bỏ sót đoạn liên quan hay không.

**Câu hỏi về đánh giá:** Nếu câu trả lời nghe hợp lý nhưng citation dẫn tới đoạn không hỗ trợ kết luận, câu trả lời chưa đáng tin chỉ vì văn phong tốt. Kiểm tra độ liên quan của chunk, mức độ câu trả lời được chunk hỗ trợ và liệu citation có trỏ đúng nguồn. Có thể sửa chunk, từ khóa hoặc bước truy xuất, rồi chạy lại cùng câu hỏi để so sánh.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm

- **RAGFlow và LLM:** RAGFlow là engine/nền tảng điều phối RAG; LLM là model sinh câu trả lời. Kết nối LLM bên ngoài là một phần cấu hình.
- **dataset và vector index:** Dataset là tập tài liệu được quản lý; vector index là cấu trúc phục vụ tìm kiếm các biểu diễn vector của nội dung đã xử lý.
- **chunking và embedding:** Chunking quyết định nội dung được chia thành đoạn nào; embedding biến nội dung thành vector. Chunk quá lớn có thể chứa nhiều ý, chunk quá nhỏ có thể mất ngữ cảnh.
- **retrieval testing và đánh giá đầu cuối:** Kiểm thử truy xuất xem đoạn tìm được có phù hợp; đánh giá đầu cuối còn xem câu trả lời có đúng, đủ căn cứ và hữu ích không.
- **citation và độ đúng:** Citation làm câu trả lời dễ kiểm chứng, nhưng có citation không tự động chứng minh câu trả lời đúng. Cần đọc đoạn được trích.
- **Empty Response và system prompt:** Empty Response là hành vi dự phòng khi thiếu kết quả phù hợp; system prompt hướng dẫn chatbot trả lời nói chung.
- **RAGFlow và framework lập trình:** RAGFlow là nền tảng tích hợp có giao diện quản lý; LangChain hỗ trợ lập trình ứng dụng LLM, LlamaIndex tập trung xử lý dữ liệu cho LLM, Haystack cung cấp pipeline NLP cho tìm kiếm. Lựa chọn phụ thuộc nhu cầu kiểm soát và cách triển khai.

## 8. Câu hỏi ôn tập — đề kiểm tra

### Câu 1

RAGFlow được mô tả phù hợp nhất như thế nào?

A. Một LLM chuyên sinh câu trả lời từ tham số có sẵn  
B. Một engine RAG tích hợp xử lý tài liệu, truy xuất và chatbot  
C. Một định dạng tệp để lưu vector embedding  
D. Một dịch vụ chỉ dùng để tạo API key cho model  

**Đáp án:** B. **Giải thích:** RAGFlow tích hợp pipeline RAG; nó không phải bản thân LLM, định dạng tệp hay dịch vụ cấp khóa.

### Câu 2

Trong luồng xử lý tài liệu, bước nào thường diễn ra sau khi nội dung đã được chia thành chunk?

A. Tạo chatbot trước khi nạp dữ liệu  
B. Xóa citation khỏi tài liệu  
C. Tạo embedding và lập chỉ mục vector  
D. Sinh câu trả lời cuối cùng cho mọi câu hỏi  

**Đáp án:** C. **Giải thích:** Chunk được biểu diễn bằng embedding và đưa vào chỉ mục để phục vụ truy xuất.

### Câu 3

Chọn các loại tệp hoặc dữ liệu được liệt kê là RAGFlow có thể hỗ trợ (chọn nhiều).

A. PDF, DOCX, TXT và Markdown  
B. CSV, XLSX và XLS  
C. JPG, PNG và GIF  
D. Chỉ tệp âm thanh và video  

**Đáp án:** A, B, C. **Giải thích:** Tài liệu, bảng tính và ảnh đều được nêu; âm thanh và video không nằm trong danh sách định dạng đã nêu.

### Câu 4

Đúng hay sai: RAGFlow tự nó là một LLM nên không cần kết nối mô hình ngôn ngữ bên ngoài.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** RAGFlow là engine RAG; cần kết nối model phù hợp để tạo câu trả lời.

### Câu 5

Giả sử nhóm nghiên cứu muốn kiểm tra câu hỏi “What is transformer?” và xem đoạn nguồn nào được tìm thấy. Chức năng nào phù hợp nhất?

A. Retrieval Testing  
B. Tạo dataset mới cho từng câu hỏi  
C. Đổi tên Assistant  
D. Xóa vector index trước khi thử  

**Đáp án:** A. **Giải thích:** Retrieval Testing cho phép thử truy vấn và xem các chunk được truy xuất.

### Câu 6

Một PDF 100 trang tạo khoảng bao nhiêu chunk trong ví dụ của tài liệu khóa học?

A. Khoảng 80 chunk  
B. Khoảng 8.000 chunk  
C. Luôn đúng 100 chunk  
D. Khoảng 800 chunk  

**Đáp án:** D. **Giải thích:** Con số ví dụ là khoảng 800. Đây không phải định mức cố định; kết quả phụ thuộc cấu hình và tài liệu.

### Câu 7

Đúng hay sai: Thêm từ khóa liên quan vào chunk có thể hỗ trợ tăng độ chính xác của retrieval.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Từ khóa bổ sung có thể giúp hệ thống nhận diện chunk khi truy vấn dùng thuật ngữ liên quan.

### Câu 8

Giả sử chatbot tư vấn chính sách nội bộ phải tránh tự đoán khi không tìm thấy căn cứ. Cấu hình nào phù hợp nhất?

A. Để trống Empty Response và yêu cầu model tự suy luận  
B. Đặt phản hồi dự phòng nêu rõ không tìm thấy câu trả lời trong dataset  
C. Bỏ dataset khỏi chatbot  
D. Tắt mọi citation nhưng giữ nguyên câu trả lời tự do  

**Đáp án:** B. **Giải thích:** Phản hồi dự phòng rõ ràng giúp hạn chế suy đoán khi thiếu thông tin. Để trống có thể khiến LLM tự suy luận.

### Câu 9

Trong cấu hình chatbot, mục nào chỉ định hướng dẫn về cách chatbot nên trả lời?

A. Assistant Name  
B. Datasets  
C. System Prompt  
D. Image file type  

**Đáp án:** C. **Giải thích:** System Prompt chứa chỉ dẫn hành vi. Assistant Name đặt tên, Datasets chọn kho dữ liệu.

### Câu 10

Đúng hay sai: Citation bảo đảm mọi phát biểu trong câu trả lời đều chính xác, vì vậy không cần mở chunk được trích.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Citation hỗ trợ kiểm chứng nhưng phải đối chiếu xem đoạn nguồn có thực sự hỗ trợ phát biểu hay không.

### Câu 11

Giả sử một ứng dụng web cần gửi câu hỏi tới RAGFlow từ backend và nhận câu trả lời. Cách tích hợp nào được nêu?

A. Chỉ nhập câu hỏi vào tệp CSV  
B. Chạy lại bước chunking cho mỗi yêu cầu  
C. Dùng HTTP API hoặc Python API  
D. Chỉ dùng giao diện Docker để gửi câu hỏi  

**Đáp án:** C. **Giải thích:** RAGFlow hỗ trợ tích hợp qua HTTP API và Python API; giao diện quản trị không phải cách duy nhất.

### Câu 12

Nêu một khác biệt giữa RAGFlow và LangChain.

**Đáp án:** RAGFlow là nền tảng RAG tích hợp có giao diện quản lý, còn LangChain là framework để lập trình ứng dụng LLM và kết nối các thành phần.

### Câu 13

Đúng hay sai: Nếu retrieval trả về chunk không liên quan, chỉ cần viết lại system prompt là chắc chắn giải quyết được vấn đề.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Prompt không sửa được kết quả truy xuất sai. Cần xem lại tài liệu, chunking, từ khóa hoặc cấu hình tìm kiếm.

### Câu 14

Nêu hai điểm cần kiểm tra khi đánh giá chatbot RAG ngoài việc câu trả lời có trôi chảy hay không.

**Đáp án:** Kiểm tra chunk được truy xuất có liên quan và câu trả lời có được nội dung nguồn hỗ trợ hay không. Có thể kiểm tra thêm citation có trỏ đúng đoạn để người dùng xác minh.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- RAGFlow tích hợp xử lý tài liệu, chunking, embedding, retrieval, LLM và giao diện chatbot.
- Dataset gom tài liệu cho hỏi đáp; sau parse, chunk được nhúng và lập chỉ mục.
- Retrieval Testing giúp quan sát các đoạn tìm thấy; citation giúp người dùng kiểm chứng nguồn.
- Chatbot được cấu hình với dataset, Chat Model và System Prompt.
- Empty Response rõ ràng phù hợp khi cần tránh để LLM suy đoán lúc thiếu căn cứ.
- Đánh giá cần tách chất lượng truy xuất khỏi chất lượng câu trả lời và kiểm tra mức hỗ trợ của nguồn.
- Khi cần cải tiến, xác định khâu lỗi trước; hybrid search và reranking là các hướng có thể xem xét.

## 10. Bài học tiếp theo — gợi ý cuối khóa

Đây là bài cuối của khóa. Bước tiếp theo là đánh giá và cải tiến hệ thống RAG trên dữ liệu thật của bạn: ghi lại các câu hỏi đại diện, kiểm tra chunk được truy xuất và đối chiếu câu trả lời với nguồn. Khi tìm kiếm từ khóa hoặc thứ hạng kết quả chưa đáp ứng yêu cầu, hãy thử nghiệm hybrid search và reranking, rồi đánh giá lại trên cùng bộ câu hỏi.
