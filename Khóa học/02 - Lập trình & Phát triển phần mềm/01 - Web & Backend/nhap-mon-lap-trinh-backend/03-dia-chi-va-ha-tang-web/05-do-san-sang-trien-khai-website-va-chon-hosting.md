---
id: "backend--20"
title: "Độ sẵn sàng, triển khai website và chọn hosting"
description: "Giải thích độ sẵn sàng, mô tả quy trình triển khai website và vận dụng tiêu chí để chọn hosting phù hợp với dự án."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "web", "hosting", "deployment"]
objectives:
  - "Giải thích độ sẵn sàng của website và các yếu tố ảnh hưởng đến khả năng truy cập ổn định."
  - "Mô tả các bước triển khai website từ chuẩn bị mã nguồn đến kiểm tra sau khi kết nối domain."
  - "So sánh tự host ở nhà với hosting dịch vụ và chọn loại hosting theo nhu cầu dự án."
  - "Vận dụng tiêu chí lưu lượng, kỹ năng, ngân sách, bảo mật và khả năng mở rộng để lập phương án hosting."
prerequisites:
  - "Các loại hosting và dịch vụ hosting thường cung cấp"
assessment: true
---

# Độ sẵn sàng, triển khai website và chọn hosting
> [!SUMMARY] Tóm tắt nhanh
> Website cần một môi trường chạy ổn định và quy trình triển khai có kiểm tra để người dùng truy cập được. Bài này giúp bạn hiểu độ sẵn sàng, đưa code lên hosting và chọn mức dịch vụ vừa đủ cho dự án.

## 1. Tổng quan
Một website đã viết xong trên máy phát triển vẫn chưa tự động sẵn sàng cho người dùng trên Internet. Bạn cần đưa mã nguồn và cấu hình lên môi trường chạy, kết nối domain, kiểm tra HTTPS và theo dõi hoạt động. Môi trường hosting ảnh hưởng đến tốc độ, khả năng truy cập, bảo mật và công sức vận hành. Bài này nối tiếp phần các loại hosting, tập trung vào triển khai và ra quyết định phù hợp thay vì chọn dịch vụ chỉ vì tên gọi hoặc cấu hình lớn.

## 2. Mục tiêu học tập
- [ ] Giải thích độ sẵn sàng của website và các yếu tố ảnh hưởng đến khả năng truy cập ổn định.
- [ ] Mô tả các bước triển khai website từ chuẩn bị mã nguồn đến kiểm tra sau khi kết nối domain.
- [ ] So sánh tự host ở nhà với hosting dịch vụ và chọn loại hosting theo nhu cầu dự án.
- [ ] Vận dụng tiêu chí lưu lượng, kỹ năng, ngân sách, bảo mật và khả năng mở rộng để lập phương án hosting.

## 3. Kiến thức cần chuẩn bị
Đọc [Các loại hosting và dịch vụ hosting thường cung cấp](./04-cac-loai-hosting-va-dich-vu-hosting-thuong-cung-cap.md) để nhớ điểm khác nhau giữa shared hosting, VPS, dedicated hosting và cloud hosting. Hai khái niệm cần nhớ là **domain name** (tên miền, địa chỉ dễ nhớ của website) và **server** (máy chủ hoặc hệ thống xử lý request, lưu trữ và trả response). Domain dẫn người dùng đến dịch vụ; nó không tự chạy ứng dụng.

## 4. Thử đoán trước
1. Nếu website chỉ chạy trên máy tính ở nhà, điều gì có thể khiến người dùng không truy cập được?
2. Portfolio ít người xem có nhất thiết cần máy chủ riêng mạnh không?
3. Sau khi đưa code lên hosting, vì sao vẫn cần kiểm tra domain và HTTPS?

## 5. Kiến thức cốt lõi

### 5.1. Độ sẵn sàng là khả năng truy cập ổn định
**Reliable website availability** (độ sẵn sàng đáng tin cậy của website) là mục tiêu để website sẵn sàng cho người dùng trong phần lớn thời gian, hạn chế **downtime** (thời gian dịch vụ ngừng hoạt động), giữ kết nối ổn định và phản hồi tốt. Đây không phải lời hứa rằng website sẽ không bao giờ gặp sự cố. Hosting kém hoặc cấu hình không phù hợp có thể làm website chậm, dễ sập, khó truy cập và khiến trải nghiệm người dùng xấu đi. Hosting tốt hơn có thể hỗ trợ độ sẵn sàng cao hơn, nhưng ứng dụng, mạng, database và cách vận hành cũng góp phần quyết định.

### 5.2. Triển khai là chuỗi công việc có thứ tự
**Deployment** (triển khai) là đưa ứng dụng từ môi trường phát triển lên môi trường có thể phục vụ người dùng. Quy trình cơ bản gồm chuẩn bị code frontend, backend nếu có, cấu hình môi trường và database; chọn hosting; đưa code lên; cài runtime và web server; kết nối domain; cài HTTPS; kiểm tra chức năng, log và hiệu năng cơ bản.

Có thể upload file, dùng Git pull, CI/CD, Docker hoặc công cụ deploy của nhà cung cấp. **CI/CD** (tích hợp và phân phối/triển khai liên tục) tự động hóa một phần quy trình xây dựng và đưa thay đổi lên môi trường chạy. Cách chọn phụ thuộc dự án và trình độ vận hành; không có một cách phù hợp cho mọi trường hợp.

```mermaid
flowchart LR
A["Chuẩn bị code và cấu hình"] --> B["Chọn hosting"]
B --> C["Đưa code lên server"]
C --> D["Cài runtime và cấu hình"]
D --> E["Kết nối domain và HTTPS"]
E --> F["Kiểm tra, theo dõi log"]
```

### 5.3. Hosting dịch vụ và tự host ở nhà
Bạn có thể bật máy tính cá nhân và tự chạy website để thử nghiệm hoặc học tập. Nhưng máy có thể bị tắt, mạng gia đình có thể thiếu ổn định, cấu hình truy cập công khai và bảo mật có thể phức tạp. Dịch vụ hosting chuyên nghiệp thường có mạng ổn định hơn, máy chủ chuyên dụng hơn, băng thông tốt hơn, hỗ trợ kỹ thuật, khả năng mở rộng và môi trường trung tâm dữ liệu được chuẩn hóa hơn. Mức độ cụ thể tùy nhà cung cấp và gói dịch vụ.

| Tiêu chí | Tự host ở nhà | Hosting dịch vụ |
|---|---|---|
| Mục đích phù hợp | Học, thử nghiệm nội bộ | Phục vụ website thực tế |
| Kết nối và độ ổn định | Phụ thuộc thiết bị, điện và mạng nhà | Thường có hạ tầng mạng và vận hành chuyên dụng |
| Bảo mật, hỗ trợ | Bạn tự cấu hình và xử lý | Có thể có công cụ bảo mật và hỗ trợ theo gói |
| Mở rộng | Thường phải tự nâng cấp thiết bị | Có thể nâng tài nguyên theo dịch vụ |

### 5.4. Chọn hosting theo nhu cầu
Portfolio cá nhân ít traffic, có giới thiệu, dự án, liên hệ và vài hình ảnh thường có thể dùng shared hosting hoặc cloud/static hosting đơn giản, với ưu tiên chi phí thấp và triển khai dễ. Website bán hàng nhỏ có giỏ hàng, backend, database và đăng nhập thường cần môi trường backend, hiệu năng tốt hơn và HTTPS; VPS hoặc cloud có thể phù hợp. Hệ thống lớn có nhiều người dùng đồng thời, API, database lớn, xử lý ảnh/video, cần scale và bảo mật cao có thể cân nhắc dedicated hoặc cloud quy mô lớn.

**Scale** (mở rộng năng lực phục vụ) có thể là tăng tài nguyên hoặc bố trí hệ thống để xử lý tải cao hơn. Chọn hosting cần xét loại dự án, lưu lượng, kỹ năng quản trị, ngân sách, bảo mật, backup, SSL/TLS, uptime, hỗ trợ, firewall và monitoring. Shared thường rẻ nhất; dedicated thường đắt nhất; cloud linh hoạt nhưng phải kiểm soát chi phí. Đây là so sánh khái quát, giá thực tế phụ thuộc nhà cung cấp và cấu hình.

## 6. Giải thích chi tiết

### Từ code đến website được phục vụ
Trước hết xác định ứng dụng có những phần nào. Website tĩnh có thể chỉ cần file frontend; ứng dụng fullstack còn cần backend, runtime và database. Sau đó chọn hosting hỗ trợ những thành phần đó. Ví dụ, nếu backend dùng Node.js mà môi trường chỉ phục vụ tệp tĩnh, code backend không thể chạy ở đó như một ứng dụng server thông thường.

Tiếp theo, đưa code lên server bằng phương thức phù hợp. Upload file đơn giản nhưng dễ thao tác thủ công; Git pull thuận tiện khi quản lý phiên bản; CI/CD giúp lặp lại quy trình nhất quán; Docker đóng gói ứng dụng cùng môi trường cần thiết; công cụ deploy của nhà cung cấp có thể giảm việc cấu hình tay. Dù dùng cách nào, cần cấu hình runtime như Node.js, PHP hoặc Python, web server như Nginx hoặc Apache, và biến môi trường. Biến môi trường thường chứa cấu hình theo môi trường chạy; bí mật như mật khẩu database không nên đưa vào mã nguồn công khai.

Database cần được tạo hoặc kết nối theo cấu hình phù hợp. Sau đó domain được trỏ đến hosting thông qua DNS records, nameserver hoặc IP server tùy mô hình. Cuối cùng cài SSL/TLS để bật HTTPS, mở website kiểm tra các luồng quan trọng, xem log lỗi và kiểm tra hiệu năng cơ bản. Việc cài HTTPS một mình không đảm bảo ứng dụng an toàn: còn cần bảo vệ tài khoản, dữ liệu và cấu hình server.

> [!TIP] Kiểm tra theo lớp
> Khi website không mở được, kiểm tra lần lượt: ứng dụng có chạy không, server có nhận kết nối không, domain có trỏ đúng không, rồi mới xem lỗi trình duyệt hoặc giao diện. Cách tách lớp giúp khoanh vùng nguyên nhân nhanh hơn.

### Độ sẵn sàng không chỉ là chọn gói hosting
Hosting tốt là một phần của độ sẵn sàng. Code lỗi, database quá tải, cấu hình sai, chứng chỉ HTTPS hết hạn hoặc thao tác triển khai thiếu kiểm tra vẫn có thể làm dịch vụ ngừng hoạt động. Backup giúp khôi phục dữ liệu trong một số sự cố; monitoring (giám sát) giúp phát hiện tình trạng bất thường; firewall hỗ trợ kiểm soát lưu lượng. Các biện pháp này cần được cấu hình và kiểm tra, không tự phát huy chỉ vì gói hosting có tên cao cấp.

> [!WARNING] Cảnh báo
> Đừng hiểu “sẵn sàng” là bảo đảm website luôn hoạt động tuyệt đối. Hãy xem phạm vi cam kết, cách hỗ trợ, backup và công cụ giám sát của dịch vụ, đồng thời kiểm tra chính ứng dụng của bạn.

Có domain không có nghĩa là đã có website chạy. Domain là địa chỉ; hosting là nơi lưu và vận hành website. Hosting cũng không chỉ là chỗ chứa file tĩnh: tùy dịch vụ, nó có thể cung cấp môi trường backend, database, bảo mật, hạ tầng mạng, giám sát và hỗ trợ. Một số nơi có dịch vụ đăng ký domain, nhưng domain và hosting vẫn là hai khái niệm khác nhau.

Cloud hosting linh hoạt và có thể mở rộng, nhưng có thể phức tạp hơn, không phải lúc nào cũng rẻ hơn và không cần thiết cho mọi dự án nhỏ. Website không cần loại hosting đắt nhất theo mặc định. Chọn đúng dựa trên quy mô, traffic, ngân sách, kỹ năng và nhu cầu mở rộng sẽ hợp lý hơn chạy theo tên gọi.

## 7. Ví dụ minh họa
Giả sử bạn xây dựng website bán khóa học online gồm frontend cho học viên, backend quản lý tài khoản, database lưu khóa học, tính năng thanh toán và hình ảnh/video giới thiệu.

1. **Liệt kê thành phần:** frontend, backend, database và tệp media. Lý do: mỗi thành phần có nhu cầu chạy và lưu trữ khác nhau.
2. **Chọn hosting:** VPS hoặc cloud hosting là phương án có thể xem xét vì ứng dụng cần backend và database. Chưa cần khẳng định loại nào tốt nhất nếu chưa biết lưu lượng, kỹ năng quản trị và ngân sách.
3. **Chuẩn bị và triển khai:** kiểm tra source code, cấu hình runtime, biến môi trường, web server và kết nối database; đưa code lên bằng Git, CI/CD, Docker hoặc công cụ deploy phù hợp.
4. **Kết nối truy cập:** mua domain, trỏ domain đến server bằng cấu hình DNS thích hợp, rồi cài SSL/TLS để website dùng HTTPS.
5. **Kiểm tra vận hành:** thử đăng nhập, xem khóa học, thực hiện luồng thanh toán thử nghiệm phù hợp, đọc log và kiểm tra hiệu năng cơ bản. Theo dõi hoạt động và chuẩn bị backup để giảm rủi ro.

Trong ví dụ này, domain giúp người dùng nhớ địa chỉ; hosting cung cấp tài nguyên để website chạy; server xử lý request; Internet cho phép người dùng truy cập từ xa. Mua hosting hoặc domain riêng lẻ không thay cho các bước triển khai và kiểm tra còn lại.

## 8. Thực hành
Bạn có portfolio cá nhân ít traffic, chỉ gồm trang giới thiệu, dự án, thông tin liên hệ và vài ảnh. Hãy lập một phương án triển khai ngắn, nêu loại hosting có thể dùng và các bước cần làm. Sau đó đề xuất thay đổi nếu portfolio trở thành website bán hàng nhỏ có backend, database và đăng nhập.

- [ ] Nêu lựa chọn hosting cho portfolio và lý do.
- [ ] Kể thứ tự từ chuẩn bị code đến kiểm tra sau triển khai.
- [ ] Nêu cách kết nối domain và bật HTTPS.
- [ ] Chỉ ra ít nhất hai tiêu chí cần đánh giá lại khi thêm backend và database.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Portfolio ít traffic có thể bắt đầu bằng shared hosting hoặc cloud/static hosting đơn giản, vì yêu cầu chính là phục vụ trang và ảnh với chi phí thấp, dễ triển khai. Chuẩn bị frontend và cấu hình, chọn dịch vụ, upload hoặc deploy code, kết nối domain qua DNS, bật HTTPS rồi kiểm tra trang và log. Khi thêm backend, database và đăng nhập, cần xác nhận hosting hỗ trợ runtime và kết nối database; có thể cân nhắc VPS hoặc cloud. Cần đánh giá lại lưu lượng, bảo mật, backup, kỹ năng quản trị, chi phí và khả năng mở rộng.
</details>

## 9. Những lỗi thường gặp
- **Nhầm domain với hosting** — domain là địa chỉ dễ nhớ; hosting cung cấp nơi và tài nguyên để website chạy.
- **Nhầm hosting chỉ lưu file tĩnh** — tùy dịch vụ, hosting còn có thể chạy backend, kết nối database và cung cấp công cụ vận hành.
- **Nhầm tự host ở nhà với triển khai thực tế ổn định** — tự host có ích khi học, nhưng độ ổn định, mạng, bảo mật và hỗ trợ thường đòi hỏi tự xử lý.
- **Nhầm cloud luôn tốt nhất** — cloud có thể linh hoạt nhưng phức tạp hoặc tốn kém hơn nhu cầu; hãy xét dự án cụ thể.

## 10. Giải thích bằng lời của bạn
1. Bạn sẽ giải thích độ sẵn sàng của website như thế nào?
2. Vì sao có domain mà chưa triển khai hosting thì website vẫn chưa chạy?
3. Hãy kể quy trình triển khai từ code đến kiểm tra HTTPS theo cách bạn hiểu.
4. Với một dự án nhỏ, bạn sẽ cân nhắc những yếu tố nào trước khi chọn hosting?

## 11. Câu hỏi ôn tập

### Câu 1
Khái niệm nào mô tả mục tiêu để website có thể truy cập ổn định trong phần lớn thời gian và hạn chế thời gian ngừng hoạt động?

A. Độ sẵn sàng của website  
B. Đăng ký domain  
C. Tối ưu giao diện  
D. Lưu trữ bản sao trên laptop  

**Đáp án:** A. **Giải thích:** Độ sẵn sàng nói về khả năng dịch vụ có thể truy cập và hoạt động ổn định. Các lựa chọn còn lại là công việc hoặc khái niệm khác.

### Câu 2
Vì sao portfolio cá nhân ít traffic có thể phù hợp với shared hosting hoặc cloud/static hosting đơn giản?

A. Vì mọi portfolio đều cần database lớn  
B. Vì nhu cầu ít và ưu tiên chi phí thấp, triển khai dễ  
C. Vì domain có thể thay thế nơi chạy website  
D. Vì dedicated server không thể phục vụ website tĩnh  

**Đáp án:** B. **Giải thích:** Portfolio ít traffic, chủ yếu là trang và hình ảnh, thường không cần tài nguyên lớn. Các lựa chọn khác khẳng định sai về database, domain hoặc dedicated server.

### Câu 3
Thứ tự nào hợp lý nhất khi đưa một website lên hosting?

A. Mua domain, bỏ qua code, rồi chờ hosting tự tạo backend  
B. Cài HTTPS, sau đó mới xác định ứng dụng cần chạy ở đâu  
C. Chuẩn bị thành phần, chọn hosting, deploy code, cấu hình môi trường, kết nối domain và kiểm tra  
D. Theo dõi log trước khi có ứng dụng, rồi thay server bằng trình duyệt  

**Đáp án:** C. **Giải thích:** Câu C nêu chuỗi công việc từ chuẩn bị đến kiểm tra. Domain hoặc HTTPS không triển khai ứng dụng thay cho các bước cấu hình.

### Câu 4
(chọn nhiều) Một website bán hàng nhỏ có backend, database và đăng nhập cần xem xét những yếu tố nào khi chọn hosting?

A. Hỗ trợ môi trường backend và kết nối database  
B. Chỉ chọn gói có tên cloud vì luôn rẻ hơn  
C. Bảo mật HTTPS, backup và hỗ trợ phù hợp  
D. Lưu lượng dự kiến, ngân sách và kỹ năng vận hành  

**Đáp án:** A, C, D. **Giải thích:** Runtime, database, bảo mật, backup, hỗ trợ, traffic, ngân sách và kỹ năng đều là tiêu chí thực tế. Cloud không luôn rẻ hơn và không mặc nhiên phù hợp.

### Câu 5
Đúng hay sai: Tự host ở nhà có thể hữu ích để học, còn hosting dịch vụ thường phù hợp hơn khi cần triển khai thực tế ổn định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tự host giúp thử nghiệm, nhưng máy và mạng gia đình có giới hạn. Hosting dịch vụ thường cung cấp hạ tầng mạng, hỗ trợ và khả năng vận hành chuyên dụng hơn.

### Câu 6
Trường hợp nào cho thấy cloud hosting không nhất thiết là lựa chọn tốt nhất?

A. Hệ thống cần mở rộng linh hoạt và đội ngũ kiểm soát được cấu hình  
B. Một dự án nhỏ chưa cần backend nhưng chọn cloud phức tạp vượt khả năng vận hành  
C. Ứng dụng cần tài nguyên thay đổi theo lưu lượng  
D. Nhóm đã xác định rõ ngân sách và cách giám sát chi phí cloud  

**Đáp án:** B. **Giải thích:** Dự án nhỏ có thể không cần độ linh hoạt đi kèm sự phức tạp của cloud. Các tình huống khác có nhu cầu hoặc năng lực phù hợp hơn.

### Câu 7
Vì sao một hosting tốt vẫn không bảo đảm website luôn hoạt động?

**Đáp án:** Hosting chỉ là một phần của độ sẵn sàng. Code lỗi, database quá tải, cấu hình sai hoặc triển khai thiếu kiểm tra vẫn có thể làm dịch vụ gián đoạn; backup và monitoring cần được thiết lập và vận hành phù hợp.

## 12. Tóm tắt kiến thức
- Độ sẵn sàng là mục tiêu giữ website truy cập ổn định trong phần lớn thời gian và hạn chế downtime.
- Triển khai gồm chuẩn bị code, chọn hosting, đưa code lên, cấu hình runtime và web server, kết nối domain, bật HTTPS rồi kiểm tra.
- Tự host ở nhà phù hợp để học; hosting dịch vụ thường có mạng, hạ tầng, hỗ trợ và khả năng mở rộng phù hợp hơn cho triển khai thực tế.
- Chọn hosting theo loại dự án, traffic, kỹ năng, ngân sách, bảo mật, độ ổn định và nhu cầu scale.
- Domain là địa chỉ, hosting là nơi website được lưu và chạy; không phải dự án nào cũng cần dedicated hoặc cloud quy mô lớn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web
- Khái niệm nên tự đọc thêm: Deployment, CI/CD, DNS records, SSL/TLS, monitoring, backup, web server

## 14. Bài học tiếp theo
Tiếp tục với [DNS, phân cấp tên miền và vai trò máy chủ DNS](./06-dns-phan-cap-ten-mien-va-vai-tro-may-chu-dns.md) để hiểu rõ hơn cách domain được phân giải và dẫn người dùng đến nơi website đang chạy.
