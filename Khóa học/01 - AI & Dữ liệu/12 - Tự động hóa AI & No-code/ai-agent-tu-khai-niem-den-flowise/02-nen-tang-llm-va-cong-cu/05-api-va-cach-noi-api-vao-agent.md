---
id: "agent-fw--09"
title: "API và cách nối API vào agent"
description: "Giải thích cách API trao đổi dữ liệu và cách kết nối công cụ API để agent lấy thông tin hoặc thực hiện tác vụ có kiểm soát."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "api", "function-calling"]
objectives:
  - "Giải thích được API và các thành phần client, server, request, response, endpoint, API key."
  - "Mô tả được chu trình HTTP giữa agent, công cụ và dịch vụ bên ngoài."
  - "So sánh được giới hạn của LLM với khả năng mà API bổ sung."
  - "Phác thảo được cách tích hợp API an toàn vào một agent."
prerequisites:
  - "Bài trước: Embedding, cơ sở dữ liệu vector và RAG cho agent"
assessment: true
---

# API và cách nối API vào agent
> [!SUMMARY] Tóm tắt nhanh
> API cho agent một con đường có quy tắc để hỏi dịch vụ bên ngoài và nhận dữ liệu hoặc yêu cầu dịch vụ thực hiện việc. Hiểu chu trình này giúp bạn phân biệt phần suy luận của mô hình với phần kết nối và hành động của công cụ.

## 1. Tổng quan
Một mô hình ngôn ngữ có thể diễn đạt và suy luận trên ngữ cảnh, nhưng không tự biết mọi thay đổi vừa xảy ra trong hộp thư, thời tiết hay thị trường. API giúp phần mềm trao đổi thông tin với dịch vụ khác theo một giao ước chung. Trong agent, mô hình quyết định khi nào cần công cụ, còn công cụ gửi yêu cầu đến API, kiểm tra kết quả rồi đưa dữ liệu về cho mô hình. Bài này nối kiến thức về công cụ và RAG với phần tích hợp dịch vụ bên ngoài trước khi khóa học chuyển sang Flowise.

## 2. Mục tiêu học tập
- [ ] Giải thích được API và các thành phần client, server, request, response, endpoint, API key.
- [ ] Mô tả được chu trình HTTP giữa agent, công cụ và dịch vụ bên ngoài.
- [ ] So sánh được giới hạn của LLM với khả năng mà API bổ sung.
- [ ] Phác thảo được cách tích hợp API an toàn vào một agent.

## 3. Kiến thức cần chuẩn bị
Nên đọc [Embedding, cơ sở dữ liệu vector và RAG cho agent](./04-embedding-co-so-du-lieu-vector-va-rag-cho-agent.md). Hãy nhớ rằng RAG thường tìm nội dung trong kho tri thức đã nối vào hệ thống, còn API có thể yêu cầu một dịch vụ bên ngoài cung cấp dữ liệu hiện tại hoặc thực hiện hành động. **LLM** là mô hình xử lý và sinh ngôn ngữ; nó không đồng nghĩa với toàn bộ agent.

## 4. Thử đoán trước
1. Nếu mô hình được hỏi thời tiết hiện tại, phần nào thực sự lấy dữ liệu mới?
2. API key nên được đặt trong prompt hay trong nơi quản lý thông tin xác thực?
3. Nếu API trả dữ liệu lỗi, agent nên làm gì trước khi trả lời?

## 5. Kiến thức cốt lõi

### 5.1. API là giao ước trao đổi
**API** (*Application Programming Interface*, giao diện lập trình ứng dụng) là cách một phần mềm công bố những thao tác hoặc dữ liệu mà phần mềm khác được phép dùng. Có thể hình dung như hợp đồng: bên yêu cầu tuân theo quy tắc, bên cung cấp xử lý rồi trả phản hồi. Hai bên không cần biết toàn bộ cách bên kia được xây dựng.

Một kiểu trao đổi phổ biến là gửi **HTTP** request và nhận response. Dữ liệu thường được biểu diễn bằng **JSON**, một định dạng văn bản có cấu trúc gồm cặp khóa và giá trị. Không phải API nào cũng dùng HTTP hay JSON, nhưng đây là tổ hợp thường gặp trong ứng dụng web.

### 5.2. Sáu thành phần cần nhận diện

| Thành phần | Vai trò | Ví dụ trong tình huống thời tiết |
|---|---|---|
| **Client** (bên gọi) | Phần mềm gửi yêu cầu | Công cụ thời tiết của agent |
| **Server** (máy chủ) | Dịch vụ nhận và xử lý yêu cầu | Dịch vụ cung cấp dữ liệu thời tiết |
| **Request** (yêu cầu) | Thông tin client gửi đi | Tên địa điểm và thời điểm cần tra |
| **Response** (phản hồi) | Dữ liệu hoặc trạng thái server trả về | Nhiệt độ, tình trạng mưa hoặc lỗi |
| **Endpoint** (điểm cuối) | Địa chỉ của thao tác API | Địa chỉ tra cứu thời tiết do nhà cung cấp công bố |
| **API key** (khóa API) | Thông tin xác thực quyền truy cập | Khóa được lưu trong Credentials hoặc biến môi trường |

Endpoint là một địa chỉ được cấu hình theo tài liệu dịch vụ; không nên tự đoán địa chỉ hay tham số. API key cũng không phải dữ liệu để đưa vào câu lệnh cho mô hình. Nó là bí mật mà phần công cụ dùng khi gọi dịch vụ.

### 5.3. Chu trình gọi API

\`\`\`mermaid
flowchart LR
A["Người dùng hỏi"] --> B["Agent chọn công cụ"]
B --> C["Tool gửi HTTP request"]
C --> D["API server xử lý"]
D --> E["Response về tool"]
E --> F["LLM dùng dữ liệu để trả lời"]
\`\`\`

Trong chu trình này, LLM hoặc agent có thể là client ở góc nhìn ứng dụng; nhưng thường một tool chuyên trách mới là thành phần trực tiếp tạo HTTP request. Server xử lý yêu cầu và trả dữ liệu. Tool cần chuyển kết quả phù hợp về ngữ cảnh để mô hình viết, phân tích hoặc quyết định bước tiếp theo.

### 5.4. Vì sao agent cần API?
Kiến thức đã học trong mô hình có thể cũ hoặc không chứa dữ liệu riêng của người dùng. LLM không mặc nhiên có quyền đọc Gmail, thời tiết trực tiếp, giá cổ phiếu hay lịch cá nhân. API tạo lối truy cập có kiểm soát đến các dịch vụ đó. Nhờ vậy agent có thể tra cứu thông tin cập nhật, kết nối nhiều phần mềm, đọc báo, hỗ trợ trả lời email hoặc tạo sự kiện nếu API và quyền truy cập cho phép.

### 5.5. Một số nhóm API thường gặp

| API hoặc nhóm dịch vụ | Tác vụ điển hình |
|---|---|
| Weather API | Tra cứu thời tiết |
| Google API | Tìm kiếm, Maps, Gmail, Calendar tùy dịch vụ và quyền được cấp |
| YouTube API | Tìm video, lấy tiêu đề hoặc mô tả |
| News API | Lấy tin theo chủ đề |
| Finance API | Tra cứu giá cổ phiếu hoặc tiền tệ |
| Twitter API | Tìm xu hướng hoặc đăng bài nếu quyền và chính sách cho phép |

Tên nhóm trong bảng chỉ mô tả loại khả năng. Mỗi nhà cung cấp có cách xác thực, giới hạn, quyền và định dạng riêng; khả năng cụ thể cần được kiểm tra trong tài liệu của dịch vụ.

### 5.6. Function calling nối mô hình với công cụ
**Function calling** (gọi hàm) cho phép mô hình đề xuất gọi một công cụ theo cấu trúc đã định nghĩa, chẳng hạn tên hàm và các tham số. Nó không tự biến mô hình thành kết nối mạng. Ứng dụng nhận lời gọi, kiểm tra tham số, chạy tool; tool có thể gọi API rồi trả kết quả cho mô hình. Đây là điểm phân biệt quan trọng: function calling là cơ chế điều phối lời gọi, API là giao diện của dịch vụ được gọi.

## 6. Giải thích chi tiết

### 6.1. Request và response chứa gì?
Một request thường xác định thao tác cần thực hiện, dữ liệu đầu vào và thông tin xác thực phù hợp. Với câu hỏi thời tiết, đầu vào có thể là địa điểm và thời điểm. Server có thể trả dữ liệu thành công, thông báo thiếu quyền, yêu cầu sai hoặc lỗi tạm thời. Công cụ phải kiểm tra phản hồi trước khi đưa nội dung vào LLM. Nếu không, mô hình có thể diễn giải thông báo lỗi như dữ liệu thật.

Giả sử người dùng hỏi: “Ngày mai Hà Nội có mưa không?” Agent chuyển yêu cầu cho tool thời tiết. Tool gửi thông tin địa điểm và thời điểm đến API. API trả dự báo, ví dụ “có mưa, 25 độ C”; tool chuyển kết quả lại cho mô hình, rồi mô hình diễn đạt: “Dự báo ngày mai ở Hà Nội có mưa, khoảng 25 độ C.” Con số này là ví dụ minh họa, không phải dự báo thực tế.

### 6.2. API không tự bảo đảm dữ liệu đúng
API chỉ trả những gì dịch vụ có thể cung cấp theo thời điểm, quyền và cách gọi. Dữ liệu có thể thiếu, cũ, lỗi hoặc không khớp ý người dùng. Agent cần nêu rõ khi không lấy được kết quả thay vì bịa ra giá trị. Với hành động như gửi email hay tạo sự kiện, cần phân biệt thao tác đọc với thao tác ghi; nên kiểm tra nội dung và quyền trước khi thực hiện hành động có hậu quả.

> [!WARNING] Giữ kín khóa
> Không đặt API key vào prompt, mã nguồn công khai, ảnh chụp màn hình hay câu trả lời. Lưu khóa trong mục Credentials của nền tảng hoặc biến môi trường, chỉ cấp quyền cần thiết và thay khóa nếu nghi bị lộ.

### 6.3. Cấu hình tích hợp
Thông thường, người xây dựng tạo tài khoản ở nhà cung cấp, bật dịch vụ phù hợp và lấy thông tin xác thực. Sau đó cấu hình tool gửi HTTP request bằng JavaScript, Python hoặc thành phần tích hợp sẵn. Tool nhận response, kiểm tra lỗi và trả phần dữ liệu cần thiết về ngữ cảnh LLM. Trong Flowise, các tên nút và màn hình có thể đổi theo phiên bản; hãy đối chiếu giao diện và tài liệu của phiên bản đang dùng.

Các framework như **LangChain**, **LangGraph**, **LlamaIndex** và **Open Agents** có thể hỗ trợ tổ chức công cụ hoặc quy trình tích hợp. Framework không thay thế API của nhà cung cấp, không tự cấp quyền và không làm mất nhu cầu kiểm tra response. Có thể gọi API mà không dùng framework, miễn là ứng dụng tự xử lý các phần cần thiết.

> [!TIP] Thu hẹp dữ liệu
> Chỉ chuyển cho LLM những trường cần để hoàn thành yêu cầu. Việc này giúp ngữ cảnh gọn hơn và giảm nguy cơ đưa dữ liệu riêng tư không cần thiết vào hội thoại.

### 6.4. API và RAG bổ sung nhau
RAG thường truy xuất đoạn nội dung liên quan từ kho tri thức rồi đưa vào ngữ cảnh. API có thể lấy trạng thái mới từ dịch vụ hoặc gửi lệnh đến dịch vụ. Một agent có thể phối hợp cả hai: dùng RAG tìm quy định nội bộ, sau đó gọi API lịch để kiểm tra thời gian trống. Không nên xem hai cách này là một.

## 7. Ví dụ minh họa
Giả sử một trợ lý cần trả lời câu “Cuộc họp nhóm còn chỗ trống chiều mai không?” và có quyền đọc lịch Calendar.

1. **Xác định dữ liệu cần có.** Agent cần biết “chiều mai” theo múi giờ người dùng và lịch nào được phép xem. Lý do: câu hỏi thiếu một mốc giờ chính xác, nên agent có thể cần làm rõ hoặc kiểm tra khoảng thời gian đã quy ước.
2. **Chọn tool phù hợp.** Mô hình đề xuất công cụ tra lịch với tham số khoảng thời gian. Lý do: function calling giúp biểu diễn thao tác theo cấu trúc, nhưng ứng dụng vẫn kiểm tra tham số.
3. **Gọi API.** Tool dùng quyền đã lưu trong Credentials để gửi request đến dịch vụ lịch. Lý do: khóa hoặc thông tin xác thực không nên xuất hiện trong prompt.
4. **Kiểm tra response.** Tool xác nhận request thành công và trích các khoảng bận liên quan. Nếu API báo thiếu quyền hoặc lỗi, agent cần nói chưa kiểm tra được.
5. **Trả lời có căn cứ.** Mô hình tóm tắt các khoảng trống được trả về, không khẳng định lịch trống nếu dữ liệu không có hoặc chưa truy cập được.

## 8. Thực hành
**Đề bài:** Phác thảo một agent tra cứu thời tiết. Viết một câu hỏi người dùng, các trường request cần gửi, response mong đợi, cách xử lý khi lỗi và nơi lưu API key.

- [ ] Chỉ rõ client, server và endpoint trong tình huống.
- [ ] Ghi request và response bằng lời, không cần khóa thật.
- [ ] Nêu cách tool báo cho LLM khi API không trả dữ liệu.
- [ ] Nêu nơi lưu khóa an toàn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Ví dụ: Người dùng hỏi thời tiết ngày mai ở Hà Nội. Tool thời tiết là client, dịch vụ thời tiết là server; endpoint là địa chỉ tra cứu do nhà cung cấp công bố. Request gồm địa điểm và thời điểm; response có thể gồm nhiệt độ và tình trạng mưa. Tool kiểm tra trạng thái phản hồi, nếu lỗi thì trả thông báo lỗi có cấu trúc để agent nói rõ chưa tra được. API key nằm trong Credentials hoặc biến môi trường, không nằm trong prompt.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm function calling với API** — function calling giúp mô hình đề xuất gọi hàm; API là giao diện dịch vụ mà hàm có thể gọi.
- **Nhầm LLM với client trực tiếp** — ở mức khái niệm agent là bên yêu cầu, nhưng trong triển khai tool thường là thành phần gửi HTTP request.
- **Nhầm API key với endpoint** — endpoint chỉ nơi gửi request; API key xác thực quyền truy cập.
- **Nhầm có API là có dữ liệu chắc chắn** — API có thể lỗi, thiếu quyền hoặc trả dữ liệu không phù hợp; tool phải kiểm tra response.

## 10. Giải thích bằng lời của bạn
1. Hãy tự định nghĩa API bằng một tình huống trao đổi giữa hai phần mềm.
2. Hãy mô tả đường đi từ câu hỏi của người dùng đến câu trả lời có dữ liệu từ API.
3. Hãy nêu một giới hạn của LLM mà API có thể hỗ trợ.
4. Hãy giải thích nơi lưu API key và vì sao không đưa nó vào prompt.

## 11. Câu hỏi ôn tập

### Câu 1

API chủ yếu cung cấp điều gì cho hai phần mềm?

A. Một giao ước để trao đổi request và response theo quy tắc  
B. Một bộ nhớ dài hạn tự động cho mọi mô hình  
C. Một bảo đảm rằng dữ liệu trả về luôn chính xác  
D. Một cách thay thế hoàn toàn máy chủ  

**Đáp án:** A. **Giải thích:** API định nghĩa cách phần mềm yêu cầu và nhận phản hồi; nó không tự cung cấp bộ nhớ hay bảo đảm dữ liệu.

### Câu 2

Thành phần nào thường gửi HTTP request trực tiếp đến dịch vụ trong một agent?

A. Người dùng cuối trong mọi trường hợp  
B. Tool được ứng dụng thực thi  
C. API key trong prompt  
D. Response từ server  

**Đáp án:** B. **Giải thích:** Mô hình có thể chọn tool, còn tool thường thực hiện kết nối mạng; API key chỉ xác thực và response là dữ liệu trả về.

### Câu 3

Trong một API, endpoint là gì?

A. Nội dung câu trả lời cuối cùng do LLM viết  
B. Mã bí mật dùng để xác thực quyền  
C. Địa chỉ của thao tác API được gọi  
D. Tên người dùng đang hỏi agent  

**Đáp án:** C. **Giải thích:** Endpoint là địa chỉ nơi request được gửi; thông tin xác thực là API key hoặc cơ chế khác.

### Câu 4

Khi cấu hình API key cho agent, nên làm gì? (chọn nhiều)

A. Đưa khóa vào prompt để mô hình nhớ  
B. Lưu khóa trong Credentials hoặc biến môi trường  
C. Chỉ cấp quyền cần thiết cho tác vụ  
D. Đăng khóa cùng mã nguồn để tiện chia sẻ  

**Đáp án:** B, C. **Giải thích:** Credentials hoặc biến môi trường giúp giữ bí mật khóa, còn quyền tối thiểu giảm phạm vi truy cập. Prompt và mã nguồn công khai không phải nơi lưu khóa.

### Câu 5

Đúng hay sai: Function calling tự nó là API của dịch vụ thời tiết và trực tiếp bảo đảm mô hình lấy được dữ liệu mới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Function calling là cơ chế để mô hình đề xuất gọi tool. Tool mới có thể gọi API thời tiết; kết quả còn tùy dịch vụ, quyền và trạng thái request.

### Câu 6

Giả sử API Gmail trả lỗi thiếu quyền khi agent được yêu cầu đọc thư. Agent nên làm gì?

A. Tự dựng nội dung email để tiếp tục trả lời  
B. Bỏ qua lỗi và báo rằng đã đọc được thư  
C. Thử gửi khóa API cho người dùng để họ sửa  
D. Báo chưa truy cập được và hướng dẫn kiểm tra quyền phù hợp  

**Đáp án:** D. **Giải thích:** Lỗi thiếu quyền nghĩa là chưa có dữ liệu để trả lời. Agent cần nói rõ giới hạn và không tiết lộ thông tin xác thực.

### Câu 7

Nêu ngắn gọn khác biệt giữa API và RAG trong một agent.

**Đáp án:** RAG truy xuất nội dung liên quan từ kho tri thức để đưa vào ngữ cảnh. API trao đổi với dịch vụ bên ngoài để lấy dữ liệu hoặc yêu cầu dịch vụ thực hiện thao tác.

## 12. Tóm tắt kiến thức
- API là giao diện và quy tắc trao đổi giữa các phần mềm; HTTP và JSON là cách phổ biến để triển khai trao đổi web.
- Client gửi request đến endpoint; server xử lý và trả response. API key có thể dùng để xác thực quyền.
- Function calling giúp mô hình chọn tool; tool có thể gọi API và chuyển kết quả về cho LLM.
- API giúp agent lấy dữ liệu cập nhật và kết nối dịch vụ, nhưng không bảo đảm dữ liệu đúng hoặc request thành công.
- Bảo vệ khóa, kiểm tra lỗi và giới hạn dữ liệu gửi cho mô hình là phần của tích hợp có trách nhiệm.

## 13. Tài liệu tham khảo
- Khóa học: AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)
- Khái niệm API, HTTP, JSON, xác thực, function calling, RAG

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: LLM, công cụ và tri thức](./06-on-tap-llm-cong-cu-va-tri-thuc.md) để củng cố cách phối hợp mô hình, công cụ, tri thức và API trước khi bắt đầu làm quen Flowise.
