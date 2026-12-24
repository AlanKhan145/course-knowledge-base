---
id: "blockchain--11"
title: "Khóa riêng, khóa công khai và chữ ký số"
description: "Giải thích cách cặp khóa tạo địa chỉ và chữ ký chứng minh quyền kiểm soát giao dịch mà không tiết lộ khóa riêng."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "mat-ma", "chu-ky-so"]
objectives:
  - "Giải thích vai trò của khóa riêng và khóa công khai trong cặp khóa mật mã."
  - "Mô tả cách khóa công khai được dùng để tạo địa chỉ blockchain."
  - "Phân biệt chữ ký số với việc tiết lộ khóa riêng và nêu giới hạn của chữ ký."
  - "Liệt kê cách quản lý cụm từ khôi phục, lưu ký và nguy cơ mất quyền truy cập."
prerequisites:
  - "Tiền mã hóa, token và mô hình sổ cái"
assessment: true
---

# Khóa riêng, khóa công khai và chữ ký số
> [!SUMMARY] Tóm tắt nhanh
> Cặp khóa mật mã cho phép một người chứng minh quyền kiểm soát tài sản số mà không công khai bí mật dùng để ký. Hiểu cách khóa, địa chỉ và chữ ký liên hệ với nhau giúp bạn đọc giao dịch và giảm rủi ro mất quyền truy cập.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Tiền mã hóa, token và mô hình sổ cái](./01-tien-ma-hoa-token-va-mo-hinh-so-cai.md), bạn đã gặp tài sản được ghi nhận trên sổ cái blockchain. Để yêu cầu mạng cập nhật sổ cái, người dùng cần chứng minh họ có quyền thực hiện hành động tương ứng. Mật mã khóa công khai giúp làm việc đó bằng một cặp khóa có quan hệ toán học: khóa riêng giữ bí mật, khóa công khai có thể chia sẻ. Bài này tập trung vào cặp khóa, địa chỉ, chữ ký và trách nhiệm bảo vệ quyền truy cập.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của khóa riêng và khóa công khai trong cặp khóa mật mã.
- [ ] Mô tả cách khóa công khai được dùng để tạo địa chỉ blockchain.
- [ ] Phân biệt chữ ký số với việc tiết lộ khóa riêng và nêu giới hạn của chữ ký.
- [ ] Liệt kê cách quản lý cụm từ khôi phục, lưu ký và nguy cơ mất quyền truy cập.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Tiền mã hóa, token và mô hình sổ cái](./01-tien-ma-hoa-token-va-mo-hinh-so-cai.md). Hãy nhớ rằng blockchain lưu trạng thái và giao dịch theo quy tắc của mạng; địa chỉ thường là thông tin công khai để nhận hoặc tham chiếu tài sản. Mỗi hệ thống có thể dùng thuật toán, định dạng địa chỉ và quy trình xác minh khác nhau.

## 4. Thử đoán trước

1. Nếu địa chỉ được chia sẻ công khai, điều gì cần được giữ bí mật?
2. Chữ ký giao dịch có cho phép người khác suy ra khóa riêng không?
3. Nếu mất cụm từ khôi phục, ai có thể lấy lại quyền truy cập?

## 5. Kiến thức cốt lõi

### 5.1. Cặp khóa mật mã

**Public-key cryptography** (mật mã khóa công khai) sử dụng hai khóa liên hệ toán học. **Private key** (khóa riêng) là bí mật cho phép tạo chữ ký hợp lệ. **Public key** (khóa công khai) được suy ra từ khóa riêng theo phép toán một chiều của hệ thống và có thể dùng để kiểm tra chữ ký.

Một chiều ở đây không có nghĩa là phép toán tuyệt đối không thể đảo trong mọi hoàn cảnh. Ý nghĩa thực tế là, với thuật toán và kích thước khóa phù hợp, việc tìm khóa riêng từ khóa công khai được thiết kế để không khả thi bằng phương tiện tính toán thông thường. Khóa riêng cần được sinh bằng nguồn ngẫu nhiên an toàn và bảo vệ khỏi sao chép trái phép.

### 5.2. Từ khóa công khai đến địa chỉ

**Address** (địa chỉ) thường được tạo từ khóa công khai hoặc từ một biểu diễn liên quan đến khóa công khai, qua các bước biến đổi như băm và mã hóa định dạng. Vì vậy, địa chỉ không nhất thiết chính là khóa công khai. Cách tạo địa chỉ khác nhau giữa các blockchain; một số định dạng có thể biểu diễn trực tiếp dữ liệu khóa, số khác dùng giá trị dẫn xuất.

Địa chỉ là nơi người khác có thể gửi tài sản hoặc dữ liệu theo quy tắc mạng. Việc biết địa chỉ không trao quyền ký. Ai có khóa riêng hoặc cơ chế kiểm soát khóa phù hợp mới có thể tạo chữ ký được giao thức chấp nhận.

### 5.3. Chữ ký số chứng minh quyền ký

**Digital signature** (chữ ký số) là dữ liệu mật mã được tạo từ khóa riêng và nội dung cần ký. Mạng hoặc phần mềm xác minh dùng khóa công khai tương ứng để kiểm tra chữ ký. Chữ ký gắn với nội dung cụ thể: nếu nội dung bị thay đổi, phép xác minh phải thất bại theo thiết kế chuẩn.

Chữ ký giúp xác thực rằng nội dung được tạo bởi bên nắm quyền ký tương ứng và bảo vệ tính toàn vẹn của nội dung. Nó không cần đưa khóa riêng vào giao dịch. Chữ ký cũng không tự chứng minh danh tính pháp lý ngoài đời; nó chứng minh quyền sử dụng khóa theo quy tắc mật mã.

### 5.4. Sơ đồ quan hệ giữa khóa và chữ ký

```mermaid
flowchart LR
  A["Khóa riêng"] --> B["Tạo chữ ký cho nội dung"]
  C["Nội dung giao dịch"] --> B
  B --> D["Chữ ký số"]
  E["Khóa công khai"] --> F["Kiểm tra chữ ký"]
  D --> F
  C --> F
  F --> G["Hợp lệ hoặc không hợp lệ"]
  E --> H["Dẫn xuất địa chỉ"]
```

### 5.5. Cụm từ khôi phục và lưu ký

**Recovery phrase** (cụm từ khôi phục) là cách biểu diễn dễ ghi lại của dữ liệu bí mật dùng để khôi phục một hoặc nhiều khóa trong một số loại ví. Ai có được cụm từ có thể kiểm soát các khóa mà nó khôi phục; vì thế cần giữ kín và lưu trữ an toàn. Không chụp hoặc gửi cụm từ qua kênh không đáng tin, không nhập vào trang hay ứng dụng không được xác minh.

**Custody** (lưu ký) mô tả ai đang nắm hoặc quản lý khóa. Với tự lưu ký, người dùng chịu trách nhiệm bảo vệ bí mật và phương án khôi phục. Với dịch vụ lưu ký, nhà cung cấp quản lý khóa hoặc quyền truy cập theo thỏa thuận; người dùng phụ thuộc vào quy trình, hệ thống và khả năng hoạt động của nhà cung cấp. Mất khóa tự lưu ký có thể làm tài sản không thể sử dụng; mất quyền truy cập dịch vụ lưu ký cần xử lý theo quy trình của dịch vụ.

| Thành phần | Có thể chia sẻ? | Vai trò chính | Rủi ro nếu lộ hoặc mất |
|---|---|---|---|
| Khóa riêng | Không | Tạo chữ ký để yêu cầu hành động | Lộ có thể cho phép người khác ký; mất có thể mất quyền kiểm soát |
| Khóa công khai | Thường có | Kiểm tra chữ ký hoặc làm đầu vào tạo địa chỉ | Có thể làm lộ liên kết hoạt động tùy hệ thống, nhưng không tự cấp quyền ký |
| Địa chỉ | Thường có | Nhận tài sản hoặc tham chiếu tài khoản | Gửi sai địa chỉ có thể khiến giao dịch không đến nơi mong muốn |
| Cụm từ khôi phục | Không | Khôi phục khóa trong ví hỗ trợ | Lộ có thể trao quyền kiểm soát; mất có thể cản trở khôi phục |

## 6. Giải thích chi tiết

### Chữ ký xác thực điều gì?

Khi ký, ví thường ký dữ liệu giao dịch hoặc một biểu diễn mật mã của dữ liệu đó. Người xác minh kiểm tra rằng chữ ký phù hợp với nội dung và khóa công khai. Nếu một người sửa người nhận hoặc số lượng sau khi ký, chữ ký không còn xác minh cho nội dung mới. Đây là cơ chế bảo vệ tính toàn vẹn.

Chữ ký không có nghĩa mọi giao dịch được ký chắc chắn sẽ thành công. Giao dịch còn phải đúng định dạng, đáp ứng điều kiện của giao thức, có đủ tài nguyên cần thiết và được mạng xử lý theo quy tắc đồng thuận. Chi tiết vòng đời giao dịch sẽ được trình bày trong [Vòng đời giao dịch trên blockchain](./03-vong-doi-giao-dich-tren-blockchain.md).

> [!TIP] Kiểm tra nội dung
> Trước khi ký, hãy xem chính xác dữ liệu đang được chấp thuận: hành động, tài sản hoặc quyền được cấp, và bên nhận nếu có. Chữ ký hợp lệ trên nội dung gây hại vẫn có thể thực hiện điều người ký đã chấp thuận.

### Khóa công khai không phải bí mật đăng nhập

Khóa công khai có thể được dùng để xác minh, nhưng việc công khai nó không đồng nghĩa công khai khóa riêng. Tuy vậy, dữ liệu công khai có thể giúp người khác liên kết hoạt động trên sổ cái hoặc phân tích mối quan hệ giữa các giao dịch. Quyền riêng tư vì thế là câu hỏi riêng, không được đảm bảo chỉ nhờ giữ khóa riêng kín.

> [!WARNING] Bảo vệ bí mật
> Không đưa khóa riêng hoặc cụm từ khôi phục vào biểu mẫu, tin nhắn hay trang web để “xác minh ví”. Một bên yêu cầu bí mật này có thể ký thay bạn.

### Không thể khôi phục bằng cách đoán

Trong tự lưu ký, không có nút đặt lại mật khẩu chung của blockchain để cấp lại khóa cũ. Nếu bản sao khóa và cụm từ khôi phục đều mất, không có người quản trị mạng nào mặc nhiên có thể tạo lại quyền ký. Sao lưu cần chống cả thất lạc, hư hỏng và truy cập trái phép; bản sao nên được cất ở nơi phù hợp với mức rủi ro cá nhân.

> [!NOTE] Trách nhiệm lưu ký
> Chọn tự lưu ký hay dịch vụ lưu ký là lựa chọn về trách nhiệm và mức phụ thuộc. Hãy hiểu rõ ai giữ khóa, cách khôi phục, và điều gì xảy ra khi mất thiết bị hoặc dịch vụ gián đoạn.

## 7. Ví dụ minh họa

Giả sử Lan dùng một ví để gửi token cho Minh. Ví tạo hoặc quản lý khóa riêng của Lan, còn địa chỉ nhận của Minh được nhập làm nơi đích.

1. Lan kiểm tra địa chỉ nhận và nội dung giao dịch. Lý do: chữ ký sẽ gắn với nội dung cụ thể, nên cần rà soát trước khi xác nhận.
2. Ví dùng khóa riêng của Lan để tạo chữ ký cho giao dịch. Khóa riêng không được đính kèm như một phần công khai của giao dịch.
3. Giao dịch cùng chữ ký được đưa tới mạng. Các nút dùng thông tin khóa công khai liên quan để kiểm tra chữ ký theo quy tắc của hệ thống.
4. Nếu Lan vô tình sửa nội dung sau khi ký, chữ ký cũ không xác minh cho nội dung đã sửa. Ví cần tạo chữ ký tương ứng với nội dung mới.
5. Mạng còn kiểm tra các điều kiện giao thức khác. Chữ ký hợp lệ chứng minh quyền ký và tính toàn vẹn, chứ không thay thế mọi bước kiểm tra.

## 8. Thực hành

Giả sử Nam tự lưu ký tài sản trong một ví. Nam lưu địa chỉ để nhận tiền, giữ cụm từ khôi phục trong một tệp đồng bộ đám mây không mã hóa và thường ký yêu cầu cấp quyền mà không đọc nội dung. Hãy nêu ba rủi ro và đề xuất một cách cải thiện cho mỗi rủi ro.

- [ ] Phân biệt dữ liệu công khai với bí mật có thể cấp quyền ký.
- [ ] Nêu rủi ro khi cụm từ khôi phục bị lộ.
- [ ] Nêu rủi ro khi ký mà không kiểm tra nội dung.
- [ ] Đề xuất cách lưu trữ và thói quen ký an toàn hơn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Địa chỉ có thể chia sẻ để nhận tài sản, nhưng cụm từ khôi phục phải được giữ kín; tệp không mã hóa có nguy cơ bị người khác truy cập và dùng để khôi phục khóa. Nam nên lưu cụm từ ngoại tuyến ở nơi kiểm soát truy cập tốt, đồng thời có phương án sao lưu phù hợp. Việc ký mù có thể chấp thuận nội dung không mong muốn, nên cần đọc hành động và quyền được yêu cầu trước khi xác nhận.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khóa công khai với khóa riêng** — khóa công khai hỗ trợ xác minh; khóa riêng là bí mật dùng để ký.
- **Nhầm địa chỉ với quyền kiểm soát** — biết địa chỉ thường chỉ giúp gửi hoặc tra cứu, không tự tạo quyền ký.
- **Nhầm chữ ký với mã hóa** — chữ ký xác minh nguồn gốc theo khóa và tính toàn vẹn, không nhất thiết che nội dung.
- **Nhầm cụm từ khôi phục với mật khẩu thông thường** — cụm từ có thể khôi phục khóa; lộ cụm từ có thể trao quyền kiểm soát tài sản.

## 10. Giải thích bằng lời của bạn

1. Khóa riêng và khóa công khai khác nhau ở vai trò nào?
2. Vì sao biết địa chỉ không đồng nghĩa có quyền chuyển tài sản?
3. Chữ ký giúp kiểm tra điều gì, và không tự chứng minh điều gì?
4. Bạn sẽ bảo vệ cụm từ khôi phục ra sao để giảm nguy cơ vừa mất vừa bị lộ?

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của khóa riêng trong hệ thống chữ ký số là gì?

A. Tạo chữ ký cho nội dung cần được chấp thuận  
B. Công khai số dư cho mọi nút mạng  
C. Mã hóa mọi khối trong blockchain  
D. Tạo lại giao dịch đã bị mạng từ chối  

**Đáp án:** A. **Giải thích:** Khóa riêng dùng để tạo chữ ký. Khóa không tự công khai số dư, mã hóa mọi khối hay bảo đảm giao dịch được chấp nhận.

### Câu 2

Thông tin nào thường có thể chia sẻ để người khác gửi tài sản đến bạn?

A. Cụm từ khôi phục của ví  
B. Khóa riêng của tài khoản  
C. Địa chỉ nhận trên blockchain  
D. Mã bí mật dùng để ký  

**Đáp án:** C. **Giải thích:** Địa chỉ thường được chia sẻ để nhận tài sản. Các bí mật dùng để ký hoặc khôi phục phải được bảo vệ.

### Câu 3

Điều nào mô tả đúng việc xác minh chữ ký số?

A. Khôi phục khóa riêng từ chữ ký  
B. Kiểm tra chữ ký phù hợp với nội dung và khóa công khai  
C. Xác nhận danh tính pháp lý của người ký  
D. Che nội dung giao dịch khỏi mọi người  

**Đáp án:** B. **Giải thích:** Phép xác minh kiểm tra mối liên hệ giữa chữ ký, nội dung và khóa công khai. Nó không khôi phục khóa riêng, xác nhận danh tính ngoài đời hay mặc định mã hóa nội dung.

### Câu 4

Những phát biểu nào đúng về chữ ký số? (chọn nhiều)

A. Nội dung thay đổi có thể khiến chữ ký cũ không còn xác minh hợp lệ.  
B. Chữ ký công khai khóa riêng để mọi nút cùng dùng.  
C. Chữ ký có thể chứng minh quyền ký tương ứng với khóa công khai.  
D. Chữ ký hợp lệ bảo đảm giao dịch chắc chắn được ghi vào khối.  

**Đáp án:** A, C. **Giải thích:** Chữ ký gắn với nội dung và xác minh quyền ký tương ứng. Nó không tiết lộ khóa riêng và không thay thế các điều kiện xử lý giao dịch của mạng.

### Câu 5

Đúng hay sai: Cụm từ khôi phục bị lộ có thể cho người khác khả năng khôi phục khóa và kiểm soát tài sản liên quan.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cụm từ khôi phục là dữ liệu bí mật có thể tái tạo khóa trong ví hỗ trợ, nên cần giữ kín.

### Câu 6

Đúng hay sai: Một chữ ký hợp lệ tự nó chứng minh người ký là một cá nhân cụ thể ngoài đời.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chữ ký chứng minh quyền sử dụng khóa tương ứng theo phép kiểm tra mật mã, không tự gắn khóa với danh tính pháp lý ngoài đời.

### Câu 7

Vì sao người dùng tự lưu ký cần bảo vệ và sao lưu cụm từ khôi phục?

**Đáp án:** Cụm từ có thể khôi phục khóa để kiểm soát tài sản. Nếu bị lộ, người khác có thể dùng nó; nếu mất cả cụm từ lẫn bản sao khóa, người dùng có thể mất khả năng truy cập.

## 12. Tóm tắt kiến thức

- Khóa riêng là bí mật dùng để tạo chữ ký; khóa công khai hỗ trợ xác minh.
- Địa chỉ thường được dẫn xuất từ khóa công khai hoặc dữ liệu liên quan, nhưng không đồng nhất với khóa.
- Chữ ký số xác thực quyền ký theo khóa và tính toàn vẹn của nội dung mà không tiết lộ khóa riêng.
- Chữ ký hợp lệ không đảm bảo giao dịch thỏa mọi điều kiện mạng hoặc được ghi nhận.
- Cụm từ khôi phục là bí mật quan trọng; lưu ký xác định ai chịu trách nhiệm giữ và khôi phục khóa.

## 13. Tài liệu tham khảo

- Nền tảng Blockchain và Web3
- Public-key cryptography
- Digital signatures
- Hierarchical deterministic wallets

## 14. Bài học tiếp theo

Học [Vòng đời giao dịch trên blockchain](./03-vong-doi-giao-dich-tren-blockchain.md) để theo dõi cách giao dịch đã ký được truyền đi, xác minh và ghi nhận trên mạng.
