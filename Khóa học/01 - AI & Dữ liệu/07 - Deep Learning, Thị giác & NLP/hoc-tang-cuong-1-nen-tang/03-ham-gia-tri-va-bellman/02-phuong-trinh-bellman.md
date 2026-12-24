---
id: "rl1--10"
title: "Phương trình Bellman"
description: "Viết được phương trình Bellman cho hàm giá trị trạng thái và hàm giá trị hành động, rồi dùng chúng để tính giá trị của một chính sách trên MDP nhỏ."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "bellman-equation", "value-function", "mdp"]
objectives:
  - "Giải thích phương trình Bellman liên hệ giá trị của một trạng thái với giá trị các trạng thái kế tiếp như thế nào"
  - "Viết phương trình Bellman cho hàm giá trị trạng thái và hàm giá trị hành động"
  - "Vận dụng phương trình Bellman để lập và giải hệ phương trình trên một MDP nhỏ"
  - "Nêu được điều kiện và giới hạn của việc giải trực tiếp phương trình Bellman"
prerequisites:
  - "Bài trước: Chính sách và hàm giá trị"
assessment: true
---

# Phương trình Bellman

> [!SUMMARY] Tóm tắt nhanh
> Giá trị của một trạng thái bằng phần thưởng kỳ vọng ngay sau đó cộng với giá trị đã chiết khấu của trạng thái kế tiếp. Nhờ quan hệ này, ta tính được hàm giá trị mà không phải liệt kê mọi tương lai có thể xảy ra.

## 1. Tổng quan

Hàm giá trị cho biết theo một chính sách thì một trạng thái, hay một hành động, tốt đến mức nào về lâu dài. Định nghĩa của nó là kỳ vọng của một tổng phần thưởng có thể kéo dài vô hạn, nên rất khó tính trực tiếp. **Bellman equation** (phương trình Bellman) viết lại đại lượng đó thành quan hệ giữa hai bước thời gian liên tiếp. Đây là công cụ nền tảng của quá trình quyết định Markov (MDP). Các khái niệm về giá trị tối ưu và các thuật toán quy hoạch động ở phần sau của khóa đều dựa trên nó.

## 2. Mục tiêu học tập

- [ ] Giải thích được phương trình Bellman liên hệ giá trị của một trạng thái với giá trị các trạng thái kế tiếp.
- [ ] Viết được phương trình Bellman cho $v_\pi$ và cho $q_\pi$.
- [ ] Lập và giải được hệ phương trình Bellman trên một MDP nhỏ.
- [ ] Nêu được điều kiện và giới hạn của việc giải trực tiếp.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong bài [Chính sách và hàm giá trị](./01-chinh-sach-va-ham-gia-tri.md). Hai ý cần nhớ:

- **Chính sách** $\pi(a \mid s)$ là xác suất chọn hành động $a$ khi đang ở trạng thái $s$.
- **Lợi tức** là tổng phần thưởng có chiết khấu kể từ thời điểm $t$: $G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \dots$, với $\gamma$ là hệ số chiết khấu.

## 4. Thử đoán trước

1. Một trạng thái luôn quay về chính nó, mỗi bước nhận thưởng 1, hệ số chiết khấu 0,9. Giá trị của nó là bao nhiêu? Có cần cộng vô hạn số hạng không?
2. Nếu đã biết giá trị của mọi trạng thái kế tiếp, bạn cần thêm thông tin gì để tính giá trị trạng thái hiện tại?
3. Giá trị của một trạng thái và giá trị của các hành động tại đó liên hệ với nhau ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Hai hàm giá trị cần tính

**State-value function** (hàm giá trị trạng thái) là lợi tức kỳ vọng khi bắt đầu từ $s$ rồi theo chính sách $\pi$:

$$v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$$

**Action-value function** (hàm giá trị hành động) là lợi tức kỳ vọng khi thực hiện hành động $a$ tại $s$, sau đó mới theo $\pi$:

$$q_\pi(s,a) = \mathbb{E}_\pi[G_t \mid S_t = s, A_t = a]$$

Ký hiệu $\mathbb{E}_\pi$ là kỳ vọng khi tác nhân hành động theo $\pi$.

### 5.2. Chìa khóa: lợi tức có tính đệ quy

Đặt $\gamma$ làm thừa số chung cho mọi số hạng từ số hạng thứ hai, ta được:

$$G_t = R_{t+1} + \gamma G_{t+1}$$

Nói cách khác, lợi tức từ bây giờ bằng phần thưởng kế tiếp cộng với lợi tức từ bước sau, đã chiết khấu. Lấy kỳ vọng hai vế sẽ ra phương trình Bellman.

Với câu hỏi về trạng thái tự quay về ở trên, ta có $v = 1 + 0{,}9\,v$. Suy ra $v = 10$. Một phương trình ngắn đã thay cho một tổng vô hạn.

### 5.3. Phương trình Bellman cho hàm giá trị trạng thái

$$v_\pi(s) = \sum_{a} \pi(a \mid s) \sum_{s', r} p(s', r \mid s, a)\,\big[r + \gamma\, v_\pi(s')\big]$$

| Thành phần | Ý nghĩa |
|---|---|
| $v_\pi(s)$ | Giá trị của trạng thái $s$ khi theo $\pi$ |
| $\pi(a \mid s)$ | Xác suất chọn hành động $a$ tại $s$ |
| $p(s', r \mid s, a)$ | Xác suất chuyển sang $s'$ và nhận thưởng $r$ khi làm $a$ tại $s$ |
| $r + \gamma\, v_\pi(s')$ | Thưởng ngay cộng giá trị kế tiếp đã chiết khấu |
| $\gamma$ | Hệ số chiết khấu |

Đọc từ trái sang phải: lấy trung bình theo các hành động mà chính sách có thể chọn, rồi lấy trung bình theo các kết quả mà môi trường có thể trả về.

### 5.4. Phương trình Bellman cho hàm giá trị hành động

$$q_\pi(s,a) = \sum_{s', r} p(s', r \mid s, a)\,\Big[r + \gamma \sum_{a'} \pi(a' \mid s')\, q_\pi(s', a')\Big]$$

Ở đây hành động đầu tiên $a$ đã được cố định, nên không lấy trung bình theo $\pi$ ở bước đầu. Môi trường đưa ta đến $s'$. Từ đó chính sách chọn hành động tiếp theo $a'$ với xác suất $\pi(a' \mid s')$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức của $q_\pi$ trong tài liệu khóa học đặt ngoặc chưa đúng. Tổng theo $a'$ phải nằm bên trong ngoặc vuông và được nhân với $\gamma$. Tổng theo $s'$ và $r$ nằm ngoài cùng, như công thức trên.

### 5.5. Sơ đồ nhìn trước một bước

```mermaid
flowchart TD
    S["Trạng thái s"] -->|"chính sách chọn"| A1["Hành động a1"]
    S -->|"chính sách chọn"| A2["Hành động a2"]
    A1 -->|"thưởng r"| S1["Trạng thái kế s1"]
    A1 -->|"thưởng r"| S2["Trạng thái kế s2"]
    A2 -->|"thưởng r"| S3["Trạng thái kế s3"]
```

Sơ đồ này thường được gọi là **backup diagram** (sơ đồ lan truyền ngược giá trị). Thông tin giá trị đi từ các trạng thái kế tiếp ở dưới lên trạng thái $s$ ở trên. Với $v_\pi$, điểm xuất phát là nút $s$. Với $q_\pi$, điểm xuất phát là nút hành động.

## 6. Giải thích chi tiết

### 6.1. Cầu nối giữa hai hàm giá trị

Hai phương trình trên được ghép từ hai quan hệ nhỏ hơn:

$$v_\pi(s) = \sum_a \pi(a \mid s)\, q_\pi(s,a)$$

$$q_\pi(s,a) = \sum_{s', r} p(s', r \mid s, a)\,\big[r + \gamma\, v_\pi(s')\big]$$

Thế quan hệ thứ hai vào quan hệ thứ nhất thì được phương trình Bellman cho $v_\pi$. Làm ngược lại thì được phương trình cho $q_\pi$.

> [!TIP] Mẹo
> Để khỏi học thuộc công thức, hãy hỏi theo thứ tự: ai quyết định bước này? Nếu tác nhân chọn hành động, lấy trung bình theo $\pi$. Nếu môi trường phản hồi, lấy trung bình theo $p$. Mỗi khi đi qua một bước thời gian, cộng thưởng và nhân phần còn lại với $\gamma$.

### 6.2. Vì sao phương trình này mạnh

- **Quan hệ tổng quát giữa các trạng thái.** Phương trình đúng cho mọi trạng thái của một MDP, với bất kỳ chính sách nào. Giá trị các trạng thái ràng buộc lẫn nhau.
- **Không phải xét từng tương lai.** Số chuỗi trạng thái, hành động, phần thưởng có thể xảy ra tăng rất nhanh theo độ dài. Phương trình chỉ nhìn trước một bước, còn toàn bộ phần xa hơn đã được gói trong $v_\pi(s')$.
- **Giải trực tiếp được.** MDP có $n$ trạng thái cho ta $n$ phương trình với $n$ ẩn là các giá trị trạng thái.

### 6.3. Giải trực tiếp như thế nào

Khi $\pi$ và $p$ đã biết, mỗi phương trình Bellman là tuyến tính theo các ẩn $v_\pi(s)$. Viết dạng ma trận:

$$v_\pi = r_\pi + \gamma P_\pi v_\pi \quad\Rightarrow\quad (I - \gamma P_\pi)\, v_\pi = r_\pi$$

Trong đó $r_\pi$ là vector phần thưởng kỳ vọng một bước, $P_\pi$ là ma trận xác suất chuyển trạng thái dưới $\pi$, và $I$ là ma trận đơn vị. Với MDP hữu hạn và $\gamma < 1$, hệ có đúng một nghiệm.

> [!WARNING] Giới hạn cần nhớ
> Giải trực tiếp đòi hỏi biết đầy đủ $p(s', r \mid s, a)$ và số trạng thái đủ nhỏ. Giải hệ bằng phương pháp khử thông thường tốn số phép tính tăng theo lập phương số trạng thái. Với những bài toán có không gian trạng thái khổng lồ như cờ vua, cách này không khả thi.

> [!NOTE] Phạm vi áp dụng
> Phương trình trong bài này đánh giá một chính sách cho trước. Nó chưa cho biết chính sách nào tốt nhất. Câu hỏi đó cần đến phương trình Bellman tối ưu, có chứa phép lấy giá trị lớn nhất và không còn tuyến tính.

## 7. Ví dụ minh họa

Ví dụ minh họa: một robot dọn nhà có hai trạng thái là pin cao (H) và pin thấp (L), với $\gamma = 0{,}5$. Chính sách chọn mỗi hành động trong một trạng thái với xác suất 0,5.

| Trạng thái | Hành động | Phần thưởng | Trạng thái kế |
|---|---|---|---|
| H | Tìm rác | 10 | H hoặc L, mỗi khả năng 0,5 |
| H | Chờ | 6 | H |
| L | Sạc | 0 | H |
| L | Chờ | 2 | L |

**Bước 1: viết phương trình cho H.** Cần một phương trình cho mỗi trạng thái, lấy trung bình theo cả hai hành động:

$$v_H = 0{,}5\,\big[10 + 0{,}5\,(0{,}5\,v_H + 0{,}5\,v_L)\big] + 0{,}5\,\big[6 + 0{,}5\,v_H\big]$$

Rút gọn được $v_H = 8 + 0{,}375\,v_H + 0{,}125\,v_L$.

**Bước 2: viết phương trình cho L.**

$$v_L = 0{,}5\,\big[0 + 0{,}5\,v_H\big] + 0{,}5\,\big[2 + 0{,}5\,v_L\big]$$

Rút gọn được $v_L = 1 + 0{,}25\,v_H + 0{,}25\,v_L$.

**Bước 3: giải hệ.** Từ phương trình thứ hai, $v_L = (4 + v_H)/3$. Thế vào phương trình thứ nhất, tính tay được $v_H = 14$ và $v_L = 6$.

**Bước 4: suy ra giá trị hành động.** Dùng quan hệ từ $v_\pi$ sang $q_\pi$:

- $q_\pi(H, \text{tìm}) = 10 + 0{,}5 \times (0{,}5 \times 14 + 0{,}5 \times 6) = 15$
- $q_\pi(H, \text{chờ}) = 6 + 0{,}5 \times 14 = 13$
- $q_\pi(L, \text{sạc}) = 0 + 0{,}5 \times 14 = 7$
- $q_\pi(L, \text{chờ}) = 2 + 0{,}5 \times 6 = 5$

**Bước 5: kiểm tra.** Trung bình hai giá trị hành động tại H là 14, tại L là 6, khớp với kết quả ở bước 3. Lưu ý hành động sạc có thưởng ngay bằng 0 nhưng giá trị cao hơn chờ, vì nó đưa robot về trạng thái tốt hơn.

Cùng bài toán này, ta có thể giải bằng máy:

```python
import numpy as np

gamma = 0.5
states = ["H", "L"]  # thứ tự hàng và cột bên dưới
P_pi = np.array([[0.75, 0.25],
                 [0.50, 0.50]])
r_pi = np.array([8.0, 1.0])

v = np.linalg.solve(np.eye(2) - gamma * P_pi, r_pi)
print(v)
```

Hàng đầu của `P_pi` có được vì từ H, xác suất ở lại H là $0{,}5 \times 0{,}5 + 0{,}5 \times 1 = 0{,}75$.

## 8. Thực hành

Giả sử một MDP có hai trạng thái X và Y, với $\gamma = 0{,}5$:

- Tại X, chính sách chọn "ở lại" hoặc "đi", mỗi hành động xác suất 0,5. "Ở lại" nhận thưởng 2 và vẫn ở X. "Đi" nhận thưởng 0 và sang Y.
- Tại Y chỉ có hành động "về", nhận thưởng 11 và sang X.

Hãy tính $v_\pi(X)$, $v_\pi(Y)$ và hai giá trị hành động tại X.

- [ ] Viết một phương trình Bellman cho mỗi trạng thái.
- [ ] Giải hệ hai phương trình.
- [ ] Tính $q_\pi$ cho "ở lại" và "đi".
- [ ] Kiểm tra trung bình theo chính sách của $q_\pi$ có bằng $v_\pi(X)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hai phương trình:

$$v_X = 0{,}5\,(2 + 0{,}5\,v_X) + 0{,}5\,(0 + 0{,}5\,v_Y)$$

$$v_Y = 11 + 0{,}5\,v_X$$

Phương trình đầu rút gọn thành $v_X = 1 + 0{,}25\,v_X + 0{,}25\,v_Y$. Thế $v_Y$ vào được $v_X = 3{,}75 + 0{,}375\,v_X$, nên $v_X = 6$ và $v_Y = 14$.

Giá trị hành động tại X: "ở lại" là $2 + 0{,}5 \times 6 = 5$, "đi" là $0 + 0{,}5 \times 14 = 7$. Trung bình là 6, đúng bằng $v_X$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $\pi$ với $p$** — $\pi$ là lựa chọn của tác nhân, còn $p$ là phản ứng của môi trường. Phương trình cho $v_\pi$ cần cả hai.
- **Nhầm giá trị với phần thưởng** — phần thưởng là tín hiệu của một bước. Giá trị là tổng kỳ vọng dài hạn, nên hành động thưởng 0 vẫn có thể có giá trị cao.
- **Nhầm vị trí của $\gamma$** — $\gamma$ chỉ nhân với giá trị của bước sau, không nhân với phần thưởng $r$ vừa nhận.
- **Nhầm phương trình của $q_\pi$ với $v_\pi$** — ở $q_\pi(s,a)$, hành động đầu đã cố định nên không nhân $\pi(a \mid s)$. Chính sách chỉ xuất hiện từ trạng thái $s'$.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, không nhìn lại công thức:

1. Phương trình Bellman nói điều gì về quan hệ giữa hiện tại và tương lai?
2. Vì sao phương trình cho $v_\pi$ có hai lớp tổng, và mỗi lớp đại diện cho ai?
3. Phương trình cho $q_\pi$ khác phương trình cho $v_\pi$ ở điểm nào?
4. Khi nào bạn giải trực tiếp được hệ Bellman, và khi nào thì không?

## 11. Câu hỏi ôn tập

### Câu 1

Công thức nào là phương trình Bellman đúng cho hàm giá trị trạng thái $v_\pi(s)$?

A. $\sum_a \pi(a \mid s) \sum_{s',r} p(s',r \mid s,a)\,[\gamma r + v_\pi(s')]$  
B. $\sum_{s',r} p(s',r \mid s,a) \sum_a \,[r + \gamma\, v_\pi(s)]$  
C. $\sum_a \pi(a \mid s) \sum_{s',r} p(s',r \mid s,a)\,[r + \gamma\, v_\pi(s')]$  
D. $\max_a \sum_{s',r} p(s',r \mid s,a)\,[r + \gamma\, v_\pi(s')]$  

**Đáp án:** C. **Giải thích:** C lấy trung bình theo chính sách, rồi theo môi trường, và chiết khấu giá trị trạng thái kế. A đặt $\gamma$ nhầm vào phần thưởng. B bỏ mất $\pi$ và dùng giá trị của $s$ thay cho $s'$. D lấy giá trị lớn nhất thay vì trung bình theo $\pi$.

### Câu 2

Tại trạng thái $s$, chính sách chọn $a_1$ với xác suất 0,25 và $a_2$ với xác suất 0,75. Hành động $a_1$ cho thưởng 4 và chắc chắn đến $s_1$. Hành động $a_2$ cho thưởng 0 và chắc chắn đến $s_2$. Biết $v_\pi(s_1) = 8$, $v_\pi(s_2) = 4$ và $\gamma = 0{,}5$. Giá trị $v_\pi(s)$ là bao nhiêu?

A. 3,5  
B. 5,0  
C. 6,0  
D. 8,0  

**Đáp án:** A. **Giải thích:** giá trị hai hành động là $4 + 0{,}5 \times 8 = 8$ và $0 + 0{,}5 \times 4 = 2$, nên $v_\pi(s) = 0{,}25 \times 8 + 0{,}75 \times 2 = 3{,}5$. B là trung bình cộng không theo xác suất. C là kết quả khi quên nhân $\gamma$. D chỉ là giá trị của riêng $a_1$.

### Câu 3

Trong phương trình Bellman cho $q_\pi(s,a)$, xác suất của chính sách được dùng ở đâu?

A. Nhân với toàn bộ vế phải để chọn hành động đầu tiên $a$ tại $s$  
B. Thay cho xác suất chuyển $p$ khi tính trạng thái kế tiếp $s'$  
C. Nhân với phần thưởng $r$ nhận được ngay sau hành động $a$  
D. Lấy trung bình giá trị các hành động $a'$ tại trạng thái $s'$  

**Đáp án:** D. **Giải thích:** hành động $a$ đã cho trước, nên chính sách chỉ quyết định từ $s'$, qua tổng $\sum_{a'} \pi(a' \mid s')\, q_\pi(s',a')$. A sai vì không cần chọn lại $a$. B sai vì trạng thái kế do môi trường quyết định. C sai vì phần thưởng chỉ được lấy trung bình theo $p$.

### Câu 4

Những nhận định nào đúng về phương trình Bellman cho $v_\pi$? (chọn nhiều)

A. Nó liên hệ giá trị của một trạng thái với giá trị các trạng thái kế tiếp  
B. Nó tự tìm ra chính sách tốt nhất mà không cần cho trước chính sách nào  
C. Nó giúp tránh việc liệt kê từng chuỗi tương lai dài có thể xảy ra  
D. Với MDP hữu hạn đã biết mô hình, nó tạo thành một hệ phương trình  

**Đáp án:** A, C, D. **Giải thích:** A và C đúng vì phương trình chỉ nhìn trước một bước, phần còn lại nằm trong giá trị trạng thái kế. D đúng vì mỗi trạng thái cho một phương trình. B sai vì phương trình này chỉ đánh giá một chính sách đã cho.

### Câu 5

Đúng hay sai: Với một MDP hữu hạn và một chính sách cố định, các phương trình Bellman cho $v_\pi$ là phi tuyến theo những giá trị chưa biết.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** $\pi$, $p$, $r$ và $\gamma$ đều là các đại lượng đã biết, còn các ẩn $v_\pi(s)$ chỉ được nhân với hằng số rồi cộng lại. Vì vậy hệ là tuyến tính.

### Câu 6

Lý do chính khiến việc giải trực tiếp hệ Bellman không khả thi với bài toán như cờ vua là gì?

A. Phương trình Bellman không còn đúng khi trò chơi có đối thủ hoặc có nhiều nước đi  
B. Số trạng thái quá lớn nên hệ có quá nhiều ẩn để giải  
C. Hệ số chiết khấu buộc phải bằng 0 nên mọi trạng thái đều có giá trị giống nhau  
D. Phần thưởng chỉ xuất hiện ở cuối ván nên không thể viết được phương trình nào  

**Đáp án:** B. **Giải thích:** mỗi trạng thái là một ẩn, và chi phí giải hệ tăng rất nhanh theo số ẩn. A sai vì số nước đi nhiều không làm phương trình sai, và đối thủ có chính sách cố định có thể coi là một phần của môi trường. C sai vì không có ràng buộc đó. D sai vì phần thưởng bằng 0 ở các bước giữa vẫn đưa vào phương trình được.

### Câu 7

Thực hiện hành động $a$ tại $s$: với xác suất 0,8 nhận thưởng 5 và đến $s_1$, với xác suất 0,2 nhận thưởng 0 và đến $s_2$. Biết $v_\pi(s_1) = 10$, $v_\pi(s_2) = -5$ và $\gamma = 0{,}9$. Giá trị $q_\pi(s,a)$ là bao nhiêu?

A. 11,2  
B. 11,0  
C. 10,3  
D. 4,75  

**Đáp án:** C. **Giải thích:** $q_\pi(s,a) = 0{,}8 \times (5 + 9) + 0{,}2 \times (0 - 4{,}5) = 11{,}2 - 0{,}9 = 10{,}3$. A bỏ sót nhánh đến $s_2$. B quên nhân $\gamma$. D lấy trung bình cộng hai nhánh thay vì theo xác suất.

### Câu 8

Vì sao phương trình Bellman thay được một tổng phần thưởng dài vô hạn bằng một quan hệ chỉ gồm một bước?

**Đáp án:** Vì lợi tức thỏa mãn $G_t = R_{t+1} + \gamma G_{t+1}$, nên toàn bộ phần thưởng từ sau bước kế tiếp được gói trong giá trị của trạng thái kế. Lấy kỳ vọng theo chính sách và môi trường thì được quan hệ giữa $v_\pi(s)$ và $v_\pi(s')$.

## 12. Tóm tắt kiến thức

- Lợi tức có tính đệ quy: $G_t = R_{t+1} + \gamma G_{t+1}$.
- Phương trình Bellman cho $v_\pi$ lấy trung bình theo $\pi$ và $p$ của đại lượng $r + \gamma\, v_\pi(s')$.
- Phương trình cho $q_\pi$ cố định hành động đầu, rồi lấy trung bình theo $\pi$ tại trạng thái kế.
- Phương trình nối giá trị các trạng thái với nhau và tránh phải xét từng tương lai.
- MDP nhỏ đã biết mô hình có thể giải trực tiếp bằng hệ tuyến tính; bài toán lớn cần cách khác.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng, phần phương trình Bellman.
- Nên đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, phần về Bellman equation, backup diagram và Markov decision process.

## 14. Bài học tiếp theo

Học tiếp bài [Chính sách và hàm giá trị tối ưu](./03-chinh-sach-va-ham-gia-tri-toi-uu.md). Bạn đã biết cách đánh giá một chính sách, bước tiếp theo là xác định thế nào là chính sách tốt nhất và phương trình Bellman thay đổi ra sao khi đó.
