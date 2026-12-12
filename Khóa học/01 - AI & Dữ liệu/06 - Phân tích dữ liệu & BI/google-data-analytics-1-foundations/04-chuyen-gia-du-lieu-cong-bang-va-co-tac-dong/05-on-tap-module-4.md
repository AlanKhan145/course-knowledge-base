---
id: "gda-foundations--26"
title: "Ôn tập Module 4: công bằng và nhiệm vụ kinh doanh"
description: "Ôn lại nhiệm vụ kinh doanh và các cách đưa công bằng vào phân tích dữ liệu, rồi tự kiểm tra bằng tình huống thực tế."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "cong-bang-du-lieu", "nhiem-vu-kinh-doanh"]
objectives:
  - "Giải thích nhiệm vụ kinh doanh và công bằng trong phân tích dữ liệu."
  - "Phân biệt tự báo cáo, lấy mẫu bổ sung và xem xét yếu tố xung quanh."
  - "Nhận diện thiên lệch trong cách chọn dữ liệu và đề xuất cách cải thiện."
  - "Vận dụng các nguyên tắc công bằng để trả lời câu hỏi tình huống."
prerequisites:
  - "Khám phá công việc của nhà phân tích dữ liệu"
assessment: true
---

# Ôn tập Module 4: công bằng và nhiệm vụ kinh doanh
> [!SUMMARY] Tóm tắt nhanh
> Bài ôn này kết nối nhiệm vụ kinh doanh với cách đặt câu hỏi, chọn dữ liệu và diễn giải kết quả công bằng. Nhận diện thiên lệch sớm giúp tổ chức đưa ra quyết định có ích cho nhiều nhóm người hơn.

## 1. Tổng quan

Module 4 đưa người học từ việc hiểu cơ hội nghề nghiệp sang thực hành công việc có trách nhiệm. Nhà phân tích cần hiểu tổ chức đang cố giải quyết vấn đề gì, nhưng cũng phải xem xét ai được thể hiện trong dữ liệu và ai có thể bị bỏ sót.

Bài ôn này gom các ý trọng tâm thành thuật ngữ, sơ đồ và câu hỏi tình huống. Khi làm bài, hãy tự hỏi: vấn đề kinh doanh là gì, dữ liệu phản ánh nhóm nào, còn yếu tố nào có thể ảnh hưởng đến kết luận, và tổ chức sẽ hành động ra sao?

## 2. Mục tiêu học tập

- [ ] Giải thích nhiệm vụ kinh doanh và công bằng trong phân tích dữ liệu.
- [ ] Mô tả cách xem xét yếu tố xung quanh, dữ liệu tự báo cáo và lấy mẫu bổ sung.
- [ ] Phân tích tình huống có nguy cơ thiên lệch do dữ liệu thiếu đại diện.
- [ ] Chọn phương án phù hợp để cải thiện tính công bằng trong một khảo sát hoặc dự án.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Nhiệm vụ kinh doanh và ra quyết định dựa trên dữ liệu](./02-nhiem-vu-kinh-doanh-va-ra-quyet-dinh-dua-tren-du-lieu.md) để xác định câu hỏi mà tổ chức cần giải quyết. Sau đó xem [Công bằng trong phân tích dữ liệu](./03-cong-bang-trong-phan-tich-du-lieu.md) về cách hạn chế thiên lệch và xem xét nhóm bị thiếu đại diện. Bài gần nhất là [Khám phá công việc của nhà phân tích dữ liệu](./04-kham-pha-cong-viec-nha-phan-tich-du-lieu.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nhiệm vụ kinh doanh"] --> B["Câu hỏi cần giải quyết"]
B --> C["Thu thập và xem xét dữ liệu"]
C --> D["Đánh giá công bằng"]
D --> E["Phân tích và kết luận"]
E --> F["Chia sẻ insight"]
F --> G["Hành động của tổ chức"]
D --> H["Xem xét yếu tố xung quanh"]
D --> I["Dữ liệu tự báo cáo"]
D --> J["Lấy mẫu bổ sung"]
```

Nhiệm vụ kinh doanh xác định câu hỏi hoặc vấn đề mà phân tích có thể giúp giải quyết. Công bằng cần được cân nhắc từ đầu dự án đến khi tổ chức hành động dựa trên insight. Xem xét yếu tố xung quanh giúp hiểu điều kiện ảnh hưởng đến kết luận, còn dữ liệu tự báo cáo ghi nhận trải nghiệm trực tiếp của người tham gia. Khi một nhóm ít xuất hiện trong mẫu, lấy mẫu bổ sung có thể giúp nhóm đó được đại diện tốt hơn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Business task** (nhiệm vụ kinh doanh) | *"The question or problem data analysis resolves for a business"* — câu hỏi hoặc vấn đề mà phân tích dữ liệu giải quyết cho một tổ chức. | Thư viện muốn biết yếu tố nào khiến người dân ít sử dụng dịch vụ. |
| **Fairness** (tính công bằng) | *"A quality of data analysis that does not create or reinforce bias"* — đặc tính của phân tích dữ liệu không tạo ra hoặc củng cố thiên lệch. | Kiểm tra xem khảo sát có bỏ sót người dùng không có Internet hay không. |
| **Oversampling** (lấy mẫu bổ sung/quá mẫu) | *"The process of increasing the sample size of nondominant groups in a population. This can help you better represent them and address imbalanced datasets"* — tăng số lượng mẫu từ nhóm ít chiếm ưu thế để đại diện nhóm đó tốt hơn và xử lý dữ liệu mất cân bằng. | Mời thêm hành khách đi tàu giờ thấp điểm vào khảo sát vốn chủ yếu có khách giờ cao điểm. |
| **Self-reporting** (tự báo cáo) | *"A data collection technique where participants provide information about themselves"* — kỹ thuật thu thập dữ liệu trong đó người tham gia cung cấp thông tin về chính họ. | Khách hàng tự điền khảo sát về trải nghiệm mua xe. |
| **Factors surrounding a situation** (các yếu tố xung quanh tình huống) | Các điều kiện và bối cảnh có thể ảnh hưởng đến việc diễn giải dữ liệu và kết luận. | Khi nghiên cứu ùn tắc, xem thêm thời tiết, điều kiện đường và phương tiện công cộng. |
| **Available data** (dữ liệu sẵn có) | Những dữ liệu liên quan có thể được xem xét để hiểu vấn đề đầy đủ hơn; cần đánh giá độ phù hợp và chất lượng thay vì mặc định mọi dữ liệu đều hữu ích. | Ngoài hồ sơ huyết áp, cân nhắc nhân khẩu học, tiền sử bệnh và lối sống. |

Công bằng không có nghĩa là mọi nhóm phải có số lượng mẫu giống hệt nhau trong mọi nghiên cứu. Điều quan trọng là nhận ra nhóm nào đang bị thiếu tiếng nói và thiết kế cách thu thập phù hợp với mục tiêu. Dữ liệu tự báo cáo đưa trải nghiệm của người tham gia vào phân tích, nhưng vẫn cần xem xét cách khảo sát được thiết kế và ai có thể trả lời.

## 6. Ví dụ minh họa

### Tình huống tuyển diễn viên múa ba lê

Một đơn vị tuyển vũ công thấy đa số vũ công hiện tại dưới 34 tuổi. Từ đó, đội dữ liệu kết luận người trẻ có khả năng thành công hơn và nhắm quảng cáo thử vai tới người trẻ đang tìm việc.

1. **Tách quan sát khỏi kết luận.** Tỷ lệ tuổi trong nhóm hiện tại chỉ mô tả thành phần nhóm đó. Nó chưa chứng minh tuổi trẻ là nguyên nhân tạo nên thành công.
2. **Nhận diện rủi ro.** Nếu chỉ quảng cáo tới người trẻ, người ở độ tuổi khác không có cơ hội tiếp cận thông tin. Cách nhắm mục tiêu có thể lặp lại thiên lệch.
3. **Chọn bước tiếp theo.** Tiến hành nghiên cứu thêm về các yếu tố xung quanh: cách tuyển trước đây, tiêu chí đánh giá, mức độ tiếp cận quảng cáo và những yếu tố liên quan đến năng lực biểu diễn.
4. **Loại phương án sai.** Chỉ quảng cáo cho người từ 35 tuổi trở lên cũng là nhắm theo tuổi. Hỏi ban điều hành muốn nhắm ai không thay thế việc kiểm tra bằng chứng. Tìm dữ liệu bổ sung chỉ để củng cố kết luận ban đầu có nguy cơ chọn lọc bằng chứng.

### Tình huống khảo sát cử tri

Nếu hầu hết người trả lời đã bỏ phiếu trong cuộc bầu cử hiện tại, mẫu có thể không phản ánh người chưa bỏ phiếu. Muốn hiểu ý kiến của toàn bộ nhóm cử tri mục tiêu, cần lấy mẫu bổ sung từ những người chưa bỏ phiếu. Lấy thêm người đã đi bầu, dù họ ủng hộ hay phản đối ứng cử viên, không khắc phục đúng nhóm đang thiếu.

### Tình huống ùn tắc giao thông

Chỉ dùng thời gian và địa điểm ùn tắc có thể mô tả hiện tượng nhưng chưa giúp hiểu đầy đủ bối cảnh. Xem xét thêm việc sử dụng phương tiện công cộng, điều kiện đường và thời tiết giúp nhà phân tích đánh giá nhiều yếu tố có thể liên quan. Đây là xem xét yếu tố xung quanh và dữ liệu liên quan, chứ không phải lấy mẫu bổ sung hay dữ liệu tự báo cáo.

## 7. Những lỗi thường gặp

- **Nhiệm vụ kinh doanh và mục tiêu đo lường:** nhiệm vụ là câu hỏi hoặc vấn đề cần giải quyết; mục tiêu đo lường là kết quả cụ thể giúp theo dõi tiến triển.
- **Quan sát và nguyên nhân:** thấy một nhóm chiếm đa số không chứng minh đặc điểm của nhóm đó gây ra kết quả tốt hơn.
- **Xem xét yếu tố xung quanh và lấy mẫu bổ sung:** yếu tố xung quanh mở rộng bối cảnh cần cân nhắc; lấy mẫu bổ sung tăng số người trong nhóm ít được đại diện.
- **Tự báo cáo và quan sát của người khác:** tự báo cáo lấy thông tin từ chính người tham gia; ghi nhận của nhân viên có thể phản ánh quan sát hoặc thiên lệch của nhân viên.
- **Thu thập thêm dữ liệu và dùng mọi dữ liệu:** nhiều dữ liệu không tự động đồng nghĩa với phân tích công bằng. Dữ liệu cần liên quan, phù hợp và được diễn giải có bối cảnh.
- **Công bằng ở một giai đoạn và công bằng xuyên suốt:** chỉ kiểm tra mẫu lúc thu thập là chưa đủ; cần duy trì cân nhắc công bằng đến khi tổ chức hành động dựa trên insight.

## 8. Câu hỏi ôn tập

### Câu 1

Câu nào mô tả chính xác các cân nhắc về công bằng trong phân tích dữ liệu? (Chọn nhiều)

A. Thực hành công bằng bao gồm việc xác định các yếu tố xung quanh tình huống.  
B. Chỉ cần bắt đầu thực hành công bằng trong giai đoạn phân tích.  
C. Có thể dùng dữ liệu tự báo cáo khi ưu tiên tính công bằng.  
D. Nhà phân tích hiệu quả góp phần xây dựng hệ thống công bằng và bao gồm nhiều người.  

**Đáp án:** A, C, D. **Giải thích:** Xác định bối cảnh và thu thập thông tin trực tiếp từ người tham gia có thể hỗ trợ công bằng; nhà phân tích cũng góp phần tạo hệ thống bao gồm nhiều người. B sai vì công bằng cần được cân nhắc từ đầu dự án đến lúc tổ chức hành động, không chỉ ở giai đoạn phân tích.

### Câu 2

Một công ty múa ba lê quảng cáo buổi thử vai trực tuyến. Đội dữ liệu biết 85% vũ công hiện tại dưới 34 tuổi nên kết luận người trẻ có khả năng thành công cao hơn và nhắm quảng cáo tới người trẻ đang tìm việc. Họ nên làm gì?

A. Chỉ hiển thị quảng cáo cho người từ 35 tuổi trở lên.  
B. Yêu cầu ban điều hành chọn nhóm tuổi cần nhắm tới.  
C. Tìm dữ liệu chỉ hỗ trợ chiến lược nhắm mục tiêu người trẻ.  
D. Nghiên cứu thêm để hiểu các yếu tố xung quanh tình huống.  

**Đáp án:** D. **Giải thích:** D giúp kiểm tra bối cảnh và tránh suy ra năng lực từ phân bố tuổi hiện tại. A vẫn loại trừ người theo tuổi; B không thay thế bằng chứng; C tìm dữ liệu theo hướng xác nhận kết luận có sẵn.

### Câu 3

Phương pháp công bằng nào giúp các bên liên quan hiểu rõ hơn những điều kiện có thể ảnh hưởng đến kết luận cuối cùng của phân tích?

A. Bao gồm dữ liệu tự báo cáo  
B. Xác định các yếu tố xung quanh  
C. Xem xét dữ liệu liên quan  
D. Sử dụng lấy mẫu bổ sung  

**Đáp án:** B. **Giải thích:** Xác định các yếu tố xung quanh làm rõ bối cảnh và điều kiện ảnh hưởng đến kết luận. A là cách thu thập thông tin từ người tham gia; C là xem xét thêm dữ liệu phù hợp; D tăng mẫu từ nhóm ít đại diện.

### Câu 4

Một ứng cử viên chính trị khảo sát cử tri về các vấn đề chính. Hầu hết người trả lời đã bỏ phiếu trong cuộc bầu cử hiện tại. Muốn cải thiện tính công bằng của khảo sát, nên lấy mẫu bổ sung từ nhóm nào?

A. Những người chưa bỏ phiếu trong cuộc bầu cử  
B. Cử tri lần đầu đã bỏ phiếu trong cuộc bầu cử  
C. Những người bỏ phiếu chống lại ứng cử viên  
D. Những người bỏ phiếu cho ứng cử viên  

**Đáp án:** A. **Giải thích:** Nhóm chưa bỏ phiếu đang thiếu trong mẫu được mô tả. Thêm người đã bỏ phiếu, dù lần đầu hay theo lựa chọn nào, không trực tiếp khắc phục phần thiếu đó.

### Câu 5

Điền vào chỗ trống: Nhà phân tích dữ liệu dành phần lớn thời gian tập trung vào _____, tức các câu hỏi hoặc vấn đề mà phân tích có thể giúp tổ chức giải quyết.

A. Mục tiêu đã được xác định  
B. Kết quả đo lường được  
C. Quy trình liên quan  
D. Nhiệm vụ kinh doanh  

**Đáp án:** D. **Giải thích:** Nhiệm vụ kinh doanh là câu hỏi hoặc vấn đề mà phân tích giải quyết cho tổ chức. Các lựa chọn khác có thể liên quan đến quản lý dự án nhưng không phải định nghĩa này.

### Câu 6

Một nhà phân tích tại thư viện công cộng muốn tránh thiên lệch vô thức từ quan sát của thủ thư. Thay vì hỏi thủ thư, họ khảo sát người sử dụng thư viện về trải nghiệm của chính họ. Phương pháp nào được mô tả?

A. Xem xét ngữ cảnh  
B. Lấy mẫu bổ sung  
C. Sử dụng tất cả dữ liệu sẵn có  
D. Tự báo cáo  

**Đáp án:** D. **Giải thích:** Người sử dụng tự cung cấp thông tin về bản thân và trải nghiệm của họ, đúng với tự báo cáo. Các lựa chọn còn lại lần lượt nói về bối cảnh, tăng mẫu nhóm ít đại diện và xem xét dữ liệu có sẵn.

### Câu 7

Một nhà phân tích tại cơ quan chính phủ nghiên cứu cách giảm ùn tắc giao thông. Ngoài thời gian và địa điểm ùn tắc, họ xem xét việc sử dụng phương tiện công cộng, điều kiện đường, thời tiết và các yếu tố khác. Phương pháp nào được mô tả?

A. Xem xét dữ liệu liên quan có sẵn  
B. Bao gồm dữ liệu tự báo cáo  
C. Hướng dẫn chiến lược kinh doanh  
D. Lấy mẫu bổ sung  

**Đáp án:** A. **Giải thích:** Nhà phân tích mở rộng các dữ liệu liên quan được cân nhắc để hiểu vấn đề. Không có người tham gia tự báo cáo hay nhóm mẫu nào được tăng thêm; đây cũng không phải mô tả trực tiếp việc hướng dẫn chiến lược kinh doanh.

### Câu 8

Điền vào chỗ trống: Chuyên gia dữ liệu xem xét công bằng từ đầu dự án cho đến khi tổ chức _____ để bảo đảm phân tích dữ liệu công bằng.

A. Làm sạch và tổ chức dữ liệu  
B. Trình bày kết quả cho các bên liên quan  
C. Hành động dựa trên những insight từ dữ liệu  
D. Thu thập dữ liệu cho dự án  

**Đáp án:** C. **Giải thích:** Cân nhắc công bằng kéo dài đến khi tổ chức hành động dựa trên insight. Thu thập, làm sạch và trình bày là các giai đoạn quan trọng nhưng chưa phải điểm kết thúc được nêu trong nguyên tắc này.

### Câu 9

Trên một tuyến tàu điện, lượng hành khách cao điểm xảy ra từ 7 giờ sáng đến 7 giờ tối. Khảo sát chủ yếu có hành khách đi giờ cao điểm. Nên lấy mẫu bổ sung từ nhóm nào để cải thiện tính công bằng?

A. Hành khách đi tàu giờ thấp điểm  
B. Hành khách đi tàu giờ cao điểm  
C. Hành khách là người cao tuổi  
D. Hành khách là chuyên gia trẻ tuổi  

**Đáp án:** A. **Giải thích:** Giờ thấp điểm là nhóm đang có khả năng thiếu trong mẫu vì lưu lượng thấp hơn. Thêm người giờ cao điểm làm tăng nhóm vốn đã được đại diện; tuổi hoặc nghề nghiệp không phải thiếu hụt được nêu.

### Câu 10

Một đại lý ô tô muốn giảm thiên lệch vô thức có thể xuất phát từ quan sát của nhân viên bán hàng. Đội dữ liệu tạo khảo sát để khách hàng tự mô tả trải nghiệm mua xe. Phương pháp nào được mô tả?

A. Sử dụng tất cả dữ liệu sẵn có  
B. Xem xét ngữ cảnh  
C. Tự báo cáo  
D. Lấy mẫu bổ sung  

**Đáp án:** C. **Giải thích:** Khách hàng tự cung cấp thông tin về trải nghiệm của họ, đó là tự báo cáo. Những lựa chọn khác không mô tả kỹ thuật thu thập này.

### Câu 11

Một nhà phân tích tại hệ thống bệnh viện nghiên cứu các yếu tố góp phần gây huyết áp thấp. Ngoài hồ sơ bệnh nhân có huyết áp thấp, họ xem xét nhân khẩu học, tiền sử bệnh, lối sống và các thông tin khác. Phương pháp nào được mô tả?

A. Xem xét dữ liệu liên quan có sẵn  
B. Lấy mẫu bổ sung  
C. Hướng dẫn chiến lược kinh doanh  
D. Bao gồm dữ liệu tự báo cáo  

**Đáp án:** A. **Giải thích:** Nhà phân tích xem xét thêm các dữ liệu liên quan để có bức tranh đầy đủ hơn. Tình huống không nói họ tăng số mẫu của một nhóm, yêu cầu bệnh nhân tự báo cáo hay hướng dẫn chiến lược kinh doanh.

### Câu 12

Điền vào chỗ trống: Chuyên gia dữ liệu bảo đảm phân tích công bằng bằng cách xem xét tính công bằng từ _____ cho đến khi tổ chức hành động dựa trên insight.

A. Giai đoạn làm sạch dữ liệu của dự án  
B. Bắt đầu dự án  
C. Giai đoạn chia sẻ kết quả của dự án  
D. Giai đoạn thu thập dữ liệu của dự án  

**Đáp án:** B. **Giải thích:** Cần cân nhắc công bằng từ lúc bắt đầu dự án đến lúc tổ chức hành động. Các giai đoạn làm sạch, thu thập và chia sẻ đều nằm trong khoảng đó, nhưng không phải điểm bắt đầu đầy đủ.

### Câu 13

Đúng hay sai: Nếu dữ liệu cho thấy đa số người đạt kết quả tốt thuộc một nhóm tuổi, có thể kết luận tuổi là nguyên nhân của kết quả đó mà không cần nghiên cứu thêm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một phân bố quan sát được không tự chứng minh quan hệ nhân quả. Cần xem xét bối cảnh, cách chọn mẫu và các yếu tố liên quan trước khi kết luận.

### Câu 14

Tự luận ngắn: Một khảo sát chỉ có nhiều phản hồi từ khách hàng mua trực tiếp tại cửa hàng, trong khi khách mua trực tuyến ít được đại diện. Nêu một cách cải thiện mẫu và giải thích ngắn gọn.

**Đáp án:** Có thể lấy mẫu bổ sung từ khách hàng mua trực tuyến để nhóm này được đại diện tốt hơn. Cần kiểm tra cách mời tham gia để họ có cơ hội phản hồi tương đương.

## 9. Tóm tắt kiến thức

- Nhiệm vụ kinh doanh là câu hỏi hoặc vấn đề mà phân tích dữ liệu giúp tổ chức giải quyết.
- Công bằng là đặc tính của phân tích không tạo ra hoặc củng cố thiên lệch.
- Hãy cân nhắc công bằng từ đầu dự án cho đến khi tổ chức hành động dựa trên insight.
- Xác định các yếu tố xung quanh để hiểu điều kiện có thể ảnh hưởng đến kết luận.
- Tự báo cáo thu thập thông tin do người tham gia cung cấp về chính họ.
- Lấy mẫu bổ sung tăng số lượng mẫu của nhóm ít chiếm ưu thế để đại diện nhóm đó tốt hơn.
- Dữ liệu bổ sung cần liên quan đến câu hỏi; nhiều dữ liệu hơn không tự động bảo đảm kết luận công bằng.

## 10. Bài học tiếp theo

Đây là bài cuối của Khóa 1: Foundations: Data, Data, Everywhere. Khóa tiếp theo là Khóa 2, **Ask Questions to Make Data-Driven Decisions**, tập trung vào cách đặt câu hỏi để hỗ trợ quyết định dựa trên dữ liệu.
