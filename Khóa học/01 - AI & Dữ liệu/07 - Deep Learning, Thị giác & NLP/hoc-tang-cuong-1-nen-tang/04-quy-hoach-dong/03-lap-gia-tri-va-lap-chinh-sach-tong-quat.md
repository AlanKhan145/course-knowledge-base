---
id: "rl1--15"
title: "Lặp giá trị và lặp chính sách tổng quát"
description: "Sau bài này, bạn chạy được lặp giá trị trên một MDP nhỏ và giải thích được vì sao các phương pháp quy hoạch động đều là biến thể của lặp chính sách tổng quát."
order: 3
duration: 40
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "value-iteration", "generalized-policy-iteration", "dynamic-programming"]
objectives:
  - "Giải thích hai quá trình đánh giá và cải thiện trong lặp chính sách tổng quát"
  - "Vận dụng lặp giá trị để tính hàm giá trị và rút ra chính sách trên một MDP nhỏ"
  - "So sánh lặp chính sách, lặp giá trị và quy hoạch động không đồng bộ"
  - "Đánh giá hiệu quả và giới hạn của quy hoạch động khi số trạng thái tăng"
prerequisites:
  - "Bài trước: Lặp chính sách (điều khiển)"
assessment: true
---

# Lặp giá trị và lặp chính sách tổng quát

> [!SUMMARY] Tóm tắt nhanh
> Lặp chính sách phải đánh giá xong rồi mới cải thiện, nên có thể tốn nhiều công. Bài này cho thấy hai việc đó có thể xen kẽ tự do, mà lặp giá trị là trường hợp tiêu biểu.

## 1. Tổng quan

Lặp chính sách tìm được chính sách tối ưu bằng cách luân phiên đánh giá và cải thiện. Điểm tốn kém là mỗi lần đánh giá lại cần nhiều lượt quét qua toàn bộ trạng thái. Câu hỏi tự nhiên là: có nhất thiết phải đánh giá cho thật chính xác trước khi sửa chính sách không? Câu trả lời là không, và từ đó ta có **lặp giá trị**, quy hoạch động không đồng bộ và một cách nhìn chung cho gần như mọi thuật toán học tăng cường. Đây là bài lý thuyết cuối của phần quy hoạch động, trước khi chuyển sang thực hành bằng Python.

## 2. Mục tiêu học tập

- [ ] Giải thích được hai quá trình đánh giá và cải thiện trong lặp chính sách tổng quát.
- [ ] Vận dụng được lặp giá trị để tính hàm giá trị và rút ra chính sách trên một MDP nhỏ.
- [ ] So sánh được lặp chính sách, lặp giá trị và quy hoạch động không đồng bộ.
- [ ] Đánh giá được hiệu quả và giới hạn của quy hoạch động khi số trạng thái tăng.

## 3. Kiến thức cần chuẩn bị

Nên học trước bài [Lặp chính sách (điều khiển)](./02-lap-chinh-sach-dieu-khien.md). Hai khái niệm cần nhớ:

- **Đánh giá chính sách:** tính $v_\pi(s)$, tức lợi tức kỳ vọng khi xuất phát từ $s$ và hành động theo $\pi$.
- **Chính sách tham lam** theo một hàm giá trị $V$: ở mỗi trạng thái, chọn hành động làm $\sum_{s',r} p(s',r \mid s,a)\,[r + \gamma V(s')]$ lớn nhất.

## 4. Thử đoán trước

1. Nếu chỉ quét đánh giá đúng một lượt rồi cải thiện chính sách ngay, liệu có còn đi đến chính sách tối ưu không?
2. Thứ tự cập nhật các trạng thái có ảnh hưởng đến tốc độ tìm ra lời giải không?
3. Một bài toán có 10 trạng thái và 4 hành động có bao nhiêu chính sách tất định?

## 5. Kiến thức cốt lõi

### 5.1. Lặp chính sách tổng quát

**Generalized Policy Iteration** (GPI, lặp chính sách tổng quát) là ý tưởng chung: để hai quá trình đánh giá và cải thiện tác động lẫn nhau, với mức độ xen kẽ tùy chọn, cho đến khi tìm được chính sách tối ưu của một **Markov Decision Process** (MDP, quá trình quyết định Markov). Nó là một khuôn chung hơn là một thuật toán cụ thể.

```mermaid
flowchart LR
    A["Chính sách hiện tại"] -->|"Đánh giá"| B["Ước lượng giá trị V"]
    B -->|"Cải thiện"| A
    A --> C["Cả hai không còn đổi"]
    B --> C
    C --> D["Chính sách tối ưu"]
```

### 5.2. Hai quá trình bên trong

| Quá trình | Đầu vào | Việc làm | Mức độ cần đạt |
|---|---|---|---|
| Đánh giá | Chính sách $\pi$ | Đưa $V$ lại gần $v_\pi$ | Chỉ cần gần đúng |
| Cải thiện | Ước lượng $V$ | Sửa $\pi$ theo hướng tham lam với $V$ | Có thể chỉ tham lam một phần |

Bước đánh giá cung cấp ước lượng về giá trị mà chính sách hiện tại sẽ đạt được. Nó không cần chính xác tuyệt đối, chỉ cần đẩy $V$ tiến gần giá trị thật hơn.

Bước cải thiện tìm các hành động tốt hơn dựa trên ước lượng đó. Nó cũng không buộc phải tham lam hoàn toàn ngay: có thể chỉ đổi hành động ở một số trạng thái, hoặc dịch chính sách một phần về phía tham lam.

### 5.3. Khác gì so với lặp chính sách

**Policy Iteration** (lặp chính sách) có nhịp cố định: đánh giá đến khi hội tụ, cải thiện tham lam ở mọi trạng thái, rồi lặp lại. GPI cho phép nhiều tự do hơn. Bạn có thể đánh giá vài lượt, một lượt, hay chỉ vài trạng thái rồi cải thiện luôn.

Sự tự do này đem lại ba lợi ích:

- **Thường hội tụ nhanh hơn**, vì không phí công đánh giá thật kỹ một chính sách sắp bị thay.
- **Linh hoạt**, vì chính sách được cải thiện mà không phải chờ đánh giá hoàn chỉnh.
- **Dễ điều chỉnh** theo bài toán, ví dụ dồn tính toán vào những trạng thái quan trọng.

### 5.4. Lặp giá trị

**Value Iteration** (lặp giá trị) là trường hợp đánh giá bị cắt ngắn còn đúng một lượt, và bước cải thiện được gộp thẳng vào phép cập nhật bằng toán tử $\max$:

$$V(s) \leftarrow \max_a \sum_{s',r} p(s',r \mid s,a)\,\big[r + \gamma V(s')\big]$$

Nói cách khác, với mỗi trạng thái, ta tính thử mọi hành động và ghi lại giá trị của hành động tốt nhất. Công thức này chính là phương trình Bellman tối ưu được dùng làm quy tắc gán.

Mã giả, với tham số là một ngưỡng nhỏ $\theta > 0$ quyết định độ chính xác:

1. Khởi tạo $V(s)$ tùy ý cho mọi $s \in \mathcal{S}$, riêng $V(\text{kết thúc}) = 0$.
2. Đặt $\Delta = 0$ (độ thay đổi lớn nhất trong lượt quét).
3. Với mỗi $s \in \mathcal{S}$: lưu $v = V(s)$, cập nhật $V(s)$ theo công thức trên, rồi đặt $\Delta = \max(\Delta, \lvert v - V(s) \rvert)$.
4. Nếu $\Delta \ge \theta$, quay lại bước 2.
5. Xuất chính sách tất định $\pi \approx \pi_*$:

$$\pi(s) = \arg\max_a \sum_{s',r} p(s',r \mid s,a)\,\big[r + \gamma V(s')\big]$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mã giả trong tài liệu khóa học viết $r + V(s')$, tức ngầm coi $\gamma = 1$. Dạng tổng quát ở đây là $r + \gamma V(s')$. "Khởi tạo ngẫu nhiên" được hiểu là khởi tạo tùy ý: không bắt buộc dùng số ngẫu nhiên.

### 5.5. Đồng bộ và không đồng bộ

Phương pháp **synchronous** (đồng bộ) quét một cách hệ thống toàn bộ không gian trạng thái trong mỗi lần lặp. Lặp chính sách và lặp giá trị ở dạng chuẩn thuộc loại này.

**Asynchronous Dynamic Programming** (quy hoạch động không đồng bộ) không theo lượt quét cố định. Nó có thể cập nhật trạng thái theo thứ tự bất kỳ, bỏ qua một số trạng thái trong một đợt, hoặc cập nhật trạng thái này nhiều lần hơn trạng thái kia. Mỗi cập nhật dùng ngay các giá trị mới nhất đang có. Điều kiện để hội tụ đúng là không trạng thái nào bị bỏ rơi vĩnh viễn.

| Phương pháp | Đánh giá trước mỗi lần cải thiện | Cách chọn trạng thái |
|---|---|---|
| Lặp chính sách | Đến khi hội tụ | Quét toàn bộ |
| Lặp giá trị | Một lượt, gộp với $\max$ | Quét toàn bộ |
| DP không đồng bộ | Tùy chọn | Tùy chọn, không cần đều nhau |

Cả ba dòng đều là trường hợp riêng của GPI.

## 6. Giải thích chi tiết

### 6.1. Vì sao cắt ngắn đánh giá vẫn đúng

Hai quá trình vừa cạnh tranh vừa hợp tác. Khi chính sách được làm tham lam hơn, $V$ cũ không còn mô tả đúng chính sách mới. Khi $V$ được cập nhật theo chính sách mới, chính sách đó có thể không còn tham lam nữa. Điểm duy nhất cả hai cùng đứng yên là khi $V$ đúng là giá trị của $\pi$ và $\pi$ tham lam với chính $V$ đó. Khi ấy $V$ thỏa phương trình Bellman tối ưu, nên $\pi$ là tối ưu.

Vì vậy, mỗi bước không cần hoàn hảo. Chỉ cần cả hai quá trình tiếp tục diễn ra ở mọi trạng thái thì với MDP hữu hạn, quy hoạch động dạng bảng vẫn tiến đến lời giải tối ưu (với điều kiện lợi tức hữu hạn, chẳng hạn $\gamma < 1$).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học cho rằng chỉ cải thiện một phần để tránh rơi vào chính sách kém. Thực ra, khi $V = v_\pi$ chính xác, cải thiện tham lam hoàn toàn không bao giờ cho chính sách tệ hơn. Cải thiện một phần là một lựa chọn được phép, không phải biện pháp bắt buộc để an toàn.

### 6.2. Quy hoạch động hiệu quả đến đâu

Gọi $n$ là số trạng thái và $k$ là số hành động. Số chính sách tất định là $k^n$. Với $n = 10$ và $k = 4$, con số này là $4^{10} = 1\,048\,576$ (tính tay). Quy hoạch động không duyệt từng chính sách: thời gian tìm chính sách tối ưu trong trường hợp xấu nhất là đa thức theo $n$ và $k$. Do đó nó hiệu quả hơn hẳn **tìm kiếm trực tiếp** trong không gian chính sách. **Linear programming** (quy hoạch tuyến tính) cũng giải được MDP, nhưng thường trở nên bất khả thi ở quy mô nhỏ hơn nhiều so với quy hoạch động.

Trên thực tế:

- Hội tụ thường nhanh hơn nhiều so với cận xấu nhất theo lý thuyết.
- Khởi đầu bằng hàm giá trị hoặc chính sách đã khá tốt giúp rút ngắn đáng kể.
- Theo tài liệu khóa học, máy tính hiện nay có thể dùng quy hoạch động để giải MDP với hàng triệu trạng thái.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Độ phức tạp $O(nk)$ không phải là chi phí tìm chính sách tối ưu. Một lượt quét lặp giá trị đã tốn đến $O(n^2 k)$ khi mỗi hành động có thể dẫn tới mọi trạng thái, và còn cần nhiều lượt. Ngoài ra, quy hoạch động không phải cách khả thi cho các bài toán lớn nhất: với bài toán rất lớn, nó có thể không thực tiễn.

### 6.3. Lời nguyền số chiều

**Curse of dimensionality** (lời nguyền số chiều) là việc số trạng thái tăng theo cấp số nhân với số biến mô tả trạng thái. Giả sử mỗi biến chỉ có hai giá trị: 10 biến cho 1.024 trạng thái, 30 biến cho hơn một tỷ. Khó khăn này đến từ bản thân bài toán, không phải riêng của quy hoạch động.

### 6.4. Khi nào dùng cập nhật không đồng bộ

Với không gian trạng thái lớn, chỉ một lượt quét đồng bộ đã đòi hỏi bộ nhớ và tính toán cho mọi trạng thái, và có thể quá sức. Phương pháp không đồng bộ thường được ưa chuộng hơn vì có thể cải thiện chính sách sớm, dồn công vào các trạng thái mà tác nhân thực sự hay gặp, và thường tìm được chính sách tốt hoặc tối ưu nhanh hơn nhiều.

> [!WARNING] Cảnh báo
> Không đồng bộ không có nghĩa là tổng khối lượng tính toán chắc chắn ít hơn. Lợi ích đến từ việc chọn đúng trạng thái để cập nhật. Cách lưu $V$ dạng bảng vẫn cần một ô cho mỗi trạng thái được lưu.

> [!TIP] Mẹo
> Quy hoạch động là phương pháp **planning** (lập kế hoạch): nó dùng mô hình $p(s',r \mid s,a)$ để tính ra chính sách mà không cần tương tác thử và sai. Trước khi áp dụng, hãy kiểm tra xem bạn có mô hình đó không.

## 7. Ví dụ minh họa

Ví dụ minh họa: một trò chơi có hai trạng thái A, B và trạng thái kết thúc, với $\gamma = 0{,}9$.

| Trạng thái | Hành động | Kết quả |
|---|---|---|
| A | an toàn | Sang B, thưởng 0 |
| A | liều | Xác suất 0,5 kết thúc với thưởng 4; xác suất 0,5 ở lại A với thưởng 0 |
| B | thu | Kết thúc, thưởng 10 |
| B | quay lại | Sang A, thưởng 1 |

Khởi tạo $V(A) = V(B) = 0$. Mỗi lượt cập nhật A trước, B sau, dùng ngay giá trị mới. Các số dưới đây đều tính tay.

**Lượt 1.** Ở A: "an toàn" được $0 + 0{,}9 \cdot 0 = 0$; "liều" được $0{,}5 \cdot 4 + 0{,}5 \cdot 0{,}9 \cdot 0 = 2$. Vậy $V(A) = 2$. Ở B: "thu" được 10; "quay lại" được $1 + 0{,}9 \cdot 2 = 2{,}8$. Vậy $V(B) = 10$. Ta có $\Delta = 10$.

**Lượt 2.** Ở A: "an toàn" được $0{,}9 \cdot 10 = 9$; "liều" được $2 + 0{,}45 \cdot 2 = 2{,}9$. Vậy $V(A) = 9$. Ở B: "quay lại" được $1 + 0{,}9 \cdot 9 = 9{,}1$, vẫn thua "thu". $\Delta = 7$.

**Lượt 3.** Ở A: "liều" được $2 + 0{,}45 \cdot 9 = 6{,}05$, thua 9. B không đổi. $\Delta = 0 < \theta$, thuật toán dừng.

Chính sách tham lam cuối cùng là "an toàn" ở A và "thu" ở B. Ở lượt 1, "liều" trông tốt hơn tại A vì A chưa biết B đáng giá. Khi $V(B)$ được cập nhật, thông tin đó lan ngược về A và lựa chọn đổi.

Đoạn mã sau cài đặt đúng ví dụ trên. Trạng thái kết thúc được ký hiệu là `"T"`.

```python
mdp = {  # mdp[s][a] = danh sách (xác suất, trạng thái kế, phần thưởng)
    "A": {"an_toan": [(1.0, "B", 0)],
          "lieu": [(0.5, "T", 4), (0.5, "A", 0)]},
    "B": {"thu": [(1.0, "T", 10)],
          "quay_lai": [(1.0, "A", 1)]},
}
gamma, theta = 0.9, 1e-6
V = {"A": 0.0, "B": 0.0, "T": 0.0}

def q(s, a):
    return sum(p * (r + gamma * V[s2]) for p, s2, r in mdp[s][a])

while True:
    delta = 0.0
    for s in mdp:
        v = V[s]
        V[s] = max(q(s, a) for a in mdp[s])
        delta = max(delta, abs(v - V[s]))
    if delta < theta:
        break

policy = {s: max(mdp[s], key=lambda a: q(s, a)) for s in mdp}
print(V, policy)
```

## 8. Thực hành

Ba ô 1, 2, 3 nằm trên một hàng, bên phải ô 3 là đích (trạng thái kết thúc). Mỗi ô có hai hành động tất định: "trái" và "phải". Đi trái ở ô 1 thì đứng yên. Bước vào đích được thưởng 1, mọi bước khác được 0. Lấy $\gamma = 0{,}5$ và khởi tạo $V = 0$.

- [ ] Chạy lặp giá trị theo thứ tự 1, 2, 3, dùng ngay giá trị mới, đến khi một lượt không còn gì thay đổi.
- [ ] Làm lại theo thứ tự 3, 2, 1.
- [ ] So sánh số lượt quét của hai cách.
- [ ] Viết chính sách tham lam thu được.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bộ ba dưới đây là $(V(1), V(2), V(3))$, tính tay.

**Thứ tự 1, 2, 3:**

- Lượt 1: $(0;\ 0;\ 1)$.
- Lượt 2: $(0;\ 0{,}5;\ 1)$.
- Lượt 3: $(0{,}25;\ 0{,}5;\ 1)$.
- Lượt 4: không đổi, dừng.

**Thứ tự 3, 2, 1:**

- Lượt 1: $(0{,}25;\ 0{,}5;\ 1)$.
- Lượt 2: không đổi, dừng.

Cả hai cho cùng kết quả, nhưng cách đầu cần 4 lượt, cách sau chỉ 2 lượt (đều tính cả lượt xác nhận). Lý do: thông tin về phần thưởng nằm ở phía đích, nên cập nhật từ gần đích ra xa giúp nó lan hết trong một lượt. Đây là trực giác đằng sau việc chọn thứ tự cập nhật trong quy hoạch động không đồng bộ.

Chính sách tham lam: đi "phải" ở cả ba ô.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lặp giá trị với đánh giá chính sách** — đánh giá lấy trung bình theo xác suất chọn hành động của $\pi$, còn lặp giá trị lấy $\max$ trên các hành động.
- **Nhầm $\max$ với $\arg\max$** — $\max$ trả về giá trị để gán cho $V(s)$, còn $\arg\max$ trả về hành động để đưa vào chính sách.
- **Nhầm không đồng bộ với bỏ hẳn một số trạng thái** — được phép cập nhật không đều, nhưng mọi trạng thái vẫn phải tiếp tục được cập nhật nếu muốn bảo đảm tối ưu trên toàn không gian.
- **Nhầm tham lam một lần với tối ưu** — chính sách tham lam theo $v_\pi$ không tệ hơn $\pi$, nhưng chưa chắc đã tối ưu.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài:

1. Vì sao đánh giá và cải thiện vừa "kéo nhau đi xa" vừa cùng dẫn đến lời giải tối ưu?
2. Lặp giá trị khác lặp chính sách ở đâu, và giống ở đâu?
3. Hãy nêu một tình huống mà bạn sẽ chọn cập nhật không đồng bộ, và cách bạn chọn trạng thái.
4. Quy hoạch động cần gì để chạy được, và điều gì khiến nó không dùng được?

## 11. Câu hỏi ôn tập

### Câu 1

So với một chính sách không tối ưu, giá trị của một trạng thái bất kỳ dưới chính sách tối ưu có quan hệ thế nào?

A. Luôn lớn hơn hẳn  
B. Lớn hơn hoặc bằng  
C. Luôn nhỏ hơn hẳn  
D. Nhỏ hơn hoặc bằng  

**Đáp án:** B. **Giải thích:** Chính sách tối ưu đạt giá trị lớn nhất ở mọi trạng thái. A sai vì một chính sách không tối ưu vẫn có thể hành động tối ưu từ một số trạng thái và bằng giá trị ở đó. C và D đi ngược định nghĩa tối ưu.

### Câu 2

Đúng hay sai: Một chính sách tham lam theo hàm giá trị của chính sách ngẫu nhiên đồng đều được bảo đảm là chính sách tối ưu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một bước cải thiện chỉ bảo đảm chính sách mới không tệ hơn chính sách cũ. Ở vài bài toán nhỏ, kết quả có thể tối ưu ngay, nhưng nói chung phải lặp thêm đánh giá và cải thiện.

### Câu 3

Đúng hay sai: Nếu $\pi'$ là chính sách tham lam theo $v_\pi$ thì $v_{\pi'}(s) \ge v_\pi(s)$ tại mọi trạng thái $s$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là nội dung của định lý cải thiện chính sách. Dấu bằng xảy ra ở mọi trạng thái khi $\pi$ đã tối ưu.

### Câu 4

Phát biểu nào mô tả đúng quan hệ giữa lặp giá trị và lặp chính sách?

A. Lặp chính sách là trường hợp riêng của lặp giá trị, với nhiều lượt quét hơn  
B. Lặp giá trị là trường hợp riêng của lặp chính sách, với đánh giá chạy đến hội tụ  
C. Cả hai đều là trường hợp riêng của lặp chính sách tổng quát  
D. Hai phương pháp độc lập, vì chỉ một trong hai có bước cải thiện chính sách  

**Đáp án:** C. **Giải thích:** Hai phương pháp khác nhau ở mức độ đánh giá trước khi cải thiện, và đều nằm trong khuôn GPI. A sai vì lặp giá trị không chứa lặp chính sách như trường hợp riêng theo cách đó. B sai vì lặp giá trị không đánh giá đến hội tụ. D sai vì lặp giá trị cũng cải thiện, thông qua phép $\max$.

### Câu 5

Những mô tả nào đúng về thuật toán quy hoạch động? (chọn nhiều)

A. Nó đồng bộ nếu quét một cách hệ thống toàn bộ không gian trạng thái trong mỗi lần lặp  
B. Nó không đồng bộ nếu không cập nhật tất cả trạng thái trong mỗi lần lặp  
C. Nó không đồng bộ nếu cập nhật một số trạng thái nhiều hơn các trạng thái khác  
D. Nó đồng bộ nếu chỉ cập nhật những trạng thái mà tác nhân vừa đi qua trong mỗi lần lặp  

**Đáp án:** A, B, C. **Giải thích:** Đồng bộ gắn với việc quét toàn bộ một cách đều đặn. Bỏ qua trạng thái hoặc cập nhật không đều là đặc điểm của phương pháp không đồng bộ. D sai vì chỉ cập nhật các trạng thái vừa đi qua là một cách làm không đồng bộ.

### Câu 6

Đúng hay sai: Lặp chính sách và lặp giá trị ở dạng chuẩn, mỗi lượt cập nhật lần lượt mọi trạng thái, là các thuật toán đồng bộ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả hai quét có hệ thống toàn bộ không gian trạng thái. Biến thể chọn trạng thái tùy ý mới được gọi là không đồng bộ.

### Câu 7

Nhận định nào đúng khi không gian trạng thái rất lớn?

A. Phương pháp không đồng bộ thường mở rộng quy mô tốt hơn phương pháp đồng bộ  
B. Phương pháp đồng bộ thường mở rộng quy mô tốt hơn vì cập nhật đều mọi trạng thái  
C. Hai loại mở rộng quy mô như nhau vì cùng dùng một công thức cập nhật giá trị  
D. Phương pháp không đồng bộ chỉ chạy được khi đã quét đồng bộ ít nhất một lượt đầy đủ  

**Đáp án:** A. **Giải thích:** Phương pháp không đồng bộ có thể tiến bộ mà không cần chờ hết một lượt quét, và dồn tính toán vào trạng thái quan trọng. B bỏ qua chi phí của mỗi lượt quét. C sai vì thứ tự và tần suất cập nhật ảnh hưởng lớn đến hiệu quả. D đặt ra một điều kiện không tồn tại.

### Câu 8

Vì sao các thuật toán quy hoạch động được xem là phương pháp lập kế hoạch?

A. Chúng học dần từ tương tác thử và sai với môi trường thật  
B. Chúng tính được hàm giá trị tối ưu, điều mà phương pháp học không làm được  
C. Chúng luôn xác định trước một chuỗi hành động cố định từ đầu đến cuối  
D. Chúng dùng một mô hình của môi trường để cải thiện chính sách  

**Đáp án:** D. **Giải thích:** Lập kế hoạch là dùng mô hình để tạo ra hoặc cải thiện chính sách. A mô tả việc học từ trải nghiệm. B sai vì phương pháp học cũng có thể ước lượng giá trị tối ưu. C sai vì kết quả là chính sách phụ thuộc trạng thái, không phải chuỗi hành động cố định.

### Câu 9

Cho một lưới 4×4 theo từng tập, $\gamma = 1$, hai ô góc trên trái và dưới phải là trạng thái kết thúc, mỗi bước có phần thưởng $-1$. Ô số 11 nằm ngay trên ô kết thúc góc dưới phải, và đi "xuống" từ ô 11 sẽ vào ô kết thúc đó một cách chắc chắn. Biết $v_\pi(11) = -14$ với $\pi$ là chính sách ngẫu nhiên đồng đều. Giá trị $q_\pi(11, \text{xuống})$ bằng bao nhiêu?

A. $-15$  
B. $-1$  
C. $0$  
D. $-14$  

**Đáp án:** B. **Giải thích:** $q_\pi(11, \text{xuống}) = -1 + v_\pi(\text{kết thúc}) = -1 + 0 = -1$. A cộng nhầm $v_\pi(11)$ vào phần thưởng. C bỏ quên phần thưởng của bước đi. D là giá trị trạng thái, lấy trung bình trên cả bốn hành động.

### Câu 10

Trong một lưới theo từng tập, $\gamma = 1$, mỗi bước có phần thưởng $-1$, người ta thêm ô số 15. Từ ô 15, các hành động trái, lên, phải, xuống dẫn chắc chắn đến ô 12, ô 13, ô 14 và chính ô 15. Chính sách $\pi$ chọn mỗi hành động với xác suất bằng nhau. Biết $v_\pi(12) = -22$, $v_\pi(13) = -20$, $v_\pi(14) = -14$. Giá trị $v_\pi(15)$ bằng bao nhiêu?

A. $-15$  
B. $-21$  
C. $-20$  
D. $-24$  

**Đáp án:** C. **Giải thích:** Phương trình Bellman cho $v_\pi(15) = -1 + \tfrac{1}{4}\big(-22 - 20 - 14 + v_\pi(15)\big)$, suy ra $\tfrac{3}{4} v_\pi(15) = -15$, nên $v_\pi(15) = -20$. A bỏ sót số hạng chứa chính $v_\pi(15)$ ở vế phải. B và D không thỏa phương trình.

### Câu 11

Tự luận ngắn: Lặp giá trị rút gọn hai bước của lặp chính sách như thế nào?

**Đáp án:** Lặp giá trị chỉ đánh giá một lượt quét và gộp bước cải thiện vào cùng phép cập nhật bằng cách lấy giá trị lớn nhất trên các hành động. Chính sách được rút ra bằng $\arg\max$ sau khi hàm giá trị đã gần hội tụ.

## 12. Tóm tắt kiến thức

- GPI là việc xen kẽ đánh giá và cải thiện với mức độ tùy chọn; không bước nào cần hoàn hảo.
- Lặp giá trị cập nhật $V(s)$ bằng $\max$ trên các hành động, dừng khi $\Delta < \theta$, rồi lấy chính sách tham lam.
- Phương pháp đồng bộ quét toàn bộ trạng thái; không đồng bộ cập nhật linh hoạt nhưng không bỏ rơi vĩnh viễn trạng thái nào.
- Quy hoạch động có thời gian đa thức theo số trạng thái và hành động, hiệu quả hơn nhiều so với duyệt chính sách.
- Giới hạn chính là cần mô hình và lời nguyền số chiều.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng, phần lặp chính sách tổng quát và quy hoạch động.
- Đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, chương Dynamic Programming; các khái niệm Bellman optimality equation, asynchronous dynamic programming, prioritized sweeping, real-time dynamic programming.

## 14. Bài học tiếp theo

Học tiếp bài [Thực hành: bandit và quy hoạch động bằng Python](./04-thuc-hanh-bandit-va-quy-hoach-dong-bang-python.md) để tự cài đặt các thuật toán và quan sát chúng hội tụ.

<!-- KIEM-TRA: Câu 3 sửa đề bị lặp vế thành một bất đẳng thức tại mọi trạng thái. Câu 9 và 10 thiếu hình lưới nên được dựng lại theo ví dụ lưới 4x4 của Sutton và Barto (Example 4.1, Exercise 4.2); ở câu 10, đáp án theo cách dựng này là -20, không nằm trong các phương án gốc từ -21 đến -25, nên cần đối chiếu nếu có hình gốc. Câu 1, 4, 8 gốc ghi chọn nhiều nhưng chỉ có một đáp án đúng nên chuyển thành chọn một. Số câu là 11 để giữ đủ 10 câu gốc và thêm 1 câu tự luận. -->
