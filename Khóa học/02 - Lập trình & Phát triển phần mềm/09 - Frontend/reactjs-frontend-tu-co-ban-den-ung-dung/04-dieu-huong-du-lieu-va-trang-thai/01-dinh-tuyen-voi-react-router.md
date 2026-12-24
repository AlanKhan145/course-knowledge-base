---
id: "react--15"
title: "Định tuyến với React Router"
description: "Bạn sẽ cấu hình nhiều tuyến trang, chia sẻ layout, đọc tham số URL và điều hướng an toàn trong ứng dụng React."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "react-router", "dinh-tuyen"]
objectives:
  - "Giải thích vai trò của router và cấu trúc route lồng nhau trong ứng dụng React."
  - "So sánh điều hướng bằng Link với điều hướng lập trình."
  - "Vận dụng URL params và query params để biểu diễn trạng thái trang."
  - "Tạo trang 404 và mô tả giới hạn của bảo vệ luồng truy cập ở giao diện."
prerequisites:
  - "Ôn tập: Xây dựng giao diện tương tác"
assessment: true
---

# Định tuyến với React Router

> [!SUMMARY] Tóm tắt nhanh
> React Router ánh xạ URL tới giao diện React phù hợp, giúp ứng dụng nhiều trang có thể điều hướng mà không tải lại toàn bộ tài liệu. Bài này hướng dẫn cấu hình tuyến, layout dùng chung, đọc dữ liệu từ URL và xử lý các đường dẫn không tồn tại.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một ứng dụng ban đầu có thể chỉ có một màn hình, nhưng khi thêm danh sách, chi tiết và trang hồ sơ, người dùng cần đường dẫn riêng để quay lại, chia sẻ hoặc làm mới trang. **Routing** (định tuyến) là cách chọn giao diện dựa trên URL hiện tại. React Router cung cấp các thành phần và hook để khai báo những tuyến đó trong ứng dụng React. Đây là bài mở đầu Module 4, tập trung vào điều hướng; bài kế tiếp sẽ dùng kiến thức này khi ứng dụng tải dữ liệu cho từng màn hình.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của router và cấu trúc route lồng nhau trong ứng dụng React.
- [ ] So sánh điều hướng bằng Link với điều hướng lập trình.
- [ ] Vận dụng URL params và query params để biểu diễn trạng thái trang.
- [ ] Tạo trang 404 và mô tả giới hạn của bảo vệ luồng truy cập ở giao diện.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập: Xây dựng giao diện tương tác](../03-xay-dung-giao-dien-tuong-tac/05-on-tap-xay-dung-giao-dien-tuong-tac.md). Cần nhớ component nhận props để hiển thị giao diện, còn state phản ánh dữ liệu có thể thay đổi. Cũng cần phân biệt thẻ HTML với component React: `Link` trông như liên kết, nhưng phối hợp với router để đổi màn hình trong ứng dụng.

## 4. Thử đoán trước

1. Nếu người dùng làm mới `/products/42`, ứng dụng cần biết điều gì để vẫn hiển thị đúng trang?
2. Vì sao nút “Mở chi tiết” thường nên dùng `Link` thay vì tự sửa nội dung DOM?
3. Nếu URL có `?q=react`, phần nào của URL chứa từ khóa tìm kiếm?

## 5. Kiến thức cốt lõi

### 5.1. Router ghép URL với giao diện

**Router** (bộ định tuyến) theo dõi vị trí hiện tại và tìm **route** (tuyến) khớp với đường dẫn. Một route thường có `path` và phần tử giao diện cần render. Ví dụ `/about` có thể hiển thị `AboutPage`, còn `/products/:productId` hiển thị trang chi tiết sản phẩm.

Trong các ứng dụng React Router kiểu trình duyệt, `BrowserRouter` cung cấp ngữ cảnh định tuyến; `Routes` chứa các khai báo; `Route` mô tả từng đường dẫn. Cài thư viện bằng trình quản lý gói của dự án, rồi bọc ứng dụng bằng router ở điểm khởi tạo. Tên gói thường dùng là `react-router-dom` trong các dự án web theo API quen thuộc.

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### 5.2. Tuyến lồng nhau và layout chung

**Nested routes** (tuyến lồng nhau) mô tả quan hệ cha-con giữa các màn hình. Tuyến cha có thể render thanh điều hướng, tiêu đề hoặc khung trang; tuyến con thay đổi bên trong vùng nội dung. Component cha đặt `<Outlet />` tại vị trí cần hiển thị route con.

```jsx
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div>
      <header>CourseFlow</header>
      <nav>{/* liên kết điều hướng */}</nav>
      <main><Outlet /></main>
    </div>
  );
}
```

Có thể khai báo route con bên trong route cha. `index` biểu thị trang mặc định tại đúng đường dẫn của cha. Chẳng hạn `/dashboard` dùng layout, `/dashboard/settings` dùng layout đó cùng trang cài đặt.

### 5.3. Liên kết và điều hướng lập trình

**Link** (liên kết nội bộ) chuyển route khi người dùng chủ động bấm. Nó giữ ngữ nghĩa liên kết, có thể mở trong tab mới và hỗ trợ điều hướng phía client mà không tải lại toàn bộ trang. Dùng `to` để chỉ đường dẫn.

**Programmatic navigation** (điều hướng lập trình) phù hợp khi điều hướng là kết quả của một hành động, như gửi biểu mẫu thành công. Hook `useNavigate` trả về hàm điều hướng. Không nên dùng nó thay cho mọi liên kết nội dung.

### 5.4. Params và query params

**URL params** (tham số đường dẫn) là các đoạn có tên trong path, ví dụ `:productId` trong `/products/:productId`. `useParams` đọc giá trị đó để xác định tài nguyên cần hiển thị.

**Query params** (tham số truy vấn) nằm sau dấu `?`, ví dụ `/products?category=books&page=2`. Chúng thường biểu diễn bộ lọc, từ khóa, phân trang hoặc trạng thái có thể chia sẻ bằng URL. Có thể đọc và cập nhật chúng qua `useSearchParams`.

| Đặc điểm | URL params | Query params |
|---|---|---|
| Vị trí | Trong path | Sau dấu `?` |
| Ví dụ | `/products/42` | `/products?category=books` |
| Ý nghĩa thường gặp | Định danh mục hoặc tài nguyên | Lọc, sắp xếp, tìm kiếm, phân trang |
| Cách đọc | `useParams()` | `useSearchParams()` |

### 5.5. Route không khớp và luồng truy cập

**Not-found page** (trang không tìm thấy, thường gọi là 404) là route dự phòng cho URL không khớp. Một route `path="*"` ở cuối cấu hình thường hiển thị trang này.

**Protected route** (tuyến được bảo vệ) là cách giao diện quyết định có render trang hay chuyển người dùng sang nơi khác dựa trên trạng thái như đã đăng nhập. Đây là trải nghiệm điều hướng, không phải lớp bảo mật dữ liệu: máy chủ vẫn phải xác thực và phân quyền mọi yêu cầu được bảo vệ.

Sơ đồ dưới đây thể hiện luồng đơn giản:

```mermaid
flowchart TD
  A["Người dùng mở URL"] --> B["Router tìm route khớp"]
  B --> C["Có route phù hợp"]
  B --> D["Không có route phù hợp"]
  C --> E["Render layout và trang"]
  D --> F["Render trang 404"]
```

## 6. Giải thích chi tiết

### Chọn hình dạng URL

Đường dẫn nên phản ánh tài nguyên hoặc màn hình có thể định danh. `/products/42` cho biết đang xem sản phẩm có mã `42`. Còn `/products?category=books&sort=price` mô tả một tập kết quả cùng tiêu chí lọc. Khi người dùng sao chép URL, mở lại hoặc làm mới trang, các trạng thái quan trọng được biểu diễn trên URL có thể khôi phục dễ hơn.

Params thường là một phần thiết yếu của địa chỉ tài nguyên. Query params thường có thể thay đổi độc lập mà vẫn ở cùng loại trang. Đây là quy ước thiết kế hữu ích, không phải giới hạn cứng của thư viện. Hãy kiểm tra giá trị đầu vào: query có thể thiếu, rỗng hoặc không hợp lệ; param từ URL cũng không tự động đảm bảo bản ghi tương ứng tồn tại.

### Layout và route con

Tách layout giúp tránh lặp header, menu và khung nội dung ở mọi trang. Tuyến con kế thừa bố cục của cha nhờ `<Outlet />`. Nếu quên `Outlet`, route con có thể khớp nhưng nội dung con không xuất hiện ở vùng dự kiến. Tuyến index hữu ích khi muốn một trang mặc định xuất hiện tại path cha mà không thêm đoạn URL mới.

### Link và điều hướng sau hành động

Dùng `<Link to="/products">Sản phẩm</Link>` cho điều hướng mà người dùng nhìn thấy và có thể chủ động bấm. Dùng `navigate("/dashboard")` sau khi một hành động hoàn tất hoặc khi cần chuyển về trang trước bằng `navigate(-1)`. Điều hướng không thay thế kiểm tra dữ liệu: nếu người dùng truy cập thẳng URL, component đích vẫn phải xử lý trạng thái tải, thiếu dữ liệu và lỗi.

> [!TIP] Đặt URL có nghĩa
> Hãy tự hỏi người dùng có cần đánh dấu trang, chia sẻ bộ lọc hoặc quay lại đúng kết quả sau khi làm mới không. Nếu có, cân nhắc đưa trạng thái đó vào query params thay vì chỉ giữ trong state cục bộ.

> [!WARNING] Bảo vệ giao diện
> Ẩn một route hoặc chuyển người dùng về trang đăng nhập không ngăn được việc gọi API trực tiếp. Máy chủ phải kiểm tra danh tính và quyền trên từng tài nguyên; không đưa bí mật vào mã frontend.

## 7. Ví dụ minh họa

Giả sử ứng dụng danh mục có trang tổng quan, danh sách sản phẩm và chi tiết sản phẩm. Ta muốn giữ thanh điều hướng chung, cho phép mở chi tiết theo mã, và lọc danh sách theo từ khóa.

Bước 1: bọc các route bằng `BrowserRouter`, sau đó khai báo layout cha với `Outlet`. Route index của layout hiển thị trang tổng quan; hai route con còn lại lần lượt là danh sách và chi tiết.

```jsx
import {
  BrowserRouter, Routes, Route, Outlet, Link,
  useParams, useSearchParams
} from "react-router-dom";

function Layout() {
  return <><nav><Link to="/products">Sản phẩm</Link></nav><Outlet /></>;
}

function ProductList() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  return <><h1>Danh sách sản phẩm</h1><input value={query}
    onChange={event => setParams({ q: event.target.value })} /></>;
}

function ProductDetail() {
  const { productId } = useParams();
  return <h1>Sản phẩm {productId}</h1>;
}
```

Bước 2: khai báo route. Đặt `*` sau các đường dẫn cụ thể để nội dung dự phòng hiển thị khi không route nào khớp.

```jsx
function App() {
  return <BrowserRouter><Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<h1>Tổng quan</h1>} />
      <Route path="products" element={<ProductList />} />
      <Route path="products/:productId" element={<ProductDetail />} />
      <Route path="*" element={<h1>Không tìm thấy trang</h1>} />
    </Route>
  </Routes></BrowserRouter>;
}
```

Bước 3: thử các địa chỉ. `/products/42` cung cấp `productId` cho trang chi tiết; `/products?q=banh` cung cấp từ khóa `banh`; `/duong-dan-la` render trang dự phòng trong layout. Trong ứng dụng thực, danh sách sẽ lọc dữ liệu bằng từ khóa, còn trang chi tiết sẽ tìm sản phẩm theo mã và hiển thị trạng thái không tìm thấy nếu mã không tồn tại.

Nếu trang chi tiết yêu cầu đăng nhập, có thể thêm component trung gian kiểm tra trạng thái xác thực ở client và dùng `Navigate` để chuyển hướng. Sau đó, API tương ứng vẫn phải xác minh quyền. Không coi việc route bị ẩn là bằng chứng người dùng không thể truy cập dữ liệu.

## 8. Thực hành

Tạo cấu hình cho một ứng dụng thư viện có layout chung, trang chủ, danh sách sách, chi tiết sách và trang không tìm thấy. Danh sách đọc tham số `q` từ query string; chi tiết đọc `bookId` từ path. Thêm liên kết từ danh sách tới một đường dẫn chi tiết. Có thể dùng component đơn giản làm nội dung, chưa cần gọi API.

- [ ] Bọc cấu hình bằng `BrowserRouter`.
- [ ] Tạo layout có `<Outlet />` và route index.
- [ ] Khai báo `/books` và `/books/:bookId`.
- [ ] Đọc `q` bằng `useSearchParams` và `bookId` bằng `useParams`.
- [ ] Thêm route `*` và giải thích vì sao kiểm tra quyền thật cần thực hiện ở máy chủ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```jsx
import { BrowserRouter, Routes, Route, Outlet, Link,
  useParams, useSearchParams } from "react-router-dom";

function Layout() {
  return <><header>Thư viện</header><nav><Link to="/books">Sách</Link></nav><Outlet /></>;
}
function BookList() {
  const [searchParams] = useSearchParams();
  return <h1>Tìm sách: {searchParams.get("q") ?? "tất cả"}</h1>;
}
function BookDetail() {
  const { bookId } = useParams();
  return <h1>Mã sách: {bookId}</h1>;
}
function App() {
  return <BrowserRouter><Routes><Route path="/" element={<Layout />}>
    <Route index element={<h1>Trang chủ</h1>} />
    <Route path="books" element={<BookList />} />
    <Route path="books/:bookId" element={<BookDetail />} />
    <Route path="*" element={<h1>Không tìm thấy trang</h1>} />
  </Route></Routes></BrowserRouter>;
}
```

Trang chi tiết thật cần tra dữ liệu theo `bookId` và xử lý trường hợp không có sách. Cấu hình route chỉ quyết định giao diện nào được render.

</details>

## 9. Những lỗi thường gặp

- **Nhầm URL params với query params** — `:id` thuộc path như `/books/7`; `?q=react` là query string sau dấu hỏi.
- **Nhầm Link với điều hướng lập trình** — `Link` phục vụ liên kết người dùng bấm; `useNavigate` phù hợp với chuyển trang phát sinh sau một hành động.
- **Nhầm route khớp với dữ liệu tồn tại** — URL có thể khớp `/books/:bookId` nhưng mã sách không tồn tại; cần xử lý trạng thái đó riêng.
- **Nhầm bảo vệ route với bảo mật** — kiểm tra phía client cải thiện luồng giao diện; máy chủ mới có thể thực thi quyền truy cập dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Router giải quyết vấn đề gì khi một ứng dụng React có nhiều màn hình?
2. Vì sao layout cha cần `<Outlet />` để hiển thị route con?
3. Khi nào bạn chọn `Link`, khi nào chọn `useNavigate`?
4. Vì sao trang được bảo vệ ở client vẫn cần kiểm tra quyền ở máy chủ?

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào thường chứa các route để router chọn tuyến phù hợp trong cấu hình declarative?

A. `<Routes>`  
B. `<Outlet>`  
C. `<Link>`  
D. `<Navigate>`  

**Đáp án:** A. **Giải thích:** `<Routes>` bao quanh các khai báo `<Route>` và chọn tuyến phù hợp. `<Outlet>` là vị trí render route con; `<Link>` tạo liên kết; `<Navigate>` thực hiện chuyển hướng.

### Câu 2

Trong path `/orders/:orderId`, `orderId` thuộc loại tham số nào?

A. Query param  
B. URL param  
C. State cục bộ  
D. Fragment  

**Đáp án:** B. **Giải thích:** `orderId` được khai báo như một phần của path và đọc bằng `useParams`. Query param nằm sau dấu `?`.

### Câu 3

Giả sử người dùng chọn liên kết “Cài đặt” hiển thị trên menu. Cách nào phù hợp nhất cho điều hướng trong ứng dụng?

A. Gán `window.location` cho mọi lần bấm  
B. Tự thay nội dung DOM bằng JavaScript  
C. Dùng `<Link to="/settings">Cài đặt</Link>`  
D. Chỉ lưu chuỗi `/settings` vào state  

**Đáp án:** C. **Giải thích:** `Link` biểu diễn đúng một liên kết điều hướng và phối hợp với router. Các cách còn lại không khai báo route theo cách phù hợp hoặc có thể gây tải lại toàn trang.

### Câu 4

Query params thường thích hợp cho những thông tin nào? (chọn nhiều)

A. Bộ lọc danh sách  
B. Từ khóa tìm kiếm  
C. Phân trang kết quả  
D. Mật khẩu đăng nhập  

**Đáp án:** A, B, C. **Giải thích:** Bộ lọc, tìm kiếm và phân trang thường có thể biểu diễn trong URL để chia sẻ hoặc khôi phục. Mật khẩu không nên đặt trong URL vì URL có thể bị lưu hoặc chia sẻ.

### Câu 5

Đúng hay sai: Nếu giao diện chuyển hướng người chưa đăng nhập khỏi trang quản trị, API không cần xác thực yêu cầu nữa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chuyển hướng phía client chỉ điều khiển giao diện. Máy chủ phải xác thực và phân quyền các yêu cầu tới API.

### Câu 6

`<Outlet />` có vai trò gì trong route lồng nhau?

A. Thay thế toàn bộ router khi route con được tải  
B. Tạo query params cho route hiện tại  
C. Làm mới trang khi người dùng bấm liên kết  
D. Đánh dấu vị trí render giao diện của route con  

**Đáp án:** D. **Giải thích:** `<Outlet />` là vị trí trong component route cha nơi phần tử của route con được render. Nó không tự tạo query hay tải lại tài liệu.

### Câu 7

Vì sao route `path="*"` hữu ích trong cấu hình ứng dụng?

**Đáp án:** Route `path="*"` có thể làm tuyến dự phòng khi URL không khớp với các đường dẫn đã khai báo. Nó giúp hiển thị trang 404 thân thiện thay vì để người dùng không biết phải làm gì tiếp theo.

## 12. Tóm tắt kiến thức

- Router ánh xạ URL hiện tại tới giao diện React tương ứng.
- Route lồng nhau chia sẻ layout; `<Outlet />` xác định vị trí hiển thị nội dung con.
- Dùng `Link` cho liên kết người dùng bấm và `useNavigate` cho điều hướng phát sinh từ logic.
- URL params thường định danh tài nguyên; query params thường mô tả lọc, tìm kiếm hoặc phân trang.
- Route dự phòng hỗ trợ trang 404; bảo vệ giao diện không thay thế xác thực và phân quyền phía máy chủ.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- React Router: Declarative Routing
- React Router: `useParams`, `useSearchParams` và `useNavigate`

## 14. Bài học tiếp theo

Học [Gọi API và xử lý vòng đời dữ liệu](./02-goi-api-va-xu-ly-vong-doi-du-lieu.md) để đưa dữ liệu thật vào các màn hình có route và xử lý quá trình tải, lỗi, thành công.
