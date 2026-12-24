---
id: "dl2--02"
title: "Chính quy hóa: L2, dropout và cách khác"
description: "Sau bài này bạn giải thích và vận dụng được L2, L1, inverted dropout, tăng cường dữ liệu và dừng sớm để giảm overfitting."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "regularization", "l2", "dropout", "overfitting"]
objectives:
  - "Tính được thành phần phạt L2 bằng chuẩn Frobenius và bước cập nhật weight decay"
  - "Giải thích được vì sao L2 và dropout làm giảm overfitting"
  - "Vận dụng được inverted dropout khi huấn luyện và tắt đúng cách khi dự đoán"
  - "So sánh được L2, L1, dropout, tăng cường dữ liệu và dừng sớm để chọn cách phù hợp"
prerequisites:
  - "Bài trước: Tập train, dev, test và bias, variance"
assessment: true
---

# Chính quy hóa: L2, dropout và cách khác

> [!SUMMARY] Tóm tắt nhanh
> Mạng có quá nhiều tham số dễ học thuộc tập huấn luyện rồi làm kém trên dữ liệu mới. Chính quy hóa hạn chế điều đó mà không bắt buộc phải thu thập thêm dữ liệu.

## 1. Tổng quan

Một mạng nơ-ron đủ lớn có thể ghi nhớ cả nhiễu trong tập huấn luyện thay vì học quy luật chung. Đó là **overfitting** (quá khớp), tức mô hình có **variance** (phương sai) cao: tốt trên tập train nhưng kém hẳn trên tập dev. Thu thập thêm dữ liệu giúp được, nhưng thường tốn kém hoặc không khả thi. Cách còn lại là **regularization** (chính quy hóa): mọi kỹ thuật làm mô hình tổng quát hóa tốt hơn bằng cách kìm bớt độ phức tạp của nó. Bài này là bước tiếp theo sau khi bạn đã biết chẩn đoán bias và variance.

## 2. Mục tiêu học tập

- [ ] Tính được thành phần phạt L2 bằng chuẩn Frobenius và bước cập nhật weight decay.
- [ ] Giải thích được vì sao L2 và dropout làm giảm overfitting.
- [ ] Vận dụng được inverted dropout khi huấn luyện và tắt đúng cách khi dự đoán.
- [ ] So sánh được L2, L1, dropout, tăng cường dữ liệu và dừng sớm để chọn cách phù hợp.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Tập train, dev, test và bias, variance](./01-tap-train-dev-test-va-bias-variance.md) nếu bạn chưa quen với cách chẩn đoán mô hình.

Hai điều cần nhớ:

- Lỗi train thấp nhưng lỗi dev cao hơn nhiều là dấu hiệu variance cao. Lỗi train đã cao là dấu hiệu bias cao.
- Gradient descent cập nhật trọng số theo hướng ngược với đạo hàm của hàm chi phí $J$, với bước đi do **learning rate** (tốc độ học) $\alpha$ quyết định.

## 4. Thử đoán trước

1. Nếu ép mọi trọng số của mạng phải nhỏ, mô hình sẽ linh hoạt hơn hay đơn giản hơn?
2. Nếu mỗi lần huấn luyện bạn tắt ngẫu nhiên 20% nơ-ron, lúc dự đoán có nên tắt tiếp không?
3. Lỗi trên tập dev giảm rồi bắt đầu tăng. Bạn nên làm gì?

## 5. Kiến thức cốt lõi

### 5.1. L2 cho hồi quy logistic

Hàm chi phí thông thường là trung bình lỗi trên $m$ mẫu huấn luyện:

$$J(w,b) = \frac{1}{m}\sum_{i=1}^{m} L(\hat{y}^{(i)}, y^{(i)})$$

**L2 regularization** cộng thêm một khoản phạt cho trọng số lớn:

$$J_{reg}(w,b) = J(w,b) + \frac{\lambda}{2m}\sum_{j} w_j^2$$

Trong đó $\lambda$ (lambda) là **tham số chính quy hóa**, quyết định phạt mạnh hay nhẹ. $w_j$ là từng trọng số. Muốn $J_{reg}$ nhỏ, mô hình phải vừa dự đoán đúng, vừa giữ trọng số nhỏ.

Thường ta không phạt $b$. Nó chỉ là một số trong rất nhiều tham số, nên phạt hay không gần như không ảnh hưởng đến overfitting. Khi L2 dùng cho hồi quy tuyến tính, nó có tên là **Ridge regression**.

### 5.2. L2 cho mạng nơ-ron và chuẩn Frobenius

Mạng $L$ lớp có các tham số $W^{[1]}, b^{[1]}, \dots, W^{[L]}, b^{[L]}$. Ta phạt mọi ma trận trọng số:

$$J_{reg} = J + \frac{\lambda}{2m}\sum_{l=1}^{L} \lVert W^{[l]} \rVert_F^2$$

$$\lVert W^{[l]} \rVert_F^2 = \sum_{i=1}^{n^{[l]}} \sum_{j=1}^{n^{[l-1]}} \left(w_{ij}^{[l]}\right)^2$$

Chỉ số $i$ chạy qua $n^{[l]}$ nơ-ron của lớp hiện tại, $j$ chạy qua $n^{[l-1]}$ nơ-ron của lớp trước. Nói gọn: bình phương mọi phần tử của $W^{[l]}$ rồi cộng lại. Đại lượng này gọi là **chuẩn Frobenius** (bình phương).

Ví dụ minh họa (tính tay): $W$ có hai hàng $(3, -4)$ và $(1, 2)$ thì $\lVert W \rVert_F^2 = 9 + 16 + 1 + 4 = 30$. Với $\lambda = 2$, $m = 10$, khoản phạt của lớp này là $\frac{2}{20} \times 30 = 3$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Có chỗ viết khoản phạt là λ nhân tổng bình phương trọng số, và J là tổng lỗi của các mẫu. Dạng chuẩn dùng trong khóa là lỗi trung bình trên m mẫu, cộng khoản phạt có hệ số λ/(2m).

### 5.3. Weight decay

Đạo hàm của khoản phạt theo $W^{[l]}$ là $\frac{\lambda}{m}W^{[l]}$. Gọi $dW^{[l]}$ là gradient do backpropagation tính từ phần lỗi dự đoán. Trước khi chính quy hóa:

$$W^{[l]} := W^{[l]} - \alpha\, dW^{[l]}$$

Sau khi thêm L2:

$$W^{[l]} := W^{[l]} - \alpha\left(dW^{[l]} + \frac{\lambda}{m}W^{[l]}\right) = \left(1 - \frac{\alpha\lambda}{m}\right)W^{[l]} - \alpha\, dW^{[l]}$$

Mỗi lần cập nhật, trọng số bị nhân với một số nhỏ hơn 1 (khi $\alpha\lambda < m$) trước khi trừ gradient. Vì vậy L2 còn gọi là **weight decay** (suy giảm trọng số).

### 5.4. L1 và Elastic Net

**L1 regularization** phạt tổng trị tuyệt đối:

$$J_{reg} = J + \frac{\lambda}{m}\sum_j \lvert w_j \rvert$$

L1 đẩy nhiều trọng số về đúng 0, tạo ra mô hình **thưa** (sparse). Đôi khi người ta dùng nó để giảm kích thước mô hình, nhưng L1 ít phổ biến hơn L2.

| Loại | Thành phần phạt | Đặc điểm |
|---|---|---|
| L2 (Ridge) | $\frac{\lambda}{2m}\sum w^2$ | Thu nhỏ trọng số nhưng thường không đưa về đúng 0; dùng nhiều nhất |
| L1 (Lasso) | $\frac{\lambda}{m}\sum \vert w \vert$ | Đưa một phần trọng số về 0, mô hình thưa |
| Elastic Net | Kết hợp L1 và L2 | Cân bằng giữa hai tính chất trên |

### 5.5. Dropout

**Dropout** tạm thời bỏ qua ngẫu nhiên một số nơ-ron trong lúc huấn luyện:

1. Chọn **keep_prob**, xác suất giữ lại một nơ-ron. Ví dụ keep_prob = 0.8 là giữ 80%, bỏ 20%.
2. Với mỗi nơ-ron trong lớp, "tung đồng xu" theo xác suất đó để quyết định giữ hay bỏ.
3. Nơ-ron bị bỏ thì mọi kết nối đi ra từ nó cũng mất tác dụng trong lần đó.
4. Kết quả là mỗi lần lặp, bạn huấn luyện một mạng nhỏ hơn và hơi khác.

Với lớp 50 nơ-ron và keep_prob = 0.8, trung bình có 10 nơ-ron bị tắt mỗi lần.

### 5.6. Inverted dropout

Tắt bớt nơ-ron làm tổng tín hiệu đi sang lớp sau nhỏ đi. **Inverted dropout** bù lại ngay khi huấn luyện bằng cách chia các kích hoạt còn lại cho keep_prob:

$$A^{[3]} := \frac{A^{[3]} * D^{[3]}}{\text{keep\_prob}}$$

Ở đây $D^{[3]}$ là **mặt nạ dropout** gồm các giá trị 0 hoặc 1, cùng hình với $A^{[3]}$, còn $*$ là nhân từng phần tử. Một kích hoạt $a$ được giữ với xác suất keep_prob và khi đó thành $a$ / keep_prob, nên giá trị kỳ vọng vẫn bằng $a$.

```python
import numpy as np

rng = np.random.default_rng(0)
A3 = rng.random((50, 4))   # 50 nơ-ron, 4 mẫu
dA3 = rng.random((50, 4))  # gradient giả lập từ lớp sau
keep_prob = 0.8

D3 = rng.random(A3.shape) < keep_prob  # mặt nạ cho lan truyền tiến
A3 = A3 * D3 / keep_prob                # tắt nơ-ron và bù tỷ lệ

dA3 = dA3 * D3 / keep_prob              # lan truyền ngược dùng lại đúng mặt nạ
```

Khi dự đoán, **không dùng dropout**. Ta chạy toàn bộ mạng và không cần chỉnh thêm gì, vì việc bù tỷ lệ đã làm xong lúc huấn luyện.

### 5.7. Tăng cường dữ liệu

**Data augmentation** (tăng cường dữ liệu) tạo thêm mẫu huấn luyện bằng cách biến đổi dữ liệu gốc mà không đổi nhãn:

- **Lật ngang ảnh:** ảnh mèo lật trái sang phải vẫn là mèo. Không nên lật dọc trong bài này, vì mèo lộn ngược không giống ảnh mà mô hình sẽ gặp.
- **Cắt ngẫu nhiên và phóng to:** mô hình thấy nhiều khung hình khác nhau của cùng nội dung.
- **Xoay nhẹ và làm méo:** khi nhận dạng chữ số, số 4 bị méo vừa phải vẫn nhận ra là số 4.

Các bản biến đổi không mang nhiều thông tin mới bằng ảnh thật độc lập, nhưng gần như miễn phí.

### 5.8. Dừng sớm

Trong lúc huấn luyện, lỗi train thường giảm dần. Lỗi dev lúc đầu cũng giảm, rồi có thể tăng trở lại nếu huấn luyện quá lâu. **Early stopping** (dừng sớm) giữ lại mô hình tại điểm lỗi dev thấp nhất.

Nó có hiệu quả vì trọng số được khởi tạo nhỏ và thường lớn dần khi huấn luyện. Dừng sớm thì trọng số còn tương đối nhỏ, cho tác dụng gần giống L2.

```mermaid
flowchart TD
    A["Lỗi train thấp nhưng lỗi dev cao"] --> B["Lấy thêm dữ liệu thật nếu được"]
    A --> C["Chính quy hóa"]
    C --> D["L2 hoặc L1"]
    C --> E["Dropout"]
    C --> F["Tăng cường dữ liệu"]
    C --> G["Dừng sớm"]
```

## 6. Giải thích chi tiết

### Vì sao trọng số nhỏ giúp giảm overfitting

Có hai cách nhìn bổ sung cho nhau.

**Mạng đơn giản đi.** Khi $\lambda$ lớn, $W$ bị kéo về gần 0 và nhiều nơ-ron ẩn chỉ còn ảnh hưởng rất nhỏ. Mạng cư xử như một mạng bé hơn nhiều, theo trực giác là tiến gần tới hồi quy logistic. Mô hình chuyển từ trạng thái quá khớp về phía "vừa đẹp". Đầu ra cũng bớt nhạy với những dao động nhỏ trong dữ liệu train, nghĩa là variance giảm.

**Hàm kích hoạt gần tuyến tính.** Giả sử dùng $g(z) = \tanh(z)$. Trọng số nhỏ làm $z = Wx + b$ nhỏ (khi $b$ cũng nhỏ). Quanh 0, $\tanh(z) \approx z$. Nhiều lớp tuyến tính ghép lại vẫn chỉ là một phép biến đổi tuyến tính, không vẽ được đường biên quyết định ngoằn ngoèo. Do đó mạng khó khớp theo nhiễu hơn.

> [!NOTE] Phạm vi của trực giác
> Nơ-ron không thật sự biến mất và mạng không thật sự thành tuyến tính. Đây là xu hướng khi trọng số nhỏ. Nếu λ cực lớn, mô hình gần như bỏ qua đầu vào và rơi vào bias cao.

### Chọn λ và theo dõi J

$\lambda$ quá nhỏ thì gần như không có tác dụng, mô hình vẫn overfit. $\lambda$ quá lớn thì mô hình quá đơn giản, dẫn đến **high bias** (bias cao). Hãy thử nhiều giá trị và chọn theo kết quả trên tập dev.

> [!TIP] Vẽ đúng J
> Khi dùng L2, hãy vẽ đồ thị của J đã gồm khoản phạt. Đó mới là hàm mà gradient descent đang tối thiểu hóa. Nếu chỉ vẽ phần lỗi dự đoán, bạn có thể không thấy đường cong giảm đều và tưởng nhầm là có lỗi.

### Vì sao dropout hoạt động

- **Nhiều mạng con ngẫu nhiên.** Mỗi lần lặp huấn luyện một mạng nhỏ hơn, mà mạng nhỏ hơn ít có xu hướng overfit.
- **Không dựa dẫm vào một đầu vào.** Giả sử một nơ-ron có 4 đầu vào, mỗi đầu vào có thể bị tắt bất cứ lúc nào. Nó không thể đặt cược hết vào một đầu vào, nên trọng số được chia đều hơn. Chia đều làm chuẩn L2 của trọng số giảm, cho tác dụng tương tự L2 regularization.

Ghi nhớ: dropout buộc mô hình học những đặc trưng bền vững, không phụ thuộc vào vài nơ-ron cụ thể.

### Chọn keep_prob theo lớp

| Lớp | keep_prob gợi ý | Lý do |
|---|---|---|
| Nhiều tham số, dễ overfit | Khoảng 0.5 | Cần chính quy hóa mạnh |
| Ít tham số | 0.7 đến 1.0 | Giữ lại nhiều thông tin |
| Lớp đầu vào | 1.0 | Tránh mất thông tin gốc |

Đổi lại, bạn có thêm nhiều siêu tham số phải tinh chỉnh bằng cách đánh giá trên tập dev hoặc cross-validation.

> [!WARNING] J bị nhiễu
> Dropout đổi mạng ở mỗi lần lặp nên J không còn là một hàm cố định, khó theo dõi hội tụ. Hãy đặt keep_prob = 1.0, chạy thử và kiểm tra J giảm đều, rồi mới bật dropout lại.

### Khi nào dùng dropout

Trong **computer vision** (thị giác máy tính), đầu vào rất lớn, có thể tới hàng triệu pixel, và dữ liệu thường không đủ. Vì vậy overfitting hay xảy ra và nhiều người làm thị giác máy tính coi dropout là kỹ thuật mặc định. Ở lĩnh vực khác, nếu không thấy dấu hiệu overfitting thì không cần dùng.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học cho rằng dropout ít phổ biến trong xử lý ngôn ngữ tự nhiên (NLP) và hệ thống khuyến nghị. Thực tế dropout cũng được dùng rộng rãi ở đó, ví dụ trong kiến trúc Transformer. Nên quyết định theo dấu hiệu overfitting, không theo tên lĩnh vực.

Có một cách khác lúc dự đoán: vẫn bật dropout, chạy nhiều lần rồi lấy trung bình. Cách này tốn tính toán và thường không dùng cho dự đoán thông thường. Chỉ chạy một lần với dropout bật thì đầu ra bị nhiễu, mỗi lần một khác.

### Cái giá của dừng sớm

Dừng sớm trộn hai việc vào một núm vặn: tối ưu cho $J$ nhỏ và chống overfitting. Bạn dừng để giảm variance thì $J$ cũng chưa được tối ưu đến nơi, nên khó điều chỉnh riêng từng việc. Phương án thay thế là huấn luyện đến nơi và dùng L2. Khi đó hai việc tách bạch hơn, nhưng phải thử nhiều giá trị $\lambda$, tốn tính toán.

## 7. Ví dụ minh họa

Giả sử bạn huấn luyện mạng phân loại ảnh mèo, lỗi train 1% còn lỗi dev 11%, và chưa thể chụp thêm ảnh.

**Bước 1: Chẩn đoán.** Lỗi train thấp, khoảng cách tới lỗi dev lớn. Đây là variance cao, nên chính quy hóa là hướng hợp lý.

**Bước 2: Thử L2.** Lấy $\alpha = 0.1$, $\lambda = 2$, $m = 10$ (số nhỏ để tính tay). Hệ số suy giảm là $1 - \frac{0.1 \times 2}{10} = 0.98$. Với một trọng số $w = 3$ có gradient từ backpropagation là $0.5$:

$$w_{mới} = 0.98 \times 3 - 0.1 \times 0.5 = 2.89$$

Không có L2, kết quả là $2.95$. Phần chênh $0.06$ chính là lực kéo trọng số về 0.

**Bước 3: Thử dropout.** Một lớp cho kích hoạt $(2, 4, 6, 8, 10)$, keep_prob = 0.8, mặt nạ lần này là $(1, 0, 1, 1, 1)$. Sau inverted dropout được $(2.5, 0, 7.5, 10, 12.5)$. Tổng là $32.5$ so với $30$ ban đầu. Một lần lấy mẫu có thể lệch, nhưng trung bình qua nhiều mặt nạ thì bằng giá trị gốc.

**Bước 4: Tăng cường dữ liệu.** Thêm ảnh lật ngang, cắt và xoay nhẹ. Chỉ biến đổi tập train, giữ nguyên tập dev để phép đo vẫn phản ánh ảnh thật.

**Bước 5: Đánh giá.** Sau mỗi thay đổi, đo lại cả lỗi train và lỗi dev. Nếu lỗi train tăng vọt mà lỗi dev không cải thiện, bạn đã chính quy hóa quá tay: giảm $\lambda$ hoặc tăng keep_prob.

## 8. Thực hành

**Đề bài.** Một lớp có $W$ gồm hai hàng $(2, -1, 0)$ và $(1, 3, -2)$. Cho $m = 50$, $\lambda = 5$, $\alpha = 0.2$.

- [ ] Tính chuẩn Frobenius bình phương và khoản phạt L2 của lớp.
- [ ] Tính giá trị mới của trọng số $w = 3$ biết gradient từ backpropagation là $1.0$.
- [ ] Áp dụng inverted dropout cho $a = (6, 3, 9, 12)$ với keep_prob = 0.75 và mặt nạ $(1, 1, 0, 1)$.
- [ ] Viết hàm NumPy tính khoản phạt L2 cho một danh sách ma trận trọng số.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Chuẩn Frobenius bình phương: $4 + 1 + 0 + 1 + 9 + 4 = 19$. Khoản phạt: $\frac{5}{100} \times 19 = 0.95$.

Hệ số suy giảm: $1 - \frac{0.2 \times 5}{50} = 0.98$. Trọng số mới: $0.98 \times 3 - 0.2 \times 1.0 = 2.74$.

Dropout: giữ $6, 3, 12$, tắt $9$, chia cho 0.75 được $(8, 4, 0, 16)$.

```python
import numpy as np

def l2_penalty(weights, lambd, m):
    total = sum(np.sum(np.square(W)) for W in weights)
    return lambd / (2 * m) * total

W = np.array([[2, -1, 0], [1, 3, -2]])
penalty = l2_penalty([W], lambd=5, m=50)
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm khoản phạt L2 với cập nhật L2** — trong $J$ hệ số là $\frac{\lambda}{2m}$ nhân tổng bình phương; trong gradient là $\frac{\lambda}{m}W$.
- **Nhầm keep_prob với tỷ lệ bỏ** — keep_prob = 0.8 nghĩa là giữ 80%. Một số thư viện lại nhận tham số là tỷ lệ bỏ, hãy đọc tài liệu trước khi điền.
- **Nhầm lúc huấn luyện với lúc dự đoán** — dropout chỉ bật khi huấn luyện. Đánh giá trên tập dev và test cũng phải tắt.
- **Nhầm chính quy hóa với thuốc chữa mọi lỗi** — nó nhắm vào variance cao. Nếu lỗi train đã cao, chính quy hóa thêm thường làm tệ hơn.

## 10. Giải thích bằng lời của bạn

- Vì sao phạt trọng số lớn lại làm mô hình đơn giản hơn?
- Cái tên weight decay đến từ phép biến đổi nào trong công thức cập nhật?
- Inverted dropout chia cho keep_prob để giữ nguyên điều gì?
- Khi nào bạn chọn dừng sớm, khi nào chọn L2?

## 11. Câu hỏi ôn tập

### Câu 1

Một lớp có ma trận trọng số gồm hai hàng (1, −2) và (3, 0). Với λ = 1 và m = 7, khoản phạt L2 dạng λ/(2m) nhân tổng bình phương bằng bao nhiêu?

A. 2  
B. 1  
C. 14  
D. 0,14  

**Đáp án:** B. **Giải thích:** Tổng bình phương là 1 + 4 + 9 + 0 = 14, nhân với 1/14 được 1. A dùng hệ số λ/m. C quên nhân hệ số. D cộng các trọng số mà không bình phương.

### Câu 2

Vì sao L2 regularization còn được gọi là weight decay?

A. Vì nó làm learning rate giảm dần theo số vòng lặp huấn luyện  
B. Vì nó xóa hẳn các nơ-ron có trọng số nhỏ ra khỏi mạng sau mỗi vòng  
C. Vì mỗi bước cập nhật nhân trọng số với một hệ số nhỏ hơn 1  
D. Vì nó làm gradient từ backpropagation nhỏ dần về đúng bằng 0  

**Đáp án:** C. **Giải thích:** Cập nhật có dạng (1 − αλ/m)W trừ đi α nhân gradient, nên trọng số bị co lại mỗi bước. A nói về giảm learning rate, là kỹ thuật khác. B nhầm với việc cắt tỉa mạng. D sai vì L2 không tác động làm gradient của phần lỗi bằng 0.

### Câu 3

Trong inverted dropout với keep_prob = 0,8, một kích hoạt có giá trị 4 được giữ lại. Giá trị của nó sau bước dropout khi huấn luyện là bao nhiêu?

A. 3,2  
B. 4  
C. 0,8  
D. 5  

**Đáp án:** D. **Giải thích:** Kích hoạt được giữ được chia cho keep_prob: 4 / 0,8 = 5. A là nhân thay vì chia. B bỏ qua bước bù tỷ lệ. C lấy nhầm keep_prob làm kết quả.

### Câu 4

Giả sử sau khi tăng mạnh λ, mô hình của bạn có lỗi train và lỗi dev đều cao và gần bằng nhau. Bước hợp lý nhất là gì?

A. Giảm λ để mô hình khớp dữ liệu tốt hơn  
B. Tăng tiếp λ để thu hẹp khoảng cách giữa hai lỗi  
C. Bật thêm dropout với keep_prob thấp ở mọi lớp ẩn  
D. Dừng huấn luyện sớm hơn để trọng số giữ giá trị nhỏ  

**Đáp án:** A. **Giải thích:** Hai lỗi đều cao là dấu hiệu bias cao do chính quy hóa quá mạnh, nên cần nới ra. B, C và D đều tăng thêm chính quy hóa, làm mô hình càng khó khớp dữ liệu.

### Câu 5

Những nhận định nào về dropout là đúng? (chọn nhiều)

A. Mỗi lần lặp huấn luyện dùng một mạng con được chọn ngẫu nhiên  
B. Mọi lớp trong mạng bắt buộc phải dùng chung một giá trị keep_prob  
C. Nó khiến nơ-ron khó phụ thuộc hoàn toàn vào một đầu vào duy nhất  
D. Nó làm đường cong hàm chi phí theo vòng lặp khó theo dõi hơn  

**Đáp án:** A, C, D. **Giải thích:** A và C là cơ chế giúp dropout chính quy hóa. D đúng vì mạng thay đổi ở mỗi lần lặp. B sai: có thể đặt keep_prob khác nhau cho từng lớp, thấp hơn ở lớp nhiều tham số.

### Câu 6

Đúng hay sai: Khi đã huấn luyện bằng inverted dropout, lúc dự đoán vẫn phải tắt ngẫu nhiên nơ-ron với cùng keep_prob như khi huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lúc dự đoán ta dùng toàn bộ mạng. Việc chia cho keep_prob khi huấn luyện đã giữ nguyên kỳ vọng của kích hoạt, còn tắt ngẫu nhiên lúc dự đoán chỉ làm đầu ra không ổn định.

### Câu 7

Câu tự luận ngắn: Bạn bật dropout và thấy hàm chi phí dao động, không rõ thuật toán có chạy đúng không. Bạn kiểm tra thế nào?

**Đáp án:** Tạm đặt keep_prob = 1.0 để tắt dropout, chạy gradient descent và xác nhận hàm chi phí giảm đều, sau đó bật dropout trở lại. Dao động xuất hiện khi bật dropout là do mỗi lần lặp dùng một mạng con khác nhau.

### Câu 8

Nhược điểm chính của dừng sớm so với dùng L2 là gì?

A. Nó đòi hỏi phải huấn luyện lại nhiều lần với rất nhiều giá trị λ  
B. Nó chỉ dùng được cho hồi quy logistic, không dùng được cho mạng sâu  
C. Nó gộp việc tối ưu J và việc chống overfitting vào một lựa chọn  
D. Nó làm trọng số tăng rất lớn so với khi huấn luyện đến hết  

**Đáp án:** C. **Giải thích:** Điểm dừng ảnh hưởng cùng lúc đến mức tối ưu J và mức overfitting nên khó điều chỉnh riêng. A là nhược điểm của L2. B sai vì dừng sớm dùng được cho mạng sâu. D ngược lại: dừng sớm thường giữ trọng số nhỏ hơn.

## 12. Tóm tắt kiến thức

- Overfitting là variance cao; có thể giảm bằng thêm dữ liệu hoặc chính quy hóa.
- L2 cộng $\frac{\lambda}{2m}\sum_l \lVert W^{[l]} \rVert_F^2$ vào $J$, tương đương weight decay khi dùng gradient descent; L1 tạo mô hình thưa; Elastic Net kết hợp cả hai.
- $\lambda$ quá nhỏ thì không có tác dụng, quá lớn thì bias cao.
- Inverted dropout tắt ngẫu nhiên nơ-ron và chia cho keep_prob khi huấn luyện; lúc dự đoán thì tắt dropout.
- Tăng cường dữ liệu tạo thêm mẫu bằng biến đổi giữ nguyên nhãn.
- Dừng sớm giữ mô hình tại điểm lỗi dev thấp nhất, đổi lại khó tách việc tối ưu khỏi việc chống overfitting.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên tự đọc thêm: bài báo gốc về Dropout của Srivastava và cộng sự; chương Regularization trong sách Deep Learning của Goodfellow, Bengio và Courville; khái niệm Ridge, Lasso và Elastic Net.

## 14. Bài học tiếp theo

Tiếp theo: [Chuẩn hóa đầu vào, khởi tạo, gradient bùng nổ và kiểm tra gradient](./03-chuan-hoa-dau-vao-khoi-tao-gradient-bung-no-va-kiem.md). Sau khi đã biết kìm overfitting, bạn cần giúp mạng sâu huấn luyện nhanh, ổn định và kiểm tra được phần tính gradient.
