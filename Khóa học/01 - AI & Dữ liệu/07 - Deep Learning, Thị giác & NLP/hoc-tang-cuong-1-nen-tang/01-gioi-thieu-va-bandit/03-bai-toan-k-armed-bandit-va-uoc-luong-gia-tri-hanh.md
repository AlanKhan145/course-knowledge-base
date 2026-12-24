---
id: "rl1--03"
title: "Bài toán k-armed bandit và ước lượng giá trị hành động"
description: "Sau bài này bạn mô tả được bài toán k-armed bandit, ước lượng giá trị hành động từ phần thưởng và cập nhật ước lượng đó theo từng bước."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "k-armed-bandit", "action-value", "sample-average", "step-size"]
objectives:
  - "Mô tả bài toán k-armed bandit và giải thích ý nghĩa của giá trị hành động q*(a)"
  - "Tính ước lượng trung bình mẫu và xác định hành động tham lam từ dữ liệu phần thưởng"
  - "Vận dụng công thức cập nhật tăng dần với bước 1/n và bước hằng số α"
  - "So sánh trung bình mẫu với trung bình có trọng số theo độ mới"
prerequisites:
  - "Bài trước: Các thành phần: tác nhân, môi trường, chính sách, phần thưởng"
assessment: true
---

# Bài toán k-armed bandit và ước lượng giá trị hành động

> [!SUMMARY] Tóm tắt nhanh
> Tác nhân phải chọn nhiều lần giữa k hành động mà không biết trước hành động nào tốt. Bài này chỉ cách ước lượng giá trị của từng hành động từ phần thưởng đã nhận, nền tảng cho hầu hết thuật toán học tăng cường về sau.

## 1. Tổng quan

Trong học tăng cường, tác nhân không được phát sẵn một tập dữ liệu có đáp án. Nó phải hành động, quan sát hậu quả, rồi tự rút ra hành động nào tốt. Bài toán **k-armed bandit** (máy đánh bạc k cần gạt) là phiên bản đơn giản nhất của việc đó: chỉ có một tình huống, lặp đi lặp lại, với k lựa chọn. Bạn sẽ học cách định nghĩa "hành động tốt", cách ước lượng nó từ dữ liệu và cách cập nhật ước lượng mà không phải lưu toàn bộ lịch sử. Việc cân bằng giữa thử cái mới và dùng cái đã biết được bàn kỹ ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Mô tả được bài toán k-armed bandit và giải thích ý nghĩa của $q_*(a)$.
- [ ] Tính được ước lượng trung bình mẫu và chỉ ra hành động tham lam.
- [ ] Vận dụng được công thức cập nhật tăng dần với bước $1/n$ và bước hằng số $\alpha$.
- [ ] So sánh được trung bình mẫu với trung bình có trọng số theo độ mới.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Các thành phần: tác nhân, môi trường, chính sách, phần thưởng](./02-cac-thanh-phan-tac-nhan-moi-truong-chinh-sach-phan.md).

Hai khái niệm cần nhớ:

- **Tác nhân** chọn hành động, **môi trường** đáp lại bằng phần thưởng.
- **Kỳ vọng** là giá trị trung bình về lâu dài của một đại lượng ngẫu nhiên, mỗi kết quả được tính theo xác suất của nó.

## 4. Thử đoán trước

1. Một phương pháp điều trị thành công 2 trên 2 bệnh nhân, phương pháp khác thành công 70 trên 100. Bạn có chắc phương pháp đầu tốt hơn không?
2. Nếu đã biết trung bình của 99 phần thưởng và vừa nhận thêm một phần thưởng, bạn có cần cộng lại cả 100 số không?
3. Khi chất lượng của một lựa chọn thay đổi theo thời gian, dữ liệu cũ và dữ liệu mới có nên nặng như nhau không?

## 5. Kiến thức cốt lõi

### 5.1. Tác nhân tự tạo dữ liệu và học từ hậu quả

Tác nhân học tăng cường tự tạo dữ liệu huấn luyện. Nó tương tác với môi trường, và kinh nghiệm của chính nó trở thành dữ liệu. Nó học từ hậu quả của hành động bằng thử và sai, không có ai chỉ ra hành động nào là đúng.

Phần thưởng mang tính **evaluative feedback** (phản hồi đánh giá): nó cho biết hành động vừa chọn tốt đến mức nào. Nó khác **instructive feedback** (phản hồi chỉ dẫn) trong học có giám sát, nơi nhãn cho biết đáp án đúng. Vì vậy tác nhân phải phân tích phần thưởng của những hành động đã thử, rồi chọn hành động tốt nhất theo thông tin đang có.

### 5.2. Bài toán k-armed bandit

Ở mỗi bước thời gian $t$, tác nhân chọn một trong $k$ hành động, gọi là $A_t$, rồi nhận phần thưởng $R_t$ phụ thuộc vào hành động đó. Quá trình lặp lại nhiều lần.

```mermaid
flowchart LR
    A["Tác nhân xem các ước lượng"] --> B["Chọn một trong k hành động"]
    B --> C["Môi trường trả phần thưởng"]
    C --> D["Cập nhật ước lượng của hành động vừa chọn"]
    D --> A
```

Lấy một thử nghiệm y tế làm ví dụ. Bác sĩ muốn đo hiệu quả của ba phương pháp điều trị, gọi là xanh, đỏ và vàng. Mỗi bệnh nhân mới là một bước thời gian. Chọn phương pháp là hành động, phần thưởng là phúc lợi của bệnh nhân sau điều trị. Ở đây $k = 3$.

Ban đầu bác sĩ chỉ định ngẫu nhiên và theo dõi sức khỏe bệnh nhân. Sau một thời gian, một phương pháp tỏ ra hiệu quả hơn. Bác sĩ phải quyết định: chuyển hẳn sang phương pháp đó, hay tiếp tục chỉ định ngẫu nhiên để nghiên cứu. Khó ở chỗ hai phương án đều có rủi ro. Dùng phương pháp kém làm hại sức khỏe bệnh nhân. Nhưng hiệu quả thực của hai phương pháp còn lại vẫn chưa chắc chắn, có thể một trong số đó mới là tốt nhất.

### 5.3. Giá trị hành động

**Action value** (giá trị hành động) là phần thưởng kỳ vọng khi chọn hành động đó:

$$q_*(a) = \mathbb{E}[R_t \mid A_t = a]$$

Trong đó:

- $A_t$ là hành động được chọn tại bước $t$.
- $R_t$ là phần thưởng tương ứng.
- $a$ là một hành động tùy ý trong k hành động.
- $q_*(a)$ là phần thưởng kỳ vọng nếu chọn $a$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ký hiệu $a$ là một hành động tùy ý, không phải giá trị của hành động. Giá trị của hành động đó là $q_*(a)$.

Ví dụ minh họa: một hành động cho phần thưởng 10 với xác suất 0,3 và cho 0 với xác suất 0,7. Tính tay: $q_*(a) = 0{,}3 \times 10 + 0{,}7 \times 0 = 3$. Không lần nào bạn nhận đúng 3, nhưng trung bình qua rất nhiều lần sẽ gần 3.

Mục tiêu của tác nhân là tối đa hóa phần thưởng kỳ vọng. Nếu biết mọi $q_*(a)$, việc này rất dễ: luôn chọn hành động có giá trị lớn nhất. Thực tế tác nhân không biết, nên phải ước lượng.

### 5.4. Ước lượng bằng trung bình mẫu

Gọi $Q_t(a)$ là ước lượng của $q_*(a)$ tại bước $t$. Mục đích của việc ước lượng là chọn hành động tốt hơn, để thu nhiều phần thưởng hơn trong tương lai. Cách tự nhiên nhất là **sample-average method** (phương pháp trung bình mẫu): lấy trung bình các phần thưởng thực tế đã nhận từ hành động đó.

$$Q_t(a) = \frac{\text{tổng phần thưởng khi chọn } a \text{ trước } t}{\text{số lần chọn } a \text{ trước } t} = \frac{\sum_{i=1}^{t-1} R_i \cdot \mathbb{1}_{A_i = a}}{\sum_{i=1}^{t-1} \mathbb{1}_{A_i = a}}$$

Ký hiệu $\mathbb{1}_{A_i = a}$ là **indicator** (biến chỉ báo): bằng 1 nếu điều kiện $A_i = a$ đúng, bằng 0 nếu sai. Nó giúp công thức chỉ cộng những bước đã chọn $a$.

Nếu $a$ chưa được chọn lần nào, mẫu số bằng 0. Khi đó ta gán một giá trị mặc định, ví dụ 0. Khi số lần chọn $a$ tiến tới vô hạn, theo **law of large numbers** (định luật số lớn), $Q_t(a)$ hội tụ về $q_*(a)$, với điều kiện phân phối phần thưởng của $a$ không đổi theo thời gian.

Trung bình mẫu không phải cách duy nhất. Bảng sau đặt nó cạnh các tên phương pháp khác bạn sẽ gặp:

| Phương pháp | Ý tưởng chính |
|---|---|
| Trung bình mẫu | Lấy trung bình phần thưởng đã nhận của từng hành động |
| Dùng hàm giá trị | Biểu diễn giá trị bằng một hàm, dạng bảng hoặc có tham số |
| Hồi quy | Khớp một mô hình dự đoán phần thưởng từ đặc trưng của tình huống và hành động |
| Q-learning | Cập nhật giá trị của cặp trạng thái và hành động, dùng cả ước lượng ở trạng thái kế tiếp |
| Monte Carlo | Lấy trung bình lợi tức thu được qua nhiều lần trải nghiệm trọn vẹn |

Các dòng này không tách rời hẳn nhau. Trong bandit, trung bình mẫu chính là kiểu ước lượng Monte Carlo đơn giản nhất. Q-learning dành cho bài toán có nhiều trạng thái và thuộc khóa sau. Bài này tập trung vào trung bình mẫu.

### 5.5. Hành động tham lam

**Greedy action** (hành động tham lam) là hành động có ước lượng cao nhất hiện tại. Quy tắc chọn đơn giản nhất là luôn lấy nó:

$$A_t = \arg\max_a Q_t(a)$$

$\arg\max$ trả về hành động đạt giá trị lớn nhất, không phải bản thân giá trị đó. Nếu nhiều hành động bằng điểm, chọn ngẫu nhiên một trong số đó.

Chọn tham lam là **exploitation** (khai thác): dùng kiến thức hiện có để lấy phần thưởng ngay. Nó không thử những hành động đang có vẻ kém hơn.

### 5.6. Cập nhật tăng dần

Lưu toàn bộ phần thưởng rồi tính lại trung bình thì tốn bộ nhớ và thời gian ngày càng nhiều. Xét riêng một hành động. Gọi $R_n$ là phần thưởng ở lần chọn thứ $n$ của nó, $Q_n$ là ước lượng sau $n-1$ lần. Khi đó:

$$Q_{n+1} = \frac{1}{n}\sum_{i=1}^{n} R_i = \frac{1}{n}\left(R_n + (n-1)Q_n\right) = Q_n + \frac{1}{n}\left(R_n - Q_n\right)$$

Chỉ cần giữ hai số: $Q_n$ và $n$. Công thức có dạng chung đáng nhớ:

$$\text{Ước lượng mới} = \text{Ước lượng cũ} + \text{Bước} \times (\text{Mục tiêu} - \text{Ước lượng cũ})$$

Hiệu $R_n - Q_n$ là sai lệch giữa điều vừa thấy và điều đang tin. **Step size** (kích thước bước) quyết định phần thưởng mới kéo ước lượng đi bao xa. Với trung bình mẫu, bước là $1/n$, nhỏ dần khi dữ liệu nhiều lên.

### 5.7. Bước hằng số α

Thay $1/n$ bằng một hằng số $\alpha \in (0, 1]$:

$$Q_{n+1} = Q_n + \alpha\left(R_n - Q_n\right)$$

Khai triển công thức này ngược về ước lượng ban đầu $Q_1$:

$$Q_{n+1} = (1-\alpha)^n Q_1 + \sum_{i=1}^{n} \alpha (1-\alpha)^{n-i} R_i$$

Phần đầu là ảnh hưởng còn lại của ước lượng ban đầu. Phần sau là tổng có trọng số của các phần thưởng đã nhận. Phần thưởng càng cũ thì số mũ $n-i$ càng lớn, trọng số càng nhỏ. Vì thế cách này gọi là **exponential recency-weighted average** (trung bình trọng số giảm theo hàm mũ, ưu tiên dữ liệu mới).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Số mũ đúng trong tổng là $n-i$, không phải $n-1$. Nếu viết $n-1$ thì mọi phần thưởng có cùng trọng số và mất hẳn ý ưu tiên dữ liệu mới.

## 6. Giải thích chi tiết

### Vì sao ước lượng ít dữ liệu dễ đánh lừa

Phần thưởng là ngẫu nhiên. Sau vài lần thử, một hành động tốt có thể gặp xui và nhận điểm thấp. Nếu tác nhân chỉ chọn tham lam, nó có thể không bao giờ quay lại hành động đó, nên ước lượng sai không được sửa. Định luật số lớn chỉ giúp những hành động được chọn đủ nhiều.

> [!WARNING] Cảnh báo
> Tham lam tối đa hóa phần thưởng trước mắt theo ước lượng hiện tại. Nó không bảo đảm tìm ra hành động tốt nhất thật sự.

### Khi nào dùng 1/n, khi nào dùng α

Bài toán **stationary** (dừng) là bài toán có phân phối phần thưởng không đổi. Lúc này mọi mẫu, cũ hay mới, đều có giá trị như nhau, và trung bình mẫu là lựa chọn hợp lý. Bài toán **nonstationary** (không dừng) có $q_*(a)$ thay đổi theo thời gian. Ví dụ minh họa: sở thích của người dùng một trang tin đổi theo mùa. Khi đó nên để dữ liệu mới nặng hơn.

| Tiêu chí | Bước $1/n$ | Bước hằng số $\alpha$ |
|---|---|---|
| Trọng số các phần thưởng | Bằng nhau | Giảm dần theo độ cũ |
| Ảnh hưởng của $Q_1$ | Mất sau lần chọn đầu tiên | Giảm dần nhưng không mất hẳn khi $\alpha < 1$ |
| Môi trường dừng | Hội tụ về $q_*(a)$ | Tiếp tục dao động theo dữ liệu mới |
| Môi trường không dừng | Thích nghi ngày càng chậm | Bám theo thay đổi tốt hơn |

Tổng trọng số trong công thức khai triển luôn bằng 1: $(1-\alpha)^n + \sum_{i=1}^{n} \alpha(1-\alpha)^{n-i} = 1$. Vậy $Q_{n+1}$ đúng là một trung bình có trọng số.

> [!TIP] Mẹo
> $\alpha$ lớn thì phản ứng nhanh nhưng nhiễu. $\alpha$ nhỏ thì êm hơn nhưng chậm nhận ra thay đổi. Với $\alpha = 1$, ước lượng chỉ còn là phần thưởng gần nhất.

> [!NOTE] Điều kiện hội tụ
> Với dãy bước $\alpha_n$ thay đổi, điều kiện chuẩn để bảo đảm hội tụ là $\sum \alpha_n = \infty$ và $\sum \alpha_n^2 < \infty$. Dãy $1/n$ thỏa cả hai. Bước hằng số không thỏa điều kiện thứ hai.

### Giới hạn của mô hình bandit

Trong bandit, hành động hôm nay không làm thay đổi tình huống ngày mai. Chỉ có một trạng thái, nên ta viết $q_*(a)$ thay vì giá trị của cặp trạng thái và hành động. Nhiều bài toán thật không như vậy: một nước cờ làm đổi cả bàn cờ. Phần đó cần đến quá trình quyết định Markov ở module sau.

## 7. Ví dụ minh họa

Giả sử bác sĩ ghi phần thưởng 1 nếu bệnh nhân khỏe lên, 0 nếu không. Sau 9 bệnh nhân có dữ liệu sau:

| Phương pháp | Phần thưởng theo thứ tự nhận | Số lần | $Q$ |
|---|---|---|---|
| Xanh | 1, 0, 1 | 3 | 2/3, khoảng 0,667 |
| Đỏ | 0, 1 | 2 | 0,5 |
| Vàng | 1, 1, 0, 1 | 4 | 0,75 |

**Bước 1: tìm hành động tham lam.** Vàng có ước lượng cao nhất, nên quy tắc tham lam chọn vàng cho bệnh nhân thứ 10.

**Bước 2: cập nhật sau khi quan sát.** Bệnh nhân này không khỏe lên, $R = 0$. Đây là lần thứ 5 của vàng, nên bước là $1/5$. Tính tay:

$$Q = 0{,}75 + \tfrac{1}{5}(0 - 0{,}75) = 0{,}6$$

Chỉ vàng được cập nhật. Xanh và đỏ giữ nguyên vì không có dữ liệu mới.

**Bước 3: chọn lại.** Bây giờ xanh (0,667) đứng trên vàng (0,6). Một kết quả đơn lẻ đã đổi lựa chọn, vì dữ liệu còn rất ít. Bác sĩ chưa nên kết luận phương pháp nào tốt nhất.

**Bước 4: thử với bước hằng số.** Lấy riêng vàng với các phần thưởng 1, 1, 0, 1, 0, đặt $Q_1 = 0$ và $\alpha = 0{,}5$. Tính tay, ước lượng lần lượt là 0,5; 0,75; 0,375; 0,6875; 0,34375.

Kết quả cuối thấp hơn trung bình mẫu 0,6 vì lần thất bại mới nhất chiếm một nửa trọng số. Nếu hiệu quả điều trị thực sự ổn định, phản ứng mạnh như vậy là do nhiễu. Nếu hiệu quả đang đổi, đó lại là tín hiệu nên chú ý.

## 8. Thực hành

**Đề bài.** Một tác nhân có hai hành động. Hành động X đã cho các phần thưởng 4, 2, 6. Hành động Y đã cho 5, 1.

1. Tính trung bình mẫu của X và Y, rồi chỉ ra hành động tham lam.
2. X được chọn thêm một lần và nhận 0. Cập nhật bằng công thức tăng dần. Hành động tham lam là gì?
3. Làm lại hai ý trên với $\alpha = 0{,}5$ và $Q_1 = 0$ cho cả hai hành động.
4. Viết hàm Python kiểm tra kết quả.

- [ ] Đã tính tay trước khi chạy mã.
- [ ] Đã dùng đúng $n$ là số lần chọn của riêng hành động đó.
- [ ] Đã xử lý trường hợp hai hành động bằng điểm.
- [ ] Đã giải thích vì sao hai cách ước lượng có thể cho lựa chọn khác nhau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Ý 1.** X: $(4+2+6)/3 = 4$. Y: $(5+1)/2 = 3$. Hành động tham lam là X.

**Ý 2.** Đây là lần thứ 4 của X: $4 + \frac{1}{4}(0 - 4) = 3$. X và Y cùng bằng 3, nên chọn ngẫu nhiên một trong hai.

**Ý 3.** Ước lượng của X lần lượt là 2, 2, 4. Của Y là 2,5 rồi 1,75. Tham lam chọn X. Sau khi X nhận 0, ước lượng của X là 2, vẫn cao hơn 1,75, nên vẫn chọn X.

**Ý 4.**

```python
def estimate(rewards, alpha=None, q1=0.0):
    q = q1
    for n, r in enumerate(rewards, start=1):
        step = 1 / n if alpha is None else alpha
        q += step * (r - q)
    return q

data = {"X": [4, 2, 6, 0], "Y": [5, 1]}

for alpha in (None, 0.5):
    values = {a: estimate(rs, alpha) for a, rs in data.items()}
    best = max(values.values())
    greedy = [a for a, v in values.items() if abs(v - best) < 1e-9]
    print(alpha, values, greedy)
```

Danh sách `greedy` giữ mọi hành động đồng hạng. Khi cần chọn một, dùng `random.choice(greedy)` sau khi nhập thư viện `random`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $q_*(a)$ với $Q_t(a)$** — $q_*(a)$ là giá trị thật, cố định trong bài toán dừng và tác nhân không biết. $Q_t(a)$ là ước lượng tính từ dữ liệu, thay đổi theo thời gian.
- **Nhầm $t$ với $n$** — $t$ đếm mọi bước của tác nhân, $n$ chỉ đếm số lần một hành động được chọn. Bước $1/n$ phải dùng $n$ của hành động đó.
- **Nhầm hành động tham lam với hành động tối ưu** — tham lam dựa trên $Q_t$, tối ưu dựa trên $q_*$. Hai cái có thể khác nhau khi ước lượng còn sai.
- **Nhầm phần thưởng với đáp án đúng** — phần thưởng chỉ đánh giá hành động đã chọn. Nó không cho biết các hành động khác sẽ được bao nhiêu.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời ngắn vào ghi chú cá nhân:

1. Bài toán k-armed bandit là gì? Nêu một ví dụ ngoài y tế và chỉ rõ hành động, phần thưởng.
2. Vì sao $Q_t(a)$ có thể khác xa $q_*(a)$ lúc đầu?
3. Công thức cập nhật tăng dần "học" từ sai lệch như thế nào?
4. Bạn sẽ chọn $1/n$ hay $\alpha$ hằng số cho ví dụ của mình, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bài toán k-armed bandit, đại lượng $q_*(a)$ biểu diễn điều gì?

A. Phần thưởng lớn nhất từng nhận được khi chọn hành động a  
B. Phần thưởng kỳ vọng khi hành động a được chọn  
C. Số lần hành động a đã được chọn trước bước hiện tại  
D. Xác suất để tác nhân chọn hành động a ở bước hiện tại  

**Đáp án:** B. **Giải thích:** $q_*(a)$ là kỳ vọng của $R_t$ khi $A_t = a$. Phần thưởng lớn nhất từng thấy không phải trung bình dài hạn. Số lần chọn và xác suất chọn mô tả hành vi của tác nhân, không mô tả giá trị của hành động.

### Câu 2

Một hành động đã được chọn 4 lần và có trung bình mẫu bằng 5. Lần chọn thứ 5 nhận phần thưởng 10. Trung bình mẫu mới là bao nhiêu?

A. 7,5  
B. 6,25  
C. 5,5  
D. 6  

**Đáp án:** D. **Giải thích:** $5 + \frac{1}{5}(10 - 5) = 6$. Giá trị 7,5 coi phần thưởng mới nặng bằng toàn bộ dữ liệu cũ. Giá trị 6,25 dùng bước 1/4 thay vì 1/5. Giá trị 5,5 dùng bước 0,1, không phải trung bình mẫu.

### Câu 3

Phát biểu nào đúng về phương pháp trung bình mẫu trong bài toán bandit? (chọn nhiều)

A. Mỗi phần thưởng đã nhận từ một hành động có trọng số như nhau  
B. Ước lượng của mọi hành động đều được cập nhật sau mỗi bước  
C. Nếu phân phối phần thưởng không đổi và hành động được chọn vô hạn lần, ước lượng hội tụ về giá trị thật  
D. Hành động chưa được chọn lần nào có trung bình mẫu bằng đúng giá trị thật của nó  

**Đáp án:** A, C. **Giải thích:** trung bình mẫu chia đều trọng số và hội tụ theo định luật số lớn. B sai vì chỉ hành động vừa chọn có dữ liệu mới. D sai vì hành động chưa chọn chỉ có giá trị mặc định do người thiết kế đặt.

### Câu 4

Đúng hay sai: Hành động tham lam tại một bước luôn là hành động có giá trị thật $q_*(a)$ lớn nhất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** hành động tham lam có ước lượng $Q_t(a)$ lớn nhất. Ước lượng có thể sai, nhất là khi dữ liệu còn ít, nên nó chưa chắc là hành động tốt nhất thật sự.

### Câu 5

Giả sử một cửa hàng trực tuyến chọn một trong ba mẫu quảng cáo, và mức độ ưa thích của khách đối với từng mẫu thay đổi dần theo thời gian. Cách cập nhật ước lượng nào phù hợp hơn?

A. Dùng bước hằng số α để phản hồi gần đây có trọng số lớn hơn  
B. Dùng bước 1/n để mọi phản hồi từ trước đến nay nặng như nhau  
C. Giữ nguyên ước lượng tính được sau lượt hiển thị đầu tiên  
D. Lấy phần thưởng lớn nhất từng nhận làm ước lượng của mỗi mẫu  

**Đáp án:** A. **Giải thích:** đây là môi trường không dừng nên dữ liệu mới đáng tin hơn. Bước 1/n thích nghi ngày càng chậm. Giữ ước lượng đầu tiên thì không học được gì thêm. Phần thưởng lớn nhất không phản ánh mức trung bình và không giảm khi sở thích đi xuống.

### Câu 6

Ba hành động có tổng phần thưởng và số lần chọn như sau: X được 12 điểm sau 6 lần, Y được 9 điểm sau 3 lần, Z được 20 điểm sau 10 lần. Quy tắc tham lam với trung bình mẫu chọn hành động nào?

A. Z, vì có tổng phần thưởng cao nhất trong ba hành động  
B. X, vì có số lần thử ở mức giữa nên cân bằng nhất  
C. Y, vì có phần thưởng trung bình cao nhất trong ba hành động  
D. Z, vì được thử nhiều nhất nên ước lượng đáng tin nhất  

**Đáp án:** C. **Giải thích:** trung bình của X là 2, của Y là 3, của Z là 2. Quy tắc tham lam chỉ so ước lượng, không so tổng điểm hay số lần thử.

### Câu 7

Ước lượng hiện tại của một hành động là 2. Tác nhân chọn hành động đó, nhận phần thưởng 12 và cập nhật với bước hằng số α = 0,1. Ước lượng mới là bao nhiêu?

A. 3,2  
B. 3  
C. 7  
D. 1,2  

**Đáp án:** B. **Giải thích:** $2 + 0{,}1 \times (12 - 2) = 3$. Giá trị 3,2 cộng thẳng 0,1 lần phần thưởng mà không trừ ước lượng cũ. Giá trị 7 ứng với bước 0,5. Giá trị 1,2 chỉ là 0,1 lần phần thưởng.

### Câu 8

Vì sao công thức $Q_{n+1} = Q_n + \frac{1}{n}(R_n - Q_n)$ tiết kiệm bộ nhớ hơn việc tính trung bình từ toàn bộ lịch sử?

**Đáp án:** Công thức chỉ cần lưu ước lượng hiện tại và số lần chọn của mỗi hành động, không cần lưu từng phần thưởng cũ. Bộ nhớ và lượng tính toán cho mỗi lần cập nhật vì thế không tăng theo số bước.

## 12. Tóm tắt kiến thức

- Trong k-armed bandit, tác nhân chọn lặp lại giữa k hành động và chỉ nhận phản hồi đánh giá cho hành động đã chọn.
- Giá trị hành động $q_*(a) = \mathbb{E}[R_t \mid A_t = a]$; mục tiêu là tối đa hóa phần thưởng kỳ vọng.
- Trung bình mẫu ước lượng $q_*(a)$ và hội tụ khi môi trường dừng, hành động được chọn đủ nhiều.
- Hành động tham lam $\arg\max_a Q_t(a)$ khai thác kiến thức hiện có nhưng không thử cái khác.
- Cập nhật tăng dần dịch ước lượng về phía phần thưởng mới một đoạn bằng kích thước bước nhân sai lệch.
- Bước $1/n$ coi mọi mẫu như nhau; bước hằng số $\alpha$ ưu tiên mẫu mới, hợp với môi trường không dừng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng.
- Nên tự đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto (chương về multi-armed bandits); các khái niệm định luật số lớn, xấp xỉ ngẫu nhiên, điều kiện Robbins–Monro.

## 14. Bài học tiếp theo

[Khám phá và khai thác: epsilon-greedy, khởi tạo lạc quan, UCB](./04-kham-pha-va-khai-thac-epsilon-greedy-khoi-tao-lac.md) — bạn đã thấy chọn tham lam có thể bỏ lỡ hành động tốt, và bài tiếp theo đưa ra các cách khám phá để khắc phục.
