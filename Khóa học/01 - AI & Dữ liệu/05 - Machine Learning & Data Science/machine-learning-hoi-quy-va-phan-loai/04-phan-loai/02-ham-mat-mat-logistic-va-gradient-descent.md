---
id: "ml-sml--16"
title: "Hàm mất mát logistic và gradient descent"
description: "Bạn sẽ giải thích log loss, tính hàm mất mát logistic và vận dụng gradient descent để học các tham số phân loại."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "phan-loai", "logistic"]
objectives:
  - "Giải thích vì sao bình phương sai số không phù hợp với mô hình logistic."
  - "Tính log loss cho nhãn 0 và nhãn 1, rồi viết dạng gộp."
  - "Mô tả gradient descent cập nhật tham số logistic."
  - "Nhận biết cách dùng LogisticRegression trong scikit-learn."
prerequisites:
  - "Hồi quy logistic và đường biên quyết định"
assessment: true
---

# Hàm mất mát logistic và gradient descent

> [!SUMMARY] Tóm tắt nhanh
> Bài này xây dựng thước đo sai lầm phù hợp cho hồi quy logistic và giải thích cách tối ưu các tham số bằng gradient descent. Log loss phạt mạnh những dự đoán tự tin nhưng sai, giúp mô hình học xác suất có ý nghĩa.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong [Hồi quy logistic và đường biên quyết định](./01-hoi-quy-logistic-va-duong-bien-quyet-dinh.md), ta đã biểu diễn xác suất lớp dương bằng hàm sigmoid áp dụng lên một tổ hợp tuyến tính của đặc trưng. Còn thiếu một câu hỏi quan trọng: làm sao đo mức độ sai của dự đoán để tìm được tham số tốt? Bình phương sai số quen thuộc của hồi quy tuyến tính không tạo ra hàm mục tiêu lồi khi ghép với sigmoid. Bài này giới thiệu log loss, cách gộp hai trường hợp nhãn và quy tắc cập nhật tham số.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao bình phương sai số không phù hợp với mô hình logistic.
- [ ] Tính log loss cho nhãn 0 và nhãn 1, rồi viết dạng gộp.
- [ ] Mô tả gradient descent cập nhật tham số logistic.
- [ ] Nhận biết cách dùng LogisticRegression trong scikit-learn.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Hồi quy logistic và đường biên quyết định](./01-hoi-quy-logistic-va-duong-bien-quyet-dinh.md). Mô hình tính $z = \mathbf{w}^T\mathbf{x}+b$ và xác suất lớp 1 là $f_{\mathbf{w},b}(\mathbf{x})=\sigma(z)$, trong đó $\sigma(z)=1/(1+e^{-z})$. Nhãn $y$ trong bài toán nhị phân nhận giá trị 0 hoặc 1; xác suất dự đoán luôn nằm giữa 0 và 1.

## 4. Thử đoán trước

1. Nếu nhãn thật là 1, dự đoán xác suất 0,99 hay 0,51 nên bị phạt ít hơn?
2. Vì sao một dự đoán rất tự tin nhưng sai cần bị phạt đáng kể?
3. Gradient descent của logistic khác hồi quy tuyến tính ở đâu?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao không dùng bình phương sai số?

Một lựa chọn tưởng như tự nhiên là lấy bình phương chênh lệch giữa nhãn và xác suất dự đoán: $(f_{\mathbf{w},b}(\mathbf{x})-y)^2$. Khi cộng trên các ví dụ, ta được hàm chi phí bình phương sai số.

Vấn đề nằm ở hình dạng hàm theo tham số. Sigmoid là hàm phi tuyến; khi bình phương sai số đặt bên ngoài sigmoid, hàm chi phí có thể có nhiều vùng lồi lõm. Gradient descent khi đó có thể bị ảnh hưởng bởi các cực tiểu cục bộ và khó tìm nghiệm tốt. Ta cần một hàm mất mát có hình dạng phù hợp hơn cho logistic. Với log loss, chi phí logistic theo tham số là hàm lồi trong thiết lập logistic chuẩn, nên không có các cực tiểu cục bộ khác nhau cần phân biệt.

### 5.2. Log loss cho nhãn 1 và nhãn 0

**Log loss** (mất mát logarit), còn gọi là binary cross-entropy (entropy chéo nhị phân), đánh giá xác suất mà mô hình gán cho nhãn đúng.

Với một ví dụ có nhãn $y=1$, xác suất mô hình gán cho lớp đúng là $f$. Mất mát là $-\log(f)$. Nếu $f$ gần 1, mất mát gần 0; nếu $f$ gần 0, mất mát tăng rất lớn.

Với nhãn $y=0$, xác suất mô hình gán cho lớp đúng là $1-f$. Mất mát là $-\log(1-f)$. Dự đoán $f$ gần 0 được thưởng bằng mất mát nhỏ; dự đoán gần 1 bị phạt mạnh.

Hai trường hợp được viết gọn:
$$
L(f,y)=
\begin{cases}
-\log(f), & y=1,\\
-\log(1-f), & y=0.
\end{cases}
$$

### 5.3. Công thức gộp và hàm chi phí

Vì $y$ chỉ là 0 hoặc 1, có thể gộp thành:
$$
L(f,y)=-y\log(f)-(1-y)\log(1-f).
$$
Khi $y=1$, số hạng thứ hai bằng 0; khi $y=0$, số hạng thứ nhất bằng 0. Công thức vì thế khớp cả hai trường hợp.

Với $m$ ví dụ huấn luyện, **cost function** (hàm chi phí) trung bình là:
$$
J(\mathbf{w},b)=\frac{1}{m}\sum_{i=1}^{m}L(f_{\mathbf{w},b}(\mathbf{x}^{(i)}),y^{(i)}).
$$
Mục tiêu là chọn $\mathbf{w}$ và $b$ làm $J$ nhỏ. Dấu âm trong log loss cần thiết vì log của xác suất từ 0 đến 1 không dương; nhờ dấu âm, mất mát không âm.

### 5.4. Gradient descent cho logistic

**Gradient descent** (hạ gradient) lặp lại việc điều chỉnh tham số theo hướng làm hàm chi phí giảm. Với logistic, công thức cập nhật có dạng giống hồi quy tuyến tính:
$$
w_j := w_j-\alpha\frac{1}{m}\sum_{i=1}^{m}(f_{\mathbf{w},b}(\mathbf{x}^{(i)})-y^{(i)})x_j^{(i)}
$$
$$
b := b-\alpha\frac{1}{m}\sum_{i=1}^{m}(f_{\mathbf{w},b}(\mathbf{x}^{(i)})-y^{(i)}).
$$
Ở đây $\alpha$ là **learning rate** (tốc độ học), $x_j^{(i)}$ là đặc trưng thứ $j$ của ví dụ $i$. Điểm mấu chốt là $f$ ở đây là sigmoid của $\mathbf{w}^T\mathbf{x}+b$, không phải đầu ra tuyến tính. Mỗi vòng lặp tính dự đoán trên dữ liệu, lấy sai lệch dự đoán trừ nhãn, rồi dùng sai lệch đó để cập nhật từng trọng số và độ lệch.

### 5.5. Quy trình tối ưu

```mermaid
flowchart LR
A["Tham số hiện tại"] --> B["Tính z và sigmoid"]
B --> C["Tính log loss"]
C --> D["Tính gradient"]
D --> E["Cập nhật w và b"]
E --> B
```

Quy trình lặp đến khi chi phí giảm đủ chậm, đạt giới hạn vòng lặp, hoặc điều kiện dừng khác của thuật toán. Tốc độ học quá lớn có thể khiến chi phí dao động hoặc tăng; quá nhỏ khiến việc học chậm. Chuẩn hóa đặc trưng có thể giúp việc tối ưu dễ ổn định hơn, nhất là khi các đặc trưng có thang đo rất khác nhau.

### 5.6. LogisticRegression trong scikit-learn

Trong Python, lớp `LogisticRegression` của scikit-learn cung cấp mô hình logistic đã tích hợp thuật toán tối ưu. Dữ liệu đầu vào thường có dạng ma trận `X` với mỗi hàng là một ví dụ, và mảng `y` chứa nhãn 0/1.

```python
from sklearn.linear_model import LogisticRegression

model = LogisticRegression()
model.fit(X_train, y_train)

probabilities = model.predict_proba(X_test)
predictions = model.predict(X_test)
```

`fit` học tham số từ tập huấn luyện. `predict_proba` trả về xác suất theo từng lớp; cột tương ứng lớp nào nên xác định từ `model.classes_`, không mặc định đoán thứ tự trong mọi tình huống. `predict` trả nhãn dự đoán theo ngưỡng mặc định của bộ phân loại. Tham số điều chuẩn mặc định của thư viện cũng có ảnh hưởng đến mô hình; sẽ học kỹ ở bài về regularization.

## 6. Giải thích chi tiết

Log loss đánh giá chất lượng xác suất, không chỉ việc mô hình chọn đúng hay sai lớp. Hai dự đoán có thể cùng dẫn đến lớp dự đoán 1, nhưng xác suất 0,95 thể hiện mức tự tin cao hơn xác suất 0,55. Hàm mất mát ghi nhận khác biệt này. Đặc biệt, nếu nhãn thật là 0 mà mô hình dự đoán 0,999, mất mát rất lớn vì mô hình vừa sai vừa tự tin.

> [!TIP] Đọc xác suất
> Với nhãn 1, hãy nhìn vào $f$; với nhãn 0, hãy nhìn vào $1-f$. Log loss là âm logarit của xác suất dành cho nhãn đúng.

> [!WARNING] Tránh log không xác định
> Logarit của 0 không xác định hữu hạn. Trong lý thuyết, xác suất sigmoid nằm trong khoảng mở $(0,1)$; trong tính toán số, thư viện thường xử lý ổn định để tránh giá trị cực đoan gây tràn hoặc mất chính xác.

Gradient có dạng gọn $(f-y)x_j$ dù hàm mất mát khác bình phương sai số. Đây là kết quả đạo hàm của log loss kết hợp sigmoid. Không nên suy ra rằng hai mô hình dùng cùng hàm dự đoán: hồi quy tuyến tính dùng đầu ra tuyến tính, còn logistic dùng sigmoid. Vì vậy, cùng một mẫu công thức cập nhật nhưng giá trị sai lệch và mục tiêu tối ưu khác nhau.

Log loss phù hợp khi cần mô hình hóa xác suất cho phân loại nhị phân. Nó không tự quyết định ngưỡng ứng dụng. Chẳng hạn, một hệ thống có thể cần ngưỡng khác 0,5 tùy cái giá của dương tính giả và âm tính giả. Việc chọn ngưỡng là bước ra quyết định riêng với việc học tham số.

## 7. Ví dụ minh họa

Giả sử một mô hình dự đoán email có phải thư rác hay không. Quy ước thư rác là $y=1$. Xét hai email: email A có nhãn 1 và mô hình dự đoán $f=0,8$; email B có nhãn 0 và mô hình dự đoán $f=0,2$.

1. Với A, dùng công thức nhãn 1: $L=-\log(0,8)\approx0,223$ (tính tay).
2. Với B, dùng công thức nhãn 0: xác suất lớp đúng là $1-0,2=0,8$, nên $L=-\log(0,8)\approx0,223$ (tính tay).
3. Chi phí trung bình hai email là $(0,223+0,223)/2=0,223$ (tính tay, xấp xỉ).

Cả hai dự đoán đều gán xác suất 0,8 cho nhãn đúng nên có cùng mất mát. Nếu email A được dự đoán $f=0,2$, mô hình sẽ bị phạt mạnh hơn vì xác suất cho nhãn đúng chỉ là 0,2. Trong gradient descent, sai lệch $f-y$ của mỗi ví dụ cùng đặc trưng quyết định hướng cập nhật tham số: với email có nhãn 1 nhưng $f$ thấp, mô hình cần điều chỉnh để tăng đầu ra ở những đặc trưng liên quan.

## 8. Thực hành

Một bộ lọc có ba ví dụ với nhãn lần lượt là $1,0,1$. Xác suất dự đoán lớp 1 lần lượt là $0,9; 0,25; 0,6$. Tính mất mát từng ví dụ và chi phí trung bình bằng log tự nhiên. Làm tròn đến ba chữ số thập phân.

- [ ] Chọn đúng công thức theo nhãn của từng ví dụ.
- [ ] Tính xác suất lớp đúng cho từng ví dụ.
- [ ] Lấy trung bình ba mất mát.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ thứ nhất: $-\log(0,9)\approx0,105$. Ví dụ thứ hai có nhãn 0 nên xác suất đúng là $1-0,25=0,75$, mất mát $-\log(0,75)\approx0,288$. Ví dụ thứ ba: $-\log(0,6)\approx0,511$. Chi phí trung bình là $(0,105+0,288+0,511)/3\approx0,301$ (tính tay).

</details>

## 9. Những lỗi thường gặp

- **Nhầm xác suất dự đoán với nhãn dự đoán** — xác suất là giá trị liên tục từ 0 đến 1; nhãn được tạo sau khi áp dụng một ngưỡng.
- **Nhầm công thức mất mát của y=0 và y=1** — kiểm tra xác suất lớp đúng: $f$ khi nhãn 1, $1-f$ khi nhãn 0.
- **Nhầm logistic với hồi quy tuyến tính** — công thức gradient trông tương tự, nhưng logistic đưa tổ hợp tuyến tính qua sigmoid.
- **Nhầm log loss nhỏ với độ chính xác cao trong mọi tình huống** — log loss đánh giá xác suất; độ chính xác đếm tỷ lệ nhãn dự đoán trùng nhãn thật.

## 10. Giải thích bằng lời của bạn

1. Vì sao bình phương sai số kết hợp với sigmoid có thể tạo hàm chi phí không lồi?
2. Hãy giải thích log loss bằng cách nói về xác suất của nhãn đúng.
3. Mô tả một vòng lặp gradient descent logistic theo thứ tự.
4. Nêu điểm giống và khác giữa cập nhật logistic và cập nhật hồi quy tuyến tính.

## 11. Câu hỏi ôn tập

### Câu 1

Một ví dụ có nhãn $y=1$ và mô hình dự đoán xác suất lớp 1 là $f$. Công thức mất mát nào đúng?

A. $-\log(1-f)$  
B. $(f-y)^2$  
C. $-\log(f)$  
D. $\log(f)$  

**Đáp án:** C. **Giải thích:** Khi nhãn là 1, xác suất đúng là $f$ nên mất mát bằng $-\log(f)$; A dùng cho nhãn 0, B là bình phương sai số, còn D không có dấu âm.

### Câu 2

Một ví dụ có nhãn $y=0$ và xác suất dự đoán lớp 1 là $f=0,1$. Xác suất mô hình gán cho nhãn đúng là bao nhiêu?

A. $1-f=0,9$  
B. $f=0,1$  
C. $y+f=0,1$  
D. $y-f=-0,1$  

**Đáp án:** A. **Giải thích:** Nhãn đúng là lớp 0, có xác suất $1-f=0,9$; các lựa chọn còn lại không biểu diễn xác suất của lớp 0.

### Câu 3

Điều gì phân biệt hàm dự đoán trong gradient logistic với hồi quy tuyến tính?

A. Logistic bỏ qua vector đặc trưng.  
B. Logistic dùng sigmoid của tổ hợp tuyến tính.  
C. Logistic luôn dự đoán nhãn 1.  
D. Logistic chỉ học độ lệch $b$.  

**Đáp án:** B. **Giải thích:** Logistic áp dụng sigmoid lên $\mathbf{w}^T\mathbf{x}+b$; các lựa chọn còn lại mô tả sai cấu trúc mô hình.

### Câu 4

Những phát biểu nào đúng về log loss? (chọn nhiều)

A. Với nhãn 1, mất mát là $-\log(f)$.  
B. Với nhãn 0, mất mát là $-\log(f)$.  
C. Mất mát nhỏ khi xác suất của nhãn đúng gần 1.  
D. Mất mát chỉ phụ thuộc vào nhãn dự đoán sau khi làm tròn.  

**Đáp án:** A, C. **Giải thích:** A là công thức cho nhãn 1 và C nêu tính chất chung. B phải dùng $-\log(1-f)$; D sai vì log loss dùng xác suất liên tục.

### Câu 5

Đúng hay sai: Gradient descent logistic dùng dạng cập nhật giống hồi quy tuyến tính, nhưng giá trị dự đoán $f$ trong gradient là đầu ra sigmoid.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dạng tổng gradient có cùng cấu trúc sai lệch nhân đặc trưng, nhưng dự đoán logistic là sigmoid của tổ hợp tuyến tính.

### Câu 6

Vì sao bình phương sai số kết hợp với sigmoid có thể gây khó khăn khi tối ưu tham số?

A. Vì bình phương sai số không thể tính trên nhiều ví dụ.  
B. Vì sigmoid chỉ nhận đầu vào là nhãn 0 hoặc 1.  
C. Vì bình phương sai số luôn âm.  
D. Vì hàm chi phí có thể không lồi theo tham số.  

**Đáp án:** D. **Giải thích:** Ghép bình phương sai số với hàm sigmoid phi tuyến có thể tạo hàm chi phí không lồi; A, B, C đều không đúng.

### Câu 7

Mô tả ngắn cách gradient descent logistic cập nhật tham số.

**Đáp án:** Mô hình tính xác suất bằng sigmoid, tính sai lệch giữa xác suất và nhãn trên các ví dụ, rồi dùng gradient trung bình để điều chỉnh từng trọng số và độ lệch theo learning rate nhằm giảm hàm chi phí.

## 12. Tóm tắt kiến thức

- Bình phương sai số kết hợp với sigmoid có thể tạo hàm chi phí không lồi.
- Log loss cho nhãn 1 là $-\log(f)$; cho nhãn 0 là $-\log(1-f)$.
- Dạng gộp là $-y\log(f)-(1-y)\log(1-f)$.
- Gradient descent logistic có dạng cập nhật quen thuộc nhưng dùng đầu ra sigmoid.
- `LogisticRegression` trong scikit-learn học mô hình và cung cấp xác suất hoặc nhãn dự đoán.

## 13. Tài liệu tham khảo

- Supervised Machine Learning: Regression and Classification — DeepLearning.AI, Stanford Online.
- Logistic Regression — tài liệu scikit-learn.
- Binary cross-entropy và maximum likelihood.

## 14. Bài học tiếp theo

Tiếp tục với [Overfitting và cách khắc phục](./03-overfitting-va-cach-khac-phuc.md) để nhận biết khi mô hình khớp quá mức với dữ liệu huấn luyện và tìm cách cải thiện khả năng khái quát.
