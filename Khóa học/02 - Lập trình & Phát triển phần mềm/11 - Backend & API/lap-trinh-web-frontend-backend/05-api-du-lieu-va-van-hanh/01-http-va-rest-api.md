---
id: "webdev--34"
title: "HTTP và REST API"
description: "Giải thích cách HTTP truyền yêu cầu và phản hồi, đồng thời thiết kế, kiểm tra và gọi REST API từ JavaScript."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "http", "rest-api"]
objectives:
  - "Giải thích cấu trúc request, response và ý nghĩa các HTTP method, status code phổ biến."
  - "Thiết kế endpoint CRUD có URL, dữ liệu JSON và hợp đồng API rõ ràng."
  - "Mô tả cách phân trang, lọc và validation đầu vào giúp API dễ dùng."
  - "Vận dụng fetch trong JavaScript để xử lý dữ liệu, trạng thái tải và lỗi."
prerequisites:
  - "Ôn tập: Ngôn ngữ backend tiếp theo"
assessment: true
---

# HTTP và REST API
> [!SUMMARY] Tóm tắt nhanh
> HTTP quy định cách trình duyệt và máy chủ trao đổi yêu cầu, phản hồi; REST API tổ chức các điểm truy cập để ứng dụng thao tác với tài nguyên theo cách nhất quán.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở các bài trước, bạn đã gặp frontend chạy trong trình duyệt và backend xử lý công việc trên máy chủ. Để hai phía phối hợp, chúng cần một quy ước gửi yêu cầu và nhận kết quả. HTTP là quy ước đó, còn API mô tả những thao tác mà phần mềm có thể yêu cầu. Bài này nằm ở đầu module về API và dữ liệu; nó tạo nền tảng để học tiếp cách lưu và truy cập dữ liệu.

## 2. Mục tiêu học tập
- [ ] Giải thích cấu trúc request, response và ý nghĩa các HTTP method, status code phổ biến.
- [ ] Thiết kế endpoint CRUD có URL, dữ liệu JSON và hợp đồng API rõ ràng.
- [ ] Mô tả cách phân trang, lọc và validation đầu vào giúp API dễ dùng.
- [ ] Vận dụng fetch trong JavaScript để xử lý dữ liệu, trạng thái tải và lỗi.

## 3. Kiến thức cần chuẩn bị
Xem lại [Ôn tập: Ngôn ngữ backend tiếp theo](../04-ngon-ngu-backend-tiep-theo/11-on-tap-ngon-ngu-backend-tiep-theo.md). Bạn nên nhớ frontend là phần giao diện và tương tác với người dùng, còn backend chạy ở máy chủ để xử lý yêu cầu. JavaScript có thể chạy trong trình duyệt và dùng `fetch` để gửi yêu cầu mạng.

## 4. Thử đoán trước
1. Khi bấm nút lưu, trình duyệt cần gửi những thông tin nào để máy chủ biết phải làm gì?
2. Nếu máy chủ trả trạng thái 404, điều đó có giống lỗi mất kết nối không?
3. Vì sao nên dùng cùng một endpoint cho các thao tác trên một tài nguyên nhưng chọn method khác nhau?

## 5. Kiến thức cốt lõi

### 5.1. HTTP request và response
**HTTP** (Hypertext Transfer Protocol, giao thức truyền siêu văn bản) là giao thức ứng dụng cho trao đổi giữa client và server. Một **request** (yêu cầu) thường gồm method, URL, header và đôi khi có body. **Response** (phản hồi) thường gồm status code, header và body. Client có thể là trình duyệt; server nhận yêu cầu, xử lý rồi gửi phản hồi.

```mermaid
flowchart LR
A["Trình duyệt"] -->|"HTTP request"| B["Máy chủ"]
B -->|"HTTP response"| A
```

**URL** (địa chỉ tài nguyên) chỉ nơi gửi yêu cầu. **Header** (phần đầu) chứa thông tin mô tả như kiểu nội dung; body mang dữ liệu chính nếu cần. Ví dụ header `Content-Type: application/json` cho biết body là JSON.

### 5.2. Method và ý định thao tác
**HTTP method** (phương thức HTTP) cho biết ý định của yêu cầu. Với CRUD (tạo, đọc, cập nhật, xóa), cách ghép thường gặp là:

| Ý định | Method | Ví dụ endpoint | Ghi chú |
|---|---|---|---|
| Đọc danh sách | GET | `/api/tasks` | Không gửi dữ liệu thay đổi tài nguyên |
| Đọc một mục | GET | `/api/tasks/42` | `42` là định danh ví dụ |
| Tạo mới | POST | `/api/tasks` | Dữ liệu mới thường ở body |
| Cập nhật | PUT hoặc PATCH | `/api/tasks/42` | PUT thường thay toàn bộ; PATCH thay một phần |
| Xóa | DELETE | `/api/tasks/42` | Xóa tài nguyên được chỉ định |

**Endpoint** là điểm truy cập API, thường được xác định bởi method và đường dẫn. Nên đặt đường dẫn theo tài nguyên dạng danh từ, chẳng hạn `/api/tasks`, rồi dùng method để thể hiện hành động. REST là phong cách thiết kế API dựa trên tài nguyên và các thao tác HTTP nhất quán; một API gọi là REST không chỉ vì đường dẫn có chữ `/api`.

### 5.3. Status code và JSON
**Status code** (mã trạng thái) tóm tắt kết quả xử lý. Nhóm 2xx thường báo thành công, 4xx thường cho biết yêu cầu hoặc quyền truy cập có vấn đề, 5xx thường biểu thị lỗi phía máy chủ. Một số mã hay gặp: `200 OK` thành công, `201 Created` tạo xong, `204 No Content` thành công không có body, `400 Bad Request` dữ liệu không hợp lệ, `401 Unauthorized` chưa xác thực, `403 Forbidden` không được phép, `404 Not Found` không tìm thấy, `500 Internal Server Error` lỗi máy chủ.

**JSON** (JavaScript Object Notation, định dạng biểu diễn dữ liệu) thường được dùng trong body vì dễ đọc và có cấu trúc. JSON dùng cặp khóa-giá trị, mảng, chuỗi, số, boolean và null. Ví dụ body tạo công việc: `{"title":"Đọc tài liệu","done":false}`. Chuỗi và tên khóa phải đặt trong dấu ngoặc kép.

### 5.4. Endpoint CRUD và hợp đồng API
**Hợp đồng API** mô tả cách client và server phối hợp: endpoint, method, tham số, header, cấu trúc request/response, status code và lỗi có thể gặp. Hai phía dựa vào hợp đồng để tránh việc frontend đoán tên trường hoặc backend đổi định dạng bất ngờ.

Ví dụ với tài nguyên `tasks`: `GET /api/tasks` lấy danh sách; `POST /api/tasks` tạo; `GET /api/tasks/{id}` đọc một mục; `PATCH /api/tasks/{id}` cập nhật một phần; `DELETE /api/tasks/{id}` xóa. Dấu `{id}` biểu thị chỗ thay bằng định danh thật, không phải ký tự cần gửi nguyên văn.

Nếu tạo thành công, API có thể trả `201 Created` cùng đối tượng vừa tạo. Nếu trường bắt buộc bị thiếu, API trả lỗi 4xx kèm cấu trúc lỗi dễ xử lý, chẳng hạn mã lỗi và thông báo cho từng trường. Tên trường, kiểu dữ liệu và ý nghĩa phải nhất quán ở cả hai phía.

### 5.5. Phân trang, lọc và validation
**Phân trang** chia danh sách lớn thành phần nhỏ, ví dụ `GET /api/tasks?page=2&limit=10`. **Lọc** chọn tập con theo điều kiện, ví dụ `GET /api/tasks?done=false`. Có thể kết hợp phân trang và lọc. API cần quy định cách tính trang, giới hạn hợp lệ và hình dạng phản hồi, như danh sách mục cùng thông tin trang hiện tại.

**Validation** (kiểm tra tính hợp lệ) là xác minh dữ liệu đầu vào trước khi xử lý. Server cần kiểm tra trường bắt buộc, kiểu, độ dài và giá trị cho phép; kiểm tra ở giao diện giúp người dùng sửa nhanh nhưng không thay thế kiểm tra ở server, vì request có thể được gửi ngoài giao diện. Phản hồi lỗi nên nói trường nào sai mà không làm lộ thông tin nội bộ.

### 5.6. Gọi API bằng fetch
`fetch` là API JavaScript trong trình duyệt để gửi HTTP request. Với GET, có thể gọi URL rồi đọc JSON. Với request có body, đặt method, header `Content-Type` và chuyển đối tượng thành chuỗi bằng `JSON.stringify`. `fetch` trả về Promise; phản hồi HTTP 404 hoặc 500 vẫn thường làm Promise hoàn tất, vì vậy cần kiểm tra `response.ok` để phân biệt thành công HTTP với lỗi HTTP. Lỗi mạng có thể khiến Promise bị từ chối.

## 6. Giải thích chi tiết
HTTP giúp hai chương trình độc lập thống nhất cách trao đổi. Client không cần biết server dùng ngôn ngữ nào hoặc dữ liệu được lưu ra sao; nó chỉ cần gửi request theo hợp đồng. Tương tự, server có thể thay đổi cách lưu trữ mà giữ nguyên hợp đồng, miễn là đầu ra và hành vi vẫn tương thích.

Method và status code bổ sung ý nghĩa cho URL. `GET /api/tasks/42` là đọc mục 42, còn `DELETE /api/tasks/42` là yêu cầu xóa nó. Nếu mọi hành động đều dùng một URL chung và một method tùy tiện, client khó hiểu ý định và khó xử lý kết quả. Status code chuẩn hóa phần kết quả, nhưng body vẫn có thể cần giải thích thêm, nhất là khi có lỗi xác thực dữ liệu.

REST khuyến khích URL tập trung vào tài nguyên. Điều đó không bắt buộc mọi hệ thống phải dùng cùng một kiểu response hoặc cùng cách phân trang. Điều quan trọng là chọn một quy ước rõ, ghi lại và giữ nhất quán. Khi đổi hợp đồng, frontend và backend cần được cập nhật phối hợp.

> [!TIP] Thiết kế nhất quán
> Chọn một cách đặt tên trường và định dạng lỗi, rồi áp dụng cho các endpoint cùng API. Client sẽ dễ tái sử dụng hàm xử lý hơn.

`fetch` xử lý bất đồng bộ: trong lúc chờ phản hồi, giao diện nên cho biết đang tải; khi xong, hiển thị dữ liệu; khi thất bại, báo lỗi có thể hiểu được. Trạng thái tải ngăn người dùng tưởng nút bấm không hoạt động. Cần tắt trạng thái tải trong mọi nhánh kết thúc, kể cả lỗi.

> [!WARNING] Phản hồi HTTP lỗi
> `fetch` không tự coi mọi status code 4xx hoặc 5xx là lỗi Promise. Hãy kiểm tra `response.ok`; đồng thời bắt lỗi mạng hoặc lỗi khi phân tích body.

## 7. Ví dụ minh họa
Giả sử bạn xây dựng danh sách công việc. Người dùng nhập “Đọc tài liệu” và bấm thêm. Ta chọn `POST /api/tasks`, gửi JSON `{"title":"Đọc tài liệu"}` và khai báo `Content-Type: application/json`. Server kiểm tra `title` không rỗng, tạo mục rồi trả `201 Created` cùng JSON chứa mục mới. Nếu tiêu đề rỗng, server trả lỗi 400 với thông tin trường cần sửa.

Frontend có thể gửi yêu cầu như sau:

```javascript
async function createTask(title) {
  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  if (!response.ok) {
    throw new Error(`Yêu cầu thất bại: ${response.status}`);
  }

  return response.json();
}
```

Từng bước: `fetch` gửi method, header và body; server phản hồi; `response.ok` kiểm tra status thuộc nhóm thành công; nếu không, hàm ném lỗi để giao diện báo thất bại; nếu thành công, `response.json()` đọc body thành đối tượng JavaScript. Nếu endpoint trả 204 và không có body, không gọi `response.json()`.

## 8. Thực hành
Thiết kế API cho danh sách ghi chú có trường `title` và `content`. Ghi ra method, endpoint, ví dụ query phân trang hoặc lọc, và status code cho tình huống tạo thành công, thiếu tiêu đề và không tìm thấy ghi chú. Sau đó phác thảo cách giao diện gọi endpoint tạo bằng `fetch`.

- [ ] Dùng endpoint dạng tài nguyên và phân biệt collection với một mục theo id.
- [ ] Nêu rõ body JSON và header cần gửi khi tạo.
- [ ] Có validation đầu vào và status code tương ứng.
- [ ] Mô tả cách giao diện báo trạng thái tải và lỗi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một thiết kế hợp lý là `POST /api/notes` với body `{"title":"Ghi chú","content":"Nội dung"}` và header `Content-Type: application/json`; tạo thành công trả 201. Thiếu tiêu đề có thể trả 400 cùng thông tin trường lỗi. `GET /api/notes/{id}` đọc một mục và trả 404 nếu không tìm thấy. Có thể phân trang bằng `GET /api/notes?page=1&limit=10` hoặc lọc theo điều kiện được quy định trong hợp đồng. Frontend bật trạng thái tải trước khi gọi `fetch`, kiểm tra `response.ok`, đọc JSON khi có body, hiển thị dữ liệu hoặc thông báo lỗi, rồi tắt trạng thái tải.

</details>

## 9. Những lỗi thường gặp
- **Nhầm URL với endpoint** — URL là địa chỉ; endpoint thường được hiểu là method kết hợp với đường dẫn và quy ước xử lý.
- **Nhầm lỗi HTTP với lỗi mạng** — 404 là server đã phản hồi với trạng thái không tìm thấy; lỗi mạng có thể là không nhận được response.
- **Nhầm JSON với đối tượng JavaScript** — JSON là chuỗi theo định dạng; cần phân tích bằng `response.json()` hoặc tạo chuỗi bằng `JSON.stringify()`.
- **Nhầm validation giao diện với validation server** — kiểm tra ở giao diện cải thiện trải nghiệm; server vẫn phải tự kiểm tra dữ liệu nhận được.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả một request HTTP gồm những phần nào và phần nào có thể vắng mặt.
2. Hãy giải thích vì sao method và status code giúp client hiểu yêu cầu và kết quả.
3. Hãy nêu cách bạn thiết kế endpoint tạo, đọc, cập nhật và xóa một tài nguyên.
4. Hãy giải thích vì sao cần kiểm tra `response.ok` và quản lý trạng thái tải khi dùng `fetch`.

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào thường xác định ý định đọc, tạo hoặc xóa trong một request HTTP?

A. HTTP method  
B. Tên máy tính của người dùng  
C. Màu nền trang web  
D. Kích thước cửa sổ trình duyệt  

**Đáp án:** A. **Giải thích:** Method như GET, POST hoặc DELETE biểu thị ý định thao tác; các lựa chọn còn lại không xác định thao tác HTTP.

### Câu 2
Một API dùng endpoint `GET /api/tasks/42`. Cách hiểu phù hợp nhất là gì?

A. Tạo một công việc có id 42  
B. Đọc công việc có id 42  
C. Xóa toàn bộ danh sách công việc  
D. Cập nhật mọi công việc trong hệ thống  

**Đáp án:** B. **Giải thích:** GET thường dùng để đọc tài nguyên; tạo, xóa và cập nhật thường dùng method khác.

### Câu 3
Điều nào mô tả đúng `response.ok` trong `fetch`?

A. Nó xác nhận body luôn là JSON hợp lệ  
B. Nó tự thử lại mọi request thất bại  
C. Nó cho biết status HTTP có thuộc nhóm thành công hay không  
D. Nó bảo đảm server đã lưu dữ liệu vào cơ sở dữ liệu  

**Đáp án:** C. **Giải thích:** `response.ok` phản ánh status HTTP thành công; nó không kiểm chứng định dạng body, retry hay chi tiết lưu trữ.

### Câu 4
Một API cần trả danh sách công việc chưa hoàn thành, phân trang theo trang và giới hạn mục. (chọn nhiều) Những yếu tố nào phù hợp để mô tả yêu cầu?

A. Dùng query `done=false` để biểu diễn điều kiện lọc  
B. Gửi mật khẩu trong URL để server lọc danh sách  
C. Dùng query `page` và `limit` theo quy ước API  
D. Dùng màu nút bấm làm tiêu chí phân trang  

**Đáp án:** A, C. **Giải thích:** Query parameter có thể biểu diễn lọc và phân trang; mật khẩu trong URL không phù hợp, còn màu nút không phải tiêu chí dữ liệu.

### Câu 5
Đúng hay sai: Nếu frontend đã kiểm tra trường `title` không rỗng, backend có thể bỏ qua validation vì mọi request đều đến từ giao diện đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Request có thể được gửi bằng cách khác hoặc bị sửa; backend cần tự kiểm tra dữ liệu trước khi xử lý.

### Câu 6
Một server đã trả `404 Not Found`. Đây là gì?

A. Lỗi cú pháp JavaScript trước khi gửi request  
B. Lỗi mạng chứng minh không có response  
C. Một response HTTP cho biết tài nguyên không được tìm thấy  
D. Bằng chứng rằng JSON trong body luôn sai định dạng  

**Đáp án:** C. **Giải thích:** 404 là status code trong response HTTP; lỗi mạng có thể xảy ra khi không nhận được response.

### Câu 7
Vì sao cần một hợp đồng API rõ ràng giữa frontend và backend?

**Đáp án:** Hợp đồng xác định endpoint, dữ liệu gửi nhận và kết quả có thể xảy ra, giúp hai phía phối hợp mà không phải đoán cấu trúc hoặc hành vi của nhau.

## 12. Tóm tắt kiến thức
- HTTP request mang method, URL, header và có thể có body; response mang status code, header và có thể có body.
- REST API tổ chức thao tác quanh tài nguyên; method và endpoint cùng thể hiện ý định.
- JSON thường biểu diễn dữ liệu request và response; hợp đồng API cần ghi rõ cấu trúc cùng lỗi có thể gặp.
- Phân trang và lọc giúp truy vấn danh sách có kiểm soát; server luôn cần validation đầu vào.
- Khi dùng `fetch`, quản lý trạng thái tải, kiểm tra `response.ok`, xử lý lỗi và chỉ đọc JSON khi response có body.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- HTTP Semantics
- HTTP Methods
- Fetch API
- JSON
- REST architectural style

## 14. Bài học tiếp theo
Học tiếp [Cơ sở dữ liệu và truy cập dữ liệu](./02-co-so-du-lieu-va-truy-cap-du-lieu.md) để hiểu backend lưu trữ và lấy dữ liệu phục vụ các endpoint như thế nào.
