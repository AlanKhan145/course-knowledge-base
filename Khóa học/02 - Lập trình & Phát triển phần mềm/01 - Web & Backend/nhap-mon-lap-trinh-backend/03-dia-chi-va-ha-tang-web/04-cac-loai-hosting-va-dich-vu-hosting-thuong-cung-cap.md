---
id: "backend--19"
title: "Các loại hosting và dịch vụ hosting thường cung cấp"
description: "Phân biệt các mô hình hosting và đánh giá dịch vụ đi kèm theo nhu cầu triển khai website."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "hosting", "ha-tang"]
objectives:
  - "Giải thích đặc điểm, ưu điểm và giới hạn của shared hosting, VPS, dedicated hosting và cloud hosting."
  - "So sánh các loại hosting theo tài nguyên, quyền kiểm soát, chi phí tương đối và trường hợp sử dụng."
  - "Liệt kê các nhóm dịch vụ thường đi kèm hosting và phân biệt hosting với domain."
  - "Vận dụng tiêu chí cơ bản để chọn mô hình hosting phù hợp với một dự án giả định."
prerequisites:
  - "Hosting là gì và cách website được lưu trữ"
assessment: true
---

# Các loại hosting và dịch vụ hosting thường cung cấp

> [!SUMMARY] Tóm tắt nhanh
> Hosting có nhiều mô hình, từ dùng chung tài nguyên đến thuê máy chủ riêng hoặc hạ tầng đám mây. Hiểu phần nào nhà cung cấp quản lý và phần nào bạn tự chịu trách nhiệm giúp chọn dịch vụ vừa đủ cho website.

## 1. Tổng quan

Sau khi biết website cần nơi lưu trữ và chạy, câu hỏi tiếp theo là nên dùng loại hosting nào. Các gói hosting khác nhau về cách chia tài nguyên, quyền cấu hình, mức độ tự quản trị và khả năng mở rộng. Tên gọi của mô hình giúp hình dung kiến trúc, nhưng dịch vụ thực tế còn tùy cách từng nhà cung cấp đóng gói. Bài này nối tiếp [Hosting là gì và cách website được lưu trữ](./03-hosting-la-gi-va-cach-website-duoc-luu-tru.md), tập trung vào cách so sánh và những dịch vụ thường được cung cấp kèm.

## 2. Mục tiêu học tập

- [ ] Giải thích đặc điểm, ưu điểm và giới hạn của bốn mô hình hosting phổ biến.
- [ ] So sánh các mô hình theo tài nguyên, quyền kiểm soát và trường hợp sử dụng.
- [ ] Liệt kê dịch vụ thường đi kèm hosting, đồng thời phân biệt domain với hosting.
- [ ] Chọn mô hình hợp lý cho một dự án dựa trên nhu cầu và khả năng quản trị.

## 3. Kiến thức cần chuẩn bị

Bạn nên học [Hosting là gì và cách website được lưu trữ](./03-hosting-la-gi-va-cach-website-duoc-luu-tru.md) trước. Hai khái niệm cần nhớ: **server** (máy chủ) là hệ thống cung cấp tài nguyên để xử lý yêu cầu; **tài nguyên** gồm năng lực tính toán như CPU, bộ nhớ RAM, dung lượng lưu trữ và mạng. Domain là tên dễ nhớ để truy cập, còn hosting là dịch vụ hạ tầng hoặc môi trường giúp website hoạt động.

## 4. Thử đoán trước

1. Một website nhỏ cần ít thao tác quản trị thường nên bắt đầu với loại hosting nào?
2. VPS có nghĩa là khách hàng luôn sở hữu riêng một máy vật lý không?
3. Nếu nhà cung cấp bán domain cùng hosting, hai dịch vụ đó có trở thành một thứ không?

## 5. Kiến thức cốt lõi

### 5.1. Shared hosting: dùng chung một máy chủ

**Shared hosting** (hosting dùng chung) đặt nhiều website trên cùng một máy chủ vật lý và chia sẻ tài nguyên của máy đó. Mỗi khách hàng thường có không gian và tài khoản riêng, nhưng không được toàn quyền kiểm soát hệ điều hành hay phần cứng. Hãy hình dung ở chung một tòa nhà: mỗi người có phòng riêng, nhưng một phần hạ tầng lớn được dùng chung.

Ưu điểm là chi phí tương đối thấp, thao tác thường đơn giản và nhà cung cấp quản lý sẵn nhiều việc. Mô hình này hợp với website cá nhân, blog nhỏ, landing page, website doanh nghiệp ít lượt truy cập hoặc người mới học triển khai. Đổi lại, tài nguyên và quyền kiểm soát bị giới hạn; hiệu năng có thể bị ảnh hưởng nếu một website khác trên cùng máy dùng quá nhiều tài nguyên.

### 5.2. VPS: máy chủ ảo có quyền quản trị rộng hơn

**VPS** (**Virtual Private Server**, máy chủ riêng ảo) là một môi trường máy chủ ảo được tạo trên máy vật lý lớn. VPS có phần CPU ảo, RAM và dung lượng được phân bổ cho nó; khách hàng thường có nhiều quyền cấu hình hệ thống hơn shared hosting và có thể tự cài môi trường theo nhu cầu.

VPS linh hoạt, mạnh hơn shared hosting trong nhiều cấu hình và phù hợp với backend, API, cơ sở dữ liệu nhỏ đến vừa, dự án fullstack hoặc website có lượng truy cập vừa. Có thể hình dung như thuê một căn hộ trong tòa nhà: không gian sử dụng riêng hơn, nhưng tòa nhà và phần cứng nền vẫn có thể được chia sẻ. VPS đòi hỏi kiến thức kỹ thuật để quản trị, cập nhật, cấu hình và xử lý sự cố; chi phí cũng thường cao hơn shared hosting.

### 5.3. Dedicated hosting: thuê cả máy chủ

**Dedicated hosting** (hosting máy chủ riêng) là hình thức thuê toàn bộ một máy chủ vật lý dành cho một khách hàng. Tài nguyên chính của máy không phải chia sẻ với các khách hàng hosting khác. Mô hình này có thể đem lại hiệu năng cao, quyền kiểm soát lớn và khả năng tùy chỉnh chuyên sâu.

Nó thường phù hợp với doanh nghiệp lớn, ứng dụng dùng nhiều tài nguyên, hệ thống có nhiều lượt truy cập hoặc yêu cầu cấu hình đặc biệt. Đổi lại, chi phí cao và việc quản trị cần kỹ năng hệ thống. Với nhu cầu nhỏ, năng lực của máy chủ có thể không được dùng hết. Hình dung như thuê cả một ngôi nhà: bạn có nhiều quyền sử dụng, nhưng cũng tự gánh phần lớn chi phí và trách nhiệm vận hành.

### 5.4. Cloud hosting: cấp tài nguyên từ hạ tầng đám mây

**Cloud hosting** (hosting đám mây) dựa trên hạ tầng gồm nhiều máy chủ kết nối thành cụm, thay vì chỉ dựa vào một máy đơn lẻ. Nhà cung cấp có thể cấp phát tài nguyên linh hoạt hơn, cho phép tăng hoặc giảm theo nhu cầu. Khả năng mở rộng này thường được gọi là **scalability** (khả năng mở rộng).

Cloud hosting phù hợp với startup, ứng dụng web hiện đại, dự án có tải biến động, hệ thống cần mở rộng hoặc ứng dụng fullstack cần triển khai linh hoạt. Hạ tầng phân tán có thể hỗ trợ độ sẵn sàng tốt hơn trong một số thiết kế, nhưng không tự động bảo đảm website luôn hoạt động: cấu hình, kiến trúc và vận hành vẫn quan trọng. Dịch vụ có thể đi kèm nhiều thành phần, song việc cấu hình phức tạp hơn và chi phí khó kiểm soát nếu không theo dõi mức sử dụng.

### 5.5. So sánh nhanh

| Mô hình | Cách dùng tài nguyên | Quyền kiểm soát | Phù hợp điển hình | Đánh đổi chính |
|---|---|---|---|---|
| Shared hosting | Nhiều website dùng chung một máy chủ | Thấp | Blog nhỏ, landing page, website ít traffic | Ít tài nguyên và có thể bị ảnh hưởng bởi website khác |
| VPS | Môi trường ảo với tài nguyên được phân bổ | Trung bình đến cao | Backend, API, dự án vừa | Cần tự quản trị nhiều hơn |
| Dedicated hosting | Thuê nguyên một máy vật lý | Cao | Hệ thống lớn hoặc cần cấu hình sâu | Chi phí và công sức quản trị cao |
| Cloud hosting | Tài nguyên từ cụm nhiều máy chủ | Tùy dịch vụ | Tải biến động, cần mở rộng linh hoạt | Cấu hình và theo dõi chi phí cần chú ý |

Bảng thể hiện xu hướng phổ biến, không phải cam kết giống nhau ở mọi gói. Cloud hosting là cách tổ chức hạ tầng; một dịch vụ cloud có thể cung cấp máy ảo, nền tảng chạy ứng dụng hoặc dịch vụ quản lý khác nhau.

### 5.6. Hosting thường cung cấp những gì?

Hosting không chỉ là chỗ đặt tệp. Dịch vụ thường bao gồm hoặc hỗ trợ các nhóm sau:

- **Cơ sở hạ tầng:** máy chủ, CPU, RAM, ổ đĩa, mạng, hệ điều hành hoặc môi trường chạy ứng dụng. Nhà cung cấp cũng có thể công bố thông tin uptime (thời gian dịch vụ hoạt động), nhưng mức cam kết tùy gói.
- **Lưu trữ website và dữ liệu:** tệp website, mã nguồn, hình ảnh, log (nhật ký hoạt động) và dữ liệu tạm. Một số gói hỗ trợ kết nối cơ sở dữ liệu hoặc có database đi kèm.
- **Domain registration** (đăng ký tên miền): một số nhà cung cấp hỗ trợ đăng ký, gia hạn và quản lý domain. Domain và hosting vẫn là hai dịch vụ khác nhau dù được bán chung.
- **Bảo mật:** có thể gồm SSL/TLS, firewall (tường lửa), sao lưu, chống tấn công cơ bản, chứng chỉ HTTPS hoặc quét malware (mã độc) ở một số gói. Phạm vi bảo vệ tùy dịch vụ; có SSL/TLS không đồng nghĩa toàn bộ ứng dụng đã an toàn.
- **Hỗ trợ kỹ thuật:** có thể giúp cấu hình domain, cài SSL, xử lý lỗi máy chủ cơ bản, hướng dẫn deploy (triển khai) và khắc phục sự cố hosting. Mức hỗ trợ khác nhau theo nhà cung cấp và gói.

## 6. Giải thích chi tiết

Khác biệt quan trọng giữa các loại hosting không chỉ nằm ở “mạnh” hay “yếu”. Hãy xem ai quản lý hệ điều hành, ai cài ứng dụng, tài nguyên có được phân bổ riêng ra sao, và khi nhu cầu tăng thì cách mở rộng là gì. Shared hosting giảm việc quản trị cho người dùng; VPS mở thêm quyền cấu hình; dedicated dành riêng máy vật lý; cloud hướng tới cấp phát linh hoạt trên hạ tầng nhiều máy.

> [!TIP] Chọn theo nhu cầu
> Liệt kê những việc ứng dụng cần chạy, mức tải dự kiến, quyền cấu hình cần có và khả năng tự quản trị. Sau đó chọn gói đáp ứng các yêu cầu hiện tại và có đường nâng cấp phù hợp.

Chi phí tương đối thường tăng khi bạn cần thêm tài nguyên riêng, quyền kiểm soát hoặc hỗ trợ quản trị. Tuy vậy, không thể kết luận một mô hình luôn đắt hơn mọi gói khác nếu thiếu thông tin về cấu hình và cách tính phí. Với cloud, tài nguyên linh hoạt là lợi thế nhưng cũng cần theo dõi cấu hình đang bật và lượng sử dụng để tránh phát sinh ngoài dự kiến.

> [!WARNING] Tài nguyên dùng chung
> “VPS” không có nghĩa là bạn được cấp một máy vật lý riêng. Máy vật lý nền thường vẫn là hạ tầng của nhà cung cấp; ranh giới ảo hóa và cách phân bổ tài nguyên phụ thuộc dịch vụ.

Một dịch vụ hosting có thể gộp nhiều tiện ích, nhưng cần kiểm tra chính xác gói cung cấp điều gì. Sao lưu không thay thế kế hoạch khôi phục: cần biết dữ liệu nào được lưu, chu kỳ ra sao và có thể khôi phục như thế nào. Tương tự, hỗ trợ kỹ thuật có thể chỉ xử lý hạ tầng, không nhất thiết gỡ lỗi mã nguồn ứng dụng của bạn.

> [!NOTE] Domain và hosting
> Đăng ký domain ở cùng nhà cung cấp hosting giúp quản lý tập trung, nhưng không làm domain trở thành một phần không thể tách rời của máy chủ. Domain là tên truy cập; hosting là nơi cung cấp môi trường hoặc tài nguyên chạy website.

## 7. Ví dụ minh họa

Giả sử Linh đang làm blog cá nhân và muốn tự triển khai ứng dụng backend nhỏ. Linh chưa cần cấu hình hệ điều hành sâu và dự kiến website có ít lượt truy cập.

1. Linh xác định nhu cầu: lưu trang và hình ảnh, chạy ứng dụng đơn giản, có hỗ trợ cơ bản và không cần quyền quản trị toàn máy.
2. Linh xem shared hosting trước vì chi phí tương đối thấp, dễ dùng và nhà cung cấp quản lý sẵn nhiều phần. Linh cần xác nhận gói đó có hỗ trợ môi trường ứng dụng cần dùng; không phải shared hosting nào cũng chạy mọi backend.
3. Nếu gói không cho cài môi trường cần thiết hoặc ứng dụng cần quyền cấu hình hệ thống, Linh cân nhắc VPS. Khi đó Linh phải có khả năng cập nhật và quản trị máy chủ.
4. Dedicated hosting chưa hợp lý nếu nhu cầu nhỏ, vì thuê cả máy có thể dư thừa. Cloud hosting đáng cân nhắc nếu tải biến động hoặc Linh cần mở rộng linh hoạt, nhưng Linh phải theo dõi tài nguyên và chi phí.
5. Trước khi mua, Linh kiểm tra nơi lưu dữ liệu, database, sao lưu, SSL/TLS và phạm vi hỗ trợ. Nếu đăng ký domain cùng nơi, Linh vẫn ghi nhớ đó là dịch vụ riêng.

Lựa chọn không đến từ tên mô hình đơn lẻ. Năng lực kỹ thuật, yêu cầu ứng dụng và những gì gói thực sự bao gồm đều ảnh hưởng quyết định.

## 8. Thực hành

Giả sử một nhóm nhỏ làm landing page giới thiệu sản phẩm, cần lưu một số hình ảnh và ít khi phải cấu hình máy chủ. Hãy chọn mô hình hosting ban đầu, rồi nêu một điều kiện khiến nhóm nên cân nhắc mô hình khác.

- [ ] Chỉ ra mức độ tải và quyền cấu hình cần thiết trong tình huống.
- [ ] Chọn một mô hình hosting và nêu hai lý do.
- [ ] Nêu một giới hạn hoặc rủi ro của lựa chọn.
- [ ] Nêu dịch vụ đi kèm nào cần kiểm tra trước khi quyết định.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Shared hosting là lựa chọn ban đầu hợp lý: landing page ít phức tạp, ít cần quyền cấu hình và người mới có thể tận dụng phần quản trị sẵn có. Giới hạn là tài nguyên dùng chung và quyền kiểm soát thấp. Nhóm nên kiểm tra dung lượng, hỗ trợ tệp và môi trường cần thiết, sao lưu, SSL/TLS và phạm vi hỗ trợ. Nếu sau này cần cài môi trường riêng hoặc tải tăng, có thể đánh giá VPS hay cloud hosting.

</details>

## 9. Những lỗi thường gặp

- **Nhầm VPS với máy vật lý riêng** — VPS là môi trường ảo có tài nguyên phân bổ; hạ tầng vật lý nền thường vẫn được chia sẻ.
- **Nhầm cloud hosting tự động bảo đảm sẵn sàng** — hạ tầng nhiều máy có thể hỗ trợ khả năng phục hồi, nhưng thiết kế và vận hành vẫn quyết định kết quả.
- **Nhầm hosting với domain** — hosting cung cấp nơi chạy hoặc lưu website; domain là tên dùng để truy cập.
- **Nhầm chứng chỉ HTTPS với bảo mật toàn diện** — mã hóa kết nối là một phần; ứng dụng vẫn cần bảo vệ dữ liệu, cấu hình và tài khoản.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả shared hosting bằng một tình huống đời thường và nêu giới hạn chính.
2. VPS khác dedicated hosting ở điểm nào về phần cứng và quyền quản trị?
3. Vì sao ứng dụng tải biến động có thể quan tâm đến cloud hosting?
4. Hãy kể tên ba dịch vụ hosting có thể cung cấp và nói mỗi dịch vụ giúp việc gì.

## 11. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về shared hosting?

A. Mỗi website luôn thuê nguyên một máy vật lý riêng  
B. Nhiều website dùng chung tài nguyên của một máy chủ  
C. Website chỉ chạy được khi không có domain  
D. Mỗi khách hàng tự quản lý toàn bộ trung tâm dữ liệu  

**Đáp án:** B. **Giải thích:** Shared hosting chia sẻ máy chủ cho nhiều website; các phương án còn lại mô tả sai mô hình hoặc domain.

### Câu 2

Điều nào mô tả đúng VPS? (chọn một)

A. Một tên miền được đăng ký cùng nhà cung cấp  
B. Một máy vật lý luôn chỉ phục vụ một khách hàng  
C. Một thư mục tệp không có môi trường chạy ứng dụng  
D. Một máy chủ ảo có tài nguyên phân bổ và quyền cấu hình rộng hơn hosting dùng chung  

**Đáp án:** D. **Giải thích:** VPS là môi trường máy chủ ảo có tài nguyên được phân bổ; nó thường cho phép cấu hình nhiều hơn shared hosting.

### Câu 3

Một doanh nghiệp cần toàn bộ máy chủ vật lý dành cho hệ thống của mình và chấp nhận tự quản trị nhiều. Mô hình nào phù hợp nhất?

A. Dedicated hosting  
B. Shared hosting  
C. Đăng ký domain  
D. Cloud hosting trong mọi trường hợp  

**Đáp án:** A. **Giải thích:** Dedicated hosting cho thuê nguyên máy chủ; shared hosting chia sẻ máy, domain không phải hosting và cloud không mặc định là máy vật lý riêng.

### Câu 4

Cloud hosting thường phù hợp với tải biến động vì lý do nào?

A. Nó loại bỏ mọi thao tác cấu hình và theo dõi  
B. Nó bắt buộc website không dùng cơ sở dữ liệu  
C. Tài nguyên có thể được cấp phát linh hoạt từ hạ tầng nhiều máy chủ  
D. Nó biến domain thành một phần của máy chủ  

**Đáp án:** C. **Giải thích:** Hạ tầng cloud có thể cho phép tăng giảm tài nguyên; điều đó không xóa nhu cầu cấu hình, quản lý database hay domain.

### Câu 5

Đúng hay sai: Dịch vụ đăng ký domain khi được bán kèm hosting làm cho domain và hosting trở thành cùng một dịch vụ. Đúng hay sai:

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhà cung cấp có thể bán kèm cả hai, nhưng domain vẫn là tên truy cập còn hosting là dịch vụ hạ tầng hoặc môi trường chạy website.

### Câu 6

Những mục nào có thể là dịch vụ hoặc thành phần đi kèm hosting? (chọn nhiều)

A. Lưu trữ tệp website và log  
B. Hỗ trợ cấu hình domain hoặc cài SSL  
C. Phân bổ CPU, RAM và dung lượng  
D. Bảo đảm mọi lỗi trong mã nguồn ứng dụng sẽ tự được sửa  

**Đáp án:** A, B, C. **Giải thích:** Lưu trữ, hỗ trợ kỹ thuật và hạ tầng có thể thuộc dịch vụ hosting; nhà cung cấp không mặc nhiên sửa mọi lỗi mã nguồn.

### Câu 7

Vì sao cần kiểm tra phạm vi sao lưu và hỗ trợ kỹ thuật của một gói hosting trước khi chọn?

**Đáp án:** Các gói có phạm vi sao lưu và hỗ trợ khác nhau. Biết dữ liệu nào được lưu, cách khôi phục và loại sự cố được hỗ trợ giúp đánh giá liệu dịch vụ có đáp ứng nhu cầu vận hành hay không.

## 12. Tóm tắt kiến thức

- Shared hosting chia sẻ máy chủ và đơn giản, phù hợp website nhỏ; tài nguyên và quyền kiểm soát có giới hạn.
- VPS cung cấp môi trường ảo với tài nguyên phân bổ và quyền cấu hình rộng hơn, nhưng đòi hỏi kỹ năng quản trị.
- Dedicated hosting dành riêng một máy vật lý; cloud hosting dùng hạ tầng nhiều máy và có thể cấp phát linh hoạt.
- Hosting thường bao gồm hạ tầng, lưu trữ, và có thể có database, domain, tính năng bảo mật hoặc hỗ trợ kỹ thuật.
- Hãy kiểm tra nội dung thực tế của gói; domain, sao lưu, SSL/TLS và phạm vi hỗ trợ không nên được suy đoán từ tên dịch vụ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web
- Khái niệm nên đọc thêm: Shared hosting, Virtual Private Server, Dedicated hosting, Cloud computing, SSL/TLS

## 14. Bài học tiếp theo

Tiếp tục với [Độ sẵn sàng, triển khai website và chọn hosting](./05-do-san-sang-trien-khai-website-va-chon-hosting.md) để cân nhắc cách triển khai và tiêu chí chọn hosting theo yêu cầu vận hành.
