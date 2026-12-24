---
id: "backend--15"
title: "Ôn tập: Internet, Web và HTTP"
description: "Hệ thống hóa Internet, Web, HTTP và vận dụng kiến thức để giải thích luồng request-response cũng như thiết kế API cơ bản."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "internet", "web", "http"]
objectives:
  - "Giải thích vai trò của thiết bị, IP, DNS, ISP, router, server và TCP/IP."
  - "So sánh Internet với Web, HTTP với HTTPS và nêu đặc điểm stateless của HTTP."
  - "Mô tả luồng truy cập website từ tra cứu tên miền đến khi nhận response."
  - "Phân tích method, endpoint và dữ liệu trong một API web cơ bản."
prerequisites:
  - "Thiết kế API web cơ bản"
assessment: true
---

# Ôn tập: Internet, Web và HTTP
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khái niệm mạng với cách trình duyệt và API trao đổi dữ liệu. Nắm được luồng từ tên miền đến response giúp bạn đọc request và hiểu backend đang xử lý phần nào.

## 1. Tổng quan

Module này đi từ nền tảng kết nối đến giao tiếp web: Internet là hạ tầng liên mạng; TCP/IP giúp các thiết bị trao đổi gói dữ liệu; DNS giúp tìm IP từ tên miền; HTTP quy định cách client gửi request và server trả response. Phần cuối áp dụng HTTP vào API, nơi frontend hoặc ứng dụng gửi yêu cầu tới endpoint để đọc hay thay đổi dữ liệu.

Bài ôn tập giúp bạn kiểm tra mối liên hệ giữa các khái niệm thay vì nhớ chúng như các từ rời rạc. Khi một trang không tải, chẳng hạn, ta có thể lần lượt nghĩ đến kết nối, phân giải tên miền, định tuyến, server và HTTP response. Những nội dung chi tiết về đăng ký domain, DNS record và hosting sẽ được học ở module kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích chức năng của các thành phần chính trên đường đi của dữ liệu.
- [ ] Phân biệt Internet, Web, Wi-Fi, IP, tên miền, HTTP và HTTPS.
- [ ] Mô tả luồng request-response và ý nghĩa của stateless.
- [ ] Vận dụng method và endpoint để nhận diện thao tác API.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Internet là gì và các thành phần mạng cơ bản](./01-internet-la-gi-va-cac-thanh-phan-mang-co-ban.md), [HTTP là gì và mô hình request-response](./03-http-la-gi-va-mo-hinh-request-response.md), [Cấu trúc HTTP request và response](./04-cau-truc-http-request-va-response.md), [Stateless, HTTPS, phiên bản HTTP và dữ liệu truyền qua HTTP](./05-stateless-https-phien-ban-http-va-du-lieu-truyen.md) và bài [Thiết kế API web cơ bản](./06-thiet-ke-api-web-co-ban.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Thiết bị người dùng"] --> B["DNS tìm IP"]
 B --> C["ISP và router"]
 C --> D["Server đích"]
 D --> E["HTTP response"]
 E --> F["Trình duyệt hiển thị"]
 C --> G["TCP/IP và gói dữ liệu"]
 G --> D
 H["API và endpoint"] --> D
```

Tên miền dễ nhớ với con người; DNS giúp tìm địa chỉ IP mà máy cần để liên lạc. Request đi qua mạng nội bộ, ISP và các router, có thể qua nhiều mạng trước khi đến server. TCP/IP cung cấp quy tắc truyền dữ liệu; HTTP quy định nội dung trao đổi ở tầng ứng dụng. Web là một dịch vụ trên Internet, còn email, gọi video, truyền file và game trực tuyến cũng sử dụng Internet.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Internet** (mạng lưới liên mạng toàn cầu) | Nhiều mạng và thiết bị kết nối, giao tiếp bằng các giao thức chung. | Mạng gia đình kết nối tới dịch vụ ở xa. |
| **Web** (World Wide Web, hệ thống trang web) | Dịch vụ gồm website và tài nguyên được truy cập qua trình duyệt trên Internet. | Mở trang sản phẩm trong trình duyệt. |
| **Client** (máy khách) | Thiết bị hoặc chương trình khởi tạo request để dùng tài nguyên hay dịch vụ. | Trình duyệt yêu cầu trang chủ. |
| **Server** (máy chủ) | Máy tính hoặc hệ thống cung cấp dịch vụ, xử lý yêu cầu và trả dữ liệu. | Web server trả HTML; mail server xử lý thư. |
| **IP address** (địa chỉ IP) | Địa chỉ mạng dùng để nhận diện điểm gửi hoặc đích và hỗ trợ định tuyến. | `192.168.1.10`; `8.8.8.8`. |
| **Domain name** (tên miền) | Tên dễ nhớ dùng để chỉ dịch vụ hoặc máy chủ; cần phân giải để tìm IP phù hợp. | `google.com`. |
| **DNS** (hệ thống tên miền) | Hệ thống tra cứu giúp chuyển tên miền thành địa chỉ IP. | Tra IP cho `youtube.com`. |
| **ISP** (nhà cung cấp dịch vụ Internet) | Đơn vị cung cấp kết nối để thiết bị gửi, nhận dữ liệu với các mạng khác. | Nhà mạng Internet gia đình. |
| **Router** (bộ định tuyến) | Thiết bị chuyển tiếp gói dữ liệu giữa các mạng theo tuyến phù hợp. | Router nhà chuyển dữ liệu tới ISP. |
| **Protocol** (giao thức) | Bộ quy tắc chung để các thiết bị hiểu cách trao đổi dữ liệu. | TCP/IP, HTTP. |
| **TCP/IP** (bộ giao thức nền tảng Internet) | Các quy tắc hỗ trợ địa chỉ, truyền dữ liệu qua mạng và xử lý việc chia, nhận các phần dữ liệu. | IP định địa chỉ; TCP hỗ trợ truyền tin cậy và đúng thứ tự. |
| **Packet** (gói dữ liệu) | Phần nhỏ của dữ liệu được truyền qua mạng rồi tập hợp lại ở nơi nhận. | Một phần dữ liệu của ảnh tải về. |
| **HTTP** (giao thức truyền tải siêu văn bản) | Giao thức ứng dụng định dạng request và response giữa client với server trên web. | Trình duyệt gửi yêu cầu lấy trang. |
| **Request** (yêu cầu) | Thông điệp client gửi, thường nêu method, đường dẫn, headers và có thể có body. | `GET /products`. |
| **Response** (phản hồi) | Thông điệp server gửi lại, có trạng thái, headers và có thể có body. | `200 OK` cùng dữ liệu JSON. |
| **Stateless** (không lưu trạng thái giữa các request) | HTTP không tự ghi nhớ request trước; thông tin cần thiết phải được gửi hoặc quản lý bằng cơ chế khác. | Request hồ sơ gửi kèm token. |
| **HTTPS** (HTTP được bảo vệ bằng TLS) | HTTP truyền qua kết nối được mã hóa và xác thực server bằng TLS. | Gửi form đăng nhập qua kênh bảo mật. |
| **API** (giao diện lập trình ứng dụng) | Cách thức và quy ước để phần mềm yêu cầu chức năng hoặc dữ liệu từ phần mềm khác. | Ứng dụng gọi API lấy sản phẩm dạng JSON. |
| **Endpoint** (điểm truy cập API) | Địa chỉ tài nguyên hoặc chức năng API, thường được kết hợp với một HTTP method. | `GET /products`. |
| **HTTP method** (phương thức HTTP) | Tên cho biết ý định của request đối với tài nguyên. | GET đọc; POST gửi dữ liệu tạo mới. |
| **Header** (trường thông tin đầu) | Thông tin bổ sung trong request hoặc response, như loại dữ liệu hay xác thực. | `Accept: application/json`. |
| **Body** (phần thân thông điệp) | Phần mang nội dung chính của request hoặc response khi cần. | JSON tạo sản phẩm. |
| **Status code** (mã trạng thái) | Mã cho biết kết quả xử lý request. | `404 Not Found` nghĩa là không tìm thấy tài nguyên. |
| **Decentralized** (phi tập trung) | Không có một máy trung tâm duy nhất điều khiển toàn Internet; nhiều mạng độc lập cùng tham gia. | Nhiều nhà mạng kết nối các mạng với nhau. |

## 6. Ví dụ minh họa

**Câu 4 — lần theo đường đi của request.** Giả sử người học nhập tên miền của một cửa hàng. Trình duyệt chưa thể dùng tên dễ nhớ đó như địa chỉ mạng đích, nên cần tra DNS để lấy IP. Sau đó request đi qua router và ISP, rồi có thể qua thêm router trung gian tới server. Nếu bỏ qua DNS, ta không giải thích được bước tìm địa chỉ; nếu nói ISP tạo nội dung trang thì nhầm vai trò kết nối với vai trò xử lý của server.

**Câu 6 — hiểu stateless.** Request đăng nhập thành công không khiến HTTP tự nhớ người dùng ở request kế tiếp. Ứng dụng thường gửi cookie, session identifier hoặc token để server nhận diện. Vì vậy phương án nói “server luôn tự nhớ vì request đến từ cùng trình duyệt” không đúng với đặc tính cốt lõi của HTTP.

**Câu 10 — chọn method cho API.** Để lấy danh sách sản phẩm, `GET /products` thể hiện ý định đọc dữ liệu. `POST` thường dùng gửi dữ liệu mới; `PUT` thay thế/cập nhật toàn bộ biểu diễn tài nguyên; `PATCH` cập nhật một phần; `DELETE` yêu cầu xóa. Method và endpoint cùng mô tả thao tác, còn body có thể mang dữ liệu đầu vào khi phù hợp.

## 7. Những lỗi thường gặp

- **Internet và Web:** Internet là hạ tầng mạng; Web là một dịch vụ chạy trên hạ tầng đó. Email và gọi video cũng có thể dùng Internet mà không phải là trang Web.
- **Wi-Fi và Internet:** Wi-Fi là kết nối không dây cục bộ. Thiết bị có thể nối Wi-Fi nhưng router chưa có đường ra Internet.
- **Tên miền và IP:** tên miền dễ nhớ cho người; IP là địa chỉ mạng dùng khi định tuyến. Tên miền không phải chính địa chỉ IP.
- **Router và server:** router chuyển tiếp dữ liệu giữa các mạng; server xử lý yêu cầu dịch vụ và trả nội dung.
- **DNS và ISP:** DNS tra cứu tên thành IP; ISP cung cấp kết nối tới các mạng khác.
- **TCP/IP và HTTP:** TCP/IP hỗ trợ truyền dữ liệu qua mạng; HTTP định dạng giao tiếp ứng dụng giữa client và server.
- **HTTP và HTTPS:** HTTPS vẫn là HTTP, được bảo vệ bằng TLS; không nên gửi dữ liệu nhạy cảm qua HTTP không mã hóa.
- **Stateless và đăng nhập:** HTTP không tự lưu trạng thái, nhưng ứng dụng có thể dùng cookie, session hoặc token để mang thông tin xác thực giữa các request.
- **Một trang và một request:** trình duyệt có thể gửi thêm request để lấy CSS, JavaScript, ảnh hoặc dữ liệu API sau khi nhận HTML.

## 8. Câu hỏi ôn tập

### Câu 1

Internet được mô tả chính xác nhất như thế nào?

A. Một máy chủ trung tâm chứa mọi website trên thế giới.  
B. Một công nghệ kết nối không dây trong phạm vi căn nhà.  
C. Mạng lưới nhiều mạng và thiết bị kết nối bằng các giao thức chung.  
D. Một ứng dụng duy nhất dùng để mở trang HTML.  

**Đáp án:** C. **Giải thích:** Internet là hệ thống liên mạng toàn cầu; nó không phải một máy chủ hay riêng công nghệ Wi-Fi.

### Câu 2

Giả sử bạn nhập `shop.example` vào trình duyệt. DNS thường giúp thực hiện việc nào?

A. Tra cứu địa chỉ IP tương ứng để thiết bị có thể liên lạc với đích.  
B. Lưu toàn bộ nội dung trang web trên máy người dùng.  
C. Mã hóa body của mọi request bằng HTTPS.  
D. Chọn màu sắc và bố cục của giao diện.  

**Đáp án:** A. **Giải thích:** DNS hỗ trợ phân giải tên miền thành IP; nó không lưu trang, mã hóa HTTP hay render giao diện.

### Câu 3

Những nhận định nào đúng về Internet và Web? (chọn nhiều)

A. Web là một dịch vụ chạy trên Internet.  
B. Email, truyền file và gọi video cũng có thể dùng Internet.  
C. Internet chỉ gồm các website có thể mở bằng trình duyệt.  
D. Web và Internet là hai tên gọi của cùng một giao thức.  

**Đáp án:** A, B. **Giải thích:** Internet là hạ tầng rộng hơn Web; các dịch vụ khác cũng trao đổi dữ liệu qua Internet.

### Câu 4

Giả sử một người ở Hà Nội truy cập website đặt trên server ở xa. Mô tả nào hợp lý nhất?

A. Trình duyệt gửi nội dung thẳng tới server, không cần địa chỉ mạng hay trung gian.  
B. DNS nhận request web, xử lý trang rồi gửi HTML thay server.  
C. Router tạo nội dung, còn server chỉ chuyển gói tin giữa các mạng.  
D. DNS tìm IP; request đi qua mạng, ISP và router tới server; response quay lại.  

**Đáp án:** D. **Giải thích:** DNS giúp tìm IP, các mạng và router chuyển tiếp dữ liệu, còn server xử lý request và tạo response.

### Câu 5

Router chủ yếu đảm nhiệm việc gì?

A. Định tuyến và chuyển tiếp gói dữ liệu giữa các mạng.  
B. Biên dịch HTML thành giao diện mà người dùng nhìn thấy.  
C. Cấp tên miền dễ nhớ cho mọi thiết bị trên Internet.  
D. Lưu trạng thái đăng nhập của HTTP theo mặc định.  

**Đáp án:** A. **Giải thích:** Router hỗ trợ chọn chặng tiếp theo cho gói dữ liệu; các vai trò còn lại thuộc thành phần hoặc cơ chế khác.

### Câu 6

HTTP là stateless nghĩa là gì?

A. HTTP không thể truyền dữ liệu JSON hoặc hình ảnh.  
B. Mỗi request không tự kế thừa trí nhớ của request trước.  
C. Server không bao giờ xử lý trạng thái đăng nhập.  
D. Mọi request phải đi qua một router duy nhất.  

**Đáp án:** B. **Giải thích:** HTTP không tự ghi nhớ giữa các request; ứng dụng có thể gửi cookie, session identifier hoặc token để quản lý trạng thái.

### Câu 7

Một thiết bị kết nối được Wi-Fi nhưng không mở được dịch vụ Internet. Nhận định nào đúng?

A. Điều đó chứng minh Wi-Fi và Internet là một hệ thống.  
B. DNS bắt buộc đã trả về sai địa chỉ IP.  
C. Kết nối cục bộ không bảo đảm router đã kết nối ra Internet.  
D. Server đích chắc chắn đã ngừng hoạt động.  

**Đáp án:** C. **Giải thích:** Wi-Fi chỉ mô tả kết nối không dây cục bộ; nguyên nhân có thể nằm ở đường ra ngoài hoặc chỗ khác, không thể kết luận server hỏng.

### Câu 8

Chọn nhận định đúng về HTTPS.

A. HTTPS là một loại địa chỉ IP do DNS cấp.  
B. HTTPS là Web hoạt động mà không cần Internet.  
C. HTTPS thay server bằng router để ngăn mọi lỗi.  
D. HTTPS dùng HTTP qua kết nối được TLS bảo vệ.  

**Đáp án:** D. **Giải thích:** TLS bảo vệ dữ liệu khi truyền và hỗ trợ xác thực server; HTTPS không thay thế HTTP bằng router.

### Câu 9

Những loại dữ liệu nào HTTP có thể truyền? (chọn nhiều)

A. HTML và JSON.  
B. Chỉ văn bản có liên kết, không có dữ liệu nhị phân.  
C. Ảnh, video và file.  
D. CSS và JavaScript.  

**Đáp án:** A, C, D. **Giải thích:** HTTP có thể mang nhiều loại nội dung; `Content-Type` mô tả loại dữ liệu, chẳng hạn `application/json` hoặc `image/png`.

### Câu 10

Giả sử một ứng dụng cần lấy danh sách sản phẩm từ API. Cặp method và endpoint nào thể hiện rõ thao tác đọc danh sách?

A. `DELETE /products`  
B. `GET /products`  
C. `POST /products`  
D. `PATCH /products`  

**Đáp án:** B. **Giải thích:** GET thường dùng để đọc; DELETE yêu cầu xóa, POST thường gửi dữ liệu tạo mới, PATCH cập nhật một phần.

### Câu 11

`404 Not Found` thường cho biết điều gì?

A. Request đã tạo tài nguyên thành công.  
B. Client chưa gửi dữ liệu qua mạng.  
C. Server không tìm thấy tài nguyên được yêu cầu.  
D. Kết nối đã được mã hóa bằng TLS.  

**Đáp án:** C. **Giải thích:** 404 biểu thị không tìm thấy tài nguyên; mã này không nói rằng request chưa truyền hay kết nối đã được mã hóa.

### Câu 12

Đúng hay sai: Một trang web luôn chỉ cần một HTTP request duy nhất để hiển thị đầy đủ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trình duyệt thường gửi thêm request để tải CSS, JavaScript, ảnh hoặc dữ liệu khác.

### Câu 13

Đúng hay sai: IP hỗ trợ xác định nơi gửi và nơi nhận dữ liệu, còn TCP hỗ trợ truyền dữ liệu tin cậy và đúng thứ tự.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là cách phân biệt vai trò khái quát của IP và TCP trong bộ TCP/IP.

### Câu 14

Giả sử server API nhận `GET /products` và trả `200 OK` cùng JSON. Hãy nêu vai trò của request, status code và body trong tình huống này.

**Đáp án:** Request yêu cầu đọc danh sách sản phẩm. `200 OK` cho biết yêu cầu được xử lý thành công; body chứa dữ liệu JSON trả về.

### Câu 15

Hãy nêu hai lý do Internet có thể được gọi là phi tập trung và một lợi ích của đặc điểm đó.

**Đáp án:** Internet gồm nhiều mạng và tổ chức độc lập, không do một máy tính trung tâm duy nhất điều khiển. Nhiều tuyến có thể tham gia chuyển dữ liệu, giúp hệ thống linh hoạt và dễ mở rộng hơn.

## 9. Tóm tắt kiến thức

- Internet kết nối nhiều mạng và thiết bị; Web là một trong các dịch vụ chạy trên Internet.
- DNS giúp tìm IP từ tên miền; ISP cung cấp kết nối; router chuyển tiếp gói dữ liệu; server cung cấp dịch vụ.
- TCP/IP là bộ giao thức nền tảng; IP hỗ trợ địa chỉ và định tuyến, TCP hỗ trợ truyền dữ liệu tin cậy theo thứ tự.
- HTTP dùng mô hình client gửi request, server trả response; thông điệp có thể có method, headers, body và status code.
- HTTP stateless; cookie, session hoặc token hỗ trợ quản lý trạng thái giữa các request.
- HTTPS bảo vệ HTTP bằng TLS; HTTP có thể truyền HTML, JSON, ảnh, video và nhiều dạng dữ liệu khác.
- API kết hợp method với endpoint để mô tả thao tác client yêu cầu server thực hiện.

## 10. Bài học tiếp theo

Tiếp tục với [Domain name, IP address và cách phân giải tên miền](../03-dia-chi-va-ha-tang-web/01-domain-name-ip-address-va-cach-phan-giai-ten-mien.md) để tìm hiểu sâu hơn cách tên miền và địa chỉ IP liên hệ với nhau.
