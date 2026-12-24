---
id: "blockchain--07"
title: "Proof of Work và Proof of Stake"
description: "Giải thích cách Proof of Work và Proof of Stake chọn người đề xuất khối, bảo vệ mạng và tạo ra những đánh đổi khác nhau."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "dong-thuan", "bao-mat"]
objectives:
  - "Giải thích quy trình xác thực khối và động lực trong Proof of Work."
  - "Mô tả staking, validator và slashing trong Proof of Stake."
  - "So sánh hai cơ chế theo bảo mật, năng lượng, hiệu năng và giả định tin cậy."
  - "Nhận diện giới hạn và rủi ro tập trung của mỗi cơ chế."
prerequisites:
  - "Đồng thuận và bài toán Byzantine"
assessment: true
---

# Proof of Work và Proof of Stake
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách mạng blockchain chọn người đề xuất khối và khiến việc gian lận trở nên tốn kém hoặc có thể bị phạt. Hiểu hai cơ chế giúp đánh giá đúng các đánh đổi về bảo mật, năng lượng, hiệu năng và mức độ tập trung.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một blockchain cần quy tắc để các nút đi đến cùng một lịch sử giao dịch dù không có một máy chủ trung tâm quyết định. Hai cách phổ biến là **Proof of Work** (PoW, bằng chứng công việc) và **Proof of Stake** (PoS, bằng chứng cổ phần). PoW gắn quyền đề xuất khối với việc tiêu tốn năng lực tính toán; PoS gắn quyền đó với tài sản được khóa làm bảo đảm. Cả hai đều cần quy tắc kiểm tra khối, cơ chế khuyến khích hành vi đúng và cách xử lý khi có người hành xử sai. Không có cơ chế nào tự động loại bỏ mọi rủi ro.

## 2. Mục tiêu học tập
- [ ] Giải thích quy trình xác thực khối và động lực trong Proof of Work.
- [ ] Mô tả staking, validator và slashing trong Proof of Stake.
- [ ] So sánh hai cơ chế theo bảo mật, năng lượng, hiệu năng và giả định tin cậy.
- [ ] Nhận diện giới hạn và rủi ro tập trung của mỗi cơ chế.

## 3. Kiến thức cần chuẩn bị
Đọc [Đồng thuận và bài toán Byzantine](./01-dong-thuan-va-bai-toan-byzantine.md) để nhớ vì sao các nút cần quy tắc đồng thuận khi thông điệp có thể trễ hoặc người tham gia có thể lỗi. Hai ý cần nhớ: nút mạng tự kiểm tra dữ liệu theo quy tắc giao thức; đồng thuận giúp chọn lịch sử được công nhận, chứ không biến dữ liệu ngoài đời thành đúng sự thật.

## 4. Thử đoán trước
1. Vì sao người đào không thể chỉ tuyên bố rằng mình đã tìm thấy khối hợp lệ?
2. Validator khóa tài sản để đạt mục đích gì?
3. Tiêu thụ ít năng lượng hơn có đồng nghĩa PoS không có rủi ro bảo mật không?

## 5. Kiến thức cốt lõi

### 5.1. Proof of Work chọn người đề xuất bằng công việc
Trong PoW, thợ đào gom các giao dịch hợp lệ thành ứng viên khối, rồi thử nhiều giá trị đầu vào để tạo giá trị băm đáp ứng mục tiêu độ khó. Mỗi lần thử là một phép tính; kết quả khó đoán trước, nên phải thử lặp lại. Người tìm được kết quả phù hợp phát tán khối và bằng chứng công việc. Những nút khác kiểm tra khối và bằng chứng đó độc lập. Việc tìm đáp án tốn công, còn kiểm tra đáp án tương đối dễ.

### 5.2. Xác thực không chỉ là kiểm tra phép tính
Một khối có bằng chứng PoW vẫn có thể bị từ chối nếu giao dịch sai quy tắc. Nút đầy đủ kiểm tra cấu trúc khối, bằng chứng công việc, tính hợp lệ của từng giao dịch, thứ tự và các điều kiện trạng thái theo giao thức. Chẳng hạn, giao dịch chi tiêu vượt số dư không trở nên hợp lệ chỉ vì được đưa vào khối đã đào. Nếu hợp lệ, nút lưu và chuyển tiếp khối; sau đó các khối tiếp nối làm tăng độ sâu của lịch sử. Trong một số mạng PoW, nhánh có tổng công việc tích lũy lớn hơn thường được ưu tiên theo quy tắc giao thức.

### 5.3. Phần thưởng và chi phí trong PoW
Thợ đào cạnh tranh vì phần thưởng khối và phí giao dịch theo quy tắc của mạng. Để tham gia, họ chi cho thiết bị, điện, làm mát, vận hành và kết nối. Phần thưởng tạo động lực bảo vệ mạng, nhưng không bảo đảm ai cũng hành động đúng trong mọi hoàn cảnh. Khi giá trị lợi ích từ việc tấn công thấp hơn chi phí và rủi ro mất doanh thu, động lực kinh tế có thể làm tấn công kém hấp dẫn; đây là giả định thiết kế, không phải định luật bất biến.

### 5.4. Proof of Stake dùng tài sản làm cam kết
Trong PoS, người tham gia khóa một lượng tài sản theo quy tắc mạng để trở thành **validator** (trình xác thực). Giao thức chọn validator đề xuất hoặc xác nhận khối qua các vòng. Cách chọn cụ thể khác nhau giữa các mạng, nhưng không nên hiểu đơn giản rằng người có nhiều tiền luôn tự mình quyết định toàn bộ lịch sử. Nút vẫn phải kiểm tra khối và chữ ký theo quy tắc. Validator có thể nhận phần thưởng khi làm đúng và đúng hạn.

### 5.5. Slashing và rủi ro tập trung
**Slashing** (phạt cắt stake) là cơ chế một số giao thức dùng để tịch thu một phần tài sản đã khóa khi validator vi phạm điều kiện có thể chứng minh, chẳng hạn ký các thông điệp xung đột. Mức phạt và hành vi bị phạt tùy giao thức. Mất kết nối hoặc cấu hình sai có thể gây mất phần thưởng hay hình phạt khác; không phải mọi lỗi đều tự động bị slashing. PoS cũng có nguy cơ tập trung nếu stake, hạ tầng vận hành hoặc dịch vụ ủy quyền dồn vào ít bên. Người ủy quyền thường vẫn chịu một số rủi ro theo quy tắc hệ thống.

### 5.6. So sánh khái quát

| Khía cạnh | Proof of Work | Proof of Stake |
|---|---|---|
| Cơ sở tham gia | Năng lực tính toán và chi phí vận hành | Tài sản được khóa và điều kiện validator |
| Chi phí chính | Thiết bị, điện, làm mát | Cơ hội sử dụng vốn, vận hành và rủi ro bị phạt |
| Kiểm tra khối | Nút kiểm tra giao dịch và bằng chứng công việc | Nút kiểm tra giao dịch, chữ ký và quy tắc đồng thuận |
| Rủi ro tập trung | Pool đào, thiết bị và nguồn năng lượng | Nhà nắm giữ stake, dịch vụ staking và hạ tầng |
| Giả định kinh tế | Tấn công cần công việc và tài nguyên đáng kể | Tấn công có thể làm tổn hại stake hoặc bị phạt theo giao thức |

## 6. Giải thích chi tiết
PoW khiến việc tạo một chuỗi cạnh tranh đòi hỏi công việc tính toán. Muốn sửa một khối cũ và thuyết phục mạng chấp nhận lịch sử thay thế, kẻ tấn công phải tạo lại công việc liên quan và cạnh tranh với phần còn lại của mạng. Mức khó phụ thuộc vào tổng năng lực tham gia, quy tắc độ khó, số xác nhận và cách mạng xử lý nhánh. Vì vậy, “đã vào khối” không đồng nghĩa giao dịch không thể bị đảo ngược ngay lập tức; ứng dụng thường cân nhắc độ sâu xác nhận phù hợp với rủi ro.

PoS chuyển chi phí từ tiêu hao tài nguyên tính toán sang vốn bị khóa và khả năng chịu phạt. Nếu validator ký hai thông điệp mâu thuẫn, bằng chứng có thể được giao thức dùng để phạt. Nhưng bảo mật còn phụ thuộc thiết kế lựa chọn validator, quy tắc hoàn tất, phân phối stake, phần mềm, khóa ký và cơ chế phục hồi khi lỗi. Một phần stake tập trung vào vài tổ chức có thể khiến quyền xác nhận và ảnh hưởng quản trị tập trung theo.

Năng lượng và hiệu năng cũng cần phân biệt. PoW tiêu thụ điện cho cạnh tranh tính toán; PoS thường không cần cuộc đua băm kiểu đó nên nhu cầu năng lượng cho đồng thuận thấp hơn. Tuy nhiên, tốc độ xác nhận, thông lượng và độ trễ không thể suy ra chỉ từ tên cơ chế. Chúng còn tùy thiết kế khối, mạng truyền tin, giới hạn thực thi và cách giao thức xử lý sự cố. “Nhanh” cũng có thể chỉ thời gian thấy khối mới hoặc mức độ chắc chắn rằng khối đã hoàn tất.

Giả định tin cậy khác nhau. PoW dựa vào việc công việc tấn công đủ tốn kém và các nút tự kiểm tra quy tắc; nó không đòi hỏi validator khóa token. PoS dựa vào cơ chế stake, khả năng nhận diện hành vi vi phạm và an toàn khóa ký. Cả hai đều dựa vào phần mềm đúng, phân phối đủ đa dạng và người dùng phân biệt được khối hợp lệ với khối chỉ được một bên quảng bá.

> [!TIP] Đọc đúng chi phí
> Hỏi “ai phải bỏ ra thứ gì, để làm hành vi nào trở nên đắt hơn?” Với PoW là tài nguyên tính toán và chi phí vận hành; với PoS là vốn cam kết, lợi ích có thể mất và các điều kiện phạt.

> [!WARNING] Không tuyệt đối hóa
> PoW không đồng nghĩa phi tập trung hoàn hảo, và PoS không đồng nghĩa tập trung tất yếu. Hãy xem phân bố người tham gia, rào cản tham gia, cơ chế xử lý lỗi và khả năng kiểm chứng của nút.

> [!NOTE] Bảo mật có điều kiện
> Không thể so sánh bảo mật chỉ bằng một nhãn. Cần nêu rõ mạng nào, trước kiểu tấn công nào, trong điều kiện phân phối tài nguyên và quy tắc đồng thuận nào.

## 7. Ví dụ minh họa
Giả sử một mạng PoW có khối chứa giao dịch chuyển tài sản từ An sang Bình. Các nút nhận khối sẽ xử lý như sau:

1. Kiểm tra khối có đúng cấu trúc và bằng chứng công việc có đạt mục tiêu hiện hành không. Nếu sai, loại khối.
2. Kiểm tra giao dịch có chữ ký phù hợp và không vi phạm trạng thái sổ cái. Nếu An không đủ tài sản theo quy tắc, khối bị loại dù bằng chứng công việc hợp lệ.
3. Nếu mọi kiểm tra đạt, nút chấp nhận khối rồi theo dõi các khối tiếp theo. Thợ đào được trả phần thưởng và phí theo quy tắc mạng.
4. Khi có nhánh cạnh tranh, nút áp dụng quy tắc chọn nhánh của mạng. Thêm khối sau làm tăng công việc tích lũy của nhánh; người dùng chờ thêm xác nhận khi cần giảm rủi ro đảo chiều.

Giả sử cùng mục tiêu là xác nhận khối trong một mạng PoS. Validator được chọn đề xuất khối, các validator khác gửi xác nhận theo giao thức. Nút vẫn kiểm tra giao dịch và chữ ký. Nếu một validator ký thông điệp xung đột và giao thức quy định có thể chứng minh vi phạm, stake của validator có thể bị cắt. Quy trình này thay chi phí tính toán cạnh tranh bằng cam kết tài sản và quy tắc phạt, chứ không loại bỏ bước kiểm tra độc lập.

## 8. Thực hành
Một nhóm đang chọn cơ chế đồng thuận cho mạng thử nghiệm của mình. Hãy ghi ra hai câu hỏi cần trả lời trước khi chọn PoW hay PoS, một lợi ích và một giới hạn của mỗi cơ chế, rồi nêu rõ nhóm sẽ đo hoặc quan sát điều gì để phát hiện tập trung hóa.

- [ ] Nêu ai có quyền đề xuất hoặc xác nhận khối trong từng cơ chế.
- [ ] Liệt kê chi phí chính của mỗi cơ chế.
- [ ] Nêu một rủi ro tập trung tương ứng.
- [ ] Phân biệt kiểm tra hợp lệ của khối với việc chọn nhánh hoặc hoàn tất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

PoW dựa vào thợ đào cạnh tranh bằng công việc tính toán; chi phí chính gồm thiết bị và điện, còn tập trung hóa có thể xuất hiện qua pool đào hoặc nguồn tài nguyên. PoS dựa vào validator có stake; vốn khóa và vận hành là chi phí, còn stake hoặc dịch vụ staking có thể tập trung. Nhóm nên quan sát phân bố công việc đào hoặc stake và số bên độc lập kiểm soát hạ tầng. Cả hai cơ chế vẫn cần nút kiểm tra khối theo quy tắc.
</details>

## 9. Những lỗi thường gặp
- **Nhầm tìm khối với xác thực khối** — PoW tạo bằng chứng tốn công; mỗi nút vẫn tự kiểm tra giao dịch và quy tắc.
- **Nhầm stake với phí đã mất** — stake thường bị khóa làm bảo đảm; khả năng bị phạt tùy hành vi và thiết kế giao thức.
- **Nhầm ít năng lượng với không có chi phí** — PoS giảm nhu cầu cuộc đua tính toán nhưng vẫn cần vốn, vận hành và bảo vệ khóa.
- **Nhầm có phần thưởng với bảo đảm trung thực** — động lực ảnh hưởng lựa chọn hành vi, còn an toàn phụ thuộc thiết kế và điều kiện thực tế.

## 10. Giải thích bằng lời của bạn
1. Vì sao PoW yêu cầu công việc để đề xuất khối nhưng không bắt nút khác làm lại toàn bộ công việc?
2. Stake tạo cam kết gì cho validator?
3. Slashing khác mất phần thưởng do ngoại tuyến như thế nào?
4. Vì sao không thể kết luận cơ chế nào an toàn hơn nếu chưa nêu giả định và kiểu tấn công?

## 11. Câu hỏi ôn tập

### Câu 1
Trong PoW, bằng chứng công việc chủ yếu có vai trò gì?

A. Chứng minh người tạo khối đã thực hiện công việc tính toán theo mục tiêu độ khó  
B. Thay thế việc nút kiểm tra từng giao dịch trong khối  
C. Chứng minh mọi dữ liệu ngoài đời được ghi trong khối là chính xác  
D. Buộc người nhận giao dịch phải khóa tài sản trước khi đọc khối  

**Đáp án:** A. **Giải thích:** Bằng chứng cho thấy khối đáp ứng yêu cầu tính toán; nút vẫn kiểm tra giao dịch. Nó không xác nhận dữ liệu đời thực hay buộc người đọc khóa tài sản.

### Câu 2
Một validator trong PoS thường làm gì?

A. Bán thiết bị tính toán cho mọi nút trong mạng  
B. Khóa tài sản theo quy tắc và tham gia đề xuất hoặc xác nhận khối  
C. Có quyền sửa quy tắc giao thức mà không cần sự đồng thuận nào  
D. Bỏ qua kiểm tra chữ ký nếu đã được chọn đề xuất khối  

**Đáp án:** B. **Giải thích:** Validator cam kết stake và tham gia quy trình đồng thuận. Việc được chọn không trao quyền sửa quy tắc hoặc miễn kiểm tra.

### Câu 3
Điều nào mô tả đúng slashing?

A. Phần thưởng cố định trả cho mọi người dùng nắm giữ token  
B. Phí giao dịch bị xóa khi khối đạt đủ xác nhận  
C. Một dạng phạt có thể cắt stake khi validator vi phạm điều kiện được giao thức quy định  
D. Quy trình tăng tốc xử lý mọi giao dịch đang chờ  

**Đáp án:** C. **Giải thích:** Slashing áp dụng theo quy tắc và bằng chứng vi phạm của giao thức. Nó không phải phần thưởng, phí giao dịch hay cơ chế tăng tốc.

### Câu 4
Điều nào có thể là rủi ro tập trung trong cả PoW lẫn PoS? (chọn nhiều)

A. Năng lực đào hoặc stake tập trung vào ít bên  
B. Mọi nút đều tự kiểm tra khối  
C. Một số pool đào hoặc dịch vụ staking chiếm vai trò lớn  
D. Giao thức công khai quy tắc xác thực  

**Đáp án:** A, C. **Giải thích:** Tập trung nguồn lực và dịch vụ trung gian có thể tạo ảnh hưởng lớn. Tự kiểm tra khối và quy tắc công khai là đặc tính hỗ trợ kiểm chứng, không tự thân là tập trung hóa.

### Câu 5
Đúng hay sai: Trong PoS, khối do validator đề xuất được chấp nhận mà không cần nút khác kiểm tra giao dịch.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nút vẫn kiểm tra giao dịch và chữ ký theo quy tắc mạng, bất kể khối do ai đề xuất.

### Câu 6
Phát biểu nào so sánh năng lượng và hiệu năng chính xác nhất?

A. PoS luôn xử lý nhiều giao dịch hơn mọi mạng PoW  
B. PoW không dùng điện nếu thợ đào làm đúng quy tắc  
C. Chỉ cần biết cơ chế đồng thuận là tính được độ trễ của mạng  
D. PoS thường tránh cuộc đua tính toán kiểu PoW, nhưng hiệu năng còn tùy thiết kế giao thức  

**Đáp án:** D. **Giải thích:** PoS thường không cần cuộc đua băm tiêu thụ tài nguyên như PoW. Thông lượng và độ trễ còn phụ thuộc nhiều thành phần khác, nên không thể khẳng định thứ hạng tuyệt đối.

### Câu 7
Vì sao một khối có bằng chứng PoW hợp lệ vẫn có thể bị nút từ chối?

**Đáp án:** Vì bằng chứng công việc chỉ thỏa điều kiện tính toán, không chứng minh mọi giao dịch trong khối tuân thủ quy tắc. Nút phải kiểm tra giao dịch và trạng thái sổ cái độc lập.

## 12. Tóm tắt kiến thức
- PoW chọn người đề xuất khối qua công việc tính toán; nút vẫn xác thực nội dung khối.
- PoS dùng stake làm cam kết cho validator; một số hành vi vi phạm có thể bị slashing.
- Hai cơ chế có chi phí và giả định bảo mật khác nhau, không cơ chế nào xóa mọi rủi ro.
- PoS thường giảm nhu cầu năng lượng cho cuộc đua tính toán, nhưng hiệu năng tùy thiết kế mạng.
- Tập trung hóa có thể xuất hiện ở năng lực đào, stake, dịch vụ trung gian hoặc hạ tầng vận hành.

## 13. Tài liệu tham khảo
- Nền tảng Blockchain và Web3
- Bitcoin: A Peer-to-Peer Electronic Cash System
- Ethereum Proof-of-Stake
- Byzantine Fault Tolerance

## 14. Bài học tiếp theo
Tiếp tục với [Fork, nâng cấp và quản trị giao thức](./03-fork-nang-cap-va-quan-tri-giao-thuc.md) để tìm hiểu cách mạng xử lý các nhánh lịch sử và thay đổi quy tắc đồng thuận.
