---
id: "gda-prepare--24"
title: "Dữ liệu nội bộ, dữ liệu bên ngoài, dữ liệu mở và tệp CSV"
description: "Phân biệt nguồn dữ liệu, đánh giá khi cần bổ sung dữ liệu bên ngoài và nhập CSV đúng cách vào bảng tính."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu-noi-bo", "csv"]
objectives:
  - "Giải thích và phân biệt dữ liệu nội bộ với dữ liệu bên ngoài."
  - "Nêu lợi ích, hạn chế của dữ liệu nội bộ và lý do bổ sung dữ liệu bên ngoài."
  - "Mô tả dữ liệu mở, các nhóm thông tin trên Data.gov và mục đích của sáng kiến dữ liệu mở."
  - "Giải thích cấu trúc CSV và trình bày các bước nhập, định dạng dữ liệu trong bảng tính."
prerequisites:
  - "Quản trị dữ liệu, chuyên gia siêu dữ liệu và data lake"
assessment: true
---

# Dữ liệu nội bộ, dữ liệu bên ngoài, dữ liệu mở và tệp CSV

> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn nhận biết dữ liệu đến từ đâu, khi nào dữ liệu sẵn có trong tổ chức là chưa đủ, và dữ liệu mở có thể hỗ trợ phân tích ra sao. Bạn cũng sẽ biết cách nhập CSV để các giá trị được tách đúng thành hàng và cột.

## 1. Tổng quan

Một nhà phân tích thường bắt đầu với những dữ liệu mà tổ chức đã có, nhưng bộ dữ liệu đó không phải lúc nào cũng mô tả đầy đủ vấn đề. Có lúc cần ghép thêm thông tin từ bên ngoài, chẳng hạn dữ liệu công khai của chính phủ hoặc dữ liệu do tổ chức khác cung cấp. Nguồn dữ liệu là một phần trong việc chuẩn bị phân tích, bên cạnh cách lưu trữ và mô tả dữ liệu đã học trong Quản trị dữ liệu, chuyên gia siêu dữ liệu và data lake. Bài này cũng giới thiệu CSV, một định dạng phổ biến để chuyển dữ liệu dạng bảng giữa các hệ thống.

## 2. Mục tiêu học tập

- [ ] Giải thích và phân biệt dữ liệu nội bộ với dữ liệu bên ngoài.
- [ ] Nêu lợi ích, hạn chế của dữ liệu nội bộ và lý do bổ sung dữ liệu bên ngoài.
- [ ] Mô tả dữ liệu mở, các nhóm thông tin trên Data.gov và mục đích của sáng kiến dữ liệu mở.
- [ ] Giải thích cấu trúc CSV và trình bày các bước nhập, định dạng dữ liệu trong bảng tính.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Quản trị dữ liệu, chuyên gia siêu dữ liệu và data lake](./05-quan-tri-du-lieu-chuyen-gia-sieu-du-lieu-va-data-lake.md). Hãy nhớ rằng dữ liệu cần được quản lý để người có quyền có thể tìm và hiểu cách sử dụng. Một hàng dữ liệu là một đơn vị quan sát trong bảng, còn **trường** là một thuộc tính như ngày, mã hoặc số lượng; CSV thường biểu diễn các hàng thành dòng và trường thành cột.

## 4. Thử đoán trước

1. Dữ liệu về đơn hàng do công ty ghi nhận thuộc nhóm nào? Vì sao?
2. Vì sao một bộ dữ liệu nội bộ có liên quan vẫn có thể chưa đủ để trả lời câu hỏi phân tích?
3. Khi mở CSV mà cả hàng hiện trong một cột, bạn sẽ kiểm tra điều gì trước?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu nội bộ và dữ liệu bên ngoài

**Internal data** (dữ liệu nội bộ) nằm trong hệ thống của công ty và thường được tạo ra từ hoạt động bên trong. Ví dụ có thể gồm giao dịch, yêu cầu hỗ trợ hoặc tiến độ vận hành. Trong tài liệu khóa học, nhóm này cũng được gọi là **primary data** (dữ liệu sơ cấp). Cách gọi này nhấn mạnh dữ liệu được tổ chức thu thập trực tiếp cho hoạt động của mình; trong thực tế, ý nghĩa “sơ cấp” còn phụ thuộc mục đích thu thập và cách dùng dữ liệu.

**External data** (dữ liệu bên ngoài) được tạo ra và lưu trữ ngoài tổ chức. Nó có thể đến từ doanh nghiệp khác, cơ quan chính phủ, truyền thông, hiệp hội chuyên nghiệp, trường học và những tổ chức khác. Trong tài liệu khóa học, dữ liệu bên ngoài cũng được gọi là **secondary data** (dữ liệu thứ cấp): dữ liệu đã được một bên khác thu thập hoặc công bố và được tổ chức sử dụng lại.

| Tiêu chí | Dữ liệu nội bộ | Dữ liệu bên ngoài |
|---|---|---|
| Nơi tạo và lưu trữ | Trong hệ thống tổ chức | Ngoài tổ chức |
| Ví dụ | Hồ sơ bán hàng của công ty | Thống kê giao thông do cơ quan công bố |
| Điểm cần xem xét | Mức độ bao phủ hoạt động nội bộ | Tính phù hợp, cách thu thập và quyền sử dụng |

### 5.2. Lợi ích và giới hạn của dữ liệu nội bộ

Dữ liệu nội bộ thường liên quan trực tiếp đến vấn đề công ty muốn giải quyết. Công ty đã sở hữu hoặc có quyền truy cập nên thường không phải mua lại dữ liệu đó. Nhà phân tích có thể bắt đầu với các dự án dữ liệu hiện có thay vì luôn phải tìm nguồn mới.

Tuy vậy, sẵn có không đồng nghĩa với đầy đủ. Dữ liệu nội bộ thường phản ánh những gì xảy ra trong phạm vi tổ chức. Nếu câu hỏi cần hiểu điều kiện bên ngoài hoặc so sánh với thị trường, dữ liệu đó có thể thiếu bức tranh toàn cảnh. Khi ấy, dữ liệu bên ngoài có thể bổ sung một góc nhìn, miễn là định nghĩa, thời gian và phạm vi của hai bộ dữ liệu tương thích.

### 5.3. Dữ liệu bên ngoài và dữ liệu mở

**Open data** (dữ liệu mở) là dữ liệu cho phép truy cập, sử dụng và chia sẻ miễn phí. Dữ liệu mở là một dạng dữ liệu có thể lấy từ bên ngoài; không phải mọi dữ liệu bên ngoài đều mở. Một doanh nghiệp có thể cung cấp dữ liệu theo hợp đồng hoặc điều kiện hạn chế, trong khi bộ dữ liệu mở được công bố để nhiều người có thể sử dụng theo các điều khoản áp dụng.

Data.gov là cổng dữ liệu công khai của chính phủ Hoa Kỳ. Theo tài liệu khóa học, các bộ dữ liệu công khai trên đó bao gồm thông tin về mô hình thời tiết, tiến độ giáo dục, tỷ lệ tội phạm và giao thông vận tải. Các loại dữ liệu này có thể giúp đặt hoạt động của tổ chức vào bối cảnh rộng hơn.

Sáng kiến dữ liệu mở có một số mục đích: tăng tính minh bạch để công chúng biết tiền chính phủ được chi tiêu ra sao; hỗ trợ giáo dục công dân về bỏ phiếu và vấn đề địa phương; giúp người dân tham gia quy hoạch công cộng hoặc gửi phản hồi nhằm cải thiện dịch vụ; và thúc đẩy đổi mới, tăng trưởng kinh tế bằng cách giúp cá nhân, doanh nghiệp hiểu thị trường tốt hơn.

### 5.4. CSV là gì?

**CSV** (comma-separated values, các giá trị phân tách bằng dấu phẩy) là định dạng văn bản thuần. Nội dung tệp ghi dữ liệu thành các giá trị được ngăn cách bởi ký tự phân tách, thường là dấu phẩy. Bảng tính đọc ký tự phân tách để chia nội dung thành hàng và cột.

Ví dụ minh họa:

```text
ma_don,ngay,so_luong
A01,2026-04-12,3
A02,2026-04-13,1
```

Dòng đầu có thể được dùng làm tên cột. Hai dòng tiếp theo chứa dữ liệu quan sát. CSV lưu văn bản; nó không giữ đầy đủ các tính năng của một tệp bảng tính như nhiều trang tính hay định dạng ô. Khi nhập, ứng dụng có thể nhận diện dấu phẩy tự động. Nếu tệp dùng dấu chấm phẩy, tab hoặc khoảng trắng làm dấu phân tách, cần chọn đúng ký tự đó.

### 5.5. Quy trình nhập CSV

Trong bảng tính, quy trình cơ bản là chọn chức năng nhập, chọn tải tệp lên, tìm và mở CSV, rồi đưa nội dung vào dưới dạng trang tính mới. Trong cửa sổ nhập, kiểm tra ký tự phân tách và cách diễn giải kiểu dữ liệu. Có thể chuyển cột sang văn bản, số hoặc ngày tháng nếu phù hợp. Nếu chỉ cần báo cáo hoặc phân tích đơn giản mà chưa cần tính toán, có thể giữ dữ liệu ở dạng văn bản thuần. Sau khi kiểm tra, chọn “Nhập dữ liệu” để hoàn tất.

## 6. Giải thích chi tiết

Việc chọn nguồn bắt đầu từ câu hỏi cần trả lời. Dữ liệu nội bộ có lợi thế là gần với hoạt động đang được phân tích, nhưng có thể chỉ bao phủ khách hàng, địa điểm hoặc thời gian mà tổ chức ghi nhận. Dữ liệu bên ngoài có thể bổ sung bối cảnh. Ví dụ, số liệu giao thông công khai có thể giúp giải thích vì sao lượng khách đến một địa điểm thay đổi. Trước khi kết hợp, nhà phân tích cần kiểm tra đơn vị đo, khoảng thời gian, định nghĩa và phạm vi của từng bộ dữ liệu.

Trong lĩnh vực chăm sóc sức khỏe, nhà phân tích có thể hợp tác với các tổ chức chăm sóc sức khỏe khác hoặc tổ chức phi lợi nhuận để có dữ liệu bổ sung, từ đó xây dựng phân tích sâu hơn. Việc bổ sung không tự động làm kết luận chính xác hơn: dữ liệu có thể khác cách ghi nhận, thiếu một nhóm người hoặc có điều kiện sử dụng riêng. Cần đánh giá tính phù hợp và quyền truy cập trước khi dùng.

> [!TIP] Kiểm tra trước
> Trước khi ghép dữ liệu, so sánh tên trường, đơn vị, thời điểm ghi nhận và phạm vi đối tượng. Hai cột cùng tên chưa chắc đo cùng một khái niệm.

CSV dễ trao đổi vì là văn bản thuần, nhưng tính đơn giản đó cũng có giới hạn. Dấu phẩy trong nội dung một ô, dấu phân tách không đúng, hoặc cách đọc ngày tháng khác nhau có thể làm dữ liệu bị chia sai hoặc diễn giải sai. Tệp CSV cũng không tự lưu định dạng số, công thức hay nhiều trang tính như một tệp bảng tính hoàn chỉnh.

> [!WARNING] Kiểm tra dữ liệu
> Sau khi nhập, xem một vài hàng đầu và cuối, kiểm tra số cột, tiêu đề và kiểu dữ liệu. Mã như `0012` có thể bị bảng tính đổi thành số `12`; ngày tháng cũng có thể bị hiểu theo thứ tự ngày khác dự kiến.

Dữ liệu mở không có nghĩa là mọi loại sử dụng đều tự do khỏi điều kiện. Hãy đọc điều khoản cấp phép, xem liệu dữ liệu có chứa thông tin nhạy cảm và kiểm tra ngày cập nhật. “Miễn phí truy cập” mô tả khả năng tiếp cận, không đảm bảo dữ liệu đầy đủ, chính xác hoặc phù hợp cho mọi câu hỏi.

## 7. Ví dụ minh họa

Giả sử một hệ thống phòng khám muốn tìm hiểu vì sao số lượt hẹn đến muộn tăng lên trong một số tuần.

1. **Xác định dữ liệu nội bộ:** nhóm phân tích xem hồ sơ lịch hẹn và thời điểm khách đến trong hệ thống. Đây là dữ liệu nội bộ vì phát sinh và được lưu trong tổ chức. Nó liên quan trực tiếp đến câu hỏi và sẵn có.
2. **Nhận ra giới hạn:** hồ sơ cho biết thời điểm đến nhưng không giải thích điều kiện giao thông bên ngoài. Chỉ dùng dữ liệu này có thể chưa cho bức tranh toàn cảnh.
3. **Bổ sung dữ liệu bên ngoài:** nhóm cân nhắc dữ liệu giao thông công khai theo khu vực và thời gian. Trước khi ghép, họ kiểm tra liệu thời điểm và phạm vi địa lý có tương ứng với dữ liệu lịch hẹn hay không.
4. **Nhập CSV:** nếu dữ liệu được tải dưới dạng CSV, nhóm chọn Nhập, tải tệp lên và chọn đưa vào trang tính mới. Họ kiểm tra dấu phân tách; nếu tệp dùng dấu chấm phẩy thì chọn ký tự đó thay vì dấu phẩy.
5. **Kiểm tra kiểu dữ liệu:** nhóm xác nhận cột ngày được hiểu là ngày, mã khu vực không bị mất số 0 đầu, và các hàng đã tách đúng cột. Sau đó mới so sánh theo thời gian và khu vực.

Lý do của từng bước là giữ rõ nguồn gốc dữ liệu, bù phần bối cảnh còn thiếu và giảm lỗi phát sinh do nhập tệp. Dữ liệu giao thông chỉ giúp xem xét mối liên hệ; riêng việc hai hiện tượng cùng thay đổi không chứng minh giao thông là nguyên nhân duy nhất của việc đến muộn.

## 8. Thực hành

Một cửa hàng có tệp nội bộ về số đơn theo ngày. Bạn được đề nghị đánh giá liệu thời tiết có liên quan đến biến động số đơn, và nhận được một tệp CSV thời tiết công khai dùng dấu chấm phẩy.

- [ ] Xác định tệp nào được tạo trong cửa hàng và tệp nào đến từ bên ngoài.
- [ ] Nêu một lợi ích và một giới hạn của dữ liệu số đơn nội bộ.
- [ ] Trình bày cách nhập CSV, gồm lựa chọn dấu phân tách.
- [ ] Nêu hai điều cần kiểm tra trước khi so sánh hai bộ dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tệp số đơn là dữ liệu nội bộ; thời tiết công khai là dữ liệu bên ngoài, và nếu được cung cấp để truy cập, sử dụng, chia sẻ miễn phí theo điều kiện công bố thì là dữ liệu mở. Lợi thế của tệp số đơn là liên quan trực tiếp đến hoạt động cửa hàng và sẵn có; giới hạn là không mô tả điều kiện thời tiết. Khi nhập CSV, chọn nhập và tải tệp lên, chọn dấu chấm phẩy làm ký tự phân tách, rồi kiểm tra cột ngày và số liệu. Trước khi so sánh, cần xác nhận ngày tháng tương ứng và phạm vi địa lý hoặc khoảng thời gian phù hợp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu nội bộ với dữ liệu sơ cấp trong mọi trường hợp** — tài liệu khóa học dùng hai tên gần nghĩa; khi phân tích, cần xác định ai thu thập dữ liệu, cho mục đích gì.
- **Nhầm dữ liệu bên ngoài với dữ liệu mở** — dữ liệu bên ngoài có thể bị giới hạn quyền truy cập; dữ liệu mở cho phép truy cập, sử dụng và chia sẻ miễn phí theo điều kiện công bố.
- **Cho rằng dữ liệu nội bộ luôn miễn phí và dùng được ngay** — tổ chức có thể sở hữu dữ liệu nhưng vẫn cần quyền truy cập, kiểm tra chất lượng và quy định bảo vệ dữ liệu.
- **Cho rằng CSV luôn dùng dấu phẩy và giữ nguyên định dạng** — dấu phân tách có thể là ký tự khác; CSV là văn bản thuần nên cần xác nhận kiểu dữ liệu sau khi nhập.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích dữ liệu nội bộ và dữ liệu bên ngoài bằng một ví dụ gần với nơi bạn học tập hoặc làm việc.
2. Vì sao dữ liệu nội bộ có thể liên quan nhưng vẫn chưa đủ?
3. Dữ liệu mở hỗ trợ minh bạch và dịch vụ công cộng bằng cách nào?
4. Nếu CSV hiện sai cột hoặc sai ngày, bạn sẽ kiểm tra những gì?

## 11. Câu hỏi ôn tập

### Câu 1

Dữ liệu về đơn hàng được tạo và lưu trong hệ thống của một cửa hàng thuộc nhóm nào?

A. Dữ liệu nội bộ  
B. Dữ liệu bên ngoài  
C. Dữ liệu mở  
D. Siêu dữ liệu  

**Đáp án:** A. **Giải thích:** dữ liệu được tạo và lưu trong hệ thống cửa hàng là nội bộ; B nằm ngoài tổ chức, C mô tả quyền truy cập và sử dụng, D là dữ liệu mô tả dữ liệu.

### Câu 2

Đặc điểm nào mô tả đúng dữ liệu mở?

A. Chỉ nhân viên tổ chức được sử dụng  
B. Cho phép truy cập, sử dụng và chia sẻ miễn phí  
C. Luôn được lưu thành bảng tính có nhiều trang  
D. Chỉ gồm dữ liệu do doanh nghiệp tạo  

**Đáp án:** B. **Giải thích:** đây là đặc điểm của dữ liệu mở. A giới hạn người dùng; C không phải yêu cầu định dạng; D giới hạn sai nguồn tạo dữ liệu.

### Câu 3

Tệp CSV dùng dấu chấm phẩy nhưng bảng tính đang tách theo dấu phẩy. Kết quả có khả năng xảy ra là gì?

A. Tệp tự chuyển thành dữ liệu mở  
B. Các hàng bị xóa khi nhập  
C. Dữ liệu không được chia thành cột như mong muốn  
D. Tệp tự tạo thêm trang tính  

**Đáp án:** C. **Giải thích:** ứng dụng cần dùng đúng ký tự phân tách để chia trường thành cột. Các lựa chọn khác không phải kết quả tất yếu của sai dấu phân tách.

### Câu 4

Vì sao nhà phân tích có thể bổ sung dữ liệu bên ngoài? (chọn nhiều)

A. Dữ liệu nội bộ có thể thiếu bức tranh toàn cảnh  
B. Dữ liệu bên ngoài luôn chính xác hơn  
C. Nguồn bên ngoài có thể cung cấp bối cảnh bổ sung  
D. Có thể xem xét dữ liệu từ chính phủ hoặc tổ chức khác  

**Đáp án:** A, C, D. **Giải thích:** dữ liệu ngoài có thể bổ sung góc nhìn và bối cảnh. B sai vì nguồn ngoài không mặc nhiên chính xác hoặc phù hợp hơn.

### Câu 5

CSV là định dạng văn bản thuần, thường dùng dấu phẩy để phân tách các giá trị.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** CSV lưu giá trị dạng văn bản được phân tách, thường bằng dấu phẩy; khi nhập cũng có thể chọn ký tự khác.

### Câu 6

Các bộ dữ liệu công khai trên Data.gov có thể bao gồm những nhóm thông tin nào? (chọn nhiều)

A. Mô hình thời tiết và tiến độ giáo dục  
B. Mật khẩu tài khoản doanh nghiệp  
C. Tỷ lệ tội phạm và giao thông vận tải  
D. Mã bí mật của khách hàng  

**Đáp án:** A, C. **Giải thích:** mô hình thời tiết, tiến độ giáo dục, tỷ lệ tội phạm và giao thông vận tải là các nhóm thông tin được nêu. B và D không thuộc danh sách đó.

### Câu 7

Nêu hai lợi ích của sáng kiến dữ liệu mở đối với công chúng hoặc nền kinh tế.

**Đáp án:** Dữ liệu mở có thể tăng minh bạch về chi tiêu chính phủ và giúp người dân tham gia vấn đề địa phương. Nó cũng có thể hỗ trợ đổi mới, tăng trưởng kinh tế khi cá nhân và doanh nghiệp hiểu thị trường tốt hơn.

## 12. Tóm tắt kiến thức

- Dữ liệu nội bộ được tạo hoặc lưu trong tổ chức; dữ liệu bên ngoài đến từ các tổ chức hoặc nguồn bên ngoài.
- Dữ liệu nội bộ thường liên quan và sẵn có, nhưng có thể không phản ánh toàn cảnh.
- Dữ liệu mở cho phép truy cập, sử dụng và chia sẻ miễn phí; dữ liệu công khai có thể hỗ trợ minh bạch, tham gia cộng đồng và đổi mới.
- CSV là văn bản thuần với các giá trị phân tách bằng dấu phẩy hoặc ký tự khác.
- Khi nhập CSV, chọn đúng dấu phân tách, kiểm tra hàng cột và xác nhận kiểu dữ liệu trước khi phân tích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Coursera.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Hàm IMPORTRANGE, IMPORTHTML, IMPORTDATA và các bộ dữ liệu công khai](./07-ham-nhap-du-lieu-va-bo-du-lieu-cong-khai.md) để tìm hiểu cách đưa dữ liệu từ trang tính, trang web và nguồn công khai vào môi trường làm việc.
