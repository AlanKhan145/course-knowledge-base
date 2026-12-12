---
id: "gda-prepare--02"
title: "Dữ liệu được tạo ra thế nào và các phương pháp thu thập dữ liệu"
description: "Giải thích cách dữ liệu hình thành, so sánh các phương pháp thu thập phổ biến và chọn cách phù hợp có cân nhắc quyền riêng tư."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "thu-thap-du-lieu", "cookies"]
objectives:
  - "Giải thích dữ liệu được tạo ra từ hoạt động thường ngày và thiết bị số như thế nào."
  - "So sánh biểu mẫu, bảng câu hỏi, khảo sát, quan sát và cookie như các cách thu thập dữ liệu."
  - "Mô tả các mục đích sử dụng dữ liệu trong thống kê dân số, chăm sóc sức khỏe, tuyển dụng và nghiên cứu khoa học."
  - "Vận dụng tiêu chí mục tiêu dự án, quyền riêng tư và đạo đức để chọn cách thu thập dữ liệu phù hợp."
prerequisites:
  - "Khuyến nghị đã học Khóa 1 và Khóa 2 của chứng chỉ hoặc biết cách đặt câu hỏi phân tích; bài này vẫn nhắc lại các khái niệm cần thiết."
assessment: true
---

# Dữ liệu được tạo ra thế nào và các phương pháp thu thập dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Hoạt động thường ngày, tương tác trực tuyến và thiết bị số liên tục tạo ra dữ liệu. Nhà phân tích cần hiểu dữ liệu đến từ đâu, cách nó được thu thập và chọn phương pháp phù hợp mà vẫn bảo vệ quyền lợi, quyền riêng tư của con người.

## 1. Tổng quan

Dữ liệu không chỉ nằm trong bảng tính hay cơ sở dữ liệu; nó hình thành từ những việc con người và tổ chức làm mỗi ngày. Tin nhắn, lượt tìm kiếm, khảo sát bệnh nhân, biểu mẫu dân số và quan sát khoa học đều có thể trở thành dữ liệu để phân tích. Bài này nối tiếp [Chuẩn bị dữ liệu là gì và các công đoạn chuẩn bị](./01-chuan-bi-du-lieu-la-gi.md), tập trung vào cách dữ liệu được tạo ra và thu thập. Hiểu quá trình đó giúp nhà phân tích chọn được dữ liệu có ích cho câu hỏi dự án và tránh thu thập quá mức.

## 2. Mục tiêu học tập

- [ ] Giải thích dữ liệu được tạo ra từ hoạt động thường ngày và thiết bị số như thế nào.
- [ ] So sánh biểu mẫu, bảng câu hỏi, khảo sát, quan sát và cookie như các cách thu thập dữ liệu.
- [ ] Mô tả các mục đích sử dụng dữ liệu trong thống kê dân số, chăm sóc sức khỏe, tuyển dụng và nghiên cứu khoa học.
- [ ] Vận dụng tiêu chí mục tiêu dự án, quyền riêng tư và đạo đức để chọn cách thu thập dữ liệu phù hợp.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Chuẩn bị dữ liệu là gì và các công đoạn chuẩn bị](./01-chuan-bi-du-lieu-la-gi.md). Hai ý cần nhớ là dữ liệu phải phục vụ một câu hỏi cụ thể, và dữ liệu thu thập được cần được kiểm tra trước khi dùng. **Phân tích dữ liệu** là quá trình biến dữ liệu thành thông tin hỗ trợ quyết định; vì vậy cách dữ liệu được tạo và thu thập có ảnh hưởng đến việc ta có thể kết luận điều gì.

## 4. Thử đoán trước

1. Một lượt xem video trực tuyến có thể tạo ra dữ liệu nào ngoài nội dung video?
2. Nếu muốn biết bệnh nhân cảm thấy thế nào về khám từ xa, nên quan sát hay hỏi trực tiếp? Vì sao?
3. Cookie có phải là chương trình độc hại làm hỏng máy tính không?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu hình thành khắp nơi

Thông tin được ghi nhận có thể xem là một mẩu dữ liệu. Dữ liệu được tạo ra trên khắp thế giới, với khối lượng lớn và tiếp tục tăng. Mỗi phút có hàng triệu tin nhắn và hàng trăm triệu email được gửi; cũng có hàng triệu lượt tìm kiếm trực tuyến và lượt xem video diễn ra. Các con số này được nêu trong tài liệu khóa học của Google để minh họa quy mô và có thể đã cũ; điều quan trọng là các hoạt động số tạo ra lượng dữ liệu rất lớn.

Mạng xã hội và thiết bị di động khiến hàng triệu người có thể đóng góp dữ liệu mỗi ngày. Một bức ảnh kỹ thuật số là một ví dụ đơn giản: ngoài việc thể hiện cảnh vật, tệp ảnh còn chứa các điểm ảnh (**pixels**) và thông tin màu sắc của từng điểm ảnh. Dữ liệu vì thế có thể là nội dung do người dùng tạo, dấu vết của tương tác, hoặc chi tiết kỹ thuật do thiết bị ghi lại.

### 5.2. Thu thập là đưa thông tin vào quy trình sử dụng

**Thu thập dữ liệu** là quá trình tạo lập hoặc ghi nhận dữ liệu bằng cách thu thập thông tin. Người ta có thể hỏi người tham gia, ghi lại một sự kiện, quan sát đối tượng, hoặc thu nhận thông tin từ hoạt động trực tuyến. Cách làm phụ thuộc vào câu hỏi cần trả lời: khảo sát phù hợp khi cần biết ý kiến; quan sát phù hợp khi cần ghi nhận hành vi; cookie có thể ghi lại một số thông tin liên quan đến hoạt động trên web.

Biểu mẫu, bảng câu hỏi và khảo sát được dùng rộng rãi trong nhiều lĩnh vực để thu thập thông tin từ người dùng. Những hình thức này thường đặt câu hỏi theo cấu trúc định trước, giúp tổng hợp câu trả lời. Chúng không tự động đảm bảo câu trả lời chính xác hay đại diện cho mọi người; cách đặt câu hỏi và nhóm được mời tham gia đều ảnh hưởng đến kết quả.

### 5.3. Các bối cảnh thu thập dữ liệu

| Bối cảnh | Cách thu thập | Dữ liệu hỗ trợ việc gì |
|---|---|---|
| Thống kê dân số Hoa Kỳ | Dùng biểu mẫu thu thập thông tin dân số | Hỗ trợ phân bổ vốn cho trường học, bệnh viện và sở cứu hỏa |
| Doanh nghiệp | Thu thập thông tin về doanh nghiệp; khảo sát doanh nghiệp hằng năm | Xác định nhu cầu và cung cấp tài nguyên giúp doanh nghiệp phát triển |
| Chăm sóc sức khỏe | Khảo sát cảm nhận của bệnh nhân, chẳng hạn so sánh khám từ xa với khám trực tiếp | Giúp công ty cải thiện dịch vụ chăm sóc bệnh nhân |
| Phỏng vấn xin việc | Người phỏng vấn thu thập thông tin ứng viên; ứng viên tìm hiểu thông tin công ty | Hỗ trợ quyết định tuyển dụng và đánh giá mức độ phù hợp hai chiều |
| Nghiên cứu khoa học | Quan sát hành vi động vật hoặc nghiên cứu vi khuẩn dưới kính hiển vi | Ghi nhận hiện tượng để nghiên cứu và phân tích |

Ví dụ Cục Thống kê Dân số Hoa Kỳ cho thấy dữ liệu dân số có thể hỗ trợ quyết định phân bổ nguồn lực công. Khảo sát Doanh nghiệp hằng năm nhằm xác định nhu cầu và cung cấp tài nguyên giúp doanh nghiệp phát triển. Trong y tế, khảo sát cảm nhận bệnh nhân về khám từ xa so với khám trực tiếp tạo dữ liệu để cải thiện dịch vụ. Thu thập dữ liệu cũng diễn ra trong tuyển dụng theo hai chiều, và trong nghiên cứu khoa học thông qua quan sát động vật hoặc kính hiển vi.

### 5.4. Cookie là một phương pháp thu thập trực tuyến

**Cookie** là tệp nhỏ được lưu trên máy tính hoặc thiết bị của người dùng, chứa thông tin liên quan đến người dùng hoặc hoạt động trên trang web. Cookie có thể giúp nhà quảng cáo hiểu sở thích và thói quen trực tuyến, chẳng hạn những nội dung người dùng tương tác. Một số cookie có thể được dùng mà không trực tiếp định danh cá nhân, nhưng điều đó không đồng nghĩa mọi dữ liệu cookie đều vô danh hoặc không thể liên kết với người dùng.

```mermaid
flowchart LR
A["Hoạt động của người dùng"] --> B["Thông tin được ghi nhận"]
B --> C["Dữ liệu được thu thập"]
C --> D["Phân tích theo mục tiêu"]
D --> E["Cải thiện quyết định hoặc dịch vụ"]
```

### 5.5. Chọn dữ liệu theo nhu cầu dự án

Dữ liệu phong phú và có thể đến từ nhiều nguồn. Nhà phân tích cần chọn loại dữ liệu phù hợp với từng dự án; chọn đúng dữ liệu giúp phân tích chính xác và phù hợp nhu cầu. Trước khi thu thập, hãy xác định câu hỏi, đối tượng cần hiểu, thông tin tối thiểu cần có và cách dữ liệu sẽ được sử dụng. Rồi chọn phương pháp có khả năng trả lời câu hỏi đó. Việc thu thập phải cân nhắc đạo đức để bảo vệ quyền lợi và quyền riêng tư của cá nhân.

## 6. Giải thích chi tiết

Một dấu vết dữ liệu không tự nói lên toàn bộ câu chuyện. Lượt xem video cho biết có một lượt xem theo cách hệ thống ghi nhận, nhưng không nhất thiết cho biết người xem hiểu hay thích nội dung. Nếu câu hỏi là cảm nhận về chất lượng khám từ xa, khảo sát trực tiếp phù hợp hơn việc chỉ đếm lượt truy cập trang đặt lịch. Phương pháp cần khớp với điều muốn biết.

Biểu mẫu và khảo sát hữu ích khi cần câu trả lời có cấu trúc từ nhiều người. Tuy nhiên, nếu người trả lời hiểu câu hỏi khác nhau, dữ liệu sẽ khó so sánh. Quan sát giúp ghi nhận hành vi, như cách động vật phản ứng trong một điều kiện nghiên cứu, nhưng người quan sát cần xác định trước điều gì sẽ được ghi lại. Cookie có thể hỗ trợ hiểu hành vi trực tuyến, nhưng việc theo dõi có thể tác động đến quyền riêng tư và cần được xử lý có trách nhiệm.

> [!TIP] Mẹo
> Viết câu hỏi phân tích trước khi chọn phương pháp. Nếu không thể nói rõ dữ liệu nào sẽ trả lời câu hỏi, hãy thu hẹp mục tiêu trước khi phát biểu khảo sát hay bật công cụ theo dõi.

> [!WARNING] Quyền riêng tư
> Chỉ thu thập thông tin cần thiết cho mục tiêu đã xác định. Cần xem xét người dùng được thông báo ra sao, ai có thể truy cập dữ liệu và dữ liệu có thể tiết lộ điều gì về một cá nhân.

> [!NOTE] Cách hiểu cookie
> Cookie là tệp nhỏ được lưu trên thiết bị, không phải phần mềm độc hại và cũng không phải chương trình giúp truy cập website. Cookie có thể chứa hoặc hỗ trợ ghi nhận thông tin liên quan đến người dùng và trang web.

Việc dữ liệu có thể dùng để cấp vốn cho trường học, bệnh viện và sở cứu hỏa cho thấy thu thập dữ liệu có hệ quả thực tế. Nếu thông tin dân số thiếu hoặc không phù hợp, quyết định phân bổ nguồn lực có thể không đáp ứng đúng nhu cầu. Tương tự, kết quả khảo sát bệnh nhân hữu ích khi phản ánh đúng trải nghiệm mà dịch vụ muốn cải thiện. Do đó, mục tiêu, chất lượng câu hỏi, cách chọn người tham gia và bảo vệ dữ liệu đều cần được cân nhắc.

## 7. Ví dụ minh họa

Giả sử một hệ thống y tế muốn biết bệnh nhân đánh giá thế nào về khám từ xa so với khám trực tiếp, để cải thiện dịch vụ.

1. **Xác định câu hỏi:** Bệnh nhân cảm nhận hai hình thức khám ra sao? Câu hỏi này hỏi về trải nghiệm, không chỉ về số lượt khám.
2. **Chọn cách thu thập:** Dùng khảo sát ngắn sau buổi khám, với câu hỏi giống nhau cho cả hai hình thức. Cách này thu thập trực tiếp cảm nhận của bệnh nhân và giúp so sánh câu trả lời.
3. **Giới hạn thông tin:** Chỉ hỏi những thông tin cần thiết để hiểu trải nghiệm. Không yêu cầu chi tiết nhận dạng nếu không cần cho mục tiêu.
4. **Diễn giải thận trọng:** So sánh câu trả lời giữa hai nhóm, đồng thời ghi nhận giới hạn như người không trả lời khảo sát. Không kết luận rằng hình thức khám nào tốt hơn cho mọi người chỉ từ một nhóm phản hồi.
5. **Dùng kết quả:** Xác định điểm dịch vụ có thể cải thiện, chẳng hạn quy trình đặt lịch hoặc hướng dẫn trước buổi khám. Đây là cách dữ liệu khảo sát có thể giúp cải thiện dịch vụ chăm sóc bệnh nhân.

## 8. Thực hành

Một thư viện muốn hiểu người đọc cần dịch vụ nào để điều chỉnh giờ mở cửa. Hãy tự đề xuất phương án thu thập dữ liệu.

- [ ] Viết một câu hỏi cụ thể mà thư viện cần trả lời.
- [ ] Chọn biểu mẫu, khảo sát, quan sát hoặc phương pháp phù hợp khác và giải thích lý do.
- [ ] Nêu hai thông tin cần thu thập và một thông tin không cần thu thập.
- [ ] Nêu một cách bảo vệ quyền riêng tư của người tham gia.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Ví dụ minh họa: Câu hỏi là “Bạn thường cần thư viện mở vào khung giờ nào?” Có thể dùng khảo sát ngắn cho người đọc, vì cần hỏi trực tiếp nhu cầu và có thể tổng hợp lựa chọn theo khung giờ. Thu thập khung giờ mong muốn và tần suất sử dụng; không cần hỏi địa chỉ nhà. Có thể cho phép trả lời không nêu tên và chỉ báo cáo kết quả tổng hợp. Phương án khác cũng phù hợp nếu giải thích được cách nó trả lời câu hỏi và bảo vệ người tham gia.</p>
</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu với kết luận** — một lượt xem là dấu vết tương tác; nó không tự chứng minh người xem hài lòng hay đã hiểu.
- **Nhầm cookie với phần mềm độc hại** — cookie là tệp nhỏ lưu trên thiết bị và có thể ghi nhận thông tin; không phải chương trình gây hỏng máy.
- **Nhầm khảo sát với quan sát** — khảo sát hỏi người tham gia về ý kiến hoặc trải nghiệm; quan sát ghi nhận hành vi hay hiện tượng.
- **Nhầm thu thập nhiều với thu thập phù hợp** — lượng dữ liệu lớn không đảm bảo trả lời đúng câu hỏi; cần chọn lọc theo nhu cầu và cân nhắc quyền riêng tư.

## 10. Giải thích bằng lời của bạn

1. Dữ liệu từ một hoạt động trực tuyến có thể được tạo ra và ghi nhận như thế nào?
2. Khi nào biểu mẫu hoặc khảo sát phù hợp hơn quan sát?
3. Cookie là gì và có thể hỗ trợ nhà quảng cáo hiểu điều gì?
4. Vì sao nhà phân tích cần cân nhắc quyền riêng tư trước khi thu thập dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1

Cookie là gì?

A. Phần mềm độc hại có thể làm hỏng máy tính  
B. Đoạn mã luôn định danh chính xác một cá nhân  
C. Tệp nhỏ lưu trên máy tính hoặc thiết bị, chứa thông tin liên quan đến người dùng  
D. Chương trình cho phép người dùng truy cập website  

**Đáp án:** C. **Giải thích:** Cookie là tệp nhỏ được lưu trên thiết bị và chứa thông tin liên quan đến người dùng hoặc hoạt động trên trang web. A nhầm với phần mềm độc hại; B khẳng định quá mức về định danh; D nhầm cookie với trình duyệt hoặc phần mềm truy cập web.

### Câu 2

Một tổ chức muốn biết bệnh nhân cảm nhận thế nào về khám từ xa so với khám trực tiếp. Cách nào phù hợp nhất?

A. Khảo sát bệnh nhân về trải nghiệm của họ  
B. Đếm số lượng thiết bị trong phòng khám  
C. Đọc màu sắc các điểm ảnh trong ảnh quảng cáo  
D. Theo dõi lượt tìm kiếm không liên quan đến dịch vụ  

**Đáp án:** A. **Giải thích:** Khảo sát thu thập trực tiếp cảm nhận cần biết. B, C và D không đo trải nghiệm hai hình thức khám.

### Câu 3

Dữ liệu dân số thu thập bằng biểu mẫu có thể hỗ trợ quyết định nào?

A. Chọn màu sắc cho mọi trang web  
B. Phân bổ vốn cho trường học, bệnh viện và sở cứu hỏa  
C. Xác định nội dung của mọi bức ảnh kỹ thuật số  
D. Thay thế mọi nghiên cứu khoa học  

**Đáp án:** B. **Giải thích:** Thông tin dân số có thể giúp phân bổ nguồn lực công như trường học, bệnh viện và sở cứu hỏa. Các lựa chọn khác không phải mục đích nêu ra.

### Câu 4

Những cách nào dưới đây có thể dùng để thu thập dữ liệu? (chọn nhiều)

A. Biểu mẫu và bảng câu hỏi  
B. Khảo sát  
C. Cookie  
D. Chỉ đoán kết quả mà không ghi nhận thông tin  

**Đáp án:** A, B, C. **Giải thích:** Biểu mẫu, bảng câu hỏi, khảo sát và cookie đều là các cách có thể thu nhận thông tin. D không tạo dữ liệu có căn cứ.

### Câu 5

Một bức ảnh kỹ thuật số có thể chứa dữ liệu về số lượng điểm ảnh và màu sắc từng điểm ảnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các điểm ảnh và thông tin màu sắc của chúng là những chi tiết dữ liệu trong ảnh kỹ thuật số.

### Câu 6

Trong phỏng vấn xin việc, chỉ nhà tuyển dụng mới thu thập thông tin; ứng viên không cần tìm hiểu công ty.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhà tuyển dụng tìm hiểu ứng viên để đưa ra quyết định tuyển dụng; ứng viên cũng có thể tìm hiểu công ty để đánh giá mức độ phù hợp.

### Câu 7

Nêu một lý do nhà phân tích cần cân nhắc đạo đức và quyền riêng tư khi thu thập dữ liệu.

**Đáp án:** Thu thập dữ liệu có thể ghi nhận thông tin về cá nhân và ảnh hưởng đến quyền lợi của họ. Chỉ nên thu thập thông tin cần thiết, đồng thời kiểm soát cách sử dụng và truy cập dữ liệu.

## 12. Tóm tắt kiến thức

- Hoạt động hằng ngày, mạng xã hội và thiết bị di động tạo ra lượng dữ liệu lớn; ảnh số cũng chứa dữ liệu về điểm ảnh và màu sắc.
- Thu thập dữ liệu là ghi nhận thông tin để sử dụng trong phân tích; biểu mẫu, bảng hỏi, khảo sát, quan sát và cookie là những phương pháp có thể dùng.
- Dữ liệu hỗ trợ nhiều mục đích: phân bổ nguồn lực dân số, phát triển doanh nghiệp, cải thiện chăm sóc bệnh nhân, tuyển dụng và nghiên cứu khoa học.
- Cookie là tệp nhỏ lưu trên thiết bị, có thể giúp hiểu sở thích và thói quen trực tuyến; cần xem xét quyền riêng tư khi sử dụng.
- Chọn dữ liệu theo câu hỏi và nhu cầu dự án; dữ liệu phù hợp giúp phân tích chính xác và có ý nghĩa.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Nguồn gốc dữ liệu và cách chọn dữ liệu phù hợp với nhu cầu](./03-nguon-goc-du-lieu-va-chon-du-lieu-phu-hop.md) để phân biệt nguồn dữ liệu và đánh giá dữ liệu nào đáp ứng mục tiêu phân tích.
