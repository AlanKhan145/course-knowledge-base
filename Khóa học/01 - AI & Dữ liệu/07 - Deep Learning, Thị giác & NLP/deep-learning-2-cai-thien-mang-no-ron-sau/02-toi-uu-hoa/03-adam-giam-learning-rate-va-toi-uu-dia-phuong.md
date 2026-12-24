---
id: "dl2--07"
title: "Adam, giảm learning rate và tối ưu địa phương"
description: "Sau bài này bạn tự cài được Adam, chọn được lịch giảm learning rate và giải thích được vì sao điểm yên ngựa, vùng bằng phẳng làm việc huấn luyện chậm lại."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "optimization", "adam", "learning-rate-decay"]
objectives:
  - "Vận dụng công thức Adam để tính tay và cài đặt một bước cập nhật tham số"
  - "Giải thích vai trò và giá trị mặc định của từng siêu tham số trong Adam"
  - "So sánh các cách giảm learning rate và tính được giá trị learning rate theo từng epoch"
  - "Phân biệt cực tiểu địa phương, điểm yên ngựa và vùng bằng phẳng"
prerequisites:
  - "Bài trước: Momentum và RMSprop"
assessment: true
---

# Adam, giảm learning rate và tối ưu địa phương

> [!SUMMARY] Tóm tắt nhanh
> Adam ghép Momentum với RMSprop, còn giảm learning rate giúp mô hình bớt dao động khi đã gần đích. Hiểu thêm về điểm yên ngựa và vùng bằng phẳng, bạn sẽ biết vì sao huấn luyện mạng sâu có lúc rất chậm.

## 1. Tổng quan

Mini-batch gradient descent cập nhật tham số nhanh, nhưng đường đi của nó nhiễu và ngoằn ngoèo. Momentum làm mượt hướng đi, còn RMSprop điều chỉnh độ dài bước theo từng tham số. Bài này ghép hai ý đó thành thuật toán Adam. Sau đó bạn học cách giảm dần learning rate trong lúc huấn luyện. Cuối cùng là câu hỏi: gradient descent có hay bị kẹt ở cực tiểu địa phương không?

## 2. Mục tiêu học tập

- [ ] Vận dụng công thức Adam để tính tay và cài đặt một bước cập nhật tham số.
- [ ] Giải thích vai trò và giá trị mặc định của từng siêu tham số trong Adam.
- [ ] So sánh các cách giảm learning rate và tính được giá trị learning rate theo từng epoch.
- [ ] Phân biệt cực tiểu địa phương, điểm yên ngựa và vùng bằng phẳng.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Momentum và RMSprop](./02-momentum-va-rmsprop.md). Hai ý cần nhớ:

- **Trung bình trọng số mũ**: giá trị mới bằng $\beta$ lần giá trị cũ cộng $(1-\beta)$ lần số liệu vừa đến.
- **Hiệu chỉnh độ chệch**: chia trung bình cho $1-\beta^t$ để các giá trị đầu tiên không bị kéo về 0.

## 4. Thử đoán trước

1. Nếu đã có Momentum và RMSprop, ghép chúng lại thì mỗi tham số cần lưu thêm những đại lượng nào?
2. Khi đã đến gần cực tiểu mà bước đi vẫn dài như lúc đầu, chuyện gì sẽ xảy ra?
3. Một điểm có gradient bằng 0 thì có chắc là đáy của một "thung lũng" không?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao Adam được chọn

Rất nhiều thuật toán tối ưu đã được đề xuất cho học sâu. Không ít thuật toán chỉ chạy tốt trên một số bài toán, và không tổng quát cho mọi loại mạng nơ-ron. Vì vậy cộng đồng học sâu từng khá hoài nghi trước mỗi thuật toán mới. Gradient descent có momentum đã chứng tỏ hiệu quả, và có vẻ khó tìm ra cách nào tốt hơn hẳn.

RMSprop và Adam là hai trường hợp vượt qua được sự hoài nghi đó, vì chúng hoạt động tốt trên nhiều kiến trúc mạng khác nhau. **Adam** là viết tắt của **Adaptive Moment Estimation** (ước lượng moment thích nghi). Nó kết hợp Momentum và RMSprop:

- **Moment bậc một** $V$: trung bình trọng số mũ của đạo hàm, điều khiển bởi $\beta_1$. Đây là phần Momentum.
- **Moment bậc hai** $S$: trung bình trọng số mũ của bình phương đạo hàm, điều khiển bởi $\beta_2$. Đây là phần RMSprop.

### 5.2. Các bước của Adam

Khởi tạo $V_{dW}=0$, $S_{dW}=0$, $V_{db}=0$, $S_{db}=0$. Ở lần cập nhật thứ $t$, tính $dW$, $db$ trên mini-batch hiện tại rồi làm tiếp như sau.

Phần Momentum:

$$V_{dW}=\beta_1 V_{dW}+(1-\beta_1)\,dW,\qquad V_{db}=\beta_1 V_{db}+(1-\beta_1)\,db$$

Phần RMSprop, bình phương tính theo từng phần tử:

$$S_{dW}=\beta_2 S_{dW}+(1-\beta_2)\,dW^2,\qquad S_{db}=\beta_2 S_{db}+(1-\beta_2)\,db^2$$

Hiệu chỉnh độ chệch cho cả bốn đại lượng:

$$V^{corr}_{dW}=\frac{V_{dW}}{1-\beta_1^t},\quad V^{corr}_{db}=\frac{V_{db}}{1-\beta_1^t},\quad S^{corr}_{dW}=\frac{S_{dW}}{1-\beta_2^t},\quad S^{corr}_{db}=\frac{S_{db}}{1-\beta_2^t}$$

Cập nhật tham số:

$$W=W-\alpha\,\frac{V^{corr}_{dW}}{\sqrt{S^{corr}_{dW}}+\varepsilon},\qquad b=b-\alpha\,\frac{V^{corr}_{db}}{\sqrt{S^{corr}_{db}}+\varepsilon}$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức cập nhật trong tài liệu khóa học dùng $V$, $S$ chưa hiệu chỉnh và đặt $\varepsilon$ bên trong căn. Dạng chuẩn của Adam dùng $V^{corr}$, $S^{corr}$ và cộng $\varepsilon$ bên ngoài căn như trên.

```mermaid
flowchart LR
    A["Mini-batch t"] --> B["Tính dW và db"]
    B --> C["Cập nhật V theo beta 1"]
    B --> D["Cập nhật S theo beta 2"]
    C --> E["Hiệu chỉnh độ chệch"]
    D --> E
    E --> F["Cập nhật W và b"]
    F --> A
```

### 5.3. Siêu tham số của Adam

| Siêu tham số | Vai trò | Giá trị mặc định | Có cần tinh chỉnh? |
|---|---|---|---|
| $\alpha$ | Learning rate, quyết định cỡ bước | Không có giá trị chung cho mọi bài | Cần, phải thử nhiều giá trị |
| $\beta_1$ | Trung bình của đạo hàm | 0.9 | Thường không |
| $\beta_2$ | Trung bình của bình phương đạo hàm | 0.999 | Thường không |
| $\varepsilon$ | Tránh chia cho 0 | $10^{-8}$ | Gần như không, ít ảnh hưởng |

Cách làm thực tế: giữ mặc định cho $\beta_1$, $\beta_2$, $\varepsilon$, rồi thử nhiều giá trị $\alpha$ để chọn giá trị tốt nhất. Nhờ vậy Adam thường giúp huấn luyện nhanh và hiệu quả hơn, rút ngắn thời gian, có thể cải thiện độ chính xác, kể cả trên các bài toán phức tạp.

### 5.4. Epoch và giảm learning rate

Một **epoch** là một lượt đi qua toàn bộ tập huấn luyện, trong đó mọi mẫu đều được dùng để cập nhật trọng số. Với mini-batch, một epoch gồm nhiều **iteration** (lần cập nhật). Số epoch là một lựa chọn quan trọng khi điều khiển quá trình huấn luyện.

**Learning rate decay** (giảm dần learning rate) là việc hạ $\alpha$ trong suốt quá trình huấn luyện. Mục đích là để mô hình tiến đến một điểm cực tiểu chính xác hơn, không "lang thang" khi đã gần tới nơi.

Giả sử bạn dùng mini-batch 64 hoặc 128 mẫu. Mỗi mini-batch cho một gradient hơi khác nhau, nên đường đi bị nhiễu. Nếu $\alpha$ giữ nguyên, thuật toán đến gần cực tiểu rồi cứ quanh quẩn trong một vùng rộng mà không hội tụ hẳn. Nếu $\alpha$ nhỏ dần:

- Giai đoạn đầu, $\alpha$ còn lớn, mô hình học nhanh.
- Giai đoạn sau, $\alpha$ nhỏ, bước đi ngắn lại, thuật toán chỉ dao động trong một vùng hẹp quanh cực tiểu và ít nhảy vượt qua nó.

### 5.5. Các lịch giảm learning rate

Công thức cơ bản, với $\alpha_0$ là learning rate ban đầu:

$$\alpha=\frac{1}{1+\text{decay\_rate}\times\text{epoch}}\;\alpha_0$$

**Decay rate** (hệ số suy giảm) càng lớn thì $\alpha$ giảm càng nhanh. Theo ví dụ của tài liệu khóa học, $\alpha_0=0.2$ và decay rate bằng 1:

| Epoch | Phép tính | $\alpha$ |
|---|---|---|
| 1 | $0.2/(1+1)$ | 0.1 |
| 2 | $0.2/(1+2)$ | khoảng 0.067 |
| 3 | $0.2/(1+3)$ | 0.05 |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi epoch 2 là 0.13 và epoch 3 là 0.14. Thay số vào công thức cho kết quả khoảng 0.067 và 0.05. Learning rate phải giảm dần, không tăng lại.

Ngoài công thức trên còn các lựa chọn sau, trong đó $k$ là hằng số bạn chọn:

| Cách giảm | Công thức | Đặc điểm |
|---|---|---|
| Nghịch đảo theo epoch | $\alpha_0/(1+\text{decay\_rate}\times\text{epoch})$ | Giảm nhanh lúc đầu, chậm dần về sau |
| **Exponential decay** (giảm theo hàm mũ) | $0.95^{\text{epoch}}\,\alpha_0$ | Mỗi epoch còn 95% của epoch trước |
| Theo căn của epoch | $\dfrac{k}{\sqrt{\text{epoch}}}\,\alpha_0$ | Giảm thoải hơn |
| Theo căn của số mini-batch | $\dfrac{k}{\sqrt{t}}\,\alpha_0$ | $t$ đếm mini-batch, giảm sau từng lần cập nhật |
| **Staircase decay** (giảm theo bậc thang) | Giảm một nửa sau mỗi số bước định trước | $\alpha$ giữ nguyên trong mỗi bậc |

### 5.6. Giảm learning rate thủ công

**Manual decay** nghĩa là bạn tự theo dõi quá trình huấn luyện trong thời gian dài và tự hạ $\alpha$. Khi thấy việc học chậm lại rõ rệt, chẳng hạn loss gần như không giảm nữa, bạn giảm $\alpha$ để mô hình hội tụ tốt hơn.

Cách này hợp khi bạn chỉ huấn luyện một mô hình và mỗi lần chạy mất nhiều giờ hoặc nhiều ngày. Hạn chế là phải giám sát liên tục. Nó không phù hợp khi huấn luyện nhiều mô hình cùng lúc hoặc cần chạy tự động.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết là hạ $\alpha$ khi "tốc độ học đã giảm đáng kể". Ở đây cần hiểu là tiến độ học đã chậm lại, không phải bản thân giá trị $\alpha$ đã giảm.

### 5.7. Cực tiểu địa phương, điểm yên ngựa, vùng bằng phẳng

Khi vẽ hàm mất mát theo hai tham số, ta dễ tạo ra một bề mặt đầy hố nhỏ. Những hình như vậy tạo nên trực giác rằng gradient descent rất dễ kẹt ở **cực tiểu địa phương** (local optimum: thấp nhất so với xung quanh, chưa chắc thấp nhất toàn cục). Trực giác này không còn đúng trong không gian rất nhiều chiều.

Gradient bằng 0 chưa có nghĩa là cực tiểu. Trong mạng nơ-ron lớn, phần lớn các điểm như vậy là **saddle point** (điểm yên ngựa): gradient bằng 0, nhưng mặt cong lên theo hướng này và cong xuống theo hướng khác, giống yên ngựa.

Ví dụ minh họa: $f(x,y)=x^2-y^2$ có gradient bằng 0 tại $(0,0)$. Đi theo trục $x$ thì $f$ tăng, đi theo trục $y$ thì $f$ giảm.

**Plateau** (vùng bằng phẳng) là vùng rộng nơi gradient gần bằng 0 trên một quãng dài.

| Địa hình | Gradient | Hình dạng | Ảnh hưởng |
|---|---|---|---|
| Cực tiểu địa phương | Bằng 0 | Cong lên theo mọi hướng | Có thể giữ chân thuật toán |
| Điểm yên ngựa | Bằng 0 | Có hướng lên, có hướng xuống | Chậm quanh đó, vẫn còn lối đi xuống |
| Vùng bằng phẳng | Gần bằng 0 | Gần như phẳng trên diện rộng | Học rất chậm trong thời gian dài |

### 5.8. Góc nhìn ứng dụng từ Yuanqing Lin

Khóa học có phần phỏng vấn Yuanqing Lin về ứng dụng học sâu. Công nghệ này đã được dùng trong công cụ tìm kiếm, nhận diện khuôn mặt, giám sát an ninh và thương mại điện tử.

AI phát triển theo một **vòng lặp tích cực**: dữ liệu giúp sản phẩm tốt hơn, sản phẩm tốt hơn thu hút người dùng, người dùng lại tạo thêm dữ liệu.

```mermaid
flowchart TD
    A["Thu thập dữ liệu ban đầu"] --> B["Xây dựng thuật toán"]
    B --> C["Phát triển sản phẩm ban đầu"]
    C --> D["Thu thập thêm dữ liệu từ người dùng"]
    D --> E["Cải thiện thuật toán"]
    E --> F["Nâng cấp sản phẩm"]
    F --> G["Thu hút thêm người dùng"]
    G --> D
```

Các framework mã nguồn mở được nhắc đến là TensorFlow, Caffe (Caffe2) và PaddlePaddle, một framework phát triển tại Trung Quốc. Caffe2 về sau đã được gộp vào PyTorch.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tên "Pelo Pelo" trong tài liệu khóa học là do ghi sai. Tên đúng là PaddlePaddle.

## 6. Giải thích chi tiết

**Vì sao ghép hai ý lại có lợi?** $V$ trả lời câu hỏi "nên đi hướng nào", vì nó triệt bớt các dao động trái chiều giữa những mini-batch. $\sqrt{S}$ trả lời "tham số này đang có gradient lớn cỡ nào". Chia cho nó làm tham số dao động mạnh bước ngắn lại, tham số có gradient nhỏ bước tương đối dài hơn.

**Vì sao cần hiệu chỉnh độ chệch?** $V$ và $S$ bắt đầu từ 0 nên những giá trị đầu nhỏ hơn thực tế. Với $\beta_2=0.999$, ở bước đầu $S$ chỉ bằng một phần nghìn của $dW^2$. Khi $t$ lớn, $\beta_1^t$ và $\beta_2^t$ tiến về 0, phép hiệu chỉnh gần như không còn tác dụng. Lưu ý $t$ đếm số lần cập nhật, không đếm epoch.

> [!WARNING] Adam không bỏ được alpha
> Adam tự điều chỉnh cỡ bước giữa các tham số, nhưng cỡ bước chung vẫn do $\alpha$ quyết định. $\alpha$ quá lớn vẫn làm loss tăng vọt, quá nhỏ vẫn làm mô hình học rất chậm.

**Khi nào cần giảm learning rate?** Dấu hiệu thường gặp là loss giảm tốt lúc đầu, sau đó dao động quanh một mức mà không xuống thêm. Giới hạn: giảm quá nhanh thì $\alpha$ gần bằng 0 khi mô hình còn xa đích, và việc học gần như dừng lại. Giảm learning rate cũng không bảo đảm đạt cực tiểu toàn cục. Decay rate là thêm một siêu tham số, nên trước hết hãy tìm được một $\alpha$ cố định chạy ổn.

> [!TIP] Thử lịch đơn giản trước
> Chạy với $\alpha$ cố định, vẽ loss theo epoch, rồi mới thêm lịch giảm. So hai đường loss để biết lịch đó có giúp ích không.

**Vì sao điểm yên ngựa phổ biến hơn cực tiểu địa phương?** Để là cực tiểu địa phương, mặt mất mát phải cong lên theo mọi hướng. Giả sử ở một điểm có gradient bằng 0, mỗi hướng cong lên hay cong xuống với khả năng như nhau và độc lập. Với 20.000 chiều, khả năng tất cả cùng cong lên chỉ khoảng $2^{-20000}$. Đây là lập luận trực giác dựa trên giả định đơn giản hóa, không phải phép đo trên một mạng cụ thể. Ý chính là có một hướng đi xuống thì dễ hơn nhiều so với không có hướng nào.

**Vấn đề thật sự là vùng bằng phẳng.** Gradient gần 0 nên mỗi bước rất ngắn, thuật toán có thể mất rất lâu mới ra khỏi vùng đó. Nhiễu ngẫu nhiên, chẳng hạn từ việc chia mini-batch, có thể đẩy nó lệch sang hướng đi xuống. Momentum, RMSprop và đặc biệt là Adam giúp đi qua nhanh hơn: chúng tích lũy hướng đi hoặc phóng to bước ở những chiều có gradient nhỏ.

> [!NOTE] Trực giác có giới hạn
> Nhận định "ít khi kẹt ở cực tiểu địa phương xấu" áp dụng cho mạng đủ lớn, có rất nhiều tham số. Nó không phải định lý đúng cho mọi mô hình.

## 7. Ví dụ minh họa

Giả sử có một tham số $w=1.0$, $\alpha=0.1$, $\beta_1=0.9$, $\beta_2=0.999$, $\varepsilon=10^{-8}$. Hai mini-batch đầu cho đạo hàm lần lượt là 4 và 2. Các số dưới đây được tính tay.

**Bước 1** ($t=1$, $dw=4$):

1. $V=0.1\times4=0.4$ và $S=0.001\times16=0.016$.
2. $V^{corr}=0.4/0.1=4$ và $S^{corr}=0.016/0.001=16$. Phép hiệu chỉnh trả lại đúng cỡ của đạo hàm đầu tiên.
3. $w=1.0-0.1\times 4/(\sqrt{16}+\varepsilon)\approx 0.9$.

**Bước 2** ($t=2$, $dw=2$):

1. $V=0.9\times0.4+0.1\times2=0.56$.
2. $S=0.999\times0.016+0.001\times4=0.019984$.
3. $V^{corr}=0.56/(1-0.9^2)\approx2.947$ và $S^{corr}=0.019984/(1-0.999^2)\approx9.997$.
4. $w\approx0.9-0.1\times2.947/3.162\approx0.807$.

Đạo hàm giảm một nửa, nhưng bước đi chỉ giảm từ 0.1 xuống khoảng 0.093. Lý do là $V$ còn nhớ hướng cũ, và phép chia cho $\sqrt{S^{corr}}$ giữ cỡ bước khá ổn định.

Nếu bỏ hiệu chỉnh ở bước 1, bước đi là $0.1\times0.4/\sqrt{0.016}\approx0.316$, dài hơn khoảng ba lần. Nguyên nhân là $S$ bị co về 0 mạnh hơn $V$.

Đoạn mã sau thực hiện đúng phép tính trên:

```python
import numpy as np

def adam_step(w, dw, v, s, t, alpha=0.1,
              beta1=0.9, beta2=0.999, eps=1e-8):
    v = beta1 * v + (1 - beta1) * dw
    s = beta2 * s + (1 - beta2) * dw ** 2
    v_corr = v / (1 - beta1 ** t)
    s_corr = s / (1 - beta2 ** t)
    w = w - alpha * v_corr / (np.sqrt(s_corr) + eps)
    return w, v, s

w, v, s = 1.0, 0.0, 0.0
for t, dw in enumerate([4.0, 2.0], start=1):
    w, v, s = adam_step(w, dw, v, s, t)
    print(t, w)
```

## 8. Thực hành

**Đề bài.** Làm trên giấy trước, sau đó viết mã kiểm tra.

1. Cho $\alpha_0=0.4$ và decay rate bằng 0.5. Dùng công thức nghịch đảo theo epoch, tính $\alpha$ tại epoch 1, 2 và 4.
2. Cũng với $\alpha_0=0.4$, dùng exponential decay cơ số 0.95 để tính $\alpha$ tại epoch 2.
3. Cho $w=2$, $dw=-3$, $\alpha=0.01$, các siêu tham số còn lại mặc định. Tính $w$ sau bước Adam đầu tiên.

- [ ] Tôi tính được ba giá trị $\alpha$ ở câu 1.
- [ ] Tôi tính được $\alpha$ ở câu 2 và so được với câu 1.
- [ ] Tôi viết đủ $V$, $S$, $V^{corr}$, $S^{corr}$ ở câu 3.
- [ ] Tôi giải thích được vì sao $w$ tăng thay vì giảm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Câu 1: epoch 1 cho $0.4/1.5\approx0.267$. Epoch 2 cho $0.4/2=0.2$. Epoch 4 cho $0.4/3\approx0.133$.

Câu 2: $0.95^2\times0.4=0.9025\times0.4=0.361$. Ở cùng epoch 2, lịch này giảm chậm hơn nhiều so với lịch ở câu 1.

Câu 3: $V=-0.3$, $S=0.009$, $V^{corr}=-3$, $S^{corr}=9$. Vậy $w=2-0.01\times(-3)/(3+10^{-8})\approx2.01$. Đạo hàm âm nghĩa là tăng $w$ sẽ làm loss giảm, nên $w$ tăng.

```python
alpha0 = 0.4
for epoch in [1, 2, 4]:
    print(epoch, alpha0 / (1 + 0.5 * epoch))
print(0.95 ** 2 * alpha0)

dw, t = -3.0, 1
v_corr = (0.1 * dw) / (1 - 0.9 ** t)
s_corr = (0.001 * dw ** 2) / (1 - 0.999 ** t)
print(2.0 - 0.01 * v_corr / (s_corr ** 0.5 + 1e-8))
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm $t$ của hiệu chỉnh độ chệch với số epoch** — $t$ tăng 1 sau mỗi mini-batch và không đặt lại khi sang epoch mới.
- **Nhầm $V^{corr}$ với giá trị cần lưu cho bước sau** — bước sau tiếp tục cộng dồn từ $V$, $S$ chưa hiệu chỉnh. Giá trị đã hiệu chỉnh chỉ dùng để cập nhật tham số.
- **Nhầm iteration với epoch khi giảm learning rate** — công thức theo epoch chỉ đổi $\alpha$ sau một lượt qua dữ liệu. Nếu đưa số mini-batch vào đó, $\alpha$ sẽ tụt rất nhanh.
- **Nhầm mọi điểm gradient bằng 0 với cực tiểu** — phải xét mặt cong theo các hướng. Có hướng đi xuống thì đó là điểm yên ngựa hoặc cực đại, không phải cực tiểu.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Adam lấy gì từ Momentum và lấy gì từ RMSprop?
2. Nếu chỉ được tinh chỉnh một siêu tham số của Adam, tôi chọn cái nào và vì sao?
3. Vì sao learning rate lớn có ích lúc đầu nhưng gây khó ở cuối quá trình huấn luyện?
4. Tôi sẽ giải thích điểm yên ngựa cho một người chưa học giải tích bằng hình ảnh nào?

## 11. Câu hỏi ôn tập

### Câu 1

Adam được tạo thành chủ yếu bằng cách kết hợp hai ý tưởng nào?

A. Dropout để giảm overfitting và chính quy hóa L2 để thu nhỏ trọng số  
B. Momentum lấy trung bình đạo hàm và RMSprop lấy trung bình bình phương  
C. Batch gradient descent trên toàn bộ dữ liệu và chuẩn hóa đầu vào  
D. Khởi tạo trọng số ngẫu nhiên và kiểm tra gradient bằng sai phân số  

**Đáp án:** B. **Giải thích:** Adam giữ $V$ như Momentum và $S$ như RMSprop. A là các kỹ thuật chính quy hóa, C là cách dùng dữ liệu và tiền xử lý, D là khởi tạo và gỡ lỗi.

### Câu 2

Learning rate được tính bằng $\alpha=\alpha_0/(1+\text{decay\_rate}\times\text{epoch})$ với $\alpha_0=0.2$ và decay rate bằng 1. Tại epoch 3, $\alpha$ bằng bao nhiêu?

A. 0.14  
B. 0.067  
C. 0.05  
D. 0.1  

**Đáp án:** C. **Giải thích:** $0.2/(1+3)=0.05$. B là giá trị tại epoch 2, D là giá trị tại epoch 1, còn A không khớp với công thức.

### Câu 3

Khi dùng Adam cho một bài toán mới, siêu tham số nào thường cần được thử nhiều giá trị nhất?

A. Learning rate $\alpha$  
B. Hệ số $\beta_1$ của moment bậc một  
C. Hệ số $\beta_2$ của moment bậc hai  
D. Hằng số $\varepsilon$ ở mẫu số  

**Đáp án:** A. **Giải thích:** $\alpha$ phụ thuộc nhiều vào bài toán nên phải tinh chỉnh. $\beta_1=0.9$, $\beta_2=0.999$ và $\varepsilon=10^{-8}$ thường được giữ mặc định.

### Câu 4

Những nhận định nào đúng về địa hình của hàm mất mát? (chọn nhiều)

A. Tại điểm yên ngựa, gradient bằng 0 nhưng vẫn có hướng làm loss giảm  
B. Mọi điểm có gradient bằng 0 đều là điểm thấp nhất toàn cục  
C. Trên vùng bằng phẳng, gradient gần 0 khiến việc học diễn ra chậm  
D. Hình vẽ hai tham số phản ánh đầy đủ địa hình của mạng rất nhiều tham số  

**Đáp án:** A, C. **Giải thích:** điểm yên ngựa cong xuống theo một số hướng, còn vùng bằng phẳng làm bước cập nhật rất ngắn. B sai vì gradient bằng 0 có thể là cực tiểu địa phương, cực đại hoặc điểm yên ngựa. D sai vì trực giác ít chiều không chuyển thẳng sang không gian nhiều chiều.

### Câu 5

Đúng hay sai: Trong mạng nơ-ron có rất nhiều tham số, phần lớn các điểm có gradient bằng 0 là cực tiểu địa phương.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** để là cực tiểu địa phương, mặt mất mát phải cong lên theo mọi hướng, điều rất khó xảy ra khi số chiều lớn. Phần lớn các điểm như vậy là điểm yên ngựa.

### Câu 6

Trường hợp nào phù hợp nhất để giảm learning rate thủ công?

A. Hàng trăm mô hình được huấn luyện song song để dò siêu tham số  
B. Quy trình tự động huấn luyện lại mô hình vào ban đêm, không người theo dõi  
C. Nhiều mô hình nhỏ, mỗi mô hình huấn luyện xong chỉ sau vài giây  
D. Một mô hình duy nhất chạy nhiều ngày, có người theo dõi đường loss  

**Đáp án:** D. **Giải thích:** giảm thủ công cần người quan sát và can thiệp, nên hợp với một mô hình chạy lâu. A, B, C đều cần lịch giảm tự động vì số lượng lớn, không có người trực hoặc chạy quá nhanh.

### Câu 7

Giả sử nhóm của Lan huấn luyện mạng bằng mini-batch gradient descent. Loss giảm tốt lúc đầu, rồi dao động quanh một mức và không xuống thêm. Thử nghiệm hợp lý nhất tiếp theo là gì?

A. Tăng dần learning rate sau mỗi epoch để các bước đi dài hơn  
B. Thêm lịch giảm dần learning rate rồi so sánh hai đường loss  
C. Đặt learning rate về 0 ngay khi loss bắt đầu dao động  
D. Kết luận mô hình đã đạt cực tiểu toàn cục và dừng mọi thử nghiệm  

**Đáp án:** B. **Giải thích:** dao động quanh một mức là dấu hiệu bước đi có thể quá dài so với vùng gần cực tiểu. A thường làm dao động mạnh hơn, C làm mô hình ngừng học, D không có căn cứ.

### Câu 8

Câu hỏi tự luận: vì sao Adam cần hiệu chỉnh độ chệch, và tác dụng này thay đổi thế nào khi số lần cập nhật $t$ tăng lên?

**Đáp án:** Vì $V$ và $S$ được khởi tạo bằng 0 nên ở những bước đầu chúng bị lệch về 0, và phép chia cho $1-\beta_1^t$, $1-\beta_2^t$ bù lại độ lệch đó. Khi $t$ lớn, hai mẫu số này tiến về 1 nên việc hiệu chỉnh gần như không còn tác dụng.

## 12. Tóm tắt kiến thức

- Adam kết hợp moment bậc một (Momentum) với moment bậc hai (RMSprop), có hiệu chỉnh độ chệch.
- Mặc định: $\beta_1=0.9$, $\beta_2=0.999$, $\varepsilon=10^{-8}$; thứ cần tinh chỉnh chủ yếu là $\alpha$.
- Giảm learning rate cho phép bước dài lúc đầu và bước ngắn khi đã gần cực tiểu.
- Có thể giảm theo nghịch đảo epoch, hàm mũ, căn bậc hai, bậc thang hoặc giảm thủ công.
- Trong không gian nhiều chiều, điểm yên ngựa phổ biến hơn cực tiểu địa phương; vùng bằng phẳng là thứ làm việc học chậm lại.
- Sản phẩm AI có thể tốt lên theo vòng lặp giữa dữ liệu, thuật toán và người dùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu, phần thuật toán tối ưu.
- Nên đọc thêm: bài báo "Adam: A Method for Stochastic Optimization"; các khái niệm learning rate schedule, saddle point, stochastic gradient descent.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Thuật toán tối ưu](./04-on-tap-thuat-toan-toi-uu.md). Bài ôn giúp bạn đặt mini-batch, Momentum, RMSprop, Adam và giảm learning rate cạnh nhau để biết khi nào dùng cái nào.
