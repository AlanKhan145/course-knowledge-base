---
id: "rl2--01"
title: "Monte Carlo là gì và khác quy hoạch động"
description: "Sau bài này, bạn giải thích được cách Monte Carlo ước lượng giá trị từ các episode, tính được lợi tức và phân biệt nó với quy hoạch động."
order: 1
duration: 35
difficulty: "intermediate"
language: "vi"
tags: ["reinforcement-learning", "monte-carlo", "quy-hoach-dong", "ham-gia-tri", "du-doan-chinh-sach"]
objectives:
  - "Giải thích cách Monte Carlo ước lượng hàm giá trị từ kinh nghiệm thực tế hoặc mô phỏng"
  - "So sánh Monte Carlo với quy hoạch động và bài toán Bandit"
  - "Tính lợi tức của từng bước trong một episode bằng cách duyệt ngược"
  - "Vận dụng mã giả dự đoán Monte Carlo để cập nhật giá trị trạng thái"
prerequisites:
  - "Khuyến nghị biết Học tăng cường 1 (MDP, hàm giá trị, Bellman) và Python cơ bản"
assessment: true
---

# Monte Carlo là gì và khác quy hoạch động

> [!SUMMARY] Tóm tắt nhanh
> Quy hoạch động cần biết xác suất chuyển trạng thái của môi trường, điều mà ta thường không có. Monte Carlo bỏ được yêu cầu đó bằng cách lấy trung bình các lợi tức quan sát được qua nhiều lần thử.

## 1. Tổng quan

Trong nhiều bài toán, bạn có thể thử và quan sát kết quả, nhưng không viết ra được luật vận hành của môi trường. Quy hoạch động không chạy được khi thiếu luật đó. **Monte Carlo** (phương pháp lấy mẫu ngẫu nhiên) cho phép tác nhân học giá trị trực tiếp từ những gì nó đã trải qua. Bài này mở đầu khóa học: làm rõ ý tưởng, so sánh với quy hoạch động và đưa ra thuật toán đánh giá một chính sách.

## 2. Mục tiêu học tập

- [ ] Giải thích cách Monte Carlo ước lượng hàm giá trị từ kinh nghiệm thực tế hoặc mô phỏng.
- [ ] So sánh Monte Carlo với quy hoạch động và bài toán Bandit.
- [ ] Tính lợi tức của từng bước trong một episode bằng cách duyệt ngược.
- [ ] Vận dụng mã giả dự đoán Monte Carlo để cập nhật giá trị trạng thái.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Bạn nên biết Học tăng cường 1 (MDP, hàm giá trị, Bellman) và Python cơ bản. Bài vẫn giải thích đủ để bạn học độc lập.

Hai khái niệm cần nhớ:

- **Chính sách** $\pi$: quy tắc chọn hành động ở mỗi trạng thái.
- **Episode** (một lượt tương tác): chuỗi trạng thái, hành động, phần thưởng từ lúc bắt đầu đến lúc kết thúc. Một ván cờ là một episode.

## 4. Thử đoán trước

1. Bạn muốn biết tổng trung bình khi gieo 12 con xúc xắc nhưng không muốn tính xác suất. Bạn sẽ làm gì?
2. Một ván chơi nhận lần lượt các phần thưởng 3, 4, 7. Nên tính tổng phần thưởng còn lại từ đầu chuỗi hay từ cuối chuỗi?
3. Để ước lượng giá trị của một trạng thái, có bắt buộc phải biết giá trị của các trạng thái khác không?

## 5. Kiến thức cốt lõi

### 5.1. Monte Carlo theo nghĩa rộng

Theo nghĩa rộng, **Monte Carlo** là phương pháp ước lượng một đại lượng bằng cách lấy mẫu ngẫu nhiên lặp đi lặp lại. Thay vì suy ra đáp số bằng công thức, ta thử nhiều lần rồi tổng hợp kết quả.

Ví dụ: gieo 12 con xúc xắc sáu mặt, ghi lại tổng, lặp lại nhiều lần. Giả sử chín lần thử cho các tổng 38, 39, 49, 50, 51, 52, 12, 46, 16. Trung bình là $353 / 9 \approx 39{,}2$.

Bài này tính được đáp số đúng để đối chiếu: mỗi con có kỳ vọng 3,5, nên 12 con có kỳ vọng 42. Con số 39,2 còn lệch vì mới có chín mẫu. Càng nhiều mẫu độc lập, trung bình càng có xu hướng tiến gần 42.

```python
import random

def roll_sum(num_dice=12):
    return sum(random.randint(1, 6) for _ in range(num_dice))

samples = [roll_sum() for _ in range(10000)]
print(sum(samples) / len(samples))
```

### 5.2. Monte Carlo trong học tăng cường

Trong **Reinforcement Learning** (học tăng cường), Monte Carlo là phương pháp học cho phép ước lượng giá trị trực tiếp từ **experience** (trải nghiệm). Trải nghiệm ở đây là các chuỗi trạng thái, hành động và phần thưởng:

$$S_0, A_0, R_1, S_1, A_1, R_2, \ldots, S_{T-1}, A_{T-1}, R_T$$

Trong đó $T$ là bước kết thúc. Đại lượng được lấy trung bình không phải phần thưởng tức thời, mà là **return** (lợi tức): tổng phần thưởng có chiết khấu tính từ bước $t$ đến hết episode.

$$G_t = R_{t+1} + \gamma R_{t+2} + \cdots + \gamma^{T-t-1} R_T$$

Hệ số chiết khấu $\gamma$ nằm trong đoạn từ 0 đến 1. Nó càng nhỏ, phần thưởng ở xa càng ít được tính.

Giá trị của trạng thái $s$ dưới chính sách $\pi$ là lợi tức kỳ vọng khi xuất phát từ $s$ rồi hành động theo $\pi$:

$$v_\pi(s) = \mathbb{E}_\pi \left[ G_t \mid S_t = s \right]$$

Monte Carlo thay kỳ vọng này bằng trung bình các lợi tức đã quan sát sau khi đi qua $s$. Bài toán ước lượng $v_\pi$ cho một chính sách cho trước gọi là **policy evaluation** (đánh giá chính sách) hay **prediction** (dự đoán).

### 5.3. Hai nguồn kinh nghiệm

- **Kinh nghiệm thực tế**: thu dữ liệu từ tương tác thật với môi trường, dùng để ước lượng giá trị và cải thiện chính sách. Ví dụ minh họa: robot ghi lại từng lần thử đi qua hành lang thật.
- **Kinh nghiệm mô phỏng**: thu dữ liệu từ một chương trình mô phỏng. Cách này tiết kiệm thời gian và tránh rủi ro khi thử trên môi trường thật. Ví dụ minh họa: robot tập trong hành lang ảo, va vào tường không làm hỏng gì.

Với cả hai loại, tác nhân ước lượng được hàm giá trị mà không cần biết trước **dynamics** (động lực của môi trường), tức xác suất môi trường chuyển sang trạng thái nào và trả phần thưởng bao nhiêu.

### 5.4. Vì sao quy hoạch động gặp khó

**Dynamic Programming** (quy hoạch động, viết tắt DP) chỉ dùng được khi tác nhân biết các xác suất chuyển trạng thái. Đầy đủ hơn, DP cần mô hình $p(s', r \mid s, a)$, gồm cả trạng thái kế tiếp và phần thưởng. Yêu cầu này gây khó theo hai cách.

**Không biết xác suất.** Lấy dự báo thời tiết làm ví dụ. Thời tiết phụ thuộc rất nhiều yếu tố. Ta không biết chính xác mô hình xác suất của nó, và tự tính các xác suất chuyển là rất khó.

**Biết luật nhưng tính rất nặng.** Lấy bài toán dự đoán kết quả của 12 lần gieo xúc xắc. Luật của từng con hoàn toàn rõ. Nhưng để DP làm việc, bạn phải liệt kê các trạng thái trung gian và xác suất chuyển giữa chúng. Phép tính phức tạp, dễ viết sai mã và dễ gặp sai số số học. Gieo thử rồi lấy trung bình đơn giản hơn nhiều.

### 5.5. So sánh Monte Carlo và quy hoạch động

| Tiêu chí | Quy hoạch động | Monte Carlo |
|---|---|---|
| Cần xác suất chuyển trạng thái | Có | Không, chỉ cần các episode mẫu |
| Cách tính giá trị | Kỳ vọng trên mọi khả năng, theo phương trình Bellman | Trung bình lợi tức trên các mẫu |
| Phụ thuộc giữa các trạng thái khi cập nhật | Giá trị một trạng thái được tính từ giá trị các trạng thái kế tiếp | Chỉ dựa vào lợi tức của các episode |
| Khi có nhiều biến | Tính toán phức tạp, tốn kém | Có thể chỉ lấy mẫu những trạng thái thực sự gặp |
| Phạm vi cập nhật | Thường quét toàn bộ tập trạng thái | Chỉ các trạng thái có trong episode |

Việc DP dùng ước lượng của trạng thái khác để cập nhật một trạng thái gọi là **bootstrapping** (tự dựa vào ước lượng). Monte Carlo không bootstrap.

```mermaid
flowchart LR
    A["Chính sách cần đánh giá"] --> B["Sinh một episode"]
    B --> C["Tính lợi tức từ cuối về đầu"]
    C --> D["Lưu lợi tức theo trạng thái"]
    D --> E["Lấy trung bình"]
    E --> B
```

### 5.6. Thuật toán dự đoán Monte Carlo

**Đầu vào:** chính sách $\pi$ cần đánh giá.

**Khởi tạo**, với mọi $s \in \mathcal{S}$:

- $V(s)$ nhận một giá trị tùy ý.
- $Returns(s)$ là danh sách rỗng.

**Lặp** qua nhiều episode:

1. Sinh một episode theo $\pi$: $S_0, A_0, R_1, \ldots, S_{T-1}, A_{T-1}, R_T$.
2. Đặt $G \leftarrow 0$.
3. Với $t = T-1, T-2, \ldots, 0$:
   - $G \leftarrow \gamma G + R_{t+1}$
   - Thêm $G$ vào $Returns(S_t)$
   - $V(S_t) \leftarrow$ trung bình của $Returns(S_t)$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Bước cộng dồn được ghi là cộng thêm $R_{t+1}$ vào $G$. Công thức đúng là $G \leftarrow \gamma G + R_{t+1}$. Cách ghi cũ chỉ đúng khi $\gamma = 1$.

Thuật toán trên ghi nhận lợi tức ở **mọi** lần một trạng thái xuất hiện, gọi là every-visit. Một biến thể khác chỉ ghi nhận lần xuất hiện đầu tiên trong mỗi episode. Bài kế tiếp so sánh hai cách này.

Đoạn mã sau cài đặt thuật toán. Mỗi episode là danh sách các cặp gồm trạng thái $S_t$ và phần thưởng $R_{t+1}$.

```python
from collections import defaultdict

def mc_prediction(episodes, gamma):
    total = defaultdict(float)
    count = defaultdict(int)
    V = {}
    for episode in episodes:
        G = 0.0
        for state, reward in reversed(episode):
            G = gamma * G + reward
            total[state] += G
            count[state] += 1
            V[state] = total[state] / count[state]
    return V

episodes = [[("s0", 3), ("s1", 4), ("s2", 7)]]
print(mc_prediction(episodes, gamma=0.5))
```

Mã không lưu cả danh sách lợi tức. Chỉ cần tổng và số lượng là tính được trung bình.

## 6. Giải thích chi tiết

### Vì sao duyệt ngược

Từ định nghĩa lợi tức, ta có quan hệ:

$$G_t = R_{t+1} + \gamma G_{t+1}$$

Muốn biết $G_t$ thì cần $G_{t+1}$. Ở cuối episode, $G_T = 0$ vì không còn phần thưởng nào. Đi từ cuối về đầu, mỗi bước chỉ tốn một phép nhân và một phép cộng. Nếu đi từ đầu, bạn phải cộng lại phần đuôi của chuỗi nhiều lần.

### Khi nào dùng được Monte Carlo

Lợi tức chỉ biết được khi episode kết thúc. Vì vậy Monte Carlo cơ bản áp dụng cho các bài toán chia được thành episode, và mỗi episode phải kết thúc. Nó cập nhật giá trị sau khi có trọn episode, không cập nhật ngay sau từng bước.

> [!WARNING] Cảnh báo
> Với tác vụ chạy liên tục không có điểm dừng, ví dụ một hệ thống điều nhiệt hoạt động mãi, bạn không có $T$ để bắt đầu duyệt ngược. Monte Carlo cơ bản không áp dụng trực tiếp được.

### Ước lượng từng trạng thái một cách độc lập

Monte Carlo có thể ước lượng giá trị của riêng một trạng thái mà không cần giá trị của trạng thái nào khác. Nếu chỉ quan tâm vài trạng thái, bạn có thể tập trung thu lợi tức cho chúng, nếu môi trường hoặc mô phỏng cho phép đến được đó.

Chi phí cập nhật cũng có đặc điểm riêng. Lượng tính toán cho một episode phụ thuộc chủ yếu vào độ dài episode, không phụ thuộc vào số trạng thái của MDP. Không cần quét toàn bộ MDP, cũng không cần duy trì một mô hình lớn về môi trường.

> [!TIP] Mẹo
> Đừng hiểu "không phụ thuộc kích thước MDP" là học mọi thứ đều rẻ. MDP càng lớn, càng cần nhiều episode để mỗi trạng thái được thăm đủ, và càng tốn bộ nhớ nếu lưu bảng giá trị.

"Độc lập" ở đây nói về cách ước lượng. Giá trị thật của các trạng thái vẫn liên hệ với nhau qua phương trình Bellman.

### So với bài toán Bandit

**Bandit** (bài toán máy đánh bạc nhiều cần) và Monte Carlo giống nhau ở ý tưởng lấy mẫu rồi lấy trung bình. Bandit trung bình phần thưởng của từng hành động. Monte Carlo trung bình lợi tức của từng trạng thái, hoặc từng cặp trạng thái và hành động.

| Tiêu chí | Bandit | Monte Carlo |
|---|---|---|
| Số trạng thái | Chỉ một tình huống lặp lại | Nhiều trạng thái, mỗi trạng thái giống một bài toán Bandit riêng |
| Liên hệ giữa các bài toán | Không có | Có, vì hành động hiện tại dẫn tới trạng thái sau |
| Đại lượng lấy trung bình | Phần thưởng nhận ngay | Lợi tức của cả chuỗi phía sau |
| Ảnh hưởng của hành động sau | Không cần xét | Lợi tức phụ thuộc vào các hành động sau trong cùng episode |

Ví dụ minh họa: trong một mê cung, rẽ trái ở ngã tư đầu tiên có thể rất tốt nếu sau đó bạn đi đúng, và rất tệ nếu sau đó bạn đi lạc.

> [!NOTE] Ghi chú
> Giá trị dưới chính sách $\pi$ luôn gắn với cách hành động về sau. Đổi chính sách ở các trạng thái sau thì giá trị của trạng thái trước cũng có thể đổi.

## 7. Ví dụ minh họa

**Đề bài.** Một episode đi qua năm trạng thái rồi kết thúc. Gọi chúng là $s_0$ đến $s_4$. Các phần thưởng nhận lần lượt là 3, 4, 7, 1, 2 và $\gamma = 0{,}5$. Tính lợi tức tại mỗi bước.

```mermaid
flowchart LR
    A["s0"] -->|"3"| B["s1"]
    B -->|"4"| C["s2"]
    C -->|"7"| D["s3"]
    D -->|"1"| E["s4"]
    E -->|"2"| F["Kết thúc"]
```

**Bước 1.** Ở trạng thái kết thúc, $G_5 = 0$ vì không còn gì để nhận.

**Bước 2.** Duyệt ngược, mỗi bước dùng kết quả vừa tính (tính tay):

| Bước $t$ | Công thức | Lợi tức $G_t$ |
|---|---|---|
| 4 | $2 + 0{,}5 \times 0$ | 2 |
| 3 | $1 + 0{,}5 \times 2$ | 2 |
| 2 | $7 + 0{,}5 \times 2$ | 8 |
| 1 | $4 + 0{,}5 \times 8$ | 8 |
| 0 | $3 + 0{,}5 \times 8$ | 7 |

**Bước 3.** Kiểm tra $G_0$ bằng cách khai triển trực tiếp:

$$3 + 0{,}5 \times 4 + 0{,}25 \times 7 + 0{,}125 \times 1 + 0{,}0625 \times 2 = 7$$

Hai cách cho cùng kết quả.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với chuỗi phần thưởng này, tài liệu ghi $G_3 = 3$, $G_2 = 8{,}5$, $G_1 = 8{,}25$, $G_0 = 7{,}125$. Vì $G_3 = 1 + 0{,}5 \times 2 = 2$, các giá trị đúng là $G_3 = 2$, $G_2 = 8$, $G_1 = 8$, $G_0 = 7$.

**Bước 4.** Cập nhật giá trị. Mỗi trạng thái mới có một lợi tức, nên $V(s_0) = 7$, $V(s_1) = 8$, $V(s_2) = 8$, $V(s_3) = 2$, $V(s_4) = 2$.

**Bước 5.** Giả sử một episode khác đi qua $s_0$ một lần và cho lợi tức từ đó bằng 5. Khi ấy $Returns(s_0)$ gồm 7 và 5, nên $V(s_0) = 6$. Các trạng thái không xuất hiện trong episode mới giữ nguyên giá trị.

## 8. Thực hành

**Đề bài.** Dùng $\gamma = 0{,}5$ để đánh giá một chính sách từ hai episode:

- Episode 1: A, B, C rồi kết thúc. Phần thưởng lần lượt là 1, 0, 8.
- Episode 2: B, C rồi kết thúc. Phần thưởng lần lượt là 6, 4.

Hãy tính $V(A)$, $V(B)$, $V(C)$ sau hai episode.

- [ ] Tính lợi tức của Episode 1 từ cuối về đầu.
- [ ] Tính lợi tức của Episode 2 từ cuối về đầu.
- [ ] Lập danh sách lợi tức cho từng trạng thái.
- [ ] Lấy trung bình từng danh sách.
- [ ] Đối chiếu bằng hàm `mc_prediction` ở trên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Episode 1: tại C, $G = 8$. Tại B, $G = 0 + 0{,}5 \times 8 = 4$. Tại A, $G = 1 + 0{,}5 \times 4 = 3$.

Episode 2: tại C, $G = 4$. Tại B, $G = 6 + 0{,}5 \times 4 = 8$.

| Trạng thái | Danh sách lợi tức | Giá trị ước lượng |
|---|---|---|
| A | 3 | 3 |
| B | 4, 8 | 6 |
| C | 8, 4 | 6 |

A không xuất hiện trong Episode 2 nên ước lượng của nó không đổi. Giá trị của A mới dựa trên một mẫu, nên kém tin cậy hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phần thưởng với lợi tức** — phần thưởng $R_{t+1}$ là số nhận ngay sau một bước. Lợi tức $G_t$ gộp mọi phần thưởng từ bước đó đến hết episode, có chiết khấu.
- **Nhầm cách cộng dồn $G$** — phải nhân $G$ cũ với $\gamma$ rồi mới cộng phần thưởng. Không nhân $\gamma$ vào phần thưởng vừa nhận.
- **Nhầm không cần mô hình với không cần dữ liệu** — Monte Carlo không cần biết xác suất chuyển, nhưng cần các episode thật hoặc mô phỏng, và cần đủ nhiều.
- **Nhầm Monte Carlo với DP** — nếu phép cập nhật dùng $V$ của trạng thái kế tiếp cùng xác suất chuyển thì đó là DP. Monte Carlo dùng lợi tức quan sát được.

## 10. Giải thích bằng lời của bạn

1. Monte Carlo ước lượng giá trị của một trạng thái bằng cách nào?
2. Một bài toán bạn biết mà khó viết ra xác suất chuyển là gì? Bạn sẽ thu kinh nghiệm thật hay mô phỏng, vì sao?
3. Vì sao tính lợi tức từ cuối episode lại tiện hơn?
4. Monte Carlo giống và khác Bandit ở điểm nào?

## 11. Câu hỏi ôn tập

### Câu 1

Để ước lượng hàm giá trị của một chính sách, phương pháp Monte Carlo cần điều gì?

A. Bảng đầy đủ xác suất chuyển giữa mọi cặp trạng thái  
B. Giá trị chính xác của các trạng thái kế tiếp  
C. Các episode được sinh khi hành động theo chính sách đó  
D. Một lượt quét toàn bộ tập trạng thái ở mỗi lần cập nhật  

**Đáp án:** C. **Giải thích:** Monte Carlo lấy trung bình lợi tức từ các episode mẫu. A là yêu cầu của quy hoạch động. B mô tả việc dựa vào ước lượng của trạng thái khác, vốn không được dùng ở đây. D không cần thiết vì chỉ các trạng thái đã gặp mới được cập nhật.

### Câu 2

Một episode có ba phần thưởng lần lượt là 2, 0, 8 rồi kết thúc. Với $\gamma = 0{,}5$, lợi tức $G_0$ bằng bao nhiêu?

A. 10  
B. 4  
C. 6  
D. 5  

**Đáp án:** B. **Giải thích:** $G_2 = 8$, $G_1 = 0 + 0{,}5 \times 8 = 4$, $G_0 = 2 + 0{,}5 \times 4 = 4$. A là tổng không chiết khấu. C và D không khớp với công thức lợi tức.

### Câu 3

Điểm khác biệt nào mô tả đúng cách quy hoạch động và Monte Carlo cập nhật giá trị trạng thái?

A. Quy hoạch động lấy mẫu episode, còn Monte Carlo tính kỳ vọng từ mô hình  
B. Cả hai đều bắt buộc phải biết xác suất chuyển trạng thái của môi trường  
C. Quy hoạch động chờ episode kết thúc, còn Monte Carlo cập nhật từ trạng thái kế tiếp  
D. Quy hoạch động dùng giá trị trạng thái kế tiếp, còn Monte Carlo dùng lợi tức mẫu  

**Đáp án:** D. **Giải thích:** quy hoạch động tính theo phương trình Bellman từ giá trị các trạng thái kế tiếp, còn Monte Carlo trung bình lợi tức quan sát được. A và C gán ngược đặc điểm của hai phương pháp. B sai vì Monte Carlo không cần các xác suất đó.

### Câu 4

Những phát biểu nào đúng về phương pháp Monte Carlo trong học tăng cường? (chọn nhiều)

A. Có thể học từ kinh nghiệm mô phỏng  
B. Phải biết động lực môi trường trước khi ước lượng giá trị  
C. Có thể ước lượng giá trị một trạng thái mà không dùng giá trị trạng thái khác  
D. Lượng tính toán cho mỗi episode tăng tỉ lệ với tổng số trạng thái của MDP  

**Đáp án:** A, C. **Giải thích:** mô phỏng là một nguồn episode hợp lệ, và Monte Carlo không dựa vào ước lượng của trạng thái khác. B sai vì không cần biết động lực môi trường. D sai vì lượng tính toán cho một episode phụ thuộc chủ yếu vào độ dài của nó.

### Câu 5

Đúng hay sai: Phương pháp Monte Carlo cơ bản cập nhật giá trị của một trạng thái ngay sau bước chuyển tiếp theo, khi episode còn đang diễn ra.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** lợi tức gồm mọi phần thưởng đến hết episode, nên phải chờ episode kết thúc mới tính được.

### Câu 6

Nhận định nào nêu đúng điểm khác nhau giữa bài toán Bandit và việc học Monte Carlo trên MDP?

A. Trên MDP, lợi tức của một hành động còn chịu ảnh hưởng từ các hành động sau  
B. Bandit lấy trung bình các mẫu, còn Monte Carlo giải trực tiếp phương trình Bellman  
C. Bandit cần biết xác suất phần thưởng, còn Monte Carlo không cần lấy mẫu nào  
D. Trên MDP, mỗi trạng thái là một bài toán Bandit hoàn toàn tách rời các trạng thái khác  

**Đáp án:** A. **Giải thích:** lợi tức trên MDP phụ thuộc cả chuỗi quyết định phía sau. B sai vì Monte Carlo cũng lấy trung bình mẫu. C sai vì Bandit học từ mẫu và Monte Carlo cũng vậy. D sai vì các trạng thái liên hệ với nhau qua chuyển tiếp.

### Câu 7

Câu hỏi tự luận: Vì sao quy hoạch động khó áp dụng cho bài toán dự báo thời tiết, và Monte Carlo tránh được khó khăn đó ra sao?

**Đáp án:** Quy hoạch động cần biết xác suất chuyển trạng thái, nhưng thời tiết phụ thuộc nhiều yếu tố nên các xác suất này rất khó xác định. Monte Carlo không cần chúng mà ước lượng giá trị bằng trung bình lợi tức trên các chuỗi quan sát được hoặc mô phỏng được. Nếu dùng mô phỏng, độ tin cậy của kết quả còn phụ thuộc mô phỏng có sát thực tế hay không.

### Câu 8

Giả sử An gieo cùng lúc 12 con xúc xắc trong ba lượt và nhận các tổng 40, 44, 36. Ước lượng Monte Carlo của tổng kỳ vọng từ ba mẫu này là bao nhiêu?

A. 42  
B. 120  
C. 40  
D. 44  

**Đáp án:** C. **Giải thích:** trung bình mẫu là $(40 + 44 + 36) / 3 = 40$. A là kỳ vọng lý thuyết, không phải ước lượng từ ba mẫu. B là tổng chưa chia cho số mẫu. D chỉ là một mẫu riêng lẻ.

## 12. Tóm tắt kiến thức

- Monte Carlo ước lượng bằng cách lấy mẫu ngẫu nhiên lặp lại; trong học tăng cường, mẫu là các episode.
- $v_\pi(s)$ được ước lượng bằng trung bình các lợi tức quan sát sau khi đi qua $s$.
- Kinh nghiệm có thể đến từ môi trường thật hoặc mô phỏng, không cần biết trước động lực môi trường.
- Lợi tức được tính ngược bằng $G \leftarrow \gamma G + R_{t+1}$.
- Quy hoạch động cần mô hình và dựa vào giá trị trạng thái khác; Monte Carlo thì không, nhưng phải chờ episode kết thúc.
- So với Bandit, Monte Carlo xử lý nhiều trạng thái liên hệ với nhau và lợi tức trải qua nhiều hành động.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: sách "Reinforcement Learning: An Introduction" của Sutton và Barto, phần Monte Carlo Methods; luật số lớn; phương trình Bellman; đánh giá chính sách.

## 14. Bài học tiếp theo

Tiếp theo: [Dự đoán Monte Carlo: first-visit và every-visit](./02-du-doan-monte-carlo-first-visit-va-every-visit.md). Bài này giải quyết câu hỏi còn bỏ ngỏ: khi một trạng thái xuất hiện nhiều lần trong một episode, nên tính những lợi tức nào.
