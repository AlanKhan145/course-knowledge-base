---
id: "flutter-dart--27"
title: "Đồ án ứng dụng di động hoàn chỉnh"
description: "Thiết kế, xây dựng và rà soát một ứng dụng Flutter nhiều màn hình có dữ liệu, trạng thái rõ ràng và các luồng chính được kiểm thử."
order: 5
duration: 35
difficulty: beginner
language: vi
tags: ["flutter", "dart", "do-an", "kiem-thu"]
objectives:
  - "Phác thảo luồng người dùng và cấu trúc nhiều màn hình cho một ứng dụng nhỏ."
  - "Vận dụng biểu mẫu, API hoặc dữ liệu cục bộ cùng trạng thái tải, thành công và lỗi."
  - "Lập checklist và kiểm thử các luồng chính trước khi hoàn thiện ứng dụng."
  - "Trình bày quyết định kiến trúc bằng cách nêu trách nhiệm các phần và lý do lựa chọn."
prerequisites:
  - "Build, cấu hình và phát hành ứng dụng"
assessment: true
---

# Đồ án ứng dụng di động hoàn chỉnh
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn ghép giao diện, dữ liệu và kiểm thử thành một đồ án có thể dùng thử từ đầu đến cuối. Quy trình có cấu trúc giúp bạn phát hiện sớm chỗ đứt luồng và giải thích được vì sao ứng dụng được tổ chức như vậy.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một màn hình đẹp chưa đủ tạo thành ứng dụng hữu ích: người dùng cần đi qua nhiều bước, nhập dữ liệu, nhận phản hồi và hiểu điều gì xảy ra khi mạng lỗi. Đồ án cuối module là dịp kết hợp kiến thức về widget, điều hướng, biểu mẫu, trạng thái, dữ liệu, quyền thiết bị và kiểm thử. Ta sẽ dùng một ứng dụng quản lý việc cần làm làm ví dụ xuyên suốt; đây chỉ là tình huống minh họa, không áp đặt một sản phẩm cụ thể. Mục tiêu là hoàn thành một phạm vi nhỏ nhưng liền mạch, rồi trình bày được các lựa chọn kỹ thuật.

## 2. Mục tiêu học tập

- [ ] Phác thảo luồng người dùng và cấu trúc nhiều màn hình cho một ứng dụng nhỏ.
- [ ] Vận dụng biểu mẫu, API hoặc dữ liệu cục bộ cùng trạng thái tải, thành công và lỗi.
- [ ] Lập checklist và kiểm thử các luồng chính trước khi hoàn thiện ứng dụng.
- [ ] Trình bày quyết định kiến trúc bằng cách nêu trách nhiệm các phần và lý do lựa chọn.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Build, cấu hình và phát hành ứng dụng](./04-build-cau-hinh-va-phat-hanh-ung-dung.md). Bạn nên nhớ cách chạy ứng dụng trên thiết bị hoặc trình giả lập và phân biệt cấu hình phát triển với cấu hình phát hành.

Hai ý cần nhớ: một **widget** (thành phần giao diện) mô tả một phần màn hình; **state** (trạng thái) là dữ liệu có thể thay đổi và làm giao diện cần cập nhật. Dữ liệu không nên bị nhốt trong widget nếu nhiều màn hình cùng cần dùng.

## 4. Thử đoán trước

1. Nếu màn hình danh sách chỉ hiện vòng quay vô hạn khi API lỗi, người dùng có đủ thông tin để xử lý không?
2. Biểu mẫu nên báo lỗi thiếu tiêu đề lúc nào: trước khi gửi hay chỉ sau khi máy chủ từ chối?
3. Khi nào dữ liệu cục bộ phù hợp hơn API?

## 5. Kiến thức cốt lõi

### 5.1. Thu hẹp phạm vi đồ án

Chọn một nhu cầu chính và mô tả kết quả người dùng muốn đạt được. Với ứng dụng việc cần làm, luồng tối thiểu có thể là xem danh sách, tạo mục mới, xem chi tiết và đánh dấu hoàn tất. Ghi rõ điều gì nằm ngoài phạm vi, chẳng hạn đăng nhập nhiều tài khoản hay đồng bộ phức tạp. Phạm vi rõ giúp bạn hoàn thành được luồng chính thay vì có nhiều màn hình dang dở.

### 5.2. Thiết kế luồng nhiều màn hình

**User flow** (luồng người dùng) mô tả các bước và quyết định từ lúc mở ứng dụng đến khi đạt mục tiêu. Vẽ nó trước khi viết widget để thấy nơi cần điều hướng, dữ liệu nào phải truyền và trạng thái nào cần xử lý.

```mermaid
flowchart LR
  A["Mở danh sách"] --> B["Tải dữ liệu"]
  B --> C["Xem danh sách"]
  B --> D["Hiện lỗi và thử lại"]
  C --> E["Mở biểu mẫu"]
  E --> F["Kiểm tra dữ liệu"]
  F --> G["Lưu mục"]
  G --> C
```

Màn hình danh sách cần có điểm vào biểu mẫu. Khi lưu thành công, người dùng nên trở lại danh sách và nhìn thấy mục vừa tạo. Màn hình chi tiết có thể nhận một định danh thay vì bản sao dữ liệu cũ, nếu dữ liệu có thể đổi trong lúc người dùng đang xem.

### 5.3. Tổ chức dữ liệu và trách nhiệm

Một **data model** (mô hình dữ liệu) xác định thông tin của một đối tượng, ví dụ mục việc làm có mã, tiêu đề và trạng thái hoàn tất. Tầng giao diện trình bày và nhận thao tác; tầng trạng thái điều phối tải, lưu, cập nhật; **repository** (lớp truy cập dữ liệu) che giấu việc dữ liệu đến từ API hay bộ nhớ cục bộ.

| Phần | Trách nhiệm | Ví dụ |
|---|---|---|
| Giao diện | Hiển thị và nhận thao tác | Danh sách, nút thử lại |
| Trạng thái | Giữ dữ liệu và kết quả thao tác | Đang tải, có dữ liệu, lỗi |
| Repository | Đọc và ghi dữ liệu | Gọi API hoặc kho cục bộ |
| Model | Mô tả một đối tượng | Mã, tiêu đề, hoàn tất |

Không cần tạo nhiều tầng chỉ để trông “kiến trúc”. Tách phần khi nó có trách nhiệm khác nhau, cần kiểm thử riêng hoặc có khả năng thay đổi độc lập.

### 5.4. Biểu mẫu và dữ liệu

Biểu mẫu cần kiểm tra dữ liệu ở nơi phù hợp: tiêu đề không được rỗng, định dạng ngày phải hợp lệ nếu ngày là bắt buộc. Thông báo lỗi nên cụ thể và đặt gần trường nhập liệu. Khi đang gửi, khóa nút gửi để tránh tạo thao tác trùng; khi lưu lỗi, giữ lại nội dung người dùng đã nhập.

**Local data** (dữ liệu cục bộ) thích hợp cho cài đặt, bản nháp hoặc nhu cầu dùng ngoại tuyến đơn giản. **API** (giao diện lập trình ứng dụng) phù hợp khi dữ liệu cần được chia sẻ hoặc quản lý từ máy chủ. Hai cách có thể kết hợp, nhưng cần xác định dữ liệu nào là bản chính và cách xử lý khi bản cục bộ khác máy chủ.

### 5.5. Trạng thái tải, thành công và lỗi

Màn hình dữ liệu thường cần phân biệt ít nhất ba tình huống: đang tải, tải thành công (kể cả danh sách rỗng) và lỗi. “Rỗng” không đồng nghĩa với lỗi: một danh sách trống hợp lệ nên gợi ý hành động tiếp theo, còn lỗi nên giải thích rằng dữ liệu chưa lấy được và cho phép thử lại.

Có thể hình dung trạng thái chuyển tiếp theo sơ đồ ở mục 5.2: tải thành công dẫn tới nội dung, thất bại dẫn tới thông báo lỗi. Khi thao tác lưu, cần thêm phản hồi thành công và ngăn gửi lặp. Nếu tải lại trong nền mà đã có dữ liệu, cân nhắc giữ nội dung cũ cùng chỉ báo cập nhật thay vì làm màn hình trắng.

### 5.6. Kiểm thử theo luồng

**Widget test** (kiểm thử widget) kiểm tra giao diện và tương tác trong phạm vi widget; **integration test** (kiểm thử tích hợp) kiểm tra nhiều phần hoạt động cùng nhau trên ứng dụng. Có thể kiểm thử hàm kiểm tra biểu mẫu riêng, rồi kiểm thử luồng người dùng tạo mục và thấy nó trong danh sách. Dùng dữ liệu giả ổn định để kết quả không phụ thuộc mạng thật.

## 6. Giải thích chi tiết

Đồ án nên bắt đầu bằng luồng quan trọng nhất, thường là luồng tạo ra giá trị chính. Sau đó chia mỗi màn hình thành dữ liệu đầu vào, hành động, kết quả và trạng thái lỗi. Cách này biến yêu cầu mơ hồ như “làm màn hình danh sách” thành tiêu chí kiểm tra được: khi tải xong có mục thì hiển thị mục; khi không có mục thì nêu rõ danh sách trống; khi tải thất bại thì có cách thử lại.

> [!TIP] Làm theo lát cắt
> Hoàn thành một luồng từ giao diện đến lưu dữ liệu rồi mới mở rộng. Một luồng chạy được giúp lộ ra vấn đề kiến trúc sớm hơn nhiều màn hình chỉ có giao diện tĩnh.

Khi chọn API hay lưu cục bộ, hãy căn cứ vào nhu cầu. Nếu mục tiêu là bản nháp trên một thiết bị, lưu cục bộ có thể đủ. Nếu nhiều thiết bị cần thấy cùng thay đổi, máy chủ thường cần tham gia. Mạng có thể chậm hoặc mất kết nối; thiết kế phải nêu rõ người dùng nhìn thấy gì và thao tác có được thử lại hay không. Không hứa đồng bộ tức thời nếu ứng dụng chưa đảm bảo điều đó.

> [!WARNING] Không che lỗi
> Bắt ngoại lệ rồi trả về danh sách rỗng khiến lỗi mạng trông như chưa có dữ liệu. Giữ trạng thái lỗi riêng, trình bày thông báo dễ hiểu và cung cấp hành động phù hợp.

Một quyết định kiến trúc tốt có thể giải thích bằng ba điều: trách nhiệm nằm ở đâu, lựa chọn giải quyết nhu cầu nào, và giới hạn nào còn tồn tại. Ví dụ, repository cho phép thay nguồn dữ liệu mà ít sửa giao diện; nhưng nó không tự giải quyết xung đột đồng bộ. Với đồ án nhỏ, một lớp trạng thái và repository gọn có thể dễ hiểu hơn hệ thống trừu tượng nhiều tầng.

## 7. Ví dụ minh họa

Giả sử Mai làm ứng dụng ghi việc cần làm, dùng API để tải danh sách và lưu mục mới.

1. Mai viết luồng: mở danh sách → tải dữ liệu → chọn thêm → nhập tiêu đề → lưu → trở lại danh sách.
2. Mai định nghĩa model gồm mã, tiêu đề và trạng thái hoàn tất. Màn hình biểu mẫu quản lý nội dung nhập; lớp trạng thái gọi repository; repository thực hiện đọc và ghi qua API.
3. Mai tạo các trạng thái danh sách: đang tải, có dữ liệu, danh sách rỗng, lỗi. Lý do tách rỗng khỏi lỗi là vì rỗng có thể là kết quả hợp lệ.
4. Trên biểu mẫu, Mai kiểm tra tiêu đề trước khi gọi lưu. Khi gửi, nút bị vô hiệu hóa; khi API báo lỗi, tiêu đề vẫn còn để người dùng thử lại.
5. Mai kiểm thử ba đường đi: tải có dữ liệu, tải lỗi rồi thử lại, và gửi tiêu đề hợp lệ để danh sách cập nhật. Sau đó Mai kiểm tra bằng tay kích thước chữ, thao tác bàn phím và trạng thái kết nối.
6. Trong phần trình bày, Mai giải thích vì sao giao diện không gọi API trực tiếp, cách lỗi được chuyển thành thông báo, và giới hạn hiện tại là cần kết nối mạng để lưu.

## 8. Thực hành

Tự thiết kế ứng dụng ghi chú cá nhân có danh sách, màn hình chi tiết và biểu mẫu tạo ghi chú. Chọn API hoặc dữ liệu cục bộ, rồi viết một kế hoạch ngắn trước khi triển khai.

- [ ] Vẽ luồng từ mở danh sách đến tạo và xem một ghi chú.
- [ ] Liệt kê các trường dữ liệu và quy tắc kiểm tra biểu mẫu.
- [ ] Ghi trạng thái tải, dữ liệu rỗng, thành công và lỗi cho màn hình danh sách.
- [ ] Chọn trách nhiệm cho giao diện, trạng thái và nơi đọc ghi dữ liệu.
- [ ] Nêu ba ca kiểm thử cho luồng chính và một giới hạn của lựa chọn dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án là dùng danh sách cục bộ cho đồ án đơn giản. Model ghi chú có mã, tiêu đề, nội dung; repository chịu trách nhiệm đọc và ghi; lớp trạng thái giữ danh sách và lỗi; giao diện hiển thị danh sách, chi tiết và biểu mẫu. Kiểm tra tiêu đề không rỗng, giữ nội dung khi lưu lỗi, và cập nhật danh sách sau lưu thành công. Các ca kiểm thử có thể là: danh sách rỗng, tạo ghi chú hợp lệ, tiêu đề rỗng bị từ chối. Giới hạn: dữ liệu chưa tự đồng bộ sang thiết bị khác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm danh sách rỗng với lỗi tải** — rỗng là kết quả hợp lệ; lỗi là không lấy được dữ liệu.
- **Nhầm kiểm thử giao diện với kiểm thử toàn luồng** — một nút hiển thị đúng chưa chứng minh lưu dữ liệu và điều hướng hoạt động cùng nhau.
- **Nhầm repository với nơi chứa trạng thái giao diện** — repository đọc ghi dữ liệu; trạng thái quyết định giao diện cần phản ánh kết quả nào.
- **Nhầm nhiều màn hình với nhiều tính năng hoàn chỉnh** — số màn hình không cho biết luồng có thể kết thúc thành công hay không.

## 10. Giải thích bằng lời của bạn

1. Luồng quan trọng nhất trong ứng dụng bạn dự định làm bắt đầu và kết thúc ở đâu?
2. Vì sao bạn chọn API, dữ liệu cục bộ hay kết hợp cả hai?
3. Màn hình của bạn phân biệt tải, rỗng và lỗi bằng cách nào?
4. Một quyết định kiến trúc bạn sẽ trình bày là gì, và giới hạn của nó ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Một ứng dụng danh sách việc làm tải dữ liệu thành công nhưng chưa có mục nào. Giao diện nên biểu diễn điều gì?

A. Trạng thái lỗi và yêu cầu khởi động lại ứng dụng  
B. Trạng thái rỗng hợp lệ cùng gợi ý tạo mục đầu tiên  
C. Vòng quay tải vô hạn vì chưa có dữ liệu  
D. Danh sách giả để tránh màn hình trống  

**Đáp án:** B. **Giải thích:** Tải thành công với danh sách rỗng khác với lỗi hoặc đang tải.

### Câu 2

Trong cấu trúc có repository, trách nhiệm phù hợp nhất của repository là gì?

A. Quyết định màu sắc của thông báo lỗi  
B. Giữ trạng thái focus của từng ô nhập  
C. Điều hướng từ danh sách tới màn hình chi tiết  
D. Cung cấp thao tác đọc ghi dữ liệu, che giấu nguồn dữ liệu cụ thể  

**Đáp án:** D. **Giải thích:** Repository tập trung truy cập dữ liệu; giao diện và điều hướng thuộc trách nhiệm khác.

### Câu 3

Khi biểu mẫu đang gửi dữ liệu, lựa chọn nào giúp giảm nguy cơ gửi lặp?

A. Vô hiệu hóa nút gửi trong lúc thao tác đang chạy  
B. Xóa nội dung biểu mẫu trước khi gửi  
C. Tạo thêm một nút gửi thứ hai  
D. Ẩn mọi phản hồi cho đến khi ứng dụng đóng  

**Đáp án:** A. **Giải thích:** Chặn thao tác lặp trong lúc chờ giúp tránh tạo nhiều yêu cầu ngoài ý muốn.

### Câu 4

Khi nào dữ liệu cục bộ là lựa chọn hợp lý? (chọn nhiều)

A. Lưu tùy chọn giao diện của người dùng trên thiết bị  
B. Cần mọi người dùng cùng thấy cập nhật từ một máy chủ  
C. Giữ bản nháp để tiếp tục khi ứng dụng mở lại  
D. Bắt buộc đồng bộ nhiều thiết bị mà không có dịch vụ mạng  

**Đáp án:** A, C. **Giải thích:** Tùy chọn và bản nháp trên thiết bị phù hợp với lưu cục bộ; chia sẻ đồng bộ cần cơ chế phối hợp khác.

### Câu 5

Đúng hay sai: Nếu API thất bại, trả về danh sách rỗng luôn là cách tốt vì giao diện sẽ không cần trạng thái lỗi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cách đó che mất sự khác nhau giữa dữ liệu rỗng hợp lệ và lỗi tải.

### Câu 6

Kiểm thử một luồng từ nhập biểu mẫu, lưu dữ liệu đến thấy mục mới trong danh sách có ích vì lý do nào?

A. Nó chứng minh mọi giao diện đều có màu sắc chính xác  
B. Nó thay thế mọi dạng kiểm thử khác trong mọi dự án  
C. Nó kiểm tra nhiều phần phối hợp qua một hành động người dùng  
D. Nó đảm bảo API bên ngoài không bao giờ gặp lỗi  

**Đáp án:** C. **Giải thích:** Kiểm thử luồng phối hợp giúp phát hiện lỗi giữa giao diện, trạng thái và dữ liệu, nhưng không thể đảm bảo dịch vụ luôn hoạt động.

### Câu 7

Hãy nêu ba quyết định cần trình bày khi giới thiệu kiến trúc một đồ án Flutter.  
**Đáp án:** Tôi sẽ nêu trách nhiệm của giao diện, trạng thái và nơi truy cập dữ liệu; lý do chọn API hoặc dữ liệu cục bộ; và một giới hạn còn lại như phụ thuộc kết nối mạng hoặc chưa đồng bộ nhiều thiết bị.

## 12. Tóm tắt kiến thức

- Thu hẹp phạm vi quanh một nhu cầu và hoàn thành luồng chính từ đầu đến cuối.
- Tách trách nhiệm giao diện, trạng thái, model và truy cập dữ liệu theo nhu cầu thực tế.
- Biểu diễn riêng trạng thái tải, dữ liệu, rỗng và lỗi để người dùng biết bước tiếp theo.
- Chọn API, dữ liệu cục bộ hoặc kết hợp dựa trên cách dữ liệu cần được dùng.
- Kiểm thử các luồng chính và trình bày lý do cùng giới hạn của quyết định kiến trúc.

## 13. Tài liệu tham khảo

- Lập trình ứng dụng di động với Flutter và Dart
- Flutter testing
- Flutter architecture
- Dart language tour

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Hoàn thiện, kiểm thử và phát hành](./06-on-tap-hoan-thien-kiem-thu-va-phat-hanh.md) để củng cố cách kiểm thử, rà soát và chuẩn bị ứng dụng trước khi phát hành.
