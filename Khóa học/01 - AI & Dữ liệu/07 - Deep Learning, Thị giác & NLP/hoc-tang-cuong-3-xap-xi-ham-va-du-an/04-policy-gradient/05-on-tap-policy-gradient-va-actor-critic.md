---
id: "rl3--17"
title: "Ôn tập: Policy gradient và actor-critic"
description: "Hệ thống hóa policy gradient, actor-critic và chính sách Gauss để giải thích, so sánh và vận dụng chúng vào các tình huống cơ bản."
order: 5
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "policy-gradient", "actor-critic", "continuous-control"]
objectives:
  - "Giải thích vì sao tối ưu trực tiếp chính sách có ích trong không gian hành động lớn hoặc liên tục."
  - "Mô tả định lý policy gradient, thủ thuật log-likelihood và vai trò của baseline."
  - "Tính và diễn giải một bước cập nhật actor-critic với phần thưởng trung bình."
  - "So sánh chính sách softmax và chính sách Gauss trong điều khiển."
prerequisites:
  - "Chính sách Gauss cho hành động liên tục"
assessment: true
---

# Ôn tập: Policy gradient và actor-critic

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối cách biểu diễn chính sách, ước lượng gradient và cập nhật actor-critic thành một quy trình thống nhất. Nắm được mối liên hệ giữa tín hiệu học và xác suất hành động giúp bạn chọn cách điều khiển phù hợp, kể cả khi hành động liên tục.

## 1. Tổng quan

Module này chuyển trọng tâm từ ước lượng giá trị sang học trực tiếp chính sách. Với epsilon-greedy, tác nhân cần so sánh các giá trị hành động rồi mới chọn hành động; cách đó phù hợp với tập hành động hữu hạn nhưng khó mở rộng khi hành động rất nhiều hoặc liên tục. Policy gradient tham số hóa xác suất hành động và điều chỉnh tham số để tăng phần thưởng kỳ vọng.

Các bài trong module đi từ chính sách softmax và mục tiêu phần thưởng trung bình, qua định lý policy gradient và REINFORCE, đến actor-critic. Cuối cùng, chính sách Gauss cung cấp cách sinh hành động liên tục bằng trung bình và độ lệch chuẩn. Bài ôn tập này giúp bạn phân biệt các thành phần, theo dõi chiều cập nhật và kiểm tra hiểu biết bằng tình huống cùng phép tính nhỏ.

## 2. Mục tiêu học tập

- [ ] Giải thích ưu điểm của việc học trực tiếp chính sách so với epsilon-greedy dựa trên giá trị hành động.
- [ ] Trình bày cách dùng log-likelihood và baseline trong ước lượng policy gradient.
- [ ] Vận dụng TD error để cập nhật critic và actor trong bài toán phần thưởng trung bình.
- [ ] Chọn và giải thích chính sách softmax hoặc Gauss theo kiểu không gian hành động.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Tham số hóa chính sách và mục tiêu học](./01-tham-so-hoa-chinh-sach-va-muc-tieu-hoc.md) để nhớ cách biểu diễn chính sách và mục tiêu $r(\pi)$. Tiếp đó, đọc [Định lý policy gradient và ước lượng gradient](./02-dinh-ly-policy-gradient-va-uoc-luong-gradient.md) để hiểu tín hiệu gradient. [Actor-critic với phần thưởng trung bình](./03-actor-critic-voi-phan-thuong-trung-binh.md) là nền tảng cho phần tính cập nhật, còn [Chính sách Gauss cho hành động liên tục](./04-chinh-sach-gauss-cho-hanh-dong-lien-tuc.md) là bài ngay trước bài này.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Tham số hóa chính sách"] --> B["Mục tiêu phần thưởng trung bình"]
 B --> C["Định lý policy gradient"]
 C --> D["Log-likelihood và baseline"]
 D --> E["REINFORCE"]
 D --> F["Actor-critic"]
 F --> G["TD error và critic vi phân"]
 A --> H["Softmax hoặc chính sách Gauss"]
 H --> F
```

Chính sách được biểu diễn bằng tham số $\theta$, còn $r(\pi)$ là phần thưởng trung bình khi dùng chính sách $\pi$. Định lý policy gradient cho biết hướng thay đổi $\theta$ có thể ước lượng từ các hành động đã lấy mẫu và tín hiệu đánh giá chúng. Log-likelihood biến đạo hàm của xác suất thành đạo hàm log, thuận tiện để tính gradient. REINFORCE dùng tín hiệu trả về từ quỹ đạo; actor-critic thay hoặc bổ sung tín hiệu đó bằng đánh giá TD của critic. Softmax thường mô tả lựa chọn rời rạc, còn Gauss mô tả hành động liên tục.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **policy parameterization** (tham số hóa chính sách) | Biểu diễn chính sách $\pi(a\mid s,\theta)$ bằng tham số $\theta$ để có thể tối ưu trực tiếp. | Thay đổi $\theta$ làm thay đổi xác suất chọn trái hoặc phải. |
| **softmax policy** (chính sách softmax) | Chính sách rời rạc đặt xác suất hành động theo hàm mũ của độ ưa thích, thường $\pi(a\mid s,\theta)=\exp(h(s,a,\theta))/\sum_b\exp(h(s,b,\theta))$. | Hành động có độ ưa thích cao hơn nhận xác suất lớn hơn, nhưng lựa chọn vẫn ngẫu nhiên. |
| **average-reward objective** (mục tiêu phần thưởng trung bình) | Tối đa hóa phần thưởng trung bình dài hạn $r(\pi)$ trong bài toán tiếp diễn. | So sánh hai chính sách qua phần thưởng trung bình mỗi bước, không qua tổng chiết khấu của một tập hữu hạn. |
| **policy gradient theorem** (định lý policy gradient) | Viết gradient mục tiêu chính sách dưới dạng kỳ vọng của gradient log xác suất hành động nhân với đánh giá hành động phù hợp. | Với giá trị hành động $q_\pi$, dạng tổng quát là $\nabla J(\theta)=\mathbb{E}[q_\pi(S,A)\nabla_\theta\log\pi(A\mid S,\theta)]$. |
| **log-likelihood trick** (thủ thuật log-likelihood) | Dùng $\nabla_\theta\pi=\pi\nabla_\theta\log\pi$ để đưa đạo hàm xác suất vào dạng kỳ vọng dễ lấy mẫu. | Tính gradient log của xác suất hành động vừa chọn. |
| **baseline** (đường cơ sở) | Giá trị phụ thuộc trạng thái nhưng không phụ thuộc hành động, được trừ khỏi tín hiệu đánh giá để giảm phương sai mà không làm lệch kỳ vọng gradient. | Dùng giá trị trạng thái làm mốc, tạo lợi thế thay vì dùng giá trị hành động tuyệt đối. |
| **REINFORCE** (thuật toán REINFORCE) | Phương pháp policy gradient Monte Carlo cập nhật chính sách bằng gradient log xác suất nhân với lợi tức quan sát được, thường sau quỹ đạo. | Hành động dẫn đến lợi tức cao được tăng xác suất tương đối. |
| **actor-critic** (tác tử–phê bình) | Kiến trúc gồm actor chọn hành động và critic ước lượng tín hiệu đánh giá để hướng dẫn actor. | Actor đổi xác suất theo TD error do critic cung cấp. |
| **differential value function** (hàm giá trị vi phân) | Giá trị trạng thái tương đối so với mức phần thưởng trung bình dài hạn trong bài toán tiếp diễn. | Trạng thái có giá trị vi phân dương được kỳ vọng tốt hơn mức nền trung bình. |
| **TD error** (sai số TD) | Sai số giữa mục tiêu TD và ước lượng hiện tại; với phần thưởng trung bình, $\delta_t=R_{t+1}-\bar r+\hat v(S_{t+1},w)-\hat v(S_t,w)$. | Nếu phần thưởng và giá trị trạng thái kế tiếp vượt dự đoán, $\delta_t$ dương. |
| **tile coding** (mã hóa lát) | Cách tạo đặc trưng bằng nhiều lưới chồng lệch nhau để biểu diễn trạng thái hoặc cặp trạng thái–hành động. | Các lát đang phủ lên trạng thái kích hoạt đặc trưng $x(s)$ tương ứng. |
| **Gaussian policy** (chính sách Gauss) | Chính sách liên tục lấy mẫu hành động từ phân phối chuẩn có trung bình và độ lệch chuẩn được tham số hóa. | $A\sim\mathcal{N}(\mu_\theta(s),\sigma_\theta(s)^2)$. |
| **exploration** (khám phá) | Thử nhiều hành động để thu thập thông tin, thay vì luôn chọn hành động hiện được đánh giá cao nhất. | Độ lệch chuẩn của chính sách Gauss rộng hơn tạo độ phân tán hành động lớn hơn. |

Trong actor-critic tuyến tính, critic có thể dùng $\hat v(s,w)=w^\top x(s)$ và cập nhật $w\leftarrow w+\alpha_w\delta x(s)$. Actor cập nhật theo $\theta\leftarrow\theta+\alpha_\theta\delta\nabla_\theta\log\pi(a\mid s,\theta)$. $w$ là trọng số hàm giá trị, $\theta$ là tham số chính sách, $x(s)$ là vector đặc trưng và $\bar r$ là ước lượng phần thưởng trung bình $r(\pi)$.

## 6. Ví dụ minh họa

**Câu 8** dễ nhầm dấu của TD error. Hãy viết sai số thành phần thưởng trừ mức trung bình, cộng giá trị trạng thái kế tiếp, rồi trừ giá trị hiện tại. Nếu $\delta_t$ dương, kết quả quan sát tốt hơn mục tiêu dự đoán và actor thường tăng xu hướng với hành động đó. Phương án nói chỉ so sánh phần thưởng với 0 bỏ qua cả mức nền $\bar r$ lẫn chênh lệch giá trị trạng thái.

**Câu 9** kiểm tra vai trò baseline. Baseline phụ thuộc trạng thái nhưng không phụ thuộc hành động; vì vậy các hành động tại cùng trạng thái được dịch tín hiệu theo cùng một mốc. Nó có thể giảm độ dao động của mẫu gradient mà không đổi kỳ vọng gradient. Không nên chọn đáp án nói baseline làm thay đổi chính sách tối ưu hoặc bắt buộc phải bằng 0.

**Câu 11** yêu cầu tính tay một bước. Từ $\delta=R-\bar r+\hat v(s')-\hat v(s)$, thay các số đã cho, được $\delta=1-0.5+0.2-0.1=0.6$. Đây là tín hiệu dương. Khi đạo hàm log xác suất hành động theo một thành phần tham số cũng dương, bước actor với tốc độ học dương làm thành phần ấy tăng; nếu đạo hàm âm thì chiều thay đổi đảo lại. Không thể kết luận chiều cập nhật chỉ từ dấu TD error nếu chưa biết dấu của gradient log.

## 7. Những lỗi thường gặp

- **Giá trị hành động và chính sách:** ước lượng $q(s,a)$ rồi chọn hành động tốt nhất khác với trực tiếp điều chỉnh $\pi(a\mid s,\theta)$. Policy gradient vẫn có thể dùng critic, nhưng mục tiêu cập nhật actor là chính sách.
- **Xác suất và độ ưa thích:** softmax biến độ ưa thích thành phân phối xác suất. Độ ưa thích không phải xác suất, và tăng một độ ưa thích có thể ảnh hưởng xác suất tương đối của các hành động khác.
- **REINFORCE và actor-critic:** REINFORCE thường dùng lợi tức Monte Carlo sau quỹ đạo; actor-critic dùng critic và tín hiệu TD để cập nhật thường xuyên hơn. Cả hai đều có thể dựa trên gradient log chính sách.
- **Baseline và tín hiệu hành động:** baseline hợp lệ không phụ thuộc hành động khi đã biết trạng thái. Trừ baseline giảm phương sai; nó không phải phần thưởng mới.
- **Phần thưởng trung bình và tổng chiết khấu:** trong bài toán tiếp diễn, $\bar r$ đặt mức tham chiếu cho mỗi bước. Bỏ nó khỏi TD error sẽ làm sai mục tiêu vi phân.
- **Gauss và softmax:** softmax phù hợp với tập hành động rời rạc; Gauss sinh hành động liên tục. Độ lệch chuẩn điều chỉnh mức khám phá, còn trung bình xác định vị trí phân phối.

## 8. Câu hỏi ôn tập

### Câu 1

Vì sao học trực tiếp chính sách có lợi khi không gian hành động rất lớn hoặc liên tục?

A. Có thể biểu diễn trực tiếp phân phối hành động mà không cần liệt kê và so sánh mọi giá trị hành động.  
B. Luôn bảo đảm tìm được chính sách tối ưu chỉ sau một quỹ đạo.  
C. Loại bỏ nhu cầu lấy mẫu hành động trong khi huấn luyện.  
D. Biến mọi bài toán liên tục thành bài toán có đúng hai hành động.  

**Đáp án:** A. **Giải thích:** Chính sách tham số hóa có thể sinh hành động trong không gian lớn hoặc liên tục. Các lựa chọn B, C, D là khẳng định không được bảo đảm hoặc sai.

### Câu 2

Trong chính sách softmax, điều gì được đưa vào hàm mũ trước khi chuẩn hóa thành xác suất?

A. Phần thưởng trung bình của toàn bộ quá khứ.  
B. Độ ưa thích của hành động trong trạng thái hiện tại.  
C. Chỉ số thứ tự của hành động trong danh sách.  
D. Sai số TD của trạng thái kế tiếp, không cần mô hình chính sách.  

**Đáp án:** B. **Giải thích:** Softmax chuẩn hóa hàm mũ của độ ưa thích thành xác suất. TD error có thể hướng dẫn cập nhật actor nhưng không thay thế định nghĩa này.

### Câu 3

Đúng hay sai: baseline chỉ phụ thuộc trạng thái có thể giảm phương sai của ước lượng policy gradient mà không làm lệch kỳ vọng gradient.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Vì baseline không phụ thuộc hành động, kỳ vọng của phần gradient log nhân baseline bằng 0 dưới chính sách; việc trừ nó có thể giảm phương sai.

### Câu 4

Điều nào mô tả đúng thủ thuật log-likelihood?

A. Thay xác suất hành động bằng phần thưởng trung bình trong mọi công thức.  
B. Lấy log của phần thưởng để tránh cần đạo hàm.  
C. Dùng $\nabla_\theta\pi=\pi\nabla_\theta\log\pi$ để biểu diễn đạo hàm xác suất qua gradient log.  
D. Cố định chính sách để critic có thể học nhanh hơn.  

**Đáp án:** C. **Giải thích:** Đẳng thức này chuyển đạo hàm mật độ/xác suất thành dạng thuận tiện cho ước lượng kỳ vọng theo mẫu. Những đáp án khác không phải thủ thuật log-likelihood.

### Câu 5

Chọn tất cả phát biểu đúng về REINFORCE và actor-critic (chọn nhiều).

A. REINFORCE thường dùng lợi tức Monte Carlo làm tín hiệu cập nhật chính sách.  
B. Actor-critic không có thành phần chính sách.  
C. Critic trong actor-critic có thể cung cấp TD error cho actor.  
D. Hai cách đều không cần đạo hàm log chính sách.  

**Đáp án:** A, C. **Giải thích:** REINFORCE dùng lợi tức lấy từ quỹ đạo; actor-critic dùng critic tạo tín hiệu như TD error. Actor vẫn là chính sách, và policy gradient thường dùng gradient log.

### Câu 6

Giả sử một robot chọn một trong các hướng rời rạc và cần giữ xác suất cho nhiều hướng để khám phá. Biểu diễn nào phù hợp trực tiếp?

A. Chính sách Gauss một chiều chỉ có trung bình cố định.  
B. Một giá trị trạng thái duy nhất không gắn với hành động.  
C. Một chính sách tất định luôn chọn hành động đầu tiên.  
D. Chính sách softmax trên độ ưa thích của các hướng.  

**Đáp án:** D. **Giải thích:** Softmax tạo phân phối xác suất trên tập hành động rời rạc. Các phương án còn lại không biểu diễn trực tiếp phân phối lựa chọn mong muốn.

### Câu 7

Đúng hay sai: trong chính sách Gauss, tăng độ lệch chuẩn thường làm phân phối hành động rộng hơn và tăng mức khám phá.

A. Sai  
B. Đúng  

**Đáp án:** B. **Giải thích:** Độ lệch chuẩn lớn làm các mẫu có thể xa trung bình hơn. Đây là xu hướng phân phối, không phải bảo đảm mọi hành động đều khác nhau.

### Câu 8

Với bài toán phần thưởng trung bình, biểu thức nào là TD error phù hợp cho critic vi phân?

A. $\delta_t=R_{t+1}+\bar r+\hat v(S_t,w)-\hat v(S_{t+1},w)$  
B. $\delta_t=R_{t+1}-\bar r+\hat v(S_{t+1},w)-\hat v(S_t,w)$  
C. $\delta_t=\bar r-R_{t+1}+\hat v(S_t,w)$  
D. $\delta_t=R_{t+1}-\hat v(S_t,w)$  

**Đáp án:** B. **Giải thích:** Mục tiêu TD vi phân cộng phần thưởng sau khi trừ mức trung bình rồi cộng giá trị kế tiếp, trừ giá trị hiện tại. Các lựa chọn khác sai dấu hoặc bỏ thành phần.

### Câu 9

Baseline nào có thể được trừ khỏi tín hiệu policy gradient mà vẫn giữ kỳ vọng gradient không đổi?

A. Một đại lượng phụ thuộc trạng thái nhưng không phụ thuộc hành động.  
B. Một đại lượng phụ thuộc trực tiếp vào hành động được lấy mẫu.  
C. Xác suất của hành động khác trong trạng thái kế tiếp.  
D. Tốc độ học của critic thay cho đánh giá trạng thái.  

**Đáp án:** A. **Giải thích:** Điều kiện quan trọng là baseline không phụ thuộc hành động khi đã biết trạng thái. Baseline phụ thuộc hành động nói chung có thể làm thay đổi kỳ vọng gradient.

### Câu 10

Giả sử tác nhân dùng tile coding với đặc trưng $x(s)$ và critic tuyến tính $\hat v(s,w)=w^\top x(s)$. Vai trò chính của $x(s)$ là gì?

A. Chứa toàn bộ quỹ đạo tương lai dưới dạng phần thưởng đã biết.  
B. Biến TD error thành xác suất hành động mà không cần actor.  
C. Biểu diễn trạng thái bằng các đặc trưng kích hoạt để critic cập nhật trọng số.  
D. Đảm bảo mọi trạng thái có cùng giá trị ước lượng.  

**Đáp án:** C. **Giải thích:** Tile coding tạo biểu diễn đặc trưng cho trạng thái; critic dùng vector này để cập nhật $w$. Nó không mã hóa quỹ đạo tương lai hay ép giá trị bằng nhau.

### Câu 11

Tính tay TD error nếu $R_{t+1}=1$, $\bar r=0.5$, $\hat v(S_{t+1},w)=0.2$ và $\hat v(S_t,w)=0.1$.

A. $-0.4$  
B. $0.4$  
C. $0.5$  
D. $0.6$  

**Đáp án:** D. **Giải thích:** Thay vào công thức được $1-0.5+0.2-0.1=0.6$.

### Câu 12

Đúng hay sai: nếu TD error dương thì mọi thành phần của tham số chính sách chắc chắn tăng.

A. Sai  
B. Đúng  

**Đáp án:** A. **Giải thích:** Actor nhân TD error với gradient log xác suất. Chiều từng thành phần còn phụ thuộc dấu của thành phần gradient log và tốc độ học.

### Câu 13

Nêu vai trò của actor và critic trong actor-critic bằng một hoặc hai câu.

**Đáp án:** Actor biểu diễn và cập nhật chính sách để chọn hành động. Critic ước lượng giá trị hoặc tín hiệu đánh giá, chẳng hạn TD error, để hướng dẫn actor.

### Câu 14

Vì sao chính sách Gauss phù hợp với điều khiển liên tục, và hai đại lượng nào thường được tham số hóa?

**Đáp án:** Chính sách Gauss sinh trực tiếp mẫu hành động liên tục. Hai đại lượng thường được tham số hóa là trung bình và độ lệch chuẩn của phân phối.

## 9. Tóm tắt kiến thức

- Policy gradient tối ưu trực tiếp phân phối hành động, hữu ích khi không gian hành động lớn hoặc liên tục.
- Softmax biến độ ưa thích thành xác suất cho hành động rời rạc; Gauss dùng trung bình và độ lệch chuẩn cho hành động liên tục.
- Thủ thuật log-likelihood đưa đạo hàm xác suất về gradient log chính sách có thể ước lượng bằng mẫu.
- Baseline phụ thuộc trạng thái có thể giảm phương sai mà không làm lệch kỳ vọng gradient.
- REINFORCE dùng lợi tức Monte Carlo; actor-critic dùng critic và có thể cập nhật qua TD error.
- Với phần thưởng trung bình, TD error trừ $\bar r$ và so sánh giá trị trạng thái kế tiếp với hiện tại.
- Tile coding tạo đặc trưng $x(s)$; critic cập nhật $w$, còn actor cập nhật $\theta$.

## 10. Bài học tiếp theo

Tiếp tục với [Biến bài toán thực tế thành MDP](../05-du-an-he-thong-rl/01-bien-bai-toan-thuc-te-thanh-mdp.md) để bắt đầu xác định trạng thái, hành động và phần thưởng cho một dự án học tăng cường.
