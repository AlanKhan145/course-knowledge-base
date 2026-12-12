---
id: "gda-prepare--31"
title: "Ôn tập Module 4: thuật ngữ và đề kiểm tra"
description: "Ôn lại cách tổ chức dữ liệu và vận dụng biện pháp bảo vệ để giữ dữ liệu dễ tìm, an toàn và có thể cộng tác."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bao-mat-du-lieu", "quan-ly-du-lieu"]
objectives:
  - "Giải thích vai trò của quy tắc đặt tên, thư mục và lưu trữ dữ liệu cũ."
  - "Phân biệt kiểm soát truy cập, mã hóa và token hóa."
  - "Mô tả cách kiểm soát phiên bản hỗ trợ cộng tác và khôi phục thay đổi."
  - "Vận dụng kiến thức để chọn biện pháp phù hợp trong tình huống bảo vệ bảng tính."
prerequisites:
  - "Mã hóa, token hóa và kiểm soát phiên bản"
assessment: true
---

# Ôn tập Module 4: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này kết hợp tổ chức dữ liệu với bảo vệ dữ liệu. Bạn sẽ ôn cách làm cho tệp dễ tìm, hạn chế truy cập trái phép và theo dõi thay đổi khi làm việc cùng người khác.

## 1. Tổng quan

Module 4 tập trung vào hai việc bổ trợ nhau: sắp xếp dữ liệu để người cần dùng có thể tìm thấy, và bảo vệ dữ liệu khỏi truy cập trái phép, mất mát hoặc hư hỏng. Tên tệp nhất quán, thư mục rõ ràng và lưu trữ hợp lý giảm thời gian tìm kiếm, hạn chế nhầm lẫn khi phân tích. Quyền truy cập, mật khẩu, mã hóa, token hóa và kiểm soát phiên bản giúp duy trì tính bí mật, tính toàn vẹn và khả năng sử dụng dữ liệu.

Bài ôn này hệ thống thuật ngữ, chỉ ra các cặp dễ nhầm và cung cấp câu hỏi để bạn tự kiểm tra. Một lựa chọn bảo mật tốt cần vừa hạn chế rủi ro, vừa cho phép người được phân quyền làm việc đúng lúc.

## 2. Mục tiêu học tập

- [ ] Giải thích lợi ích của việc tổ chức tệp và dùng quy tắc đặt tên thống nhất.
- [ ] So sánh quyền truy cập, mã hóa và token hóa.
- [ ] Mô tả mục đích của lưu trữ tệp cũ và kiểm soát phiên bản.
- [ ] Chọn biện pháp phù hợp cho tình huống cộng tác trên bảng tính.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Tổ chức dữ liệu gọn gàng: quy tắc đặt tên, thư mục và lưu trữ](./01-to-chuc-du-lieu-quy-tac-dat-ten-thu-muc-luu-tru.md) để nhớ cách sắp xếp tệp và thư mục. Đọc lại [Bảo mật bảng tính: khóa ô, quyền truy cập, mật khẩu và ẩn tab](./02-bao-mat-bang-tinh-khoa-quyen-truy-cap-va-an-tab.md) để phân biệt bảo vệ nội dung với quản lý người dùng. Bài ngay trước là [Mã hóa, token hóa và kiểm soát phiên bản](./03-ma-hoa-token-hoa-va-kiem-soat-phien-ban.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Quy tắc đặt tên"] --> B["Thư mục và lưu trữ"]
 B --> C["Dễ tìm và sử dụng"]
 C --> D["Giảm nhầm lẫn"]
 E["Kiểm soát truy cập"] --> F["Bảo vệ dữ liệu"]
 G["Mã hóa và token hóa"] --> F
 H["Kiểm soát phiên bản"] --> I["Theo dõi thay đổi"]
 I --> D
```

Quy tắc đặt tên và thư mục tạo ra cấu trúc giúp người dùng định vị đúng tệp. Lưu trữ dự án cũ làm khu vực làm việc hiện tại gọn hơn, đồng thời vẫn giữ tệp để tra cứu khi cần. Kiểm soát truy cập giới hạn ai có thể xem hoặc sửa; mã hóa làm dữ liệu khó đọc nếu thiếu khóa giải mã. Token hóa thay thế dữ liệu nhạy cảm bằng token và giữ bản liên kết với dữ liệu gốc ở nơi riêng. Lịch sử phiên bản lưu thay đổi để nhóm hiểu quá trình chỉnh sửa và giảm nguy cơ ghi đè nhầm.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **access control** (kiểm soát truy cập) | *“Features such as password protection, user permissions, and encryption that are used to protect a spreadsheet”* — các tính năng như mật khẩu, quyền người dùng và mã hóa dùng để bảo vệ bảng tính. | Chỉ cho nhóm phân tích quyền sửa bảng tính. |
| **data security** (bảo mật dữ liệu) | *“Protecting data from unauthorized access or corruption by adopting safety measures”* — bảo vệ dữ liệu khỏi truy cập trái phép hoặc hư hỏng bằng các biện pháp an toàn. | Hạn chế người lạ mở tệp chứa dữ liệu khách hàng. |
| **inbox** (hộp thư đến) | *“Electronic storage where emails received by an individual are held”* — nơi lưu điện tử các email một cá nhân nhận được. | Email có tệp bảng tính được nhận và lưu trong hộp thư đến. |
| **naming conventions** (quy tắc đặt tên) | Cách đặt tên tệp theo cấu trúc nhất quán, nêu rõ nội dung, thời gian hoặc phiên bản. | `20260401_bao-cao-doanh-thu.xlsx`. |
| **foldering** (tổ chức thư mục) | Sắp xếp tệp liên quan trong thư mục và thư mục con có tên dễ hiểu. | Đưa lịch trình và ảnh chuyến đi vào các thư mục riêng. |
| **archiving** (lưu trữ tệp cũ) | Chuyển dự án không còn dùng thường xuyên sang vị trí lưu trữ riêng để giảm lộn xộn nhưng vẫn có thể tra cứu. | Chuyển hồ sơ dự án đã kết thúc vào thư mục lưu trữ. |
| **backup** (sao lưu) | Tạo bản sao dữ liệu định kỳ, có thể lưu ở vị trí khác để giảm nguy cơ mất dữ liệu. | Tự động sao lưu bảng tính vào kho lưu trữ được quản lý. |
| **encryption** (mã hóa) | Biến đổi dữ liệu bằng thuật toán để người không có khóa giải mã không đọc được nội dung ban đầu. | Mã hóa tệp trước khi gửi qua email. |
| **tokenization** (token hóa) | Thay dữ liệu nhạy cảm bằng token; dữ liệu gốc được lưu riêng và liên kết với token qua bản ánh xạ được kiểm soát. | Thay mã định danh thật bằng token trong bộ dữ liệu phân tích. |
| **version control** (kiểm soát phiên bản) | Theo dõi các thay đổi của tệp, gồm ai sửa, khi nào và vì sao, giúp cộng tác và hạn chế ghi đè nhầm. | Xem lại thay đổi sau khi công thức bị sửa. |
| **user permissions** (quyền người dùng) | Quy định người dùng cụ thể được xem, nhận xét hay chỉnh sửa dữ liệu nào. | Cấp quyền xem cho người cần đọc báo cáo và quyền sửa cho người phụ trách. |

## 6. Ví dụ minh họa

**Tình huống 1: Chia sẻ bảng tính có công thức.** Giả sử nhóm cần xem kết quả nhưng chỉ hai người được thay đổi công thức. Trước tiên xác định vai trò, sau đó cấp quyền xem cho đa số và quyền chỉnh sửa cho hai người phụ trách. Khóa vùng công thức để tránh sửa nhầm. Chỉ ẩn tab không đủ để bảo vệ dữ liệu nhạy cảm, vì ẩn giao diện không tương đương với giới hạn quyền truy cập.

**Tình huống 2: Bảo vệ mã khách hàng.** Nếu thay mã thật bằng token, dữ liệu gốc vẫn phải được lưu riêng và bản ánh xạ phải được kiểm soát. Đây là token hóa. Mã hóa thì biến đổi dữ liệu bằng thuật toán và cần khóa giải mã để khôi phục nội dung. Chỉ đổi tên cột hoặc ẩn tab không thực hiện hai cơ chế này.

**Tình huống 3: Tìm lại thay đổi sai.** Giả sử một cộng tác viên sửa nhầm công thức. Kiểm soát phiên bản có thể cho biết ai sửa, thời điểm và lý do nếu được ghi lại, đồng thời giúp xem lại lịch sử để phục hồi bản phù hợp. Sao lưu định kỳ cũng hỗ trợ khôi phục dữ liệu, nhưng không nhất thiết ghi lại chi tiết từng lần sửa hoặc người sửa.

## 7. Những lỗi thường gặp

- **Tổ chức tệp và bảo vệ tệp:** thư mục tốt làm dữ liệu dễ tìm; nó không tự ngăn người không có quyền mở tệp.
- **Ẩn tab và phân quyền:** tab ẩn giúp giao diện gọn hoặc che bớt nội dung khỏi người dùng thông thường, nhưng không nên được xem là biện pháp bảo mật đầy đủ.
- **Mã hóa và token hóa:** mã hóa dùng thuật toán cùng khóa để biến đổi và giải mã dữ liệu; token hóa thay dữ liệu nhạy cảm bằng mã thay thế, còn dữ liệu gốc được lưu riêng.
- **Lưu trữ và sao lưu:** lưu trữ chuyển dữ liệu cũ sang nơi riêng để giữ lâu dài; sao lưu tạo bản sao để phục hồi khi mất hoặc hỏng.
- **Quyền truy cập và kiểm soát phiên bản:** quyền xác định ai được làm gì; lịch sử phiên bản lưu lại các thay đổi.
- **Hộp thư đến và kho lưu trữ:** hộp thư đến là nơi email nhận được được lưu trong hệ thống thư điện tử; không phải thư mục quản lý phiên bản của bảng tính.

## 8. Câu hỏi ôn tập

### Câu 1

Bảo mật dữ liệu là gì?

A. Chuyển mọi tệp cũ vào một thư mục duy nhất  
B. Bảo vệ dữ liệu khỏi truy cập trái phép hoặc hư hỏng bằng biện pháp an toàn  
C. Đặt tên tệp theo ngày tạo  
D. Chỉ giữ dữ liệu trong hộp thư đến  

**Đáp án:** B. **Giải thích:** B nêu mục tiêu và cách tiếp cận của bảo mật dữ liệu. A và C là cách tổ chức tệp; D mô tả vị trí email, không phải bảo mật.

### Câu 2

Một nhóm muốn chỉ định rõ ai được xem và ai được sửa bảng tính. Nên dùng gì?

A. Quyền người dùng  
B. Lưu trữ tệp cũ  
C. Quy tắc đặt tên  
D. Token hóa  

**Đáp án:** A. **Giải thích:** Quyền người dùng kiểm soát hành động của từng người. B và C tổ chức tệp; D thay thế dữ liệu nhạy cảm bằng token.

### Câu 3

Điều gì xảy ra trong mã hóa dữ liệu?

A. Tệp được chuyển vào thư mục con  
B. Mọi dữ liệu bị xóa sau khi gửi  
C. Dữ liệu được biến đổi bằng thuật toán và cần khóa để giải mã  
D. Người dùng được tự động cấp quyền sửa  

**Đáp án:** C. **Giải thích:** C mô tả mã hóa và vai trò của khóa. A là tổ chức thư mục, B là xóa dữ liệu, còn D liên quan đến phân quyền.

### Câu 4

Khi token hóa, yếu tố nào được thay thế bằng token?

A. Các dữ liệu nhạy cảm cần bảo vệ  
B. Lịch sử tìm kiếm của mọi người dùng  
C. Tên thư mục lưu trữ  
D. Quyền truy cập của cộng tác viên  

**Đáp án:** A. **Giải thích:** Token thay thế dữ liệu nhạy cảm, còn dữ liệu gốc được lưu riêng. B, C và D không mô tả đối tượng token hóa.

### Câu 5

Nhóm cần biết ai đã sửa tệp, sửa khi nào và vì sao. Thực hành nào phù hợp nhất?

A. Ẩn tab  
B. Tạo thư mục con  
C. Đổi tên tệp mỗi ngày  
D. Kiểm soát phiên bản  

**Đáp án:** D. **Giải thích:** Kiểm soát phiên bản theo dõi thay đổi và hỗ trợ cộng tác. A chỉ ẩn tab; B và C không tạo lịch sử chỉnh sửa đáng tin cậy.

### Câu 6

Chọn nhiều lợi ích của quy tắc đặt tên nhất quán.

A. Giúp nhận biết nội dung và thời điểm của tệp  
B. Tự động mã hóa mọi tệp  
C. Giúp tìm kiếm tệp tương tự dễ hơn  
D. Cấp quyền chỉnh sửa cho đúng người  

**Đáp án:** A, C. **Giải thích:** Tên mô tả và cấu trúc thống nhất hỗ trợ nhận diện, tìm kiếm. B là mã hóa; D là quản lý quyền.

### Câu 7

Đúng hay sai: Chuyển một dự án cũ vào thư mục lưu trữ đồng nghĩa với việc đã tạo bản sao dự phòng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lưu trữ sắp xếp tệp cũ ở vị trí riêng; sao lưu tạo bản sao nhằm phục hồi khi mất hoặc hỏng. Hai thao tác có thể cùng nằm trong kế hoạch quản lý nhưng không đồng nghĩa.

### Câu 8

Một nhà phân tích gửi tệp mã hóa qua email. Điều gì cần có để người nhận đọc được dữ liệu ban đầu?

A. Tên tệp theo quy ước  
B. Quyền xem thư mục bất kỳ  
C. Khóa giải mã phù hợp  
D. Một tab bị ẩn  

**Đáp án:** C. **Giải thích:** Dữ liệu mã hóa cần khóa phù hợp để giải mã. A, B và D không khôi phục nội dung đã mã hóa.

### Câu 9

Định nghĩa nào phù hợp nhất với hộp thư đến (inbox)?

A. Kho chứa lịch sử phiên bản của mọi bảng tính  
B. Nơi lưu điện tử các email mà một cá nhân nhận được  
C. Công cụ tạo khóa mã hóa  
D. Thư mục chứa dự án đã kết thúc  

**Đáp án:** B. **Giải thích:** Hộp thư đến lưu email nhận được. A mô tả gần với lịch sử phiên bản, C là công cụ bảo mật, D là thư mục lưu trữ dự án.

### Câu 10

Đúng hay sai: Ẩn một tab bảng tính bảo đảm người dùng không có quyền sẽ không thể truy cập dữ liệu nhạy cảm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ẩn tab không thay thế quyền truy cập hoặc biện pháp bảo mật phù hợp. Cần giới hạn người được phép xem dữ liệu.

### Câu 11

Một nhóm có tệp dự án, ảnh và lịch trình. Hãy nêu một cách tổ chức thư mục giúp thành viên tìm đúng tài liệu.

**Đáp án:** Có thể tạo thư mục dự án với các thư mục con đặt tên rõ như “Lịch trình”, “Ảnh” và “Báo cáo”, rồi thống nhất nơi lưu với cả nhóm.

### Câu 12

Nêu điểm khác nhau chính giữa mã hóa và token hóa.

**Đáp án:** Mã hóa biến đổi dữ liệu bằng thuật toán và dùng khóa để giải mã. Token hóa thay dữ liệu nhạy cảm bằng token, trong khi dữ liệu gốc và bản liên kết được lưu riêng, có kiểm soát.

### Câu 13

Vì sao nhóm cần thống nhất quy tắc đặt tên và lưu trữ tệp?

**Đáp án:** Quy tắc chung giảm nhầm lẫn, giúp mọi người tìm và sử dụng đúng tệp, đồng thời hỗ trợ quản lý quyền và bảo vệ dữ liệu nhất quán.

### Câu 14

Đúng hay sai: Kiểm soát phiên bản có thể hỗ trợ cộng tác bằng cách ghi nhận lịch sử thay đổi và giảm nguy cơ ghi đè nhầm.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lịch sử thay đổi giúp nhóm theo dõi công việc và xác định thay đổi ngoài ý muốn. Nó bổ trợ chứ không thay thế việc sao lưu.

## 9. Tóm tắt kiến thức

- Tổ chức dữ liệu giúp tìm kiếm, truy cập và sử dụng tệp dễ hơn, đồng thời giảm lỗi.
- Quy tắc đặt tên nên nhất quán, mô tả nội dung và có thể nêu ngày hoặc phiên bản.
- Thư mục nhóm tệp liên quan; lưu trữ đưa dự án cũ sang nơi riêng; sao lưu tạo bản sao để phục hồi.
- Kiểm soát truy cập xác định ai được xem hoặc sửa dữ liệu.
- Mã hóa dùng thuật toán và khóa; token hóa thay dữ liệu nhạy cảm bằng token và giữ dữ liệu gốc riêng.
- Kiểm soát phiên bản theo dõi thay đổi để cộng tác và hạn chế ghi đè nhầm.
- Hộp thư đến là nơi lưu email nhận được, một thuật ngữ riêng cần phân biệt với các công cụ dữ liệu.

## 10. Bài học tiếp theo

Tiếp tục với [Kết nối cộng đồng dữ liệu và xây dựng hiện diện trực tuyến](../05-tham-gia-cong-dong-du-lieu/01-ket-noi-cong-dong-va-hien-dien-truc-tuyen.md) để tìm hiểu cách tham gia cộng đồng nghề nghiệp và xây dựng hiện diện trực tuyến.
