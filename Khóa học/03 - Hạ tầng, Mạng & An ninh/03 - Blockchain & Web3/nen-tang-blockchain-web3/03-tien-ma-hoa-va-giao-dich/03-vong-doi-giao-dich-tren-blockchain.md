---
id: "blockchain--12"
title: "Vòng đời giao dịch trên blockchain"
description: "Mô tả được cách giao dịch được tạo, ký, phát tán, xác thực, đưa vào khối và theo dõi đến khi thành công hoặc thất bại."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "giao-dich", "mempool"]
objectives:
  - "Giải thích được các bước chính trong vòng đời một giao dịch blockchain."
  - "Phân biệt được trạng thái chờ, được đưa vào khối, xác nhận và thất bại."
  - "So sánh được nonce của tài khoản với đầu vào đã tiêu trong mô hình UTXO."
  - "Vận dụng được kiến thức về phí, thứ tự giao dịch và khả năng thay đổi trạng thái để đọc một tình huống đơn giản."
prerequisites:
  - "Khóa riêng, khóa công khai và chữ ký số"
assessment: true
---

# Vòng đời giao dịch trên blockchain

> [!SUMMARY] Tóm tắt nhanh
> Một giao dịch đi qua nhiều bước từ lúc người dùng tạo và ký đến khi mạng đưa nó vào khối và các nút chấp nhận trạng thái mới. Hiểu các bước này giúp phân biệt giao dịch đang chờ, đã được xác nhận, bị từ chối hay đã thất bại.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Khi gửi tài sản hoặc yêu cầu một hành động trên blockchain, thao tác trên thiết bị mới chỉ tạo ra một đề nghị giao dịch. Mạng cần nhận, kiểm tra và sắp xếp đề nghị đó trước khi ghi vào khối. Trong khoảng thời gian ấy, giao dịch có thể chờ, bị loại bỏ, hoặc cạnh tranh thứ tự với giao dịch khác. Bài này nối kiến thức về chữ ký số với cách giao dịch thực sự đi qua một mạng blockchain.

## 2. Mục tiêu học tập

- [ ] Giải thích được các bước chính trong vòng đời một giao dịch blockchain.
- [ ] Phân biệt được trạng thái chờ, được đưa vào khối, xác nhận và thất bại.
- [ ] So sánh được nonce của tài khoản với đầu vào đã tiêu trong mô hình UTXO.
- [ ] Vận dụng được kiến thức về phí, thứ tự giao dịch và khả năng thay đổi trạng thái để đọc một tình huống đơn giản.

## 3. Kiến thức cần chuẩn bị

Đọc [Khóa riêng, khóa công khai và chữ ký số](./02-khoa-rieng-khoa-cong-khai-va-chu-ky-so.md) trước hoặc ôn lại khi cần. Khóa riêng dùng để tạo chữ ký; khóa công khai và quy tắc của giao thức giúp mạng kiểm tra chữ ký. Cần nhớ rằng chữ ký xác nhận quyền kiểm soát khóa và sự toàn vẹn của nội dung được ký, nhưng không tự bảo đảm giao dịch chắc chắn được đưa vào khối.

Hai khái niệm hữu ích: giao dịch là thông điệp yêu cầu mạng cập nhật trạng thái; phí là khoản chi trả hoặc cơ chế khuyến khích xử lý giao dịch theo quy tắc của một mạng cụ thể.

## 4. Thử đoán trước

1. Sau khi ký xong, giao dịch đã chắc chắn hoàn tất chưa?
2. Vì sao hai giao dịch của cùng một tài khoản có thể không được xử lý theo thứ tự người gửi mong muốn?
3. Nếu một giao dịch được đưa vào khối nhưng hành động bên trong không thành công, điều gì có thể vẫn xảy ra với phí?

## 5. Kiến thức cốt lõi

### 5.1. Tạo nội dung và ký giao dịch

Người gửi hoặc ứng dụng tạo một giao dịch gồm các trường theo giao thức. Tùy mạng và loại giao dịch, nội dung có thể nêu người nhận, lượng tài sản, phí hoặc giới hạn phí, số thứ tự, dữ liệu gọi hợp đồng, hay các đầu vào được dùng. Người dùng kiểm tra thông tin rồi dùng khóa riêng ký nội dung cần ký. Mạng có thể xác minh chữ ký mà không cần biết khóa riêng.

Chữ ký không phải là mã hóa để che giấu nội dung. Nó cho phép xác minh rằng giao dịch được tạo bởi người có quyền ký và nội dung ký không bị sửa theo cách chữ ký còn hợp lệ. Vì vậy, ký nhầm người nhận hoặc cấp quyền sai vẫn là vấn đề: chữ ký hợp lệ không đồng nghĩa với ý định đúng.

### 5.2. Phát tán và mempool

Sau khi ký, ứng dụng gửi giao dịch tới một nút mạng. Nút kiểm tra sơ bộ rồi có thể phát tán giao dịch cho các nút ngang hàng. Mỗi nút tự quyết định có tiếp nhận và chuyển tiếp hay không theo quy tắc của nó.

**Mempool** (vùng lưu giao dịch đang chờ) là cách gọi phổ biến cho tập giao dịch hợp lệ sơ bộ mà một nút biết nhưng chưa đưa vào khối. Không có một mempool duy nhất, toàn mạng và luôn giống hệt nhau. Các nút có thể thấy giao dịch ở thời điểm khác nhau, áp dụng giới hạn khác nhau hoặc loại giao dịch không phù hợp.

### 5.3. Xác thực và điều kiện hợp lệ

Nút kiểm tra định dạng, chữ ký, số dư hoặc tài nguyên cần thiết, phí, giới hạn giao thức và điều kiện chống phát lại. Một giao dịch sai chữ ký, không đủ khả năng thanh toán, dùng nonce không phù hợp hoặc cố dùng lại tài nguyên đã tiêu có thể bị từ chối. Cách kiểm tra cụ thể khác nhau giữa các blockchain.

**Nonce** (số thứ tự giao dịch của tài khoản) thường giúp xếp chuỗi giao dịch và ngăn phát lại trong mô hình tài khoản. Chẳng hạn, giao dịch cần nonce kế tiếp theo trạng thái mà mạng chấp nhận. Nếu một giao dịch nonce thấp đang chờ, giao dịch nonce cao hơn có thể bị giữ lại cho đến khi khoảng trống được giải quyết.

Trong mô hình **UTXO** (đầu ra giao dịch chưa tiêu), giao dịch tham chiếu các đầu ra trước đó làm đầu vào. Một đầu vào chỉ được tiêu một lần; hai giao dịch cùng dùng một đầu vào xung đột và không thể cùng được chấp nhận trong chuỗi chính. Đây là cách theo dõi tài sản khác với nonce tài khoản, không nên gọi UTXO là nonce.

### 5.4. Phí và lựa chọn giao dịch

Phí bù cho tài nguyên xử lý và lưu trữ, đồng thời có thể khuyến khích người tạo khối ưu tiên giao dịch. Mạng khác nhau có cách tính, đơn vị, thị trường phí và cơ chế phân bổ khác nhau. Phí cao hơn đôi khi giúp giao dịch được chọn sớm hơn khi có cạnh tranh, nhưng không phải lời hứa về thời điểm xác nhận.

Người đề xuất khối có thể chọn tập giao dịch và thứ tự của chúng trong giới hạn quy tắc đồng thuận. Thứ tự thường chịu ảnh hưởng của phí, phụ thuộc giữa các giao dịch, giới hạn khối và chính sách của người tạo khối. Vì vậy, thời điểm phát tán không luôn quyết định thứ tự cuối cùng.

### 5.5. Đưa vào khối, xác nhận và kết quả

Khi một giao dịch được chọn vào khối, các nút kiểm tra khối và thực thi quy tắc cập nhật trạng thái. Việc giao dịch xuất hiện trong khối là mốc quan trọng, nhưng mức chắc chắn tăng thêm có thể phụ thuộc các khối tiếp theo hoặc cơ chế hoàn tất của mạng. Trong một số mạng, nhánh chuỗi có thể đổi trước khi đạt mức hoàn tất phù hợp; khi đó giao dịch từng thấy có thể không còn ở chuỗi chính.

Giao dịch thành công khi các điều kiện thực thi được thỏa và trạng thái thay đổi như yêu cầu. Giao dịch thất bại có thể vẫn được đưa vào khối và tiêu tốn phí, tùy giao thức. Trạng thái thất bại không nhất thiết có nghĩa giao dịch chưa từng được xử lý; nó có thể có nghĩa yêu cầu đã được thực thi nhưng hành động bị hoàn tác hoặc kết thúc lỗi theo quy tắc mạng.

| Trạng thái | Ý nghĩa thường gặp | Điều chưa thể kết luận |
|---|---|---|
| Đang chờ | Nút biết giao dịch nhưng chưa có khối chứa nó | Chưa chắc sẽ được chọn |
| Được đưa vào khối | Có trong một khối được mạng chấp nhận tại thời điểm đó | Mức chắc chắn có thể còn tăng |
| Thành công | Thực thi tạo ra kết quả mong muốn theo trạng thái mạng | Không bảo đảm tài sản ngoài chuỗi đã được giao |
| Thất bại | Thực thi không hoàn tất hành động theo yêu cầu | Phí có thể vẫn phát sinh |
| Bị từ chối hoặc loại | Nút hoặc giao thức không nhận giao dịch vào hàng chờ/khối | Không nhất thiết có nghĩa mọi nút đều đã thấy nó |

## 6. Giải thích chi tiết

### Vì sao giao dịch phải chờ?

Khối có giới hạn về dung lượng hoặc tài nguyên, còn nhu cầu gửi giao dịch thay đổi theo thời điểm. Nút có thể giữ giao dịch trong mempool khi giao dịch hợp lệ sơ bộ nhưng chưa được chọn. Giao dịch cũng có thể chờ vì phụ thuộc vào giao dịch trước, chẳng hạn nonce chưa đến lượt. Nếu phí hoặc tham số không còn phù hợp với chính sách mạng, nút có thể ngừng giữ hay chuyển tiếp nó. Trạng thái chờ vì thế không phải cam kết rằng giao dịch sẽ tự hoàn tất.

> [!TIP] Kiểm tra trạng thái
> Khi một giao dịch chờ lâu, hãy xem mã giao dịch, trạng thái và thông tin nonce hoặc đầu vào liên quan trên nguồn dữ liệu đáng tin cậy của mạng. Đừng tạo giao dịch thay thế một cách tùy tiện khi chưa hiểu giao dịch cũ còn hiệu lực hay không.

### Thứ tự có thể thay đổi như thế nào?

Giả sử một người gửi A rồi B, nhưng B được phát tán nhanh hơn đến người tạo khối. Nếu hai giao dịch độc lập và quy tắc cho phép, thứ tự có thể khác với thứ tự người gửi bấm nút. Nếu chúng cùng một tài khoản và dùng nonce liên tiếp, thứ tự hợp lệ thường phải tôn trọng điều kiện nonce. Trong mô hình UTXO, nếu giao dịch sau tiêu đầu ra do giao dịch trước tạo ra, giao dịch sau phụ thuộc vào giao dịch trước.

Một số mạng hoặc ví cho phép thay thế giao dịch đang chờ bằng giao dịch có cùng nonce hoặc thay đổi phí, theo quy tắc cụ thể của mạng. Điều này không phải tính năng phổ quát. Việc tăng phí không thể sửa người nhận sai hoặc đảo ngược giao dịch đã hoàn tất.

> [!WARNING] Đừng nhầm trạng thái
> Dấu hiệu “đã gửi” thường chỉ cho biết ứng dụng đã phát yêu cầu. Chỉ kiểm tra trạng thái trên mạng mới biết giao dịch đã được tiếp nhận, đưa vào khối hay thực thi thành công. Một khối vừa được tạo cũng có thể chưa đạt mức hoàn tất mà ứng dụng mong đợi.

### Phí và thất bại

Phí thường trả cho việc xử lý tài nguyên, nên có thể bị thu ngay cả khi một lệnh gọi hợp đồng thất bại sau khi được đưa vào khối. Cơ chế cụ thể phụ thuộc blockchain. Cũng cần phân biệt giao dịch bị nút loại trước khi vào khối với giao dịch đã vào khối nhưng thực thi thất bại: hai tình huống có thể có hệ quả phí khác nhau.

### Giới hạn của việc quan sát

Ứng dụng, nút RPC và công cụ tra cứu có thể cập nhật không đồng thời. Một giao dịch vắng mặt ở một nơi chưa chứng minh nó chưa được phát tán nơi khác. Mạng cũng có thể tổ chức lớp tiếp nhận và hoàn tất khác nhau. Khi đọc trạng thái, hãy xét mạng nào, thời điểm nào và trạng thái đó được định nghĩa ra sao.

## 7. Ví dụ minh họa

Giả sử An dùng một mạng tài khoản để gửi tài sản cho Bình. Giao dịch hiện tại của An cần nonce 8; một giao dịch nonce 7 trước đó vẫn đang chờ.

1. An nhập người nhận, lượng tài sản và mức phí. Ứng dụng tạo nội dung giao dịch với nonce 8. Lý do có nonce là để mạng phân biệt vị trí giao dịch trong chuỗi của tài khoản.
2. An ký bằng khóa riêng. Chữ ký cho phép nút kiểm tra giao dịch mà không tiết lộ khóa riêng.
3. Ứng dụng phát tán giao dịch. Một số nút nhận và đưa nó vào mempool của chúng sau kiểm tra sơ bộ. Vì nonce 7 chưa được xử lý, giao dịch nonce 8 có thể tiếp tục chờ.
4. Người tạo khối chọn giao dịch nonce 7 trước. Sau khi khối được chấp nhận, nonce 8 trở thành giao dịch kế tiếp có thể xử lý. Nếu giao dịch 7 không bao giờ được xử lý hoặc bị thay thế theo quy tắc mạng, tình trạng chờ của giao dịch 8 cần được xem xét lại.
5. Giao dịch nonce 8 được đưa vào khối. Các nút thực thi và kiểm tra kết quả. Nếu điều kiện chuyển tài sản hợp lệ, trạng thái ghi nhận việc chuyển; nếu giao dịch gọi một thao tác thất bại, giao thức có thể vẫn thu phí.
6. Các khối hoặc bước hoàn tất tiếp theo làm tăng mức tin cậy rằng kết quả sẽ giữ nguyên theo cơ chế của mạng. An kiểm tra kết quả, không chỉ dựa vào thông báo ứng dụng rằng giao dịch đã gửi.

Điểm chính là chữ ký, phát tán, vào khối và thành công là các mốc khác nhau. Mỗi mốc trả lời một câu hỏi riêng.

## 8. Thực hành

Đề bài: Giả sử Mai gửi giao dịch nonce 12 trong khi nonce 11 của cùng tài khoản vẫn chờ. Giao dịch nonce 12 đã xuất hiện trong mempool của một nút nhưng chưa có trong khối. Hãy đánh dấu các nhận định sau là hợp lý hoặc cần sửa, rồi viết một câu giải thích cho mỗi nhận định.

- [ ] Mempool của một nút chứng minh mọi nút đều đã nhận giao dịch.
- [ ] Giao dịch nonce 12 có thể phải chờ giao dịch nonce 11 được giải quyết.
- [ ] Khi giao dịch được đưa vào khối, hành động bên trong chắc chắn thành công.
- [ ] Phí giao dịch có thể phát sinh dù một thao tác thực thi thất bại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Nhận định 1 cần sửa: mempool khác nhau giữa các nút.
- Nhận định 2 hợp lý: nonce thường buộc các giao dịch tài khoản theo trình tự.
- Nhận định 3 cần sửa: vào khối không đồng nghĩa thực thi thành công.
- Nhận định 4 hợp lý trong nhiều mạng; quy tắc phí cụ thể tùy giao thức.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đã ký với đã hoàn tất** — chữ ký chỉ làm giao dịch có thể được xác minh; mạng vẫn phải tiếp nhận, chọn và thực thi nó.
- **Nhầm mempool là một hàng đợi toàn mạng** — mỗi nút có thể có tập giao dịch chờ khác nhau.
- **Nhầm nonce với đầu vào UTXO** — nonce sắp thứ tự giao dịch tài khoản; UTXO là đầu ra trước đó có thể được tiêu làm đầu vào.
- **Nhầm vào khối với thành công hoặc hoàn tất cuối cùng** — giao dịch có thể thất bại khi thực thi và mức chắc chắn còn tùy cơ chế mạng.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi của một giao dịch từ lúc tạo đến khi được ghi nhận.
2. Vì sao một giao dịch có chữ ký đúng vẫn có thể không được xử lý?
3. Nêu điểm khác nhau giữa nonce tài khoản và UTXO.
4. Hãy giải thích cho người mới vì sao giao dịch thất bại vẫn có thể tốn phí.

## 11. Câu hỏi ôn tập

### Câu 1

Sau khi người dùng ký một giao dịch hợp lệ, điều gì mô tả đúng nhất bước tiếp theo?

A. Giao dịch được đảm bảo vào khối kế tiếp vì chữ ký đã đúng.  
B. Giao dịch có thể được phát tán tới nút mạng và vẫn cần được kiểm tra, lựa chọn.  
C. Khóa riêng được gửi cho các nút để chúng xác nhận người ký.  
D. Trạng thái blockchain đổi ngay cả khi không nút nào nhận giao dịch.  

**Đáp án:** B. **Giải thích:** Nút nhận giao dịch, kiểm tra và có thể chuyển tiếp; chữ ký không bảo đảm được chọn. A phóng đại bảo đảm, C sai vì khóa riêng không được phát tán, D sai vì chưa có cập nhật trạng thái.

### Câu 2

Mempool thường có ý nghĩa gì?

A. Danh sách giao dịch đã đạt mức hoàn tất cuối cùng trên mọi nút.  
B. Kho chứa khóa riêng để người tạo khối kiểm tra chữ ký.  
C. Tập giao dịch mà một nút biết và đang chờ có thể được đưa vào khối.  
D. Bản sao của tất cả giao dịch từng bị từ chối trong mạng.  

**Đáp án:** C. **Giải thích:** Mempool là vùng giao dịch chờ ở góc nhìn của từng nút. A bỏ qua sự khác biệt giữa các nút và mức hoàn tất, B sai về bảo mật, D không phải định nghĩa mempool.

### Câu 3

Trong mô hình tài khoản, nonce thường giúp làm gì?

A. Phân biệt và sắp thứ tự giao dịch của tài khoản, đồng thời hạn chế phát lại.  
B. Mã hóa số dư để không nút nào có thể đọc trạng thái tài khoản.  
C. Chọn người xác thực duy nhất cho mọi giao dịch của tài khoản.  
D. Tạo một đầu ra UTXO mới cho từng địa chỉ nhận.  

**Đáp án:** A. **Giải thích:** Nonce thường là số thứ tự dùng trong quy tắc tài khoản. B mô tả mã hóa, C không phải chức năng nonce, D thuộc cách diễn đạt của mô hình UTXO chứ không phải nonce.

### Câu 4

Đúng hay sai: mọi nút trên blockchain luôn có cùng một mempool tại cùng một thời điểm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nút có thể nhận giao dịch ở thời điểm khác nhau và áp dụng chính sách lưu, chuyển tiếp khác nhau, nên mempool không nhất thiết giống hệt.

### Câu 5

Chọn các nhận định đúng về giao dịch và phí (chọn nhiều).

A. Phí cao hơn có thể giúp giao dịch cạnh tranh được chọn sớm hơn trong một số mạng.  
B. Phí cao hơn bảo đảm giao dịch thành công và không thể bị đảo thứ tự.  
C. Giao dịch vào khối nhưng thực thi thất bại vẫn có thể phát sinh phí.  
D. Phí là bằng chứng rằng mọi nút đã nhận giao dịch.  

**Đáp án:** A, C. **Giải thích:** Phí có thể ảnh hưởng ưu tiên và việc thực thi thất bại vẫn có thể tiêu tốn phí tùy mạng. B biến khả năng thành bảo đảm; D nhầm phí với trạng thái phát tán.

### Câu 6

Điều gì có thể xảy ra khi giao dịch nonce 10 chưa được giải quyết nhưng giao dịch nonce 11 đã được phát tán?

A. Giao dịch nonce 11 tự động đổi thành nonce 10 để tránh chờ.  
B. Giao dịch nonce 11 có thể chờ vì giao dịch trước chưa được xử lý.  
C. Mạng bắt buộc bỏ cả hai giao dịch ngay lập tức.  
D. Giao dịch nonce 11 được đưa vào khối trước trong mọi trường hợp.  

**Đáp án:** B. **Giải thích:** Quy tắc nonce thường yêu cầu trình tự, nên giao dịch sau có thể bị giữ lại. A không tự động đổi nonce, C không phải kết quả bắt buộc và D khẳng định ngược quy tắc phổ biến.

### Câu 7

Vì sao cần phân biệt giao dịch bị nút từ chối với giao dịch vào khối nhưng thất bại khi thực thi? **Đáp án:** Giao dịch bị từ chối có thể chưa được đưa vào khối, còn giao dịch thất bại khi thực thi đã được xử lý trong khối nhưng không tạo ra hành động mong muốn. Vì vậy, khả năng phát sinh phí và cách kiểm tra trạng thái có thể khác nhau tùy giao thức.

## 12. Tóm tắt kiến thức

- Giao dịch được tạo, ký, phát tán, kiểm tra, chọn vào khối rồi được thực thi theo quy tắc mạng.
- Mempool lưu giao dịch chờ theo góc nhìn của từng nút, không phải một hàng đợi đồng nhất toàn mạng.
- Nonce thường sắp thứ tự giao dịch tài khoản; UTXO là các đầu ra chưa tiêu được dùng làm đầu vào.
- Phí có thể ảnh hưởng khả năng được chọn nhưng không bảo đảm thời điểm hay kết quả.
- Được đưa vào khối, thực thi thành công và đạt mức hoàn tất là các trạng thái khác nhau.

## 13. Tài liệu tham khảo

- Nền tảng Blockchain và Web3
- Bitcoin Developer Guide: Transactions
- Ethereum Yellow Paper
- Mô hình UTXO và mô hình tài khoản

## 14. Bài học tiếp theo

Tiếp tục với [Ví, địa chỉ và an toàn người dùng](./04-vi-dia-chi-va-an-toan-nguoi-dung.md) để nối quy trình giao dịch với cách ví quản lý khóa, địa chỉ và lựa chọn an toàn của người dùng.
