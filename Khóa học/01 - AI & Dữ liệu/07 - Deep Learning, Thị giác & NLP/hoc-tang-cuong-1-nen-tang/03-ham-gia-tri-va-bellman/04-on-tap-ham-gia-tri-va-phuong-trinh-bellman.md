---
id: "rl1--12"
title: "Ôn tập: Hàm giá trị và phương trình Bellman"
description: "Hệ thống lại chính sách, hàm giá trị, phương trình Bellman và tính tối ưu, rồi tự kiểm tra bằng 16 câu hỏi có giải thích."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "value-function", "bellman-equation", "optimal-policy"]
objectives:
  - "Phân biệt chính sách tất định với chính sách ngẫu nhiên, hàm giá trị trạng thái với hàm giá trị hành động"
  - "Vận dụng phương trình Bellman để tính giá trị trong các bài toán nhỏ"
  - "Giải thích quan hệ giữa chính sách tối ưu, hàm giá trị tối ưu v* và q*"
  - "Nêu lý do thực tế thường phải xấp xỉ thay vì tìm lời giải tối ưu chính xác"
prerequisites:
  - "Bài trước: Chính sách và hàm giá trị tối ưu"
assessment: true
---

# Ôn tập: Hàm giá trị và phương trình Bellman

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại cách mô tả hành vi của tác nhân, cách đo mức tốt của trạng thái và hành động, và cách các giá trị đó liên hệ với nhau. Đây là nền móng trực tiếp cho các thuật toán quy hoạch động.

## 1. Tổng quan

Học tăng cường là một cách tiếp cận bài toán ra quyết định tuần tự dưới sự không chắc chắn. Module này trả lời ba câu hỏi nối tiếp nhau.

- **Tác nhân hành xử thế nào?** Câu trả lời là chính sách $\pi$.
- **Hành xử như vậy thì tốt đến đâu?** Câu trả lời là hàm giá trị $v_\pi$ và $q_\pi$, cùng phương trình Bellman để tính chúng.
- **Cách hành xử tốt nhất là gì?** Câu trả lời là chính sách tối ưu $\pi_*$ với các hàm giá trị $v_*$ và $q_*$.

Bài ôn giúp bạn kiểm tra xem mình có phân biệt được các khái niệm gần giống nhau và tự tính được giá trị trên ví dụ nhỏ hay chưa. Nên làm câu hỏi trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Phân biệt chính sách tất định với chính sách ngẫu nhiên, $v_\pi$ với $q_\pi$.
- [ ] Vận dụng phương trình Bellman để tính giá trị trong bài toán nhỏ.
- [ ] Giải thích quan hệ giữa $\pi_*$, $v_*$ và $q_*$.
- [ ] Nêu lý do thực tế thường phải xấp xỉ thay vì giải tối ưu chính xác.

## 3. Kiến thức cần chuẩn bị

Nếu còn vướng phần nào, hãy đọc lại bài tương ứng:

- [Chính sách và hàm giá trị](./01-chinh-sach-va-ham-gia-tri.md)
- [Phương trình Bellman](./02-phuong-trinh-bellman.md)
- Bài trước: [Chính sách và hàm giá trị tối ưu](./03-chinh-sach-va-ham-gia-tri-toi-uu.md)

Bạn cũng cần nhớ lợi tức có chiết khấu: $G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \cdots$, và biết kỳ vọng là trung bình có trọng số theo xác suất.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Chính sách pi"] --> B["Lợi tức G"]
    B --> C["Giá trị trạng thái v pi"]
    B --> D["Giá trị hành động q pi"]
    C --> E["Phương trình Bellman kỳ vọng"]
    D --> E
    E --> F["So sánh các chính sách"]
    F --> G["Chính sách tối ưu"]
    G --> H["Giá trị tối ưu v sao và q sao"]
    H --> I["Xấp xỉ trong thực tế"]
```

Chính sách quyết định tác nhân đi qua những tình huống nào, nên quyết định luôn cả lợi tức thu được. Lấy kỳ vọng của lợi tức, ta có $v_\pi$ và $q_\pi$. Phương trình Bellman nối giá trị ở hiện tại với giá trị ở bước kế tiếp. Nhờ có giá trị, ta so sánh được các chính sách và định nghĩa được chính sách tối ưu. Khi bài toán quá lớn, ta chấp nhận lời giải gần đúng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Policy** (chính sách) | Cách hành xử của tác nhân tại một thời điểm, là ánh xạ từ trạng thái cảm nhận được sang hành động | Robot thấy pin yếu thì đi sạc |
| **Deterministic policy** (chính sách tất định) | Mỗi trạng thái ứng với đúng một hành động, $\pi(s)=a$, $\pi: \mathcal{S} \to \mathcal{A}$ | Bảng: $s_0$ chọn $a_1$, $s_1$ chọn $a_0$ |
| **Stochastic policy** (chính sách ngẫu nhiên) | Gán xác suất $\pi(a \vert s)$ cho mỗi hành động ở mỗi trạng thái, không âm và có tổng bằng 1 | Rẽ trái 0,3 và rẽ phải 0,7 |
| **Return** (lợi tức) | Tổng phần thưởng có chiết khấu từ sau thời điểm $t$, ký hiệu $G_t$ | Thưởng 1 rồi 2, $\gamma=0{,}5$, được $1+0{,}5\cdot 2=2$ |
| **State-value function** (hàm giá trị trạng thái) | $v_\pi(s)=\mathbb{E}_\pi[G_t \mid S_t=s]$, lợi tức kỳ vọng khi bắt đầu ở $s$ và theo $\pi$ | Mức "lợi thế" của một thế cờ |
| **Action-value function** (hàm giá trị hành động) | $q_\pi(s,a)=\mathbb{E}_\pi[G_t \mid S_t=s, A_t=a]$, lợi tức kỳ vọng khi làm $a$ ở $s$ rồi theo $\pi$ | Mức tốt của một nước đi ở thế cờ đó |
| **Bellman equation** (phương trình Bellman) | Biểu diễn giá trị của trạng thái hoặc cặp trạng thái, hành động qua phần thưởng kế tiếp và giá trị kế tiếp | $v(s)=2+0{,}5\,v(s)$ |
| **Discount factor** (hệ số chiết khấu) | Số $\gamma \in [0,1]$ làm giảm trọng số của phần thưởng càng xa | $\gamma=0$ chỉ quan tâm thưởng ngay |
| **Optimal policy** (chính sách tối ưu) | $\pi_*$ tốt hơn hoặc bằng mọi chính sách khác ở mọi trạng thái | Cách chơi không bị cách nào vượt qua |
| **Optimal value functions** (hàm giá trị tối ưu) | $v_*(s)=\max_\pi v_\pi(s)$ và $q_*(s,a)=\max_\pi q_\pi(s,a)$ | Điểm kỳ vọng cao nhất có thể đạt từ $s$ |
| **Approximation** (xấp xỉ) | Học quyết định đủ tốt, dồn công sức vào trạng thái thường gặp | Ít tốn tài nguyên cho tình huống hiếm |

### Các công thức cần thuộc

Phương trình Bellman cho một chính sách $\pi$:

$$v_\pi(s)=\sum_a \pi(a\mid s)\sum_{s',r} p(s',r\mid s,a)\,\big[r+\gamma v_\pi(s')\big]$$

$$q_\pi(s,a)=\sum_{s',r} p(s',r\mid s,a)\,\Big[r+\gamma \sum_{a'}\pi(a'\mid s')\,q_\pi(s',a')\Big]$$

Ở đây $p(s',r\mid s,a)$ là xác suất sang trạng thái $s'$ và nhận thưởng $r$ khi làm $a$ ở $s$.

Phương trình Bellman tối ưu:

$$v_*(s)=\max_a \sum_{s',r} p(s',r\mid s,a)\,\big[r+\gamma v_*(s')\big]$$

$$q_*(s,a)=\sum_{s',r} p(s',r\mid s,a)\,\big[r+\gamma \max_{a'} q_*(s',a')\big]$$

Quan hệ giữa hai hàm tối ưu là $v_*(s)=\max_a q_*(s,a)$. Khi đã có $q_*$, chỉ cần chọn hành động có $q_*$ lớn nhất là được một chính sách tối ưu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Giá trị luôn gắn với một chính sách, nên viết $v_\pi$, $q_\pi$ thay vì $v$, $q$ chung chung. Trong phương trình của $q_\pi$, tổng theo $s', r$ nằm ngoài, còn tổng theo $a'$ nằm trong ngoặc. Sự tồn tại của chính sách tối ưu là một định lý (với MDP hữu hạn), không phải tiên đề.

## 6. Ví dụ minh họa

### Giải mẫu câu 6: tính giá trị hành động từ trạng thái kế tiếp

Đề cho hai nhánh: xác suất 0,8 sang $s_1$ với thưởng 5, xác suất 0,2 sang $s_2$ với thưởng 0. Biết $v_\pi(s_1)=10$, $v_\pi(s_2)=20$ và $\gamma=0{,}9$.

1. Với mỗi nhánh, tính "thưởng ngay cộng giá trị kế tiếp đã chiết khấu". Nhánh một: $5+0{,}9\cdot 10=14$. Nhánh hai: $0+0{,}9\cdot 20=18$.
2. Lấy trung bình theo xác suất: $0{,}8\cdot 14+0{,}2\cdot 18=14{,}8$ (tính tay).

Cách loại phương án sai: 16 là kết quả khi quên nhân $\gamma$. 11,2 chỉ tính nhánh thứ nhất. 16 và 11,2 đều dễ gặp khi làm vội. 17 không ứng với phép lấy trọng số nào theo đúng xác suất đã cho.

### Giải mẫu câu 11: giá trị tối ưu khi có vòng lặp

Ở $s$ có hai lựa chọn: "ở lại" nhận 1 rồi quay về $s$, hoặc "kết thúc" nhận 3 rồi dừng, với $\gamma=0{,}9$.

1. Viết phương trình tối ưu: $v_*(s)=\max\{1+0{,}9\,v_*(s),\;3\}$.
2. Thử giả thiết "luôn kết thúc": $v=3$. Khi đó ở lại một lần rồi kết thúc được $1+0{,}9\cdot 3=3{,}7>3$. Vậy 3 chưa tối ưu.
3. Thử "luôn ở lại": $v=1+0{,}9v$, suy ra $v=10$. Kiểm tra lại: $\max\{10,3\}=10$, phương trình được thỏa mãn.

Cách loại phương án sai: 3 là chọn theo phần thưởng trước mắt. 3,7 mới chỉ cải thiện một bước. 1,9 là tổng thưởng của đúng hai lần ở lại, bỏ qua mọi bước sau đó.

### Giải mẫu câu 10: nhiều chính sách tối ưu

Điểm mấu chốt là phân biệt **chính sách** với **giá trị**. Giả sử ở một trạng thái có hai hành động cùng đạt $q_*$ lớn nhất. Chọn hành động nào cũng tối ưu, nên có ít nhất hai chính sách tối ưu khác nhau. Tuy vậy giá trị của chúng bằng nhau ở mọi trạng thái, và đều là $v_*$. Vì thế phát biểu "chính sách tối ưu là duy nhất" sai, còn ba phát biểu kia đúng.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Phần thưởng và giá trị | Phần thưởng là tín hiệu ở một bước. Giá trị là kỳ vọng của cả lợi tức về sau |
| $v_\pi$ và $q_\pi$ | $q_\pi$ cố định thêm hành động đầu tiên, hành động đó không cần do $\pi$ chọn |
| $\pi(s)$ và $\pi(a \vert s)$ | $\pi(s)$ trả về một hành động. $\pi(a \vert s)$ trả về một xác suất |
| $p$ và $\pi$ | $p$ thuộc về môi trường. $\pi$ thuộc về tác nhân |
| $v_\pi$ và $v_*$ | $v_\pi$ đánh giá một chính sách cho trước. $v_*$ lấy mức cao nhất trên mọi chính sách |
| Tổng theo $\pi$ và phép $\max$ | Phương trình kỳ vọng lấy trung bình theo $\pi$. Phương trình tối ưu chọn hành động lớn nhất |

> [!WARNING] So sánh chính sách
> $\pi$ tốt hơn hoặc bằng $\pi'$ chỉ khi $v_\pi(s) \ge v_{\pi'}(s)$ ở **mọi** trạng thái. Hai chính sách mà mỗi bên hơn ở một số trạng thái thì không xếp hạng được theo tiêu chí này.

## 8. Câu hỏi ôn tập

### Câu 1

Một chính sách tất định trên tập hành động gồm $a_0, a_1, a_2$ cho: $s_0$ chọn $a_1$, $s_1$ chọn $a_0$, $s_2$ chọn $a_0$. Nhận xét nào đúng?

A. Không hợp lệ, vì hai trạng thái khác nhau không được dùng chung một hành động  
B. Hợp lệ, dù $a_2$ không được chọn ở trạng thái nào  
C. Không hợp lệ, vì mỗi hành động phải được gán cho ít nhất một trạng thái  
D. Hợp lệ, nhưng đây là chính sách ngẫu nhiên vì $a_0$ xuất hiện hai lần  

**Đáp án:** B. **Giải thích:** Chính sách tất định chỉ yêu cầu mỗi trạng thái có đúng một hành động. A và C đặt ra những ràng buộc không tồn tại. D sai vì tính ngẫu nhiên nói về việc chọn hành động ở một trạng thái, không phải số lần một hành động xuất hiện trong bảng.

### Câu 2

Ở trạng thái $s$ có ba hành động. Những bộ xác suất nào tạo thành một chính sách ngẫu nhiên hợp lệ tại $s$? (chọn nhiều)

A. 0,5; 0,3; 0,2  
B. 0,6; 0,6; −0,2  
C. 0; 1; 0  
D. 0,4; 0,4; 0,4  

**Đáp án:** A, C. **Giải thích:** Mọi xác suất phải không âm và tổng bằng 1. A và C thỏa cả hai điều kiện. B có tổng bằng 1 nhưng chứa số âm. D có tổng 1,2.

### Câu 3

Đúng hay sai: Chính sách tất định có thể xem là trường hợp đặc biệt của chính sách ngẫu nhiên, trong đó một hành động có xác suất bằng 1 ở mỗi trạng thái.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đặt xác suất 1 cho hành động $\pi(s)$ và 0 cho các hành động còn lại, ta được một phân phối hợp lệ thể hiện đúng hành vi tất định.

### Câu 4

Điểm khác nhau giữa $v_\pi(s)$ và $q_\pi(s,a)$ là gì?

A. $v_\pi$ tính phần thưởng ngay, còn $q_\pi$ tính toàn bộ phần thưởng từ bước sau trở đi  
B. $v_\pi$ phụ thuộc vào chính sách, còn $q_\pi$ chỉ phụ thuộc vào động lực của môi trường  
C. $q_\pi$ cố định thêm hành động đầu tiên là $a$, sau đó mới theo $\pi$  
D. $q_\pi$ luôn lớn hơn hoặc bằng $v_\pi$ vì có thêm thông tin về hành động được chọn  

**Đáp án:** C. **Giải thích:** Cả hai đều là lợi tức kỳ vọng, chỉ khác điều kiện ban đầu. A sai vì cả hai đều tính toàn bộ lợi tức. B sai vì $q_\pi$ cũng phụ thuộc $\pi$ ở các bước sau. D sai vì hành động $a$ có thể kém hơn mức trung bình của $\pi$.

### Câu 5

Tại trạng thái $s$, chính sách chọn $a_1$ với xác suất 0,25 và $a_2$ với xác suất 0,75. Biết $q_\pi(s,a_1)=8$ và $q_\pi(s,a_2)=4$. Giá trị $v_\pi(s)$ là bao nhiêu?

A. 6  
B. 8  
C. 4  
D. 5  

**Đáp án:** D. **Giải thích:** $v_\pi(s)=\sum_a \pi(a\mid s)q_\pi(s,a)=0{,}25\cdot 8+0{,}75\cdot 4=5$. A là trung bình không trọng số. B và C chỉ lấy một hành động.

### Câu 6

Làm hành động $a$ ở $s$: với xác suất 0,8 sang $s_1$ và nhận thưởng 5, với xác suất 0,2 sang $s_2$ và nhận thưởng 0. Cho $\gamma=0{,}9$, $v_\pi(s_1)=10$, $v_\pi(s_2)=20$. Tính $q_\pi(s,a)$.

A. 14,8  
B. 16,0  
C. 11,2  
D. 17,0  

**Đáp án:** A. **Giải thích:** $0{,}8\cdot(5+0{,}9\cdot 10)+0{,}2\cdot(0+0{,}9\cdot 20)=11{,}2+3{,}6=14{,}8$. B bỏ quên $\gamma$. C thiếu nhánh sang $s_2$. D không lấy trọng số đúng theo xác suất.

### Câu 7

Trạng thái $s$ chỉ có một hành động. Mỗi bước tác nhân nhận thưởng 2 và quay lại chính $s$. Với $\gamma=0{,}5$, $v_\pi(s)$ bằng bao nhiêu?

A. 2  
B. 4  
C. 3  
D. 1  

**Đáp án:** B. **Giải thích:** Phương trình Bellman cho $v=2+0{,}5v$, nên $v=4$. A chỉ tính thưởng đầu tiên. C chỉ tính hai bước đầu. D là kết quả của phép nhân $2\cdot 0{,}5$.

### Câu 8

Đúng hay sai: Chỉ cần $v_\pi(s) \ge v_{\pi'}(s)$ ở ít nhất một trạng thái thì có thể kết luận chính sách $\pi$ tốt hơn hoặc bằng chính sách $\pi'$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bất đẳng thức phải đúng ở mọi trạng thái. Một chính sách có thể hơn ở trạng thái này nhưng kém ở trạng thái khác.

### Câu 9

Biểu thức nào là phương trình Bellman đúng cho $q_\pi(s,a)$?

A. $\sum_{a} \pi(a\mid s) \sum_{s',r} p(s',r\mid s,a)\,[r+\gamma v_\pi(s')]$  
B. $\sum_{s',r} p(s',r\mid s,a)\,[r+\gamma \max_{a'} q_\pi(s',a')]$  
C. $\sum_{s',r} p(s',r\mid s,a)\,[r+\gamma \sum_{a'} \pi(a'\mid s')\,q_\pi(s',a')]$  
D. $\sum_{s',r} p(s',r\mid s,a)\,\gamma\,[r+\sum_{a'} q_\pi(s',a')]$  

**Đáp án:** C. **Giải thích:** Hành động $a$ đã cố định, nên chỉ lấy kỳ vọng theo môi trường, rồi theo $\pi$ ở trạng thái kế tiếp. A là phương trình của $v_\pi(s)$. B dùng phép max, không phản ánh chính sách $\pi$ đang đánh giá. D chiết khấu cả thưởng ngay và cộng các giá trị mà không có trọng số.

### Câu 10

Với một MDP hữu hạn có $\gamma<1$, những phát biểu nào đúng? (chọn nhiều)

A. Luôn tồn tại ít nhất một chính sách tối ưu  
B. Mọi chính sách tối ưu đều có chung hàm giá trị trạng thái $v_*$  
C. Chỉ có duy nhất một chính sách tối ưu trong mọi trường hợp  
D. Ở mọi trạng thái, $v_*(s)=\max_a q_*(s,a)$  

**Đáp án:** A, B, D. **Giải thích:** A, B, D là các tính chất chuẩn của MDP hữu hạn. C sai vì khi nhiều hành động cùng đạt giá trị lớn nhất, ta có nhiều chính sách tối ưu khác nhau.

### Câu 11

Ở trạng thái $s$, hành động "ở lại" cho thưởng 1 và quay về $s$. Hành động "kết thúc" cho thưởng 3 rồi dừng hẳn. Với $\gamma=0{,}9$, $v_*(s)$ bằng bao nhiêu?

A. 3  
B. 3,7  
C. 1,9  
D. 10  

**Đáp án:** D. **Giải thích:** Luôn ở lại cho $v=1+0{,}9v$, tức $v=10$, lớn hơn mọi cách có kết thúc. A là kết thúc ngay. B là ở lại một lần rồi kết thúc. C chỉ cộng thưởng của hai lần ở lại đầu tiên.

### Câu 12

Giả sử robot hút bụi của bạn Lan đang ở trạng thái $s$ và đã biết chính xác: $q_*(s,\text{tìm rác})=9$, $q_*(s,\text{đi sạc})=6$, $q_*(s,\text{chờ})=4$. Kết luận nào đúng?

A. Nên tìm rác, và $v_*(s)=9$  
B. Nên chọn ngẫu nhiên đều ba hành động, và $v_*(s)$ là trung bình của ba giá trị  
C. Nên đi sạc vì đó là lựa chọn an toàn, và $v_*(s)=6$  
D. Chưa thể chọn nếu chưa biết xác suất chuyển trạng thái của môi trường  

**Đáp án:** A. **Giải thích:** Chính sách tối ưu chọn hành động có $q_*$ lớn nhất. B làm giảm giá trị kỳ vọng. C bỏ qua việc $q_*$ đã tính cả hậu quả lâu dài, kể cả rủi ro hết pin. D sai vì ảnh hưởng của môi trường đã nằm trong $q_*$.

### Câu 13

Giả sử một công ty kho vận có bài toán điều phối với số trạng thái quá lớn để tính và lưu giá trị tối ưu cho tất cả. Hướng làm nào hợp lý nhất?

A. Chờ tính xong chính xác $v_*$ cho mọi trạng thái rồi mới đưa vào dùng  
B. Chia đều công sức học cho mọi trạng thái, kể cả những trạng thái gần như không xảy ra  
C. Đặt $\gamma=0$ để chính sách tham lam theo thưởng ngay trở thành tối ưu cho bài toán gốc  
D. Học xấp xỉ, dồn nỗ lực vào các trạng thái thường gặp  

**Đáp án:** D. **Giải thích:** Xấp xỉ giúp quyết định tốt ở nơi hay xảy ra với chi phí chấp nhận được. A không khả thi về thời gian và bộ nhớ. B lãng phí tài nguyên. C làm đổi mục tiêu, nên không còn tối ưu cho bài toán gốc.

### Câu 14

Câu hỏi tự luận ngắn: Phương trình Bellman giúp ích gì so với việc liệt kê mọi chuỗi diễn biến tương lai để tính giá trị một trạng thái?

**Đáp án:** Nó biểu diễn giá trị của một trạng thái qua phần thưởng kế tiếp và giá trị các trạng thái kế tiếp, nên không phải liệt kê từng chuỗi tương lai. Với MDP hữu hạn đã biết mô hình, ta được một hệ phương trình có thể giải để tìm giá trị.

### Câu 15

Câu hỏi tự luận ngắn: Đã biết $v_*$ và mô hình $p(s',r\mid s,a)$, làm thế nào để chọn hành động tối ưu ở trạng thái $s$?

**Đáp án:** Nhìn trước một bước: với mỗi hành động tính $\sum_{s',r} p(s',r\mid s,a)[r+\gamma v_*(s')]$, rồi chọn hành động cho kết quả lớn nhất.

### Câu 16

Câu hỏi tự luận ngắn: Kể ba trở ngại khiến việc tìm chính xác chính sách tối ưu thường khó khả thi trong thực tế.

**Đáp án:** Chi phí tính toán và thời gian rất lớn khi có nhiều trạng thái, hành động; chi phí bộ nhớ để lưu giá trị; và khó xây dựng mô hình đầy đủ, chính xác của môi trường.

## 9. Tóm tắt kiến thức

- Chính sách mô tả cách tác nhân hành động: tất định $\pi(s)=a$ hoặc ngẫu nhiên $\pi(a\mid s)$ với tổng xác suất bằng 1.
- $v_\pi(s)$ và $q_\pi(s,a)$ là lợi tức kỳ vọng, khác nhau ở chỗ $q_\pi$ cố định thêm hành động đầu tiên.
- Phương trình Bellman nối giá trị hiện tại với phần thưởng kế tiếp và giá trị kế tiếp.
- Chính sách được so sánh trên mọi trạng thái; MDP hữu hạn luôn có ít nhất một chính sách tối ưu.
- $v_*(s)=\max_a q_*(s,a)$, và chọn hành động tham lam theo $q_*$ cho chính sách tối ưu.
- Phương trình kỳ vọng lấy trung bình theo $\pi$, phương trình tối ưu dùng phép max.
- Bài toán lớn thường cần xấp xỉ vì giới hạn tính toán, bộ nhớ và mô hình.

## 10. Bài học tiếp theo

Ở module Quy hoạch động, các phương trình Bellman được biến thành thuật toán lặp. Bước đầu tiên là tính $v_\pi$ cho một chính sách cho trước: [Đánh giá chính sách (dự đoán)](../04-quy-hoach-dong/01-danh-gia-chinh-sach-du-doan.md).
