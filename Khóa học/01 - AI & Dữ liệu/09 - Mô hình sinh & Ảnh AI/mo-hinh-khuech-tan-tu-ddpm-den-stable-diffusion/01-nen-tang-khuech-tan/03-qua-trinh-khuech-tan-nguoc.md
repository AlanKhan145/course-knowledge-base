---
id: "diff--03"
title: "Quá trình khuếch tán ngược"
description: "Giải thích cách DDPM học phân phối chuyển tiếp ngược và vận dụng quy trình lấy mẫu từ nhiễu về dữ liệu."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "ddpm", "khuech-tan-nguoc"]
objectives:
  - "Giải thích vì sao quá trình ngược cần được mô hình hóa bằng mạng nơ-ron."
  - "Mô tả phân phối Gaussian của một bước khôi phục và các đại lượng cần ước lượng."
  - "So sánh dự đoán trung bình, nhiễu và dữ liệu gốc trong tham số hóa mô hình."
  - "Vận dụng quy trình huấn luyện và lấy mẫu để mô tả cách DDPM sinh dữ liệu."
prerequisites:
  - "Quá trình khuếch tán tiến"
assessment: true
---

# Quá trình khuếch tán ngược

> [!SUMMARY] Tóm tắt nhanh
> Quá trình ngược biến nhiễu thành dữ liệu bằng cách lặp lại các bước khôi phục có điều kiện. Bài này giải thích vì sao từng bước phải được học, cách DDPM tham số hóa bước đó và vì sao lấy mẫu thường tốn nhiều lượt tính toán.

## 1. Tổng quan

Ở [Quá trình khuếch tán tiến](./02-qua-trinh-khuech-tan-tien.md), dữ liệu sạch được thêm nhiễu theo một quy luật đã biết. Nếu đi đủ xa, trạng thái cuối gần với nhiễu Gaussian. Để sinh dữ liệu mới, mô hình bắt đầu từ nhiễu đó rồi lần lượt khôi phục cấu trúc. Đây là quá trình khuếch tán ngược: mạng nơ-ron học cách ước lượng bước đi từ trạng thái nhiễu hiện tại về trạng thái ít nhiễu hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao quá trình ngược cần được mô hình hóa bằng mạng nơ-ron.
- [ ] Mô tả phân phối Gaussian của một bước khôi phục và các đại lượng cần ước lượng.
- [ ] So sánh dự đoán trung bình, nhiễu và dữ liệu gốc trong tham số hóa mô hình.
- [ ] Vận dụng quy trình huấn luyện và lấy mẫu để mô tả cách DDPM sinh dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ ký hiệu $x_0$ là dữ liệu ban đầu, $x_t$ là trạng thái sau $t$ bước thêm nhiễu, và $T$ là số bước của chuỗi. Khuếch tán tiến có quy luật xác suất đã định, thường dùng các hệ số $\beta_t$ để quy định lượng nhiễu được thêm vào. Bài trước trình bày cách tạo một trạng thái nhiễu từ dữ liệu gốc mà không cần mô phỏng từng bước.

## 4. Thử đoán trước

1. Vì sao biết cách thêm nhiễu không đồng nghĩa với biết cách gỡ nhiễu?
2. Nếu mạng dự đoán được nhiễu trong $x_t$, ta có thể dùng dự đoán đó để làm gì?
3. Vì sao sinh một mẫu có thể cần chạy mạng nhiều lần?

## 5. Kiến thức cốt lõi

### 5.1. Từ nhiễu về dữ liệu

**Reverse process** (quá trình ngược) là quá trình học cách khôi phục dữ liệu ban đầu từ nhiễu. Trong chiều tiến, ta biết chính xác phép biến đổi được áp dụng. Nhưng khi chỉ nhìn $x_t$, nhiều dữ liệu ban đầu khác nhau có thể phù hợp với trạng thái đó. Vì vậy không thể đảo ngược chính xác chỉ bằng cách thay dấu phép cộng nhiễu; cần mô hình ước lượng bước khôi phục có khả năng xảy ra.

Ký hiệu một bước ngược là $p_\theta(x_{t-1}\mid x_t)$. Mô hình nhận trạng thái $x_t$ và chỉ số thời gian $t$, sau đó mô tả phân phối của trạng thái kế tiếp ít nhiễu hơn. Lặp từ $t=T$ xuống $1$ sẽ đưa nhiễu ban đầu về một mẫu $x_0$.

### 5.2. Mỗi bước là một phân phối

Trong DDPM, bước khôi phục thường được mô hình hóa bằng phân phối Gaussian:

$$p_\theta(x_{t-1}\mid x_t)=\mathcal{N}(x_{t-1};\mu_\theta(x_t,t),\Sigma_\theta(x_t,t)).$$

Ở đây, $\mu_\theta$ là trung bình dự đoán và $\Sigma_\theta$ là ma trận hiệp phương sai, mô tả mức độ bất định hoặc độ phân tán. Có thể xem trung bình như hướng khôi phục trung tâm, còn hiệp phương sai quyết định lượng ngẫu nhiên được lấy mẫu quanh hướng đó. Mục tiêu tổng quát là học cách khôi phục dữ liệu từ nhiễu thông qua mô hình học sâu.

Trong nhiều cấu hình DDPM, lịch phương sai của quá trình tiến được cố định. Khi đó phân phối tiến $q$ không có tham số học được; phần tổn thất chỉ phụ thuộc vào quá trình tiến trở thành hằng số trong huấn luyện và có thể bỏ qua khi tối ưu. Điều này giúp tập trung vào việc khớp các bước ngược.

### 5.3. Vì sao cần ước lượng

Quá trình tiến có phân phối có điều kiện $q(x_t\mid x_{t-1})$ được đặt trước, nên có thể tính hoặc lấy mẫu trực tiếp. Phân phối ngược $q(x_{t-1}\mid x_t)$ lại phụ thuộc vào cấu trúc dữ liệu và thường không biết trước. Mạng nơ-ron xấp xỉ phân phối này bằng $p_\theta$.

```mermaid
flowchart LR
A["Nhiễu xT"] --> B["Mạng nhận xt và t"]
B --> C["Ước lượng bước ngược"]
C --> D["Lấy mẫu xt trừ 1"]
D --> E["Lặp đến x0"]
```

Mạng có thể được viết gọn là $f_\theta(x_t,t)$. Tham số $\theta$ được cập nhật bằng gradient descent để dự đoán mục tiêu huấn luyện. Ở cách nhìn đầy đủ, mô hình có thể dự đoán trung bình và phương sai. Trong thực hành DDPM phổ biến, phương sai có thể được cố định theo lịch đã chọn, còn mạng tập trung dự đoán nhiễu để xác định trung bình.

### 5.4. Tham số hóa bằng nhiễu

Đặt $\alpha_t=1-\beta_t$ và $\bar\alpha_t=\prod_{s=1}^{t}\alpha_s$. Trạng thái ở bước $t$ có thể lấy trực tiếp từ dữ liệu sạch:

$$x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\,\epsilon,\qquad \epsilon\sim\mathcal{N}(0,I).$$

Mạng $\epsilon_\theta(x_t,t)$ được huấn luyện để dự đoán phần nhiễu $\epsilon$. Từ dự đoán đó, trung bình của bước ngược được viết theo dạng chuẩn:

$$\mu_\theta(x_t,t)=\frac{1}{\sqrt{\alpha_t}}\left(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta(x_t,t)\right).$$

Cách tham số hóa này thuận tiện vì khi huấn luyện, ta tự tạo được $x_t$ và biết chính xác nhiễu đã trộn vào. Một cách khác là yêu cầu mạng dự đoán trung bình hậu nghiệm của quá trình tiến, ký hiệu $\tilde\mu_t(x_t,x_0)$. Cũng có thể dự đoán trực tiếp $x_0$, nhưng nghiên cứu DDPM ghi nhận lựa chọn này cho chất lượng mẫu kém hơn trong giai đoạn đầu thí nghiệm của họ. Dự đoán nhiễu và dự đoán trung bình đều là cách biểu diễn khác nhau cho cùng phân phối ngược; không nên hiểu chúng là hai quá trình sinh hoàn toàn khác nhau.

## 6. Giải thích chi tiết

### 6.1. Phương sai của bước ngược

Ngay cả khi trung bình đã được xác định, lấy mẫu vẫn cần quyết định mức nhiễu ngẫu nhiên. Trong DDPM, hai lựa chọn cố định được khảo sát là $\sigma_t^2=\beta_t$ và $\sigma_t^2=\tilde\beta_t$, với

$$\tilde\beta_t=\frac{1-\bar\alpha_{t-1}}{1-\bar\alpha_t}\beta_t.$$

Hai lựa chọn cho kết quả thực nghiệm tương tự trong nghiên cứu DDPM. Lựa chọn thứ nhất là tối ưu khi dữ liệu $x_0$ có phân phối chuẩn $\mathcal{N}(0,I)$; lựa chọn thứ hai tối ưu khi $x_0$ được cố định tất định tại một điểm. Đây là hai trường hợp biên liên quan đến cận trên và cận dưới của entropy quá trình ngược khi dữ liệu có phương sai đơn vị theo từng tọa độ. Kết luận thực nghiệm phụ thuộc dữ liệu và thiết kế; không nên biến nó thành quy tắc rằng mọi cấu hình đều tương đương.

### 6.2. Huấn luyện và lấy mẫu

Trong huấn luyện, ta lấy mẫu dữ liệu $x_0$, chọn ngẫu nhiên một thời điểm $t$ trong $\{1,\ldots,T\}$, lấy nhiễu Gaussian $\epsilon$, tạo $x_t$ bằng công thức đóng, rồi cập nhật tham số để giảm sai số dự đoán nhiễu. Nhờ công thức đóng, một lượt huấn luyện không phải chạy toàn bộ quá trình tiến từ đầu đến $t$.

Khi lấy mẫu, bắt đầu bằng $x_T\sim\mathcal{N}(0,I)$. Với mỗi $t$ từ $T$ về $1$, mạng ước lượng nhiễu, công thức trung bình xác định hướng đi, rồi lấy mẫu $x_{t-1}$. Ở bước cuối, đặt nhiễu ngẫu nhiên bổ sung bằng không để trả về $x_0$. Vì mạng thường được gọi ở từng bước nên lấy mẫu có thể chậm và tốn tài nguyên.

### 6.3. Liên hệ với khử nhiễu và score

Mục tiêu dự đoán nhiễu có dạng gần với **denoising score matching** (khớp điểm số khử nhiễu): mô hình học tín hiệu cho biết cách đi từ mẫu nhiễu về vùng có dữ liệu. Với tham số hóa dự đoán nhiễu, một thành phần của cận biến phân trở thành sai số bình phương có trọng số theo mức nhiễu. Vì thế mục tiêu này vừa có thể được nhìn như một mục tiêu suy luận biến phân, vừa gợi nhớ đến việc khử nhiễu ở nhiều thang nhiễu.

Công thức lấy mẫu cũng tương tự **Langevin dynamics** (động lực học Langevin): một hướng đi do mô hình học được kết hợp với nhiễu ngẫu nhiên. Đây là sự tương tự về hình thức và trực giác, không có nghĩa DDPM chỉ là một thuật toán Langevin hoặc dùng cùng một quy trình huấn luyện.

> [!TIP] Nhớ theo chiều
> Ở mỗi bước, mạng nhìn trạng thái nhiễu hiện tại và thời điểm, dự đoán phần cần loại bỏ, rồi quy tắc lấy mẫu tạo trạng thái trước đó. Chỉ số thời gian quan trọng vì cùng một mức nhiễu dự đoán có ý nghĩa khác nhau ở các giai đoạn.

> [!WARNING] Nhiều lần chạy
> Mô hình thường phải thực hiện $T$ bước lặp để sinh dữ liệu. Chất lượng cao và việc tránh **mode collapse** (sụp đổ chế độ, khi mô hình chỉ sinh một số ít kiểu mẫu) là ưu điểm thường được nhắc đến so với GAN, nhưng chi phí tính toán nhiều lượt là một nhược điểm rõ rệt.

> [!NOTE] Phạm vi dự đoán
> Mạng có thể được thiết kế để dự đoán trung bình, nhiễu hoặc dữ liệu gốc. Đây là các tham số hóa có quan hệ toán học với nhau; lựa chọn nào phù hợp còn phụ thuộc mục tiêu tối ưu và thiết kế mô hình.

## 7. Ví dụ minh họa

Giả sử một ảnh nhỏ đã được làm nhiễu và ta đang ở trạng thái $x_t$. Ta muốn tính bước tiếp theo $x_{t-1}$.

1. Mạng nhận cả $x_t$ lẫn chỉ số $t$. Lý do: mức nhiễu thay đổi theo thời gian.
2. Mạng dự đoán $\epsilon_\theta(x_t,t)$, tức phần nhiễu ước lượng đang có trong trạng thái. Nó không cần đoán toàn bộ ảnh sạch ngay trong một lần.
3. Ta thay dự đoán vào công thức $\mu_\theta$. Phép này trừ phần nhiễu đã ước lượng và điều chỉnh theo $\alpha_t,\beta_t,\bar\alpha_t$.
4. Nếu $t>1$, lấy một nhiễu Gaussian mới $z$ và cộng thành phần $\sigma_t z$ theo phương sai đã chọn. Nhiễu này giữ cho quá trình là lấy mẫu từ phân phối, thay vì luôn đi theo một đường duy nhất.
5. Lặp lại cho thời điểm nhỏ hơn. Khi đến bước cuối, không thêm nhiễu mới và thu được mẫu $x_0$.

Với số minh họa tính tay, giả sử $x_t=0.8$, hệ số trước ngoặc là $1$, và phần nhiễu được trừ là $0.3$. Trung bình bước ngược là $0.8-0.3=0.5$. Con số này chỉ minh họa phép tính; một mô hình thật thường xử lý tensor nhiều chiều và hệ số được tính từ lịch nhiễu.

## 8. Thực hành

**Đề bài:** Mô tả bằng lời cách DDPM tạo một mẫu khi mạng được huấn luyện dự đoán nhiễu. Nêu rõ trạng thái khởi đầu, đầu vào mạng, vai trò của phương sai và điều gì xảy ra ở bước cuối.

- [ ] Viết chuỗi lấy mẫu theo thứ tự từ $x_T$ đến $x_0$.
- [ ] Giải thích vì sao mạng nhận cả $x_t$ và $t$.
- [ ] Phân biệt trung bình dự đoán với nhiễu ngẫu nhiên được thêm khi lấy mẫu.
- [ ] Nêu một đánh đổi của quá trình lấy mẫu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bắt đầu bằng cách lấy $x_T$ từ Gaussian chuẩn. Ở mỗi thời điểm, mạng nhận $x_t,t$ và dự đoán nhiễu; công thức từ dự đoán đó cho trung bình của $p_\theta(x_{t-1}\mid x_t)$. Ta lấy mẫu quanh trung bình theo phương sai đã chọn, lặp cho đến $t=1$, và đặt nhiễu bổ sung bằng không ở bước cuối để trả về $x_0$. Cách này có thể tạo mẫu chất lượng cao nhưng thường cần nhiều lượt gọi mạng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm quá trình tiến với quá trình ngược** — chiều tiến thêm nhiễu theo quy luật đặt trước; chiều ngược dùng mô hình học để khôi phục từng bước.
- **Nhầm trung bình với một trạng thái chắc chắn** — trung bình là tâm của phân phối bước ngược; việc lấy mẫu còn có thể thêm nhiễu theo hiệp phương sai.
- **Nhầm dự đoán nhiễu với dự đoán ảnh sạch** — mạng dự đoán nhiễu để suy ra bước khôi phục; nó không nhất thiết xuất trực tiếp ảnh cuối.
- **Nhầm sự tương tự Langevin với đồng nhất thuật toán** — công thức có dáng dấp tương tự, còn DDPM được xác định bởi mô hình xác suất và mục tiêu huấn luyện riêng.

## 10. Giải thích bằng lời của bạn

1. Vì sao quá trình ngược không thể được tính trực tiếp chỉ bằng cách đảo phép thêm nhiễu?
2. Hãy giải thích vai trò của $\mu_\theta$ và $\Sigma_\theta$ trong một bước.
3. Vì sao dự đoán nhiễu có thể giúp xác định trung bình bước ngược?
4. Đánh đổi nào khiến việc sinh mẫu DDPM vừa hấp dẫn vừa tốn tài nguyên?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao quá trình ngược trong mô hình khuếch tán cần được học bằng mô hình?

A. Vì quy luật thêm nhiễu ở chiều tiến không được xác định trước.  
B. Vì từ trạng thái nhiễu không biết duy nhất dữ liệu nào đã tạo ra nó.  
C. Vì dữ liệu sạch luôn là một mẫu Gaussian chuẩn.  
D. Vì mạng phải thay đổi số bước $T$ trong mỗi lượt lấy mẫu.  

**Đáp án:** B. **Giải thích:** Nhiều trạng thái dữ liệu có thể dẫn đến vùng nhiễu tương tự, nên phân phối ngược không biết trực tiếp. Quy luật tiến có thể được đặt trước; dữ liệu không nhất thiết là Gaussian và $T$ không cần thay đổi mỗi lượt.

### Câu 2

Trong mô hình Gaussian $p_\theta(x_{t-1}\mid x_t)$, ý nghĩa phù hợp nhất của $\Sigma_\theta$ là gì?

A. Hiệp phương sai mô tả độ phân tán quanh trung bình của bước ngược.  
B. Số bước còn lại trước khi quá trình tiến bắt đầu.  
C. Ảnh sạch được mạng dự đoán ở mọi thời điểm.  
D. Hệ số quyết định dữ liệu huấn luyện thuộc lớp nào.  

**Đáp án:** A. **Giải thích:** Hiệp phương sai mô tả độ phân tán của phân phối chuyển tiếp. Nó không phải bộ đếm bước, ảnh sạch hay nhãn lớp.

### Câu 3

Trong tham số hóa dự đoán nhiễu của DDPM, mạng thường nhận gì và dự đoán gì?

A. Nhận $x_0$ và dự đoán lịch $\beta_t$.  
B. Nhận $x_t,t$ và dự đoán nhiễu $\epsilon$.  
C. Nhận nhiễu ban đầu và dự đoán số lớp.  
D. Nhận $x_{t-1}$ và dự đoán $x_T$.  

**Đáp án:** B. **Giải thích:** Mạng dùng trạng thái hiện tại và thời điểm để ước lượng nhiễu trong trạng thái đó. Lịch nhiễu thường được định trước trong cấu hình đang xét.

### Câu 4

Điều nào sau đây mô tả đúng quy trình huấn luyện dự đoán nhiễu? (chọn nhiều)

A. Lấy dữ liệu sạch, chọn thời điểm, tạo nhiễu và tạo $x_t$.  
B. Dùng gradient descent để giảm sai số giữa nhiễu thật và nhiễu dự đoán.  
C. Mỗi lượt huấn luyện bắt buộc phải lấy mẫu toàn bộ từ $x_T$ đến $x_0$.  
D. Dùng công thức đóng để tạo trạng thái nhiễu tại thời điểm đã chọn.  

**Đáp án:** A, B, D. **Giải thích:** Huấn luyện chọn một thời điểm và tạo trạng thái trực tiếp, rồi cập nhật tham số theo sai số dự đoán. Chạy toàn chuỗi từ $x_T$ đến $x_0$ thuộc quy trình lấy mẫu, không bắt buộc trong mỗi lượt huấn luyện.

### Câu 5

Đúng hay sai: Khi lấy mẫu DDPM, ta thường bắt đầu từ nhiễu Gaussian rồi lặp bước ngược cho đến khi thu được dữ liệu ở $x_0$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Quy trình lấy mẫu khởi đầu ở $x_T$ gần Gaussian chuẩn, sau đó lần lượt tạo $x_{t-1}$ cho đến $x_0$.

### Câu 6

Vì sao dự đoán nhiễu có thể được dùng để tính trung bình của bước ngược?

A. Vì nhiễu dự đoán thay thế luôn toàn bộ lịch phương sai.  
B. Vì công thức của trung bình liên hệ $x_t$ với phần nhiễu đã ước lượng.  
C. Vì dự đoán nhiễu chứng minh $x_t$ là dữ liệu sạch.  
D. Vì mọi bước ngược đều có trung bình bằng không.  

**Đáp án:** B. **Giải thích:** Với lịch $\alpha_t,\bar\alpha_t$, công thức chuẩn dùng $x_t$ và nhiễu dự đoán để xác định trung bình. Phương sai là thành phần riêng; trung bình không mặc định bằng không.

### Câu 7

Nêu hai cách tham số hóa bước ngược được đề cập trong mô hình DDPM và giải thích ngắn gọn mối liên hệ giữa chúng.  
**Đáp án:** Mạng có thể dự đoán trung bình hậu nghiệm của bước ngược hoặc dự đoán nhiễu rồi dùng công thức để suy ra trung bình. Đây là các cách biểu diễn khác nhau của phân phối chuyển tiếp ngược.

### Câu 8

Nêu một ưu điểm và một nhược điểm thường được gắn với mô hình khuếch tán khi so sánh với GAN.  
**Đáp án:** Mô hình khuếch tán có thể sinh dữ liệu chất lượng cao và tránh vấn đề sụp đổ chế độ thường gặp ở GAN. Đổi lại, quá trình sinh thường chậm và tốn tài nguyên vì cần nhiều lần chạy mạng.

## 12. Tóm tắt kiến thức

- Quá trình ngược học cách khôi phục dữ liệu bằng các bước có điều kiện $p_\theta(x_{t-1}\mid x_t)$.
- Một bước thường được mô hình hóa bằng Gaussian với trung bình và hiệp phương sai.
- DDPM có thể huấn luyện mạng dự đoán nhiễu, rồi dùng dự đoán để tính trung bình bước ngược.
- Huấn luyện có thể tạo trực tiếp $x_t$ tại thời điểm chọn; lấy mẫu thì lặp từ nhiễu Gaussian về $x_0$.
- Mục tiêu dự đoán nhiễu liên hệ với khử nhiễu nhiều mức và có hình thức gợi nhớ đến động lực học Langevin.
- Chất lượng mẫu và khả năng tránh sụp đổ chế độ đi kèm chi phí nhiều lượt tính toán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Mô hình khuếch tán: từ DDPM đến Stable Diffusion
- Denoising Diffusion Probabilistic Models
- Denoising Score Matching

## 14. Bài học tiếp theo

Tiếp tục với [Huấn luyện mô hình: hàm mất mát đơn giản hóa](./04-huan-luyen-mo-hinh-ham-mat-mat-don-gian-hoa.md) để xem cách mục tiêu dự đoán nhiễu trở thành hàm mất mát dễ tối ưu.
