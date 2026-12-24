---
id: "kientruc-backend--27"
title: "Thiết kế kiến trúc qua yêu cầu và ADR"
description: "Chuyển yêu cầu phi chức năng thành tiêu chí kiến trúc, mô tả hệ thống bằng sơ đồ và ghi lại quyết định qua ADR có thể kiểm chứng."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "adr", "yeu-cau-phi-chuc-nang"]
objectives:
  - "Giải thích cách chuyển yêu cầu tải, độ trễ, độ sẵn sàng, bảo mật và chi phí thành tiêu chí đo được."
  - "Phân biệt sơ đồ ngữ cảnh, sơ đồ container và sơ đồ luồng dữ liệu."
  - "So sánh các phương án kiến trúc theo lợi ích, đánh đổi và ràng buộc."
  - "Lập ADR có bối cảnh, lựa chọn, đánh đổi và cách xác nhận bằng thử nghiệm."
prerequisites:
  - "Dữ liệu và nhất quán trong hệ thống phân tán"
assessment: true
---

# Thiết kế kiến trúc qua yêu cầu và ADR
> [!SUMMARY] Tóm tắt nhanh
> Bài học hướng dẫn biến mong muốn như “nhanh, an toàn, chịu tải” thành tiêu chí có thể kiểm tra, rồi ghi rõ quyết định kiến trúc và cách kiểm chứng.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Thiết kế kiến trúc bắt đầu từ mục tiêu và ràng buộc của hệ thống, không phải từ việc chọn công nghệ đang thịnh hành. Những từ như “nhanh” hay “sẵn sàng cao” chưa đủ để nhóm triển khai biết phải làm gì. Cần diễn đạt chúng thành tiêu chí cụ thể, xem xét các phương án và ghi lại lý do chọn. Bài này nối tiếp việc tìm hiểu dữ liệu và nhất quán trong hệ thống phân tán, đồng thời chuẩn bị cho phần ôn tập cuối module.

## 2. Mục tiêu học tập
- [ ] Giải thích cách chuyển yêu cầu tải, độ trễ, độ sẵn sàng, bảo mật và chi phí thành tiêu chí đo được.
- [ ] Phân biệt sơ đồ ngữ cảnh, sơ đồ container và sơ đồ luồng dữ liệu.
- [ ] So sánh các phương án kiến trúc theo lợi ích, đánh đổi và ràng buộc.
- [ ] Lập ADR có bối cảnh, lựa chọn, đánh đổi và cách xác nhận bằng thử nghiệm.

## 3. Kiến thức cần chuẩn bị
Đọc [Dữ liệu và nhất quán trong hệ thống phân tán](./02-du-lieu-va-nhat-quan-trong-he-thong-phan-tan.md). Hai ý cần nhớ: dữ liệu có thể được sao chép giữa nhiều thành phần, và lựa chọn nhất quán thường ảnh hưởng đến độ trễ, khả năng chịu lỗi cũng như độ phức tạp vận hành.

## 4. Thử đoán trước
1. Vì sao “API phải nhanh” chưa phải tiêu chí đủ rõ để kiểm tra?
2. Sơ đồ nào cho thấy hệ thống bên ngoài tương tác với ứng dụng?
3. Nếu nhóm chọn hàng đợi để giảm tải đột biến, vấn đề mới nào có thể xuất hiện?

## 5. Kiến thức cốt lõi

### 5.1. Từ yêu cầu thành tiêu chí
**Yêu cầu phi chức năng** (non-functional requirement) mô tả phẩm chất hoặc giới hạn của hệ thống, chẳng hạn hiệu năng, độ sẵn sàng, bảo mật và chi phí. Một yêu cầu tốt xác định phạm vi, điều kiện và cách xác nhận. “Chịu tải tốt” cần được làm rõ bằng kiểu tải nào, trên luồng nào và quan sát chỉ số gì.

**Tải** (load) có thể được mô tả bằng số yêu cầu đồng thời, tốc độ yêu cầu đến, kích thước dữ liệu hoặc biến động theo thời điểm. Không nên coi một con số là chân lý phổ quát; mục tiêu cần đến từ nhu cầu sản phẩm và dữ liệu vận hành dự kiến.

**Độ trễ** (latency) là thời gian một yêu cầu cần để hoàn thành. Trung bình có thể che khuất trải nghiệm của nhóm yêu cầu chậm, nên tiêu chí thường nêu phân vị như p95 hoặc p99, kèm luồng nghiệp vụ và điều kiện tải. Ví dụ: “Trong kịch bản tải đã thống nhất, p95 của truy vấn lịch sử đơn hàng không vượt ngưỡng mục tiêu.” Ngưỡng cụ thể phải do nhóm xác định.

**Độ sẵn sàng** (availability) mô tả mức độ người dùng có thể sử dụng chức năng trong một khoảng đánh giá. Cần định nghĩa “sử dụng được”, phạm vi chức năng, cửa sổ đo và cách xử lý bảo trì. Đừng chỉ ghi “luôn hoạt động”; mọi thiết kế đều có giới hạn và phụ thuộc.

**Bảo mật** (security) nên được chuyển thành điều kiện có thể rà soát: ai được phép gọi API, dữ liệu nào cần mã hóa, bí mật được lưu ở đâu, thao tác nào cần ghi vết, và cách kiểm tra quyền truy cập. Phần này liên hệ với các nguyên tắc trong bài Bảo mật trong kiến trúc back-end.

**Chi phí** (cost) gồm chi phí tài nguyên và công sức vận hành, không chỉ hóa đơn hạ tầng. Tiêu chí có thể nêu ngân sách giới hạn, số thành phần cần trực, hoặc mức độ phức tạp mà đội ngũ có thể duy trì. Tránh tối ưu chi phí riêng lẻ nếu làm hỏng yêu cầu quan trọng hơn.

### 5.2. Sơ đồ để cùng hiểu hệ thống
**Sơ đồ ngữ cảnh** (context diagram) cho thấy hệ thống đang xét, người dùng, hệ thống bên ngoài và quan hệ tương tác ở mức tổng quan. Nó giúp thống nhất ranh giới: đâu là phần nhóm sở hữu, đâu là phụ thuộc bên ngoài.

**Container** trong mô hình C4 là một đơn vị có thể chạy hoặc lưu trữ dữ liệu, như ứng dụng API, worker, cơ sở dữ liệu hay hàng đợi. **Sơ đồ container** (container diagram) cho thấy các đơn vị chính, trách nhiệm và kết nối giữa chúng. “Container” ở đây không nhất thiết là Docker.

**Luồng dữ liệu** (data flow) mô tả dữ liệu đi qua các bước nào, thành phần nào đọc/ghi, và nơi dữ liệu nhạy cảm đi qua. Sơ đồ này hữu ích khi xem xét quyền truy cập, mã hóa, lưu trữ và luồng lỗi. Không cần nhồi mọi chi tiết vào một hình; chọn mức vừa đủ để trả lời câu hỏi thiết kế.

```mermaid
flowchart LR
    U["Người mua"] --> W["Ứng dụng web"]
    W --> A["API đơn hàng"]
    A --> D["Cơ sở dữ liệu"]
    A --> P["Cổng thanh toán"]
    A --> Q["Hàng đợi thông báo"]
    Q --> N["Dịch vụ gửi email"]
```
Sơ đồ trên gợi ra ranh giới và tương tác. Nó chưa nói đủ về xác thực, quyền sở hữu dữ liệu, giao thức hay hành vi khi cổng thanh toán lỗi; các chi tiết đó cần được bổ sung khi quyết định phụ thuộc vào chúng.

### 5.3. So sánh trước khi chọn
| Tiêu chí | Phương án đồng bộ | Phương án bất đồng bộ |
|---|---|---|
| Phản hồi cho người gọi | Có kết quả hoặc lỗi ngay trong luồng gọi | Thường xác nhận đã nhận việc trước khi hoàn tất |
| Độ phức tạp | Ít thành phần hơn, dễ theo dõi luồng cơ bản | Cần hàng đợi, worker, retry và xử lý trùng lặp |
| Hợp với | Tác vụ cần kết quả ngay | Tác vụ chấp nhận hoàn tất muộn hoặc tải biến động |
| Đánh đổi | Phụ thuộc chậm có thể kéo dài yêu cầu | Cần theo dõi trạng thái và xử lý lỗi về sau |

**Architecture Decision Record (ADR)** (bản ghi quyết định kiến trúc) là tài liệu ngắn ghi lại một quyết định quan trọng, bối cảnh khiến quyết định cần thiết, lựa chọn đã chọn, các phương án cân nhắc, đánh đổi và cách xác nhận. ADR giúp người đọc sau này hiểu vì sao quyết định được đưa ra, thay vì chỉ nhìn thấy cấu hình cuối cùng.

### 5.4. Kiểm chứng thiết kế
**Kiểm thử tải** (load test) tạo tải có kiểm soát để xem hệ thống phản ứng thế nào theo kịch bản. Thử nghiệm nhỏ (spike/prototype) có thể kiểm tra một giả định hẹp, chẳng hạn thư viện hoặc đường truyền có đáp ứng yêu cầu tích hợp. Kết quả chỉ có ý nghĩa trong điều kiện thử đã ghi rõ: dữ liệu, môi trường, cấu hình, kịch bản và chỉ số.

## 6. Giải thích chi tiết
Một yêu cầu kiến trúc thường có nhiều cách đáp ứng. Chẳng hạn, giảm thời gian phản hồi có thể đến từ truy vấn tốt hơn, cache, mở rộng tài nguyên hoặc tách xử lý sang worker. Mỗi lựa chọn có chi phí và tác dụng phụ. Cache có thể làm dữ liệu cũ; worker làm kết quả đến muộn; mở rộng tài nguyên có thể tăng chi phí. Vì vậy cần xác định trước điều gì quan trọng nhất và đâu là giới hạn chấp nhận được.

Có thể dùng bảng yêu cầu sau khi thảo luận:

| Mối quan tâm | Câu hỏi cần làm rõ | Cách xác nhận |
|---|---|---|
| Tải | Luồng nào, tải bình thường và đỉnh được mô tả ra sao? | Kịch bản tải và thông lượng quan sát |
| Độ trễ | Thời gian của thao tác nào, đo ở phân vị nào? | Đo p95/p99 theo kịch bản |
| Sẵn sàng | Chức năng nào phải dùng được, trong cửa sổ nào? | Theo dõi thành công, lỗi và thời gian gián đoạn |
| Bảo mật | Ai truy cập dữ liệu nào qua ranh giới nào? | Rà soát quyền, cấu hình và kiểm thử bảo mật |
| Chi phí | Giới hạn tài nguyên và công vận hành là gì? | Ước lượng, theo dõi sử dụng và rà soát định kỳ |

> [!TIP] Mẹo
> Viết tiêu chí theo mẫu: “Khi [điều kiện], [luồng hoặc thành phần] cần [mức mục tiêu], được xác nhận bằng [cách đo].” Nếu chưa biết ngưỡng, ghi rõ đây là giả định cần đo thay vì biến nó thành cam kết.

ADR không phải tài liệu thiết kế toàn diện. Mỗi ADR nên tập trung vào một quyết định có tác động đáng kể, như chọn xử lý đồng bộ hay bất đồng bộ, hoặc chọn ranh giới sở hữu dữ liệu. Có thể ghi trạng thái (đề xuất, chấp nhận, thay thế) và liên kết tới quyết định liên quan trong kho tài liệu của nhóm, nhưng không nên biến ADR thành biên bản họp dài.

> [!WARNING] Cảnh báo
> Một sơ đồ đẹp không chứng minh kiến trúc đáp ứng yêu cầu. Hãy ghi điều kiện thử và tiêu chí đạt trước khi chạy; nếu không, nhóm dễ diễn giải kết quả theo ý muốn sau đó.

Khi thử nghiệm nhỏ, cô lập giả định cần kiểm tra. Nếu nghi ngờ một phụ thuộc ngoài gây trễ, thử đúng đường gọi liên quan và đo trong môi trường đại diện. Nếu thử tải toàn hệ thống, nêu rõ dữ liệu và cấu hình để người khác biết kết quả có thể áp dụng đến đâu. Kết quả thử nghiệm cũng có thể khiến nhóm sửa ADR hoặc tạo quyết định mới.

## 7. Ví dụ minh họa
Giả sử một cửa hàng trực tuyến có chức năng tạo đơn và gửi email xác nhận. Trong đợt khuyến mãi, nhóm dự đoán lưu lượng tạo đơn tăng đột biến. Email không cần xuất hiện ngay trong phản hồi tạo đơn, nhưng người mua cần biết đơn đã được ghi nhận.

**Bước 1: Chuyển mong muốn thành tiêu chí.** Nhóm xác định luồng tạo đơn cần phản hồi trong ngưỡng độ trễ mục tiêu do sản phẩm thống nhất; đơn phải được lưu thành công trước khi báo xác nhận; email có thể gửi sau nhưng cần có cách phát hiện và xử lý lỗi. Tải cần được mô tả bằng kịch bản tăng đột biến và dữ liệu đại diện. Nhóm cũng ghi tiêu chí quyền truy cập: chỉ dịch vụ đơn hàng được ghi đơn, worker chỉ đọc các thông tin cần gửi email.

**Bước 2: Vẽ ranh giới.** Sơ đồ ngữ cảnh đặt người mua, hệ thống cửa hàng và nhà cung cấp email ở các phía tương tác. Sơ đồ container thể hiện API đơn hàng, cơ sở dữ liệu, hàng đợi và worker gửi email. Luồng dữ liệu chỉ ra thông tin đơn nào đi vào hàng đợi và thông tin nào được chuyển tới nhà cung cấp.

**Bước 3: So sánh.** Gửi email đồng bộ đơn giản hơn, nhưng sự cố hoặc độ trễ của nhà cung cấp có thể ảnh hưởng phản hồi tạo đơn. Gửi bất đồng bộ tách thời gian xử lý email khỏi phản hồi chính, đổi lại cần retry, giám sát hàng đợi và tránh gửi trùng.

**Bước 4: Ghi ADR.** Bối cảnh nêu email không phải điều kiện để xác nhận đơn. Lựa chọn là phát sự kiện sau khi lưu đơn và dùng worker gửi email. Đánh đổi là thêm thành phần vận hành và khả năng email trễ. Cách xác nhận gồm thử tải đường tạo đơn, thử tình huống nhà cung cấp email lỗi, kiểm tra retry và rà soát quyền truy cập. Nhóm ghi kết quả và điều kiện thử vào ADR để quyết định có đạt tiêu chí hay cần điều chỉnh.

## 8. Thực hành
Giả sử dịch vụ đặt lịch cần tiếp nhận yêu cầu vào giờ cao điểm. Việc gửi thông báo có thể hoàn tất sau khi người dùng nhận xác nhận đặt lịch. Hãy viết một bản phác thảo thiết kế ngắn.

- [ ] Nêu một tiêu chí tải, một tiêu chí độ trễ, một tiêu chí sẵn sàng, một tiêu chí bảo mật và một giới hạn chi phí; nếu chưa có ngưỡng, ghi rõ cần thống nhất.
- [ ] Mô tả sơ đồ ngữ cảnh bằng thành phần và tương tác chính.
- [ ] Mô tả container và luồng dữ liệu của một yêu cầu đặt lịch.
- [ ] So sánh gửi thông báo đồng bộ với bất đồng bộ, nêu ít nhất một đánh đổi.
- [ ] Viết ADR ngắn gồm bối cảnh, quyết định, lựa chọn khác, đánh đổi và cách kiểm chứng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý có thể đặt API đặt lịch làm ranh giới tiếp nhận, cơ sở dữ liệu lưu lịch, hàng đợi giữ việc gửi thông báo và worker gọi nhà cung cấp thông báo. Tiêu chí tải cần mô tả luồng và kịch bản giờ cao điểm; tiêu chí độ trễ đo phản hồi xác nhận; tiêu chí sẵn sàng định nghĩa rõ thao tác đặt lịch thành công. Quyền ghi lịch chỉ cấp cho API đặt lịch, còn worker chỉ đọc dữ liệu cần thiết. Giới hạn chi phí cần được nhóm xác định từ ngân sách và năng lực vận hành.

ADR có thể chọn gửi thông báo bất đồng bộ vì thông báo không cần hoàn tất trước xác nhận lịch. Đánh đổi gồm khả năng trễ, retry và xử lý thông báo trùng. Kiểm chứng bằng thử tải luồng đặt lịch và thử lỗi phụ thuộc thông báo; ghi rõ môi trường, kịch bản và kết quả cần đạt.

</details>

## 9. Những lỗi thường gặp
- **Nhầm yêu cầu với giải pháp** — “dùng Redis” là lựa chọn kỹ thuật; “đọc lịch sử đơn hàng cần đạt ngưỡng độ trễ trong kịch bản đã thống nhất” mới là tiêu chí.
- **Nhầm sơ đồ ngữ cảnh với sơ đồ container** — ngữ cảnh nhấn mạnh hệ thống và tác nhân bên ngoài; container đi vào các ứng dụng, worker, kho dữ liệu và kết nối chính.
- **Nhầm độ sẵn sàng với tốc độ** — hệ thống phản hồi nhanh khi chạy không đồng nghĩa hệ thống luôn có thể sử dụng.
- **Nhầm ADR với tài liệu thiết kế đầy đủ** — ADR ghi một quyết định và lý do; sơ đồ, đặc tả API hay runbook có thể là tài liệu riêng.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao một yêu cầu cần điều kiện và cách đo.
2. Mô tả khác nhau giữa sơ đồ ngữ cảnh và sơ đồ container.
3. Nêu một đánh đổi khi chuyển công việc sang xử lý bất đồng bộ.
4. Giải thích ADR giúp nhóm xem lại quyết định kiến trúc như thế nào.

## 11. Câu hỏi ôn tập

### Câu 1
Điều gì làm cho yêu cầu “API phải nhanh” chưa đủ để kiểm chứng?

A. Chưa nêu luồng, điều kiện tải và cách đo độ trễ  
B. Chưa chọn ngôn ngữ lập trình cho dịch vụ  
C. Chưa vẽ giao diện người dùng hoàn chỉnh  
D. Chưa quyết định tên miền sản phẩm  

**Đáp án:** A. **Giải thích:** Cần biết thao tác nào, trong điều kiện nào và đo bằng chỉ số gì; các lựa chọn còn lại không làm rõ tiêu chí hiệu năng.

### Câu 2
Sơ đồ nào phù hợp nhất để thể hiện người dùng, hệ thống đang xét và các hệ thống bên ngoài?

A. Sơ đồ triển khai máy chủ chi tiết  
B. Sơ đồ ngữ cảnh  
C. Sơ đồ lớp cho mọi đối tượng miền  
D. Sơ đồ trạng thái của một đơn hàng  

**Đáp án:** B. **Giải thích:** Sơ đồ ngữ cảnh xác định ranh giới và các tương tác chính ở mức tổng quan.

### Câu 3
ADR nên ghi nội dung nào để người đọc hiểu quyết định?

A. Chỉ danh sách thư viện được cài  
B. Chỉ ảnh chụp màn hình môi trường chạy  
C. Bối cảnh, lựa chọn, đánh đổi và cách xác nhận  
D. Toàn bộ mã nguồn của hệ thống  

**Đáp án:** C. **Giải thích:** ADR tập trung vào lý do, quyết định và hệ quả cùng cách kiểm chứng; mã nguồn và cấu hình chi tiết thuộc nơi khác.

### Câu 4
Khi nào xử lý bất đồng bộ thường phù hợp hơn cho việc gửi email xác nhận?

A. Khi người gọi phải nhận kết quả gửi email ngay lập tức  
B. Khi email là điều kiện bắt buộc để ghi đơn  
C. Khi đội ngũ không cần theo dõi lỗi gửi  
D. Khi phản hồi tạo đơn cần độc lập với độ trễ của dịch vụ email  

**Đáp án:** D. **Giải thích:** Tách gửi email khỏi luồng phản hồi có thể giảm phụ thuộc đồng bộ, nhưng vẫn cần theo dõi và xử lý lỗi.

### Câu 5
Chọn các nội dung phù hợp để đưa vào tiêu chí hoặc kế hoạch xác nhận kiến trúc (chọn nhiều).

A. Nêu điều kiện tải và luồng được đo  
B. Ghi rõ cách đo độ trễ hoặc độ sẵn sàng  
C. Bỏ qua quyền truy cập nếu API nội bộ  
D. Ghi giới hạn chi phí và cách theo dõi  

**Đáp án:** A, B, D. **Giải thích:** Tải, cách đo và chi phí cần được làm rõ; API nội bộ vẫn cần kiểm soát quyền truy cập.

### Câu 6
Đúng hay sai: Sơ đồ container luôn đồng nghĩa với sơ đồ các container Docker đang chạy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trong mô hình C4, container là đơn vị chạy hoặc lưu trữ như ứng dụng, worker, cơ sở dữ liệu; khái niệm này không bắt buộc dùng Docker.

### Câu 7
Vì sao kết quả kiểm thử tải cần ghi kèm điều kiện thử?

**Đáp án:** Điều kiện thử như dữ liệu, cấu hình, môi trường và kịch bản cho biết kết quả áp dụng đến đâu. Thiếu chúng, nhóm khó lặp lại phép đo hoặc so sánh kết quả một cách công bằng.

## 12. Tóm tắt kiến thức
- Chuyển các từ như “nhanh” và “chịu tải” thành tiêu chí có phạm vi, điều kiện và cách đo.
- Xem xét tải, độ trễ, độ sẵn sàng, bảo mật và chi phí cùng nhau vì chúng có thể xung đột.
- Dùng sơ đồ ngữ cảnh để xác định ranh giới, sơ đồ container để mô tả thành phần chạy và luồng dữ liệu để lần theo dữ liệu.
- ADR ghi bối cảnh, quyết định, phương án khác, đánh đổi và cách xác nhận.
- Kiểm thử tải hoặc thử nghiệm nhỏ giúp kiểm tra giả định; kết quả phải đi kèm điều kiện thử.

## 13. Tài liệu tham khảo
- Kiến trúc hệ thống back-end
- Documenting Architecture Decisions (Michael Nygard)
- C4 Model
- Software Architecture: The Hard Parts

## 14. Bài học tiếp theo
Đọc [Ôn tập: Hoàn thiện thiết kế hệ thống](./04-on-tap-hoan-thien-thiet-ke-he-thong.md) để kết nối các quyết định về bảo mật, dữ liệu và kiến trúc thành một quy trình thiết kế hoàn chỉnh.
