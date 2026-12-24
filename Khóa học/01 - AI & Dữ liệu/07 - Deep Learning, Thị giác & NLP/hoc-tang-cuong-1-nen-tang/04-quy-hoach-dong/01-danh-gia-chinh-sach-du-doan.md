---
id: "rl1--13"
title: "Đánh giá chính sách (dự đoán)"
description: "Sau bài này bạn tính được hàm giá trị của một chính sách cho trước bằng thuật toán đánh giá chính sách lặp, khi đã biết mô hình của MDP."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "dynamic-programming", "policy-evaluation", "bellman-equation"]
objectives:
  - "Phân biệt bài toán đánh giá chính sách (dự đoán) với bài toán điều khiển"
  - "Giải thích cách quy hoạch động biến phương trình Bellman thành quy tắc cập nhật lặp"
  - "Vận dụng thuật toán đánh giá chính sách lặp để tính tay giá trị trạng thái của một MDP nhỏ"
  - "Liệt kê điều kiện sử dụng và giới hạn của quy hoạch động cổ điển"
prerequisites:
  - "Bài trước: Ôn tập: Hàm giá trị và phương trình Bellman"
assessment: true
---

# Đánh giá chính sách (dự đoán)

> [!SUMMARY] Tóm tắt nhanh
> Muốn cải thiện một cách hành động, trước hết phải biết nó tốt đến đâu. Bài này dùng phương trình Bellman làm quy tắc cập nhật lặp để tính giá trị của mọi trạng thái dưới một chính sách cho trước.

## 1. Tổng quan

Bạn đã biết hàm giá trị $v_\pi$ là gì và nó thỏa phương trình Bellman. Câu hỏi còn lại là làm sao tính ra các con số cụ thể cho từng trạng thái. **Dynamic programming** (quy hoạch động, viết tắt DP) trả lời câu hỏi này khi ta biết mô hình của môi trường. Bài mở đầu module Quy hoạch động bằng việc đầu tiên: đánh giá một chính sách đã cho. Việc tìm chính sách tốt hơn dựa trực tiếp trên kết quả đó.

## 2. Mục tiêu học tập

- [ ] Phân biệt được bài toán đánh giá chính sách (dự đoán) với bài toán điều khiển.
- [ ] Giải thích được cách quy hoạch động biến phương trình Bellman thành quy tắc cập nhật lặp.
- [ ] Vận dụng được thuật toán đánh giá chính sách lặp để tính tay giá trị trạng thái của một MDP nhỏ.
- [ ] Liệt kê được điều kiện sử dụng và giới hạn của quy hoạch động cổ điển.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Hàm giá trị và phương trình Bellman](../03-ham-gia-tri-va-bellman/04-on-tap-ham-gia-tri-va-phuong-trinh-bellman.md).

Hai khái niệm cần nhớ:

- **Policy** (chính sách) $\pi(a \mid s)$: xác suất tác nhân chọn hành động $a$ khi đang ở trạng thái $s$.
- **Mô hình của MDP** $p(s', r \mid s, a)$: xác suất môi trường chuyển sang trạng thái $s'$ và trả phần thưởng $r$, khi tác nhân làm $a$ ở $s$.

## 4. Thử đoán trước

1. Một chính sách đi ngẫu nhiên trong mê cung thì "giá trị" của mỗi ô nên được hiểu là gì?
2. Giá trị của một ô phụ thuộc vào giá trị các ô kế bên, mà các ô đó cũng chưa biết. Bạn sẽ bắt đầu tính từ đâu?
3. Nếu bạn biết chính xác luật của môi trường, bạn có cần cho tác nhân chơi thử để học giá trị không?

## 5. Kiến thức cốt lõi

### 5.1. Hai bài toán: dự đoán và điều khiển

**Policy evaluation** (đánh giá chính sách), còn gọi là **prediction** (dự đoán), là xác định hàm giá trị trạng thái $v_\pi$ cho một chính sách cụ thể $\pi$. Chính sách được giữ nguyên. Ta chỉ hỏi: nếu cứ hành động theo nó thì mỗi trạng thái đáng giá bao nhiêu?

**Control** (điều khiển) là tìm một chính sách đạt được nhiều phần thưởng nhất có thể. Nói theo hàm giá trị, đó là tìm chính sách tối đa hóa hàm giá trị.

| Tiêu chí | Đánh giá chính sách | Điều khiển |
|---|---|---|
| Đầu vào | MDP và một chính sách $\pi$ | MDP |
| Đầu ra | Hàm giá trị $v_\pi$ | Chính sách tối ưu $\pi_*$ |
| Chính sách có thay đổi không | Không | Có, được cải thiện dần |
| Vai trò | Bước cần thiết đầu tiên | Mục tiêu cuối cùng của học tăng cường |

Đánh giá là bước đầu tiên vì không đo được một chính sách thì không biết thay đổi nào làm nó tốt lên. Điều khiển là đích đến vì thứ ta thật sự muốn là một tác nhân hành động tốt.

### 5.2. Điều khiển nhìn như một chuỗi cải thiện

Bài toán điều khiển có thể hình dung như sau:

1. Sửa một chính sách để được chính sách mới **tốt hơn thực sự**, nghĩa là không kém ở trạng thái nào và hơn ở ít nhất một trạng thái.
2. Lặp lại việc đó để có một chuỗi chính sách ngày càng tốt.
3. Đến lúc không còn cải thiện được nữa, chính sách đang có là một chính sách tối ưu.

```mermaid
flowchart LR
    A["Chính sách hiện tại"] --> B["Đánh giá để có hàm giá trị"]
    B --> C["Cải thiện chính sách"]
    C --> D{"Có tốt hơn thực sự không"}
    D -->|"Có"| A
    D -->|"Không"| E["Chính sách tối ưu"]
```

Ô "đánh giá" trong sơ đồ là nội dung của bài này. Cách thực hiện bước cải thiện thuộc về bài Lặp chính sách.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Kết luận "không cải thiện được thì đã tối ưu" không đúng với mọi kiểu sửa đổi. Nó đúng khi bước cải thiện là chọn hành động tham lam theo $v_\pi$ ở mọi trạng thái. Nếu bạn chỉ thử vài thay đổi ngẫu nhiên và không thấy tốt hơn, chính sách vẫn có thể còn xa mức tối ưu.

### 5.3. Ý tưởng của quy hoạch động

Quy hoạch động lấy các phương trình Bellman và biến chúng thành thuật toán lặp, dùng được cho cả đánh giá chính sách lẫn điều khiển.

Trước hết, nhắc lại định nghĩa. **Return** (lợi tức) là tổng phần thưởng có chiết khấu từ thời điểm $t$:

$$G_t = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1} = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \cdots$$

Giá trị trạng thái là kỳ vọng của lợi tức khi xuất phát từ $s$ và theo $\pi$:

$$v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$$

Phương trình Bellman viết lại kỳ vọng này qua giá trị của trạng thái kế tiếp:

$$v_\pi(s) = \sum_a \pi(a \mid s) \sum_{s', r} p(s', r \mid s, a)\,\big[r + \gamma v_\pi(s')\big]$$

Đọc từ trái sang phải: lấy trung bình theo các hành động mà chính sách có thể chọn, rồi theo các kết quả mà môi trường có thể trả về. Mỗi kết quả đóng góp phần thưởng ngay cộng giá trị đã chiết khấu của nơi đến.

### 5.4. Từ phương trình thành quy tắc cập nhật

Phương trình Bellman là điều kiện mà đáp số đúng phải thỏa. Ta chưa biết $v_\pi$, nên bắt đầu bằng một ước lượng $v_0$ bất kỳ. Sau đó dùng vế phải của phương trình, với ước lượng cũ, để tạo ước lượng mới:

$$v_{k+1}(s) = \mathbb{E}_\pi\big[R_{t+1} + \gamma v_k(S_{t+1}) \mid S_t = s\big] = \sum_a \pi(a \mid s) \sum_{s', r} p(s', r \mid s, a)\,\big[r + \gamma v_k(s')\big]$$

Ở đây $k$ đếm số vòng lặp. Một lượt cập nhật đủ mọi trạng thái gọi là một **sweep** (lượt quét). Khi $k$ tăng, $v_k$ tiến dần về $v_\pi$. Nếu đến một lúc $v_{k+1}$ bằng đúng $v_k$ ở mọi trạng thái thì $v_k$ thỏa phương trình Bellman, tức nó chính là $v_\pi$.

Thuật toán này gọi là **iterative policy evaluation** (đánh giá chính sách lặp).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Các công thức cập nhật trong tài liệu khóa học viết $r + v(s')$, không có hệ số chiết khấu. Dạng tổng quát là $r + \gamma v(s')$. Dạng thiếu $\gamma$ chỉ đúng khi $\gamma = 1$, thường dùng cho bài toán theo tập chắc chắn sẽ kết thúc.

### 5.5. Thuật toán

Đầu vào:

- Chính sách $\pi$ cần đánh giá.
- Mô hình $p(s', r \mid s, a)$ của MDP.

Tham số: một ngưỡng nhỏ $\theta > 0$, quyết định khi nào dừng.

Khởi tạo: đặt $V(s)$ tùy ý cho mọi trạng thái $s$, riêng trạng thái kết thúc phải có $V = 0$.

Vòng lặp:

1. Đặt $\Delta = 0$ ở đầu mỗi lượt quét.
2. Với mỗi trạng thái không kết thúc $s$:
   - Lưu giá trị cũ: $v = V(s)$.
   - Cập nhật: $V(s) = \sum_a \pi(a \mid s) \sum_{s', r} p(s', r \mid s, a)\,[r + \gamma V(s')]$.
   - Ghi lại thay đổi lớn nhất: $\Delta = \max(\Delta, \lvert v - V(s) \rvert)$.
3. Nếu $\Delta < \theta$ thì dừng, ngược lại quay về bước 1.

Đầu ra là $V$, một xấp xỉ của $v_\pi$.

Đoạn mã sau cài đặt đúng thuật toán trên. `P[s][a]` là danh sách các bộ ba gồm xác suất, trạng thái kế tiếp và phần thưởng.

```python
def policy_evaluation(P, policy, terminal, gamma=1.0, theta=1e-6):
    V = {s: 0.0 for s in P}
    V[terminal] = 0.0
    while True:
        delta = 0.0
        for s in P:
            old = V[s]
            new = 0.0
            for a, pi_a in policy[s].items():
                for prob, s_next, reward in P[s][a]:
                    new += pi_a * prob * (reward + gamma * V[s_next])
            V[s] = new
            delta = max(delta, abs(old - new))
        if delta < theta:
            return V
```

## 6. Giải thích chi tiết

### Vì sao không giải thẳng phương trình

Với $n$ trạng thái, phương trình Bellman cho ta $n$ phương trình tuyến tính với $n$ ẩn. Về nguyên tắc có thể giải trực tiếp bằng đại số tuyến tính. Với vài trạng thái thì cách đó rất gọn. Khi số trạng thái lớn, giải trực tiếp tốn nhiều bộ nhớ và phép tính. Cách lặp chỉ cần duyệt từng trạng thái, và có thể dừng sớm khi độ chính xác đã đủ dùng.

### Một mảng hay hai mảng

Công thức với $v_k$ và $v_{k+1}$ gợi ý dùng hai mảng: tính toàn bộ mảng mới từ mảng cũ, rồi mới thay. Thuật toán ở mục 5.5 chỉ dùng một mảng và ghi đè ngay, gọi là cập nhật **in-place** (tại chỗ). Trạng thái quét sau được dùng luôn giá trị mới của trạng thái quét trước. Cả hai cách đều hội tụ về $v_\pi$. Cách tại chỗ thường nhanh hơn, nhưng các giá trị trung gian phụ thuộc thứ tự quét.

### Khi nào chắc chắn hội tụ

Phép lặp hội tụ khi $v_\pi$ hữu hạn và xác định duy nhất. Điều này được bảo đảm nếu $\gamma < 1$, hoặc nếu từ mọi trạng thái, đi theo $\pi$ chắc chắn sẽ tới trạng thái kết thúc. Nếu $\gamma = 1$ mà chính sách có thể đi vòng mãi và liên tục nhận phần thưởng âm, giá trị sẽ giảm không giới hạn.

> [!WARNING] Cảnh báo
> $\Delta < \theta$ chỉ nói rằng lượt quét vừa rồi thay đổi ít. Nó không bảo đảm $V$ cách $v_\pi$ ít hơn $\theta$. Khi phép lặp tiến chậm, sai số thật có thể lớn hơn $\theta$ nhiều lần. Hãy chọn $\theta$ đủ nhỏ.

### Khi nào dùng được quy hoạch động

DP được dùng để tính hàm giá trị và chính sách tối ưu **dựa trên một mô hình của MDP**. Nó không tương tác với môi trường: tác nhân không thử hành động nào cả, chỉ tính toán trên các xác suất đã biết.

Vì vậy DP cổ điển không phù hợp với nhiều bài toán thực tế, nơi ta không biết $p(s', r \mid s, a)$ và phải học qua trải nghiệm. Số trạng thái quá lớn cũng là rào cản, vì mỗi lượt quét phải đi qua tất cả.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Nói "không nên dùng DP cho bài toán thực tế" là quá rộng. Bài toán thực tế có mô hình đáng tin và số trạng thái vừa phải vẫn dùng DP được. Trở ngại là thiếu mô hình hoặc không gian trạng thái quá lớn.

### Vì sao vẫn phải học

DP giúp bạn hiểu các thuật toán học tăng cường khác. Hầu hết chúng có thể được xem là cách **xấp xỉ quy hoạch động khi không có mô hình**. Thay vì lấy trung bình chính xác trên mọi kết quả, chúng ước lượng trung bình đó từ các mẫu thu được khi tương tác.

> [!TIP] Mẹo
> Mỗi khi gặp một thuật toán mới, hãy hỏi hai câu. Nó đang đánh giá hay đang điều khiển? Phần nào của phép cập nhật Bellman được thay bằng mẫu?

## 7. Ví dụ minh họa

Ví dụ minh họa: một robot ở hành lang có hai ô, A rồi đến B. Bên phải B là cửa ra, tức trạng thái kết thúc T.

- Ở A: đi phải thì tới B; đi trái thì đụng tường và ở lại A.
- Ở B: đi phải thì ra cửa T; đi trái thì về A.
- Mỗi bước nhận phần thưởng $-1$. Lấy $\gamma = 1$.
- Chính sách cần đánh giá: ở mỗi ô, chọn trái hoặc phải với xác suất 0,5.

**Bước 1: viết quy tắc cập nhật.** Môi trường ở đây tất định, nên tổng theo $(s', r)$ chỉ còn một số hạng cho mỗi hành động.

$$V(A) = 0{,}5\,[-1 + V(A)] + 0{,}5\,[-1 + V(B)]$$

$$V(B) = 0{,}5\,[-1 + V(A)] + 0{,}5\,[-1 + V(T)], \quad V(T) = 0$$

**Bước 2: khởi tạo** $V(A) = V(B) = 0$.

**Bước 3: lượt quét thứ nhất**, cập nhật A trước rồi tới B.

- $V(A) = 0{,}5(-1 + 0) + 0{,}5(-1 + 0) = -1$.
- $V(B) = 0{,}5(-1 + (-1)) + 0{,}5(-1 + 0) = -1{,}5$. Chỗ này dùng ngay $V(A) = -1$ vừa tính, vì ta cập nhật tại chỗ.

**Bước 4: quét tiếp** và theo dõi $\Delta$ (số tính tay).

| Lượt quét | $V(A)$ | $V(B)$ | $\Delta$ |
|---|---|---|---|
| 0 | 0 | 0 | chưa có |
| 1 | -1 | -1,5 | 1,5 |
| 2 | -2,25 | -2,125 | 1,25 |
| 3 | -3,1875 | -2,59375 | 0,9375 |

**Bước 5: kiểm tra đích đến.** Hệ chỉ có hai ẩn nên giải tay được. Phương trình của A rút gọn thành $V(A) = V(B) - 2$. Phương trình của B là $V(B) = -1 + 0{,}5\,V(A)$. Suy ra $v_\pi(A) = -6$ và $v_\pi(B) = -4$.

Ý nghĩa: đi ngẫu nhiên từ A, trung bình robot mất 6 bước mới ra được cửa; từ B mất 4 bước. B có giá trị cao hơn vì gần cửa hơn.

**Điều đáng chú ý:** nếu đặt $\theta = 1$, thuật toán dừng ngay sau lượt 3 vì $0{,}9375 < 1$. Lúc đó $V(A) \approx -3{,}19$, còn rất xa $-6$. Ngưỡng lớn khiến thuật toán dừng khi ước lượng chưa dùng được.

**So với cách hai mảng:** lượt 1 cho $V(A) = -1$ và $V(B) = -1$; lượt 2 cho $V(A) = -2$ và $V(B) = -1{,}5$. Trong ví dụ này nó tiến chậm hơn cách tại chỗ.

## 8. Thực hành

Một MDP có hai trạng thái X, Y và trạng thái kết thúc T. Lấy $\gamma = 0{,}9$.

- Ở X, chính sách chọn "chờ" với xác suất 0,5: ở lại X, thưởng 0.
- Ở X, chính sách chọn "đi" với xác suất 0,5: sang Y, thưởng 2.
- Ở Y chỉ có một hành động: tới T, thưởng 10.

Khởi tạo mọi giá trị bằng 0 rồi làm các việc sau:

- [ ] Viết quy tắc cập nhật cho $V(X)$ và $V(Y)$.
- [ ] Chạy 3 lượt quét tại chỗ theo thứ tự X rồi Y, ghi $\Delta$ của từng lượt.
- [ ] Tìm giá trị đúng $v_\pi(X)$ và $v_\pi(Y)$.
- [ ] Chạy lượt quét đầu theo thứ tự Y rồi X và nhận xét.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Quy tắc cập nhật:**

$$V(X) = 0{,}5\,[0 + 0{,}9\,V(X)] + 0{,}5\,[2 + 0{,}9\,V(Y)]$$

$$V(Y) = 10 + 0{,}9 \cdot 0 = 10$$

**Ba lượt quét, thứ tự X rồi Y:**

| Lượt quét | $V(X)$ | $V(Y)$ | $\Delta$ |
|---|---|---|---|
| 1 | 1 | 10 | 10 |
| 2 | 5,95 | 10 | 4,95 |
| 3 | 8,1775 | 10 | 2,2275 |

**Giá trị đúng:** $v_\pi(Y) = 10$. Với X, giải $V(X) = 0{,}45\,V(X) + 5{,}5$ được $v_\pi(X) = 10$.

**Thứ tự Y rồi X:** lượt đầu cho $V(Y) = 10$, sau đó $V(X) = 0{,}5 \cdot 0 + 0{,}5\,(2 + 9) = 5{,}5$. Kết quả gần đích hơn nhiều so với $V(X) = 1$. Cập nhật trạng thái gần cuối trước giúp thông tin về phần thưởng lan ngược nhanh hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đánh giá chính sách với điều khiển** — đánh giá giữ nguyên $\pi$ và chỉ tính $v_\pi$; điều khiển mới thay đổi chính sách. Trong phép cập nhật đánh giá có tổng theo $\pi(a \mid s)$, không có phép chọn giá trị lớn nhất.
- **Nhầm $V$ với $v_\pi$** — $V$ là ước lượng đang được cập nhật, $v_\pi$ là giá trị đúng. Vài lượt quét đầu có thể cho $V$ rất xa $v_\pi$.
- **Nhầm cách đặt $\Delta$** — phải đặt lại $\Delta = 0$ ở đầu mỗi lượt quét. Nếu chỉ đặt một lần trước vòng lặp, $\Delta$ không bao giờ giảm và thuật toán có thể không dừng.
- **Nhầm trạng thái kết thúc với trạng thái thường** — các trạng thái khác được khởi tạo tùy ý, còn trạng thái kết thúc phải bằng 0 và không cập nhật. Khởi tạo sai ở đây làm lệch giá trị của các trạng thái dẫn đến nó.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, không nhìn lại bài:

1. Đánh giá chính sách trả lời câu hỏi gì, và vì sao phải làm nó trước khi điều khiển?
2. Phương trình Bellman khác quy tắc cập nhật lặp ở điểm nào?
3. Quy hoạch động cần biết gì về môi trường, và vì sao nó không cần tác nhân chơi thử?
4. Điều kiện dừng $\Delta < \theta$ bảo đảm được điều gì và không bảo đảm được điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong học tăng cường, nhiệm vụ đánh giá chính sách (policy evaluation) là gì?

A. Tìm chính sách thu được nhiều phần thưởng nhất  
B. Xác định hàm giá trị của một chính sách cho trước  
C. Ước lượng xác suất chuyển trạng thái của môi trường  
D. Sửa chính sách hiện tại thành chính sách tốt hơn  

**Đáp án:** B. **Giải thích:** Đánh giá chính sách giữ nguyên chính sách và tính giá trị của nó. A và D thuộc bài toán điều khiển. C là việc xây dựng mô hình môi trường, không phải đánh giá chính sách.

### Câu 2

Những phát biểu nào mô tả đúng nhiệm vụ điều khiển (control) trong học tăng cường? (chọn nhiều)

A. Tìm một chính sách đạt được phần thưởng cao nhất có thể  
B. Tính giá trị mỗi trạng thái khi chính sách được giữ cố định  
C. Tìm một chính sách làm hàm giá trị đạt tối đa  
D. Xác định môi trường sẽ chuyển sang trạng thái nào tiếp theo  

**Đáp án:** A, C. **Giải thích:** A và C là hai cách nói của cùng một mục tiêu: tìm chính sách tốt nhất. B là đánh giá chính sách. D thuộc về mô hình môi trường.

### Câu 3

Câu nào mô tả đúng vai trò của đánh giá chính sách và của điều khiển?

A. Đánh giá là mục tiêu cuối cùng, còn điều khiển là bước chuẩn bị cho nó  
B. Hai việc độc lập với nhau, nên điều khiển không cần đến hàm giá trị  
C. Đánh giá chỉ cần làm sau khi đã tìm được chính sách tối ưu  
D. Đánh giá là bước cần thiết đầu tiên, điều khiển là mục tiêu cuối cùng  

**Đáp án:** D. **Giải thích:** Phải đo được một chính sách thì mới biết cách cải thiện nó, còn đích của học tăng cường là chính sách tốt nhất. A đảo ngược hai vai trò. B sai vì điều khiển bằng quy hoạch động dựa trên hàm giá trị. C sai vì đánh giá được dùng ngay trong quá trình đi tìm chính sách tối ưu.

### Câu 4

Thuật toán quy hoạch động cho MDP hoạt động dựa trên nguyên lý nào?

A. Thử hành động ngẫu nhiên rồi lấy trung bình phần thưởng nhận được  
B. Lưu lại mọi quỹ đạo đã đi và chọn quỹ đạo có lợi tức lớn nhất  
C. Biến các phương trình Bellman thành quy tắc cập nhật lặp  
D. Huấn luyện mô hình dự đoán hành động từ dữ liệu được gán nhãn  

**Đáp án:** C. **Giải thích:** Quy hoạch động dùng phương trình Bellman để định nghĩa các thuật toán lặp cho cả đánh giá và điều khiển. A và B dựa trên trải nghiệm thu được khi tương tác, điều mà quy hoạch động không làm. D là học có giám sát.

### Câu 5

Đúng hay sai: Quy hoạch động cổ điển học hàm giá trị bằng cách cho tác nhân tương tác trực tiếp với môi trường.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quy hoạch động cổ điển tính toán trên mô hình $p(s', r \mid s, a)$ đã biết, không cần tác nhân thử hành động. Vì vậy nó không áp dụng trực tiếp được khi thiếu mô hình.

### Câu 6

Giả sử một nhóm kỹ sư học quy hoạch động dù bài toán của họ không có mô hình môi trường. Lý do nào sau đây cho thấy việc học này vẫn hữu ích?

A. Phần lớn thuật toán học tăng cường có thể xem là xấp xỉ quy hoạch động không cần mô hình  
B. Quy hoạch động tự thu thập được mô hình môi trường trong lúc đang chạy các lượt quét  
C. Quy hoạch động luôn chạy nhanh như nhau, dù không gian trạng thái lớn đến đâu đi nữa  
D. Quy hoạch động thay được mọi phương pháp khác khi ta chỉ có dữ liệu tương tác  

**Đáp án:** A. **Giải thích:** Hiểu quy hoạch động giúp hiểu các thuật toán khác. B sai vì quy hoạch động cần mô hình có sẵn. C sai vì chi phí mỗi lượt quét tăng theo số trạng thái. D sai vì chỉ có dữ liệu tương tác thì không chạy được quy hoạch động cổ điển.

### Câu 7

Ở trạng thái s, chính sách chọn hành động thứ nhất với xác suất 0,25 và hành động thứ hai với xác suất 0,75. Hành động thứ nhất chắc chắn cho thưởng 4 và đến trạng thái có ước lượng giá trị 10. Hành động thứ hai chắc chắn cho thưởng 0 và đến trạng thái có ước lượng giá trị 2. Với hệ số chiết khấu 0,5, giá trị mới của s sau một lần cập nhật đánh giá chính sách là bao nhiêu?

A. 1,0  
B. 5,0  
C. 7,0  
D. 3,0  

**Đáp án:** D. **Giải thích:** Hành động thứ nhất đóng góp $4 + 0{,}5 \cdot 10 = 9$, hành động thứ hai đóng góp $0 + 0{,}5 \cdot 2 = 1$. Giá trị mới là $0{,}25 \cdot 9 + 0{,}75 \cdot 1 = 3$. A bỏ mất giá trị trạng thái kế tiếp, B quên hệ số chiết khấu, C gán nhầm xác suất giữa hai hành động.

### Câu 8

Trong thuật toán đánh giá chính sách lặp, đại lượng $\Delta$ và ngưỡng $\theta$ được dùng để làm gì?

**Đáp án:** $\Delta$ ghi lại thay đổi lớn nhất của giá trị trạng thái trong một lượt quét, và được đặt lại bằng 0 ở đầu mỗi lượt. Thuật toán dừng khi $\Delta < \theta$, tức các ước lượng gần như không còn thay đổi, nhưng điều đó không bảo đảm sai số so với $v_\pi$ nhỏ hơn $\theta$.

## 12. Tóm tắt kiến thức

- Đánh giá chính sách (dự đoán) tính $v_\pi$ cho một chính sách cố định; điều khiển đi tìm chính sách tối đa hóa hàm giá trị.
- Đánh giá là bước cần thiết đầu tiên, điều khiển là mục tiêu cuối cùng.
- Quy hoạch động biến phương trình Bellman thành phép cập nhật $v_{k+1}$ từ $v_k$.
- Thuật toán quét mọi trạng thái cho đến khi thay đổi lớn nhất nhỏ hơn $\theta$; trạng thái kết thúc luôn bằng 0.
- DP cổ điển cần mô hình của MDP và không tương tác với môi trường.
- Nhiều thuật toán học tăng cường là cách xấp xỉ DP khi không có mô hình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng.
- Đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, chương Dynamic Programming; các khái niệm iterative policy evaluation, Bellman expectation equation, bootstrapping.

## 14. Bài học tiếp theo

Tiếp theo: [Lặp chính sách (điều khiển)](./02-lap-chinh-sach-dieu-khien.md). Khi đã tính được $v_\pi$, bạn sẽ dùng nó để tạo ra chính sách tốt hơn và lặp lại cho đến khi đạt tối ưu.
