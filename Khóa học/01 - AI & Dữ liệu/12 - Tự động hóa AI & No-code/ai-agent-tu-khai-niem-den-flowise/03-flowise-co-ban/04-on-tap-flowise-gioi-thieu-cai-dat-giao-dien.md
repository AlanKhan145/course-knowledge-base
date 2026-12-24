---
id: "agent-fw--14"
title: "Ôn tập: Flowise: giới thiệu, cài đặt, giao diện"
description: "Hệ thống hóa cách Flowise hoạt động, cài đặt local và nhận biết giao diện để chuẩn bị xây agent."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "nodejs", "on-tap"]
objectives:
  - "Giải thích vai trò của LangChain, LangGraph và Flowise trong quá trình xây dựng agent."
  - "Liệt kê các bước cài đặt, khởi động và xử lý lỗi Flowise local."
  - "So sánh Chat Flows, Agent Flows và các mục quản trị chính trên giao diện."
  - "Vận dụng kiến thức để chọn thành phần phù hợp cho một tình huống xây agent."
prerequisites:
  - "Giao diện Flowise: chatflow, agentflow, công cụ và credentials"
assessment: true
---

# Ôn tập: Flowise: giới thiệu, cài đặt, giao diện

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối ba mảnh kiến thức: nền tảng xây agent, cách chạy Flowise local và cách đọc giao diện. Nắm được chúng giúp bạn chẩn đoán lỗi cài đặt và biết nên bắt đầu workflow ở đâu.

## 1. Tổng quan

Module này đưa người học từ khái niệm xây tác nhân AI đến một công cụ trực quan để thử nghiệm. **LangChain** là thư viện nền tảng cho việc xây dựng agent; **LangGraph** mô hình hóa luồng điều khiển thành đồ thị; **Flowise** là công cụ no-code/low-code chạy trên LangGraph, giúp lắp ghép agent bằng giao diện kéo thả. Với Flowise, người mới có thể bắt đầu mà không cần viết nhiều mã; một số tác vụ function calling có thể cần một ít JavaScript. Python cũng có thể xuất hiện trong các công cụ hoặc bước xử lý chuyên biệt.

Chạy local nghĩa là khởi động dịch vụ trên máy của mình. Cách này thuận tiện khi học và phát triển ban đầu vì không cần trả phí hosting, dữ liệu và mã nằm trên máy, và quy trình khởi động đơn giản. Tuy vậy, việc tải gói cài đặt ban đầu vẫn cần kết nối mạng. Có ba hướng triển khai được giới thiệu: chạy trực tiếp bằng Node.js, clone repository và cấu hình trong thư mục riêng cho dự án lớn, hoặc triển khai cloud như Render, AWS hay Azure. Hướng cloud được để dành cho phần học sau.

Flowise giúp thiết kế các luồng trò chuyện và agent. Giao diện có nơi tạo flow, tìm mẫu, nối công cụ, quản lý credentials, biến, API key và kho tài liệu. Các ví dụ trong lộ trình gồm agent viết truyện, tạo nội dung mạng xã hội, tìm thông tin và soạn email, cũng như trợ lý tài chính dùng Python để trực quan hóa dữ liệu và lưu kết quả. Phần này ôn nền tảng để bước sang xây agent đầu tiên.

## 2. Mục tiêu học tập

- [ ] Giải thích được mối quan hệ giữa LangChain, LangGraph và Flowise.
- [ ] Liệt kê được lệnh cài đặt, chạy và cập nhật Flowise local.
- [ ] Nhận diện được chức năng của các mục giao diện Flowise.
- [ ] Chọn được cấu trúc hoặc thành phần phù hợp cho một tình huống đơn giản.

## 3. Kiến thức cần chuẩn bị

Nên ôn lại [Flowise, LangGraph và lộ trình xây agent](./01-flowise-langgraph-va-lo-trinh-xay-agent.md) để hiểu vì sao dùng giao diện dựng luồng. Xem [Cài Node.js, Flowise và xử lý lỗi cài đặt](./02-cai-node-js-flowise-va-xu-ly-loi-cai-dat.md) để nhớ các lệnh và cách kiểm tra phiên bản. Bài nền gần nhất là [Giao diện Flowise: chatflow, agentflow, công cụ và credentials](./03-giao-dien-flowise-chatflow-agentflow-cong-cu-va.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["LangChain"] --> B["LangGraph"]
B --> C["Flowise"]
C --> D["Chat Flows"]
C --> E["Agent Flows"]
C --> F["Tools"]
C --> G["Credentials"]
C --> H["Document Stores"]
I["Node.js và npm"] --> C
```

LangChain cung cấp nền tảng thành phần để xây ứng dụng với mô hình ngôn ngữ. LangGraph biểu diễn cách các bước và tác nhân chuyển quyền cho nhau dưới dạng đồ thị. Flowise cho phép dựng những luồng đó bằng giao diện, còn Node.js và npm là môi trường và trình quản lý gói cần thiết cho cách cài local được học. Chat Flows, Agent Flows và Tools phục vụ việc thiết kế hành vi; Credentials và Document Stores hỗ trợ kết nối dịch vụ và dữ liệu. Tên nút có thể thay đổi theo phiên bản, nên hãy đối chiếu giao diện đang dùng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **LangChain** (thư viện xây ứng dụng LLM) | Thư viện nền tảng kết hợp mô hình, prompt, công cụ và dữ liệu. | Dùng mô hình cùng công cụ tìm kiếm. |
| **LangGraph** (đồ thị điều khiển) | Lớp trừu tượng trên LangChain, biểu diễn luồng điều khiển dưới dạng đồ thị. | Supervisor phân việc cho worker. |
| **Flowise** (công cụ dựng luồng trực quan) | Công cụ no-code/low-code chạy trên LangGraph, hỗ trợ thiết kế agent bằng giao diện kéo thả. | Nối node mô hình với node công cụ. |
| **no-code/low-code** (không mã/ít mã) | Xây ứng dụng chủ yếu bằng cấu hình trực quan, có thể bổ sung ít mã khi cần. | Kéo node rồi viết hàm JavaScript cho logic riêng. |
| **local** (chạy trên máy cá nhân) | Chạy dịch vụ trên máy người dùng thay vì thuê hosting riêng. | Mở Flowise trong trình duyệt qua localhost. |
| **LTS** (hỗ trợ dài hạn) | Nhánh phát hành được ưu tiên về độ ổn định cho phần lớn dự án. | Chọn LTS khi cài Node.js để học. |
| **Current** (phiên bản hiện hành) | Nhánh Node.js có tính năng mới nhất, cập nhật nhanh hơn. | Chọn khi cần thử tính năng mới. |
| **npm** (trình quản lý gói Node.js) | Công cụ cài và cập nhật gói JavaScript, trong đó có Flowise. | `npm install -g flowise`. |
| **NVM** (trình quản lý phiên bản Node.js) | Công cụ cho phép cài và chuyển giữa nhiều phiên bản Node.js. | Dùng `nvm use` để chọn bản đã cài. |
| **Chat Flows** (luồng trò chuyện) | Khu vực thiết kế và lưu kịch bản chat; node có thể cấu hình mô hình, prompt hoặc retriever. | Chatbot hỏi đáp theo tài liệu. |
| **Agent Flows** (luồng agent) | Khu vực tạo agent có thể điều phối nhiều bước, worker hoặc công cụ. | Supervisor phân nhiệm vụ cho worker. |
| **Marketplace** (thư viện mẫu) | Nơi duyệt flow và template mẫu để nhập rồi điều chỉnh. | Nhập mẫu Q&A rồi đổi dữ liệu. |
| **Tools** (công cụ) | Khả năng agent có thể gọi để thực hiện việc cụ thể. | Calculator, DateTime hoặc webhook. |
| **function calling** (gọi hàm) | Cơ chế để mô hình yêu cầu gọi công cụ hoặc hàm phù hợp với tác vụ. | Agent gọi Calculator để tính. |
| **Assistants** (trợ lý) | Cấu hình trợ lý chuyên trách theo mục đích, có thể dùng chung trong nhiều flow. | Trợ lý email hoặc tiếp cận khách hàng. |
| **Credentials** (thông tin xác thực) | Nơi quản lý thông tin nhạy cảm cần để kết nối dịch vụ. | Thông tin xác thực nhà cung cấp mô hình. |
| **Variables** (biến dùng chung) | Giá trị có tên để tái sử dụng trong các phần của flow. | Biến `default_prompt` hoặc `timeout`. |
| **API Keys** (khóa API) | Khóa kiểm soát việc gọi endpoint Flowise từ ứng dụng khác. | Ứng dụng gọi endpoint được bảo vệ. |
| **Document Stores** (kho tài liệu) | Nơi cấu hình lưu và truy vấn tài liệu từ tệp hoặc hệ thống dữ liệu. | Chuẩn bị tài liệu nội bộ để truy vấn. |
| **Supervisor–Worker** (điều phối viên–tác nhân thực thi) | Mô hình trong đó supervisor phân việc, worker thực hiện phần việc chuyên biệt. | Worker viết nội dung, worker khác tạo tiêu đề. |

## 6. Ví dụ minh họa

**Câu về phiên bản Node.js:** Nếu `node -v` cho thấy bản đang dùng nằm ngoài dải mà tài liệu khóa học nêu cho Flowise, hãy kiểm tra tương thích trước khi cài lại. Tài liệu khóa học đề cập Node.js 18.x, 19.x hoặc 20.x và gợi ý 20.6.0; đây là thông tin gắn với phiên bản Flowise tại thời điểm tài liệu được biên soạn, không phải cam kết tương thích vĩnh viễn. NVM giúp cài một bản phù hợp và chuyển sang bản đó. Chỉ nâng quyền quản trị khi lỗi thực sự liên quan quyền cài global.

**Câu về chọn Chat Flows hay Agent Flows:** Nếu chatbot chủ yếu nhận câu hỏi và trả lời theo prompt hoặc retriever, Chat Flows là lựa chọn dễ bắt đầu. Nếu cần supervisor phân việc cho nhiều worker hoặc nối công cụ để agent quyết định khi nào gọi, hãy cân nhắc Agent Flows. Loại node và khả năng cụ thể phụ thuộc phiên bản.

**Câu về Credentials và Variables:** API key là bí mật dùng để xác thực dịch vụ, nên đặt trong Credentials hoặc biến môi trường; không chép khóa thật vào prompt hay mã nguồn. Một biến như `default_prompt` dùng để tái sử dụng cấu hình, nhưng không thay thế cơ chế bảo vệ bí mật.

## 7. Những lỗi thường gặp

- **LangChain và LangGraph:** LangChain là thư viện nền tảng; LangGraph bổ sung cách biểu diễn luồng điều khiển bằng đồ thị.
- **Chat Flows và Agent Flows:** Cả hai đều tạo luồng, nhưng Agent Flows phù hợp hơn khi cần điều phối agent, worker và công cụ. Tên gọi và node cụ thể có thể đổi theo phiên bản.
- **Flowise và Node.js:** Flowise là ứng dụng; Node.js là môi trường chạy ứng dụng JavaScript. Cài Node.js không đồng nghĩa Flowise đã được cài.
- **`npx flowise start` và cài global:** `npm install -g flowise` cài gói global; `npx flowise start` khởi chạy. Sau khi cài global cũng có thể dùng `flowise start`.
- **local và cloud:** Local chạy trên máy cá nhân; cloud deploy đưa dịch vụ lên hạ tầng từ xa. Local chủ động dữ liệu hơn trong môi trường học, nhưng không tự động bảo đảm an toàn.
- **Credentials và Variables:** Credentials dành cho thông tin xác thực; Variables dùng cho giá trị cấu hình tái sử dụng. Không đặt bí mật vào nội dung flow không được bảo vệ.
- **API Keys và Credentials:** API Keys kiểm soát ứng dụng gọi endpoint Flowise; Credentials giúp Flowise xác thực khi kết nối dịch vụ bên ngoài.
- **Lỗi cài đặt và lỗi workflow:** Phiên bản Node.js, quyền hạn hoặc cài đặt hỏng có thể ngăn ứng dụng khởi chạy. Lỗi prompt hay công cụ cần kiểm tra sau khi giao diện hoạt động.

## 8. Câu hỏi ôn tập

### Câu 1

Vai trò nào mô tả đúng nhất quan hệ giữa LangChain, LangGraph và Flowise?

A. LangChain là giao diện kéo thả, LangGraph là kho tài liệu, Flowise là trình quản lý gói.  
B. LangChain cung cấp nền tảng thành phần, LangGraph mô hình hóa luồng điều khiển, Flowise giúp dựng luồng trực quan.  
C. LangGraph cài Node.js, LangChain tạo API key, Flowise chỉ lưu prompt.  
D. Flowise thay thế hoàn toàn cả Node.js lẫn các mô hình ngôn ngữ.  

**Đáp án:** B. **Giải thích:** B phân biệt đúng vai trò. A và C gán sai chức năng; D nhầm công cụ thiết kế với môi trường chạy và mô hình.

### Câu 2

Flowise local phù hợp nhất với lựa chọn triển khai nào khi người học đang phát triển ban đầu?

A. Thuê máy chủ cloud dù chỉ cần thử flow trên máy.  
B. Chỉ clone repository và tự sửa mã nguồn cho mọi bài tập.  
C. Đăng flow lên Marketplace trước khi chạy thử.  
D. Chạy trực tiếp bằng Node.js trên máy, không cần hosting riêng cho giai đoạn học.  

**Đáp án:** D. **Giải thích:** D là cách local đơn giản được giới thiệu. A và B là lựa chọn khác, không bắt buộc cho bước đầu; C không phải phương thức triển khai.

### Câu 3

Lệnh nào kiểm tra phiên bản Node.js hiện tại?

A. `node -v`  
B. `npm update -g flowise`  
C. `nvm use`  
D. `flowise start`  

**Đáp án:** A. **Giải thích:** `node -v` hiển thị phiên bản Node.js. B cập nhật Flowise, C chuyển phiên bản đã cài, D khởi chạy Flowise.

### Câu 4

Để cài Flowise global bằng npm theo quy trình được học, dùng lệnh nào?

A. `npx flowise update`  
B. `node install flowise`  
C. `npm install -g flowise`  
D. `nvm install flowise`  

**Đáp án:** C. **Giải thích:** C cài gói Flowise global. A không phải lệnh cài đặt đã nêu; B và D dùng sai công cụ.

### Câu 5

Sau khi Flowise đã được cài global, lệnh nào có thể dùng để khởi động server?

A. `npm install -g flowise`  
B. `flowise start`  
C. `nvm list`  
D. `npm -v`  

**Đáp án:** B. **Giải thích:** B khởi động Flowise đã cài global. A cài gói, C liệt kê phiên bản Node.js qua NVM, D kiểm tra npm.

### Câu 6

Đúng hay sai: Khi đóng terminal đang chạy server Flowise local, server có thể dừng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Terminal giữ tiến trình chạy lệnh khởi động; đóng terminal thường kết thúc tiến trình đó.

### Câu 7

Trong giao diện Flowise, nơi nào phù hợp để tìm workflow mẫu rồi nhập về chỉnh sửa?

A. Credentials  
B. API Keys  
C. Variables  
D. Marketplace  

**Đáp án:** D. **Giải thích:** Marketplace là nơi duyệt và dùng template. Ba mục còn lại phục vụ xác thực, khóa gọi API hoặc giá trị cấu hình.

### Câu 8

Một flow cần gọi máy tính để thực hiện phép tính. Thành phần nào cần được kết nối với worker để hỗ trợ việc đó?

A. Document Stores  
B. Tools  
C. API Keys  
D. Chế độ giao diện sáng/tối  

**Đáp án:** B. **Giải thích:** Calculator thuộc nhóm Tools và có thể được kết nối để agent gọi. Document Stores lưu/truy vấn tài liệu; API Keys và chế độ giao diện không thực hiện phép tính.

### Câu 9

Đúng hay sai: Credentials và Variables có cùng mục đích, nên có thể dùng thay thế nhau cho mọi dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Credentials quản lý thông tin xác thực; Variables tái sử dụng giá trị cấu hình. Phân biệt này quan trọng khi xử lý bí mật.

### Câu 10

Giả sử một nhóm muốn tạo trợ lý hỏi đáp đơn giản, đồng thời cần mô hình và retriever trong luồng. Khu vực nào là điểm bắt đầu hợp lý?

A. Chat Flows, vì node có thể cấu hình mô hình và retriever.  
B. API Keys, vì mục này dựng prompt và retriever.  
C. Credentials, vì mục này điều phối worker.  
D. NVM, vì công cụ này thiết kế chat.  

**Đáp án:** A. **Giải thích:** Chat Flows hỗ trợ kịch bản trò chuyện và có thể cấu hình mô hình, prompt hoặc retriever. Các mục khác không thiết kế hội thoại.

### Câu 11

Chọn tất cả các ý đúng về NVM và các lệnh quản lý Node.js (chọn nhiều).

A. `nvm list` có thể hiển thị các phiên bản đã cài.  
B. `nvm use` chuyển sang phiên bản Node.js mong muốn đã cài.  
C. NVM thay thế Flowise và tạo flow bằng giao diện.  
D. `nvm install` có thể cài phiên bản Node.js được chỉ định.  

**Đáp án:** A, B, D. **Giải thích:** A, B và D mô tả việc quản lý phiên bản Node.js. C sai vì NVM không phải công cụ dựng flow.

### Câu 12

Một người cài Flowise bằng `npm install -g flowise` rồi muốn cập nhật gói global theo lệnh trong tài liệu khóa học. Lệnh nào phù hợp?

A. `node -v flowise`  
B. `nvm update -g flowise`  
C. `npm update -g flowise`  
D. `flowise marketplace`  

**Đáp án:** C. **Giải thích:** C cập nhật gói Flowise global. A kiểm tra Node.js theo cú pháp sai; B dùng NVM sai mục đích; D không phải lệnh cập nhật.

### Câu 13

Giả sử một nhóm muốn lưu tài liệu để agent truy vấn, đồng thời dùng API key của nhà cung cấp mô hình. Hãy nêu hai mục giao diện phù hợp và chức năng của từng mục.

**Đáp án:** Document Stores phù hợp để cấu hình lưu và truy vấn tài liệu. Credentials phù hợp để quản lý thông tin xác thực cho dịch vụ mô hình; khóa thật nên được giữ trong mục này hoặc biến môi trường.

### Câu 14

Đúng hay sai: Local có nghĩa là Flowise không cần kết nối Internet, kể cả khi tải gói npm lần đầu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chạy server local không đòi hosting riêng, nhưng tải gói npm ban đầu thường cần mạng.

## 9. Tóm tắt kiến thức

- LangChain là thư viện nền tảng; LangGraph biểu diễn luồng điều khiển; Flowise giúp dựng luồng trực quan.
- Node.js và npm là phần chuẩn bị để cài và chạy Flowise local.
- Các lệnh chính gồm `npm install -g flowise`, `npx flowise start` và `npm update -g flowise`.
- Khi cài lỗi, kiểm tra phiên bản Node.js, quyền cài global và khả năng cài Flowise cũ bị hỏng.
- Chat Flows tập trung vào kịch bản trò chuyện; Agent Flows phù hợp cấu trúc agent nhiều bước hơn.
- Marketplace cung cấp mẫu; Tools cung cấp hành động; Credentials, Variables, API Keys và Document Stores có chức năng khác nhau.
- Tên mục và nút giao diện có thể đổi theo phiên bản; hãy kiểm tra giao diện đang sử dụng.

## 10. Bài học tiếp theo

Tiếp tục với [Agent đầu tiên: giám đốc, người viết và bộ sinh tiêu đề](../04-xay-agent/01-agent-dau-tien-giam-doc-nguoi-viet-va-bo-sinh-tieu.md), nơi supervisor, worker và function calling được áp dụng vào một agent cụ thể.
