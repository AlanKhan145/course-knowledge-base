---
id: "blockchain--04"
title: "Phi tập trung và mạng ngang hàng"
description: "Giải thích sự khác nhau giữa phân tán, phi tập trung và ngang hàng, đồng thời đánh giá các đánh đổi khi thiết kế mạng blockchain."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "mang-ngang-hang", "phi-tap-trung"]
objectives:
  - "Phân biệt kiến trúc phân tán, phi tập trung và mạng ngang hàng."
  - "Mô tả vai trò của nút mạng, bản sao sổ cái và điểm lỗi đơn."
  - "So sánh quyền tham gia và mức độ kiểm soát trong các kiểu mạng."
  - "Vận dụng các tiêu chí hiệu năng, chống kiểm duyệt, chi phí và quản trị để đánh giá mạng."
prerequisites:
  - "Sổ cái bất biến, sao chép dữ liệu và khả năng chống sửa đổi"
assessment: true
---

# Phi tập trung và mạng ngang hàng
> [!SUMMARY] Tóm tắt nhanh
> Bài học phân biệt cách dữ liệu được phân tán, cách quyền kiểm soát được phân chia và cách các máy tính kết nối ngang hàng. Hiểu các khác biệt này giúp đánh giá blockchain qua cả lợi ích lẫn chi phí vận hành.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một sổ cái có thể được sao chép trên nhiều máy tính nhưng vẫn do một tổ chức duy nhất điều khiển. Vì vậy, nhiều bản sao chưa đủ để kết luận rằng hệ thống đã phi tập trung. Bài này nối tiếp [Sổ cái bất biến, sao chép dữ liệu và khả năng chống sửa đổi](./03-so-cai-bat-bien-sao-chep-du-lieu-va-kha-nang-chong.md), nơi ta đã thấy bản sao giúp phát hiện sửa đổi. Ta sẽ xem ai vận hành các bản sao, ai đặt quy tắc, ai được tham gia và các lựa chọn ấy ảnh hưởng ra sao.

## 2. Mục tiêu học tập
- [ ] Phân biệt kiến trúc phân tán, phi tập trung và mạng ngang hàng.
- [ ] Mô tả vai trò của nút mạng, bản sao sổ cái và điểm lỗi đơn.
- [ ] So sánh quyền tham gia và mức độ kiểm soát trong các kiểu mạng.
- [ ] Vận dụng các tiêu chí hiệu năng, chống kiểm duyệt, chi phí và quản trị để đánh giá mạng.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Sổ cái bất biến, sao chép dữ liệu và khả năng chống sửa đổi](./03-so-cai-bat-bien-sao-chep-du-lieu-va-kha-nang-chong.md). Cần nhớ rằng một blockchain có thể được nhiều máy giữ bản sao, và mã băm giúp phát hiện khi dữ liệu bị đổi. Bản sao là cách lưu dữ liệu; chúng chưa nói ai có quyền quyết định phiên bản nào được chấp nhận.

## 4. Thử đoán trước
1. Nếu một ứng dụng có nhiều máy chủ nhưng tất cả thuộc một công ty, nó đã phi tập trung chưa?
2. Một mạng ngang hàng có nhất thiết cho mọi người tham gia xác thực không?
3. Vì sao tăng số nút độc lập có thể làm mạng tốn kém hoặc chậm hơn?

## 5. Kiến thức cốt lõi
### 5.1. Ba khái niệm không đồng nghĩa
**Distributed system** (hệ thống phân tán) là hệ thống có các thành phần xử lý hoặc lưu dữ liệu trên nhiều máy tính kết nối với nhau. Phân tán mô tả việc bố trí và phối hợp tài nguyên. Các máy đó vẫn có thể thuộc cùng một công ty và nhận lệnh từ một bộ phận trung tâm.

**Decentralization** (phi tập trung) mô tả mức độ quyền kiểm soát và ra quyết định được chia cho nhiều bên độc lập. Không có một chủ thể duy nhất nắm toàn bộ quyền quyết định thiết yếu. Đây thường là một phổ, không phải công tắc chỉ có hai trạng thái: mức phi tập trung phụ thuộc quyền vận hành, quyền thay đổi quy tắc và khả năng gây ảnh hưởng của từng bên.

**Peer-to-peer (P2P)** (mạng ngang hàng) là mô hình các máy tham gia giao tiếp trực tiếp như những nút trong mạng, thay vì mọi trao đổi đều phải qua một máy chủ trung tâm duy nhất. P2P nói về cách các nút kết nối và trao đổi; tự nó không bảo đảm các nút ngang quyền về quản trị hay quyền truy cập.

| Khái niệm | Câu hỏi chính | Có thể vẫn tập trung không? |
|---|---|---|
| Phân tán | Thành phần và dữ liệu nằm ở đâu? | Có, nếu một tổ chức kiểm soát mọi máy |
| Phi tập trung | Quyền kiểm soát chia cho ai? | Mức độ có thể thấp hoặc cao |
| Ngang hàng | Các nút kết nối và trao đổi thế nào? | Có, nếu quyền tham gia hoặc quy tắc do một bên định đoạt |

### 5.2. Nút mạng và bản sao sổ cái
**Node** (nút mạng) là máy tính hoặc tiến trình tham gia giao thức. Tùy loại, nút có thể chuyển tiếp thông điệp, kiểm tra giao dịch, lưu dữ liệu hoặc đề xuất khối. Không phải nút nào cũng làm mọi việc. Một nút chỉ chuyển tiếp dữ liệu có vai trò khác với nút lưu toàn bộ lịch sử và tự kiểm tra quy tắc.

**Ledger replica** (bản sao sổ cái) là dữ liệu sổ cái được lưu tại một nút. Nhiều bản sao có thể đối chiếu với nhau và giúp hệ thống tiếp tục hoạt động khi một máy gặp sự cố. Tuy nhiên, nếu tất cả nút do cùng một nhà vận hành quản lý, họ có thể cùng chịu một quyết định hoặc một lỗi chung. Số lượng bản sao không tự nói lên mức độ độc lập.

### 5.3. Điểm lỗi đơn và quyền tham gia
**Single point of failure** (điểm lỗi đơn) là thành phần mà khi hỏng hoặc bị vô hiệu hóa, toàn hệ thống hoặc chức năng thiết yếu có thể dừng. Một máy chủ duy nhất cung cấp dữ liệu cho cả ứng dụng là ví dụ dễ hình dung. Phân tán dịch vụ qua nhiều máy có thể giảm rủi ro hỏng một máy, nhưng nếu mọi máy phụ thuộc vào cùng tài khoản quản trị, trung tâm dữ liệu, nhà cung cấp hay khóa điều khiển thì vẫn còn điểm tập trung đáng kể.

**Permissionless** (không cần cấp phép) nghĩa là người tham gia có thể chạy nút hoặc gửi giao dịch theo quy tắc công khai mà không cần một đơn vị duyệt từng người trước. **Permissioned** (có cấp phép) nghĩa là một nhóm được xác định kiểm soát ai được tham gia một hoặc nhiều vai trò. Hai kiểu này là lựa chọn thiết kế: mạng có cấp phép có thể phù hợp với tổ chức cần nhận diện thành viên; mạng không cần cấp phép mở rộng quyền tham gia nhưng phải xử lý người tham gia không đáng tin cậy.

### 5.4. Mạng blockchain trong sơ đồ

```mermaid
flowchart LR
A["Nút A giữ bản sao"] --- B["Nút B giữ bản sao"]
B --- C["Nút C kiểm tra giao dịch"]
C --- D["Nút D chuyển tiếp thông tin"]
D --- A
```

Đường nối biểu thị khả năng trao đổi giữa các nút, không phải một cấu hình bắt buộc cho mọi blockchain. Các nút có thể giữ vai trò và lượng dữ liệu khác nhau. Giao thức quy định cách chúng kiểm tra và cập nhật trạng thái chung; việc nhiều nút trao đổi không tự giải quyết bất đồng, đó là chủ đề đồng thuận ở phần sau của khóa.

## 6. Giải thích chi tiết
Phi tập trung đem lại khả năng giảm phụ thuộc vào một bên duy nhất. Nếu một nhà vận hành chặn một giao dịch hoặc ngừng dịch vụ, các bên độc lập khác có thể tiếp tục duy trì mạng, tùy thiết kế và mức độ phân tán thực tế. Đây là cơ sở của khả năng chống kiểm duyệt, tức khó để một chủ thể đơn phương ngăn giao dịch hợp lệ hoặc xóa lịch sử được mạng chấp nhận. Khả năng này không tuyệt đối: nhà cung cấp hạ tầng, cổng truy cập hoặc nhóm kiểm soát phần lớn quyền xác thực vẫn có thể tạo ảnh hưởng lớn.

> [!TIP] Cách kiểm tra
> Đừng chỉ đếm máy chủ. Hãy hỏi ai sở hữu chúng, ai có thể tắt chúng, ai kiểm soát phần mềm và ai có quyền thay đổi quy tắc.

Sao chép và phối hợp qua nhiều nút thường thêm chi phí truyền dữ liệu, lưu trữ, kiểm tra và điều phối. Mạng mở cần chống thư rác và hành vi gian lận mà không thể tin cậy trước danh tính người tham gia; các cơ chế bảo vệ có thể làm giao dịch tốn tài nguyên. Một hệ thống nhỏ do một bên quản lý đôi khi xử lý nhanh hơn vì ít phải đồng bộ và thống nhất giữa các bên.

> [!WARNING] Đừng đồng nhất
> Mạng P2P không tự động công bằng hoặc phi tập trung. Một nhóm nhỏ có thể kiểm soát phần lớn hạ tầng, phần mềm, quyền xác thực hoặc quá trình nâng cấp dù các máy vẫn kết nối ngang hàng.

Quản trị cũng là đánh đổi. Một đơn vị trung tâm có thể đưa ra quyết định nhanh và chịu trách nhiệm rõ hơn, nhưng người dùng phụ thuộc vào đơn vị đó. Nhiều bên độc lập có tiếng nói rộng hơn, nhưng thảo luận và phối hợp thay đổi có thể chậm, bất đồng có thể kéo dài. Phi tập trung không xóa bỏ quản trị; nó phân bố quyền quản trị và khiến việc phối hợp trở thành vấn đề cần thiết kế.

Không có một thước đo đơn giản bao quát mọi chiều. Khi đánh giá, tách riêng quyền vận hành nút, khả năng đọc và ghi dữ liệu, quyền xác thực, quyền đề xuất thay đổi và quyền triển khai phần mềm. Mạng có thể mở ở một chiều nhưng hạn chế ở chiều khác.

## 7. Ví dụ minh họa
Giả sử một trường đại học lưu sổ điểm trên bốn máy chủ để tránh mất dữ liệu khi một máy hỏng. Cả bốn máy đều do một phòng công nghệ quản trị, và chỉ phòng này được phép sửa quy tắc.

1. Có nhiều máy lưu dữ liệu, nên hệ thống có tính phân tán về lưu trữ.
2. Các bản sao giúp phục hồi khi một máy lỗi, nhưng quyền điều khiển vẫn tập trung ở phòng công nghệ.
3. Nếu sinh viên chỉ được đọc điểm, còn phòng công nghệ mới được ghi và xác nhận, quyền tham gia bị giới hạn.
4. Nếu các máy giao tiếp trực tiếp, có thể có đặc điểm P2P ở tầng kết nối; điều đó không thay đổi việc phòng công nghệ là bên quản trị.
5. So với một sổ cái do một máy duy nhất giữ, hệ thống giảm rủi ro hỏng một máy. Nhưng nếu phòng công nghệ hoặc hạ tầng chung ngừng hoạt động, toàn hệ thống vẫn có thể gián đoạn.

Lý do cần tách từng câu hỏi là kiến trúc lưu trữ, kết nối và quyền quyết định trả lời ba vấn đề khác nhau. Gọi toàn bộ hệ thống là “phi tập trung” chỉ vì có bốn máy sẽ che mất trung tâm quyền lực.

## 8. Thực hành
Một nhóm thiết kế sổ cái chung cho nhiều tổ chức. Mỗi tổ chức vận hành một nút; thành viên đã được xác minh mới được xác thực giao dịch. Hãy phân loại mô hình và nêu hai đánh đổi có thể có.

- [ ] Nêu vì sao mô hình có tính phân tán.
- [ ] Cho biết quyền tham gia mang tính cấp phép hay không cần cấp phép.
- [ ] Nêu một lợi ích về kiểm soát hoặc trách nhiệm.
- [ ] Nêu một chi phí hoặc giới hạn về hiệu năng, khả năng chống kiểm duyệt hay quản trị.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Các tổ chức giữ nút riêng nên dữ liệu và vận hành được phân tán giữa nhiều đơn vị. Vì thành viên cần được xác minh, đây là mô hình có cấp phép ở vai trò xác thực. Có thể quy trách nhiệm thành viên rõ hơn và hạn chế người lạ tham gia, nhưng mạng phụ thuộc vào nhóm được duyệt; phối hợp nhiều tổ chức cũng có thể tốn thời gian và tài nguyên hơn một hệ thống do một bên quản lý.

</details>

## 9. Những lỗi thường gặp
- **Nhầm phân tán với phi tập trung** — nhiều máy nói về vị trí tài nguyên; cần xem quyền kiểm soát thuộc về bao nhiêu bên độc lập.
- **Nhầm P2P với không có máy chủ hay tổ chức ảnh hưởng** — kiểu kết nối ngang hàng không cho biết ai đặt quy tắc hoặc kiểm soát nút.
- **Nhầm nhiều bản sao với nhiều bên độc lập** — các bản sao có thể cùng thuộc một nhà vận hành.
- **Nhầm chống kiểm duyệt với không thể kiểm duyệt** — phân tán quyền lực làm việc chặn đơn phương khó hơn, nhưng không loại bỏ mọi điểm tập trung.

## 10. Giải thích bằng lời của bạn
1. Phân tán trả lời câu hỏi gì, còn phi tập trung trả lời câu hỏi gì?
2. Nút mạng có thể đảm nhiệm những vai trò nào?
3. Vì sao nhiều bản sao vẫn có thể tồn tại điểm lỗi đơn?
4. Một lợi ích và một chi phí của quyền tham gia rộng là gì?

## 11. Câu hỏi ôn tập
### Câu 1
Một công ty đặt dữ liệu trên nhiều máy chủ nhưng công ty đó kiểm soát toàn bộ máy. Mô tả nào phù hợp nhất?

A. Hệ thống phân tán, nhưng quyền kiểm soát vẫn tập trung  
B. Hệ thống phi tập trung vì máy chủ nằm ở nhiều nơi  
C. Mạng không cần cấp phép vì có nhiều máy  
D. Mạng ngang hàng nên công ty không thể thay quy tắc  

**Đáp án:** A. **Giải thích:** Nhiều máy mô tả sự phân tán, còn một công ty vẫn nắm quyền kiểm soát; vị trí máy không quyết định quyền tham gia hay quản trị.

### Câu 2
Vai trò nào mô tả đúng một nút mạng blockchain?

A. Luôn là máy duy nhất có quyền ghi dữ liệu  
B. Có thể lưu dữ liệu, kiểm tra hoặc chuyển tiếp thông tin theo vai trò  
C. Bắt buộc phải lưu mọi dữ liệu của mọi blockchain  
D. Chỉ là tên gọi khác của người sở hữu token  

**Đáp án:** B. **Giải thích:** Nút có thể đảm nhận các vai trò khác nhau tùy giao thức; không phải nút nào cũng là máy chủ trung tâm, lưu toàn bộ dữ liệu hoặc đại diện một người sở hữu token.

### Câu 3
Điều gì giúp nhận biết một điểm lỗi đơn?

A. Thành phần đó có bản sao ở nhiều nơi  
B. Thành phần đó chỉ xử lý một loại giao dịch  
C. Khi nó hỏng, chức năng thiết yếu có thể dừng  
D. Thành phần đó kết nối trực tiếp với các nút khác  

**Đáp án:** C. **Giải thích:** Điểm lỗi đơn là thành phần mà sự cố có thể làm gián đoạn chức năng thiết yếu; số bản sao hoặc cách kết nối không tự định nghĩa khái niệm.

### Câu 4
Những nhận định nào đúng về phân tán và phi tập trung? (chọn nhiều)

A. Phân tán mô tả tài nguyên được bố trí trên nhiều thành phần  
B. Nhiều máy thuộc một đơn vị luôn chứng minh quyền lực được chia đều  
C. Phi tập trung liên quan đến cách quyền kiểm soát được phân chia  
D. Mạng ngang hàng luôn không có quản trị  

**Đáp án:** A, C. **Giải thích:** Phân tán nói về bố trí các thành phần, còn phi tập trung nói về phân chia quyền; nhiều máy không bảo đảm quyền lực chia đều và P2P vẫn cần quản trị.

### Câu 5
Đúng hay sai: Mạng ngang hàng bảo đảm mọi người đều được phép xác thực giao dịch.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** P2P mô tả cách các nút kết nối và trao đổi; quyền xác thực phụ thuộc quy tắc tham gia của mạng.

### Câu 6
Một mạng không cần cấp phép có thể phải đối mặt với yêu cầu thiết kế nào?

A. Chỉ cần tin mọi nút vì ai cũng có thể tham gia  
B. Loại bỏ hoàn toàn nhu cầu truyền dữ liệu giữa các nút  
C. Tập trung toàn bộ quyết định vào một máy chủ bí mật  
D. Hạn chế thư rác và gian lận khi không duyệt trước từng người tham gia  

**Đáp án:** D. **Giải thích:** Quyền tham gia rộng đồng nghĩa mạng không thể mặc định tin danh tính từng người, nên phải có cơ chế chống lạm dụng; các lựa chọn khác không giải quyết vấn đề đó.

### Câu 7
Vì sao phi tập trung có thể làm quản trị và vận hành tốn kém hơn?

**Đáp án:** Nhiều bên độc lập cần truyền dữ liệu, kiểm tra và phối hợp để duy trì trạng thái chung hoặc thay đổi quy tắc. Cách này giảm phụ thuộc vào một bên nhưng có thể tăng chi phí tài nguyên và thời gian đạt đồng thuận quản trị.

## 12. Tóm tắt kiến thức
- Phân tán nói về bố trí và phối hợp máy tính; phi tập trung nói về phân chia quyền kiểm soát.
- P2P mô tả cách các nút kết nối, không tự bảo đảm quyền lực ngang nhau.
- Nút có thể lưu bản sao, kiểm tra giao dịch hoặc chuyển tiếp thông tin theo vai trò.
- Nhiều bản sao giảm một số rủi ro, nhưng không loại bỏ điểm lỗi chung nếu quyền sở hữu và hạ tầng vẫn tập trung.
- Quyền tham gia rộng có thể tăng khả năng chống kiểm duyệt, đồng thời làm tăng yêu cầu về tài nguyên, hiệu năng và phối hợp quản trị.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nền tảng Blockchain và Web3
- Distributed systems
- Peer-to-peer networking
- Decentralization in distributed systems

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Nền tảng blockchain](./05-on-tap-nen-tang-blockchain.md) để củng cố các khái niệm nền tảng trước khi học về mạng và đồng thuận.
