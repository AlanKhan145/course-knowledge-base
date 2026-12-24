---
id: "react--14"
title: "Ôn tập: Xây dựng giao diện tương tác"
description: "Hệ thống hóa cách xử lý sự kiện, biểu mẫu, trạng thái và hooks để xây dựng giao diện React có thể dự đoán và dễ bảo trì."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "hooks", "state-management"]
objectives:
  - "Giải thích vai trò của sự kiện, biểu mẫu và kết xuất có điều kiện trong giao diện React."
  - "So sánh useState với useReducer và vận dụng cập nhật trạng thái bất biến."
  - "Phân biệt effect với ref và mô tả cách khai báo dependency, dọn dẹp tài nguyên."
  - "Nhận diện cách dùng custom hook và các quy tắc gọi hooks."
prerequisites:
  - "useRef, hook tùy chỉnh và quy tắc hooks"
assessment: true
---

# Ôn tập: Xây dựng giao diện tương tác

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các kiến thức về sự kiện, biểu mẫu, trạng thái và hooks thành một cách suy nghĩ thống nhất khi xây dựng giao diện tương tác. Nắm được mối quan hệ giữa dữ liệu và giao diện giúp bạn tránh lỗi cập nhật, quản lý tài nguyên rõ ràng và chọn đúng công cụ cho từng việc.

## 1. Tổng quan

Module này đi từ tương tác trực tiếp đến tổ chức logic. Bạn đã học cách nhận sự kiện từ người dùng, kiểm soát dữ liệu biểu mẫu, quyết định phần giao diện nào xuất hiện, rồi dùng trạng thái để biểu diễn dữ liệu thay đổi theo thời gian.

Các hooks mở rộng cách tổ chức đó. `useEffect` đồng bộ component với hệ thống bên ngoài; `useRef` lưu tham chiếu DOM hoặc giá trị không cần làm giao diện kết xuất lại; custom hook gom logic có thể tái sử dụng. Bài ôn tập này giúp bạn nối các mảnh ấy thành quy trình: xác định dữ liệu, chọn nơi lưu, cập nhật đúng cách, và chỉ đồng bộ với bên ngoài khi thực sự cần.

## 2. Mục tiêu học tập

- [ ] Giải thích luồng từ sự kiện người dùng đến cập nhật giao diện.
- [ ] Chọn giữa `useState` và `useReducer` dựa trên độ phức tạp của trạng thái.
- [ ] Phân tích dependency và cleanup của một effect để tránh vòng lặp hoặc rò rỉ tài nguyên.
- [ ] Phân biệt state, ref và custom hook; áp dụng quy tắc gọi hooks.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Sự kiện, biểu mẫu và kết xuất giao diện](./01-su-kien-bieu-mau-va-ket-xuat-giao-dien.md), [useState và useReducer](./02-usestate-va-usereducer.md), [useEffect và đồng bộ hóa với hệ thống bên ngoài](./03-useeffect-va-dong-bo-hoa-voi-he-thong-ben-ngoai.md), và bài [useRef, hook tùy chỉnh và quy tắc hooks](./04-useref-hook-tuy-chinh-va-quy-tac-hooks.md). Bạn nên quen với component, props, JSX, hàm JavaScript và mảng.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Sự kiện người dùng"] --> B["Biểu mẫu và kiểm tra dữ liệu"]
B --> C["State cục bộ"]
C --> D["Kết xuất giao diện"]
C --> E["useState hoặc useReducer"]
E --> D
C --> F["useEffect đồng bộ bên ngoài"]
F --> G["Cleanup tài nguyên"]
C --> H["useRef và custom hook"]
```

Sự kiện là đầu vào; state là nơi mô tả dữ liệu giao diện cần phản ánh. React kết xuất lại khi state thay đổi, nên cập nhật bất biến giúp tạo ra thay đổi rõ ràng và dễ dự đoán.

`useState` phù hợp với state đơn giản, còn `useReducer` hữu ích khi có nhiều nhánh chuyển đổi liên quan. Effect xử lý việc đồng bộ với hệ thống bên ngoài, không phải mọi phép tính trong component. Ref lưu giá trị không cần kích hoạt kết xuất; custom hook tái sử dụng logic mà vẫn tuân thủ quy tắc hooks.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **event handling** (xử lý sự kiện) | Phản hồi thao tác như nhấn nút hoặc gửi biểu mẫu bằng handler được gắn theo quy ước React. | `onClick={save}` |
| **controlled input** (ô nhập được kiểm soát) | Ô nhập có giá trị do state React quản lý và được cập nhật qua handler. | `value={name}` cùng `onChange` |
| **conditional rendering** (kết xuất có điều kiện) | Chọn nội dung giao diện dựa trên một điều kiện hoặc state. | Hiện thông báo lỗi khi `error` tồn tại. |
| **stable key** (key ổn định) | Khóa nhận diện nhất quán cho mỗi phần tử trong danh sách qua các lần kết xuất. | `key={item.id}` |
| **empty state** (trạng thái rỗng) | Giao diện giải thích hoặc hướng dẫn khi danh sách chưa có mục nào. | “Chưa có công việc.” |
| **state** (trạng thái) | Dữ liệu component dùng để biểu diễn giao diện và có thể thay đổi theo tương tác. | Danh sách mục đã chọn. |
| **immutable update** (cập nhật bất biến) | Tạo giá trị mới khi cập nhật state thay vì sửa trực tiếp giá trị hiện có. | `setItems(items => [...items, item])` |
| **reducer** (hàm reducer) | Hàm nhận state hiện tại và action, trả về state kế tiếp theo quy tắc xác định. | `reducer(state, action)` |
| **effect** (tác vụ đồng bộ) | Logic đồng bộ component với hệ thống bên ngoài sau khi kết xuất. | Đăng ký sự kiện trình duyệt. |
| **dependency array** (mảng phụ thuộc) | Danh sách giá trị mà effect cần theo dõi để biết khi nào chạy lại. | `[roomId]` |
| **cleanup** (dọn dẹp) | Hàm effect trả về để hủy subscription hoặc timer khi cần. | Gọi `clearInterval` cho timer. |
| **ref** (tham chiếu) | Đối tượng giữ giá trị qua các lần kết xuất mà việc đổi giá trị không tự gây kết xuất lại. | `inputRef.current.focus()` |
| **custom hook** (hook tùy chỉnh) | Hàm bắt đầu bằng `use` để đóng gói và tái sử dụng logic dựa trên hooks. | `useOnlineStatus()` |
| **Rules of Hooks** (quy tắc hooks) | Hooks được gọi ở cấp cao nhất của component hoặc custom hook, không gọi có điều kiện, trong vòng lặp hay hàm lồng tùy ý. | Gọi `useState` trước mọi nhánh `return`. |

## 6. Ví dụ minh họa

**Ví dụ minh họa: chọn state cho biểu mẫu.** Giả sử form đăng ký có hai ô nhập, trạng thái đang gửi và lỗi kiểm tra. Trước hết liệt kê các giá trị cần giao diện phản ánh. Nếu các cập nhật còn đơn giản, vài state với `useState` thường đủ; nếu nhiều action phối hợp như `EDIT`, `SUBMIT`, `SUCCESS`, `FAILURE`, reducer có thể làm rõ các chuyển đổi. Không chọn `useReducer` chỉ vì form có nhiều trường; điều đáng xét là độ phức tạp của các nhánh cập nhật.

**Ví dụ minh họa: cập nhật dựa trên giá trị cũ.** Khi tăng bộ đếm, `setCount(count + 1)` tính từ giá trị `count` trong lần kết xuất hiện tại. Nếu nhiều cập nhật được xếp hàng trong cùng tương tác, cách an toàn là `setCount(current => current + 1)`, vì hàm cập nhật nhận state mới nhất. Tương tự, với danh sách hãy tạo mảng mới như `[...items, nextItem]`, không gọi `items.push(nextItem)` rồi giữ nguyên tham chiếu.

**Ví dụ minh họa: quyết định có cần effect.** Để hiện tổng giá tiền từ `items`, hãy tính trực tiếp trong lúc kết xuất; không cần effect chỉ để chép một giá trị suy ra sang state khác. Nhưng đăng ký listener hoặc timer là đồng bộ với hệ thống bên ngoài, nên effect phù hợp. Dependency cần chứa các giá trị reactive mà effect đọc; cleanup hủy tài nguyên cũ trước khi effect được thiết lập lại hoặc component rời giao diện. Thiếu dependency có thể khiến logic dùng giá trị cũ, còn cập nhật state vô điều kiện trong effect có thể tạo vòng lặp kết xuất.

## 7. Những lỗi thường gặp

- **State và ref:** state đổi thì React lên lịch kết xuất lại; đổi `ref.current` không làm vậy. Dùng ref cho giá trị cần hiển thị thường làm giao diện không cập nhật như mong đợi.
- **Cập nhật bất biến và sửa trực tiếp:** sửa mảng hoặc object đang giữ có thể khiến React không nhận được tham chiếu mới. Tạo bản sao phù hợp rồi cập nhật.
- **`useState` và `useReducer`:** reducer không tự làm ứng dụng tốt hơn. Chọn nó khi logic chuyển trạng thái có nhiều nhánh hoặc cần tập trung quy tắc cập nhật.
- **Effect và phép tính:** effect dùng để đồng bộ bên ngoài; đặt phép tính thuần có thể suy ra từ props/state vào effect làm logic vòng vèo.
- **Dependency và cleanup:** dependency không đầy đủ gây giá trị cũ; thiếu cleanup có thể để timer hoặc subscription tiếp tục hoạt động.
- **Danh sách và key:** dùng vị trí mảng làm key có thể khiến React ghép nhầm trạng thái khi danh sách đổi thứ tự. Ưu tiên ID ổn định của mục.
- **Custom hook và component:** custom hook chia sẻ logic, không phải giao diện. Nó không tự tạo một component mới.
- **Quy tắc hooks:** không gọi hook bên trong `if`, vòng lặp, handler sự kiện hoặc sau một nhánh trả về sớm có điều kiện.

## 8. Câu hỏi ôn tập

### Câu 1

Trong React, handler của sự kiện nhấn nút thường được gắn theo cách nào?

A. Dùng thuộc tính `onclick` viết thường và chuỗi mã JavaScript.  
B. Dùng prop như `onClick` và truyền tham chiếu hàm xử lý.  
C. Gọi handler trong lúc khai báo component để đăng ký với DOM.  
D. Đặt tên handler bắt buộc là `handleClick` để React nhận ra.  

**Đáp án:** B. **Giải thích:** JSX dùng prop sự kiện như `onClick` và thường nhận hàm. Tên hàm không bắt buộc theo một quy ước cụ thể; gọi hàm ngay khi render có thể chạy quá sớm.

### Câu 2

Điều gì mô tả đúng một controlled input?

A. Giá trị ô nhập do state quản lý và handler cập nhật state khi người dùng nhập.  
B. Trình duyệt giữ giá trị, React chỉ đọc khi trang được tải lần đầu.  
C. Ô nhập bị khóa để người dùng không thể thay đổi nội dung.  
D. Giá trị được lưu trong `ref` và luôn tự làm giao diện kết xuất lại.  

**Đáp án:** A. **Giải thích:** Controlled input nhận `value` từ state và cập nhật state qua sự kiện thay đổi. Ref không tự kích hoạt kết xuất lại; việc kiểm soát không đồng nghĩa với khóa ô nhập.

### Câu 3

Giả sử danh sách công việc đang rỗng. Cách nào giúp giao diện giải thích rõ trạng thái đó?

A. Render một danh sách trống mà không có nội dung nào khác.  
B. Tạo một công việc giả để danh sách không bao giờ rỗng.  
C. Hiện thông báo “Chưa có công việc” và có thể hướng dẫn thêm mục.  
D. Gọi effect liên tục cho đến khi người dùng thêm công việc.  

**Đáp án:** C. **Giải thích:** Empty state nên giúp người dùng hiểu tình trạng hiện tại hoặc bước tiếp theo. Dữ liệu giả làm sai nội dung, còn effect không giải quyết nhu cầu trình bày.

### Câu 4

Vì sao phần tử trong danh sách React cần key ổn định?

A. Để key tự sắp xếp các mục theo thứ tự chữ cái.  
B. Để mỗi mục nhận diện nhất quán khi danh sách được cập nhật.  
C. Để thay thế hoàn toàn state của từng component con.  
D. Để ngăn mọi lần kết xuất lại khi dữ liệu thay đổi.  

**Đáp án:** B. **Giải thích:** Key giúp React đối chiếu mục giữa các lần kết xuất. Key không sắp xếp dữ liệu, không thay state và không ngăn kết xuất lại.

### Câu 5

Khi cập nhật danh sách state bằng cách thêm một mục, các cách nào giữ cập nhật bất biến? (chọn nhiều)

A. Gọi `items.push(nextItem)` rồi đặt lại chính `items`.  
B. Tạo mảng mới bằng `[...items, nextItem]`.  
C. Dùng hàm cập nhật nhận `current` rồi trả về `[...current, nextItem]`.  
D. Gán `items[items.length] = nextItem` mà không tạo mảng mới.  

**Đáp án:** B, C. **Giải thích:** Cả hai cách đều tạo mảng mới; cách dùng hàm cập nhật cũng dựa trên state mới nhất. A và D sửa trực tiếp mảng hiện tại.

### Câu 6

Khi nào `useReducer` thường là lựa chọn phù hợp hơn?

A. Khi mọi component đều cần chia sẻ cùng một state toàn cục.  
B. Khi component không có bất kỳ sự kiện tương tác nào.  
C. Khi trạng thái có nhiều nhánh chuyển đổi và muốn gom quy tắc vào reducer.  
D. Khi cần thay `useEffect` để đăng ký một timer với trình duyệt.  

**Đáp án:** C. **Giải thích:** Reducer hữu ích khi các action và chuyển đổi state có cấu trúc đáng kể. Nó không tự biến state cục bộ thành toàn cục và không thay effect để đồng bộ tài nguyên ngoài.

### Câu 7

Đúng hay sai: Nhận định sau đúng hay sai: reducer dễ dự đoán khi cùng state hiện tại và action luôn dẫn đến state kế tiếp theo cùng quy tắc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Reducer nên là hàm xác định, tập trung vào việc nhận state và action để trả về state mới. Tác dụng phụ như gọi mạng không nên được nhét tùy tiện vào reducer.

### Câu 8

Việc nào là ví dụ phù hợp cho `useEffect`?

A. Tính chuỗi tên đầy đủ từ hai state để hiển thị.  
B. Chọn màu nút dựa trên một prop trong JSX.  
C. Tạo một object cấu hình thuần để truyền cho component con.  
D. Đăng ký listener với hệ thống bên ngoài và hủy listener khi không còn cần.  

**Đáp án:** D. **Giải thích:** Effect phù hợp để đồng bộ với hệ thống bên ngoài, và cleanup hủy đăng ký. Các lựa chọn còn lại là phép tính trong lúc render.

### Câu 9

Giả sử effect đọc `roomId` để kết nối phòng. Dependency nào phản ánh giá trị reactive mà effect dùng?

A. `[]`, vì effect chỉ nên chạy đúng một lần trong mọi trường hợp.  
B. `[roomId]`, để effect được đồng bộ lại khi phòng thay đổi.  
C. `[setRoomId]`, vì setter đại diện cho giá trị phòng hiện tại.  
D. Không truyền dependency để tránh effect chạy lại khi props đổi.  

**Đáp án:** B. **Giải thích:** `roomId` được effect đọc nên cần được theo dõi. Mảng rỗng sẽ bỏ qua thay đổi phòng, còn setter không thay thế giá trị mà effect sử dụng.

### Câu 10

Đúng hay sai: Nhận định sau đúng hay sai: thay đổi `ref.current` tự nó khiến React kết xuất lại component.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ref giữ giá trị qua các lần kết xuất, nhưng thay đổi `current` không kích hoạt lần kết xuất mới. Nếu giao diện cần phản ánh giá trị, hãy dùng state.

### Câu 11

Giả sử một component cần focus ô tìm kiếm khi người dùng nhấn nút. Cách nào phù hợp?

A. Lưu phần tử DOM trong state rồi thay đổi nó khi mỗi lần gõ.  
B. Dùng effect không dependency để gọi `focus` sau mọi lần kết xuất.  
C. Dùng `useRef` gắn vào ô nhập và gọi `focus()` khi xử lý nhấn nút.  
D. Tạo custom hook mới cho mỗi lần nhấn để ép DOM cập nhật.  

**Đáp án:** C. **Giải thích:** Ref là nơi phù hợp để giữ tham chiếu DOM, rồi handler có thể gọi phương thức `focus`. State không cần thiết cho thao tác này; effect sau mọi lần render gây hành vi thừa.

### Câu 12

Custom hook chủ yếu giúp ích điều gì?

A. Tái sử dụng logic dựa trên hooks giữa các component.  
B. Tự tạo markup và thay thế việc viết component.  
C. Cho phép gọi hooks trong điều kiện chỉ ở một nơi.  
D. Biến mọi state cục bộ thành dữ liệu trên máy chủ.  

**Đáp án:** A. **Giải thích:** Custom hook đóng gói logic có thể dùng lại và tuân thủ quy tắc hooks. Nó không tự tạo giao diện, nới lỏng quy tắc hay chuyển state lên máy chủ.

### Câu 13

Đúng hay sai: Nhận định sau đúng hay sai: có thể gọi hook bên trong một nhánh `if` nếu nhánh đó thường chạy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hook cần được gọi ở cấp cao nhất của component hoặc custom hook theo cùng thứ tự giữa các lần render. Không đặt hook trong nhánh điều kiện.

### Câu 14

Giả sử component đăng ký timer trong effect. Khi tham số cấu hình timer đổi hoặc component rời giao diện, việc nào cần được cân nhắc?

A. Giữ mọi timer cũ chạy để state không bị mất.  
B. Chép cấu hình vào ref rồi bỏ qua việc đồng bộ lại.  
C. Gọi reducer trong cleanup để React giữ timer hoạt động.  
D. Trả về cleanup để hủy timer cũ trước khi thiết lập lại hoặc khi tháo component.  

**Đáp án:** D. **Giải thích:** Cleanup giải phóng tài nguyên do effect thiết lập. Nếu thiếu bước này, timer cũ có thể tiếp tục chạy sau khi cấu hình đổi hoặc component đã rời giao diện.

### Câu 15

Nêu hai cách tránh lỗi khi cập nhật state dựa trên giá trị hiện tại trong một tương tác có nhiều cập nhật.

**Đáp án:** Dùng hàm cập nhật như `setCount(current => current + 1)` để dựa trên giá trị mới nhất; với object hoặc mảng, trả về cấu trúc mới thay vì sửa trực tiếp cấu trúc cũ.

## 9. Tóm tắt kiến thức

- Sự kiện nhận thao tác; controlled input đưa dữ liệu biểu mẫu vào state để giao diện phản ánh nhất quán.
- Kết xuất có điều kiện và empty state giúp giao diện trả lời đúng tình trạng dữ liệu.
- Key ổn định hỗ trợ nhận diện mục khi danh sách đổi; cập nhật state nên bất biến.
- Dùng `useState` cho state đơn giản và cân nhắc `useReducer` khi có nhiều nhánh chuyển đổi.
- Effect dành cho đồng bộ với bên ngoài; dependency theo giá trị được đọc và cleanup giải phóng tài nguyên.
- Ref lưu DOM hoặc giá trị không cần kết xuất lại; custom hook chia sẻ logic và phải tuân thủ quy tắc hooks.

## 10. Bài học tiếp theo

Tiếp tục với [Định tuyến với React Router](../04-dieu-huong-du-lieu-va-trang-thai/01-dinh-tuyen-voi-react-router.md), nơi bạn sẽ tổ chức giao diện thành nhiều trang có thể điều hướng.
