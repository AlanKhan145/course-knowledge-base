---
id: "rl3--15"
title: "Actor-critic với phần thưởng trung bình"
description: "Giải thích và vận dụng actor-critic theo mục tiêu phần thưởng trung bình, gồm TD error vi phân, cập nhật softmax và tile coding."
order: 3
duration: 25
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "actor-critic", "average-reward"]
objectives:
  - "Giải thích mục tiêu phần thưởng trung bình và giá trị vi phân trong bài toán liên tục."
  - "Viết được TD error vi phân và phân biệt cập nhật critic với actor."
  - "Mô tả mã giả softmax actor-critic kết hợp tile coding."
  - "Tính tay một bước cập nhật tham số critic, actor và ước lượng phần thưởng trung bình."
prerequisites:
  - "Định lý policy gradient và ước lượng gradient"
assessment: true
---

# Actor-critic với phần thưởng trung bình

> [!SUMMARY] Tóm tắt nhanh
> Bài học xây dựng actor-critic cho tác vụ kéo dài, nơi mục tiêu là tối đa hóa phần thưởng trung bình theo thời gian thay vì tổng phần thưởng chiết khấu. Critic dùng sai số TD vi phân để đánh giá trạng thái, còn actor dùng tín hiệu đó để cải thiện chính sách.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong một số tác vụ, tác nhân không có một tập rõ ràng gồm lúc bắt đầu và lúc kết thúc. Ví dụ, bộ điều khiển có thể liên tục điều chỉnh máy móc hoặc một dịch vụ luôn phải chọn cách phân bổ tài nguyên tiếp theo. Khi đó, tổng phần thưởng của cả episode không phải mục tiêu tự nhiên; ta quan tâm đến mức thưởng trung bình trên mỗi bước. Bài này nối cách tham số hóa chính sách và gradient chính sách với một critic học bằng TD, tạo thành kiến trúc actor-critic. Bài kế tiếp mở rộng actor sang hành động liên tục bằng chính sách Gauss.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu phần thưởng trung bình và giá trị vi phân trong bài toán liên tục.
- [ ] Viết được TD error vi phân và phân biệt cập nhật critic với actor.
- [ ] Mô tả mã giả softmax actor-critic kết hợp tile coding.
- [ ] Tính tay một bước cập nhật tham số critic, actor và ước lượng phần thưởng trung bình.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Định lý policy gradient và ước lượng gradient](./02-dinh-ly-policy-gradient-va-uoc-luong-gradient.md). Hai ý cần nhớ: chính sách có tham số $\theta$ tạo phân phối hành động $\pi_\theta(a\mid s)$; gradient log-policy cho biết nên thay đổi tham số theo hướng nào để tăng xác suất hành động đã chọn. Trong actor-critic, critic cung cấp tín hiệu học có phương sai thấp hơn mẫu tổng phần thưởng dài.

## 4. Thử đoán trước

1. Nếu tác vụ không có điểm kết thúc tự nhiên, ta có thể so sánh chính sách bằng đại lượng nào?
2. Vì sao critic cần trừ phần thưởng trung bình ước lượng khỏi phần thưởng tức thời?
3. Actor nên tăng hay giảm xác suất hành động khi TD error vi phân dương?

## 5. Kiến thức cốt lõi

### 5.1. Mục tiêu phần thưởng trung bình

Với chính sách $\pi$, phần thưởng trung bình dài hạn được ký hiệu $r(\pi)$. Trực giác của nó là tổng phần thưởng nhận được chia cho số bước, khi quá trình chạy đủ lâu. Mục tiêu là tìm chính sách có $r(\pi)$ lớn. Ký hiệu $\bar r$ dùng cho ước lượng đang học của $r(\pi)$.

Trong thiết lập continuing, chuyển trạng thái sau hành động là $S_{t+1}$ và phần thưởng là $R_{t+1}$. Giá trị vi phân $v_\pi(s)$ đo mức tốt tương đối của trạng thái $s$ so với mức nền trung bình. Một trạng thái có giá trị vi phân cao thường dẫn đến phần thưởng dài hạn tốt hơn mức trung bình, chứ không nhất thiết có tổng phần thưởng vô hạn lớn hơn.

### 5.2. Sai số TD vi phân

Critic xấp xỉ giá trị bằng $\hat v(s;w)$ với tham số $w$. Một bước TD dùng sai số:

$$\delta_t=R_{t+1}-\bar r+\hat v(S_{t+1};w)-\hat v(S_t;w).$$

Ba thành phần lần lượt là phần thưởng vừa nhận, hiệu chỉnh theo mức nền trung bình, và chênh lệch giá trị giữa trạng thái kế tiếp với hiện tại. Nếu $\delta_t>0$, kết quả chuyển tiếp tốt hơn ước lượng hiện tại dự kiến; nếu âm, kết quả tệ hơn. Không có hệ số chiết khấu $\gamma$ trong công thức continuing average-reward cơ bản này.

Với xấp xỉ tuyến tính $\hat v(s;w)=w^\top x(s)$, cập nhật bán-gradient của critic là $w\leftarrow w+\alpha_w\delta_t x(S_t)$. Ước lượng phần thưởng trung bình thường cập nhật $\bar r\leftarrow\bar r+\beta\delta_t$. $\alpha_w$ và $\beta$ là tốc độ học riêng.

### 5.3. Actor nhận tín hiệu từ critic

Actor có chính sách $\pi_\theta(a\mid s)$. Cập nhật cơ bản là $\theta\leftarrow\theta+\alpha_\theta\delta_t\nabla_\theta\log\pi_\theta(A_t\mid S_t)$. Delta dương đẩy chính sách theo hướng tăng xác suất hành động vừa chọn; delta âm đẩy theo hướng giảm. Critic học dự đoán giá trị vi phân, còn actor học lựa chọn hành động. Chia vai trò như vậy là ý nghĩa của actor-critic.

### 5.4. Softmax và tile coding

Với hành động rời rạc, actor có thể tạo preference $h(s,a)=\theta_a^\top x(s)$ rồi dùng softmax: $\pi(a\mid s)=\exp(h(s,a))/\sum_b\exp(h(s,b))$. Vector đặc trưng $x(s)$ biểu diễn trạng thái. Tile coding chia không gian trạng thái thành các lưới chồng lệch nhau; mỗi trạng thái kích hoạt một số đặc trưng nhị phân. Nhờ các lưới lệch, những trạng thái gần nhau có thể chia sẻ đặc trưng và tổng quát hóa, trong khi vẫn giữ biểu diễn thưa.

| Thành phần | Tham số | Tín hiệu cập nhật | Vai trò |
|---|---|---|---|
| Critic | $w$ | $\delta_t x(S_t)$ | Ước lượng giá trị vi phân |
| Ước lượng nền | $\bar r$ | $\delta_t$ | Theo dõi phần thưởng trung bình |
| Actor | $\theta$ | $\delta_t\nabla_\theta\log\pi$ | Điều chỉnh xác suất hành động |

### 5.5. Mã giả một bước

```text
Khởi tạo θ, w, r̄
Lặp theo từng bước:
    quan sát S
    chọn A theo πθ(·|S)
    thực hiện A, nhận R và S'
    δ ← R - r̄ + v̂(S'; w) - v̂(S; w)
    w ← w + αw δ x(S)
    r̄ ← r̄ + β δ
    θ ← θ + αθ δ ∇θ log πθ(A|S)
    S ← S'
```

## 6. Giải thích chi tiết

TD error vi phân là tín hiệu chung nhưng mỗi thành phần dùng nó khác nhau. Critic điều chỉnh dự đoán để lần sau sai số nhỏ hơn. Actor không trực tiếp học một giá trị cho từng hành động; nó điều chỉnh phân phối hành động thông qua gradient log-policy. Cách này tránh phải đợi đến cuối episode mới biết hành động trước đó có ích hay không.

Ở dạng average-reward, $R_{t+1}-\bar r$ hỏi liệu bước vừa qua tốt hơn hay kém hơn mức thường thấy. Hai giá trị trạng thái sau đó sửa tín hiệu theo triển vọng tương lai. Do đó, chỉ nhìn phần thưởng tức thời có thể gây đánh giá sai: một hành động nhận thưởng nhỏ ngay bây giờ nhưng đưa tới trạng thái tốt có thể có delta dương.

> [!TIP] Đọc dấu delta
> Hãy đọc $\delta_t$ như “kết quả thực tế trừ dự đoán”: dương là tốt hơn kỳ vọng, âm là kém hơn kỳ vọng. Dấu này tác động đến cả critic lẫn actor, nhưng qua các công thức khác nhau.

Việc ước lượng $\bar r$ là cần thiết vì giá trị vi phân chỉ xác định đến một hằng số cộng. Mức nền giúp so sánh chuyển tiếp theo phần thưởng trung bình trên mỗi bước. Trong thực tế, tốc độ học của $\bar r$ thường cần được chọn cẩn thận; cập nhật quá nhanh có thể làm mức nền dao động, còn quá chậm thì không theo kịp chính sách đang đổi.

> [!WARNING] Không trộn hai mục tiêu
> Công thức này dành cho mục tiêu phần thưởng trung bình trong tác vụ continuing. Không thay riêng $R_{t+1}-\bar r$ bằng phần thưởng chiết khấu của bài episodic mà vẫn giữ nguyên cách diễn giải giá trị vi phân.

Tile coding là một lựa chọn biểu diễn, không phải một thuật toán actor-critic độc lập. Critic có thể dùng đặc trưng $x(s)$ để xấp xỉ giá trị; actor có thể dùng cùng đặc trưng để tính preference cho từng hành động. Vì đặc trưng nhị phân thưa, cập nhật thường chỉ chạm vào các trọng số tương ứng với tile đang hoạt động. Cần bảo đảm cách mã hóa trạng thái nhất quán cho cả lúc dự đoán và cập nhật.

### 6.1. Softmax gradient

Nếu logits là $h(s,a)=\theta_a^\top x(s)$, đạo hàm log xác suất hành động đã chọn theo vector tham số của hành động $b$ là $[\mathbf{1}(b=a)-\pi(b\mid s)]x(s)$. Vì vậy, actor vừa tăng preference của hành động được chọn vừa giảm preference của các hành động khác theo xác suất hiện tại. Đây là cách softmax giữ phân phối chuẩn hóa mà không cần cập nhật xác suất trực tiếp.

## 7. Ví dụ minh họa

Giả sử một trạng thái có một đặc trưng đang hoạt động $x(s)=1$, critic tuyến tính cho $\hat v(s)=0.2$ và trạng thái kế tiếp có $\hat v(s')=0.5$. Theo tính tay, đặt $R=2$, $\bar r=1$, ta được $\delta=2-1+0.5-0.2=1.3$. Delta dương cho thấy chuyển tiếp tốt hơn dự kiến.

Xét hai hành động có logits bằng nhau, nên mỗi hành động có xác suất $0.5$. Tác nhân đã chọn hành động A. Đặt $\alpha_\theta=0.1$, $\alpha_w=0.05$, $\beta=0.01$. Với tile đang kích hoạt bằng 1, đạo hàm log-policy của logit A là $1-0.5=0.5$; của logit B là $0-0.5=-0.5$. Actor cập nhật logit A thêm $0.1\cdot1.3\cdot0.5=0.065$ và logit B giảm $0.065$. Critic tăng trọng số tile thêm $0.05\cdot1.3\cdot1=0.065$; ước lượng nền tăng $0.01\cdot1.3=0.013$. Các con số cập nhật này là tính tay từ giả định trong ví dụ, không phải kết quả thực nghiệm. Lý do actor tăng xác suất A là delta dương; lý do critic tăng trọng số là đặc trưng hiện tại bằng 1.

## 8. Thực hành

Cho $R=1.5$, $\bar r=1$, $\hat v(s)=0.4$, $\hat v(s')=0.6$, $x(s)=1$. Dùng $\alpha_w=0.1$, $\beta=0.02$. Chính sách có hai hành động với xác suất ban đầu $0.5$ mỗi hành động; A được chọn và $\alpha_\theta=0.1$. Giả sử trọng số critic ban đầu là $w=0.4$ và logit actor ban đầu của A, B đều bằng 0. Tính delta, cập nhật $w$, $\bar r$ và hai logits.

- [ ] Tính delta TD vi phân.
- [ ] Tính cập nhật critic và mức nền.
- [ ] Dùng gradient softmax để cập nhật logits A và B.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$\delta=1.5-1+0.6-0.4=0.7$. Vì $x(s)=1$, $w$ mới bằng $0.4+0.1\cdot0.7=0.47$; $\bar r$ mới bằng $1+0.02\cdot0.7=1.014$. Gradient log-policy theo logits A, B lần lượt là $0.5$ và $-0.5$. Logit A tăng $0.1\cdot0.7\cdot0.5=0.035$ thành $0.035$; logit B giảm $0.035$ thành $-0.035$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phần thưởng trung bình với tổng phần thưởng** — $r(\pi)$ đo phần thưởng dài hạn trên mỗi bước, không phải tổng không giới hạn của toàn bộ quá trình.
- **Nhầm delta với phần thưởng tức thời** — delta còn gồm mức nền $\bar r$ và chênh lệch giá trị trạng thái.
- **Nhầm critic với actor** — critic cập nhật $w$ để dự đoán; actor cập nhật $\theta$ để đổi chính sách.
- **Nhầm tile coding với softmax** — tile coding tạo đặc trưng trạng thái, còn softmax biến preference thành phân phối hành động.

## 10. Giải thích bằng lời của bạn

1. Vì sao bài toán continuing phù hợp với mục tiêu phần thưởng trung bình?
2. Hãy diễn giải từng thành phần trong công thức $\delta_t$.
3. Actor và critic nhận cùng delta nhưng thay đổi những gì khác nhau?
4. Tile coding giúp ích gì khi trạng thái có nhiều chiều liên tục?

## 11. Câu hỏi ôn tập

### Câu 1

Trong mục tiêu average-reward, $r(\pi)$ biểu thị điều gì?

A. Phần thưởng dài hạn trung bình trên mỗi bước dưới chính sách $\pi$  
B. Tổng phần thưởng của episode gần nhất  
C. Xác suất chọn hành động tốt nhất trong trạng thái hiện tại  
D. Giá trị của trạng thái kế tiếp sau một lần chuyển  

**Đáp án:** A. **Giải thích:** $r(\pi)$ là phần thưởng trung bình dài hạn; các lựa chọn còn lại là tổng episode, xác suất hành động hoặc giá trị trạng thái.

### Câu 2

Trong TD error vi phân, vì sao có số hạng $-\bar r$?

A. Để biến giá trị thành xác suất hành động  
B. Để hiệu chỉnh phần thưởng theo mức trung bình mỗi bước  
C. Để loại bỏ hoàn toàn giá trị trạng thái kế tiếp  
D. Để bảo đảm delta luôn dương  

**Đáp án:** B. **Giải thích:** Trừ mức nền trung bình giúp đo kết quả của bước so với tốc độ thưởng thường thấy; nó không biến giá trị thành xác suất, bỏ giá trị kế tiếp hay ép delta dương.

### Câu 3

Một cập nhật actor-critic có $R=2$, $\bar r=1$, $\hat v(s')=0.5$ và $\hat v(s)=0.2$. Delta bằng bao nhiêu?

A. $0.7$  
B. $1.0$  
C. $1.3$  
D. $1.7$  

**Đáp án:** C. **Giải thích:** $2-1+0.5-0.2=1.3$; các giá trị khác không khớp phép tính của công thức TD error vi phân.

### Câu 4

(Chọn nhiều) Trong softmax actor-critic với tile coding, phát biểu nào đúng?

A. Tile coding có thể cung cấp đặc trưng thưa cho trạng thái.  
B. Softmax chuẩn hóa preference thành xác suất hành động.  
C. Critic dùng TD error để cập nhật tham số giá trị.  
D. Tile coding tự quyết định hành động mà không cần chính sách.  

**Đáp án:** A, B, C. **Giải thích:** Tile coding biểu diễn trạng thái, softmax tạo phân phối hành động và critic học từ TD error; tile coding không tự chọn hành động.

### Câu 5

Đúng hay sai: Khi $\delta_t>0$, actor tăng xác suất hành động vừa chọn theo cập nhật policy gradient, nếu tốc độ học dương.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Delta dương nhân với gradient log-policy đẩy tham số theo hướng tăng xác suất hành động đã chọn; độ lớn thay đổi còn phụ thuộc gradient và tốc độ học.

### Câu 6

Thành phần nào được cập nhật bằng $w\leftarrow w+\alpha_w\delta_t x(S_t)$ trong critic tuyến tính?

A. Tham số chính sách $\theta$  
B. Phân phối xác suất $\pi$ trực tiếp  
C. Trọng số giá trị $w$  
D. Hành động $A_t$  

**Đáp án:** C. **Giải thích:** Đây là cập nhật bán-gradient cho trọng số xấp xỉ giá trị; actor có cập nhật riêng qua gradient log-policy.

### Câu 7

Vì sao có thể dùng cùng $\delta_t$ cho actor và critic mà không làm hai vai trò trùng nhau?

**Đáp án:** Critic dùng delta để sửa dự đoán giá trị vi phân, còn actor nhân delta với gradient log-policy để điều chỉnh xác suất hành động. Tín hiệu chung đánh giá kết quả, nhưng mỗi bộ tham số được cập nhật theo mục tiêu riêng.

## 12. Tóm tắt kiến thức

- Mục tiêu average-reward phù hợp với tác vụ continuing, nơi phần thưởng trung bình mỗi bước có ý nghĩa hơn tổng episode.
- TD error vi phân là $R_{t+1}-\bar r+\hat v(S_{t+1})-\hat v(S_t)$.
- Critic cập nhật $w$ và mức nền $\bar r$; actor cập nhật $\theta$ bằng delta nhân gradient log-policy.
- Softmax ánh xạ preference thành xác suất; tile coding cung cấp đặc trưng trạng thái thưa và có chia sẻ.
- Dấu của delta cho biết chuyển tiếp tốt hơn hay kém hơn kỳ vọng, từ đó định hướng cập nhật.

## 13. Tài liệu tham khảo

- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Average-reward reinforcement learning
- Policy gradient theorem

## 14. Bài học tiếp theo

Tiếp tục với [Chính sách Gauss cho hành động liên tục](./04-chinh-sach-gauss-cho-hanh-dong-lien-tuc.md) để chuyển từ softmax cho hành động rời rạc sang chính sách xác suất trên không gian hành động liên tục.
