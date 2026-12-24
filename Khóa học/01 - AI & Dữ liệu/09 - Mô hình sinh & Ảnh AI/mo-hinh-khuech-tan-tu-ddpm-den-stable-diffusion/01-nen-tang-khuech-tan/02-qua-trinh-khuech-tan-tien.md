---
id: "diff--02"
title: "Quá trình khuếch tán tiến"
description: "Giải thích được cách DDPM thêm nhiễu Gaussian theo chuỗi Markov và tính trạng thái ở một bước bất kỳ bằng công thức đóng."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "forward-process", "ddpm"]
objectives:
  - "Giải thích mục tiêu và tính Markov của quá trình khuếch tán tiến."
  - "Diễn giải vai trò của beta_t, alpha_t và alpha_bar_t trong phân phối chuyển tiếp Gaussian."
  - "Tính phân phối của x_t khi biết x_0 bằng công thức đóng và phân biệt nó với một bước chuyển tiếp."
  - "Giải thích vì sao công thức đóng, lấy mẫu ngẫu nhiên và KL Gaussian hỗ trợ huấn luyện hiệu quả."
prerequisites:
  - "Mô hình khuếch tán hoạt động thế nào"
assessment: true
---

# Quá trình khuếch tán tiến
> [!SUMMARY] Tóm tắt nhanh
> Bài này mô tả cách biến dữ liệu huấn luyện thành nhiễu Gaussian qua nhiều bước nhỏ. Công thức đóng cho phép tạo trạng thái ở bước bất kỳ mà không phải chạy tuần tự từ đầu.

## 1. Tổng quan
Ở bài [Mô hình khuếch tán hoạt động thế nào](./01-mo-hinh-khuech-tan-hoat-dong-the-nao.md), ta đã thấy mô hình sinh học cách đảo quá trình làm hỏng dữ liệu. Bài này tập trung vào chiều tiến: từ mẫu thật đến nhiễu có cấu trúc xác suất đơn giản. Đây là quá trình được quy định trước trong DDPM, thường không cần mạng nơ-ron để thực hiện. Ta sẽ đi từ trực giác thêm nhiễu đến các phân phối Gaussian, rồi xem vì sao một công thức đóng giúp việc huấn luyện thuận tiện.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu và tính Markov của quá trình khuếch tán tiến.
- [ ] Diễn giải vai trò của beta_t, alpha_t và alpha_bar_t trong phân phối chuyển tiếp Gaussian.
- [ ] Tính phân phối của x_t khi biết x_0 bằng công thức đóng và phân biệt nó với một bước chuyển tiếp.
- [ ] Giải thích vì sao công thức đóng, lấy mẫu ngẫu nhiên và KL Gaussian hỗ trợ huấn luyện hiệu quả.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Mô hình khuếch tán hoạt động thế nào](./01-mo-hinh-khuech-tan-hoat-dong-the-nao.md) nếu cần ôn ý tưởng thêm nhiễu rồi học cách khử nhiễu. Hai ý cần nhớ: ảnh có thể xem như một vector nhiều chiều; phân phối xác suất mô tả những mẫu nào thường gặp và mức độ thường gặp của chúng. Gaussian chuẩn nhiều chiều có trung bình 0 và ma trận hiệp phương sai là ma trận đơn vị $I$.

## 4. Thử đoán trước
1. Nếu mỗi bước chỉ thêm một lượng nhiễu nhỏ, vì sao sau nhiều bước ảnh vẫn có thể mất gần hết thông tin?
2. Muốn lấy trạng thái ở bước $t$, có nhất thiết phải tạo lần lượt tất cả trạng thái trước đó không?
3. Khi $\beta_t$ lớn hơn, bước chuyển tiếp giữ lại nhiều hay ít tín hiệu từ trạng thái trước?

## 5. Kiến thức cốt lõi

### 5.1. Từ phân bố dữ liệu đến nhiễu chuẩn
Gọi $x_0$ là dữ liệu ban đầu và $q(x_0)$ là phân bố dữ liệu huấn luyện. Đây không chỉ là một ảnh cụ thể: nó biểu đạt những kiểu dữ liệu xuất hiện trong tập huấn luyện và tần suất tương đối của chúng. Mục tiêu của chiều tiến là làm biến đổi mẫu từ phân bố này thành một phân bố nhiễu chuẩn dễ mô tả, dễ tính mật độ xác suất và dễ lấy mẫu.

### 5.2. Một bước Gaussian
**Forward process** (quá trình khuếch tán tiến) thêm nhiễu Gaussian dần qua $T$ bước. Đặt $\beta_t$ là phương sai nhiễu được thêm ở bước $t$, $\alpha_t=1-\beta_t$, và $I$ là ma trận đơn vị. Khi đó:

$$q(x_t\mid x_{t-1})=\mathcal{N}(x_t;\sqrt{\alpha_t}x_{t-1},\beta_t I).$$

Có thể lấy mẫu tương đương bằng $x_t=\sqrt{\alpha_t}x_{t-1}+\sqrt{\beta_t}\epsilon$, với $\epsilon\sim\mathcal{N}(0,I)$. Hệ số căn bậc hai rất quan trọng: tham số thứ nhất của Gaussian là trung bình, còn $\beta_t I$ là hiệp phương sai.

### 5.3. Tính Markov và lịch nhiễu
Quá trình là **Markov process** (quá trình Markov): phân phối của trạng thái kế tiếp chỉ cần trạng thái ngay trước đó, không cần giữ toàn bộ lịch sử. Tại mỗi bước áp dụng một **diffusion kernel** (hạt nhân khuếch tán), tức phân phối chuyển tiếp ở công thức trên. Dãy các mức $\beta_1,\ldots,\beta_T$ là lịch phương sai nhiễu. Nhiễu được thêm từng chút; khi tiến gần $T$, tín hiệu gốc thường bị lấn át.

```mermaid
flowchart LR
A["Dữ liệu x0"] --> B["Bước 1: thêm nhiễu"]
B --> C["Bước t: ít tín hiệu hơn"]
C --> D["Bước T: gần nhiễu chuẩn"]
```

### 5.4. Công thức đóng ở thời điểm bất kỳ
Đặt $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$. Khi kết hợp các bước Gaussian, ta có:

$$q(x_t\mid x_0)=\mathcal{N}(x_t;\sqrt{\bar{\alpha}_t}x_0,(1-\bar{\alpha}_t)I).$$

Do đó có thể lấy mẫu trực tiếp: $x_t=\sqrt{\bar{\alpha}_t}x_0+\sqrt{1-\bar{\alpha}_t}\epsilon$, với $\epsilon\sim\mathcal{N}(0,I)$. Công thức này gọi là biểu diễn đóng vì không phải mô phỏng lần lượt từng bước từ 1 đến $t$.

### 5.5. Vì sao Gaussian thuận tiện
Gaussian cho phép tính mật độ xác suất và lấy mẫu tương đối trực tiếp. Khi các phân phối cần so sánh đều là Gaussian, khoảng cách KL giữa chúng có thể tính bằng biểu thức đóng. Điều này giúp tránh ước lượng một số đại lượng bằng mẫu Monte Carlo có phương sai cao. Trong DDPM, biến ẩn $x_1,\ldots,x_T$ có cùng số chiều với dữ liệu $x_0$; chiều tiến $q(x_{1:T}\mid x_0)$ được cố định, còn mô hình học chiều ngược $p(x_{t-1}\mid x_t)$.

## 6. Giải thích chi tiết

### Tín hiệu còn lại và mức nhiễu
Từ công thức đóng, hệ số tín hiệu là $\sqrt{\bar{\alpha}_t}$; hệ số nhiễu là $\sqrt{1-\bar{\alpha}_t}$. Vì $\bar{\alpha}_t$ là tích các $\alpha_s$, nó thường giảm khi thêm nhiều bước. Bởi vậy phần ảnh gốc nhỏ dần còn phần nhiễu tăng dần. Câu “đến bước $T$ chỉ còn nhiễu thuần túy” là cách diễn đạt trực giác: trong cấu hình DDPM thích hợp, phân phối cuối gần Gaussian chuẩn và thông tin ảnh gần như không còn nhận ra. Không nên hiểu rằng mọi lịch nhiễu hữu hạn đều xóa chính xác tuyệt đối mọi dấu vết.

> [!TIP] Mẹo nhớ
> $\beta_t$ là lượng phương sai nhiễu ở một bước; $\alpha_t$ là phần hệ số giữ tín hiệu của bước đó; $\bar{\alpha}_t$ gộp phần giữ tín hiệu từ bước 1 đến $t$.

### Lấy mẫu và tối ưu
Nếu mỗi ví dụ huấn luyện phải chạy qua tất cả $T$ bước mới tạo được nhiễu ở một thời điểm, việc tạo dữ liệu huấn luyện sẽ tốn công. Công thức đóng cho phép chọn một thời điểm $t$ rồi lấy mẫu trực tiếp từ $q(x_t\mid x_0)$. Có thể chọn ngẫu nhiên các thời điểm và dùng stochastic gradient descent để tối ưu các hạng mục ngẫu nhiên của cận biến phân trên âm log-likelihood. Cách này giảm nhu cầu tính toàn bộ chuỗi cho mỗi ví dụ.

Trong bài báo DDPM, cận biến phân được phân rã thành các hạng $L_T$, $L_{t-1}$ và $L_0$: KL giữa phân phối cuối với prior, các KL giữa posterior tiến có điều kiện và chuyển tiếp ngược, cùng hạng tái tạo dữ liệu. Với $t>1$, posterior $q(x_{t-1}\mid x_t,x_0)$ là Gaussian có thể tính được. Vì thế phép so sánh KL Gaussian có thể tính chính xác thay vì dựa vào ước lượng Monte Carlo nhiễu cao. Đây là một dạng giảm phương sai, thường gọi là Rao–Blackwell hóa.

> [!NOTE] Mô hình học gì
> Chiều tiến được ấn định bởi lịch nhiễu; mạng nơ-ron được huấn luyện để ước lượng chiều ngược và khôi phục dữ liệu từ trạng thái nhiễu. Các tham số mạng được cập nhật bằng gradient descent. Bài này chưa đi sâu vào kiến trúc mạng hay hàm mất mát đơn giản hóa.

> [!WARNING] Đừng đảo vai trò
> Quá trình tiến không phải mạng đang “vẽ” ảnh. Nó phá hủy tín hiệu theo quy tắc đã chọn. Mạng học quá trình ngược để dự đoán cách khôi phục, nội dung sẽ được trình bày ở [Quá trình khuếch tán ngược](./03-qua-trinh-khuech-tan-nguoc.md).

Các cải tiến tính toán được nhắc đến trong tài liệu khóa học có thể hiểu như sau: công thức đóng loại bỏ vòng lặp tuần tự khi cần trạng thái ở một thời điểm; các phép toán vector và ma trận phù hợp với GPU; gộp các biến Gaussian độc lập thành một biến Gaussian tương đương giúp giảm thao tác lấy mẫu; và công thức tổng quát hỗ trợ lấy mẫu tại thời điểm tùy ý $t$. Đây là các cách tổ chức phép tính, không làm thay đổi mục tiêu toán học của chiều tiến.

## 7. Ví dụ minh họa
Giả sử một ảnh xám đơn giản có một điểm ảnh giá trị $x_0=2$. Ta minh họa bằng lịch một bước có $\beta_t=0.2$; đây là ví dụ tính tay, không phải thông số bắt buộc của DDPM.

1. Tính $\alpha_t=1-0.2=0.8$. Bước này giữ trung bình ở $\sqrt{0.8}\cdot 2$ và có phương sai nhiễu $0.2$.
2. Giả sử phép lấy mẫu cho nhiễu $\epsilon=-1$. Khi đó $x_t=\sqrt{0.8}\cdot2+\sqrt{0.2}\cdot(-1)\approx1.39$ (tính tay).
3. Giá trị mới vừa chịu co tín hiệu, vừa nhận nhiễu âm; nó không nhất thiết giảm trong mọi lần lấy mẫu. Nhiễu Gaussian có thể mang dấu dương hoặc âm.
4. Với nhiều bước, thay $\alpha_t$ bằng tích $\bar{\alpha}_t$ trong biểu thức đóng để tính trực tiếp trung bình và phương sai tại thời điểm cần xem. Ta không cần lấy mẫu từng bước trung gian.

## 8. Thực hành
Cho $x_0=3$, một bước có $\beta_t=0.19$, và nhiễu được lấy là $\epsilon=1$. Tính $\alpha_t$, viết phân phối $q(x_t\mid x_0)$, rồi tính xấp xỉ $x_t$ theo công thức lấy mẫu. Cuối cùng, nêu lý do công thức đóng có ích nếu muốn tạo trạng thái tại bước $t$ trong chuỗi dài.

- [ ] Tính $\alpha_t=1-\beta_t$.
- [ ] Ghi trung bình và phương sai Gaussian, phân biệt phương sai với độ lệch chuẩn.
- [ ] Thay $x_0$ và $\epsilon$ vào phương trình lấy mẫu.
- [ ] Nêu một lợi ích của việc lấy mẫu trực tiếp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $\alpha_t=0.81$. Phân phối là $q(x_t\mid x_0)=\mathcal{N}(x_t;\sqrt{0.81}\cdot3,0.19I)$; trong ví dụ một chiều, trung bình bằng $2.7$ và phương sai bằng $0.19$. Vì độ lệch chuẩn là $\sqrt{0.19}$, với $\epsilon=1$ ta được $x_t=2.7+\sqrt{0.19}\approx3.14$ (tính tay). Công thức đóng cho phép tạo trạng thái tại thời điểm cần xét mà không mô phỏng tuần tự mọi bước trước đó.

</details>

## 9. Những lỗi thường gặp
- **Nhầm $\beta_t$ với phần tín hiệu giữ lại** — $\beta_t$ là phương sai nhiễu thêm; $\alpha_t=1-\beta_t$ tham gia hệ số giữ tín hiệu.
- **Nhầm phương sai với độ lệch chuẩn** — Gaussian có phương sai $\beta_t$ và độ lệch chuẩn $\sqrt{\beta_t}$.
- **Nhầm một bước với toàn chuỗi** — $q(x_t\mid x_{t-1})$ là chuyển tiếp cục bộ; $q(x_t\mid x_0)$ là phân phối sau khi gộp các bước.
- **Hiểu Markov là không có quá khứ** — trạng thái hiện tại vẫn mang ảnh hưởng từ các bước trước, nhưng để xác định bước kế chỉ cần trạng thái ngay trước đó.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả quá trình khuếch tán tiến như cách làm mờ một bức ảnh qua nhiều bước.
2. Hãy giải thích sự khác nhau giữa $\beta_t$, $\alpha_t$ và $\bar{\alpha}_t$.
3. Vì sao lấy mẫu trực tiếp từ $q(x_t\mid x_0)$ hữu ích khi huấn luyện?
4. Vì sao nói nhiễu cuối “gần chuẩn” chính xác hơn nói ảnh luôn bị xóa tuyệt đối?

## 11. Câu hỏi ôn tập

### Câu 1
Mục tiêu chính của quá trình khuếch tán tiến trong DDPM là gì?

A. Biến dữ liệu thành phân phối nhiễu Gaussian qua nhiều bước nhỏ.  
B. Dùng mạng nơ-ron sinh ảnh hoàn chỉnh từ văn bản ở mỗi bước.  
C. Tìm nhãn lớp đúng cho mọi mẫu trong tập huấn luyện.  
D. Nén ảnh vào vector có số chiều thấp hơn dữ liệu gốc.  

**Đáp án:** A. **Giải thích:** Chiều tiến thêm nhiễu để đưa dữ liệu về gần phân phối chuẩn; các lựa chọn còn lại mô tả tác vụ hoặc cơ chế khác.

### Câu 2
Trong $q(x_t\mid x_{t-1})=\mathcal{N}(\sqrt{\alpha_t}x_{t-1},\beta_t I)$, $\beta_t I$ biểu thị điều gì?

A. Trung bình của dữ liệu huấn luyện ban đầu.  
B. Ma trận hiệp phương sai của nhiễu được thêm ở bước $t$.  
C. Tích các hệ số giữ tín hiệu từ bước đầu.  
D. Tham số của mạng khử nhiễu tại bước $t$.  

**Đáp án:** B. **Giải thích:** $\beta_t I$ là hiệp phương sai Gaussian; tích các hệ số là $\bar{\alpha}_t$.

### Câu 3
Đại lượng nào được định nghĩa là tích các hệ số $\alpha_s$ từ bước 1 đến $t$?

A. $\beta_t$  
B. $\epsilon$  
C. $\bar{\alpha}_t$  
D. $I$  

**Đáp án:** C. **Giải thích:** $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$ gộp hệ số qua toàn bộ các bước.

### Câu 4
Công thức đóng $q(x_t\mid x_0)$ mang lại lợi ích nào? (chọn nhiều)

A. Viết được $x_t$ trực tiếp theo $x_0$ và một nhiễu Gaussian.  
B. Đảm bảo mọi mẫu cuối cùng mất dấu vết dữ liệu tuyệt đối.  
C. Làm cho chiều tiến trở thành quá trình học bằng mạng nơ-ron.  
D. Cho phép lấy mẫu ở thời điểm $t$ mà không chạy lần lượt mọi bước trước đó.  

**Đáp án:** A, D. **Giải thích:** Gộp các bước Gaussian cho $x_t$ theo $x_0$ và một nhiễu duy nhất, nên lấy mẫu được thẳng ở thời điểm tùy ý; B và C không đúng.

### Câu 5
Đúng hay sai: Trong một quá trình Markov, phân phối trạng thái kế tiếp phụ thuộc vào trạng thái ngay trước đó, không cần toàn bộ lịch sử xa hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là tính chất Markov; trạng thái hiện tại vẫn tích lũy ảnh hưởng của quá khứ.

### Câu 6
Nếu $\beta_t=0.36$, giá trị nào là $\alpha_t$?

A. $0.36$  
B. $1.36$  
C. $0.64$  
D. $0.18$  

**Đáp án:** C. **Giải thích:** Theo định nghĩa, $\alpha_t=1-\beta_t=1-0.36=0.64$.

### Câu 7
Vì sao so sánh KL giữa các Gaussian trong mục tiêu DDPM có thể giảm phương sai so với ước lượng Monte Carlo trực tiếp?

**Đáp án:** KL giữa các phân phối Gaussian có thể tính bằng biểu thức đóng khi các tham số của chúng đã biết. Vì vậy không cần dựa vào một phép ước lượng ngẫu nhiên có phương sai cao cho các hạng đó.

## 12. Tóm tắt kiến thức
- Quá trình tiến biến mẫu từ $q(x_0)$ thành trạng thái gần nhiễu Gaussian chuẩn qua các bước nhỏ.
- Một bước có phân phối $q(x_t\mid x_{t-1})=\mathcal{N}(\sqrt{\alpha_t}x_{t-1},\beta_tI)$, với $\alpha_t=1-\beta_t$.
- $\bar{\alpha}_t$ là tích các $\alpha_s$; nó cho công thức đóng để lấy mẫu $x_t$ trực tiếp từ $x_0$.
- Tính Markov giúp mô tả chuyển tiếp bằng trạng thái ngay trước; Gaussian giúp tính toán mật độ, lấy mẫu và KL thuận tiện.
- Mạng nơ-ron học chiều khôi phục, còn chiều tiến được quy định bởi lịch nhiễu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Mô hình khuếch tán: từ DDPM đến Stable Diffusion.
- Denoising Diffusion Probabilistic Models — Ho, Jain và Abbeel.

## 14. Bài học tiếp theo
Tiếp tục với [Quá trình khuếch tán ngược](./03-qua-trinh-khuech-tan-nguoc.md) để tìm hiểu cách mô hình học khôi phục dữ liệu từ trạng thái nhiễu.
