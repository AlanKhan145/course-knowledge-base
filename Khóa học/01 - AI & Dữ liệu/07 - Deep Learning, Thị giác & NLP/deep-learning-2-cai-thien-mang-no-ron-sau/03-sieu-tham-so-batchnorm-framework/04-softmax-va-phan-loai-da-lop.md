---
id: "dl2--12"
title: "Softmax và phân loại đa lớp"
description: "Sau bài này bạn tính được đầu ra softmax, hàm mất mát và gradient của một mạng phân loại nhiều lớp."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "softmax", "multiclass-classification", "cross-entropy"]
objectives:
  - "Tính xác suất của từng lớp từ vector điểm số bằng hàm softmax"
  - "So sánh softmax với hardmax và với logistic regression"
  - "Tính loss, cost và gradient theo Z cho mạng có đầu ra softmax"
  - "Vận dụng NumPy để viết softmax và cost ở dạng vector hóa"
prerequisites:
  - "Bài trước: Vì sao Batch Norm hiệu quả và dùng khi suy luận"
assessment: true
---

# Softmax và phân loại đa lớp

> [!SUMMARY] Tóm tắt nhanh
> Softmax biến các điểm số ở tầng cuối thành một phân bố xác suất trên nhiều lớp. Nhờ đó mạng nơ-ron giải được bài toán có hơn hai nhãn, và vẫn được huấn luyện bằng gradient descent quen thuộc.

## 1. Tổng quan

Nhiều bài toán thực tế không dừng ở câu hỏi "có hay không". Một ứng dụng phân loại ảnh có thể cần chỉ ra ảnh chụp mèo, chó hay gà con. Đầu ra sigmoid đơn lẻ chỉ cho một xác suất, nên chưa đủ cho việc này. **Softmax regression** (hồi quy softmax) là phần mở rộng của logistic regression cho nhiều lớp. Bài này nằm trong module về siêu tham số, Batch Norm và framework, và chuẩn bị cho bạn hàm mất mát thường gặp khi dùng framework.

## 2. Mục tiêu học tập

- [ ] Tính được xác suất của từng lớp từ vector điểm số bằng hàm softmax.
- [ ] So sánh được softmax với hardmax và với logistic regression.
- [ ] Tính được loss, cost và gradient theo $Z$ cho mạng có đầu ra softmax.
- [ ] Viết được softmax và cost ở dạng vector hóa bằng NumPy.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Vì sao Batch Norm hiệu quả và dùng khi suy luận](./03-vi-sao-batch-norm-hieu-qua-va-dung-khi-suy-luan.md). Bạn không cần nắm hết Batch Norm mới học được softmax, nhưng cần nhớ hai điều:

- Mỗi tầng tính phần tuyến tính $Z^{[l]}$ trước, rồi mới áp dụng hàm kích hoạt để được $A^{[l]}$.
- Trong logistic regression, đầu ra sigmoid $\hat{y}$ là xác suất nhãn bằng 1, còn $1 - \hat{y}$ là xác suất nhãn bằng 0.

## 4. Thử đoán trước

1. Một mạng phân biệt 4 loại con vật thì tầng đầu ra nên có mấy đơn vị?
2. Bốn điểm số là 5, 2, -1, 3. Làm sao biến chúng thành bốn số dương có tổng bằng 1?
3. Mô hình gán xác suất 0.2 cho lớp đúng. Mức phạt nên lớn hơn hay nhỏ hơn so với khi gán 0.9?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại nhị phân và phân loại đa lớp

**Binary classification** (phân loại nhị phân) chỉ có hai nhãn, 0 hoặc 1. Ví dụ: "Bức ảnh này có phải là mèo không?".

**Multi-class classification** (phân loại đa lớp) có nhiều hơn hai nhãn. Ví dụ: xếp một ảnh vào một trong các nhóm mèo, chó, gà con.

Gọi $C$ là số lớp. Các lớp được đánh chỉ số từ $0$ đến $C-1$. Tầng đầu ra có đúng $C$ đơn vị, mỗi đơn vị cho xác suất ảnh thuộc về một lớp. Tổng các xác suất bằng 1.

Ví dụ minh họa: với bốn lớp "khác", "mèo", "chó", "gà con", ta đánh số 0, 1, 2, 3. Đầu ra $\hat{y}$ là vector có 4 phần tử.

### 5.2. Hai bước tính ở tầng cuối

Gọi $L$ là tầng đầu ra. **Softmax** là hàm kích hoạt của tầng này.

Bước 1 là phần tuyến tính, giống mọi tầng khác:

$$Z^{[L]} = W^{[L]} A^{[L-1]} + b^{[L]}$$

Bước 2 là hàm softmax. Đầu tiên lấy lũy thừa cơ số $e$ cho từng phần tử, sau đó chia cho tổng:

$$T = e^{Z^{[L]}}, \qquad A^{[L]}_i = \frac{T_i}{\sum_{j=1}^{C} T_j}$$

Phép lũy thừa làm mọi giá trị thành số dương, kể cả khi $z_i$ âm. Phép chia cho tổng làm các giá trị cộng lại bằng 1. Kết quả $A^{[L]} = \hat{y}$ là vector $C$ phần tử.

```mermaid
flowchart LR
    A["Kích hoạt tầng trước"] --> B["Tính Z tuyến tính"]
    B --> C["Lũy thừa e để được T"]
    C --> D["Chia cho tổng của T"]
    D --> E["Xác suất của C lớp"]
```

Khác với sigmoid hay ReLU, softmax không xử lý từng số một cách độc lập. Nó nhận cả vector, vì mẫu số phụ thuộc vào mọi phần tử.

### 5.3. Một phép tính đầy đủ

Lấy $Z^{[L]} = [5, 2, -1, 3]$.

| Lớp | $z$ | $T = e^z$ | Xác suất |
|---|---|---|---|
| 0 | 5 | 148.4 | 148.4 / 176.3 = 0.842 (84.2%) |
| 1 | 2 | 7.4 | 7.4 / 176.3 = 0.042 (4.2%) |
| 2 | -1 | 0.4 | 0.4 / 176.3 = 0.002 (0.2%) |
| 3 | 3 | 20.1 | 20.1 / 176.3 = 0.114 (11.4%) |

Tổng của cột $T$ là $148.4 + 7.4 + 0.4 + 20.1 = 176.3$. Mô hình nghiêng mạnh về lớp 0. Lớp 3 đứng thứ hai. Để ý rằng $z_0$ chỉ hơn $z_3$ có 2 đơn vị, nhưng xác suất lớn hơn khoảng 7 lần, vì tỉ số giữa chúng là $e^2$.

### 5.4. Softmax và hardmax

**Hardmax** tìm phần tử lớn nhất của $Z$, gán cho nó giá trị 1 và gán 0 cho tất cả phần tử còn lại. Đây là quyết định cứng. Softmax thì "mềm" hơn: phần tử lớn nhất có xác suất cao nhất, nhưng các phần tử khác không bị xóa hẳn.

| Tiêu chí | Hardmax | Softmax |
|---|---|---|
| Đầu ra với $Z = [5, 2, -1, 3]$ | $[1, 0, 0, 0]$ | $[0.842, 0.042, 0.002, 0.114]$ |
| Ý nghĩa | Chỉ cho biết lớp thắng | Cho biết mức tin cậy vào từng lớp |
| Khi $Z$ thay đổi nhẹ | Thường giữ nguyên, hoặc nhảy đột ngột | Thay đổi liên tục |
| Dùng để học bằng gradient | Không phù hợp | Phù hợp |

Nhờ đầu ra thay đổi liên tục, gradient cho mô hình biết nên chỉnh tham số theo hướng nào. Đó là lý do softmax giúp mô hình học được một cách mềm mại.

### 5.5. Liên hệ với logistic regression

Softmax tổng quát hóa logistic regression cho $C$ lớp. Khi $C = 2$, nó trở về đúng logistic regression. Ví dụ đầu ra $[0.842, 0.158]$ có tổng bằng 1, nên chỉ cần biết số đầu là suy ra số sau. Cụ thể:

$$\frac{e^{z_1}}{e^{z_1} + e^{z_2}} = \frac{1}{1 + e^{-(z_1 - z_2)}}$$

Vế phải chính là sigmoid của hiệu $z_1 - z_2$. Vì vậy với hai lớp, một đơn vị sigmoid là đủ.

### 5.6. Loss và cost

Nhãn thật được viết dạng **one-hot**: vector có đúng một số 1 ở vị trí lớp đúng, còn lại là 0. **Loss function** (hàm mất mát) cho một mẫu, còn gọi là **cross-entropy**, là:

$$\mathcal{L}(\hat{y}, y) = -\sum_{j=1}^{C} y_j \log \hat{y}_j$$

Ở đây $\log$ là logarit tự nhiên. Giả sử $y = [0, 1, 0, 0]$, tức phần tử thứ hai là lớp đúng (chỉ số lớp 1 khi đếm từ 0), và $\hat{y} = [0.1, 0.2, 0.3, 0.4]$. Mọi số hạng có $y_j = 0$ đều biến mất:

$$\mathcal{L} = -\log \hat{y}_2 = -\log 0.2 \approx 1.609$$

Muốn loss giảm, mô hình phải tăng xác suất của lớp đúng.

**Cost function** (hàm chi phí) trên toàn tập huấn luyện là trung bình loss của $m$ mẫu:

$$J = \frac{1}{m} \sum_{i=1}^{m} \mathcal{L}\left(\hat{y}^{(i)}, y^{(i)}\right)$$

Gradient descent được dùng để giảm $J$.

### 5.7. Dạng vector hóa và backpropagation

Xếp nhãn của $m$ mẫu theo cột ta được ma trận $Y$ có hình $(C, m)$. Ma trận dự đoán $\hat{Y}$ cũng có hình $(C, m)$. Mỗi cột ứng với một mẫu.

Đạo hàm của loss theo $Z$ ở tầng cuối rất gọn. Viết cho cả batch:

$$dZ^{[L]} = \hat{Y} - Y$$

Từ đó tính gradient của tham số, trong đó hệ số $\frac{1}{m}$ đến từ phép lấy trung bình trong $J$:

$$dW^{[L]} = \frac{1}{m}\, dZ^{[L]} A^{[L-1]T}, \qquad db^{[L]} = \frac{1}{m} \sum_{i=1}^{m} dZ^{[L](i)}$$

Cuối cùng cập nhật với **learning rate** (tốc độ học) $\alpha$:

$$W = W - \alpha \, dW, \qquad b = b - \alpha \, db$$

## 6. Giải thích chi tiết

### Vì sao đạo hàm gọn như vậy

Với lớp đúng, $\hat{y}_j - 1$ là số âm. Gradient descent trừ đi số âm, nên $z_j$ được đẩy lên. Với mỗi lớp sai, $\hat{y}_j - 0$ là số dương, nên $z_j$ bị đẩy xuống. Mức đẩy tỉ lệ với độ sai: lớp sai nào đang được tin nhiều thì bị kéo xuống mạnh. Khi dự đoán gần khớp nhãn, gradient gần bằng 0.

### Biên quyết định

Nếu không có tầng ẩn, mạng softmax chỉ chia không gian đầu vào bằng các đường biên tuyến tính. Thêm tầng ẩn thì mạng học được biên cong và phức tạp hơn. Điều này có thể cải thiện độ chính xác khi dữ liệu cần biên như vậy. Nó không bảo đảm kết quả tốt hơn trên dữ liệu mới, vì mạng lớn cũng dễ overfit.

### Khi nào dùng softmax

Softmax hợp với bài toán mà mỗi mẫu thuộc đúng một lớp:

- Nhận diện ảnh: mèo, chó, người, xe hơi.
- Phân loại văn bản: gán chủ đề cho bài báo. Lọc email spam là trường hợp hai lớp, dùng sigmoid cũng được.
- Nhận diện chữ viết tay: các chữ số từ 0 đến 9 trong bộ dữ liệu MNIST, tức $C = 10$.

> [!WARNING] Nhiều nhãn cùng lúc
> Softmax buộc các xác suất cộng lại bằng 1, nên các lớp cạnh tranh nhau. Nếu một ảnh có thể vừa có mèo vừa có chó, đó là bài toán **multi-label** (đa nhãn). Khi đó hãy dùng một sigmoid riêng cho mỗi nhãn.

> [!WARNING] Tràn số khi lũy thừa
> Nếu $z$ rất lớn, $e^z$ vượt quá khả năng biểu diễn của số thực dấu phẩy động. Cách xử lý là trừ $\max(z)$ khỏi mọi phần tử trước khi lũy thừa. Kết quả softmax không đổi, vì tử và mẫu cùng được nhân với một hằng số.

### Framework làm giúp phần nào

Trong thực tế, các framework như TensorFlow hay PyTorch tự tính gradient. Bạn định nghĩa forward propagation và hàm mất mát, còn backpropagation được xử lý tự động. Bạn vẫn cần gọi bộ tối ưu để cập nhật tham số.

> [!TIP] Dùng logits trực tiếp
> Vector $Z^{[L]}$ trước softmax thường được gọi là **logits**. Nhiều hàm cross-entropy của framework nhận thẳng logits và tự tính softmax bên trong để ổn định số. Hãy đọc tài liệu của hàm bạn dùng, tránh áp dụng softmax hai lần.

## 7. Ví dụ minh họa

Giả sử một mạng phân loại ảnh thành ba lớp theo thứ tự mèo, chó, gà con. Với một ảnh chó, tầng cuối cho $Z = [2, 1, 0]$. Các số dưới đây được tính tay và làm tròn.

**Bước 1. Lũy thừa.** $T = [e^2, e^1, e^0] = [7.389, 2.718, 1]$. Làm việc này để mọi điểm số thành số dương.

**Bước 2. Chuẩn hóa.** Tổng là $11.107$, nên $\hat{y} = [0.665, 0.245, 0.090]$. Mô hình đang đoán là mèo, tức đoán sai.

**Bước 3. Tính loss.** Nhãn thật là $y = [0, 1, 0]$, nên $\mathcal{L} = -\log 0.245 \approx 1.408$. Chỉ xác suất của lớp "chó" đi trực tiếp vào công thức.

**Bước 4. Tính gradient.** $dZ = \hat{y} - y = [0.665, -0.755, 0.090]$. Dấu âm ở vị trí "chó" nghĩa là điểm số này cần tăng. Hai vị trí còn lại cần giảm.

**Bước 5. Kiểm tra hướng cập nhật.** Để thấy tác dụng, giả sử ta chỉnh trực tiếp $Z$ với $\alpha = 1$. Trong mạng thật, ta cập nhật $W$ và $b$, rồi $Z$ thay đổi theo. Ta được $Z_{\text{mới}} = [1.335, 1.755, -0.090]$. Softmax cho khoảng $[0.362, 0.551, 0.087]$ và loss còn khoảng $0.596$. Lớp "chó" đã vươn lên dẫn đầu.

## 8. Thực hành

**Đề bài.** Một mạng có 4 lớp, đánh chỉ số 0 đến 3. Với một mẫu, tầng cuối cho $Z = [1, 3, 0, 1]$ và lớp đúng là lớp 2.

- [ ] Tính tay $T$ và $\hat{y}$.
- [ ] Viết đầu ra hardmax của $Z$.
- [ ] Viết vector one-hot $y$, rồi tính loss.
- [ ] Tính $dZ$ và cho biết điểm số nào cần tăng.
- [ ] Viết hàm NumPy tính softmax và cost cho ma trận hình $(C, m)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$T = [2.718, 20.086, 1, 2.718]$, tổng là $26.522$. Suy ra $\hat{y} \approx [0.102, 0.757, 0.038, 0.102]$. Tổng các số đã làm tròn lệch 1 một chút là do làm tròn.

Hardmax cho $[0, 1, 0, 0]$. Nhãn one-hot là $y = [0, 0, 1, 0]$.

Loss là $-\log \hat{y}$ tại lớp 2, khoảng $3.278$. Giá trị này lớn vì mô hình gần như bỏ qua lớp đúng.

$dZ \approx [0.102, 0.757, -0.962, 0.102]$. Chỉ điểm số của lớp 2 cần tăng. Điểm số của lớp 1 bị kéo xuống mạnh nhất.

Mã tham khảo:

```python
import numpy as np

def softmax(Z):
    # Z có hình (C, m), mỗi cột là một mẫu
    Z_shift = Z - np.max(Z, axis=0, keepdims=True)
    T = np.exp(Z_shift)
    return T / np.sum(T, axis=0, keepdims=True)

def compute_cost(Y_hat, Y):
    m = Y.shape[1]
    return -np.sum(Y * np.log(Y_hat + 1e-12)) / m

Z = np.array([[1.0], [3.0], [0.0], [1.0]])
Y = np.array([[0.0], [0.0], [1.0], [0.0]])
Y_hat = softmax(Z)
dZ = Y_hat - Y
print(Y_hat)
print(compute_cost(Y_hat, Y))
print(dZ)
```

`axis=0` nghĩa là cộng theo các lớp, riêng cho từng mẫu. Số rất nhỏ `1e-12` tránh lấy logarit của 0.

</details>

## 9. Những lỗi thường gặp

- **Nhầm softmax với sigmoid cho từng lớp** — softmax cho các xác suất có tổng bằng 1; các sigmoid riêng lẻ thì không bị ràng buộc này và hợp với bài toán đa nhãn.
- **Nhầm chiều lấy tổng** — với ma trận hình $(C, m)$, phải cộng theo `axis=0`. Cộng theo `axis=1` là trộn các mẫu với nhau mà chương trình vẫn chạy.
- **Nhầm loss với cost** — loss tính cho một mẫu, cost là trung bình loss trên $m$ mẫu.
- **Nhầm chỉ số lớp với vector one-hot** — lớp 2 trong bốn lớp đánh số từ 0 được viết là $[0, 0, 1, 0]$. Hãy kiểm tra hàm mất mát của thư viện đang chờ dạng nhãn nào.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời vào ghi chú cá nhân, không nhìn lại bài.

1. Vì sao softmax cần cả phép lũy thừa lẫn phép chia cho tổng?
2. Softmax khác hardmax ở điểm nào, và điều đó ảnh hưởng gì tới việc học?
3. Vì sao loss chỉ phụ thuộc trực tiếp vào xác suất của lớp đúng, mà việc giảm loss vẫn làm thay đổi điểm số của các lớp khác?
4. Hãy giải thích cho một người bạn ý nghĩa của từng phần tử trong $\hat{y} - y$.

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng nơ-ron dùng softmax để phân loại ảnh vào 6 lớp. Phát biểu nào đúng về tầng đầu ra?

A. Có 1 đơn vị, giá trị của nó là chỉ số của lớp được dự đoán  
B. Có 6 đơn vị, các đầu ra không âm và có tổng bằng 1  
C. Có 6 đơn vị, mỗi đầu ra độc lập và tổng có thể lớn hơn 1  
D. Có 5 đơn vị, lớp thứ sáu luôn được gán xác suất bằng 0  

**Đáp án:** B. **Giải thích:** Softmax cần một đơn vị cho mỗi lớp và chuẩn hóa để tổng bằng 1. A sai vì đầu ra là các xác suất, không phải chỉ số lớp. C mô tả các sigmoid độc lập. D sai vì mọi lớp đều có đơn vị và xác suất riêng.

### Câu 2

Khi số lớp $C = 2$, softmax regression có quan hệ thế nào với logistic regression?

A. Nó trở thành hardmax, chỉ xuất ra hai giá trị 0 và 1  
B. Nó thành hai mô hình logistic không liên quan đến nhau  
C. Nó tương đương logistic regression, hai xác suất bù nhau  
D. Nó không dùng được vì softmax yêu cầu ít nhất ba lớp  

**Đáp án:** C. **Giải thích:** Với hai lớp, xác suất lớp thứ nhất bằng sigmoid của hiệu hai điểm số, lớp kia là phần bù. A sai vì softmax vẫn cho giá trị liên tục. B sai vì hai xác suất ràng buộc nhau. D sai vì softmax áp dụng được cho hai lớp.

### Câu 3

Cho vector điểm số $Z = [\ln 2, 0, 0]$. Xác suất softmax của lớp đầu tiên là bao nhiêu?

A. 0.25  
B. 0.33  
C. 0.67  
D. 0.50  

**Đáp án:** D. **Giải thích:** Lũy thừa cho $T = [2, 1, 1]$, tổng bằng 4, nên xác suất lớp đầu là $2/4 = 0.50$. A là xác suất của mỗi lớp còn lại. B là kết quả khi ba điểm số bằng nhau. C không khớp với phép chuẩn hóa này.

### Câu 4

Những phát biểu nào đúng khi so sánh softmax và hardmax? (chọn nhiều)

A. Hardmax gán 1 cho phần tử lớn nhất và 0 cho các phần tử khác  
B. Softmax đổi phần tử lớn nhất thành 1 rồi chia đều phần còn lại  
C. Softmax giữ thứ tự lớn bé của các điểm số trong đầu ra  
D. Hardmax phản ánh đầy đủ độ chênh lệch giữa các điểm số  

**Đáp án:** A, C. **Giải thích:** A là định nghĩa của hardmax. C đúng vì hàm mũ đồng biến và mọi phần tử chia cho cùng một tổng. B sai vì softmax không gán 1 hay chia đều. D sai vì hardmax bỏ hết thông tin về độ chênh lệch.

### Câu 5

Đúng hay sai: khi lớp đúng được biểu diễn bằng vector one-hot, cross-entropy của một mẫu bằng âm logarit của xác suất mà mô hình gán cho lớp đúng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trong tổng $-\sum_j y_j \log \hat{y}_j$, chỉ số hạng của lớp đúng có $y_j = 1$, các số hạng khác bằng 0.

### Câu 6

Một mẫu có nhãn one-hot $y = [0, 0, 1]$ và dự đoán $\hat{y} = [0.7, 0.2, 0.1]$. Loss cross-entropy (logarit tự nhiên) gần với giá trị nào?

A. 2.30  
B. 0.36  
C. 1.61  
D. 0.10  

**Đáp án:** A. **Giải thích:** Lớp đúng là phần tử thứ ba, nên loss là $-\ln 0.1 \approx 2.30$. B là $-\ln 0.7$, lấy nhầm lớp có xác suất cao nhất. C là $-\ln 0.2$, lấy nhầm lớp thứ hai. D là xác suất, chưa lấy logarit.

### Câu 7

Với một mẫu có $\hat{y} = [0.6, 0.3, 0.1]$ và $y = [0, 1, 0]$, ma trận cột $dZ$ ở tầng softmax bằng bao nhiêu?

A. $[-0.6, 0.7, -0.1]$  
B. $[0.6, 1.3, 0.1]$  
C. $[0.6, -0.7, 0.1]$  
D. $[0, -0.7, 0]$  

**Đáp án:** C. **Giải thích:** $dZ = \hat{y} - y = [0.6, -0.7, 0.1]$. A lấy $y - \hat{y}$ nên ngược dấu. B cộng hai vector thay vì trừ. D bỏ mất gradient của các lớp sai.

### Câu 8

Giả sử một nhóm làm hệ thống gắn thẻ ảnh, trong đó một ảnh có thể đồng thời chứa người, xe hơi và chó. Vì sao một tầng softmax duy nhất trên ba thẻ này không phù hợp, và nên thay bằng gì?

**Đáp án:** Softmax buộc ba xác suất có tổng bằng 1 nên các thẻ cạnh tranh nhau, trong khi nhiều thẻ có thể cùng đúng. Nên dùng một đầu ra sigmoid riêng cho mỗi thẻ, kèm loss nhị phân trên từng thẻ.

## 12. Tóm tắt kiến thức

- Phân loại đa lớp có hơn hai nhãn; tầng đầu ra softmax có $C$ đơn vị, ứng với các lớp từ 0 đến $C-1$.
- Softmax lấy $e^{z_i}$ rồi chia cho tổng, cho ra các xác suất có tổng bằng 1.
- Hardmax chỉ chọn lớp lớn nhất; softmax giữ mức tin cậy của mọi lớp và hợp với gradient descent.
- Khi $C = 2$, softmax tương đương logistic regression.
- Loss là $-\sum_j y_j \log \hat{y}_j$; cost $J$ là trung bình loss trên $m$ mẫu.
- Gradient ở tầng cuối là $dZ^{[L]} = \hat{Y} - Y$; framework có thể tự làm phần backpropagation.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên tự đọc thêm: softmax function, cross-entropy loss, maximum likelihood estimation, one-hot encoding, multi-label classification, numerical stability của log-softmax.

## 14. Bài học tiếp theo

Tiếp tục với [Framework học sâu và TensorFlow](./05-framework-hoc-sau-va-tensorflow.md). Bạn sẽ thấy cách để framework lo phần tính gradient mà ở đây ta vừa làm bằng tay.
