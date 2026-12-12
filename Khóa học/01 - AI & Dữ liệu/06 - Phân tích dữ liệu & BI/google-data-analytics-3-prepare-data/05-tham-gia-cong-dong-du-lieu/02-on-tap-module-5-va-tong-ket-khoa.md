---
id: "gda-prepare--33"
title: "Ôn tập Module 5 và tổng kết toàn khóa"
description: "Hệ thống hóa kiến thức năm module và tự đánh giá mức độ sẵn sàng áp dụng các nguyên tắc chuẩn bị dữ liệu."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "on-tap", "cong-dong-du-lieu"]
objectives:
  - "Giải thích vai trò của chuẩn bị dữ liệu trong quy trình phân tích."
  - "Phân biệt các loại nguồn, định dạng, cấu trúc và chất lượng dữ liệu."
  - "Vận dụng ROCCC, nguyên tắc đạo đức và biện pháp bảo mật vào tình huống."
  - "Tóm tắt cách tổ chức dữ liệu và kết nối với cộng đồng phân tích."
prerequisites:
  - "Kết nối cộng đồng dữ liệu và xây dựng hiện diện trực tuyến"
assessment: true
---

# Ôn tập Module 5 và tổng kết toàn khóa

> [!SUMMARY] Tóm tắt nhanh
> Bài này củng cố cách chuẩn bị dữ liệu có trách nhiệm và tổng kết những kỹ năng cần để đánh giá, tổ chức, bảo vệ, khai thác dữ liệu. Những nguyên tắc ấy giúp phân tích đáng tin cậy hơn và hỗ trợ bạn học hỏi cùng cộng đồng.

## 1. Tổng quan

Module 5 nhấn mạnh rằng nhà phân tích không làm việc đơn độc. Kết nối với cộng đồng giúp học hỏi kinh nghiệm, trao đổi kiến thức, hợp tác và nhận biết cơ hội nghề nghiệp. Một hiện diện trực tuyến rõ ràng cũng giúp người khác hiểu kỹ năng và mối quan tâm của bạn.

Bài ôn này mở rộng góc nhìn ra toàn khóa. Bạn sẽ nối các bước chuẩn bị dữ liệu với việc đánh giá nguồn, hiểu cấu trúc, quản lý cơ sở dữ liệu, tổ chức an toàn và giao tiếp nghề nghiệp. Hãy xem đây là một quy trình liên tục: đặt câu hỏi đúng, dùng dữ liệu phù hợp, kiểm tra chất lượng, rồi mới phân tích và chia sẻ kết quả.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao dữ liệu cần được thu thập, đánh giá và tổ chức trước khi phân tích.
- [ ] So sánh mẫu với tập hợp, dữ liệu bên thứ nhất với bên thứ ba, và dữ liệu rộng với dữ liệu dài.
- [ ] Nhận diện thiên lệch, áp dụng ROCCC và bảo vệ quyền riêng tư.
- [ ] Chọn cách tổ chức, truy vấn, bảo mật dữ liệu và kết nối cộng đồng phù hợp với tình huống.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Kết nối cộng đồng dữ liệu và xây dựng hiện diện trực tuyến](./01-ket-noi-cong-dong-va-hien-dien-truc-tuyen.md). Để xem lại nền tảng, đọc [Chuẩn bị dữ liệu là gì và các công đoạn chuẩn bị](../01-kham-pha-va-thu-thap-du-lieu/01-chuan-bi-du-lieu-la-gi.md), [Tiêu chí ROCCC: đánh giá nguồn dữ liệu tốt và xấu](../02-du-lieu-khach-quan-va-dao-duc/04-tieu-chi-roccc-danh-gia-nguon-du-lieu.md), [Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại](../03-co-so-du-lieu-va-sieu-du-lieu/01-co-so-du-lieu-quan-he-khoa-chinh-va-khoa-ngoai.md) và [Mã hóa, token hóa và kiểm soát phiên bản](../04-to-chuc-va-bao-ve-du-lieu/03-ma-hoa-token-hoa-va-kiem-soat-phien-ban.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Câu hỏi và mục tiêu"] --> B["Chọn nguồn và thu thập"]
B --> C["Đánh giá chất lượng và thiên lệch"]
C --> D["Tổ chức và hiểu cấu trúc"]
D --> E["Bảo vệ quyền riêng tư và dữ liệu"]
E --> F["Phân tích và ra quyết định"]
F --> G["Chia sẻ và kết nối cộng đồng"]
```

Bắt đầu từ mục tiêu để không thu thập dữ liệu thừa. Nguồn và phương pháp thu thập quyết định dữ liệu đại diện cho ai và có thể dùng vào việc gì. Kiểm tra chất lượng, thiên lệch và quyền riêng tư trước khi đưa dữ liệu vào phân tích. Cấu trúc tốt, siêu dữ liệu và quy tắc tổ chức giúp người khác hiểu, tìm và tái sử dụng dữ liệu. Sau phân tích, hãy chia sẻ kết quả có trách nhiệm và tiếp tục học hỏi từ cộng đồng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **data preparation** (chuẩn bị dữ liệu) | Thu thập, xử lý và tổ chức dữ liệu trước khi phân tích hoặc mô hình hóa. | Kiểm tra bảng bán hàng, chuẩn hóa ngày tháng rồi mới tính xu hướng. |
| **first-party data** (dữ liệu bên thứ nhất) | Dữ liệu một cá nhân hoặc nhóm tự thu thập bằng nguồn lực của mình. | Cửa hàng tổng hợp giao dịch tại quầy của chính mình. |
| **second-party data** (dữ liệu bên thứ hai) | Dữ liệu một nhóm thu thập trực tiếp từ đối tượng của họ rồi chia sẻ hoặc bán cho bên khác. | Một tổ chức bán bộ dữ liệu khảo sát giao thông do họ thực hiện. |
| **third-party data** (dữ liệu bên thứ ba) | Dữ liệu từ nhà cung cấp không trực tiếp thu thập từ đối tượng hoặc tổng hợp từ nhiều nguồn bên ngoài. | Công ty mua hồ sơ hành vi trực tuyến từ nhà cung cấp dữ liệu. |
| **population** (tập hợp) | Toàn bộ các giá trị hoặc đối tượng mà phân tích muốn tìm hiểu. | Tất cả xe cộ trong phạm vi một thành phố. |
| **sample** (mẫu) | Một phần của tập hợp được dùng để đại diện cho tập hợp. | Chọn ngẫu nhiên một số xe để khảo sát. |
| **qualitative data** (dữ liệu định tính) | Dữ liệu mô tả loại hoặc đặc điểm, thường không phải số đo. | Thể loại phim hoặc phản hồi bằng lời. |
| **quantitative data** (dữ liệu định lượng) | Dữ liệu biểu diễn số lượng hoặc phép đo. | Số vé bán được hoặc thời lượng phim. |
| **discrete data** (dữ liệu rời rạc) | Dữ liệu đếm được, nhận các giá trị riêng biệt. | Số lần một khách đặt hàng. |
| **continuous data** (dữ liệu liên tục) | Dữ liệu đo được, có thể nhận nhiều giá trị trong một khoảng. | Thời gian giao hàng. |
| **structured data** (dữ liệu có cấu trúc) | Dữ liệu được tổ chức theo định dạng xác định, thường thành hàng và cột. | Bảng đơn hàng có cột mã, ngày và số tiền. |
| **unstructured data** (dữ liệu không có cấu trúc) | Dữ liệu không nằm trong định dạng dễ nhận diện để phân tích trực tiếp. | Ảnh hoặc bình luận tự do. |
| **data model** (mô hình dữ liệu) | Cách mô tả dữ liệu được tổ chức, lưu trữ và liên hệ với nhau. | Mô hình quan hệ thể hiện các bảng và liên kết. |
| **data type** (kiểu dữ liệu) | Thuộc tính cho biết giá trị thuộc dạng nào, như số, văn bản hay Boolean. | Cột “đã thanh toán” lưu Đúng/Sai. |
| **record** (bản ghi) | Một tập hợp thông tin liên quan trong bảng, thường tương ứng một hàng. | Một hàng chứa thông tin của một đơn hàng. |
| **field** (trường) | Một loại thông tin trong bảng, thường tương ứng một cột. | Cột ngày đặt hàng. |
| **wide data** (dữ liệu rộng) | Mỗi đối tượng nằm trên một hàng, các thuộc tính nằm ở nhiều cột. | Một hàng mỗi cửa hàng, mỗi cột là doanh thu của một quý. |
| **long data** (dữ liệu dài) | Mỗi hàng là một thời điểm hoặc quan sát của đối tượng; đối tượng có thể xuất hiện ở nhiều hàng. | Một hàng cho mỗi cửa hàng trong từng quý. |
| **data bias** (thiên lệch dữ liệu) | Xu hướng có hệ thống làm kết quả lệch theo một hướng. | Chỉ khảo sát người dùng một nền tảng rồi khái quát cho tất cả. |
| **sampling bias** (thiên lệch lấy mẫu) | Mẫu không đại diện vì một số thành viên bị đại diện quá mức hoặc thiếu mức. | Khảo sát người đi làm chỉ tại vỉa hè bỏ qua người đi xe. |
| **observer bias** (thiên lệch quan sát) | Người quan sát khác nhau có thể ghi nhận cùng sự việc theo cách khác nhau; còn gọi là thiên lệch thí nghiệm. | Người đo ghi kết quả thủ công không nhất quán. |
| **interpretation bias** (thiên lệch diễn giải) | Xu hướng diễn giải tình huống mơ hồ theo hướng tích cực hoặc tiêu cực. | Cùng một phản hồi ngắn được xem là hài lòng hoặc bất mãn tùy người đọc. |
| **confirmation bias** (thiên lệch xác nhận) | Xu hướng tìm hoặc diễn giải thông tin để củng cố niềm tin có sẵn. | Chỉ chọn dữ liệu ủng hộ giả thuyết ban đầu. |
| **ROCCC** (đáng tin cậy, nguyên bản, toàn diện, cập nhật, được trích dẫn) | Năm tiêu chí đánh giá nguồn dữ liệu: Reliable, Original, Comprehensive, Current, Cited. | Kiểm tra độ mới, xuất xứ và độ đầy đủ trước khi dùng. |
| **data ethics** (đạo đức dữ liệu) | Các chuẩn mực đúng sai chi phối cách thu thập, chia sẻ và sử dụng dữ liệu. | Chỉ thu thập thông tin cần thiết và giải thích mục đích. |
| **data privacy** (quyền riêng tư dữ liệu) | Bảo vệ thông tin của chủ thể dữ liệu trong các giao dịch và tương tác dữ liệu. | Giới hạn người được xem hồ sơ khách hàng. |
| **data anonymization** (ẩn danh hóa dữ liệu) | Bảo vệ dữ liệu nhạy cảm bằng cách loại bỏ hoặc biến đổi thông tin nhận diện. | Che tên và số tài khoản trước khi dùng bản dữ liệu thử nghiệm. |
| **open data** (dữ liệu mở) | Dữ liệu công chúng có thể truy cập, sử dụng và chia sẻ theo điều khoản mở, có trách nhiệm. | Bộ dữ liệu chất lượng không khí công khai, không chứa thông tin cá nhân. |
| **relational database** (cơ sở dữ liệu quan hệ) | Cơ sở dữ liệu gồm các bảng có thể liên kết qua trường chung. | Bảng khách hàng liên kết với bảng đơn hàng bằng mã khách hàng. |
| **primary key** (khóa chính) | Giá trị định danh duy nhất, không rỗng cho mỗi hàng trong bảng. | `customer_id` xác định một khách hàng. |
| **foreign key** (khóa ngoại) | Trường tham chiếu khóa chính của bảng khác để tạo liên kết. | `customer_id` trong bảng đơn hàng trỏ đến bảng khách hàng. |
| **metadata** (siêu dữ liệu) | Dữ liệu mô tả dữ liệu, cung cấp nguồn gốc, cấu trúc hoặc ngữ cảnh. | Tệp có ngày tạo, tác giả và định dạng. |
| **data governance** (quản trị dữ liệu) | Quy trình quản lý chính thức tài sản dữ liệu, vai trò và trách nhiệm liên quan. | Quy định ai được cập nhật danh mục dữ liệu. |
| **encryption** (mã hóa) | Biến đổi dữ liệu bằng thuật toán để chỉ người có khóa phù hợp đọc được dữ liệu gốc. | Mã hóa tệp trước khi lưu trữ. |
| **tokenization** (token hóa) | Thay dữ liệu nhạy cảm bằng token ngẫu nhiên và giữ ánh xạ gốc riêng biệt. | Thay số tài khoản bằng mã token trong môi trường thử nghiệm. |
| **version control** (kiểm soát phiên bản) | Theo dõi thay đổi, người thực hiện và thời điểm để cộng tác, phục hồi phiên bản. | Xem lại lịch sử chỉnh sửa bảng tính nhóm. |
| **data community** (cộng đồng dữ liệu) | Mạng lưới người cùng lĩnh vực để học hỏi, trao đổi và hợp tác. | Tham gia thảo luận chuyên môn và chia sẻ dự án cá nhân. |

## 6. Ví dụ minh họa

**Tình huống 1: chọn mẫu khảo sát.** Một lớp muốn biết quan điểm của cả lớp về giờ học, nhưng người khảo sát chỉ hỏi những bạn đang ngồi hàng đầu. Hãy xác định tập hợp là toàn bộ học viên trong lớp; những người được hỏi là mẫu. Vì vị trí ngồi có thể liên quan đến việc ai được hỏi, mẫu có nguy cơ thiên lệch lấy mẫu. Chọn ngẫu nhiên người ở nhiều vị trí hoặc lấy mẫu theo nhóm phù hợp sẽ cải thiện tính đại diện. Không thể kết luận mẫu đại diện chỉ vì có nhiều người trả lời.

**Tình huống 2: đánh giá dữ liệu cũ.** Một nhóm nhận dữ liệu do tổ chức uy tín tạo và có ghi rõ xuất xứ, nhưng dữ liệu đã cũ đến mức không còn phù hợp với câu hỏi hiện tại. Độ tin cậy và trích dẫn không thay thế được tiêu chí Current. Trong ROCCC, yếu tố thiếu là tính cập nhật. Cũng cần kiểm tra liệu dữ liệu có đủ phạm vi cần thiết hay không; “cũ” không tự động có nghĩa là sai, nhưng có thể khiến nó không phù hợp.

**Tình huống 3: bảo vệ dữ liệu khách hàng.** Nhóm phân tích cần thử quy trình với bản sao dữ liệu. Trước khi dùng, loại bỏ hoặc biến đổi các trường nhận diện như tên, email và số tài khoản; nếu dùng token thì lưu bảng ánh xạ ở nơi tách biệt, có quyền hạn chặt chẽ. Sao chép dữ liệu không ẩn danh hóa. Mã hóa bảo vệ dữ liệu khi lưu hoặc truyền, nhưng người có quyền giải mã vẫn có thể đọc thông tin nhận diện; vì vậy mã hóa và ẩn danh hóa giải quyết các mục tiêu khác nhau.

## 7. Những lỗi thường gặp

- **Tập hợp và mẫu:** tập hợp là toàn bộ đối tượng cần hiểu; mẫu chỉ là phần được quan sát. Mẫu lớn vẫn có thể lệch nếu cách chọn không đại diện.
- **Dữ liệu bên thứ nhất và bên thứ ba:** bên thứ nhất do chính tổ chức thu thập; bên thứ ba do nhà cung cấp bên ngoài cung cấp, có thể tổng hợp từ nhiều nguồn. Hãy xác minh xuất xứ.
- **Định tính và định lượng; rời rạc và liên tục:** định tính mô tả loại, định lượng biểu diễn số lượng; rời rạc thường đếm, liên tục thường đo. “Số điện thoại” gồm chữ số nhưng là mã định danh, không phải đại lượng để tính toán.
- **Dữ liệu rộng và dài:** rộng đặt thuộc tính thành nhiều cột cho mỗi đối tượng; dài lặp đối tượng qua nhiều hàng, thuận tiện theo dõi thời điểm hoặc quan sát.
- **Khóa chính và khóa ngoại:** khóa chính định danh hàng trong bảng của nó; khóa ngoại tạo liên kết bằng cách tham chiếu khóa chính nơi khác.
- **Siêu dữ liệu và dữ liệu phân tích:** siêu dữ liệu mô tả dữ liệu, chẳng hạn ai tạo và cấu trúc ra sao; nó không thay thế các giá trị đang phân tích.
- **Mã hóa, token hóa và ẩn danh hóa:** mã hóa dùng khóa để khôi phục dữ liệu; token hóa dùng mã thay thế có ánh xạ riêng; ẩn danh hóa giảm khả năng nhận diện. Không nên xem chúng là cùng một biện pháp.
- **Sắp xếp và lọc:** sắp xếp đổi thứ tự hiển thị; lọc chỉ giữ những hàng thỏa điều kiện hiển thị. Cả hai cần áp dụng đúng phạm vi để không làm sai quan hệ hàng cột.

## 8. Câu hỏi ôn tập

### Câu 1

Một nhóm cần chọn dữ liệu trước khi phân tích. Việc nào phù hợp nhất với giai đoạn chuẩn bị dữ liệu?

A. Chọn dữ liệu liên quan, kiểm tra nguồn và cấu trúc  
B. Vẽ biểu đồ trước khi xác định câu hỏi  
C. Chia sẻ toàn bộ dữ liệu lên mạng  
D. Bỏ qua kiểm tra vì dữ liệu đã ở dạng bảng  

**Đáp án:** A. **Giải thích:** Chuẩn bị dữ liệu gồm xác định nguồn, định dạng, mức độ phù hợp, độ tin cậy và chất lượng. B bắt đầu trực quan hóa khi chưa xác định mục tiêu; C vi phạm nguyên tắc bảo vệ dữ liệu; D sai vì dạng bảng không đảm bảo dữ liệu chính xác hay đầy đủ.

### Câu 2

Một nhóm tự thu thập phản hồi từ khách hàng của mình bằng khảo sát. Đây là loại dữ liệu nào?

A. Dữ liệu bên thứ ba  
B. Dữ liệu bên thứ nhất  
C. Dữ liệu mở  
D. Dữ liệu bên thứ hai  

**Đáp án:** B. **Giải thích:** Nhóm trực tiếp thu thập dữ liệu bằng nguồn lực của mình nên đó là dữ liệu bên thứ nhất. Dữ liệu bên thứ hai do nhóm khác thu thập trực tiếp rồi chia sẻ hoặc bán; bên thứ ba đến từ nhà cung cấp bên ngoài. Dữ liệu mở nói về quyền truy cập và sử dụng, không phải quan hệ thu thập.

### Câu 3

Trong phân tích lưu lượng xe của một thành phố, tập hợp là gì?

A. Một số xe được chọn để đếm  
B. Các xe đi qua một ngã tư trong một giờ  
C. Toàn bộ xe thuộc phạm vi thành phố được nghiên cứu  
D. Các trường dữ liệu trong bảng tính  

**Đáp án:** C. **Giải thích:** Tập hợp là toàn bộ đối tượng hoặc giá trị mà phân tích quan tâm. A có thể là mẫu. B chỉ là một phần giới hạn theo địa điểm và thời gian. D là cấu trúc bảng, không phải tập hợp xe.

### Câu 4

Chiều cao của một tòa nhà thuộc loại dữ liệu nào?

A. Định tính  
B. Danh nghĩa  
C. Rời rạc  
D. Liên tục  

**Đáp án:** D. **Giải thích:** Chiều cao là đại lượng đo và có thể có nhiều giá trị trong một khoảng, kể cả phần thập phân. Định tính và danh nghĩa mô tả loại hoặc nhãn. Rời rạc thường là số đếm với các giá trị tách biệt.

### Câu 5

Một bảng có mỗi hàng là một khách hàng, còn các cột lần lượt lưu doanh thu từng năm. Cấu trúc này gần với dạng nào?

A. Dữ liệu rộng  
B. Dữ liệu dài  
C. Dữ liệu không có cấu trúc  
D. Siêu dữ liệu quản trị  

**Đáp án:** A. **Giải thích:** Mỗi khách hàng có một hàng và các giá trị năm nằm ở nhiều cột, phù hợp dữ liệu rộng. Dữ liệu dài thường có nhiều hàng cho mỗi đối tượng, mỗi hàng ghi một thời điểm hoặc quan sát. C mô tả dữ liệu khó nhận diện theo cấu trúc; D là một loại siêu dữ liệu.

### Câu 6

Một trường có cột `student_id` duy nhất cho mỗi học viên. Cột này đóng vai trò gì trong bảng học viên?

A. Khóa ngoại  
B. Khóa chính  
C. Dòng dữ liệu  
D. Bộ lọc  

**Đáp án:** B. **Giải thích:** Khóa chính định danh duy nhất từng hàng và không được để trống. Khóa ngoại tham chiếu khóa chính ở bảng khác. Dòng dữ liệu là một hàng; bộ lọc là tiêu chí giới hạn các hàng hiển thị.

### Câu 7

Một khảo sát chỉ tiếp cận người có thể dùng Internet, trong khi mục tiêu là đại diện toàn bộ cư dân. Nguy cơ chính là gì?

A. Thiên lệch diễn giải  
B. Thiên lệch quan sát  
C. Thiên lệch lấy mẫu  
D. Thiên lệch xác nhận  

**Đáp án:** C. **Giải thích:** Một nhóm cư dân có thể bị loại khỏi cơ hội tham gia, khiến mẫu không đại diện cho tập hợp. Thiên lệch quan sát liên quan cách người quan sát ghi nhận; diễn giải liên quan cách hiểu tình huống mơ hồ; xác nhận là tìm thông tin củng cố niềm tin sẵn có.

### Câu 8

Một nguồn dữ liệu được trích dẫn rõ, do đơn vị uy tín tạo ra, nhưng đã quá cũ cho câu hỏi hiện tại. Tiêu chí ROCCC nào chưa đạt?

A. Current — cập nhật  
B. Original — nguyên bản  
C. Cited — được trích dẫn  
D. Reliable — đáng tin cậy  

**Đáp án:** A. **Giải thích:** Tính cập nhật xem dữ liệu có còn phù hợp với thời điểm và mục tiêu hiện tại không. Nguồn gốc và trích dẫn đã được mô tả là rõ. Uy tín là bằng chứng có ích cho độ tin cậy nhưng không làm dữ liệu cũ trở nên phù hợp.

### Câu 9

Một công ty muốn khách hàng biết dữ liệu được thu thập để làm gì và sẽ được dùng ra sao trước khi cung cấp. Khía cạnh đạo đức nào được nhấn mạnh?

A. Tính toàn diện  
B. Sự đồng ý  
C. Khóa chính  
D. Tính tương tác  

**Đáp án:** B. **Giải thích:** Sự đồng ý đòi hỏi cá nhân hiểu mục đích và cách dùng dữ liệu trước khi quyết định cung cấp. Tính toàn diện thuộc đánh giá nguồn; khóa chính là khái niệm cơ sở dữ liệu; tính tương tác nói về khả năng hệ thống chia sẻ dữ liệu.

### Câu 10

Một bảng dữ liệu mở được công khai. Trước khi chia sẻ, nhóm cần đặc biệt kiểm tra điều gì?

A. Dữ liệu có thể tạo ra nhiều biểu đồ không  
B. Có thể bỏ qua nguồn gốc nếu tải miễn phí  
C. Dữ liệu có chứa thông tin nhận diện cá nhân cần bảo vệ không  
D. Mọi dữ liệu nội bộ đều phải công khai  

**Đáp án:** C. **Giải thích:** Dữ liệu mở vẫn phải tôn trọng quyền riêng tư, sự đồng ý và các điều khoản sử dụng. A không quyết định tính phù hợp để công khai. B sai vì xuất xứ vẫn quan trọng; D sai vì không phải mọi dữ liệu nội bộ đều nên công khai.

### Câu 11

Đúng hay sai: Một khóa ngoại trong bảng đơn hàng có thể tham chiếu khóa chính của bảng khách hàng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khóa ngoại tạo liên kết từ bảng này đến khóa chính của bảng khác. Nó không nhất thiết phải duy nhất trong bảng đơn hàng, vì một khách hàng có thể có nhiều đơn.

### Câu 12

Một nhà phân tích dùng dữ liệu bên ngoài. Nêu hai điều nên kiểm tra trước khi kết hợp dữ liệu đó với dữ liệu nội bộ.

**Đáp án:** Kiểm tra xuất xứ, quyền sử dụng, độ tin cậy và mức độ cập nhật của dữ liệu; dùng siêu dữ liệu để hiểu định nghĩa trường, cấu trúc và cách thu thập. Việc này giúp nhận ra sai khác trước khi ghép.

### Câu 13

Đúng hay sai: Lọc dữ liệu sẽ sắp xếp các hàng theo thứ tự tăng dần.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lọc chỉ hiển thị hàng thỏa điều kiện. Sắp xếp mới thay đổi thứ tự theo chữ cái, số hoặc nhiều tiêu chí.

### Câu 14

Nêu một lợi ích của kiểm soát phiên bản khi nhiều người cùng làm việc với một tệp dữ liệu.

**Đáp án:** Kiểm soát phiên bản ghi nhận thay đổi và người thực hiện, hỗ trợ xem lại hoặc khôi phục phiên bản, đồng thời giảm nguy cơ ghi đè nhầm.

### Câu 15

Một học viên muốn phát triển nghề nghiệp phân tích dữ liệu. Nêu hai cách cộng đồng trực tuyến có thể hỗ trợ họ.

**Đáp án:** Họ có thể trao đổi kinh nghiệm, học kỹ năng mới, tìm bạn cộng tác hoặc mở rộng mối quan hệ nghề nghiệp để biết thêm cơ hội dự án và việc làm. Chia sẻ hồ sơ hoặc dự án rõ ràng giúp người khác hiểu năng lực của họ.

## 9. Tóm tắt kiến thức

- Bắt đầu bằng câu hỏi và mục tiêu; chọn nguồn, mẫu, định dạng và thời gian thu thập phù hợp.
- Kiểm tra tính chính xác, tính đại diện, độ tin cậy và tiêu chí ROCCC trước khi phân tích.
- Hiểu hàng, cột, dòng dữ liệu, trường, kiểu dữ liệu và cấu trúc rộng hoặc dài để tổ chức đúng.
- Dùng cơ sở dữ liệu quan hệ, khóa và siêu dữ liệu để liên kết, tìm hiểu và quản lý dữ liệu.
- Tôn trọng sự đồng ý, quyền riêng tư và tính minh bạch; bảo vệ dữ liệu bằng quyền truy cập, mã hóa hoặc ẩn danh phù hợp.
- Đặt tên, sắp xếp, lọc, lưu trữ và kiểm soát phiên bản để giảm sai sót và hỗ trợ cộng tác.
- Kết nối cộng đồng giúp học hỏi, chia sẻ kinh nghiệm và phát triển năng lực nghề nghiệp.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Khóa tiếp theo là Khóa 4: “Process Data from Dirty to Clean”, tập trung xử lý dữ liệu từ trạng thái chưa sạch đến sạch để sẵn sàng phân tích.
