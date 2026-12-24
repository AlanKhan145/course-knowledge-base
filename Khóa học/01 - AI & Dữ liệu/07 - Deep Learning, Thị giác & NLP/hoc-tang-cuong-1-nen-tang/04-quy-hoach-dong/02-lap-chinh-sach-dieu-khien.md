---
id: "rl1--14"
title: "Lặp chính sách (điều khiển)"
description: "Sau bài này bạn cải thiện được một chính sách bằng cách chọn tham lam và chạy được thuật toán lặp chính sách để tìm chính sách tối ưu của một MDP nhỏ."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "dynamic-programming", "policy-iteration", "policy-improvement"]
objectives:
  - "Vận dụng công thức tham lam theo giá trị hành động để tạo chính sách mới"
  - "Giải thích ý nghĩa của định lý cải thiện chính sách"
  - "Liệt kê và thực hiện các bước của thuật toán lặp chính sách trên một MDP nhỏ"
  - "Phân tích điều kiện dừng và chi phí tính toán của lặp chính sách"
prerequisites:
  - "Bài trước: Đánh giá chính sách (dự đoán)"
assessment: true
---

# Lặp chính sách (điều khiển)

> [!SUMMARY] Tóm tắt nhanh
> Biết một chính sách tốt đến đâu rồi, làm sao để có chính sách tốt hơn? Lặp chính sách trả lời bằng cách luân phiên đánh giá và cải thiện cho đến khi tìm được chính sách tối ưu.

## 1. Tổng quan

Bài toán **prediction** (dự đoán) hỏi: nếu làm theo chính sách $\pi$ thì mỗi trạng thái đáng giá bao nhiêu. Bài toán **control** (điều khiển) hỏi tiếp: nên hành động thế nào để đạt kết quả tốt nhất. Bài này dùng hàm giá trị $v_\pi$ để sửa chính chính sách $\pi$. Ta giả định đã biết đầy đủ mô hình của MDP, tức là xác suất chuyển $p(s', r \mid s, a)$. Đây là bước đi từ đánh giá sang tối ưu trong phần quy hoạch động.

## 2. Mục tiêu học tập

- [ ] Vận dụng công thức tham lam theo giá trị hành động để tạo chính sách mới.
- [ ] Giải thích ý nghĩa của định lý cải thiện chính sách.
- [ ] Liệt kê và thực hiện các bước của thuật toán lặp chính sách trên một MDP nhỏ.
- [ ] Phân tích điều kiện dừng và chi phí tính toán của lặp chính sách.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong bài [Đánh giá chính sách (dự đoán)](./01-danh-gia-chinh-sach-du-doan.md). Hai khái niệm cần nhớ:

- **Hàm giá trị trạng thái** $v_\pi(s)$: lợi tức kỳ vọng khi xuất phát từ $s$ rồi làm theo $\pi$.
- **Hàm giá trị hành động** $q_\pi(s, a)$: lợi tức kỳ vọng khi ở $s$, chọn $a$ trước, sau đó mới làm theo $\pi$.

Hai hàm này liên hệ qua mô hình:

$$q_\pi(s, a) = \sum_{s', r} p(s', r \mid s, a)\,\big[r + \gamma v_\pi(s')\big]$$

## 4. Thử đoán trước

1. Nếu biết chính xác $q_\pi(s, a)$ cho mọi hành động, bạn sẽ đổi chính sách ở trạng thái $s$ thế nào?
2. Đổi hành động ở một trạng thái có thể làm trạng thái khác bị giảm giá trị không?
3. Khi nào bạn biết rằng không cần cải thiện thêm nữa?

## 5. Kiến thức cốt lõi

### 5.1. Đánh giá chính sách là giải một hệ phương trình

Phương trình Bellman cho chính sách tất định $\pi$ viết như sau:

$$v_\pi(s) = \sum_{s', r} p(s', r \mid s, \pi(s))\,\big[r + \gamma v_\pi(s')\big]$$

Mỗi trạng thái cho một phương trình, và các ẩn số là giá trị của các trạng thái. Vế phải không có phép lấy max hay bình phương nào trên ẩn, nên đây là **hệ phương trình tuyến tính**.

Nhờ vậy, việc tìm $v_\pi$ quy về việc giải hệ này. Ta có thể dùng nhiều công cụ của đại số tuyến tính, chẳng hạn khử Gauss. Ta cũng có thể giải bằng cách lặp: áp dụng phương trình nhiều lần cho đến khi các giá trị gần như đứng yên. Cách lặp này là **iterative policy evaluation** (đánh giá chính sách lặp).

### 5.2. Chính sách tham lam

**Greedy policy** (chính sách tham lam) theo $q_\pi$ chọn ở mỗi trạng thái hành động có giá trị cao nhất:

$$\pi'(s) = \arg\max_a q_\pi(s, a) = \arg\max_a \sum_{s', r} p(s', r \mid s, a)\,\big[r + \gamma v_\pi(s')\big]$$

Ký hiệu $\arg\max_a$ trả về **hành động** làm biểu thức lớn nhất, không phải giá trị lớn nhất.

Ví dụ minh họa: ở trạng thái $s$, ta có $q_\pi(s, \text{trái}) = 2$ và $q_\pi(s, \text{phải}) = 5$. Chính sách tham lam chọn "phải".

"Tham lam" ở đây không có nghĩa là chỉ nhìn phần thưởng trước mắt. Giá trị $q_\pi$ đã gồm cả phần thưởng ngay và phần giá trị về sau.

### 5.3. Định lý cải thiện chính sách

**Policy improvement theorem** (định lý cải thiện chính sách) phát biểu cho hai chính sách tất định $\pi$ và $\pi'$. Giả sử với mọi trạng thái $s$:

$$q_\pi(s, \pi'(s)) \ge v_\pi(s)$$

Khi đó $v_{\pi'}(s) \ge v_\pi(s)$ với mọi $s$. Nếu điều kiện đầu là lớn hơn hẳn ở một trạng thái nào đó, thì $\pi'$ cũng tốt hơn hẳn tại trạng thái ấy.

Chính sách tham lam luôn thỏa điều kiện này. Lý do: giá trị lớn nhất trên mọi hành động không thể nhỏ hơn giá trị của hành động mà $\pi$ đang chọn. Vì vậy chính sách tham lam ít nhất giữ nguyên, và thường cải thiện, so với chính sách cũ.

Ý nghĩa thực tế: nếu $\pi'$ khác $\pi$ một cách có lợi, ta có một cải tiến thật sự. Nếu tham lam không tìm được gì tốt hơn, thì $\pi$ đã tối ưu.

### 5.4. Vòng lặp chính sách

**Policy iteration** (lặp chính sách) là thuật toán học tăng cường dùng để tìm chính sách tối ưu của một **MDP** (quá trình quyết định Markov). Nó luân phiên hai việc:

| Bước | Tên tiếng Anh | Đầu vào | Đầu ra | Câu hỏi được trả lời |
|---|---|---|---|---|
| Đánh giá chính sách | **policy evaluation** | Chính sách $\pi$ | $v_\pi$ | Chính sách này tốt đến đâu? |
| Cải thiện chính sách | **policy improvement** | $v_\pi$ | Chính sách $\pi'$ | Có cách chọn nào tốt hơn không? |

```mermaid
flowchart TD
    A["Khởi tạo chính sách và V"] --> B["Đánh giá chính sách hiện tại"]
    B --> C["Cải thiện bằng cách chọn tham lam"]
    C --> D{"Chính sách có đổi không"}
    D -->|"Có"| B
    D -->|"Không"| E["Trả về chính sách tối ưu"]
```

Chuỗi thu được có dạng:

$$\pi_0 \rightarrow v_{\pi_0} \rightarrow \pi_1 \rightarrow v_{\pi_1} \rightarrow \pi_2 \rightarrow \dots \rightarrow \pi_* \rightarrow v_*$$

### 5.5. Mã giả

**Bước 1. Khởi tạo.** Với mọi $s \in \mathcal{S}$, đặt $V(s)$ là một số bất kỳ và $\pi(s)$ là một hành động bất kỳ trong $\mathcal{A}(s)$. Trạng thái kết thúc luôn có giá trị 0.

**Bước 2. Đánh giá chính sách.** Lặp lại:

- Đặt $\Delta \leftarrow 0$ ở đầu mỗi lượt quét.
- Với mỗi $s$: lưu $v \leftarrow V(s)$, rồi cập nhật $V(s) \leftarrow \sum_{s', r} p(s', r \mid s, \pi(s))\,[r + \gamma V(s')]$.
- Đặt $\Delta \leftarrow \max(\Delta, \lvert v - V(s) \rvert)$.

Dừng khi $\Delta < \theta$, với $\theta$ là số dương nhỏ quy định độ chính xác.

**Bước 3. Cải thiện chính sách.**

- Đặt cờ `policy_stable` là đúng.
- Với mỗi $s$: lưu hành động cũ, rồi đặt $\pi(s) \leftarrow \arg\max_a \sum_{s', r} p(s', r \mid s, a)\,[r + \gamma V(s')]$.
- Nếu hành động mới khác hành động cũ, đặt `policy_stable` là sai.

Nếu `policy_stable` vẫn đúng thì dừng, trả về $V \approx v_*$ và $\pi \approx \pi_*$. Nếu không, quay lại bước 2.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức cập nhật cần có hệ số chiết khấu, tức là $r + \gamma V(s')$; dạng $r + V(s')$ chỉ đúng khi $\gamma = 1$. Biến đo thay đổi lớn nhất phải được đặt lại về 0 trước mỗi lượt quét, nếu không điều kiện dừng có thể không bao giờ đạt.

## 6. Giải thích chi tiết

### Vì sao tham lam một bước lại đủ

Định lý chỉ yêu cầu so sánh một bước: chọn $\pi'(s)$ một lần rồi quay về $\pi$. Nếu làm vậy đã không thiệt, thì lần sau gặp lại $s$, chọn $\pi'(s)$ tiếp cũng không thiệt. Khai triển lập luận này qua từng bước thời gian, ta được $v_\pi(s) \le v_{\pi'}(s)$. Do đó đổi hành động theo hướng tham lam không làm trạng thái nào khác bị giảm giá trị.

### Vì sao khi dừng thì đạt tối ưu

Giả sử tham lam hóa không làm giá trị nào tăng thêm. Khi đó với mọi $s$:

$$v_\pi(s) = \max_a \sum_{s', r} p(s', r \mid s, a)\,\big[r + \gamma v_\pi(s')\big]$$

Đây chính là phương trình Bellman tối ưu. Vậy $v_\pi = v_*$ và $\pi$ là một chính sách tối ưu.

MDP hữu hạn chỉ có hữu hạn chính sách tất định. Mỗi vòng chưa tối ưu lại cho một chính sách tốt hơn hẳn, nên không chính sách nào bị lặp lại. Vì thế thuật toán, với đánh giá chính xác, kết thúc sau hữu hạn vòng.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Trong MDP hữu hạn, lặp chính sách không bị kẹt ở "tối ưu cục bộ". Chính sách tham lam sau một lần cải thiện có thể chưa tối ưu, nhưng khi nó không còn thay đổi được giá trị thì đó là tối ưu toàn cục.

### Hai chính sách ngang nhau

Một trạng thái có thể có nhiều hành động cùng đạt giá trị cao nhất. Nếu mỗi vòng bạn chọn ngẫu nhiên một trong số đó, chính sách cứ đổi qua đổi lại dù giá trị không tăng.

> [!WARNING] Coi chừng lặp vô hạn
> Chỉ đổi hành động khi hành động mới tốt hơn hẳn hành động cũ. Nếu hai bên hòa, hãy giữ hành động cũ. Khi tính bằng số thực dấu phẩy động, nên so sánh kèm một ngưỡng sai số nhỏ.

### Nhược điểm của lặp chính sách

Mỗi vòng lặp đều cần một lần đánh giá chính sách. Đánh giá lặp có thể phải quét toàn bộ tập trạng thái nhiều lần. Với tập trạng thái lớn, đây là phần tốn thời gian nhất.

Hơn nữa, đánh giá lặp chỉ hội tụ đúng về $v_\pi$ ở giới hạn, tức là sau vô hạn lượt quét. Trong thực tế ta dừng ở ngưỡng $\theta$. Đặt $\theta$ quá nhỏ thì tiến trình tối ưu bị chậm. Đặt quá lớn thì giá trị kém chính xác, và bước tham lam có thể chọn sai giữa hai hành động sát nhau.

> [!TIP] Khởi động từ V cũ
> Khi đánh giá chính sách mới, hãy bắt đầu từ $V$ của chính sách trước thay vì đặt lại về 0. Hai chính sách liên tiếp thường khá giống nhau, nên thường cần ít lượt quét hơn.

Một câu hỏi tự nhiên là có cần đánh giá đến nơi đến chốn rồi mới cải thiện hay không. Câu trả lời dẫn đến lặp giá trị, nội dung của bài kế tiếp.

## 7. Ví dụ minh họa

Giả sử một robot đi qua ba trạm $s_1, s_2, s_3$ với $\gamma = 0{,}9$. Ở mỗi trạm nó chọn một trong hai hành động:

- **Dừng**: nhận thưởng 1 và kết thúc.
- **Tiếp**: từ $s_1$ sang $s_2$ hoặc từ $s_2$ sang $s_3$ với thưởng 0; từ $s_3$ thì kết thúc với thưởng 10.

Mọi chuyển tiếp đều tất định. Chính sách ban đầu $\pi_0$ là "dừng" ở cả ba trạm. Các số dưới đây là tính tay.

**Vòng 1.** Đánh giá: cả ba trạm có giá trị 1. Cải thiện:

- $s_1$ và $s_2$: "tiếp" được $0 + 0{,}9 \times 1 = 0{,}9$, kém hơn "dừng" được 1. Giữ nguyên.
- $s_3$: "tiếp" được 10, hơn 1. Đổi sang "tiếp".

**Vòng 2.** Đánh giá: $V = (1, 1, 10)$. Cải thiện:

- $s_2$: "tiếp" giờ được $0{,}9 \times 10 = 9$, nên đổi.
- $s_1$: "tiếp" được $0{,}9 \times 1 = 0{,}9$ vì $V(s_2)$ vẫn là 1. Giữ "dừng".

**Vòng 3.** Đánh giá: $V = (1, 9, 10)$. Cải thiện: ở $s_1$, "tiếp" được $0{,}9 \times 9 = 8{,}1$, nên đổi.

**Vòng 4.** Đánh giá: $V = (8{,}1;\ 9;\ 10)$. Không trạm nào đổi hành động, thuật toán dừng. Chính sách tối ưu là "tiếp" ở cả ba trạm.

Ví dụ cho thấy hai điều. Một chính sách vừa được cải thiện vẫn có thể chưa tối ưu. Thông tin về phần thưởng lớn ở cuối đường lan ngược dần về đầu qua các vòng.

Đoạn mã sau chạy đúng bài toán trên:

```python
gamma, theta = 0.9, 1e-8
P = {  # P[s][a] là danh sách (xác suất, trạng thái kế, phần thưởng)
    "s1": {"dung": [(1.0, "T", 1)], "tiep": [(1.0, "s2", 0)]},
    "s2": {"dung": [(1.0, "T", 1)], "tiep": [(1.0, "s3", 0)]},
    "s3": {"dung": [(1.0, "T", 1)], "tiep": [(1.0, "T", 10)]},
}
V = {s: 0.0 for s in ["s1", "s2", "s3", "T"]}
pi = {s: "dung" for s in P}

def q(s, a):
    return sum(p * (r + gamma * V[s2]) for p, s2, r in P[s][a])

stable = False
while not stable:
    delta = theta
    while delta >= theta:  # đánh giá chính sách
        delta = 0.0
        for s in P:
            old = V[s]
            V[s] = q(s, pi[s])
            delta = max(delta, abs(old - V[s]))
    stable = True
    for s in P:  # cải thiện chính sách
        best = max(P[s], key=lambda a: q(s, a))
        if q(s, best) > q(s, pi[s]) + 1e-6:
            pi[s] = best
            stable = False
print(pi, V)
```

## 8. Thực hành

Cho MDP liên tục có hai trạng thái $X$ và $Y$, với $\gamma = 0{,}5$. Mọi chuyển tiếp đều tất định:

| Trạng thái | Hành động | Trạng thái kế | Phần thưởng |
|---|---|---|---|
| $X$ | ở lại | $X$ | 1 |
| $X$ | chuyển | $Y$ | 0 |
| $Y$ | ở lại | $Y$ | 3 |
| $Y$ | quay về | $X$ | 0 |

Bắt đầu với chính sách "ở lại" ở cả hai trạng thái. Hãy chạy lặp chính sách bằng tay.

- [ ] Viết và giải phương trình Bellman cho chính sách ban đầu.
- [ ] Tính $q$ cho cả bốn cặp trạng thái và hành động.
- [ ] Tạo chính sách tham lam mới.
- [ ] Đánh giá chính sách mới và kiểm tra điều kiện dừng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Đánh giá $\pi_0$.** Ta có $v(X) = 1 + 0{,}5\,v(X)$ nên $v(X) = 2$. Tương tự $v(Y) = 3 + 0{,}5\,v(Y)$ nên $v(Y) = 6$.

**Cải thiện.**

- $q(X, \text{ở lại}) = 1 + 0{,}5 \times 2 = 2$.
- $q(X, \text{chuyển}) = 0 + 0{,}5 \times 6 = 3$.
- $q(Y, \text{ở lại}) = 3 + 0{,}5 \times 6 = 6$.
- $q(Y, \text{quay về}) = 0 + 0{,}5 \times 2 = 1$.

Chính sách $\pi_1$: "chuyển" ở $X$, "ở lại" ở $Y$.

**Đánh giá $\pi_1$.** $v(Y) = 6$ và $v(X) = 0 + 0{,}5 \times 6 = 3$.

**Kiểm tra.** Ở $X$: "ở lại" được $1 + 0{,}5 \times 3 = 2{,}5$, kém "chuyển" được 3. Ở $Y$: "quay về" được $0{,}5 \times 3 = 1{,}5$, kém "ở lại" được 6. Chính sách không đổi, nên $\pi_1$ tối ưu với $v_*(X) = 3$ và $v_*(Y) = 6$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $\arg\max$ với $\max$** — $\arg\max$ cho ra hành động để đưa vào chính sách; $\max$ cho ra một con số giá trị.
- **Nhầm tham lam theo giá trị với tham lam theo phần thưởng tức thời** — phải so sánh $r + \gamma v_\pi(s')$ theo kỳ vọng, không chỉ so $r$.
- **Nhầm một lần cải thiện với cả thuật toán** — một bước tham lam cho chính sách không tệ hơn, chưa chắc đã tối ưu.
- **Nhầm giá trị ổn định với chính sách ổn định** — $\Delta < \theta$ chỉ kết thúc bước đánh giá; thuật toán kết thúc khi chính sách không còn đổi.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Đánh giá chính sách và cải thiện chính sách khác nhau ở điểm nào?
2. Vì sao chọn tham lam theo $q_\pi$ không thể làm chính sách tệ đi?
3. Vì sao chính sách không còn đổi lại chứng tỏ nó tối ưu?
4. Phần nào của lặp chính sách tốn công nhất, và bạn sẽ giảm chi phí đó ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Ở trạng thái $s$, $\gamma = 0{,}5$, các chuyển tiếp đều tất định. Hành động "trái" cho thưởng 4 và đến trạng thái có $v_\pi = 2$. Hành động "phải" cho thưởng 1 và đến trạng thái có $v_\pi = 10$. Hành động "đứng yên" cho thưởng 3 và đến trạng thái có $v_\pi = 4$. Chính sách tham lam chọn hành động nào?

A. Trái, vì phần thưởng tức thời bằng 4 là lớn nhất trong ba hành động  
B. Đứng yên, vì nó cân bằng tốt giữa thưởng ngay và giá trị về sau  
C. Phải, vì giá trị hành động bằng 6 là lớn nhất  
D. Trái hoặc đứng yên, vì hai hành động này cùng có giá trị cao nhất  

**Đáp án:** C. **Giải thích:** Giá trị ba hành động lần lượt là $4 + 1 = 5$, $1 + 5 = 6$ và $3 + 2 = 5$. A chỉ nhìn thưởng ngay. B không dựa trên tiêu chí lấy giá trị lớn nhất. D sai vì trái và đứng yên hòa nhau ở mức 5, thấp hơn 6.

### Câu 2

Những phát biểu nào đúng về thuật toán lặp chính sách trên MDP hữu hạn đã biết mô hình? (chọn nhiều)

A. Thuật toán luân phiên giữa đánh giá chính sách và cải thiện chính sách  
B. Chính sách khởi tạo bắt buộc phải là một chính sách đã gần tối ưu  
C. Mỗi vòng lặp đều cần tính giá trị của chính sách đang xét  
D. Chính sách tham lam mới có thể làm giảm giá trị ở một số trạng thái  

**Đáp án:** A, C. **Giải thích:** A và C mô tả đúng cấu trúc vòng lặp. B sai vì có thể khởi tạo bằng chính sách bất kỳ. D sai vì theo định lý cải thiện chính sách, khi đánh giá chính xác thì không trạng thái nào bị giảm giá trị.

### Câu 3

Đúng hay sai: Trong MDP hữu hạn, sau đúng một lần cải thiện tham lam, chính sách thu được chắc chắn là chính sách tối ưu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một lần cải thiện chỉ bảo đảm chính sách mới không tệ hơn chính sách cũ. Thường cần nhiều vòng đánh giá và cải thiện mới đạt tối ưu.

### Câu 4

Vì sao bài toán tìm $v_\pi$ của một chính sách cho trước có thể giải bằng các phương pháp đại số tuyến tính?

A. Phương trình Bellman cho mỗi trạng thái một phương trình tuyến tính theo các giá trị  
B. Phương trình Bellman tối ưu luôn loại bỏ được phép lấy giá trị lớn nhất trên hành động  
C. Phần thưởng của mọi MDP luôn là một hàm tuyến tính của chỉ số trạng thái đang xét  
D. Chính sách tham lam biến mọi xác suất chuyển trạng thái thành các giá trị bằng 0 hoặc 1  

**Đáp án:** A. **Giải thích:** Khi $\pi$ cố định, các ẩn $v_\pi(s)$ chỉ xuất hiện dưới dạng tổng có trọng số. B sai vì phương trình tối ưu vẫn chứa phép max và không tuyến tính. C là giả thiết không hề có. D sai vì chính sách không làm thay đổi xác suất chuyển của môi trường.

### Câu 5

Khi chạy lặp chính sách, điều kiện nào cho biết toàn bộ thuật toán nên dừng?

A. Sau lượt quét đầu tiên mà giá trị của trạng thái khởi tạo tăng lên so với ban đầu  
B. Khi mọi trạng thái đều có giá trị dương sau bước đánh giá chính sách gần nhất  
C. Khi số vòng lặp đã bằng đúng số trạng thái có trong không gian trạng thái  
D. Khi bước cải thiện không đổi hành động ở bất kỳ trạng thái nào  

**Đáp án:** D. **Giải thích:** Chính sách ổn định nghĩa là nó đã tham lam theo chính hàm giá trị của mình, tức là thỏa phương trình Bellman tối ưu. A và B không nói gì về tính tối ưu. C không phải quy tắc dừng của thuật toán.

### Câu 6

Giả sử An cài đặt lặp chính sách và thấy chương trình đổi qua lại mãi giữa hai chính sách có giá trị bằng nhau. Cách sửa phù hợp nhất là gì?

A. Tăng hệ số chiết khấu lên 1 để hai chính sách nhận được hai giá trị khác nhau  
B. Giữ hành động cũ khi không có hành động nào tốt hơn hẳn  
C. Đặt lại toàn bộ giá trị trạng thái về 0 trước mỗi lần đánh giá chính sách mới  
D. Chọn ngẫu nhiên giữa các hành động hòa nhau ở từng lần cải thiện chính sách  

**Đáp án:** B. **Giải thích:** Chỉ đổi khi có lợi thật sự thì chính sách không thể dao động giữa các lựa chọn ngang nhau. A làm thay đổi bài toán. C không xử lý việc phá hòa. D còn khiến chính sách tiếp tục đổi.

### Câu 7

Câu tự luận ngắn: Nêu nhược điểm chính về chi phí tính toán của lặp chính sách khi bước đánh giá được thực hiện bằng phương pháp lặp.

**Đáp án:** Mỗi vòng đều phải đánh giá chính sách, việc này có thể cần nhiều lượt quét toàn bộ tập trạng thái. Đánh giá lặp chỉ hội tụ đúng về $v_\pi$ ở giới hạn, nên đòi hỏi độ chính xác rất cao sẽ làm chậm quá trình tối ưu.

## 12. Tóm tắt kiến thức

- Đánh giá một chính sách cố định là giải hệ phương trình tuyến tính, mỗi trạng thái một phương trình.
- Chính sách tham lam chọn $\arg\max_a q_\pi(s, a)$ tại từng trạng thái.
- Định lý cải thiện chính sách bảo đảm chính sách tham lam không tệ hơn chính sách cũ.
- Lặp chính sách luân phiên đánh giá và cải thiện cho đến khi chính sách không đổi.
- Trong MDP hữu hạn, chính sách ổn định là chính sách tối ưu toàn cục.
- Chi phí lớn nhất nằm ở việc đánh giá chính sách trong mỗi vòng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng.
- Nên đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, chương về Dynamic Programming; các khái niệm Policy Improvement Theorem, Policy Iteration, Bellman Optimality Equation.

## 14. Bài học tiếp theo

Học tiếp [Lặp giá trị và lặp chính sách tổng quát](./03-lap-gia-tri-va-lap-chinh-sach-tong-quat.md) để biết cách rút ngắn bước đánh giá mà vẫn tiến tới chính sách tối ưu.
