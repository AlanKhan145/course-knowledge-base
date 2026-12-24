---
id: "rl2--12"
title: "Lập kế hoạch và kiến trúc Dyna"
description: "Sau bài này, bạn giải thích được lập kế hoạch bằng mô hình, mô tả kiến trúc Dyna và tự tính tay các bước cập nhật của Tabular Dyna-Q."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "planning", "dyna-q", "model-based"]
objectives:
  - "Giải thích lập kế hoạch là gì và vì sao kinh nghiệm mô phỏng giúp cải thiện chính sách"
  - "So sánh Q-learning, Q-planning và Dyna-Q về nơi lấy kinh nghiệm và chi phí tính toán"
  - "Liệt kê các thành phần của kiến trúc Dyna và các bước của thuật toán Tabular Dyna-Q"
  - "Vận dụng quy tắc cập nhật để tính tay một vài bước Dyna-Q trên môi trường xác định"
prerequisites:
  - "Bài trước: Mô hình là gì: mô hình mẫu và mô hình phân phối"
assessment: true
---

# Lập kế hoạch và kiến trúc Dyna

> [!SUMMARY] Tóm tắt nhanh
> Tương tác thật với môi trường thường tốn thời gian, chi phí và có rủi ro. Dyna cho tác tử học từ mỗi bước thật, rồi dùng mô hình để "ôn lại" nhiều lần, nhờ đó cần ít tương tác hơn để có chính sách tốt.

## 1. Tổng quan

Q-learning học được chính sách tốt mà không cần mô hình, nhưng mỗi kinh nghiệm thật chỉ được dùng một lần. Nếu có một mô hình của môi trường, tác tử có thể tạo thêm kinh nghiệm trong "trí tưởng tượng" và tiếp tục học từ đó. Bài này nói về **planning** (lập kế hoạch), cách nó dùng lại phép cập nhật của Q-learning, và kiến trúc **Dyna** ghép học thật với lập kế hoạch. Đây là phần nối giữa khái niệm mô hình và câu hỏi tiếp theo: nếu mô hình sai thì sao.

## 2. Mục tiêu học tập

- [ ] Giải thích lập kế hoạch là gì và vì sao kinh nghiệm mô phỏng giúp cải thiện chính sách.
- [ ] So sánh Q-learning, Q-planning và Dyna-Q về nơi lấy kinh nghiệm và chi phí tính toán.
- [ ] Liệt kê các thành phần của kiến trúc Dyna và các bước của Tabular Dyna-Q.
- [ ] Tính tay được vài bước Dyna-Q trên một môi trường xác định.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Mô hình là gì: mô hình mẫu và mô hình phân phối](./01-mo-hinh-la-gi-mo-hinh-mau-va-mo-hinh-phan-phoi.md).

Hai điều cần nhớ:

- **Model** (mô hình) nhận một trạng thái và một hành động, rồi cho biết trạng thái tiếp theo và phần thưởng. Mô hình mẫu trả về một kết quả cụ thể. Mô hình phân phối trả về xác suất của mọi kết quả.
- **Q-learning** cập nhật giá trị hành động $Q(s,a)$ về phía mục tiêu $r + \gamma \max_{a'} Q(s',a')$.

## 4. Thử đoán trước

1. Một robot vừa tìm được đích trong mê cung sau rất nhiều bước đi ngẫu nhiên. Với Q-learning, có bao nhiêu cặp trạng thái và hành động được tăng giá trị trong lần chạy đầu tiên đó?
2. Nếu robot nhớ lại các bước đã đi và cập nhật lại nhiều lần, điều gì sẽ thay đổi?
3. Ôn lại một bước đi mà mọi giá trị liên quan đều bằng 0 thì có ích không?

## 5. Kiến thức cốt lõi

### 5.1. Lập kế hoạch là gì

**Lập kế hoạch** là quá trình dùng mô hình để tạo ra và cải thiện chính sách. Cách tiếp cận chính trong bài này gồm hai bước:

1. Lấy mẫu kinh nghiệm từ mô hình.
2. Dùng kinh nghiệm đó để cập nhật hàm giá trị, giống hệt như đang tương tác với môi trường thật.

"Lấy mẫu kinh nghiệm từ mô hình" nghĩa là tưởng tượng các kịch bản có thể xảy ra, dựa trên hiểu biết về cách môi trường vận hành.

Ví dụ minh họa: Giả sử bạn biết con đường đi làm hay kẹt ở một ngã tư. Trước khi ra khỏi nhà, bạn hình dung "nếu rẽ trái thì sẽ ra sao" và đổi lộ trình. Bạn đã cải thiện quyết định mà chưa phải đi bước nào.

Điểm mấu chốt là phép cập nhật khi lập kế hoạch **chỉ dùng kinh nghiệm mô phỏng**. Vì vậy chính sách có thể được cải thiện mà không cần hành động thật, hoặc được cải thiện song song với vòng lặp tương tác trong môi trường.

Lợi ích:

- Tận dụng mô hình để tối ưu chính sách hiệu quả hơn.
- Hạn chế rủi ro và chi phí của những hành động thật không cần thiết.

### 5.2. Hai nguồn trải nghiệm, hai kiểu học

Tác tử có thể nhận trải nghiệm từ hai nơi:

- **Environment** (môi trường): tác tử hành động thật và quan sát kết quả.
- **Model** (mô hình): được học từ dữ liệu của môi trường, sau đó sinh ra trải nghiệm mô phỏng để tác tử tính trước khi hành động.

Tương ứng có hai cách dùng:

- **Direct reinforcement learning** (học tăng cường trực tiếp, Direct RL): học từ tương tác thật và điều chỉnh hành vi theo phần thưởng nhận được. Q-learning là ví dụ điển hình, vì nó không dựa vào mô hình mà chỉ dựa vào kinh nghiệm trực tiếp.
- **Model-based reinforcement learning** (học tăng cường dựa trên mô hình): tạo trải nghiệm mô phỏng từ mô hình rồi dùng nó để lập kế hoạch. Cách này tiết kiệm thời gian và chi phí tương tác, đặc biệt hữu ích khi môi trường khó tiếp cận hoặc nguy hiểm.

### 5.3. Q-learning và Q-planning

Q-learning là thuật toán **model-free** (không dùng mô hình). Phép cập nhật của nó là:

$$Q(s,a) \leftarrow Q(s,a) + \alpha \left[ r + \gamma \max_{a'} Q(s',a') - Q(s,a) \right]$$

Trong đó $s$ là trạng thái hiện tại, $a$ là hành động được chọn, $r$ là phần thưởng nhận được, $s'$ là trạng thái mới, $\gamma$ là hệ số chiết khấu và $\alpha$ là tốc độ học. Phần trong ngoặc vuông gọi là **TD error** (sai số TD).

**Q-planning** dùng đúng công thức trên, nhưng bộ $(s, a, r, s')$ đến từ mô hình thay vì từ môi trường. Tác tử lặp ba việc: chọn một cặp trạng thái và hành động, hỏi mô hình kết quả, rồi cập nhật $Q$.

| Tiêu chí | Q-learning | Q-planning |
|---|---|---|
| Nguồn kinh nghiệm | Tương tác thật | Mô phỏng từ mô hình |
| Cần mô hình | Không | Có |
| Công thức cập nhật | Cập nhật Q-learning | Cập nhật Q-learning |
| Cần hành động thật để cập nhật | Có | Không |
| Rủi ro chính | Tốn nhiều tương tác | Học theo cái sai nếu mô hình sai |

### 5.4. Kiến trúc Dyna

**Dyna** kết hợp học từ môi trường thật và học từ mô phỏng. Cả hai loại trải nghiệm cùng cập nhật một bảng giá trị hành động. Nhìn khái quát, Dyna đan xen ba việc: **hành động** theo chính sách hiện tại, **học** từ kinh nghiệm thật và **lập kế hoạch** bằng mô hình. Để lập kế hoạch được, nó còn cần **học mô hình** từ chính kinh nghiệm thật.

```mermaid
flowchart LR
    P["Chính sách"] -->|"chọn hành động"| E["Môi trường"]
    E --> R["Kinh nghiệm thật"]
    R -->|"học trực tiếp"| Q["Giá trị Q"]
    R -->|"học mô hình"| M["Mô hình"]
    S["Kiểm soát tìm kiếm"] -->|"chọn cặp cần ôn"| M
    M --> K["Kinh nghiệm mô phỏng"]
    K -->|"lập kế hoạch"| Q
    Q --> P
```

Các thành phần chính:

- **Môi trường và chính sách**: tạo ra kinh nghiệm thật, dùng cho học trực tiếp.
- **Mô hình**: được học từ kinh nghiệm thật, sinh ra kinh nghiệm mô phỏng, giúp giảm chi phí học.
- **Search control** (kiểm soát tìm kiếm): quyết định mô hình sẽ mô phỏng từ trạng thái và hành động nào để cập nhật.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Phần lập kế hoạch trong Dyna đôi khi được tóm tắt là "dự đoán trạng thái tiếp theo". Dự đoán là việc của mô hình. Lập kế hoạch là dùng các dự đoán đó để cập nhật giá trị và cải thiện chính sách.

### 5.5. Thuật toán Tabular Dyna-Q

**Tabular Dyna-Q** lưu $Q$ và mô hình dưới dạng bảng. Phiên bản cơ bản giả định môi trường **deterministic** (xác định): cùng một trạng thái và hành động luôn cho cùng phần thưởng và trạng thái tiếp theo. Do đó chỉ cần quan sát một lần là mô hình nhớ được chuyển đổi ấy.

Khởi tạo $Q(s,a)$ và $Model(s,a)$ cho mọi $s \in \mathcal{S}$, $a \in \mathcal{A}(s)$. Sau đó lặp mãi:

- (a) $S \leftarrow$ trạng thái hiện tại, không phải trạng thái kết thúc.
- (b) $A \leftarrow$ hành động chọn theo **epsilon-greedy** (phần lớn chọn hành động có $Q$ cao nhất, thỉnh thoảng với xác suất $\varepsilon$ chọn ngẫu nhiên).
- (c) Thực hiện $A$, quan sát phần thưởng $R$ và trạng thái $S'$.
- (d) Học trực tiếp: $Q(S,A) \leftarrow Q(S,A) + \alpha [R + \gamma \max_a Q(S',a) - Q(S,A)]$.
- (e) Học mô hình: $Model(S,A) \leftarrow R, S'$.
- (f) Lập kế hoạch, lặp $n$ lần:
  - $S \leftarrow$ một trạng thái đã quan sát, chọn ngẫu nhiên.
  - $A \leftarrow$ một hành động đã từng thực hiện ở $S$, chọn ngẫu nhiên.
  - $R, S' \leftarrow Model(S,A)$.
  - $Q(S,A) \leftarrow Q(S,A) + \alpha [R + \gamma \max_a Q(S',a) - Q(S,A)]$.

Bước (f) gồm ba việc: kiểm soát tìm kiếm (chọn cặp đã gặp), truy vấn mô hình và cập nhật giá trị. Nếu dừng ở bước (d), tức $n = 0$, Dyna-Q chính là Q-learning.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mã giả trong tài liệu khóa học viết mục tiêu cập nhật thiếu hệ số chiết khấu. Công thức đúng là $R + \gamma \max_a Q(S',a)$ ở cả bước học trực tiếp lẫn bước lập kế hoạch.

## 6. Giải thích chi tiết

### 6.1. Vì sao lập kế hoạch giúp học nhanh

Xét một mê cung đơn giản với một robot. Phần thưởng là +1 khi đến đích và 0 ở mọi nơi khác. Bài toán có chiết khấu, nên đường đến đích càng ngắn thì giá trị càng cao. Mọi $Q$ ban đầu bằng 0.

Trong tập đầu tiên, robot đi gần như ngẫu nhiên. Theo tài liệu khóa học, nó mất 184 bước mới đến đích. Suốt chặng đó, mọi phần thưởng và giá trị đều bằng 0, nên không cập nhật nào làm $Q$ thay đổi. Chỉ bước cuối cùng, bước chạm đích, mới có sai số TD khác 0.

- **Không lập kế hoạch**: sau tập đầu, chỉ một giá trị hành động được tăng. Ở mỗi tập sau, thông tin phần thưởng chỉ lan ngược thêm từng chút theo các bước robot thật sự đi qua. Vì vậy các tập đầu vẫn rất dài.
- **Có lập kế hoạch**, ví dụ 100 bước lập kế hoạch sau mỗi bước thật: mô hình đã nhớ các trạng thái robot từng ghé. Khi đích được tìm thấy, các cập nhật mô phỏng đưa giá trị lan ngược sang những trạng thái khác mà robot không cần đi lại. Theo tài liệu khóa học, sau một bước đã có hai trạng thái được cập nhật giá trị. Robot dần biết hành động đúng trong đoạn hành lang cuối, rồi thông tin lan ra toàn bộ không gian trạng thái đã biết.

Cũng theo tài liệu khóa học, sau hai tập, robot đã có chính sách hiệu quả: từ hầu hết các trạng thái, nó chỉ cần 18 bước để đến đích.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Không nên hiểu rằng khi không lập kế hoạch, mọi tập sau đều dài như tập đầu. Q-learning vẫn tiến bộ, nhưng chậm hơn nhiều vì mỗi bước thật chỉ cho một lần cập nhật.

### 6.2. Số bước lập kế hoạch ảnh hưởng thế nào

| Số bước lập kế hoạch $n$ | Hành vi theo tài liệu khóa học |
|---|---|
| 0 | Giống hệt Q-learning |
| 5 | Đạt mức hiệu suất tương tự Q-learning nhưng nhanh hơn |
| 50 | Tìm ra chính sách tốt chỉ sau khoảng ba tập |

Nhìn chung, trong ví dụ này, càng lập kế hoạch nhiều thì tác tử càng hoạt động tốt. Cái giá là tính toán: mỗi bước thật tốn $1 + n$ lần cập nhật. Dyna-Q đổi thêm tính toán lấy ít tương tác hơn. Q-learning rẻ hơn ở mỗi bước nhưng cần nhiều tập và nhiều thời gian tương tác hơn để đạt cùng mức.

> [!TIP] Khi nào nên dùng
> Dyna đáng giá khi một bước thật đắt hơn nhiều so với một phép cập nhật trong máy, chẳng hạn robot phải di chuyển thật hoặc thao tác sai có thể làm hỏng thiết bị. Nếu môi trường vốn là một trình mô phỏng rất rẻ, lợi ích sẽ nhỏ hơn.

### 6.3. Vì sao cần nhiều bước lập kế hoạch

Kiểm soát tìm kiếm của Dyna-Q cơ bản chọn cặp **ngẫu nhiên**. Nhiều cặp được chọn có sai số TD bằng 0, nên cập nhật không tạo ra thay đổi nào. Chuyện này hay xảy ra khi hầu hết phần thưởng bằng 0 và giá trị khởi tạo cũng bằng 0.

Nếu các cặp được xử lý theo thứ tự hợp lý hơn, ví dụ ưu tiên những cặp đứng ngay trước một giá trị vừa thay đổi, lượng cập nhật lãng phí giảm mạnh. Theo tài liệu khóa học, tác tử khi đó có thể học được chính sách tốt chỉ với khoảng một phần sáu số cập nhật lập kế hoạch. Môi trường càng lớn thì tỷ lệ cặp "vô ích" càng cao, nên chọn ngẫu nhiên càng kém.

> [!WARNING] Mô hình chỉ biết điều đã gặp
> Dyna-Q cơ bản chỉ mô phỏng các cặp đã trải nghiệm. Nó không tự suy ra được đường đi chưa từng thử, nên vẫn cần khám phá. Ngoài ra, nếu môi trường thay đổi hoặc không xác định, mô hình ghi đè một kết quả duy nhất có thể dẫn tác tử đi sai.

## 7. Ví dụ minh họa

Một chú thỏ sống trong môi trường có hai trạng thái A và B:

- Ở A, đi phải thì sang B, phần thưởng 0.
- Ở B, đi phải thì vẫn ở B, phần thưởng 1.
- Ở B, đi trái thì về A, phần thưởng 0.

Các chuyển đổi là xác định. Giả sử ở A chỉ có hành động đi phải, $\alpha = 0{,}5$, $\gamma = 0{,}9$, mọi $Q$ bằng 0 và thỏ bắt đầu ở A. Các số dưới đây là tính tay.

**Bước thật 1: ở A, đi phải, nhận 0, sang B.**

Mục tiêu là $0 + 0{,}9 \times 0 = 0$, nên $Q(A,\text{phải})$ vẫn bằng 0. Mô hình ghi: (A, phải) cho (0, B). Lúc này có lập kế hoạch cũng chưa ích gì.

**Bước thật 2: ở B, đi phải, nhận 1, ở lại B.**

Học trực tiếp: $Q(B,\text{phải}) = 0 + 0{,}5 \times (1 + 0 - 0) = 0{,}5$. Mô hình ghi: (B, phải) cho (1, B).

**Lập kế hoạch với $n = 3$.** Giả sử các cặp được chọn lần lượt như bảng.

| Lần | Cặp được chọn | Mục tiêu | Giá trị mới |
|---|---|---|---|
| 1 | (A, phải) | $0 + 0{,}9 \times 0{,}5 = 0{,}45$ | $0 + 0{,}5 \times 0{,}45 = 0{,}225$ |
| 2 | (B, phải) | $1 + 0{,}9 \times 0{,}5 = 1{,}45$ | $0{,}5 + 0{,}5 \times 0{,}95 = 0{,}975$ |
| 3 | (A, phải) | $0 + 0{,}9 \times 0{,}975 = 0{,}8775$ | $0{,}225 + 0{,}5 \times 0{,}6525 = 0{,}55125$ |

**Kết quả.** Chỉ với hai bước thật, thỏ đã có $Q(B,\text{phải}) = 0{,}975$ và $Q(A,\text{phải}) = 0{,}55125$. Q-learning với cùng hai bước đó chỉ có $0{,}5$ và $0$. Lý do là mô hình cho phép quay lại (A, phải) sau khi giá trị ở B đã tăng, mà thỏ không cần đi về A.

## 8. Thực hành

**Đề bài.** Tiếp tục ví dụ trên. Hiện $Q(A,\text{phải}) = 0{,}55125$, $Q(B,\text{phải}) = 0{,}975$, $Q(B,\text{trái}) = 0$, và thỏ đang ở B. Vẫn dùng $\alpha = 0{,}5$, $\gamma = 0{,}9$. Thỏ chọn đi trái. Sau đó lập kế hoạch 2 lần, lần lượt với (B, phải) rồi (A, phải). Hãy tính các giá trị mới.

- [ ] Viết kết quả thật quan sát được và cập nhật $Q(B,\text{trái})$.
- [ ] Ghi thêm chuyển đổi mới vào mô hình.
- [ ] Thực hiện hai cập nhật lập kế hoạch đúng thứ tự.
- [ ] Đối chiếu bằng cách chạy đoạn mã trong lời giải với các giá trị $n$ khác nhau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thỏ nhận 0 và về A.

- Học trực tiếp: mục tiêu $0 + 0{,}9 \times 0{,}55125 = 0{,}496125$, nên $Q(B,\text{trái}) = 0{,}2480625$.
- Mô hình ghi: (B, trái) cho (0, A).
- Lập kế hoạch với (B, phải): mục tiêu $1 + 0{,}9 \times 0{,}975 = 1{,}8775$, nên $Q(B,\text{phải}) = 1{,}42625$.
- Lập kế hoạch với (A, phải): mục tiêu $0{,}9 \times 1{,}42625 = 1{,}283625$, nên $Q(A,\text{phải}) = 0{,}9174375$.

Đoạn mã Dyna-Q cho đúng môi trường này. Hãy đổi `n` và `steps` rồi so sánh các bảng $Q$ thu được.

```python
import random

ACTIONS = {"A": ["right"], "B": ["right", "left"]}
ENV = {("A", "right"): (0, "B"),
       ("B", "right"): (1, "B"),
       ("B", "left"): (0, "A")}

def update(Q, s, a, r, s2, alpha, gamma):
    best_next = max(Q[(s2, b)] for b in ACTIONS[s2])
    Q[(s, a)] += alpha * (r + gamma * best_next - Q[(s, a)])

def dyna_q(steps=20, n=5, alpha=0.5, gamma=0.9, eps=0.1, seed=0):
    rng = random.Random(seed)
    Q = {sa: 0.0 for sa in ENV}
    model, s = {}, "A"
    for _ in range(steps):
        best = max(Q[(s, b)] for b in ACTIONS[s])
        greedy = [b for b in ACTIONS[s] if Q[(s, b)] == best]
        a = rng.choice(ACTIONS[s] if rng.random() < eps else greedy)
        r, s2 = ENV[(s, a)]
        update(Q, s, a, r, s2, alpha, gamma)  # học trực tiếp
        model[(s, a)] = (r, s2)               # học mô hình
        for _ in range(n):                    # lập kế hoạch
            ps = rng.choice(sorted({k[0] for k in model}))
            pa = rng.choice([k[1] for k in model if k[0] == ps])
            pr, ps2 = model[(ps, pa)]
            update(Q, ps, pa, pr, ps2, alpha, gamma)
        s = s2
    return Q

print(dyna_q(n=0))
print(dyna_q(n=5))
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm học mô hình với lập kế hoạch** — học mô hình là ghi lại môi trường phản ứng thế nào; lập kế hoạch là dùng mô hình để cập nhật $Q$.
- **Nhầm bước lập kế hoạch với bước thật** — với $n = 50$, tác tử vẫn chỉ di chuyển một bước, còn 50 lần cập nhật kia diễn ra trong bộ nhớ.
- **Nhầm mô phỏng tùy ý với mô phỏng cặp đã gặp** — Dyna-Q cơ bản chỉ hỏi mô hình về những trạng thái đã quan sát và hành động đã thực hiện tại đó.
- **Nhầm nhiều cập nhật với nhiều cập nhật có ích** — cập nhật có sai số TD bằng 0 không làm $Q$ thay đổi, dù vẫn tốn tính toán.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Lập kế hoạch khác học trực tiếp ở điểm nào, dù cả hai dùng cùng công thức cập nhật?
2. Trong một vòng lặp Dyna-Q, mỗi bước làm gì và cần dữ liệu gì?
3. Vì sao phần thưởng ở đích lan nhanh hơn khi có lập kế hoạch?
4. Một công việc nào trong đời sống mà "suy tính trước" rẻ hơn nhiều so với "làm thử thật", và mô hình của bạn có thể sai ở đâu?

## 11. Câu hỏi ôn tập

### Câu 1

Trong học tăng cường, lập kế hoạch được hiểu đúng nhất là gì?

A. Quá trình thu thập thêm dữ liệu bằng cách hành động ngẫu nhiên trong môi trường thật  
B. Quá trình dùng mô hình để tạo ra và cải thiện chính sách  
C. Quá trình ghi lại phần thưởng và trạng thái tiếp theo của từng hành động đã thử  
D. Quá trình giảm dần tỷ lệ khám phá để tác tử chỉ còn chọn hành động tham lam  

**Đáp án:** B. **Giải thích:** Lập kế hoạch dùng mô hình để cải thiện chính sách. A là thu thập kinh nghiệm thật, C là học mô hình, D là điều chỉnh việc khám phá.

### Câu 2

Phương pháp nào sau đây là một ví dụ của học tăng cường trực tiếp?

A. Q-planning lấy chuyển đổi từ một mô hình đã có sẵn rồi cập nhật giá trị  
B. Bước lập kế hoạch của Dyna-Q truy vấn mô hình về các cặp đã gặp  
C. Q-learning cập nhật giá trị từ chuyển đổi quan sát được trong môi trường  
D. Việc lưu phần thưởng và trạng thái tiếp theo vào bảng mô hình  

**Đáp án:** C. **Giải thích:** Học trực tiếp dùng kinh nghiệm thật để cập nhật giá trị. A và B dùng kinh nghiệm mô phỏng nên là lập kế hoạch. D là học mô hình.

### Câu 3

Cho $Q(s,a) = 2$, $\alpha = 0{,}5$, $\gamma = 0{,}9$. Mô hình trả về phần thưởng $r = 1$ và trạng thái $s'$ có $\max_{a'} Q(s',a') = 4$. Sau một cập nhật Q-planning, $Q(s,a)$ bằng bao nhiêu?

A. 4,6  
B. 3,5  
C. 2,6  
D. 3,3  

**Đáp án:** D. **Giải thích:** Mục tiêu là $1 + 0{,}9 \times 4 = 4{,}6$, giá trị mới là $2 + 0{,}5 \times (4{,}6 - 2) = 3{,}3$. A là mục tiêu chứ chưa áp dụng tốc độ học, B là kết quả khi bỏ quên $\gamma$, C chỉ là sai số TD.

### Câu 4

Những nhận định nào đúng về bước lập kế hoạch của Tabular Dyna-Q cơ bản? (chọn nhiều)

A. Nó chọn ngẫu nhiên trạng thái đã quan sát và hành động đã thử ở đó  
B. Nó yêu cầu tác tử thực hiện lại hành động được chọn trong môi trường thật  
C. Nó dùng cùng dạng công thức cập nhật với bước học trực tiếp  
D. Nó tự dự đoán được kết quả của mọi cặp chưa từng được trải nghiệm  

**Đáp án:** A, C. **Giải thích:** Kiểm soát tìm kiếm chọn trong các cặp đã gặp, rồi cập nhật kiểu Q-learning. B sai vì kết quả lấy từ mô hình. D sai vì mô hình dạng bảng chỉ lưu những gì đã quan sát.

### Câu 5

Đúng hay sai: Trong mê cung chỉ có phần thưởng +1 ở đích và mọi giá trị khởi tạo bằng 0, các cập nhật lập kế hoạch thực hiện trước lần đầu đến đích sẽ làm giá trị Q tăng dần.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trước khi gặp đích, mọi phần thưởng và giá trị đều bằng 0, nên sai số TD bằng 0 và Q không đổi.

### Câu 6

Vì sao chọn cặp ngẫu nhiên khi lập kế hoạch có thể lãng phí, nhất là trong môi trường lớn?

A. Nhiều cặp được chọn có sai số TD bằng 0 nên cập nhật không đổi gì  
B. Mỗi cặp chỉ được phép cập nhật một lần trong suốt quá trình học của tác tử  
C. Mô hình xác định sẽ trả về kết quả khác nhau mỗi lần cùng một cặp được hỏi  
D. Chọn ngẫu nhiên buộc tác tử phải di chuyển thật đến trạng thái trước khi cập nhật  

**Đáp án:** A. **Giải thích:** Khi phần lớn giá trị chưa thay đổi, đa số cặp không có gì để học. B sai vì một cặp có thể được cập nhật nhiều lần. C sai vì mô hình xác định luôn trả cùng kết quả. D sai vì lập kế hoạch không cần di chuyển thật.

### Câu 7

Giả sử một chú thỏ ở trạng thái A đi phải, sang B và nhận 0. Môi trường là xác định và thỏ dùng mô hình dạng bảng. Sau một lần quan sát, mô hình kết luận gì về cặp (A, đi phải)?

A. Cần quan sát thêm nhiều lần để ước lượng xác suất sang từng trạng thái  
B. Lần sau có thể sang B hoặc ở lại A với khả năng ngang nhau  
C. Lần sau cũng sẽ sang B và nhận phần thưởng 0  
D. Đây là hành động tối ưu ở A vì nó đã từng được thực hiện  

**Đáp án:** C. **Giải thích:** Môi trường xác định nên một lần quan sát đủ để biết kết quả. A và B coi môi trường là ngẫu nhiên. D nhầm mô hình chuyển đổi với đánh giá độ tốt của hành động.

### Câu 8

Q-learning và Q-planning giống và khác nhau ở điểm nào?

**Đáp án:** Cả hai dùng cùng quy tắc cập nhật giá trị hành động theo mục tiêu gồm phần thưởng và giá trị lớn nhất ở trạng thái tiếp theo. Q-learning lấy chuyển đổi từ tương tác thật và không cần mô hình, còn Q-planning lấy chuyển đổi mô phỏng nên phải có mô hình.

## 12. Tóm tắt kiến thức

- Lập kế hoạch dùng mô hình sinh kinh nghiệm mô phỏng để cải thiện giá trị và chính sách, không cần hành động thật cho các cập nhật đó.
- Q-planning và Q-learning cùng công thức cập nhật, khác nguồn kinh nghiệm.
- Dyna đan xen hành động, học trực tiếp, học mô hình và lập kế hoạch; kiểm soát tìm kiếm chọn cặp để mô phỏng.
- Tabular Dyna-Q giả định môi trường xác định; với $n = 0$ nó trở thành Q-learning.
- Tăng $n$ giúp tận dụng kinh nghiệm thật tốt hơn, đổi lại tốn thêm tính toán.
- Chọn cặp ngẫu nhiên tạo nhiều cập nhật vô ích, nên thứ tự cập nhật rất đáng cải thiện.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: chương về lập kế hoạch và học với phương pháp dạng bảng trong sách Reinforcement Learning: An Introduction của Sutton và Barto; các khái niệm Dyna-Q và prioritized sweeping.

## 14. Bài học tiếp theo

[Khi mô hình sai: Dyna-Q+](./03-khi-mo-hinh-sai-dyna-q.md) — Dyna-Q tin vào những gì mô hình đã nhớ, nên bước tiếp theo là xem điều gì xảy ra khi môi trường thay đổi và cách khuyến khích tác tử kiểm tra lại.

<!-- KIEM-TRA: Chi tiết "sau một bước, giá trị được cập nhật cho hai trạng thái" khi dùng 100 bước lập kế hoạch và "18 bước từ hầu hết trạng thái" được giữ theo tài liệu khóa học, chưa đối chiếu độc lập được. -->
