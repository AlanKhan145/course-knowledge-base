---
id: "react--08"
title: "Component, props và luồng dữ liệu"
description: "Tạo component hàm, truyền props và tổ chức luồng dữ liệu một chiều để xây dựng giao diện React dễ tái sử dụng."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "components", "props"]
objectives:
  - "Giải thích vai trò của component hàm và props trong giao diện React."
  - "Vận dụng phân rã props và giá trị mặc định khi tạo component."
  - "Truyền callback từ component cha xuống con để yêu cầu cập nhật dữ liệu."
  - "Tổ chức cây component và chọn nơi lưu dữ liệu phù hợp."
prerequisites:
  - "Ôn tập JavaScript cơ bản và chuẩn bị môi trường thực hành"
assessment: true
---

# Component, props và luồng dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Component chia giao diện thành những phần có thể hiểu và tái sử dụng; props đưa dữ liệu từ cha xuống con theo một chiều.
> Bài này giúp bạn quyết định component nào hiển thị dữ liệu, component nào sở hữu dữ liệu, và cách con đề nghị cha cập nhật dữ liệu.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một ứng dụng React thường gồm nhiều phần giao diện nhỏ, chẳng hạn thanh điều hướng, thẻ sản phẩm và nút thao tác. Nếu viết tất cả trong một khối, việc đọc, sửa và dùng lại sẽ khó dần khi ứng dụng lớn lên. React cho phép mô tả từng phần bằng component, rồi ghép chúng thành cây giao diện. Bài này nối tiếp việc làm quen dự án React và tập trung vào cấu trúc component cùng luồng dữ liệu, trước khi khóa học chuyển sang sự kiện và biểu mẫu.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của component hàm và props trong giao diện React.
- [ ] Vận dụng phân rã props và giá trị mặc định khi tạo component.
- [ ] Truyền callback từ component cha xuống con để yêu cầu cập nhật dữ liệu.
- [ ] Tổ chức cây component và chọn nơi lưu dữ liệu phù hợp.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập JavaScript cơ bản và chuẩn bị môi trường thực hành](./03-on-tap-javascript-co-ban-va-chuan-bi-moi-truong.md). Bài này vẫn giải thích đủ để bạn học độc lập. Hãy nhớ cú pháp hàm, đối tượng, mảng và cách dùng `map()`; JSX cho phép mô tả giao diện trong mã JavaScript nhờ công cụ biên dịch của dự án.

## 4. Thử đoán trước

1. Nếu hai thẻ sản phẩm cần hiển thị tên khác nhau nhưng cùng bố cục, phần nào nên thay đổi?
2. Component con có nên tự sửa trực tiếp props nhận từ cha không?
3. Nếu nút trong component con cần đổi bộ lọc đang được cha quản lý, con cần nhận gì?

## 5. Kiến thức cốt lõi

### 5.1. Component hàm là khối giao diện có tên

**Component** (thành phần giao diện) là một đơn vị có thể kết xuất một phần UI. Component hàm là hàm JavaScript có tên viết hoa chữ cái đầu và trả về JSX. React gọi hàm component để tạo giao diện; khi dùng component trong JSX, tên phải viết hoa để phân biệt với thẻ HTML thường.

```jsx
function Greeting() {
  return <h2>Chào bạn!</h2>;
}

function App() {
  return <main><Greeting /></main>;
}
```

`Greeting` không phải chuỗi HTML được chèn thủ công. Nó là một mô tả giao diện mà React đưa vào cây kết xuất. Một component nên có trách nhiệm dễ diễn đạt, ví dụ hiển thị lời chào hoặc một thẻ sản phẩm.

### 5.2. Props cung cấp dữ liệu cho component

**Props** (thuộc tính truyền vào component) là dữ liệu component cha gửi xuống component con. Có thể truyền chuỗi, số, boolean, mảng, đối tượng hoặc một hàm. Trong JSX, thuộc tính chuỗi đặt trong dấu nháy; biểu thức JavaScript đặt trong ngoặc nhọn.

```jsx
function ProductCard({ name, price }) {
  return <article><h2>{name}</h2><p>{price} đồng</p></article>;
}

function App() {
  return <ProductCard name="Sổ tay" price={45000} />;
}
```

Ở đây `App` là cha, `ProductCard` là con. Cùng một component có thể được dùng nhiều lần với dữ liệu khác nhau. Giá trị `45000` là dữ liệu ví dụ, không phải số liệu thống kê.

### 5.3. Phân rã props và giá trị mặc định

**Phân rã đối tượng** (object destructuring) lấy các thuộc tính cần dùng trực tiếp từ đối tượng props. Thay vì viết `props.name`, hàm có thể nhận `{ name, price }`. Với thuộc tính có thể bị bỏ qua, đặt mặc định ngay trong phần phân rã:

```jsx
function ProductCard({ name, price, currency = "đồng" }) {
  return <p>{name}: {price} {currency}</p>;
}
```

Nếu cha không truyền `currency`, component dùng `"đồng"`. Giá trị mặc định chỉ áp dụng khi prop là `undefined`; nếu truyền `null`, giá trị vẫn là `null`. Hãy chọn mặc định có ý nghĩa và tránh mặc định che mất lỗi dữ liệu bắt buộc.

### 5.4. Luồng dữ liệu đi từ cha xuống con

**Luồng dữ liệu một chiều** (one-way data flow) nghĩa là dữ liệu được truyền từ component cha xuống các component con thông qua props. Props là đầu vào của component; component không sửa trực tiếp đối tượng props. Nếu dữ liệu cần thay đổi, nơi sở hữu dữ liệu sẽ cập nhật nó, rồi React kết xuất lại các phần liên quan.

```mermaid
flowchart TD
  A["App sở hữu dữ liệu"] --> B["Truyền props xuống"]
  B --> C["Component con hiển thị"]
  C --> D["Callback báo thao tác"]
  D --> A
```

Mũi tên dữ liệu đi xuống; callback là cách con báo cho cha biết người dùng vừa làm gì. Callback không biến props thành dữ liệu có thể sửa tùy ý.

### 5.5. Callback giúp con yêu cầu hành động

**Callback** (hàm gọi lại) là hàm được truyền như prop. Con có thể gọi hàm khi người dùng thao tác; cha quyết định việc cập nhật dữ liệu. Ví dụ, cha truyền `onSelect` xuống nút con. Tên prop thường bắt đầu bằng `on` để thể hiện đây là phản hồi cho một sự kiện.

### 5.6. Cây component và vị trí dữ liệu

**Cây component** (component tree) biểu diễn quan hệ cha con trong giao diện. Hãy đặt dữ liệu tại component gần nhất có trách nhiệm sở hữu dữ liệu và cần chia sẻ nó với các component con. Dữ liệu chỉ dùng trong một component có thể ở đó; dữ liệu cần nhiều component ngang hàng dùng chung thường đặt ở cha chung gần nhất, rồi truyền xuống qua props.

| Cách tổ chức | Dữ liệu ở đâu | Khi phù hợp |
|---|---|---|
| Component tự quản | Trong component sử dụng dữ liệu | Dữ liệu chỉ phục vụ một phần giao diện |
| Cha chung quản lý | Component cha gần nhất dùng chung | Nhiều component con cần cùng một giá trị |

## 6. Giải thích chi tiết

Tách component không đồng nghĩa với việc biến mọi thẻ HTML thành một component riêng. Hãy tách khi một phần giao diện có ý nghĩa, được dùng lại, hoặc có trách nhiệm đủ rõ để đặt tên. Chẳng hạn một thẻ sản phẩm gồm tên, giá và nút có thể là component; từng `<span>` trang trí nhỏ thường không cần thành component độc lập.

Khi truyền dữ liệu, hãy coi props như hợp đồng đầu vào. Component con biết nó nhận `name` và `price`, nhưng không cần biết dữ liệu được tải từ đâu. Điều này giúp tái sử dụng cùng giao diện ở nhiều nơi. Props không nên bị gán lại như `props.name = "Khác"`; cập nhật dữ liệu thuộc về component sở hữu nó.

> [!TIP] Chọn nơi sở hữu
> Hỏi: “Ai cần đọc giá trị này, và ai quyết định nó đổi?” Đặt dữ liệu ở component chịu trách nhiệm quyết định; truyền xuống cho nơi cần hiển thị.

Callback thường làm đường đi ngược lại: con nhận hàm từ cha và gọi hàm đó khi có thao tác. Cha có thể giữ trạng thái, còn con chỉ phát tín hiệu như “đã chọn mục này”. Mẫu này giúp dữ liệu vẫn đi theo một hướng rõ ràng.

> [!WARNING] Tránh sửa props
> Không sửa trực tiếp mảng hoặc đối tượng nhận qua props. Nếu cần thay đổi, hãy báo cho cha qua callback để cha cập nhật dữ liệu của mình.

Việc truyền props qua nhiều tầng có thể khiến component trung gian phải chuyển tiếp dữ liệu mà không sử dụng nó. Với ứng dụng nhỏ, cách này dễ hiểu và đủ dùng. Khi chia sẻ trạng thái phức tạp hơn, khóa học sẽ bàn đến quản lý trạng thái chia sẻ; không cần đưa giải pháp đó vào mọi component ngay từ đầu.

React dùng JSX để kết hợp biểu thức JavaScript với cấu trúc giao diện. JSX không phải cú pháp JavaScript thuần; công cụ build của dự án chuyển đổi nó để trình duyệt chạy được. Khi dữ liệu là mảng, `.map()` thường tạo danh sách phần tử giao diện tương ứng, tránh tự tìm và sửa DOM bằng tay. Những nội dung này nối với tư duy khai báo: mô tả giao diện theo dữ liệu hiện có để React cập nhật DOM khi cần.

## 7. Ví dụ minh họa

Giả sử một trang danh mục có bộ lọc đang được chọn và danh sách thẻ. Cha `Catalog` giữ chỉ số bộ lọc hiện tại. Con `FilterButton` hiển thị nhãn và gọi callback khi được bấm. Dữ liệu đi xuống thành props; yêu cầu đổi bộ lọc đi lên bằng callback.

```jsx
function FilterButton({ label, active = false, onSelect }) {
  return (
    <button aria-pressed={active} onClick={onSelect}>
      {label}
    </button>
  );
}

function Catalog() {
  const [activeContentIndex, setActiveContentIndex] = React.useState(0);
  const filters = ["Tất cả", "Sách", "Văn phòng phẩm"];

  return (
    <nav>
      {filters.map((label, index) => (
        <FilterButton
          key={label}
          label={label}
          active={index === activeContentIndex}
          onSelect={() => setActiveContentIndex(index)}
        />
      ))}
    </nav>
  );
}
```

1. `Catalog` sở hữu chỉ số đang chọn vì nó quyết định nút nào hoạt động.
2. Mảng `filters` là dữ liệu để tạo nhiều nút cùng cấu trúc. `map()` chuyển mỗi nhãn thành một `FilterButton`.
3. `label`, `active` và `onSelect` được truyền xuống. `active` có mặc định `false`, hữu ích ở nơi khác không truyền giá trị này.
4. Khi bấm, component con gọi `onSelect`; hàm của cha cập nhật state bằng setter. React kết xuất lại để `aria-pressed` phản ánh lựa chọn mới.

## 8. Thực hành

Tạo một component `TaskItem` nhận `title`, `done` và `onToggle`. Mặc định `done` là `false`. Tạo component cha `TaskList` sở hữu danh sách hai công việc; mỗi mục hiển thị tiêu đề, trạng thái và nút gọi callback. Chưa cần thêm biểu mẫu hay lưu dữ liệu ra máy chủ.

- [ ] Viết `TaskItem` bằng component hàm, tên viết hoa.
- [ ] Phân rã props và đặt mặc định cho `done`.
- [ ] Truyền dữ liệu và callback từ `TaskList` xuống từng mục.
- [ ] Không sửa trực tiếp props bên trong `TaskItem`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
function TaskItem({ title, done = false, onToggle }) {
  return (
    <li>
      <span>{title} — {done ? "Đã xong" : "Chưa xong"}</span>
      <button onClick={onToggle}>Đổi trạng thái</button>
    </li>
  );
}

function TaskList() {
  const tasks = [
    { id: 1, title: "Đọc hướng dẫn", done: false },
    { id: 2, title: "Tạo component", done: true },
  ];

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          title={task.title}
          done={task.done}
          onToggle={() => console.log("Yêu cầu đổi", task.id)}
        />
      ))}
    </ul>
  );
}
```

Callback ở ví dụ chỉ ghi nhận yêu cầu để minh họa cách truyền hàm; để trạng thái thật sự đổi, cha cần giữ danh sách trong state và cập nhật bản sao phù hợp. `console.log` không thay thế việc cập nhật giao diện.

</details>

## 9. Những lỗi thường gặp

- **Nhầm component với thẻ HTML** — `ProductCard` là component do ứng dụng định nghĩa; `<article>` là thẻ HTML. Tên component viết hoa.
- **Nhầm prop với state** — prop là đầu vào từ cha; state là dữ liệu component sở hữu và có thể cập nhật bằng cơ chế state.
- **Nhầm truyền callback với gọi callback** — `onSelect={handleSelect}` truyền hàm; `onSelect={handleSelect()}` gọi hàm ngay khi kết xuất.
- **Nhầm giá trị mặc định với kiểm tra mọi giá trị rỗng** — mặc định trong phân rã dùng khi prop là `undefined`, không tự thay thế `null` hay chuỗi rỗng.

## 10. Giải thích bằng lời của bạn

1. Component hàm là gì, và vì sao tên của nó cần bắt đầu bằng chữ hoa?
2. Props cho phép cha và con phối hợp như thế nào?
3. Hãy giải thích callback đi ngược chiều dữ liệu ra sao mà vẫn giữ quyền sở hữu dữ liệu ở cha.
4. Bạn sẽ quyết định vị trí lưu một giá trị dùng chung giữa hai component con bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Cách nào mô tả đúng component hàm trong React?

A. Hàm JavaScript có tên viết hoa và trả về JSX  
B. Một tệp HTML độc lập luôn chứa toàn bộ ứng dụng  
C. Hàm bắt buộc sửa DOM trực tiếp trước khi trả về  
D. Một biến JavaScript chỉ có thể chứa chuỗi  

**Đáp án:** A. **Giải thích:** Component hàm thường là hàm viết hoa và trả về JSX; các lựa chọn còn lại nhầm component với tệp HTML, thao tác DOM bắt buộc hoặc biến chuỗi.

### Câu 2

Trong `<ProductCard name="Sổ tay" price={45000} />`, giá trị nào được truyền qua prop `price`?

A. Chuỗi `"45000"`  
B. Số `45000`  
C. Tên biến `price`  
D. Một callback chưa được gọi  

**Đáp án:** B. **Giải thích:** Biểu thức trong ngoặc nhọn là giá trị JavaScript dạng số; dấu nháy mới tạo chuỗi.

### Câu 3

Nếu một component nhận `currency` là `undefined` và khai báo `{ currency = "đồng" }`, điều gì xảy ra?

A. React báo lỗi vì prop bắt buộc phải có  
B. Giá trị tự chuyển thành `null`  
C. Component dùng chuỗi `"đồng"`  
D. Component bỏ qua toàn bộ props  

**Đáp án:** C. **Giải thích:** Giá trị mặc định trong phân rã được dùng khi thuộc tính là `undefined`.

### Câu 4

Giả sử component con nhận `items` qua props và muốn người dùng xóa một mục. Cách nào phù hợp với luồng dữ liệu một chiều? (chọn nhiều)

A. Sửa trực tiếp mảng `items` nhận từ props  
B. Gọi callback do cha truyền xuống, kèm định danh mục cần xóa  
C. Báo cho cha; cha cập nhật dữ liệu mình sở hữu  
D. Tạo một biến toàn cục để mọi component tự sửa danh sách  

**Đáp án:** B, C. **Giải thích:** Con có thể phát yêu cầu qua callback, còn cha sở hữu dữ liệu và quyết định cập nhật; sửa props hoặc dùng biến toàn cục làm luồng dữ liệu khó kiểm soát.

### Câu 5

Đúng hay sai: Một callback được truyền từ component cha xuống component con có thể giúp con báo thao tác để cha xử lý.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Callback là prop dạng hàm; con gọi nó khi thao tác xảy ra, còn cha có thể xử lý và cập nhật dữ liệu.

### Câu 6

Giả sử hai component con cùng cần đọc lựa chọn bộ lọc hiện tại và cùng báo khi người dùng đổi lựa chọn. Nên đặt dữ liệu ở đâu?

A. Trong một component con bất kỳ rồi để con kia sửa trực tiếp  
B. Trong mỗi component con, tạo hai bản sao riêng không đồng bộ  
C. Trong tệp CSS dưới dạng thuộc tính tùy chỉnh  
D. Trong component cha chung gần nhất cần điều phối hai component  

**Đáp án:** D. **Giải thích:** Cha chung gần nhất có thể sở hữu giá trị dùng chung, truyền xuống cho hai con và nhận yêu cầu cập nhật qua callback.

### Câu 7

Vì sao nên tách giao diện thành component có trách nhiệm rõ ràng?

**Đáp án:** Component có trách nhiệm rõ ràng giúp cấu trúc giao diện dễ đọc, dễ tái sử dụng và dễ sửa. Cha có thể truyền dữ liệu qua props để cùng một cấu trúc hiển thị nhiều nội dung.

## 12. Tóm tắt kiến thức

- Component hàm là hàm JavaScript viết hoa và trả về JSX để mô tả một phần giao diện.
- Props là đầu vào từ cha xuống con; component con không sửa trực tiếp props.
- Phân rã props giúp đọc thuộc tính gọn hơn; giá trị mặc định áp dụng khi prop là `undefined`.
- Callback truyền xuống giúp con báo thao tác để cha xử lý và cập nhật dữ liệu.
- Đặt dữ liệu ở component gần nhất có trách nhiệm sở hữu và chia sẻ dữ liệu đó.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- React: Components and Props
- React: Passing Props to a Component
- React: Sharing State Between Components

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Khởi tạo và cấu trúc ứng dụng](./05-on-tap-khoi-tao-va-cau-truc-ung-dung.md) để củng cố cách tổ chức dự án và luồng dữ liệu trước khi thực hành sự kiện, biểu mẫu.
