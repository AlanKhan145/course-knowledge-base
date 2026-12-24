---
id: "webdev--27"
title: "PHP: cú pháp, biến và xử lý phía máy chủ"
description: "Giải thích vai trò của PHP ở máy chủ, viết được cú pháp cơ bản và theo dõi cách dữ liệu tạo thành HTML động."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "php", "may-chu", "bien"]
objectives:
  - "Giải thích PHP là gì và mô tả luồng xử lý PHP ở máy chủ."
  - "Nhận diện cú pháp PHP cơ bản, biến, chuỗi và câu lệnh điều khiển."
  - "So sánh nội dung tĩnh với trang web động và nêu các ứng dụng phổ biến của PHP."
  - "Vận dụng PHP để tạo một đoạn HTML phản hồi theo dữ liệu và điều kiện đơn giản."
prerequisites:
  - "C#: hướng đối tượng và ứng dụng máy chủ"
assessment: true
---

# PHP: cú pháp, biến và xử lý phía máy chủ
> [!SUMMARY] Tóm tắt nhanh
> PHP chạy trên máy chủ để xử lý dữ liệu và tạo nội dung gửi về trình duyệt. Bài này giúp bạn đọc, viết cú pháp PHP cơ bản và hiểu vì sao PHP thường xuất hiện cùng HTML và cơ sở dữ liệu.

## 1. Tổng quan
PHP là một ngôn ngữ lập trình được dùng chủ yếu để phát triển web. Mã PHP được máy chủ thực thi trước khi trình duyệt nhận kết quả, nên nó có thể tạo trang phù hợp với dữ liệu và hành động của từng người dùng. Trong khóa học, bài này tiếp nối C# ở phía máy chủ và mở đầu cho hai bài PHP liên tiếp. Ta tập trung vào vai trò, cú pháp, biến và xử lý cơ bản; biểu mẫu, cơ sở dữ liệu và phiên người dùng sẽ được học tiếp ở bài sau.

## 2. Mục tiêu học tập
- [ ] Giải thích PHP là gì và mô tả luồng xử lý PHP ở máy chủ.
- [ ] Nhận diện cú pháp PHP cơ bản, biến, chuỗi và câu lệnh điều khiển.
- [ ] So sánh nội dung tĩnh với trang web động và nêu các ứng dụng phổ biến của PHP.
- [ ] Vận dụng PHP để tạo một đoạn HTML phản hồi theo dữ liệu và điều kiện đơn giản.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ cách HTML biểu diễn nội dung trang và cách một yêu cầu từ trình duyệt được gửi đến backend. Bài trước, [C#: hướng đối tượng và ứng dụng máy chủ](./04-c-huong-doi-tuong-va-ung-dung-may-chu.md), đã giới thiệu một ngôn ngữ có thể chạy ở máy chủ. PHP cũng đảm nhiệm vai trò backend, nhưng có cú pháp và cách tích hợp HTML riêng.

Hai ý cần nhớ: trình duyệt hiển thị HTML; máy chủ có thể tạo HTML dựa trên dữ liệu trước khi gửi phản hồi. Mã phía máy chủ và mã JavaScript chạy trong trình duyệt là hai nơi thực thi khác nhau.

## 4. Thử đoán trước
1. Khi một trang PHP được yêu cầu, trình duyệt nhận mã PHP hay kết quả do máy chủ tạo?
2. Nếu một trang hiển thị tên người dùng khác nhau cho từng người, nội dung đó tĩnh hay động?
3. Vì sao một biến có thể hữu ích khi tạo câu chào trong HTML?

## 5. Kiến thức cốt lõi

### 5.1. PHP là gì và dùng vào việc gì?
**PHP** là tên viết tắt đệ quy của **PHP: Hypertext Preprocessor** (bộ tiền xử lý siêu văn bản). Đây là ngôn ngữ kịch bản mã nguồn mở, được sử dụng chủ yếu để phát triển web. Mã PHP chạy ở phía máy chủ: server nhận yêu cầu, thực thi mã, rồi trả kết quả cho trình duyệt.

PHP có thể tạo trang động, nhận và xử lý dữ liệu người dùng, kết nối cơ sở dữ liệu, xây dựng đăng nhập, quản lý nội dung website và phát triển ứng dụng web. Một trang chỉ có tiêu đề cố định là nội dung tĩnh; trang hiện tên tài khoản sau khi đăng nhập hoặc danh sách sản phẩm lấy từ dữ liệu là nội dung động.

### 5.2. PHP, HTML và máy chủ
**Embedded in HTML** (nhúng trong HTML) nghĩa là đặt đoạn PHP bên trong tài liệu có phần đánh dấu HTML. Máy chủ xử lý đoạn PHP rồi tạo phản hồi HTML. Trình duyệt hiển thị phản hồi, không cần biết đoạn lệnh phía máy chủ đã chạy ra sao.

```php
<h1><?php echo "Xin chào!"; ?></h1>
```

PHP bắt đầu bằng `<?php` và thường kết thúc bằng `?>` khi còn nội dung HTML phía sau. Dấu `;` kết thúc câu lệnh. Trong tệp chỉ chứa PHP, thường có thể bỏ thẻ đóng `?>` ở cuối tệp để tránh khoảng trắng vô ý sau đó.

### 5.3. Biến và kiểu dữ liệu cơ bản
Biến PHP bắt đầu bằng ký hiệu `$`, theo sau là tên biến. PHP phân biệt chữ hoa và chữ thường trong tên biến: `$ten` và `$Ten` là hai tên khác nhau. Tên nên gợi nghĩa và bắt đầu bằng chữ cái hoặc dấu gạch dưới.

```php
<?php
$ten = "Mai";
$soBaiViet = 3;
$daDangNhap = true;
echo "Xin chào, " . $ten;
```

Ở đây, chuỗi `"Mai"` được gán cho biến `$ten`, số nguyên `3` cho `$soBaiViet`, còn `true` là giá trị logic. Dấu chấm `.` nối chuỗi trong PHP. `echo` đưa nội dung ra đầu ra, thường là một phần của phản hồi HTML.

PHP là ngôn ngữ có kiểu động: biến không cần khai báo kiểu cố định trước trong tình huống cơ bản, và kiểu gắn với giá trị hiện tại. Điều này thuận tiện khi bắt đầu, nhưng vẫn cần chú ý kiểu dữ liệu khi nhận dữ liệu, so sánh hoặc tính toán.

### 5.4. Điều kiện và vòng lặp
**Control flow** (luồng điều khiển) quyết định đoạn mã nào chạy. `if` cho phép chọn nội dung theo điều kiện; `foreach` lặp qua từng phần tử trong mảng.

```php
<?php
$daDangNhap = true;
if ($daDangNhap) {
    echo "Xin chào";
} else {
    echo "Vui lòng đăng nhập";
}
```

Nếu cần hiển thị danh sách, một mảng có thể chứa nhiều giá trị và vòng lặp xử lý từng giá trị. Bài này chỉ dùng cấu trúc ở mức nhập môn; hàm và vòng lặp sẽ được mở rộng trong quá trình học PHP.

### 5.5. Từ dữ liệu đến trang web
**Dynamic page** (trang động) thay đổi nội dung theo dữ liệu cơ sở dữ liệu, thông tin người dùng, thời gian hoặc hành động trên website. Blog có bài viết, giỏ hàng, trang quản trị, trang tin tức và trang đăng nhập đều có thể cần nội dung động.

| Nhu cầu | Nội dung tĩnh | Nội dung động với PHP |
|---|---|---|
| Lời chào | Một câu giống nhau cho mọi người | Có thể dùng tên người dùng |
| Danh sách sản phẩm | Danh sách ghi sẵn trong HTML | Có thể đọc từ cơ sở dữ liệu |
| Biểu mẫu | Hiển thị các trường nhập | Có thể nhận và xử lý dữ liệu gửi lên |

PHP thường kết hợp với MySQL để lưu tài khoản, bài viết, sản phẩm, đơn hàng và dữ liệu biểu mẫu. PHP cũng có thể làm việc với cơ sở dữ liệu khác; MySQL là một lựa chọn phổ biến chứ không phải lựa chọn duy nhất.

### 5.6. Hệ sinh thái và định hướng học
PHP là mã nguồn mở: có thể sử dụng miễn phí theo giấy phép, có cộng đồng, tài liệu, thư viện và framework hỗ trợ. Cú pháp tương đối dễ tiếp cận, dễ thử trong môi trường web và kết hợp được với HTML, nên thường phù hợp với người mới học backend.

Các hệ thống quản lý nội dung (**Content Management System**, CMS) như WordPress, Joomla và Drupal được xây dựng bằng PHP. Sau nền tảng cú pháp, hướng học tiếp gồm hàm và vòng lặp; biểu mẫu và dữ liệu người dùng; PHP với MySQL; phiên và cookie. Những mảng này hỗ trợ xây dựng form liên hệ, đăng ký, đăng nhập, tìm kiếm, blog, cửa hàng trực tuyến, website trường học và website doanh nghiệp.

Luồng cơ bản có thể hình dung như sau:

```mermaid
flowchart LR
A["Trình duyệt gửi yêu cầu"] --> B["Máy chủ chạy PHP"]
B --> C["PHP xử lý logic và dữ liệu"]
C --> D["Máy chủ tạo HTML phản hồi"]
D --> E["Trình duyệt hiển thị kết quả"]
```

## 6. Giải thích chi tiết

### Vì sao xử lý ở máy chủ?
Giả sử một người mở trang đăng nhập. Trình duyệt gửi yêu cầu đến server. PHP có thể nhận dữ liệu, kiểm tra thông tin và quyết định phản hồi. Khi cần, mã phía máy chủ đọc hoặc lưu dữ liệu trong cơ sở dữ liệu, rồi tạo HTML phù hợp. Trình duyệt chỉ nhận phản hồi, không nhận mã PHP nguồn đã chạy trên server.

Cách chia này phù hợp khi mỗi người cần thấy dữ liệu riêng, chẳng hạn tên tài khoản, đơn hàng hoặc nội dung quản trị. PHP cũng có thể tạo nội dung theo thời gian hay hành động trên website. Các việc như kiểm tra tài khoản và mật khẩu, đọc hoặc lưu dữ liệu là ví dụ trách nhiệm máy chủ; chúng cần thiết kế bảo mật phù hợp khi triển khai thực tế.

> [!TIP] Nhớ luồng xử lý
> Hãy lần theo “yêu cầu → PHP → phản hồi HTML”. Nếu trang thay đổi theo dữ liệu người dùng, hãy hỏi dữ liệu được xử lý ở bước nào.

### PHP và HTML phối hợp ra sao?
HTML mô tả cấu trúc nội dung, còn PHP có thể quyết định nội dung nào được đưa vào. Với dữ liệu tên người dùng, PHP nối chuỗi để tạo lời chào. Với một điều kiện đăng nhập, PHP có thể tạo lời mời đăng nhập hoặc nội dung dành cho người đã đăng nhập.

Nhúng PHP không có nghĩa trình duyệt chạy PHP. Việc thực thi vẫn ở server, kể cả khi mã được viết xen giữa các thẻ HTML. Trình duyệt chỉ đọc phản hồi mà máy chủ gửi.

> [!WARNING] Không lộ dữ liệu nhạy cảm
> Mã PHP phía máy chủ không được gửi như mã nguồn cho trình duyệt, nhưng dữ liệu mà chương trình đưa vào HTML vẫn có thể bị người dùng nhìn thấy. Không in mật khẩu hay bí mật lên trang.

### Điểm mạnh và giới hạn
PHP có cú pháp nhập môn khá dễ tiếp cận, có thể chạy thử trong môi trường web và có nhiều thư viện, framework. Khả năng kết hợp với HTML và tích hợp cơ sở dữ liệu, đặc biệt là MySQL, khiến PHP hữu ích cho website động và hệ thống quản lý nội dung.

Dễ viết không đồng nghĩa với việc mọi ứng dụng tự động an toàn hoặc dễ bảo trì. Người phát triển vẫn cần tổ chức mã, kiểm tra dữ liệu đầu vào, xử lý lỗi và bảo vệ thông tin. Các chủ đề này được học sâu hơn trong những bài về biểu mẫu, bảo mật, cơ sở dữ liệu và vận hành.

> [!NOTE] Cách hiểu về MySQL
> PHP thường được ghép với MySQL trong ứng dụng web. Đây là cặp công nghệ phổ biến, không phải yêu cầu bắt buộc của ngôn ngữ PHP.

## 7. Ví dụ minh họa
Giả sử một trang chào người dùng có tên lấy từ dữ liệu đã được máy chủ xác định. Ta muốn nếu có tên thì hiện lời chào, còn không thì nhắc đăng nhập.

```php
<?php
$ten = "Mai";

if ($ten !== "") {
    echo "<h1>Xin chào, " . $ten . "</h1>";
} else {
    echo "<h1>Vui lòng đăng nhập</h1>";
}
```

Bước 1: `$ten` lưu chuỗi tên. Tên biến có `$`, còn dấu `=` gán giá trị. Bước 2: điều kiện `$ten !== ""` kiểm tra tên có khác chuỗi rỗng hay không. Bước 3: nếu đúng, `echo` tạo phần tử tiêu đề HTML và nối tên vào câu chào; nếu sai, nhánh `else` tạo lời nhắc.

Trên thực tế, tên có thể đến từ phiên người dùng hoặc cơ sở dữ liệu, nhưng phần đó cần thêm kiến thức. Ví dụ chỉ minh họa cách biến và điều kiện tạo nội dung thay đổi; khi đưa dữ liệu người dùng vào HTML, ứng dụng thực tế còn phải xử lý đầu ra an toàn.

## 8. Thực hành
Tạo đoạn PHP hiển thị lời chào theo biến `$ten`. Nếu biến chứa chuỗi rỗng, hiển thị “Vui lòng đăng nhập”; nếu có tên, hiển thị “Xin chào, ” kèm tên trong thẻ `<h1>`.

- [ ] Khai báo `$ten` với giá trị do bạn chọn.
- [ ] Dùng điều kiện `if` và `else`.
- [ ] Dùng `echo` để tạo đầu ra HTML.
- [ ] Kiểm tra trong đầu cả trường hợp có tên và chuỗi rỗng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```php
<?php
$ten = "An";

if ($ten !== "") {
    echo "<h1>Xin chào, " . $ten . "</h1>";
} else {
    echo "<h1>Vui lòng đăng nhập</h1>";
}
```

Đổi `$ten` thành `""` để xem nhánh `else` sẽ được chọn. `if` kiểm tra dữ liệu, còn `echo` đưa HTML vào phản hồi từ máy chủ.
</details>

## 9. Những lỗi thường gặp
- **Nhầm PHP với JavaScript chạy trong trình duyệt** — PHP được thực thi ở máy chủ; JavaScript phía frontend có thể được thực thi trong trình duyệt.
- **Nhầm nhúng PHP với gửi mã PHP cho người xem** — server thực thi đoạn mã nhúng và thường gửi HTML kết quả.
- **Nhầm biến `$ten` với `ten`** — `$` là phần bắt buộc trong cách viết biến PHP.
- **Nhầm PHP chỉ dùng được với MySQL** — PHP tích hợp tốt với MySQL nhưng có thể làm việc với hệ quản trị dữ liệu khác.

## 10. Giải thích bằng lời của bạn
1. PHP là gì và thường chạy ở đâu?
2. Hãy mô tả các bước từ yêu cầu của trình duyệt đến phản hồi HTML.
3. Nêu một tình huống trang web cần nội dung động và giải thích dữ liệu nào làm nội dung thay đổi.
4. Vì sao có thể viết PHP bên trong tài liệu HTML mà trình duyệt vẫn không chạy PHP?

## 11. Câu hỏi ôn tập

### Câu 1

PHP thường được dùng chủ yếu cho mục đích nào?

A. Tạo kiểu chữ và màu sắc ngay trong ảnh  
B. Phát triển web và xử lý logic ở máy chủ  
C. Thay thế hoàn toàn hệ quản trị cơ sở dữ liệu  
D. Chỉ tạo hiệu ứng tương tác trong trình duyệt  

**Đáp án:** B. **Giải thích:** PHP thường chạy ở máy chủ để tạo nội dung web và xử lý logic; nó không chỉ là công cụ CSS hay JavaScript và cũng không thay thế cơ sở dữ liệu.

### Câu 2

Khi máy chủ xử lý một trang PHP, điều gì thường được gửi về trình duyệt?

A. Toàn bộ mã PHP cùng thông tin cấu hình server  
B. Một bản sao thư mục dự án để trình duyệt tự chạy  
C. Kết quả phản hồi, thường gồm HTML được tạo ra  
D. Chỉ tên cơ sở dữ liệu mà trang đã sử dụng  

**Đáp án:** C. **Giải thích:** PHP chạy phía máy chủ rồi server gửi phản hồi, thường là HTML; trình duyệt không cần nhận mã PHP nguồn.

### Câu 3

Trong PHP, cách viết nào gán một chuỗi vào biến `$ten` và in ra lời chào?

A. `$ten = "An"; echo "Xin chào, " . $ten;`  
B. `ten := "An"; print "Xin chào" + ten;`  
C. `let $ten = "An"; echo("Xin chào, " & $ten);`  
D. `$ten == "An"; display("Xin chào, " . $ten);`  

**Đáp án:** A. **Giải thích:** PHP dùng `$` cho biến, `=` để gán, `echo` để xuất và dấu `.` để nối chuỗi. Các lựa chọn khác trộn cú pháp ngôn ngữ khác hoặc dùng phép so sánh thay cho gán.

### Câu 4

Đúng hay sai: Nhận định sau đúng hay sai: đặt mã PHP giữa các thẻ HTML khiến trình duyệt trực tiếp thực thi mã PHP.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mã PHP nhúng trong HTML vẫn được máy chủ thực thi; trình duyệt nhận kết quả phản hồi.

### Câu 5

Những nội dung nào phù hợp với một website động dùng PHP? (chọn nhiều)

A. Danh sách sản phẩm thay đổi theo dữ liệu  
B. Một ảnh nền cố định không phụ thuộc người dùng  
C. Lời chào dùng tên tài khoản hiện tại  
D. Tệp biểu tượng giống nhau ở mọi lần tải  

**Đáp án:** A, C. **Giải thích:** Danh sách sản phẩm và lời chào có thể phụ thuộc dữ liệu hoặc người dùng. Ảnh nền và biểu tượng cố định không tự tạo thành nội dung động.

### Câu 6

Điều gì mô tả đúng đặc điểm mã nguồn mở của PHP?

A. Mọi ứng dụng PHP đều phải phát hành dữ liệu người dùng  
B. PHP không có cộng đồng hoặc thư viện hỗ trợ  
C. PHP chỉ được chạy khi có giấy phép MySQL  
D. Có thể sử dụng theo giấy phép và có cộng đồng, tài liệu hỗ trợ  

**Đáp án:** D. **Giải thích:** PHP là mã nguồn mở, có thể sử dụng theo giấy phép và được hỗ trợ bởi cộng đồng, tài liệu, thư viện và framework. Điều đó không áp đặt cách ứng dụng xử lý dữ liệu hay bắt buộc dùng MySQL.

### Câu 7

Hãy nêu hai việc PHP có thể làm trong một website và mô tả ngắn luồng xử lý một yêu cầu trang PHP. **Đáp án:** PHP có thể xử lý dữ liệu biểu mẫu và đọc dữ liệu để tạo danh sách sản phẩm. Trình duyệt gửi yêu cầu đến server, PHP xử lý logic và dữ liệu, rồi server trả HTML đã tạo để trình duyệt hiển thị.

## 12. Tóm tắt kiến thức
- PHP là ngôn ngữ kịch bản mã nguồn mở, chủ yếu dùng phát triển web và chạy ở máy chủ.
- PHP có thể nhúng trong HTML; server xử lý mã và gửi phản hồi thường là HTML cho trình duyệt.
- Biến bắt đầu bằng `$`; `echo` xuất nội dung, dấu `.` nối chuỗi, điều kiện giúp tạo phản hồi theo dữ liệu.
- Trang động có thể thay đổi theo cơ sở dữ liệu, người dùng, thời gian hoặc hành động.
- PHP thường kết hợp với MySQL và là nền tảng của WordPress, Joomla, Drupal; PHP cũng hỗ trợ nhiều loại ứng dụng web khác.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- PHP Language Reference
- PHP: Hypertext Preprocessor
- HTML

## 14. Bài học tiếp theo
Học tiếp [PHP: biểu mẫu, cơ sở dữ liệu và phiên người dùng](./06-php-bieu-mau-co-so-du-lieu-va-phien-nguoi-dung.md) để biến kiến thức cú pháp thành chức năng nhận dữ liệu, lưu trữ và duy trì trạng thái người dùng.
