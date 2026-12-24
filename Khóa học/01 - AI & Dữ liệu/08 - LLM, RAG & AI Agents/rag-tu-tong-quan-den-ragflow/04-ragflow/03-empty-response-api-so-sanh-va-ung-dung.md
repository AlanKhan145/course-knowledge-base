---
id: "rag-flow--15"
title: "Empty response, API, so sánh và ứng dụng"
description: "Giải thích cách cấu hình câu trả lời khi thiếu dữ liệu, tích hợp RAGFlow qua API và chọn nền tảng phù hợp cho từng ứng dụng."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "ragflow", "api", "ung-dung"]
objectives:
  - "Giải thích được hai cách xử lý khi truy xuất không tìm thấy thông tin phù hợp."
  - "Mô tả được cách API đưa RAGFlow vào ứng dụng web hoặc backend."
  - "So sánh được vai trò của RAGFlow, LangChain, LlamaIndex và Haystack."
  - "Vận dụng được các ưu điểm và giới hạn để phác thảo ứng dụng RAGFlow phù hợp."
prerequisites:
  - "Dataset, chia chunk, kiểm thử truy xuất và chatbot"
assessment: true
---

# Empty response, API, so sánh và ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn quyết định hệ thống nên trả lời thế nào khi không tìm thấy căn cứ, rồi nối RAGFlow với ứng dụng qua API. Bạn cũng sẽ phân biệt nền tảng RAG tích hợp với các framework lập trình và nhận diện những tình huống ứng dụng phù hợp.

## 1. Tổng quan

Sau khi đã tạo dataset, kiểm tra truy xuất và thử chatbot, bước tiếp theo là xử lý trường hợp câu hỏi vượt quá dữ liệu hiện có. Một chatbot cần có cách phản hồi rõ ràng khi không tìm được đoạn liên quan, nếu không mô hình có thể tạo câu trả lời nghe hợp lý nhưng thiếu căn cứ. RAGFlow cung cấp cấu hình phản hồi rỗng, đồng thời có thể được tích hợp qua HTTP API hoặc Python API. Bài này khép lại phần thao tác với RAGFlow trước khi chuyển sang đánh giá chất lượng hệ thống.

## 2. Mục tiêu học tập

- [ ] Giải thích được hai cách xử lý khi truy xuất không tìm thấy thông tin phù hợp.
- [ ] Mô tả được cách API đưa RAGFlow vào ứng dụng web hoặc backend.
- [ ] So sánh được vai trò của RAGFlow, LangChain, LlamaIndex và Haystack.
- [ ] Vận dụng được các ưu điểm và giới hạn để phác thảo ứng dụng RAGFlow phù hợp.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Dataset, chia chunk, kiểm thử truy xuất và chatbot](./02-dataset-chia-chunk-kiem-thu-truy-xuat-va-chatbot.md). Hai ý cần nhớ: dataset là tập dữ liệu được đưa vào để truy xuất; chunk là đơn vị nhỏ hơn của tài liệu mà hệ thống có thể tìm và đưa vào ngữ cảnh. Kết quả truy xuất là căn cứ để quyết định có nên trả lời hay cần báo thiếu thông tin.

## 4. Thử đoán trước

1. Nếu không có đoạn nào phù hợp với câu hỏi, để trống Empty Response có đảm bảo câu trả lời chính xác không?
2. API giúp ích gì khi chatbot cần xuất hiện bên trong ứng dụng nội bộ?
3. RAGFlow và LangChain có cùng vai trò hay không?

## 5. Kiến thức cốt lõi

### 5.1. Phản hồi khi thiếu căn cứ

**Empty Response** (phản hồi rỗng khi không tìm thấy câu trả lời) là cấu hình để định hướng phản hồi trong tình huống truy xuất không đưa ra thông tin phù hợp. Có hai lựa chọn chính. Bạn có thể đặt một thông điệp cố định như “I cannot find the answer in the dataset.”; hoặc để trống trường này, cho phép mô hình ngôn ngữ tự suy luận. Lựa chọn thứ hai có nguy cơ **hallucination** (ảo giác mô hình): mô hình tạo nội dung không được dữ liệu hỗ trợ.

### 5.2. API và đường đi vào ứng dụng

**API** (giao diện lập trình ứng dụng) cho phép một phần mềm gửi yêu cầu và nhận kết quả từ phần mềm khác theo quy ước. RAGFlow hỗ trợ HTTP API và Python API. Qua API, ứng dụng web hoặc dịch vụ backend có thể gửi câu hỏi, chỉ định dataset hoặc chatbot phù hợp, rồi hiển thị kết quả cho người dùng. API không tự làm cho câu trả lời đúng hơn; nó là cầu nối tích hợp.

```mermaid
flowchart LR
A["Người dùng"] --> B["Ứng dụng web hoặc backend"]
B --> C["API của RAGFlow"]
C --> D["Truy xuất dataset"]
D --> E["Mô hình tạo câu trả lời"]
E --> B
```

### 5.3. Ưu điểm tích hợp của RAGFlow

RAGFlow gom nhiều năng lực trong một nền tảng. **Deep document parsing** (phân tích sâu cấu trúc tài liệu) giúp xử lý tài liệu phức tạp. **Citation** (trích dẫn nguồn) giúp người dùng kiểm tra câu trả lời dựa trên tài liệu nào. **Manual chunk editing** (chỉnh sửa chunk thủ công) cho phép người vận hành sửa cách chia đoạn. **Multi-dataset chat** (chat với nhiều dataset) hỗ trợ hỏi trên hơn một tập dữ liệu. **Web UI** (giao diện web) cung cấp nơi quản lý trực quan, còn **API integration** (tích hợp API) nối chức năng vào ứng dụng khác.

### 5.4. Phân biệt nền tảng và framework

| Công cụ | Vai trò khái quát |
|---|---|
| RAGFlow | Nền tảng RAG hoàn chỉnh, tích hợp xử lý dữ liệu, pipeline và giao diện chat |
| LangChain | Framework lập trình ứng dụng dùng mô hình ngôn ngữ lớn |
| LlamaIndex | Framework tập trung vào dữ liệu cho ứng dụng dùng mô hình ngôn ngữ lớn |
| Haystack | Framework xây dựng pipeline NLP cho hệ thống tìm kiếm |

Có thể hình dung RAGFlow như tổ hợp **vector database** (cơ sở dữ liệu vector), **RAG pipeline** (pipeline RAG) và giao diện chat. Các framework thiên về cung cấp thành phần lập trình để nhà phát triển tự ghép luồng làm việc. Ranh giới này là cách phân loại khái quát; khả năng cụ thể còn tùy phiên bản và cách triển khai.

### 5.5. Nhóm ứng dụng

RAGFlow có thể dùng cho chatbot tài liệu nội bộ doanh nghiệp, hỏi đáp từ PDF, trợ lý nghiên cứu khoa học, chatbot cơ sở tri thức (**knowledge base chatbot**) và tìm kiếm AI trong doanh nghiệp (**enterprise AI search**). Điểm chung là cần truy xuất nội dung từ tập tài liệu hoặc tri thức riêng, sau đó tạo câu trả lời có liên hệ với nội dung tìm được.

## 6. Giải thích chi tiết

Khi thiết kế Empty Response, điều quan trọng là phân biệt “mô hình có thể nói” với “dữ liệu có căn cứ để trả lời”. Thông điệp cố định tạo ra hành vi dễ dự đoán: hệ thống nói rõ rằng chưa tìm thấy câu trả lời trong dataset. Cách này phù hợp khi cần ưu tiên tính trung thực và muốn người dùng bổ sung tài liệu hoặc diễn đạt lại câu hỏi. Câu thông báo có thể được tùy chỉnh cho thân thiện, nhưng không nên khiến người dùng hiểu nhầm là hệ thống đã kiểm tra mọi tri thức có thể có.

Để trống Empty Response trao quyền cho mô hình tự suy luận. Điều này có thể tạo phản hồi hữu ích trong một số tình huống, nhưng nếu tài liệu không đủ, phần suy luận có thể không được chứng cứ hỗ trợ. Vì vậy, không nên xem việc bỏ thông điệp mặc định là cơ chế kiểm soát độ chính xác. Cần kiểm tra cách hệ thống nhận biết truy xuất kém, nội dung prompt, và hành vi thực tế trên các câu hỏi không có đáp án.

> [!WARNING] Cảnh giác ảo giác
> Nếu câu trả lời cần bám sát quy định nội bộ, tài liệu kỹ thuật hoặc nội dung nghiên cứu, hãy kiểm tra trường hợp không có căn cứ. Một câu trả lời trôi chảy vẫn có thể sai; cần tạo lối thoát rõ ràng để người dùng biết hệ thống chưa tìm thấy thông tin phù hợp.

API hữu ích khi giao diện quản trị của nền tảng không phải nơi người dùng cuối làm việc. Ví dụ, một cổng nhân sự có thể gửi câu hỏi đến dịch vụ RAGFlow ở backend rồi trình bày phản hồi ngay trong cổng đó. Ứng dụng chịu trách nhiệm về đăng nhập, giao diện và luồng nghiệp vụ của mình; RAGFlow xử lý phần hỏi đáp trên dữ liệu đã cấu hình. Cần quản lý khóa API như thông tin bí mật, chỉ gọi từ môi trường phù hợp và kiểm tra cấu trúc yêu cầu theo phiên bản đang dùng.

> [!TIP] Tách trách nhiệm
> Hãy xác định rõ ứng dụng nào quản lý danh tính người dùng, dataset nào được phép truy cập và phản hồi nào cần kèm trích dẫn. Việc tích hợp thuận tiện không thay thế phân quyền và kiểm tra dữ liệu.

RAGFlow có lợi thế khi nhóm muốn giao diện quản lý và các thành phần RAG trong cùng một nền tảng. Deep document parsing, chỉnh sửa chunk và citation hữu ích khi tài liệu có cấu trúc, cần kiểm soát cách cắt đoạn hoặc cần lần ngược câu trả lời về nguồn. Nếu nhóm muốn tự viết pipeline và kết hợp nhiều thư viện, framework như LangChain hoặc Haystack có thể phù hợp hơn. Việc chọn công cụ phụ thuộc vào mức độ cần tùy biến, quy trình vận hành và khả năng tích hợp hiện có, chứ không chỉ vào số lượng tính năng.

## 7. Ví dụ minh họa

Giả sử một doanh nghiệp có cổng hỗ trợ nhân viên, trong đó có tài liệu quy trình nghỉ phép và chính sách công tác phí. Nhóm muốn nhân viên hỏi bằng tiếng Việt ngay trên cổng hiện tại.

1. Nhóm nạp các tài liệu đã được phép sử dụng vào dataset phù hợp và kiểm tra các chunk, nhất là tiêu đề và đoạn chứa điều kiện quan trọng. Lý do: nếu tài liệu bị chia không hợp lý, retriever khó đưa đúng căn cứ vào câu trả lời.
2. Nhóm cấu hình phản hồi khi không tìm thấy thông tin. Với câu hỏi về một chính sách chưa có trong dataset, thông điệp “I cannot find the answer in the dataset.” giúp người dùng hiểu giới hạn. Lý do: tránh tạo cảm giác rằng mọi câu hỏi đều đã có căn cứ.
3. Backend của cổng gửi câu hỏi qua API đến RAGFlow. Có thể minh họa luồng Python API như sau:

```python
from ragflow import Client

client = Client(api_key="YOUR_API_KEY")

response = client.chat(
    message="Quy trình xin nghỉ phép là gì?",
    dataset="HR_docs",
)
```

`YOUR_API_KEY` là chỗ giữ khóa do môi trường triển khai cấp, không phải khóa dùng thật. Tên dataset phải khớp với cấu hình thực tế. Ví dụ chỉ minh họa hình thức gọi được ghi trong tài liệu khóa học; chữ ký API có thể khác theo phiên bản SDK. Ứng dụng cần xử lý phản hồi và lỗi theo tài liệu phiên bản đang sử dụng.

4. Nhóm hiển thị câu trả lời cùng trích dẫn nếu có. Lý do: người đọc cần kiểm tra đoạn tài liệu làm căn cứ, nhất là khi chính sách ảnh hưởng đến quyết định công việc.
5. Nếu câu hỏi về nội dung ngoài dataset, nhóm quan sát xem thông báo thiếu thông tin có xuất hiện đúng không. Lý do: kiểm thử cả câu có đáp án và câu không có đáp án giúp phát hiện cấu hình quá dễ suy đoán.

## 8. Thực hành

**Đề bài:** Phác thảo một chatbot hỏi đáp PDF cho phòng nghiên cứu. Viết ngắn gọn dataset cần có, cách phản hồi khi thiếu căn cứ, cách đưa chatbot vào ứng dụng, và hai ưu điểm RAGFlow phù hợp. Sau đó nêu một giới hạn cần kiểm tra.

- [ ] Chọn một trong hai cách cấu hình Empty Response và nêu lý do.
- [ ] Mô tả luồng ứng dụng gọi RAGFlow qua API.
- [ ] Chọn hai ưu điểm trong deep document parsing, citation, chỉnh sửa chunk, multi-dataset chat, web UI hoặc API integration.
- [ ] Nêu cách xử lý câu hỏi không có trong tài liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dataset gồm các PDF nghiên cứu được phép sử dụng, đã kiểm tra cấu trúc và chunk. Chọn thông điệp báo không tìm thấy câu trả lời để tránh khuyến khích mô hình tự đoán. Backend của cổng nghiên cứu gửi câu hỏi đến RAGFlow qua API và hiển thị kết quả cùng citation. Deep document parsing và citation phù hợp vì tài liệu PDF có thể có cấu trúc phức tạp và người đọc cần kiểm tra căn cứ. Cần thử các câu hỏi ngoài tập tài liệu để xác nhận hệ thống báo thiếu thông tin thay vì tạo khẳng định không có nguồn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm để trống Empty Response với bảo đảm trung thực** — để trống cho phép mô hình tự suy luận và có nguy cơ hallucination; hãy kiểm thử câu hỏi không có dữ liệu.
- **Nhầm API với pipeline RAG** — API là cách phần mềm giao tiếp; pipeline gồm các bước xử lý truy xuất và tạo câu trả lời.
- **Nhầm citation với bảo đảm câu trả lời đúng** — trích dẫn giúp kiểm tra nguồn, nhưng người dùng vẫn cần xem nguồn có thực sự hỗ trợ nội dung hay không.
- **Nhầm RAGFlow với một thư viện chỉ để viết code** — RAGFlow là nền tảng tích hợp; LangChain, LlamaIndex và Haystack thường được mô tả theo vai trò framework.

## 10. Giải thích bằng lời của bạn

1. Viết lại bằng lời bạn hiểu Empty Response dùng để làm gì.
2. Giải thích vì sao để trường này trống có thể làm tăng nguy cơ câu trả lời thiếu căn cứ.
3. Mô tả một lượt yêu cầu từ giao diện ứng dụng đến RAGFlow qua API.
4. Nêu một tình huống bạn chọn RAGFlow thay vì tự ghép framework, và lý do.

## 11. Câu hỏi ôn tập

### Câu 1

Khi truy xuất không tìm thấy thông tin phù hợp, lựa chọn nào tạo phản hồi cố định?

A. Để trống trường Empty Response để mô hình diễn giải tự do  
B. Đặt một thông điệp như “I cannot find the answer in the dataset.”  
C. Xóa dataset khỏi chatbot trước khi nhận câu hỏi  
D. Chuyển câu hỏi trực tiếp sang giao diện web quản trị  

**Đáp án:** B. **Giải thích:** Thông điệp được cấu hình sẽ là phản hồi rõ ràng khi thiếu thông tin; để trống cho phép mô hình tự suy luận.

### Câu 2

Điều gì có thể xảy ra khi để trống Empty Response?

A. API tự động tạo citation cho mọi nội dung  
B. Dataset sẽ được phân quyền lại theo câu hỏi  
C. Mô hình có thể tự suy luận và tạo nội dung không được dữ liệu hỗ trợ  
D. RAGFlow chuyển thành framework tìm kiếm thuần túy  

**Đáp án:** C. **Giải thích:** Mô hình có thể tiếp tục tạo câu trả lời khi không có căn cứ phù hợp, làm phát sinh nguy cơ hallucination.

### Câu 3

Một ứng dụng web muốn hiển thị chức năng hỏi đáp do RAGFlow xử lý. Thành phần nào giúp hai hệ thống trao đổi yêu cầu và phản hồi?

A. API  
B. Chunk  
C. Citation  
D. Web UI  

**Đáp án:** A. **Giải thích:** HTTP API hoặc Python API cho phép ứng dụng tích hợp và gửi yêu cầu đến RAGFlow.

### Câu 4

Những năng lực nào được nêu là ưu điểm của RAGFlow? (chọn nhiều)

A. Chỉnh sửa chunk thủ công  
B. Bảo đảm mọi câu trả lời đều đúng  
C. Chat trên nhiều dataset  
D. Trích dẫn nguồn dữ liệu  

**Đáp án:** A, C, D. **Giải thích:** RAGFlow hỗ trợ chỉnh sửa chunk, multi-dataset chat và citation; các tính năng này không bảo đảm tuyệt đối mọi câu trả lời đúng.

### Câu 5

Đúng hay sai: LangChain, LlamaIndex và Haystack đều được mô tả như nền tảng RAG hoàn chỉnh có giao diện chat tích hợp giống RAGFlow.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** LangChain là framework lập trình ứng dụng LLM, LlamaIndex tập trung xử lý dữ liệu cho LLM, còn Haystack hướng đến pipeline NLP tìm kiếm.

### Câu 6

Cách mô tả nào phù hợp nhất với RAGFlow?

A. Chỉ là một mô hình ngôn ngữ lớn tự trả lời không cần dữ liệu  
B. Chỉ là giao diện để chỉnh sửa tài liệu PDF  
C. Là nền tảng tích hợp vector database, RAG pipeline và giao diện chat  
D. Là một giao thức HTTP không có chức năng xử lý tài liệu  

**Đáp án:** C. **Giải thích:** RAGFlow có thể xem là hệ thống tích hợp các thành phần dữ liệu vector, pipeline RAG và giao diện chat.

### Câu 7

Nêu hai ứng dụng thực tế phù hợp với RAGFlow và giải thích ngắn vì sao.

**Đáp án:** Chatbot tài liệu nội bộ doanh nghiệp và hệ thống hỏi đáp từ PDF là hai ứng dụng phù hợp vì chúng cần truy xuất tri thức từ tập tài liệu riêng rồi tạo câu trả lời gắn với nội dung tìm được.

## 12. Tóm tắt kiến thức

- Empty Response có thể là thông điệp cố định hoặc để trống cho mô hình tự suy luận; lựa chọn để trống có nguy cơ hallucination.
- HTTP API và Python API giúp tích hợp RAGFlow vào ứng dụng web hoặc backend.
- Deep document parsing, citation, chỉnh sửa chunk, multi-dataset chat, Web UI và API integration là các ưu điểm được nêu.
- RAGFlow là nền tảng tích hợp; LangChain, LlamaIndex và Haystack là các framework có trọng tâm khác nhau.
- Các ứng dụng gồm chatbot tài liệu nội bộ, hỏi đáp PDF, trợ lý nghiên cứu, chatbot cơ sở tri thức và enterprise AI search.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow.
- Khái niệm: Retrieval-Augmented Generation, HTTP API, Python API, vector database, citation, hallucination.

## 14. Bài học tiếp theo

Tiếp tục với [Đánh giá hệ thống RAG](./04-danh-gia-he-thong-rag.md) để học cách kiểm tra chất lượng truy xuất và câu trả lời một cách có hệ thống.
