---
id: "webdev--09"
title: "JavaScript trên trình duyệt: cú pháp, biến và kiểu dữ liệu"
description: "Giải thích vai trò của JavaScript trên trình duyệt và vận dụng cú pháp, biến, kiểu dữ liệu, toán tử, điều kiện cùng vòng lặp cơ bản."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "javascript", "bien", "kieu-du-lieu"]
objectives:
  - "Giải thích vai trò của JavaScript trong bộ ba HTML, CSS và JavaScript."
  - "So sánh let, const và var, đồng thời chọn cách khai báo phù hợp."
  - "Nhận diện và vận dụng các kiểu dữ liệu, toán tử và biểu thức cơ bản."
  - "Viết câu lệnh điều kiện và vòng lặp đơn giản theo dữ liệu đầu vào."
prerequisites:
  - "CSS: bố cục, responsive và hoàn thiện giao diện"
assessment: true
---

# JavaScript trên trình duyệt: cú pháp, biến và kiểu dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> JavaScript giúp trang web phản hồi hành động, cập nhật nội dung và xử lý logic. Bài này xây nền cú pháp, biến và dữ liệu trước khi chuyển sang DOM và sự kiện.

## 1. Tổng quan
HTML tạo cấu trúc, CSS định hình giao diện, còn JavaScript quyết định trang phản ứng thế nào. Trình duyệt có thể chạy JavaScript để kiểm tra dữ liệu, thay đổi nội dung hoặc điều khiển phương tiện. Trong khóa học, đây là bước chuyển từ hoàn thiện giao diện sang thêm hành vi cho giao diện. Các kiến thức về biến và kiểu dữ liệu cũng sẽ hữu ích khi học JavaScript ở backend với Node.js.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của JavaScript trong bộ ba HTML, CSS và JavaScript.
- [ ] So sánh `let`, `const` và `var`, đồng thời chọn cách khai báo phù hợp.
- [ ] Nhận diện và vận dụng các kiểu dữ liệu, toán tử và biểu thức cơ bản.
- [ ] Viết câu lệnh điều kiện và vòng lặp đơn giản theo dữ liệu đầu vào.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [CSS: bố cục, responsive và hoàn thiện giao diện](./04-css-bo-cuc-responsive-va-hoan-thien-giao-dien.md). Hãy nhớ HTML cung cấp phần tử như nút và biểu mẫu, còn CSS quy định cách chúng hiển thị. JavaScript sẽ bổ sung hành vi cho các phần tử đó.

## 4. Thử đoán trước
1. Nếu một nút cần mở menu khi được bấm, phần nào tạo nút và phần nào định nghĩa phản ứng?
2. Khi nào một giá trị như số lượng sản phẩm nên được khai báo bằng `let`?
3. `null` và `undefined` có cùng ý nghĩa không?

## 5. Kiến thức cốt lõi

### 5.1. JavaScript và vai trò trên web
**JavaScript** là ngôn ngữ lập trình được dùng phổ biến để thêm tương tác và logic cho website. Nó có thể phản hồi cú nhấp chuột, thao tác bàn phím, kéo thả, cuộn trang, di chuột và gửi biểu mẫu. JavaScript cũng có thể kiểm tra dữ liệu nhập, hiện thông báo, cập nhật số lượng sản phẩm, tải danh sách từ API, đổi ảnh, chạy animation hoặc điều khiển video và âm thanh.

Cách nhớ bộ ba:

| Công nghệ | Vai trò | Ví dụ |
|---|---|---|
| HTML | Cấu trúc nội dung | Tiêu đề, đoạn văn, nút, ảnh, biểu mẫu |
| CSS | Giao diện | Màu sắc, phông chữ, bố cục, khoảng cách |
| JavaScript | Hành vi và logic | Bấm nút thì mở menu, kiểm tra biểu mẫu |

JavaScript giúp nội dung thay đổi mà không cần tải lại toàn bộ trang trong nhiều trường hợp. Nó được dùng rộng rãi trong các ứng dụng web như Gmail, Facebook, YouTube, bảng quản trị và ứng dụng học trực tuyến. JavaScript không chỉ chạy ở frontend; Node.js cho phép dùng ngôn ngữ này ở backend.

### 5.2. JavaScript chạy trong trình duyệt
Trình duyệt đọc HTML, áp dụng CSS và thực thi JavaScript. Mã có thể nằm trong thẻ `<script>` của HTML hoặc trong tệp `.js` riêng. Trong bài thực hành thật, tách mã ra tệp riêng thường giúp dễ tổ chức hơn.

```javascript
alert("Xin chào!");
```

`alert` mở hộp thoại thông báo. JavaScript trên trình duyệt có thể đọc và thay đổi nội dung trang, thay đổi kiểu hiển thị, lắng nghe hành động người dùng, gọi API và cập nhật giao diện. Những thao tác với cây phần tử trang sẽ được học kỹ trong JavaScript: DOM, sự kiện, biểu mẫu và tương tác.

### 5.3. Biến và cách khai báo
**Biến** là tên gắn với một giá trị mà chương trình cần sử dụng, chẳng hạn tên người dùng, tuổi, số sản phẩm hoặc trạng thái đăng nhập.

```javascript
let name = "An";
let age = 25;
const country = "Việt Nam";
```

`name` chứa chuỗi An, `age` chứa số 25 và `country` chứa chuỗi Việt Nam. `let` cho phép gán lại biến; `const` không cho phép gán lại biến sau khi khởi tạo. Với `const` đang trỏ đến object hoặc array, nội dung bên trong vẫn có thể thay đổi; điều không được phép là gán biến sang object hoặc array khác. `var` là cách khai báo cũ, có phạm vi hoạt động khác `let` và `const`; trong mã hiện đại thường ưu tiên `const`, rồi dùng `let` khi cần gán lại.

```javascript
let score = 10;
score = 20;
const pi = 3.14;
```

### 5.4. Kiểu dữ liệu
**Kiểu dữ liệu** mô tả loại giá trị mà chương trình đang xử lý. Một số kiểu thường gặp:

| Kiểu | Ý nghĩa | Ví dụ |
|---|---|---|
| `String` | Văn bản | `"Xin chào"` |
| `Number` | Số | `500000`, `3.14` |
| `Boolean` | Đúng hoặc sai | `true`, `false` |
| `null` | Giá trị rỗng được chủ động đặt | `null` |
| `undefined` | Chưa có giá trị được gán | `let result;` |
| `Object` | Nhóm thông tin có liên quan | `{ name: "An", age: 25 }` |
| `Array` | Danh sách giá trị | `["red", "green", "blue"]` |

```javascript
let message = "Xin chào";
let price = 500000;
let isLoggedIn = true;
let selectedUser = null;
let result;
const user = { name: "An", age: 25 };
const colors = ["red", "green", "blue"];
```

`null` thường diễn tả rằng hiện không chọn người dùng nào; `undefined` thường cho thấy biến chưa được gán giá trị. Trong JavaScript, `typeof null` trả về `"object"` vì một đặc điểm lịch sử của ngôn ngữ, nhưng `null` không phải object để dùng như một đối tượng thông thường.

### 5.5. Toán tử, biểu thức và rẽ nhánh
**Toán tử** tạo phép tính hoặc phép so sánh; **biểu thức** kết hợp giá trị và toán tử để tạo ra một giá trị mới.

```javascript
const a = 10;
const b = 5;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(10 > 5);
console.log(10 === 10);
console.log(10 !== 5);
```

Các toán tử `+`, `-`, `*`, `/` lần lượt cộng, trừ, nhân, chia. `>`, `===`, `!==` lần lượt kiểm tra lớn hơn, bằng nghiêm ngặt và khác nghiêm ngặt. Nên dùng `===` để so sánh cả giá trị lẫn kiểu dữ liệu. Toán tử logic `&&` chỉ cho kết quả đúng khi cả hai điều kiện đều đúng.

**Câu lệnh điều kiện** chọn nhánh chạy dựa trên dữ liệu:

```javascript
const age = 16;
if (age >= 18) {
  console.log("Được phép vào");
} else {
  console.log("Chưa đủ tuổi");
}
```

Điều kiện giúp quyết định hiển thị gì, làm gì và phản hồi thế nào. Chẳng hạn, `if (age >= 18)` kiểm tra ngưỡng tuổi trước khi chọn thông báo.

### 5.6. Vòng lặp và các chủ đề JavaScript tiếp theo
**Vòng lặp** thực hiện lại một hành động nhiều lần, hữu ích khi cần xử lý từng phần tử trong danh sách. Ví dụ minh họa: để đọc lần lượt danh sách màu, ta có thể dùng `for...of`:

```javascript
const colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log(color);
}
```

Các khái niệm nền tảng khác trong hành trình JavaScript gồm hàm, DOM, promises và modules. Bài này tập trung vào cú pháp, biến và dữ liệu; các khái niệm kia sẽ được học khi cần tạo hành vi trang và tổ chức ứng dụng.

## 6. Giải thích chi tiết
Trình duyệt tạo bối cảnh để JavaScript tương tác với người dùng. Khi người dùng nhấn nút, nhập bàn phím, kéo thả, cuộn, di chuột hoặc gửi biểu mẫu, mã có thể phản hồi. Khi cần thay đổi nội dung, JavaScript cập nhật giao diện; khi cần dữ liệu mới, mã có thể gọi API. JavaScript cũng điều khiển video, audio, hình ảnh, trình chiếu và animation. Làm tốt các việc này có thể khiến trải nghiệm phản hồi nhanh, mượt và gần với ứng dụng hơn, dù cảm nhận thực tế còn phụ thuộc cách xây dựng trang và mạng.

> [!TIP] Chọn khai báo
> Bắt đầu với `const` nếu không định gán lại biến. Chuyển sang `let` khi giá trị cần thay đổi, chẳng hạn số lượng sản phẩm tăng sau mỗi lần bấm. Tránh `var` trong mã mới để quy tắc phạm vi dễ dự đoán hơn.

> [!WARNING] So sánh giá trị
> `===` phân biệt kiểu dữ liệu: số `10` không bằng chuỗi `"10"` khi so sánh nghiêm ngặt. Tránh dựa vào ép kiểu ngầm nếu chưa hiểu rõ quy tắc.

> [!NOTE] Object và array
> `const user` ngăn việc gán `user` sang object khác, nhưng vẫn có thể cập nhật thuộc tính của object đó. Tương tự, một array khai báo bằng `const` vẫn có thể thêm hoặc sửa phần tử.

Phân biệt giá trị thiếu cũng giúp phát hiện trạng thái rõ ràng. `let result;` tạo biến có giá trị `undefined`; `let selectedUser = null;` thể hiện chủ ý rằng hiện chưa chọn người dùng. Đặt tên biến gợi đúng ý nghĩa giúp mã dễ đọc hơn.

## 7. Ví dụ minh họa
Giả sử trang bán hàng cần theo dõi số món trong giỏ và chỉ hiện thông báo thêm món nếu người dùng đã đăng nhập.

```javascript
let itemCount = 0;
const isLoggedIn = true;
const isAdmin = false;

itemCount = itemCount + 1;
const canAddItem = isLoggedIn && itemCount > 0;

if (canAddItem) {
  console.log(`Giỏ hàng có ${itemCount} món`);
} else {
  console.log("Vui lòng đăng nhập để tiếp tục");
}
```

Bước đầu, `itemCount` dùng `let` vì số lượng sẽ được cập nhật; `isLoggedIn` và `isAdmin` là giá trị Boolean, còn các giá trị trạng thái cố định trong ví dụ dùng `const`. Tiếp theo, phép cộng tăng số lượng từ 0 lên 1. Biểu thức `isLoggedIn && itemCount > 0` kiểm tra đồng thời trạng thái đăng nhập và số món. Vì cả hai điều kiện đúng trong dữ liệu ví dụ, nhánh `if` được chọn. Biến `isAdmin` chưa tham gia quyết định; nó minh họa một trạng thái Boolean khác thường gặp trong ứng dụng.

## 8. Thực hành
Tạo đoạn mã mô phỏng kiểm tra một mặt hàng: khai báo giá trị mặt hàng, số lượng và trạng thái còn hàng; tính tổng bằng phép nhân; nếu còn hàng và số lượng lớn hơn 0 thì in thông báo phù hợp, nếu không thì in thông báo không thể đặt. Sau đó lặp qua danh sách ba màu và in từng màu.

- [ ] Dùng `const` cho giá trị không gán lại và `let` cho giá trị có cập nhật.
- [ ] Tạo một object mô tả mặt hàng, gồm tên và giá.
- [ ] Dùng Boolean cùng `&&` trong điều kiện.
- [ ] Dùng vòng lặp xử lý danh sách màu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```javascript
const item = { name: "Sổ tay", price: 500000 };
let quantity = 2;
const inStock = true;
const total = item.price * quantity;

if (inStock && quantity > 0) {
  console.log(`${item.name}: ${total}`);
} else {
  console.log("Không thể đặt mặt hàng này");
}

const colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log(color);
}
```

`item` gom tên và giá thành object; `total` là biểu thức nhân giá với số lượng. Điều kiện chỉ cho phép nhánh đặt hàng khi hàng còn và số lượng dương. Vòng lặp xử lý mỗi màu một lần.
</details>

## 9. Những lỗi thường gặp
- **Nhầm `const` với dữ liệu bất biến** — `const` chặn gán lại biến, không tự đóng băng thuộc tính object hay phần tử array.
- **Nhầm `null` với `undefined`** — `null` thường là rỗng có chủ ý; `undefined` thường là chưa được gán.
- **Nhầm `==` với `===`** — `===` so sánh không ép kiểu, phù hợp hơn khi mới học.
- **Nhầm HTML/CSS với JavaScript** — HTML tạo phần tử, CSS trình bày, JavaScript xử lý hành vi và logic.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bằng một ví dụ cách HTML, CSS và JavaScript phối hợp trên một nút.
2. Vì sao nên dùng `const` mặc định và chỉ dùng `let` khi cần gán lại?
3. Hãy tự đặt một tình huống phân biệt `null` với `undefined`.
4. Mô tả cách điều kiện và vòng lặp giúp chương trình xử lý dữ liệu.

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò chính của JavaScript trong bộ ba công nghệ web là gì?

A. Tạo hành vi và xử lý logic cho trang  
B. Khai báo cấu trúc tiêu đề và biểu mẫu  
C. Quy định màu sắc, khoảng cách và phông chữ  
D. Lưu trữ vĩnh viễn mọi dữ liệu website  

**Đáp án:** A. **Giải thích:** JavaScript điều khiển phản ứng và logic; HTML tạo cấu trúc, CSS trình bày, còn lưu trữ vĩnh viễn cần cơ chế khác.

### Câu 2
Khai báo nào phù hợp khi biến `count` sẽ được gán lại sau mỗi lần người dùng thêm sản phẩm?

A. `const count = 0;` rồi gán lại trực tiếp  
B. `let count = 0;` rồi cập nhật khi cần  
C. `null count = 0;` vì null là biến thay đổi  
D. `undefined count = 0;` vì undefined là kiểu khai báo  

**Đáp án:** B. **Giải thích:** `let` cho phép gán lại; `const` không cho gán lại, còn `null` và `undefined` không phải từ khóa khai báo biến.

### Câu 3
Giá trị nào là Boolean?

A. `"true"`, vì chữ nằm trong dấu nháy  
B. `25`, vì đây là số nguyên  
C. `true`, vì đây là giá trị logic  
D. `null`, vì đây là trạng thái rỗng  

**Đáp án:** C. **Giải thích:** `true` là giá trị Boolean; chuỗi có dấu nháy là String, 25 là Number và null biểu thị rỗng có chủ ý.

### Câu 4
Toán tử nào kiểm tra bằng nhau mà không ép kiểu?

A. `=`  
B. `==`  
C. `=>`  
D. `===`  

**Đáp án:** D. **Giải thích:** `===` so sánh nghiêm ngặt; `=` là phép gán, `==` có thể ép kiểu, còn `=>` thường dùng trong cú pháp hàm mũi tên.

### Câu 5
Đúng hay sai: Câu nào sau đây là nhận định đúng? Đúng hay sai: `const colors = ["red"];` khiến không thể thêm phần tử vào array `colors`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `const` không cho gán `colors` sang array khác, nhưng bản thân array vẫn có thể thay đổi nội dung.

### Câu 6
Chọn nhiều kiểu dữ liệu thường dùng để lưu nhóm hoặc danh sách giá trị.

A. Object  
B. Boolean  
C. Array  
D. Number  

**Đáp án:** A, C. **Giải thích:** Object nhóm các thuộc tính liên quan; Array lưu danh sách. Boolean biểu diễn đúng/sai, Number biểu diễn số.

### Câu 7
Giả sử một trang cần in lần lượt ba màu trong array. Cấu trúc nào phù hợp nhất?

A. `if`, vì nó tự lặp qua mọi phần tử  
B. `alert`, vì hộp thoại duyệt danh sách  
C. Vòng lặp, vì nó thực hiện thao tác nhiều lần  
D. `const`, vì khai báo biến sẽ in danh sách  

**Đáp án:** C. **Giải thích:** Vòng lặp có thể thực hiện thao tác với từng phần tử; `if` chỉ rẽ nhánh, `alert` hiện hộp thoại và `const` khai báo biến.

### Câu 8
Hãy nêu điểm khác nhau giữa `null` và `undefined`, kèm một ví dụ ngắn cho mỗi loại.

**Đáp án:** `null` thường biểu thị giá trị rỗng được chủ động đặt, như `let selectedUser = null;`. `undefined` thường xuất hiện khi biến chưa được gán, như `let result;`.

## 12. Tóm tắt kiến thức
- JavaScript tạo tương tác, nội dung động, logic và điều khiển multimedia trên web; Node.js giúp dùng JavaScript ở backend.
- HTML là cấu trúc, CSS là giao diện, JavaScript là hành vi.
- Ưu tiên `const`, dùng `let` khi cần gán lại; `var` là cách khai báo cũ hơn.
- String, Number, Boolean, null, undefined, Object và Array là các kiểu dữ liệu cơ bản cần nhận biết.
- Toán tử tạo biểu thức; điều kiện rẽ nhánh và vòng lặp lặp lại thao tác.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- JavaScript Guide

## 14. Bài học tiếp theo
Tiếp tục với [JavaScript: DOM, sự kiện, biểu mẫu và tương tác](./06-javascript-dom-su-kien-bieu-mau-va-tuong-tac.md) để học cách gắn logic với phần tử và hành động thật trên trang.
