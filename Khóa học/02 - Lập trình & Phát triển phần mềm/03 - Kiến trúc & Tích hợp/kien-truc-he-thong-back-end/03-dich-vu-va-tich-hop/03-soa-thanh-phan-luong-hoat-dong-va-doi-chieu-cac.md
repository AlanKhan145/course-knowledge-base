---
id: "kientruc-backend--11"
title: "SOA, thành phần, luồng hoạt động và đối chiếu các kiến trúc"
description: "Giải thích SOA, mô tả thành phần và luồng phối hợp dịch vụ, rồi so sánh SOA với monolith và microservices để nhận diện bối cảnh áp dụng."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "soa", "tich-hop-dich-vu"]
objectives:
  - "Giải thích các đặc điểm và thành phần chính của SOA."
  - "Mô tả luồng consumer gọi service và cách nhiều service phối hợp."
  - "So sánh SOA với monolith và microservices theo ranh giới, tái sử dụng và tích hợp."
  - "Vận dụng tiêu chí bối cảnh để nhận diện khi nào SOA phù hợp."
prerequisites:
  - "Chi phí, điều kiện áp dụng và phân biệt với monolith"
assessment: true
---

# SOA, thành phần, luồng hoạt động và đối chiếu các kiến trúc
> [!SUMMARY] Tóm tắt nhanh
> SOA tổ chức chức năng nghiệp vụ thành các dịch vụ có hợp đồng rõ ràng để nhiều ứng dụng có thể gọi và tái sử dụng qua mạng. Bài này giúp bạn hiểu thành phần, luồng hoạt động, giới hạn và cách đặt SOA bên cạnh monolith cùng microservices.

## 1. Tổng quan
Doanh nghiệp thường có website, ứng dụng nội bộ, phần mềm kế toán, CRM, ERP và ứng dụng di động cùng tồn tại. Nhiều hệ thống cần xác thực, tra cứu khách hàng, tạo đơn hàng, tính phí hoặc lập hóa đơn; nếu mỗi nơi tự xây chức năng tương tự, mã bị trùng, bảo trì khó và quy trình dễ lệch nhau. **Service-Oriented Architecture (SOA)**, hay kiến trúc hướng dịch vụ, tổ chức các năng lực nghiệp vụ thành dịch vụ có thể dùng lại và kết nối bằng quy tắc chung. Sau khi tìm hiểu microservices và chi phí, điều kiện áp dụng, bài này mở rộng góc nhìn sang tích hợp dịch vụ ở quy mô doanh nghiệp.

## 2. Mục tiêu học tập
- [ ] Giải thích các đặc điểm và thành phần chính của SOA.
- [ ] Mô tả luồng consumer gọi service và cách nhiều service phối hợp.
- [ ] So sánh SOA với monolith và microservices theo ranh giới, tái sử dụng và tích hợp.
- [ ] Vận dụng tiêu chí bối cảnh để nhận diện khi nào SOA phù hợp.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Chi phí, điều kiện áp dụng và phân biệt với monolith](./02-chi-phi-dieu-kien-ap-dung-va-phan-biet-voi-monolith.md). Hãy nhớ rằng monolith thường đóng gói nhiều chức năng trong một ứng dụng, còn hệ phân tán cho phép các tiến trình trao đổi qua mạng. Một **service** (dịch vụ) là năng lực có phạm vi nghiệp vụ cụ thể, được cung cấp qua một giao diện có thể gọi.

## 4. Thử đoán trước
1. Vì sao một service xác thực dùng chung có thể hữu ích cho website, ứng dụng di động và hệ thống quản trị?
2. Nếu một service thay đổi phần cài đặt bên trong, điều gì giúp consumer không phải đổi theo?
3. Khi nào việc thêm lớp trung gian tích hợp có thể làm tăng rủi ro thay vì giảm nó?

## 5. Kiến thức cốt lõi

### 5.1. SOA tổ chức năng lực nghiệp vụ thành dịch vụ
Trong SOA, mỗi service đảm nhiệm một chức năng nghiệp vụ, chẳng hạn đăng nhập, thanh toán, quản lý khách hàng, tạo hóa đơn hoặc kiểm tra tồn kho. Hệ thống khác gọi service qua mạng bằng giao thức và quy tắc đã thống nhất. Hãy hình dung các bộ phận trong một tổ chức: mỗi bộ phận có việc riêng, nhưng phải phối hợp theo quy trình chung. Tương tự, nhiều service có thể hợp thành một luồng nghiệp vụ.

Thay vì viết lại chức năng ở nhiều ứng dụng, doanh nghiệp có thể cung cấp một service dùng chung. Lý do SOA được dùng trong hệ thống doanh nghiệp là các tổ chức thường có nhiều ứng dụng, nền tảng và nhóm sở hữu khác nhau nhưng cần chia sẻ chức năng và dữ liệu nghiệp vụ.

### 5.2. Đặc điểm giúp service dùng chung
- **Service reuse** (tái sử dụng dịch vụ): một service có thể phục vụ nhiều consumer. Service xác thực có thể được website, ứng dụng di động và hệ thống quản trị dùng chung; bệnh viện có thể dùng dịch vụ đăng ký bệnh nhân từ nhiều hệ thống. Tái sử dụng giúp tránh xây lại chức năng và có thể giảm công phát triển.
- **Loose coupling** (liên kết lỏng): consumer phụ thuộc vào hợp đồng gọi service, không nên phụ thuộc vào cấu trúc code bên trong. Nhờ vậy, thay đổi cài đặt nội bộ ít gây hỏng các ứng dụng liên quan. Liên kết lỏng không có nghĩa là không có phụ thuộc; hợp đồng và hành vi vẫn phải ổn định.
- **Interoperability** (khả năng tương tác): hệ thống viết bằng ngôn ngữ, nền tảng hoặc công nghệ khác nhau có thể trao đổi nếu cùng tuân thủ giao thức và định dạng chung. Đây là đặc điểm quan trọng khi doanh nghiệp tích hợp hệ thống lâu đời với hệ thống mới.
- **Abstraction** (che giấu chi tiết): consumer cần biết service làm gì, gọi thế nào, gửi dữ liệu gì và nhận kết quả gì; không cần biết logic bên trong. Hợp đồng biến service thành một “hộp đen” có thể sử dụng.
- **Standardized communication** (chuẩn hóa giao tiếp): SOA có thể dùng HTTP, SOAP, RESTful HTTP, XML hoặc JMS tùy giao thức, định dạng và nhu cầu tích hợp. Đây không phải các khái niệm cùng loại: HTTP và JMS liên quan đến cách truyền thông điệp, XML là định dạng dữ liệu, SOAP là chuẩn thông điệp, còn REST là phong cách thiết kế giao diện thường dùng trên HTTP.

### 5.3. Thành phần và trách nhiệm
Một service gồm **service implementation** (phần cài đặt thực hiện chức năng), **service contract** (hợp đồng mô tả chức năng và quy tắc sử dụng) và **service interface** (giao diện để hệ thống khác gọi). **Service provider** (bên cung cấp dịch vụ) xây dựng, duy trì và công bố cách sử dụng. **Service consumer** (bên tiêu thụ dịch vụ) là ứng dụng, hệ thống hoặc service khác gọi dịch vụ.

**Service registry** (danh bạ dịch vụ) lưu thông tin về các service có sẵn để hệ thống khác tìm và sử dụng. Registry có ích khi tổ chức cần tra cứu danh mục dịch vụ; nó không tự đảm bảo service hoạt động tốt hay consumer có quyền gọi.

Một số triển khai dùng **Enterprise Service Bus (ESB)** (bus dịch vụ doanh nghiệp) làm trung gian định tuyến yêu cầu, chuyển đổi dữ liệu, kết nối hệ thống khác công nghệ và điều phối giao tiếp. ESB là một lựa chọn trong một số hệ thống SOA, không phải điều kiện bắt buộc để gọi kiến trúc là SOA.

### 5.4. Luồng gọi và phối hợp
Luồng cơ bản gồm consumer gửi yêu cầu, service nhận dữ liệu đầu vào, xử lý nghiệp vụ rồi trả kết quả. Với quy trình lớn hơn, nhiều service phối hợp, ví dụ đơn hàng, thanh toán, kho và vận chuyển. SOA vì vậy không chỉ chia hệ thống thành phần; nó còn xác định cách các phần nghiệp vụ tương tác.

```mermaid
flowchart LR
C["Consumer"] --> I["Interface và contract"]
I --> S["Service implementation"]
S --> R["Kết quả trả về"]
S --> B["ESB nếu có"]
B --> T["Service khác"]
G["Registry"] --> C
```

Sơ đồ minh họa consumer tra cứu thông tin dịch vụ trong registry, sau đó gọi service theo interface và contract. Nếu có ESB, yêu cầu có thể đi qua lớp trung gian để định tuyến hoặc chuyển đổi trước khi tới service khác. Một service cũng có thể được gọi trực tiếp; không nên mặc định mọi SOA đều có ESB.

### 5.5. So sánh các kiến trúc
| Khía cạnh | Monolith | SOA | Microservices |
|---|---|---|---|
| Tổ chức | Nhiều phần thường nằm trong một ứng dụng lớn | Dịch vụ nghiệp vụ có thể dùng lại giữa các ứng dụng | Dịch vụ nhỏ, thường độc lập hơn |
| Tích hợp | Chủ yếu qua cấu trúc nội bộ ứng dụng | Nhấn mạnh hợp đồng và tích hợp giữa hệ thống | Giao tiếp giữa dịch vụ, thường theo ranh giới triển khai độc lập |
| Dữ liệu và triển khai | Có thể dùng chung trong ứng dụng | Phụ thuộc cách thiết kế; nhiều dịch vụ vẫn có thể dùng chung tài nguyên | Thường hướng tới dữ liệu riêng và triển khai linh hoạt |
| Trọng tâm | Dễ bắt đầu và triển khai cho hệ nhỏ | Tái sử dụng và liên thông quy mô doanh nghiệp | Tính độc lập dịch vụ và vận hành linh hoạt, thường trong cloud |

Monolith thường dễ bắt đầu và triển khai với hệ nhỏ, nhưng về lâu dài có thể khó bảo trì hoặc mở rộng. Microservices kế thừa một số tư tưởng hướng dịch vụ, nhưng không phải chỉ là SOA đổi tên: chúng thường nhỏ và độc lập mạnh hơn, thường có dữ liệu riêng và tránh phụ thuộc vào ESB trung tâm. SOA hướng nhiều tới tái sử dụng service ở quy mô doanh nghiệp; microservices hướng tới các service độc lập, triển khai linh hoạt hơn.

## 6. Giải thích chi tiết
Tái sử dụng hữu ích khi nhiều ứng dụng thật sự cần cùng một năng lực nghiệp vụ và có thể thống nhất hợp đồng. Nếu mỗi consumer đòi hỏi hành vi khác nhau, service dùng chung có thể trở thành nơi chứa nhiều nhánh ngoại lệ, khó thay đổi. “Một service dùng chung” không tự động đồng nghĩa với thiết kế tốt; ranh giới nghiệp vụ và quyền sở hữu cần rõ.

Loose coupling giúp thay đổi nội bộ ít tác động đến consumer, nhưng không xóa bỏ các phụ thuộc mạng. Service có thể chậm, không sẵn sàng hoặc trả dữ liệu không như mong đợi. Tương tác đa nền tảng chỉ thành công khi các bên thống nhất giao thức, định dạng, phiên bản hợp đồng, bảo mật và cách xử lý lỗi.

> [!TIP] Mẹo thiết kế
> Hãy mô tả service bằng bốn câu hỏi: nó làm gì, ai sở hữu, consumer gọi ra sao và hợp đồng thay đổi thế nào. Trả lời được các câu này giúp phân biệt ranh giới nghiệp vụ với một lớp code tiện ích.

ESB có thể giảm công kết nối khi nhiều hệ thống cần định tuyến và chuyển đổi định dạng. Tuy nhiên, nếu quá nhiều luồng phụ thuộc vào một ESB, sự cố tại đó có thể ảnh hưởng nhiều service và biến nó thành điểm lỗi tập trung. Quản lý luồng qua nhiều service cũng khiến việc lần dấu lỗi khó hơn. SOA thường cần công sức quản trị cao hơn hệ thống đơn giản, vì vậy dự án nhỏ với đội ngũ ít và nhu cầu tích hợp thấp có thể chịu quá tải thiết kế.

> [!WARNING] Cảnh báo
> Chia ứng dụng thành nhiều service nhưng để tất cả dùng chung database và phụ thuộc chặt vào nhau chưa tạo ra khả năng mở rộng độc lập. Chia sẻ tài nguyên quá mức có thể gây nghẽn và khiến việc scale từng phần khó khăn.

SOA phù hợp khi doanh nghiệp vừa hoặc lớn có nhiều hệ thống cần tích hợp, nhiều chức năng nghiệp vụ dùng chung, hoặc cần liên thông giữa phòng ban và nền tảng. Góc nhìn kiến trúc sâu hơn còn bao gồm người tham gia, hệ thống, quy tắc, hợp đồng, quản trị, bảo mật, niềm tin, quyền sở hữu và cách các bên tương tác. Khi nhiều tổ chức cùng tham gia hoặc có nhiều ranh giới sở hữu, thành công phụ thuộc cả vận hành và phối hợp nghiệp vụ, không chỉ code.

## 7. Ví dụ minh họa
Giả sử một bệnh viện có hệ thống đăng ký bệnh nhân, hồ sơ bệnh án, thanh toán viện phí và lịch khám. Mỗi hệ thống cần nhận diện cùng một bệnh nhân.

1. Bệnh viện xác định nghiệp vụ dùng chung là đăng ký bệnh nhân, thay vì để từng hệ thống tự tạo hồ sơ riêng. Lý do: giảm trùng lặp và giúp các bên phối hợp trên cùng quy trình.
2. Nhóm phụ trách cung cấp service đăng ký, gồm phần cài đặt, interface và contract mô tả dữ liệu cần gửi, kết quả nhận về và quy tắc gọi.
3. Các hệ thống bệnh viện đóng vai consumer; chúng gọi service qua mạng theo chuẩn chung. Có thể dùng registry để tìm thông tin service nếu tổ chức có nhu cầu tra cứu danh mục.
4. Service xử lý yêu cầu và trả kết quả cho consumer. Nếu cần tích hợp hệ thống khác công nghệ, ESB có thể định tuyến hoặc chuyển đổi dữ liệu, nhưng chỉ dùng khi lợi ích phù hợp với độ phức tạp vận hành.
5. Bệnh viện quản lý quyền truy cập, hợp đồng và quyền sở hữu. Đây là phần quản trị của SOA: nhiều hệ thống dùng chung nghiệp vụ cần quy tắc rõ, không chỉ một endpoint có thể gọi.

## 8. Thực hành
Một công ty giả định có website bán hàng, ứng dụng di động, hệ thống kho và hệ thống chăm sóc khách hàng. Hãy đề xuất ranh giới service, luồng xử lý tạo đơn, và quyết định có cần ESB hay không. Ghi lý do cho mỗi lựa chọn.

- [ ] Chỉ ra ít nhất ba chức năng nghiệp vụ có thể dùng chung.
- [ ] Xác định consumer, provider, contract và interface của một service.
- [ ] Vẽ hoặc mô tả luồng từ tạo đơn đến kiểm tra kho và thanh toán.
- [ ] Nêu một rủi ro nếu các service dùng chung tài nguyên quá mức.
- [ ] Nêu điều kiện khiến ESB hữu ích và rủi ro nếu nó trở thành điểm lỗi tập trung.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đề xuất service khách hàng/xác thực, đơn hàng, kho và thanh toán. Website và ứng dụng di động là consumer của service đơn hàng; service đơn hàng phối hợp kiểm tra kho rồi yêu cầu thanh toán theo hợp đồng đã công bố. Hệ thống chăm sóc khách hàng có thể tra cứu đơn hàng qua interface phù hợp. ESB đáng cân nhắc nếu các hệ thống khác công nghệ cần định tuyến hoặc chuyển đổi dữ liệu tập trung; nếu các luồng phụ thuộc hoàn toàn vào bus, sự cố bus có thể làm nhiều chức năng gián đoạn. Nếu các service gắn chặt vào cùng database, thay đổi schema hoặc tải truy cập có thể ảnh hưởng đồng thời và cản trở scale độc lập.

</details>

## 9. Những lỗi thường gặp
- **Nhầm SOA với ESB** — ESB chỉ là thành phần tùy chọn; SOA là cách tổ chức và quản trị dịch vụ.
- **Nhầm loose coupling với không phụ thuộc** — service vẫn phụ thuộc vào hợp đồng, giao thức và khả năng sẵn sàng của bên kia.
- **Nhầm chuẩn hóa với chỉ dùng một công nghệ** — tương tác đa nền tảng dựa trên giao ước chung, không yêu cầu mọi hệ thống dùng cùng ngôn ngữ.
- **Nhầm microservices với SOA** — cả hai có tư tưởng hướng dịch vụ, nhưng microservices thường nhỏ và độc lập hơn, còn SOA nhấn mạnh tái sử dụng và tích hợp doanh nghiệp.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích SOA là gì bằng một ví dụ nghiệp vụ.
2. Vì sao contract giúp consumer ít phụ thuộc vào cài đặt bên trong service?
3. Hãy nêu vai trò của provider, consumer và registry.
4. Khi nào nên cân nhắc SOA, và dấu hiệu nào cho thấy kiến trúc này đang quá nặng với dự án?

## 11. Câu hỏi ôn tập

### Câu 1
Đặc điểm nào cho phép một service xác thực được website, ứng dụng di động và hệ thống quản trị dùng lại?

A. Service reuse  
B. Service registry  
C. Service implementation  
D. ESB routing  

**Đáp án:** A. **Giải thích:** Tái sử dụng dịch vụ cho phép nhiều consumer gọi cùng năng lực nghiệp vụ; registry giúp tra cứu, còn implementation là phần cài đặt.

### Câu 2
Service contract chủ yếu mô tả điều gì?

A. Hạ tầng máy chủ và cách nhóm triển khai mã nguồn  
B. Chức năng, quy tắc sử dụng và cách trao đổi với service  
C. Tên nhân sự vận hành và lịch trực theo tuần  
D. Toàn bộ chi tiết thuật toán bên trong service  

**Đáp án:** B. **Giải thích:** Contract giúp consumer biết service làm gì và cách sử dụng; nó không cần phơi bày toàn bộ cài đặt nội bộ.

### Câu 3
Trong SOA, thành phần nào lưu danh sách service có sẵn để hệ thống khác tra cứu?

A. Consumer  
B. Interface  
C. Service registry  
D. Service implementation  

**Đáp án:** C. **Giải thích:** Registry đóng vai trò danh bạ dịch vụ; consumer là bên sử dụng, còn interface và implementation thuộc về cách service được cung cấp.

### Câu 4
Nhận định nào đúng về ESB trong SOA?

A. Mọi SOA bắt buộc phải dùng một ESB duy nhất.  
B. ESB lưu toàn bộ mã nguồn của các service.  
C. ESB thay thế hợp đồng giữa consumer và provider.  
D. ESB có thể định tuyến và chuyển đổi dữ liệu, nhưng cũng có thể thành điểm lỗi tập trung.  

**Đáp án:** D. **Giải thích:** ESB là thành phần tùy chọn có thể hỗ trợ tích hợp; phụ thuộc quá nhiều vào bus tạo rủi ro tập trung.

### Câu 5
Chọn các nhận định đúng về SOA (chọn nhiều).

A. Các service có thể tương tác dù dùng ngôn ngữ khác nhau nếu tuân thủ chuẩn chung.  
B. SOA yêu cầu mọi service chia sẻ một cơ sở dữ liệu duy nhất.  
C. SOA có thể giúp tái sử dụng chức năng nghiệp vụ giữa nhiều ứng dụng.  
D. SOA chỉ phù hợp khi toàn bộ service được viết bằng cùng công nghệ.  

**Đáp án:** A, C. **Giải thích:** Chuẩn giao tiếp hỗ trợ tương tác đa nền tảng và service có thể được dùng chung. Chia sẻ một database duy nhất hoặc dùng chung công nghệ không phải yêu cầu của SOA.

### Câu 6
Đúng hay sai: Nếu các service trong SOA đều dùng chung một database, hệ thống chắc chắn scale độc lập tốt hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dùng chung tài nguyên có thể tạo nghẽn và tăng phụ thuộc, khiến scale hoặc thay đổi từng service khó hơn.

### Câu 7
Nêu khác biệt cốt lõi giữa trọng tâm của SOA và microservices, đồng thời nêu một bối cảnh phù hợp với SOA.

**Đáp án:** SOA nhấn mạnh tái sử dụng dịch vụ và tích hợp giữa nhiều hệ thống ở quy mô doanh nghiệp; microservices thường hướng tới các dịch vụ nhỏ, độc lập và triển khai linh hoạt hơn. SOA phù hợp khi một doanh nghiệp có nhiều ứng dụng, phòng ban hoặc nền tảng cần dùng chung chức năng nghiệp vụ.

## 12. Tóm tắt kiến thức
- SOA tổ chức chức năng nghiệp vụ thành service có thể gọi qua mạng và tái sử dụng.
- Loose coupling, interoperability, abstraction và chuẩn giao tiếp giúp các hệ thống phối hợp qua hợp đồng.
- Service gồm implementation, contract và interface; provider cung cấp, consumer sử dụng, registry hỗ trợ tra cứu.
- ESB có thể định tuyến, chuyển đổi dữ liệu và kết nối hệ thống khác công nghệ, nhưng là tùy chọn và cần quản trị rủi ro tập trung.
- SOA phù hợp với nhu cầu tích hợp doanh nghiệp vừa hoặc lớn; nhiều service không tự động đem lại khả năng scale nếu còn phụ thuộc tài nguyên chặt.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Kiến trúc hệ thống back-end.
- Service-Oriented Architecture.
- Enterprise Service Bus.
- Microservices Architecture.

## 14. Bài học tiếp theo
Tiếp tục với [Thiết kế API back-end với Spring Boot](./04-thiet-ke-api-back-end-voi-spring-boot.md) để chuyển các nguyên tắc về interface và contract thành cách thiết kế API cụ thể.
