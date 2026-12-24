---
id: "kientruc-backend--19"
title: "Khả năng chịu lỗi và quan sát dịch vụ"
description: "Thiết kế cơ chế chịu lỗi và dùng tín hiệu vận hành để phát hiện, chẩn đoán vấn đề của dịch vụ back-end."
order: 3
duration: 28
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "resilience", "observability"]
objectives:
  - "Giải thích timeout, retry, circuit breaker, bulkhead và graceful degradation."
  - "So sánh health check, log, metrics và distributed tracing."
  - "Vận dụng SLI, SLO và cảnh báo cơ bản cho dịch vụ Spring Boot."
  - "Phân tích tình huống lỗi để chọn cơ chế chịu lỗi phù hợp."
prerequisites:
  - "Ranh giới giữa Service Mesh và API Gateway"
assessment: true
---

# Khả năng chịu lỗi và quan sát dịch vụ
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ cách giữ dịch vụ hữu ích khi phụ thuộc gặp trục trặc và cách nhận biết điều gì đang xảy ra. Cơ chế chịu lỗi cần đi cùng tín hiệu quan sát để tránh che giấu lỗi hoặc khuếch đại sự cố.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một ứng dụng back-end thường gọi cơ sở dữ liệu và nhiều dịch vụ khác; chỉ một phụ thuộc chậm cũng có thể làm request bị treo hoặc kéo theo lỗi dây chuyền. Khả năng chịu lỗi là cách giới hạn tác động đó và duy trì phần chức năng còn dùng được. Quan sát dịch vụ giúp đội vận hành phát hiện, định vị và đánh giá vấn đề bằng dữ liệu. Bài này nối tiếp ranh giới giao tiếp nội bộ đã học, tập trung vào quyết định khi mạng hoặc service không đáng tin cậy.

## 2. Mục tiêu học tập
- [ ] Giải thích timeout, retry, circuit breaker, bulkhead và graceful degradation.
- [ ] So sánh health check, log, metrics và distributed tracing.
- [ ] Vận dụng SLI, SLO và cảnh báo cơ bản cho dịch vụ Spring Boot.
- [ ] Phân tích tình huống lỗi để chọn cơ chế chịu lỗi phù hợp.

## 3. Kiến thức cần chuẩn bị
Đọc [Ranh giới giữa Service Mesh và API Gateway](./02-ranh-gioi-giua-service-mesh-va-api-gateway.md). Cần nhớ service có thể phụ thuộc lẫn nhau qua mạng và proxy của Service Mesh có thể áp chính sách giao tiếp. Dù mesh hỗ trợ retry, routing, telemetry, ứng dụng vẫn cần thiết kế timeout và hành vi nghiệp vụ phù hợp; cấu hình ở proxy không tự hiểu thao tác nào an toàn để thử lại.

## 4. Thử đoán trước
1. Vì sao retry vô hạn có thể làm một dịch vụ đang quá tải tệ hơn?
2. Health check báo sống có đủ chứng minh người dùng sử dụng được dịch vụ không?
3. Nếu chức năng gợi ý sản phẩm hỏng, cửa hàng có nhất thiết phải ngừng đặt hàng không?

## 5. Kiến thức cốt lõi

### 5.1. Giới hạn thời gian bằng timeout
**Timeout** (giới hạn thời gian chờ) đặt thời điểm một thao tác phải kết thúc nếu chưa có kết quả. Không đặt timeout có thể giữ luồng, kết nối và bộ nhớ trong lúc phụ thuộc đã treo. Timeout quá ngắn lại tạo lỗi giả khi hệ thống bình thường có độ trễ cao. Nên phân bổ ngân sách thời gian từ request đầu cuối xuống các lần gọi phụ thuộc, để tổng thời gian chờ không vượt cam kết với client.

### 5.2. Retry có giới hạn
**Retry** (thử lại) gửi lại thao tác thất bại khi lỗi có khả năng tạm thời, chẳng hạn kết nối bị ngắt. Cần giới hạn số lần, đặt khoảng nghỉ và thường tăng dần khoảng nghỉ (**exponential backoff**) kèm độ ngẫu nhiên (**jitter**) để các client không đồng loạt gọi lại. Chỉ retry lỗi phù hợp và thao tác có tính idempotent, tức gọi lặp không làm thay đổi kết quả nghiệp vụ ngoài dự kiến. Với lệnh tạo thanh toán, cần khóa idempotency hoặc cơ chế tương đương; nếu không, phản hồi bị mất có thể dẫn tới thu tiền hai lần.

### 5.3. Circuit breaker và bulkhead
**Circuit breaker** (cầu dao ngắt mạch) theo dõi kết quả gọi phụ thuộc. Khi lỗi vượt ngưỡng cấu hình, nó mở mạch và từ chối hoặc chuyển hướng lời gọi trong một khoảng thời gian; sau đó thử một số lời gọi ở trạng thái nửa mở trước khi đóng lại. Nhờ vậy hệ thống tránh tiếp tục dồn tải vào phụ thuộc đang hỏng. **Bulkhead** (vách ngăn tài nguyên) giới hạn luồng, kết nối hoặc hàng đợi dành cho từng phụ thuộc hay nhóm công việc. Nếu một nhóm bị nghẽn, nhóm khác vẫn còn tài nguyên.

### 5.4. Graceful degradation
**Graceful degradation** (suy giảm chức năng có kiểm soát) giữ phần cốt lõi hoạt động khi một tính năng phụ không sẵn sàng. Có thể trả dữ liệu dự phòng, bỏ qua gợi ý cá nhân hóa hoặc hiển thị trạng thái chưa có. Không được đưa dữ liệu lỗi thời như thể chắc chắn đúng, đặc biệt với tồn kho hoặc thanh toán. Phản hồi cần thể hiện rõ giới hạn để client không hiểu nhầm.

### 5.5. Bốn tín hiệu quan sát
**Observability** (khả năng quan sát) là khả năng suy luận trạng thái bên trong hệ thống từ đầu ra của nó. **Health check** (kiểm tra sức khỏe) báo tiến trình có sống và có thể nhận traffic hay không; **log có cấu trúc** ghi sự kiện theo trường dữ liệu như mức độ, thời điểm, mã request và lỗi; **metrics** (chỉ số) là phép đo tổng hợp theo thời gian như số request, tỷ lệ lỗi, độ trễ và mức sử dụng tài nguyên; **distributed tracing** (truy vết phân tán) nối các span của một request đi qua nhiều dịch vụ.

| Tín hiệu | Trả lời câu hỏi | Ví dụ |
|---|---|---|
| Health check | Có nên gửi traffic vào instance? | Readiness của ứng dụng |
| Log | Sự kiện cụ thể nào đã xảy ra? | Thanh toán bị từ chối với mã tương quan |
| Metrics | Mức độ và xu hướng ra sao? | Tỷ lệ lỗi tăng theo phút |
| Distributed tracing | Request chậm ở chặng nào? | Span gọi kho hàng chiếm phần lớn thời gian |

### 5.6. SLI, SLO và cảnh báo
**SLI** (chỉ số mức dịch vụ) là phép đo đại diện trải nghiệm, ví dụ tỷ lệ request hợp lệ thành công hoặc độ trễ phân vị. **SLO** (mục tiêu mức dịch vụ) là mục tiêu nội bộ cho SLI trong một cửa sổ thời gian đã chọn. Cảnh báo nên gắn với triệu chứng ảnh hưởng người dùng hoặc mức tiêu hao ngân sách lỗi, có ngưỡng và hành động rõ. Cảnh báo mọi lỗi đơn lẻ gây nhiễu; chỉ theo dõi trung bình độ trễ có thể che khuất request rất chậm.

### 5.7. Luồng request và cơ chế bảo vệ
```mermaid
flowchart LR
A["Request"] --> B["Timeout"]
B --> C["Circuit breaker"]
C --> D["Bulkhead"]
D --> E["Phụ thuộc"]
E --> F["Log metrics trace"]
```
Các cơ chế thường phối hợp: timeout giới hạn mỗi lần chờ, retry thử lại có điều kiện, circuit breaker ngừng gọi khi phụ thuộc liên tục lỗi, bulkhead khoanh vùng tài nguyên. Thứ tự thực tế tùy thư viện và kiến trúc; điều quan trọng là tổng ngân sách retry vẫn nằm trong thời hạn request.

## 6. Giải thích chi tiết
Cơ chế chịu lỗi không làm phụ thuộc khỏe hơn. Chúng quản lý cách hệ thống phản ứng và giới hạn phạm vi ảnh hưởng. Retry có thể giúp vượt qua lỗi thoáng qua, nhưng khi phụ thuộc quá tải, mỗi request tạo thêm request mới và làm hàng đợi dài hơn. Vì vậy đặt giới hạn, backoff, jitter và ngân sách thời gian đầu cuối. Với thao tác không idempotent, chỉ retry khi có bảo vệ chống thực hiện trùng.

Circuit breaker và bulkhead giải quyết hai vấn đề khác nhau. Breaker giảm lời gọi tới đích đang thất bại; bulkhead ngăn một đích chiếm hết tài nguyên của caller. Chúng không thay thế timeout: một lời gọi chưa hết thời gian vẫn có thể giữ tài nguyên. Graceful degradation là quyết định sản phẩm, không chỉ là bắt exception; cần xác định tính năng nào phụ, dữ liệu nào được phép dự phòng và cách thông báo.

> [!TIP] Chọn tín hiệu
> Metrics giúp nhận ra xu hướng và mức độ; log cung cấp chi tiết sự kiện; trace chỉ ra đường đi và thời gian từng chặng. Dùng mã tương quan để nối chúng, nhưng tránh đưa dữ liệu nhạy cảm hoặc nhãn có vô số giá trị vào metrics.

Trong Spring Boot, có thể dùng Spring Boot Actuator để cung cấp endpoint health và metrics, cấu hình readiness/liveness tùy môi trường, đồng thời tích hợp thư viện logging và tracing phù hợp. Health liveness thường trả lời tiến trình còn hoạt động không; readiness trả lời instance có nên nhận request không. Không nên để một phụ thuộc tùy chọn làm liveness thất bại, vì nền tảng có thể liên tục khởi động lại instance dù tiến trình vẫn tốt. Endpoint health cũng cần được bảo vệ và chỉ công bố thông tin cần thiết.

> [!WARNING] Retry nguy hiểm
> Không đặt retry ở nhiều tầng mà không tính tổng số lần gọi. Nếu mỗi tầng đều thử lại, một request có thể nhân thành rất nhiều lời gọi tới phụ thuộc và làm sự cố nặng thêm.

SLI phải có định nghĩa đo được, chẳng hạn “request đặt hàng thành công trên tổng request hợp lệ”, với quy tắc loại trừ rõ ràng. SLO cần gắn với cửa sổ thời gian và mục tiêu vận hành do đội thống nhất; bài này không áp đặt con số vì mục tiêu phụ thuộc sản phẩm. Cảnh báo cơ bản có thể theo dõi lỗi tăng, độ trễ vượt ngưỡng SLO, instance không sẵn sàng hoặc tài nguyên gần cạn. Mỗi cảnh báo nên chỉ rõ người xử lý và bước kiểm tra đầu tiên.

## 7. Ví dụ minh họa
Giả sử dịch vụ đặt hàng Spring Boot gọi dịch vụ kho hàng và dịch vụ gợi ý. Kho hàng là phụ thuộc bắt buộc để xác nhận tồn kho; gợi ý chỉ cải thiện trải nghiệm.

1. Đặt timeout cho từng lời gọi và đảm bảo tổng thời gian xử lý còn nằm trong ngân sách request. Lý do: caller không thể giữ tài nguyên vô hạn.
2. Với truy vấn kho hàng, retry giới hạn khi gặp lỗi kết nối tạm thời; dùng backoff và jitter. Không retry lỗi nghiệp vụ như “hết hàng”. Lý do: lỗi nghiệp vụ không tự biến mất khi gọi lại.
3. Nếu kho hàng liên tục lỗi, circuit breaker mở và bulkhead giới hạn tài nguyên dành cho lời gọi này. Lý do: bảo vệ dịch vụ đặt hàng và phần còn lại của hệ thống.
4. Nếu gợi ý lỗi, trả trang kết quả không có gợi ý, nhưng đơn hàng vẫn tiếp tục. Lý do: chức năng cốt lõi còn hoạt động.
5. Ghi log có cấu trúc với mã tương quan, đo tỷ lệ lỗi và độ trễ, tạo trace qua các chặng. Lý do: có thể biết lỗi xảy ra ở kho hàng hay trong xử lý nội bộ.
6. Chọn SLI cho tỷ lệ đặt hàng thành công và độ trễ; đặt SLO theo yêu cầu sản phẩm, rồi tạo cảnh báo khi xu hướng cho thấy mục tiêu có nguy cơ bị vi phạm.

## 8. Thực hành
Đề bài: Một dịch vụ hồ sơ gọi dịch vụ ảnh đại diện. Ảnh đại diện là tính năng phụ; dịch vụ ảnh đôi khi trả lỗi và đôi khi chậm. Hãy phác thảo chính sách bảo vệ và tín hiệu vận hành, không cần viết mã.

- [ ] Chỉ ra timeout và giới hạn retry phù hợp với thao tác đọc.
- [ ] Nêu điều kiện mở circuit breaker và vai trò bulkhead.
- [ ] Mô tả phản hồi suy giảm có kiểm soát khi ảnh không sẵn sàng.
- [ ] Chọn một SLI, mô tả một SLO và một cảnh báo có hành động cụ thể.
- [ ] Nêu log, metric và trace nào giúp chẩn đoán sự cố.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đặt timeout trong ngân sách request và chỉ retry lỗi tạm thời với số lần giới hạn, có backoff và jitter. Circuit breaker tạm ngừng gọi khi lỗi liên tục; bulkhead giới hạn tài nguyên cho tích hợp ảnh. Khi ảnh lỗi, vẫn trả hồ sơ với ảnh mặc định hoặc không có ảnh và thể hiện trạng thái phù hợp. SLI có thể là tỷ lệ request hồ sơ thành công; SLO là mục tiêu do sản phẩm và vận hành thống nhất trong cửa sổ đã chọn. Cảnh báo khi tỷ lệ lỗi hoặc độ trễ vượt ngưỡng. Log ghi mã tương quan và lỗi tích hợp, metrics đo lỗi/độ trễ, trace cho thấy chặng gọi ảnh.

</details>

## 9. Những lỗi thường gặp
- **Nhầm timeout với retry** — timeout giới hạn thời gian một lần chờ; retry quyết định có gọi lại hay không.
- **Nhầm circuit breaker với bulkhead** — breaker ngăn gọi đích đang lỗi; bulkhead giới hạn tài nguyên để khoanh vùng nghẽn.
- **Nhầm liveness với readiness** — liveness nói tiến trình còn sống; readiness nói instance có thể nhận traffic.
- **Nhầm metrics với log** — metrics phù hợp theo dõi xu hướng tổng hợp; log lưu sự kiện chi tiết để điều tra.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao mỗi lời gọi mạng cần timeout.
2. Mô tả khi nào retry có thể làm sự cố tệ hơn.
3. Phân biệt vai trò circuit breaker và bulkhead bằng ví dụ.
4. Nêu cách dùng SLI, SLO và tín hiệu quan sát để phát hiện lỗi ảnh hưởng người dùng.

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của timeout trong lời gọi giữa hai dịch vụ là gì?

A. Giới hạn thời gian giữ tài nguyên khi phụ thuộc chưa phản hồi  
B. Bảo đảm request chắc chắn thành công sau một lần gọi  
C. Tự khôi phục dữ liệu bị mất trong cơ sở dữ liệu  
D. Thay thế kiểm soát truy cập giữa các service  

**Đáp án:** A. **Giải thích:** Timeout giới hạn thời gian chờ; nó không bảo đảm thành công, khôi phục dữ liệu hay thay thế bảo mật.

### Câu 2

Khi nào retry thường phù hợp nhất?

A. Khi dịch vụ trả lỗi nghiệp vụ “hết hàng”  
B. Khi thao tác có thể lặp an toàn và lỗi có khả năng tạm thời  
C. Khi mọi request đều vượt thời hạn đã cam kết  
D. Khi muốn bỏ qua xác thực của dịch vụ đích  

**Đáp án:** B. **Giải thích:** Retry có giới hạn có thể xử lý lỗi tạm thời nếu thao tác an toàn khi lặp; lỗi nghiệp vụ không được giải quyết bằng gọi lại.

### Câu 3

Circuit breaker đang mở thường làm gì?

A. Tăng số lần gọi đến phụ thuộc để kiểm tra liên tục  
B. Giữ mọi request trong hàng đợi cho đến khi phụ thuộc hồi phục  
C. Tạm ngừng hoặc chuyển hướng lời gọi tới phụ thuộc đang lỗi  
D. Khởi động lại toàn bộ dịch vụ gọi  

**Đáp án:** C. **Giải thích:** Breaker mở để ngăn tiếp tục gọi vào đích lỗi; nó không tăng tải hay tự khởi động lại caller.

### Câu 4

Bulkhead trong dịch vụ có nhiều tích hợp giúp ích điều gì?

A. Mã hóa mọi dữ liệu lưu trữ trên đĩa  
B. Đảm bảo mọi phụ thuộc luôn sẵn sàng  
C. Tự phát hiện nguyên nhân nghiệp vụ của lỗi  
D. Giới hạn tài nguyên để một tích hợp nghẽn không chiếm hết tài nguyên  

**Đáp án:** D. **Giải thích:** Bulkhead cô lập tài nguyên giữa nhóm công việc; nó không bảo đảm phụ thuộc khỏe hoặc tự giải thích lỗi.

### Câu 5

Nhận định sau đúng hay sai: readiness cho biết instance có nên nhận traffic, còn liveness cho biết tiến trình còn hoạt động.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Readiness quyết định instance có phù hợp nhận request; liveness kiểm tra tiến trình còn sống.

### Câu 6

Nhóm vận hành muốn truy ra chặng nào trong một request qua nhiều service bị chậm. Nên ưu tiên tín hiệu nào?

A. Chỉ log khởi động của từng ứng dụng  
B. Distributed tracing với các span của request  
C. Chỉ số dung lượng đĩa tổng hợp  
D. Tên phiên bản của các service  

**Đáp án:** B. **Giải thích:** Trace nối các chặng và thời gian từng span, giúp định vị phần chậm trong luồng phân tán.

### Câu 7

Một nhóm đặt SLO cho tỷ lệ request hợp lệ thành công. SLI trong ví dụ này là gì?

A. Danh sách các service đang triển khai  
B. Quy trình trực ca khi nhận cảnh báo  
C. Phép đo tỷ lệ request hợp lệ thành công  
D. Cấu hình số lần retry của client  

**Đáp án:** C. **Giải thích:** SLI là phép đo; SLO là mục tiêu đặt cho phép đo đó trong cửa sổ thời gian xác định.

### Câu 8

Vì sao không nên retry vô hạn khi phụ thuộc đang quá tải? (chọn nhiều)

A. Retry tạo thêm tải và có thể kéo dài hàng đợi  
B. Retry làm mọi thao tác trở thành idempotent  
C. Lời gọi lặp có thể giữ thêm tài nguyên ở caller  
D. Retry tự động loại bỏ lỗi nghiệp vụ  

**Đáp án:** A, C. **Giải thích:** Retry vô hạn khuếch đại tải và có thể giữ tài nguyên lâu hơn; nó không làm thao tác idempotent hay xóa lỗi nghiệp vụ.

### Câu 9

Giải thích ngắn vì sao một dịch vụ nên kết hợp timeout với retry có giới hạn khi gọi phụ thuộc.

**Đáp án:** Timeout ngăn một lần gọi giữ tài nguyên quá lâu, còn retry có giới hạn giúp vượt qua một số lỗi tạm thời mà không tạo tải gọi lại vô hạn. Retry chỉ phù hợp khi lỗi có khả năng tạm thời và thao tác an toàn khi lặp.
## 12. Tóm tắt kiến thức
- Timeout giới hạn thời gian chờ; retry phải giới hạn, có điều kiện và an toàn khi lặp.
- Circuit breaker giảm lời gọi tới phụ thuộc lỗi; bulkhead khoanh vùng tài nguyên.
- Graceful degradation giữ chức năng cốt lõi bằng cách suy giảm tính năng phụ có chủ đích.
- Health check, log, metrics và trace trả lời các câu hỏi vận hành khác nhau.
- SLI là phép đo, SLO là mục tiêu; cảnh báo cần gắn với triệu chứng và hành động.

## 13. Tài liệu tham khảo
- Kiến trúc hệ thống back-end
- Spring Boot Actuator
- Site Reliability Engineering
- OpenTelemetry

## 14. Bài học tiếp theo
Đọc [Ôn tập: Giao tiếp nội bộ và vận hành dịch vụ](./04-on-tap-giao-tiep-noi-bo-va-van-hanh-dich-vu.md) để củng cố cách kết hợp giao tiếp nội bộ, chịu lỗi và vận hành.
