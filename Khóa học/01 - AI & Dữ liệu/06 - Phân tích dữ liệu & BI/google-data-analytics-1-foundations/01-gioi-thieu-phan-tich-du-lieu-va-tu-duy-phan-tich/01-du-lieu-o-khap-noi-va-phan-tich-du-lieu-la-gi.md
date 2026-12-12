---
id: "gda-foundations--01"
title: "Dữ liệu ở khắp nơi và phân tích dữ liệu là gì"
description: "Giải thích dữ liệu là gì, cách doanh nghiệp dùng dữ liệu và vai trò của nhà phân tích trong việc hỗ trợ quyết định."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu", "tu-duy-phan-tich"]
objectives:
  - "Giải thích dữ liệu và phân tích dữ liệu bằng lời của mình."
  - "Nêu cách doanh nghiệp thương mại điện tử và các ngành khác sử dụng dữ liệu."
  - "Liệt kê sáu bước phân tích dữ liệu và mô tả vai trò nhà phân tích."
  - "Nhận diện các chủ đề và công cụ sẽ gặp trong phân tích dữ liệu."
prerequisites:
  - "Không cần kiến thức nền"
assessment: true
---

# Dữ liệu ở khắp nơi và phân tích dữ liệu là gì

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu xuất hiện trong hoạt động thường ngày và trong mọi ngành nghề. Bài này giúp bạn hiểu dữ liệu là gì, phân tích dữ liệu hỗ trợ quyết định ra sao, và nhà phân tích làm gì để biến dữ liệu thành hành động có cơ sở.

## 1. Tổng quan

Mỗi lần đọc đánh giá sản phẩm, nghe nhạc trực tuyến hay đếm bước chân bằng thiết bị theo dõi sức khỏe, bạn đều tạo ra hoặc sử dụng dữ liệu. Doanh nghiệp cũng dựa vào dữ liệu để hiểu hoạt động, khách hàng và cơ hội cải thiện. Bài mở đầu này đặt nền móng cho khóa Google Data Analytics: từ những khái niệm cơ bản đến vai trò của người làm phân tích. Các bài sau sẽ đi sâu vào quy trình, tư duy phân tích, công cụ và trách nhiệm nghề nghiệp.

## 2. Mục tiêu học tập

- [ ] Giải thích dữ liệu và phân tích dữ liệu bằng lời của mình.
- [ ] Nêu cách doanh nghiệp thương mại điện tử và các ngành khác sử dụng dữ liệu.
- [ ] Liệt kê sáu bước phân tích dữ liệu và mô tả vai trò nhà phân tích.
- [ ] Nhận diện các chủ đề và công cụ sẽ gặp trong phân tích dữ liệu.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu tiên của khóa, nên bạn không cần kiến thức nền. Chỉ cần nhớ rằng một sự kiện hoặc quan sát có thể được ghi lại dưới nhiều dạng: con số, từ ngữ, hình ảnh hoặc video. Khi được thu thập và đặt vào đúng bối cảnh, những dữ kiện ấy có thể giúp trả lời câu hỏi thực tế.

## 4. Thử đoán trước

1. Một cửa hàng trực tuyến bán nhiều loại sản phẩm khác nhau. Theo bạn, điều gì có thể là điểm chung giữa cửa hàng đó và một công ty giải trí?
2. Bạn có thể kể tên ba dạng dữ liệu ngoài con số không?
3. Nếu lượt mua hàng giảm, nhà phân tích nên bắt đầu bằng việc đoán nguyên nhân hay đặt câu hỏi để xác định cần tìm hiểu điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu có nhiều hình thức

**Data** (dữ liệu) là tập hợp các sự kiện hoặc thông tin được ghi nhận. Dữ liệu có thể là số, chữ, hình ảnh hay video. Một tệp văn bản có thể chứa dữ liệu bằng từ ngữ; bức ảnh sản phẩm là dữ liệu hình ảnh; một video cũng chứa thông tin có thể được xem xét. Một phỏng đoán ngẫu nhiên chưa được ghi nhận hay kiểm chứng không tự động trở thành dữ liệu đáng tin cậy.

Dữ liệu không chỉ nằm trong máy tính của doanh nghiệp công nghệ. Con người tạo ra và dùng dữ liệu mỗi ngày, thường mà không để ý. Khi xem đánh giá trước khi mua hàng, bạn đang dùng thông tin do người khác ghi lại. Khi thiết bị theo dõi thể dục đếm bước chân, hoạt động của bạn được chuyển thành dữ liệu.

### 5.2. Nhiều ngành cùng sử dụng dữ liệu

Các ngành giải trí, chăm sóc sức khỏe, sản xuất, tiếp thị, tài chính và công nghệ đều sử dụng dữ liệu. Một công ty thương mại điện tử và một tổ chức trong ngành khác nhau có thể bán dịch vụ rất khác, nhưng điểm chung quan trọng là họ đều dùng dữ liệu để hiểu tình hình và hỗ trợ công việc.

Doanh nghiệp thương mại điện tử có thể dùng dữ liệu để cải thiện quy trình, phát hiện xu hướng mới, quyết định có nên ra mắt sản phẩm, phục vụ khách hàng tốt hơn và đưa ra quyết định sáng suốt. Dữ liệu không tự quyết định thay con người; nó cung cấp bằng chứng để lựa chọn có căn cứ hơn.

### 5.3. Phân tích dữ liệu biến thông tin thành cơ sở hành động

**Data analysis** (phân tích dữ liệu) là quá trình thu thập, chuyển đổi và sắp xếp dữ liệu để đưa ra quyết định và dự đoán. Các hoạt động này liên kết với nhau: cần có dữ liệu phù hợp, xử lý dữ liệu để có thể sử dụng, rồi tổ chức và xem xét thông tin nhằm trả lời câu hỏi.

**Data analyst** (nhà phân tích dữ liệu) là người thu thập, chuyển đổi và sắp xếp dữ liệu để hỗ trợ việc ra quyết định. Nhà phân tích không chỉ tạo biểu đồ hay chạy công cụ. Họ cần hiểu câu hỏi, làm việc với dữ liệu và truyền đạt điều phát hiện được để người có trách nhiệm cân nhắc hành động.

### 5.4. Sáu bước của quy trình phân tích

| Bước | Ý nghĩa khái quát |
|---|---|
| Hỏi (Ask) | Xác định câu hỏi cần trả lời |
| Chuẩn bị (Prepare) | Tập hợp dữ liệu phù hợp |
| Xử lý (Process) | Làm sạch và sắp xếp dữ liệu |
| Phân tích (Analyze) | Tìm mẫu hình và thông tin hữu ích |
| Chia sẻ (Share) | Trình bày phát hiện để người khác hiểu |
| Hành động (Act) | Dùng kết quả để cân nhắc hoặc thực hiện bước tiếp theo |

Đây là một lộ trình giúp tổ chức công việc. Thực tế có thể cần quay lại bước trước nếu câu hỏi thay đổi hoặc dữ liệu chưa đủ. Các bài sau sẽ giải thích sâu hơn từng quy trình và cách áp dụng.

### 5.5. Những chủ đề và công cụ sẽ gặp

Công việc phân tích bắt đầu từ việc đặt câu hỏi đúng, chuẩn bị dữ liệu, làm sạch và xử lý dữ liệu, rồi sắp xếp dữ liệu để tìm thông tin hữu ích. Người phân tích cũng cần tạo và chia sẻ hình ảnh trực quan hiệu quả để người xem hiểu kết quả. Khóa học còn giới thiệu lập trình R để phân tích dữ liệu. R là một trong những công cụ được sử dụng; công cụ phù hợp tùy thuộc vào câu hỏi, dữ liệu và mục tiêu công việc.

## 6. Giải thích chi tiết

Dữ liệu phát triển và thay đổi theo thời gian. Một doanh nghiệp có thể ghi nhận thêm giao dịch, phản hồi hoặc hoạt động vận hành mỗi ngày. Vì vậy, phân tích cùng một vấn đề ở những thời điểm khác nhau có thể đem lại insight mới. Kết quả cũ vẫn có giá trị trong bối cảnh của nó, nhưng không nhất thiết mô tả chính xác hiện tại. Người phân tích cần xem xét thời gian, phạm vi và cách dữ liệu được tạo ra.

Một con số lớn về hoạt động trực tuyến có thể giúp hình dung quy mô dữ liệu, nhưng không nên nhầm nó với dữ liệu mới nhất. Theo tài liệu khóa học của Google, có hơn 40.000 lượt tìm kiếm Google mỗi giây, hơn 3,5 tỷ lượt mỗi ngày và hơn 1,2 nghìn tỷ lượt mỗi năm. Đây là các số liệu được nêu trong tài liệu khóa học; chúng có thể đã cũ và không nên dùng như thống kê hiện hành nếu chưa kiểm tra lại.

> [!NOTE] Ghi chú  
> Dữ liệu chỉ hữu ích khi được hiểu trong bối cảnh. Số lượt tìm kiếm cho biết quy mô hoạt động, nhưng tự nó không giải thích người dùng tìm gì, vì sao họ tìm hay kết quả đó có ý nghĩa gì với một doanh nghiệp.

Quyết định dựa trên dữ liệu không có nghĩa là giao toàn bộ quyết định cho con số. Dữ liệu có thể thiếu, được thu thập chưa đồng đều hoặc không đại diện cho mọi người chịu ảnh hưởng. Nhà phân tích cần nêu rõ giới hạn và tránh kết luận vượt quá bằng chứng. Việc dự đoán cũng là ước lượng dựa trên thông tin hiện có, không phải lời đảm bảo về tương lai.

> [!WARNING] Cảnh báo  
> Đừng coi mối liên hệ giữa hai điều là bằng chứng chắc chắn rằng điều này gây ra điều kia. Cần kiểm tra thêm cách dữ liệu được thu thập và những yếu tố khác có thể ảnh hưởng.

Phân tích hữu ích khi bắt đầu từ một vấn đề cụ thể. “Doanh số đang giảm” là một quan sát, nhưng chưa phải câu hỏi đủ rõ. Có thể cần xác định giảm ở nhóm sản phẩm nào, trong khoảng thời gian nào, hoặc so với mốc nào. Câu hỏi tốt giúp chọn đúng dữ liệu và tránh mất công xử lý thông tin không liên quan.

## 7. Ví dụ minh họa

Giả sử một cửa hàng thương mại điện tử nhận thấy khách hàng thường xem trang sản phẩm nhưng ít hoàn tất mua hàng. Nhóm muốn biết nên cải thiện điều gì.

1. **Hỏi:** Xác định câu hỏi: ở bước nào khách hàng rời khỏi quy trình mua? Câu hỏi cụ thể giúp giới hạn dữ liệu cần xem.
2. **Chuẩn bị:** Tập hợp dữ liệu về lượt xem trang và các bước trong quy trình mua. Dữ liệu phải liên quan đến câu hỏi.
3. **Xử lý:** Kiểm tra dữ liệu bị thiếu hoặc trùng, thống nhất cách ghi các bước. Nếu dữ liệu không nhất quán, so sánh sẽ sai lệch.
4. **Phân tích:** Sắp xếp số lượt đi qua từng bước để xem nơi nào có nhiều người rời đi. Đây là dấu hiệu cần tìm hiểu thêm, chưa đủ để khẳng định nguyên nhân.
5. **Chia sẻ:** Trình bày quy trình và điểm đáng chú ý bằng bảng hoặc hình trực quan dễ đọc. Người ra quyết định cần hiểu kết quả và giới hạn của nó.
6. **Hành động:** Nhóm có thể kiểm tra bước gây khó khăn và cân nhắc cải thiện. Sau đó tiếp tục theo dõi dữ liệu để xem thay đổi có giúp ích không.

Ví dụ này cho thấy phân tích nối câu hỏi với quyết định. Nhà phân tích cung cấp bằng chứng và giải thích điều dữ liệu cho phép kết luận; doanh nghiệp cân nhắc hành động dựa trên bằng chứng cùng bối cảnh thực tế.

## 8. Thực hành

Một cửa hàng đọc phản hồi của khách hàng trước khi quyết định có nên bổ sung một dòng sản phẩm. Hãy tự làm các việc sau:

- [ ] Nêu một câu hỏi mà cửa hàng cần trả lời.
- [ ] Chỉ ra hai dạng dữ liệu có thể thu thập.
- [ ] Sắp xếp công việc vào sáu bước phân tích dữ liệu.
- [ ] Nêu một giới hạn cần lưu ý trước khi kết luận.
- [ ] Giải thích vai trò của nhà phân tích trong quyết định này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một câu hỏi phù hợp là: “Khách hàng thường đề cập nhu cầu nào chưa được đáp ứng trong các phản hồi gần đây?” Hai dạng dữ liệu có thể là nội dung phản hồi bằng chữ và số lần một chủ đề được nhắc đến. Nhà phân tích xác định câu hỏi, tập hợp phản hồi, xử lý dữ liệu để loại dữ liệu không phù hợp hoặc trùng lặp, nhóm chủ đề, chia sẻ phát hiện và hỗ trợ nhóm cân nhắc có nên bổ sung sản phẩm. Một giới hạn là người gửi phản hồi có thể không đại diện cho toàn bộ khách hàng. Vì vậy, phản hồi giúp hiểu nhu cầu nhưng không nên được xem là bằng chứng duy nhất.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu với con số** — dữ liệu còn có thể là chữ, hình ảnh và video.
- **Nhầm dữ liệu với kết luận** — dữ liệu là thông tin được ghi nhận; cần phân tích và bối cảnh để rút ra kết luận.
- **Nhầm phân tích dữ liệu với đoán mò** — phân tích thu thập, chuyển đổi và sắp xếp dữ liệu có chủ đích để hỗ trợ quyết định.
- **Nhầm nhà phân tích với người chỉ tạo biểu đồ** — họ còn làm rõ câu hỏi, chuẩn bị dữ liệu và giải thích phát hiện.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Dữ liệu là gì? Hãy nêu hai hình thức dữ liệu không phải con số.
2. Vì sao một công ty thương mại điện tử và một tổ chức chăm sóc sức khỏe đều có thể cần dữ liệu?
3. Nhà phân tích làm gì để hỗ trợ quyết định?
4. Vì sao cùng một dữ liệu có thể đem lại insight khác khi xem ở thời điểm khác?

## 11. Câu hỏi ôn tập

### Câu 1

Điểm chung phù hợp nhất giữa các công ty thương mại điện tử là gì?

A. Tất cả đều bán cùng một loại sản phẩm  
B. Tất cả đều dùng dữ liệu  
C. Tất cả đều quảng cáo trên mạng xã hội  
D. Tất cả đều có quy mô như nhau  

**Đáp án:** B. **Giải thích:** B đúng vì các công ty thương mại điện tử đều có thể sử dụng dữ liệu. A, C và D không phải đặc điểm chung bắt buộc của họ.

### Câu 2

Phân tích dữ liệu giúp doanh nghiệp như thế nào?

A. Bỏ qua phản hồi của khách hàng  
B. Loại bỏ hoàn toàn nhu cầu phục vụ khách hàng  
C. Ra quyết định dựa trên xu hướng và insight  
D. Đảm bảo mọi sản phẩm mới đều thành công  

**Đáp án:** C. **Giải thích:** C đúng vì phân tích giúp doanh nghiệp hiểu thông tin và đưa ra quyết định có cơ sở hơn. A và B đi ngược mục đích sử dụng dữ liệu; D phóng đại điều dữ liệu có thể đảm bảo.

### Câu 3

Đâu là ví dụ KHÔNG phải dữ liệu được ghi nhận?

A. Một bức ảnh sản phẩm  
B. Một tài liệu có từ ngữ  
C. Một video hướng dẫn  
D. Một phỏng đoán ngẫu nhiên chưa được ghi nhận  

**Đáp án:** D. **Giải thích:** D là phỏng đoán chưa được ghi nhận, không phải dữ liệu đáng tin cậy. A, B và C đều là dạng thông tin có thể được ghi nhận.

### Câu 4

Phân tích dữ liệu là quá trình nào?

A. Thu thập, chuyển đổi và sắp xếp dữ liệu để hỗ trợ quyết định  
B. Tạo dữ liệu tùy ý để chứng minh một kết luận có sẵn  
C. Xóa mọi dữ liệu không phù hợp với giả thuyết  
D. Dự đoán kết quả mà không cần thông tin  

**Đáp án:** A. **Giải thích:** A mô tả đúng các hoạt động cốt lõi và mục đích hỗ trợ quyết định. B và C làm sai lệch phân tích; D là đoán mò.

### Câu 5

Vì sao có thể nói dữ liệu ở khắp nơi?

A. Vì chỉ máy móc mới tạo ra dữ liệu  
B. Vì dữ liệu chỉ tồn tại trên mạng  
C. Vì mọi người tạo và sử dụng dữ liệu trong hoạt động hằng ngày  
D. Vì chỉ công ty công nghệ mới cần dữ liệu  

**Đáp án:** C. **Giải thích:** C đúng: đọc đánh giá, nghe nhạc trực tuyến hoặc theo dõi bước chân đều có thể liên quan đến dữ liệu. A, B và D giới hạn sai nơi dữ liệu xuất hiện và ai sử dụng dữ liệu.

### Câu 6

Theo tài liệu khóa học của Google, có khoảng bao nhiêu lượt tìm kiếm Google mỗi giây?

A. Hơn 40.000  
B. Khoảng 1.000  
C. Khoảng 20.000  
D. Khoảng 100.000  

**Đáp án:** A. **Giải thích:** A khớp số liệu được nêu trong tài liệu khóa học. B, C và D không khớp số liệu đó; đây là số liệu trong tài liệu và có thể đã cũ.

### Câu 7

Ai phù hợp nhất với mô tả nhà phân tích dữ liệu?

A. Người chỉ sửa chữa máy tính  
B. Người thiết kế trang web  
C. Người thu thập, chuyển đổi và sắp xếp dữ liệu để hỗ trợ quyết định  
D. Người chỉ chia sẻ dữ liệu âm nhạc  

**Đáp án:** C. **Giải thích:** C mô tả đúng công việc của nhà phân tích dữ liệu. A, B và D có thể là công việc khác nhưng không định nghĩa vai trò này.

### Câu 8

Bước đầu tiên trong quy trình phân tích dữ liệu là gì?

A. Chuẩn bị dữ liệu  
B. Hỏi câu hỏi  
C. Chia sẻ phát hiện  
D. Phân tích dữ liệu  

**Đáp án:** B. **Giải thích:** B đúng: cần xác định câu hỏi trước để biết cần chuẩn bị dữ liệu nào. A, C và D là các bước tiếp theo trong quy trình.

### Câu 9

Chọn nhiều cách doanh nghiệp thương mại điện tử có thể sử dụng dữ liệu. (chọn nhiều)

A. Cải thiện quy trình  
B. Phát hiện xu hướng mới  
C. Đảm bảo mọi quyết định đều đúng  
D. Phục vụ khách hàng tốt hơn  

**Đáp án:** A, B, D. **Giải thích:** A, B và D là các cách sử dụng dữ liệu được nêu. C sai vì dữ liệu hỗ trợ quyết định nhưng không đảm bảo mọi quyết định đều đúng.

### Câu 10

Đúng hay sai: Dữ liệu có thể thay đổi theo thời gian và việc phân tích lại có thể đem đến insight mới.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** A đúng vì dữ liệu phát triển khi có thêm thông tin, và bối cảnh mới có thể làm xuất hiện insight mới. B sai vì phủ nhận sự thay đổi đó.

### Câu 11

Nêu sáu bước của quy trình phân tích dữ liệu theo đúng thứ tự.

**Đáp án:** Hỏi câu hỏi, chuẩn bị dữ liệu, xử lý dữ liệu, phân tích dữ liệu, chia sẻ phát hiện và hành động dựa trên kết quả.

### Câu 12

Ngôn ngữ lập trình nào được nêu trong khóa học như một công cụ phân tích dữ liệu?

A. HTML  
B. CSS  
C. Java  
D. R  

**Đáp án:** D. **Giải thích:** D đúng vì khóa học giới thiệu lập trình R cho phân tích dữ liệu. HTML và CSS chủ yếu dùng để xây dựng nội dung và giao diện web; Java không phải ngôn ngữ được nêu ở đây.

## 12. Tóm tắt kiến thức

- Dữ liệu là tập hợp sự kiện hoặc thông tin, có thể ở dạng số, chữ, hình ảnh hay video.
- Con người và tổ chức thuộc nhiều ngành tạo ra, sử dụng dữ liệu mỗi ngày.
- Doanh nghiệp dùng dữ liệu để cải thiện quy trình, nhận ra xu hướng, phát triển sản phẩm, phục vụ khách hàng và hỗ trợ quyết định.
- Phân tích dữ liệu gồm thu thập, chuyển đổi và sắp xếp dữ liệu để đưa ra quyết định hoặc dự đoán.
- Quy trình gồm hỏi, chuẩn bị, xử lý, phân tích, chia sẻ và hành động; nhà phân tích giúp biến dữ liệu thành cơ sở hữu ích cho quyết định.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Nghề phân tích dữ liệu: tăng trưởng, cơ hội và bản đồ khóa học](./02-nghe-phan-tich-du-lieu-tang-truong-va-co-hoi.md) để tìm hiểu bức tranh nghề nghiệp và cách khóa học dẫn bạn qua các chủ đề tiếp theo.
