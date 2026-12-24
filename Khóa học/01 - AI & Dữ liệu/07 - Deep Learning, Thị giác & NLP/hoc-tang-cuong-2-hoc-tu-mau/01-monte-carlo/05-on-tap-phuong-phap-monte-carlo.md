---
id: "rl2--05"
title: "Ôn tập: Phương pháp Monte Carlo"
description: "Sau bài này, người học hệ thống lại dự đoán, điều khiển và học off-policy bằng Monte Carlo, đồng thời tự tính được lợi tức, xác suất epsilon-soft và tỉ lệ importance sampling."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "on-policy", "off-policy", "importance-sampling"]
objectives:
  - "Giải thích được điểm khác nhau giữa Monte Carlo, quy hoạch động và bài toán bandit"
  - "Tính được lợi tức, ước lượng first-visit, every-visit và xác suất của chính sách epsilon-soft"
  - "So sánh được exploring starts, học on-policy và học off-policy"
  - "Vận dụng được importance sampling thường và có trọng số trên ví dụ nhỏ"
prerequisites:
  - "Bài trước: Off-policy và importance sampling"
assessment: true
---

# Ôn tập: Phương pháp Monte Carlo

> [!SUMMARY] Tóm tắt nhanh
> Monte Carlo học hàm giá trị và chính sách từ các episode, không cần biết xác suất chuyển trạng thái. Bài ôn này gom lại các khái niệm chính và giúp bạn tự kiểm tra trước khi sang học sai khác thời gian.

## 1. Tổng quan

Module này đi qua bốn việc. Thứ nhất, hiểu Monte Carlo là ước lượng bằng cách lấy mẫu ngẫu nhiên nhiều lần rồi lấy trung bình. Thứ hai, dự đoán: đánh giá một chính sách cho trước. Thứ ba, điều khiển: tìm chính sách tốt hơn. Thứ tư, off-policy: học về chính sách này bằng dữ liệu do chính sách khác tạo ra.

Kinh nghiệm dùng để học có thể đến từ tương tác thật hoặc từ mô phỏng. Mô phỏng tiết kiệm thời gian và tránh rủi ro. Cả hai đều cho phép ước lượng giá trị mà không cần biết trước động lực của môi trường.

## 2. Mục tiêu học tập

- [ ] Giải thích được khi nào dùng Monte Carlo thay cho quy hoạch động.
- [ ] Tính được lợi tức và ước lượng giá trị từ một episode.
- [ ] So sánh được exploring starts, epsilon-soft và off-policy.
- [ ] Vận dụng được hai kiểu importance sampling và công thức cập nhật từng phần.

## 3. Kiến thức cần chuẩn bị

- [Monte Carlo là gì và khác quy hoạch động](./01-monte-carlo-la-gi-va-khac-quy-hoach-dong.md)
- [Dự đoán Monte Carlo: first-visit và every-visit](./02-du-doan-monte-carlo-first-visit-va-every-visit.md)
- [Điều khiển Monte Carlo: exploring starts và chính sách epsilon-soft](./03-dieu-khien-monte-carlo-exploring-starts-va-chinh.md)
- Bài trước: [Off-policy và importance sampling](./04-off-policy-va-importance-sampling.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Episode từ thực tế hoặc mô phỏng"] --> B["Lợi tức G"]
    B --> C["Dự đoán v và q"]
    C --> D["Điều khiển theo GPI"]
    D --> E["Cần duy trì khám phá"]
    E --> F["Exploring starts"]
    E --> G["On-policy epsilon-soft"]
    E --> H["Off-policy"]
    H --> I["Importance sampling"]
    I --> J["Cập nhật từng phần có trọng số"]
```

Mọi thứ bắt đầu từ các episode có điểm kết thúc. Từ phần thưởng của mỗi episode, ta tính lợi tức rồi lấy trung bình để ước lượng giá trị. Điều khiển luân phiên giữa đánh giá và cải thiện chính sách. Muốn đánh giá được mọi hành động thì phải khám phá, và có ba cách để làm việc đó. Riêng off-policy cần thêm importance sampling để bù chênh lệch giữa hai chính sách.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Monte Carlo method** (phương pháp Monte Carlo) | Ước lượng bằng trung bình trên nhiều mẫu ngẫu nhiên. Trong học tăng cường, học giá trị trực tiếp từ trải nghiệm | Gieo 12 xúc xắc nhiều lần rồi lấy trung bình tổng điểm |
| **Experience** (kinh nghiệm) | Chuỗi trạng thái, hành động, phần thưởng, lấy từ môi trường thật hoặc mô phỏng | Nhật ký các ván chơi |
| **Transition probabilities** (xác suất chuyển) | Xác suất sang trạng thái kế tiếp. Quy hoạch động cần biết, Monte Carlo thì không | Xác suất mai mưa khi hôm nay nắng |
| **Episode** (tập) | Một chuỗi tương tác từ lúc bắt đầu đến trạng thái kết thúc | Một ván cờ |
| **Return** (lợi tức) $G_t$ | Tổng phần thưởng chiết khấu tính từ sau bước $t$ | $G_t = R_{t+1} + \gamma G_{t+1}$ |
| **State-value function** (hàm giá trị trạng thái) $v_\pi(s)$ | Lợi tức kỳ vọng khi ở $s$ và theo $\pi$ | Giá trị của một thế cờ |
| **Action-value function** (hàm giá trị hành động) $q_\pi(s,a)$ | Lợi tức kỳ vọng khi ở $s$, làm $a$, rồi theo $\pi$ | Giá trị của một nước đi tại một thế cờ |
| **Visit / first visit** (lần ghé / lần ghé đầu) | Mỗi lần $s$ xuất hiện trong episode / lần xuất hiện đầu tiên | Đi qua ô X hai lần là hai lần ghé |
| **First-visit MC** | Lấy trung bình lợi tức sau lần ghé đầu tiên của mỗi episode | Mỗi episode góp tối đa một mẫu cho $s$ |
| **Every-visit MC** | Lấy trung bình lợi tức sau mọi lần ghé | Một episode có thể góp nhiều mẫu |
| **GPI** (lặp chính sách tổng quát) | Luân phiên đánh giá chính sách và cải thiện chính sách | Ước lượng $q$, rồi chọn tham lam |
| **Policy improvement theorem** (định lý cải thiện chính sách) | Nếu $q_\pi(s,\pi'(s)) \ge v_\pi(s)$ với mọi $s$ thì $v_{\pi'}(s) \ge v_\pi(s)$ với mọi $s$ | Chính sách tham lam theo $q_\pi$ không tệ hơn $\pi$ |
| **Exploring starts** (khởi đầu khám phá) | Mọi cặp trạng thái-hành động đều có xác suất khác 0 được chọn làm điểm bắt đầu | Đặt bàn cờ ở thế bất kỳ rồi đi nước bất kỳ |
| **Monte Carlo ES** | Điều khiển Monte Carlo dùng exploring starts, ước lượng $Q$ và cải thiện tham lam sau mỗi episode | $\pi(s) \leftarrow \arg\max_a Q(s,a)$ |
| **ε-soft policy** (chính sách epsilon-soft) | Mỗi hành động có xác suất ít nhất $\varepsilon / \vert\mathcal{A}(s)\vert$ | Không hành động nào bị bỏ hẳn |
| **ε-greedy policy** (chính sách epsilon tham lam) | Một trường hợp của epsilon-soft: phần lớn chọn hành động tốt nhất, thỉnh thoảng chọn ngẫu nhiên | Xác suất $\varepsilon$ để chọn đều |
| **On-policy** | Đánh giá hoặc cải thiện chính chính sách đang dùng để ra quyết định | Điều khiển với epsilon-soft |
| **Off-policy** | Đánh giá hoặc cải thiện một chính sách khác với chính sách tạo dữ liệu | Học chính sách tham lam từ dữ liệu khám phá |
| **Target policy** (chính sách mục tiêu) $\pi$ | Chính sách ta muốn học, có thể ngẫu nhiên hoặc xác định | Trong điều khiển: chính sách tham lam theo $Q$ |
| **Behavior policy** (chính sách hành vi) $b$, còn viết $\mu$ | Chính sách điều khiển tác nhân và thu thập kinh nghiệm, thường là ngẫu nhiên để khám phá | Chọn đều giữa các hành động |
| **Coverage** (giả định bao phủ) | Nếu $\pi(a\vert s) > 0$ thì $b(a\vert s) > 0$ | $b$ không được bỏ hành động mà $\pi$ dùng |
| **Importance sampling** (lấy mẫu tầm quan trọng) | Ước lượng kỳ vọng theo một phân phối bằng mẫu từ phân phối khác | Chỉnh lợi tức của $b$ cho khớp $\pi$ |
| **Importance sampling ratio** (tỉ lệ tầm quan trọng) $\rho$ | Tỉ số xác suất của đoạn hành trình dưới $\pi$ và dưới $b$ | Tích các $\pi/b$ theo từng bước |
| **Ordinary importance sampling** (loại thường) | Tổng $\rho G$ chia cho số mẫu. Không chệch, phương sai cao | Dễ ra giá trị cực đoan |
| **Weighted importance sampling** (loại có trọng số) | Tổng $\rho G$ chia cho tổng $\rho$. Có chệch, phương sai thấp hơn nhiều | Thường được ưu tiên trong thực tế |
| **Incremental update** (cập nhật từng phần) | Sửa ước lượng sau mỗi mẫu mà không lưu cả danh sách lợi tức | Giữ $Q$ và tổng trọng số $C$ |

Các công thức cần thuộc, với $T$ là bước kết thúc:

$$G_t = R_{t+1} + \gamma R_{t+2} + \dots + \gamma^{T-t-1} R_T, \qquad v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$$

$$\rho_{t:T-1} = \prod_{k=t}^{T-1} \frac{\pi(A_k \mid S_k)}{b(A_k \mid S_k)}$$

Xác suất chuyển của môi trường xuất hiện ở cả tử và mẫu nên triệt tiêu. Vì vậy tỉ lệ này tính được dù không có mô hình.

Với importance sampling có trọng số, gọi $W_k$ là trọng số của lợi tức $G_k$:

$$V_n = \frac{\sum_{k=1}^{n-1} W_k G_k}{\sum_{k=1}^{n-1} W_k}, \qquad V_{n+1} = V_n + \frac{W_n}{C_n}\,(G_n - V_n), \qquad C_n = C_{n-1} + W_n$$

trong đó $n \ge 1$ ở công thức cập nhật và $C_0 = 0$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Bước cập nhật đúng là $W_n / C_n$ nhân với sai số, không phải $C_n W_n$ nhân với sai số. $C_n$ là tổng trọng số của $n$ mẫu đầu.

## 6. Ví dụ minh họa

### Tính lợi tức ngược từ cuối (Câu 2)

Phần thưởng lần lượt là 3, 4, 7, 1, 2 với $\gamma = 0.5$. Đặt $G_5 = 0$ rồi lùi dần, mỗi bước dùng $G_t = R_{t+1} + \gamma G_{t+1}$ (tính tay):

1. $G_4 = 2 + 0.5 \times 0 = 2$
2. $G_3 = 1 + 0.5 \times 2 = 2$
3. $G_2 = 7 + 0.5 \times 2 = 8$
4. $G_1 = 4 + 0.5 \times 8 = 8$
5. $G_0 = 3 + 0.5 \times 8 = 7$

Phương án 17 là tổng không chiết khấu. Phương án 8 là $G_1$, không phải $G_0$. Phương án 7.125 đến từ việc tính sai $G_3$ rồi kéo sai số về trước.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với chuỗi phần thưởng này, giá trị đúng là $G_3 = 2$, $G_2 = 8$, $G_1 = 8$, $G_0 = 7$, thay cho 3; 8.5; 8.25; 7.125.

### First-visit và every-visit (Câu 3)

Episode đi qua X, Y, X rồi kết thúc, phần thưởng 2, 0, 4, $\gamma = 1$. Lợi tức tại ba bước là 6, 4, 4. X được ghé ở bước 0 và bước 2. First-visit chỉ lấy lợi tức ở bước 0, được 6. Every-visit lấy trung bình của 6 và 4, được 5. Phương án cho first-visit bằng 4 đã lấy nhầm lần ghé cuối. Phương án cho every-visit bằng 10 đã cộng mà quên chia.

### Hai kiểu importance sampling (Câu 12)

Tỉ lệ từng bước là $1/0.5 = 2$ và $0.6/0.2 = 3$, nên $\rho = 2 \times 3 = 6$. Phải nhân các tỉ số, không cộng. Chỉ có một episode, lợi tức 5:

- Loại thường: $6 \times 5 / 1 = 30$.
- Loại có trọng số: $6 \times 5 / 6 = 5$.

Loại có trọng số trả lại đúng lợi tức quan sát được. Loại thường cho 30, cách rất xa mẫu duy nhất. Đây là dấu hiệu của phương sai lớn.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Monte Carlo và quy hoạch động | Quy hoạch động cần mô hình và tính giá trị từ giá trị các trạng thái kế tiếp. Monte Carlo lấy trung bình lợi tức thật, không bootstrap |
| Monte Carlo và bandit | Cả hai lấy trung bình mẫu. Bandit chỉ xét hành động hiện tại. Trong Monte Carlo có nhiều trạng thái liên quan nhau, lợi tức còn phụ thuộc các hành động về sau |
| First-visit và every-visit | Khác ở số mẫu lấy từ một episode. Cả hai đều hội tụ về $v_\pi(s)$ khi số lần ghé tiến tới vô hạn |
| $v_\pi$ và $q_\pi$ | Không có mô hình thì chỉ có $v_\pi$ là chưa đủ để chọn hành động |
| Exploring starts và epsilon-soft | Một bên khám phá nhờ điểm bắt đầu, một bên khám phá ở mọi bước |
| Chính sách hành vi và mục tiêu | $b$ sinh dữ liệu, $\pi$ là thứ được học |

> [!WARNING] Cảnh báo
> Định lý cải thiện chính sách chỉ bảo đảm chính sách mới không tệ hơn chính sách cũ. Một mình nó chưa đủ kết luận Monte Carlo sẽ hội tụ về tối ưu. Còn cần khám phá đủ và đánh giá đủ tốt. Riêng Monte Carlo ES, sự hội tụ trong trường hợp tổng quát chưa được chứng minh đầy đủ.

Mã giả hay bị chép thiếu hai chỗ: hệ số $\gamma$ và phép kiểm tra lần ghé đầu. Đoạn mã sau làm đủ cả hai cho first-visit:

```python
def first_visit_update(episode, returns, V, gamma):
    # episode: danh sách các cặp (S_t, R_{t+1})
    states = [s for s, _ in episode]
    G = 0.0
    for t in range(len(episode) - 1, -1, -1):
        s, reward = episode[t]
        G = gamma * G + reward
        if s not in states[:t]:
            returns.setdefault(s, []).append(G)
            V[s] = sum(returns[s]) / len(returns[s])
```

Trong điều khiển off-policy với $\pi$ tham lam, mỗi episode được duyệt ngược với $G = 0$, $W = 1$:

1. $G \leftarrow \gamma G + R_{t+1}$.
2. $C(S_t,A_t) \leftarrow C(S_t,A_t) + W$.
3. $Q(S_t,A_t) \leftarrow Q(S_t,A_t) + \frac{W}{C(S_t,A_t)}\,[G - Q(S_t,A_t)]$.
4. $\pi(S_t) \leftarrow \arg\max_a Q(S_t,a)$.
5. Nếu $A_t \ne \pi(S_t)$ thì dừng duyệt episode này.
6. $W \leftarrow W / b(A_t \mid S_t)$.

## 8. Câu hỏi ôn tập

### Câu 1

Giả sử một nhóm muốn đánh giá một chính sách điều phối xe. Họ không biết xác suất chuyển trạng thái nhưng có trình mô phỏng chạy được trọn từng episode. Lựa chọn nào hợp lý nhất?

A. Dùng quy hoạch động và đặt mọi xác suất chuyển bằng nhau cho đơn giản  
B. Dùng Monte Carlo, lấy trung bình lợi tức từ các episode mô phỏng  
C. Dùng bandit, chỉ ghi phần thưởng ngay sau mỗi hành động điều phối  
D. Chờ đến khi có đủ mô hình chính xác của môi trường rồi mới đánh giá  

**Đáp án:** B. **Giải thích:** Monte Carlo chỉ cần các episode mẫu. A đưa vào một mô hình sai. C bỏ qua phần thưởng đến sau. D không cần thiết vì đã có trình mô phỏng.

### Câu 2

Một episode có các phần thưởng $R_1, \dots, R_5$ lần lượt là 3, 4, 7, 1, 2, sau đó kết thúc. Với $\gamma = 0.5$, $G_0$ bằng bao nhiêu?

A. 17  
B. 7.125  
C. 7  
D. 8  

**Đáp án:** C. **Giải thích:** Tính ngược được $G_4 = 2$, $G_3 = 2$, $G_2 = 8$, $G_1 = 8$, $G_0 = 7$. A quên chiết khấu, B tính sai ở $G_3$, D là giá trị của $G_1$.

### Câu 3

Một episode đi qua các trạng thái X, Y, X rồi kết thúc, với $R_1 = 2$, $R_2 = 0$, $R_3 = 4$ và $\gamma = 1$. Chỉ dựa trên episode này, ước lượng $V(X)$ theo first-visit và every-visit lần lượt là bao nhiêu?

A. 6 và 5  
B. 4 và 5  
C. 6 và 10  
D. 5 và 6  

**Đáp án:** A. **Giải thích:** Hai lần ghé X có lợi tức 6 và 4. First-visit lấy 6, every-visit lấy trung bình là 5. B lấy nhầm lần ghé cuối, C quên chia, D đảo hai phương pháp.

### Câu 4

Phát biểu nào đúng về dự đoán Monte Carlo? (chọn nhiều)

A. Có thể ước lượng giá trị một trạng thái mà không cần giá trị của trạng thái khác  
B. Cần biết xác suất chuyển để tính trung bình lợi tức của từng trạng thái  
C. Chi phí ước lượng một trạng thái phụ thuộc độ dài episode, không phụ thuộc số trạng thái của MDP  
D. Lợi tức đầy đủ của một bước được biết ngay sau khi nhận phần thưởng kế tiếp  

**Đáp án:** A, C. **Giải thích:** Monte Carlo không bootstrap và không cần quét toàn bộ MDP. B sai vì không cần mô hình. D sai vì lợi tức đầy đủ chỉ có khi episode kết thúc.

### Câu 5

Đúng hay sai: Khi không có mô hình môi trường, chỉ cần biết chính xác $v_\pi$ là đủ để cải thiện chính sách bằng cách chọn tham lam.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Muốn nhìn trước một bước từ $v_\pi$ phải biết hành động dẫn đến phần thưởng và trạng thái nào. Không có mô hình thì cần ước lượng $q_\pi(s,a)$.

### Câu 6

Vì sao đánh giá $q_\pi$ bằng Monte Carlo gặp khó khi $\pi$ là chính sách xác định và không có exploring starts?

A. Chính sách xác định làm cho mọi episode kéo dài vô hạn và không bao giờ kết thúc  
B. Lợi tức của một chính sách xác định không thể lấy trung bình qua nhiều episode  
C. Chính sách xác định buộc tác nhân biết trước xác suất chuyển của môi trường  
D. Nhiều cặp trạng thái-hành động không bao giờ xuất hiện trong dữ liệu  

**Đáp án:** D. **Giải thích:** Mỗi trạng thái chỉ có một hành động được thử, nên các hành động còn lại không có lợi tức để lấy trung bình. A, B, C đều không phải hệ quả của tính xác định.

### Câu 7

Giả sử một công ty xe tự lái muốn dùng Monte Carlo ES trên đường thật. Trở ngại chính là gì?

A. Phải cho xe bắt đầu ở mọi tình huống và hành động, kể cả tổ hợp nguy hiểm  
B. Monte Carlo ES đòi hỏi công ty phải biết đầy đủ xác suất chuyển của giao thông  
C. Monte Carlo ES chỉ ước lượng giá trị trạng thái nên không chọn được hành động lái  
D. Monte Carlo ES cập nhật sau từng bước nên xe không kịp xử lý khi đang chạy  

**Đáp án:** A. **Giải thích:** Exploring starts yêu cầu khởi đầu được ở mọi cặp trạng thái-hành động, điều này không thực tế và không an toàn. B sai vì không cần mô hình. C sai vì thuật toán ước lượng $Q$. D sai vì cập nhật diễn ra sau mỗi episode.

### Câu 8

Một trạng thái có 4 hành động. Chính sách ε-greedy với $\varepsilon = 0.2$ và chỉ có một hành động tham lam. Xác suất chọn hành động tham lam là bao nhiêu?

A. 0.80  
B. 0.20  
C. 0.85  
D. 0.95  

**Đáp án:** C. **Giải thích:** $1 - \varepsilon + \varepsilon/4 = 0.8 + 0.05 = 0.85$. A quên phần chia đều cho hành động tham lam, B là giá trị của $\varepsilon$, D là $1 - 0.05$.

### Câu 9

Phát biểu nào đúng về chính sách epsilon-soft với $\varepsilon > 0$? (chọn nhiều)

A. Mọi hành động ở mọi trạng thái đều có xác suất khác không  
B. Luôn đạt phần thưởng cao bằng chính sách tối ưu không bị ràng buộc  
C. Cho phép bỏ yêu cầu exploring starts trong điều khiển Monte Carlo  
D. Là trường hợp đặc biệt nằm bên trong lớp chính sách ε-greedy  

**Đáp án:** A, C. **Giải thích:** Xác suất tối thiểu giúp tiếp tục khám phá ở mỗi bước. B sai vì tác nhân vẫn phải thỉnh thoảng chọn hành động kém. D nói ngược: ε-greedy là tập con của epsilon-soft.

### Câu 10

Đúng hay sai: Cho hai chính sách xác định $\pi$ và $\pi'$. Nếu $q_\pi(s,\pi'(s)) \ge v_\pi(s)$ với mọi trạng thái $s$ thì $v_{\pi'}(s) \ge v_\pi(s)$ với mọi $s$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là định lý cải thiện chính sách. Nó là cơ sở cho bước chọn tham lam trong GPI.

### Câu 11

Chính sách mục tiêu chọn "trái" với xác suất 0.5, "phải" 0.5 và "thẳng" 0. Chính sách hành vi nào sau đây thỏa giả định bao phủ? Các số được ghi theo thứ tự trái, phải, thẳng.

A. 1.0; 0; 0  
B. 0; 0.5; 0.5  
C. 0.2; 0; 0.8  
D. 0.1; 0.1; 0.8  

**Đáp án:** D. **Giải thích:** Hành vi phải cho "trái" và "phải" xác suất dương. A và C bỏ "phải", B bỏ "trái". D khác xa chính sách mục tiêu nhưng vẫn bao phủ.

### Câu 12

Một episode hai bước sinh bởi $b$ có lợi tức 5. Ở bước đầu, hành động đã chọn có $\pi = 1$ và $b = 0.5$. Ở bước sau, $\pi = 0.6$ và $b = 0.2$. Chỉ với episode này, ước lượng importance sampling loại thường và loại có trọng số lần lượt là bao nhiêu?

A. 30 và 5  
B. 5 và 30  
C. 25 và 5  
D. 30 và 6  

**Đáp án:** A. **Giải thích:** $\rho = 2 \times 3 = 6$. Loại thường cho $30$, loại có trọng số cho $30/6 = 5$. B đảo hai loại, C cộng hai tỉ số thay vì nhân, D nhầm $\rho$ là ước lượng.

### Câu 13

So sánh nào đúng giữa importance sampling loại thường và loại có trọng số?

A. Loại thường có chệch và phương sai thấp, loại có trọng số không chệch và phương sai cao  
B. Loại thường không chệch nhưng phương sai cao, loại có trọng số có chệch nhưng phương sai thấp hơn  
C. Cả hai đều không chệch, chỉ khác nhau ở lượng bộ nhớ cần để lưu lợi tức  
D. Cả hai có cùng phương sai, loại có trọng số chỉ dùng được khi chính sách mục tiêu ngẫu nhiên  

**Đáp án:** B. **Giải thích:** Chia cho tổng trọng số hạn chế các giá trị cực đoan, đổi lại có độ chệch, và độ chệch này giảm dần khi thêm dữ liệu. A đảo tính chất, C và D sai về độ chệch hoặc phương sai.

### Câu 14

Dùng importance sampling có trọng số, bắt đầu với $C_0 = 0$. Mẫu thứ nhất có $G_1 = 10$, $W_1 = 1$. Mẫu thứ hai có $G_2 = 4$, $W_2 = 3$. Hãy tính ước lượng sau mỗi mẫu bằng công thức cập nhật từng phần.

**Đáp án:** Sau mẫu đầu, $C_1 = 1$ và $V_2 = 10$. Sau mẫu thứ hai, $C_2 = 4$ và $V_3 = 10 + \frac{3}{4}(4 - 10) = 5.5$, khớp với $(1 \times 10 + 3 \times 4)/4$.

### Câu 15

Trong điều khiển Monte Carlo off-policy với chính sách mục tiêu tham lam, vì sao có thể dừng duyệt ngược khi gặp hành động $A_t$ khác $\pi(S_t)$?

**Đáp án:** Khi đó $\pi(A_t \mid S_t) = 0$, nên trọng số của mọi bước sớm hơn bằng 0. Các bước ấy không còn ảnh hưởng đến $Q$. Hệ quả là việc học chủ yếu diễn ra ở phần cuối episode và có thể chậm.

### Câu 16

Đúng hay sai: Điều khiển Monte Carlo on-policy với $\varepsilon$ cố định lớn hơn 0 sẽ cho ra chính sách tối ưu xác định.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chính sách luôn là epsilon-soft nên vẫn ngẫu nhiên. Tốt nhất nó đạt tới chính sách tối ưu trong lớp epsilon-soft.

### Câu 17

Monte Carlo GPI về lý thuyết cần vô số episode cho mỗi lần đánh giá. Trong thực tế xử lý thế nào?

**Đáp án:** Có thể đánh giá bằng một số episode đủ lớn rồi mới cải thiện. Cách thường dùng là luân phiên sau từng episode: cập nhật $Q$ rồi cải thiện chính sách ngay, không chờ đánh giá hoàn tất.

## 9. Tóm tắt kiến thức

- Monte Carlo ước lượng giá trị bằng trung bình lợi tức của các episode, không cần mô hình.
- Lợi tức được tính ngược từ cuối bằng $G_t = R_{t+1} + \gamma G_{t+1}$.
- First-visit lấy lần ghé đầu, every-visit lấy mọi lần ghé. Cả hai hội tụ khi số lần ghé đủ lớn.
- Không có mô hình thì điều khiển cần $q_\pi$, và cần khám phá để mọi cặp trạng thái-hành động được ghé.
- Có ba cách khám phá: exploring starts, on-policy với epsilon-soft, và off-policy với chính sách hành vi bao phủ chính sách mục tiêu.
- Off-policy dùng tỉ lệ $\rho$ để chỉnh lợi tức. Loại có trọng số ổn định hơn và cập nhật được từng phần.

## 10. Bài học tiếp theo

Monte Carlo phải chờ episode kết thúc mới cập nhật được. Bài kế tiếp giới thiệu cách cập nhật ngay sau từng bước: [TD(0) và lợi thế so với Monte Carlo, quy hoạch động](../02-temporal-difference/01-td-0-va-loi-the-so-voi-monte-carlo-quy-hoach-dong.md).
