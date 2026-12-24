---
id: "react--10"
title: "Sự kiện, biểu mẫu và kết xuất giao diện"
description: "Sau bài này, bạn có thể xử lý sự kiện React, xây dựng biểu mẫu có kiểm tra dữ liệu và kết xuất giao diện phù hợp với trạng thái."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "forms", "events"]
objectives:
  - "Giải thích cách React xử lý sự kiện và cập nhật giao diện từ dữ liệu."
  - "So sánh controlled input với input không được kiểm soát bởi state."
  - "Vận dụng kiểm tra dữ liệu biểu mẫu và kết xuất có điều kiện."
  - "Tạo danh sách có key ổn định và hiển thị trạng thái rỗng phù hợp."
prerequisites:
  - "Ôn tập: Khởi tạo và cấu trúc ứng dụng"
assessment: true
---

# Sự kiện, biểu mẫu và kết xuất giao diện

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn nối thao tác của người dùng với dữ liệu và giao diện React. Bạn sẽ biết cách xử lý sự kiện, kiểm tra biểu mẫu, rồi kết xuất nội dung theo trạng thái hiện tại.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một giao diện tương tác thay đổi khi người dùng gõ, chọn, gửi biểu mẫu hoặc khi dữ liệu chưa sẵn sàng. Trong React, ta mô tả giao diện dựa trên dữ liệu hiện tại và gắn hàm xử lý vào các phần tử cần tương tác. Cách làm này tiếp nối tư duy JSX, component và props đã học ở các bài trước. Bài này tập trung vào sự kiện, biểu mẫu, kiểm tra dữ liệu, kết xuất có điều kiện và danh sách.

## 2. Mục tiêu học tập

- [ ] Giải thích cách React xử lý sự kiện và cập nhật giao diện từ dữ liệu.
- [ ] So sánh controlled input với input không được kiểm soát bởi state.
- [ ] Vận dụng kiểm tra dữ liệu biểu mẫu và kết xuất có điều kiện.
- [ ] Tạo danh sách có key ổn định và hiển thị trạng thái rỗng phù hợp.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ lại [Ôn tập: Khởi tạo và cấu trúc ứng dụng](../02-khoi-tao-va-cau-truc-ung-dung/05-on-tap-khoi-tao-va-cau-truc-ung-dung.md). Hai ý quan trọng: component trả về JSX để mô tả giao diện; props truyền dữ liệu từ component cha xuống component con. Trong ví dụ, `useState` lưu dữ liệu thay đổi và khiến React kết xuất lại khi state được cập nhật.

## 4. Thử đoán trước

1. Vì sao `onClick={handleClick}` khác với `onClick={handleClick()}`?
2. Khi một ô nhập được điều khiển bởi state, dữ liệu hiện tại nằm ở đâu?
3. Nếu danh sách rỗng, giao diện nên hiển thị điều gì thay vì một vùng trắng khó hiểu?

## 5. Kiến thức cốt lõi

### 5.1. Sự kiện theo quy ước React

**Event handling** (xử lý sự kiện) là cách component phản hồi thao tác như nhấp nút, nhập ký tự hoặc gửi biểu mẫu. React dùng tên thuộc tính dạng camelCase, chẳng hạn `onClick`, `onChange`, `onSubmit`; giá trị của thuộc tính là một hàm.

```jsx
function SaveButton() {
  function handleClick() {
    console.log("Đã nhấn lưu");
  }

  return <button onClick={handleClick}>Lưu</button>;
}
```

React gọi hàm khi sự kiện xảy ra. Không thêm dấu ngoặc ở JSX nếu muốn truyền hàm để gọi sau: `onClick={handleClick}`. Viết `onClick={handleClick()}` sẽ gọi hàm ngay trong lúc kết xuất. Hàm xử lý có thể nhận đối tượng sự kiện, ví dụ `function handleChange(event) { ... }`; với input, `event.target.value` là giá trị đang nhập.

### 5.2. Biểu mẫu và controlled input

**Controlled input** (ô nhập được điều khiển) có giá trị gắn với state React. Khi người dùng nhập, `onChange` cập nhật state, rồi `value` nhận dữ liệu mới. Nhờ vậy, component nắm dữ liệu hiện tại để kiểm tra hoặc dùng khi gửi.

```jsx
const [name, setName] = useState("");

<input
  value={name}
  onChange={(event) => setName(event.target.value)}
/>
```

Input không có `value` điều khiển từ state thường được gọi là **uncontrolled input** (ô nhập không được điều khiển). Trình duyệt giữ giá trị của nó; cách này có thể phù hợp với một số trường hợp đơn giản, nhưng khi cần kiểm tra tức thời hoặc đồng bộ nhiều phần giao diện, controlled input thường dễ quản lý hơn. Với một input, state thường là chuỗi; checkbox thường dùng thuộc tính `checked` với giá trị boolean.

### 5.3. Kiểm tra dữ liệu biểu mẫu

**Form validation** (kiểm tra dữ liệu biểu mẫu) xác định dữ liệu nhập có đáp ứng quy tắc trước khi chấp nhận hay gửi đi. Có thể kiểm tra khi người dùng nhập hoặc lúc gửi. Ví dụ quy tắc: tên không được để trống sau khi bỏ khoảng trắng đầu cuối; email cần có nội dung.

Trong `onSubmit`, gọi `event.preventDefault()` để ngăn trình duyệt tải lại trang theo hành vi gửi mặc định khi ứng dụng muốn tự xử lý. Sau đó kiểm tra dữ liệu và hiển thị lỗi gần trường liên quan. Kiểm tra phía giao diện giúp phản hồi nhanh, nhưng dữ liệu gửi tới máy chủ vẫn cần được kiểm tra ở phía máy chủ trong ứng dụng thực tế.

### 5.4. Kết xuất có điều kiện

**Conditional rendering** (kết xuất có điều kiện) là chọn JSX dựa trên điều kiện hoặc trạng thái. Có thể dùng toán tử ba ngôi khi cần một trong hai nhánh, hoặc `&&` khi chỉ cần hiện một phần tử nếu điều kiện đúng.

```jsx
{isSent ? <p>Đã gửi.</p> : <p>Chưa gửi.</p>}
{error && <p role="alert">{error}</p>}
```

Tránh biểu thức `count && <p>...</p>` nếu `count` có thể bằng `0`, vì JavaScript có thể kết xuất số 0. Hãy dùng điều kiện boolean rõ như `count > 0 && ...`.

### 5.5. Danh sách, key và trạng thái rỗng

**List rendering** (kết xuất danh sách) thường dùng `map` để chuyển từng mục dữ liệu thành JSX. Mỗi phần tử trực tiếp trong danh sách cần một **key** (khóa) ổn định để React nhận ra mục nào tương ứng giữa các lần kết xuất. Ưu tiên mã định danh vốn có của dữ liệu, như `item.id`; tránh dùng chỉ số mảng nếu danh sách có thể thêm, xóa hoặc sắp xếp lại.

**Empty state** (trạng thái rỗng) là nội dung hiển thị khi chưa có mục nào, chẳng hạn lời nhắc thêm mục đầu tiên. Nó giúp người dùng hiểu tình trạng hiện tại và hành động tiếp theo.

| Tình huống | Cách kết xuất | Lưu ý |
|---|---|---|
| Có dữ liệu | `items.map(...)` | Mỗi phần tử có key ổn định |
| Không có dữ liệu | Hiện lời nhắc hoặc thông tin phù hợp | Không để vùng trống gây khó hiểu |
| Dữ liệu đang tải | Hiện trạng thái đang tải | Phân biệt với danh sách rỗng |
| Có lỗi | Hiện thông báo lỗi | Cho biết cách xử lý nếu có thể |

Luồng tổng quát:

```mermaid
flowchart TD
  A["Người dùng thao tác"] --> B["Hàm xử lý sự kiện"]
  B --> C["Cập nhật state"]
  C --> D["React kết xuất JSX"]
  D --> E["Người dùng thấy giao diện mới"]
```

## 6. Giải thích chi tiết

Một sự kiện thường khởi đầu chuỗi thay đổi: người dùng thao tác, hàm xử lý đọc dữ liệu hoặc sự kiện, state được cập nhật, React kết xuất giao diện mới. Ta không tự tìm phần tử DOM rồi sửa nội dung cho mỗi thao tác; thay vào đó, mô tả giao diện tương ứng với state. Đây là lý do state cần phản ánh dữ liệu mà giao diện phụ thuộc.

Biểu mẫu thường cần ít nhất state cho giá trị nhập và có thể thêm state cho thông báo lỗi hoặc trạng thái gửi. Với form có nhiều trường, có thể gom các giá trị vào object state. Dù tổ chức thế nào, cần đảm bảo `value` và `onChange` phối hợp: nếu đặt `value` cố định mà không cập nhật state, người dùng có thể không sửa được nội dung.

> [!TIP] Mẹo nhập liệu
> Tạo một hàm xử lý rõ tên như `handleNameChange` hoặc `handleSubmit`. Tên hàm cho biết hành động và giúp JSX dễ đọc khi form có nhiều trường.

Khi kiểm tra dữ liệu, hãy nghĩ đến cả thời điểm và cách trình bày. Kiểm tra khi nhập có thể giúp người dùng nhận phản hồi sớm; kiểm tra lúc gửi giúp đảm bảo không xử lý dữ liệu chưa hợp lệ. Thông báo nên cụ thể: “Tên không được để trống” hữu ích hơn “Dữ liệu sai”. Không xóa nội dung người dùng đã nhập chỉ vì một trường chưa hợp lệ.

> [!WARNING] Kiểm tra dữ liệu
> Kiểm tra ở giao diện không thay thế kiểm tra ở máy chủ. Người dùng có thể gửi yêu cầu mà không chạy giao diện React, nên máy chủ phải tự xác thực dữ liệu trước khi lưu hoặc xử lý.

Kết xuất danh sách cần key ổn định vì React cần ghép phần tử ở lần kết xuất mới với phần tử trước đó. Nếu dùng chỉ số mảng, khi xóa một mục ở giữa, chỉ số các mục sau thay đổi; điều này có thể khiến trạng thái nội bộ của phần tử giao diện bị ghép nhầm. Key không cần hiển thị cho người dùng và cũng không phải prop thông thường truyền xuống component.

Trạng thái rỗng khác với trạng thái đang tải. “Chưa có công việc nào” không giống “Đang tải công việc”. Nếu giao diện có nhiều trạng thái, hãy biểu diễn điều kiện theo thứ tự dễ hiểu: lỗi, đang tải, rỗng, rồi danh sách dữ liệu. Điều này ngăn một danh sách rỗng tạm thời bị hiểu nhầm là không có dữ liệu.

## 7. Ví dụ minh họa

Giả sử bạn xây dựng danh sách việc cần làm. Người dùng nhập tên việc, bấm “Thêm”; nếu tên rỗng thì hiện lỗi, nếu hợp lệ thì mục mới xuất hiện. Dữ liệu mỗi mục có `id` riêng.

```jsx
import { useState } from "react";

function TaskForm() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const name = text.trim();
    if (!name) {
      setError("Hãy nhập tên công việc.");
      return;
    }

    setItems((current) => [...current, { id: crypto.randomUUID(), name }]);
    setText("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="task">Công việc</label>
      <input id="task" value={text} onChange={(event) => setText(event.target.value)} />
      <button type="submit">Thêm</button>
      {error && <p role="alert">{error}</p>}
      {items.length === 0 ? (
        <p>Chưa có công việc nào. Hãy thêm mục đầu tiên.</p>
      ) : (
        <ul>{items.map((item) => <li key={item.id}>{item.name}</li>)}</ul>
      )}
    </form>
  );
}
```

Bước một, `text` là nguồn dữ liệu cho input: `value={text}` hiển thị state và `onChange` cập nhật state. Bước hai, `onSubmit` nhận sự kiện và ngăn tải lại trang. Bước ba, `trim()` loại khoảng trắng ở hai đầu; nếu kết quả rỗng, component đặt thông báo lỗi rồi dừng hàm bằng `return`. Bước bốn, khi hợp lệ, updater nhận danh sách hiện tại và tạo mảng mới có thêm mục. `crypto.randomUUID()` tạo định danh cho mục trong trình duyệt hỗ trợ API này; trong ứng dụng có dữ liệu từ máy chủ, hãy dùng định danh do dữ liệu cung cấp. Cuối cùng, biểu thức điều kiện chọn lời nhắc khi danh sách rỗng, còn `map` kết xuất từng mục với key là `item.id`.

## 8. Thực hành

Tạo component `ShoppingList` có ô nhập tên món hàng và nút thêm. Khi gửi form, bỏ khoảng trắng ở đầu cuối; nếu rỗng, hiện thông báo lỗi. Nếu hợp lệ, thêm món vào danh sách với một định danh ổn định và xóa nội dung input. Khi chưa có món hàng, hãy hiện lời nhắc rõ ràng.

- [ ] Dùng controlled input với `value` và `onChange`.
- [ ] Xử lý form bằng `onSubmit` và gọi `preventDefault()`.
- [ ] Kiểm tra chuỗi sau khi dùng `trim()`.
- [ ] Hiển thị lỗi khi dữ liệu rỗng và xóa lỗi khi gửi hợp lệ.
- [ ] Dùng key ổn định và có trạng thái rỗng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
import { useState } from "react";

function ShoppingList() {
  const [name, setName] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Hãy nhập tên món hàng.");
      return;
    }
    setItems((current) => [...current, { id: crypto.randomUUID(), name: trimmedName }]);
    setName("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="item">Món hàng</label>
      <input id="item" value={name} onChange={(event) => setName(event.target.value)} />
      <button type="submit">Thêm</button>
      {error && <p role="alert">{error}</p>}
      {items.length === 0 ? <p>Danh sách đang trống.</p> : (
        <ul>{items.map((item) => <li key={item.id}>{item.name}</li>)}</ul>
      )}
    </form>
  );
}
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm truyền hàm với gọi hàm** — `onClick={handleClick}` truyền hàm để React gọi khi nhấp; `onClick={handleClick()}` gọi ngay trong lúc kết xuất.
- **Nhầm input có state với input tự quản lý** — controlled input đọc `value` từ state và cập nhật qua `onChange`; input không được điều khiển để trình duyệt giữ giá trị.
- **Nhầm key là vị trí phần tử** — key cần ổn định qua các lần kết xuất; chỉ số mảng không phù hợp khi danh sách thay đổi thứ tự hoặc bị xóa/chèn.
- **Nhầm danh sách rỗng với đang tải** — rỗng nghĩa là hiện không có mục; đang tải nghĩa là chưa nhận xong dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi từ một lần nhấp đến giao diện React mới.
2. Vì sao controlled input cần cả `value` lẫn `onChange`?
3. Bạn sẽ kiểm tra dữ liệu form nào trước khi thêm một mục?
4. Vì sao key ổn định quan trọng khi xóa một phần tử giữa danh sách?

## 11. Câu hỏi ôn tập

### Câu 1

Trong JSX, cách nào truyền hàm để chạy khi nút được nhấp?

A. `onClick={handleClick}`  
B. `onClick="handleClick"`  
C. `onClick={handleClick()}`  
D. `onClick={return handleClick}`  

**Đáp án:** A. **Giải thích:** React nhận tham chiếu hàm ở A và gọi khi có sự kiện. B là chuỗi, C gọi hàm ngay trong lúc kết xuất, còn D không phải biểu thức JSX hợp lệ theo cách viết này.

### Câu 2

Một input controlled thường lấy giá trị đang hiển thị từ đâu?

A. Từ thuộc tính `id` của phần tử input  
B. Từ state React được gắn vào thuộc tính `value`  
C. Từ tên hàm xử lý sự kiện  
D. Từ key của phần tử cha  

**Đáp án:** B. **Giải thích:** State cung cấp giá trị cho `value`, còn `onChange` cập nhật state khi người dùng nhập. Các thuộc tính còn lại không giữ nội dung hiện tại của input.

### Câu 3

Khi xử lý `onSubmit` trong ứng dụng React, `event.preventDefault()` thường được dùng để làm gì?

A. Xóa toàn bộ state của form  
B. Tạo key cho mọi phần tử trong danh sách  
C. Ngăn hành vi gửi mặc định như tải lại trang để component tự xử lý  
D. Đảm bảo dữ liệu hợp lệ ở máy chủ  

**Đáp án:** C. **Giải thích:** C ngăn hành vi mặc định của trình duyệt để mã ứng dụng xử lý việc gửi. Nó không xóa state, tạo key hay thay thế xác thực phía máy chủ.

### Câu 4

Giả sử danh sách công việc có thể xóa và sắp xếp lại. Cách chọn key nào phù hợp nhất?

A. Dùng cùng một chuỗi cố định cho mọi mục  
B. Dùng nội dung của nút thêm  
C. Dùng chỉ số mảng trong mọi trường hợp  
D. Dùng mã định danh ổn định gắn với từng mục  

**Đáp án:** D. **Giải thích:** Mã định danh ổn định giúp React nhận đúng mục qua các lần kết xuất. Key trùng lặp hoặc thay đổi theo vị trí có thể làm ghép sai khi danh sách biến đổi.

### Câu 5

Khi nào nên hiện trạng thái rỗng?

A. Khi chưa có mục nào để hiển thị và không còn ở trạng thái tải  
B. Mỗi lần component được kết xuất, bất kể danh sách có dữ liệu  
C. Chỉ khi form phát sinh lỗi cú pháp  
D. Khi dữ liệu vẫn đang chờ tải về  

**Đáp án:** A. **Giải thích:** Trạng thái rỗng dành cho trường hợp hiện không có mục để hiển thị. Đang tải là trạng thái riêng; danh sách có dữ liệu cũng không nên hiện lời nhắc rỗng.

### Câu 6

(chọn nhiều) Chọn các nhận định đúng về kiểm tra dữ liệu biểu mẫu.

A. Có thể kiểm tra chuỗi sau khi bỏ khoảng trắng đầu cuối.  
B. Kiểm tra ở giao diện làm cho máy chủ không cần xác thực dữ liệu.  
C. Thông báo lỗi cụ thể có thể giúp người dùng biết cách sửa.  
D. Khi một trường không hợp lệ, nên xóa mọi giá trị người dùng đã nhập.  

**Đáp án:** A, C. **Giải thích:** `trim()` giúp phát hiện chuỗi chỉ có khoảng trắng, còn lỗi cụ thể hướng dẫn cách sửa. Máy chủ vẫn cần kiểm tra dữ liệu; xóa toàn bộ nội dung nhập không phải cách xử lý mặc định phù hợp.

### Câu 7

Đúng hay sai: Trong một biểu thức kết xuất danh sách, key ổn định giúp React nhận diện phần tử tương ứng giữa các lần kết xuất.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Key ổn định hỗ trợ React ghép phần tử với dữ liệu tương ứng khi danh sách thay đổi. Key không phải nội dung hiển thị cho người dùng.

### Câu 8

Vì sao không nên dùng `count && <p>{count}</p>` nếu `count` có thể bằng 0?

**Đáp án:** Khi `count` bằng 0, biểu thức `&&` trả về số 0 và React có thể hiển thị số đó. Dùng `count > 0 && ...` tạo điều kiện boolean rõ ràng hơn.

## 12. Tóm tắt kiến thức

- Truyền hàm vào thuộc tính sự kiện camelCase như `onClick` và `onSubmit`.
- Controlled input lấy giá trị từ state và cập nhật state qua `onChange`.
- Kiểm tra dữ liệu trước khi xử lý; xác thực phía giao diện không thay cho xác thực máy chủ.
- Dùng điều kiện để biểu diễn lỗi, trạng thái gửi và trạng thái rỗng rõ ràng.
- Kết xuất danh sách với key ổn định gắn với từng mục dữ liệu.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- React: Responding to Events
- React: Managing State
- React: Rendering Lists
- HTML Forms

## 14. Bài học tiếp theo

Tiếp tục với [useState và useReducer](./02-usestate-va-usereducer.md) để quản lý trạng thái component có cấu trúc và xử lý các cập nhật phức tạp hơn.
