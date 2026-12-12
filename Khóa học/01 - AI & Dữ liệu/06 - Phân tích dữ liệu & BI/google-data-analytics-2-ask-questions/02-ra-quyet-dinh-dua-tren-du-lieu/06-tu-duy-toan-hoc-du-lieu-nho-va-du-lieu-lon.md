---
id: "gda-ask--12"
title: "Tư duy toán học, dữ liệu nhỏ, dữ liệu lớn và bốn chữ V"
description: "Giải thích tư duy toán học, so sánh dữ liệu nhỏ với dữ liệu lớn và vận dụng bốn chữ V để chọn cách phân tích phù hợp."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu-lon", "tu-duy-toan-hoc"]
objectives:
  - "Giải thích tư duy toán học và vai trò của nó trong phân tích dữ liệu."
  - "So sánh dữ liệu nhỏ và dữ liệu lớn theo phạm vi, mục đích và công cụ thường dùng."
  - "Liệt kê và giải thích bốn chữ V của dữ liệu lớn."
  - "Vận dụng các bước suy luận để phân tích tình huống sử dụng giường bệnh."
prerequisites:
  - "Bài trước: Chỉ số, ROI và công cụ trình bày dữ liệu: bảng tính, Tableau, dựng dashboard"
assessment: true
---

# Tư duy toán học, dữ liệu nhỏ, dữ liệu lớn và bốn chữ V

> [!SUMMARY] Tóm tắt nhanh
> Tư duy toán học giúp chia vấn đề thành các bước, nhận ra mẫu và chọn công cụ phù hợp với quy mô dữ liệu. Bài học cũng phân biệt dữ liệu nhỏ, dữ liệu lớn và bốn chữ V để tránh nhầm lượng dữ liệu với chất lượng hay giá trị của nó.

## 1. Tổng quan

Một nhà phân tích không chỉ cần biết dùng bảng tính hay SQL; họ cần xác định vấn đề, tìm các biến liên quan và suy luận có căn cứ. Kích thước và phạm vi dữ liệu ảnh hưởng đến cách lưu trữ, truy vấn và diễn giải. Dữ liệu nhỏ có thể hỗ trợ quyết định cá nhân hằng ngày, còn dữ liệu lớn thường giúp xem xét xu hướng và quyết định quy mô tổ chức. Bài này nối các ý về chỉ số và công cụ trình bày dữ liệu ở bài trước với cách tư duy để lựa chọn cách phân tích.

## 2. Mục tiêu học tập

- [ ] Giải thích tư duy toán học và vai trò của nó trong phân tích dữ liệu.
- [ ] So sánh dữ liệu nhỏ và dữ liệu lớn theo phạm vi, mục đích và công cụ thường dùng.
- [ ] Liệt kê và giải thích bốn chữ V của dữ liệu lớn.
- [ ] Vận dụng các bước suy luận để phân tích tình huống sử dụng giường bệnh.

## 3. Kiến thức cần chuẩn bị

Đọc [Chỉ số, ROI và công cụ trình bày dữ liệu: bảng tính, Tableau, dựng dashboard](./05-chi-so-roi-va-cong-cu-trinh-bay-du-lieu.md). Hãy nhớ rằng chỉ số tóm tắt một khía cạnh có thể đo lường của hoạt động; công cụ chỉ hữu ích khi phù hợp với câu hỏi và dữ liệu. Bảng tính thường tiện cho những bảng nhỏ, dễ kiểm tra; SQL thường dùng để truy vấn dữ liệu có cấu trúc trong cơ sở dữ liệu lớn.

## 4. Thử đoán trước

1. Nếu muốn biết mình uống đủ nước trong hôm nay hay không, cần dữ liệu quy mô nào?
2. Một tập dữ liệu có nhiều dòng nhưng sai lệch thì có thể xem là đáng tin chỉ vì nó lớn không?
3. Vì sao bệnh viện cần xem cả số giường sẵn có lẫn số giường thực sự được sử dụng?

## 5. Kiến thức cốt lõi

### 5.1. Tư duy toán học là cách suy luận có trình tự

**Mathematical thinking** (tư duy toán học) là nhìn vào một vấn đề và phân tích nó một cách hợp lý, từng bước. Trong phân tích dữ liệu, cách nghĩ này giúp nhận ra mối quan hệ và mẫu giữa các yếu tố, từ đó hiểu vấn đề thay vì chỉ nhìn từng con số riêng lẻ. Nó cũng giúp chọn công cụ và cách tiếp cận thích hợp, vì mỗi cách nhìn có thể làm rõ một khía cạnh khác nhau.

Một trình tự hữu ích là xác định câu hỏi, tìm biến có liên quan, chọn chỉ số hoặc phép so sánh, kiểm tra dữ liệu rồi mới diễn giải kết quả. Đây không phải là việc làm phép tính phức tạp cho mọi vấn đề. Trọng tâm là suy luận rõ ràng và có thể giải thích được.

### 5.2. Dữ liệu nhỏ và dữ liệu lớn phục vụ phạm vi khác nhau

**Small data** (dữ liệu nhỏ) thường gắn với một chỉ số cụ thể trong khoảng thời gian ngắn, rõ ràng; nó có thể thực sự rất nhỏ. Chẳng hạn, lượng nước một người uống trong một ngày có thể giúp họ quyết định uống nhiều hơn vào ngày kế tiếp. Loại dữ liệu này hữu ích cho quyết định hàng ngày nhưng thường không ảnh hưởng đáng kể đến khuôn khổ hoạt động rộng hơn của doanh nghiệp.

**Big data** (dữ liệu lớn) là những tập dữ liệu lớn hơn, thường ít cụ thể hơn và bao trùm khoảng thời gian dài hơn. Tổ chức thường cần phân tích chúng để hiểu xu hướng và trả lời câu hỏi quy mô lớn, qua đó hỗ trợ các quyết định lớn. Kích thước không phải yếu tố duy nhất: phạm vi, cấu trúc, tốc độ cập nhật và mục tiêu phân tích đều quan trọng.

| Khía cạnh | Dữ liệu nhỏ | Dữ liệu lớn |
|---|---|---|
| Phạm vi thường gặp | Chỉ số cụ thể, thời gian ngắn | Nhiều khía cạnh, thời gian dài hơn |
| Mục đích thường gặp | Quyết định hàng ngày, gần với cá nhân hoặc nhóm nhỏ | Hiểu vấn đề quy mô lớn, hỗ trợ quyết định tổ chức |
| Công cụ thường dùng | Bảng tính (spreadsheet) | SQL để truy vấn dữ liệu trong cơ sở dữ liệu |
| Điều cần lưu ý | Dữ liệu nhỏ vẫn cần chính xác và phù hợp câu hỏi | Dữ liệu nhiều không tự động có ích hay đáng tin |

Bảng tính và SQL là ví dụ về công cụ thường phù hợp, không phải quy tắc cứng. Một tập dữ liệu vừa phải có thể nằm trong bảng tính nhưng vẫn cần SQL nếu được lưu trong cơ sở dữ liệu; ngược lại, dữ liệu lớn thường cần thêm hạ tầng và quy trình ngoài ngôn ngữ truy vấn.

### 5.3. Bốn chữ V mô tả các thách thức khác nhau

Bốn chữ V thường dùng để mô tả những khía cạnh quan trọng của dữ liệu lớn:

- **Volume** (khối lượng): lượng dữ liệu cần lưu trữ hoặc phân tích.
- **Variety** (đa dạng): các loại dữ liệu khác nhau, chẳng hạn dữ liệu dạng bảng và nội dung văn bản.
- **Velocity** (tốc độ): tốc độ dữ liệu được tạo ra, tiếp nhận hoặc cần xử lý.
- **Veracity** (độ xác thực, chất lượng và độ tin cậy): mức độ dữ liệu chính xác, nhất quán và đáng tin để dùng.

Trong một số cách diễn đạt, Velocity được rút gọn thành “tốc độ xử lý”, còn Veracity được gọi là “độ chính xác”. Nên hiểu rộng hơn: tốc độ liên quan đến nhịp phát sinh và yêu cầu xử lý; độ xác thực bao gồm chất lượng và độ tin cậy, chứ không chỉ một phép kiểm tra đúng/sai.

### 5.4. Dữ liệu lớn tạo cơ hội và cũng gây khó khăn

Phân tích dữ liệu lớn có thể giúp doanh nghiệp tìm cách vận hành hiệu quả hơn, tiết kiệm thời gian và tiền bạc. Nó có thể cho thấy xu hướng mua sắm và mức độ hài lòng của khách hàng để hỗ trợ phát triển sản phẩm, cũng như cung cấp hiểu biết về điều kiện thị trường để doanh nghiệp phản ứng trước đối thủ. Khi theo dõi phản hồi trực tuyến, tổ chức có thể nhận diện ý kiến tích cực, tiêu cực và dùng chúng để cải thiện, bảo vệ thương hiệu.

Tuy vậy, dữ liệu nhiều dễ gây quá tải. Thông tin quan trọng có thể bị chôn giữa dữ liệu không liên quan, làm chậm quyết định hoặc khiến quyết định kém hiệu quả. Dữ liệu cần thiết cũng có thể khó tiếp cận. Hạn chế công nghệ có thể khiến dữ liệu đo lường và báo cáo không đầy đủ; nếu hệ thống hoặc dữ liệu đầu vào thiên lệch, kết quả phân tích cũng có thể tạo ra hoặc củng cố thiên vị thuật toán. Vì thế, nhiều giải pháp kinh doanh dựa trên dữ liệu lớn vẫn còn khoảng trống và cần được đánh giá cẩn thận.

### 5.5. Tư duy toán học nối vấn đề với công cụ và quyết định

Khi bắt đầu phân tích, đừng chọn công cụ chỉ vì nó quen thuộc. Hãy hỏi dữ liệu nào liên quan, quy mô và độ chi tiết ra sao, chỉ số nào biểu đạt mục tiêu, và kết quả sẽ giúp quyết định nào. Trình tự này áp dụng được từ thói quen cá nhân đến vận hành bệnh viện. Ví dụ, bệnh viện phải cân bằng việc có giường cho người cần với việc tránh lãng phí không gian và chi phí duy trì giường không dùng đến.

## 6. Giải thích chi tiết

### Từ câu hỏi đến phép đo

Tư duy toán học biến một vấn đề mơ hồ thành các phần có thể xem xét. Với tình huống bệnh viện, “dùng giường quá nhiều hoặc quá ít” chưa chỉ ra cần hành động gì. Mục tiêu cụ thể là tối ưu số giường: luôn có giường cho bệnh nhân cần thiết, đồng thời tránh lãng phí không gian và tiền bạc vì giường trống. Nhà phân tích cần xem số giường được mở và số giường được sử dụng trong từng khoảng thời gian, rồi chọn chỉ số phản ánh mức sử dụng.

**Bed occupancy rate** (tỷ lệ sử dụng giường) là một chỉ số có thể giúp theo dõi mức độ sử dụng. Cách tính phổ biến dựa trên tổng số ngày giường được sử dụng chia cho tổng số ngày giường sẵn có trong cùng kỳ, rồi nhân 100%. “Ngày giường” tính một giường trong một ngày; vì thế chỉ đếm tổng số giường tại một thời điểm có thể bỏ qua thời gian sử dụng. Chỉ số này cần được hiểu theo kỳ và phạm vi phù hợp.

> [!TIP] Mẹo
> Trước khi tính một tỷ lệ, kiểm tra tử số và mẫu số có cùng đơn vị, phạm vi và khoảng thời gian không. So sánh “ngày nằm viện” với “giường sẵn có” mà không đưa cả hai về cùng kỳ sẽ gây hiểu nhầm.

Một tỷ lệ cao hay thấp không tự nó cho biết cần đóng hay mở giường. Trung bình theo toàn bệnh viện có thể che khuất khác biệt giữa khoa, ngày trong tuần hoặc mùa. Cần xem thêm nhu cầu, tình trạng giường và khả năng tiếp cận chăm sóc; không nên quyết định cắt giường chỉ dựa trên một chỉ số tổng hợp.

### Chọn công cụ theo dữ liệu, không theo khẩu hiệu

Bảng tính phù hợp để kiểm tra và tính toán các bảng nhỏ, có phạm vi rõ. SQL hữu ích khi cần lấy và tổng hợp dữ liệu lưu trong cơ sở dữ liệu, nhất là khi nhiều dòng dữ liệu hoặc trải qua thời gian dài. Nhưng SQL là ngôn ngữ truy vấn, không tự giải quyết câu hỏi phân tích; người phân tích vẫn phải xác định bảng, biến, điều kiện lọc và kiểm tra kết quả. Với dữ liệu lớn phức tạp, có thể cần hệ thống lưu trữ, xử lý và kiểm soát quyền truy cập phù hợp.

> [!WARNING] Cảnh báo
> “Dữ liệu lớn” không đồng nghĩa với “dữ liệu tốt”. Nhiều dòng dữ liệu không liên quan hoặc thiếu tin cậy có thể làm phân tích tốn kém hơn mà không giúp quyết định tốt hơn.

Bốn chữ V giúp đặt câu hỏi cụ thể. Volume: có quá nhiều dữ liệu để xử lý bằng quy trình hiện tại không? Variety: dữ liệu đến từ những dạng và hệ thống nào? Velocity: dữ liệu cần được cập nhật nhanh đến mức nào? Veracity: dữ liệu có đầy đủ, chính xác và đáng tin không? Một tổ chức có thể có khối lượng lớn nhưng độ tin cậy thấp, hoặc dữ liệu đa dạng nhưng cập nhật chậm. Mỗi vấn đề cần cách xử lý riêng.

### Lợi ích cần gắn với hành động

Phân tích dữ liệu lớn có thể hỗ trợ hiệu quả vận hành, hiểu khách hàng, hiểu thị trường và quản lý thương hiệu. Tuy nhiên, phát hiện xu hướng không tự động tạo ra sản phẩm tốt hơn hay lợi thế cạnh tranh. Tổ chức cần kiểm tra xu hướng có đại diện cho đối tượng quan tâm không, quyết định nào có thể thay đổi và kết quả sau thay đổi có được theo dõi hay không. Đây là lý do tư duy từng bước quan trọng: nó nối quan sát với quyết định có thể đánh giá.

## 7. Ví dụ minh họa

**Tình huống bệnh viện:** Một bệnh viện muốn tối ưu số giường vì lo ngại lúc thì thiếu, lúc lại dư giường.

1. **Xác định mục tiêu.** Bệnh viện cần có giường cho bệnh nhân cần thiết nhưng cũng muốn tránh lãng phí không gian và tiền bạc cho giường bỏ trống. Mục tiêu là cân bằng khả năng phục vụ với chi phí.
2. **Chọn biến liên quan.** Ghi nhận số giường mở, số giường được sử dụng và khoảng thời gian tương ứng. Các biến này kết nối nguồn lực sẵn có với nhu cầu thực tế.
3. **Chọn chỉ số.** Tính tỷ lệ sử dụng giường từ tổng số ngày giường được sử dụng và tổng số ngày giường sẵn có trong cùng kỳ. Chỉ số giúp so sánh mức độ sử dụng qua các kỳ.
4. **Chọn cách truy vấn.** Bệnh viện tạo nhiều dữ liệu bệnh nhân trong thời gian dài. SQL phù hợp để truy vấn và tổng hợp dữ liệu lớn từ cơ sở dữ liệu; nhà phân tích vẫn phải kiểm tra chất lượng và phạm vi dữ liệu.
5. **Diễn giải thận trọng.** Trong tình huống này, phân tích cho thấy bệnh viện luôn có giường không được sử dụng. Đây là tín hiệu để xem xét điều chỉnh, nhưng cần kiểm tra phân bố theo khoa và thời điểm để đảm bảo không tạo thiếu giường khi nhu cầu tăng.
6. **Đề xuất hành động và lợi ích.** Bệnh viện có thể giảm số giường phù hợp với nhu cầu đã kiểm chứng, tiết kiệm không gian và tiền bạc. Phần tiền tiết kiệm có thể dùng để mua và lưu trữ thiết bị bảo vệ. Sau đó, theo dõi lại mức sử dụng và khả năng đáp ứng để biết điều chỉnh có hiệu quả không.

Ví dụ cho thấy kết quả dữ liệu không phải quyết định tự thân. Chỉ số làm rõ một mẫu; bối cảnh và mục tiêu giúp chuyển mẫu đó thành hành động hợp lý.

## 8. Thực hành

**Bài tự làm:** Một cửa hàng muốn hiểu vì sao một số khách hàng quay lại mua hàng còn một số khác không. Cửa hàng đang cân nhắc dữ liệu hóa đơn, phản hồi khách hàng và lịch sử mua hàng kéo dài qua nhiều tháng.

Hãy tự trả lời và đánh dấu checklist:

- [ ] Viết một câu hỏi phân tích cụ thể mà cửa hàng có thể đặt ra.
- [ ] Nêu vì sao tình huống này gần với dữ liệu lớn hơn dữ liệu một ngày của một cá nhân.
- [ ] Nêu một công cụ phù hợp để truy vấn dữ liệu có cấu trúc và giải thích lý do.
- [ ] Ghép mỗi chữ V với một câu hỏi kiểm tra dữ liệu trong tình huống.
- [ ] Nêu một rủi ro nếu cửa hàng chỉ xem lượng dữ liệu mà bỏ qua chất lượng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một câu hỏi phù hợp có thể là: “Khách hàng có phản hồi tích cực có quay lại mua hàng trong các tháng tiếp theo không?” Đây là câu hỏi có thể nối phản hồi với lịch sử mua hàng, nhưng cần xác định rõ khách hàng, kỳ theo dõi và cách định nghĩa “quay lại”.

Dữ liệu bao gồm nhiều loại thông tin và kéo dài qua nhiều tháng, nên phạm vi rộng hơn một chỉ số cá nhân trong một ngày. SQL có thể truy vấn các hóa đơn và lịch sử mua hàng lưu trong cơ sở dữ liệu; phản hồi dạng văn bản có thể cần xử lý riêng. Volume hỏi lượng dữ liệu là bao nhiêu; Variety hỏi có dữ liệu hóa đơn, phản hồi và lịch sử giao dịch nào; Velocity hỏi dữ liệu cập nhật thường xuyên đến mức nào; Veracity hỏi thông tin khách hàng và phản hồi có đầy đủ, chính xác không. Nếu bỏ qua chất lượng, hóa đơn trùng hoặc phản hồi không gắn đúng khách hàng có thể làm kết luận về việc quay lại bị sai.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu lớn với dữ liệu tốt** — khối lượng lớn không đảm bảo liên quan, chính xác hay đáng tin; cần kiểm tra Veracity và mục tiêu.
- **Nhầm dữ liệu nhỏ với dữ liệu vô ích** — dữ liệu một ngày có thể hữu ích cho quyết định cá nhân cụ thể, dù không đại diện cho hoạt động doanh nghiệp.
- **Nhầm công cụ với phương pháp phân tích** — SQL giúp truy vấn, bảng tính giúp tính toán và kiểm tra; cả hai không tự xác định câu hỏi hay giải thích kết quả.
- **Nhầm tỷ lệ sử dụng cao/thấp với quyết định đóng/mở giường** — tỷ lệ là tín hiệu cần diễn giải theo thời gian, khoa và nhu cầu thực tế.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích tư duy toán học bằng một tình huống đời thường và các bước suy luận bạn sẽ dùng.
2. Bạn sẽ mô tả điểm khác nhau giữa dữ liệu nhỏ và dữ liệu lớn như thế nào mà không chỉ nói về số dòng?
3. Hãy viết bốn chữ V bằng lời của bạn và nêu một câu hỏi kiểm tra cho mỗi chữ.
4. Vì sao tỷ lệ sử dụng giường bệnh cần được đặt trong bối cảnh trước khi đề xuất thay đổi số giường?

## 11. Câu hỏi ôn tập

### Câu 1

Tư duy toán học trong phân tích dữ liệu chủ yếu giúp nhà phân tích làm gì?

A. Chia vấn đề thành các bước hợp lý và tìm mối quan hệ trong dữ liệu  
B. Chọn công cụ có nhiều chức năng nhất  
C. Thay thế mọi trao đổi với người ra quyết định  
D. Tăng số lượng dữ liệu trước khi đặt câu hỏi  

**Đáp án:** A. **Giải thích:** Tư duy toán học giúp suy luận từng bước, nhận ra mẫu và chọn cách tiếp cận hợp lý. B nhầm công cụ với mục tiêu; C và D không phải vai trò của tư duy này.

### Câu 2

Đặc điểm nào thường phù hợp nhất với dữ liệu nhỏ?

A. Luôn chứa dữ liệu của toàn bộ doanh nghiệp  
B. Tập trung vào chỉ số cụ thể trong khoảng thời gian ngắn  
C. Chỉ có thể được phân tích bằng SQL  
D. Luôn bao gồm nhiều loại dữ liệu phi cấu trúc  

**Đáp án:** B. **Giải thích:** Dữ liệu nhỏ thường gắn với chỉ số cụ thể và thời gian rõ, như lượng nước uống trong một ngày. A, C và D không phải đặc điểm bắt buộc của dữ liệu nhỏ.

### Câu 3

Một tổ chức muốn truy vấn nhiều năm dữ liệu bệnh nhân lưu trong cơ sở dữ liệu. Công cụ nào trong các lựa chọn thường phù hợp để truy vấn?

A. Bút và giấy  
B. Ứng dụng ghi chú cá nhân  
C. SQL  
D. Trình chiếu  

**Đáp án:** C. **Giải thích:** SQL thường dùng để truy vấn và tổng hợp dữ liệu có cấu trúc trong cơ sở dữ liệu. Các lựa chọn khác không đáp ứng tác vụ truy vấn lượng dữ liệu đó.

### Câu 4

Phát biểu nào mô tả đúng chữ Variety trong bốn chữ V?

A. Tốc độ dữ liệu phát sinh  
B. Mức độ đáng tin của dữ liệu  
C. Tổng lượng dữ liệu cần lưu  
D. Các loại dữ liệu khác nhau  

**Đáp án:** D. **Giải thích:** Variety nói về sự đa dạng các loại dữ liệu. A mô tả Velocity, B mô tả Veracity, còn C mô tả Volume.

### Câu 5

(chọn nhiều) Bệnh viện xem xét số giường mở, số giường được sử dụng và ngày nằm viện để tối ưu nguồn lực. Những cách nào phù hợp với tư duy toán học?

A. Xác định mục tiêu là vừa đáp ứng nhu cầu vừa hạn chế lãng phí  
B. Dùng tỷ lệ sử dụng giường như một chỉ số cần diễn giải theo kỳ  
C. Giảm giường ngay khi thấy có giường trống ở một thời điểm  
D. Kiểm tra số giường và thời gian có cùng phạm vi khi tính tỷ lệ  

**Đáp án:** A, B, D. **Giải thích:** A làm rõ mục tiêu, B chọn chỉ số liên quan, D giúp phép tính có ý nghĩa. C bỏ qua biến động theo khoa và thời gian nên kết luận vội.

### Câu 6

Đúng hay sai: Nếu một tập dữ liệu có khối lượng rất lớn thì chất lượng và độ tin cậy của nó cũng cao.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khối lượng là Volume, còn chất lượng và độ tin cậy thuộc Veracity. Dữ liệu lớn vẫn có thể thiếu, sai hoặc không liên quan.

### Câu 7

Nêu hai lợi ích có thể có của phân tích dữ liệu lớn đối với doanh nghiệp.

**Đáp án:** Dữ liệu lớn có thể giúp doanh nghiệp tìm cách vận hành hiệu quả hơn và hiểu xu hướng mua sắm hoặc mức độ hài lòng của khách hàng. Nó cũng có thể hỗ trợ hiểu thị trường và theo dõi phản hồi trực tuyến để cải thiện, bảo vệ thương hiệu.

## 12. Tóm tắt kiến thức

- Tư duy toán học là suy luận hợp lý từng bước, giúp phát hiện mẫu và chọn cách phân tích.
- Dữ liệu nhỏ thường có phạm vi cụ thể, thời gian ngắn; dữ liệu lớn thường rộng hơn và phục vụ câu hỏi quy mô tổ chức.
- Bảng tính thường tiện cho dữ liệu nhỏ; SQL thường dùng để truy vấn cơ sở dữ liệu lớn, nhưng công cụ không thay thế tư duy.
- Bốn chữ V là Volume, Variety, Velocity và Veracity; mỗi chữ nêu một khía cạnh riêng.
- Dữ liệu lớn có thể hỗ trợ hiệu quả, hiểu khách hàng, hiểu thị trường và quản lý thương hiệu, nhưng cũng có rủi ro quá tải, khó truy cập và thiên lệch.
- Chỉ số như tỷ lệ sử dụng giường cần được xem cùng bối cảnh trước khi quyết định hành động.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate (Coursera), Khóa 2: Ask Questions to Make Data-Driven Decisions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./07-on-tap-module-2.md) để củng cố các khái niệm và tự kiểm tra mức độ nắm vững trước khi sang Module 3.
