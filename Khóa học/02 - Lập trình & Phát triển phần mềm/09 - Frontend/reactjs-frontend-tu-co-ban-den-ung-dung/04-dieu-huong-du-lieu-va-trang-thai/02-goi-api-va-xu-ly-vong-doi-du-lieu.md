---
id: "react--16"
title: "Gọi API và xử lý vòng đời dữ liệu"
description: "Bạn sẽ biết cách gửi và nhận dữ liệu qua API, biểu diễn trạng thái tải, lỗi và rỗng, đồng thời quản lý yêu cầu an toàn trong component React."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "api", "fetch"]
objectives:
  - "Giải thích được các trạng thái chính trong vòng đời một yêu cầu API."
  - "Vận dụng fetch để đọc và gửi dữ liệu, đồng thời xử lý phản hồi và lỗi."
  - "Thiết kế giao diện cho trạng thái loading, lỗi và dữ liệu rỗng."
  - "Giải thích cách hủy yêu cầu và cấu hình biến môi trường mà không để lộ bí mật."
prerequisites:
  - "Định tuyến với React Router"
assessment: true
---

# Gọi API và xử lý vòng đời dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn kết nối giao diện React với API và biểu diễn rõ dữ liệu đang tải, tải lỗi hay không có kết quả. Quản lý đúng vòng đời yêu cầu giúp giao diện đáng tin cậy và tránh cập nhật sai khi người dùng chuyển trang.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ứng dụng frontend thường cần đọc danh sách, xem chi tiết hoặc gửi biểu mẫu lên máy chủ. API là điểm giao tiếp để giao diện trao đổi dữ liệu với hệ thống bên ngoài. Yêu cầu mạng có thể chậm, thất bại hoặc trả về một danh sách rỗng, vì vậy chỉ lưu một biến dữ liệu là chưa đủ. Bài này nối tiếp định tuyến với React Router: khi URL hoặc lựa chọn của người dùng thay đổi, component có thể cần tải dữ liệu tương ứng.

## 2. Mục tiêu học tập
- [ ] Giải thích được các trạng thái chính trong vòng đời một yêu cầu API.
- [ ] Vận dụng fetch để đọc và gửi dữ liệu, đồng thời xử lý phản hồi và lỗi.
- [ ] Thiết kế giao diện cho trạng thái loading, lỗi và dữ liệu rỗng.
- [ ] Giải thích cách hủy yêu cầu và cấu hình biến môi trường mà không để lộ bí mật.

## 3. Kiến thức cần chuẩn bị
Bạn nên hoàn thành [Định tuyến với React Router](./01-dinh-tuyen-voi-react-router.md). Cần nhớ `useState` lưu trạng thái giao diện và `useEffect` đồng bộ component với hệ thống bên ngoài. API và mạng nằm ngoài React; React chỉ hiển thị trạng thái mà component quản lý.

## 4. Thử đoán trước
1. Vì sao giao diện không nên chỉ hiển thị một vùng trống khi yêu cầu đang chạy?
2. `fetch` có tự ném lỗi khi máy chủ trả mã 404 không?
3. Khi đổi trang trước khi phản hồi về, điều gì có thể xảy ra nếu không hủy yêu cầu cũ?

## 5. Kiến thức cốt lõi

### 5.1. Yêu cầu API và vòng đời dữ liệu
**API (Application Programming Interface, giao diện lập trình ứng dụng)** là cách có quy ước để các phần mềm trao đổi. Trong frontend, một yêu cầu thường gồm phương thức, địa chỉ, tiêu đề và đôi khi có thân yêu cầu. **HTTP (Hypertext Transfer Protocol, giao thức truyền siêu văn bản)** định nghĩa các phương thức phổ biến như `GET` để đọc và `POST` để tạo/gửi dữ liệu.

**Data life cycle (vòng đời dữ liệu)** trong giao diện có thể hình dung: bắt đầu yêu cầu, chờ phản hồi, nhận dữ liệu hoặc gặp lỗi, rồi cho phép thử lại hay cập nhật. Đây là chu trình giao diện cần phản ánh, không phải cam kết rằng mạng luôn hoàn tất thành công.

```mermaid
flowchart TD
A["Bắt đầu yêu cầu"] --> B["Đang tải"]
B --> C["Nhận phản hồi"]
B --> D["Lỗi mạng hoặc HTTP"]
C --> E["Có dữ liệu"]
C --> F["Danh sách rỗng"]
D --> G["Hiển thị lỗi hoặc thử lại"]
```

### 5.2. Đọc dữ liệu bằng fetch
`fetch` là API có sẵn trong trình duyệt để gửi yêu cầu mạng. Nó trả về một Promise chứa `Response`. Khi máy chủ trả JSON, gọi `response.json()` để đọc phần thân; thao tác này cũng bất đồng bộ.

```js
const response = await fetch("/api/products");
if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}
const products = await response.json();
```

`response.ok` cho biết mã trạng thái HTTP thuộc nhóm thành công. `fetch` thường chỉ reject khi có lỗi mạng hoặc yêu cầu bị hủy; phản hồi 404/500 vẫn là một `Response`, vì vậy cần tự kiểm tra `ok`.

### 5.3. Gửi dữ liệu
Với `POST`, đặt `method`, tiêu đề nội dung và dữ liệu JSON trong `body`. `JSON.stringify` chuyển object JavaScript thành chuỗi JSON để gửi.

```js
const response = await fetch("/api/products", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Sổ tay" }),
});
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const created = await response.json();
```

Máy chủ phải chấp nhận cấu trúc và quyền truy cập phù hợp. Thành công của `fetch` không tự đảm bảo dữ liệu đã được lưu theo ý muốn; hãy xử lý phản hồi theo quy ước API.

### 5.4. Các trạng thái giao diện
**Loading state (trạng thái đang tải)** báo rằng dữ liệu chưa sẵn sàng. **Error state (trạng thái lỗi)** giải thích rằng yêu cầu không hoàn tất. **Empty state (trạng thái rỗng)** nghĩa là yêu cầu thành công nhưng không có mục nào để hiển thị. Ba tình huống này khác nhau và cần nội dung giao diện khác nhau.

| Trạng thái | Ý nghĩa | Giao diện gợi ý |
|---|---|---|
| Đang tải | Chưa có kết quả cuối | Thông báo đang tải hoặc chỉ báo tiến trình |
| Lỗi | Yêu cầu thất bại | Lời giải thích và nút thử lại nếu phù hợp |
| Rỗng | Tải thành công, không có mục | Nêu rõ chưa có dữ liệu |
| Có dữ liệu | Có kết quả | Hiển thị danh sách hoặc chi tiết |

### 5.5. Hủy yêu cầu và cấu hình
**AbortController** cung cấp `AbortSignal` để yêu cầu có thể bị hủy. Điều này hữu ích khi component không còn cần phản hồi, chẳng hạn người dùng chuyển sang trang khác hoặc đổi bộ lọc. **Environment variable (biến môi trường)** là cấu hình được cung cấp lúc phát triển hoặc build, ví dụ địa chỉ gốc API. Với frontend, biến được đưa vào bundle có thể được người dùng xem; không đặt mật khẩu, khóa riêng hay bí mật máy chủ trong đó.

## 6. Giải thích chi tiết
Một cách dễ quản lý là lưu dữ liệu, trạng thái tải và lỗi riêng trong state. Khi bắt đầu tải, đặt loading thành `true`, xóa lỗi cũ; khi thành công thì lưu dữ liệu; khi thất bại thì lưu thông báo; cuối cùng kết thúc loading. Nếu dữ liệu là mảng rỗng, đó là thành công chứ không phải lỗi.

`useEffect` phù hợp khi yêu cầu cần chạy do component xuất hiện hoặc do một giá trị phụ thuộc thay đổi. Các phụ thuộc phải phản ánh đầu vào thực tế, chẳng hạn `categoryId`. Nếu thay đổi danh mục, hiệu ứng chạy lại để lấy dữ liệu mới. Cleanup của effect có thể hủy yêu cầu cũ; nếu không, phản hồi đến muộn có thể ghi đè dữ liệu mới hoặc cố cập nhật component đã rời màn hình.

> [!TIP] Tách trạng thái
> Dùng một trạng thái rõ ràng cho tải, lỗi và dữ liệu giúp JSX dễ đọc. Nếu chỉ dùng `data === null` để suy ra mọi tình huống, lỗi và đang tải dễ bị nhập làm một.

> [!WARNING] Bí mật frontend
> Mã chạy trong trình duyệt có thể được kiểm tra. Biến môi trường phía frontend chỉ giúp cấu hình, không biến giá trị thành bí mật. Khóa cần bảo vệ phải nằm ở máy chủ; frontend gọi máy chủ của ứng dụng để máy chủ xử lý quyền truy cập.

CORS là cơ chế trình duyệt giới hạn yêu cầu giữa các origin. Nếu API từ origin khác không cho phép ứng dụng, trình duyệt có thể chặn việc đọc phản hồi. Đây là cấu hình phía máy chủ/API, không nên “sửa” bằng cách đưa bí mật vào client. Thư viện HTTP cũng có thể cung cấp tiện ích như cấu hình mặc định hoặc interceptor, nhưng không thay đổi trách nhiệm cơ bản: kiểm tra phản hồi, quản lý trạng thái và bảo vệ thông tin.

## 7. Ví dụ minh họa
Giả sử trang danh mục nhận `categoryId` từ route và cần hiển thị sản phẩm. Ta dùng state cho ba phần dữ liệu, loading và error; effect tải lại khi mã danh mục đổi và hủy yêu cầu cũ khi effect được dọn dẹp.

```jsx
import { useEffect, useState } from "react";

function Products({ categoryId }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(`/api/categories/${categoryId}/products`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setItems(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setError("Không tải được sản phẩm.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [categoryId]);

  if (loading) return <p>Đang tải sản phẩm…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (items.length === 0) return <p>Danh mục chưa có sản phẩm.</p>;
  return <ul>{items.map((item) => <li key={item.id}>{item.name}</li>)}</ul>;
}
```

Bước đầu, tạo controller cho chính lần chạy effect này. Tiếp theo đặt trạng thái tải và xóa lỗi cũ để người dùng không thấy thông báo lỗi từ lần trước. Yêu cầu mang theo signal; phản hồi HTTP không thành công được chuyển thành lỗi chủ động. Khi thành công, JSON được lưu vào state. Cleanup hủy yêu cầu khi danh mục đổi hoặc component rời màn hình. Cuối cùng, các nhánh render phân biệt tải, lỗi, rỗng và có dữ liệu. Trong ứng dụng thực tế, nên kiểm tra cấu trúc JSON nếu API không bảo đảm kiểu dữ liệu.

## 8. Thực hành
Tạo component tải danh sách bài viết từ `/api/posts`. API trả về mảng JSON có `id` và `title`. Hiển thị trạng thái tải, lỗi, rỗng và danh sách; hủy yêu cầu khi component unmount.

- [ ] Tạo state cho dữ liệu, loading và lỗi.
- [ ] Dùng `fetch` và kiểm tra `response.ok` trước khi đọc JSON.
- [ ] Dùng `AbortController` trong effect và cleanup.
- [ ] Hiển thị bốn trường hợp giao diện riêng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
import { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/posts", { signal: controller.signal });
        if (!response.ok) throw new Error("Request failed");
        setPosts(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setError("Không tải được bài viết.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Đang tải bài viết…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (posts.length === 0) return <p>Chưa có bài viết.</p>;
  return <ul>{posts.map((post) => <li key={post.id}>{post.title}</li>)}</ul>;
}
```

</details>

## 9. Những lỗi thường gặp
- **Nhầm phản hồi 404 với lỗi mạng** — `fetch` vẫn có thể resolve với `Response`; kiểm tra `response.ok` để xử lý lỗi HTTP.
- **Nhầm dữ liệu rỗng với tải thất bại** — mảng rỗng sau phản hồi thành công là trạng thái rỗng, không phải error state.
- **Nhầm hủy yêu cầu với lỗi cần báo người dùng** — `AbortError` thường là cleanup có chủ đích, không nên hiện thông báo lỗi tải.
- **Nhầm biến môi trường với kho bí mật** — giá trị frontend có thể nằm trong bundle và bị xem; chỉ dùng cho cấu hình công khai.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả các trạng thái một yêu cầu API có thể đi qua trong giao diện.
2. Vì sao cần kiểm tra `response.ok` sau `fetch`?
3. Hãy giải thích khi nào nên hủy một yêu cầu đang chạy.
4. Vì sao khóa bí mật không được đặt trong biến môi trường frontend?

## 11. Câu hỏi ôn tập

### Câu 1
Sau khi `fetch` trả về phản hồi HTTP 500, điều gì thường đúng?

A. Promise luôn reject trước khi có `Response`.  
B. Có thể nhận `Response` và cần kiểm tra `response.ok`.  
C. JSON tự động được lưu vào React state.  
D. Trình duyệt tự thử lại yêu cầu cho đến khi thành công.  

**Đáp án:** B. **Giải thích:** `fetch` không reject chỉ vì mã HTTP báo lỗi; các lựa chọn còn lại mô tả hành vi không tự động xảy ra.

### Câu 2
Khi nào nên hiển thị trạng thái rỗng?

A. Khi yêu cầu đang chờ phản hồi.  
B. Khi mạng mất kết nối trước khi nhận phản hồi.  
C. Khi tải thành công nhưng danh sách không có phần tử.  
D. Khi người dùng rời khỏi trang.  

**Đáp án:** C. **Giải thích:** Rỗng biểu thị phản hồi thành công không có mục; tải và lỗi là trạng thái khác.

### Câu 3
Cách nào phù hợp để gửi một object JSON bằng `fetch`?

A. Chỉ đặt `method: "POST"`, bỏ body.  
B. Đặt object trực tiếp vào `body` mà không chuyển đổi.  
C. Dùng `JSON.stringify` cho body và khai báo `Content-Type` JSON.  
D. Đưa object vào tên biến môi trường.  

**Đáp án:** C. **Giải thích:** Body cần chuỗi JSON và tiêu đề mô tả định dạng; các cách còn lại không gửi object đúng quy ước.

### Câu 4
Những hành động nào phù hợp khi tải danh sách theo một bộ lọc có thể thay đổi? (chọn nhiều)

A. Hủy yêu cầu cũ trong cleanup khi bộ lọc đổi.  
B. Bỏ qua kiểm tra HTTP vì effect đã chạy.  
C. Đưa bộ lọc vào dependency của effect.  
D. Hiển thị mọi lỗi như thể danh sách rỗng.  

**Đáp án:** A, C. **Giải thích:** Cleanup tránh phản hồi cũ cập nhật giao diện và dependency giúp tải theo bộ lọc mới; kiểm tra HTTP và phân biệt lỗi với rỗng vẫn cần thiết.

### Câu 5
Đúng hay sai: Biến môi trường được đóng gói vào frontend có thể giữ bí mật an toàn vì người dùng không nhìn thấy mã nguồn gốc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giá trị frontend có thể được trích xuất từ bundle hoặc quan sát khi ứng dụng chạy, nên không dùng làm bí mật.

### Câu 6
Giả sử người dùng chuyển sang danh mục khác trước khi yêu cầu cũ hoàn tất. Vì sao cleanup có thể gọi `controller.abort()`?

**Đáp án:** Cleanup hủy yêu cầu không còn cần thiết, giảm khả năng phản hồi cũ ghi đè dữ liệu của danh mục mới và tránh công việc thừa.

### Câu 7
Nêu hai trạng thái khác nhau cần phân biệt khi tải danh sách và cách giao diện có thể phản hồi.

**Đáp án:** Trạng thái lỗi nghĩa là yêu cầu không hoàn tất và có thể hiển thị thông báo cùng nút thử lại. Trạng thái rỗng nghĩa là tải thành công nhưng không có mục, nên giao diện thông báo chưa có dữ liệu.

## 12. Tóm tắt kiến thức
- API cho phép frontend trao đổi dữ liệu với hệ thống bên ngoài qua HTTP.
- `fetch` đọc và gửi dữ liệu; cần kiểm tra `response.ok` và đọc JSON bất đồng bộ.
- Loading, lỗi, rỗng và có dữ liệu là những trạng thái giao diện riêng.
- `AbortController` giúp hủy yêu cầu khi component không còn cần kết quả.
- Biến môi trường frontend dùng cho cấu hình công khai; bí mật cần được giữ ở máy chủ.

## 13. Tài liệu tham khảo
- ReactJS: Từ nền tảng đến ứng dụng frontend
- React: `useEffect` và đồng bộ hóa với hệ thống bên ngoài
- Fetch API
- AbortController
- HTTP semantics

## 14. Bài học tiếp theo
Tiếp tục với [Quản lý trạng thái chia sẻ](./03-quan-ly-trang-thai-chia-se.md) để tìm hiểu cách nhiều component cùng sử dụng và cập nhật dữ liệu nhất quán.
