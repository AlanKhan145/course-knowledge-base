---
id: "kientruc-backend--17"
title: "Service Mesh, thành phần, tính năng, lợi ích và thách thức"
description: "Giải thích được cách Service Mesh xử lý giao tiếp nội bộ, đánh giá chức năng, lợi ích và chi phí vận hành trong hệ thống microservices."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "microservices", "service-mesh"]
objectives:
  - "Giải thích được vai trò của Service Mesh và mô hình sidecar proxy."
  - "Phân biệt được data plane với control plane và nêu chức năng của từng lớp."
  - "Liệt kê, giải thích các tính năng giao tiếp, bảo mật, quan sát và chịu lỗi của Service Mesh."
  - "Đánh giá lợi ích, thách thức và tình huống phù hợp để áp dụng Service Mesh."
prerequisites:
  - "Ôn tập: Serverless và kiến trúc hướng sự kiện"
assessment: true
---

# Service Mesh, thành phần, tính năng, lợi ích và thách thức
> [!SUMMARY] Tóm tắt nhanh
> Service Mesh đưa các chức năng giao tiếp nội bộ như định tuyến, bảo mật và thu thập telemetry vào một lớp hạ tầng dùng chung. Bài này giúp bạn hiểu cách lớp đó hoạt động, giá trị nó mang lại và phần chi phí, độ phức tạp cần cân nhắc.

## 1. Tổng quan
Microservices chia ứng dụng thành nhiều dịch vụ độc lập, nhưng mỗi dịch vụ lại cần gọi các dịch vụ khác để hoàn thành một quy trình. Khi số lượng lời gọi tăng, việc quản lý định tuyến, xác thực, lỗi và quan sát trong từng ứng dụng trở nên khó khăn. **Service Mesh** (lưới dịch vụ) là lớp hạ tầng chuyên xử lý giao tiếp giữa các dịch vụ, để mã nghiệp vụ không phải tự triển khai lặp lại mọi chức năng mạng. Bài này thuộc Module 5, sau phần Serverless và sự kiện; bài tiếp theo sẽ làm rõ ranh giới giữa Service Mesh và API Gateway.

## 2. Mục tiêu học tập
- [ ] Giải thích được vai trò của Service Mesh và mô hình sidecar proxy.
- [ ] Phân biệt được data plane với control plane và nêu chức năng của từng lớp.
- [ ] Liệt kê, giải thích các tính năng giao tiếp, bảo mật, quan sát và chịu lỗi của Service Mesh.
- [ ] Đánh giá lợi ích, thách thức và tình huống phù hợp để áp dụng Service Mesh.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Ôn tập: Serverless và kiến trúc hướng sự kiện](../04-serverless-va-su-kien/03-on-tap-serverless-va-kien-truc-huong-su-kien.md). Cần nhớ rằng microservice là dịch vụ nhỏ có thể triển khai độc lập, còn request là yêu cầu một dịch vụ gửi đến dịch vụ khác. Service Mesh tập trung vào giao tiếp bên trong hệ thống; nó không thay thế nghiệp vụ của các dịch vụ.

## 4. Thử đoán trước
1. Nếu từng dịch vụ tự viết retry, xác thực và log, vấn đề gì có thể xuất hiện khi hệ thống lớn lên?
2. Khi service A gọi service B, thành phần nào có thể áp chính sách mạng mà không sửa mã nghiệp vụ?
3. Thêm một lớp hạ tầng có luôn làm hệ thống đơn giản hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần một lớp giao tiếp riêng?
Trong một ứng dụng nguyên khối, nhiều thao tác diễn ra trong cùng tiến trình. Với microservices, một quy trình thường tạo ra chuỗi lời gọi mạng. Ví dụ hệ thống bán hàng có service tìm kiếm sản phẩm, giỏ hàng, kho hàng, thanh toán và gợi ý sản phẩm. Các dịch vụ phải trao đổi dữ liệu liên tục.

Khi hệ thống lớn dần, đội ngũ khó theo dõi dịch vụ nào gọi dịch vụ nào, khó bảo vệ giao tiếp nội bộ, cân bằng tải và định tuyến đến phiên bản mới. Nếu một yêu cầu đi qua nhiều dịch vụ rồi thất bại, cũng khó xác định lỗi nằm ở đâu. Service Mesh tách những mối quan tâm giao tiếp này khỏi mã nghiệp vụ. Có thể hình dung: microservice lo nghiệp vụ; mesh lo cách dịch vụ kết nối và trao đổi.

### 5.2. Sidecar proxy, data plane và control plane
Một cách triển khai phổ biến là **sidecar pattern** (mẫu proxy kèm bên). Mỗi dịch vụ có một **sidecar proxy** (proxy phụ trợ) chạy cạnh nó. Luồng gọi từ service A đến service B đi qua proxy A rồi proxy B; proxy trung gian thực thi chính sách trước khi chuyển tiếp. Tập hợp các proxy tạo thành **data plane** (mặt phẳng dữ liệu), tức phần trực tiếp xử lý traffic.

```mermaid
flowchart LR
A["Service A"] --> B["Proxy A"]
B --> C["Proxy B"]
C --> D["Service B"]
E["Control plane"] --> B
E --> C
```

**Control plane** (mặt phẳng điều khiển) là lớp quản lý cấu hình tập trung. Quản trị viên hoặc hệ thống vận hành khai báo endpoint dịch vụ, luật định tuyến, chính sách cân bằng tải và bảo mật, chứng chỉ, hạn mức, xác thực và phân quyền. Control plane phân phối cấu hình tới proxy; proxy áp dụng cấu hình khi xử lý traffic. Nhờ đó, nhiều điều chỉnh có thể thực hiện mà không cần sửa mã hay khởi động lại dịch vụ, dù mức độ cập nhật phụ thuộc nền tảng và cấu hình cụ thể.

Data plane thường đảm nhiệm cân bằng tải, định tuyến traffic, khám phá dịch vụ, retry, circuit breaking, mã hóa kết nối và thu thập telemetry. Control plane định nghĩa và phân phối chính sách; nó không trực tiếp chuyển tiếp từng request ứng dụng.

### 5.3. Các chức năng chính
**Service discovery** (khám phá dịch vụ) giúp proxy tìm endpoint hiện hành thông qua registry và cơ chế khám phá động. Khi một instance mới xuất hiện hoặc instance cũ bị gỡ, danh sách endpoint có thể được cập nhật, giảm việc quản lý địa chỉ thủ công.

**Load balancing** (cân bằng tải) phân phối request giữa nhiều instance của cùng dịch vụ. Các thuật toán có thể gồm round-robin, least connections hoặc weighted balancing. Chọn thuật toán nào phụ thuộc đặc tính tải và nền tảng; việc cân bằng không tự khắc phục được một dịch vụ quá tải do thiết kế hay tài nguyên.

**Traffic management** (quản lý lưu lượng) kiểm soát luồng request. Traffic splitting chia lưu lượng giữa các phiên bản; request mirroring sao chép request sang hệ thống kiểm thử hoặc giám sát; canary deployment đưa một phần nhỏ traffic tới phiên bản mới trước khi mở rộng. Đây là cách giảm phạm vi ảnh hưởng của rollout, nhưng đội ngũ vẫn cần theo dõi kết quả và quyết định dừng hoặc tiếp tục.

**Security** (bảo mật) có thể gồm **mTLS** (TLS hai chiều), trong đó hai phía vừa mã hóa kết nối vừa xác thực chứng thư của nhau. Mesh cũng có thể áp dụng chính sách xác thực, phân quyền và truy cập giữa dịch vụ, cùng quản lý chứng chỉ. Điều này hỗ trợ bảo vệ giao tiếp nội bộ, nhưng không thay thế việc bảo vệ dữ liệu, danh tính và logic nghiệp vụ ở các lớp khác.

**Observability** (khả năng quan sát) bao gồm metrics (số liệu đo), logs (nhật ký), distributed tracing (truy vết phân tán), độ trễ, tỷ lệ lỗi và đường đi của request. Thông tin này giúp đội phát triển thấy request qua những dịch vụ nào, chậm hoặc lỗi ở đâu.

**Resiliency** (khả năng chống chịu) gồm retry, fallback (phương án dự phòng), circuit breaking (ngắt mạch) và định tuyến lại khi dịch vụ gặp lỗi. Các cơ chế này có thể giảm ảnh hưởng của sự cố, nhưng đặt sai chính sách retry có thể làm tăng tải lên dịch vụ vốn đang lỗi.

### 5.4. Lợi ích và đánh đổi
| Khía cạnh | Lợi ích | Đánh đổi cần cân nhắc |
|---|---|---|
| Mã ứng dụng | Giảm logic mạng lặp lại, giúp dịch vụ tập trung vào nghiệp vụ | Đội ngũ phải hiểu cấu hình proxy và cách chẩn đoán lỗi qua mesh |
| Quản trị | Chính sách routing và bảo mật có thể quản lý tập trung | Cấu hình trung tâm sai có thể ảnh hưởng nhiều dịch vụ |
| Bảo mật | mTLS, chính sách phân quyền và quản lý chứng chỉ hỗ trợ bảo vệ giao tiếp | Cấu hình chứng thư hoặc chính sách sai có thể làm gián đoạn giao tiếp |
| Quan sát | Dễ theo dõi luồng request xuyên nhiều dịch vụ | Cần vận hành và giám sát thêm các thành phần mesh |
| Triển khai | Chia traffic và canary giúp đưa phiên bản mới ra từng bước | Cần tiêu chí quan sát và quy trình phản ứng rõ ràng |

### 5.5. Công nghệ liên quan
**Istio** là nền tảng Service Mesh mã nguồn mở phổ biến, thường dùng với Kubernetes; Istio sử dụng **Envoy** để xử lý traffic giữa các dịch vụ và có kiến trúc control plane, data plane. Envoy là proxy hiệu năng cao, thường chạy dưới dạng sidecar để trung gian traffic. **AWS App Mesh** là dịch vụ mesh được AWS quản lý, dùng Envoy và tích hợp với ECS, EKS, Fargate, EC2 và Kubernetes trên AWS. Đây là các ví dụ công nghệ; chọn nền tảng cần xét môi trường triển khai và năng lực vận hành của đội.

## 6. Giải thích chi tiết
Service Mesh hữu ích khi giao tiếp nội bộ đã đủ phức tạp để các nhóm cần cách áp dụng chính sách nhất quán. Thay vì mỗi dịch vụ có một cách retry, ghi log hay xác thực riêng, proxy có thể áp chính sách chung. Control plane cung cấp nơi cấu hình; data plane thực thi chính sách trên các luồng request. Tách biệt này giúp thay đổi hành vi mạng mà ít phụ thuộc vào ngôn ngữ hay thư viện của từng dịch vụ.

Tuy nhiên, “quản lý tập trung” không đồng nghĩa “không có chi phí”. Sidecar dùng CPU và RAM, cần giám sát, cập nhật và xử lý sự cố. Trong môi trường đa nền tảng, đa cloud hoặc có công nghệ cũ mới xen kẽ, tích hợp cần kiểm thử kỹ. Đội kỹ thuật cũng cần kỹ năng chuyên sâu: lỗi ở routing rule, mTLS hay policy có thể khó gỡ vì request đi qua nhiều tầng.

> [!TIP] Mẹo phân lớp
> Khi phân tích một hành vi, hãy hỏi: ai định nghĩa cấu hình, và ai thực sự xử lý request? Control plane thường định nghĩa, data plane thực thi.

> [!WARNING] Cẩn trọng retry
> Retry không làm mọi lỗi biến mất. Nếu request gây tác dụng phụ được gửi lại mà không có thiết kế phù hợp, nghiệp vụ có thể bị thực hiện lặp; retry dồn dập còn làm dịch vụ đích quá tải hơn.

> [!NOTE] Phạm vi mesh
> Service Mesh tập trung vào giao tiếp giữa các dịch vụ. API Gateway thường đứng ở ranh giới giữa client bên ngoài và hệ thống. Ranh giới và cách phối hợp hai thành phần sẽ được học ở bài tiếp theo.

## 7. Ví dụ minh họa
Giả sử một hệ thống bán hàng có service giỏ hàng gọi service kho hàng và thanh toán. Đội triển khai thêm phiên bản mới của service thanh toán nhưng muốn giới hạn rủi ro.

1. Đội vận hành khai báo endpoint của các instance và chính sách trong control plane. Lý do: proxy cần biết đích đến và quy tắc áp dụng.
2. Control plane phân phối cấu hình đến proxy của các dịch vụ. Lý do: dịch vụ không phải tự chứa toàn bộ logic định tuyến.
3. Proxy cân bằng request đến các instance thanh toán và chia một phần traffic sang phiên bản mới. Lý do: có thể rollout từng bước thay vì chuyển toàn bộ cùng lúc.
4. Mesh thu thập metrics, logs và trace để đội ngũ theo dõi độ trễ, lỗi và đường đi của request. Nếu lỗi tăng, đội ngũ có thể điều chỉnh routing hoặc dừng rollout.
5. mTLS và chính sách truy cập giới hạn giao tiếp giữa các dịch vụ. Lý do: kết nối nội bộ cũng cần xác thực và bảo vệ, không nên mặc định mọi thành phần đều đáng tin.

Mesh hỗ trợ những bước này, nhưng không tự quyết định phiên bản mới có đúng nghiệp vụ hay không; nhóm vẫn phải đặt tiêu chí đánh giá và kiểm thử.

## 8. Thực hành
**Đề bài:** Giả sử hệ thống có service giỏ hàng, kho hàng và thanh toán; đội vận hành muốn xác thực giao tiếp nội bộ, quan sát request và thử phiên bản thanh toán mới trên một phần traffic. Mô tả kế hoạch dùng Service Mesh, nêu vai trò control plane, data plane và một rủi ro cần kiểm soát.

- [ ] Nêu cấu hình nào được khai báo trong control plane.
- [ ] Mô tả đường đi của request qua các proxy.
- [ ] Chỉ ra cách dùng mTLS và traffic splitting.
- [ ] Nêu telemetry cần theo dõi và rủi ro của retry hoặc routing.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Control plane nhận cấu hình endpoint, chính sách mTLS và luật chia traffic giữa các phiên bản thanh toán. Data plane gồm proxy cạnh dịch vụ, chuyển tiếp request từ proxy giỏ hàng qua proxy đích đến service thanh toán, đồng thời ghi nhận metrics, logs và trace. Đội vận hành theo dõi độ trễ và tỷ lệ lỗi trước khi tăng traffic. Một rủi ro là retry quá rộng có thể làm tăng tải lên thanh toán đang lỗi; cần giới hạn và kiểm thử chính sách.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Service Mesh với nghiệp vụ dịch vụ** — mesh xử lý giao tiếp và chính sách mạng; service vẫn chịu trách nhiệm quy tắc nghiệp vụ.
- **Nhầm control plane với data plane** — control plane quản lý, phân phối cấu hình; data plane là proxy trực tiếp xử lý traffic.
- **Nhầm mTLS với phân quyền nghiệp vụ đầy đủ** — mTLS xác thực hai đầu và mã hóa kết nối; quyền thao tác cụ thể vẫn cần được thiết kế phù hợp.
- **Nhầm retry với khả năng chịu lỗi hoàn chỉnh** — retry chỉ là một cơ chế; cần phối hợp với giới hạn, circuit breaking và hành vi nghiệp vụ.

## 10. Giải thích bằng lời của bạn
1. Vì sao microservices có thể cần Service Mesh khi số lời gọi nội bộ tăng?
2. Hãy mô tả request từ service A đến service B qua sidecar.
3. Nêu một việc control plane làm và một việc data plane làm.
4. Service Mesh đem lại lợi ích nào, và chi phí vận hành nào cần cân nhắc?

## 11. Câu hỏi ôn tập
### Câu 1
Thành phần nào trực tiếp chuyển tiếp request giữa các dịch vụ trong mô hình sidecar?

A. Sidecar proxy trong data plane  
B. Control plane cấu hình chính sách  
C. Cơ sở dữ liệu nghiệp vụ  
D. API Gateway ở ranh giới bên ngoài  

**Đáp án:** A. **Giải thích:** Sidecar proxy thuộc data plane và trực tiếp xử lý, chuyển tiếp traffic; control plane phân phối cấu hình.

### Câu 2
Vai trò phù hợp nhất của control plane là gì?

A. Thực thi nghiệp vụ thanh toán thay service  
B. Quản lý và phân phối cấu hình chính sách đến proxy  
C. Lưu dữ liệu giỏ hàng cho mọi dịch vụ  
D. Thay thế toàn bộ các endpoint dịch vụ  

**Đáp án:** B. **Giải thích:** Control plane quản lý cấu hình endpoint, routing và bảo mật rồi phân phối xuống proxy; nó không thay nghiệp vụ dịch vụ.

### Câu 3
Một đội muốn thử phiên bản dịch vụ mới trên một phần traffic trước khi mở rộng. Tính năng nào phù hợp nhất?

A. Service discovery  
B. Least connections  
C. Traffic splitting kết hợp canary deployment  
D. Quản lý chứng chỉ  

**Đáp án:** C. **Giải thích:** Traffic splitting và canary cho phép đưa một phần traffic tới phiên bản mới; các lựa chọn còn lại giải quyết khám phá, cân bằng tải hoặc bảo mật.

### Câu 4
Chức năng nào sau đây có thể thuộc Service Mesh? (chọn nhiều)

A. Tạo hóa đơn và tính thuế bán hàng  
B. Thu thập metrics và distributed tracing  
C. Cân bằng tải giữa các instance dịch vụ  
D. Định nghĩa quy tắc nghiệp vụ tồn kho  

**Đáp án:** B, C. **Giải thích:** Mesh có thể thu thập telemetry và cân bằng tải; nghiệp vụ hóa đơn và tồn kho thuộc các dịch vụ ứng dụng.

### Câu 5
Đúng hay sai: Khi có Service Mesh, đội ngũ không cần giám sát giao tiếp giữa các dịch vụ vì proxy tự xử lý mọi lỗi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mesh hỗ trợ quan sát và một số cơ chế chịu lỗi, nhưng vẫn cần giám sát, cấu hình và phản ứng của đội ngũ.

### Câu 6
Đặc điểm nào đúng về AWS App Mesh?

A. Đây là cơ sở dữ liệu quan hệ dành riêng cho microservices  
B. Đây là thư viện Java thay thế mọi proxy  
C. Đây là cổng API chỉ dành cho client bên ngoài  
D. Đây là dịch vụ mesh do AWS quản lý, dùng Envoy và tích hợp với ECS, EKS, Fargate, EC2 và Kubernetes trên AWS  

**Đáp án:** D. **Giải thích:** AWS App Mesh là dịch vụ Service Mesh được quản lý, dùng Envoy và tích hợp với các môi trường AWS nêu trên.

### Câu 7
Vì sao Service Mesh có thể làm tăng chi phí vận hành dù giúp giảm logic mạng trong từng ứng dụng?

**Đáp án:** Mỗi dịch vụ có thể cần sidecar proxy, tiêu thụ thêm CPU và RAM, đồng thời tạo thêm thành phần cần cấu hình, giám sát và xử lý sự cố. Đội ngũ cũng cần kỹ năng để chẩn đoán lỗi chính sách hoặc định tuyến.

## 12. Tóm tắt kiến thức
- Service Mesh là lớp hạ tầng xử lý giao tiếp giữa các dịch vụ, giúp tách logic mạng khỏi nghiệp vụ.
- Sidecar proxy tạo data plane để xử lý traffic; control plane quản lý và phân phối cấu hình.
- Mesh có thể hỗ trợ khám phá dịch vụ, cân bằng tải, quản lý traffic, mTLS, quan sát và khả năng chống chịu.
- Lợi ích gồm quản lý chính sách nhất quán, quan sát tốt hơn và rollout phiên bản từng bước.
- Đánh đổi gồm overhead tài nguyên, độ phức tạp tích hợp và yêu cầu kỹ năng vận hành chuyên sâu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Kiến trúc hệ thống back-end
- Service Mesh
- Istio Architecture
- Envoy Proxy
- AWS App Mesh

## 14. Bài học tiếp theo
Đọc [Ranh giới giữa Service Mesh và API Gateway](./02-ranh-gioi-giua-service-mesh-va-api-gateway.md) để xác định rõ trách nhiệm của mesh và gateway trong kiến trúc dịch vụ.
