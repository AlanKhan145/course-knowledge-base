---
id: "dl2--03"
title: "Chuẩn hóa đầu vào, khởi tạo, gradient bùng nổ và kiểm tra gradient"
description: "Sau bài này bạn chuẩn hóa được dữ liệu, chọn được cách khởi tạo trọng số và dùng kiểm tra gradient để tìm lỗi lan truyền ngược."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "regularization", "normalization", "weight-initialization", "gradient-checking"]
objectives:
  - "Vận dụng chuẩn hóa đầu vào và áp dụng đúng tham số của tập train cho tập dev, test"
  - "Giải thích vì sao gradient biến mất hoặc bùng nổ trong mạng sâu"
  - "So sánh khởi tạo He và Xavier, chọn đúng theo hàm kích hoạt"
  - "Thực hiện kiểm tra gradient bằng sai phân hai phía và đánh giá kết quả"
prerequisites:
  - "Bài trước: Chính quy hóa: L2, dropout và cách khác"
assessment: true
---

# Chuẩn hóa đầu vào, khởi tạo, gradient bùng nổ và kiểm tra gradient

> [!SUMMARY] Tóm tắt nhanh
> Mạng sâu có thể học rất chậm hoặc mất ổn định do dữ liệu lệch thang đo và trọng số khởi tạo không hợp lý. Bài này đưa ra cách xử lý, kèm một công cụ kiểm tra xem lan truyền ngược có tính đúng không.

## 1. Tổng quan

Sau khi đã biết chẩn đoán bias, variance và chính quy hóa, bước tiếp theo là làm cho việc tối ưu diễn ra thuận lợi. Một đặc trưng chạy từ 1 đến 1000 đứng cạnh một đặc trưng từ 0 đến 1 có thể khiến gradient descent đi rất vòng vèo. Mạng nhiều lớp còn có thể gặp gradient quá nhỏ hoặc quá lớn. Ngoài ra, một lỗi nhỏ trong công thức đạo hàm có thể làm mô hình học kém mà không báo lỗi nào. Đây là bài nội dung cuối của module về thiết lập và chính quy hóa.

## 2. Mục tiêu học tập

- [ ] Vận dụng chuẩn hóa đầu vào và áp dụng đúng tham số của tập train cho tập dev, test.
- [ ] Giải thích vì sao gradient biến mất hoặc bùng nổ trong mạng sâu.
- [ ] So sánh khởi tạo He và Xavier, chọn đúng theo hàm kích hoạt.
- [ ] Thực hiện kiểm tra gradient bằng sai phân hai phía và đánh giá kết quả.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước [Chính quy hóa: L2, dropout và cách khác](./02-chinh-quy-hoa-l2-dropout-va-cach-khac.md).

Hai điều cần nhớ:

- Gradient descent cập nhật tham số ngược hướng gradient: $W := W - \alpha \, dW$, với $\alpha$ là learning rate.
- L2 thêm số hạng phạt vào hàm chi phí, còn dropout tắt ngẫu nhiên một số nơ-ron khi huấn luyện. Cả hai đều ảnh hưởng tới cách kiểm tra gradient.

## 4. Thử đoán trước

1. Khi chuẩn hóa tập test, nên dùng trung bình của tập test hay của tập train?
2. Một mạng tuyến tính 50 lớp có mọi trọng số bằng 1,5 lần ma trận đơn vị. Đầu ra sẽ ra sao?
3. Làm sao biết đạo hàm do bạn lập trình là đúng nếu chương trình vẫn chạy bình thường?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn hóa đầu vào

**Input normalization** (chuẩn hóa đầu vào) biến đổi mỗi đặc trưng để có trung bình bằng 0 và phương sai bằng 1. Với $X$ có hình $(n_x, m)$, các phép tính được làm riêng cho từng đặc trưng.

Bước 1, đưa trung bình về 0 (**zero-centering**):

$$\mu = \frac{1}{m}\sum_{i=1}^{m} x^{(i)}, \qquad x := x - \mu$$

Bước 2, đưa phương sai về 1. Công thức dưới đây dùng dữ liệu **đã trừ trung bình**, bình phương theo từng phần tử:

$$\sigma^2 = \frac{1}{m}\sum_{i=1}^{m} \left(x^{(i)}\right)^2, \qquad x := \frac{x}{\sigma}$$

Bước 1 dời đám dữ liệu về quanh gốc tọa độ. Bước 2 co giãn để các đặc trưng có cùng độ lớn.

Tập dev và tập test phải dùng đúng $\mu$ và $\sigma$ đã tính trên tập train:

$$x_{test} := \frac{x_{test} - \mu_{train}}{\sigma_{train}}$$

Nếu tính riêng cho test, cùng một giá trị thô sẽ bị biến thành hai con số khác nhau ở lúc huấn luyện và lúc đánh giá.

```python
import numpy as np

X_train = np.array([[200.0, 400.0, 600.0, 800.0],
                    [0.2, 0.9, 0.4, 0.5]])
X_test = np.array([[900.0], [0.3]])

mu = X_train.mean(axis=1, keepdims=True)
sigma = X_train.std(axis=1, keepdims=True) + 1e-8

X_train_norm = (X_train - mu) / sigma
X_test_norm = (X_test - mu) / sigma
```

Số `1e-8` chỉ để tránh chia cho 0 khi một đặc trưng không đổi.

### 5.2. Gradient biến mất và bùng nổ

Xét mạng $L$ lớp, dùng kích hoạt tuyến tính $g(z) = z$ và bỏ bias ($b = 0$). Đầu ra là tích của các ma trận:

$$\hat{y} = W^{[L]} W^{[L-1]} W^{[L-2]} \cdots W^{[2]} W^{[1]} x$$

Giả sử các ma trận từ $W^{[1]}$ đến $W^{[L-1]}$ đều bằng nhau:

| Trường hợp | Ma trận mỗi lớp | Đầu ra xấp xỉ theo | Khi $L - 1 = 10$, tính tay |
|---|---|---|---|
| Lớn hơn đơn vị | $\begin{bmatrix} 1.5 & 0 \\ 0 & 1.5 \end{bmatrix}$ | $1.5^{L-1} x$ | hệ số khoảng 57,7 |
| Nhỏ hơn đơn vị | $\begin{bmatrix} 0.5 & 0 \\ 0 & 0.5 \end{bmatrix}$ | $0.5^{L-1} x$ | hệ số khoảng 0,001 |

Giá trị kích hoạt tăng hoặc giảm theo cấp số nhân của số lớp. Lan truyền ngược cũng nhân liên tiếp các ma trận này, nên gradient chịu số phận tương tự:

- **Exploding gradient** (gradient bùng nổ): gradient quá lớn, trọng số thay đổi đột ngột, mô hình dao động và khó hội tụ.
- **Vanishing gradient** (gradient biến mất): gradient quá nhỏ, trọng số gần như không đổi, mô hình học rất chậm hoặc không học được.

Nguyên nhân chính là phép nhân liên tiếp qua nhiều lớp. Khởi tạo trọng số quá lớn hoặc quá nhỏ làm vấn đề nặng thêm.

### 5.3. Khởi tạo trọng số

Mục tiêu là giữ đầu vào $z$ của mỗi nơ-ron không quá lớn, không quá nhỏ. Nơ-ron càng nhiều đầu vào thì tổng $z$ càng nhiều số hạng, nên mỗi trọng số cần nhỏ hơn. Gọi $n = n^{[l-1]}$ là số đầu vào của một nơ-ron ở lớp $l$.

| Cách khởi tạo | Phương sai của $W^{[l]}$ | Dùng với | Dựa trên |
|---|---|---|---|
| Theo phương sai cơ bản | $1/n$ | Điểm xuất phát chung | Ý tưởng giữ ổn định phương sai |
| **He initialization** | $2/n$ | ReLU, Leaky ReLU | Nghiên cứu của He và cộng sự |
| **Xavier initialization** (Glorot) | $1/n$ | Tanh, sigmoid | Nghiên cứu của Glorot và Bengio |

```python
import numpy as np

n_prev, n_curr = 100, 50

W_he = np.random.randn(n_curr, n_prev) * np.sqrt(2 / n_prev)
W_xavier = np.random.randn(n_curr, n_prev) * np.sqrt(1 / n_prev)
b = np.zeros((n_curr, 1))
```

`randn` sinh số có phương sai 1. Nhân với $\sqrt{v}$ cho phương sai $v$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Cách viết `np.random.randn(shape)` không chạy được khi `shape` là một tuple; cần truyền từng chiều như trên. Ngoài ra, công thức gốc của Glorot và Bengio dùng phương sai $2/(n_{in} + n_{out})$; dạng $1/n$ là bản đơn giản hóa thường dùng.

### 5.4. Xấp xỉ đạo hàm bằng số

Đạo hàm cho biết tốc độ thay đổi của $f(\theta)$ tại $\theta$. Ta có thể ước lượng nó chỉ bằng cách tính giá trị hàm ở các điểm gần đó, với $\varepsilon$ nhỏ.

**Sai phân một phía** (one-sided difference):

$$g(\theta) \approx \frac{f(\theta + \varepsilon) - f(\theta)}{\varepsilon}$$

**Sai phân hai phía** (two-sided difference):

$$g(\theta) \approx \frac{f(\theta + \varepsilon) - f(\theta - \varepsilon)}{2\varepsilon}$$

Với $f(\theta) = \theta^3$, đạo hàm đúng là $g(\theta) = 3\theta^2$. Chọn $\theta = 1$, $\varepsilon = 0.01$, giá trị đúng bằng 3:

| Cách tính | Phép tính | Kết quả | Sai số | Bậc sai số |
|---|---|---|---|---|
| Một phía | $(1.01^3 - 1^3)/0.01$ | 3,0301 | khoảng 0,03 | $O(\varepsilon)$ |
| Hai phía | $(1.01^3 - 0.99^3)/0.02$ | 3,0001 | 0,0001 | $O(\varepsilon^2)$ |

Sai phân hai phía chính xác hơn hẳn vì phần lệch ở hai phía triệt tiêu nhau. Đổi lại, nó cần tính hàm tại hai điểm mới.

### 5.5. Kiểm tra gradient

**Gradient checking** (kiểm tra gradient) so sánh đạo hàm từ **backpropagation** (lan truyền ngược) với đạo hàm xấp xỉ bằng số. Nó giúp phát hiện lỗi, xác nhận phần tính gradient đúng và tiết kiệm thời gian gỡ lỗi.

Chuẩn bị:

1. Duỗi mọi $W^{[1]}, b^{[1]}, \ldots, W^{[L]}, b^{[L]}$ thành vector rồi nối lại thành một vector $\theta$. Khi đó $J(W, b) = J(\theta)$.
2. Làm y như vậy với $dW^{[l]}, db^{[l]}$ để được vector $d\theta$. Mỗi $dW^{[l]}$ cùng kích thước với $W^{[l]}$, mỗi $db^{[l]}$ cùng kích thước với $b^{[l]}$, và thứ tự nối phải giống nhau.

Với từng phần tử $\theta_i$, chỉ thay đổi phần tử đó và giữ nguyên các phần tử khác:

$$d\theta_{approx}[i] = \frac{J(\theta_1, \ldots, \theta_i + \varepsilon, \ldots) - J(\theta_1, \ldots, \theta_i - \varepsilon, \ldots)}{2\varepsilon}$$

Sau đó đo độ lệch tương đối, trong đó $\lVert \cdot \rVert_2$ là chuẩn Euclide (căn bậc hai của tổng bình phương):

$$\text{diff} = \frac{\lVert d\theta_{approx} - d\theta \rVert_2}{\lVert d\theta_{approx} \rVert_2 + \lVert d\theta \rVert_2}$$

Thường chọn $\varepsilon = 10^{-7}$. Cách đọc kết quả:

| Giá trị diff | Đánh giá |
|---|---|
| Khoảng $10^{-7}$ hoặc nhỏ hơn | Gradient chính xác |
| Khoảng $10^{-5}$ | Cần kiểm tra kỹ hơn |
| Lớn hơn $10^{-3}$ | Nhiều khả năng có lỗi |

```mermaid
flowchart TD
    A["Viết lan truyền xuôi và ngược"] --> B["Gộp tham số và gradient thành vector"]
    B --> C["Tính gradient xấp xỉ hai phía"]
    C --> D["Tính độ lệch tương đối"]
    D --> E{"Độ lệch đủ nhỏ"}
    E -->|"Có"| F["Tắt kiểm tra và huấn luyện"]
    E -->|"Không"| G["So từng phần tử và sửa lỗi"]
    G --> C
```

## 6. Giải thích chi tiết

### 6.1. Vì sao chuẩn hóa giúp tối ưu nhanh hơn

Khi $x_1$ chạy từ 1 đến 1000 còn $x_2$ từ 0 đến 1, hàm chi phí nhạy với $w_1$ hơn nhiều so với $w_2$. Các đường đồng mức bị kéo dài thành hình elip dẹt. Gradient descent phải dùng learning rate nhỏ và đi zigzag rất lâu mới tới đáy. Sau khi chuẩn hóa, đường đồng mức tròn hơn, hướng gradient chỉ gần thẳng về cực tiểu. Nhờ đó số epoch cần thiết giảm và huấn luyện nhanh hơn.

| Tình huống | Ví dụ thang đo | Có nên chuẩn hóa |
|---|---|---|
| Chênh lệch lớn | $x_1$: 1 đến 1000, $x_2$: 0 đến 1 | Rất cần |
| Thang đo gần nhau | 0 đến 1, -1 đến 1, 1 đến 2 | Không bắt buộc, vẫn có lợi |
| Chưa chắc có ích hay không | Bất kỳ | Nên làm vì hầu như không gây hại |

### 6.2. Vì sao phương sai là 1/n hoặc 2/n

Xét $z = w_1x_1 + \cdots + w_nx_n$ (bỏ bias). Nếu các $w_i$ và $x_i$ độc lập, có trung bình 0 thì:

$$\text{Var}(z) = n \cdot \text{Var}(w) \cdot \text{Var}(x)$$

Chọn $\text{Var}(w) = 1/n$ thì độ lớn của $z$ xấp xỉ độ lớn của $x$. Với ReLU, khoảng một nửa tín hiệu bị đưa về 0, nên cần gấp đôi phương sai để bù, tức $2/n$. Đây là lập luận gần đúng cho lúc mới khởi tạo; trong quá trình huấn luyện, trọng số thay đổi và giả thiết trên không còn chặt.

> [!TIP] Mẹo chọn khởi tạo
> Lớp ẩn dùng ReLU thì bắt đầu với He. Dùng tanh hoặc sigmoid thì bắt đầu với Xavier. Có thể nhân thêm một hệ số vào phương sai và coi nó là siêu tham số, nhưng hệ số này thường không thuộc nhóm ưu tiên tinh chỉnh.

Khởi tạo hợp lý giúp giảm gradient biến mất và bùng nổ, giúp mạng học nhanh và ổn định hơn. Nó không loại bỏ hoàn toàn vấn đề.

### 6.3. Các biện pháp khác cho mạng rất sâu

- **Batch Normalization** chuẩn hóa giá trị bên trong từng lớp để chúng không quá lớn hoặc quá nhỏ. Phần này được học kỹ ở module 3.
- **ResNet** (Residual Network) thêm **skip connection** (đường nối tắt) để tín hiệu và gradient đi vòng qua một số lớp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu nêu mạng ResNet 152 lớp của Microsoft như ví dụ đặc biệt dễ gặp vấn đề gradient. Đúng hơn: mạng thường sâu cỡ đó rất khó huấn luyện, còn ResNet 152 lớp huấn luyện được chính là nhờ skip connection.

### 6.4. Dùng kiểm tra gradient đúng cách

Mỗi phần tử của $\theta$ cần hai lần lan truyền xuôi, nên phép kiểm tra rất chậm khi mạng có nhiều tham số.

> [!WARNING] Cảnh báo khi kiểm tra
> Chỉ chạy lúc gỡ lỗi, không chạy trong vòng huấn luyện. Tắt dropout (đặt `keep_prob = 1`) vì dropout làm $J$ thay đổi ngẫu nhiên. Nếu có chính quy hóa L2, cả $J$ lẫn $dW$ đều phải gồm phần chính quy.

Với L2, $J$ có thêm $\frac{\lambda}{2m}\sum_l \lVert W^{[l]} \rVert_F^2$ và $dW^{[l]}$ có thêm $\frac{\lambda}{m} W^{[l]}$.

Khi kết quả xấu, hãy in $d\theta_{approx}$ và $d\theta$, tìm những phần tử lệch nhất rồi truy xem chúng thuộc $W$ hay $b$ của lớp nào. Cũng nên kiểm tra lại sau một số vòng lặp: có lỗi chỉ lộ ra khi $W$, $b$ đã rời xa các giá trị nhỏ ban đầu.

### 6.5. Góc nhìn từ Yoshua Bengio

Phần học này của khóa đi kèm một cuộc phỏng vấn Yoshua Bengio. Dưới đây là các ý chính, phản ánh quan điểm của người được phỏng vấn.

**Học sâu và não bộ.** Thông tin trong não được phân tán qua nhiều nơ-ron, không nằm ở một "tế bào bà ngoại" (grandmother cell) duy nhất. Não bộ gợi ý cho các mô hình học không giám sát và cách lan truyền tín hiệu. Câu hỏi não có thể thực hiện lan truyền ngược như thế nào lấy cảm hứng từ Geoffrey Hinton. Bengio quan tâm tới việc nối học sâu với sinh học để tìm hiểu cách não học.

**Những hướng đóng góp.**

- Xử lý phụ thuộc dài hạn trong mạng nơ-ron.
- Giảm **curse of dimensionality** (lời nguyền chiều không gian) nhờ học biểu diễn tốt hơn.
- **Word embedding** (nhúng từ), đặt nền móng cho xử lý ngôn ngữ tự nhiên hiện đại.
- Nghiên cứu về lan truyền gradient và hàm kích hoạt ReLU.
- Học không giám sát với autoencoder, **Restricted Boltzmann Machine** (RBM) và **GAN** (mạng đối kháng sinh).
- Dịch máy với cơ chế **attention**, góp phần cải thiện Google Translate.

**Học không giám sát.** Bengio cho rằng nó quan trọng hơn học có giám sát, vì con người học từ quan sát thực tế chứ không chỉ từ nhãn có sẵn. Trẻ 2 tuổi đã hiểu về trọng lực và quán tính mà không cần ai dạy. Máy có thể phát triển kiến thức theo cách tương tự, và kết hợp với học tăng cường để tự khám phá thế giới.

**Tư duy khoa học và lời khuyên.** Đừng chỉ chăm chăm vượt benchmark; hãy hiểu nguyên lý, làm thí nghiệm để kiểm tra lý thuyết và hỏi "Tại sao?" thay vì thử ngẫu nhiên. Lời giải thích logic, dễ hiểu có giá trị, không nhất thiết phải là mô hình toán phức tạp. Học sâu ngày càng rộng, không ai đọc hết mọi bài báo, nên hãy tập trung vào nguyên lý cơ bản và các hướng mới. Nghiên cứu cơ bản không đòi hỏi tài nguyên lớn. Hãy chọn một vấn đề cụ thể và hiểu sâu thay vì chạy theo xu hướng.

## 7. Ví dụ minh họa

Giả sử bạn có mô hình một nơ-ron tuyến tính với một mẫu, $J(w, b) = \frac{1}{2}(wx + b - y)^2$, trong đó $x = 2$, $y = 1$, $w = 1.5$, $b = 0.5$. Một đoạn code trả về $dw = 2.5$ và $db = 2.5$. Cần kiểm tra xem có đúng không. Để tính tay cho gọn, chọn $\varepsilon = 0.01$.

**Bước 1. Gộp tham số.** $\theta = (w, b) = (1.5,\ 0.5)$ và $d\theta = (2.5,\ 2.5)$. Thứ tự hai vector giống nhau để so đúng cặp.

**Bước 2. Xấp xỉ theo $w$**, giữ nguyên $b$:

- $J(1.51,\ 0.5) = \frac{1}{2}(2.52)^2 = 3.1752$
- $J(1.49,\ 0.5) = \frac{1}{2}(2.48)^2 = 3.0752$
- $d\theta_{approx}[1] = (3.1752 - 3.0752)/0.02 = 5$

**Bước 3. Xấp xỉ theo $b$**, giữ nguyên $w$:

- $J(1.5,\ 0.51) = \frac{1}{2}(2.51)^2 = 3.15005$
- $J(1.5,\ 0.49) = \frac{1}{2}(2.49)^2 = 3.10005$
- $d\theta_{approx}[2] = (3.15005 - 3.10005)/0.02 = 2.5$

**Bước 4. Tính độ lệch.** Hiệu hai vector là $(2.5,\ 0)$, chuẩn bằng 2,5. Chuẩn của $(5,\ 2.5)$ khoảng 5,59; chuẩn của $(2.5,\ 2.5)$ khoảng 3,54. Vậy diff $\approx 2.5 / 9.13 \approx 0.27$ (tính tay).

**Bước 5. Kết luận.** Độ lệch lớn hơn $10^{-3}$ rất nhiều nên có lỗi. Phần tử của $b$ khớp, phần tử của $w$ lệch đúng 2 lần, bằng giá trị của $x$. Lý do là code đã quên nhân $x$: công thức đúng là $dw = (wx + b - y)\,x$, còn $db = wx + b - y$.

Sau khi sửa, $d\theta = (5,\ 2.5)$ khớp với giá trị xấp xỉ. So từng phần tử đã chỉ thẳng vào dòng code sai, điều mà một con số diff không làm được.

## 8. Thực hành

**Đề bài.**

1. Một đặc trưng trên tập train có ba giá trị 10, 20, 30. Chuẩn hóa chúng, rồi chuẩn hóa giá trị test bằng 40.
2. Tính độ lệch chuẩn khi khởi tạo cho hai lớp: lớp ReLU có 200 đầu vào, lớp tanh có 50 đầu vào.
3. Với $f(\theta) = \theta^2$, $\theta = 3$, $\varepsilon = 0.01$, tính sai phân một phía và hai phía.
4. Viết hàm Python nhận `J`, vector `theta`, vector `grad` và trả về độ lệch tương đối.

**Checklist tự kiểm tra.**

- [ ] Giá trị test được chuẩn hóa bằng trung bình và độ lệch chuẩn của tập train.
- [ ] Chọn đúng $2/n$ hay $1/n$ và đã lấy căn bậc hai.
- [ ] Sai phân hai phía chia cho $2\varepsilon$.
- [ ] Hàm Python không làm thay đổi vector `theta` ban đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** $\mu = 20$, $\sigma^2 = (100 + 0 + 100)/3 \approx 66.67$, $\sigma \approx 8.165$. Tập train thành khoảng -1,225; 0; 1,225. Giá trị test thành $(40 - 20)/8.165 \approx 2.449$. Giá trị này nằm ngoài khoảng của train là bình thường.

**Câu 2.** Lớp ReLU: $\sqrt{2/200} = 0.1$. Lớp tanh: $\sqrt{1/50} \approx 0.141$.

**Câu 3.** Một phía: $(9.0601 - 9)/0.01 = 6.01$. Hai phía: $(9.0601 - 8.9401)/0.02 = 6$. Đạo hàm đúng là 6; với hàm bậc hai, sai phân hai phía cho đúng giá trị (bỏ qua sai số làm tròn của máy).

**Câu 4.**

```python
import numpy as np

def grad_check(J, theta, grad, eps=1e-7):
    approx = np.zeros(theta.size)
    for i in range(theta.size):
        plus = theta.astype(float)
        minus = theta.astype(float)
        plus[i] += eps
        minus[i] -= eps
        approx[i] = (J(plus) - J(minus)) / (2 * eps)
    num = np.linalg.norm(approx - grad)
    den = np.linalg.norm(approx) + np.linalg.norm(grad)
    return num / den

theta = np.array([1.5, 0.5])
J = lambda t: 0.5 * (t[0] * 2 + t[1] - 1) ** 2
grad = np.array([5.0, 2.5])
diff = grad_check(J, theta, grad)
```

`astype` luôn tạo bản sao, nên `theta` gốc được giữ nguyên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thống kê của test với thống kê của train** — $\mu$, $\sigma$ chỉ tính một lần trên train, rồi dùng lại cho dev, test và dữ liệu mới.
- **Nhầm phương sai với độ lệch chuẩn khi khởi tạo** — $2/n$ là phương sai; số nhân vào `randn` là $\sqrt{2/n}$.
- **Nhầm kiểm tra gradient với một bước huấn luyện** — nó chỉ xác minh đạo hàm, không cập nhật tham số và không chạy ở mỗi vòng lặp.
- **Nhầm độ lệch lớn do dropout với lỗi lan truyền ngược** — hãy tắt dropout trước khi kết luận code sai.

## 10. Giải thích bằng lời của bạn

1. Vì sao đặc trưng lệch thang đo làm gradient descent đi zigzag?
2. Vì sao một hệ số hơi lớn hơn hoặc nhỏ hơn 1 lại thành vấn đề lớn trong mạng sâu?
3. Vì sao lớp nhiều đầu vào cần trọng số ban đầu nhỏ hơn, và vì sao ReLU cần gấp đôi phương sai?
4. Bạn sẽ mô tả quy trình kiểm tra gradient cho một người mới học như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Một đặc trưng được chuẩn hóa trên tập train trước khi huấn luyện. Khi đánh giá trên tập test, nên xử lý đặc trưng này thế nào?

A. Tính trung bình và độ lệch chuẩn mới từ tập test rồi chuẩn hóa  
B. Dùng trung bình và độ lệch chuẩn đã tính trên tập train  
C. Giữ nguyên giá trị thô vì tập test chỉ dùng để đánh giá mô hình  
D. Gộp train với test, tính lại thống kê chung rồi chuẩn hóa tập test  

**Đáp án:** B. **Giải thích:** Dữ liệu test phải đi qua đúng phép biến đổi mà mô hình đã học. A tạo ra phép biến đổi khác với lúc huấn luyện. C đưa vào mô hình dữ liệu sai thang đo. D để thông tin tập test lọt vào tiền xử lý và không khớp với phép biến đổi lúc huấn luyện.

### Câu 2

Vì sao chuẩn hóa đầu vào thường giúp gradient descent hội tụ nhanh hơn?

A. Nó làm giảm số tham số của mạng nên mỗi vòng lặp phải tính ít hơn  
B. Nó biến hàm chi phí của mọi mạng sâu thành hàm lồi chỉ có một cực tiểu  
C. Nó làm đường đồng mức của hàm chi phí tròn hơn  
D. Nó loại bỏ các mẫu ngoại lai nên gradient không còn bị nhiễu nữa  

**Đáp án:** C. **Giải thích:** Đường đồng mức tròn hơn giúp hướng gradient chỉ gần về cực tiểu, ít zigzag. A sai vì số tham số không đổi. B sai vì chuẩn hóa không làm mạng sâu thành bài toán lồi. D sai vì phép trừ trung bình và chia độ lệch chuẩn không xóa mẫu nào.

### Câu 3

Một lớp ẩn dùng ReLU, mỗi nơ-ron có 50 đầu vào. Theo khởi tạo He, độ lệch chuẩn của trọng số là bao nhiêu?

A. 0,2  
B. 0,04  
C. Khoảng 0,141  
D. 0,02  

**Đáp án:** A. **Giải thích:** Phương sai He là $2/50 = 0.04$, độ lệch chuẩn là $\sqrt{0.04} = 0.2$. B là phương sai. C là $\sqrt{1/50}$, ứng với Xavier. D là $1/50$, phương sai của Xavier.

### Câu 4

Những việc nào sau đây là đúng khi kiểm tra gradient? (chọn nhiều)

A. Tắt dropout trong lúc kiểm tra  
B. Chạy kiểm tra ở mọi vòng lặp huấn luyện để phát hiện lỗi sớm  
C. Đưa cả số hạng chính quy hóa vào hàm chi phí và gradient  
D. So từng phần tử của hai vector khi độ lệch quá lớn  

**Đáp án:** A, C, D. **Giải thích:** Dropout làm hàm chi phí ngẫu nhiên nên phải tắt. Chính quy hóa phải có mặt ở cả hai phía so sánh. So từng phần tử giúp định vị lỗi. B sai vì mỗi tham số cần hai lần lan truyền xuôi, quá chậm để chạy khi huấn luyện.

### Câu 5

Đúng hay sai: Với mạng tuyến tính rất sâu, nếu mọi lớp ẩn có ma trận trọng số bằng 0,5 lần ma trận đơn vị thì giá trị kích hoạt sẽ tăng theo cấp số nhân qua các lớp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mỗi lớp nhân tín hiệu với 0,5 nên giá trị kích hoạt giảm theo cấp số nhân và tiến gần 0. Tăng theo cấp số nhân xảy ra khi hệ số lớn hơn 1, ví dụ 1,5.

### Câu 6

Cho $f(\theta) = \theta^3$, $\theta = 2$, $\varepsilon = 0.1$. Sai phân hai phía cho giá trị xấp xỉ đạo hàm bằng bao nhiêu?

A. 12  
B. 12,61  
C. 24,02  
D. 12,01  

**Đáp án:** D. **Giải thích:** $(2.1^3 - 1.9^3)/0.2 = (9.261 - 6.859)/0.2 = 12.01$. A là đạo hàm giải tích, không phải kết quả xấp xỉ. B là sai phân một phía. C xuất hiện khi chia cho $\varepsilon$ thay vì $2\varepsilon$.

### Câu 7

Giả sử An kiểm tra gradient với $\varepsilon = 10^{-7}$, đã tắt dropout, và nhận độ lệch tương đối bằng 0,02. An nên làm gì?

A. Tiếp tục huấn luyện vì độ lệch dưới 0,1 được coi là đủ chính xác  
B. So từng phần tử của hai vector để tìm lỗi trong phần tính gradient  
C. Giảm learning rate rồi chạy lại phép kiểm tra trên cùng tham số  
D. Đổi sang sai phân một phía vì cách này cho sai số xấp xỉ nhỏ hơn  

**Đáp án:** B. **Giải thích:** 0,02 lớn hơn $10^{-3}$ nên nhiều khả năng có lỗi, cần định vị bằng cách so từng phần tử. A dùng ngưỡng sai. C vô ích vì learning rate không tham gia vào phép kiểm tra. D sai vì sai phân một phía kém chính xác hơn.

### Câu 8

Câu hỏi tự luận: Lớp dùng ReLU và lớp dùng tanh hoặc sigmoid nên khởi tạo trọng số thế nào, và vì sao khác nhau?

**Đáp án:** Lớp ReLU nên dùng khởi tạo He với phương sai $2/n$, lớp tanh hoặc sigmoid nên dùng khởi tạo Xavier với phương sai $1/n$, trong đó $n$ là số đầu vào của nơ-ron. ReLU đưa khoảng một nửa tín hiệu về 0 nên cần phương sai gấp đôi để giữ độ lớn tín hiệu qua các lớp.

## 12. Tóm tắt kiến thức

- Chuẩn hóa đầu vào đưa mỗi đặc trưng về trung bình 0, phương sai 1; dev và test dùng $\mu$, $\sigma$ của train.
- Nhân liên tiếp qua nhiều lớp làm kích hoạt và gradient tăng hoặc giảm theo cấp số nhân.
- He ($2/n$) dành cho ReLU, Xavier ($1/n$) dành cho tanh và sigmoid.
- Batch Normalization và skip connection cũng giúp huấn luyện mạng sâu ổn định hơn.
- Sai phân hai phía có sai số $O(\varepsilon^2)$, tốt hơn $O(\varepsilon)$ của một phía.
- Kiểm tra gradient chỉ dùng khi gỡ lỗi, tắt dropout và tính đủ phần chính quy hóa.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên đọc thêm: Understanding the difficulty of training deep feedforward neural networks (Glorot và Bengio); Delving Deep into Rectifiers (He và cộng sự); Deep Residual Learning for Image Recognition (He và cộng sự); khái niệm numerical differentiation và condition number.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Thiết lập và chính quy hóa](./04-on-tap-thiet-lap-va-chinh-quy-hoa.md). Bài ôn tập giúp bạn ghép bias, variance, chính quy hóa và các kỹ thuật trong bài này thành một quy trình trước khi sang thuật toán tối ưu.
