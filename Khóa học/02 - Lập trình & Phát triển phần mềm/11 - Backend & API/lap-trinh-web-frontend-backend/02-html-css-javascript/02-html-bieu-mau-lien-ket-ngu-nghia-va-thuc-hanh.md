---
id: "webdev--06"
title: "HTML: biểu mẫu, liên kết, ngữ nghĩa và thực hành"
description: "Tạo biểu mẫu có nhãn, liên kết và cấu trúc HTML ngữ nghĩa để tổ chức nội dung dễ hiểu, dễ sử dụng và thuận tiện kết nối backend."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "html", "forms", "accessibility"]
objectives:
  - "Giải thích vai trò của liên kết, biểu mẫu và các thuộc tính HTML phổ biến."
  - "So sánh phần tử ngữ nghĩa với cách dùng div chung chung và nêu lợi ích về khả năng truy cập, SEO."
  - "Vận dụng cấu trúc HTML để tạo trang nội dung và biểu mẫu có nhãn phù hợp."
  - "Nhận biết giới hạn của HTML và giải thích mối liên hệ giữa biểu mẫu frontend với backend."
prerequisites:
  - "HTML: cấu trúc tài liệu, phần tử và nội dung"
assessment: true
---

# HTML: biểu mẫu, liên kết, ngữ nghĩa và thực hành
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn tổ chức trang bằng phần tử có ý nghĩa, tạo liên kết và thu nhận dữ liệu qua biểu mẫu. HTML rõ ràng giúp người dùng, trình duyệt, công cụ tìm kiếm và công nghệ hỗ trợ hiểu nội dung tốt hơn.

## 1. Tổng quan
Ở bài [HTML: cấu trúc tài liệu, phần tử và nội dung](./01-html-cau-truc-tai-lieu-phan-tu-va-noi-dung.md), bạn đã làm quen với cấu trúc tài liệu, thẻ, phần tử và thuộc tính. Bài này chuyển từ các phần tử riêng lẻ sang cách kết nối và tổ chức nội dung thành một trang có thể sử dụng. Bạn sẽ học cách tạo liên kết, biểu mẫu, và chọn phần tử mô tả đúng vai trò. Đây là nền tảng hữu ích cho frontend lẫn backend, vì dữ liệu người dùng thường bắt đầu từ biểu mẫu HTML.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của liên kết, biểu mẫu và các thuộc tính HTML phổ biến.
- [ ] So sánh phần tử ngữ nghĩa với cách dùng div chung chung và nêu lợi ích về khả năng truy cập, SEO.
- [ ] Vận dụng cấu trúc HTML để tạo trang nội dung và biểu mẫu có nhãn phù hợp.
- [ ] Nhận biết giới hạn của HTML và giải thích mối liên hệ giữa biểu mẫu frontend với backend.

## 3. Kiến thức cần chuẩn bị
Đọc lại [HTML: cấu trúc tài liệu, phần tử và nội dung](./01-html-cau-truc-tai-lieu-phan-tu-va-noi-dung.md) nếu cần. Hãy nhớ rằng **element** (phần tử) gồm thẻ mở, nội dung nếu có và thẻ đóng; **attribute** (thuộc tính) bổ sung thông tin hoặc cấu hình cho phần tử. Ví dụ, `href` cho biết đích của liên kết, còn `type` mô tả loại trường nhập.

## 4. Thử đoán trước
1. Vì sao một ô nhập email nên có nhãn nhìn thấy được, dù đã có chữ gợi ý bên trong?
2. Nếu mọi vùng trang đều là `div`, người đọc mã sẽ phải làm gì để hiểu đâu là menu?
3. Khi người dùng bấm nút gửi biểu mẫu, thành phần nào thường tiếp nhận dữ liệu tiếp theo?

## 5. Kiến thức cốt lõi

### 5.1. Thuộc tính làm rõ cách phần tử hoạt động
Một số **attribute** phổ biến: `href` chỉ đích liên kết; `src` chỉ nguồn ảnh hoặc tài nguyên; `alt` cung cấp mô tả thay thế cho ảnh; `id` nhận diện một phần tử; `class` nhóm phần tử để áp dụng kiểu hoặc xử lý chung; `title` có thể bổ sung thông tin; `type` chọn loại trường hoặc nút; `placeholder` gợi ý nội dung; `value` biểu diễn giá trị hiện tại hoặc giá trị gửi đi. Ý nghĩa cụ thể tùy phần tử. Chẳng hạn `type="email"` có thể giúp trình duyệt nhận biết dữ liệu dạng email, còn `type="password"` che ký tự khi nhập.

### 5.2. Liên kết đưa người dùng tới đích
Phần tử `<a>` tạo **hyperlink** (siêu liên kết). Đích thường được khai báo bằng `href`. Ví dụ: `<a href="./gioi-thieu.html">Giới thiệu</a>`. Văn bản giữa hai thẻ nên cho biết người dùng sẽ tới đâu. Dấu `#` thường dùng làm đích tạm hoặc liên kết tới vị trí trong trang; không nên để liên kết thật có đích `#` nếu chưa xác định hành vi mong muốn.

### 5.3. Ngữ nghĩa chia trang thành các vùng có vai trò
**Semantic HTML** (HTML ngữ nghĩa) dùng phần tử có tên thể hiện vai trò nội dung. `header` thường là phần đầu trang hoặc phần đầu của một vùng; `nav` chứa nhóm liên kết điều hướng; `main` là nội dung chính của trang; `section` gom nội dung theo chủ đề; `article` là nội dung có thể đứng tương đối độc lập; `footer` là phần chân. Các vùng này giúp mã dễ đọc, dễ bảo trì và giúp trình duyệt, công cụ tìm kiếm cùng công nghệ hỗ trợ hiểu cấu trúc.

```mermaid
flowchart TD
  A["Trang web"] --> B["header"]
  A --> C["nav"]
  A --> D["main"]
  D --> E["section hoặc article"]
  A --> F["footer"]
```

| Cách viết | Điều người đọc mã suy ra | Khi phù hợp |
|---|---|---|
| `<div>` | Một vùng chung, chưa nói rõ vai trò | Bao bọc để tạo nhóm khi không có phần tử ngữ nghĩa phù hợp |
| `<nav>` | Vùng điều hướng | Nhóm liên kết điều hướng chính |
| `<main>` | Nội dung chính của trang | Vùng nội dung trung tâm |
| `<article>` | Nội dung độc lập tương đối | Bài viết, tin hoặc nội dung có thể tách riêng |

### 5.4. Biểu mẫu thu nhận dữ liệu
**Form** (biểu mẫu) cho phép người dùng nhập dữ liệu để đăng nhập, đăng ký, tìm kiếm, bình luận, thanh toán hoặc liên hệ. Các phần tử thường gặp gồm `input`, `label`, `textarea`, `select` và `button`. Một biểu mẫu có thể dùng `type` để chọn kiểu dữ liệu đầu vào. Nút `type="submit"` gửi biểu mẫu; `type="button"` là nút thông thường, không tự gửi biểu mẫu.

```html
<form action="/dang-nhap" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>

  <label for="mat-khau">Mật khẩu</label>
  <input id="mat-khau" name="password" type="password" required>

  <button type="submit">Đăng nhập</button>
</form>
```

`label` gắn với ô nhập qua cặp `for` và `id`. `name` đặt tên dữ liệu để gửi. `action` là đích xử lý và `method` là phương thức gửi; đây là cấu hình biểu mẫu, không phải bằng chứng rằng máy chủ đã tồn tại.

### 5.5. Accessibility và SEO dựa vào cấu trúc rõ
**Accessibility** (khả năng tiếp cận) là khả năng sử dụng website của nhiều nhóm người, bao gồm người có hạn chế về thị giác, vận động hoặc cách tương tác. Dùng nhãn cho ô nhập, nút đúng phần tử `button`, `alt` phù hợp cho ảnh, thứ bậc tiêu đề hợp lý và phần tử ngữ nghĩa giúp công nghệ hỗ trợ diễn giải trang tốt hơn.

**SEO** (tối ưu hóa cho công cụ tìm kiếm) là làm cho nội dung và cấu trúc dễ được công cụ tìm kiếm hiểu. `title`, heading, ngữ nghĩa, mô tả ảnh, nội dung rõ và cấu trúc tài liệu hợp lý đều có thể góp phần. HTML không đảm bảo thứ hạng tìm kiếm; nó cung cấp cấu trúc dễ diễn giải hơn.

### 5.6. HTML là nền móng chứ không phải toàn bộ ứng dụng
HTML là ngôn ngữ đánh dấu chuẩn để tổ chức văn bản, hình ảnh, liên kết, danh sách, bảng, biểu mẫu và nội dung đa phương tiện. Trình duyệt đọc và diễn giải HTML để dựng giao diện. HTML không thay thế ngôn ngữ lập trình dùng xử lý logic như JavaScript, Python hay Java. Một website hiện đại thường cần CSS cho trình bày và JavaScript cho tương tác, logic động; HTML vẫn là nền móng frontend.

## 6. Giải thích chi tiết
Biểu mẫu là điểm nối dễ thấy giữa frontend và backend: người dùng nhập dữ liệu ở trình duyệt, rồi dữ liệu thường được gửi tới máy chủ để xử lý. Phản hồi từ backend có thể được frontend hiển thị lại. Với ứng dụng backend-rendered, máy chủ còn có thể tạo HTML trực tiếp. Bởi vậy người làm backend nên hiểu HTML để xử lý form, đọc request/response khi gỡ lỗi, phối hợp với frontend, và làm các trang đăng nhập, quản trị, mẫu email hay giao diện được máy chủ dựng.

Trạng thái nhập và loại dữ liệu có liên quan nhưng không giống nhau. `type="email"` giúp trình duyệt biết trường được dự định nhập email; `required` biểu thị trường bắt buộc và cho phép kiểm tra cơ bản ở trình duyệt. Trạng thái của phần tử có thể là rỗng, đang được chọn, bị vô hiệu hóa hoặc có giá trị. Những kiểm tra phía trình duyệt nâng cao trải nghiệm, nhưng backend vẫn phải kiểm tra dữ liệu vì người dùng có thể gửi yêu cầu ngoài giao diện.

`placeholder` là gợi ý ngắn bên trong trường và thường biến mất khi người dùng nhập. Nó không thay thế `label`: nhãn vẫn cần để nêu tên trường rõ ràng, kể cả khi trường đã có dữ liệu. `value` là giá trị hiện tại; không dùng nó thay cho tên trường. `id` cần duy nhất trong tài liệu, còn `class` có thể dùng chung cho nhiều phần tử.

> [!TIP] Nhãn dễ dùng
> Dùng `label for="email"` cùng `input id="email"`. Người dùng có thể bấm nhãn để đưa tiêu điểm vào trường, và công nghệ hỗ trợ có thêm tên để đọc.

> [!WARNING] Kiểm tra dữ liệu
> `required` và kiểu `email` hỗ trợ kiểm tra ở trình duyệt, nhưng không bảo đảm dữ liệu hợp lệ hoặc an toàn ở máy chủ. Backend cần tự xác thực dữ liệu nhận được.

Phần tử ngữ nghĩa không phải phép màu SEO. Nó giúp cấu trúc dễ hiểu hơn và có thể hỗ trợ công cụ tìm kiếm, công nghệ hỗ trợ; chất lượng nội dung và nhiều yếu tố khác vẫn ảnh hưởng kết quả. Cũng không cần biến mọi `div` thành phần tử ngữ nghĩa: dùng `div` khi cần vùng bao chung mà không có vai trò HTML phù hợp.

> [!NOTE] Chọn phần tử
> Dùng `a` để điều hướng tới tài nguyên hoặc vị trí. Dùng `button` để thực hiện hành động. Một liên kết được tạo kiểu giống nút vẫn mang hành vi điều hướng, không tự trở thành nút gửi form.

## 7. Ví dụ minh họa
Giả sử bạn xây trang bài học “Học HTML cơ bản” có menu, nội dung và form đăng ký nhận thông tin. Ta tổ chức trang theo từng bước.

1. Dùng `header` cho tên trang, `nav` cho các liên kết và `main` cho nội dung chính. Lý do: vai trò từng vùng đọc được ngay trong mã.
2. Đặt các chủ đề trong `section`, mỗi chủ đề có heading. Thêm `article` nếu một bài viết có thể được chia sẻ hoặc hiểu độc lập.
3. Dùng `a` với `href` thật cho các đích. Văn bản liên kết như “Xem khóa học” mô tả đích tốt hơn “Bấm vào đây”.
4. Trong form, ghép nhãn “Email” với `id`, đặt `name="email"`, `type="email"` và dùng nút gửi. Trình duyệt biết trường cần nhận email; backend có tên trường để xử lý.
5. Nếu có ảnh minh họa, đặt `src` đúng tài nguyên và `alt` mô tả ý nghĩa ảnh. Nếu ảnh chỉ trang trí, có thể dùng `alt=""` để công nghệ hỗ trợ bỏ qua.

```html
<header>
  <h1>Học HTML cơ bản</h1>
</header>
<nav aria-label="Điều hướng chính">
  <a href="./khoa-hoc.html">Khóa học</a>
</nav>
<main>
  <section>
    <h2>HTML là gì?</h2>
    <p>HTML tổ chức cấu trúc và nội dung trang web.</p>
  </section>
  <section>
    <h2>Nhận thông tin bài học</h2>
    <form action="/dang-ky" method="post">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required>
      <button type="submit">Đăng ký</button>
    </form>
  </section>
</main>
<footer><p>Kết thúc bài học</p></footer>
```

## 8. Thực hành
Tạo một trang giới thiệu bài học HTML có tiêu đề trang, menu, nội dung chính, một ảnh và form nhận email. Chưa cần viết CSS hay backend.

- [ ] Dùng `header`, `nav`, `main`, ít nhất một `section` và `footer`.
- [ ] Tạo liên kết có `href` dẫn tới một tệp hoặc vị trí có ý nghĩa.
- [ ] Tạo trường email có `label`, `id`, `name`, `type="email"` và `required`.
- [ ] Dùng nút `type="submit"`; thêm `alt` phù hợp cho ảnh.
- [ ] Kiểm tra rằng mỗi `id` chỉ xuất hiện một lần và heading mô tả đúng nội dung.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```html
<header><h1>Bài học HTML</h1></header>
<nav aria-label="Điều hướng chính"><a href="./index.html">Trang chủ</a></nav>
<main>
  <section>
    <h2>Giới thiệu</h2>
    <p>HTML tổ chức nội dung cho trang web.</p>
    <img src="html.png" alt="Logo HTML">
  </section>
  <section>
    <h2>Nhận bài mới</h2>
    <form action="/dang-ky" method="post">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required>
      <button type="submit">Đăng ký</button>
    </form>
  </section>
</main>
<footer><p>Thông tin khóa học</p></footer>
```

`action` chỉ là đích mẫu; nếu chưa có backend, form chưa thể hoàn tất đăng ký. Tên tệp ảnh cũng cần khớp với tài nguyên thực tế.
</details>

## 9. Những lỗi thường gặp
- **Nhầm `placeholder` với `label`** — placeholder là gợi ý có thể biến mất; label là tên trường cần được gắn rõ ràng.
- **Nhầm `a` với `button`** — `a` điều hướng tới đích; `button` thực hiện hành động, chẳng hạn gửi biểu mẫu.
- **Nhầm `div` với phần tử ngữ nghĩa** — `div` không nêu vai trò; `nav`, `main` hay `footer` mô tả vùng cụ thể.
- **Nhầm kiểm tra trình duyệt với xác thực backend** — kiểm tra HTML hỗ trợ trải nghiệm; máy chủ vẫn phải xác minh dữ liệu nhận được.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích `href`, `src` và `alt` dùng cho việc gì.
2. Vì sao `nav` và `main` hữu ích hơn hai `div` không có thêm ngữ cảnh?
3. Hãy mô tả đường đi thường gặp của dữ liệu từ form tới backend.
4. HTML đảm nhiệm phần nào, và khi nào cần CSS hoặc JavaScript?

## 11. Câu hỏi ôn tập

### Câu 1
Thuộc tính nào chỉ đích của một liên kết `<a>`?

A. `href`  
B. `src`  
C. `alt`  
D. `value`  

**Đáp án:** A. **Giải thích:** `href` chỉ đích liên kết; `src` chỉ nguồn tài nguyên, `alt` mô tả thay thế và `value` là giá trị.

### Câu 2
Phần tử nào phù hợp nhất để đánh dấu vùng điều hướng chính?

A. `<footer>`  
B. `<nav>`  
C. `<article>`  
D. `<textarea>`  

**Đáp án:** B. **Giải thích:** `nav` biểu thị vùng liên kết điều hướng; các phần tử còn lại lần lượt là chân trang, nội dung độc lập và trường nhập nhiều dòng.

### Câu 3
Giả sử trang có trường email và nút gửi form. Cách nào gắn nhãn với trường và đặt nút gửi đúng mục đích?

A. `placeholder="Email"` và `<a href="/gui">Gửi</a>`  
B. `<label>Email</label>` và `<button type="button">Gửi</button>`  
C. `<label for="email">Email</label>`, `id="email"` và `<button type="submit">Gửi</button>`  
D. `title="Email"` và `<input type="submit">` không có tên  

**Đáp án:** C. **Giải thích:** `for` khớp `id` để gắn nhãn, còn `type="submit"` gửi form. Placeholder, title hoặc liên kết không thay thế đầy đủ hai vai trò này.

### Câu 4
Thuộc tính `alt` có ích gì cho ảnh?

A. Đặt đường dẫn tải ảnh  
B. Chọn kích thước hiển thị ảnh  
C. Gán tên dữ liệu gửi từ form  
D. Cung cấp mô tả thay thế khi ảnh không thể hiện hoặc cần được đọc  

**Đáp án:** D. **Giải thích:** `alt` truyền đạt nội dung hoặc chức năng ảnh bằng văn bản; `src` mới chỉ nguồn ảnh.

### Câu 5
Chọn các nhận định đúng về biểu mẫu HTML (chọn nhiều).

A. `label` có thể gắn với trường qua cặp `for` và `id`.  
B. `name` giúp đặt tên dữ liệu của trường khi gửi.  
C. `required` loại bỏ nhu cầu xác thực dữ liệu ở backend.  
D. `textarea` có thể dùng để nhập nội dung nhiều dòng.  

**Đáp án:** A, B, D. **Giải thích:** Nhãn gắn qua `for`/`id`, `name` đặt tên trường và `textarea` hỗ trợ nội dung nhiều dòng. Backend vẫn phải xác thực dữ liệu.

### Câu 6
Đúng hay sai: HTML tự xử lý logic động của ứng dụng giống như JavaScript.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** HTML đánh dấu cấu trúc nội dung. JavaScript thường xử lý logic và tương tác động; CSS trình bày giao diện.

### Câu 7
Vì sao người làm backend nên hiểu HTML cơ bản?

**Đáp án:** Biểu mẫu HTML có thể gửi dữ liệu tới máy chủ, còn giao diện có thể hiển thị dữ liệu backend trả về. Hiểu HTML cũng giúp gỡ lỗi request/response và phối hợp với frontend.

## 12. Tóm tắt kiến thức
- HTML dùng phần tử và thuộc tính để tổ chức nội dung; trình duyệt diễn giải cấu trúc đó thành giao diện.
- `href` chỉ đích liên kết; `src`, `alt`, `id`, `class`, `title`, `type`, `placeholder` và `value` phục vụ các vai trò khác nhau.
- Phần tử ngữ nghĩa như `header`, `nav`, `main`, `section`, `article` và `footer` làm rõ cấu trúc trang.
- Form thu nhận dữ liệu với `input`, `label`, `textarea`, `select` và `button`; backend thường tiếp nhận và xử lý dữ liệu được gửi.
- HTML tốt hỗ trợ khả năng tiếp cận, khả năng hiểu của công cụ tìm kiếm và bảo trì; HTML không thay thế CSS hay JavaScript.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tên tài liệu hoặc khái niệm nên đọc thêm: HTML Living Standard; WAI-ARIA và HTML Accessibility; HTML forms.

## 14. Bài học tiếp theo
Tiếp tục với [CSS: bộ chọn, màu sắc, chữ và hộp phần tử](./03-css-bo-chon-mau-sac-chu-va-hop-phan-tu.md) để học cách trình bày cấu trúc HTML bằng kiểu dáng.
