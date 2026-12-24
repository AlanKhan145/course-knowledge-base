---
id: "rl1--04"
title: "Khám phá và khai thác: epsilon-greedy, khởi tạo lạc quan, UCB"
description: "Sau bài này, bạn giải thích được mâu thuẫn giữa khám phá và khai thác, rồi chọn và tính tay được các cách chọn hành động cho bài toán bandit."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "bandit", "epsilon-greedy", "ucb", "exploration"]
objectives:
  - "Giải thích được mâu thuẫn giữa khám phá và khai thác bằng một tình huống cụ thể"
  - "Vận dụng epsilon-greedy và UCB để tính hành động được chọn"
  - "So sánh epsilon-greedy, khởi tạo lạc quan, UCB và gradient bandit"
  - "Phân biệt được bài toán không liên kết, bài toán liên kết và khoảng cách giữa mô phỏng với thực tế"
prerequisites:
  - "Bài trước: Bài toán k-armed bandit và ước lượng giá trị hành động"
assessment: true
---

# Khám phá và khai thác: epsilon-greedy, khởi tạo lạc quan, UCB

> [!SUMMARY] Tóm tắt nhanh
> Tác nhân phải vừa tận dụng điều đã biết, vừa thử điều chưa biết. Bài này trình bày các cách cân bằng hai việc đó và giới hạn của từng cách.

## 1. Tổng quan

Trong bài toán k-armed bandit, tác nhân chọn một trong $k$ hành động, nhận phần thưởng và cập nhật ước lượng $Q_t(a)$. Ước lượng này chỉ tốt khi hành động đã được thử đủ nhiều. Nhưng mỗi lần thử một hành động có vẻ kém, tác nhân có thể mất phần thưởng. Bài này trả lời câu hỏi "bước tiếp theo nên chọn gì", trước khi khóa học chuyển sang các bài toán có nhiều trạng thái.

## 2. Mục tiêu học tập

- [ ] Giải thích được mâu thuẫn giữa khám phá và khai thác bằng một tình huống cụ thể.
- [ ] Vận dụng epsilon-greedy và UCB để tính hành động được chọn.
- [ ] So sánh epsilon-greedy, khởi tạo lạc quan, UCB và gradient bandit.
- [ ] Phân biệt được bài toán không liên kết, bài toán liên kết và khoảng cách giữa mô phỏng với thực tế.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước [Bài toán k-armed bandit và ước lượng giá trị hành động](./03-bai-toan-k-armed-bandit-va-uoc-luong-gia-tri-hanh.md). Hai điều cần nhớ:

- $q_*(a) = \mathbb{E}[R_t \mid A_t = a]$ là giá trị thật của hành động $a$, tác nhân không biết. $Q_t(a)$ là ước lượng của nó, còn $N_t(a)$ là số lần $a$ đã được chọn trước bước $t$.
- Quy tắc cập nhật gia tăng: $Q_{n+1} = Q_n + \alpha_n [R_n - Q_n]$. Với $\alpha_n = 1/n$, ta được trung bình mẫu.

## 4. Thử đoán trước

1. Quán quen có một món bạn chấm 8 điểm và nhiều món chưa thử. Bạn sẽ gọi gì nếu chỉ còn ăn ở đó một lần? Nếu còn ăn một trăm lần?
2. Một tác nhân luôn chọn hành động có ước lượng cao nhất. Nó có thể bỏ lỡ hành động tốt nhất không?
3. Hai hành động có ước lượng bằng nhau, một đã thử 100 lần, một mới thử 2 lần. Nên ưu tiên cái nào?

## 5. Kiến thức cốt lõi

### 5.1. Khám phá và khai thác

**Exploration** (khám phá) là chọn một hành động không phải vì nó đang có ước lượng cao nhất, mà để biết thêm về nó. Khám phá làm ước lượng chính xác hơn và có thể đem lại lợi ích lâu dài. Ví dụ: gọi một món mới thay vì món yêu thích.

**Exploitation** (khai thác) là dựa vào ước lượng hiện tại và chọn **hành động tham lam** (greedy action):

$$A_t = \arg\max_a Q_t(a)$$

Ví dụ: bạn đến nhà hàng vài lần, luôn gọi cùng một món và biết mình sẽ hài lòng. Phần thưởng trước mắt được đảm bảo, nhưng nếu không bao giờ khám phá, bạn có thể mãi ăn một món chỉ ở mức khá.

Đây là **exploration-exploitation tradeoff** (sự đánh đổi giữa khám phá và khai thác). Trong một bước, tác nhân chỉ chọn một hành động, nên nói chung không thể vừa khai thác vừa khám phá.

Hãy hình dung mỗi đĩa trên bàn là một món của nhà hàng, có $q_*(a)$, $Q(a)$ và $N(a)$ riêng. Bạn gọi xoay vòng từng món. Mỗi lần, món có thể được nấu ngon hơn hoặc dở hơn thường ngày, nên một lần ăn chưa nói lên nhiều. Gọi đủ nhiều vòng, các ước lượng tiến gần giá trị thật và món tốt nhất lộ ra.

### 5.2. Epsilon-greedy

**Epsilon-greedy** ($\varepsilon$-tham lam) là cách đơn giản để cân bằng hai việc trên:

- Với xác suất $1-\varepsilon$: khai thác, chọn hành động tham lam.
- Với xác suất $\varepsilon$: khám phá, chọn ngẫu nhiên đều trong cả $k$ hành động.

```mermaid
flowchart TD
    A["Bước t"] --> B["Rút số ngẫu nhiên từ 0 đến 1"]
    B --> C{"Số nhỏ hơn epsilon?"}
    C -->|"Đúng"| D["Khám phá: chọn đều trong k hành động"]
    C -->|"Sai"| E["Khai thác: chọn Q lớn nhất"]
    D --> F["Nhận thưởng và cập nhật Q"]
    E --> F
    F --> A
```

Khi số bước tăng vô hạn và $\varepsilon > 0$, mọi hành động được thử vô số lần. Nếu dùng trung bình mẫu trong môi trường dừng, mọi $Q_t(a)$ hội tụ về $q_*(a)$. Khi đó, với một hành động tối ưu duy nhất, xác suất chọn nó tiến đến $1-\varepsilon+\varepsilon/k$, tức lớn hơn $1-\varepsilon$.

### 5.3. Khởi tạo lạc quan

**Optimistic initial values** (giá trị khởi tạo lạc quan) là đặt $Q_1(a)$ cao hơn hẳn giá trị thật dự kiến, để khuyến khích khám phá ở giai đoạn đầu.

Giả sử $q_*(a)$ được rút từ phân phối chuẩn trung bình 0, phương sai 1. Thay vì đặt $Q_1(a)=0$, ta đặt $Q_1(a)=+5$. Tác nhân tham lam chọn một hành động, nhận phần thưởng thường thấp hơn 5 nhiều, nên hạ ước lượng của hành động đó. Nó "thất vọng" và chuyển sang hành động khác vẫn đang ở mức 5. Nhờ vậy, dù luôn chọn tham lam, nó vẫn đi qua các hành động nhiều lần trước khi ước lượng ổn định.

Lợi ích là hành động ít được thử cũng có cơ hội, và không hành động nào bị bỏ qua ngay từ đầu.

### 5.4. Upper-Confidence-Bound

Epsilon-greedy khám phá mù: hành động rõ ràng tệ và hành động còn chưa rõ được chọn với xác suất như nhau. **Upper-Confidence-Bound** (UCB, chọn theo cận trên độ tin cậy) cân nhắc cả ước lượng lẫn độ không chắc chắn:

$$A_t = \arg\max_a \left[ Q_t(a) + c \sqrt{\frac{\ln t}{N_t(a)}} \right]$$

- $\ln t$: logarit tự nhiên của bước hiện tại $t$.
- $N_t(a)$: số lần $a$ đã được chọn trước bước $t$.
- $c > 0$: điều khiển mức độ khám phá.
- Nếu $N_t(a) = 0$, $a$ được xem là hành động đạt cực đại, nên được ưu tiên thử.

Số hạng căn bậc hai đo độ không chắc chắn. Cả tổng đóng vai một cận trên lạc quan cho giá trị thật của $a$. Mỗi lần chọn $a$, $N_t(a)$ tăng nên số hạng này giảm. Mỗi lần chọn hành động khác, $t$ tăng còn $N_t(a)$ giữ nguyên, nên độ không chắc chắn của $a$ tăng lên.

### 5.5. Gradient bandit

**Gradient bandit** không ước lượng giá trị hành động mà học một **preference** (độ ưu tiên) $H_t(a)$. Xác suất chọn được tính bằng phân phối **softmax**:

$$\pi_t(a) = \frac{e^{H_t(a)}}{\sum_{b=1}^{k} e^{H_t(b)}}$$

Độ ưu tiên càng lớn, hành động càng được chọn thường xuyên. Bản thân con số $H_t(a)$ không phải là phần thưởng kỳ vọng. Chỉ chênh lệch giữa các độ ưu tiên mới quan trọng: cộng cùng một hằng số vào tất cả thì xác suất không đổi.

Phần thưởng vẫn quyết định cách học. Gọi $\bar{R}_t$ là phần thưởng trung bình dùng làm mốc so sánh và $\alpha > 0$ là kích thước bước:

$$H_{t+1}(A_t) = H_t(A_t) + \alpha (R_t - \bar{R}_t)(1 - \pi_t(A_t))$$

$$H_{t+1}(a) = H_t(a) - \alpha (R_t - \bar{R}_t)\,\pi_t(a), \quad a \neq A_t$$

Thưởng cao hơn mốc thì hành động vừa chọn được tăng ưu tiên, các hành động khác giảm. Thưởng thấp hơn mốc thì ngược lại.

### 5.6. So sánh bốn cách

| Phương pháp | Học đại lượng nào | Khám phá bằng cách nào | Điểm cần chú ý |
|---|---|---|---|
| Epsilon-greedy | $Q_t(a)$ | Chọn ngẫu nhiên một phần nhỏ thời gian | Vẫn thử cả hành động đã rõ là tệ |
| Khởi tạo lạc quan | $Q_t(a)$ | Ước lượng ban đầu cao đẩy tác nhân đi thử | Chủ yếu chỉ có tác dụng lúc đầu |
| UCB | $Q_t(a)$ và $N_t(a)$ | Chọn xác định, ưu tiên hành động ít mẫu | Khó mở rộng cho bài toán lớn |
| Gradient bandit | $H_t(a)$ | Lấy mẫu theo softmax | Cần chọn $\alpha$ và mốc so sánh |

## 6. Giải thích chi tiết

### 6.1. 10-armed testbed cho thấy gì

**10-armed testbed** là bộ bài toán thử nghiệm có 10 hành động. Mỗi $q_*(a)$ được lấy ngẫu nhiên từ phân phối chuẩn $\mathcal{N}(0,1)$. Phần thưởng khi chọn $a$ lấy từ $\mathcal{N}(q_*(a), 1)$. Các bước khám phá cũng chọn ngẫu nhiên, nên người ta lấy trung bình qua nhiều bài toán độc lập để so sánh.

- $\varepsilon = 0$: chỉ khai thác. Tác nhân dễ kẹt ở một hành động không tối ưu.
- $\varepsilon = 0.1$: tìm ra hành động tốt sớm hơn, phần thưởng tăng nhanh. Về sau, xác suất chọn đúng bị chặn ở $1-0.1+0.1/10 = 0.91$ (tính tay).
- $\varepsilon = 0.01$: khám phá 1% thời gian, cải thiện chậm hơn. Nếu chạy đủ lâu, trần của nó là $0.991$ (tính tay) và nó vượt $\varepsilon = 0.1$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi rằng $\varepsilon = 0.1$ đạt thưởng cao sớm hơn "nhưng không kéo dài". Cần hiểu là thưởng của nó không tụt xuống. Nó chỉ bị $\varepsilon = 0.01$ vượt qua về lâu dài.

Không có $\varepsilon$ tốt nhất cho mọi bài toán. Phần thưởng càng nhiễu thì càng cần nhiều mẫu. Môi trường thay đổi thì phải tiếp tục khám phá. Có thể giảm dần $\varepsilon$ khi môi trường dừng.

### 6.2. Mặt trái của khởi tạo lạc quan

- **Thiên lệch ban đầu**: ước lượng sai lệch trong giai đoạn đầu.
- **Hội tụ chậm**: với kích thước bước nhỏ, cần nhiều mẫu để xóa dấu vết của giá trị khởi tạo.
- **Khó điều chỉnh**: nếu lạc quan quá mức, tác nhân mất lâu mới nhận ra hành động tối ưu. Muốn chọn mức phù hợp lại phải biết sơ về thang phần thưởng.

> [!WARNING] Để ý kích thước bước
> Với trung bình mẫu, lần cập nhật đầu có $\alpha_1 = 1$, nên $Q_2 = R_1$ và giá trị +5 của hành động đó bị xóa ngay. Lạc quan chỉ buộc mỗi hành động được thử một lần. Với $\alpha$ hằng số, ảnh hưởng của $Q_1$ giảm dần theo $(1-\alpha)^n$, nên khám phá kéo dài hơn.

Khởi tạo lạc quan cũng không hợp với môi trường **nonstationary** (không dừng, tức $q_*(a)$ thay đổi theo thời gian). Sự lạc quan đã cạn thì không tự quay lại khi một hành động cũ trở nên tốt.

### 6.3. Giới hạn của UCB và gradient bandit

UCB thường hoạt động tốt trên bandit, nhưng khó mang sang bối cảnh tổng quát hơn:

- Môi trường không dừng: số đếm cũ khiến tác nhân tưởng mình vẫn biết rõ, nên cần phương pháp phức tạp hơn.
- Không gian trạng thái lớn, nhất là khi dùng **function approximation** (xấp xỉ hàm): không thể đếm riêng cho từng cặp trạng thái và hành động, nên UCB ở dạng này không thực tiễn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Khi $N_t(a) = 0$, hành động $a$ chưa được biết là "tối ưu". Nó chỉ được ưu tiên chọn để có mẫu đầu tiên. Ngoài ra, gradient bandit không bỏ qua phần thưởng: độ ưu tiên được cập nhật từ chính phần thưởng.

Gradient bandit cân bằng khám phá và khai thác một cách mềm: hành động tốt được chọn nhiều hơn, hành động khác vẫn còn cơ hội. Nó học từ kinh nghiệm hiệu quả trong nhiều bài toán, nhưng không đảm bảo luôn đạt hiệu suất tối ưu, nhất là khi môi trường phức tạp hoặc không dừng. Khi một xác suất đã gần 1, tác nhân rất ít thử hành động khác.

### 6.4. Bài toán không liên kết và liên kết

**Nonassociative task** (bài toán không liên kết) không yêu cầu gắn hành động với tình huống. Nếu bài toán dừng, tác nhân tìm một hành động tốt nhất. Nếu không dừng, tác nhân phải bám theo hành động tốt nhất khi nó đổi.

**Associative task** (bài toán liên kết, còn gọi là **contextual bandit**) có nhiều tình huống, và mục tiêu là học một **policy** (chính sách): tình huống nào thì chọn gì. Giả sử có nhiều máy bandit, mỗi lượt bạn được đưa ngẫu nhiên đến một máy và nhìn thấy màu của nó. Bạn có thể học "máy đỏ kéo cần 1, máy xanh kéo cần 2". Nếu hành động còn làm thay đổi tình huống kế tiếp, ta có bài toán học tăng cường đầy đủ.

### 6.5. Từ mô phỏng ra thế giới thực

Học tăng cường thường làm việc với mô phỏng. Mô phỏng đưa ra quan sát, chính sách chọn hành động, mô phỏng xử lý rồi trả phần thưởng. Khi đưa ra thế giới thực, cần hỏi:

- Quan sát thật có giống quan sát trong mô phỏng không?
- Cùng một hành động có gây tác động giống nhau không?
- Phần thưởng thật có tương tự phần thưởng mô phỏng không?

Ba câu trả lời thường không trọn vẹn là "có". Vì vậy có khoảng cách giữa học tăng cường trên mô phỏng, nơi phần lớn công việc hiện nay diễn ra, và học tăng cường trong thế giới thực. Muốn thu hẹp, cần đổi thứ tự ưu tiên. Chẳng hạn, **temporal credit assignment** (phân bổ công trạng theo thời gian) có thể kém quan trọng hơn, còn **generalization** (khái quát hóa) qua các quan sát lại quan trọng hơn.

> [!TIP] Cách tự kiểm tra
> Trước khi chọn thuật toán, hãy hỏi: một lần thử sai tốn gì, môi trường có đổi không, và có thông tin ngữ cảnh nào dùng được không.

## 7. Ví dụ minh họa

Giả sử bạn chọn giữa ba món. Đang ở bước $t = 15$:

| Món | $Q_t(a)$ | $N_t(a)$ |
|---|---|---|
| Phở | 6 | 3 |
| Bún chả | 7 | 10 |
| Cơm tấm | 5 | 1 |

**Bước 1, tham lam.** Chọn bún chả vì $Q$ lớn nhất. Cách này không quan tâm cơm tấm mới được thử một lần.

**Bước 2, epsilon-greedy với $\varepsilon = 0.1$.** Bún chả được chọn với xác suất $0.9 + 0.1/3 \approx 0.933$. Mỗi món còn lại có xác suất khoảng $0.033$.

**Bước 3, UCB.** Ta có $\ln 15 \approx 2.708$. Phần cộng thêm lớn hơn ở món ít được thử (tính tay):

| Món | $\sqrt{\ln t / N_t(a)}$ | Điểm khi $c=1$ | Điểm khi $c=2$ |
|---|---|---|---|
| Phở | 0.950 | 6.95 | 7.90 |
| Bún chả | 0.520 | 7.52 | 8.04 |
| Cơm tấm | 1.646 | 6.65 | 8.29 |

Với $c = 1$, UCB chọn bún chả. Với $c = 2$, độ không chắc chắn được coi trọng hơn nên UCB chọn cơm tấm.

**Bước 4, cập nhật.** Giả sử cơm tấm được gọi và cho phần thưởng 9. Dùng trung bình mẫu, $n = 2$:

$$Q_{\text{mới}} = 5 + \frac{1}{2}(9 - 5) = 7$$

Cơm tấm giờ ngang bún chả. Một lần khám phá đã làm thay đổi đáng kể hiểu biết về món này.

Đoạn mã sau cài hai cách chọn hành động, với `Q` và `N` là danh sách cùng độ dài:

```python
import math
import random

def chon_epsilon_greedy(Q, epsilon):
    if random.random() < epsilon:
        return random.randrange(len(Q))
    tot_nhat = max(Q)
    return random.choice([a for a, q in enumerate(Q) if q == tot_nhat])

def chon_ucb(Q, N, t, c):
    chua_thu = [a for a, n in enumerate(N) if n == 0]
    if chua_thu:
        return random.choice(chua_thu)
    diem = [q + c * math.sqrt(math.log(t) / n) for q, n in zip(Q, N)]
    return diem.index(max(diem))

Q = [6.0, 7.0, 5.0]
N = [3, 10, 1]
print(chon_epsilon_greedy(Q, epsilon=0.1))
print(chon_ucb(Q, N, t=15, c=2))
```

## 8. Thực hành

Một hành động có ước lượng ban đầu $q_1 = 0$ và lần lượt nhận phần thưởng 4, 8, 2, 6. Bốn quy tắc kích thước bước là $1.0$, $1/2$, $1/8$ và $1/(t-1)$, trong đó phần thưởng đầu tiên được cập nhật ở $t = 2$. Dưới đây là bốn dãy ước lượng sau mỗi lần cập nhật, đã làm tròn:

| Dãy | Lần 1 | Lần 2 | Lần 3 | Lần 4 |
|---|---|---|---|---|
| W | 2 | 5 | 3.5 | 4.75 |
| X | 4 | 6 | 4.67 | 5 |
| Y | 4 | 8 | 2 | 6 |
| Z | 0.5 | 1.44 | 1.51 | 2.07 |

- [ ] Ghép mỗi dãy với đúng kích thước bước.
- [ ] Kiểm tra lại bằng cách tính tay ít nhất hai lần cập nhật cho mỗi dãy.
- [ ] Cho biết quy tắc nào bám theo nhanh nhất nếu mục tiêu đột ngột đổi, và quy tắc nào phản ứng ngày càng chậm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- **Y là $1.0$**: $q_{n+1} = q_n + (R_n - q_n) = R_n$, ước lượng nhảy đúng bằng phần thưởng mới nhất.
- **W là $1/2$**: mỗi lần đi nửa quãng đường đến phần thưởng mới, ví dụ $0 \to 2 \to 5$.
- **Z là $1/8$**: mỗi lần chỉ đi một phần tám quãng đường, nên đường ước lượng mượt nhưng chậm.
- **X là $1/(t-1)$**: kích thước bước lần lượt là $1, 1/2, 1/3, 1/4$. Kết quả luôn là trung bình các phần thưởng đã nhận, lần cuối là $20/4 = 5$.

Khi mục tiêu đổi, $1.0$ bám nhanh nhất nhưng cũng chép lại toàn bộ nhiễu. $1/(t-1)$ phản ứng ngày càng chậm vì kích thước bước tiến về 0.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $\varepsilon$ với xác suất chọn hành động không tham lam**: bước khám phá chọn trong cả $k$ hành động, nên xác suất chọn hành động không tham lam là $\varepsilon(1 - 1/k)$ khi chỉ có một hành động tham lam.
- **Nhầm hành động tham lam với hành động tối ưu**: tham lam dựa trên $Q_t(a)$, còn tối ưu dựa trên $q_*(a)$ chưa biết.
- **Nhầm khởi tạo lạc quan với khám phá lâu dài**: nó chủ yếu thúc đẩy giai đoạn đầu. Epsilon-greedy với $\varepsilon$ cố định mới khám phá mãi.
- **Nhầm độ ưu tiên $H_t(a)$ với giá trị $Q_t(a)$**: $H_t(a)$ chỉ có ý nghĩa tương đối để tính xác suất, không dự đoán phần thưởng.

## 10. Giải thích bằng lời của bạn

1. Vì sao một tác nhân chỉ khai thác có thể không bao giờ biết mình đang chọn sai?
2. Khi nào bạn chấp nhận $\varepsilon$ lớn, và khi nào muốn nó nhỏ?
3. Số hạng căn bậc hai trong UCB thay đổi thế nào khi một hành động bị bỏ quên lâu?
4. Nêu một tình huống đời thường là bài toán liên kết. Đâu là tình huống, hành động và phần thưởng?

## 11. Câu hỏi ôn tập

### Câu 1

Quy tắc cập nhật gia tăng theo trung bình mẫu cho giá trị hành động là gì?

A. $Q_{n+1} = Q_n - \frac{1}{n}[R_n - Q_n]$  
B. $Q_{n+1} = Q_n + \frac{1}{n}[Q_n]$  
C. $Q_{n+1} = Q_n + \frac{1}{n}[R_n - Q_n]$  
D. $Q_{n+1} = Q_n + \frac{1}{n}[R_n + Q_n]$  

**Đáp án:** C. **Giải thích:** ước lượng mới bằng ước lượng cũ cộng một phần của sai số $R_n - Q_n$. A đi ngược hướng sai số, B không dùng phần thưởng, D cộng phần thưởng với ước lượng thay vì lấy hiệu.

### Câu 2

Một ước lượng bắt đầu ở 0 và được cập nhật bằng $q_{n+1} = q_n + \alpha_n[R_n - q_n]$. Ba phần thưởng đều bằng 8, ước lượng lần lượt là 4, 6, 7. Kích thước bước nào đã được dùng?

A. $1.0$  
B. $1/2$  
C. $1/8$  
D. $1/(t-1)$, với lần đầu ở $t = 2$  

**Đáp án:** B. **Giải thích:** mỗi lần ước lượng đi đúng nửa khoảng cách đến 8. Với $1.0$ hoặc $1/(t-1)$, ước lượng bằng 8 ngay lần đầu. Với $1/8$, lần đầu chỉ được 1.

### Câu 3

Với quy tắc $q_{n+1} = q_n + \alpha_n[R_n - q_n]$, những phát biểu nào đúng? (chọn nhiều)

A. Khi $\alpha_n = 1$, ước lượng mới luôn bằng phần thưởng vừa nhận.  
B. Khi $\alpha_n = 1/8$, ước lượng bám theo mục tiêu mới nhanh hơn so với $1/2$.  
C. Khi $\alpha_n = 1/n$, ước lượng là trung bình của các phần thưởng đã nhận.  
D. Khi $\alpha_n = 1/n$, mỗi phần thưởng mới ảnh hưởng ngày càng mạnh đến ước lượng.  

**Đáp án:** A, C. **Giải thích:** thay $\alpha_n = 1$ được $q_{n+1} = R_n$, còn $1/n$ cho trung bình mẫu. B sai vì bước nhỏ hơn thì bám chậm hơn. D sai vì $1/n$ giảm dần.

### Câu 4

Mô tả nào đúng về sự đánh đổi giữa khám phá và khai thác?

A. Cần thử để ước lượng tốt hơn và cần tận dụng để nhận thưởng, nhưng một bước khó làm cả hai.  
B. Cần tránh hành động tệ nhất, nên phải thử liên tục cho đến khi biết chắc đó là hành động nào.  
C. Cần khám phá cho đến khi biết chính xác mọi giá trị thật, sau đó mới được phép nhận phần thưởng.  
D. Cần chọn hành động tham lam ở mọi bước, vì việc đó tự làm mọi ước lượng trở nên chính xác.  

**Đáp án:** A. **Giải thích:** mục tiêu là tổng phần thưởng lớn, nên phải cân giữa thông tin và lợi ích trước mắt. B đặt sai mục tiêu. C không khả thi với số mẫu hữu hạn và vẫn nhận thưởng khi khám phá. D sai vì hành động không được chọn thì ước lượng không đổi.

### Câu 5

Trên 10-armed testbed chạy 1000 bước, vì sao $\varepsilon = 0.1$ thường cho kết quả tốt hơn $\varepsilon = 0.01$?

A. Vì $\varepsilon = 0.01$ khám phá quá nhiều nên thường xuyên rơi vào các hành động xấu.  
B. Vì $0.1$ là giá trị tối ưu của $\varepsilon$ cho mọi bài toán và mọi số bước chạy.  
C. Vì $\varepsilon = 0.1$ có trần xác suất chọn hành động tối ưu cao hơn khi chạy rất lâu.  
D. Vì $\varepsilon = 0.01$ khám phá ít nên lâu tìm ra hành động tốt nhất.  

**Đáp án:** D. **Giải thích:** trong khoảng thời gian ngắn, khám phá nhiều hơn giúp tìm ra hành động tốt sớm hơn. A ngược thực tế, B không có cơ sở, C sai vì trần của $0.1$ thấp hơn trần của $0.01$.

### Câu 6

Câu tự luận: khám phá có ích, vậy vì sao trên 10-armed testbed chạy 1000 bước, tác nhân tham lam ($\varepsilon = 0$) vẫn có thể đạt phần thưởng trung bình cao hơn tác nhân có $\varepsilon = 0.4$?

**Đáp án:** Tác nhân với $\varepsilon = 0.4$ khám phá quá thường xuyên, nên dù đã tìm ra hành động tốt nhất nó vẫn liên tục chọn hành động kém hơn. Với 10 hành động, xác suất chọn hành động tối ưu của nó tối đa chỉ là $0.6 + 0.4/10 = 0.64$. Điều này không có nghĩa tác nhân tham lam luôn tìm được hành động tối ưu.

### Câu 7

Dùng UCB với $c = 2$ và lấy $\ln t = 4$. Hành động X có $Q = 2.0$, $N = 25$; Y có $Q = 1.0$, $N = 4$; Z có $Q = 1.9$, $N = 25$. Hành động nào được chọn?

A. X, vì có ước lượng giá trị cao nhất  
B. Z, vì đã được thử đủ nhiều lần  
C. Y, vì có tổng điểm cao nhất  
D. X và Y, vì hai tổng điểm bằng nhau  

**Đáp án:** C. **Giải thích:** điểm của X là $2.0 + 2 \times 0.4 = 2.8$, của Y là $1.0 + 2 \times 1 = 3.0$, của Z là $1.9 + 2 \times 0.4 = 2.7$. A chỉ xét $Q$, B hiểu ngược vai trò của số lần thử, D tính sai vì hai điểm khác nhau.

### Câu 8

Đúng hay sai: khi dùng trung bình mẫu, giá trị khởi tạo +5 của một hành động không còn nằm trong ước lượng của nó sau lần cập nhật đầu tiên.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** lần đầu có $\alpha_1 = 1$, nên $Q_2 = 5 + (R_1 - 5) = R_1$. Với kích thước bước hằng số nhỏ hơn 1, giá trị +5 mới còn ảnh hưởng và giảm dần.

## 12. Tóm tắt kiến thức

- Khám phá làm ước lượng tốt hơn, khai thác nhận thưởng theo hiểu biết hiện tại; một bước thường không làm được cả hai.
- Epsilon-greedy khai thác với xác suất $1-\varepsilon$ và chọn ngẫu nhiên với xác suất $\varepsilon$.
- Khởi tạo lạc quan thúc đẩy khám phá lúc đầu, không hợp để theo dõi môi trường thay đổi.
- UCB cộng thêm điểm cho hành động ít mẫu; gradient bandit học độ ưu tiên và chọn theo softmax.
- Bài toán liên kết cần học chính sách theo tình huống.
- Kết quả trên mô phỏng không tự động đúng ngoài thực tế.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng.
- Tự đọc thêm: Reinforcement Learning: An Introduction (Sutton và Barto), chương Multi-armed Bandits; các khái niệm regret, contextual bandit, Thompson sampling, sim-to-real gap.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Giới thiệu và bandit](./05-on-tap-gioi-thieu-va-bandit.md). Bài này giúp bạn củng cố các khái niệm của module trước khi chuyển sang quá trình quyết định Markov.

<!-- KIEM-TRA: Bốn câu hỏi về kích thước bước trong đề gốc dựa trên đồ thị đã mất nên không xác định được đáp án của từng hình; đã thay bằng bài thực hành ghép bốn dãy số và các câu ôn tập 2, 3 tự đứng được. -->
