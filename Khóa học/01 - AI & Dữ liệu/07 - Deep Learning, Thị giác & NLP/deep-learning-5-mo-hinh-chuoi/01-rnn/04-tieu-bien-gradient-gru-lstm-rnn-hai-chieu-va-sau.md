---
id: "dl5--04"
title: "Tiêu biến gradient, GRU, LSTM, RNN hai chiều và sâu"
description: "Sau bài này bạn giải thích được vì sao RNN khó nhớ xa, tính được một bước GRU và LSTM, và chọn được kiến trúc hồi quy hợp với bài toán."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "gru", "lstm", "bidirectional-rnn"]
objectives:
  - "Giải thích nguyên nhân tiêu biến và bùng nổ gradient trong RNN, và áp dụng gradient clipping"
  - "Tính một bước cập nhật ô nhớ của GRU và LSTM từ giá trị các cổng"
  - "So sánh GRU với LSTM về số cổng, số tham số và trường hợp sử dụng"
  - "Xác định khi nào nên dùng RNN hai chiều hoặc RNN sâu, kèm chi phí phải trả"
prerequisites:
  - "Bài trước: Mô hình ngôn ngữ và sinh chuỗi"
assessment: true
---

# Tiêu biến gradient, GRU, LSTM, RNN hai chiều và sâu

> [!SUMMARY] Tóm tắt nhanh
> RNN cơ bản khó nhớ thông tin ở xa vì gradient yếu dần qua nhiều bước thời gian. Bài này trình bày cách khắc phục bằng GRU và LSTM, rồi mở rộng mạng theo hai chiều và theo chiều sâu.

## 1. Tổng quan

Mô hình ngôn ngữ dùng RNN đọc câu từng từ một và mang theo một trạng thái ẩn làm trí nhớ. Với câu dài, trí nhớ đó phai dần, nên mạng quên mất chủ ngữ khi đến động từ. Bài này giải thích nguyên nhân, rồi giới thiệu **GRU** và **LSTM**, hai đơn vị hồi quy có cổng để giữ thông tin lâu hơn. Phần cuối là **RNN hai chiều** và **RNN sâu**, hai cách tăng sức mạnh cho mạng hồi quy và cũng là phần khép lại nội dung mới của module.

## 2. Mục tiêu học tập

- [ ] Giải thích nguyên nhân tiêu biến và bùng nổ gradient, và áp dụng gradient clipping.
- [ ] Tính một bước cập nhật ô nhớ của GRU và LSTM từ giá trị các cổng.
- [ ] So sánh GRU với LSTM về số cổng, số tham số và trường hợp sử dụng.
- [ ] Xác định khi nào nên dùng RNN hai chiều hoặc RNN sâu, kèm chi phí phải trả.

## 3. Kiến thức cần chuẩn bị

Nên đọc trước [Mô hình ngôn ngữ và sinh chuỗi](./03-mo-hinh-ngon-ngu-va-sinh-chuoi.md). Hai ý cần nhớ:

- Trạng thái ẩn của RNN cơ bản: $a^{\langle t\rangle} = g(W_{aa}a^{\langle t-1\rangle} + W_{ax}x^{\langle t\rangle} + b_a)$, trong đó $x^{\langle t\rangle}$ là đầu vào ở bước $t$, $g$ thường là tanh, $W_{aa}, W_{ax}$ là ma trận trọng số và $b_a$ là bias.
- **Backpropagation through time** (lan truyền ngược theo thời gian): lan truyền xuôi đi từ trái sang phải, còn gradient đi ngược từ phải sang trái.

## 4. Thử đoán trước

1. Nhân số 0,9 với chính nó 50 lần thì được một số lớn hay rất nhỏ? Còn số 1,1?
2. Muốn mạng nhớ một thông tin qua 30 từ, bạn sẽ cho nó ghi đè trí nhớ ở mỗi từ hay chỉ ghi khi cần?
3. Đọc đến chữ "Teddy" trong câu "He said, Teddy ...", bạn đã biết đó là tên người hay chưa?

## 5. Kiến thức cốt lõi

### 5.1. Tiêu biến gradient và phụ thuộc dài hạn

Xét câu: "The cat, which already ate a bunch of food that was delicious, ..., was full." Động từ phải là "was" vì chủ ngữ "cat" số ít. Nếu là "cats" thì phải dùng "were". Mô hình cần nhớ số ít hay số nhiều qua cả một mệnh đề dài. Đây là một **long-range dependency** (phụ thuộc dài hạn).

**Vanishing gradient** (tiêu biến gradient) là hiện tượng gradient giảm gần như theo cấp số nhân khi truyền ngược qua nhiều lớp hoặc nhiều bước thời gian. Lỗi ở các bước sau gần như không tác động được đến các bước đầu. Trọng số không học được mối liên hệ xa, nên RNN cơ bản chủ yếu nắm được quan hệ ngắn hạn.

Ví dụ minh họa (tính tay): nếu mỗi bước gradient bị nhân với khoảng 0,9 thì sau 50 bước còn $0{,}9^{50} \approx 0{,}005$. Nếu hệ số là 1,1 thì thành $1{,}1^{50} \approx 117$.

### 5.2. Bùng nổ gradient và gradient clipping

**Exploding gradient** (bùng nổ gradient) là chiều ngược lại: gradient tăng quá nhanh, tham số bị cập nhật những bước khổng lồ, phép tính tràn số và cho ra NaN (Not a Number, không phải một số hợp lệ).

| Tiêu chí | Tiêu biến gradient | Bùng nổ gradient |
|---|---|---|
| Gradient | Giảm dần về gần 0 | Tăng rất lớn |
| Hậu quả | Không học được phụ thuộc dài hạn | Huấn luyện mất ổn định, xuất hiện NaN |
| Dễ phát hiện | Khó, vì chương trình vẫn chạy | Dễ, loss nhảy vọt hoặc thành NaN |
| Cách xử lý chính | GRU, LSTM | Gradient clipping |

**Gradient clipping** (cắt gradient) đặt một ngưỡng tối đa. Nếu độ lớn (chuẩn) của vector gradient $g$ vượt ngưỡng $\tau$, ta co nó lại:

$$g \leftarrow g \cdot \frac{\tau}{\lVert g \rVert}$$

```python
import numpy as np

def clip_by_norm(g, max_norm):
    norm = np.linalg.norm(g)
    if norm > max_norm:
        g = g * (max_norm / norm)
    return g

print(clip_by_norm(np.array([6.0, 8.0]), 5.0))  # tính tay: [3, 4]
```

Vector $(6, 8)$ có chuẩn 10, co về chuẩn 5 thành $(3, 4)$: ngắn hơn nhưng vẫn cùng hướng.

### 5.3. GRU: ô nhớ và hai cổng

**GRU** (Gated Recurrent Unit, đơn vị hồi quy có cổng) thêm **memory cell** (ô nhớ) $c^{\langle t\rangle}$. Với GRU, đầu ra của đơn vị chính là ô nhớ: $a^{\langle t\rangle} = c^{\langle t\rangle}$.

**Gate** (cổng) là một vector có các phần tử nằm giữa 0 và 1 nhờ hàm sigmoid $\sigma$. GRU có hai cổng:

- **Update gate** (cổng cập nhật) $\Gamma_u$: quyết định ghi thông tin mới nhiều hay giữ thông tin cũ.
- **Reset gate** (cổng xóa), còn gọi là **relevance gate** (cổng liên quan) $\Gamma_r$: quyết định trạng thái cũ ảnh hưởng bao nhiêu khi tạo giá trị mới.

$$\Gamma_u = \sigma(W_u[c^{\langle t-1\rangle}, x^{\langle t\rangle}] + b_u)$$

$$\Gamma_r = \sigma(W_r[c^{\langle t-1\rangle}, x^{\langle t\rangle}] + b_r)$$

$$\tilde{c}^{\langle t\rangle} = \tanh(W_c[\Gamma_r * c^{\langle t-1\rangle}, x^{\langle t\rangle}] + b_c)$$

$$c^{\langle t\rangle} = \Gamma_u * \tilde{c}^{\langle t\rangle} + (1 - \Gamma_u) * c^{\langle t-1\rangle}$$

Ký hiệu $[\cdot,\cdot]$ là ghép hai vector, còn $*$ là nhân từng phần tử. $\tilde{c}^{\langle t\rangle}$ là **candidate value** (giá trị ứng viên), nằm trong khoảng từ -1 đến 1 do dùng tanh.

| Giá trị cổng | Ý nghĩa |
|---|---|
| $\Gamma_u \approx 1$ | Thay ô nhớ cũ bằng giá trị ứng viên |
| $\Gamma_u \approx 0$ | Giữ nguyên ô nhớ cũ |
| $\Gamma_r \approx 0$ | Bỏ qua trạng thái cũ khi tạo ứng viên |
| $\Gamma_r \approx 1$ | Dùng toàn bộ trạng thái cũ khi tạo ứng viên |

Mỗi bước gồm bốn việc: tính cổng cập nhật, tính cổng xóa, tạo giá trị ứng viên từ đầu vào mới và phần trạng thái cũ đã chọn lọc, rồi trộn ứng viên với ô nhớ cũ theo $\Gamma_u$.

### 5.4. LSTM: ba cổng

**LSTM** (Long Short-Term Memory, bộ nhớ ngắn hạn dài) cũng có ô nhớ, nhưng dùng ba cổng:

- **Update gate** $\Gamma_u$ (còn gọi là input gate): ghi bao nhiêu giá trị mới.
- **Forget gate** (cổng quên) $\Gamma_f$: giữ bao nhiêu ô nhớ cũ.
- **Output gate** (cổng đầu ra) $\Gamma_o$: đưa bao nhiêu nội dung ô nhớ ra ngoài và sang bước tiếp theo.

$$\tilde{c}^{\langle t\rangle} = \tanh(W_c[a^{\langle t-1\rangle}, x^{\langle t\rangle}] + b_c)$$

$$\Gamma_k = \sigma(W_k[a^{\langle t-1\rangle}, x^{\langle t\rangle}] + b_k), \quad k \in \{u, f, o\}$$

$$c^{\langle t\rangle} = \Gamma_u * \tilde{c}^{\langle t\rangle} + \Gamma_f * c^{\langle t-1\rangle}$$

$$a^{\langle t\rangle} = \Gamma_o * \tanh(c^{\langle t\rangle})$$

Có hai khác biệt lớn so với GRU. Việc ghi mới và việc quên được điều khiển bởi hai cổng độc lập, thay vì cặp $\Gamma_u$ và $1-\Gamma_u$. Ngoài ra $a^{\langle t\rangle}$ không nhất thiết bằng $c^{\langle t\rangle}$.

Một biến thể là **peephole connection** (kết nối nhìn trộm): các cổng được nhìn cả ô nhớ $c^{\langle t-1\rangle}$, ngoài $a^{\langle t-1\rangle}$ và $x^{\langle t\rangle}$.

### 5.5. RNN hai chiều

RNN một chiều, kể cả GRU hay LSTM, chỉ biết quá khứ tại mỗi bước. Trong **Named Entity Recognition** (NER, nhận diện thực thể có tên), hai câu có thể bắt đầu giống hệt nhau: "He said, Teddy bears are on sale" (gấu Teddy) và "He said, Teddy Roosevelt was a great President" (Teddy Roosevelt, cựu tổng thống Mỹ). Muốn biết "Teddy" có phải tên người, phải đọc phần sau.

**Bidirectional RNN** (BRNN, RNN hai chiều) gồm một luồng tiến đọc từ trái sang phải và một luồng lùi đọc từ phải sang trái. Đầu ra ở mỗi bước ghép cả hai trạng thái:

$$\hat{y}^{\langle t\rangle} = g(W_y[\overrightarrow{a}^{\langle t\rangle}, \overleftarrow{a}^{\langle t\rangle}] + b_y)$$

```mermaid
flowchart LR
    X1["x1"] --> F1["Tiến a1"]
    X2["x2"] --> F2["Tiến a2"]
    X3["x3"] --> F3["Tiến a3"]
    X1 --> B1["Lùi a1"]
    X2 --> B2["Lùi a2"]
    X3 --> B3["Lùi a3"]
    F1 --> F2 --> F3
    B3 --> B2 --> B1
    F2 --> Y2["Dự đoán y2"]
    B2 --> Y2
```

Sơ đồ chỉ vẽ đầu ra ở bước 2: nó nhận thông tin từ $x_1, x_2$ qua luồng tiến và từ $x_3, x_2$ qua luồng lùi.

### 5.6. RNN sâu

Mạng nơ-ron thường xếp các lớp ẩn $a^{[1]}, a^{[2]}, a^{[3]}$ rồi mới ra dự đoán. **Deep RNN** (RNN sâu) cũng xếp chồng các lớp hồi quy, và mỗi lớp được trải ra theo thời gian. Ký hiệu $a^{[l]\langle t\rangle}$ là kích hoạt của lớp $l$ tại bước $t$. Lớp 1 có $a^{[1]\langle 1\rangle}, a^{[1]\langle 2\rangle}, a^{[1]\langle 3\rangle}, a^{[1]\langle 4\rangle}$, các lớp sau nằm chồng lên trên.

$$a^{[l]\langle t\rangle} = g(W_a^{[l]}[a^{[l]\langle t-1\rangle}, a^{[l-1]\langle t\rangle}] + b_a^{[l]})$$

với $a^{[0]\langle t\rangle} = x^{\langle t\rangle}$. Chẳng hạn $a^{[2]\langle 3\rangle}$ nhận hai đầu vào: $a^{[1]\langle 3\rangle}$ từ lớp dưới cùng thời điểm, và $a^{[2]\langle 2\rangle}$ từ cùng lớp ở bước trước. Cặp $W_a^{[2]}, b_a^{[2]}$ dùng chung cho mọi bước của lớp 2. Lớp 1 có bộ tham số riêng $W_a^{[1]}, b_a^{[1]}$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với $a^{[2]\langle 3\rangle}$, đầu vào từ lớp dưới là $a^{[1]\langle 3\rangle}$, còn đầu vào theo thời gian là $a^{[2]\langle 2\rangle}$. Tài liệu khóa học ghi hoán đổi hai vai trò này.

## 6. Giải thích chi tiết

### Vì sao gradient tiêu biến

Để đi từ bước $t$ về bước $k$, gradient phải nhân liên tiếp $t-k$ ma trận, mỗi ma trận phụ thuộc vào $W_{aa}$ và đạo hàm của hàm kích hoạt. Đạo hàm của tanh không vượt quá 1 và thường nhỏ hơn 1 nhiều khi nơ-ron bão hòa. Tích của nhiều thừa số nhỏ tiến nhanh về 0. Nếu $W_{aa}$ đủ lớn thì tích lại có thể phình to và gây bùng nổ.

### Vì sao cổng giúp được

Khi $\Gamma_u$ rất gần 0 trong GRU, ta có $c^{\langle t\rangle} \approx c^{\langle t-1\rangle}$. Giá trị được chép gần nguyên vẹn qua nhiều bước, và gradient cũng đi ngược theo đường đó mà ít bị thu nhỏ. Sigmoid cho ra số rất sát 0 khá dễ, chỉ cần đầu vào của nó là số âm lớn. Trong LSTM, vai trò tương tự thuộc về đường $\Gamma_f \approx 1$ và $\Gamma_u \approx 0$.

Cổng không được lập trình sẵn. Mạng tự học $W_u, W_f$ và các tham số khác để biết lúc nào nên ghi, lúc nào nên giữ.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> GRU và LSTM làm giảm mạnh tiêu biến gradient, không loại bỏ hoàn toàn. Chúng cũng không chữa được bùng nổ gradient, nên vẫn thường dùng kèm gradient clipping.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Gradient clipping chỉ giữ nguyên hướng khi co cả vector theo chuẩn. Nếu cắt từng phần tử vào một khoảng cố định, hướng của gradient có thể thay đổi.

### Chọn GRU hay LSTM

| Tiêu chí | GRU | LSTM |
|---|---|---|
| Số cổng | 2: cập nhật, liên quan | 3: cập nhật, quên, đầu ra |
| Đầu ra và ô nhớ | $a = c$ | $a$ có thể khác $c$ |
| Số tham số và tốc độ | Ít hơn, tính nhanh hơn | Nhiều hơn, tính chậm hơn |
| Độ phức tạp | Đơn giản, dễ triển khai | Phức tạp, linh hoạt hơn |
| Khả năng ghi nhớ, theo tài liệu khóa học | Tốt, có thể kém LSTM với chuỗi rất dài | Tốt hơn với chuỗi dài |
| Ứng dụng thường gặp | NLP, âm thanh, chuỗi thời gian | NLP, dịch máy, chuỗi thời gian |

- **Chọn GRU** khi cần tốc độ, ít tài nguyên, muốn xây mô hình lớn, hoặc phụ thuộc dài hạn không quá phức tạp.
- **Chọn LSTM** khi cần nhớ lâu, mối liên hệ xa phức tạp, hoặc độ chính xác quan trọng hơn tốc độ.
- **Chưa chắc chắn:** LSTM là lựa chọn an toàn vì phổ biến và đã được kiểm chứng rộng rãi. GRU ngày càng được ưa chuộng nhờ hiệu quả gần tương đương mà gọn hơn.

Ví dụ minh họa (tính tay): với $n_a = 100$ và $n_x = 50$, mỗi bộ $W, b$ có $100 \times 150 + 100 = 15100$ tham số. RNN cơ bản cần một bộ (15100), GRU ba bộ (45300), LSTM bốn bộ (60400). Con số này chưa gồm lớp đầu ra.

> [!TIP] Mẹo
> Đừng chọn chỉ dựa vào bảng so sánh. Nếu đủ thời gian, hãy huấn luyện cả hai và so trên tập dev, vì không kiến trúc nào thắng trên mọi bài toán.

### Giới hạn của RNN hai chiều

BRNN tận dụng được ngữ cảnh cả câu, nên phổ biến trong NER, **part-of-speech tagging** (gán nhãn từ loại), **dependency parsing** (phân tích cú pháp phụ thuộc), nhận dạng tiếng nói và dịch máy. Có thể thay đơn vị cơ bản bằng GRU hoặc LSTM để vừa nhìn hai phía vừa nhớ xa hơn.

> [!WARNING] Cảnh báo
> BRNN cần toàn bộ chuỗi trước khi dự đoán. Với nhận dạng tiếng nói thời gian thực, hệ thống phải chờ người nói hết câu, nên BRNN thuần không phù hợp. Vì có hai luồng, chi phí tính toán và bộ nhớ cũng xấp xỉ gấp đôi RNN một chiều cùng kích thước.

### Độ sâu trong RNN

Mạng nơ-ron thường có thể sâu tới 100 lớp. Với RNN, 3 lớp hồi quy thường đã là khá sâu, vì mỗi lớp còn trải theo thời gian nên khối lượng tính toán lớn. Kiến trúc hay gặp là khoảng 3 lớp hồi quy nối theo thời gian, sau đó đặt thêm một mạng sâu không nối theo thời gian ở trên mỗi bước để tạo $\hat{y}^{\langle 1\rangle}, \ldots, \hat{y}^{\langle 4\rangle}$. Các lớp có thể là GRU hoặc LSTM, và cũng có thể làm hai chiều. Đổi lại, mô hình rất tốn tài nguyên.

## 7. Ví dụ minh họa

**Tình huống.** Giả sử một GRU có ô nhớ một chiều, dùng để nhớ chủ ngữ số ít (giá trị gần 1). Ban đầu $c^{\langle 0\rangle} = 0$. Các giá trị cổng và ứng viên dưới đây là số giả định để tính tay.

**Bước 1: đọc "cat".** Đây là thông tin quan trọng nên cổng mở: $\Gamma_u = 0{,}99$, $\tilde{c} = 0{,}9$.

$$c^{\langle 1\rangle} = 0{,}99 \times 0{,}9 + 0{,}01 \times 0 = 0{,}891$$

**Bước 2 đến 4: đọc ba từ trong mệnh đề phụ.** Các từ này không đổi số của chủ ngữ, nên cổng gần đóng: $\Gamma_u = 0{,}01$. Ứng viên lần lượt là $-0{,}5$; $0{,}2$; $-0{,}8$.

| Bước | $\tilde{c}$ | Ô nhớ khi $\Gamma_u = 0{,}01$ | Ô nhớ nếu $\Gamma_u = 0{,}5$ |
|---|---|---|---|
| 2 | -0,5 | 0,877 | 0,196 |
| 3 | 0,2 | 0,870 | 0,198 |
| 4 | -0,8 | 0,854 | -0,301 |

**Bước 5: dự đoán động từ.** Với cổng gần đóng, ô nhớ vẫn khoảng 0,854, đủ để chọn "was". Nếu cổng mở một nửa ở mọi từ phụ, ô nhớ đã đổi dấu và thông tin "số ít" bị mất.

**Vì sao kết quả như vậy.** Mỗi bước, phần ô nhớ cũ còn lại là $1 - \Gamma_u$. Giữ 99% mỗi bước thì suy giảm chậm, còn giữ 50% thì sau ba bước chỉ còn một phần tám. Trong mô hình thật, ô nhớ có nhiều chiều, mỗi chiều có cổng riêng, nên có chiều được giữ trong khi chiều khác được cập nhật.

## 8. Thực hành

**Đề bài.** Tính tay với ô nhớ một chiều, $c^{\langle t-1\rangle} = 0{,}8$ và $\tilde{c}^{\langle t\rangle} = -0{,}5$.

- [ ] Tính $c^{\langle t\rangle}$ của GRU khi $\Gamma_u = 0{,}2$.
- [ ] Tính $c^{\langle t\rangle}$ và $a^{\langle t\rangle}$ của LSTM khi $\Gamma_u = 0{,}2$, $\Gamma_f = 0{,}9$, $\Gamma_o = 0{,}5$.
- [ ] Co gradient $g = (-9, 12)$ theo chuẩn với ngưỡng 5.
- [ ] Cắt từng phần tử của $g$ vào khoảng từ -5 đến 5, rồi so hướng với kết quả trên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. GRU: $c = 0{,}2 \times (-0{,}5) + 0{,}8 \times 0{,}8 = 0{,}54$. Phần giữ lại là $1 - \Gamma_u$.
2. LSTM: $c = 0{,}2 \times (-0{,}5) + 0{,}9 \times 0{,}8 = 0{,}62$. Phần giữ lại do $\Gamma_f$ quyết định riêng. Đầu ra $a = 0{,}5 \times \tanh(0{,}62) \approx 0{,}276$, khác với $c$.
3. Chuẩn của $g$ là $\sqrt{81 + 144} = 15$, lớn hơn 5, nên nhân với $5/15$ được $(-3, 4)$.
4. Cắt từng phần tử được $(-5, 5)$. Tỉ lệ hai thành phần đổi từ $-3:4$ thành $-1:1$, tức hướng đã thay đổi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tiêu biến với bùng nổ gradient** — tiêu biến làm mạng âm thầm không học được quan hệ xa, sửa bằng kiến trúc có cổng. Bùng nổ làm loss nhảy vọt hoặc NaN, sửa bằng clipping.
- **Nhầm chiều của cổng cập nhật** — theo công thức ở bài này, $\Gamma_u = 1$ là ghi giá trị mới, $\Gamma_u = 0$ là giữ giá trị cũ. Một số thư viện định nghĩa ngược lại, nên cần đọc tài liệu trước khi diễn giải.
- **Nhầm ô nhớ $c$ với đầu ra $a$ trong LSTM** — GRU có $a = c$, còn LSTM lọc $c$ qua cổng đầu ra mới được $a$.
- **Nhầm luồng lùi của BRNN với lan truyền ngược** — luồng lùi là một phần của lan truyền xuôi, đọc chuỗi từ cuối về đầu. Lan truyền ngược là bước tính gradient cho cả hai luồng.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài:

1. RNN cơ bản quên chủ ngữ trong câu dài vì điều gì?
2. Cổng cập nhật giúp giữ thông tin qua nhiều bước như thế nào?
3. LSTM khác GRU ở đâu, và bạn sẽ chọn cái nào cho một dự án của mình?
4. Khi nào RNN hai chiều có ích, và khi nào không dùng được?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao RNN cơ bản thường khó học phụ thuộc dài hạn?

A. Mỗi bước thời gian dùng một bộ trọng số riêng nên mạng thiếu dữ liệu  
B. Gradient bị nhân lặp qua nhiều bước và có thể nhỏ dần gần bằng 0  
C. Lan truyền xuôi chỉ lưu đầu vào hiện tại và bỏ toàn bộ trạng thái trước  
D. Hàm softmax ở đầu ra giới hạn độ dài câu mà mạng có thể đọc được  

**Đáp án:** B. **Giải thích:** tích của nhiều thừa số nhỏ làm lỗi ở bước sau gần như không tác động đến bước đầu. A sai vì RNN dùng chung trọng số giữa các bước. C sai vì trạng thái ẩn có mang thông tin trước đó. D sai vì softmax không giới hạn độ dài chuỗi.

### Câu 2

Gradient là vector $(12, 16)$. Áp dụng gradient clipping theo chuẩn với ngưỡng 10, kết quả là gì?

A. $(10, 10)$  
B. $(2, 6)$  
C. $(6, 8)$  
D. $(1{,}2;\ 1{,}6)$  

**Đáp án:** C. **Giải thích:** chuẩn là 20, nên nhân vector với $10/20$ được $(6, 8)$. A là cắt từng phần tử, làm đổi hướng. B là trừ 10 khỏi mỗi phần tử. D là chia mỗi phần tử cho 10.

### Câu 3

Trong một GRU, một phần tử của cổng cập nhật $\Gamma_u$ gần bằng 0 ở bước $t$. Phần tử tương ứng của ô nhớ sẽ thế nào?

A. Gần như giữ nguyên giá trị của bước trước  
B. Gần như bị thay bằng giá trị ứng viên mới  
C. Gần như bị đặt về 0 để xóa trí nhớ  
D. Gần bằng trung bình của giá trị cũ và ứng viên  

**Đáp án:** A. **Giải thích:** $c^{\langle t\rangle} = \Gamma_u * \tilde{c}^{\langle t\rangle} + (1-\Gamma_u) * c^{\langle t-1\rangle}$, nên khi $\Gamma_u \approx 0$ chỉ còn giá trị cũ. B ứng với $\Gamma_u \approx 1$. C không suy ra được từ công thức. D ứng với $\Gamma_u \approx 0{,}5$.

### Câu 4

Những phát biểu nào đúng về LSTM? (chọn nhiều)

A. Có ba cổng là cập nhật, quên và đầu ra  
B. Đầu ra $a$ ở mỗi bước luôn bằng đúng ô nhớ $c$  
C. Việc giữ ô nhớ cũ do một cổng riêng điều khiển  
D. Không cần học trọng số cho các cổng vì chúng được đặt sẵn  

**Đáp án:** A, C. **Giải thích:** LSTM có ba cổng, trong đó cổng quên quyết định riêng phần ô nhớ cũ được giữ. B sai vì $a$ được lọc qua cổng đầu ra và tanh. D sai vì trọng số của các cổng được học trong huấn luyện.

### Câu 5

Đúng hay sai: Một RNN hai chiều thuần có thể đưa ra dự đoán cuối cùng cho từ đầu tiên của câu nói ngay khi từ đó vừa được phát ra, trước khi người nói dứt câu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** luồng lùi bắt đầu từ cuối chuỗi, nên mạng phải có toàn bộ chuỗi mới tính được đầu ra, kể cả đầu ra của từ đầu tiên.

### Câu 6

Trong một RNN sâu, kích hoạt $a^{[3]\langle 5\rangle}$ được tính trực tiếp từ hai kích hoạt nào?

A. $a^{[3]\langle 3\rangle}$ và $a^{[2]\langle 4\rangle}$  
B. $a^{[2]\langle 4\rangle}$ và $a^{[1]\langle 5\rangle}$  
C. $a^{[3]\langle 6\rangle}$ và $a^{[4]\langle 5\rangle}$  
D. $a^{[3]\langle 4\rangle}$ và $a^{[2]\langle 5\rangle}$  

**Đáp án:** D. **Giải thích:** một đơn vị nhận trạng thái cùng lớp ở bước trước, $a^{[3]\langle 4\rangle}$, và trạng thái lớp dưới cùng bước, $a^{[2]\langle 5\rangle}$. Các phương án còn lại lấy sai lớp hoặc sai bước thời gian.

### Câu 7

Giả sử một công ty cần gán nhãn tên người trong các hợp đồng đã lưu sẵn đầy đủ, và nhãn của một từ thường phụ thuộc vào cả những từ đứng sau. Lựa chọn nào hợp lý nhất?

A. RNN một chiều đọc từ trái sang, tăng số chiều của trạng thái ẩn  
B. Mạng phân loại từng từ riêng lẻ, không dùng các từ xung quanh  
C. RNN hai chiều dùng đơn vị LSTM, đọc cả hai phía của câu  
D. RNN một chiều nhiều lớp, mỗi lớp vẫn chỉ đọc từ trái sang  

**Đáp án:** C. **Giải thích:** văn bản đã có đầy đủ nên BRNN dùng được, và nó đưa thông tin phía sau vào dự đoán. A và D vẫn không thấy các từ đứng sau dù mạng lớn hơn. B mất hoàn toàn ngữ cảnh.

### Câu 8

Câu hỏi tự luận: vì sao cơ chế cổng giúp GRU nhớ thông tin lâu hơn RNN cơ bản?

**Đáp án:** RNN cơ bản tính lại toàn bộ trạng thái ở mỗi bước, còn GRU có thể đặt cổng cập nhật gần 0 để chép gần nguyên ô nhớ cũ sang bước sau. Đường chép này cũng giúp gradient truyền ngược qua nhiều bước mà ít bị thu nhỏ, nên mạng học được quan hệ xa.

## 12. Tóm tắt kiến thức

- Gradient đi qua nhiều bước thời gian có thể tiêu biến (không học được quan hệ xa) hoặc bùng nổ (NaN). Gradient clipping xử lý bùng nổ.
- GRU có ô nhớ, cổng cập nhật và cổng liên quan, với $a = c$.
- LSTM có ba cổng cập nhật, quên, đầu ra. Ô nhớ và đầu ra tách riêng, peephole cho cổng nhìn thêm ô nhớ.
- GRU gọn và nhanh hơn, LSTM linh hoạt hơn. Cả hai đều giảm tiêu biến gradient.
- BRNN dùng cả quá khứ và tương lai, nhưng cần toàn bộ chuỗi và tốn tài nguyên hơn.
- RNN sâu xếp chồng các lớp hồi quy, mỗi lớp có tham số riêng dùng chung theo thời gian. Khoảng 3 lớp đã là khá sâu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi.
- Nên tự đọc thêm: backpropagation through time, vanishing and exploding gradients, gradient clipping, Gated Recurrent Unit, Long Short-Term Memory, peephole connections, bidirectional recurrent neural networks, stacked recurrent neural networks.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Mạng nơ-ron hồi quy](./05-on-tap-mang-no-ron-hoi-quy.md) để nối các kiến trúc vào ra, mô hình ngôn ngữ và các đơn vị có cổng thành một bức tranh chung trước khi sang word embeddings.
