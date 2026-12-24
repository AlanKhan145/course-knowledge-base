---
id: "agent-fw--13"
title: "Giao diện Flowise: chatflow, agentflow, công cụ và credentials"
description: "Nhận diện các khu vực chính của Flowise và biết tạo, cấu hình, lưu, thử một flow có dùng công cụ và thông tin xác thực an toàn."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "giao-dien", "credentials"]
objectives:
  - "Giải thích chức năng của các khu vực chính trong giao diện Flowise."
  - "So sánh Chat Flows và Agent Flows theo mục đích và cách điều phối."
  - "Liệt kê vai trò của Tools, Assistants, Credentials, Variables, API Keys và Document Stores."
  - "Vận dụng giao diện để tạo, lưu, thử flow mẫu và bảo vệ khóa API."
prerequisites:
  - "Cài Node.js, Flowise và xử lý lỗi cài đặt"
assessment: true
---

# Giao diện Flowise: chatflow, agentflow, công cụ và credentials
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn định hướng trong Flowise: chọn khu vực phù hợp, hiểu các thành phần kết nối với nhau và biết cách thử flow mà không để lộ khóa API.

## 1. Tổng quan
Sau khi cài và khởi chạy Flowise, bước tiếp theo là hiểu nơi tạo luồng, nơi quản lý công cụ và nơi lưu thông tin kết nối. Giao diện kéo thả giúp biến các thành phần thành một quy trình có thể quan sát và chỉnh sửa. Chat Flows thường phù hợp với kịch bản trò chuyện, còn Agent Flows thường hướng đến điều phối tác vụ và công cụ. Đây là bài cuối của phần làm quen Flowise; phần sau sẽ dùng các khái niệm này để xây agent thực tế.

## 2. Mục tiêu học tập
- [ ] Giải thích chức năng của các khu vực chính trong giao diện Flowise.
- [ ] So sánh Chat Flows và Agent Flows theo mục đích và cách điều phối.
- [ ] Liệt kê vai trò của Tools, Assistants, Credentials, Variables, API Keys và Document Stores.
- [ ] Vận dụng giao diện để tạo, lưu, thử flow mẫu và bảo vệ khóa API.

## 3. Kiến thức cần chuẩn bị
Bạn nên hoàn thành [Cài Node.js, Flowise và xử lý lỗi cài đặt](./02-cai-node-js-flowise-va-xu-ly-loi-cai-dat.md). Khi Flowise chạy bằng lệnh `npx flowise start`, ghi chú khóa học hướng dẫn mở địa chỉ cục bộ mặc định tại cổng 3000. Giao diện có thể khác theo phiên bản; nếu không thấy đúng tên nút, hãy kiểm tra phiên bản đang dùng. Hai ý cần nhớ: node là một thành phần trong flow, còn kết nối biểu thị dữ liệu hoặc quyền điều khiển được chuyển giữa các thành phần.

## 4. Thử đoán trước
1. Khi nào một kịch bản chat cần Agent Flow thay vì Chat Flow?
2. Vì sao khóa API nên đặt trong Credentials thay vì viết thẳng vào prompt?
3. Document Stores khác Variables ở loại dữ liệu và cách dùng như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Định hướng giao diện
Theo tài liệu khóa học, thanh điều hướng bên trái có các mục: Chat Flows để tạo và chỉnh sửa kịch bản chat; Agent Flows để xây tác nhân phức tạp hơn; Marketplace để tìm mẫu; Tools để quản lý công cụ; Assistants để định nghĩa trợ lý theo mục đích; Credentials để quản lý thông tin xác thực; Variables để khai báo biến dùng lại; API Keys để quản lý khóa gọi endpoint Flowise; Document Stores để cấu hình lưu trữ và truy vấn tài liệu. Góc trên bên phải có lựa chọn Dark/Light mode để đổi giao diện sáng hoặc tối.

| Khu vực | Dùng để | Ví dụ |
|---|---|---|
| Chat Flows | Tạo luồng trò chuyện | Hỏi đáp có mô hình và prompt |
| Agent Flows | Điều phối tác vụ và agent | Một agent gọi công cụ khi cần |
| Marketplace | Duyệt và nhập mẫu | Template chatbot hoặc Q&A |
| Tools | Khai báo khả năng thao tác | Calculator hoặc webhook |
| Assistants | Tổ chức trợ lý theo vai trò | Trợ lý email |
| Credentials | Lưu thông tin kết nối bí mật | Khóa nhà cung cấp mô hình |
| Variables | Lưu giá trị cấu hình dùng lại | Prompt mặc định, timeout |
| API Keys | Bảo vệ endpoint Flowise | Khóa cho ứng dụng gọi flow |
| Document Stores | Lưu và tìm tài liệu | File hoặc tích hợp cơ sở dữ liệu |

### 5.2. Chat Flows và Agent Flows
**Chat Flow** (luồng trò chuyện) là luồng tập trung vào nhận đầu vào, xử lý và trả lời. **Agent Flow** (luồng tác nhân) thường hỗ trợ cấu trúc điều phối phức tạp hơn, có thể phối hợp nhiều agent hoặc kết nối công cụ thông qua function calling. Tên và khả năng cụ thể phụ thuộc phiên bản Flowise.

Trong ghi chú khóa học, Chat Flows được mô tả bằng hình ảnh Supervisor và Worker. Cách gọi này hữu ích để hình dung một đầu mối chuyển việc cho đơn vị thực hiện, nhưng không phải mọi Chat Flow đều bắt buộc có hai node mang tên đó. Với Agent Flows, tài liệu nêu khả năng multiagent, nhiều supervisor/worker và kết nối Tools.

```mermaid
flowchart LR
A["Người dùng"] --> B["Flow nhận yêu cầu"]
B --> C["Mô hình hoặc agent"]
C --> D["Công cụ khi cần"]
D --> C
C --> E["Câu trả lời"]
```

### 5.3. Node, prompt và công cụ
Giao diện kéo thả cho phép đặt node rồi nối chúng. Một node có thể cấu hình mô hình chat như OpenAI hoặc mô hình chạy cục bộ, prompt, output parser hoặc retriever. **Prompt** (chỉ dẫn cho mô hình) nêu vai trò và cách xử lý; **output parser** (bộ phân tích đầu ra) giúp đưa câu trả lời về cấu trúc mong muốn; **retriever** (bộ truy xuất) tìm nội dung liên quan trong kho tri thức.

**Tool** (công cụ) là khả năng mà agent có thể gọi để thực hiện thao tác hoặc lấy thông tin. Danh sách trong tài liệu gồm Calculator, SerpAPI, DateTime và Airtable. **Function calling** (gọi hàm) là cơ chế để mô hình yêu cầu gọi công cụ theo cấu trúc; công cụ thực thi việc được giao rồi trả kết quả về flow. Công cụ tùy chỉnh có thể gọi API bằng hàm JavaScript/Vue như ghi chú mô tả, nhưng cách tạo và môi trường thực thi cần kiểm tra theo phiên bản.

### 5.4. Template, assistant và dữ liệu cấu hình
Marketplace được ghi chú có các khu vực Popular, New, bộ lọc theo framework như LangChain/LlamaIndex và theo loại như Agents, Chatbots, Finance, Q&A, SQL. Chọn Use Template để nhập một flow mẫu, sau đó xem lại prompt, node, kết nối và cấu hình trước khi dùng. Template là điểm bắt đầu, không đảm bảo phù hợp với dữ liệu hay quyền truy cập của bạn.

**Assistant** (trợ lý) có thể đại diện cho một nhiệm vụ chuyên biệt, chẳng hạn `emailassistant` hoặc `leadoutreach`, và có thể được dùng chung trong nhiều flow hoặc agent. **Variable** (biến) giữ giá trị cấu hình có thể tái sử dụng, ví dụ `default_prompt` hay `timeout`. **Document Store** (kho tài liệu) quản lý tài liệu để truy vấn; tài liệu nêu file system, MongoDB và Supabase làm ví dụ cấu hình. Nó không đồng nghĩa với một biến văn bản ngắn.

### 5.5. Credentials và API Keys
**Credential** (thông tin xác thực) là cấu hình bí mật hoặc thông tin kết nối, ví dụ khóa dịch vụ OpenAI, HuggingFace hay Google. **API key** (khóa API) dùng để kiểm soát quyền truy cập: khóa nhà cung cấp thường được flow dùng để gọi dịch vụ; khóa API của Flowise có thể bảo vệ endpoint để ứng dụng bên ngoài gọi flow. Hai loại khóa có vai trò khác nhau dù cùng tên gọi chung.

## 6. Giải thích chi tiết
Một flow hoạt động như chuỗi trách nhiệm. Đầu vào đến node xử lý; mô hình diễn giải yêu cầu; nếu cần dữ liệu ngoài, agent chọn tool; kết quả tool quay lại để mô hình tạo câu trả lời. **Supervisor** (bộ điều phối) là cách gọi cho thành phần phân công; **Worker** (tác nhân thực thi) là thành phần làm việc cụ thể. Đây là mô hình tư duy, không phải bảo đảm rằng mọi cấu hình Flowise đều có đúng hai loại node đó.

Dùng Chat Flow khi quy trình chủ yếu là hội thoại với các bước đã xác định. Dùng Agent Flow khi cần quyết định gọi công cụ, phối hợp nhiều vai trò hoặc điều phối linh hoạt. Một flow càng nhiều thành phần thì càng cần kiểm tra đường nối, đầu vào/đầu ra và quyền của công cụ. Việc lưu thành công không chứng minh câu trả lời đúng; hãy thử bằng đầu vào bình thường và đầu vào gây lỗi.

> [!TIP] Thử mẫu
> Marketplace có thể giúp bạn học cấu trúc nhanh. Sau khi nhập template, đổi một thành phần nhỏ, chẳng hạn prompt, rồi thử lại để hiểu thành phần đó ảnh hưởng ra sao.

> [!WARNING] Bảo vệ khóa
> Không viết khóa thật vào prompt, ghi chú, ví dụ công khai hoặc mã nguồn. Lưu khóa trong Credentials hoặc biến môi trường; chỉ cấp quyền cần thiết và tránh đưa giá trị bí mật vào ảnh chụp màn hình.

> [!NOTE] Phiên bản giao diện
> Tên mục, nút và khả năng có thể thay đổi theo phiên bản Flowise. Tài liệu khóa học nêu `npm update -g flowise` như một cách cập nhật cài đặt toàn cục; trước khi cập nhật, hãy xem hướng dẫn phù hợp với phương thức cài của bạn và kiểm tra thay đổi giao diện.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn flow trả lời câu hỏi về đơn hàng và tính tổng tiền của vài món.

1. Mở Chat Flows và tạo flow mới. Đặt tên dễ nhận biết như “Hỗ trợ đơn hàng thử”. Tên giúp phân biệt flow khi có nhiều bản thử.
2. Thêm cấu hình mô hình và prompt, yêu cầu hỏi lại khi thiếu mã đơn. Prompt không nên yêu cầu mô hình bịa trạng thái đơn hàng.
3. Nếu cần tra cứu trạng thái, nối một tool/API phù hợp và chỉ cho phép truy vấn dữ liệu mà tài khoản được xem. Nếu cần cộng các khoản, nối Calculator thay vì yêu cầu mô hình nhẩm một phép tính quan trọng.
4. Tạo hoặc chọn Credential cho dịch vụ liên quan; khóa được nhập trong mục quản lý xác thực, không chèn vào prompt. Nếu flow dùng endpoint bên ngoài, thiết lập API Key riêng để kiểm soát lời gọi đến Flowise.
5. Lưu flow và thử với một mã đơn hợp lệ giả định, sau đó thử câu hỏi thiếu mã đơn. Kiểm tra flow có hỏi thêm thông tin, gọi đúng công cụ và trả lời dựa trên kết quả hay không.

Lý do tách các phần là để prompt điều khiển cách phản hồi, tool thực hiện thao tác, còn credential cấp quyền kết nối. Khi lỗi, bạn có thể xác định lỗi nằm ở đầu vào, cấu hình công cụ hay xác thực thay vì sửa mọi thứ cùng lúc.

## 8. Thực hành
Tạo một flow thử nghiệm trả lời câu hỏi đơn giản và có thể tính tổng hai số. Dùng dữ liệu giả định, không nhập khóa thật vào nội dung flow. Nếu chưa có dịch vụ ngoài, chỉ làm phần giao diện và ghi lại chỗ cần credential.

- [ ] Tìm các mục Chat Flows, Agent Flows, Marketplace, Tools và Credentials.
- [ ] Tạo flow mới, đặt tên và thêm prompt yêu cầu nêu rõ khi thiếu dữ kiện.
- [ ] Thêm Calculator nếu phiên bản có sẵn; kiểm tra kết nối vào agent/worker.
- [ ] Lưu và thử một câu hỏi có đủ dữ kiện, một câu hỏi thiếu dữ kiện.
- [ ] Ghi lại biến nào có thể tái sử dụng, tài liệu nào cần lưu trong Document Stores.
- [ ] Kiểm tra không có khóa bí mật trong prompt hoặc phần ghi chú.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Một flow hợp lý có đầu vào, mô hình cùng prompt và Calculator được nối như công cụ, sau đó trả kết quả về cho người dùng. Prompt yêu cầu hỏi lại khi thiếu số liệu. Khóa nhà cung cấp được giữ trong Credentials; một endpoint công khai cần API Key của Flowise. Variables phù hợp với giá trị cấu hình dùng lại, còn tài liệu hướng dẫn hoặc dữ liệu truy vấn thuộc Document Stores. Cuối cùng, lưu flow và thử cả trường hợp đủ lẫn thiếu dữ kiện.
</details>

## 9. Những lỗi thường gặp
- **Nhầm Chat Flow với Agent Flow** — Chat Flow tập trung vào hội thoại; Agent Flow thường có điều phối và khả năng dùng công cụ phức tạp hơn.
- **Nhầm Tools với Credentials** — Tool thực hiện hành động hoặc truy vấn; Credential cấp thông tin để kết nối dịch vụ.
- **Nhầm API Key nhà cung cấp với API Key Flowise** — một khóa cho flow gọi dịch vụ mô hình; khóa kia kiểm soát ứng dụng gọi endpoint Flowise.
- **Nhầm Variables với Document Stores** — Variables chứa cấu hình tái sử dụng; Document Stores chứa tài liệu để lưu và truy vấn.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích luồng đi từ câu hỏi người dùng đến câu trả lời trong một flow.
2. Nêu một tình huống phù hợp với Chat Flow và một tình huống cần Agent Flow.
3. Phân biệt tool, credential và API Key của Flowise bằng ví dụ.
4. Giải thích khi nào nên dùng Variables và khi nào nên dùng Document Stores.

## 11. Câu hỏi ôn tập

### Câu 1
Khu vực nào phù hợp để duyệt và nhập flow mẫu?

A. Marketplace  
B. Credentials  
C. Variables  
D. API Keys  

**Đáp án:** A. **Giải thích:** Marketplace dùng để duyệt template. Credentials giữ thông tin xác thực, Variables giữ cấu hình dùng lại, còn API Keys quản lý khóa truy cập endpoint.

### Câu 2
Điều nào mô tả đúng nhất khác biệt thường gặp giữa Chat Flows và Agent Flows?

A. Chat Flows chỉ lưu tài liệu, Agent Flows chỉ đổi giao diện sáng tối.  
B. Chat Flows tập trung vào kịch bản trò chuyện; Agent Flows thường hỗ trợ điều phối và gọi công cụ phức tạp hơn.  
C. Chat Flows dùng khóa API, còn Agent Flows không thể dùng mô hình.  
D. Hai khu vực luôn có cùng chức năng và cấu hình.  

**Đáp án:** B. **Giải thích:** Đây là khác biệt về mục đích thường gặp. Các lựa chọn khác gán chức năng sai hoặc khẳng định tuyệt đối không đúng.

### Câu 3
Một agent cần cộng hai số do người dùng cung cấp. Thành phần nào phù hợp nhất để thực hiện phép tính?

A. Document Store  
B. Credential  
C. Calculator Tool  
D. Assistant name  

**Đáp án:** C. **Giải thích:** Calculator là công cụ thực hiện phép tính. Document Store lưu tài liệu; Credential phục vụ xác thực; tên assistant chỉ định danh trợ lý.

### Câu 4
Bạn muốn tái sử dụng prompt mặc định và đồng thời truy vấn tài liệu hướng dẫn. (Chọn nhiều) Chọn các khu vực phù hợp.

A. Variables để lưu prompt mặc định.  
B. API Keys để lưu toàn bộ nội dung hướng dẫn.  
C. Document Stores để quản lý tài liệu truy vấn.  
D. Marketplace để lưu khóa API bí mật.  

**Đáp án:** A, C. **Giải thích:** Variables phù hợp với giá trị cấu hình ngắn dùng lại; Document Stores quản lý tài liệu truy vấn. API Keys và Marketplace không đảm nhiệm các vai trò còn lại.

### Câu 5
Đúng hay sai: Có thể viết khóa API thật vào prompt vì chỉ mô hình mới nhìn thấy prompt.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khóa thật không nên đặt trong prompt vì nội dung có thể bị lưu, chia sẻ hoặc hiển thị qua quá trình vận hành. Hãy dùng Credentials hoặc biến môi trường.

### Câu 6
Mục nào được dùng để quản lý khóa cho ứng dụng bên ngoài gọi endpoint Flowise?

A. Assistants  
B. Tools  
C. Document Stores  
D. API Keys  

**Đáp án:** D. **Giải thích:** API Keys của Flowise quản lý khóa truy cập endpoint. Các mục còn lại có chức năng tổ chức trợ lý, công cụ hoặc tài liệu.

### Câu 7
Vì sao cần thử flow sau khi lưu template đã nhập từ Marketplace?

**Đáp án:** Template chỉ là điểm khởi đầu và có thể chưa phù hợp với prompt, dữ liệu hoặc quyền truy cập của bạn. Thử flow giúp kiểm tra kết nối, hành vi khi thiếu dữ kiện và việc dùng công cụ trước khi đưa vào công việc thật.

## 12. Tóm tắt kiến thức
- Chat Flows tạo kịch bản trò chuyện; Agent Flows thường hỗ trợ điều phối và dùng công cụ linh hoạt hơn.
- Marketplace giúp nhập mẫu, nhưng cần xem lại cấu hình và thử trước khi sử dụng.
- Tools thực hiện thao tác; Assistants đại diện nhiệm vụ; Variables giữ cấu hình; Document Stores quản lý tài liệu truy vấn.
- Credentials giữ thông tin xác thực dịch vụ; API Keys kiểm soát quyền truy cập endpoint Flowise.
- Lưu flow chưa đủ: cần thử trường hợp bình thường, thiếu dữ kiện và lỗi kết nối.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- Khái niệm LangChain, LangGraph, function calling, prompt, retriever và document store.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Flowise: giới thiệu, cài đặt, giao diện](./04-on-tap-flowise-gioi-thieu-cai-dat-giao-dien.md) để củng cố cách chọn khu vực, cấu hình thành phần và bảo vệ thông tin xác thực trước khi xây agent.
