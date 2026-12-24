---
id: "rl2--07"
title: "Sarsa: điều khiển on-policy"
description: "Sau bài này bạn giải thích và cài đặt được thuật toán Sarsa để học chính sách tốt từ từng bước tương tác."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "sarsa", "temporal-difference", "on-policy"]
objectives:
  - "Giải thích được Sarsa thực hiện vòng lặp chính sách tổng quát như thế nào, khác gì so với điều khiển Monte Carlo"
  - "Vận dụng công thức cập nhật Sarsa để tính tay giá trị hành động mới, kể cả ở trạng thái kết thúc"
  - "Liệt kê được các điều kiện để Sarsa hội tụ đến chính sách tối ưu"
  - "Cài đặt được Sarsa dạng bảng với chính sách epsilon-greedy bằng Python"
prerequisites:
  - "Bài trước: TD(0) và lợi thế so với Monte Carlo, quy hoạch động"
assessment: true
---

# Sarsa: điều khiển on-policy

> [!SUMMARY] Tóm tắt nhanh
> Sarsa dùng cập nhật TD để học giá trị của từng cặp trạng thái-hành động và cải thiện chính sách ngay trong khi đang chơi. Tác nhân không phải chờ hết tập mới học được điều gì đó.

## 1. Tổng quan

TD(0) cho phép ước lượng giá trị trạng thái $v_\pi$ sau mỗi bước, không cần mô hình của môi trường. Nhưng dự đoán mới chỉ trả lời câu hỏi "chính sách này tốt đến đâu", chưa trả lời "nên làm gì". Bài toán tìm chính sách tốt được gọi là **control** (điều khiển). Sarsa là thuật toán điều khiển đầu tiên trong nhóm học sai khác thời gian của khóa: nó ghép cập nhật TD vào vòng lặp đánh giá và cải thiện chính sách.

## 2. Mục tiêu học tập

- [ ] Giải thích được Sarsa thực hiện vòng lặp chính sách tổng quát như thế nào, khác gì so với điều khiển Monte Carlo
- [ ] Vận dụng công thức cập nhật Sarsa để tính tay giá trị hành động mới, kể cả ở trạng thái kết thúc
- [ ] Liệt kê được các điều kiện để Sarsa hội tụ đến chính sách tối ưu
- [ ] Cài đặt được Sarsa dạng bảng với chính sách epsilon-greedy bằng Python

## 3. Kiến thức cần chuẩn bị

Bài trước: [TD(0) và lợi thế so với Monte Carlo, quy hoạch động](./01-td-0-va-loi-the-so-voi-monte-carlo-quy-hoach-dong.md).

Hai khái niệm cần nhớ:

- **Cập nhật TD(0):** $V(S_t) \leftarrow V(S_t) + \alpha\,[R_{t+1} + \gamma V(S_{t+1}) - V(S_t)]$. Ước lượng hiện tại được kéo về phía một mục tiêu gồm phần thưởng vừa nhận và giá trị ước lượng của trạng thái kế tiếp.
- **Chính sách epsilon-greedy:** với xác suất $\varepsilon$ chọn một hành động ngẫu nhiên, còn lại chọn hành động có giá trị ước lượng cao nhất.

## 4. Thử đoán trước

1. Nếu không có mô hình môi trường, chỉ biết $V(s)$ thì có đủ để chọn hành động không?
2. Một con chuột lần đầu tìm thấy phô mai ở cuối hành lang. Sau đúng một lần đó, nó nên đánh giá cao hơn bước đi cuối cùng hay mọi bước đã đi?
3. Khi đang học, tác nhân thỉnh thoảng đi thử một hướng ngẫu nhiên. Giá trị học được có nên tính đến những lần đi thử đó không?

## 5. Kiến thức cốt lõi

### 5.1. Vòng lặp chính sách tổng quát

**Generalized Policy Iteration (GPI)** (vòng lặp chính sách tổng quát) là khung chung của hầu hết thuật toán điều khiển. Nó kết hợp hai phần:

- **Policy evaluation** (đánh giá chính sách): ước lượng giá trị của các trạng thái hoặc cặp trạng thái-hành động theo chính sách hiện tại.
- **Policy improvement** (cải thiện chính sách): sửa chính sách dựa trên giá trị vừa ước lượng, để chọn hành động tốt hơn.

```mermaid
flowchart LR
    A["Chính sách hiện tại π"] -->|"Đánh giá"| B["Ước lượng Q gần với q của π"]
    B -->|"Cải thiện theo epsilon-greedy"| A
```

Trong **policy iteration** (lặp chính sách) của quy hoạch động, bước đánh giá chạy đến khi hội tụ rồi mới cải thiện. GPI rộng hơn: hai phần có thể xen kẽ ở mức mịn tùy ý. Đánh giá chỉ cần đẩy ước lượng đi một chút theo hướng đúng, sau đó cải thiện được ngay.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học mô tả GPI là đánh giá đến khi hội tụ rồi mới cải thiện. Quy trình đó là policy iteration, một trường hợp riêng. GPI nói chung không đòi hỏi bước đánh giá phải hội tụ.

### 5.2. Ví dụ GPI với Monte Carlo

Hình dung một con chuột trong hành lang gồm bốn trạng thái, phô mai nằm ở cuối.

1. Ban đầu chuột không có thông tin gì, nên đi theo chính sách ngẫu nhiên.
2. Nhờ các bước đi ngẫu nhiên, cuối cùng nó cũng đến được chỗ phô mai.
3. Lúc đó tập kết thúc. Chuột cập nhật giá trị hành động cho những cặp trạng thái-hành động đã đi qua, dựa trên lợi nhuận $G_t$.
4. Chuột cải thiện chính sách theo các giá trị mới, ví dụ nghiêng về hướng dẫn tới phô mai.
5. Lặp lại nhiều tập, vẫn giữ một mức khám phá, chính sách tiến dần đến tối ưu.

Điểm cần chú ý là **thời điểm**: điều khiển Monte Carlo đánh giá và cải thiện **sau mỗi tập**. Trong khi tập đang diễn ra, chuột không học được gì.

### 5.3. Từ cặp này sang cặp kia

TD(0) xét chuyển tiếp từ trạng thái sang trạng thái và học $V(s)$. Để điều khiển mà không có mô hình, ta cần biết từng hành động tốt đến đâu. Vì vậy Sarsa xét chuyển tiếp từ **cặp trạng thái-hành động** sang cặp trạng thái-hành động, và học $Q(s,a)$, ước lượng của $q_\pi(s,a)$.

```mermaid
flowchart LR
    A["Cặp S_t và A_t"] -->|"Nhận R_t+1"| B["Trạng thái S_t+1"]
    B -->|"Chính sách chọn"| C["Cặp S_t+1 và A_t+1"]
```

Mỗi lần cập nhật dùng đúng năm phần tử:

$$(S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1})$$

Ghép chữ cái đầu của State, Action, Reward, State, Action ta được tên **Sarsa**.

### 5.4. Công thức cập nhật

$$Q(S_t, A_t) \leftarrow Q(S_t, A_t) + \alpha\,\big[R_{t+1} + \gamma\, Q(S_{t+1}, A_{t+1}) - Q(S_t, A_t)\big]$$

| Ký hiệu | Ý nghĩa |
|---|---|
| $Q(S_t, A_t)$ | Giá trị ước lượng của cặp trạng thái-hành động hiện tại |
| $\alpha$ | Tốc độ học, quyết định mỗi lần sửa mạnh đến đâu |
| $R_{t+1}$ | Phần thưởng nhận được sau khi thực hiện $A_t$ |
| $\gamma$ | Hệ số chiết khấu cho giá trị ở tương lai |
| $Q(S_{t+1}, A_{t+1})$ | Giá trị ước lượng của cặp trạng thái-hành động tiếp theo |

Phần trong ngoặc vuông là **TD error** (sai số TD): chênh lệch giữa mục tiêu $R_{t+1} + \gamma Q(S_{t+1}, A_{t+1})$ và ước lượng cũ. Nếu $S_{t+1}$ là trạng thái kết thúc thì giá trị của nó bằng 0, nên mục tiêu chỉ còn $R_{t+1}$.

### 5.5. Thuật toán đầy đủ

```text
Khởi tạo Q(s, a) tùy ý với mọi s và a; đặt Q(trạng thái kết thúc, ·) = 0
Lặp với mỗi tập:
    Khởi tạo S
    Chọn A tại S theo chính sách suy ra từ Q (ví dụ epsilon-greedy)
    Lặp với mỗi bước của tập:
        Thực hiện A, quan sát R và S'
        Chọn A' tại S' theo chính sách suy ra từ Q (ví dụ epsilon-greedy)
        Q(S, A) <- Q(S, A) + α [R + γ Q(S', A') - Q(S, A)]
        S <- S'; A <- A'
    đến khi S là trạng thái kết thúc
```

So với điều khiển Monte Carlo, khác biệt nằm ở nhịp của vòng lặp GPI:

| Tiêu chí | Điều khiển Monte Carlo | Sarsa |
|---|---|---|
| Khi nào đánh giá và cải thiện | Sau mỗi tập | Sau mỗi bước |
| Mục tiêu cập nhật | Lợi nhuận thực tế $G_t$ | $R_{t+1} + \gamma Q(S_{t+1}, A_{t+1})$ |
| Có bootstrap không | Không | Có |
| Cần tập kết thúc mới học | Có | Không |

**Bootstrap** nghĩa là dùng một ước lượng để cập nhật một ước lượng khác.

## 6. Giải thích chi tiết

### 6.1. Vì sao phải chọn A' trước khi cập nhật

Mục tiêu của Sarsa chứa $Q(S', A')$. Muốn tính được nó, tác nhân phải biết $A'$ là gì. Do đó tác nhân chọn hành động tiếp theo rồi mới cập nhật, và sau đó **thực sự thực hiện** đúng hành động ấy ở bước sau. Nói cách khác, tác nhân đã cam kết với $A'$.

### 6.2. Vì sao gọi là on-policy

**On-policy** nghĩa là chính sách được học giá trị cũng chính là chính sách sinh ra dữ liệu. Trong Sarsa, $A'$ được lấy mẫu từ chính sách đang dùng để hành động, kể cả những lần khám phá ngẫu nhiên.

Giả sử tại $S'$ có $Q(S', \text{phải}) = 0{,}8$ và $Q(S', \text{trái}) = 0{,}2$. Nếu lần này epsilon-greedy đi thử sang trái, mục tiêu dùng 0,2 chứ không dùng 0,8. Tính trung bình qua nhiều lần, $Q$ phản ánh đúng việc tác nhân thỉnh thoảng đi lệch.

> [!TIP] Mẹo nhớ
> Hỏi một câu: "Hành động nằm trong mục tiêu có phải là hành động mình sắp làm thật không?" Với Sarsa, câu trả lời luôn là có.

### 6.3. Dự đoán Sarsa và điều khiển Sarsa

Nếu giữ **cố định** chính sách $\pi$, lấy mẫu $A'$ từ $\pi$ và lặp công thức trên, ta được **Sarsa prediction** (dự đoán Sarsa): $Q$ học theo $q_\pi$. Muốn điều khiển, chỉ cần cho chính sách thay đổi theo $Q$, thường là epsilon-greedy. Mỗi lần $Q$ được sửa, chính sách ở trạng thái đó cũng đổi theo. Đây là GPI ở nhịp từng bước.

### 6.4. Khi nào Sarsa hội tụ

Việc hội tụ phụ thuộc vào cách chính sách được suy ra từ $Q$, chẳng hạn epsilon-greedy hay một chính sách **epsilon-soft** (mọi hành động đều có xác suất chọn tối thiểu lớn hơn 0). Với MDP hữu hạn dạng bảng và phần thưởng bị chặn, Sarsa hội tụ với xác suất 1 đến chính sách tối ưu và hàm giá trị hành động tối ưu $q_*$ khi:

1. Mọi cặp trạng thái-hành động được thăm vô hạn lần.
2. Chính sách tiến dần đến chính sách tham lam trong giới hạn. Một cách đạt được là đặt $\varepsilon = 1/t$.
3. Tốc độ học giảm đúng mức: $\sum_t \alpha_t = \infty$ và $\sum_t \alpha_t^2 < \infty$, tính riêng theo các lần cập nhật của từng cặp.

Điều kiện 1 và 2 kéo về hai phía: phải khám phá mãi, nhưng khám phá phải thưa dần.

> [!WARNING] Epsilon và alpha cố định
> Nếu giữ $\varepsilon$ cố định, Sarsa chỉ có thể tiến tới một chính sách gần tối ưu trong nhóm chính sách còn khám phá, không phải chính sách tham lam tối ưu. Nếu giữ $\alpha$ cố định, ước lượng vẫn dao động theo nhiễu của các mẫu gần đây.

### 6.5. Lợi ích của việc học trong khi chơi

Giả sử mỗi bước đi đều bị phạt $-1$ và chính sách hiện tại cứ đẩy chuột vào tường. Điều khiển Monte Carlo phải đợi tập kết thúc mới sửa được, mà tập này có thể kéo rất dài. Sarsa thì hạ dần giá trị của hành động đâm tường sau từng bước, nên đến lúc hành động khác có giá trị cao hơn, chuột đổi hướng ngay trong tập.

> [!NOTE] Giới hạn cần biết
> Sarsa ở bài này lưu một ô cho mỗi cặp trạng thái-hành động. Khi số trạng thái rất lớn, bảng không còn đủ dùng. Ngoài ra, mỗi cập nhật chỉ truyền thông tin ngược lại một bước, nên phần thưởng ở xa cần nhiều tập mới lan về điểm xuất phát.

## 7. Ví dụ minh họa

Ví dụ minh họa: hành lang có bốn trạng thái 1, 2, 3, 4. Phô mai ở trạng thái 4, đến đó là kết thúc tập. Đến phô mai được thưởng 1, các bước khác được 0. Chọn $\alpha = 0{,}5$, $\gamma = 0{,}9$, mọi $Q$ bắt đầu bằng 0. Để dễ theo dõi, giả sử trong ba tập liên tiếp chuột đều đi sang phải. Các số dưới đây là tính tay.

**Tập 1**

- Từ 1 đến 2: mục tiêu là $0 + 0{,}9 \times 0 = 0$, nên $Q(1,\text{phải})$ vẫn bằng 0.
- Từ 2 đến 3: tương tự, $Q(2,\text{phải}) = 0$.
- Từ 3 đến 4: trạng thái 4 là kết thúc, mục tiêu là 1. $Q(3,\text{phải}) = 0 + 0{,}5 \times (1 - 0) = 0{,}5$.

Chỉ bước cuối được ghi nhận, vì lúc cập nhật hai bước đầu chưa ai biết phía trước có phô mai.

**Tập 2**

- $Q(1,\text{phải})$ vẫn bằng 0, vì $Q(2,\text{phải})$ lúc này còn là 0.
- $Q(2,\text{phải}) = 0 + 0{,}5 \times (0{,}9 \times 0{,}5 - 0) = 0{,}225$.
- $Q(3,\text{phải}) = 0{,}5 + 0{,}5 \times (1 - 0{,}5) = 0{,}75$.

**Tập 3**

- $Q(1,\text{phải}) = 0 + 0{,}5 \times (0{,}9 \times 0{,}225 - 0) = 0{,}10125$.
- $Q(2,\text{phải}) = 0{,}225 + 0{,}5 \times (0{,}9 \times 0{,}75 - 0{,}225) = 0{,}45$.
- $Q(3,\text{phải}) = 0{,}75 + 0{,}5 \times (1 - 0{,}75) = 0{,}875$.

Thông tin về phô mai lan ngược mỗi tập thêm một bước. Các giá trị đang tiến về $1$, $0{,}9$ và $0{,}81$ cho trạng thái 3, 2, 1 nếu luôn đi phải. Khi $Q(s,\text{phải})$ lớn hơn $Q(s,\text{trái})$, phần tham lam của chính sách sẽ chọn đi phải, tức là chính sách đã được cải thiện.

## 8. Thực hành

**Đề bài.** Cho $\alpha = 0{,}1$, $\gamma = 0{,}9$ và các giá trị hiện tại $Q(s_1,a) = 2$, $Q(s_2,a) = 5$, $Q(s_2,b) = 3$.

1. Ở $s_1$, tác nhân làm $a$, nhận thưởng $-1$, đến $s_2$ và chọn $A' = b$. Tính $Q(s_1,a)$ mới.
2. Tiếp đó ở $s_2$, tác nhân làm $b$, nhận thưởng 10 và tập kết thúc. Tính $Q(s_2,b)$ mới.
3. Làm lại câu 1 từ đầu với $A' = a$. Kết quả khác thế nào?
4. Viết hàm Sarsa cho hành lang bốn trạng thái, hai hành động trái và phải.

Tự kiểm tra:

- [ ] Tôi dùng $Q$ của đúng hành động $A'$ đã chọn, không lấy giá trị lớn nhất
- [ ] Tôi đặt giá trị của trạng thái kết thúc bằng 0
- [ ] Trong mã, $A'$ được chọn trước khi cập nhật và được dùng lại ở bước sau
- [ ] Trong mã, khi nhiều hành động bằng điểm nhau thì chọn ngẫu nhiên giữa chúng

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Mục tiêu là $-1 + 0{,}9 \times 3 = 1{,}7$. Giá trị mới là $2 + 0{,}1 \times (1{,}7 - 2) = 1{,}97$.
2. Trạng thái kế tiếp là kết thúc nên mục tiêu là 10. Giá trị mới là $3 + 0{,}1 \times (10 - 3) = 3{,}7$.
3. Mục tiêu là $-1 + 0{,}9 \times 5 = 3{,}5$. Giá trị mới là $2 + 0{,}1 \times (3{,}5 - 2) = 2{,}15$. Cùng một phần thưởng và trạng thái kế tiếp, nhưng $A'$ khác nên $Q$ đổi theo hướng khác.
4. Một cách cài đặt, với các trạng thái đánh số từ 0 đến 3:

```python
import random

GOAL = 3
ACTIONS = [-1, 1]  # trái, phải

def step(s, a):
    s2 = min(max(s + a, 0), GOAL)
    reward = 1.0 if s2 == GOAL else 0.0
    return reward, s2, s2 == GOAL

def eps_greedy(Q, s, eps):
    if random.random() < eps:
        return random.choice(ACTIONS)
    best = max(Q[(s, a)] for a in ACTIONS)
    return random.choice([a for a in ACTIONS if Q[(s, a)] == best])

def sarsa(episodes=500, alpha=0.1, gamma=0.9, eps=0.1):
    Q = {(s, a): 0.0 for s in range(GOAL + 1) for a in ACTIONS}
    for _ in range(episodes):
        s, done = 0, False
        a = eps_greedy(Q, s, eps)
        while not done:
            r, s2, done = step(s, a)
            a2 = eps_greedy(Q, s2, eps)
            target = r if done else r + gamma * Q[(s2, a2)]
            Q[(s, a)] += alpha * (target - Q[(s, a)])
            s, a = s2, a2
    return Q
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm hành động trong mục tiêu với hành động tốt nhất** — Sarsa dùng $A'$ mà chính sách thực sự chọn. Lấy giá trị lớn nhất tại $S'$ là một thuật toán khác.
- **Nhầm việc chọn A' với việc thực hiện A'** — Chọn $A'$ diễn ra trước khi cập nhật. Thực hiện nó diễn ra ở bước sau. Đừng lấy mẫu lại một hành động mới sau khi đã cập nhật.
- **Nhầm trạng thái kết thúc với trạng thái thường** — $Q$ tại trạng thái kết thúc luôn bằng 0. Nếu quên, mục tiêu ở bước cuối sẽ sai.
- **Nhầm hội tụ khi epsilon cố định với tối ưu** — Tác nhân còn đi ngẫu nhiên với tỉ lệ không đổi thì chính sách chưa phải tham lam tối ưu. Cần cho $\varepsilon$ giảm dần.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời vào ghi chú cá nhân:

1. Năm phần tử trong tên Sarsa là gì, và mỗi phần tử xuất hiện vào lúc nào trong một bước?
2. Vòng lặp GPI của Sarsa khác điều khiển Monte Carlo ở điểm nào?
3. Vì sao việc khám phá ảnh hưởng đến giá trị mà Sarsa học được?
4. Vì sao để hội tụ đến tối ưu, tác nhân vừa phải khám phá mãi vừa phải khám phá ít dần?

## 11. Câu hỏi ôn tập

### Câu 1

Một lần cập nhật Sarsa sử dụng bộ dữ liệu nào?

A. $(S_t, A_t, R_{t+1}, S_{t+1})$  
B. $(S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1})$  
C. $(S_t, R_{t+1}, S_{t+1}, R_{t+2}, S_{t+2})$  
D. Toàn bộ chuỗi từ $S_t$ đến khi tập kết thúc  

**Đáp án:** B. **Giải thích:** Mục tiêu của Sarsa cần giá trị của cặp kế tiếp nên phải có cả $A_{t+1}$. A thiếu hành động kế tiếp. C không có hành động nên không học được $Q(s,a)$. D là dữ liệu mà Monte Carlo cần.

### Câu 2

Trong một bài toán chia tập, Sarsa dùng epsilon-greedy đánh giá và cải thiện chính sách với nhịp nào?

A. Sau khi mỗi tập kết thúc, dựa trên lợi nhuận thu được  
B. Sau khi ước lượng của chính sách hiện tại đã hội tụ hẳn  
C. Sau mỗi bước, ngay khi một giá trị hành động được sửa  
D. Sau khi mọi cặp trạng thái-hành động được thăm một lượt  

**Đáp án:** C. **Giải thích:** Sarsa sửa $Q$ sau từng bước, và chính sách epsilon-greedy suy ra từ $Q$ đổi theo ngay. A là nhịp của điều khiển Monte Carlo. B là cách làm của policy iteration. D không phải điều kiện để cải thiện chính sách.

### Câu 3

Cho $\alpha = 0{,}5$, $\gamma = 0{,}9$, $Q(s,a) = 4$. Tác nhân làm $a$, nhận thưởng 2, đến $s'$ và chọn hành động khám phá $a'$ có $Q(s',a') = 10$. Hành động tốt nhất tại $s'$ có giá trị 20. Theo Sarsa, $Q(s,a)$ mới bằng bao nhiêu?

A. 12  
B. 11  
C. 9  
D. 7,5  

**Đáp án:** D. **Giải thích:** Mục tiêu là $2 + 0{,}9 \times 10 = 11$, nên giá trị mới là $4 + 0{,}5 \times (11 - 4) = 7{,}5$. A dùng giá trị 20 của hành động tốt nhất. B là mục tiêu, chưa trộn với ước lượng cũ. C không áp dụng đúng công thức.

### Câu 4

Những điều kiện nào thuộc nhóm bảo đảm Sarsa dạng bảng hội tụ đến chính sách tối ưu trên MDP hữu hạn? (chọn nhiều)

A. Mọi cặp trạng thái-hành động được thăm vô hạn lần  
B. Giữ $\varepsilon$ không đổi ở một giá trị dương trong suốt quá trình học  
C. Chính sách tiến dần đến tham lam, chẳng hạn với $\varepsilon = 1/t$  
D. Tốc độ học giảm dần, có tổng vô hạn và tổng bình phương hữu hạn  

**Đáp án:** A, C, D. **Giải thích:** Cần đủ khám phá, chính sách tham lam trong giới hạn và lịch giảm tốc độ học phù hợp. B sai vì $\varepsilon$ cố định khiến chính sách không bao giờ trở thành tham lam.

### Câu 5

Đúng hay sai: Ở một bước chưa kết thúc tập, Sarsa có thể tính mục tiêu cập nhật cho $Q(S_t, A_t)$ ngay khi thấy $R_{t+1}$ và $S_{t+1}$, trước khi chọn $A_{t+1}$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mục tiêu chứa $Q(S_{t+1}, A_{t+1})$, nên phải chọn $A_{t+1}$ trước rồi mới tính được.

### Câu 6

Tác nhân dùng Sarsa thực hiện một hành động và đi vào trạng thái kết thúc. Mục tiêu cập nhật là gì?

A. Chỉ gồm phần thưởng vừa nhận được  
B. Phần thưởng cộng $\gamma$ nhân giá trị của cặp đầu tiên ở tập mới  
C. Phần thưởng cộng $\gamma$ nhân giá trị hiện tại của cặp vừa làm  
D. Bằng 0, vì tập đã kết thúc nên không còn gì để học  

**Đáp án:** A. **Giải thích:** Giá trị tại trạng thái kết thúc bằng 0 nên số hạng bootstrap biến mất. B nối sai hai tập độc lập. C dùng lại cặp hiện tại thay cho cặp kế tiếp. D bỏ mất phần thưởng cuối.

### Câu 7

Giả sử một robot đi thẳng qua ba ô rồi đến đích, chỉ bước vào đích được thưởng 1. Mọi $Q$ ban đầu bằng 0, $\alpha > 0$ và $\gamma > 0$. Sau đúng một tập chạy Sarsa, những giá trị nào khác 0?

A. Giá trị của mọi cặp trạng thái-hành động robot đã đi qua  
B. Chỉ giá trị của cặp cuối cùng, ngay trước khi vào đích  
C. Chỉ giá trị của cặp đầu tiên, tại vị trí robot xuất phát  
D. Không giá trị nào, vì Sarsa chỉ cập nhật từ tập thứ hai  

**Đáp án:** B. **Giải thích:** Các bước trước có phần thưởng 0 và giá trị kế tiếp còn bằng 0, nên không đổi. Chỉ bước vào đích có mục tiêu bằng 1. A giống kết quả của Monte Carlo khi $\gamma > 0$. C ngược chiều lan truyền. D sai vì Sarsa cập nhật ngay từ bước đầu.

### Câu 8

Câu tự luận: Vì sao Sarsa được xếp vào loại on-policy?

**Đáp án:** Sarsa được gọi là on-policy vì hành động $A_{t+1}$ trong mục tiêu cập nhật được lấy từ chính chính sách đang dùng để hành động, và sau đó được thực hiện thật. Do đó $Q$ học giá trị của chính sách đang chạy, bao gồm cả phần khám phá.

## 12. Tóm tắt kiến thức

- GPI xen kẽ đánh giá và cải thiện chính sách, không bắt buộc đánh giá phải hội tụ trước khi cải thiện.
- Điều khiển Monte Carlo cải thiện sau mỗi tập, còn Sarsa cải thiện sau mỗi bước.
- Sarsa học $Q(s,a)$ từ bộ năm $(S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1})$.
- Mục tiêu cập nhật là $R_{t+1} + \gamma Q(S_{t+1}, A_{t+1})$, và chỉ là $R_{t+1}$ ở bước kết thúc.
- Sarsa là on-policy: hành động dùng để cập nhật chính là hành động sẽ thực hiện.
- Hội tụ đến tối ưu cần thăm mọi cặp vô hạn lần, chính sách tiến đến tham lam và tốc độ học giảm phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu, phần điều khiển bằng học sai khác thời gian.
- Nên đọc thêm: Reinforcement Learning: An Introduction của Sutton và Barto, phần Sarsa và điều kiện GLIE (greedy in the limit with infinite exploration).

## 14. Bài học tiếp theo

Tiếp theo là [Q-learning: điều khiển off-policy](./03-q-learning-dieu-khien-off-policy.md). Chỉ cần thay đổi mục tiêu cập nhật, tác nhân có thể học giá trị của chính sách tối ưu trong khi vẫn hành động theo một chính sách khác.
