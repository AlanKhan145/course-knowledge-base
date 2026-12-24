---
id: "webdev--22"
title: "Ôn tập: Backend và ngôn ngữ lập trình"
description: "Hệ thống hóa vai trò của backend, phân biệt các khái niệm ngôn ngữ và chọn công nghệ phù hợp với mục tiêu dự án."
order: 11
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "ngon-ngu-lap-trinh", "on-tap"]
objectives:
  - "Giải thích được luồng phối hợp giữa frontend, backend và các thành phần máy chủ."
  - "Phân biệt được ngôn ngữ lập trình, runtime, framework, web server và database."
  - "So sánh được thế mạnh tiêu biểu của JavaScript, Go, Python và Ruby."
  - "Vận dụng tiêu chí dự án, sở thích, hệ sinh thái và nghề nghiệp để chọn hướng học."
prerequisites:
  - "Ruby: hàm, cấu trúc chương trình và ứng dụng web"
assessment: true
---

# Ôn tập: Backend và ngôn ngữ lập trình

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khái niệm về xử lý phía máy chủ với những ngôn ngữ đã học trong module. Hiểu vai trò từng thành phần giúp bạn chọn hướng học có căn cứ và tránh nhầm ngôn ngữ với công cụ chạy hay framework.

## 1. Tổng quan

Module đã đi từ câu hỏi backend làm gì đến cách viết chương trình bằng JavaScript, Go, Python và Ruby. Backend nhận yêu cầu từ phía người dùng, áp dụng logic nghiệp vụ, có thể đọc hoặc ghi database, rồi trả dữ liệu cho frontend hoặc ứng dụng khác. Ngôn ngữ là công cụ để diễn đạt logic ấy; một ứng dụng thực tế còn cần những thành phần hỗ trợ như framework, web server, API, xác thực và triển khai.

Bài ôn tập này giúp bạn kiểm tra cả bức tranh tổng thể lẫn cách phân biệt lựa chọn công nghệ. Không có một ngôn ngữ tốt nhất cho mọi dự án. Python thường dễ tiếp cận và đa dụng; JavaScript với Node.js thuận tiện cho full-stack; Go nổi bật ở dịch vụ máy chủ và xử lý đồng thời; Ruby chú trọng cú pháp dễ đọc, năng suất và phát triển web với Rails. Những đặc điểm này là gợi ý, không phải quy tắc bắt buộc.

## 2. Mục tiêu học tập

- [ ] Giải thích luồng cơ bản từ request đến xử lý và response.
- [ ] Phân biệt ngôn ngữ, runtime, framework, web server, API và database.
- [ ] So sánh các ngôn ngữ backend theo điểm mạnh và nhu cầu.
- [ ] Chọn được lộ trình học nền tảng trước khi đi sâu vào framework.

## 3. Kiến thức cần chuẩn bị

Bạn nên ôn lại [Backend là gì và trách nhiệm của máy chủ](./01-backend-la-gi-va-trach-nhiem-cua-may-chu.md) và [Ngôn ngữ backend, runtime và cách chọn công nghệ](./02-ngon-ngu-backend-runtime-va-cach-chon-cong-nghe.md). Có thể xem lại các ví dụ ngôn ngữ trong [JavaScript backend: cú pháp và nền tảng Node.js](./03-javascript-backend-cu-phap-va-nen-tang-node-js.md), [Go: cấu trúc dữ liệu, đồng thời và dịch vụ web](./06-go-cau-truc-du-lieu-dong-thoi-va-dich-vu-web.md), [Python: hàm, cấu trúc dữ liệu và ứng dụng backend](./08-python-ham-cau-truc-du-lieu-va-ung-dung-backend.md) và [Ruby: hàm, cấu trúc chương trình và ứng dụng web](./10-ruby-ham-cau-truc-chuong-trinh-va-ung-dung-web.md).

Bài liền trước là [Ruby: hàm, cấu trúc chương trình và ứng dụng web](./10-ruby-ham-cau-truc-chuong-trinh-va-ung-dung-web.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Frontend nhận tương tác"] --> B["Request gửi tới backend"]
B --> C["Ngôn ngữ xử lý logic"]
C --> D["Framework tổ chức ứng dụng"]
D --> E["API trao đổi dữ liệu"]
E --> F["Database lưu và đọc dữ liệu"]
C --> G["Runtime thực thi chương trình"]
D --> H["Web server nhận và trả request"]
C --> I["JavaScript, Go, Python, Ruby"]
```

Frontend trình bày nội dung và thu nhận thao tác; backend xử lý phần việc phía sau. Request mang yêu cầu đến máy chủ, còn response mang kết quả trở lại. Ngôn ngữ và runtime có quan hệ gần nhau nhưng không phải một thứ: JavaScript là ngôn ngữ, Node.js là runtime phía máy chủ. Framework cung cấp cấu trúc và công cụ để tổ chức ứng dụng; API là giao diện trao đổi giữa các phần mềm. Database lưu trữ dữ liệu mà backend cần đọc hoặc cập nhật.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **frontend** (phía giao diện) | Phần người dùng nhìn thấy và tương tác trực tiếp, thường chạy trong trình duyệt. | Menu, biểu mẫu đăng nhập, danh sách sản phẩm. |
| **backend** (phía máy chủ) | Phần xử lý logic nghiệp vụ, dữ liệu, quyền truy cập và trao đổi với dịch vụ khác. | Kiểm tra đăng nhập rồi trả kết quả. |
| **server-side** (phía máy chủ) | Môi trường và phần xử lý nằm ở máy chủ thay vì trình duyệt người dùng. | Tạo API nhận yêu cầu đặt hàng. |
| **client-side** (phía máy khách) | Phần xử lý ở thiết bị người dùng, thường là trình duyệt. | JavaScript phản hồi khi bấm nút. |
| **request** (yêu cầu) | Thông điệp mà client gửi để yêu cầu tài nguyên hoặc thao tác. | Yêu cầu lấy danh sách sản phẩm. |
| **response** (phản hồi) | Kết quả máy chủ gửi lại cho client sau khi xử lý request. | Dữ liệu sản phẩm hoặc thông báo lỗi. |
| **runtime** (môi trường chạy) | Môi trường cung cấp khả năng thực thi chương trình của một ngôn ngữ. | Node.js chạy JavaScript ngoài trình duyệt. |
| **framework** (khung ứng dụng) | Bộ công cụ và quy ước hỗ trợ tổ chức, xây dựng ứng dụng. | Express.js hỗ trợ route và xử lý request/response. |
| **database** (cơ sở dữ liệu) | Hệ thống lưu trữ và cho phép truy xuất dữ liệu. | Lưu tài khoản, sản phẩm và đơn hàng. |
| **web server** (máy chủ web) | Phần mềm tiếp nhận request web và gửi response; có thể phối hợp với ứng dụng backend. | Nginx hoặc máy chủ tích hợp của Node.js. |
| **API** (giao diện lập trình ứng dụng) | Quy ước để phần mềm khác yêu cầu chức năng hoặc dữ liệu từ một hệ thống. | API lấy danh sách sản phẩm. |
| **authentication** (xác thực) | Quá trình xác định người dùng là ai. | Kiểm tra thông tin đăng nhập. |
| **authorization** (phân quyền) | Quá trình xác định người dùng được phép làm gì. | Chỉ quản trị viên được xóa sản phẩm. |
| **deployment** (triển khai) | Đưa ứng dụng vào môi trường để người dùng hoặc hệ thống có thể sử dụng. | Chạy dịch vụ backend trên máy chủ. |
| **caching** (bộ nhớ đệm) | Lưu tạm dữ liệu thường dùng để giảm việc tính toán hoặc truy xuất lặp lại. | Giữ tạm kết quả danh mục phổ biến. |
| **message queue** (hàng đợi thông điệp) | Cơ chế xếp công việc/thông điệp để các thành phần xử lý theo luồng phù hợp. | Đưa việc gửi email vào hàng đợi xử lý nền. |
| **high-level language** (ngôn ngữ bậc cao) | Ngôn ngữ có cách biểu đạt gần với tư duy con người hơn mã máy, giúp tập trung vào logic. | Python, JavaScript và Ruby là ngôn ngữ bậc cao. |
| **static typing** (kiểu tĩnh) | Kiểu dữ liệu được xác định và kiểm tra theo quy tắc của ngôn ngữ, thường giúp phát hiện một số lỗi sớm. | Go là ngôn ngữ kiểu tĩnh. |
| **compiled language** (ngôn ngữ biên dịch) | Mã nguồn được biên dịch trước khi chạy theo cách triển khai của ngôn ngữ. | Go thường được build thành binary. |
| **interpreted language** (ngôn ngữ thông dịch) | Chương trình được thực thi thông qua trình thông dịch hoặc môi trường thực thi tương ứng. | Python thường được giới thiệu là ngôn ngữ thông dịch. |
| **concurrency** (xử lý đồng thời) | Cách tổ chức nhiều tác vụ để chúng có thể tiến triển chồng lấp, đặc biệt hữu ích khi chờ I/O. | Máy chủ xử lý nhiều yêu cầu đang đến. |
| **goroutine** (tác vụ đồng thời nhẹ trong Go) | Đơn vị thực thi đồng thời do Go quản lý, được khởi chạy dễ dàng. | Tách một công việc xử lý khỏi luồng chính. |
| **channel** (kênh giao tiếp trong Go) | Cơ chế gửi dữ liệu và phối hợp giữa các goroutine. | Một tác vụ gửi kết quả cho tác vụ khác. |
| **full-stack** (toàn ngăn xếp) | Phát triển cả phần frontend lẫn backend của ứng dụng. | Dùng JavaScript ở trình duyệt và Node.js ở server. |
| **object-oriented programming** (lập trình hướng đối tượng) | Cách tổ chức chương trình quanh đối tượng mang dữ liệu và hành vi. | Ruby dùng class, object và method. |
| **procedural programming** (lập trình thủ tục) | Cách tổ chức logic thành chuỗi bước và thủ tục/hàm. | Đọc dữ liệu, kiểm tra điều kiện, rồi lưu kết quả. |
| **functional programming** (lập trình hàm) | Phong cách lập trình nhấn mạnh hàm và biến đổi dữ liệu qua biểu thức/hàm. | Dùng hàm biến đổi từng phần tử trong danh sách. |
| **microservices** (kiến trúc dịch vụ nhỏ) | Cách chia ứng dụng thành các dịch vụ nhỏ, có trách nhiệm riêng và giao tiếp với nhau. | Dịch vụ đơn hàng tách khỏi dịch vụ thông báo. |
| **cloud-native** (phát triển hướng đám mây) | Cách xây dựng và vận hành ứng dụng tận dụng môi trường đám mây, container và dịch vụ có khả năng mở rộng. | Đóng gói một API thành container để triển khai. |
| **ecosystem** (hệ sinh thái công nghệ) | Tập hợp framework, thư viện, công cụ, tài liệu và cộng đồng quanh công nghệ. | Hệ sinh thái npm của JavaScript. |
| **Ruby on Rails** (framework web Ruby) | Framework web nổi tiếng của Ruby, hỗ trợ tổ chức và phát triển ứng dụng web nhanh. | Tạo ứng dụng web và các chức năng CRUD. |
| **IRB** (môi trường Ruby tương tác) | Công cụ cho phép nhập lệnh Ruby và xem kết quả trực tiếp. | Thử biểu thức tính toán nhỏ. |
| **block** (khối lệnh truyền vào method) | Đoạn mã được truyền cho method, thường dùng cùng iterator trong Ruby. | Khối `do ... end` đi cùng `each`. |
| **iterator** (bộ lặp) | Cách duyệt qua các phần tử và áp dụng thao tác cho từng phần tử. | `each` duyệt danh sách trái cây. |
| **module** (mô-đun Ruby) | Cấu trúc Ruby dùng để gom hành vi và tái sử dụng qua cơ chế như `include`. | Module chứa hành vi dùng chung cho class. |
| **regular expression** (biểu thức chính quy) | Mẫu dùng để tìm hoặc kiểm tra chuỗi theo quy tắc. | Kiểm tra tên tệp có phần mở rộng Ruby. |
| **gem** (gói thư viện Ruby) | Gói phần mềm trong hệ sinh thái Ruby, có thể được quản lý như dependency. | Thêm thư viện cần thiết cho dự án. |

## 6. Ví dụ minh họa

**Câu khó: phân biệt runtime và ngôn ngữ.** Nếu thấy một máy chủ dùng Node.js, đừng kết luận Node.js là ngôn ngữ. JavaScript là ngôn ngữ viết logic; Node.js cung cấp môi trường để chạy JavaScript phía server. Một framework như Express.js có thể được dùng phía trên runtime để định nghĩa route và xử lý request.

**Câu khó: chọn công nghệ theo yêu cầu.** Giả sử một người đã học JavaScript frontend muốn làm ứng dụng web từ giao diện đến API. JavaScript cùng Node.js có lợi thế dùng chung ngôn ngữ và hệ sinh thái web. Nếu bài toán ưu tiên dịch vụ gọn, xử lý đồng thời và triển khai thành binary, Go là lựa chọn đáng cân nhắc. Nếu trọng tâm là thử nghiệm dữ liệu hoặc tự động hóa, Python có hệ sinh thái phù hợp. Nếu muốn phát triển web nhanh với Ruby, có thể xem Rails. Không thể suy ra chỉ một lựa chọn đúng nếu yêu cầu dự án chưa rõ.

**Câu khó: request, xử lý, response.** Giả sử khách hàng bấm “Đặt hàng”. Frontend gửi thông tin cần thiết lên backend. Backend kiểm tra dữ liệu và quyền, đọc hoặc cập nhật database theo logic nghiệp vụ, rồi gửi response báo thành công hoặc lỗi. Database không tự quyết định giao diện; frontend dùng kết quả response để cập nhật phần người dùng nhìn thấy.

## 7. Những lỗi thường gặp

- **Frontend và backend:** frontend là phần tương tác trực tiếp; backend xử lý phía máy chủ. Một thao tác có thể bắt đầu ở frontend nhưng cần backend để kiểm tra quyền hoặc lưu dữ liệu.
- **JavaScript và Node.js:** JavaScript là ngôn ngữ, Node.js là runtime cho JavaScript chạy ngoài trình duyệt.
- **Framework và ngôn ngữ:** framework không thay thế kiến thức ngôn ngữ. Framework giúp tổ chức ứng dụng; logic vẫn được viết bằng ngôn ngữ tương ứng.
- **API và database:** API là cách hệ thống trao đổi; database là nơi lưu và truy xuất dữ liệu.
- **Xác thực và phân quyền:** xác thực trả lời “bạn là ai?”, phân quyền trả lời “bạn được làm gì?”.
- **Concurrency và song song tuyệt đối:** concurrency là cách nhiều tác vụ cùng tiến triển; không đồng nghĩa mọi tác vụ luôn chạy đồng thời trên các lõi CPU.
- **Go và class:** Go không có class theo kiểu truyền thống của Java/C#. Go tổ chức dữ liệu và hành vi bằng struct, method và interface.
- **Ngôn ngữ dễ học và lựa chọn tốt nhất:** dễ bắt đầu không đảm bảo phù hợp mọi yêu cầu; cần cân nhắc dự án, sở thích, hệ sinh thái và mục tiêu nghề nghiệp.
- **Biết ngôn ngữ và làm backend hoàn chỉnh:** còn cần hiểu HTTP/API, database, xác thực, bảo mật, triển khai và cách xử lý lỗi.

## 8. Câu hỏi ôn tập

### Câu 1

Thành phần nào thường chịu trách nhiệm kiểm tra logic nghiệp vụ và làm việc với database khi người dùng đặt hàng?

A. Backend  
B. CSS  
C. Trình duyệt  
D. Bộ chọn HTML  

**Đáp án:** A. **Giải thích:** Backend xử lý logic nghiệp vụ và dữ liệu; CSS, trình duyệt và HTML phục vụ phần giao diện hoặc hiển thị.

### Câu 2

JavaScript chạy ở phía server nhờ thành phần nào?

A. Rails  
B. Node.js  
C. PostgreSQL  
D. Nginx  

**Đáp án:** B. **Giải thích:** Node.js là runtime cho JavaScript ngoài trình duyệt; Rails là framework Ruby, PostgreSQL là database và Nginx là web server.

### Câu 3

Chọn tất cả nhận định đúng về các thành phần backend (chọn nhiều).

A. Database lưu trữ và cho phép truy xuất dữ liệu.  
B. API là một ngôn ngữ lập trình dùng thay cho JavaScript.  
C. Framework có thể hỗ trợ tạo route và xử lý request/response.  
D. Web server có thể tiếp nhận request web và gửi response.  

**Đáp án:** A, C, D. **Giải thích:** Database lưu dữ liệu, framework hỗ trợ cấu trúc ứng dụng, web server tiếp nhận và phản hồi request. API là giao diện/quy ước trao đổi, không phải ngôn ngữ.

### Câu 4

Go thường được mô tả bằng cặp đặc điểm nào?

A. Thông dịch và chỉ chạy trong trình duyệt  
B. Ngôn ngữ đánh dấu và tạo kiểu giao diện  
C. Kiểu tĩnh và biên dịch  
D. Runtime của JavaScript và framework web  

**Đáp án:** C. **Giải thích:** Go là ngôn ngữ kiểu tĩnh, thường được biên dịch thành chương trình thực thi; các lựa chọn khác mô tả công nghệ khác hoặc sai vai trò.

### Câu 5

Đúng hay sai: Goroutine là cơ chế giao tiếp dữ liệu giữa các tác vụ Go, còn channel là đơn vị thực thi nhẹ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Goroutine là đơn vị thực thi đồng thời nhẹ; channel là cơ chế giao tiếp và phối hợp giữa các goroutine.

### Câu 6

Giả sử nhóm cần thử nhanh một ý tưởng xử lý dữ liệu và muốn tận dụng thư viện phân tích dữ liệu. Hướng nào phù hợp nhất?

A. Python  
B. Go  
C. CSS  
D. HTML  

**Đáp án:** A. **Giải thích:** Python dễ đọc, đa dụng và có hệ sinh thái dữ liệu như Pandas, NumPy. Go phù hợp mạnh với backend service và concurrency; CSS, HTML không phải ngôn ngữ backend để xử lý dữ liệu kiểu đó.

### Câu 7

Ruby on Rails là gì?

A. Một database thường lưu đơn hàng  
B. Một runtime chạy JavaScript  
C. Một web server thay cho mọi ngôn ngữ  
D. Một framework web của Ruby  

**Đáp án:** D. **Giải thích:** Rails là framework web của Ruby, hỗ trợ xây ứng dụng có tổ chức và phát triển nhanh.

### Câu 8

Đúng hay sai: Học một ngôn ngữ backend là đủ để xây dựng và vận hành mọi backend thực tế.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ngôn ngữ là nền tảng, nhưng backend thường còn cần framework, database, HTTP/API, xác thực, bảo mật và triển khai.

### Câu 9

Giả sử một người đã học JavaScript frontend muốn tự làm giao diện và API bằng cùng một ngôn ngữ. Lựa chọn nào hợp lý nhất?

A. Ruby với IRB, vì IRB là web server  
B. JavaScript với Node.js, vì cùng ngôn ngữ có thể dùng ở hai phía  
C. Go với Node.js, vì Node.js là framework của Go  
D. Python với CSS, vì CSS chạy ở server  

**Đáp án:** B. **Giải thích:** JavaScript chạy trong trình duyệt và có thể chạy phía server qua Node.js. IRB là môi trường Ruby tương tác, Node.js không thuộc Go, còn CSS dùng tạo kiểu giao diện.

### Câu 10

Chọn tất cả tiêu chí hợp lý khi chọn ngôn ngữ backend (chọn nhiều).

A. Nhu cầu dự án  
B. Sở thích và phong cách học phù hợp  
C. Hệ sinh thái, tài liệu và cộng đồng  
D. Số lượng dấu ngoặc trong một ví dụ đơn lẻ  

**Đáp án:** A, B, C. **Giải thích:** Dự án, sở thích, hệ sinh thái và mục tiêu nghề nghiệp đều có ích khi chọn. Một ví dụ đơn lẻ về dấu ngoặc không đủ làm tiêu chí quyết định.

### Câu 11

Đúng hay sai: Trong Ruby, block thường được truyền vào method và có thể dùng cùng iterator như `each`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Block là đoạn mã truyền vào method; `each` là iterator thường dùng để chạy block cho từng phần tử.

### Câu 12

Giả sử một ứng dụng bán hàng cần xác định người dùng đã đăng nhập hay chưa và sau đó kiểm tra họ có quyền hủy đơn hay không. Hai bước tương ứng là gì?

A. Phân quyền rồi xác thực  
B. Triển khai rồi caching  
C. Xác thực rồi phân quyền  
D. Database rồi framework  

**Đáp án:** C. **Giải thích:** Xác thực xác định danh tính; phân quyền quyết định hành động nào được phép với danh tính đó.

### Câu 13

Nêu trình tự cơ bản khi frontend gửi yêu cầu tạo đơn hàng tới backend.

**Đáp án:** Frontend gửi request chứa dữ liệu cần thiết. Backend kiểm tra dữ liệu và quyền, áp dụng logic nghiệp vụ, làm việc với database nếu cần, rồi gửi response để frontend hiển thị kết quả.

### Câu 14

Nêu hai lý do người mới thường nên học chắc một ngôn ngữ trước khi học nhiều ngôn ngữ backend cùng lúc.

**Đáp án:** Học nhiều ngôn ngữ cùng lúc dễ gây rối và khiến nền tảng không vững. Tập trung một ngôn ngữ giúp luyện cú pháp, hàm, cấu trúc dữ liệu và xử lý lỗi trước khi mở rộng sang công nghệ khác.

### Câu 15

Phân biệt ngắn gọn concurrency với goroutine trong Go.

**Đáp án:** Concurrency là cách tổ chức để nhiều tác vụ cùng tiến triển; goroutine là một đơn vị thực thi đồng thời nhẹ mà Go cung cấp để thực hiện tác vụ.

## 9. Tóm tắt kiến thức

- Frontend nhận tương tác và trình bày kết quả; backend xử lý logic phía máy chủ.
- Request đi vào backend, có thể qua API và framework; backend làm việc với database rồi gửi response.
- JavaScript là ngôn ngữ, Node.js là runtime; framework và web server đảm nhiệm vai trò khác.
- Python phù hợp với người mới, web, dữ liệu, AI và tự động hóa; JavaScript thuận lợi cho full-stack web.
- Go dùng kiểu tĩnh, biên dịch và nổi bật với goroutine, channel cùng dịch vụ máy chủ.
- Ruby dễ đọc, hỗ trợ hướng đối tượng và được biết đến rộng rãi qua Rails.
- Chọn công nghệ theo yêu cầu dự án, sở thích, hệ sinh thái và mục tiêu nghề nghiệp; học chắc nền tảng trước khi mở rộng.

## 10. Bài học tiếp theo

Tiếp tục với [Java: cú pháp, kiểu dữ liệu và lớp đối tượng](../04-ngon-ngu-backend-tiep-theo/01-java-cu-phap-kieu-du-lieu-va-lop-doi-tuong.md) để bắt đầu module ngôn ngữ backend tiếp theo.
