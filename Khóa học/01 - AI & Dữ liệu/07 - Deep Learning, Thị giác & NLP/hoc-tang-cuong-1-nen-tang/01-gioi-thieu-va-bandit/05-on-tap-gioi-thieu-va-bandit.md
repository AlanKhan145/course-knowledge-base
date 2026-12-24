---
id: "rl1--05"
title: "Ôn tập: Giới thiệu và bandit"
description: "Hệ thống lại các khái niệm nền tảng của học tăng cường và tự kiểm tra khả năng tính toán, chọn phương pháp cho bài toán k-armed bandit."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "bandit", "kham-pha-khai-thac", "on-tap"]
objectives:
  - "Giải thích được học tăng cường khác học có giám sát và học không giám sát ở điểm nào"
  - "Phân biệt được chính sách, tín hiệu thưởng, hàm giá trị và mô hình môi trường"
  - "Tính được ước lượng giá trị hành động bằng quy tắc cập nhật gia tăng"
  - "So sánh và vận dụng được epsilon-greedy, khởi tạo lạc quan, UCB và gradient bandit"
prerequisites:
  - "Bài trước: Khám phá và khai thác: epsilon-greedy, khởi tạo lạc quan, UCB"
assessment: true
---

# Ôn tập: Giới thiệu và bandit

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của module đầu tiên thành bảng thuật ngữ, ví dụ giải mẫu và đề tự kiểm tra. Nắm chắc chúng thì phần quá trình quyết định Markov sẽ dễ theo hơn nhiều.

## 1. Tổng quan

Module này trả lời ba câu hỏi. Học tăng cường là gì? Một hệ học tăng cường gồm những thành phần nào? Khi chỉ có một tình huống và nhiều lựa chọn, tác nhân nên chọn thế nào?

Câu hỏi thứ ba chính là bài toán **k-armed bandit** (máy đánh bạc k cần). Đây là phiên bản đơn giản nhất của học tăng cường: hành động không làm đổi tình huống tiếp theo. Nhờ vậy ta tập trung được vào hai việc: ước lượng giá trị hành động, và cân bằng khám phá với khai thác.

Hãy tự trả lời đề trước khi đọc đáp án. Câu nào sai thì quay lại đúng bài tương ứng.

## 2. Mục tiêu học tập

- [ ] Giải thích được học tăng cường dưới ba góc: một bài toán, một lớp phương pháp và một lĩnh vực nghiên cứu.
- [ ] Phân biệt được phần thưởng với giá trị, chính sách với mô hình môi trường.
- [ ] Tính tay được cập nhật trung bình mẫu, cập nhật bước hằng số, xác suất chọn của epsilon-greedy và điểm UCB.
- [ ] Chọn được phương pháp khám phá phù hợp cho một tình huống cụ thể và nêu lý do.

## 3. Kiến thức cần chuẩn bị

Bạn nên đã đọc các bài sau:

- [Học tăng cường là gì và vì sao cần](./01-hoc-tang-cuong-la-gi-va-vi-sao-can.md)
- [Các thành phần: tác nhân, môi trường, chính sách, phần thưởng](./02-cac-thanh-phan-tac-nhan-moi-truong-chinh-sach-phan.md)
- [Bài toán k-armed bandit và ước lượng giá trị hành động](./03-bai-toan-k-armed-bandit-va-uoc-luong-gia-tri-hanh.md)
- [Khám phá và khai thác: epsilon-greedy, khởi tạo lạc quan, UCB](./04-kham-pha-va-khai-thac-epsilon-greedy-khoi-tao-lac.md)

Về toán, chỉ cần hiểu trung bình, kỳ vọng, căn bậc hai và logarit tự nhiên.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Tương tác tác nhân và môi trường"] --> B["Chính sách chọn hành động"]
    A --> C["Tín hiệu thưởng"]
    C --> D["Giá trị dài hạn"]
    A --> E["Bandit k cần"]
    E --> F["Ước lượng giá trị hành động"]
    F --> G["Khai thác bằng chọn tham lam"]
    F --> H["Khám phá"]
    H --> I["Epsilon-greedy, khởi tạo lạc quan, UCB"]
    G --> B
    I --> B
```

Mọi thứ bắt đầu từ vòng tương tác: tác nhân hành động, môi trường phản hồi. Phần thưởng cho biết điều gì tốt ngay lúc này, còn giá trị cho biết điều gì tốt về lâu dài. Bandit thu gọn vòng này về một tình huống duy nhất. Khi đó chính sách được tạo từ hai mảnh: ước lượng giá trị để khai thác, và một cơ chế khám phá để ước lượng không bị sai mãi.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

### Nền tảng và các thành phần

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Reinforcement learning** (học tăng cường) | Học cách ánh xạ tình huống sang hành động để tối đa hóa tín hiệu thưởng dạng số, qua tương tác | Robot học nhặt được nhiều lon hơn |
| **Agent** (tác nhân) | Bên học và ra quyết định | Robot nhặt lon |
| **Environment** (môi trường) | Phần mà tác nhân tương tác, phản hồi lại hành động | Phòng lab có lon, người, chướng ngại vật |
| **State** (trạng thái) | Tín hiệu cho biết môi trường hiện ra sao; là đầu vào của chính sách, hàm giá trị và mô hình | Bố trí quân trên bàn caro |
| **Action** (hành động) | Lựa chọn tác nhân thực hiện được | Đi tiếp hoặc về trạm sạc |
| **Policy** (chính sách) | Cách hành xử: ánh xạ từ trạng thái sang hành động; có thể là hàm, bảng tra hay quy trình tìm kiếm | Pin yếu thì về sạc |
| **Reward signal** (tín hiệu thưởng) | Con số môi trường gửi ở mỗi bước, xác định mục tiêu; có thể ngẫu nhiên | Cộng điểm khi nhặt được lon |
| **Value function** (hàm giá trị) | Tổng thưởng kỳ vọng tích lũy được về sau, tính từ một trạng thái | Thế cờ chưa thắng nhưng dễ dẫn tới thắng |
| **Model of the environment** (mô hình môi trường) | Thứ mô phỏng hoặc suy đoán phản ứng của môi trường, dùng để lập kế hoạch | Đoán trạng thái và phần thưởng kế tiếp |
| **Trial-and-error search** (tìm kiếm thử và sai) | Phải tự thử để biết hành động nào tốt | Thử nhiều nước đi |
| **Delayed reward** (phần thưởng trì hoãn) | Hậu quả của hành động đến muộn, sau một chuỗi bước | Thắng ván cờ sau nhiều nước |
| **Markov decision process** (quá trình quyết định Markov) | Khung toán mô tả tương tác qua trạng thái, hành động, phần thưởng | Gồm cảm nhận, hành động, mục tiêu |
| **Supervised learning** (học có giám sát) | Học từ ví dụ có nhãn đúng | Phân loại ảnh đã gán nhãn |
| **Unsupervised learning** (học không giám sát) | Tìm cấu trúc ẩn trong dữ liệu không nhãn | Gom nhóm khách hàng |
| **Evolutionary methods** (phương pháp tiến hóa) | Tìm thẳng trong không gian chính sách, đánh giá trọn vẹn từng chính sách | Chọn lọc, lai, đột biến chính sách caro |
| **Temporal-difference update** (cập nhật sai khác thời gian) | Kéo giá trị trạng thái hiện tại về phía giá trị trạng thái sau | $V(S) \leftarrow V(S) + \alpha[V(S') - V(S)]$ |
| **Curse of dimensionality** (lời nguyền chiều) | Số trạng thái tăng rất nhanh khi bài toán có thêm biến | Bàn cờ càng lớn càng khó lập bảng |

### Bandit và khám phá

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **k-armed bandit** (bandit k cần) | Chọn lặp lại giữa $k$ hành động, mỗi lần nhận một phần thưởng | Bác sĩ chọn một trong ba liệu pháp |
| **Action value** (giá trị hành động) | $q_*(a) = \mathbb{E}[R_t \mid A_t = a]$, phần thưởng kỳ vọng khi chọn $a$ | Độ ngon trung bình thật của một món |
| **Sample-average method** (trung bình mẫu) | $Q_t(a)$ là trung bình các thưởng đã nhận khi chọn $a$ | Thưởng 2 và 4 cho ước lượng 3 |
| **Greedy action** (hành động tham lam) | Hành động có ước lượng cao nhất, $A_t = \arg\max_a Q_t(a)$ | Luôn gọi món đang thích nhất |
| **Step size** (kích thước bước) | Hệ số $\alpha$ quyết định thưởng mới kéo ước lượng đi bao xa | $\alpha = 0.1$ dịch 10% khoảng chênh |
| **Exploration** (khám phá) | Chọn hành động ngoài tham lam để hiểu rõ hơn | Thử món mới |
| **Exploitation** (khai thác) | Dùng hiểu biết hiện có để lấy thưởng | Gọi món quen |
| **ε-greedy** (epsilon tham lam) | Xác suất $\varepsilon$ chọn ngẫu nhiên, còn lại chọn tham lam | $\varepsilon = 0.1$ |
| **Optimistic initial values** (khởi tạo lạc quan) | Đặt ước lượng ban đầu cao hơn thực tế để thúc đẩy thử | $Q_1(a) = 5$ |
| **Upper confidence bound, UCB** (cận tin cậy trên) | Cộng vào ước lượng một điểm thưởng cho sự không chắc chắn | Ưu tiên cần ít được thử |
| **Gradient bandit** (bandit theo gradient) | Học độ ưu tiên $H_t(a)$ thay vì giá trị, chọn theo softmax | Ưu tiên cao thì được chọn nhiều |
| **Softmax distribution** (phân phối softmax) | Biến các độ ưu tiên thành xác suất có tổng bằng 1 | $\pi_t(a) = e^{H_t(a)} / \sum_b e^{H_t(b)}$ |
| **Nonstationary task** (nhiệm vụ không dừng) | Giá trị thật của hành động thay đổi theo thời gian | Sở thích người xem đổi dần |
| **Associative task** (nhiệm vụ liên kết tình huống) | Có nhiều tình huống, phải học chính sách chọn theo tình huống | Màu máy khác nhau báo hiệu bộ xác suất khác nhau |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với bước hằng số, công thức khai triển đúng là $Q_{n+1} = (1-\alpha)^n Q_1 + \sum_{i=1}^{n} \alpha(1-\alpha)^{n-i} R_i$, số mũ là $n-i$. Trong UCB, hành động có $N_t(a) = 0$ được ưu tiên chọn, không có nghĩa nó đã là hành động tối ưu. Học tăng cường cũng không ra đời vào những năm 2000: gốc rễ có từ giữa thế kỷ 20 và lĩnh vực hiện đại định hình từ thập niên 1980. Nhận định Q-learning khó chơi trò chơi điện tử hơn người đã lỗi thời, vì các biến thể học sâu đã vượt người ở nhiều trò.

## 6. Ví dụ minh họa

Ba câu dưới đây thuộc nhóm khó nhất trong đề. Bạn có thể tự làm trước rồi đối chiếu.

### Giải mẫu câu tính UCB (Câu 13)

Công thức là $A_t = \arg\max_a \left[ Q_t(a) + c\sqrt{\ln t / N_t(a)} \right]$. Đề cho $c = 1$ và $\ln t \approx 4$.

1. Tính phần cộng thêm của từng cần. X được $\sqrt{4/36} \approx 0.33$, Y được $\sqrt{4/16} = 0.5$, Z được $\sqrt{4/4} = 1$.
2. Cộng với ước lượng. X khoảng 2.33, Y bằng 2.3, Z bằng 2.5.
3. Chọn điểm lớn nhất, tức Z.

Vì sao loại các phương án khác? Chọn X là chỉ nhìn $Q$, tức là tham lam thuần túy. Chọn Y là lấy một phương án "trung dung" không có cơ sở trong công thức. Cho rằng ba cần bằng điểm là bỏ quên vai trò của $N_t(a)$.

### Giải mẫu câu bước hằng số (Câu 9)

Áp dụng $Q_{n+1} = Q_n + \alpha(R_n - Q_n)$ lần lượt, không lấy trung bình cộng.

1. $Q_2 = 0 + 0.5 \times (4 - 0) = 2$.
2. $Q_3 = 2 + 0.5 \times (8 - 2) = 5$.

Đáp số 6 là trung bình của hai phần thưởng, chỉ đúng với bước $1/n$. Đáp số 4 đến từ việc nhân $\alpha$ với phần thưởng cuối và bỏ phần cũ. Đáp số 8 ứng với $\alpha = 1$.

### Giải mẫu câu so sánh epsilon (Câu 11)

Mấu chốt là khung thời gian 1000 bước. Với $\varepsilon = 0.01$, trung bình chỉ khoảng 10 bước là khám phá ngẫu nhiên (tính tay). Với 10 cần, nhiều cần gần như chưa được thử đủ, nên tác nhân dễ bám vào một cần chưa tốt nhất. Phương án nói 0.1 là tối ưu nói chung sai vì giá trị tốt phụ thuộc bài toán và số bước. Phương án nói 0.01 khám phá quá nhiều thì ngược với định nghĩa.

Đoạn mã sau gói hai thao tác hay gặp trong đề: chọn hành động và cập nhật ước lượng.

```python
import random

def chon_hanh_dong(Q, epsilon):
    if random.random() < epsilon:
        return random.randrange(len(Q))  # khám phá, có thể trúng cần tham lam
    tot_nhat = max(Q)
    ung_vien = [a for a, q in enumerate(Q) if q == tot_nhat]
    return random.choice(ung_vien)  # hòa thì chọn ngẫu nhiên

def cap_nhat(Q, N, a, thuong, alpha=None):
    N[a] += 1
    buoc = alpha if alpha is not None else 1 / N[a]
    Q[a] += buoc * (thuong - Q[a])
```

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Phần thưởng và giá trị | Thưởng là tức thời, do môi trường gửi. Giá trị là kỳ vọng dài hạn, do tác nhân phải ước lượng |
| Chính sách và mô hình | Chính sách trả lời "nên làm gì". Mô hình trả lời "nếu làm thì điều gì xảy ra" |
| $q_*(a)$ và $Q_t(a)$ | $q_*(a)$ là giá trị thật, chưa biết. $Q_t(a)$ là ước lượng từ dữ liệu đã có |
| Bước $1/n$ và bước hằng số | $1/n$ coi mọi mẫu ngang nhau. Hằng số coi mẫu mới nặng hơn, hợp với bài toán không dừng |
| Đánh giá và chỉ dẫn | Phần thưởng chỉ nói hành động đã chọn tốt đến đâu. Nhãn đúng nói hành động nào lẽ ra phải chọn |
| UCB và epsilon-greedy | UCB khám phá có định hướng theo độ không chắc chắn. Epsilon-greedy khám phá ngẫu nhiên đều |
| $H_t(a)$ và $Q_t(a)$ | Độ ưu tiên chỉ có nghĩa khi so với nhau, không phải dự đoán phần thưởng |

> [!WARNING] Cảnh báo
> Khi chọn ngẫu nhiên trong bước khám phá, tác nhân chọn trong tất cả các cần, kể cả cần tham lam. Vì thế xác suất chọn cần tham lam duy nhất là $1 - \varepsilon + \varepsilon/k$, không phải $1 - \varepsilon$.

## 8. Câu hỏi ôn tập

### Câu 1

Cặp đặc điểm nào là hai nét phân biệt quan trọng nhất của học tăng cường?

A. Dữ liệu có nhãn và hàm mất mát  
B. Tìm kiếm thử và sai và phần thưởng trì hoãn  
C. Gom cụm dữ liệu và giảm số chiều dữ liệu  
D. Mô hình môi trường chính xác và lập kế hoạch đầy đủ  

**Đáp án:** B. **Giải thích:** Tác nhân phải tự thử để tìm hành động tốt, và hậu quả của hành động có thể đến muộn. A mô tả học có giám sát, C mô tả học không giám sát, D không phải điều kiện bắt buộc vì tác nhân có thể học mà không cần mô hình.

### Câu 2

Một thế cờ không mang lại phần thưởng ngay nhưng thường dẫn tới chiến thắng. Nhận xét nào đúng?

A. Thế cờ có thưởng tức thời thấp nhưng giá trị cao  
B. Thế cờ có giá trị thấp vì chưa nhận được thưởng  
C. Thế cờ có thưởng tức thời cao vì sắp chiến thắng  
D. Thế cờ có giá trị bằng đúng phần thưởng hiện tại  

**Đáp án:** A. **Giải thích:** Giá trị tính cả phần thưởng kỳ vọng trong tương lai. B và D đồng nhất giá trị với thưởng hiện tại. C nhầm phần thưởng tương lai thành phần thưởng tức thời.

### Câu 3

Những phát biểu nào đúng khi so sánh học tăng cường với học có giám sát? (chọn nhiều)

A. Trong học tăng cường, phần thưởng đánh giá hành động đã chọn chứ không chỉ ra hành động đúng  
B. Học tăng cường luôn cần một tập ví dụ có nhãn trước khi bắt đầu tương tác  
C. Trong học tăng cường, hành động hiện tại có thể ảnh hưởng đến dữ liệu tác nhân gặp sau đó  
D. Trong học có giám sát, người học chỉ biết câu trả lời của mình tốt hay xấu qua một điểm thưởng  

**Đáp án:** A, C. **Giải thích:** Tác nhân tự tạo dữ liệu qua tương tác và chỉ nhận đánh giá. B sai vì không bắt buộc có dữ liệu nhãn. D sai vì học có giám sát được cung cấp đáp án đúng.

### Câu 4

Đúng hay sai: Học tăng cường là một dạng của học không giám sát vì nó không dùng dữ liệu có nhãn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Học không giám sát tìm cấu trúc ẩn trong dữ liệu. Học tăng cường tìm cách tối đa hóa tín hiệu thưởng. Nó được xem là một mô thức học riêng, song song với hai mô thức kia, dù các biểu diễn học không giám sát có thể hỗ trợ nó.

### Câu 5

Mô tả nào nêu đúng bản chất của sự đánh đổi giữa khám phá và khai thác?

A. Tác nhân chỉ cần khám phá để tìm ra cần tệ nhất, sau đó mọi cần còn lại đều được coi là tốt như nhau  
B. Tác nhân khám phá đến khi biết chính xác giá trị thật của mọi cần, sau đó mới bắt đầu nhận phần thưởng  
C. Khám phá cải thiện ước lượng, khai thác lấy thưởng, và một lần chọn không phải lúc nào cũng làm được cả hai  
D. Khai thác giúp ước lượng mọi cần chính xác hơn, còn khám phá giúp lấy phần thưởng cao nhất ngay lập tức  

**Đáp án:** C. **Giải thích:** Mỗi bước chỉ chọn một hành động, nên chọn để học thường phải hy sinh phần thưởng trước mắt. A thu hẹp mục tiêu về việc tránh cần tệ nhất. B giả định có thể biết chính xác giá trị thật sau hữu hạn lần thử ngẫu nhiên. D đảo ngược vai trò.

### Câu 6

Gọi $Q_n$ là ước lượng sau $n-1$ lần nhận thưởng và $R_n$ là phần thưởng thứ $n$ của một hành động. Quy tắc trung bình mẫu dạng gia tăng là gì?

A. $Q_{n+1} = Q_n - \frac{1}{n}(R_n - Q_n)$  
B. $Q_{n+1} = Q_n + \frac{1}{n} Q_n$  
C. $Q_{n+1} = Q_n + \frac{1}{n}(R_n + Q_n)$  
D. $Q_{n+1} = Q_n + \frac{1}{n}(R_n - Q_n)$  

**Đáp án:** D. **Giải thích:** Ước lượng mới bằng ước lượng cũ cộng một phần của sai số $R_n - Q_n$. A đẩy ước lượng ra xa phần thưởng. B không dùng phần thưởng mới. C cộng hai đại lượng thay vì lấy sai số.

### Câu 7

Một hành động đã cho ba phần thưởng 4, 0, 5 và ước lượng trung bình hiện là 3. Lần thứ tư nhận thưởng 7. Ước lượng trung bình mẫu mới là bao nhiêu?

A. 3,5  
B. 4  
C. 5  
D. 7  

**Đáp án:** B. **Giải thích:** $3 + \frac{1}{4}(7 - 3) = 4$, khớp với $(4+0+5+7)/4 = 4$. Các số còn lại không phải trung bình của bốn phần thưởng.

### Câu 8

Một tác nhân cập nhật theo $q_{n+1} = q_n + \alpha_n (R_n - q_n)$. Sau mỗi bước, ước lượng luôn bằng đúng phần thưởng vừa nhận, dù phần thưởng thay đổi liên tục. Giá trị $\alpha_n$ là bao nhiêu?

A. 1  
B. 1/2  
C. 1/8  
D. $1/n$  

**Đáp án:** A. **Giải thích:** Khi $\alpha_n = 1$ thì $q_{n+1} = R_n$. Với 1/2 hoặc 1/8, ước lượng chỉ đi một phần quãng đường. Với $1/n$, chỉ bước đầu tiên nhảy hẳn, các bước sau thay đổi ngày càng ít.

### Câu 9

Dùng bước hằng số $\alpha = 0.5$, ước lượng ban đầu $Q_1 = 0$. Một hành động lần lượt nhận thưởng 4 rồi 8. Giá trị $Q_3$ là bao nhiêu?

A. 6  
B. 4  
C. 5  
D. 8  

**Đáp án:** C. **Giải thích:** $Q_2 = 2$, sau đó $Q_3 = 2 + 0.5 \times (8 - 2) = 5$. Số 6 là trung bình mẫu, 4 là chỉ lấy một nửa phần thưởng cuối, 8 ứng với $\alpha = 1$.

### Câu 10

Bandit có 4 cần, dùng epsilon-greedy với $\varepsilon = 0.2$. Khi khám phá, tác nhân chọn đều trong cả 4 cần. Nếu chỉ có một cần tham lam, xác suất cần đó được chọn ở bước tiếp theo là bao nhiêu?

A. 0,80  
B. 0,25  
C. 0,95  
D. 0,85  

**Đáp án:** D. **Giải thích:** Xác suất là $0.8 + 0.2/4 = 0.85$. A quên rằng bước khám phá cũng có thể trúng cần tham lam. B là xác suất khi chọn hoàn toàn ngẫu nhiên. C cộng nhầm phần khám phá.

### Câu 11

Trong thử nghiệm bandit 10 cần kéo dài 1000 bước, tác nhân $\varepsilon = 0.1$ đạt phần thưởng trung bình cao hơn tác nhân $\varepsilon = 0.01$. Lý do hợp lý nhất là gì?

A. Tác nhân 0,01 khám phá quá ít nên lâu tìm ra cần tốt  
B. Giá trị 0,1 là mức epsilon tối ưu cho mọi bài toán bandit  
C. Tác nhân 0,01 khám phá quá nhiều nên hay chọn phải cần xấu  
D. Tác nhân 0,1 không bao giờ chọn cần kém sau khi đã học xong  

**Đáp án:** A. **Giải thích:** Trong khung 1000 bước, khám phá 1% là chậm. B sai vì mức tốt phụ thuộc bài toán và số bước. C ngược với định nghĩa. D sai vì $\varepsilon$ cố định thì tác nhân vẫn chọn ngẫu nhiên mãi.

### Câu 12

Giả sử trong một thử nghiệm bandit, tác nhân tham lam ($\varepsilon = 0$) đạt phần thưởng trung bình cao hơn tác nhân $\varepsilon = 0.4$. Giải thích nào hợp lý nhất?

A. Tác nhân tham lam luôn chọn được cần tối ưu ngay từ bước đầu tiên  
B. Tác nhân 0,4 chọn ngẫu nhiên quá thường xuyên nên mất nhiều thưởng  
C. Tác nhân 0,4 khám phá quá ít nên không tìm được cần nào tốt  
D. Khám phá không bao giờ giúp ích trong bài toán bandit có phần thưởng nhiễu  

**Đáp án:** B. **Giải thích:** 40% số bước là chọn ngẫu nhiên, nên dù đã biết cần tốt vẫn thường bỏ qua nó. A sai vì tham lam có thể kẹt ở cần kém. C ngược thực tế. D sai vì mức khám phá vừa phải thường giúp ích.

### Câu 13

Ba cần có $Q(X) = 2.0$, $N(X) = 36$; $Q(Y) = 1.8$, $N(Y) = 16$; $Q(Z) = 1.5$, $N(Z) = 4$. Dùng UCB với $c = 1$ tại $t = 57$, lấy $\ln t \approx 4$. Cần nào được chọn?

A. Cần X, vì ước lượng giá trị hiện tại của nó cao nhất  
B. Cần Y, vì nó cân bằng giữa ước lượng và số lần thử  
C. Cần Z, vì tổng ước lượng và phần bất định lớn nhất  
D. Chọn ngẫu nhiên, vì ba cần có điểm UCB bằng nhau  

**Đáp án:** C. **Giải thích:** Điểm của X khoảng 2,33, của Y là 2,3, của Z là 2,5. A bỏ phần bất định. B không dựa trên điểm số. D sai vì ba điểm khác nhau.

### Câu 14

Những phát biểu nào đúng về khởi tạo lạc quan? (chọn nhiều)

A. Nó duy trì mức khám phá ổn định suốt quá trình học, kể cả khi môi trường thay đổi  
B. Nó khiến tác nhân tham lam thử nhiều cần trong giai đoạn đầu  
C. Nó làm cho ước lượng ban đầu không còn gây thiên lệch khi dùng bước hằng số  
D. Nó đòi hỏi người thiết kế chọn mức khởi đầu phù hợp với thang phần thưởng  

**Đáp án:** B, D. **Giải thích:** Phần thưởng thấp hơn kỳ vọng làm tác nhân "thất vọng" và chuyển cần. A sai vì tác dụng mất dần sau giai đoạn đầu. C sai vì với bước hằng số, ảnh hưởng của $Q_1$ giảm dần nhưng không biến mất hẳn.

### Câu 15

Đúng hay sai: Với epsilon-greedy có $\varepsilon$ cố định lớn hơn 0, xác suất chọn hành động tối ưu sẽ tiến tới 100% khi số bước tiến ra vô hạn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ước lượng có thể hội tụ về giá trị thật, nhưng tác nhân vẫn dành phần $\varepsilon$ để chọn ngẫu nhiên. Nếu có một hành động tối ưu duy nhất, xác suất chọn nó tiến tới $1 - \varepsilon + \varepsilon/k$.

### Câu 16

Giả sử một ứng dụng đọc tin chọn một trong năm chủ đề để gợi ý, và sở thích người đọc đổi dần theo thời gian. Cách ước lượng nào phù hợp nhất?

A. Trung bình mẫu trên toàn bộ lịch sử và luôn chọn tham lam  
B. Khởi tạo lạc quan một lần rồi chỉ khai thác về sau  
C. Bước $1/n$ và giảm epsilon về 0 sau giai đoạn đầu  
D. Bước hằng số kết hợp một mức khám phá được duy trì  

**Đáp án:** D. **Giải thích:** Bước hằng số ưu tiên dữ liệu mới, còn khám phá liên tục giúp phát hiện chủ đề vừa trở nên hấp dẫn. A và C cho dữ liệu cũ trọng số ngang dữ liệu mới và có thể ngừng thử. B chỉ khám phá lúc đầu.

### Câu 17

Tự luận ngắn: Một người chơi caro học tăng cường luôn đi nước tham lam, không bao giờ thăm dò. Vấn đề gì có thể xảy ra?

**Đáp án:** Nó có thể kẹt với những nước từng cho kết quả khá và không bao giờ thử các nước tốt hơn đang bị ước lượng thấp. Giá trị của nhiều trạng thái không được cập nhật, nên thường chơi kém hơn người có thăm dò hợp lý.

### Câu 18

Tự luận ngắn: Khi học chơi caro, phương pháp dùng hàm giá trị khác phương pháp tiến hóa ở điểm cốt lõi nào?

**Đáp án:** Phương pháp dùng hàm giá trị đánh giá từng trạng thái và cập nhật ngay từ diễn biến trong ván. Phương pháp tiến hóa giữ nguyên mỗi chính sách qua nhiều ván, chỉ dùng kết quả cuối để chọn lọc, nên bỏ qua thông tin về từng nước đi.

> [!TIP] Mẹo
> Thử nghĩ thêm hai tình huống với caro. Nếu máy tự chơi với chính nó, đối thủ cũng thay đổi trong lúc học, nên chính sách học được có thể khác khi đấu đối thủ ngẫu nhiên. Nếu gộp các thế cờ đối xứng, máy học nhanh và tốn ít bộ nhớ hơn, nhưng có thể mất cơ hội khai thác đối thủ chơi không đối xứng.

## 9. Tóm tắt kiến thức

- Học tăng cường là học từ tương tác để tối đa hóa phần thưởng về lâu dài, với hai nét riêng là thử và sai, phần thưởng trì hoãn.
- Bốn yếu tố chính là chính sách, tín hiệu thưởng, hàm giá trị và mô hình môi trường; mô hình có thể không cần.
- Bandit k cần bỏ qua việc đổi trạng thái để tập trung vào đánh giá hành động.
- Mẫu cập nhật cần nhớ: ước lượng mới bằng ước lượng cũ cộng bước nhân sai số.
- Bước $1/n$ cho trung bình mẫu; bước hằng số phù hợp khi giá trị thật thay đổi.
- Epsilon-greedy khám phá ngẫu nhiên, khởi tạo lạc quan khám phá lúc đầu, UCB khám phá theo độ bất định, gradient bandit học độ ưu tiên.
- Kết quả huấn luyện trong mô phỏng chưa chắc giữ nguyên ngoài đời, vì quan sát, tác động của hành động và phần thưởng có thể khác; khi đó khả năng tổng quát hóa rất quan trọng.

## 10. Bài học tiếp theo

Bandit chỉ có một tình huống. Bài tiếp theo thêm trạng thái thay đổi theo hành động, và đó là khung chuẩn của học tăng cường: [Quá trình quyết định Markov và mục tiêu học tăng cường](../02-mdp/01-qua-trinh-quyet-dinh-markov-va-muc-tieu-hoc-tang.md).
