---
id: "rl3--09"
title: "Điều khiển với xấp xỉ hàm và episodic Sarsa"
description: "Giải thích cách dùng hàm giá trị hành động có tham số để học chính sách theo tập bằng Sarsa."
order: 1
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "sarsa", "mountain-car"]
objectives:
  - "Giải thích cách biểu diễn và cập nhật hàm giá trị hành động bằng bán gradient."
  - "So sánh mục tiêu Monte Carlo, Sarsa một bước và Sarsa n bước."
  - "Mô tả cách mã hóa đặc trưng trạng thái-hành động trong Mountain Car."
  - "Phân biệt Sarsa, Expected Sarsa và Q-learning khi dùng xấp xỉ hàm."
prerequisites:
  - "Ôn tập: Mạng nơ-ron cho xấp xỉ"
assessment: true
---

# Điều khiển với xấp xỉ hàm và episodic Sarsa

> [!SUMMARY] Tóm tắt nhanh
> Sarsa có thể thay bảng Q bằng hàm có tham số để xử lý trạng thái lớn hoặc liên tục. Bài này giải thích mục tiêu cập nhật theo từng tập, mã hóa đặc trưng và các biến thể một bước, n bước.

## 1. Tổng quan

Trong không gian trạng thái lớn hoặc liên tục, lưu một giá trị riêng cho mọi cặp trạng thái-hành động là không thực tế. Ta dùng hàm xấp xỉ có trọng số và điều chỉnh trọng số từ trải nghiệm. **Episodic semi-gradient control** (điều khiển bán gradient theo tập) kết hợp dự đoán giá trị hành động với cải thiện chính sách chọn hành động. Đây là nền tảng trước khi học cách khám phá trong “Khám phá khi dùng xấp xỉ hàm”.

## 2. Mục tiêu học tập

- [ ] Giải thích cách biểu diễn và cập nhật hàm giá trị hành động bằng bán gradient.
- [ ] So sánh mục tiêu Monte Carlo, Sarsa một bước và Sarsa n bước.
- [ ] Mô tả cách mã hóa đặc trưng trạng thái-hành động trong Mountain Car.
- [ ] Phân biệt Sarsa, Expected Sarsa và Q-learning khi dùng xấp xỉ hàm.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Mạng nơ-ron cho xấp xỉ](../02-mang-no-ron/03-on-tap-mang-no-ron-cho-xap-xi.md). Cần nhớ rằng hàm giá trị ước lượng phụ thuộc vào tham số, và gradient chỉ ra cách điều chỉnh tham số để thay đổi dự đoán. Mục tiêu TD gồm phần thưởng cộng với ước lượng giá trị tương lai.

## 4. Thử đoán trước

1. Vì sao bảng Q không phù hợp với trạng thái liên tục?
2. Sarsa cần hành động nào để lập mục tiêu kế tiếp?
3. Có bootstrap từ trạng thái terminal không?

## 5. Kiến thức cốt lõi

### 5.1. Hàm giá trị hành động có tham số

Ta dùng $\hat q(s,a,w)$ để xấp xỉ $q_\pi(s,a)$, trong đó $w\in\mathbb{R}^d$ là vector trọng số. Với mô hình tuyến tính, $\hat q(s,a,w)=w^T x(s,a)$, trong đó $x(s,a)$ là vector đặc trưng. Mạng nơ-ron cũng có thể nhận trạng thái và xuất ra một giá trị cho mỗi hành động.

Mẫu huấn luyện ở đây không chỉ là $S_t\to U_t$, mà là $(S_t,A_t)\to U_t$. Mục tiêu $U_t$ có thể là lợi tức Monte Carlo đầy đủ $G_t$ hoặc lợi tức Sarsa n bước. Như vậy, mô hình học giá trị của hành động đã thực hiện tại trạng thái cụ thể.

### 5.2. Bán gradient một bước

Cập nhật tổng quát là:

$$w_{t+1}=w_t+\alpha[U_t-\hat q(S_t,A_t,w_t)]\nabla_w\hat q(S_t,A_t,w_t).$$

Biểu thức trong ngoặc là sai số dự đoán. Gradient phân phối sai số vào các trọng số ảnh hưởng đến giá trị hành động. Gọi là bán gradient vì khi mục tiêu chứa một giá trị ước lượng, ta xem mục tiêu như cố định và không đạo hàm xuyên qua nó.

Với Sarsa một bước, nếu trạng thái kế tiếp chưa kết thúc, mục tiêu là $R_{t+1}+\gamma\hat q(S_{t+1},A_{t+1},w_t)$. Sai số TD là:

$$\delta_t=R_{t+1}+\gamma\hat q(S_{t+1},A_{t+1},w_t)-\hat q(S_t,A_t,w_t).$$

Sau đó $w_{t+1}=w_t+\alpha\delta_t\nabla_w\hat q(S_t,A_t,w_t)$. Nếu trạng thái kế tiếp terminal, mục tiêu chỉ còn $R_{t+1}$.

### 5.3. Điều khiển và chính sách

Điều khiển bán gradient ghép dự đoán giá trị hành động với cải thiện chính sách. Một chính sách $\varepsilon$-greedy thường chọn hành động có Q lớn nhất, nhưng đôi khi chọn ngẫu nhiên để khám phá. Sarsa dùng hành động tiếp theo thực sự được chọn bởi chính sách, nên là on-policy.

Khi chính sách cố định, tính chất hội tụ tương tự TD(0), với sai số xấp xỉ phụ thuộc vào biểu diễn. Điều này không có nghĩa mọi cách điều khiển với hàm xấp xỉ đều ổn định hoặc chắc chắn tìm được chính sách tối ưu.

### 5.4. Xếp chồng đặc trưng và mạng nhiều đầu ra

**Stacking features** (xếp chồng đặc trưng) tạo một đoạn đặc trưng riêng cho từng hành động. Với 4 đặc trưng trạng thái và 3 hành động, vector có 12 thành phần. Khi đánh giá một hành động, chỉ đoạn 4 thành phần của hành động đó được kích hoạt; các đoạn khác bằng 0. Mỗi hành động có trọng số riêng.

| Cách biểu diễn | Cách tính | Đặc điểm |
|---|---|---|
| Xếp chồng đặc trưng | Chỉ khối của hành động được bật | Trọng số từng hành động độc lập |
| Mạng nhiều đầu ra | Lớp ẩn tạo đặc trưng trạng thái, đầu ra riêng cho từng hành động | Có thể chia sẻ biểu diễn trạng thái |

Tổng quát hóa diễn ra trên cặp trạng thái-hành động: đầu vào tương tự có thể nhận dự đoán gần nhau. Trong mạng nhiều đầu ra, lớp ẩn cuối tạo đặc trưng trạng thái, mỗi đầu ra dùng tập trọng số riêng để tính Q. Cách này tương tự xếp chồng ở phần đầu ra, nhưng biểu diễn trạng thái có thể dùng chung.

### 5.5. Sarsa n bước

**n-step return** (lợi tức n bước) cộng nhiều phần thưởng rồi mới bootstrap. Nếu $t+n<T$:

$$G_{t:t+n}=R_{t+1}+\gamma R_{t+2}+\cdots+\gamma^{n-1}R_{t+n}+\gamma^n\hat q(S_{t+n},A_{t+n},w_{t+n-1}).$$

Nếu $t+n\ge T$, chỉ cộng các phần thưởng còn lại đến khi kết thúc, không bootstrap; lợi tức này chính là phần đuôi của $G_t$. Cập nhật:

$$w_{t+n}=w_{t+n-1}+\alpha[G_{t:t+n}-\hat q(S_t,A_t,w_{t+n-1})]\nabla_w\hat q(S_t,A_t,w_{t+n-1}),\quad 0\le t<T.$$

Khi $n=1$, ta có Sarsa một bước. Khi n kéo dài đến hết tập, mục tiêu trở thành Monte Carlo. Cách cài đặt có thể lưu trạng thái, hành động và phần thưởng trong bộ đệm vòng kích thước $n+1$, rồi cập nhật thời điểm $\tau=t-n+1$ khi đã có đủ dữ liệu.

### 5.6. Mountain Car và tile coding

Mountain Car là xe có động cơ yếu trong thung lũng. Trọng lực mạnh hơn lực động cơ, vì vậy xe cần lùi lên dốc đối diện rồi tăng tốc về phía đích để tích lũy quán tính. Trạng thái là vị trí $x_t$ và vận tốc $v_t$; hành động gồm tăng tốc tiến $+1$, lùi $-1$, hoặc thả trôi $0$.

Mô hình cập nhật vận tốc và vị trí thường viết:

$$v_{t+1}=\operatorname{bound}(v_t+0.001A_t-0.0025\cos(3x_t)),\qquad x_{t+1}=\operatorname{bound}(x_t+v_{t+1}).$$

Hàm bound giới hạn trạng thái trong miền môi trường. Quy ước Mountain Car phổ biến thưởng $-1$ mỗi bước đến khi xe chạm đích, không chiết khấu. Dạng thưởng $+1$ trong ghi chép bị ngược dấu so với quy ước chuẩn này; với thưởng $-1$, giá trị dưới chính sách là âm và độ lớn phản ánh số bước còn lại.

**Tile coding** (mã hóa lát) chồng các lưới có offset khác nhau để đổi trạng thái liên tục thành đặc trưng nhị phân. Thiết lập nêu trong tài liệu khóa học dùng 8 lớp lưới, mỗi lớp chia miền hai chiều thành các ô theo vị trí và vận tốc, với offset bất đối xứng. Cấu hình được mô tả là 8 ô theo mỗi chiều, tức lưới 8×8 ở mỗi lớp. Các trạng thái gần nhau có thể cùng kích hoạt một số đặc trưng.

Khởi tạo trọng số bằng 0 trong bài toán có Q âm là lạc quan tương đối, có thể khiến hành động chưa thử trông hấp dẫn và khuyến khích khám phá. Sau học lâu, không thể vẽ toàn bộ hàm giá trị trên miền liên tục; có thể lấy mẫu trạng thái, tính giá trị lớn nhất theo hành động, rồi diễn giải giá trị âm thành số bước còn lại ước lượng. Đồ thị học tập có thể so sánh tiến triển qua các tập với nhiều bước học; kết quả phụ thuộc thiết lập.

## 6. Giải thích chi tiết

Ở bước cuối, vẫn cập nhật cặp $(S_t,A_t)$ vừa trải nghiệm. Mục tiêu là phần thưởng cuối, không phải giá trị Q ở trạng thái kết thúc. Nếu cộng thêm một giá trị tùy ý tại terminal, lỗi đó sẽ truyền vào trọng số.

> [!TIP] Chọn n
> Mức bootstrap trung gian thường là điểm khởi đầu hợp lý. Trong thiết lập được nêu theo tài liệu khóa học, n=8 học nhanh và đạt hiệu suất tốt hơn n=1; hiệu suất tốt nhất thường quanh n=4. Đây là kết quả của thiết lập cụ thể, không phải bảo đảm cho mọi môi trường.

> [!WARNING] Chia sẻ trọng số
> Một cập nhật ở trạng thái này có thể làm đổi dự đoán ở trạng thái khác vì chúng chia sẻ trọng số. Do đó, tính chất hội tụ của TD(0) với chính sách cố định không bảo đảm ổn định cho mọi mạng nơ-ron, chính sách thay đổi hay kích thước bước.

Sarsa dùng Q của hành động kế tiếp đã lấy mẫu. Expected Sarsa dùng kỳ vọng Q theo xác suất hành động của chính sách. Q-learning là trường hợp tham lam: mục tiêu dùng Q lớn nhất thay vì kỳ vọng. Các phương pháp đều có thể gắn với xấp xỉ hàm; điểm khác là cách tạo mục tiêu.

## 7. Ví dụ minh họa

Giả sử một xe có $\hat q(S_t,A_t,w)=-5$, nhận thưởng $-1$, rồi chính sách chọn $A_{t+1}$ có giá trị $-4$. Lấy $\gamma=1$.

1. Mục tiêu là $-1+(-4)=-5$.
2. Sai số TD là $-5-(-5)=0$, nên bước này không đổi trọng số.
3. Nếu Q kế tiếp là $-2$, sai số sẽ là $-1+(-2)-(-5)=2$.
4. Trọng số được cộng $2\alpha\nabla_w\hat q(S_t,A_t,w)$, khiến dự đoán dịch theo độ nhạy của mô hình.

Đây là tính tay. Sarsa cần hành động kế tiếp cụ thể; chỉ biết trạng thái kế tiếp là chưa đủ.

## 8. Thực hành

Một tác nhân Mountain Car có Q hiện tại $-6$, nhận thưởng $-1$, và Q của hành động kế tiếp là $-4$. Giả sử $\gamma=1$. Tính mục tiêu và sai số TD; nêu cập nhật trọng số. Sau đó xét trường hợp trạng thái kế tiếp terminal.

- [ ] Tính mục tiêu một bước.
- [ ] Tính sai số TD.
- [ ] Viết hướng cập nhật trọng số.
- [ ] Bỏ bootstrap ở trường hợp terminal.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mục tiêu là $-1+(-4)=-5$, sai số là $-5-(-6)=1$. Cập nhật cộng $\alpha\nabla_w\hat q(S_t,A_t,w)$ vào trọng số. Nếu terminal, mục tiêu là $-1$, sai số là 5 và cập nhật theo $5\alpha\nabla_w\hat q$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $V(s)$ với $Q(s,a)$** — hàm thứ nhất đánh giá trạng thái; hàm thứ hai đánh giá hành động tại trạng thái đó.
- **Nhầm bán gradient với đạo hàm qua mục tiêu** — mục tiêu bootstrap được xem cố định trong bước cập nhật.
- **Nhầm Sarsa với Q-learning** — Sarsa lấy Q của hành động chính sách chọn; Q-learning lấy giá trị lớn nhất.
- **Nhầm terminal với trạng thái thường** — không bootstrap sau khi tập kết thúc.

## 10. Giải thích bằng lời của bạn

1. Vì sao hàm có tham số phù hợp với trạng thái liên tục?
2. Sai số TD Sarsa gồm những đại lượng nào?
3. Xếp chồng đặc trưng phân chia trọng số theo hành động ra sao?
4. Sarsa n bước cân bằng phần thưởng quan sát và bootstrap thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Mẫu đầu vào của dự đoán giá trị hành động trong episodic semi-gradient control là gì?

A. Chỉ trạng thái $S_t$  
B. Cặp $(S_t,A_t)$  
C. Phần thưởng $R_{t+1}$  
D. Vector trọng số $w$  

**Đáp án:** B. **Giải thích:** Hàm dự đoán giá trị cho trạng thái và hành động đã chọn.

### Câu 2

Mục tiêu Sarsa một bước khi trạng thái kế tiếp chưa kết thúc là gì?

A. $R_{t+1}+\gamma\max_a\hat q(S_{t+1},a,w)$  
B. $\hat q(S_t,A_t,w)$  
C. $R_{t+1}+\gamma\hat q(S_{t+1},A_{t+1},w)$  
D. Tổng phần thưởng của tập trước  

**Đáp án:** C. **Giải thích:** Sarsa dùng hành động kế tiếp được chính sách chọn; A là mục tiêu Q-learning.

### Câu 3

Bốn đặc trưng trạng thái xếp chồng cho ba hành động tạo vector bao nhiêu thành phần?

A. 12  
B. 7  
C. 4  
D. 3  

**Đáp án:** A. **Giải thích:** Mỗi hành động có một khối bốn đặc trưng, nên có $4\times3=12$ thành phần.

### Câu 4

Chọn mọi nhận định đúng về n-step Sarsa (chọn nhiều).

A. Khi đến terminal, không thêm giá trị bootstrap.  
B. Tăng n bảo đảm hội tụ nhanh với mọi mô hình.  
C. Với $n=1$, mục tiêu là Sarsa một bước.  
D. Mục tiêu có thể cộng nhiều phần thưởng trước khi bootstrap.  

**Đáp án:** A, C, D. **Giải thích:** Terminal không bootstrap; n bằng 1 khớp Sarsa một bước; n bước gom nhiều phần thưởng. Tăng n không bảo đảm nhanh hơn trong mọi trường hợp.

### Câu 5

Đúng hay sai: Trong Mountain Car, xe có thể lùi xa mục tiêu trước để tạo đà leo dốc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Động cơ yếu nên xe cần lấy đà từ dốc đối diện.

### Câu 6

Expected Sarsa tạo mục tiêu kế tiếp như thế nào?

A. Bỏ phần thưởng khỏi mục tiêu.  
B. Tính kỳ vọng Q theo xác suất hành động của chính sách.  
C. Chọn hành động có Q nhỏ nhất.  
D. Chỉ dùng được với trạng thái rời rạc.  

**Đáp án:** B. **Giải thích:** Expected Sarsa lấy trung bình có trọng số các giá trị hành động theo chính sách.

### Câu 7

Mô tả cách xử lý cập nhật ở bước cuối tập của Sarsa bán gradient.

**Đáp án:** Khi trạng thái kế tiếp là terminal, mục tiêu chỉ còn phần thưởng cuối. Thuật toán cập nhật trọng số theo sai số giữa phần thưởng đó và Q hiện tại, không cộng bootstrap.

## 12. Tóm tắt kiến thức

- $\hat q(s,a,w)$ thay bảng Q bằng hàm có tham số.
- Bán gradient cập nhật trọng số theo sai số TD và gradient của Q hiện tại.
- n-step Sarsa tích lũy nhiều phần thưởng và bootstrap nếu chưa terminal.
- Tile coding biểu diễn trạng thái liên tục bằng đặc trưng nhị phân có chồng lấp.
- Sarsa, Expected Sarsa và Q-learning khác nhau ở mục tiêu hành động kế tiếp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án.
- Reinforcement Learning: An Introduction
- Temporal-Difference Learning
- Tile Coding

## 14. Bài học tiếp theo

Học tiếp [Khám phá khi dùng xấp xỉ hàm](./02-kham-pha-khi-dung-xap-xi-ham.md) để hiểu cách tác nhân thử hành động khi ước lượng giá trị còn chưa chắc chắn.
