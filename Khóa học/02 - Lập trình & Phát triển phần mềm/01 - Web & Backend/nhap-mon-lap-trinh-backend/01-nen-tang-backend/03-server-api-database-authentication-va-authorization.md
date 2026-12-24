---
id: "backend--03"
title: "Server, API, database, authentication và authorization"
description: "Giải thích cách server, API và database phối hợp, đồng thời phân biệt xác thực danh tính với phân quyền hành động."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "api", "database", "bao-mat"]
objectives:
  - "Giải thích vai trò của server, API và database trong một ứng dụng web."
  - "Phân biệt database quan hệ và database phi quan hệ qua cách tổ chức dữ liệu."
  - "Phân biệt authentication với authorization trong một tình huống cụ thể."
  - "Vận dụng các khái niệm để mô tả luồng xử lý một request có kiểm tra quyền."
prerequisites:
  - "Vai trò backend và quy trình xử lý request đăng nhập"
assessment: true
---

# Server, API, database, authentication và authorization
> [!SUMMARY] Tóm tắt nhanh
> Bài học giải thích những bộ phận backend thường gặp và cách chúng phối hợp khi ứng dụng nhận yêu cầu. Hiểu đúng xác thực và phân quyền giúp thiết kế luồng truy cập dữ liệu an toàn, dễ mở rộng.

## 1. Tổng quan
Backend không chỉ là một đoạn mã chạy phía sau giao diện. Một ứng dụng thường có server nhận yêu cầu, API quy định cách các thành phần giao tiếp, database lưu dữ liệu, cùng cơ chế xác thực và phân quyền để bảo vệ chức năng. Các thành phần này liên kết với luồng request-response đã làm quen trong [Vai trò backend và quy trình xử lý request đăng nhập](./02-vai-tro-backend-va-quy-trinh-xu-ly-request-dang-nhap.md). Trong bài này, ta tập trung đặt tên và phân biệt vai trò của từng thành phần trước khi sang bài tiếp theo về phân lớp và luồng tạo đơn hàng.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của server, API và database trong một ứng dụng web.
- [ ] Phân biệt database quan hệ và database phi quan hệ qua cách tổ chức dữ liệu.
- [ ] Phân biệt authentication với authorization trong một tình huống cụ thể.
- [ ] Vận dụng các khái niệm để mô tả luồng xử lý một request có kiểm tra quyền.

## 3. Kiến thức cần chuẩn bị
Nên đọc [Vai trò backend và quy trình xử lý request đăng nhập](./02-vai-tro-backend-va-quy-trinh-xu-ly-request-dang-nhap) trước để nhớ rằng **request** (yêu cầu) đi từ client đến backend và **response** (phản hồi) quay về client. Client có thể là trình duyệt hoặc ứng dụng khác. Backend tiếp nhận yêu cầu, xử lý và có thể làm việc với dữ liệu lưu lâu dài.

## 4. Thử đoán trước
1. Khi trình duyệt gửi yêu cầu lấy sản phẩm, bộ phận nào tiếp nhận và bộ phận nào lưu dữ liệu sản phẩm?
2. Đăng nhập thành công có tự động cho phép người dùng xóa tài khoản khác không?
3. Nếu website và ứng dụng điện thoại cùng dùng một backend, phần nào có thể giúp chúng trao đổi theo cùng một quy ước?

## 5. Kiến thức cốt lõi

### 5.1. Server tiếp nhận và xử lý yêu cầu
**Server** (máy chủ) có thể chỉ chương trình đang chạy để nhận yêu cầu và trả phản hồi, hoặc máy tính/môi trường nơi chương trình đó chạy. Vì vậy, khi nói “backend chạy trên server”, ta thường nói đến môi trường chạy chương trình backend. Server lắng nghe yêu cầu từ client, chọn phần xử lý phù hợp, có thể kết nối database, rồi gửi về HTML, JSON hoặc dữ liệu khác.

**API** (giao diện lập trình ứng dụng) quy định cách frontend và backend trao đổi. Một API cho biết gửi request đến đâu, dùng phương thức nào, cần gửi dữ liệu gì và có thể nhận dữ liệu gì. API là hợp đồng giao tiếp; nó không đồng nghĩa với toàn bộ server.

Các phương thức HTTP phổ biến thể hiện ý định của request: `GET` để lấy dữ liệu, `POST` để tạo dữ liệu, `PUT` hoặc `PATCH` để cập nhật, và `DELETE` để yêu cầu xóa. Chẳng hạn, `GET /products` lấy danh sách sản phẩm; `POST /products` gửi dữ liệu sản phẩm mới; `DELETE /products/10` yêu cầu xóa sản phẩm có mã 10. API thực tế cần quy định rõ dữ liệu đầu vào và kết quả, ngoài đường dẫn và phương thức.

### 5.2. Database lưu dữ liệu ứng dụng
**Database** (cơ sở dữ liệu) lưu dữ liệu như tài khoản, bài viết, sản phẩm, đơn hàng và bình luận. Nó giúp dữ liệu tồn tại qua nhiều lần sử dụng ứng dụng, đồng thời cho phép truy xuất, cập nhật và xóa khi cần. Tốc độ truy xuất phụ thuộc cách thiết kế, truy vấn, cấu hình và quy mô dữ liệu; không phải database nào cũng tự động làm mọi truy vấn nhanh.

Một bảng người dùng đơn giản có thể có các cột `id`, `name`, `email`; mỗi hàng là một bản ghi người dùng. Ví dụ: `(1, An, an@gmail.com)` và `(2, Bình, binh@gmail.com)`. Trong ứng dụng thật, email thường cần quy tắc duy nhất và thông tin nhạy cảm không nên lưu tùy tiện dạng văn bản rõ.

| Nhóm | Ví dụ | Cách tổ chức thường gặp | Khi nào có thể phù hợp |
|---|---|---|---|
| Database quan hệ | MySQL, PostgreSQL, SQL Server | Bảng, hàng, cột; thường truy vấn bằng SQL; cấu trúc rõ ràng | Dữ liệu có quan hệ và cần mô hình nhất quán |
| Database phi quan hệ | MongoDB, Redis, Cassandra | Mô hình dữ liệu khác nhau; có thể linh hoạt hơn về cấu trúc | Một số hệ thống có dạng dữ liệu hoặc yêu cầu truy cập đặc thù |

“Phi quan hệ” không có nghĩa là hoàn toàn không có cấu trúc, và không có một loại nào tốt nhất cho mọi ứng dụng. Redis cũng có thể được dùng như bộ nhớ đệm hoặc lưu trữ cấu trúc dữ liệu, tùy cấu hình và mục đích; không nên kết luận rằng mọi dữ liệu ứng dụng đều phải đặt trong một loại database duy nhất.

### 5.3. Authentication xác minh danh tính
**Authentication** (xác thực) trả lời “Bạn là ai?”. Hệ thống kiểm tra người dùng có đúng là người mà họ khai báo hay không. Ví dụ là đăng nhập bằng email và mật khẩu, đăng nhập qua Google, hoặc xác minh bằng mã OTP. Nếu thông tin đăng nhập hợp lệ theo quy trình, hệ thống xác thực thành công và có thể thiết lập phiên hoặc cấp thông tin giúp nhận diện người dùng ở request sau.

### 5.4. Authorization xác định quyền được phép
**Authorization** (phân quyền) trả lời “Bạn được phép làm gì?”. Sau khi biết danh tính hoặc ngữ cảnh của request, ứng dụng kiểm tra quyền truy cập tài nguyên hay chức năng cụ thể. User thường có thể xem thông tin cá nhân của mình; admin có thể được phép xóa người dùng, sửa sản phẩm hoặc xem báo cáo hệ thống. Quyền cần được kiểm tra ở backend, không nên chỉ ẩn nút trên giao diện rồi tin rằng hành động đã được bảo vệ.

### 5.5. Các thành phần phối hợp
Sơ đồ dưới đây minh họa một luồng tổng quát. Tùy ứng dụng, server có thể trả HTML cho trình duyệt hoặc JSON cho frontend; không phải request nào cũng cần truy vấn database.

```mermaid
flowchart LR
    A["Client gửi request"] --> B["Server tiếp nhận"]
    B --> C["API và xử lý yêu cầu"]
    C --> D["Xác thực danh tính"]
    D --> E["Kiểm tra quyền"]
    E --> F["Database đọc hoặc ghi"]
    F --> G["Server trả response"]
```

## 6. Giải thích chi tiết
API giúp frontend và backend tách biệt ở mức giao tiếp. Frontend có thể thay đổi cách hiển thị mà vẫn gọi API theo quy ước, còn backend có thể phục vụ website, ứng dụng Android và ứng dụng iOS qua một backend API. Việc dùng chung API không đảm bảo mọi client có giao diện hay quyền giống nhau; mỗi client vẫn phải tuân thủ hợp đồng và backend vẫn kiểm tra quyền.

Khi server nhận request, nó thường cần xác định đường dẫn và phương thức để chọn xử lý tương ứng. Request `GET /products` có ý định đọc danh sách; `POST /products` có thể mang dữ liệu cần thiết để tạo sản phẩm. Server phải kiểm tra dữ liệu, xử lý quy tắc ứng dụng và chỉ khi cần mới đọc hoặc ghi database. Sau đó response cho biết kết quả để client hiển thị hoặc xử lý tiếp.

> [!TIP] Mẹo
> Hãy đọc một endpoint theo bốn câu hỏi: gửi đến đâu, dùng phương thức gì, gửi dữ liệu nào, và nhận kết quả gì. Cách này giúp nhận ra API thiếu quy ước nào.

Xác thực và phân quyền là hai bước liên quan nhưng không thay thế nhau. Người dùng có thể chứng minh được mình là ai nhưng vẫn không có quyền truy cập trang quản trị. Ngược lại, ứng dụng không nên cấp quyền chỉ vì request có vẻ đến từ giao diện admin; server phải kiểm tra danh tính và quyền dựa trên thông tin đáng tin cậy.

> [!WARNING] Kiểm tra quyền
> Mọi thao tác nhạy cảm như sửa sản phẩm, xem báo cáo hoặc xóa người dùng cần được backend kiểm tra quyền. Giao diện chỉ hỗ trợ trải nghiệm; nó không phải ranh giới bảo mật.

Database quan hệ thường hữu ích khi dữ liệu có cấu trúc rõ và quan hệ cần biểu diễn, còn database phi quan hệ có thể phù hợp với một số dạng dữ liệu hoặc cách truy cập khác. Lựa chọn dựa vào yêu cầu dữ liệu và hệ thống, không dựa vào giả định “linh hoạt hơn luôn tốt hơn”. Dù chọn loại nào, backend vẫn cần thiết kế cách đọc, ghi và bảo vệ dữ liệu.

## 7. Ví dụ minh họa
Giả sử một cửa hàng có website và ứng dụng điện thoại. Người dùng muốn xem sản phẩm, còn admin cần thêm sản phẩm mới.

1. Trình duyệt gửi `GET /products`. Server nhận request và chọn xử lý danh sách sản phẩm vì phương thức là `GET` và đường dẫn là `/products`.
2. Backend đọc các sản phẩm cần thiết từ database. Trong mô hình quan hệ, dữ liệu có thể nằm trong bảng sản phẩm với các cột như mã, tên và giá.
3. Server trả response, chẳng hạn dữ liệu JSON, để website hiển thị danh sách. Ứng dụng điện thoại có thể dùng cùng quy ước API để yêu cầu dữ liệu.
4. Khi admin gửi `POST /products` kèm thông tin sản phẩm, backend xác thực request thuộc về admin đã đăng nhập, rồi kiểm tra quyền tạo sản phẩm.
5. Nếu dữ liệu hợp lệ và quyền được phép, backend ghi sản phẩm vào database rồi trả kết quả. Nếu người dùng thường gửi cùng yêu cầu, xác thực có thể thành công nhưng authorization từ chối vì tài khoản không có quyền tạo sản phẩm.

Lý do phải kiểm tra cả hai là đăng nhập chỉ xác định ai đang yêu cầu; quyền mới quyết định người đó được làm hành động nào.

## 8. Thực hành
Một ứng dụng quản lý bài viết có người dùng thường và admin. Người dùng thường xem bài viết; admin có thể sửa bài. Hãy mô tả request lấy danh sách bài và request sửa một bài, nêu vai trò server, API, database, authentication và authorization.

- [ ] Ghi phương thức và đường dẫn hợp lý cho hai request.
- [ ] Nêu dữ liệu nào có thể được đọc hoặc ghi trong database.
- [ ] Chỉ rõ request nào cần kiểm tra danh tính và quyền sửa.
- [ ] Nêu kết quả có thể trả về nếu người dùng thường thử sửa bài.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách thiết kế là dùng `GET /posts` để lấy danh sách và `PATCH /posts/7` để cập nhật một phần bài viết có mã 7. Server nhận từng request và API quy định phương thức, đường dẫn cùng dữ liệu gửi kèm. Backend có thể đọc bảng bài viết để trả danh sách. Với request sửa, backend xác thực người gửi, kiểm tra họ có quyền admin, xác nhận dữ liệu hợp lệ rồi ghi thay đổi vào database. Nếu người dùng thường đã đăng nhập nhưng không có quyền sửa, backend từ chối thao tác; đăng nhập thành công không tự cấp quyền admin.

</details>

## 9. Những lỗi thường gặp
- **Nhầm server với API** — server chạy và xử lý request; API là quy ước giao tiếp mà client và backend tuân theo.
- **Nhầm database với nơi chỉ đọc dữ liệu** — database lưu dữ liệu lâu dài và có thể hỗ trợ truy xuất, cập nhật, xóa.
- **Nhầm authentication với authorization** — xác thực kiểm tra danh tính; phân quyền kiểm tra hành động được phép.
- **Nhầm database phi quan hệ với dữ liệu vô tổ chức** — mô hình có thể linh hoạt hơn, nhưng vẫn cần cấu trúc phù hợp và quy tắc thiết kế.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích server làm gì khi nhận request từ trình duyệt.
2. Hãy mô tả API như một quy ước giữa frontend và backend.
3. Hãy nêu điểm khác nhau giữa database quan hệ và phi quan hệ bằng ví dụ.
4. Hãy giải thích vì sao người đã đăng nhập vẫn có thể bị từ chối một hành động.

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò phù hợp nhất của server trong ứng dụng web là gì?

A. Nhận request, gọi xử lý phù hợp và trả response  
B. Chỉ vẽ giao diện và bắt sự kiện nhấn nút trên màn hình  
C. Chỉ lưu bản sao dữ liệu trong bộ nhớ của trình duyệt  
D. Chỉ phân giải tên miền thành địa chỉ mạng  

**Đáp án:** A. **Giải thích:** Server tiếp nhận và xử lý request, có thể kết nối database rồi trả response. Các lựa chọn còn lại mô tả vai trò frontend hoặc thành phần mạng khác.

### Câu 2
API giúp frontend và backend phối hợp như thế nào?

A. Buộc website và ứng dụng điện thoại dùng cùng một giao diện  
B. Quy định nơi gửi request, phương thức, dữ liệu và dạng kết quả dự kiến  
C. Thay thế database bằng các trang HTML lưu trong trình duyệt  
D. Tự xác nhận mọi request đều đến từ admin đã đăng nhập  

**Đáp án:** B. **Giải thích:** API mô tả hợp đồng giao tiếp. Nó không áp đặt giao diện, thay database hay tự đảm bảo quyền admin.

### Câu 3
Nhận định nào đúng về database quan hệ và database phi quan hệ?

A. Database phi quan hệ không có cấu trúc dữ liệu  
B. MySQL và PostgreSQL là ví dụ database phi quan hệ  
C. Database quan hệ thường tổ chức dữ liệu thành bảng, hàng và cột  
D. Database phi quan hệ luôn nhanh hơn database quan hệ  

**Đáp án:** C. **Giải thích:** Database quan hệ thường dùng bảng, hàng, cột và SQL. Phi quan hệ vẫn có mô hình dữ liệu; hiệu năng phụ thuộc yêu cầu và cách triển khai.

### Câu 4
Giả sử Mai đăng nhập thành công nhưng tài khoản của cô ấy là user thường. Cô ấy gọi chức năng xóa người dùng khác. (chọn nhiều) Những nhận định nào đúng?

A. Xác thực đã xác minh danh tính theo quy trình đăng nhập  
B. Đăng nhập thành công tự động biến Mai thành admin  
C. Backend cần kiểm tra quyền xóa người dùng  
D. Database phải bỏ qua kiểm tra quyền vì Mai đã đăng nhập  

**Đáp án:** A, C. **Giải thích:** Authentication xác minh danh tính, còn authorization quyết định quyền xóa. Việc đăng nhập không tự cấp vai trò admin và database không thay backend kiểm tra quyền.

### Câu 5
Đúng hay sai: Một request đăng nhập thành công đồng nghĩa người dùng được phép truy cập mọi chức năng quản trị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đăng nhập xác minh danh tính; quyền quản trị cần được kiểm tra riêng.

### Câu 6
Phương thức HTTP nào thường được dùng để yêu cầu xóa một sản phẩm có mã 10?

A. `GET /products/10`  
B. `POST /products/10`  
C. `PATCH /products/10`  
D. `DELETE /products/10`  

**Đáp án:** D. **Giải thích:** `DELETE` thể hiện ý định xóa tài nguyên. `GET` thường đọc, `POST` thường tạo, còn `PATCH` thường cập nhật một phần.

### Câu 7
Vì sao website và ứng dụng điện thoại có thể cùng dùng một backend API?

**Đáp án:** Vì API cung cấp quy ước giao tiếp mà nhiều loại client có thể tuân theo. Mỗi client gửi request theo quy ước đó và nhận dữ liệu từ cùng backend, trong khi backend vẫn kiểm tra quyền cho từng yêu cầu.

## 12. Tóm tắt kiến thức
- Server nhận request, chọn xử lý, có thể kết nối database và trả response.
- API quy định cách frontend, website, ứng dụng điện thoại hoặc client khác giao tiếp với backend.
- Database lưu dữ liệu ứng dụng; loại quan hệ thường dùng bảng và SQL, còn phi quan hệ phù hợp với một số mô hình khác.
- Authentication xác minh danh tính; authorization xác định người đó được phép làm gì.
- Backend cần kiểm tra quyền với thao tác nhạy cảm, kể cả khi người dùng đã đăng nhập.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: HTTP request methods; SQL; cơ sở dữ liệu quan hệ; cơ sở dữ liệu phi quan hệ; authentication và authorization.

## 14. Bài học tiếp theo
Học tiếp [Nguyên tắc hoạt động, phân lớp và luồng tạo đơn hàng](./04-nguyen-tac-hoat-dong-phan-lop-va-luong-tao-don-hang.md) để xem các thành phần vừa học được tổ chức thành những lớp xử lý ra sao trong một nghiệp vụ cụ thể.
