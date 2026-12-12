---
id: "gda-prepare--30"
title: "Mã hóa, token hóa và kiểm soát phiên bản"
description: "Giải thích cách bảo vệ dữ liệu bằng mã hóa, token hóa và kiểm soát phiên bản, đồng thời chọn cách phù hợp cho từng tình huống."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bao-mat-du-lieu", "kiem-soat-phien-ban"]
objectives:
  - "Giải thích mục đích và nguyên tắc của bảo mật dữ liệu."
  - "So sánh mã hóa, token hóa và băm một chiều."
  - "Mô tả lợi ích và giới hạn của kiểm soát phiên bản trong làm việc nhóm."
  - "Vận dụng các khái niệm để chọn cách bảo vệ và quản lý dữ liệu phù hợp."
prerequisites:
  - "Bảo mật bảng tính: khóa ô, quyền truy cập, mật khẩu và ẩn tab"
assessment: true
---

# Mã hóa, token hóa và kiểm soát phiên bản

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt cách bảo vệ dữ liệu nhạy cảm với cách theo dõi thay đổi trong tệp. Chọn đúng biện pháp giúp dữ liệu vừa được bảo vệ vừa sẵn sàng cho công việc phân tích.

## 1. Tổng quan

Trong Module 4, bạn đã học cách tổ chức tệp và giới hạn quyền truy cập vào bảng tính. Bài này mở rộng sang ba công cụ quan trọng: mã hóa, token hóa và kiểm soát phiên bản. Hai công cụ đầu giúp bảo vệ dữ liệu nhạy cảm; công cụ thứ ba giúp nhóm biết thay đổi nào đã xảy ra, do ai thực hiện và có thể phục hồi công việc. Nhà phân tích dữ liệu cần cân bằng bảo mật với khả năng truy cập kịp thời để phân tích không bị chậm và độ chính xác không bị ảnh hưởng.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và nguyên tắc của bảo mật dữ liệu.
- [ ] So sánh mã hóa, token hóa và băm một chiều.
- [ ] Mô tả lợi ích và giới hạn của kiểm soát phiên bản trong làm việc nhóm.
- [ ] Vận dụng các khái niệm để chọn cách bảo vệ và quản lý dữ liệu phù hợp.

## 3. Kiến thức cần chuẩn bị

Trong [Bảo mật bảng tính: khóa ô, quyền truy cập, mật khẩu và ẩn tab](./02-bao-mat-bang-tinh-khoa-quyen-truy-cap-va-an-tab.md), bạn đã phân biệt bảo vệ ô với việc kiểm soát ai có thể mở hoặc xem tệp. Hãy nhớ rằng quyền truy cập nên được cấp theo nhu cầu công việc. Một thao tác như ẩn tab không thay thế việc bảo vệ dữ liệu nhạy cảm ở cấp độ phù hợp.

## 4. Thử đoán trước

1. Nếu một tệp bị lấy cắp, điều gì khiến nội dung đã mã hóa khó bị đọc?
2. Token có phải là dữ liệu gốc đã được biến đổi để giải mã lại bằng khóa không?
3. Khi nhiều người sửa cùng một tệp, thông tin nào giúp nhóm truy ra thay đổi và phục hồi phiên bản trước?

## 5. Kiến thức cốt lõi

### 5.1. Bảo mật dữ liệu bảo vệ điều gì?

**Data security** (bảo mật dữ liệu) là việc bảo vệ dữ liệu khỏi truy cập trái phép và khỏi hư hỏng. Các biện pháp an toàn nhằm duy trì tính bảo mật và tính toàn vẹn của dữ liệu. Tính bảo mật nghĩa là chỉ người hoặc ứng dụng được phép mới xem được dữ liệu. Tính toàn vẹn nghĩa là dữ liệu không bị thay đổi hoặc phá hỏng ngoài ý muốn.

Mục đích trực tiếp là ngăn người không có quyền truy cập hoặc xem dữ liệu nhạy cảm. Với nhà phân tích, thách thức là bảo vệ dữ liệu mà vẫn cho người có nhiệm vụ hợp lệ truy cập đúng lúc. Nếu kiểm soát quá lỏng, dữ liệu có thể bị lộ; nếu quy trình quá rườm rà, phân tích bị trì hoãn hoặc sai lệch vì người phân tích thiếu dữ liệu cần thiết.

### 5.2. Mã hóa: biến đổi dữ liệu bằng thuật toán và khóa

**Encryption** (mã hóa) dùng một thuật toán để biến đổi dữ liệu thành dạng không thể đọc được đối với người không được phép. **Key** (khóa) phù hợp được dùng để giải mã, đưa dữ liệu về dạng ban đầu. Vì vậy, người dùng hoặc ứng dụng cần có khóa giải mã mới có thể truy cập và sử dụng nội dung gốc.

Mã hóa phù hợp khi cần bảo vệ dữ liệu trong lúc lưu trữ hoặc truyền đi. Khóa phải được quản lý an toàn: nếu người không có quyền lấy được khóa, họ có thể giải mã dữ liệu. Mã hóa không tự quyết định ai được quyền dùng tệp; quyền truy cập và quản lý khóa vẫn quan trọng.

### 5.3. Token hóa: thay dữ liệu nhạy cảm bằng đại diện

**Tokenization** (token hóa, hay thay dữ liệu bằng token) thay dữ liệu nhạy cảm bằng một giá trị được tạo ngẫu nhiên gọi là **token**. Dữ liệu gốc được lưu riêng và có liên kết với token. Chỉ người dùng hoặc ứng dụng có quyền truy cập vào bản đồ ánh xạ token mới có thể tìm lại dữ liệu gốc.

Token hóa giúp hệ thống phân tích làm việc với giá trị thay thế mà không phải đưa dữ liệu nhạy cảm vào mọi bảng hoặc quy trình. Nếu nơi chứa token bị xâm nhập, dữ liệu gốc vẫn có thể được bảo vệ ở nơi lưu riêng. Lợi ích này phụ thuộc vào việc bảo vệ kho dữ liệu gốc và bản đồ token; nếu một trong hai bị truy cập trái phép, rủi ro vẫn còn.

### 5.4. Phân biệt mã hóa, token hóa và băm

**Hashing** (băm một chiều) biến dữ liệu thành một giá trị băm theo cách thông thường không nhằm khôi phục dữ liệu ban đầu. Nó khác với mã hóa, vốn được thiết kế để giải mã bằng khóa. Token hóa cũng khác: token là giá trị thay thế, còn dữ liệu gốc được lưu riêng và tra cứu thông qua bản đồ token.

| Cách làm | Điều xảy ra với dữ liệu | Có thể lấy lại dữ liệu gốc? | Điều cần bảo vệ |
|---|---|---|---|
| Mã hóa | Thuật toán biến đổi dữ liệu | Có, bằng khóa giải mã phù hợp | Khóa và dữ liệu đã mã hóa |
| Token hóa | Thay dữ liệu bằng token; dữ liệu gốc lưu riêng | Có, qua bản đồ token có quyền truy cập | Kho dữ liệu gốc và bản đồ token |
| Băm một chiều | Tạo giá trị băm từ dữ liệu | Không nhằm giải mã ngược | Quy trình và giá trị băm theo mục đích sử dụng |

### 5.5. Kiểm soát phiên bản giúp cộng tác có dấu vết

**Version control** (kiểm soát phiên bản) theo dõi các thay đổi trong tệp, bao gồm ai thay đổi, khi nào và vì sao. Nó giúp ngăn ghi đè nhầm, giảm nhầm lẫn và hỗ trợ cộng tác. Trong dự án nhóm, mỗi thành viên có thể làm trên phần khác nhau của cùng một tệp; lịch sử phiên bản giúp nhóm xác định thay đổi nào đã được thêm và khôi phục công việc khi có lỗi.

Kiểm soát phiên bản cũng hỗ trợ thử nghiệm ý tưởng: nhóm có thể theo dõi các lần sửa và giảm nguy cơ mất dữ liệu hoặc công việc do thay đổi ngoài ý muốn. Tuy nhiên, lịch sử sửa đổi không thay cho quyền truy cập, mã hóa hay sao lưu. Những chức năng này giải quyết các vấn đề khác nhau.

### 5.6. Ba lớp bảo vệ trong quy trình

```mermaid
flowchart TD
  A["Giới hạn người được phép truy cập"] --> B["Mã hóa dữ liệu bằng thuật toán và khóa"]
  A --> C["Thay dữ liệu nhạy cảm bằng token"]
  B --> D["Theo dõi thay đổi bằng kiểm soát phiên bản"]
  C --> D
```

Sơ đồ nhấn mạnh rằng các biện pháp có thể bổ sung cho nhau. Kiểm soát phiên bản lưu lại lịch sử làm việc; mã hóa và token hóa bảo vệ nội dung nhạy cảm theo những cơ chế khác nhau.

## 6. Giải thích chi tiết

### 6.1. Vì sao phải cân bằng bảo mật và khả năng sử dụng?

Một nhà phân tích cần dữ liệu đủ đầy và đúng lúc để trả lời câu hỏi kinh doanh. Nếu dữ liệu cần thiết bị khóa khỏi người có trách nhiệm, phân tích sẽ chậm hoặc phải dựa trên dữ liệu thiếu. Ngược lại, nếu mọi người đều được xem dữ liệu nhạy cảm, tổ chức có thể để lộ thông tin cho người không cần biết. Cách tiếp cận hợp lý là xác định ai cần dữ liệu nào, cho mục đích gì, rồi chọn biện pháp bảo vệ tương ứng.

> [!TIP] Chọn theo rủi ro
> Hãy hỏi: dữ liệu nào nhạy cảm, ai cần sử dụng, và dữ liệu gốc phải được khôi phục hay chỉ cần giá trị thay thế? Câu trả lời giúp chọn mã hóa hoặc token hóa.

### 6.2. Cách suy nghĩ về mã hóa

Mã hóa bảo vệ khả năng đọc dữ liệu bằng cách yêu cầu khóa giải mã. Thuật toán biến đổi dữ liệu; khóa kiểm soát việc khôi phục dạng ban đầu. Do đó, không nên xem việc “đã mã hóa” là đủ nếu khóa được chia sẻ rộng hoặc lưu ở nơi không an toàn. Khi phân tích cần dữ liệu gốc, người dùng được cấp quyền phải có khả năng giải mã theo quy trình phù hợp.

### 6.3. Cách suy nghĩ về token hóa

Token có thể xuất hiện trong bảng phân tích thay cho thông tin nhạy cảm. Bản đồ token và kho dữ liệu gốc được giữ riêng. Việc tách này giảm số nơi lưu dữ liệu nhạy cảm, nhưng không làm chúng biến mất hoàn toàn. Nếu cần đối chiếu với khách hàng thật, người dùng phải có quyền truy cập bản đồ ánh xạ.

> [!WARNING] Token không tự bảo vệ
> Token không thể thay thế việc bảo vệ kho chứa dữ liệu gốc và bản đồ ánh xạ. Nếu cả hai bị lộ cho người không có quyền, họ có thể liên kết token trở lại dữ liệu thật.

### 6.4. Lịch sử thay đổi không phải bảo mật nội dung

Kiểm soát phiên bản cho nhóm biết ai đã sửa, lúc nào và vì sao; nhờ đó giảm xung đột và mất công việc. Nhưng người có quyền mở tệp vẫn có thể xem nội dung nếu tệp không được bảo vệ bằng cơ chế truy cập thích hợp. Tương tự, mã hóa không cho biết thành viên nào đã sửa một ô. Nhiều biện pháp có thể cần phối hợp để giải quyết các nhu cầu khác nhau.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích dữ liệu giao dịch. Tệp có mã khách hàng, thông tin giao dịch và một số trường cần bảo vệ. Nhiều thành viên cùng cập nhật bảng tính, và nhóm cần biết cách phục hồi nếu có người ghi đè nhầm.

1. **Xác định nhu cầu.** Nhóm cần phân tích xu hướng giao dịch, nhưng không phải ai cũng cần xem thông tin nhận dạng. Việc này giúp giới hạn dữ liệu được dùng thường xuyên.
2. **Chọn token hóa cho trường nhận dạng trong bảng phân tích.** Thay mã khách hàng thật bằng token ngẫu nhiên. Dữ liệu gốc và bản đồ ánh xạ được lưu riêng, chỉ người hoặc ứng dụng có quyền mới tra lại được.
3. **Mã hóa nơi lưu hoặc truyền dữ liệu nhạy cảm.** Khi cần bảo vệ dữ liệu gốc, nhóm sử dụng mã hóa và quản lý khóa giải mã cho đúng người có nhiệm vụ.
4. **Bật kiểm soát phiên bản cho tệp làm việc.** Khi một thành viên thay công thức hoặc ghi đè dữ liệu, lịch sử giúp xác định ai sửa, khi nào, vì sao và có thể trở về phiên bản phù hợp.
5. **Kiểm tra khả năng truy cập.** Thành viên phân tích được dùng dữ liệu cần thiết; người không có nhiệm vụ không được xem dữ liệu gốc hay bản đồ token.

Lý do chọn nhiều biện pháp là mỗi biện pháp giải quyết một vấn đề: mã hóa bảo vệ khả năng đọc, token hóa giảm việc phơi bày dữ liệu gốc trong quy trình, còn kiểm soát phiên bản quản lý thay đổi và cộng tác.

## 8. Thực hành

Một nhóm phân tích cần làm việc trên dữ liệu hồ sơ có trường nhận dạng cá nhân. Nhiều người cùng chỉnh sửa tệp; nhóm phải giới hạn người có thể xem dữ liệu gốc và tránh mất công việc khi có sửa nhầm.

Hãy tự đề xuất cách sử dụng mã hóa, token hóa và kiểm soát phiên bản. Sau đó đánh dấu checklist:

- [ ] Nêu rõ biện pháp nào bảo vệ nội dung bằng thuật toán và khóa.
- [ ] Nêu rõ biện pháp nào thay dữ liệu nhạy cảm bằng giá trị ngẫu nhiên.
- [ ] Chỉ ra nơi lưu dữ liệu gốc và bản đồ token cần được kiểm soát.
- [ ] Giải thích kiểm soát phiên bản lưu lại điều gì và không thay thế điều gì.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể mã hóa dữ liệu gốc khi lưu trữ hoặc truyền đi, đồng thời chỉ cấp khóa giải mã cho người có nhiệm vụ. Trong bảng dùng để phân tích thường xuyên, thay trường nhận dạng bằng token; giữ dữ liệu gốc và bản đồ token riêng, giới hạn người có quyền truy cập. Dùng kiểm soát phiên bản để ghi lại ai sửa tệp, khi nào và vì sao, và để giảm nguy cơ ghi đè hoặc mất công việc. Kiểm soát phiên bản không thay cho mã hóa, token hóa hay phân quyền truy cập.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mã hóa với token hóa** — mã hóa biến đổi dữ liệu bằng thuật toán và có thể giải mã bằng khóa; token hóa thay dữ liệu bằng token, còn dữ liệu gốc lưu riêng.
- **Nhầm token với dữ liệu đã mã hóa** — token không nhất thiết là dạng biến đổi có thể giải mã; muốn liên kết về dữ liệu gốc phải truy cập bản đồ token.
- **Nhầm băm với mã hóa** — băm một chiều không nhằm khôi phục dữ liệu bằng khóa; mã hóa được thiết kế để giải mã.
- **Nhầm kiểm soát phiên bản với bảo mật truy cập** — lịch sử thay đổi hỗ trợ cộng tác và phục hồi, nhưng không tự ngăn người không có quyền xem nội dung.

## 10. Giải thích bằng lời của bạn

1. Bảo mật dữ liệu bảo vệ dữ liệu khỏi những rủi ro nào?
2. Mã hóa hoạt động ra sao và khóa có vai trò gì?
3. Token hóa khác mã hóa và băm một chiều ở điểm nào?
4. Kiểm soát phiên bản giúp nhóm phân tích cộng tác và tránh mất công việc ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Bảo mật dữ liệu liên quan đến việc áp dụng điều gì để bảo vệ dữ liệu khỏi truy cập trái phép hoặc bị hư hỏng?

A. Quy trình phân loại thư mục  
B. Các biện pháp an toàn  
C. Chiến lược siêu dữ liệu  
D. Xác thực dữ liệu  

**Đáp án:** B. **Giải thích:** Các biện pháp an toàn bảo vệ dữ liệu khỏi truy cập trái phép hoặc hư hỏng. Phân loại thư mục và siêu dữ liệu hỗ trợ tổ chức, còn xác thực dữ liệu tập trung vào kiểm tra dữ liệu.

### Câu 2

Biện pháp nào dùng thuật toán để biến đổi dữ liệu và cần khóa giải mã phù hợp để đưa dữ liệu về dạng ban đầu?

A. Bảo vệ bằng mật khẩu  
B. Các tab ẩn  
C. Xác thực AI  
D. Mã hóa  

**Đáp án:** D. **Giải thích:** Mã hóa biến đổi dữ liệu bằng thuật toán; khóa giải mã cho phép khôi phục dạng ban đầu. Mật khẩu, tab ẩn và xác thực không mô tả cơ chế này.

### Câu 3

Khi dùng token hóa, thành phần nào được thay bằng mã ngẫu nhiên?

A. Các trường dữ liệu cần được bảo vệ  
B. Dòng mã trong một truy vấn  
C. Lịch sử tìm kiếm của người dùng  
D. Vị trí của người dùng  

**Đáp án:** A. **Giải thích:** Token hóa thay dữ liệu nhạy cảm cần bảo vệ bằng token ngẫu nhiên. Các lựa chọn khác không mô tả đối tượng được thay thế trong cơ chế này.

### Câu 4

Thực hành nào giúp cộng tác viên theo dõi ai đã sửa tệp, sửa khi nào và vì sao?

A. Kiểm soát phiên bản  
B. Xác thực  
C. Bảo vệ bằng mật khẩu  
D. Phân loại thư mục  

**Đáp án:** A. **Giải thích:** Kiểm soát phiên bản lưu dấu vết thay đổi và hỗ trợ cộng tác. Xác thực, mật khẩu và phân loại thư mục không tự cung cấp lịch sử sửa đổi như vậy.

### Câu 5

Cách nào mô tả đúng token hóa? (chọn nhiều)

A. Dữ liệu gốc được lưu riêng và liên kết với token.  
B. Dữ liệu gốc luôn được khôi phục bằng khóa giải mã.  
C. Người có quyền truy cập bản đồ token có thể tra lại dữ liệu gốc.  
D. Token hóa khiến dữ liệu gốc không cần được bảo vệ nữa.  

**Đáp án:** A, C. **Giải thích:** Dữ liệu gốc được lưu riêng và việc tra cứu phụ thuộc quyền truy cập bản đồ token. Token hóa không đồng nghĩa giải mã bằng khóa và không loại bỏ nhu cầu bảo vệ dữ liệu gốc.

### Câu 6

Đúng hay sai: Kiểm soát phiên bản tự động mã hóa nội dung tệp và ngăn mọi người không có quyền đọc được dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kiểm soát phiên bản theo dõi thay đổi và hỗ trợ phục hồi, nhưng không tự mã hóa nội dung hay thay thế việc quản lý quyền truy cập.

### Câu 7

Một nhóm cần giữ dữ liệu gốc có thể khôi phục khi được cấp quyền, đồng thời dùng giá trị thay thế trong bảng phân tích. Nên phân biệt vai trò của mã hóa và token hóa như thế nào?

**Đáp án:** Mã hóa biến đổi dữ liệu và cho phép khôi phục dạng gốc bằng khóa giải mã phù hợp. Token hóa thay dữ liệu bằng giá trị thay thế, còn dữ liệu gốc và bản đồ ánh xạ được giữ riêng để người có quyền tra lại.

### Câu 8

Vì sao một nhóm nên dùng kiểm soát phiên bản khi nhiều người cùng sửa một tệp phân tích?

A. Để biến dữ liệu nhạy cảm thành token  
B. Để mọi thành viên đều có khóa giải mã  
C. Để theo dõi thay đổi, hỗ trợ cộng tác và giảm nguy cơ mất công việc  
D. Để thay thế mọi biện pháp bảo mật khác  

**Đáp án:** C. **Giải thích:** Kiểm soát phiên bản lưu dấu vết thay đổi và giúp tránh ghi đè, nhầm lẫn hoặc mất công việc. Nó không thực hiện token hóa, không cấp khóa giải mã và không thay thế các biện pháp bảo mật khác.

## 12. Tóm tắt kiến thức

- Bảo mật dữ liệu bảo vệ dữ liệu khỏi truy cập trái phép và hư hỏng, đồng thời hỗ trợ tính bảo mật và toàn vẹn.
- Mã hóa dùng thuật toán và khóa để biến đổi dữ liệu; người có khóa phù hợp có thể giải mã.
- Token hóa thay dữ liệu nhạy cảm bằng token, còn dữ liệu gốc và bản đồ token được lưu riêng.
- Băm một chiều khác mã hóa vì không nhằm khôi phục dữ liệu gốc bằng khóa.
- Kiểm soát phiên bản lưu lại ai thay đổi tệp, khi nào và vì sao; nó hỗ trợ cộng tác nhưng không thay thế bảo mật truy cập.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 4: thuật ngữ và đề kiểm tra](./04-on-tap-module-4.md) để củng cố các khái niệm tổ chức và bảo vệ dữ liệu.
