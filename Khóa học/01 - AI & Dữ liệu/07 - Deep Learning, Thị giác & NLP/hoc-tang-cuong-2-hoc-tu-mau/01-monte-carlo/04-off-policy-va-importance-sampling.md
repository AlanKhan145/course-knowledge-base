---
id: "rl2--04"
title: "Off-policy và importance sampling"
description: "Sau bài này, bạn ước lượng được giá trị của một chính sách từ dữ liệu do chính sách khác tạo ra bằng importance sampling và cài đặt được điều khiển Monte Carlo off-policy."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "off-policy", "importance-sampling"]
objectives:
  - "Phân biệt on-policy với off-policy, chính sách mục tiêu với chính sách hành vi, và kiểm tra được giả định bao phủ"
  - "Tính được tỉ lệ importance sampling của một đoạn hành trình"
  - "So sánh importance sampling thông thường và có trọng số về độ thiên lệch và phương sai"
  - "Vận dụng công thức cập nhật từng phần để dự đoán và điều khiển Monte Carlo off-policy"
prerequisites:
  - "Bài trước: Điều khiển Monte Carlo: exploring starts và chính sách epsilon-soft"
assessment: true
---

# Off-policy và importance sampling

> [!SUMMARY] Tóm tắt nhanh
> Off-policy cho phép học về một chính sách trong khi dữ liệu lại do một chính sách khác tạo ra. Importance sampling là phép hiệu chỉnh giúp return thu được từ chính sách này dùng được cho chính sách kia.

## 1. Tổng quan

Muốn tìm hành động tốt, tác nhân phải thử cả những hành động chưa chắc tốt. Nhưng chính sách ta muốn đánh giá hay tối ưu lại thường không nên thử lung tung như vậy. Phương pháp off-policy giải quyết mâu thuẫn này bằng cách tách hai vai trò: một chính sách đi thu thập dữ liệu, một chính sách được học. Bài này nối tiếp phần điều khiển Monte Carlo với chính sách epsilon-soft và khép lại các kỹ thuật chính của Monte Carlo trước bài ôn tập.

## 2. Mục tiêu học tập

- [ ] Phân biệt on-policy với off-policy, chính sách mục tiêu với chính sách hành vi, và kiểm tra được giả định bao phủ.
- [ ] Tính được tỉ lệ importance sampling của một đoạn hành trình.
- [ ] So sánh importance sampling thông thường và có trọng số về độ thiên lệch và phương sai.
- [ ] Vận dụng công thức cập nhật từng phần để dự đoán và điều khiển Monte Carlo off-policy.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [Điều khiển Monte Carlo: exploring starts và chính sách epsilon-soft](./03-dieu-khien-monte-carlo-exploring-starts-va-chinh.md).

Hai khái niệm cần nhớ:

- **Return** $G_t = R_{t+1} + \gamma R_{t+2} + \dots + \gamma^{T-t-1} R_T$ là tổng phần thưởng có chiết khấu từ bước $t$ đến khi episode kết thúc.
- Monte Carlo ước lượng $v_\pi(s)$ hoặc $q_\pi(s,a)$ bằng trung bình các return quan sát được.

## 4. Thử đoán trước

1. Giả sử bạn chỉ có nhật ký của một robot đi ngẫu nhiên. Bạn có đánh giá được một chính sách luôn đi về bên phải không?
2. Nếu robot đó chưa bao giờ đi sang phải ở một ô nào đó, chuyện gì xảy ra?
3. Một hành động mà chính sách cần đánh giá chọn thường xuyên gấp đôi chính sách thu dữ liệu. Return đi sau hành động đó nên được tính nặng hơn hay nhẹ đi?

## 5. Kiến thức cốt lõi

### 5.1. On-policy và off-policy

Phương pháp **on-policy** (học trên chính sách đang dùng) đánh giá hoặc cải thiện chính chính sách đang được dùng để ra quyết định. Để vẫn khám phá, chính sách đó phải giữ một phần ngẫu nhiên, ví dụ epsilon-soft.

Phương pháp **off-policy** (học ngoài chính sách) đánh giá hoặc cải thiện một chính sách khác với chính sách tạo ra dữ liệu. Việc khám phá được giao cho chính sách thu dữ liệu, còn chính sách được học không bị buộc phải ngẫu nhiên.

| Tiêu chí | On-policy | Off-policy |
|---|---|---|
| Chính sách tạo dữ liệu | Chính sách đang học | Một chính sách khác |
| Cách đảm bảo khám phá | Chính sách đang học phải mềm | Chính sách thu dữ liệu lo việc khám phá |
| Hiệu chỉnh dữ liệu | Không cần | Cần, ví dụ importance sampling |
| Độ phức tạp và độ dao động | Đơn giản, ổn định hơn | Phức tạp hơn, thường dao động mạnh hơn |

### 5.2. Chính sách mục tiêu và chính sách hành vi

**Off-policy learning** (học off-policy) là học giá trị của một chính sách từ các episode do chính sách khác tạo ra.

- **Target policy** (chính sách mục tiêu) $\pi$ là chính sách ta muốn biết giá trị hoặc muốn tối ưu. Nó có thể ngẫu nhiên hoặc xác định.
- **Behavior policy** (chính sách hành vi) $b$ điều khiển tác nhân và thu thập kinh nghiệm. Nó thường là chính sách ngẫu nhiên để còn khám phá. Một số tài liệu ký hiệu nó là $\mu$.

Gọi là "off" vì ta học về $\pi$ mà không có trải nghiệm trực tiếp từ $\pi$. Dữ liệu nằm "ngoài" chính sách đang được học.

### 5.3. Giả định bao phủ

**Coverage** (giả định bao phủ) yêu cầu: hành động nào $\pi$ có thể chọn thì $b$ cũng phải có thể chọn.

$$\pi(a \mid s) > 0 \Rightarrow b(a \mid s) > 0$$

Lý do rất thực tế. Nếu $b$ không bao giờ thử một hành động, dữ liệu không chứa gì về hậu quả của nó. Không phép nhân trọng số nào tạo ra được thông tin chưa từng thu thập. Chiều ngược lại thì không bắt buộc: $b$ được phép thử những hành động mà $\pi$ không bao giờ chọn.

### 5.4. Importance sampling và tỉ lệ của một hành trình

**Importance sampling** (lấy mẫu tầm quan trọng) là kỹ thuật ước lượng kỳ vọng theo một phân phối khi chỉ có mẫu từ phân phối khác. Ở đây, ta dùng nó để điều chỉnh các return thu được dưới $b$ cho phù hợp với $\pi$.

Trọng số là tỉ lệ giữa xác suất một hành trình xảy ra dưới $\pi$ và dưới $b$. Xuất phát từ $S_t$, xác suất của phần còn lại $A_t, S_{t+1}, A_{t+1}, \dots, S_T$ theo $\pi$ là:

$$\prod_{k=t}^{T-1} \pi(A_k \mid S_k)\, p(S_{k+1} \mid S_k, A_k)$$

Chia cho biểu thức tương tự của $b$, các xác suất chuyển trạng thái $p$ giống nhau ở tử và mẫu nên triệt tiêu:

$$\rho_{t:T-1} = \prod_{k=t}^{T-1} \frac{\pi(A_k \mid S_k)}{b(A_k \mid S_k)}$$

Đây là **importance sampling ratio** (tỉ lệ lấy mẫu tầm quan trọng). Nó chỉ phụ thuộc hai chính sách và các hành động đã chọn, không cần biết mô hình môi trường. Nhờ đó:

$$\mathbb{E}_b\left[\rho_{t:T-1} G_t \mid S_t = s\right] = v_\pi(s)$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Xác suất của một hành trình không chỉ là tích các xác suất hành động, mà còn gồm xác suất chuyển trạng thái của môi trường. Phần sau chỉ biến mất khi lấy tỉ lệ. Ngoài ra, chính sách mục tiêu không nhất thiết là chính sách tối ưu: khi dự đoán, nó là chính sách bất kỳ cần đánh giá; khi điều khiển, ta mới cho nó tiến tới tối ưu.

### 5.5. Hai cách lấy trung bình

Giả sử ta có $n$ return $G_k$ bắt đầu từ trạng thái $s$, mỗi return kèm trọng số $W_k$ bằng tỉ lệ $\rho$ tương ứng.

**Ordinary importance sampling** (thông thường) cộng các return đã nhân trọng số rồi chia cho số lần $s$ được thăm:

$$V(s) = \frac{\sum_{k=1}^{n} W_k G_k}{n}$$

**Weighted importance sampling** (có trọng số) lấy trung bình có trọng số, tức chia cho tổng trọng số:

$$V(s) = \frac{\sum_{k=1}^{n} W_k G_k}{\sum_{k=1}^{n} W_k}$$

Nếu tổng trọng số bằng 0, ta giữ giá trị khởi tạo, thường là 0.

Khi chỉ có một return với $W_1 > 0$, ước lượng có trọng số bằng đúng $G_1$ vì $W_1$ triệt tiêu. Ước lượng thông thường thì bằng $W_1 G_1$, có thể lớn hơn hoặc nhỏ hơn $G_1$ rất nhiều.

## 6. Giải thích chi tiết

### 6.1. Vì sao nhân với tỉ lệ lại đúng

Hãy coi $\rho$ là hệ số "đại diện". Một hành trình hay gặp dưới $\pi$ nhưng hiếm dưới $b$ sẽ ít xuất hiện trong dữ liệu, nên mỗi lần xuất hiện phải được tính nặng hơn ($\rho > 1$). Hành trình mà $b$ tạo ra quá nhiều so với $\pi$ thì bị giảm nhẹ ($\rho < 1$). Hành trình mà $\pi$ không bao giờ đi có $\rho = 0$ và không đóng góp vào tử số.

### 6.2. Thiên lệch và phương sai

| Tiêu chí | Thông thường | Có trọng số |
|---|---|---|
| Mẫu số | Số lần thăm | Tổng trọng số |
| Độ thiên lệch với first-visit | Không thiên lệch | Có thiên lệch, giảm dần về 0 khi thêm dữ liệu |
| Phương sai | Cao, có thể vô hạn | Thường thấp hơn nhiều |
| Khi tỉ lệ rất lớn | Ước lượng có thể vọt ra giá trị cực đoan | Vẫn nằm trong khoảng các return có trọng số dương |

**Bias** (độ thiên lệch) là độ lệch giữa giá trị trung bình của ước lượng, qua nhiều lần làm lại thí nghiệm, và giá trị thật. **Variance** (phương sai) là mức ước lượng dao động giữa các lần đó.

Ước lượng có trọng số thiên lệch vì với ít dữ liệu, nó nghiêng về giá trị của $b$. Trường hợp một return cho thấy rõ: kết quả là $G_1$, mà kỳ vọng của $G_1$ là $v_b(s)$ chứ không phải $v_\pi(s)$.

Trong thực tế, người ta thường chọn bản có trọng số. Phương sai thấp và tính ổn định làm giảm rủi ro một vài hành trình có tỉ lệ lớn kéo lệch cả ước lượng, nên kết quả đáng tin cậy hơn khi dữ liệu hữu hạn.

> [!WARNING] Cảnh báo
> Tỉ lệ là một tích qua nhiều bước, nên episode càng dài thì tỉ lệ càng dễ rất lớn hoặc rất gần 0. Giả sử mỗi bước có tỉ số 2, sau 10 bước trọng số đã là 1024. Hãy để ý độ lớn của trọng số khi $\pi$ và $b$ khác nhau nhiều.

### 6.3. Cập nhật từng phần

Lưu toàn bộ return rồi tính lại trung bình thì tốn bộ nhớ. Với bản có trọng số, sau $n-1$ return ta có:

$$V_n = \frac{\sum_{k=1}^{n-1} W_k G_k}{\sum_{k=1}^{n-1} W_k}, \quad n \ge 2$$

Gọi $C_n$ là tổng trọng số của $n$ return đầu tiên. Khi nhận return thứ $n$:

$$V_{n+1} = V_n + \frac{W_n}{C_n}\left(G_n - V_n\right), \quad n \ge 1$$

$$C_{n+1} = C_n + W_{n+1}, \quad C_0 = 0$$

$V_1$ là giá trị tùy ý, và bị ghi đè ngay ở lần cập nhật đầu vì $W_1 / C_1 = 1$. Hệ số $W_n / C_n$ cho biết return mới chiếm bao nhiêu phần trong tổng trọng số đã thấy.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Hệ số cập nhật là thương $W_n / C_n$, không phải tích $C_n W_n$.

### 6.4. Dự đoán off-policy

Thuật toán ước lượng $Q \approx q_\pi$, duyệt mỗi episode từ cuối về đầu:

1. Khởi tạo $Q(s,a)$ tùy ý, $C(s,a) = 0$ cho mọi cặp. Chọn $\pi$ cần đánh giá và một $b$ mềm, bao phủ $\pi$.
2. Lặp mãi: sinh episode $S_0, A_0, R_1, \dots, S_{T-1}, A_{T-1}, R_T, S_T$ bằng $b$. Đặt $G = 0$, $W = 1$.
3. Với $t = T-1, T-2, \dots, 0$:
   - $G \leftarrow \gamma G + R_{t+1}$
   - $C(S_t,A_t) \leftarrow C(S_t,A_t) + W$
   - $Q(S_t,A_t) \leftarrow Q(S_t,A_t) + \frac{W}{C(S_t,A_t)}\left[G - Q(S_t,A_t)\right]$
   - $W \leftarrow W \cdot \frac{\pi(A_t \mid S_t)}{b(A_t \mid S_t)}$
   - Nếu $W = 0$ thì thoát vòng lặp trong.

Để ý thứ tự: $Q$ được cập nhật trước, $W$ được nhân sau. Khi đánh giá cặp $(S_t, A_t)$, hành động $A_t$ đã được cho sẵn nên không cần hiệu chỉnh. Chỉ các hành động từ bước $t+1$ trở đi mới vào trọng số. Thuật toán này cập nhật ở mọi lần thăm (every-visit), nên có thiên lệch nhỏ, giảm dần về 0 khi số episode tăng.

### 6.5. Điều khiển off-policy

Để tìm chính sách tốt nhất, cho $\pi$ là chính sách tham lam theo $Q$, còn $b$ là một chính sách mềm bất kỳ.

1. Khởi tạo $Q(s,a)$ tùy ý, $C(s,a) = 0$, $\pi(s) = \arg\max_a Q(s,a)$.
2. Lặp mãi: sinh episode bằng $b$. Đặt $G = 0$, $W = 1$.
3. Với $t = T-1, \dots, 0$:
   - $G \leftarrow \gamma G + R_{t+1}$
   - $C(S_t,A_t) \leftarrow C(S_t,A_t) + W$
   - $Q(S_t,A_t) \leftarrow Q(S_t,A_t) + \frac{W}{C(S_t,A_t)}\left[G - Q(S_t,A_t)\right]$
   - $\pi(S_t) \leftarrow \arg\max_a Q(S_t,a)$, hòa thì phá theo một quy tắc nhất quán
   - Nếu $A_t \ne \pi(S_t)$ thì thoát vòng lặp trong
   - $W \leftarrow W \cdot \frac{1}{b(A_t \mid S_t)}$

```mermaid
flowchart TD
    A["Sinh một episode bằng b"] --> B["Đặt G bằng 0 và W bằng 1"]
    B --> C["Lấy bước t từ cuối lên"]
    C --> D["Cập nhật G, C và Q"]
    D --> E["Chọn lại hành động tham lam tại S_t"]
    E --> F{"A_t còn là hành động tham lam?"}
    F -->|"Không"| A
    F -->|"Có"| G["Chia W cho xác suất b của A_t"]
    G --> H{"Còn bước phía trước?"}
    H -->|"Có"| C
    H -->|"Không"| A
```

Vì $\pi$ là chính sách xác định, $\pi(A_t \mid S_t)$ chỉ bằng 1 hoặc 0. Bằng 0 thì mọi trọng số ở các bước sớm hơn cũng bằng 0, nên dừng luôn. Bằng 1 thì tỉ số là $1 / b(A_t \mid S_t)$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Bước kiểm tra $A_t \ne \pi(S_t)$ là bắt buộc. Chỉ kiểm tra $W = 0$ là không đủ, vì phép nhân với $1 / b(A_t \mid S_t)$ không bao giờ cho ra 0.

> [!TIP] Mẹo
> Thuật toán chỉ học từ đoạn đuôi của mỗi episode, nơi các hành động phía sau đều là tham lam. Nếu $b$ hay chọn hành động không tham lam, các trạng thái ở đầu episode học rất chậm. Dùng $b$ là epsilon-greedy theo $Q$ hiện tại với $\varepsilon$ vừa phải thường giúp đoạn đuôi dài hơn mà vẫn khám phá.

## 7. Ví dụ minh họa

Ví dụ minh họa: từ trạng thái $s$, mỗi episode gồm đúng hai bước, mỗi bước chọn Trái hoặc Phải, $\gamma = 1$. Chính sách hành vi chọn mỗi hướng với xác suất 0,5. Chính sách mục tiêu chọn Phải với xác suất 0,8 và Trái với xác suất 0,2 ở mọi bước. Cần ước lượng $v_\pi(s)$ từ ba episode.

**Bước 1: tính tỉ số từng bước.** Phải có tỉ số $0{,}8 / 0{,}5 = 1{,}6$. Trái có tỉ số $0{,}2 / 0{,}5 = 0{,}4$. Giả định bao phủ thỏa vì $b$ chọn được cả hai hướng.

**Bước 2: nhân các tỉ số trong mỗi episode.** Cần nhân vì return phụ thuộc vào cả hai lựa chọn.

| Episode | Hành động | Return $G$ | Trọng số $W$ | $WG$ |
|---|---|---|---|---|
| 1 | Phải, Phải | 10 | 2,56 | 25,6 |
| 2 | Phải, Trái | 5 | 0,64 | 3,2 |
| 3 | Trái, Trái | 2 | 0,16 | 0,32 |

**Bước 3: lấy trung bình theo hai cách** (tính tay).

- Thông thường: $(25{,}6 + 3{,}2 + 0{,}32) / 3 \approx 9{,}71$.
- Có trọng số: $29{,}12 / 3{,}36 \approx 8{,}67$.
- Trung bình không hiệu chỉnh: $(10 + 5 + 2) / 3 \approx 5{,}67$. Con số này phản ánh cách đi của $b$, không phải của $\pi$.

Cả hai ước lượng hiệu chỉnh đều cao hơn 5,67, hợp lý vì $\pi$ thích đi Phải và episode đi Phải cho return cao. Nếu chỉ có episode 1, bản thông thường cho 25,6, vượt xa mọi return từng thấy, còn bản có trọng số cho đúng 10.

**Bước 4: kiểm tra bằng cập nhật từng phần.**

| Return thứ | $C$ sau khi cộng | Phép cập nhật | $V$ mới |
|---|---|---|---|
| 1 | 2,56 | $0 + (2{,}56/2{,}56)(10 - 0)$ | 10 |
| 2 | 3,20 | $10 + (0{,}64/3{,}20)(5 - 10)$ | 9 |
| 3 | 3,36 | $9 + (0{,}16/3{,}36)(2 - 9)$ | 8,67 |

Kết quả trùng với cách tính gộp, mà chỉ cần nhớ hai số $V$ và $C$.

## 8. Thực hành

**Đề bài.** Chạy tay thuật toán điều khiển off-policy cho một episode. Mỗi trạng thái có hai hành động L và R, $b$ chọn mỗi hành động với xác suất 0,5, $\gamma = 0{,}9$. Mọi $C$ bằng 0. Mọi $Q$ bằng 0, riêng $Q(y, R) = 20$. Khi hai giá trị $Q$ bằng nhau, chọn R.

Episode: ở $x$ chọn L, nhận 1, sang $y$; ở $y$ chọn L, nhận 2, sang $z$; ở $z$ chọn R, nhận 10, kết thúc.

- [ ] Tính $G$, $C$, $Q$ và $W$ ở từng bước, đi từ cuối về đầu.
- [ ] Chỉ ra vòng lặp dừng ở bước nào và cặp nào không được cập nhật.
- [ ] Làm lại với $Q(y, R) = 5$ thay cho 20.
- [ ] So sánh với đoạn mã dưới đây.

```python
from collections import defaultdict

ACTIONS = ["R", "L"]  # hòa thì max chọn phần tử đứng trước là R
Q = defaultdict(float)
C = defaultdict(float)

def greedy(s):
    return max(ACTIONS, key=lambda a: Q[(s, a)])

def learn(episode, gamma=0.9):
    """episode là list các bộ (s, a, r, b_prob), r là thưởng sau khi làm a."""
    G, W = 0.0, 1.0
    for s, a, r, b_prob in reversed(episode):
        G = gamma * G + r
        C[(s, a)] += W
        Q[(s, a)] += W / C[(s, a)] * (G - Q[(s, a)])
        if a != greedy(s):
            break
        W /= b_prob

Q[("y", "R")] = 20.0
learn([("x", "L", 1, 0.5), ("y", "L", 2, 0.5), ("z", "R", 10, 0.5)])
```

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Trường hợp $Q(y,R) = 20$:**

- $t = 2$: $G = 10$, $C(z,R) = 1$, $Q(z,R) = 10$. Hành động tham lam ở $z$ là R, trùng $A_2$, nên $W = 2$.
- $t = 1$: $G = 0{,}9 \cdot 10 + 2 = 11$, $C(y,L) = 2$, $Q(y,L) = 11$. Vì $Q(y,R) = 20 > 11$, hành động tham lam là R, khác $A_1 = L$. Vòng lặp dừng.
- Cặp $(x, L)$ không được cập nhật, $Q(x,L)$ vẫn bằng 0.

**Trường hợp $Q(y,R) = 5$:**

- $t = 2$ như trên.
- $t = 1$: $Q(y,L) = 11 > 5$ nên L là tham lam, trùng $A_1$, $W = 4$.
- $t = 0$: $G = 0{,}9 \cdot 11 + 1 = 10{,}9$, $C(x,L) = 4$, $Q(x,L) = 10{,}9$. L là tham lam ở $x$, $W = 8$, hết episode.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chính sách mục tiêu với chính sách hành vi** — $b$ là chính sách sinh ra hành động trong dữ liệu, $\pi$ là chính sách được đánh giá. Trong tỉ số, $\pi$ ở tử, $b$ ở mẫu.
- **Nhầm mẫu số của hai ước lượng** — bản thông thường chia cho số lần thăm, bản có trọng số chia cho tổng trọng số.
- **Nhầm trọng số của $V(S_t)$ với trọng số của $Q(S_t, A_t)$** — $V(S_t)$ dùng tỉ số từ bước $t$; $Q(S_t, A_t)$ chỉ dùng tỉ số từ bước $t+1$.
- **Nhầm giả định bao phủ với yêu cầu hai chính sách giống nhau** — $b$ chỉ cần có xác suất dương ở nơi $\pi$ có xác suất dương, giá trị xác suất có thể khác xa.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài:

1. Off-policy khác on-policy ở đâu, và khi nào việc tách hai chính sách có ích?
2. Vì sao xác suất chuyển trạng thái biến mất khỏi tỉ lệ importance sampling?
3. Vì sao bản có trọng số ổn định hơn, và cái giá phải trả là gì?
4. Vì sao điều khiển off-policy phải dừng khi gặp một hành động không tham lam?

## 11. Câu hỏi ôn tập

### Câu 1

Trong học off-policy, chính sách hành vi dùng để làm gì?

A. Là chính sách mà ta muốn ước lượng hàm giá trị  
B. Điều khiển tác nhân và sinh ra kinh nghiệm để học  
C. Luôn chọn hành động tham lam theo ước lượng hiện tại  
D. Cung cấp xác suất chuyển trạng thái của môi trường  

**Đáp án:** B. **Giải thích:** Chính sách hành vi là chính sách thực sự được chạy để thu dữ liệu. A mô tả chính sách mục tiêu. C sai vì chính sách hành vi cần khám phá. D sai vì xác suất chuyển thuộc về môi trường, không thuộc chính sách.

### Câu 2

Tại trạng thái s, chính sách mục tiêu chọn Lên với xác suất 0,3, Xuống với xác suất 0,7 và không bao giờ chọn Trái. Chính sách hành vi nào sau đây thỏa giả định bao phủ tại s?

A. Lên 0; Xuống 0,5; Trái 0,5  
B. Lên 0,5; Xuống 0; Trái 0,5  
C. Lên 0,1; Xuống 0,9; Trái 0  
D. Lên 0; Xuống 1; Trái 0  

**Đáp án:** C. **Giải thích:** C cho xác suất dương cho cả Lên và Xuống, còn Trái không bắt buộc vì chính sách mục tiêu không chọn nó. A và D không bao giờ chọn Lên. B không bao giờ chọn Xuống.

### Câu 3

Một episode có hai bước. Xác suất của hai hành động đã chọn là 0,6 và 0,5 theo chính sách mục tiêu, là 0,3 và 0,25 theo chính sách hành vi. Return bằng 3. Chỉ với episode này, ước lượng thông thường và ước lượng có trọng số lần lượt bằng bao nhiêu?

A. 3 và 12  
B. 12 và 12  
C. 4 và 3  
D. 12 và 3  

**Đáp án:** D. **Giải thích:** Tỉ lệ là (0,6 / 0,3) × (0,5 / 0,25) = 4. Ước lượng thông thường là 4 × 3 / 1 = 12, ước lượng có trọng số là 4 × 3 / 4 = 3. A đảo thứ tự, B quên chia cho tổng trọng số ở ước lượng thứ hai, C nhầm tỉ lệ với ước lượng.

### Câu 4

Những nhận định nào đúng khi so sánh hai loại importance sampling dùng first-visit? (chọn nhiều)

A. Ước lượng thông thường không thiên lệch  
B. Ước lượng có trọng số không thiên lệch với mọi số mẫu  
C. Ước lượng có trọng số thường có phương sai thấp hơn  
D. Ước lượng thông thường luôn nằm trong khoảng các return đã thấy  

**Đáp án:** A, C. **Giải thích:** Bản thông thường không thiên lệch nhưng phương sai cao; bản có trọng số đổi một chút thiên lệch lấy phương sai thấp. B sai vì bản có trọng số thiên lệch khi số mẫu hữu hạn. D sai vì tỉ lệ lớn hơn 1 có thể đẩy ước lượng thông thường ra ngoài khoảng đó.

### Câu 5

Đúng hay sai: Muốn tính tỉ lệ importance sampling của một hành trình, ta phải biết xác suất chuyển trạng thái của môi trường.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Xác suất chuyển trạng thái xuất hiện ở cả tử và mẫu nên triệt tiêu. Chỉ cần xác suất chọn hành động của hai chính sách.

### Câu 6

Trong điều khiển Monte Carlo off-policy với chính sách mục tiêu tham lam, vì sao vòng lặp ngược dừng khi hành động đã chọn không còn là hành động tham lam?

A. Vì mọi trọng số cho các bước sớm hơn đều bằng 0  
B. Vì chính sách hành vi không còn bao phủ chính sách mục tiêu từ đó  
C. Vì return tại các bước sớm hơn không còn tính được nữa  
D. Vì bảng Q đã hội tụ tại mọi trạng thái đứng trước bước đó  

**Đáp án:** A. **Giải thích:** Chính sách mục tiêu gán xác suất 0 cho hành động không tham lam, nên tích tỉ số bằng 0. B sai vì bao phủ là tính chất của hai chính sách, không mất đi giữa episode. C sai vì return vẫn tính được. D không có cơ sở.

### Câu 7

Vì sao trong thực tế người ta thường chọn importance sampling có trọng số thay vì loại thông thường?

**Đáp án:** Ước lượng có trọng số có phương sai thấp hơn nhiều và ổn định hơn, vì một hành trình có tỉ lệ rất lớn không thể đẩy kết quả ra ngoài khoảng các return đã quan sát. Đổi lại nó có thiên lệch khi dữ liệu hữu hạn, nhưng thiên lệch này giảm dần về 0 khi có thêm mẫu.

### Câu 8

Một ước lượng có trọng số đang bằng 6 với tổng trọng số bằng 3. Một return mới bằng 10 có trọng số 1. Sau khi cập nhật, ước lượng bằng bao nhiêu?

A. 8  
B. 7  
C. 10  
D. 9  

**Đáp án:** B. **Giải thích:** Tổng trọng số mới là 3 + 1 = 4, nên ước lượng mới là 6 + (1/4)(10 − 6) = 7. A là trung bình cộng đơn giản của 6 và 10. C chỉ lấy return mới. D đặt nhầm phần lớn trọng số vào return mới.

## 12. Tóm tắt kiến thức

- On-policy học chính chính sách đang ra quyết định; off-policy học chính sách mục tiêu $\pi$ từ dữ liệu của chính sách hành vi $b$.
- Giả định bao phủ: $\pi(a \mid s) > 0$ thì $b(a \mid s) > 0$.
- Tỉ lệ $\rho_{t:T-1}$ là tích các tỉ số $\pi / b$, không cần mô hình môi trường.
- Bản thông thường không thiên lệch (với first-visit) nhưng phương sai cao; bản có trọng số thiên lệch nhẹ, ổn định hơn và thường được ưa dùng.
- Cập nhật từng phần: cộng $W$ vào $C$, rồi dịch ước lượng về phía $G$ một đoạn $W / C$.
- Điều khiển off-policy giữ $\pi$ tham lam, $b$ mềm, và dừng vòng lặp ngược khi gặp hành động không tham lam.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: Sutton và Barto, Reinforcement Learning: An Introduction, chương Monte Carlo Methods; importance sampling trong thống kê; discounting-aware importance sampling; per-decision importance sampling.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Phương pháp Monte Carlo](./05-on-tap-phuong-phap-monte-carlo.md) để ghép dự đoán, điều khiển và off-policy thành một bức tranh thống nhất trước khi chuyển sang học sai khác thời gian.
