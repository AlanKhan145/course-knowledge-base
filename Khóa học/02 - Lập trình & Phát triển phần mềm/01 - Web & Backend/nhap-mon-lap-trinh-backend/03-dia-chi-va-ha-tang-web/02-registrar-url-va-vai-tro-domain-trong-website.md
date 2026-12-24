---
id: "backend--17"
title: "Registrar, URL và vai trò domain trong website"
description: "Giải thích được registrar, phân biệt domain với IP và URL, đồng thời mô tả cách domain tham gia vào luồng truy cập website."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "domain", "url"]
objectives:
  - "Giải thích vai trò của registrar trong đăng ký và quản lý tên miền."
  - "Phân biệt domain name, IP address và URL qua cấu trúc và ví dụ."
  - "Liệt kê lợi ích của domain và các thành phần cần có để website hoạt động."
  - "Mô tả luồng từ lúc nhập domain đến khi trình duyệt hiển thị website."
prerequisites:
  - "Domain name, IP address và cách phân giải tên miền"
assessment: true
---

# Registrar, URL và vai trò domain trong website
> [!SUMMARY] Tóm tắt nhanh
> Domain giúp con người nhớ địa chỉ dịch vụ web; registrar hỗ trợ đăng ký và quản lý tên miền, còn URL cho biết địa chỉ đầy đủ của một tài nguyên. Hiểu rõ các khái niệm này giúp bạn phân tích cách một website được truy cập và triển khai.

## 1. Tổng quan
Muốn người khác truy cập website, ta cần một địa chỉ dễ nhớ và một hệ thống phía sau có thể nhận request. Domain name cung cấp tên dễ dùng, nhưng nó không tự chứa website hay tự biến thành server. Registrar là nơi hỗ trợ đăng ký, quản lý và gia hạn tên miền; URL thì chỉ rõ tài nguyên cần truy cập. Bài này nối kiến thức về domain và IP với công việc triển khai web, trước khi chuyển sang tìm hiểu hosting.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của registrar trong đăng ký và quản lý tên miền.
- [ ] Phân biệt domain name, IP address và URL qua cấu trúc và ví dụ.
- [ ] Liệt kê lợi ích của domain và các thành phần cần có để website hoạt động.
- [ ] Mô tả luồng từ lúc nhập domain đến khi trình duyệt hiển thị website.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Domain name, IP address và cách phân giải tên miền](./01-domain-name-ip-address-va-cach-phan-giai-ten-mien.md). Hai ý cần nhớ: domain là tên dễ đọc gắn với địa chỉ mạng; DNS giúp tra cứu thông tin để máy có thể tìm đích kết nối. Tên miền có thể gồm nhãn ở nhiều cấp, chẳng hạn `example.com` có `example` là **second-level domain** (tên miền cấp hai) và `.com` là **top-level domain** (tên miền cấp cao nhất).

## 4. Thử đoán trước
1. Nếu một công ty đã đăng ký domain, website của họ chắc chắn đã chạy chưa? Vì sao?
2. Trong `https example.com/products?id=10`, phần nào là domain?
3. Vì sao người dùng thường chia sẻ tên miền thay vì địa chỉ IP?

## 5. Kiến thức cốt lõi

### 5.1. Registrar là đơn vị đăng ký tên miền
**Registrar** (nhà đăng ký tên miền) là đơn vị cung cấp dịch vụ để cá nhân hoặc tổ chức đăng ký và quản lý tên miền. Khi muốn có một tên như `myshop.com`, bạn thường kiểm tra và đăng ký qua registrar. Tên miền cần được ghi nhận trong hệ thống quản lý tên miền phù hợp; bạn không thể tùy ý đặt một tên rồi mặc nhiên được toàn Internet công nhận.

Registrar thường hỗ trợ kiểm tra tên còn đăng ký được hay không, đăng ký hoặc mua quyền sử dụng, lưu thông tin quản lý, gia hạn và chỉnh một số thiết lập liên quan. Tùy dịch vụ, họ cũng cung cấp giao diện để cấu hình tên miền sử dụng hệ thống DNS hoặc trỏ tới hạ tầng hosting. Registrar không nhất thiết là đơn vị vận hành server chứa website.

Có thể hình dung registrar giống nơi làm thủ tục đăng ký một biển số hay một tên tài sản số. Phép so sánh này chỉ giúp hiểu vai trò đăng ký; tên miền không phải biển số xe và registrar không tạo ra nội dung website.

### 5.2. Domain name làm Internet dễ dùng hơn
**Domain name** (tên miền) là tên dạng chữ giúp người dùng gọi đến website hoặc dịch vụ. So với một địa chỉ số như `198.51.100.42`, tên `abcshop.com` thường dễ nhớ, dễ đọc và dễ chia sẻ hơn. Người dùng chỉ cần nhập tên; hệ thống mạng xử lý việc tìm địa chỉ phù hợp ở phía sau.

Tên miền còn có thể gắn với doanh nghiệp, sản phẩm hoặc tổ chức để hỗ trợ nhận diện thương hiệu. Các ví dụ quen thuộc như `nike.com`, `microsoft.com` và `openai.com` cho thấy tên miền có thể liên hệ với tên tổ chức. Một tên phù hợp giúp địa chỉ website rõ ràng, chuyên nghiệp và dễ ghi nhớ hơn, nhưng tự nó không bảo đảm uy tín hay chất lượng dịch vụ.

### 5.3. Domain, IP và URL là ba khái niệm khác nhau
**IP address** (địa chỉ IP) là địa chỉ số dùng trong giao tiếp mạng. Domain là tên thuận tiện cho con người; DNS hỗ trợ tra cứu từ tên sang thông tin địa chỉ cần thiết. **URL** (địa chỉ tài nguyên thống nhất) là địa chỉ đầy đủ chỉ một tài nguyên trên web, thường gồm giao thức, domain, đường dẫn và có thể có query string.

| Thành phần | Ví dụ | Vai trò |
|---|---|---|
| Giao thức | `https` | Cho biết cách truy cập tài nguyên |
| Domain name | `example.com` | Tên miền của website hoặc dịch vụ |
| Đường dẫn | `/products` | Chỉ tài nguyên hoặc route được yêu cầu |
| Query string | `?id=10` | Mang tham số của request |
| URL đầy đủ | `https example.com/products?id=10` | Địa chỉ hoàn chỉnh của tài nguyên |

Vì vậy, trong `https openai.com/blog`, domain là `openai.com`, còn toàn bộ chuỗi là URL. Đường dẫn và query string không phải là một phần của domain.

### 5.4. Luồng truy cập từ domain đến website
Khi người dùng nhập `www.example.com`, trình duyệt cần tìm thông tin mạng tương ứng rồi gửi request đến server. DNS tham gia tra cứu, IP giúp định vị điểm kết nối, server xử lý request và trả dữ liệu để trình duyệt hiển thị.

```mermaid
flowchart LR
 A["Nhập domain"] --> B["Tra cứu DNS"]
 B --> C["Nhận thông tin IP"]
 C --> D["Kết nối và gửi request"]
 D --> E["Server trả nội dung"]
 E --> F["Trình duyệt hiển thị"]
```

### 5.5. Domain là một phần của hệ thống web
Tên miền không đồng nghĩa với website. Website thực tế còn có server, source code, database, nội dung và cấu hình hosting. Domain chỉ là địa chỉ dễ nhớ; để hoạt động bình thường, hệ thống cần có nơi phục vụ website và cấu hình DNS phù hợp.

## 6. Giải thích chi tiết
Hãy liên tưởng IP như tọa độ kỹ thuật hoặc mã định danh chính xác của một địa điểm, domain như tên địa điểm dễ nhớ, còn DNS như người chỉ đường hoặc sổ tra cứu. Với danh bạ điện thoại, ta thường nhớ tên người rồi tra số; trên Internet, người dùng nhập domain, hệ thống tra cứu thông tin và máy dùng địa chỉ mạng để kết nối. Những phép so sánh này giải thích vì sao domain hữu ích, nhưng không nên hiểu DNS như một danh bạ duy nhất hay domain như địa chỉ IP.

Registrar giúp bạn đăng ký, quản lý và gia hạn quyền sử dụng tên miền. Khi cấu hình tên miền, bạn có thể chọn hệ thống DNS hoặc thiết lập thông tin cần thiết để tên miền dẫn người dùng tới dịch vụ phù hợp. Việc có tài khoản tại registrar không đồng nghĩa registrar đang chạy ứng dụng của bạn. Hạ tầng hosting và cấu hình DNS là những phần riêng, dù có thể được bán chung trong một gói dịch vụ.

> [!TIP] Mẹo đọc URL
> Tách URL thành giao thức, domain, đường dẫn và query string. Cách này giúp bạn biết trình duyệt truy cập dịch vụ nào và yêu cầu tài nguyên nào.

Đối với lập trình viên, phân biệt các khái niệm này có ích khi phát triển và triển khai ứng dụng. Trên máy cá nhân, ứng dụng có thể được truy cập qua `localhost`; môi trường thật có thể dùng `myapp.com`. Khi deploy, cần biết domain đang trỏ về đâu, DNS đang được quản lý ở đâu và server nhận request theo domain nào. API, hosting và email theo domain cũng thường gắn với tên miền, nhưng mỗi dịch vụ cần cấu hình riêng.

> [!WARNING] Domain chưa đủ
> Đăng ký được domain không có nghĩa website đã chạy. Nếu chưa có server hoặc hosting, chưa có nội dung ứng dụng, hoặc DNS chưa được cấu hình đúng, người dùng có thể không truy cập được website như mong muốn.

DNS có thể trả thông tin IP, nhưng quan hệ giữa một domain và một server không phải lúc nào cũng là một-một. Hệ thống thực tế có thể dùng nhiều máy chủ hoặc lớp trung gian. Ở mức nhập môn, hãy giữ ý chính: domain dễ nhớ cho người, còn hệ thống phía sau dùng DNS và thông tin mạng để đưa request tới dịch vụ.

## 7. Ví dụ minh họa
Giả sử Mai triển khai cửa hàng trực tuyến và đăng ký `mayxanh.example` qua một registrar. Tên miền giúp khách nhớ địa chỉ cửa hàng thay vì phải ghi nhớ một dãy IP.

1. Mai kiểm tra tên miền còn có thể đăng ký và hoàn tất đăng ký qua registrar. Registrar ghi nhận quyền quản lý tên miền và cung cấp nơi cấu hình các thiết lập liên quan.
2. Mai chuẩn bị ứng dụng, nội dung và server hoặc hosting. Tên miền hiện tại chưa làm những phần này thay cô.
3. Mai cấu hình DNS để domain dẫn tới hạ tầng đang phục vụ ứng dụng. Việc cấu hình cụ thể tùy nhà cung cấp và kiến trúc triển khai.
4. Khách nhập `https mayxanh.example/products?id=10`. Domain là `mayxanh.example`; `/products` là đường dẫn; `?id=10` là query string.
5. Trình duyệt tra cứu DNS, nhận thông tin cần cho kết nối, rồi gửi request tới server. Server phản hồi và trình duyệt hiển thị nội dung sản phẩm.

Lý do cần tách từng bước là mỗi phần giải quyết một việc: registrar quản lý tên miền, DNS hỗ trợ tra cứu, server phục vụ ứng dụng, còn URL nêu tài nguyên khách muốn truy cập.

## 8. Thực hành
Bạn định đưa một trang giới thiệu sản phẩm lên mạng. Hãy phân tích URL `https mayxanh.example/catalog?item=7` và mô tả các thành phần còn cần để người dùng truy cập được trang.

- [ ] Gạch chân phần domain trong URL.
- [ ] Ghi riêng giao thức, đường dẫn và query string.
- [ ] Nêu registrar xử lý việc gì trong tình huống này.
- [ ] Liệt kê các thành phần ngoài domain cần có để website hoạt động.
- [ ] Viết luồng ngắn từ lúc khách nhập URL đến lúc thấy trang.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Domain là `mayxanh.example`; giao thức là `https`; đường dẫn là `/catalog`; query string là `?item=7`. Registrar hỗ trợ đăng ký và quản lý tên miền. Website còn cần ứng dụng hoặc nội dung, server hay hosting, cùng cấu hình DNS để đưa request tới dịch vụ. Trình duyệt tra cứu DNS, kết nối tới server, gửi request; server trả nội dung để trình duyệt hiển thị.

</details>

## 9. Những lỗi thường gặp
- **Nhầm domain với website** — domain là tên truy cập; website còn có server, mã nguồn, dữ liệu, nội dung và cấu hình.
- **Nhầm domain với IP** — domain là tên dễ nhớ, IP là địa chỉ số dùng trong kết nối mạng.
- **Nhầm URL với domain** — domain chỉ là một phần; URL có thể gồm giao thức, domain, đường dẫn và tham số.
- **Cho rằng có domain là website tự chạy** — cần hạ tầng phục vụ ứng dụng và DNS phù hợp thì việc truy cập mới hoạt động.

## 10. Giải thích bằng lời của bạn
1. Registrar hỗ trợ chủ tên miền trong những việc nào?
2. Hãy giải thích sự khác nhau giữa domain, IP và URL bằng một ví dụ.
3. Vì sao domain giúp việc dùng và chia sẻ website thuận tiện hơn?
4. Kể lại luồng từ lúc nhập domain đến khi trình duyệt hiển thị trang.

## 11. Câu hỏi ôn tập

### Câu 1
Registrar thường hỗ trợ công việc nào?

A. Đăng ký, quản lý và gia hạn tên miền  
B. Viết toàn bộ mã nguồn website theo yêu cầu  
C. Thay DNS bằng một giao thức trình duyệt mới  
D. Lưu mọi database của website đã đăng ký tên miền  

**Đáp án:** A. **Giải thích:** Registrar hỗ trợ đăng ký và quản lý tên miền. Việc viết ứng dụng, vận hành database hay thay giao thức trình duyệt không phải chức năng cốt lõi của registrar.

### Câu 2
Trong `https example.com/products?id=10`, thành phần nào là domain name?

A. `https`  
B. `example.com`  
C. `/products`  
D. `?id=10`  

**Đáp án:** B. **Giải thích:** `example.com` là tên miền; các phần còn lại lần lượt là giao thức, đường dẫn và query string.

### Câu 3
Lợi ích nào phù hợp nhất với domain name?

A. Domain tự lưu source code và database của website  
B. Domain bảo đảm server luôn phản hồi request  
C. Domain tạo tên dễ nhớ để người dùng truy cập dịch vụ  
D. Domain loại bỏ mọi thiết lập DNS khi triển khai  

**Đáp án:** C. **Giải thích:** Domain giúp người dùng nhớ và chia sẻ địa chỉ thuận tiện. Nó không lưu ứng dụng, bảo đảm server hoạt động hay loại bỏ DNS.

### Câu 4
Cách nào mô tả đúng quan hệ giữa domain và website?

A. Website là một dạng tên miền cấp cao nhất  
B. Domain và website là cùng một thành phần kỹ thuật  
C. Website chỉ gồm một địa chỉ IP duy nhất  
D. Domain là địa chỉ dễ nhớ; website còn cần ứng dụng và hạ tầng phục vụ  

**Đáp án:** D. **Giải thích:** Domain là tên truy cập, còn website cần server hoặc hosting, mã nguồn, dữ liệu, nội dung và cấu hình thích hợp.

### Câu 5
Chọn nhiều thành phần có thể xuất hiện trong một URL đầy đủ (chọn nhiều).

A. Giao thức như `https`  
B. Đường dẫn như `/products`  
C. Query string như `?id=10`  
D. Database bắt buộc được nhúng vào URL  

**Đáp án:** A, B, C. **Giải thích:** URL có thể gồm giao thức, đường dẫn và query string. Database là thành phần hệ thống phía sau, không phải phần bắt buộc của URL.

### Câu 6
Đúng hay sai: Khi đã đăng ký domain, website chắc chắn hoạt động dù chưa có hosting và chưa cấu hình DNS.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Domain chỉ là địa chỉ dễ nhớ. Website cần nơi phục vụ ứng dụng và cấu hình DNS phù hợp để người dùng truy cập.

### Câu 7
Vì sao người dùng thường nhập domain thay vì nhớ IP, và vai trò gì còn lại cho máy tính?

**Đáp án:** Domain là tên dễ đọc, dễ nhớ và dễ chia sẻ; DNS hỗ trợ tra cứu thông tin địa chỉ, rồi máy tính dùng IP để kết nối tới server và gửi request.

## 12. Tóm tắt kiến thức
- Registrar hỗ trợ đăng ký, quản lý, gia hạn và một số thiết lập tên miền.
- Domain giúp người dùng nhớ, chia sẻ và nhận diện dịch vụ web dễ hơn địa chỉ IP.
- Domain là một phần của URL; URL có thể gồm giao thức, domain, đường dẫn và query string.
- DNS hỗ trợ tra cứu; máy tính dùng thông tin mạng như IP để kết nối tới server.
- Có domain chưa đủ để website hoạt động: còn cần ứng dụng, server hoặc hosting và cấu hình phù hợp.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Khái niệm nên đọc thêm: URL, DNS, domain name, registrar, IP address.

## 14. Bài học tiếp theo
Đọc [Hosting là gì và cách website được lưu trữ](./03-hosting-la-gi-va-cach-website-duoc-luu-tru.md) để hiểu nơi ứng dụng và nội dung website được phục vụ sau khi domain đã được đăng ký và cấu hình.
