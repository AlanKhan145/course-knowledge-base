---
id: "backend--13"
title: "Stateless, HTTPS, phiên bản HTTP và dữ liệu truyền qua HTTP"
description: "Giải thích cách HTTP xử lý request độc lập, bảo vệ truyền tải bằng HTTPS, phân biệt các phiên bản HTTP và nhận diện dữ liệu web được gửi qua giao thức."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "http", "https"]
objectives:
  - "Giải thích tính stateless của HTTP và cách cookie, session hoặc token hỗ trợ trạng thái đăng nhập."
  - "So sánh HTTP với HTTPS và nêu vai trò của TLS trong bảo vệ dữ liệu truyền tải."
  - "So sánh khái quát HTTP/1.1, HTTP/2 và HTTP/3."
  - "Nhận diện các loại dữ liệu HTTP có thể truyền và mô tả luồng tải một trang web."
prerequisites:
  - "Cấu trúc HTTP request và response"
assessment: true
---

# Stateless, HTTPS, phiên bản HTTP và dữ liệu truyền qua HTTP

> [!SUMMARY] Tóm tắt nhanh
> HTTP xử lý mỗi request độc lập, nhưng ứng dụng có thể bổ sung cơ chế nhận diện người dùng. HTTPS bảo vệ dữ liệu trên đường truyền; các phiên bản HTTP và kiểu dữ liệu khác nhau giúp web, API trao đổi hiệu quả nhiều loại nội dung.

## 1. Tổng quan

Sau khi đã biết một request và response gồm những phần nào, ta cần hiểu cách chúng vận hành qua nhiều lần trao đổi. HTTP có tính stateless: server không tự nhớ request trước chỉ vì chúng đến từ cùng client. Trong thực tế, đăng nhập, tải trang và gọi API đều dựa trên HTTP hoặc HTTPS, thường kèm cơ chế quản lý trạng thái và định dạng dữ liệu. Bài này nối kiến thức về cấu trúc message với bài thiết kế API tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích tính stateless của HTTP và cách cookie, session hoặc token hỗ trợ trạng thái đăng nhập.
- [ ] So sánh HTTP với HTTPS và nêu vai trò của TLS trong bảo vệ dữ liệu truyền tải.
- [ ] So sánh khái quát HTTP/1.1, HTTP/2 và HTTP/3.
- [ ] Nhận diện các loại dữ liệu HTTP có thể truyền và mô tả luồng tải một trang web.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Cấu trúc HTTP request và response](./04-cau-truc-http-request-va-response.md). Cần nhớ rằng request có thể chứa method, header và body; response có status code, header và nội dung. HTTP là giao thức ở tầng ứng dụng: nó quy định cách các bên tạo và hiểu message, chứ không mô tả đường đi vật lý của tín hiệu trong mạng.

## 4. Thử đoán trước

1. Nếu bạn đăng nhập bằng một request rồi gọi API hồ sơ bằng request khác, server dựa vào đâu để nhận ra bạn?
2. HTTPS có thay HTTP bằng một giao thức ứng dụng hoàn toàn khác không?
3. Khi một trang có HTML, CSS, JavaScript và ảnh, trình duyệt cần bao nhiêu request?

## 5. Kiến thức cốt lõi

### 5.1. HTTP stateless nghĩa là gì?

**Stateless** (không lưu trạng thái giữa các request) nghĩa là mỗi request được xử lý như một lần trao đổi độc lập. Server không tự động ghi nhớ request trước chỉ vì chúng cùng đến từ một client. Vì vậy, request lấy hồ sơ không mặc nhiên biết request đăng nhập đã thành công.

Nếu ứng dụng cần nhận diện người dùng, nó phải mang thông tin cần thiết qua cơ chế bổ sung như **cookie** (dữ liệu nhỏ trình duyệt lưu và gửi lại), **session** (trạng thái đăng nhập do ứng dụng quản lý, thường được tham chiếu bằng mã phiên), **token** (chuỗi thông tin xác thực) hoặc **JWT** (một dạng token có cấu trúc). HTTP vẫn stateless; cơ chế ứng dụng giúp các request liên hệ với cùng một người dùng.

### 5.2. HTTP quy định điều gì?

**HTTP** (Hypertext Transfer Protocol, giao thức truyền tải siêu văn bản) quy định cách tạo request và response, ý nghĩa của method, status code, header và cách mô tả nội dung. Nhờ có quy ước chung, trình duyệt hiểu server, server hiểu trình duyệt, API hiểu client và client hiểu API. HTTP không quyết định dữ liệu đi qua cáp, sóng hay thiết bị mạng nào; phần hạ tầng mạng thuộc các lớp và giao thức khác.

### 5.3. HTTP và HTTPS

**HTTPS** (HTTP được bảo vệ bằng TLS) là HTTP chạy qua một kênh truyền tải được mã hóa. Tài liệu cũ thường viết “SSL/TLS”; SSL là tên công nghệ tiền nhiệm đã lỗi thời, còn các triển khai hiện đại dùng TLS. TLS giúp hạn chế việc người ngoài đọc hoặc sửa dữ liệu trên đường truyền, đồng thời hỗ trợ xác minh server thông qua chứng chỉ.

| Đặc điểm | HTTP | HTTPS |
|---|---|---|
| Mã hóa trên đường truyền | Không có mặc định | Có TLS |
| Rủi ro nghe lén nội dung | Cao hơn trên mạng không tin cậy | Giảm đáng kể nhờ mã hóa |
| Xác minh server | Không qua TLS | TLS kiểm tra chứng chỉ server |
| Ví dụ dữ liệu cần bảo vệ | Mọi nội dung truyền đi | Mật khẩu, token, dữ liệu cá nhân, thanh toán |

### 5.4. Các phiên bản HTTP phổ biến

| Phiên bản | Đặc điểm nhập môn | Hình dung |
|---|---|---|
| HTTP/1.1 | Phổ biến lâu đời; hỗ trợ giữ kết nối mở để trao đổi tiếp, nhưng cách truyền có hạn chế khi có nhiều tài nguyên | Nhiều chuyến trao đổi theo kiểu truyền thống |
| HTTP/2 | Cho phép nhiều luồng request/response đồng thời trên cùng kết nối, giảm một số tình huống phải chờ tuần tự | Nhiều luồng cùng chia sẻ một kết nối |
| HTTP/3 | Tiếp tục tối ưu độ trễ và hoạt động trong môi trường mạng hiện đại; dựa trên QUIC thay cho TCP ở tầng truyền tải | Thiết kế lại cách truyền để phản ứng tốt hơn với một số thay đổi mạng |

Có thể nhớ ngắn gọn: HTTP/1.1 là nền tảng lâu đời; HTTP/2 cải thiện truyền đồng thời; HTTP/3 tiếp tục tối ưu. Hiệu năng thực tế còn tùy mạng, server, trình duyệt và nội dung.

### 5.5. HTTP truyền được những dữ liệu nào?

HTTP có thể truyền HTML, CSS, JavaScript, JSON, XML, ảnh PNG/JPG/SVG, video, PDF và tệp tải xuống. Header **Content-Type** cho biết kiểu nội dung, chẳng hạn `text/html`, `application/json`, `image/png` hoặc `application/pdf`. Request cũng có thể dùng header **Accept** để nêu loại nội dung client mong muốn.

Website truyền thống thường nhận HTML để trình duyệt render. API hiện đại thường trả JSON để website React hoặc ứng dụng Flutter dựng giao diện từ dữ liệu. HTTP vì thế vừa phục vụ trang web vừa làm nền cho giao tiếp API.

### 5.6. Một trang web tạo ra nhiều request

Khi mở một trang, trình duyệt có thể nhận HTML trước, rồi đọc các tham chiếu đến CSS, JavaScript và ảnh để gửi request tiếp. Trình duyệt ghép các tài nguyên đó để hiển thị trang. Sơ đồ sau biểu diễn luồng tổng quát:

```mermaid
flowchart TD
  A["Người dùng mở trang"] --> B["Trình duyệt hỏi DNS"]
  B --> C["Kết nối tới server"]
  C --> D["Thiết lập TLS nếu dùng HTTPS"]
  D --> E["Gửi HTTP request"]
  E --> F["Server xử lý và trả response"]
  F --> G["Trình duyệt đọc HTML"]
  G --> H["Gửi request lấy CSS JS ảnh"]
  H --> I["Hiển thị trang hoàn chỉnh"]
```

## 6. Giải thích chi tiết

Tính stateless thường đơn giản hóa cách server xử lý từng request và hỗ trợ mở rộng hệ thống. Server không cần mặc định giữ một bản ghi nhớ lớn cho mọi kết nối đang hoạt động. Tuy nhiên, ứng dụng có thể cần trạng thái đăng nhập, giỏ hàng hoặc lựa chọn của người dùng. Khi đó, cookie có thể gửi mã phiên; server dùng mã đó tra session; hoặc client gửi token trong header `Authorization`. Dù cơ chế nào được chọn, mỗi request vẫn cần mang thông tin nhận diện cần thiết.

> [!TIP] Theo dấu xác thực
> Khi xem một request API, hãy kiểm tra header `Authorization` hoặc cookie. Nếu không có thông tin xác thực phù hợp, server thường không thể suy ra danh tính chỉ từ request đăng nhập trước đó.

HTTPS bảo vệ dữ liệu trên đường truyền giữa các đầu cuối kết nối. Hình ảnh dễ nhớ là HTTP giống gửi bưu thiếp, còn HTTPS giống thư trong phong bì niêm phong: người chuyển tiếp khó đọc nội dung. Tuy vậy, HTTPS không tự chứng minh rằng website đáng tin về nội dung, không bảo vệ máy người dùng khỏi mã độc và không thay thế kiểm tra quyền truy cập trong ứng dụng.

> [!WARNING] TLS không thay quyền
> Kênh HTTPS mã hóa dữ liệu khi truyền, nhưng server vẫn phải kiểm tra danh tính và quyền của người dùng. Một API sai quyền vẫn có thể tiết lộ dữ liệu qua HTTPS.

HTTP/2 và HTTP/3 tập trung cải thiện cách truyền, không thay đổi ý tưởng cơ bản rằng client gửi request và server trả response. Chúng không khiến nội dung HTML tự nhanh hơn trong mọi trường hợp. Trang có thể vẫn chậm do server xử lý lâu, tệp lớn, mạng yếu hoặc quá nhiều tài nguyên.

> [!NOTE] Content-Type và Accept
> `Content-Type` mô tả kiểu dữ liệu đang được gửi trong message. `Accept` thể hiện kiểu dữ liệu client có thể nhận hoặc ưu tiên. Ví dụ API trả JSON thường đặt `Content-Type: application/json` trong response.

## 7. Ví dụ minh họa

Giả sử Lan mở trang sản phẩm của cửa hàng shop.com qua HTTPS, tại đường dẫn `/products`.

1. Trình duyệt hỏi DNS để tìm địa chỉ IP của `shop.com`, rồi thiết lập kết nối tới server.
2. Vì địa chỉ dùng HTTPS, hai bên thiết lập kênh TLS và trình duyệt kiểm tra chứng chỉ server.
3. Trình duyệt gửi `GET /products` với `Accept: text/html`. Server xử lý rồi trả `200 OK`, `Content-Type: text/html` cùng HTML.
4. HTML tham chiếu đến `styles/main.css`, `scripts/app.js` và `images/product-1.jpg`. Trình duyệt gửi request riêng để lấy từng tài nguyên.
5. Server trả CSS, JavaScript và ảnh với kiểu nội dung phù hợp. Trình duyệt đọc và render chúng cùng HTML.
6. Nếu Lan đăng nhập trước đó, request trang hồ sơ tiếp theo cần gửi cookie phiên hoặc token. Server không tự nhớ thao tác đăng nhập nếu không có cơ chế này.

Kết quả là một trang nhìn như một đơn vị nhưng có thể được tạo từ nhiều request. Nếu API sản phẩm thay HTML bằng JSON, frontend sẽ nhận dữ liệu JSON rồi tự dựng phần giao diện sản phẩm.

## 8. Thực hành

**Đề bài:** Một ứng dụng có endpoint đăng nhập và endpoint xem hồ sơ. Hãy viết một mô tả ngắn cho luồng đăng nhập, request xem hồ sơ, bảo vệ dữ liệu truyền tải và cách trình duyệt tải thêm tài nguyên giao diện. Checklist dưới đây giúp tự kiểm tra.

- [ ] Nêu rõ vì sao request xem hồ sơ không tự biết kết quả đăng nhập.
- [ ] Chọn cookie/session hoặc token để gửi thông tin xác thực cho request hồ sơ.
- [ ] Giải thích HTTPS bảo vệ dữ liệu nào trên đường truyền.
- [ ] Kể tên ít nhất hai kiểu nội dung HTTP có thể trả về.
- [ ] Mô tả việc trình duyệt gửi request riêng cho CSS, JavaScript hoặc ảnh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Request đăng nhập gửi thông tin xác thực qua HTTPS. Sau khi xác thực thành công, server có thể cấp cookie chứa mã session hoặc trả token. Request xem hồ sơ phải gửi cookie hoặc token phù hợp; HTTP không tự nhớ request đăng nhập. Server trả hồ sơ, chẳng hạn JSON với `Content-Type: application/json`. Trình duyệt có thể tiếp tục gửi request lấy CSS, JavaScript và ảnh để hoàn thiện giao diện. HTTPS mã hóa dữ liệu trên đường truyền và hỗ trợ xác minh server.

</details>

## 9. Những lỗi thường gặp

- **Nhầm HTTP với Internet** — Internet là hạ tầng mạng toàn cầu; HTTP là giao thức ứng dụng chạy trên hạ tầng đó.
- **Nhầm stateless với không thể đăng nhập** — HTTP không tự lưu trạng thái; cookie, session hoặc token cho phép ứng dụng nhận diện người dùng qua request.
- **Nhầm HTTPS là bảo đảm an toàn tuyệt đối** — TLS bảo vệ truyền tải và hỗ trợ xác minh server; ứng dụng vẫn phải xác thực, phân quyền và bảo vệ dữ liệu.
- **Nhầm HTTP chỉ truyền HTML** — HTTP truyền được JSON, CSS, JavaScript, ảnh, video và tệp khác, tùy kiểu nội dung được khai báo.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích stateless bằng tình huống đăng nhập rồi xem hồ sơ.
2. Hãy mô tả HTTPS bảo vệ request như thế nào và giới hạn của sự bảo vệ đó.
3. Hãy so sánh ngắn gọn HTTP/1.1, HTTP/2 và HTTP/3.
4. Hãy giải thích vì sao trình duyệt có thể gửi nhiều request khi mở một trang.

## 11. Câu hỏi ôn tập

### Câu 1

HTTP stateless có nghĩa gì?

A. Server không tự nhớ request trước giữa các lần trao đổi.  
B. Server không thể xử lý nhiều request từ cùng một client.  
C. HTTP chỉ dùng một request cho mỗi trang web.  
D. Trình duyệt không thể gửi thông tin xác thực lên server.  

**Đáp án:** A. **Giải thích:** Mỗi request độc lập theo bản chất HTTP; ứng dụng cần cơ chế bổ sung nếu muốn liên hệ các request.

### Câu 2

Cách nào giúp server liên hệ request xem hồ sơ với phiên đăng nhập?

A. Đổi status code của request trước thành `200`.  
B. Gửi cookie phiên hoặc token trong request xem hồ sơ.  
C. Thêm HTML vào header `Host` của request.  
D. Mở thêm một tab trình duyệt rồi gọi endpoint.  

**Đáp án:** B. **Giải thích:** Request cần mang thông tin phiên hoặc xác thực; các thay đổi khác không tạo ra trạng thái đăng nhập.

### Câu 3

Điểm khác biệt phù hợp nhất giữa HTTP và HTTPS là gì?

A. HTTP chỉ gửi văn bản, còn HTTPS chỉ gửi ảnh và tệp.  
B. HTTPS bỏ mô hình request-response để dùng mô hình truyền tệp.  
C. HTTPS dùng TLS để bảo vệ dữ liệu trên đường truyền.  
D. HTTP chạy trên Internet, còn HTTPS chỉ chạy trong mạng nội bộ.  

**Đáp án:** C. **Giải thích:** HTTPS là HTTP được bảo vệ bằng TLS; cả hai vẫn dùng mô hình giao tiếp request-response.

### Câu 4

Đúng hay sai: Nhận định sau đúng hay sai: HTTPS tự động bảo đảm mọi thao tác phân quyền của ứng dụng đều chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** TLS bảo vệ kênh truyền và hỗ trợ xác minh server, nhưng ứng dụng vẫn phải kiểm tra quyền truy cập.

### Câu 5

Những nhận định nào đúng về dữ liệu HTTP? (chọn nhiều)

A. HTTP có thể truyền JSON và ảnh.  
B. `Content-Type` mô tả kiểu nội dung của message.  
C. HTTP chỉ truyền HTML cho trình duyệt.  
D. PDF và video không thể được truyền qua HTTP.  

**Đáp án:** A, B. **Giải thích:** HTTP truyền nhiều loại nội dung; `Content-Type` mô tả loại dữ liệu. HTML không phải loại duy nhất.

### Câu 6

Đặc điểm nào gắn với HTTP/2?

A. Bắt buộc mỗi tệp web phải dùng một kết nối vật lý riêng.  
B. Thay HTML bằng JSON làm định dạng phản hồi mặc định.  
C. Chỉ hoạt động khi request không có header.  
D. Hỗ trợ nhiều luồng request/response đồng thời trên một kết nối.  

**Đáp án:** D. **Giải thích:** HTTP/2 cải thiện truyền đồng thời trên cùng một kết nối; nó không quy định ứng dụng chỉ dùng một định dạng nội dung.

### Câu 7

Vì sao trình duyệt có thể gửi nhiều request để dựng một trang web?

**Đáp án:** HTML có thể tham chiếu đến CSS, JavaScript và ảnh; trình duyệt cần gửi request lấy từng tài nguyên rồi kết hợp chúng khi hiển thị trang.

## 12. Tóm tắt kiến thức

- HTTP là giao thức ứng dụng quy định request, response, method, status code, header và cách mô tả nội dung.
- HTTP stateless; cookie, session, token hoặc JWT giúp ứng dụng nhận diện trạng thái giữa các request.
- HTTPS dùng TLS để mã hóa truyền tải và hỗ trợ xác minh server, nhưng không thay thế xác thực hay phân quyền.
- HTTP/1.1 phổ biến lâu đời, HTTP/2 hỗ trợ truyền đồng thời hiệu quả hơn, HTTP/3 tiếp tục tối ưu truyền tải và độ trễ.
- HTTP truyền nhiều kiểu dữ liệu; một trang có thể cần nhiều request để lấy HTML, CSS, JavaScript và ảnh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Các khái niệm nên tự đọc thêm: HTTP semantics, TLS, QUIC, Content-Type, cookie và session.

## 14. Bài học tiếp theo

Học [Thiết kế API web cơ bản](./06-thiet-ke-api-web-co-ban.md) để vận dụng request, response, xác thực và dữ liệu HTTP vào cách tổ chức endpoint API.
