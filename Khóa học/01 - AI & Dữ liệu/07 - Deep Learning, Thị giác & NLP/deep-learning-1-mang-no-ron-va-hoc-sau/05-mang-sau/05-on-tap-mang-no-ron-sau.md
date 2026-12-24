---
id: "dl1--22"
title: "Ôn tập: Mạng nơ-ron sâu"
description: "Sau bài này bạn kiểm tra được kích thước ma trận, giải thích được lan truyền tiến và ngược qua L lớp, và phân biệt được tham số với siêu tham số."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "mang-no-ron-sau", "lan-truyen-nguoc", "sieu-tham-so", "on-tap"]
objectives:
  - "Xác định số lớp, kích thước ma trận và số tham số của một mạng nơ-ron sâu"
  - "Vận dụng công thức lan truyền tiến và lan truyền ngược cho một lớp bất kỳ"
  - "Giải thích vì sao biểu diễn sâu có lợi so với mạng nông"
  - "Phân biệt tham số với siêu tham số và đề xuất cách điều chỉnh siêu tham số"
prerequisites:
  - "Bài trước: Dự án: tự xây mạng nơ-ron sâu bằng NumPy"
assessment: true
---

# Ôn tập: Mạng nơ-ron sâu

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính về mạng nơ-ron sâu: ký hiệu, kích thước ma trận, lan truyền tiến, lan truyền ngược và siêu tham số. Nắm chắc chúng giúp bạn tự viết và tự gỡ lỗi một mạng nhiều lớp.

## 1. Tổng quan

Module này mở rộng mạng một lớp ẩn thành mạng có $L$ lớp. Ý tưởng tính toán không đổi: mỗi lớp làm một phép biến đổi tuyến tính rồi áp dụng hàm kích hoạt. Cái mới là phải tổ chức phép tính cho nhiều lớp, giữ đúng kích thước ma trận và chọn cấu trúc mạng hợp lý.

Bài ôn gồm bảng thuật ngữ, ba câu giải mẫu, danh sách lỗi hay gặp và bộ câu hỏi tự kiểm tra. Bạn nên tự làm câu hỏi trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Tính được kích thước của $W^{[l]}$, $b^{[l]}$, $Z^{[l]}$, $A^{[l]}$ và số tham số của mạng.
- [ ] Viết được công thức lan truyền tiến và lan truyền ngược cho lớp $l$.
- [ ] Giải thích được lợi ích của biểu diễn sâu bằng ví dụ cụ thể.
- [ ] Phân biệt được tham số, siêu tham số và biết chỉnh tốc độ học.

## 3. Kiến thức cần chuẩn bị

- [Mạng nơ-ron sâu và lan truyền tiến](./01-mang-no-ron-sau-va-lan-truyen-tien.md)
- [Vì sao cần mạng sâu và các khối xây dựng](./02-vi-sao-can-mang-sau-va-cac-khoi-xay-dung.md)
- [Lan truyền ngược, siêu tham số và liên hệ với não bộ](./03-lan-truyen-nguoc-sieu-tham-so-va-lien-he-voi-nao-bo.md)
- Bài trước: [Dự án: tự xây mạng nơ-ron sâu bằng NumPy](./04-du-an-tu-xay-mang-no-ron-sau-bang-numpy.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Siêu tham số"] --> B["Cấu trúc mạng L lớp"]
    B --> C["Tham số W và b"]
    C --> D["Lan truyền tiến"]
    D --> E["Hàm chi phí"]
    D --> F["Bộ nhớ đệm cache"]
    F --> G["Lan truyền ngược"]
    E --> G
    G --> H["Gradient descent"]
    H --> C
```

Siêu tham số quyết định mạng có bao nhiêu lớp và mỗi lớp rộng bao nhiêu. Lan truyền tiến dùng tham số để tạo ra dự đoán, đồng thời lưu các giá trị trung gian. Hàm chi phí đo độ sai, còn lan truyền ngược dùng cache để tính gradient. Gradient descent cập nhật tham số rồi vòng lặp bắt đầu lại.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Shallow model** (mô hình nông) | Mô hình không có hoặc có rất ít lớp ẩn | Hồi quy logistic |
| **Deep neural network** (mạng nơ-ron sâu) | Mạng có nhiều lớp ẩn, thường từ 2 lớp ẩn trở lên; ranh giới chỉ là tương đối | Mạng 5 lớp ẩn |
| **Deep learning** (học sâu) | Tên gọi cho việc học bằng mạng nơ-ron nhiều lớp | Nhận diện ảnh, giọng nói, ngôn ngữ |
| **CNN**, **RNN** (mạng tích chập, mạng hồi tiếp) | Hai họ mạng sâu có cấu trúc chuyên biệt | CNN cho ảnh, RNN cho chuỗi |
| $L$ (số lớp) | Số lớp ẩn cộng lớp đầu ra, không tính lớp đầu vào | 2 lớp ẩn thì $L = 3$ |
| $n^{[l]}$ (số nơ-ron lớp $l$) | Số đơn vị của lớp $l$; $n^{[0]} = n_x$ là số đặc trưng | $n^{[L]} = 1$ khi phân loại nhị phân |
| **Weights** $W^{[l]}$ (trọng số) | Điều chỉnh ảnh hưởng của từng đầu vào; hình $(n^{[l]}, n^{[l-1]})$ | $W^{[1]}$ hình $(3, 2)$ |
| **Bias** $b^{[l]}$ (hệ số bù) | Dịch ngưỡng kích hoạt; hình $(n^{[l]}, 1)$ | $b^{[1]}$ hình $(3, 1)$ |
| **Activation** $a^{[l]}$ (giá trị kích hoạt) | Đầu ra của lớp $l$; $a^{[0]} = x$, $a^{[L]} = \hat{y}$ | $a^{[l]} = g(z^{[l]})$ |
| **Activation function** (hàm kích hoạt) | Hàm phi tuyến $g$ áp dụng lên từng phần tử | ReLU, sigmoid, tanh, softmax |
| **Forward propagation** (lan truyền tiến) | Tính lần lượt từ đầu vào đến dự đoán | $Z^{[l]} = W^{[l]}A^{[l-1]} + b^{[l]}$ |
| **Backward propagation** (lan truyền ngược) | Tính gradient từ lớp cuối về lớp đầu | Tạo $dW^{[l]}$, $db^{[l]}$ |
| **Cache** (bộ nhớ đệm) | Giá trị lưu ở lượt tiến để dùng ở lượt ngược | $A^{[l-1]}$, $W^{[l]}$, $b^{[l]}$, $Z^{[l]}$ |
| **Vectorization** (vector hóa) | Tính nhiều mẫu cùng lúc bằng phép toán ma trận để tăng tốc | $X$ hình $(n_x, m)$ |
| **Broadcasting** (tự mở rộng kích thước) | NumPy tự lặp mảng nhỏ cho khớp mảng lớn | $b^{[l]}$ cộng vào cả $m$ cột |
| **Loss function** (hàm mất mát) | Đo độ sai giữa dự đoán và nhãn thật | Cross-entropy, MSE |
| **Gradient descent** (hạ gradient) | Cập nhật tham số ngược hướng gradient | $W := W - \alpha \, dW$ |
| **Parameters** (tham số) | Giá trị mô hình tự học khi huấn luyện | $W$, $b$ |
| **Hyperparameters** (siêu tham số) | Giá trị người dùng đặt trước, chi phối cách học $W$, $b$ | $\alpha$, số lớp, số nơ-ron |
| **Learning rate** $\alpha$ (tốc độ học) | Độ lớn mỗi bước cập nhật | Thử $0.01$ rồi điều chỉnh |
| **Iteration**, **epoch** (vòng lặp, lượt duyệt) | Một lần cập nhật tham số; một lượt đi hết tập huấn luyện | Với batch gradient descent, hai khái niệm trùng nhau |
| **Overfitting** (quá khớp) | Khớp tốt tập huấn luyện nhưng kém trên dữ liệu mới | Mạng quá phức tạp so với dữ liệu |
| **Vanishing gradient** (gradient tiêu biến) | Gradient nhỏ dần khi truyền ngược qua nhiều lớp | Dễ gặp với sigmoid, tanh |
| **Grid search**, **random search**, **Bayesian optimization** | Các cách tìm siêu tham số: theo lưới, ngẫu nhiên, hoặc dựa trên kết quả đã thử | So sánh trên tập validation |

### Công thức cần thuộc

Lan truyền tiến, với $A^{[0]} = X$:

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \qquad A^{[l]} = g^{[l]}(Z^{[l]})$$

Lan truyền ngược, với $\circ$ là nhân từng phần tử:

$$dZ^{[l]} = dA^{[l]} \circ g^{[l]\prime}(Z^{[l]}), \qquad dW^{[l]} = \frac{1}{m}\, dZ^{[l]} A^{[l-1]T}$$

$$db^{[l]} = \frac{1}{m} \sum_{i=1}^{m} dZ^{[l](i)}, \qquad dA^{[l-1]} = W^{[l]T} dZ^{[l]}$$

Trong đó $dA$ và $dZ$ là đạo hàm của mất mát từng mẫu. Hệ số $\frac{1}{m}$ chỉ xuất hiện khi tính $dW$ và $db$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với cross-entropy và đầu ra sigmoid, giá trị khởi đầu đúng là $da^{[L]} = -\frac{y}{a} + \frac{1-y}{1-a}$. Công thức $\frac{y}{a} - \frac{1-y}{1-a}$ bị ngược dấu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mạng nông không phải là "không thể" học hàm phức tạp. Mạng một lớp ẩn đủ rộng xấp xỉ được mọi hàm liên tục trên miền bị chặn. Vấn đề là với một số hàm, số nơ-ron cần thiết có thể tăng theo cấp số nhân.

## 6. Ví dụ minh họa

### Giải mẫu câu 4: đếm tham số

Mạng có $n^{[0]} = 4$, $n^{[1]} = 5$, $n^{[2]} = 3$, $n^{[3]} = 1$. Mỗi lớp có $n^{[l]} \times n^{[l-1]}$ trọng số và $n^{[l]}$ hệ số bù.

1. Lớp 1: $5 \times 4 + 5 = 25$.
2. Lớp 2: $3 \times 5 + 3 = 18$.
3. Lớp 3: $1 \times 3 + 1 = 4$.
4. Tổng (tính tay): $25 + 18 + 4 = 47$.

Phương án 38 là số trọng số khi bỏ quên bias. Phương án 44 và 56 không khớp với phép đếm theo từng lớp.

### Giải mẫu câu 5: lan truyền tiến qua hai lớp

1. Lớp 1: $z^{[1]}$ có phần tử đầu $1 \cdot 1 + (-1) \cdot 2 + 0 = -1$, phần tử sau $0 \cdot 1 + 1 \cdot 2 - 1 = 1$.
2. Áp dụng ReLU: $a^{[1]} = (0, 1)$.
3. Lớp 2: $z^{[2]} = 2 \cdot 0 + 3 \cdot 1 - 3 = 0$.
4. Sigmoid: $\hat{y} = \sigma(0) = 0.5$.

Ra $0$ là dừng ở $z^{[2]}$, quên áp dụng sigmoid. Ra khoảng $0.95$ là quên cộng $b^{[2]}$, tức tính $\sigma(3)$. Nếu quên ReLU ở lớp 1 thì $z^{[2]} = 2 \cdot (-1) + 3 \cdot 1 - 3 = -2$, và $\sigma(-2)$ chỉ khoảng $0.12$ thay vì $0.5$.

### Giải mẫu câu 7: gradient khởi đầu

Mất mát của một mẫu là $\mathcal{L} = -\left[y \log a + (1-y)\log(1-a)\right]$. Lấy đạo hàm theo $a$:

$$\frac{\partial \mathcal{L}}{\partial a} = -\frac{y}{a} + \frac{1-y}{1-a}$$

Thử với $y = 1$, $a = 0.8$ (tính tay): $da = -1.25$. Dấu âm nghĩa là tăng $a$ sẽ giảm mất mát, đúng với trực giác. Nhân tiếp với đạo hàm sigmoid $a(1-a) = 0.16$ được $dz = -0.2$, bằng đúng $a - y$.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Số lớp và số lớp ẩn | Mạng có 5 lớp ẩn là mạng 6 lớp |
| $z^{[l]}$ và $a^{[l]}$ | $z$ là trước hàm kích hoạt, $a$ là sau |
| Nhân ma trận và nhân từng phần tử | $WA$ dùng `@` hoặc `np.dot`; $dA \circ g'(Z)$ dùng `*` |
| Vector hóa theo mẫu và theo lớp | Bỏ được vòng lặp qua mẫu; vòng lặp qua lớp vẫn cần |
| Kích thước $b^{[l]}$ | Luôn là $(n^{[l]}, 1)$, không phụ thuộc $m$ |
| $db$ một mẫu và nhiều mẫu | Một mẫu: $db = dz$; nhiều mẫu: lấy trung bình theo cột |
| Tham số và siêu tham số | $W$, $b$ được học; $\alpha$, số lớp do bạn chọn |
| Mạng sâu hơn và mạng tốt hơn | Thêm lớp không bảo đảm kết quả tốt hơn |

Đoạn mã sau cho thấy vòng lặp qua lớp và cách dùng `assert` để bắt lỗi kích thước sớm.

```python
import numpy as np

rng = np.random.default_rng(1)
dims = [4, 5, 3, 1]
m = 6
A = rng.standard_normal((dims[0], m))
L = len(dims) - 1

for l in range(1, L + 1):
    W = rng.standard_normal((dims[l], dims[l - 1])) * 0.01
    b = np.zeros((dims[l], 1))
    Z = W @ A + b
    assert Z.shape == (dims[l], m)
    if l < L:
        A = np.maximum(0, Z)
    else:
        A = 1 / (1 + np.exp(-Z))

print(A.shape)
```

> [!TIP] Mẹo gỡ lỗi
> Trước khi viết mã, ghi kích thước của mọi ma trận ra giấy. $dW^{[l]}$ phải cùng hình với $W^{[l]}$, $db^{[l]}$ cùng hình với $b^{[l]}$, còn $dZ^{[l]}$ và $dA^{[l]}$ cùng hình với $Z^{[l]}$.

## 8. Câu hỏi ôn tập

### Câu 1

Một mạng nơ-ron có lớp đầu vào, 4 lớp ẩn và 1 lớp đầu ra. Theo quy ước thông dụng, giá trị $L$ là bao nhiêu?

A. 4, vì chỉ các lớp ẩn mới được tính là lớp  
B. 5, gồm các lớp ẩn và lớp đầu ra  
C. 6, gồm cả lớp đầu vào và lớp đầu ra  
D. 3, vì chỉ tính các lớp nằm giữa hai lớp ẩn ngoài cùng  

**Đáp án:** B. **Giải thích:** Số lớp gồm 4 lớp ẩn và 1 lớp đầu ra. Lớp đầu vào được đánh số 0 và không tính, nên C sai. A bỏ sót lớp đầu ra. D không theo quy ước nào.

### Câu 2

Đúng hay sai: Có một ranh giới cố định, được mọi người thống nhất, quy định chính xác từ bao nhiêu lớp ẩn thì một mạng là mạng sâu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** "Nông" và "sâu" là khái niệm tương đối. Người ta thường gọi mạng từ 2 lớp ẩn trở lên là sâu, nhưng đó chỉ là thói quen.

### Câu 3

Mạng có $n^{[0]} = 6$, $n^{[1]} = 4$, $n^{[2]} = 3$, $n^{[3]} = 1$ và được huấn luyện vector hóa trên $m = 200$ mẫu. Kích thước của $W^{[2]}$ và $Z^{[2]}$ lần lượt là gì?

A. $(4, 3)$ và $(3, 200)$  
B. $(3, 4)$ và $(200, 3)$  
C. $(3, 4)$ và $(3, 200)$  
D. $(3, 200)$ và $(3, 4)$  

**Đáp án:** C. **Giải thích:** $W^{[2]}$ có hình $(n^{[2]}, n^{[1]}) = (3, 4)$ và $Z^{[2]}$ có hình $(n^{[2]}, m) = (3, 200)$. A đảo chiều $W$. B đảo chiều $Z$. D đổi chỗ hai kết quả.

### Câu 4

Mạng có $n^{[0]} = 4$, $n^{[1]} = 5$, $n^{[2]} = 3$, $n^{[3]} = 1$. Tổng số tham số gồm cả trọng số và hệ số bù là bao nhiêu?

A. 38  
B. 44  
C. 56  
D. 47  

**Đáp án:** D. **Giải thích:** Ba lớp có lần lượt 25, 18 và 4 tham số, tổng là 47. Con số 38 bỏ quên 9 hệ số bù. 44 và 56 là kết quả đếm sai.

### Câu 5

Cho $x = (1, 2)^T$. Lớp 1 dùng ReLU với $W^{[1]}$ có hàng đầu $(1, -1)$, hàng hai $(0, 1)$, và $b^{[1]} = (0, -1)^T$. Lớp 2 dùng sigmoid với $W^{[2]} = (2, 3)$ và $b^{[2]} = -3$. Dự đoán $\hat{y}$ bằng bao nhiêu?

A. $0.5$  
B. $0$  
C. Khoảng $0.95$  
D. Khoảng $0.27$  

**Đáp án:** A. **Giải thích:** $z^{[1]} = (-1, 1)^T$, qua ReLU được $a^{[1]} = (0, 1)^T$. Sau đó $z^{[2]} = 0$ nên $\hat{y} = \sigma(0) = 0.5$. B là $z^{[2]}$ chưa qua sigmoid. C là $\sigma(3)$, do quên cộng $b^{[2]}$. D không phải kết quả của phép tính này.

### Câu 6

Để tính $dW^{[l]}$, $db^{[l]}$ và $dA^{[l-1]}$, những giá trị nào từ lượt tiến được dùng, trực tiếp hoặc để tính $dZ^{[l]}$? (chọn nhiều)

A. $A^{[l-1]}$, đầu vào của lớp $l$  
B. $Z^{[l]}$, để tính đạo hàm của hàm kích hoạt  
C. $A^{[l+1]}$, đầu ra của lớp đứng sau lớp $l$  
D. $W^{[l]}$, để truyền gradient về lớp trước  

**Đáp án:** A, B, D. **Giải thích:** $A^{[l-1]}$ dùng cho $dW^{[l]}$, $Z^{[l]}$ dùng cho $g'$, còn $W^{[l]}$ dùng cho $dA^{[l-1]}$. $A^{[l+1]}$ không có trong các công thức của lớp $l$; ảnh hưởng của các lớp sau đã nằm trong $dA^{[l]}$.

### Câu 7

Mạng phân loại nhị phân có đầu ra sigmoid $a$ và dùng mất mát cross-entropy. Đạo hàm của mất mát theo $a$, dùng để khởi động lan truyền ngược, là biểu thức nào?

A. $\frac{y}{a} - \frac{1-y}{1-a}$  
B. $-\frac{y}{a} + \frac{1-y}{1-a}$  
C. $-\frac{a}{y} + \frac{1-a}{1-y}$  
D. $-y \log a - (1-y) \log(1-a)$  

**Đáp án:** B. **Giải thích:** Đạo hàm của $-y \log a$ là $-\frac{y}{a}$, của $-(1-y)\log(1-a)$ là $\frac{1-y}{1-a}$. A ngược dấu. C đảo vai trò của $a$ và $y$. D là hàm mất mát, chưa lấy đạo hàm.

### Câu 8

Đúng hay sai: Khi đã vector hóa trên $m$ mẫu, ta cũng bỏ được vòng lặp for đi qua lần lượt các lớp của một mạng truyền thẳng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vector hóa gộp các mẫu vào cột của ma trận. Các lớp vẫn phải tính tuần tự vì lớp $l$ cần $A^{[l-1]}$, nên vòng lặp qua lớp là cần thiết.

### Câu 9

Giả sử bạn huấn luyện một mạng với $\alpha = 0.1$ và thấy hàm chi phí dao động mạnh rồi tăng dần qua các vòng lặp. Bước nên thử đầu tiên là gì?

A. Tăng $\alpha$ lên để thuật toán vượt qua đoạn dao động nhanh hơn  
B. Tăng số vòng lặp và giữ nguyên $\alpha$ cho đến khi chi phí tự ổn định  
C. Giảm $\alpha$, ví dụ xuống $0.01$, rồi theo dõi lại đường chi phí  
D. Thêm vài lớp ẩn để mạng đủ sức hấp thụ dao động của chi phí  

**Đáp án:** C. **Giải thích:** Chi phí tăng và dao động là dấu hiệu điển hình của bước cập nhật quá lớn. A làm bước lớn hơn. B tiếp tục chạy với nguyên nhân chưa được sửa. D không tác động đến độ lớn bước cập nhật.

### Câu 10

Những mục nào sau đây là siêu tham số? (chọn nhiều)

A. Tốc độ học $\alpha$  
B. Ma trận trọng số $W^{[2]}$ sau khi huấn luyện  
C. Số lớp ẩn của mạng  
D. Hàm kích hoạt của các lớp ẩn  

**Đáp án:** A, C, D. **Giải thích:** Tốc độ học, số lớp ẩn và hàm kích hoạt do người dùng chọn trước khi huấn luyện. $W^{[2]}$ là tham số vì mô hình học ra nó.

### Câu 11

Giả sử một nhóm kỹ sư tăng mạng từ 3 lên 10 lớp ẩn. Lỗi huấn luyện giảm rất thấp nhưng lỗi trên tập validation lại tăng rõ rệt. Nhận định nào hợp lý nhất?

A. Mạng đang quá khớp, nên thử giảm độ phức tạp  
B. Mạng chưa đủ phức tạp, nên tiếp tục thêm lớp ẩn và nơ-ron  
C. Tập validation không cần thiết, chỉ nên chọn theo lỗi huấn luyện  
D. Lan truyền tiến bị sai kích thước, nên lỗi huấn luyện mới giảm thấp  

**Đáp án:** A. **Giải thích:** Lỗi huấn luyện thấp đi cùng lỗi validation cao là dấu hiệu quá khớp. B làm tình trạng dễ nặng hơn. C mất công cụ phát hiện quá khớp. D không giải thích được khoảng cách giữa hai lỗi.

### Câu 12

Lý do nào mô tả đúng nhất lợi thế của mạng sâu so với mạng chỉ có một lớp ẩn?

A. Mạng sâu luôn cho độ chính xác cao hơn, bất kể lượng dữ liệu huấn luyện  
B. Mạng sâu không cần chọn siêu tham số vì tự quyết định cấu trúc của mình  
C. Mạng một lớp ẩn không thể biểu diễn bất kỳ quan hệ phi tuyến nào giữa các đặc trưng  
D. Một số hàm cần ít nơ-ron hơn nhiều khi được tính qua nhiều lớp  

**Đáp án:** D. **Giải thích:** Ví dụ điển hình là XOR của nhiều bit: mạng sâu ghép các phép XOR theo dạng cây, còn mạng một lớp ẩn có thể cần số nơ-ron tăng theo cấp số nhân. A quá tuyệt đối. B sai vì mạng không tự chọn siêu tham số. C sai vì một lớp ẩn có kích hoạt phi tuyến vẫn biểu diễn được quan hệ phi tuyến.

### Câu 13

`dZ` có hình `(n_l, m)`. Dòng NumPy nào tính đúng gradient của hệ số bù, có hình `(n_l, 1)`?

A. `db = np.sum(dZ) / m`  
B. `db = np.sum(dZ, axis=1, keepdims=True) / m`  
C. `db = np.sum(dZ, axis=0, keepdims=True) / m`  
D. `db = dZ / m`  

**Đáp án:** B. **Giải thích:** Cần cộng theo các cột mẫu, tức `axis=1`, và giữ hai chiều. A gộp mọi phần tử thành một số. C cộng theo nơ-ron và cho hình `(1, m)`. D vẫn giữ hình `(n_l, m)`.

### Câu 14

Câu tự luận: Trong hệ thống nhận diện khuôn mặt, các lớp của mạng sâu có thể được hình dung đang học gì, từ lớp đầu đến lớp sau?

**Đáp án:** Lớp đầu phát hiện đặc trưng đơn giản như cạnh và đường viền. Lớp giữa ghép chúng thành bộ phận như mắt, mũi, miệng. Lớp sau kết hợp các bộ phận để nhận ra khuôn mặt; đây là cách hình dung trực giác, không phải vai trò cố định của từng lớp.

### Câu 15

Câu tự luận: Vì sao không nên coi một mạng nơ-ron nhân tạo là hoạt động giống não người?

**Đáp án:** Nơ-ron nhân tạo chỉ mô phỏng rất thô nơ-ron sinh học, vốn phức tạp hơn nhiều và chưa được hiểu rõ. Cũng chưa chắc não học bằng lan truyền ngược hay gradient descent. Nên xem mạng nơ-ron là công cụ học ánh xạ từ $X$ sang $Y$.

### Câu 16

Đúng hay sai: Ma trận gradient $dW^{[l]}$ có cùng kích thước với ma trận trọng số $W^{[l]}$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi trọng số cần đúng một đạo hàm riêng để thực hiện cập nhật $W^{[l]} - \alpha \, dW^{[l]}$, nên hai ma trận cùng hình.

## 9. Tóm tắt kiến thức

- $L$ đếm các lớp ẩn và lớp đầu ra; $a^{[0]} = x$ và $a^{[L]} = \hat{y}$.
- $W^{[l]}$ có hình $(n^{[l]}, n^{[l-1]})$, $b^{[l]}$ có hình $(n^{[l]}, 1)$, $Z^{[l]}$ và $A^{[l]}$ có hình $(n^{[l]}, m)$.
- Mỗi vòng huấn luyện gồm lan truyền tiến, tính chi phí, lan truyền ngược và cập nhật tham số.
- Cache nối lượt tiến với lượt ngược.
- Mạng sâu học đặc trưng từ đơn giản đến phức tạp và có thể tiết kiệm nơ-ron, nhưng không phải càng sâu càng tốt.
- Siêu tham số được chọn bằng thử nghiệm và so sánh trên tập validation. Nên bắt đầu từ mô hình đơn giản rồi tăng dần.
- Liên hệ giữa học sâu và não bộ chỉ là phép so sánh lỏng lẻo.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa Deep Learning 1. Bước tiếp theo được gợi ý là khóa Deep Learning 2: cải thiện mạng nơ-ron sâu. Trước khi chuyển sang, hãy thử tự viết lại một mạng $L$ lớp bằng NumPy mà không nhìn mã cũ.
