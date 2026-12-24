---
id: "toan-hoc-may-2--01"
title: "Dữ liệu, mô hình và ý nghĩa của việc học"
description: "Phân biệt dữ liệu, mô hình và quá trình học, đồng thời biểu diễn ví dụ thành véc-tơ số và cặp đầu vào–nhãn."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "du-lieu", "mo-hinh", "hoc-co-giam-sat"]
objectives:
  - "Giải thích vai trò của dữ liệu, mô hình và quá trình học trong một hệ thống học máy."
  - "Biểu diễn tập dữ liệu có nhãn dưới dạng ma trận đầu vào và véc-tơ nhãn."
  - "So sánh đặc trưng, nhãn, định danh và cách mã hóa biến."
  - "Vận dụng tiêu chí dữ liệu chưa thấy để nhận xét một mô hình."
prerequisites:
  - "Khuyến nghị biết Đại số tuyến tính, giải tích nhiều biến, xác suất cơ bản, tối ưu hóa lồi nhập môn và kiến thức học máy cơ bản."
assessment: true
---

# Dữ liệu, mô hình và ý nghĩa của việc học

> [!SUMMARY] Tóm tắt nhanh
> Học máy nối dữ liệu với một quy tắc dự đoán, rồi đánh giá xem quy tắc ấy có hoạt động trên dữ liệu mới hay không. Bài này xây dựng ngôn ngữ chung về ví dụ, đặc trưng, nhãn, mô hình và hai giai đoạn huấn luyện–dự đoán.

## 1. Tổng quan

Một hệ thống học máy nhận dữ liệu, biểu diễn dữ liệu bằng những đại lượng phù hợp, rồi tìm một quy tắc để thực hiện nhiệm vụ. Ba thành phần trung tâm là dữ liệu, mô hình và quá trình học. Mô hình tốt không chỉ khớp những ví dụ đã dùng để xây dựng nó mà còn cần làm tốt trên dữ liệu chưa gặp. Đây là bài mở đầu cho bốn hướng chính của khóa: hồi quy, giảm chiều, ước lượng mật độ và phân loại.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của dữ liệu, mô hình và quá trình học trong một hệ thống học máy.
- [ ] Biểu diễn tập dữ liệu có nhãn dưới dạng ma trận đầu vào và véc-tơ nhãn.
- [ ] So sánh đặc trưng, nhãn, định danh và cách mã hóa biến.
- [ ] Vận dụng tiêu chí dữ liệu chưa thấy để nhận xét một mô hình.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết đại số tuyến tính, giải tích nhiều biến, xác suất cơ bản, tối ưu hóa lồi nhập môn và kiến thức học máy cơ bản; tuy vậy, các ký hiệu cần thiết sẽ được nhắc lại để bạn học độc lập.

Hai điều cần nhớ: véc-tơ là một dãy số có thứ tự; ma trận có thể dùng để xếp nhiều véc-tơ cùng chiều thành bảng. Một hàm số nhận đầu vào và trả về đầu ra, vì thế có thể dùng làm quy tắc dự đoán.

## 4. Thử đoán trước

1. Nếu mô hình dự đoán đúng mọi ví dụ đã học nhưng sai trên ví dụ mới, bạn có gọi nó là tốt không? Vì sao?
2. Mã bưu chính là chuỗi ký tự. Có thể xem nó như một con số đo khoảng cách không?
3. Tên khách hàng có nên là đặc trưng dự đoán mức chi tiêu không?

## 5. Kiến thức cốt lõi

### 5.1. Ba thành phần của học máy

**Data** (dữ liệu) là các quan sát liên quan đến nhiệm vụ. **Model** (mô hình) là một mô tả toán học về cách đầu vào liên hệ với đầu ra, hoặc về cấu trúc của dữ liệu. **Learning** (quá trình học) là thủ tục dùng dữ liệu để chọn hay điều chỉnh mô hình.

Hệ thống thường có hai nghĩa của cụm **machine learning algorithm** (thuật toán học máy). Ở giai đoạn huấn luyện, thuật toán nhận dữ liệu và tạo ra mô hình đã khớp tham số. Ở giai đoạn dự đoán, mô hình đã huấn luyện nhận đầu vào mới và trả kết quả. Hai việc liên quan nhưng không đồng nhất: huấn luyện tạo quy tắc; dự đoán áp dụng quy tắc.

```mermaid
flowchart LR
A["Dữ liệu huấn luyện"] --> B["Quá trình học"]
B --> C["Mô hình đã học"]
D["Đầu vào mới"] --> E["Dự đoán"]
C --> E
```

### 5.2. Ví dụ, đặc trưng và nhãn

Trong dữ liệu dạng bảng, mỗi hàng thường là một **example** (ví dụ) hay **data point** (điểm dữ liệu); mỗi cột mô tả một thuộc tính. Các thuộc tính đầu vào còn gọi là **feature** (đặc trưng), **attribute** (thuộc tính) hoặc **covariate** (biến đồng biến). Ký hiệu $x_n$ là ví dụ thứ $n$, với $n=1,\ldots,N$. Nếu mỗi ví dụ có $D$ đặc trưng số, thì $x_n\in\mathbb{R}^D$.

Trong **supervised learning** (học có giám sát), mỗi đầu vào $x_n$ đi cùng một **label** (nhãn) $y_n$, còn gọi là target (đích), response variable (biến đáp ứng) hoặc annotation (chú giải). Tập dữ liệu là các cặp $\{(x_1,y_1),\ldots,(x_N,y_N)\}$. Xếp các đầu vào theo hàng tạo ma trận $X\in\mathbb{R}^{N\times D}$. Có thuật toán lại thuận tiện hơn khi đặt ví dụ thành các cột; đó là quy ước biểu diễn, không phải thay đổi dữ liệu.

| Thành phần | Ký hiệu thường dùng | Ý nghĩa |
|---|---|---|
| Số ví dụ | $N$ | Số hàng quan sát |
| Số đặc trưng | $D$ | Số cột đầu vào |
| Ví dụ thứ $n$ | $x_n\in\mathbb{R}^D$ | Véc-tơ đầu vào |
| Nhãn thứ $n$ | $y_n$ | Kết quả cần dự đoán |
| Ma trận đầu vào | $X\in\mathbb{R}^{N\times D}$ | Mỗi hàng là một ví dụ |

### 5.3. Biểu diễn số cần có ý nghĩa

Máy tính cần một biểu diễn có thể xử lý. Dữ liệu thường được tổ chức dạng bảng gọn gàng, nhưng văn bản, chuỗi gen, nội dung ảnh của trang web hay đồ thị mạng xã hội không tự nhiên là bảng số. Chuyển chúng thành đặc trưng hữu ích là việc khó, thường đòi hỏi hiểu biết lĩnh vực và thiết kế cẩn thận; đây là một phần công việc khoa học dữ liệu.

Biến phân loại như giới tính có thể được mã hóa 0/1 hoặc -1/+1. Mã hóa không làm cho nhãn danh mục tự nhiên trở thành đại lượng đo lường. Bằng cấp có thể mang thứ tự cử nhân, thạc sĩ, tiến sĩ; mã bưu chính có thể chứa thông tin vùng địa lý. Chỉ dựa vào ký tự hoặc con số được gán mà không xét ý nghĩa sẽ tạo ra giả định sai.

Các cột số cũng cần xem xét đơn vị, thang đo và ràng buộc. Một khuyến nghị cơ bản, khi chưa có thông tin bổ sung và thích hợp với phương pháp, là dịch chuyển và co giãn từng cột sao cho trung bình thực nghiệm bằng 0, phương sai thực nghiệm bằng 1. Việc này không thay thế hiểu biết miền; cần tính các phép biến đổi từ dữ liệu huấn luyện rồi áp dụng nhất quán.

### 5.4. Khi nào một mô hình được xem là tốt?

“Tốt” phụ thuộc nhiệm vụ và thước đo. **Performance metric** (thước đo hiệu năng) có thể là độ chính xác cho phân loại hoặc khoảng cách tới giá trị đúng cho dự đoán số. Nguyên tắc định hướng là mô hình cần hoạt động tốt trên dữ liệu chưa thấy, chứ không chỉ ghi nhớ tập đã dùng để huấn luyện. Cách đo và các nguy cơ trong quá trình đánh giá sẽ được học kỹ hơn trong bài Rủi ro thực nghiệm, lớp giả thuyết và kiểm định chéo.

Bốn bài toán lớn trong khóa là hồi quy, giảm chiều, ước lượng mật độ và phân loại. Chúng dùng cùng ngôn ngữ dữ liệu–mô hình–học nhưng đặt câu hỏi khác nhau: dự đoán giá trị số, tìm biểu diễn ít chiều, mô tả phân bố dữ liệu, hay gán lớp.

## 6. Giải thích chi tiết

Hãy hình dung một bảng hồ sơ nhân sự giả định có tên, giới tính, bằng cấp, mã bưu chính, tuổi và lương năm. Bảng thô có thể chứa chữ và số với ý nghĩa khác nhau. Để dự đoán lương từ tuổi, tuổi là đầu vào $x_n$ còn lương là nhãn $y_n$. Đây là hồi quy vì nhãn là một đại lượng số. Tên có thể bị bỏ vì thường chỉ là định danh, không phải thông tin tổng quát hữu ích; bỏ tên cũng giúp giảm lộ thông tin cá nhân.

Một phép biến đổi số có thể làm thay đổi cách mô hình hiểu dữ liệu. Nếu mã hóa bằng cấp thành 1, 2, 3, cách đó ngầm thể hiện thứ tự; nhưng khoảng cách giữa các mức không nhất thiết có ý nghĩa như khoảng cách giữa tuổi 20 và 21. Với mã bưu chính, coi chuỗi là số có thể tạo ra trật tự giả. Có thể cần biểu diễn theo vùng, tọa độ hoặc đặc trưng khác dựa trên kiến thức miền.

> [!TIP] Mẹo
> Trước khi đưa một cột vào mô hình, hãy hỏi: cột này mô tả đối tượng, là kết quả cần dự đoán, hay chỉ là mã định danh? Câu trả lời quyết định vai trò của nó.

Chuẩn hóa thường giúp các thuật toán nhạy với thang đo làm việc ổn định hơn. Chẳng hạn, nếu một cột đo bằng đơn vị hàng nghìn còn cột khác chỉ nằm trong khoảng nhỏ, cột lớn có thể chi phối phép tính khoảng cách hoặc tối ưu. Tuy nhiên, chuẩn hóa không phải quy tắc máy móc cho mọi dữ liệu: biến phân loại và cột có ràng buộc đặc biệt cần xử lý phù hợp. Đặc biệt, thông tin từ dữ liệu kiểm tra không nên dùng để tính phép biến đổi trong quy trình đánh giá.

> [!WARNING] Cảnh báo
> Một mô hình khớp sát dữ liệu đã thấy chưa chứng minh nó dự đoán tốt. Cần đánh giá trên các ví dụ không tham gia việc điều chỉnh mô hình.

Độ chính xác cũng không phải thước đo dùng được cho mọi vấn đề. Dự đoán lương cần thước đo sai số số học; phân loại cần xem lỗi gán lớp. Vì vậy, định nghĩa “tốt” phải gắn với mục tiêu thực tế và cách đánh giá được xác định rõ.

## 7. Ví dụ minh họa

Giả sử một dịch vụ muốn dự đoán mức chi tiêu tháng từ số lần ghé cửa hàng và độ tuổi. Có ba bản ghi giả định:

| Lượt ghé $x_1$ | Tuổi $x_2$ | Chi tiêu $y$ |
|---:|---:|---:|
| 2 | 24 | 40 |
| 4 | 31 | 65 |
| 3 | 28 | 52 |

Các giá trị chỉ là ví dụ tính tay, không phải số liệu thực nghiệm.

1. Mỗi hàng là một ví dụ, nên $N=3$; có hai cột đầu vào, nên $D=2$.
2. Đầu vào hàng đầu là $x_1=(2,24)^\top$ và nhãn là $y_1=40$. Vì vậy $X$ có kích thước $3\times2$.
3. Quá trình học dùng ba cặp đầu vào–nhãn để điều chỉnh một mô hình. Chẳng hạn, mô hình tuyến tính có thể có dạng $\hat y=w_0+w_1x_1+w_2x_2$; hệ số được học từ dữ liệu, không được tự chọn để đảm bảo đúng mọi hàng.
4. Khi có đầu vào mới, giai đoạn dự đoán áp dụng các hệ số đã học để cho ra $\hat y$. Muốn biết mô hình có hữu ích, phải so sánh dự đoán với nhãn ở dữ liệu chưa dùng để học.

Lý do phân loại đây là hồi quy nằm ở kiểu nhãn: chi tiêu là số cần dự đoán. Nếu mục tiêu là dự đoán khách có quay lại hay không, nhãn sẽ là lớp và nhiệm vụ đổi thành phân loại.

## 8. Thực hành

Giả sử bảng đặt lịch khám có các cột: mã hồ sơ, số ngày từ lần khám trước, số lần bỏ hẹn, và có đến buổi hẹn tiếp theo hay không. Hãy tự xác định vai trò từng cột nếu mục tiêu là dự đoán việc có đến hẹn.

- [ ] Nêu một nhãn phù hợp và các đặc trưng đầu vào.
- [ ] Giải thích vì sao mã hồ sơ thường không nên là đặc trưng dự đoán.
- [ ] Cho biết ma trận đầu vào có $N$ hàng và bao nhiêu cột nếu có $N$ người và dùng hai đặc trưng.
- [ ] Nêu một cách đánh giá trên dữ liệu chưa thấy.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Nhãn là trạng thái có đến buổi hẹn, có thể mã hóa hai lớp. Hai đặc trưng là số ngày từ lần khám trước và số lần bỏ hẹn. Mã hồ sơ chủ yếu nhận diện người, có thể khiến mô hình ghi nhớ cá nhân và còn nhạy cảm về riêng tư. Ma trận có $N$ hàng, hai cột. Có thể đo tỷ lệ dự đoán đúng trên một tập đánh giá tách riêng; nếu hai lớp mất cân bằng, nên cân nhắc thêm thước đo khác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đặc trưng với nhãn** — đặc trưng là thông tin đầu vào; nhãn là kết quả cần dự đoán.
- **Nhầm mã số với đại lượng đo** — mã hóa bằng số không tự tạo ra thứ tự hay khoảng cách có ý nghĩa.
- **Nhầm hàng với cột** — trong quy ước $X\in\mathbb{R}^{N\times D}$, hàng là ví dụ và cột là đặc trưng.
- **Nhầm khớp dữ liệu huấn luyện với hiệu năng tổng quát** — cần kiểm tra trên dữ liệu chưa tham gia huấn luyện.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vai trò khác nhau của dữ liệu, mô hình và quá trình học.
2. Hãy mô tả một hàng và một cột trong ma trận dữ liệu của bạn.
3. Vì sao định danh có thể gây hại nếu dùng làm đặc trưng?
4. Bạn sẽ chọn thước đo nào cho nhiệm vụ dự đoán số, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong một tập dữ liệu dạng bảng, một hàng thường biểu diễn điều gì?

A. Một ví dụ hoặc điểm dữ liệu  
B. Một thuật toán huấn luyện hoàn chỉnh  
C. Một thước đo hiệu năng duy nhất  
D. Một tham số của mô hình  

**Đáp án:** A. **Giải thích:** Hàng thường là một quan sát; cột biểu diễn các đặc trưng.

### Câu 2

Tập có $N$ ví dụ, mỗi ví dụ có $D$ đặc trưng. Theo quy ước xếp ví dụ thành hàng, kích thước của $X$ là gì?

A. $D\times D$  
B. $N\times D$  
C. $D\times N$ trong mọi thuật toán  
D. $N\times N$  

**Đáp án:** B. **Giải thích:** Mỗi hàng là một ví dụ và mỗi cột là một đặc trưng.

### Câu 3

Với mục tiêu dự đoán mức tiêu thụ điện là một giá trị số, nhãn đóng vai trò nào?

A. Định danh của hộ gia đình  
B. Một đặc trưng đầu vào bắt buộc  
C. Đại lượng cần dự đoán  
D. Tên của thuật toán học  

**Đáp án:** C. **Giải thích:** Giá trị tiêu thụ là kết quả cần dự đoán, nên là nhãn trong bài toán hồi quy.

### Câu 4

Vì sao có thể bỏ cột tên người khỏi biểu diễn dùng cho dự đoán lương?

A. Tên luôn là biến liên tục  
B. Tên xác định chính xác lương  
C. Mô hình không xử lý được chuỗi nào  
D. Tên thường là định danh ít hữu ích và có thể liên quan riêng tư  

**Đáp án:** D. **Giải thích:** Định danh thường không cung cấp quy luật tổng quát cần thiết và việc bỏ nó có thể hỗ trợ bảo vệ riêng tư.

### Câu 5

Đúng hay sai: Mã hóa một biến phân loại bằng số khiến các giá trị đó luôn có khoảng cách toán học mang ý nghĩa thực tế (chọn nhiều).

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Con số mã hóa không tự đảm bảo thứ tự hoặc khoảng cách có ý nghĩa; cần xét cấu trúc của biến.

### Câu 6

Chọn các nhận định đúng về biểu diễn dữ liệu và đánh giá (chọn nhiều).

A. Mỗi cột của bảng có thể biểu diễn một đặc trưng.  
B. Mọi dữ liệu thực tế vốn đã là bảng số gọn gàng.  
C. Mô hình tốt cần được xem xét trên dữ liệu chưa thấy.  
D. Mọi cột số đều có đơn vị và thang đo không cần kiểm tra.  

**Đáp án:** A, C. **Giải thích:** Cột thường ứng với đặc trưng và khả năng tổng quát cần đánh giá trên dữ liệu mới; dữ liệu thô có thể phi bảng, còn đơn vị và thang đo cần được xem xét.

### Câu 7

Đúng hay sai: Trong hệ thống học máy, huấn luyện và dự đoán là hai tên gọi cho cùng một thao tác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Huấn luyện chọn hoặc điều chỉnh mô hình từ dữ liệu; dự đoán áp dụng mô hình đã học cho đầu vào.

### Câu 8

Giải thích ngắn vì sao một mô hình khớp tốt các ví dụ huấn luyện vẫn có thể chưa phải mô hình tốt.

**Đáp án:** Mô hình có thể ghi nhớ các ví dụ đã thấy nhưng hoạt động kém trên dữ liệu mới. Cần đánh giá bằng thước đo phù hợp trên dữ liệu chưa dùng để điều chỉnh mô hình.

## 12. Tóm tắt kiến thức

- Hệ thống học máy gồm dữ liệu, mô hình và quá trình học; huấn luyện khác với dự đoán.
- Mỗi ví dụ là véc-tơ đặc trưng; trong học có giám sát, ví dụ đi kèm nhãn.
- Với ví dụ xếp theo hàng, ma trận đầu vào có kích thước $N\times D$.
- Mã hóa số, đơn vị, thang đo và định danh cần được xem xét theo ý nghĩa miền.
- Mô hình cần được đánh giá trên dữ liệu chưa thấy bằng thước đo phù hợp với nhiệm vụ.
- Bốn hướng chính tiếp theo là hồi quy, giảm chiều, ước lượng mật độ và phân loại.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning
- Empirical risk minimization
- Biểu diễn dữ liệu dạng bảng và học có giám sát

## 14. Bài học tiếp theo

Tiếp theo, học [Rủi ro thực nghiệm, lớp giả thuyết và kiểm định chéo](./02-rui-ro-thuc-nghiem-lop-gia-thuyet-va-kiem-dinh-cheo.md) để hiểu cách định lượng hiệu năng và đánh giá mô hình trên dữ liệu chưa thấy.
