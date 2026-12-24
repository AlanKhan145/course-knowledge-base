---
id: "backend--22"
title: "Truy vấn DNS, DNS record và luồng từ domain đến website"
description: "Giải thích được cách truy vấn DNS phân giải tên miền, nhận diện các record phổ biến và lần theo luồng kết nối từ domain đến website."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "dns", "domain"]
objectives:
  - "Giải thích được các bước truy vấn DNS từ thiết bị đến máy chủ có thẩm quyền."
  - "So sánh được vai trò của root, TLD, authoritative và local DNS resolver."
  - "Nhận diện được A, AAAA, CNAME và MX record theo mục đích sử dụng."
  - "Vận dụng luồng DNS để mô tả cách trình duyệt tìm và kết nối đến website."
prerequisites:
  - "DNS, phân cấp tên miền và vai trò máy chủ DNS"
assessment: true
---

# Truy vấn DNS, DNS record và luồng từ domain đến website

> [!SUMMARY] Tóm tắt nhanh
> Bài này theo dấu một truy vấn DNS từ lúc bạn nhập tên miền đến khi trình duyệt kết nối được với máy chủ. Hiểu các tầng DNS và record giúp bạn giải thích website hoạt động ra sao, cũng như khoanh vùng lỗi tên miền.

## 1. Tổng quan

Ở bài trước, bạn đã biết DNS là hệ thống phân giải tên miền và được tổ chức theo nhiều tầng. Bài này đi sâu vào cách một truy vấn di chuyển qua các tầng ấy, khi nào bộ nhớ đệm giúp bỏ qua một số bước và thông tin nào được lưu trong DNS record. Cuối cùng, ta nối kết quả phân giải với kết nối mạng và phản hồi website. Đây là kiến thức nền để hiểu tên miền, hosting và dịch vụ Internet khác phối hợp với nhau như thế nào.

## 2. Mục tiêu học tập

- [ ] Giải thích được các bước truy vấn DNS từ thiết bị đến máy chủ có thẩm quyền.
- [ ] So sánh được vai trò của root, TLD, authoritative và local DNS resolver.
- [ ] Nhận diện được A, AAAA, CNAME và MX record theo mục đích sử dụng.
- [ ] Vận dụng luồng DNS để mô tả cách trình duyệt tìm và kết nối đến website.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [DNS, phân cấp tên miền và vai trò máy chủ DNS](./06-dns-phan-cap-ten-mien-va-vai-tro-may-chu-dns.md) trước. Hai ý cần nhớ là domain name dễ đọc với con người, còn IP address giúp thiết bị định vị điểm mạng; DNS là hệ thống phân giải, không phải bản thân tên miền.

## 4. Thử đoán trước

1. Khi nhập tên miền, trình duyệt có nhất thiết phải tự hỏi lần lượt root, TLD rồi authoritative server không?
2. Máy chủ nào thường lưu câu trả lời chính thức cho tên miền?
3. DNS có thể giúp tìm máy chủ email hay chỉ máy chủ website?

## 5. Kiến thức cốt lõi

### 5.1. Một truy vấn DNS đi qua những đâu?

Khi bạn nhập `www.example.com`, trình duyệt cần biết địa chỉ mạng để kết nối. Thiết bị thường gửi câu hỏi đến **local DNS resolver** (bộ phân giải DNS cục bộ), thường do mạng gia đình, cơ quan hoặc nhà cung cấp dịch vụ cấu hình. Tên “local” ở đây nói đến resolver mà thiết bị sử dụng, không nhất thiết là một chương trình nằm ngay trên máy tính.

Nếu resolver chưa có câu trả lời còn dùng được trong cache, nó sẽ tra cứu theo thứ bậc. **Root server** (máy chủ gốc) hướng resolver đến máy chủ của miền cấp cao nhất; **TLD server** (máy chủ miền cấp cao nhất) hướng đến máy chủ có thẩm quyền của tên miền cụ thể; **authoritative server** (máy chủ DNS có thẩm quyền) trả dữ liệu chính thức cho vùng tên miền mà nó quản lý.

```mermaid
flowchart TD
  A["Thiết bị và trình duyệt"] --> B["Local DNS resolver"]
  B --> C["Root server"]
  C --> D["TLD server"]
  D --> E["Authoritative server"]
  E --> B
  B --> A
  A --> F["Kết nối đến máy chủ website"]
```

Các mũi tên lên đến authoritative biểu thị quá trình resolver hỏi tiếp khi cần. Câu trả lời quay về resolver rồi thiết bị; sau đó trình duyệt mới dùng địa chỉ đích để gửi request.

### 5.2. Vai trò của từng tầng

| Thành phần | Vai trò trong truy vấn | Điều thường không làm |
|---|---|---|
| Local DNS resolver | Nhận câu hỏi từ thiết bị, kiểm tra cache và truy vấn tiếp nếu cần | Không nhất thiết là nơi quản lý chính thức domain |
| Root server | Chỉ resolver đến máy chủ phù hợp với TLD như .com | Thường không trả IP cuối cùng của website |
| TLD server | Cho biết authoritative server của example.com | Không quản lý mọi bản ghi website của tên miền đó |
| Authoritative server | Trả record chính thức cho tên được hỏi trong vùng quản lý | Không nhận request trang web thay cho web server |

DNS phân cấp nghĩa là dữ liệu và trách nhiệm được chia theo nhiều tầng, thay vì dồn hết vào một máy chủ. Cách chia này giúp hệ thống mở rộng toàn cầu, phân phối công việc và quản lý có tổ chức. Nếu chỉ có một máy chủ DNS duy nhất, nó có thể quá tải, trở thành điểm lỗi duy nhất và khó quản lý số lượng tên miền rất lớn.

### 5.3. Cache làm truy vấn nhanh hơn

**Cache** (bộ nhớ đệm) giữ câu trả lời DNS trong một khoảng thời gian cho phép. Thiết bị, hệ điều hành, trình duyệt hoặc local resolver có thể có cache. Nếu một nơi đã có câu trả lời còn hiệu lực, nó có thể trả ngay thay vì đi lại từ root đến authoritative. Điều này giảm độ trễ và số truy vấn phải gửi đến hệ thống DNS toàn cầu.

Cache không có nghĩa câu trả lời luôn đúng mãi. Khi thông tin được cập nhật, các bản lưu cũ có thể còn được dùng đến khi hết thời hạn của chúng. Vì vậy thay đổi DNS có thể chưa xuất hiện đồng thời ở mọi nơi.

### 5.4. DNS record mô tả điều gì?

**DNS record** (bản ghi DNS) là dữ liệu trong vùng DNS cho biết một tên trỏ đến đâu hoặc phục vụ mục đích nào. DNS không chỉ chứa một loại dữ liệu duy nhất.

| Record | Ý nghĩa cơ bản | Ví dụ mục đích |
|---|---|---|
| **A record** (bản ghi A) | Trỏ tên đến địa chỉ IPv4 | Tìm địa chỉ IPv4 của website |
| **AAAA record** (bản ghi AAAA) | Trỏ tên đến địa chỉ IPv6 | Tìm địa chỉ IPv6 của dịch vụ |
| **CNAME record** (bản ghi bí danh) | Cho biết tên là bí danh của tên khác | Dùng một tên phụ trỏ theo tên chuẩn |
| **MX record** (bản ghi trao đổi thư) | Chỉ định máy chủ nhận thư cho miền | Định tuyến email đến mail server |

Với CNAME, resolver cần tiếp tục xử lý tên đích để tìm địa chỉ phù hợp. MX phục vụ email, không phải bản ghi địa chỉ website thông thường. Một hệ thống DNS có thể chứa nhiều record cho những mục đích khác nhau.

### 5.5. Từ tên miền đến website

Khi resolver trả địa chỉ IP, DNS đã hoàn thành phần tìm địa chỉ. Trình duyệt dùng địa chỉ đó để thiết lập kết nối mạng và gửi HTTP request (hoặc HTTPS request) đến dịch vụ. Máy chủ hoặc lớp hạ tầng web phản hồi nội dung; trình duyệt nhận rồi hiển thị trang. DNS không tự tải trang và cũng không phải hosting.

Tên miền giúp con người dùng Internet thuận tiện hơn: dễ nhớ google.com hoặc youtube.com hơn những dãy IP. Domain còn hỗ trợ xây dựng thương hiệu và chia sẻ địa chỉ. DNS đứng phía sau để tên ấy dẫn đến dịch vụ, bao gồm website, API, ứng dụng online, hệ thống phân phối nội dung, dịch vụ cloud và email.

## 6. Giải thích chi tiết

### 6.1. Luồng truy vấn khi chưa có cache

Giả sử thiết bị cần phân giải www.example.com. Nó hỏi local resolver: “Tên này có địa chỉ nào?”. Nếu resolver chưa có kết quả, resolver hỏi root server nên hỏi ai cho .com. Root trả chỉ dẫn đến TLD server phù hợp, chứ thông thường không trả địa chỉ website cuối cùng.

Resolver hỏi TLD server: authoritative server nào quản lý example.com? TLD trả thông tin máy chủ có thẩm quyền. Resolver tiếp tục hỏi authoritative server về www.example.com; server này trả record phù hợp, chẳng hạn một địa chỉ IPv4 minh họa là 93.184.216.34. Resolver gửi kết quả về thiết bị. Trình duyệt lúc này có thể kết nối đến server theo địa chỉ nhận được.

**Truy vấn đệ quy** (recursive query) là kiểu yêu cầu resolver tìm câu trả lời thay cho thiết bị; thiết bị thường chỉ cần hỏi resolver của mình. **Truy vấn lặp** (iterative query) là khi resolver hỏi từng máy chủ và nhận câu trả lời hoặc chỉ dẫn để hỏi nơi tiếp theo. Vì thế mô tả “máy người dùng hỏi local DNS, local DNS lần lượt hỏi root, TLD, authoritative” là mô hình nhập môn hữu ích; nó không có nghĩa mọi máy khách tự đi qua toàn bộ tầng.

> [!TIP] Mẹo
> Hãy tách câu hỏi thành hai phần: “Ai giúp tìm địa chỉ?” là DNS; “Ai nhận request và trả trang?” là máy chủ hoặc dịch vụ web.

### 6.2. Vì sao không phải lúc nào cũng thấy đủ các tầng?

Nếu câu trả lời đã có trong cache của trình duyệt, hệ điều hành hoặc resolver, truy vấn có thể kết thúc sớm. Nếu cache chưa có, resolver thường là bên thực hiện các bước tra cứu bên ngoài. Người dùng không cần biết root server ở đâu hay tự chọn TLD server nào; resolver xử lý phần phức tạp này.

Local resolver giúp truy cập nhanh hơn khi có cache, giảm truy vấn lặp và giảm tải chung cho các máy chủ DNS. Nó cũng tạo một giao diện đơn giản: thiết bị gửi một câu hỏi đến resolver đã cấu hình, thay vì tự quản lý việc tìm kiếm qua nhiều tầng.

> [!WARNING] Cảnh báo
> Nhận được IP từ DNS chỉ có nghĩa là đã phân giải tên. Kết nối vẫn có thể thất bại nếu server không hoạt động, mạng bị gián đoạn, cổng dịch vụ không mở hoặc cấu hình website có vấn đề.

### 6.3. DNS như danh bạ và hệ thống chỉ đường

Có thể hình dung DNS như danh bạ điện thoại: bạn nhớ tên người, danh bạ giúp tìm số. Trên Internet, bạn nhớ tên miền, DNS giúp tìm địa chỉ IP. Một phép so sánh khác là hệ thống chỉ đường: bạn biết tên nơi đến, hệ thống giúp tìm địa chỉ để đi tới. So sánh này chỉ để dễ nhớ; IP không phải “số điện thoại” của một website theo nghĩa đời thực, và một dịch vụ có thể dùng nhiều địa chỉ hoặc lớp trung gian.

### 6.4. Những hiểu lầm cần tránh

Tên miền không phải DNS. Tên miền là tên dễ nhớ; DNS là hệ thống phân giải tên đó và lưu nhiều loại record. DNS cũng không phải một máy chủ duy nhất, mà là hệ thống phân cấp gồm nhiều máy chủ và vùng quản lý. Cuối cùng, DNS không chỉ dùng cho website: email, API và nhiều dịch vụ Internet khác cũng dựa vào DNS.

## 7. Ví dụ minh họa

Giả sử Linh nhập www.shopabc.com để mở cửa hàng trực tuyến. Ta lần theo các bước:

1. Trình duyệt cần địa chỉ mạng của tên này. Nó kiểm tra các cơ chế phân giải cục bộ; nếu không có kết quả phù hợp, thiết bị hỏi local DNS resolver.
2. Nếu resolver chưa có câu trả lời trong cache, nó hỏi root server nơi cần tiếp tục tìm cho TLD của tên miền. Root chỉ đến TLD server phù hợp.
3. Resolver hỏi TLD server về authoritative server của shopabc.com. TLD trả chỉ dẫn đến máy chủ có thẩm quyền.
4. Resolver hỏi authoritative server về www.shopabc.com. Server trả record thích hợp, ví dụ A cho IPv4 hoặc AAAA cho IPv6. Nếu tên là CNAME, resolver tiếp tục theo tên đích.
5. Resolver gửi địa chỉ về thiết bị. Trình duyệt kết nối đến server hoặc dịch vụ đứng sau địa chỉ ấy và gửi request.
6. Server trả nội dung website; trình duyệt xử lý và hiển thị trang.

Lý do tách bước như vậy là DNS chỉ giải quyết việc tìm thông tin tên miền. Việc phục vụ nội dung diễn ra sau đó. Nếu trang không mở, biết giai đoạn nào thất bại sẽ giúp phân biệt lỗi phân giải DNS với lỗi kết nối hoặc lỗi ứng dụng.

## 8. Thực hành

**Đề bài:** Một nhóm triển khai website, email và một tên bí danh www cho cửa hàng. Hãy tự mô tả đường đi khi người dùng mở www.shopabc.com, phân loại record cần có cho địa chỉ IPv4, IPv6, bí danh và email, rồi nêu việc cache có thể thay đổi luồng ra sao.

- [ ] Vẽ hoặc viết thứ tự thiết bị, local resolver, root, TLD, authoritative.
- [ ] Nêu tên record phù hợp với IPv4, IPv6, bí danh và mail server.
- [ ] Giải thích kết quả nào được trả về thiết bị và điều gì xảy ra tiếp theo.
- [ ] Nêu ít nhất một lý do có thể không cần hỏi lại từ đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thiết bị hỏi local DNS resolver. Nếu resolver không có kết quả còn hiệu lực, nó hỏi root để được chỉ đến TLD, hỏi TLD để tìm authoritative server, rồi hỏi authoritative về tên cần phân giải. Resolver trả kết quả về thiết bị và trình duyệt kết nối đến dịch vụ web.

A dùng cho IPv4, AAAA dùng cho IPv6, CNAME cho bí danh và MX cho máy chủ nhận email. Nếu câu trả lời đã có trong cache ở trình duyệt, hệ điều hành hoặc local resolver, các tầng phía ngoài có thể không cần được hỏi lại trong lần truy cập đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm DNS với tên miền** — tên miền là nhãn dễ nhớ; DNS là hệ thống tìm dữ liệu ứng với tên đó.
- **Nhầm local resolver với authoritative server** — resolver nhận câu hỏi và tìm hộ; authoritative server lưu câu trả lời chính thức cho vùng nó quản lý.
- **Nhầm phân giải DNS với tải website** — DNS trả dữ liệu như địa chỉ IP; trình duyệt sau đó mới kết nối và gửi request.
- **Nhầm A với AAAA** — A chứa địa chỉ IPv4, còn AAAA dành cho địa chỉ IPv6.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả vì sao trình duyệt cần DNS trước khi kết nối đến website.
2. Hãy giải thích vai trò khác nhau của root, TLD và authoritative server.
3. Hãy nêu cache ở đâu có thể giúp rút ngắn quá trình truy vấn.
4. Hãy lấy một tình huống để phân biệt A, AAAA, CNAME và MX.

## 11. Câu hỏi ôn tập

### Câu 1

Khi local DNS resolver đã có câu trả lời còn hiệu lực trong cache, điều gì có thể xảy ra?

A. Resolver trả kết quả mà không cần truy vấn lại toàn bộ các tầng  
B. Trình duyệt tự biến tên miền thành nội dung trang  
C. Root server bắt buộc phải xác nhận lại từng lần  
D. Authoritative server chuyển thành máy chủ hosting  

**Đáp án:** A. **Giải thích:** Cache có thể cung cấp câu trả lời còn hiệu lực. Trình duyệt không biến tên thành nội dung; root không cần được hỏi lại trong mọi trường hợp; vai trò authoritative không phải hosting.

### Câu 2

Máy chủ nào thường chỉ resolver đến TLD server phù hợp khi truy vấn chưa có cache?

A. Máy chủ email  
B. Root server  
C. Web server  
D. Local resolver của hệ điều hành  

**Đáp án:** B. **Giải thích:** Root server hướng truy vấn đến tầng TLD. Web server phục vụ nội dung web, máy chủ email xử lý thư, còn local resolver là bên thực hiện truy vấn thay thiết bị.

### Câu 3

Record nào dùng để trỏ tên đến địa chỉ IPv6?

A. A  
B. MX  
C. AAAA  
D. CNAME  

**Đáp án:** C. **Giải thích:** AAAA chứa địa chỉ IPv6. A dùng cho IPv4, MX chỉ định máy chủ nhận thư, còn CNAME biểu thị bí danh của tên khác.

### Câu 4

Record nào chỉ định máy chủ nhận email cho một miền?

A. CNAME  
B. AAAA  
C. A  
D. MX  

**Đáp án:** D. **Giải thích:** MX phục vụ định tuyến email đến mail server. Ba lựa chọn còn lại lần lượt là bí danh, địa chỉ IPv6 và địa chỉ IPv4.

### Câu 5

Đúng hay sai: DNS chỉ phục vụ website, không hỗ trợ email hay các dịch vụ Internet khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** DNS còn hỗ trợ email, API, ứng dụng online, hệ thống phân phối nội dung và dịch vụ cloud.

### Câu 6

Đúng hay sai: Sau khi nhận được IP từ DNS, trình duyệt đã nhận xong nội dung website.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** IP cho phép trình duyệt biết nơi kết nối. Trình duyệt vẫn cần gửi request và nhận phản hồi từ máy chủ hoặc dịch vụ web.

### Câu 7

Giả sử một người dùng nhập tên miền nhưng resolver đã có kết quả trong cache. Hãy giải thích ngắn gọn vì sao truy vấn có thể nhanh hơn và nêu việc trình duyệt làm sau khi nhận địa chỉ.  
**Đáp án:** Cache cho phép resolver trả kết quả mà không cần hỏi lại các máy chủ DNS bên ngoài, nhờ đó giảm các bước truy vấn. Sau khi nhận địa chỉ, trình duyệt kết nối đến dịch vụ web và gửi request để lấy nội dung.

### Câu 8

Chọn những nhận định đúng về DNS và các loại record (chọn nhiều).

A. A record dùng để lưu địa chỉ IPv4.  
B. MX record chỉ định máy chủ nhận email cho miền.  
C. Root server luôn trả IP cuối cùng của website.  
D. DNS chỉ hỗ trợ truy cập website, không phục vụ API hay email.  

**Đáp án:** A, B. **Giải thích:** A dùng cho IPv4 và MX chỉ định máy chủ nhận thư. Root thường hướng resolver đến TLD; DNS cũng hỗ trợ API và nhiều dịch vụ Internet khác.
## 12. Tóm tắt kiến thức

- Thiết bị thường hỏi local DNS resolver; resolver kiểm tra cache rồi truy vấn tiếp nếu cần.
- Khi chưa có câu trả lời, resolver có thể đi theo chỉ dẫn root, TLD rồi authoritative server.
- Cache ở trình duyệt, hệ điều hành hoặc resolver có thể giúp bỏ qua truy vấn lặp và giảm độ trễ.
- A dùng cho IPv4, AAAA cho IPv6, CNAME cho bí danh và MX cho email.
- DNS tìm dữ liệu ứng với tên miền; trình duyệt dùng kết quả để kết nối và nhận website.
- DNS phân cấp, phân chia trách nhiệm và hỗ trợ nhiều dịch vụ Internet chứ không chỉ web.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web
- Domain Name System, DNS resolver, DNS record, A, AAAA, CNAME và MX

## 14. Bài học tiếp theo

Đọc [Ôn tập: Domain, DNS và hosting](./08-on-tap-domain-dns-va-hosting.md) để củng cố mối liên hệ giữa domain, DNS và nơi website được lưu trữ.
