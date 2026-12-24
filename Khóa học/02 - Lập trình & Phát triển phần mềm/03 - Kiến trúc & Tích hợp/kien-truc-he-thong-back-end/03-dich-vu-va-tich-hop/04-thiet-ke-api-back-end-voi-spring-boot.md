---
id: "kientruc-backend--12"
title: "Thiết kế API back-end với Spring Boot"
description: "Thiết kế được REST API có hợp đồng rõ ràng và triển khai endpoint Spring Boot với kiểm tra đầu vào, lỗi nhất quán và phân trang."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "rest-api", "spring-boot"]
objectives:
  - "Giải thích cách thiết kế resource, HTTP method và status code phù hợp."
  - "So sánh DTO với mô hình dữ liệu nội bộ và vận dụng validation cho request."
  - "Thiết kế phản hồi lỗi, phân trang, versioning và tài liệu OpenAPI nhất quán."
  - "Triển khai endpoint Spring Boot có kiểm tra đầu vào và hợp đồng API rõ ràng."
prerequisites:
  - "SOA, thành phần, luồng hoạt động và đối chiếu các kiến trúc"
assessment: true
---

# Thiết kế API back-end với Spring Boot

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn biến nghiệp vụ thành hợp đồng HTTP dễ dùng, dễ kiểm tra và có thể tiến hóa an toàn. Bạn sẽ thiết kế resource, dữ liệu vào ra, lỗi và endpoint Spring Boot.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

API back-end là ranh giới mà qua đó ứng dụng khách yêu cầu hệ thống thực hiện nghiệp vụ. Một API tốt không chỉ trả dữ liệu; nó còn quy định tài nguyên nào tồn tại, thao tác nào hợp lệ, lỗi biểu diễn ra sao và thay đổi được quản lý thế nào. Trong module về kiến trúc dịch vụ và tích hợp, đây là nền tảng để các service hoặc client giao tiếp bằng hợp đồng ổn định. Ta dùng Spring Boot để hiện thực một phần hợp đồng, nhưng quyết định thiết kế vẫn bắt đầu từ HTTP và nghiệp vụ, không phải từ annotation.

## 2. Mục tiêu học tập

- [ ] Giải thích cách thiết kế resource, HTTP method và status code phù hợp.
- [ ] So sánh DTO với mô hình dữ liệu nội bộ và vận dụng validation cho request.
- [ ] Thiết kế phản hồi lỗi, phân trang, versioning và tài liệu OpenAPI nhất quán.
- [ ] Triển khai endpoint Spring Boot có kiểm tra đầu vào và hợp đồng API rõ ràng.

## 3. Kiến thức cần chuẩn bị

Đọc [SOA, thành phần, luồng hoạt động và đối chiếu các kiến trúc](./03-soa-thanh-phan-luong-hoat-dong-va-doi-chieu-cac.md) để nhớ rằng service giao tiếp qua hợp đồng, không cần biết chi tiết cài đặt của nhau. Hai khái niệm cần nhớ: HTTP request mang method, path, header và có thể có body; HTTP response mang status code, header và có thể có body. Resource là thứ nghiệp vụ mà API quản lý, chẳng hạn đơn hàng hoặc khách hàng.

## 4. Thử đoán trước

1. Nếu muốn xem một đơn hàng, method nào hợp lý và thao tác đó có nên làm thay đổi dữ liệu không?
2. Vì sao không nên trả thẳng đối tượng lưu trữ cơ sở dữ liệu cho client?
3. Một request sai định dạng và một request không tìm thấy đơn hàng nên có cùng status code không?

## 5. Kiến thức cốt lõi

### 5.1. Từ nghiệp vụ đến REST resource

**Representational State Transfer (REST)** là phong cách thiết kế API dựa trên tài nguyên và các quy ước HTTP. Resource nên mang tên miền nghiệp vụ, thường biểu diễn bằng danh từ số nhiều trong path: `/orders`, `/orders/{orderId}`. Path xác định đối tượng; method xác định thao tác. Tránh đặt động từ vào path như `/getOrder` nếu method HTTP đã thể hiện hành động.

Một **resource** không nhất thiết là một bảng. API có thể biểu diễn một khái niệm nghiệp vụ, ví dụ đơn hàng đang được quản lý qua nhiều bảng. Hãy chọn path theo cách client hiểu nghiệp vụ và giữ cấu trúc nhất quán.

| Nhu cầu | Request thường dùng | Ý nghĩa phản hồi thường gặp |
|---|---|---|
| Liệt kê đơn hàng | `GET /orders` | `200 OK` cùng danh sách hoặc trang kết quả |
| Đọc một đơn hàng | `GET /orders/{id}` | `200 OK`, hoặc `404 Not Found` |
| Tạo đơn hàng | `POST /orders` | `201 Created`, có thể kèm `Location` |
| Thay thế toàn bộ biểu diễn | `PUT /orders/{id}` | `200 OK` hoặc `204 No Content` |
| Cập nhật một phần | `PATCH /orders/{id}` | `200 OK` hoặc `204 No Content` |
| Xóa đơn hàng | `DELETE /orders/{id}` | `204 No Content` hoặc `200 OK` nếu trả nội dung |

**Idempotent** (lặp lại không đổi kết quả trạng thái cuối) là thuộc tính quan trọng: `GET`, `PUT`, `DELETE` được định nghĩa là idempotent; `POST` thường không. Cùng một thao tác `PUT` gửi nhiều lần nên đưa resource về cùng trạng thái mong muốn. Điều này không có nghĩa response mọi lần phải giống nhau. Với tạo đơn bằng `POST`, nếu client cần chống tạo trùng khi retry, hợp đồng có thể hỗ trợ khóa idempotency; cần thiết kế rõ cách lưu và phạm vi khóa.

### 5.2. Status code là một phần hợp đồng

Dùng status code theo ý nghĩa, không trả `200` cho mọi trường hợp. `400 Bad Request` thường dành cho request không hợp lệ; `401 Unauthorized` cho thiếu hoặc sai xác thực; `403 Forbidden` cho đã xác thực nhưng không có quyền; `404 Not Found` khi resource không tồn tại hoặc không được phép lộ ra; `409 Conflict` khi trạng thái hiện tại xung đột với thao tác; `422 Unprocessable Content` có thể dùng cho nội dung đúng cú pháp nhưng không thỏa quy tắc nghiệp vụ nếu API chọn quy ước đó. Chọn một cách nhất quán, vì cả `400` lẫn `422` đều có thể dùng cho validation tùy hợp đồng.

`201 Created` báo tạo thành công và thường nên chỉ ra resource qua `Location`. `204 No Content` báo thành công nhưng không có body. `500 Internal Server Error` dành cho lỗi không dự kiến; không đưa stack trace hay chi tiết nội bộ vào response.

### 5.3. DTO tạo biên dữ liệu rõ ràng

**Data Transfer Object (DTO)** (đối tượng truyền dữ liệu) là cấu trúc dành cho request hoặc response API. DTO giúp tách hợp đồng bên ngoài khỏi entity và mô hình nội bộ. Ví dụ request tạo đơn chỉ nhận mã sản phẩm và số lượng; nó không cho client gửi trạng thái thanh toán hoặc trường nội bộ. Response có thể chọn lọc trường, định dạng ngày và tránh làm lộ dữ liệu nhạy cảm.

Tạo DTO riêng cho các mục đích khác nhau, như `CreateOrderRequest` và `OrderResponse`. Không cần tạo lớp cho mọi cấu trúc nhỏ nếu nó chỉ làm tăng rườm rà; nhưng không để việc thay đổi schema lưu trữ vô tình thay đổi API công khai.

### 5.4. Validation ở nhiều lớp

**Validation** (kiểm tra hợp lệ) chặn dữ liệu sai trước khi chạy nghiệp vụ. Kiểm tra hình dạng và ràng buộc đơn giản ở biên request: trường bắt buộc, độ dài, định dạng, số lượng dương. Kiểm tra quy tắc phụ thuộc trạng thái hoặc dữ liệu hiện có ở tầng nghiệp vụ: sản phẩm còn bán, đơn có thể hủy hay không. Cơ sở dữ liệu vẫn cần ràng buộc để bảo vệ tính toàn vẹn khi có nhiều luồng ghi.

Trong Spring Boot, `@Valid` kích hoạt kiểm tra Bean Validation trên DTO; các annotation như `@NotBlank`, `@Email`, `@Positive` mô tả ràng buộc phù hợp. Validation giúp trả lỗi sớm, nhưng không thay thế kiểm tra quyền hoặc quy tắc nghiệp vụ.

### 5.5. Lỗi có cấu trúc và ổn định

Một response lỗi thống nhất nên có mã lỗi máy đọc được, thông điệp an toàn, thông tin trường sai nếu có, và mã tương quan để tra log. Giữ cùng định dạng giữa endpoint; không để mỗi controller tự tạo JSON khác nhau. Không tiết lộ SQL, token, stack trace hay dữ liệu cá nhân trong lỗi.

### 5.6. Phân trang, versioning và OpenAPI

**Pagination** (phân trang) giới hạn lượng dữ liệu trả về. API có thể nhận `page` và `size`, hoặc `limit` và `cursor`. Offset/page dễ hiểu nhưng trang lớn có thể tốn kém và dữ liệu dịch chuyển giữa các lần đọc; cursor thường ổn định hơn khi tập dữ liệu thay đổi nhưng cần cursor opaque và quy tắc sắp xếp rõ ràng. Luôn giới hạn kích thước tối đa, sắp xếp ổn định và trả metadata cần thiết như trang hiện tại, tổng số nếu có thể tính hợp lý.

**Versioning** (quản lý phiên bản) giúp thay đổi phá vỡ tương thích có lộ trình. Có thể đặt phiên bản trong path như `/api/v1/orders`, hoặc dùng cơ chế khác đã thống nhất. Không tăng phiên bản cho mọi thay đổi tương thích như thêm trường tùy chọn; cần xác định thế nào là thay đổi phá vỡ, thời hạn hỗ trợ và cách thông báo cho client.

**OpenAPI** là đặc tả máy đọc được mô tả path, method, schema, status code, bảo mật và ví dụ. Tài liệu cần khớp với hành vi thực tế; có thể sinh hoặc kiểm tra tài liệu từ ứng dụng Spring Boot. OpenAPI không thay thế kiểm thử hợp đồng hay quyết định thiết kế.

```mermaid
flowchart LR
    A["Client gửi request"] --> B["Controller nhận DTO"]
    B --> C["Validation đầu vào"]
    C --> D["Service thực hiện nghiệp vụ"]
    D --> E["Controller trả response DTO"]
    C --> F["Handler định dạng lỗi"]
    D --> F
```

## 6. Giải thích chi tiết

### Hợp đồng API cần ổn định

Client phụ thuộc vào tên field, kiểu dữ liệu, status code và ý nghĩa lỗi. Đổi `orderId` thành `id`, thay `404` bằng `200` cùng body lỗi, hoặc biến trường tùy chọn thành bắt buộc đều có thể làm client hỏng. Trước khi công bố endpoint, mô tả request, response thành công, lỗi có thể xảy ra và quy tắc xác thực. Dùng tên rõ nghĩa, định dạng thời gian nhất quán và không để client đoán trạng thái từ chuỗi thông báo.

> [!TIP] Thiết kế theo use case
> Với mỗi thao tác, ghi rõ ai gọi, resource nào bị ảnh hưởng, điều kiện thành công, lỗi dự kiến và dữ liệu tối thiểu cần trả. Sau đó mới chọn DTO và method.

### Endpoint Spring Boot

Controller là biên HTTP: ánh xạ path, nhận DTO, gọi tầng nghiệp vụ và chuyển kết quả thành response. Tầng service thực hiện quy tắc nghiệp vụ; repository truy cập dữ liệu. Tách trách nhiệm giúp kiểm tra từng phần và giữ controller mỏng. Dùng `ResponseEntity` khi cần chủ động status hoặc header như `Location`.

```java
public record CreateOrderRequest(
    @NotBlank String productId,
    @Positive int quantity
) {}

public record OrderResponse(String id, String productId, int quantity) {}

@RestController
@RequestMapping("/api/v1/orders")
class OrderController {
    private final OrderService orders;

    OrderController(OrderService orders) {
        this.orders = orders;
    }

    @PostMapping
    ResponseEntity<OrderResponse> create(@Valid @RequestBody CreateOrderRequest request) {
        OrderResponse created = orders.create(request);
        URI location = URI.create("/api/v1/orders/" + created.id());
        return ResponseEntity.created(location).body(created);
    }
}
```

Ví dụ giả định `OrderService` đã được Spring quản lý và có phương thức `create` trả `OrderResponse`; cần import các kiểu Spring, Jakarta Validation và `URI` trong ứng dụng thực tế. `@Valid` kích hoạt ràng buộc trên request. `@NotBlank` loại chuỗi rỗng hoặc chỉ có khoảng trắng; `@Positive` yêu cầu số lượng lớn hơn không. Lỗi validation cần được ánh xạ thành định dạng API thống nhất, thường qua `@RestControllerAdvice` và handler riêng.

> [!WARNING] Không tin dữ liệu client
> DTO giúp giới hạn trường được nhận nhưng không chứng minh người gọi có quyền thao tác. Kiểm tra xác thực, phân quyền và quy tắc nghiệp vụ riêng; không dùng dữ liệu client làm căn cứ tin cậy cho giá, chủ sở hữu hoặc trạng thái thanh toán.

### Lựa chọn phân trang và phiên bản

Với danh sách nhỏ, page/size thuận tiện. Với luồng dữ liệu lớn hoặc thay đổi liên tục, cursor có thể tránh bỏ sót do vị trí hàng bị dịch, nhưng client phải gửi lại cursor đúng cách. Cả hai kiểu đều cần thứ tự xác định, chẳng hạn theo thời gian tạo rồi theo ID để phân biệt các bản ghi cùng thời điểm.

Giữ API tương thích bằng cách thêm trường response tùy chọn, duy trì hành vi cũ và ghi nhận thay đổi trong OpenAPI. Nếu cần thay đổi cấu trúc bắt buộc hoặc ý nghĩa thao tác, phát hành phiên bản mới theo chính sách đã công bố. Versioning là công cụ quản trị tương thích, không thay thế thiết kế cẩn thận.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn cho ứng dụng di động tạo và tra cứu đơn hàng. Hãy đi từ nhu cầu đến hợp đồng:

1. Chọn resource `orders`, vì đơn hàng là đối tượng nghiệp vụ. Dùng `POST /api/v1/orders` để tạo và `GET /api/v1/orders/{id}` để đọc.
2. Định nghĩa `CreateOrderRequest` chỉ gồm `productId` và `quantity`. Không nhận `totalPrice` từ client; hệ thống tính giá theo dữ liệu đáng tin cậy.
3. Kiểm tra `productId` không rỗng và `quantity` dương ở biên. Service tiếp tục kiểm tra sản phẩm tồn tại, đang bán và người dùng được phép đặt.
4. Khi tạo thành công, trả `201 Created`, body `OrderResponse` và `Location` trỏ tới đơn hàng mới. Nếu ID không tồn tại khi đọc, trả `404` với cấu trúc lỗi thống nhất.
5. Khi liệt kê, nhận `page` và `size`, áp giới hạn tối đa, sắp xếp ổn định. Ghi các schema và status vào OpenAPI để client tạo và kiểm tra request.

Lý do tách các bước là mỗi lớp giải quyết một loại vấn đề: HTTP mô tả giao tiếp, DTO giới hạn dữ liệu, validation chặn đầu vào sai, service bảo vệ nghiệp vụ, OpenAPI làm hợp đồng dễ kiểm tra.

## 8. Thực hành

Thiết kế API cho quản lý lịch hẹn khám. Có endpoint tạo lịch hẹn, xem lịch hẹn theo ID và liệt kê lịch theo bệnh nhân. Tự viết path, method, DTO request/response, status thành công và ít nhất ba lỗi dự kiến. Đề xuất cách phân trang và một thay đổi có thể cần version mới.

- [ ] Dùng resource danh từ và path nhất quán.
- [ ] Chọn HTTP method đúng tính chất thao tác.
- [ ] Chỉ nhận trường client được phép cung cấp.
- [ ] Phân biệt validation đầu vào với quy tắc nghiệp vụ.
- [ ] Mô tả lỗi, pagination và hợp đồng OpenAPI.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án: `POST /api/v1/appointments` nhận `CreateAppointmentRequest` gồm `patientId`, `doctorId`, `startAt`; trả `201 Created`, `Location` và `AppointmentResponse`. `GET /api/v1/appointments/{id}` trả `200` hoặc `404`. `GET /api/v1/patients/{patientId}/appointments?page=0&size=20` liệt kê lịch, trả `200` cùng metadata phân trang. Trường bắt buộc và định dạng thời gian được kiểm tra ở DTO; bác sĩ có lịch trống và bệnh nhân có quyền đặt là quy tắc nghiệp vụ. Các lỗi có thể gồm `400` cho dữ liệu sai, `404` cho lịch/bệnh nhân không tồn tại, `409` cho trùng lịch. Nếu đổi cách biểu diễn thời gian bắt buộc khiến client cũ không đọc được, cân nhắc phiên bản mới và mô tả rõ trong OpenAPI.

</details>

## 9. Những lỗi thường gặp

- **Nhầm resource với endpoint hành động** — resource biểu diễn danh từ nghiệp vụ; method HTTP đã diễn tả thao tác nên ưu tiên `/orders/{id}` với `DELETE` thay vì `/deleteOrder`.
- **Nhầm validation với phân quyền** — validation kiểm tra dữ liệu có hợp lệ về hình dạng; phân quyền xác định người gọi có được thao tác hay không.
- **Nhầm DTO với entity** — DTO là hợp đồng ngoài, entity là mô hình lưu trữ hoặc nội bộ; chúng có thể khác nhau để tránh lộ trường và ràng buộc triển khai.
- **Nhầm versioning với việc đổi path tùy tiện** — version cần chính sách tương thích và vòng đời; path mới không tự giải quyết việc client cũ được hỗ trợ ra sao.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích resource khác gì method HTTP và nêu một cặp path/method.
2. Vì sao DTO request và entity lưu trữ không nên mặc định là một cấu trúc?
3. Hãy nêu sự khác nhau giữa lỗi validation và xung đột nghiệp vụ.
4. Mô tả cách phân trang, versioning và OpenAPI giúp client dùng API an toàn hơn.

## 11. Câu hỏi ôn tập

### Câu 1

Muốn lấy biểu diễn của đơn hàng có ID `o-17` mà không thay đổi trạng thái, request nào phù hợp?

A. `GET /orders/o-17`  
B. `POST /orders/o-17/read`  
C. `DELETE /orders/o-17`  
D. `PATCH /orders/o-17` với body rỗng  

**Đáp án:** A. **Giải thích:** `GET` dùng để đọc resource và không yêu cầu thay đổi trạng thái; các lựa chọn còn lại biểu diễn thao tác khác hoặc dùng sai quy ước.

### Câu 2

Một request tạo đơn hợp lệ và server tạo resource mới. Phản hồi nào phù hợp nhất?

A. `204 No Content` cùng body chi tiết đơn hàng  
B. `201 Created`, có thể kèm `Location` tới đơn hàng  
C. `404 Not Found` vì client chưa biết ID  
D. `500 Internal Server Error` để báo đã ghi dữ liệu  

**Đáp án:** B. **Giải thích:** `201 Created` biểu thị resource mới được tạo; `Location` có thể chỉ tới resource đó. `204` không có body, `404` và `500` không phù hợp với thành công.

### Câu 3

Vì sao API thường dùng DTO riêng thay vì trả entity trực tiếp?

A. DTO làm mọi truy vấn cơ sở dữ liệu nhanh hơn  
B. DTO tự động cấp quyền cho người gọi  
C. DTO tách hợp đồng API khỏi mô hình nội bộ và giới hạn trường trao đổi  
D. DTO khiến mọi lỗi mạng biến mất  

**Đáp án:** C. **Giải thích:** DTO cho phép kiểm soát dữ liệu vào ra và giảm phụ thuộc giữa client với entity; nó không tự tối ưu truy vấn, phân quyền hay xử lý lỗi mạng.

### Câu 4

Một endpoint liệt kê đơn hàng cần hỗ trợ tập dữ liệu lớn và thay đổi thường xuyên. Chọn các nguyên tắc phù hợp (chọn nhiều).

A. Giới hạn kích thước trang tối đa  
B. Sắp xếp kết quả ổn định, có tiêu chí phân biệt khi trùng khóa sắp xếp  
C. Trả toàn bộ dữ liệu để client tự cắt danh sách  
D. Cân nhắc cursor nếu phù hợp và định nghĩa rõ cách dùng cursor  

**Đáp án:** A, B, D. **Giải thích:** Giới hạn trang bảo vệ tài nguyên, thứ tự ổn định làm kết quả nhất quán, cursor có thể phù hợp với dữ liệu biến động. Trả toàn bộ tập dữ liệu gây tải lớn và không phải phân trang.

### Câu 5

Đúng hay sai: `@Valid` trên tham số request trong controller thay thế việc kiểm tra quy tắc nghiệp vụ như sản phẩm còn được bán hay không.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `@Valid` kích hoạt kiểm tra ràng buộc DTO; quy tắc phụ thuộc trạng thái và dữ liệu hiện có cần được xác minh trong tầng nghiệp vụ.

### Câu 6

API nên phản hồi thế nào khi người dùng đã xác thực nhưng không có quyền hủy đơn hàng?

A. `201 Created` vì đã nhận request  
B. `401 Unauthorized` trong mọi trường hợp không được phép  
C. `200 OK` kèm stack trace  
D. `403 Forbidden` nếu API chọn biểu lộ việc bị từ chối quyền  

**Đáp án:** D. **Giải thích:** `403` thường phù hợp khi đã xác thực nhưng không được phép. `401` dành cho vấn đề xác thực; các lựa chọn khác không biểu đạt đúng tình huống hoặc làm lộ thông tin.

### Câu 7

Một thay đổi API buộc client phải gửi trường mới và client cũ không thể tiếp tục hoạt động. Nên làm gì?

**Đáp án:** Đây là thay đổi phá vỡ tương thích. Cần có chính sách phát hành phiên bản mới hoặc lộ trình chuyển đổi được công bố, giữ hợp đồng cũ trong phạm vi hỗ trợ đã cam kết và cập nhật OpenAPI để client biết cấu trúc mới.

## 12. Tóm tắt kiến thức

- REST API tổ chức path quanh resource; HTTP method và status code diễn tả thao tác cùng kết quả.
- DTO tạo ranh giới dữ liệu API; validation ở biên bổ trợ cho quy tắc nghiệp vụ và ràng buộc dữ liệu.
- Lỗi cần cấu trúc ổn định, an toàn và hữu ích cho client lẫn vận hành.
- Phân trang cần giới hạn và thứ tự rõ; versioning cần chính sách tương thích.
- OpenAPI mô tả hợp đồng; endpoint Spring Boot nên giữ controller mỏng và tách xử lý nghiệp vụ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Kiến trúc hệ thống back-end
- HTTP Semantics
- OpenAPI Specification
- Spring Boot Reference Documentation
- Jakarta Bean Validation

## 14. Bài học tiếp theo

[Ôn tập: Kiến trúc dịch vụ và tích hợp](./05-on-tap-kien-truc-dich-vu-va-tich-hop.md) giúp bạn hệ thống hóa các lựa chọn kiến trúc dịch vụ, tích hợp và thiết kế hợp đồng trước khi sang module tiếp theo.
