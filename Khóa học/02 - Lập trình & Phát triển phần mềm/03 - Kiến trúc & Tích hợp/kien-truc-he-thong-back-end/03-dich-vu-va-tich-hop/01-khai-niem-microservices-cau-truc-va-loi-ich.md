---
id: "kientruc-backend--09"
title: "Khái niệm microservices, cấu trúc và lợi ích"
description: "Giải thích kiến trúc microservices, cách các service phối hợp và đánh giá những lợi ích chính của mô hình."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "microservices", "dich-vu"]
objectives:
  - "Giải thích microservices và nhận diện các đặc điểm cốt lõi của kiến trúc."
  - "Mô tả luồng phối hợp giữa các service trong một nghiệp vụ."
  - "So sánh lợi ích của microservices về mở rộng, triển khai, tổ chức nhóm và công nghệ."
  - "Nhận diện bối cảnh phù hợp cùng chi phí vận hành cần cân nhắc khi áp dụng."
prerequisites:
  - "Ôn tập: Thiết kế ứng dụng nguyên khối"
assessment: true
---

# Khái niệm microservices, cấu trúc và lợi ích

> [!SUMMARY] Tóm tắt nhanh
> Microservices chia một ứng dụng thành các service nhỏ, có ranh giới nghiệp vụ và có thể triển khai riêng.
> Mô hình này giúp các phần phát triển, mở rộng linh hoạt hơn, nhưng đổi lại cần phối hợp và vận hành một hệ thống phân tán.

## 1. Tổng quan

Khi một ứng dụng lớn lên, nhiều nhóm có thể cùng sửa mã, phát hành và xử lý các loại tải khác nhau. Một khối ứng dụng thống nhất đôi khi khiến việc thay đổi một phần liên quan đến toàn bộ hệ thống. Microservices là một cách tổ chức ứng dụng thành những service độc lập hơn, thường gắn với từng năng lực nghiệp vụ. Bài này giới thiệu cấu trúc, luồng giao tiếp và lợi ích của mô hình trước khi bài “Chi phí, điều kiện áp dụng và phân biệt với monolith” đi sâu vào việc lựa chọn.

## 2. Mục tiêu học tập

- [ ] Giải thích microservices và nhận diện các đặc điểm cốt lõi của kiến trúc.
- [ ] Mô tả luồng phối hợp giữa các service trong một nghiệp vụ.
- [ ] So sánh lợi ích của microservices về mở rộng, triển khai, tổ chức nhóm và công nghệ.
- [ ] Nhận diện bối cảnh phù hợp cùng chi phí vận hành cần cân nhắc khi áp dụng.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Thiết kế ứng dụng nguyên khối](../02-monolith/04-on-tap-thiet-ke-ung-dung-nguyen-khoi.md). Hai ý cần nhớ: monolith thường được triển khai như một ứng dụng thống nhất; còn ranh giới module là cách chia trách nhiệm trong mã, chưa tự động biến module thành service riêng.

## 4. Thử đoán trước

1. Nếu chỉ thanh toán đang quá tải, có nhất thiết phải tăng tài nguyên cho toàn bộ ứng dụng không?
2. Một thao tác đặt hàng có thể cần bao nhiêu service cùng tham gia?
3. Tách một chức năng thành service riêng có làm hệ thống đơn giản hơn trong mọi trường hợp không?

## 5. Kiến thức cốt lõi

### 5.1. Microservices là gì?

**Microservices architecture** (kiến trúc vi dịch vụ) chia ứng dụng thành nhiều service nhỏ. Mỗi service phụ trách một chức năng nghiệp vụ rõ ràng, chạy trong **process** (tiến trình) riêng, có thể được triển khai độc lập và giao tiếp với service khác qua mạng, chẳng hạn bằng HTTP API hoặc messaging.

Có thể hình dung như một công ty có các bộ phận đăng nhập, thanh toán, sản phẩm, kho, giao hàng và thông báo. Mỗi bộ phận chịu trách nhiệm một phần công việc. Trong phần mềm, mỗi service có mã chạy và vòng đời triển khai riêng, chứ không chỉ là một thư mục hoặc lớp trong cùng ứng dụng.

### 5.2. Các đặc điểm cốt lõi

**Loosely coupled** (liên kết lỏng) nghĩa là service không phụ thuộc quá sâu vào chi tiết nội bộ của service khác. Service A nên dựa vào một hợp đồng giao tiếp ổn định của B, thay vì truy cập trực tiếp cấu trúc mã hoặc dữ liệu riêng của B. Khi B thay đổi bên trong nhưng vẫn giữ hợp đồng, A không nên bị hỏng.

**Independently deployable** (có thể triển khai độc lập) nghĩa là từng service có thể build, kiểm thử, phát hành và rollback riêng mà không phải triển khai lại mọi service. Khả năng này đòi hỏi hợp đồng tương thích và quy trình vận hành phù hợp; tách tiến trình thôi chưa đảm bảo triển khai độc lập an toàn.

Service thường được tổ chức theo **business capability** (năng lực nghiệp vụ), ví dụ User Service, Order Service, Payment Service hoặc Inventory Service. Cách chia theo nghiệp vụ khác với chia nhóm chỉ theo tầng kỹ thuật như nhóm database, UI và controller. Ranh giới nghiệp vụ giúp trách nhiệm của một service dễ hiểu hơn.

Các service giao tiếp qua **HTTP/REST API**, **RPC** (gọi thủ tục từ xa), **message broker** (trình trung gian thông điệp) hoặc hàng đợi sự kiện/thông điệp. Khác với gọi hàm trong cùng tiến trình, giao tiếp qua mạng có thể chậm, thất bại hoặc trả kết quả muộn. Service riêng cũng có thể chạy trên máy khác, được khởi động lại và mở rộng riêng.

### 5.3. Luồng xử lý và phạm vi nghiệp vụ

Giả sử khách đặt một món hàng. Order Service nhận yêu cầu, hỏi Inventory Service về tồn kho, gọi Payment Service xử lý thanh toán và phối hợp Shipping Service chuẩn bị giao hàng. Kết quả từ các service được tổng hợp để trả lời client. Một nghiệp vụ như vậy là **distributed operation** (thao tác phân tán): nhiều tiến trình phối hợp để hoàn thành một mục tiêu.

Ngược lại, đổi mật khẩu có thể chỉ được xử lý trong User Service, nên là thao tác cục bộ của service đó. Tách service làm ranh giới sở hữu rõ hơn, nhưng không loại bỏ nhu cầu phối hợp khi nghiệp vụ đi qua nhiều service.

```mermaid
flowchart LR
    A["Client gửi yêu cầu"] --> B["Order Service"]
    B --> C["Inventory Service"]
    B --> D["Payment Service"]
    B --> E["Shipping Service"]
    C --> F["Order Service tổng hợp"]
    D --> F
    E --> F
    F --> G["Client nhận kết quả"]
```

### 5.4. Vì sao mô hình này phổ biến?

Khi ứng dụng còn nhỏ, monolith thường hợp lý. Khi hệ thống có nhiều module, nhóm, đợt phát hành và loại tải khác nhau, việc thay đổi hoặc mở rộng cả khối có thể trở nên bất tiện. Microservices hấp dẫn vì cho phép chia trách nhiệm và vòng đời phát hành thành phần nhỏ hơn.

Mô hình này thường phù hợp với cách làm Agile, DevOps và Continuous Deployment: nhóm nhỏ tự chủ sở hữu service, tự phát triển, kiểm thử và vận hành, có thể phát hành thường xuyên nếu pipeline được tự động hóa. Nó cũng thường được dùng trong hệ thống cloud-native, nơi service có thể chạy trong container, mở rộng ngang và phối hợp với nền tảng như Kubernetes. Đây là sự phù hợp về cách triển khai, không phải lý do để tách service chỉ vì đã dùng cloud.

### 5.5. Lợi ích chính

| Khía cạnh | Lợi ích có thể có | Điều kiện để lợi ích phát huy |
|---|---|---|
| Mở rộng | Chỉ tăng năng lực cho service có tải cao | Đo và vận hành từng service được |
| Triển khai | Thay đổi, phát hành, rollback trong phạm vi hẹp | Hợp đồng giữa service tương thích |
| Tổ chức nhóm | Nhóm sở hữu service và làm việc song song | Ranh giới trách nhiệm rõ, tự chủ thực chất |
| Mã nguồn | Service nhỏ, tập trung thường dễ đọc hơn | Chia đúng nghiệp vụ, tránh service quá vụn |
| Công nghệ | Có thể dùng Go, Java hoặc Node.js theo nhu cầu | Kiểm soát số stack để tránh hỗn loạn |
| Cô lập lỗi | Lỗi một service không nhất thiết làm sập toàn hệ thống | Thiết kế chịu lỗi và giới hạn lan truyền |

Ví dụ, nếu chỉ Payment Service có tải cao, hệ thống có thể mở rộng riêng service đó thay vì nhân bản toàn bộ ứng dụng. Một nhóm khác có thể sửa Order Service và triển khai phần này mà không phải redeploy User Service. Những lợi ích trên không tự xuất hiện chỉ nhờ đổi cách đóng gói; chúng cần quy trình, ranh giới và năng lực vận hành tương ứng.

## 6. Giải thích chi tiết

Tách service tạo ra một ranh giới triển khai thật: mỗi phần có tiến trình riêng, có thể chạy trên máy riêng, scale và restart riêng. Vì vậy, lỗi ở một service không nhất thiết kéo mọi service khác dừng theo. Tuy nhiên, service phụ thuộc có thể vẫn làm nghiệp vụ thất bại hoặc chờ đợi. Cô lập tốt đòi hỏi thiết kế để lỗi không lan truyền ngoài phạm vi cần thiết.

Giao tiếp qua mạng là khác biệt cốt lõi so với gọi hàm nội bộ. Một lời gọi API có thể timeout; message có thể đến muộn hoặc được xử lý lặp. Khi một yêu cầu gọi nhiều service, việc theo dõi nguyên nhân lỗi và xử lý kết quả dở dang khó hơn. Đây là lý do kiến trúc phân tán có độ phức tạp thực sự ngay cả khi từng service nhỏ và dễ hiểu.

> [!TIP] Chia theo nghiệp vụ
> Hãy bắt đầu từ câu hỏi “service này chịu trách nhiệm nghiệp vụ nào?” rồi xác định dữ liệu và hợp đồng giao tiếp cần thiết. Tránh tạo service chỉ vì muốn tách một lớp kỹ thuật.

Việc dùng nhiều công nghệ là khả năng, không phải mục tiêu bắt buộc. Một service có thể dùng Go, service khác Java hoặc Node.js nếu nhu cầu thực sự khác nhau. Nhưng mỗi stack bổ sung làm tăng công sức tuyển dụng, bảo trì, quan sát và hỗ trợ. Thống nhất công nghệ thường giúp giảm gánh nặng khi không có lý do rõ ràng để khác biệt.

> [!WARNING] Tách có chi phí
> Mỗi service thêm vào có thể kéo theo cấu hình, triển khai, giám sát và giao tiếp mạng. Nếu nhóm chưa cần mở rộng hay phát hành độc lập, chia nhỏ sớm có thể làm công việc khó hơn.

Do đó, nên cân nhắc microservices khi các ranh giới nghiệp vụ đã rõ, nhiều nhóm cần làm việc song song, yêu cầu phát hành độc lập có giá trị và tổ chức sẵn sàng vận hành các tiến trình phân tán. Hệ thống nhỏ, ít nhóm, ít thay đổi thường có thể bắt đầu bằng monolith hoặc modular monolith. Bài tiếp theo sẽ phân tích kỹ hơn điều kiện áp dụng, chi phí và cách phân biệt hai hướng.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến có một ứng dụng ban đầu xử lý người dùng, đơn hàng, thanh toán, kho và giao hàng. Thanh toán có tải cao hơn các phần khác, trong khi nhóm đơn hàng cần phát hành thay đổi thường xuyên.

1. **Xác định năng lực nghiệp vụ:** lập danh sách trách nhiệm như đặt hàng, thanh toán, quản lý tồn kho và giao hàng. Lý do: service nên phản ánh công việc nghiệp vụ, không phải từng tầng kỹ thuật.
2. **Chọn ranh giới:** dự kiến Payment Service phụ trách thanh toán, Inventory Service phụ trách tồn kho, Order Service phụ trách vòng đời đơn hàng. Lý do: mỗi service có phạm vi trách nhiệm để nhóm hiểu và sở hữu.
3. **Chọn cách giao tiếp:** Order Service trao đổi với Payment và Inventory qua API hoặc thông điệp theo nhu cầu. Lý do: các tiến trình riêng không gọi hàm nội bộ của nhau.
4. **Xác định thao tác phân tán:** đặt hàng cần phối hợp nhiều service, còn đổi mật khẩu có thể chỉ đi qua User Service. Lý do: không phải mọi thao tác đều có cùng mức phối hợp.
5. **Đánh giá lợi ích và giới hạn:** có thể mở rộng Payment riêng và triển khai Order riêng; đồng thời cần xử lý timeout, lỗi và theo dõi lời gọi qua mạng. Lý do: lợi ích linh hoạt đi kèm trách nhiệm vận hành mới.

## 8. Thực hành

Một nền tảng bán vé có các chức năng người dùng, sự kiện, đặt vé, thanh toán và gửi thông báo. Hãy đề xuất cách chia service và mô tả luồng người dùng đặt vé.

- [ ] Gán mỗi service một năng lực nghiệp vụ rõ ràng.
- [ ] Chỉ ra service nào giao tiếp trong luồng đặt vé và qua loại giao tiếp nào.
- [ ] Nêu một lợi ích cụ thể của việc tách service.
- [ ] Nêu một khó khăn phân tán có thể phát sinh.
- [ ] Giải thích vì sao gửi thông báo có thể không cần nằm trong cùng service với thanh toán.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đề xuất User Service, Event Service, Booking Service, Payment Service và Notification Service. Booking Service nhận yêu cầu đặt vé, kiểm tra thông tin sự kiện, phối hợp Payment Service rồi yêu cầu Notification Service gửi xác nhận qua API hoặc thông điệp. Nhóm thanh toán có thể triển khai riêng nếu hợp đồng được giữ ổn định; đổi lại, Booking Service cần xử lý trường hợp thanh toán timeout hoặc phản hồi đến muộn. Gửi thông báo là một năng lực riêng và có thể tiếp tục xử lý sau khi đặt vé, tùy yêu cầu nghiệp vụ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm service với module:** module có thể chỉ là phần mã trong cùng tiến trình; service microservices có tiến trình và vòng đời triển khai riêng.
- **Nhầm liên kết lỏng với không phụ thuộc:** service vẫn cần nhau cho nghiệp vụ, nhưng nên phụ thuộc vào hợp đồng rõ ràng thay vì chi tiết nội bộ.
- **Nhầm độc lập triển khai với không phối hợp:** mỗi service có thể phát hành riêng, nhưng một thao tác phân tán vẫn cần nhiều service phối hợp.
- **Nhầm linh hoạt công nghệ với dùng càng nhiều stack càng tốt:** nhiều công nghệ có thể phù hợp theo nhu cầu, song cần tính đến năng lực bảo trì và vận hành.

## 10. Giải thích bằng lời của bạn

1. Microservices là gì và một service cần có những đặc điểm nào?
2. Vì sao giao tiếp qua mạng khác với gọi hàm trong cùng ứng dụng?
3. Nêu một lợi ích về mở rộng và một lợi ích về tổ chức nhóm.
4. Trong trường hợp nào việc tách service có thể làm tăng độ phức tạp?

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả đúng một service trong kiến trúc microservices?

A. Service thường phụ trách một chức năng nghiệp vụ rõ ràng và chạy trong tiến trình riêng.  
B. Service là một bảng dữ liệu mà mọi thành phần truy cập trực tiếp để tránh giao tiếp.  
C. Service là một nhóm kỹ thuật như database, UI hoặc controller dùng chung cho toàn ứng dụng.  
D. Service luôn chạy cùng tiến trình và chỉ khác nhau ở tên package.  

**Đáp án:** A. **Giải thích:** Service gắn với trách nhiệm nghiệp vụ, tiến trình và vòng đời riêng; các lựa chọn còn lại mô tả chia tầng, chia dữ liệu hoặc chia package.

### Câu 2

Vì sao Payment Service có thể được mở rộng riêng khi chỉ phần thanh toán có tải cao?

A. Vì các service không cần giao tiếp với nhau sau khi được triển khai.  
B. Vì mỗi service có thể chạy và được cấp tài nguyên độc lập nếu hệ thống được thiết kế phù hợp.  
C. Vì microservices luôn dùng ít tài nguyên hơn monolith trong mọi tình huống.  
D. Vì dữ liệu thanh toán bắt buộc phải được nhân bản sang mọi service.  

**Đáp án:** B. **Giải thích:** Tiến trình riêng cho phép mở rộng theo từng phần; điều đó không loại bỏ giao tiếp và không đảm bảo luôn tiết kiệm tài nguyên.

### Câu 3

Trong microservices, **loosely coupled** có ý nghĩa nào?

A. Các service dùng chung toàn bộ mã nguồn để mọi thay đổi được đồng bộ.  
B. Các service phải cùng được triển khai mỗi khi một service thay đổi.  
C. Một service hạn chế phụ thuộc vào chi tiết nội bộ của service khác và giao tiếp qua hợp đồng rõ ràng.  
D. Mỗi service không bao giờ gọi hoặc gửi thông điệp đến service khác.  

**Đáp án:** C. **Giải thích:** Liên kết lỏng vẫn cho phép phụ thuộc nghiệp vụ, nhưng hạn chế gắn chặt với chi tiết nội bộ; không có nghĩa là không giao tiếp.

### Câu 4

Đúng hay sai: Một thao tác đặt hàng phối hợp Order, Inventory và Payment Service là thao tác phân tán.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nghiệp vụ cần nhiều tiến trình/service phối hợp nên là thao tác phân tán.

### Câu 5

Lợi ích nào đến từ việc mỗi service có thể build, kiểm thử và triển khai độc lập?

A. Mọi service có thể dùng chung một ngôn ngữ mà không cần quy ước.  
B. Mọi lỗi mạng giữa service sẽ tự được loại bỏ.  
C. Không còn cần kiểm thử tích hợp giữa các service.  
D. Một thay đổi có thể được phát hành trong phạm vi hẹp hơn thay vì redeploy toàn hệ thống.  

**Đáp án:** D. **Giải thích:** Triển khai riêng có thể thu hẹp phạm vi phát hành; vẫn cần kiểm thử hợp đồng/tích hợp và xử lý lỗi mạng.

### Câu 6

Vì sao một tổ chức nên thận trọng khi cho các service dùng quá nhiều công nghệ khác nhau?

A. Mỗi stack có thể làm tăng chi phí bảo trì, hỗ trợ và chia sẻ năng lực trong nhóm.  
B. Microservices chỉ cho phép sử dụng một ngôn ngữ lập trình duy nhất.  
C. Service dùng công nghệ khác nhau không thể giao tiếp qua HTTP API.  
D. Dùng nhiều công nghệ khiến các service tự động mất ranh giới nghiệp vụ.  

**Đáp án:** A. **Giải thích:** Khác biệt công nghệ có thể hữu ích, nhưng tạo thêm gánh nặng về kỹ năng và vận hành.

### Câu 7

Một nhóm đang xây sản phẩm nhỏ, ít nhóm phát triển và chưa có nhu cầu phát hành từng phần. (chọn nhiều) Những điều nào nên được cân nhắc trước khi tách thành nhiều microservices?

A. Tách mọi module thành service ngay để chuẩn bị cho mọi khả năng tăng trưởng.  
B. Đánh giá liệu lợi ích phát hành và mở rộng độc lập có bù được độ phức tạp vận hành hay không.  
C. Chọn một ngôn ngữ khác nhau cho từng năng lực nghiệp vụ để mỗi nhóm có lựa chọn riêng.  
D. Xem xét bắt đầu bằng monolith hoặc modular monolith nếu nhu cầu tách riêng chưa rõ.  

**Đáp án:** B, D. **Giải thích:** Quyết định cần cân nhắc nhu cầu thực tế và chi phí vận hành; monolith hoặc modular monolith có thể phù hợp khi chưa cần phát hành độc lập. Tách mọi module hoặc dùng nhiều ngôn ngữ không tự tạo ra lợi ích.
### Câu 8

Một yêu cầu đặt hàng gọi Inventory Service rồi Payment Service. Hãy nêu hai lợi ích có thể nhận được và một thách thức phải xử lý khi tổ chức hệ thống theo microservices.

**Đáp án:** Có thể mở rộng riêng service chịu tải cao và triển khai từng service trong phạm vi hẹp. Thách thức là các lời gọi qua mạng có thể timeout hoặc lỗi, nên cần thiết kế cách xử lý kết quả không hoàn tất và theo dõi luồng phối hợp.

## 12. Tóm tắt kiến thức

- Microservices chia ứng dụng thành service theo năng lực nghiệp vụ, chạy trong tiến trình riêng và giao tiếp qua mạng.
- Liên kết lỏng và khả năng triển khai độc lập là đặc điểm cốt lõi, cần hợp đồng giao tiếp rõ ràng.
- Một thao tác có thể cục bộ trong một service hoặc phân tán qua nhiều service.
- Lợi ích gồm mở rộng theo từng phần, phát hành linh hoạt, nhóm tự chủ, service tập trung và khả năng chọn công nghệ.
- Các lợi ích phụ thuộc vào thiết kế và năng lực vận hành; giao tiếp mạng và nhiều stack làm tăng độ phức tạp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Kiến trúc hệ thống back-end
- Microservices Architecture, Domain-Driven Design, Distributed Systems

## 14. Bài học tiếp theo

Tiếp tục với [Chi phí, điều kiện áp dụng và phân biệt với monolith](./02-chi-phi-dieu-kien-ap-dung-va-phan-biet-voi-monolith.md) để đánh giá khi nào lợi ích của microservices đủ bù cho chi phí vận hành.
