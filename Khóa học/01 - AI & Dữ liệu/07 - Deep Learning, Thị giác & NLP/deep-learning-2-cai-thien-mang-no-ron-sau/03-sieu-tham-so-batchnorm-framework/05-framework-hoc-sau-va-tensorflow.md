---
id: "dl2--13"
title: "Framework học sâu và TensorFlow"
description: "Chọn được framework học sâu theo tiêu chí rõ ràng và viết được vòng lặp tối ưu bằng TensorFlow với GradientTape."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "tensorflow", "framework", "automatic-differentiation"]
objectives:
  - "Giải thích được khi nào nên tự cài đặt bằng NumPy và khi nào nên dùng framework"
  - "So sánh các framework học sâu theo ba tiêu chí: dễ lập trình, tốc độ chạy và tính mở"
  - "Vận dụng tf.Variable, GradientTape và apply_gradients để cực tiểu hóa một hàm chi phí"
  - "Phân biệt vai trò của hàm chi phí, gradient và thuật toán tối ưu trong một chương trình TensorFlow"
prerequisites:
  - "Bài trước: Softmax và phân loại đa lớp"
assessment: true
---

# Framework học sâu và TensorFlow

> [!SUMMARY] Tóm tắt nhanh
> Framework học sâu lo phần tính gradient và cập nhật tham số, để bạn tập trung vào việc thiết kế mô hình. Bài này nêu cách chọn framework và cách viết một chương trình TensorFlow cơ bản.

## 1. Tổng quan

Cho đến lúc này, bạn có thể viết mạng nơ-ron bằng Python và NumPy, tự lập trình cả lan truyền xuôi lẫn lan truyền ngược. Cách đó giúp hiểu thuật toán, nhưng rất tốn công khi mô hình phức tạp hoặc rất lớn. **Deep learning framework** (khung học sâu) là bộ công cụ làm sẵn những phần lặp đi lặp lại đó. Bài này nằm cuối module về siêu tham số, Batch Norm và framework, ngay trước phần thực hành cải thiện một mạng nơ-ron.

## 2. Mục tiêu học tập

- [ ] Giải thích được khi nào nên tự cài đặt bằng NumPy và khi nào nên dùng framework.
- [ ] So sánh các framework theo ba tiêu chí: dễ lập trình, tốc độ chạy và tính mở.
- [ ] Vận dụng `tf.Variable`, `GradientTape` và `apply_gradients` để cực tiểu hóa một hàm chi phí.
- [ ] Phân biệt vai trò của hàm chi phí, gradient và thuật toán tối ưu trong chương trình TensorFlow.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Softmax và phân loại đa lớp](./04-softmax-va-phan-loai-da-lop.md).

Hai điều cần nhớ:

- **Gradient descent** (hạ gradient) cập nhật tham số ngược chiều đạo hàm: $w := w - \alpha \frac{dJ}{dw}$, với $\alpha$ là learning rate.
- Một bước huấn luyện gồm lan truyền xuôi để tính chi phí $J$, lan truyền ngược để tính gradient, rồi cập nhật tham số.

## 4. Thử đoán trước

1. Hàm $J(w) = w^2 - 10w + 25$ đạt giá trị nhỏ nhất tại $w$ bằng bao nhiêu?
2. Nếu bạn chỉ viết công thức tính $J$, máy tính có thể tự tìm ra đạo hàm được không?
3. Muốn đổi từ gradient descent sang Adam trong một mạng tự viết bằng NumPy, bạn phải sửa những gì?

## 5. Kiến thức cốt lõi

### 5.1. Tự triển khai hay dùng framework

Tự triển khai từ đầu bằng Python và NumPy là cách tốt để hiểu thuật toán học sâu chạy thế nào. Bạn biết ma trận nào nhân với ma trận nào, và gradient đến từ đâu.

Giới hạn xuất hiện khi mô hình phức tạp hơn, chẳng hạn **CNN** (mạng nơ-ron tích chập) hay **RNN** (mạng nơ-ron hồi quy), hoặc khi mô hình rất lớn. Lúc đó việc tự viết mọi thứ không còn thực tế. Giống như bạn nên biết phép nhân ma trận hoạt động ra sao, nhưng khi làm dự án thì vẫn gọi thư viện đại số tuyến tính.

Framework đi thêm một bước so với thư viện đại số tuyến tính: nó cung cấp **abstraction** (lớp trừu tượng) cao hơn. Bạn làm việc với các khái niệm như lớp mạng, hàm chi phí, thuật toán tối ưu, thay vì từng phép toán trên mảng. Nhờ vậy việc phát triển ứng dụng học máy hiệu quả hơn.

### 5.2. Bức tranh chung về các framework

Có nhiều framework học sâu, cùng nhằm giúp triển khai mạng nơ-ron dễ dàng hơn. Một số đặc điểm chung:

- Mỗi framework có cộng đồng người dùng và nhà phát triển riêng.
- Mỗi framework phù hợp hơn với một số loại ứng dụng.
- Các framework thay đổi và cải tiến liên tục.

Vì thay đổi nhanh, một bảng xếp hạng cố định sẽ sớm lỗi thời. Khi cần chọn, bạn nên tìm đọc các bài so sánh mới trên Internet và xem ngày viết của chúng.

### 5.3. Ba tiêu chí lựa chọn

| Tiêu chí | Ý nghĩa | Câu hỏi nên đặt ra |
|---|---|---|
| Dễ lập trình | Phát triển, tinh chỉnh mô hình thuận tiện và đưa vào sản phẩm thực tế nhanh | Sản phẩm phục vụ hàng nghìn hay hàng trăm triệu người dùng thì triển khai thế nào? |
| Tốc độ chạy | Huấn luyện và chạy mô hình nhanh, nhất là trên tập dữ liệu lớn | Với dữ liệu và phần cứng của mình, framework nào chạy hiệu quả? |
| Tính mở thực sự | Mã nguồn mở đi kèm quản trị minh bạch | Ai quyết định hướng phát triển? Có một công ty duy nhất nắm quyền không? |

Tiêu chí thứ ba hay bị bỏ qua. **Open source** (mã nguồn mở) chưa đủ để bảo đảm tính mở lâu dài. Một công ty có thể phát hành mã nguồn mở nhưng vẫn kiểm soát phần mềm. Theo thời gian, họ có thể hạn chế quyền truy cập hoặc chuyển tính năng quan trọng sang dịch vụ độc quyền. Vì thế cần xem framework có được quản trị theo cách giữ cho nó luôn mở hay không.

Ngoài ba tiêu chí trên, lựa chọn còn phụ thuộc vào:

- Ngôn ngữ lập trình bạn ưa dùng, ví dụ Python, Java hay C++.
- Lĩnh vực ứng dụng, ví dụ thị giác máy tính, xử lý ngôn ngữ tự nhiên hay quảng cáo trực tuyến.

### 5.4. TensorFlow và ý tưởng tự động tính đạo hàm

**TensorFlow** là một framework mạnh để xây dựng và huấn luyện mạng nơ-ron, có nhiều công cụ tối ưu hóa và xử lý dữ liệu hiệu quả.

Ý tưởng quan trọng nhất là **automatic differentiation** (tự động tính đạo hàm). Bạn chỉ cần viết cách tính hàm chi phí, tức phần lan truyền xuôi. TensorFlow ghi lại các phép toán đã thực hiện, rồi áp dụng quy tắc chuỗi theo chiều ngược để tính gradient.

```mermaid
flowchart LR
    A["Biến w"] --> B["Tính chi phí J"]
    B --> C["GradientTape ghi lại phép toán"]
    C --> D["tape.gradient tính dJ theo w"]
    D --> E["Optimizer cập nhật w"]
    E --> A
```

Ba công cụ cần nhớ:

- `tf.GradientTape()` ghi lại phép toán để tính đạo hàm tự động.
- `apply_gradients()` dùng gradient để cập nhật giá trị các biến.
- **Optimizer** (bộ tối ưu) quyết định cách cập nhật, ví dụ SGD, RMSprop, Adam.

### 5.5. Cấu trúc một chương trình TensorFlow cơ bản

Bài toán: tìm $w$ làm cho $J(w) = w^2 - 10w + 25$ nhỏ nhất.

```python
import numpy as np
import tensorflow as tf

w = tf.Variable(0, dtype=tf.float32)          # tham số cần tối ưu
optimizer = tf.keras.optimizers.Adam(learning_rate=0.1)

def cost_function():
    return w**2 - 10*w + 25

def train_step():
    with tf.GradientTape() as tape:
        cost = cost_function()
    gradients = tape.gradient(cost, [w])
    optimizer.apply_gradients(zip(gradients, [w]))

for i in range(1000):
    train_step()

print(w.numpy())
```

Đọc chương trình theo từng phần:

1. **Import thư viện**: NumPy để xử lý mảng số, TensorFlow để xây dựng mô hình. Ví dụ nhỏ này chưa dùng đến NumPy, nhưng chương trình thực tế thường cần.
2. **Khai báo biến**: `tf.Variable` là giá trị có thể thay đổi trong lúc tối ưu. Ở đây $w$ bắt đầu từ 0, kiểu `float32`.
3. **Chọn optimizer**: Adam, một thuật toán phổ biến, với learning rate 0.1.
4. **Định nghĩa hàm chi phí**: một hàm Python tính $J$ từ $w$.
5. **Một bước tối ưu**: tính chi phí bên trong `GradientTape`, lấy gradient, rồi cập nhật $w$.
6. **Lặp 1000 lần** và in kết quả. Giá trị $w$ tiến gần đến 5.

Kết quả này đúng như mong đợi, vì $J(w) = (w-5)^2$ nhỏ nhất tại $w = 5$.

## 6. Giải thích chi tiết

### 6.1. Vì sao chỉ cần viết lan truyền xuôi

Mỗi phép toán cơ bản như cộng, nhân, lũy thừa đều đã có sẵn công thức đạo hàm trong TensorFlow. Khi bạn ghép chúng thành hàm chi phí, framework biết thứ tự ghép. Nó đi ngược thứ tự đó và nhân các đạo hàm theo quy tắc chuỗi. Với mạng nhiều lớp, đây chính là lan truyền ngược để tìm đạo hàm của $J$ theo từng $W^{[l]}$ và $b^{[l]}$, nhưng bạn không phải viết tay.

Tên "tape" gợi hình ảnh cuộn băng ghi: trong khối `with`, các phép toán được ghi lại; khi gọi `tape.gradient`, băng được đọc ngược.

> [!WARNING] Cảnh báo
> Chỉ những phép toán TensorFlow thực hiện bên trong khối `with` mới được ghi. Nếu tính chi phí bên ngoài khối, hoặc chuyển giá trị sang NumPy rồi tính tiếp, gradient có thể trả về `None`.

Theo mặc định, tape theo dõi các biến `tf.Variable` cho phép huấn luyện. Dữ liệu đầu vào và hằng số không phải thứ cần cập nhật.

### 6.2. Đổi thuật toán tối ưu chỉ bằng một dòng

Hàm chi phí và vòng lặp không cần biết bạn dùng thuật toán nào. Muốn thử thuật toán khác, bạn chỉ thay dòng tạo optimizer:

```python
import tensorflow as tf

optimizer = tf.keras.optimizers.SGD(learning_rate=0.1)      # phương án 1
optimizer = tf.keras.optimizers.RMSprop(learning_rate=0.1)  # phương án 2
optimizer = tf.keras.optimizers.Adam(learning_rate=0.1)     # phương án 3
```

Khi chạy thật, chỉ giữ lại một trong ba dòng gán `optimizer`.

Khi tự viết bằng NumPy, đổi sang Adam nghĩa là phải thêm biến lưu các trung bình trọng số mũ, hiệu chỉnh độ chệch và viết lại bước cập nhật. Framework đã đóng gói sẵn các phần đó.

> [!TIP] Mẹo
> Khi so sánh các optimizer, hãy tạo lại biến $w$ và optimizer mới cho mỗi lần thử. Nếu chạy tiếp trên $w$ đã hội tụ, bạn không so sánh được gì. Learning rate phù hợp cũng có thể khác nhau giữa các thuật toán.

### 6.3. Hàm chi phí phụ thuộc vào dữ liệu

Trong học máy, hàm chi phí phụ thuộc cả tham số lẫn dữ liệu. Để mô phỏng điều đó, hãy để các hệ số của đa thức nằm trong một mảng `x`:

```python
import tensorflow as tf

x = [1.0, -10.0, 25.0]                 # đóng vai trò dữ liệu
w = tf.Variable(0, dtype=tf.float32)   # tham số
optimizer = tf.keras.optimizers.Adam(learning_rate=0.1)

def cost_function():
    return x[0] * w**2 + x[1] * w + x[2]

for i in range(1000):
    with tf.GradientTape() as tape:
        cost = cost_function()
    gradients = tape.gradient(cost, [w])
    optimizer.apply_gradients(zip(gradients, [w]))

print(w.numpy())
```

Đổi `x` là đổi bài toán, còn phần tối ưu giữ nguyên. Đó cũng là cách một chương trình huấn luyện nhận các mini-batch khác nhau.

Một số phiên bản TensorFlow còn cho viết gọn bước cập nhật thành `optimizer.minimize(cost_function, var_list=[w])`. Lệnh này gộp việc tính chi phí, lấy gradient và cập nhật biến.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu dùng `optimizer.minimize()` với optimizer của `tf.keras`. Ở các bản TensorFlow mới đi kèm Keras 3, optimizer này không còn phương thức `minimize`. Vì vậy mã trên dùng `GradientTape` và `apply_gradients`. Ngoài ra, ý "hỗ trợ nhiều framework tối ưu" được hiểu là hỗ trợ nhiều thuật toán tối ưu.

### 6.4. Giới hạn cần biết

- Framework tính đúng đạo hàm của hàm bạn viết. Nếu công thức chi phí sai, gradient cũng phục vụ cho công thức sai đó.
- Framework không tự chọn kiến trúc, dữ liệu hay siêu tham số. Việc phân tích bias, variance và tinh chỉnh vẫn là của bạn.
- API thay đổi giữa các phiên bản. Mã cũ tìm được trên mạng có thể không chạy trên bản đang cài.
- Tốc độ phụ thuộc phiên bản thư viện, dữ liệu và phần cứng, nên hãy đo trên bài toán của mình.

## 7. Ví dụ minh họa

Ví dụ minh họa: tính tay ba bước đầu khi cực tiểu hóa $J(w) = w^2 - 10w + 25$ bằng SGD thuần, learning rate 0.1, bắt đầu từ $w = 0$. Đây là những việc framework làm thay bạn.

**Bước 0. Tìm công thức đạo hàm.** $\frac{dJ}{dw} = 2w - 10$. TensorFlow tự suy ra giá trị này từ hàm chi phí.

**Bước 1.** Tại $w = 0$, gradient là $-10$. Gradient âm nghĩa là tăng $w$ sẽ làm $J$ giảm. Cập nhật: $w = 0 - 0.1 \times (-10) = 1$.

**Bước 2.** Tại $w = 1$, gradient là $-8$. Cập nhật: $w = 1 + 0.8 = 1.8$.

**Bước 3.** Tại $w = 1.8$, gradient là $-6.4$. Cập nhật: $w = 1.8 + 0.64 = 2.44$.

| Bước | $w$ trước cập nhật | Gradient | $w$ sau cập nhật |
|---|---|---|---|
| 1 | 0 | -10 | 1 |
| 2 | 1 | -8 | 1.8 |
| 3 | 1.8 | -6.4 | 2.44 |

Càng gần 5, gradient càng nhỏ nên bước đi càng ngắn. Vì thế $w$ tiến dần về 5.

Nếu dùng Adam với cùng learning rate, bước đầu tiên khác hẳn. Sau hiệu chỉnh độ chệch, Adam chia gradient cho độ lớn của chính nó, nên bước đầu có độ dài xấp xỉ learning rate. Do đó $w$ chỉ đi từ 0 đến khoảng 0.1, không phải 1 (tính tay). Cùng một hàm chi phí và cùng gradient, optimizer khác nhau cho đường đi khác nhau.

## 8. Thực hành

**Đề bài.** Cho $J(w) = 2w^2 - 12w + 7$, khởi đầu $w = 0$.

1. Dùng đạo hàm, tìm $w$ làm $J$ nhỏ nhất.
2. Tính tay hai bước SGD với learning rate 0.1.
3. Viết chương trình TensorFlow dùng `GradientTape`, chạy 1000 bước với Adam, learning rate 0.1. Các hệ số đặt trong một mảng `x`.

- [ ] Đã tìm nghiệm bằng tay trước khi chạy mã.
- [ ] `w` được khai báo bằng `tf.Variable` kiểu `float32`.
- [ ] Chi phí được tính bên trong khối `GradientTape`.
- [ ] Đã so kết quả in ra với nghiệm tính tay.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** $\frac{dJ}{dw} = 4w - 12 = 0$, suy ra $w = 3$.

**Câu 2.** Bước 1: gradient tại 0 là $-12$, nên $w = 0 + 1.2 = 1.2$. Bước 2: gradient tại 1.2 là $-7.2$, nên $w = 1.2 + 0.72 = 1.92$.

**Câu 3.**

```python
import tensorflow as tf

x = [2.0, -12.0, 7.0]
w = tf.Variable(0, dtype=tf.float32)
optimizer = tf.keras.optimizers.Adam(learning_rate=0.1)

for i in range(1000):
    with tf.GradientTape() as tape:
        cost = x[0] * w**2 + x[1] * w + x[2]
    gradients = tape.gradient(cost, [w])
    optimizer.apply_gradients(zip(gradients, [w]))

print(w.numpy())
```

Giá trị in ra cần gần 3. Nếu lệch nhiều, kiểm tra thứ tự các hệ số trong `x` và xem vòng lặp có gọi `apply_gradients` hay không.

</details>

## 9. Những lỗi thường gặp

- **Nhầm `tape.gradient` với `apply_gradients`** — lệnh đầu chỉ tính gradient, biến chưa thay đổi. Lệnh sau mới cập nhật biến.
- **Nhầm `tf.Variable` với hằng số** — tham số cần học phải là biến. Một `tf.constant` không thể được optimizer cập nhật.
- **Nhầm tham số với dữ liệu** — trong ví dụ hệ số, `w` là thứ được tối ưu, còn `x` được giữ nguyên trong suốt quá trình.
- **Nhầm mã nguồn mở với tính mở lâu dài** — xem được mã chưa đủ. Cần xem ai quản trị dự án và quyết định có minh bạch không.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời vào ghi chú cá nhân:

1. Tôi nên tự cài đặt bằng NumPy trong trường hợp nào, và vì sao?
2. Nếu phải chọn framework cho một dự án, ba điều tôi kiểm tra là gì?
3. `GradientTape` làm gì, và vì sao tôi không cần viết lan truyền ngược?
4. Khi đổi từ Adam sang RMSprop, phần nào của chương trình thay đổi, phần nào giữ nguyên?

## 11. Câu hỏi ôn tập

### Câu 1

Lý do chính khiến người ta chuyển từ tự cài đặt bằng NumPy sang dùng framework học sâu là gì?

A. NumPy không thực hiện được phép nhân ma trận cần cho mạng nơ-ron  
B. Tự viết mọi thứ không còn thực tế khi mô hình phức tạp hoặc rất lớn  
C. Framework tự thu thập và gán nhãn dữ liệu huấn luyện cho người dùng  
D. Framework bảo đảm mô hình không bao giờ gặp vấn đề variance cao  

**Đáp án:** B. **Giải thích:** Với CNN, RNN hay mô hình rất lớn, tự cài đặt từ đầu tốn quá nhiều công. A sai vì NumPy nhân ma trận được. C sai vì dữ liệu vẫn do người làm dự án chuẩn bị. D sai vì framework không loại bỏ được overfitting.

### Câu 2

Trong TensorFlow, `tf.GradientTape()` được dùng để làm gì?

A. Lưu trọng số của mô hình xuống đĩa sau mỗi bước huấn luyện  
B. Chia tập dữ liệu thành các mini-batch trước khi huấn luyện  
C. Ghi lại các phép toán để tự động tính đạo hàm  
D. Tự chọn learning rate phù hợp cho thuật toán tối ưu  

**Đáp án:** C. **Giải thích:** Tape ghi lại phép tính trong lan truyền xuôi để `tape.gradient` tính đạo hàm theo chiều ngược. Các việc lưu trọng số, chia mini-batch và chọn learning rate không thuộc chức năng của nó.

### Câu 3

Những phát biểu nào đúng khi đánh giá một framework học sâu? (chọn nhiều)

A. Khả năng đưa mô hình vào sản phẩm thực tế là một phần của tiêu chí dễ lập trình  
B. Đã công bố mã nguồn thì chắc chắn framework sẽ luôn mở trong tương lai  
C. Tốc độ huấn luyện đáng quan tâm khi làm việc với tập dữ liệu lớn  
D. Cần xem framework có được quản trị minh bạch hay bị một công ty kiểm soát  

**Đáp án:** A, C, D. **Giải thích:** A, C, D ứng với ba tiêu chí dễ lập trình, tốc độ và tính mở. B sai vì một công ty vẫn có thể kiểm soát dự án, rồi hạn chế quyền truy cập hoặc chuyển tính năng sang dịch vụ độc quyền.

### Câu 4

Đúng hay sai: Khi dùng TensorFlow để huấn luyện mạng nơ-ron, người lập trình bắt buộc phải tự viết công thức lan truyền ngược cho từng lớp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Người lập trình chỉ cần định nghĩa cách tính hàm chi phí. TensorFlow tự tính gradient từ các phép toán đã ghi lại.

### Câu 5

Cho $J(w) = w^2 - 10w + 25$, bắt đầu tại $w = 0$. Sau đúng một bước gradient descent thuần với learning rate 0.1, giá trị của $w$ là bao nhiêu?

A. -1  
B. 0.1  
C. 5  
D. 1  

**Đáp án:** D. **Giải thích:** Đạo hàm $2w - 10$ tại 0 bằng -10, nên $w = 0 - 0.1 \times (-10) = 1$. A sai dấu cập nhật. B chỉ lấy đúng learning rate, bỏ qua độ lớn gradient. C là điểm cực tiểu, chưa thể đạt sau một bước này.

### Câu 6

Một chương trình TensorFlow đang dùng Adam trong vòng lặp gồm `GradientTape` và `apply_gradients`. Muốn thử RMSprop, cần thay đổi gì là đủ về mặt mã?

A. Dòng tạo đối tượng optimizer  
B. Công thức của hàm chi phí và đạo hàm của nó  
C. Cách khai báo mọi biến bằng `tf.Variable`  
D. Toàn bộ vòng lặp và lệnh tính gradient  

**Đáp án:** A. **Giải thích:** Chỉ cần tạo `tf.keras.optimizers.RMSprop` thay cho Adam. Hàm chi phí, biến và cách lấy gradient không phụ thuộc vào thuật toán cập nhật. Learning rate có thể cần chỉnh thêm để đạt kết quả tốt.

### Câu 7

Giả sử bạn viết vòng lặp huấn luyện có gọi `tape.gradient` ở mỗi bước nhưng không gọi `apply_gradients` hay lệnh cập nhật nào khác. Tham số sẽ thế nào sau 1000 vòng, và vì sao?

**Đáp án:** Tham số vẫn giữ nguyên giá trị ban đầu, vì `tape.gradient` chỉ tính đạo hàm, còn việc thay đổi biến do `apply_gradients` hoặc một lệnh cập nhật khác thực hiện.

## 12. Tóm tắt kiến thức

- Tự cài đặt bằng NumPy giúp hiểu thuật toán; framework cần thiết khi mô hình phức tạp hoặc rất lớn.
- Chọn framework theo độ dễ lập trình và triển khai, tốc độ chạy, tính mở thực sự, cùng ngôn ngữ và lĩnh vực ứng dụng của bạn.
- Trong TensorFlow, bạn định nghĩa hàm chi phí, còn gradient được tính tự động.
- Một bước tối ưu gồm tính chi phí trong `GradientTape`, gọi `tape.gradient`, rồi `apply_gradients`.
- SGD, RMSprop, Adam có thể thay cho nhau bằng cách đổi dòng tạo optimizer.
- Framework và API thay đổi liên tục, nên kiểm tra phiên bản đang dùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu, phần framework học sâu và TensorFlow.
- Nên tự đọc thêm: tài liệu chính thức của TensorFlow và Keras, hướng dẫn về automatic differentiation, khái niệm computation graph, PyTorch.

## 14. Bài học tiếp theo

[Thực hành: cải thiện một mạng nơ-ron từng bước](./06-thuc-hanh-cai-thien-mot-mang-no-ron-tung-buoc.md). Bài này giúp bạn ghép các kỹ thuật cải thiện mạng đã học vào một quy trình làm việc cụ thể.

<!-- KIEM-TRA: nhận định optimizer của tf.keras trên Keras 3 không còn phương thức minimize dựa trên kiến thức về thư viện, chưa chạy thử trên máy; nên chạy các đoạn mã trên phiên bản TensorFlow dự định dùng. -->
