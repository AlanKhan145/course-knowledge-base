---
id: "rl3--13"
title: "Tham số hóa chính sách và mục tiêu học"
description: "Giải thích cách biểu diễn chính sách bằng tham số và xác định mục tiêu phần thưởng trung bình cho bài toán liên tục."
order: 1
duration: 25
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "policy-gradient", "average-reward"]
objectives:
  - "Giải thích chính sách tham số hóa và phân biệt với chính sách epsilon-greedy dựa trên giá trị hành động."
  - "Mô tả cách xây dựng chính sách softmax từ đặc trưng trạng thái và hành động."
  - "Nêu lợi thế của chính sách ngẫu nhiên khi không gian hành động lớn hoặc liên tục."
  - "Vận dụng mục tiêu phần thưởng trung bình để mô tả chất lượng chính sách trong bài toán liên tục."
prerequisites:
  - "Bài trước: Ôn tập: Điều khiển với xấp xỉ"
assessment: true
---

# Tham số hóa chính sách và mục tiêu học
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách biểu diễn trực tiếp cách tác nhân chọn hành động bằng tham số, thay vì chỉ học giá trị từng hành động. Ta cũng xác định mục tiêu phần thưởng trung bình phù hợp với môi trường hoạt động liên tục.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Trong các bài trước, ta xấp xỉ giá trị trạng thái hoặc giá trị hành động rồi dùng chúng để chọn hành động. Cách đó hữu ích, nhưng thường cần một quy tắc phụ như epsilon-greedy để cân bằng khai thác và khám phá. **Policy gradient** (gradient chính sách) đi theo hướng khác: ta biểu diễn trực tiếp chính sách bằng một hàm có tham số và điều chỉnh tham số để chính sách tạo ra kết quả tốt hơn. Bài này mở đầu Module 4, chuẩn bị cho định lý policy gradient và các thuật toán actor-critic ở những bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích chính sách tham số hóa và phân biệt với chính sách epsilon-greedy dựa trên giá trị hành động.
- [ ] Mô tả cách xây dựng chính sách softmax từ đặc trưng trạng thái và hành động.
- [ ] Nêu lợi thế của chính sách ngẫu nhiên khi không gian hành động lớn hoặc liên tục.
- [ ] Vận dụng mục tiêu phần thưởng trung bình để mô tả chất lượng chính sách trong bài toán liên tục.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Ôn tập: Điều khiển với xấp xỉ](../03-dieu-khien-voi-xap-xi/04-on-tap-dieu-khien-voi-xap-xi.md). Hãy nhớ rằng hàm giá trị hành động $q_\pi(s,a)$ ước lượng lợi ích khi chọn hành động $a$ ở trạng thái $s$, rồi tiếp tục theo chính sách $\pi$. Chính sách có thể ngẫu nhiên: $\pi(a\mid s)$ là xác suất chọn hành động $a$ khi đang ở $s$.

## 4. Thử đoán trước
1. Nếu biết giá trị của từng hành động, vì sao vẫn cần một chính sách có thể chọn ngẫu nhiên?
2. Khi tập hành động có rất nhiều lựa chọn, việc lưu một giá trị riêng cho mỗi hành động gặp khó khăn gì?
3. Với một hệ thống chạy mãi không kết thúc, tiêu chí nào có thể thay thế tổng thưởng của một tập hữu hạn?

## 5. Kiến thức cốt lõi

### 5.1. Học trực tiếp chính sách
**Chính sách tham số hóa** (parameterized policy) là một phân phối hành động được xác định bởi tham số $\theta$: $\pi_\theta(a\mid s)$. Thay đổi $\theta$ làm thay đổi xác suất các hành động, do đó thay đổi hành vi của tác nhân. Với chính sách tất định, đầu ra có thể là một hành động; với chính sách ngẫu nhiên, đầu ra là phân phối xác suất.

Trong phương pháp dựa trên giá trị, ta học $q_w(s,a)$ với tham số $w$, rồi chọn hành động theo giá trị đó. Trong phương pháp policy gradient, ta học trực tiếp $\theta$ để tối ưu một mục tiêu $J(\theta)$. Hai hướng có thể kết hợp: actor biểu diễn chính sách, còn critic ước lượng giá trị để hỗ trợ cập nhật actor.

| Khía cạnh | Epsilon-greedy trên giá trị | Chính sách tham số hóa |
|---|---|---|
| Đại lượng học chính | Giá trị $q_w(s,a)$ | Xác suất hành động $\pi_\theta(a\mid s)$ |
| Chọn hành động | Thường chọn hành động giá trị cao nhất, đôi khi khám phá ngẫu nhiên | Lấy mẫu theo phân phối hoặc dùng hành động có xác suất cao |
| Điều khiển ngẫu nhiên | Phụ thuộc quy tắc khám phá ngoài hàm giá trị | Là một phần trực tiếp của chính sách |
| Không gian hành động | Cần so sánh hoặc biểu diễn nhiều hành động | Có thể biểu diễn phân phối có cấu trúc trên hành động |

### 5.2. Softmax theo đặc trưng
Với tập hành động rời rạc, ta có thể gán mỗi hành động một điểm số. Một cách tuyến tính là $h(s,a,\theta)=\theta^\top x(s,a)$, trong đó $x(s,a)$ là vector đặc trưng kết hợp trạng thái và hành động. **Softmax** biến điểm số thành xác suất:

$$
\pi_\theta(a\mid s)=\frac{\exp(h(s,a,\theta))}{\sum_{b\in\mathcal{A}}\exp(h(s,b,\theta))}.
$$

Mẫu số chuẩn hóa xác suất để tổng trên mọi hành động bằng một. Hành động có điểm cao hơn thường có xác suất lớn hơn, nhưng các hành động khác vẫn có thể được chọn. Đặc trưng có thể mã hóa các thuộc tính hữu ích, chẳng hạn hướng di chuyển, khoảng cách đến mục tiêu hoặc trạng thái hiện thời. Với mô hình phi tuyến, mạng nơ-ron có thể thay phép tuyến tính để tạo điểm số.

### 5.3. Vì sao chính sách ngẫu nhiên có ích
Epsilon-greedy thường phân phối phần xác suất khám phá theo một quy tắc đơn giản. Khi các hành động có mức độ phù hợp khác nhau, chính sách tham số hóa có thể biểu diễn lựa chọn tinh tế hơn: hành động tốt có xác suất cao, hành động kém hơn vẫn có xác suất nhỏ. Điều này giúp tránh hành vi quá cứng nhắc khi nhiều hành động gần tương đương hoặc khi môi trường có biến động.

Với không gian hành động lớn, việc lưu và cập nhật một giá trị độc lập cho từng hành động có thể kém khả thi. Đặc trưng chia sẻ thông tin giữa các hành động tương tự. Với hành động liên tục, không thể liệt kê tất cả lựa chọn để chạy softmax; thay vào đó ta cần một phân phối liên tục, chẳng hạn chính sách Gauss, sẽ được học ở bài sau. Chính sách ngẫu nhiên cũng hữu ích khi cần duy trì đa dạng lựa chọn, dù mức ngẫu nhiên phải được kiểm soát để không làm giảm chất lượng hành vi.

### 5.4. Mục tiêu phần thưởng trung bình
Trong bài toán episodic, có thể đo chất lượng bằng tổng phần thưởng chiết khấu trong một episode. Nhưng với tác vụ liên tục, không có điểm kết thúc tự nhiên. Một tiêu chí là **phần thưởng trung bình** (average reward) của chính sách $\pi$, ký hiệu $r(\pi)$: phần thưởng kỳ vọng trên mỗi bước trong dài hạn.

Nếu chuỗi vận hành có tính ổn định phù hợp, có thể hình dung:

$$
r(\pi)=\lim_{T\to\infty}\frac{1}{T}\mathbb{E}_\pi\left[\sum_{t=1}^{T}R_t\right].
$$

Mục tiêu là tìm chính sách có $r(\pi)$ cao. Cách nhìn này đánh giá tốc độ thu thưởng bền vững thay vì tổng thưởng trong một khoảng dài tùy ý. Nó không dùng hệ số chiết khấu để làm giảm trọng số của phần thưởng xa theo thời gian; vì vậy cần lưu ý các giả định về hành vi dài hạn và tính ổn định của quá trình.

### 5.5. Sơ đồ các thành phần
```mermaid
flowchart LR
S["Trạng thái s"] --> F["Đặc trưng x s a"]
T["Tham số theta"] --> H["Điểm số hành động"]
F --> H
H --> P["Chính sách pi theta"]
P --> A["Chọn hành động a"]
A --> R["Phần thưởng và trạng thái tiếp"]
R --> J["Mục tiêu dài hạn r pi"]
J --> T
```

## 6. Giải thích chi tiết

### 6.1. Tham số chính sách làm gì?
Hãy xem $\theta$ như các nút điều chỉnh cách tác nhân đánh giá hành động. Trong softmax tuyến tính, mỗi chiều của $\theta$ điều chỉnh mức ảnh hưởng của một đặc trưng lên điểm số. Khi một hành động tạo kết quả tốt trong những tình huống nhất định, thuật toán cập nhật có thể tăng xác suất hành động đó trong các tình huống có đặc trưng tương tự. Bài kế tiếp sẽ trình bày cách tính hướng cập nhật từ trải nghiệm.

Khác biệt cốt lõi là mục tiêu học. Học giá trị cố gắng dự đoán lợi ích của trạng thái hoặc cặp trạng thái-hành động. Học chính sách thay đổi phân phối hành động để cải thiện kết quả. Nếu chỉ học giá trị, việc biến giá trị thành hành động thường cần một bước chọn riêng. Học trực tiếp chính sách gộp lựa chọn đó vào mô hình.

> [!TIP] Khi nào dùng
> Cân nhắc chính sách tham số hóa khi cần chính sách ngẫu nhiên có cấu trúc, hoặc khi không gian hành động lớn đến mức không tiện duy trì bảng giá trị cho từng hành động. Với tập hành động nhỏ và rời rạc, phương pháp dựa trên giá trị vẫn có thể đơn giản và hiệu quả.

### 6.2. Giới hạn và lựa chọn mục tiêu
Softmax không tự đảm bảo tìm được chính sách tối ưu. Kết quả phụ thuộc vào đặc trưng, cách khởi tạo, dữ liệu trải nghiệm và quy tắc cập nhật. Nếu đặc trưng bỏ sót yếu tố quan trọng, mô hình có thể không biểu diễn được hành vi cần thiết. Nếu xác suất bị quá tập trung sớm, tác nhân có thể ít thử các lựa chọn khác.

> [!WARNING] Đừng nhầm mục tiêu
> Phần thưởng trung bình là phần thưởng trên mỗi bước dài hạn, không phải tổng phần thưởng của một episode. Trong tác vụ episodic, hai tiêu chí có thể dẫn đến cách đánh giá khác nhau, nhất là khi thời lượng episode thay đổi.

Ký hiệu $r(\pi)$ tập trung vào chất lượng dài hạn của chính sách. Trong thực tế, quá trình chuyển trạng thái có thể chưa ổn định hoặc dữ liệu quan sát hữu hạn; khi ấy ước lượng thực nghiệm chỉ là xấp xỉ. Các thuật toán actor-critic với phần thưởng trung bình sẽ xây dựng cách cập nhật thích hợp ở phần tiếp theo của module.

## 7. Ví dụ minh họa
Giả sử một robot ở hành lang có ba hành động rời rạc: tiến, rẽ trái và rẽ phải. Đặc trưng $x(s,a)$ ghi nhận việc hành động có hướng về lối ra hay không và hành lang phía trước có bị cản hay không. Mô hình tuyến tính tạo điểm số $h(s,a,\theta)$ cho từng hành động; softmax chuyển ba điểm số thành xác suất.

1. Robot quan sát trạng thái hiện tại và tạo đặc trưng cho từng hành động khả dĩ.
2. Mỗi vector đặc trưng được nhân với $\theta$ để có điểm số. Điểm số cao hơn dẫn đến xác suất cao hơn sau softmax.
3. Robot lấy mẫu một hành động từ phân phối. Nếu hai hướng gần tương đương, cả hai vẫn có cơ hội được thử thay vì luôn chọn một hướng duy nhất.
4. Trong hành lang hoạt động liên tục, ta theo dõi phần thưởng mỗi bước. Một chính sách được đánh giá bằng trung bình dài hạn $r(\pi)$; nếu robot nhận thưởng đều đặn khi tiến gần lối ra mà tránh va chạm, chính sách đó có thể có mục tiêu trung bình tốt hơn chính sách chỉ tạo một tổng thưởng lớn trong một đoạn ngắn.

Đây là mô tả tính chất, không phải số đo thực nghiệm. Softmax xử lý được ba hành động rời rạc trong ví dụ; nếu robot cần chọn góc lái bất kỳ trong một khoảng liên tục, cần một dạng phân phối liên tục thay thế.

## 8. Thực hành
**Đề bài:** Một tác nhân điều khiển quạt trong phòng có hành động rời rạc: tăng, giữ, giảm. Hãy phác thảo cách dùng chính sách softmax theo đặc trưng và chọn tiêu chí đánh giá phù hợp nếu hệ thống chạy liên tục.

- [ ] Nêu đầu vào trạng thái và ít nhất hai đặc trưng có thể dùng cho từng hành động.
- [ ] Viết biểu thức điểm số tuyến tính và công thức softmax.
- [ ] Giải thích vì sao hành động không có điểm cao nhất vẫn có xác suất được chọn.
- [ ] Nêu vì sao phần thưởng trung bình phù hợp hơn tổng thưởng episode trong tình huống này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng trạng thái gồm nhiệt độ hiện tại và độ lệch so với mức mong muốn. Đặc trưng cho mỗi hành động có thể biểu diễn độ lệch nhiệt độ và hướng tác động dự kiến của hành động. Điểm số là $h(s,a,\theta)=\theta^\top x(s,a)$, rồi xác suất được tính bằng softmax trên ba hành động. Mọi hành động có xác suất dương nếu điểm số hữu hạn, nên tác nhân vẫn có thể thử phương án khác. Vì hệ thống chạy liên tục, $r(\pi)$ đo phần thưởng kỳ vọng trung bình trên mỗi bước dài hạn, không phụ thuộc vào cách chia episode tùy ý.

</details>

## 9. Những lỗi thường gặp
- **Nhầm chính sách với hàm giá trị** — $q_w(s,a)$ dự đoán lợi ích; $\pi_\theta(a\mid s)$ mô tả phân phối hành động.
- **Nhầm softmax với chọn tất định** — softmax tạo xác suất; lấy hành động có xác suất lớn nhất là một lựa chọn tất định riêng.
- **Nhầm ngẫu nhiên với khám phá vô hướng** — chính sách ngẫu nhiên có thể phân bổ xác suất theo điểm số và đặc trưng, không nhất thiết chọn đều mọi hành động.
- **Nhầm phần thưởng trung bình với tổng episode** — $r(\pi)$ là tốc độ thưởng dài hạn trên mỗi bước, phù hợp với tác vụ liên tục.

## 10. Giải thích bằng lời của bạn
1. Chính sách tham số hóa là gì, và tham số của nó ảnh hưởng đến hành vi ra sao?
2. Vì sao softmax phù hợp để chuyển điểm số hành động thành phân phối xác suất?
3. Nêu một trường hợp chính sách ngẫu nhiên có ích hơn cách luôn chọn hành động có giá trị cao nhất.
4. Vì sao phần thưởng trung bình là mục tiêu tự nhiên cho tác vụ không có điểm kết thúc?

## 11. Câu hỏi ôn tập

### Câu 1
Đại lượng nào được biểu diễn trực tiếp bởi chính sách tham số hóa?

A. Phân phối xác suất chọn hành động theo trạng thái  
B. Phần thưởng quan sát được ở bước kế tiếp  
C. Bảng chuyển trạng thái của môi trường  
D. Tổng thưởng đã nhận trong quá khứ  

**Đáp án:** A. **Giải thích:** $\pi_\theta(a\mid s)$ mô tả xác suất hành động theo trạng thái; các lựa chọn khác là dữ liệu hoặc thuộc tính môi trường.

### Câu 2
Trong softmax theo đặc trưng, vai trò của mẫu số là gì?

A. Trừ đi phần thưởng trung bình khỏi mọi điểm số  
B. Chuẩn hóa các số mũ để xác suất cộng lại bằng một  
C. Chọn hành động có điểm thấp nhất để khám phá  
D. Mã hóa trạng thái thành vector đặc trưng  

**Đáp án:** B. **Giải thích:** Mẫu số cộng các số mũ qua mọi hành động, giúp xác suất được chuẩn hóa.

### Câu 3
Vì sao chính sách tham số hóa có thể hữu ích khi không gian hành động lớn?

A. Nó loại bỏ hoàn toàn nhu cầu dữ liệu trải nghiệm  
B. Nó bảo đảm mọi hành động có cùng giá trị  
C. Đặc trưng có thể chia sẻ cấu trúc giữa nhiều hành động  
D. Nó biến mọi hành động liên tục thành hữu hạn mà không cần xấp xỉ  

**Đáp án:** C. **Giải thích:** Biểu diễn theo đặc trưng tránh phải lưu một giá trị độc lập cho từng hành động; nó không loại bỏ nhu cầu dữ liệu hay tự giải quyết mọi bài toán liên tục.

### Câu 4
Chọn các phát biểu đúng về chính sách ngẫu nhiên (chọn nhiều).

A. Xác suất hành động có thể phụ thuộc vào trạng thái  
B. Chính sách ngẫu nhiên luôn chọn đều mọi hành động  
C. Hành động có điểm softmax cao hơn thường có xác suất lớn hơn  
D. Chính sách ngẫu nhiên không thể dùng trong học tăng cường  

**Đáp án:** A, C. **Giải thích:** Phân phối thường phụ thuộc trạng thái và softmax ưu tiên điểm cao; ngẫu nhiên không đồng nghĩa phân phối đều.

### Câu 5
Đúng hay sai: Phần thưởng trung bình $r(\pi)$ thích hợp để đánh giá chính sách trong một tác vụ liên tục không có episode tự nhiên.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $r(\pi)$ biểu thị phần thưởng kỳ vọng trên mỗi bước trong dài hạn, phù hợp với mục tiêu liên tục.

### Câu 6
Giả sử máy điều nhiệt chọn giữa tăng, giữ và giảm công suất. Hãy nêu một lợi ích của chính sách softmax theo đặc trưng và một lý do dùng phần thưởng trung bình.  

**Đáp án:** Softmax cho phép xác suất của ba lựa chọn phụ thuộc vào đặc trưng trạng thái như độ lệch nhiệt độ, nên tác nhân có thể cân bằng các hành động gần tương đương. Phần thưởng trung bình phù hợp vì hệ thống có thể vận hành liên tục, không có episode tự nhiên để tính tổng thưởng.

### Câu 7
Mục tiêu $r(\pi)$ được hiểu chính xác nhất như thế nào?

A. Giá trị lớn nhất của một hành động tại trạng thái hiện tại  
B. Phần thưởng trung bình kỳ vọng trên mỗi bước trong dài hạn  
C. Xác suất kết thúc episode trong bước tiếp theo  
D. Tổng không chiết khấu trong một episode cố định  

**Đáp án:** B. **Giải thích:** $r(\pi)$ đánh giá tốc độ thưởng dài hạn theo mỗi bước, không phải giá trị hành động hay tổng episode.

## 12. Tóm tắt kiến thức
- Chính sách tham số hóa $\pi_\theta(a\mid s)$ biểu diễn trực tiếp phân phối chọn hành động.
- Softmax biến điểm số dựa trên đặc trưng trạng thái-hành động thành xác suất đã chuẩn hóa.
- Chính sách ngẫu nhiên có thể biểu diễn lựa chọn mềm dẻo và hữu ích khi không gian hành động lớn; hành động liên tục cần phân phối phù hợp.
- Với tác vụ liên tục, $r(\pi)$ đo phần thưởng kỳ vọng trung bình trên mỗi bước dài hạn.
- Học chính sách và học giá trị là hai góc nhìn có thể bổ trợ nhau trong actor-critic.

## 13. Tài liệu tham khảo
- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Policy Gradient Methods for Reinforcement Learning with Function Approximation
- Average-reward reinforcement learning

## 14. Bài học tiếp theo
Tiếp tục với [Định lý policy gradient và ước lượng gradient](./02-dinh-ly-policy-gradient-va-uoc-luong-gradient.md) để xem trải nghiệm được chuyển thành hướng cập nhật tham số chính sách như thế nào.
