---
id: "react--18"
title: "Dự án thực hành: ứng dụng danh mục"
description: "Thiết kế ứng dụng danh mục React có nhiều trang, tìm kiếm, lọc và dữ liệu lấy từ API."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "react-router", "api"]
objectives:
  - "Giải thích luồng dữ liệu và trạng thái trong ứng dụng danh mục nhiều trang."
  - "Phân chia component theo trách nhiệm và chọn nơi lưu từng loại trạng thái."
  - "Vận dụng React Router để tạo trang danh sách và trang chi tiết theo URL."
  - "Thiết kế tìm kiếm, lọc, tải dữ liệu và xử lý lỗi API."
prerequisites:
  - "Quản lý trạng thái chia sẻ"
assessment: true
---

# Dự án thực hành: ứng dụng danh mục
> [!SUMMARY] Tóm tắt nhanh
> Bài này ghép định tuyến, API và trạng thái thành một ứng dụng danh mục có thể tìm kiếm, lọc và mở trang chi tiết. Cách tổ chức rõ ràng giúp giao diện phản ánh đúng dữ liệu và trạng thái tải.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một ứng dụng danh mục thường có trang liệt kê nhiều mục, ô tìm kiếm, bộ lọc và trang riêng cho từng mục. Những phần này dùng chung dữ liệu nhưng không nhất thiết dùng chung mọi trạng thái. Trong bài này, ta thiết kế một danh mục sản phẩm để vận dụng định tuyến, gọi API và trạng thái chia sẻ. Đây là dự án tổng hợp của module, trước khi chuyển sang bài ôn tập.

## 2. Mục tiêu học tập
- [ ] Giải thích luồng dữ liệu và trạng thái trong ứng dụng danh mục nhiều trang.
- [ ] Phân chia component theo trách nhiệm và chọn nơi lưu từng loại trạng thái.
- [ ] Vận dụng React Router để tạo trang danh sách và trang chi tiết theo URL.
- [ ] Thiết kế tìm kiếm, lọc, tải dữ liệu và xử lý lỗi API.

## 3. Kiến thức cần chuẩn bị
Nên hoàn thành [Quản lý trạng thái chia sẻ](./03-quan-ly-trang-thai-chia-se.md). Cần nhớ component nhận dữ liệu qua props, còn state là dữ liệu thay đổi khiến giao diện được kết xuất lại. `useEffect` thường dùng để đồng bộ với hệ thống bên ngoài như API; không nên dùng nó thay cho phép tính đơn giản có thể suy ra từ state hiện có.

## 4. Thử đoán trước
1. Từ đâu biết phải hiển thị trang chi tiết của mục nào sau khi tải lại trình duyệt?
2. Kết quả lọc có cần lưu thành state riêng nếu đã có danh sách và bộ lọc?
3. Nếu yêu cầu API thất bại, giao diện nên cho người dùng thấy điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Phác thảo luồng ứng dụng
**Route** (đường dẫn định tuyến) xác định trang đang hiển thị. Danh sách có thể ở `/products`, còn chi tiết có dạng `/products/:productId`. Dấu `:productId` là tham số động, giúp một component chi tiết phục vụ nhiều mục.

```mermaid
flowchart TD
  A["URL hiện tại"] --> B["Router chọn trang"]
  B --> C["Trang danh sách"]
  B --> D["Trang chi tiết"]
  C --> E["Yêu cầu API"]
  D --> E
  E --> F["Dữ liệu hoặc lỗi"]
  F --> G["Component kết xuất giao diện"]
```

Router chọn trang dựa trên URL. Trang hoặc hook dữ liệu gửi yêu cầu, sau đó component trình bày kết quả. Khi URL chi tiết thay đổi, mã định danh trong URL cho biết cần tìm mục khác.

### 5.2. Chia component theo trách nhiệm
Có thể tổ chức `App` chứa router; `ProductListPage` quản lý việc hiển thị danh sách; `SearchBar` nhận giá trị và callback qua props; `CategoryFilter` cho chọn danh mục; `ProductCard` trình bày một mục; `ProductDetailPage` tải hoặc chọn một mục theo mã định danh.

Không cần tạo component cho mọi dòng JSX. Hãy tách khi một phần có trách nhiệm rõ, được tái sử dụng, hoặc có state và hành vi riêng. Component con nên nhận dữ liệu cần thiết qua props, thay vì tự đọc toàn bộ state toàn cục.

### 5.3. Chọn nơi lưu trạng thái
**State** (trạng thái) là dữ liệu giao diện cần ghi nhớ qua các lần kết xuất. Chọn nơi lưu gần nơi sử dụng nhất; chỉ nâng state lên component cha hoặc dùng context khi nhiều nhánh thực sự cần chia sẻ.

| Loại dữ liệu | Nơi lưu phù hợp | Lý do |
|---|---|---|
| Từ khóa tìm kiếm | State trang danh sách; URL nếu cần chia sẻ liên kết | Chỉ trang danh sách cần hoặc cần khôi phục từ đường dẫn |
| Danh mục đang lọc | State trang danh sách; URL khi muốn đánh dấu trang | Điều khiển tập mục nhìn thấy |
| Dữ liệu danh mục từ API | Hook hoặc tầng dữ liệu dùng chung | Nhiều component có thể cần cùng dữ liệu |
| Mã mục đang xem | Tham số URL | Tải lại hoặc chia sẻ URL vẫn xác định đúng mục |
| Trạng thái tải và lỗi | Cạnh dữ liệu được tải | Phản ánh vòng đời của yêu cầu đó |

### 5.4. Tìm kiếm và lọc
Tìm kiếm và lọc thường là phép biến đổi trên danh sách đã có. Giữ danh sách gốc, rồi tính danh sách hiển thị từ từ khóa và bộ lọc. Ví dụ, lọc theo danh mục trước rồi so khớp tên không phân biệt chữ hoa chữ thường. Không lưu thêm `visibleProducts` nếu có thể tính nó trực tiếp; hai bản state dễ lệch nhau.

### 5.5. Dữ liệu API và các trạng thái giao diện
**API** (giao diện lập trình ứng dụng) cung cấp dữ liệu bên ngoài ứng dụng. Một yêu cầu có thể đang chờ, thành công nhưng danh sách rỗng, hoặc thất bại. Đây là các tình huống khác nhau và cần giao diện riêng. Với trang chi tiết, yêu cầu dùng mã định danh từ URL; nếu không tìm thấy mục thì báo rõ thay vì hiển thị dữ liệu của mục trước.

## 6. Giải thích chi tiết
### Tổ chức trạng thái tải
Một hook dữ liệu có thể trả về `products`, `status` và `error`. `status` có thể biểu diễn các trạng thái như `loading`, `success`, `error`; danh sách rỗng là trường hợp thành công nhưng không có kết quả, không phải lỗi. Khi bắt đầu tải lại, cập nhật trạng thái tải và xóa lỗi cũ để giao diện không đồng thời báo lỗi cũ với yêu cầu mới.

```jsx
function ProductListPage() {
  const { products, status, error } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const visibleProducts = products
    .filter((product) => category === "all" || product.category === category)
    .filter((product) => product.name.toLowerCase().includes(query.trim().toLowerCase()));

  if (status === "loading") return <p>Đang tải danh mục…</p>;
  if (status === "error") return <p role="alert">Không tải được: {error}</p>;
  return <ProductGrid products={visibleProducts} />;
}
```

Đoạn mã tập trung vào phần lọc và nhánh giao diện. `useProducts` là hook dữ liệu do ứng dụng định nghĩa; việc đặt lời gọi mạng trong hook giúp trang dễ đọc và có thể dùng lại logic. Khi thêm tìm kiếm, nên giữ ô nhập hiển thị ngay cả khi kết quả rỗng để người dùng sửa từ khóa.

> [!TIP] Giữ dữ liệu gốc
> Lưu danh sách API làm dữ liệu gốc. Tính danh sách nhìn thấy từ các điều kiện lọc để tránh phải đồng bộ nhiều state tương đương.

### URL là trạng thái có thể định danh
Dùng `useParams` để đọc mã định danh của route chi tiết. Có thể tải riêng `/api/products/:productId`, hoặc dùng danh sách đã có nếu phù hợp rồi xử lý trường hợp không tìm thấy. URL là lựa chọn tốt cho trạng thái cần khôi phục khi tải lại, chia sẻ hoặc điều hướng lùi tiến. Trạng thái tạm như nội dung đang gõ dở thường chỉ cần ở component, trừ khi sản phẩm yêu cầu khôi phục từ URL.

> [!WARNING] Không đoán mục mặc định
> Nếu mã định danh không tồn tại hoặc API trả về mục không tìm thấy, hãy hiển thị trạng thái không tìm thấy. Không tự lấy mục đầu tiên, vì như vậy URL và nội dung không còn khớp.

### Giới hạn của cách tổ chức
Với ứng dụng nhỏ, state cục bộ và một hook dữ liệu thường đủ. Khi nhiều trang cần cache, làm mới nền hoặc đồng bộ yêu cầu phức tạp, có thể cân nhắc thư viện quản lý dữ liệu chuyên dụng. Context phù hợp để chia sẻ giá trị qua cây component, nhưng không tự giải quyết cache API hay mọi bài toán trạng thái. Chọn giải pháp theo nhu cầu thực tế thay vì đưa mọi biến vào một nơi toàn cục.

## 7. Ví dụ minh họa
Giả sử danh mục có các sản phẩm với `id`, `name` và `category`. Ta cần trang danh sách, tìm theo tên, lọc theo danh mục và trang chi tiết có thể mở bằng URL.

1. Tạo route `/products` cho `ProductListPage` và `/products/:productId` cho `ProductDetailPage`. Router quyết định trang, nên component không phải tự phân tích chuỗi URL.
2. `ProductListPage` gọi hook lấy danh sách. Hook quản lý dữ liệu, trạng thái tải và lỗi; trang tập trung chọn giao diện tương ứng.
3. Lưu `query` và `category` trong state của trang danh sách. Từ danh sách gốc, lọc theo category rồi theo tên. Nếu người dùng nhập `bàn`, các tên không chứa chuỗi ấy bị loại; thao tác tính toán không sửa mảng gốc.
4. Mỗi `ProductCard` nhận một `product` và hiển thị liên kết đến `/products/${product.id}`. Liên kết giúp URL phản ánh mục được chọn.
5. Trang chi tiết lấy `productId` từ params, tải mục tương ứng và hiển thị tải, lỗi, không tìm thấy hoặc nội dung. Mỗi nhánh mô tả một kết quả có thể xảy ra, nên người dùng không nhìn thấy vùng trống khó hiểu.

## 8. Thực hành
Tự thiết kế danh mục sách với các trường `id`, `title`, `category` và `author`. Bài làm cần có trang danh sách, tìm kiếm theo tiêu đề, lọc danh mục và trang chi tiết đọc mã sách từ URL. Có thể dùng API giả lập sẵn trong dự án hoặc thay bằng dữ liệu mẫu cục bộ; nếu dùng dữ liệu cục bộ, vẫn mô phỏng đủ trạng thái tải, thành công và lỗi trong thiết kế.

- [ ] Vẽ sơ đồ component và ghi rõ component nào sở hữu từng state.
- [ ] Tạo route danh sách và route chi tiết có tham số động.
- [ ] Kết hợp tìm kiếm và lọc mà không lưu danh sách kết quả trùng lặp thành state.
- [ ] Hiển thị trạng thái tải, lỗi, danh sách rỗng và không tìm thấy.
- [ ] Thử mở trực tiếp URL chi tiết và kiểm tra mã mục không hợp lệ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách chia hợp lý là `App` chứa router, `BookListPage` giữ `query` và `category`, `BookGrid` nhận danh sách đã lọc, `BookCard` nhận một sách, và `BookDetailPage` đọc `bookId` từ URL. Hook `useBooks` cung cấp sách cùng trạng thái yêu cầu. Tính danh sách hiển thị bằng hai lần `filter`; trong trang chi tiết, tìm sách theo `bookId` hoặc tải riêng sách đó. Mỗi trạng thái yêu cầu cần giao diện phù hợp, còn mã không khớp cần thông báo không tìm thấy.

</details>

## 9. Những lỗi thường gặp
- **Nhầm dữ liệu gốc với danh sách đã lọc** — dữ liệu gốc đến từ API; danh sách đã lọc được tính từ dữ liệu gốc và điều kiện hiện tại.
- **Nhầm trạng thái rỗng với trạng thái lỗi** — rỗng là yêu cầu thành công nhưng không có mục phù hợp; lỗi là yêu cầu không hoàn tất như mong muốn.
- **Nhầm state chia sẻ với state toàn cục** — chỉ nâng state khi nhiều nhánh cần dùng; state toàn cục làm luồng cập nhật khó lần theo hơn.
- **Nhầm tham số URL với state tạm** — mã mục cần mở lại thuộc URL; nội dung đang gõ dở thường thuộc state cục bộ.

## 10. Giải thích bằng lời của bạn
1. Vì sao mã định danh mục nên nằm trong URL của trang chi tiết?
2. Khi nào nên nâng state tìm kiếm lên component cha?
3. Hãy phân biệt dữ liệu rỗng, đang tải và lỗi API.
4. Vì sao nên tính danh sách lọc thay vì lưu thêm một bản state?

## 11. Câu hỏi ôn tập
### Câu 1
Trong ứng dụng danh mục, route `/products/:productId` dùng để làm gì?

A. Xác định trang chi tiết và mã mục cần hiển thị  
B. Lưu toàn bộ danh sách sản phẩm trong địa chỉ  
C. Thay thế yêu cầu lấy dữ liệu từ API  
D. Tạo state tìm kiếm dùng chung cho mọi component  

**Đáp án:** A. **Giải thích:** Tham số động xác định mục chi tiết theo URL. Các lựa chọn còn lại mô tả việc không thuộc trách nhiệm của route.

### Câu 2
Nên xử lý thế nào khi danh sách tải thành công nhưng không có sản phẩm phù hợp bộ lọc?

A. Báo lỗi mạng vì không có mục nào để hiển thị  
B. Hiển thị trạng thái không có kết quả và cho phép đổi điều kiện  
C. Tự chuyển sang trang chi tiết của sản phẩm đầu tiên  
D. Giữ giao diện tải vô thời hạn để chờ thêm mục  

**Đáp án:** B. **Giải thích:** Đây là kết quả thành công nhưng rỗng. Không có lý do để báo lỗi hoặc giả định có mục khác.

### Câu 3
Trường hợp nào phù hợp nhất để lưu mã sản phẩm đang xem trong URL?

A. Khi mã chỉ dùng để đổi màu nút tạm thời  
B. Khi người dùng nhập một ký tự chưa gửi  
C. Khi trang chi tiết cần mở lại hoặc chia sẻ được  
D. Khi không muốn router tham gia điều hướng  

**Đáp án:** C. **Giải thích:** URL khôi phục và định danh được trang chi tiết. Các giá trị tạm không nhất thiết cần nằm trong URL.

### Câu 4
Cách nào phù hợp để triển khai tìm kiếm và lọc từ danh sách đã tải? (chọn nhiều)

A. Sửa trực tiếp mảng dữ liệu gốc trong mỗi lần nhập  
B. Lưu cả danh sách gốc lẫn danh sách lọc như hai state phải đồng bộ  
C. Lọc danh sách gốc theo danh mục đang chọn  
D. Từ kết quả đó, so khớp tên với từ khóa đã chuẩn hóa  

**Đáp án:** C, D. **Giải thích:** Hai bước lọc tạo danh sách nhìn thấy mà không sửa dữ liệu gốc hay lưu state dư thừa.

### Câu 5
Đúng hay sai: Context tự cung cấp cơ chế cache và quản lý vòng đời yêu cầu API cho mọi ứng dụng React.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Context truyền giá trị qua cây component; cache và vòng đời yêu cầu cần được thiết kế riêng hoặc dùng công cụ dữ liệu phù hợp.

### Câu 6
Giả sử người dùng mở URL chi tiết chứa mã không có trong danh mục. Giao diện nên làm gì?

A. Hiển thị thông báo không tìm thấy mục tương ứng  
B. Lấy sản phẩm đầu tiên làm nội dung thay thế  
C. Xóa tham số khỏi URL rồi để trang trống  
D. Báo rằng người dùng chưa chọn bộ lọc  

**Đáp án:** A. **Giải thích:** Giao diện cần phản ánh đúng mã trong URL và thông báo khi không có mục tương ứng.

### Câu 7
Vì sao trạng thái tải và lỗi nên gắn với dữ liệu được yêu cầu?

**Đáp án:** Vì mỗi yêu cầu có vòng đời riêng: đang chờ, thành công hoặc thất bại. Gắn trạng thái với dữ liệu giúp trang biết cần hiển thị nội dung, thông báo lỗi hay chỉ báo tải cho đúng yêu cầu.

## 12. Tóm tắt kiến thức
- Router ánh xạ URL tới trang; tham số động xác định mục chi tiết.
- Chia component theo trách nhiệm và truyền dữ liệu cần thiết qua props.
- Lưu state gần nơi dùng; dùng URL cho trạng thái cần khôi phục hoặc chia sẻ.
- Tính kết quả tìm kiếm và lọc từ danh sách gốc thay vì lưu bản sao đồng bộ.
- Phân biệt rõ đang tải, lỗi, thành công rỗng và không tìm thấy.

## 13. Tài liệu tham khảo
- ReactJS: Từ nền tảng đến ứng dụng frontend
- React: State và lifecycle của component
- React Router: Routing cơ bản và URL parameters
- Fetch API: Gửi yêu cầu và xử lý phản hồi

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Điều hướng, dữ liệu và trạng thái](./05-on-tap-dieu-huong-du-lieu-va-trang-thai.md) để củng cố cách phối hợp route, API và state trong một ứng dụng.
