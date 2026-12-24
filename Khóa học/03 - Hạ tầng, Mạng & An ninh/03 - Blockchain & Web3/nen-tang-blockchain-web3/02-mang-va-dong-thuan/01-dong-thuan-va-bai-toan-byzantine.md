---
id: "blockchain--06"
title: "Đồng thuận và bài toán Byzantine"
description: "Giải thích cách các nút đạt đồng thuận khi có lỗi hoặc hành vi Byzantine, và đánh giá giới hạn của tính an toàn, khả dụng, fork và finality."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "dong-thuan", "byzantine"]
objectives:
  - "Giải thích vai trò của đồng thuận trong mạng blockchain không có một nút trung tâm đáng tin cậy."
  - "Phân biệt lỗi thông thường với hành vi Byzantine và nêu được đánh đổi giữa an toàn và khả dụng."
  - "Mô tả fork, finality và xác suất đảo ngược giao dịch trong các mô hình đồng thuận khác nhau."
  - "Đánh giá chính xác giới hạn của khẳng định rằng dữ liệu blockchain là bất biến."
prerequisites:
  - "Ôn tập: Nền tảng blockchain"
assessment: true
---

# Đồng thuận và bài toán Byzantine
> [!SUMMARY] Tóm tắt nhanh
> Đồng thuận giúp các nút không hoàn toàn tin nhau thống nhất thứ tự và trạng thái sổ cái. Hiểu các giả định, lỗi Byzantine, fork và finality giúp ta biết khi nào một giao dịch đủ đáng tin và vì sao không nên xem bất biến là tuyệt đối.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Blockchain được sao chép trên nhiều nút, nhưng các nút có thể nhận thông tin vào thời điểm khác nhau và không có một cơ quan duy nhất quyết định sổ cái nào là chuẩn. Đồng thuận là tập hợp quy tắc để mạng chọn cách cập nhật trạng thái chung trong những điều kiện đã giả định. Bài này nối kiến thức về cấu trúc và mạng ngang hàng với các cơ chế cụ thể như Proof of Work và Proof of Stake sẽ học tiếp. Trọng tâm là hiểu cả điều mạng bảo đảm lẫn giới hạn của những bảo đảm đó.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của đồng thuận trong mạng blockchain không có một nút trung tâm đáng tin cậy.
- [ ] Phân biệt lỗi thông thường với hành vi Byzantine và nêu được đánh đổi giữa an toàn và khả dụng.
- [ ] Mô tả fork, finality và xác suất đảo ngược giao dịch trong các mô hình đồng thuận khác nhau.
- [ ] Đánh giá chính xác giới hạn của khẳng định rằng dữ liệu blockchain là bất biến.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập: Nền tảng blockchain](../01-nen-tang-blockchain/05-on-tap-nen-tang-blockchain.md). Hai ý cần nhớ: nhiều nút giữ các bản sao sổ cái; mạng ngang hàng không mặc nhiên có một máy chủ trung tâm phân xử mọi khác biệt. Một giao dịch được ký hợp lệ vẫn cần được đưa vào trạng thái mà mạng chấp nhận.

## 4. Thử đoán trước

1. Nếu hai nút nhận hai khối khác nhau gần như cùng lúc, chúng có thể cùng đúng trong khoảnh khắc đó không?
2. Một nút bị mất kết nối có giống một nút cố ý gửi dữ liệu sai không?
3. Khi một giao dịch đã được xác nhận, điều gì khiến việc đảo ngược vẫn có thể xảy ra?

## 5. Kiến thức cốt lõi

### 5.1. Đồng thuận làm việc gì?

**Consensus** (đồng thuận) là cách các thành viên của một hệ thống phân tán đi đến quyết định chung về dữ liệu hoặc thứ tự sự kiện, dù họ không thể dựa vào một người điều phối luôn đáng tin. Trong blockchain, quy tắc đồng thuận xác định khối nào được chấp nhận, cách xử lý cạnh tranh giữa các nhánh và cách các nút cập nhật trạng thái.

Đồng thuận không có nghĩa mọi nút phải bỏ phiếu trực tiếp cho từng giao dịch, cũng không đảm bảo mọi nút nhìn thấy cùng một thông tin tại cùng thời điểm. Các cơ chế khác nhau dùng tài nguyên và giả định khác nhau. Proof of Work dựa vào công việc tính toán; Proof of Stake dựa vào quyền tham gia gắn với tài sản được stake và quy tắc giao thức. Chi tiết hai cơ chế nằm ở bài kế tiếp.

### 5.2. Bài toán Byzantine

**Byzantine fault** (lỗi Byzantine) là tình huống một thành viên có thể hành xử tùy ý hoặc đối nghịch: nói dối, gửi thông tin mâu thuẫn cho các bên khác, phát lại thông tin cũ hoặc phối hợp với thành viên khác. Tên gọi gợi hình ảnh các vị tướng phải thống nhất hành động khi một số người đưa tin có thể phản bội.

Lỗi Byzantine rộng hơn lỗi thông thường. Một máy tắt nguồn thường chỉ im lặng; một nút Byzantine có thể trông như đang hoạt động nhưng cố tình phát thông điệp sai. Vì vậy, thiết kế giao thức phải xét không chỉ hỏng hóc ngẫu nhiên mà còn cả hành vi có chủ đích.

### 5.3. An toàn và khả dụng

**Safety** (tính an toàn) nói rằng hệ thống không chấp nhận các kết quả mâu thuẫn theo định nghĩa của giao thức, chẳng hạn hai lịch sử cùng được xem là cuối cùng mà lại tiêu tiền theo hai cách không tương thích. **Liveness** (tính tiến triển) nói rằng hệ thống cuối cùng vẫn có thể tiếp tục xử lý và đưa ra quyết định. Khả dụng thường được dùng gần với ý hệ thống tiếp tục phục vụ, nhưng không đồng nhất hoàn toàn với liveness trong mọi mô hình.

Khi mạng bị chia cắt hoặc thông tin chậm, một giao thức có thể phải ưu tiên không xác nhận kết quả mâu thuẫn, dù việc đó khiến xử lý tạm ngừng. Giao thức khác có thể tiếp tục tạo tiến triển trong một nhánh, nhưng khi kết nối phục hồi cần giải quyết nhánh cạnh tranh. Không thể đòi mọi hệ thống phân tán luôn vừa xác nhận ngay, vừa không bao giờ bất đồng trong mọi sự cố.

### 5.4. Fork, xác nhận và finality

**Fork** (nhánh rẽ) xuất hiện khi lịch sử chuỗi tạm thời có nhiều nhánh cạnh tranh hoặc khi cộng đồng thay đổi quy tắc. Hai khối hợp lệ có thể được tạo gần nhau trước khi thông tin lan truyền hết; các nút ở hai nơi khác nhau có thể tạm coi mỗi nhánh là ứng viên. Quy tắc đồng thuận sau đó giúp mạng hội tụ, hoặc một thay đổi giao thức tạo ra fork có chủ ý.

**Finality** (tính hoàn tất) mô tả mức độ một giao dịch hoặc khối được xem là không thể đảo ngược theo quy tắc của hệ thống. Có cơ chế đạt finality xác định sau các điều kiện nhất định; có cơ chế chỉ làm cho việc đảo ngược ngày càng khó khi có thêm khối nối tiếp. Vì thế, “đã xác nhận” không phải lúc nào cũng đồng nghĩa “đã hoàn tất tuyệt đối”.

### 5.5. Bất biến có điều kiện

Blockchain thường được gọi là bất biến vì sửa dữ liệu cũ sẽ làm sai liên kết mật mã và cần vượt qua quy tắc đồng thuận của mạng. Nhưng đây là tính chống sửa đổi mạnh dưới các giả định cụ thể, không phải định luật vật lý. Rủi ro có thể đến từ việc kiểm soát đủ tài nguyên hoặc quyền tham gia, lỗi phần mềm, khóa quản trị, lỗi triển khai, hay sự đồng thuận xã hội để thay đổi quy tắc.

Sự đảo ngược giao dịch cũng không nhất thiết là chỉnh sửa trực tiếp một khối cũ. Một nhánh cạnh tranh có thể trở thành lịch sử được chấp nhận, khiến giao dịch trước đó không còn nằm trong chuỗi chính. Bởi vậy, nên nói rõ điều kiện và mức xác nhận thay vì hứa rằng dữ liệu không thể đổi trong bất kỳ hoàn cảnh nào.

| Khái niệm | Câu hỏi chính | Ví dụ biểu hiện |
|---|---|---|
| An toàn | Có chấp nhận kết quả mâu thuẫn không? | Hai lịch sử không tương thích cùng được xem là cuối cùng |
| Tiến triển | Hệ thống có thể tiếp tục quyết định không? | Khối hoặc quyết định mới tiếp tục được tạo |
| Fork | Có bao nhiêu nhánh cạnh tranh? | Hai khối cùng nối vào một khối cha |
| Finality | Khi nào kết quả được xem là hoàn tất? | Đạt điều kiện cuối cùng hoặc tích lũy thêm xác nhận |

## 6. Giải thích chi tiết

### 6.1. Mạng không đồng bộ hoàn hảo

Thông điệp trên mạng có thể đến trễ, mất hoặc đến theo thứ tự khác nhau. Một nút không dễ biết nút khác đang hỏng, bị cô lập hay cố tình im lặng. Do đó, giao thức cần quy định cách kiểm tra bằng chứng, giới hạn ảnh hưởng của thành viên xấu và chọn trạng thái khi có nhiều ứng viên.

Giả sử hai nhóm nút tạm mất liên lạc. Mỗi nhóm nhận giao dịch và quan sát một tập khối khác nhau. Nếu cả hai cùng khẳng định nhánh của mình là lịch sử cuối cùng mà không có cách hòa giải, tính an toàn bị đe dọa. Nếu cả hai đều dừng chờ, tiến triển giảm. Mọi tuyên bố về bảo đảm đồng thuận đều gắn với mô hình mạng, số lượng hoặc tỷ lệ thành viên có thể lỗi và quy tắc cụ thể.

### 6.2. Xác suất đảo ngược

Trong chuỗi có xác nhận tích lũy, một giao dịch càng nằm sâu trong lịch sử thì thường càng khó bị thay thế, vì đối thủ phải tạo ra nhánh cạnh tranh đủ sức được mạng chấp nhận. Mức khó phụ thuộc vào cơ chế, phân bố tài nguyên hoặc quyền tham gia, tình trạng mạng và hành vi của các nút. Không có một số xác nhận chung áp dụng cho mọi blockchain.

**Reorganization** (tái tổ chức chuỗi) là việc các nút chuyển sang nhánh khác theo quy tắc giao thức, làm một số khối cũ bị loại khỏi nhánh chính. Giao dịch trong các khối bị loại có thể quay lại trạng thái chưa xác nhận hoặc được đưa vào khối khác. Trong hệ xác suất, thêm xác nhận thường làm xác suất đảo ngược giảm, nhưng không biến nó thành số không theo nghĩa toán học tuyệt đối.

> [!TIP] Đọc mức xác nhận
> Khi đánh giá một giao dịch, hãy hỏi hệ thống dùng finality xác định hay xác nhận xác suất, số xác nhận được tính thế nào và điều kiện nào có thể gây tái tổ chức. Con số riêng lẻ không nói hết rủi ro.

### 6.3. Giới hạn bảo đảm

Giao thức đồng thuận không sửa được mọi vấn đề bên ngoài giao thức. Nó không chứng minh dữ liệu ngoài đời được nhập chính xác, không ngăn người dùng làm lộ khóa riêng, và không bảo đảm phần mềm không có lỗi. Nếu mạng tập trung quyền tạo khối hoặc quyền quản trị, một số giả định chống đối nghịch có thể yếu đi.

> [!WARNING] Bất biến có điều kiện
> “Không thể sửa” nên được hiểu là rất khó sửa mà không bị phát hiện hoặc không vượt qua quy tắc chấp nhận, trong mô hình đe dọa nhất định. Fork xã hội, lỗi triển khai hoặc thay đổi quy tắc có thể làm thay đổi lịch sử được cộng đồng sử dụng.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến nhận thanh toán trên một blockchain dùng xác nhận theo chuỗi.

1. Khách gửi giao dịch. Nút của cửa hàng kiểm tra chữ ký và quy tắc cơ bản, nhưng việc kiểm tra này chưa chứng minh giao dịch đã nằm trong lịch sử được mạng chấp nhận.
2. Một khối chứa giao dịch được lan truyền. Do hai người tạo khối gần đồng thời, một số nút thấy nhánh A trước, số khác thấy nhánh B. Đây là fork tạm thời, chưa đủ để kết luận có gian lận.
3. Các khối tiếp theo làm một nhánh được quy tắc mạng ưu tiên. Nếu giao dịch nằm trong nhánh còn lại, nó có thể mất xác nhận và phải chờ được đưa vào lại.
4. Cửa hàng chờ thêm xác nhận theo chính sách rủi ro của mình. Mỗi xác nhận thêm thường làm đảo ngược khó hơn trong mô hình xác suất, nhưng cửa hàng không nên diễn giải điều đó thành bảo đảm tuyệt đối.
5. Khi quyết định giao hàng, cửa hàng cân nhắc giá trị đơn, quy tắc finality của mạng và khả năng chịu rủi ro. Đồng thuận cung cấp nền tảng để đánh giá, không thay thế quyết định vận hành.

## 8. Thực hành

Giả sử một nhóm ứng dụng thấy hai nhánh chuỗi trong lúc mạng bị gián đoạn. Hãy viết ngắn cách nhóm phân biệt lỗi thông thường với hành vi Byzantine, và đề xuất ba điều cần kiểm tra trước khi coi giao dịch trên một nhánh là đủ tin cậy.

- [ ] Mô tả một dấu hiệu của lỗi thông thường.
- [ ] Mô tả một hành vi Byzantine có thể xảy ra.
- [ ] Nêu cách fork liên quan đến tính an toàn và tiến triển.
- [ ] Nêu ít nhất hai yếu tố ảnh hưởng đến độ tin cậy của finality.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Máy mất kết nối hoặc dừng gửi thông điệp có thể là lỗi thông thường; một nút gửi hai lịch sử mâu thuẫn có thể là Byzantine. Fork có thể tạm xuất hiện do độ trễ, nên cần biết giao thức chọn nhánh ra sao và liệu có finality xác định hay không. Cần kiểm tra trạng thái xác nhận, nguy cơ tái tổ chức, mức phân tán quyền tham gia và giả định an toàn của mạng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đồng thuận với mọi nút bỏ phiếu trực tiếp** — nhiều giao thức chọn trạng thái bằng quy tắc tạo khối, trọng số tài nguyên hoặc điều kiện xác nhận.
- **Nhầm lỗi Byzantine với máy bị tắt** — Byzantine còn bao gồm hành vi tùy ý, mâu thuẫn hoặc có chủ đích.
- **Nhầm xác nhận với finality tuyệt đối** — xác nhận có thể chỉ làm đảo ngược khó hơn; mức đảm bảo tùy giao thức.
- **Nhầm bất biến với không thể đổi trong mọi hoàn cảnh** — dữ liệu chống sửa đổi theo giả định, còn fork và thay đổi quy tắc vẫn có thể xảy ra.

## 10. Giải thích bằng lời của bạn

1. Đồng thuận giải quyết vấn đề gì khi nhiều nút giữ bản sao sổ cái?
2. Lỗi Byzantine khác lỗi máy ngừng hoạt động như thế nào?
3. Vì sao có thể phải đánh đổi giữa an toàn và khả năng tiếp tục xử lý?
4. Hãy giải thích câu “giao dịch càng sâu thì càng khó đảo ngược” mà không gọi nó là bảo đảm tuyệt đối.

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của đồng thuận trong blockchain là gì?

A. Quyết định cách mạng thống nhất trạng thái và thứ tự dữ liệu theo quy tắc chung  
B. Đảm bảo mọi nút nhận mọi giao dịch cùng một thời điểm  
C. Thay thế chữ ký số bằng sự tin tưởng giữa các thành viên  
D. Ngăn mọi sự cố phần mềm và mạng có thể xảy ra  

**Đáp án:** A. **Giải thích:** Đồng thuận cung cấp quy tắc thống nhất trạng thái; nó không đảm bảo truyền tin đồng thời hay loại bỏ mọi lỗi.

### Câu 2

Điều nào mô tả đúng lỗi Byzantine?

A. Một nút chỉ bị ngắt điện và không gửi thông điệp  
B. Một nút có thể gửi thông tin sai hoặc mâu thuẫn có chủ đích  
C. Một giao dịch hợp lệ bị đưa vào khối chậm hơn dự kiến  
D. Hai người dùng chọn hai ví khác nhau  

**Đáp án:** B. **Giải thích:** Hành vi Byzantine có thể tùy ý hoặc đối nghịch; lỗi chỉ im lặng là một trường hợp hẹp hơn.

### Câu 3

Vì sao xác nhận tích lũy trong một chuỗi xác suất thường làm giao dịch khó bị đảo ngược hơn?

A. Vì nút nhận giao dịch không còn cần kiểm tra chữ ký  
B. Vì mọi nút đều xóa các nhánh thay thế ngay lập tức  
C. Vì nhánh cạnh tranh phải vượt qua lịch sử đã được nối dài theo quy tắc mạng  
D. Vì xác nhận khiến khóa riêng của người gửi bị hủy  

**Đáp án:** C. **Giải thích:** Nhánh cạnh tranh phải đáp ứng quy tắc đồng thuận và vượt lịch sử hiện tại; điều này thường khó hơn khi giao dịch nằm sâu hơn.

### Câu 4

Những điều nào có thể là dấu hiệu hoặc hệ quả liên quan đến rủi ro Byzantine và giới hạn của bất biến? (chọn nhiều)

A. Một nút gửi hai thông điệp mâu thuẫn cho các nhóm khác nhau  
B. Mạng có độ trễ khiến các nút tạm thấy các nhánh khác nhau  
C. Một nhánh được chọn làm nhánh chính khiến giao dịch trên nhánh kia mất xác nhận  
D. Mọi giao dịch đã ký đều tự động trở thành final  

**Đáp án:** A, B, C. **Giải thích:** A là hành vi Byzantine; B có thể tạo fork tạm; C có thể xảy ra khi tái tổ chức. Chữ ký hợp lệ không tự tạo finality.

### Câu 5

Đúng hay sai: Một hệ thống đang chờ đủ điều kiện để tránh chấp nhận hai lịch sử mâu thuẫn, dù việc xử lý bị chậm. Nhận định sau đúng hay sai: hệ thống đang ưu tiên tính an toàn trong tình huống đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trì hoãn quyết định có thể bảo vệ tính an toàn khi thông tin chưa đủ để thống nhất.

### Câu 6

Finality xác định khác xác nhận xác suất ở điểm nào?

A. Finality xác định dựa trên điều kiện mà khi đạt được, giao thức xem kết quả là cuối cùng; xác nhận xác suất làm khả năng đảo ngược giảm dần  
B. Finality xác định nghĩa là giao dịch không cần được kiểm tra; xác nhận xác suất luôn có nghĩa giao dịch sai  
C. Hai khái niệm luôn đồng nghĩa trong mọi blockchain  
D. Xác nhận xác suất chỉ tồn tại khi không có nút nào tạo khối  

**Đáp án:** A. **Giải thích:** Hai mô hình đưa ra mức bảo đảm khác nhau; quy tắc cụ thể tùy giao thức.

### Câu 7

Vì sao gọi dữ liệu blockchain là bất biến cần kèm điều kiện?

**Đáp án:** Dữ liệu cũ khó sửa vì liên kết mật mã và quy tắc đồng thuận khiến việc thay đổi bị phát hiện hoặc khó được chấp nhận. Tuy nhiên, lỗi phần mềm, quyền lực tập trung, fork hoặc thay đổi quy tắc có thể làm lịch sử được sử dụng thay đổi.

## 12. Tóm tắt kiến thức

- Đồng thuận giúp các nút thống nhất trạng thái và thứ tự dữ liệu mà không cần một trung tâm luôn đáng tin.
- Lỗi Byzantine bao gồm hành vi tùy ý hoặc đối nghịch, rộng hơn việc nút chỉ ngừng hoạt động.
- An toàn ngăn kết quả mâu thuẫn; tiến triển mô tả khả năng hệ thống tiếp tục quyết định.
- Fork có thể tạm thời; finality và khả năng đảo ngược phụ thuộc cơ chế đồng thuận.
- Bất biến là tính chống sửa đổi dưới các giả định cụ thể, không phải lời hứa tuyệt đối.

## 13. Tài liệu tham khảo

- Nền tảng Blockchain và Web3
- Byzantine Generals Problem
- Byzantine Fault Tolerance
- Consensus in Distributed Systems
- Finality và Chain Reorganization

## 14. Bài học tiếp theo

Học tiếp [Proof of Work và Proof of Stake](./02-proof-of-work-va-proof-of-stake.md) để xem các mạng blockchain hiện thực hóa đồng thuận bằng những cơ chế nào.
