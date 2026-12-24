---
id: "rl1--11"
title: "Chính sách và hàm giá trị tối ưu"
description: "Sau bài này, bạn so sánh được các chính sách, viết được liên hệ giữa v* và q*, và rút ra chính sách tối ưu từ hàm giá trị tối ưu."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "optimal-policy", "value-function", "bellman-optimality"]
objectives:
  - "So sánh hai chính sách dựa trên hàm giá trị trạng thái của chúng"
  - "Giải thích ý nghĩa của chính sách tối ưu, v* và q*"
  - "Vận dụng liên hệ giữa v* và q* để tính giá trị tối ưu và chọn hành động"
  - "Giải thích vì sao tác nhân thực tế thường chỉ học được chính sách xấp xỉ"
prerequisites:
  - "Bài trước: Phương trình Bellman"
assessment: true
---

# Chính sách và hàm giá trị tối ưu

> [!SUMMARY] Tóm tắt nhanh
> Bài này trả lời câu hỏi "chính sách nào là tốt nhất" bằng chính sách tối ưu $\pi_*$ và hai hàm giá trị $v_*$, $q_*$. Đây là đích đến mà các thuật toán học tăng cường hướng tới.

## 1. Tổng quan

Hàm giá trị cho biết một chính sách tốt đến đâu. Phương trình Bellman cho cách tính giá trị đó qua giá trị của các trạng thái kế tiếp. Nhưng mục tiêu khi giải một **MDP** (quá trình quyết định Markov) không chỉ là chấm điểm một chính sách có sẵn. Ta muốn tìm một chính sách mang lại nhiều phần thưởng nhất về lâu dài. Bài này định nghĩa chính xác "tốt nhất" nghĩa là gì, trước khi khóa học chuyển sang các phương pháp quy hoạch động để tìm ra nó.

## 2. Mục tiêu học tập

- [ ] So sánh hai chính sách dựa trên hàm giá trị trạng thái của chúng.
- [ ] Giải thích ý nghĩa của chính sách tối ưu, $v_*$ và $q_*$.
- [ ] Vận dụng liên hệ giữa $v_*$ và $q_*$ để tính giá trị tối ưu và chọn hành động.
- [ ] Giải thích vì sao tác nhân thực tế thường chỉ học được chính sách xấp xỉ.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước [Phương trình Bellman](./02-phuong-trinh-bellman.md). Hai khái niệm cần nhớ:

- **Hàm giá trị trạng thái** $v_\pi(s)$: lợi tức kỳ vọng khi bắt đầu ở trạng thái $s$ rồi hành động theo chính sách $\pi$.
- **Hàm giá trị hành động** $q_\pi(s,a)$: lợi tức kỳ vọng khi ở $s$, chọn hành động $a$, sau đó mới theo $\pi$.

Lợi tức $G_t$ là tổng phần thưởng về sau, có chiết khấu bởi hệ số $\gamma$.

## 4. Thử đoán trước

1. Chính sách A tốt hơn B ở trạng thái này nhưng kém hơn ở trạng thái khác. Bạn có kết luận được cái nào tốt hơn không?
2. Luôn chọn hành động có phần thưởng ngay lập tức lớn nhất có phải là tối ưu không?
3. Nếu đã biết chính xác giá trị tốt nhất của từng cặp trạng thái và hành động, bạn sẽ chọn hành động thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Khi nào một chính sách tốt hơn chính sách khác

Chính sách $\pi$ được coi là tốt hơn hoặc bằng $\pi'$ khi lợi tức kỳ vọng của $\pi$ lớn hơn hoặc bằng của $\pi'$ ở **mọi** trạng thái:

$$\pi \ge \pi' \iff v_\pi(s) \ge v_{\pi'}(s) \text{ với mọi } s$$

Điều kiện "mọi trạng thái" rất chặt. Ví dụ minh họa với hai trạng thái X và Y:

| Chính sách | Giá trị ở X | Giá trị ở Y |
|---|---|---|
| $\pi_1$ | 5 | 1 |
| $\pi_2$ | 2 | 4 |
| $\pi_3$ | 6 | 4 |

$\pi_1$ hơn $\pi_2$ ở X nhưng thua ở Y, nên theo định nghĩa trên ta không xếp hạng được hai chính sách này. Còn $\pi_3$ lớn hơn hoặc bằng cả hai ở mọi trạng thái, nên $\pi_3 \ge \pi_1$ và $\pi_3 \ge \pi_2$.

### 5.2. Chính sách tối ưu

**Optimal policy** (chính sách tối ưu), ký hiệu $\pi_*$, là chính sách tốt hơn hoặc bằng mọi chính sách khác. Nó mang lại giá trị tốt nhất ở mọi trạng thái, và không chính sách nào vượt qua được nó ở bất kỳ trạng thái nào.

Với MDP hữu hạn, **luôn tồn tại ít nhất một chính sách tối ưu**. Tìm được một chính sách như vậy, tức là đạt nhiều phần thưởng nhất trong thời gian dài, chính là mục tiêu của việc giải MDP.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Sự tồn tại của chính sách tối ưu được tài liệu gọi là "tiên đề". Thực ra đây là một định lý chứng minh được, và cần điều kiện, chẳng hạn MDP có hữu hạn trạng thái và hành động, với lợi tức được xác định.

Vì sao có thể tốt nhất ở mọi trạng thái cùng lúc? Hãy lấy $\pi_1$ và $\pi_2$, mỗi cái giỏi ở một nơi. Ta ghép một chính sách mới: ở mỗi trạng thái, hành xử theo chính sách đang có giá trị cao hơn tại đó. Chính sách ghép này không kém cả $\pi_1$ lẫn $\pi_2$ ở bất kỳ trạng thái nào. Lặp lại ý tưởng đó, các điểm mạnh được gom dần vào một chính sách.

### 5.3. Hàm giá trị tối ưu

**Optimal state-value function** (hàm giá trị trạng thái tối ưu) là giá trị lớn nhất có thể đạt được ở mỗi trạng thái, xét trên mọi chính sách:

$$v_*(s) = \max_\pi v_\pi(s) \quad \text{với mọi } s$$

**Optimal action-value function** (hàm giá trị hành động tối ưu) là giá trị lớn nhất có thể đạt được cho từng cặp trạng thái và hành động:

$$q_*(s,a) = \max_\pi q_\pi(s,a) \quad \text{với mọi } s, a$$

Nói cách khác, $q_*(s,a)$ trả lời: "Nếu lúc này làm $a$, rồi từ đó về sau hành động tốt nhất có thể, thì kỳ vọng thu được bao nhiêu?". Hành động $a$ đầu tiên có thể là một lựa chọn dở.

Mọi chính sách tối ưu đều có chung $v_*$ và $q_*$.

### 5.4. Liên hệ giữa v* và q*

Hai hàm này tính được qua nhau.

**Từ $q_*$ ra $v_*$:** giá trị tốt nhất của trạng thái bằng giá trị của hành động tốt nhất tại đó.

$$v_*(s) = \max_a q_*(s,a)$$

**Từ $v_*$ ra $q_*$:** lấy kỳ vọng của phần thưởng ngay, cộng giá trị tối ưu đã chiết khấu của trạng thái kế tiếp.

$$q_*(s,a) = \sum_{s',r} p(s',r \mid s,a)\,\big[r + \gamma v_*(s')\big]$$

Thay công thức này vào công thức kia, ta được hai **Bellman optimality equations** (phương trình Bellman tối ưu):

$$v_*(s) = \max_a \sum_{s',r} p(s',r \mid s,a)\,\big[r + \gamma v_*(s')\big]$$

$$q_*(s,a) = \sum_{s',r} p(s',r \mid s,a)\,\big[r + \gamma \max_{a'} q_*(s',a')\big]$$

```mermaid
flowchart LR
    A["v* của trạng thái s"] -->|"lấy max theo hành động"| B["q* của cặp s, a"]
    B -->|"kỳ vọng theo môi trường"| C["phần thưởng r và trạng thái kế s'"]
    C -->|"cộng r với gamma nhân"| D["v* của trạng thái s'"]
```

Sơ đồ đọc từ trái sang phải theo chiều khai triển: muốn biết giá trị ở $s$, ta xét các hành động, rồi các kết quả môi trường có thể trả về, rồi giá trị ở trạng thái kế.

## 6. Giải thích chi tiết

### Toán tử max làm nên khác biệt

Phương trình Bellman cho một chính sách cố định lấy **trung bình** theo xác suất chọn hành động $\pi(a \mid s)$. Phương trình tối ưu thay phép trung bình đó bằng **max**.

| Đặc điểm | $v_\pi$ | $v_*$ |
|---|---|---|
| Câu hỏi trả lời | Chính sách $\pi$ tốt đến đâu | Tốt nhất có thể đạt là bao nhiêu |
| Cách gộp các hành động | Trung bình theo $\pi(a \mid s)$ | Lấy giá trị lớn nhất |
| Cần biết chính sách trước | Có | Không |
| Dạng hệ phương trình | Tuyến tính | Phi tuyến do có max |

Với $n$ trạng thái, $v_\pi$ là nghiệm của $n$ phương trình tuyến tính. Với $v_*$, phép max khiến ta không giải trực tiếp được bằng đại số tuyến tính, và thường phải dùng phương pháp lặp.

### Từ giá trị tối ưu đến hành động

Khi đã có $q_*$, việc chọn hành động rất đơn giản: ở mỗi trạng thái, chọn hành động có $q_*$ lớn nhất.

$$\pi_*(s) \in \arg\max_a q_*(s,a)$$

Nếu chỉ có $v_*$, bạn phải nhìn trước một bước: tính $r + \gamma v_*(s')$ theo kỳ vọng cho từng hành động. Việc này cần biết $p(s',r \mid s,a)$, tức là **mô hình** của môi trường.

> [!TIP] Mẹo ghi nhớ
> Có $q_*$ thì chỉ cần so sánh các con số. Có $v_*$ thì còn cần mô hình để biết mỗi hành động dẫn tới đâu.

Chọn tham lam theo $q_*$ không phải là thiển cận. Con số $q_*(s,a)$ đã gói sẵn toàn bộ phần thưởng dài hạn phía sau.

> [!WARNING] Cảnh báo về tính duy nhất
> $v_*$ và $q_*$ là duy nhất, nhưng $\pi_*$ có thể không duy nhất. Nếu hai hành động cùng đạt giá trị lớn nhất, chọn cái nào, hoặc chia xác suất giữa chúng, đều tối ưu.

### Vì sao tối ưu thường ngoài tầm với

Một tác nhân học được chính sách tối ưu sẽ rất thành công và ra quyết định hiệu quả nhất có thể. Trong thực tế, điều này rất khó đạt vì:

- **Chi phí tính toán cực kỳ cao:** phải tính trên rất nhiều trạng thái và hành động.
- **Thời gian:** xử lý để tìm ra chính sách tối ưu có thể rất lâu.
- **Lưu trữ:** cần giữ nhiều thông tin và dữ liệu về trạng thái.
- **Thiếu mô hình hoàn chỉnh:** khó xây dựng mô hình chính xác cho mọi tình huống.

Ví dụ minh họa: một bài toán nhỏ có 20 trạng thái, mỗi trạng thái 4 hành động, đã có $4^{20}$ chính sách tất định, khoảng 1,1 nghìn tỷ (tính tay). Duyệt từng chính sách là cách làm không khả thi.

### Chính sách xấp xỉ

Vì vậy tác nhân thường học một **approximate policy** (chính sách xấp xỉ), tức chính sách đủ tốt thay vì tốt tuyệt đối. Cách làm hợp lý là phân bổ công sức không đều:

- Tập trung học quyết định tốt cho các trạng thái **thường gặp** trong quá trình học.
- Đầu tư ít cho các trạng thái **hiếm gặp**, để giảm chi phí.

Giả sử một robot giao hàng hầu như ngày nào cũng đi qua hành lang chính, nhưng rất hiếm khi vào nhà kho. Nó nên dành phần lớn dữ liệu và bộ nhớ để đi thật tốt ở hành lang. Quyết định trong kho có thể chưa tối ưu mà hiệu quả chung vẫn cao.

> [!NOTE] Giới hạn của xấp xỉ
> Ít gặp không có nghĩa là không quan trọng. Nếu một trạng thái hiếm đi kèm hậu quả nặng, chẳng hạn va chạm gây hỏng robot, người thiết kế cần xử lý riêng.

## 7. Ví dụ minh họa

**Ví dụ minh họa:** có hai trạng thái X và Y. Ở mỗi trạng thái, tác nhân chọn "ở lại" hoặc "chuyển". Chuyển trạng thái là tất định và $\gamma = 0{,}5$.

| Trạng thái | Hành động | Phần thưởng | Trạng thái kế |
|---|---|---|---|
| X | ở lại | 1 | X |
| X | chuyển | 0 | Y |
| Y | ở lại | 3 | Y |
| Y | chuyển | 0 | X |

**Bước 1: chấm điểm mọi chính sách tất định.** Chỉ có $2^2 = 4$ chính sách nên duyệt hết được. Nhận phần thưởng $r$ mãi mãi cho giá trị $r/(1-\gamma)$. Các số dưới đây tính tay.

| Ở X | Ở Y | $v_\pi(X)$ | $v_\pi(Y)$ |
|---|---|---|---|
| ở lại | ở lại | 2 | 6 |
| ở lại | chuyển | 2 | 1 |
| chuyển | ở lại | 3 | 6 |
| chuyển | chuyển | 0 | 0 |

**Bước 2: tìm chính sách tối ưu.** Chính sách "X chuyển, Y ở lại" không thua chính sách nào ở cả hai trạng thái. Vậy nó là $\pi_*$, với $v_*(X) = 3$ và $v_*(Y) = 6$. Ở X, nó bỏ phần thưởng 1 trước mắt để sang Y lấy 3 ở mỗi bước sau.

**Bước 3: tính $q_*$ từ $v_*$.** Áp dụng $q_*(s,a) = r + \gamma v_*(s')$ vì môi trường tất định.

- $q_*(X, \text{ở lại}) = 1 + 0{,}5 \times 3 = 2{,}5$
- $q_*(X, \text{chuyển}) = 0 + 0{,}5 \times 6 = 3$
- $q_*(Y, \text{ở lại}) = 3 + 0{,}5 \times 6 = 6$
- $q_*(Y, \text{chuyển}) = 0 + 0{,}5 \times 3 = 1{,}5$

**Bước 4: kiểm tra.** $\max(2{,}5;\ 3) = 3 = v_*(X)$ và $\max(6;\ 1{,}5) = 6 = v_*(Y)$. Kết quả khớp phương trình Bellman tối ưu.

**Thử đổi $\gamma$.** Với $\gamma = 0{,}2$ thì $v_*(Y) = 3{,}75$. Ở X, chuyển chỉ được $0{,}2 \times 3{,}75 = 0{,}75$, còn ở lại mãi được $1{,}25$. Chính sách tối ưu đổi thành ở lại X, vì tác nhân coi trọng phần thưởng gần hơn.

Đoạn mã sau lặp lại bước 1, đánh giá từng chính sách bằng cách cập nhật giá trị nhiều lần:

```python
import itertools

gamma = 0.5
model = {("X", "stay"): ("X", 1), ("X", "move"): ("Y", 0),
         ("Y", "stay"): ("Y", 3), ("Y", "move"): ("X", 0)}

for ax, ay in itertools.product(["stay", "move"], repeat=2):
    pi = {"X": ax, "Y": ay}
    v = {"X": 0.0, "Y": 0.0}
    for _ in range(100):
        new_v = {}
        for s in v:
            next_s, r = model[(s, pi[s])]
            new_v[s] = r + gamma * v[next_s]
        v = new_v
    print(pi, v)
```

## 8. Thực hành

Xét MDP tất định với $\gamma = 0{,}5$:

| Trạng thái | Hành động | Phần thưởng | Trạng thái kế |
|---|---|---|---|
| P | làm | 2 | P |
| P | đi | 0 | Q |
| Q | làm | 9 | P |
| Q | nghỉ | 3 | Q |

- [ ] Viết phương trình Bellman tối ưu cho $v_*(P)$ và $v_*(Q)$.
- [ ] Tính giá trị của cả 4 chính sách tất định.
- [ ] Chỉ ra $\pi_*$, $v_*(P)$ và $v_*(Q)$.
- [ ] Tính 4 giá trị $q_*$ và kiểm tra $v_*(s) = \max_a q_*(s,a)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Phương trình:**

$$v_*(P) = \max\big(2 + 0{,}5\,v_*(P),\ 0{,}5\,v_*(Q)\big)$$

$$v_*(Q) = \max\big(9 + 0{,}5\,v_*(P),\ 3 + 0{,}5\,v_*(Q)\big)$$

**Giá trị 4 chính sách** (tính tay):

| Ở P | Ở Q | Giá trị ở P | Giá trị ở Q |
|---|---|---|---|
| làm | làm | 4 | 11 |
| làm | nghỉ | 4 | 6 |
| đi | làm | 6 | 12 |
| đi | nghỉ | 3 | 6 |

Với chính sách "đi, làm": $v(Q) = 9 + 0{,}5\,v(P)$ và $v(P) = 0{,}5\,v(Q)$. Suy ra $v(Q) = 9 + 0{,}25\,v(Q)$, nên $v(Q) = 12$ và $v(P) = 6$.

**Kết luận:** $\pi_*$ là đi ở P và làm ở Q, với $v_*(P) = 6$, $v_*(Q) = 12$.

**Giá trị hành động:** $q_*(P, \text{làm}) = 5$, $q_*(P, \text{đi}) = 6$, $q_*(Q, \text{làm}) = 12$, $q_*(Q, \text{nghỉ}) = 9$. Giá trị lớn nhất ở P là 6, ở Q là 12, khớp với $v_*$.

Ở P, hành động "làm" có phần thưởng ngay cao hơn (2 so với 0) nhưng không tối ưu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm "tốt hơn ở một trạng thái" với "chính sách tốt hơn"** — phải không kém ở mọi trạng thái mới kết luận được $\pi \ge \pi'$.
- **Nhầm $v_*$ với $v_\pi$** — $v_\pi$ gắn với một chính sách cụ thể, còn $v_*$ là mức cao nhất xét trên mọi chính sách.
- **Nhầm tham lam theo phần thưởng ngay với tham lam theo $q_*$** — $r$ chỉ tính một bước, $q_*$ tính cả tương lai.
- **Nhầm giá trị tối ưu duy nhất với chính sách tối ưu duy nhất** — nhiều chính sách khác nhau có thể cùng đạt $v_*$.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân câu trả lời cho các gợi ý sau:

1. Vì sao định nghĩa "chính sách tốt hơn" đòi hỏi so sánh ở mọi trạng thái?
2. $v_*(s)$ và $q_*(s,a)$ khác nhau thế nào? Hãy dùng một tình huống đời thường.
3. Khi có $q_*$, bạn chọn hành động ra sao, và vì sao không cần mô hình?
4. Trong một bài toán bạn biết, trạng thái nào đáng dồn công sức học nhất?

## 11. Câu hỏi ôn tập

### Câu 1

Theo cách so sánh chính sách trong MDP, khi nào ta viết được $\pi \ge \pi'$?

A. Khi $v_\pi(s) \ge v_{\pi'}(s)$ ở trạng thái bắt đầu, còn các trạng thái khác không cần xét  
B. Khi $v_\pi(s) \ge v_{\pi'}(s)$ ở mọi trạng thái $s$  
C. Khi trung bình cộng của $v_\pi$ trên các trạng thái lớn hơn trung bình của $v_{\pi'}$  
D. Khi $\pi$ nhận phần thưởng tức thời không nhỏ hơn $\pi'$ ở mọi trạng thái  

**Đáp án:** B. **Giải thích:** Định nghĩa đòi hỏi giá trị không kém ở mọi trạng thái. A chỉ xét một trạng thái. C cho phép bù trừ giữa các trạng thái. D bỏ qua phần thưởng dài hạn.

### Câu 2

Phát biểu nào đúng về một MDP hữu hạn có hệ số chiết khấu nhỏ hơn 1?

A. Chỉ có chính sách tối ưu khi mọi phần thưởng của MDP đều là số dương  
B. Mỗi trạng thái có một chính sách tối ưu riêng và chúng không ghép được với nhau  
C. Luôn có ít nhất một chính sách tốt hơn hoặc bằng mọi chính sách khác  
D. Chính sách tối ưu chỉ tồn tại nếu chuyển trạng thái là tất định  

**Đáp án:** C. **Giải thích:** Với MDP hữu hạn có chiết khấu, luôn tồn tại chính sách tối ưu. A và D đặt thêm điều kiện không cần thiết. B sai vì một chính sách tối ưu đạt giá trị tốt nhất ở mọi trạng thái cùng lúc.

### Câu 3

Tại trạng thái $s$ có ba hành động với $q_*$ lần lượt là 2, 7 và 5. Giá trị $v_*(s)$ bằng bao nhiêu?

A. Khoảng 4,67  
B. 14  
C. 5  
D. 7  

**Đáp án:** D. **Giải thích:** $v_*(s) = \max_a q_*(s,a) = 7$. A là trung bình cộng, B là tổng, C là giá trị của một hành động không tối ưu.

### Câu 4

Những phát biểu nào sau đây đúng? (chọn nhiều)

A. $q_*(s,a)$ giả định sau hành động $a$, tác nhân tiếp tục hành động tối ưu  
B. $v_*(s)$ là trung bình giá trị của $s$ trên mọi chính sách có thể có  
C. Chọn hành động có $q_*$ lớn nhất ở mỗi trạng thái cho một chính sách tối ưu  
D. Muốn chọn hành động tối ưu từ $v_*$ thì không cần biết gì về môi trường  

**Đáp án:** A, C. **Giải thích:** A đúng theo ý nghĩa của $q_*$. C đúng vì $q_*$ đã tính cả lợi tức dài hạn. B sai vì $v_*$ lấy max chứ không lấy trung bình. D sai vì từ $v_*$ cần mô hình để nhìn trước một bước.

### Câu 5

Đúng hay sai: Mọi MDP hữu hạn đều chỉ có đúng một chính sách tối ưu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi hai hành động cùng đạt giá trị lớn nhất ở một trạng thái, có nhiều chính sách tối ưu. Cái duy nhất là hàm giá trị tối ưu.

### Câu 6

Ở trạng thái $s$, hành động $a$ dẫn đến một trong hai kết quả, mỗi kết quả xác suất 0,5. Kết quả thứ nhất cho phần thưởng 2 và đến trạng thái có $v_* = 10$. Kết quả thứ hai cho phần thưởng 0 và đến trạng thái có $v_* = 0$. Với $\gamma = 0{,}9$, $q_*(s,a)$ bằng bao nhiêu?

A. 5,5  
B. 11  
C. 6  
D. 4,5  

**Đáp án:** A. **Giải thích:** $q_*(s,a) = 0{,}5 \times (2 + 0{,}9 \times 10) + 0{,}5 \times 0 = 5{,}5$. B quên nhân xác suất, C bỏ hệ số chiết khấu, D bỏ phần thưởng tức thời.

### Câu 7

Giả sử một công ty huấn luyện robot kho hàng với bộ nhớ và thời gian tính toán hạn chế, không thể tìm chính sách tối ưu cho mọi trạng thái. Hướng phân bổ công sức nào hợp lý nhất?

A. Chia đều công sức cho mọi trạng thái, bất kể robot có hay gặp chúng hay không  
B. Dồn phần lớn công sức cho các trạng thái hiếm gặp vì chúng còn ít dữ liệu  
C. Ưu tiên học tốt các trạng thái thường gặp, chấp nhận kém hơn ở nơi hiếm gặp  
D. Chờ đến khi có mô hình chính xác cho mọi tình huống rồi mới bắt đầu học  

**Đáp án:** C. **Giải thích:** Chính sách xấp xỉ đạt hiệu quả cao khi tập trung vào trạng thái xuất hiện nhiều. A lãng phí tài nguyên, B đảo ngược ưu tiên, D đặt điều kiện khó đạt trong thực tế. Trạng thái hiếm nhưng nguy hiểm vẫn cần xử lý riêng.

### Câu 8

Câu tự luận ngắn: vì sao trong thực tế khó đạt được chính sách tối ưu, dù biết nó tồn tại?

**Đáp án:** Sự tồn tại không cho sẵn cách tìm rẻ: số trạng thái và hành động thường rất lớn nên tốn nhiều thời gian tính toán và bộ nhớ. Ngoài ra, khó có mô hình đầy đủ, chính xác của môi trường, nên người ta thường học chính sách xấp xỉ.

## 12. Tóm tắt kiến thức

- $\pi \ge \pi'$ khi $v_\pi(s) \ge v_{\pi'}(s)$ ở mọi trạng thái.
- MDP hữu hạn luôn có ít nhất một chính sách tối ưu $\pi_*$, không nhất thiết duy nhất.
- $v_*$ và $q_*$ là giá trị lớn nhất đạt được trên mọi chính sách.
- $v_*(s) = \max_a q_*(s,a)$, còn $q_*$ bằng kỳ vọng của $r + \gamma v_*(s')$.
- Chọn hành động có $q_*$ lớn nhất cho một chính sách tối ưu.
- Do giới hạn tính toán, bộ nhớ và mô hình, tác nhân thực tế thường học chính sách xấp xỉ, ưu tiên trạng thái thường gặp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng, phần chính sách và hàm giá trị tối ưu.
- Nên tự đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto; các khái niệm Bellman optimality equation, policy improvement, curse of dimensionality.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Hàm giá trị và phương trình Bellman](./04-on-tap-ham-gia-tri-va-phuong-trinh-bellman.md). Bài ôn giúp bạn nối chính sách, hàm giá trị và phương trình Bellman thành một mạch trước khi sang quy hoạch động.
