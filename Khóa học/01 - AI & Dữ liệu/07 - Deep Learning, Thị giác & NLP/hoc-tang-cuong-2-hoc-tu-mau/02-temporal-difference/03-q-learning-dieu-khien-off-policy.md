---
id: "rl2--08"
title: "Q-learning: điều khiển off-policy"
description: "Sau bài này bạn tự tính và cài đặt được cập nhật Q-learning, giải thích được vì sao nó off-policy mà không cần importance sampling, và so sánh được nó với Sarsa."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "temporal-difference", "q-learning", "off-policy"]
objectives:
  - "Vận dụng công thức Q-learning một bước để tính tay các cập nhật giá trị hành động"
  - "Giải thích vì sao Q-learning là off-policy nhưng không cần importance sampling"
  - "So sánh Q-learning với Sarsa về mục tiêu cập nhật, phương trình Bellman và hành vi khi học"
  - "Liệt kê các điều kiện để Q-learning hội tụ về hàm giá trị tối ưu"
prerequisites:
  - "Bài trước: Sarsa: điều khiển on-policy"
assessment: true
---

# Q-learning: điều khiển off-policy

> [!SUMMARY] Tóm tắt nhanh
> Q-learning cho phép agent vừa hành động kiểu khám phá, vừa học thẳng giá trị của cách hành động tối ưu. Đây là một trong những thuật toán nền tảng nhất của học tăng cường.

## 1. Tổng quan

Sarsa học giá trị của đúng chính sách mà agent đang chạy, kể cả những bước đi thử ngẫu nhiên. Nhưng điều ta thường muốn biết là: nếu từ nay luôn chọn hành động tốt nhất thì được bao nhiêu. **Q-learning** trả lời trực tiếp câu hỏi đó bằng cách thay một số hạng trong công thức của Sarsa bằng phép lấy max. Nó thuộc nhóm **off-policy TD control** (điều khiển bằng sai khác thời gian theo kiểu ngoài chính sách): dữ liệu được sinh ra bởi một chính sách, còn thứ được học là một chính sách khác. Bài này nằm giữa Sarsa và Expected Sarsa trong module Học sai khác thời gian.

## 2. Mục tiêu học tập

- [ ] Vận dụng công thức Q-learning một bước để tính tay các cập nhật giá trị hành động.
- [ ] Giải thích vì sao Q-learning là off-policy nhưng không cần importance sampling.
- [ ] So sánh Q-learning với Sarsa về mục tiêu cập nhật, phương trình Bellman và hành vi khi học.
- [ ] Liệt kê các điều kiện để Q-learning hội tụ về hàm giá trị tối ưu.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong [Sarsa: điều khiển on-policy](./02-sarsa-dieu-khien-on-policy.md). Hai điều cần nhớ:

- **Giá trị hành động** $q_\pi(s,a)$ là tổng phần thưởng có giảm giá kỳ vọng khi làm hành động $a$ ở trạng thái $s$, sau đó đi theo chính sách $\pi$.
- **Chính sách $\varepsilon$-greedy** chọn hành động có $Q$ cao nhất trong phần lớn thời gian, và với xác suất $\varepsilon$ thì chọn ngẫu nhiên để khám phá.

## 4. Thử đoán trước

1. Nếu agent vừa đi một bước hoàn toàn ngẫu nhiên và ngã xuống hố, bước ngẫu nhiên đó có nên làm giảm giá trị của hành động ngay trước nó không?
2. Có thể học cách chơi giỏi nhất chỉ bằng cách quan sát một người chơi bừa bãi không? Cần điều kiện gì?
3. Một thuật toán học được giá trị tối ưu có chắc kiếm được nhiều điểm nhất trong lúc còn đang học không?

## 5. Kiến thức cốt lõi

### 5.1. Q-learning là gì

Q-learning có ba đặc điểm chính:

- **Model-free** (không cần mô hình): agent không cần biết xác suất chuyển trạng thái hay hàm phần thưởng của môi trường để tìm chính sách tối ưu.
- **Học từ tương tác**: mọi thông tin đến từ trải nghiệm, tức các bộ trạng thái, hành động, phần thưởng, trạng thái kế tiếp.
- **Off-policy**: chính sách dùng để hành động có thể khác chính sách đang được tối ưu.

Mục đích của nó là tối ưu hóa quyết định trong một tác vụ tuần tự, sao cho tổng phần thưởng theo thời gian là lớn nhất. Thứ agent học được là hàm $Q(s,a)$, một ước lượng gần đúng cho **hàm giá trị hành động tối ưu** $q_*$ (thường viết là $Q^*$). Khi có $Q$ đủ tốt, agent biết hành động nào đáng chọn nhất ở mỗi trạng thái: chỉ cần lấy hành động có $Q$ lớn nhất.

### 5.2. Công thức cập nhật một bước

Dạng đơn giản nhất là **one-step Q-learning** (Q-learning một bước):

$$Q(S_t,A_t) \leftarrow Q(S_t,A_t) + \alpha\Big[R_{t+1} + \gamma \max_a Q(S_{t+1},a) - Q(S_t,A_t)\Big]$$

| Ký hiệu | Ý nghĩa |
|---|---|
| $Q(S_t,A_t)$ | Ước lượng hiện tại cho cặp trạng thái, hành động vừa đi qua |
| $\alpha$ | **Step size** (hệ số học): sửa nhiều hay ít sau mỗi mẫu |
| $R_{t+1}$ | Phần thưởng nhận được sau khi thực hiện hành động |
| $\gamma$ | **Discount factor** (hệ số giảm giá) cho phần thưởng tương lai |
| $\max_a Q(S_{t+1},a)$ | Giá trị ước lượng lớn nhất ở trạng thái kế tiếp |

Phần $R_{t+1} + \gamma \max_a Q(S_{t+1},a)$ gọi là **mục tiêu cập nhật** (target). Phần trong ngoặc vuông là **TD error** (sai số sai khác thời gian): mục tiêu trừ đi ước lượng cũ. Sai số dương nghĩa là hành động tốt hơn ta tưởng, sai số âm nghĩa là tệ hơn.

### 5.3. Thuật toán đầy đủ

1. Khởi tạo $Q(s,a)$ tùy ý cho mọi $s$, $a$; riêng trạng thái kết thúc đặt $Q(\text{terminal}, \cdot) = 0$.
2. Với mỗi episode, khởi tạo trạng thái $S$.
3. Với mỗi bước của episode:
   - Chọn $A$ ở $S$ bằng một chính sách dựa trên $Q$, ví dụ $\varepsilon$-greedy.
   - Thực hiện $A$, quan sát $R$ và $S'$.
   - Cập nhật $Q(S,A) \leftarrow Q(S,A) + \alpha\,[R + \gamma \max_a Q(S',a) - Q(S,A)]$.
   - Gán $S \leftarrow S'$.
4. Dừng episode khi $S$ là trạng thái kết thúc. Lặp nhiều episode cho đến khi các giá trị $Q$ gần như ổn định.

```mermaid
flowchart TD
    A["Trạng thái S"] --> B["Chọn A theo epsilon-greedy"]
    B --> C["Môi trường trả về R và S kế tiếp"]
    C --> D["Mục tiêu bằng R cộng gamma nhân max Q ở S kế tiếp"]
    D --> E["Sửa Q của S và A về phía mục tiêu"]
    E --> F{"S kế tiếp là trạng thái kết thúc"}
    F -->|"Chưa"| A
    F -->|"Rồi"| G["Bắt đầu episode mới"]
    G --> A
```

Bản cài đặt Python dưới đây dùng một hành lang nhỏ tự định nghĩa: 5 ô, xuất phát ở ô 0, đến ô 4 thì được thưởng 1 và kết thúc.

```python
import random

def step(s, a):  # a = 0: sang trái, a = 1: sang phải
    s2 = max(0, s - 1) if a == 0 else s + 1
    done = s2 == 4
    return s2, (1.0 if done else 0.0), done

def epsilon_greedy(q_s, eps):
    if random.random() < eps:
        return random.randrange(len(q_s))
    best = max(q_s)
    return random.choice([a for a, v in enumerate(q_s) if v == best])

def q_learning(episodes=500, alpha=0.1, gamma=0.9, eps=0.1):
    Q = [[0.0, 0.0] for _ in range(5)]
    for _ in range(episodes):
        s, done = 0, False
        while not done:
            a = epsilon_greedy(Q[s], eps)
            s2, r, done = step(s, a)
            target = r if done else r + gamma * max(Q[s2])
            Q[s][a] += alpha * (target - Q[s][a])
            s = s2
    return Q

print(q_learning())
```

### 5.4. So sánh với Sarsa

Cả hai thuật toán đều cập nhật $Q$ dựa trên một phương trình Bellman, nhưng là hai phương trình khác nhau.

| Tiêu chí | Sarsa | Q-learning |
|---|---|---|
| Mục tiêu cập nhật | $R_{t+1} + \gamma Q(S_{t+1},A_{t+1})$ | $R_{t+1} + \gamma \max_a Q(S_{t+1},a)$ |
| Phương trình Bellman tương ứng | Phương trình cho $q_\pi$ | Phương trình tối ưu cho $q_*$ |
| Họ hàng trong quy hoạch động | Policy iteration, bản dùng mẫu | Value iteration, bản dùng mẫu |
| Loại | On-policy | Off-policy |
| Giá trị được học | Của chính sách đang hành động | Của chính sách tối ưu |

Sarsa đi theo vòng lặp chính sách: đánh giá chính sách hiện tại, rồi cải thiện nó, xen kẽ liên tục. Q-learning đi theo vòng lặp giá trị: áp dụng liên tục phương trình tối ưu Bellman

$$q_*(s,a) = \mathbb{E}\Big[R_{t+1} + \gamma \max_{a'} q_*(S_{t+1},a') \,\Big\vert\, S_t=s, A_t=a\Big]$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học mô tả Sarsa là phụ thuộc vào một chính sách cố định. Trong bài toán điều khiển, chính sách của Sarsa không cố định: nó thay đổi theo $Q$ (ví dụ $\varepsilon$-greedy theo $Q$ mới nhất). Ý đúng là tại mỗi thời điểm, Sarsa đánh giá chính sách mà nó đang dùng để hành động.

## 6. Giải thích chi tiết

### 6.1. Chính sách mục tiêu và chính sách hành vi

- **Target policy** (chính sách mục tiêu) $\pi$ là chính sách được đánh giá và tối ưu. Với Q-learning, đó là chính sách **greedy** (tham lam): luôn chọn hành động có $Q$ cao nhất ở mỗi trạng thái, nhằm tối đa phần thưởng dài hạn theo hiểu biết hiện tại.
- **Behavior policy** (chính sách hành vi) $b$ là chính sách thật sự chọn hành động để thu dữ liệu. Nó có thể là bất kỳ chính sách nào, miễn đủ khám phá mọi cặp trạng thái, hành động: ngẫu nhiên hoàn toàn, $\varepsilon$-greedy, hay một bộ điều khiển có sẵn được thêm nhiễu.

Vì vậy Q-learning học được cả từ trải nghiệm của chính nó lẫn từ trải nghiệm do chính sách khác tạo ra.

### 6.2. Vì sao không cần importance sampling

Ở phương pháp Monte Carlo off-policy, ta phải nhân mỗi return với tỉ số **importance sampling** (lấy mẫu theo trọng số quan trọng). Lý do: return chứa hệ quả của cả chuỗi hành động do $b$ chọn, mà $\pi$ có thể chọn khác.

Q-learning một bước không gặp vấn đề đó. Hãy xem từng thành phần của mục tiêu:

- Cặp $(S_t,A_t)$ đang được cập nhật là cái đã cho. Ta đang hỏi "làm $A_t$ ở $S_t$ thì sao", nên việc $b$ chọn $A_t$ với xác suất bao nhiêu không quan trọng.
- $R_{t+1}$ và $S_{t+1}$ do môi trường quyết định. Chúng chỉ phụ thuộc $(S_t,A_t)$, không phụ thuộc chính sách nào đã chọn $A_t$.
- Hành động ở $S_{t+1}$ không được lấy mẫu từ $b$. Phép $\max$ tính thẳng giá trị mà chính sách greedy sẽ nhận theo ước lượng hiện tại.

Không có hành động nào trong mục tiêu được rút từ $b$, nên không có gì cần hiệu chỉnh xác suất. Cần lưu ý rằng $\max_a Q(S_{t+1},a)$ chỉ là giá trị lớn nhất **đang ước lượng**, chưa phải giá trị tối ưu thật. Nó tiến gần giá trị thật khi agent thu đủ dữ liệu.

> [!NOTE] Phạm vi của lập luận
> Lập luận trên đúng cho cập nhật một bước. Nếu mục tiêu gộp nhiều phần thưởng liên tiếp do các hành động của $b$ tạo ra, sự khác biệt giữa $b$ và $\pi$ lại xuất hiện và cần được xử lý.

### 6.3. Khi nào Q-learning hội tụ

Với bảng $Q$ (mỗi cặp trạng thái, hành động một ô riêng), Q-learning hội tụ về $q_*$ khi:

- Mọi cặp trạng thái, hành động tiếp tục được thăm, không vùng nào bị bỏ rơi vĩnh viễn.
- Step size giảm dần đúng cách: $\sum_t \alpha_t = \infty$ và $\sum_t \alpha_t^2 < \infty$, tính riêng theo số lần cập nhật của từng cặp.
- Phần thưởng bị chặn, và môi trường là một MDP không đổi theo thời gian.

Trực giác: phương trình tối ưu Bellman kéo hàm giá trị về gần $q_*$ mỗi lần được áp dụng, cho đến khi nó đã tối ưu thì không đổi nữa.

> [!WARNING] Một mẫu có thể lệch
> Sự cải thiện ở trên đúng cho phép cập nhật kỳ vọng. Một cập nhật từ một mẫu đơn lẻ vẫn có thể đẩy $Q$ ra xa $q_*$, nhất là khi môi trường ngẫu nhiên. Với $\alpha$ cố định, $Q$ thường tiếp tục dao động quanh giá trị đúng.

### 6.4. Tốc độ học: Sarsa và Q-learning

Theo tài liệu khóa học, khi so sánh hai thuật toán trên một bài toán tìm đường trong lưới ô:

- Vài episode đầu đều chậm, vì agent chưa biết gì và mỗi episode kéo dài nhiều bước. Sau đó hiệu suất của Sarsa tăng rất nhanh (đường học cong lên gần giống hàm mũ) rồi ổn định ở một chính sách tốt.
- Ban đầu hai thuật toán học với tốc độ gần như nhau. Về sau, Q-learning có vẻ đạt chính sách tốt hơn.
- Lý do: mục tiêu của Q-learning ổn định hơn. Nó chỉ đổi khi một hành động khác trở thành tốt nhất hoặc giá trị lớn nhất được cập nhật. Mục tiêu của Sarsa dùng $Q(S_{t+1},A_{t+1})$, nên nhảy theo mỗi lần agent đi một bước thăm dò.
- Với một bài toán khác cấu hình, dự đoán hợp lý là Sarsa học chậm hơn nhưng có thể tìm được chính sách tốt hơn. Kết quả khi chỉnh bước học nhỏ hơn và chạy đủ lâu: Sarsa đạt **cùng chính sách cuối** với Q-learning, chỉ chậm hơn. Dấu hiệu là hai đường học có độ dốc bằng nhau, tức mỗi episode tốn số bước như nhau.

Ý rút ra: tiếp cận thẳng giá trị tối ưu thường giúp Q-learning học nhanh, nhưng kết quả so sánh phụ thuộc vào $\alpha$, $\varepsilon$, thời gian chạy và bài toán.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Không nên coi "Q-learning nhanh hơn" hay "Q-learning cho chính sách tốt hơn" là quy luật chung. Đó là quan sát trên một thí nghiệm với thiết lập cụ thể. Dạng đường cong "gần giống hàm mũ" cũng chỉ là mô tả hình dáng, không phải bảo đảm lý thuyết.

### 6.5. Lợi ích, thách thức và ứng dụng

**Lợi ích.** Q-learning học trực tiếp giá trị tối ưu, không cần tách thành các giai đoạn đánh giá chính sách rồi cải thiện chính sách. Trong nhiều trường hợp, điều này giúp hội tụ nhanh hơn.

**Thách thức.** Khi dữ liệu không đủ, ước lượng $Q$ kém chính xác, việc học có thể chậm hoặc không ổn định. Phép max còn hay chọn trúng những ước lượng cao do may mắn, khiến giá trị bị đánh giá quá cao (**maximization bias**, thiên lệch do cực đại hóa). Khi thay bảng bằng xấp xỉ hàm, kết hợp off-policy với bootstrapping còn có thể gây phân kỳ.

**Ứng dụng** thường được nhắc tới:

- Game AI, chẳng hạn trò chơi Atari: agent học cách chơi và tối ưu quyết định. Vì màn hình game có quá nhiều trạng thái, người ta dùng mạng nơ-ron thay cho bảng.
- Điều khiển đèn giao thông: quyết định thời gian đèn xanh, đèn đỏ để lưu thông tốt hơn.
- Tự động cấu hình hệ thống web: chỉnh tham số để cải thiện hiệu suất và trải nghiệm người dùng.
- Robot tự hành và các hệ thống điều khiển tự động.

> [!TIP] Mẹo gỡ lỗi
> Trước khi áp dụng vào bài toán lớn, hãy chạy trên một lưới nhỏ mà bạn tự tính được đáp án. So bảng $Q$ học được với giá trị tính tay sẽ phát hiện nhanh lỗi ở trạng thái kết thúc hoặc lỗi dấu phần thưởng.

## 7. Ví dụ minh họa

Giả sử một robot giao hàng đi giữa hai vị trí $s_1$ và $s_2$, mỗi vị trí có hai hành động "trái" và "phải". Mỗi bước tốn năng lượng nên $R=-1$. Cho $\alpha = 0{,}5$ và $\gamma = 0{,}9$. Bảng $Q$ hiện tại:

| Trạng thái | $Q$ của trái | $Q$ của phải |
|---|---|---|
| $s_1$ | 1 | 2 |
| $s_2$ | 4 | 10 |

**Bước 1.** Ở $s_1$ robot đi phải, nhận $-1$, đến $s_2$.

- Giá trị lớn nhất ở $s_2$ là $\max(4, 10) = 10$.
- Mục tiêu: $-1 + 0{,}9 \times 10 = 8$.
- Cập nhật: $Q(s_1,\text{phải}) = 2 + 0{,}5 \times (8 - 2) = 5$.

**Bước 2.** Ở $s_2$ robot khám phá, chọn "trái" dù đây không phải hành động tốt nhất. Nó nhận $-1$ và quay về $s_1$.

- Trước hết, chú ý rằng bước khám phá này không làm thay đổi cập nhật ở bước 1. Q-learning đã dùng max, không dùng hành động thật sự được chọn.
- Giá trị lớn nhất ở $s_1$ lúc này là $\max(1, 5) = 5$.
- Mục tiêu: $-1 + 0{,}9 \times 5 = 3{,}5$.
- Cập nhật: $Q(s_2,\text{trái}) = 4 + 0{,}5 \times (3{,}5 - 4) = 3{,}75$.

**Bước 3.** Robot lại đi phải từ $s_1$, nhận $-1$, đến $s_2$.

- $\max(3{,}75;\, 10) = 10$, mục tiêu vẫn là 8.
- Cập nhật: $Q(s_1,\text{phải}) = 5 + 0{,}5 \times (8 - 5) = 6{,}5$.

**Đối chiếu với Sarsa ở bước 1.** Sarsa sẽ dùng hành động thật sự chọn ở $s_2$ là "trái": mục tiêu $-1 + 0{,}9 \times 4 = 2{,}6$, nên $Q(s_1,\text{phải}) = 2{,}3$ thay vì 5. Sarsa tính cả rủi ro do mình hay đi thử. Q-learning giả định từ $s_2$ trở đi sẽ hành động tốt nhất. Các con số trên đều là tính tay.

**Liên hệ với bài toán đi men vách đá.** Trong ví dụ kinh điển cliff walking, đường ngắn nhất chạy sát mép vực. Q-learning học ra đường sát mép vì đó là đường tối ưu khi không đi sai. Nhưng lúc còn chạy $\varepsilon$-greedy, nó thỉnh thoảng rơi xuống vực. Sarsa học đường vòng an toàn hơn và thường thu được nhiều phần thưởng hơn trong lúc học.

## 8. Thực hành

Một MDP có hai trạng thái không kết thúc $X$, $Y$, mỗi trạng thái có hành động "trái" và "phải". Mọi $Q$ khởi tạo bằng 0. Dùng $\alpha = 0{,}5$, $\gamma = 0{,}9$. Áp dụng Q-learning lần lượt cho bốn chuyển tiếp:

| Thứ tự | Trạng thái | Hành động | Phần thưởng | Trạng thái kế tiếp |
|---|---|---|---|---|
| 1 | $Y$ | phải | 10 | kết thúc |
| 2 | $X$ | phải | 0 | $Y$ |
| 3 | $Y$ | trái | 0 | $X$ |
| 4 | $X$ | phải | 0 | $Y$ |

- [ ] Tính giá trị $Q$ được sửa sau từng chuyển tiếp.
- [ ] Ghi bảng $Q$ cuối cùng.
- [ ] Tại chuyển tiếp 2, giả sử hành động kế tiếp ở $Y$ là "trái". Tính kết quả nếu dùng Sarsa và giải thích sự khác biệt.
- [ ] Nêu chính sách greedy tại $X$ và $Y$ sau bốn cập nhật.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Trạng thái kế tiếp là kết thúc nên mục tiêu chỉ là 10. $Q(Y,\text{phải}) = 0 + 0{,}5 \times 10 = 5$.
2. Mục tiêu $0 + 0{,}9 \times \max(0, 5) = 4{,}5$. $Q(X,\text{phải}) = 0 + 0{,}5 \times 4{,}5 = 2{,}25$.
3. Mục tiêu $0 + 0{,}9 \times \max(0;\, 2{,}25) = 2{,}025$. $Q(Y,\text{trái}) = 1{,}0125$.
4. Mục tiêu $0 + 0{,}9 \times \max(1{,}0125;\, 5) = 4{,}5$. $Q(X,\text{phải}) = 2{,}25 + 0{,}5 \times (4{,}5 - 2{,}25) = 3{,}375$.

Bảng cuối: $Q(X,\text{trái}) = 0$, $Q(X,\text{phải}) = 3{,}375$, $Q(Y,\text{trái}) = 1{,}0125$, $Q(Y,\text{phải}) = 5$.

Với Sarsa ở chuyển tiếp 2, mục tiêu là $0 + 0{,}9 \times Q(Y,\text{trái}) = 0$, nên $Q(X,\text{phải})$ vẫn bằng 0. Sarsa dùng giá trị của hành động thật sự sắp làm, còn Q-learning dùng giá trị lớn nhất.

Chính sách greedy: chọn "phải" ở cả $X$ và $Y$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Q-learning với Sarsa** — xem mục tiêu cập nhật: Q-learning lấy max trên mọi hành động ở $S'$, Sarsa lấy đúng hành động $A'$ sẽ thực hiện.
- **Nhầm chính sách mục tiêu với chính sách hành vi** — phép max thuộc về chính sách mục tiêu greedy; hành động thật vẫn được chọn bằng chính sách có khám phá. Nếu luôn hành động greedy, nhiều cặp trạng thái, hành động có thể không bao giờ được thử.
- **Nhầm trạng thái kết thúc với trạng thái thường** — sau trạng thái kết thúc không còn phần thưởng, nên mục tiêu chỉ là $R$. Quên điều này sẽ bơm giá trị giả vào bảng $Q$.
- **Nhầm chính sách học được tối ưu với hiệu suất lúc học tốt nhất** — Q-learning có thể học đường tối ưu nhưng vẫn mất điểm vì các bước khám phá trên đường đó.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Q-learning khác Sarsa đúng một chỗ nào, và chỗ đó kéo theo hệ quả gì?
2. Vì sao một bước đi thử ngẫu nhiên của behavior policy không làm sai lệch mục tiêu cập nhật?
3. Trong tình huống nào bạn muốn dùng Sarsa hơn Q-learning, dù Q-learning học được chính sách tối ưu?
4. Nếu agent không bao giờ thử một hành động ở một trạng thái, giá trị $Q$ tương ứng sẽ ra sao và ảnh hưởng gì đến chính sách?

## 11. Câu hỏi ôn tập

### Câu 1

Chính sách mục tiêu (target policy) của Q-learning một bước là chính sách nào?

A. Chính sách ngẫu nhiên đều trên tất cả các hành động  
B. Chính sách $\varepsilon$-greedy đang dùng để thu thập dữ liệu  
C. Chính sách tham lam theo giá trị $Q$ hiện tại  
D. Chính sách cố định được chọn trước khi bắt đầu học  

**Đáp án:** C. **Giải thích:** Mục tiêu dùng $\max_a Q(S',a)$, tức giá trị của hành động tham lam. A và B có thể làm chính sách hành vi nhưng không phải chính sách được đánh giá. D sai vì chính sách tham lam thay đổi khi $Q$ thay đổi.

### Câu 2

Cho $Q(s,a)=4$, $\alpha=0{,}5$, $\gamma=0{,}9$. Agent làm $a$ ở $s$, nhận thưởng 2 và đến $s'$ không phải trạng thái kết thúc. Ba hành động ở $s'$ có giá trị 1, 10 và 5. Sau cập nhật Q-learning, $Q(s,a)$ bằng bao nhiêu?

A. 7,5  
B. 11,0  
C. 5,25  
D. 9,5  

**Đáp án:** A. **Giải thích:** Mục tiêu là $2 + 0{,}9 \times 10 = 11$, nên giá trị mới là $4 + 0{,}5 \times (11 - 4) = 7{,}5$. B là mục tiêu chứ chưa phải giá trị mới. C dùng giá trị 5 thay cho giá trị lớn nhất. D không khớp công thức vì cộng $0{,}5 \times 11$ vào 4 mà không trừ ước lượng cũ.

### Câu 3

Vì sao Q-learning một bước học off-policy được mà không cần tỉ số importance sampling?

A. Vì chính sách hành vi và chính sách mục tiêu của nó luôn trùng nhau  
B. Vì step size nhỏ tự động triệt tiêu chênh lệch xác suất giữa hai chính sách  
C. Vì nó đợi hết episode rồi lấy trung bình các return của mọi hành động đã chọn  
D. Vì mục tiêu không chứa hành động nào được lấy mẫu từ chính sách hành vi  

**Đáp án:** D. **Giải thích:** Phần thưởng và trạng thái kế tiếp do môi trường quyết định khi đã biết cặp $(s,a)$, còn hành động kế tiếp được thay bằng phép max. A sai vì hai chính sách thường khác nhau. B sai vì step size không hiệu chỉnh phân phối. C mô tả Monte Carlo, và kiểu đó lại cần importance sampling khi off-policy.

### Câu 4

Với Q-learning dạng bảng trên một MDP không đổi theo thời gian, phần thưởng bị chặn, những điều nào là cần cho bảo đảm hội tụ về $q_*$? (chọn nhiều)

A. Mọi cặp trạng thái, hành động tiếp tục được thăm trong suốt quá trình học  
B. Chính sách hành vi phải là chính sách tham lam ngay từ bước đầu tiên  
C. Step size giảm dần sao cho tổng vô hạn còn tổng bình phương hữu hạn  
D. Agent phải biết trước xác suất chuyển trạng thái của môi trường  

**Đáp án:** A, C. **Giải thích:** A bảo đảm mọi ô của bảng đều nhận đủ dữ liệu. C là điều kiện chuẩn về step size. B sai vì tham lam ngay từ đầu có thể bỏ sót nhiều hành động. D sai vì Q-learning là model-free.

### Câu 5

Đúng hay sai: Khi cả hai cùng hành động theo $\varepsilon$-greedy với $\varepsilon$ cố định, Q-learning luôn thu được tổng phần thưởng mỗi episode cao hơn Sarsa trong lúc học.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Q-learning học giá trị của chính sách tham lam, không tính đến rủi ro do các bước khám phá. Trong bài toán đi men vách đá, nó học đường sát mép vực và hay rơi, nên thu ít phần thưởng hơn Sarsa trong lúc học.

### Câu 6

Giả sử một công ty dùng một bộ điều khiển đèn giao thông riêng để thu dữ liệu, rồi chạy Q-learning trên dữ liệu đó. Bộ điều khiển này cần thỏa điều gì để Q-learning có thể học được chính sách tối ưu?

A. Nó phải đã là bộ điều khiển tối ưu cho nút giao đang xét  
B. Nó phải thử đủ mọi hành động ở mọi trạng thái, lặp lại nhiều lần  
C. Nó phải chọn hành động theo đúng bảng $Q$ mà Q-learning đang cập nhật  
D. Nó phải chọn mỗi hành động với xác suất bằng nhau ở mọi trạng thái  

**Đáp án:** B. **Giải thích:** Chính sách hành vi có thể tùy ý miễn đủ khám phá. A không cần, vì mục đích của việc học là tìm ra chính sách tốt hơn. C không cần, vì Q-learning là off-policy. D là một cách khám phá được nhưng không bắt buộc.

### Câu 7

Phát biểu nào mô tả đúng quan hệ giữa hai thuật toán TD control và quy hoạch động?

A. Sarsa dựa trên phương trình tối ưu Bellman, giống value iteration  
B. Q-learning đánh giá trọn vẹn một chính sách rồi mới cải thiện nó  
C. Q-learning là bản dùng mẫu của value iteration, áp dụng phương trình tối ưu Bellman  
D. Cả Sarsa lẫn Q-learning đều cần mô hình môi trường như policy iteration  

**Đáp án:** C. **Giải thích:** Mục tiêu có phép max của Q-learning là một mẫu cho vế phải của phương trình tối ưu Bellman. A gán nhầm sang Sarsa, vốn gắn với policy iteration. B sai vì Q-learning không tách giai đoạn đánh giá và cải thiện. D sai vì cả hai đều model-free.

### Câu 8

Tự luận ngắn: Vì sao mục tiêu cập nhật của Q-learning thường ít dao động hơn mục tiêu của Sarsa khi agent hành động theo $\varepsilon$-greedy?

**Đáp án:** Mục tiêu của Sarsa dùng giá trị của hành động kế tiếp được chọn thật, nên thay đổi mỗi khi agent đi một bước thăm dò. Q-learning luôn dùng giá trị lớn nhất ở trạng thái kế tiếp, nên lựa chọn ngẫu nhiên của bước sau không đi vào mục tiêu. Mục tiêu của nó vẫn dao động do môi trường ngẫu nhiên và do bảng $Q$ đang được cập nhật.

## 12. Tóm tắt kiến thức

- Q-learning là thuật toán TD control, model-free và off-policy, học một bảng $Q$ xấp xỉ $q_*$.
- Mục tiêu cập nhật là $R_{t+1} + \gamma \max_a Q(S_{t+1},a)$; ở trạng thái kết thúc chỉ còn $R_{t+1}$.
- Chính sách mục tiêu là greedy; chính sách hành vi tùy ý miễn đủ khám phá.
- Không cần importance sampling vì mục tiêu một bước không lấy mẫu hành động từ chính sách hành vi.
- Sarsa gắn với policy iteration, Q-learning gắn với value iteration và phương trình tối ưu Bellman.
- Học được chính sách tối ưu không đồng nghĩa với thu nhiều phần thưởng nhất trong lúc còn khám phá.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: Reinforcement Learning: An Introduction của Sutton và Barto (chương về Temporal-Difference Learning); các khái niệm Bellman optimality equation, cliff walking, maximization bias, Double Q-learning, Deep Q-Network.

## 14. Bài học tiếp theo

Học tiếp [Expected Sarsa](./04-expected-sarsa.md). Thuật toán này thay phép max hoặc một hành động lấy mẫu bằng kỳ vọng theo chính sách, giúp bạn nhìn Sarsa và Q-learning trong cùng một khung.
