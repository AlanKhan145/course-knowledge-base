---
id: "gda-prepare--09"
title: "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ về thu thập, định dạng và cấu trúc dữ liệu, đồng thời vận dụng chúng qua câu hỏi ôn tập."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "cau-truc-du-lieu", "thu-thap-du-lieu"]
objectives:
  - "Giải thích các thuật ngữ cốt lõi về dữ liệu, nguồn dữ liệu và cấu trúc bảng."
  - "Phân biệt dữ liệu định tính, định lượng, rời rạc, liên tục, danh nghĩa và thứ bậc."
  - "So sánh dữ liệu rộng với dữ liệu dài và nhận diện vai trò của bản ghi, trường."
  - "Vận dụng thuật ngữ để chọn cách tổ chức và nguồn dữ liệu phù hợp."
prerequisites:
  - "Dữ liệu rộng, dữ liệu dài và chuyển đổi dữ liệu"
assessment: true
---

# Ôn tập Module 1: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa cách dữ liệu được tạo, thu thập, phân loại và tổ chức thành bảng. Nắm chắc thuật ngữ giúp chọn đúng dữ liệu và tránh diễn giải sai cấu trúc của nó.

## 1. Tổng quan

Module này bắt đầu từ việc xác định dữ liệu cần cho một câu hỏi, tìm hiểu dữ liệu đến từ đâu và cách nó được tạo ra. Sau đó người học phân biệt các dạng dữ liệu, kiểu dữ liệu trong bảng tính, cách tổ chức dữ liệu thành bản ghi và trường, cùng hai cấu trúc rộng và dài.

Bài ôn tập này giúp nối các khái niệm thành một mạch: dữ liệu được tạo ra từ hoạt động, được thu thập từ nguồn cụ thể, có dạng và kiểu nhất định, rồi được tổ chức để phân tích. Một thuật ngữ chính xác có thể giúp ta chọn đúng cách xử lý. Chẳng hạn, biết một biến là liên tục hay rời rạc ảnh hưởng đến cách tóm tắt; biết một bảng là rộng hay dài giúp xác định ý nghĩa mỗi hàng.

## 2. Mục tiêu học tập

- [ ] Giải thích các thuật ngữ cốt lõi về dữ liệu, nguồn dữ liệu và cấu trúc bảng.
- [ ] Phân biệt dữ liệu định tính, định lượng, rời rạc, liên tục, danh nghĩa và thứ bậc.
- [ ] So sánh dữ liệu rộng với dữ liệu dài và nhận diện bản ghi, trường.
- [ ] Vận dụng thuật ngữ để chọn cách tổ chức và nguồn dữ liệu phù hợp.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Dữ liệu được tạo ra thế nào và các phương pháp thu thập dữ liệu](./02-du-lieu-duoc-tao-ra-va-cach-thu-thap.md), [Các loại và định dạng dữ liệu: định tính, định lượng, rời rạc, liên tục, có cấu trúc](./04-cac-loai-du-lieu-va-dinh-dang.md), và [Dữ liệu dạng bảng, bản ghi, trường và bảng tính](./07-du-lieu-dang-bang-ban-ghi-truong.md). Đặc biệt, hãy nhớ mối liên hệ giữa hàng với bản ghi, cột với trường trong bảng dữ liệu. Bài liền trước là [Dữ liệu rộng, dữ liệu dài và chuyển đổi dữ liệu](./08-du-lieu-rong-du-lieu-dai-va-chuyen-doi.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Hoạt động tạo dữ liệu"] --> B["Thu thập và nguồn dữ liệu"]
B --> C["Loại và kiểu dữ liệu"]
C --> D["Mô hình và dữ liệu có cấu trúc"]
D --> E["Bảng, bản ghi, trường"]
E --> F["Dữ liệu rộng hoặc dài"]
F --> G["Chuyển đổi để phân tích"]
```

Dữ liệu bắt đầu từ một hoạt động hoặc quan sát, rồi được thu thập bằng một phương pháp. Nguồn thu thập quyết định những gì ta biết về xuất xứ dữ liệu. Loại dữ liệu và kiểu của từng giá trị cho biết cách diễn giải và thao tác. Mô hình và cấu trúc bảng sắp xếp dữ liệu thành các phần có ý nghĩa, còn dạng rộng hay dài thể hiện cách bố trí các quan sát. Khi cần, ta chuyển đổi định dạng hoặc cấu trúc để phù hợp với câu hỏi phân tích.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

Các định nghĩa tiếng Anh dưới đây được giữ nguyên để người học nhận diện thuật ngữ; phần tiếng Việt diễn giải cách dùng thực tế.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Agenda** (lịch hẹn) | *"A list of scheduled appointments"* — danh sách các cuộc hẹn đã được lên lịch. | Lịch hẹn tư vấn trong ngày. |
| **Audio file** (tệp âm thanh) | *"Digitized audio storage usually in an MP3, AAC, or other compressed format"* — dữ liệu âm thanh số, thường lưu dưới định dạng nén như MP3 hoặc AAC. | Hàng dữ liệu âm cuộc gọi lưu dưới dạng MP3. |
| **Boolean data** (dữ liệu Boolean) | *"A data type with only two possible values, usually true or false"* — kiểu dữ liệu chỉ có hai giá trị, thường là đúng hoặc sai. | Cột `da_dang_ky`: true/false. |
| **Continuous data** (dữ liệu liên tục) | *"Data that is measured and can have almost any numeric value"* — dữ liệu được đo, có thể nhận gần như mọi giá trị số trong một khoảng. | Chiều cao hoặc thời lượng. |
| **Cookie** (cookie) | *"A small file stored on a computer that contains information about its users"* — tệp nhỏ lưu trên máy tính, chứa thông tin về người dùng. | Tệp ghi nhớ tùy chọn trên một trang web. |
| **Data element** (phần tử dữ liệu) | *"A piece of information in a dataset"* — một mẩu thông tin trong tập dữ liệu. | Một giá trị ô hoặc một thuộc tính được ghi lại. |
| **Data model** (mô hình dữ liệu) | *"A tool for organizing data elements and how they relate to one another"* — công cụ mô tả cách tổ chức các phần tử dữ liệu và quan hệ giữa chúng. | Mô hình thể hiện khách hàng liên quan đến đơn hàng. |
| **Digital photo** (ảnh kỹ thuật số) | *"An electronic or computer-based image usually in BMP or JPG format"* — hình ảnh điện tử, thường ở định dạng BMP hoặc JPG. | Ảnh JPG chụp sản phẩm. |
| **Discrete data** (dữ liệu rời rạc) | *"Data that is counted and has a limited number of values"* — dữ liệu được đếm và có các giá trị riêng biệt, giới hạn. | Số lượng đơn hàng. |
| **External data** (dữ liệu bên ngoài) | *"Data that lives, and is generated, outside of an organization"* — dữ liệu tồn tại và được tạo ra bên ngoài một tổ chức. | Dữ liệu thời tiết từ cơ quan bên ngoài. |
| **Field** (trường) | *"A single piece of information from a row or column of a spreadsheet; in a data table, typically a column in the table"* — một thông tin đơn lẻ; trong bảng dữ liệu, thường tương ứng với một cột. | Trường `ngay_mua`. |
| **First-party data** (dữ liệu bên thứ nhất) | *"Data collected by an individual or group using their own resources"* — dữ liệu do cá nhân hoặc nhóm tự thu thập bằng nguồn lực của mình. | Cửa hàng tự ghi nhận giao dịch tại quầy. |
| **Long data** (dữ liệu dài) | *"A dataset in which each row is one time point per subject, so each subject has data in multiple rows"* — mỗi hàng là một thời điểm hoặc quan sát của đối tượng; một đối tượng có thể nằm ở nhiều hàng. | Mỗi khách hàng có một hàng cho từng tháng. |
| **Nominal data** (dữ liệu danh nghĩa) | *"A type of qualitative data that is categorized without a set order"* — dữ liệu định tính được phân loại nhưng không có thứ tự cố định. | Màu sắc hoặc thể loại phim. |
| **Ordinal data** (dữ liệu thứ bậc) | *"Qualitative data with a set order or scale"* — dữ liệu định tính có thứ tự hoặc thang xếp hạng. | Mức hài lòng thấp, vừa, cao. |
| **Ownership** (quyền sở hữu) | *"The aspect of data ethics that presumes individuals own the raw data they provide and have primary control over its usage, processing, and sharing"* — khía cạnh đạo đức cho rằng cá nhân sở hữu dữ liệu thô mình cung cấp và có quyền kiểm soát chính đối với việc sử dụng, xử lý, chia sẻ. | Tôn trọng quyền quyết định của người cung cấp dữ liệu. |
| **Pixel** (điểm ảnh) | *"In digital imaging, a small area of illumination on a display screen that, when combined with other adjacent areas, forms a digital image"* — vùng sáng nhỏ trên màn hình; nhiều vùng liền kề kết hợp thành ảnh số. | Mỗi điểm ảnh góp phần tạo nên màu và chi tiết ảnh. |
| **Population** (tổng thể) | *"In data analytics, all possible data values in a dataset"* — toàn bộ các giá trị hoặc đối tượng thuộc phạm vi phân tích. | Tất cả chuyến xe trong phạm vi nghiên cứu. |
| **Record** (bản ghi) | *"A collection of related data in a data table, usually synonymous with row"* — nhóm thông tin liên quan trong bảng, thường tương ứng với một hàng. | Một hàng chứa thông tin của một giao dịch. |
| **Sample** (mẫu) | *"In data analytics, a segment of a population that is representative of the entire population"* — một phần của tổng thể được chọn để đại diện cho tổng thể. | Một nhóm hộ được khảo sát thay vì mọi hộ. |
| **Second-party data** (dữ liệu bên thứ hai) | *"Data collected by a group directly from its audience and then sold"* — dữ liệu do một nhóm thu thập trực tiếp từ đối tượng của họ rồi bán cho bên khác. | Nhà cung cấp bán dữ liệu khách hàng họ trực tiếp khảo sát. |
| **Social media** (mạng xã hội) | *"Websites and applications through which users create and share content or participate in social networking"* — trang web và ứng dụng nơi người dùng tạo, chia sẻ nội dung hoặc kết nối xã hội. | Nền tảng người dùng đăng bài và bình luận. |
| **String data type** (kiểu chuỗi) | *"A sequence of characters and punctuation that contains textual information (Refer to Text data type)"* — dãy ký tự và dấu câu chứa thông tin dạng văn bản; còn gọi là kiểu văn bản. | `"Ha Noi"` hoặc mã `"A12"`. |
| **Structured data** (dữ liệu có cấu trúc) | *"Data organized in a certain format such as rows and columns"* — dữ liệu được tổ chức theo định dạng nhất định như hàng và cột. | Bảng giao dịch có cột ngày, mã hàng, số tiền. |
| **Text data type** (kiểu văn bản) | *"A sequence of characters and punctuation that contains textual information (also called string data type)"* — dãy ký tự và dấu câu chứa thông tin văn bản; còn gọi là kiểu chuỗi. | Tên khách hàng lưu dưới dạng văn bản. |
| **United States Census Bureau** (Cục Thống kê Dân số Hoa Kỳ) | *"An agency in the U.S. Department of Commerce that serves as the nation’s leading provider of quality data about its people and economy"* — cơ quan thuộc Bộ Thương mại Hoa Kỳ, cung cấp dữ liệu chất lượng về dân số và kinh tế nước này. | Cơ quan thu thập dữ liệu dân số Hoa Kỳ. |
| **Unstructured data** (dữ liệu không có cấu trúc) | *"Data that is not organized in any easily identifiable manner"* — dữ liệu không được tổ chức theo cách dễ nhận diện. | Tệp âm thanh hoặc nội dung bình luận tự do. |
| **Video file** (tệp video) | *"A collection of images, audio files, and other data usually encoded in a compressed format such as MP4, MV4, MOV, AVI, or FLV"* — tập hợp hình ảnh, âm thanh và dữ liệu khác, thường mã hóa nén như MP4, MV4, MOV, AVI hoặc FLV. | Video MOV có hình và tiếng. |
| **Wide data** (dữ liệu rộng) | *"A dataset in which every data subject has a single row with multiple columns to hold the values of various attributes of the subject"* — mỗi đối tượng có một hàng duy nhất, nhiều cột chứa các thuộc tính của đối tượng. | Một hàng mỗi cửa hàng, cột riêng cho khu vực và doanh số. |

### Phân biệt nhanh các nhóm

Dữ liệu định tính mô tả nhóm hoặc đặc điểm; định lượng biểu diễn lượng đo hoặc đếm. Dữ liệu rời rạc thường đếm được thành các giá trị tách biệt, còn dữ liệu liên tục được đo trên một khoảng. Danh nghĩa là nhóm không có thứ tự, còn thứ bậc có thứ tự nhưng khoảng cách giữa các mức không nhất thiết bằng nhau. Dữ liệu có cấu trúc có cách tổ chức dễ nhận diện; dữ liệu không có cấu trúc không nằm sẵn trong khuôn hàng-cột dễ phân tích. Trong bảng, bản ghi thường là hàng và trường thường là cột. Dữ liệu rộng gom một đối tượng vào một hàng; dữ liệu dài có thể lặp đối tượng qua nhiều hàng.

> [!NOTE] Hiệu chỉnh thuật ngữ
> Trong định nghĩa chuẩn về thống kê, **population** là toàn bộ đối tượng hoặc đơn vị thuộc phạm vi nghiên cứu; không chỉ là “mọi giá trị có thể có”. **Sample** là một phần được chọn từ tổng thể, nhưng không mặc nhiên đại diện tốt nếu cách lấy mẫu không phù hợp. Mô tả dữ liệu bên thứ hai ở các tài liệu có thể khác nhau; ở đây dùng đúng cách phân biệt của khóa học: dữ liệu do nhóm khác thu thập trực tiếp từ đối tượng của họ rồi bán.

## 6. Ví dụ minh họa

**Câu khó 1: Chiều cao thuộc loại dữ liệu nào?** Hãy hỏi dữ liệu được hình thành bằng cách đếm hay đo. Chiều cao được đo và có thể ghi nhận nhiều giá trị trong một khoảng, nên là dữ liệu liên tục. “Rời rạc” bị loại vì không đếm số lượng đối tượng; “định tính” và “danh nghĩa” bị loại vì chiều cao là đại lượng số có thể đo.

**Câu khó 2: Đơn vị mua dữ liệu khách hàng từ công ty thẻ tín dụng đang dùng dữ liệu loại nào?** Đơn vị sử dụng không tự thu thập dữ liệu nên không phải dữ liệu bên thứ nhất. Theo cách phân loại trong khóa học, dữ liệu bên thứ hai được nhóm thu thập trực tiếp từ đối tượng của nhóm đó rồi bán. Dữ liệu bên thứ ba thường được nhà cung cấp tổng hợp từ nguồn mà họ không trực tiếp thu thập; tình huống này phù hợp với bên thứ hai nếu công ty thẻ tín dụng trực tiếp thu thập dữ liệu từ khách hàng của mình.

**Câu khó 3: Một đối tượng xuất hiện ở nhiều hàng có phải dữ liệu rộng không?** Hãy xác định ý nghĩa hàng. Nếu mỗi hàng ghi một thời điểm hoặc quan sát của cùng đối tượng, đó là dữ liệu dài. Dữ liệu rộng thường dành một hàng cho mỗi đối tượng và đặt thuộc tính ở các cột. Việc bảng có nhiều cột tự nó không đủ để gọi là rộng; phải xem đối tượng và quan sát được bố trí ra sao.

## 7. Những lỗi thường gặp

- **Định tính và định lượng:** thể loại phim là nhóm mô tả; thời lượng phim là số đo. Con số dùng làm mã nhóm không nhất thiết là đại lượng định lượng.
- **Rời rạc và liên tục:** số khách được đếm; chiều cao được đo. Dữ liệu đo có thể được làm tròn khi ghi nhưng bản chất vẫn liên tục.
- **Danh nghĩa và thứ bậc:** màu sắc không có thứ tự; mức hài lòng có thể xếp từ thấp đến cao. Thứ tự không đồng nghĩa với khoảng cách bằng nhau.
- **Tổng thể và mẫu:** tổng thể là toàn bộ phạm vi cần nghiên cứu; mẫu chỉ là phần được chọn. Mẫu nhỏ hoặc thuận tiện không tự động đại diện.
- **Bên thứ nhất, thứ hai và thứ ba:** xét ai thu thập, thu thập từ ai và ai cung cấp lại dữ liệu. Không chỉ dựa vào việc dữ liệu được mua hay miễn phí.
- **Hàng dữ liệu và trường:** bản ghi thường là hàng; trường thường là cột. Một ô riêng lẻ là một giá trị, không phải cả bản ghi.
- **Dữ liệu rộng và dài:** đọc ý nghĩa mỗi hàng trước khi kết luận. Một đối tượng một hàng gợi ý dạng rộng; một đối tượng nhiều hàng theo thời gian gợi ý dạng dài.
- **Kiểu văn bản và chuỗi:** hai tên này chỉ cùng kiểu dữ liệu chứa ký tự và dấu câu, không phải hai loại khác nhau.

## 8. Câu hỏi ôn tập

### Câu 1

Chiều cao của một tòa nhà chọc trời thuộc loại dữ liệu nào?

A. Dữ liệu danh nghĩa  
B. Dữ liệu liên tục  
C. Dữ liệu rời rạc  
D. Dữ liệu Boolean  

**Đáp án:** B. **Giải thích:** Chiều cao được đo và có thể nhận nhiều giá trị trong một khoảng. Danh nghĩa là nhóm không thứ tự, rời rạc là giá trị đếm tách biệt, Boolean chỉ có hai giá trị.

### Câu 2

Thuật ngữ nào chỉ dữ liệu được tạo ra và tồn tại bên ngoài một tổ chức?

A. Dữ liệu nội bộ  
B. Dữ liệu bên thứ nhất  
C. Dữ liệu có cấu trúc  
D. Dữ liệu bên ngoài  

**Đáp án:** D. **Giải thích:** Dữ liệu bên ngoài được tạo ra ngoài tổ chức. Bên thứ nhất nói về ai thu thập; nội bộ là dữ liệu trong hệ thống tổ chức; có cấu trúc nói về cách sắp xếp.

### Câu 3

Những đặc điểm nào có thể áp dụng cho dữ liệu không có cấu trúc? (chọn nhiều)

A. Không có cách tổ chức dễ nhận diện  
B. Luôn vừa vặn thành hàng và cột  
C. Có thể chứa cấu trúc nội bộ như các thành phần trong tệp video  
D. Bản thân dữ liệu luôn có cấu trúc bảng rõ ràng  

**Đáp án:** A, C. **Giải thích:** Dữ liệu không có cấu trúc không được tổ chức theo khuôn dễ nhận diện, nhưng vẫn có thể chứa các thành phần bên trong như hình và âm thanh. B và D mô tả cấu trúc bảng rõ ràng.

### Câu 4

Một mô hình dữ liệu giúp tổ chức những gì và cách chúng liên quan với nhau?

A. Phần tử dữ liệu  
B. Chỉ các tệp ảnh  
C. Lịch hẹn  
D. Tên người dùng  

**Đáp án:** A. **Giải thích:** Mô hình dữ liệu tổ chức các phần tử dữ liệu và mối quan hệ giữa chúng. Những lựa chọn còn lại có thể là dữ liệu cụ thể, không phải đối tượng khái quát mà mô hình sắp xếp.

### Câu 5

Cookie là gì?

A. Phần mềm độc hại luôn làm hỏng máy tính  
B. Chương trình cho phép truy cập Internet  
C. Tệp nhỏ lưu trên máy tính, chứa thông tin về người dùng  
D. Một định dạng ảnh kỹ thuật số  

**Đáp án:** C. **Giải thích:** Cookie là tệp nhỏ chứa thông tin về người dùng. Nó không đồng nghĩa với phần mềm độc hại, trình duyệt hay tệp ảnh.

### Câu 6

Đối với dự án phân tích, dữ liệu nào thường thuận tiện để bắt đầu đánh giá nguồn gốc vì nhóm biết mình đã thu thập nó bằng nguồn lực riêng?

A. Dữ liệu bên thứ ba  
B. Dữ liệu bên thứ nhất  
C. Dữ liệu bên ngoài  
D. Dữ liệu không có cấu trúc  

**Đáp án:** B. **Giải thích:** Dữ liệu bên thứ nhất do cá nhân hoặc nhóm tự thu thập bằng nguồn lực của mình. Dữ liệu bên ngoài chỉ vị trí phát sinh; bên thứ ba nói đến nhà cung cấp không trực tiếp thu thập từ người dùng cuối theo cách phân loại này.

### Câu 7

Một cửa hàng mua dữ liệu khách hàng từ công ty thẻ tín dụng. Nếu công ty thẻ tín dụng trực tiếp thu thập dữ liệu từ chính khách hàng của mình rồi cung cấp cho cửa hàng, đây là loại dữ liệu nào theo cách phân biệt của khóa học?

A. Dữ liệu bên thứ nhất  
B. Dữ liệu bên thứ ba  
C. Dữ liệu nội bộ  
D. Dữ liệu bên thứ hai  

**Đáp án:** D. **Giải thích:** Một nhóm thu thập trực tiếp từ đối tượng của mình rồi bán dữ liệu cho bên khác là dữ liệu bên thứ hai. Cửa hàng không tự thu thập nên không phải bên thứ nhất; nội bộ nói về nơi dữ liệu được tạo/lưu; bên thứ ba thường được tổng hợp từ các nguồn mà nhà cung cấp không trực tiếp thu thập.

### Câu 8

Trong phân tích dữ liệu, thuật ngữ nào chỉ toàn bộ đối tượng thuộc phạm vi nghiên cứu?

A. Tổng thể  
B. Mẫu  
C. Trường  
D. Bản ghi  

**Đáp án:** A. **Giải thích:** Tổng thể là toàn bộ phạm vi đối tượng cần nghiên cứu. Mẫu là phần được chọn; trường là một cột thông tin; bản ghi là một hàng trong bảng.

### Câu 9

Một nhà phân tích ghi nhận số đơn hàng mỗi ngày. Kiểu dữ liệu này thường là gì?

A. Liên tục  
B. Danh nghĩa  
C. Rời rạc  
D. Văn bản  

**Đáp án:** C. **Giải thích:** Số đơn hàng là số lượng được đếm thành giá trị tách biệt. Nó không phải số đo liên tục, nhóm danh nghĩa hay văn bản nếu được lưu dưới dạng số.

### Câu 10

Mức đánh giá “kém, khá, tốt” thuộc loại dữ liệu nào?

A. Boolean  
B. Thứ bậc  
C. Danh nghĩa  
D. Liên tục  

**Đáp án:** B. **Giải thích:** Các mức có thứ tự từ thấp đến cao nên là dữ liệu thứ bậc. Danh nghĩa không có trật tự; Boolean chỉ có hai giá trị; liên tục là dữ liệu đo lường.

### Câu 11

Một bảng có mỗi khách hàng một hàng, cùng các cột cho tên, khu vực và trạng thái đăng ký. Đây là cấu trúc nào?

A. Dữ liệu dài  
B. Dữ liệu không có cấu trúc  
C. Tệp âm thanh  
D. Dữ liệu rộng  

**Đáp án:** D. **Giải thích:** Mỗi đối tượng có một hàng và nhiều cột thuộc tính, đúng với dữ liệu rộng. Dữ liệu dài lặp đối tượng qua nhiều hàng; hai lựa chọn còn lại không mô tả cấu trúc bảng này.

### Câu 12

Trong một bảng dữ liệu thông thường, mỗi hàng thường được gọi là gì?

A. Bản ghi (record)  
B. Trường  
C. Điểm ảnh  
D. Cookie  

**Đáp án:** A. **Giải thích:** Mỗi hàng trong bảng dữ liệu thường được gọi là bản ghi (record), tức tập hợp dữ liệu liên quan. Trường thường tương ứng một cột; điểm ảnh và cookie là khái niệm khác.

### Câu 13

Đúng hay sai: dữ liệu danh nghĩa được phân loại mà không có thứ tự cố định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Danh nghĩa là các nhóm không có thứ tự như màu sắc hoặc thể loại. Nếu có thứ tự xếp hạng, đó là dữ liệu thứ bậc.

### Câu 14

Đúng hay sai: một mẫu luôn đại diện chính xác cho tổng thể chỉ vì nó là một phần của tổng thể.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tính đại diện phụ thuộc vào cách chọn mẫu và phạm vi nghiên cứu. Mẫu thuận tiện hoặc thiên lệch có thể không phản ánh tổng thể.

### Câu 15

Nêu ngắn gọn khác biệt giữa dữ liệu rộng và dữ liệu dài.

**Đáp án:** Dữ liệu rộng thường đặt mỗi đối tượng trên một hàng với nhiều cột thuộc tính. Dữ liệu dài có thể ghi cùng một đối tượng trên nhiều hàng, mỗi hàng đại diện cho một thời điểm hoặc quan sát.

### Câu 16

Một tệp video số có thể gồm những thành phần nào theo định nghĩa?

A. Chỉ văn bản  
B. Hình ảnh, âm thanh và dữ liệu khác  
C. Chỉ các con số đếm được  
D. Chỉ một điểm ảnh  

**Đáp án:** B. **Giải thích:** Tệp video là tập hợp hình ảnh, âm thanh và dữ liệu khác, thường được mã hóa nén. Các phương án còn lại chỉ nêu một phần hoặc một thành phần không đủ.

## 9. Tóm tắt kiến thức

- Dữ liệu được thu thập từ nguồn và phương pháp cụ thể; cần hiểu nguồn gốc trước khi phân tích.
- Định tính mô tả nhóm, định lượng biểu diễn số lượng; rời rạc thường được đếm, liên tục thường được đo.
- Danh nghĩa không có thứ tự; thứ bậc có thứ tự. Boolean thường chỉ nhận đúng hoặc sai.
- Mô hình dữ liệu tổ chức các phần tử dữ liệu và quan hệ giữa chúng; dữ liệu có cấu trúc có định dạng dễ nhận diện.
- Trong bảng, bản ghi thường là hàng, trường thường là cột; một giá trị riêng lẻ là phần tử dữ liệu.
- Tổng thể là toàn bộ phạm vi nghiên cứu, mẫu là một phần được chọn; mẫu cần được chọn phù hợp để có tính đại diện.
- Dữ liệu rộng gom thuộc tính của một đối tượng vào một hàng; dữ liệu dài dùng nhiều hàng cho các thời điểm hoặc quan sát.

## 10. Bài học tiếp theo

Tiếp tục với [Thiên lệch, độ tin cậy, dữ liệu tốt và xấu: nền tảng của dữ liệu khách quan](../02-du-lieu-khach-quan-va-dao-duc/01-thien-lech-do-tin-cay-va-du-lieu-tot-xau.md) để học cách đánh giá tính khách quan và chất lượng dữ liệu.
