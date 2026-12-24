---
id: "ibm-ml--06"
title: "Hồi quy nhiều biến, đa thức và phi tuyến"
description: "Giải thích cách hồi quy dùng nhiều đặc trưng, mở rộng bằng đa thức và chọn mô hình phù hợp cho quan hệ phi tuyến."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "hoi-quy", "tao-dac-trung"]
objectives:
  - "Giải thích mô hình hồi quy tuyến tính bội và ý nghĩa của các hệ số."
  - "So sánh hồi quy tuyến tính bội, hồi quy đa thức và hồi quy phi tuyến tổng quát."
  - "Vận dụng sai số dư, MSE và bình phương tối thiểu để diễn giải việc huấn luyện."
  - "Nhận diện rủi ro quá khớp, đa cộng tuyến và ngoại suy khi xây dựng kịch bản dự đoán."
prerequisites:
  - "Hồi quy tuyến tính đơn biến"
assessment: true
---

# Hồi quy nhiều biến, đa thức và phi tuyến
> [!SUMMARY] Tóm tắt nhanh
> Bài này mở rộng hồi quy từ một đầu vào sang nhiều đặc trưng, rồi chỉ ra cách biểu diễn xu hướng cong bằng đa thức và các hàm phi tuyến. Nắm được khác biệt này giúp bạn chọn mô hình có cấu trúc phù hợp và cảnh giác với dự đoán ngoài dữ liệu.

## 1. Tổng quan
Ở bài [Hồi quy tuyến tính đơn biến](./01-hoi-quy-tuyen-tinh-don-bien.md), ta dùng một đặc trưng để dự đoán một giá trị số. Nhiều tình huống thực tế cần kết hợp nhiều yếu tố, chẳng hạn dung tích động cơ và số xi-lanh để dự đoán khí thải. Quan hệ giữa đầu vào và kết quả cũng không phải lúc nào là đường thẳng; có thể cong, tăng nhanh dần hoặc lặp theo mùa. Bài này nối hai ý đó và chuẩn bị nền tảng cho hồi quy logistic ở bài kế tiếp.

## 2. Mục tiêu học tập
- [ ] Giải thích mô hình hồi quy tuyến tính bội và ý nghĩa của các hệ số.
- [ ] So sánh hồi quy tuyến tính bội, hồi quy đa thức và hồi quy phi tuyến tổng quát.
- [ ] Vận dụng sai số dư, MSE và bình phương tối thiểu để diễn giải việc huấn luyện.
- [ ] Nhận diện rủi ro quá khớp, đa cộng tuyến và ngoại suy khi xây dựng kịch bản dự đoán.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ ý tưởng của [Hồi quy tuyến tính đơn biến](./01-hoi-quy-tuyen-tinh-don-bien.md): mô hình ước lượng hệ số để liên hệ một đầu vào với một đầu ra số. Trong bài này, **đặc trưng** (feature) là thông tin đầu vào, còn **biến mục tiêu** (target) là giá trị cần dự đoán. Hệ số chệch, hay **intercept**, là giá trị dự đoán nền khi các đặc trưng bằng 0; điều này có thể không mang ý nghĩa thực tế nếu đầu vào không thể bằng 0.

## 4. Thử đoán trước
1. Nếu dự đoán lượng CO₂ từ dung tích động cơ và số xi-lanh, mô hình cần bao nhiêu đặc trưng?
2. Khi dữ liệu có xu hướng cong, thêm một đường thẳng có thể gây ra kiểu sai lệch nào?
3. Nếu thay BMI trong một kịch bản giả định nhưng giữ mọi yếu tố liên quan khác cố định, kết quả có luôn thực tế không?

## 5. Kiến thức cốt lõi

### 5.1. Hồi quy tuyến tính bội
**Hồi quy tuyến tính bội** (multiple linear regression) mở rộng hồi quy đơn bằng cách dùng từ hai biến độc lập trở lên để dự đoán một biến phụ thuộc. Dạng tổng quát là:

$$\hat{y} = \theta_0 + \theta_1 x_1 + \theta_2 x_2 + \cdots + \theta_n x_n$$

Trong đó, $\hat{y}$ là dự đoán; $\theta_0$ là hệ số chệch; $\theta_1,\ldots,\theta_n$ là trọng số; và $x_1,\ldots,x_n$ là các đặc trưng. Mỗi trọng số mô tả mức thay đổi dự đoán khi đặc trưng tương ứng tăng một đơn vị, với các đặc trưng khác được giữ cố định. Cách diễn giải này không tự chứng minh quan hệ nhân quả.

Có thể viết gọn bằng ma trận: $\hat{y}=X\theta$. Ma trận $X$ có một hàng cho mỗi mẫu và một cột cho mỗi đặc trưng; thường thêm cột toàn số 1 để mô hình tính $\theta_0$. Vectơ $\theta$ chứa các hệ số chưa biết cần ước lượng.

### 5.2. Hình học và ví dụ khí thải
Một đặc trưng tạo đường thẳng trong không gian hai chiều. Hai đặc trưng tạo mặt phẳng; nhiều đặc trưng tạo **siêu mặt phẳng** (hyperplane), là cách khái quát mặt phẳng trong không gian nhiều chiều.

Giả sử ta dự đoán lượng CO₂ từ dung tích động cơ, số xi-lanh và mức tiêu thụ nhiên liệu. Các đầu vào nêu trong tài liệu khóa học gồm dung tích, số xi-lanh và lượng tiêu thụ nhiên liệu. Với xe thứ 9 được mô tả có động cơ 2.4L, 4 xi-lanh, phép minh họa dùng $\theta_0=125$, $\theta_1=6.2$, $\theta_2=14$ và còn dấu ba chấm cho các đặc trưng khác. Tính phần đã nêu: $125 + 6.2\times2.4 + 14\times4 = 196.88$. Vì công thức còn các hạng tử chưa cho, không thể suy ra 214.1 từ các số này. Đơn vị khí thải cũng không được xác định ở đây.

> [!NOTE] Hiệu chỉnh phép tính
> Phép tính trong tài liệu khóa học ghi kết quả 214.1, nhưng các hạng tử có số cụ thể chỉ cộng thành 196.88. Do còn hạng tử chưa nêu, 214.1 không thể kiểm chứng từ dữ kiện hiện có; hãy xem đây là ví dụ minh họa chưa đủ thông tin.

### 5.3. Đánh giá sai số và ước lượng hệ số
**Sai số dư** (residual) của một mẫu bằng giá trị thực trừ giá trị dự đoán: $e_i=y_i-\hat{y}_i$. **Sai số bình phương trung bình** (mean squared error, MSE) lấy trung bình bình phương các sai số: $\mathrm{MSE}=\frac{1}{m}\sum_{i=1}^{m}(y_i-\hat{y}_i)^2$. Bình phương khiến sai số âm và dương không triệt tiêu nhau, đồng thời làm sai số lớn bị phạt mạnh.

**Bình phương tối thiểu** (least squares) chọn hệ số sao cho tổng bình phương sai số nhỏ nhất. Vì chia cho số mẫu không đổi kết quả tối ưu, cách nói “tối thiểu hóa MSE” tương đương trong cùng tập dữ liệu. MSE nhỏ hơn trên dữ liệu đánh giá thường là dấu hiệu tốt hơn, nhưng cần so sánh trên cùng dữ liệu và cùng cách đo; nó không tự đảm bảo mô hình tổng quát hóa tốt.

### 5.4. OLS và gradient descent
**Ordinary Least Squares (OLS)** là phương pháp ước lượng hệ số bằng cách giải bài toán bình phương tối thiểu, thường thông qua đại số tuyến tính. OLS phù hợp với dữ liệu vừa và nhỏ trong nhiều trường hợp; kích thước phù hợp còn tùy số đặc trưng, bộ nhớ và cách triển khai. OLS nhạy với ngoại lệ vì sai số lớn bị bình phương, nên một điểm bất thường có thể kéo hệ số đáng kể.

**Gradient descent** (hạ dốc gradient) bắt đầu từ một bộ hệ số ban đầu, rồi cập nhật chúng theo hướng làm hàm mất mát giảm. Cách này thường hữu ích khi dữ liệu lớn hoặc nghiệm đóng không thuận tiện. Kết quả phụ thuộc vào các lựa chọn như tốc độ học và số bước; chuẩn hóa đặc trưng thường giúp tối ưu ổn định hơn. OLS và gradient descent là phương pháp tối ưu/ước lượng, không phải hai loại mô hình khác nhau.

### 5.5. Đa cộng tuyến và kịch bản “what-if”
**Đa cộng tuyến** (multicollinearity) xảy ra khi các đặc trưng có quan hệ tuyến tính mạnh với nhau. Khi đó, mô hình có thể khó tách riêng đóng góp của từng biến; hệ số dễ thiếu ổn định dù dự đoán tổng thể vẫn có thể hữu ích.

**Kịch bản giả định** (what-if scenario) thay đổi đầu vào để xem dự đoán thay đổi ra sao, ví dụ thay BMI để dự đoán huyết áp. Kết quả chỉ nên xem là phép mô phỏng của mô hình. Kịch bản có thể gây sai lệch nếu đầu vào không thực tế, nằm ngoài phạm vi huấn luyện, hoặc một biến thay đổi vốn gắn với biến khác nhưng ta giữ biến kia cố định. Có thể giảm rủi ro bằng cách bỏ biến dư thừa và ưu tiên đặc trưng dễ hiểu, kiểm soát được, ít tương quan quá mức và có liên hệ với mục tiêu. Không nên hiểu lựa chọn biến là bằng chứng nhân quả.

### 5.6. Đa thức và phi tuyến
**Hồi quy đa thức** (polynomial regression) mô tả quan hệ giữa $x$ và $y$ bằng đa thức bậc $n$. Ví dụ bậc ba:

$$y=\theta_0+\theta_1x+\theta_2x^2+\theta_3x^3$$

Đặt đặc trưng mới $x_1=x$, $x_2=x^2$, $x_3=x^3$, ta có $y=\theta_0+\theta_1x_1+\theta_2x_2+\theta_3x_3$. Mô hình cong theo đầu vào $x$, nhưng vẫn tuyến tính theo các tham số $\theta$. Vì vậy có thể dùng hồi quy tuyến tính bội để ước lượng các hệ số sau khi tạo đặc trưng đa thức. Bậc quá cao dễ khớp cả nhiễu huấn luyện và làm dự đoán dữ liệu mới kém đi: đó là **quá khớp** (overfitting).

**Hồi quy phi tuyến** (nonlinear regression) mô hình hóa quan hệ không tuyến tính giữa biến độc lập và biến phụ thuộc. Các dạng có thể gồm đa thức, hàm mũ, hàm logarit, hoặc chu kỳ như sin/cos. Tăng trưởng dân số hay đầu tư lãi kép có thể gợi ý xu hướng hàm mũ; hiệu suất tăng chậm dần khi đầu tư thêm có thể gợi ý dạng logarit; biến động mùa vụ có thể có thành phần chu kỳ. Đây là gợi ý về hình dạng, không phải kết luận tự động.

| Cách tiếp cận | Hình dạng quan hệ | Có thể dùng hồi quy tuyến tính theo hệ số? |
|---|---|---|
| Tuyến tính bội | Tổng có trọng số của các đặc trưng | Có |
| Đa thức | Cong theo $x$ nhờ $x^2, x^3$, v.v. | Có, sau khi tạo đặc trưng |
| Phi tuyến tổng quát | Có thể là mũ, logarit, chu kỳ hoặc dạng khác | Không phải lúc nào cũng quy về tuyến tính theo tham số |

### 5.7. Chọn và tối ưu mô hình
Bắt đầu bằng đồ thị tán xạ giữa mục tiêu và từng đặc trưng để nhận ra xu hướng thẳng, mũ, logarit hoặc chu kỳ. Đồ thị từng cặp không cho thấy toàn bộ tương tác nhiều chiều, nên cần tiếp tục thử nghiệm và so sánh dự đoán với giá trị thực bằng thước đo phù hợp. Đường thẳng có thể khớp chưa tốt khi dữ liệu cong, tức **thiếu khớp** (underfitting); đường cong linh hoạt hơn có thể giảm sai lệch đó nhưng tăng rủi ro quá khớp.

Nếu đã chọn được phương trình, có thể tối ưu tham số bằng gradient descent. Nếu chưa có dạng phương trình rõ ràng, các mô hình học máy như cây quyết định, rừng ngẫu nhiên, mạng nơ-ron, SVM, boosting hoặc KNN có thể học quan hệ phức tạp. Đây là các lựa chọn khác nhau với giả định và giới hạn riêng, không mặc nhiên tốt hơn hồi quy. Hồi quy phi tuyến cũng không đồng nghĩa với một thuật toán duy nhất.

## 6. Giải thích chi tiết
### Vì sao thêm đặc trưng có ích?
Một giá trị mục tiêu thường chịu ảnh hưởng của nhiều yếu tố. Với xe, dung tích động cơ và số xi-lanh có thể bổ sung thông tin cho dự đoán CO₂. Mô hình tuyến tính bội cộng đóng góp theo trọng số, nên dễ giải thích hơn nhiều mô hình phức tạp. Tuy nhiên, thêm biến không đảm bảo dự đoán chính xác hơn trên dữ liệu mới: biến không liên quan có thể thêm nhiễu, còn biến trùng lặp thông tin gây đa cộng tuyến.

### Vì sao đa thức vẫn giải được bằng hồi quy tuyến tính?
“Tuyến tính” ở đây nói về cách tham số xuất hiện trong phương trình, không bắt buộc đường biểu diễn phải thẳng theo biến gốc. Các hạng $x^2$ và $x^3$ tạo hình cong, trong khi mỗi hệ số vẫn được nhân với một đặc trưng rồi cộng lại. Trái lại, một số mô hình phi tuyến tổng quát có tham số nằm trong hàm theo cách không thể chuyển thành tổng tuyến tính như vậy.

> [!TIP] Chọn bậc vừa đủ
> Hãy xem bậc thấp như một giả thuyết cần kiểm tra. Đánh giá trên dữ liệu chưa dùng để khớp hệ số giúp phát hiện mô hình chỉ ghi nhớ nhiễu huấn luyện. Việc chia dữ liệu và cross-validation sẽ được học sâu hơn ở bài đánh giá.

> [!WARNING] Cẩn thận ngoại suy
> Đường cong đa thức có thể thay đổi rất nhanh ngoài vùng $x$ đã quan sát. Đừng xem dự đoán xa ngoài phạm vi huấn luyện là đáng tin chỉ vì công thức trả về một con số.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn dự đoán huyết áp từ BMI và tuổi, nhưng dữ liệu cho thấy huyết áp tăng cong theo BMI.

1. Nhóm vẽ đồ thị tán xạ. Đường thẳng không theo sát xu hướng cong, nên có dấu hiệu thiếu khớp.
2. Nhóm tạo thêm đặc trưng $\mathrm{BMI}^2$ rồi khớp mô hình $\hat{y}=\theta_0+\theta_1\mathrm{BMI}+\theta_2\mathrm{BMI}^2+\theta_3\mathrm{tuổi}$. Mô hình vẫn tuyến tính theo hệ số nhưng linh hoạt hơn theo BMI.
3. Nhóm so sánh sai số trên dữ liệu đánh giá. Nếu sai số giảm mà chênh lệch giữa dữ liệu huấn luyện và đánh giá không tăng đáng kể, dạng đa thức có thể hợp lý hơn.
4. Khi hỏi “nếu BMI tăng, huyết áp dự đoán ra sao?”, nhóm chỉ diễn giải trong phạm vi BMI có dữ liệu và lưu ý tuổi, lối sống hay biến liên quan không nhất thiết có thể giữ cố định ngoài đời.

Lý do của từng bước là phân biệt độ khớp hình dạng với khả năng dự đoán ngoài mẫu, đồng thời tránh biến mô phỏng thành khẳng định nhân quả.

## 8. Thực hành
Giả sử bạn cần dự đoán lượng CO₂ của xe từ dung tích động cơ và số xi-lanh. Hãy tự làm các việc sau:

- [ ] Viết phương trình tuyến tính bội với hai đặc trưng và gọi tên hệ số chệch.
- [ ] Mô tả hình học của mô hình có hai đặc trưng.
- [ ] Nêu một dấu hiệu cho thấy cần thử đặc trưng đa thức.
- [ ] Giải thích vì sao dự đoán cho xe có đầu vào xa ngoài dữ liệu huấn luyện cần thận trọng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể viết $\hat{y}=\theta_0+\theta_1x_1+\theta_2x_2$, trong đó $x_1$ là dung tích, $x_2$ là số xi-lanh và $\theta_0$ là hệ số chệch. Với hai đặc trưng, mặt dự đoán là một mặt phẳng trong không gian đầu vào-đầu ra. Nếu đồ thị cho thấy xu hướng cong mà đường thẳng bỏ lỡ có hệ thống, hãy thử thêm đặc trưng như $x_1^2$ rồi đánh giá. Dự đoán xa vùng huấn luyện là ngoại suy; mô hình có thể không phản ánh quan hệ thật ở vùng đó.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tuyến tính theo tham số với đường thẳng theo đầu vào** — đa thức bậc hai cong theo $x$ nhưng vẫn tuyến tính theo các hệ số.
- **Nhầm sai số dư với sai số bình phương trung bình** — sai số dư thuộc một mẫu; MSE là trung bình bình phương sai số của nhiều mẫu.
- **Nhầm tương quan với nhân quả** — hệ số mô tả quan hệ trong mô hình, không chứng minh rằng can thiệp vào biến sẽ tạo ra thay đổi tương ứng.
- **Nhầm thêm biến với cải thiện mô hình** — nhiều biến có thể tăng nhiễu, đa cộng tuyến hoặc quá khớp.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích hồi quy tuyến tính bội bằng một ví dụ có ít nhất hai đầu vào.
2. Vì sao hồi quy đa thức có đường cong mà vẫn có thể ước lượng bằng hồi quy tuyến tính bội?
3. MSE có ưu điểm và hạn chế gì khi có ngoại lệ?
4. Nêu một rủi ro của kịch bản what-if nằm ngoài dữ liệu huấn luyện.

## 11. Câu hỏi ôn tập
### Câu 1
Loại hồi quy nào phù hợp để dự đoán CO₂ khi đầu vào là dung tích động cơ và số xi-lanh?

A. Hồi quy tuyến tính đơn, vì chỉ cần một đầu ra số  
B. Hồi quy logistic, vì CO₂ có thể chia thành các nhóm  
C. Hồi quy tuyến tính bội, vì có nhiều đặc trưng đầu vào  
D. Phân tích thành phần chính, vì cần dự đoán trực tiếp mục tiêu  

**Đáp án:** C. **Giải thích:** Có hai đặc trưng đầu vào và một mục tiêu số nên hồi quy tuyến tính bội là lựa chọn phù hợp; hồi quy đơn chỉ có một đặc trưng, logistic thường dùng cho phân loại, còn PCA chủ yếu giảm chiều.

### Câu 2
Trong hồi quy tuyến tính bội, siêu mặt phẳng biểu thị điều gì?

A. Quan hệ dự đoán tuyến tính trong không gian có nhiều đặc trưng  
B. Một đường cong bậc cao đi qua mọi điểm dữ liệu  
C. Ranh giới phân loại giữa hai nhãn rời rạc  
D. Tập hợp các đặc trưng có tương quan với nhau  

**Đáp án:** A. **Giải thích:** Với nhiều đặc trưng, mô hình tuyến tính tạo siêu mặt phẳng dự đoán; nó không nhất thiết đi qua mọi điểm và không phải định nghĩa của tương quan hay phân loại.

### Câu 3
Vì sao OLS có thể bị ảnh hưởng mạnh bởi ngoại lệ?

A. OLS chỉ xử lý mục tiêu phân loại  
B. OLS bình phương sai số nên sai số lớn nhận trọng số lớn hơn  
C. OLS luôn bỏ qua các mẫu gần trung bình  
D. OLS bắt buộc phải dùng hàm logarit  

**Đáp án:** B. **Giải thích:** Bình phương làm sai số lớn đóng góp mạnh vào tổng mất mát, vì vậy ngoại lệ có thể kéo hệ số. OLS là phương pháp hồi quy, không tự bỏ mẫu và không bắt buộc dùng logarit.

### Câu 4
Phát biểu nào mô tả đúng hồi quy đa thức bậc ba? (chọn nhiều)

A. Có thể tạo các đặc trưng $x$, $x^2$ và $x^3$  
B. Luôn là mô hình phi tuyến theo mọi hệ số  
C. Đường dự đoán theo $x$ có thể cong  
D. Bậc cao luôn đảm bảo dự đoán dữ liệu mới tốt hơn  

**Đáp án:** A, C. **Giải thích:** Đa thức bậc ba dùng các lũy thừa của $x$ nên đường theo đầu vào có thể cong, nhưng phương trình vẫn tuyến tính theo các hệ số. Tăng bậc có thể gây quá khớp.

### Câu 5
Nhận định sau đúng hay sai: MSE càng thấp trên tập huấn luyện thì chắc chắn mô hình sẽ dự đoán tốt trên dữ liệu mới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** MSE huấn luyện thấp không đảm bảo tổng quát hóa. Mô hình quá phức tạp có thể ghi nhớ nhiễu và có sai số cao trên dữ liệu mới.

### Câu 6
Một nhóm đổi BMI trong kịch bản dự đoán huyết áp nhưng giữ các biến liên quan cố định. Rủi ro nào cần được xem xét nhất?

A. Mọi hệ số đều tự trở thành bằng không  
B. Mô hình không còn có thể tính dự đoán nào  
C. Kịch bản có thể không thực tế nếu biến liên quan thường thay đổi cùng BMI  
D. MSE nhất thiết giảm khi đổi đầu vào  

**Đáp án:** C. **Giải thích:** What-if là phép mô phỏng; giữ các yếu tố có quan hệ với nhau cố định có thể tạo tình huống phi thực tế. Các lựa chọn còn lại không phải hệ quả tất yếu.

### Câu 7
Nêu hai khác biệt giữa OLS và gradient descent trong việc ước lượng hệ số. **Đáp án:** OLS dùng đại số tuyến tính để giải bài toán bình phương tối thiểu, còn gradient descent khởi đầu từ hệ số ban đầu rồi cập nhật dần để giảm mất mát. Gradient descent thường hữu ích với dữ liệu lớn, nhưng cần chọn cấu hình tối ưu phù hợp.

## 12. Tóm tắt kiến thức
- Hồi quy tuyến tính bội kết hợp nhiều đặc trưng để dự đoán một mục tiêu số; hình học khái quát là siêu mặt phẳng.
- Sai số dư là thực trừ dự đoán; MSE và bình phương tối thiểu dùng bình phương sai số để ước lượng hệ số.
- OLS giải bài toán bằng đại số tuyến tính; gradient descent cập nhật hệ số dần dần.
- Đa thức tạo quan hệ cong theo đầu vào nhưng tuyến tính theo hệ số; bậc cao có nguy cơ quá khớp.
- Quan sát đồ thị, đánh giá sai số và kiểm tra phạm vi dữ liệu giúp chọn mô hình thận trọng hơn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Machine Learning with Python (IBM).
- Hồi quy tuyến tính, bình phương tối thiểu và gradient descent.
- Đa cộng tuyến, overfitting và hồi quy đa thức.

## 14. Bài học tiếp theo
Tiếp tục với [Hồi quy logistic và cách huấn luyện](./03-hoi-quy-logistic-va-cach-huan-luyen.md) để tìm hiểu một mô hình dự đoán xác suất và nhãn phân loại.
