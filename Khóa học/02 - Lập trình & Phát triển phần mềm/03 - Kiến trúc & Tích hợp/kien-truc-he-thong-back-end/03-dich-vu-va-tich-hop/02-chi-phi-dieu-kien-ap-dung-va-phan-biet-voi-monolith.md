---
id: "kientruc-backend--10"
title: "Chi phí, điều kiện áp dụng và phân biệt với monolith"
description: "Giải thích chi phí vận hành microservices, đánh giá điều kiện áp dụng và so sánh với monolith để chọn kiến trúc phù hợp."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "microservices", "monolith"]
objectives:
  - "Giải thích các chi phí kỹ thuật và vận hành phát sinh khi dùng microservices."
  - "So sánh monolith và microservices theo cách triển khai, giao tiếp, mở rộng và vận hành."
  - "Liệt kê điều kiện phù hợp và dấu hiệu chưa nên áp dụng microservices."
  - "Vận dụng tiêu chí lợi ích so với chi phí để đề xuất kiến trúc cho một tình huống."
prerequisites:
  - "Khái niệm microservices, cấu trúc và lợi ích"
assessment: true
---

# Chi phí, điều kiện áp dụng và phân biệt với monolith

> [!SUMMARY] Tóm tắt nhanh
> Microservices tạo thêm khả năng triển khai và mở rộng từng phần, nhưng đổi lại là nhiều vấn đề về mạng, dữ liệu, kiểm thử và vận hành. Bài này giúp cân nhắc các chi phí ấy trước khi chọn microservices thay vì monolith.

## 1. Tổng quan

Microservices thường được nhắc đến như cách chia ứng dụng thành các dịch vụ độc lập. Việc chia nhỏ không tự động làm hệ thống đơn giản: các lời gọi nội bộ trở thành giao tiếp qua mạng và một quy trình nghiệp vụ có thể chạy qua nhiều dịch vụ. Vì vậy, nhóm phát triển phải đầu tư vào kiểm thử, quan sát, triển khai và xử lý lỗi phân tán. Bài học này nằm sau phần giới thiệu microservices và tập trung vào câu hỏi thực tế: lợi ích có đủ lớn để bù cho chi phí không?

## 2. Mục tiêu học tập

- [ ] Giải thích các chi phí kỹ thuật và vận hành phát sinh khi dùng microservices.
- [ ] So sánh monolith và microservices theo cách triển khai, giao tiếp, mở rộng và vận hành.
- [ ] Liệt kê điều kiện phù hợp và dấu hiệu chưa nên áp dụng microservices.
- [ ] Vận dụng tiêu chí lợi ích so với chi phí để đề xuất kiến trúc cho một tình huống.

## 3. Kiến thức cần chuẩn bị

Đọc [Khái niệm microservices, cấu trúc và lợi ích](./01-khai-niem-microservices-cau-truc-va-loi-ich.md). Cần nhớ rằng một service thường tập trung vào một năng lực nghiệp vụ và có thể được triển khai độc lập. **Coupling** (mức độ phụ thuộc) càng thấp thì một phần càng dễ thay đổi riêng, nhưng độc lập triển khai không có nghĩa là không cần phối hợp.

## 4. Thử đoán trước

1. Vì sao lời gọi giữa hai service có thể thất bại trong khi gọi hàm nội bộ thường không có rủi ro mạng?
2. Một nhóm nhỏ đang làm MVP, nghiệp vụ còn đổi liên tục: microservices có nhất thiết là lựa chọn tốt?
3. Nếu mỗi service sở hữu dữ liệu riêng, điều gì trở nên khó hơn khi đặt hàng?

## 5. Kiến thức cốt lõi

### 5.1. Chia ứng dụng đồng nghĩa thêm hệ thống phân tán

**Microservices** (kiến trúc dịch vụ nhỏ) không chỉ là “chia nhỏ app”. Khi có nhiều tiến trình và dịch vụ giao tiếp qua mạng, hệ thống phải xử lý timeout (hết thời gian chờ), retry (thử lại), service discovery (tìm dịch vụ), định dạng thông điệp, cân bằng tải, giám sát, tracing (truy vết) và hợp đồng giữa các dịch vụ. Một lỗi nhỏ có thể phát sinh từ mạng, dịch vụ đích hoặc cách hai bên diễn giải thông điệp.

### 5.2. Độ trễ, lỗi và lần vết

Trong monolith, module thường gọi hàm trong cùng tiến trình. Trong microservices, lời gọi thường là network call (lời gọi mạng), có thể tạo thêm độ trễ và round trip (lượt đi-về). Dịch vụ đích có thể không khả dụng hoặc phản hồi quá chậm. Một ca sử dụng như đặt hàng có thể đi qua nhiều dịch vụ; khi thất bại, kỹ sư phải lần theo log và trace ở nhiều điểm thay vì kiểm tra một ứng dụng.

### 5.3. Dữ liệu và giao dịch

**Database per Service** (cơ sở dữ liệu do từng dịch vụ sở hữu) giúp giảm phụ thuộc vào một kho dữ liệu chung. Đổi lại, nhiều bước nghiệp vụ không còn nằm trong một giao dịch ACID lớn, nguyên tử và nhất quán như cách thường làm bên trong một monolith. Có thể cần **eventual consistency** (nhất quán cuối cùng), **saga** (chuỗi bước nghiệp vụ có hành động bù), **outbox** (ghi sự kiện cùng giao dịch cục bộ để phát đi tin cậy hơn), hoặc điều phối bằng sự kiện. Đây là phần khó, vì lỗi giữa chừng đòi hỏi xác định trạng thái và cách phục hồi.

### 5.4. Kiểm thử và vận hành

Ngoài kiểm thử từng service, nhóm cần kiểm tra contract giữa các service, tích hợp, luồng phân tán và các trường hợp lỗi. Vận hành có thể cần monitoring, distributed tracing, log aggregation (tập trung log), health checks, điều phối triển khai, API Gateway và hạ tầng messaging. Những thành phần này làm tăng chi phí nhân lực và công cụ vận hành.

### 5.5. Monolith và microservices

| Khía cạnh | Monolith | Microservices |
|---|---|---|
| Đơn vị triển khai | Thường là một ứng dụng lớn | Nhiều service có thể triển khai độc lập |
| Giao tiếp | Gọi nội bộ trong ứng dụng | HTTP hoặc messaging qua ranh giới dịch vụ |
| Mở rộng | Thường mở rộng cả ứng dụng | Có thể mở rộng từng phần cần thiết |
| Phối hợp nhóm | Các phần thường gắn kết hơn | Nhóm có thể tự chủ theo service nếu ranh giới rõ |
| Bắt đầu và vận hành | Dễ bắt đầu, thường đơn giản hơn ban đầu | Cần năng lực hệ thống phân tán và vận hành cao hơn |

Monolith đơn giản để bắt đầu; microservices linh hoạt hơn khi hệ thống lớn nhưng khó hơn nhiều trong giao tiếp và vận hành. Microservices có thể tăng tính cô lập lỗi, nhưng không bảo đảm mọi lỗi được cô lập nếu các service phụ thuộc đồng bộ chặt chẽ.

### 5.6. Thành phần hỗ trợ và rủi ro coupling mới

**API Gateway** thường là điểm vào chung nhận request từ client rồi chuyển đến service phù hợp. **Messaging / Event Bus** hỗ trợ giao tiếp bất đồng bộ, publish/subscribe sự kiện hoặc phối hợp saga. Observability (khả năng quan sát) bao gồm log tập trung, metrics, tracing và kiểm tra sức khỏe; thiếu chúng thì debug và vận hành rất khó.

Dù mục tiêu là loose coupling (ít phụ thuộc), thiết kế kém vẫn gây runtime coupling (phụ thuộc lúc chạy), design-time coupling (phụ thuộc khi thiết kế hoặc biên dịch) và lockstep changes (nhiều service buộc phải đổi cùng lúc). Chia nhỏ mà ranh giới không đúng vẫn có thể tạo ra hệ thống rối.

### 5.7. Tiêu chí chọn kiến trúc

Microservices đáng cân nhắc khi hệ thống lớn, có nhiều miền nghiệp vụ rõ, nhiều nhóm cùng phát triển, cần release nhanh hoặc cần scale riêng từng phần. Tổ chức cũng cần CI/CD, monitoring, văn hóa DevOps, ownership rõ ràng và năng lực vận hành hệ thống phân tán.

Nếu lợi ích về scale, triển khai độc lập, quyền tự chủ nhóm và linh hoạt nghiệp vụ vượt chi phí về độ phức tạp, kiểm thử, điều phối và dữ liệu phân tán, microservices có thể phù hợp. Nếu sản phẩm còn là MVP, nhóm nhỏ, nghiệp vụ chưa ổn định, chưa có CI/CD tốt, thiếu kinh nghiệm vận hành hoặc monolith chưa thành điểm nghẽn, nên ưu tiên monolith hoặc modular monolith (monolith chia module có ranh giới rõ) trước.

## 6. Giải thích chi tiết

### 6.1. Chi phí ẩn sau một lời gọi mạng

Một lời gọi hàm nội bộ thường chạy trong cùng tiến trình và không cần định tuyến qua mạng. Lời gọi giữa service phải tìm đích, gửi request, chờ phản hồi và xử lý khả năng kết nối lỗi. Nếu một yêu cầu lần lượt gọi nhiều service, tổng độ trễ có thể tăng theo từng lượt. Retry không phải thuốc chữa vạn năng: thử lại một thao tác ghi có thể tạo trùng dữ liệu nếu hệ thống không có cơ chế chống lặp. Timeout cũng cần được chọn hợp lý để một service chậm không giữ tài nguyên vô hạn.

> [!WARNING] Cảnh báo
> Retry liên tiếp khi dịch vụ đích đang quá tải có thể làm tình hình nặng hơn. Cần giới hạn thời gian chờ, số lần thử và thiết kế thao tác an toàn khi gửi lặp.

### 6.2. Tính nhất quán và luồng lỗi

Trong monolith dùng chung cơ sở dữ liệu, có thể cập nhật nhiều bảng trong cùng giao dịch. Với dữ liệu thuộc các service khác nhau, không nên giả định có một giao dịch nguyên tử đơn giản bao trùm toàn bộ. Ví dụ minh họa: hệ thống tạo đơn hàng, giữ hàng tồn kho rồi yêu cầu thanh toán. Nếu thanh toán thất bại sau khi tồn kho đã giữ, luồng cần giải phóng hàng hoặc đánh dấu đơn chờ xử lý. Saga mô hình hóa các bước và hành động bù; outbox giúp lưu thay đổi nghiệp vụ và sự kiện cần phát trong cùng giao dịch cục bộ. Các kỹ thuật này giải quyết những bài toán khác nhau, không tự động làm dữ liệu phân tán đơn giản.

> [!TIP] Mẹo
> Khi vẽ luồng, ghi rõ service sở hữu từng dữ liệu, bước nào có thể thất bại và trạng thái nào người dùng nhìn thấy trong lúc chờ nhất quán.

### 6.3. Đội ngũ và quy mô phải đi cùng kiến trúc

Microservices có thể giúp nhóm phụ trách một năng lực phát hành thay đổi độc lập. Nhưng nếu nhóm không có pipeline tự động, dashboard, cảnh báo và quy trình xử lý sự cố, mỗi service mới sẽ thêm việc thủ công. Một công ty lớn như Netflix, Amazon hoặc eBay thường được nhắc đến như ví dụ về tổ chức đã chuyển dần từ monolith sang kiến trúc dựa trên service hoặc microservices khi quy mô hệ thống khiến phát triển monolith kém hiệu quả. Đó không phải bằng chứng rằng mọi sản phẩm nhỏ cũng cần làm vậy.

### 6.4. Các hiểu lầm cần tránh

Microservices không mặc định hiện đại hơn nên tốt hơn. Chỉ tách ứng dụng thành nhiều tiến trình chưa đủ; ranh giới service, giao tiếp, dữ liệu, transaction, monitoring, deployment và fault handling (xử lý lỗi) mới quyết định chất lượng. Microservices có thể giúp mở rộng linh hoạt nhưng thiết kế kém vẫn vừa phức tạp vừa không scale tốt. Cũng không bắt buộc mỗi service dùng ngôn ngữ hoặc công nghệ khác nhau. Nhiều tổ chức chuẩn hóa công nghệ để giảm độ phức tạp.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến có StoreFront UI, Order Service, Inventory Service, Credit Service và Shipping Service. Các thành phần lần lượt phục vụ giao diện, đơn hàng, tồn kho, thanh toán tín dụng và giao hàng.

1. Nhóm xác định ranh giới nghiệp vụ: Order quản lý đơn; Inventory quản lý số lượng; Credit xử lý thanh toán; Shipping quản lý vận chuyển. Lý do: service nên tập trung vào một năng lực thay vì chỉ chia theo tầng kỹ thuật.
2. Client gửi yêu cầu qua API Gateway. Gateway chuyển request tới Order Service; Order có thể gọi Inventory và Credit qua HTTP hoặc gửi sự kiện qua messaging. Lý do: gateway tạo điểm vào chung, còn messaging phù hợp với một số trao đổi bất đồng bộ.
3. Nhóm kiểm tra luồng khi Credit không khả dụng sau khi Inventory đã giữ hàng. Họ thiết kế trạng thái đơn và bước giải phóng tồn kho hoặc xử lý bù. Lý do: dữ liệu không nằm trong một giao dịch ACID lớn xuyên service.
4. Trước khi tách thật, nhóm đánh giá có đủ CI/CD, log tập trung, metrics, tracing, health checks và người sở hữu từng service hay chưa. Nếu chưa, nhóm giữ modular monolith để làm rõ module và hoàn thiện năng lực vận hành trước.

Đây là ví dụ điển hình về cách phân chia thương mại điện tử, không phải công thức bắt buộc. Cũng có thể giữ giao diện và nghiệp vụ trong một ứng dụng monolith nếu quy mô và nhu cầu hiện tại chưa tạo ra điểm nghẽn.

## 8. Thực hành

Giả sử một nhóm ba người đang làm MVP quản lý đặt lịch. Nghiệp vụ còn thay đổi, ứng dụng chưa có CI/CD tự động và nhóm chưa từng vận hành hệ thống phân tán. Hãy đề xuất kiến trúc ban đầu và nêu ít nhất ba lý do. Sau đó nêu hai dấu hiệu có thể khiến nhóm xem xét tách service trong tương lai.

- [ ] Xác định mức độ ổn định của nghiệp vụ và quy mô nhóm.
- [ ] Nêu chi phí vận hành hoặc dữ liệu nếu chọn microservices ngay.
- [ ] Chọn monolith, modular monolith hoặc microservices và giải thích bằng lợi ích so với chi phí.
- [ ] Nêu dấu hiệu chuyển đổi có thể kiểm chứng, chẳng hạn một miền nghiệp vụ cần mở rộng riêng hoặc nhóm cần phát hành độc lập.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Nên bắt đầu bằng monolith có module rõ ràng. Nhóm nhỏ, MVP và nghiệp vụ còn đổi khiến việc quản lý contract, triển khai nhiều service và dữ liệu phân tán tạo thêm chi phí trước khi có lợi ích rõ. Thiếu CI/CD cũng khiến phát hành độc lập khó an toàn. Có thể xem xét tách một module khi nó trở thành điểm nghẽn mở rộng riêng, hoặc khi một nhóm đủ năng lực cần sở hữu và phát hành nó độc lập. Cần xác nhận ranh giới nghiệp vụ trước khi tách.

</details>

## 9. Những lỗi thường gặp

- **Nhầm triển khai độc lập với không phụ thuộc** — service vẫn có thể phụ thuộc runtime hoặc buộc đổi cùng nhau nếu contract và ranh giới không ổn định.
- **Nhầm scale linh hoạt với tự động scale tốt** — microservices cho phép mở rộng từng phần, nhưng vẫn cần thiết kế, hạ tầng và vận hành phù hợp.
- **Nhầm sở hữu dữ liệu riêng với giao dịch đơn giản** — giảm coupling dữ liệu thường khiến truy vấn liên service và nhất quán khó hơn.
- **Nhầm nhiều ngôn ngữ với microservices** — kiến trúc không yêu cầu đa ngôn ngữ; chuẩn hóa thường giúp giảm gánh nặng vận hành.

## 10. Giải thích bằng lời của bạn

1. Vì sao microservices không chỉ là chia nhỏ một ứng dụng?
2. Hãy mô tả một tình huống mà gọi mạng làm luồng nghiệp vụ dễ lỗi hơn gọi hàm nội bộ.
3. Lợi ích nào của microservices có thể biện minh cho chi phí kiểm thử và vận hành?
4. Vì sao modular monolith có thể là bước chuyển hợp lý trước microservices?

## 11. Câu hỏi ôn tập

### Câu 1

Điểm khác biệt nào giải thích trực tiếp việc giao tiếp giữa hai service có thêm độ trễ và rủi ro mạng?

A. Chúng có thể chạy ở các tiến trình hoặc máy khác nhau và giao tiếp qua mạng.  
B. Chúng luôn bắt buộc dùng hai ngôn ngữ lập trình khác nhau.  
C. Chúng dùng chung một giao dịch ACID xuyên mọi service.  
D. Chúng không cần định dạng thông điệp hay tìm địa chỉ đích.  

**Đáp án:** A. **Giải thích:** Network call phải truyền request và nhận phản hồi, nên chịu độ trễ và lỗi kết nối; các lựa chọn còn lại không phải đặc điểm bắt buộc.

### Câu 2

Điều gì thường đúng về monolith so với microservices ở giai đoạn đầu?

A. Monolith luôn mở rộng từng chức năng độc lập dễ hơn.  
B. Monolith thường dễ bắt đầu và có ít gánh nặng vận hành phân tán hơn.  
C. Monolith không thể có module với ranh giới nghiệp vụ.  
D. Monolith luôn cần API Gateway để module gọi nhau.  

**Đáp án:** B. **Giải thích:** Một đơn vị triển khai thường đơn giản hơn lúc đầu; monolith vẫn có thể được tổ chức thành module, và không bắt buộc gateway nội bộ.

### Câu 3

Chọn nhiều điều kiện có thể khiến microservices phù hợp hơn.

A. MVP nhỏ có nghiệp vụ thay đổi hàng tuần, nhóm chưa có pipeline triển khai.  
B. Hệ thống lớn có nhiều miền nghiệp vụ rõ và cần mở rộng từng phần.  
C. Nhiều nhóm cần phát hành độc lập, tổ chức có CI/CD và observability tốt.  
D. Nhóm muốn dùng nhiều ngôn ngữ chỉ để chứng minh hệ thống hiện đại.  

**Đáp án:** B, C. **Giải thích:** Quy mô, ranh giới rõ, nhu cầu độc lập và năng lực vận hành hỗ trợ microservices; các lựa chọn A và D không đưa ra lý do đủ mạnh.

### Câu 4

Đúng hay sai: Mỗi service phải dùng một công nghệ khác nhau thì kiến trúc mới được gọi là microservices.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Microservices không bắt buộc đa ngôn ngữ; chuẩn hóa công nghệ có thể giảm độ phức tạp.

### Câu 5

Tại sao dữ liệu riêng theo service có thể làm một thao tác đặt hàng khó hơn?

A. Vì service không thể gửi HTTP khi sở hữu dữ liệu riêng.  
B. Vì mọi service buộc phải lưu dữ liệu trong cùng một bảng.  
C. Vì giao dịch xuyên nhiều kho riêng không còn dễ xử lý như một giao dịch ACID cục bộ.  
D. Vì dữ liệu riêng loại bỏ nhu cầu kiểm thử tích hợp.  

**Đáp án:** C. **Giải thích:** Nhiều bước có thể cần eventual consistency, saga hoặc cơ chế phối hợp; các lựa chọn khác sai về giao tiếp, lưu trữ và kiểm thử.

### Câu 6

API Gateway thường đảm nhiệm vai trò nào trong hệ thống microservices?

A. Thay mọi service sở hữu nghiệp vụ và dữ liệu của mình.  
B. Là điểm vào chung nhận request từ client và chuyển đến service bên trong.  
C. Tự động đảm bảo mọi giao dịch phân tán có tính nguyên tử.  
D. Thay thế toàn bộ monitoring, tracing và health checks.  

**Đáp án:** B. **Giải thích:** Gateway thường định tuyến request từ client; nó không thay thế quyền sở hữu nghiệp vụ, giao dịch hay observability.

### Câu 7

Giả sử một nhóm nhỏ xây MVP, nghiệp vụ chưa ổn định và chưa có kinh nghiệm hệ thống phân tán. Hướng đi nào hợp lý nhất?

A. Tách ngay mọi bảng dữ liệu thành một service riêng.  
B. Chọn microservices vì đây luôn là kiến trúc hiện đại hơn.  
C. Bắt buộc dùng công nghệ khác nhau cho từng module.  
D. Bắt đầu bằng monolith hoặc modular monolith và đánh giá lại khi có điểm nghẽn rõ.  

**Đáp án:** D. **Giải thích:** Chi phí phân tán hiện chưa được bù bằng nhu cầu rõ ràng; module rõ ràng vẫn giữ đường chuyển đổi khi điều kiện thay đổi.

### Câu 8

Nêu ngắn gọn nguyên tắc quyết định có nên chọn microservices.

**Đáp án:** Chỉ nên chọn microservices khi lợi ích về mở rộng, triển khai độc lập, quyền tự chủ nhóm và linh hoạt nghiệp vụ lớn hơn chi phí về giao tiếp, dữ liệu, kiểm thử và vận hành phân tán.

## 12. Tóm tắt kiến thức

- Microservices thêm độ phức tạp về mạng, timeout, retry, discovery, định dạng thông điệp, cân bằng tải, hợp đồng và quan sát.
- Giao tiếp qua mạng tạo độ trễ, round trip, lỗi kết nối; luồng qua nhiều service khó lần vết và kiểm thử hơn.
- Dữ liệu riêng giảm coupling nhưng làm transaction phân tán khó, có thể cần eventual consistency, saga, outbox hoặc điều phối sự kiện.
- API Gateway, messaging và observability thường đi kèm; thiếu năng lực vận hành thì chi phí tăng rõ.
- Chọn microservices khi lợi ích vượt chi phí và tổ chức đủ trưởng thành; MVP hoặc monolith chưa thành điểm nghẽn thường nên bắt đầu đơn giản hơn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Kiến trúc hệ thống back-end
- Microservices Architecture
- Saga Pattern
- Transactional Outbox Pattern
- Modular Monolith

## 14. Bài học tiếp theo

Đọc [SOA, thành phần, luồng hoạt động và đối chiếu các kiến trúc](./03-soa-thanh-phan-luong-hoat-dong-va-doi-chieu-cac.md) để phân biệt thêm mô hình dịch vụ hướng dịch vụ và cách các kiến trúc tổ chức giao tiếp.
