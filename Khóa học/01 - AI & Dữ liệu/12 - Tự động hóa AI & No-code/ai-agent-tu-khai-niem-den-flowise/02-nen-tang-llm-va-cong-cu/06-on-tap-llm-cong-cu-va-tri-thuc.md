---
id: "agent-fw--10"
title: "Ôn tập: LLM, công cụ và tri thức"
description: "Hệ thống hóa cách LLM xử lý ngôn ngữ, dùng công cụ và truy xuất tri thức để bạn chọn được kiến trúc agent phù hợp."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "llm", "rag"]
objectives:
  - "Giải thích vai trò của LLM, token và giới hạn ngữ cảnh trong một agent."
  - "Phân biệt function calling, API, embedding, vector database và RAG."
  - "Mô tả luồng dữ liệu từ yêu cầu người dùng đến công cụ và câu trả lời."
  - "Vận dụng kiến thức để chọn cách kết nối mô hình, dữ liệu và công cụ an toàn."
prerequisites:
  - "API và cách nối API vào agent"
assessment: true
---

# Ôn tập: LLM, công cụ và tri thức

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập nối các ý về mô hình ngôn ngữ, công cụ, API và RAG thành một bản đồ có thể dùng khi thiết kế agent. Nắm được luồng này giúp bạn nhận ra lúc nào mô hình cần dữ liệu ngoài, phép tính chính xác hoặc một dịch vụ khác.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module này bắt đầu từ cách chia một công việc lớn cho nhiều tác nhân, rồi đi sâu vào LLM, token và giới hạn ngữ cảnh. Tiếp đó, bạn đã gặp function calling, embedding, cơ sở dữ liệu vector, RAG và API. Những khái niệm này bổ sung cho nhau: mô hình hiểu yêu cầu và tạo câu trả lời; công cụ thực hiện việc chuyên biệt; kho tri thức cung cấp dữ liệu liên quan.

Hãy hình dung một nhóm làm nội dung. Một tác nhân điều phối yêu cầu tác nhân tra cứu tìm chính sách trong tài liệu, rồi giao tác nhân viết tạo bản nháp. LLM giúp mỗi tác nhân hiểu chỉ dẫn và diễn đạt kết quả. Công cụ tìm kiếm, bộ đọc tài liệu hay API cung cấp khả năng mà riêng mô hình không có. RAG giúp tìm đúng đoạn tài liệu trước khi mô hình trả lời.

Bài này ôn thuật ngữ, so sánh những cặp dễ nhầm và kiểm tra khả năng suy luận qua tình huống. Mục tiêu không phải ghi nhớ tên sản phẩm, mà là giải thích được dữ liệu đi đâu, ai xử lý và kết quả cần kiểm tra thế nào.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vai trò của LLM, token và context window trong một yêu cầu.
- [ ] So sánh cách dùng công cụ qua function calling và cách bổ sung tri thức bằng RAG.
- [ ] Liệt kê các thành phần của một API request và response cơ bản.
- [ ] Chọn được cách xử lý phù hợp khi cần thông tin mới, tài liệu nội bộ hoặc phép tính.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn có thể xem lại [LLM, token và giới hạn ngữ cảnh](./02-llm-token-va-gioi-han-ngu-canh.md), [Function calling: để mô hình dùng công cụ](./03-function-calling-de-mo-hinh-dung-cong-cu.md), [Embedding, cơ sở dữ liệu vector và RAG cho agent](./04-embedding-co-so-du-lieu-vector-va-rag-cho-agent.md) và [API và cách nối API vào agent](./05-api-va-cach-noi-api-vao-agent.md). Phần đầu module về [Tác nhân AI và mô hình điều phối với công nhân](./01-tac-nhan-ai-va-mo-hinh-dieu-phoi-voi-cong-nhan.md) giúp đặt LLM và các công cụ vào một nhóm tác nhân.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Yêu cầu người dùng"] --> B["Agent điều phối"]
B --> C["LLM và token"]
C --> D["Function calling"]
D --> E["API hoặc công cụ"]
C --> F["Embedding và truy xuất"]
F --> G["Vector database"]
G --> H["RAG đưa đoạn liên quan vào prompt"]
H --> I["LLM tạo câu trả lời"]
E --> I
```

Agent nhận mục tiêu rồi dùng LLM để hiểu chỉ dẫn và quyết định bước tiếp theo. Nếu cần thao tác bên ngoài, function calling chọn công cụ; công cụ có thể gọi API hoặc chạy chương trình phù hợp. Nếu cần kiến thức trong tài liệu, hệ thống embedding câu hỏi để truy xuất các đoạn gần nghĩa từ vector database. RAG đưa những đoạn đã tìm được vào ngữ cảnh để LLM tạo câu trả lời dựa trên chúng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Agent** (tác nhân AI) | Thành phần nhận mục tiêu, dùng mô hình và có thể gọi công cụ để hoàn thành nhiệm vụ. | Tác nhân chuyên đọc tài liệu. |
| **CEO–Workers** (điều phối viên và tác nhân chuyên trách) | Mô hình hình dung một tác nhân điều phối chia việc cho các tác nhân đảm nhiệm phần việc cụ thể. Đây là phép so sánh, không bắt buộc phải có nhiều LLM. | Một tác nhân điều phối giao việc tra cứu và viết. |
| **LLM — Large Language Model** (mô hình ngôn ngữ lớn) | Mô hình học mẫu trong dữ liệu để dự đoán token tiếp theo và tạo văn bản, mã hoặc phản hồi. | Mô hình tóm tắt email. |
| **Weights / parameter file** (trọng số / tệp tham số) | Các tham số đã học, thường lưu trong tệp mô hình; chúng không phải bản sao đầy đủ, có thể tra cứu của mọi tri thức. | Trọng số quyết định cách mô hình phản hồi. |
| **Run file** (mã chạy mô hình) | Phần mềm nạp và vận hành trọng số trên môi trường phù hợp. | Chương trình khởi chạy mô hình cục bộ. |
| **Pretraining** (huấn luyện sơ cấp) | Giai đoạn mô hình học các mẫu tổng quát từ dữ liệu lớn, thường qua mục tiêu dự đoán token. | Học cấu trúc ngôn ngữ từ văn bản. |
| **Fine-tuning** (tinh chỉnh) | Huấn luyện thêm để điều chỉnh hành vi hoặc năng lực cho mục tiêu cụ thể. | Dạy mô hình tuân theo định dạng phản hồi. |
| **Reinforcement learning** (học tăng cường) | Họ phương pháp điều chỉnh hành vi dựa trên tín hiệu thưởng hoặc đánh giá; không đồng nghĩa mọi lượt thích của người dùng tự động cập nhật mô hình ngay. | Dùng đánh giá để tối ưu phản hồi. |
| **Open-weight model** (mô hình mở trọng số) | Mô hình có trọng số được cung cấp để tải hoặc triển khai theo điều kiện giấy phép; “mở trọng số” không luôn đồng nghĩa mã nguồn và dữ liệu huấn luyện đều mở. | Chạy một mô hình được tải về máy. |
| **Closed-source model** (mô hình đóng) | Mô hình thường được dùng qua dịch vụ do nhà cung cấp vận hành, thay vì tự truy cập toàn bộ trọng số. | Gửi yêu cầu tới dịch vụ mô hình qua API. |
| **Token** (đơn vị token) | Mảnh văn bản mà mô hình xử lý; có thể là từ, phần từ, ký hiệu hoặc dấu câu. | Một dấu chấm có thể là token riêng. |
| **Tokenization** (tách văn bản thành token) | Quy trình biến văn bản thành chuỗi token theo bộ tách của mô hình. | Câu tiếng Việt được chia thành nhiều mảnh. |
| **Token ID** (mã token) | Con số đại diện cho một token trong từ vựng của mô hình. | Mô hình xử lý dãy ID thay vì chữ thô. |
| **Token limit / context window** (giới hạn token / cửa sổ ngữ cảnh) | Lượng token tối đa có thể được tính đến trong một lượt theo cấu hình mô hình; lịch sử dài có thể bị rút gọn hoặc không còn nằm trong ngữ cảnh. | Prompt và tài liệu cùng chiếm cửa sổ. |
| **Transformer** (kiến trúc Transformer) | Kiến trúc mạng nơ-ron phổ biến cho LLM; cơ chế attention giúp xử lý quan hệ giữa các phần trong ngữ cảnh. | Mô hình chú ý tới chỉ dẫn liên quan. |
| **Function calling** (gọi hàm) | Cơ chế để mô hình phát ra yêu cầu gọi công cụ theo cấu trúc; ứng dụng thực thi công cụ rồi gửi kết quả lại mô hình. | Gọi calculator để tính biểu thức. |
| **Tool** (công cụ) | Chương trình hoặc dịch vụ mà agent có thể sử dụng qua giao diện được cấu hình. | Browser, calculator hoặc bộ đọc PDF. |
| **API — Application Programming Interface** (giao diện lập trình ứng dụng) | Quy ước để phần mềm giao tiếp, thường gồm request và response theo giao thức, định dạng xác định. | Ứng dụng thời tiết gọi dịch vụ dự báo. |
| **Client** (bên gửi yêu cầu) | Phần mềm khởi tạo request tới dịch vụ. | Agent gửi truy vấn. |
| **Server** (máy chủ) | Phần mềm nhận, xử lý request và trả response. | Dịch vụ thời tiết trả dữ liệu. |
| **Request / response** (yêu cầu / phản hồi) | Request là thông điệp client gửi; response là dữ liệu server trả lại. | Hỏi thời tiết rồi nhận điều kiện hiện tại. |
| **Endpoint** (điểm cuối API) | Đường dẫn dịch vụ mà request được gửi tới. | Điểm cuối tra cứu dự báo. |
| **API key** (khóa API) | Thông tin xác thực quyền truy cập; cần giữ bí mật và đặt trong biến môi trường hoặc Credentials. | Công cụ đọc khóa từ cấu hình an toàn. |
| **Embedding model** (mô hình nhúng) | Mô hình biến văn bản thành vector để biểu diễn quan hệ ngữ nghĩa và hỗ trợ tìm kiếm. | Hai câu gần nghĩa có thể có vector gần nhau. |
| **Vector** (vector) | Dãy số có hướng và độ lớn, dùng làm biểu diễn trong không gian nhiều chiều. | Một đoạn văn được mã hóa thành dãy số. |
| **Vector database** (cơ sở dữ liệu vector) | Hệ thống lưu vector cùng dữ liệu liên quan và hỗ trợ truy vấn theo độ tương tự hoặc khoảng cách. | Tìm các đoạn gần câu hỏi. |
| **Cosine similarity, Euclidean distance, dot product** (độ tương tự cosine, khoảng cách Euclid, tích vô hướng) | Các cách đo quan hệ giữa vector; lựa chọn và cách diễn giải phụ thuộc cách tạo vector và cấu hình hệ thống. | Truy vấn xếp hạng đoạn gần nghĩa. |
| **In-context learning** (học trong ngữ cảnh) | Cung cấp ví dụ hoặc dữ liệu trực tiếp trong prompt để mô hình dùng trong lượt hiện tại. | Đưa vài quy tắc vào yêu cầu. |
| **Retrieval-Augmented Generation — RAG** (sinh có tăng cường truy xuất) | Tìm dữ liệu liên quan từ kho ngoài rồi đưa phần phù hợp vào ngữ cảnh để LLM sinh câu trả lời. | Truy xuất chính sách nghỉ phép từ tài liệu nội bộ. |
| **Direct retrieval** (truy xuất trực tiếp) | Tìm kiếm dữ liệu từ kho ngoài khi có câu hỏi; trong ngữ cảnh RAG, kết quả có thể được đưa vào prompt để tạo câu trả lời. | Tìm đoạn tài liệu trước khi trả lời. |
| **Document parser** (bộ phân tích tài liệu) | Công cụ trích xuất nội dung có cấu trúc hoặc văn bản từ tệp. | Đọc nội dung PDF để lập chỉ mục. |
| **Diffusion model** (mô hình khuếch tán) | Họ mô hình tạo nội dung như hình ảnh hoặc âm thanh bằng quy trình sinh nhiều bước. | Công cụ tạo ảnh từ mô tả. |
| **Long-term memory** (bộ nhớ dài hạn) | Kho lưu trữ bên ngoài có thể được truy xuất qua nhiều lượt; vector database là một lựa chọn, không phải dạng duy nhất. | Kho tài liệu dùng lại qua các phiên. |
| **Framework** (khung phần mềm) | Bộ công cụ giúp kết nối mô hình, luồng điều phối và công cụ. | Dựng luồng bằng LangChain hoặc LangGraph. |
| **JSON / HTTP** (JSON / giao thức HTTP) | JSON là định dạng dữ liệu phổ biến; HTTP là giao thức thường dùng để client gửi request tới server. | Request HTTP mang dữ liệu JSON. |

Theo tài liệu khóa học, các ví dụ về giới hạn ngữ cảnh gồm GPT-4 Turbo/Omni khoảng 128.000 token, Claude 3.5 Sonnet khoảng 200.000, một số LLaMA hoặc Mistral nhỏ khoảng 4.000–16.000, và một số mô hình khác khoảng 2 triệu. Đây là các con số minh họa theo tài liệu khóa học, không phải cam kết hiện hành: giới hạn thay đổi theo phiên bản, cấu hình và cách tính đầu vào/đầu ra.

> [!NOTE] Hiệu chỉnh thuật ngữ
> Token không luôn tương ứng một từ; cách tách thay đổi theo mô hình và ngôn ngữ. Mô hình mở trọng số không mặc nhiên có mã nguồn, dữ liệu huấn luyện và quyền sử dụng không hạn chế. RAG vẫn dùng context window để chứa các đoạn được truy xuất, nên không thể nói là không bị giới hạn cửa sổ. LLM cũng không tự gọi chương trình: ứng dụng nhận yêu cầu gọi công cụ, kiểm tra và thực thi nó.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu cho câu 4:** Cần trả lời về chính sách nằm trong nhiều tài liệu nội bộ. Chỉ nhét toàn bộ tệp vào prompt có thể vượt context window; fine-tuning không phải con đường truy xuất đoạn mới nhất. Chọn RAG vì embedding hỗ trợ tìm đoạn liên quan, vector database lưu biểu diễn và nội dung, rồi đoạn phù hợp được đưa vào prompt. Loại phương án chỉ gọi API thời tiết vì sai loại dữ liệu; loại phương án tăng token limit vì nó không tìm kiếm tài liệu.

**Mẫu cho câu 7:** Tính $88 \times 88 / 2$ bằng công cụ calculator cho kết quả $3872$ (tính tay). LLM có thể trình bày phép tính, nhưng nếu cần kết quả số đáng tin thì công cụ tính phù hợp. Browser không chuyên tính phép toán này, còn vector database tìm đoạn tương tự chứ không thực thi phép tính.

**Mẫu cho câu 10:** API key là thông tin xác thực. Đặt key trong mã nguồn hoặc prompt có thể làm lộ bí mật; lựa chọn an toàn hơn là lưu trong biến môi trường hoặc mục Credentials rồi để tool sử dụng. Response không phải nơi lưu key và endpoint chỉ là điểm gọi dịch vụ, không thay thế xác thực.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **LLM và agent:** LLM là mô hình xử lý, sinh ngôn ngữ; agent là hệ thống tổ chức mô hình cùng chỉ dẫn, trạng thái và công cụ để theo đuổi mục tiêu. Ví von LLM là “hệ điều hành” chỉ có tính trực quan, không phải định nghĩa kỹ thuật.
- **Function calling và API:** Function calling là cơ chế chọn hoặc yêu cầu gọi một công cụ; API là một giao diện mà công cụ có thể gọi. Không phải mọi tool đều là API web; calculator cục bộ cũng có thể là tool.
- **In-context learning và fine-tuning:** Nội dung trong prompt dùng cho ngữ cảnh hiện tại; fine-tuning cập nhật mô hình qua huấn luyện bổ sung. Muốn dùng tài liệu lớn, RAG thường dễ cập nhật hơn việc nhét hết vào prompt.
- **Embedding và vector database:** Embedding model tạo vector; vector database lưu và tìm vector. Chỉ có vector mà không có cơ chế truy xuất và nội dung gốc thì chưa đủ để trả lời có căn cứ.
- **RAG và bộ nhớ tuyệt đối:** RAG truy xuất thông tin có liên quan, nhưng chất lượng phụ thuộc tài liệu, cách chia đoạn, embedding và truy vấn. Nó không bảo đảm câu trả lời luôn đúng hoặc loại bỏ giới hạn ngữ cảnh.
- **Token limit và khả năng ghi nhớ lâu dài:** Cửa sổ ngữ cảnh chỉ giới hạn phần mô hình đang xử lý trong lượt; bộ nhớ dài hạn là kho ngoài cần cơ chế lưu và truy xuất.
- **Mở trọng số và hoàn toàn mở:** Có thể tải trọng số không có nghĩa mọi thành phần, giấy phép hoặc dữ liệu huấn luyện đều mở.
- **Request, endpoint, response:** Client gửi request tới endpoint; server xử lý rồi tạo response. API key xác thực quyền truy cập và cần được bảo vệ riêng.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Vai trò nào mô tả đúng nhất một LLM trong ứng dụng agent?

A. Mô hình xử lý và sinh ngôn ngữ theo ngữ cảnh được cung cấp.  
B. Kho dữ liệu lưu mọi tệp của tổ chức và tự chọn quyền truy cập.  
C. API endpoint tiếp nhận request và quyết định chính sách xác thực.  
D. Bộ chạy mã chịu trách nhiệm quản lý toàn bộ hệ điều hành của máy.  

**Đáp án:** A. **Giải thích:** LLM xử lý và sinh nội dung; kho dữ liệu, endpoint và chương trình chạy mã là thành phần khác.

### Câu 2

Theo cách ví von CEO–Workers, cách tổ chức nào hợp lý khi cần tra tài liệu rồi viết bản tóm tắt?

A. Một worker duy nhất phải tự huấn luyện lại mọi tài liệu trước khi viết.  
B. Tác nhân điều phối giao việc tra cứu và viết cho tác nhân phù hợp.  
C. Mọi worker đều làm cùng một việc để không cần điều phối.  
D. API key đóng vai CEO và gửi nội dung tới từng worker.  

**Đáp án:** B. **Giải thích:** Mô hình điều phối chia nhiệm vụ cho các tác nhân chuyên trách; các phương án còn lại nhầm vai trò hoặc thêm bước không cần thiết.

### Câu 3

Token limit hoặc context window giới hạn điều gì?

A. Số API key một tài khoản được phép tạo.  
B. Số tệp có thể lưu trong vector database.  
C. Lượng token mô hình có thể xử lý trong một lượt theo cấu hình.  
D. Số worker có thể có trong mọi agent.  

**Đáp án:** C. **Giải thích:** Context window giới hạn lượng token đang được đưa vào xử lý; nó không quy định số key, tệp hay worker.

### Câu 4

Giả sử một công ty muốn agent trả lời câu hỏi về quy trình nội bộ nằm trong nhiều tệp PDF và cập nhật tài liệu khi có phiên bản mới. Cách nào phù hợp nhất?

A. Tinh chỉnh lại mô hình mỗi lần thay một tệp, không cần truy xuất.  
B. Tăng giới hạn token và đưa toàn bộ kho PDF vào mọi prompt.  
C. Gọi API thời tiết để mô hình tìm quy trình nội bộ.  
D. Lập chỉ mục bằng embedding, truy xuất đoạn liên quan và đưa vào prompt bằng RAG.  

**Đáp án:** D. **Giải thích:** RAG tìm các đoạn liên quan từ kho ngoài để LLM dùng khi trả lời; cập nhật tài liệu có thể thực hiện ở kho tri thức. Fine-tuning không phải truy xuất trực tiếp, còn hai lựa chọn kia không giải quyết tìm kiếm tài liệu.

### Câu 5

Chọn tất cả nhận định đúng về embedding và vector database (chọn nhiều).

A. Embedding model mã hóa văn bản thành vector số.  
B. Vector database có thể tìm vector gần theo độ tương tự hoặc khoảng cách.  
C. Mọi câu được embedding thành cùng một vector bất kể nội dung.  
D. Vector database tự bảo đảm mọi câu trả lời của LLM chính xác.  

**Đáp án:** A, B. **Giải thích:** Embedding biểu diễn văn bản thành vector và cơ sở dữ liệu hỗ trợ tìm kiếm vector. Chất lượng không đồng nhất giữa mọi câu và truy xuất không bảo đảm câu trả lời đúng.

### Câu 6

Nhận định sau đúng hay sai: Trong function calling, ứng dụng thường nhận yêu cầu gọi công cụ từ mô hình, thực thi công cụ rồi gửi kết quả về để mô hình tiếp tục phản hồi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là luồng thông dụng: mô hình yêu cầu gọi, ứng dụng thực thi và chuyển kết quả lại mô hình.

### Câu 7

Giả sử người dùng hỏi “88 × 88 / 2 bằng bao nhiêu?” và agent có calculator. Kết quả tính tay là bao nhiêu?

A. 3.872  
B. 7.744  
C. 3.782  
D. 1.936  

**Đáp án:** A. **Giải thích:** $88 \times 88 = 7744$ và $7744 / 2 = 3872$ (tính tay). Calculator phù hợp để thực hiện phép tính; các giá trị khác không bằng biểu thức đã cho.

### Câu 8

Thành phần nào là endpoint trong một giao tiếp API?

A. Phản hồi dữ liệu được server gửi về client.  
B. Điểm cuối mà client gửi request tới.  
C. Phần mềm đóng vai trò khởi tạo request.  
D. Khóa bí mật dùng để chứng minh quyền truy cập.  

**Đáp án:** B. **Giải thích:** Endpoint là điểm gọi của dịch vụ; response, client và API key có chức năng khác.

### Câu 9

Chọn tất cả việc có thể phù hợp với công cụ được gọi qua function calling (chọn nhiều).

A. Dùng browser để tra cứu thông tin trực tuyến.  
B. Dùng calculator để tính một biểu thức số.  
C. Dùng document parser để trích xuất nội dung tài liệu.  
D. Bảo đảm mô hình không bao giờ tạo thông tin sai.  

**Đáp án:** A, B, C. **Giải thích:** Browser, calculator và document parser là ví dụ về công cụ chuyên biệt. Gọi công cụ không thể bảo đảm mọi phần trong câu trả lời luôn đúng.

### Câu 10

Giả sử một agent kết nối dịch vụ email qua API. Nên xử lý API key thế nào?

A. Ghi key vào prompt để mô hình tự nhớ qua các lượt.  
B. Đưa key vào tên endpoint để khỏi cần xác thực.  
C. Lưu key trong biến môi trường hoặc mục Credentials và giới hạn quyền phù hợp.  
D. Chèn key vào phần response để server xác nhận lại.  

**Đáp án:** C. **Giải thích:** Key là thông tin xác thực cần bảo vệ; biến môi trường hoặc Credentials giúp tránh ghi bí mật vào prompt hay mã nguồn.

### Câu 11

Nhận định sau đúng hay sai: RAG có thể đưa tài liệu liên quan vào prompt khi cần, nhưng phần được đưa vào vẫn sử dụng token trong context window.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** RAG giảm nhu cầu đưa toàn bộ kho tài liệu vào prompt, nhưng các đoạn truy xuất được vẫn chiếm ngữ cảnh.

### Câu 12

Phân biệt in-context learning với fine-tuning bằng một hoặc hai câu.

**Đáp án:** In-context learning cung cấp dữ liệu hoặc ví dụ trong prompt để dùng cho lượt hiện tại. Fine-tuning huấn luyện thêm mô hình để điều chỉnh hành vi hoặc năng lực.

### Câu 13

Nêu luồng cơ bản khi client dùng API để lấy dữ liệu từ server.

**Đáp án:** Client gửi request tới endpoint theo giao thức và định dạng đã quy ước. Server xử lý rồi trả response để ứng dụng hoặc LLM sử dụng.

### Câu 14

Vì sao không nên xem RAG là bằng chứng tuyệt đối rằng câu trả lời đúng?

**Đáp án:** Tài liệu có thể thiếu hoặc cũ, truy xuất có thể chọn sai đoạn và mô hình có thể diễn giải sai nội dung. Cần kiểm tra nguồn và kết quả theo mức độ rủi ro của tác vụ.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- LLM xử lý token để hiểu chỉ dẫn và sinh nội dung; context window giới hạn phần thông tin có thể dùng trong một lượt.
- Agent tổ chức mô hình, chỉ dẫn, trạng thái và công cụ; cách ví von CEO–Workers giúp hình dung việc phân công.
- Function calling cho phép ứng dụng nối yêu cầu của mô hình với công cụ như calculator, browser, Python hoặc bộ đọc tài liệu.
- API quy định cách client gửi request tới server qua endpoint và nhận response; API key cần được bảo vệ.
- Embedding mã hóa văn bản thành vector; vector database lưu và tìm các biểu diễn gần nhau.
- RAG truy xuất đoạn liên quan rồi đưa vào prompt, giúp dùng tri thức ngoài mà không cần fine-tune cho mỗi lần cập nhật.
- Công cụ và truy xuất hỗ trợ LLM nhưng không thay thế việc kiểm tra quyền, chất lượng dữ liệu và kết quả.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là tự dựng một agent giải quyết việc thật của bạn, có bước kiểm tra kết quả và giới hạn quyền).

Tiếp theo, học [Flowise, LangGraph và lộ trình xây agent](../03-flowise-co-ban/01-flowise-langgraph-va-lo-trinh-xay-agent.md) để nối các khái niệm thành quy trình xây dựng agent trực quan.
