---
id: "react--12"
title: "useEffect và đồng bộ hóa với hệ thống bên ngoài"
description: "Sau bài này, bạn có thể xác định khi nào cần effect, khai báo dependency, dọn dẹp tài nguyên và xử lý yêu cầu dữ liệu khi component hoặc tham số thay đổi."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "hooks", "useeffect", "vong-doi-component"]
objectives:
  - "Giải thích effect dùng để đồng bộ component với hệ thống bên ngoài và phân biệt với logic kết xuất."
  - "Khai báo dependency phù hợp và dự đoán khi nào effect chạy lại."
  - "Vận dụng hàm dọn dẹp để kết thúc subscription hoặc timer đúng lúc."
  - "Nhận diện vòng lặp effect và xử lý yêu cầu dữ liệu khi component gắn hoặc tham số thay đổi."
prerequisites:
  - "useState và useReducer"
assessment: true
---

# useEffect và đồng bộ hóa với hệ thống bên ngoài

> [!SUMMARY] Tóm tắt nhanh
> `useEffect` giúp component đồng bộ với hệ thống bên ngoài React như bộ hẹn giờ, subscription hoặc trình duyệt. Nắm dependency và dọn dẹp đúng cách giúp tránh cập nhật thừa, rò rỉ tài nguyên và kết quả dữ liệu cũ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

React kết xuất giao diện từ props và state. Một số việc lại cần tương tác với thứ nằm ngoài quá trình kết xuất, chẳng hạn đăng ký nhận sự kiện từ trình duyệt hoặc đồng bộ tiêu đề trang. **Effect** (tác vụ phụ) là cách component thiết lập và duy trì sự đồng bộ đó sau khi giao diện được cập nhật. Bài này nối tiếp [useState và useReducer](./02-usestate-va-usereducer.md), tập trung vào lúc nào cần effect, dependency và dọn dẹp. Bài sau, [useRef, hook tùy chỉnh và quy tắc hooks](./04-useref-hook-tuy-chinh-va-quy-tac-hooks.md), sẽ mở rộng cách làm việc với giá trị không cần kết xuất lại và tái sử dụng logic.

## 2. Mục tiêu học tập

- [ ] Giải thích effect dùng để đồng bộ component với hệ thống bên ngoài và phân biệt với logic kết xuất.
- [ ] Khai báo dependency phù hợp và dự đoán khi nào effect chạy lại.
- [ ] Vận dụng hàm dọn dẹp để kết thúc subscription hoặc timer đúng lúc.
- [ ] Nhận diện vòng lặp effect và xử lý yêu cầu dữ liệu khi component gắn hoặc tham số thay đổi.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết component nhận props, lưu state bằng hook và kết xuất lại khi dữ liệu cần thiết thay đổi. Bài trước [useState và useReducer](./02-usestate-va-usereducer.md) giới thiệu cách quản lý state trong component. Một lần kết xuất nên tính giao diện từ dữ liệu hiện tại; effect được dùng cho công việc cần phối hợp với hệ thống bên ngoài.

## 4. Thử đoán trước

1. Nếu chỉ cần tính tổng hai state để hiển thị, bạn có cần effect không?
2. Khi một mã phòng chat thay đổi, subscription cũ nên được xử lý thế nào?
3. Vì sao effect đặt state mà state đó lại nằm trong dependency có thể chạy liên tục?

## 5. Kiến thức cốt lõi

### 5.1. Effect đồng bộ với bên ngoài

**Hệ thống bên ngoài** là bất kỳ thứ gì không được React quản lý trực tiếp trong cây component: API trình duyệt, timer, kết nối mạng, thư viện bên thứ ba hoặc dịch vụ đăng ký sự kiện. Effect giúp đồng bộ những thứ này với props và state hiện tại.

Không dùng effect chỉ để tính lại dữ liệu có thể tính ngay trong lúc kết xuất. Ví dụ, nếu `total` chỉ là `price * quantity`, hãy tính `const total = price * quantity` trong component. Lưu thêm `total` vào state rồi cập nhật bằng effect tạo thêm một bước cập nhật và dễ lệch dữ liệu.

### 5.2. Cấu trúc và dependency

**Dependency** (giá trị phụ thuộc) là các props, state hoặc biến/hàm được khai báo trong component mà effect sử dụng. Cú pháp cơ bản:

```jsx
useEffect(() => {
  // Thiết lập đồng bộ với hệ thống bên ngoài.
  return () => {
    // Dọn dẹp nếu cần.
  };
}, [roomId]);
```

React chạy effect sau khi kết xuất được đưa lên giao diện. Mảng dependency quyết định lúc cần đồng bộ lại:

| Khai báo | Hành vi |
|---|---|
| Không truyền đối số thứ hai | Chạy sau mỗi lần kết xuất |
| `[]` | Không có dependency thay đổi; chạy sau lần gắn đầu tiên |
| `[roomId, enabled]` | Chạy sau lần gắn và khi một dependency thay đổi |

Khi effect chạy lại, React gọi hàm dọn dẹp của lần thiết lập trước (nếu có), rồi chạy phần thiết lập mới. Khi component bị gỡ, hàm dọn dẹp cũng được gọi.

### 5.3. Vòng đời đồng bộ

**Vòng đời dữ liệu** trong effect có thể hiểu là chuỗi: đọc giá trị hiện tại, thiết lập đồng bộ, phản ứng khi dependency đổi, kết thúc tài nguyên cũ. Hãy hình dung effect như một quy trình theo dõi một cấu hình, không phải một nơi để điều khiển mọi bước giao diện.

```mermaid
flowchart TD
  A["Kết xuất với props và state"] --> B["Chạy effect sau cập nhật"]
  B --> C["Đồng bộ hệ thống bên ngoài"]
  C --> D["Dependency đổi hoặc component bị gỡ"]
  D --> E["Dọn dẹp lần đồng bộ cũ"]
  E --> F["Chạy thiết lập mới nếu còn gắn"]
```

### 5.4. Dọn dẹp subscription và timer

**Subscription** (đăng ký nhận cập nhật) thường trả về cách hủy đăng ký. Timer thường cần `clearInterval` hoặc `clearTimeout`. Dọn dẹp bảo đảm component không còn nghe hoặc chạy tác vụ sau khi không cần nữa.

```jsx
useEffect(() => {
  const timerId = setInterval(() => {
    setSeconds((current) => current + 1);
  }, 1000);

  return () => clearInterval(timerId);
}, []);
```

Cập nhật state theo hàm (`current => current + 1`) không cần effect đọc giá trị `seconds` đã chụp từ lần kết xuất cũ. Vì vậy `seconds` không cần nằm trong dependency của ví dụ này.

### 5.5. Yêu cầu dữ liệu theo tham số

Khi component cần tải dữ liệu lúc gắn hoặc khi tham số thay đổi, effect có thể khởi chạy yêu cầu. Nếu tham số đổi nhanh, phản hồi cũ có thể đến sau phản hồi mới. Cần ngăn phản hồi cũ ghi đè kết quả đang cần; một cờ hủy trong cleanup là cách cơ bản. Với `fetch`, có thể dùng `AbortController` để hủy yêu cầu khi phù hợp.

## 6. Giải thích chi tiết

Dependency không phải danh sách tùy ý để “chạy ít lần hơn”. Mọi giá trị reactive mà effect đọc cần được khai báo để React biết lúc nào phải đồng bộ lại. Bỏ dependency có thể khiến effect dùng giá trị cũ. Nếu dependency gây chạy quá nhiều, hãy xem lại cấu trúc: chuyển phép tính thuần ra ngoài effect, dùng cập nhật state dạng hàm, hoặc tách effect theo trách nhiệm.

> [!TIP] Chọn đúng nơi
> Nếu kết quả chỉ phụ thuộc props/state và có thể tính trong lúc kết xuất, hãy tính trực tiếp. Dành effect cho việc đồng bộ với hệ thống bên ngoài.

Effect có thể tạo vòng lặp khi nó đặt state, lần cập nhật đó làm component kết xuất lại, dependency thay đổi, rồi effect lại đặt state. Ví dụ, tạo một object mới trong mỗi lần kết xuất, đưa object đó vào dependency và effect đặt state sẽ khiến dependency luôn đổi theo tham chiếu. Hãy đưa phép tính vào trong effect và chỉ phụ thuộc vào các giá trị nguyên thủy cần thiết, hoặc thiết kế lại để không cần state trung gian.

> [!WARNING] Tránh vòng lặp
> Đừng bỏ dependency để che vòng lặp. Tìm nguyên nhân state nào đang đổi và vì sao effect cần cập nhật state đó. Một effect tự kích hoạt lặp lại thường báo hiệu có thể tính dữ liệu trực tiếp hoặc luồng đồng bộ cần thiết kế lại.

Trong chế độ phát triển, React có thể thiết lập rồi dọn dẹp effect thêm một lượt để giúp phát hiện cleanup thiếu. Mã cần an toàn khi thiết lập và dọn dẹp được gọi theo chu kỳ; đừng dựa vào giả định rằng effect chỉ chạy đúng một lần trong mọi môi trường.

> [!NOTE] Phản hồi đến muộn
> Với yêu cầu dữ liệu gắn với `userId`, cleanup cần ngăn phản hồi của `userId` cũ cập nhật state sau khi tham số đã đổi hoặc component đã gỡ. Hủy yêu cầu khi được hỗ trợ giúp tiết kiệm công việc; cờ bỏ qua phản hồi vẫn là lựa chọn khi API không thể hủy.

## 7. Ví dụ minh họa

Giả sử một component hiển thị thông tin người dùng theo `userId`. Khi component gắn, hoặc khi `userId` đổi, nó cần tải người dùng tương ứng. Ta dùng cờ `ignore` để phản hồi cũ không cập nhật state:

```jsx
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setUser(null);
    setError(null);

    async function loadUser() {
      try {
        const response = await fetch(`/api/users/${userId}`);
        if (!response.ok) throw new Error("Không tải được người dùng");
        const data = await response.json();
        if (!ignore) setUser(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      }
    }

    loadUser();
    return () => {
      ignore = true;
    };
  }, [userId]);

  if (error) return <p role="alert">{error}</p>;
  if (!user) return <p>Đang tải…</p>;
  return <h2>{user.name}</h2>;
}
```

Từng bước:

1. `userId` là dependency vì effect dùng nó để tạo đường dẫn yêu cầu. Khi mã đổi, React dọn effect cũ rồi chạy effect mới.
2. Mỗi lượt tạo biến `ignore` riêng. Cleanup đặt biến đó thành `true`, nên phản hồi của lượt cũ không ghi dữ liệu vào state.
3. State người dùng và lỗi được xóa trước yêu cầu mới để giao diện không trình bày nhầm kết quả cũ như kết quả của mã mới.
4. Thành phần kết xuất trạng thái đang tải, lỗi hoặc dữ liệu. Việc hiển thị này là logic kết xuất; effect chỉ lo đồng bộ yêu cầu bên ngoài.

## 8. Thực hành

Tạo component `RoomStatus` nhận prop `roomId`. Component cần đăng ký nhận trạng thái phòng bằng hàm `subscribeToRoom(roomId, onStatus)`, hàm này trả về một hàm hủy đăng ký. Hiển thị trạng thái mới nhất và bảo đảm đăng ký cũ được hủy khi `roomId` đổi hoặc component bị gỡ.

- [ ] Tạo state cho trạng thái phòng.
- [ ] Viết effect phụ thuộc vào `roomId`.
- [ ] Gọi hàm đăng ký trong effect.
- [ ] Trả về hàm dọn dẹp để hủy đăng ký.
- [ ] Không thêm state vào dependency nếu callback cập nhật state theo giá trị hiện tại dạng hàm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
function RoomStatus({ roomId }) {
  const [status, setStatus] = useState("Đang kết nối");

  useEffect(() => {
    const unsubscribe = subscribeToRoom(roomId, (nextStatus) => {
      setStatus(nextStatus);
    });

    return () => unsubscribe();
  }, [roomId]);

  return <p>{status}</p>;
}
```

Effect thiết lập đăng ký cho phòng hiện tại. Khi `roomId` đổi hoặc component bị gỡ, cleanup hủy đăng ký đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm effect với phép tính trong kết xuất** — phép tính thuần từ props/state nên đặt trực tiếp trong component; effect dành cho hệ thống bên ngoài.
- **Nhầm dependency với lịch chạy tùy ý** — khai báo đủ giá trị effect đọc; không bỏ giá trị chỉ để giảm số lần chạy.
- **Nhầm cleanup chỉ chạy khi gỡ component** — cleanup cũng chạy trước lần thiết lập mới khi dependency thay đổi.
- **Nhầm yêu cầu cũ luôn về trước** — phản hồi bất đồng bộ có thể đến sai thứ tự; cần bỏ qua hoặc hủy công việc cũ.

## 10. Giải thích bằng lời của bạn

1. Effect dùng để đồng bộ loại công việc nào?
2. Dependency cho React biết điều gì?
3. Cleanup cần xử lý những tài nguyên nào trong component bạn đã làm?
4. Bạn sẽ ngăn phản hồi yêu cầu cũ cập nhật giao diện bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trường hợp nào phù hợp nhất để dùng effect?

A. Tính tổng giá và số lượng để hiển thị trong component  
B. Đăng ký nhận sự kiện từ trình duyệt và hủy đăng ký khi không cần  
C. Chọn nhãn dựa trên một giá trị props  
D. Ghép hai chuỗi để tạo tiêu đề giao diện  

**Đáp án:** B. **Giải thích:** đăng ký sự kiện đồng bộ component với hệ thống bên ngoài; các lựa chọn khác là phép tính thuần trong kết xuất.

### Câu 2

Một effect dùng `roomId` để đăng ký subscription. Dependency phù hợp là gì?

A. Không truyền mảng dependency để effect chạy sau mọi lần kết xuất  
B. Mảng rỗng vì subscription luôn thuộc component  
C. `[roomId]` để đồng bộ lại khi phòng thay đổi  
D. Chỉ thêm state không liên quan để tránh đăng ký lặp  

**Đáp án:** C. **Giải thích:** effect đọc `roomId`, vì vậy cần khai báo nó; khi giá trị đổi, subscription cũ được dọn rồi đăng ký mới.

### Câu 3

Điều gì thường xảy ra khi dependency của effect thay đổi?

A. React chạy cleanup cũ rồi chạy thiết lập mới  
B. React xóa component khỏi cây giao diện  
C. React bỏ qua effect cho đến khi tải lại trang  
D. React tự chuyển dependency thành state  

**Đáp án:** A. **Giải thích:** cleanup kết thúc đồng bộ cũ trước khi thiết lập đồng bộ theo dependency mới.

### Câu 4

Cách nào có thể gây vòng lặp effect? (chọn nhiều)

A. Effect đặt state khiến component kết xuất lại, dependency đổi rồi effect lại đặt state  
B. Effect không đặt state và dependency không đổi  
C. Effect dùng object mới tạo ở mỗi lần kết xuất làm dependency rồi cập nhật state  
D. Component tính một phép nhân thuần trực tiếp trong lúc kết xuất  

**Đáp án:** A, C. **Giải thích:** cả hai tình huống đều có thể làm effect kích hoạt lại qua thay đổi state hoặc tham chiếu dependency; B và D không tạo chu kỳ đó.

### Câu 5

Đúng hay sai: hàm cleanup chỉ được gọi khi component bị gỡ khỏi giao diện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** cleanup còn chạy trước khi effect thiết lập lại do dependency thay đổi.

### Câu 6

Giả sử một component tải dữ liệu theo `productId`, rồi người dùng chuyển sang mã khác trước khi yêu cầu đầu tiên hoàn tất. Cần làm gì để dữ liệu cũ không ghi đè dữ liệu mới?

A. Xóa dependency `productId` để effect không chạy lại  
B. Chờ yêu cầu cũ hoàn tất rồi mới đổi giao diện  
C. Đặt state bằng dữ liệu cũ ngay trong cleanup  
D. Hủy yêu cầu nếu có thể hoặc bỏ qua phản hồi cũ trong cleanup  

**Đáp án:** D. **Giải thích:** cleanup có thể hủy yêu cầu hoặc đánh dấu lượt cũ không còn hiệu lực, ngăn phản hồi cũ cập nhật state.

### Câu 7

Vì sao không nên dùng effect để lưu một state có thể tính trực tiếp từ hai state hiện có?

**Đáp án:** Vì phép tính thuần có thể thực hiện trong lúc kết xuất, không cần một lượt cập nhật state bổ sung. Tính trực tiếp giảm nguy cơ dữ liệu dẫn xuất bị lệch với hai state ban đầu.

## 12. Tóm tắt kiến thức

- Effect đồng bộ component với hệ thống bên ngoài React.
- Dependency phải phản ánh các giá trị reactive mà effect sử dụng.
- Cleanup kết thúc subscription, timer hoặc công việc cũ khi dependency đổi hay component bị gỡ.
- Tránh effect cho phép tính thuần; xem lại vòng lặp state và dependency.
- Yêu cầu dữ liệu theo tham số cần xử lý phản hồi cũ đến muộn.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- React: Synchronizing with Effects
- React: You Might Not Need an Effect
- React: useEffect

## 14. Bài học tiếp theo

Tiếp tục với [useRef, hook tùy chỉnh và quy tắc hooks](./04-useref-hook-tuy-chinh-va-quy-tac-hooks.md) để tìm hiểu cách giữ tham chiếu ổn định, tái sử dụng logic hook và tuân thủ quy tắc gọi hooks.
