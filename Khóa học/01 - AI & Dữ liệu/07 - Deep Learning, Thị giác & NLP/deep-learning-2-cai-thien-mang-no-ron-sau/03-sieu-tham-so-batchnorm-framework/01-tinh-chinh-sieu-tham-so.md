---
id: "dl2--09"
title: "Tinh chỉnh siêu tham số"
description: "Sau bài này, bạn biết ưu tiên siêu tham số nào, lấy mẫu đúng thang đo và tổ chức việc tìm kiếm phù hợp với tài nguyên tính toán."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "hyperparameter-tuning", "random-search", "log-scale"]
objectives:
  - "Xếp được các siêu tham số theo mức ưu tiên tinh chỉnh"
  - "So sánh được tìm kiếm theo lưới, lấy mẫu ngẫu nhiên và chiến lược từ thô đến tinh"
  - "Vận dụng thang logarit để lấy mẫu learning rate và beta"
  - "Lựa chọn được giữa cách chăm một mô hình và cách huấn luyện nhiều mô hình song song"
prerequisites:
  - "Ôn tập: Thuật toán tối ưu"
assessment: true
---

# Tinh chỉnh siêu tham số

> [!SUMMARY] Tóm tắt nhanh
> Mạng nơ-ron sâu có nhiều siêu tham số, và thử mọi tổ hợp là quá tốn kém. Bài này chỉ cách chọn việc đáng làm trước, lấy mẫu đúng thang đo và dùng tài nguyên tính toán hợp lý.

## 1. Tổng quan

**Hyperparameter** (siêu tham số) là những giá trị bạn đặt trước khi huấn luyện, ví dụ learning rate hay số lớp. Mạng không tự học ra chúng như học trọng số $W^{[l]}$ và $b^{[l]}$. Cùng một kiến trúc và dữ liệu, chọn siêu tham số tốt hay dở có thể quyết định mô hình học được hay không. Sau khi đã biết các thuật toán tối ưu, bước tiếp theo là tìm giá trị phù hợp cho chúng một cách có hệ thống.

## 2. Mục tiêu học tập

- [ ] Xếp được các siêu tham số theo mức ưu tiên tinh chỉnh.
- [ ] So sánh được tìm kiếm theo lưới, lấy mẫu ngẫu nhiên và chiến lược từ thô đến tinh.
- [ ] Vận dụng được thang logarit để lấy mẫu learning rate và $\beta$.
- [ ] Lựa chọn được giữa cách chăm một mô hình và cách huấn luyện nhiều mô hình song song.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Thuật toán tối ưu](../02-toi-uu-hoa/04-on-tap-thuat-toan-toi-uu.md).

Hai khái niệm cần nhớ:

- **Learning rate** $\alpha$ là độ lớn của bước cập nhật, ví dụ $W := W - \alpha \, dW$.
- **Momentum** và **Adam** dùng trung bình trọng số mũ. Hệ số $\beta$ càng gần 1 thì trung bình càng "nhớ lâu", tương đương khoảng $1/(1-\beta)$ bước gần nhất.

## 4. Thử đoán trước

1. Bạn chỉ có đủ máy để thử 25 cấu hình gồm hai siêu tham số. Nên chia thành lưới 5 × 5 hay chọn ngẫu nhiên 25 điểm?
2. Nếu chọn $\alpha$ ngẫu nhiên đều trong đoạn từ 0,0001 đến 1, bao nhiêu phần trăm số lần thử rơi vào khoảng từ 0,1 đến 1?
3. Siêu tham số đã chọn tốt năm nay có chắc vẫn tốt sau vài tháng không?

## 5. Kiến thức cốt lõi

### 5.1. Những siêu tham số cần tinh chỉnh

| Siêu tham số | Vai trò |
|---|---|
| Learning rate $\alpha$ | Quyết định trọng số thay đổi nhanh hay chậm ở mỗi bước |
| $\beta$ của momentum | Làm mượt hướng cập nhật, giảm dao động |
| $\beta_1$ của Adam | Hệ số trung bình trọng số mũ của gradient |
| $\beta_2$ của Adam | Hệ số trung bình trọng số mũ của bình phương gradient |
| $\varepsilon$ của Adam | Tránh chia cho 0 khi cập nhật |
| Số lớp $L$ và số đơn vị ẩn $n^{[l]}$ | Quyết định cấu trúc, khả năng biểu diễn và độ phức tạp của mạng |
| **Learning rate decay** (giảm dần learning rate) | Giảm $\alpha$ trong lúc huấn luyện để mô hình hội tụ tốt hơn |
| **Mini-batch size** | Số mẫu dùng cho mỗi bước cập nhật |

### 5.2. Không phải siêu tham số nào cũng quan trọng như nhau

| Mức ưu tiên | Siêu tham số | Cách xử lý thường gặp |
|---|---|---|
| Cao nhất | $\alpha$ | Luôn tinh chỉnh |
| Thứ hai | $\beta$ của momentum, mini-batch size, số đơn vị ẩn | $\beta = 0.9$ là mặc định tốt, mini-batch size nên chỉnh để huấn luyện hiệu quả |
| Thứ ba | Số lớp, learning rate decay | Chỉnh sau, số lớp thường không thay đổi quá nhiều |
| Hiếm khi chỉnh | $\beta_1$, $\beta_2$, $\varepsilon$ của Adam | Giữ $0.9$, $0.999$, $10^{-8}$ |

Đây là kinh nghiệm thực hành, không phải định luật. Bài toán của bạn có thể khiến thứ tự thay đổi đôi chút.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học xếp số đơn vị ẩn vào nhóm thứ ba. Cách xếp thông dụng trong chuỗi khóa Deep Learning Specialization đặt nó ở nhóm thứ hai, cùng với $\beta$ và mini-batch size. Bảng trên theo cách xếp này.

### 5.3. Lấy mẫu ngẫu nhiên thay vì theo lưới

**Grid search** (tìm kiếm theo lưới) chọn sẵn vài giá trị cho mỗi siêu tham số rồi thử mọi tổ hợp, ví dụ lưới 5 × 5. Cách này dùng được khi có ít siêu tham số.

**Random search** (tìm kiếm ngẫu nhiên) chọn ngẫu nhiên từng điểm trong không gian giá trị. Đây là cách phổ biến trong học sâu, vì bạn thường không biết trước siêu tham số nào quan trọng nhất.

Giả sử bạn chỉnh $\alpha$ và $\varepsilon$ với 25 lần thử. Lưới 5 × 5 chỉ cho 5 giá trị $\alpha$ khác nhau, mỗi giá trị lặp lại với 5 giá trị $\varepsilon$. Vì $\varepsilon$ gần như không ảnh hưởng, 5 lần chạy đó cho kết quả gần giống nhau. Lấy mẫu ngẫu nhiên cho gần như 25 giá trị $\alpha$ khác nhau với cùng chi phí.

### 5.4. Tìm từ thô đến tinh

**Coarse-to-fine** (từ thô đến tinh) gồm hai giai đoạn. Trước hết lấy mẫu ngẫu nhiên trên không gian rộng. Sau đó thu hẹp vào vùng cho kết quả tốt và lấy mẫu dày hơn ở đó.

```mermaid
flowchart TD
    A["Đặt khoảng giá trị rộng"] --> B["Lấy mẫu ngẫu nhiên"]
    B --> C["Đánh giá trên tập dev"]
    C --> D["Tìm vùng cho kết quả tốt"]
    D --> E["Thu hẹp khoảng giá trị"]
    E --> F["Lấy mẫu dày hơn trong vùng"]
    F --> G["Chọn cấu hình tốt nhất"]
```

### 5.5. Chọn đúng thang đo

Lấy mẫu ngẫu nhiên không có nghĩa là lấy đều trên trục số bình thường. Thang đo đúng giúp mỗi lần thử mang lại thông tin. Thang đo sai làm phần lớn tài nguyên dồn vào một góc.

**Lấy đều trên thang tuyến tính** phù hợp khi các giá trị trong khoảng đáng quan tâm như nhau:

- Số đơn vị ẩn $n^{[l]}$ từ 50 đến 100: chọn ngẫu nhiên một số nguyên trong đoạn này.
- Số lớp $L$ từ 2 đến 4: chọn đều một trong ba giá trị 2, 3, 4.

**Lấy đều trên thang logarit** phù hợp khi khoảng giá trị trải qua nhiều bậc độ lớn, như $\alpha$ từ $0.0001$ đến $1$. Cách làm là lấy đều số mũ $r$ rồi tính $\alpha = 10^r$:

$$r \in [-4, 0], \qquad \alpha = 10^{r}$$

```python
import numpy as np

r = -4 * np.random.rand()   # r nằm trong khoảng (-4, 0]
alpha = 10 ** r             # alpha nằm trong khoảng (0.0001, 1]
```

Tổng quát, muốn lấy mẫu giữa $10^a$ và $10^b$: tính $a = \log_{10}$ của cận dưới, $b = \log_{10}$ của cận trên, chọn $r$ ngẫu nhiên đều trong $[a, b]$, rồi đặt $\alpha = 10^r$.

### 5.6. Lấy mẫu beta qua 1 − beta

Giả sử $\beta$ của trung bình trọng số mũ nằm trong đoạn từ $0.9$ đến $0.999$. Thay vì lấy mẫu trực tiếp $\beta$, hãy lấy mẫu $1-\beta$ trên thang logarit. Đại lượng này chạy từ $0.1 = 10^{-1}$ xuống $0.001 = 10^{-3}$:

$$r \in [-3, -1], \qquad \beta = 1 - 10^{r}$$

```python
import numpy as np

r = np.random.uniform(-3, -1)
beta = 1 - 10 ** r          # beta nằm trong khoảng 0.9 đến 0.999
```

### 5.7. Hai cách tổ chức việc tìm kiếm

| Tiêu chí | **Panda** (chăm một mô hình) | **Caviar** (trứng cá, nhiều mô hình) |
|---|---|---|
| Cách làm | Huấn luyện một mô hình, theo dõi và chỉnh dần mỗi ngày | Huấn luyện nhiều mô hình với cấu hình khác nhau cùng lúc |
| Khi nào dùng | Tài nguyên tính toán hạn chế so với quy mô mô hình và dữ liệu | Đủ tài nguyên tính toán |
| Cách chọn kết quả | Cải thiện chính mô hình đang chạy | Chọn mô hình tốt nhất |
| Hình ảnh so sánh | Gấu trúc dồn sức chăm một con | Cá đẻ rất nhiều trứng |

## 6. Giải thích chi tiết

### Vì sao thang tuyến tính gây lãng phí

Với $\alpha$ lấy đều trong $[0.0001, 1]$, đoạn từ $0.1$ đến $1$ dài $0.9$, tức khoảng 90% cả khoảng. Vì vậy khoảng 90% lần thử rơi vào đó. Ba bậc độ lớn còn lại, từ $0.0001$ đến $0.1$, chỉ được khoảng 10%.

Trên thang logarit, bốn đoạn $0.0001 \to 0.001 \to 0.01 \to 0.1 \to 1$ có độ rộng bằng nhau theo số mũ. Mỗi đoạn nhận khoảng 25% số lần thử.

### Vì sao beta gần 1 cần được thử kỹ

Số bước được lấy trung bình xấp xỉ $1/(1-\beta)$. Tính tay:

- $\beta$ đổi từ $0.9$ sang $0.9005$: số bước đổi từ 10 sang khoảng 10,05. Gần như không khác.
- $\beta$ đổi từ $0.999$ sang $0.9995$: số bước đổi từ 1000 sang 2000. Khác gấp đôi.

Càng gần 1, một thay đổi rất nhỏ của $\beta$ càng tác động mạnh. Do đó vùng này cần mật độ mẫu cao hơn, và thang logarit của $1-\beta$ làm được điều đó.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng lấy mẫu đều $\beta$ trong $[0.9, 0.999]$ khiến các giá trị gần 1 chiếm ưu thế. Thực tế ngược lại: đoạn từ $0.99$ đến $0.999$ chỉ nhận khoảng 9% số mẫu (tính tay), dù đây là vùng nhạy nhất. Vấn đề là các giá trị gần 1 được thử **quá ít**.

### Mini-batch size ảnh hưởng thế nào

Mini-batch lớn tận dụng phần cứng song song tốt hơn và cho ước lượng gradient ít nhiễu hơn. Đổi lại, mỗi bước tốn nhiều tính toán và bộ nhớ hơn, mỗi epoch có ít lần cập nhật hơn. Mini-batch quá lớn đôi khi còn khiến mô hình tổng quát hóa kém hơn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nói mini-batch lớn có thể gây thiếu chính xác. Gradient tính trên mini-batch lớn thực ra chính xác hơn. Rủi ro nếu có nằm ở khả năng tổng quát hóa và tốc độ hội tụ, và cần kiểm tra trên tập dev.

### Siêu tham số có thể lỗi thời

Một bộ giá trị tốt không tốt mãi, kể cả khi bạn chỉ làm một bài toán. Giả sử bạn xây mô hình cho một công ty logistics. Theo thời gian, dữ liệu đơn hàng thay đổi dần, máy chủ được nâng cấp hoặc môi trường chạy khác đi. Vì vậy nên kiểm tra lại và điều chỉnh siêu tham số vài tháng một lần.

### Panda hay Caviar

Tài nguyên quyết định lựa chọn. Một số lĩnh vực như quảng cáo trực tuyến hay thị giác máy tính thường có dữ liệu và mô hình rất lớn, nên người làm hay chọn cách Panda. Nếu mỗi mô hình huấn luyện đủ rẻ để chạy song song nhiều bản, Caviar cho phép thử nhiều cấu hình hơn.

Với Panda, mỗi ngày bạn xem đường cost. Nếu cost đang giảm ổn định, có thể thử tăng nhẹ $\alpha$. Nếu cost bắt đầu dao động mạnh, giảm $\alpha$ hoặc quay lại bản lưu trước đó.

> [!TIP] Mẹo
> Ghi lại mọi lần thử: giá trị siêu tham số, kết quả trên tập dev và thời điểm chạy. Không có nhật ký thì bạn không thể thu hẹp vùng tìm kiếm một cách có cơ sở.

> [!WARNING] Cảnh báo
> Chọn siêu tham số dựa trên tập dev, không dựa trên tập test. Nếu dùng tập test để chọn, con số đánh giá cuối cùng sẽ lạc quan hơn thực tế.

## 7. Ví dụ minh họa

Giả sử bạn xây mạng dự đoán đơn giao trễ cho một công ty vận chuyển. Bạn muốn chỉnh ba thứ: $\alpha$ trong $[0.0001, 0.1]$, $\beta$ trong $[0.9, 0.999]$ và số đơn vị ẩn trong $[50, 100]$.

**Bước 1: chọn thang đo.** $\alpha$ trải qua ba bậc độ lớn nên dùng logarit, với $r_\alpha \in [-4, -1]$. $\beta$ gần 1 nên lấy mẫu qua $1-\beta$, với $r_\beta \in [-3, -1]$. Số đơn vị ẩn lấy đều vì khoảng hẹp.

**Bước 2: sinh một cấu hình.** Gọi $u$ là số ngẫu nhiên đều trong $[0, 1]$, khi đó $r = a + (b-a)u$. Tính tay:

- Với $\alpha$, giả sử $u = 0.5$: $r = -4 + 3 \times 0.5 = -2.5$, nên $\alpha = 10^{-2.5} \approx 0.0032$.
- Với $\beta$, giả sử $u = 0.5$: $r = -3 + 2 \times 0.5 = -2$, nên $\beta = 1 - 0.01 = 0.99$.

**Bước 3: chạy vòng thô.** Sinh nhiều cấu hình, huấn luyện mỗi cấu hình với số epoch vừa phải để tiết kiệm.

```python
import numpy as np

rng = np.random.default_rng(seed=1)

def sample_config(alpha_exp=(-4, -1)):
    return {
        "alpha": 10 ** rng.uniform(*alpha_exp),
        "beta": 1 - 10 ** rng.uniform(-3, -1),
        "hidden_units": int(rng.integers(50, 101)),  # gồm cả 50 và 100
    }

coarse_configs = [sample_config() for _ in range(25)]
```

**Bước 4: thu hẹp.** Giả sử các cấu hình tốt nhất trên tập dev tập trung ở $\alpha$ từ $0.001$ đến $0.01$. Vòng tinh sẽ lấy mẫu dày trong vùng đó:

```python
fine_configs = [sample_config(alpha_exp=(-3, -2)) for _ in range(25)]
```

Lý do: cùng 25 lần thử nhưng giờ tất cả dành cho vùng có triển vọng. Nếu kết quả tốt nằm sát mép khoảng, hãy nới khoảng về phía đó thay vì thu hẹp.

## 8. Thực hành

**Đề bài.** Bạn cần tìm siêu tham số với $\alpha \in [0.001, 1]$, $\beta \in [0.9, 0.9999]$ và số lớp $L$ từ 3 đến 6.

- [ ] Tính tỷ lệ lần thử rơi vào $[0.1, 1]$ nếu lấy $\alpha$ đều trên thang tuyến tính, rồi so với thang logarit.
- [ ] Viết khoảng của số mũ $r$ cho $\alpha$ và cho $\beta$.
- [ ] Tính tay $\alpha$ khi $u = 0.2$ và $\beta$ khi $u = 0.5$, với $r = a + (b-a)u$.
- [ ] Viết hàm Python sinh ngẫu nhiên một cấu hình gồm ba giá trị trên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thang tuyến tính: đoạn $[0.1, 1]$ dài $0.9$ trên tổng $0.999$, tức khoảng 90%. Thang logarit: đoạn này chiếm 1 trong 3 bậc độ lớn, tức khoảng 33%.

Khoảng số mũ: với $\alpha = 10^r$ thì $r \in [-3, 0]$. Với $\beta = 1 - 10^r$ thì $1-\beta$ chạy từ $0.0001$ đến $0.1$, nên $r \in [-4, -1]$.

Tính tay: với $\alpha$, $r = -3 + 3 \times 0.2 = -2.4$, nên $\alpha \approx 0.004$. Với $\beta$, $r = -4 + 3 \times 0.5 = -2.5$, nên $\beta = 1 - 10^{-2.5} \approx 0.9968$.

```python
import numpy as np

rng = np.random.default_rng(seed=0)

def sample_config():
    alpha = 10 ** rng.uniform(-3, 0)
    beta = 1 - 10 ** rng.uniform(-4, -1)
    num_layers = int(rng.integers(3, 7))  # 3, 4, 5 hoặc 6
    return alpha, beta, num_layers
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm lấy mẫu ngẫu nhiên với lấy đều trên thang tuyến tính**: ngẫu nhiên là cách chọn điểm, còn thang đo quyết định các điểm phân bố ở đâu. $\alpha$ cần ngẫu nhiên trên thang logarit.
- **Nhầm thang logarit của beta với thang logarit của 1 − beta**: thứ cần lấy mẫu theo logarit là khoảng cách tới 1, tức $1-\beta$.
- **Nhầm vòng thô với kết quả cuối cùng**: vòng thô chỉ chỉ ra vùng có triển vọng. Cần thêm vòng tinh trong vùng đó.
- **Nhầm siêu tham số đã chỉnh với siêu tham số tốt mãi mãi**: dữ liệu và hạ tầng thay đổi, nên phải kiểm tra lại định kỳ.

## 10. Giải thích bằng lời của bạn

1. Vì sao lấy mẫu ngẫu nhiên thường hiệu quả hơn lưới khi bạn không biết siêu tham số nào quan trọng?
2. Hãy giải thích cho một người bạn vì sao $\alpha$ cần thang logarit, dùng con số 90% để minh họa.
3. Vì sao $\beta = 0.999$ và $\beta = 0.9995$ khác nhau nhiều hơn $0.9$ và $0.9005$?
4. Với tài nguyên hiện có của bạn, bạn sẽ chọn Panda hay Caviar, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Khi mới bắt đầu tinh chỉnh một mạng nơ-ron huấn luyện bằng Adam, siêu tham số nào nên được ưu tiên trước?

A. Hệ số epsilon dùng để tránh phép chia cho 0  
B. Learning rate alpha  
C. Hệ số beta2 của trung bình bình phương gradient  
D. Hệ số beta1 của trung bình gradient  

**Đáp án:** B. **Giải thích:** Learning rate thường ảnh hưởng mạnh nhất đến tốc độ và kết quả huấn luyện. Epsilon, beta1 và beta2 của Adam thường giữ mặc định nên A, C, D không phải ưu tiên đầu.

### Câu 2

Vì sao lấy mẫu ngẫu nhiên thường được ưa dùng hơn tìm kiếm theo lưới khi có nhiều siêu tham số?

A. Nó bảo đảm luôn tìm ra cấu hình tốt nhất có thể có sau một số lần thử cố định  
B. Nó làm mỗi lần huấn luyện một mô hình chạy nhanh hơn so với khi dùng lưới  
C. Nó thử được nhiều giá trị khác nhau hơn cho siêu tham số quan trọng  
D. Nó cho phép chọn siêu tham số mà không cần đánh giá trên tập dev  

**Đáp án:** C. **Giải thích:** Với cùng số lần thử, mỗi điểm ngẫu nhiên mang một giá trị mới cho từng siêu tham số. A sai vì không có gì bảo đảm tìm được tối ưu. B sai vì cách chọn điểm không đổi thời gian huấn luyện một mô hình. D sai vì vẫn phải đánh giá trên tập dev.

### Câu 3

Cần lấy mẫu learning rate trong đoạn từ 0,0001 đến 1. Cách nào chia đều số lần thử cho mỗi bậc độ lớn?

A. Chọn alpha ngẫu nhiên đều trực tiếp trong đoạn từ 0,0001 đến 1  
B. Chọn r ngẫu nhiên đều trong đoạn từ 0 đến 4 rồi đặt alpha bằng 10 mũ r  
C. Chọn r ngẫu nhiên đều trong đoạn từ 0,0001 đến 1 rồi đặt alpha bằng 10 mũ r  
D. Chọn r đều từ −4 đến 0, đặt alpha bằng 10 mũ r  

**Đáp án:** D. **Giải thích:** Số mũ r chạy đều từ −4 đến 0 nên mỗi bậc độ lớn nhận phần bằng nhau. A dồn khoảng 90% mẫu vào đoạn 0,1 đến 1. B cho alpha từ 1 đến 10000. C cho alpha từ khoảng 1 đến 10, nằm ngoài khoảng cần tìm.

### Câu 4

Những phát biểu nào đúng về chiến lược tìm siêu tham số từ thô đến tinh? (chọn nhiều)

A. Vòng đầu lấy mẫu trên một khoảng giá trị rộng  
B. Vòng sau mở rộng khoảng ra xa vùng đã cho kết quả tốt  
C. Vòng sau lấy mẫu dày hơn trong vùng có triển vọng  
D. Chiến lược này chỉ áp dụng được khi tìm kiếm theo lưới  

**Đáp án:** A, C. **Giải thích:** Trước tiên quét rộng, sau đó thu hẹp và tăng mật độ mẫu. B đi ngược ý thu hẹp vào vùng tốt. D sai vì chiến lược này thường đi cùng lấy mẫu ngẫu nhiên.

### Câu 5

Đúng hay sai: Một bộ siêu tham số đã cho kết quả tốt trên một bài toán thì có thể giữ nguyên lâu dài mà không cần kiểm tra lại, miễn là bài toán không đổi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dù bài toán giữ nguyên, dữ liệu có thể thay đổi dần, máy chủ được nâng cấp hoặc môi trường khác đi. Nên kiểm tra lại siêu tham số vài tháng một lần.

### Câu 6

Giả sử một nhóm chỉ đủ máy để huấn luyện một mô hình rất lớn tại một thời điểm, mỗi lần huấn luyện kéo dài nhiều ngày. Cách tiếp cận nào phù hợp nhất?

A. Theo dõi mô hình đó và điều chỉnh dần mỗi ngày  
B. Huấn luyện song song hàng loạt mô hình rồi giữ lại bản tốt nhất  
C. Lập lưới đầy đủ cho mọi siêu tham số và chạy hết từng tổ hợp một  
D. Giữ nguyên mọi giá trị ban đầu và chỉ xem kết quả khi huấn luyện xong  

**Đáp án:** A. **Giải thích:** Đây là cách Panda, hợp với tài nguyên hạn chế. B cần nhiều máy. C tốn quá nhiều thời gian khi mỗi lần chạy kéo dài nhiều ngày. D bỏ lỡ cơ hội sửa sớm khi huấn luyện đi sai hướng.

### Câu 7

Muốn lấy mẫu beta trong đoạn từ 0,9 đến 0,999 bằng công thức beta = 1 − 10^r. Nếu r = −2 thì beta bằng bao nhiêu, và r cần được lấy trong khoảng nào?

A. beta = 0,98 và r lấy đều từ −3 đến −1  
B. beta = 0,99 và r lấy đều từ 0,9 đến 0,999  
C. beta = 0,99 và r lấy đều từ −3 đến −1  
D. beta = 0,999 và r lấy đều từ −1 đến 0  

**Đáp án:** C. **Giải thích:** 10 mũ −2 bằng 0,01 nên beta = 0,99. Vì 1 − beta chạy từ 0,001 đến 0,1 nên r từ −3 đến −1. A tính sai beta, B nhầm khoảng của r với khoảng của beta, D sai cả giá trị lẫn khoảng.

### Câu 8

Vì sao nên lấy mẫu 1 − beta trên thang logarit thay vì lấy đều beta trong đoạn từ 0,9 đến 0,999?

**Đáp án:** Vì số bước được lấy trung bình xấp xỉ 1/(1 − beta) nên kết quả rất nhạy khi beta gần 1. Lấy đều beta khiến vùng này được thử quá ít, còn thang logarit của 1 − beta chia số lần thử đều hơn cho từng bậc độ lớn.

## 12. Tóm tắt kiến thức

- $\alpha$ là siêu tham số quan trọng nhất. Tiếp theo là $\beta$, mini-batch size, số đơn vị ẩn, rồi số lớp và learning rate decay. Các hệ số của Adam thường giữ $0.9$, $0.999$, $10^{-8}$.
- Lấy mẫu ngẫu nhiên thử được nhiều giá trị khác nhau hơn lưới cho siêu tham số quan trọng.
- Tìm từ thô đến tinh: quét rộng, rồi lấy mẫu dày trong vùng tốt.
- Chọn thang đo theo bản chất giá trị: tuyến tính cho số lớp và khoảng đơn vị ẩn hẹp, logarit cho $\alpha$ và $1-\beta$.
- Chọn Panda khi tài nguyên hạn chế, Caviar khi đủ sức huấn luyện nhiều mô hình.
- Kiểm tra lại siêu tham số định kỳ vì dữ liệu và hạ tầng thay đổi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên tự đọc thêm: random search cho tối ưu siêu tham số, Bayesian optimization, learning rate schedule.

## 14. Bài học tiếp theo

Tiếp theo: [Batch Normalization: cách hoạt động](./02-batch-normalization-cach-hoat-dong.md). Kỹ thuật này giúp mạng bớt nhạy với việc chọn siêu tham số và giúp huấn luyện mạng sâu dễ hơn.
