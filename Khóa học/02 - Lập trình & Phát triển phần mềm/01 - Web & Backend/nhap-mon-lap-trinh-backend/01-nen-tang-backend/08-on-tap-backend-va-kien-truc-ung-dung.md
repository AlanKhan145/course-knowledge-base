---
id: "backend--08"
title: "Ôn tập: Backend và kiến trúc ứng dụng"
description: "Hệ thống hóa vai trò, luồng xử lý, thành phần và nguyên tắc backend để phân tích một request thực tế."
order: 8
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "web", "kien-truc-ung-dung", "on-tap"]
objectives:
  - "Giải thích vai trò của backend và phân biệt backend với frontend."
  - "Mô tả luồng request-response qua API, các lớp ứng dụng và database."
  - "Phân biệt xác thực với phân quyền và nhận diện nguyên tắc bảo mật cơ bản."
  - "Vận dụng kiến thức để phân tích tình huống đăng nhập, tạo đơn hàng và blog."
prerequisites:
  - "Hệ điều hành, terminal và môi trường phát triển"
assessment: true
---

# Ôn tập: Backend và kiến trúc ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các khái niệm backend thành một mô hình có thể dùng để đọc luồng xử lý thật. Nắm được mô hình giúp bạn biết dữ liệu đi đâu, lớp nào chịu trách nhiệm và chỗ nào cần kiểm tra quyền hay đầu vào.

## 1. Tổng quan

Module này đưa bạn từ câu hỏi backend làm gì đến cách một ứng dụng tổ chức việc xử lý. Backend là phần phía sau nhận dữ liệu, áp dụng quy tắc nghiệp vụ, làm việc với dữ liệu và trả kết quả cho giao diện. Nó không chỉ là nơi lưu dữ liệu: backend còn kiểm tra, bảo vệ, quyết định và điều phối.

Bài ôn tập giúp nối các ý riêng lẻ thành một đường đi. Khi người dùng đăng nhập hoặc đặt hàng, bạn cần nhận ra frontend gửi yêu cầu, server tiếp nhận, API định nghĩa cách giao tiếp, các lớp ứng dụng xử lý trách nhiệm tương ứng, database cung cấp hoặc lưu dữ liệu, rồi response quay lại client.

## 2. Mục tiêu học tập

- [ ] Giải thích backend làm gì và so sánh với frontend.
- [ ] Mô tả các bước chính của một request đăng nhập hoặc tạo đơn hàng.
- [ ] Phân biệt authentication và authorization; phân biệt router, controller, service và repository.
- [ ] Nhận diện cách validation, bảo vệ dữ liệu và xử lý lỗi giúp backend an toàn, dễ bảo trì.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Backend Development là gì và đảm nhiệm việc gì](./01-backend-development-la-gi-va-dam-nhiem-viec-gi.md), [Vai trò backend và quy trình xử lý request đăng nhập](./02-vai-tro-backend-va-quy-trinh-xu-ly-request-dang-nhap.md), và [Nguyên tắc hoạt động, phân lớp và luồng tạo đơn hàng](./04-nguyen-tac-hoat-dong-phan-lop-va-luong-tao-don-hang.md). Phần nền tảng lập trình trong [Nền tảng lập trình bằng ngôn ngữ backend](./06-nen-tang-lap-trinh-bang-ngon-ngu-backend.md) cùng [Hệ điều hành, terminal và môi trường phát triển](./07-he-dieu-hanh-terminal-va-moi-truong-phat-trien.md) giúp bạn sẵn sàng thực hành ở các module sau.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Frontend và client"] --> B["API và request"]
B --> C["Server và router"]
C --> D["Controller"]
D --> E["Service và logic nghiệp vụ"]
E --> F["Repository"]
F --> G["Database"]
E --> H["Authentication và authorization"]
D --> I["Response"]
I --> A
```

Frontend là nơi người dùng tương tác; nó gửi request theo cách API quy định. Server tiếp nhận và router chuyển request đến phần xử lý phù hợp. Controller điều phối dữ liệu, service áp dụng quy tắc nghiệp vụ, còn repository làm việc với database. Authentication xác minh danh tính, authorization kiểm tra quyền; sau đó backend tạo response để client hiển thị.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Backend development** (phát triển backend) | Xây dựng phần phía sau để nhận dữ liệu, xử lý logic, lưu hoặc truy xuất dữ liệu, kiểm tra bảo mật và trả kết quả. | Xử lý đặt đơn và kiểm tra hàng còn hay không. |
| **Frontend** (giao diện phía người dùng) | Phần người dùng nhìn thấy và tương tác như biểu mẫu, nút bấm và danh sách. | Form đăng nhập gửi email và mật khẩu. |
| **Business logic** (logic nghiệp vụ) | Các quy tắc quyết định ứng dụng được phép hoặc cần làm gì. | Không cho mua số lượng âm hoặc mua khi hết hàng. |
| **Server** (máy chủ hoặc chương trình phục vụ) | Máy tính hoặc chương trình nhận request, gọi xử lý và trả response; nơi backend chạy. | Nhận yêu cầu lấy danh sách sản phẩm. |
| **Client** (bên gửi yêu cầu) | Ứng dụng hoặc thiết bị gửi request đến server và nhận kết quả. | Trình duyệt hoặc ứng dụng di động. |
| **API** (giao diện lập trình ứng dụng) | Quy ước giao tiếp cho biết gửi request tới đâu, dùng phương thức nào, gửi dữ liệu gì và nhận kết quả nào. | GET /products để lấy sản phẩm. |
| **Request** (yêu cầu) | Thông điệp client gửi đến server để yêu cầu thao tác hoặc dữ liệu. | POST /login cùng email và mật khẩu. |
| **Response** (phản hồi) | Kết quả server gửi lại client sau khi xử lý request. | JSON báo đăng nhập thành công hoặc thất bại. |
| **Database** (cơ sở dữ liệu) | Nơi lưu trữ lâu dài, truy xuất, cập nhật và xóa dữ liệu ứng dụng. | Bảng người dùng, bài viết, sản phẩm và đơn hàng. |
| **Relational database** (cơ sở dữ liệu quan hệ) | Database tổ chức dữ liệu có cấu trúc theo bảng, hàng, cột và thường truy vấn bằng SQL. | MySQL, PostgreSQL, SQL Server. |
| **Non-relational database** (cơ sở dữ liệu phi quan hệ) | Database dùng mô hình lưu trữ khác bảng quan hệ, linh hoạt cho một số dữ liệu thay đổi thường xuyên. | MongoDB, Redis, Cassandra. |
| **Authentication** (xác thực) | Kiểm tra người dùng có đúng là người họ khai báo; trả lời “Bạn là ai?”. | Đăng nhập bằng mật khẩu hoặc OTP. |
| **Authorization** (phân quyền) | Xác định người đã được nhận diện có được phép thực hiện hành động hay không. | Admin được quản lý sản phẩm, user thường không được. |
| **Router** (bộ định tuyến) | Nhận diện đường dẫn và chuyển request đến controller phù hợp. | /orders được chuyển đến OrderController. |
| **Controller** (bộ điều khiển) | Nhận request, đọc dữ liệu ban đầu, gọi service và tạo response. | Lấy productId, quantity rồi gọi OrderService. |
| **Service** (lớp dịch vụ) | Chứa hoặc điều phối logic nghiệp vụ của ứng dụng. | Kiểm tra tồn kho và tính tổng đơn hàng. |
| **Repository** (lớp truy cập dữ liệu) | Thực hiện thao tác truy vấn hoặc lưu dữ liệu với database. | Tìm user theo email, lưu đơn hàng. |
| **Validation** (kiểm tra dữ liệu đầu vào) | Kiểm tra dữ liệu client gửi có đủ, đúng định dạng và nằm trong giới hạn hợp lệ. | Xác nhận quantity là số dương. |
| **Hash** (giá trị băm) | Dạng biến đổi một chiều thường dùng để lưu mật khẩu an toàn hơn; khi đăng nhập, hệ thống kiểm tra bằng cơ chế hash. | So mật khẩu nhập vào với hash đã lưu bằng thuật toán phù hợp. |
| **Token** (mã thông báo) | Dữ liệu xác thực được backend cấp hoặc chấp nhận để nhận diện phiên/yêu cầu theo thiết kế hệ thống. | Backend trả token sau khi đăng nhập hợp lệ. |
| **Cache** (bộ nhớ đệm) | Nơi giữ tạm dữ liệu hay dùng để giảm việc truy vấn lại, khi phù hợp. | Cache kết quả đọc danh sách sản phẩm. |
| **Maintainability** (khả năng bảo trì) | Mức độ dễ đọc, sửa, kiểm thử và mở rộng code khi yêu cầu thay đổi. | Tách logic đơn hàng khỏi phần định tuyến. |
| **Scalability** (khả năng mở rộng) | Khả năng điều chỉnh hệ thống để đáp ứng thêm chức năng hoặc công việc khi cần. | Tổ chức API để web và ứng dụng di động cùng dùng. |

API có thể dùng GET để lấy dữ liệu, POST để tạo dữ liệu, PUT hoặc PATCH để cập nhật và DELETE để xóa. Ví dụ minh họa: GET /products lấy danh sách; POST /products tạo sản phẩm; DELETE /products/10 yêu cầu xóa sản phẩm có định danh 10. API tách giao diện khỏi backend và có thể phục vụ website, ứng dụng Android, iOS hoặc desktop.

Database quan hệ thường dùng bảng, hàng và cột; ví dụ bảng user có id, name, email với các hàng của An và Bình. Database phi quan hệ có mô hình linh hoạt hơn cho một số nhu cầu, nhưng lựa chọn cụ thể phụ thuộc cách dữ liệu được truy vấn và cập nhật.

## 6. Ví dụ minh họa

### Phân tích đăng nhập

Giả sử frontend gửi POST /login cùng email và mật khẩu. Đầu tiên backend kiểm tra email có đúng định dạng và mật khẩu có bị bỏ trống không. Nếu hợp lệ, backend tìm user theo email trong database rồi kiểm tra mật khẩu nhập vào với giá trị hash đã lưu. Khi thành công, backend có thể trả thông báo và token; khi thất bại, có thể trả thông báo chung như “Email hoặc mật khẩu không đúng”.

Không nên nhầm việc tìm user với authentication hoàn tất: tìm thấy email chưa chứng minh người gửi là chủ tài khoản. Cũng không nên nhầm authentication với authorization: đăng nhập hợp lệ chưa tự động cấp quyền admin. Lưu mật khẩu dạng văn bản thường sẽ làm lộ bí mật nếu database bị truy cập trái phép.

### Phân tích tạo đơn hàng

Giả sử client gửi POST /orders với userId, productId và quantity. Router chọn OrderController; controller đọc và kiểm tra dữ liệu có đủ, đúng dạng không. OrderService kiểm tra user và sản phẩm tồn tại, còn hàng, áp dụng quy tắc nghiệp vụ và tính tổng tiền. Repository lấy dữ liệu cần thiết và lưu đơn hàng; backend sau đó trả response có thông báo, orderId và totalPrice.

Cách loại nhầm lẫn: router không nên tính giá hay truy vấn database thay service/repository; repository không quyết định chính sách khuyến mãi; controller không nên chứa toàn bộ nghiệp vụ. Việc chia trách nhiệm giúp từng phần dễ đọc, sửa và kiểm thử hơn.

### Đọc lỗi từ góc nhìn client

Nếu dữ liệu gửi lên sai, backend có thể trả 400 Bad Request. Nếu chưa đăng nhập, 401 Unauthorized; nếu đã đăng nhập nhưng thiếu quyền, 403 Forbidden. Nếu tài nguyên không có, 404 Not Found; lỗi ngoài dự kiến phía server thường được biểu diễn bằng 500 Internal Server Error. Đây là các mã lỗi thông dụng; ứng dụng cần trả thông báo phù hợp mà không làm lộ thông tin nhạy cảm như câu lệnh SQL.

## 7. Những lỗi thường gặp

- **Frontend và backend:** frontend hiển thị form và trạng thái tương tác; backend quyết định quy tắc, quyền và dữ liệu. Giao diện có thể ẩn nút, nhưng backend vẫn phải kiểm tra quyền vì client không phải ranh giới bảo mật đáng tin cậy.
- **Authentication và authorization:** xác thực trả lời “Bạn là ai?”, phân quyền trả lời “Bạn được phép làm gì?”. User và admin đều có thể đăng nhập nhưng có quyền khác nhau.
- **Server và API:** server là nơi hoặc chương trình phục vụ request; API là quy ước để các thành phần giao tiếp. Một API không phải chính database hay một máy chủ.
- **Controller và service:** controller điều phối request/response; service chứa quy tắc nghiệp vụ. Dồn hết vào controller làm khó kiểm thử và sửa đổi.
- **Service và repository:** service quyết định nghiệp vụ; repository thao tác dữ liệu. Tách hai vai trò giúp đổi cách lưu dữ liệu mà ít ảnh hưởng quy tắc.
- **Database và backend:** database lưu dữ liệu; backend kiểm soát cách ứng dụng truy cập dữ liệu. Frontend thường nên gọi backend thay vì kết nối trực tiếp database.
- **PUT và PATCH:** cả hai cập nhật tài nguyên theo thiết kế API; không nên mặc định mọi API triển khai chúng theo cùng semantics. DELETE yêu cầu xóa, GET thường đọc, POST thường tạo hoặc khởi tạo xử lý.
- **401 và 403:** 401 thường chỉ chưa xác thực hợp lệ; 403 chỉ yêu cầu bị từ chối do không đủ quyền. Không nên dùng lẫn nhau.

## 8. Câu hỏi ôn tập

### Câu 1

Backend development chủ yếu chịu trách nhiệm gì trong ứng dụng web?

A. Vẽ bố cục và màu sắc giao diện trong trình duyệt  
B. Xử lý logic, dữ liệu, bảo mật và phản hồi cho client  
C. Chỉ lưu ảnh tĩnh để frontend tự quyết định quy tắc  
D. Thay thế hệ điều hành trên máy người dùng  

**Đáp án:** B. **Giải thích:** Backend xử lý quy tắc nghiệp vụ, dữ liệu và bảo mật rồi trả kết quả. A là phần việc giao diện; C bỏ qua xử lý và kiểm soát; D không phải vai trò backend.

### Câu 2

Phương thức nào thường được dùng để lấy danh sách sản phẩm qua API?

A. DELETE /products  
B. POST /products  
C. PATCH /products  
D. GET /products  

**Đáp án:** D. **Giải thích:** GET thường dùng để đọc dữ liệu. DELETE yêu cầu xóa, POST thường tạo dữ liệu, còn PATCH thường cập nhật một phần.

### Câu 3

Authentication và authorization khác nhau thế nào?

A. Authentication xác minh danh tính; authorization kiểm tra quyền thực hiện hành động.  
B. Authentication lưu dữ liệu; authorization thiết kế giao diện.  
C. Authentication chọn database; authorization chạy server.  
D. Hai thuật ngữ cùng chỉ việc nhập mật khẩu.  

**Đáp án:** A. **Giải thích:** Đăng nhập xác minh bạn là ai; kiểm tra quyền admin xác định bạn được làm gì. Các lựa chọn khác gán sai trách nhiệm hoặc đánh đồng hai khái niệm.

### Câu 4

Trong kiến trúc phân lớp, thành phần nào thường chứa logic nghiệp vụ như kiểm tra tồn kho và tính tổng đơn?

A. Router  
B. Repository  
C. Service  
D. Database  

**Đáp án:** C. **Giải thích:** Service xử lý quy tắc nghiệp vụ. Router định tuyến, repository thao tác lưu trữ, database lưu dữ liệu.

### Câu 5

Chọn các nguyên tắc backend phù hợp (chọn nhiều).

A. Kiểm tra dữ liệu đầu vào vì client có thể gửi dữ liệu sai  
B. Cho frontend kết nối thẳng database để giảm lớp xử lý  
C. Lưu mật khẩu dạng văn bản thường để tiện so sánh  
D. Tách trách nhiệm và hạn chế trả dữ liệu nhạy cảm  

**Đáp án:** A, D. **Giải thích:** Validation và phân tách trách nhiệm cùng bảo vệ dữ liệu là thực hành phù hợp. Kết nối trực tiếp database làm giảm kiểm soát; lưu mật khẩu thô không an toàn.

### Câu 6

Đúng hay sai: User đăng nhập thành công thì luôn được phép truy cập mọi chức năng admin.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đăng nhập là authentication; quyền truy cập là authorization. User có thể được xác thực nhưng vẫn không có quyền admin.

### Câu 7

Giả sử người dùng gửi quantity bằng số âm khi tạo đơn. Backend nên làm gì trước khi lưu đơn?

A. Tin dữ liệu vì form đã gửi đi  
B. Bỏ qua quantity và tạo đơn bất kỳ  
C. Kiểm tra dữ liệu và từ chối nếu vi phạm quy tắc  
D. Trả token mới cho người dùng  

**Đáp án:** C. **Giải thích:** Backend phải validation dữ liệu từ client và áp dụng quy tắc không cho số lượng âm. Form không thay thế kiểm tra phía server; token không giải quyết lỗi dữ liệu.

### Câu 8

Lớp nào phù hợp nhất để thực hiện thao tác tìm user theo email trong database?

A. Repository  
B. Router  
C. Frontend  
D. Controller  

**Đáp án:** A. **Giải thích:** Repository làm việc với database. Router định tuyến, frontend là phía giao diện, controller điều phối request và gọi các lớp xử lý.

### Câu 9

Ghép mã lỗi với tình huống phù hợp: người dùng đã đăng nhập nhưng không có quyền sửa sản phẩm.

A. 400 Bad Request  
B. 401 Unauthorized  
C. 404 Not Found  
D. 403 Forbidden  

**Đáp án:** D. **Giải thích:** 403 biểu thị yêu cầu bị từ chối do thiếu quyền. 401 thường là chưa xác thực; 400 là dữ liệu/yêu cầu không hợp lệ; 404 là không tìm thấy tài nguyên.

### Câu 10

Đúng hay sai: Frontend thường nên gửi request đến backend thay vì truy cập trực tiếp database.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Backend tạo điểm kiểm soát cho validation, quyền và cách truy xuất dữ liệu. Truy cập thẳng database từ frontend làm khó bảo vệ và phân quyền.

### Câu 11

Giả sử một blog cho phép người đã đăng nhập tạo bài, nhưng chỉ tác giả hoặc admin được sửa bài. Nêu hai kiểm tra backend cần thực hiện khi sửa bài.

**Đáp án:** Backend xác thực người gửi đã đăng nhập, sau đó kiểm tra người đó là tác giả của bài viết hoặc có quyền admin trước khi cho sửa.

### Câu 12

Một ứng dụng đặt hàng có thể dùng những thành phần nào trong backend để xử lý request POST /orders? Nêu ngắn vai trò của ít nhất ba thành phần.

**Đáp án:** Router chuyển request đến OrderController; controller đọc đầu vào và gọi OrderService; service kiểm tra quy tắc như tồn kho và tính tiền; repository truy vấn hoặc lưu đơn trong database.

### Câu 13

Đúng hay sai: Có thể so sánh trực tiếp mật khẩu dạng văn bản người dùng nhập với mật khẩu dạng văn bản thường được lưu trong database để làm đăng nhập an toàn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mật khẩu không nên lưu dạng văn bản thường. Hệ thống lưu giá trị hash và dùng thuật toán phù hợp để kiểm tra mật khẩu khi đăng nhập.

### Câu 14

Nêu điểm khác nhau cơ bản giữa database quan hệ và phi quan hệ, kèm một ví dụ về mỗi loại.

**Đáp án:** Database quan hệ tổ chức dữ liệu thành bảng, hàng và cột, thường truy vấn bằng SQL, ví dụ PostgreSQL. Database phi quan hệ dùng mô hình lưu trữ khác và có thể linh hoạt hơn với một số dữ liệu thay đổi thường xuyên, ví dụ MongoDB.

## 9. Tóm tắt kiến thức

- Backend nhận request, xử lý logic nghiệp vụ, làm việc với dữ liệu và trả response; frontend là nơi người dùng tương tác.
- API định nghĩa cách client và backend giao tiếp; server nhận yêu cầu, database lưu và cung cấp dữ liệu.
- Authentication xác minh danh tính; authorization quyết định quyền hạn.
- Router định tuyến, controller điều phối, service xử lý nghiệp vụ, repository thao tác database.
- Backend cần kiểm tra đầu vào, bảo vệ dữ liệu nhạy cảm, xử lý lỗi rõ ràng và giữ code dễ bảo trì.
- Một luồng đặt hàng cần kiểm tra người dùng, sản phẩm, tồn kho và số lượng trước khi lưu đơn.

## 10. Bài học tiếp theo

Tiếp tục với [Internet là gì và các thành phần mạng cơ bản](../02-internet-va-web/01-internet-la-gi-va-cac-thanh-phan-mang-co-ban.md) để hiểu nền tảng mạng giúp client kết nối tới server.
