---
id: "kientruc-backend--13"
title: "Ôn tập: Kiến trúc dịch vụ và tích hợp"
description: "Hệ thống hóa microservices, SOA và thiết kế API để so sánh lựa chọn kiến trúc, nhận diện chi phí và giải quyết tình huống tích hợp."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "microservices", "soa", "api"]
objectives:
  - "Giải thích các đặc điểm và thành phần cốt lõi của microservices và SOA."
  - "So sánh monolith, microservices và SOA theo cách triển khai, tích hợp và vận hành."
  - "Nhận diện lợi ích, chi phí và điều kiện phù hợp khi chọn kiến trúc dịch vụ."
  - "Vận dụng kiến thức để phân tích tình huống và đề xuất hướng thiết kế."
prerequisites:
  - "Thiết kế API back-end với Spring Boot"
assessment: true
---

# Ôn tập: Kiến trúc dịch vụ và tích hợp
> [!SUMMARY] Tóm tắt nhanh
> Module này giúp bạn hiểu cách tổ chức các phần nghiệp vụ thành dịch vụ và cách chúng phối hợp qua giao diện mạng. Nắm được lợi ích cùng chi phí của microservices và SOA giúp chọn kiến trúc vừa sức với sản phẩm và năng lực đội ngũ.

## 1. Tổng quan

Module bắt đầu với microservices: ứng dụng được chia thành những service có trách nhiệm nghiệp vụ rõ ràng, chạy trong process riêng và có thể triển khai độc lập. Các service trao đổi qua HTTP API, RPC hoặc messaging. Cách chia này hỗ trợ mở rộng từng phần, phát hành linh hoạt và trao quyền cho các nhóm sở hữu dịch vụ. Đổi lại, hệ thống phải đối diện độ trễ mạng, timeout, lỗi từng phần, dữ liệu phân tán, kiểm thử liên dịch vụ và vận hành phức tạp.

Tiếp đó, module đặt microservices bên cạnh monolith và SOA. Monolith là lựa chọn dễ bắt đầu khi ứng dụng còn nhỏ. SOA hướng tới dịch vụ có thể tái sử dụng và tích hợp nhiều hệ thống doanh nghiệp qua hợp đồng, giao thức và đôi khi ESB. Microservices thường nhấn mạnh ranh giới nghiệp vụ nhỏ, quyền triển khai độc lập và quyền sở hữu dữ liệu rõ hơn. Không có lựa chọn nào tốt nhất trong mọi hoàn cảnh.

Phần thiết kế API với Spring Boot nối kiến trúc với cách công bố chức năng qua giao diện back-end. Khi ôn, hãy xem API như hợp đồng giữa bên gọi và dịch vụ: ranh giới, dữ liệu đầu vào và đầu ra cần rõ để các phần có thể phối hợp. Bài này giúp bạn nối các khái niệm, nhận ra cặp ý dễ nhầm và tự kiểm tra khả năng chọn kiến trúc theo bối cảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích được microservices, SOA, service contract và các thành phần liên quan.
- [ ] So sánh monolith, SOA và microservices về ranh giới, tái sử dụng, triển khai và vận hành.
- [ ] Phân tích lợi ích và chi phí của lời gọi mạng, dữ liệu riêng và thao tác phân tán.
- [ ] Đề xuất hướng kiến trúc phù hợp với quy mô, nghiệp vụ và năng lực đội ngũ trong tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Khái niệm microservices, cấu trúc và lợi ích](./01-khai-niem-microservices-cau-truc-va-loi-ich.md) để nhớ ranh giới service, triển khai độc lập và giao tiếp qua mạng. [Chi phí, điều kiện áp dụng và phân biệt với monolith](./02-chi-phi-dieu-kien-ap-dung-va-phan-biet-voi-monolith.md) giúp cân nhắc đánh đổi. Đọc [SOA, thành phần, luồng hoạt động và đối chiếu các kiến trúc](./03-soa-thanh-phan-luong-hoat-dong-va-doi-chieu-cac.md) để ôn provider, consumer, registry và ESB. Bài [Thiết kế API back-end với Spring Boot](./04-thiet-ke-api-back-end-voi-spring-boot.md) là nền tảng gần nhất để hiểu API như giao diện sử dụng dịch vụ.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Nhu cầu nghiệp vụ"] --> B["Ranh giới service"]
    B --> C["Microservices"]
    B --> D["SOA"]
    A --> E["Monolith"]
    C --> F["HTTP API hoặc messaging"]
    D --> F
    F --> G["Tích hợp và vận hành"]
    G --> H["Lợi ích và chi phí"]
```

Nhu cầu nghiệp vụ quyết định cách chia trách nhiệm, không phải sở thích về công nghệ. Monolith gom chức năng vào một ứng dụng và thường dễ khởi đầu; microservices tách dịch vụ để triển khai, mở rộng và tổ chức nhóm độc lập hơn. SOA cũng tổ chức chức năng thành service, đặc biệt hữu ích khi nhiều hệ thống cần dùng lại năng lực chung. API, messaging và hợp đồng giúp các phần giao tiếp, nhưng giao tiếp qua mạng đem theo lỗi và độ trễ. Vì vậy, chọn kiến trúc luôn là cân bằng giữa tính linh hoạt và chi phí tích hợp, dữ liệu, kiểm thử, vận hành.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Microservices architecture** (kiến trúc microservices) | Chia ứng dụng thành nhiều service nhỏ, tập trung vào năng lực nghiệp vụ, chạy trong process riêng và giao tiếp qua mạng. | Order Service và Inventory Service phối hợp xử lý đơn. |
| **Loosely coupled** (liên kết lỏng) | Các service phụ thuộc ít vào chi tiết nội bộ của nhau; thay đổi bên trong một service không nên làm hỏng toàn hệ thống. | Consumer dựa vào hợp đồng API thay vì truy cập trực tiếp lớp code của provider. |
| **Independently deployable** (triển khai độc lập) | Service có thể build, kiểm thử, triển khai và rollback riêng mà không cần triển khai lại toàn ứng dụng. | Chỉ phát hành thay đổi của Payment Service. |
| **Business capability** (năng lực nghiệp vụ) | Phần khả năng hoặc chức năng kinh doanh mà service chịu trách nhiệm. | Inventory Service phụ trách tồn kho. |
| **Process** (tiến trình) | Phiên chạy riêng của chương trình; service tách tiến trình có thể được khởi động hoặc mở rộng riêng. | User Service chạy như một tiến trình độc lập. |
| **HTTP/REST API** (giao diện HTTP/REST) | Cách service công bố thao tác và dữ liệu để bên khác gọi qua HTTP theo một giao diện xác định. | Client gửi yêu cầu tạo đơn tới Order Service. |
| **RPC** (gọi thủ tục từ xa) | Cơ chế gọi một thao tác ở tiến trình hoặc hệ thống khác thông qua mạng. | Một service yêu cầu service khác kiểm tra tồn kho. |
| **Messaging** (giao tiếp bằng thông điệp) | Các thành phần trao đổi thông điệp qua trung gian hoặc hàng đợi, thường hỗ trợ xử lý bất đồng bộ. | Service phát sự kiện đơn hàng để bên giao hàng xử lý. |
| **Message broker / event bus** (trung gian thông điệp / bus sự kiện) | Hạ tầng nhận, định tuyến hoặc phân phối thông điệp và sự kiện giữa các thành phần. | Nhiều consumer nhận sự kiện đơn hàng mới. |
| **Distributed operation** (thao tác phân tán) | Một nghiệp vụ cần nhiều service phối hợp qua mạng. | Tạo đơn, giữ hàng, thanh toán và chuẩn bị giao hàng. |
| **Fault isolation** (cô lập lỗi) | Giới hạn ảnh hưởng của lỗi ở một thành phần để phần khác vẫn có thể hoạt động nếu thiết kế phù hợp. | Lỗi thông báo không nhất thiết làm hỏng thao tác xem sản phẩm. |
| **Eventual consistency** (nhất quán cuối cùng) | Dữ liệu giữa các thành phần có thể chưa đồng nhất ngay lập tức nhưng hội tụ sau khi xử lý cập nhật. | Trạng thái đơn và báo cáo có thể cập nhật ở các thời điểm khác nhau. |
| **Saga** (chuỗi giao dịch phân tán) | Cách phối hợp một nghiệp vụ nhiều bước qua các service, thường có hành động bù khi một bước thất bại. | Hoàn trả bước giữ hàng nếu thanh toán không thành công. |
| **Outbox** (mẫu hộp thư đi) | Ghi thay đổi nghiệp vụ và thông điệp cần phát vào cùng vùng dữ liệu cục bộ, rồi chuyển tiếp thông điệp đáng tin cậy hơn. | Lưu đơn và sự kiện đơn mới trước khi publisher gửi sự kiện. |
| **Service-Oriented Architecture (SOA)** (kiến trúc hướng dịch vụ) | Tổ chức hệ thống thành các dịch vụ tương đối độc lập, có chức năng nghiệp vụ và có thể được hệ thống khác gọi qua giao thức chuẩn. | Dịch vụ xác thực dùng chung cho web và ứng dụng di động. |
| **Interoperability** (khả năng tương tác) | Khả năng các hệ thống khác công nghệ giao tiếp được nhờ tuân theo giao diện hoặc chuẩn chung. | Hệ thống Java gọi dịch vụ do nền tảng khác cung cấp. |
| **Abstraction** (che giấu chi tiết) | Người dùng service chỉ cần biết chức năng, cách gọi và dữ liệu vào ra, không cần biết code bên trong. | Client sử dụng hợp đồng API mà không biết cách tính phí. |
| **Service implementation** (phần cài đặt service) | Mã xử lý chức năng bên trong service. | Logic tạo hóa đơn. |
| **Service contract** (hợp đồng dịch vụ) | Mô tả chức năng, quy tắc sử dụng và dữ liệu mà service cung cấp hoặc yêu cầu. | Đặc tả thao tác tạo hóa đơn và cấu trúc kết quả. |
| **Service interface** (giao diện dịch vụ) | Cách cụ thể để hệ thống khác gọi service. | Endpoint HTTP hoặc giao diện thông điệp. |
| **Service provider** (bên cung cấp dịch vụ) | Bên xây dựng, duy trì và công bố cách sử dụng service. | Nhóm sở hữu dịch vụ hóa đơn. |
| **Service consumer** (bên sử dụng dịch vụ) | Ứng dụng, hệ thống hoặc service gọi một service khác. | Ứng dụng bán hàng gọi dịch vụ thanh toán. |
| **Service registry** (danh bạ dịch vụ) | Nơi lưu thông tin về các service để bên cần dùng có thể tìm chúng. | Danh mục dịch vụ được công bố trong tổ chức. |
| **Enterprise Service Bus (ESB)** (bus dịch vụ doanh nghiệp) | Lớp trung gian có thể định tuyến yêu cầu, chuyển đổi dữ liệu và kết nối hệ thống khác công nghệ trong một số kiến trúc SOA. | ESB chuyển đổi định dạng giữa hệ thống cũ và dịch vụ mới. |
| **Database per Service** (cơ sở dữ liệu riêng theo service) | Nguyên tắc mỗi service sở hữu dữ liệu của mình để giảm phụ thuộc trực tiếp giữa các service. | Inventory Service quản lý dữ liệu tồn kho của nó. |
| **Observability** (khả năng quan sát) | Khả năng hiểu trạng thái và hành vi hệ thống qua log, metrics, tracing và kiểm tra sức khỏe. | Lần theo một request qua Order và Payment Service. |
| **API Gateway** (cổng API) | Điểm vào chung thường nhận request từ client rồi chuyển tới service phù hợp. | Client gọi cổng chung thay vì tự biết địa chỉ từng service. |
| **Monolith** (ứng dụng nguyên khối) | Ứng dụng mà các phần thường được phát triển và triển khai như một đơn vị lớn. | Một ứng dụng bán hàng chứa đơn hàng, kho và thanh toán. |
| **CI/CD** (tích hợp và phân phối/triển khai liên tục) | Quy trình tự động hỗ trợ tích hợp thay đổi, kiểm thử và đưa phần mềm tới môi trường chạy. | Pipeline kiểm tra và phát hành từng service. |

## 6. Ví dụ minh họa

**Câu khó: chọn kiến trúc cho sản phẩm nhỏ.** Giả sử một nhóm ít người đang kiểm chứng MVP, nghiệp vụ còn đổi và chưa có pipeline triển khai ổn định. Trước hết, xác định vấn đề cần giải: chưa có bằng chứng rằng chia dịch vụ sẽ đem lại lợi ích cụ thể. Sau đó cân nhắc chi phí: nhiều service kéo theo giao tiếp mạng, kiểm thử tích hợp, giám sát và xử lý lỗi phân tán. Vì vậy, một monolith có ranh giới module tốt thường là điểm khởi đầu hợp lý. Chọn microservices chỉ vì chúng “hiện đại” bỏ qua điều kiện tổ chức và có thể làm chậm nhóm.

**Câu khó: đơn hàng đi qua nhiều service.** Giả sử Order Service tạo đơn rồi gọi Inventory Service và Payment Service. Đây là distributed operation vì nhiều tiến trình phối hợp. Không nên xem lời gọi mạng như gọi hàm nội bộ: Inventory có thể timeout, Payment có thể tạm không sẵn sàng, và kết quả một bước không đồng nghĩa toàn bộ nghiệp vụ đã hoàn tất. Cần định nghĩa trạng thái và cách phục hồi; tùy yêu cầu có thể dùng saga, sự kiện, outbox hoặc nhất quán cuối cùng. Phương án “dùng một giao dịch ACID lớn qua mọi service” không mặc nhiên khả thi khi dữ liệu được sở hữu riêng.

**Câu khó: SOA và ESB.** Giả sử một doanh nghiệp có website, ứng dụng di động và hệ thống quản lý cũ cần dùng chung dịch vụ khách hàng. SOA hỗ trợ tái sử dụng qua hợp đồng và chuẩn giao tiếp; provider cung cấp dịch vụ, consumer gọi dịch vụ. ESB có thể chuyển đổi định dạng hoặc định tuyến, nhưng không phải điều kiện bắt buộc của mọi SOA. Nếu quá nhiều luồng phụ thuộc vào một ESB, nó có thể thành điểm lỗi tập trung. Do đó, câu hỏi đúng không phải “có ESB mới là SOA?” mà là lớp trung gian đem lại lợi ích tích hợp nào và tạo ra phụ thuộc gì.

## 7. Những lỗi thường gặp

- **Monolith và microservices:** Monolith không đồng nghĩa với thiết kế kém; nó thường đơn giản để bắt đầu. Microservices không tự động giải quyết mọi vấn đề mở rộng.
- **Chia service và chia theo tầng kỹ thuật:** Ranh giới nên gắn với trách nhiệm nghiệp vụ, không chỉ gom mọi controller vào một service, mọi database vào service khác.
- **Triển khai độc lập và hoàn toàn không phụ thuộc:** Service có thể deploy riêng nhưng vẫn bị coupling qua API, dữ liệu hoặc thay đổi hợp đồng. Lockstep changes là dấu hiệu ranh giới chưa tốt.
- **SOA và microservices:** Cả hai cùng tổ chức theo service. SOA thường nhấn mạnh tái sử dụng và tích hợp doanh nghiệp; microservices thường nhấn mạnh service nhỏ, sở hữu độc lập và triển khai linh hoạt. Đây là xu hướng, không phải định nghĩa cứng rằng mọi SOA phải có ESB hay mọi microservice phải dùng công nghệ khác nhau.
- **Giao tiếp đồng bộ và bất đồng bộ:** HTTP/RPC thường đợi phản hồi; messaging cho phép bên gửi và nhận tách thời điểm hơn. Mỗi kiểu có cách xử lý lỗi và độ phức tạp riêng.
- **Database riêng và truy vấn dễ:** Sở hữu dữ liệu riêng giảm coupling nhưng làm truy vấn tổng hợp, giao dịch xuyên service và nhất quán khó hơn.
- **Cô lập lỗi và miễn nhiễm lỗi:** Tách service không đảm bảo lỗi bị cô lập. Timeout, retry không kiểm soát và phụ thuộc dây chuyền vẫn có thể làm lan ảnh hưởng.
- **Đa dạng công nghệ và bắt buộc đa ngôn ngữ:** Microservices cho phép lựa chọn công nghệ theo nhu cầu, nhưng chuẩn hóa thường giúp giảm gánh nặng vận hành.
- **API Gateway và Service Mesh:** Gateway thường là lối vào từ client; service mesh tập trung vào giao tiếp nội bộ giữa service. Hai khái niệm phục vụ vị trí và nhu cầu khác nhau.

## 8. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả đúng microservices?

A. Một ứng dụng được chia theo tầng controller, database và giao diện, nhưng luôn triển khai chung.  
B. Nhiều service tập trung vào chức năng nghiệp vụ, có thể triển khai riêng và giao tiếp qua mạng.  
C. Một cơ sở dữ liệu duy nhất được chia bảng theo từng nhóm phát triển.  
D. Một quy trình nghiệp vụ chỉ được phép xử lý trong một tiến trình duy nhất.  

**Đáp án:** B. **Giải thích:** Microservices có ranh giới nghiệp vụ, process riêng và khả năng triển khai độc lập. A vẫn là cách chia tầng trong một đơn vị deploy; C nói về dữ liệu, không định nghĩa kiến trúc; D loại bỏ phối hợp phân tán vốn thường có.

### Câu 2

Đặc điểm nào giúp một nhóm phát hành sửa đổi của một service mà không triển khai lại toàn hệ thống?

A. Interoperability.  
B. Abstraction.  
C. Tái sử dụng dịch vụ.  
D. Independently deployable.  

**Đáp án:** D. **Giải thích:** Triển khai độc lập cho phép build, kiểm thử và phát hành service riêng. Interoperability nói về khả năng tương tác; abstraction che giấu chi tiết; tái sử dụng nói về nhiều consumer dùng chung service.

### Câu 3

Đâu là lợi ích thường gắn với microservices? (chọn nhiều)

A. Có thể scale riêng service đang chịu tải cao.  
B. Loại bỏ hoàn toàn độ trễ và lỗi mạng.  
C. Cho phép nhóm sở hữu và phát hành service của mình độc lập hơn.  
D. Có thể giới hạn ảnh hưởng của một số lỗi nếu thiết kế phù hợp.  

**Đáp án:** A, C, D. **Giải thích:** Scale theo phần, quyền tự chủ của nhóm và fault isolation là lợi ích tiềm năng. Microservices giao tiếp qua mạng nên không thể xóa bỏ độ trễ hay lỗi mạng như B khẳng định.

### Câu 4

Đúng hay sai: Trong microservices, thay đổi nội bộ của một service không nên buộc các service khác biết chi tiết cài đặt của nó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là mục tiêu của liên kết lỏng và abstraction. Consumer nên dựa vào hợp đồng ổn định thay vì phụ thuộc vào code nội bộ provider.

### Câu 5

Giả sử một sản phẩm đang ở giai đoạn MVP, đội ngũ nhỏ và nghiệp vụ thay đổi liên tục. Hướng nào thường phù hợp để bắt đầu?

A. Tách ngay mỗi chức năng thành service và dùng nhiều stack để thử nghiệm.  
B. Dùng ESB làm trung tâm dù chưa có nhiều hệ thống cần tích hợp.  
C. Bắt đầu với monolith có module và ranh giới trách nhiệm rõ.  
D. Đưa toàn bộ thao tác vào message broker để tránh thiết kế API.  

**Đáp án:** C. **Giải thích:** Monolith thường dễ vận hành khi quy mô và nghiệp vụ còn nhỏ; module rõ giúp giữ cấu trúc. A và B tạo chi phí phân tán, tích hợp trước khi có nhu cầu; D không loại bỏ nhu cầu xác định hợp đồng hay luồng nghiệp vụ.

### Câu 6

Service provider là bên nào trong SOA?

A. Bên xây dựng, duy trì và công bố cách sử dụng service.  
B. Bên gọi service để nhận kết quả nghiệp vụ.  
C. Nơi lưu danh sách service để consumer tìm kiếm.  
D. Lớp trung gian chuyển đổi mọi giao thức trong mọi hệ thống.  

**Đáp án:** A. **Giải thích:** Provider tạo và cung cấp service. Consumer là bên sử dụng; registry là danh bạ; ESB có thể làm trung gian tích hợp nhưng không phải provider theo định nghĩa này.

### Câu 7

Vai trò nào có thể thuộc về ESB trong một hệ thống SOA?

A. Lưu toàn bộ dữ liệu nghiệp vụ thay cho mọi service.  
B. Định tuyến yêu cầu và chuyển đổi dữ liệu giữa hệ thống.  
C. Bắt buộc mỗi service phải dùng một ngôn ngữ khác nhau.  
D. Thay thế hợp đồng và giao diện của từng service.  

**Đáp án:** B. **Giải thích:** ESB có thể định tuyến, chuyển đổi dữ liệu và hỗ trợ kết nối. Nó không mặc nhiên sở hữu dữ liệu nghiệp vụ, không đòi đa ngôn ngữ và không thay thế hợp đồng service.

### Câu 8

Đúng hay sai: Mọi kiến trúc SOA đều bắt buộc phải dùng ESB.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** ESB là thành phần có thể có trong một số hệ thống SOA, không phải yêu cầu định nghĩa. SOA vẫn có thể tổ chức dịch vụ và giao tiếp bằng các cơ chế khác.

### Câu 9

Điểm đánh đổi nào thường phát sinh khi mỗi service sở hữu dữ liệu riêng?

A. Không thể triển khai service độc lập trong mọi trường hợp.  
B. Tất cả service bắt buộc phải dùng cùng một cơ sở dữ liệu.  
C. Giao dịch xuyên service và truy vấn tổng hợp trở nên phức tạp hơn.  
D. Mọi thay đổi dữ liệu lập tức nhất quán ở mọi nơi.  

**Đáp án:** C. **Giải thích:** Dữ liệu riêng giảm coupling nhưng làm thao tác xuyên ranh giới khó hơn, có thể cần eventual consistency, saga hoặc outbox. A và B không phải hệ quả tất yếu; D trái với khả năng cập nhật không đồng thời.

### Câu 10

Giả sử Order Service gọi Inventory Service để giữ hàng rồi gọi Payment Service để thu tiền. Vì sao đây là distributed operation?

A. Vì service đơn hàng có thể chạy trong một process riêng.  
B. Vì nghiệp vụ cần nhiều service phối hợp qua mạng.  
C. Vì mọi dữ liệu đều được lưu trong một bảng duy nhất.  
D. Vì chỉ cần một lời gọi hàm nội bộ để hoàn tất toàn bộ quy trình.  

**Đáp án:** B. **Giải thích:** Nhiều service và lời gọi qua mạng cùng tham gia một nghiệp vụ nên đây là thao tác phân tán. A riêng lẻ chưa đủ; C không được xác định; D mô tả gọi nội bộ, không phải tình huống đã nêu.

### Câu 11

Đúng hay sai: Dùng nhiều ngôn ngữ lập trình khác nhau là điều kiện bắt buộc để một hệ thống được gọi là microservices.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Microservices cho phép lựa chọn công nghệ khác nhau khi có lý do, nhưng không bắt buộc đa ngôn ngữ. Chuẩn hóa stack có thể giảm độ phức tạp vận hành.

### Câu 12

API Gateway thường đảm nhiệm vai trò nào?

A. Điểm vào chung cho client và chuyển request tới service bên trong.  
B. Cơ sở dữ liệu riêng bắt buộc cho tất cả service.  
C. Công cụ duy nhất để ghi log và trace mọi tiến trình.  
D. Bộ điều phối giao dịch ACID xuyên mọi service.  

**Đáp án:** A. **Giải thích:** Gateway thường là điểm vào từ client. Nó không thay thế cơ sở dữ liệu, toàn bộ observability hay cơ chế giao dịch phân tán.

### Câu 13

Nêu hai lý do một doanh nghiệp có nhiều hệ thống khác công nghệ có thể cân nhắc SOA.

**Đáp án:** SOA hỗ trợ tái sử dụng các chức năng nghiệp vụ chung giữa nhiều ứng dụng và giao tiếp qua chuẩn để tăng khả năng tương tác. Điều này giúp tích hợp website, ứng dụng nội bộ hoặc hệ thống cũ mà không phải viết lại cùng chức năng ở từng nơi.

### Câu 14

Nêu hai chi phí hoặc khó khăn cần tính đến trước khi chuyển từ monolith sang microservices.

**Đáp án:** Cần xử lý giao tiếp mạng, timeout và lỗi phụ thuộc; đồng thời kiểm thử contract, tracing, monitoring và triển khai phức tạp hơn. Dữ liệu riêng còn khiến giao dịch xuyên service khó hơn.

### Câu 15

Đúng hay sai: Khi một service bị lỗi, các service còn lại trong kiến trúc microservices luôn tiếp tục hoạt động bình thường.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Fault isolation có thể giới hạn phạm vi ảnh hưởng nếu thiết kế tốt, nhưng phụ thuộc dây chuyền, retry hoặc lỗi mạng vẫn tác động service khác.

### Câu 16

Kể tên ba thành phần hoặc thực hành hỗ trợ quan sát và vận hành microservices.

**Đáp án:** Có thể kể log aggregation, metrics, distributed tracing, health checks, giám sát hoặc điều phối triển khai. Chúng giúp tìm lỗi và hiểu trạng thái service trong hệ thống phân tán.

## 9. Tóm tắt kiến thức

- Microservices chia ứng dụng theo năng lực nghiệp vụ thành service có thể chạy và triển khai riêng, giao tiếp qua HTTP, RPC hoặc messaging.
- SOA tổ chức dịch vụ tương đối độc lập để hỗ trợ tái sử dụng và tích hợp giữa nhiều hệ thống; provider, consumer, contract và interface là các khái niệm trọng tâm.
- Monolith thường phù hợp để bắt đầu đơn giản; microservices có thể hữu ích khi hệ thống lớn, nhiều nhóm và cần scale hoặc phát hành theo phần.
- Giao tiếp mạng, dữ liệu riêng và distributed operation làm tăng độ trễ, rủi ro lỗi, khó khăn kiểm thử và độ phức tạp vận hành.
- ESB có thể hỗ trợ tích hợp SOA nhưng cũng tạo thêm phụ thuộc; nó không bắt buộc trong mọi hệ thống SOA.
- Chọn kiến trúc dựa trên lợi ích thực tế so với chi phí, ranh giới nghiệp vụ và mức trưởng thành của CI/CD, DevOps, monitoring và ownership.

## 10. Bài học tiếp theo

Tiếp tục với [Serverless, cơ chế, nền tảng và trường hợp sử dụng](../04-serverless-va-su-kien/01-serverless-co-che-nen-tang-va-truong-hop-su-dung.md) để xem xét một cách tổ chức và vận hành dịch vụ khác trong môi trường cloud.
