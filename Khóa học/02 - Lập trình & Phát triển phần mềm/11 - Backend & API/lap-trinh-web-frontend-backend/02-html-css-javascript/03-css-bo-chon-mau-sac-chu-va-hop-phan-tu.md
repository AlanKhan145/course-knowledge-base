---
id: "webdev--07"
title: "CSS: bộ chọn, màu sắc, chữ và hộp phần tử"
description: "Nhận diện bộ chọn, viết quy tắc CSS và vận dụng màu sắc, kiểu chữ, margin cùng padding để tạo giao diện rõ ràng, dễ bảo trì."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "css", "selectors", "typography"]
objectives:
  - "Giải thích vai trò của CSS và lợi ích khi tách nội dung khỏi phần trình bày."
  - "Nhận diện selector, property, value và rule trong một đoạn CSS."
  - "So sánh inline, internal và external CSS theo khả năng bảo trì và tái sử dụng."
  - "Vận dụng bộ chọn, màu sắc, kiểu chữ, margin và padding để định dạng một thành phần web."
prerequisites:
  - "HTML: biểu mẫu, liên kết, ngữ nghĩa và thực hành"
assessment: true
---

# CSS: bộ chọn, màu sắc, chữ và hộp phần tử
> [!SUMMARY] Tóm tắt nhanh
> CSS mô tả cách nội dung HTML được hiển thị, từ màu chữ đến khoảng cách quanh phần tử. Nắm được bộ chọn và mô hình hộp giúp bạn tạo giao diện nhất quán, dễ chỉnh sửa.

## 1. Tổng quan
HTML cho trình duyệt biết nội dung nào là tiêu đề, đoạn văn, nút hay biểu mẫu; CSS quyết định những nội dung đó trông ra sao. Bài này nằm sau phần cấu trúc và ngữ nghĩa HTML, tập trung vào quy tắc CSS cơ bản, màu sắc, chữ và khoảng cách quanh phần tử. Đây là nền tảng trước khi học bố cục nhiều cột, định vị và responsive trong bài tiếp theo. JavaScript sẽ bổ sung hành vi tương tác ở các bài sau.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của CSS và lợi ích khi tách nội dung khỏi phần trình bày.
- [ ] Nhận diện selector, property, value và rule trong một đoạn CSS.
- [ ] So sánh inline, internal và external CSS theo khả năng bảo trì và tái sử dụng.
- [ ] Vận dụng bộ chọn, màu sắc, kiểu chữ, margin và padding để định dạng một thành phần web.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [HTML: biểu mẫu, liên kết, ngữ nghĩa và thực hành](./02-html-bieu-mau-lien-ket-ngu-nghia-va-thuc-hanh.md). Hãy nhớ rằng HTML dùng phần tử và thuộc tính để mô tả nội dung, còn trình duyệt đọc cấu trúc đó để hiển thị trang. Một phần tử HTML có thể được CSS nhắm tới để nhận kiểu trình bày.

## 4. Thử đoán trước
1. Nếu muốn đổi màu tất cả nút đăng ký trên nhiều trang, bạn sẽ sửa từng nút hay một quy tắc dùng chung?
2. Trong `p { color: green; }`, phần nào cho biết phần tử được chọn?
3. `margin` và `padding` khác nhau ở vị trí nào quanh một phần tử?

## 5. Kiến thức cốt lõi

### 5.1. CSS làm gì?
**CSS** là viết tắt của **Cascading Style Sheets** (ngôn ngữ định kiểu theo tầng). CSS mô tả cách tài liệu được trình bày. Ngoài HTML, CSS cũng có thể áp dụng cho XML và các dạng liên quan như SVG, MathML, XHTML. Trong web thông thường, ta gặp CSS chủ yếu đi cùng HTML.

Có thể hình dung HTML là bộ khung và các phòng của ngôi nhà; CSS quyết định màu sơn, cách sắp xếp và trang trí nội thất. JavaScript thêm hành vi như mở menu khi bấm nút. Không có CSS, trang vẫn có nội dung đọc được, nhưng thường dựa vào kiểu mặc định, ít phân cấp thị giác và khó tạo bố cục rõ ràng.

CSS có thể điều khiển bố cục, màu sắc, font chữ, khoảng cách, vị trí hiển thị, kích thước chữ, căn lề, nút bấm, hiệu ứng khi rê chuột và cách giao diện thích ứng với kích thước màn hình. Bố cục nhiều cột, định vị và media query sẽ được học sâu hơn ở bài kế tiếp.

### 5.2. Tách nội dung và trình bày
Nội dung là tiêu đề bài viết, đoạn văn, danh sách sản phẩm, hình ảnh hoặc form đăng nhập mà HTML mô tả. Phần trình bày gồm màu sắc, cỡ chữ, căn trái hay giữa, đường viền và khoảng cách. Đặt nội dung trong HTML và quy tắc trình bày trong CSS làm cho mỗi phần có trách nhiệm rõ ràng.

```html
<h1>Khóa học CSS</h1>
<p>CSS giúp định dạng trang web.</p>
```

```css
h1 {
  color: blue;
  font-size: 36px;
}

p {
  color: #333;
  line-height: 1.6;
}
```

HTML không phải khai báo màu hay cỡ chữ trong ví dụ này; CSS đảm nhiệm việc đó. Khi nội dung thay đổi, ta vẫn có thể giữ cách trình bày. Khi phong cách đổi, ta chỉnh CSS mà không phải viết lại nội dung.

### 5.3. Đọc một quy tắc CSS
Một **selector** (bộ chọn) chỉ ra phần tử nào nhận kiểu. **Property** (thuộc tính) là điều muốn thay đổi; **value** (giá trị) là thiết lập cho thuộc tính. Một **rule** (quy tắc) gồm bộ chọn và các khai báo thuộc tính nằm trong ngoặc nhọn.

```css
h1 {
  color: red;
  font-size: 32px;
}
```

Ở đây `h1` là bộ chọn; `color` và `font-size` là thuộc tính; `red` và `32px` là giá trị. Toàn bộ khối là quy tắc. Quy tắc áp dụng cho các phần tử `h1` khớp bộ chọn.

| Thành phần | Câu hỏi nó trả lời | Ví dụ |
|---|---|---|
| Selector | Chọn phần tử nào? | `h1` |
| Property | Muốn đổi điều gì? | `color` |
| Value | Đặt thành gì? | `red` |
| Rule | Toàn bộ khai báo áp dụng ra sao? | `h1 { color: red; }` |

### 5.4. Bộ chọn nhắm đúng phần tử
Bộ chọn tên thẻ như `p` áp dụng cho mọi đoạn văn phù hợp. Để nhắm một nhóm cụ thể, HTML có thể dùng thuộc tính `class`; CSS dùng dấu chấm trước tên lớp, ví dụ `.notice`. Lớp có thể dùng lại trên nhiều phần tử. Bộ chọn `#id` nhắm tới phần tử có id tương ứng và thường dành cho một định danh duy nhất trong trang.

```css
p {
  color: #333;
}

.notice {
  background-color: #f5f5f5;
}

#signup {
  font-weight: bold;
}
```

`p` là bộ chọn phần tử, `.notice` là bộ chọn lớp, còn `#signup` là bộ chọn id. Trong HTML, `class="notice"` không có dấu chấm và `id="signup"` không có dấu thăng. Dùng tên lớp theo ý nghĩa, chẳng hạn `notice`, thay vì tên gắn với màu hiện tại; như vậy đổi màu không buộc đổi tên lớp.

### 5.5. Màu sắc và chữ
`color` đặt màu chữ, còn `background-color` đặt màu nền. Màu có thể ghi bằng tên như `green`, hoặc mã hex như `#f5f5f5`. Màu nền và màu chữ nên đủ tương phản để nội dung dễ đọc.

`font-family` chọn họ chữ. Nên ghi một họ dự phòng chung sau họ ưu tiên, ví dụ `Arial, sans-serif`, vì máy người xem có thể không có font đầu tiên. `font-size` đặt cỡ chữ, `font-weight` độ đậm, và `text-align` cách căn nội dung chữ.

```css
body {
  background-color: #f5f5f5;
  font-family: Arial, sans-serif;
}

h1 {
  color: green;
  font-size: 40px;
  font-weight: bold;
  text-align: center;
}
```

`px` là đơn vị pixel CSS. Các con số 36px, 32px và 40px ở ví dụ là giá trị minh họa, không phải kích thước bắt buộc. `line-height` điều chỉnh khoảng cách dòng, ví dụ `1.6` là hệ số so với cỡ chữ hiện hành.

### 5.6. Hộp phần tử: margin và padding
Trình duyệt bố trí phần tử như những hộp. Phần nội dung nằm bên trong; **padding** (khoảng đệm) là khoảng trống từ nội dung tới viền; **margin** (lề ngoài) là khoảng trống bên ngoài viền, tách hộp khỏi phần tử xung quanh.

```css
button {
  padding: 10px 16px;
  margin: 20px;
}
```

Với hai giá trị padding, giá trị đầu áp dụng cho trên và dưới, giá trị thứ hai cho trái và phải. Vì vậy nút có khoảng đệm dọc 10px và ngang 16px. Margin 20px ở dạng một giá trị áp dụng cả bốn phía. Đây là tính tay theo cú pháp CSS, không phải số đo kết quả của trình duyệt.

### 5.7. Ba cách đưa CSS vào trang
CSS có thể được viết ngay trong HTML hoặc ở tệp riêng. **Inline CSS** đặt khai báo trong thuộc tính `style` của phần tử. **Internal CSS** nằm trong thẻ `<style>` ở `<head>`. **External CSS** để quy tắc trong tệp riêng, rồi liên kết bằng `<link rel="stylesheet" href="style.css">` trong `<head>`.

| Cách | Điểm thuận tiện | Giới hạn thường gặp |
|---|---|---|
| Inline | Thử nhanh trên một phần tử | Khó bảo trì, trộn trình bày vào HTML |
| Internal | Gọn khi thử trong một tệp nhỏ | Khó quản lý khi trang lớn, ít tái sử dụng giữa trang |
| External | Dễ bảo trì và dùng chung nhiều trang | Cần liên kết đúng tệp CSS |

Trong dự án thực tế, tệp CSS ngoài thường phù hợp hơn vì nhiều trang có thể dùng chung quy tắc. Cách này giúp sửa một quy tắc cho các thành phần cùng loại thay vì chỉnh từng nút riêng lẻ.

## 6. Giải thích chi tiết
CSS giúp giao diện nhất quán: nếu tiêu đề cùng màu, nút cùng kiểu và khoảng cách có quy ước, người dùng dễ nhận ra các thành phần có vai trò giống nhau. Không có CSS, trình duyệt vẫn trình bày HTML bằng kiểu mặc định; điều đó đủ để đọc nội dung nhưng thường không đáp ứng mục tiêu giao diện cụ thể.

Từ “cascading” gợi ý rằng khi nhiều quy tắc cùng tác động, trình duyệt phải phân định kiểu nào được áp dụng. Bộ chọn cụ thể hơn và thứ tự quy tắc có thể ảnh hưởng kết quả; inline cũng có ưu tiên khác với quy tắc thông thường. Ở giai đoạn này, hãy tránh đặt nhiều khai báo xung đột và ưu tiên lớp có tên rõ ràng. Việc phân tích độ ưu tiên đầy đủ sẽ học cùng hệ thống CSS nâng cao.

> [!TIP] Mẹo
> Khi một thành phần trông sai, lần lượt kiểm tra: bộ chọn có khớp HTML không, tên thuộc tính có đúng không, rồi giá trị có hợp lệ không. Cách này khoanh vùng lỗi nhanh hơn việc đổi nhiều dòng cùng lúc.

> [!WARNING] Cảnh báo
> Không nên lạm dụng inline CSS cho giao diện nhiều trang. Khi cùng kiểu dáng bị chép ở nhiều nơi, mỗi lần đổi màu hoặc khoảng cách đều dễ bỏ sót một thành phần.

> [!NOTE] Ghi chú
> `margin` và `padding` đều tạo khoảng trống nhưng ở hai phía khác nhau của viền. Khi cần nút lớn hơn mà không đẩy các phần tử xung quanh ra xa, thường tăng padding; khi cần tách nút khỏi nội dung kế bên, điều chỉnh margin.

## 7. Ví dụ minh họa
Giả sử một trang đăng ký khóa học có tiêu đề, lời giới thiệu và nút gửi. Ta muốn chữ dễ đọc, nút có khoảng đệm thoáng và các quy tắc dùng được lại.

Bước 1: viết nội dung có cấu trúc bằng HTML và gắn lớp cho nút cần định dạng.

```html
<h1>Đăng ký khóa học</h1>
<p>Điền thông tin để nhận tư vấn.</p>
<button class="primary-button">Gửi đăng ký</button>
```

Bước 2: tạo tệp CSS ngoài, chẳng hạn `style.css`, rồi liên kết từ `<head>` bằng `<link rel="stylesheet" href="style.css">`. Tệp riêng giúp HTML tập trung vào nội dung.

Bước 3: viết quy tắc. Bộ chọn `body` đặt font và nền chung; `h1` định dạng tiêu đề; `.primary-button` chọn nút theo lớp.

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

h1 {
  color: #2457a6;
  text-align: center;
}

.primary-button {
  color: white;
  background-color: #2457a6;
  padding: 10px 16px;
  margin: 20px;
}
```

Bước 4: kiểm tra từng quyết định. `color` làm chữ nút trắng, `background-color` tạo nền xanh, padding tăng vùng đệm bên trong, còn margin tạo khoảng cách ngoài nút. Nếu muốn áp dụng cùng kiểu cho nút khác, gắn cùng lớp thay vì chép nguyên quy tắc.

## 8. Thực hành
Tạo một trang giới thiệu lớp học có tiêu đề, đoạn mô tả và nút “Tìm hiểu”. Đặt HTML trong thân trang và dùng một tệp CSS ngoài. Tiêu đề căn giữa; đoạn văn dùng màu chữ dễ đọc; nút có màu nền, màu chữ, padding và margin. Tên lớp của nút phải mô tả vai trò, không phụ thuộc vào màu.

- [ ] Viết HTML cho tiêu đề, đoạn văn và nút.
- [ ] Liên kết tệp CSS ngoài trong phần `<head>`.
- [ ] Dùng ít nhất một bộ chọn tên thẻ và một bộ chọn lớp.
- [ ] Dùng `color`, `background-color`, `font-family`, `text-align`, `padding` và `margin`.
- [ ] Giải thích dòng nào tạo khoảng trống bên trong nút và dòng nào tách nút khỏi phần tử khác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```html
<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="style.css">
    <title>Lớp học web</title>
  </head>
  <body>
    <h1>Lớp học web</h1>
    <p>Tìm hiểu cách tạo giao diện trang web.</p>
    <button class="course-action">Tìm hiểu</button>
  </body>
</html>
```

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

h1 {
  color: #2457a6;
  text-align: center;
}

.course-action {
  color: white;
  background-color: #2457a6;
  padding: 10px 16px;
  margin: 20px;
}
```

Bộ chọn `h1` căn giữa tiêu đề, còn `.course-action` nhắm nút theo lớp. Padding là khoảng trống bên trong viền nút; margin là khoảng trống bên ngoài.

</details>

## 9. Những lỗi thường gặp
- **Nhầm selector với property** — selector như `.notice` chọn phần tử; property như `color` nêu điều muốn thay đổi.
- **Nhầm margin với padding** — padding nằm giữa nội dung và viền; margin nằm ngoài viền.
- **Nhầm `color` với `background-color`** — thuộc tính thứ nhất đặt màu chữ, thuộc tính thứ hai đặt màu nền.
- **Nhầm class với id** — class có thể tái sử dụng và được viết trong CSS với dấu chấm; id nhận diện một phần tử và được chọn với dấu thăng.

## 10. Giải thích bằng lời của bạn
1. CSS là gì và nó phối hợp với HTML, JavaScript ra sao?
2. Hãy tự lấy một quy tắc CSS và chỉ ra selector, property, value, rule.
3. Vì sao tệp CSS ngoài tiện cho website nhiều trang hơn inline CSS?
4. Mô tả bằng lời khác biệt giữa margin và padding bằng ví dụ một chiếc nút.

## 11. Câu hỏi ôn tập

### Câu 1

CSS là viết tắt của cụm từ nào?

A. Cascading Style Sheets  
B. Creative Structure System  
C. Content Styling Syntax  
D. Computer Style Specification  

**Đáp án:** A. **Giải thích:** CSS là Cascading Style Sheets. Các phương án còn lại không phải tên đầy đủ của CSS.

### Câu 2

Trong quy tắc `h1 { color: red; }`, selector là phần nào?

A. `red`  
B. `h1`  
C. `color`  
D. Dấu ngoặc nhọn  

**Đáp án:** B. **Giải thích:** `h1` chọn các phần tử tiêu đề cấp một. `red` là value, `color` là property, còn ngoặc nhọn bao quanh khai báo.

### Câu 3

Thuộc tính nào đặt màu nền cho phần tử?

A. `font-color`  
B. `text-align`  
C. `background-color`  
D. `font-family`  

**Đáp án:** C. **Giải thích:** `background-color` đặt màu nền. `text-align` căn chữ, `font-family` chọn họ chữ; `font-color` không phải thuộc tính CSS chuẩn để đặt màu chữ.

### Câu 4

Muốn áp dụng cùng kiểu cho nhiều nút trên các trang, cách nào thường dễ bảo trì nhất?

A. Ghi cùng thuộc tính `style` cho từng nút  
B. Tạo một khối `<style>` giống nhau trong mọi trang  
C. Để trình duyệt tự chọn kiểu mặc định cho các nút  
D. Dùng một lớp chung và quy tắc trong tệp CSS ngoài được các trang liên kết  

**Đáp án:** D. **Giải thích:** Tệp ngoài và lớp dùng chung cho phép sửa quy tắc tập trung. Inline và CSS nội bộ lặp ở nhiều trang khó đồng bộ, còn kiểu mặc định không đáp ứng phong cách riêng.

### Câu 5

Một hộp có `padding: 10px 16px;` và `margin: 20px;`. Nhận định nào đúng? (chọn nhiều)

A. Padding dọc là 10px.  
B. Margin là khoảng trống bên trong viền.  
C. Padding ngang là 16px.  
D. Margin 20px áp dụng cả bốn phía.  

**Đáp án:** A, C, D. **Giải thích:** Cú pháp hai giá trị padding đặt giá trị đầu cho trên/dưới và giá trị sau cho trái/phải. Một giá trị margin áp dụng cho cả bốn phía; margin nằm ngoài viền.

### Câu 6

Đúng hay sai: CSS chỉ dùng được với tài liệu HTML và không áp dụng được với SVG hoặc các tài liệu XML.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** CSS mô tả trình bày cho HTML, XML và các dạng liên quan như SVG, MathML, XHTML.

### Câu 7

Vì sao tách nội dung HTML khỏi phần trình bày CSS có thể giúp bảo trì website? Nêu ngắn gọn một tình huống.

**Đáp án:** HTML giữ nội dung còn CSS giữ cách hiển thị, nên có thể đổi phong cách mà không sửa cấu trúc nội dung. Chẳng hạn, đổi một quy tắc dùng chung có thể cập nhật màu của nhiều nút cùng lớp.

## 12. Tóm tắt kiến thức
- CSS là Cascading Style Sheets, ngôn ngữ mô tả cách tài liệu web được trình bày.
- Một rule gồm selector và các cặp property/value; bộ chọn thẻ, lớp và id nhắm các phần tử khác nhau.
- `color`, `background-color`, `font-family`, `font-size`, `font-weight` và `text-align` điều khiển màu cùng kiểu chữ.
- Padding nằm bên trong viền; margin nằm bên ngoài viền và tạo khoảng cách với phần tử khác.
- Inline phù hợp thử nhanh, internal phù hợp tệp nhỏ; external thường thuận tiện cho bảo trì và tái sử dụng trên nhiều trang.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- CSS Selectors, CSS Box Model, CSS Colors, CSS Fonts, CSS Cascade.

## 14. Bài học tiếp theo
Học tiếp [CSS: bố cục, responsive và hoàn thiện giao diện](./04-css-bo-cuc-responsive-va-hoan-thien-giao-dien.md) để sắp xếp nội dung thành bố cục hữu ích và điều chỉnh giao diện theo kích thước màn hình.
