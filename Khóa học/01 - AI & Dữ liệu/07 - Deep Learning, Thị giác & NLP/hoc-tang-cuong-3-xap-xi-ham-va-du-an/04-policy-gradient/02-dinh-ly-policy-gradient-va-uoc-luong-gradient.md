---
id: "rl3--14"
title: "Định lý policy gradient và ước lượng gradient"
description: "Giải thích định lý policy gradient và vận dụng log-likelihood, baseline cùng REINFORCE để xây dựng ước lượng gradient."
order: 2
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "policy-gradient", "reinforce"]
objectives:
  - "Phát biểu định lý policy gradient và giải thích trực giác của công thức."
  - "Vận dụng thủ thuật log-likelihood để tính gradient log xác suất hành động."
  - "So sánh vai trò của return, baseline và REINFORCE trong ước lượng gradient."
  - "Tính tay một cập nhật policy gradient đơn giản và nhận diện giới hạn của ước lượng."
prerequisites:
  - "Tham số hóa chính sách và mục tiêu học"
assessment: true
---

# Định lý policy gradient và ước lượng gradient

> [!SUMMARY] Tóm tắt nhanh
> Định lý policy gradient biến mục tiêu cải thiện chính sách thành một kỳ vọng có thể ước lượng từ trải nghiệm. Log-likelihood cho phép tính gradient qua xác suất hành động, còn baseline giảm độ nhiễu mà không làm đổi hướng kỳ vọng của gradient.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Tham số hóa chính sách và mục tiêu học](./01-tham-so-hoa-chinh-sach-va-muc-tieu-hoc.md), ta biểu diễn chính sách bằng tham số $\theta$ và muốn chọn tham số làm tăng hiệu quả của chính sách. Khó khăn là hành động ảnh hưởng đến trạng thái tương lai, nên mục tiêu phụ thuộc vào cả chuỗi tương tác chứ không chỉ một dự đoán tại trạng thái hiện tại. Định lý policy gradient đưa ra dạng đạo hàm của mục tiêu theo $\theta$, với các thành phần có thể lấy mẫu từ chính sách đang chạy. Bài này giải thích ý tưởng chứng minh, thủ thuật log-likelihood, tác dụng của baseline và thuật toán REINFORCE.

## 2. Mục tiêu học tập

- [ ] Phát biểu định lý policy gradient và giải thích trực giác của công thức.
- [ ] Vận dụng thủ thuật log-likelihood để tính gradient log xác suất hành động.
- [ ] So sánh vai trò của return, baseline và REINFORCE trong ước lượng gradient.
- [ ] Tính tay một cập nhật policy gradient đơn giản và nhận diện giới hạn của ước lượng.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Tham số hóa chính sách và mục tiêu học](./01-tham-so-hoa-chinh-sach-va-muc-tieu-hoc.md). Cần nhớ chính sách ngẫu nhiên $\pi_\theta(a\mid s)$ cho biết xác suất chọn hành động $a$ tại trạng thái $s$, còn $J(\theta)$ đo hiệu quả cần tối đa hóa. Đạo hàm $\nabla_\theta J(\theta)$ chỉ hướng thay đổi tham số làm mục tiêu tăng nhanh nhất cục bộ.

## 4. Thử đoán trước

1. Nếu một hành động nhận return cao, tham số chính sách nên làm xác suất hành động đó tăng hay giảm?
2. Vì sao đạo hàm của xác suất rất nhỏ có thể khó dùng trực tiếp?
3. Có thể trừ một giá trị nền khỏi return mà vẫn giữ nguyên kỳ vọng gradient không?

## 5. Kiến thức cốt lõi

### 5.1. Định lý policy gradient

Với chính sách vi phân được $\pi_\theta$, một dạng định lý policy gradient là:

$$
\nabla_\theta J(\theta)
= \mathbb{E}_{\pi_\theta}\left[
\nabla_\theta \log \pi_\theta(A_t\mid S_t)\, Q^{\pi_\theta}(S_t,A_t)
\right].
$$

Trong bài toán liên tục, kỳ vọng thường tính theo phân phối trạng thái được thăm dưới chính sách và hành động do chính sách chọn. $Q^{\pi}(s,a)$ là giá trị kỳ vọng của việc chọn $a$ ở $s$, rồi tiếp tục theo $\pi$. Với mục tiêu episodic có discount, một cách viết đầy đủ thường cộng theo thời điểm với trọng số discount; công thức trên nêu cấu trúc cốt lõi. Trong bài toán phần thưởng trung bình, phiên bản tương ứng dùng lợi thế tương đối so với phần thưởng trung bình và phân phối trạng thái dài hạn.

Điều quan trọng là gradient gồm hai yếu tố: độ nhạy của log xác suất hành động theo tham số, và mức tốt của hành động đó. Nếu hành động tốt hơn kỳ vọng, cập nhật sẽ đẩy xác suất của nó lên; nếu tệ hơn, cập nhật sẽ kéo xuống.

### 5.2. Thủ thuật log-likelihood

Xét phân phối xác suất $p_\theta(x)$. Ta có:

$$
\nabla_\theta p_\theta(x)
= p_\theta(x)\nabla_\theta\log p_\theta(x).
$$

Đây là hệ quả của quy tắc đạo hàm hàm hợp, vì $\nabla \log p=(\nabla p)/p$. Viết theo dạng này giúp chuyển đạo hàm của xác suất thành đạo hàm log xác suất, thường ổn định và thuận tiện hơn khi xác suất do mạng nơ-ron tạo ra.

Với một mẫu trạng thái-hành động, ta tính $\nabla_\theta\log\pi_\theta(a\mid s)$ rồi nhân với trọng số đánh giá hành động. Cách lấy mẫu này còn gọi là **score function estimator** (ước lượng theo hàm điểm): nó không cần đạo hàm môi trường hay đạo hàm của chuyển trạng thái.

### 5.3. Baseline và phương sai

Có thể thay $Q^{\pi}(s,a)$ bằng $Q^{\pi}(s,a)-b(s)$ nếu baseline $b(s)$ chỉ phụ thuộc trạng thái. Lý do là:

$$
\mathbb{E}_{A\sim\pi_\theta(\cdot\mid s)}
[\nabla_\theta\log\pi_\theta(A\mid s)b(s)]
= b(s)\nabla_\theta\sum_a\pi_\theta(a\mid s)=0.
$$

Do đó kỳ vọng của gradient không đổi, nhưng độ dao động của từng mẫu thường giảm. Chọn $b(s)=V^\pi(s)$ tạo ra **advantage** (lợi thế) $A^\pi(s,a)=Q^\pi(s,a)-V^\pi(s)$, cho biết hành động tốt hơn hay kém hơn mức thường thấy tại trạng thái đó.

| Thành phần | Vai trò | Ảnh hưởng chính |
|---|---|---|
| $Q^\pi(s,a)$ hoặc return | Đánh giá kết quả hành động | Quyết định độ lớn và dấu cập nhật |
| $b(s)$ | Mốc so sánh theo trạng thái | Giảm phương sai, không đổi kỳ vọng nếu hợp lệ |
| $\nabla\log\pi(a\mid s)$ | Độ nhạy chính sách | Chỉ hướng điều chỉnh tham số |

### 5.4. REINFORCE

**REINFORCE** là thuật toán policy gradient Monte Carlo dùng return quan sát được để thay cho $Q^\pi$. Trong episodic task, sau khi thu thập một episode, tại mỗi thời điểm $t$ tính return $G_t$ rồi cập nhật:

$$
\theta \leftarrow \theta + \alpha G_t\nabla_\theta\log\pi_\theta(A_t\mid S_t).
$$

Có baseline thì dùng $G_t-b(S_t)$. REINFORCE là on-policy: dữ liệu dùng để cập nhật cần được tạo bởi chính sách hiện hành (hoặc xử lý cẩn thận nếu có thay đổi chính sách). Vì đợi đến khi có return, nó không thiên lệch theo nghĩa Monte Carlo nhưng có thể có phương sai lớn và cập nhật chậm.

### 5.5. Dòng chảy của một cập nhật

```mermaid
flowchart LR
  A["Chính sách chọn hành động"] --> B["Quan sát phần thưởng và trạng thái"]
  B --> C["Ước lượng return hoặc lợi thế"]
  C --> D["Tính gradient log xác suất"]
  D --> E["Nhân trọng số và cập nhật tham số"]
  E --> A
```

## 6. Giải thích chi tiết

### Vì sao định lý có dạng đó?

Xét một quỹ đạo $\tau=(s_0,a_0,r_1,\ldots)$. Xác suất quỹ đạo chứa các thừa số chính sách $\pi_\theta(a_t\mid s_t)$ và các xác suất chuyển trạng thái. Môi trường không phụ thuộc trực tiếp vào $\theta$, nên khi lấy đạo hàm log xác suất quỹ đạo, các thừa số chuyển trạng thái biến mất; còn lại tổng các $\nabla_\theta\log\pi_\theta(a_t\mid s_t)$. Nhân tổng này với return của quỹ đạo tạo ra ước lượng gradient theo log-likelihood.

Một cách nhìn khác là một hành động chỉ nên được khuyến khích theo mức kết quả tương lai có thể quy cho nó. Các phần thưởng trước thời điểm $t$ đã xảy ra trước khi chọn $A_t$, nên không cần gắn chúng với quyết định hiện tại. Lấy kỳ vọng có điều kiện theo trạng thái và hành động, phần return tương lai được gom thành $Q^\pi(s,a)$. Đó là trực giác đứng sau định lý.

> [!TIP] Đọc dấu cập nhật
> Nếu trọng số $Q-b$ dương, cập nhật tăng log xác suất hành động đã chọn; nếu âm, nó giảm log xác suất. Gradient log xác suất cho biết thay đổi tham số nào làm hành động đó dễ hoặc khó được chọn hơn.

### Vì sao baseline không đổi kỳ vọng?

Tại trạng thái cố định, baseline không phụ thuộc hành động. Tổng có trọng số của gradient log xác suất bằng:
$\sum_a \pi(a\mid s)\nabla\log\pi(a\mid s)=\sum_a\nabla\pi(a\mid s)=\nabla 1=0$.
Vì thế trừ $b(s)$ chỉ dịch các mẫu lên hoặc xuống quanh tâm, không làm thay đổi trung bình gradient. Baseline tốt làm các trọng số ít phân tán hơn, nhưng baseline ước lượng kém vẫn có thể không giảm phương sai hiệu quả.

> [!WARNING] Chọn baseline
> Baseline phải không phụ thuộc vào hành động đang được lấy mẫu, nếu muốn áp dụng lập luận không đổi kỳ vọng trực tiếp. Một giá trị phụ thuộc hành động tùy ý có thể làm gradient bị lệch.

### Giới hạn của ước lượng

Định lý không bảo đảm mỗi mẫu cho hướng tốt. Một episode có thể chứa may rủi, và return của nó gán tín hiệu nhiễu cho nhiều quyết định. Trung bình qua nhiều mẫu mới tiến gần gradient kỳ vọng. Dùng baseline thường giảm phương sai; dùng critic để ước lượng giá trị có thể giảm thêm độ nhiễu, nhưng sai số critic có thể tạo thiên lệch tùy cách dùng. Đây là cầu nối tới actor-critic ở bài tiếp theo.

## 7. Ví dụ minh họa

Giả sử tại một trạng thái, chính sách có hai hành động trái và phải. Với tham số logit $\theta$ cho hành động phải, xác suất phải là $p=\sigma(\theta)$ và xác suất trái là $1-p$. Tính tay tại $p=0.5$: nếu chọn phải, $\nabla_\theta\log\pi(\text{phải})=1-p=0.5$; nếu chọn trái, gradient log xác suất là $-p=-0.5$.

Giả sử return của hành động phải là $4$, còn baseline trạng thái là $2$. Nếu đã chọn phải, trọng số là $4-2=2$, nên đóng góp gradient là $2(0.5)=1$. Cập nhật gradient ascent với tốc độ học dương đẩy $\theta$ lên, khiến xác suất chọn phải tăng. Nếu chọn trái với return bằng $0$, trọng số là $0-2=-2$; đóng góp là $(-2)(-0.5)=1$, cũng đẩy xác suất phải lên vì trái kém hơn baseline. Hai trường hợp đều minh họa cách so sánh với baseline, không chỉ nhìn return tuyệt đối.

## 8. Thực hành

Một chính sách Bernoulli chọn hành động “bật” với xác suất $p=\sigma(\theta)$. Tại một trạng thái, đã chọn “bật”; return là $3$, baseline là $1$, và $p=0.25$. Hãy tính gradient log xác suất, trọng số sau baseline và đóng góp gradient. Nêu chiều cập nhật khi dùng gradient ascent.

- [ ] Viết công thức $\nabla_\theta\log\pi(\text{bật})$.
- [ ] Tính $G-b$.
- [ ] Nhân hai kết quả và xác định dấu.
- [ ] Giải thích dấu đó ảnh hưởng xác suất “bật” ra sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với Bernoulli sigmoid, gradient log xác suất “bật” là $1-p=0.75$. Trọng số sau baseline là $3-1=2$. Đóng góp gradient là $2\times0.75=1.5$ (tính tay), dương. Gradient ascent tăng $\theta$, do đó tăng xác suất chọn “bật”.

</details>

## 9. Những lỗi thường gặp

- **Nhầm xác suất với log xác suất** — định lý dùng $\nabla\log\pi$, không phải chỉ dùng $\nabla\pi$; log giúp biểu diễn score theo từng mẫu.
- **Nhầm baseline với phần thưởng mới** — baseline là mốc trừ khỏi tín hiệu cập nhật, không thay đổi phần thưởng môi trường.
- **Nhầm giảm phương sai với đổi mục tiêu** — baseline trạng thái hợp lệ giữ nguyên kỳ vọng gradient nhưng có thể giảm độ dao động.
- **Nhầm return Monte Carlo với giá trị chính xác** — return của một episode chỉ là mẫu nhiễu của giá trị kỳ vọng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích định lý policy gradient như quy tắc “khuyến khích hoặc ngăn cản” một hành động.
2. Vì sao đạo hàm log xác suất hữu ích khi lấy mẫu hành động?
3. Baseline nào thường được dùng để tạo advantage, và vì sao?
4. REINFORCE đổi chính sách dựa trên dữ liệu nào, và hạn chế nổi bật của nó là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong biểu thức policy gradient, $\nabla_\theta\log\pi_\theta(A_t\mid S_t)$ biểu thị điều gì?

A. Mức thay đổi của log xác suất hành động theo tham số chính sách  
B. Tổng phần thưởng đã nhận trước khi đến trạng thái hiện tại  
C. Xác suất chuyển trạng thái do môi trường quyết định  
D. Giá trị trung bình của mọi trạng thái trong episode  

**Đáp án:** A. **Giải thích:** Đây là gradient log xác suất hành động theo tham số; các lựa chọn còn lại mô tả đại lượng khác.

### Câu 2

Vì sao có thể trừ baseline chỉ phụ thuộc trạng thái khỏi $Q^\pi(s,a)$ mà không đổi kỳ vọng gradient?

A. Baseline làm mọi hành động có cùng phần thưởng thực tế  
B. Kỳ vọng theo hành động của gradient log xác suất bằng không  
C. Baseline khiến chính sách trở thành tất định  
D. Giá trị hành động không phụ thuộc vào chính sách  

**Đáp án:** B. **Giải thích:** Tổng $\sum_a\pi(a\mid s)\nabla\log\pi(a\mid s)=\nabla 1=0$; baseline trạng thái nhân với tổng này triệt tiêu.

### Câu 3

REINFORCE episodic tiêu chuẩn thường dùng tín hiệu nào để ước lượng giá trị hành động?

A. Chỉ phần thưởng tức thời tại thời điểm đầu  
B. Gradient của hàm chuyển trạng thái môi trường  
C. Return Monte Carlo từ thời điểm đó  
D. Giá trị tối ưu biết trước của từng hành động  

**Đáp án:** C. **Giải thích:** REINFORCE dùng return của episode làm mẫu cho $Q^\pi$; không cần đạo hàm môi trường hay giá trị tối ưu biết trước.

### Câu 4

Chọn các phát biểu đúng về baseline trong policy gradient (chọn nhiều).

A. Baseline trạng thái có thể giảm phương sai của ước lượng  
B. Baseline trạng thái thay đổi phần thưởng mà tác nhân nhận trong môi trường  
C. Baseline không phụ thuộc hành động giữ nguyên kỳ vọng gradient  
D. Baseline buộc chính sách chọn hành động có xác suất cao nhất  

**Đáp án:** A, C. **Giải thích:** Baseline điều chỉnh trọng số của mẫu cập nhật chứ không sửa phần thưởng môi trường; nó cũng không làm chính sách tất định.

### Câu 5

Đúng hay sai: score function estimator cần biết đạo hàm của xác suất chuyển trạng thái môi trường theo tham số chính sách.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chính sách được tham số hóa; khi môi trường không phụ thuộc trực tiếp vào tham số chính sách, đạo hàm chuyển trạng thái không cần thiết.

### Câu 6

Với chính sách Bernoulli sigmoid có xác suất chọn “bật” là $p=0.3$, gradient log xác suất của hành động “bật” theo logit là bao nhiêu?

A. $-0.3$  
B. $0.3$  
C. $1.3$  
D. $0.7$  

**Đáp án:** D. **Giải thích:** Với sigmoid, $\nabla_\theta\log p=1-p=0.7$.

### Câu 7

Nêu ngắn gọn ý tưởng của định lý policy gradient và vai trò của baseline.

**Đáp án:** Định lý biểu diễn gradient mục tiêu bằng kỳ vọng của gradient log xác suất hành động nhân với giá trị của hành động. Baseline trạng thái được trừ khỏi giá trị để giảm phương sai của mẫu cập nhật mà không đổi kỳ vọng gradient.

## 12. Tóm tắt kiến thức

- Định lý policy gradient nối đạo hàm mục tiêu với gradient log xác suất hành động và giá trị hành động.
- Thủ thuật log-likelihood cho phép ước lượng gradient từ các mẫu mà không cần đạo hàm môi trường.
- Baseline chỉ phụ thuộc trạng thái giữ nguyên kỳ vọng gradient và thường giảm phương sai.
- Advantage đo giá trị hành động so với mức nền của trạng thái.
- REINFORCE dùng return Monte Carlo, đơn giản và on-policy nhưng có thể có phương sai lớn.

## 13. Tài liệu tham khảo

- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Policy Gradient Methods for Reinforcement Learning with Function Approximation
- REINFORCE algorithm

## 14. Bài học tiếp theo

Tiếp tục với [Actor-critic với phần thưởng trung bình](./03-actor-critic-voi-phan-thuong-trung-binh.md) để xem cách kết hợp chính sách và bộ ước lượng giá trị nhằm tạo tín hiệu cập nhật ít nhiễu hơn.
