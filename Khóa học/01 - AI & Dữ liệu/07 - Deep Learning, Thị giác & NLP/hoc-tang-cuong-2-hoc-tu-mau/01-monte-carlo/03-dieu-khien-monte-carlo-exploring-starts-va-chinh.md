---
id: "rl2--03"
title: "Điều khiển Monte Carlo: exploring starts và chính sách epsilon-soft"
description: "Sau bài này, bạn cài đặt được điều khiển Monte Carlo với exploring starts hoặc chính sách epsilon-soft và biết khi nào dùng cách nào."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "exploring-starts", "epsilon-soft", "policy-improvement"]
objectives:
  - "Giải thích vòng lặp đánh giá và cải thiện chính sách trong điều khiển Monte Carlo"
  - "Vận dụng Monte Carlo ES để cập nhật giá trị hành động và chính sách qua từng episode"
  - "Tính xác suất chọn hành động của chính sách epsilon-greedy"
  - "So sánh exploring starts với chính sách epsilon-soft về giả định, ưu điểm và hạn chế"
prerequisites:
  - "Bài trước: Dự đoán Monte Carlo: first-visit và every-visit"
assessment: true
---

# Điều khiển Monte Carlo: exploring starts và chính sách epsilon-soft

> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ cách dùng lợi tức thu được từ các episode để tìm chính sách tốt, không cần mô hình của môi trường. Khó khăn chính là khám phá, được giải quyết bằng exploring starts hoặc chính sách epsilon-soft.

## 1. Tổng quan

Dự đoán Monte Carlo trả lời câu hỏi: một chính sách cho trước tốt đến mức nào. **Control** (điều khiển) đặt câu hỏi khó hơn: làm sao tìm ra chính sách tốt nhất. Ý tưởng là xen kẽ việc ước lượng giá trị hành động từ kinh nghiệm với việc sửa chính sách theo ước lượng đó. Vấn đề là hành động nào không bao giờ được thử thì không bao giờ có dữ liệu. Đây là bài cuối của phần Monte Carlo on-policy, trước khi chuyển sang off-policy.

## 2. Mục tiêu học tập

- [ ] Giải thích vòng lặp đánh giá và cải thiện chính sách trong điều khiển Monte Carlo.
- [ ] Vận dụng Monte Carlo ES để cập nhật giá trị hành động và chính sách qua từng episode.
- [ ] Tính xác suất chọn hành động của chính sách epsilon-greedy.
- [ ] So sánh exploring starts với chính sách epsilon-soft về giả định, ưu điểm và hạn chế.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Dự đoán Monte Carlo: first-visit và every-visit](./02-du-doan-monte-carlo-first-visit-va-every-visit.md). Hai điều cần nhớ:

- **Return** (lợi tức) là tổng phần thưởng có chiết khấu từ bước $t$ đến hết episode: $G_t = R_{t+1} + \gamma G_{t+1}$.
- Monte Carlo ước lượng giá trị bằng trung bình các lợi tức quan sát được. First-visit chỉ lấy lợi tức sau lần gặp đầu tiên trong mỗi episode.

## 4. Thử đoán trước

1. Nếu chính sách luôn chọn cùng một hành động ở một trạng thái, bạn học được gì về các hành động còn lại?
2. Có nên đợi ước lượng giá trị thật chính xác rồi mới sửa chính sách không?
3. Một xe tự lái có thể bắt đầu học từ bất kỳ tình huống nào kèm bất kỳ thao tác nào không?

## 5. Kiến thức cốt lõi

### 5.1. Lặp chính sách tổng quát với Monte Carlo

**Generalized Policy Iteration** (GPI, lặp chính sách tổng quát) luân phiên hai việc:

- **Policy evaluation** (đánh giá chính sách, ký hiệu E): ước lượng $q_{\pi}$ bằng dự đoán Monte Carlo.
- **Policy improvement** (cải thiện chính sách, ký hiệu I): làm chính sách tham lam theo giá trị hiện có.

$$\pi_{k+1}(s) = \arg\max_{a} q_{\pi_k}(s,a)$$

Quy trình gồm bốn bước:

1. Bắt đầu với một chính sách tùy ý $\pi_0$.
2. Đánh giá để nhận được $q_{\pi_0}$.
3. Cải thiện để có chính sách mới $\pi_1$.
4. Lặp lại bước 2 và 3 cho đến khi đạt chính sách tối ưu $\pi_*$ và hàm giá trị hành động tối ưu $q_*$.

```mermaid
flowchart LR
    A["Chính sách π"] --> B["Sinh episode theo π"]
    B --> C["Tính lợi tức G"]
    C --> D["Cập nhật Q bằng trung bình"]
    D --> E["Tham lam hóa theo Q"]
    E --> A
```

Ta học $q(s,a)$ thay vì $v(s)$ vì không có mô hình. Chỉ biết $v(s)$ thì muốn chọn hành động phải biết hành động đó dẫn tới đâu. Có $q(s,a)$ thì chỉ cần lấy hành động có giá trị cao nhất.

### 5.2. Định lý cải thiện chính sách

**Policy Improvement Theorem** (định lý cải thiện chính sách): cho hai chính sách xác định $\pi$ và $\pi'$. Nếu với mọi $s \in \mathcal{S}$:

$$q_{\pi}(s, \pi'(s)) \ge v_{\pi}(s)$$

thì $\pi'$ tốt hơn hoặc ít nhất không kém $\pi$, tức là với mọi $s \in \mathcal{S}$:

$$v_{\pi'}(s) \ge v_{\pi}(s)$$

Nói đơn giản: nếu ở mọi trạng thái, làm theo $\pi'$ một bước rồi quay về $\pi$ đã không thiệt, thì làm theo $\pi'$ mãi cũng không thiệt. Chính sách tham lam thỏa điều kiện này, vì giá trị của hành động lớn nhất không thể nhỏ hơn trung bình theo $\pi$. Định lý là cơ sở để điều khiển Monte Carlo tiến dần tới chính sách tối ưu.

### 5.3. Hai giả định và cách nới lỏng

Lập luận hội tụ lý tưởng dựa trên hai giả định:

- Episode có **exploring starts** (khởi đầu khám phá): mọi cặp trạng thái và hành động đều có xác suất lớn hơn 0 được chọn làm điểm xuất phát.
- Đánh giá chính sách được thực hiện với số episode vô hạn.

Giả định thứ hai không thể thực hiện đúng nghĩa. Có hai cách làm thực tế:

- **Cách 1:** dùng số episode đủ lớn ở mỗi lượt đánh giá để ước lượng đủ gần giá trị thật.
- **Cách 2:** luân phiên đánh giá và cải thiện mà không đợi đánh giá xong. Cách phổ biến là sau mỗi episode, cập nhật $Q$ rồi sửa chính sách ngay ở các trạng thái vừa đi qua.

### 5.4. Monte Carlo ES

**Monte Carlo ES** (Monte Carlo với exploring starts) là phương pháp học tăng cường ước lượng $Q(s,a)$ cho từng cặp trạng thái và hành động từ các episode, rồi cải thiện chính sách theo các giá trị đó. Nó đi theo cách 2.

Mã giả:

1. Khởi tạo với mọi $s \in \mathcal{S}$, $a \in \mathcal{A}(s)$: $Q(s,a)$ tùy ý, $\pi(s)$ tùy ý, $Returns(s,a)$ là danh sách rỗng.
2. Lặp mãi, mỗi vòng một episode:
   - Chọn $S_0$ và $A_0$ sao cho mọi cặp đều có xác suất lớn hơn 0.
   - Sinh episode bắt đầu từ $S_0, A_0$, sau đó đi theo $\pi$.
   - Với mỗi cặp $(s,a)$ xuất hiện trong episode: lấy $G$ là lợi tức sau lần xuất hiện đầu tiên, thêm $G$ vào $Returns(s,a)$, đặt $Q(s,a)$ bằng trung bình của $Returns(s,a)$.
   - Với mỗi $s$ trong episode: $\pi(s) \leftarrow \arg\max_a Q(s,a)$.

Chú ý: $A_0$ được chọn để khám phá, không nhất thiết là hành động mà $\pi$ muốn làm. Từ bước thứ hai trở đi mới theo $\pi$.

### 5.5. Chính sách epsilon-soft

Muốn bỏ exploring starts, bản thân chính sách phải tự khám phá. Cần phân biệt:

- **Chính sách xác định** chỉ định đúng một hành động cho mỗi trạng thái.
- **Chính sách ngẫu nhiên** cho xác suất của từng hành động trong mỗi trạng thái.
- **Chính sách $\varepsilon$-soft** là chính sách ngẫu nhiên trong đó mọi hành động ở mọi trạng thái có xác suất ít nhất bằng một mức sàn:

$$\pi(a \mid s) \ge \frac{\varepsilon}{|\mathcal{A}(s)|}, \quad \varepsilon > 0$$

**$\varepsilon$-greedy** (tham lam có nhiễu) thường chọn hành động tốt nhất hiện biết, thỉnh thoảng chọn ngẫu nhiên. Nó là một trường hợp riêng trong lớp $\varepsilon$-soft rộng hơn:

$$\pi(a \mid s) = \begin{cases} 1 - \varepsilon + \dfrac{\varepsilon}{|\mathcal{A}(s)|} & \text{nếu } a = A^* \\[2mm] \dfrac{\varepsilon}{|\mathcal{A}(s)|} & \text{nếu } a \ne A^* \end{cases}$$

Ví dụ minh họa (tính tay): có 4 hành động và $\varepsilon = 0{,}2$. Mỗi hành động không tham lam có xác suất $0{,}05$. Hành động tham lam có xác suất $0{,}8 + 0{,}05 = 0{,}85$. Tổng là $0{,}85 + 3 \times 0{,}05 = 1$.

### 5.6. Điều khiển Monte Carlo với chính sách epsilon-soft

Chọn tham số nhỏ $\varepsilon > 0$. Khởi tạo một chính sách $\varepsilon$-soft tùy ý, $Q(s,a)$ tùy ý và $Returns(s,a)$ rỗng. Sau đó lặp mãi:

1. Sinh một episode theo $\pi$: $S_0, A_0, R_1, \ldots, S_{T-1}, A_{T-1}, R_T$.
2. Đặt $G \leftarrow 0$.
3. Duyệt $t = T-1, T-2, \ldots, 0$:
   - $G \leftarrow \gamma G + R_{t+1}$.
   - Nếu cặp $(S_t, A_t)$ không xuất hiện ở bước nào trước $t$:
     - Thêm $G$ vào $Returns(S_t, A_t)$ và lấy trung bình làm $Q(S_t, A_t)$.
     - $A^* \leftarrow \arg\max_a Q(S_t, a)$, nếu nhiều hành động bằng nhau thì chọn ngẫu nhiên.
     - Cập nhật $\pi(a \mid S_t)$ cho mọi $a$ theo công thức $\varepsilon$-greedy.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức cộng dồn được viết là $G \leftarrow \gamma G + R_{t+1}$, thay cho $G \leftarrow G + R_{t+1}$ (chỉ đúng khi $\gamma = 1$). Mã giả cũng nêu rõ điều kiện first-visit trước khi thêm lợi tức.

## 6. Giải thích chi tiết

### Vì sao khám phá là bắt buộc

Để so sánh các hành động, ta cần dữ liệu về tất cả chúng. Một chính sách tham lam có thể thử một hành động, thấy kết quả tạm ổn, rồi không bao giờ thử hành động khác. Vì vậy mọi hành động cần được chọn vô hạn lần khi số episode tăng vô hạn. Có ba hướng bảo đảm điều này:

- Exploring starts: khám phá nhờ điểm xuất phát.
- Chính sách $\varepsilon$-soft: khám phá ở từng bước thời gian.
- Off-policy: dùng một chính sách $b$ để khám phá và học về một chính sách $\pi$ khác. Đây là chủ đề của bài sau.

### Vì sao exploring starts thường không khả thi

Monte Carlo ES đòi hỏi khả năng bắt đầu từ mọi cặp trạng thái và hành động khả thi. Thiếu khả năng này, một số cặp có thể không được khám phá đủ và thuật toán hội tụ về lời giải không tối ưu. Việc lấy mẫu ngẫu nhiên cặp xuất phát cũng nhiều khi khó hoặc nguy hiểm. Với xe tự lái, ta phải đặt xe vào đủ loại cấu hình trên đường cao tốc đông đúc rồi ép nó thực hiện một thao tác bất kỳ. Điều đó không thực tế.

Exploring starts vẫn hữu ích khi bạn điều khiển được trạng thái đầu, chẳng hạn trong trình mô phỏng hoặc trò chơi cho phép đặt thế cờ tùy ý.

### Vì sao epsilon-greedy vẫn cải thiện được

Giả sử $\pi$ là một chính sách $\varepsilon$-soft và $\pi'$ là chính sách $\varepsilon$-greedy theo $q_{\pi}$. Trong số các chính sách tôn trọng mức sàn xác suất, $\pi'$ dồn nhiều xác suất nhất có thể vào hành động tốt nhất. Do đó:

$$\sum_a \pi'(a \mid s)\, q_{\pi}(s,a) \ge v_{\pi}(s)$$

Đây là dạng của định lý cải thiện chính sách cho chính sách ngẫu nhiên, nên $v_{\pi'} \ge v_{\pi}$. Ta không cần chuyển hẳn sang tham lam mới có cải thiện.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Riêng định lý cải thiện chính sách chỉ bảo đảm chính sách mới không kém chính sách cũ. Muốn đi tới tối ưu còn cần khám phá đủ và ước lượng giá trị tiến về đúng. Với Monte Carlo ES, nơi đánh giá và cải thiện xen kẽ sau từng episode, sự hội tụ được tin là xảy ra nhưng theo giáo trình của Sutton và Barto thì chưa được chứng minh đầy đủ cho trường hợp tổng quát.

### Lợi ích và cái giá của epsilon-soft

Lợi ích: ở mỗi bước đều có một xác suất nhỏ để khám phá, nên không cần exploring starts. Tác nhân tiếp tục ghé thăm mọi cặp trạng thái và hành động vô hạn lần, với điều kiện trạng thái đó đến được và số episode tăng vô hạn.

Hạn chế: khi $\varepsilon > 0$, chính sách luôn ngẫu nhiên. Nó không tối ưu để nhận phần thưởng, vì đôi lúc cố ý chọn hành động kém. Nó cũng không tối ưu để khám phá, vì phần lớn thời gian vẫn chọn hành động đang cho là tốt nhất. Thuật toán chỉ có thể tìm ra chính sách tốt nhất **trong lớp $\varepsilon$-soft**.

| Tiêu chí | Monte Carlo ES | Điều khiển với $\varepsilon$-soft |
|---|---|---|
| Nguồn khám phá | Cặp xuất phát ngẫu nhiên | Chính sách ở mọi bước |
| Yêu cầu với môi trường | Bắt đầu được từ mọi cặp | Chỉ cần chạy episode bình thường |
| Chính sách được học | Xác định, tham lam | Ngẫu nhiên |
| Đích đạt tới | $\pi_*$ nếu hội tụ | Tốt nhất trong lớp $\varepsilon$-soft |

> [!WARNING] Cảnh báo
> Monte Carlo chỉ cập nhật khi episode kết thúc. Nếu chính sách xác định khiến tác nhân đi vòng mãi, episode không bao giờ xong và không có lợi tức để học. Hãy kiểm tra điều này, nhất là khi dùng Monte Carlo ES.

> [!TIP] Mẹo
> Khi nhiều hành động có $Q$ bằng nhau, hãy chọn ngẫu nhiên giữa chúng. Nếu luôn lấy hành động đứng đầu danh sách, tác nhân dễ bị lệch về hành động đó ngay từ lúc mọi giá trị còn bằng giá trị khởi tạo.

## 7. Ví dụ minh họa

Ví dụ minh họa: một trò chơi có hai trạng thái $X$ và $Y$, $\gamma = 1$.

- Ở $X$: "dừng" nhận thưởng 1 rồi kết thúc; "đi" nhận 0 và sang $Y$.
- Ở $Y$: "dừng" nhận 0 rồi kết thúc; "đi" nhận 4 rồi kết thúc.

Áp dụng Monte Carlo ES, khởi tạo mọi $Q = 0$ và $\pi$ chọn "dừng" ở cả hai trạng thái. Khi hòa, ví dụ này giữ hành động hiện tại cho dễ theo dõi.

| Episode | Cặp xuất phát | Diễn biến | Q thay đổi | Chính sách sau cập nhật |
|---|---|---|---|---|
| 1 | $X$, đi | 0, sang $Y$, dừng, 0 | $Q(X,đi)=0$; $Q(Y,dừng)=0$ | $X$: dừng; $Y$: dừng |
| 2 | $Y$, đi | 4, kết thúc | $Q(Y,đi)=4$ | $Y$: đổi sang đi |
| 3 | $X$, dừng | 1, kết thúc | $Q(X,dừng)=1$ | $X$: dừng |
| 4 | $X$, đi | 0, sang $Y$, đi, 4 | $Q(X,đi)=2$; $Q(Y,đi)=4$ | $X$: đổi sang đi |

Lý do ở từng bước:

- Episode 1 chưa cho thấy điều gì vì mọi lợi tức bằng 0.
- Episode 2 thử "đi" ở $Y$ nhờ khởi đầu khám phá. Chính sách lúc đó sẽ không tự chọn hành động này.
- Episode 3 khiến "dừng" ở $X$ trông tốt hơn: 1 so với 0.
- Episode 4 cho lợi tức 4 khi "đi" từ $X$. Trung bình của $\{0, 4\}$ là 2, lớn hơn 1, nên chính sách đổi.

$Q(X,đi)$ mới bằng 2 trong khi giá trị đúng dưới chính sách hiện tại là 4. Lợi tức 0 thu được dưới chính sách cũ vẫn nằm trong trung bình. Khi có thêm episode, ảnh hưởng của nó giảm dần và ước lượng tiến về 4.

Nếu dùng $\varepsilon$-greedy với $\varepsilon = 0{,}2$ (tính tay, hai hành động nên xác suất là $0{,}9$ và $0{,}1$), chính sách tốt nhất trong lớp $\varepsilon$-soft có:

- $v(Y) = 0{,}9 \times 4 + 0{,}1 \times 0 = 3{,}6$.
- $v(X) = 0{,}9 \times 3{,}6 + 0{,}1 \times 1 = 3{,}34$.

Giá trị tối ưu thật ở $X$ là 4. Khoảng chênh chính là cái giá của việc tiếp tục khám phá.

Đoạn mã sau giải cùng bài toán bằng $\varepsilon$-greedy. Mọi episode đều bắt đầu ở $X$, không cần exploring starts. Trung bình được cập nhật dần nên không phải lưu cả danh sách lợi tức.

```python
import random
from collections import defaultdict

ACTIONS = ["dung", "di"]

def step(s, a):
    if s == "X":
        return (1, None) if a == "dung" else (0, "Y")
    return (0, None) if a == "dung" else (4, None)

gamma, eps = 1.0, 0.2
Q, N = defaultdict(float), defaultdict(int)
greedy = {"X": "dung", "Y": "dung"}
for _ in range(5000):
    s, episode = "X", []
    while s is not None:
        explore = random.random() < eps
        a = random.choice(ACTIONS) if explore else greedy[s]
        r, s_next = step(s, a)
        episode.append((s, a, r))
        s = s_next
    G = 0.0
    for t in range(len(episode) - 1, -1, -1):
        s, a, r = episode[t]
        G = gamma * G + r
        if all((x, y) != (s, a) for x, y, _ in episode[:t]):
            N[s, a] += 1
            Q[s, a] += (G - Q[s, a]) / N[s, a]
            best = max(Q[s, b] for b in ACTIONS)
            greedy[s] = random.choice([b for b in ACTIONS if Q[s, b] == best])
print(greedy, dict(Q))
```

## 8. Thực hành

**Đề bài.** Cho $\gamma = 0{,}9$ và $\varepsilon = 0{,}2$. Mỗi trạng thái có hai hành động $a$ và $b$. Một episode diễn ra như sau: $(s, a)$ nhận thưởng 1; $(u, b)$ nhận thưởng 0; $(s, a)$ nhận thưởng 2; kết thúc. Trước episode này: $Returns(s,a) = [1]$, $Returns(u,b)$ rỗng, $Q(s,b) = 2$, $Q(u,a) = 1{,}5$. Dùng first-visit, hãy tìm $Q$ và chính sách $\varepsilon$-greedy mới.

- [ ] Tính $G$ ngược từ bước cuối.
- [ ] Xác định lợi tức nào được thêm vào $Returns$.
- [ ] Cập nhật $Q(s,a)$ và $Q(u,b)$.
- [ ] Viết xác suất của từng hành động ở $s$ và $u$.
- [ ] Kiểm tra: every-visit cho $Q(s,a)$ bằng bao nhiêu?

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tính ngược:

- $t=2$: $G = 2$.
- $t=1$: $G = 0 + 0{,}9 \times 2 = 1{,}8$.
- $t=0$: $G = 1 + 0{,}9 \times 1{,}8 = 2{,}62$.

Cặp $(s,a)$ xuất hiện ở $t=0$ và $t=2$. First-visit chỉ lấy $2{,}62$. Vậy $Returns(s,a) = [1;\ 2{,}62]$ và $Q(s,a) = 1{,}81$. Cặp $(u,b)$ có $Q(u,b) = 1{,}8$.

Ở $s$: $Q(s,b) = 2 > 1{,}81$ nên $\pi(b \mid s) = 0{,}9$ và $\pi(a \mid s) = 0{,}1$. Lợi tức vừa nhận cao hơn lợi tức cũ nhưng trung bình của $a$ vẫn thấp hơn $b$.

Ở $u$: $Q(u,b) = 1{,}8 > 1{,}5$ nên $\pi(b \mid u) = 0{,}9$ và $\pi(a \mid u) = 0{,}1$.

Với every-visit, $Returns(s,a)$ có ba số $1;\ 2;\ 2{,}62$, nên $Q(s,a) = 5{,}62 / 3 \approx 1{,}87$. Chính sách trong bài này không đổi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $\varepsilon$-soft với $\varepsilon$-greedy** — $\varepsilon$-soft chỉ yêu cầu mức sàn xác suất. $\varepsilon$-greedy là một trường hợp riêng, chia phần còn lại cho hành động tham lam.
- **Nhầm xác suất của hành động tham lam là $1-\varepsilon$** — hành động này còn được nhận phần $\varepsilon / |\mathcal{A}(s)|$ từ lượt chọn ngẫu nhiên.
- **Nhầm exploring starts với khám phá ở mọi bước** — exploring starts chỉ ngẫu nhiên hóa cặp đầu tiên, sau đó tác nhân đi đúng theo $\pi$.
- **Nhầm chính sách $\varepsilon$-soft tốt nhất với $\pi_*$** — khi $\varepsilon > 0$, chính sách vẫn phải chọn hành động kém với xác suất khác 0.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao điều khiển không có mô hình cần học $q(s,a)$ thay vì chỉ $v(s)$?
2. Định lý cải thiện chính sách bảo đảm điều gì và không bảo đảm điều gì?
3. Hãy nêu một bài toán bạn biết mà exploring starts làm được và một bài toán không làm được.
4. Khi nào bạn chấp nhận một chính sách không tối ưu để đổi lấy khám phá liên tục?

## 11. Câu hỏi ôn tập

### Câu 1

Monte Carlo ES cần điều kiện nào ở đầu mỗi episode?

A. Mọi episode xuất phát từ cùng một trạng thái cố định  
B. Mọi cặp trạng thái và hành động đều có xác suất được chọn làm điểm xuất phát  
C. Hành động đầu tiên luôn là hành động tham lam theo chính sách hiện tại  
D. Trạng thái đầu được chọn ngẫu nhiên, còn hành động đầu do chính sách xác định quyết định  

**Đáp án:** B. **Giải thích:** Exploring starts yêu cầu mọi cặp $(s,a)$ có xác suất xuất phát lớn hơn 0. A không tạo ra khởi đầu đa dạng. C và D khiến nhiều hành động đầu tiên không bao giờ được thử.

### Câu 2

Một trạng thái có 5 hành động, chính sách $\varepsilon$-greedy với $\varepsilon = 0{,}1$ và chỉ một hành động tham lam. Xác suất chọn hành động tham lam là bao nhiêu?

A. 0,90  
B. 0,98  
C. 0,92  
D. 0,82  

**Đáp án:** C. **Giải thích:** Xác suất là $1 - 0{,}1 + 0{,}1/5 = 0{,}92$. A quên phần nhận từ lượt chọn ngẫu nhiên. B là tổng của $0{,}9$ và bốn phần $0{,}02$, tức gộp nhầm phần của các hành động khác. D trừ phần ngẫu nhiên của bốn hành động khỏi $0{,}9$.

### Câu 3

Những phát biểu nào đúng về chính sách $\varepsilon$-soft với $\varepsilon > 0$? (chọn nhiều)

A. Mỗi hành động ở mỗi trạng thái có xác suất ít nhất bằng $\varepsilon$ chia cho số hành động  
B. Mỗi trạng thái được gán đúng một hành động duy nhất  
C. Chính sách $\varepsilon$-greedy thuộc lớp này  
D. Chính sách này giúp bỏ được yêu cầu exploring starts  

**Đáp án:** A, C, D. **Giải thích:** A là định nghĩa. C đúng vì $\varepsilon$-greedy đạt mức sàn xác suất cho mọi hành động. D đúng vì việc khám phá diễn ra ở từng bước. B mô tả chính sách xác định, trái với tính ngẫu nhiên của $\varepsilon$-soft.

### Câu 4

Đúng hay sai: Với $\varepsilon$ cố định lớn hơn 0 trong một bài toán bất kỳ, điều khiển Monte Carlo $\varepsilon$-soft luôn đạt được giá trị bằng đúng giá trị của chính sách tối ưu không ràng buộc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phương pháp này chỉ tìm được chính sách tốt nhất trong lớp $\varepsilon$-soft. Nếu có hành động kém hơn, việc buộc phải chọn nó với xác suất khác 0 làm giá trị thấp hơn mức tối ưu.

### Câu 5

Giả sử một công ty muốn huấn luyện xe tự lái ngoài đường thật bằng Monte Carlo ES. Trở ngại cốt lõi là gì?

A. Đặt xe vào mọi tình huống kèm mọi thao tác đầu tiên là nguy hiểm và không thực tế  
B. Monte Carlo ES bắt buộc phải biết trước xác suất chuyển trạng thái của toàn bộ giao thông  
C. Monte Carlo ES chỉ ước lượng được giá trị trạng thái nên không thể chọn thao tác lái  
D. Monte Carlo ES không cho phép chính sách thay đổi sau khi các episode đã bắt đầu được thu thập  

**Đáp án:** A. **Giải thích:** Exploring starts đòi hỏi xuất phát từ mọi cặp trạng thái và hành động, kể cả cặp gây tai nạn. B sai vì Monte Carlo không cần mô hình. C sai vì phương pháp học $Q(s,a)$. D sai vì chính sách được cải thiện sau từng episode.

### Câu 6

Một episode có ba phần thưởng theo thứ tự $R_1 = 2$, $R_2 = 0$, $R_3 = 5$, rồi kết thúc. Với $\gamma = 0{,}5$, lợi tức $G_0$ bằng bao nhiêu?

A. 7  
B. 4,5  
C. 2,5  
D. 3,25  

**Đáp án:** D. **Giải thích:** Tính ngược được $G_2 = 5$, $G_1 = 0 + 0{,}5 \times 5 = 2{,}5$, $G_0 = 2 + 0{,}5 \times 2{,}5 = 3{,}25$. A là tổng không chiết khấu. B chỉ chiết khấu phần thưởng cuối một lần. C là giá trị của $G_1$.

### Câu 7

Trong điều khiển Monte Carlo thực tế, cách nào tránh được yêu cầu chạy vô hạn episode cho mỗi lượt đánh giá chính sách?

A. Đánh giá mỗi chính sách bằng đúng một episode rồi coi ước lượng đó là giá trị chính xác  
B. Bỏ bước đánh giá và chọn ngẫu nhiên một chính sách mới sau mỗi episode  
C. Xen kẽ cập nhật Q và cải thiện chính sách mà không đợi đánh giá hoàn tất  
D. Giữ nguyên chính sách ban đầu cho đến khi mọi giá trị Q ngừng thay đổi hoàn toàn  

**Đáp án:** C. **Giải thích:** GPI cho phép đánh giá một phần rồi cải thiện ngay, ví dụ sau từng episode. A coi một ước lượng nhiễu là chính xác. B không dùng thông tin giá trị nên không có cơ sở cải thiện. D vẫn đòi hỏi đánh giá gần như vô hạn.

### Câu 8

Câu hỏi tự luận: Vì sao chính sách tham lam hoàn toàn, không có exploring starts, có thể khiến điều khiển Monte Carlo mắc kẹt ở một chính sách kém?

**Đáp án:** Chính sách tham lam chỉ chọn hành động đang có ước lượng cao nhất nên các hành động khác có thể không bao giờ được thử, ước lượng của chúng không được cập nhật và một hành động thực sự tốt hơn sẽ không bao giờ được phát hiện.

## 12. Tóm tắt kiến thức

- Điều khiển Monte Carlo là GPI: ước lượng $q_{\pi}$ từ episode, rồi làm chính sách tham lam hơn.
- Định lý cải thiện chính sách bảo đảm chính sách mới không kém chính sách cũ.
- Monte Carlo ES dựa vào khởi đầu khám phá và xen kẽ đánh giá với cải thiện sau từng episode.
- Exploring starts thường không khả thi khi không kiểm soát được hoặc không an toàn để đặt trạng thái đầu.
- Chính sách $\varepsilon$-soft giữ mọi hành động có xác suất ít nhất $\varepsilon / |\mathcal{A}(s)|$, nên khám phá liên tục.
- Cái giá của $\varepsilon$-soft là chỉ đạt chính sách tốt nhất trong lớp của nó.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu, phần điều khiển Monte Carlo.
- Nên đọc thêm: Sutton và Barto, Reinforcement Learning: An Introduction, chương Monte Carlo Methods; các khái niệm Generalized Policy Iteration, Policy Improvement Theorem, on-policy first-visit MC control.

## 14. Bài học tiếp theo

Tiếp tục với [Off-policy và importance sampling](./04-off-policy-va-importance-sampling.md). Bài đó chỉ cách khám phá bằng một chính sách mà vẫn học về một chính sách khác, nhờ vậy gỡ được hạn chế của $\varepsilon$-soft.
