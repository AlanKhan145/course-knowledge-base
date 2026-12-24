---
id: "webdev--28"
title: "PHP: biểu mẫu, cơ sở dữ liệu và phiên người dùng"
description: "Xử lý dữ liệu biểu mẫu, lưu dữ liệu bằng MySQL an toàn và duy trì trạng thái người dùng với session và cookie trong PHP."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "php", "mysql", "web-security"]
objectives:
  - "Giải thích luồng dữ liệu từ biểu mẫu HTML đến PHP và cách kiểm tra đầu vào."
  - "So sánh truy vấn có tham số với cách ghép chuỗi SQL và vận dụng PDO để lưu dữ liệu."
  - "Phân biệt session với cookie và mô tả cách dùng chúng để duy trì trạng thái người dùng."
  - "Liệt kê các bước cơ bản để tổ chức một chức năng web PHP an toàn."
prerequisites:
  - "PHP: cú pháp, biến và xử lý phía máy chủ"
assessment: true
---

# PHP: biểu mẫu, cơ sở dữ liệu và phiên người dùng

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối biểu mẫu HTML với mã PHP, cơ sở dữ liệu MySQL và trạng thái đăng nhập. Nắm được luồng đó giúp bạn xây dựng website động có lưu dữ liệu mà vẫn kiểm tra đầu vào và giảm rủi ro bảo mật.

## 1. Tổng quan

Một trang web động thường nhận thông tin người dùng, xử lý ở máy chủ, rồi đọc hoặc ghi dữ liệu. PHP phù hợp với công việc này vì được thiết kế thực dụng cho web, có thể nhúng trong HTML và có cộng đồng, tài liệu, ví dụ, khóa học cùng nhiều framework hỗ trợ. PHP thường được dùng cho backend đơn giản, website động và hệ thống quản trị nội dung; WordPress, Joomla và Drupal là những nền tảng lớn gắn với PHP. Bài này tiếp nối phần cú pháp PHP bằng cách đi qua ba phần thiết yếu: biểu mẫu, cơ sở dữ liệu và phiên người dùng.

## 2. Mục tiêu học tập

- [ ] Giải thích luồng dữ liệu từ biểu mẫu HTML đến PHP và cách kiểm tra đầu vào.
- [ ] So sánh truy vấn có tham số với cách ghép chuỗi SQL và vận dụng PDO để lưu dữ liệu.
- [ ] Phân biệt session với cookie và mô tả cách dùng chúng để duy trì trạng thái người dùng.
- [ ] Liệt kê các bước cơ bản để tổ chức một chức năng web PHP an toàn.

## 3. Kiến thức cần chuẩn bị

Đọc lại [PHP: cú pháp, biến và xử lý phía máy chủ](./05-php-cu-phap-bien-va-xu-ly-phia-may-chu.md). Bạn nên nhớ biến PHP bắt đầu bằng `$`, mã PHP có thể xử lý yêu cầu ở máy chủ và tạo HTML gửi về trình duyệt.

Một biểu mẫu HTML có các trường nhập và nút gửi. Máy chủ nhận yêu cầu HTTP; dữ liệu người dùng gửi lên luôn cần được xem là chưa đáng tin cậy, kể cả khi giao diện đã kiểm tra.

## 4. Thử đoán trước

1. Vì sao kiểm tra dữ liệu bằng JavaScript ở trình duyệt chưa đủ?
2. Nếu ghép thẳng chuỗi người dùng nhập vào câu SQL, điều gì có thể xảy ra?
3. Cookie và session lưu trạng thái ở đâu?

## 5. Kiến thức cốt lõi

### 5.1. Biểu mẫu đưa dữ liệu đến PHP

**Form** (biểu mẫu) HTML gửi dữ liệu qua phương thức HTTP. Với `method="post"`, trình duyệt gửi trường trong phần thân yêu cầu; PHP thường đọc chúng qua `$_POST`. Với `method="get"`, dữ liệu thường nằm trong URL và PHP đọc qua `$_GET`, phù hợp hơn cho tìm kiếm hoặc bộ lọc có thể chia sẻ. Không nên gửi mật khẩu bằng GET vì URL có thể xuất hiện trong lịch sử hoặc log.

**User input** (dữ liệu đầu vào người dùng) cần được kiểm tra phía máy chủ: trường có tồn tại không, có đúng kiểu và giới hạn mong muốn không, có đáp ứng quy tắc nghiệp vụ không. Kiểm tra phía trình duyệt giúp người dùng sửa lỗi sớm, nhưng có thể bị bỏ qua.

### 5.2. Lưu dữ liệu với MySQL

**Database** (cơ sở dữ liệu) lưu dữ liệu có cấu trúc để ứng dụng có thể đọc, thêm, sửa và xóa. PHP có thể kết nối MySQL thông qua thư viện như PDO. Khi thêm bản ghi, câu lệnh SQL cần dùng **prepared statement** (câu lệnh chuẩn bị có tham số): câu SQL và giá trị đầu vào được truyền riêng, giúp ngăn dữ liệu nhập bị diễn giải thành cú pháp SQL.

```php
<?php
$pdo = new PDO($dsn, $username, $password);
$statement = $pdo->prepare(
    'INSERT INTO contacts (name, email) VALUES (:name, :email)'
);
$statement->execute([
    'name' => $name,
    'email' => $email,
]);
```

Trong ví dụ, `$name` và `$email` phải được lấy và kiểm tra trước. Cấu hình kết nối, thông tin đăng nhập cơ sở dữ liệu và xử lý lỗi cần được tổ chức phù hợp môi trường; không đưa bí mật vào mã công khai.

### 5.3. Session và cookie

**Session** (phiên người dùng) giúp ứng dụng nhớ trạng thái qua nhiều yêu cầu, chẳng hạn người dùng đã đăng nhập hay chưa. Thông thường, dữ liệu phiên được quản lý phía máy chủ; trình duyệt giữ một mã định danh phiên trong **cookie** (mẩu dữ liệu nhỏ do trình duyệt lưu và gửi lại theo quy tắc). Cookie cũng có thể lưu lựa chọn như ngôn ngữ, nhưng không nên chứa mật khẩu.

```mermaid
flowchart LR
A["Trình duyệt gửi form"] --> B["PHP kiểm tra dữ liệu"]
B --> C["MySQL đọc hoặc ghi"]
C --> D["PHP tạo phản hồi"]
D --> E["Trình duyệt nhận trang"]
```

### 5.4. Lộ trình học và ứng dụng

Trình tự hợp lý là cú pháp và cơ bản, hàm và vòng lặp, biểu mẫu và đầu vào, MySQL, rồi session và cookie. Từ đó có thể học xác thực, dự án CRUD (tạo, đọc, cập nhật, xóa), mẫu MVC (tổ chức mã theo mô hình, khung nhìn, bộ điều khiển), Laravel, REST API, bảo mật và triển khai website.

PHP phù hợp với người mới học backend web, người muốn xây website động, kết nối database, làm WordPress hoặc CMS, học server-side scripting, hay nhanh chóng dựng hệ thống web nhỏ đến vừa. Kiến thức này có thể dẫn đến công việc PHP Web Developer xây ứng dụng PHP; Backend Developer xử lý logic máy chủ, database, API; WordPress Developer làm giao diện hoặc plugin; hoặc Full-stack Developer kết hợp PHP, HTML, CSS, JavaScript và MySQL.

| Khái niệm | Nơi lưu chính | Ví dụ dùng | Lưu ý |
|---|---|---|---|
| Session | Máy chủ | Trạng thái đăng nhập | Cần quản lý mã phiên an toàn |
| Cookie | Trình duyệt | Lựa chọn ngôn ngữ | Có thể bị người dùng xem hoặc sửa |
| Cơ sở dữ liệu | Máy chủ database | Tài khoản, bài viết | Truy vấn cần tham số hóa |

## 6. Giải thích chi tiết

Một luồng xử lý thường bắt đầu khi người dùng gửi form. PHP kiểm tra trường bắt buộc, chuẩn hóa giá trị phù hợp, rồi mới áp dụng quy tắc nghiệp vụ. Nếu dữ liệu hợp lệ, PHP dùng truy vấn để ghi hoặc đọc MySQL; cuối cùng tạo phản hồi HTML. Vòng đời dữ liệu này làm rõ vai trò từng phần: trình duyệt hỗ trợ nhập liệu, PHP quyết định và điều phối, database lưu trữ lâu dài.

Việc kiểm tra khác với làm sạch đầu ra. Kiểm tra xác định giá trị có hợp lệ theo mục đích không, chẳng hạn email đúng định dạng hoặc tiêu đề không rỗng. Khi đưa văn bản vào HTML, cần mã hóa đầu ra theo ngữ cảnh để nội dung không bị hiểu thành mã. Prepared statement xử lý một rủi ro riêng ở SQL; nó không thay thế kiểm tra nghiệp vụ hay mã hóa HTML.

> [!WARNING] Tránh SQL Injection
> Không nối trực tiếp dữ liệu người dùng vào câu SQL. Kẻ tấn công có thể khiến phần nhập bị diễn giải như lệnh SQL. Dùng prepared statement với tham số riêng.

Session không tự làm cho hệ thống đăng nhập an toàn. Sau khi xác thực mật khẩu, máy chủ thường lưu định danh người dùng trong session, và mỗi yêu cầu sau kiểm tra session đó. Cần cấu hình cookie phiên phù hợp, dùng HTTPS trên môi trường thật, giới hạn thời gian phiên và hủy phiên khi đăng xuất. Không lưu mật khẩu thô trong session hoặc cookie.

> [!TIP] Kiểm tra theo tầng
> Kiểm tra dữ liệu tại máy chủ trước khi lưu; mã hóa dữ liệu khi hiển thị; dùng truy vấn có tham số khi làm việc với SQL. Mỗi biện pháp bảo vệ một ranh giới khác nhau.

Ưu điểm của PHP là cú pháp tương đối thân thiện, phù hợp phát triển web, tích hợp MySQL tốt, và dễ triển khai vì nhiều dịch vụ hosting hỗ trợ. Các nền tảng WordPress, Joomla, Drupal cho thấy phạm vi ứng dụng của nó. Tuy vậy, viết nhanh mà thiếu cấu trúc khiến dự án khó bảo trì. Cần học bảo mật form, đầu vào, SQL Injection và quản lý session; đồng thời không nên học PHP tách khỏi HTML, CSS, JavaScript và MySQL.

> [!NOTE] Chọn công cụ
> PHP là ngôn ngữ kịch bản mã nguồn mở, chủ yếu dùng cho web. Ngôn ngữ có nhiều framework, nhưng chọn framework không thay thế việc hiểu HTTP, dữ liệu và cách tổ chức mã.

## 7. Ví dụ minh họa

Giả sử một website nhỏ có form liên hệ với trường tên và email. Mục tiêu là lưu nội dung vào bảng `contacts` và hiện thông báo xác nhận.

1. HTML gửi tên và email bằng POST. Lý do: đây là thao tác gửi dữ liệu, không cần đưa giá trị vào URL.
2. PHP đọc `$_POST`, kiểm tra hai trường có tồn tại, loại bỏ khoảng trắng thừa và xác nhận email theo quy tắc ứng dụng. Lý do: dữ liệu từ trình duyệt có thể bị sửa.
3. PHP chuẩn bị câu `INSERT` với tham số `:name` và `:email`, rồi truyền hai giá trị riêng. Lý do: cơ sở dữ liệu không nhầm nội dung nhập với cú pháp SQL.
4. Sau khi lưu thành công, PHP tạo phản hồi xác nhận; khi hiển thị lại giá trị người dùng nhập, mã hóa nó cho HTML. Lý do: ngăn văn bản bị diễn giải thành markup hoặc script.
5. Nếu đây là chức năng cần đăng nhập, PHP kiểm tra session trước khi cho phép thao tác. Lý do: trạng thái đăng nhập phải được xác nhận ở máy chủ.

## 8. Thực hành

Tự thiết kế luồng xử lý một form đăng ký nhận bản tin có trường email. Chưa cần dựng giao diện đầy đủ; hãy ghi các bước phía trình duyệt, PHP và MySQL.

- [ ] Chọn phương thức HTTP và nêu lý do.
- [ ] Nêu ít nhất hai kiểm tra PHP cần thực hiện.
- [ ] Viết dạng câu SQL thêm email với placeholder, không ghép chuỗi đầu vào.
- [ ] Nêu phản hồi khi dữ liệu không hợp lệ và khi lưu thành công.
- [ ] Giải thích vì sao cookie không nên chứa mật khẩu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Form dùng POST vì gửi dữ liệu đăng ký. PHP kiểm tra trường email tồn tại, không rỗng và có định dạng phù hợp với yêu cầu; sau đó có thể kiểm tra email đã đăng ký nếu thiết kế dữ liệu yêu cầu. Câu SQL có dạng `INSERT INTO subscribers (email) VALUES (:email)` và truyền email riêng bằng prepared statement. Nếu dữ liệu sai, trả thông báo rõ để người dùng sửa; nếu lưu thành công, xác nhận đã nhận đăng ký. Cookie do trình duyệt lưu và có thể bị đọc hoặc sửa, nên không lưu mật khẩu trong đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kiểm tra trình duyệt với kiểm tra máy chủ** — kiểm tra phía trình duyệt tiện cho trải nghiệm; PHP vẫn phải xác minh vì yêu cầu có thể được gửi ngoài giao diện.
- **Nhầm prepared statement với kiểm tra dữ liệu** — tham số hóa bảo vệ cấu trúc SQL; vẫn cần kiểm tra quy tắc như trường bắt buộc.
- **Nhầm session với cookie** — session thường lưu trạng thái phía máy chủ; cookie nằm ở trình duyệt và thường mang mã phiên.
- **Nhầm lưu dữ liệu với hiển thị an toàn** — giá trị lưu hợp lệ vẫn cần mã hóa khi đưa vào HTML.

## 10. Giải thích bằng lời của bạn

1. Mô tả đường đi của một giá trị từ form HTML đến phản hồi PHP.
2. Giải thích prepared statement bảo vệ câu truy vấn như thế nào.
3. So sánh nơi lưu và vai trò thường gặp của session với cookie.
4. Nêu các công nghệ nên học cùng PHP và lý do.

## 11. Câu hỏi ôn tập

### Câu 1

PHP thường được dùng để làm gì trong website?

A. Tạo kiểu chữ của trang trong trình duyệt  
B. Xử lý phía máy chủ, form và dữ liệu website  
C. Thay thế hoàn toàn HTML trong mọi trang web  
D. Lưu mọi dữ liệu trực tiếp trong tệp CSS  

**Đáp án:** B. **Giải thích:** PHP chủ yếu chạy phía máy chủ để xử lý yêu cầu và dữ liệu; CSS tạo kiểu, còn HTML vẫn biểu diễn cấu trúc.

### Câu 2

Khi gửi thông tin đăng ký từ biểu mẫu, PHP thường đọc các trường gửi bằng POST ở đâu?

A. `$_POST`  
B. `$_COOKIE`  
C. `$_SERVER`  
D. `$_FILES`  

**Đáp án:** A. **Giải thích:** `$_POST` chứa dữ liệu POST. Cookie, thông tin máy chủ và tệp tải lên được truy cập qua các biến toàn cục khác.

### Câu 3

Cách nào giảm nguy cơ SQL Injection khi lưu email người dùng bằng PHP và MySQL?

A. Ẩn tên bảng khỏi giao diện  
B. Chỉ kiểm tra email bằng JavaScript  
C. Dùng prepared statement và truyền email như tham số  
D. Ghép email vào chuỗi SQL sau khi đổi chữ hoa thành chữ thường  

**Đáp án:** C. **Giải thích:** Truy vấn có tham số tách cú pháp SQL khỏi giá trị. Ẩn tên bảng, kiểm tra ở trình duyệt hay đổi kiểu chữ không ngăn được SQL Injection.

### Câu 4

Giả sử một website muốn nhớ trạng thái đăng nhập qua nhiều yêu cầu. Chọn các nhận định đúng (chọn nhiều).

A. Session có thể giữ định danh người dùng phía máy chủ  
B. Cookie nên lưu mật khẩu để PHP đọc lại  
C. Trình duyệt thường gửi cookie mã phiên trong yêu cầu phù hợp  
D. Chỉ cần JavaScript ghi nhớ trạng thái, máy chủ không cần kiểm tra  

**Đáp án:** A, C. **Giải thích:** Session có thể giữ trạng thái ở máy chủ và cookie thường mang mã phiên. Không nên lưu mật khẩu trong cookie; máy chủ phải xác minh trạng thái.

### Câu 5

Đúng hay sai: Kiểm tra dữ liệu bằng JavaScript ở trình duyệt đủ để PHP tin rằng dữ liệu gửi lên hợp lệ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Người dùng có thể bỏ qua hoặc sửa kiểm tra phía trình duyệt, nên máy chủ phải tự kiểm tra.

### Câu 6

Điều gì có thể xảy ra nếu dự án PHP không tổ chức mã rõ ràng?

A. MySQL tự chuyển mọi truy vấn thành an toàn  
B. Session tự hết hạn sau mỗi thao tác  
C. HTML không thể gửi biểu mẫu đến PHP  
D. Mã có thể khó đọc và khó bảo trì khi dự án lớn lên  

**Đáp án:** D. **Giải thích:** PHP cho phép viết nhanh, nhưng thiếu cấu trúc làm logic rối và khó bảo trì; các hành vi còn lại không tự xảy ra.

### Câu 7

Nêu luồng ngắn gọn để xử lý an toàn một form liên hệ bằng PHP có lưu vào MySQL.

**Đáp án:** PHP nhận dữ liệu, kiểm tra ở máy chủ, dùng prepared statement để lưu vào MySQL, rồi tạo phản hồi; khi hiển thị lại nội dung, cần mã hóa đầu ra phù hợp.

## 12. Tóm tắt kiến thức

- PHP là ngôn ngữ kịch bản mã nguồn mở, chủ yếu dành cho web; có thể nhúng trong HTML để tạo trang động.
- Form chuyển dữ liệu đến PHP; máy chủ cần kiểm tra đầu vào dù trình duyệt đã hỗ trợ xác thực.
- PDO và prepared statement giúp PHP truy vấn MySQL an toàn hơn; dữ liệu có thể được thêm, đọc, sửa và xóa.
- Session duy trì trạng thái phía máy chủ; cookie nằm ở trình duyệt và thường vận chuyển mã phiên.
- PHP có cộng đồng, tài liệu, framework và hosting rộng; cần tổ chức mã tốt và học bảo mật cùng HTML, CSS, JavaScript, MySQL.
- PHP mở ra hướng phát triển website, backend, WordPress và full-stack; có thể học tiếp MVC, Laravel, REST API, xác thực và triển khai.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: PHP Manual, PDO, MySQL Prepared Statements, HTTP Sessions and Cookies, OWASP Input Validation.

## 14. Bài học tiếp theo

Tiếp tục với [Rust: cú pháp, kiểu dữ liệu và an toàn bộ nhớ](./07-rust-cu-phap-kieu-du-lieu-va-an-toan-bo-nho.md) để so sánh PHP với một ngôn ngữ backend có hệ thống kiểu và mô hình an toàn bộ nhớ khác.
