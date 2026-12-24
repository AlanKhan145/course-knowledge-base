---
id: "rl1--16"
title: "Thực hành: bandit và quy hoạch động bằng Python"
description: "Tự viết bằng Python một bandit k tay, một gridworld nhỏ, thuật toán đánh giá chính sách và lặp giá trị, rồi kiểm tra chúng bằng assert."
order: 4
duration: 40
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "bandit", "quy-hoach-dong", "gridworld", "python"]
objectives:
  - "Cài đặt tác nhân bandit k tay với epsilon-greedy và khởi tạo lạc quan"
  - "So sánh các chiến lược khám phá bằng đường phần thưởng trung bình qua nhiều lần chạy"
  - "Vận dụng mô hình của gridworld để viết đánh giá chính sách và lặp giá trị"
  - "Kiểm tra tính đúng của mã bằng các phép assert dựa trên kết quả tính tay"
prerequisites:
  - "Lặp giá trị và lặp chính sách tổng quát"
assessment: true
---

# Thực hành: bandit và quy hoạch động bằng Python

> [!SUMMARY] Tóm tắt nhanh
> Bài này biến các công thức về bandit và quy hoạch động thành mã Python chạy được. Viết mã và tự kiểm tra giúp bạn phát hiện những chỗ tưởng đã hiểu nhưng thật ra chưa rõ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Bạn đã gặp hai tình huống khác nhau. Trong bandit, tác nhân không biết giá trị thật của các hành động và phải thử để học. Trong quy hoạch động, tác nhân biết đầy đủ mô hình $p(s', r \mid s, a)$ và chỉ cần tính toán. Bài này cài đặt cả hai bằng Python, chỉ dùng NumPy và Matplotlib. Đây là bước thực hành trước khi ôn tập phần quy hoạch động.

## 2. Mục tiêu học tập

- [ ] Cài đặt tác nhân bandit k tay với epsilon-greedy và khởi tạo lạc quan.
- [ ] So sánh các chiến lược khám phá bằng đường phần thưởng trung bình.
- [ ] Viết đánh giá chính sách và lặp giá trị cho một gridworld nhỏ.
- [ ] Kiểm tra mã bằng các phép `assert` dựa trên kết quả tính tay.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Lặp giá trị và lặp chính sách tổng quát](./03-lap-gia-tri-va-lap-chinh-sach-tong-quat.md).

Hai ý cần nhớ:

- Ước lượng giá trị hành động được cập nhật dần: $Q(a) \leftarrow Q(a) + \alpha\,[R - Q(a)]$, với $\alpha$ là bước cập nhật.
- Quy hoạch động biến phương trình Bellman thành phép gán lặp đi lặp lại cho đến khi giá trị gần như không đổi.

Về lập trình, bạn cần biết hàm, vòng lặp, `dict` và mảng NumPy cơ bản. Các khối mã trong bài nối tiếp nhau, nên hãy chép chúng theo đúng thứ tự vào một file hoặc notebook.

## 4. Thử đoán trước

1. Một tác nhân luôn chọn hành động có ước lượng cao nhất, mọi ước lượng bắt đầu bằng 5, trong khi phần thưởng thường nhỏ hơn 5. Nó có khám phá không?
2. Trong một lưới mà mỗi bước bị phạt $-1$, giá trị tối ưu của một ô liên hệ thế nào với khoảng cách đến đích?
3. Làm sao biết mã đánh giá chính sách đúng, ngoài việc nó chạy không báo lỗi?

## 5. Kiến thức cốt lõi

### 5.1. Hai bài toán, hai lượng thông tin

| Đặc điểm | Bandit k tay | Gridworld với quy hoạch động |
|---|---|---|
| Trạng thái | Chỉ một tình huống lặp lại | Nhiều ô trong lưới |
| Mô hình | Tác nhân không biết | Tác nhân biết đầy đủ |
| Cách học | Thử hành động, nhận phần thưởng | Tính toán trên mô hình |
| Đại lượng ước lượng | $Q(a)$ | $V(s)$ |
| Khó khăn chính | Khám phá và khai thác | Lặp đến khi hội tụ |

### 5.2. Tác nhân bandit

**k-armed bandit** (máy đánh bạc k tay) có $k$ hành động. Mỗi hành động $a$ có giá trị thật $q_*(a)$ mà tác nhân không thấy. Ở đây phần thưởng được lấy từ phân phối chuẩn có trung bình $q_*(a)$ và độ lệch chuẩn 1.

**Epsilon-greedy** chọn ngẫu nhiên một hành động với xác suất $\varepsilon$, còn lại chọn hành động có $Q$ cao nhất.

```python
import numpy as np

def argmax_random(values, rng):
    best = np.flatnonzero(values == values.max())
    return int(rng.choice(best))  # hòa thì chọn ngẫu nhiên

def run_bandit(q_star, steps, rng, epsilon=0.0, q_init=0.0, alpha=None):
    k = len(q_star)
    Q = np.full(k, q_init, dtype=float)
    N = np.zeros(k, dtype=int)
    rewards = np.zeros(steps)
    for t in range(steps):
        if rng.random() < epsilon:
            a = int(rng.integers(k))       # khám phá
        else:
            a = argmax_random(Q, rng)      # khai thác
        r = rng.normal(q_star[a], 1.0)
        N[a] += 1
        step_size = 1.0 / N[a] if alpha is None else alpha
        Q[a] += step_size * (r - Q[a])
        rewards[t] = r
    return rewards, Q, N
```

Khi `alpha=None`, bước cập nhật là $1/N(a)$, nên $Q(a)$ đúng bằng trung bình mẫu. **Optimistic initial values** (khởi tạo lạc quan) chỉ là đặt `q_init` cao hơn hẳn phần thưởng có thể mong đợi.

### 5.3. So sánh bằng đường phần thưởng trung bình

Một lần chạy rất nhiễu, vì may rủi có thể che mất khác biệt giữa các chiến lược. Vì vậy ta tạo nhiều bài toán bandit ngẫu nhiên, chạy mọi chiến lược trên cùng từng bài, rồi lấy trung bình phần thưởng tại mỗi bước.

```python
import matplotlib.pyplot as plt

CONFIGS = {
    "greedy, Q1=0": dict(epsilon=0.0, q_init=0.0, alpha=0.1),
    "eps=0.1, Q1=0": dict(epsilon=0.1, q_init=0.0, alpha=0.1),
    "greedy, Q1=5": dict(epsilon=0.0, q_init=5.0, alpha=0.1),
}

def average_curves(configs, k=10, runs=200, steps=1000, seed=0):
    curves = {name: np.zeros(steps) for name in configs}
    for run in range(runs):
        q_star = np.random.default_rng([seed, run]).normal(0.0, 1.0, size=k)
        for name, params in configs.items():
            rng = np.random.default_rng([seed, run, 1])
            rewards, _, _ = run_bandit(q_star, steps, rng, **params)
            curves[name] += rewards / runs
    return curves

for name, curve in average_curves(CONFIGS).items():
    plt.plot(curve, label=name)
plt.xlabel("Bước")
plt.ylabel("Phần thưởng trung bình")
plt.legend()
plt.show()
```

### 5.4. Xây gridworld

**Gridworld** (thế giới ô lưới) ở đây có kích thước 4×4, các ô đánh số từ 0 đến 15 theo từng hàng. Ô 0 và ô 15 là trạng thái kết thúc. Có bốn hành động. Đi ra ngoài lưới thì đứng yên. Mỗi bước từ ô chưa kết thúc nhận $-1$, và $\gamma = 1$.

```python
N_SIDE = 4
N_STATES = N_SIDE * N_SIDE
TERMINALS = {0, 15}
ACTIONS = {"len": (-1, 0), "xuong": (1, 0), "trai": (0, -1), "phai": (0, 1)}

def step(s, a):
    """Mô hình tất định: trả về (s_tiep_theo, phan_thuong)."""
    if s in TERMINALS:
        return s, 0.0
    row, col = divmod(s, N_SIDE)
    d_row, d_col = ACTIONS[a]
    new_row, new_col = row + d_row, col + d_col
    if not (0 <= new_row < N_SIDE and 0 <= new_col < N_SIDE):
        new_row, new_col = row, col
    return new_row * N_SIDE + new_col, -1.0

def q_value(V, s, a, gamma=1.0):
    s_next, r = step(s, a)
    return r + gamma * V[s_next]
```

Vì môi trường tất định, mỗi cặp $(s, a)$ chỉ có một kết quả với xác suất 1. Tổng theo $s', r$ trong phương trình Bellman do đó thu lại còn một số hạng.

### 5.5. Đánh giá chính sách và lặp giá trị

**Policy evaluation** (đánh giá chính sách) tính $v_\pi$ của một chính sách cho trước:

$$V(s) \leftarrow \sum_a \pi(a \mid s)\,[r + \gamma V(s')]$$

**Value iteration** (lặp giá trị) thay phép lấy trung bình theo $\pi$ bằng phép lấy lớn nhất, nhằm tính $v_*$:

$$V(s) \leftarrow \max_a\,[r + \gamma V(s')]$$

Hai thuật toán có chung khung quét, nên ta viết khung đó một lần.

```python
def sweep_until_stable(backup, theta=1e-8):
    V = np.zeros(N_STATES)
    while True:
        delta = 0.0
        for s in range(N_STATES):
            if s in TERMINALS:
                continue
            v_new = backup(V, s)
            delta = max(delta, abs(v_new - V[s]))
            V[s] = v_new  # cập nhật tại chỗ
        if delta < theta:
            return V

def policy_evaluation(policy, gamma=1.0):
    def backup(V, s):
        return sum(p * q_value(V, s, a, gamma) for a, p in policy[s].items())
    return sweep_until_stable(backup)

def value_iteration(gamma=1.0):
    def backup(V, s):
        return max(q_value(V, s, a, gamma) for a in ACTIONS)
    return sweep_until_stable(backup)
```

Để lấy chính sách từ $V$, ta chọn tham lam và chia đều xác suất cho các hành động hòa nhau.

```python
def greedy_policy(V, gamma=1.0):
    policy = {}
    for s in range(N_STATES):
        q = {a: q_value(V, s, a, gamma) for a in ACTIONS}
        best = max(q.values())
        chosen = [a for a in ACTIONS if np.isclose(q[a], best)]
        policy[s] = {a: 1.0 / len(chosen) for a in chosen}
    return policy
```

```mermaid
flowchart LR
    A["Mô hình step"] --> B["Quét các ô"]
    B --> C["Delta nhỏ hơn theta"]
    C --> D["Hàm giá trị V"]
    D --> E["Chính sách tham lam"]
    E --> F["Kiểm tra bằng assert"]
```

## 6. Giải thích chi tiết

### 6.1. Vì sao khởi tạo lạc quan tạo ra khám phá

Giả sử mọi $Q$ bắt đầu bằng 5. Tác nhân tham lam chọn một tay, nhận phần thưởng thấp hơn 5, và ước lượng của tay đó giảm xuống. Lúc này các tay chưa thử trông hấp dẫn hơn, nên tác nhân chuyển sang chúng. Sự "thất vọng" liên tục buộc nó thử nhiều tay, dù $\varepsilon = 0$.

Hiệu ứng này cần bước cập nhật hằng số để kéo dài. Với trung bình mẫu, lần thử đầu dùng bước $1/1$, nên giá trị khởi tạo bị xóa hoàn toàn. Với $\alpha = 0{,}1$, giá trị khởi tạo phai dần qua nhiều lần thử.

Khởi tạo lạc quan chỉ khám phá mạnh lúc đầu. Nếu giá trị thật thay đổi theo thời gian, nó không tự khám phá lại. Epsilon-greedy thì vẫn tiếp tục thử.

### 6.2. Đọc đường phần thưởng thế nào

Trên bài toán dừng như trên, bạn thường sẽ thấy tác nhân lạc quan kém hơn ở giai đoạn đầu vì đang thử nhiều, sau đó cải thiện. Tác nhân tham lam với $Q_1 = 0$ dễ mắc kẹt ở một tay tạm ổn. Tác nhân $\varepsilon = 0{,}1$ tiếp tục tìm được tay tốt hơn, nhưng phải trả giá cho những lần chọn ngẫu nhiên. Hãy kiểm chứng bằng đồ thị của chính bạn. Thứ hạng có thể đổi khi thay $k$, số bước, $\alpha$ hoặc độ nhiễu.

> [!TIP] Cố định hạt giống
> Truyền một đối tượng `rng` vào hàm thay vì dùng trạng thái ngẫu nhiên toàn cục. Khi có lỗi, bạn chạy lại được đúng chuỗi ngẫu nhiên đó.

### 6.3. Cập nhật tại chỗ và điều kiện dừng

Mã trên ghi đè `V[s]` ngay, nên các ô sau trong cùng lượt quét dùng được giá trị mới. Cách dùng hai mảng (cũ và mới) cũng đúng, nhưng tốn thêm bộ nhớ và thường cần nhiều lượt quét hơn.

`theta` quyết định khi nào dừng. `delta` nhỏ cho biết giá trị gần như không còn đổi, chứ không phải sai số so với đáp án thật đúng bằng `delta`. Vì vậy khi kiểm tra, hãy cho phép một dung sai lớn hơn `theta`.

> [!WARNING] Coi chừng không hội tụ
> Khi $\gamma = 1$, đánh giá chính sách chỉ cho giá trị hữu hạn nếu chính sách chắc chắn đưa tác nhân đến đích. Một chính sách luôn đi lên từ ô 1 sẽ đứng yên mãi, giá trị giảm không ngừng và vòng lặp không dừng. Khi thử chính sách tùy ý, hãy đặt $\gamma < 1$.

### 6.4. Giới hạn của cách làm này

Cả hai thuật toán quy hoạch động cần biết hàm `step`, tức là mô hình của môi trường. Chúng cũng lưu một số cho mỗi trạng thái. Với 16 ô thì không sao, nhưng số trạng thái tăng theo cấp số nhân khi số biến mô tả trạng thái tăng.

> [!NOTE] Vai trò của assert
> `assert` dùng tốt cho bài tập và kiểm thử. Python bỏ qua mọi câu lệnh này khi chạy với tùy chọn `-O`, nên đừng dùng nó để kiểm tra dữ liệu trong phần mềm thật.

## 7. Ví dụ minh họa

Tình huống: bạn vừa viết xong `policy_evaluation` và cần biết nó có đúng không. Ta làm ba bước.

**Bước 1: tính tay lượt quét đầu.** Dùng chính sách ngẫu nhiên đều, mọi $V$ bắt đầu bằng 0, quét theo thứ tự ô và cập nhật tại chỗ.

- Ô 1: cả bốn ô kế tiếp đang có giá trị 0, nên $V(1) = -1$.
- Ô 2: đi trái đến ô 1 (giá trị $-1$), ba hướng còn lại có giá trị 0. $V(2) = -1 + \frac{-1}{4} = -1{,}25$.
- Ô 3: đi trái đến ô 2 (giá trị $-1{,}25$), đi lên và đi phải thì đứng yên, đi xuống đến ô 7. $V(3) = -1 + \frac{-1{,}25}{4} = -1{,}3125$.

Lý do làm bước này: nếu mã cho số khác ở lượt đầu, lỗi nằm ở mô hình hoặc phép cập nhật, chưa liên quan đến hội tụ.

**Bước 2: kiểm tra mô hình ở các trường hợp biên.** Đích, tường và một bước thường là nơi hay sai nhất.

```python
assert step(1, "trai") == (0, -1.0)   # đi vào đích
assert step(3, "len") == (3, -1.0)    # đụng tường thì đứng yên
assert step(0, "phai") == (0, 0.0)    # đã kết thúc

V0 = np.zeros(N_STATES)
for s in (1, 2, 3):
    V0[s] = sum(0.25 * q_value(V0, s, a) for a in ACTIONS)
assert np.allclose(V0[1:4], [-1.0, -1.25, -1.3125])
```

**Bước 3: so với kết quả đã biết.** Đây là ví dụ kinh điển trong sách của Sutton và Barto. Giá trị hội tụ dưới chính sách ngẫu nhiên đều là các số nguyên dưới đây.

```python
uniform = {s: {a: 0.25 for a in ACTIONS} for s in range(N_STATES)}
V_random = policy_evaluation(uniform)
expected = np.array([
    [0, -14, -20, -22],
    [-14, -18, -20, -20],
    [-20, -20, -18, -14],
    [-22, -20, -14, 0],
])
assert np.allclose(V_random.reshape(4, 4), expected, atol=1e-4)
```

Với lặp giá trị, đáp án suy ra được bằng lý luận. Mỗi bước mất 1, nên đường tốt nhất là đường ngắn nhất đến một trong hai đích. Do đó $v_*(s)$ bằng số âm của khoảng cách Manhattan đến đích gần nhất.

```python
V_star = value_iteration()
for s in range(N_STATES):
    row, col = divmod(s, N_SIDE)
    distance = min(row + col, (3 - row) + (3 - col))
    assert V_star[s] == -distance

assert np.allclose(policy_evaluation(greedy_policy(V_star)), V_star)  # tham lam theo V_star đạt đúng V_star
```

## 8. Thực hành

**Đề bài.** Hoàn thành hai việc.

1. Viết hàm `policy_iteration` cho gridworld, bắt đầu từ chính sách ngẫu nhiên đều, dùng lại `policy_evaluation` và `greedy_policy`. Kiểm tra rằng nó cho cùng hàm giá trị với `value_iteration`.
2. Viết ba phép `assert` cho `run_bandit`: tổng số lần chọn, trung bình mẫu khi chỉ có một tay, và tác dụng khám phá của khởi tạo lạc quan.

- [ ] Hàm dừng khi chính sách không còn thay đổi.
- [ ] Hàm trả về cả $V$ và chính sách.
- [ ] Có `assert` so sánh với `value_iteration`.
- [ ] Ba phép kiểm tra bandit chạy qua.
- [ ] Giải thích được vì sao chọn chính sách ban đầu ngẫu nhiên đều khi $\gamma = 1$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lặp chính sách xen kẽ đánh giá và cải thiện. Chính sách ngẫu nhiên đều luôn có khả năng đến đích, nên đánh giá nó với $\gamma = 1$ cho giá trị hữu hạn.

```python
def policy_iteration(gamma=1.0):
    policy = {s: {a: 0.25 for a in ACTIONS} for s in range(N_STATES)}
    while True:
        V = policy_evaluation(policy, gamma)
        new_policy = greedy_policy(V, gamma)
        if new_policy == policy:
            return V, policy
        policy = new_policy

V_pi, pi = policy_iteration()
assert np.allclose(V_pi, value_iteration())
```

Phần bandit:

```python
rng = np.random.default_rng(1)
arms = np.array([0.0, 1.0, 2.0])

_, _, N = run_bandit(arms, 500, rng, epsilon=0.1)
assert N.sum() == 500

rewards, Q, _ = run_bandit(np.array([1.0]), 200, rng)
assert np.isclose(Q[0], rewards.mean())

_, _, N = run_bandit(arms, 500, rng, q_init=5.0, alpha=0.1)
assert (N > 0).all()
```

Phép thứ hai đúng vì bước $1/N$ biến $Q$ thành trung bình của mọi phần thưởng đã nhận. Phép thứ ba dựa trên lập luận rằng ước lượng của tay đang được chọn sẽ giảm dần khỏi 5, khiến các tay còn lại được thử.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trung bình theo chính sách với phép lấy lớn nhất** — đánh giá chính sách dùng tổng có trọng số $\pi(a \mid s)$, còn lặp giá trị dùng `max`.
- **Nhầm argmax của NumPy với chọn ngẫu nhiên khi hòa** — `np.argmax` luôn trả về vị trí lớn nhất đầu tiên, làm tác nhân thiên về tay có chỉ số nhỏ.
- **Nhầm trạng thái kết thúc với trạng thái thường** — giá trị của đích phải giữ bằng 0; nếu vẫn trừ điểm ở đích, giá trị sẽ giảm mãi khi $\gamma = 1$.
- **Nhầm một lần chạy với hiệu quả trung bình** — một đường phần thưởng đơn lẻ không đủ để kết luận chiến lược nào tốt hơn.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao tác nhân tham lam vẫn khám phá khi khởi tạo lạc quan?
2. Bandit và gridworld trong bài khác nhau ở thông tin nào mà tác nhân có được?
3. Đánh giá chính sách và lặp giá trị khác nhau ở dòng mã nào, và điều đó có nghĩa gì?
4. Bạn sẽ kiểm tra một thuật toán thế nào khi không biết trước đáp án của bài toán lớn?

## 11. Câu hỏi ôn tập

### Câu 1

Một tác nhân bandit dùng khởi tạo lạc quan cùng bước cập nhật $1/N(a)$. Điều gì xảy ra với giá trị khởi tạo của một tay sau lần chọn đầu tiên?

A. Nó được giữ lại và chiếm một nửa trọng số trong ước lượng mới  
B. Nó bị thay hoàn toàn bằng phần thưởng vừa nhận  
C. Nó giảm đi đúng một phần mười khoảng cách đến phần thưởng vừa nhận  
D. Nó không đổi cho đến khi mọi tay khác đã được chọn ít nhất một lần  

**Đáp án:** B. **Giải thích:** Lần đầu $N(a) = 1$ nên $Q \leftarrow Q + 1 \cdot (R - Q) = R$. A sai vì trọng số của giá trị cũ bằng 0. C mô tả bước hằng số $0{,}1$. D sai vì ước lượng được cập nhật ngay sau mỗi lần chọn.

### Câu 2

Ước lượng hiện tại của một tay là $Q = 5$, bước cập nhật $\alpha = 0{,}1$, phần thưởng nhận được là $R = 1$. Ước lượng mới bằng bao nhiêu?

A. $1{,}0$  
B. $5{,}4$  
C. $4{,}6$  
D. $4{,}9$  

**Đáp án:** C. **Giải thích:** $Q = 5 + 0{,}1 \times (1 - 5) = 4{,}6$. A là kết quả khi bước cập nhật bằng 1. B sai dấu của sai số. D là kết quả nếu chỉ trừ $\alpha \times R$ khỏi $Q$.

### Câu 3

Những phát biểu nào đúng về việc cài đặt lặp giá trị trên một MDP đã biết mô hình? (chọn nhiều)

A. Mỗi phép cập nhật lấy giá trị lớn nhất theo các hành động  
B. Thuật toán cần tác nhân tự đi thử trong môi trường để thu phần thưởng  
C. Giá trị của trạng thái kết thúc được giữ bằng 0  
D. Phải đánh giá một chính sách đến hội tụ trước mỗi lần lấy giá trị lớn nhất  

**Đáp án:** A, C. **Giải thích:** A là phép cập nhật Bellman tối ưu. C đúng vì sau khi kết thúc không còn phần thưởng nào. B sai vì quy hoạch động tính trực tiếp trên mô hình. D mô tả lặp chính sách với đánh giá đầy đủ.

### Câu 4

Đúng hay sai: Khi cập nhật tại chỗ trong đánh giá chính sách, một trạng thái được xử lý sau có thể dùng giá trị vừa cập nhật của trạng thái được xử lý trước trong cùng lượt quét.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chỉ có một mảng giá trị, nên giá trị mới được ghi đè và dùng ngay. Cách giữ riêng mảng cũ và mảng mới thì không có tính chất này.

### Câu 5

Trong một gridworld tất định không chiết khấu, mỗi bước nhận phần thưởng $-1$. Từ ô $s$, đi xuống sẽ đến ô $s'$ không phải đích, với $v_\pi(s') = -14$. Giá trị $q_\pi(s, \text{xuống})$ bằng bao nhiêu?

A. $-14$  
B. $-13$  
C. $-1$  
D. $-15$  

**Đáp án:** D. **Giải thích:** $q_\pi(s, a) = r + v_\pi(s') = -1 + (-14) = -15$. A bỏ quên phần thưởng của bước đi. B cộng nhầm $+1$. C chỉ đúng khi ô đến là đích có giá trị 0.

### Câu 6

Giả sử bạn viết hàm đánh giá chính sách với ngưỡng dừng `theta=1e-8` và muốn so kết quả với các giá trị nguyên đã biết. Cách kiểm tra nào phù hợp nhất?

A. Dùng `np.allclose` với một dung sai nhỏ  
B. Dùng toán tử `==` để so từng số thực với đáp án nguyên  
C. Chỉ kiểm tra rằng hàm chạy xong mà không phát sinh ngoại lệ  
D. Chỉ kiểm tra rằng mọi giá trị trả về đều nhỏ hơn hoặc bằng 0  

**Đáp án:** A. **Giải thích:** Phép lặp dừng khi còn sai số nhỏ, nên cần so với dung sai. B dễ thất bại dù mã đúng. C không kiểm tra kết quả. D quá lỏng, nhiều hàm giá trị sai vẫn thỏa.

### Câu 7

Câu hỏi tự luận: Vì sao khi so sánh hai chiến lược bandit nên lấy trung bình phần thưởng qua nhiều lần chạy độc lập?

**Đáp án:** Phần thưởng và việc khám phá đều ngẫu nhiên, nên một lần chạy có thể tốt hoặc xấu chỉ do may rủi; trung bình qua nhiều bài toán và nhiều lần chạy làm giảm nhiễu, giúp thấy khác biệt do chiến lược gây ra.

## 12. Tóm tắt kiến thức

- Một tác nhân bandit gồm ba phần: chọn hành động, nhận phần thưởng và cập nhật $Q$.
- Khởi tạo lạc quan khiến tác nhân tham lam khám phá lúc đầu, rõ nhất khi dùng bước cập nhật hằng số.
- Nên so sánh chiến lược bằng đường phần thưởng trung bình qua nhiều lần chạy.
- Đánh giá chính sách lấy trung bình theo $\pi$; lặp giá trị lấy lớn nhất theo hành động.
- Kiểm tra mã bằng tính tay, trường hợp biên, kết quả đã biết và sự nhất quán giữa các thuật toán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng.
- Nên tự đọc thêm: Reinforcement Learning: An Introduction của Sutton và Barto, các phần về multi-armed bandits và dynamic programming; tài liệu chính thức của NumPy về bộ sinh số ngẫu nhiên.

## 14. Bài học tiếp theo

[Ôn tập: Quy hoạch động](./05-on-tap-quy-hoach-dong.md). Bài ôn tập giúp bạn củng cố quan hệ giữa đánh giá, cải thiện, lặp chính sách và lặp giá trị mà bạn vừa viết thành mã.
