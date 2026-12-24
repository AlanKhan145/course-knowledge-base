---
id: "backend--11"
title: "HTTP là gì và mô hình request-response"
description: "Giải thích HTTP điều phối giao tiếp giữa client và server, đọc được luồng request-response và phân biệt vai trò của HTTP với các lớp mạng khác."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "http", "request-response"]
objectives:
  - "Giải thích HTTP là gì và vì sao web cần giao thức chung."
  - "Mô tả được vai trò của client, server, request và response trong một lượt trao đổi."
  - "Phân biệt HTTP với Internet, TCP/IP và HTTPS ở mức khái quát."
  - "Vận dụng mô hình request-response để giải thích trình duyệt tải nội dung website."
prerequisites:
  - "Luồng truy cập website, TCP/IP và phân biệt Internet với Web"
assessment: true
---

# HTTP là gì và mô hình request-response
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích quy tắc để trình duyệt và server trao đổi dữ liệu trên web. Nắm được request-response giúp bạn hình dung điều gì xảy ra sau mỗi lần mở trang hoặc gọi API.

## 1. Tổng quan
Khi mở một website, trình duyệt cần gửi yêu cầu đến một máy chủ và nhận nội dung để hiển thị. Hai bên cần thống nhất cách diễn đạt yêu cầu, đóng gói dữ liệu và báo kết quả. **HTTP** là giao thức ứng dụng thường dùng để thực hiện việc đó. Bài này nối kiến thức về Internet, TCP/IP với phần cấu trúc request và response sẽ học tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích HTTP là gì và vì sao web cần giao thức chung.
- [ ] Mô tả được vai trò của client, server, request và response trong một lượt trao đổi.
- [ ] Phân biệt HTTP với Internet, TCP/IP và HTTPS ở mức khái quát.
- [ ] Vận dụng mô hình request-response để giải thích trình duyệt tải nội dung website.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Luồng truy cập website, TCP/IP và phân biệt Internet với Web](./02-luong-truy-cap-website-tcp-ip-va-phan-biet-internet.md). Hai điểm cần nhớ: Internet là hạ tầng kết nối các mạng và thiết bị; DNS giúp tìm địa chỉ IP tương ứng với tên miền. HTTP dựa trên kết nối mạng để giao tiếp ở mức ứng dụng, nên HTTP không thay thế Internet hay TCP/IP.

## 4. Thử đoán trước
1. Nếu trình duyệt và server tự dùng hai cách đóng gói yêu cầu khác nhau, điều gì có thể xảy ra?
2. Khi bạn mở trang chủ, bên nào khởi tạo trao đổi HTTP?
3. Server trả về HTML nghĩa là trình duyệt đã nhận được một trang hoàn chỉnh hay có thể còn cần tải thêm tài nguyên?

## 5. Kiến thức cốt lõi

### 5.1. HTTP là giao thức của web
HTTP là viết tắt của **Hypertext Transfer Protocol** (giao thức truyền tải siêu văn bản). “Hypertext” là văn bản có liên kết, chẳng hạn trang HTML có đường dẫn sang trang khác. “Transfer” là truyền dữ liệu từ nơi này đến nơi khác; “protocol” là tập hợp quy tắc để các bên giao tiếp.

Ban đầu, HTTP chủ yếu phục vụ việc truyền tài liệu siêu văn bản như HTML. Ngày nay, nội dung đi qua HTTP có thể là JSON, ảnh, video, tệp, CSS hoặc JavaScript. Khi bạn mở trang web, gửi biểu mẫu đăng nhập, tải ảnh hay gọi API, trình duyệt hoặc ứng dụng thường trao đổi qua HTTP hoặc HTTPS.

### 5.2. Client và server cần quy tắc chung
**Client** (máy khách) khởi tạo yêu cầu. Trong tình huống web thông thường, client là trình duyệt như Chrome, Edge hoặc Firefox; ứng dụng điện thoại cũng có thể làm client. **Server** (máy chủ) nhận yêu cầu, xử lý và gửi phản hồi. Server có thể cung cấp website hoặc dịch vụ web.

HTTP chuẩn hóa cách gửi yêu cầu, cách đóng gói dữ liệu, cách server trả lời, ý nghĩa của mã trạng thái và loại dữ liệu được truyền. Nếu không có quy ước chung, trình duyệt có thể không biết gửi theo kiểu nào, server không hiểu yêu cầu, dữ liệu phản hồi bị diễn giải sai và các bên không tương thích. Nhờ giao thức chung, nhiều trình duyệt có thể giao tiếp với nhiều server, còn website và API có một nền tảng trao đổi có quy củ.

### 5.3. HTTP trong luồng truy cập website
HTTP hoạt động ở tầng ứng dụng. Một lượt truy cập có thể đi qua nhiều khâu: trình duyệt tìm địa chỉ máy chủ bằng DNS, thiết bị thiết lập kết nối mạng, rồi trình duyệt gửi HTTP request. Server xử lý và gửi HTTP response; trình duyệt tiếp tục diễn giải dữ liệu và hiển thị nội dung.

| Thành phần | Vai trò khái quát |
|---|---|
| Internet | Hạ tầng kết nối các mạng và thiết bị |
| TCP/IP | Các giao thức hỗ trợ truyền dữ liệu qua mạng |
| HTTP | Quy tắc giao tiếp ứng dụng giữa client và server web |
| HTTPS | HTTP được bảo vệ bằng TLS khi truyền trên kết nối mạng |

Không phải mọi lượt trao đổi Internet đều dùng HTTP. Email hay các dịch vụ mạng khác có thể dùng giao thức ứng dụng khác. Cũng vậy, HTTP không tự tìm IP: đó là việc liên quan đến DNS; HTTP tập trung vào cách client và server web trao đổi sau khi có thể kết nối.

### 5.4. Mô hình request-response
**Request** (yêu cầu) là thông điệp client gửi đến server để xin tài nguyên hoặc yêu cầu dịch vụ. **Response** (phản hồi) là thông điệp server gửi lại sau khi nhận và xử lý yêu cầu. Đây là vòng trao đổi cốt lõi của HTTP.

```mermaid
flowchart LR
    A["Client tạo yêu cầu"] --> B["HTTP request"]
    B --> C["Server nhận và xử lý"]
    C --> D["HTTP response"]
    D --> E["Client đọc dữ liệu"]
```

Ví dụ minh họa: khi trình duyệt xin trang chủ, request có thể dùng phương thức `GET`, nhắm tới đường dẫn `/` trên máy chủ `example.com`. Server có thể trả trạng thái `200 OK`, thông báo loại nội dung là `text/html` và gửi phần thân chứa HTML. `200 OK` biểu thị kết quả thành công trong ví dụ này; mã trạng thái là một phần của cách server báo kết quả.

Một response không nhất thiết chỉ có HTML. Với một API, phần thân có thể là JSON; với yêu cầu ảnh, phần thân có thể chứa dữ liệu ảnh. Cấu trúc chi tiết của các thông điệp sẽ được phân tích ở bài kế tiếp.

### 5.5. HTTP không giữ trạng thái hội thoại mặc định
HTTP thường được mô tả là **stateless protocol** (giao thức không trạng thái): mỗi request được xử lý như một yêu cầu riêng, và bản thân giao thức không tự ghi nhớ request trước để hiểu request sau. Điều này không có nghĩa website không thể đăng nhập hoặc lưu giỏ hàng. Ứng dụng có thể dùng cookie, mã phiên hoặc token để gửi thông tin nhận diện trong các request tiếp theo; phần quản lý trạng thái do cơ chế ứng dụng bổ sung.

### 5.6. HTTP và HTTPS, các phiên bản
**HTTPS** (HTTP Secure) là HTTP được bảo vệ bằng TLS, giúp mã hóa và kiểm tra tính toàn vẹn dữ liệu trên đường truyền, đồng thời xác thực server thông qua chứng chỉ phù hợp. HTTPS không phải một giao thức ứng dụng hoàn toàn khác với mục tiêu giao tiếp request-response; nó bổ sung lớp bảo vệ cho trao đổi HTTP.

HTTP/1.1, HTTP/2 và HTTP/3 là các phiên bản có cách vận chuyển và hiệu quả khác nhau. HTTP/2 hỗ trợ ghép nhiều luồng trao đổi trên một kết nối; HTTP/3 dùng QUIC thay cho TCP ở tầng vận chuyển. Cả ba vẫn phục vụ mô hình request-response và dùng các khái niệm HTTP như phương thức, trạng thái, header và nội dung. Bài này chỉ cần nhận biết tên và ý tưởng chung; so sánh sâu hơn thuộc phần tiếp theo.

## 6. Giải thích chi tiết
Mô hình request-response giúp chia trách nhiệm rõ ràng. Client mô tả mình cần gì; server quyết định cách xử lý dựa trên tài nguyên, dữ liệu và quy tắc của ứng dụng; response chuyển kết quả về. Client thường không trực tiếp truy cập cơ sở dữ liệu của server. Nó gửi yêu cầu đến giao diện web hoặc API mà server cung cấp.

> [!TIP] Hình dung một lượt
> Hãy lần theo ba câu hỏi: ai gửi request, server làm gì với request, và response báo hoặc mang dữ liệu gì về. Cách này hữu ích khi đọc log hoặc quan sát request trong công cụ trình duyệt.

HTTP cũng đặt ra ngôn ngữ chung cho kết quả. Server có thể báo yêu cầu thành công, cần chuyển hướng, không tìm thấy tài nguyên hoặc gặp lỗi. Mã trạng thái cho client biết kết quả ở mức khái quát, còn header và phần thân có thể cung cấp thêm thông tin. Ý nghĩa cụ thể của từng thành phần sẽ rõ hơn khi học cấu trúc thông điệp.

Một request có thể yêu cầu lấy tài nguyên, nhưng không phải mọi hoạt động đều chỉ là “tải trang”. Gửi thông tin đăng nhập hay tạo đơn hàng cũng có thể được biểu diễn bằng request tới server. Server kiểm tra dữ liệu và quyền, thực hiện xử lý phù hợp rồi trả response. HTTP cung cấp hình thức trao đổi; nghiệp vụ cụ thể do ứng dụng backend quyết định.

> [!WARNING] Không đồng nhất
> HTTP không phải toàn bộ Internet và không tự đảm bảo dữ liệu được bảo mật. HTTP là giao thức ứng dụng; HTTPS bổ sung bảo vệ TLS cho dữ liệu trên đường truyền. Một trang dùng HTTPS vẫn cần ứng dụng xử lý xác thực, phân quyền và dữ liệu đúng cách.

Tính stateless có ích vì server không bắt buộc phải giữ ngữ cảnh giao tiếp riêng cho từng client chỉ để diễn giải từng request. Tuy vậy, nếu ứng dụng cần nhớ người dùng đã đăng nhập, nó phải đưa thông tin trạng thái vào mỗi lượt phù hợp hoặc lưu trạng thái ở cơ chế khác. Cookie, session và token thường tham gia việc này; chúng không làm thay đổi định nghĩa rằng HTTP tự thân không ghi nhớ request trước.

> [!NOTE] Phạm vi bài
> DNS, kết nối mạng và việc truyền dữ liệu là các phần khác nhau trong luồng truy cập. HTTP bắt đầu đóng vai trò ở tầng ứng dụng khi client gửi thông điệp theo quy tắc HTTP đến server.

## 7. Ví dụ minh họa
Giả sử bạn nhập `tên miền example.com` vào trình duyệt và muốn xem trang chủ. Hãy lần theo từng bước:

1. Trình duyệt cần tìm máy chủ tương ứng với tên miền, nên hệ thống có thể hỏi DNS để nhận địa chỉ IP. HTTP không đảm nhiệm bước phân giải tên miền.
2. Thiết bị thiết lập kết nối mạng tới server. HTTP sẽ được dùng ở tầng ứng dụng sau khi có đường truyền phù hợp; với địa chỉ HTTPS, kết nối được bảo vệ bằng TLS.
3. Trình duyệt tạo request xin tài nguyên trang chủ. Một dạng minh họa rút gọn là `GET / HTTP/1.1` kèm thông tin host `example.com`. `GET` biểu thị ý định lấy tài nguyên, `/` là đường dẫn gốc.
4. Server nhận request và chọn cách xử lý. Nếu có thể phục vụ trang, server gửi response gồm dòng trạng thái, thông tin loại nội dung và dữ liệu HTML.
5. Trình duyệt đọc response, phân tích HTML và hiển thị nội dung. HTML có thể tham chiếu CSS, JavaScript hoặc ảnh, nên trình duyệt có thể gửi thêm request cho các tài nguyên đó.

Lý do phân chia như vậy là mỗi thành phần có nhiệm vụ riêng: DNS tìm địa chỉ, kết nối mạng vận chuyển dữ liệu, HTTP định dạng cuộc trao đổi, còn trình duyệt diễn giải phản hồi. Mô hình nhà hàng cũng gợi ý đúng trình tự: khách gọi món (client gửi request), nhà bếp nhận và xử lý (server), món được mang ra (response). Phép so sánh dừng ở đó; server web không nhất thiết xử lý tuần tự như nhà bếp và một trang có thể cần nhiều lượt trao đổi.

## 8. Thực hành
Giả sử một trình duyệt cần tải trang hồ sơ người dùng từ server. Hãy tự mô tả một lượt trao đổi mà không cần viết cú pháp HTTP đầy đủ.

- [ ] Ghi rõ client là thành phần nào và server là thành phần nào.
- [ ] Nêu client muốn xin tài nguyên hoặc dịch vụ gì.
- [ ] Mô tả server nhận, xử lý và trả response ra sao.
- [ ] Nêu một loại dữ liệu response có thể chứa và việc client làm tiếp theo.
- [ ] Chỉ ra một việc thuộc DNS hoặc kết nối mạng, không phải nhiệm vụ chính của HTTP.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trình duyệt là client, còn dịch vụ web trên máy chủ là server. Trình duyệt gửi request xin dữ liệu hồ sơ; server tiếp nhận và xử lý yêu cầu theo quy tắc của ứng dụng, sau đó gửi response có trạng thái và dữ liệu, chẳng hạn JSON. Trình duyệt đọc dữ liệu để hiển thị giao diện hồ sơ. Việc tìm địa chỉ IP từ tên miền thuộc DNS, còn HTTP quy định cách trao đổi thông điệp ở tầng ứng dụng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm HTTP với Internet** — Internet là hạ tầng kết nối; HTTP là giao thức ứng dụng dùng trong nhiều trao đổi web.
- **Nhầm HTTP với TCP/IP** — HTTP quy định nội dung và quy tắc giao tiếp ứng dụng; TCP/IP hỗ trợ truyền dữ liệu qua mạng.
- **Nhầm request với response** — client gửi request trước; server gửi response sau khi nhận và xử lý.
- **Nhầm stateless với không thể đăng nhập** — HTTP không tự nhớ yêu cầu trước, nhưng ứng dụng có thể dùng cookie, session hoặc token để duy trì trạng thái người dùng.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:

1. HTTP viết tắt của cụm từ nào và cụm từ đó nói lên điều gì?
2. Vì sao trình duyệt và server cần một giao thức chung?
3. Một request và response đi qua những vai trò nào?
4. HTTP stateless có nghĩa gì, và ứng dụng có thể duy trì đăng nhập bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1
HTTP là viết tắt của cụm từ nào?

A. Hypertext Transfer Protocol  
B. Host Transmission Program  
C. Hyperlink Text Process  
D. High Transfer Platform  

**Đáp án:** A. **Giải thích:** HTTP là viết tắt của Hypertext Transfer Protocol, tức giao thức truyền tải siêu văn bản.

### Câu 2
Vai trò chính của HTTP trong giao tiếp web là gì?

A. Cấp phát địa chỉ IP cho mọi máy khách và máy chủ trên Internet.  
B. Quy định cách client và server trao đổi yêu cầu, phản hồi và dữ liệu ở tầng ứng dụng.  
C. Lưu toàn bộ dữ liệu website vào bộ nhớ của trình duyệt.  
D. Thay DNS tìm tên miền và chuyển thành địa chỉ máy chủ.  

**Đáp án:** B. **Giải thích:** HTTP chuẩn hóa giao tiếp ứng dụng giữa client và server; IP, lưu dữ liệu và phân giải tên miền thuộc nhiệm vụ khác.

### Câu 3
Trong mô hình HTTP request-response thông thường, điều gì xảy ra trước?

A. Server trả HTML rồi client mới nghĩ ra tài nguyên cần xin.  
B. DNS gửi response HTTP trực tiếp đến trình duyệt.  
C. Client gửi request và server tiếp nhận để xử lý.  
D. Trình duyệt hiển thị nội dung trước khi có dữ liệu.  

**Đáp án:** C. **Giải thích:** Client khởi tạo request; server nhận và xử lý trước khi gửi response.

### Câu 4
Những phát biểu nào mô tả đúng HTTP? (chọn nhiều)

A. HTTP có thể được dùng để truyền JSON, ảnh và tệp, không chỉ HTML.  
B. HTTP tự thực hiện phân giải mọi tên miền thành địa chỉ IP.  
C. HTTP định nghĩa cách client gửi yêu cầu và server phản hồi theo quy ước.  
D. HTTP bảo đảm mọi dữ liệu truyền đi đều được mã hóa.  

**Đáp án:** A, C. **Giải thích:** HTTP truyền được nhiều loại dữ liệu và chuẩn hóa trao đổi request-response. DNS phân giải tên miền; bảo vệ mã hóa cần HTTPS/TLS.

### Câu 5
Đúng hay sai: Vì HTTP là stateless, ứng dụng web không thể duy trì trạng thái đăng nhập qua nhiều request.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** HTTP tự thân không nhớ request trước, nhưng ứng dụng có thể dùng cookie, session hoặc token để nhận diện người dùng ở request sau.

### Câu 6
Phát biểu nào phân biệt đúng HTTP và HTTPS?

A. HTTPS là giao thức chỉ truyền HTML, còn HTTP chỉ truyền JSON.  
B. HTTPS bỏ mô hình request-response và thay bằng mô hình truyền tệp.  
C. HTTP luôn mã hóa dữ liệu, còn HTTPS tắt việc mã hóa để tăng tốc.  
D. HTTPS dùng HTTP cùng lớp bảo vệ TLS cho dữ liệu trên đường truyền.  

**Đáp án:** D. **Giải thích:** HTTPS bảo vệ trao đổi HTTP bằng TLS; cả hai vẫn có thể dùng mô hình request-response và truyền nhiều loại nội dung.

### Câu 7
Vì sao cần giao thức chung giữa trình duyệt và server? **Trả lời ngắn.**

**Đáp án:** Giao thức chung giúp hai bên hiểu cách gửi yêu cầu, cách diễn giải phản hồi và loại dữ liệu được trao đổi. Nhờ vậy, các trình duyệt và server khác nhau có thể tương thích khi xây dựng website và API.

## 12. Tóm tắt kiến thức
- HTTP là viết tắt của Hypertext Transfer Protocol, giao thức truyền tải siêu văn bản dùng cho giao tiếp web ở tầng ứng dụng.
- Client khởi tạo request; server nhận, xử lý và gửi response có trạng thái cùng dữ liệu phù hợp.
- HTTP tạo quy ước chung cho cách trao đổi; Internet và TCP/IP cung cấp hạ tầng và hỗ trợ truyền dữ liệu.
- HTTP thường stateless; ứng dụng có thể bổ sung cookie, session hoặc token để duy trì trạng thái.
- HTTPS bảo vệ HTTP bằng TLS; HTTP/1.1, HTTP/2 và HTTP/3 khác nhau về cách vận chuyển nhưng vẫn phục vụ giao tiếp HTTP.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Tên khái niệm nên tự đọc thêm: HTTP Semantics; TLS; QUIC; DNS; cookie và session.

## 14. Bài học tiếp theo
Học [Cấu trúc HTTP request và response](./04-cau-truc-http-request-va-response.md) để nhận diện từng phần của request và response mà client, server trao đổi.
