---
id: "react--03"
title: "Ôn tập JavaScript hiện đại cho React"
description: "Ôn và vận dụng các cú pháp JavaScript hiện đại thường dùng để đọc, biến đổi dữ liệu và tổ chức mã trong component React."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "javascript", "es6"]
objectives:
  - "Giải thích vai trò của let, const và các kiểu dữ liệu thường gặp trong giao diện."
  - "Vận dụng hàm mũi tên, destructuring, spread và template literal trong ví dụ."
  - "So sánh map và filter khi biến đổi mảng dữ liệu."
  - "Viết import và export để chia mã thành module."
prerequisites:
  - "React và JavaScript thuần: cấu trúc, cập nhật DOM và khả năng bảo trì"
assessment: true
---

# Ôn tập JavaScript hiện đại cho React

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại cú pháp JavaScript hiện đại giúp mô tả dữ liệu và xử lý danh sách gọn, rõ trong component React. Nắm chắc chúng giúp bạn đọc JSX và chuẩn bị cho các bài về trạng thái, props và kết xuất danh sách.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

React là thư viện JavaScript, nên component React vẫn dùng các quy tắc và cú pháp JavaScript. Trước khi học sâu hơn về JSX, trạng thái và danh sách, bạn cần đọc được cách khai báo biến, viết hàm, lấy dữ liệu từ object và biến đổi mảng. Bài này tập trung vào những mẫu cú pháp xuất hiện thường xuyên trong component. Đây là phần nối giữa tư duy giao diện ở bài trước và việc xây dựng ứng dụng ở các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của let, const và các kiểu dữ liệu thường gặp trong giao diện.
- [ ] Vận dụng hàm mũi tên, destructuring, spread và template literal trong ví dụ.
- [ ] So sánh map và filter khi biến đổi mảng dữ liệu.
- [ ] Viết import và export để chia mã thành module.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [React và JavaScript thuần: cấu trúc, cập nhật DOM và khả năng bảo trì](./02-react-va-javascript-thuan-cau-truc-cap-nhat-dom-va.md). Bài đó đặt JavaScript thuần cạnh React và nêu vì sao cập nhật giao diện thủ công trở nên rườm rà khi ứng dụng có nhiều phần.

Cần nhớ biến lưu giá trị để dùng lại; mảng là danh sách có thứ tự; object gom các thuộc tính liên quan. Hàm nhận dữ liệu đầu vào và có thể trả về kết quả.

## 4. Thử đoán trước

1. Nếu một biến sẽ được gán lại sau khi người dùng thao tác, nên khai báo bằng const hay let?
2. Khi cần tạo một mảng mới chỉ gồm các phim đang chiếu, nên nghĩ đến map hay filter?
3. Destructuring giúp gì khi component nhận một object props?

## 5. Kiến thức cốt lõi

### 5.1. let, const và kiểu dữ liệu

**let** (khai báo biến có thể gán lại) phù hợp khi giá trị biến sẽ thay đổi. **const** (khai báo ràng buộc không gán lại) nên là lựa chọn mặc định khi tên biến không cần trỏ sang giá trị khác.

```js
let selectedTab = "movies";
selectedTab = "series";

const pageTitle = "Danh mục";
```

const không làm object hay mảng trở thành bất biến. Nó chỉ ngăn gán lại biến:

```js
const tabs = ["Movies"];
tabs.push("Series"); // Hợp lệ: nội dung mảng đổi
// tabs = [];        // Không hợp lệ: gán lại biến
```

Các kiểu thường gặp gồm string (chuỗi), number (số), boolean (đúng/sai), undefined (chưa có giá trị gán), null (cố ý không có giá trị), object và array (mảng, một dạng object). Trong giao diện, một phim có thể là object, tên phim là string, điểm đánh giá là number, còn cờ đã lưu là boolean.

### 5.2. Hàm mũi tên và template literal

**Arrow function** (hàm mũi tên) viết hàm ngắn bằng dấu `=>`. Nó thường được dùng cho callback trong xử lý mảng và hàm sự kiện. **Template literal** (chuỗi mẫu) dùng dấu huyền ngược và `${}` để chèn biểu thức.

```js
const getLabel = (title) => `Phim: ${title}`;
const isPopular = (rating) => rating >= 8;
```

Nếu thân hàm là một biểu thức đơn, có thể bỏ ngoặc nhọn và return. Khi có nhiều câu lệnh, dùng ngoặc nhọn và return rõ ràng.

### 5.3. Destructuring và spread

**Destructuring** (giải cấu trúc) lấy thuộc tính object hoặc phần tử mảng ra biến. **Spread** (toán tử trải) với ba dấu chấm mở rộng các phần tử hoặc thuộc tính vào cấu trúc mới.

```js
const movie = { id: 7, title: "Hành trình", year: 2024 };
const { id, title } = movie;
const updatedMovie = { ...movie, title: "Hành trình mới" };
const titles = ["Mây", "Biển"];
const allTitles = [...titles, "Rừng"];
```

Spread object ở đây sao chép nông: thuộc tính cấp cao nhất được đưa sang object mới, còn object lồng nhau vẫn có thể được dùng chung. Trong React, tạo object hoặc mảng mới khi cần cập nhật dữ liệu thường giúp luồng thay đổi dễ theo dõi.

### 5.4. map, filter và module

**map** (ánh xạ) biến đổi từng phần tử và tạo mảng kết quả cùng số phần tử. **filter** (lọc) giữ lại phần tử thỏa điều kiện. **Module** (mô-đun) là tệp có thể xuất và nhập các giá trị.

| Cú pháp | Kết quả | Ví dụ sử dụng |
|---|---|---|
| map | Mảng mới, mỗi phần tử được biến đổi | Tạo nhãn từ danh sách phim |
| filter | Mảng mới gồm phần tử đạt điều kiện | Chỉ giữ phim đang chiếu |
| export / import | Chia sẻ giá trị giữa các tệp | Tách dữ liệu hoặc hàm tiện ích |

```js
export const movies = [{ id: 1, title: "Mây", nowShowing: true }];
export default function formatTitle(title) {
  return `Phim: ${title}`;
}
```

```js
import formatTitle, { movies } from "./movies.js";
```

Export có tên được nhập bằng đúng tên trong dấu ngoặc nhọn; default export được nhập với tên do bên nhập chọn.

## 6. Giải thích chi tiết

Component thường nhận dữ liệu rồi tạo giao diện từ dữ liệu đó. JavaScript hiện đại giúp thể hiện từng bước: destructuring lấy trường cần dùng, filter chọn phần tử, map đổi phần tử thành nội dung hiển thị. Các thao tác này không tự sửa mảng gốc; chúng trả về mảng mới.

Sơ đồ luồng dữ liệu:

```mermaid
flowchart LR
  A["Mảng phim"] --> B["filter chọn phim"]
  B --> C["map tạo dữ liệu hiển thị"]
  C --> D["Component biểu diễn"]
```

Giả sử mảng có hai phim, một phim đang chiếu và một phim chưa chiếu. filter giữ lại phim đầu; map có thể tạo chuỗi nhãn từ phim đó. Trong JSX, kết quả map thường được dùng để kết xuất danh sách; chi tiết JSX và key sẽ được học ở bài về JSX và useState.

> [!TIP] Mẹo
> Hãy chọn tên biến diễn tả ý nghĩa như visibleMovies thay vì x. Khi đọc chuỗi filter rồi map, tên rõ ràng giúp thấy ngay dữ liệu đang đi qua những bước nào.

> [!WARNING] Cảnh báo
> Đừng nhầm const với “nội dung không thể đổi”. Với mảng và object, const chỉ khóa việc gán lại biến; phương thức như push vẫn có thể đổi mảng hiện tại. Khi cập nhật dữ liệu dùng trong giao diện, ưu tiên tạo giá trị mới thay vì sửa trực tiếp cấu trúc đang dùng.

Callback của map và filter nên trả về giá trị hoặc điều kiện đúng kiểu. Viết `items.map(item => { item.title })` sẽ không trả về title vì thân hàm có ngoặc nhọn mà thiếu return. Có thể viết `items.map(item => item.title)` hoặc thêm return trong thân hàm.

## 7. Ví dụ minh họa

Giả sử một component cần hiển thị danh sách phim đang chiếu với nhãn “Phim: tên”.

1. Khai báo dữ liệu dưới dạng mảng object. Mỗi object có id, title và nowShowing.
2. Dùng filter để giữ phim có nowShowing bằng true.
3. Dùng map để chuyển mỗi object thành object hiển thị có id và label. Template literal tạo label.
4. Destructuring lấy title và nowShowing trong callback, còn spread có thể dùng khi tạo object cập nhật mà giữ các trường khác.
5. Tách dữ liệu ra tệp riêng bằng export và import khi ứng dụng lớn hơn.

```js
const movies = [
  { id: 1, title: "Mây", nowShowing: true },
  { id: 2, title: "Biển", nowShowing: false }
];

const visibleMovies = movies
  .filter(({ nowShowing }) => nowShowing)
  .map(({ id, title }) => ({
    id,
    label: `Phim: ${title}`
  }));
```

Lý do dùng filter trước map là yêu cầu vừa chọn phim đang chiếu, vừa đổi cách biểu diễn. visibleMovies là mảng mới, còn movies giữ nguyên dữ liệu ban đầu.

## 8. Thực hành

Tự viết đoạn JavaScript cho danh sách ba quyển sách. Mỗi object có id, title và available. Tạo mảng mới chỉ gồm sách available, rồi chuyển mỗi phần tử thành object có id và label theo mẫu “Sách: tên”. Hãy dùng const, filter, map, destructuring và template literal.

- [ ] Khai báo mảng dữ liệu gốc bằng const.
- [ ] Dùng filter để chọn sách còn sẵn.
- [ ] Dùng map để tạo object kết quả mới.
- [ ] Kiểm tra mảng gốc không bị thay đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```js
const books = [
  { id: 1, title: "Vườn nhỏ", available: true },
  { id: 2, title: "Con đường", available: false },
  { id: 3, title: "Bầu trời", available: true }
];

const availableBooks = books
  .filter(({ available }) => available)
  .map(({ id, title }) => ({
    id,
    label: `Sách: ${title}`
  }));
```

filter chọn sách còn sẵn. map tạo object mới gồm mã và nhãn; dữ liệu đầu vào được giữ nguyên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm const với dữ liệu bất biến** — const ngăn gán lại biến; nó không khóa nội dung object hoặc mảng.
- **Nhầm map với filter** — map đổi từng phần tử; filter chọn phần tử thỏa điều kiện.
- **Nhầm ngoặc nhọn của object với thân hàm** — callback trả object trực tiếp cần bọc object trong ngoặc đơn, như `map(item => ({ id: item.id }))`.
- **Nhầm default export với export có tên** — import default không dùng ngoặc nhọn; import có tên cần ngoặc nhọn và đúng tên.

## 10. Giải thích bằng lời của bạn

1. Vì sao const thường là lựa chọn đầu tiên khi khai báo biến?
2. Hãy giải thích khác nhau giữa map và filter bằng một ví dụ danh sách.
3. Destructuring và spread giúp thao tác với object ra sao?
4. Khi nào nên tách giá trị hoặc hàm sang module khác?

## 11. Câu hỏi ôn tập

### Câu 1

Khai báo nào phù hợp khi tên biến không cần gán sang giá trị khác?

A. const  
B. let  
C. function  
D. import  

**Đáp án:** A. **Giải thích:** const ngăn gán lại biến. let cho phép gán lại, còn function và import không phải lựa chọn khai báo biến theo yêu cầu này.

### Câu 2

Kết quả của `const titles = movies.map(movie => movie.title)` là gì?

A. Mảng chỉ có phim đang chiếu  
B. Mảng chứa title tương ứng của từng phim  
C. Object mới giữ nguyên mọi thuộc tính  
D. Mảng movies bị thay đổi trực tiếp  

**Đáp án:** B. **Giải thích:** map biến đổi từng phần tử thành giá trị trả về từ callback, ở đây là title. Nó không tự lọc hay sửa mảng gốc.

### Câu 3

Cần giữ lại các phim có nowShowing là true. Nên dùng thao tác nào?

A. spread  
B. template literal  
C. filter  
D. destructuring  

**Đáp án:** C. **Giải thích:** filter tạo mảng mới chỉ gồm phần tử thỏa điều kiện nowShowing. Các lựa chọn khác không dùng để lọc phần tử.

### Câu 4

Cú pháp nào tạo object mới, giữ các thuộc tính cũ và thay title?

A. `{ movie, title: "Mới" }`  
B. `[...movie, title: "Mới"]`  
C. `movie.title("Mới")`  
D. `{ ...movie, title: "Mới" }`  

**Đáp án:** D. **Giải thích:** spread đưa thuộc tính của movie vào object mới; thuộc tính title viết sau sẽ thay giá trị title cũ.

### Câu 5

Chọn nhiều: cách nào mô tả đúng về cú pháp JavaScript thường dùng trong component?

A. Template literal có thể chèn biểu thức bằng `${}`.  
B. const làm object lồng nhau bất biến hoàn toàn.  
C. Destructuring có thể lấy thuộc tính object ra biến.  
D. filter thường dùng để đổi mọi phần tử thành nhãn.  

**Đáp án:** A, C. **Giải thích:** Template literal chèn biểu thức và destructuring lấy thuộc tính ra biến. const không làm object bất biến; đổi từng phần tử là công việc của map.

### Câu 6

Đúng hay sai: map luôn tạo mảng kết quả có số phần tử bằng mảng ban đầu, nếu callback được gọi cho từng phần tử hiện có.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** map tạo một kết quả cho mỗi phần tử được xử lý. filter mới có thể làm số phần tử giảm.

### Câu 7

Export có tên `export const movies = []` thường được nhập theo cách nào?

A. `import movies from "./data.js"`  
B. `import { movies } from "./data.js"`  
C. `import * movies from "./data.js"`  
D. `import default { movies } from "./data.js"`  

**Đáp án:** B. **Giải thích:** Export có tên được nhập bằng ngoặc nhọn và dùng đúng tên đã xuất.

### Câu 8

Tự luận ngắn: Vì sao trong component thường nên dùng filter để chọn dữ liệu rồi map để tạo dữ liệu hiển thị?

**Đáp án:** filter chọn những phần tử đáp ứng điều kiện, còn map biến đổi từng phần tử được chọn thành dạng cần hiển thị. Hai bước tạo mảng mới và giúp mục đích của từng thao tác rõ ràng.

## 12. Tóm tắt kiến thức

- Dùng const khi không cần gán lại biến; dùng let khi cần gán lại.
- Hàm mũi tên viết callback gọn; template literal chèn biểu thức vào chuỗi.
- Destructuring lấy dữ liệu ra biến; spread tạo cấu trúc mới từ phần tử hoặc thuộc tính có sẵn.
- map biến đổi từng phần tử, còn filter chọn phần tử thỏa điều kiện.
- export và import giúp tổ chức mã theo module.
- Các cú pháp này là nền tảng để đọc và viết component React.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- JavaScript: let và const
- JavaScript: Arrow functions
- JavaScript: Destructuring assignment
- JavaScript: Spread syntax
- JavaScript: Array map và filter
- JavaScript: Modules import và export

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Nền tảng và tư duy React](./04-on-tap-nen-tang-va-tu-duy-react.md) để kết nối các khái niệm của module trước khi chuyển sang JSX và component.
