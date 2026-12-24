---
id: "webdev--39"
title: "Ôn tập: API, dữ liệu và vận hành ứng dụng"
description: "Hệ thống hóa API, cơ sở dữ liệu, bảo mật, kiểm thử và triển khai để phân tích, kiểm tra và vận hành một ứng dụng web nhỏ."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "api", "van-hanh"]
objectives:
  - "Giải thích luồng request và response từ giao diện đến cơ sở dữ liệu."
  - "So sánh các phương thức CRUD, cách truy cập dữ liệu và cơ chế bảo mật cơ bản."
  - "Liệt kê các loại kiểm thử và thông tin cần có khi ghi log lỗi."
  - "Vận dụng kiến thức để chọn cách xử lý trong tình huống tích hợp và triển khai ứng dụng."
prerequisites:
  - "Triển khai và dự án tích hợp"
assessment: true
---

# Ôn tập: API, dữ liệu và vận hành ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các quyết định về API, dữ liệu, bảo mật, kiểm thử và triển khai thành một luồng làm việc thống nhất. Nắm được luồng đó giúp bạn lần theo lỗi từ giao diện đến máy chủ và cơ sở dữ liệu.

## 1. Tổng quan

Module này đưa ứng dụng web từ giao diện đến môi trường chạy thật. Bạn đã học cách trình duyệt gửi yêu cầu HTTP, backend kiểm tra và xử lý yêu cầu, cơ sở dữ liệu lưu dữ liệu, rồi máy chủ trả kết quả để giao diện cập nhật. Các bài cuối còn đề cập bảo mật, kiểm thử, ghi log và triển khai.

Bài ôn tập giúp kiểm tra khả năng kết nối các phần đó. Khi một biểu mẫu tạo bản ghi không hoạt động, nguyên nhân có thể nằm ở dữ liệu đầu vào, endpoint, quyền truy cập, truy vấn cơ sở dữ liệu hoặc cấu hình môi trường. Thay vì sửa ngẫu nhiên, hãy xác định luồng dữ liệu và kiểm tra từng ranh giới.

## 2. Mục tiêu học tập

- [ ] Giải thích được một yêu cầu CRUD đi từ trình duyệt qua API đến cơ sở dữ liệu và quay lại.
- [ ] Phân biệt được xác thực với phân quyền, kiểm thử đơn vị với kiểm thử tích hợp.
- [ ] Nhận diện được cách giảm rủi ro từ SQL injection, XSS, CSRF và lộ bí mật.
- [ ] Chọn được bước kiểm tra phù hợp khi API hoặc ứng dụng đã triển khai gặp lỗi.

## 3. Kiến thức cần chuẩn bị

Đọc lại [HTTP và REST API](./01-http-va-rest-api.md) để nhớ request, response, endpoint và trạng thái tải/lỗi. [Cơ sở dữ liệu và truy cập dữ liệu](./02-co-so-du-lieu-va-truy-cap-du-lieu.md) giúp ôn bảng, khóa, SQL, transaction và cách backend truy cập dữ liệu. Tiếp theo, xem [Xác thực, phân quyền và bảo mật web](./03-xac-thuc-phan-quyen-va-bao-mat-web.md) cùng [Kiểm thử, xử lý lỗi và ghi log](./04-kiem-thu-xu-ly-loi-va-ghi-log.md).

Bài liền trước là [Triển khai và dự án tích hợp](./05-trien-khai-va-du-an-tich-hop.md). Bài đó kết hợp giao diện HTML/CSS/JavaScript, backend bằng một ngôn ngữ đã học, API CRUD và cơ sở dữ liệu, sau đó cấu hình môi trường, triển khai, kiểm tra và viết README.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Giao diện"] --> B["HTTP và API"]
 B --> C["Backend"]
 C --> D["Validation và quyền"]
 D --> E["Cơ sở dữ liệu"]
 E --> C
 C --> F["Response và lỗi"]
 F --> A
 C --> G["Kiểm thử và log"]
 G --> H["Triển khai"]
 H --> A
```

Giao diện gửi request qua HTTP và nhận response, thường có dữ liệu JSON. Backend kiểm tra dữ liệu và quyền trước khi làm việc với cơ sở dữ liệu. Cơ sở dữ liệu lưu trạng thái bền vững; API không nên cho phép trình duyệt tự ý bỏ qua kiểm tra ở máy chủ. Kiểm thử và log hỗ trợ tìm lỗi, còn triển khai đưa các thành phần vào môi trường có cấu hình phù hợp.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **request** (yêu cầu) | Thông điệp client gửi đến server, có thể gồm method, URL, header và dữ liệu. | Trình duyệt gửi yêu cầu lấy danh sách. |
| **response** (phản hồi) | Thông điệp server gửi lại, gồm status code, header và có thể có nội dung. | Server trả JSON cùng trạng thái thành công. |
| **HTTP method** (phương thức HTTP) | Cho biết thao tác dự kiến với tài nguyên. | GET đọc; POST thường tạo; PUT/PATCH cập nhật; DELETE xóa. |
| **URL** (địa chỉ tài nguyên) | Địa chỉ xác định tài nguyên hoặc endpoint được yêu cầu. | `/api/tasks/7` trỏ đến tài nguyên task có mã 7. |
| **header** (phần đầu thông điệp) | Siêu dữ liệu đi kèm request hoặc response. | `Content-Type` mô tả kiểu nội dung. |
| **status code** (mã trạng thái) | Mã HTTP cho biết kết quả tổng quát của request. | 404 biểu thị tài nguyên không tìm thấy. |
| **JSON** (định dạng dữ liệu JSON) | Cách biểu diễn dữ liệu có cấu trúc để trao đổi giữa các hệ thống. | `{"title":"Ghi chú"}`. |
| **REST API** (API theo phong cách REST) | API tổ chức thao tác quanh tài nguyên, thường dùng HTTP method và endpoint rõ nghĩa. | `/api/tasks` cho tài nguyên tasks. |
| **CRUD** (tạo, đọc, cập nhật, xóa) | Bốn thao tác cơ bản trên dữ liệu. | Tạo task, xem task, sửa task, xóa task. |
| **endpoint** (điểm cuối API) | Đường dẫn và phương thức mà client gọi để thực hiện một thao tác. | `GET /api/tasks` lấy danh sách. |
| **pagination** (phân trang) | Chia kết quả thành các phần nhỏ để truy xuất và hiển thị. | Yêu cầu trang kế tiếp của danh sách. |
| **filtering** (lọc) | Chỉ lấy các bản ghi thỏa điều kiện. | Lọc task theo trạng thái hoàn tất. |
| **validation** (kiểm tra hợp lệ) | Kiểm tra dữ liệu theo quy tắc trước khi chấp nhận hoặc xử lý. | Từ chối tiêu đề rỗng nếu tiêu đề bắt buộc. |
| **API contract** (hợp đồng API) | Thỏa thuận về endpoint, dữ liệu vào/ra và cách biểu thị kết quả/lỗi. | Client biết trường `title` là bắt buộc. |
| **relational model** (mô hình quan hệ) | Tổ chức dữ liệu thành bảng có hàng, cột và quan hệ. | Bảng users liên kết với bảng tasks. |
| **primary key** (khóa chính) | Trường hoặc nhóm trường định danh duy nhất một hàng. | `id` của task. |
| **foreign key** (khóa ngoại) | Trường tham chiếu khóa của bảng khác để biểu diễn quan hệ. | `user_id` tham chiếu users. |
| **constraint** (ràng buộc) | Quy tắc cơ sở dữ liệu bảo vệ tính hợp lệ và nhất quán của dữ liệu. | Ràng buộc không cho phép email bị thiếu. |
| **transaction** (giao dịch) | Nhóm thao tác dữ liệu được xử lý như một đơn vị nhất quán. | Cập nhật hai phần liên quan cùng thành công hoặc cùng bị hoàn tác. |
| **migration** (bản di trú cấu trúc dữ liệu) | Thay đổi có quản lý đối với schema cơ sở dữ liệu theo phiên bản. | Thêm cột trạng thái vào bảng tasks. |
| **ORM** (ánh xạ đối tượng–quan hệ) | Công cụ ánh xạ mô hình trong chương trình sang dữ liệu quan hệ và hỗ trợ truy vấn. | Dùng mô hình Task để đọc bản ghi. |
| **SQL injection** (chèn SQL) | Lỗ hổng khi dữ liệu không tin cậy làm thay đổi ý nghĩa câu SQL. | Ghép chuỗi đầu vào trực tiếp vào truy vấn nguy hiểm. |
| **authentication** (xác thực) | Xác minh danh tính của người dùng hoặc client. | Đăng nhập kiểm tra thông tin tài khoản. |
| **authorization** (phân quyền) | Quyết định một danh tính được phép làm gì với tài nguyên. | Chỉ chủ sở hữu được sửa task riêng. |
| **password hashing** (băm mật khẩu) | Biến mật khẩu thành giá trị băm phù hợp để lưu, thay vì lưu mật khẩu dạng rõ. | Khi đăng nhập, kiểm tra mật khẩu với giá trị băm đã lưu. |
| **session** (phiên) | Cơ chế duy trì trạng thái đăng nhập qua nhiều request. | Cookie mang mã phiên để server tra cứu phiên. |
| **cookie** (cookie trình duyệt) | Dữ liệu nhỏ trình duyệt lưu và có thể gửi lại theo chính sách cookie. | Cookie chứa định danh phiên. |
| **token** (mã thông báo) | Giá trị đại diện thông tin xác thực hoặc quyền truy cập, được gửi theo cơ chế đã thiết kế. | Client gửi token để truy cập API được bảo vệ. |
| **CORS** (chia sẻ tài nguyên khác nguồn) | Cơ chế trình duyệt kiểm soát việc trang ở origin này đọc phản hồi từ origin khác. | Server khai báo origin được phép. |
| **CSRF** (giả mạo yêu cầu liên trang) | Lừa trình duyệt đã có trạng thái xác thực gửi một thao tác ngoài ý muốn. | Trang độc hại kích hoạt request dùng cookie phiên. |
| **XSS** (tấn công chèn mã kịch bản) | Đưa nội dung độc hại vào trang để mã chạy trong ngữ cảnh người dùng. | Hiển thị nội dung người dùng như HTML không an toàn. |
| **HTTPS** (HTTP bảo mật bằng TLS) | HTTP chạy qua kết nối TLS để bảo vệ dữ liệu khi truyền và xác thực máy chủ. | Dùng HTTPS cho trang đăng nhập. |
| **data minimization** (tối thiểu hóa dữ liệu) | Chỉ thu thập và giữ dữ liệu cần thiết cho mục đích ứng dụng. | Không yêu cầu thông tin không phục vụ tính năng. |
| **unit test** (kiểm thử đơn vị) | Kiểm tra một phần nhỏ, cô lập của chương trình. | Kiểm tra hàm chuẩn hóa tiêu đề. |
| **integration test** (kiểm thử tích hợp) | Kiểm tra nhiều thành phần phối hợp với nhau. | Gửi request API và xác nhận dữ liệu được lưu/đọc đúng. |
| **logging** (ghi log) | Ghi sự kiện có ngữ cảnh để theo dõi và điều tra hoạt động, lỗi. | Ghi mã request và loại lỗi, không ghi mật khẩu. |
| **environment configuration** (cấu hình môi trường) | Các giá trị thay đổi theo môi trường chạy, tách khỏi mã nguồn. | URL cơ sở dữ liệu hoặc khóa bí mật được cấu hình riêng. |
| **README** (tệp hướng dẫn dự án) | Tài liệu mô tả cách cài đặt, cấu hình và sử dụng dự án. | Nêu lệnh khởi chạy và biến môi trường cần thiết. |

## 6. Ví dụ minh họa

**Ví dụ minh họa: chọn method và lần theo API.** Giả sử giao diện quản lý task có chức năng tạo và sửa task. Khi người dùng tạo task, client gửi `POST /api/tasks` với JSON; backend kiểm tra trường bắt buộc và quyền, lưu dữ liệu, rồi trả response. Khi sửa task có mã 7, client dùng `PATCH /api/tasks/7` với các trường cần đổi. `GET` không nên dùng để tạo dữ liệu vì mục đích của nó là đọc; `DELETE /api/tasks/7` biểu thị xóa tài nguyên đó. Phân trang và lọc có thể được thêm vào yêu cầu đọc danh sách, nhưng hợp đồng API cần nói rõ tham số và cấu trúc kết quả.

**Ví dụ minh họa: xác thực khác phân quyền.** Giả sử người dùng đã đăng nhập và gửi request xóa task. Việc kiểm tra session hoặc token trả lời “người gửi là ai?”; đó là xác thực. Sau đó backend kiểm tra vai trò hoặc quyền sở hữu task để trả lời “người này có được xóa không?”; đó là phân quyền. Có danh tính hợp lệ không đồng nghĩa được phép thao tác trên mọi tài nguyên.

**Ví dụ minh họa: truy vấn và an toàn dữ liệu.** Giả sử backend tìm task theo từ khóa do người dùng nhập. Nếu nối trực tiếp chuỗi đó vào SQL, đầu vào có thể làm biến đổi câu lệnh. Dùng truy vấn tham số hóa hoặc cơ chế an toàn tương ứng của ORM sẽ tách dữ liệu khỏi cấu trúc SQL. Validation vẫn cần thiết để bảo đảm dữ liệu đúng quy tắc nghiệp vụ; nó không thay thế tham số hóa.

## 7. Những lỗi thường gặp

- **Xác thực và phân quyền:** xác thực nhận diện người dùng; phân quyền kiểm soát thao tác. Chỉ kiểm tra đăng nhập có thể khiến người dùng truy cập dữ liệu của người khác.
- **Validation và ràng buộc:** backend validation giúp trả lỗi dễ hiểu trước khi ghi; constraint ở cơ sở dữ liệu bảo vệ tính nhất quán ngay tại nơi lưu. Một lớp không làm lớp kia thừa.
- **CORS và CSRF:** CORS là chính sách trình duyệt về đọc phản hồi khác origin, không phải cơ chế xác thực. CSRF lợi dụng trạng thái xác thực sẵn có của trình duyệt; cần thiết kế cookie và biện pháp chống giả mạo phù hợp.
- **Cookie và token:** đây là cách mang hoặc duy trì thông tin xác thực với đặc tính khác nhau. Không có lựa chọn nào an toàn chỉ vì tên gọi; cần cân nhắc nơi lưu, cách gửi và bảo vệ khỏi XSS/CSRF.
- **Unit test và integration test:** unit test cô lập phần nhỏ; integration test kiểm tra ranh giới giữa các thành phần như API và cơ sở dữ liệu.
- **Thông báo lỗi và log:** response cho client nên nhất quán và không lộ chi tiết nhạy cảm; log nội bộ cần đủ ngữ cảnh để tái hiện lỗi nhưng không ghi bí mật.
- **Môi trường phát triển và triển khai:** cấu hình như khóa bí mật không nên nhúng vào mã nguồn. Sau triển khai cần kiểm tra cấu hình, API, kết nối dữ liệu và luồng chính, không chỉ kiểm tra trang có mở được.

## 8. Câu hỏi ôn tập

### Câu 1

Trong REST API, method nào thường dùng để đọc danh sách tài nguyên?

A. GET  
B. POST  
C. DELETE  
D. PATCH  

**Đáp án:** A. **Giải thích:** GET thường dùng để đọc; POST thường tạo, DELETE xóa, còn PATCH cập nhật một phần tài nguyên.

### Câu 2

Giả sử một API trả về status code 404 khi client yêu cầu task không tồn tại. Cách hiểu nào phù hợp nhất?

A. Request đã xác thực thành công và task được tạo.  
B. Server không tìm thấy tài nguyên được yêu cầu.  
C. Client chắc chắn không có kết nối mạng.  
D. Cơ sở dữ liệu đã hoàn tất transaction.  

**Đáp án:** B. **Giải thích:** 404 biểu thị tài nguyên không tìm thấy; nó không khẳng định request tạo dữ liệu hay transaction thành công.

### Câu 3

Những lựa chọn nào giúp giảm nguy cơ SQL injection trong truy vấn backend? (chọn nhiều)

A. Nối trực tiếp đầu vào vào chuỗi SQL sau khi đổi tên biến.  
B. Dùng truy vấn tham số hóa để tách giá trị khỏi câu lệnh.  
C. Dùng cơ chế truy vấn an toàn của ORM đúng cách.  
D. Ẩn nút gửi biểu mẫu khỏi người dùng chưa đăng nhập.  

**Đáp án:** B, C. **Giải thích:** Tham số hóa và ORM dùng đúng cách giúp ngăn đầu vào đổi cấu trúc SQL. Đổi tên biến không bảo vệ truy vấn; ẩn nút giao diện cũng không kiểm soát request gửi trực tiếp.

### Câu 4

Đúng hay sai: Người dùng đăng nhập thành công thì mặc nhiên được phép đọc và sửa mọi bản ghi trong ứng dụng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đăng nhập xác minh danh tính. Backend vẫn phải kiểm tra quyền theo vai trò, quyền sở hữu hoặc chính sách tài nguyên.

### Câu 5

Giả sử một người dùng đã đăng nhập bằng cookie phiên nhưng gửi yêu cầu xóa tài nguyên mà họ không sở hữu. Backend nên làm gì?

A. Chấp nhận vì cookie chứng minh người dùng đã đăng nhập.  
B. Bỏ qua kiểm tra vì giao diện đã ẩn nút xóa.  
C. Kiểm tra quyền sở hữu hoặc vai trò trước khi xóa.  
D. Trả dữ liệu của tài nguyên trong response lỗi.  

**Đáp án:** C. **Giải thích:** Cookie hỗ trợ xác thực phiên nhưng không tự cấp mọi quyền. Giao diện không phải ranh giới bảo mật và response lỗi không nên tiết lộ dữ liệu.

### Câu 6

Một biểu mẫu gửi tiêu đề rỗng trong khi tiêu đề là bắt buộc. Validation có vai trò gì?

A. Kiểm tra dữ liệu trước khi chấp nhận hoặc xử lý và trả lỗi phù hợp.  
B. Mã hóa kết nối giữa trình duyệt và server.  
C. Tạo khóa chính mới cho mọi bảng.  
D. Ghi lại mật khẩu để tiện điều tra.  

**Đáp án:** A. **Giải thích:** Validation kiểm tra dữ liệu theo quy tắc. HTTPS bảo vệ truyền tải; khóa chính và log có mục đích khác, còn mật khẩu không được ghi vào log.

### Câu 7

Đúng hay sai: CORS là cơ chế thay thế cho kiểm tra đăng nhập và phân quyền ở backend.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** CORS là cơ chế trình duyệt kiểm soát việc đọc phản hồi khác origin. Backend vẫn cần xác thực và phân quyền request.

### Câu 8

Giả sử cần kiểm tra một hàm định dạng tiêu đề riêng lẻ, không gọi cơ sở dữ liệu hay API. Loại kiểm thử nào phù hợp nhất?

A. Kiểm thử tải toàn hệ thống.  
B. Kiểm thử triển khai trên trình duyệt.  
C. Kiểm thử tích hợp API với cơ sở dữ liệu.  
D. Unit test cho hàm định dạng.  

**Đáp án:** D. **Giải thích:** Unit test tập trung vào phần nhỏ, cô lập. Kiểm thử tích hợp phù hợp khi cần kiểm tra nhiều thành phần phối hợp.

### Câu 9

Giả sử API lỗi khi ghi dữ liệu và nhóm cần tái hiện sự cố. Log nào hữu ích mà vẫn bảo vệ bí mật?

A. Ghi mật khẩu, token đầy đủ và toàn bộ bí mật môi trường.  
B. Ghi thời điểm, mã request, thao tác và loại lỗi mà không ghi bí mật.  
C. Ghi duy nhất chữ “lỗi” cho mọi tình huống.  
D. Ghi toàn bộ dữ liệu cá nhân không cần che lọc.  

**Đáp án:** B. **Giải thích:** Ngữ cảnh như mã request, thao tác và loại lỗi giúp truy vết. Log cần tránh mật khẩu, token và dữ liệu nhạy cảm không cần thiết.

### Câu 10

Những việc nào thuộc kiểm tra sau triển khai một ứng dụng quản lý dữ liệu? (chọn nhiều)

A. Kiểm tra cấu hình môi trường và kết nối cơ sở dữ liệu.  
B. Chỉ xác nhận thư mục mã nguồn còn tồn tại trên máy phát triển.  
C. Thử luồng API CRUD chính trong môi trường đã triển khai.  
D. Đưa khóa bí mật vào README để mọi người dễ sao chép.  

**Đáp án:** A, C. **Giải thích:** Cần xác nhận cấu hình, kết nối và luồng chính hoạt động. Mã nguồn cục bộ không chứng minh triển khai thành công; README không được chứa bí mật.

### Câu 11

Vì sao ứng dụng nên dùng migration khi thay đổi cấu trúc cơ sở dữ liệu?

A. Để thay đổi schema có quản lý và có thể áp dụng nhất quán giữa môi trường.  
B. Để tự động cấp quyền quản trị cho mọi tài khoản.  
C. Để biến JSON response thành HTML mà không cần client.  
D. Để thay thế mọi unit test bằng một thao tác duy nhất.  

**Đáp án:** A. **Giải thích:** Migration ghi nhận thay đổi schema theo cách có quản lý. Nó không tự giải quyết quyền, định dạng giao diện hay thay thế kiểm thử.

### Câu 12

Hãy mô tả ngắn luồng xử lý khi giao diện tạo một bản ghi qua API, từ lúc gửi dữ liệu đến lúc người dùng nhận kết quả.

**Đáp án:** Client gửi request HTTP đến endpoint với dữ liệu phù hợp, thường ở dạng JSON. Backend kiểm tra đầu vào và quyền, xử lý lưu dữ liệu trong cơ sở dữ liệu, rồi trả response có trạng thái và kết quả hoặc lỗi để giao diện cập nhật.

### Câu 13

Nêu một điểm khác nhau giữa session/cookie và token, đồng thời nêu một điều cần bảo vệ khi dùng mỗi cơ chế.

**Đáp án:** Session thường giữ trạng thái ở server, cookie có thể mang mã phiên để trình duyệt gửi lại; token có thể được client gửi theo cơ chế xác thực đã thiết kế. Cần bảo vệ cookie khỏi việc gửi ngoài ý muốn và bảo vệ token khỏi bị đánh cắp, đồng thời backend vẫn phải kiểm tra quyền.

### Câu 14

Đúng hay sai: Khi response lỗi có cấu trúc nhất quán, backend vẫn nên trả mật khẩu hoặc khóa bí mật để client chẩn đoán nhanh hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Response lỗi cần hữu ích nhưng không làm lộ bí mật. Chi tiết điều tra nên nằm trong log an toàn với ngữ cảnh phù hợp.

## 9. Tóm tắt kiến thức

- Request và response tạo thành vòng trao đổi giữa client và server; method, endpoint, header, status code và JSON cần tuân theo hợp đồng API.
- Backend validation, quyền truy cập, truy vấn an toàn, ràng buộc và transaction cùng bảo vệ quá trình xử lý dữ liệu.
- Xác thực cho biết danh tính; phân quyền quyết định thao tác được phép. CORS, CSRF và XSS là vấn đề khác nhau, cần biện pháp phù hợp.
- Unit test kiểm tra phần nhỏ; integration test kiểm tra phối hợp giữa thành phần. Response lỗi nhất quán và log có ngữ cảnh giúp tìm nguyên nhân.
- Cấu hình môi trường, HTTPS, tối thiểu hóa dữ liệu và không ghi bí mật là phần của vận hành an toàn.
- Sau triển khai, cần kiểm tra cấu hình, kết nối dữ liệu và luồng CRUD, đồng thời cung cấp README để người khác hiểu cách chạy dự án.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là chọn một ngôn ngữ backend, học sâu framework tương ứng và hoàn thiện dự án web có triển khai.
