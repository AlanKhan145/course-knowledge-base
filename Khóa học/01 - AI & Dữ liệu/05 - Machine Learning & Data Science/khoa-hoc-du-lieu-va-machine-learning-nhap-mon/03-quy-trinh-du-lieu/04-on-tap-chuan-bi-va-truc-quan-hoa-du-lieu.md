---
id: "ds-ml--11"
title: "Ôn tập: Chuẩn bị và trực quan hóa dữ liệu"
description: "Hệ thống hóa quy trình chuẩn bị dữ liệu, chọn cách xử lý phù hợp và đọc các biểu đồ thường dùng trước khi xây dựng mô hình."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "tien-xu-ly-du-lieu", "truc-quan-hoa"]
objectives:
  - "Giải thích được các bước chính trong pipeline học máy và vai trò của thống kê khám phá."
  - "So sánh được cách xử lý đặc trưng số, thứ bậc, định danh và dữ liệu mất cân bằng."
  - "Phân biệt tương quan, đa cộng tuyến và quan hệ nhân quả."
  - "Chọn và diễn giải được các biểu đồ cơ bản phục vụ khám phá dữ liệu."
prerequisites:
  - "Trực quan hóa dữ liệu với Matplotlib"
assessment: true
---

# Ôn tập: Chuẩn bị và trực quan hóa dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các bước từ thu thập, khám phá, làm sạch và biến đổi dữ liệu đến trực quan hóa trước khi huấn luyện mô hình. Nắm chắc thứ tự và mục đích của từng bước giúp tránh đưa dữ liệu sai định dạng hoặc gây rò rỉ thông tin vào mô hình.

## 1. Tổng quan

Module này đi từ cách tổ chức quy trình dữ liệu đến thao tác khám phá và chuẩn bị dữ liệu, rồi dùng biểu đồ để nhìn ra phân phối, ngoại lai và quan hệ giữa các biến. Một pipeline học máy không chỉ là thuật toán: chất lượng dữ liệu đầu vào và cách đánh giá các lựa chọn xử lý cũng ảnh hưởng trực tiếp đến kết quả.

Bài ôn tập giúp bạn gom các ý thành một chuỗi quyết định. Trước tiên cần biết dữ liệu gồm những cột nào và mỗi cột có kiểu gì. Sau đó xử lý giá trị thiếu hoặc không hợp lệ, xem xét ngoại lai, biến đổi và mã hóa đặc trưng. Cuối cùng, biểu đồ hỗ trợ kiểm tra dữ liệu và truyền đạt điều quan sát được. Việc trực quan hóa không thay thế kiểm tra thống kê hay hiểu biết nghiệp vụ.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của từng bước trong quy trình học máy.
- [ ] Phân loại cách xử lý đặc trưng số, thứ bậc và định danh.
- [ ] Nhận diện nguy cơ từ đa cộng tuyến, mất cân bằng và giá trị bất thường.
- [ ] Chọn biểu đồ phù hợp để quan sát phân phối hoặc quan hệ giữa các biến.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Pipeline học máy và khám phá dữ liệu](./01-pipeline-hoc-may-va-kham-pha-du-lieu.md) để nhớ cách xem cấu trúc, kiểu dữ liệu và thống kê tóm tắt. Phần [Tiền xử lý: thiếu, ngoại lai, mã hóa và cân bằng](./02-tien-xu-ly-thieu-ngoai-lai-ma-hoa-va-can-bang.md) cung cấp nền tảng cho các lựa chọn làm sạch và biến đổi. Bạn cũng nên xem lại [Trực quan hóa dữ liệu với Matplotlib](./03-truc-quan-hoa-du-lieu-voi-matplotlib.md) để liên hệ tên biểu đồ với cách đọc chúng.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Thu thập dữ liệu"] --> B["Khám phá và thống kê"]
B --> C["Xử lý thiếu và ngoại lai"]
C --> D["Biến đổi và mã hóa"]
D --> E["Kiểm tra quan hệ và cân bằng"]
E --> F["Trực quan hóa"]
F --> G["Xây dựng mô hình"]
G --> H["Đánh giá"]
H --> I["Triển khai"]
```

Quy trình thường bắt đầu bằng thu thập dữ liệu, rồi dùng thống kê để hiểu dữ liệu trông như thế nào. Tiếp đó, xử lý dữ liệu thiếu hoặc không hợp lệ và cân nhắc ngoại lai. Biến đổi dữ liệu giúp đưa đặc trưng về biểu diễn phù hợp; mã hóa phụ thuộc vào loại đặc trưng. Trực quan hóa hỗ trợ kiểm tra và giải thích, còn xây dựng, đánh giá và triển khai mô hình là các bước sau đó.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Machine learning pipeline** (quy trình học máy) | Chuỗi bước từ thu thập dữ liệu, khám phá bằng thống kê, tiền xử lý và trực quan hóa đến xây dựng, đánh giá, triển khai mô hình. | Phát hiện kiểu cột trước khi mã hóa dữ liệu. |
| **Data collection** (thu thập dữ liệu) | Tập hợp dữ liệu cần thiết cho bài toán từ các nguồn phù hợp. | Ghi nhận các đặc trưng và nhãn trong bộ dữ liệu bệnh tiểu đường. |
| **Statistics** (thống kê) | Các phép tóm tắt giúp hiểu kích thước, kiểu và phân phối dữ liệu. | Xem thống kê tóm tắt và phân phối từng nhóm. |
| **Data preprocessing** (tiền xử lý dữ liệu) | Phát hiện và xử lý dữ liệu thiếu hoặc sai, ngoại lai, biến đổi đặc trưng, đa cộng tuyến và mất cân bằng khi phù hợp. | Điền giá trị thiếu bằng quy tắc được chọn trên tập huấn luyện. |
| **Missing or invalid values** (giá trị thiếu hoặc không hợp lệ) | Ô trống hoặc giá trị không thể chấp nhận theo ý nghĩa, miền giá trị hay quy tắc của cột. | Tuổi âm trong cột tuổi có thể là không hợp lệ. |
| **Outlier** (giá trị ngoại lai) | Quan sát khác biệt rõ so với phần lớn dữ liệu; cần điều tra trước khi loại hoặc biến đổi. | Một phép đo rất xa phần còn lại có thể là lỗi nhập liệu hoặc trường hợp thật. |
| **Data transformation** (biến đổi dữ liệu) | Thay đổi cách biểu diễn hoặc thang đo để dữ liệu phù hợp hơn với phân tích hay mô hình. | Chuẩn hóa đặc trưng số. |
| **MinMaxScaler** (bộ co giãn Min-Max) | Đưa giá trị số về một khoảng xác định, thường dùng khoảng từ 0 đến 1; khoảng này không phải cam kết rằng dữ liệu mới luôn nằm trong đó. | Giá trị nhỏ nhất và lớn nhất của tập dùng để khớp bộ biến đổi được ánh xạ về hai đầu khoảng. |
| **StandardScaler** (bộ chuẩn hóa theo độ lệch chuẩn) | Trừ trung bình và chia cho độ lệch chuẩn của dữ liệu dùng để khớp bộ biến đổi. | Một giá trị bằng trung bình được biến đổi thành 0. |
| **Ordinal feature** (đặc trưng thứ bậc) | Đặc trưng phân loại mà các mức có thứ tự có ý nghĩa. | Mức thấp, vừa, cao. |
| **OrdinalEncoder** (bộ mã hóa thứ bậc) | Ánh xạ mỗi mức thứ bậc sang một mã số, bảo toàn thứ tự được chỉ định. | Thấp, vừa, cao lần lượt được mã hóa theo thứ tự. |
| **Nominal feature** (đặc trưng định danh) | Đặc trưng phân loại mà các nhóm không có thứ tự tự nhiên. | Màu đỏ, xanh lá, xanh dương. |
| **One-hot encoding** (mã hóa one-hot) | Biểu diễn mỗi nhóm định danh bằng một cột nhị phân riêng, có thể tạo ma trận thưa khi có nhiều nhóm. | Màu đỏ được biểu diễn bằng một vị trí bật trong vector. |
| **Hash encoding** (mã hóa băm) | Dùng hàm băm ánh xạ nhóm vào một số vị trí cố định; tiết kiệm số cột nhưng có thể va chạm và không khôi phục được ánh xạ gốc đầy đủ. | Hai quốc gia có thể rơi vào cùng vị trí băm. |
| **Word embedding** (nhúng từ) | Biểu diễn từ bằng vector số học để mô hình có thể học quan hệ phân bố giữa các từ; thường cần mô hình nhúng và có thể dùng nhiều chiều. | Các từ có ngữ cảnh gần nhau có thể có vector gần nhau. |
| **Correlation** (tương quan) | Mức độ và chiều của quan hệ tuyến tính giữa hai biến; hệ số tương quan nằm trong khoảng từ -1 đến 1. Tương quan không chứng minh nhân quả. | Hai đặc trưng tăng cùng chiều có thể có tương quan dương. |
| **Multicollinearity** (đa cộng tuyến) | Tình trạng hai hoặc nhiều đặc trưng có quan hệ tuyến tính mạnh với nhau; có thể làm việc diễn giải hệ số hồi quy kém ổn định. | Hai cột gần như đo cùng một đại lượng. |
| **Over-sampling** (tăng mẫu lớp thiểu số) | Tăng số mẫu của lớp ít gặp, bằng cách lặp hoặc tạo mẫu theo phương pháp phù hợp. | Bổ sung biểu diễn cho lớp thiểu số trong tập huấn luyện. |
| **Under-sampling** (giảm mẫu lớp đa số) | Giảm số mẫu của lớp thường gặp để cân bằng tương đối số lượng giữa các lớp. | Chọn bớt mẫu lớp đa số trong tập huấn luyện. |
| **Histogram** (biểu đồ tần suất) | Chia giá trị số thành các khoảng và hiển thị số lượng quan sát trong từng khoảng. | Nhìn hình dạng phân phối của một đặc trưng. |
| **Density plot** (biểu đồ mật độ) | Đường cong ước lượng hình dạng phân phối liên tục của dữ liệu. | So sánh hình dạng phân phối giữa các nhóm. |
| **Box plot** (biểu đồ hộp) | Tóm tắt trung vị, tứ phân vị và độ phân tán; các điểm xa có thể được đánh dấu là ngoại lai theo quy tắc biểu đồ. | So sánh trung vị của một đặc trưng giữa các nhóm. |
| **Correlation matrix plot** (biểu đồ ma trận tương quan) | Biểu diễn hệ số tương quan giữa nhiều cặp biến trong một ma trận. | Tìm các cặp đặc trưng có tương quan tuyến tính mạnh. |
| **Scatter matrix plot** (ma trận biểu đồ phân tán) | Tập hợp biểu đồ phân tán cho nhiều cặp đặc trưng, thường kèm phân phối trên đường chéo. | Quan sát quan hệ từng cặp đặc trưng số. |
| **Matplotlib** (thư viện vẽ biểu đồ) | Thư viện Python thường dùng để tạo và tùy chỉnh biểu đồ dữ liệu. | Dùng biểu đồ hộp để so sánh các nhóm. |

Khi rà soát dữ liệu, hãy kiểm tra kiểu của từng cột trước khi áp dụng phép biến đổi. Trong ví dụ bộ dữ liệu bệnh tiểu đường của tài liệu khóa học, tất cả đặc trưng và biến mục tiêu đều là dữ liệu số; có hai đặc trưng kiểu số thực, các cột còn lại là số nguyên. Đây là mô tả của bộ dữ liệu trong tài liệu, không phải quy tắc cho mọi bộ dữ liệu.

Với đặc trưng số, MinMaxScaler và StandardScaler thay đổi thang đo theo cách khác nhau. Với đặc trưng phân loại, cần phân biệt thứ bậc với định danh: gán số tùy tiện cho màu sắc có thể khiến mô hình hiểu nhầm rằng chúng có trật tự. One-hot encoding tạo nhiều cột và có thể thưa; hash encoding gọn hơn nhưng có va chạm; word embedding biểu diễn bằng vector có thể học quan hệ, song thường cần mô hình nhúng và số chiều có thể lớn.

Hệ số tương quan nằm trong $[-1, 1]$. Theo quy ước thường dùng trong tài liệu khóa học, tương quan lớn hơn 0,7 hoặc nhỏ hơn -0,7 giữa các đặc trưng có thể gợi ý đa cộng tuyến; đây là dấu hiệu sàng lọc, không phải ngưỡng phổ quát. Cân bằng lớp bằng tăng mẫu hoặc giảm mẫu cần thực hiện cẩn thận, đặc biệt chỉ trên dữ liệu huấn luyện để tránh rò rỉ thông tin.

## 6. Ví dụ minh họa

**Giả sử** bộ dữ liệu có cột `muc_do` gồm thấp, vừa, cao và cột `mau` gồm đỏ, xanh, đen. Câu hỏi là chọn cách mã hóa. `muc_do` có thứ tự nên OrdinalEncoder là lựa chọn tự nhiên nếu thứ tự được định nghĩa rõ. `mau` không có thứ tự tự nhiên nên one-hot encoding phù hợp hơn; gán đỏ=1, xanh=2, đen=3 sẽ tạo thứ tự giả. Hash encoding cũng có thể dùng với nhiều nhóm, nhưng cần nhớ nguy cơ va chạm và không có nghịch đảo đầy đủ.

**Giả sử** hai đặc trưng số có hệ số tương quan tính được là 0,82. Theo quy ước sàng lọc nêu trên, cặp này đáng được kiểm tra về đa cộng tuyến vì tương quan vượt 0,7. Không thể kết luận một đặc trưng gây ra đặc trưng kia. Đáp án kiểu “chắc chắn có quan hệ nhân quả” sai vì tương quan chỉ mô tả liên hệ tuyến tính, còn kết luận đa cộng tuyến cần xem xét bối cảnh và toàn bộ tập đặc trưng.

**Giả sử** lớp hiếm chỉ xuất hiện ít hơn lớp còn lại trong tập huấn luyện. Over-sampling tăng biểu diễn lớp hiếm; under-sampling giảm bớt mẫu lớp nhiều. Hai cách đều nhắm đến mất cân bằng nhưng có đánh đổi: lặp mẫu có thể làm mô hình ghi nhớ, còn bỏ mẫu có thể làm mất thông tin. Chúng không thay thế việc đánh giá phù hợp, và không được cân bằng trước khi tách tập nếu thao tác làm lộ thông tin giữa các tập.

## 7. Những lỗi thường gặp

- **Giá trị thiếu và ngoại lai:** ô trống cần được xử lý theo quy tắc; một giá trị rất lớn không mặc nhiên là lỗi. Kiểm tra đơn vị, quy trình đo và ngữ cảnh trước khi loại bỏ.
- **Thứ bậc và định danh:** thứ tự thấp-vừa-cao có ý nghĩa; màu sắc không có thứ tự. Mã số của nhãn định danh không tự mang ý nghĩa số học.
- **Tương quan và nhân quả:** tương quan mô tả biến thiên tuyến tính cùng nhau; không chứng minh biến này tạo ra biến kia.
- **Tương quan và đa cộng tuyến:** tương quan thường xét hai biến; đa cộng tuyến nói về quan hệ giữa các đặc trưng trong mô hình, có thể liên quan đến nhiều biến.
- **Tăng mẫu và giảm mẫu:** một cách tăng biểu diễn lớp ít gặp, cách kia giảm lớp thường gặp. Cả hai cần tách biệt khỏi tập kiểm tra.
- **Histogram và density plot:** histogram đếm quan sát theo khoảng; density plot làm mượt phân phối. Hình dạng đường mật độ phụ thuộc cách ước lượng.
- **Box plot và biểu đồ phân tán:** box plot tóm tắt một biến theo nhóm; biểu đồ phân tán cho thấy quan hệ giữa hai biến số.
- **Co giãn và chuẩn hóa:** MinMaxScaler đưa dữ liệu về khoảng theo cực trị; StandardScaler căn theo trung bình và độ lệch chuẩn. Ngoại lai có thể ảnh hưởng mạnh đến cả hai.

## 8. Câu hỏi ôn tập

### Câu 1

Thứ tự nào mô tả hợp lý chuỗi bước chính của pipeline học máy trong module?

A. Thu thập, thống kê khám phá, tiền xử lý, trực quan hóa, xây dựng, đánh giá, triển khai  
B. Triển khai, thu thập, đánh giá, trực quan hóa, tiền xử lý, xây dựng  
C. Thống kê, triển khai, thu thập, xây dựng, tiền xử lý, đánh giá  
D. Trực quan hóa, đánh giá, thu thập, triển khai, thống kê, xây dựng  

**Đáp án:** A. **Giải thích:** A đi từ dữ liệu đầu vào qua khám phá và chuẩn bị đến mô hình. Các lựa chọn khác đặt triển khai hoặc đánh giá trước khi dữ liệu và mô hình được chuẩn bị.

### Câu 2

Trong bộ dữ liệu bệnh tiểu đường được mô tả trong tài liệu khóa học, nhận định nào đúng về kiểu dữ liệu?

A. Tất cả đặc trưng là chuỗi, còn biến mục tiêu là số thực.  
B. Tất cả đặc trưng và biến mục tiêu là số; có hai đặc trưng kiểu số thực, còn lại là số nguyên.  
C. Biến mục tiêu là định danh, còn mọi đặc trưng là thứ bậc.  
D. Chỉ hai đặc trưng là số nguyên, các cột còn lại là số thực.  

**Đáp án:** B. **Giải thích:** Mô tả của bộ dữ liệu nêu tất cả đặc trưng và biến mục tiêu là số, với hai đặc trưng kiểu số thực và phần còn lại kiểu số nguyên. Các phương án khác đảo hoặc thay đổi thông tin này.

### Câu 3

Cần xem phân phối của một đặc trưng số bằng cách đếm số quan sát trong các khoảng giá trị. Biểu đồ nào phù hợp nhất?

A. Biểu đồ hộp  
B. Biểu đồ ma trận tương quan  
C. Histogram  
D. Ma trận biểu đồ phân tán  

**Đáp án:** C. **Giải thích:** Histogram chia miền giá trị thành các khoảng và biểu diễn tần suất. Biểu đồ hộp tóm tắt trung vị và tứ phân vị; hai loại ma trận tập trung vào nhiều biến hoặc quan hệ cặp.

### Câu 4

Đặc trưng thứ bậc gồm các mức “thấp”, “vừa”, “cao”. Công cụ nào phù hợp để mã hóa khi thứ tự này đã được xác định?

A. Hash encoding  
B. One-hot encoding bắt buộc cho mọi dữ liệu phân loại  
C. StandardScaler  
D. OrdinalEncoder  

**Đáp án:** D. **Giải thích:** OrdinalEncoder ánh xạ các mức theo thứ tự đã định. StandardScaler dành cho biến đổi số; one-hot có thể dùng nhưng không bảo toàn thứ tự dưới dạng mã thứ bậc; hash encoding không biểu đạt thứ tự.

### Câu 5

Một cột quốc gia có các giá trị USA, UK, Korea, Russia và không có thứ tự tự nhiên. (chọn nhiều) Những nhận định nào đúng?

A. One-hot encoding tạo biểu diễn nhị phân theo nhóm và có thể làm dữ liệu thưa.  
B. Có thể gán 1, 2, 3, 4 tùy ý mà không tạo ra hàm ý thứ tự.  
C. Hash encoding tiết kiệm số cột nhưng có thể xảy ra va chạm.  
D. Hash encoding luôn khôi phục chính xác quốc gia ban đầu từ mã.  

**Đáp án:** A, C. **Giải thích:** One-hot tạo cột chỉ báo và thường có thể thưa; hash encoding có nguy cơ nhiều nhóm cùng ánh xạ vào vị trí. Gán mã thứ tự tùy tiện có thể tạo hàm ý giả, còn hash không bảo đảm nghịch đảo chính xác.

### Câu 6

Đúng hay sai: Hệ số tương quan trong khoảng từ -1 đến 1 có thể chứng minh rằng một biến gây ra biến còn lại.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan mô tả quan hệ tuyến tính, không xác lập quan hệ nhân quả. Cần thiết kế hoặc bằng chứng phù hợp để kết luận nhân quả.

### Câu 7

Theo quy ước sàng lọc được nêu trong module, một cặp đặc trưng có tương quan -0,76 thì nên được xem xét điều gì?

A. Cặp chắc chắn không có quan hệ tuyến tính vì hệ số âm.  
B. Có thể có dấu hiệu đa cộng tuyến cần kiểm tra thêm.  
C. Một đặc trưng chắc chắn gây ra đặc trưng kia.  
D. Dữ liệu phải được loại bỏ ngay mà không cần xem xét.  

**Đáp án:** B. **Giải thích:** Tương quan nhỏ hơn -0,7 có thể là dấu hiệu cần kiểm tra đa cộng tuyến. Dấu âm vẫn thể hiện quan hệ tuyến tính; nó không chứng minh nhân quả hay tự động yêu cầu loại dữ liệu.

### Câu 8

**Giả sử** tập huấn luyện có một lớp ít mẫu hơn rõ rệt. Nhóm muốn tăng biểu diễn của lớp ít gặp mà không bỏ các mẫu lớp nhiều. Nên cân nhắc phương pháp nào?

A. Under-sampling lớp ít gặp  
B. StandardScaler trên nhãn  
C. Loại toàn bộ lớp nhiều  
D. Over-sampling lớp ít gặp  

**Đáp án:** D. **Giải thích:** Over-sampling tăng số mẫu hoặc biểu diễn của lớp thiểu số. Under-sampling nhắm giảm lớp đa số; scaler không giải quyết mất cân bằng nhãn.

### Câu 9

Đúng hay sai: Box plot thường tóm tắt trung vị và các tứ phân vị, đồng thời có thể đánh dấu điểm xa là ngoại lai theo quy tắc biểu đồ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là các thành phần thường thấy của biểu đồ hộp. Điểm bị đánh dấu là ngoại lai theo quy tắc biểu đồ vẫn cần được diễn giải trong ngữ cảnh.

### Câu 10

**Giả sử** một nhóm muốn xem nhanh hệ số tương quan của nhiều cặp đặc trưng số, còn nhóm khác muốn xem các đám điểm cho từng cặp đặc trưng. Cặp biểu đồ nào khớp mục đích?

A. Ma trận tương quan; ma trận biểu đồ phân tán  
B. Histogram; biểu đồ hộp  
C. Density plot; histogram  
D. Biểu đồ hộp; ma trận tương quan  

**Đáp án:** A. **Giải thích:** Ma trận tương quan tóm tắt hệ số giữa các cặp; scatter matrix cho các biểu đồ phân tán theo cặp. Hai biểu đồ còn lại chủ yếu tóm tắt phân phối.

### Câu 11

Điền tên phù hợp: “Trừ trung bình rồi chia cho độ lệch chuẩn” là phép biến đổi của công cụ nào?

A. MinMaxScaler  
B. One-hot encoding  
C. StandardScaler  
D. OrdinalEncoder  

**Đáp án:** C. **Giải thích:** StandardScaler căn dữ liệu theo trung bình và độ lệch chuẩn. MinMaxScaler dùng các cực trị để co giãn về khoảng; hai encoder xử lý dữ liệu phân loại.

### Câu 12

Đúng hay sai: Nếu một giá trị nằm xa phần lớn quan sát, ta luôn phải xóa nó trước khi kiểm tra bối cảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giá trị xa có thể do lỗi nhập liệu, nhưng cũng có thể là trường hợp thật. Cần kiểm tra nguồn gốc, đơn vị và ý nghĩa trước khi quyết định.

### Câu 13

Nêu điểm khác nhau chính giữa over-sampling và under-sampling khi xử lý mất cân bằng lớp.

**Đáp án:** Over-sampling tăng số mẫu hoặc biểu diễn của lớp thiểu số; under-sampling giảm số mẫu của lớp đa số. Cả hai nên được áp dụng riêng trong tập huấn luyện và đánh giá bằng quy trình phù hợp.

### Câu 14

Một biểu đồ density plot và histogram của cùng một đặc trưng có thể trông khác nhau. Nêu lý do ngắn gọn.

**Đáp án:** Histogram đếm dữ liệu theo các khoảng, còn density plot ước lượng và làm mượt hình dạng phân phối. Cách chia khoảng hoặc cách ước lượng mật độ có thể làm hình dạng thể hiện khác nhau.

## 9. Tóm tắt kiến thức

- Pipeline nối thu thập, khám phá thống kê, tiền xử lý, trực quan hóa, xây dựng, đánh giá và triển khai.
- Kiểm tra kiểu dữ liệu và thống kê tóm tắt trước khi chọn cách biến đổi.
- Xử lý thiếu, sai và ngoại lai dựa trên ý nghĩa dữ liệu; không loại bỏ máy móc.
- Dùng cách mã hóa phù hợp: thứ bậc cần giữ thứ tự, định danh không nên gán thứ tự giả.
- Tương quan mạnh giữa các đặc trưng có thể gợi ý đa cộng tuyến, nhưng tương quan không chứng minh nhân quả.
- Histogram, density plot, box plot và các ma trận biểu đồ trả lời những câu hỏi khám phá khác nhau.

## 10. Bài học tiếp theo

Tiếp tục với [Thuật toán hồi quy và phân loại](../04-thuat-toan/01-thuat-toan-hoi-quy-va-phan-loai.md) để tìm hiểu cách mô hình học từ các đặc trưng đã được chuẩn bị.
