---
id: "backend--23"
title: "Ôn tập: Domain, DNS và hosting"
description: "Hệ thống hóa domain, DNS và hosting để giải thích, phân biệt và vận dụng luồng truy cập website."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "domain", "dns", "hosting"]
objectives:
  - "Giải thích vai trò của domain, DNS, IP và hosting trong truy cập website."
  - "Phân biệt domain name, URL, server, website và dịch vụ hosting."
  - "Mô tả các tầng DNS, một số DNS record và luồng phân giải tên miền."
  - "So sánh loại hosting và đề xuất lựa chọn phù hợp với nhu cầu dự án."
prerequisites:
  - "Truy vấn DNS, DNS record và luồng từ domain đến website"
assessment: true
---

# Ôn tập: Domain, DNS và hosting
> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối tên miền, DNS, máy chủ và hosting thành một luồng truy cập hoàn chỉnh. Nắm được các vai trò này giúp bạn đọc cấu hình triển khai và tìm đúng nơi cần xử lý khi website không truy cập được.

## 1. Tổng quan
Module này đi từ câu hỏi người dùng nhập một tên dễ nhớ như `myshop.com` thì máy tính tìm đến website bằng cách nào. Domain name là tên tiện cho con người; DNS tra cứu tên đó và trả thông tin cần thiết, thường là địa chỉ IP; server nhận request; hosting cung cấp tài nguyên và môi trường để website chạy.

Các ý cần nối với nhau thay vì học rời rạc: đăng ký domain không tự tạo ra website; có hosting nhưng cấu hình DNS sai thì người dùng có thể chưa tìm được server; có IP không khiến nội dung website tự xuất hiện nếu server chưa được cấu hình phục vụ ứng dụng. Website là sản phẩm gồm nội dung và chức năng, domain là địa chỉ dễ nhớ, DNS là hệ thống tra cứu, còn hosting là dịch vụ cung cấp chỗ và tài nguyên vận hành.

Bài ôn này giúp bạn tự kiểm tra thuật ngữ, theo dõi quá trình từ nhập tên miền đến nhận trang, nhận ra các cặp khái niệm dễ nhầm và chọn hướng hosting theo quy mô, ngân sách, kỹ năng vận hành.

## 2. Mục tiêu học tập
- [ ] Giải thích được domain name, IP address, DNS và hosting đảm nhiệm vai trò nào.
- [ ] Phân biệt được domain name với URL, website, server và hosting.
- [ ] Mô tả được việc tra cứu DNS qua resolver, root, TLD và authoritative server.
- [ ] So sánh được shared hosting, VPS, dedicated hosting và cloud hosting theo nhu cầu.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Domain name, IP address và cách phân giải tên miền](./01-domain-name-ip-address-va-cach-phan-giai-ten-mien.md), [Hosting là gì và cách website được lưu trữ](./03-hosting-la-gi-va-cach-website-duoc-luu-tru.md), [Các loại hosting và dịch vụ hosting thường cung cấp](./04-cac-loai-hosting-va-dich-vu-hosting-thuong-cung-cap.md) và [DNS, phân cấp tên miền và vai trò máy chủ DNS](./06-dns-phan-cap-ten-mien-va-vai-tro-may-chu-dns.md). Bài liền trước là [Truy vấn DNS, DNS record và luồng từ domain đến website](./07-truy-van-dns-dns-record-va-luong-tu-domain-den.md).

## 4. Bản đồ kiến thức của module
```mermaid
flowchart LR
A["Người dùng nhập domain"] --> B["DNS resolver tra cứu"]
B --> C["Root và TLD chỉ đường"]
C --> D["Authoritative trả DNS record"]
D --> E["Thiết bị nhận IP"]
E --> F["Request đến server"]
F --> G["Hosting cung cấp tài nguyên"]
G --> H["Website trả response"]
```
Domain name giúp người dùng gọi đúng dịch vụ bằng tên dễ nhớ, còn IP là địa chỉ mạng để thiết bị giao tiếp. Resolver thường xử lý truy vấn thay thiết bị và có thể dùng cache, nên không phải lần nào cũng hỏi đủ mọi tầng. Root và TLD hướng truy vấn đến nơi quản lý tiếp theo; authoritative server nắm thông tin DNS chính thức của tên miền. Khi đã có địa chỉ cần thiết, request đi tới server đang chạy website trên hạ tầng hosting; trình duyệt nhận response và hiển thị nội dung.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Domain name** (tên miền) | Tên Internet dạng chữ, dễ đọc và nhớ, đại diện cho dịch vụ hoặc địa chỉ mạng. | `example.com` |
| **IP address** (địa chỉ IP) | Địa chỉ số để thiết bị nhận diện và giao tiếp trên mạng. | `203.0.113.10` là địa chỉ minh họa trong tài liệu khóa học. |
| **Second-level domain** (tên miền cấp hai) | Phần tên chính đứng ngay dưới TLD trong cấu trúc tên miền đơn giản. | `example` trong `example.com`. |
| **Top-level domain, TLD** (tên miền cấp cao nhất) | Phần đuôi ở cấp cao nhất, có thể biểu thị nhóm hoặc quốc gia. | `.com`, `.org`, `.vn`. |
| **Registrar** (nhà đăng ký tên miền) | Đơn vị qua đó người dùng đăng ký, quản lý và gia hạn tên miền. | Đăng ký một tên miền còn khả dụng qua nhà đăng ký. |
| **URL** (địa chỉ tài nguyên thống nhất) | Địa chỉ đầy đủ của tài nguyên, có thể gồm giao thức, domain, đường dẫn và query string. | `https` + `example.com` + `/products` + `?id=10`. |
| **Hosting** (dịch vụ lưu trữ và vận hành) | Dịch vụ cấp không gian lưu trữ và tài nguyên máy chủ để website hoặc ứng dụng chạy trên Internet. | VPS chạy ứng dụng backend. |
| **Server** (máy chủ) | Máy tính hoặc hệ thống nhận request, xử lý và trả response; có thể là máy vật lý, máy ảo hoặc hạ tầng cloud. | Server phục vụ trang sản phẩm. |
| **Website** (trang hoặc hệ thống web) | Tập hợp nội dung và chức năng được cung cấp cho người dùng qua web. | Trang HTML, ảnh, backend và API của cửa hàng. |
| **Shared hosting** (hosting dùng chung) | Nhiều website dùng chung tài nguyên của một server, thường dễ tiếp cận và ít quyền quản trị. | Blog nhỏ có lưu lượng thấp. |
| **Virtual Private Server, VPS** (máy chủ riêng ảo) | Máy ảo có phần tài nguyên được phân bổ riêng tương đối và quyền cấu hình cao hơn hosting dùng chung. | Ứng dụng backend cần cài runtime. |
| **Dedicated hosting** (hosting máy chủ riêng) | Dịch vụ dành toàn bộ một máy chủ cho một khách hàng, thường tốn kém và cần quản trị nhiều hơn. | Hệ thống cần tài nguyên chuyên biệt. |
| **Cloud hosting** (hosting trên đám mây) | Hosting dùng hạ tầng gồm nhiều máy chủ, cho phép cấp phát và mở rộng tài nguyên linh hoạt. | Ứng dụng có tải biến động. |
| **Domain Name System, DNS** (hệ thống phân giải tên miền) | Hệ thống phân cấp tra cứu tên miền thành địa chỉ hoặc thông tin dịch vụ tương ứng. | Tra cứu `example.com` để tìm địa chỉ server. |
| **Local DNS server / recursive resolver** (máy chủ phân giải đệ quy) | Máy chủ thiết bị thường hỏi đầu tiên; nếu chưa có cache, nó tiếp tục truy vấn các máy chủ DNS khác. | Resolver của nhà mạng hoặc tổ chức. |
| **Root server** (máy chủ gốc DNS) | Tầng cao của DNS, chỉ đường đến máy chủ TLD thích hợp thay vì giữ IP của mọi website. | Hướng truy vấn `.com` đến hệ thống TLD tương ứng. |
| **TLD server** (máy chủ tên miền cấp cao nhất) | Máy chủ cung cấp chỉ dẫn authoritative server quản lý tên miền trong TLD đó. | TLD `.com` chỉ nơi quản lý `example.com`. |
| **Authoritative server** (máy chủ DNS có thẩm quyền) | Máy chủ nắm các bản ghi DNS chính thức cho tên miền hoặc vùng được quản lý. | Trả lời bản ghi của `www.example.com`. |
| **DNS record** (bản ghi DNS) | Dữ liệu DNS cho biết tên miền trỏ đến đâu hoặc phục vụ mục đích nào. | A, AAAA, CNAME, MX. |
| **A record** (bản ghi A) | Bản ghi ánh xạ tên đến địa chỉ IPv4. | `app.example.com` đến một IPv4. |
| **AAAA record** (bản ghi AAAA) | Bản ghi ánh xạ tên đến địa chỉ IPv6. | Tên dịch vụ đến một IPv6. |
| **CNAME record** (bản ghi bí danh) | Bản ghi cho biết một tên là bí danh của tên khác. | `www` bí danh của một hostname khác. |
| **MX record** (bản ghi trao đổi thư) | Bản ghi chỉ định máy chủ nhận thư điện tử cho một miền. | Cấu hình nơi nhận email theo domain. |
| **Caching** (lưu bộ nhớ đệm) | Lưu tạm kết quả tra cứu để dùng lại, giảm thời gian và số truy vấn lặp. | Resolver còn cache kết quả nên trả lời mà không hỏi lại từ đầu. |
| **Reliable website availability** (tính sẵn sàng đáng tin cậy) | Mục tiêu duy trì khả năng truy cập ổn định và hạn chế thời gian website ngừng hoạt động. | Chú ý uptime, backup và hỗ trợ khi chọn hosting. |
| **SSL/TLS** (giao thức bảo mật kết nối) | Công nghệ bảo vệ kết nối; HTTPS sử dụng TLS để truyền dữ liệu an toàn hơn. | Cài TLS để phục vụ website qua HTTPS. |
| **Scalability** (khả năng mở rộng) | Khả năng tăng hoặc điều chỉnh tài nguyên để đáp ứng nhu cầu thay đổi. | Cloud hosting mở rộng khi ứng dụng tăng tải. |
| **Deploy** (triển khai) | Đưa mã nguồn và cấu hình lên môi trường chạy để người dùng truy cập ứng dụng. | Đưa code lên VPS, cấu hình runtime và domain. |
| **Runtime** (môi trường thực thi) | Phần mềm cần thiết để chạy ứng dụng viết bằng một ngôn ngữ hoặc nền tảng. | Node.js chạy ứng dụng backend JavaScript. |
| **CI/CD** (tích hợp và phân phối/triển khai liên tục) | Quy trình tự động hóa các bước kiểm tra, đóng gói hoặc đưa thay đổi phần mềm vào môi trường. | Pipeline triển khai phiên bản mới lên server. |

Tên miền thường có thể phân tích đơn giản như `example.com`: `example` là tên cấp hai, `.com` là TLD. Tên miền nhiều tầng như `moet.gov.vn` có cấu trúc sâu hơn; không nên áp dụng máy móc cách chia hai phần cho mọi trường hợp. Ý nghĩa của TLD gợi ý cách dùng nhưng không phải lúc nào cũng là ràng buộc cứng trong thực tế.

## 6. Ví dụ minh họa

**Câu 3:** Vì sao website chưa hoạt động dù đã đăng ký domain? Cần kiểm tra đồng thời nơi chạy website và cấu hình phân giải. Registrar giúp đăng ký, quản lý tên miền nhưng không tự cung cấp nội dung website. Nếu chưa có server/hosting chạy ứng dụng, hoặc DNS chưa trỏ đúng, chỉ có domain thì người dùng vẫn chưa vào được website bình thường. Vì vậy phương án nói “đợi domain tự tạo hosting” sai.

**Câu 5:** Một người nhập URL có đường dẫn và query string. Domain chỉ là một thành phần trong đó: với `https` + `example.com` + `/products` + `?id=10`, giao thức là `https`, domain là `example.com`, đường dẫn là `/products`, còn query string là `?id=10`. Phương án coi cả chuỗi là domain đã nhầm phần tên miền với URL đầy đủ.

**Câu 8:** Resolver đã có kết quả trong cache thì có thể trả lời mà không truy vấn lại root, TLD và authoritative. Điều này không làm thay đổi vai trò của các tầng DNS; nó chỉ tránh lặp một lượt tra cứu còn hiệu lực. Vì vậy đáp án “mọi truy vấn luôn đi đủ các tầng” không đúng.

## 7. Những lỗi thường gặp
- **Domain và IP:** domain là tên dễ đọc; IP là địa chỉ mạng dạng số. DNS liên hệ hai phần này, nhưng không làm chúng trở thành một.
- **Domain và URL:** URL có thể chứa giao thức, domain, đường dẫn và query string. Domain chỉ là một thành phần.
- **Domain và website:** domain giống địa chỉ; website là nội dung và chức năng được phục vụ. Đăng ký tên miền không tự sinh ra code hay database.
- **Hosting và server:** server là máy hoặc hệ thống máy tính; hosting là dịch vụ cung cấp quyền dùng tài nguyên và có thể kèm quản lý hạ tầng.
- **Registrar và nhà cung cấp hosting:** một đơn vị có thể bán cả hai dịch vụ, nhưng đăng ký tên miền và vận hành website là hai việc khác nhau.
- **DNS và một máy chủ đơn lẻ:** DNS là hệ thống phân cấp. Resolver thường nhận câu hỏi đầu tiên, root và TLD chỉ đường, authoritative giữ dữ liệu chính thức.
- **IP và nội dung website:** DNS trả thông tin tra cứu; server sau đó mới nhận request và trả nội dung. Có IP không đảm bảo ứng dụng đã chạy.
- **Loại hosting:** cloud không mặc nhiên phù hợp nhất cho mọi dự án. Cần cân nhắc lưu lượng, tài nguyên, ngân sách, kỹ năng kỹ thuật, khả năng mở rộng và yêu cầu bảo mật.

## 8. Câu hỏi ôn tập

### Câu 1
Vai trò chính của domain name là gì?

A. Cung cấp CPU và RAM để chạy ứng dụng  
B. Làm tên dễ nhớ cho người dùng, đại diện cho dịch vụ trên Internet  
C. Mã hóa toàn bộ dữ liệu gửi giữa trình duyệt và server  
D. Lưu nội dung website thay cho cơ sở dữ liệu  

**Đáp án:** B. **Giải thích:** Domain là tên thân thiện cho con người. Tài nguyên máy chủ thuộc hosting, mã hóa kết nối thuộc TLS, còn lưu trữ nội dung không phải chức năng của domain.

### Câu 2
Trong tên miền `example.com`, cách phân tích nào đúng ở mức cấu trúc đơn giản?

A. `example` là TLD, `.com` là địa chỉ IP  
B. `example.com` là URL đầy đủ có query string  
C. `example` là second-level domain, `.com` là TLD  
D. `.com` là registrar, `example` là server  

**Đáp án:** C. **Giải thích:** Phần tên chính là `example`, phần đuôi `.com` là TLD. Tên miền không phải URL đầy đủ, IP hay registrar.

### Câu 3
Giả sử một nhóm đã đăng ký domain nhưng chưa triển khai code lên server và chưa cấu hình DNS phù hợp. Kết luận nào hợp lý nhất?

A. Website chưa chắc truy cập được vì domain không tự tạo server hay cấu hình DNS  
B. Website vẫn chạy vì registrar tự lưu và phục vụ mọi mã nguồn  
C. Website chạy ngay vì TLD tự biến thành hosting  
D. Chỉ cần đổi URL thành IP là nội dung sẽ tự xuất hiện  

**Đáp án:** A. **Giải thích:** Domain chỉ là tên địa chỉ. Cần có nơi chạy website và cấu hình phân giải phù hợp. Registrar không tự triển khai code; TLD không phải hosting; IP cũng không tạo nội dung ứng dụng.

### Câu 4
Trong `https` + `example.com` + `/products` + `?id=10`, phần `example.com` là gì?

A. Query string  
B. Đường dẫn  
C. Giao thức  
D. Domain name  

**Đáp án:** D. **Giải thích:** `https` là giao thức, `/products` là đường dẫn, `?id=10` là query string. Domain là `example.com`.

### Câu 5
Giả sử website portfolio nhỏ có ít lượt truy cập, ngân sách hạn chế và chủ dự án muốn cấu hình đơn giản. Lựa chọn nào có thể phù hợp để bắt đầu?

A. Dedicated hosting bắt buộc vì mọi website cần máy riêng  
B. Shared hosting hoặc dịch vụ hosting tĩnh đơn giản  
C. Cụm cloud nhiều máy vì luôn rẻ và dễ quản trị nhất  
D. Chỉ mua domain, vì domain cũng là nơi chạy website  

**Đáp án:** B. **Giải thích:** Với dự án nhỏ và nhu cầu đơn giản, shared hoặc hosting tĩnh có thể đủ. Dedicated có thể dư thừa, cloud cần cân nhắc độ phức tạp và chi phí, còn domain không thay thế hosting.

### Câu 6
Chọn các nhận định đúng về registrar. (chọn nhiều)

A. Có thể hỗ trợ kiểm tra tên miền còn khả dụng hay không  
B. Luôn là máy chủ nhận request HTTP của website  
C. Có thể hỗ trợ đăng ký, quản lý và gia hạn tên miền  
D. Có thể hỗ trợ một số cấu hình liên quan domain hoặc DNS  

**Đáp án:** A, C, D. **Giải thích:** Registrar hỗ trợ đăng ký và quản lý tên miền, thường có công cụ kiểm tra và cấu hình. Nó không mặc nhiên là web server nhận HTTP request.

### Câu 7
Đúng hay sai: DNS là tên khác của domain name, nên hai khái niệm có thể dùng thay thế nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Domain là tên; DNS là hệ thống tra cứu tên đó thành thông tin như địa chỉ IP. Chúng liên quan nhưng không đồng nghĩa.

### Câu 8
Đúng hay sai: Nếu resolver đã có kết quả DNS phù hợp trong cache, truy vấn có thể không cần đi lại qua root, TLD và authoritative server.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Resolver có thể trả kết quả đã lưu trong cache khi kết quả còn được dùng. Do đó các tầng không nhất thiết được hỏi lại trong mỗi lần truy cập.

### Câu 9
Bản ghi nào ánh xạ tên miền đến địa chỉ IPv4?

A. MX  
B. CNAME  
C. A  
D. AAAA  

**Đáp án:** C. **Giải thích:** A record dùng cho IPv4; AAAA dùng IPv6. CNAME biểu thị bí danh và MX liên quan đến máy chủ thư.

### Câu 10
Trong một lượt phân giải DNS đầy đủ, tầng nào nắm câu trả lời có thẩm quyền về bản ghi của tên miền?

A. Root server  
B. TLD server  
C. Trình duyệt  
D. Authoritative server  

**Đáp án:** D. **Giải thích:** Authoritative server lưu các bản ghi chính thức của vùng tên miền. Root và TLD hướng truy vấn đến bước tiếp theo; trình duyệt là phía khởi tạo truy cập.

### Câu 11
Giả sử một ứng dụng backend cần môi trường runtime riêng, quyền cấu hình server và tài nguyên phù hợp dự án vừa. Lựa chọn nào thường đáng cân nhắc?

A. VPS hoặc cloud hosting  
B. Chỉ registrar, vì registrar cấp runtime  
C. Dedicated server luôn là lựa chọn duy nhất  
D. Shared hosting bất kể giới hạn cấu hình  

**Đáp án:** A. **Giải thích:** VPS hoặc cloud có thể cung cấp độ linh hoạt và quyền cấu hình phù hợp backend. Registrar không cấp runtime; dedicated có thể quá mức; shared hosting có thể giới hạn quyền kiểm soát.

### Câu 12
Hãy sắp xếp luồng cơ bản sau khi người dùng nhập một domain và resolver chưa có kết quả: máy người dùng nhận IP, resolver hỏi root/TLD/authoritative khi cần, trình duyệt gửi request đến server, server trả response.

**Đáp án:** Resolver hỏi các tầng DNS cần thiết và nhận câu trả lời từ authoritative; resolver trả IP cho máy người dùng; trình duyệt kết nối server và gửi request; server trả response để trình duyệt hiển thị website.

### Câu 13
Bản ghi MX của một domain dùng để chỉ định điều gì?

A. Máy chủ nhận email cho miền  
B. Địa chỉ IPv4 của website  
C. Bí danh của một hostname khác  
D. Địa chỉ IPv6 của website  

**Đáp án:** A. **Giải thích:** MX chỉ định máy chủ nhận thư. IPv4 thường dùng A, IPv6 dùng AAAA, còn bí danh dùng CNAME.

### Câu 14
Đúng hay sai: Hosting có thể bao gồm lưu trữ, tài nguyên chạy ứng dụng, hạ tầng mạng, bảo mật và hỗ trợ kỹ thuật; phạm vi cụ thể phụ thuộc dịch vụ và gói.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hosting không chỉ là chỗ đặt file. Dịch vụ có thể cung cấp runtime, database, SSL/TLS, sao lưu, firewall hoặc hỗ trợ, nhưng những gì có sẵn tùy nhà cung cấp và gói.

### Câu 15
Nêu hai yếu tố cần cân nhắc khi chọn hosting và giải thích ngắn gọn.

**Đáp án:** Có thể xét lưu lượng và khả năng mở rộng để tránh thiếu tài nguyên khi nhu cầu tăng; đồng thời xét ngân sách, kỹ năng quản trị, yêu cầu bảo mật và mức hỗ trợ cần thiết để chọn mô hình vận hành phù hợp.

## 9. Tóm tắt kiến thức
- Domain là tên dễ nhớ; IP là địa chỉ mạng để thiết bị liên lạc; DNS tra cứu tên miền thành thông tin cần thiết.
- URL là địa chỉ đầy đủ của tài nguyên, thường gồm giao thức, domain, đường dẫn và query string.
- Resolver nhận yêu cầu DNS; root và TLD chỉ đường; authoritative server nắm DNS record chính thức; cache có thể giúp bỏ qua truy vấn lặp.
- A, AAAA, CNAME và MX phục vụ các mục đích khác nhau: IPv4, IPv6, bí danh và thư điện tử.
- Hosting cung cấp tài nguyên để website chạy; domain, server, hosting và website có liên quan nhưng không đồng nghĩa.
- Shared hosting thường dễ tiếp cận; VPS linh hoạt hơn; dedicated dành riêng máy; cloud cho phép cấp phát linh hoạt. Chọn theo nhu cầu thực tế.
- Triển khai thường gồm chuẩn bị code và cấu hình, chọn hosting, deploy, cấu hình runtime, kết nối domain qua DNS, cài HTTPS và kiểm tra hoạt động.

## 10. Bài học tiếp theo
Tiếp tục với [Trình duyệt, HTML, CSS và JavaScript](../04-trinh-duyet-va-vong-doi-trang-web/01-trinh-duyet-html-css-va-javascript.md) để tìm hiểu các thành phần phía trình duyệt và cách chúng tham gia vào trải nghiệm web.
