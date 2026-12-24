---
id: "rl1--09"
title: "Chính sách và hàm giá trị"
description: "Sau bài này bạn viết được chính sách tất định và ngẫu nhiên, đồng thời tính tay được hàm giá trị trạng thái và hàm giá trị hành động trên một bài toán nhỏ."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "policy", "value-function", "mdp"]
objectives:
  - "Phân biệt chính sách tất định và chính sách ngẫu nhiên, viết đúng ký hiệu của từng loại"
  - "Kiểm tra một bảng xác suất hành động có phải là chính sách hợp lệ hay không"
  - "Giải thích ý nghĩa của hàm giá trị trạng thái và hàm giá trị hành động theo một chính sách"
  - "Tính được giá trị trạng thái và giá trị hành động trên một bài toán theo tập nhỏ"
prerequisites:
  - "Bài trước: Ôn tập: Quá trình quyết định Markov"
assessment: true
---

# Chính sách và hàm giá trị

> [!SUMMARY] Tóm tắt nhanh
> Chính sách cho biết tác nhân hành động thế nào ở mỗi trạng thái. Hàm giá trị cho biết nếu hành động theo cách đó thì về lâu dài sẽ thu được bao nhiêu, nhờ vậy ta có thước đo để đánh giá và cải thiện cách hành động.

## 1. Tổng quan

**Reinforcement Learning** (học tăng cường) là một cách tiếp cận bài toán ra quyết định tuần tự trong điều kiện không chắc chắn. Quá trình quyết định Markov đã mô tả được môi trường: có những trạng thái nào, hành động nào, phần thưởng ra sao và mục tiêu là lợi tức. Bài này trả lời hai câu hỏi tiếp theo: tác nhân chọn hành động bằng quy tắc nào, và quy tắc đó tốt đến đâu. Câu trả lời là **policy** (chính sách) và **value function** (hàm giá trị). Đây là nền cho phương trình Bellman, chính sách tối ưu và các thuật toán quy hoạch động.

## 2. Mục tiêu học tập

- [ ] Phân biệt chính sách tất định và chính sách ngẫu nhiên, viết đúng ký hiệu của từng loại.
- [ ] Kiểm tra một bảng xác suất hành động có phải là chính sách hợp lệ hay không.
- [ ] Giải thích ý nghĩa của $v_\pi(s)$ và $q_\pi(s,a)$.
- [ ] Tính được hai loại giá trị này trên một bài toán theo tập nhỏ.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Quá trình quyết định Markov](../02-mdp/03-on-tap-qua-trinh-quyet-dinh-markov.md).

Hai khái niệm cần nhớ:

- Ở bước $t$, tác nhân thấy trạng thái $S_t$, chọn hành động $A_t$, rồi nhận phần thưởng $R_{t+1}$ và trạng thái mới $S_{t+1}$.
- **Return** (lợi tức) là tổng phần thưởng về sau, có chiết khấu bởi hệ số $\gamma \in [0, 1]$:

$$G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \cdots$$

Với bài toán liên tục, cần $\gamma < 1$ để tổng này không tăng vô hạn khi phần thưởng bị chặn.

## 4. Thử đoán trước

1. Một người luôn đi làm bằng đúng một con đường, người khác tung đồng xu để chọn giữa hai đường. Bạn sẽ mô tả hai thói quen này bằng ký hiệu khác nhau thế nào?
2. Cùng đứng ở một ô trong mê cung, người chơi giỏi và người đi bừa có kỳ vọng nhận được số điểm như nhau không?
3. Biết một vị trí là "tốt" đã đủ để chọn nước đi tiếp theo chưa?

## 5. Kiến thức cốt lõi

### 5.1. Chính sách là cách hành xử của tác nhân

**Policy** (chính sách) là cách tác nhân hành xử tại một thời điểm cụ thể. Nói chính xác hơn, đó là một ánh xạ từ trạng thái mà tác nhân cảm nhận được của môi trường tới hành động sẽ thực hiện khi ở trạng thái đó. Chính sách được ký hiệu là $\pi$.

```mermaid
flowchart LR
    S["Trạng thái hiện tại"] --> P["Chính sách π"]
    P --> A["Hành động"]
    A --> E["Môi trường"]
    E --> R["Phần thưởng"]
    E --> N["Trạng thái mới"]
    N --> P
```

Chính sách là phần tác nhân kiểm soát được. Phần thưởng và trạng thái mới do môi trường quyết định.

### 5.2. Chính sách tất định

**Deterministic policy** (chính sách tất định) gán cho mỗi trạng thái đúng một hành động:

$$\pi: \mathcal{S} \to \mathcal{A}, \qquad \pi(s) = a$$

Đọc là: ở trạng thái $s$, tác nhân tuân theo $\pi$ sẽ thực hiện hành động $a$. Khi số trạng thái ít, có thể viết chính sách thành bảng. Giả sử có ba trạng thái và ba hành động $a_0, a_1, a_2$:

| Trạng thái | $s_0$ | $s_1$ | $s_2$ |
|---|---|---|---|
| Hành động | $a_1$ | $a_0$ | $a_0$ |

Bảng này cho thấy hai điều:

- Nhiều trạng thái khác nhau có thể dùng chung một hành động. Ở đây $s_1$ và $s_2$ cùng chọn $a_0$.
- Có hành động không được chọn ở bất kỳ trạng thái nào. Ở đây là $a_2$.

Cả hai đều hợp lệ. Yêu cầu duy nhất là mỗi trạng thái có đúng một hành động.

### 5.3. Chính sách ngẫu nhiên

**Stochastic policy** (chính sách ngẫu nhiên) gán một xác suất cho mỗi hành động trong mỗi trạng thái. Ký hiệu $\pi(a \mid s)$ là xác suất tác nhân chọn hành động $a$ khi đang ở trạng thái $s$ và tuân theo $\pi$.

Vì là phân phối xác suất, nó phải thỏa hai quy tắc với mọi trạng thái $s$:

$$\pi(a \mid s) \ge 0, \qquad \sum_{a \in \mathcal{A}} \pi(a \mid s) = 1$$

Ví dụ minh họa, mỗi hàng là một trạng thái:

| Trạng thái | $\pi(a_0 \mid s)$ | $\pi(a_1 \mid s)$ | $\pi(a_2 \mid s)$ | Tổng |
|---|---|---|---|---|
| $s_0$ | 0,2 | 0,8 | 0 | 1 |
| $s_1$ | 0,5 | 0,25 | 0,25 | 1 |
| $s_2$ | 1 | 0 | 0 | 1 |

Tổng phải bằng 1 theo từng hàng, không phải theo từng cột. Hàng $s_2$ cho thấy chính sách tất định là trường hợp riêng của chính sách ngẫu nhiên: một hành động có xác suất 1, các hành động còn lại có xác suất 0.

### 5.4. Hàm giá trị trạng thái

**State-value function** (hàm giá trị trạng thái) trả lời câu hỏi: bắt đầu từ trạng thái $s$ và hành động theo $\pi$, tác nhân có thể mong đợi nhận được bao nhiêu trong tương lai? Đó là giá trị kỳ vọng của lợi tức:

$$v_\pi(s) = \mathbb{E}_\pi\left[G_t \mid S_t = s\right]$$

Trong đó:

- $\mathbb{E}_\pi$ là kỳ vọng của một biến ngẫu nhiên, với điều kiện tác nhân tuân theo $\pi$.
- $t$ là một bước thời gian bất kỳ.
- $S_t = s$ là điều kiện đang đứng ở trạng thái $s$.

### 5.5. Hàm giá trị hành động

**Action-value function** (hàm giá trị hành động) hỏi cụ thể hơn: ở trạng thái $s$, nếu thực hiện hành động $a$, **sau đó** mới tiếp tục theo $\pi$, thì lợi tức kỳ vọng là bao nhiêu?

$$q_\pi(s, a) = \mathbb{E}_\pi\left[G_t \mid S_t = s, A_t = a\right]$$

Hành động $a$ ở bước đầu không nhất thiết là hành động mà $\pi$ hay chọn. Nhờ vậy ta có thể hỏi "nếu thử hướng khác một lần thì sao".

| Tiêu chí | $v_\pi(s)$ | $q_\pi(s,a)$ |
|---|---|---|
| Cho trước | Trạng thái | Trạng thái và hành động đầu tiên |
| Hành động đầu tiên | Chọn theo $\pi$ | Ấn định là $a$ |
| Các bước sau | Theo $\pi$ | Theo $\pi$ |
| Câu hỏi trả lời được | Đứng đây tốt đến đâu | Làm việc này ở đây tốt đến đâu |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu có chỗ viết giá trị là $V(s)$, $Q(s,a)$ mà không gắn với chính sách, và gọi là phần thưởng tương lai. Cách viết đầy đủ là $v_\pi(s)$, $q_\pi(s,a)$, vì giá trị phụ thuộc chính sách và là kỳ vọng của lợi tức (tổng phần thưởng có chiết khấu). Ký hiệu chính sách tất định cũng được viết thống nhất là $\pi(s)=a$, với chữ $s$ thường chỉ một trạng thái cụ thể.

## 6. Giải thích chi tiết

### Vì sao cần kỳ vọng

Lợi tức $G_t$ là một biến ngẫu nhiên. Cùng xuất phát từ $s$, hai lần chạy có thể cho hai kết quả khác nhau. Có hai nguồn ngẫu nhiên: chính sách có thể chọn hành động theo xác suất, và môi trường có thể chuyển trạng thái hoặc trả phần thưởng theo xác suất. Kỳ vọng gộp mọi khả năng thành một con số, mỗi khả năng được tính theo xác suất xảy ra. Ngay cả chính sách tất định cũng cần kỳ vọng nếu môi trường ngẫu nhiên.

### Phần thưởng và giá trị khác nhau

Phần thưởng $R_{t+1}$ là tín hiệu nhận ngay sau một bước. Giá trị là triển vọng dài hạn. Giả sử một sinh viên chọn ôn bài thay vì đi chơi. Niềm vui trước mắt thấp, nhưng trạng thái "đã ôn kỹ" có giá trị cao vì dẫn tới kết quả tốt về sau. Hàm giá trị giúp tác nhân không bị phần thưởng trước mắt đánh lừa.

### Liên hệ giữa hai hàm giá trị

Giá trị của một trạng thái là trung bình có trọng số của giá trị các hành động, trọng số chính là xác suất mà chính sách chọn chúng:

$$v_\pi(s) = \sum_{a} \pi(a \mid s)\, q_\pi(s, a)$$

Với chính sách tất định, công thức rút gọn thành $v_\pi(s) = q_\pi(s, \pi(s))$.

Đoạn mã dưới đây tính công thức trên cho một trạng thái:

```python
policy = {"trai": 0.25, "phai": 0.75}
q_values = {"trai": 8.0, "phai": 4.0}

assert all(p >= 0 for p in policy.values())
assert abs(sum(policy.values()) - 1.0) < 1e-9

v = sum(policy[a] * q_values[a] for a in policy)
print(v)
```

Tính tay: $0{,}25 \cdot 8 + 0{,}75 \cdot 4 = 5$.

> [!TIP] Khi nào dùng q
> Nếu chỉ biết $v_\pi$, muốn so sánh các hành động bạn còn phải biết môi trường sẽ đưa mình tới đâu. Nếu biết $q_\pi(s,a)$, chỉ cần so các con số tại trạng thái $s$. Đó là lý do nhiều thuật toán điều khiển học trực tiếp giá trị hành động.

### Giá trị được tính từ đâu

Định nghĩa kỳ vọng không nói cách tính. Với bài toán rất nhỏ, bạn có thể liệt kê mọi chuỗi diễn biến. Với bài toán lớn hơn, cách đó không khả thi. Lối ra là nhận xét $G_t = R_{t+1} + \gamma G_{t+1}$, từ đó giá trị của một trạng thái liên hệ với giá trị trạng thái kế tiếp:

$$v_\pi(s) = \mathbb{E}_\pi\left[R_{t+1} + \gamma\, v_\pi(S_{t+1}) \mid S_t = s\right]$$

Đây là **Bellman equation** (phương trình Bellman), nội dung chính của bài kế tiếp. Ở đây bạn chỉ cần nắm ý: giá trị hôm nay bằng phần thưởng ngay cộng giá trị của nơi sẽ đến.

> [!WARNING] Giới hạn cần nhớ
> Chính sách trong khung này chỉ nhìn trạng thái hiện tại. Điều đó hợp lý khi trạng thái đủ thông tin theo tính chất Markov. Nếu trạng thái bỏ sót thông tin quan trọng, ví dụ chỉ biết vị trí của quả bóng mà không biết hướng bay, chính sách và giá trị học được có thể kém.

> [!NOTE] Trạng thái kết thúc
> Trong bài toán theo tập, sau trạng thái kết thúc không còn phần thưởng nào, nên giá trị của trạng thái kết thúc bằng 0.

## 7. Ví dụ minh họa

Giả sử một robot giao hàng làm việc theo từng lượt, với $\gamma = 0{,}9$:

- Ở **kho**, robot có thể **đi** (thưởng 0, tới cửa phòng) hoặc **nghỉ** (thưởng 1, kết thúc lượt).
- Ở **cửa phòng**, robot có thể **giao** (thưởng 10, kết thúc) hoặc **bỏ** (thưởng 0, kết thúc).

```mermaid
flowchart LR
    K["Kho"] -->|"đi, thưởng 0"| C["Cửa phòng"]
    K -->|"nghỉ, thưởng 1"| T["Kết thúc"]
    C -->|"giao, thưởng 10"| T
    C -->|"bỏ, thưởng 0"| T
```

Chính sách $\pi$: ở kho, đi với xác suất 0,5 và nghỉ với xác suất 0,5. Ở cửa phòng, giao với xác suất 0,8 và bỏ với xác suất 0,2.

**Bước 1. Tính giá trị hành động ở cửa phòng.** Bắt đầu từ cuối vì sau đó lượt kết thúc, lợi tức chỉ gồm một phần thưởng: $q_\pi(\text{cửa}, \text{giao}) = 10$ và $q_\pi(\text{cửa}, \text{bỏ}) = 0$.

**Bước 2. Tính giá trị cửa phòng.** Lấy trung bình theo chính sách:

$$v_\pi(\text{cửa}) = 0{,}8 \cdot 10 + 0{,}2 \cdot 0 = 8$$

**Bước 3. Tính giá trị hành động ở kho.** Đi thì nhận 0 ngay, rồi nhận giá trị của cửa phòng sau một bước chiết khấu:

$$q_\pi(\text{kho}, \text{đi}) = 0 + 0{,}9 \cdot 8 = 7{,}2, \qquad q_\pi(\text{kho}, \text{nghỉ}) = 1$$

**Bước 4. Tính giá trị kho.**

$$v_\pi(\text{kho}) = 0{,}5 \cdot 7{,}2 + 0{,}5 \cdot 1 = 4{,}1$$

**Kiểm tra lại bằng định nghĩa.** Từ kho chỉ có ba chuỗi diễn biến (tính tay):

| Chuỗi diễn biến | Xác suất | Lợi tức |
|---|---|---|
| Nghỉ | 0,5 | 1 |
| Đi rồi giao | 0,4 | 9 |
| Đi rồi bỏ | 0,1 | 0 |

Kỳ vọng là $0{,}5 \cdot 1 + 0{,}4 \cdot 9 + 0{,}1 \cdot 0 = 4{,}1$, khớp với bước 4.

**Đổi chính sách.** Gọi $\pi'$ là chính sách tất định: ở kho luôn đi, ở cửa phòng luôn giao. Khi đó $v_{\pi'}(\text{cửa}) = 10$ và $v_{\pi'}(\text{kho}) = 9$. Môi trường không đổi, chỉ cách hành xử thay đổi, mà giá trị của kho tăng từ 4,1 lên 9.

## 8. Thực hành

Giả sử một trò chơi theo lượt có $\gamma = 0{,}5$:

- Ở ô $X$: hành động **an toàn** cho thưởng 2 và kết thúc. Hành động **liều** cho thưởng 0 và đưa tới ô $Y$.
- Ở ô $Y$: hành động **mở rương** cho thưởng 12 hoặc 0, mỗi khả năng 0,5, rồi kết thúc. Hành động **thoát** cho thưởng 4 và kết thúc.
- Chính sách $\pi$: tại $X$ chọn an toàn với xác suất 0,25, liều với xác suất 0,75. Tại $Y$ chọn mỗi hành động với xác suất 0,5.

Việc cần làm:

- [ ] Kiểm tra $\pi$ có hợp lệ ở cả hai ô không.
- [ ] Tính $q_\pi$ cho hai hành động tại $Y$, rồi tính $v_\pi(Y)$.
- [ ] Tính $q_\pi$ cho hai hành động tại $X$, rồi tính $v_\pi(X)$.
- [ ] Tìm một chính sách tất định cho $v(X)$ cao hơn $v_\pi(X)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Tính hợp lệ.** Mọi xác suất đều không âm. Tại $X$: $0{,}25 + 0{,}75 = 1$. Tại $Y$: $0{,}5 + 0{,}5 = 1$. Vậy $\pi$ hợp lệ.

**Tại $Y$.** Mở rương có phần thưởng ngẫu nhiên do môi trường, nên lấy kỳ vọng: $q_\pi(Y, \text{mở}) = 0{,}5 \cdot 12 + 0{,}5 \cdot 0 = 6$. Ngoài ra $q_\pi(Y, \text{thoát}) = 4$. Suy ra $v_\pi(Y) = 0{,}5 \cdot 6 + 0{,}5 \cdot 4 = 5$.

**Tại $X$.** $q_\pi(X, \text{an toàn}) = 2$. $q_\pi(X, \text{liều}) = 0 + 0{,}5 \cdot 5 = 2{,}5$. Suy ra $v_\pi(X) = 0{,}25 \cdot 2 + 0{,}75 \cdot 2{,}5 = 2{,}375$.

**Chính sách tốt hơn.** Tại $X$ luôn liều, tại $Y$ luôn mở rương. Khi đó $v(Y) = 6$ và $v(X) = 0{,}5 \cdot 6 = 3$, cao hơn 2,375.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $\pi(s)$ với $\pi(a \mid s)$** — $\pi(s)$ trả về một hành động, còn $\pi(a \mid s)$ trả về một số từ 0 đến 1 là xác suất chọn hành động đó.
- **Nhầm phần thưởng với giá trị** — phần thưởng đến ngay sau một bước, giá trị là lợi tức kỳ vọng tính cả tương lai.
- **Nhầm $q_\pi(s,a)$ với "luôn làm $a$"** — hành động $a$ chỉ được ấn định ở bước đầu; về sau tác nhân quay lại theo $\pi$, kể cả khi gặp lại $s$.
- **Nhầm giá trị là thuộc tính riêng của trạng thái** — cùng một trạng thái có giá trị khác nhau dưới các chính sách khác nhau.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời vào ghi chú cá nhân, cố gắng không nhìn lại bài:

1. Chính sách là gì? Lấy một ví dụ tất định và một ví dụ ngẫu nhiên từ đời sống.
2. Vì sao hàm giá trị phải dùng kỳ vọng thay vì kết quả của một lần chạy?
3. $v_\pi(s)$ và $q_\pi(s,a)$ khác nhau ở bước nào?
4. Vì sao một phần thưởng trước mắt thấp vẫn có thể đi kèm giá trị cao?

## 11. Câu hỏi ôn tập

### Câu 1

Phát biểu nào mô tả đúng một chính sách tất định?

A. Gán cho mỗi hành động đúng một trạng thái mà tại đó nó được dùng  
B. Gán cho mỗi trạng thái một phân phối đều trên mọi hành động  
C. Gán cho mỗi trạng thái đúng một hành động  
D. Gán cho mỗi trạng thái một con số là lợi tức kỳ vọng  

**Đáp án:** C. **Giải thích:** Chính sách tất định là ánh xạ từ trạng thái tới hành động. A đảo ngược chiều ánh xạ. B là một chính sách ngẫu nhiên. D mô tả hàm giá trị trạng thái.

### Câu 2

Tại trạng thái $s$ có đúng ba hành động: trái, phải, lên. Một chính sách có $\pi(\text{trái} \mid s) = 0{,}2$ và $\pi(\text{phải} \mid s) = 0{,}5$. Giá trị của $\pi(\text{lên} \mid s)$ là bao nhiêu?

A. 0,3  
B. 0,5  
C. 0,7  
D. 0,35  

**Đáp án:** A. **Giải thích:** Tổng xác suất tại một trạng thái bằng 1 nên $1 - 0{,}2 - 0{,}5 = 0{,}3$. Các giá trị 0,5, 0,7 và 0,35 đều làm tổng khác 1.

### Câu 3

Tập hành động là $a_0, a_1, a_2$. Một chính sách tất định có $\pi(s_0)=a_1$, $\pi(s_1)=a_0$, $\pi(s_2)=a_0$. Những nhận định nào đúng? (chọn nhiều)

A. Việc hai trạng thái $s_1$ và $s_2$ cùng chọn một hành động là hợp lệ  
B. Chính sách không hợp lệ vì hành động $a_2$ không được chọn ở trạng thái nào  
C. Tại $s_0$, xác suất chọn $a_1$ theo chính sách này bằng 1  
D. Tại $s_2$, tác nhân chọn $a_0$ hoặc $a_2$ với xác suất bằng nhau  

**Đáp án:** A, C. **Giải thích:** Nhiều trạng thái được phép dùng chung một hành động, và chính sách tất định đặt xác suất 1 cho hành động được chọn. B sai vì không bắt buộc mọi hành động phải được dùng. D sai vì tại $s_2$ chính sách chỉ chọn $a_0$.

### Câu 4

Đúng hay sai: Trong cùng một môi trường, giá trị của một trạng thái là như nhau với mọi chính sách.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chính sách quyết định hành động được chọn, từ đó ảnh hưởng tới phần thưởng và các trạng thái tiếp theo. Vì vậy giá trị được viết là $v_\pi(s)$, gắn với một chính sách cụ thể.

### Câu 5

Đại lượng $q_\pi(s,a)$ có ý nghĩa nào?

A. Phần thưởng nhận ngay sau khi thực hiện hành động $a$ tại trạng thái $s$, không tính các bước sau  
B. Xác suất chính sách $\pi$ chọn hành động $a$ khi tác nhân đang ở trạng thái $s$  
C. Lợi tức kỳ vọng từ $s$ khi tác nhân lặp lại hành động $a$ ở mọi bước cho tới khi kết thúc  
D. Lợi tức kỳ vọng khi làm $a$ tại $s$, sau đó theo $\pi$  

**Đáp án:** D. **Giải thích:** Hàm giá trị hành động ấn định hành động đầu tiên rồi để chính sách quyết định các bước sau. A chỉ là phần thưởng tức thời. B là $\pi(a \mid s)$. C sai vì từ bước thứ hai tác nhân theo $\pi$.

### Câu 6

Tại trạng thái $s$, chính sách $\pi$ chọn $a_1$ với xác suất 0,25 và $a_2$ với xác suất 0,75. Biết $q_\pi(s,a_1)=8$ và $q_\pi(s,a_2)=4$. Tính $v_\pi(s)$.

A. 6  
B. 5  
C. 7  
D. 12  

**Đáp án:** B. **Giải thích:** $v_\pi(s) = 0{,}25 \cdot 8 + 0{,}75 \cdot 4 = 5$. A là trung bình không trọng số, C là kết quả khi đổi nhầm hai trọng số, D là tổng hai giá trị hành động.

### Câu 7

Giả sử từ trạng thái $s$, một chính sách trong một môi trường không ngẫu nhiên luôn thu được các phần thưởng 2, 4, 8 rồi kết thúc. Với $\gamma = 0{,}5$, giá trị của $s$ dưới chính sách này là bao nhiêu?

A. 14  
B. 7  
C. 6  
D. 2  

**Đáp án:** C. **Giải thích:** Chỉ có một diễn biến nên giá trị bằng lợi tức: $2 + 0{,}5 \cdot 4 + 0{,}25 \cdot 8 = 6$. A bỏ qua chiết khấu, B chiết khấu luôn cả phần thưởng đầu tiên rồi cộng thành $1 + 2 + 4$, D chỉ lấy phần thưởng đầu.

### Câu 8

Giải thích sự khác nhau giữa $v_\pi(s)$ và $q_\pi(s,a)$, và cho biết hai đại lượng liên hệ với nhau thế nào.

**Đáp án:** $v_\pi(s)$ là lợi tức kỳ vọng khi bắt đầu từ $s$ và theo $\pi$ ngay từ đầu, còn $q_\pi(s,a)$ ấn định hành động đầu tiên là $a$ rồi mới theo $\pi$. Hai đại lượng liên hệ qua $v_\pi(s) = \sum_a \pi(a \mid s)\, q_\pi(s,a)$.

## 12. Tóm tắt kiến thức

- Chính sách là ánh xạ từ trạng thái sang cách chọn hành động: tất định $\pi(s)=a$, hoặc ngẫu nhiên $\pi(a \mid s)$.
- Tại mỗi trạng thái, các xác suất hành động không âm và có tổng bằng 1.
- $v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t=s]$ đo mức tốt của một trạng thái dưới chính sách $\pi$.
- $q_\pi(s,a) = \mathbb{E}_\pi[G_t \mid S_t=s, A_t=a]$ đo mức tốt của một hành động tại một trạng thái, sau đó theo $\pi$.
- $v_\pi(s)$ là trung bình của $q_\pi(s,a)$ theo xác suất của chính sách.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng, phần chính sách và hàm giá trị.
- Đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, các khái niệm policy, state-value function, action-value function.

## 14. Bài học tiếp theo

Tiếp theo: [Phương trình Bellman](./02-phuong-trinh-bellman.md). Bạn sẽ học cách liên hệ giá trị của một trạng thái với giá trị các trạng thái kế tiếp, nhờ đó tính được hàm giá trị mà không phải liệt kê mọi chuỗi diễn biến.
