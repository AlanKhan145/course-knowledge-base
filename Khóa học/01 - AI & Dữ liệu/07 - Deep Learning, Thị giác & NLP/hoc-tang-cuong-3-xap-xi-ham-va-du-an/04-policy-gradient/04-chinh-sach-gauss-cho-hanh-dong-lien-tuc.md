---
id: "rl3--16"
title: "Chính sách Gauss cho hành động liên tục"
description: "Giải thích cách xây dựng và học chính sách Gauss để chọn hành động liên tục có khám phá tự điều chỉnh."
order: 4
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "policy-gradient", "continuous-control"]
objectives:
  - "Giải thích cách tham số hóa trung bình và độ lệch chuẩn của chính sách Gauss."
  - "Tính gradient log của chính sách Gauss theo trung bình và độ lệch chuẩn."
  - "So sánh độ lệch chuẩn cố định với khám phá tự điều chỉnh."
  - "Vận dụng chính sách Gauss trong một tình huống điều khiển liên tục."
prerequisites:
  - "Actor-critic với phần thưởng trung bình"
assessment: true
---

# Chính sách Gauss cho hành động liên tục
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách dùng phân phối Gauss để tạo hành động liên tục và cách policy gradient cập nhật phân phối đó. Việc học cả trung bình lẫn độ lệch chuẩn giúp tác nhân vừa cải thiện hành động vừa điều chỉnh mức khám phá.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong nhiều môi trường, hành động không chỉ là chọn trái hay phải mà là một giá trị như lực đẩy, góc lái hoặc độ mở van. Một chính sách xác định cần một mạng dự đoán trực tiếp hành động; một chính sách ngẫu nhiên có thể biểu diễn cả hành động dự kiến lẫn mức bất định. Chính sách Gauss là lựa chọn cơ bản cho hành động liên tục vì dễ lấy mẫu và có đạo hàm log thuận tiện. Bài này nối ý tưởng policy gradient và actor-critic với điều khiển liên tục, trước phần ôn tập của Module 4.

## 2. Mục tiêu học tập

- [ ] Giải thích cách tham số hóa trung bình và độ lệch chuẩn của chính sách Gauss.
- [ ] Tính gradient log của chính sách Gauss theo trung bình và độ lệch chuẩn.
- [ ] So sánh độ lệch chuẩn cố định với khám phá tự điều chỉnh.
- [ ] Vận dụng chính sách Gauss trong một tình huống điều khiển liên tục.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Actor-critic với phần thưởng trung bình](./03-actor-critic-voi-phan-thuong-trung-binh.md). Cần nhớ rằng actor biểu diễn chính sách, còn critic ước lượng giá trị hoặc lợi thế để hướng cập nhật actor. Policy gradient dùng tích giữa lợi thế và gradient log xác suất hành động: hành động tốt được tăng xác suất, hành động kém bị giảm xác suất.

## 4. Thử đoán trước

1. Nếu tác nhân luôn xuất đúng hành động trung bình, điều gì sẽ mất đi?
2. Độ lệch chuẩn lớn khiến hành động thay đổi thế nào?
3. Vì sao cần giữ độ lệch chuẩn dương trong quá trình học?

## 5. Kiến thức cốt lõi

### 5.1. Phân phối Gauss làm chính sách

**Gaussian policy** (chính sách Gauss) gán xác suất cho hành động liên tục bằng phân phối chuẩn. Với trạng thái $s$, actor tạo ra trung bình $\mu_\theta(s)$ và độ lệch chuẩn $\sigma_\theta(s)$; $\theta$ là tham số chính sách. Hành động được lấy mẫu:

$$
A \sim \mathcal{N}(\mu_\theta(s), \sigma_\theta^2(s)).
$$

Trung bình chỉ vị trí hành động thường được chọn. Độ lệch chuẩn mô tả mức phân tán quanh trung bình. Khi $\sigma$ nhỏ, các hành động tập trung; khi lớn, chính sách thử nhiều giá trị xa trung bình hơn. Với nhiều chiều hành động, cách đơn giản là dùng một Gauss độc lập cho mỗi chiều, tức ma trận hiệp phương sai đường chéo.

Mật độ xác suất một chiều là:

$$
\pi_\theta(a\mid s)=\frac{1}{\sqrt{2\pi}\sigma_\theta(s)}
\exp\left(-\frac{(a-\mu_\theta(s))^2}{2\sigma_\theta^2(s)}\right).
$$

Đây là mật độ liên tục, không phải xác suất của một điểm đơn lẻ. Xác suất nằm trong một khoảng được tính bằng tích phân mật độ trên khoảng đó.

### 5.2. Tham số hóa trung bình và độ lệch chuẩn

Một mạng có thể nhận trạng thái rồi xuất $\mu_\theta(s)$. Độ lệch chuẩn có thể là một tham số học được dùng chung, một vector theo từng chiều hành động, hoặc đầu ra phụ thuộc trạng thái. Dù chọn cách nào, cần bảo đảm $\sigma>0$. Một cách phổ biến là mạng xuất giá trị tự do $z$ rồi đặt $\sigma=\exp(z)$; một cách khác là dùng hàm softplus cộng một lượng dương nhỏ.

Nếu giới hạn vật lý của hành động là hữu hạn, chẳng hạn van chỉ mở trong một khoảng cho phép, hành động Gauss thô có thể vượt giới hạn. Có thể biến đổi mẫu qua hàm tanh rồi co giãn vào khoảng hợp lệ. Khi tính mật độ trong không gian hành động đã biến đổi, cần tính đến Jacobian của phép biến đổi; bỏ qua hiệu chỉnh này làm sai log xác suất dùng trong gradient. Một lựa chọn đơn giản khác là chặn hành động sau khi lấy mẫu, nhưng khi đó phân phối thực thi có khối xác suất dồn ở biên và log xác suất Gauss thô không còn mô tả chính xác hành động đã thực thi.

### 5.3. Gradient log

**Log-likelihood gradient** (gradient log hợp lý) của chính sách cho biết cách xác suất hành động thay đổi khi tham số thay đổi. Với một chiều và tham số hóa trực tiếp bởi $\mu,\sigma$:

$$
\log \pi(a\mid s)=-\log\sigma-\frac{1}{2}\log(2\pi)-\frac{(a-\mu)^2}{2\sigma^2}.
$$

Đạo hàm theo trung bình là:

$$
\frac{\partial \log\pi}{\partial\mu}=\frac{a-\mu}{\sigma^2}.
$$

Đạo hàm theo độ lệch chuẩn là:

$$
\frac{\partial \log\pi}{\partial\sigma}=-\frac{1}{\sigma}+\frac{(a-\mu)^2}{\sigma^3}.
$$

Trong mạng, quy tắc dây chuyền nối các đạo hàm này với tham số $\theta$. Nếu mạng dự đoán $z=\log\sigma$, thì đạo hàm theo $z$ là $\frac{\partial\log\pi}{\partial z}=-1+\frac{(a-\mu)^2}{\sigma^2}$. Biểu thức này giúp tránh cập nhật trực tiếp vào độ lệch chuẩn có thể làm nó âm.

Trong policy gradient, một mẫu thường tạo đóng góp $A_t\nabla_\theta\log\pi_\theta(a_t\mid s_t)$, trong đó $A_t$ là lợi thế. Nếu lợi thế dương, cập nhật gradient ascent làm hành động đã lấy mẫu có xác suất cao hơn; nếu lợi thế âm, xác suất giảm. Critic hoặc baseline giúp tạo ước lượng lợi thế ít nhiễu hơn.

### 5.4. Khám phá tự điều chỉnh

| Cách chọn độ lệch chuẩn | Hành vi khám phá | Điểm cần cân nhắc |
|---|---|---|
| Cố định | Mức nhiễu tương tự trong suốt quá trình học | Đơn giản, nhưng có thể khám phá quá nhiều khi đã gần chính sách tốt |
| Học được, dùng chung | Tác nhân điều chỉnh mức nhiễu tổng thể | Có thể chưa phù hợp nếu trạng thái khác nhau cần mức khám phá khác nhau |
| Học được theo trạng thái | Mức nhiễu thay đổi theo tình huống | Linh hoạt hơn, nhưng việc học phương sai cần ổn định |

Khi $\sigma$ được học, tác nhân có thể giảm độ phân tán ở vùng đã dự đoán tốt và duy trì độ phân tán nơi lợi thế cho thấy còn cơ hội cải thiện. Đây là khám phá tự điều chỉnh, không phải bảo đảm khám phá luôn tối ưu. Độ lệch chuẩn có thể co quá nhanh hoặc tăng quá mức nếu gradient nhiễu và bước học không được kiểm soát.

### 5.5. Luồng cập nhật actor-critic

```mermaid
flowchart LR
S["Trạng thái s"] --> P["Actor tạo mu và sigma"]
P --> A["Lấy mẫu hành động a"]
A --> E["Môi trường trả thưởng và trạng thái mới"]
E --> C["Critic ước lượng lợi thế"]
C --> G["Cập nhật theta bằng lợi thế nhân gradient log"]
G --> P
```

Actor xuất tham số phân phối, sau đó lấy mẫu hành động. Critic đánh giá kết quả tương đối so với baseline. Cập nhật actor dùng chính log xác suất của hành động đã lấy mẫu, không chỉ dùng khoảng cách giữa hành động và trung bình.

## 6. Giải thích chi tiết

Tại sao độ lệch chuẩn cũng cần được học? Nếu chỉ cập nhật trung bình, tác nhân chỉ dịch chuyển tâm của phân phối. Nó không thể chủ động quyết định khi nào nên thử rộng hơn hay tập trung vào vùng có vẻ hiệu quả. Với Gauss, trung bình và độ lệch chuẩn mang hai vai trò khác nhau: $\mu$ chọn hướng hành động, còn $\sigma$ điều chỉnh độ rộng khám phá.

Xét mẫu $a$ cách trung bình một khoảng. Gradient theo $\mu$ tỷ lệ với sai lệch $a-\mu$, được chuẩn hóa bởi phương sai. Mẫu ở phía trên trung bình tạo hướng tăng trung bình nếu lợi thế dương; mẫu ở phía dưới tạo hướng giảm. Với $\sigma$, mẫu xa trung bình làm đạo hàm log có xu hướng dương theo $\sigma$, còn mẫu gần trung bình đóng góp có xu hướng giảm $\sigma$. Khi nhân với lợi thế, chính sách học từ việc những mẫu xa hay gần trung bình đem lại kết quả tốt hơn.

> [!TIP] Chuẩn hóa đầu ra
> Dùng $z=\log\sigma$ làm tham số thường thuận tiện vì $\sigma=\exp(z)$ luôn dương. Trong thực tế cần tránh để $z$ đi quá xa, vì độ lệch chuẩn quá lớn làm gradient và hành động biến động mạnh, còn quá nhỏ khiến khám phá gần như biến mất.

Có thể thay mật độ Gauss bằng phân phối khác, nhưng Gauss có đạo hàm log trơn và cấu trúc dễ tính. Với hành động nhiều chiều, giả định các chiều độc lập giúp tính log xác suất bằng tổng log mật độ từng chiều. Giả định này không thể hiện tương quan giữa các chiều; nếu phối hợp chặt, cần phân phối có hiệp phương sai đầy đủ hoặc một cách tham số hóa khác.

> [!WARNING] Hành động có biên
> Nếu động cơ chỉ nhận lực trong một khoảng hữu hạn, đừng xem mẫu Gauss vượt biên là hành động hợp lệ mà vẫn dùng log mật độ của mẫu thô. Hãy dùng phân phối đã biến đổi có hiệu chỉnh mật độ, hoặc xác định rõ cách xử lý biên trong cả môi trường lẫn phép tính policy gradient.

Gradient log không có nghĩa là tối đa hóa xác suất mọi hành động. Actor tối đa hóa mục tiêu kỳ vọng có trọng số bởi lợi thế. Một hành động xác suất thấp vẫn có thể được tăng xác suất nếu kết quả của nó tốt; một hành động thường gặp có thể bị giảm nếu lợi thế âm. Bởi vậy chính sách ngẫu nhiên vừa biểu diễn lựa chọn vừa hỗ trợ khám phá.

## 7. Ví dụ minh họa

Giả sử một tác nhân điều khiển van nước bằng hành động liên tục $a$, trong đó giá trị lớn mở van nhiều hơn. Ở trạng thái hiện tại, chính sách có $\mu=0.4$ và $\sigma=0.2$. Một lần lấy mẫu cho $a=0.6$, và critic ước lượng lợi thế dương. Các giá trị này chỉ phục vụ phép tính tay.

Bước 1: sai lệch mẫu so với trung bình là $a-\mu=0.2$. Mẫu nằm phía trên mức mở van dự kiến.

Bước 2: gradient log theo trung bình là $(0.6-0.4)/(0.2)^2=5$ (tính tay). Nếu dùng gradient ascent và lợi thế dương, cập nhật có xu hướng tăng trung bình, vì mức mở van lớn hơn trung bình vừa cho kết quả tốt.

Bước 3: gradient log theo độ lệch chuẩn là $-1/0.2+(0.2)^2/(0.2)^3=0$ (tính tay). Mẫu cách trung bình đúng một độ lệch chuẩn, nên đóng góp cục bộ vào cập nhật độ lệch chuẩn bằng không ở điểm này. Các mẫu khác, cùng với lợi thế của chúng, mới quyết định độ phân tán nên tăng hay giảm.

Bước 4: nếu nhiều hành động quanh vùng này có lợi thế tốt, actor dần tăng xác suất vùng đó. Nếu hành động xa trung bình thường có lợi thế âm, cập nhật tổng hợp có thể khiến phân phối tập trung hơn. Nếu van có giới hạn vật lý, hành động cuối cùng cần được bảo đảm nằm trong khoảng hợp lệ bằng tham số hóa phù hợp.

## 8. Thực hành

Một robot có một chiều hành động liên tục với $\mu=0.3$, $\sigma=0.5$. Nó lấy mẫu $a=0.8$ và critic cho lợi thế dương. Hãy tự làm:

- [ ] Tính $\frac{\partial\log\pi}{\partial\mu}$.
- [ ] Tính $\frac{\partial\log\pi}{\partial\sigma}$.
- [ ] Nêu hướng cập nhật của trung bình khi dùng gradient ascent.
- [ ] Nêu một lý do để không dùng độ lệch chuẩn cố định.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Sai lệch là $0.8-0.3=0.5$. Gradient theo trung bình là $0.5/(0.5)^2=2$. Gradient theo độ lệch chuẩn là $-1/0.5+(0.5)^2/(0.5)^3=0$. Vì lợi thế dương, trung bình có xu hướng tăng. Độ lệch chuẩn học được cho phép chính sách điều chỉnh mức khám phá theo kết quả thay vì giữ một mức nhiễu không đổi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm độ lệch chuẩn với phương sai** — phương sai là $\sigma^2$; độ lệch chuẩn là căn bậc hai của phương sai và cùng đơn vị với hành động.
- **Nhầm trung bình với hành động chắc chắn** — $\mu$ là tâm phân phối; hành động thực thi được lấy mẫu nên có thể khác $\mu$.
- **Nhầm tăng xác suất với tăng giá trị hành động** — gradient làm thay đổi mật độ quanh hành động đã lấy mẫu; dấu thay đổi giá trị phụ thuộc vị trí mẫu và lợi thế.
- **Nhầm chặn hành động với biến đổi phân phối hợp lệ** — chặn mẫu có thể tạo khối xác suất ở biên và làm sai log xác suất nếu không mô hình hóa đúng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vai trò riêng của $\mu$ và $\sigma$ bằng ví dụ một thiết bị điều khiển.
2. Hãy mô tả vì sao gradient log thuận tiện cho policy gradient.
3. Hãy giải thích khám phá tự điều chỉnh và nêu một rủi ro khi học $\sigma$.
4. Hãy mô tả cách xử lý khi hành động có giới hạn vật lý.

## 11. Câu hỏi ôn tập

### Câu 1

Trong chính sách Gauss cho một hành động liên tục, $\mu_\theta(s)$ thường biểu diễn điều gì?

A. Trung bình của phân phối hành động  
B. Lợi thế của trạng thái hiện tại  
C. Phương sai của phần thưởng  
D. Bước học của critic  

**Đáp án:** A. **Giải thích:** $\mu_\theta(s)$ là trung bình của phân phối; lợi thế thuộc ước lượng critic, còn phương sai hành động được xác định bởi $\sigma^2$.

### Câu 2

Nếu độ lệch chuẩn của chính sách tăng trong khi trung bình giữ nguyên, điều gì thường xảy ra?

A. Mọi hành động trở nên bằng trung bình  
B. Hành động lấy mẫu phân tán rộng hơn quanh trung bình  
C. Phân phối chuyển hẳn sang phía hành động âm  
D. Critic không còn cần ước lượng giá trị  

**Đáp án:** B. **Giải thích:** Độ lệch chuẩn điều khiển độ phân tán; nó không tự dịch chuyển trung bình hay loại bỏ critic.

### Câu 3

Với một chiều, $\mu=0$ và $\sigma=2$, hành động $a=2$ được lấy mẫu. Giá trị $\partial\log\pi/\partial\mu$ bằng bao nhiêu?

A. $-1/2$  
B. $1/4$  
C. $1/2$  
D. $2$  

**Đáp án:** C. **Giải thích:** Dùng $(a-\mu)/\sigma^2=(2-0)/4=1/2$.

### Câu 4

Mạng chính sách cần bảo đảm điều kiện nào khi xuất độ lệch chuẩn Gauss?

A. $\sigma$ phải bằng trung bình  
B. $\sigma$ phải âm để đảo hướng gradient  
C. $\sigma$ luôn bằng một  
D. $\sigma$ phải dương  

**Đáp án:** D. **Giải thích:** Độ lệch chuẩn hợp lệ phải dương; có thể tham số hóa qua hàm mũ hoặc softplus.

### Câu 5

Khi nào dùng chính sách Gauss với độ lệch chuẩn học được? (chọn nhiều)

A. Khi muốn chính sách có thể điều chỉnh mức khám phá  
B. Khi muốn bảo đảm mọi mẫu hành động đều giống nhau  
C. Khi muốn gradient cập nhật độ rộng phân phối dựa trên kết quả  
D. Khi muốn bỏ qua hoàn toàn lợi thế trong policy gradient  

**Đáp án:** A, C. **Giải thích:** Học $\sigma$ cho phép điều chỉnh độ phân tán dựa trên mẫu và lợi thế; nó không làm hành động đồng nhất và không loại bỏ lợi thế.

### Câu 6

Đúng hay sai: Với nhiều chiều hành động, giả định Gauss độc lập theo từng chiều luôn biểu diễn được mọi tương quan giữa các chiều.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các Gauss độc lập tạo hiệp phương sai đường chéo, nên không biểu diễn tương quan ngoài đường chéo.

### Câu 7

Nêu một thách thức khi áp dụng chính sách Gauss cho hành động bị giới hạn và một cách xử lý.

**Đáp án:** Mẫu Gauss có thể vượt giới hạn vật lý. Có thể biến đổi mẫu qua tanh rồi co giãn vào khoảng hợp lệ và hiệu chỉnh log mật độ theo Jacobian của phép biến đổi.

## 12. Tóm tắt kiến thức

- Chính sách Gauss mô tả hành động liên tục bằng trung bình $\mu_\theta(s)$ và độ lệch chuẩn $\sigma_\theta(s)$.
- Gradient log theo trung bình và độ lệch chuẩn cho biết cách từng mẫu tác động đến vị trí và độ rộng phân phối.
- Nhân gradient log với lợi thế giúp tăng xác suất hành động có ích và giảm xác suất hành động kém.
- Học độ lệch chuẩn cho phép khám phá tự điều chỉnh, nhưng cần giữ phân phối ổn định và độ lệch chuẩn dương.
- Hành động có biên cần phép biến đổi và xử lý mật độ nhất quán.

## 13. Tài liệu tham khảo

- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Policy Gradient Methods for Reinforcement Learning with Function Approximation

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Policy gradient và actor-critic](./05-on-tap-policy-gradient-va-actor-critic.md) để kết nối chính sách ngẫu nhiên, gradient policy và actor-critic thành một khung thống nhất.
