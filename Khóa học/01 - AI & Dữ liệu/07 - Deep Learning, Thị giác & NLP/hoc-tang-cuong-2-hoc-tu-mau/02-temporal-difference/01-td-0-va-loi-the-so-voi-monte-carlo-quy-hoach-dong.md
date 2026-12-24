---
id: "rl2--06"
title: "TD(0) và lợi thế so với Monte Carlo, quy hoạch động"
description: "Sau bài này bạn tính được một bước cập nhật TD(0), cài đặt thuật toán đánh giá chính sách và so sánh nó với Monte Carlo, quy hoạch động."
order: 1
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "temporal-difference", "td-0", "bootstrapping", "policy-evaluation"]
objectives:
  - "Giải thích ý tưởng học một dự đoán từ một dự đoán khác và vai trò của sai số TD"
  - "Vận dụng công thức TD(0) để tính tay các bước cập nhật giá trị trạng thái"
  - "So sánh TD với Monte Carlo và quy hoạch động theo nhu cầu mô hình, bootstrap và thời điểm cập nhật"
  - "Cài đặt thuật toán TD(0) dạng bảng để ước lượng hàm giá trị của một chính sách"
prerequisites:
  - "Bài trước: Ôn tập: Phương pháp Monte Carlo"
assessment: true
---

# TD(0) và lợi thế so với Monte Carlo, quy hoạch động

> [!SUMMARY] Tóm tắt nhanh
> Monte Carlo phải đợi hết episode mới học được, còn quy hoạch động cần biết mô hình môi trường. TD(0) học từ kinh nghiệm thật và cập nhật ngay sau mỗi bước, bằng cách dùng ước lượng của trạng thái kế tiếp.

## 1. Tổng quan

**Temporal-Difference learning** (TD, học sai khác thời gian) là một nhóm phương pháp học tăng cường, trong đó **agent** (tác nhân) học từ kinh nghiệm thu được khi tương tác với môi trường. TD kết hợp phần thưởng thật vừa nhận với ước lượng giá trị của trạng thái tiếp theo. Bài này tập trung vào bài toán dự đoán: cho trước một chính sách, ước lượng giá trị của các trạng thái. Đây là bài mở đầu phần học sai khác thời gian và là nền cho các thuật toán điều khiển như Sarsa hay Q-learning.

## 2. Mục tiêu học tập

- [ ] Giải thích được ý tưởng học một dự đoán từ một dự đoán khác và vai trò của sai số TD.
- [ ] Tính tay được các bước cập nhật giá trị bằng công thức TD(0).
- [ ] So sánh được TD với Monte Carlo và quy hoạch động.
- [ ] Cài đặt được TD(0) dạng bảng để đánh giá một chính sách.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Phương pháp Monte Carlo](../01-monte-carlo/05-on-tap-phuong-phap-monte-carlo.md).

Hai khái niệm cần nhớ:

- **Return** (lợi tức) $G_t$: tổng phần thưởng có chiết khấu từ sau thời điểm $t$, với $G_t = R_{t+1} + \gamma G_{t+1}$.
- **Hàm giá trị trạng thái**: $v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$, tức lợi tức kỳ vọng khi bắt đầu ở $s$ và làm theo chính sách $\pi$.

Ký hiệu $v_\pi$ là giá trị đúng, còn $V$ là bảng ước lượng mà thuật toán đang học.

## 4. Thử đoán trước

1. Bạn dự đoán đi làm mất 30 phút. Mới đi nửa đường đã gặp tắc nặng. Bạn có cần đến nơi rồi mới sửa dự đoán không?
2. Nếu không biết xác suất chuyển trạng thái của môi trường, bạn còn ước lượng được giá trị trạng thái không?
3. Dùng một ước lượng chưa chính xác để sửa một ước lượng khác thì có thể tốt dần lên không?

## 5. Kiến thức cốt lõi

### 5.1. Học dự đoán

**Prediction learning** (học dự đoán) là cố gắng đoán điều gì sẽ xảy ra tiếp theo. Nó gồm ba việc:

1. Đưa ra dự đoán, tức một giả thuyết về tương lai.
2. Chờ đợi và quan sát điều thực sự xảy ra.
3. Học từ chênh lệch giữa dự đoán và thực tế.

Cách học này không cần tập huấn luyện chuẩn bị sẵn và không cần người giám sát. Trong học có giám sát, có người hoặc bộ dữ liệu cung cấp câu trả lời đúng cho từng mẫu. Trong học dự đoán, câu trả lời đến từ chính diễn biến sau đó, và người học tự phát hiện chỗ sai để cải thiện. Vì vậy nó mang nét của cả hai phía: có mục tiêu để so sánh như học có giám sát, nhưng không cần ai gán nhãn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu gọi học dự đoán là "học có giám sát không giám sát". Cách nói chính xác hơn: đây là học có mục tiêu lấy từ chính dữ liệu trải nghiệm, gần với ý tưởng tự giám sát, không cần người gán nhãn.

### 5.2. Ý tưởng của TD: học dự đoán từ một dự đoán khác

TD không đợi kết quả cuối cùng. Sau một bước, nó đã có thêm thông tin: phần thưởng vừa nhận và trạng thái mới. Nó dùng "phần thưởng cộng dự đoán mới" để sửa dự đoán cũ.

TD mượn một ý từ mỗi phương pháp đã biết:

- Giống **Monte Carlo** (MC): học trực tiếp từ kinh nghiệm thô, không cần mô hình về động lực của môi trường.
- Giống **Dynamic Programming** (DP, quy hoạch động): dùng **bootstrap**, nghĩa là cập nhật một ước lượng dựa một phần trên các ước lượng khác đã học.

### 5.3. Từ Monte Carlo đến công thức TD(0)

Cập nhật Monte Carlo với bước học cố định $\alpha$, thường dùng khi môi trường **nonstationary** (không ổn định, thay đổi theo thời gian):

$$V(S_t) \leftarrow V(S_t) + \alpha \left[ G_t - V(S_t) \right]$$

Ở đây $G_t$ là lợi tức thật quan sát được sau thời điểm $t$, và $\alpha$ là tham số kích thước bước cố định. Vấn đề: chỉ khi episode kết thúc mới biết $G_t$.

Để bỏ sự chờ đợi này, ta tách lợi tức thành hai phần:

$$v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s] = \mathbb{E}_\pi[R_{t+1} + \gamma G_{t+1} \mid S_t = s]$$

$$v_\pi(s) = \mathbb{E}_\pi[R_{t+1} + \gamma v_\pi(S_{t+1}) \mid S_t = s]$$

Đây là phương trình Bellman. TD lấy một mẫu thật của $R_{t+1}$ và $S_{t+1}$ thay cho kỳ vọng, rồi lấy ước lượng $V$ thay cho $v_\pi$ chưa biết:

$$G_t \approx R_{t+1} + \gamma V(S_{t+1})$$

Thay vào công thức Monte Carlo, ta được cập nhật **TD(0)**, còn gọi là TD một bước:

$$V(S_t) \leftarrow V(S_t) + \alpha \left[ R_{t+1} + \gamma V(S_{t+1}) - V(S_t) \right]$$

Biểu thức $R_{t+1} + \gamma V(S_{t+1})$ là **TD target** (mục tiêu TD). Phần trong ngoặc vuông là **TD error** (sai số TD), tức chênh lệch giữa hai dự đoán ở hai thời điểm liên tiếp:

$$\delta_t = R_{t+1} + \gamma V(S_{t+1}) - V(S_t)$$

Sai số dương nghĩa là mọi chuyện tốt hơn dự đoán, nên tăng $V(S_t)$. Sai số âm thì giảm. Sai số này đóng vai trò như lỗi trong học có giám sát: khi $V$ là một mạng nơ-ron, nó được lan truyền ngược để chỉnh trọng số.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu viết $v_\pi(s) = R_{t+1} + \gamma v_\pi(S_{t+1})$ và một dạng trung gian đặt $R_{t+1}$ ngoài kỳ vọng. Vì phần thưởng và trạng thái kế tiếp đều ngẫu nhiên, kỳ vọng phải bao cả hai số hạng như công thức ở trên.

### 5.4. Thuật toán TD(0) đánh giá chính sách

**TD prediction** (dự đoán bằng TD) ước lượng $v_\pi$ cho một chính sách cho trước, dùng thông tin của bước hiện tại và bước kế tiếp.

```text
Đầu vào: chính sách π cần đánh giá
Tham số: bước học α thuộc (0, 1], hệ số chiết khấu γ thuộc [0, 1]
Khởi tạo V(s) tùy ý với mọi s thuộc S+, riêng V(kết thúc) = 0
Lặp cho mỗi episode:
    Khởi tạo S
    Lặp cho mỗi bước của episode:
        A ← hành động do π chọn tại S
        Thực hiện A, quan sát R và S'
        V(S) ← V(S) + α [R + γ V(S') − V(S)]
        S ← S'
    cho đến khi S là trạng thái kết thúc
```

```mermaid
flowchart TD
    A["Khởi tạo bảng V"] --> B["Bắt đầu episode tại S"]
    B --> C["Chọn hành động theo chính sách"]
    C --> D["Quan sát R và S mới"]
    D --> E["Tính sai số TD"]
    E --> F["Cập nhật V của S cũ"]
    F --> G["Chuyển sang S mới"]
    G --> H{"Đã kết thúc"}
    H -->|"Chưa"| C
    H -->|"Rồi"| B
```

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mã giả trong tài liệu viết $V(S) \leftarrow V(S) + \alpha [R + V(S') - V(S)]$, thiếu $\gamma$. Dạng đó chỉ đúng khi $\gamma = 1$. Công thức tổng quát là $R + \gamma V(S')$.

### 5.5. So sánh TD, Monte Carlo và quy hoạch động

| Tiêu chí | Quy hoạch động | Monte Carlo | TD(0) |
|---|---|---|---|
| Cần mô hình môi trường | Có | Không | Không |
| Học từ kinh nghiệm mẫu | Không | Có | Có |
| Bootstrap | Có | Không | Có |
| Thời điểm cập nhật | Khi quét qua trạng thái | Cuối episode | Sau mỗi bước |
| Mục tiêu cập nhật | Kỳ vọng tính từ mô hình | $G_t$ | $R_{t+1} + \gamma V(S_{t+1})$ |

Dự đoán bằng TD và bằng Monte Carlo có hai điểm chung: đều dùng kinh nghiệm để giải bài toán dự đoán, và đều cập nhật $V(S_t)$ cho các trạng thái không kết thúc $S_t$ xuất hiện trong kinh nghiệm đó. Khác biệt nằm ở lúc cập nhật và mục tiêu cập nhật. MC phải đợi cuối episode để biết lượng cần thêm vào $V(S_t)$. TD chỉ đợi đến thời điểm $t+1$, lập ngay mục tiêu từ $R_{t+1}$ và $V(S_{t+1})$ rồi cập nhật.

## 6. Giải thích chi tiết

### 6.1. Lợi thế của TD

So với quy hoạch động, TD không cần biết trước xác suất chuyển trạng thái và phần thưởng. Nó học thẳng từ các tương tác thật.

So với Monte Carlo, TD có các lợi thế sau:

- Cập nhật ở mỗi bước, học được ngay trong lúc đang chạy. Điều này quan trọng khi episode rất dài hoặc nhiệm vụ không có điểm kết thúc.
- Dùng ước lượng hiện có của trạng thái kế tiếp, không cần giữ cả chuỗi phần thưởng.
- Dự đoán được cải thiện liên tục theo thời gian.
- Trong thực tế thường hội tụ nhanh hơn, nên đạt sai số thấp với ít dữ liệu hơn.

Với một chính sách cố định và biểu diễn dạng bảng, TD(0) hội tụ về $v_\pi$ khi mọi trạng thái được thăm đủ nhiều và bước học giảm theo lịch phù hợp. Nếu $\alpha$ là hằng số đủ nhỏ, ước lượng hội tụ theo trung bình và vẫn dao động quanh giá trị đúng.

> [!NOTE] Ghi chú
> "TD hội tụ nhanh hơn Monte Carlo" là nhận xét thực nghiệm thường thấy trên các bài toán ngẫu nhiên, chưa phải định lý đúng cho mọi trường hợp. Tốc độ còn phụ thuộc $\alpha$, giá trị khởi tạo và cấu trúc bài toán.

> [!WARNING] Cảnh báo
> Bootstrap nghĩa là mục tiêu TD chứa $V(S_{t+1})$, vốn có thể đang sai. Mục tiêu vì thế bị chệch trong giai đoạn đầu. Đổi lại, nó thường ít dao động hơn $G_t$, do chỉ chứa ngẫu nhiên của một bước.

### 6.2. Vì sao cần phương pháp riêng cho dự đoán nhiều bước

TD chỉ khác biệt trong các bài toán **multi-step prediction** (dự đoán nhiều bước): sự kiện cần đoán xảy ra sau nhiều bước, và mỗi bước lại lộ thêm thông tin. Nếu kết quả có ngay ở bước kế tiếp thì học có giám sát thông thường là đủ. Một số ví dụ dự đoán nhiều bước:

- Kết quả một ván cờ vua hoặc cờ tướng.
- Chỉ số chứng khoán vào cuối năm hoặc trong 6 tháng tới.
- Ai sẽ là tổng thống tiếp theo.
- Nước Mỹ có thể xảy ra chiến tranh với nước nào tiếp theo.
- Tín hiệu cảm giác sẽ quan sát được sau khoảng 10 bước, hoặc khi một sự kiện khác xảy ra.
- Phần thưởng tích lũy có điều kiện, phụ thuộc vào cách hành xử được chọn.

Có hai lối đi tắt nghe hợp lý nhưng đều có vấn đề.

**Lối thứ nhất: học dự đoán một bước rồi lặp lại nhiều lần.** Đây là "cái bẫy một bước". Về lý thuyết, có mô hình một bước đúng tuyệt đối thì suy ra được tương lai xa. Thực tế, bạn phải dự đoán từng trạng thái và quan sát ở từng bước. Số nhánh tương lai tăng theo cấp số nhân, còn sai số nhỏ cộng dồn thành sai số lớn. Cái bẫy này hay gặp khi làm việc với **POMDP** (quá trình quyết định Markov quan sát một phần), phương pháp Bayes và lý thuyết điều khiển.

**Lối thứ hai: đợi có kết quả rồi học bằng phương pháp giám sát một bước.** Cách này phải lưu mọi dự đoán còn đang chờ, nên bộ nhớ tăng theo khoảng cách dự đoán. Tính toán cũng dồn vào lúc kết quả đến thay vì trải đều theo thời gian.

TD tránh được cả hai: nó học dự đoán dài hạn trực tiếp, và làm một lượng việc nhỏ ở mỗi bước.

> [!TIP] Mẹo
> Để biết TD có ích không, hãy hỏi: "Trước khi có kết quả cuối, mình có nhận thêm thông tin nào khiến dự đoán thay đổi không?" Nếu có, bạn có thể học từ sự thay đổi đó.

### 6.3. TD quan trọng đến đâu

TD là phương pháp học chuyên cho dự đoán, giúp cải thiện dự đoán mỗi khi có thông tin mới. Nó xuất hiện trong nhiều thuật toán và hệ thống: Q-learning, Sarsa, TD($\lambda$), Deep Q-Network, các phương pháp actor-critic, chương trình chơi cờ backgammon TD-Gammon và chương trình chơi cờ đam của Samuel. Chủ yếu chúng dùng TD để dự đoán phần thưởng tương lai, tức học hàm giá trị.

Ý tưởng này không chỉ áp dụng cho phần thưởng. Bạn có thể dự đoán bất kỳ tín hiệu nào theo cùng cách. Sai số TD cũng được dùng để mô tả hoạt động của hệ thống thưởng trong não, đặc biệt là tín hiệu dopamine.

Có một quan điểm mạnh hơn: TD là một trong những công cụ chủ chốt của AI thế kỷ này, có thể là kiểu học duy nhất mở rộng được, và là chìa khóa cho cảm nhận cũng như mô hình thế giới, nhờ nhanh và tiết kiệm dữ liệu. Hãy xem đây là định hướng nghiên cứu đáng chú ý, chưa phải điều đã được chứng minh.

## 7. Ví dụ minh họa

Ví dụ minh họa: một người giao hàng dự đoán thời gian còn lại của chuyến đi. Lộ trình là Kho → Cầu → Ngõ → Đích. Phần thưởng mỗi chặng là số phút đã tốn, lấy dấu âm. Chọn $\gamma = 1$, $\alpha = 0{,}5$.

Ước lượng ban đầu: $V(\text{Kho}) = -30$, $V(\text{Cầu}) = -20$, $V(\text{Ngõ}) = -5$, $V(\text{Đích}) = 0$. Trong chuyến này, ba chặng lần lượt mất 10, 25 và 5 phút.

**Bước 1, đến Cầu.** $\delta = -10 + (-20) - (-30) = 0$. Thực tế khớp dự đoán, nên $V(\text{Kho})$ giữ nguyên $-30$.

**Bước 2, đến Ngõ.** $\delta = -25 + (-5) - (-20) = -10$. Chặng này lâu hơn dự tính, nên $V(\text{Cầu}) = -20 + 0{,}5 \times (-10) = -25$. Cập nhật xảy ra ngay, khi hàng chưa đến đích.

**Bước 3, đến Đích.** $\delta = -5 + 0 - (-5) = 0$, nên $V(\text{Ngõ})$ giữ nguyên.

So với Monte Carlo, sau khi đến đích ta có lợi tức $-40$ từ Kho, $-30$ từ Cầu và $-5$ từ Ngõ.

| Trạng thái | Ban đầu | TD(0) sau chuyến 1 | Monte Carlo sau chuyến 1 |
|---|---|---|---|
| Kho | $-30$ | $-30$ | $-35$ |
| Cầu | $-20$ | $-25$ | $-25$ |
| Ngõ | $-5$ | $-5$ | $-5$ |

Vì sao TD chưa sửa $V(\text{Kho})$? Lúc rời Kho, nó chỉ nhìn một bước, và khi đó $V(\text{Cầu})$ vẫn là $-20$. Nếu chuyến thứ hai diễn ra y hệt, sai số tại Kho là $-10 + (-25) - (-30) = -5$, nên $V(\text{Kho}) = -32{,}5$. Thông tin về chỗ chậm đang lan ngược dần về đầu lộ trình. Các số trên đều là tính tay. Bảng này chỉ cho thấy hai cách cập nhật khác nhau thế nào, chưa đủ để kết luận cách nào chính xác hơn.

## 8. Thực hành

**Đề bài.** Một chính sách tạo ra episode A → B → Kết thúc. Phần thưởng khi đi từ A sang B là 1, từ B đến kết thúc là 10. Cho $V(A) = 2$, $V(B) = 4$, $\gamma = 0{,}9$, $\alpha = 0{,}1$.

1. Tính $V(A)$, $V(B)$ sau một episode bằng TD(0), cập nhật ngay ở từng bước.
2. Tính lại bằng Monte Carlo với bước học cố định, từ cùng giá trị ban đầu.
3. Cài đặt TD(0) cho bài toán **random walk** (đi ngẫu nhiên): 5 trạng thái đánh số 1 đến 5, bắt đầu ở 3, mỗi bước sang trái hoặc phải với xác suất bằng nhau. Số 0 và 6 là trạng thái kết thúc. Chỉ khi đến 6 mới nhận thưởng 1. Chọn $\gamma = 1$.

- [ ] Viết được sai số TD cho từng bước.
- [ ] Tính được lợi tức $G_t$ của A và B.
- [ ] Giữ giá trị trạng thái kết thúc bằng 0.
- [ ] Cập nhật $V$ ngay trong vòng lặp bước.
- [ ] So kết quả chạy với giá trị đúng $v_\pi(s) = s/6$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** Tại A: $\delta = 1 + 0{,}9 \times 4 - 2 = 2{,}6$, nên $V(A) = 2{,}26$. Tại B: $\delta = 10 + 0 - 4 = 6$, nên $V(B) = 4{,}6$.

**Câu 2.** $G_B = 10$ và $G_A = 1 + 0{,}9 \times 10 = 10$. Vậy $V(A) = 2 + 0{,}1 \times 8 = 2{,}8$ và $V(B) = 4 + 0{,}1 \times 6 = 4{,}6$.

**Câu 3.**

```python
import random

def td0_random_walk(episodes=1000, alpha=0.05, gamma=1.0, seed=0):
    rng = random.Random(seed)
    V = [0.0] + [0.5] * 5 + [0.0]  # hai đầu là trạng thái kết thúc

    for _ in range(episodes):
        s = 3
        while s not in (0, 6):
            s_next = s + rng.choice([-1, 1])
            r = 1.0 if s_next == 6 else 0.0
            delta = r + gamma * V[s_next] - V[s]
            V[s] += alpha * delta
            s = s_next
    return V[1:6]

estimate = td0_random_walk()
true_values = [s / 6 for s in range(1, 6)]
for est, true in zip(estimate, true_values):
    print(round(est, 3), round(true, 3))
```

Do $\alpha$ là hằng số, ước lượng sẽ dao động quanh giá trị đúng chứ không khớp tuyệt đối.

</details>

## 9. Những lỗi thường gặp

- **Nhầm TD target với sai số TD** — mục tiêu là $R_{t+1} + \gamma V(S_{t+1})$. Sai số là mục tiêu trừ đi $V(S_t)$.
- **Nhầm trạng thái được cập nhật** — tại bước $t \to t+1$, ta sửa $V(S_t)$, còn $V(S_{t+1})$ chỉ được đọc để lập mục tiêu.
- **Nhầm trạng thái kết thúc với trạng thái thường** — $V$ của trạng thái kết thúc luôn bằng 0. Khởi tạo nó khác 0 làm lệch mọi mục tiêu dẫn vào đó.
- **Nhầm không cần mô hình với không cần tương tác** — TD không cần biết xác suất chuyển trạng thái, nhưng vẫn cần dữ liệu trải nghiệm sinh ra từ môi trường.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. "Học một dự đoán từ một dự đoán khác" nghĩa là gì? Cho một ví dụ trong đời sống của bạn.
2. TD lấy gì từ Monte Carlo và lấy gì từ quy hoạch động?
3. Sai số TD dương, âm và bằng 0 nói lên điều gì?
4. Vì sao mô phỏng từng bước hoặc đợi đến cuối đều bất tiện khi dự đoán xa?

## 11. Câu hỏi ôn tập

### Câu 1

Trong TD(0), mục tiêu dùng để cập nhật $V(S_t)$ là gì?

A. Toàn bộ lợi tức $G_t$ quan sát được khi episode kết thúc  
B. Phần thưởng $R_{t+1}$ cộng $\gamma V(S_{t+1})$  
C. Trung bình của mọi lợi tức đã từng quan sát tại trạng thái $S_t$  
D. Kỳ vọng trên mọi trạng thái kế tiếp, tính từ mô hình môi trường  

**Đáp án:** B. **Giải thích:** TD(0) lập mục tiêu từ một phần thưởng thật và ước lượng của trạng thái kế tiếp. A là mục tiêu của Monte Carlo. C là cách lấy trung bình mẫu trong Monte Carlo. D là cập nhật của quy hoạch động.

### Câu 2

Đặc điểm nào TD(0) có chung với quy hoạch động nhưng không có ở Monte Carlo?

A. Học được từ các chuỗi trải nghiệm lấy mẫu từ môi trường  
B. Đòi hỏi biết đầy đủ xác suất chuyển trạng thái của môi trường  
C. Cập nhật một ước lượng dựa trên các ước lượng khác  
D. Chỉ thay đổi giá trị sau khi một episode đã kết thúc hoàn toàn  

**Đáp án:** C. **Giải thích:** Đó là bootstrap, có ở cả TD và quy hoạch động. A là điểm chung của TD và Monte Carlo. B chỉ đúng với quy hoạch động. D mô tả Monte Carlo.

### Câu 3

Phát biểu nào đúng về điểm chung của dự đoán bằng TD(0) và bằng Monte Carlo? (chọn nhiều)

A. Cả hai đều dùng kinh nghiệm để ước lượng giá trị của một chính sách  
B. Cả hai đều phải đợi episode kết thúc rồi mới sửa được giá trị  
C. Cả hai đều cập nhật các trạng thái không kết thúc đã xuất hiện trong kinh nghiệm  
D. Cả hai đều dùng ước lượng của trạng thái kế tiếp để lập mục tiêu  

**Đáp án:** A, C. **Giải thích:** Hai phương pháp đều học từ kinh nghiệm và sửa giá trị của các trạng thái không kết thúc đã gặp. B chỉ đúng với Monte Carlo. D chỉ đúng với TD.

### Câu 4

Đúng hay sai: TD(0) phải biết xác suất chuyển trạng thái của môi trường thì mới tính được mục tiêu cập nhật.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** TD(0) dùng phần thưởng và trạng thái kế tiếp thực sự quan sát được, nên không cần mô hình xác suất. Yêu cầu biết mô hình là của quy hoạch động.

### Câu 5

Cho $V(s) = 5$, $V(s') = 8$, phần thưởng $r = 2$, $\gamma = 0{,}5$ và $\alpha = 0{,}1$. Sau khi chuyển từ $s$ sang $s'$, giá trị mới của $V(s)$ theo TD(0) là bao nhiêu?

A. 6,0  
B. 5,5  
C. 4,9  
D. 5,1  

**Đáp án:** D. **Giải thích:** Mục tiêu là $2 + 0{,}5 \times 8 = 6$, sai số là $6 - 5 = 1$, giá trị mới là $5 + 0{,}1 \times 1 = 5{,}1$. A là mục tiêu TD chứ chưa phải giá trị mới. B ứng với bước học 0,5. C là kết quả khi đổi dấu sai số.

### Câu 6

Giả sử một nhóm muốn dự đoán từ rất sớm liệu một đơn hàng có giao trễ không. Họ định học mô hình dự đoán trạng thái sau một phút, rồi lặp nó hàng trăm lần. Rủi ro chính là gì?

A. Sai số nhỏ cộng dồn qua các bước và số nhánh tương lai tăng rất nhanh  
B. Mô hình một phút không thể huấn luyện được nếu thiếu người giám sát gán nhãn cho từng phút  
C. Phép lặp buộc nhóm phải đợi đơn hàng giao xong mới đưa ra được dự đoán đầu tiên  
D. Dự đoán lặp chỉ dùng được khi phần thưởng của mọi bước đều bằng không  

**Đáp án:** A. **Giải thích:** Đây là cái bẫy một bước: sai số tích lũy và chi phí mô phỏng phình to. B sai vì phút kế tiếp tự cung cấp câu trả lời. C sai vì mô phỏng cho ra dự đoán trước khi có kết quả. D không có cơ sở.

### Câu 7

Vì sao TD phù hợp hơn Monte Carlo với một nhiệm vụ chạy liên tục, không có trạng thái kết thúc?

**Đáp án:** Monte Carlo cần episode kết thúc để tính lợi tức, trong khi TD chỉ cần phần thưởng và trạng thái của bước kế tiếp nên vẫn cập nhật được ngay trong lúc nhiệm vụ đang chạy.

### Câu 8

Phương án đợi có kết quả cuối rồi mới học từng cặp dự đoán và kết quả gặp khó khăn gì khi khoảng cách dự đoán rất dài?

A. Không còn câu trả lời đúng để so sánh với các dự đoán đã đưa ra trước đó  
B. Mọi sai số dự đoán đều bằng 0 vì kết quả cuối giống nhau ở tất cả các bước  
C. Bộ nhớ tăng theo khoảng cách dự đoán và tính toán không trải đều theo thời gian  
D. Phương pháp tự biến thành quy hoạch động nên cần mô hình đầy đủ của môi trường  

**Đáp án:** C. **Giải thích:** Phải giữ mọi dự đoán đang chờ, rồi xử lý dồn khi kết quả đến. A sai vì kết quả cuối chính là câu trả lời để so sánh. B sai vì các dự đoán khác nhau cho sai số khác nhau. D sai vì việc chờ đợi không tạo ra nhu cầu về mô hình.

## 12. Tóm tắt kiến thức

- TD là cách học dự đoán từ một dự đoán khác, dành cho bài toán nhiều bước.
- TD(0) cập nhật $V(S_t)$ theo sai số $\delta_t = R_{t+1} + \gamma V(S_{t+1}) - V(S_t)$.
- Giống Monte Carlo, TD không cần mô hình. Giống quy hoạch động, TD dùng bootstrap.
- TD cập nhật sau mỗi bước, còn Monte Carlo đợi hết episode.
- Trong thực tế TD thường học nhanh hơn Monte Carlo, nhưng mục tiêu của nó bị chệch khi $V$ còn sai.
- Lặp mô hình một bước hoặc đợi đến cuối đều kém hiệu quả khi dự đoán xa.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu, phần giới thiệu học sai khác thời gian.
- Nên đọc thêm: Reinforcement Learning: An Introduction của Sutton và Barto, chương Temporal-Difference Learning; các khái niệm TD($\lambda$), batch TD(0), phương trình Bellman, TD-Gammon.

## 14. Bài học tiếp theo

Bài tiếp theo: [Sarsa: điều khiển on-policy](./02-sarsa-dieu-khien-on-policy.md). Bạn sẽ đưa cách cập nhật TD sang giá trị hành động để agent không chỉ đánh giá mà còn cải thiện chính sách.
