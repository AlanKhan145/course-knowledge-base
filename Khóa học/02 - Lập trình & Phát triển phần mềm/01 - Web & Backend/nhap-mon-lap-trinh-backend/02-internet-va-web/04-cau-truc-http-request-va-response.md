---
id: "backend--12"
title: "Cấu trúc HTTP request và response"
description: "Nhận diện các phần của HTTP request và response, chọn đúng method, header, body và status code khi đọc hoặc thiết kế trao đổi dữ liệu web."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "http", "api"]
objectives:
  - "Giải thích vai trò của method, URL hoặc path, headers và body trong request."
  - "Phân biệt các method HTTP phổ biến và lựa chọn method phù hợp với thao tác."
  - "Liệt kê các phần của response và diễn giải những status code thông dụng."
  - "Phân tích một cặp request-response đơn giản để xác định dữ liệu và kết quả trao đổi."
prerequisites:
  - "HTTP là gì và mô hình request-response"
assessment: true
---

# Cấu trúc HTTP request và response
> [!SUMMARY] Tóm tắt nhanh
> Bài học chỉ ra request mang ý định và dữ liệu từ client đến server như thế nào, còn response báo kết quả và gửi nội dung trở lại ra sao. Đọc được từng phần giúp bạn hiểu API, tìm lỗi và trao đổi với backend chính xác hơn.

## 1. Tổng quan
Ở bài [HTTP là gì và mô hình request-response](./03-http-la-gi-va-mo-hinh-request-response.md), bạn đã biết client gửi yêu cầu và server phản hồi. Để hiểu một lần trao đổi cụ thể, ta cần nhìn vào các thành phần nằm bên trong hai thông điệp đó. Request thường mô tả tài nguyên, hành động, thông tin bổ sung và dữ liệu gửi đi; response mô tả kết quả, metadata và nội dung trả về. Đây là nền tảng để đọc request trong công cụ trình duyệt và thiết kế API ở các bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của method, URL hoặc path, headers và body trong request.
- [ ] Phân biệt các method HTTP phổ biến và lựa chọn method phù hợp với thao tác.
- [ ] Liệt kê các phần của response và diễn giải những status code thông dụng.
- [ ] Phân tích một cặp request-response đơn giản để xác định dữ liệu và kết quả trao đổi.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ **client** là bên gửi yêu cầu và **server** là bên nhận, xử lý rồi phản hồi. HTTP là giao thức quy định cách hai bên trao đổi thông điệp. Xem lại [HTTP là gì và mô hình request-response](./03-http-la-gi-va-mo-hinh-request-response.md) nếu cần củng cố mô hình này.

## 4. Thử đoán trước
1. Nếu muốn gửi dữ liệu tạo tài khoản, bạn nghĩ dữ liệu đó thường nằm ở phần nào của request?
2. Khi server không tìm thấy một sản phẩm, phần nào của response cho biết tình trạng đó?
3. Nếu client chỉ cần đọc danh sách sản phẩm, method nào có vẻ phù hợp?

## 5. Kiến thức cốt lõi

### 5.1. Request mô tả yêu cầu của client
**Request** (yêu cầu) là thông điệp client gửi đến server. Nó thường cho server biết client muốn truy cập tài nguyên nào, muốn thực hiện hành động gì, có gửi dữ liệu hay không và muốn nhận loại dữ liệu nào.

Một HTTP request thường có **method** (phương thức), **URL** hoặc **path** (đường dẫn), **headers** (phần đầu chứa thông tin bổ sung) và **body** (phần thân chứa dữ liệu, nếu có). Không phải request nào cũng cần body.

```mermaid
flowchart LR
A["Client tạo request"] --> B["Method và path chỉ hành động"]
B --> C["Headers bổ sung thông tin"]
C --> D["Body mang dữ liệu nếu cần"]
D --> E["Server gửi response"]
```

### 5.2. Method nói client muốn làm gì
**Method** cho biết ý định thao tác với tài nguyên. Các method thường gặp gồm:

| Method | Ý nghĩa thường dùng | Ví dụ ý định |
|---|---|---|
| GET | Lấy dữ liệu | Đọc danh sách sản phẩm |
| POST | Gửi dữ liệu để tạo hoặc xử lý | Tạo sản phẩm mới |
| PUT | Cập nhật toàn bộ biểu diễn tài nguyên | Thay toàn bộ thông tin sản phẩm |
| PATCH | Cập nhật một phần | Chỉ đổi tên sản phẩm |
| DELETE | Xóa tài nguyên | Xóa một sản phẩm |

Đây là quy ước phổ biến trong API; hành vi cụ thể phụ thuộc thiết kế dịch vụ. Method không phải tên dữ liệu và cũng không tự chứa dữ liệu gửi đi.

### 5.3. Path xác định tài nguyên
**Path** là phần đường dẫn trong địa chỉ request, cho biết tài nguyên hoặc vùng chức năng mà client muốn truy cập. Ví dụ: `/` thường đại diện trang gốc, `/products` có thể là tập sản phẩm, `/users/10` là người dùng có mã 10, còn `/orders/501` là đơn hàng có mã 501.

URL đầy đủ có thể chứa scheme, tên máy chủ, path và các phần khác. Trong dòng request HTTP/1.1 ví dụ dưới đây, path là `/products`; `Host` chỉ máy chủ đích.

### 5.4. Headers bổ sung ngữ cảnh
**Header** là một trường thông tin bổ sung đi cùng request hoặc response. Header thường có dạng tên trường và giá trị, chẳng hạn `Accept: application/json`. Request có thể dùng `Host` để nêu máy chủ, `Content-Type` để mô tả định dạng body gửi đi, `Authorization` để gửi thông tin xác thực, `User-Agent` để mô tả phần mềm client và `Accept` để nêu loại nội dung client có thể nhận.

Ví dụ `Authorization: Bearer abc123` biểu thị client gửi thông tin xác thực dạng bearer; chuỗi token ở ví dụ chỉ minh họa hình thức, không phải thông tin thật. `Accept: application/json` cho biết client muốn nhận JSON.

### 5.5. Body mang dữ liệu chính
**Body** (phần thân) là nội dung dữ liệu chính gắn với thông điệp. Với request, body thường được dùng khi POST, PUT hoặc PATCH, chẳng hạn gửi thông tin đăng nhập hay dữ liệu sản phẩm. Body có thể không xuất hiện, ví dụ nhiều request GET chỉ yêu cầu đọc dữ liệu. `Content-Type` thường cho biết định dạng body, ví dụ JSON.

### 5.6. Response báo kết quả xử lý
**Response** (phản hồi) là thông điệp server gửi lại sau khi xử lý request. Nó cho biết yêu cầu thành công hay thất bại, có dữ liệu gì, dữ liệu thuộc loại nào và có thông tin lỗi hay không. Response HTTP thường có status line (dòng trạng thái), headers và body. Status line gồm phiên bản HTTP, **status code** (mã trạng thái) và cụm mô tả trạng thái.

| Status code | Ý nghĩa khái quát | Tình huống thường gặp |
|---|---|---|
| 200 OK | Thành công | Đọc dữ liệu thành công |
| 201 Created | Tạo mới thành công | Tạo sản phẩm thành công |
| 400 Bad Request | Request không hợp lệ | Thiếu hoặc sai dữ liệu đầu vào |
| 401 Unauthorized | Chưa xác thực hợp lệ | Thiếu thông tin xác thực |
| 403 Forbidden | Bị cấm truy cập | Đã nhận diện nhưng không có quyền |
| 404 Not Found | Không tìm thấy | Mã tài nguyên không tồn tại |
| 500 Internal Server Error | Lỗi phía server | Xử lý nội bộ gặp sự cố |

### 5.7. Response headers và body
Response header mô tả thông tin bổ sung về phản hồi. `Content-Type` cho biết kiểu nội dung trả về, `Set-Cookie` yêu cầu client lưu cookie, `Cache-Control` nêu chỉ dẫn bộ nhớ đệm và `Content-Length` mô tả độ dài nội dung theo cách giao thức quy định khi trường này được gửi.

Response body là nội dung chính server trả về. Nó có thể là HTML, JSON, ảnh, tệp, video hoặc văn bản thường. Một response không nhất thiết luôn có body; điều đó phụ thuộc loại phản hồi và ngữ cảnh.

## 6. Giải thích chi tiết
Các thành phần phối hợp để làm thông điệp có nghĩa. Method và path cùng nhau cho biết ý định thao tác với vùng tài nguyên nào: `GET /products` thường là đọc danh sách, còn `POST /products` thường gửi dữ liệu để tạo sản phẩm. Headers làm rõ cách diễn giải dữ liệu và thông tin liên quan; body chứa nội dung cần gửi hoặc nhận. Server dựa trên request để xử lý rồi dùng status code cùng body (nếu có) để phản hồi.

> [!TIP] Đọc theo thứ tự
> Khi xem request, hãy tìm method và path trước để hiểu hành động và đích. Sau đó kiểm tra headers để biết định dạng, thông tin xác thực và cuối cùng xem body nếu có dữ liệu gửi đi.

Status code là tín hiệu tổng quát, không thay thế nội dung giải thích. `401` thường liên quan việc chưa xác thực, còn `403` nói rằng truy cập bị từ chối; cách một dịch vụ diễn giải chi tiết có thể phụ thuộc thiết kế. `404` nói tài nguyên không được tìm thấy. `500` báo lỗi phía server, vì vậy client thường không thể sửa bằng cách chỉ đổi giao diện.

> [!WARNING] Không nhầm mã
> `200` biểu thị xử lý thành công nói chung; `201` thường được dùng khi tạo tài nguyên thành công. `400` chỉ ra request không hợp lệ, còn `500` chỉ ra lỗi xử lý phía server.

Header `Content-Type` trong request mô tả định dạng body đang gửi; trong response, nó mô tả định dạng body được trả về. `Accept` trong request diễn đạt loại nội dung client muốn nhận. Chúng có liên quan nhưng không đồng nghĩa.

> [!NOTE] Body không bắt buộc
> Method thường gợi ý hành động, nhưng không phải quy tắc cứng rằng mọi request của một method đều có body. Hãy xem thiết kế API và thông điệp thực tế.

HTTP/1.1 thường được trình bày bằng các dòng văn bản như ví dụ trong bài. Những ví dụ này giúp học cấu trúc; các phiên bản HTTP khác có thể truyền thông tin ở dạng khác trên mạng, dù các khái niệm request và response vẫn hữu ích để tư duy.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn tạo sản phẩm “Laptop” có giá 15.000.000 đồng qua API. Request dạng HTTP/1.1 có thể được viết như sau:

```http
POST /products HTTP/1.1
Host: api.shop.com
Content-Type: application/json

{
  "name": "Laptop",
  "price": 15000000
}
```

Đọc từng bước:

1. `POST` cho biết client gửi dữ liệu để tạo hoặc xử lý tài nguyên; ở đây thiết kế API dùng nó để tạo sản phẩm.
2. `/products` là path của nhóm tài nguyên sản phẩm. `HTTP/1.1` là phiên bản giao thức trong dòng request.
3. `Host` chỉ máy chủ đích, còn `Content-Type: application/json` giúp server hiểu body là JSON.
4. Body chứa tên và giá sản phẩm. Sau khi xử lý, server có thể trả `201 Created` nếu tạo thành công, cùng JSON chứa mã sản phẩm.

Một ví dụ đọc dữ liệu khác là `GET /products HTTP/1.1` kèm `Host: api.shop.com`. Request này yêu cầu danh sách, thường không cần body.

Ví dụ response thành công:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 1,
  "name": "An"
}
```

Dòng đầu cho biết phiên bản HTTP, mã `200` và trạng thái thành công. Header xác nhận body là JSON; body trả về một đối tượng có `id` và `name`. Nếu server không tìm thấy tài nguyên, response có thể là `HTTP/1.1 404 Not Found`, `Content-Type: application/json` và body `{"message":"Không tìm thấy tài nguyên"}`.

## 8. Thực hành
Giả sử bạn xây API hồ sơ người dùng. Hãy viết ra một request để lấy hồ sơ `/profile`, yêu cầu nhận JSON và gửi kèm token minh họa `abc123`. Sau đó mô tả một response phù hợp khi hồ sơ được tìm thấy.

- [ ] Chọn method phù hợp với thao tác đọc.
- [ ] Ghi path `/profile`.
- [ ] Thêm `Accept` và `Authorization` vào headers.
- [ ] Mô tả status code, `Content-Type` và body response.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```http
GET /profile HTTP/1.1
Host: example.com
Authorization: Bearer abc123
Accept: application/json
```

Một response phù hợp có thể là `HTTP/1.1 200 OK`, header `Content-Type: application/json` và body JSON chứa thông tin hồ sơ. Token ở đây chỉ là chuỗi minh họa.

</details>

## 9. Những lỗi thường gặp
- **Nhầm method với path** — method chỉ hành động; path chỉ tài nguyên hoặc vùng chức năng được yêu cầu.
- **Nhầm `Accept` với `Content-Type`** — `Accept` nêu loại nội dung client muốn nhận; `Content-Type` mô tả nội dung body của thông điệp hiện tại.
- **Nhầm 401 với 403** — 401 thường là chưa xác thực hợp lệ; 403 là truy cập bị từ chối do không được phép.
- **Cho rằng response nào cũng có body** — body có thể vắng mặt; status line và headers vẫn cung cấp thông tin phản hồi.

## 10. Giải thích bằng lời của bạn
1. Request là gì và thường giúp server biết những điều nào?
2. Method, path, headers và body khác nhau ra sao?
3. Response gồm những phần nào, và status code có vai trò gì?
4. Hãy tự giải thích khác biệt giữa 401, 403, 404 và 500 bằng một tình huống ngắn.

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào cho biết client muốn lấy dữ liệu, tạo dữ liệu hay xóa tài nguyên?

A. Method  
B. Path  
C. Header `Host`  
D. Response body  

**Đáp án:** A. **Giải thích:** Method biểu thị hành động dự định; path nêu tài nguyên, còn `Host` nêu máy chủ đích.

### Câu 2
Một client muốn đọc danh sách sản phẩm ở `/products`. Cặp method và path nào phù hợp nhất với ý định đọc?

A. `POST /products`  
B. `GET /products`  
C. `PATCH /products`  
D. `DELETE /products`  

**Đáp án:** B. **Giải thích:** GET thường dùng để lấy dữ liệu từ tài nguyên `/products`.

### Câu 3
Header `Accept: application/json` trong request thường biểu đạt điều gì?

A. Body hiện tại chắc chắn là JSON  
B. Client muốn nhận nội dung JSON  
C. Server đã xác thực client  
D. Client yêu cầu xóa dữ liệu JSON  

**Đáp án:** B. **Giải thích:** `Accept` nêu loại nội dung client có thể hoặc muốn nhận; `Content-Type` mới mô tả kiểu body được gửi.

### Câu 4
Chọn các phát biểu đúng về cấu trúc và status code HTTP (chọn nhiều).

A. Request thường có method, path, headers và body nếu cần.  
B. `201 Created` thường biểu thị tạo mới thành công.  
C. Response luôn bắt buộc có body JSON.  
D. `500 Internal Server Error` thường chỉ lỗi phía server.  

**Đáp án:** A, B, D. **Giải thích:** Request có các phần nêu ở A; 201 thường báo tạo thành công; 500 báo lỗi server. Response có thể không có body và body không nhất thiết là JSON.

### Câu 5
Đúng hay sai: Một server trả `404 Not Found` khi client yêu cầu một mã sản phẩm không tồn tại. Nhận định này đúng hay sai: mã trạng thái cho biết server không tìm thấy tài nguyên được yêu cầu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** 404 biểu thị tài nguyên được yêu cầu không được tìm thấy.

### Câu 6
Một response thành công khi đọc hồ sơ có status line và headers như `Content-Type: application/json`. Body có thể chứa loại nội dung nào?

A. Chỉ mã HTTP và phiên bản giao thức  
B. Chỉ token dùng để xác thực request  
C. Dữ liệu hồ sơ dưới dạng JSON  
D. Chỉ path client đã yêu cầu  

**Đáp án:** C. **Giải thích:** Body response mang nội dung chính được trả về; ở tình huống này đó có thể là dữ liệu hồ sơ JSON.

### Câu 7
Hãy nêu các phần thường có trong response HTTP và giải thích ngắn vai trò của status code.

**Đáp án:** Response thường gồm status line, headers và body. Status code cho biết kết quả xử lý request ở mức khái quát, chẳng hạn thành công, không tìm thấy tài nguyên hoặc lỗi phía server.

## 12. Tóm tắt kiến thức
- Request là yêu cầu client gửi server; method, path, headers và body giúp diễn đạt ý định cùng dữ liệu.
- GET thường đọc, POST thường tạo hoặc xử lý, PUT cập nhật toàn bộ, PATCH cập nhật một phần và DELETE xóa.
- Headers bổ sung thông tin; `Accept` nói loại nội dung mong muốn, `Content-Type` mô tả body.
- Response gồm status line, headers và có thể có body; status code tóm tắt kết quả xử lý.
- Body response có thể là HTML, JSON, ảnh, tệp, video hoặc văn bản thường.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- HTTP Semantics.
- HTTP/1.1 Message Syntax and Routing.

## 14. Bài học tiếp theo
Tiếp tục với [Stateless, HTTPS, phiên bản HTTP và dữ liệu truyền qua HTTP](./05-stateless-https-phien-ban-http-va-du-lieu-truyen.md) để hiểu các đặc tính và cách dữ liệu được bảo vệ, truyền tải qua HTTP.
