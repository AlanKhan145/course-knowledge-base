---
id: "backend--18"
title: "Hosting là gì và cách website được lưu trữ"
description: "Giải thích hosting, phân biệt hosting với website, server và domain, rồi mô tả cách một website được đưa lên Internet và phục vụ request."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "hosting", "domain"]
objectives:
  - "Giải thích hosting cung cấp gì và vì sao website công khai cần môi trường lưu trữ phù hợp."
  - "Phân biệt website, web server, hosting và domain name bằng ví dụ."
  - "Mô tả luồng cơ bản từ lúc trình duyệt truy cập domain đến khi nhận nội dung website."
  - "Liệt kê tài nguyên hosting thường cung cấp và vận dụng tiêu chí cơ bản để chọn môi trường triển khai."
prerequisites:
  - "Registrar, URL và vai trò domain trong website"
assessment: true
---

# Hosting là gì và cách website được lưu trữ
> [!SUMMARY] Tóm tắt nhanh
> Hosting cung cấp chỗ lưu trữ và tài nguyên máy chủ để website có thể chạy, nhận request và trả nội dung qua Internet. Hiểu đúng hosting giúp bạn hình dung đường đi từ domain đến website và chuẩn bị cho việc triển khai ứng dụng backend.

## 1. Tổng quan
Bạn có thể viết một website chạy trên máy tính của mình, nhưng người khác không thể dựa vào đó để truy cập ổn định mọi lúc. Website công khai cần một môi trường có máy chủ, kết nối mạng và tài nguyên phù hợp để tiếp nhận request. Môi trường ấy thường được cung cấp dưới dạng hosting. Bài này nối tiếp phần domain và URL, tập trung vào vai trò của hosting trước khi đi sâu vào các loại dịch vụ và cách chọn ở bài sau.

## 2. Mục tiêu học tập
- [ ] Giải thích hosting cung cấp gì và vì sao website công khai cần môi trường lưu trữ phù hợp.
- [ ] Phân biệt website, web server, hosting và domain name bằng ví dụ.
- [ ] Mô tả luồng cơ bản từ lúc trình duyệt truy cập domain đến khi nhận nội dung website.
- [ ] Liệt kê tài nguyên hosting thường cung cấp và vận dụng tiêu chí cơ bản để chọn môi trường triển khai.

## 3. Kiến thức cần chuẩn bị
Đọc [Registrar, URL và vai trò domain trong website](./02-registrar-url-va-vai-tro-domain-trong-website.md) để nhớ rằng domain là tên dễ đọc mà người dùng nhập vào, còn URL có thể bao gồm domain, đường dẫn và các phần khác. Hai khái niệm cần nhớ là **request** (yêu cầu gửi từ trình duyệt đến máy chủ) và **response** (phản hồi máy chủ gửi lại). DNS giúp tìm địa chỉ IP phù hợp với domain; bài này sẽ dùng ý đó để nối domain với nơi website đang chạy.

## 4. Thử đoán trước
1. Nếu mã website chỉ có trên laptop đang tắt, người khác có truy cập được website đó không? Vì sao?
2. Domain và hosting có phải là cùng một thứ không?
3. Khi trình duyệt gửi request đến website, thành phần nào cần nhận và xử lý request?

## 5. Kiến thức cốt lõi

### 5.1. Hosting là dịch vụ cung cấp nơi chạy website
**Hosting** (dịch vụ lưu trữ và cung cấp tài nguyên máy chủ) cho phép website hoặc ứng dụng hoạt động trên Internet. Bạn đưa mã nguồn, tệp tĩnh, hình ảnh, cấu hình ứng dụng và có thể cả dữ liệu hoặc thông tin kết nối cơ sở dữ liệu lên môi trường máy chủ. Máy chủ có thể chạy ứng dụng và phản hồi người dùng.

Nói đơn giản: bạn đã có code, hình ảnh và dữ liệu; nếu muốn người khác mở website qua Internet, bạn cần nơi để đặt và vận hành các thành phần đó. Hosting là dịch vụ cung cấp nơi cùng tài nguyên cần thiết. Hosting hỗ trợ website được lưu trên máy chủ, chạy liên tục và có thể truy cập từ nhiều nơi qua Internet, tùy cấu hình và chất lượng dịch vụ.

### 5.2. Phân biệt website, server, hosting và domain
**Website** là sản phẩm người dùng truy cập: tập hợp nội dung và chức năng như HTML, CSS, JavaScript, hình ảnh, video, API, backend và kết nối cơ sở dữ liệu. **Server** (máy chủ) là máy tính hoặc hệ thống máy tính dùng để lưu trữ, xử lý request và trả response. Server có thể là máy vật lý, máy ảo hoặc một phần hạ tầng cloud. **Domain name** (tên miền) là tên địa chỉ dễ nhớ, chẳng hạn `myshop.com`. Hosting là dịch vụ cho phép sử dụng một phần hoặc toàn bộ tài nguyên server và thường có thể bao gồm quản lý môi trường đó.

| Thành phần | Vai trò | Ví dụ dễ hình dung |
|---|---|---|
| Website | Nội dung và chức năng được phục vụ | Cửa hàng, trang sản phẩm, API |
| Server | Máy tính/hệ thống vận hành ứng dụng | Máy vật lý, máy ảo, hạ tầng cloud |
| Hosting | Dịch vụ cung cấp quyền dùng tài nguyên server | Nơi lưu tệp và chạy ứng dụng |
| Domain name | Tên giúp người dùng tìm đến dịch vụ | `myshop.com` |

Có thể hình dung website là ngôi nhà hoặc cửa hàng, domain là địa chỉ, hosting là mảnh đất hay chỗ đặt công trình, còn server là máy móc đứng phía sau vận hành. Đây chỉ là phép so sánh: trong thực tế, một website có thể dùng nhiều server và các phần của website có thể được đặt ở các dịch vụ khác nhau.

### 5.3. Vì sao máy cá nhân thường không phù hợp
Bạn có thể viết HTML, CSS, JavaScript hoặc backend bằng Node.js, Python, PHP trên máy cá nhân; ứng dụng cũng có thể dùng database. Nhưng nếu mọi thứ chỉ chạy trên máy đó, máy phải bật, có mạng ổn định, được cấu hình để nhận kết nối và đủ tài nguyên. Máy cá nhân có thể tắt hoặc mất mạng bất cứ lúc nào, nên khó làm điểm phục vụ ổn định cho nhiều người dùng.

Môi trường hosting thường được thiết kế để ứng dụng sẵn sàng phục vụ thường xuyên hơn máy cá nhân thông thường. Nó cung cấp tài nguyên xử lý, lưu trữ, kết nối mạng và môi trường chạy phù hợp. Hosting có thể hỗ trợ nhiều lượt truy cập, nhưng mức đáp ứng thực tế phụ thuộc cấu hình ứng dụng, tài nguyên được cấp, tải truy cập và cách vận hành.

### 5.4. Luồng truy cập website trên hosting
Khi người dùng nhập domain, trình duyệt cần tìm địa chỉ IP qua DNS. Sau đó request đi đến server đang host website. Server có thể trả tệp sẵn có hoặc chạy ứng dụng để xử lý request, rồi gửi response về trình duyệt. Trình duyệt dùng nội dung nhận được để hiển thị website.

```mermaid
flowchart LR
A["Người dùng nhập domain"] --> B["DNS tìm địa chỉ IP"]
B --> C["Request đến server hosting"]
C --> D["Server xử lý hoặc trả tệp"]
D --> E["Response về trình duyệt"]
E --> F["Trình duyệt hiển thị website"]
```

Nếu muốn truy cập bằng domain riêng, cần có domain, cấu hình domain trỏ đến hosting hoặc server, và server phải được cấu hình chạy đúng website. Domain chỉ giúp tìm đường đến nơi phục vụ; có domain không tự động làm website xuất hiện nếu chưa có ứng dụng được triển khai và chạy.

### 5.5. Tài nguyên và môi trường ứng dụng
Hosting không chỉ là chỗ cất tệp. Ứng dụng có thể cần **CPU** (bộ xử lý), **RAM** (bộ nhớ đang dùng), dung lượng ổ đĩa, băng thông mạng, địa chỉ IP hoặc lớp định tuyến, cùng môi trường **runtime** (môi trường thực thi) như Node.js, PHP, Python hoặc Java. Mã backend cần runtime phù hợp; ảnh và tệp tải lên cần nơi lưu; dữ liệu có thể nằm trong database hoặc ở dịch vụ riêng mà ứng dụng kết nối đến.

## 6. Giải thích chi tiết
Khi hosting cung cấp “không gian lưu trữ”, điều đó không nhất thiết nghĩa là chỉ có một thư mục để chép tệp. Một website tĩnh có thể chủ yếu cần nơi phục vụ HTML, CSS, JavaScript và hình ảnh. Ứng dụng backend còn cần tiến trình chạy, cấu hình môi trường, quyền truy cập và kết nối đến các thành phần như database. Người triển khai phải biết mình đang đưa lên những gì và máy chủ cần làm gì với chúng.

> [!TIP] Tách vai trò
> Khi điều tra lỗi truy cập, hãy hỏi lần lượt: domain có phân giải đúng không, server có thể nhận kết nối không, ứng dụng có đang chạy không, và ứng dụng có trả đúng nội dung không. Cách tách câu hỏi giúp tránh quy mọi lỗi về hosting.

> [!WARNING] Domain chưa đủ
> Mua hoặc sở hữu domain không đồng nghĩa với việc đã có website hoạt động. Domain cần được cấu hình để dẫn đến nơi phù hợp, còn hosting/server cần có website được triển khai và cấu hình phục vụ.

Các dịch vụ hosting có thể đi kèm hạ tầng, biện pháp bảo mật, hỗ trợ domain và hỗ trợ kỹ thuật. Mức hỗ trợ cụ thể tùy nhà cung cấp và gói dịch vụ; không nên mặc định rằng mọi hosting đều quản lý toàn bộ bảo mật, ứng dụng hay dữ liệu thay bạn. Shared hosting, VPS, dedicated hosting và cloud hosting là những nhóm phổ biến. Bài kế tiếp sẽ phân biệt các loại này và những dịch vụ thường gặp, nên ở đây chỉ cần nhận ra rằng chúng khác nhau về cách cấp phát và quản lý tài nguyên.

Khi cân nhắc hosting, bắt đầu từ nhu cầu: website tĩnh hay có backend, cần runtime nào, có cần database, dự kiến cách lưu tệp ra sao, cần mức kiểm soát nào và ai sẽ vận hành. Một dự án học tập có thể cần môi trường đơn giản để thử deploy; dịch vụ có người dùng thật cần xem xét thêm độ ổn định, bảo mật, khả năng hỗ trợ và cách mở rộng. Chưa thể chọn chỉ dựa vào tên gói hoặc lời hứa “chạy nhanh”, vì ứng dụng và cấu hình cũng ảnh hưởng kết quả.

Triển khai (**deploy**) là đưa phiên bản ứng dụng lên môi trường hosting và cấu hình để nó chạy. Ở mức tổng quát, ta chuẩn bị code và cấu hình, chọn môi trường tương thích, đưa tệp hoặc bản build lên, thiết lập biến cấu hình và kết nối cần thiết, khởi chạy ứng dụng, rồi kiểm tra bằng domain hoặc địa chỉ được cấp. Chi tiết lệnh triển khai thay đổi theo ngôn ngữ, nền tảng và dịch vụ. Nếu ứng dụng phụ thuộc database, việc đưa code lên chưa có nghĩa dữ liệu đã được thiết lập.

## 7. Ví dụ minh họa
Giả sử Linh làm website bán sách gồm trang sản phẩm, API lấy thông tin sách, backend Node.js và database. Linh muốn bạn bè truy cập bằng domain riêng. Có thể phân tích theo các bước sau:

1. **Xác định sản phẩm:** Website gồm phần giao diện, API và backend; database lưu thông tin sách. Đây là những phần ứng dụng cần phục vụ hoặc kết nối.
2. **Chọn môi trường phù hợp:** Linh cần một hosting/server hỗ trợ runtime Node.js và có cách kết nối đến database. Database có thể cùng môi trường hoặc được cung cấp riêng; cần cấu hình kết nối tương ứng.
3. **Đưa ứng dụng lên:** Linh triển khai code, cấu hình biến môi trường cần thiết, khởi chạy backend và kiểm tra API. Mục đích là để server có thể nhận request và tạo response.
4. **Nối domain:** Linh cấu hình domain trỏ đến server/hosting. Khi người dùng nhập domain, DNS tìm IP, request đến server, backend xử lý và gửi response; trình duyệt hiển thị trang.
5. **Kiểm tra:** Nếu trang không mở, Linh kiểm tra lần lượt DNS, khả năng kết nối server, trạng thái ứng dụng và kết nối database. Từng bước tương ứng với một lớp khác nhau, giúp khoanh vùng lỗi.

## 8. Thực hành
**Đề bài:** Một nhóm làm trang giới thiệu sản phẩm gồm HTML, CSS, JavaScript và một API backend. Hãy viết kế hoạch ngắn mô tả nhóm cần đưa những gì lên hosting, cần kiểm tra những tài nguyên hoặc cấu hình nào, và domain tham gia vào luồng truy cập ra sao.

- [ ] Liệt kê phần giao diện, backend và dữ liệu/kết nối dữ liệu cần thiết.
- [ ] Nêu runtime hoặc tài nguyên máy chủ cần xem xét.
- [ ] Mô tả luồng từ domain qua DNS đến request và response.
- [ ] Ghi một cách kiểm tra nếu người dùng không mở được website.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Nhóm cần triển khai các tệp giao diện, backend và cấu hình ứng dụng; nếu API dùng database thì cần thiết lập database hoặc cấu hình kết nối đến dịch vụ database. Nhóm kiểm tra hosting có runtime phù hợp, đủ CPU, RAM, dung lượng và băng thông cho nhu cầu. Domain được cấu hình để DNS tìm đến địa chỉ của server; server nhận request, ứng dụng xử lý hoặc trả tệp rồi gửi response. Nếu không truy cập được, kiểm tra DNS, kết nối đến server, trạng thái ứng dụng và kết nối dữ liệu.

</details>

## 9. Những lỗi thường gặp
- **Nhầm website với hosting** — website là nội dung và chức năng; hosting là dịch vụ cung cấp nơi cùng tài nguyên để vận hành chúng.
- **Nhầm server với hosting** — server là máy hoặc hệ thống máy tính; hosting là dịch vụ cấp quyền sử dụng và có thể quản lý tài nguyên server.
- **Nhầm domain với hosting** — domain là tên địa chỉ; hosting là môi trường website chạy. Domain cần được cấu hình để trỏ đến nơi phục vụ.
- **Cho rằng có hosting thì website tự chạy** — ứng dụng còn phải được triển khai, cấu hình và khởi chạy phù hợp; backend có thể cần runtime và database.

## 10. Giải thích bằng lời của bạn
Hãy tự viết vào ghi chú cá nhân câu trả lời cho bốn gợi ý sau:
1. Hosting là gì, và nó hỗ trợ website công khai như thế nào?
2. Website, server, hosting và domain khác nhau ra sao?
3. Request đi từ người dùng đến website đang chạy trên hosting theo những bước nào?
4. Một ứng dụng backend cần kiểm tra những tài nguyên và cấu hình nào trước khi triển khai?

## 11. Câu hỏi ôn tập

### Câu 1
Hosting được hiểu đúng nhất là gì?

A. Dịch vụ cung cấp nơi lưu trữ và tài nguyên máy chủ để ứng dụng hoạt động qua Internet  
B. Tên dễ nhớ mà người dùng nhập vào thanh địa chỉ của trình duyệt  
C. Tập hợp nội dung giao diện và chức năng mà website cung cấp  
D. Máy tính cá nhân dùng để viết code trước khi đưa ứng dụng lên mạng  

**Đáp án:** A. **Giải thích:** Hosting cung cấp quyền sử dụng nơi lưu trữ và tài nguyên máy chủ. B mô tả domain, C mô tả website, còn D chỉ là thiết bị phát triển.

### Câu 2
Trong quan hệ giữa website, server, hosting và domain, thành phần nào là tên địa chỉ dễ nhớ để người dùng tìm đến dịch vụ?

A. Server  
B. Domain name  
C. Hosting  
D. Website  

**Đáp án:** B. **Giải thích:** Domain name là tên địa chỉ dễ nhớ. Server vận hành, hosting cung cấp dịch vụ dùng tài nguyên server, còn website là nội dung và chức năng.

### Câu 3
Một ứng dụng backend dùng Python. Yếu tố nào cần được xem xét để ứng dụng chạy được trên hosting?

A. Chỉ cần domain có tên ngắn  
B. Chỉ cần sao chép ảnh giao diện lên server  
C. Môi trường runtime tương thích và cấu hình ứng dụng cần thiết  
D. Thay server bằng trình duyệt của người dùng  

**Đáp án:** C. **Giải thích:** Backend cần môi trường thực thi phù hợp và cấu hình để khởi chạy. Domain không chạy code, ảnh không thay thế backend, và trình duyệt người dùng không phải server của ứng dụng.

### Câu 4
(chọn nhiều) Những thành phần nào có thể là tài nguyên hoặc nhu cầu kỹ thuật cần xem xét khi chọn môi trường hosting?

A. CPU và RAM  
B. Màu sắc biểu tượng trên thanh địa chỉ  
C. Băng thông và dung lượng ổ đĩa  
D. Runtime phù hợp như Node.js, PHP, Python hoặc Java  

**Đáp án:** A, C, D. **Giải thích:** CPU, RAM, băng thông, dung lượng và runtime đều liên quan đến khả năng vận hành ứng dụng. Màu biểu tượng trình duyệt không phải tài nguyên hosting.

### Câu 5
Đúng hay sai: Có domain riêng là đủ để website tự chạy trên Internet, kể cả khi chưa triển khai ứng dụng lên server.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Domain là tên địa chỉ. Website còn cần được triển khai và cấu hình chạy trên server/hosting, đồng thời domain phải dẫn đến nơi phục vụ phù hợp.

### Câu 6
Trình tự nào mô tả hợp lý luồng truy cập website bằng domain?

A. Server gửi request đến domain, domain chạy code rồi DNS hiển thị trang  
B. Trình duyệt tìm IP qua DNS, gửi request đến server, nhận response rồi hiển thị nội dung  
C. Hosting đổi domain thành HTML, database gửi trang trực tiếp cho người dùng  
D. Trình duyệt chạy runtime backend, server chỉ lưu domain  

**Đáp án:** B. **Giải thích:** DNS giúp tìm địa chỉ IP, request đến server đang host ứng dụng, server trả response để trình duyệt hiển thị. Các lựa chọn khác đảo vai trò hoặc gán chức năng sai cho thành phần.

### Câu 7
Vì sao website chỉ chạy trên máy cá nhân thường khó phục vụ người dùng ổn định qua Internet? Nêu hai lý do và giải thích ngắn.

**Đáp án:** Máy cá nhân có thể tắt hoặc mất kết nối mạng, nên người dùng không thể truy cập liên tục. Ngoài ra, máy có thể không được cấu hình để nhận kết nối công khai hoặc không đủ tài nguyên khi có nhiều request.

## 12. Tóm tắt kiến thức
- Hosting là dịch vụ cung cấp nơi lưu trữ và tài nguyên máy chủ cho website hoặc ứng dụng hoạt động qua Internet.
- Website là nội dung và chức năng; server là máy/hệ thống vận hành; hosting là dịch vụ dùng tài nguyên; domain là tên địa chỉ.
- Truy cập thường đi từ domain qua DNS đến server, nơi xử lý request hoặc trả tệp rồi gửi response về trình duyệt.
- Ứng dụng cần tài nguyên như CPU, RAM, ổ đĩa, băng thông, IP/định tuyến và runtime phù hợp.
- Muốn website hoạt động cần triển khai, cấu hình và khởi chạy ứng dụng; domain một mình không đủ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web
- Khái niệm nên tự đọc thêm: Web server, DNS, runtime, triển khai ứng dụng web, tài nguyên máy chủ

## 14. Bài học tiếp theo
Tiếp tục với [Các loại hosting và dịch vụ hosting thường cung cấp](./04-cac-loai-hosting-va-dich-vu-hosting-thuong-cung-cap.md) để so sánh các cách cấp phát tài nguyên và nhận diện những dịch vụ có thể đi kèm hosting.
