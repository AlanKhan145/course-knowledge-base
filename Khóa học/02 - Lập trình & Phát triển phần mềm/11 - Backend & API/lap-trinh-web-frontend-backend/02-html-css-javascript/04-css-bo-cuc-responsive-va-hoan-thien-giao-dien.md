---
id: "webdev--08"
title: "CSS: bố cục, responsive và hoàn thiện giao diện"
description: "Giải thích và vận dụng CSS layout, positioning, biến và media query để tạo giao diện nhất quán trên nhiều kích thước màn hình."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "css", "responsive", "layout"]
objectives:
  - "Giải thích vai trò của CSS trong bố cục và cách trình duyệt áp dụng quy tắc CSS."
  - "So sánh layout, positioning và media queries qua tình huống giao diện cụ thể."
  - "Vận dụng Flexbox, CSS Grid, biến CSS và media query để hoàn thiện một giao diện nhỏ."
  - "Nhận diện lỗi về kích thước, tái sử dụng và tính nhất quán trong CSS."
prerequisites:
  - "CSS: bộ chọn, màu sắc, chữ và hộp phần tử"
assessment: true
---

# CSS: bố cục, responsive và hoàn thiện giao diện
> [!SUMMARY] Tóm tắt nhanh
> Bài này chuyển từ định kiểu từng phần tử sang tổ chức cả trang: sắp xếp nội dung, xử lý kích thước màn hình và duy trì giao diện nhất quán. Những kỹ thuật này giúp trang dễ đọc, dễ thao tác và dễ sửa.

## 1. Tổng quan
Một trang có thể dùng đúng màu và phông chữ nhưng vẫn khó dùng nếu nội dung chen chúc hoặc nằm sai vị trí. CSS xử lý cách các phần tử HTML được sắp xếp, khoảng cách giữa chúng và cách chúng thích nghi khi vùng hiển thị thay đổi. Bài này nối tiếp việc học bộ chọn và hộp phần tử, tập trung vào layout, định vị, biến và media query. Đây là phần hoàn thiện giao diện trước khi chuyển sang JavaScript trên trình duyệt.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của CSS trong bố cục và cách trình duyệt áp dụng quy tắc CSS.
- [ ] So sánh layout, positioning và media queries qua tình huống giao diện cụ thể.
- [ ] Vận dụng Flexbox, CSS Grid, biến CSS và media query để hoàn thiện một giao diện nhỏ.
- [ ] Nhận diện lỗi về kích thước, tái sử dụng và tính nhất quán trong CSS.

## 3. Kiến thức cần chuẩn bị
Bài trước là [CSS: bộ chọn, màu sắc, chữ và hộp phần tử](./03-css-bo-chon-mau-sac-chu-va-hop-phan-tu.md). Hãy nhớ rằng bộ chọn xác định phần tử nhận kiểu; một quy tắc gồm bộ chọn, thuộc tính và giá trị. Mô hình hộp gồm nội dung, khoảng đệm, đường viền và lề, nên kích thước thực tế còn phụ thuộc các phần này.

## 4. Thử đoán trước
1. Nếu ba thẻ sản phẩm đang xếp dọc, thuộc tính CSS nào có thể giúp chúng thành một lưới?
2. Tại sao một form rộng cố định có thể tràn khỏi màn hình điện thoại?
3. Nếu cùng một màu được dùng ở nhiều nút, cách nào giúp đổi màu đồng bộ?

## 5. Kiến thức cốt lõi

### 5.1. CSS tổ chức phần trình bày
**Cascading Style Sheets** (CSS, bảng kiểu xếp tầng) mô tả cách tài liệu HTML hoặc XML được hiển thị. HTML cung cấp nội dung và cấu trúc; CSS quyết định màu, phông chữ, khoảng cách, bố cục, vị trí và trạng thái hiển thị. CSS không tự tạo nội dung. Chẳng hạn, HTML tạo nút “Đăng nhập”, còn CSS có thể làm nút có nền xanh, chữ trắng và khoảng đệm.

Một quy tắc có dạng `selector { property: value; }`: bộ chọn, thuộc tính, giá trị. Selector theo tên thẻ như `p` áp dụng cho các đoạn văn; `.highlight` chọn class; `#main-title` chọn id. Trang thường có nhiều quy tắc cùng áp dụng. Trình duyệt giải quyết sự ưu tiên theo cơ chế cascade; ở mức cơ bản, bộ chọn cụ thể hơn thường có độ ưu tiên cao hơn. Vì vậy, muốn đổi màu một đoạn có class `highlight`, cần xem cả quy tắc `p` lẫn `.highlight`, không chỉ quy tắc xuất hiện đầu tiên.

### 5.2. Layout là sắp xếp nội dung
**Layout** (bố cục) là cách các phần tử nằm trong không gian trang: một hay hai cột, ảnh cạnh chữ, menu phía trên hay bên cạnh, hoặc thẻ sản phẩm thành lưới. Không có CSS, các phần tử thường theo luồng tài liệu và có thể xếp dọc. Bố cục hợp lý giúp đọc, điều hướng và nhận ra thông tin quan trọng dễ hơn.

Hai công cụ bố cục phổ biến là **Flexbox** (bố cục linh hoạt theo một chiều) và **CSS Grid** (bố cục dạng lưới theo hàng và cột). Flexbox phù hợp thanh điều hướng hoặc hàng nút; Grid phù hợp danh sách thẻ cần chia cột. Không cần ép mọi thành phần vào cùng một kỹ thuật.

| Nhu cầu | Flexbox | CSS Grid |
|---|---|---|
| Sắp xếp chủ yếu theo hàng hoặc cột | Phù hợp | Có thể dùng |
| Kiểm soát đồng thời hàng và cột | Ít thuận tiện | Phù hợp |
| Ví dụ | Logo và liên kết trên thanh đầu trang | Lưới thẻ sản phẩm |

### 5.3. Positioning đặt phần tử theo mốc
**Positioning** (định vị) xác định phần tử nằm ở đâu so với luồng trang hoặc một mốc khác. Có thể đặt nhãn lên góc ảnh, làm thanh điều hướng bám đầu trang, hoặc tạo nút nổi ở cuối màn hình. Các giá trị như `relative`, `absolute`, `fixed` và `sticky` có hành vi khác nhau; không nên dùng định vị tuyệt đối chỉ để thay thế bố cục thông thường. Khi phần tử bị đưa khỏi luồng, nội dung khác có thể không giữ chỗ cho nó.

### 5.4. Biến CSS giữ giá trị dùng chung
**CSS custom properties** (biến CSS) lưu giá trị để tái sử dụng. Biến thường khai báo trong `:root` để nhiều phần tử truy cập được:

```css
:root {
  --main-color: #1e90ff;
  --space: 12px;
}

.button {
  background-color: var(--main-color);
  padding: 10px 16px;
}

.notice {
  border-color: var(--main-color);
  margin-top: var(--space);
}
```

Khi đổi `--main-color`, các nơi dùng biến nhận màu mới. Cách này giúp đồng bộ giao diện, giảm lặp và hỗ trợ tổ chức theme; nó không tự tạo theme hoàn chỉnh hay thay thế việc đặt tên rõ ràng.

### 5.5. Media query giúp giao diện thích nghi
**Responsive design** (thiết kế đáp ứng) điều chỉnh giao diện theo vùng hiển thị và điều kiện thiết bị. **Media query** (truy vấn phương tiện) áp dụng một nhóm kiểu khi điều kiện khớp. Ví dụ, kiểu cơ bản đặt chữ 18px, còn khi chiều rộng màn hình không quá 600px thì đổi còn 14px. Con số 600px và các kích thước trong ví dụ là giá trị minh họa của tài liệu khóa học, không phải chuẩn bắt buộc cho mọi trang.

```css
body {
  font-size: 18px;
}

@media (max-width: 600px) {
  body {
    font-size: 14px;
  }
}
```

Một giao diện đáp ứng không chỉ thu nhỏ chữ. Có thể chuyển lưới nhiều cột thành một cột, để ảnh co theo vùng chứa, và tránh nút quá nhỏ để chạm. Hãy bắt đầu từ nội dung và kiểm tra nơi bố cục bắt đầu chật, thay vì chọn breakpoint theo một thiết bị cụ thể mà không quan sát.

### 5.6. Kích thước và đường viền hoàn thiện thành phần
`border` tạo đường viền, ví dụ `.card { border: 1px solid #ccc; }`. `width` và `height` đặt kích thước, chẳng hạn ảnh rộng 200px và cao 150px. Kích thước cố định có thể hữu ích khi cần khung nhất quán, nhưng với ảnh và vùng nội dung, chúng có thể gây méo hoặc tràn trên màn hình hẹp. Cân nhắc giới hạn kích thước và để phần tử co theo vùng chứa; nếu đặt đồng thời chiều rộng và chiều cao cho ảnh, thuộc tính `object-fit` có thể giúp kiểm soát cách ảnh lấp khung.

### 5.7. Tái sử dụng quy tắc và nhất quán
Một class `.button` dùng cho nút đăng nhập và đăng ký giúp hai nút thống nhất, đồng thời cho phép cập nhật một lần. CSS nên có tổ chức, tránh lặp và dễ bảo trì; viết nhiều quy tắc không đồng nghĩa giao diện tốt. Với form, class có thể định kiểu chiều rộng, lề, nền, viền và khoảng cách giữa các ô nhập. HTML vẫn giữ nội dung, CSS thay đổi cách trình bày.

```mermaid
flowchart TD
  A["HTML cung cấp cấu trúc"] --> B["Selector chọn phần tử"]
  B --> C["Quy tắc CSS tạo trình bày"]
  C --> D["Layout sắp xếp nội dung"]
  D --> E["Media query điều chỉnh theo vùng hiển thị"]
  E --> F["Người dùng đọc và thao tác"]
```

## 6. Giải thích chi tiết

### Từ hộp phần tử đến toàn trang
Mỗi phần tử có nội dung, padding, border và margin. Nhưng khi nhiều hộp xuất hiện, câu hỏi không còn chỉ là “hộp này rộng bao nhiêu?” mà còn là “các hộp liên hệ thế nào?”. Một hàng thẻ có thể dùng Flexbox; một bảng sản phẩm có cột đều có thể dùng Grid. Tách khu vực bằng class như `.product-grid` và `.product-card` giúp CSS nói rõ quy tắc áp dụng cho nhóm nào.

### Giao diện linh hoạt hơn một ảnh chụp
Responsive không phải tạo một trang riêng cho từng loại thiết bị. Một bộ HTML có thể đổi cách sắp xếp theo chiều rộng. Trên vùng rộng, hai cột giúp tận dụng không gian; trên vùng hẹp, một cột giúp tránh chữ và nút bị bóp. Kiểm tra nội dung thật: tiêu đề dài, giá tiền, ảnh dọc và nút có thể làm lộ vấn đề mà một đoạn chữ ngắn không cho thấy.

> [!TIP] Mẹo
> Ưu tiên bố cục co giãn theo vùng chứa. Thêm breakpoint khi nội dung thực sự cần đổi cách sắp xếp, rồi kiểm tra cả vùng rộng lẫn vùng hẹp.

### Hạn chế của cố định kích thước
Một ảnh đặt `width: 200px; height: 150px` sẽ có khung như vậy. Nếu tỷ lệ ảnh gốc khác, ảnh có thể méo nếu không điều chỉnh cách vừa khung. Một form `width: 300px` cộng padding và border cũng có thể rộng hơn dự kiến, tùy mô hình hộp. Có thể dùng `box-sizing: border-box` để chiều rộng khai báo bao gồm padding và border, và `max-width: 100%` để hạn chế tràn.

> [!WARNING] Cảnh báo
> Định vị phần tử bằng `absolute` hoặc cố định chiều rộng lớn có thể che nội dung hay gây cuộn ngang. Hãy kiểm tra luồng trang và vùng hiển thị hẹp sau khi áp dụng.

### CSS có ích cho cả người làm backend
Người phát triển backend vẫn có thể phải đọc hoặc sửa trang quản trị, form, template email HTML hay dashboard nội bộ. Biết CSS cơ bản giúp hiểu cách dữ liệu hiển thị ở phía client, trao đổi rõ hơn với nhóm frontend và tìm nguyên nhân khi trang dựng từ máy chủ bị lệch. CSS không thay thế JavaScript: CSS tạo trình bày, JavaScript thường xử lý tương tác; frontend cần phối hợp HTML, CSS và JavaScript.

CSS cũng không chỉ là tô màu, và HTML mặc định không đủ để tạo mọi giao diện chuyên nghiệp. Mặt khác, CSS không cần càng nhiều càng tốt. Quy tắc rõ ràng, tái sử dụng và có tổ chức giúp sửa nhanh hơn. CSS là một trong ba nền tảng frontend, đồng thời tách nội dung khỏi cách trình bày và góp phần tạo trải nghiệm dễ dùng.

## 7. Ví dụ minh họa
Giả sử bạn xây dựng trang có ba thẻ sản phẩm, mỗi thẻ gồm ảnh, tên, giá và nút mua. Mục tiêu là hiển thị ba cột khi đủ rộng, một cột khi hẹp, đồng thời dùng chung màu nút.

Bước 1: Trong HTML, đặt ba sản phẩm bên trong một phần tử có class `products`, mỗi sản phẩm có class `card`. HTML giữ cấu trúc nội dung; CSS không tạo tên hay giá sản phẩm.

Bước 2: Dùng Grid cho vùng chứa. `grid-template-columns: repeat(3, 1fr)` chia không gian thành ba cột bằng nhau; `gap` tạo khoảng trống đều. Mỗi `.card` có border và padding để nội dung dễ phân biệt.

Bước 3: Khai báo `--main-color` trong `:root`, rồi dùng biến cho nút. Nếu sau này đổi màu thương hiệu, chỉ sửa giá trị biến. Dùng cùng class nút ở các thẻ để tránh viết lại quy tắc.

Bước 4: Trong media query tại ngưỡng phù hợp với nội dung, đổi lưới thành một cột. Ngưỡng 600px là ví dụ trong tài liệu khóa học; thực tế cần quan sát lúc các thẻ bắt đầu chật. Ảnh nên co trong thẻ để không tràn.

```css
:root {
  --main-color: #1e90ff;
}

.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.card {
  border: 1px solid #ccc;
  padding: 16px;
}

.card img {
  max-width: 100%;
  height: auto;
}

.button {
  background: var(--main-color);
  color: white;
}

@media (max-width: 600px) {
  .products {
    grid-template-columns: 1fr;
  }
}
```

Kết quả là bố cục thể hiện quan hệ giữa các thẻ, ảnh giữ tỷ lệ tự nhiên và nút dùng chung màu. Đây là cách CSS làm nội dung rõ ràng hơn mà không cần đổi nội dung HTML.

## 8. Thực hành
Tạo giao diện form đăng nhập có tiêu đề, ô email, ô mật khẩu và nút gửi. Yêu cầu: form có chiều rộng hợp lý, được căn giữa, nền trắng và viền nhẹ; các ô nhập có khoảng cách; nút phủ hết chiều ngang; trên màn hình hẹp form không tràn. Dùng một biến CSS cho màu chính và dùng media query điều chỉnh khi cần.

- [ ] Tạo class cho form, ô nhập và nút để selector rõ ràng.
- [ ] Dùng lề tự động theo chiều ngang và padding để form dễ đọc.
- [ ] Kiểm tra tổng kích thước form gồm cả padding và border.
- [ ] Điều chỉnh chiều rộng để form vừa vùng hiển thị hẹp.
- [ ] Dùng chung biến màu cho nút và chi tiết nhấn mạnh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```html
<form class="login-form">
  <h2>Đăng nhập</h2>
  <input type="email" placeholder="Email">
  <input type="password" placeholder="Mật khẩu">
  <button type="submit">Đăng nhập</button>
</form>
```

```css
:root {
  --main-color: #0077cc;
}

.login-form {
  box-sizing: border-box;
  width: min(100% - 32px, 340px);
  margin: 40px auto;
  padding: 20px;
  border: 1px solid #ddd;
  background: white;
}

.login-form h2 {
  text-align: center;
}

.login-form input,
.login-form button {
  box-sizing: border-box;
  display: block;
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
}

.login-form button {
  color: white;
  background: var(--main-color);
  border: 0;
}
```

`min()` giữ form không vượt quá giới hạn rộng và vẫn chừa khoảng bên ở màn hình hẹp. `box-sizing` giúp padding và border nằm trong chiều rộng đã khai báo.

</details>

## 9. Những lỗi thường gặp
- **Nhầm layout với positioning** — layout sắp xếp nhóm phần tử trong luồng; positioning đặt một phần tử theo mốc và có thể khiến nó không giữ chỗ.
- **Nhầm responsive với thu nhỏ mọi thứ** — responsive có thể đổi số cột, khoảng cách và cách xếp, không chỉ giảm cỡ chữ.
- **Nhầm width với kích thước cuối cùng** — padding và border có thể làm phần tử rộng hơn nếu chưa dùng `box-sizing: border-box`.
- **Nhầm nhiều CSS với CSS tốt** — quy tắc lặp và mâu thuẫn khó bảo trì; class dùng lại và biến có thể giữ giao diện nhất quán.

## 10. Giải thích bằng lời của bạn
1. Vì sao CSS không tự tạo nội dung nhưng vẫn thay đổi mạnh cách người dùng cảm nhận trang?
2. Bạn sẽ chọn Flexbox hay Grid cho một nhóm thẻ, và căn cứ vào điều gì?
3. Media query giải quyết vấn đề gì khi trang xem trên vùng hẹp?
4. Biến CSS và class dùng lại giúp việc cập nhật giao diện như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1
Một quy tắc CSS gồm những thành phần chính nào?

A. Selector, property và value  
B. HTML, DOM và sự kiện  
C. Class, ảnh và biểu mẫu  
D. Margin, backend và biến  

**Đáp án:** A. **Giải thích:** Selector chọn phần tử, property là thuộc tính cần đặt và value là giá trị. Các lựa chọn khác trộn khái niệm cấu trúc, tương tác hoặc thuộc tính riêng lẻ.

### Câu 2
Khi nào CSS Grid thường là lựa chọn thuận tiện cho danh sách thẻ sản phẩm?

A. Khi cần đổi nội dung của từng thẻ bằng mã JavaScript  
B. Khi cần sắp thẻ thành nhiều hàng và cột có cấu trúc  
C. Khi chỉ cần đổi màu chữ của một tiêu đề  
D. Khi muốn phần tử luôn chồng lên nội dung khác  

**Đáp án:** B. **Giải thích:** Grid phù hợp bố cục hàng và cột. Đổi nội dung thuộc xử lý nội dung, còn màu chữ và chồng lớp không phải mục đích chính của Grid.

### Câu 3
Một biến CSS khai báo trong `:root` thường có lợi ích nào? (chọn nhiều)

A. Giúp tái sử dụng một giá trị ở nhiều quy tắc  
B. Tự tạo nội dung HTML còn thiếu trên trang  
C. Giúp đổi màu dùng chung tại một nơi  
D. Thay thế hoàn toàn media query trên màn hình hẹp  

**Đáp án:** A, C. **Giải thích:** Biến giữ giá trị tái sử dụng và giúp đổi đồng bộ. Nó không tự tạo nội dung và không thay thế điều kiện responsive.

### Câu 4
Đúng hay sai: Đặt `width` và `height` cố định cho ảnh luôn đảm bảo ảnh giữ nguyên tỷ lệ gốc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai kích thước cố định có thể làm ảnh méo nếu tỷ lệ khung khác ảnh gốc. Có thể để chiều cao tự động hoặc điều chỉnh cách ảnh vừa khung.

### Câu 5
Một trang có ba thẻ sản phẩm và cần chuyển từ ba cột sang một cột khi vùng hiển thị hẹp. Kỹ thuật nào trực tiếp đáp ứng thay đổi này?

A. Dùng selector id để chọn từng tiêu đề  
B. Tăng border cho từng thẻ  
C. Dùng media query để đổi quy tắc lưới  
D. Đặt mọi thẻ ở vị trí absolute  

**Đáp án:** C. **Giải thích:** Media query cho phép đổi quy tắc khi điều kiện chiều rộng khớp. Selector, border và định vị tuyệt đối không tự chuyển số cột thích ứng.

### Câu 6
Đúng hay sai: CSS chỉ có nhiệm vụ đổi màu sắc, còn bố cục và khoảng cách do HTML quyết định.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** CSS còn điều khiển bố cục, khoảng cách, vị trí và khả năng hiển thị đáp ứng. HTML chủ yếu cung cấp cấu trúc và nội dung.

### Câu 7
Giả sử form đăng nhập rộng 300px cộng thêm padding và border, khiến nó tràn khỏi vùng hẹp. Nêu một cách giảm nguy cơ tràn và giải thích ngắn gọn. **Đáp án:** Có thể đặt `box-sizing: border-box` để padding và border được tính trong chiều rộng khai báo, đồng thời giới hạn chiều rộng tối đa theo vùng chứa. Như vậy form dễ co lại mà không vượt quá vùng hiển thị.

## 12. Tóm tắt kiến thức
- CSS mô tả cách HTML hiển thị; rule gồm selector, property và value, còn cascade giải quyết các quy tắc cùng tác động.
- Layout sắp xếp phần tử; Flexbox hợp với một chiều, Grid thuận tiện cho hàng và cột.
- Positioning đặt phần tử theo mốc nhưng có thể ảnh hưởng luồng và che nội dung.
- Biến CSS và class dùng lại giúp giao diện nhất quán, giảm lặp và dễ cập nhật.
- Media query giúp bố cục thích ứng; cần kiểm tra kích thước, ảnh và nội dung trên vùng hẹp.
- CSS quan trọng với trải nghiệm frontend và hữu ích khi backend làm việc với form, trang quản trị hay template.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Khái niệm nên tự đọc thêm: CSS Flexible Box Layout, CSS Grid Layout, CSS Cascade, CSS Media Queries, CSS Custom Properties.

## 14. Bài học tiếp theo
Tiếp tục với [JavaScript trên trình duyệt: cú pháp, biến và kiểu dữ liệu](./05-javascript-tren-trinh-duyet-cu-phap-bien-va-kieu-du.md) để học cách viết mã tạo logic và tương tác cho trang web.
