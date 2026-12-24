---
id: "dl2--10"
title: "Batch Normalization: cách hoạt động"
description: "Sau bài này, bạn tính tay được phép biến đổi Batch Norm trên một mini-batch và cài đặt nó vào một mạng nơ-ron sâu."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "regularization", "batch-normalization", "optimization", "neural-network"]
objectives:
  - "Giải thích vì sao nên chuẩn hóa cả các giá trị ở lớp ẩn, không chỉ đầu vào"
  - "Tính được trung bình, phương sai, giá trị chuẩn hóa và giá trị tái điều chỉnh trên một mini-batch"
  - "Giải thích vai trò của hai tham số gamma, beta và lý do bỏ được tham số b"
  - "Vận dụng lớp Batch Norm có sẵn của PyTorch hoặc TensorFlow vào một mạng"
prerequisites:
  - "Bài trước: Tinh chỉnh siêu tham số"
assessment: true
---

# Batch Normalization: cách hoạt động

> [!SUMMARY] Tóm tắt nhanh
> Batch Normalization chuẩn hóa các giá trị trung gian của mạng trên từng mini-batch, rồi cho mạng tự học lại trung bình và độ phân tán phù hợp. Kỹ thuật này giúp mạng sâu dễ huấn luyện hơn và bớt nhạy với siêu tham số.

## 1. Tổng quan

Tìm siêu tham số tốt cho một mạng sâu thường tốn công, vì chỉ một lựa chọn lệch cũng có thể làm việc huấn luyện rất chậm hoặc không ổn định. **Batch Normalization** (chuẩn hóa theo lô, viết tắt là Batch Norm) là một kỹ thuật giảm bớt khó khăn đó. Nó có ba mục tiêu chính: giúp tìm siêu tham số dễ hơn, làm mạng ổn định hơn và giúp mạng rất sâu huấn luyện được dễ hơn. Bài này tập trung vào cách Batch Norm tính toán trong lúc huấn luyện. Phần lý giải vì sao nó hiệu quả và cách dùng khi dự đoán nằm ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao nên chuẩn hóa cả các giá trị ở lớp ẩn, không chỉ đầu vào.
- [ ] Tính được trung bình, phương sai, giá trị chuẩn hóa và giá trị tái điều chỉnh trên một mini-batch.
- [ ] Giải thích vai trò của $\gamma$, $\beta$ và lý do bỏ được tham số $b$.
- [ ] Vận dụng lớp Batch Norm có sẵn của PyTorch hoặc TensorFlow vào một mạng.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Tinh chỉnh siêu tham số](./01-tinh-chinh-sieu-tham-so.md). Hai điều cần nhớ:

- **Lan truyền xuôi** ở lớp $l$ gồm hai bước: tính $Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}$, rồi áp hàm kích hoạt $A^{[l]} = g(Z^{[l]})$. Ở đây $A^{[0]} = X$.
- **Mini-batch** là một nhóm nhỏ mẫu lấy từ tập huấn luyện. Mỗi mini-batch cho một lần cập nhật tham số.

## 4. Thử đoán trước

1. Chuẩn hóa đầu vào giúp học nhanh hơn. Lớp ẩn thứ ba nhận đầu vào từ đâu, và có nên chuẩn hóa thứ đó không?
2. Nếu ép mọi giá trị ẩn về trung bình 0 và phương sai 1, mạng có bị mất khả năng gì không?
3. Nếu trừ đi trung bình ngay sau khi cộng $b$, thì $b$ còn ảnh hưởng gì?

## 5. Kiến thức cốt lõi

### 5.1. Từ chuẩn hóa đầu vào đến chuẩn hóa lớp ẩn

Với một mô hình như hồi quy logistic, chuẩn hóa đầu vào giúp học nhanh hơn. Cách làm gồm các bước:

1. Tính trung bình của từng đặc trưng: $\mu = \frac{1}{m}\sum_{i=1}^{m} x^{(i)}$.
2. Trừ trung bình khỏi dữ liệu huấn luyện: $x := x - \mu$.
3. Tính phương sai của dữ liệu đã trừ trung bình: $\sigma^2 = \frac{1}{m}\sum_{i=1}^{m} (x^{(i)})^2$, bình phương theo từng phần tử.
4. Đưa các đặc trưng về cùng thang đo: $x := x / \sigma$.

Khi các đặc trưng có thang đo tương đương, bề mặt hàm mất mát bớt méo và thuật toán tối ưu đi về đích dễ hơn.

Mạng sâu không chỉ có đầu vào $x$. Nó còn có các giá trị kích hoạt $a^{[1]}, a^{[2]}, a^{[3]}$ và tiếp tục như vậy. Với lớp thứ ba, $a^{[2]}$ chính là đầu vào. Câu hỏi tự nhiên là: nếu chuẩn hóa được $a^{[2]}$, liệu việc học $W^{[3]}$ và $b^{[3]}$ có hiệu quả hơn không? Batch Norm trả lời là có, và áp ý tưởng chuẩn hóa vào bên trong mạng.

### 5.2. Chuẩn hóa trước hay sau hàm kích hoạt

Có hai vị trí để đặt phép chuẩn hóa:

| Cách làm | Chuẩn hóa đại lượng nào | Thứ tự tính | Mức độ dùng |
|---|---|---|---|
| Trước kích hoạt | $Z^{[l]}$ | Tuyến tính, Batch Norm, kích hoạt | Phổ biến hơn, dùng trong bài này |
| Sau kích hoạt | $A^{[l]}$ | Tuyến tính, kích hoạt, Batch Norm | Ít gặp hơn |

Từ đây trở đi, Batch Norm được hiểu là chuẩn hóa $Z^{[l]}$.

### 5.3. Ba bước chuẩn hóa trên mini-batch

Xét một nơron ở lớp $l$. Một mini-batch có $m$ mẫu cho ra $m$ giá trị $z^{(1)}, z^{(2)}, \dots, z^{(m)}$.

**Bước 1: tính trung bình.**

$$\mu_B = \frac{1}{m}\sum_{i=1}^{m} z^{(i)}$$

**Bước 2: tính phương sai.**

$$\sigma_B^2 = \frac{1}{m}\sum_{i=1}^{m} \left(z^{(i)} - \mu_B\right)^2$$

**Bước 3: chuẩn hóa từng giá trị.**

$$z_{norm}^{(i)} = \frac{z^{(i)} - \mu_B}{\sqrt{\sigma_B^2 + \varepsilon}}$$

Số $\varepsilon$ (epsilon) rất nhỏ, chỉ để tránh chia cho 0 khi mọi giá trị trong mini-batch bằng nhau. Sau bước này, $z_{norm}$ có trung bình 0 và phương sai xấp xỉ 1. Chữ $B$ trong $\mu_B$ nhắc rằng các thống kê này được tính trên mini-batch.

### 5.4. Tái điều chỉnh bằng gamma và beta

Không phải nơron nào cũng nên có giá trị với trung bình 0 và phương sai 1. Vì vậy Batch Norm thêm một bước nữa:

$$\tilde{z}^{(i)} = \gamma\, z_{norm}^{(i)} + \beta$$

- $\beta$ đặt **trung bình** mới của $\tilde{z}$.
- $\gamma$ đặt **độ phân tán** mới. Độ lệch chuẩn của $\tilde{z}$ xấp xỉ $\vert\gamma\vert$, nên phương sai xấp xỉ $\gamma^2$.

Cả hai là **tham số học được**, giống $W$. Mỗi nơron có một cặp riêng, nhờ đó mạng tự chọn phân bố phù hợp cho từng lớp. Giá trị $\tilde{z}$ (đọc là z ngã) thay cho $z$ khi đưa vào hàm kích hoạt.

### 5.5. Ghép vào mạng nhiều lớp

Trước đây mạng dùng thẳng $Z^{[l]}$. Bây giờ mạng dùng $\tilde{Z}^{[l]}$. Sơ đồ sau mô tả hai lớp liên tiếp:

```mermaid
flowchart LR
    X["Mini-batch X"] --> Z1["Tính Z lớp 1"]
    Z1 --> N1["Batch Norm với gamma 1 và beta 1"]
    N1 --> A1["Kích hoạt ra A lớp 1"]
    A1 --> Z2["Tính Z lớp 2"]
    Z2 --> N2["Batch Norm với gamma 2 và beta 2"]
    N2 --> A2["Kích hoạt ra A lớp 2"]
```

Công thức đầy đủ cho lớp $l$:

$$Z^{[l]} = W^{[l]} A^{[l-1]}$$

$$Z_{norm}^{[l]} = \frac{Z^{[l]} - \mu_B^{[l]}}{\sqrt{\sigma_B^{2[l]} + \varepsilon}}$$

$$\tilde{Z}^{[l]} = \gamma^{[l]} * Z_{norm}^{[l]} + \beta^{[l]}, \qquad A^{[l]} = g\left(\tilde{Z}^{[l]}\right)$$

Dấu $*$ là nhân từng phần tử. $\mu_B^{[l]}$ và $\sigma_B^{2[l]}$ được tính theo từng hàng của $Z^{[l]}$, tức là theo các mẫu trong mini-batch. Bạn có thể thêm Batch Norm vào bất kỳ lớp ẩn nào.

## 6. Giải thích chi tiết

### 6.1. Vì sao cần gamma và beta

Lấy hàm sigmoid làm ví dụ. Nếu $z$ luôn có trung bình 0 và phương sai 1, phần lớn giá trị nằm quanh đoạn gần tuyến tính của sigmoid. Mạng khó tận dụng tính phi tuyến. Với $\gamma$ và $\beta$, mạng có thể dời và kéo giãn phân bố khi điều đó làm giảm hàm mất mát.

Một trường hợp đặc biệt cho thấy Batch Norm không làm mạng yếu đi. Nếu $\gamma = \sqrt{\sigma_B^2 + \varepsilon}$ và $\beta = \mu_B$ thì $\tilde{z} = z$. Nghĩa là mạng có thể khôi phục đúng giá trị ban đầu trên mini-batch đó.

### 6.2. Vì sao bỏ được tham số b

Giả sử mỗi giá trị $z$ của một nơron đều được cộng cùng một số $b$. Trung bình cũng tăng đúng $b$. Khi lấy $z - \mu_B$, hai phần này triệt tiêu nhau. Vì vậy $b$ không còn tác dụng và được bỏ đi. Việc dịch chuyển giá trị trung bình do $\beta$ đảm nhận.

Mỗi lớp dùng Batch Norm có các tham số sau:

| Tham số | Vai trò | Kích thước |
|---|---|---|
| $W^{[l]}$ | Trọng số của phép biến đổi tuyến tính | $(n^{[l]}, n^{[l-1]})$ |
| $\gamma^{[l]}$ | Điều chỉnh độ lệch chuẩn của $\tilde{Z}^{[l]}$ | $(n^{[l]}, 1)$ |
| $\beta^{[l]}$ | Điều chỉnh trung bình của $\tilde{Z}^{[l]}$ | $(n^{[l]}, 1)$ |

> [!WARNING] Trùng tên beta
> $\beta$ của Batch Norm không liên quan đến $\beta$ trong Momentum, RMSprop hay Adam. Ở các thuật toán đó, $\beta$ là siêu tham số bạn chọn. Ở Batch Norm, $\beta$ là tham số mạng tự học.

### 6.3. Huấn luyện với mini-batch

Batch Norm thường đi cùng mini-batch gradient descent. Với mỗi mini-batch, quy trình là:

1. Lấy một mini-batch dữ liệu.
2. Lan truyền xuôi. Ở mỗi lớp dùng Batch Norm, tính $Z$, rồi tính $\mu_B$ và $\sigma_B^2$ trên chính mini-batch này.
3. Trừ trung bình, chia cho độ lệch chuẩn, nhân $\gamma$, cộng $\beta$ và đưa qua hàm kích hoạt.
4. Lan truyền ngược để lấy $dW$, $d\gamma$, $d\beta$.
5. Cập nhật tham số, rồi chuyển sang mini-batch tiếp theo.

Với gradient descent thường, phép cập nhật là:

$$\beta^{[l]} := \beta^{[l]} - \alpha\, d\beta^{[l]}, \qquad \gamma^{[l]} := \gamma^{[l]} - \alpha\, d\gamma^{[l]}$$

Trong đó $\alpha$ là learning rate. $W$ cũng được cập nhật theo cùng cách. Bạn có thể thay bằng Momentum, RMSprop hoặc Adam.

> [!NOTE] Lúc dự đoán khác
> Các công thức trên dùng thống kê của mini-batch nên áp dụng cho lúc huấn luyện. Khi dự đoán từng mẫu một, cần một cách khác để có $\mu$ và $\sigma^2$. Nội dung này thuộc bài kế tiếp.

### 6.4. Lợi ích và giới hạn

Những lợi ích thường được nêu:

- Gradient descent hội tụ nhanh hơn.
- Mạng bớt phụ thuộc vào việc chọn đúng siêu tham số.
- Huấn luyện ổn định hơn, mạng sâu dễ huấn luyện hơn.
- Có thể dùng learning rate cao hơn.
- Có tác dụng chính quy hóa nhẹ, góp phần giảm overfitting.
- Giảm **internal covariate shift**, tức hiện tượng phân bố đầu vào của một lớp ẩn liên tục thay đổi do các lớp trước đang được cập nhật.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ở bước chuẩn hóa đầu vào, phải chia cho độ lệch chuẩn $\sigma$, không chia thẳng cho phương sai $\sigma^2$. Ngoài ra, giảm internal covariate shift là cách giải thích ban đầu của Batch Norm. Các nghiên cứu sau đó cho thấy đây có thể không phải lý do chính, nên không nên coi là kết luận chắc chắn.

> [!TIP] Đừng thay thế chính quy hóa
> Tác dụng chính quy hóa của Batch Norm chỉ là hiệu ứng phụ. Nếu mô hình overfit rõ rệt, hãy vẫn dùng L2, dropout hoặc thêm dữ liệu.

## 7. Ví dụ minh họa

Ví dụ minh họa: một nơron ở lớp ẩn nhận mini-batch 4 mẫu và cho $z = [2, 4, 6, 8]$. Hiện tại $\gamma = 2$, $\beta = 1$. Bỏ qua $\varepsilon$ vì nó rất nhỏ so với phương sai. Các số dưới đây là số tính tay.

**Bước 1. Trung bình.** Cần biết tâm của dữ liệu để dời nó về 0.

$$\mu_B = \frac{2+4+6+8}{4} = 5$$

**Bước 2. Phương sai.** Cần biết dữ liệu phân tán rộng đến đâu. Độ lệch so với trung bình là $-3, -1, 1, 3$.

$$\sigma_B^2 = \frac{9+1+1+9}{4} = 5$$

**Bước 3. Chuẩn hóa.** Chia độ lệch cho $\sqrt{5} \approx 2{,}236$ để độ lệch chuẩn thành 1.

$$z_{norm} \approx [-1{,}342;\ -0{,}447;\ 0{,}447;\ 1{,}342]$$

**Bước 4. Tái điều chỉnh.** Mạng đang muốn nơron này có trung bình 1 và độ lệch chuẩn 2.

$$\tilde{z} = 2 z_{norm} + 1 \approx [-1{,}683;\ 0{,}106;\ 1{,}894;\ 3{,}683]$$

**Bước 5. Kích hoạt.** Nếu dùng ReLU thì $a \approx [0;\ 0{,}106;\ 1{,}894;\ 3{,}683]$.

Kiểm tra lại: trung bình của $\tilde{z}$ là 1, đúng bằng $\beta$. Thứ tự lớn nhỏ giữa các mẫu vẫn giữ nguyên vì $\gamma$ dương.

Đoạn mã NumPy sau làm đúng các bước đó cho cả một lớp, với mỗi hàng là một nơron:

```python
import numpy as np

def batch_norm_forward(Z, gamma, beta, eps=1e-8):
    mu = np.mean(Z, axis=1, keepdims=True)
    var = np.var(Z, axis=1, keepdims=True)
    Z_norm = (Z - mu) / np.sqrt(var + eps)
    return gamma * Z_norm + beta

Z = np.array([[2.0, 4.0, 6.0, 8.0]])
gamma = np.array([[2.0]])
beta = np.array([[1.0]])

Z_tilde = batch_norm_forward(Z, gamma, beta)
A = np.maximum(0, Z_tilde)
print(A)
```

Trong thực tế bạn không cần tự viết phần này. Các framework có sẵn lớp Batch Norm, chỉ cần một dòng. Với PyTorch, `num_features` là số nơron của lớp đứng trước, và đầu vào có dạng gồm số mẫu rồi đến số đặc trưng:

```python
import torch.nn as nn

model = nn.Sequential(
    nn.Linear(20, 64, bias=False),
    nn.BatchNorm1d(64),
    nn.ReLU(),
    nn.Linear(64, 1),
)
```

Với TensorFlow, lớp tương ứng là `BatchNormalization`:

```python
import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.Input(shape=(20,)),
    tf.keras.layers.Dense(64, use_bias=False),
    tf.keras.layers.BatchNormalization(),
    tf.keras.layers.ReLU(),
    tf.keras.layers.Dense(1),
])
```

Cả hai đoạn đều tắt bias ở lớp đứng ngay trước Batch Norm, vì $\beta$ đã làm việc đó. Lớp đầu ra không có Batch Norm theo sau nên vẫn giữ bias.

## 8. Thực hành

**Đề bài.** Một nơron nhận mini-batch có $z = [1, 2, 3, 6]$, với $\gamma = 3$ và $\beta = 2$. Bỏ qua $\varepsilon$.

1. Tính $\mu_B$, $\sigma_B^2$, $z_{norm}$ và $\tilde{z}$.
2. Cộng thêm 10 vào mọi giá trị $z$, giống như tăng $b$ thêm 10. Kết quả $\tilde{z}$ thay đổi thế nào?

- [ ] Tôi đã tính trung bình và phương sai bằng tay.
- [ ] Tôi đã chia cho độ lệch chuẩn, không chia cho phương sai.
- [ ] Tôi đã kiểm tra trung bình của $\tilde{z}$ bằng $\beta$.
- [ ] Tôi đã giải thích được kết quả ở câu 2.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.**

- $\mu_B = (1+2+3+6)/4 = 3$.
- Độ lệch là $-2, -1, 0, 3$, nên $\sigma_B^2 = (4+1+0+9)/4 = 3{,}5$.
- $\sqrt{3{,}5} \approx 1{,}871$, nên $z_{norm} \approx [-1{,}069;\ -0{,}535;\ 0;\ 1{,}604]$.
- $\tilde{z} = 3 z_{norm} + 2 \approx [-1{,}207;\ 0{,}396;\ 2;\ 6{,}811]$.

Trung bình của $\tilde{z}$ là 2, đúng bằng $\beta$.

**Câu 2.** Dãy mới là $[11, 12, 13, 16]$, trung bình 13. Độ lệch vẫn là $-2, -1, 0, 3$, nên $z_{norm}$ và $\tilde{z}$ không đổi. Đây là lý do tham số $b$ trở nên thừa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phương sai với độ lệch chuẩn** — mẫu số của phép chuẩn hóa là $\sqrt{\sigma_B^2 + \varepsilon}$, không phải $\sigma_B^2$.
- **Nhầm chuẩn hóa theo mẫu với chuẩn hóa theo mini-batch** — Batch Norm lấy trung bình của một nơron qua các mẫu, không lấy trung bình các nơron trong một mẫu.
- **Nhầm $\gamma$, $\beta$ với siêu tham số** — hai đại lượng này được học bằng gradient, bạn không phải dò giá trị cho chúng.
- **Nhầm $\tilde{z}$ với $z_{norm}$** — $z_{norm}$ chỉ là bước trung gian; giá trị đưa vào hàm kích hoạt là $\tilde{z}$.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời vào ghi chú cá nhân, không nhìn lại bài:

1. Chuẩn hóa đầu vào gợi ra ý tưởng Batch Norm như thế nào?
2. Ba bước chuẩn hóa và bước tái điều chỉnh làm gì với một nhóm số?
3. Vì sao mạng cần $\gamma$ và $\beta$ sau khi đã chuẩn hóa?
4. Vì sao thêm Batch Norm thì bỏ được $b$?

## 11. Câu hỏi ôn tập

### Câu 1

Trong dạng Batch Norm phổ biến nhất, đại lượng nào ở lớp ẩn được chuẩn hóa?

A. Ma trận trọng số $W$ của lớp, ngay sau mỗi lần cập nhật  
B. Gradient của $W$, trước khi thuật toán tối ưu sử dụng  
C. Giá trị $z$, trước khi đi qua hàm kích hoạt  
D. Nhãn $y$ của các mẫu nằm trong mini-batch hiện tại  

**Đáp án:** C. **Giải thích:** Dạng phổ biến đặt Batch Norm giữa phép biến đổi tuyến tính và hàm kích hoạt. Batch Norm không chuẩn hóa trọng số, gradient hay nhãn, nên A, B, D sai.

### Câu 2

Một nơron nhận mini-batch gồm hai giá trị $z = [1, 5]$. Cho $\gamma = 3$, $\beta = 4$ và bỏ qua $\varepsilon$. Phương sai được chia cho số mẫu. Giá trị $\tilde{z}$ là gì?

A. $[-1;\ 1]$  
B. $[1;\ 7]$  
C. $[2{,}5;\ 5{,}5]$  
D. $[7;\ 19]$  

**Đáp án:** B. **Giải thích:** Trung bình là 3, phương sai là 4, độ lệch chuẩn là 2, nên $z_{norm} = [-1; 1]$ và $\tilde{z} = [1; 7]$. A mới dừng ở $z_{norm}$. C là kết quả khi chia nhầm cho phương sai. D là kết quả khi nhân $z$ gốc với $\gamma$ rồi cộng $\beta$ mà không chuẩn hóa.

### Câu 3

Vì sao có thể bỏ tham số $b$ ở một lớp dùng Batch Norm trước hàm kích hoạt?

A. Phép trừ trung bình triệt tiêu $b$, còn $\beta$ lo việc dịch chuyển  
B. Hệ số $\gamma$ nhân vào $z_{norm}$ đã đảm nhận việc dịch chuyển trung bình  
C. Số $\varepsilon$ cộng vào phương sai đã thay cho vai trò của $b$ trong lớp  
D. Gradient của $b$ lớn dần khi mạng sâu nên phải bỏ để tránh bùng nổ  

**Đáp án:** A. **Giải thích:** Cộng cùng một số $b$ vào mọi mẫu làm trung bình tăng đúng $b$, nên $z - \mu_B$ không đổi. B sai vì $\gamma$ điều chỉnh độ phân tán. C sai vì $\varepsilon$ chỉ tránh chia cho 0. D không đúng, việc bỏ $b$ không liên quan đến gradient bùng nổ.

### Câu 4

Những phát biểu nào đúng về $\gamma$ và $\beta$ trong Batch Norm? (chọn nhiều)

A. Chúng được cập nhật bằng gradient trong quá trình huấn luyện  
B. Chúng được chọn bằng cách thử nhiều giá trị trên tập dev  
C. Có thể cập nhật chúng bằng Adam, RMSprop hoặc Momentum  
D. Chúng quyết định độ phân tán và trung bình của $\tilde{z}$  

**Đáp án:** A, C, D. **Giải thích:** $\gamma$ và $\beta$ là tham số học được, nên dùng được mọi thuật toán tối ưu dựa trên gradient. $\gamma$ điều chỉnh độ phân tán, $\beta$ điều chỉnh trung bình. B sai vì đó là cách chọn siêu tham số.

### Câu 5

Đúng hay sai: Batch Norm luôn buộc giá trị đưa vào hàm kích hoạt có trung bình 0 và phương sai 1.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chỉ $z_{norm}$ mới có trung bình 0 và phương sai xấp xỉ 1. Giá trị đưa vào hàm kích hoạt là $\tilde{z} = \gamma z_{norm} + \beta$, có trung bình và phương sai do mạng học.

### Câu 6

Một lớp ẩn có 20 nơron, nhận đầu vào từ lớp trước có 10 nơron, dùng Batch Norm và đã bỏ $b$. Lớp này có bao nhiêu tham số học được, tính cả $W$, $\gamma$ và $\beta$?

A. 200 tham số  
B. 220 tham số  
C. 260 tham số  
D. 240 tham số  

**Đáp án:** D. **Giải thích:** $W$ có $20 \times 10 = 200$ phần tử, $\gamma$ có 20 và $\beta$ có 20, tổng là 240. A bỏ sót cả $\gamma$ và $\beta$. B chỉ tính một trong hai. C tính thừa thêm 20 tham số $b$ đã bỏ.

### Câu 7

Vì sao sau khi chuẩn hóa $z$ về trung bình 0 và phương sai 1, Batch Norm còn nhân với $\gamma$ và cộng $\beta$?

**Đáp án:** Vì trung bình 0 và phương sai 1 không phải lúc nào cũng là phân bố tốt nhất cho mọi lớp, chẳng hạn nó có thể giữ đầu vào của sigmoid quanh vùng gần tuyến tính; $\gamma$ và $\beta$ cho phép mạng tự học độ phân tán và trung bình phù hợp.

## 12. Tóm tắt kiến thức

- Batch Norm mở rộng ý tưởng chuẩn hóa đầu vào sang các giá trị ẩn, phổ biến nhất là chuẩn hóa $Z$ trước hàm kích hoạt.
- Trên mỗi mini-batch: tính $\mu_B$, tính $\sigma_B^2$, chuẩn hóa thành $z_{norm}$, rồi lấy $\tilde{z} = \gamma z_{norm} + \beta$.
- $\gamma$ và $\beta$ được học cùng $W$ bằng gradient descent hoặc các thuật toán tối ưu nâng cao.
- Tham số $b$ trở nên thừa và được thay bằng $\beta$.
- Lợi ích chính là hội tụ nhanh và ổn định hơn, bớt nhạy với siêu tham số, kèm tác dụng chính quy hóa nhẹ.
- PyTorch và TensorFlow đều có sẵn lớp Batch Norm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên tự đọc thêm: bài báo "Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift"; tài liệu chính thức về `torch.nn.BatchNorm1d` và `tf.keras.layers.BatchNormalization`; khái niệm Layer Normalization.

## 14. Bài học tiếp theo

Tiếp tục với [Vì sao Batch Norm hiệu quả và dùng khi suy luận](./03-vi-sao-batch-norm-hieu-qua-va-dung-khi-suy-luan.md). Bạn đã biết cách tính trong lúc huấn luyện, và bước tiếp theo là hiểu lý do nó có tác dụng cùng cách dự đoán khi không có mini-batch.
