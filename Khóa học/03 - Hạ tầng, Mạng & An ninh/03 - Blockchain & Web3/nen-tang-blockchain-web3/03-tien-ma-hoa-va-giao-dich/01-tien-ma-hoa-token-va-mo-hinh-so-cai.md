---
id: "blockchain--10"
title: "Tiền mã hóa, token và mô hình sổ cái"
description: "Giải thích được coin gốc, token, đơn vị kế toán và cách hai mô hình sổ cái ghi nhận quyền kiểm soát tài sản."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "token", "so-cai"]
objectives:
  - "Phân biệt coin gốc, token và đơn vị kế toán."
  - "So sánh mô hình UTXO với mô hình tài khoản."
  - "Giải thích nguồn cung, phát hành và chuyển giao ở mức khái niệm."
  - "Vận dụng mô hình sổ cái để mô tả một giao dịch đơn giản."
prerequisites:
  - "Ôn tập: Mạng và đồng thuận"
assessment: true
---

# Tiền mã hóa, token và mô hình sổ cái

> [!SUMMARY] Tóm tắt nhanh
> Bài học phân biệt tài sản gốc của mạng, token do giao thức hoặc hợp đồng tạo ra, và đơn vị dùng để ghi sổ. Hiểu cách sổ cái biểu diễn quyền kiểm soát giúp đọc giao dịch mà không nhầm số dư hiển thị với những đồng tiền vật lý đang nằm trong ví.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Blockchain cần một cách thống nhất để ghi nhận ai có quyền kiểm soát tài sản số và những thay đổi quyền đó. Một mạng có thể có tài sản gốc để trả phí hoặc khuyến khích tham gia, đồng thời hỗ trợ nhiều token khác. Bên dưới giao diện ví, sổ cái có thể lưu các đầu ra chưa chi tiêu hoặc trạng thái số dư theo tài khoản. Bài này đặt nền tảng cho việc học khóa, chữ ký và vòng đời giao dịch trong các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Phân biệt coin gốc, token và đơn vị kế toán.
- [ ] So sánh mô hình UTXO với mô hình tài khoản.
- [ ] Giải thích nguồn cung, phát hành và chuyển giao ở mức khái niệm.
- [ ] Vận dụng mô hình sổ cái để mô tả một giao dịch đơn giản.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: Mạng và đồng thuận](../02-mang-va-dong-thuan/04-on-tap-mang-va-dong-thuan.md). Cần nhớ blockchain là sổ cái được nhiều nút duy trì theo quy tắc chung; đồng thuận giúp các nút thống nhất trạng thái được chấp nhận. Một giao dịch làm thay đổi trạng thái đó nếu thỏa điều kiện của mạng.

## 4. Thử đoán trước

1. Coin gốc và token khác nhau ở điểm nào?
2. Nếu ví hiển thị số dư 8 đơn vị, sổ cái có nhất thiết lưu một mục duy nhất bằng 8 không?
3. Khi tài sản được chuyển, điều gì thực sự thay đổi: vật thể số hay quyền kiểm soát được mạng ghi nhận?

## 5. Kiến thức cốt lõi

### 5.1. Coin gốc, token và đơn vị kế toán

**Coin gốc** (native coin) là tài sản được quy định trực tiếp bởi giao thức nền tảng của một mạng. Nó thường được dùng để trả phí giao dịch, làm đơn vị khuyến khích hoặc tham gia cơ chế bảo vệ mạng, tùy thiết kế. Coin gốc không cần dựa vào một hợp đồng token riêng để tồn tại.

**Token** là tài sản hoặc quyền được biểu diễn theo quy tắc trên một nền tảng blockchain. Token có thể được tạo và quản lý bởi hợp đồng thông minh hoặc cơ chế ứng dụng. Một mạng có thể có rất nhiều token, nhưng thường chỉ có một coin gốc theo thiết kế giao thức. Token có thể đại diện cho quyền sử dụng, quyền biểu quyết, vật phẩm số, hoặc đơn vị có thể chuyển giao; tên gọi không tự bảo đảm giá trị hay quyền pháp lý cụ thể.

**Đơn vị kế toán** (unit of account) là thang đo để ghi và so sánh giá trị. Ví dụ minh họa: một cửa hàng ghi giá một món hàng là 3 token X. Con số 3 là lượng token được biểu diễn; token X là loại tài sản; đơn vị kế toán là cách dùng lượng đó để định giá món hàng. Đơn vị kế toán có thể là chính coin/token hoặc một chuẩn quy ước khác trong ứng dụng.

| Khái niệm | Nằm ở đâu | Ví dụ vai trò |
|---|---|---|
| Coin gốc | Quy tắc giao thức mạng | Trả phí, khuyến khích hoặc bảo vệ mạng |
| Token | Quy tắc token hay ứng dụng trên mạng | Biểu diễn tài sản hoặc quyền theo thiết kế |
| Đơn vị kế toán | Cách đo lường, ghi sổ | Biểu thị số lượng hoặc giá trị để so sánh |

### 5.2. Sổ cái biểu diễn trạng thái

Sổ cái blockchain không phải danh sách tiền giấy gắn với từng người. Nó là trạng thái được xác định theo quy tắc: có thể ghi những đầu ra nào còn dùng được, hoặc số dư và dữ liệu tài khoản. Ví có thể tính tổng từ trạng thái đó rồi hiển thị một con số dễ hiểu. Vì vậy, “số dư” thường là kết quả đọc và tổng hợp dữ liệu, chứ không nhất thiết là một ô duy nhất trên toàn mạng.

### 5.3. Mô hình UTXO

**UTXO** (unspent transaction output, đầu ra giao dịch chưa chi tiêu) là một đầu ra được tạo bởi giao dịch trước và hiện vẫn có thể được dùng làm đầu vào cho giao dịch mới. Mỗi đầu ra có lượng giá trị cùng điều kiện chi tiêu. Khi giao dịch sử dụng một UTXO, đầu ra đó được đánh dấu đã chi; giao dịch tạo đầu ra mới cho người nhận và có thể tạo đầu ra tiền thừa quay lại người gửi.

Giả sử một người có hai UTXO lần lượt là 4 và 7 đơn vị, muốn gửi 6 đơn vị. Giao dịch có thể dùng UTXO 7 làm đầu vào, tạo đầu ra 6 cho người nhận và đầu ra tiền thừa 1 cho người gửi, bỏ qua phí để đơn giản hóa. Hai đầu ra cũ không còn chi tiêu được; hai đầu ra mới là trạng thái tiếp theo. Ví có thể cộng các UTXO người đó kiểm soát để hiển thị tổng 5 đơn vị.

### 5.4. Mô hình tài khoản

Trong **mô hình tài khoản** (account model), trạng thái thường gắn số dư với từng tài khoản. Giao dịch hợp lệ làm giảm số dư người gửi, tăng số dư người nhận và cập nhật các trường trạng thái liên quan. Mạng cũng có thể lưu thông tin khác như bộ đếm giao dịch để ngăn một giao dịch bị dùng lại; chi tiết phụ thuộc giao thức.

| Tiêu chí | UTXO | Tài khoản |
|---|---|---|
| Cách biểu diễn | Tập đầu ra chưa chi tiêu | Trạng thái, thường gồm số dư từng tài khoản |
| Khi gửi | Tiêu đầu ra cũ, tạo đầu ra mới | Cập nhật số dư và trạng thái liên quan |
| Số dư hiển thị | Tổng các đầu ra người dùng kiểm soát | Giá trị số dư được lưu/diễn giải cho tài khoản |
| Hình dung | Các phiếu có giá trị và điều kiện sử dụng | Sổ ghi số dư cho từng tài khoản |

### 5.5. Nguồn cung, phát hành và chuyển giao

**Nguồn cung** (supply) nói về lượng đơn vị tài sản tồn tại hoặc được tính theo một định nghĩa tại thời điểm nhất định. Phân biệt tổng lượng đã được tạo, lượng đang lưu hành theo quy ước, và lượng có thể phát hành theo quy tắc. Các hệ thống có thể định nghĩa và hiển thị những con số này khác nhau.

**Phát hành** (issuance) là việc tạo đơn vị mới theo quy tắc giao thức hoặc ứng dụng. Quy tắc có thể gắn phát hành với phần thưởng, lịch định trước, hoặc điều kiện khác. **Chuyển giao** (transfer) đổi quyền kiểm soát hoặc cách phân bổ tài sản hiện có; tự nó không đồng nghĩa tạo thêm tài sản. Phí, phần thưởng, khóa hoặc cơ chế đốt có thể làm thay đổi tổng lượng theo thiết kế, nhưng phải đọc đúng quy tắc cụ thể.

## 6. Giải thích chi tiết

Điểm cốt yếu là mô hình sổ cái trả lời câu hỏi “trạng thái nào được xem là hợp lệ và ai có thể làm nó thay đổi?”. Trong UTXO, quyền chi tiêu gắn với từng đầu ra. Trong mô hình tài khoản, quyền thay đổi số dư gắn với trạng thái của tài khoản. Cả hai đều cần quy tắc xác thực và sự chấp nhận của mạng; cách lưu khác nhau không tự nói lên hệ thống nào an toàn hơn.

> [!TIP] Mẹo ghi nhớ
> UTXO giống tập phiếu chưa dùng: dùng phiếu cũ rồi nhận phiếu mới. Mô hình tài khoản giống sổ số dư: ghi giảm ở bên gửi và tăng ở bên nhận.

Coin gốc và token có thể cùng tồn tại trên một mạng. Một giao dịch chuyển token vẫn có thể cần coin gốc để trả phí, nếu giao thức yêu cầu. Điều này không khiến coin gốc và token trở thành một loại: chúng có quy tắc và vai trò khác nhau. Một token có tên giống đơn vị tiền quen thuộc cũng không mặc nhiên được bảo chứng hoặc đổi ngang với tài sản ngoài đời.

> [!WARNING] Cảnh báo
> Số dư hiển thị không đủ để kết luận một giao dịch đã hoàn tất hoặc tài sản có thể chi tiêu ngay. Cần xét trạng thái giao dịch, quy tắc xác nhận của mạng và điều kiện kiểm soát tài sản.

Nguồn cung cũng không phải lúc nào là một con số đơn giản. Tài sản bị khóa vẫn có thể đã được phát hành nhưng chưa lưu hành; tài sản bị đốt có thể bị loại khỏi lượng khả dụng theo quy tắc; các cách thống kê khác nhau có thể dẫn đến các nhãn khác nhau. Khi đọc một con số, hãy hỏi nó đang đo loại lượng nào và vào thời điểm nào. Bài này chỉ giải thích khái niệm, không đưa ra khuyến nghị mua bán.

## 7. Ví dụ minh họa

Giả sử Lan dùng một mạng có coin gốc và token vé do một ứng dụng phát hành. Lan muốn gửi một vé cho Minh.

1. Xác định tài sản: vé là token của ứng dụng; coin gốc là tài sản riêng của giao thức.
2. Kiểm tra mô hình: nếu mạng dùng tài khoản, sổ cái cập nhật số token của Lan và Minh; nếu token được biểu diễn kiểu UTXO, một đầu ra token được tiêu và đầu ra mới được tạo.
3. Kiểm tra phí: giao thức có thể yêu cầu Lan có coin gốc để trả phí, dù thứ được chuyển là token vé.
4. Sau khi mạng chấp nhận giao dịch, trạng thái ghi nhận Minh kiểm soát vé theo điều kiện của token. Không có vé vật lý nào chạy qua mạng; dữ liệu quyền kiểm soát đã đổi.

Lý do tách từng bước là để không nhầm tài sản được chuyển với tài sản dùng để trả phí, cũng như không nhầm thao tác cập nhật sổ cái với việc tạo token mới.

## 8. Thực hành

Một ứng dụng có token điểm. Người dùng An có hai đầu ra chưa chi tiêu: 5 và 3 điểm. An gửi 6 điểm cho Bình. Bỏ qua phí. Mô tả giao dịch nếu ứng dụng dùng UTXO, rồi nêu điểm khác nếu dùng mô hình tài khoản.

- [ ] Nêu đầu vào nào được dùng.
- [ ] Nêu đầu ra cho Bình và tiền thừa cho An.
- [ ] Mô tả cập nhật số dư theo mô hình tài khoản.
- [ ] Phân biệt chuyển giao điểm với phát hành điểm mới.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

UTXO 5 và UTXO 3 có thể được dùng làm đầu vào, tổng cộng 8 điểm. Giao dịch tạo đầu ra 6 điểm cho Bình và 2 điểm tiền thừa cho An; hai đầu ra cũ được tiêu. Theo mô hình tài khoản, số dư An giảm 6 và số dư Bình tăng 6. Đây là chuyển giao điểm hiện có, không phải phát hành mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm coin gốc với token** — coin gốc thuộc quy tắc giao thức; token thường theo quy tắc ứng dụng hoặc hợp đồng trên nền tảng.
- **Nhầm số dư với một đầu ra** — số dư có thể là tổng nhiều UTXO hoặc trường trạng thái tài khoản.
- **Nhầm chuyển giao với phát hành** — chuyển giao đổi quyền kiểm soát; phát hành tạo thêm đơn vị theo quy tắc.
- **Nhầm đơn vị kế toán với tài sản** — đơn vị kế toán là cách đo; token hoặc coin là loại tài sản được ghi nhận.

## 10. Giải thích bằng lời của bạn

1. Coin gốc khác token ở đâu?
2. Vì sao số dư ví có thể được tính từ nhiều mục trong sổ cái?
3. Hãy giải thích UTXO bằng một phép chuyển có tiền thừa.
4. Nêu khác biệt giữa phát hành và chuyển giao.

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả đúng coin gốc?

A. Tài sản được quy định trực tiếp bởi giao thức nền tảng  
B. Mọi đơn vị dùng để ghi giá hàng hóa  
C. Token do một ứng dụng bất kỳ tạo ra  
D. Một bản sao dữ liệu nằm trong ví  

**Đáp án:** A. **Giải thích:** Coin gốc thuộc quy tắc giao thức; đơn vị kế toán là cách đo, token theo quy tắc riêng, còn ví đọc trạng thái chứ không chứa bản sao tài sản vật lý.

### Câu 2

UTXO được xử lý thế nào khi dùng làm đầu vào giao dịch hợp lệ?

A. Giữ nguyên và cộng thêm một bản sao  
B. Được tiêu, rồi giao dịch tạo đầu ra mới  
C. Trở thành tài khoản người nhận  
D. Tự động được phát hành lại với cùng mã  

**Đáp án:** B. **Giải thích:** Đầu ra cũ đã chi không thể dùng lại; giao dịch tạo đầu ra mới theo số lượng và điều kiện được chỉ định.

### Câu 3

Trong mô hình tài khoản, chuyển 2 token từ An sang Bình thường biểu diễn điều gì?

A. Tạo hai UTXO bắt buộc cho mọi mạng  
B. Xóa toàn bộ trạng thái của An  
C. Giảm số dư An và tăng số dư Bình theo quy tắc  
D. Phát hành token mới cho cả hai  

**Đáp án:** C. **Giải thích:** Mô hình tài khoản cập nhật trạng thái số dư; chuyển giao không tự tạo token mới hay xóa tài khoản.

### Câu 4

Phát biểu nào đúng về đơn vị kế toán? (chọn nhiều)

A. Luôn là coin gốc của mạng  
B. Là cách đo hoặc biểu thị lượng/giá trị trong ghi sổ  
C. Tự nó chứng minh tài sản được bảo chứng  
D. Có thể là chuẩn quy ước dùng để định giá  

**Đáp án:** B, D. **Giải thích:** Đơn vị kế toán là thang đo; nó không bắt buộc là coin gốc và không chứng minh bảo chứng.

### Câu 5

Đúng hay sai: chuyển giao tài sản hiện có luôn đồng nghĩa với phát hành thêm đơn vị mới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chuyển giao đổi quyền kiểm soát hoặc phân bổ tài sản hiện có; phát hành là tạo đơn vị mới theo quy tắc.

### Câu 6

Một ví hiển thị tổng 9 đơn vị trong mô hình UTXO. Kết luận nào hợp lý nhất?

A. Sổ cái chắc chắn lưu một đầu ra duy nhất bằng 9  
B. Ví có thể đang cộng nhiều đầu ra chưa chi tiêu  
C. Tài khoản đó đã phát hành 9 đơn vị mới  
D. Giao dịch gần nhất chắc chắn đã hoàn tất  

**Đáp án:** B. **Giải thích:** Tổng hiển thị có thể là phép cộng nhiều UTXO; con số đó không tự chứng minh cách tạo ra, phát hành hay trạng thái giao dịch.

### Câu 7

Vì sao một giao dịch chuyển token có thể cần coin gốc?

**Đáp án:** Theo thiết kế của mạng, coin gốc có thể được dùng để trả phí giao dịch, dù tài sản được chuyển là token. Hai loại tài sản có vai trò khác nhau.

## 12. Tóm tắt kiến thức

- Coin gốc thuộc quy tắc nền tảng; token theo quy tắc tài sản hoặc ứng dụng trên mạng.
- Đơn vị kế toán là cách đo và ghi giá trị, không nhất thiết là một tài sản riêng.
- UTXO tiêu đầu ra cũ và tạo đầu ra mới; mô hình tài khoản cập nhật trạng thái số dư.
- Số dư ví có thể là kết quả tổng hợp trạng thái sổ cái.
- Phát hành tạo đơn vị theo quy tắc; chuyển giao đổi quyền kiểm soát tài sản hiện có.

## 13. Tài liệu tham khảo

- Nền tảng Blockchain và Web3
- Bitcoin whitepaper
- Mô hình UTXO
- Mô hình tài khoản trong blockchain
- Token và đơn vị kế toán

## 14. Bài học tiếp theo

Học [Khóa riêng, khóa công khai và chữ ký số](./02-khoa-rieng-khoa-cong-khai-va-chu-ky-so.md) để hiểu cách người dùng chứng minh quyền kiểm soát và ủy quyền thay đổi trạng thái sổ cái.
