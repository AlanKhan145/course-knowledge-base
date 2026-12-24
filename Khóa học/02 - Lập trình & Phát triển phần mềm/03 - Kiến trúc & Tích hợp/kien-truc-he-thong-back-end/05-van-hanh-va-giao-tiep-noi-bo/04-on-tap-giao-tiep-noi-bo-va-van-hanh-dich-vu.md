---
id: "kientruc-backend--20"
title: "Ôn tập: Giao tiếp nội bộ và vận hành dịch vụ"
description: "Hệ thống hóa Service Mesh, API Gateway và các thực hành vận hành để phân tích giao tiếp nội bộ của microservices."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "service-mesh", "van-hanh"]
objectives:
  - "Giải thích vai trò của Service Mesh và mô hình sidecar proxy."
  - "So sánh data plane, control plane và API Gateway."
  - "Liệt kê các chức năng, lợi ích và thách thức của Service Mesh."
  - "Vận dụng kiến thức để phân tích một tình huống giao tiếp giữa các service."
prerequisites:
  - "Khả năng chịu lỗi và quan sát dịch vụ"
assessment: true
---

# Ôn tập: Giao tiếp nội bộ và vận hành dịch vụ

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập nối các khái niệm giao tiếp nội bộ với vận hành: proxy xử lý request, control plane phân phối chính sách, còn đội ngũ theo dõi độ trễ và lỗi qua nhiều service. Nắm rõ ranh giới này giúp chọn đúng công cụ và tránh biến mesh thành một lớp phức tạp không cần thiết.

## 1. Tổng quan

Module này bắt đầu từ **Service Mesh** (lưới dịch vụ), một lớp hạ tầng quản lý giao tiếp giữa các service, thường gặp trong microservices. Sau đó module phân biệt mesh với API Gateway và xem xét khả năng chịu lỗi, quan sát dịch vụ. Những chủ đề này liên quan chặt chẽ: định tuyến có thể đưa request tới phiên bản mới, chính sách bảo mật kiểm soát kết nối, còn telemetry giúp tìm nơi phát sinh lỗi hoặc độ trễ.

Bài này giúp bạn hệ thống hóa vai trò của từng thành phần, nhớ thuật ngữ trọng tâm và luyện phân tích tình huống. Mục tiêu không phải mặc định đưa mesh vào mọi hệ thống. Hãy cân nhắc số lượng service, nhu cầu kiểm soát giao tiếp và năng lực vận hành của đội ngũ.

## 2. Mục tiêu học tập

- [ ] Giải thích được mesh giải quyết vấn đề nào trong giao tiếp giữa các service.
- [ ] Mô tả được đường đi request qua sidecar và phân biệt data plane với control plane.
- [ ] So sánh được Service Mesh với API Gateway theo vị trí và trách nhiệm.
- [ ] Chọn được chức năng mesh phù hợp với một tình huống vận hành.

## 3. Kiến thức cần chuẩn bị

Nên ôn lại [Service Mesh, thành phần, tính năng, lợi ích và thách thức](./01-service-mesh-thanh-phan-tinh-nang-loi-ich-va-thach.md) và [Ranh giới giữa Service Mesh và API Gateway](./02-ranh-gioi-giua-service-mesh-va-api-gateway.md). Trước bài này là [Khả năng chịu lỗi và quan sát dịch vụ](./03-kha-nang-chiu-loi-va-quan-sat-dich-vu.md), nơi các khái niệm retry, circuit breaking, metrics, logs và tracing được đặt trong bối cảnh vận hành.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Client bên ngoài"] --> B["API Gateway"]
    B --> C["Service A"]
    C --> D["Proxy A"]
    D --> E["Proxy B"]
    E --> F["Service B"]
    G["Control plane"] --> D
    G --> E
    D --> H["Telemetry và chính sách"]
```

API Gateway nhận luồng đi vào từ client và chuyển request tới backend. Khi Service A gọi Service B, request nội bộ đi qua proxy của hai service trong mô hình sidecar phổ biến. Các proxy thuộc data plane và thực thi định tuyến, bảo mật, cân bằng tải hoặc thu thập telemetry. Control plane phân phối cấu hình để proxy biết cách xử lý. Metrics, logs và distributed tracing bổ sung góc nhìn về hiệu năng và lỗi trên đường đi.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Service Mesh** (lưới dịch vụ) | Lớp hạ tầng chuyên xử lý giao tiếp giữa các service; tách một phần logic mạng khỏi mã nghiệp vụ. | Proxy quản lý retry khi service gọi service khác. |
| **sidecar pattern** (mô hình sidecar) | Mỗi service đi kèm một proxy; traffic vào và ra service được chuyển qua proxy đó. | A → proxy A → proxy B → B. |
| **sidecar proxy** (proxy đi kèm) | Proxy chạy bên cạnh service, trung gian cho request và thực thi chính sách mạng. | Proxy ghi nhận độ trễ của request. |
| **data plane** (mặt phẳng dữ liệu) | Tập hợp proxy trực tiếp xử lý và chuyển tiếp luồng dữ liệu giữa các service. | Proxy chọn instance đích và áp chính sách kết nối. |
| **control plane** (mặt phẳng điều khiển) | Thành phần quản lý cấu hình, chính sách và thông tin cần thiết, rồi phân phối chúng tới proxy. | Quản trị viên cập nhật luật định tuyến. |
| **service discovery** (khám phá dịch vụ) | Cơ chế giúp service tìm endpoint của service khác và cập nhật khi endpoint thay đổi. | Proxy nhận danh sách instance đang hoạt động. |
| **load balancing** (cân bằng tải) | Phân phối request tới nhiều instance của cùng service theo chính sách. | Round-robin lần lượt chọn các instance. |
| **traffic management** (quản lý lưu lượng) | Kiểm soát cách request được định tuyến, chia hoặc sao chép giữa các đích. | Chia lưu lượng giữa phiên bản cũ và mới. |
| **traffic splitting** (chia lưu lượng) | Phân chia request giữa nhiều phiên bản hoặc đích theo quy tắc. | Một phần traffic được chuyển tới phiên bản mới. |
| **request mirroring** (sao chép request) | Gửi bản sao request tới một đích phụ để thử nghiệm hoặc quan sát, trong khi luồng chính vẫn tới đích dự kiến. | Bản sao tới hệ thống kiểm thử. |
| **canary deployment** (triển khai canary) | Đưa phiên bản mới tới một phần nhỏ traffic trước khi mở rộng rollout. | Theo dõi lỗi ở nhóm request thử nghiệm. |
| **mTLS** (TLS hai chiều) | Hai phía xác thực lẫn nhau và mã hóa kết nối TLS. | Service A và B xác minh danh tính của nhau. |
| **observability** (khả năng quan sát) | Khả năng suy luận tình trạng bên trong hệ thống từ dữ liệu đầu ra như metrics, logs và traces. | Trace cho thấy request chậm ở service nào. |
| **telemetry** (dữ liệu đo lường vận hành) | Dữ liệu được thu thập về hoạt động của hệ thống, thường gồm metrics, logs và tracing. | Proxy gửi số liệu request và lỗi. |
| **resiliency** (khả năng phục hồi) | Khả năng duy trì hoặc khôi phục hoạt động khi một phần hệ thống gặp sự cố. | Circuit breaking ngăn gọi liên tục tới đích lỗi. |
| **retry** (thử lại) | Gửi lại request sau lỗi được xem là có thể phục hồi, theo chính sách giới hạn. | Thử lại một lời gọi thất bại tạm thời. |
| **fallback** (phương án dự phòng) | Dùng kết quả hoặc đường xử lý thay thế khi dịch vụ chính không đáp ứng. | Trả nội dung dự phòng khi gợi ý sản phẩm lỗi. |
| **circuit breaking** (ngắt mạch) | Tạm ngừng lời gọi tới đích đang lỗi để tránh khuếch đại sự cố. | Ngắt lời gọi tới payment khi lỗi liên tiếp. |
| **API Gateway** (cổng API) | Thành phần ở ranh giới client bên ngoài và backend, thường nhận, định tuyến hoặc quản lý API. | Gateway nhận request từ ứng dụng web. |
| **Istio** | Nền tảng Service Mesh mã nguồn mở, thường dùng với Kubernetes và Envoy. | Istio có control plane và data plane. |
| **Envoy** | Proxy hiệu năng cao thường dùng làm sidecar để trung gian traffic. | Envoy chuyển tiếp request giữa hai service. |
| **AWS App Mesh** | Dịch vụ Service Mesh được AWS quản lý, dùng Envoy và tích hợp với các môi trường AWS như ECS, EKS, Fargate, EC2 và Kubernetes trên AWS. | Mesh được quản lý trong môi trường AWS. |

## 6. Ví dụ minh họa

**Câu về data plane và control plane:** Hãy hỏi thành phần nào trực tiếp xử lý request. Proxy nhận request, chọn đích, áp chính sách và chuyển tiếp; đó là việc của data plane. Control plane cung cấp cấu hình và chính sách cho proxy. Vì vậy, nếu đề hỏi nơi định nghĩa luật routing, đó là control plane; nếu hỏi nơi request được chuyển tiếp, đó là data plane.

**Câu về API Gateway và mesh:** Xác định request đang ở ranh giới nào. Client bên ngoài gọi vào backend thì API Gateway là thành phần ở ranh giới đó. Sau khi Service A gọi Service B, đây là giao tiếp nội bộ mà mesh thường quản lý. Hai thành phần có thể cùng tồn tại; nhầm lẫn thường xuất phát từ việc cả hai đều có thể tham gia định tuyến.

**Câu tình huống về triển khai phiên bản mới:** Nếu cần thử phiên bản mới với một phần traffic, chọn traffic splitting hoặc canary deployment. Request mirroring hữu ích để gửi bản sao tới đích phụ, nhưng bản sao không đồng nghĩa với việc chuyển một phần luồng chính sang phiên bản mới. Chọn đúng tính năng theo mục tiêu giúp tránh ảnh hưởng người dùng ngoài dự kiến.

## 7. Những lỗi thường gặp

- **Data plane và control plane:** Data plane thực thi việc xử lý traffic; control plane quản lý cấu hình. Control plane không phải nơi proxy trực tiếp chuyển từng request.
- **Service Mesh và API Gateway:** Gateway chủ yếu xử lý luồng từ bên ngoài vào backend; mesh chủ yếu xử lý giao tiếp nội bộ giữa các service. Chúng có thể phối hợp.
- **Traffic splitting và request mirroring:** Splitting chia luồng chính giữa các đích; mirroring gửi thêm bản sao tới đích phụ.
- **Retry và circuit breaking:** Retry thử lại một request theo chính sách; circuit breaking tạm chặn lời gọi tới đích đang có vấn đề. Retry vô hạn có thể làm sự cố nặng hơn.
- **Observability và resiliency:** Observability giúp hiểu tình trạng hệ thống; resiliency là khả năng tiếp tục hoặc phục hồi hoạt động khi lỗi xảy ra. Telemetry có thể giúp phát hiện vấn đề nhưng không tự sửa nó.
- **Lợi ích và chi phí:** Mesh có thể giảm logic mạng lặp lại trong service và tập trung policy, nhưng thêm proxy, cấu hình, tài nguyên và yêu cầu kỹ năng vận hành. Với hệ thống nhỏ, lợi ích có thể chưa bù được độ phức tạp.

## 8. Câu hỏi ôn tập

### Câu 1

Trong kiến trúc microservices, vai trò chính của Service Mesh là gì?

A. Quản lý giao tiếp giữa các service bằng một lớp hạ tầng riêng.  
B. Thay thế toàn bộ cơ sở dữ liệu của từng service bằng một kho chung.  
C. Chuyển mọi logic nghiệp vụ sang proxy để service không còn xử lý nghiệp vụ.  
D. Cung cấp giao diện web cho người dùng cuối và lưu phiên đăng nhập.  

**Đáp án:** A. **Giải thích:** Mesh xử lý các mối quan tâm giao tiếp như định tuyến, bảo mật và telemetry. Nó không thay cơ sở dữ liệu hay chuyển nghiệp vụ ra khỏi service.

### Câu 2

Trong mô hình sidecar phổ biến, đường đi nào mô tả đúng lời gọi từ Service A tới Service B?

A. Service A → control plane → Service B → API Gateway.  
B. Service A → proxy A → proxy B → Service B.  
C. Proxy B → Service A → proxy A → Service B.  
D. Service A → Service B, còn proxy chỉ đọc log sau khi request kết thúc.  

**Đáp án:** B. **Giải thích:** Proxy bên gửi và bên nhận trung gian cho traffic. Control plane cấu hình proxy chứ không nằm trên đường xử lý từng request theo mô hình này.

### Câu 3

Đúng hay sai: Data plane trực tiếp xử lý traffic, còn control plane phân phối cấu hình và chính sách tới các proxy.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Proxy thuộc data plane thực thi xử lý traffic; control plane quản lý và phân phối cấu hình.

### Câu 4

Chức năng nào giúp một service tìm endpoint của service khác khi instance được thêm hoặc gỡ bỏ?

A. Request mirroring.  
B. Circuit breaking.  
C. Service discovery.  
D. Fallback.  

**Đáp án:** C. **Giải thích:** Service discovery cập nhật thông tin endpoint. Mirroring sao chép request, circuit breaking ngắt lời gọi và fallback dùng phương án dự phòng.

### Câu 5

Một service có nhiều instance và cần phân phối request giữa chúng theo chính sách. Chức năng phù hợp nhất là gì?

A. Distributed tracing để dựng đường đi request.  
B. mTLS để xác thực hai phía.  
C. Request mirroring để gửi bản sao sang đích phụ.  
D. Load balancing để phân phối request tới các instance.  

**Đáp án:** D. **Giải thích:** Load balancing chia request giữa các instance. Các lựa chọn còn lại phục vụ quan sát, bảo mật hoặc sao chép request.

### Câu 6

(Chọn nhiều) Những khả năng nào có thể thuộc Service Mesh?

A. Định tuyến traffic giữa các phiên bản service.  
B. Thu thập metrics, logs hoặc distributed tracing.  
C. Mã hóa và xác thực kết nối giữa service bằng mTLS.  
D. Tự quyết định quy tắc nghiệp vụ như mức giảm giá cho từng khách hàng.  

**Đáp án:** A, B, C. **Giải thích:** Mesh có thể quản lý routing, telemetry và bảo mật giao tiếp. Quy tắc giảm giá là nghiệp vụ ứng dụng.

### Câu 7

Giả sử một đội muốn client bên ngoài gọi vào backend qua một điểm vào quản lý API, đồng thời các service bên trong cần chính sách giao tiếp riêng. Cách bố trí phù hợp là gì?

A. Dùng control plane thay client và bỏ mọi proxy nội bộ.  
B. Dùng API Gateway ở ranh giới bên ngoài và Service Mesh cho giao tiếp nội bộ.  
C. Dùng Service Mesh làm giao diện client, còn Gateway chỉ ghi metrics.  
D. Đặt một sidecar duy nhất trước client để thay thế cả gateway lẫn các service.  

**Đáp án:** B. **Giải thích:** Gateway phục vụ ranh giới bên ngoài; mesh quản lý giao tiếp giữa service bên trong. Hai công cụ có trách nhiệm khác nhau và có thể cùng hoạt động.

### Câu 8

Đúng hay sai: Request mirroring chia traffic chính giữa hai phiên bản, vì vậy nó tương đương hoàn toàn với traffic splitting.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Traffic splitting phân chia luồng chính giữa các đích. Request mirroring gửi bản sao tới đích phụ trong khi luồng chính tiếp tục theo tuyến của nó.

### Câu 9

Giả sử nhóm phát triển muốn đưa bản mới tới một phần nhỏ traffic trước và theo dõi kết quả rồi mới mở rộng. Tính năng nào phù hợp nhất?

A. Canary deployment kết hợp traffic splitting.  
B. Service discovery kết hợp endpoint tĩnh.  
C. Circuit breaking kết hợp retry vô hạn.  
D. Request mirroring để thay thế toàn bộ luồng chính.  

**Đáp án:** A. **Giải thích:** Canary cho phép rollout dần với một phần traffic. Mirroring gửi bản sao chứ không chuyển phần luồng chính sang bản mới; retry hay discovery không giải quyết mục tiêu rollout.

### Câu 10

Đúng hay sai: Việc thêm sidecar proxy có thể làm tăng mức sử dụng CPU, RAM và công sức giám sát.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Proxy là thành phần vận hành bổ sung, nên có overhead tài nguyên và cần được theo dõi. Mức tăng cụ thể phụ thuộc triển khai và tải.

### Câu 11

Nêu hai lợi ích và hai thách thức khi triển khai Service Mesh.

**Đáp án:** Lợi ích gồm tách logic mạng khỏi ứng dụng, tập trung quản lý policy, tăng bảo mật hoặc quan sát tốt hơn. Thách thức gồm tăng độ phức tạp, overhead tài nguyên, khó tích hợp môi trường hỗn hợp và cần kỹ năng chuyên sâu.

### Câu 12

Giả sử request liên tục thất bại khi gọi một service đích. Cơ chế nào tạm ngừng lời gọi để tránh làm sự cố lan rộng, và cơ chế nào có thể thử lại một request thất bại tạm thời?

**Đáp án:** Circuit breaking tạm ngừng lời gọi tới đích có vấn đề; retry gửi lại request theo chính sách giới hạn.

### Câu 13

Nêu ba loại dữ liệu quan sát có thể giúp xác định request chậm hoặc lỗi ở đâu trên đường qua nhiều service.

**Đáp án:** Metrics, logs và distributed tracing. Tracing thể hiện đường đi qua các service, còn metrics và logs bổ sung tín hiệu về độ trễ, lỗi và sự kiện.

### Câu 14

Kể tên một công nghệ Service Mesh và proxy thường liên quan tới công nghệ đó; nêu thêm một môi trường hoặc nền tảng liên quan.

**Đáp án:** Istio thường dùng Envoy và phổ biến trong môi trường Kubernetes. AWS App Mesh cũng dùng Envoy và tích hợp với các môi trường như ECS, EKS, Fargate, EC2 và Kubernetes trên AWS.

## 9. Tóm tắt kiến thức

- Service Mesh là lớp hạ tầng quản lý giao tiếp nội bộ; service vẫn tập trung vào nghiệp vụ.
- Trong mô hình sidecar, request giữa hai service đi qua proxy phía gửi và phía nhận.
- Data plane thực thi việc xử lý traffic; control plane phân phối cấu hình và chính sách.
- Mesh có thể hỗ trợ service discovery, load balancing, traffic management, bảo mật, observability và resiliency.
- API Gateway chủ yếu xử lý traffic ở ranh giới bên ngoài; mesh chủ yếu quản lý giao tiếp bên trong.
- Mesh giúp tập trung policy và tăng khả năng quan sát, nhưng làm tăng độ phức tạp, chi phí tài nguyên và nhu cầu kỹ năng vận hành.

## 10. Bài học tiếp theo

Tiếp theo là [Mười hai yếu tố của ứng dụng Twelve-Factor](../06-cloud-native-va-trien-khai/01-muoi-hai-yeu-to-cua-ung-dung-twelve-factor.md), giới thiệu các nguyên tắc tổ chức ứng dụng phù hợp với môi trường cloud.
