---
id: "react--07"
title: "Ôn tập JavaScript cơ bản và chuẩn bị môi trường thực hành"
description: "Bạn sẽ ôn lại cú pháp JavaScript cần dùng trong React, thực hành kiểm tra kết quả bằng console và chuẩn bị một môi trường làm việc gọn nhẹ."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "javascript", "thuc-hanh"]
objectives:
  - "Giải thích vai trò của môi trường thực hành và bảng điều khiển console."
  - "Nhận diện và vận dụng biến, kiểu dữ liệu, toán tử, điều kiện, vòng lặp và hàm trong ví dụ nhỏ."
  - "So sánh thao tác JavaScript với DOM với cách chuẩn bị dữ liệu cho giao diện React."
  - "Tạo và kiểm tra một đoạn JavaScript ngắn trong dự án có sẵn."
prerequisites:
  - "Tạo và chạy dự án React với CodeSandbox hoặc Vite"
assessment: true
---

# Ôn tập JavaScript cơ bản và chuẩn bị môi trường thực hành

> [!SUMMARY] Tóm tắt nhanh
> Bài này ôn các mảnh JavaScript nền tảng và cách dùng một dự án nhỏ để thử mã, đọc kết quả trong console. Nắm chắc chúng giúp bạn chuẩn bị dữ liệu và logic rõ ràng trước khi chuyển sang component React.

## 1. Tổng quan

React được viết bằng JavaScript, nên việc hiểu biến, kiểu dữ liệu, điều kiện, vòng lặp và hàm giúp bạn đọc cũng như tạo giao diện dễ hơn. Ở giai đoạn này, ta không cần dựng một ứng dụng lớn hay trang trí giao diện phức tạp. Ta cần một nơi có thể viết đoạn mã ngắn, chạy nó và quan sát kết quả. CodeSandbox là một môi trường trực tuyến phù hợp cho việc đó; dự án mẫu có thể đã chứa HTML cơ bản cùng tài nguyên như ảnh hoặc CSS, nhưng chưa có JavaScript. Bài này nối việc khởi tạo dự án với bài tiếp theo về component, props và luồng dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của môi trường thực hành và bảng điều khiển console.
- [ ] Nhận diện và vận dụng biến, kiểu dữ liệu, toán tử, điều kiện, vòng lặp và hàm trong ví dụ nhỏ.
- [ ] So sánh thao tác JavaScript với DOM với cách chuẩn bị dữ liệu cho giao diện React.
- [ ] Tạo và kiểm tra một đoạn JavaScript ngắn trong dự án có sẵn.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Tạo và chạy dự án React với CodeSandbox hoặc Vite](./02-tao-va-chay-du-an-react-voi-codesandbox-hoac-vite.md). Bạn cần biết cách mở dự án và tìm tệp mã nguồn; nếu chưa quen, vẫn có thể theo dõi phần giải thích để ôn lại.

Hai ý cần nhớ:

- JavaScript là ngôn ngữ dùng để biểu diễn dữ liệu và quy tắc xử lý. React dùng JavaScript để mô tả giao diện dựa trên dữ liệu.
- Trình duyệt có **console** (bảng điều khiển), nơi hiển thị thông tin do mã ghi bằng `console.log()` và thông báo lỗi hữu ích khi gỡ lỗi.

## 4. Thử đoán trước

1. Nếu một biến `completed` đang là `false`, điều kiện nào có thể giúp in ra “Cần làm”?
2. Khi lặp qua danh sách công việc, vì sao mỗi phần tử cần được xử lý riêng?
3. Nếu dự án có HTML và CSS nhưng chưa có JavaScript, bạn có thể dùng nó để luyện gì?

## 5. Kiến thức cốt lõi

### 5.1. Môi trường thực hành vừa đủ

**CodeSandbox** là môi trường lập trình trực tuyến cho phép viết, chạy và xem kết quả mã trong trình duyệt. Một dự án mẫu được chuẩn bị sẵn có thể gồm tệp HTML cơ bản và tài nguyên đi kèm như ảnh hoặc CSS, trong khi chưa có mã JavaScript. Liên kết dự án có thể được đính kèm trực tiếp với nội dung học; khi mở, bạn bắt đầu từ môi trường đã thiết lập.

Mục đích chính là thực hành JavaScript và làm quen lại cú pháp cùng logic cơ bản. Viết mã trực tiếp trong dự án, sau đó xem kết quả ở mục “Console” trên thanh bên dưới hoặc bên cạnh màn hình. Các lệnh `console.log()` sẽ đưa giá trị ra đó.

### 5.2. Các mảnh JavaScript cần gọi lại

| Khái niệm | Vai trò | Ví dụ ngắn |
|---|---|---|
| Biến | Gắn tên cho giá trị có thể dùng lại | `const title = "Đọc sách";` |
| Kiểu dữ liệu | Cho biết giá trị là gì | `"Đọc sách"` là chuỗi, `true` là Boolean |
| Toán tử | Tính toán hoặc so sánh giá trị | `2 + 3`, `count > 0` |
| Điều kiện | Chọn nhánh theo một biểu thức đúng/sai | `if (count > 0) { ... }` |
| Vòng lặp | Xử lý lần lượt nhiều giá trị | `for (const item of items) { ... }` |
| Hàm | Gom logic có tên, có thể nhận dữ liệu | `function label(item) { ... }` |

Dùng `const` khi không định gán lại biến, `let` khi cần gán giá trị mới. Chuỗi đặt trong dấu nháy; số là giá trị số; Boolean là `true` hoặc `false`. Mảng biểu diễn danh sách, còn object gom các thuộc tính liên quan vào một giá trị.

### 5.3. Luồng dữ liệu đơn giản

Đoạn mã thường đi từ dữ liệu đầu vào qua logic đến kết quả quan sát được. Một hàm giúp tách quy tắc xử lý khỏi nơi gọi hàm.

```mermaid
flowchart LR
  A["Dữ liệu"] --> B["Điều kiện hoặc hàm"]
  B --> C["Kết quả"]
  C --> D["Console hoặc giao diện"]
```

Khi làm React, dữ liệu và logic sẽ được đưa vào component để mô tả giao diện. Trong bài này, console đủ để kiểm tra suy nghĩ mà chưa phải xây dựng giao diện hoàn chỉnh.

### 5.4. Điều kiện, vòng lặp và hàm

Điều kiện `if` chạy một nhánh khi biểu thức đúng; có thể dùng `else` cho trường hợp còn lại. Vòng lặp `for...of` duyệt từng phần tử của mảng. Hàm nhận tham số, thực hiện logic và thường trả về giá trị bằng `return`.

Ví dụ, với `const tasks = ["Ôn bài", "Thực hành"]`, vòng lặp có thể xử lý từng tên công việc. Nếu ta viết hàm `makeLabel(name)` trả về chuỗi có tiền tố “Việc cần làm: ”, cùng một quy tắc được dùng lại cho mỗi phần tử.

### 5.5. DOM và vị trí của React

**DOM** (mô hình đối tượng tài liệu) là cấu trúc các phần tử HTML mà trình duyệt tạo ra. JavaScript thuần có thể tìm phần tử rồi đổi nội dung hoặc thuộc tính của nó. React thường tổ chức cập nhật giao diện theo dữ liệu và component thay vì để nhiều đoạn mã rải rác tự sửa DOM. Tuy nhiên, hiểu DOM cơ bản vẫn hữu ích khi cần biết trình duyệt hiển thị gì và khi tích hợp với hệ thống bên ngoài.

## 6. Giải thích chi tiết

Khi bắt đầu dự án, hãy xác định mục tiêu nhỏ: thử một biến, kiểm tra một điều kiện, duyệt một mảng hoặc gọi một hàm. Dự án mẫu không nhằm tạo ứng dụng hoàn chỉnh, vì vậy không cần dựng giao diện phức tạp hay thêm chức năng ngoài phạm vi. Một tệp HTML cơ bản và tài nguyên có sẵn đã đủ làm bối cảnh; phần cần tập trung là mã JavaScript và kết quả.

Console giúp kiểm tra từng bước. Chẳng hạn, nếu kết quả không như dự kiến, in giá trị đầu vào trước khi gọi hàm, rồi in giá trị trả về. Nếu console báo lỗi, hãy đọc tên lỗi và vị trí tệp/dòng được chỉ ra. Lỗi thường gặp là quên dấu ngoặc, gọi sai tên biến hoặc dùng biến trước khi khai báo.

> [!TIP] Thử từng bước
> Thêm một thay đổi nhỏ rồi quan sát console. Nếu thêm nhiều ý cùng lúc, khó biết thay đổi nào tạo ra kết quả hoặc lỗi.

> [!WARNING] Đừng nhầm log
> `console.log()` chỉ hiển thị thông tin để kiểm tra. Nó không tự tạo nội dung trên trang web và không thay thế cho giao diện.

**Tương tác với DOM** nghĩa là mã tìm hoặc thay đổi phần tử HTML, ví dụ cập nhật nội dung của một vùng trang. Đây là kỹ năng nền tảng, nhưng khi xây giao diện React, hãy học cách để dữ liệu và component quyết định nội dung. Nếu đồng thời sửa DOM thủ công ở cùng vùng mà React quản lý, trạng thái hiển thị có thể khó theo dõi.

> [!NOTE] Môi trường và mục tiêu
> Dùng CodeSandbox để mở dự án mẫu nhanh trong trình duyệt. Nếu làm với dự án Vite ở máy cá nhân, nguyên tắc vẫn giống nhau: chạy mã, mở console của trình duyệt và kiểm tra từng bước. Hãy chọn công cụ đang dùng trong bài trước.

Cú pháp cơ bản hữu ích vì React không loại bỏ JavaScript. Trong component, bạn vẫn khai báo dữ liệu, viết hàm, dùng biểu thức điều kiện và xử lý mảng. JSX cho phép đặt biểu thức JavaScript trong giao diện, còn cách truyền dữ liệu giữa component sẽ được học ở bài tiếp theo.

## 7. Ví dụ minh họa

Giả sử bạn muốn chuẩn bị danh sách công việc để sau này hiển thị trong một giao diện. Trước hết, ta phân loại trạng thái hoàn thành và tạo nhãn dễ đọc.

```javascript
const tasks = [
  { name: "Ôn biến và kiểu dữ liệu", completed: true },
  { name: "Thử vòng lặp", completed: false }
];

function getLabel(task) {
  if (task.completed) {
    return task.name + " — đã xong";
  }
  return task.name + " — cần làm";
}

for (const task of tasks) {
  console.log(getLabel(task));
}
```

Các bước:

1. `tasks` là một mảng gồm hai object. Mỗi object có `name` là chuỗi và `completed` là Boolean.
2. Hàm `getLabel` nhận một object `task*. Điều kiện chọn nhãn dựa trên `task.completed`.
3. Vòng lặp lấy từng object trong mảng, gọi hàm rồi ghi kết quả bằng `console.log()`.
4. Mở Console trong CodeSandbox để xem hai dòng kết quả. Dữ liệu và quy tắc đã sẵn sàng để sau này được dùng trong giao diện React.

## 8. Thực hành

Tạo đoạn mã trong dự án đang dùng. Khai báo mảng có ba công việc giả định, mỗi công việc gồm tên và trạng thái hoàn thành. Viết hàm trả về chuỗi “đã xong” hoặc “cần làm”, duyệt mảng, rồi in từng chuỗi ra console. Không cần tạo ứng dụng hoàn chỉnh hay chỉnh giao diện.

- [ ] Mỗi công việc là một object có tên và trạng thái Boolean.
- [ ] Hàm nhận một công việc và trả về nhãn.
- [ ] Vòng lặp xử lý lần lượt mọi công việc.
- [ ] Console hiển thị một kết quả cho mỗi công việc.
- [ ] Thử đổi một trạng thái và quan sát nhãn tương ứng thay đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```javascript
const tasks = [
  { name: "Đọc ghi chú", completed: true },
  { name: "Viết hàm", completed: false },
  { name: "Kiểm tra console", completed: false }
];

function getLabel(task) {
  return task.name + (task.completed ? " — đã xong" : " — cần làm");
}

for (const task of tasks) {
  console.log(getLabel(task));
}
```

Toán tử điều kiện chọn một trong hai chuỗi dựa trên Boolean. Vòng lặp gọi cùng một hàm cho từng object, nên khi đổi `completed`, nhãn tương ứng cũng đổi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm biến với giá trị** — `tasks` là tên biến; mảng trong nó là giá trị được tham chiếu.
- **Nhầm `=` với `===`** — `=` gán giá trị; `===` so sánh nghiêm ngặt hai giá trị.
- **Nhầm console với giao diện** — log chỉ hiện trong công cụ phát triển, không tự hiển thị trên trang.
- **Nhầm vòng lặp với hàm** — vòng lặp quyết định lặp qua các phần tử; hàm mô tả logic có thể gọi lại.

## 10. Giải thích bằng lời của bạn

1. Vì sao một dự án có sẵn HTML/CSS nhưng chưa có JavaScript vẫn hữu ích để luyện tập?
2. Console giúp bạn kiểm tra đoạn mã như thế nào?
3. Hãy giải thích quan hệ giữa mảng, vòng lặp và hàm trong ví dụ công việc.
4. Vì sao cần hiểu DOM khi học React, và React thay đổi cách tổ chức cập nhật giao diện ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của dự án mẫu CodeSandbox trong phần thực hành là gì?

A. Tập viết JavaScript và kiểm tra logic bằng console.  
B. Hoàn thiện một sản phẩm có nhiều trang và phân quyền.  
C. Thay thế mọi công cụ phát triển trong các dự án sau.  
D. Tạo bộ tài nguyên ảnh và CSS mới cho ứng dụng.  

**Đáp án:** A. **Giải thích:** Dự án dùng để luyện cú pháp và logic cơ bản, quan sát kết quả trong console; không đặt mục tiêu xây ứng dụng lớn.

### Câu 2

Trong trình duyệt, nơi nào hiển thị kết quả từ `console.log()`?

A. Thanh địa chỉ của trình duyệt.  
B. Mục Console trong công cụ phát triển hoặc bảng điều khiển của môi trường.  
C. Tệp CSS đang được mở.  
D. Phần tử HTML được chọn gần nhất.  

**Đáp án:** B. **Giải thích:** `console.log()` gửi thông tin đến console, không tự ghi vào thanh địa chỉ, CSS hay phần tử trang.

### Câu 3

Với một mảng công việc, cách nào phù hợp để áp dụng cùng một hàm lên từng công việc?

A. Khai báo lại toàn bộ mảng bên trong CSS.  
B. Chỉ gọi hàm một lần mà không truyền dữ liệu.  
C. Dùng vòng lặp để lấy từng phần tử và gọi hàm.  
D. Đổi tên console thành tên của từng công việc.  

**Đáp án:** C. **Giải thích:** Vòng lặp duyệt các phần tử; mỗi phần tử có thể truyền vào hàm để xử lý cùng một quy tắc.

### Câu 4

Một dự án mẫu có thể gồm những gì khi mở để thực hành?

A. Chỉ có một ứng dụng React hoàn chỉnh, không có tài nguyên tĩnh.  
B. Cơ sở dữ liệu, máy chủ API và hệ thống đăng nhập đã triển khai.  
C. Chỉ có đoạn JavaScript đã viết sẵn, không có HTML.  
D. HTML cơ bản và tài nguyên như ảnh hoặc CSS, nhưng chưa có JavaScript.  

**Đáp án:** D. **Giải thích:** Dự án được mô tả có HTML cơ bản và một số tài nguyên đi kèm, hiện chưa có mã JavaScript.

### Câu 5

Đâu là những việc phù hợp khi ôn JavaScript trong dự án nhỏ? (chọn nhiều)

A. Khai báo biến và quan sát kiểu dữ liệu của giá trị.  
B. Thử điều kiện và vòng lặp trên danh sách ngắn.  
C. Dựng ứng dụng hoàn chỉnh có nhiều chức năng phức tạp.  
D. Viết hàm nhỏ rồi kiểm tra kết quả trong console.  

**Đáp án:** A, B, D. **Giải thích:** Biến, kiểu dữ liệu, điều kiện, vòng lặp, hàm và console đều thuộc mục tiêu ôn tập. Dự án không nhằm xây sản phẩm lớn.

### Câu 6

Đúng hay sai: JavaScript thuần có thể tương tác với DOM, còn React tổ chức giao diện chủ yếu dựa trên dữ liệu và component.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** JavaScript có thể tìm và sửa phần tử DOM. React thường để component mô tả giao diện từ dữ liệu thay vì sửa DOM rải rác.

### Câu 7

Vì sao việc ôn biến, kiểu dữ liệu, điều kiện, vòng lặp và hàm lại hữu ích trước khi tiếp tục học React?

**Đáp án:** React được xây dựng trên JavaScript, nên các khái niệm này giúp biểu diễn dữ liệu, xử lý logic và hiểu cách component tạo giao diện. Chúng cũng giúp kiểm tra lỗi và kết quả từng bước.

## 12. Tóm tắt kiến thức

- CodeSandbox cho phép viết, chạy và xem mã trong trình duyệt; dự án mẫu có thể mở sẵn HTML và tài nguyên nhưng chưa có JavaScript.
- Mục tiêu dự án nhỏ là ôn JavaScript, không phải làm ứng dụng hoàn chỉnh hoặc giao diện phức tạp.
- Console hiển thị thông tin từ `console.log()` và hỗ trợ kiểm tra logic.
- Biến, kiểu dữ liệu, toán tử, điều kiện, vòng lặp và hàm là những nền tảng cần dùng khi làm React.
- JavaScript có thể tương tác với DOM; React tổ chức cập nhật giao diện quanh dữ liệu và component.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: ReactJS: Từ nền tảng đến ứng dụng frontend
- JavaScript: biến, kiểu dữ liệu, điều kiện, vòng lặp, hàm và DOM

## 14. Bài học tiếp theo

Tiếp tục với [Component, props và luồng dữ liệu](./04-component-props-va-luong-du-lieu.md) để biết cách chia giao diện thành component và truyền dữ liệu giữa chúng.
