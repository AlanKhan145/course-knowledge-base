---
id: "agent-fw--20"
title: "Ôn tập: Xây agent thực tế trên Flowise"
description: "Hệ thống hóa cách thiết kế, kiểm thử và giới hạn quyền của agent nhiều bước trên Flowise."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "agentflow", "on-tap"]
objectives:
  - "Giải thích vai trò của Supervisor, Worker, model và công cụ trong một agent."
  - "So sánh luồng nhiều worker với luồng Agentflow có điều kiện, MCP và trạng thái."
  - "Tính và kiểm tra kết quả của một quy trình có dùng Calculator, Python Interpreter và Write File."
  - "Vận dụng tiêu chí kiểm thử, bảo mật credentials và giới hạn quyền khi thiết kế agent."
prerequisites:
  - "Agentflow V2, MCP và xử lý theo cảm xúc khách hàng"
assessment: true
---

# Ôn tập: Xây agent thực tế trên Flowise

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các mô hình agent và công cụ đã thực hành thành một bản đồ để bạn chọn đúng cấu trúc, kiểm tra đầu ra và hạn chế rủi ro. Đây là bước cần thiết trước khi giao cho agent một công việc thật.

## 1. Tổng quan

Trong module này, bạn đã đi từ một luồng có **Supervisor** (bộ điều phối) và các **Worker** (tác nhân chuyên trách) đến các quy trình dùng tìm kiếm web, ghi tệp, tính toán và chạy Python. Sau đó, bạn làm quen với Agentflow V2, các node điều kiện, trạng thái, MCP và cách phản hồi khác nhau theo lựa chọn của khách hàng.

Điểm cốt lõi không phải là thêm thật nhiều node. Hãy chia việc thành các bước có đầu vào, đầu ra và trách nhiệm rõ ràng. Supervisor quyết định bước tiếp theo; worker làm một nhiệm vụ hẹp; công cụ thực hiện hành động cụ thể như tìm kiếm hoặc ghi tệp. Mô hình ngôn ngữ có thể lập kế hoạch và tạo nội dung, nhưng không tự đảm bảo dữ liệu đúng hay hành động an toàn.

Bài ôn tập giúp bạn nhớ thuật ngữ, nhận ra các cặp khái niệm dễ lẫn và tự kiểm tra bằng tình huống. Các số lượng như 10 tiêu đề, 7 tiêu đề, 5 bài đăng, 300–500 từ, khoảng 200 từ, hay mức hạn mức được nêu trong các ví dụ dưới đây là thông số của tài liệu khóa học hoặc prompt minh họa; không phải cam kết cố định của Flowise hay nhà cung cấp. Giao diện, model và khả năng kết nối thay đổi theo phiên bản.

## 2. Mục tiêu học tập

- [ ] Giải thích được luồng Supervisor giao việc tuần tự cho Worker.
- [ ] Phân biệt được node điều kiện, agent, tool, MCP và bộ nhớ/trạng thái.
- [ ] Tính tay được tỷ lệ phân bổ và xác định bước kiểm tra trước khi lưu kết quả.
- [ ] Đề xuất được cách kiểm thử và giới hạn quyền cho một agent thực tế.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Agent đầu tiên: giám đốc, người viết và bộ sinh tiêu đề](./01-agent-dau-tien-giam-doc-nguoi-viet-va-bo-sinh-tieu.md) để nhớ cấu trúc Supervisor–Worker, và [Agent tính toán với Python interpreter và lưu tệp](./04-agent-tinh-toan-voi-python-interpreter-va-luu-tep.md) để ôn luồng tính toán, tạo biểu đồ và lưu đầu ra. Bài gần nhất là [Agentflow V2, MCP và xử lý theo cảm xúc khách hàng](./05-agentflow-v2-mcp-va-xu-ly-theo-cam-xuc-khach-hang.md), tập trung vào Agentflow, MCP và phân nhánh phản hồi.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Yêu cầu người dùng"] --> B["Supervisor hoặc Agent"]
B --> C["Worker chuyên trách"]
C --> D["Tool hoặc MCP"]
D --> E["Kết quả cần kiểm tra"]
E --> F["Điều kiện, trạng thái hoặc bước kế"]
F --> G["Phản hồi hoặc tệp đầu ra"]
```

Một yêu cầu có thể được chia thành nhiều nhiệm vụ nhỏ, chẳng hạn viết blog rồi tạo kịch bản, tiêu đề và bài đăng mạng xã hội. Với tác vụ cần dữ liệu hoặc hành động, worker có thể gọi Search API, Calculator, Python Interpreter hay Write File. Agentflow V2 bổ sung nhiều cách điều khiển luồng như Condition, Loop và Human-in-the-Loop. MCP giúp agent khám phá và gọi các hành động do máy chủ MCP cung cấp; cần kiểm tra công cụ và quyền truy cập thực tế trước khi dùng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Supervisor** (bộ điều phối) | Thành phần phân công nhiệm vụ cho worker và đưa kết quả qua các bước theo kế hoạch. | Chuyển câu chuyện từ Storyteller sang TitleGenerator. |
| **Worker** (tác nhân chuyên trách) | Tác nhân nhận một nhiệm vụ hẹp, có prompt và có thể được nối với model hoặc tool. | ProfileWriter viết hồ sơ dựa trên kết quả tìm kiếm. |
| **Prompt engineering** (thiết kế prompt) | Cách mô tả vai trò, mục tiêu, đối tượng, dữ liệu đầu vào và định dạng đầu ra để hướng dẫn mô hình. | Yêu cầu viết kịch bản cho một đối tượng cụ thể, theo cấu trúc rõ ràng. |
| **Function calling** (gọi hàm/công cụ) | Cơ chế để mô hình yêu cầu một công cụ thực hiện thao tác, rồi dùng kết quả công cụ trong luồng xử lý. | InternetSearcher gọi Search API để tìm thông tin. |
| **Search API** (API tìm kiếm) | Giao diện dịch vụ tìm kiếm mà agent có thể gọi để lấy kết quả web. | SerpAPI được nối với InternetSearcher. |
| **Write File** (công cụ ghi tệp) | Công cụ ghi nội dung vào đường dẫn tệp mà môi trường cho phép. | Lưu email nháp hoặc tóm tắt danh mục. |
| **Calculator** (công cụ tính toán) | Công cụ thực hiện phép tính số học thay vì để mô hình ước lượng bằng văn bản. | Tính tỷ trọng từng khoản đầu tư. |
| **Python Interpreter** (trình thông dịch Python) | Môi trường chạy mã Python do agent tạo hoặc cung cấp. | Tạo mã vẽ biểu đồ phân bổ. |
| **Agentflow V2** (luồng agent phiên bản 2) | Cách xây dựng quy trình agent bằng các node, kết nối và trạng thái trong Flowise; tên và giao diện cụ thể tùy phiên bản. | Chat Input nối tới Agent rồi tới node xử lý. |
| **Condition** (node điều kiện) | Node rẽ nhánh theo giá trị như chuỗi, số hoặc boolean. | “Happy” đi tới lời cảm ơn; “Not happy” đi tới câu hỏi bổ sung. |
| **ConditionAgent** (điều kiện do agent đánh giá) | Node dùng mô hình để đánh giá một điều kiện phức tạp hơn so sánh giá trị đơn giản. | Phân loại yêu cầu theo nội dung nếu quy tắc không chỉ là một chuỗi cố định. |
| **Model Context Protocol (MCP)** (giao thức ngữ cảnh mô hình) | Giao thức để ứng dụng khách kết nối với máy chủ cung cấp công cụ hoặc tài nguyên cho mô hình. | Liệt kê rồi gọi hành động tìm kiếm do máy chủ MCP cung cấp. |
| **Flow state** (trạng thái luồng) | Dữ liệu luồng có thể đọc hoặc ghi trong quá trình một lần chạy, tùy cấu hình. | Lưu một kết quả trung gian để node sau dùng. |
| **Persistent state** (trạng thái bền vững) | Trạng thái được giữ lại qua các lần chạy theo cơ chế lưu trữ và cấu hình của hệ thống. | Lưu thông tin cần dùng lại ở lần tương tác sau. |
| **Human-in-the-Loop** (con người duyệt trong vòng xử lý) | Bước tạm dừng để người dùng hoặc nhân viên xem xét trước khi luồng tiếp tục. | Duyệt email trước khi gửi ra ngoài. |
| **Output parser** (bộ phân tích đầu ra) | Thành phần hướng đầu ra vào một cấu trúc hoặc định dạng nhất định, như JSON hay YAML. | Yêu cầu kết quả tìm lead có trường tên và nguồn. |
| **Credentials** (thông tin xác thực) | Nơi cấu hình bí mật truy cập dịch vụ, chẳng hạn API key, để node sử dụng. | Chọn credential đã lưu thay vì đưa khóa vào prompt. |
| **Temperature** (tham số độ ngẫu nhiên) | Tham số ảnh hưởng mức đa dạng của câu trả lời; giá trị cao thường cho đầu ra biến thiên hơn. | Prompt sáng tạo có thể thử giá trị khác prompt cần ổn định. |

## 6. Ví dụ minh họa

**Câu khó: phân biệt MCP và Function calling.** Function calling mô tả cơ chế mô hình yêu cầu gọi công cụ. MCP là giao thức chuẩn hóa cách ứng dụng kết nối tới máy chủ công cụ hoặc tài nguyên. Một công cụ MCP vẫn có thể được gọi trong quy trình agent, nên hai khái niệm có liên quan nhưng không đồng nghĩa. Vì vậy, phương án nói MCP chỉ là một node phân nhánh sẽ sai; phương án nói MCP tự xác minh mọi kết quả tìm kiếm cũng sai.

**Câu khó: kiểm tra tỷ lệ danh mục.** Giả sử danh mục 10,000 USD gồm ETFs 5,000 USD, Bitcoin 2,000 USD, Bonds 2,000 USD và Tesla 1,000 USD. Tỷ lệ từng khoản tính tay bằng số khoản chia tổng rồi nhân 100: 50%, 20%, 20% và 10%. Tổng tỷ lệ là 100%. Calculator có thể thực hiện phép tính, nhưng người thiết kế vẫn cần kiểm tra tổng, đơn vị và dữ liệu đầu vào trước khi dùng kết quả.

**Câu khó: chọn luồng phản hồi khách hàng.** Nếu biểu mẫu chỉ có hai lựa chọn “Happy” và “Not happy”, Condition phù hợp để so khớp chính xác và rẽ nhánh. Nhánh hài lòng có thể gửi lời cảm ơn; nhánh chưa hài lòng có thể dùng LM node hỏi đúng vấn đề đã gặp. Một node phân tích cảm xúc bằng LLM chỉ cần thiết nếu đầu vào là văn bản tự do hoặc quy tắc phức tạp hơn hai lựa chọn cố định.

## 7. Những lỗi thường gặp

- **Supervisor và Worker:** Supervisor điều phối; Worker thực hiện nhiệm vụ. Nếu prompt Supervisor mơ hồ, kết quả có thể bị chuyển sai bước.
- **Model và tool:** Model tạo hoặc phân tích nội dung; tool thực hiện thao tác như tìm kiếm, tính toán, chạy mã hay ghi tệp. Gắn tool vào flow không đảm bảo kết quả luôn đúng.
- **Agent nhiều worker và một agent nhiều tool:** Nhiều worker chia vai trò theo bước; một agent có nhiều tool có thể tự lựa chọn công cụ. Chọn cấu trúc dễ kiểm tra nhất cho công việc.
- **Condition và ConditionAgent:** Condition kiểm tra giá trị/quy tắc rõ ràng; ConditionAgent nhờ mô hình đánh giá. Không dùng đánh giá ngôn ngữ khi phép so khớp trực tiếp đã đủ.
- **Flow state và persistent state:** Trạng thái theo lần chạy không mặc nhiên tồn tại qua phiên. Xác định rõ cần giữ dữ liệu trong một flow hay giữa các lần tương tác.
- **MCP và API key:** MCP chuẩn hóa kết nối tới máy chủ; thông tin xác thực vẫn phải cấu hình an toàn. Không dán khóa vào prompt, mã nguồn công khai hay đầu ra.
- **Tạo mã và chạy mã:** Python Interpreter có thể tạo kết quả không như mong đợi hoặc không hiển thị biểu đồ. Kiểm tra mã, môi trường và tệp đầu ra; không coi việc sinh code là bằng chứng code đã chạy đúng.
- **Ghi tệp và gửi ra ngoài:** Write File ghi vào đường dẫn được cấu hình, nhưng quyền ghi và thư mục tồn tại còn tùy môi trường. Cần duyệt trước với nội dung nhạy cảm hoặc hành động khó đảo ngược.

> [!NOTE] Hiệu chỉnh
> MCP là Model Context Protocol, không phải “MCB”. “Ollama” là cách viết đúng tên dự án thường gặp trong danh sách model. Tên node, model khả dụng và thao tác cập nhật Flowise thay đổi theo phiên bản; hãy xác minh trong môi trường đang dùng.

## 8. Câu hỏi ôn tập

### Câu 1

Trong flow viết truyện rồi tạo tiêu đề, nhiệm vụ chính của Supervisor là gì?

A. Viết toàn bộ câu chuyện thay cho Storyteller  
B. Điều phối và chuyển kết quả giữa các worker  
C. Lưu API key vào nội dung câu chuyện  
D. Vẽ biểu đồ từ chủ đề người dùng  

**Đáp án:** B. **Giải thích:** Supervisor giao việc và điều phối; viết truyện thuộc Storyteller, còn lưu khóa hay vẽ biểu đồ không phải vai trò của nó.

### Câu 2

(chọn nhiều) Khi thiết kế prompt cho worker viết nội dung, những thành phần nào giúp nhiệm vụ rõ ràng hơn?

A. Vai trò của worker  
B. Mục tiêu và đối tượng độc giả  
C. Định dạng đầu ra mong muốn  
D. API key đặt trực tiếp trong prompt  

**Đáp án:** A, B, C. **Giải thích:** Vai trò, mục tiêu, đối tượng và định dạng làm rõ yêu cầu; bí mật truy cập phải nằm trong Credentials hoặc cơ chế an toàn tương ứng.

### Câu 3

Một worker cần tìm thông tin trên web trước khi worker khác viết hồ sơ. Công cụ nào phù hợp nhất với worker tìm kiếm?

A. Search API được cấu hình credentials  
B. Write File với đường dẫn đầu ra  
C. Condition kiểm tra một boolean  
D. Output parser định dạng YAML  

**Đáp án:** A. **Giải thích:** Search API thực hiện truy vấn web; Write File ghi tệp, Condition rẽ nhánh và parser định dạng đầu ra.

### Câu 4

Đúng hay sai: Trong một flow, mọi worker đều có thể gọi Calculator, nên Supervisor không cần điều phối thứ tự hay truyền kết quả giữa các bước.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có công cụ không thay thế trách nhiệm điều phối. Nếu tác vụ có phụ thuộc, flow vẫn cần xác định cách chuyển kết quả và bước tiếp theo.

### Câu 5

(chọn nhiều) Node nào trong Agentflow V2 có thể dùng để kiểm soát quy trình?

A. Condition  
B. Loop  
C. Human-in-the-Loop  
D. Sticky note  

**Đáp án:** A, B, C. **Giải thích:** Condition rẽ nhánh, Loop lặp và Human-in-the-Loop tạm dừng chờ duyệt. Sticky note dùng ghi chú trực quan.

### Câu 6

Giả sử đầu vào form chỉ nhận đúng “Happy” hoặc “Not happy”. Cách xử lý nào hợp lý nhất?

A. Dùng Condition so khớp giá trị rồi chuyển tới phản hồi tương ứng  
B. Dùng Python Interpreter để đoán lựa chọn  
C. Gọi Search API để tìm nghĩa của hai cụm từ  
D. Ghi cả hai lựa chọn vào một tệp rồi kết thúc  

**Đáp án:** A. **Giải thích:** Hai giá trị xác định rõ nên Condition đủ dùng; các công cụ khác không giải quyết nhu cầu phân nhánh.

### Câu 7

Đúng hay sai: MCP và Function calling là cùng một khái niệm, chỉ khác tên gọi trong giao diện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Function calling là cơ chế gọi công cụ từ mô hình; MCP là giao thức kết nối ứng dụng với máy chủ cung cấp công cụ hoặc tài nguyên.

### Câu 8

Trong ví dụ danh mục 10,000 USD, ETFs là 5,000 USD, Bitcoin 2,000 USD, Bonds 2,000 USD và Tesla 1,000 USD. Tỷ lệ ETFs là bao nhiêu?

A. 20%  
B. 10%  
C. 50%  
D. 25%  

**Đáp án:** C. **Giải thích:** 5,000 chia 10,000 bằng 0.5, tương ứng 50%; các tỷ lệ còn lại không phải tỷ lệ ETFs.

### Câu 9

(chọn nhiều) Trước khi dùng đầu ra từ Python Interpreter và Write File, cần kiểm tra điều gì?

A. Mã hoặc kết quả tính có phù hợp đầu vào không  
B. Thư mục tồn tại và môi trường có quyền ghi không  
C. Tổng tỷ lệ phân bổ có hợp lý không, nếu tác vụ là danh mục  
D. Model có tạo ra câu trả lời nghe tự tin không  

**Đáp án:** A, B, C. **Giải thích:** Kiểm tra logic, quyền ghi và tính nhất quán dữ liệu giúp phát hiện lỗi; sự tự tin trong văn bản không chứng minh kết quả đúng.

### Câu 10

Giả sử agent tạo email cá nhân hóa từ kết quả tìm web và định ghi tệp. Biện pháp nào giảm rủi ro trước khi lưu hoặc gửi?

A. Cho phép mọi node ghi vào mọi thư mục  
B. Duyệt nguồn và nội dung, giới hạn đường dẫn ghi, thêm bước người duyệt khi cần  
C. Đưa khóa API vào đầu ra để tiện tìm lỗi  
D. Bỏ qua nội dung thiếu căn cứ nếu văn phong trôi chảy  

**Đáp án:** B. **Giải thích:** Kiểm tra căn cứ và giới hạn quyền giảm lỗi; các lựa chọn khác làm tăng rủi ro tiết lộ bí mật hoặc ghi sai dữ liệu.

### Câu 11

Một Prompt Engineering Team tạo prompt cho bốn worker sản xuất nội dung mạng xã hội. Cách áp dụng nào đúng với luồng đã học?

A. Dán prompt tương ứng vào từng worker rồi cấu hình Supervisor chuyển kết quả theo thứ tự  
B. Dán cả bốn prompt vào Credentials  
C. Dùng một worker thay cho mọi bước mà không đổi mục tiêu  
D. Chỉ chạy template, không cần lưu hay kiểm tra flow  

**Đáp án:** A. **Giải thích:** Mỗi worker cần prompt phù hợp nhiệm vụ; Supervisor điều phối tuần tự và flow cần được lưu, chạy thử.

### Câu 12

Giả sử một chatbot cần tính phép nhân, trả ngày hiện tại và tìm thông tin mới trên web. Ghép công cụ nào phù hợp?

A. Calculator, Current Date & Time và công cụ Brave Search qua MCP  
B. Write File cho cả ba việc  
C. Loop, Sticky note và Output parser  
D. Python Interpreter cho ngày hiện tại, không cần công cụ nào khác  

**Đáp án:** A. **Giải thích:** Mỗi công cụ phục vụ đúng loại tác vụ: số học, ngày giờ và tìm kiếm web. Khả năng cụ thể còn tùy cấu hình và phiên bản.

### Câu 13

Đúng hay sai: Temperature cao hơn thường làm đầu ra đa dạng hơn, nhưng không tự đảm bảo câu trả lời chính xác hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Temperature điều chỉnh mức biến thiên khi sinh đầu ra; độ chính xác còn phụ thuộc dữ liệu, prompt, model và kiểm tra.

### Câu 14

Giải thích ngắn vì sao nên chia một tác vụ lớn thành các worker chuyên trách thay vì giao một prompt mơ hồ cho một worker.

**Đáp án:** Các worker có mục tiêu và đầu ra rõ hơn, nên từng bước dễ kiểm tra và sửa. Supervisor có thể nối kết quả theo thứ tự; vẫn cần kiểm thử để bảo đảm thông tin truyền giữa bước không bị sai.

### Câu 15

Nêu hai việc cần xác minh khi giao agent quyền ghi tệp cục bộ.

**Đáp án:** Xác minh đường dẫn/thư mục tồn tại và môi trường có quyền ghi phù hợp. Đồng thời giới hạn vị trí được phép ghi, kiểm tra nội dung trước khi lưu và yêu cầu con người duyệt nếu tác vụ nhạy cảm.

## 9. Tóm tắt kiến thức

- Supervisor điều phối; Worker chuyên trách một nhiệm vụ cụ thể.
- Prompt tốt nêu vai trò, mục tiêu, đối tượng, đầu vào và định dạng đầu ra.
- Tool thực hiện thao tác; model có thể gọi tool nhưng đầu ra vẫn cần kiểm tra.
- Condition phù hợp với quy tắc rõ; ConditionAgent dành cho đánh giá phức tạp hơn.
- MCP chuẩn hóa kết nối tới máy chủ công cụ hoặc tài nguyên; credentials cần được bảo vệ.
- Kiểm tra dữ liệu, quyền truy cập, đường dẫn và kết quả trước khi cho agent hành động tiếp.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo là tự dựng một agent giải quyết một việc thật của bạn: chia việc thành các bước nhỏ, thử với dữ liệu mẫu, kiểm tra kết quả và đặt giới hạn quyền cho công cụ trước khi dùng trong công việc.
