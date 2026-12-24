---
id: "rl2--14"
title: "Thực hành: Sarsa, Q-learning và Dyna-Q trên gridworld"
description: "Sau bài này, bạn tự viết được môi trường vách đá, cài Sarsa, Q-learning, Dyna-Q và so sánh đường học cùng đường đi của chúng."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "temporal-difference", "dyna-q", "gridworld"]
objectives:
  - "Cài đặt môi trường cliff walking và ba thuật toán Sarsa, Q-learning, Dyna-Q bằng Python"
  - "So sánh đường học và đường đi tham lam của ba thuật toán qua nhiều hạt giống ngẫu nhiên"
  - "Giải thích sự khác nhau giữa on-policy và off-policy bằng tình huống đi cạnh vách đá"
  - "Vận dụng số bước lập kế hoạch n để đánh đổi giữa tương tác thật và khối lượng tính toán"
prerequisites:
  - "Bài trước: Khi mô hình sai: Dyna-Q+"
assessment: true
---

# Thực hành: Sarsa, Q-learning và Dyna-Q trên gridworld

> [!SUMMARY] Tóm tắt nhanh
> Ba thuật toán chỉ khác nhau vài dòng mã, nhưng có thể chọn đường đi khác nhau và dùng kinh nghiệm hiệu quả khác nhau. Viết chúng trên cùng một lưới giúp bạn thấy rõ từng khác biệt đến từ đâu.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Bạn đã gặp Sarsa, Q-learning và Dyna-Q dưới dạng công thức và mã giả. Bài này đặt cả ba vào cùng một bài toán: đi từ điểm xuất phát đến đích trên một lưới có vách đá. Bạn sẽ viết môi trường, cài thuật toán, vẽ đường học và in đường đi. Đây là bài thực hành cuối của module về mô hình và lập kế hoạch, ngay trước bài ôn tập.

## 2. Mục tiêu học tập

- [ ] Cài đặt môi trường cliff walking và ba thuật toán Sarsa, Q-learning, Dyna-Q bằng Python.
- [ ] So sánh đường học và đường đi tham lam qua nhiều hạt giống ngẫu nhiên.
- [ ] Giải thích on-policy khác off-policy bằng tình huống đi cạnh vách đá.
- [ ] Vận dụng số bước lập kế hoạch $n$ để đánh đổi giữa tương tác thật và tính toán.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Khi mô hình sai: Dyna-Q+](./03-khi-mo-hinh-sai-dyna-q.md).

Hai điều cần nhớ:

- **Cập nhật TD** (sai khác thời gian) kéo $Q(S,A)$ về phía một mục tiêu gồm phần thưởng vừa nhận và giá trị ước lượng của trạng thái kế tiếp.
- **Dyna-Q** làm ba việc sau mỗi bước thật: cập nhật Q-learning, ghi chuyển tiếp vào mô hình, rồi cập nhật thêm $n$ lần bằng chuyển tiếp lấy từ mô hình.

## 4. Thử đoán trước

1. Đường ngắn nhất đi sát mép vực. Một tác nhân thỉnh thoảng đi ngẫu nhiên có nên chọn đường đó không?
2. Nếu Q-learning học ra đường ngắn nhất, liệu tổng thưởng của nó trong lúc học có chắc cao nhất?
3. Dyna-Q với $n = 0$ giống thuật toán nào?

## 5. Kiến thức cốt lõi

### 5.1. Bài toán vách đá

**Gridworld** (thế giới ô lưới) là môi trường mà mỗi trạng thái là một ô. **Cliff walking** (đi trên mép vực) là một gridworld kinh điển trong sách của Sutton và Barto. Lưới có 4 hàng, 12 cột:

| Hàng | Nội dung |
|---|---|
| 0, 1, 2 | Toàn bộ là ô đi được |
| 3 | Ô đầu là xuất phát S, ô cuối là đích G, 10 ô ở giữa là vách đá |

Luật chơi:

- Có 4 hành động: lên, phải, xuống, trái. Đi ra ngoài lưới thì đứng yên.
- Mỗi bước nhận thưởng $-1$.
- Bước vào vách đá nhận $-100$ và bị đưa về S. Episode vẫn tiếp tục.
- Episode kết thúc khi tới G. Hệ số chiết khấu $\gamma = 1$.

Đường ngắn nhất đi ngay trên mép vực: lên 1, sang phải 11, xuống 1, tổng 13 bước. Một đường an toàn là đi lên hàng trên cùng rồi mới sang phải: 17 bước (tính tay).

### 5.2. Viết môi trường

Môi trường chỉ cần một hàm nhận trạng thái và hành động, trả về trạng thái mới, phần thưởng và cờ kết thúc.

```python
import random

ROWS, COLS = 4, 12
START, GOAL = (3, 0), (3, 11)
ACTIONS = [(-1, 0), (0, 1), (1, 0), (0, -1)]  # lên, phải, xuống, trái

def step(state, a):
    r = min(max(state[0] + ACTIONS[a][0], 0), ROWS - 1)
    c = min(max(state[1] + ACTIONS[a][1], 0), COLS - 1)
    if r == 3 and 0 < c < COLS - 1:  # rơi xuống vách đá
        return START, -100, False
    return (r, c), -1, (r, c) == GOAL

def new_q():
    return {(r, c): [0.0] * 4 for r in range(ROWS) for c in range(COLS)}

def eps_greedy(Q, s, eps, rng):
    if rng.random() < eps:
        return rng.randrange(4)
    best = max(Q[s])
    return rng.choice([a for a in range(4) if Q[s][a] == best])
```

Chính sách **ε-greedy** (tham lam có thăm dò) chọn ngẫu nhiên với xác suất $\varepsilon$, còn lại chọn hành động có $Q$ lớn nhất. Khi nhiều hành động bằng điểm, hàm trên chọn ngẫu nhiên trong số đó. Nếu luôn lấy hành động đầu tiên, tác nhân sẽ bị lệch về một hướng lúc mới học.

### 5.3. Sarsa

**Sarsa** là thuật toán **on-policy** (học giá trị của chính sách đang dùng để hành động):

$$Q(S,A) \leftarrow Q(S,A) + \alpha\,[R + \gamma Q(S',A') - Q(S,A)]$$

$A'$ là hành động sẽ thực sự được thực hiện ở bước sau, kể cả khi đó là một bước thăm dò.

```python
def sarsa(episodes, seed, alpha=0.5, gamma=1.0, eps=0.1):
    rng, Q, returns = random.Random(seed), new_q(), []
    for _ in range(episodes):
        s, done, G = START, False, 0
        a = eps_greedy(Q, s, eps, rng)
        while not done:
            s2, r, done = step(s, a)
            a2 = eps_greedy(Q, s2, eps, rng)
            Q[s][a] += alpha * (r + gamma * Q[s2][a2] - Q[s][a])
            s, a, G = s2, a2, G + r
        returns.append(G)
    return Q, returns
```

Giá trị $Q$ tại ô đích không bao giờ được cập nhật vì không có hành động nào xuất phát từ đó. Nó luôn bằng 0, đúng như quy ước cho trạng thái kết thúc.

### 5.4. Q-learning và Dyna-Q trong một hàm

**Q-learning** là thuật toán **off-policy** (học giá trị của một chính sách khác với chính sách đang hành động). Nó hành động theo ε-greedy nhưng học về chính sách tham lam:

$$Q(S,A) \leftarrow Q(S,A) + \alpha\,[R + \gamma \max_a Q(S',a) - Q(S,A)]$$

Dyna-Q dùng đúng phép cập nhật này cho cả kinh nghiệm thật lẫn mô phỏng. Vì vậy một hàm là đủ: đặt `n=0` ta được Q-learning.

```python
def dyna_q(episodes, seed, n=0, alpha=0.5, gamma=1.0, eps=0.1):
    rng, Q, returns = random.Random(seed), new_q(), []
    model = {}  # model[s][a] = (r, s2)

    def update(s, a, r, s2):
        Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])

    for _ in range(episodes):
        s, done, G = START, False, 0
        while not done:
            a = eps_greedy(Q, s, eps, rng)
            s2, r, done = step(s, a)
            update(s, a, r, s2)                   # học trực tiếp
            model.setdefault(s, {})[a] = (r, s2)  # học mô hình
            for _ in range(n):                    # lập kế hoạch
                ps = rng.choice(list(model))
                pa = rng.choice(list(model[ps]))
                update(ps, pa, *model[ps][pa])
            s, G = s2, G + r
        returns.append(G)
    return Q, returns
```

Mô hình ở đây là một **sample model** (mô hình mẫu) dạng bảng. Môi trường xác định, nên mỗi cặp trạng thái và hành động chỉ cần nhớ một kết quả.

```mermaid
flowchart LR
    A["Chọn hành động ε-greedy"] --> B["Môi trường trả R và S mới"]
    B --> C["Cập nhật Q từ bước thật"]
    B --> D["Ghi vào mô hình"]
    D --> E["Lập kế hoạch n lần"]
    E --> F["Bảng Q"]
    C --> F
    F --> A
```

### 5.5. Đường học và đường đi

**Đường học** (learning curve) là tổng thưởng của từng episode. Một lần chạy rất nhiễu, nên ta lấy trung bình qua nhiều hạt giống ngẫu nhiên. **Đường đi tham lam** là đường thu được khi tắt thăm dò và luôn chọn hành động tốt nhất theo $Q$.

```python
import matplotlib.pyplot as plt

def average_curve(train, runs=20, episodes=500, **kwargs):
    curves = [train(episodes, seed, **kwargs)[1] for seed in range(runs)]
    return [sum(column) / runs for column in zip(*curves)]

def greedy_path(Q, limit=100):
    s, path = START, [START]
    for _ in range(limit):
        s, _, done = step(s, max(range(4), key=lambda a: Q[s][a]))
        path.append(s)
        if done:
            break
    return path

def show(path):
    for r in range(ROWS):
        base = "S" + "C" * (COLS - 2) + "G" if r == 3 else "." * COLS
        print("".join("*" if (r, c) in path and base[c] == "." else base[c]
                      for c in range(COLS)))

for name, train, kwargs in [("Sarsa", sarsa, {}),
                            ("Q-learning", dyna_q, {"n": 0}),
                            ("Dyna-Q n=5", dyna_q, {"n": 5})]:
    plt.plot(average_curve(train, **kwargs), label=name)
    print(name)
    show(greedy_path(train(500, 0, **kwargs)[0]))
plt.xlabel("Episode")
plt.ylabel("Tổng thưởng trung bình")
plt.ylim(-100, 0)
plt.legend()
plt.show()
```

## 6. Giải thích chi tiết

### 6.1. Vì sao hai đường đi khác nhau

Hãy đứng ở một ô ngay trên vực. Q-learning đánh giá ô kế tiếp bằng hành động tốt nhất tại đó. Nó ngầm giả định rằng từ nay mình không bao giờ trượt chân. Với giả định ấy, đi sát mép là tốt nhất, và đường 13 bước đúng là tối ưu cho chính sách tham lam.

Sarsa đánh giá ô kế tiếp bằng hành động thực sự sẽ làm. Với $\varepsilon = 0.1$, đôi lúc hành động đó là bước xuống vực. Các cú rơi này đi vào giá trị của những ô sát mép và kéo chúng xuống. Sarsa vì thế có xu hướng đi xa vực hơn.

Cả hai đều không sai. Chúng trả lời hai câu hỏi khác nhau:

| Tiêu chí | Sarsa | Q-learning | Dyna-Q |
|---|---|---|---|
| Kiểu học | On-policy | Off-policy | Off-policy |
| Giá trị ở trạng thái kế | $Q(S',A')$ | $\max_a Q(S',a)$ | $\max_a Q(S',a)$ |
| Dùng mô hình | Không | Không | Có, học từ dữ liệu |
| Xu hướng đường đi | Xa vực | Sát vực | Sát vực |
| Tổng thưởng khi vẫn thăm dò | Thường cao hơn | Thường thấp hơn | Gần Q-learning về lâu dài |
| Tính toán mỗi bước thật | 1 cập nhật | 1 cập nhật | $1 + n$ cập nhật |

### 6.2. Dyna-Q thay đổi điều gì

Lập kế hoạch không đổi đích đến của việc học. Dyna-Q vẫn dùng mục tiêu $\max$, nên vẫn hướng tới đường sát vực. Cái nó thay đổi là **tốc độ lan truyền thông tin** tính theo số bước thật.

Với Q-learning một bước, thông tin từ đích chỉ lùi thêm được một ít ô sau mỗi lần đi qua. Dyna-Q phát lại các chuyển tiếp đã nhớ, nên thông tin lan xa hơn mà không cần đi lại ngoài môi trường. Đổi lại, mỗi bước thật tốn thêm $n$ cập nhật.

Lợi ích này phụ thuộc bài toán. Ở cliff walking, mọi bước đều có thưởng $-1$ và cú rơi được nhận biết ngay, nên khác biệt có thể không nổi bật như trong mê cung chỉ thưởng ở đích. Hãy đo thay vì đoán.

> [!TIP] Mẹo
> Trước khi so sánh, hãy kiểm tra rằng `dyna_q` với `n=0` cho đường học hợp lý như Q-learning. Sau đó mới tăng $n$. Nếu lỗi nằm ở phần học trực tiếp, lập kế hoạch chỉ làm lỗi khó tìm hơn.

> [!WARNING] Cảnh báo
> Đường học và đường đi tham lam đo hai thứ khác nhau. Đường học tính cả các bước thăm dò, còn đường đi tham lam thì không. Thuật toán có đường đi ngắn hơn vẫn có thể có đường học thấp hơn.

### 6.3. Giới hạn khi đọc kết quả

- Với $\alpha = 0.5$ cố định, $Q$ của Sarsa tiếp tục dao động theo các bước thăm dò. Đường đi in ra có thể khác nhau giữa các hạt giống, thậm chí đi vòng đến hết `limit`.
- Nếu $\varepsilon$ giảm dần về 0 đủ chậm, và bước học thỏa điều kiện hội tụ, Sarsa cũng tiến tới chính sách tối ưu.
- Mô hình bảng chỉ đúng khi môi trường xác định và không đổi. Nếu vách đá dịch chuyển, mô hình sẽ lỗi thời và cần cơ chế như Dyna-Q+.

> [!NOTE] Ghi chú
> Muốn so sánh công bằng, hãy giữ nguyên $\alpha$, $\varepsilon$, số episode và tập hạt giống. Cùng hạt giống không có nghĩa là các thuật toán đi cùng một quỹ đạo, vì chúng cập nhật khác nhau.

## 7. Ví dụ minh họa

Ví dụ minh họa: tác nhân ở ô hàng 2, cột 5, chọn đi phải và tới ô hàng 2, cột 6. Ô này nằm ngay trên vực. Giả sử $Q(S, \text{phải}) = -7$ và tại $S'$ có:

| Hành động ở $S'$ | Lên | Phải | Xuống | Trái |
|---|---|---|---|---|
| $Q(S',a)$ | $-8$ | $-6$ | $-113$ | $-8$ |

Lấy $R = -1$, $\gamma = 1$, $\alpha = 0.5$, $\varepsilon = 0.1$. Các số dưới đây đều tính tay.

**Bước 1: Q-learning.** Giá trị lớn nhất tại $S'$ là $-6$. Mục tiêu là $-1 + (-6) = -7$. Sai số TD bằng 0, nên $Q$ giữ nguyên $-7$. Rủi ro rơi không ảnh hưởng gì.

**Bước 2: Sarsa, khi bước sau là đi phải.** Mục tiêu cũng là $-7$, nên $Q$ không đổi.

**Bước 3: Sarsa, khi bước sau là một cú thăm dò đi xuống.** Mục tiêu là $-1 + (-113) = -114$. Giá trị mới là $-7 + 0.5 \times (-114 + 7) = -60.5$. Một lần thăm dò xấu làm ô này kém hấp dẫn hẳn đi.

**Bước 4: Tính trung bình.** Với 4 hành động, hành động tham lam được chọn với xác suất $1 - \varepsilon + \varepsilon/4 = 0.925$, mỗi hành động khác là $0.025$. Giá trị kỳ vọng tại $S'$ là:

$$0.925(-6) + 0.025(-8) + 0.025(-113) + 0.025(-8) = -8.775$$

Mục tiêu kỳ vọng là $-9.775$, thấp hơn $-7$ của Q-learning. Lý do: Sarsa tính cả khả năng trượt chân. Đây cũng chính là mục tiêu mà Expected Sarsa dùng trực tiếp trong mỗi cập nhật.

## 8. Thực hành

**Đề bài.** Dùng lại mã ở trên để làm hai việc:

1. Viết thêm hàm `expected_sarsa` và so đường học, đường đi của nó với Sarsa và Q-learning.
2. Với $n$ bằng 0, 5 và 50, huấn luyện trong 5, 10, 25 và 50 episode. Ghi lại đường đi tham lam có tới đích không và dài bao nhiêu bước.

- [ ] Đã dự đoán kết quả trước khi chạy.
- [ ] Đã viết `expected_sarsa` với cùng tham số mặc định.
- [ ] Đã chạy nhiều hạt giống cho mỗi giá trị $n$.
- [ ] Đã viết 2–3 câu giải thích điều quan sát được, kể cả khi trái dự đoán.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Expected Sarsa thay giá trị của một hành động cụ thể bằng kỳ vọng theo chính sách ε-greedy.

```python
def expected_sarsa(episodes, seed, alpha=0.5, gamma=1.0, eps=0.1):
    rng, Q, returns = random.Random(seed), new_q(), []
    for _ in range(episodes):
        s, done, G = START, False, 0
        while not done:
            a = eps_greedy(Q, s, eps, rng)
            s2, r, done = step(s, a)
            expected = (1 - eps) * max(Q[s2]) + eps * sum(Q[s2]) / 4
            Q[s][a] += alpha * (r + gamma * expected - Q[s][a])
            s, G = s2, G + r
        returns.append(G)
    return Q, returns

for n in [0, 5, 50]:
    for episodes in [5, 10, 25, 50]:
        lengths = []
        for seed in range(10):
            path = greedy_path(dyna_q(episodes, seed, n=n)[0])
            if path[-1] == GOAL:
                lengths.append(len(path) - 1)
        print(n, episodes, len(lengths), sorted(lengths))
```

Mỗi dòng in ra gồm $n$, số episode, số hạt giống tới được đích và độ dài các đường đi đó.

Cách đọc kết quả:

- Expected Sarsa có tính đến thăm dò như Sarsa, nhưng không chịu thêm nhiễu từ việc lấy mẫu $A'$. Bạn có thể kỳ vọng đường học của nó ổn định hơn.
- Khi $n$ lớn hơn, thường cần ít episode thật hơn để đường tham lam tới đích. Đây là xu hướng, không phải bảo đảm cho từng hạt giống.
- Số episode bằng nhau chưa chắc là số bước thật bằng nhau. Muốn đo chặt hơn, hãy đếm thêm số lần gọi `step` trên môi trường.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Sarsa với Q-learning khi viết mã** — trong Sarsa, hành động `a2` dùng để cập nhật phải đúng là hành động được thực hiện ở bước sau. Chọn lại một hành động khác là sai thuật toán.
- **Nhầm cú rơi với kết thúc episode** — ở bài toán này, rơi xuống vực chỉ đưa tác nhân về S. Chỉ ô đích mới kết thúc.
- **Nhầm bước lập kế hoạch với bước thật** — vòng lập kế hoạch chỉ đọc từ `model` và cập nhật `Q`. Nó không gọi `step`, không đổi trạng thái hiện tại và không cộng vào tổng thưởng.
- **Nhầm đường đi ngắn với hiệu quả lúc học tốt** — xem cả đường học lẫn đường đi tham lam rồi mới kết luận.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi câu 2–4 dòng:

1. Vì sao cùng một chính sách ε-greedy mà Sarsa và Q-learning đánh giá ô sát vực khác nhau?
2. Mô hình trong Dyna-Q lưu gì, được ghi lúc nào và được dùng lúc nào?
3. Trong một ứng dụng thật, khi nào bạn chấp nhận đường dài hơn để đổi lấy an toàn?
4. Điều gì xảy ra với Dyna-Q nếu môi trường đổi sau khi mô hình đã được học?

## 11. Câu hỏi ôn tập

### Câu 1

Cho $R = -1$, $\gamma = 1$. Tại $S'$, bốn giá trị $Q$ là $-4$, $-9$, $-30$ và $-7$. Hành động tiếp theo thực sự được chọn có giá trị $-30$. Mục tiêu cập nhật của Sarsa và Q-learning lần lượt là bao nhiêu?

A. $-5$ và $-31$  
B. $-31$ và $-5$  
C. $-31$ và $-13.5$  
D. $-30$ và $-4$  

**Đáp án:** B. **Giải thích:** Sarsa dùng hành động được chọn, nên mục tiêu là $-1 - 30 = -31$. Q-learning dùng giá trị lớn nhất, nên mục tiêu là $-1 - 4 = -5$. A đảo thứ tự. C dùng trung bình cộng cho Q-learning. D quên cộng phần thưởng.

### Câu 2

Trên bài toán cliff walking với ε-greedy cố định, vì sao Q-learning có thể học ra đường ngắn hơn Sarsa nhưng lại nhận tổng thưởng thấp hơn trong lúc học?

A. Q-learning dùng bước học nhỏ hơn Sarsa nên cần đi qua vách đá nhiều lần mới nhận ra nguy hiểm  
B. Q-learning không nhận phần thưởng âm khi rơi, do phép lấy giá trị lớn nhất đã loại bỏ phần thưởng đó  
C. Nó đánh giá theo chính sách tham lam, còn hành vi thật vẫn thăm dò và đôi lúc rơi khỏi mép vực  
D. Sarsa dùng mô hình của môi trường để tránh trước các ô vách đá, còn Q-learning thì không dùng  

**Đáp án:** C. **Giải thích:** đường sát vực tối ưu khi không thăm dò, nhưng tác nhân vẫn thăm dò nên thỉnh thoảng rơi. A sai vì hai thuật toán có thể dùng cùng bước học. B sai vì phần thưởng $R$ luôn nằm trong mục tiêu. D sai vì cả Sarsa lẫn Q-learning đều không dùng mô hình.

### Câu 3

Trong Tabular Dyna-Q, đặt số bước lập kế hoạch $n = 0$ thì thuật toán trở thành gì về mặt cập nhật giá trị?

A. Q-learning một bước  
B. Sarsa một bước, vì không còn trải nghiệm mô phỏng  
C. Monte Carlo, vì chỉ còn dùng trải nghiệm thật  
D. Quy hoạch động, vì vẫn còn lưu một mô hình  

**Đáp án:** A. **Giải thích:** phần còn lại là cập nhật trực tiếp với mục tiêu $\max$, đúng là Q-learning. Mô hình vẫn được ghi nhưng không dùng. B sai vì Sarsa dùng $Q(S',A')$. C sai vì cập nhật vẫn bootstrap ngay sau mỗi bước. D sai vì không có phép quét dùng mô hình.

### Câu 4

Những phát biểu nào đúng về phần lập kế hoạch của Tabular Dyna-Q cơ bản? (chọn nhiều)

A. Mô hình được xây từ các chuyển tiếp thật mà tác nhân đã quan sát  
B. Mỗi bước lập kế hoạch gọi môi trường thật để lấy phần thưởng mới nhất  
C. Cặp trạng thái và hành động được lấy mẫu trong số những cặp đã từng thử  
D. Tăng $n$ làm tăng khối lượng tính toán cho mỗi bước tương tác thật  

**Đáp án:** A, C, D. **Giải thích:** mô hình học từ dữ liệu thật, chỉ biết các cặp đã thử, và mỗi bước thật kéo theo $n$ cập nhật thêm. B sai vì lập kế hoạch chỉ truy vấn mô hình, không tương tác với môi trường.

### Câu 5

Đúng hay sai: Trên cliff walking, nếu $\varepsilon$ giảm dần về 0 theo lịch phù hợp và bước học thỏa điều kiện hội tụ, Sarsa có thể tiến tới đường tối ưu sát vách đá.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sarsa học giá trị của chính sách đang dùng. Khi chính sách tiến dần tới tham lam và mọi cặp vẫn được thăm đủ nhiều, rủi ro do thăm dò biến mất dần, nên Sarsa tiến tới chính sách tối ưu.

### Câu 6

Một tác nhân Q-learning có $Q(S,A) = -7$. Nó rơi xuống vách đá, nhận $R = -100$ và trở về trạng thái xuất phát, nơi giá trị $Q$ lớn nhất là $-13$. Với $\alpha = 0.5$ và $\gamma = 1$, $Q(S,A)$ mới bằng bao nhiêu?

A. $-113$  
B. $-53.5$  
C. $-56.5$  
D. $-60$  

**Đáp án:** D. **Giải thích:** mục tiêu là $-100 + (-13) = -113$. Giá trị mới là $-7 + 0.5 \times (-113 + 7) = -60$. A là mục tiêu, chưa áp dụng bước học. B bỏ giá trị của trạng thái xuất phát. C không khớp công thức cập nhật vì tính sai phần $Q$ cũ.

### Câu 7

Giả sử một công ty huấn luyện robot giao hàng ngay trong kho thật, gần một cầu thang. Robot luôn thăm dò 10% số bước và công ty muốn hạn chế sự cố trong lúc học. Lựa chọn nào hợp lý nhất?

A. Q-learning, vì nó học đường ngắn nhất và do đó ít gặp sự cố nhất khi đang thăm dò  
B. Sarsa hoặc Expected Sarsa, vì giá trị học được có tính đến rủi ro do thăm dò  
C. Dyna-Q với $n$ thật lớn, vì lập kế hoạch khiến robot không còn thăm dò ngoài kho  
D. Q-learning với $\varepsilon$ lớn hơn, vì thăm dò nhiều hơn giúp robot tránh cầu thang  

**Đáp án:** B. **Giải thích:** hai thuật toán on-policy này đánh giá thấp các vị trí mà một bước thăm dò có thể gây tai nạn. A sai vì đường ngắn có thể sát chỗ nguy hiểm. C sai vì lập kế hoạch không tắt thăm dò. D làm tăng số lần đi ngẫu nhiên, tức tăng rủi ro. Trong thực tế vẫn cần rào chắn an toàn, vì học tăng cường không bảo đảm tránh được sự cố.

### Câu 8

Tự luận ngắn: vì sao nên so sánh các thuật toán bằng đường học trung bình qua nhiều hạt giống, thay vì một lần chạy duy nhất?

**Đáp án:** Tổng thưởng của một lần chạy dao động mạnh do thăm dò và cách phá hòa ngẫu nhiên, nên một lần chạy có thể khiến thuật toán kém hơn trông như tốt hơn. Lấy trung bình qua nhiều hạt giống, với cùng tham số và cùng số episode, làm lộ xu hướng chung và giúp so sánh đáng tin cậy hơn.

## 12. Tóm tắt kiến thức

- Cliff walking cho thấy rõ khác biệt giữa on-policy và off-policy: có nên tính rủi ro thăm dò vào giá trị hay không.
- Sarsa dùng $Q(S',A')$ và có xu hướng chọn đường xa vực khi $\varepsilon$ còn lớn.
- Q-learning dùng $\max_a Q(S',a)$, học đường sát vực dù hành vi thật vẫn có thể rơi.
- Dyna-Q là Q-learning cộng mô hình và $n$ cập nhật mô phỏng, đổi tính toán lấy ít tương tác thật hơn.
- Cần xem cả đường học lẫn đường đi tham lam, và lấy trung bình qua nhiều hạt giống.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: Sutton và Barto, Reinforcement Learning: An Introduction (ví dụ Cliff Walking, Dyna Maze); các khái niệm Expected Sarsa, điều kiện GLIE, prioritized sweeping.

## 14. Bài học tiếp theo

[Ôn tập: Mô hình, lập kế hoạch và Dyna](./05-on-tap-mo-hinh-lap-ke-hoach-va-dyna.md). Bài ôn tập gom lại mô hình, lập kế hoạch, Dyna-Q và Dyna-Q+ để bạn kiểm tra mình đã nối được các ý với phần vừa cài đặt hay chưa.
