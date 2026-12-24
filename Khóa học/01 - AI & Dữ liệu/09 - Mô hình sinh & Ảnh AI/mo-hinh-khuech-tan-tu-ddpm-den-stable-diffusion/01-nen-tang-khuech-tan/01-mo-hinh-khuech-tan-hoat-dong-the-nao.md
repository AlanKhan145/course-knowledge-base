---
id: "diff--01"
title: "Mô hình khuếch tán hoạt động thế nào"
description: "Giải thích được cách mô hình khuếch tán học từ dữ liệu, khử nhiễu theo chuỗi và tạo ảnh từ nhiễu ngẫu nhiên."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "ddpm", "nen-tang"]
objectives:
  - "Giải thích được trực giác biến nhiễu Gaussian thành dữ liệu hình ảnh qua nhiều bước."
  - "So sánh được quá trình khuếch tán tiến và quá trình đảo ngược bằng các phân phối có điều kiện."
  - "Mô tả được vai trò của ELBO và beta_t trong huấn luyện DDPM."
  - "Nêu được ưu điểm, giới hạn về xác suất và ý nghĩa của kết quả DDPM được báo cáo."
prerequisites:
  - "Khuyến nghị biết xác suất cơ bản, mạng nơ-ron và Python"
assessment: true
---

# Mô hình khuếch tán hoạt động thế nào
> [!SUMMARY] Tóm tắt nhanh
> Mô hình khuếch tán học cách đảo ngược một quy trình làm hỏng dữ liệu bằng nhiễu. Khi sinh ảnh, nó bắt đầu từ nhiễu ngẫu nhiên rồi khử nhiễu qua nhiều bước để tạo ra một mẫu có cấu trúc.

## 1. Tổng quan

Các mô hình sinh tạo ra dữ liệu mới có đặc điểm giống dữ liệu huấn luyện, chẳng hạn ảnh chưa từng xuất hiện trong tập dữ liệu. Mô hình khuếch tán làm việc này bằng cách học một chuỗi biến đổi từ nhiễu đến dữ liệu. Ý tưởng có nét giống GAN ở mục tiêu sinh ảnh, nhưng cơ chế khác: GAN dùng hai mạng cạnh tranh, còn mô hình khuếch tán học cách đảo ngược từng bước thêm nhiễu. Bài này đặt nền tảng cho các bài tiếp theo về quy trình tiến, quy trình ngược, huấn luyện và lấy mẫu.

## 2. Mục tiêu học tập

- [ ] Giải thích trực giác biến nhiễu Gaussian thành dữ liệu hình ảnh qua nhiều bước.
- [ ] So sánh quá trình tiến và quá trình đảo ngược bằng các phân phối có điều kiện.
- [ ] Mô tả vai trò của ELBO và beta_t trong huấn luyện DDPM.
- [ ] Nêu ưu điểm, giới hạn về xác suất và ý nghĩa của kết quả DDPM được báo cáo.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết xác suất cơ bản, mạng nơ-ron và Python, nhưng các ý cốt lõi dưới đây được giải thích đủ để học độc lập.

Hai khái niệm cần nhớ:

- Một phân phối xác suất mô tả các kết quả có thể xảy ra và mức độ có khả năng của chúng. Phân phối Gaussian thường được gọi là phân phối chuẩn; nhiễu Gaussian là các giá trị ngẫu nhiên lấy từ phân phối này.
- Mạng nơ-ron là hàm có tham số được điều chỉnh qua huấn luyện. Trong mô hình khuếch tán, mạng thường nhận một mẫu đang nhiễu và thông tin về bước hiện tại, rồi dự đoán thành phần cần loại bỏ.

## 4. Thử đoán trước

1. Vì sao một quy trình sinh ảnh lại bắt đầu bằng nhiễu thay vì một ảnh trắng?
2. Nếu thêm nhiễu nhiều lần vào cùng một ảnh, điều gì dần mất đi?
3. Khi khử nhiễu, vì sao một bước duy nhất thường không đủ để khôi phục ảnh?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình sinh và điểm khác với GAN

Mô hình sinh học quy luật của dữ liệu để tạo mẫu mới. Với ảnh, đầu vào ban đầu có thể là một mẫu ngẫu nhiên; đầu ra là một ảnh có cấu trúc như cảnh vật hoặc đồ vật. GAN cũng sinh dữ liệu từ nhiễu, nhưng dùng mạng sinh và mạng phân biệt huấn luyện đối kháng. Mô hình khuếch tán dùng một chuỗi khử nhiễu đã học. Do đó, “cùng bắt đầu từ ngẫu nhiên” không có nghĩa là hai họ mô hình hoạt động như nhau.

### 5.2. Quá trình tiến làm mất tín hiệu

**Forward process** (quá trình khuếch tán tiến, ký hiệu $Q$) là một **Markov chain** (chuỗi Markov): trạng thái kế tiếp chỉ phụ thuộc trạng thái hiện tại. Bắt đầu từ ảnh sạch $x_0$, ở mỗi bước ta thêm một lượng nhiễu nhỏ để tạo $x_t$. Sau đủ bước, tín hiệu ảnh bị che lấp gần như hoàn toàn.

Phân phối chuyển tiếp được viết là $Q(x_t \mid x_{t-1})$. Với DDPM, một cách viết chuẩn là $q(x_t\mid x_{t-1})=\mathcal{N}(x_t;\sqrt{1-\beta_t}x_{t-1},\beta_t I)$. Trong đó $\beta_t$ là mức nhiễu ở bước $t$, thường là siêu tham số được đặt trước trong bài báo DDPM ban đầu. Đặt $\alpha_t=1-\beta_t$ và $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$.

### 5.3. Quá trình đảo ngược tạo dữ liệu

**Reverse process** (quá trình đảo ngược, ký hiệu $P_\theta$) cũng là chuỗi Markov, nhưng đi từ trạng thái nhiễu về trạng thái ít nhiễu hơn. Mô hình học các chuyển tiếp $p_\theta(x_{t-1}\mid x_t)$; mục tiêu cuối cùng là khôi phục cấu trúc ảnh từ nhiễu ngẫu nhiên. Khi mỗi bước chỉ thêm một lượng Gaussian nhỏ trong quy trình tiến, ta có thể mô hình hóa chuyển tiếp ngược bằng các phân phối Gaussian có trung bình và phương sai được mô hình dự đoán hoặc tham số hóa.

Để lấy mẫu, khởi tạo $x_T$ từ nhiễu Gaussian rồi áp dụng chuỗi chuyển tiếp ngược cho đến $x_0$. Mỗi ảnh được sinh bắt đầu từ một mẫu nhiễu riêng; chuỗi khử nhiễu biến mẫu đó thành một ảnh.

```mermaid
flowchart LR
  A["Ảnh sạch x0"] --> B["Thêm nhiễu từng bước Q"]
  B --> C["Nhiễu gần hoàn toàn xT"]
  C --> D["Khử nhiễu từng bước Pθ"]
  D --> E["Ảnh được sinh x0"]
```

### 5.4. Lấy trạng thái nhiễu trực tiếp

Điểm tiện lợi của lịch nhiễu DDPM là khi đã biết ảnh gốc $x_0$, có thể lấy mẫu trạng thái ở bước $t$ trực tiếp thay vì mô phỏng lần lượt mọi bước tiến. Công thức chuẩn là $q(x_t\mid x_0)=\mathcal{N}(x_t;\sqrt{\bar{\alpha}_t}x_0,(1-\bar{\alpha}_t)I)$, tương đương $x_t=\sqrt{\bar{\alpha}_t}x_0+\sqrt{1-\bar{\alpha}_t}\epsilon$ với $\epsilon\sim\mathcal{N}(0,I)$. Cách này hữu ích khi huấn luyện vì có thể chọn bước nhiễu để tạo dữ liệu huấn luyện mà không cần chạy cả chuỗi tiến.

### 5.5. Huấn luyện bằng ELBO

**Evidence Lower Bound** (cận dưới bằng chứng, ELBO) là một đại lượng cận dưới liên quan đến log xác suất dữ liệu. Trong khung mô hình biến ẩn, huấn luyện có thể được diễn đạt là cực đại hóa ELBO. Cách tiếp cận này quen thuộc trong các mô hình sinh biến ẩn và autoencoder biến phân. Bài báo DDPM trình bày một cận biến phân có trọng số, đồng thời liên hệ cách tham số hóa với khử nhiễu theo nhiều mức nhiễu và động lực Langevin.

Trong DDPM gốc, các $\beta_t$ được xem là siêu tham số cố định; những mô hình khác có thể lựa chọn học một số tham số lịch nhiễu. Không nên suy ra rằng mọi cài đặt đều phải dùng cùng một lựa chọn.

### 5.6. Chất lượng mẫu và xác suất

Mô hình khuếch tán có thể tạo ảnh chất lượng cao. Nó cũng cung cấp cách ước lượng xác suất dữ liệu $P(X)$ thông qua các đại lượng biến phân như ELBO. Tuy nhiên, khả năng ước lượng không đồng nghĩa là lựa chọn tốt nhất để đánh giá xác suất chính xác: các mô hình trong bài báo DDPM không có log-likelihood cạnh tranh với một số mô hình chuyên về likelihood. Vì vậy, nếu ứng dụng cần xác suất chính xác, cần cân nhắc mục tiêu và mô hình khác thay vì chỉ nhìn chất lượng ảnh.

## 6. Giải thích chi tiết

Quy trình tiến là một phép biến đổi có kiểm soát: thêm nhiễu đủ nhỏ ở mỗi lần để có thể mô tả xác suất chuyển tiếp. Quy trình ngược khó hơn. Ta không biết trực tiếp nhiễu nào đã được thêm vào ảnh cụ thể nếu chỉ nhìn trạng thái hiện tại. Mạng nơ-ron học từ nhiều ví dụ để dự đoán cách chuyển trạng thái nhiễu về gần dữ liệu hơn.

Nhiễu ban đầu không mang nội dung ảnh cụ thể, nhưng chuỗi khử nhiễu có thể biến nó thành mẫu phù hợp với phân phối đã học. “Phù hợp” không có nghĩa là khôi phục một ảnh huấn luyện duy nhất; mô hình được dùng để sinh mẫu mới. Mỗi lần khởi tạo nhiễu khác nhau có thể dẫn đến kết quả khác nhau.

> [!TIP] Mẹo
> Hãy tưởng tượng làm mờ một bức ảnh bằng cách rắc hạt ngẫu nhiên nhiều lượt. Quá trình tiến là làm hỏng có quy tắc; quá trình ngược là học cách loại hạt và khôi phục cấu trúc qua nhiều lượt.

ELBO giúp biến việc học phân phối phức tạp thành một mục tiêu có thể tối ưu. Tuy nhiên, một cận dưới không phải lúc nào cũng bằng chính xác log xác suất. Bài báo nhấn mạnh sự đánh đổi: mẫu có thể trông tốt, trong khi log-likelihood vẫn chưa cạnh tranh. Một phần đáng kể độ dài mã hóa không mất mát trong các mô hình nghiên cứu được dùng để mô tả chi tiết ảnh khó nhận thấy bằng mắt. Điều này gợi ra rằng chất lượng cảm nhận và độ chính xác xác suất là hai tiêu chí khác nhau.

> [!WARNING] Cảnh báo
> Không diễn giải “có thể ước lượng $P(X)$” thành “ước lượng xác suất tốt nhất”. Nếu mục tiêu là xếp hạng xác suất dữ liệu chính xác, cần đánh giá riêng bằng thước đo phù hợp.

Ở CIFAR-10 vô điều kiện, bài báo báo cáo Inception Score 9.46 và FID 3.17 cho kết quả tốt nhất của họ. Trên LSUN kích thước 256×256, chất lượng mẫu được mô tả là tương tự ProgressiveGAN. Đây là kết quả trong cấu hình nghiên cứu của bài báo, không phải bảo đảm cho mọi dữ liệu hay phiên bản triển khai. Bài báo cũng trình bày lấy mẫu như giải nén mất mát tiến triển, một cách nhìn tổng quát hóa giải mã tự hồi quy theo thứ tự bit.

## 7. Ví dụ minh họa

**Giả sử** một ảnh xám nhỏ có giá trị điểm ảnh chuẩn hóa gần $x_0=0.8$ tại một vị trí. Ta muốn hiểu việc tạo một trạng thái nhiễu tại bước $t$ bằng công thức trực tiếp. Để minh họa bằng số tính tay, giả sử lịch nhiễu cho $\bar{\alpha}_t=0.64$ và nhiễu lấy được tại vị trí đó là $\epsilon=-0.5$. Đây chỉ là giá trị giả định để tính, không phải số đo thực nghiệm.

1. Hệ số tín hiệu là $\sqrt{0.64}=0.8$. Phần tín hiệu còn lại đóng góp $0.8\times0.8=0.64$.
2. Hệ số nhiễu là $\sqrt{1-0.64}=0.6$. Nhiễu đóng góp $0.6\times(-0.5)=-0.3$.
3. Cộng hai phần: $x_t=0.64-0.3=0.34$.

Giá trị đã lệch khỏi ảnh sạch vì có nhiễu. Khi huấn luyện, mô hình được cung cấp trạng thái như vậy cùng thông tin bước nhiễu để học dự đoán phần nhiễu hoặc chuyển tiếp ngược phù hợp. Khi sinh ảnh, không có $x_0$ để điều kiện hóa như trong phép tính huấn luyện; chuỗi bắt đầu từ $x_T$ ngẫu nhiên và mạng lần lượt tạo các trạng thái ít nhiễu hơn.

## 8. Thực hành

Một mô hình nhận ảnh sạch, thêm nhiễu Gaussian qua nhiều bước và học chuyển tiếp ngược. Trả lời bằng lời của bạn:

- [ ] Viết tên và ký hiệu của quá trình tiến cùng phân phối một bước.
- [ ] Nêu trạng thái đầu và trạng thái cuối khi lấy mẫu ngược.
- [ ] Giải thích một câu vì sao ELBO hữu ích nhưng không chứng minh mô hình có xác suất chính xác nhất.
- [ ] Nêu một tình huống mà chất lượng ảnh và độ chính xác xác suất cần được xem là hai mục tiêu riêng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Quá trình tiến là $Q$ hoặc $q(x_t\mid x_{t-1})$, đưa ảnh sạch $x_0$ dần đến trạng thái nhiễu $x_T$. Khi lấy mẫu ngược, ta khởi tạo từ $x_T$ nhiễu Gaussian rồi áp dụng $p_\theta(x_{t-1}\mid x_t)$ đến $x_0$. ELBO tạo mục tiêu huấn luyện biến phân liên quan đến log xác suất, nhưng chỉ là cận dưới nên không bảo đảm xác suất chính xác hay cạnh tranh nhất. Ví dụ, một hệ thống có thể ưu tiên ảnh trông tự nhiên, trong khi một ứng dụng khoa học cần so sánh xác suất dữ liệu và phải đánh giá riêng tiêu chí đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm quá trình tiến với quá trình sinh ảnh** — tiến thêm nhiễu vào dữ liệu; sinh ảnh dùng chuỗi ngược để khử nhiễu.
- **Nhầm chuỗi Markov với việc mọi trạng thái độc lập** — trạng thái kế tiếp phụ thuộc trạng thái liền trước, không độc lập với lịch sử theo nghĩa thông thường.
- **Nhầm khả năng ước lượng xác suất với độ chính xác xác suất cao nhất** — ELBO hỗ trợ học và ước lượng, nhưng cận dưới không khẳng định ưu thế về log-likelihood.
- **Nhầm GAN và mô hình khuếch tán vì đều có thể bắt đầu từ nhiễu** — GAN học qua đối kháng; khuếch tán học chuỗi chuyển tiếp ngược.

## 10. Giải thích bằng lời của bạn

Hãy tự viết bốn câu vào ghi chú cá nhân:

1. Vì sao mô hình khuếch tán có thể bắt đầu từ nhiễu ngẫu nhiên?
2. Quá trình tiến làm gì với ảnh sạch qua nhiều bước?
3. Mạng học điều gì trong quá trình đảo ngược?
4. Vì sao ảnh đẹp và xác suất dữ liệu tốt không phải cùng một tiêu chí?

## 11. Câu hỏi ôn tập

### Câu 1

Trong mô hình khuếch tán, quá trình nào biến ảnh sạch thành trạng thái nhiễu dần dần?

A. Quá trình tiến $Q$  
B. Quá trình đảo ngược $P_\theta$  
C. Bộ phân biệt của GAN  
D. Giải mã tự hồi quy  

**Đáp án:** A. **Giải thích:** $Q(x_t\mid x_{t-1})$ mô tả việc thêm nhiễu tiến dần; $P_\theta$ đi theo hướng khử nhiễu, còn GAN và giải mã tự hồi quy là cách tiếp cận khác.

### Câu 2

Khi lấy mẫu ảnh mới từ mô hình khuếch tán, trạng thái khởi tạo thường là gì?

A. Một ảnh sạch được chọn từ tập huấn luyện  
B. Một mẫu nhiễu Gaussian $x_T$  
C. Một nhãn lớp do bộ phân biệt dự đoán  
D. Một ảnh đã được khử nhiễu hoàn chỉnh  

**Đáp án:** B. **Giải thích:** Lấy mẫu bắt đầu bằng nhiễu Gaussian rồi dùng các chuyển tiếp ngược để đi đến ảnh; ảnh sạch thuộc tập huấn luyện dùng trong học quá trình tiến.

### Câu 3

Trong DDPM ban đầu, vai trò phù hợp của $\beta_t$ là gì?

A. Nhãn lớp của ảnh tại bước $t$  
B. Số lượng ảnh trong tập dữ liệu  
C. Siêu tham số xác định mức nhiễu của bước $t$  
D. Điểm FID của mẫu được sinh  

**Đáp án:** C. **Giải thích:** $\beta_t$ điều khiển phương sai nhiễu được thêm ở bước $t$; nó không phải nhãn, số lượng dữ liệu hay thước đo chất lượng.

### Câu 4

Phát biểu nào đúng về ELBO và đánh giá xác suất dữ liệu? (chọn nhiều)

A. ELBO liên quan đến log xác suất và có thể dùng làm mục tiêu huấn luyện biến phân.  
B. Cực đại hóa ELBO bảo đảm mô hình có log-likelihood tốt nhất trong mọi họ mô hình.  
C. Mô hình khuếch tán có thể ước lượng xác suất dữ liệu qua các đại lượng biến phân.  
D. Chất lượng ảnh cao tự nó chứng minh xác suất dữ liệu được ước lượng chính xác.  

**Đáp án:** A, C. **Giải thích:** ELBO là cận dưới liên quan đến log xác suất và hỗ trợ huấn luyện; nó không bảo đảm đứng đầu về likelihood. Chất lượng cảm nhận của ảnh cũng không thay thế đánh giá xác suất.

### Câu 5

Trong một chuỗi Markov khuếch tán tiến, trạng thái kế tiếp được mô tả dựa trên trạng thái hiện tại. Đúng hay sai: trạng thái kế tiếp được lấy độc lập hoàn toàn với trạng thái hiện tại.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tính Markov nói rằng trạng thái kế tiếp phụ thuộc trạng thái hiện tại; nó không độc lập với trạng thái ấy.

### Câu 6

Trong bài báo DDPM, kết quả tốt nhất trên CIFAR-10 vô điều kiện được báo cáo với Inception Score 9.46 và FID 3.17. Hai con số này nên được hiểu thế nào?

A. Là các kết quả được báo cáo trong cấu hình nghiên cứu đó, không phải bảo đảm cho mọi triển khai.  
B. Là ngưỡng cố định mà mọi mô hình khuếch tán phải đạt được.  
C. Là tham số $\beta_t$ dùng trong mọi bước tiến.  
D. Là log-likelihood chính xác của từng ảnh trong CIFAR-10.  

**Đáp án:** A. **Giải thích:** Đây là điểm số được báo cáo trong bối cảnh thí nghiệm của bài báo, không phải định luật hay tham số của quy trình.

### Câu 7

Vì sao mô hình khuếch tán có thể tạo ảnh chất lượng cao nhưng vẫn chưa phải lựa chọn cạnh tranh nhất cho log-likelihood?

**Đáp án:** Chất lượng cảm nhận của mẫu và độ chính xác của xác suất dữ liệu đo hai khía cạnh khác nhau. Một mô hình có thể sinh ảnh trông tốt nhưng vẫn có log-likelihood kém hơn các mô hình chuyên về likelihood.

## 12. Tóm tắt kiến thức

- Mô hình khuếch tán sinh dữ liệu bằng cách học đảo ngược chuỗi thêm nhiễu.
- Quá trình tiến $Q$ đưa $x_0$ đến nhiễu; quá trình ngược $P_\theta$ đưa nhiễu về mẫu ảnh.
- Có thể lấy mẫu $x_t$ trực tiếp từ $x_0$ theo lịch nhiễu, thuận tiện cho huấn luyện.
- ELBO là cận dưới liên quan đến log xác suất và là một mục tiêu biến phân, không bảo đảm likelihood tốt nhất.
- DDPM báo cáo mẫu chất lượng cao, đồng thời cho thấy chất lượng cảm nhận và khả năng đánh giá xác suất có thể khác nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Mô hình khuếch tán: từ DDPM đến Stable Diffusion
- Denoising Diffusion Probabilistic Models
- Evidence Lower Bound
- Chuỗi Markov và phân phối Gaussian

## 14. Bài học tiếp theo

Tiếp theo học [Quá trình khuếch tán tiến](./02-qua-trinh-khuech-tan-tien.md) để hiểu rõ cách lịch nhiễu biến dữ liệu sạch thành các trạng thái nhiễu có thể tính toán.
