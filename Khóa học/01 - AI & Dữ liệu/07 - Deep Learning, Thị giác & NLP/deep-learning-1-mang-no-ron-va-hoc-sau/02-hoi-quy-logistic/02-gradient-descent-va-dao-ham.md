---
id: "dl1--05"
title: "Gradient descent và đạo hàm"
description: "Hiểu hàm mất mát, hàm chi phí, đạo hàm và tự tính được các bước cập nhật tham số bằng gradient descent."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "gradient-descent", "dao-ham", "ham-mat-mat"]
objectives:
  - "Phân biệt hàm mất mát với hàm chi phí và chọn được hàm mất mát phù hợp với bài toán"
  - "Giải thích ý nghĩa của đạo hàm như độ dốc và tốc độ thay đổi"
  - "Vận dụng các quy tắc đạo hàm cơ bản, gồm cả quy tắc dây chuyền"
  - "Tính tay được vài bước gradient descent và nhận xét ảnh hưởng của tốc độ học"
prerequisites:
  - "Bài trước: Phân loại nhị phân và hồi quy logistic"
assessment: true
---

# Gradient descent và đạo hàm

> [!SUMMARY] Tóm tắt nhanh
> Huấn luyện mô hình là tìm tham số làm cho sai số trung bình nhỏ nhất. Gradient descent làm việc đó bằng cách dùng đạo hàm để biết nên chỉnh mỗi tham số theo hướng nào và chỉnh bao nhiêu.

## 1. Tổng quan

Một mô hình hồi quy logistic có các tham số $w$ và $b$. Với giá trị chọn bừa, dự đoán của nó thường sai nhiều. Ta cần một con số đo mức sai, rồi một cách chỉnh $w$, $b$ để con số đó giảm dần. Bài này giới thiệu hàm mất mát, hàm chi phí, thuật toán gradient descent và ôn lại đạo hàm. Đây là nền tảng để tính gradient cụ thể cho hồi quy logistic ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Phân biệt hàm mất mát với hàm chi phí và chọn được hàm mất mát phù hợp với bài toán.
- [ ] Giải thích ý nghĩa của đạo hàm như độ dốc và tốc độ thay đổi.
- [ ] Vận dụng các quy tắc đạo hàm cơ bản, gồm cả quy tắc dây chuyền.
- [ ] Tính tay được vài bước gradient descent và nhận xét ảnh hưởng của tốc độ học.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Phân loại nhị phân và hồi quy logistic](./01-phan-loai-nhi-phan-va-hoi-quy-logistic.md).

Hai điều cần nhớ:

- Hồi quy logistic tính $\hat{y} = \sigma(w^T x + b)$. Giá trị $\hat{y}$ nằm trong khoảng từ 0 đến 1 và được hiểu là xác suất nhãn bằng 1.
- $w$ (trọng số) và $b$ (hệ số chặn) là những con số mô hình phải học từ dữ liệu.

## 4. Thử đoán trước

1. Hai mô hình cùng dự đoán sai một mẫu có nhãn 1. Một mô hình đoán $0{,}4$, mô hình kia đoán $0{,}01$. Mô hình nào nên bị phạt nặng hơn?
2. Bạn đứng trên sườn đồi trong sương mù và muốn xuống thung lũng. Chỉ cảm nhận được độ dốc dưới chân, bạn sẽ bước thế nào?
3. Nếu mỗi bước chân quá dài, điều gì có thể xảy ra khi bạn đã ở gần đáy?

## 5. Kiến thức cốt lõi

### 5.1. Hàm mất mát

**Loss function** (hàm mất mát) đo độ chênh lệch giữa dự đoán $\hat{y}$ và nhãn thực tế $y$. Dự đoán càng lệch thì giá trị càng lớn. Ký hiệu là $L(\hat{y}, y)$.

### 5.2. Ba hàm mất mát phổ biến

Gọi $n$ là số mẫu đang được tính, $y_i$ là nhãn và $\hat{y}_i$ là dự đoán của mẫu thứ $i$.

**Mean Squared Error**, viết tắt **MSE** (sai số bình phương trung bình):

$$\text{MSE} = \frac{1}{n}\sum_{i=1}^{n} (y_i - \hat{y}_i)^2$$

**Mean Absolute Error**, viết tắt **MAE** (sai số tuyệt đối trung bình):

$$\text{MAE} = \frac{1}{n}\sum_{i=1}^{n} |y_i - \hat{y}_i|$$

**Cross-Entropy Loss** (mất mát entropy chéo) cho phân loại nhị phân, lấy trung bình trên $n$ mẫu:

$$\text{BCE} = -\frac{1}{n}\sum_{i=1}^{n}\left[y_i \log \hat{y}_i + (1-y_i)\log(1-\hat{y}_i)\right]$$

| Hàm | Dùng cho | Cách phạt sai số | Đặc điểm |
|---|---|---|---|
| MSE | Hồi quy | Bình phương độ lệch | Lỗi lớn bị phạt rất nặng |
| MAE | Hồi quy | Trị tuyệt đối độ lệch | Ít bị **outlier** (điểm ngoại lai) chi phối hơn MSE |
| Cross-entropy | Phân loại | Logarit của xác suất gán cho nhãn đúng | Phạt nặng khi mô hình tự tin mà sai |

### 5.3. Hàm chi phí

**Cost function** (hàm chi phí) đo độ lỗi trung bình trên toàn bộ tập huấn luyện có $m$ mẫu:

$$J(w, b) = \frac{1}{m}\sum_{i=1}^{m} L(\hat{y}^{(i)}, y^{(i)})$$

Ở đây $(i)$ chỉ mẫu thứ $i$. Mục tiêu huấn luyện là tìm $w$, $b$ sao cho $J(w, b)$ đạt giá trị nhỏ nhất.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học gọi cả các công thức có $\frac{1}{n}\sum$ là "hàm mất mát". Theo quy ước dùng trong khóa này, hàm mất mát $L$ tính cho một mẫu, còn trung bình trên nhiều mẫu là hàm chi phí $J$. Ví dụ, mất mát cross-entropy của một mẫu là $L = -[y\log\hat{y} + (1-y)\log(1-\hat{y})]$.

### 5.4. Gradient descent

**Gradient descent** (hạ gradient) là thuật toán lặp. Bắt đầu từ một giá trị ban đầu, mỗi vòng cập nhật:

$$w := w - \alpha \frac{\partial J}{\partial w}$$

$$b := b - \alpha \frac{\partial J}{\partial b}$$

Trong đó:

- $\alpha$ là **learning rate** (tốc độ học), một số dương quyết định bước đi dài hay ngắn.
- $\frac{\partial J}{\partial w}$ và $\frac{\partial J}{\partial b}$ là đạo hàm của hàm chi phí theo $w$ và $b$.
- Dấu $:=$ nghĩa là gán giá trị mới cho biến.

```mermaid
flowchart TD
    A["Khởi tạo w và b"] --> B["Tính dự đoán"]
    B --> C["Tính chi phí J"]
    C --> D["Tính đạo hàm của J theo w và b"]
    D --> E["Cập nhật w và b"]
    E --> F["Đã đủ tốt hoặc hết số vòng"]
    F -->|"Chưa"| B
    F -->|"Rồi"| G["Dừng"]
```

### 5.5. Đạo hàm là gì

**Derivative** (đạo hàm) là độ dốc, hay hệ số góc, của hàm số tại một điểm. Nếu coi đồ thị hàm số là một con đường, đạo hàm là độ dốc của con đường tại từng chỗ. Nói cách khác, nó cho biết hàm số đang thay đổi nhanh đến mức nào.

Hai ví dụ quen thuộc:

- Đạo hàm của vị trí theo thời gian là vận tốc.
- Đạo hàm của vận tốc theo thời gian là gia tốc.

Định nghĩa toán học là một giới hạn:

$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$

Ví dụ minh họa (tính tay): với $f(x) = x^2$ tại $x = 3$, tỉ số trên bằng $6{,}1$ khi $h = 0{,}1$, bằng $6{,}01$ khi $h = 0{,}01$, và bằng $6{,}001$ khi $h = 0{,}001$. Tỉ số tiến về 6, đúng bằng $f'(3)$. Nghĩa là quanh $x = 3$, tăng $x$ một chút thì $f$ tăng khoảng 6 lần chút đó.

### 5.6. Các công thức đạo hàm cơ bản

| Hàm số | Đạo hàm | Ghi nhớ |
|---|---|---|
| $C$ (hằng số) | $0$ | Không đổi thì độ dốc bằng 0 |
| $x^n$ với $n$ là số thực | $n x^{n-1}$ | $x^3$ cho $3x^2$, $x^5$ cho $5x^4$ |
| $f(x) \pm g(x)$ | $f'(x) \pm g'(x)$ | Đạo hàm riêng từng hàm |
| $f(x)\,g(x)$ | $f'(x)g(x) + f(x)g'(x)$ | Quy tắc tích |
| $f(x)/g(x)$, với $g(x) \neq 0$ | $\dfrac{f'(x)g(x) - f(x)g'(x)}{g^2(x)}$ | Quy tắc thương |
| $e^x$ | $e^x$ | Đạo hàm bằng chính nó |
| $a^x$, với $a > 0$ | $a^x \ln a$ | Thêm thừa số $\ln a$ |
| $\ln x$, với $x > 0$ | $1/x$ | Gặp trong cross-entropy |
| $\log_a x$, với $x > 0$, $a > 0$, $a \neq 1$ | $\dfrac{1}{x \ln a}$ | Đổi cơ số từ $\ln$ |
| $\sin x$ | $\cos x$ | |
| $\cos x$ | $-\sin x$ | Chú ý dấu trừ |
| $\tan x$ | $1/\cos^2 x$ | Cần $\cos x \neq 0$ |
| $\cot x$ | $-1/\sin^2 x$ | Cần $\sin x \neq 0$ |

### 5.7. Quy tắc dây chuyền

Với hàm hợp, tức hàm lồng trong hàm, ta dùng **chain rule** (quy tắc dây chuyền):

$$\big(f(g(x))\big)' = f'(g(x)) \cdot g'(x)$$

Ví dụ minh họa: $y = (3x+1)^2$. Đặt $u = 3x+1$, khi đó $y = u^2$. Đạo hàm lớp ngoài là $2u$, lớp trong là $3$. Vậy $y' = 2u \cdot 3 = 6(3x+1)$. Mạng nơ-ron là nhiều hàm lồng nhau, nên quy tắc này được dùng liên tục.

## 6. Giải thích chi tiết

### 6.1. Vì sao trừ đi đạo hàm

Xét một tham số $w$. Nếu $\frac{dJ}{dw} > 0$, tăng $w$ sẽ làm $J$ tăng, nên ta phải giảm $w$. Nếu đạo hàm âm, tăng $w$ làm $J$ giảm, nên ta tăng $w$. Công thức $w - \alpha \frac{dJ}{dw}$ xử lý đúng cả hai trường hợp nhờ dấu trừ.

Độ lớn của bước cũng tự điều chỉnh. Nơi dốc nhiều thì bước dài. Gần đáy, độ dốc nhỏ dần nên bước ngắn lại, dù $\alpha$ giữ nguyên.

### 6.2. Đạo hàm riêng và gradient

$J$ phụ thuộc nhiều tham số cùng lúc. **Partial derivative** (đạo hàm riêng) $\frac{\partial J}{\partial w}$ là đạo hàm theo $w$ khi coi các biến còn lại là hằng số. Tập hợp mọi đạo hàm riêng gọi là **gradient**. Gradient chỉ hướng làm $J$ tăng nhanh nhất tại điểm đang đứng, nên ta đi ngược lại nó.

> [!WARNING] Cập nhật đồng thời
> Hãy tính xong cả hai đạo hàm tại giá trị cũ, rồi mới sửa $w$ và $b$. Nếu sửa $w$ trước rồi dùng $w$ mới để tính đạo hàm theo $b$, bạn đang chạy một quy trình khác với gradient descent chuẩn.

### 6.3. Chọn tốc độ học

- $\alpha$ quá nhỏ: chi phí giảm đều nhưng rất chậm, cần nhiều vòng.
- $\alpha$ vừa phải: chi phí giảm nhanh và ổn định.
- $\alpha$ quá lớn: bước nhảy vượt qua đáy, chi phí dao động hoặc tăng dần (phân kỳ).

> [!TIP] Theo dõi chi phí
> Ghi lại $J$ sau mỗi vòng và vẽ thành đường. Nếu đường này đi lên hoặc nhảy thất thường, việc nên thử đầu tiên là giảm $\alpha$, chẳng hạn chia 10. Cũng nên kiểm tra lại công thức đạo hàm.

### 6.4. Giới hạn của gradient descent

Thuật toán chỉ nhìn độ dốc tại chỗ đang đứng. Với hàm có nhiều chỗ trũng, nó có thể dừng ở **local minimum** (cực tiểu địa phương) hoặc chậm lại ở vùng gần phẳng. Hàm chi phí cross-entropy của hồi quy logistic là **hàm lồi** theo $w$, $b$, tức có dạng cái bát, nên không có cực tiểu địa phương nào kém hơn cực tiểu toàn cục. Mạng nơ-ron có lớp ẩn thì không có tính chất này.

### 6.5. Vì sao chọn hàm mất mát khác nhau

Ví dụ minh họa (tính tay): bốn mẫu có độ lệch 1, 1, 1 và 9. MSE là $(1+1+1+81)/4 = 21$. MAE là $(1+1+1+9)/4 = 3$. Trong MSE, mẫu lệch 9 chiếm 81 trên tổng 84. Trong MAE, nó chiếm 9 trên tổng 12. Vì vậy MSE kéo mô hình về phía điểm ngoại lai mạnh hơn nhiều. Đổi lại, MAE không có đạo hàm tại điểm độ lệch bằng 0, nên khi cài đặt phải quy ước một giá trị ở đó.

Với phân loại, xét một mẫu có $y = 1$ và dùng logarit tự nhiên. Nếu $\hat{y} = 0{,}9$ thì $L = -\ln 0{,}9 \approx 0{,}105$. Nếu $\hat{y} = 0{,}1$ thì $L = -\ln 0{,}1 \approx 2{,}303$. Đoán sai một cách tự tin bị phạt nặng. Ngoài ra, ghép MSE với hàm sigmoid tạo ra hàm chi phí không lồi, khó tối ưu hơn. Đó là lý do hồi quy logistic dùng cross-entropy.

## 7. Ví dụ minh họa

Giả sử bạn có mô hình một tham số $\hat{y} = wx$ và hai mẫu $(x, y)$ là $(1, 2)$ và $(2, 4)$. Dùng MSE làm hàm chi phí, bắt đầu từ $w = 0$, chọn $\alpha = 0{,}1$.

**Bước 1: viết hàm chi phí.** Thay dữ liệu vào:

$$J(w) = \frac{1}{2}\left[(2 - w)^2 + (4 - 2w)^2\right] = 2{,}5\,(w-2)^2$$

Nhìn công thức, ta biết trước đáy nằm ở $w = 2$. Nhờ vậy có thể kiểm tra thuật toán có đi đúng hướng không.

**Bước 2: lấy đạo hàm.** Dùng quy tắc lũy thừa và dây chuyền:

$$\frac{dJ}{dw} = 5\,(w - 2)$$

**Bước 3: lặp cập nhật** (tính tay).

| Vòng | $w$ cũ | Đạo hàm | $w$ mới | $J$ tại $w$ mới |
|---|---|---|---|---|
| 1 | 0 | -10 | 1,0 | 2,5 |
| 2 | 1,0 | -5 | 1,5 | 0,625 |
| 3 | 1,5 | -2,5 | 1,75 | 0,15625 |

Ban đầu $J = 10$. Đạo hàm âm nên $w$ tăng. Càng gần 2, đạo hàm càng nhỏ và bước càng ngắn.

**Bước 4: thử tốc độ học lớn.** Với $\alpha = 0{,}5$, ngay vòng đầu $w = 0 - 0{,}5 \times (-10) = 5$. Chi phí thành $2{,}5 \times 3^2 = 22{,}5$, lớn hơn lúc đầu. Tiếp tục lặp, $w$ sẽ càng văng xa đáy.

Đoạn mã sau lặp lại đúng quá trình trên:

```python
x = [1.0, 2.0]
y = [2.0, 4.0]
m = len(x)
w = 0.0
alpha = 0.1

for step in range(3):
    dw = sum(-2 * (yi - w * xi) * xi for xi, yi in zip(x, y)) / m
    w = w - alpha * dw
    cost = sum((yi - w * xi) ** 2 for xi, yi in zip(x, y)) / m
    print(step + 1, w, cost)
```

## 8. Thực hành

**Đề bài.** Cho mô hình $\hat{y} = wx + b$ và một mẫu duy nhất có $x = 2$, $y = 7$. Hàm mất mát là $L = (y - \hat{y})^2$. Bắt đầu với $w = 1$, $b = 1$, $\alpha = 0{,}05$. Hãy thực hiện một bước gradient descent.

- [ ] Tính $\hat{y}$ và $L$ ban đầu.
- [ ] Dùng quy tắc dây chuyền viết công thức $\frac{\partial L}{\partial w}$ và $\frac{\partial L}{\partial b}$.
- [ ] Thay số để tính hai đạo hàm.
- [ ] Cập nhật đồng thời $w$ và $b$.
- [ ] Tính lại $L$ và so sánh với ban đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ban đầu: $\hat{y} = 1 \times 2 + 1 = 3$ và $L = (7-3)^2 = 16$.

Đặt $e = y - \hat{y}$, khi đó $L = e^2$. Theo quy tắc dây chuyền:

$$\frac{\partial L}{\partial w} = 2e \cdot (-x) = -2(y-\hat{y})x, \qquad \frac{\partial L}{\partial b} = -2(y-\hat{y})$$

Thay số: $\frac{\partial L}{\partial w} = -2 \times 4 \times 2 = -16$ và $\frac{\partial L}{\partial b} = -8$.

Cập nhật: $w = 1 - 0{,}05 \times (-16) = 1{,}8$ và $b = 1 - 0{,}05 \times (-8) = 1{,}4$.

Kiểm tra: $\hat{y} = 1{,}8 \times 2 + 1{,}4 = 5$ và $L = (7-5)^2 = 4$. Mất mát giảm từ 16 xuống 4. Đạo hàm theo $w$ lớn gấp đôi đạo hàm theo $b$ vì đầu vào $x = 2$ khuếch đại ảnh hưởng của $w$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hàm mất mát với hàm chi phí** — mất mát tính cho một mẫu, chi phí là trung bình trên cả tập huấn luyện.
- **Nhầm dấu cập nhật, cộng thay vì trừ** — cộng đạo hàm là đi lên dốc, khiến chi phí tăng.
- **Nhầm đạo hàm của tích với tích các đạo hàm** — $(fg)'$ không bằng $f'g'$. Thử với $f = g = x$: đáp số đúng là $2x$, còn $f'g' = 1$.
- **Nhầm tốc độ học với đạo hàm** — $\alpha$ do người huấn luyện chọn, đạo hàm được tính từ dữ liệu và tham số hiện tại.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Hàm mất mát và hàm chi phí khác nhau thế nào, và vì sao ta tối thiểu hóa hàm chi phí?
2. Đạo hàm dương hay âm nói gì về hướng nên chỉnh tham số?
3. Điều gì xảy ra khi tốc độ học quá nhỏ hoặc quá lớn?
4. Quy tắc dây chuyền giúp gì khi một hàm được ghép từ nhiều bước tính?

## 11. Câu hỏi ôn tập

### Câu 1

Phát biểu nào mô tả đúng hàm chi phí $J(w, b)$?

A. Độ chênh lệch giữa dự đoán và nhãn của riêng một mẫu huấn luyện  
B. Trung bình giá trị mất mát trên toàn bộ tập huấn luyện  
C. Độ dài bước cập nhật tham số trong mỗi vòng của thuật toán  
D. Đạo hàm của hàm mất mát theo trọng số trên tập huấn luyện  

**Đáp án:** B. **Giải thích:** Hàm chi phí lấy trung bình mất mát của cả $m$ mẫu. A là hàm mất mát của một mẫu. C liên quan đến tốc độ học và đạo hàm. D là một thành phần của gradient, không phải hàm chi phí.

### Câu 2

Giả sử dữ liệu giá nhà của một công ty có vài giao dịch bất thường với giá cao vọt. Đội kỹ thuật muốn các điểm này ít chi phối mô hình hồi quy hơn. Trong các lựa chọn sau, hàm mất mát nào phù hợp nhất?

A. Sai số bình phương trung bình, vì bình phương làm giảm trọng lượng của lỗi lớn  
B. Entropy chéo nhị phân, vì logarit nén các giá trị giá nhà quá lớn lại  
C. Sai số tuyệt đối trung bình, vì lỗi chỉ được tính tăng theo tỉ lệ bậc nhất  
D. Sai số bình phương trung bình nhân đôi, vì hệ số lớn làm loãng điểm ngoại lai  

**Đáp án:** C. **Giải thích:** MAE phạt lỗi theo bậc nhất nên điểm ngoại lai ít chi phối hơn so với MSE. A sai vì bình phương khuếch đại lỗi lớn. B dùng cho phân loại, không dùng cho dự đoán giá. D chỉ nhân mọi lỗi với cùng một hệ số nên không đổi tỉ trọng của điểm ngoại lai.

### Câu 3

Những công thức đạo hàm nào sau đây đúng? (chọn nhiều)

A. $(x^5)' = 5x^4$  
B. $(\cos x)' = \sin x$  
C. $(\ln x)' = 1/x$ với $x > 0$  
D. $(a^x)' = x a^{x-1}$ với $a > 0$  

**Đáp án:** A, C. **Giải thích:** A đúng theo quy tắc lũy thừa và C là đạo hàm của logarit tự nhiên. B thiếu dấu trừ, đúng phải là $-\sin x$. D áp dụng nhầm quy tắc lũy thừa cho hàm mũ, đúng phải là $a^x \ln a$.

### Câu 4

Đúng hay sai: Trong gradient descent, khi đạo hàm của hàm chi phí theo $w$ tại điểm hiện tại là số âm và tốc độ học dương, bước cập nhật sẽ làm $w$ tăng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Công thức là $w := w - \alpha \frac{\partial J}{\partial w}$. Trừ đi một số âm nhân với số dương tương đương cộng thêm, nên $w$ tăng.

### Câu 5

Cho $J(w) = (w - 4)^2$, giá trị hiện tại $w = 1$ và tốc độ học $\alpha = 0{,}1$. Sau một bước gradient descent, $w$ bằng bao nhiêu?

A. $0{,}4$  
B. $1{,}3$  
C. $7{,}0$  
D. $1{,}6$  

**Đáp án:** D. **Giải thích:** Đạo hàm là $2(w-4) = -6$, nên $w$ mới bằng $1 - 0{,}1 \times (-6) = 1{,}6$. A do cộng đạo hàm thay vì trừ. B do quên hệ số 2. C do bỏ tốc độ học.

### Câu 6

Giả sử khi huấn luyện, giá trị hàm chi phí tăng dần qua từng vòng và tham số dao động ngày càng mạnh, dù công thức đạo hàm đã được kiểm tra là đúng. Việc nên thử đầu tiên là gì?

A. Giảm tốc độ học để mỗi bước không còn nhảy vượt qua đáy  
B. Tăng tốc độ học để tham số thoát khỏi vùng dao động nhanh hơn  
C. Đổi dấu trừ trong công thức cập nhật thành dấu cộng  
D. Chạy thêm thật nhiều vòng với thiết lập cũ cho đến khi chi phí giảm  

**Đáp án:** A. **Giải thích:** Chi phí tăng và dao động mạnh là dấu hiệu bước quá dài. B làm bước dài hơn nữa. C khiến thuật toán đi lên dốc. D không giúp gì vì quá trình đang phân kỳ.

### Câu 7

Đạo hàm của $y = (2x + 5)^3$ theo $x$ là biểu thức nào?

A. $3(2x+5)^2$  
B. $2(2x+5)^3$  
C. $6(2x+5)^2$  
D. $6x(2x+5)^2$  

**Đáp án:** C. **Giải thích:** Theo quy tắc dây chuyền, đạo hàm lớp ngoài $3(2x+5)^2$ nhân đạo hàm lớp trong là 2. A quên đạo hàm lớp trong. B không hạ bậc lớp ngoài. D lấy đạo hàm của $2x+5$ thành $2x$.

### Câu 8

Câu tự luận ngắn: Vì sao gradient descent cập nhật tham số bằng cách trừ đi tích của tốc độ học và đạo hàm?

**Đáp án:** Đạo hàm cho biết hàm chi phí tăng hay giảm khi tham số tăng, nên đi ngược dấu đạo hàm sẽ làm chi phí giảm nếu bước đủ nhỏ. Tốc độ học điều chỉnh độ dài của bước để tránh đi quá chậm hoặc vượt qua điểm cực tiểu.

## 12. Tóm tắt kiến thức

- Hàm mất mát đo sai số của một mẫu; hàm chi phí $J$ là trung bình mất mát trên $m$ mẫu.
- MSE và MAE dùng cho hồi quy, trong đó MAE ít nhạy với điểm ngoại lai hơn; cross-entropy dùng cho phân loại.
- Huấn luyện là tìm $w$, $b$ làm $J(w, b)$ nhỏ nhất.
- Gradient descent lặp lại phép cập nhật: tham số trừ đi $\alpha$ nhân đạo hàm của $J$ theo tham số đó.
- Đạo hàm là độ dốc, tức tốc độ thay đổi của hàm số tại một điểm.
- Quy tắc dây chuyền cho phép lấy đạo hàm của các hàm lồng nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: giới hạn và đạo hàm trong giải tích một biến, đạo hàm riêng và gradient, hàm lồi, quy tắc dây chuyền, ước lượng hợp lý cực đại và cross-entropy.

## 14. Bài học tiếp theo

Tiếp theo là [Đồ thị tính toán và gradient descent cho hồi quy logistic](./03-do-thi-tinh-toan-va-gradient-descent-cho-hoi-quy.md). Bài đó cho thấy cách áp dụng quy tắc dây chuyền theo từng bước tính để tìm đúng các đạo hàm mà gradient descent cần.
