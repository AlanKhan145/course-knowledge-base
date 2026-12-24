---
id: "rl2--02"
title: "Dự đoán Monte Carlo: first-visit và every-visit"
description: "Sau bài này bạn tự ước lượng được giá trị trạng thái và giá trị hành động từ các tập bằng first-visit và every-visit Monte Carlo."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "policy-evaluation", "first-visit", "action-value"]
objectives:
  - "Phân biệt và tính được ước lượng first-visit và every-visit từ các tập cho trước"
  - "Vận dụng mã giả first-visit Monte Carlo để viết chương trình đánh giá một chính sách"
  - "Giải thích vì sao khi không có mô hình cần ước lượng giá trị hành động thay vì chỉ giá trị trạng thái"
  - "Mô tả vấn đề khám phá và hai cách xử lý: exploring starts và chính sách ngẫu nhiên"
prerequisites:
  - "Bài trước: Monte Carlo là gì và khác quy hoạch động"
assessment: true
---

# Dự đoán Monte Carlo: first-visit và every-visit

> [!SUMMARY] Tóm tắt nhanh
> Khi không biết luật của môi trường, ta vẫn đánh giá được một chính sách bằng cách chạy nhiều tập rồi lấy trung bình lợi tức. Bài này chỉ ra cách lấy trung bình đó và điều kiện để kết quả đáng tin.

## 1. Tổng quan

Đánh giá một chính sách nghĩa là trả lời câu hỏi: nếu cứ hành xử theo chính sách này thì mỗi tình huống đáng giá bao nhiêu? Quy hoạch động trả lời bằng cách tính trên mô hình của môi trường, còn **Monte Carlo** (phương pháp học từ các tập mẫu) trả lời bằng kinh nghiệm thu được. Bài toán đó gọi là **prediction** (dự đoán): chính sách được giữ cố định và ta chỉ ước lượng giá trị của nó. Đây là bước nền cho bài toán điều khiển, nơi ta dùng các ước lượng để cải thiện chính sách.

## 2. Mục tiêu học tập

- [ ] Phân biệt và tính được ước lượng first-visit và every-visit từ các tập cho trước.
- [ ] Vận dụng mã giả first-visit Monte Carlo để viết chương trình đánh giá một chính sách.
- [ ] Giải thích vì sao khi không có mô hình cần ước lượng giá trị hành động thay vì chỉ giá trị trạng thái.
- [ ] Mô tả vấn đề khám phá và hai cách xử lý: exploring starts và chính sách ngẫu nhiên.

## 3. Kiến thức cần chuẩn bị

Nên đọc trước [Monte Carlo là gì và khác quy hoạch động](./01-monte-carlo-la-gi-va-khac-quy-hoach-dong.md). Hai khái niệm cần nhớ:

- **Episode** (tập): một chuỗi tương tác từ lúc bắt đầu đến khi kết thúc, gồm trạng thái, hành động và phần thưởng.
- **Return** (lợi tức): tổng phần thưởng có chiết khấu tính từ thời điểm $t$ đến hết tập, với $\gamma$ là hệ số chiết khấu và $T$ là thời điểm kết thúc:

$$G_t = R_{t+1} + \gamma R_{t+2} + \dots + \gamma^{T-t-1} R_T$$

## 4. Thử đoán trước

1. Trong một tập, bạn đi qua cùng một ô hai lần. Khi tính giá trị của ô đó, nên dùng lợi tức của một lần hay cả hai?
2. Bạn biết chính xác mỗi trạng thái đáng giá bao nhiêu nhưng không biết hành động nào dẫn đến đâu. Bạn chọn hành động được không?
3. Một chính sách ở ngã ba luôn rẽ trái. Chạy một triệu tập, bạn biết gì về việc rẽ phải?

## 5. Kiến thức cốt lõi

### 5.1. Mục tiêu của dự đoán Monte Carlo

Ta muốn ước lượng $v_\pi(s)$, giá trị của trạng thái $s$ dưới chính sách $\pi$, tức lợi tức kỳ vọng khi đứng ở $s$ rồi làm theo $\pi$:

$$v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$$

Kỳ vọng là một giá trị trung bình. Vì vậy cách làm rất tự nhiên: thu thập nhiều tập bằng cách thực hiện theo $\pi$, lấy các tập có đi qua $s$, ghi lại lợi tức sau $s$ rồi lấy trung bình.

### 5.2. Lần ghé thăm và lần ghé thăm đầu tiên

Mỗi lần trạng thái $s$ xuất hiện trong một tập được gọi là một **visit** (lần ghé thăm) đến $s$. Lần xuất hiện sớm nhất trong tập đó là **first visit** (lần ghé thăm đầu tiên). Một tập có thể ghé $s$ nhiều lần, nhưng chỉ có tối đa một lần đầu tiên. Sang tập mới, ta lại tính lần đầu tiên từ đầu.

Từ đây có hai phương pháp:

- **First-visit MC**: $v_\pi(s)$ được ước lượng bằng trung bình các lợi tức theo sau **lần ghé thăm đầu tiên** đến $s$ trong mỗi tập.
- **Every-visit MC**: $v_\pi(s)$ được ước lượng bằng trung bình các lợi tức theo sau **tất cả các lần ghé thăm** đến $s$.

### 5.3. Một phép tính nhỏ

Ví dụ minh họa: lấy $\gamma = 1$ và hai tập sau. Mũi tên ghi phần thưởng nhận được khi chuyển tiếp.

- Tập 1: A (+1), B (0), A (+2), kết thúc.
- Tập 2: B (+3), A (−1), kết thúc.

Tính tay, lợi tức tại ba bước của tập 1 lần lượt là 3, 2, 2. Tại hai bước của tập 2 là 2 và −1.

| Phương pháp | Lợi tức dùng cho A | $V(A)$ | Lợi tức dùng cho B | $V(B)$ |
|---|---|---|---|---|
| First-visit | 3; −1 | 1 | 2; 2 | 2 |
| Every-visit | 3; 2; −1 | 4/3 | 2; 2 | 2 |

Hai phương pháp chỉ khác nhau ở trạng thái bị ghé lại trong cùng một tập, ở đây là A.

### 5.4. Mã giả first-visit MC

**Khởi tạo:**

- $\pi$: chính sách cần đánh giá.
- $V$: một hàm giá trị trạng thái tùy ý.
- $Returns(s)$: danh sách rỗng, cho mọi trạng thái $s$.

**Lặp mãi:**

- Sinh một tập bằng cách làm theo $\pi$.
- Với mỗi trạng thái $s$ xuất hiện trong tập:
  - $G \leftarrow$ lợi tức theo sau lần xuất hiện đầu tiên của $s$.
  - Thêm $G$ vào $Returns(s)$.
  - $V(s) \leftarrow$ trung bình của $Returns(s)$.

"Lặp mãi" là cách viết lý thuyết. Trên thực tế bạn dừng sau một số tập đã định, hoặc khi các giá trị không còn thay đổi đáng kể. Trạng thái chưa từng được ghé vẫn giữ giá trị khởi tạo, và con số đó không mang thông tin gì.

```mermaid
flowchart TD
    A["Sinh một tập theo π"] --> B["Duyệt từ cuối tập về đầu"]
    B --> C["Cập nhật lợi tức G"]
    C --> D{"Lần ghé thăm đầu tiên của s"}
    D -->|"Đúng"| E["Thêm G vào Returns của s"]
    E --> F["V của s bằng trung bình Returns"]
    D -->|"Sai"| G["Bỏ qua bước này"]
    F --> H["Xét bước trước đó hoặc sang tập mới"]
    G --> H
```

Sơ đồ duyệt tập từ cuối về đầu vì khi đó $G \leftarrow \gamma G + R_{t+1}$ cho ngay lợi tức của từng bước, không phải cộng lại từ đầu. Với every-visit, bạn bỏ bước kiểm tra và thêm $G$ ở mọi lần ghé thăm.

### 5.5. Từ giá trị trạng thái sang giá trị hành động

Nếu **có mô hình**, chỉ cần giá trị trạng thái là xác định được chính sách. Ta nhìn trước một bước: với mỗi hành động, mô hình cho biết phần thưởng và trạng thái tiếp theo có thể xảy ra, rồi ta chọn hành động tốt nhất:

$$\pi'(s) = \arg\max_a \sum_{s', r} p(s', r \mid s, a)\,[r + \gamma v_\pi(s')]$$

Nếu **không có mô hình**, ta không biết $p(s', r \mid s, a)$, nên biết $v_\pi$ thôi là chưa đủ. Cần ước lượng giá trị của từng hành động thì các con số mới giúp đề xuất chính sách. Đại lượng đó là $q_\pi(s,a)$: lợi tức kỳ vọng khi bắt đầu ở trạng thái $s$, thực hiện hành động $a$, sau đó tuân theo $\pi$.

$$q_\pi(s,a) = \mathbb{E}_\pi[G_t \mid S_t = s, A_t = a]$$

Khi đã có $q_\pi$, việc so sánh hành động chỉ còn là $\arg\max_a q_\pi(s,a)$, không cần mô hình.

### 5.6. Monte Carlo cho giá trị hành động

Cách làm giữ nguyên, chỉ thay "trạng thái $s$" bằng "cặp trạng thái-hành động $(s,a)$". Một cặp được ghé thăm khi trong tập, tác tử ở $s$ **và** chọn $a$ tại đó.

- **Every-visit**: lấy trung bình các lợi tức theo sau mọi lần ghé thăm cặp $(s,a)$.
- **First-visit**: trong mỗi tập, chỉ lấy lợi tức theo sau lần đầu tiên $s$ được ghé và $a$ được chọn, rồi lấy trung bình qua các tập. Cách này tránh được sự thiên lệch mà every-visit có khi số mẫu còn ít.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học có chỗ viết là trung bình "phần thưởng" theo sau lần ghé thăm. Đại lượng cần lấy trung bình là **lợi tức**, tức toàn bộ phần thưởng có chiết khấu đến hết tập, không chỉ phần thưởng ngay sau đó.

## 6. Giải thích chi tiết

### 6.1. Vì sao trung bình lợi tức lại đúng

Mỗi lợi tức quan sát sau $s$ là một mẫu ngẫu nhiên của đại lượng mà ta muốn biết kỳ vọng. Theo luật số lớn, trung bình của ngày càng nhiều mẫu sẽ tiến về kỳ vọng. Do đó cả first-visit lẫn every-visit đều **hội tụ** về $v_\pi(s)$ khi số lần ghé thăm $s$ tiến tới vô cực. Với giá trị hành động cũng vậy: ước lượng hội tụ về $q_\pi(s,a)$ khi số lần ghé thăm mỗi cặp tiến tới vô cực.

Chú ý điều kiện: thứ cần tăng là số lần ghé thăm **của chính trạng thái hoặc cặp đó**, không chỉ tổng số tập.

### 6.2. Hai phương pháp khác nhau ở đâu

| Tiêu chí | First-visit MC | Every-visit MC |
|---|---|---|
| Mẫu lấy từ một tập | Tối đa một cho mỗi trạng thái | Một cho mỗi lần xuất hiện |
| Quan hệ giữa các mẫu | Độc lập, vì đến từ các tập khác nhau | Mẫu trong cùng tập phụ thuộc nhau |
| Khi số mẫu hữu hạn | Không thiên lệch | Có thể thiên lệch |
| Khi số lần ghé tiến tới vô cực | Hội tụ | Hội tụ |
| Đặc điểm nổi bật | Được nghiên cứu rộng rãi, dễ áp dụng | Mở rộng tự nhiên sang xấp xỉ hàm và eligibility traces |

Các lợi tức trong cùng một tập chồng lấn lên nhau: lợi tức từ lần ghé sớm chứa cả phần thưởng của lần ghé muộn. Vì thế chúng không phải những mẫu độc lập. Every-visit có nhiều số hạng hơn, nhưng lượng thông tin mới không tăng tương ứng.

Every-visit không cần nhớ trạng thái nào đã xuất hiện, nên hợp với hai kỹ thuật mở rộng. **Function approximation** (xấp xỉ hàm) thay bảng giá trị bằng một hàm có tham số. **Eligibility traces** (dấu vết đủ điều kiện) ghi nhớ những trạng thái vừa đi qua để chia công cho chúng khi có phần thưởng.

> [!TIP] Mẹo tiết kiệm bộ nhớ
> Không cần giữ cả danh sách $Returns(s)$. Chỉ lưu số mẫu $N(s)$, tăng nó thêm 1 khi có lợi tức $G$ mới, rồi cập nhật $V(s) \leftarrow V(s) + \frac{1}{N(s)}\,(G - V(s))$. Kết quả đúng bằng trung bình cộng.

### 6.3. Vấn đề khám phá

Nhiều cặp trạng thái-hành động có thể không bao giờ được ghé thăm. Rõ nhất là khi $\pi$ là **chính sách xác định**: ở mỗi trạng thái nó luôn chọn đúng một hành động. Ta chỉ quan sát được hành động đó, còn các hành động khác không có lợi tức nào để lấy trung bình.

Điều này làm hỏng mục đích ban đầu. Ta cần $q$ để so sánh các hành động, mà lại chỉ biết giá trị của một hành động. Muốn đánh giá giá trị hành động cho đúng thì phải **duy trì khám phá** liên tục.

### 6.4. Hai cách duy trì khám phá

**Cách 1: exploring starts** (khởi đầu khám phá). Giả định rằng mỗi tập bắt đầu từ một cặp trạng thái-hành động, và mọi cặp đều có xác suất lớn hơn 0 được chọn làm điểm khởi đầu. Khi số tập tiến tới vô hạn, mọi cặp sẽ được ghé vô số lần, kể cả khi sau bước đầu tác tử làm theo một chính sách xác định.

Giả định này hữu ích nhưng không phải lúc nào cũng dùng được. Đặc biệt khi học trực tiếp từ tương tác với môi trường, bạn thường không có quyền đặt tác tử vào trạng thái tùy ý.

**Cách 2: chính sách ngẫu nhiên.** Cách phổ biến hơn là chỉ xét các chính sách có xác suất khác 0 cho **mọi hành động** ở mỗi trạng thái. Khi tác tử đến một trạng thái đủ nhiều lần, hành động nào cũng sẽ được thử.

> [!WARNING] Cảnh báo về trạng thái
> Chính sách ngẫu nhiên bảo đảm thử mọi hành động ở những trạng thái tác tử **đến được**. Nó không tự giúp tác tử đến một trạng thái mà từ điểm xuất phát không có đường nào dẫn tới.

## 7. Ví dụ minh họa

Giả sử một robot có hai trạng thái X, Y và hai hành động "trái", "phải". Môi trường có yếu tố ngẫu nhiên, nên cùng một hành động có thể cho kết quả khác nhau. Chính sách $\pi$ chọn ngẫu nhiên giữa hai hành động, $\gamma = 0{,}9$. Ta thu được hai tập:

| Tập | Bước $t$ | Trạng thái | Hành động | $R_{t+1}$ |
|---|---|---|---|---|
| 1 | 0 | X | phải | 0 |
| 1 | 1 | Y | trái | 0 |
| 1 | 2 | X | phải | 1 |
| 2 | 0 | X | trái | 0 |
| 2 | 1 | X | phải | 1 |

**Bước 1: tính lợi tức từ cuối tập về đầu**, để mỗi bước dùng lại kết quả của bước sau.

- Tập 1: $G_2 = 1$; $G_1 = 0 + 0{,}9 \cdot 1 = 0{,}9$; $G_0 = 0 + 0{,}9 \cdot 0{,}9 = 0{,}81$.
- Tập 2: $G_1 = 1$; $G_0 = 0 + 0{,}9 \cdot 1 = 0{,}9$.

**Bước 2: gom lợi tức theo cặp**, vì ta ước lượng $q$ chứ không phải $v$.

- (X, phải): 0,81 và 1 ở tập 1; 1 ở tập 2.
- (X, trái): 0,9 ở tập 2.
- (Y, trái): 0,9 ở tập 1.

**Bước 3: lấy trung bình.**

- First-visit cho (X, phải): chỉ giữ 0,81 của tập 1 và 1 của tập 2, được $Q = 0{,}905$.
- Every-visit cho (X, phải): $(0{,}81 + 1 + 1)/3 \approx 0{,}937$.
- (X, trái) và (Y, trái) chỉ có một mẫu, nên cả hai phương pháp cho 0,9.

Ở tập 2, trạng thái X đã xuất hiện tại $t = 0$, nhưng bước $t = 1$ vẫn là lần đầu của **cặp** (X, phải). Ngoài ra, cặp (Y, phải) chưa từng xuất hiện nên chưa có ước lượng. Chỉ với hai tập, các con số trên còn rất thô, chưa đủ để kết luận hành động nào tốt hơn.

## 8. Thực hành

Cho $\gamma = 0{,}5$ và hai tập, mỗi mục trong ngoặc là phần thưởng nhận được khi rời trạng thái:

- Tập 1: P (+2), Q (0), P (+4), kết thúc.
- Tập 2: Q (+1), Q (+6), kết thúc.

Yêu cầu:

- [ ] Tính tay lợi tức tại mọi bước của hai tập.
- [ ] Tính $V(P)$ và $V(Q)$ theo first-visit.
- [ ] Tính $V(P)$ và $V(Q)$ theo every-visit.
- [ ] Viết một hàm Python nhận danh sách tập và trả về ước lượng theo một trong hai phương pháp, rồi đối chiếu với kết quả tính tay.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lợi tức tập 1: $G_2 = 4$; $G_1 = 0 + 0{,}5 \cdot 4 = 2$; $G_0 = 2 + 0{,}5 \cdot 2 = 3$.

Lợi tức tập 2: $G_1 = 6$; $G_0 = 1 + 0{,}5 \cdot 6 = 4$.

First-visit: P chỉ xuất hiện ở tập 1 nên $V(P) = 3$. Q lấy 2 và 4 nên $V(Q) = 3$.

Every-visit: $V(P) = (3 + 4)/2 = 3{,}5$. $V(Q) = (2 + 4 + 6)/3 = 4$.

Mỗi tập được biểu diễn bằng danh sách các cặp gồm trạng thái và phần thưởng nhận được ngay sau đó.

```python
def mc_prediction(episodes, gamma=1.0, first_visit=True):
    returns = {}
    for episode in episodes:
        states = [state for state, _ in episode]
        G = 0.0
        for t in range(len(episode) - 1, -1, -1):
            state, reward = episode[t]
            G = gamma * G + reward
            if first_visit and state in states[:t]:
                continue
            returns.setdefault(state, []).append(G)
    return {s: sum(g) / len(g) for s, g in returns.items()}


episodes = [
    [("P", 2), ("Q", 0), ("P", 4)],
    [("Q", 1), ("Q", 6)],
]
print(mc_prediction(episodes, gamma=0.5, first_visit=True))
print(mc_prediction(episodes, gamma=0.5, first_visit=False))
```

Dòng kiểm tra `state in states[:t]` hỏi xem trạng thái đã xuất hiện trước bước $t$ chưa. Nếu rồi thì bước $t$ không phải lần đầu. Muốn ước lượng $q$, bạn dùng cặp trạng thái và hành động làm khóa thay cho trạng thái.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lần đầu trong tập với lần đầu trong toàn bộ quá trình học** — first-visit lấy một mẫu từ mỗi tập có ghé $s$, không phải chỉ một mẫu duy nhất từ tập đầu tiên.
- **Nhầm lợi tức với phần thưởng tức thời** — thứ được lấy trung bình là $G_t$, gồm mọi phần thưởng có chiết khấu đến hết tập, không chỉ $R_{t+1}$.
- **Nhầm lần đầu của trạng thái với lần đầu của cặp** — khi ước lượng $q$, hãy kiểm tra cả trạng thái lẫn hành động đã cùng xuất hiện trước đó chưa.
- **Nhầm nhiều tập với đủ khám phá** — với chính sách xác định và điểm xuất phát không đổi hành động đầu, chạy thêm tập không tạo ra dữ liệu cho hành động mà chính sách không bao giờ chọn.

## 10. Giải thích bằng lời của bạn

1. Vì sao lấy trung bình lợi tức lại cho ra ước lượng của $v_\pi(s)$?
2. Hãy kể một tập mà first-visit và every-visit cho kết quả khác nhau, và chỉ ra khác ở bước nào.
3. Vì sao có $v_\pi$ mà không có mô hình thì vẫn khó chọn hành động?
4. Trong một bài toán bạn quan tâm, exploring starts có thực hiện được không? Nếu không, bạn duy trì khám phá bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Cho $\gamma = 1$. Ở tập thứ nhất, trạng thái s xuất hiện hai lần, lợi tức sau lần đầu là 5 và sau lần thứ hai là 1. Ở tập thứ hai, s xuất hiện một lần với lợi tức 3. Ước lượng giá trị của s theo first-visit và every-visit lần lượt là bao nhiêu?

A. 3 và 4  
B. 4 và 3  
C. 4 và 4,5  
D. 2 và 3  

**Đáp án:** B. **Giải thích:** First-visit lấy 5 và 3, trung bình là 4. Every-visit lấy 5, 1 và 3, trung bình là 3. A đảo thứ tự hai phương pháp. C chia tổng 9 cho 2 mẫu ở every-visit trong khi có 3 mẫu. D lấy lần ghé cuối của tập thứ nhất làm mẫu cho first-visit.

### Câu 2

Vì sao khi không có mô hình của môi trường, người ta thường ước lượng giá trị hành động thay vì chỉ giá trị trạng thái?

A. Vì giá trị trạng thái không thể ước lượng được từ các tập mẫu khi chưa biết xác suất chuyển trạng thái  
B. Vì số cặp trạng thái-hành động ít hơn số trạng thái nên quá trình học cần ít dữ liệu hơn  
C. Vì có thể chọn hành động từ các giá trị này mà không phải nhìn trước một bước  
D. Vì giá trị hành động tự bảo đảm mọi hành động đều được thử trong quá trình thu thập dữ liệu  

**Đáp án:** C. **Giải thích:** So sánh $q(s,a)$ giữa các hành động là đủ để chọn, không cần biết hành động dẫn đến đâu. A sai vì Monte Carlo ước lượng $v_\pi$ từ mẫu được. B sai vì số cặp thường nhiều hơn số trạng thái. D sai vì khám phá phải được bảo đảm riêng.

### Câu 3

Những nhận định nào đúng về dự đoán Monte Carlo? (chọn nhiều)

A. First-visit hội tụ về $v_\pi(s)$ khi số lần ghé thăm s tiến tới vô cực  
B. Every-visit dùng lợi tức theo sau mọi lần ghé thăm trạng thái đó  
C. Every-visit không hội tụ vì các mẫu trong cùng một tập phụ thuộc nhau  
D. Every-visit mở rộng tự nhiên hơn sang xấp xỉ hàm và eligibility traces  

**Đáp án:** A, B, D. **Giải thích:** A và B đúng theo tính chất hội tụ và định nghĩa. D đúng vì every-visit không cần theo dõi lần xuất hiện đầu tiên. C sai: sự phụ thuộc có thể gây thiên lệch khi số mẫu hữu hạn, nhưng ước lượng vẫn hội tụ.

### Câu 4

Đúng hay sai: Chỉ cần chạy đủ nhiều tập theo một chính sách xác định, luôn xuất phát bằng hành động do chính sách chọn, là ước lượng được giá trị của mọi hành động ở mỗi trạng thái đã ghé.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chính sách xác định chỉ chọn một hành động ở mỗi trạng thái, nên các hành động còn lại không có lợi tức nào để lấy trung bình, dù chạy bao nhiêu tập.

### Câu 5

Giả định exploring starts yêu cầu điều gì?

A. Mỗi tập bắt đầu từ cùng một trạng thái và chọn hành động đầu tiên theo chính sách đang đánh giá  
B. Ở mọi bước của mọi tập, tác tử chọn hành động với xác suất bằng nhau giữa tất cả hành động  
C. Mỗi trạng thái phải được ghé thăm đúng một lần trong mỗi tập trước khi tập được phép kết thúc  
D. Mọi cặp trạng thái-hành động đều có xác suất khác 0 được chọn làm điểm khởi đầu tập  

**Đáp án:** D. **Giải thích:** Exploring starts chỉ đặt điều kiện lên cặp khởi đầu. A không tạo ra khám phá ở điểm đầu. B là một chính sách ngẫu nhiên đều, không phải điều kiện về khởi đầu. C không phải yêu cầu của phương pháp Monte Carlo nào ở đây.

### Câu 6

Một tập lần lượt đi qua các cặp: bước 0 là (s, trái), bước 1 là (s, phải), bước 2 là (s, trái), bước 3 là (s, phải). First-visit Monte Carlo lấy lợi tức tại bước nào cho cặp (s, phải)?

A. Chỉ bước 1  
B. Chỉ bước 0  
C. Chỉ bước 3  
D. Cả bước 1 và bước 3  

**Đáp án:** A. **Giải thích:** Lần đầu cặp (s, phải) xuất hiện là bước 1. Bước 0 là lần đầu của trạng thái s nhưng với hành động khác. Bước 3 là lần ghé sau. Lấy cả bước 1 và 3 là every-visit.

### Câu 7

Giả sử một nhóm kỹ sư cho robot giao hàng học trực tiếp trong tòa nhà và không thể đặt nó vào trạng thái tùy ý lúc bắt đầu. Cách nào phù hợp nhất để các hành động vẫn được thử?

A. Giữ chính sách xác định hiện tại và tăng số chuyến chạy lên nhiều lần để thu thêm lợi tức  
B. Chuyển từ first-visit sang every-visit để mỗi chuyến chạy đóng góp nhiều mẫu hơn cho ước lượng  
C. Dùng chính sách ngẫu nhiên có xác suất khác 0 cho mọi hành động ở mỗi trạng thái  
D. Chỉ ước lượng giá trị trạng thái để không phải quan tâm đến những hành động chưa được thử  

**Đáp án:** C. **Giải thích:** Chính sách ngẫu nhiên như vậy thử được mọi hành động mà không cần điều khiển điểm khởi đầu. A vẫn chỉ quan sát một hành động ở mỗi trạng thái. B không tạo ra dữ liệu cho hành động chưa được chọn. D không giúp chọn hành động khi thiếu mô hình.

### Câu 8

Nêu sự khác nhau giữa first-visit và every-visit Monte Carlo, và cho biết khi nào hai phương pháp cho cùng kết quả trên một tập dữ liệu.

**Đáp án:** First-visit chỉ lấy trung bình lợi tức sau lần ghé thăm đầu tiên trong mỗi tập, còn every-visit lấy lợi tức sau mọi lần ghé thăm. Hai phương pháp cho cùng ước lượng của một trạng thái nếu không tập nào ghé trạng thái đó quá một lần. **Giải thích:** Khi đó mỗi tập đóng góp đúng cùng một mẫu cho cả hai phương pháp.

## 12. Tóm tắt kiến thức

- Dự đoán Monte Carlo ước lượng $v_\pi(s)$ bằng trung bình lợi tức thu được từ các tập sinh ra theo $\pi$.
- First-visit dùng lần ghé thăm đầu tiên trong mỗi tập; every-visit dùng mọi lần ghé thăm.
- Cả hai hội tụ về giá trị đúng khi số lần ghé thăm tiến tới vô cực.
- Không có mô hình thì nên ước lượng $q_\pi(s,a)$, vì từ đó chọn được hành động trực tiếp.
- Chính sách xác định có thể khiến nhiều cặp không bao giờ được ghé; cần exploring starts hoặc chính sách ngẫu nhiên.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, chương về phương pháp Monte Carlo; luật số lớn; ước lượng không chệch và ước lượng nhất quán.

## 14. Bài học tiếp theo

Tiếp theo là [Điều khiển Monte Carlo: exploring starts và chính sách epsilon-soft](./03-dieu-khien-monte-carlo-exploring-starts-va-chinh.md). Bạn đã ước lượng được $q_\pi$, bước kế tiếp là dùng nó để cải thiện chính sách mà vẫn giữ được khám phá.
