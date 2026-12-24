---
id: "rl1--08"
title: "Ôn tập: Quá trình quyết định Markov"
description: "Sau bài này, bạn mô tả được một bài toán dưới dạng MDP, chọn được cách đặt phần thưởng và tính được lợi tức có chiết khấu."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "markov-decision-process", "reward", "return", "discounting"]
objectives:
  - "Giải thích được các thành phần của MDP, hàm động lực và tính chất Markov"
  - "So sánh được bài toán bandit với MDP, bài toán theo tập với bài toán liên tục"
  - "Vận dụng được công thức lợi tức để tính tay G_t với hệ số chiết khấu cho trước"
  - "Đánh giá được một cách đặt phần thưởng có phản ánh đúng mục tiêu hay không"
prerequisites:
  - "Bài trước: Bài toán theo tập và liên tục, lợi tức có chiết khấu"
assessment: true
---

# Ôn tập: Quá trình quyết định Markov

> [!SUMMARY] Tóm tắt nhanh
> MDP mô tả bài toán mà hành động hôm nay làm thay đổi cả tình huống ngày mai. Bài này gom lại các khái niệm, công thức và lỗi hay gặp của module, rồi kiểm tra bạn bằng một bộ câu hỏi.

## 1. Tổng quan

Module này đi qua ba ý lớn:

- **Mô hình hóa:** viết một bài toán thành trạng thái, hành động, phần thưởng và xác suất chuyển tiếp.
- **Mục tiêu:** dùng một tín hiệu số là phần thưởng để nói cho tác nhân biết cần đạt điều gì.
- **Lợi tức:** cộng phần thưởng theo thời gian, cho bài toán có điểm kết thúc và bài toán chạy mãi.

Bài ôn giúp bạn nối ba ý này thành một mạch và tự phát hiện chỗ còn nhầm. Nên làm câu hỏi trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Giải thích được MDP, hàm động lực $p(s', r \mid s, a)$ và tính chất Markov.
- [ ] So sánh được bandit với MDP, bài toán theo tập với bài toán liên tục.
- [ ] Tính tay được lợi tức $G_t$ từ một chuỗi phần thưởng và hệ số $\gamma$.
- [ ] Nhận ra cách đặt phần thưởng khiến tác nhân học sai mục tiêu.

## 3. Kiến thức cần chuẩn bị

Nếu một mục dưới đây còn lạ, hãy đọc lại trước khi làm đề:

- [Quá trình quyết định Markov và mục tiêu học tăng cường](./01-qua-trinh-quyet-dinh-markov-va-muc-tieu-hoc-tang.md)
- [Bài toán theo tập và liên tục, lợi tức có chiết khấu](./02-bai-toan-theo-tap-va-lien-tuc-loi-tuc-co-chiet-khau.md) (bài liền trước)

Bạn cũng cần nhớ khái niệm kỳ vọng trong xác suất và bài toán k-armed bandit.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Tác nhân"] -->|"hành động"| B["Môi trường"]
    B -->|"trạng thái mới và phần thưởng"| A
    B --> C["Hàm động lực"]
    C --> D["Tính chất Markov"]
    B --> E["Phần thưởng"]
    E --> F["Lợi tức"]
    F --> G["Theo tập"]
    F --> H["Liên tục"]
    H --> I["Hệ số chiết khấu"]
```

Tác nhân và môi trường trao đổi với nhau theo từng bước thời gian. Hàm động lực mô tả môi trường phản ứng ra sao, và nó chỉ cần trạng thái cùng hành động hiện tại. Phần thưởng cộng dồn theo thời gian thành lợi tức. Bài toán theo tập cộng đến bước kết thúc, còn bài toán liên tục cần hệ số chiết khấu để tổng không phình ra vô hạn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Markov Decision Process (MDP)** (quá trình quyết định Markov) | Mô hình toán cho việc ra quyết định tuần tự khi kết quả không chắc chắn | Robot chọn đường trong mê cung |
| **Agent** (tác nhân) | Thực thể học và ra quyết định | Chương trình chơi cờ |
| **Environment** (môi trường) | Mọi thứ bên ngoài tác nhân mà nó tương tác | Bàn cờ và đối thủ |
| **State** (trạng thái) | Thông tin về môi trường mà tác nhân nhận ở bước $t$, $S_t \in \mathcal{S}$ | Vị trí các quân cờ |
| **Action** (hành động) | Lựa chọn của tác nhân, $A_t \in \mathcal{A}(S_t)$ | Đi một nước cờ |
| **Reward** (phần thưởng) | Tín hiệu số môi trường gửi về, $R_{t+1} \in \mathcal{R} \subset \mathbb{R}$ | Thắng +1, thua -1, hòa 0 |
| **Trajectory** (chuỗi tương tác) | Dãy $S_0, A_0, R_1, S_1, A_1, R_2, S_2, \dots$ | Diễn biến một ván cờ |
| **Dynamics** (động lực môi trường) | Xác suất $p(s', r \mid s, a)$ nhận trạng thái $s'$ và phần thưởng $r$ sau khi làm $a$ ở $s$ | Đi thẳng trên sàn trơn có thể bị trượt |
| **Markov property** (tính chất Markov) | $S_t$ và $R_t$ chỉ phụ thuộc $S_{t-1}$ và $A_{t-1}$, không cần lịch sử xa hơn | Thế cờ kèm các quyền đi còn lại |
| **k-armed bandit** (máy đánh bạc k cần) | Chọn lặp lại trong cùng một tình huống, hành động không đổi trạng thái tương lai | Chọn một trong vài mẫu tiêu đề |
| **Reward hypothesis** (giả thuyết phần thưởng) | Mọi mục tiêu có thể xem là tối đa hóa giá trị kỳ vọng của tổng tích lũy một tín hiệu vô hướng | Robot nhặt lon được +1 mỗi lon |
| **Goal-reward** (thưởng khi đạt đích) | +1 khi đạt mục tiêu, 0 ở mọi nơi khác | +1 khi ra khỏi mê cung |
| **Action-penalty** (phạt theo bước) | -1 ở mỗi bước khi chưa đạt mục tiêu | -1 mỗi bước còn trong mê cung |
| **Return** (lợi tức) | Tổng phần thưởng nhận được sau bước $t$, có thể có chiết khấu, ký hiệu $G_t$ | Tổng điểm từ lúc này đến hết ván |
| **Episode** (tập) | Một đoạn tương tác trọn vẹn, độc lập với các tập khác | Một ván cờ |
| **Terminal state** (trạng thái kết thúc) | Trạng thái làm tập dừng lại, sau đó đặt lại từ đầu | Chiếu hết, hòa, xin thua |
| **Episodic task** (bài toán theo tập) | Tương tác tự tách thành các tập | Cờ vua |
| **Continuing task** (bài toán liên tục) | Tương tác kéo dài mãi, không có trạng thái kết thúc | Bộ điều nhiệt của tòa nhà |
| **Discount factor** (hệ số chiết khấu) | Số $\gamma \in [0, 1]$ quyết định phần thưởng xa đáng giá bao nhiêu | $\gamma = 0.9$ |

### Ba công thức cần thuộc

Lợi tức của bài toán theo tập, với $T$ là bước kết thúc:

$$G_t = R_{t+1} + R_{t+2} + \dots + R_T$$

Lợi tức có chiết khấu của bài toán liên tục:

$$G_t = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}$$

Công thức đệ quy, nối hai bước liên tiếp:

$$G_t = R_{t+1} + \gamma G_{t+1}$$

Nếu $\gamma < 1$ và mọi phần thưởng có độ lớn không quá $R_{max}$ thì tổng vô hạn là hữu hạn, với $\vert G_t \vert \le \dfrac{R_{max}}{1 - \gamma}$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Lợi tức $G_t$ là tổng phần thưởng thực tế, một đại lượng ngẫu nhiên; tác nhân tối đa hóa **kỳ vọng** của nó. Tổng dừng ở $R_T$ chỉ dùng khi có bước kết thúc, còn bài toán liên tục dùng tổng vô hạn. Với $\gamma = 1$, phần thưởng gần và xa có trọng số bằng hệt nhau.

### Ba cách làm ra máy thông minh

- **Lập trình sẵn hành vi:** giống cho một người con cá. Gặp tình huống mới, phải có người viết thêm chương trình.
- **Học từ ví dụ** (học có giám sát và không giám sát): giống dạy người đó câu cá. Hoàn cảnh đổi thì phải cập nhật dữ liệu.
- **Học tăng cường:** giống làm cho người đó thích ăn cá. Chỉ mã hóa mục tiêu, tác nhân tự tìm cách, chẳng hạn không câu được thì đi siêu thị mua.

Đây là hình ảnh trực giác. Trong thực tế, học tăng cường vẫn cần thời gian học lại khi môi trường thay đổi.

## 6. Ví dụ minh họa

### Tính lợi tức từ cuối lên (Câu 10)

Đề cho $\gamma = 0.8$, $T = 5$ và phần thưởng $-3, 5, 2, 7, 1$. Vì tập kết thúc ở bước 5 nên $G_5 = 0$. Áp dụng $G_t = R_{t+1} + \gamma G_{t+1}$ lùi dần (tính tay):

| Bước $t$ | Phép tính | $G_t$ |
|---|---|---|
| 4 | $1 + 0.8 \times 0$ | 1 |
| 3 | $7 + 0.8 \times 1$ | 7.8 |
| 2 | $2 + 0.8 \times 7.8$ | 8.24 |
| 1 | $5 + 0.8 \times 8.24$ | 11.592 |
| 0 | $-3 + 0.8 \times 11.592$ | 6.2736 |

Loại phương án: 8.24 là $G_2$ và 11.592 là $G_1$, tức là dừng quá sớm. Số 12 là tổng không chiết khấu. Còn lại 6.2736.

Đoạn mã sau làm đúng phép lùi đó:

```python
rewards = [-3, 5, 2, 7, 1]
gamma = 0.8
g = 0.0
for r in reversed(rewards):
    g = r + gamma * g
print(round(g, 4))
```

### Thúc tác nhân đi nhanh trong mê cung (Câu 11)

Tác nhân được +1 khi tới đích, 0 ở các bước khác, và $\gamma = 1$. Đi 10 bước hay 1000 bước đều cho lợi tức bằng 1, nên nó không có lý do đi nhanh. Muốn sửa, đường ngắn phải cho lợi tức **lớn hơn** đường dài. Thử từng phương án:

- $\gamma = 0.9$: tới đích sau $n$ bước cho $G_0 = 0.9^{n-1}$. Càng lâu càng nhỏ, đạt yêu cầu.
- +1 mỗi bước: ở lại càng lâu càng được nhiều, ngược mục tiêu.
- -1 mỗi bước: mỗi bước thừa đều bị trừ, đạt yêu cầu.
- 0 mỗi bước: đây chính là tình trạng hiện tại, không đổi gì.

### Trạng thái Markov của hệ thống thị giác (Câu 6)

Câu hỏi cần đặt ra là: quan sát hiện tại đã đủ để dự đoán tương lai chưa, hay biết thêm lịch sử sẽ đoán tốt hơn?

- Camera bình thường chỉ thấy một phần cảnh. Vật bị che khuất vẫn có thể xuất hiện ở khung hình sau. Một ảnh là chưa đủ.
- Camera hỏng luôn trả về một ảnh tĩnh. Quan sát tiếp theo chắc chắn là ảnh đó, lịch sử không thêm được gì. Quan sát này là Markov, dù nó vô dụng.

Vì thế "Markov" không có nghĩa là "biết mọi thứ về thế giới". Phương án cho rằng camera tốt thì có trạng thái Markov còn camera hỏng thì không đã đảo ngược hai trường hợp.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Phần thưởng và lợi tức | $R_{t+1}$ là tín hiệu của một bước; $G_t$ là tổng của nhiều bước về sau |
| Bandit và MDP | Trong MDP, hành động còn quyết định tình huống tiếp theo |
| Trạng thái và quan sát | Quan sát chỉ là trạng thái Markov khi đủ để dự đoán như biết cả lịch sử |
| Theo tập và liên tục | Xét xem tương tác có điểm kết thúc tự nhiên rồi đặt lại hay không |
| Mục tiêu và cách làm | Phần thưởng nói **cần đạt gì**, không chỉ **làm thế nào** |

**Bandit hay MDP.** Giả sử một con thỏ thấy cà rốt (+10) và bông cải (+3), nhưng cạnh cà rốt có con hổ. Nhìn kiểu bandit, thỏ chỉ so phần thưởng tức thời và chọn cà rốt. Nhìn kiểu MDP, thỏ tính cả trạng thái tiếp theo, nên bông cải có thể là lựa chọn tốt hơn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Bandit hợp khi tác nhân gặp đi gặp lại một tình huống, **hành động tốt nhất không đổi** và hành động không ảnh hưởng tương lai. Điều đó không có nghĩa mọi hành động đã chọn đều tối ưu. Tính chất Markov nói tương lai chỉ phụ thuộc trạng thái và hành động **hiện tại**, không cần thêm quá khứ xa hơn.

**Đặt phần thưởng.** Với tác nhân chơi cờ, chỉ nên thưởng khi thắng. Nếu thưởng cho việc ăn quân, nó có thể học cách ăn thật nhiều quân rồi thua ván.

Hai cách mã hóa phổ biến đều có điểm yếu:

- Thưởng khi đạt đích, với $\gamma = 1$, không tạo cảm giác gấp. Dùng $\gamma < 1$ thì đường ngắn lại được ưu tiên.
- Phạt -1 mỗi bước thúc tác nhân đi nhanh. Nhưng nếu có khả năng bị kẹt và không bao giờ tới đích, tổng phạt không có giới hạn khi không chiết khấu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với bài toán thoát mê cung, phần thưởng khuyến khích thoát nhanh là **-1** cho mỗi bước trước khi thoát. Nếu cho +1 mỗi bước, tác nhân sẽ cố ở lại trong mê cung.

> [!TIP] Mẹo
> Giả thuyết phần thưởng là công cụ làm việc, không phải chân lý tuyệt đối. Hãy quan sát tác nhân thật sự làm gì, và để ý cả những hành vi của con người không giống việc tối đa hóa phần thưởng.

## 8. Câu hỏi ôn tập

### Câu 1

Trong học tăng cường, thực thể học và ra quyết định được gọi là gì?

A. Môi trường  
B. Tín hiệu phần thưởng  
C. Tác nhân  
D. Trạng thái  

**Đáp án:** C. **Giải thích:** Tác nhân là bên học và chọn hành động. Môi trường là thứ tác nhân tương tác, phần thưởng là tín hiệu phản hồi, trạng thái là thông tin mô tả tình huống.

### Câu 2

Ở mỗi bước thời gian, sau khi nhận trạng thái, tác nhân thực hiện điều gì?

A. Một phần thưởng  
B. Một hành động  
C. Một môi trường  
D. Một trạng thái  

**Đáp án:** B. **Giải thích:** Tác nhân chọn hành động $A_t$. Phần thưởng và trạng thái tiếp theo do môi trường trả về, còn môi trường không phải thứ tác nhân thực hiện.

### Câu 3

Một tác nhân đang học một bài toán theo tập. Phát biểu nào đúng?

A. Mọi tập đều phải có số bước bằng nhau  
B. Tác nhân phải giữ một hành động suốt cả tập  
C. Trạng thái đầu tập sau phụ thuộc kết quả tập trước  
D. Số bước có thể khác nhau giữa các tập  

**Đáp án:** D. **Giải thích:** Tập dừng khi chạm trạng thái kết thúc, có thể sớm hoặc muộn. A sai vì không có độ dài cố định bắt buộc. B sai vì tác nhân chọn hành động ở từng bước. C sai vì các tập bắt đầu độc lập với nhau.

### Câu 4

MDP là viết tắt của khái niệm nào?

A. Markov Decision Process, quá trình quyết định Markov  
B. Markov Dynamic Programming, quy hoạch động Markov  
C. Markov Deterministic Policy, chính sách xác định Markov  
D. Meaningful Decision Process, quá trình quyết định có ý nghĩa  

**Đáp án:** A. **Giải thích:** MDP là Markov Decision Process. Quy hoạch động là nhóm phương pháp giải, chính sách xác định là một kiểu chính sách, còn phương án D không phải thuật ngữ chuẩn.

### Câu 5

Đúng hay sai: Bài toán điều khiển cánh tay robot, với trạng thái gồm góc khớp, vận tốc khớp và vị trí các vật, hành động là điện áp cho từng động cơ, phần thưởng +1 cho mỗi vật được nhặt và đặt đúng chỗ, có thể mô hình hóa thành một MDP.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bài toán có đủ trạng thái, hành động và phần thưởng, và trạng thái chứa thông tin cần để dự đoán bước kế tiếp. Giá trị liên tục của điện áp hay góc khớp không ngăn việc mô hình hóa thành MDP.

### Câu 6

Xét hai trường hợp của một hệ thống thị giác. Trường hợp 1: camera hoạt động tốt, vừa bật lên và thu ảnh đầu tiên, trong đó nhiều vật bị che khuất. Trường hợp 2: camera hỏng, mãi mãi trả về cùng một ảnh tĩnh, và mọi thứ tác nhân nhận được đều không đổi. Ở trường hợp nào quan sát hiện tại là trạng thái Markov?

A. Cả hai trường hợp  
B. Chỉ trường hợp 1  
C. Chỉ trường hợp 2  
D. Không trường hợp nào  

**Đáp án:** C. **Giải thích:** Ở trường hợp 2, quan sát tiếp theo hoàn toàn đoán được từ quan sát hiện tại, lịch sử không thêm thông tin. Ở trường hợp 1, một ảnh bỏ sót vật bị che và chuyển động, nên chưa đủ để dự đoán. Vì vậy A, B và D sai.

### Câu 7

Phát biểu nào diễn đạt đúng giả thuyết phần thưởng?

A. Mọi mục tiêu đều có thể xem là tối thiểu hóa kỳ vọng tổng phần thưởng tích lũy  
B. Mọi mục tiêu đều có thể xem là tối đa hóa kỳ vọng tổng phần thưởng tích lũy  
C. Mọi mục tiêu đều có thể xem là tối đa hóa phần thưởng tức thời ở từng bước  
D. Mọi mục tiêu đều cần nhiều tín hiệu riêng và không thể gộp thành một số  

**Đáp án:** B. **Giải thích:** Giả thuyết nói về tối đa hóa kỳ vọng của tổng tích lũy một tín hiệu vô hướng. A đảo chiều tối ưu, C bỏ qua hậu quả lâu dài, D trái với ý dùng một tín hiệu duy nhất.

### Câu 8

Hệ số chiết khấu $\gamma$ ảnh hưởng thế nào đến tác nhân?

A. $\gamma$ càng lớn, phần thưởng ở xa càng được coi trọng  
B. $\gamma$ càng nhỏ, phần thưởng ở xa càng được coi trọng  
C. $\gamma$ chỉ đổi tốc độ tính toán, không đổi hành vi được ưu tiên  
D. $\gamma$ chỉ tác động đến phần thưởng đầu tiên sau mỗi hành động  

**Đáp án:** A. **Giải thích:** Phần thưởng cách $k$ bước được nhân $\gamma^k$, nên $\gamma$ lớn làm trọng số giảm chậm. B ngược chiều. C sai vì $\gamma$ đổi cả việc hành động nào tốt hơn. D sai vì phần thưởng đầu tiên $R_{t+1}$ có hệ số 1, không bị chiết khấu.

### Câu 9

Trong một bài toán liên tục, phần thưởng ở mọi bước đều là +1 và $0 \le \gamma < 1$. Lợi tức $G_t$ bằng bao nhiêu?

A. $G_t = \gamma / (1 - \gamma)$  
B. $G_t$ tiến ra vô cực  
C. $G_t = \gamma^k$ với $k$ là số bước  
D. $G_t = 1 / (1 - \gamma)$  

**Đáp án:** D. **Giải thích:** $G_t = 1 + \gamma + \gamma^2 + \dots = 1/(1-\gamma)$. A là tổng bắt đầu từ $\gamma$, thiếu số hạng đầu. B chỉ xảy ra khi $\gamma = 1$. C chỉ là trọng số của một số hạng.

### Câu 10

Cho $\gamma = 0.8$, $T = 5$ và chuỗi phần thưởng $R_1 = -3$, $R_2 = 5$, $R_3 = 2$, $R_4 = 7$, $R_5 = 1$. Giá trị $G_0$ là bao nhiêu?

A. 11.592  
B. 6.2736  
C. 12  
D. 8.24  

**Đáp án:** B. **Giải thích:** Tính lùi được $G_4 = 1$, $G_3 = 7.8$, $G_2 = 8.24$, $G_1 = 11.592$, $G_0 = 6.2736$. A là $G_1$, D là $G_2$, C là tổng không chiết khấu.

### Câu 11

Trong mê cung, tác nhân được +1 khi tới đích, 0 ở các bước khác, và $\gamma = 1$. Những thay đổi nào khiến tác nhân muốn tới đích càng nhanh càng tốt? (chọn nhiều)

A. Đặt $\gamma = 0.9$  
B. Thưởng thêm +1 ở mỗi bước thời gian  
C. Phạt -1 ở mỗi bước thời gian  
D. Giữ phần thưởng 0 ở mỗi bước chưa tới đích  

**Đáp án:** A, C. **Giải thích:** A làm phần thưởng đến muộn kém giá trị hơn. C trừ điểm cho mỗi bước kéo dài. B khuyến khích ở lại lâu. D giữ nguyên tình trạng mọi đường tới đích đều có lợi tức bằng 1.

### Câu 12

Khi nào nên mô hình hóa một vấn đề thành bài toán theo tập?

A. Khi tương tác kéo dài mãi và không có điểm dừng tự nhiên  
B. Khi số bước của mọi lần tương tác bắt buộc phải bằng nhau  
C. Khi tương tác tự nhiên tách thành các đoạn độc lập có kết thúc  
D. Khi tác nhân chỉ nhận được phần thưởng ở đúng một bước  

**Đáp án:** C. **Giải thích:** Bài toán theo tập cần các đoạn có trạng thái kết thúc và bắt đầu lại độc lập. A mô tả bài toán liên tục. B không phải điều kiện. D nói về cách đặt phần thưởng, không quyết định loại bài toán.

### Câu 13

Giả sử một cửa hàng trực tuyến muốn dùng học máy để ra quyết định. Tình huống nào cần MDP thay vì bandit k cần?

A. Chọn một trong ba màu nút, khách nào cũng như nhau và lần chọn này không ảnh hưởng lần sau  
B. Chọn một trong năm tiêu đề thư, chỉ tính lượt mở ngay và người nhận không đổi hành vi về sau  
C. Chọn một trong bốn ảnh bìa, hành động tốt nhất cố định và mỗi lượt xem độc lập với nhau  
D. Chọn mức khuyến mãi, lựa chọn hôm nay làm đổi thói quen mua của khách ở các lần sau  

**Đáp án:** D. **Giải thích:** Hành động hiện tại làm đổi trạng thái tương lai của khách, do đó ảnh hưởng phần thưởng về sau. A, B và C đều là cùng một tình huống lặp lại, không có hậu quả lâu dài, nên bandit là đủ.

### Câu 14

Đúng hay sai: Trong một MDP, dù đã biết $S_{t-1}$ và $A_{t-1}$, ta vẫn cần toàn bộ lịch sử trước đó mới xác định được phân phối của $S_t$ và $R_t$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Theo tính chất Markov, $p(s', r \mid s, a)$ chỉ cần trạng thái và hành động ngay trước đó. Trạng thái phải được định nghĩa đủ thông tin để điều này đúng.

### Câu 15

Những phát biểu nào về lợi tức là đúng? (chọn nhiều)

A. Khi $\gamma = 0$ thì $G_t = R_{t+1}$  
B. Khi $\gamma = 1$, lợi tức của bài toán liên tục luôn hữu hạn  
C. Lợi tức thỏa mãn $G_t = R_{t+1} + \gamma G_{t+1}$  
D. Nếu $\gamma < 1$ và phần thưởng không vượt $R_{max}$ thì $G_t \le R_{max}/(1-\gamma)$  

**Đáp án:** A, C, D. **Giải thích:** A đúng vì mọi số hạng sau bị nhân 0. C là công thức đệ quy. D là chặn trên bằng tổng cấp số nhân. B sai, ví dụ phần thưởng luôn +1 cho tổng vô hạn.

### Câu 16

Tự luận ngắn: Một robot bị phạt -1 ở mỗi bước cho tới khi về trạm sạc, không chiết khấu. Cách đặt này gặp vấn đề gì nếu có một xác suất nhỏ robot bị kẹt vĩnh viễn?

**Đáp án:** Khi robot có thể không bao giờ về trạm, tổng phạt có thể kéo dài vô hạn. Nếu chính sách nào cũng có xác suất dương bị kẹt như vậy thì kỳ vọng lợi tức của chúng đều là âm vô cực, nên không so sánh được chính sách nào tốt hơn.

### Câu 17

Tự luận ngắn: Một bài toán liên tục có $\gamma = 0.9$, $R_1 = 2$, và mọi phần thưởng từ $R_2$ trở đi đều bằng 3. Tính $G_1$ và $G_0$.

**Đáp án:** $G_1 = 3 / (1 - 0.9) = 30$ và $G_0 = R_1 + 0.9 \times G_1 = 2 + 27 = 29$.

## 9. Tóm tắt kiến thức

- MDP gồm trạng thái, hành động, phần thưởng và hàm động lực $p(s', r \mid s, a)$.
- Tính chất Markov: trạng thái và hành động hiện tại đủ để dự đoán bước kế tiếp.
- Bandit xử lý một tình huống lặp lại; MDP xử lý cả hậu quả của hành động lên tương lai.
- Phần thưởng nêu điều cần đạt, không dạy tác nhân cách đạt.
- Bài toán theo tập cộng đến trạng thái kết thúc; bài toán liên tục thường dùng $\gamma < 1$.
- $\gamma = 0$ chỉ nhìn bước kế tiếp; $\gamma$ càng gần 1 càng nhìn xa.
- Công thức $G_t = R_{t+1} + \gamma G_{t+1}$ cho phép tính lợi tức từ cuối lên.

## 10. Bài học tiếp theo

Bạn đã biết tác nhân cần tối đa hóa điều gì. Bước tiếp theo là đo xem mỗi trạng thái và hành động tốt đến đâu khi tác nhân hành động theo một chính sách: [Chính sách và hàm giá trị](../03-ham-gia-tri-va-bellman/01-chinh-sach-va-ham-gia-tri.md).

<!-- KIEM-TRA: Câu 5 bổ sung vị trí các vật vào trạng thái để trạng thái đủ tính Markov. Câu 6 bổ sung giả thiết mọi tín hiệu tác nhân nhận được đều không đổi ở trường hợp camera hỏng. -->
