---
id: "blockchain--21"
title: "Khả năng mở rộng và kiến trúc nhiều lớp"
description: "Giải thích các nút thắt của blockchain và so sánh những cách mở rộng qua lớp 1, lớp 2, rollup, sidechain và cầu nối."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "kha-nang-mo-rong", "rollup"]
objectives:
  - "Giải thích thông lượng, độ trễ và chi phí giao dịch."
  - "So sánh blockchain lớp 1, lớp 2, rollup và sidechain ở mức khái niệm."
  - "Mô tả vai trò của tính sẵn có dữ liệu và cầu nối."
  - "Vận dụng giả định tin cậy và đánh đổi bảo mật để đánh giá một kiến trúc nhiều lớp."
prerequisites:
  - "Ứng dụng sổ cái bất biến trong nhà đất, nguồn gốc và chuỗi cung ứng"
assessment: true
---

# Khả năng mở rộng và kiến trúc nhiều lớp

> [!SUMMARY] Tóm tắt nhanh
> Blockchain phải cân bằng số giao dịch xử lý được, thời gian xác nhận và chi phí. Kiến trúc nhiều lớp phân chia công việc, nhưng mỗi cách mở rộng có giả định tin cậy và đánh đổi bảo mật riêng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một sổ cái dùng chung cần nhiều nút kiểm tra giao dịch và thống nhất trạng thái, nên năng lực xử lý bị giới hạn bởi cách mạng đạt đồng thuận và truyền dữ liệu. Khi nhu cầu tăng, người dùng có thể phải chờ lâu hoặc trả phí cao. Mở rộng blockchain là tìm cách phục vụ nhiều hoạt động hơn mà vẫn duy trì những thuộc tính cần thiết như khả năng kiểm chứng và an toàn. Bài này nối kiến thức về đồng thuận, giao dịch và hợp đồng thông minh với cách các hệ thống chia việc giữa nhiều lớp.

## 2. Mục tiêu học tập

- [ ] Giải thích thông lượng, độ trễ và chi phí giao dịch.
- [ ] So sánh blockchain lớp 1, lớp 2, rollup và sidechain ở mức khái niệm.
- [ ] Mô tả vai trò của tính sẵn có dữ liệu và cầu nối.
- [ ] Vận dụng giả định tin cậy và đánh đổi bảo mật để đánh giá một kiến trúc nhiều lớp.

## 3. Kiến thức cần chuẩn bị

Đọc [Ứng dụng sổ cái bất biến trong nhà đất, nguồn gốc và chuỗi cung ứng](./01-ung-dung-so-cai-bat-bien-trong-nha-dat-nguon-goc-va.md) để nhớ rằng sổ cái có thể ghi lại sự kiện và quyền sở hữu, nhưng chất lượng dữ liệu đầu vào vẫn quan trọng. Hai khái niệm cần nhớ: giao dịch cần được mạng xác nhận; đồng thuận là cách các nút thống nhất trạng thái hợp lệ.

## 4. Thử đoán trước

1. Nếu một mạng xử lý được nhiều giao dịch hơn nhưng người dùng phải tin vào một đơn vị tập trung, mạng đó đã mở rộng mà không có đánh đổi chưa?
2. Vì sao giao dịch rẻ hơn trên một lớp phụ vẫn cần cách kiểm tra dữ liệu và rút tài sản đáng tin cậy?
3. Trong một ứng dụng cần xác nhận nhanh, điều gì quan trọng hơn: thông lượng cao hay thời gian chờ thấp?

## 5. Kiến thức cốt lõi

### 5.1. Ba thước đo thường gặp

**Scalability** (khả năng mở rộng) mô tả khả năng đáp ứng nhiều người dùng hoặc hoạt động hơn khi nhu cầu tăng. Không nên gói mọi thứ vào một con số.

**Throughput** (thông lượng) là lượng công việc được xử lý trong một khoảng thời gian, thường được nói đến như số giao dịch mỗi giây. Thông lượng cao không tự động đồng nghĩa với trải nghiệm tốt nếu giao dịch vẫn phải chờ lâu.

**Latency** (độ trễ) là thời gian từ lúc gửi yêu cầu đến lúc nhận được kết quả hoặc mức xác nhận mong muốn. Một giao dịch hiện lên nhanh chưa chắc đã đạt mức cuối cùng khó đảo ngược.

**Transaction fee** (phí giao dịch) là chi phí người dùng trả để giao dịch được xử lý. Phí có thể biến động theo nhu cầu, không gian khối và thiết kế mạng. Một mạng đông có thể khiến người dùng phải cạnh tranh để được xử lý sớm.

### 5.2. Lớp 1 và lớp 2

**Layer 1** (lớp 1, L1) là blockchain nền tảng tự duy trì quy tắc đồng thuận và trạng thái của mình. L1 có thể mở rộng bằng thay đổi giao thức hoặc tăng hiệu quả xử lý, nhưng tăng năng lực thường phải cân nhắc yêu cầu phần cứng, mức độ phi tập trung, độ an toàn và khả năng nhiều nút cùng kiểm chứng.

**Layer 2** (lớp 2, L2) là hệ thống được xây dựng bên trên hoặc gắn với L1 để thực hiện một phần hoạt động ngoài L1, rồi dùng L1 theo một cách nhất định để xác nhận, bảo vệ hoặc giải quyết kết quả. Cách này có thể giảm khối lượng mỗi giao dịch phải xử lý trực tiếp trên L1. Tuy nhiên, người học cần hỏi L2 dựa vào L1 ở khâu nào, ai có thể gửi dữ liệu, và người dùng có thể tự bảo vệ quyền lợi ra sao nếu dịch vụ gặp sự cố.

### 5.3. Rollup và sidechain

**Rollup** (mạng cuộn giao dịch) gom nhiều giao dịch để xử lý theo lô. Hệ thống công bố kết quả và dữ liệu liên quan lên L1, đồng thời dựa vào cơ chế kiểm tra tính hợp lệ hoặc tranh chấp để bảo đảm kết quả. Cách triển khai cụ thể khác nhau; không phải mọi rollup đều đưa cùng loại dữ liệu lên L1 hoặc có cùng quy trình rút tài sản.

**Sidechain** (chuỗi bên) là blockchain riêng có cơ chế đồng thuận và tập validator riêng, thường kết nối với L1 qua cầu nối. Sidechain có thể chọn thông số và cách vận hành riêng, nhưng không tự động thừa hưởng bảo mật của L1. Cần đánh giá ai vận hành, điều gì xảy ra khi validator hành xử sai, và tài sản được chuyển qua lại dựa trên cơ chế nào.

| Kiến trúc | Nơi xử lý chính | Mối liên hệ bảo mật với L1 | Câu hỏi cần kiểm tra |
|---|---|---|---|
| L1 | Trên chính blockchain nền tảng | Tự dựa vào đồng thuận của L1 | Nút mạng có thể kiểm chứng và tham gia thế nào? |
| L2 kiểu rollup | Ngoài L1, sau đó đăng kết quả hoặc dữ liệu liên quan lên L1 | Có thể dựa vào L1 cho dữ liệu, xác minh hoặc giải quyết tranh chấp | Dữ liệu nào được công bố và người dùng rút tiền bằng cách nào? |
| Sidechain | Trên blockchain riêng | Có đồng thuận và validator riêng | Ai kiểm soát validator và cầu nối? |

### 5.4. Tính sẵn có dữ liệu và cầu nối

**Data availability** (tính sẵn có dữ liệu) nghĩa là dữ liệu cần thiết để kiểm tra hoặc tái dựng trạng thái có thể được truy cập. Nếu chỉ thấy một kết quả tóm tắt nhưng không ai có thể lấy dữ liệu cần thiết, người dùng có thể khó tự xác minh hay khôi phục quyền kiểm soát. Vì thế, khi so sánh các hệ thống, cần xem dữ liệu được đăng ở đâu, ai có thể lấy và cách xử lý khi dữ liệu không được cung cấp.

**Bridge** (cầu nối) giúp chuyển thông tin hoặc tài sản giữa các mạng. Thường một mạng khóa hoặc giữ tài sản, rồi mạng kia ghi nhận biểu diễn tương ứng; việc này cần cơ chế xác nhận rằng sự kiện ở mạng đầu đã xảy ra. Cầu nối là ranh giới tin cậy quan trọng: lỗi hợp đồng, validator, khóa quản trị hoặc quy trình xác minh có thể khiến tài sản bị khóa, tạo sai số dư hoặc mất khả năng rút.

### 5.5. Đánh đổi bảo mật

Một hệ thống nhanh và rẻ hơn vẫn cần trả lời: ai xác nhận giao dịch, ai lưu dữ liệu, ai có thể kiểm duyệt, và người dùng có lối thoát độc lập không? **Trust assumption** (giả định tin cậy) là điều người dùng phải tin sẽ hoạt động đúng, chẳng hạn một nhóm validator không thông đồng hoặc một dịch vụ sẽ công bố dữ liệu đúng hạn. Nhiều giả định tập trung hơn có thể giúp vận hành nhanh, nhưng tạo thêm điểm yếu và quyền lực tập trung.

## 6. Giải thích chi tiết

Không có một thước đo duy nhất đại diện cho khả năng mở rộng. Hãy phân biệt ba câu hỏi: hệ thống xử lý được bao nhiêu hoạt động, một hoạt động mất bao lâu mới đạt trạng thái mong muốn, và người dùng phải trả bao nhiêu. Với thanh toán nhỏ thường xuyên, phí và độ trễ có thể là ưu tiên. Với việc chuyển tài sản giá trị cao, khả năng kiểm chứng và lối rút an toàn có thể quan trọng hơn việc hiển thị kết quả tức thì.

Kiến trúc nhiều lớp chia trách nhiệm. L1 có thể là nơi neo dữ liệu hoặc giải quyết tranh chấp; L2 xử lý phần lớn tương tác; cầu nối di chuyển tài sản giữa các môi trường. Nhưng chỉ ghi nhãn “L2” không chứng minh rằng mọi rủi ro được L1 gánh chịu. Cần xem chính xác dữ liệu nào lên L1, cơ chế nào xác nhận trạng thái và người dùng có thể hành động khi nhà vận hành ngoại tuyến hay không.

Rollup và sidechain khác nhau chủ yếu ở cách gắn với lớp nền và cách bảo đảm tính đúng đắn. Một rollup có thể tận dụng L1 để kiểm tra dữ liệu hoặc kết quả theo thiết kế của nó. Một sidechain có đồng thuận riêng, vì vậy bảo mật của nó phụ thuộc đáng kể vào validator và cầu nối. Tên gọi không đủ để kết luận; phải xem cấu hình thực tế.

> [!TIP] Cách đánh giá
> Vẽ đường đi của một giao dịch: nơi gửi, nơi thực thi, nơi dữ liệu được công bố, nơi kết quả được xác minh và đường rút tài sản. Mỗi bước giúp thấy một giả định tin cậy khác nhau.

> [!WARNING] Điểm yếu cầu nối
> Cầu nối có thể gom nhiều tài sản vào một cơ chế kiểm soát. Khi đánh giá, hãy tìm hiểu ai ký xác nhận, có cơ chế kiểm tra độc lập không và điều gì xảy ra nếu bên xác nhận ngừng hoạt động.

> [!NOTE] Kết quả nhanh
> Giao diện báo “hoàn tất” có thể chỉ là xác nhận ở lớp thực thi. Mức chắc chắn cuối cùng phụ thuộc thiết kế mạng và trạng thái giải quyết trên lớp nền.

Một hệ thống có thể tăng thông lượng bằng cách yêu cầu nút xử lý cấu hình lớn hơn hoặc dựa vào ít bên xác nhận hơn. Khi đó, ít cá nhân có thể đủ tài nguyên để chạy nút hoặc dễ kiểm tra toàn bộ lịch sử. Đây là đánh đổi giữa năng lực xử lý và mức độ rộng mở, không phải quy luật rằng mọi cải tiến hiệu năng đều làm giảm bảo mật. Cần nhìn vào cách cụ thể mà cải tiến đó được thực hiện.

## 7. Ví dụ minh họa

Giả sử một chợ hàng thủ công có nhiều người mua và người bán. Ứng dụng ghi nhận đơn hàng trên L1, nhưng lúc đông người phí tăng và thao tác xác nhận chậm. Nhóm phát triển cân nhắc một rollup và một sidechain.

1. Họ xác định nhu cầu: người mua cần biết đơn đã được ghi nhận sớm, còn việc hoàn tất chuyển tài sản phải có cách kiểm tra rõ ràng. Vì vậy họ theo dõi riêng thông lượng, độ trễ và phí.
2. Với rollup, họ hỏi giao dịch được gom ở đâu, dữ liệu nào được đăng lên L1, ai có thể kiểm tra trạng thái và thời gian rút tiền phụ thuộc cơ chế nào. Nếu dữ liệu cần thiết không có sẵn, người mua có thể khó tự chứng minh trạng thái.
3. Với sidechain, họ kiểm tra validator riêng và cơ chế cầu nối. Phí thấp hơn có thể đi kèm giả định phải tin nhóm xác nhận hoặc đơn vị vận hành cầu nối.
4. Họ lập bảng rủi ro và thử các tình huống như nhà vận hành ngừng hoạt động, dữ liệu không được công bố hoặc cầu nối xác nhận sai. Sau đó mới chọn phương án phù hợp với mức độ tin cậy và khả năng chịu rủi ro của chợ.

Kết luận không phải kiến trúc nào luôn tốt hơn. Nếu ưu tiên kế thừa nhiều bảo đảm từ L1, rollup với dữ liệu và cơ chế xác minh phù hợp có thể là lựa chọn đáng xem xét. Nếu chọn sidechain, nhóm phải chấp nhận và quản lý các giả định về đồng thuận riêng cùng cầu nối.

## 8. Thực hành

Một nhóm làm ứng dụng vé sự kiện cần nhiều giao dịch nhỏ, phản hồi nhanh và có thể cho phép người dùng chuyển tài sản giữa L1 với một mạng phụ. Hãy lập bảng đánh giá rollup và sidechain. Ghi rõ nơi xử lý, dữ liệu được công bố ở đâu, ai xác nhận, vai trò cầu nối, cùng một rủi ro chính và một câu hỏi cần hỏi nhà vận hành.

- [ ] Tách thông lượng, độ trễ và phí thành ba nhu cầu riêng.
- [ ] Ghi một giả định tin cậy cho mỗi kiến trúc.
- [ ] Nêu cách người dùng kiểm tra dữ liệu và rút tài sản.
- [ ] Chọn phương án có lý do gắn với nhu cầu, không chỉ dựa vào phí.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một câu trả lời hợp lý có thể chọn rollup nếu thiết kế công bố dữ liệu cần thiết lên L1 và cho phép người dùng kiểm tra, rút tài sản theo quy trình rõ ràng. Cần xác minh thời gian rút và cơ chế giải quyết tranh chấp của cấu hình cụ thể. Sidechain có thể đáp ứng tương tác nhanh, nhưng cần đánh giá validator riêng và cầu nối: ai xác nhận chuyển tài sản, điều gì xảy ra khi họ ngoại tuyến hoặc thông đồng. Cả hai lựa chọn đều cần đo thông lượng, độ trễ và phí trong điều kiện phù hợp với ứng dụng; không thể kết luận chỉ từ nhãn kiến trúc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thông lượng với độ trễ** — thông lượng đo lượng xử lý trong một khoảng thời gian; độ trễ đo thời gian chờ cho một hoạt động.
- **Nhầm lớp 2 với sidechain** — L2 thường dựa vào L1 theo một cơ chế cụ thể; sidechain có đồng thuận riêng và không mặc nhiên thừa hưởng bảo mật L1.
- **Nhầm đăng kết quả với có dữ liệu sẵn** — kết quả tóm tắt không đủ nếu người dùng không thể lấy dữ liệu cần để kiểm tra trạng thái.
- **Nhầm chuyển tài sản qua cầu nối với chuyển trực tiếp** — cầu nối thêm cơ chế xác nhận và giả định tin cậy, nên mở ra rủi ro riêng.

## 10. Giải thích bằng lời của bạn

1. Thông lượng, độ trễ và phí khác nhau thế nào?
2. L1 giao việc gì cho L2 trong một kiến trúc bạn chọn?
3. Vì sao tính sẵn có dữ liệu ảnh hưởng đến khả năng tự bảo vệ của người dùng?
4. Cầu nối tạo thêm những giả định tin cậy nào?

## 11. Câu hỏi ôn tập

### Câu 1

Thông lượng của một blockchain mô tả điều gì?

A. Số hoạt động mạng xử lý được trong một khoảng thời gian  
B. Thời gian một giao dịch chờ xác nhận  
C. Phí trung bình để gửi một giao dịch  
D. Số validator người dùng cần tin cậy  

**Đáp án:** A. **Giải thích:** Thông lượng đo lượng công việc được xử lý theo thời gian; B là độ trễ, C là phí, còn D liên quan đến mô hình vận hành và tin cậy.

### Câu 2

Điểm nào mô tả sidechain chính xác nhất?

A. Sidechain luôn thừa hưởng đầy đủ đồng thuận của L1  
B. Sidechain có đồng thuận riêng và thường cần cơ chế kết nối với L1  
C. Sidechain chỉ là giao diện nhanh hơn của một ví  
D. Sidechain không thể chuyển tài sản sang mạng khác  

**Đáp án:** B. **Giải thích:** Sidechain vận hành bằng đồng thuận riêng; cầu nối thường được dùng để kết nối mạng. Các khẳng định còn lại tuyệt đối hóa hoặc mô tả sai.

### Câu 3

Tính sẵn có dữ liệu giúp ích trực tiếp điều gì?

A. Bảo đảm mọi giao dịch đều miễn phí  
B. Loại bỏ nhu cầu đồng thuận của mạng  
C. Cho phép lấy dữ liệu cần thiết để kiểm tra hoặc tái dựng trạng thái  
D. Làm cầu nối không còn điểm yếu  

**Đáp án:** C. **Giải thích:** Người dùng hoặc bên kiểm tra cần truy cập dữ liệu liên quan để xác minh trạng thái; điều đó không xóa bỏ phí, đồng thuận hay rủi ro cầu nối.

### Câu 4

Giả sử một ứng dụng muốn dùng mạng phụ để giảm phí và chuyển tài sản qua cầu nối. Những điều nào cần đánh giá (chọn nhiều)?

A. Ai xác nhận giao dịch chuyển qua cầu nối  
B. Màu sắc biểu tượng của ứng dụng  
C. Dữ liệu cần thiết có thể được lấy và kiểm tra không  
D. Người dùng có lối rút tài sản khi nhà vận hành ngừng hoạt động không  

**Đáp án:** A, C, D. **Giải thích:** Xác nhận cầu nối, khả năng truy cập dữ liệu và lối rút ảnh hưởng trực tiếp đến rủi ro. Màu biểu tượng không cho biết mức bảo mật.

### Câu 5

Đúng hay sai: Một giao dịch hiển thị hoàn tất ngay trên giao diện luôn đồng nghĩa với việc giao dịch đã đạt mức cuối cùng khó đảo ngược trên lớp nền.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giao diện có thể báo xác nhận ở lớp thực thi trước khi kết quả đạt mức cuối cùng theo thiết kế của lớp nền.

### Câu 6

Khác biệt quan trọng giữa rollup và sidechain là gì?

A. Rollup chỉ lưu hồ sơ người dùng; sidechain chỉ lưu hợp đồng  
B. Rollup không xử lý giao dịch; sidechain không cần mạng lưới  
C. Rollup và sidechain luôn có cùng cơ chế đồng thuận  
D. Rollup có thể dựa vào L1 để đăng dữ liệu hoặc xác minh; sidechain có đồng thuận riêng  

**Đáp án:** D. **Giải thích:** Đây là khác biệt khái niệm quan trọng. Chi tiết mỗi rollup và sidechain vẫn phụ thuộc thiết kế cụ thể.

### Câu 7

Vì sao không thể chọn kiến trúc mở rộng chỉ bằng cách so sánh phí giao dịch?

**Đáp án:** Phí không cho biết đầy đủ độ trễ, khả năng kiểm tra dữ liệu, giả định tin cậy hay lối rút tài sản. Cần đánh giá các yếu tố đó cùng nhu cầu và rủi ro của ứng dụng.

## 12. Tóm tắt kiến thức

- Thông lượng, độ trễ và phí đo những mặt khác nhau của trải nghiệm và năng lực mạng.
- L1 duy trì đồng thuận nền tảng; L2 phân chia công việc và dựa vào L1 theo một cách cụ thể.
- Rollup có thể dùng L1 cho dữ liệu hoặc xác minh; sidechain có validator và đồng thuận riêng.
- Tính sẵn có dữ liệu giúp người dùng kiểm tra hoặc tái dựng trạng thái.
- Cầu nối và kiến trúc nhiều lớp thêm giả định tin cậy; phải đánh giá đường đi dữ liệu, xác nhận và rút tài sản.

## 13. Tài liệu tham khảo

- Nền tảng Blockchain và Web3
- Blockchain scalability
- Rollups
- Data availability
- Cross-chain bridges

## 14. Bài học tiếp theo

Đọc [Chọn nơi blockchain tạo giá trị](./03-chon-noi-blockchain-tao-gia-tri.md) để cân nhắc liệu các đánh đổi kỹ thuật có phù hợp với vấn đề thực tế của một ứng dụng hay không.
