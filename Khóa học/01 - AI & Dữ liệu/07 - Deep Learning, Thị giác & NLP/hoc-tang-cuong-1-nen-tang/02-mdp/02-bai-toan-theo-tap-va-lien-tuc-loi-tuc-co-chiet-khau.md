---
id: "rl1--07"
title: "Bài toán theo tập và liên tục, lợi tức có chiết khấu"
description: "Sau bài này bạn phân biệt được bài toán theo tập với bài toán liên tục, và tính được lợi tức có chiết khấu của một chuỗi phần thưởng."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "episodic-tasks", "continuing-tasks", "discounted-return"]
objectives:
  - "Phân biệt bài toán theo tập và bài toán liên tục qua ví dụ cụ thể"
  - "Tính lợi tức của một chuỗi phần thưởng bằng công thức truy hồi"
  - "Giải thích ảnh hưởng của hệ số chiết khấu γ đến hành vi của tác nhân"
  - "Chứng minh lợi tức có chiết khấu bị chặn khi phần thưởng bị chặn và γ nhỏ hơn 1"
prerequisites:
  - "Bài trước: Quá trình quyết định Markov và mục tiêu học tăng cường"
assessment: true
---

# Bài toán theo tập và liên tục, lợi tức có chiết khấu

> [!SUMMARY] Tóm tắt nhanh
> Có những tương tác kết thúc được, như một ván cờ, và có những tương tác không bao giờ dừng, như điều khiển nhiệt độ. Bài này cho thấy cách định nghĩa "tổng phần thưởng tương lai" để nó có ý nghĩa trong cả hai trường hợp.

## 1. Tổng quan

Trong học tăng cường, tác nhân không chỉ muốn phần thưởng ngay trước mắt mà muốn tổng phần thưởng về lâu dài càng lớn càng tốt. Tổng đó được gọi là **return** (lợi tức). Cách tính lợi tức phụ thuộc vào việc tương tác có điểm kết thúc hay không. Nếu không có điểm kết thúc, phép cộng đơn giản có thể lớn vô hạn, nên ta cần **discount factor** (hệ số chiết khấu) $\gamma$. Công thức lợi tức ở đây là nền để định nghĩa hàm giá trị và phương trình Bellman ở module sau.

## 2. Mục tiêu học tập

- [ ] Phân biệt bài toán theo tập và bài toán liên tục qua ví dụ cụ thể
- [ ] Tính lợi tức của một chuỗi phần thưởng bằng công thức truy hồi
- [ ] Giải thích ảnh hưởng của hệ số chiết khấu γ đến hành vi của tác nhân
- [ ] Chứng minh lợi tức có chiết khấu bị chặn khi phần thưởng bị chặn và γ nhỏ hơn 1

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Quá trình quyết định Markov và mục tiêu học tăng cường](./01-qua-trinh-quyet-dinh-markov-va-muc-tieu-hoc-tang.md).

Hai điều cần nhớ:

- Ở mỗi bước thời gian $t$, tác nhân thấy trạng thái $S_t$, chọn hành động $A_t$, rồi nhận phần thưởng $R_{t+1}$ và trạng thái mới $S_{t+1}$.
- Mục tiêu của tác nhân là tối đa hóa giá trị kỳ vọng của tổng phần thưởng nhận được.

## 4. Thử đoán trước

1. Một ván cờ vua và việc giữ nhiệt độ cho một tòa nhà khác nhau ở điểm nào, nếu xét về thời điểm kết thúc?
2. Nếu mỗi bước đều được +1 và tương tác kéo dài mãi, tổng phần thưởng bằng bao nhiêu?
3. Bạn chọn nhận 10 điểm ngay bây giờ hay 10 điểm sau 100 bước? Một tác nhân cần gì để cũng có sự ưu tiên đó?

## 5. Kiến thức cốt lõi

### 5.1. Bài toán theo tập

**Episodic task** (bài toán theo tập) là bài toán mà tương tác tự nhiên chia thành các **episode** (tập). Mỗi tập có hai đặc điểm:

- Tập phải kết thúc tại một **terminal state** (trạng thái kết thúc).
- Tập tiếp theo bắt đầu độc lập với cách tập trước đã kết thúc.

Cờ vua là ví dụ điển hình. Một ván cờ là một tập. Ván nào cũng bắt đầu từ cùng một trạng thái, với các quân được xếp lại. Ván kết thúc khi có chiếu hết, hòa hoặc một bên xin thua. Thua ván này không làm bàn cờ của ván sau khác đi.

### 5.2. Lợi tức trong bài toán theo tập

Gọi $T$ là thời điểm tập kết thúc. Lợi tức tại thời điểm $t$, ký hiệu $G_t$, là tổng các phần thưởng nhận được sau $t$:

$$G_t = R_{t+1} + R_{t+2} + \dots + R_T$$

Tổng này có hữu hạn số hạng nên luôn là một số hữu hạn. $T$ có thể khác nhau giữa các tập: ván cờ này dài 20 nước, ván khác dài 80 nước. Vì môi trường và hành động có thể ngẫu nhiên, $G_t$ là biến ngẫu nhiên. Do đó tác nhân tối đa hóa kỳ vọng $\mathbb{E}[G_t]$.

### 5.3. Bài toán liên tục

**Continuing task** (bài toán liên tục) là bài toán không chia được thành các tập độc lập. Tương tác diễn ra liên tục và không có trạng thái kết thúc.

Ví dụ là một bộ điều chỉnh nhiệt thông minh cho một tòa nhà. Nó không bao giờ ngừng tương tác với môi trường.

| Thành phần | Nội dung |
|---|---|
| Trạng thái | Nhiệt độ hiện tại, thời gian trong ngày, số người trong tòa nhà |
| Hành động | Bật hoặc tắt lò sưởi |
| Phần thưởng | −1 mỗi lần có người phải chỉnh nhiệt độ bằng tay, 0 trong các trường hợp khác |
| Mục tiêu | Học cách đoán trước sở thích của người dùng |

Phần thưởng âm đóng vai trò như lời phàn nàn. Muốn ít bị phạt, bộ điều chỉnh phải làm ấm đúng lúc, trước khi ai đó phải tự tay chỉnh.

### 5.4. Lợi tức có chiết khấu

Trong bài toán liên tục không có $T$. Để tổng vẫn có nghĩa, ta nhân mỗi phần thưởng ở xa với một lũy thừa của $\gamma$, với $0 \le \gamma < 1$:

$$G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \dots = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}$$

Phần thưởng đến sau $k+1$ bước chỉ được tính bằng $\gamma^k$ lần giá trị của nó. Mục tiêu là tối đa hóa $\mathbb{E}[G_t]$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết lợi tức của bài toán liên tục dừng ở số hạng $\gamma^{T-t-1}R_T$. Bài toán liên tục không có thời điểm kết thúc $T$, nên công thức đúng là tổng vô hạn ở trên.

### 5.5. Công thức truy hồi

Đặt $\gamma$ làm thừa số chung từ số hạng thứ hai trở đi:

$$G_t = R_{t+1} + \gamma \left( R_{t+2} + \gamma R_{t+3} + \dots \right) = R_{t+1} + \gamma G_{t+1}$$

Lợi tức hiện tại gồm hai phần: phần thưởng ngay lập tức $R_{t+1}$, và lợi tức từ bước kế tiếp được chiết khấu một lần.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Trong đẳng thức này, $G_{t+1}$ là chính lợi tức từ bước $t+1$, một biến ngẫu nhiên. Nó chưa phải giá trị kỳ vọng. Kỳ vọng của lợi tức được dùng khi định nghĩa hàm giá trị.

### 5.6. Hai loại bài toán cạnh nhau

```mermaid
flowchart TD
    A["Tương tác có tự tách thành các tập không?"] -->|"Có"| B["Bài toán theo tập"]
    A -->|"Không"| C["Bài toán liên tục"]
    B --> D["Cộng phần thưởng đến thời điểm T"]
    C --> E["Tổng vô hạn có chiết khấu với γ nhỏ hơn 1"]
```

| Tiêu chí | Theo tập | Liên tục |
|---|---|---|
| Điểm kết thúc | Có trạng thái kết thúc | Không có |
| Số số hạng của $G_t$ | Hữu hạn | Vô hạn |
| Giá trị của $\gamma$ | $0 \le \gamma \le 1$ | $0 \le \gamma < 1$ |
| Ví dụ | Ván cờ vua | Điều chỉnh nhiệt độ |

## 6. Giải thích chi tiết

### Vì sao tổng có chiết khấu là hữu hạn

Giả sử mọi phần thưởng đều bị chặn, tức $\lvert R_t \rvert \le R_{max}$. Khi $\gamma < 1$:

$$\lvert G_t \rvert \le \sum_{k=0}^{\infty} \gamma^k R_{max} = \frac{R_{max}}{1-\gamma}$$

Đây là tổng của cấp số nhân. Ví dụ với $R_{max} = 1$ và $\gamma = 0{,}9$, lợi tức không thể vượt quá 10, dù tương tác kéo dài bao lâu. Điều kiện phần thưởng bị chặn là quan trọng: nếu phần thưởng tăng quá nhanh, chiết khấu có thể không đủ để tổng hội tụ.

### γ quyết định tầm nhìn của tác nhân

- $\gamma = 0$: $G_t = R_{t+1}$. Tác nhân chỉ quan tâm đến phần thưởng ngay lập tức.
- $\gamma$ nhỏ: phần thưởng xa mất giá rất nhanh, tác nhân thiển cận.
- $\gamma$ gần 1: phần thưởng tương lai được tính gần bằng phần thưởng hiện tại, tác nhân nhìn xa hơn.

Bảng sau (tính tay, làm tròn) cho thấy một phần thưởng đến muộn thêm 10 bước còn lại bao nhiêu phần giá trị:

| $\gamma$ | $\gamma^{10}$ |
|---|---|
| 0,5 | 0,001 |
| 0,9 | 0,35 |
| 0,99 | 0,90 |

> [!WARNING] Cảnh báo về γ bằng 1
> Khi $\gamma = 1$, mọi phần thưởng được cân như nhau. Điều này dùng được cho bài toán theo tập vì tổng có điểm dừng. Với bài toán liên tục, tổng có thể lớn vô hạn, và khi đó không thể so sánh hai cách hành động cùng cho tổng vô hạn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với $\gamma = 1$, phần thưởng hiện tại và tương lai có trọng số bằng nhau hoàn toàn, không chỉ "gần như" bằng nhau. Trường hợp "gần bằng" là khi $\gamma$ nhỏ hơn 1 nhưng sát 1.

### Khi nào chọn cách mô hình nào

Hãy hỏi: tương tác có điểm kết thúc tự nhiên, sau đó mọi thứ được đặt lại không? Nếu có, như một ván game hay một lượt đi trong mê cung, hãy mô hình theo tập. Nếu hệ thống chạy mãi và việc đang làm hôm nay ảnh hưởng đến ngày mai, hãy mô hình liên tục.

Bài toán theo tập cũng có thể dùng $\gamma < 1$, chẳng hạn khi muốn tác nhân về đích sớm.

> [!TIP] Mẹo tính lợi tức
> Với một tập đã kết thúc, hãy đặt $G_T = 0$ rồi tính lùi bằng $G_t = R_{t+1} + \gamma G_{t+1}$. Mỗi bước chỉ cần một phép nhân và một phép cộng.

Cách tính lùi viết bằng Python:

```python
def tinh_loi_tuc(rewards, gamma):
    """rewards = [R1, R2, ..., RT]; trả về [G0, G1, ..., GT]."""
    returns = [0.0] * (len(rewards) + 1)
    for t in range(len(rewards) - 1, -1, -1):
        returns[t] = rewards[t] + gamma * returns[t + 1]
    return returns


print(tinh_loi_tuc([1, 0, 2], gamma=0.5))  # [1.5, 1.0, 2.0, 0.0]
```

## 7. Ví dụ minh họa

Ví dụ minh họa: bộ điều chỉnh nhiệt dùng $\gamma = 0{,}9$. Trong một chuỗi quan sát, hai bước đầu không ai chỉnh tay, đến bước thứ ba có người phải chỉnh, sau đó không còn ai chỉnh nữa. Vậy $R_1 = 0$, $R_2 = 0$, $R_3 = -1$, và mọi phần thưởng sau đó bằng 0.

**Bước 1. Tìm điểm bắt đầu tính lùi.** Bài toán không có trạng thái kết thúc. Nhưng từ $R_4$ trở đi toàn số 0, nên $G_3 = 0$.

**Bước 2. Tính lùi.**

- $G_2 = R_3 + 0{,}9 \cdot G_3 = -1$
- $G_1 = R_2 + 0{,}9 \cdot G_2 = -0{,}9$
- $G_0 = R_1 + 0{,}9 \cdot G_1 = -0{,}81$

**Bước 3. Đọc kết quả.** Càng gần lúc bị chỉnh tay, lợi tức càng âm. Nhìn từ xa, lời phàn nàn ấy nhẹ hơn. Tác nhân vì thế có tín hiệu rõ nhất ở những trạng thái ngay trước sự cố.

**Bước 4. So với một cách hành động khác.** Giả sử một cách khác chỉ làm người dùng phải chỉnh tay ở bước thứ mười, các bước còn lại bằng 0. Khi đó $G_0 = -0{,}9^9 \approx -0{,}39$. Giá trị này lớn hơn $-0{,}81$, nên với $\gamma = 0{,}9$, hoãn được sự cố là tốt hơn. Nếu $\gamma = 0$, cả hai đều cho $G_0 = 0$ và tác nhân không phân biệt được.

## 8. Thực hành

**Đề bài.**

1. Một tập có $T = 3$ với $R_1 = 2$, $R_2 = -1$, $R_3 = 4$ và $\gamma = 0{,}5$. Tính $G_2$, $G_1$, $G_0$.
2. Một bài toán liên tục nhận +2 ở mọi bước, $\gamma = 0{,}9$. Tính $G_0$.
3. Vẫn với $\gamma = 0{,}9$, lần này $R_1 = 5$, còn từ $R_2$ trở đi luôn là +2. Tính $G_0$.

Checklist:

- [ ] Đặt đúng $G_T = 0$ trước khi tính lùi
- [ ] Dùng công thức cấp số nhân cho chuỗi vô hạn
- [ ] Dùng công thức truy hồi ở câu 3
- [ ] Kiểm tra kết quả không vượt cận $R_{max}/(1-\gamma)$

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. $G_3 = 0$. $G_2 = 4$. $G_1 = -1 + 0{,}5 \cdot 4 = 1$. $G_0 = 2 + 0{,}5 \cdot 1 = 2{,}5$.
2. $G_0 = 2 / (1 - 0{,}9) = 20$.
3. Từ thời điểm 1 trở đi mọi phần thưởng đều là +2, nên $G_1 = 20$. Do đó $G_0 = 5 + 0{,}9 \cdot 20 = 23$. Cận ở đây là $5 / 0{,}1 = 50$, kết quả nằm trong cận.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bài toán dài với bài toán liên tục** — một ván game rất dài vẫn là theo tập nếu chắc chắn đến được trạng thái kết thúc và sau đó được đặt lại.
- **Nhầm $R_t$ với $R_{t+1}$ trong lợi tức** — $G_t$ bắt đầu từ $R_{t+1}$, là phần thưởng nhận sau hành động $A_t$.
- **Nhầm số mũ của $\gamma$** — phần thưởng đầu tiên $R_{t+1}$ có hệ số $\gamma^0 = 1$, không phải $\gamma$.
- **Nhầm $\gamma$ lớn với phần thưởng lớn** — $\gamma$ không đổi phần thưởng mà môi trường trả về, nó chỉ đổi trọng số của phần thưởng tương lai trong lợi tức.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Một việc bạn làm hằng ngày thuộc loại theo tập và một việc thuộc loại liên tục. Vì sao bạn xếp như vậy?
2. Giải thích cho một người bạn vì sao cần $\gamma$ khi tương tác không có điểm dừng.
3. Mô tả cách hành xử của tác nhân khi $\gamma = 0$ và khi $\gamma$ sát 1.
4. Vì sao công thức $G_t = R_{t+1} + \gamma G_{t+1}$ giúp việc tính toán nhẹ hơn?

## 11. Câu hỏi ôn tập

### Câu 1

Trong học tăng cường, thành phần vừa học vừa ra quyết định được gọi là gì?

A. Trạng thái  
B. Phần thưởng  
C. Tác nhân  
D. Môi trường  

**Đáp án:** C. **Giải thích:** Tác nhân (agent) là bên học và chọn hành động. Trạng thái mô tả tình huống, phần thưởng là tín hiệu đánh giá, còn môi trường là phần tác nhân tương tác cùng.

### Câu 2

Ở mỗi bước thời gian, sau khi thấy trạng thái, tác nhân thực hiện điều gì để tác động lên môi trường?

A. Một phần thưởng  
B. Một hành động  
C. Một quan sát  
D. Một trạng thái  

**Đáp án:** B. **Giải thích:** Tác nhân chọn hành động. Phần thưởng và trạng thái tiếp theo do môi trường trả về, còn quan sát là thông tin tác nhân nhận vào.

### Câu 3

Một tác nhân đang học một bài toán theo tập. Phát biểu nào đúng?

A. Số bước của mọi tập luôn bằng nhau  
B. Tác nhân lặp lại một hành động trong suốt mỗi tập  
C. Số bước có thể khác nhau giữa các tập  
D. Trạng thái cuối của tập trước là trạng thái đầu của tập sau  

**Đáp án:** C. **Giải thích:** Thời điểm kết thúc $T$ có thể thay đổi theo từng tập. A sai vì độ dài không cố định. B sai vì hành động được chọn theo từng bước. D sai vì tập mới bắt đầu độc lập với cách tập trước kết thúc.

### Câu 4

Một bài toán liên tục cho phần thưởng +1 ở mọi bước, với $0 \le \gamma < 1$. Lợi tức $G_t$ bằng bao nhiêu?

A. $\gamma / (1-\gamma)$  
B. Lớn vô hạn  
C. $\gamma^k$ với $k$ là số bước  
D. $1 / (1-\gamma)$  

**Đáp án:** D. **Giải thích:** $G_t = 1 + \gamma + \gamma^2 + \dots = 1/(1-\gamma)$. A thiếu số hạng đầu bằng 1. B chỉ đúng khi không chiết khấu. C chỉ là trọng số của một số hạng.

### Câu 5

Hệ số chiết khấu $\gamma$ ảnh hưởng đến tác nhân như thế nào?

A. $\gamma$ càng lớn, tác nhân càng coi trọng phần thưởng ở xa  
B. $\gamma$ càng nhỏ, tác nhân càng coi trọng phần thưởng ở xa  
C. $\gamma$ không làm thay đổi hành vi mà tác nhân học được  
D. $\gamma$ càng lớn, môi trường trả phần thưởng càng cao ở mỗi bước  

**Đáp án:** A. **Giải thích:** Trọng số của phần thưởng ở xa là $\gamma^k$, tăng khi $\gamma$ tăng. B nói ngược. C sai vì $\gamma$ đổi lợi tức nên có thể đổi cách hành động tốt nhất. D sai vì $\gamma$ không can thiệp vào phần thưởng của môi trường.

### Câu 6

Cho $\gamma = 0{,}8$, $T = 5$ và các phần thưởng $R_1 = -3$, $R_2 = 5$, $R_3 = 2$, $R_4 = 7$, $R_5 = 1$. Giá trị của $G_0$ là bao nhiêu? (Gợi ý: tính từ cuối lên.)

A. 11,592  
B. 6,2736  
C. 12  
D. 8,24  

**Đáp án:** B. **Giải thích:** $G_5 = 0$, $G_4 = 1$, $G_3 = 7{,}8$, $G_2 = 8{,}24$, $G_1 = 11{,}592$, $G_0 = 6{,}2736$. A là $G_1$, D là $G_2$, còn C là tổng không chiết khấu.

### Câu 7

MDP là viết tắt của khái niệm nào?

A. Mô hình dự đoán theo phần thưởng (Model-based Decision Prediction)  
B. Chính sách quyết định Markov (Markov Decision Policy)  
C. Quy hoạch động Markov (Markov Dynamic Programming)  
D. Quá trình quyết định Markov (Markov Decision Process)  

**Đáp án:** D. **Giải thích:** MDP là Markov Decision Process. Chính sách là quy tắc chọn hành động trong một MDP, quy hoạch động là nhóm phương pháp giải, còn A không phải thuật ngữ chuẩn cho MDP.

### Câu 8

Đúng hay sai: Bài toán sau có thể mô hình thành một MDP hợp lệ: cánh tay robot gắp đặt các vật luôn nằm sẵn ở cùng một vị trí, trạng thái là góc khớp, vận tốc khớp và tình trạng tay kẹp, hành động là điện áp cho từng động cơ, phần thưởng là +1 cho mỗi vật được gắp và đặt xong.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bài toán có trạng thái, hành động và phần thưởng xác định rõ, và trạng thái chứa thông tin cần để dự đoán bước tiếp theo trong tình huống đã mô tả. Hành động là các giá trị điện áp liên tục vẫn được phép trong MDP.

### Câu 9

Một hệ thống thị giác coi hình ảnh camera là trạng thái. Trường hợp 1: camera hoạt động bình thường, ảnh đầu tiên cho thấy nhiều vật nhưng một số vật bị che khuất hoặc nằm phía sau. Trường hợp 2: camera hỏng và luôn trả về đúng một ảnh tĩnh, mãi mãi. Sau khi thấy ảnh đầu tiên, trong trường hợp nào ảnh đó là trạng thái Markov?

A. Cả hai trường hợp  
B. Chỉ trường hợp 1  
C. Chỉ trường hợp 2  
D. Không trường hợp nào  

**Đáp án:** C. **Giải thích:** Trạng thái là Markov khi biết thêm lịch sử cũng không giúp dự đoán tương lai tốt hơn. Ở trường hợp 2, ảnh tiếp theo luôn giống ảnh hiện tại nên điều kiện này thỏa. Ở trường hợp 1, những vật không nhìn thấy có thể ảnh hưởng đến ảnh sau, và một ảnh duy nhất không chứa thông tin đó.

### Câu 10

Giả thuyết phần thưởng (reward hypothesis) phát biểu điều gì?

A. Mọi mục tiêu có thể xem là tối đa hóa kỳ vọng của tổng phần thưởng nhận được  
B. Mọi mục tiêu có thể xem là tối thiểu hóa kỳ vọng của số bước tương tác đã dùng  
C. Mọi mục tiêu cần một tín hiệu đúng sai cho từng hành động thay cho phần thưởng  
D. Mọi mục tiêu đạt được bằng cách luôn chọn hành động có phần thưởng tức thời cao nhất  

**Đáp án:** A. **Giải thích:** Giả thuyết nói về tổng phần thưởng tích lũy trong kỳ vọng. B chỉ là một loại mục tiêu cụ thể. C mô tả cách học có giám sát. D bỏ qua hậu quả lâu dài của hành động.

### Câu 11

Giả sử một tác nhân trong mê cung chỉ nhận +1 khi đến đích và 0 ở các bước khác, với $\gamma = 1$, nên không quan tâm đi nhanh hay chậm. Thay đổi nào khiến nó muốn đến đích càng sớm càng tốt? (chọn nhiều)

A. Đặt $\gamma$ nằm giữa 0 và 1, chẳng hạn 0,9  
B. Cho thêm +1 ở mỗi bước thời gian chưa đến đích  
C. Cho thêm −1 ở mỗi bước thời gian chưa đến đích  
D. Giữ phần thưởng 0 ở mỗi bước và tăng thưởng ở đích  

**Đáp án:** A, C. **Giải thích:** Với $\gamma < 1$, phần thưởng ở đích càng đến muộn càng mất giá. Phạt −1 mỗi bước làm đường dài có tổng thấp hơn. B khuyến khích nán lại. D không đổi gì vì mọi đường đến đích vẫn cho cùng một tổng.

### Câu 12

Khi nào nên mô hình một vấn đề thành bài toán theo tập? Nêu một ví dụ.

**Đáp án:** Nên dùng khi tương tác giữa tác nhân và môi trường tự nhiên tách thành các chuỗi độc lập, mỗi chuỗi kết thúc ở một trạng thái kết thúc rồi được đặt lại. Ví dụ là các ván cờ vua, mỗi ván kết thúc bằng chiếu hết, hòa hoặc xin thua.

## 12. Tóm tắt kiến thức

- Bài toán theo tập chia thành các tập độc lập, mỗi tập kết thúc ở trạng thái kết thúc.
- Bài toán liên tục diễn ra không dừng và không có trạng thái kết thúc.
- Lợi tức theo tập là $G_t = R_{t+1} + \dots + R_T$. Lợi tức có chiết khấu là $G_t = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}$.
- Khi phần thưởng bị chặn bởi $R_{max}$ và $\gamma < 1$, ta có $\lvert G_t \rvert \le R_{max}/(1-\gamma)$.
- $\gamma = 0$ cho tác nhân chỉ nhìn bước kế tiếp; $\gamma$ càng gần 1 tác nhân càng nhìn xa.
- Công thức truy hồi $G_t = R_{t+1} + \gamma G_{t+1}$ cho phép tính lợi tức từ cuối lên.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Học tăng cường 1: Nền tảng.
2. Nên đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, phần về returns and episodes và unified notation for episodic and continuing tasks; khái niệm chuỗi cấp số nhân.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Quá trình quyết định Markov](./03-on-tap-qua-trinh-quyet-dinh-markov.md). Bài này giúp bạn củng cố MDP, phần thưởng và lợi tức trước khi chuyển sang hàm giá trị.

<!-- KIEM-TRA: Giữ đủ 12 câu hỏi (nhiều hơn mức 6–8). Đã sửa đề: câu 3 và câu 9 bổ sung hoặc diễn đạt lại phương án và giả định; câu 7 thay hai phương án trùng nhau; câu 8 chuyển sang đúng/sai và thêm giả định vật ở vị trí cố định, tình trạng tay kẹp để trạng thái có tính Markov; câu 11 nêu rõ thiết lập và thưởng thêm mỗi bước; câu 12 chuyển thành tự luận vì đề gốc dùng chữ "tạm thời" thay cho "theo tập". -->
