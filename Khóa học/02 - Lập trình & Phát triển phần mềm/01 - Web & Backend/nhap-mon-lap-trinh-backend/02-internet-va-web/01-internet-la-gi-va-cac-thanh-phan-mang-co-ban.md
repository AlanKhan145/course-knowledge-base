---
id: "backend--09"
title: "Internet là gì và các thành phần mạng cơ bản"
description: "Giải thích Internet và mô tả vai trò của các thành phần giúp dữ liệu đi giữa thiết bị và dịch vụ."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "internet", "mang-may-tinh"]
objectives:
  - "Giải thích Internet là mạng lưới toàn cầu kết nối nhiều mạng và thiết bị."
  - "Liệt kê và mô tả vai trò của thiết bị đầu cuối, server, IP, domain, DNS, ISP và router."
  - "So sánh vai trò của IP và TCP trong bộ giao thức TCP/IP."
  - "Vận dụng mô hình gói dữ liệu để giải thích một tình huống truy cập dịch vụ trực tuyến."
prerequisites:
  - "Ôn tập: Backend và kiến trúc ứng dụng"
assessment: true
---

# Internet là gì và các thành phần mạng cơ bản
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích những thành phần phối hợp để thiết bị trao đổi dữ liệu qua Internet. Hiểu chúng giúp bạn theo dõi request từ máy người dùng tới dịch vụ backend và chuẩn bị học luồng truy cập website, TCP/IP.

## 1. Tổng quan
Khi mở một website, thiết bị của bạn phải tìm đúng máy chủ và gửi dữ liệu qua nhiều mạng. Quá trình đó dựa vào địa chỉ, thiết bị định tuyến và các quy tắc giao tiếp chung. Internet là nền tảng kết nối các hệ thống số trên phạm vi toàn cầu; Web chỉ là một trong nhiều dịch vụ chạy trên nền tảng ấy. Bài này nằm sau phần nhập môn backend và đặt nền móng cho các bài về luồng truy cập website, HTTP, domain và DNS.

## 2. Mục tiêu học tập
- [ ] Giải thích Internet là mạng lưới toàn cầu kết nối nhiều mạng và thiết bị.
- [ ] Liệt kê và mô tả vai trò của thiết bị đầu cuối, server, IP, domain, DNS, ISP và router.
- [ ] So sánh vai trò của IP và TCP trong bộ giao thức TCP/IP.
- [ ] Vận dụng mô hình gói dữ liệu để giải thích một tình huống truy cập dịch vụ trực tuyến.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ nội dung của [Ôn tập: Backend và kiến trúc ứng dụng](../01-nen-tang-backend/08-on-tap-backend-va-kien-truc-ung-dung.md), nhất là việc backend nhận yêu cầu, xử lý và trả phản hồi. Hai khái niệm cần nhớ là **client** (thiết bị hoặc chương trình yêu cầu dịch vụ) và **server** (hệ thống cung cấp dịch vụ). Một điện thoại có thể là client khi gọi API; một máy chủ có thể phục vụ nhiều client.

## 4. Thử đoán trước
1. Khi nhập tên website, vì sao máy tính cần tra cứu thêm một thông tin khác trước khi gửi dữ liệu?
2. Nếu dữ liệu phải qua nhiều mạng, thiết bị nào giúp chọn chặng tiếp theo?
3. Nếu một phần dữ liệu TCP bị thiếu, giao thức có thể làm gì?

## 5. Kiến thức cốt lõi

### 5.1. Internet là mạng của nhiều mạng
**Internet** là mạng lưới toàn cầu gồm nhiều mạng máy tính được kết nối với nhau. Nó không phải một thiết bị duy nhất hay một địa điểm cụ thể. Máy tính cá nhân, điện thoại, server, router, switch, thiết bị IoT và hệ thống trung tâm dữ liệu đều có thể tham gia vào các mạng kết nối đó.

Các thiết bị giao tiếp nhờ những quy tắc chung, trong đó **TCP/IP** là bộ giao thức nền tảng. Hãy hình dung Internet như hệ thống giao thông: mạng là các khu vực đường sá, router là điểm điều phối, còn dữ liệu được chia thành các kiện nhỏ để đi qua các chặng.

### 5.2. Internet phục vụ nhiều hoạt động
Internet cho phép thiết bị trao đổi dữ liệu để truy cập website, gửi email, gọi video, nhắn tin, xem phim trực tuyến, chơi game online, dùng dịch vụ cloud và truy cập API hoặc hệ thống từ xa. Đây là nền tảng kết nối; từng dịch vụ có thể dùng giao thức và ứng dụng riêng. Vì vậy, xem video và gửi email đều dùng Internet nhưng không phải cùng một hoạt động.

### 5.3. Thiết bị đầu cuối và server
**Thiết bị đầu cuối** là thiết bị người dùng trực tiếp sử dụng để gửi hoặc nhận dữ liệu, chẳng hạn laptop, điện thoại, máy tính bảng và smart TV. Điện thoại mở YouTube, laptop truy cập công cụ tìm kiếm, hay máy tính gửi email đều là ví dụ thiết bị đầu cuối khởi tạo hoạt động mạng.

**Server** (máy chủ) là máy tính hoặc hệ thống cung cấp dịch vụ, dữ liệu cho thiết bị khác. Web server phục vụ nội dung website; file server lưu tệp tải xuống; mail server xử lý email; game server quản lý trạng thái trò chơi trực tuyến. Server có thể lưu dữ liệu, xử lý yêu cầu và gửi phản hồi. Khi trình duyệt tải trang, phản hồi có thể chứa HTML, CSS, JavaScript, ảnh, video hoặc dữ liệu JSON.

### 5.4. IP, domain và DNS
**IP** là viết tắt của Internet Protocol. **Địa chỉ IP** nhận diện điểm gửi hoặc điểm nhận trong giao tiếp mạng và hỗ trợ chuyển gói dữ liệu tới mạng đích. Ví dụ địa chỉ IPv4 là `192.168.1.10` và `8.8.8.8`. Địa chỉ thứ nhất thường gặp trong mạng nội bộ; không nên suy ra từ một địa chỉ rằng thiết bị đó có thể được truy cập trực tiếp từ Internet.

**Domain name** (tên miền) là tên dễ nhớ dành cho con người, như `google.com`, `youtube.com` hoặc `openai.com`. Thay vì nhớ một địa chỉ IP dài, người dùng thường gõ tên miền. Máy cần thông tin địa chỉ IP để liên lạc với đích phù hợp.

**DNS** (Domain Name System, hệ thống tên miền) tra cứu tên miền để tìm bản ghi địa chỉ phù hợp. Có thể ví DNS như danh bạ: biết tên liên hệ nhưng cần tra số để gọi. Ví dụ, khi nhập `google.com`, máy có thể hỏi hệ thống DNS và nhận về địa chỉ IP tương ứng. Một domain có thể trả về nhiều địa chỉ tùy cấu hình và thời điểm; không nên coi mỗi tên luôn gắn với duy nhất một IP cố định.

### 5.5. ISP và router
**ISP** (Internet Service Provider, nhà cung cấp dịch vụ Internet) cung cấp kết nối để thiết bị hoặc mạng của bạn trao đổi dữ liệu với các mạng khác. Viettel, VNPT, FPT và nhà mạng di động là ví dụ nhà cung cấp tại Việt Nam. Nếu chỉ có máy tính riêng lẻ chưa kết nối mạng, máy đó chưa thể truy cập dịch vụ toàn cầu; trong một mạng nội bộ, các thiết bị vẫn có thể giao tiếp cục bộ mà không cần đi ra Internet.

**Router** (bộ định tuyến) chuyển tiếp dữ liệu giữa các mạng và chọn chặng kế tiếp dựa trên thông tin định tuyến hiện có. Router trong nhà kết nối mạng gia đình với mạng của nhà cung cấp; các router khác tiếp tục chuyển gói qua những mạng trung gian. Đường đi cụ thể có thể thay đổi theo cấu hình và trạng thái mạng.

### 5.6. TCP/IP đặt địa chỉ và hỗ trợ truyền dữ liệu
**Giao thức** là tập quy tắc để các thiết bị hiểu cách trao đổi dữ liệu. Không có quy tắc chung, hai hệ thống có thể diễn giải dữ liệu khác nhau.

Trong bộ TCP/IP, **IP** xử lý địa chỉ nguồn, địa chỉ đích và việc chuyển gói qua các mạng. **TCP** hỗ trợ truyền dữ liệu có thứ tự và độ tin cậy: dữ liệu được chia thành các phần, đánh số, bên nhận có thể phát hiện phần thiếu và bên gửi có thể truyền lại. Nói ngắn gọn, IP giúp gói hướng tới đâu; TCP giúp ứng dụng nhận luồng dữ liệu theo thứ tự và xử lý mất mát phù hợp. Không phải mọi giao tiếp Internet đều dùng TCP; có giao thức khác, nhưng TCP là nền tảng phổ biến cho nhiều ứng dụng.

| Thành phần | Vai trò chính | Hình dung |
|---|---|---|
| Thiết bị đầu cuối | Gửi hoặc nhận dữ liệu | Người gửi hoặc người nhận |
| Server | Cung cấp dịch vụ, xử lý yêu cầu | Nơi phục vụ thông tin |
| IP | Xác định nguồn và đích mạng | Địa chỉ trên kiện hàng |
| DNS | Tra cứu tên miền thành thông tin địa chỉ | Danh bạ |
| ISP | Cung cấp kết nối tới các mạng khác | Đơn vị kết nối đường ra |
| Router | Chuyển tiếp gói giữa các mạng | Nút giao thông |
| TCP | Hỗ trợ truyền tin cậy, đúng thứ tự | Theo dõi các kiện trong lô hàng |

## 6. Giải thích chi tiết
Một yêu cầu không bay thẳng từ thiết bị đến server. Dữ liệu được đóng gói, mang thông tin phục vụ chuyển tiếp, rồi qua một hoặc nhiều router. Mỗi router nhìn thông tin cần thiết để quyết định chuyển tới đâu tiếp theo. Máy nhận xử lý dữ liệu theo giao thức phù hợp và gửi phản hồi. Mạng toàn cầu vận hành được nhờ nhiều mạng độc lập cùng trao đổi theo các chuẩn chung, thay vì một máy trung tâm điều khiển mọi kết nối.

```mermaid
flowchart LR
A["Thiết bị đầu cuối"] --> B["Tra cứu DNS"]
B --> C["Mạng của ISP"]
C --> D["Router trung gian"]
D --> E["Server dịch vụ"]
E --> D
D --> A
```

Internet có tính toàn cầu vì các mạng ở nhiều nơi được kết nối và dùng chuẩn tương thích. Nó có tính động vì thiết bị có thể kết nối, ngắt kết nối; địa chỉ và tuyến đường có thể thay đổi. Nó có tính phi tập trung vì nhiều tổ chức vận hành mạng và router của họ, không có một thiết bị duy nhất chuyển mọi dữ liệu trên Internet. Hình dung giao thông hữu ích nhưng không hoàn toàn giống thực tế: mạng dùng quy tắc kỹ thuật, tuyến có thể thay đổi và gói không nhất thiết đi cùng một đường.

> [!TIP] Mẹo nhớ
> Tách câu hỏi thành ba phần: tên cần tra cứu (DNS), điểm đến cần địa chỉ (IP), chặng kế tiếp cần chuyển tiếp (router). Sau đó xét giao thức vận chuyển dữ liệu như TCP.

> [!WARNING] Phân biệt vai trò
> DNS không tải website thay server; nó giúp tìm thông tin địa chỉ. ISP không phải server của mọi website; ISP kết nối mạng của bạn với các mạng khác. Router không tạo nội dung; nó chuyển tiếp gói dữ liệu.

> [!NOTE] Địa chỉ trong mạng
> Địa chỉ IP có thể là riêng tư trong mạng nội bộ hoặc được định tuyến công khai. Địa chỉ `192.168.1.10` thường là địa chỉ riêng; ví dụ này không có nghĩa mọi thiết bị dùng đúng địa chỉ đó.

## 7. Ví dụ minh họa
Giả sử Lan mở ứng dụng xem video trên điện thoại. Các bước khái quát như sau:

1. Điện thoại là thiết bị đầu cuối và ứng dụng tạo yêu cầu lấy nội dung. Nếu ứng dụng dùng tên miền của dịch vụ, hệ thống cần tra cứu DNS để tìm địa chỉ phù hợp.
2. Điện thoại gửi các gói qua router của mạng đang kết nối. Router chuyển chúng về phía mạng của ISP.
3. Router trong các mạng liên quan lần lượt chuyển gói tới server dịch vụ. Địa chỉ IP giúp mạng xác định đích và nguồn ở từng trao đổi.
4. Server xử lý yêu cầu rồi gửi dữ liệu video về. Khi dùng TCP, dữ liệu có thể được chia thành phần, đánh số và truyền lại nếu phát hiện thiếu.
5. Điện thoại nhận dữ liệu và ứng dụng phát video. Nếu mạng chậm hoặc mất kết nối, việc phát có thể gián đoạn; DNS tra cứu thành công tự nó không bảo đảm video sẽ tải được.

Lý do cần nhiều thành phần là mỗi thành phần giải quyết một việc khác nhau: tra cứu tên, kết nối mạng, chuyển tiếp gói, xử lý nội dung và hỗ trợ truyền dữ liệu.

## 8. Thực hành
**Đề bài:** Giả sử một laptop trong nhà cần gửi email tới dịch vụ thư điện tử trực tuyến. Viết 5–7 câu mô tả vai trò của thiết bị đầu cuối, DNS, IP, router, ISP, server và TCP/IP. Không cần nêu tên giao thức email.

- [ ] Nêu laptop là thiết bị đầu cuối gửi yêu cầu.
- [ ] Phân biệt tên miền với địa chỉ IP và chỉ ra vai trò DNS.
- [ ] Mô tả router và ISP trong đường đi qua mạng.
- [ ] Nêu server xử lý dịch vụ và TCP/IP hỗ trợ giao tiếp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Laptop là thiết bị đầu cuối khởi tạo yêu cầu gửi email. Nếu ứng dụng dùng tên miền dịch vụ, DNS tra cứu tên để tìm địa chỉ phù hợp; IP giúp xác định nguồn và đích cho việc chuyển gói. Router chuyển tiếp gói từ mạng trong nhà sang các mạng tiếp theo, còn ISP cung cấp kết nối ra những mạng đó. Gói dữ liệu tới server thư điện tử để xử lý, rồi phản hồi có thể quay về laptop. TCP/IP cung cấp các quy tắc giao tiếp; TCP có thể hỗ trợ dữ liệu đến theo thứ tự và truyền lại phần bị thiếu.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Internet với Web** — Internet là hạ tầng kết nối nhiều mạng; Web là một dịch vụ có thể dùng hạ tầng đó. Email, game và gọi video cũng có thể dùng Internet.
- **Nhầm domain với IP** — domain dễ đọc với con người; IP là thông tin địa chỉ dùng trong giao tiếp mạng. DNS giúp tra cứu giữa tên miền và thông tin địa chỉ.
- **Nhầm router với ISP** — router chuyển tiếp dữ liệu giữa các mạng; ISP cung cấp kết nối Internet cho người dùng hoặc mạng.
- **Nhầm TCP với IP** — IP hỗ trợ địa chỉ và chuyển gói tới mạng đích; TCP hỗ trợ truyền luồng tin cậy, theo thứ tự.

## 10. Giải thích bằng lời của bạn
1. Internet khác gì với một máy chủ hoặc một mạng nội bộ?
2. Hãy mô tả bằng lời vì sao cần cả tên miền, DNS và IP.
3. Router và ISP cùng tham gia ra sao khi thiết bị đi ra Internet?
4. TCP bổ sung điều gì cho việc chuyển gói dựa trên IP?

## 11. Câu hỏi ôn tập

### Câu 1
Internet được mô tả chính xác nhất như thế nào?

A. Một server trung tâm lưu mọi website và tin nhắn trên thế giới.  
B. Một mạng lưới toàn cầu kết nối nhiều mạng và thiết bị bằng các quy tắc chung.  
C. Một ứng dụng duy nhất được cài trên điện thoại và máy tính.  
D. Một loại router đặc biệt đặt tại trung tâm dữ liệu.  

**Đáp án:** B. **Giải thích:** Internet là mạng của nhiều mạng. Nó không phải một server, một ứng dụng hay một router duy nhất.

### Câu 2
Khi người dùng nhập tên miền để truy cập dịch vụ, thành phần nào giúp tra cứu thông tin địa chỉ tương ứng?

A. DNS.  
B. Router gia đình.  
C. Server email.  
D. TCP.  

**Đáp án:** A. **Giải thích:** DNS tra cứu tên miền để tìm bản ghi địa chỉ phù hợp. Router chuyển tiếp dữ liệu, server cung cấp dịch vụ, còn TCP hỗ trợ truyền dữ liệu.

### Câu 3
Đúng hay sai: Router thường chuyển tiếp gói dữ liệu giữa các mạng và chọn chặng tiếp theo dựa trên thông tin định tuyến.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Router chuyển tiếp dữ liệu giữa các mạng. Việc chọn tuyến phụ thuộc thông tin định tuyến và trạng thái mạng.

### Câu 4
Những nhận định nào đúng về TCP và IP? (chọn nhiều)

A. IP hỗ trợ xác định địa chỉ nguồn và đích.  
B. TCP là dịch vụ tra cứu tên miền thành địa chỉ.  
C. TCP có thể phát hiện phần dữ liệu thiếu và hỗ trợ truyền lại.  
D. IP lưu nội dung website để server trả cho trình duyệt.  

**Đáp án:** A, C. **Giải thích:** IP đảm nhiệm thông tin địa chỉ và chuyển gói; TCP hỗ trợ truyền tin cậy, có thứ tự. DNS tra cứu tên miền, còn server lưu hoặc xử lý nội dung.

### Câu 5
Thành phần nào cung cấp kết nối để thiết bị hoặc mạng của người dùng trao đổi dữ liệu với các mạng khác?

A. Thiết bị đầu cuối.  
B. Domain name.  
C. ISP.  
D. Web server.  

**Đáp án:** C. **Giải thích:** ISP cung cấp kết nối Internet. Thiết bị đầu cuối gửi nhận dữ liệu, domain là tên dễ nhớ, server cung cấp dịch vụ.

### Câu 6
Giả sử một người dùng gửi yêu cầu lấy trang web. Thành phần nào trực tiếp cung cấp phản hồi như HTML, CSS, JavaScript hoặc JSON?

A. Router.  
B. DNS resolver.  
C. ISP.  
D. Server.  

**Đáp án:** D. **Giải thích:** Server xử lý yêu cầu và trả nội dung hoặc dữ liệu. Router chuyển tiếp gói, DNS tra cứu tên, ISP cung cấp kết nối.

### Câu 7
Vì sao nhiều ứng dụng cần TCP bên cạnh cơ chế địa chỉ và chuyển gói của IP?

**Đáp án:** IP giúp dữ liệu được định địa chỉ và chuyển qua các mạng, nhưng không tự đảm bảo dữ liệu của ứng dụng đến đủ và theo đúng thứ tự. TCP hỗ trợ đánh số phần dữ liệu, phát hiện thiếu và truyền lại khi cần.

## 12. Tóm tắt kiến thức
- Internet là mạng toàn cầu kết nối nhiều mạng và thiết bị, dựa trên các giao thức chung.
- Thiết bị đầu cuối gửi nhận dữ liệu; server cung cấp dịch vụ, xử lý yêu cầu và trả phản hồi.
- Domain dễ nhớ với người dùng; DNS tra cứu tên miền để tìm thông tin địa chỉ IP.
- ISP cung cấp kết nối tới các mạng khác; router chuyển tiếp gói giữa các mạng.
- IP hỗ trợ địa chỉ và chuyển gói; TCP hỗ trợ truyền dữ liệu tin cậy và theo thứ tự.
- Những thành phần này phối hợp khi truy cập web, gửi tin nhắn, xem video hoặc dùng API.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Internet Protocol, Transmission Control Protocol, Domain Name System, định tuyến IP.

## 14. Bài học tiếp theo
Học tiếp [Luồng truy cập website, TCP/IP và phân biệt Internet với Web](./02-luong-truy-cap-website-tcp-ip-va-phan-biet-internet.md) để theo dõi một lần truy cập từ thiết bị đến website và phân biệt rõ hạ tầng Internet với dịch vụ Web.
