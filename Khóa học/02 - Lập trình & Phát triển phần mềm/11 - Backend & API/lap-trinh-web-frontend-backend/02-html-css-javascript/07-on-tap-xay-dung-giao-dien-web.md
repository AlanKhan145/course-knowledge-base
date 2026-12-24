---
id: "webdev--11"
title: "Ôn tập: Xây dựng giao diện web"
description: "Hệ thống hóa HTML, CSS và JavaScript để phân tích, xây dựng và cải thiện một giao diện web cơ bản."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "html", "css", "javascript"]
objectives:
  - "Giải thích vai trò của HTML, CSS và JavaScript trong một trang web."
  - "Phân biệt tag, element, attribute, selector, property và value."
  - "Nhận diện cách dùng HTML ngữ nghĩa, biểu mẫu và các nguyên tắc accessibility cơ bản."
  - "Vận dụng kiến thức DOM, sự kiện và responsive để phân tích tương tác giao diện."
prerequisites:
  - "JavaScript: DOM, sự kiện, biểu mẫu và tương tác"
assessment: true
---

# Ôn tập: Xây dựng giao diện web

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối cấu trúc HTML, trình bày CSS và hành vi JavaScript thành một cách nhìn thống nhất về giao diện. Nắm được vai trò từng lớp giúp bạn tạo trang dễ dùng, dễ bảo trì và phối hợp tốt hơn với backend.

## 1. Tổng quan

Module này đi từ cấu trúc tài liệu HTML, biểu mẫu và ngữ nghĩa đến bộ chọn, hộp phần tử, bố cục responsive, rồi JavaScript trong trình duyệt. Các phần không đứng riêng lẻ: HTML cho biết nội dung và ý nghĩa, CSS quyết định cách trình bày, còn JavaScript xử lý logic và phản hồi tương tác.

Bài ôn tập giúp bạn kiểm tra khả năng chọn đúng công cụ cho từng việc. Khi một nút cần hoạt động, trước hết phải có phần tử HTML phù hợp; CSS giúp nút rõ ràng và dễ thao tác; JavaScript lắng nghe sự kiện để thực hiện hành động. Form có thể thu thập dữ liệu ở frontend, sau đó gửi tới backend xử lý. Hiểu chuỗi này cũng tạo nền tảng để học backend và cách máy chủ tiếp nhận yêu cầu.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của HTML, CSS và JavaScript trong cùng một giao diện.
- [ ] Phân biệt các thuật ngữ cấu trúc HTML và quy tắc CSS thường gặp.
- [ ] Chọn cách tổ chức nội dung có ngữ nghĩa, hỗ trợ accessibility và SEO.
- [ ] Phân tích tình huống tương tác qua DOM, sự kiện, biểu mẫu và responsive.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [HTML: cấu trúc tài liệu, phần tử và nội dung](./01-html-cau-truc-tai-lieu-phan-tu-va-noi-dung.md), [HTML: biểu mẫu, liên kết, ngữ nghĩa và thực hành](./02-html-bieu-mau-lien-ket-ngu-nghia-va-thuc-hanh.md), [CSS: bố cục, responsive và hoàn thiện giao diện](./04-css-bo-cuc-responsive-va-hoan-thien-giao-dien.md), và [JavaScript: DOM, sự kiện, biểu mẫu và tương tác](./06-javascript-dom-su-kien-bieu-mau-va-tuong-tac.md). Các bài này lần lượt cung cấp nền tảng về cấu trúc, biểu mẫu, trình bày và tương tác.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["HTML: cấu trúc"] --> B["Ngữ nghĩa và biểu mẫu"]
  B --> C["CSS: bộ chọn và hộp"]
  C --> D["Bố cục responsive"]
  A --> E["JavaScript: cú pháp"]
  E --> F["DOM và sự kiện"]
  D --> G["Giao diện tương tác"]
  F --> G
```

HTML phân chia nội dung thành tiêu đề, đoạn văn, danh sách, ảnh, liên kết và vùng trang. Ngữ nghĩa và biểu mẫu làm rõ vai trò các vùng cũng như cách người dùng nhập dữ liệu. CSS chọn phần tử và điều chỉnh màu, chữ, khoảng cách, vị trí, bố cục; media query giúp trình bày thích nghi với màn hình. JavaScript dùng biến, điều kiện, hàm và DOM để phản hồi hành động người dùng. Kết quả là một giao diện có cấu trúc, dễ đọc và có hành vi.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **HTML** (ngôn ngữ đánh dấu siêu văn bản) | Ngôn ngữ đánh dấu dùng để tạo cấu trúc và nội dung web; không phải ngôn ngữ lập trình xử lý logic. | `<h1>Tiêu đề</h1>` |
| **Tag** (thẻ) | Dấu đánh dấu như thẻ mở hoặc thẻ đóng, cho biết loại nội dung. | `<p>` và `</p>` |
| **Element** (phần tử) | Thành phần HTML hoàn chỉnh, thường gồm thẻ mở, nội dung và thẻ đóng; một số phần tử như `img` không có cặp đóng thông thường. | `<p>Xin chào</p>` |
| **Attribute** (thuộc tính HTML) | Thông tin bổ sung đặt trên phần tử để xác định đặc điểm hoặc hành vi. | `href`, `src`, `alt`, `id`, `class`, `type` |
| **Semantic HTML** (HTML ngữ nghĩa) | Dùng phần tử có tên thể hiện vai trò nội dung, giúp cấu trúc rõ với người đọc và công nghệ hỗ trợ. | `<nav>` cho vùng điều hướng |
| **HTML Forms** (biểu mẫu HTML) | Nhóm điều khiển như label, input, textarea, select và button để người dùng nhập hoặc gửi dữ liệu. | Form đăng nhập |
| **Accessibility** (khả năng tiếp cận) | Khả năng sử dụng website của nhiều nhóm người, kể cả người có hạn chế về thị giác, vận động hoặc cách tương tác. | Gắn `label` với ô nhập |
| **SEO** (tối ưu hóa cho công cụ tìm kiếm) | Cách giúp công cụ tìm kiếm hiểu nội dung và cấu trúc trang tốt hơn. | Tiêu đề rõ, heading hợp lý |
| **CSS** (ngôn ngữ định kiểu theo tầng) | Ngôn ngữ mô tả cách tài liệu HTML/XML được trình bày. | Đổi màu chữ và bố cục |
| **Selector** (bộ chọn) | Phần quy tắc CSS chỉ ra phần tử sẽ nhận kiểu. | `.notice` chọn class notice |
| **Property** (thuộc tính CSS) | Đặc điểm trình bày cần điều chỉnh trong một quy tắc. | `color` |
| **Value** (giá trị CSS) | Giá trị gán cho property. | `blue` |
| **Rule** (quy tắc CSS) | Khối gồm selector và các cặp property-value. | `h1 { color: blue; }` |
| **Layout** (bố cục) | Cách sắp xếp các phần tử trên trang theo hàng, cột hoặc lưới. | Thẻ sản phẩm xếp thành lưới |
| **Positioning** (định vị) | Cách xác định vị trí phần tử trên giao diện. | Đặt thanh điều hướng cố định |
| **CSS Variables** (biến CSS) | Giá trị CSS có tên để tái sử dụng và cập nhật tập trung. | `--main-color` |
| **Media Queries** (truy vấn phương tiện) | Quy tắc CSS áp dụng theo điều kiện thiết bị hoặc kích thước màn hình. | Đổi bố cục ở màn hình hẹp |
| **JavaScript** (ngôn ngữ lập trình JavaScript) | Ngôn ngữ lập trình xử lý logic, tương tác và nội dung động trong web. | Xử lý khi bấm nút |
| **DOM** (mô hình đối tượng tài liệu) | Biểu diễn cấu trúc HTML trong trình duyệt mà JavaScript có thể truy cập và thay đổi. | Tìm phần tử theo id |
| **Event** (sự kiện) | Hành động hoặc tín hiệu mà mã có thể lắng nghe để phản hồi. | `click`, `submit` |
| **Promise** (đối tượng hứa hẹn) | Cách biểu diễn kết quả sẽ có trong tương lai của một công việc bất đồng bộ, có thể thành công hoặc lỗi. | Xử lý phản hồi API |
| **Module** (mô-đun) | Phần mã được tổ chức riêng để chia nhỏ và quản lý chương trình. | Tách phần xử lý giỏ hàng |

## 6. Ví dụ minh họa

**Câu về cấu trúc và cách trình duyệt xử lý:** Nếu thấy `<p class="notice">Lưu ý</p>`, hãy tách ba ý. `<p>` và `</p>` là tag; toàn bộ đoạn là element; `class="notice"` là attribute. Trình duyệt phân tích cấu trúc để dựng trang, còn CSS có thể chọn `.notice` để định kiểu. Không gọi toàn bộ chuỗi là một tag, và class không phải property CSS.

**Câu về vai trò của ba công nghệ:** Nếu yêu cầu là “bấm nút thì hiện thông báo”, nút được tạo bằng HTML, diện mạo do CSS định kiểu, còn JavaScript xử lý sự kiện click. Chỉ dùng CSS không thực hiện logic thông báo; JavaScript cũng không thay thế ý nghĩa cấu trúc của nút. Chọn công nghệ theo phần việc là cách loại các lựa chọn nhiễu.

**Câu về bố cục trên điện thoại:** Nếu các thẻ sản phẩm cần chuyển từ nhiều cột sang một cột khi vùng nhìn hẹp, đây là việc của CSS layout phối hợp với media query. Positioning dùng để kiểm soát vị trí cụ thể như cố định thanh menu, không phải công cụ chính để đổi số cột theo độ rộng màn hình. JavaScript chỉ nên tham gia nếu có hành vi động cần xử lý.

## 7. Những lỗi thường gặp

- Nhầm HTML với ngôn ngữ lập trình: HTML mô tả cấu trúc, còn JavaScript xử lý logic.
- Nhầm tag với element: tag là dấu đánh dấu; element là thành phần hoàn chỉnh.
- Dùng `div` cho mọi vùng: `header`, `nav`, `main`, `article` và `footer` thường biểu đạt ý nghĩa rõ hơn.
- Nhầm attribute HTML với property CSS: `class` là attribute, còn `color` là property CSS.
- Nghĩ CSS chỉ để tô màu: CSS còn điều khiển khoảng cách, bố cục, vị trí và khả năng thích nghi màn hình.
- Dùng JavaScript để thay thế HTML/CSS: JavaScript bổ sung hành vi, không xóa vai trò cấu trúc và trình bày.
- Cho rằng kiểm tra form ở trình duyệt là đủ: frontend có thể giúp phản hồi sớm, nhưng dữ liệu gửi tới server vẫn cần được xử lý và kiểm tra phù hợp ở backend.
- Bỏ qua `alt`, `label` hoặc thứ bậc heading: các chi tiết này ảnh hưởng khả năng tiếp cận và mức rõ ràng của trang.

## 8. Câu hỏi ôn tập

### Câu 1

HTML chủ yếu đảm nhiệm vai trò nào trong một trang web?

A. Tổ chức cấu trúc và nội dung  
B. Tạo mọi tương tác và logic  
C. Điều khiển máy chủ và cơ sở dữ liệu  
D. Chọn màu sắc và khoảng cách  

**Đáp án:** A. **Giải thích:** HTML mô tả cấu trúc nội dung; CSS trình bày, JavaScript xử lý hành vi.

### Câu 2

Trong `<a href="page.html">Mở trang</a>`, đâu là attribute?

A. `<a>`  
B. `href`  
C. `Mở trang`  
D. Toàn bộ phần tử liên kết  

**Đáp án:** B. **Giải thích:** `href` cung cấp thông tin đích liên kết cho element `a`.

### Câu 3

Đâu là ví dụ HTML ngữ nghĩa phù hợp để đánh dấu vùng điều hướng?

A. `<div>Menu</div>`  
B. `<span>Menu</span>`  
C. `<nav>Menu</nav>`  
D. `<p>Menu</p>`  

**Đáp án:** C. **Giải thích:** `nav` biểu đạt vùng điều hướng rõ ràng hơn phần tử chung.

### Câu 4

Đâu là biện pháp hỗ trợ accessibility cho ảnh nội dung?

A. Đặt mọi ảnh trong `div`  
B. Tăng kích thước ảnh bằng CSS  
C. Đổi tên tệp ảnh thành chữ dễ đọc  
D. Cung cấp mô tả phù hợp bằng `alt`  

**Đáp án:** D. **Giải thích:** Văn bản `alt` mô tả ảnh khi ảnh không tải và hỗ trợ công nghệ hỗ trợ.

### Câu 5

Trong quy tắc `.card { color: navy; }`, (chọn nhiều) thành phần nào đúng?

A. `.card` là selector  
B. `navy` là property  
C. `color` là property  
D. Toàn bộ khối là một rule  

**Đáp án:** A, C, D. **Giải thích:** `navy` là value; selector chọn phần tử, còn khối hoàn chỉnh là rule.

### Câu 6

Đúng hay sai: CSS có thể điều chỉnh bố cục và cách trình bày mà không cần đổi nội dung HTML.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** CSS thường tách phần trình bày khỏi cấu trúc nội dung, dù có trường hợp cần phối hợp sửa HTML.

### Câu 7

Giả sử một trang cần đổi cỡ chữ khi hiển thị trên màn hình hẹp. Công cụ CSS phù hợp nhất là gì?

A. Attribute `alt`  
B. Media query  
C. DOM event  
D. HTML form  

**Đáp án:** B. **Giải thích:** Media query áp dụng kiểu theo điều kiện màn hình; DOM event và form phục vụ việc khác.

### Câu 8

Giả sử nút “Thêm vào giỏ” cần cập nhật số lượng hiển thị sau khi người dùng bấm. Thành phần nào xử lý phản hồi click?

A. `<title>`  
B. CSS selector  
C. JavaScript lắng nghe event và cập nhật DOM  
D. Attribute `src`  

**Đáp án:** C. **Giải thích:** JavaScript có thể lắng nghe click và sửa nội dung DOM; HTML cung cấp nút, CSS định kiểu nút.

### Câu 9

Trình duyệt làm gì với tài liệu HTML?

A. Đọc và phân tích cấu trúc để dựng nội dung hiển thị  
B. Tự chuyển mọi tag thành truy vấn cơ sở dữ liệu  
C. Chỉ đọc phần CSS và bỏ qua nội dung  
D. Gửi toàn bộ HTML tới backend để backend vẽ màn hình  

**Đáp án:** A. **Giải thích:** Trình duyệt diễn giải HTML và xây dựng biểu diễn trang để hiển thị.

### Câu 10

CSS rule nào chọn mọi phần tử có class là `highlight`?

A. `#highlight { color: red; }`  
B. `highlight { color: red; }`  
C. `<highlight> { color: red; }`  
D. `.highlight { color: red; }`  

**Đáp án:** D. **Giải thích:** Dấu chấm chọn class; dấu thăng chọn id, còn selector tên thẻ không có dấu chấm.

### Câu 11

Giả sử form đăng nhập có ô email và mật khẩu. (chọn nhiều) Nhận định nào phù hợp?

A. `label` giúp nêu tên điều khiển nhập  
B. `input` chỉ dùng để hiển thị ảnh  
C. Dữ liệu form có thể được gửi tới backend xử lý  
D. `button` phù hợp để tạo thao tác gửi form  

**Đáp án:** A, C, D. **Giải thích:** Form tập hợp điều khiển nhập và thao tác gửi; input không chỉ dùng cho ảnh.

### Câu 12

Đúng hay sai: HTML tự nó thường không đủ để tạo đầy đủ giao diện đẹp và logic tương tác cho website.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** HTML tạo cấu trúc; CSS trình bày và JavaScript thường bổ sung hành vi động.

### Câu 13

Giả sử cần thay cùng một màu chủ đạo ở nhiều thành phần và muốn chỉnh tập trung. CSS Variables giúp ích thế nào?

A. Biến CSS biến thẻ HTML thành phần tử ngữ nghĩa  
B. Lưu giá trị có tên để tái sử dụng và cập nhật thống nhất  
C. Tự gửi dữ liệu form tới server  
D. Thay thế mọi selector CSS  

**Đáp án:** B. **Giải thích:** Biến CSS cho phép tham chiếu cùng giá trị nhiều nơi, thuận tiện khi đổi theme hoặc màu.

### Câu 14

Nêu chuỗi trách nhiệm từ lúc người dùng bấm nút đến khi nội dung trên trang thay đổi.

**Đáp án:** HTML cung cấp nút, JavaScript lắng nghe sự kiện bấm rồi thao tác DOM để cập nhật nội dung; CSS quyết định cách nội dung mới được trình bày.

### Câu 15

Phân biệt ngắn gọn `margin` và `padding` trong CSS.

**Đáp án:** `margin` tạo khoảng cách bên ngoài hộp phần tử, còn `padding` tạo khoảng cách bên trong hộp, giữa nội dung và vùng viền.

## 9. Tóm tắt kiến thức

- HTML đánh dấu cấu trúc và nội dung; trình duyệt đọc, phân tích rồi dựng thành giao diện.
- Tag là dấu thẻ, element là phần tử hoàn chỉnh, attribute bổ sung thông tin.
- HTML ngữ nghĩa, heading hợp lý, `label` và `alt` giúp cấu trúc dễ hiểu và hỗ trợ accessibility.
- CSS dùng selector để áp dụng property-value; rule điều khiển trình bày, khoảng cách và bố cục.
- Layout, positioning và media query giải quyết các vấn đề sắp xếp và thích nghi với màn hình.
- JavaScript xử lý logic, sự kiện và DOM; Promise hỗ trợ công việc bất đồng bộ, module giúp tổ chức mã.
- Frontend có thể thu thập và kiểm tra dữ liệu ban đầu; backend thường tiếp nhận và xử lý dữ liệu gửi lên.

## 10. Bài học tiếp theo

Tiếp tục với [Backend là gì và trách nhiệm của máy chủ](../03-tu-duy-backend-va-ngon-ngu/01-backend-la-gi-va-trach-nhiem-cua-may-chu.md) để tìm hiểu phần máy chủ xử lý dữ liệu và yêu cầu từ giao diện.
