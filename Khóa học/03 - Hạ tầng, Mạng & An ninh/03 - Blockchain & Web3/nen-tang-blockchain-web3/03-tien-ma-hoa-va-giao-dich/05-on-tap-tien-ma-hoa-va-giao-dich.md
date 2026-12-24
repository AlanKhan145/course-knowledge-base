---
id: "blockchain--14"
title: "Ôn tập: Tiền mã hóa và giao dịch"
description: "Người học phân biệt tài sản và mô hình sổ cái, giải thích vòng đời giao dịch, đánh giá rủi ro ví và vận dụng kiến thức vào tình huống."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "giao-dich", "vi-so"]
objectives:
  - "Phân biệt coin gốc, token, đơn vị kế toán, UTXO và mô hình tài khoản."
  - "Giải thích vai trò của cặp khóa, chữ ký số và địa chỉ."
  - "Mô tả các bước giao dịch từ lúc tạo đến khi được xác nhận."
  - "Vận dụng nguyên tắc an toàn để xử lý tình huống về ví và phê duyệt."
prerequisites:
  - "Ví, địa chỉ và an toàn người dùng"
assessment: true
---

# Ôn tập: Tiền mã hóa và giao dịch

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa cách tài sản được biểu diễn, giao dịch được ký và xử lý, cùng cách người dùng kiểm soát quyền truy cập. Nắm các mối liên hệ ấy giúp đọc trạng thái giao dịch và tránh nhầm ví với tài sản.

## 1. Tổng quan

Module này đi từ các dạng tài sản trên blockchain đến cơ chế chứng minh quyền chi tiêu, vòng đời giao dịch và cách dùng ví an toàn. Mục tiêu không phải khuyến nghị mua bán mà là hiểu các thành phần và giới hạn của chúng. Bài ôn tập nối các ý thành một quy trình, sau đó kiểm tra khả năng phân biệt khái niệm và xử lý tình huống thường gặp.

## 2. Mục tiêu học tập

- [ ] Phân biệt coin gốc, token và đơn vị kế toán; so sánh UTXO với mô hình tài khoản.
- [ ] Giải thích khóa riêng, khóa công khai, địa chỉ và chữ ký số liên hệ với nhau ra sao.
- [ ] Sắp xếp các bước giao dịch và giải thích mempool, phí, nonce, xác nhận.
- [ ] Chọn cách giảm rủi ro khi nhận, gửi và phê duyệt giao dịch bằng ví.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Tiền mã hóa, token và mô hình sổ cái](./01-tien-ma-hoa-token-va-mo-hinh-so-cai.md), [Khóa riêng, khóa công khai và chữ ký số](./02-khoa-rieng-khoa-cong-khai-va-chu-ky-so.md), [Vòng đời giao dịch trên blockchain](./03-vong-doi-giao-dich-tren-blockchain.md) và [Ví, địa chỉ và an toàn người dùng](./04-vi-dia-chi-va-an-toan-nguoi-dung.md). Các bài này cung cấp khái niệm cần để làm câu hỏi bên dưới.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Tài sản và sổ cái"] --> B["Quyền kiểm soát bằng khóa"]
B --> C["Tạo và ký giao dịch"]
C --> D["Phát tán và mempool"]
D --> E["Xác thực và đưa vào khối"]
E --> F["Xác nhận và trạng thái"]
B --> G["Ví và địa chỉ"]
G --> H["Sao lưu và an toàn"]
```

Tài sản có thể là coin gốc của mạng hoặc token được ghi nhận theo quy tắc của một ứng dụng hay giao thức. Sổ cái mô tả quyền sở hữu theo các mô hình khác nhau, chẳng hạn UTXO hoặc tài khoản. Khóa riêng cho phép tạo chữ ký để chứng minh quyền thực hiện hành động mà không công khai bí mật đó. Giao dịch đã ký được phát tán, chờ xử lý, được xác thực rồi mới có thể được đưa vào khối; ví là công cụ quản lý thông tin giúp người dùng tương tác với quy trình này.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **coin** (đồng tiền gốc) | Tài sản gốc của một blockchain, thường được dùng trong các chức năng của chính mạng như trả phí hoặc chuyển giá trị. | Coin gốc của một mạng được dùng thanh toán phí trên mạng ấy. |
| **token** (mã thông báo) | Tài sản được tạo hoặc quản lý theo quy tắc của một blockchain hay hợp đồng trên đó; không đồng nhất với coin gốc. | Một ứng dụng phát hành token để ghi nhận quyền sử dụng. |
| **unit of account** (đơn vị kế toán) | Đơn vị dùng để biểu thị, ghi sổ hoặc so sánh giá trị; chức năng này không tự nó chứng minh một tài sản cụ thể tồn tại. | Sổ ghi số dư theo đơn vị nhỏ của coin. |
| **UTXO** (đầu ra giao dịch chưa chi tiêu) | Mô hình biểu diễn giá trị bằng các đầu ra giao dịch còn có thể được dùng làm đầu vào cho giao dịch sau. | Giao dịch mới tham chiếu một đầu ra chưa chi tiêu. |
| **account model** (mô hình tài khoản) | Mô hình lưu trạng thái tài khoản, thường gồm số dư và thông tin như nonce; giao dịch cập nhật trạng thái ấy. | Tài khoản gửi đi làm số dư giảm và tài khoản nhận tăng. |
| **private key** (khóa riêng) | Bí mật dùng để tạo chữ ký hoặc kiểm soát quyền truy cập; cần được bảo vệ, không chia sẻ. | Chủ ví ký giao dịch bằng khóa riêng. |
| **public key** (khóa công khai) | Khóa có thể công khai, dùng để kiểm tra chữ ký theo cơ chế mật mã tương ứng. | Người khác kiểm tra chữ ký bằng khóa công khai. |
| **digital signature** (chữ ký số) | Bằng chứng mật mã gắn với dữ liệu giao dịch, giúp xác thực quyền ký và phát hiện dữ liệu bị thay đổi; không tiết lộ khóa riêng. | Sửa nội dung đã ký khiến kiểm tra chữ ký không còn hợp lệ. |
| **address** (địa chỉ) | Định danh dùng để nhận tài sản hoặc tương tác; thường được tạo từ thông tin khóa công khai hoặc cấu trúc liên quan, tùy mạng. | Người gửi nhập địa chỉ nhận trên đúng mạng. |
| **wallet** (ví) | Phần mềm hoặc thiết bị quản lý khóa và hỗ trợ tạo, ký hay theo dõi giao dịch; tài sản được ghi nhận trên blockchain chứ không nằm vật lý trong ví. | Ứng dụng ví hiển thị số dư đọc từ mạng. |
| **custodial wallet** (ví lưu ký) | Ví mà bên cung cấp dịch vụ giữ hoặc kiểm soát khóa thay người dùng. | Dịch vụ tập trung ký giao dịch cho khách hàng. |
| **self-custody** (tự lưu ký) | Cách người dùng tự kiểm soát khóa và chịu trách nhiệm sao lưu, bảo vệ quyền truy cập. | Người dùng tự giữ cụm từ khôi phục ngoại tuyến. |
| **hot wallet** (ví nóng) | Ví có khóa hoặc khả năng ký được kết nối thường xuyên với thiết bị hay mạng, tiện dùng nhưng tăng bề mặt rủi ro trực tuyến. | Ứng dụng ví trên điện thoại đang kết nối Internet. |
| **cold wallet** (ví lạnh) | Cách lưu giữ khóa tách khỏi kết nối mạng thường xuyên, thường dùng để giảm nguy cơ bị truy cập từ xa. | Thiết bị ký ngoại tuyến được cất giữ an toàn. |
| **transaction lifecycle** (vòng đời giao dịch) | Chuỗi bước từ tạo, ký, phát tán, chờ xử lý, xác thực đến đưa vào khối và nhận xác nhận. | Giao dịch chuyển tài sản đi qua mempool trước khi được chọn. |
| **mempool** (vùng chờ giao dịch) | Khu vực lưu tạm các giao dịch đã phát tán nhưng chưa được đưa vào khối; cách tổ chức có thể khác giữa các nút và mạng. | Giao dịch hợp lệ đang chờ nút tạo khối chọn. |
| **nonce** (số thứ tự dùng một lần) | Trên các mạng dùng mô hình tài khoản, giá trị giúp xác định thứ tự giao dịch của tài khoản và ngăn xử lý lặp theo quy tắc giao thức. | Giao dịch có nonce kế tiếp được xử lý sau giao dịch trước. |
| **transaction fee** (phí giao dịch) | Khoản phí người gửi trả theo quy tắc mạng để giao dịch được xử lý; mức ưu tiên và cách tính tùy mạng, tùy thời điểm. | Phí được tính vào giao dịch chuyển tài sản. |
| **confirmation** (xác nhận) | Trạng thái giao dịch sau khi được đưa vào khối và có thêm khối nối tiếp theo quy tắc mạng; mức độ chắc chắn phụ thuộc cơ chế đồng thuận. | Người nhận chờ thêm xác nhận trước khi xem khoản nhận là đủ chắc chắn. |
| **approval** (phê duyệt quyền) | Sự cho phép một hợp đồng hoặc bên được chỉ định sử dụng một loại tài sản trong phạm vi nhất định; cần hiểu rõ đối tượng và giới hạn trước khi ký. | Người dùng xem hợp đồng nào được quyền chuyển token. |

## 6. Ví dụ minh họa

**Câu 8: Vì sao chữ ký hợp lệ chưa có nghĩa giao dịch đã hoàn tất?** Chữ ký chứng minh giao dịch được tạo bởi người có quyền ký và giúp phát hiện nội dung bị đổi. Nhưng giao dịch còn phải được phát tán, kiểm tra theo quy tắc mạng, được đưa vào khối và nhận xác nhận. Vì vậy phương án nói “chữ ký lập tức ghi giao dịch vào sổ cái” nhầm giữa xác thực quyền ký với xử lý đồng thuận.

**Câu 10: Giao dịch đang ở mempool có thể bị xem là đã xác nhận không?** Không. Mempool chỉ là vùng chờ của các nút; giao dịch chưa được đưa vào khối. Một giao dịch có thể chờ, bị từ chối khi kiểm tra, hoặc được chọn theo điều kiện của mạng. Do đó loại phương án đồng nhất “đã phát tán” với “đã xác nhận”.

**Câu 12: Cần làm gì khi một trang lạ yêu cầu phê duyệt không rõ phạm vi?** Dừng thao tác, kiểm tra mạng, địa chỉ hợp đồng, tài sản và quyền được cấp; không ký nếu không hiểu yêu cầu. Phê duyệt có thể trao quyền sử dụng token cho hợp đồng, nên việc chỉ nhìn thấy tên trang hoặc nút “kết nối” không đủ để kết luận an toàn.

## 7. Những lỗi thường gặp

- **Coin gốc và token:** coin thuộc lớp tài sản gốc của mạng; token tuân theo quy tắc triển khai trên mạng. Token có thể phụ thuộc vào hợp đồng hoặc cơ chế phát hành cụ thể.
- **Đơn vị kế toán và tài sản:** cách ghi giá trị không đồng nghĩa với một đồng tiền độc lập hay quyền sở hữu đã được xác lập.
- **UTXO và tài khoản:** UTXO tiêu thụ các đầu ra chưa chi; mô hình tài khoản cập nhật trạng thái số dư và thường dùng nonce. Không nên áp nonce kiểu tài khoản cho mọi mô hình.
- **Khóa và địa chỉ:** địa chỉ có thể chia sẻ để nhận; khóa riêng phải giữ bí mật. Địa chỉ không phải mật khẩu và không tự cho phép chi tiêu.
- **Chữ ký và mã hóa:** chữ ký xác thực và bảo vệ tính toàn vẹn; không nhằm che giấu nội dung như mã hóa.
- **Ví và tài sản:** ví quản lý quyền truy cập; tài sản được ghi trên sổ cái của mạng.
- **Phát tán và xác nhận:** phát tán chỉ đưa giao dịch đến mạng; mempool là trạng thái chờ, còn xác nhận đến sau khi giao dịch vào khối.
- **Lưu ký và tự lưu ký:** lưu ký chuyển trách nhiệm giữ khóa cho bên cung cấp; tự lưu ký cho người dùng quyền kiểm soát trực tiếp nhưng cũng đặt trách nhiệm khôi phục lên họ.
- **Ví nóng và ví lạnh:** mức kết nối ảnh hưởng rủi ro và tiện lợi; tên gọi không thay thế việc bảo vệ thiết bị, cụm từ khôi phục và quy trình ký.

## 8. Câu hỏi ôn tập

### Câu 1

Tài sản gốc của một blockchain, thường được dùng theo quy tắc của chính mạng, được gọi là gì?

A. Coin gốc  
B. Token ứng dụng  
C. Địa chỉ ví  
D. Chữ ký số  

**Đáp án:** A. **Giải thích:** Coin gốc thuộc chính mạng. Token là tài sản theo quy tắc được triển khai trên mạng; địa chỉ định danh nhận; chữ ký là bằng chứng mật mã.

### Câu 2

Chọn các nhận định đúng về coin gốc và token (chọn nhiều).

A. Mọi token đều là coin gốc của blockchain mà nó sử dụng.  
B. Token có thể được quản lý theo quy tắc của hợp đồng trên blockchain.  
C. Coin gốc và token luôn có cùng cơ chế phát hành.  
D. Coin gốc là tài sản gốc của một mạng blockchain.  

**Đáp án:** B, D. **Giải thích:** Token có thể theo quy tắc hợp đồng, còn coin gốc thuộc mạng. Hai loại không nhất thiết có cùng cơ chế phát hành; token không tự trở thành coin gốc chỉ vì dùng mạng đó.

### Câu 3

Điểm khác biệt khái quát nào mô tả đúng UTXO và mô hình tài khoản?

A. UTXO lưu cụm từ khôi phục, còn tài khoản lưu khóa công khai.  
B. UTXO chỉ dùng cho token, còn tài khoản chỉ dùng cho coin gốc.  
C. UTXO dùng đầu ra chưa chi làm giá trị đầu vào; mô hình tài khoản cập nhật trạng thái tài khoản.  
D. Hai mô hình giống hệt nhau, chỉ khác tên gọi trên giao diện.  

**Đáp án:** C. **Giải thích:** Đây là khác biệt ở cách biểu diễn trạng thái và chi tiêu. Loại A nhầm dữ liệu ví với mô hình sổ cái; B và D khái quát sai.

### Câu 4

Đúng hay sai: Đơn vị kế toán tự nó chứng minh rằng có một tài sản blockchain độc lập tương ứng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đơn vị kế toán là cách biểu thị hoặc ghi sổ giá trị; riêng khái niệm này không xác lập sự tồn tại hay quyền sở hữu một tài sản.

### Câu 5

Chức năng nào gắn trực tiếp với khóa riêng trong giao dịch blockchain?

A. Công khai toàn bộ bí mật ví cho mạng.  
B. Tạo chữ ký chứng minh quyền thực hiện giao dịch.  
C. Tự động xác nhận giao dịch trước khi phát tán.  
D. Lưu tài sản vật lý bên trong thiết bị ví.  

**Đáp án:** B. **Giải thích:** Khóa riêng được dùng để tạo chữ ký. Nó phải được giữ bí mật; xác nhận do quy trình mạng quyết định, và tài sản được ghi trên blockchain.

### Câu 6

Một chữ ký số hợp lệ chủ yếu giúp người kiểm tra kết luận điều gì?

A. Nội dung đã được che giấu khỏi mọi nút mạng.  
B. Giao dịch chắc chắn không thể bị trì hoãn.  
C. Khóa riêng đã được gửi công khai cùng giao dịch.  
D. Người ký có quyền tương ứng và dữ liệu được ký không bị sửa theo cách làm mất hiệu lực chữ ký.  

**Đáp án:** D. **Giải thích:** Chữ ký cho phép kiểm tra quyền ký và tính toàn vẹn mà không tiết lộ khóa riêng. Nó không mã hóa nội dung hay bảo đảm thời gian xử lý.

### Câu 7

Giả sử một người cần gửi tài sản cho đối tác. Thông tin nào thường có thể chia sẻ để nhận tài sản, còn thông tin nào phải giữ bí mật?

A. Chia sẻ địa chỉ nhận; giữ bí mật khóa riêng và cụm từ khôi phục.  
B. Chia sẻ khóa riêng; giữ bí mật địa chỉ nhận.  
C. Chia sẻ cả khóa riêng lẫn cụm từ khôi phục để đối tác xác nhận.  
D. Giữ bí mật địa chỉ, nhưng gửi cụm từ khôi phục cho người nhận.  

**Đáp án:** A. **Giải thích:** Địa chỉ dùng để nhận có thể chia sẻ. Khóa riêng và cụm từ khôi phục trao quyền kiểm soát ví, nên không được gửi cho đối tác.

### Câu 8

Giao dịch đã được ký đúng nhưng vừa mới phát tán lên mạng. Kết luận nào chính xác nhất?

A. Giao dịch chắc chắn đã được ghi vĩnh viễn vào mọi bản sao sổ cái.  
B. Tài sản đã chuyển vì chữ ký thay thế bước xác thực mạng.  
C. Giao dịch còn cần được kiểm tra và đưa vào khối theo quy tắc mạng.  
D. Giao dịch không thể xuất hiện trong mempool vì đã ký xong.  

**Đáp án:** C. **Giải thích:** Ký là một bước trong vòng đời. Sau đó giao dịch được phát tán, có thể chờ trong mempool, được xác thực và đưa vào khối; các phương án khác gộp nhầm các bước.

### Câu 9

Đúng hay sai: Mempool là nơi mọi giao dịch đã được xác nhận được lưu vĩnh viễn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mempool là vùng chờ giao dịch chưa được đưa vào khối. Nó không phải bản ghi xác nhận vĩnh viễn.

### Câu 10

Nonce trên mạng dùng mô hình tài khoản thường giúp ích điều gì?

A. Mã hóa địa chỉ người nhận để không ai đọc được.  
B. Xác định thứ tự giao dịch của tài khoản và hỗ trợ ngăn xử lý lặp theo quy tắc mạng.  
C. Thay thế chữ ký số khi người dùng gửi token.  
D. Chỉ định ví nào sẽ lưu khóa ở chế độ lạnh.  

**Đáp án:** B. **Giải thích:** Nonce thường gắn với thứ tự giao dịch của tài khoản. Nó không thay chữ ký, mã hóa địa chỉ hay định nghĩa loại ví; cách dùng cụ thể tùy giao thức.

### Câu 11

Yếu tố nào có thể ảnh hưởng việc giao dịch được xử lý hoặc được chọn vào khối, tùy quy tắc của mạng?

A. Màu sắc giao diện ví và tên người dùng.  
B. Địa chỉ có được viết hoa toàn bộ hay không trong mọi mạng.  
C. Việc người gửi đã chụp màn hình giao dịch.  
D. Phí giao dịch và các điều kiện xử lý của mạng.  

**Đáp án:** D. **Giải thích:** Phí là một thành phần của giao dịch và có thể ảnh hưởng thứ tự ưu tiên theo quy tắc mạng. Giao diện hay ảnh chụp không quyết định đồng thuận.

### Câu 12

Giả sử một trang lạ đề nghị kết nối ví rồi yêu cầu phê duyệt token với phạm vi bạn không hiểu. Hành động nào phù hợp nhất?

A. Xác minh mạng, địa chỉ hợp đồng và phạm vi quyền; từ chối ký nếu chưa hiểu.  
B. Chấp thuận vì kết nối ví không thể tạo quyền sử dụng tài sản.  
C. Gửi cụm từ khôi phục để trang chứng minh danh tính người dùng.  
D. Chọn mạng bất kỳ vì phê duyệt tự chuyển sang đúng mạng.  

**Đáp án:** A. **Giải thích:** Phê duyệt có thể cho phép hợp đồng sử dụng token trong phạm vi nhất định. Cần xác minh chi tiết và chỉ ký điều mình hiểu; không chia sẻ cụm từ khôi phục.

### Câu 13

Một người dùng ví tự lưu ký làm mất thiết bị nhưng còn cụm từ khôi phục đã sao lưu an toàn. Ý nào mô tả đúng nhất?

A. Tài sản đã biến mất cùng thiết bị vì ví chính là nơi chứa tài sản.  
B. Cụm từ khôi phục có thể giúp khôi phục quyền truy cập nếu dùng đúng quy trình và giữ bí mật.  
C. Bất kỳ người nào biết địa chỉ đều có thể khôi phục ví.  
D. Nhà cung cấp ví luôn có thể đặt lại khóa riêng cho ví tự lưu ký.  

**Đáp án:** B. **Giải thích:** Ví quản lý thông tin truy cập, còn số dư được ghi trên blockchain. Cụm từ khôi phục có thể tái tạo quyền truy cập; địa chỉ không đủ để ký, và nhà cung cấp không nhất thiết kiểm soát khóa tự lưu ký.

### Câu 14

Nêu ngắn gọn các chặng chính của vòng đời một giao dịch blockchain.

**Đáp án:** Người dùng tạo và ký giao dịch, phát tán giao dịch lên mạng, giao dịch có thể chờ trong mempool, các nút kiểm tra, rồi giao dịch được đưa vào khối và nhận xác nhận theo quy tắc mạng.

### Câu 15

Vì sao trạng thái “đang chờ” không đồng nghĩa với “thất bại” hoặc “đã hoàn tất”?

**Đáp án:** Đang chờ cho biết giao dịch chưa hoàn tất xử lý, thường chưa vào khối. Nó có thể được chọn sau đó hoặc bị từ chối khi xác thực; cần xem trạng thái trên đúng mạng và chờ xác nhận.

### Câu 16

Nêu hai việc cần kiểm tra trước khi ký giao dịch hoặc phê duyệt bằng ví.

**Đáp án:** Kiểm tra đúng mạng và địa chỉ nhận hoặc địa chỉ hợp đồng; đọc nội dung, tài sản và phạm vi quyền được yêu cầu. Không ký nếu thông tin không rõ, và không cung cấp khóa riêng hay cụm từ khôi phục.

## 9. Tóm tắt kiến thức

- Coin gốc thuộc mạng; token tuân theo quy tắc được triển khai trên mạng; đơn vị kế toán là cách biểu thị giá trị.
- UTXO dùng đầu ra chưa chi làm đầu vào; mô hình tài khoản cập nhật trạng thái tài khoản và thường xét nonce.
- Khóa riêng tạo chữ ký, khóa công khai hỗ trợ kiểm tra; địa chỉ dùng để nhận hoặc định danh theo quy tắc mạng.
- Chữ ký bảo vệ tính toàn vẹn và chứng minh quyền ký, nhưng không tự đưa giao dịch vào khối.
- Giao dịch đi qua bước tạo, ký, phát tán, chờ, xác thực, đưa vào khối và xác nhận; phí và quy tắc mạng ảnh hưởng xử lý.
- Ví quản lý quyền truy cập, không chứa tài sản vật lý; lưu ký, tự lưu ký, ví nóng và ví lạnh có cách phân chia trách nhiệm và rủi ro khác nhau.
- Kiểm tra mạng, địa chỉ, quyền phê duyệt và sao lưu khôi phục; không chia sẻ khóa riêng hay cụm từ khôi phục.

## 10. Bài học tiếp theo

Tiếp tục với [Hợp đồng thông minh và máy ảo](../04-hop-dong-va-ung-dung-web3/01-hop-dong-thong-minh-va-may-ao.md) để tìm hiểu chương trình tự thực thi trên blockchain và môi trường chạy chúng.
