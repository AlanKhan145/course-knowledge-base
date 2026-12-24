---
id: "ibm-ml--05"
title: "Hồi quy tuyến tính đơn biến"
description: "Giải thích và vận dụng mô hình đường thẳng để dự đoán một giá trị liên tục từ một đặc trưng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "hoi-quy", "tuyen-tinh"]
objectives:
  - "Giải thích hồi quy và phân biệt hồi quy đơn với hồi quy bội."
  - "Diễn giải hệ số góc, hệ số chặn và phần dư của hồi quy tuyến tính đơn."
  - "Tính dự đoán và sai số bình phương trung bình từ ví dụ nhỏ."
  - "Vận dụng OLS và scikit-learn để xây dựng mô hình hồi quy đơn."
prerequisites:
  - "Ôn tập: Giới thiệu học máy"
assessment: true
---

# Hồi quy tuyến tính đơn biến
> [!SUMMARY] Tóm tắt nhanh
> Hồi quy dùng các đặc trưng để dự đoán một đại lượng liên tục. Bài này tập trung vào đường thẳng nối một đầu vào với một đầu ra, cách diễn giải sai số và cách tìm đường phù hợp.

## 1. Tổng quan

Trong học có giám sát, dữ liệu huấn luyện gồm đầu vào và giá trị cần dự đoán. Khi giá trị cần dự đoán là một con số liên tục, ta thường đặt bài toán hồi quy. Hồi quy tuyến tính đơn biến là mô hình cơ bản: dùng một đặc trưng để dự đoán một mục tiêu bằng một đường thẳng. Đây là nền tảng để sang hồi quy nhiều biến, đa thức và phi tuyến, rồi đối chiếu với hồi quy logistic ở các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích hồi quy và phân biệt hồi quy đơn với hồi quy bội.
- [ ] Diễn giải hệ số góc, hệ số chặn và phần dư của hồi quy tuyến tính đơn.
- [ ] Tính dự đoán và sai số bình phương trung bình từ ví dụ nhỏ.
- [ ] Vận dụng OLS và scikit-learn để xây dựng mô hình hồi quy đơn.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ nội dung [Ôn tập: Giới thiệu học máy](../01-gioi-thieu-hoc-may/04-on-tap-gioi-thieu-hoc-may.md), đặc biệt là cách phân biệt đặc trưng đầu vào và mục tiêu. Hai ý cần thiết: mục tiêu là đại lượng mô hình cần dự đoán; dữ liệu huấn luyện cho mô hình ví dụ về đầu vào cùng mục tiêu tương ứng.

## 4. Thử đoán trước

1. Nếu dung tích động cơ tăng thì lượng CO2 có nhất thiết tăng đúng một mức cố định không?
2. Một điểm nằm xa đường dự đoán cho biết điều gì?
3. Dự đoán doanh số là hồi quy hay phân loại?

## 5. Kiến thức cốt lõi

### 5.1. Hồi quy dự đoán đại lượng liên tục

**Regression** (hồi quy) là phương pháp học có giám sát mô tả mối quan hệ giữa một **continuous target variable** (biến mục tiêu liên tục) và các **explanatory features** (đặc trưng giải thích). “Liên tục” nghĩa là mục tiêu có thể nhận nhiều giá trị số trong một khoảng, chẳng hạn lượng khí thải, doanh thu hoặc diện tích. Hồi quy khác với phân loại: phân loại chọn nhãn như “đạt/không đạt”, còn hồi quy ước lượng một lượng số.

Bộ dữ liệu ô tô có thể gồm dung tích động cơ, số xi-lanh, mức tiêu thụ nhiên liệu và lượng CO2. Câu hỏi là liệu có thể dự đoán CO2 của xe mới từ các đặc trưng ấy không. Có thể dùng hồi quy để ước lượng một giá trị liên tục, miễn là dữ liệu và đặc trưng có ích cho mục tiêu.

Hồi quy có nhiều ứng dụng: dự báo doanh số năm từ số khách hàng, khách tiềm năng và lịch sử đơn hàng; ước lượng giá nhà từ diện tích, số phòng ngủ và vị trí; dự đoán khi máy móc cần bảo trì; ước lượng thu nhập từ giờ làm, học vấn, nghề nghiệp, tuổi và kinh nghiệm. Trong môi trường, đặc trưng như nhiệt độ, độ ẩm, gió và áp suất có thể hỗ trợ dự đoán lượng mưa; mô hình cũng có thể ước lượng xác suất hoặc mức độ cháy rừng. Trong y tế công cộng, mô hình có thể hỗ trợ dự đoán sự lây lan dịch bệnh hoặc nguy cơ mắc tiểu đường, bệnh tim mạch và ung thư. Với kết quả nguy cơ, cần phân biệt dự đoán xác suất với chẩn đoán y khoa.

### 5.2. Hồi quy đơn và hồi quy bội

**Simple regression** (hồi quy đơn) dùng một biến độc lập để dự đoán biến phụ thuộc. **Multiple regression** (hồi quy bội) dùng nhiều biến độc lập. Mỗi loại có thể mô tả quan hệ tuyến tính hoặc phi tuyến. Ví dụ hồi quy đơn có thể dự đoán CO2 từ dung tích động cơ; hồi quy bội có thể dùng cả dung tích động cơ và số xi-lanh.

| Loại | Số biến đầu vào | Ví dụ | Dạng quan hệ |
|---|---:|---|---|
| Hồi quy đơn | Một | CO2 từ dung tích động cơ | Tuyến tính hoặc phi tuyến |
| Hồi quy bội | Nhiều | CO2 từ dung tích và số xi-lanh | Tuyến tính bội hoặc phi tuyến bội |

Các thuật toán hồi quy phổ biến không chỉ có đường thẳng. Hồi quy đa thức biểu diễn đường cong qua các biến đổi lũy thừa của đầu vào. Random Forest, XGBoost, K-nearest neighbors (KNN), Support Vector Machines (SVM) và mạng nơ-ron cũng có thể được dùng cho bài toán hồi quy. Chi tiết các họ mô hình này sẽ được học ở các phần sau.

### 5.3. Đường thẳng của hồi quy đơn biến

**Simple linear regression** (hồi quy tuyến tính đơn biến) mô tả quan hệ tuyến tính giữa một đầu vào và một đầu ra liên tục. Ta ký hiệu đầu vào là $x_1$, đầu ra thực tế là $y$, và dự đoán là $\hat{y}$. Mô hình có dạng:

$$\hat{y} = \theta_0 + \theta_1 x_1$$

Trong đó $\theta_0$ là **intercept** (hệ số chặn, còn gọi là bias), tức giá trị dự đoán khi đầu vào bằng 0; $\theta_1$ là **slope** (hệ số góc), biểu thị dự đoán thay đổi bao nhiêu khi $x_1$ tăng một đơn vị. Ý nghĩa đơn vị phụ thuộc cách đo. Nếu $x_1$ đo bằng lít động cơ, hệ số góc là mức CO2 dự đoán thay đổi trên mỗi lít.

### 5.4. Quan sát dữ liệu và chọn đường phù hợp

Ta có thể đặt mỗi xe thành một điểm trên biểu đồ phân tán: trục ngang là dung tích động cơ, trục dọc là lượng CO2. Nếu các điểm có xu hướng đi lên, một đường thẳng dốc lên có thể tóm tắt xu hướng. Tuy nhiên, đường không cần đi qua mọi điểm; dữ liệu thật thường phân tán quanh đường.

```mermaid
flowchart LR
  A["Đặc trưng x"] --> B["Mô hình đường thẳng"]
  B --> C["Dự đoán y mũ"]
  D["Giá trị thực y"] --> E["Phần dư"]
  C --> E
  E --> F["MSE"]
  F --> G["Chọn hệ số phù hợp"]
```

### 5.5. Phần dư và MSE

**Residual** (phần dư) là chênh lệch có dấu giữa giá trị thực và giá trị dự đoán, $e_i = y_i - \hat{y}_i$. Trên biểu đồ, đó là khoảng cách thẳng đứng từ điểm dữ liệu đến đường dự đoán. Khoảng cách này có thể dương hoặc âm; khi mô tả độ lớn sai số, ta xét độ lớn hoặc bình phương phần dư.

**Mean Squared Error (MSE)** (sai số bình phương trung bình) là trung bình bình phương phần dư:

$$\mathrm{MSE} = \frac{1}{n}\sum_{i=1}^{n}(y_i - \hat{y}_i)^2$$

Bình phương khiến sai số âm và dương không triệt tiêu nhau, đồng thời phạt mạnh các sai số lớn. Mục tiêu khi khớp đường theo MSE là tìm hệ số làm tổng bình phương phần dư nhỏ nhất.

### 5.6. OLS và hệ số

**Ordinary Least Squares (OLS)** (bình phương tối thiểu thông thường) là cách chọn hệ số để tối thiểu hóa tổng bình phương phần dư. Với hồi quy tuyến tính đơn có hệ số chặn, hệ số góc có thể tính từ hiệp phương sai của $x,y$ chia cho phương sai của $x$; hệ số chặn được tính bằng trung bình mục tiêu trừ hệ số góc nhân trung bình đầu vào. Vì vậy đường OLS đi qua điểm $(\bar{x}, \bar{y})$.

Trong ví dụ ô tô của khóa học, mô hình khớp có hệ số góc $\theta_1 \approx 39$ và hệ số chặn $\theta_0 \approx 125{,}7$, tức $\hat{y}=125{,}7+39x_1$. Hai con số này chỉ đúng cho bộ dữ liệu đó, không phải hằng số chung.

## 6. Giải thích chi tiết

Với mô hình minh họa trên, dung tích $2{,}4$ cho dự đoán CO2 là $219{,}3$. Dung tích $5{,}4$ cho dự đoán $336{,}3$; nếu giá trị đo được là $250$ thì phần dư (thực trừ dự đoán) là $250-336{,}3=-86{,}3$, còn độ lớn sai số là $86{,}3$. Sai số cho biết dự đoán cách giá trị thực bao xa, nhưng riêng một điểm không nói lên hiệu quả chung của mô hình.

> [!TIP] Đọc hệ số
> Hãy đọc hệ số góc cùng đơn vị đầu vào và đầu ra. Hệ số góc dương nghĩa là dự đoán tăng khi đầu vào tăng; nó không chứng minh đầu vào là nguyên nhân.

MSE gộp sai lệch của nhiều ví dụ thành một con số. Vì bình phương, MSE có đơn vị bình phương của mục tiêu và nhạy với ngoại lệ. Một giá trị MSE thấp hơn thường có nghĩa các dự đoán trên tập đang xét gần dữ liệu hơn, nhưng không đảm bảo dự đoán tốt trên dữ liệu mới. Cần đánh giá trên dữ liệu chưa dùng để khớp, nội dung này sẽ được phát triển ở module đánh giá.

> [!WARNING] Ngoại lệ lớn
> Một điểm ngoại lệ có thể kéo đường OLS về phía nó vì sai số được bình phương. Hãy kiểm tra dữ liệu và hiểu nguyên nhân trước khi loại bỏ điểm; ngoại lệ có thể là lỗi đo hoặc một trường hợp thật cần mô hình phản ánh.

Hồi quy tuyến tính đơn dễ hiểu, dễ triển khai, và thường không cần tinh chỉnh siêu tham số để tìm đường OLS. Việc tính toán nhanh trên tập dữ liệu nhỏ. Mặt hạn chế là mô hình quá đơn giản nếu quan hệ cong hoặc có cấu trúc phức tạp; một đặc trưng có thể bỏ sót thông tin quan trọng. Đường thẳng cũng nhạy cảm với ngoại lệ. “Tuyến tính” mô tả dạng quan hệ mà mô hình biểu diễn, không có nghĩa mọi điểm dữ liệu phải nằm chính xác trên đường.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn dự đoán CO2 từ dung tích động cơ và đang dùng đường minh họa $\hat{y}=125.7+39x_1$.

1. Với dung tích $2.4$, nhân hệ số góc với đầu vào: $39\times2.4=93.6$.
2. Cộng hệ số chặn: $125.7+93.6=219.3$, đây là lượng CO2 dự đoán.
3. Với dung tích $5.4$: $125.7+39\times5.4=336.3$. Nếu giá trị thực là $250$, phần dư là $250-336.3=-86.3$, độ lớn sai số là $86.3$.
4. Kết luận: thế đầu vào vào công thức để dự đoán, rồi so với giá trị thực. Phần dư âm nghĩa là mô hình dự đoán cao hơn thực tế.

Trong thực hành, có thể để thư viện ước lượng hệ số từ dữ liệu. Mỗi hàng là một xe; `X` phải là mảng hai chiều dù chỉ có một cột đặc trưng, còn `y` là mục tiêu:

```python
from sklearn.linear_model import LinearRegression

X = [[1.6], [2.0], [2.4], [3.0]]
y = [150, 180, 210, 240]

model = LinearRegression()
model.fit(X, y)

prediction = model.predict([[2.4]])
print(prediction[0])
```

Các con số trên chỉ là dữ liệu giả định để minh họa cú pháp, không phải kết quả thực nghiệm. `fit` học hệ số từ các cặp đầu vào–mục tiêu; `predict` ước lượng cho một đầu vào mới. Không nên dùng cùng dữ liệu để vừa khớp vừa tuyên bố mô hình tổng quát tốt.

## 8. Thực hành

Một đường dự đoán có dạng $\hat{y}=10+2x$. Với một quan sát có $x=4$ và giá trị thực $y=17$, hãy tính dự đoán, phần dư theo quy ước $y-\hat{y}$, và bình phương phần dư. Sau đó cho biết vì sao cần nhiều quan sát để tính MSE.

- [ ] Thế $x=4$ vào công thức.
- [ ] Tính phần dư bằng giá trị thực trừ dự đoán.
- [ ] Bình phương phần dư.
- [ ] Giải thích mẫu số của MSE là số quan sát.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dự đoán là $10+2\times4=18$. Phần dư là $17-18=-1$, nên bình phương phần dư bằng $1$. Với một quan sát, MSE bằng bình phương phần dư đó; với nhiều quan sát, MSE lấy trung bình các bình phương phần dư của tất cả quan sát. Nhiều quan sát giúp đánh giá độ lệch tổng thể trên tập dữ liệu thay vì dựa vào một điểm đơn lẻ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hồi quy với phân loại** — hồi quy dự đoán đại lượng số liên tục; phân loại dự đoán nhãn hoặc nhóm.
- **Nhầm hệ số góc với hệ số chặn** — hệ số góc mô tả mức thay đổi theo đầu vào; hệ số chặn là giá trị dự đoán khi đầu vào bằng 0.
- **Nhầm phần dư với độ lớn sai số** — phần dư $y-\hat{y}$ có dấu, còn độ lớn sai số là trị tuyệt đối của phần dư.
- **Nhầm đường khớp với quan hệ nhân quả** — đường mô tả xu hướng trong dữ liệu quan sát, không tự chứng minh đầu vào gây ra mục tiêu.

## 10. Giải thích bằng lời của bạn

1. Hồi quy khác phân loại ở loại đầu ra như thế nào?
2. Vì sao mô hình này được gọi là hồi quy đơn biến?
3. Hệ số góc cho biết gì, và vì sao cần nêu đơn vị?
4. OLS chọn hệ số dựa trên đại lượng nào?

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu nào phù hợp nhất với hồi quy?

A. Dự đoán nhãn “đạt” hoặc “không đạt”  
B. Ước lượng lượng CO2 phát thải của một xe  
C. Chọn một trong ba loại xe  
D. Xác định một ảnh thuộc nhóm mèo hay chó  

**Đáp án:** B. **Giải thích:** Lượng CO2 là đại lượng số liên tục. Các lựa chọn còn lại là phân loại nhãn.

### Câu 2

Hồi quy đơn khác hồi quy bội chủ yếu ở điểm nào?

A. Hồi quy đơn chỉ dùng một biến đầu vào, hồi quy bội dùng nhiều biến  
B. Hồi quy đơn chỉ dùng dữ liệu nhỏ, hồi quy bội chỉ dùng dữ liệu lớn  
C. Hồi quy đơn luôn phi tuyến, hồi quy bội luôn tuyến tính  
D. Hồi quy đơn dự đoán số, hồi quy bội dự đoán nhãn  

**Đáp án:** A. **Giải thích:** Số lượng biến đầu vào phân biệt hai loại. Cả hai có thể biểu diễn các dạng quan hệ tùy mô hình; không bị quy định bởi kích thước dữ liệu hay loại mục tiêu.

### Câu 3

Trong mô hình $\hat{y}=\theta_0+\theta_1x_1$, ý nghĩa của $\theta_1$ là gì?

A. Giá trị thực đầu tiên trong tập dữ liệu  
B. Số quan sát dùng để huấn luyện  
C. Mức thay đổi dự đoán khi đầu vào tăng một đơn vị  
D. Khoảng cách thẳng đứng của một điểm bất kỳ  

**Đáp án:** C. **Giải thích:** Hệ số góc cho biết dự đoán thay đổi bao nhiêu trên mỗi đơn vị tăng của đầu vào. Khoảng cách điểm đến đường là phần dư, không phải hệ số góc.

### Câu 4

Một mô hình dự đoán bằng $340$ trong khi giá trị thực là $250$. Theo quy ước phần dư bằng thực tế trừ dự đoán, phần dư là bao nhiêu?

A. $90$  
B. $590$  
C. $-340$  
D. $-90$  

**Đáp án:** D. **Giải thích:** $250-340=-90$. Độ lớn sai số là $90$, nhưng phần dư giữ dấu âm.

### Câu 5

Đúng hay sai: OLS chọn hệ số để tối thiểu hóa tổng bình phương phần dư trên dữ liệu được dùng để khớp mô hình.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là mục tiêu của bình phương tối thiểu thông thường. Việc tối thiểu hóa trên dữ liệu khớp không tự bảo đảm hiệu quả trên dữ liệu mới.

### Câu 6

MSE có những đặc điểm nào? (chọn nhiều)

A. Lấy trung bình các bình phương phần dư  
B. Đơn vị của nó luôn giống đơn vị mục tiêu  
C. Sai số lớn có thể đóng góp mạnh do bị bình phương  
D. MSE thấp trên dữ liệu huấn luyện bảo đảm dự đoán tốt trên mọi dữ liệu mới  

**Đáp án:** A, C. **Giải thích:** MSE là trung bình bình phương sai số nên đơn vị bị bình phương và sai số lớn được nhấn mạnh. Điểm thấp trên dữ liệu huấn luyện không bảo đảm tổng quát hóa.

### Câu 7

Giả sử doanh nghiệp muốn dự đoán doanh số từ số khách hàng, số khách tiềm năng và lịch sử đơn hàng. Đây là hồi quy đơn vì mục tiêu là một con số. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mục tiêu là số liên tục nên là hồi quy, nhưng có nhiều biến đầu vào nên là hồi quy bội, không phải hồi quy đơn.

### Câu 8

Vì sao một đường thẳng OLS có thể không phù hợp với dữ liệu quan hệ cong hoặc có ngoại lệ lớn?

**Đáp án:** Đường thẳng chỉ biểu diễn xu hướng tuyến tính nên có thể bỏ sót hình dạng cong. OLS tối thiểu hóa bình phương sai số, vì vậy ngoại lệ lớn có thể kéo đường về phía nó.

## 12. Tóm tắt kiến thức

- Hồi quy là học có giám sát để dự đoán mục tiêu liên tục; hồi quy đơn dùng một đầu vào, hồi quy bội dùng nhiều đầu vào.
- Hồi quy tuyến tính đơn biểu diễn dự đoán bằng $\hat{y}=\theta_0+\theta_1x_1$.
- Hệ số chặn là dự đoán tại đầu vào 0; hệ số góc là mức thay đổi dự đoán trên mỗi đơn vị đầu vào.
- Phần dư là $y-\hat{y}$; MSE là trung bình bình phương phần dư.
- OLS tìm hệ số làm tổng bình phương phần dư nhỏ nhất; mô hình dễ hiểu nhưng có thể yếu với quan hệ phi tuyến và ngoại lệ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM).
- Hồi quy tuyến tính và phương pháp bình phương tối thiểu thông thường (OLS).

## 14. Bài học tiếp theo

Học tiếp [Hồi quy nhiều biến, đa thức và phi tuyến](./02-hoi-quy-nhieu-bien-da-thuc-va-phi-tuyen.md) để mở rộng từ một đặc trưng và một đường thẳng sang các đầu vào và dạng quan hệ phong phú hơn.
