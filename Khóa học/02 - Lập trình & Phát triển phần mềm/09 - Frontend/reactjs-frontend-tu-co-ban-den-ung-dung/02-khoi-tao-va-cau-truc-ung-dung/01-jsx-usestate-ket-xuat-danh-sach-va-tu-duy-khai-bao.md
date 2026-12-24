---
id: "react--05"
title: "JSX, useState, kết xuất danh sách và tư duy khai báo"
description: "Giải thích cách JSX, trạng thái và dữ liệu danh sách phối hợp để tạo giao diện React theo tư duy khai báo."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "jsx", "state"]
objectives:
  - "Giải thích vai trò của index.html, index.js và App.js trong ứng dụng React."
  - "Mô tả cách JSX biểu diễn giao diện và cách useState cập nhật giao diện."
  - "Vận dụng map để kết xuất danh sách từ dữ liệu của nội dung đang chọn."
  - "So sánh tư duy khai báo của React với cách thao tác DOM tường minh."
prerequisites:
  - "Ôn tập: Nền tảng và tư duy React"
assessment: true
---

# JSX, useState, kết xuất danh sách và tư duy khai báo

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối cấu trúc tối thiểu của ứng dụng React với JSX, trạng thái và danh sách dữ liệu. Khi mô tả giao diện theo trạng thái, React có thể cập nhật DOM thay bạn, giúp mã dễ theo dõi và mở rộng.

## 1. Tổng quan

Một ứng dụng React thường có một điểm HTML để gắn vào, một điểm khởi động JavaScript và một component chính mô tả giao diện. JSX giúp viết cấu trúc giao diện ngay trong JavaScript, còn trạng thái cho biết giao diện hiện cần hiển thị điều gì. Khi dữ liệu là danh sách, ta thường dùng `map()` để tạo các phần tử tương ứng. Đây là bước chuyển từ tư duy thao tác từng nút DOM sang tư duy khai báo kết quả mong muốn.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của `index.html`, `index.js` và `App.js`.
- [ ] Mô tả cách JSX biểu diễn giao diện và `useState` cập nhật giao diện.
- [ ] Dùng `map()` để kết xuất danh sách theo nội dung đang chọn.
- [ ] So sánh lập trình khai báo với thao tác DOM tường minh.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Ôn tập: Nền tảng và tư duy React](../01-nen-tang-va-tu-duy-react/04-on-tap-nen-tang-va-tu-duy-react.md). Hai ý cần nhớ: component là hàm mô tả một phần giao diện; dữ liệu và trạng thái ảnh hưởng đến nội dung giao diện được kết xuất.

## 4. Thử đoán trước

1. Khi bấm một tab khác, điều gì nên thay đổi: DOM bằng tay hay trạng thái của component?
2. Nếu một mảng có ba mục, `map()` có thể giúp tạo bao nhiêu phần tử danh sách?
3. JSX có phải cú pháp JavaScript thuần mà trình duyệt đọc trực tiếp không?

## 5. Kiến thức cốt lõi

### 5.1. Ba tệp trong cấu trúc ứng dụng

Trong cấu hình React phổ biến, `index.html` chứa phần tử gốc như `<div id="root"></div>`. Đây là nơi trống để ứng dụng được gắn vào, không phải nơi viết sẵn toàn bộ giao diện. `index.js` hoặc `main.jsx` khởi động React và gắn component gốc vào phần tử đó. `App.js` thường chứa component chính, gồm logic và giao diện ban đầu của ứng dụng.

Tên tệp có thể khác theo công cụ tạo dự án. Điều quan trọng là phân biệt vai trò: HTML cung cấp điểm gắn, tệp khởi động kết nối React với điểm gắn, component mô tả UI.

### 5.2. React và phần tử root

Khi khởi động, React quản lý vùng `div#root` và kết xuất giao diện bên trong vùng đó từ component gốc, thường là `App`. Vì vậy, ta không cần viết sẵn từng nút giao diện trong HTML. React quyết định phần nội dung của vùng root dựa trên cây component và dữ liệu hiện tại.

### 5.3. JSX: cấu trúc giao diện trong JavaScript

**JSX** (JavaScript XML, cú pháp mở rộng để mô tả giao diện) cho phép viết các thẻ trông giống HTML trong tệp JavaScript. JSX không phải HTML thuần và cũng không phải cú pháp JavaScript chuẩn mà trình duyệt tự hiểu. Công cụ build chuyển JSX thành các lời gọi JavaScript mà React có thể xử lý; Babel là một công cụ thường được dùng cho bước chuyển đổi, còn cấu hình hiện đại có thể do bundler đảm nhiệm.

```jsx
function Greeting() {
  const name = "Lan";
  return <h1>Xin chào, {name}</h1>;
}
```

Dấu ngoặc nhọn cho phép đưa biểu thức JavaScript vào JSX. Component trả về mô tả giao diện; React dùng mô tả ấy để cập nhật vùng root.

### 5.4. Trạng thái và useState

**State** (trạng thái) là dữ liệu có thể thay đổi theo tương tác và quyết định giao diện hiện tại. **`useState`** là hook React để component lưu trạng thái. Nó trả về giá trị hiện tại và hàm cập nhật giá trị. Ví dụ, `activeContentIndex` có thể lưu chỉ số tab đang được chọn; `setActiveContentIndex()` được gọi khi người dùng bấm nút.

```jsx
const [activeContentIndex, setActiveContentIndex] = useState(0);
```

Khi gọi hàm setter, React lên lịch render lại component với trạng thái mới. Không nên sửa trực tiếp biến trạng thái hay kỳ vọng phép gán thông thường sẽ khiến giao diện cập nhật.

### 5.5. Danh sách dữ liệu và map

**`map()`** (phép biến đổi từng phần tử mảng) nhận từng mục trong mảng và tạo một giá trị mới cho mỗi mục. Trong JSX, ta dùng nó để tạo các `<li>` từ dữ liệu. Nếu dữ liệu được nhóm theo tab, component có thể lấy mảng của tab hiện tại rồi ánh xạ thành danh sách.

Mỗi phần tử danh sách nên có `key` ổn định để React nhận biết mục nào tương ứng khi danh sách đổi.

### 5.6. Khai báo và tường minh

**Declarative programming** (lập trình khai báo) là mô tả kết quả cần có. Với React, ta viết rằng giao diện phụ thuộc vào trạng thái nào; React xử lý việc cập nhật DOM cần thiết. **Imperative programming** (lập trình tường minh) là mô tả từng bước thực hiện, như tìm node, xóa node, tạo HTML, gắn sự kiện rồi cập nhật nội dung.

| Khía cạnh | React khai báo | JavaScript tường minh |
|---|---|---|
| Điều bạn mô tả | UI ứng với dữ liệu và trạng thái | Các bước sửa DOM |
| Cập nhật | React tính và áp dụng thay đổi | Mã tự tìm, tạo, xóa hoặc sửa node |
| Khi mở rộng | Luồng trạng thái thường dễ theo dõi | Dễ bỏ sót bước cập nhật |

## 6. Giải thích chi tiết

Hãy hình dung có hai tab, mỗi tab chứa một danh sách khác nhau. Trạng thái `activeContentIndex` là câu trả lời cho câu hỏi “tab nào đang hoạt động?”. Khi người dùng bấm tab thứ hai, setter đổi chỉ số. Trong lần render kế tiếp, component lấy dữ liệu thứ hai và JSX mô tả danh sách mới. React so sánh mô tả mới với lần trước rồi cập nhật DOM khi cần.

Đây là lý do cách khai báo thường gọn và rõ: logic tập trung vào trạng thái giao diện mong muốn thay vì chuỗi thao tác DOM. Khi thêm tab hoặc đổi dữ liệu, ta chỉnh dữ liệu và cách mô tả UI, không cần tự đồng bộ từng node thủ công. React hỗ trợ mở rộng, tái sử dụng và bảo trì; các lợi ích này đến từ cấu trúc component và luồng dữ liệu rõ ràng, không phải vì mọi đoạn mã tự nhiên đều ngắn.

> [!TIP] Theo dấu trạng thái
> Khi giao diện sai, hãy kiểm tra giá trị state trước, sau đó kiểm tra cách JSX dùng giá trị đó. Cách này thường khoanh vùng vấn đề nhanh hơn việc tìm node DOM để sửa.

> [!WARNING] Không sửa DOM tùy tiện
> Tránh dùng thao tác DOM để thay nội dung mà React đang quản lý. Một lần render sau có thể ghi đè thay đổi đó vì giao diện được quyết định lại từ state và props.

> [!NOTE] Danh sách có key
> Dùng mã định danh ổn định của dữ liệu làm `key` khi có thể. Chỉ số mảng có thể gây nhầm lẫn nếu người dùng thêm, xóa hoặc sắp xếp mục.

`map()` không tự chọn dữ liệu phù hợp; component phải lấy đúng mảng trước. Cũng cần nhớ rằng `map()` tạo kết quả mới, không sửa DOM. React nhận các phần tử JSX được tạo ra rồi chịu trách nhiệm cập nhật giao diện.

## 7. Ví dụ minh họa

Giả sử một bảng “Chủ đề học” có hai tab: “Cơ bản” và “Thực hành”. Ta muốn khi bấm tab, danh sách `<li>` đổi theo tab.

```jsx
import { useState } from "react";

const contents = [
  ["JSX", "State"],
  ["Danh sách", "Component"]
];

function App() {
  const [activeContentIndex, setActiveContentIndex] = useState(0);
  const items = contents[activeContentIndex];

  return (
    <section>
      <button onClick={() => setActiveContentIndex(0)}>Cơ bản</button>
      <button onClick={() => setActiveContentIndex(1)}>Thực hành</button>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
```

1. `contents` là mảng lồng nhau: mỗi phần tử bên ngoài là nội dung của một tab.
2. `useState(0)` bắt đầu ở tab thứ nhất. Chỉ số `0` chọn mảng `contents[0]`.
3. Mỗi nút gọi setter với chỉ số tương ứng. React render lại component với chỉ số mới.
4. `items` lúc này trỏ tới mảng của tab đang hoạt động. `map()` tạo một `<li>` cho mỗi chuỗi, và `key` cho biết danh tính phần tử.

Ta chỉ mô tả danh sách cần có sau mỗi lựa chọn. Không cần tự xóa danh sách cũ rồi tạo danh sách mới trong DOM.

## 8. Thực hành

Tạo component `TopicTabs` với hai tab “Giao diện” và “Dữ liệu”. Mỗi tab có hai chủ đề. Khi bấm tab, danh sách chủ đề tương ứng phải hiện ra.

- [ ] Khai báo dữ liệu dưới dạng mảng lồng nhau.
- [ ] Dùng `useState` lưu chỉ số tab đang chọn.
- [ ] Tạo nút gọi hàm setter khi được bấm.
- [ ] Dùng `map()` tạo `<li>` và cung cấp `key` ổn định.
- [ ] Không thao tác DOM trực tiếp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
import { useState } from "react";

const topics = [
  ["JSX", "Component"],
  ["State", "Danh sách"]
];

function TopicTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section>
      <button onClick={() => setActiveIndex(0)}>Giao diện</button>
      <button onClick={() => setActiveIndex(1)}>Dữ liệu</button>
      <ul>
        {topics[activeIndex].map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
    </section>
  );
}
```

Mảng ngoài lưu nội dung từng tab. Setter đổi chỉ số, còn JSX đọc mảng theo chỉ số mới và ánh xạ thành danh sách.

</details>

## 9. Những lỗi thường gặp

- **Nhầm JSX với HTML thuần** — JSX nằm trong JavaScript và cần công cụ build chuyển đổi trước khi chạy.
- **Nhầm state với biến thường** — thay biến thường không yêu cầu React render lại; cập nhật state bằng setter mới thông báo cho React.
- **Nhầm `map()` với thao tác DOM** — `map()` tạo các phần tử mô tả UI từ mảng; React mới cập nhật DOM.
- **Nhầm khai báo với không có logic** — React vẫn có logic, nhưng logic mô tả UI theo dữ liệu thay vì liệt kê từng bước sửa node.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả vai trò của `index.html`, tệp khởi động và `App.js`.
2. Vì sao JSX cần được xử lý bởi công cụ build?
3. Hãy giải thích điều gì xảy ra sau khi gọi `setActiveContentIndex()`.
4. Khi nào cách khai báo giúp giảm nguy cơ lỗi cập nhật giao diện?

## 11. Câu hỏi ôn tập

### Câu 1

Trong cấu trúc React phổ biến, vai trò phù hợp của `index.html` là gì?

A. Chứa điểm gắn như `<div id="root"></div>` để React kết xuất giao diện bên trong.  
B. Lưu toàn bộ trạng thái của mọi component trong ứng dụng.  
C. Chạy `map()` để tạo mọi phần tử danh sách trước khi React khởi động.  
D. Thay thế component `App` bằng các thẻ HTML viết sẵn.  

**Đáp án:** A. **Giải thích:** `index.html` cung cấp phần tử root; state thuộc component hoặc cơ chế quản lý trạng thái, còn việc khởi động và kết xuất do mã React đảm nhiệm.

### Câu 2

Vì sao JSX có thể xuất hiện trong tệp JavaScript của ứng dụng React?

A. Trình duyệt tự hiểu mọi thẻ JSX như HTML dù không có bước build.  
B. Công cụ build chuyển JSX thành JavaScript mà React có thể xử lý.  
C. JSX là một tệp HTML được nhúng nguyên văn vào hàm JavaScript.  
D. JSX chỉ chạy được khi component tự sửa DOM sau mỗi lần bấm.  

**Đáp án:** B. **Giải thích:** JSX là cú pháp mở rộng cần được chuyển đổi; nó không phải cú pháp JavaScript thuần mà trình duyệt đọc trực tiếp.

### Câu 3

Trong component React, cách nào phù hợp để đổi tab đang chọn sau khi người dùng bấm nút?

A. Gán trực tiếp `activeContentIndex = 1` rồi chờ giao diện tự đổi.  
B. Xóa toàn bộ phần tử trong `root` bằng thao tác DOM.  
C. Gọi `setActiveContentIndex(1)` để cập nhật state.  
D. Tạo lại tệp HTML mỗi lần người dùng chọn tab.  

**Đáp án:** C. **Giải thích:** Setter cập nhật state và khiến React render lại component; gán biến thường không thông báo cho React.

### Câu 4

Trong component dùng `items.map(...)` để tạo các phần tử `<li>`, `map()` làm việc gì?

A. Tự gắn sự kiện click cho tất cả node trong trang.  
B. Xóa các mục không còn hiển thị khỏi DOM trực tiếp.  
C. Chọn state mới dựa trên số lượng mục trong mảng.  
D. Tạo một kết quả tương ứng cho từng phần tử của mảng.  

**Đáp án:** D. **Giải thích:** `map()` biến đổi từng phần tử thành một giá trị mới, thường là JSX; React dùng kết quả đó để kết xuất danh sách.

### Câu 5

Chọn các nhận định đúng về danh sách trong React (chọn nhiều).

A. Mỗi phần tử danh sách nên có `key` ổn định để React nhận diện khi danh sách đổi.  
B. `map()` tự cập nhật DOM mà không cần React nhận kết quả JSX.  
C. Có thể lấy mảng của tab hiện tại rồi dùng `map()` tạo các `<li>`.  
D. Dùng state đồng nghĩa phải tự xóa rồi tạo lại node DOM bằng tay.  

**Đáp án:** A, C. **Giải thích:** `key` giúp nhận diện phần tử, và `map()` phù hợp để tạo JSX từ mảng đang chọn. React quản lý DOM; `map()` không trực tiếp sửa DOM.

### Câu 6

Đúng hay sai: Lập trình khai báo với React mô tả giao diện mong muốn theo dữ liệu và trạng thái, còn React xử lý các cập nhật DOM cần thiết.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là đặc trưng của cách tiếp cận khai báo; cách tường minh thường yêu cầu mã liệt kê các bước sửa DOM.

### Câu 7

Giả sử một giao diện có hai tab, mỗi tab chứa một mảng chủ đề. Hãy nêu luồng cập nhật khi người dùng chọn tab thứ hai.

**Đáp án:** Component gọi setter để cập nhật chỉ số tab đang chọn. Khi React render lại, component lấy mảng của tab thứ hai, `map()` tạo các phần tử danh sách và React cập nhật giao diện tương ứng.

## 12. Tóm tắt kiến thức

- `index.html` cung cấp phần tử root, tệp khởi động gắn React vào đó, còn `App.js` thường mô tả giao diện và logic chính.
- JSX cho phép viết cấu trúc giống HTML trong JavaScript và cần được công cụ build chuyển đổi.
- `useState` lưu trạng thái; setter cập nhật state để React render lại giao diện.
- `map()` biến từng mục dữ liệu thành phần tử JSX, thường dùng để kết xuất danh sách có `key`.
- React khuyến khích mô tả giao diện mong muốn thay vì tự thao tác DOM theo từng bước.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa ReactJS: Từ nền tảng đến ứng dụng frontend
- JSX, React state, Rendering Lists, Declarative UI

## 14. Bài học tiếp theo

[ Tạo và chạy dự án React với CodeSandbox hoặc Vite ](./02-tao-va-chay-du-an-react-voi-codesandbox-hoac-vite.md) giúp bạn đưa các khái niệm vừa học vào một môi trường dự án có thể chạy và chỉnh sửa.
