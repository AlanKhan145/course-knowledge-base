---
id: "gda-prepare--12"
title: "Bốn loại thiên kiến dữ liệu: lấy mẫu, quan sát, diễn giải, xác nhận"
description: "Nhận diện, so sánh và giảm thiểu bốn dạng thiên kiến thường gặp trong quá trình thu thập và phân tích dữ liệu."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "thien-kien-du-lieu", "chat-luong-du-lieu"]
objectives:
  - "Giải thích đặc điểm của thiên kiến lấy mẫu, quan sát, diễn giải và xác nhận."
  - "So sánh bốn dạng thiên kiến dựa trên nơi chúng có thể xuất hiện trong quy trình dữ liệu."
  - "Nhận diện dạng thiên kiến trong tình huống cụ thể và nêu hệ quả có thể xảy ra."
  - "Đề xuất cách kiểm tra hoặc giảm thiểu thiên kiến trước khi sử dụng dữ liệu."
prerequisites:
  - "Thiên vị trong dữ liệu và thiên lệch lấy mẫu"
assessment: true
---

# Bốn loại thiên kiến dữ liệu: lấy mẫu, quan sát, diễn giải, xác nhận

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt bốn cách thiên kiến có thể len vào dữ liệu: chọn mẫu lệch, quan sát không nhất quán, diễn giải chủ quan và chỉ tìm bằng chứng ủng hộ niềm tin sẵn có. Nhận ra chúng giúp ta đánh giá dữ liệu thận trọng hơn và tránh đưa ra kết luận thiếu chính xác.

## 1. Tổng quan

Thiên kiến có thể xuất hiện từ lúc chọn người tham gia cho đến lúc phân tích kết quả. Một bộ dữ liệu có nhiều dòng vẫn có thể thiếu đại diện, còn cùng một dữ kiện có thể được quan sát hoặc diễn giải khác nhau. Trong bài này, ta tập trung vào thiên kiến lấy mẫu, quan sát, diễn giải và xác nhận. Đây là phần tiếp nối bài [Thiên vị trong dữ liệu và thiên lệch lấy mẫu](./02-thien-vi-trong-du-lieu-va-thien-lech-lay-mau.md), đồng thời chuẩn bị cho việc đánh giá nguồn dữ liệu ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích đặc điểm của thiên kiến lấy mẫu, quan sát, diễn giải và xác nhận.
- [ ] So sánh bốn dạng thiên kiến dựa trên nơi chúng có thể xuất hiện trong quy trình dữ liệu.
- [ ] Nhận diện dạng thiên kiến trong tình huống cụ thể và nêu hệ quả có thể xảy ra.
- [ ] Đề xuất cách kiểm tra hoặc giảm thiểu thiên kiến trước khi sử dụng dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Thiên vị trong dữ liệu và thiên lệch lấy mẫu](./02-thien-vi-trong-du-lieu-va-thien-lech-lay-mau.md), giới thiệu việc dữ liệu có thể bị ảnh hưởng bởi cách lấy mẫu. Hãy nhớ hai ý: quần thể là toàn bộ nhóm ta muốn tìm hiểu; mẫu là phần được chọn để quan sát. Mẫu hữu ích khi phản ánh đủ những đặc điểm quan trọng của quần thể.

## 4. Thử đoán trước

1. Nếu khảo sát người đi làm chỉ hỏi người đi bộ trên vỉa hè, nhóm nào có thể bị bỏ sót?
2. Hai người ghi nhận cùng một hiện tượng nhưng khác nhau: vấn đề nằm ở mẫu hay ở cách quan sát?
3. Một nhà phân tích chỉ tìm số liệu ủng hộ giả thuyết của mình. Dạng thiên kiến nào có thể xuất hiện?

## 5. Kiến thức cốt lõi

### 5.1. Thiên kiến lấy mẫu

**Sampling bias** (thiên kiến lấy mẫu) xảy ra khi mẫu không đại diện cho toàn bộ quần thể cần nghiên cứu. Nếu một số nhóm có khả năng được đưa vào mẫu thấp hơn đáng kể, kết quả thu được có thể không phản ánh họ.

Ví dụ, khảo sát về người đi làm nhưng chỉ hỏi người đang đi bộ trên vỉa hè sẽ thiếu người đi xe đạp, lái xe hoặc đi tàu điện ngầm. Kết luận về thói quen đi lại khi đó dễ nghiêng về người đi bộ. Một cách giảm rủi ro là thu thập dữ liệu qua nhiều nguồn hoặc phương thức, đồng thời kiểm tra xem các nhóm liên quan có được đại diện hay không.

### 5.2. Thiên kiến quan sát

**Observer bias** (thiên kiến quan sát) còn được gọi là thiên kiến nghiên cứu hoặc thiên kiến thí nghiệm. Nó xuất hiện khi người quan sát có thể nhận thấy hoặc ghi nhận cùng một sự việc theo những cách khác nhau.

Hai nhà khoa học có thể nhìn cùng mẫu vật dưới kính hiển vi nhưng chú ý đến những đặc điểm khác nhau. Khi đo huyết áp bằng tay, thao tác đo và cách đọc kết quả cũng có thể tạo khác biệt. Nếu bác sĩ thường xuyên làm tròn kết quả lên hoặc xuống, một số tình trạng có thể bị bỏ sót và dữ liệu trở nên thiếu chính xác.

### 5.3. Thiên kiến diễn giải

**Interpretation bias** (thiên kiến diễn giải) là xu hướng hiểu những tình huống mơ hồ theo chiều hướng tích cực hoặc tiêu cực. Kinh nghiệm và bối cảnh của mỗi người ảnh hưởng đến cách họ hiểu thông tin.

Chẳng hạn, một người nhận tin nhắn ngắn từ sếp và cho rằng sếp đang tức giận; đồng nghiệp khác lại thấy giọng điệu bình tĩnh, thẳng thắn. Nếu nhà phân tích đưa cách hiểu chủ quan ấy vào mã hóa hoặc phân loại dữ liệu, kết quả phân tích có thể mang thiên kiến.

### 5.4. Thiên kiến xác nhận

**Confirmation bias** (thiên kiến xác nhận) là xu hướng tìm kiếm hoặc diễn giải thông tin theo cách củng cố niềm tin đã có. Một người có thể chỉ đọc tin từ các trang có quan điểm giống mình hoặc chỉ trao đổi với người cùng suy nghĩ.

Trong phân tích dữ liệu, điều này có thể thể hiện qua việc chỉ chọn các kết quả thuận với giả thuyết và bỏ qua bằng chứng trái chiều. Khi góc nhìn khác bị gạt đi, người phân tích có thể hiểu sai vấn đề hoặc cố định vào một cách nhìn.

### 5.5. So sánh bốn dạng thiên kiến

| Dạng thiên kiến | Điểm dễ phát sinh | Dấu hiệu thường gặp | Hệ quả có thể có |
|---|---|---|---|
| Lấy mẫu | Chọn dữ liệu hoặc người tham gia | Một số nhóm ít hoặc không xuất hiện | Mẫu không đại diện cho quần thể |
| Quan sát | Ghi nhận hoặc đo lường | Người quan sát ghi khác nhau; phép đo không nhất quán | Bỏ sót hiện tượng hoặc dữ liệu không chính xác |
| Diễn giải | Gán nghĩa cho tình huống mơ hồ | Kinh nghiệm cá nhân chi phối cách hiểu | Phân loại và kết luận chủ quan |
| Xác nhận | Tìm, chọn hoặc xem xét bằng chứng | Chỉ chú ý dữ liệu ủng hộ niềm tin sẵn có | Bỏ qua quan điểm trái chiều, kết luận lệch |

### 5.6. Tác động và nguyên tắc kiểm tra

Cả bốn dạng đều có đặc điểm riêng, nhưng đều có thể ảnh hưởng đến cách thu thập và phân tích dữ liệu. Trước khi dùng dữ liệu, cần kiểm tra tính chính xác và độ tin cậy của dữ liệu, xem xét cách nó được thu thập, ghi nhận và diễn giải. Tránh thiên kiến giúp bảo vệ chất lượng phân tích; điều đó không có nghĩa là có thể loại bỏ hoàn toàn mọi phán đoán của con người.

## 6. Giải thích chi tiết

Bốn dạng thiên kiến khác nhau ở nơi chúng tác động. Thiên kiến lấy mẫu liên quan đến **ai hoặc điều gì được đưa vào dữ liệu**. Thiên kiến quan sát liên quan đến **cách sự việc được ghi nhận hoặc đo**. Thiên kiến diễn giải liên quan đến **ý nghĩa ta gán cho thông tin mơ hồ**. Thiên kiến xác nhận liên quan đến **bằng chứng ta tìm kiếm, ưu tiên hoặc bỏ qua**.

Một sai lệch ban đầu có thể truyền qua các bước sau. Nếu nhóm đi tàu điện ngầm ít xuất hiện trong khảo sát, nhà phân tích không thể khắc phục sự thiếu vắng đó chỉ bằng cách vẽ biểu đồ đẹp hơn. Nếu người thu thập dữ liệu đọc kết quả đo không nhất quán, việc tính trung bình chính xác về mặt số học cũng không làm cho dữ liệu đầu vào đáng tin hơn. Vì vậy, cần xem xét cả cách tạo dữ liệu lẫn cách phân tích.

> [!TIP] Mẹo phân biệt
> Hãy hỏi lần lượt: “Ai bị thiếu?” để kiểm tra lấy mẫu; “Ghi nhận có nhất quán không?” để kiểm tra quan sát; “Có nhiều cách hiểu không?” để kiểm tra diễn giải; và “Ta đang tìm cả bằng chứng trái chiều chứ?” để kiểm tra xác nhận.

Thiên kiến có thể chồng lấp. Ví dụ, một khảo sát trực tuyến có thể loại trừ người ít truy cập Internet (lấy mẫu), trong khi câu hỏi mơ hồ khiến người trả lời hiểu khác nhau (diễn giải). Gọi đúng tên vấn đề là bước đầu; sau đó cần xác định nguyên nhân cụ thể và giới hạn của dữ liệu.

> [!WARNING] Cảnh báo
> Nhiều quan sát không tự động bảo đảm mẫu đại diện hay phép đo chính xác. Số lượng lớn không sửa được việc thiếu một nhóm quan trọng hoặc ghi nhận có hệ thống theo một chiều.

> [!NOTE] Ghi chú
> Thiên kiến quan sát cũng được gọi là thiên kiến nghiên cứu hoặc thiên kiến thí nghiệm. “Thiên kiến người xem” và “thiên kiến nhận thức” không phải các tên gọi tương đương trong cách phân loại đang dùng ở đây.

## 7. Ví dụ minh họa

Giả sử một cơ quan muốn hiểu thời gian đi làm hằng ngày của cư dân trong thành phố. Nhóm khảo sát đứng trên một vỉa hè vào buổi sáng và phỏng vấn người đi bộ.

1. **Kiểm tra mẫu:** Người đi xe đạp, lái ô tô hoặc đi tàu điện ngầm không được hỏi. Đây là thiên kiến lấy mẫu vì mẫu chỉ gồm một phần người đi làm và có thể không đại diện cho quần thể.
2. **Kiểm tra phép ghi nhận:** Nếu người phỏng vấn tự ước lượng thời gian đi lại thay vì dùng cùng một câu hỏi và đơn vị, họ có thể ghi câu trả lời không nhất quán. Đây là rủi ro thiên kiến quan sát.
3. **Kiểm tra cách hiểu:** Câu hỏi “Bạn mất nhiều thời gian đi làm không?” có thể được mỗi người hiểu chữ “nhiều” khác nhau. Câu trả lời vì thế chịu ảnh hưởng của diễn giải chủ quan.
4. **Kiểm tra giả thuyết:** Nếu nhóm tin rằng phần lớn cư dân đi bộ và chỉ giữ những câu trả lời phù hợp niềm tin đó, họ có thể đang mắc thiên kiến xác nhận.
5. **Cải thiện:** Thu thập qua nhiều phương thức hoặc địa điểm, hỏi bằng câu cụ thể, dùng cách ghi thống nhất, và xem xét cả kết quả trái với dự đoán ban đầu. Sau đó mô tả rõ nhóm nào còn có thể bị thiếu.

Mỗi bước xử lý một nguồn sai lệch khác nhau. Mở rộng cách thu thập giúp mẫu đa dạng hơn nhưng vẫn cần câu hỏi rõ ràng và cách phân tích công bằng.

## 8. Thực hành

Một nhóm nghiên cứu muốn tìm hiểu mức độ hài lòng với dịch vụ thư viện. Họ hỏi khách ngay tại quầy mượn sách vào buổi trưa. Nhân viên ghi câu trả lời theo cảm nhận, rồi trưởng nhóm chỉ đưa vào báo cáo các nhận xét tích cực vì tin rằng dịch vụ đang hoạt động tốt.

Hãy tự làm:

- [ ] Nêu dạng thiên kiến có thể xuất hiện do chỉ hỏi tại quầy vào buổi trưa.
- [ ] Nêu một rủi ro trong cách nhân viên ghi câu trả lời.
- [ ] Giải thích vì sao chọn nhận xét tích cực để báo cáo có thể là thiên kiến xác nhận.
- [ ] Đề xuất một điều chỉnh cho cách chọn người, một điều chỉnh cho cách ghi nhận và một điều chỉnh cho việc xem xét kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Chỉ hỏi tại một địa điểm và khung giờ có thể tạo thiên kiến lấy mẫu: người đến vào thời điểm khác hoặc sử dụng dịch vụ theo cách khác không được đại diện.
- “Ghi theo cảm nhận” có thể tạo thiên kiến quan sát vì nhân viên khác nhau có thể ghi cùng câu trả lời theo cách khác nhau. Có thể dùng câu hỏi chuẩn và quy tắc mã hóa chung.
- Chỉ chọn nhận xét tích cực để báo cáo là thiên kiến xác nhận: nhóm ưu tiên bằng chứng củng cố niềm tin và bỏ qua thông tin trái chiều.
- Có thể hỏi người dùng ở nhiều khung giờ và kênh; dùng biểu mẫu với câu hỏi và lựa chọn nhất quán; phân tích cả phản hồi tích cực lẫn tiêu cực, đồng thời ghi rõ giới hạn của mẫu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thiên kiến lấy mẫu với thiên kiến quan sát** — lấy mẫu là vấn đề nhóm nào được đưa vào; quan sát là vấn đề cách ghi nhận hoặc đo lường.
- **Nhầm thiên kiến quan sát với thiên kiến diễn giải** — quan sát tập trung vào nhận biết và ghi lại sự việc; diễn giải tập trung vào ý nghĩa gán cho thông tin mơ hồ.
- **Nhầm thiên kiến diễn giải với thiên kiến xác nhận** — diễn giải là cách hiểu một tình huống; xác nhận là xu hướng tìm hoặc ưu tiên thông tin củng cố niềm tin có sẵn.
- **Cho rằng thu thập từ nhiều nguồn tự động xóa mọi thiên kiến** — nhiều nguồn có thể cải thiện độ bao phủ, nhưng cách đo, câu hỏi và cách phân tích vẫn cần được kiểm tra.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích thiên kiến lấy mẫu bằng một tình huống và nêu nhóm nào có thể bị thiếu.
2. Hãy mô tả cách hai người có thể quan sát cùng sự việc nhưng ghi nhận khác nhau.
3. Hãy phân biệt việc diễn giải tình huống mơ hồ với việc tìm bằng chứng xác nhận niềm tin.
4. Hãy nêu các bước bạn sẽ làm để kiểm tra một bộ dữ liệu trước khi phân tích.

## 11. Câu hỏi ôn tập

### Câu 1

Thiên kiến lấy mẫu xảy ra trong trường hợp nào?

A. Mẫu không đại diện cho toàn bộ quần thể  
B. Người ghi dữ liệu làm tròn các phép đo  
C. Nhà phân tích hiểu một tin nhắn theo chiều hướng tiêu cực  
D. Người đọc chỉ tìm bài viết ủng hộ niềm tin của mình  

**Đáp án:** A. **Giải thích:** Thiên kiến lấy mẫu là khi mẫu không đại diện cho quần thể. B là vấn đề đo hoặc ghi nhận; C là diễn giải; D là xác nhận.

### Câu 2

Hai nhà khoa học nhìn cùng một mẫu vật dưới kính hiển vi nhưng ghi nhận những đặc điểm khác nhau. Tình huống này minh họa rõ nhất điều gì?

A. Thiên kiến lấy mẫu  
B. Thiên kiến quan sát  
C. Thiên kiến xác nhận  
D. Thiên kiến diễn giải  

**Đáp án:** B. **Giải thích:** Người quan sát có thể ghi nhận cùng sự việc theo cách khác nhau. A liên quan đến thành phần mẫu; C đến bằng chứng củng cố niềm tin; D đến cách hiểu tình huống mơ hồ.

### Câu 3

Một người nhận tin nhắn ngắn từ sếp và cho rằng sếp tức giận, trong khi đồng nghiệp hiểu đó là giọng điệu bình tĩnh, thẳng thắn. Dạng thiên kiến nào được minh họa?

A. Thiên kiến xác nhận  
B. Thiên kiến lấy mẫu  
C. Thiên kiến diễn giải  
D. Thiên kiến quan sát  

**Đáp án:** C. **Giải thích:** Cùng thông tin mơ hồ được hiểu khác nhau do kinh nghiệm và bối cảnh. Các lựa chọn còn lại không mô tả việc gán nghĩa khác nhau cho tình huống.

### Câu 4

Thuật ngữ nào mô tả xu hướng tìm kiếm hoặc diễn giải thông tin theo cách xác nhận niềm tin đã có sẵn?

A. Thiên kiến diễn giải  
B. Thiên kiến quan sát  
C. Thiên kiến xác nhận  
D. Thiên kiến lấy mẫu  

**Đáp án:** C. **Giải thích:** Thiên kiến xác nhận là xu hướng ưu tiên thông tin củng cố niềm tin sẵn có. A liên quan đến cách hiểu tình huống; B đến quan sát; D đến tính đại diện của mẫu.

### Câu 5

Các thuật ngữ nào cũng được dùng để mô tả thiên kiến quan sát? (Chọn nhiều.)

A. Thiên kiến nghiên cứu  
B. Thiên kiến người xem  
C. Thiên kiến nhận thức  
D. Thiên kiến thí nghiệm  

**Đáp án:** A, D. **Giải thích:** Thiên kiến quan sát còn được gọi là thiên kiến nghiên cứu hoặc thiên kiến thí nghiệm. “Thiên kiến người xem” và “thiên kiến nhận thức” không phải tên gọi tương đương ở đây.

### Câu 6

Đúng hay sai: Nếu khảo sát có rất nhiều câu trả lời thì mẫu chắc chắn đại diện cho toàn bộ quần thể.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Số lượng lớn không bảo đảm mẫu đại diện. Cần xem ai được chọn và nhóm nào có thể bị thiếu.

### Câu 7

Một nhóm chỉ đưa vào báo cáo các kết quả thuận với giả thuyết ban đầu. Hãy gọi tên dạng thiên kiến và nêu một việc nhóm có thể làm để giảm rủi ro.

**Đáp án:** Đây là thiên kiến xác nhận. Nhóm nên chủ động xem xét cả kết quả trái với giả thuyết, dùng tiêu chí phân tích nhất quán và giải thích rõ cách chọn bằng chứng.

## 12. Tóm tắt kiến thức

- Thiên kiến lấy mẫu xảy ra khi mẫu không đại diện cho quần thể; nhiều nhóm liên quan có thể bị bỏ sót.
- Thiên kiến quan sát xuất hiện khi người khác nhau quan sát, đo hoặc ghi nhận cùng sự việc không nhất quán; còn gọi là thiên kiến nghiên cứu hoặc thiên kiến thí nghiệm.
- Thiên kiến diễn giải là xu hướng hiểu tình huống mơ hồ theo chiều hướng tích cực hoặc tiêu cực.
- Thiên kiến xác nhận là xu hướng tìm hoặc diễn giải thông tin để củng cố niềm tin có sẵn.
- Cần kiểm tra độ chính xác và độ tin cậy của dữ liệu, cách thu thập, ghi nhận và phân tích trước khi sử dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Tiêu chí ROCCC: đánh giá nguồn dữ liệu tốt và xấu](./04-tieu-chi-roccc-danh-gia-nguon-du-lieu.md) để có một khung đánh giá mức độ phù hợp và đáng tin cậy của nguồn dữ liệu.
