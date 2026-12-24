---
id: "webdev--05"
title: "HTML: cấu trúc tài liệu, phần tử và nội dung"
description: "Bạn sẽ đọc, giải thích và viết được khung HTML cơ bản cùng các phần tử nội dung phổ biến."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "html", "cau-truc-web"]
objectives:
  - "Giải thích HTML là gì, vai trò của HTML và cách trình duyệt diễn giải tài liệu."
  - "Phân biệt tag, element, thuộc tính và nhận diện cấu trúc tài liệu HTML."
  - "Liệt kê và vận dụng các phần tử HTML cơ bản để tổ chức nội dung."
  - "Nhận xét cách dùng tiêu đề, alt và vùng nội dung để hỗ trợ người đọc."
prerequisites:
  - "Ôn tập: Nền tảng frontend"
assessment: true
---

# HTML: cấu trúc tài liệu, phần tử và nội dung

> [!SUMMARY] Tóm tắt nhanh
> HTML mô tả cấu trúc và nội dung để trình duyệt dựng thành trang web. Hiểu phần tử, thuộc tính và khung tài liệu giúp bạn tạo nền tảng đúng trước khi học CSS, JavaScript, biểu mẫu và ngữ nghĩa.

## 1. Tổng quan

Ở Module 1, bạn đã thấy HTML, CSS và JavaScript phối hợp để tạo giao diện. Bài này đi sâu vào HTML: ngôn ngữ đánh dấu cho biết đâu là tiêu đề, đoạn văn, ảnh hay liên kết. Bạn sẽ học cách trình duyệt đọc tài liệu HTML và cách viết những phần tử phổ biến. Đây là nền tảng để tiếp tục học biểu mẫu, ngữ nghĩa, khả năng truy cập và cách HTML hỗ trợ SEO.

## 2. Mục tiêu học tập

- [ ] Giải thích HTML là gì, vai trò của HTML và cách trình duyệt diễn giải tài liệu.
- [ ] Phân biệt tag, element, thuộc tính và nhận diện cấu trúc tài liệu HTML.
- [ ] Liệt kê và vận dụng các phần tử HTML cơ bản để tổ chức nội dung.
- [ ] Nhận xét cách dùng tiêu đề, alt và vùng nội dung để hỗ trợ người đọc.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: Nền tảng frontend](../01-nen-tang-frontend/04-on-tap-nen-tang-frontend.md). Hãy nhớ rằng HTML tổ chức nội dung, CSS định dạng giao diện, còn JavaScript bổ sung hành vi và tương tác. Trình duyệt là ứng dụng nhận tài liệu web rồi hiển thị cho người dùng.

## 4. Thử đoán trước

1. Trong `<p>Xin chào</p>`, đâu là tag và đâu là element?
2. Vì sao một trang cần phân biệt tiêu đề với đoạn văn, thay vì chỉ dùng chữ có kích thước lớn?
3. Nếu ảnh không tải được, thuộc tính nào có thể giúp người dùng hiểu ảnh dự định thể hiện điều gì?

## 5. Kiến thức cốt lõi

### 5.1. HTML mô tả nội dung

**HTML** là viết tắt của **HyperText Markup Language** (ngôn ngữ đánh dấu siêu văn bản). Đây là ngôn ngữ chuẩn dùng để tạo cấu trúc trang web. HTML không phải ngôn ngữ lập trình theo nghĩa thông thường: nó không chủ yếu mô tả chuỗi lệnh và phép tính, mà đánh dấu nội dung để trình duyệt nhận ra ý nghĩa và vai trò của từng phần.

Bạn có thể hình dung HTML là bộ khung nhà, CSS là lớp hoàn thiện và trang trí, còn JavaScript tạo ra những hành vi như mở menu hoặc kiểm tra thao tác. Không có cấu trúc HTML, trình duyệt thiếu thông tin để biết phần nào là tiêu đề, ảnh, liên kết hay vùng nhập liệu. Vì vậy, HTML là lớp nền đầu tiên của trang web.

HTML có thể tổ chức văn bản, hình ảnh, liên kết, danh sách, bảng, biểu mẫu và nội dung đa phương tiện như video hoặc âm thanh. Khi mở một trang, các phần tử HTML cho trình duyệt biết tiêu đề bài viết ở đâu, menu gồm những mục nào, ảnh nằm trong phần nào và biểu mẫu đăng nhập có những ô nào.

### 5.2. Từ tệp văn bản đến giao diện

Tài liệu HTML thường được lưu trong tệp có đuôi `.html`. Người viết đặt các thẻ vào tệp để mô tả cấu trúc. Chẳng hạn, `<h1>Xin chào</h1>` đánh dấu một tiêu đề cấp cao nhất trong nội dung; `<p>Đây là một đoạn văn.</p>` đánh dấu một đoạn văn.

**Browser** (trình duyệt) đọc tệp, phân tích các thẻ, tạo mô hình cấu trúc của trang rồi hiển thị nội dung thành giao diện. Nói ngắn gọn: người lập trình viết HTML, trình duyệt diễn giải nó, người dùng nhìn thấy kết quả trực quan. Kết quả hiển thị còn chịu ảnh hưởng của CSS và cách trình duyệt xử lý HTML.

```mermaid
flowchart LR
  A["Tệp HTML"] --> B["Trình duyệt đọc"]
  B --> C["Phân tích thẻ"]
  C --> D["Mô hình cấu trúc"]
  D --> E["Giao diện hiển thị"]
```

### 5.3. Phân biệt tag, element và thuộc tính

**Tag** (thẻ) là dấu đánh dấu, thường có thẻ mở và thẻ đóng. Trong `<p>Xin chào</p>`, `<p>` là tag mở, còn `</p>` là tag đóng. **Element** (phần tử) là cấu trúc hoàn chỉnh gồm tag và nội dung của nó; ở ví dụ này, toàn bộ `<p>Xin chào</p>` là một element.

Một số element không chứa nội dung theo cách đó và không có tag đóng kiểu thông thường. Ví dụ `<img src="photo.jpg" alt="Ảnh minh họa">` là một element ảnh. Đây là phần tử rỗng trong HTML; không viết thêm `</img>`.

**Attribute** (thuộc tính) bổ sung thông tin hoặc cấu hình cho element. Thuộc tính được đặt trong tag mở, thường có dạng tên và giá trị. Với `<a href="page.html" target="_blank">Mở trang</a>`, `href` xác định đích liên kết, còn `target` cho biết nơi mở liên kết. Các thuộc tính như `src`, `id` và `class` lần lượt giúp chỉ nguồn ảnh, định danh phần tử và gán nhóm phục vụ định dạng hoặc xử lý.

| Thành phần | Ví dụ | Vai trò |
|---|---|---|
| Tag mở | `<p>` | Bắt đầu phần tử đoạn văn |
| Tag đóng | `</p>` | Kết thúc phần tử đoạn văn |
| Nội dung | `Xin chào` | Văn bản bên trong phần tử |
| Element | `<p>Xin chào</p>` | Toàn bộ cấu trúc đoạn văn |
| Thuộc tính | `href="page.html"` | Bổ sung thông tin cho tag mở |

### 5.4. Khung tài liệu HTML

Một tài liệu đơn giản thường có dạng sau:

```html
<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <title>Trang web đầu tiên</title>
  </head>
  <body>
    <h1>Xin chào</h1>
    <p>Đây là nội dung trang web.</p>
  </body>
</html>
```

`<!DOCTYPE html>` khai báo tài liệu HTML hiện đại để trình duyệt xử lý theo chế độ tiêu chuẩn. Nó không phải là một element HTML. `<html>` là element gốc, bao quanh tài liệu; thuộc tính `lang="vi"` khai báo ngôn ngữ chính là tiếng Việt.

`<head>` chứa thông tin về tài liệu, thường không hiển thị như nội dung chính: tiêu đề trang, metadata, liên kết CSS và cấu hình phục vụ công cụ tìm kiếm. `<title>` đặt tên trang thường thấy trên tab trình duyệt; tên này cũng có thể được dùng trong dấu trang và kết quả tìm kiếm. `<body>` chứa nội dung chính mà người dùng nhìn thấy, như tiêu đề, đoạn văn, ảnh, nút, biểu mẫu, bảng và danh sách.

### 5.5. Phần tử để tổ chức nội dung

Tiêu đề HTML có sáu cấp từ `<h1>` đến `<h6>`. `<h1>` thường biểu thị tiêu đề chính; `<h2>` mở đầu một mục con, và `<h3>` có thể biểu thị mục nhỏ hơn bên trong. Hãy chọn cấp theo quan hệ nội dung thay vì chỉ theo kích thước mong muốn. Cấu trúc tiêu đề rõ ràng giúp người đọc quét nội dung, công nghệ hỗ trợ điều hướng, đồng thời cung cấp tín hiệu cấu trúc hữu ích cho SEO.

`<p>` đánh dấu một đoạn văn. `<a>` tạo liên kết; phần chữ bên trong là vùng người dùng có thể kích hoạt, còn `href` chỉ đích đến. `<img>` chèn ảnh, với `src` là đường dẫn tệp và `alt` là văn bản thay thế mô tả ảnh khi ảnh không hiện hoặc khi người dùng dựa vào công nghệ hỗ trợ. Mô tả `alt` cần phản ánh vai trò của ảnh trong ngữ cảnh, không phải lúc nào cũng cần bắt đầu bằng cụm “ảnh của”.

Danh sách không thứ tự dùng `<ul>`; danh sách có thứ tự dùng `<ol>`. Mỗi mục thường được đặt trong `<li>`. Dùng `<ol>` khi thứ tự các bước có ý nghĩa, như quy trình mở trình duyệt, nhập địa chỉ rồi xem trang. Dùng `<ul>` khi chỉ cần liệt kê các lựa chọn ngang hàng, như HTML, CSS và JavaScript.

`<button>` tạo nút tương tác. Trong trang có biểu mẫu, thuộc tính `type` nên được chọn rõ ràng theo mục đích, ví dụ `type="button"` cho nút thao tác thông thường hoặc `type="submit"` cho nút gửi biểu mẫu. Biểu mẫu và liên kết sẽ được thực hành sâu hơn ở bài kế tiếp.

`<div>` chia một khối nội dung khi chưa có phần tử ngữ nghĩa phù hợp; `<span>` đánh dấu một phần nhỏ nằm trong dòng. Chúng không tự nói rõ nội dung có ý nghĩa gì, nên đừng dùng thay cho tiêu đề, đoạn văn hoặc phần tử chuyên biệt khi có lựa chọn phù hợp.

## 6. Giải thích chi tiết

HTML có ý nghĩa ngay cả trước khi thêm CSS. Một tiêu đề được đánh dấu bằng `<h1>` không chỉ trông nổi bật; cấu trúc đó còn giúp trình duyệt, công nghệ hỗ trợ và các công cụ hiểu vai trò của nó. CSS có thể đổi màu hoặc kích thước, nhưng không nên là cách duy nhất để biểu đạt cấu trúc.

Phần `head` và `body` giải quyết hai nhu cầu khác nhau. Trình duyệt cần thông tin để nhận diện tài liệu và đặt tên tab, trong khi người dùng cần nội dung để đọc và thao tác. Đặt mọi thứ vào `body` sẽ làm mất cách tổ chức này; đặt nội dung bài viết vào `head` cũng không khiến nó trở thành nội dung trang.

> [!TIP] Chọn đúng phần tử
> Hãy tự hỏi nội dung đang làm nhiệm vụ gì. Nếu đó là một đoạn văn, dùng `p`; nếu là danh sách, dùng `ul` hoặc `ol`; chỉ dùng `div` khi cần một vùng gom nhóm mà chưa có phần tử phù hợp hơn.

> [!WARNING] Mô tả ảnh
> `alt` không phải chỗ nhồi từ khóa. Với ảnh mang thông tin, viết mô tả ngắn gắn với mục đích của ảnh; với ảnh chỉ trang trí, có thể dùng `alt=""` để công nghệ hỗ trợ bỏ qua ảnh.

> [!NOTE] Giới hạn của HTML
> HTML xác định cấu trúc và nội dung, nhưng một phần tử HTML không tự tạo ra mọi hành vi ứng dụng. Ví dụ, nút có thể được hiển thị mà chưa có mã JavaScript hoặc xử lý phía máy chủ để thực hiện tác vụ.

HTML cũng là điểm bắt đầu cho các chủ đề tiếp theo: biểu mẫu, **Semantic HTML** (HTML ngữ nghĩa), **accessibility** (khả năng truy cập) và SEO trong HTML. HTML ngữ nghĩa là lựa chọn phần tử theo ý nghĩa, không chỉ theo hình thức. Khi nền tảng cấu trúc rõ, việc tạo kiểu bằng CSS và thêm tương tác bằng JavaScript sẽ dễ hiểu, dễ bảo trì hơn.

## 7. Ví dụ minh họa

Giả sử bạn tạo phần giới thiệu cho một trang bán sản phẩm. Mục tiêu là có tiêu đề, mô tả, ảnh và các bước đặt hàng. Ta xây dựng từ ngoài vào trong:

1. Dùng `<!DOCTYPE html>` để khai báo tài liệu HTML, rồi đặt nội dung trong `html`.
2. Trong `head`, thêm `title` để tab trình duyệt có tên dễ nhận biết.
3. Trong `body`, dùng `h1` cho tên trang, `p` cho lời giới thiệu và `img` để đưa ảnh sản phẩm vào.
4. Viết `alt` mô tả sản phẩm, để thông tin vẫn có ích khi ảnh không tải được hoặc người dùng không nhìn thấy ảnh.
5. Dùng `ol` cho các bước đặt hàng vì thứ tự quan trọng; mỗi bước nằm trong `li`.

```html
<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <title>Sản phẩm thủ công</title>
  </head>
  <body>
    <h1>Sản phẩm thủ công</h1>
    <p>Món quà được làm tỉ mỉ cho góc làm việc.</p>
    <img src="san-pham.jpg" alt="Đèn bàn thủ công đặt trên bàn gỗ">
    <h2>Cách đặt hàng</h2>
    <ol>
      <li>Chọn sản phẩm.</li>
      <li>Điền thông tin liên hệ.</li>
      <li>Gửi yêu cầu đặt hàng.</li>
    </ol>
  </body>
</html>
```

Cấu trúc trên đã phân biệt tiêu đề chính với mục con, đoạn mô tả với danh sách thao tác. Ảnh dùng `src` để chỉ tệp cần hiển thị. Biểu mẫu liên hệ chưa được viết ở đây; đó là chủ đề để thực hành ở bài kế tiếp.

## 8. Thực hành

Tạo tệp `gioi-thieu.html` cho một trang giới thiệu quán cà phê giả định. Viết khung tài liệu và nội dung theo yêu cầu:

- [ ] Có khai báo `<!DOCTYPE html>`, element gốc `html`, `head` và `body`.
- [ ] Đặt một `title` trong `head`.
- [ ] Trong `body`, tạo một `h1`, một đoạn `p` và một ảnh có `src`, `alt`.
- [ ] Tạo danh sách `ul` có ít nhất hai mục `li` để liệt kê đồ uống.
- [ ] Thêm một liên kết `a` với `href` trỏ tới một trang nội bộ giả định, chẳng hạn `thuc-don.html`.
- [ ] Kiểm tra mỗi element có cấu trúc mở và đóng phù hợp; riêng `img` không cần tag đóng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách viết có thể như sau:

```html
<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <title>Quán cà phê Mộc</title>
  </head>
  <body>
    <h1>Quán cà phê Mộc</h1>
    <p>Không gian nhỏ để nghỉ ngơi và đọc sách.</p>
    <img src="quan-ca-phe.jpg" alt="Bàn ghế trong quán cà phê">
    <h2>Một số đồ uống</h2>
    <ul>
      <li>Cà phê sữa</li>
      <li>Trà nóng</li>
    </ul>
    <a href="thuc-don.html">Xem thực đơn</a>
  </body>
</html>
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm tag với element** — tag là dấu như `<p>` hoặc `</p>`; element là cả cấu trúc gồm tag và nội dung.
- **Nhầm `head` với `body`** — `head` chứa thông tin tài liệu; `body` chứa nội dung chính hiển thị cho người dùng.
- **Nhầm `ul` với `ol`** — dùng `ul` cho các mục không cần thứ tự; dùng `ol` khi thứ tự là một phần của ý nghĩa.
- **Nhầm `div` và `span` với phần tử ngữ nghĩa** — đây là vùng gom nhóm chung cho khối và nội dòng; chúng không tự xác định nội dung là tiêu đề hay đoạn văn.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, mỗi câu trả lời bằng lời của bạn:

1. HTML là gì, và vì sao nó không được xem là ngôn ngữ lập trình thông thường?
2. Trình duyệt làm gì từ lúc đọc một tệp HTML đến khi người dùng nhìn thấy trang?
3. Tag, element và thuộc tính khác nhau như thế nào?
4. Khi nào bạn chọn `ul`, `ol`, `div` hoặc `span`?

## 11. Câu hỏi ôn tập

### Câu 1

HTML là viết tắt của cụm từ nào?

A. HyperText Markup Language  
B. High Transfer Machine Language  
C. Hyperlink and Text Management Language  
D. Home Tool Markup Layout  

**Đáp án:** A. **Giải thích:** HTML là viết tắt của HyperText Markup Language, nghĩa là ngôn ngữ đánh dấu siêu văn bản.

### Câu 2

Trong `<p>Xin chào</p>`, đâu là element hoàn chỉnh?

A. Chỉ phần chữ “Xin chào” vì tag chỉ là ký hiệu trang trí.  
B. Toàn bộ `<p>Xin chào</p>`, gồm tag mở, nội dung và tag đóng.  
C. Chỉ `</p>`, vì tag đóng xác định nơi element kết thúc.  
D. Chỉ `<p>`, vì tag mở đã chứa đủ cấu trúc của đoạn văn.  

**Đáp án:** B. **Giải thích:** Element là toàn bộ cấu trúc phần tử; `<p>` và `</p>` riêng lẻ là các tag.

### Câu 3

Phần nào của tài liệu HTML thường chứa tiêu đề trang, metadata và liên kết CSS?

A. `<body>`, vì mọi thông tin của trang đều hiển thị trong vùng này.  
B. `<title>`, vì đây là nơi đặt toàn bộ cấu hình tài liệu.  
C. `<head>`, vì đây là vùng chứa thông tin mô tả tài liệu.  
D. `<html>`, vì phần tử gốc thay thế cho mọi phần tử con.  

**Đáp án:** C. **Giải thích:** `head` chứa thông tin mô tả tài liệu; nội dung chính nhìn thấy được đặt trong `body`.

### Câu 4

Giả sử một hướng dẫn yêu cầu người đọc thực hiện ba bước theo đúng trình tự. Cách đánh dấu nào phù hợp nhất?

A. Dùng `ul` với `li`, vì mọi danh sách đều không có thứ tự.  
B. Dùng `p` cho từng bước, vì đoạn văn luôn biểu thị trình tự.  
C. Dùng `span` cho từng bước, vì nội dung ngắn cần nằm trong dòng.  
D. Dùng `ol` với `li`, vì thứ tự các bước có ý nghĩa.  

**Đáp án:** D. **Giải thích:** `ol` biểu thị danh sách có thứ tự, còn `li` là từng mục trong danh sách.

### Câu 5

Chọn tất cả phát biểu đúng về thuộc tính HTML. (chọn nhiều)

A. `href` có thể xác định đích đến của liên kết `a`.  
B. `alt` chỉ định tên tab trình duyệt cho một ảnh.  
C. `src` có thể chỉ đường dẫn tới tệp ảnh mà `img` cần hiển thị.  
D. `id` và `class` có thể cung cấp định danh hoặc nhóm cho phần tử.  

**Đáp án:** A, C, D. **Giải thích:** `href` chỉ đích liên kết, `src` chỉ nguồn ảnh, còn `id` và `class` định danh hoặc phân nhóm phần tử. `alt` là văn bản thay thế cho ảnh, không đặt tên tab.

### Câu 6

Đúng hay sai: HTML chủ yếu đánh dấu cấu trúc và nội dung, còn CSS thường phụ trách cách trình bày giao diện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** HTML mô tả cấu trúc và nội dung; CSS thường kiểm soát màu sắc, bố cục và cách trình bày.

### Câu 7

Vì sao một ảnh nội dung nên có thuộc tính `alt` phù hợp?

**Đáp án:** `alt` cung cấp văn bản thay thế khi ảnh không tải được và giúp người dùng công nghệ hỗ trợ hiểu thông tin của ảnh. Mô tả nên phù hợp với vai trò của ảnh trong ngữ cảnh.

## 12. Tóm tắt kiến thức

- HTML là ngôn ngữ đánh dấu siêu văn bản, dùng để mô tả cấu trúc và nội dung trang web.
- Trình duyệt đọc, phân tích HTML, xây dựng mô hình trang và hiển thị giao diện.
- Tag là dấu đánh dấu; element là phần tử hoàn chỉnh; thuộc tính bổ sung thông tin cho element.
- Tài liệu cơ bản có khai báo doctype, element `html`, vùng `head` và `body`.
- Tiêu đề, đoạn văn, liên kết, ảnh, danh sách, nút, `div` và `span` có vai trò khác nhau; hãy chọn theo mục đích nội dung.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- HTML Living Standard
- Semantic HTML, Web Accessibility, Search Engine Optimization

## 14. Bài học tiếp theo

Tiếp tục với [HTML: biểu mẫu, liên kết, ngữ nghĩa và thực hành](./02-html-bieu-mau-lien-ket-ngu-nghia-va-thuc-hanh.md) để vận dụng HTML vào các luồng người dùng và tổ chức nội dung có ý nghĩa.
