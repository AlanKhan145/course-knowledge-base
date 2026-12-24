---
id: "kientruc-backend--18"
title: "Ranh giới giữa Service Mesh và API Gateway"
description: "Giải thích và vận dụng ranh giới giữa traffic từ bên ngoài và giao tiếp nội bộ để đặt API Gateway cùng Service Mesh đúng vị trí."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "service-mesh", "api-gateway"]
objectives:
  - "Giải thích vai trò của API Gateway và Service Mesh trong một hệ thống dịch vụ."
  - "So sánh phạm vi traffic, chức năng và trách nhiệm của hai thành phần."
  - "Mô tả luồng request qua gateway và các service nội bộ."
  - "Vận dụng ranh giới này để đề xuất vị trí xử lý cho một yêu cầu cụ thể."
prerequisites:
  - "Service Mesh, thành phần, tính năng, lợi ích và thách thức"
assessment: true
---

# Ranh giới giữa Service Mesh và API Gateway
> [!SUMMARY] Tóm tắt nhanh
> API Gateway tiếp nhận và quản lý yêu cầu từ client bên ngoài; Service Mesh điều phối giao tiếp giữa các service bên trong. Phân biệt đúng giúp đặt chính sách ở đúng ranh giới mà không biến hai thành phần thành bản sao của nhau.

## 1. Tổng quan
Khi hệ thống back-end có nhiều service, request thường đi từ ứng dụng người dùng vào hệ thống rồi tiếp tục qua một hoặc nhiều service nội bộ. Cả API Gateway lẫn Service Mesh có thể tham gia vào lưu lượng mạng, nên dễ tưởng rằng chúng làm cùng một việc. Thực tế, ranh giới chính nằm ở nơi traffic đi qua: từ bên ngoài vào hay giữa các thành phần bên trong. Bài này nối kiến thức về Service Mesh với cách thiết kế luồng vào hệ thống, trước khi học về khả năng chịu lỗi và quan sát dịch vụ.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của API Gateway và Service Mesh trong một hệ thống dịch vụ.
- [ ] So sánh phạm vi traffic, chức năng và trách nhiệm của hai thành phần.
- [ ] Mô tả luồng request qua gateway và các service nội bộ.
- [ ] Vận dụng ranh giới này để đề xuất vị trí xử lý cho một yêu cầu cụ thể.

## 3. Kiến thức cần chuẩn bị
Nên đọc [Service Mesh, thành phần, tính năng, lợi ích và thách thức](./01-service-mesh-thanh-phan-tinh-nang-loi-ich-va-thach.md). Cần nhớ rằng một service là thành phần cung cấp một nhóm nghiệp vụ qua giao diện giao tiếp; **request** (yêu cầu) là thông điệp khởi tạo một thao tác. Traffic bên ngoài là yêu cầu bắt đầu từ client ngoài cụm dịch vụ; traffic nội bộ là lời gọi giữa các service.

## 4. Thử đoán trước
1. Nếu ứng dụng di động gửi yêu cầu đăng nhập, thành phần nào nằm ở cửa vào?
2. Khi order service gọi payment service, thành phần nào phù hợp để quản lý chính sách giao tiếp?
3. Một hệ thống có cả hai thành phần thì chúng có nhất thiết phải thay thế nhau không?

## 5. Kiến thức cốt lõi

### 5.1. API Gateway ở cửa vào
**API Gateway** (cổng API) đứng tại ranh giới giữa client bên ngoài và các backend service. Nó nhận request từ ứng dụng web, ứng dụng di động hoặc một client được phép khác, rồi định tuyến request tới dịch vụ thích hợp. Gateway cũng có thể gom response từ nhiều dịch vụ, quản lý bề mặt API và thực hiện chính sách dành cho traffic đi vào như xác thực, giới hạn tốc độ hoặc chuẩn hóa giao diện. Những chính sách cụ thể tùy thiết kế, không phải mọi gateway đều làm tất cả.

Có thể hình dung gateway như quầy tiếp nhận: người gọi từ bên ngoài không cần biết địa chỉ nội bộ của từng phòng ban. Gateway cung cấp điểm truy cập có kiểm soát và chuyển yêu cầu đến nơi xử lý. Nó không thay cho logic nghiệp vụ của service đích.

### 5.2. Service Mesh ở bên trong
**Service Mesh** (lưới dịch vụ) chủ yếu quản lý giao tiếp giữa các service trong hệ thống. Thay vì để từng service tự cài đặt mọi chi tiết mạng, proxy của mesh có thể xử lý các chính sách như khám phá dịch vụ, cân bằng tải, quản lý traffic, bảo mật kết nối, quan sát và phục hồi khi gọi thất bại. Mặt điều khiển cấu hình chính sách; mặt dữ liệu chuyển tiếp và xử lý traffic thực tế.

Trong mô hình sidecar thường gặp, proxy chạy cạnh mỗi service. Ứng dụng tập trung vào nghiệp vụ, còn proxy đảm nhận phần lớn thao tác mạng được mesh hỗ trợ. Cách triển khai cụ thể có thể khác nhau; không nên hiểu sidecar là điều kiện bắt buộc của mọi kiến trúc mesh.

### 5.3. Hai phạm vi, một luồng liên tục

```mermaid
flowchart LR
    A["Client bên ngoài"] --> B["API Gateway"]
    B --> C["User service"]
    C --> D["Order service"]
    D --> E["Payment service"]
    C -. "Giao tiếp nội bộ qua mesh" .-> D
```

Gateway quản lý điểm vào từ client. Sau khi request được chuyển vào hệ thống, các lời gọi giữa user service, order service và payment service thuộc phạm vi giao tiếp nội bộ mà mesh hỗ trợ. Một luồng request có thể đi qua cả hai: gateway ở rìa, mesh trong mạng dịch vụ.

### 5.4. Bảng phân biệt trách nhiệm

| Khía cạnh | API Gateway | Service Mesh |
|---|---|---|
| Vị trí điển hình | Ranh giới client bên ngoài và backend | Đường giao tiếp giữa các service |
| Traffic chính | Inbound, đi vào hệ thống | East-west, đi giữa dịch vụ |
| Câu hỏi thiết kế | Client được gọi API nào và request đi đâu? | Service nào gọi service nào, qua chính sách nào? |
| Ví dụ trách nhiệm | Route API, gom response, quản lý API | Cân bằng tải nội bộ, bảo mật kết nối, telemetry |
| Đối tượng cấu hình | Bề mặt API và luồng client vào | Các workload và luồng nội bộ |

Bảng mô tả phạm vi điển hình, không phải ranh giới cứng về mọi tính năng. Một sản phẩm có thể cung cấp tính năng chồng lấn, nhưng vai trò kiến trúc vẫn nên được xác định theo luồng và chủ sở hữu chính sách.

### 5.5. Phối hợp thay vì thay thế
API Gateway xử lý traffic bên ngoài đi vào; Service Mesh xử lý giao tiếp nội bộ giữa các service. Bởi vậy chúng thường hoạt động cùng nhau. Nếu chỉ có gateway, các lời gọi giữa service vẫn có thể phải tự quản lý retry, bảo mật, log và đo độ trễ. Nếu chỉ có mesh, có thể thiếu một điểm quản lý API hướng client. Chọn cả hai không có nghĩa phải đẩy mọi chức năng lên cả hai nơi.

## 6. Giải thích chi tiết
Ranh giới này hữu ích vì chính sách ở hai phía có đối tượng và mục tiêu khác nhau. Client bên ngoài thường cần một giao diện ổn định, dễ quản lý, có định tuyến rõ ràng. Các service nội bộ lại cần cách tìm nhau, truyền request an toàn và quan sát được trong quá trình tương tác. Tách trách nhiệm giúp nhóm biết cấu hình ở đâu, tìm log ở đâu và ai chịu trách nhiệm khi request bị từ chối hoặc chậm.

Hãy xét một giao dịch mua hàng. Client gửi yêu cầu tạo đơn tới gateway. Gateway áp dụng chính sách phù hợp cho API công khai rồi chuyển request tới order service. Order service gọi inventory service để kiểm tra hàng và payment service để thanh toán. Mesh có thể áp dụng chính sách giao tiếp cho các lời gọi nội bộ đó. Service vẫn quyết định nghiệp vụ như đơn hợp lệ hay không; gateway và mesh không nên trở thành nơi chứa quy tắc đặt hàng.

> [!TIP] Lần theo request
> Khi phân vân vị trí của một chức năng, hãy lần theo nơi request bắt đầu và nơi nó đi tiếp. Client bên ngoài gọi vào thường thuộc phạm vi gateway; một service gọi service khác thường thuộc phạm vi mesh.

Sự phân biệt không tuyệt đối theo tên sản phẩm. Gateway có thể cung cấp một số tính năng bảo mật hoặc quan sát, mesh cũng có thể quản lý xác thực giữa các workload. Hãy phân công rõ chính sách: ví dụ xác thực danh tính người dùng tại cửa vào, còn xác thực danh tính workload và mã hóa kết nối nội bộ ở lớp giao tiếp giữa service. Nếu để hai lớp cùng sửa header, retry hoặc giới hạn tốc độ mà không quy định thứ tự, kết quả có thể khó dự đoán.

> [!WARNING] Tránh nhân đôi chính sách
> Không cấu hình retry, timeout hoặc giới hạn request ở nhiều lớp một cách tùy tiện. Các lần thử lại cộng dồn có thể làm tăng tải lên service đang gặp sự cố; cần xác định lớp chịu trách nhiệm và giới hạn phù hợp với nghiệp vụ.

Một gateway tập trung có thể đơn giản hóa điểm truy cập, nhưng cũng là thành phần cần triển khai và vận hành cẩn thận. Mesh cung cấp kiểm soát nhất quán cho giao tiếp nội bộ, song thêm proxy, cấu hình và overhead vận hành. Nếu hệ thống nhỏ hoặc chưa có nhu cầu điều phối phức tạp, việc triển khai cả hai có thể không đáng với chi phí. Trước hết hãy xác định vấn đề thật: cần quản lý API bên ngoài, cần chính sách liên-service, hay cần cả hai.

> [!NOTE] Ghi chú về phạm vi
> Service Mesh không thay thế API Gateway. Một hệ thống có thể dùng gateway mà chưa dùng mesh, dùng mesh ở mạng nội bộ, hoặc phối hợp cả hai theo nhu cầu.

## 7. Ví dụ minh họa
Giả sử một ứng dụng thương mại điện tử có user service, cart service, order service, payment service và inventory service.

1. Người dùng gửi yêu cầu xem giỏ hàng từ ứng dụng. Đây là traffic bên ngoài đi vào, nên API Gateway nhận request và định tuyến tới cart service. Gateway là nơi hợp lý để quản lý API mà client sử dụng.
2. Người dùng xác nhận đơn. Gateway chuyển request tới order service. Nghiệp vụ tạo đơn vẫn nằm trong order service, không phải gateway.
3. Order service cần kiểm tra hàng và thanh toán. Nó gọi inventory service và payment service. Đây là giao tiếp nội bộ; Service Mesh có thể áp dụng chính sách định tuyến, cân bằng tải, bảo mật kết nối, log và đo latency.
4. Nếu không có mesh, mỗi service có thể phải tự lo cách gọi service khác, retry, mã hóa kết nối, ghi log và đo latency. Với mesh, proxy xử lý phần mạng được cấu hình, còn control plane phân phối chính sách.
5. Nhóm vận hành theo dõi luồng gọi và rollout chính sách tập trung hơn; đổi lại cần vận hành mesh và chấp nhận overhead. Quyết định dùng mesh phụ thuộc nhu cầu kiểm soát và năng lực vận hành.

Kết quả là gateway quản lý cửa vào từ client, còn mesh quản lý các lời gọi giữa những service. Hai lớp cùng tham gia vào một hành trình request nhưng không cùng sở hữu một ranh giới.

## 8. Thực hành
**Đề bài:** Giả sử một dịch vụ đặt vé nhận request từ trình duyệt, rồi service booking gọi service seat để giữ chỗ và service billing để thu tiền. Hãy chỉ ra thành phần phù hợp cho từng luồng và nêu một chức năng nên đặt tại mỗi lớp.

- [ ] Xác định luồng từ trình duyệt vào hệ thống.
- [ ] Xác định hai luồng giữa các service.
- [ ] Gán API Gateway hoặc Service Mesh cho từng phạm vi.
- [ ] Nêu rõ nghiệp vụ giữ chỗ và thu tiền thuộc về đâu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trình duyệt gọi vào hệ thống qua API Gateway, nơi có thể quản lý API và định tuyến tới booking service. Các lời gọi booking tới seat và billing là giao tiếp nội bộ, phù hợp với chính sách do Service Mesh quản lý. Nghiệp vụ giữ chỗ thuộc seat service; nghiệp vụ thu tiền thuộc billing service. Gateway và mesh điều phối giao tiếp, không thay thế logic nghiệp vụ của các service.

</details>

## 9. Những lỗi thường gặp
- **Nhầm API Gateway với Service Mesh** — Gateway tập trung vào traffic từ client bên ngoài; mesh tập trung vào traffic giữa service.
- **Nhầm gateway là nơi chứa nghiệp vụ** — Gateway định tuyến hoặc gom response; quy tắc tạo đơn, thanh toán thuộc service nghiệp vụ.
- **Nhầm mesh tự động thay thế gateway** — Mesh không mặc nhiên cung cấp bề mặt API phù hợp cho client; hai lớp thường phối hợp.
- **Nhầm mọi tính năng chỉ thuộc một sản phẩm** — Tính năng có thể chồng lấn; phân định trách nhiệm dựa trên luồng, chính sách và người vận hành.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả API Gateway bằng một tình huống client gọi vào hệ thống.
2. Hãy giải thích Service Mesh xử lý điều gì khi order service gọi payment service.
3. Vì sao một request có thể đi qua cả gateway và mesh?
4. Nêu một rủi ro khi cùng cấu hình retry ở nhiều lớp.

## 11. Câu hỏi ôn tập

### Câu 1

Một ứng dụng di động gửi request từ bên ngoài để lấy thông tin người dùng. Thành phần nào thường đứng ở cửa vào hệ thống?

A. API Gateway  
B. Sidecar proxy của từng service  
C. Cơ sở dữ liệu của user service  
D. Control plane của Service Mesh  

**Đáp án:** A. **Giải thích:** API Gateway đứng giữa client bên ngoài và backend; proxy cùng control plane phục vụ giao tiếp nội bộ, còn cơ sở dữ liệu lưu trữ dữ liệu.

### Câu 2

Khi order service gọi payment service, lớp nào chủ yếu quản lý chính sách giao tiếp nội bộ?

A. API Gateway hướng client  
B. Service Mesh  
C. Ứng dụng di động  
D. Trình duyệt web  

**Đáp án:** B. **Giải thích:** Service Mesh tập trung vào giao tiếp giữa các service. Gateway chủ yếu xử lý traffic client đi vào.

### Câu 3

Vai trò nào phù hợp với API Gateway?

A. Chứa toàn bộ logic tạo đơn và tính tồn kho  
B. Thay mọi service để trực tiếp truy cập cơ sở dữ liệu  
C. Nhận request client, định tuyến và có thể gom response  
D. Chỉ đo độ trễ giữa các proxy nội bộ  

**Đáp án:** C. **Giải thích:** Gateway tiếp nhận và quản lý API ở ranh giới bên ngoài, có thể định tuyến hoặc tổng hợp response; nghiệp vụ thuộc service.

### Câu 4

Giả sử một nhóm muốn tách giao tiếp mạng khỏi code nghiệp vụ và áp dụng chính sách thống nhất cho các lời gọi giữa service. Nhận định nào đúng? (chọn nhiều)

A. Sidecar proxy có thể xử lý phần mạng được cấu hình  
B. Gateway phải chứa nghiệp vụ của từng service  
C. Control plane có thể quản lý chính sách của mesh  
D. Service Mesh chỉ dùng cho request từ trình duyệt vào  

**Đáp án:** A, C. **Giải thích:** Proxy trong data plane xử lý traffic, còn control plane quản lý cấu hình/chính sách. B và D mô tả sai vai trò.

### Câu 5

Đúng hay sai: API Gateway xử lý traffic bên ngoài đi vào, còn Service Mesh chủ yếu hỗ trợ giao tiếp giữa các service.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là ranh giới trách nhiệm chính của hai thành phần, dù tính năng cụ thể có thể chồng lấn.

### Câu 6

Giả sử nhóm đã cấu hình retry ở gateway và ở mesh mà chưa xác định giới hạn chung. Nêu một vấn đề có thể xảy ra và cách giảm rủi ro.

**Đáp án:** Các lần retry có thể cộng dồn và làm tăng tải khi service đang lỗi. Nhóm nên xác định lớp chịu trách nhiệm retry, đặt giới hạn và timeout phù hợp với luồng nghiệp vụ.

### Câu 7

Vì sao một hệ thống có thể cần cả API Gateway lẫn Service Mesh?

A. Để gateway thay thế mọi service nghiệp vụ  
B. Để mọi request luôn được gửi hai lần  
C. Để mesh quản lý client bên ngoài và gateway chỉ lưu dữ liệu  
D. Vì gateway quản lý cửa vào, còn mesh hỗ trợ giao tiếp giữa service  

**Đáp án:** D. **Giải thích:** Hai lớp phục vụ hai phạm vi khác nhau và có thể cùng nằm trên hành trình của request.

## 12. Tóm tắt kiến thức
- API Gateway đứng giữa client bên ngoài và backend service; nó tiếp nhận, định tuyến, có thể gom response và quản lý API.
- Service Mesh chủ yếu quản lý giao tiếp nội bộ giữa các service.
- Mesh thường có data plane xử lý traffic và control plane quản lý chính sách; mô hình sidecar là cách triển khai thường gặp.
- Các chức năng mesh có thể gồm khám phá dịch vụ, cân bằng tải, quản lý traffic, bảo mật, quan sát và phục hồi.
- Mesh giúp tách logic mạng khỏi code ứng dụng nhưng làm tăng độ phức tạp và overhead vận hành.
- Hai thành phần thường phối hợp; cần phân định chính sách để tránh cấu hình trùng lặp.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Kiến trúc hệ thống back-end.
- Service Mesh.
- API Gateway.
- Data plane và control plane.

## 14. Bài học tiếp theo
Tiếp tục với [Khả năng chịu lỗi và quan sát dịch vụ](./03-kha-nang-chiu-loi-va-quan-sat-dich-vu.md) để tìm hiểu cách hệ thống ứng phó sự cố và theo dõi hoạt động giữa các service.
