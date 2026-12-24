---
id: "react--13"
title: "useRef, hook tùy chỉnh và quy tắc hooks"
description: "Sau bài này, bạn có thể dùng ref cho DOM và dữ liệu không cần kết xuất lại, tách logic thành hook tùy chỉnh, và áp dụng đúng quy tắc hooks."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "hooks", "useref"]
objectives:
  - "Giải thích sự khác nhau giữa ref và state, đồng thời dùng ref để truy cập DOM hoặc lưu giá trị không cần kết xuất lại."
  - "Tạo hook tùy chỉnh để chia sẻ logic có trạng thái giữa các component."
  - "Liệt kê và vận dụng quy tắc gọi hooks trong component và hook tùy chỉnh."
  - "Nhận biết trường hợp nên dùng state, hàm thường hoặc logic khác thay vì hook."
prerequisites:
  - "useEffect và đồng bộ hóa với hệ thống bên ngoài"
assessment: true
---

# useRef, hook tùy chỉnh và quy tắc hooks

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách giữ tham chiếu tới DOM hoặc giá trị không cần cập nhật giao diện, cách đóng gói logic lặp lại thành hook tùy chỉnh và những quy tắc giúp React theo dõi hooks chính xác.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

State là nơi lưu dữ liệu mà giao diện cần phản ánh; mỗi lần cập nhật state, React có thể kết xuất lại component. Tuy nhiên, đôi khi ta cần tập trung vào ô nhập hoặc giữ một mã định danh mà thay đổi của nó không cần vẽ lại giao diện. **useRef** (hook tạo tham chiếu) đáp ứng nhu cầu đó. Khi nhiều component cần cùng một kiểu logic có trạng thái, **custom hook** (hook tùy chỉnh) giúp gom logic và tái sử dụng. Các quy tắc hooks bảo đảm React ghép đúng trạng thái với đúng lần gọi.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa ref và state, đồng thời dùng ref để truy cập DOM hoặc lưu giá trị không cần kết xuất lại.
- [ ] Tạo hook tùy chỉnh để chia sẻ logic có trạng thái giữa các component.
- [ ] Liệt kê và vận dụng quy tắc gọi hooks trong component và hook tùy chỉnh.
- [ ] Nhận biết trường hợp nên dùng state, hàm thường hoặc logic khác thay vì hook.

## 3. Kiến thức cần chuẩn bị

Ôn lại [useEffect và đồng bộ hóa với hệ thống bên ngoài](./03-useeffect-va-dong-bo-hoa-voi-he-thong-ben-ngoai.md). Cần nhớ rằng state được cập nhật bằng hàm setter và việc cập nhật state khiến React kết xuất lại; component là hàm mô tả giao diện dựa trên dữ liệu đầu vào và state hiện tại.

## 4. Thử đoán trước

1. Nếu thay đổi một biến ref, giao diện có tự cập nhật không?
2. Hook có thể được gọi bên trong một nhánh if không?
3. Hai component gọi cùng một custom hook có dùng chung một state không?

## 5. Kiến thức cốt lõi

### 5.1. Ref khác state như thế nào?

**ref** (tham chiếu) là đối tượng có thuộc tính `current`. Gọi `useRef(initialValue)` tạo một đối tượng ref ổn định qua các lần kết xuất của component. Ta có thể thay `ref.current`, nhưng việc thay đổi này không yêu cầu React kết xuất lại.

| Đặc điểm | State | Ref |
|---|---|---|
| Đọc và ghi | Qua state và hàm setter | Qua thuộc tính `current` |
| Thay đổi gây kết xuất lại | Có, khi cập nhật state | Không |
| Phù hợp | Dữ liệu cần hiển thị | DOM hoặc dữ liệu nội bộ không cần hiển thị ngay |

Nếu thay đổi giá trị phải làm nội dung, lớp hoặc trạng thái hiển thị đổi theo, hãy dùng state. Nếu giá trị chỉ phục vụ thao tác như lưu mã timer, ref có thể phù hợp hơn.

### 5.2. Dùng ref với DOM

Khi truyền ref vào thuộc tính `ref` của một phần tử DOM, React gán phần tử đó cho `current` sau khi phần tử được tạo. Ví dụ, `inputRef.current` trỏ tới ô nhập. Có thể gọi `focus()` trong một trình xử lý sự kiện để đưa con trỏ vào ô.

### 5.3. Ref lưu giá trị không cần kết xuất

Ref có thể giữ một giá trị giữa các lần kết xuất, chẳng hạn mã timer hoặc giá trị trước đó cần cho một thao tác. Không dùng ref để thay state cho dữ liệu người dùng nhìn thấy; React không biết cần cập nhật giao diện khi `current` đổi.

### 5.4. Hook tùy chỉnh chia sẻ logic

Tên hook tùy chỉnh bắt đầu bằng `use`, tiếp theo là tên mô tả như `useCounter` hoặc `useWindowWidth`. Hook có thể gọi các hook khác và trả về state, hàm xử lý hay dữ liệu cần thiết. Mỗi lần một component gọi hook, hook đó có state riêng cho component ấy; custom hook chia sẻ logic, không tự tạo một kho state chung.

### 5.5. Quy tắc gọi hooks

Gọi hooks ở cấp cao nhất của function component hoặc custom hook. Không gọi trong vòng lặp, điều kiện, hàm lồng, trình xử lý sự kiện hay hàm thông thường. Gọi chúng theo cùng thứ tự ở mỗi lần render. Quy tắc này giúp React liên kết từng lần gọi với trạng thái tương ứng.

Sơ đồ luồng hợp lệ:

```mermaid
flowchart TD
  A["React gọi component"] --> B["Hooks được gọi theo thứ tự ổn định"]
  B --> C["Component trả về giao diện"]
  C --> D["React xử lý cập nhật"]
  D --> A
```

### 5.6. Khi nào không nên dùng hook?

Không tạo hook chỉ để bọc một phép tính thuần đơn giản hoặc một hàm tiện ích không dùng state, effect hay hook khác. Hàm JavaScript thường dễ hiểu hơn cho việc đó. Không dùng ref để chứa dữ liệu giao diện cần phản ứng tức thì. Cũng không cần hook tùy chỉnh nếu một đoạn logic chỉ xuất hiện một lần và việc tách ra làm luồng đọc khó theo dõi hơn.

## 6. Giải thích chi tiết

**useRef** nhận giá trị khởi tạo và trả về cùng một đối tượng ref giữa các lần render của một component. Giá trị `current` có thể đọc và ghi trong sự kiện hoặc effect. Gắn ref vào phần tử DOM cho React biết nơi lưu node tương ứng. Không đọc hoặc ghi `current` như một cách điều khiển giao diện trong lúc render; việc đó làm luồng dữ liệu khó dự đoán và có thể tạo kết quả không nhất quán.

Custom hook là một hàm JavaScript tuân theo quy tắc hooks. Nó có thể gọi `useState`, `useEffect` và hook khác ở cấp cao nhất. Tách phần logic, không phải tách giao diện mặc định: hai component có thể dùng cùng `useCounter` nhưng mỗi component có bộ đếm độc lập. Nếu cần trạng thái dùng chung giữa nhiều component, cần đặt state ở component cha hoặc dùng cơ chế chia sẻ phù hợp; custom hook một mình không làm state thành toàn cục.

> [!TIP] Chọn đúng nơi
> Hãy tự hỏi: “Giá trị này có làm giao diện thay đổi không?” Nếu có, thường chọn state. Nếu chỉ cần lưu lại để thao tác sau mà không vẽ lại, cân nhắc ref.

> [!WARNING] Thứ tự cố định
> Viết `if (enabled) { useEffect(...) }` là sai. Khi điều kiện đổi, số lần gọi hoặc thứ tự hooks có thể đổi. Hãy gọi hook ở cấp cao nhất rồi đặt điều kiện bên trong callback effect hoặc trong phần giao diện phù hợp.

Một handler như `handleClick` thông thường không phải hook và có thể được gọi khi sự kiện xảy ra. Một hàm tiện ích như `formatName(name)` cũng không cần tiền tố `use`. Tiền tố `use` giúp nhận diện hàm tuân theo quy tắc hook và để công cụ phân tích mã kiểm tra cách gọi.

## 7. Ví dụ minh họa

Giả sử một trang có nút “Tìm kiếm”. Khi bấm nút, ứng dụng cần đưa con trỏ vào ô từ khóa. Ô nhập là một phần tử DOM cụ thể, còn thao tác focus không cần lưu thành dữ liệu giao diện.

1. Khai báo `const inputRef = useRef(null)` trong component.
2. Gắn `ref={inputRef}` vào `<input>`.
3. Trong handler của nút, kiểm tra `inputRef.current` rồi gọi `focus()`.
4. Không cần state cho node DOM: React không cần kết xuất lại chỉ vì ta yêu cầu ô nhập nhận focus.

```jsx
import { useRef } from "react";

function SearchBox() {
  const inputRef = useRef(null);

  function focusSearch() {
    inputRef.current?.focus();
  }

  return (
    <div>
      <input ref={inputRef} aria-label="Từ khóa tìm kiếm" />
      <button type="button" onClick={focusSearch}>
        Tìm kiếm
      </button>
    </div>
  );
}
```

Cú pháp `?.` chỉ gọi `focus()` khi node đã có. React gán node sau khi render, vì vậy handler của người dùng thường chạy ở thời điểm thích hợp. Nếu cần tập trung ngay sau khi một điều kiện render thay đổi, effect có thể phối hợp với ref.

Ví dụ tiếp, hai component cần logic tăng giảm giống nhau. Có thể viết `useCounter(initialValue)` chứa state và các hàm thay đổi state, rồi gọi trong từng component. Mỗi component nhận một bộ đếm riêng. Nếu logic chỉ là hàm tính `n + 1`, không có state hay hook, thì chỉ cần hàm thường.

## 8. Thực hành

Tạo component `NameForm` có ô nhập tên và nút “Tập trung vào ô nhập”. Dùng ref để focus ô nhập khi bấm nút. Sau đó mô tả một giá trị khác phù hợp để lưu bằng ref và giải thích vì sao.

- [ ] Gọi `useRef(null)` ở cấp cao nhất của component.
- [ ] Gắn ref vào ô nhập.
- [ ] Gọi `focus()` trong handler, có kiểm tra node.
- [ ] Không dùng ref thay cho state nếu cần hiển thị tên đã nhập trực tiếp trong giao diện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
import { useRef } from "react";

function NameForm() {
  const nameRef = useRef(null);

  function focusName() {
    nameRef.current?.focus();
  }

  return (
    <div>
      <input ref={nameRef} aria-label="Tên" />
      <button type="button" onClick={focusName}>
        Tập trung vào ô nhập
      </button>
    </div>
  );
}
```

Có thể dùng ref để lưu mã timer cần hủy về sau, vì mã đó không cần xuất hiện trên giao diện. Nếu cần hiển thị nội dung ô nhập như một lời chào cập nhật theo từng phím, hãy dùng state.

</details>

## 9. Những lỗi thường gặp

- **Nhầm ref với state** — `ref.current` đổi nhưng không kích hoạt render; dùng state cho dữ liệu hiển thị.
- **Nhầm custom hook với state dùng chung** — hook giúp tái sử dụng logic, nhưng mỗi component gọi thường có state riêng.
- **Nhầm hook với hàm tiện ích** — hook bắt đầu bằng `use` và tuân thủ quy tắc gọi; phép biến đổi thuần có thể là hàm thường.
- **Gọi hook có điều kiện** — giữ lời gọi ở cấp cao nhất để thứ tự không đổi giữa các lần render.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng lời của bạn vì sao cập nhật ref không làm giao diện render lại.
2. Hãy nêu một trường hợp dùng ref để tương tác với DOM.
3. Hãy giải thích custom hook tái sử dụng điều gì và mỗi component nhận state ra sao.
4. Hãy viết lại quy tắc vị trí và thứ tự gọi hooks theo cách bạn dễ nhớ.

## 11. Câu hỏi ôn tập

### Câu 1

Khi nào cập nhật `ref.current` tự khiến React kết xuất lại component?

A. Mỗi lần gán một chuỗi mới  
B. Khi ref được gắn vào phần tử input  
C. Việc cập nhật ref tự nó không yêu cầu kết xuất lại  
D. Chỉ khi component có thêm một nút  

**Đáp án:** C. **Giải thích:** Ref giữ giá trị qua các lần render nhưng thay đổi `current` không kích hoạt render. Dữ liệu cần phản ánh trên giao diện nên được quản lý bằng state.

### Câu 2

Muốn đưa focus vào một ô nhập khi người dùng bấm nút, cách nào phù hợp?

A. Gắn ref vào input rồi gọi `inputRef.current?.focus()` trong handler  
B. Gọi `useRef` bên trong handler sau khi nút được bấm  
C. Đọc node input từ DOM trong JSX bằng `document.querySelector`  
D. Thay toàn bộ component bằng một hàm xử lý sự kiện  

**Đáp án:** A. **Giải thích:** Ref được khai báo ở cấp component và gắn vào node. Handler có thể dùng node khi người dùng thao tác; hook không được gọi bên trong handler.

### Câu 3

Hai component độc lập cùng gọi `useCounter(0)`. Điều gì thường đúng?

A. Cả hai bắt buộc cùng chia sẻ một biến đếm toàn cục  
B. Mỗi component có state riêng nhưng dùng chung cách tổ chức logic  
C. Hook thứ hai bị bỏ qua vì tên hook giống nhau  
D. State được chuyển thành thuộc tính DOM  

**Đáp án:** B. **Giải thích:** Custom hook tái sử dụng logic. State được tạo bởi hook thuộc về từng lần component gọi hook.

### Câu 4

Đúng hay sai: Nhận định sau đúng hay sai: Có thể gọi `useState` bên trong nhánh `if` miễn là nhánh đó ban đầu luôn đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hooks phải được gọi ở cấp cao nhất với thứ tự ổn định trong mọi lần render. Việc nhánh điều kiện hiện đang đúng không loại bỏ rủi ro thứ tự thay đổi về sau.

### Câu 5

Trường hợp nào phù hợp nhất với một hàm thường thay vì custom hook?

A. Lưu state cho bộ đếm trong component  
B. Đồng bộ đăng ký sự kiện ngoài component  
C. Tập trung vào phần tử DOM được tham chiếu  
D. Chuyển một chuỗi thành chữ hoa bằng phép tính thuần  

**Đáp án:** D. **Giải thích:** Phép chuyển đổi thuần không cần state, effect hay hook khác nên hàm thường là đủ. Các trường hợp còn lại có thể cần hook hoặc ref.

### Câu 6

(chọn nhiều) Chọn các thực hành đúng khi xây custom hook.

A. Đặt tên bắt đầu bằng `use` và tên mô tả mục đích  
B. Gọi hook bên trong vòng lặp để áp dụng cho từng mục  
C. Có thể gọi hook khác ở cấp cao nhất bên trong custom hook  
D. Giả định mọi component gọi custom hook đều dùng chung một state  

**Đáp án:** A, C. **Giải thích:** Tên bắt đầu bằng `use` thể hiện quy ước hook; custom hook được phép gọi hook khác ở cấp cao nhất. Hooks không được gọi trong vòng lặp, và state hook không tự trở thành state toàn cục.

### Câu 7

Đúng hay sai: Nếu giá trị cần thay đổi làm giao diện cập nhật, ref luôn là lựa chọn tốt hơn state vì ref không gây render.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chính nhu cầu cập nhật giao diện là lý do dùng state. Ref không yêu cầu React render lại khi `current` thay đổi.

### Câu 8

Vì sao React yêu cầu gọi hooks ở cùng thứ tự trong mỗi lần render component?

**Đáp án:** React dựa vào thứ tự gọi để ghép mỗi hook với state và dữ liệu tương ứng của component. Nếu gọi hook theo điều kiện hoặc vòng lặp khiến thứ tự thay đổi, việc ghép đó có thể sai.

## 12. Tóm tắt kiến thức

- `useRef` tạo đối tượng có `current`, giữ ổn định qua render và không tự gây render khi thay đổi.
- Dùng ref để truy cập DOM hoặc lưu dữ liệu nội bộ không cần cập nhật giao diện.
- Custom hook gom logic có dùng hooks; mỗi component gọi hook có state riêng.
- Gọi hooks ở cấp cao nhất của function component hoặc custom hook, theo thứ tự nhất quán.
- Dùng hàm thường cho logic thuần; dùng state khi dữ liệu cần phản ánh lên giao diện.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- React: Referencing Values with Refs
- React: Reusing Logic with Custom Hooks
- React: Rules of Hooks

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Xây dựng giao diện tương tác](./05-on-tap-xay-dung-giao-dien-tuong-tac.md) để củng cố cách kết hợp state, effect, ref và hooks trong component.
