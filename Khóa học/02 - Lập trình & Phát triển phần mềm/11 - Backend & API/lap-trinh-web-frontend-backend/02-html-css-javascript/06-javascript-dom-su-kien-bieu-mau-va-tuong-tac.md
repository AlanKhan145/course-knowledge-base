---
id: "webdev--10"
title: "JavaScript: DOM, sự kiện, biểu mẫu và tương tác"
description: "Bạn sẽ biết cách chọn phần tử DOM, phản hồi sự kiện, kiểm tra biểu mẫu và cập nhật giao diện an toàn."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "javascript", "dom", "forms"]
objectives:
  - "Giải thích DOM và mô tả cách JavaScript cập nhật giao diện."
  - "Vận dụng bộ lắng nghe sự kiện để phản hồi thao tác người dùng."
  - "Kiểm tra biểu mẫu cơ bản và hiển thị thông báo phù hợp."
  - "Phân biệt xử lý giao diện ở trình duyệt với xử lý dữ liệu ở backend."
prerequisites:
  - "JavaScript trên trình duyệt: cú pháp, biến và kiểu dữ liệu"
assessment: true
---

# JavaScript: DOM, sự kiện, biểu mẫu và tương tác
> [!SUMMARY] Tóm tắt nhanh
> Bài học chỉ cách JavaScript tìm và thay đổi phần tử HTML, phản hồi thao tác, cũng như kiểm tra biểu mẫu trước khi gửi. Đây là bước biến trang tĩnh thành giao diện có thể trao đổi với người dùng.

## 1. Tổng quan

HTML tạo cấu trúc, CSS định hình cách trình bày, còn JavaScript bổ sung hành vi cho trang web. Khi người dùng bấm nút, nhập nội dung hoặc gửi biểu mẫu, JavaScript có thể phản hồi ngay trong trình duyệt. Để làm vậy, mã cần truy cập mô hình trang mà trình duyệt tạo ra, nghe sự kiện và cập nhật nội dung phù hợp. Bài này nối kiến thức cú pháp JavaScript với các giao diện thực tế như đăng nhập, danh sách sản phẩm và giỏ hàng.

## 2. Mục tiêu học tập

- [ ] Giải thích DOM và mô tả cách JavaScript cập nhật giao diện.
- [ ] Vận dụng bộ lắng nghe sự kiện để phản hồi thao tác người dùng.
- [ ] Kiểm tra biểu mẫu cơ bản và hiển thị thông báo phù hợp.
- [ ] Phân biệt xử lý giao diện ở trình duyệt với xử lý dữ liệu ở backend.

## 3. Kiến thức cần chuẩn bị

Đọc lại [JavaScript trên trình duyệt: cú pháp, biến và kiểu dữ liệu](./05-javascript-tren-trinh-duyet-cu-phap-bien-va-kieu-du.md). Cần nhớ cách khai báo biến bằng `const` hoặc `let`, điều kiện `if`, hàm và cách truy cập thuộc tính của một giá trị. HTML cung cấp phần tử và thuộc tính như `id`, còn CSS có thể trình bày trạng thái giao diện.

## 4. Thử đoán trước

1. Sau khi bấm một nút, bằng cách nào mã JavaScript biết cần thay đổi đoạn văn nào?
2. Vì sao một biểu mẫu vẫn cần được kiểm tra ở máy chủ dù trình duyệt đã báo lỗi?
3. Nếu một danh sách có nhiều sản phẩm, cấu trúc nào giúp xử lý từng sản phẩm?

## 5. Kiến thức cốt lõi

### 5.1. DOM là mô hình trang trong trình duyệt

**Document Object Model** (DOM, mô hình đối tượng tài liệu) là cách trình duyệt biểu diễn cấu trúc HTML thành các đối tượng có quan hệ với nhau. JavaScript có thể tìm một phần tử, đọc hoặc đổi nội dung, điều chỉnh kiểu, thêm và xóa phần tử, cũng như phản hồi sự kiện.

Giả sử trang có đoạn văn và nút:

```html
<p id="text">Nội dung cũ</p>
<button id="changeBtn" type="button">Đổi nội dung</button>
```

Mã JavaScript tìm hai phần tử bằng `document.getElementById`, rồi đăng ký việc cần làm khi nút được bấm:

```js
const text = document.getElementById("text");
const button = document.getElementById("changeBtn");

button.addEventListener("click", function () {
  text.textContent = "Nội dung mới";
});
```

Khi sự kiện click xảy ra, hàm được gọi và thuộc tính `textContent` nhận nội dung mới. Trình duyệt cập nhật phần hiển thị. `textContent` phù hợp với văn bản thuần; không dùng `innerHTML` cho nội dung người dùng nhập nếu không cần dựng HTML, vì chuỗi đó có thể bị trình duyệt hiểu là mã đánh dấu.

### 5.2. Sự kiện nối thao tác với hành vi

**Event** (sự kiện) là việc xảy ra trong trang, chẳng hạn click, nhập liệu hoặc gửi biểu mẫu. **Event listener** (bộ lắng nghe sự kiện) là hàm được gắn với một phần tử và loại sự kiện bằng `addEventListener`. Cách này giữ cấu trúc HTML tách khỏi hành vi JavaScript và cho phép gắn nhiều xử lý có chủ đích.

```js
const button = document.getElementById("changeBtn");

button.addEventListener("click", function () {
  console.log("Người dùng đã bấm nút");
});
```

Khi sự kiện xảy ra, trình duyệt gọi hàm xử lý. Tham số sự kiện, thường đặt tên `event`, cung cấp thông tin về sự kiện. Với biểu mẫu, `event.preventDefault()` ngăn hành động gửi mặc định để mã kiểm tra dữ liệu trước.

### 5.3. Biểu mẫu và dữ liệu nhập

**Form** (biểu mẫu) thu thập dữ liệu. HTML đã có thể hỗ trợ kiểm tra cơ bản qua thuộc tính như `required`, `type="email"` và `minlength`. JavaScript bổ sung quy tắc riêng, hướng dẫn người dùng và cập nhật trạng thái hiển thị.

Giả sử form đăng nhập yêu cầu email và mật khẩu đủ độ dài. Mã có thể đọc giá trị ô nhập, loại bỏ khoảng trắng đầu cuối email bằng `trim()`, rồi quyết định hiện thông báo. Kiểm tra phía trình duyệt giúp trải nghiệm rõ ràng và tránh gửi dữ liệu sai ngay từ đầu, nhưng không thay thế việc kiểm tra ở backend.

### 5.4. Cấu trúc chương trình hỗ trợ giao diện

**Loop** (vòng lặp) xử lý nhiều giá trị mà không viết lại cùng một lệnh. Vòng `for` thường dùng khi biết cách tăng chỉ số; `while` lặp khi điều kiện còn đúng. Ví dụ, `for (let i = 1; i <= 5; i++)` lần lượt xử lý các giá trị từ 1 đến 5; một vòng `while` bắt đầu với `i = 1`, in khi `i <= 3`, rồi tăng `i`. Vòng lặp hữu ích khi duyệt danh sách sản phẩm, mảng dữ liệu hoặc phần tử giao diện.

**Function** (hàm) là khối mã thực hiện công việc cụ thể. Hàm giúp tái sử dụng, chia chương trình thành phần nhỏ và dễ bảo trì. Hàm có thể không nhận tham số, nhận dữ liệu đầu vào hoặc trả kết quả. Ví dụ `add(a, b)` trả về `a + b`; gọi `add(3, 4)` cho giá trị 7 tính tay.

**Scope** (phạm vi biến) xác định nơi có thể truy cập một biến. Biến `globalName` khai báo ngoài hàm có phạm vi rộng hơn; `localName` khai báo bên trong `showName` chỉ dùng trong hàm đó. Phạm vi rõ ràng giúp tránh xung đột và dễ quản lý chương trình.

### 5.5. Công việc bất đồng bộ và tổ chức mã

**Promise** (đối tượng hứa) đại diện cho kết quả có thể đến sau, thành công hoặc thất bại. Gọi API, chờ phản hồi mạng, tải dữ liệu hoặc đọc tệp là các tình huống thường bất đồng bộ. `.then()` xử lý kết quả thành công và `.catch()` xử lý lỗi. Promise quan trọng khi giao diện cần lấy dữ liệu từ backend.

**Module** (mô-đun) chia mã thành các phần có trách nhiệm riêng. Khi ứng dụng lớn, có thể tách phần đăng nhập, giỏ hàng, API và giao diện sang các tệp mô-đun; nhờ đó mã dễ đọc, tổ chức và bảo trì hơn. Phần nhập xuất mô-đun sẽ được học sâu hơn ở nội dung backend JavaScript.

### 5.6. JavaScript trong hệ sinh thái web

JavaScript không chỉ tạo hiệu ứng. Nó xử lý logic và dữ liệu, thao tác DOM, gọi API, điều khiển nội dung động và có thể chạy phía máy chủ qua **Node.js** (môi trường chạy JavaScript ngoài trình duyệt). Node.js có thể dùng để viết server, tạo API, xử lý tệp, kết nối cơ sở dữ liệu, xác thực người dùng và xử lý logic nghiệp vụ. Một ngôn ngữ có thể xuất hiện ở frontend lẫn backend, hỗ trợ xây dựng ứng dụng fullstack.

| Nơi chạy | Ví dụ công việc | Giới hạn cần nhớ |
|---|---|---|
| Trình duyệt | Cập nhật giao diện, kiểm tra form, gọi API | Người dùng có thể sửa mã và dữ liệu phía client |
| Backend với Node.js | Xử lý request/response, xác thực, nghiệp vụ, cơ sở dữ liệu | Cần bảo vệ tài nguyên và kiểm tra dữ liệu ở máy chủ |

JavaScript là một trong ba công nghệ nền tảng frontend cùng HTML và CSS. Nó giúp website có tương tác, nội dung động, cập nhật dữ liệu linh hoạt và trải nghiệm gần với ứng dụng. Học JavaScript không dừng ở click button: biến, kiểu dữ liệu, điều kiện, vòng lặp, hàm, scope, bất đồng bộ, DOM và mô-đun đều là nền tảng quan trọng. JavaScript và Java là hai ngôn ngữ khác nhau dù tên gần giống; chúng khác cú pháp, hệ sinh thái và cách sử dụng.

## 6. Giải thích chi tiết

DOM không phải một bản sao HTML để sửa văn bản trong tệp. Đó là cấu trúc đang được trình duyệt giữ khi trang chạy. JavaScript lấy tham chiếu đến nút hoặc ô nhập rồi thay đổi trạng thái của đối tượng. Nếu phần tử không tồn tại lúc mã chạy, kết quả tìm kiếm có thể là `null`; vì vậy nên đặt thẻ `<script>` sau nội dung HTML hoặc dùng cơ chế chờ tài liệu sẵn sàng.

Một sự kiện thường đi theo chuỗi: người dùng thao tác, trình duyệt phát sự kiện, hàm lắng nghe chạy, mã đọc dữ liệu, rồi giao diện được cập nhật. Tách các bước này giúp tìm lỗi dễ hơn. Chẳng hạn, nếu nút không phản hồi, hãy kiểm tra selector có khớp `id` không, phần tử đã có trong DOM chưa và tên sự kiện có đúng không.

> [!TIP] Mẹo
> Đặt tên `id` và biến theo vai trò như `emailInput` hoặc `statusMessage`. Tên rõ giúp nối HTML với JavaScript mà không phải đoán.

Kiểm tra dữ liệu nên đưa phản hồi gần ô nhập, dùng câu dễ hiểu và giữ lại dữ liệu hợp lệ để người dùng sửa. Thuộc tính HTML như `required` và `minlength` tạo lớp kiểm tra thuận tiện. Tuy nhiên, dữ liệu phía trình duyệt không đáng tin tuyệt đối: người dùng có thể tắt JavaScript hoặc tự gửi request khác. Backend phải kiểm tra lại trước khi lưu hay thực hiện nghiệp vụ.

> [!WARNING] Cảnh báo
> Không chèn trực tiếp chuỗi do người dùng nhập vào `innerHTML`. Hiển thị bằng `textContent` để trình duyệt coi đó là văn bản, tránh diễn giải nội dung thành HTML ngoài ý muốn.

Gọi API là công việc bất đồng bộ vì mạng không trả kết quả ngay trong cùng bước xử lý. Promise giúp xử lý kết quả đến sau. Bài này chỉ cần hiểu mối liên hệ; cú pháp bất đồng bộ và API sẽ được học ở các phần sau. Tương tự, mô-đun có ích khi mã được chia theo trách nhiệm, nhưng một bài nhỏ có thể bắt đầu bằng một tệp để dễ quan sát luồng.

> [!NOTE] Ghi chú
> Giỏ hàng có thể tăng giảm số lượng ở giao diện và tính tổng bằng JavaScript. Khi lưu đơn hàng, backend vẫn cần xác minh sản phẩm, giá và quyền của người dùng thay vì tin con số do trình duyệt gửi lên.

## 7. Ví dụ minh họa

Giả sử một trang đăng nhập cần báo lỗi khi email để trống hoặc mật khẩu ngắn hơn 8 ký tự. Ta dùng HTML cho nhãn và ô nhập, JavaScript xử lý sự kiện gửi form:

```html
<form id="loginForm">
  <label for="email">Email</label>
  <input id="email" type="email" required>
  <label for="password">Mật khẩu</label>
  <input id="password" type="password" minlength="8" required>
  <button type="submit">Đăng nhập</button>
  <p id="message" aria-live="polite"></p>
</form>
```

```js
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (email.value.trim() === "") {
    message.textContent = "Vui lòng nhập email.";
    return;
  }

  if (password.value.length < 8) {
    message.textContent = "Mật khẩu cần có ít nhất 8 ký tự.";
    return;
  }

  message.textContent = "Thông tin đã sẵn sàng để gửi.";
});
```

Bước một, lấy tham chiếu đến form, hai ô nhập và vùng thông báo. Bước hai, lắng nghe `submit`, vì form có thể được gửi bằng nút hoặc phím Enter. Bước ba, ngăn tải trang mặc định để kiểm tra tại chỗ. Bước bốn, kiểm tra lần lượt email rồi mật khẩu; gặp lỗi thì cập nhật `textContent` và dừng hàm bằng `return`. Nếu qua kiểm tra, trang báo dữ liệu sẵn sàng. Đây chưa phải đăng nhập thật: bước tiếp theo là gửi dữ liệu đến backend qua API, nơi phải xác thực lại.

## 8. Thực hành

Tạo một form đăng ký nhận tin gồm ô email, nút gửi và vùng thông báo. Khi gửi, ngăn hành vi mặc định; nếu email rỗng thì báo lỗi, còn nếu có nội dung thì báo đã sẵn sàng gửi. Dùng `textContent` để cập nhật thông báo.

- [ ] Tạo form với nhãn gắn đúng ô nhập.
- [ ] Lấy phần tử cần dùng từ DOM.
- [ ] Gắn bộ lắng nghe sự kiện `submit`.
- [ ] Kiểm tra giá trị sau khi gọi `trim()`.
- [ ] Thử cả trường hợp trống và có nội dung.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

HTML:

```html
<form id="subscribeForm">
  <label for="subscriberEmail">Email</label>
  <input id="subscriberEmail" type="email">
  <button type="submit">Đăng ký</button>
  <p id="subscribeMessage" aria-live="polite"></p>
</form>
```

JavaScript:

```js
const form = document.getElementById("subscribeForm");
const email = document.getElementById("subscriberEmail");
const message = document.getElementById("subscribeMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (email.value.trim() === "") {
    message.textContent = "Vui lòng nhập email.";
    return;
  }

  message.textContent = "Thông tin đã sẵn sàng gửi.";
});
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm DOM với tệp HTML** — DOM là cấu trúc đang được trình duyệt biểu diễn khi trang chạy; sửa thuộc tính DOM không tự ghi ngược vào tệp.
- **Nhầm sự kiện với hàm xử lý** — sự kiện là việc xảy ra như click; hàm lắng nghe là mã được chạy để phản hồi.
- **Nhầm kiểm tra form ở trình duyệt với xác thực đầy đủ** — client hỗ trợ trải nghiệm; backend phải kiểm tra lại dữ liệu trước khi xử lý.
- **Nhầm JavaScript với Java** — đây là hai ngôn ngữ riêng, có hệ sinh thái và cách dùng khác nhau.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả DOM bằng cách giải thích trình duyệt làm gì với cấu trúc HTML.
2. Viết lại luồng từ lúc bấm nút đến lúc giao diện đổi nội dung.
3. Nêu một lý do cần kiểm tra dữ liệu ở trình duyệt và một lý do backend vẫn phải kiểm tra.
4. Giải thích ngắn cách vòng lặp, hàm, scope và mô-đun giúp mã giao diện dễ tổ chức.

## 11. Câu hỏi ôn tập

### Câu 1

DOM là gì trong một trang web đang chạy?

A. Mô hình cấu trúc tài liệu mà trình duyệt biểu diễn thành các đối tượng  
B. Một ngôn ngữ backend chỉ chạy khi có cơ sở dữ liệu  
C. Tệp CSS dùng để đặt màu cho toàn bộ phần tử  
D. Bộ lưu trữ tạm thời của mọi request mạng  

**Đáp án:** A. **Giải thích:** DOM biểu diễn cấu trúc trang để JavaScript truy cập và thay đổi; các lựa chọn còn lại mô tả công nghệ hoặc dữ liệu khác.

### Câu 2

Cách nào đăng ký hành vi khi người dùng bấm nút?

A. Gán nội dung nút vào `document`  
B. Gọi `button.addEventListener("click", handler)`  
C. Đặt `scope` thành click  
D. Tạo một Promise cho mọi lần bấm  

**Đáp án:** B. **Giải thích:** `addEventListener` gắn hàm với loại sự kiện click; các lựa chọn khác không đăng ký bộ lắng nghe.

### Câu 3

Vì sao nên dùng `event.preventDefault()` khi tự kiểm tra form trong sự kiện gửi?

A. Để xóa tất cả ô nhập sau mỗi lần gõ  
B. Để biến form thành một mô-đun  
C. Để ngăn hành vi gửi mặc định trong lúc mã kiểm tra và phản hồi  
D. Để xác thực dữ liệu trên backend tự động  

**Đáp án:** C. **Giải thích:** Lệnh ngăn hành vi mặc định như tải hoặc điều hướng trang; nó không gửi dữ liệu hay xác thực ở máy chủ.

### Câu 4

Chọn các nhận định đúng về JavaScript trong web (chọn nhiều).

A. Vòng lặp có thể duyệt danh sách sản phẩm  
B. Hàm giúp chia mã thành phần có thể tái sử dụng  
C. Scope xác định nơi biến có thể được truy cập  
D. JavaScript và Java là cùng một ngôn ngữ  

**Đáp án:** A, B, C. **Giải thích:** Vòng lặp, hàm và scope là các khái niệm JavaScript nền tảng; JavaScript và Java là hai ngôn ngữ khác nhau.

### Câu 5

Đúng hay sai: Kiểm tra biểu mẫu trong trình duyệt có thể thay thế hoàn toàn việc kiểm tra dữ liệu ở backend.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Người dùng có thể thay đổi hoặc bỏ qua kiểm tra phía trình duyệt, nên backend phải xác minh dữ liệu trước khi xử lý.

### Câu 6

Giả sử một trang cần lấy danh sách sản phẩm từ server và hiển thị khi dữ liệu về. Khái niệm nào đại diện cho kết quả bất đồng bộ có thể thành công hoặc thất bại?

A. Scope  
B. DOM  
C. CSS selector  
D. Promise  

**Đáp án:** D. **Giải thích:** Promise biểu diễn kết quả có thể đến sau và dùng `.then()` hoặc `.catch()` để xử lý thành công hay lỗi.

### Câu 7

Nêu sự khác nhau giữa xử lý form ở trình duyệt và xử lý form ở backend.

**Đáp án:** Trình duyệt có thể kiểm tra sớm và hiển thị phản hồi thuận tiện cho người dùng. Backend phải kiểm tra lại dữ liệu và thực hiện xử lý đáng tin cậy như xác thực, nghiệp vụ hoặc lưu trữ.

## 12. Tóm tắt kiến thức

- DOM là mô hình cấu trúc trang trong trình duyệt; JavaScript có thể tìm, đổi, thêm hoặc xóa phần tử.
- Sự kiện như click và submit kích hoạt hàm lắng nghe đã đăng ký bằng `addEventListener`.
- Biểu mẫu kết hợp khả năng kiểm tra HTML với phản hồi JavaScript; backend vẫn phải kiểm tra dữ liệu.
- Vòng lặp, hàm và scope giúp xử lý danh sách, chia nhỏ công việc và quản lý nơi biến được truy cập.
- Promise hỗ trợ kết quả bất đồng bộ; mô-đun chia mã theo trách nhiệm.
- JavaScript chạy trong trình duyệt và có thể chạy phía máy chủ với Node.js.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- DOM, EventTarget, HTML Forms, Promise, JavaScript Modules

## 14. Bài học tiếp theo

Đọc [Ôn tập: Xây dựng giao diện web](./07-on-tap-xay-dung-giao-dien-web.md) để kết nối HTML, CSS và JavaScript qua các bài tập tổng hợp.
