---
id: "rl2--10"
title: "Ôn tập: Học sai khác thời gian"
description: "Sau bài này bạn hệ thống lại được TD(0), Sarsa, Q-learning, Expected Sarsa và tự tính được một bước cập nhật của từng thuật toán."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "temporal-difference", "sarsa", "q-learning"]
objectives:
  - "Giải thích cơ chế bootstrap và so sánh TD với Monte Carlo, quy hoạch động"
  - "Vận dụng công thức TD(0), Sarsa, Q-learning và Expected Sarsa để tính một bước cập nhật"
  - "Phân biệt chính sách hành vi với chính sách mục tiêu, on-policy với off-policy"
  - "Liệt kê điều kiện hội tụ và đánh đổi chính của các thuật toán điều khiển TD"
prerequisites:
  - "Bài trước: Expected Sarsa"
assessment: true
---

# Ôn tập: Học sai khác thời gian

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của học sai khác thời gian và kiểm tra bạn bằng câu hỏi có lời giải. Điểm mấu chốt là biết mỗi thuật toán dùng mục tiêu cập nhật nào.

## 1. Tổng quan

**Temporal-difference learning** (TD, học sai khác thời gian) là cách học dự đoán từ một dự đoán khác. Agent không đợi biết kết quả cuối cùng. Sau mỗi bước, nó so dự đoán cũ với một dự đoán mới hơn, gồm phần thưởng vừa nhận cộng ước lượng của trạng thái kế tiếp, rồi sửa dự đoán cũ theo phần chênh lệch.

Giả sử bạn đoán đường về nhà mất 30 phút. Đi được 10 phút thì gặp kẹt xe và bạn đoán còn 35 phút nữa. Bạn có thể sửa ngay ước lượng ban đầu thành khoảng 45 phút, không cần đợi về tới nhà.

Module đi theo hai chặng:

- **Dự đoán**: với một chính sách $\pi$ cho trước, ước lượng $v_\pi$ bằng TD(0).
- **Điều khiển**: tìm chính sách tốt bằng cách học $q(s,a)$, với ba thuật toán Sarsa, Q-learning và Expected Sarsa.

Cách học này hợp với các bài toán dự đoán đa bước, nơi thông tin được tiết lộ dần, chẳng hạn đoán kết quả một ván cờ. Ý tưởng TD xuất hiện trong chương trình chơi cờ đam của Samuel, TD-Gammon, Deep Q-network và các phương pháp actor-critic. Nó cũng được dùng để mô tả cơ chế tín hiệu phần thưởng trong não.

Bài ôn giúp bạn xếp các công thức cạnh nhau, nhận ra chỗ khác nhau và tự kiểm tra bằng cách tính tay.

## 2. Mục tiêu học tập

- [ ] Giải thích được bootstrap và so sánh TD với Monte Carlo, quy hoạch động.
- [ ] Tính được một bước cập nhật của TD(0), Sarsa, Q-learning và Expected Sarsa.
- [ ] Phân biệt được on-policy với off-policy qua chính sách hành vi và chính sách mục tiêu.
- [ ] Nêu được điều kiện hội tụ và đánh đổi của các thuật toán điều khiển.

## 3. Kiến thức cần chuẩn bị

Nếu còn vướng phần nào, hãy đọc lại bài tương ứng trước khi làm đề:

- [TD(0) và lợi thế so với Monte Carlo, quy hoạch động](./01-td-0-va-loi-the-so-voi-monte-carlo-quy-hoach-dong.md)
- [Sarsa: điều khiển on-policy](./02-sarsa-dieu-khien-on-policy.md)
- [Q-learning: điều khiển off-policy](./03-q-learning-dieu-khien-off-policy.md)
- Bài ngay trước: [Expected Sarsa](./04-expected-sarsa.md)

Bạn cũng cần nhớ khái niệm return $G_t$, hàm giá trị $v_\pi$, $q_\pi$, phương trình Bellman và chính sách ε-greedy.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Monte Carlo: học từ kinh nghiệm"] --> C["TD: cập nhật sau mỗi bước"]
    B["Quy hoạch động: bootstrap"] --> C
    C --> D["TD 0: dự đoán giá trị trạng thái"]
    D --> E["GPI trên giá trị hành động"]
    E --> F["Sarsa: on-policy"]
    E --> G["Q-learning: off-policy"]
    F --> H["Expected Sarsa: lấy kỳ vọng"]
    G --> H
```

TD mượn hai ý: học từ trải nghiệm không cần mô hình như Monte Carlo, và cập nhật dựa trên ước lượng khác như quy hoạch động. TD(0) áp dụng ý này để đánh giá một chính sách. Khi chuyển sang điều khiển, ta học giá trị của cặp trạng thái-hành động rồi cải thiện chính sách theo **GPI** (lặp chính sách tổng quát). Expected Sarsa nối hai nhánh: nó lấy kỳ vọng theo chính sách mục tiêu, và khi chính sách đó là tham lam thì nó chính là Q-learning.

### Bốn công thức cần đặt cạnh nhau

TD(0), dùng cho dự đoán:

$$V(S_t) \leftarrow V(S_t) + \alpha\,[R_{t+1} + \gamma V(S_{t+1}) - V(S_t)]$$

Sarsa:

$$Q(S_t,A_t) \leftarrow Q(S_t,A_t) + \alpha\,[R_{t+1} + \gamma Q(S_{t+1},A_{t+1}) - Q(S_t,A_t)]$$

Q-learning:

$$Q(S_t,A_t) \leftarrow Q(S_t,A_t) + \alpha\,[R_{t+1} + \gamma \max_a Q(S_{t+1},a) - Q(S_t,A_t)]$$

Expected Sarsa:

$$Q(S_t,A_t) \leftarrow Q(S_t,A_t) + \alpha\,[R_{t+1} + \gamma \sum_a \pi(a \mid S_{t+1})\, Q(S_{t+1},a) - Q(S_t,A_t)]$$

Cả bốn đều có dạng "ước lượng cũ cộng $\alpha$ nhân sai số". Khác biệt nằm ở **mục tiêu**, tức phần đứng trước dấu trừ. Nếu $S_{t+1}$ là trạng thái kết thúc, giá trị của nó bằng 0 và mục tiêu chỉ còn $R_{t+1}$.

Đoạn mã sau tính ba mục tiêu điều khiển từ cùng một dữ liệu:

```python
def td_targets(reward, gamma, q_next, probs, next_action):
    """q_next và probs là danh sách theo thứ tự hành động ở trạng thái kế."""
    sarsa = reward + gamma * q_next[next_action]
    q_learning = reward + gamma * max(q_next)
    expected = reward + gamma * sum(p * q for p, q in zip(probs, q_next))
    return sarsa, q_learning, expected


def update(q_old, target, alpha):
    return q_old + alpha * (target - q_old)
```

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Temporal-difference learning** (học sai khác thời gian) | Phương pháp học dự đoán từ kinh nghiệm, cập nhật một ước lượng dựa trên ước lượng kế tiếp | Sửa dự đoán giờ về nhà ngay giữa đường |
| **Prediction learning** (học dự đoán) | Đưa ra dự đoán, chờ quan sát, rồi học từ chênh lệch; không cần người gán đáp án | Đoán thời tiết giờ tới rồi đối chiếu |
| **Multi-step prediction** (dự đoán đa bước) | Dự đoán điều chỉ biết rõ sau nhiều bước, thông tin lộ dần | Đoán thắng thua giữa ván cờ |
| **TD prediction** (dự đoán TD) | Ước lượng $v_\pi$ của một chính sách cho trước bằng cập nhật TD | Chấm điểm từng ô khi đi ngẫu nhiên |
| **TD(0)** | Dạng TD một bước: chỉ nhìn một phần thưởng và ước lượng trạng thái kế | Mục tiêu $R_{t+1} + \gamma V(S_{t+1})$ |
| **Bootstrapping** (tự dựa trên ước lượng) | Cập nhật ước lượng bằng một ước lượng khác đang có | Dùng $V(S')$ để sửa $V(S)$ |
| **TD error** (sai số TD) | $\delta_t = R_{t+1} + \gamma V(S_{t+1}) - V(S_t)$ | $\delta_t > 0$ nghĩa là kết quả một bước tốt hơn dự đoán |
| **Step size** $\alpha$ (kích thước bước) | Mức dịch ước lượng về phía mục tiêu | $\alpha = 0.5$ là đi nửa đường |
| **Model-free** (không cần mô hình) | Không cần biết trước xác suất chuyển trạng thái và phần thưởng | Robot học bằng cách tự thử |
| **GPI** (lặp chính sách tổng quát) | Đan xen đánh giá chính sách và cải thiện chính sách | Cập nhật $Q$ rồi chọn hành động theo $Q$ mới |
| **Sarsa** | Điều khiển TD on-policy, dùng bộ năm $(S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1})$ | Chọn $A'$ trước rồi mới cập nhật |
| **Q-learning** | Điều khiển TD off-policy, mục tiêu lấy giá trị hành động lớn nhất ở trạng thái kế | Đi ε-greedy nhưng học chính sách tham lam |
| **Expected Sarsa** | Điều khiển TD dùng kỳ vọng giá trị hành động kế theo $\pi$ | Trung bình có trọng số theo xác suất chọn |
| **Behavior policy** $b$ (chính sách hành vi) | Chính sách thực sự chọn hành động để thu dữ liệu | ε-greedy |
| **Target policy** $\pi$ (chính sách mục tiêu) | Chính sách đang được đánh giá hoặc tối ưu | Chính sách tham lam |

So sánh ba cách ước lượng giá trị:

| Tiêu chí | Quy hoạch động | Monte Carlo | TD |
|---|---|---|---|
| Cần mô hình môi trường | Có | Không | Không |
| Bootstrap | Có | Không | Có |
| Thời điểm cập nhật | Theo lượt quét trạng thái | Cuối episode | Sau mỗi bước |

TD thường hội tụ nhanh hơn Monte Carlo với $\alpha$ cố định trên các bài toán ngẫu nhiên. Đây là quan sát thực nghiệm phổ biến, không phải định lý đúng cho mọi bài toán.

## 6. Ví dụ minh họa

### Giải mẫu Câu 7: ba thuật toán trên cùng một chuyển tiếp

Dữ kiện: $Q(s,a)=4$, $R=2$, $\gamma=0.5$, $\alpha=0.5$. Ở $s'$ có $Q(s',a_1)=6$, $Q(s',a_2)=10$. Chính sách là ε-greedy với $\varepsilon=0.2$, và hành động kế được chọn là $a_1$.

1. Xác suất: mỗi hành động nhận $0.2/2 = 0.1$ từ phần khám phá. Hành động tham lam $a_2$ được thêm $0.8$, thành $0.9$.
2. Sarsa dùng đúng $a_1$: mục tiêu $2 + 0.5 \times 6 = 5$, giá trị mới $4.5$.
3. Q-learning dùng giá trị lớn nhất: mục tiêu $2 + 0.5 \times 10 = 7$, giá trị mới $5.5$.
4. Expected Sarsa: kỳ vọng $0.1 \times 6 + 0.9 \times 10 = 9.6$, mục tiêu $6.8$, giá trị mới $5.4$ (tính tay).

Loại phương án sai: nếu Sarsa ra 5.5 thì bạn đã lấy max thay cho hành động thật sự được chọn. Nếu Expected Sarsa ra 5.0 thì bạn đã lấy trung bình đều $8$ và quên xác suất của chính sách.

### Giải mẫu Câu 9: vì sao Q-learning không cần importance sampling

Cặp $(S_t, A_t)$ đang được cập nhật là cho sẵn, nên không cần hỏi $b$ chọn $A_t$ với xác suất nào. $R_{t+1}$ và $S_{t+1}$ do môi trường sinh ra, không phụ thuộc chính sách khi đã biết $(S_t, A_t)$. Phần còn lại là $\max_a Q(S_{t+1},a)$, được tính trực tiếp từ bảng $Q$, không lấy mẫu hành động từ $b$. Vì vậy không có chênh lệch phân phối hành động nào phải bù.

Phương án "hai chính sách luôn giống nhau" sai vì $b$ thường là ε-greedy còn $\pi$ là tham lam. Phương án "nhờ $\alpha$ nhỏ" sai vì kích thước bước không sửa được lệch phân phối.

### Giải mẫu Câu 11: ε cố định và hội tụ

Với $\varepsilon = 0.1$ giữ mãi, chính sách của Sarsa không bao giờ trở thành tham lam. Sarsa đánh giá đúng chính sách nó đang chạy, tức một chính sách còn khám phá. Muốn tiến tới chính sách tối ưu, ε phải giảm dần về 0, ví dụ $\varepsilon = 1/t$, trong khi mọi cặp trạng thái-hành động vẫn được thăm vô hạn lần. Kích thước bước cũng phải giảm theo điều kiện xấp xỉ ngẫu nhiên.

## 7. Những lỗi thường gặp

**Quên $\gamma$ hoặc quên kỳ vọng.** Phương trình Bellman đúng là $v_\pi(s) = \mathbb{E}_\pi[R_{t+1} + \gamma v_\pi(S_{t+1}) \mid S_t = s]$. Không thể bỏ kỳ vọng, vì phần thưởng và trạng thái kế có thể ngẫu nhiên.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mã giả TD(0) cần có hệ số chiết khấu: $V(S) \leftarrow V(S) + \alpha\,[R + \gamma V(S') - V(S)]$. Dạng không có $\gamma$ chỉ đúng khi $\gamma = 1$.

**Nhầm on-policy với off-policy.** Sarsa đánh giá chính sách đang dùng để hành động. Q-learning học chính sách tham lam trong khi có thể hành động theo chính sách khác, miễn là chính sách đó vẫn thăm đủ mọi cặp trạng thái-hành động. Expected Sarsa có thể dùng theo cả hai kiểu.

**Cho rằng Q-learning luôn tốt hơn Sarsa.** Q-learning gắn với phương trình tối ưu Bellman, giống lặp giá trị trên mẫu. Sarsa gắn với phương trình Bellman của chính sách hiện tại, giống lặp chính sách trên mẫu. Ví dụ kinh điển là đi dọc mép vực với ε cố định: Q-learning học đường ngắn sát vực nhưng đôi khi rơi vì khám phá, còn Sarsa học đường vòng an toàn hơn và thường thu nhiều phần thưởng hơn trong lúc học.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Không có kết luận chung rằng Q-learning luôn học được chính sách tốt hơn, có mục tiêu ổn định hơn hay nhanh hơn. Kết quả phụ thuộc bài toán, ε, $\alpha$ và cách đo. Khi ε giảm dần về 0 và đủ điều kiện hội tụ, cả hai đều tiến tới giá trị tối ưu.

**Nghĩ Expected Sarsa cho mục tiêu chính xác tuyệt đối.** Nó chỉ loại bỏ độ nhiễu do lấy mẫu $A_{t+1}$, nên phương sai thấp hơn và chịu được $\alpha$ lớn tốt hơn. Mục tiêu vẫn dựa trên $Q$ đang ước lượng và trên một mẫu $R_{t+1}$, $S_{t+1}$. Cái giá là mỗi bước phải duyệt mọi hành động.

**Coi dự đoán một bước là đủ.** Học mô hình một bước rồi lặp nó nhiều lần để dự đoán xa sẽ tích lũy sai số, và số nhánh tương lai tăng theo cấp số nhân. TD một bước khác ở chỗ nó học thẳng giá trị dài hạn, nhờ mục tiêu chứa ước lượng của toàn bộ phần còn lại.

> [!TIP] Mẹo làm bài
> Trước khi tính, hãy viết riêng mục tiêu. Kiểm tra ba điều: trạng thái kế có kết thúc không, dùng hành động nào ở trạng thái kế, và đã nhân $\gamma$ chưa.

## 8. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về phương pháp TD?

A. Cần mô hình đầy đủ của môi trường và cập nhật bằng cách quét toàn bộ không gian trạng thái  
B. Học từ kinh nghiệm không cần mô hình và có bootstrap  
C. Học từ kinh nghiệm không cần mô hình và chỉ cập nhật sau khi biết return đầy đủ của episode  
D. Cần một người giám sát cung cấp giá trị đúng của từng trạng thái sau mỗi bước  

**Đáp án:** B. **Giải thích:** TD kết hợp việc học từ mẫu với bootstrap. A mô tả quy hoạch động, C mô tả Monte Carlo, D mô tả học có giám sát.

### Câu 2

Đúng hay sai: TD(0) có thể cập nhật giá trị của một trạng thái ngay ở bước thời gian kế tiếp, còn Monte Carlo phải đợi episode kết thúc mới biết return để cập nhật.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mục tiêu của TD(0) chỉ cần $R_{t+1}$ và $V(S_{t+1})$. Mục tiêu của Monte Carlo là $G_t$, chỉ biết đầy đủ khi episode kết thúc.

### Câu 3

Cho $V(S_t)=2$, $V(S_{t+1})=5$, $R_{t+1}=1$, $\gamma=0.9$, $\alpha=0.1$. Sau một cập nhật TD(0), $V(S_t)$ bằng bao nhiêu?

A. 2.40  
B. 5.50  
C. 2.35  
D. 1.90  

**Đáp án:** C. **Giải thích:** Mục tiêu là $1 + 0.9 \times 5 = 5.5$, sai số TD là $3.5$, giá trị mới là $2 + 0.1 \times 3.5 = 2.35$. A bỏ quên $\gamma$, B là mục tiêu chứ chưa phải giá trị mới, D bỏ quên $V(S_{t+1})$.

### Câu 4

Những phát biểu nào đúng về TD(0) khi đánh giá một chính sách? (chọn nhiều)

A. Mục tiêu cập nhật dùng ước lượng hiện có của trạng thái kế tiếp  
B. Phải biết xác suất chuyển trạng thái của môi trường trước khi cập nhật  
C. Có thể học trực tiếp trong lúc agent đang tương tác với môi trường  
D. Giá trị của trạng thái kết thúc được cập nhật bằng phần thưởng cuối cùng  

**Đáp án:** A, C. **Giải thích:** TD(0) bootstrap từ $V(S_{t+1})$ và học trực tuyến. B sai vì TD không cần mô hình. D sai vì giá trị trạng thái kết thúc luôn bằng 0; phần thưởng cuối được tính vào trạng thái đứng trước nó.

### Câu 5

Bộ dữ liệu nào cần có để Sarsa thực hiện một cập nhật?

A. $S_t$, $A_t$, $R_{t+1}$, $S_{t+1}$ và giá trị lớn nhất trong mọi phần thưởng đã nhận  
B. $S_t$, $R_{t+1}$, $S_{t+1}$ và xác suất chuyển trạng thái của môi trường  
C. Toàn bộ chuỗi trạng thái, hành động và phần thưởng cho tới cuối episode  
D. $S_t$, $A_t$, $R_{t+1}$, $S_{t+1}$, $A_{t+1}$  

**Đáp án:** D. **Giải thích:** Tên Sarsa ghép từ năm phần tử này, nên agent phải chọn $A_{t+1}$ trước khi cập nhật. A không phải dữ liệu Sarsa dùng, B là kiểu tính cần mô hình, C là yêu cầu của Monte Carlo.

### Câu 6

Giả sử một robot kho thực hiện hành động làm episode kết thúc và nhận thưởng 10. Trước đó $Q(S,A)=4$, với $\alpha=0.5$ và $\gamma=0.9$. Giá trị $Q(S,A)$ sau cập nhật là bao nhiêu?

A. 7.0  
B. 8.8  
C. 10.0  
D. 9.0  

**Đáp án:** A. **Giải thích:** Trạng thái kế là trạng thái kết thúc nên mục tiêu chỉ là 10, và $4 + 0.5 \times (10 - 4) = 7$. B cộng thêm giá trị trạng thái kết thúc bằng 4, C bỏ qua $\alpha$, D nhân $\gamma$ vào phần thưởng tức thời.

### Câu 7

Cho $Q(s,a)=4$, $R=2$, $\gamma=0.5$, $\alpha=0.5$. Trạng thái kế $s'$ có $Q(s',a_1)=6$ và $Q(s',a_2)=10$. Chính sách là ε-greedy với $\varepsilon=0.2$, phần khám phá chia đều cho cả hai hành động, và hành động kế được chọn là $a_1$. Giá trị mới của $Q(s,a)$ theo Sarsa, Q-learning và Expected Sarsa lần lượt là bao nhiêu?

A. 5.5; 5.5; 5.4  
B. 4.5; 5.5; 5.4  
C. 4.5; 5.5; 5.0  
D. 5.0; 7.0; 6.8  

**Đáp án:** B. **Giải thích:** Ba mục tiêu là $5$, $7$ và $6.8$, đi nửa đường từ 4 được $4.5$, $5.5$, $5.4$. A dùng max cho Sarsa, C lấy trung bình đều cho Expected Sarsa, D ghi mục tiêu thay cho giá trị mới.

### Câu 8

Giả sử một xe tự hành trong kho vẫn khám phá ε-greedy khi đang vận hành, và mỗi lần đi lạc vào cầu thang đều gây thiệt hại. Nhóm kỹ thuật muốn giá trị học được có tính đến rủi ro do chính việc khám phá đó. Lựa chọn nào phù hợp nhất?

A. Q-learning, vì mục tiêu lấy max phản ánh đúng các lần xe chọn hành động ngẫu nhiên  
B. TD(0) trên $V$ với một chính sách cố định, vì nó tự cải thiện hành vi của xe  
C. Sarsa, vì nó đánh giá đúng chính sách đang chạy, kể cả phần khám phá  
D. Monte Carlo với exploring starts và chính sách tham lam, vì không cần khám phá khi vận hành  

**Đáp án:** C. **Giải thích:** Sarsa là on-policy nên giá trị của các ô gần cầu thang chịu ảnh hưởng của những bước khám phá. A sai vì max giả định bước sau luôn tham lam. B chỉ dự đoán, không điều khiển. D không đánh giá chính sách ε-greedy mà xe thực sự chạy.

### Câu 9

Vì sao Q-learning một bước học off-policy mà không cần importance sampling?

A. Vì chính sách hành vi và chính sách mục tiêu của nó luôn được giữ giống hệt nhau  
B. Vì kích thước bước nhỏ tự triệt tiêu mọi sai lệch giữa hai phân phối hành động  
C. Vì nó biết trước mô hình nên tính được chính xác xác suất của mọi quỹ đạo  
D. Vì mục tiêu không lấy mẫu hành động kế từ chính sách hành vi  

**Đáp án:** D. **Giải thích:** $(S_t,A_t)$ đã cho sẵn, còn mục tiêu dùng $\max_a Q(S_{t+1},a)$, nên không có phân phối hành động nào phải hiệu chỉnh. A sai vì hai chính sách thường khác nhau. B sai vì $\alpha$ không sửa lệch phân phối. C sai vì Q-learning không cần mô hình.

### Câu 10

Đúng hay sai: Khi chính sách mục tiêu của Expected Sarsa là chính sách tham lam theo $Q$, mục tiêu cập nhật của nó trùng với mục tiêu của Q-learning.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chính sách tham lam dồn toàn bộ xác suất vào các hành động có giá trị lớn nhất, nên kỳ vọng bằng $\max_a Q(S_{t+1},a)$.

### Câu 11

Đúng hay sai: Chỉ cần giữ $\varepsilon = 0.1$ cố định và thăm mọi cặp trạng thái-hành động vô hạn lần, Sarsa sẽ hội tụ về chính sách tham lam tối ưu làm chính sách hành động.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Với ε cố định, chính sách hành động luôn còn khám phá. Cần ε giảm dần về 0, ví dụ $1/t$, cùng điều kiện phù hợp cho kích thước bước.

### Câu 12

Những phát biểu nào đúng khi so Expected Sarsa với Sarsa? (chọn nhiều)

A. Expected Sarsa cần mô hình chuyển trạng thái để tính được kỳ vọng ở bước kế  
B. Expected Sarsa giảm phương sai do việc chọn ngẫu nhiên hành động kế gây ra  
C. Expected Sarsa có chi phí mỗi bước không đổi khi số hành động tăng lên  
D. Expected Sarsa thường chịu được kích thước bước lớn tốt hơn Sarsa  

**Đáp án:** B, D. **Giải thích:** Lấy kỳ vọng làm mục tiêu ít nhiễu hơn, nên bền hơn với $\alpha$ lớn. A sai vì kỳ vọng tính theo chính sách $\pi$ đã biết, không theo mô hình môi trường. C sai vì phải cộng qua mọi hành động.

### Câu 13

Trong Sarsa, việc đánh giá và cải thiện chính sách theo GPI diễn ra khi nào?

A. Đan xen ở từng bước: cập nhật $Q$ rồi chọn hành động theo $Q$ hiện tại  
B. Chỉ sau khi đánh giá chính sách hiện tại đã hội tụ hoàn toàn  
C. Chỉ tại cuối mỗi episode, khi đã biết return của mọi cặp đã đi qua  
D. Một lần duy nhất, sau khi đã thu thập đủ dữ liệu cho toàn bộ quá trình học  

**Đáp án:** A. **Giải thích:** Sarsa cập nhật sau mỗi bước và chính sách ε-greedy dùng ngay giá trị mới. B là kiểu lặp chính sách đầy đủ, C là Monte Carlo, D không phải học trực tuyến.

### Câu 14

Bootstrap trong TD là gì? Nêu một lợi ích và một điểm cần lưu ý.

**Đáp án:** Bootstrap là cập nhật một ước lượng dựa trên ước lượng khác, ví dụ dùng $V(S_{t+1})$ để sửa $V(S_t)$. Lợi ích là học được ngay mà không đợi hết episode; điểm cần lưu ý là khi ước lượng được dựa vào còn sai thì mục tiêu cũng bị chệch.

### Câu 15

Trong Q-learning, chính sách mục tiêu và chính sách hành vi thường là gì, và chính sách hành vi phải thỏa điều kiện nào?

**Đáp án:** Chính sách mục tiêu là chính sách tham lam theo $Q$. Chính sách hành vi thường là ε-greedy hoặc một chính sách khác, miễn là nó tiếp tục thăm mọi cặp trạng thái-hành động.

### Câu 16

Giả sử một nhóm muốn dự đoán kết quả ván cờ ngay khi ván đang diễn ra. Cách làm nào đúng tinh thần TD?

A. Đợi hết ván rồi gán kết quả cuối cho mọi thế cờ, không dùng dự đoán trung gian  
B. Chỉ học mô hình một nước đi rồi lặp nó tới cuối ván để suy ra kết quả  
C. Sau mỗi nước, kéo dự đoán của thế cờ trước về phía dự đoán của thế cờ mới  
D. Nhờ chuyên gia ghi điểm đúng cho từng thế cờ rồi học có giám sát trên các điểm đó  

**Đáp án:** C. **Giải thích:** TD học một dự đoán từ dự đoán kế tiếp, và ở cuối ván thì dùng kết quả thật. A là cách của Monte Carlo, B dễ tích lũy sai số qua nhiều bước, D cần người giám sát.

## 9. Tóm tắt kiến thức

- TD học từ kinh nghiệm, không cần mô hình, và bootstrap từ ước lượng kế tiếp.
- TD(0) cập nhật $V$ sau mỗi bước bằng sai số $R_{t+1} + \gamma V(S_{t+1}) - V(S_t)$.
- Sarsa là on-policy, dùng hành động kế thực sự được chọn.
- Q-learning là off-policy, dùng giá trị lớn nhất ở trạng thái kế nên không cần importance sampling.
- Expected Sarsa dùng kỳ vọng theo $\pi$: ít phương sai hơn, tốn tính toán hơn khi có nhiều hành động.
- Hội tụ đòi hỏi thăm đủ mọi cặp trạng thái-hành động và kích thước bước phù hợp; Sarsa còn cần chính sách tiến dần về tham lam.

## 10. Bài học tiếp theo

Tới đây agent học hoàn toàn từ trải nghiệm thật. Module sau thêm mô hình môi trường để agent có thể lập kế hoạch từ trải nghiệm mô phỏng. Bắt đầu với [Mô hình là gì: mô hình mẫu và mô hình phân phối](../03-lap-ke-hoach-dyna/01-mo-hinh-la-gi-mo-hinh-mau-va-mo-hinh-phan-phoi.md).
