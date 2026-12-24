---
id: "backend--04"
title: "Nguyên tắc hoạt động, phân lớp và luồng tạo đơn hàng"
description: "Mô tả cách backend nhận và xử lý yêu cầu, phân biệt các lớp router, controller, service, repository, database và lần theo luồng tạo đơn hàng."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "web", "phan-lop", "xu-ly-request"]
objectives:
  - "Giải thích chu trình nhận request, xử lý nghiệp vụ và trả response."
  - "Phân biệt trách nhiệm của router, controller, service, repository và database."
  - "Lần theo luồng tạo đơn hàng từ frontend tới database và ngược lại."
  - "Vận dụng nguyên tắc phân lớp để xác định nơi xử lý một nhiệm vụ backend."
prerequisites:
  - "Server, API, database, authentication và authorization"
assessment: true
---

# Nguyên tắc hoạt động, phân lớp và luồng tạo đơn hàng
> [!SUMMARY] Tóm tắt nhanh
> Backend nhận yêu cầu, kiểm tra và áp dụng quy tắc nghiệp vụ, làm việc với dữ liệu rồi gửi kết quả về client. Phân lớp rõ trách nhiệm giúp luồng tạo đơn hàng dễ đọc, kiểm tra và thay đổi hơn.

## 1. Tổng quan
Một request từ frontend thường đi qua nhiều bước trước khi trở thành dữ liệu hoặc kết quả mà người dùng nhìn thấy. Nếu gom mọi việc vào một chỗ, mã nguồn nhanh khó hiểu và dễ sai khi thêm quy tắc mới. Bài này nối các khái niệm server, API và database trong [Server, API, database, authentication và authorization](./03-server-api-database-authentication-va-authorization.md) thành một luồng xử lý có tổ chức. Ta sẽ dùng nghiệp vụ tạo đơn hàng để nhận ra mỗi lớp làm gì và vì sao logic nghiệp vụ là phần cốt lõi của backend.

## 2. Mục tiêu học tập
- [ ] Giải thích chu trình nhận request, xử lý nghiệp vụ và trả response.
- [ ] Phân biệt trách nhiệm của router, controller, service, repository và database.
- [ ] Lần theo luồng tạo đơn hàng từ frontend tới database và ngược lại.
- [ ] Vận dụng nguyên tắc phân lớp để xác định nơi xử lý một nhiệm vụ backend.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ **request** (yêu cầu) là dữ liệu client gửi tới server, còn **response** (phản hồi) là kết quả server gửi lại. **API** (giao diện lập trình ứng dụng) định ra cách client và backend trao đổi. Database là nơi lưu dữ liệu lâu dài; các lớp ứng dụng đọc hoặc ghi dữ liệu thông qua mã backend.

## 4. Thử đoán trước
1. Khi client gửi yêu cầu tạo đơn hàng, thành phần nào quyết định đường dẫn đó đi tới bộ xử lý nào?
2. Việc kiểm tra còn hàng nên nằm ở nơi đọc/ghi database hay nơi thực hiện quy tắc nghiệp vụ?
3. Vì sao backend cần kiểm tra số lượng, dù giao diện đã hạn chế nhập số âm?

## 5. Kiến thức cốt lõi

### 5.1. Chu trình request và response
Backend thường vận hành theo chu trình nhận request, xử lý rồi trả response. Ví dụ, client muốn lấy danh sách bài viết: nó gửi request, backend truy vấn database và trả danh sách dưới dạng **JSON** (định dạng dữ liệu văn bản có cấu trúc). Client có thể là trình duyệt, ứng dụng điện thoại hoặc một chương trình khác.

Response không nhất thiết luôn là dữ liệu thành công. Backend cũng cần phản hồi phù hợp khi đầu vào thiếu, người dùng không có quyền hoặc dữ liệu không tồn tại. Nhờ vậy client biết phải hiển thị gì hoặc cho người dùng sửa thao tác ra sao.

### 5.2. Logic nghiệp vụ
**Business logic** (logic nghiệp vụ) là các quy tắc quyết định hệ thống được phép làm gì và tạo ra kết quả nào. Backend không chỉ cất giữ và lấy dữ liệu. Trong hệ thống bán hàng, backend cần từ chối số lượng âm, không cho mua khi hết hàng, tính giảm giá theo mã khuyến mãi và tính phí vận chuyển theo khu vực.

Các quy tắc này quan trọng vì dữ liệu gửi lên từ client có thể bị thay đổi hoặc gửi trực tiếp ngoài giao diện. Backend là nơi phải kiểm tra lại điều kiện có ảnh hưởng đến tính đúng đắn của hệ thống.

### 5.3. Các lớp xử lý thường gặp
**Layer** (lớp) là một phần của ứng dụng có trách nhiệm tương đối rõ ràng. Một cách tổ chức phổ biến gồm router, controller, service, repository và database. Ranh giới cụ thể có thể khác giữa các dự án, nhưng ý tưởng chung là mỗi phần không nên ôm toàn bộ công việc.

| Thành phần | Trách nhiệm chính | Ví dụ trong tạo đơn hàng |
|---|---|---|
| Router | Khớp đường dẫn và chuyển request tới bộ xử lý | Chuyển yêu cầu /orders tới OrderController |
| Controller | Đọc đầu vào, điều phối service, tạo response | Lấy userId, productId, quantity |
| Service | Thực thi quy tắc nghiệp vụ | Kiểm tra tồn kho và tính tổng tiền |
| Repository | Đọc, ghi dữ liệu qua cơ chế lưu trữ | Tìm sản phẩm, lưu đơn hàng |
| Database | Lưu dữ liệu thực tế | Lưu người dùng, sản phẩm, đơn hàng |

**Router** (bộ định tuyến) nhận diện đường dẫn như /login, /products hoặc /orders rồi chọn controller phù hợp. **Controller** (bộ điều khiển) thường đọc dữ liệu đầu vào, gọi service và trả response. **Service** (lớp dịch vụ) chứa logic nghiệp vụ như tính tổng đơn, kiểm tra giảm giá hoặc xác thực tài khoản. **Repository** (lớp truy cập dữ liệu) cung cấp thao tác như tìm người dùng theo email, lưu đơn hàng hoặc lấy danh sách sản phẩm. **Database** (cơ sở dữ liệu) là nơi dữ liệu thực sự được lưu.

### 5.4. Hướng đi và hướng trả về
Trong một luồng tạo đơn hàng, request đi từ client vào các lớp xử lý. Những lần đọc hoặc ghi dữ liệu đi qua repository tới database. Kết quả được đưa trở lại qua các lớp để cuối cùng thành response.

```mermaid
flowchart TD
    A["Frontend gửi request"] --> B["Router chọn controller"]
    B --> C["Controller đọc đầu vào"]
    C --> D["Service áp dụng quy tắc"]
    D --> E["Repository đọc hoặc ghi"]
    E --> F["Database lưu dữ liệu"]
    F --> G["Response trở về client"]
```

Sơ đồ rút gọn đường đi; trong thực tế service có thể gọi repository nhiều lần, chẳng hạn đọc người dùng và sản phẩm rồi mới lưu đơn. Database không tự quyết định chính sách mua hàng: nó lưu và truy xuất dữ liệu theo yêu cầu từ ứng dụng, đồng thời có thể áp đặt một số ràng buộc dữ liệu.

## 6. Giải thích chi tiết

### 6.1. Vì sao tách lớp?
Tách lớp giúp người đọc tìm đúng nơi cần sửa. Nếu quy tắc giảm giá nằm lẫn trong phần đọc request, việc đổi quy tắc có thể làm ảnh hưởng cách trả HTTP. Nếu lệnh truy vấn database nằm rải rác khắp controller, việc thay đổi cách lưu trữ sẽ khó kiểm soát hơn.

Phân lớp cũng giúp kiểm tra từng trách nhiệm. Có thể xem controller có chuyển đúng dữ liệu hay không, service có từ chối đơn không hợp lệ hay không, và repository có lưu đúng thông tin hay không. Đây là cách tổ chức, không phải yêu cầu mọi ứng dụng phải có đúng năm lớp hoặc đặt tên y hệt.

### 6.2. Phân biệt kiểm tra đầu vào và quy tắc nghiệp vụ
Controller có thể xác nhận request có đủ trường cần thiết, chẳng hạn quantity có được gửi lên không. Service kiểm tra ý nghĩa nghiệp vụ: số lượng phải lớn hơn không, sản phẩm còn bán và kho còn đủ hàng. Hai lớp có thể cùng tham gia xác thực, nhưng mục đích khác nhau: định dạng/độ đầy đủ của request so với điều kiện hoạt động của hệ thống.

Service cần lấy dữ liệu cần thiết để ra quyết định. Nó có thể yêu cầu repository tìm người dùng, sản phẩm và tồn kho; sau đó chỉ yêu cầu lưu đơn khi các điều kiện đạt. Repository tập trung thao tác dữ liệu, thay vì tự quyết định một mã khuyến mãi có hợp lệ theo chính sách bán hàng hay không.

### 6.3. Điều gì xảy ra khi tạo đơn thất bại?
Nếu người dùng không tồn tại, sản phẩm không tồn tại hoặc hết hàng, service không nên tạo đơn thành công. Controller chuyển kết quả nghiệp vụ thành response phù hợp để client xử lý. Nếu lưu database gặp lỗi, backend cũng cần báo thất bại thay vì trả một mã đơn không tồn tại.

> [!TIP] Mẹo
> Hãy hỏi “quy tắc này quyết định hệ thống được phép làm gì?” Nếu có, thường đó là logic nghiệp vụ trong service. Hãy hỏi “thao tác nào đọc hoặc ghi dữ liệu?” để nhận ra trách nhiệm repository.

> [!WARNING] Cảnh báo
> Không tin dữ liệu chỉ vì nó đến từ giao diện. Người dùng có thể gửi request khác bằng công cụ riêng; backend phải tự xác minh số lượng, danh tính và quyền cần thiết trước khi ghi dữ liệu.

### 6.4. Tính tiền cần rõ ràng
Tổng tiền đơn giản có thể tính bằng đơn giá nhân số lượng, rồi áp dụng quy tắc giảm giá và phí vận chuyển. Ví dụ minh họa: nếu một sản phẩm có giá 200000 đồng và người mua chọn 2 sản phẩm, phép nhân tính tay cho phần hàng là 400000 đồng. Nếu có giảm giá hoặc phí giao hàng, service phải tính theo quy tắc tương ứng trước khi lưu hoặc trả tổng tiền. Không nên lấy tổng tiền do client tự gửi làm kết quả đáng tin cậy.

> [!NOTE] Ghi chú
> Nhiều hệ thống cần xử lý đồng thời nhiều đơn. Việc kiểm tra tồn kho rồi giảm tồn cần được thiết kế để tránh hai yêu cầu cùng nhìn thấy một số lượng cũ và bán vượt kho. Chi tiết về transaction và xử lý đồng thời sẽ học ở phần cơ sở dữ liệu phù hợp.

## 7. Ví dụ minh họa
Giả sử một khách đặt hai sản phẩm mã 100 với người dùng mã 1 qua request:

```json
{
  "userId": 1,
  "productId": 100,
  "quantity": 2
}
```

Lần theo từng bước:

1. **Frontend** gửi request tạo đơn tới phương thức POST và đường dẫn /orders. POST thường biểu thị thao tác gửi dữ liệu để tạo tài nguyên.
2. **Router** khớp /orders và chuyển request đến OrderController. Router chọn nơi tiếp nhận chứ không tính tiền.
3. **Controller** đọc userId, productId và quantity. Nó kiểm tra các trường cần thiết có hiện diện, rồi gọi OrderService.
4. **OrderService** kiểm tra người dùng có tồn tại, sản phẩm có tồn tại và sản phẩm còn đủ hàng. Nếu quantity bằng hoặc nhỏ hơn không thì từ chối. Service tính tổng tiền theo giá và quy tắc giảm giá, vận chuyển đang áp dụng.
5. **Repository** lấy thông tin người dùng và sản phẩm, rồi lưu đơn hàng mới sau khi service xác nhận điều kiện. Database lưu dữ liệu đơn hàng.
6. Backend trả response. Ví dụ minh họa response thành công là:

```json
{
  "message": "Tạo đơn hàng thành công",
  "orderId": 501,
  "totalPrice": 400000
}
```

Trong ví dụ, giá trị totalPrice là 400000 đồng vì minh họa hai sản phẩm giá 200000 đồng một sản phẩm, không bao gồm điều chỉnh khác. Mã đơn 501 chỉ là dữ liệu minh họa. Khi triển khai thực tế, cách phản hồi lỗi và định dạng tiền cần được thống nhất trong API.

## 8. Thực hành
Hãy mô tả luồng tạo đơn hàng cho request có userId = 1, productId = 100 và quantity = 2. Giả định người dùng, sản phẩm đều tồn tại, còn đủ hàng, mỗi sản phẩm giá 200000 đồng và không áp dụng giảm giá hay vận chuyển.

- [ ] Ghi rõ request đi qua router, controller, service, repository và database ra sao.
- [ ] Nêu ít nhất ba điều kiện nghiệp vụ mà service cần kiểm tra.
- [ ] Tính tổng tiền bằng phép tính tay và nêu response có thể trả về.
- [ ] Nêu điều backend nên làm nếu quantity là số âm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Router chuyển request tới OrderController. Controller đọc ba trường và gọi OrderService. Service xác nhận người dùng, sản phẩm tồn tại, số lượng lớn hơn không và kho đủ hàng; sau đó tính $200000 \times 2 = 400000$ đồng. Repository lấy dữ liệu cần thiết và lưu đơn hàng; database giữ bản ghi đơn. Backend trả response có thông báo thành công, mã đơn được tạo và totalPrice là 400000. Nếu quantity âm, service từ chối tạo đơn và controller trả response lỗi phù hợp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm router với controller** — router chọn controller theo đường dẫn; controller đọc request và điều phối xử lý.
- **Nhầm controller với service** — controller điều phối đầu vào và response; service quyết định quy tắc nghiệp vụ.
- **Nhầm service với repository** — service quyết định nghiệp vụ; repository thực hiện thao tác đọc hoặc ghi dữ liệu.
- **Nhầm database với toàn bộ backend** — database lưu trữ dữ liệu; backend còn nhận request, áp dụng quy tắc và trả response.

## 10. Giải thích bằng lời của bạn
1. Hãy diễn đạt chu trình request, xử lý và response bằng một ví dụ khác.
2. Hãy mô tả ranh giới trách nhiệm giữa controller và service.
3. Hãy nêu các kiểm tra cần có trước khi lưu đơn hàng.
4. Hãy giải thích lý do repository và database không thay thế logic nghiệp vụ.

## 11. Câu hỏi ôn tập

### Câu 1

Trong một API, router thường chịu trách nhiệm nào?

A. Khớp đường dẫn request và chuyển tới controller phù hợp  
B. Tính tổng đơn sau khi áp dụng giảm giá và phí vận chuyển  
C. Lưu dữ liệu đơn hàng vào vùng lưu trữ  
D. Chọn nội dung thông báo thành công để hiển thị trên giao diện  

**Đáp án:** A. **Giải thích:** Router định tuyến request tới nơi xử lý phù hợp. Tính toán thuộc service, thao tác lưu thuộc repository kết hợp database, còn giao diện do client hiển thị.

### Câu 2

Thành phần nào thường chứa quy tắc “không cho mua khi hết hàng”?

A. Database, vì mọi chính sách bán hàng đều là cấu trúc bảng  
B. Service, vì đây là điều kiện nghiệp vụ quyết định có tạo đơn hay không  
C. Router, vì đường dẫn đơn hàng cần kiểm tra kho  
D. Frontend, vì người mua nhìn thấy số lượng tồn kho  

**Đáp án:** B. **Giải thích:** Service áp dụng điều kiện nghiệp vụ. Giao diện có thể hỗ trợ người dùng nhưng backend vẫn cần kiểm tra; router định tuyến và database lưu dữ liệu.

### Câu 3

Repository thường đảm nhiệm việc nào?

A. Chọn đường dẫn URL cho request tạo đơn hàng  
B. Quyết định vùng nào được miễn phí vận chuyển  
C. Lấy sản phẩm hoặc lưu đơn hàng thông qua database  
D. Hiển thị giỏ hàng trên trang web  

**Đáp án:** C. **Giải thích:** Repository tập trung thao tác đọc và ghi dữ liệu. Các lựa chọn khác thuộc định tuyến, quy tắc nghiệp vụ hoặc giao diện.

### Câu 4

Giả sử một ứng dụng bán hàng nhận request có quantity bằng 2, đơn giá 200000 đồng mỗi sản phẩm và không có khoản điều chỉnh. Tổng tiền phần hàng là bao nhiêu?

A. 200000 đồng  
B. 200002 đồng  
C. 100000 đồng  
D. 400000 đồng  

**Đáp án:** D. **Giải thích:** Tính tay $200000 \times 2 = 400000$ đồng. Đây là tổng phần hàng trước mọi giảm giá hoặc phí khác.

### Câu 5

Đúng hay sai: Khi client yêu cầu danh sách bài viết và backend truy vấn database thành công, định dạng JSON có thể được dùng để trả dữ liệu bài viết cho client.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Backend có thể trả danh sách bài viết dưới dạng JSON. JSON là một định dạng trao đổi dữ liệu phổ biến.

### Câu 6

Trong luồng tạo đơn hàng, các trách nhiệm nào thường thuộc service? (chọn nhiều)

A. Kiểm tra sản phẩm còn hàng trước khi tạo đơn  
B. Chọn controller dựa trên đường dẫn /orders  
C. Tính tổng tiền của đơn theo quy tắc áp dụng  
D. Ghi trực tiếp thông báo giao diện vào màn hình của khách  

**Đáp án:** A, C. **Giải thích:** Kiểm tra tồn kho và tính tổng tiền là quy tắc nghiệp vụ. Router chọn controller, còn việc hiển thị thuộc client.

### Câu 7

Vì sao backend cần kiểm tra quantity và tồn kho, dù frontend đã giới hạn số lượng trong giao diện?

**Đáp án:** Frontend không phải ranh giới tin cậy vì client có thể gửi request khác trực tiếp. Backend phải tự kiểm tra dữ liệu và quy tắc nghiệp vụ trước khi lưu đơn, để tránh đơn không hợp lệ hoặc mua vượt số hàng còn lại.

## 12. Tóm tắt kiến thức
- Backend nhận request, xử lý và trả response; dữ liệu có thể được trao đổi dưới dạng JSON.
- Backend thực thi logic nghiệp vụ như từ chối số lượng âm, kiểm tra tồn kho, áp dụng mã giảm giá và tính phí vận chuyển.
- Router định tuyến; controller đọc đầu vào và điều phối; service áp dụng quy tắc; repository thao tác dữ liệu; database lưu dữ liệu.
- Luồng tạo đơn đi từ frontend qua các lớp xử lý tới database, sau đó kết quả trở thành response gửi về client.
- Kiểm tra dữ liệu ở backend là cần thiết vì không thể mặc định request từ giao diện luôn hợp lệ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: HTTP request-response; JSON; phân lớp ứng dụng; business logic; repository pattern.

## 14. Bài học tiếp theo
Học tiếp [Công việc backend, nguyên tắc thiết kế và công nghệ phổ biến](./05-cong-viec-backend-nguyen-tac-thiet-ke-va-cong-nghe.md) để nối cách tổ chức luồng xử lý với công việc thực tế và các nguyên tắc thiết kế backend.
