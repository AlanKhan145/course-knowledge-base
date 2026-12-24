---
id: "react--19"
title: "Ôn tập: Điều hướng, dữ liệu và trạng thái"
description: "Hệ thống hóa định tuyến, vòng đời dữ liệu và lựa chọn nơi lưu trạng thái để thiết kế ứng dụng React nhiều trang."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "react-router", "quan-ly-trang-thai"]
objectives:
  - "Giải thích vai trò của route, URL params và query params trong điều hướng."
  - "Liệt kê các trạng thái cần xử lý khi đọc dữ liệu từ API."
  - "So sánh trạng thái cục bộ, trạng thái giao diện, trạng thái URL và dữ liệu máy chủ."
  - "Vận dụng kiến thức để chọn nơi lưu trạng thái cho ứng dụng danh mục."
prerequisites:
  - "Dự án thực hành: ứng dụng danh mục"
assessment: true
---

# Ôn tập: Điều hướng, dữ liệu và trạng thái

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập kết nối cách người dùng đi qua ứng dụng với cách dữ liệu được tải và trạng thái được lưu. Nắm được các mối liên hệ này giúp bạn thiết kế ứng dụng nhiều trang dễ dự đoán và dễ bảo trì.

## 1. Tổng quan

Module này đưa ứng dụng React từ các giao diện tương tác đơn lẻ đến một ứng dụng có nhiều trang, có dữ liệu từ máy chủ và có trạng thái được chia sẻ khi cần. React Router phụ trách ánh xạ URL tới giao diện; quy trình gọi API cần biểu diễn rõ lúc đang tải, lỗi hoặc chưa có dữ liệu; việc chọn nơi lưu trạng thái phụ thuộc vào ai cần dùng trạng thái đó và trạng thái có cần phản ánh trong URL hay không.

Ứng dụng danh mục thực hành kết hợp các mảnh ghép ấy: người dùng mở danh sách, tìm kiếm hoặc lọc, vào trang chi tiết, rồi có thể quay lại hay chia sẻ liên kết. Bài này giúp bạn nhớ thuật ngữ, nhận ra lựa chọn phù hợp trong tình huống và kiểm tra các hiểu lầm thường gặp.

## 2. Mục tiêu học tập

- [ ] Giải thích cách route, layout chung, liên kết và tham số URL phối hợp.
- [ ] Mô tả vòng đời đọc dữ liệu và cách xử lý tải, lỗi, dữ liệu rỗng.
- [ ] Phân loại trạng thái theo phạm vi sử dụng và lựa chọn cách chia sẻ phù hợp.
- [ ] Phân tích tình huống ứng dụng danh mục để chọn nơi lưu trạng thái.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Định tuyến với React Router](./01-dinh-tuyen-voi-react-router.md) và [Gọi API và xử lý vòng đời dữ liệu](./02-goi-api-va-xu-ly-vong-doi-du-lieu.md). Phần về chia sẻ trạng thái nằm trong [Quản lý trạng thái chia sẻ](./03-quan-ly-trang-thai-chia-se.md). Bài ôn tập nối tiếp [Dự án thực hành: ứng dụng danh mục](./04-du-an-thuc-hanh-ung-dung-danh-muc.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["URL và route"] --> B["Trang và layout"]
  A --> C["Params và query"]
  B --> D["Gọi API"]
  C --> D
  D --> E["Tải, lỗi, dữ liệu"]
  E --> F["Trạng thái ứng dụng"]
  F --> G["Context hoặc reducer"]
  G --> H["Ứng dụng danh mục"]
```

Route xác định giao diện tương ứng với đường dẫn, còn layout chung giúp các trang dùng cùng khung giao diện. Params thường xác định tài nguyên cụ thể; query params thường biểu diễn lựa chọn như từ khóa tìm kiếm hoặc bộ lọc. Trang có thể dùng những giá trị URL đó để gọi API hoặc lọc dữ liệu. Kết quả API cần đi cùng trạng thái tải, lỗi và trường hợp không có kết quả. Cuối cùng, mỗi trạng thái được đặt ở phạm vi nhỏ nhất đáp ứng nhu cầu; chỉ nâng lên hoặc chia sẻ khi nhiều phần giao diện thực sự cần.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **routing** (định tuyến) | Ánh xạ URL và thao tác điều hướng tới trang hoặc giao diện phù hợp. | `/items` mở trang danh mục. |
| **nested route** (route lồng nhau) | Route con được khai báo bên trong route cha, thường hiển thị trong vùng nội dung của layout cha. | Route chi tiết nằm dưới layout có thanh điều hướng chung. |
| **layout** (bố cục chung) | Phần giao diện dùng lại giữa nhiều trang, chẳng hạn đầu trang và menu. | Khung trang chứa menu và vùng nội dung. |
| **Link** (liên kết điều hướng) | Thành phần của React Router dùng để chuyển route trong ứng dụng. | Liên kết từ danh sách tới trang chi tiết. |
| **programmatic navigation** (điều hướng bằng mã) | Chuyển trang từ logic chương trình, thường sau một thao tác hoặc kết quả xử lý. | Điều hướng tới trang chi tiết sau khi chọn mục. |
| **URL params** (tham số đường dẫn) | Giá trị biến nằm trong một đoạn của đường dẫn, thường nhận diện tài nguyên. | `/items/42` có thể dùng `42` làm mã mục. |
| **query params** (tham số truy vấn) | Các cặp khóa giá trị sau dấu `?` trong URL, thường biểu diễn tìm kiếm hoặc bộ lọc. | `?q=react&category=book`. |
| **404 page** (trang không tìm thấy) | Giao diện báo rằng URL không khớp route được hỗ trợ hoặc tài nguyên không tồn tại. | Đường dẫn không có route hiển thị trang không tìm thấy. |
| **protected route** (route được bảo vệ) | Luồng giao diện chỉ cho phép truy cập khi điều kiện phía ứng dụng được đáp ứng. | Chuyển người chưa đăng nhập tới màn hình đăng nhập. |
| **API** (giao diện lập trình ứng dụng) | Cơ chế để ứng dụng trao đổi dữ liệu với một dịch vụ khác. | Frontend gửi yêu cầu lấy danh sách mục. |
| **loading state** (trạng thái đang tải) | Trạng thái cho biết yêu cầu hoặc tác vụ lấy dữ liệu chưa hoàn tất. | Hiển thị thông báo đang tải. |
| **error state** (trạng thái lỗi) | Trạng thái mô tả yêu cầu thất bại để giao diện có thể báo lỗi hoặc cho thử lại. | Hiển thị lỗi khi máy chủ không phản hồi. |
| **empty state** (trạng thái dữ liệu rỗng) | Trạng thái tải thành công nhưng không có dữ liệu phù hợp để hiển thị. | Tìm kiếm không có mục nào khớp. |
| **request cancellation** (hủy yêu cầu) | Dừng hoặc bỏ qua yêu cầu không còn cần thiết, chẳng hạn khi rời trang. | Hủy yêu cầu tìm kiếm cũ khi component bị gỡ. |
| **environment variable** (biến môi trường) | Giá trị cấu hình được cung cấp cho ứng dụng khi chạy hoặc build. | Cấu hình địa chỉ API theo môi trường. |
| **local state** (trạng thái cục bộ) | Dữ liệu chỉ một component hoặc một vùng nhỏ của giao diện cần dùng. | Mở hay đóng một hộp thoại. |
| **UI state** (trạng thái giao diện) | Trạng thái mô tả cách giao diện đang trình bày hoặc tương tác. | Tab nào đang được chọn. |
| **URL state** (trạng thái URL) | Trạng thái được biểu diễn trong đường dẫn hoặc query để có thể tải lại, chia sẻ hay điều hướng bằng lịch sử trình duyệt. | Từ khóa tìm kiếm nằm trong query. |
| **server state** (dữ liệu trạng thái máy chủ) | Dữ liệu có nguồn chuẩn ở máy chủ, được frontend tải hoặc cập nhật qua API. | Danh sách mục do API trả về. |
| **lifting state up** (nâng trạng thái lên) | Chuyển state lên component cha chung để nhiều component con dùng chung một giá trị. | Cha quản lý bộ lọc cho ô nhập và danh sách. |
| **Context** (ngữ cảnh chia sẻ) | Cơ chế React truyền giá trị tới component con mà không cần chuyền props qua từng tầng trung gian. | Cung cấp trạng thái người dùng cho nhiều nhánh giao diện. |
| **reducer** (bộ giảm trạng thái) | Hàm nhận state hiện tại và action để tính state kế tiếp theo quy tắc tập trung. | Xử lý các action tải thành công hoặc thất bại. |
| **Redux Toolkit** (bộ công cụ Redux) | Bộ công cụ hỗ trợ tổ chức Redux; có thể cân nhắc khi độ phức tạp trạng thái thực sự cần một giải pháp rộng hơn. | Nhiều luồng trạng thái chia sẻ cần quy ước quản lý rõ ràng. |

## 6. Ví dụ minh họa

**Câu 4** kiểm tra lựa chọn giữa params và query. Hãy nhìn vào mục đích của từng phần URL: `/items/42` nhận diện một mục cụ thể, nên `42` là URL param. `?q=react&category=book` mô tả cách tìm hoặc lọc danh sách, nên đó là query params. Không nên đảo chúng chỉ vì cả hai đều là dữ liệu đọc từ URL; vị trí và vai trò của chúng khác nhau.

**Câu 7** phân biệt dữ liệu rỗng với lỗi. Giả sử API trả về thành công một mảng không có phần tử phù hợp. Yêu cầu đã hoàn tất, vì vậy giao diện nên hiện empty state; không nên báo error state. Nếu yêu cầu thất bại do mất kết nối thì đó mới là lỗi. Loading state cũng không còn phù hợp sau khi đã nhận kết quả.

**Câu 10** yêu cầu chọn nơi lưu từ khóa tìm kiếm. Nếu người dùng cần tải lại trang, chia sẻ kết quả tìm kiếm hoặc dùng nút quay lại để trở về lựa chọn trước, query params phù hợp vì lựa chọn được ghi trong URL. State cục bộ có thể nhanh gọn nhưng mất dấu lựa chọn trong URL. Context hay Redux Toolkit không tự giải quyết nhu cầu chia sẻ liên kết; chúng phù hợp với nhu cầu chia sẻ state trong cây component hoặc ứng dụng.

## 7. Những lỗi thường gặp

- **URL params** và **query params** đều nằm trong URL nhưng có vai trò thường gặp khác nhau: params nhận diện phần của route, query biểu diễn tùy chọn lọc hoặc tìm kiếm.
- Loading, lỗi và rỗng là ba trạng thái khác nhau. Tải thành công với danh sách trống không phải lỗi; tải chưa xong không phải dữ liệu rỗng.
- Trạng thái UI không đồng nghĩa với dữ liệu máy chủ. Việc đang mở menu là trạng thái giao diện; danh sách nhận từ API có nguồn chuẩn ở máy chủ.
- State cục bộ không cần nâng lên nếu chỉ một component dùng. Nâng state quá sớm khiến component cha phải quản lý dữ liệu không cần thiết.
- Context không phải nơi mặc định cho mọi state. Hãy xác định phạm vi chia sẻ trước; thư viện như Redux Toolkit chỉ đáng cân nhắc khi độ phức tạp thực sự cần đến.
- Bảo vệ route ở frontend giúp điều khiển trải nghiệm giao diện, nhưng không thay thế việc kiểm tra quyền ở máy chủ.
- Biến môi trường có thể giúp cấu hình frontend, nhưng giá trị được đóng gói vào mã chạy trên trình duyệt không phải bí mật. Không đặt khóa riêng tư hay thông tin xác thực nhạy cảm ở đó.
- Yêu cầu cũ có thể hoàn tất sau khi người dùng đổi trang hoặc truy vấn. Khi cần, hãy hủy yêu cầu hoặc bỏ qua kết quả đã lỗi thời.

## 8. Câu hỏi ôn tập

### Câu 1

Trong ứng dụng React dùng React Router, mục đích chính của route là gì?

A. Ánh xạ URL tới giao diện phù hợp  
B. Lưu dữ liệu API vào máy chủ  
C. Thay thế mọi component bằng một trang  
D. Tự động tạo kiểu CSS cho giao diện  

**Đáp án:** A. **Giải thích:** Route gắn URL với trang hoặc nhánh giao diện. API, component và CSS có vai trò khác, không được route tự thay thế.

### Câu 2

Route lồng nhau thường hữu ích nhất trong trường hợp nào?

A. Mỗi trang cần một máy chủ riêng  
B. Trang con cần hiển thị trong layout chung của route cha  
C. Muốn loại bỏ toàn bộ đường dẫn URL  
D. Muốn biến mọi state thành query params  

**Đáp án:** B. **Giải thích:** Route lồng nhau hỗ trợ cấu trúc trang cha con và vùng nội dung trong layout chung. Nó không yêu cầu máy chủ riêng hay xóa URL.

### Câu 3

Giả sử người dùng hoàn tất một thao tác lưu và ứng dụng cần chuyển họ tới trang danh sách. Khái niệm nào mô tả việc chuyển route từ logic chương trình?

A. Hủy yêu cầu  
B. Route lồng nhau  
C. Điều hướng bằng mã  
D. Trạng thái dữ liệu rỗng  

**Đáp án:** C. **Giải thích:** Điều hướng bằng mã thực hiện chuyển trang từ logic, chẳng hạn sau khi thao tác thành công. Các lựa chọn kia không mô tả hành động chuyển route này.

### Câu 4

URL nào dùng query params để biểu diễn từ khóa và bộ lọc?

A. `/items/42`  
B. `/items/category/book`  
C. `/items`  
D. `/items?q=react&category=book`  

**Đáp án:** D. **Giải thích:** Phần sau dấu `?` là query string, thích hợp cho từ khóa và bộ lọc. `/items/42` minh họa giá trị nằm trong đường dẫn.

### Câu 5

Ứng dụng nên xử lý thế nào khi URL không khớp route nào được hỗ trợ?

A. Hiển thị trang không tìm thấy phù hợp  
B. Âm thầm hiển thị dữ liệu của trang chủ  
C. Coi mọi URL là lỗi API  
D. Xóa query string rồi thử lại vô hạn  

**Đáp án:** A. **Giải thích:** Route dự phòng có thể hiển thị trang 404 để người dùng hiểu địa chỉ không được hỗ trợ. API và query không giải quyết việc thiếu route.

### Câu 6

Đâu là mô tả chính xác nhất về protected route ở frontend?

A. Mã hóa dữ liệu máy chủ trước khi gửi  
B. Điều khiển luồng giao diện theo điều kiện truy cập  
C. Đảm bảo không ai có thể gọi API trực tiếp  
D. Thay thế xác thực và phân quyền ở máy chủ  

**Đáp án:** B. **Giải thích:** Protected route điều khiển trải nghiệm giao diện, ví dụ chuyển tới đăng nhập. Quyền truy cập dữ liệu vẫn cần được máy chủ kiểm tra.

### Câu 7

API trả về thành công nhưng không có mục nào khớp bộ lọc. Giao diện đang ở trạng thái nào?

A. Đang tải  
B. Lỗi  
C. Dữ liệu rỗng  
D. Điều hướng bằng mã  

**Đáp án:** C. **Giải thích:** Yêu cầu đã thành công nhưng không có kết quả nên đây là empty state. Lỗi chỉ phù hợp khi việc lấy dữ liệu thất bại.

### Câu 8

Trong ứng dụng frontend, nhận định nào đúng về biến môi trường?

A. Mọi giá trị biến môi trường đều tự động được giữ bí mật  
B. Có thể đặt khóa riêng tư vào frontend nếu tên biến khó đoán  
C. Biến môi trường chỉ dùng để lưu state của component  
D. Dùng được cho cấu hình, nhưng giá trị đưa vào bundle frontend có thể bị người dùng xem  

**Đáp án:** D. **Giải thích:** Biến môi trường hữu ích cho cấu hình theo môi trường, nhưng mã frontend chạy trên thiết bị người dùng có thể bị kiểm tra. Bí mật nhạy cảm phải được giữ ở phía máy chủ.

### Câu 9

Những loại trạng thái nào được phân biệt trong module? (chọn nhiều)

A. Trạng thái cục bộ  
B. Trạng thái giao diện  
C. Trạng thái URL  
D. Dữ liệu máy chủ  

**Đáp án:** A, B, C, D. **Giải thích:** Cả bốn nhóm đều được phân biệt để chọn nơi lưu phù hợp. Chúng có thể liên quan nhưng không đồng nghĩa.

### Câu 10

Giả sử người dùng cần chia sẻ đường dẫn tìm kiếm và muốn nút quay lại khôi phục từ khóa đã chọn. Nên ưu tiên lưu từ khóa ở đâu?

A. Chỉ trong biến cục bộ của hàm  
B. Trong query params của URL  
C. Trong state mở/đóng menu  
D. Trong nội dung thông báo lỗi  

**Đáp án:** B. **Giải thích:** Query params làm lựa chọn tìm kiếm có thể được chia sẻ và đi cùng lịch sử điều hướng. State UI của menu hay thông báo lỗi không biểu diễn mục tiêu đó.

### Câu 11

Khi hai component anh em cần cùng đọc và cập nhật một state, cách nào là lựa chọn React cơ bản phù hợp?

A. Nâng state lên component cha chung  
B. Tạo một bản sao độc lập trong từng component  
C. Đưa state vào tên file component  
D. Chuyển toàn bộ dữ liệu sang URL params  

**Đáp án:** A. **Giải thích:** Nâng state lên cha chung tạo một nguồn state dùng chung cho hai component. Hai bản sao độc lập dễ lệch nhau; URL chỉ thích hợp với state cần biểu diễn trong URL.

### Câu 12

Đúng hay sai: Context và reducer có thể hỗ trợ chia sẻ, tổ chức state; Redux Toolkit là lựa chọn có thể cân nhắc khi độ phức tạp thực sự cần đến.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Context truyền giá trị qua cây component, reducer tập trung cách tính state kế tiếp, còn Redux Toolkit là một lựa chọn thư viện cho nhu cầu phức tạp hơn. Không cần dùng thư viện chỉ vì ứng dụng có state.

### Câu 13

Đúng hay sai: Hủy yêu cầu API cũ có thể hữu ích khi người dùng rời trang hoặc yêu cầu mới đã thay thế yêu cầu đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Yêu cầu không còn cần thiết có thể được hủy hoặc kết quả của nó bị bỏ qua để tránh cập nhật giao diện bằng dữ liệu lỗi thời.

### Câu 14

Giả sử ứng dụng danh mục có trang danh sách, bộ lọc, dữ liệu API và trang chi tiết. Hãy nêu một cách phân loại trạng thái hợp lý.

**Đáp án:** Mã mục chi tiết có thể nằm trong URL params; từ khóa và bộ lọc có thể nằm trong query params nếu cần chia sẻ hoặc khôi phục qua lịch sử. Dữ liệu danh mục là dữ liệu máy chủ, còn trạng thái mở menu có thể là state cục bộ của giao diện.

## 9. Tóm tắt kiến thức

- Route ánh xạ URL tới giao diện; route lồng nhau và layout giúp tổ chức trang dùng chung khung.
- URL params thường nhận diện tài nguyên; query params thường chứa tìm kiếm hoặc bộ lọc.
- Giao diện lấy dữ liệu cần phân biệt loading, error và empty state, đồng thời cân nhắc hủy yêu cầu không còn cần.
- Biến môi trường hỗ trợ cấu hình frontend nhưng không giữ bí mật đã đưa vào mã trình duyệt.
- Phân loại state thành cục bộ, giao diện, URL và dữ liệu máy chủ trước khi chọn cách lưu.
- Nâng state, Context, reducer và Redux Toolkit phục vụ các nhu cầu chia sẻ, tổ chức khác nhau; chọn theo phạm vi và độ phức tạp.

## 10. Bài học tiếp theo

Tiếp theo, học [Kiểm thử React](../05-chat-luong-va-hoan-thien/01-kiem-thu-react.md) để kiểm tra hành vi giao diện và các luồng dữ liệu bằng kiểm thử.
