---
id: "diff--05"
title: "Lấy mẫu với DDPM và DDIM"
description: "Giải thích và vận dụng quy trình lấy mẫu DDPM, đồng thời so sánh với cách lấy mẫu DDIM ít bước."
order: 5
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "ddpm", "ddim"]
objectives:
  - "Giải thích được cách thuật toán DDPM tạo mẫu từ nhiễu Gaussian."
  - "Viết và diễn giải được trung bình của bước khử nhiễu khi mô hình dự đoán nhiễu."
  - "So sánh được lấy mẫu DDPM với DDIM về tính ngẫu nhiên và số bước."
  - "Vận dụng được công thức để phân biệt dự đoán nhiễu, dự đoán trạng thái sạch và score."
prerequisites:
  - "Huấn luyện mô hình: hàm mất mát đơn giản hóa"
assessment: true
---

# Lấy mẫu với DDPM và DDIM
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối mô hình đã huấn luyện với quá trình tạo mẫu: bắt đầu từ nhiễu, rồi khử nhiễu từng bước. Ta cũng phân biệt DDPM ngẫu nhiên với DDIM có thể lấy mẫu tất định qua ít bước hơn.

## 1. Tổng quan

Sau khi mạng đã học dự đoán nhiễu ở nhiều mức, ta cần một quy trình dùng dự đoán đó để tạo ảnh mới. **Lấy mẫu** (sampling) của DDPM bắt đầu từ một trạng thái nhiễu Gaussian rồi đi ngược qua các bước thời gian. Mỗi bước dùng mạng để ước lượng thành phần nhiễu và tính phân phối của trạng thái trước đó. DDIM giữ cách học nền tảng tương tự nhưng cho phép chọn một quỹ đạo lấy mẫu khác, thường dùng ít bước hơn; đây là cầu nối từ kiến thức huấn luyện trong “Huấn luyện mô hình: hàm mất mát đơn giản hóa” sang các ứng dụng ở phần sau.

## 2. Mục tiêu học tập

- [ ] Giải thích được cách thuật toán DDPM tạo mẫu từ nhiễu Gaussian.
- [ ] Viết và diễn giải được trung bình của bước khử nhiễu khi mô hình dự đoán nhiễu.
- [ ] So sánh được lấy mẫu DDPM với DDIM về tính ngẫu nhiên và số bước.
- [ ] Vận dụng được công thức để phân biệt dự đoán nhiễu, dự đoán trạng thái sạch và score.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Huấn luyện mô hình: hàm mất mát đơn giản hóa](./04-huan-luyen-mo-hinh-ham-mat-mat-don-gian-hoa.md). Hai ký hiệu cần nhớ là $\beta_t$ (lượng nhiễu thêm ở bước $t$), $\alpha_t=1-\beta_t$ và $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$ (tích tích lũy). Khi lấy mẫu, ta dùng mô hình đã học để ước lượng nhiễu trong $x_t$.

## 4. Thử đoán trước

1. Vì sao quá trình tạo mẫu bắt đầu bằng một vector nhiễu thay vì ảnh trắng?
2. Nếu mô hình dự đoán được nhiễu trong $x_t$, làm sao ước lượng phần ảnh còn lại?
3. Điều gì có thể thay đổi nếu bỏ thành phần nhiễu ngẫu nhiên ở bước lấy mẫu?

## 5. Kiến thức cốt lõi

### 5.1. Hai vòng lặp: huấn luyện và lấy mẫu

Trong huấn luyện, lặp lại các thao tác: lấy một ảnh sạch $x_0$ từ dữ liệu; chọn $t$ đều trong tập $\{1,\ldots,T\}$; lấy nhiễu $\epsilon\sim\mathcal{N}(0,I)$; tạo $x_t=\sqrt{\bar{\alpha}_t}x_0+\sqrt{1-\bar{\alpha}_t}\epsilon$; rồi cập nhật trọng số để giảm sai số dự đoán nhiễu. Dừng khi quá trình tối ưu hội tụ theo tiêu chí huấn luyện. Không cần chạy lần lượt từ $x_0$ đến $x_T$ để tạo từng mẫu huấn luyện, vì công thức phân phối tiến cho phép lấy trực tiếp $x_t$.

Khi lấy mẫu, chiều đi ngược lại: khởi tạo $x_T\sim\mathcal{N}(0,I)$, rồi với $t=T,T-1,\ldots,1$, dự đoán nhiễu, tính trung bình bước trước và lấy $x_{t-1}$. Ở bước cuối đặt nhiễu bổ sung bằng 0; kết quả là $x_0$.

### 5.2. Từ dự đoán nhiễu đến trung bình bước ngược

**Tham số hóa** (parameterization) là cách biểu diễn đại lượng mà mạng cần dự đoán. Với DDPM, thường cho mạng $\epsilon_\theta(x_t,t)$ dự đoán nhiễu đã được thêm vào. Từ công thức tạo trạng thái ở bước $t$, suy ra ước lượng ảnh sạch:

$$\hat{x}_0=\frac{x_t-\sqrt{1-\bar{\alpha}_t}\,\epsilon_\theta(x_t,t)}{\sqrt{\bar{\alpha}_t}}.$$

Trung bình của phân phối bước ngược Gaussian có thể viết gọn theo dự đoán nhiễu:

$$\mu_\theta(x_t,t)=\frac{1}{\sqrt{\alpha_t}}\left(x_t-\frac{\beta_t}{\sqrt{1-\bar{\alpha}_t}}\epsilon_\theta(x_t,t)\right).$$

Sau đó lấy $x_{t-1}=\mu_\theta(x_t,t)+\sigma_t z$, với $z\sim\mathcal{N}(0,I)$ khi $t>1$. $\sigma_t$ là độ lệch chuẩn đã định bởi phương trình lấy mẫu; trong cách DDPM chuẩn có thể dùng phương sai posterior $\tilde{\beta}_t=\frac{1-\bar{\alpha}_{t-1}}{1-\bar{\alpha}_t}\beta_t$. Ở $t=1$, đặt $z=0$ để trả về ảnh cuối, không thêm nhiễu mới.

### 5.3. Thuật toán lấy mẫu DDPM

Sơ đồ này mô tả một lần sinh mẫu. Mạng được gọi ở mỗi bước để dự đoán nhiễu; việc cộng nhiễu ngẫu nhiên khiến các quỹ đạo có thể khác nhau.

```mermaid
flowchart TD
A["Khởi tạo xT từ Gaussian"] --> B["Lặp t từ T về 1"]
B --> C["Mạng dự đoán nhiễu epsilon"]
C --> D["Tính trung bình mu của bước trước"]
D --> E["Cộng sigma z nếu t lớn hơn 1"]
E --> F{"Đã tới t bằng 1"}
F -->|"Chưa"| B
F -->|"Rồi"| G["Trả về x0"]
```

### 5.4. Dự đoán nhiễu, score và trạng thái sạch

Mạng có thể được huấn luyện để dự đoán nhiễu $\epsilon$, hoặc dùng cách tham số hóa tương đương để dự đoán một đại lượng liên hệ với score. Với phân phối nhiễu Gaussian, score theo $x_t$ là gradient của log mật độ có dạng $-\epsilon/\sqrt{1-\bar{\alpha}_t}$ khi biết nhiễu thực. Vì vậy dự đoán nhiễu có thể được hiểu như một ước lượng score, tức hướng làm tăng mật độ dữ liệu ở mức nhiễu tương ứng.

Cũng có thể yêu cầu mạng dự đoán $x_0$. Đây là một lựa chọn biểu diễn khác, nhưng tác giả DDPM ghi nhận cách dự đoán $x_0$ cho chất lượng mẫu kém hơn trong giai đoạn đầu thử nghiệm của họ. Điều đó không có nghĩa dự đoán $x_0$ luôn sai; hiệu quả phụ thuộc cách huấn luyện, lịch nhiễu và thiết kế mô hình.

### 5.5. DDPM và DDIM

| Đặc điểm | DDPM | DDIM |
|---|---|---|
| Quỹ đạo lấy mẫu | Dựa trên chuỗi bước ngược Markov | Có thể dùng một quỹ đạo khác với cùng mô hình đã huấn luyện |
| Nhiễu mới khi lấy mẫu | Thường thêm nhiễu ở các bước trung gian | Có thể đặt tham số ngẫu nhiên bằng 0 để lấy mẫu tất định |
| Số bước | Thường đi qua lịch thời gian đầy đủ | Có thể chọn tập con bước để lấy mẫu ít bước hơn |
| Kết quả khi giữ đầu vào ban đầu | Nhiễu bước ngược làm quỹ đạo có yếu tố ngẫu nhiên | Cấu hình tất định cho quỹ đạo lặp lại |
| Đánh đổi | Lấy mẫu nhiều bước có thể tốn lượt gọi mạng | Ít bước nhanh hơn nhưng có thể đổi chất lượng hoặc chi tiết |

DDIM (Denoising Diffusion Implicit Models) không đòi hỏi huấn luyện lại mô hình DDPM cơ bản. Nó thay đổi quy tắc đi qua các trạng thái nhiễu và cho phép bỏ qua một số bước thời gian. Bản tất định không thêm nhiễu ngẫu nhiên mới trong quá trình đi ngược.

## 6. Giải thích chi tiết

Công thức trung bình $\mu_\theta$ có thể đọc như một phép hiệu chỉnh. $x_t$ chứa ảnh đã nhiễu; mạng dự đoán phần nhiễu; hệ số theo lịch $\beta_t$ và $\bar{\alpha}_t$ điều chỉnh mức cần trừ. Sau hiệu chỉnh, lấy mẫu từ Gaussian quanh trung bình ấy để có trạng thái kế tiếp. Ở bước thời gian lớn, trạng thái còn nhiều nhiễu; càng gần $t=1$, thành phần tín hiệu ảnh sạch càng rõ.

> [!TIP] Đọc công thức
> Hãy tách biểu thức thành hai việc: dự đoán nhiễu bằng mạng, rồi dùng lịch nhiễu để biến dự đoán thành trung bình bước ngược. Mạng không tự quyết định toàn bộ quy tắc lấy mẫu.

Mô tả DDPM có nét giống **động lực Langevin** (Langevin dynamics): một hướng cập nhật liên quan đến gradient của mật độ dữ liệu, cộng với nhiễu ngẫu nhiên. Ở đây mạng học một ước lượng hướng đó theo mức nhiễu. Đây là trực giác hữu ích, không phải khẳng định rằng mỗi bước DDPM chính là một bước Langevin chuẩn trong mọi cấu hình.

Hàm mất mát dự đoán nhiễu có dạng bình phương sai số giữa nhiễu thật và nhiễu dự đoán, với trọng số phụ thuộc bước thời gian nếu xét đầy đủ cận biến phân. Với tham số hóa dự đoán nhiễu, một thành phần của cận biến phân trở thành một mục tiêu có hình thức giống **khử nhiễu khớp score** (denoising score matching) qua nhiều mức nhiễu. Vì vậy tối ưu mục tiêu giống denoising score matching cũng có thể được hiểu là dùng suy luận biến phân để khớp phân phối biên hữu hạn thời gian của chuỗi lấy mẫu kiểu Langevin. Cách nhìn này nối mục tiêu huấn luyện với quy trình sinh.

> [!WARNING] Giới hạn số bước
> Giảm số bước lấy mẫu có thể tiết kiệm lượt gọi mạng, nhưng không đảm bảo giữ nguyên chất lượng. Mức đánh đổi phụ thuộc mô hình, lịch thời gian, cách chọn các bước và cấu hình suy luận.

Không nên gộp “ít bước” và “tất định” thành cùng một thuộc tính. DDIM có thể lấy mẫu ít bước, và có thể chọn cấu hình tất định; tính tất định đến từ việc loại nhiễu ngẫu nhiên bổ sung, còn số bước đến từ việc chọn các mốc thời gian được duyệt. Một cấu hình có thể ít bước nhưng vẫn ngẫu nhiên nếu quy tắc của nó thêm nhiễu.

## 7. Ví dụ minh họa

Giả sử một ảnh xám có một vùng sáng, nhưng ở bước $t$ vùng đó đã bị nhiễu đáng kể. Ta chỉ xét một phần tử pixel để dễ hình dung. Chọn các giá trị minh họa $x_t=0.2$, $\alpha_t=0.9$, $\beta_t=0.1$, $\bar{\alpha}_t=0.5$ và mạng dự đoán nhiễu $\epsilon_\theta=0.4$. Đây là số tính tay minh họa, không phải kết quả thực nghiệm.

1. Tính hệ số của nhiễu: $\beta_t/\sqrt{1-\bar{\alpha}_t}=0.1/\sqrt{0.5}\approx0.1414$.
2. Trừ phần nhiễu đã hiệu chỉnh khỏi $x_t$: $0.2-(0.1414)(0.4)\approx0.1434$.
3. Chia cho $\sqrt{\alpha_t}=\sqrt{0.9}\approx0.9487$, được trung bình $\mu_\theta\approx0.1511$.
4. Nếu đang ở bước cuối, đặt $z=0$, nên đầu ra bước trước bằng trung bình khoảng $0.1511$. Nếu là bước trung gian, còn phải cộng $\sigma_t z$; giá trị cụ thể phụ thuộc nhiễu ngẫu nhiên được lấy.

Lý do thực hiện theo thứ tự này: mạng cung cấp ước lượng nhiễu, lịch khuếch tán quy đổi nó thành hướng hiệu chỉnh, rồi quy tắc lấy mẫu quyết định có thêm nhiễu hay không. Một pixel đơn lẻ không mô tả được ảnh hoàn chỉnh, nhưng phép tính cho thấy các thành phần trong công thức hoạt động ra sao.

## 8. Thực hành

Một mô hình đã sinh ra trạng thái $x_t$. Hãy mô tả các bước tiếp theo để tạo $x_0$, rồi nêu điểm khác nhau nếu chuyển từ DDPM sang DDIM tất định ít bước.

- [ ] Ghi công thức dự đoán $\hat{x}_0$ từ $x_t$ và $\epsilon_\theta$.
- [ ] Nêu cách tính trung bình $\mu_\theta$ của bước ngược.
- [ ] Phân biệt lúc nào lấy $z$ từ Gaussian và lúc nào đặt $z=0$ trong DDPM.
- [ ] Giải thích DDIM tất định giảm lượt gọi mạng bằng cách nào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trước hết tính $\hat{x}_0=(x_t-\sqrt{1-\bar{\alpha}_t}\epsilon_\theta)/\sqrt{\bar{\alpha}_t}$. Trung bình bước ngược là $\mu_\theta=\frac{1}{\sqrt{\alpha_t}}(x_t-\frac{\beta_t}{\sqrt{1-\bar{\alpha}_t}}\epsilon_\theta)$. Với DDPM, lấy $z\sim\mathcal{N}(0,I)$ khi $t>1$ và đặt $z=0$ ở bước cuối. DDIM tất định dùng quy tắc cập nhật không thêm nhiễu mới và có thể chọn ít mốc thời gian hơn, nên cần ít lượt gọi mạng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dự đoán nhiễu với dự đoán ảnh sạch** — $\epsilon_\theta$ ước lượng nhiễu; muốn có $\hat{x}_0$ phải dùng công thức đảo có hệ số lịch nhiễu.
- **Nhầm trung bình với mẫu bước ngược** — $\mu_\theta$ là tâm Gaussian; bước DDPM còn có thể cộng $\sigma_t z$.
- **Nhầm DDIM tất định với DDPM chỉ bỏ bước** — DDIM thay đổi quy tắc quỹ đạo; cấu hình tất định bỏ nhiễu ngẫu nhiên bổ sung.
- **Cho rằng ít bước luôn tốt hơn** — ít lượt gọi mạng hơn, nhưng chất lượng mẫu có thể thay đổi.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi từ $x_T$ đến $x_0$ bằng lời của bạn.
2. Vì sao mạng dự đoán nhiễu có thể giúp ta tính bước khử nhiễu?
3. Nhiễu ngẫu nhiên $z$ làm thay đổi điều gì trong DDPM?
4. Khi nào bạn sẽ cân nhắc dùng DDIM ít bước, và cần kiểm tra điều gì ở kết quả?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bước lấy mẫu DDPM, trạng thái ban đầu $x_T$ thường được lấy từ phân phối nào?

A. Phân phối đều trên các pixel  
B. Phân phối Gaussian chuẩn $\mathcal{N}(0,I)$  
C. Phân phối dữ liệu sạch $q(x_0)$  
D. Phân phối Bernoulli với xác suất bằng nhau  

**Đáp án:** B. **Giải thích:** DDPM khởi tạo từ nhiễu Gaussian chuẩn; các lựa chọn khác không phải phân phối khởi đầu của thuật toán.

### Câu 2

Vì sao mạng dự đoán nhiễu $\epsilon_\theta(x_t,t)$ hữu ích khi tính trung bình bước ngược?

A. Nó xác định trực tiếp lịch $\beta_t$ của quá trình tiến.  
B. Nó thay thế hoàn toàn trạng thái $x_t$ trong cập nhật.  
C. Nó cho phép hiệu chỉnh $x_t$ theo mức nhiễu rồi tính $\mu_\theta$.  
D. Nó biến mọi bước lấy mẫu thành bước tất định.  

**Đáp án:** C. **Giải thích:** Dự đoán nhiễu được đưa vào công thức trung bình để hiệu chỉnh trạng thái hiện tại. Nó không quyết định lịch nhiễu, không loại bỏ $x_t$ và không tự làm quy trình tất định.

### Câu 3

Đúng hay sai: Trong thuật toán lấy mẫu DDPM, nhiễu bổ sung $z$ được đặt bằng 0 ở mọi bước thời gian.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** $z$ được lấy từ Gaussian ở các bước $t>1$; chỉ bước cuối mới đặt $z=0$.

### Câu 4

Phát biểu nào mô tả đúng DDIM tất định?

A. Nó huấn luyện lại mạng cho từng ảnh đầu ra.  
B. Nó dùng nhiễu mới ở mọi bước để tạo quỹ đạo đa dạng.  
C. Nó không dùng mạng dự đoán nhiễu đã học.  
D. Nó có thể chọn ít mốc thời gian và không thêm nhiễu ngẫu nhiên mới.  

**Đáp án:** D. **Giải thích:** Cấu hình tất định của DDIM dùng quỹ đạo cập nhật không thêm nhiễu mới và có thể lấy mẫu qua tập con thời gian. Các lựa chọn còn lại phủ nhận việc tái sử dụng mô hình hoặc nhầm tính tất định.

### Câu 5

Khi dự đoán nhiễu được diễn giải theo score của phân phối nhiễu Gaussian, quan hệ dấu nào phù hợp?

A. Score tỉ lệ với $-\epsilon/\sqrt{1-\bar{\alpha}_t}$.  
B. Score tỉ lệ với $+\epsilon/\sqrt{\bar{\alpha}_t}$.  
C. Score bằng $\beta_t$ ở mọi trạng thái.  
D. Score bằng chính $x_0$ không phụ thuộc mức nhiễu.  

**Đáp án:** A. **Giải thích:** Score theo $x_t$ của Gaussian nhiễu có dạng âm nhiễu chia cho độ lệch chuẩn của thành phần nhiễu. Các lựa chọn kia không biểu diễn gradient log mật độ tương ứng.

### Câu 6

Phát biểu nào đúng về mục tiêu dự đoán nhiễu và cận biến phân của quá trình ngược?

A. Chúng không liên hệ vì một cái chỉ dùng ảnh sạch.  
B. Thành phần cận biến phân với tham số hóa dự đoán nhiễu có dạng giống denoising score matching.  
C. Cận biến phân chỉ tối ưu độ lệch chuẩn và bỏ qua trung bình.  
D. Mục tiêu chỉ có thể dùng ở một mức nhiễu cố định.  

**Đáp án:** B. **Giải thích:** Với tham số hóa dự đoán nhiễu, một thành phần của cận biến phân có dạng tương tự khử nhiễu khớp score qua nhiều mức nhiễu.

### Câu 7

Chọn tất cả phát biểu đúng về lấy mẫu DDPM và DDIM (chọn nhiều).

A. DDPM bắt đầu từ $x_T$ lấy theo phân phối Gaussian chuẩn.  
B. Ở mọi bước DDPM, nhiễu $z$ luôn bằng 0.  
C. Dự đoán nhiễu có thể được dùng để tính trung bình của bước ngược.  
D. DDIM tất định có thể dùng một tập con các mốc thời gian.  

**Đáp án:** A, C, D. **Giải thích:** DDPM khởi tạo từ Gaussian; dự đoán nhiễu đi vào công thức trung bình bước ngược; DDIM có thể lấy mẫu trên ít mốc thời gian. Trong DDPM chuẩn, $z$ bằng 0 ở bước cuối, còn các bước trung gian thường lấy nhiễu Gaussian.

### Câu 8

Nêu sự khác nhau cốt lõi giữa dự đoán $x_0$ và dự đoán $\epsilon$ trong mạng DDPM. **Đáp án:** Dự đoán $\epsilon$ ước lượng phần nhiễu trong $x_t$, còn dự đoán $x_0$ ước lượng trực tiếp trạng thái sạch; từ dự đoán nhiễu có thể suy ra một ước lượng $x_0$ bằng công thức đảo của quá trình tiến.

## 12. Tóm tắt kiến thức

- Huấn luyện chọn ảnh sạch, mức thời gian và nhiễu, rồi cập nhật mạng dự đoán nhiễu.
- Lấy mẫu DDPM khởi tạo $x_T$ từ Gaussian và đi ngược từng bước đến $x_0$.
- Dự đoán nhiễu dùng để tính trung bình bước ngược; DDPM thêm nhiễu ngẫu nhiên ở bước trung gian.
- Dự đoán nhiễu liên hệ với score và một thành phần mục tiêu huấn luyện có dạng giống denoising score matching.
- DDIM có thể lấy mẫu tất định và dùng ít mốc thời gian hơn, nhưng cần cân nhắc đánh đổi chất lượng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Mô hình khuếch tán: từ DDPM đến Stable Diffusion”.
- Denoising Diffusion Probabilistic Models
- Denoising Diffusion Implicit Models
- Denoising score matching
- Langevin dynamics

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Nền tảng mô hình khuếch tán](./06-on-tap-nen-tang-mo-hinh-khuech-tan.md) để củng cố các ý về quá trình tiến, quá trình ngược, huấn luyện và lấy mẫu.
