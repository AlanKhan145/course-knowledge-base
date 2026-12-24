---
id: "backend--14"
title: "Thiết kế API web cơ bản"
description: "Bạn sẽ thiết kế endpoint, chọn method HTTP phù hợp và định nghĩa phản hồi JSON nhất quán cho một API đơn giản."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "http", "api"]
objectives:
  - "Giải thích cách chọn tài nguyên và endpoint trong API web."
  - "So sánh và vận dụng GET, POST, PUT, PATCH, DELETE theo ngữ nghĩa."
  - "Thiết kế JSON, mã trạng thái, phân trang và thông báo lỗi nhất quán."
  - "Viết hợp đồng API cơ bản cho chức năng quản lý sản phẩm."
prerequisites:
  - "Stateless, HTTPS, phiên bản HTTP và dữ liệu truyền qua HTTP"
assessment: true
---

# Thiết kế API web cơ bản

> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ cách biến nhu cầu ứng dụng thành hợp đồng HTTP rõ ràng giữa client và server. API nhất quán giúp frontend, ứng dụng di động và backend phối hợp mà không phải đoán dữ liệu hoặc cách xử lý lỗi.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

HTTP cung cấp cách gửi request và nhận response, nhưng không tự quyết định endpoint nào đại diện cho sản phẩm hay thao tác cập nhật có nghĩa gì. Người thiết kế API cần chọn tên tài nguyên, method, định dạng dữ liệu và cách báo kết quả. Một API tốt tạo quy ước dễ đoán để nhiều client có thể dùng chung. Bài này nối kiến thức HTTP với việc thiết kế giao diện giao tiếp giữa client và backend.

## 2. Mục tiêu học tập

- [ ] Giải thích cách chọn tài nguyên và endpoint trong API web.
- [ ] So sánh và vận dụng GET, POST, PUT, PATCH, DELETE theo ngữ nghĩa.
- [ ] Thiết kế JSON, mã trạng thái, phân trang và thông báo lỗi nhất quán.
- [ ] Viết hợp đồng API cơ bản cho chức năng quản lý sản phẩm.

## 3. Kiến thức cần chuẩn bị

Đọc [Stateless, HTTPS, phiên bản HTTP và dữ liệu truyền qua HTTP](./05-stateless-https-phien-ban-http-va-du-lieu-truyen.md). Cần nhớ client gửi request gồm method, đường dẫn, headers và đôi khi có body; server trả status code cùng headers và body. HTTP là stateless, vì vậy thông tin cần cho từng thao tác phải được gửi phù hợp trong request.

## 4. Thử đoán trước

1. Nếu muốn lấy một sản phẩm cụ thể, thông tin nào nên xuất hiện trong endpoint?
2. Khi chỉ đổi tên sản phẩm, vì sao PATCH có thể phù hợp hơn PUT?
3. Client nên dựa vào đâu để phân biệt lỗi dữ liệu không hợp lệ với lỗi máy chủ?

## 5. Kiến thức cốt lõi

### 5.1. Tài nguyên và endpoint

**API (Application Programming Interface, giao diện lập trình ứng dụng)** là quy ước để một phần mềm yêu cầu chức năng hoặc dữ liệu từ phần mềm khác. Trong web, API thường được gọi qua HTTP. **Tài nguyên (resource)** là đối tượng nghiệp vụ mà API quản lý, chẳng hạn sản phẩm, người dùng hoặc đơn hàng.

**Endpoint** là điểm truy cập được xác định bởi đường dẫn và thường kết hợp với method. Đường dẫn nên gọi tên tài nguyên bằng danh từ, thường ở dạng số nhiều: `/products` cho tập sản phẩm và `/products/42` cho sản phẩm có định danh 42. Thao tác thường được biểu đạt bằng method thay vì nhét động từ vào đường dẫn, ví dụ dùng `DELETE /products/42` thay cho `/deleteProduct/42`.

### 5.2. Chọn method theo ý nghĩa

| Method | Ý nghĩa thường dùng | Ví dụ |
|---|---|---|
| GET | Đọc tài nguyên; không yêu cầu thay đổi dữ liệu | `GET /products/42` |
| POST | Tạo tài nguyên trong một tập hoặc thực hiện thao tác có dữ liệu gửi lên | `POST /products` |
| PUT | Thay thế toàn bộ biểu diễn của tài nguyên tại địa chỉ xác định | `PUT /products/42` |
| PATCH | Cập nhật một phần tài nguyên | `PATCH /products/42` |
| DELETE | Yêu cầu xóa tài nguyên | `DELETE /products/42` |

**Idempotent (lũy đẳng)** nghĩa là lặp lại cùng request có cùng hiệu quả dự kiến lên trạng thái máy chủ như gửi một lần. GET nên chỉ đọc; PUT đặt tài nguyên về biểu diễn đã gửi; DELETE yêu cầu tài nguyên không còn tồn tại. POST thường tạo thêm tài nguyên nên gửi lại có thể tạo thêm lần nữa. Khả năng lặp request an toàn cần được cân nhắc khi client thử lại sau lỗi mạng.

### 5.3. Hợp đồng JSON và status code

**JSON (JavaScript Object Notation, ký pháp đối tượng JavaScript)** là định dạng văn bản phổ biến để trao đổi dữ liệu có cấu trúc. Các trường nên có tên rõ nghĩa, kiểu ổn định và nhất quán. Nếu `price` là số thì API không nên khi trả lúc là số, lúc là chuỗi.

Status code cho client biết kết quả ở mức HTTP. Thường dùng 200 cho đọc hoặc cập nhật thành công có nội dung, 201 khi tạo thành công, 204 khi thành công nhưng không trả body, 400 cho request không hợp lệ, 401 khi chưa xác thực, 403 khi không được phép, 404 khi không tìm thấy và 500 cho lỗi không dự kiến phía server. Chọn mã nhất quán giúp client xử lý mà không phải phân tích câu chữ.

### 5.4. Phân trang và lỗi có cấu trúc

**Phân trang (pagination)** chia danh sách dài thành các phần nhỏ. API có thể nhận `limit` để giới hạn số mục và `offset` để bỏ qua một số mục đầu. Response nên nói rõ dữ liệu hiện tại và thông tin điều hướng hoặc tổng số nếu hệ thống có thể cung cấp. Tên tham số và cấu trúc phản hồi cần nhất quán giữa các endpoint.

Lỗi nên có cấu trúc ổn định, chẳng hạn mã lỗi máy đọc được, thông báo ngắn và chi tiết trường nào không hợp lệ. Không nên trả thông tin nhạy cảm như stack trace nội bộ. Client dùng mã lỗi để quyết định hành động; người dùng đọc thông báo phù hợp.

### 5.5. Luồng client và server

```mermaid
flowchart LR
    A["Client chọn tài nguyên"] --> B["Gửi method và endpoint"]
    B --> C["Server kiểm tra request"]
    C --> D["Xử lý tài nguyên"]
    D --> E["Trả status và JSON"]
    E --> F["Client cập nhật giao diện"]
```

HTTP là giao thức truyền thông điệp; API là hợp đồng cụ thể về endpoint, trường dữ liệu và kết quả. Hai API cùng dùng HTTP vẫn có thể khác nhau hoàn toàn về đường dẫn và JSON.

## 6. Giải thích chi tiết

Thiết kế bắt đầu từ danh từ nghiệp vụ. Hãy hỏi hệ thống quản lý loại đối tượng nào, mỗi đối tượng nhận diện ra sao, và client cần làm gì với chúng. Nếu đối tượng có quan hệ, đường dẫn lồng nhau có thể biểu đạt ngữ cảnh, như `/users/7/orders`. Tuy nhiên, lồng quá sâu làm endpoint khó đọc và dễ trói API vào cấu trúc lưu trữ nội bộ.

PUT thường biểu thị thay thế toàn bộ tài nguyên. Client thường gửi đầy đủ các trường có thể chỉnh sửa. PATCH biểu thị thay đổi một phần, ví dụ chỉ gửi tên mới. API cần ghi rõ trường nào được phép sửa và cách xử lý trường bị bỏ qua hoặc nhận giá trị null. Hai cách này không nên dùng lẫn lộn tùy tiện.

JSON không bắt buộc API phải dùng một kiểu bao ngoài duy nhất, nhưng thống nhất giúp client đơn giản hơn. Ví dụ, mọi danh sách có thể nằm trong trường `items`, kèm `limit` và `offset`; lỗi có thể luôn có `code` và `message`. Trường chi tiết có thể thay đổi theo tình huống, song cấu trúc khung nên dễ dự đoán.

> [!TIP] Thiết kế dễ đoán
> Chọn quy ước đặt tên cho đường dẫn, trường JSON, tham số phân trang và lỗi. Ghi quy ước đó vào hợp đồng trước khi nhiều client cùng phụ thuộc.

> [!WARNING] Kiểm tra quyền
> Biết định danh tài nguyên không đồng nghĩa được phép sửa hoặc xóa nó. Server vẫn phải xác thực người gọi và kiểm tra quyền trên từng thao tác; ẩn nút ở giao diện không thay thế kiểm tra phía server.

Mã trạng thái và body bổ sung cho nhau. 404 cho biết không tìm thấy tài nguyên; body có thể giải thích sản phẩm không tồn tại. Lỗi xác thực trường thường có thể dùng 400 với danh sách lỗi theo trường. Tránh để cùng một tình huống lúc trả 200 kèm thông báo lỗi, lúc trả 400, vì client sẽ khó phân loại.

Phân trang cũng có giới hạn. `offset` lớn có thể kém hiệu quả trên tập dữ liệu lớn, và dữ liệu thay đổi giữa hai lần truy vấn có thể làm mục bị lặp hoặc bị bỏ qua. Với API nhập môn, limit/offset dễ hiểu; hệ thống có yêu cầu cao hơn có thể dùng cursor, tức token đánh dấu vị trí tiếp tục. Chọn cách nào cần phù hợp dữ liệu và nhu cầu.

## 7. Ví dụ minh họa

Giả sử một cửa hàng cần cho client xem, tạo và chỉnh sửa sản phẩm. Ta thiết kế một phần hợp đồng như sau:

| Request | Mục đích | Kết quả dự kiến |
|---|---|---|
| `GET /products?limit=20&offset=0` | Lấy trang danh sách đầu | 200 và JSON danh sách |
| `GET /products/42` | Lấy sản phẩm 42 | 200 hoặc 404 |
| `POST /products` | Tạo sản phẩm | 201 và sản phẩm mới |
| `PATCH /products/42` | Sửa một số trường | 200 và biểu diễn mới |
| `DELETE /products/42` | Xóa sản phẩm | 204 hoặc 404 |

Làm từng bước:

1. Chọn tài nguyên là `products`, dùng danh từ số nhiều cho tập hợp.
2. Dùng đường dẫn có định danh cho một sản phẩm, tránh tạo endpoint riêng cho từng động từ.
3. Chọn method theo ý định: GET đọc, POST tạo, PATCH sửa một phần, DELETE xóa.
4. Định nghĩa dữ liệu đầu vào và đầu ra. Ví dụ POST nhận `name`, `price`; server tạo `id` và có thể trả:

```json
{
  "id": 42,
  "name": "Bàn phím",
  "price": 850000
}
```

5. Nếu thiếu tên hoặc giá không hợp lệ, trả 400 cùng lỗi có cấu trúc. Nếu định danh không tồn tại, trả 404. Như vậy client phân biệt được lỗi đầu vào và tài nguyên vắng mặt.

## 8. Thực hành

Thiết kế API cho danh sách người dùng. Viết endpoint để lấy danh sách theo trang, lấy một người dùng, tạo mới, đổi riêng email và xóa. Ghi status code thành công và một lỗi hợp lý cho mỗi thao tác.

- [ ] Dùng tên tài nguyên nhất quán.
- [ ] Chọn đúng method cho cả năm thao tác.
- [ ] Nêu tham số phân trang và cấu trúc JSON danh sách.
- [ ] Nêu cấu trúc lỗi dùng chung và status code.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án:

| Request | Kết quả |
|---|---|
| `GET /users?limit=20&offset=0` | 200; `{"items":[...],"limit":20,"offset":0}` |
| `GET /users/7` | 200 hoặc 404 |
| `POST /users` | 201; trả người dùng mới |
| `PATCH /users/7` | 200; nhận `{"email":"mai@example.test"}` |
| `DELETE /users/7` | 204 hoặc 404 |

Lỗi có thể dùng `{"code":"validation_error","message":"Dữ liệu không hợp lệ","fieldErrors":{"email":"Email không hợp lệ"}}` cùng status 400. Cấu trúc cụ thể có thể khác, miễn được áp dụng nhất quán và không lộ dữ liệu nội bộ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm endpoint với tên hàm backend** — endpoint là hợp đồng HTTP công khai; có thể thay đổi cách cài đặt nội bộ mà không đổi endpoint.
- **Nhầm PUT với PATCH** — PUT thay thế toàn bộ biểu diễn, PATCH cập nhật một phần theo quy ước API.
- **Nhầm status code với thông báo lỗi** — status code phân loại kết quả HTTP; body cung cấp chi tiết có cấu trúc.
- **Nhầm Wi-Fi với Internet** — Wi-Fi là kết nối không dây cục bộ; API web dùng HTTP qua mạng và có thể đi qua nhiều mạng trung gian.

## 10. Giải thích bằng lời của bạn

1. Tài nguyên là gì, và vì sao đường dẫn API thường dùng danh từ?
2. Mô tả khác nhau giữa PUT và PATCH bằng một ví dụ.
3. Vì sao API cần quy ước JSON và lỗi nhất quán?
4. Phân trang giúp ích gì và limit/offset có giới hạn nào?

## 11. Câu hỏi ôn tập

### Câu 1

Endpoint nào phù hợp nhất để đọc sản phẩm có định danh 42?

A. `GET /products/42`  
B. `POST /readProduct/42`  
C. `DELETE /products/42`  
D. `PATCH /products`  

**Đáp án:** A. **Giải thích:** GET dùng để đọc tài nguyên cụ thể; các lựa chọn còn lại không biểu đạt đúng thao tác đọc sản phẩm 42.

### Câu 2

Giả sử client chỉ muốn cập nhật tên sản phẩm hiện có. Method nào thường phù hợp nhất?

A. GET  
B. PATCH  
C. POST  
D. DELETE  

**Đáp án:** B. **Giải thích:** PATCH biểu đạt cập nhật một phần. GET đọc, POST thường tạo, DELETE yêu cầu xóa.

### Câu 3

Mã trạng thái nào thường phù hợp khi tạo tài nguyên thành công?

A. 404  
B. 500  
C. 201  
D. 401  

**Đáp án:** C. **Giải thích:** 201 biểu thị tài nguyên đã được tạo. 404 là không tìm thấy, 500 là lỗi server, còn 401 liên quan xác thực.

### Câu 4

API danh sách sản phẩm có thể dùng cách nào để trả kết quả phân trang? (chọn nhiều)

A. Nhận `limit` để giới hạn số mục trong trang.  
B. Trả toàn bộ dữ liệu không giới hạn để client tự chia trang.  
C. Nhận `offset` để bỏ qua một số mục đầu.  
D. Dùng cùng một tham số không giải thích cho mọi kiểu truy vấn.  

**Đáp án:** A, C. **Giải thích:** Limit giới hạn số mục và offset xác định vị trí bắt đầu. Trả toàn bộ không phân trang, còn tham số không rõ nghĩa làm hợp đồng khó dùng.

### Câu 5

Đúng hay sai: Một request GET nên chỉ đọc dữ liệu và không yêu cầu thay đổi trạng thái nghiệp vụ trên server.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** GET được dùng để truy xuất dữ liệu. Hành động làm thay đổi dữ liệu nên dùng method và hợp đồng phù hợp hơn.

### Câu 6

Đúng hay sai: Nếu hai endpoint cùng dùng HTTP thì JSON và cách báo lỗi của chúng bắt buộc phải giống nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** HTTP quy định cách trao đổi thông điệp ở mức giao thức; cấu trúc JSON và quy ước lỗi thuộc hợp đồng từng API. Nhất quán là lựa chọn thiết kế có lợi, không phải ràng buộc tự động của HTTP.

### Câu 7

Vì sao không nên trả lỗi nghiệp vụ bằng status 200 trong mọi trường hợp? **Đáp án:** Status code giúp client phân loại kết quả theo chuẩn HTTP mà không phải đoán từ câu chữ. Nếu mọi lỗi đều mang 200, client khó xử lý thống nhất và có thể hiểu nhầm request đã thành công.

### Câu 8

Một client gửi `DELETE /products/42` nhưng sản phẩm không tồn tại. Nêu một status code phù hợp và lý do. **Đáp án:** 404 Not Found phù hợp vì tài nguyên được yêu cầu xóa không tồn tại tại định danh đó. Body có thể cung cấp mã lỗi và thông báo ngắn theo cấu trúc chung.

## 12. Tóm tắt kiến thức

- API web là hợp đồng HTTP giữa client và server, gồm endpoint, method, dữ liệu và kết quả.
- Dùng danh từ cho tài nguyên; kết hợp method với đường dẫn để biểu đạt hành động.
- GET đọc, POST thường tạo, PUT thay thế toàn bộ, PATCH cập nhật một phần, DELETE yêu cầu xóa.
- JSON, status code và cấu trúc lỗi cần có quy ước nhất quán.
- Phân trang giới hạn dữ liệu trả về; limit/offset dễ dùng nhưng có giới hạn khi dữ liệu lớn hoặc thay đổi.

## 13. Tài liệu tham khảo

- Nhập môn lập trình Backend và nền tảng Web
- HTTP Semantics
- JSON Data Interchange Syntax
- REST API Design

## 14. Bài học tiếp theo

Học tiếp [Ôn tập: Internet, Web và HTTP](./07-on-tap-internet-web-va-http.md) để củng cố cách Internet, HTTP và API phối hợp trong quá trình client giao tiếp với server.
