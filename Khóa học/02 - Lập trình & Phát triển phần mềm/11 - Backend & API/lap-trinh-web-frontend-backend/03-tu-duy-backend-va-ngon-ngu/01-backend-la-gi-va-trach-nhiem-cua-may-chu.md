---
id: "webdev--12"
title: "Backend là gì và trách nhiệm của máy chủ"
description: "Giải thích được frontend, backend, trách nhiệm của máy chủ và các thành phần thường dùng trong một hệ thống backend."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["frontend", "backend", "may-chu", "ngon-ngu-lap-trinh"]
objectives:
  - "Giải thích được frontend, backend và vai trò của máy chủ trong ứng dụng web."
  - "Mô tả được cách backend nhận yêu cầu, xử lý logic, làm việc với dữ liệu và trả kết quả."
  - "Liệt kê được các thành phần thường đi cùng backend và nêu vai trò cơ bản của chúng."
  - "So sánh được Python, Java và JavaScript chạy với Node.js theo bối cảnh sử dụng."
prerequisites:
  - "Ôn tập: Xây dựng giao diện web"
assessment: true
---

# Backend là gì và trách nhiệm của máy chủ
> [!SUMMARY] Tóm tắt nhanh
> Ứng dụng web thường có phần giao diện người dùng và phần xử lý phía máy chủ. Bài này giúp bạn hình dung máy chủ nhận yêu cầu, kiểm tra và xử lý dữ liệu, phối hợp với các thành phần khác rồi gửi kết quả về.

## 1. Tổng quan

Một website không chỉ là những gì hiện ra trên màn hình. Khi người dùng đăng nhập, xem sản phẩm hoặc đặt hàng, ứng dụng còn phải kiểm tra thông tin, áp dụng quy tắc và lưu dữ liệu. Công việc thường được nhìn qua hai phần là frontend và backend, dù một sản phẩm thực tế có thể được chia thành nhiều dịch vụ và lớp hơn. Bài này mở đầu Module 3, nối kiến thức làm giao diện với tư duy xử lý phía máy chủ. Bạn sẽ có bản đồ khái quát trước khi học từng ngôn ngữ backend.

## 2. Mục tiêu học tập

- [ ] Giải thích được frontend, backend và vai trò của máy chủ trong ứng dụng web.
- [ ] Mô tả được cách backend nhận yêu cầu, xử lý logic, làm việc với dữ liệu và trả kết quả.
- [ ] Liệt kê được các thành phần thường đi cùng backend và nêu vai trò cơ bản của chúng.
- [ ] So sánh được Python, Java và JavaScript chạy với Node.js theo bối cảnh sử dụng.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập: Xây dựng giao diện web](../02-html-css-javascript/07-on-tap-xay-dung-giao-dien-web.md). Hãy nhớ **frontend** là phần trình duyệt hiển thị và người dùng tương tác, thường được xây dựng bằng HTML, CSS và JavaScript. Khi trình duyệt cần dữ liệu hoặc một thao tác cần được xử lý, nó có thể gửi một **request** (yêu cầu) tới máy chủ và nhận một **response** (phản hồi).

## 4. Thử đoán trước

1. Khi nhấn nút đăng nhập, phần nào có thể kiểm tra thông tin tài khoản?
2. Nếu trang cần hiển thị danh sách sản phẩm mới nhất, dữ liệu có thể đến từ đâu?
3. Một ngôn ngữ lập trình có đủ để tạo nên toàn bộ hệ thống backend không?

## 5. Kiến thức cốt lõi

### 5.1. Frontend và backend cùng tạo nên ứng dụng web

**Web development** (phát triển web) thường được chia thành **frontend development** (phát triển giao diện phía người dùng) và **backend development** (phát triển phần xử lý phía máy chủ). Đây là cách chia nhập môn hữu ích: frontend tập trung vào những gì người dùng nhìn thấy và thao tác; backend xử lý dữ liệu, quy tắc và việc phối hợp với hệ thống khác.

Frontend có thể gồm trang chủ, menu, nút bấm, biểu mẫu đăng nhập, danh sách sản phẩm, bảng dữ liệu, màu sắc, bố cục và hiệu ứng. HTML tạo cấu trúc, CSS trình bày, còn JavaScript có thể xử lý tương tác trong trình duyệt. Backend không nhất thiết hiện ra trực tiếp trên màn hình, nhưng kết quả của nó ảnh hưởng tới giao diện: ví dụ danh sách sản phẩm được trả về để frontend hiển thị.

### 5.2. Máy chủ làm gì?

**Backend** là phần xử lý phía sau ứng dụng. Nó thường chạy trên **server** (máy chủ), tức máy tính hoặc môi trường cung cấp dịch vụ qua mạng. Máy chủ nhận yêu cầu từ client, kiểm tra dữ liệu, thực thi **business logic** (logic nghiệp vụ), truy cập cơ sở dữ liệu khi cần, kiểm tra danh tính và quyền, rồi tạo phản hồi cho client. Backend cũng có thể kết nối dịch vụ khác như dịch vụ gửi email.

```mermaid
flowchart LR
 A["Người dùng"] --> B["Frontend trên trình duyệt"]
 B --> C["Request"]
 C --> D["Backend trên máy chủ"]
 D --> E["Database hoặc dịch vụ"]
 E --> D
 D --> F["Response"]
 F --> B
```

Sơ đồ mô tả luồng tổng quát. Có ứng dụng không cần truy vấn database ở mọi request; backend cũng có thể lấy dữ liệu từ bộ nhớ đệm hoặc dịch vụ bên ngoài. Cụ thể hơn về HTTP và API sẽ được học ở module sau.

### 5.3. Ngôn ngữ backend và hệ sinh thái

**Ngôn ngữ lập trình backend** là ngôn ngữ dùng để viết logic chạy phía server. Lập trình viên dùng nó để tạo chức năng đăng nhập, đăng ký, quản lý đơn hàng, xử lý thanh toán, tạo API, truy xuất dữ liệu, gửi email và kiểm tra quyền truy cập. Ngôn ngữ giúp mô tả server phải làm gì khi nhận yêu cầu; nó không tự thay thế mọi thành phần khác của hệ thống.

| Thành phần | Vai trò cơ bản | Ví dụ |
|---|---|---|
| Database (cơ sở dữ liệu) | Lưu và đọc thông tin người dùng, sản phẩm, đơn hàng, bài viết, lịch sử giao dịch | MySQL, PostgreSQL, MongoDB, Redis |
| Framework (khung ứng dụng) | Cung cấp cấu trúc và công cụ để tổ chức backend | Django, Flask, FastAPI, Spring Boot, Express.js, NestJS |
| Web server (máy chủ web) | Tiếp nhận hoặc chuyển tiếp request và trả response; cách dùng tùy kiến trúc | Nginx, Apache, Uvicorn, Gunicorn, máy chủ tích hợp trong Node.js |
| API (giao diện lập trình ứng dụng) | Quy ước để frontend hoặc ứng dụng di động yêu cầu chức năng, dữ liệu | API đăng nhập, API lấy sản phẩm, API tạo đơn hàng |
| Authentication (xác thực) | Kiểm tra người dùng là ai | Luồng đăng nhập |
| Deployment (triển khai) | Đưa ứng dụng tới môi trường để người dùng truy cập | Máy chủ hoặc nền tảng triển khai |
| Caching (bộ nhớ đệm) | Giữ tạm dữ liệu để phục vụ lại nhanh hơn trong tình huống phù hợp | Redis có thể được dùng làm bộ nhớ đệm |
| Message queue (hàng đợi thông điệp) | Chuyển việc cần xử lý sang hàng đợi, thường hữu ích trong hệ thống lớn | Xử lý tác vụ nền |

Framework thường giúp tạo route (đường dẫn xử lý), nhận request và tạo response, quản lý middleware (lớp xử lý trung gian), kết nối database và tổ chức mã rõ ràng hơn. Các tên trong bảng là ví dụ công nghệ thường gặp, không phải danh sách bắt buộc cho mọi ứng dụng.

### 5.4. Một số lựa chọn ngôn ngữ

**Python** nổi tiếng với cú pháp dễ đọc và dễ học. Ngôn ngữ này có cộng đồng lớn, nhiều framework, hỗ trợ phát triển nhanh và được dùng cho web lẫn AI, dữ liệu, tự động hóa. Nó thường phù hợp với người mới học, người thích mã dễ đọc hoặc muốn kết hợp web với các lĩnh vực đó.

**Java** là ngôn ngữ lâu đời, được dùng rộng rãi trong doanh nghiệp. Java có hệ sinh thái mạnh, cấu trúc rõ, hiệu năng tốt và độ ổn định cao. Nó thường hợp với backend doanh nghiệp, dự án lớn hoặc người muốn làm việc với cấu trúc và kiến trúc chặt chẽ.

**JavaScript** là ngôn ngữ lập trình; **Node.js** là môi trường chạy JavaScript phía server. Vì vậy, người phát triển viết mã bằng JavaScript và Node.js cho phép mã đó chạy ở backend. JavaScript cũng được dùng trên trình duyệt, nên cùng một ngôn ngữ có thể xuất hiện ở frontend và backend. Express.js và NestJS là hai framework thường gặp trong hệ sinh thái này.

## 6. Giải thích chi tiết

Hãy phân biệt nơi người dùng thao tác với nơi hệ thống quyết định và lưu trạng thái. Frontend có thể kiểm tra sơ bộ để báo thiếu trường email, giúp biểu mẫu phản hồi nhanh. Nhưng kiểm tra ở trình duyệt không đủ để bảo vệ dữ liệu: người dùng có thể gửi request trực tiếp hoặc sửa dữ liệu trước khi gửi. Backend cần kiểm tra lại dữ liệu và quyền truy cập trước khi thực hiện thao tác quan trọng.

Trong hệ thống đăng nhập, frontend thu thập email và mật khẩu rồi gửi request. Backend kiểm tra dữ liệu đầu vào, truy vấn database để tìm tài khoản, so sánh mật khẩu theo cách an toàn, rồi trả kết quả thành công hoặc thất bại. Giao diện có thể dựa vào phản hồi để hiện thông báo hoặc chuyển sang màn hình phù hợp. Backend không nên gửi mật khẩu lưu trữ về frontend.

> [!TIP] Tách vai trò
> Hãy tự hỏi: việc này cần hiển thị và tương tác ở trình duyệt, hay cần kiểm tra quy tắc, quyền và dữ liệu đáng tin cậy? Câu trả lời thường gợi ý phần việc thuộc frontend hay backend.

Việc chọn ngôn ngữ phụ thuộc nhu cầu dự án, sở thích cá nhân và hệ sinh thái công cụ. Hệ sinh thái gồm framework, thư viện, tài liệu, cộng đồng và khả năng kết nối với những phần khác. Không có một ngôn ngữ luôn tốt nhất cho mọi dự án. Người mới có thể ưu tiên ngôn ngữ dễ tiếp cận; dự án doanh nghiệp có thể cần cân nhắc cấu trúc, độ ổn định và công cụ sẵn có; dự án kết hợp web với dữ liệu có thể thấy Python thuận tiện. Đây là tiêu chí suy xét, không phải cam kết rằng một ngôn ngữ tự động giải quyết mọi yêu cầu.

> [!WARNING] Đừng chỉ học cú pháp
> Biết một ngôn ngữ là nền tảng, nhưng backend thực tế còn cần hiểu database, framework, web server, API, xác thực, triển khai và các công cụ phù hợp. Cache và message queue thường được cân nhắc khi kiến trúc cần chúng, đặc biệt trong hệ thống lớn; không phải ứng dụng nào cũng cần ngay từ đầu.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến có trang sản phẩm và nút “Đặt hàng”. Người dùng đã đăng nhập, chọn sản phẩm rồi gửi đơn.

1. Frontend hiển thị sản phẩm, số lượng và nút đặt hàng. Khi người dùng gửi biểu mẫu, frontend gửi mã sản phẩm và số lượng trong request.
2. Backend nhận yêu cầu và kiểm tra dữ liệu: mã sản phẩm có hợp lệ không, số lượng có phải giá trị được chấp nhận không, tài khoản có được phép tạo đơn không.
3. Backend làm việc với database để đọc thông tin sản phẩm và tạo đơn hàng theo quy tắc của ứng dụng. Nếu cần gửi email xác nhận, backend có thể kết nối dịch vụ email; một hệ thống lớn có thể đưa tác vụ đó vào message queue.
4. Backend trả response cho frontend. Giao diện thông báo kết quả hoặc hướng dẫn người dùng sửa dữ liệu.

Lý do xử lý quy tắc và quyền ở backend là client không đáng tin cậy để tự quyết định đơn hàng có hợp lệ hay không. Frontend vẫn có thể kiểm tra trước để trải nghiệm thuận tiện, nhưng backend là nơi xác nhận trước khi ghi dữ liệu quan trọng.

## 8. Thực hành

Chọn chức năng “đăng ký tài khoản” của một website giả định. Viết ra luồng từ khi người dùng điền biểu mẫu đến khi nhận phản hồi. Phân loại việc nào thuộc frontend, việc nào thuộc backend và thành phần nào hỗ trợ backend.

- [ ] Nêu ít nhất hai việc frontend thực hiện.
- [ ] Nêu ít nhất ba việc backend thực hiện.
- [ ] Chỉ ra dữ liệu nào có thể được lưu trong database.
- [ ] Nêu một framework hoặc web server có thể tham gia và vai trò của nó.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Frontend hiển thị biểu mẫu, nhận email và mật khẩu, rồi gửi request. Backend kiểm tra dữ liệu, kiểm tra email có thể dùng để đăng ký hay chưa, tạo bản ghi tài khoản và trả response. Database lưu thông tin tài khoản theo thiết kế an toàn của ứng dụng. Framework như Express.js có thể giúp định nghĩa route và xử lý request/response; một web server như Nginx có thể đứng trước ứng dụng trong một số kiến trúc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm frontend với toàn bộ website** — frontend chỉ là phần giao diện và tương tác phía người dùng; ứng dụng còn có thể cần backend và dữ liệu phía máy chủ.
- **Nhầm backend với database** — backend chứa logic điều phối và xử lý; database là một thành phần lưu trữ mà backend có thể truy cập.
- **Nhầm JavaScript với Node.js** — JavaScript là ngôn ngữ; Node.js là môi trường cho phép chạy JavaScript phía server.
- **Nhầm framework với ngôn ngữ** — framework là bộ công cụ và cấu trúc xây trên nền tảng ngôn ngữ, chẳng hạn Express.js dùng trong hệ sinh thái JavaScript.

## 10. Giải thích bằng lời của bạn

1. Frontend và backend khác nhau ở trách nhiệm nào?
2. Máy chủ làm gì sau khi nhận request đăng nhập?
3. Vì sao backend thường cần database và framework?
4. Bạn sẽ cân nhắc những yếu tố nào khi chọn ngôn ngữ backend?

## 11. Câu hỏi ôn tập

### Câu 1

Phần nào thường hiển thị menu, nút bấm và biểu mẫu để người dùng thao tác trong trình duyệt?

A. Database lưu trữ  
B. Frontend  
C. Message queue  
D. Máy chủ web  

**Đáp án:** B. **Giải thích:** Frontend là phần người dùng nhìn thấy và tương tác; các lựa chọn còn lại phục vụ lưu trữ, hàng đợi hoặc tiếp nhận và phục vụ yêu cầu.

### Câu 2

Ngôn ngữ lập trình backend được dùng chủ yếu để làm gì?

A. Chỉ chọn màu sắc và cỡ chữ cho trang  
B. Lưu tệp trực tiếp mà không cần ứng dụng  
C. Viết logic để server xử lý yêu cầu và tạo kết quả  
D. Thay thế mọi database và web server  

**Đáp án:** C. **Giải thích:** Ngôn ngữ giúp lập trình viên viết logic xử lý phía server; nó không tự thay thế các thành phần khác.

### Câu 3

JavaScript và Node.js có quan hệ nào?

A. JavaScript là ngôn ngữ; Node.js cho phép chạy JavaScript phía server  
B. Node.js là ngôn ngữ; JavaScript chỉ là một database  
C. Cả hai đều là framework giao diện  
D. Node.js là cú pháp thay thế cho HTML  

**Đáp án:** A. **Giải thích:** JavaScript là ngôn ngữ lập trình, còn Node.js là môi trường chạy nó ở phía server.

### Câu 4

Những thành phần nào có thể đi cùng backend trong một ứng dụng? (chọn nhiều)

A. Database để lưu và đọc dữ liệu  
B. Framework hỗ trợ tổ chức và xử lý request  
C. Caching hoặc message queue khi nhu cầu kiến trúc phù hợp  
D. Chỉ có ngôn ngữ lập trình, không cần thành phần nào khác  

**Đáp án:** A, B, C. **Giải thích:** Backend thường phối hợp với database và framework; caching hoặc message queue cũng có thể được dùng tùy tình huống. Phương án D bỏ qua các thành phần hỗ trợ thường gặp.

### Câu 5

Đúng hay sai: Backend có thể cần kiểm tra dữ liệu và quyền truy cập trước khi ghi đơn hàng vào database.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Backend xử lý logic nghiệp vụ và kiểm tra quyền; việc xác nhận trước khi ghi dữ liệu giúp không dựa vào dữ liệu do client tự quyết định.

### Câu 6

Người mới muốn kết hợp phát triển web với AI, dữ liệu hoặc tự động hóa có thể cân nhắc ngôn ngữ nào theo những đặc điểm đã học?

A. Java, vì chỉ Java mới tạo được API  
B. CSS, vì đây là ngôn ngữ backend đa dụng  
C. Redis, vì đây là framework Python  
D. Python, nhờ cú pháp dễ đọc và hệ sinh thái dùng cho web lẫn AI/data  

**Đáp án:** D. **Giải thích:** Python thường phù hợp với người mới và có thể dùng cho web, AI, dữ liệu, tự động hóa. Java là ngôn ngữ backend nhưng không phải lựa chọn duy nhất để tạo API; Redis là database, còn CSS phục vụ trình bày.

### Câu 7

Vì sao chọn ngôn ngữ backend cần xét cả nhu cầu dự án, sở thích cá nhân và hệ sinh thái công cụ?

**Đáp án:** Nhu cầu dự án quyết định loại chức năng và kiến trúc cần hỗ trợ; sở thích ảnh hưởng khả năng học và làm việc lâu dài. Framework, thư viện, tài liệu và cộng đồng trong hệ sinh thái cũng tác động đến cách phát triển ứng dụng, nên không có một ngôn ngữ tốt nhất cho mọi trường hợp.

## 12. Tóm tắt kiến thức

- Frontend là phần người dùng nhìn thấy và tương tác; backend xử lý phía sau hệ thống.
- Máy chủ nhận request, áp dụng logic, làm việc với dữ liệu hoặc dịch vụ rồi trả response.
- Backend có thể đi cùng database, framework, web server, API, xác thực, triển khai, caching và message queue.
- Python, Java và JavaScript chạy với Node.js đều là những lựa chọn backend có đặc điểm và bối cảnh sử dụng khác nhau.
- Chọn công nghệ nên dựa vào nhu cầu dự án, sở thích và hệ sinh thái công cụ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- Khái niệm HTTP request và response
- Khái niệm API, database và framework web

## 14. Bài học tiếp theo

Đọc [Ngôn ngữ backend, runtime và cách chọn công nghệ](./02-ngon-ngu-backend-runtime-va-cach-chon-cong-nghe.md) để phân biệt rõ hơn ngôn ngữ, môi trường chạy và tiêu chí chọn công nghệ cho một dự án.
