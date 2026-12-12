---
id: "gda-prepare--29"
title: "Bảo mật bảng tính: khóa ô, quyền truy cập, mật khẩu và ẩn tab"
description: "Bạn sẽ phân biệt và áp dụng các lớp bảo vệ bảng tính để hạn chế truy cập trái phép, tránh sửa nhầm và chia sẻ đúng vai trò."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bao-mat-du-lieu", "bang-tinh"]
objectives:
  - "Giải thích mục đích và giới hạn của các tính năng bảo mật bảng tính."
  - "So sánh bảo vệ vùng dữ liệu, quyền chia sẻ, mã hóa bằng mật khẩu và ẩn tab."
  - "Liệt kê các bước chọn quyền phù hợp khi cộng tác trên bảng tính."
  - "Vận dụng cách bảo vệ công thức và dữ liệu gốc trong một tình huống nhóm."
prerequisites:
  - "Tổ chức dữ liệu gọn gàng: quy tắc đặt tên, thư mục và lưu trữ"
assessment: true
---

# Bảo mật bảng tính: khóa ô, quyền truy cập, mật khẩu và ẩn tab

> [!SUMMARY] Tóm tắt nhanh
> Bảo vệ bảng tính cần nhiều lớp: cấp đúng quyền cho đúng người, hạn chế sửa nhầm, và bảo vệ tệp khi lưu hoặc gửi. Khóa ô hay ẩn tab hữu ích, nhưng không thay thế quyền truy cập và mã hóa.

## 1. Tổng quan

Một bảng tính có thể chứa dữ liệu, công thức và kết quả phân tích quan trọng. Khi nhiều người cùng làm việc, người có quyền quá rộng có thể xem dữ liệu không phù hợp hoặc vô tình làm hỏng công thức. Bài này thuộc Module Tổ chức và bảo vệ dữ liệu, tiếp nối việc sắp xếp tệp bằng cách tập trung vào ai được truy cập và họ có thể làm gì. Ta sẽ phân biệt khả năng của Google Sheets và Excel, đồng thời nhận diện giới hạn của từng biện pháp.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và giới hạn của các tính năng bảo mật bảng tính.
- [ ] So sánh bảo vệ vùng dữ liệu, quyền chia sẻ, mã hóa bằng mật khẩu và ẩn tab.
- [ ] Liệt kê các bước chọn quyền phù hợp khi cộng tác trên bảng tính.
- [ ] Vận dụng cách bảo vệ công thức và dữ liệu gốc trong một tình huống nhóm.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Tổ chức dữ liệu gọn gàng: quy tắc đặt tên, thư mục và lưu trữ](./01-to-chuc-du-lieu-quy-tac-dat-ten-thu-muc-luu-tru.md). Hãy nhớ rằng tên tệp, thư mục và vị trí lưu trữ rõ ràng giúp người dùng tìm đúng phiên bản và hạn chế chia sẻ nhầm. Bảng tính thường có nhiều vùng với mục đích khác nhau: vùng nhập liệu, vùng công thức và vùng kết quả.

## 4. Thử đoán trước

1. Khóa một ô công thức có ngăn được người không có quyền mở tệp xem nội dung không?
2. Nếu ẩn một tab chứa dữ liệu nhạy cảm, người được chia sẻ tệp có chắc chắn không thể xem tab đó không?
3. Khi gửi một tệp Excel qua email, biện pháp nào bảo vệ nội dung nếu tệp bị người khác lấy được?

## 5. Kiến thức cốt lõi

### 5.1. Bảo mật là kiểm soát nhiều rủi ro

**Data security** (bảo mật dữ liệu) là việc bảo vệ dữ liệu khỏi truy cập trái phép, thay đổi, mất mát hoặc hỏng hóc. Mục tiêu bao gồm ngăn người không có thẩm quyền truy cập, giảm rủi ro do lỗi người dùng hoặc phần mềm độc hại, và giữ dữ liệu có thể dùng được khi cần. Dữ liệu là tài sản của tổ chức; nếu bị lộ hoặc sai lệch, phân tích và quyết định kinh doanh có thể bị ảnh hưởng.

Ba khía cạnh thường dùng để diễn giải mục tiêu này là tính bí mật (chỉ người phù hợp được xem), tính toàn vẹn (dữ liệu không bị sửa sai trái phép) và tính khả dụng (người được phép có thể dùng dữ liệu khi cần). Bảo mật không chỉ là đặt mật khẩu.

### 5.2. Bốn lớp bảo vệ bảng tính

| Biện pháp | Tác dụng chính | Không đảm bảo điều gì |
|---|---|---|
| Quyền truy cập/chia sẻ | Chọn ai được xem hoặc chỉnh sửa tệp | Không tự bảo vệ bản tải xuống nếu người đó được phép tải |
| Bảo vệ ô hoặc trang tính | Hạn chế sửa vùng quan trọng, như công thức | Không nhất thiết ngăn xem nội dung |
| Mật khẩu mã hóa tệp | Bảo vệ nội dung tệp khi lưu hoặc gửi | Không thay thế việc quản lý mật khẩu an toàn |
| Ẩn tab | Giảm rối mắt hoặc che vùng khỏi giao diện thông thường | Không phải biện pháp bảo mật dữ liệu nhạy cảm |

### 5.3. Bảo vệ ô và công thức

**Sheet protection** (bảo vệ trang tính hoặc vùng) cho phép hạn chế chỉnh sửa một số ô, vùng dữ liệu hoặc trang tính. Cả Google Sheets và Excel đều có cách bảo vệ phần quan trọng. Khi cộng tác, người phụ trách có thể khóa ô công thức, trong khi vẫn cho phép nhập dữ liệu vào những ô đã định. Điều này giúp giữ các phép tính chính xác và dữ liệu nhất quán.

### 5.4. Quyền truy cập và vai trò

**Access control** (kiểm soát quyền truy cập) xác định ai có thể làm gì với bảng tính. Tùy công cụ, vai trò có thể gồm xem, nhận xét hoặc chỉnh sửa. Chỉ cấp quyền phù hợp với nhiệm vụ: người chỉ cần đọc báo cáo không nhất thiết cần quyền sửa. Phân quyền theo người hoặc nhóm tạo các lớp truy cập và giảm việc người dùng xem hay thay đổi nội dung ngoài vai trò của họ.

### 5.5. Khác biệt giữa Google Sheets và Excel

Google Sheets thường được chia sẻ trực tuyến qua menu Chia sẻ; chủ sở hữu chọn người hoặc nhóm và cấp quyền xem hoặc chỉnh sửa. Có thể tạo bản sao để người khác làm việc mà không thay đổi bản gốc. Excel có thể mã hóa tệp bằng mật khẩu trước khi gửi email, nhờ vậy nội dung được bảo vệ nếu tệp bị truy cập ngoài ý muốn. Excel cũng có chức năng bảo vệ trang tính. Tên menu và cách thao tác thay đổi theo phiên bản, nhưng nguyên tắc vẫn là chọn biện pháp theo rủi ro.

### 5.6. Ẩn và hiện tab

**Hide sheet** (ẩn trang tính/tab) giúp giao diện gọn hơn hoặc tạm ẩn một phần dữ liệu trong cả Google Sheets và Excel. Tab ẩn có thể được hiện lại; vì thế ẩn chủ yếu hỗ trợ bố cục và giảm truy cập tình cờ, không thay thế phân quyền hay mã hóa.

Quy trình khái quát:

```mermaid
flowchart LR
A["Xác định dữ liệu"] --> B["Chọn người cần truy cập"]
B --> C["Cấp quyền phù hợp"]
C --> D["Bảo vệ ô và công thức"]
D --> E["Mã hóa tệp khi cần"]
```

## 6. Giải thích chi tiết

### Chọn biện pháp từ mối đe dọa

Trước hết, hãy hỏi mình đang ngăn rủi ro nào. Nếu vấn đề là đồng nghiệp sửa nhầm công thức, bảo vệ vùng là phù hợp. Nếu người ngoài nhóm không nên mở bảng tính, hãy giới hạn quyền chia sẻ hoặc mã hóa tệp. Nếu tab chứa dữ liệu không liên quan làm giao diện rối, có thể ẩn tab. Một tính năng không thể giải quyết mọi rủi ro.

Quyền truy cập còn liên quan tới cấp tệp. Một người được quyền chỉnh sửa tệp thường có thể thay đổi nhiều nội dung, trừ những vùng đã được bảo vệ theo cấu hình. Hãy kiểm tra cả quyền chia sẻ lẫn vùng được bảo vệ, thay vì mặc định rằng một trong hai là đủ. Cần xem lại quyền khi thành viên rời nhóm hoặc nhiệm vụ kết thúc.

> [!TIP] Cấp quyền tối thiểu
> Cấp quyền vừa đủ để người dùng hoàn thành công việc. Người chỉ cần đọc nên được xem; người nhập liệu chỉ nên sửa vùng cần nhập nếu công cụ và thiết lập cho phép.

> [!WARNING] Ẩn không phải bảo mật
> Tab bị ẩn vẫn có thể được hiện lại bởi người có quyền phù hợp, hoặc nội dung có thể xuất hiện trong bản sao hay tệp đã tải xuống. Không dùng tính năng ẩn để bảo vệ thông tin nhạy cảm.

> [!NOTE] Khóa khác mã hóa
> Bảo vệ ô chủ yếu hạn chế thao tác chỉnh sửa trong bảng tính. Mã hóa tệp bảo vệ nội dung ở trạng thái lưu trữ hoặc khi gửi, yêu cầu mật khẩu để mở. Hãy phân biệt mục tiêu của hai biện pháp.

### Mật khẩu và chia sẻ an toàn

Mật khẩu mã hóa tệp Excel có thể giúp bảo vệ tệp gửi qua email. Người nhận cần mật khẩu để mở tệp; gửi mật khẩu qua một kênh khác giúp giảm nguy cơ một email bị lộ cung cấp cả tệp lẫn mật khẩu. Cần lưu mật khẩu ở nơi an toàn và chia sẻ chỉ với người có thẩm quyền. Tài liệu khóa học cũng nêu xác thực đa yếu tố (**multi-factor authentication**, xác thực đa yếu tố) như một biện pháp bổ sung để giảm nguy cơ truy cập trái phép vào tài khoản. Đây là bảo vệ tài khoản, không phải khóa ô.

Trong Google Sheets, chia sẻ trực tuyến cho phép quản lý ai xem hoặc sửa. Nếu muốn người khác thử phân tích mà dữ liệu gốc không bị thay đổi, tạo bản sao có thể phù hợp; hãy cân nhắc loại bỏ dữ liệu không cần thiết trước khi chia sẻ bản sao.

## 7. Ví dụ minh họa

Giả sử nhóm phân tích có bảng doanh thu theo tháng. Tab “Nhập liệu” dành cho nhân viên ghi số liệu; tab “Tổng hợp” có công thức; tab “Hướng dẫn” mô tả cách sử dụng. Một số thành viên chỉ cần xem kết quả.

1. **Xác định nhu cầu:** người nhập liệu cần sửa số liệu; người quản lý cần xem báo cáo; chuyên viên phân tích duy trì công thức.
2. **Chọn quyền:** trong Google Sheets, chia sẻ trực tuyến cho từng người hoặc nhóm. Cấp quyền xem cho người chỉ cần đọc; chỉ cấp quyền chỉnh sửa cho người thực sự cần làm việc trên tệp.
3. **Bảo vệ công thức:** bảo vệ vùng công thức ở “Tổng hợp” để giảm nguy cơ sửa nhầm. Lý do là sai một công thức có thể làm thay đổi kết quả tổng hợp.
4. **Giữ bản gốc:** nếu cần cho nhóm khác thử nghiệm, tạo bản sao thay vì để họ sửa tệp chuẩn. Kiểm tra nội dung bản sao trước khi chia sẻ.
5. **Không dựa vào ẩn:** ẩn một tab hướng dẫn cũ có thể làm giao diện gọn hơn, nhưng không ẩn tab “Nhập liệu” để che dữ liệu nhạy cảm. Với dữ liệu nhạy cảm, giới hạn quyền hoặc loại bỏ dữ liệu khỏi bản chia sẻ.
6. **Nếu dùng Excel qua email:** mã hóa tệp bằng mật khẩu trước khi gửi và chia mật khẩu qua kênh riêng. Như vậy, người lấy được tệp vẫn cần mật khẩu để mở.

Mỗi bước nhắm tới một rủi ro riêng: xem trái phép, chỉnh sửa sai hoặc thay đổi bản gốc. Kết hợp biện pháp giúp tính bí mật, toàn vẹn và khả dụng được duy trì tốt hơn.

## 8. Thực hành

Bạn chuẩn bị một bảng tính có dữ liệu khảo sát, công thức tính tỷ lệ và một tab chứa hướng dẫn. Nhóm gồm người nhập dữ liệu, người chỉ xem kết quả và một nhóm cộng tác viên cần thử nghiệm bản sao. Hãy viết kế hoạch bảo vệ ngắn theo checklist.

- [ ] Nêu quyền phù hợp cho người nhập dữ liệu và người xem.
- [ ] Chỉ ra vùng nào cần bảo vệ và lý do.
- [ ] Nêu cách để cộng tác viên thử nghiệm mà không sửa bản chuẩn.
- [ ] Nêu khi nào ẩn tab có ích và vì sao không dùng nó để che dữ liệu nhạy cảm.
- [ ] Nêu cách xử lý nếu gửi tệp Excel qua email.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Cấp quyền chỉnh sửa cho người nhập liệu nếu cần cập nhật tệp; cấp quyền xem cho người chỉ đọc kết quả. Bảo vệ các ô công thức để tránh sửa nhầm, nhưng vẫn kiểm tra quyền chia sẻ. Tạo bản sao cho cộng tác viên và loại bỏ dữ liệu không cần thiết trước khi chia sẻ. Có thể ẩn tab hướng dẫn để giao diện gọn hơn, nhưng không xem đó là bảo mật. Nếu gửi Excel qua email, mã hóa tệp bằng mật khẩu và chuyển mật khẩu qua kênh riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khóa ô với khóa tệp** — khóa ô hạn chế chỉnh sửa vùng; khóa hoặc mã hóa tệp hạn chế mở nội dung.
- **Nhầm ẩn tab với phân quyền** — ẩn làm giao diện gọn; phân quyền quyết định ai được truy cập.
- **Nhầm quyền chỉnh sửa với quyền xem** — quyền chỉnh sửa cho phép thay đổi nội dung; chỉ cấp nếu nhiệm vụ cần.
- **Nhầm tạo bản sao với bảo vệ tự động** — bản sao giữ bản gốc khỏi bị sửa trực tiếp, nhưng bản sao vẫn cần được chia sẻ đúng cách.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho các gợi ý sau vào ghi chú cá nhân:

1. Bảo mật dữ liệu giúp ngăn những loại rủi ro nào?
2. Vì sao khóa công thức hữu ích khi cộng tác?
3. Khi nào nên dùng quyền chia sẻ, khi nào nên mã hóa tệp?
4. Vì sao không thể dùng tab ẩn để bảo vệ dữ liệu nhạy cảm?

## 11. Câu hỏi ôn tập

### Câu 1

Một công thức quan trọng thường bị đồng nghiệp vô tình ghi đè. Biện pháp trực tiếp nhất là gì?

A. Bảo vệ ô hoặc vùng công thức  
B. Ẩn toàn bộ bảng tính  
C. Đổi tên tệp  
D. Tạo thêm tab trống  

**Đáp án:** A. **Giải thích:** Bảo vệ vùng hạn chế chỉnh sửa công thức. Ẩn tab không khóa công thức; đổi tên và thêm tab không ngăn chỉnh sửa.

### Câu 2

Trong Google Sheets, cách nào phù hợp nhất để người quản lý chỉ xem bảng tính?

A. Gửi mật khẩu Excel  
B. Ẩn các tab nhập liệu  
C. Cấp quyền xem qua tùy chọn chia sẻ  
D. Khóa mọi ô rồi cấp quyền chỉnh sửa  

**Đáp án:** C. **Giải thích:** Chia sẻ cho phép cấp quyền xem cho đúng người. Ẩn tab không thay quyền; mật khẩu Excel không phải cách quản lý quyền Google Sheets; cấp quyền chỉnh sửa là quá rộng.

### Câu 3

Khi gửi tệp Excel qua email và muốn nội dung cần mật khẩu để mở, nên làm gì?

A. Ẩn trang tính trước  
B. Mã hóa tệp bằng mật khẩu  
C. Đổi màu chữ thành trắng  
D. Chỉ bảo vệ công thức  

**Đáp án:** B. **Giải thích:** Mã hóa bằng mật khẩu bảo vệ nội dung tệp khi mở. Ẩn trang tính, đổi màu chữ và khóa công thức không mã hóa toàn bộ tệp.

### Câu 4

Những biện pháp nào có thể giúp bảo vệ bảng tính khi làm việc nhóm? (chọn nhiều)

A. Cấp quyền xem hoặc chỉnh sửa theo vai trò  
B. Dùng tab ẩn làm biện pháp duy nhất để che dữ liệu nhạy cảm  
C. Bảo vệ vùng công thức quan trọng  
D. Tạo bản sao để người khác thử nghiệm mà không sửa bản gốc  

**Đáp án:** A, C, D. **Giải thích:** Phân quyền, bảo vệ vùng và bản sao giải quyết các nhu cầu khác nhau. Tab ẩn không bảo vệ dữ liệu nhạy cảm.

### Câu 5

Ẩn một tab có nghĩa là người được chia sẻ tệp không thể truy cập dữ liệu trong tab đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tab ẩn có thể được hiện lại và không thay thế kiểm soát quyền truy cập.

### Câu 6

Biện pháp nào phù hợp nhất nếu mục tiêu là làm giao diện bảng tính lớn bớt rối, không phải bảo vệ thông tin bí mật?

A. Mã hóa toàn bộ ổ đĩa  
B. Cấp quyền chỉnh sửa cho mọi người  
C. Xóa mọi công thức  
D. Ẩn tab ít dùng  

**Đáp án:** D. **Giải thích:** Ẩn tab ít dùng giảm rối mắt. Các lựa chọn khác không giải quyết mục tiêu bố cục hoặc làm tăng rủi ro.

### Câu 7

Nêu ngắn gọn sự khác nhau giữa bảo vệ ô và mã hóa tệp.

**Đáp án:** Bảo vệ ô hạn chế chỉnh sửa vùng cụ thể trong bảng tính. Mã hóa tệp yêu cầu mật khẩu để mở nội dung tệp, hữu ích khi lưu hoặc gửi tệp.

## 12. Tóm tắt kiến thức

- Bảo mật dữ liệu nhằm ngăn truy cập trái phép, sửa đổi sai, mất mát và hỏng hóc.
- Google Sheets và Excel đều có cách bảo vệ ô hoặc trang tính để giữ công thức và dữ liệu nhất quán.
- Quyền truy cập xác định ai được xem hoặc chỉnh sửa; hãy cấp đúng theo vai trò.
- Excel có thể mã hóa tệp bằng mật khẩu; Google Sheets quản lý chia sẻ trực tuyến và có thể tạo bản sao để giữ bản gốc.
- Ẩn tab giúp giảm rối mắt nhưng không phải biện pháp bảo mật dữ liệu nhạy cảm.
- Phối hợp phân quyền, bảo vệ vùng và mã hóa khi phù hợp để bảo vệ tính bí mật, toàn vẹn và khả dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Mã hóa, token hóa và kiểm soát phiên bản](./03-ma-hoa-token-hoa-va-kiem-soat-phien-ban.md) để tìm hiểu thêm các cách bảo vệ dữ liệu và theo dõi thay đổi theo thời gian.
