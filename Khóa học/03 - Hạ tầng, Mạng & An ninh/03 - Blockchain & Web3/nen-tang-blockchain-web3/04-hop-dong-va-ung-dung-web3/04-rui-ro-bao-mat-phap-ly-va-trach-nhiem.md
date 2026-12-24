---
id: "blockchain--18"
title: "Rủi ro bảo mật, pháp lý và trách nhiệm"
description: "Nhận diện rủi ro Web3, đánh giá tác động và đặt câu hỏi thẩm định trước khi sử dụng ứng dụng."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "bao-mat", "phap-ly"]
objectives:
  - "Giải thích các nhóm rủi ro bảo mật thường gặp trong ứng dụng Web3."
  - "So sánh rủi ro ở khóa, hợp đồng, oracle, cầu nối và hạ tầng mạng."
  - "Đánh giá riêng tư, tuân thủ theo bối cảnh và tác động tới người dùng."
  - "Vận dụng bộ câu hỏi thẩm định để nhận diện điểm cần kiểm tra."
prerequisites:
  - "Ứng dụng Web3 và oracle"
assessment: true
---

# Rủi ro bảo mật, pháp lý và trách nhiệm

> [!SUMMARY] Tóm tắt nhanh
> Ứng dụng Web3 có thể thất bại ở khóa, mã hợp đồng, oracle, cầu nối hoặc quy trình quản trị. Nhận diện điểm yếu giúp giảm thiệt hại và làm rõ trách nhiệm với người dùng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ứng dụng Web3 thường kết hợp ví, hợp đồng thông minh, oracle và giao diện, đôi khi thêm cầu nối giữa các mạng. Mỗi thành phần có giả định tin cậy và cách hỏng riêng. Giao dịch đã xác nhận có thể khó đảo ngược, nên lỗi kỹ thuật nhanh chóng trở thành thiệt hại thực tế. Bài này nối kiến thức về ứng dụng Web3 và oracle với cách xem xét an toàn, riêng tư, tuân thủ và trách nhiệm.

## 2. Mục tiêu học tập

- [ ] Giải thích các nhóm rủi ro bảo mật thường gặp trong ứng dụng Web3.
- [ ] So sánh rủi ro ở khóa, hợp đồng, oracle, cầu nối và hạ tầng mạng.
- [ ] Đánh giá riêng tư, tuân thủ theo bối cảnh và tác động tới người dùng.
- [ ] Vận dụng bộ câu hỏi thẩm định để nhận diện điểm cần kiểm tra.

## 3. Kiến thức cần chuẩn bị

Đọc [Ứng dụng Web3 và oracle](./03-ung-dung-web3-va-oracle.md). Hợp đồng thực thi quy tắc đã triển khai, còn oracle đưa dữ liệu ngoài chuỗi vào hệ thống. Khóa riêng kiểm soát quyền ký; ai có khóa hoặc quyền quản trị tương ứng có thể tạo ảnh hưởng lớn.

## 4. Thử đoán trước

1. Mã hợp đồng công khai có đồng nghĩa hợp đồng an toàn không?
2. Khi oracle đưa giá sai, lỗi nằm ở dữ liệu, hợp đồng hay thiết kế?
3. Người dùng cần biết gì trước khi ký giao dịch khó đảo ngược?

## 5. Kiến thức cốt lõi

### 5.1. Bề mặt rủi ro

**Attack surface** (bề mặt tấn công) là tập hợp điểm mà lỗi, thao túng hoặc truy cập trái phép có thể ảnh hưởng hệ thống. Trong Web3, nó gồm khóa, mã hợp đồng, nguồn dữ liệu, cầu nối, máy chủ giao diện, thư viện phụ thuộc và mạng.

```mermaid
flowchart LR
  A["Người dùng và khóa"] --> B["Giao diện"]
  B --> C["Hợp đồng"]
  C --> D["Oracle"]
  C --> E["Cầu nối"]
  F["Quản trị và nâng cấp"] --> C
  G["Mạng và hạ tầng"] --> B
```

Hợp đồng không phải điểm rủi ro duy nhất. Kẻ tấn công có thể lừa người dùng ký ở giao diện giả, khai thác lỗi logic, làm sai dữ liệu đầu vào hoặc chiếm quyền nâng cấp.

### 5.2. Khóa bị lộ và phishing

**Private key** (khóa riêng) hoặc cụm từ khôi phục bị lộ cho phép người khác ký thay chủ ví. Khóa có thể bị lấy qua thiết bị nhiễm mã độc, bản sao lưu không an toàn hoặc trang giả. **Phishing** (lừa đảo giả mạo) dùng trang, tin nhắn hoặc yêu cầu ký trông đáng tin để dụ người dùng tiết lộ bí mật hay cấp quyền.

Ký giao dịch và ký thông điệp đều có thể xác nhận ý định hoặc cấp quyền, nhưng nội dung và hệ quả khác nhau. Người dùng nên kiểm tra tên miền qua kênh đáng tin, đọc yêu cầu, giới hạn quyền cấp và bảo vệ bản sao lưu ngoại tuyến. Không chia sẻ khóa riêng hoặc cụm từ khôi phục.

### 5.3. Lỗi hợp đồng và quyền quản trị

Lỗi hợp đồng có thể đến từ điều kiện biên không được xử lý, kiểm tra quyền thiếu, thứ tự thao tác sai hoặc giả định không còn đúng khi hợp đồng tương tác với hợp đồng khác. Kiểm thử và rà soát độc lập giảm khả năng bỏ sót, nhưng không chứng minh mã không có lỗi.

**Admin privilege** (quyền quản trị) có thể cho phép tạm dừng, đổi tham số, nâng cấp hoặc chuyển tài sản. Quyền này hữu ích khi ứng phó sự cố, đồng thời tạo rủi ro tập trung: khóa quản trị bị chiếm hoặc người giữ quyền hành động ngoài kỳ vọng có thể tác động nhiều người. Cần công khai phạm vi quyền, cách phê duyệt, giới hạn và cách thông báo.

### 5.4. Oracle, cầu nối và nghẽn mạng

Oracle có thể cung cấp dữ liệu trễ, sai hoặc bị thao túng. Hợp đồng chạy đúng mã vẫn có thể đưa ra kết quả sai nếu đầu vào không đáng tin. Cầu nối (bridge) chuyển thông tin hoặc tài sản giữa mạng và thường dựa vào cơ chế xác thực, nhóm ký hoặc hợp đồng trung gian. Điểm yếu ở đó có thể gây mất tài sản hoặc trạng thái không nhất quán.

**Network congestion** (nghẽn mạng) làm giao dịch chậm, phí biến động hoặc giao dịch không được xử lý như dự kiến. Nghẽn không nhất thiết là tấn công, nhưng có thể khiến việc rút tài sản, hủy lệnh hay phản ứng sự cố khó hơn. Hãy xét điều gì xảy ra khi thành phần dừng hoạt động hoặc dữ liệu không cập nhật.

### 5.5. Khôi phục và giới hạn tính bất biến

**Recoverability** (khả năng khôi phục) là khả năng trở lại trạng thái hoạt động an toàn sau lỗi. Giao dịch đã xác nhận thường không có nút hoàn tác trung tâm. Hệ thống có thể có cơ chế tạm dừng, nâng cấp, khôi phục khóa hoặc quy trình hỗ trợ; các cơ chế này có giới hạn và có thể đòi hỏi quyền quản trị.

| Thành phần | Rủi ro tiêu biểu | Câu hỏi kiểm tra |
|---|---|---|
| Khóa người dùng | Lộ khóa, mất quyền truy cập | Có bản sao lưu và cách khôi phục phù hợp không? |
| Hợp đồng | Lỗi logic hoặc kiểm soát quyền | Đã rà soát, kiểm thử và giới hạn thiệt hại chưa? |
| Oracle | Dữ liệu sai hoặc trễ | Nguồn dữ liệu và cách xử lý khi thiếu dữ liệu là gì? |
| Cầu nối | Xác thực sai giữa các mạng | Ai hoặc cơ chế nào xác nhận thông điệp? |
| Quản trị | Lạm dụng hoặc chiếm quyền | Ai có quyền, quyền đó bị giới hạn ra sao? |

### 5.6. Riêng tư, tuân thủ và trách nhiệm

Dữ liệu trên blockchain thường có thể được nhiều người quan sát và sao chép. Địa chỉ không nhất thiết nêu tên thật, nhưng có thể liên kết hoạt động theo thời gian hoặc kết hợp dữ liệu ngoài chuỗi để suy ra danh tính. Không nên mặc định dữ liệu công khai là vô danh hay dữ liệu đã ghi có thể xóa.

**Compliance** (tuân thủ) phụ thuộc nơi hoạt động, loại dịch vụ, đối tượng người dùng, cách lưu ký tài sản và vai trò đơn vị vận hành. Không có câu trả lời pháp lý áp dụng cho mọi ứng dụng. Cần xác định bối cảnh cụ thể và tìm tư vấn chuyên môn khi quyết định có hệ quả pháp lý.

Trách nhiệm không tự biến mất vì ứng dụng phi tập trung. Người viết mã, bên vận hành giao diện, người kiểm soát quyền quản trị, nhà cung cấp dữ liệu và người dùng có vai trò khác nhau. Đánh giá cần xem ai kiểm soát thành phần nào, ai có thể ngăn hoặc sửa lỗi, ai truyền đạt rủi ro và người dùng có hiểu lựa chọn hay không.

## 6. Giải thích chi tiết

Đánh giá rủi ro theo khả năng xảy ra và mức độ tác động. Một lỗi hiếm nhưng có thể làm mất tài sản khác với lỗi giao diện khiến người dùng phải thử lại. Hãy mô tả kịch bản, tài sản hoặc dữ liệu bị ảnh hưởng, người chịu tác động và biện pháp giảm thiệt hại, thay vì gán con số không có căn cứ.

> [!TIP] Mẹo
> Lần theo thao tác từ đầu đến cuối: người dùng thấy gì, ký gì, hợp đồng kiểm tra gì, dữ liệu đến từ đâu và ai có quyền thay đổi quy tắc.

Riêng tư và an toàn có thể xung đột. Ghi dữ liệu cá nhân trực tiếp lên sổ cái làm tăng nguy cơ lộ lâu dài. Thiết kế nên giảm dữ liệu nhạy cảm công khai, phân định dữ liệu trên chuỗi và ngoài chuỗi, đồng thời kiểm tra quyền truy cập và thời hạn lưu trữ.

> [!WARNING] Cảnh báo
> Kiểm toán không phải bảo đảm tuyệt đối. Mã có thể đổi sau rà soát, phụ thuộc bên ngoài có thể phát sinh lỗi mới, hoặc cấu hình triển khai khác cấu hình đã kiểm tra.

Thẩm định cần xem cả thiết kế và vận hành. Hỏi về cập nhật mã, người giữ khóa, quy trình khi phát hiện lỗi, cách thông báo, giới hạn thiệt hại và con đường người dùng nhận hỗ trợ. Nếu không thể khôi phục, người dùng cần biết trước khi giao tài sản hoặc dữ liệu.

## 7. Ví dụ minh họa

Giả sử một ứng dụng cho phép khóa tài sản trên mạng A để nhận tài sản đại diện trên mạng B. Hãy xem xét chuỗi rủi ro:

1. **Giao diện và ký:** xác định ứng dụng yêu cầu ký gì, có xin quyền rộng hơn nhu cầu không. Phishing có thể giả giao diện thật hoặc hướng người dùng ký lệnh nguy hiểm.
2. **Hợp đồng:** hỏi hợp đồng nào giữ tài sản, ai có quyền tạm dừng hoặc nâng cấp và quy trình phê duyệt ra sao. Lỗi mã hoặc quyền quản trị có thể ảnh hưởng tài sản đã khóa.
3. **Cầu nối:** tìm hiểu thông điệp giữa hai mạng được xác nhận thế nào và xử lý ra sao khi mạng chậm. Xác nhận sai hoặc trễ có thể làm tài sản hai phía không khớp.
4. **Khôi phục:** xác định ai có thể dừng hệ thống, người dùng được báo thế nào và có thể rút tài sản trong sự cố không. Giao dịch khó đảo ngược nên phản ứng cần được dự liệu.
5. **Dữ liệu và trách nhiệm:** xem hoạt động nào công khai, bên nào vận hành giao diện và nơi cần đánh giá tuân thủ. Địa chỉ ví có thể liên kết hoạt động khác; trách nhiệm phụ thuộc vai trò và bối cảnh.

Không nên khẳng định ứng dụng an toàn chỉ vì hợp đồng công khai. Hãy nêu rủi ro đã biết, giả định còn phải tin, giới hạn bảo vệ và điều người dùng cần cân nhắc.

## 8. Thực hành

**Đề bài:** Chọn một ứng dụng Web3 quen thuộc hoặc tình huống giả định. Viết bản thẩm định ngắn, không cần kết luận pháp lý.

- [ ] Liệt kê tài sản, dữ liệu và người dùng có thể bị ảnh hưởng.
- [ ] Nêu rủi ro ở khóa, hợp đồng, oracle hoặc cầu nối nếu có.
- [ ] Xác định quyền quản trị và ai nắm quyền đó.
- [ ] Mô tả điều xảy ra khi mạng nghẽn hoặc thành phần ngừng hoạt động.
- [ ] Đánh giá dữ liệu công khai và câu hỏi tuân thủ cần chuyên gia xem xét.
- [ ] Viết ba câu hỏi cần được giải đáp trước khi tin cậy ứng dụng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Gợi ý lời giải:** Với ứng dụng giả định khóa tài sản và phát hành tài sản đại diện, người dùng chịu rủi ro từ khóa ví, hợp đồng lưu ký, cơ chế xác nhận cầu nối và khả năng rút khi mạng nghẽn. Cần hỏi ai có quyền nâng cấp hoặc tạm dừng, dữ liệu nào có thể liên kết danh tính, và quy trình thông báo sự cố là gì. Câu hỏi tuân thủ phụ thuộc nơi cung cấp dịch vụ, người dùng mục tiêu và vai trò vận hành; không thể kết luận chỉ từ mã hợp đồng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mã công khai với mã an toàn** — công khai giúp kiểm tra, nhưng không loại bỏ lỗi logic hoặc cấu hình sai.
- **Nhầm địa chỉ ví ẩn danh với riêng tư** — địa chỉ có thể liên kết với hoạt động và danh tính ngoài chuỗi.
- **Nhầm kiểm toán với bảo đảm** — rà soát đánh giá phạm vi và phiên bản cụ thể, không cam kết không có lỗi.
- **Nhầm phi tập trung với không có trách nhiệm** — vẫn cần xác định ai vận hành, kiểm soát quyền và truyền đạt rủi ro.

## 10. Giải thích bằng lời của bạn

1. Vì sao lỗi oracle có thể làm ứng dụng sai dù hợp đồng chạy đúng?
2. Quyền quản trị hỗ trợ ứng phó thế nào và tạo rủi ro gì?
3. Vì sao dữ liệu trên chuỗi ảnh hưởng riêng tư dù địa chỉ không ghi tên?
4. Bạn sẽ hỏi gì để biết ứng dụng có thể ứng phó sự cố và hỗ trợ người dùng?

## 11. Câu hỏi ôn tập

### Câu 1

Điều nào mô tả đúng nhất rủi ro khi khóa riêng bị lộ?

A. Người khác có thể ký giao dịch bằng quyền kiểm soát của khóa đó  
B. Mạng tự động đổi địa chỉ của người dùng  
C. Hợp đồng được bảo đảm không thể chạy  
D. Dữ liệu công khai tự biến mất  

**Đáp án:** A. **Giải thích:** Khóa riêng dùng tạo chữ ký; người có khóa có thể hành động như chủ thể kiểm soát nó. Các lựa chọn khác không phải hệ quả của việc lộ khóa.

### Câu 2

Vì sao cần xem xét oracle khi đánh giá ứng dụng dùng dữ liệu ngoài chuỗi?

A. Oracle luôn có quyền nâng cấp mọi hợp đồng  
B. Dữ liệu sai hoặc trễ có thể làm hợp đồng đưa ra kết quả không phù hợp  
C. Oracle khiến mọi giao dịch riêng tư  
D. Oracle thay thế toàn bộ mạng blockchain  

**Đáp án:** B. **Giải thích:** Hợp đồng có thể thực thi đúng nhưng đầu vào sai hoặc trễ vẫn dẫn tới kết quả sai. Oracle không mặc nhiên có các quyền còn lại.

### Câu 3

Phát biểu nào đúng về kiểm toán hợp đồng?

A. Kiểm toán xóa bỏ mọi rủi ro vận hành  
B. Chỉ cần kiểm toán thì không cần kiểm thử  
C. Kiểm toán có thể phát hiện vấn đề trong phạm vi rà soát nhưng không bảo đảm tuyệt đối  
D. Kiểm toán làm quyền quản trị không còn quan trọng  

**Đáp án:** C. **Giải thích:** Rà soát có phạm vi và thời điểm cụ thể; phiên bản, cấu hình hoặc phụ thuộc có thể đổi. Kiểm toán không thay thế biện pháp khác.

### Câu 4

Những yếu tố nào cần xem khi thẩm định cầu nối? (chọn nhiều)

A. Cách thông điệp giữa các mạng được xác nhận  
B. Màu sắc biểu tượng ứng dụng  
C. Cách xử lý khi mạng chậm hoặc thành phần dừng  
D. Ai có quyền quản trị hoặc thay đổi cơ chế  

**Đáp án:** A, C, D. **Giải thích:** Cơ chế xác nhận, tình huống lỗi và quyền kiểm soát liên quan trực tiếp đến an toàn. Màu biểu tượng không cho biết độ an toàn kỹ thuật.

### Câu 5

Đúng hay sai: Vì địa chỉ ví không trực tiếp ghi tên thật, mọi giao dịch của địa chỉ đó đều riêng tư.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hoạt động công khai có thể liên kết theo thời gian hoặc kết hợp dữ liệu ngoài chuỗi để suy ra danh tính.

### Câu 6

Giả sử một ứng dụng có nút tạm dừng do nhóm quản trị kiểm soát. Nhận định nào cân bằng nhất?

A. Nút tạm dừng luôn chứng minh ứng dụng an toàn  
B. Quyền tạm dừng hỗ trợ phản ứng sự cố nhưng cần giới hạn và minh bạch  
C. Người dùng không cần biết ai nắm quyền  
D. Quyền đó loại bỏ nguy cơ lỗi hợp đồng  

**Đáp án:** B. **Giải thích:** Cơ chế dừng có thể hạn chế thiệt hại, nhưng quyền quản trị cũng là phần của mô hình tin cậy cần đánh giá.

### Câu 7

Nêu ngắn gọn cách đánh giá trách nhiệm và tuân thủ của một ứng dụng Web3.

**Đáp án:** Xác định bối cảnh hoạt động, loại dịch vụ, người dùng và vai trò của từng bên như bên viết mã, vận hành giao diện, kiểm soát quyền hoặc cung cấp dữ liệu. Từ đó đánh giá nghĩa vụ và tác động người dùng trong bối cảnh cụ thể, đồng thời tìm tư vấn chuyên môn khi cần.

## 12. Tóm tắt kiến thức

- Bề mặt rủi ro Web3 trải từ khóa và giao diện đến hợp đồng, oracle, cầu nối và hạ tầng.
- Lộ khóa, phishing, lỗi mã và quyền quản trị có thể gây thiệt hại dù giao thức vẫn hoạt động.
- Oracle, cầu nối, nghẽn mạng và khả năng khôi phục cần được đánh giá cùng kịch bản lỗi.
- Dữ liệu trên chuỗi có thể ảnh hưởng riêng tư; tuân thủ phụ thuộc bối cảnh và vai trò.
- Thẩm định tốt nêu giả định tin cậy, giới hạn, tác động người dùng và câu hỏi còn bỏ ngỏ.

## 13. Tài liệu tham khảo

- Nền tảng Blockchain và Web3
- OWASP Smart Contract Top 10
- NIST Privacy Framework
- Khái niệm mô hình đe dọa và quản trị khóa

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Hợp đồng thông minh và ứng dụng Web3](./05-on-tap-hop-dong-thong-minh-va-ung-dung-web3.md) để củng cố cách đọc hợp đồng, đánh giá oracle và nhận diện rủi ro.
