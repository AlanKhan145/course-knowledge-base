---
id: "gda-process--07"
title: "Dữ liệu mở để thử nghiệm và các định dạng CSV, JSON, SQLite, BigQuery"
description: "Giải thích cách tìm dữ liệu mở để khám phá và cách chọn giữa CSV, JSON, SQLite, BigQuery theo cấu trúc và quy mô dữ liệu."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu-mo", "dinh-dang-du-lieu"]
objectives:
  - "Giải thích khi nào dữ liệu mở hoặc công khai hữu ích cho một nhu cầu phân tích."
  - "So sánh CSV, JSON, SQLite và BigQuery theo cấu trúc và cách sử dụng."
  - "Nhận diện bộ dữ liệu mẫu và giấy phép được nêu trong tài liệu khóa học."
  - "Chọn định dạng phù hợp cho một tình huống phân tích đơn giản."
prerequisites:
  - "Năng lực thống kê và kiểm định giả thuyết"
assessment: true
---

# Dữ liệu mở để thử nghiệm và các định dạng CSV, JSON, SQLite, BigQuery

> [!SUMMARY] Tóm tắt nhanh
> Khi dữ liệu nội bộ chưa đủ hoặc câu hỏi nằm ngoài phạm vi kinh doanh, dữ liệu mở có thể giúp nhà phân tích thực hành và khám phá. Hiểu cấu trúc của CSV, JSON, SQLite và BigQuery giúp chọn cách đọc và truy vấn dữ liệu phù hợp.

## 1. Tổng quan

Các tổ chức lớn thường có quyền truy cập vào nhiều nguồn dữ liệu nội bộ, nhưng một nhà phân tích vẫn có thể cần dữ liệu ngoài tổ chức để trả lời một câu hỏi cụ thể. Dữ liệu mở và dữ liệu công khai là những nguồn có thể giúp khảo sát vấn đề hoặc luyện tập. Dữ liệu có thể được lưu theo nhiều định dạng, từ bảng đơn giản đến dữ liệu phân cấp và cơ sở dữ liệu. Bài này nằm sau phần thống kê và kiểm định giả thuyết; trọng tâm là tìm dữ liệu để thử nghiệm và nhận biết cách các định dạng phổ biến tổ chức dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích khi nào dữ liệu mở hoặc công khai hữu ích cho một nhu cầu phân tích.
- [ ] So sánh CSV, JSON, SQLite và BigQuery theo cấu trúc và cách sử dụng.
- [ ] Nhận diện bộ dữ liệu mẫu và giấy phép được nêu trong tài liệu khóa học.
- [ ] Chọn định dạng phù hợp cho một tình huống phân tích đơn giản.

## 3. Kiến thức cần chuẩn bị

Đọc [Năng lực thống kê và kiểm định giả thuyết](./06-nang-luc-thong-ke-va-kiem-dinh-gia-thuyet.md) trước để nhớ rằng một kết quả phân tích cần được diễn giải dựa trên câu hỏi, dữ liệu và giới hạn của phương pháp. Hai khái niệm cần nhớ:

- **Dữ liệu nội bộ** là dữ liệu tổ chức thu thập hoặc quản lý trong hoạt động của mình.
- **Dữ liệu bên ngoài** đến từ bên ngoài tổ chức. Dữ liệu mở hoặc công khai có thể thuộc nhóm này, nhưng khả năng truy cập và điều kiện sử dụng có thể khác nhau.

## 4. Thử đoán trước

1. Nếu một phòng khám chưa có đủ dữ liệu tự thu thập để khảo sát một câu hỏi, họ có thể tìm thêm dữ liệu ở đâu?
2. Định dạng nào thường phù hợp với bảng có hàng và cột: CSV hay JSON?
3. Một tập dữ liệu nhiều năm có thể được lưu trong cơ sở dữ liệu SQLite để làm gì?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu mở và dữ liệu công khai

**Dữ liệu mở** (open data) thường được cung cấp để mọi người có thể truy cập, sử dụng và chia sẻ theo điều kiện của giấy phép. **Dữ liệu công khai** (public data) là dữ liệu có thể truy cập công khai; việc công khai không tự động có nghĩa là dữ liệu được tái sử dụng tùy ý. Hãy kiểm tra giấy phép, quyền riêng tư, điều khoản và chất lượng trước khi phân tích.

Khi cần dữ liệu cho nhu cầu cụ thể hoặc nằm ngoài phạm vi hoạt động kinh doanh, dữ liệu mở hoặc công khai có thể là nguồn tài nguyên hữu ích. Có bài viết trên Medium phân biệt dữ liệu mở và dữ liệu công khai; điều quan trọng trong thực hành là xem xét cả quyền truy cập lẫn quyền sử dụng.

Các tổ chức lớn thường có nhiều nguồn dữ liệu nội bộ. Tuy vậy, dữ liệu bên ngoài có thể giúp thử nghiệm một ý tưởng, đối chiếu bối cảnh hoặc thực hành với chủ đề mà tổ chức chưa thu thập đủ dữ liệu.

### 5.2. Bốn định dạng thường gặp

**CSV** (comma-separated values, các giá trị ngăn cách bằng dấu phẩy) là định dạng văn bản đơn giản để biểu diễn dữ liệu dạng bảng. Mỗi dòng thường tương ứng một bản ghi, các trường được phân cách bằng dấu phẩy. CSV dễ mở trong bảng tính và được sử dụng rộng rãi.

**JSON** (JavaScript Object Notation, ký hiệu đối tượng JavaScript) biểu diễn dữ liệu bằng các đối tượng và mảng có thể lồng nhau. Cấu trúc phân cấp của JSON phù hợp với ứng dụng web và API, nơi một bản ghi có thể chứa các nhóm thông tin hoặc danh sách con.

**SQLite** là một hệ quản trị cơ sở dữ liệu nhẹ. Cơ sở dữ liệu SQLite thường nằm trong một tệp, có thể lưu nhiều bảng và được truy vấn mà không cần một máy chủ cơ sở dữ liệu đầy đủ. Nó phù hợp để làm việc với bộ dữ liệu lớn hơn khả năng xử lý thuận tiện của một bảng tính đơn lẻ, tùy tài nguyên máy và cấu trúc dữ liệu.

**BigQuery** là kho dữ liệu dựa trên đám mây của Google Cloud. Người dùng có thể truy vấn các bộ dữ liệu lớn bằng SQL; đây là lựa chọn hữu ích khi cần mở rộng phân tích hoặc tích hợp với dịch vụ Google Cloud.

| Định dạng | Cách tổ chức thường thấy | Thích hợp khi |
|---|---|---|
| CSV | Hàng và cột trong văn bản | Cần trao đổi hoặc mở dữ liệu bảng đơn giản |
| JSON | Đối tượng, mảng và cấu trúc lồng nhau | Dữ liệu từ ứng dụng web hoặc API có cấu trúc phân cấp |
| SQLite | Các bảng trong một cơ sở dữ liệu nhẹ | Muốn lưu và truy vấn dữ liệu cục bộ mà không cần máy chủ |
| BigQuery | Bảng được lưu trên nền tảng đám mây | Cần truy vấn tập dữ liệu lớn hoặc dùng dịch vụ Google Cloud |

### 5.3. Bộ dữ liệu mẫu và giấy phép

Các ví dụ dưới đây minh họa nhiều chủ đề và định dạng. Thông tin giấy phép và người cung cấp được ghi theo tài liệu khóa học:

- **Khách hàng thẻ tín dụng**: bộ dữ liệu CSV gồm 10.000 khách hàng thẻ tín dụng, có thông tin như tuổi, lương, tình trạng hôn nhân, hạn mức thẻ tín dụng và phân loại thẻ. Giấy phép: CC0: Miền công cộng, do Sakshi Goyal cung cấp.
- **Video thịnh hành trên YouTube**: bộ dữ liệu JSON có thông tin chi tiết về các video thịnh hành trên YouTube. Giấy phép: CC0: Miền công cộng, do Mitchell J cung cấp.
- **Cháy rừng Hoa Kỳ**: bộ dữ liệu SQLite gồm 24 năm dữ liệu về các vụ cháy rừng ở Hoa Kỳ. Giấy phép: CC0: Miền công cộng, do Rachael Tatman cung cấp.
- **Mẫu Google Analytics 360**: dữ liệu Google Analytics cho Cửa hàng Google Merchandise, có sẵn trên Google BigQuery. Giấy phép: CC0: Miền công cộng, do Google BigQuery cung cấp.

**Kaggle** là một nền tảng chia sẻ dữ liệu đáng chú ý, có nhiều bộ dữ liệu ở nhiều định dạng, chẳng hạn CSV. Khi sử dụng bất kỳ bộ dữ liệu nào, cần xác minh giấy phép và điều kiện cụ thể của chính bộ dữ liệu.

## 6. Giải thích chi tiết

### Chọn dữ liệu bên ngoài theo câu hỏi

Bắt đầu bằng việc xác định câu hỏi, đơn vị quan sát và thông tin còn thiếu. Sau đó hãy xem liệu dữ liệu bên ngoài đo lường cùng khái niệm, cùng nhóm đối tượng và khoảng thời gian có liên quan hay không. Một bộ dữ liệu dễ tải xuống nhưng không khớp câu hỏi có thể dẫn đến kết luận sai.

Giả sử một nhóm muốn tìm hiểu xu hướng sử dụng phương tiện công cộng ở một thành phố nhưng chưa thu thập dữ liệu. Dữ liệu mở về lượt đi xe có thể giúp nhóm khám phá câu hỏi ban đầu. Tuy nhiên, nếu dữ liệu chỉ bao gồm một tuyến hoặc một giai đoạn ngắn, nhóm phải giới hạn kết luận vào phạm vi được quan sát.

> [!TIP] Kiểm tra trước
> Trước khi dùng dữ liệu bên ngoài, ghi lại ai đã thu thập dữ liệu, đối tượng nào được bao phủ, dữ liệu được cập nhật khi nào và giấy phép cho phép làm gì.

### Định dạng phản ánh cấu trúc

CSV tiện khi dữ liệu vốn là bảng phẳng: mỗi hàng có các cột tương tự nhau. Dấu phẩy trong nội dung văn bản, dấu ngoặc kép, mã hóa ký tự hoặc quy ước ngày tháng có thể gây lỗi khi nhập. Cần kiểm tra tiêu đề cột, số trường mỗi hàng và cách xử lý giá trị thiếu.

JSON có thể giữ cấu trúc lồng nhau tốt hơn, nhưng không phải lúc nào cũng chuyển thẳng thành bảng. Có thể cần tách mảng, làm phẳng cấu trúc hoặc chọn các trường cần thiết. SQLite chứa các bảng và mối liên hệ trong cơ sở dữ liệu; người dùng thường truy vấn thay vì mở như một tệp CSV. BigQuery có thể xử lý dữ liệu quy mô lớn trên đám mây, nhưng cần quan tâm đến quyền truy cập, cấu hình dự án và chi phí dịch vụ theo điều kiện áp dụng.

> [!WARNING] Đừng suy rộng
> Dữ liệu mở không mặc nhiên đại diện cho toàn bộ quần thể. Dữ liệu quan sát được có thể thiếu nhóm người, địa điểm hoặc thời gian. Việc có dữ liệu không đồng nghĩa dữ liệu đủ phù hợp để dự đoán hay ra quyết định.

### Dùng dữ liệu thử nghiệm một cách thận trọng

Tài liệu khóa học nêu tình huống phòng khám muốn dự đoán chống chỉ định của một loại vaccine nhưng chưa có đủ dữ liệu tự thu thập. Phòng khám có thể dùng dữ liệu mở từ thử nghiệm vaccine, lọc các hồ sơ bệnh nhân tương tự, rồi ước tính số trường hợp chống chỉ định. Đây là ý tưởng sử dụng dữ liệu ngoài để bổ sung bằng chứng ban đầu, không phải bảo đảm dự đoán chính xác cho bệnh nhân của phòng khám.

Việc chọn “hồ sơ tương tự” cần được xác định rõ. Các đặc điểm liên quan có thể gồm độ tuổi, tình trạng sức khỏe hoặc tiêu chí đủ điều kiện, nhưng phân tích y tế cần chuyên gia và thiết kế phù hợp. Nếu quần thể thử nghiệm khác với bệnh nhân mục tiêu, ước tính có thể sai lệch. Không nên coi một mẫu thuận tiện là bằng chứng chắc chắn hay thay thế hướng dẫn chuyên môn.

> [!NOTE] Giấy phép và riêng tư
> CC0 được ghi cho các bộ dữ liệu mẫu trong tài liệu khóa học. Với một dữ liệu thực tế khác, hãy kiểm tra trang giấy phép của chính bộ dữ liệu và loại bỏ thông tin nhận dạng cá nhân khi không cần thiết.

## 7. Ví dụ minh họa

Giả sử một nhà phân tích muốn luyện tập bằng dữ liệu về video thịnh hành trên YouTube. Họ tìm thấy bộ dữ liệu mẫu JSON được ghi là CC0: Miền công cộng, do Mitchell J cung cấp. Các bước suy nghĩ:

1. **Xác định câu hỏi**: nhà phân tích muốn đếm số video theo danh mục. Câu hỏi này cần trường danh mục và mỗi video là một đơn vị quan sát.
2. **Kiểm tra định dạng**: dữ liệu là JSON, phù hợp nếu mỗi video có nhiều thuộc tính hoặc cấu trúc lồng nhau. Không nên mặc định tệp đã là bảng phẳng.
3. **Kiểm tra giấy phép và phạm vi**: tài liệu khóa học ghi giấy phép CC0 và người cung cấp. Nhà phân tích vẫn cần đọc mô tả dữ liệu, xác định thời gian và phạm vi các video được đưa vào.
4. **Chuẩn bị trường cần thiết**: tìm đường dẫn đến trường danh mục trong mỗi đối tượng. Nếu danh mục nằm trong cấu trúc lồng nhau, trích xuất nó thành một cột.
5. **Tổng hợp và diễn giải**: đếm số bản ghi theo danh mục. Kết quả chỉ mô tả tập dữ liệu đã có; không tự động đại diện cho tất cả video YouTube hoặc mọi thời điểm.

Lý do chọn JSON ở đây là dữ liệu vốn được cung cấp theo định dạng này và có thể chứa các thuộc tính có cấu trúc. Nếu mục tiêu chỉ là trao đổi một bảng đã làm phẳng, có thể chuyển các trường cần thiết sang CSV sau khi kiểm tra dữ liệu.

## 8. Thực hành

Bạn cần chọn định dạng để thử nghiệm bốn tình huống: dữ liệu khách hàng dạng bảng; dữ liệu ứng dụng web có danh sách lồng nhau; nhiều năm dữ liệu cháy rừng muốn lưu và truy vấn cục bộ; dữ liệu Google Analytics của cửa hàng trên kho dữ liệu đám mây.

- [ ] Ghép CSV, JSON, SQLite và BigQuery với bốn tình huống.
- [ ] Nêu một giới hạn cần kiểm tra trước khi kết luận từ dữ liệu mở.
- [ ] Ghi lại giấy phép được nêu cho từng bộ dữ liệu mẫu tương ứng.
- [ ] Giải thích vì sao dữ liệu công khai không nhất thiết đồng nghĩa với quyền tái sử dụng không giới hạn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Dữ liệu khách hàng dạng bảng: CSV; ví dụ mẫu có tuổi, lương, tình trạng hôn nhân, hạn mức và phân loại thẻ. Giấy phép được ghi là CC0: Miền công cộng, do Sakshi Goyal cung cấp.
- Ứng dụng web có dữ liệu lồng nhau: JSON; ví dụ là video thịnh hành trên YouTube, giấy phép CC0: Miền công cộng, do Mitchell J cung cấp.
- Nhiều năm dữ liệu cháy rừng cần truy vấn cục bộ: SQLite; bộ mẫu có 24 năm dữ liệu cháy rừng ở Hoa Kỳ, giấy phép CC0: Miền công cộng, do Rachael Tatman cung cấp.
- Google Analytics của cửa hàng trên kho đám mây: BigQuery; ví dụ Google Analytics cho Cửa hàng Google Merchandise, giấy phép CC0: Miền công cộng, do Google BigQuery cung cấp.
- Cần kiểm tra phạm vi, thời gian, cách thu thập, tính đại diện, chất lượng, quyền riêng tư và giấy phép. Dữ liệu công khai có thể truy cập được nhưng điều khoản sử dụng vẫn cần được xem xét.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu mở với mọi dữ liệu truy cập được** — dữ liệu công khai có thể có điều kiện sử dụng; đọc giấy phép trước khi sao chép hoặc chia sẻ.
- **Nhầm CSV với cơ sở dữ liệu** — CSV thường biểu diễn một bảng trong văn bản; SQLite có thể chứa nhiều bảng và hỗ trợ truy vấn.
- **Nhầm JSON với bảng phẳng** — JSON có thể lồng đối tượng và danh sách; cần hiểu cấu trúc trước khi chuyển thành hàng và cột.
- **Nhầm BigQuery với một tệp cục bộ** — BigQuery là kho dữ liệu đám mây; cần tài khoản, quyền truy cập và cấu hình phù hợp.

## 10. Giải thích bằng lời của bạn

1. Viết một câu giải thích khác biệt thực hành giữa dữ liệu mở và dữ liệu công khai.
2. Mô tả trường hợp phù hợp để dùng CSV và một trường hợp phù hợp để dùng JSON.
3. Giải thích SQLite và BigQuery khác nhau thế nào về nơi lưu trữ và cách sử dụng.
4. Nêu vì sao dữ liệu từ thử nghiệm vaccine cần được đối chiếu với nhóm bệnh nhân mục tiêu trước khi dùng để ước tính.

## 11. Câu hỏi ôn tập

### Câu 1

Định dạng nào thường phù hợp nhất để biểu diễn một bảng đơn giản gồm hàng và cột?

A. CSV  
B. JSON  
C. SQLite  
D. BigQuery  

**Đáp án:** A. **Giải thích:** CSV biểu diễn dữ liệu dạng bảng trong văn bản. JSON thường phù hợp với cấu trúc lồng nhau; SQLite là cơ sở dữ liệu nhẹ; BigQuery là kho dữ liệu đám mây.

### Câu 2

Định dạng nào thường phù hợp với dữ liệu phân cấp từ ứng dụng web hoặc API?

A. CSV  
B. JSON  
C. BigQuery  
D. Một bảng tính bất kỳ  

**Đáp án:** B. **Giải thích:** JSON có thể biểu diễn đối tượng và mảng lồng nhau. CSV chủ yếu là bảng phẳng; BigQuery là nền tảng kho dữ liệu; bảng tính không phải định dạng phân cấp tương đương.

### Câu 3

Tổ chức cần lưu và truy vấn dữ liệu cục bộ mà không dựng máy chủ cơ sở dữ liệu đầy đủ. Lựa chọn nào phù hợp?

A. BigQuery  
B. CSV  
C. SQLite  
D. JSON  

**Đáp án:** C. **Giải thích:** SQLite là hệ quản trị cơ sở dữ liệu nhẹ, thường lưu trong một tệp và không cần máy chủ riêng. CSV và JSON là định dạng dữ liệu; BigQuery hoạt động trên đám mây.

### Câu 4

Một nhà phân tích dùng dữ liệu mở về video để đếm danh mục. Những điều nào nên được kiểm tra trước khi diễn giải kết quả? (chọn nhiều)

A. Phạm vi thời gian và đối tượng được đưa vào  
B. Giấy phép và điều kiện sử dụng  
C. Liệu dữ liệu có đại diện cho mọi video hay không  
D. Màu nền của ứng dụng dùng để mở tệp  

**Đáp án:** A, B, C. **Giải thích:** Phạm vi, giấy phép và tính đại diện ảnh hưởng đến cách sử dụng và diễn giải. Màu nền ứng dụng không quyết định chất lượng hay ý nghĩa dữ liệu.

### Câu 5

Nhận định sau đúng hay sai: dữ liệu công khai luôn được tái sử dụng không giới hạn mà không cần xem điều khoản.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khả năng truy cập công khai không tự động cấp mọi quyền tái sử dụng. Cần kiểm tra giấy phép và điều khoản của dữ liệu cụ thể.

### Câu 6

BigQuery phù hợp nhất với mô tả nào?

A. Văn bản phân cách các trường bằng dấu phẩy  
B. Định dạng đối tượng lồng nhau của API  
C. Cơ sở dữ liệu cục bộ nhẹ trong một tệp  
D. Kho dữ liệu đám mây để truy vấn tập dữ liệu lớn  

**Đáp án:** D. **Giải thích:** BigQuery là kho dữ liệu dựa trên đám mây của Google Cloud. A mô tả CSV; B gần với JSON; C mô tả SQLite.

### Câu 7

Một phòng khám định dùng dữ liệu từ thử nghiệm vaccine để ước tính số trường hợp chống chỉ định ở bệnh nhân của mình. Nêu hai lý do cần thận trọng khi diễn giải ước tính.

**Đáp án:** Nhóm người trong thử nghiệm có thể khác bệnh nhân của phòng khám, nên kết quả không chắc khái quát được. Phạm vi dữ liệu, tiêu chí tương tự và chất lượng hồ sơ cũng cần được xác minh; ước tính không thay thế tư vấn chuyên môn.

## 12. Tóm tắt kiến thức

- Dữ liệu mở và công khai hữu ích khi cần nguồn bên ngoài, nhưng cần kiểm tra quyền sử dụng, chất lượng và mức độ phù hợp.
- CSV thường biểu diễn bảng; JSON phù hợp với cấu trúc phân cấp; SQLite là cơ sở dữ liệu nhẹ; BigQuery là kho dữ liệu đám mây.
- Kaggle cung cấp nhiều bộ dữ liệu ở nhiều định dạng, trong đó có CSV.
- Các ví dụ gồm khách hàng thẻ tín dụng, video thịnh hành trên YouTube, cháy rừng Hoa Kỳ và Google Analytics 360; giấy phép được ghi là CC0 trong tài liệu khóa học.
- Dữ liệu mẫu có thể giúp thử nghiệm câu hỏi nhưng không mặc nhiên đại diện cho quần thể cần nghiên cứu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Kích thước mẫu, tỷ lệ phản hồi và công thức biên độ sai số](./08-kich-thuoc-mau-va-cong-thuc-bien-do-sai-so.md) để xem quy mô mẫu và tỷ lệ phản hồi ảnh hưởng thế nào đến độ chính xác của ước tính.
