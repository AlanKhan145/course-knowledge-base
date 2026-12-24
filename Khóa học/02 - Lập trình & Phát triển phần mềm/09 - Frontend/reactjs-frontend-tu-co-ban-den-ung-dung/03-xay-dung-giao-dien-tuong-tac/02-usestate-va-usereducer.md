---
id: "react--11"
title: "useState và useReducer"
description: "Bạn sẽ quản lý trạng thái cục bộ bằng useState và useReducer, cập nhật dữ liệu bất biến và tránh lỗi khi trạng thái phụ thuộc giá trị trước đó."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "state", "hooks"]
objectives:
  - "Giải thích vai trò của trạng thái cục bộ và cách useState cập nhật giao diện."
  - "Vận dụng cập nhật bất biến cho số, đối tượng và mảng."
  - "Nhận diện và tránh lỗi cập nhật dựa trên giá trị trạng thái cũ."
  - "So sánh useState với useReducer và viết reducer dễ dự đoán."
prerequisites:
  - "Sự kiện, biểu mẫu và kết xuất giao diện"
assessment: true
---

# useState và useReducer

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn chọn và cập nhật trạng thái giao diện sao cho dữ liệu và những gì người dùng nhìn thấy luôn nhất quán. `useState` phù hợp với trạng thái đơn giản; `useReducer` hữu ích khi nhiều hành động cùng thay đổi một trạng thái có cấu trúc.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Sự kiện, biểu mẫu và kết xuất giao diện](./01-su-kien-bieu-mau-va-ket-xuat-giao-dien.md), bạn đã gặp việc người dùng thao tác và React kết xuất lại giao diện. Muốn giao diện phản hồi đúng, component cần giữ dữ liệu có thể thay đổi trong một khoảng thời gian, chẳng hạn nội dung ô tìm kiếm hay danh sách việc cần làm. React cung cấp các hook trạng thái để component mô tả dữ liệu hiện tại, thay vì tự sửa DOM. Bài này nằm giữa phần xử lý sự kiện và phần đồng bộ với hệ thống bên ngoài; trọng tâm là quản lý trạng thái ngay bên trong giao diện.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của trạng thái cục bộ và cách `useState` cập nhật giao diện.
- [ ] Vận dụng cập nhật bất biến cho số, đối tượng và mảng.
- [ ] Nhận diện và tránh lỗi cập nhật dựa trên giá trị trạng thái cũ.
- [ ] So sánh `useState` với `useReducer` và viết reducer dễ dự đoán.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết component nhận props và trả về JSX, đồng thời biết gắn hàm xử lý vào sự kiện như `onClick` hoặc `onChange`. Có thể xem lại [Sự kiện, biểu mẫu và kết xuất giao diện](./01-su-kien-bieu-mau-va-ket-xuat-giao-dien.md).

Hai điều cần nhớ: props đi từ component cha xuống component con; khi dữ liệu thay đổi và cần làm giao diện đổi theo, component cần cập nhật trạng thái thông qua API của React. Gọi hàm setter không có nghĩa là DOM đổi tức thì ngay giữa dòng mã đang chạy.

## 4. Thử đoán trước

1. Nếu gọi setter hai lần liên tiếp để tăng cùng một số, mỗi lần đọc biến trạng thái hiện tại có chắc nhận kết quả của lần gọi trước không?
2. Vì sao sửa trực tiếp một thuộc tính của đối tượng trạng thái có thể khiến React không nhận ra thay đổi?
3. Khi một biểu mẫu có nhiều hành động và quy tắc chuyển trạng thái, bạn sẽ cân nhắc hook nào?

## 5. Kiến thức cốt lõi

### 5.1. Trạng thái cục bộ và `useState`

**State** (trạng thái) là dữ liệu component cần ghi nhớ giữa các lần kết xuất. **Local state** (trạng thái cục bộ) thuộc về một component; ví dụ, component `SearchBox` có thể giữ từ khóa đang nhập. Khi trạng thái đổi, React lên lịch kết xuất lại component để JSX phản ánh giá trị mới.

`useState` nhận giá trị khởi tạo và trả về cặp gồm giá trị hiện tại cùng hàm cập nhật:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Số lần: {count}
    </button>
  );
}
```

Trong ví dụ, `count` là trạng thái của lần kết xuất hiện tại. `setCount` báo cho React rằng trạng thái cần được cập nhật; lần kết xuất tiếp theo sẽ dùng giá trị mới. Hook phải được gọi ở cấp cao nhất của component, không đặt trong nhánh điều kiện hay vòng lặp.

### 5.2. Cập nhật bất biến

**Immutability** (tính bất biến) trong cập nhật trạng thái nghĩa là không sửa trực tiếp giá trị cũ; thay vào đó tạo giá trị mới mô tả kết quả. Cách này giúp React và người đọc mã phân biệt dữ liệu trước và sau cập nhật.

Với số hoặc chuỗi, setter nhận giá trị mới. Với đối tượng, tạo đối tượng mới bằng cú pháp spread rồi ghi đè trường cần đổi:

```jsx
setProfile(previous => ({
  ...previous,
  city: "Đà Nẵng"
}));
```

Với mảng, dùng các thao tác tạo mảng mới như `map`, `filter` hoặc spread. Ví dụ thêm mục: `setItems(previous => [...previous, newItem])`. Đánh dấu mục hoàn tất: `setItems(previous => previous.map(item => item.id === targetId ? { ...item, done: true } : item))`.

### 5.3. Cập nhật dựa trên giá trị trước đó

Nếu giá trị mới phụ thuộc vào giá trị hiện tại, truyền cho setter một hàm cập nhật. Hàm này nhận trạng thái trước đó và trả về trạng thái kế tiếp:

```jsx
setCount(previous => previous + 1);
```

React có thể gom nhiều yêu cầu cập nhật để xử lý cùng nhau. Nếu viết `setCount(count + 1)` nhiều lần trong cùng một hàm xử lý, các biểu thức có thể cùng đọc `count` của lần kết xuất hiện tại. Dùng hàm cập nhật giúp mỗi lần tính toán dựa trên giá trị trước đó do React cung cấp, tránh làm mất một phần cập nhật.

### 5.4. Khi nào dùng `useReducer`

`useReducer` nhận trạng thái hiện tại và một **action** (hành động), rồi trả về trạng thái tiếp theo. Hook này hữu ích khi trạng thái có nhiều nhánh, nhiều loại hành động, hoặc logic cập nhật cần được gom và đặt tên rõ ràng.

```jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { ...state, count: state.count + 1 };
    case "reset":
      return { ...state, count: 0 };
    default:
      return state;
  }
}
```

Reducer là hàm chuyển trạng thái. Nó nên dễ dự đoán: cùng `state` và `action` thì trả cùng kết quả; không sửa `state`, không gọi API, không thao tác DOM và không tạo tác dụng phụ khác bên trong reducer.

| Tiêu chí | `useState` | `useReducer` |
|---|---|---|
| Phù hợp | Một vài giá trị đơn giản | Trạng thái có cấu trúc và nhiều hành động |
| Cách cập nhật | Setter nhận giá trị hoặc hàm | Gửi action để reducer tính trạng thái mới |
| Tổ chức logic | Gần nơi khai báo state | Tập trung trong hàm reducer |
| Cần cân nhắc | Nhiều setter dễ phân tán quy tắc | Reducer thêm cấu trúc nếu trạng thái vốn đơn giản |

### 5.5. Luồng xử lý

```mermaid
flowchart LR
  A["Người dùng thao tác"] --> B["Handler tạo cập nhật hoặc action"]
  B --> C["React tính trạng thái kế tiếp"]
  C --> D["Component kết xuất JSX mới"]
```

Dù dùng hook nào, component vẫn mô tả UI từ trạng thái. Không cần tự tìm phần tử rồi sửa nội dung DOM mỗi khi bấm nút.

## 6. Giải thích chi tiết

Setter không sửa biến `count` đang nằm trong hàm xử lý. Mỗi lần component kết xuất, React tạo một lần chạy hàm component với các giá trị trạng thái của lần đó. Do đó, trong một handler, biến vẫn là ảnh chụp của lần kết xuất hiện tại. Khi cần tính tiếp từ trạng thái trước, hàm cập nhật là lựa chọn an toàn.

Cập nhật bất biến cũng áp dụng lồng nhau. Spread chỉ sao chép nông: nếu sửa một đối tượng con, cần tạo mới từng tầng trên đường đến trường đó. Ví dụ với `settings.theme`, hãy tạo đối tượng `settings` mới và đối tượng gốc mới; không gán trực tiếp `state.settings.theme = ...`. Mảng cũng vậy: không dùng `push`, `splice` trực tiếp trên mảng đang giữ trong state.

> [!TIP] Chọn cách cập nhật
> Nếu giá trị mới dùng giá trị cũ, dùng dạng hàm `setValue(previous => next)`. Nếu trạng thái có nhiều loại hành động liên quan nhau, hãy cân nhắc `useReducer` để đặt tên và tập trung quy tắc chuyển đổi.

`useReducer` không tự làm ứng dụng nhanh hơn. Lợi ích chính là cách diễn đạt logic. Một reducer tốt chỉ mô tả phép chuyển đổi dữ liệu; các tác dụng phụ như gửi yêu cầu mạng thuộc phần xử lý khác. Action nên nói điều gì xảy ra, như `{ type: "task/toggled", id }`, thay vì gắn reducer với chi tiết thao tác DOM.

> [!WARNING] Đừng sửa trực tiếp
> `state.items.push(item)` sửa chính mảng cũ và không trả về mảng mới. Hãy tạo mảng mới bằng spread hoặc dùng `map` hay `filter` để React nhận được trạng thái tiếp theo rõ ràng.

Không phải dữ liệu nào cũng cần đưa vào state. Nếu một giá trị có thể tính trực tiếp từ props hoặc state hiện có, thường nên tính trong lúc kết xuất để tránh giữ hai bản dữ liệu dễ lệch nhau. Ví dụ tổng số mục hoàn tất có thể tính từ mảng nhiệm vụ.

## 7. Ví dụ minh họa

Giả sử một danh sách việc cần làm có thể thêm mục, đánh dấu hoàn tất và xóa mục. Ta dùng `useReducer` vì có ba hành động cùng thao tác trên một mảng trạng thái.

```jsx
import { useReducer } from "react";

function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, action.task];
    case "toggled":
      return tasks.map(task =>
        task.id === action.id ? { ...task, done: !task.done } : task
      );
    case "removed":
      return tasks.filter(task => task.id !== action.id);
    default:
      return tasks;
  }
}

function TaskList() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  const newTask = { id: "a1", title: "Đọc về state", done: false };

  return (
    <section>
      <button onClick={() => dispatch({ type: "added", task: newTask })}>
        Thêm việc
      </button>
      {tasks.map(task => (
        <label key={task.id}>
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => dispatch({ type: "toggled", id: task.id })}
          />
          {task.title}
          <button onClick={() => dispatch({ type: "removed", id: task.id })}>
            Xóa
          </button>
        </label>
      ))}
    </section>
  );
}
```

Từng bước: `useReducer` khởi tạo danh sách rỗng; `dispatch` gửi action khi người dùng bấm; reducer chọn nhánh theo `action.type`; nhánh trả về mảng mới; React kết xuất danh sách từ mảng mới. Khi đổi một mục, `map` giữ nguyên các mục khác và tạo đối tượng mới cho mục được đổi. Khi xóa, `filter` tạo danh sách không còn mục đó. Mã này minh họa cấu trúc; trong ứng dụng thật, cần tạo mã định danh không trùng cho mỗi nhiệm vụ.

## 8. Thực hành

Tự xây dựng bộ đếm có trạng thái gồm `value` và `step`. Có nút tăng theo bước, nút giảm theo bước, nút đặt lại về `0`, và ô nhập để đổi bước. Dùng `useReducer` với ba action: `increment`, `decrement`, `reset`.

- [ ] Khởi tạo trạng thái `{ value: 0, step: 1 }`.
- [ ] Mỗi action trả về đối tượng mới, không sửa trực tiếp trạng thái cũ.
- [ ] Khi đổi bước, giữ nguyên `value` và chỉ đổi `step`.
- [ ] Kết xuất cả giá trị hiện tại và bước đang dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { ...state, value: state.value + state.step };
    case "decrement":
      return { ...state, value: state.value - state.step };
    case "reset":
      return { ...state, value: 0 };
    case "stepChanged":
      return { ...state, step: action.step };
    default:
      return state;
  }
}
```

Component có thể gọi `dispatch({ type: "increment" })` khi bấm nút tăng và gọi `dispatch({ type: "stepChanged", step: Number(event.target.value) })` trong `onChange`. Nếu ô nhập cho phép giá trị chưa hoàn chỉnh như chuỗi rỗng, có thể giữ riêng chuỗi nhập bằng `useState`, rồi xác thực trước khi gửi giá trị số vào reducer.

</details>

## 9. Những lỗi thường gặp

- **Nhầm biến trạng thái với biến có thể sửa tại chỗ** — biến trạng thái thuộc lần kết xuất hiện tại; gọi setter để yêu cầu trạng thái mới.
- **Nhầm cập nhật bất biến với sao chép sâu tự động** — spread chỉ sao chép nông; cần tạo mới các tầng lồng nhau bị thay đổi.
- **Nhầm gọi setter nhiều lần với cộng dồn chắc chắn** — biểu thức đọc biến hiện tại có thể dùng cùng giá trị; dùng hàm cập nhật khi phụ thuộc trạng thái trước.
- **Nhầm `useReducer` là lựa chọn luôn tốt hơn** — trạng thái đơn giản thường dễ đọc hơn với `useState`; reducer có ích khi nhiều hành động cùng quy tắc chuyển đổi.

## 10. Giải thích bằng lời của bạn

1. Trạng thái cục bộ khác một biến thông thường trong hàm component ở điểm nào?
2. Vì sao React thường cần nhận một đối tượng hoặc mảng mới sau cập nhật?
3. Hãy giải thích khi nào bạn chọn hàm cập nhật `previous => ...`.
4. Nêu một tình huống mà `useReducer` làm logic rõ hơn `useState`.

## 11. Câu hỏi ôn tập

### Câu 1

Một component cần giữ trạng thái mở/đóng của một bảng. Hook nào thường phù hợp nhất?

A. `useState` với giá trị boolean  
B. `useReducer` bắt buộc cho mọi boolean  
C. `useEffect` để lưu trạng thái mở  
D. `useRef` để yêu cầu React kết xuất lại  

**Đáp án:** A. **Giải thích:** `useState` phù hợp với một giá trị đơn giản; reducer không bắt buộc, `useEffect` dành cho đồng bộ hóa và `useRef` không tự yêu cầu kết xuất lại.

### Câu 2

Khi giá trị mới của bộ đếm cần dựa vào giá trị trước đó, cách nào phù hợp?

A. Sửa trực tiếp biến `count` trong component  
B. Gọi `setCount(previous => previous + 1)`  
C. Gán `count = count + 1` trong handler  
D. Đưa bộ đếm vào một biến toàn cục  

**Đáp án:** B. **Giải thích:** Hàm cập nhật nhận trạng thái trước đó do React cung cấp; các lựa chọn còn lại không cập nhật state đúng cách.

### Câu 3

Cách nào cập nhật một mục trong mảng state theo hướng bất biến?

A. Gọi `items.splice(index, 1)` rồi giữ nguyên mảng  
B. Gán `items[index].done = true`  
C. Dùng `map` để trả về mảng mới  
D. Gọi `items.push(updatedItem)`  

**Đáp án:** C. **Giải thích:** `map` tạo mảng mới và có thể tạo đối tượng mới cho mục cần đổi; các lựa chọn khác sửa dữ liệu hiện có.

### Câu 4

Khi một trạng thái có nhiều loại hành động liên quan và quy tắc chuyển đổi, nhận định nào đúng? (chọn nhiều)

A. `useReducer` có thể tập trung logic chuyển trạng thái trong một reducer.  
B. Reducer nên sửa trực tiếp đối tượng state để tránh tạo dữ liệu mới.  
C. Action có thể mô tả sự kiện như thêm hoặc xóa một mục.  
D. Reducer nên gọi API để lấy dữ liệu mỗi lần chạy.  

**Đáp án:** A, C. **Giải thích:** Reducer có thể gom quy tắc bất biến và action mô tả sự kiện. Reducer không nên sửa state hoặc thực hiện tác dụng phụ như gọi API.

### Câu 5

Đúng hay sai: Gọi hàm setter làm biến state trong handler hiện tại đổi ngay lập tức thành giá trị mới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Handler đang chạy với giá trị của lần kết xuất hiện tại; setter yêu cầu React cập nhật và kết xuất lại.

### Câu 6

Đâu là mô tả đúng về reducer dễ dự đoán?

A. Cùng trạng thái và action thì trả cùng trạng thái kế tiếp, không sửa đầu vào.  
B. Reducer tùy ý đổi DOM và gửi yêu cầu mạng khi được gọi.  
C. Reducer chỉ hoạt động nếu nhận trực tiếp sự kiện trình duyệt.  
D. Reducer cần thay đổi một biến bên ngoài để lưu kết quả.  

**Đáp án:** A. **Giải thích:** Reducer nên là phép chuyển đổi thuần từ state và action sang state mới; DOM, mạng và biến ngoài làm logic khó dự đoán.

### Câu 7

Bạn sẽ giải thích thế nào về khác biệt thực tế giữa `useState` và `useReducer`?

**Đáp án:** `useState` tiện cho một vài giá trị đơn giản và cập nhật trực tiếp. `useReducer` phù hợp khi nhiều loại hành động cùng thay đổi một trạng thái có cấu trúc, vì các quy tắc chuyển đổi được gom trong reducer.

## 12. Tóm tắt kiến thức

- Trạng thái cục bộ là dữ liệu component ghi nhớ giữa các lần kết xuất; cập nhật nó khiến React có thể kết xuất giao diện mới.
- Dùng setter để cập nhật state, và dùng hàm cập nhật khi kết quả phụ thuộc giá trị trước đó.
- Cập nhật đối tượng và mảng theo hướng bất biến bằng cách tạo giá trị mới.
- `useReducer` gom nhiều hành động và quy tắc chuyển đổi; reducer nên thuần, không sửa state hay tạo tác dụng phụ.
- Chọn hook dựa trên độ phức tạp của trạng thái và logic, không dựa trên thói quen dùng một hook cho mọi việc.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- React: State và cập nhật state
- React: Reducer và `useReducer`

## 14. Bài học tiếp theo

Tiếp tục với [useEffect và đồng bộ hóa với hệ thống bên ngoài](./03-useeffect-va-dong-bo-hoa-voi-he-thong-ben-ngoai.md) để học cách kết nối component với những hệ thống nằm ngoài quá trình kết xuất React.
