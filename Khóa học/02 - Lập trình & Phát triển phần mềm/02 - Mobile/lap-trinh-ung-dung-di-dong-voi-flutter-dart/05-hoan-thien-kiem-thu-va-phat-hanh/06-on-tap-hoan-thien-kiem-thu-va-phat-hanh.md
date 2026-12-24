---
id: "flutter-dart--28"
title: "Ôn tập: Hoàn thiện, kiểm thử và phát hành"
description: "Hệ thống hóa cách kiểm thử, tích hợp nền tảng, tối ưu trải nghiệm và phát hành ứng dụng Flutter hoàn chỉnh."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "kiem-thu", "phat-hanh"]
objectives:
  - "Giải thích vai trò của các loại kiểm thử và cách đọc kết quả thất bại."
  - "So sánh cách tích hợp quyền thiết bị, plugin và platform channel."
  - "Liệt kê việc cần rà soát về hiệu năng, khả năng tiếp cận và cấu hình phát hành."
  - "Vận dụng kiến thức để phân tích quy trình hoàn thiện một ứng dụng Flutter."
prerequisites:
  - "Đồ án ứng dụng di động hoàn chỉnh"
assessment: true
---

# Ôn tập: Hoàn thiện, kiểm thử và phát hành

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các quyết định kiểm thử, tích hợp thiết bị, tối ưu trải nghiệm và phát hành thành một quy trình hoàn thiện ứng dụng. Nắm được các bước này giúp bạn phát hiện lỗi sớm và đưa bản build phù hợp đến người dùng.

## 1. Tổng quan

Module cuối khóa đưa một ứng dụng từ trạng thái chạy được đến trạng thái có thể kiểm tra, hoàn thiện và phát hành. Bạn đã học cách viết unit test cho logic Dart, widget test cho giao diện và integration test cho luồng người dùng. Bạn cũng đã thực hành dùng mock, tổ chức kiểm thử và đọc thông tin khi test thất bại.

Ứng dụng di động thường cần tương tác với camera, vị trí hoặc thông báo. Những tính năng này gắn với quyền của hệ điều hành, cấu hình Android và iOS, cũng như plugin. Khi không có plugin phù hợp hoặc cần giao tiếp riêng với nền tảng, platform channel là một lựa chọn cần cân nhắc.

Sau khi chức năng hoạt động, nhóm phát triển tiếp tục gỡ lỗi, xem xét hiệu năng và khả năng tiếp cận. Cuối cùng, cần tách cấu hình môi trường, giữ bí mật an toàn, tạo bản release, ký ứng dụng, kiểm tra trên thiết bị và chuẩn bị thông tin cho cửa hàng. Đồ án ứng dụng hoàn chỉnh là nơi kết hợp những bước này với nhiều màn hình, biểu mẫu, API hoặc dữ liệu cục bộ, trạng thái tải và lỗi.

## 2. Mục tiêu học tập

- [ ] Giải thích được khi nào dùng unit test, widget test và integration test.
- [ ] Phân tích được tình huống quyền thiết bị và chọn cách tích hợp nền tảng phù hợp.
- [ ] Nhận diện được việc cần kiểm tra về hiệu năng và khả năng tiếp cận.
- [ ] Sắp xếp được các bước chính trước khi phát hành ứng dụng.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Kiểm thử ứng dụng Flutter](./01-kiem-thu-ung-dung-flutter.md), [Quyền thiết bị và tích hợp nền tảng](./02-quyen-thiet-bi-va-tich-hop-nen-tang.md), [Gỡ lỗi, hiệu năng và khả năng tiếp cận](./03-go-loi-hieu-nang-va-kha-nang-tiep-can.md) và [Build, cấu hình và phát hành ứng dụng](./04-build-cau-hinh-va-phat-hanh-ung-dung.md). Những bài này cung cấp từng phần kỹ thuật để bạn ghép lại thành một quy trình.

Bài trước là [Đồ án ứng dụng di động hoàn chỉnh](./05-do-an-ung-dung-di-dong-hoan-chinh.md). Hãy nhớ các quyết định kiến trúc và luồng chính của ứng dụng đồ án; chúng sẽ giúp bạn hình dung câu hỏi ôn tập trong bối cảnh thực tế.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Kiểm thử"] --> B["Tích hợp thiết bị"]
    B --> C["Gỡ lỗi và hiệu năng"]
    C --> D["Khả năng tiếp cận"]
    D --> E["Cấu hình và build"]
    E --> F["Ký và phát hành"]
    A --> G["Đồ án hoàn chỉnh"]
    F --> G
```

Kiểm thử xác nhận logic, giao diện và luồng chính ở các mức khác nhau. Tích hợp thiết bị mở rộng ứng dụng ra ngoài phần giao diện, nhưng phải xử lý quyền bị từ chối và khác biệt nền tảng. Gỡ lỗi, hiệu năng và khả năng tiếp cận giúp ứng dụng hoạt động ổn định, dễ dùng với nhiều người. Công đoạn build và phát hành đưa phiên bản đã cấu hình, ký và kiểm tra đến cửa hàng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **unit test** (kiểm thử đơn vị) | Kiểm tra một đơn vị logic nhỏ, thường là hàm hoặc lớp Dart, tách khỏi giao diện. | Kiểm tra hàm tính tổng giỏ hàng. |
| **widget test** (kiểm thử widget) | Kiểm tra cách widget được dựng và phản hồi với tương tác trong môi trường kiểm thử. | Nhập dữ liệu vào biểu mẫu rồi xác nhận thông báo lỗi xuất hiện. |
| **integration test** (kiểm thử tích hợp) | Kiểm tra nhiều phần của ứng dụng cùng hoạt động qua một luồng người dùng. | Mở màn hình, đăng nhập và đi đến danh sách dữ liệu. |
| **mock** (đối tượng giả lập) | Đối tượng thay thế một phụ thuộc thật để kiểm thử có kiểm soát. | Dùng dịch vụ API giả lập để trả về lỗi. |
| **plugin** (gói tích hợp nền tảng) | Gói cung cấp chức năng để Flutter dùng khả năng của nền tảng hoặc thư viện liên quan. | Gói truy cập camera. |
| **platform channel** (kênh giao tiếp nền tảng) | Cơ chế để mã Dart trao đổi thông điệp với mã Android hoặc iOS khi cần chức năng nền tảng. | Gọi một API nền tảng chưa được plugin hiện có cung cấp. |
| **breakpoint** (điểm dừng) | Vị trí trong mã nơi trình gỡ lỗi tạm dừng để quan sát trạng thái chương trình. | Dừng tại nhánh xử lý phản hồi API. |
| **log** (nhật ký) | Thông tin chương trình ghi ra để hỗ trợ theo dõi hành vi và lỗi. | Ghi trạng thái tải khi điều tra lỗi. |
| **rebuild** (dựng lại giao diện) | Quá trình Flutter tính toán và dựng lại phần giao diện khi có thay đổi liên quan. | Widget danh sách được dựng lại sau khi trạng thái đổi. |
| **accessibility** (khả năng tiếp cận) | Khả năng giúp người dùng với nhu cầu và cách tương tác khác nhau sử dụng ứng dụng. | Nút có nhãn trợ năng mô tả hành động. |
| **secret** (thông tin bí mật) | Giá trị nhạy cảm như khóa truy cập, cần được quản lý an toàn thay vì nhúng tùy tiện vào mã nguồn. | Khóa dịch vụ không đưa vào kho mã công khai. |
| **release build** (bản dựng phát hành) | Bản dựng dành cho phát hành, có cấu hình và chế độ phù hợp với người dùng cuối. | Build Android ở chế độ release. |
| **signing** (ký ứng dụng) | Quy trình dùng thông tin ký để xác thực bản ứng dụng phát hành theo yêu cầu nền tảng. | Ký gói ứng dụng trước khi phân phối. |
| **metadata** (siêu dữ liệu cửa hàng) | Thông tin mô tả và tài nguyên cần chuẩn bị để trình bày ứng dụng trên cửa hàng. | Tên, mô tả và hình ảnh giới thiệu ứng dụng. |

## 6. Ví dụ minh họa

**Ví dụ minh họa: chọn cấp kiểm thử.** Giả sử cần xác nhận hàm Dart tính tổng giá trị đơn hàng. Unit test phù hợp vì mục tiêu là logic nhỏ, không cần dựng giao diện. Widget test không phải lựa chọn chính vì nó tập trung vào cách widget hiển thị và phản hồi. Integration test sẽ rộng hơn mức cần thiết nếu câu hỏi chỉ nhắm vào một hàm.

**Ví dụ minh họa: xử lý quyền camera.** Giả sử ứng dụng chụp ảnh và người dùng từ chối quyền camera. Ứng dụng cần phản hồi rõ ràng và tránh tiếp tục gọi thao tác cần quyền như thể đã được cấp. Plugin có thể cung cấp cầu nối chức năng, nhưng không tự xóa bỏ yêu cầu quyền của hệ điều hành. Platform channel chỉ nên được cân nhắc khi cần giao tiếp nền tảng mà cách tích hợp hiện có chưa đáp ứng.

**Ví dụ minh họa: chuẩn bị phát hành.** Giả sử bản thử nghiệm chạy đúng trong môi trường phát triển. Điều đó chưa đủ để phát hành: cần tách cấu hình môi trường, quản lý secret, tạo build release, ký ứng dụng, kiểm tra trên thiết bị và chuẩn bị metadata. Debug build không thay cho bước tạo bản release; ký và metadata cũng giải quyết hai việc khác nhau.

## 7. Những lỗi thường gặp

- **Unit test và integration test:** unit test cô lập logic nhỏ; integration test xác nhận nhiều phần phối hợp trong luồng sử dụng. Chọn test theo câu hỏi cần trả lời, không theo thói quen.
- **Widget test và kiểm thử luồng:** widget test tập trung vào widget; luồng đi qua nhiều màn hình và phụ thuộc thường cần integration test.
- **Plugin và platform channel:** plugin là gói tích hợp sẵn; platform channel là cơ chế giao tiếp Dart với mã nền tảng. Không cần tự viết channel nếu plugin phù hợp đã đáp ứng.
- **Được cấp quyền và bị từ chối quyền:** không được giả định người dùng luôn chấp thuận. Cần xác định giao diện và hành vi khi quyền không có.
- **Rebuild và lỗi logic:** rebuild nhiều có thể ảnh hưởng hiệu năng, nhưng không phải mọi rebuild đều là lỗi. Hãy dùng công cụ và quan sát trước khi tối ưu.
- **Debug build và release build:** bản chạy được trong chế độ phát triển chưa xác nhận bản release đã cấu hình và ký đúng.
- **Secret và cấu hình thường:** tách cấu hình giúp chọn môi trường; secret còn cần được bảo vệ, không đưa tùy tiện vào mã nguồn.
- **Tương phản, nhãn và kích thước chữ:** khả năng tiếp cận không chỉ là màu sắc. Cần xem cả nhãn trợ năng và khả năng đọc khi chữ lớn.

## 8. Câu hỏi ôn tập

### Câu 1

Bạn cần kiểm tra một hàm Dart thuần xử lý dữ liệu đầu vào. Loại kiểm thử nào phù hợp nhất?

A. Unit test  
B. Widget test  
C. Integration test  
D. Kiểm tra metadata cửa hàng  

**Đáp án:** A. **Giải thích:** Unit test nhắm vào logic nhỏ. Widget test tập trung giao diện, integration test tập trung phối hợp luồng, còn metadata không kiểm thử hàm.

### Câu 2

Muốn xác nhận biểu mẫu hiển thị thông báo phù hợp khi người dùng nhập sai, nên ưu tiên loại kiểm thử nào?

A. Unit test cho mọi màn hình cùng lúc  
B. Widget test  
C. Ký ứng dụng  
D. Kiểm tra quyền vị trí  

**Đáp án:** B. **Giải thích:** Widget test có thể dựng biểu mẫu và kiểm tra phản hồi giao diện. Các lựa chọn còn lại không kiểm tra trực tiếp hành vi widget.

### Câu 3

Giả sử cần xác nhận luồng từ màn hình đăng nhập đến màn hình danh sách sau khi dữ liệu được tải. Cách kiểm thử nào phù hợp nhất?

A. Chỉ kiểm tra màu nền  
B. Unit test cho một hàm định dạng  
C. Integration test  
D. Kiểm tra metadata ứng dụng  

**Đáp án:** C. **Giải thích:** Luồng đi qua nhiều phần của ứng dụng nên integration test phù hợp. Unit test một hàm không xác nhận toàn bộ hành trình.

### Câu 4

Vì sao có thể dùng mock trong một bài kiểm thử?

A. Để thay phụ thuộc thật bằng hành vi có kiểm soát  
B. Để tự động ký mọi bản build  
C. Để bỏ qua mọi lỗi trong giao diện  
D. Để thay đổi quyền hệ điều hành của người dùng  

**Đáp án:** A. **Giải thích:** Mock cô lập phụ thuộc và tạo phản hồi dự kiến. Nó không ký build, sửa lỗi giao diện hay cấp quyền hệ điều hành.

### Câu 5

Đâu là hai việc cần làm khi ứng dụng sử dụng camera? (chọn nhiều)

A. Cấu hình tích hợp phù hợp cho nền tảng đích  
B. Giả định mọi người dùng đều cấp quyền  
C. Xử lý trường hợp người dùng từ chối quyền  
D. Bỏ qua việc kiểm tra trên thiết bị  

**Đáp án:** A, C. **Giải thích:** Tích hợp cần cấu hình nền tảng và xử lý từ chối quyền. Không nên giả định quyền luôn được cấp hoặc bỏ qua kiểm tra thiết bị.

### Câu 6

Đúng hay sai: Có plugin camera nghĩa là ứng dụng không cần quan tâm đến quyền camera của hệ điều hành.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Plugin hỗ trợ tích hợp chức năng nhưng ứng dụng vẫn cần tôn trọng và xử lý trạng thái quyền do hệ điều hành quản lý.

### Câu 7

Giả sử một API nền tảng cần dùng chưa có cách tích hợp phù hợp trong plugin hiện tại. Cơ chế nào cho phép Dart trao đổi với mã Android hoặc iOS?

A. Breakpoint  
B. Mock  
C. Metadata  
D. Platform channel  

**Đáp án:** D. **Giải thích:** Platform channel là cơ chế giao tiếp giữa Dart và mã nền tảng. Breakpoint dùng gỡ lỗi, mock dùng trong kiểm thử, metadata mô tả ứng dụng.

### Câu 8

Bạn muốn tạm dừng chương trình tại một dòng để xem giá trị biến trong lúc điều tra lỗi. Nên dùng gì?

A. Metadata  
B. Breakpoint  
C. Signing  
D. Plugin  

**Đáp án:** B. **Giải thích:** Breakpoint tạm dừng thực thi tại vị trí chọn để kiểm tra trạng thái. Các thuật ngữ khác phục vụ phát hành hoặc tích hợp.

### Câu 9

Trong Flutter DevTools, khi nghi ngờ một danh sách bị dựng lại không cần thiết, hướng xem xét nào phù hợp? (chọn nhiều)

A. Quan sát hành vi rebuild  
B. Xóa nhãn trợ năng khỏi các nút  
C. Tối ưu cách hiển thị danh sách khi có căn cứ  
D. Nhúng secret vào widget để tiện kiểm tra  

**Đáp án:** A, C. **Giải thích:** Quan sát rebuild và tối ưu danh sách có liên quan trực tiếp. Xóa nhãn làm giảm khả năng tiếp cận, còn secret không nên nhúng vào widget.

### Câu 10

Đúng hay sai: Kiểm tra tương phản, nhãn trợ năng và khả năng đọc khi tăng kích thước chữ đều thuộc việc rà soát khả năng tiếp cận.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả ba yếu tố đều ảnh hưởng đến khả năng nhận biết và sử dụng giao diện của nhiều người dùng.

### Câu 11

Giả sử khóa truy cập dịch vụ được dùng trong ứng dụng. Cách xử lý nào phù hợp nhất?

A. Ghi khóa trực tiếp vào mã nguồn để mọi môi trường dùng chung  
B. Đưa khóa vào tên hiển thị trên cửa hàng  
C. Quản lý secret an toàn và tách cấu hình môi trường  
D. In khóa trong log khi build release  

**Đáp án:** C. **Giải thích:** Secret cần được bảo vệ và cấu hình nên được tách theo môi trường. Ghi vào mã hoặc log có thể làm lộ thông tin.

### Câu 12

Trước khi phát hành ứng dụng Android hoặc iOS, nhóm nên làm những gì? (chọn nhiều)

A. Tạo build release phù hợp  
B. Ký ứng dụng  
C. Kiểm tra trên thiết bị  
D. Chỉ dựa vào việc ứng dụng chạy trong chế độ phát triển  

**Đáp án:** A, B, C. **Giải thích:** Build release, ký và kiểm tra trên thiết bị là các bước chuẩn bị được nêu trong quy trình. Chạy ở chế độ phát triển không thay thế chúng.

### Câu 13

Metadata cửa hàng phục vụ mục đích nào?

A. Thay thế toàn bộ kiểm thử tích hợp  
B. Mô tả và trình bày ứng dụng khi chuẩn bị phát hành  
C. Cấp quyền camera cho hệ điều hành  
D. Ngăn mọi rebuild trong ứng dụng  

**Đáp án:** B. **Giải thích:** Metadata là thông tin mô tả và tài nguyên trình bày ứng dụng trên cửa hàng. Nó không thay thế kiểm thử hay điều khiển quyền và giao diện.

### Câu 14

Giả sử đồ án có nhiều màn hình, biểu mẫu và dữ liệu tải từ API. Hãy nêu ba nội dung cần thể hiện khi hoàn thiện đồ án ngoài việc giao diện mở được.

**Đáp án:** Cần thể hiện trạng thái tải và lỗi, kiểm thử các luồng chính, đồng thời rà soát trải nghiệm và trình bày quyết định kiến trúc. Có thể dùng API hoặc dữ liệu cục bộ phù hợp với phạm vi ứng dụng.

### Câu 15

Khi một bài kiểm thử thất bại, nên làm gì trước khi kết luận chức năng hỏng?

A. Đọc kết quả thất bại để xác định phần và điều kiện liên quan  
B. Xóa toàn bộ test khỏi dự án  
C. Chuyển ngay sang ký ứng dụng  
D. Bỏ qua vì mock luôn sai  

**Đáp án:** A. **Giải thích:** Kết quả thất bại cung cấp thông tin để khoanh vùng nguyên nhân. Xóa test hoặc bỏ qua thông tin khiến lỗi khó được xác định.

## 9. Tóm tắt kiến thức

- Unit test kiểm tra logic Dart nhỏ; widget test kiểm tra giao diện và tương tác; integration test kiểm tra luồng phối hợp.
- Mock giúp kiểm soát phụ thuộc trong kiểm thử; kết quả thất bại cần được đọc để tìm nguyên nhân.
- Quyền camera, vị trí và thông báo cần cấu hình theo nền tảng và xử lý trường hợp bị từ chối.
- Plugin cung cấp tích hợp; platform channel hỗ trợ giao tiếp trực tiếp giữa Dart và mã nền tảng khi cần.
- Dùng DevTools, breakpoint và log để điều tra; xem xét rebuild, danh sách và ảnh theo bằng chứng.
- Rà soát tương phản, nhãn trợ năng và kích thước chữ để giao diện dễ tiếp cận.
- Trước phát hành cần quản lý cấu hình và secret, tạo build release, ký, kiểm tra thiết bị và chuẩn bị metadata.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo là xây dựng và phát hành một ứng dụng Flutter hoàn chỉnh theo nhu cầu thực tế, bắt đầu từ luồng người dùng, dữ liệu và nền tảng đích; sau đó kiểm thử, rà soát trải nghiệm và chuẩn bị bản phát hành.
