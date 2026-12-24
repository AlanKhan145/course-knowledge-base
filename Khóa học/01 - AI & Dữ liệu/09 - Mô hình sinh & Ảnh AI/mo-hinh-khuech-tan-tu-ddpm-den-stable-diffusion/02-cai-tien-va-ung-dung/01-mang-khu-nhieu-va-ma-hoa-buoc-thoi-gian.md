---
id: "diff--07"
title: "Mạng khử nhiễu và mã hóa bước thời gian"
description: "Giải thích cách mạng khử nhiễu dự đoán nhiễu và sử dụng mã hóa thời gian để phục vụ mọi bước khuếch tán."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "unet", "time-embedding"]
objectives:
  - "Giải thích vì sao DDPM dự đoán nhiễu thay vì trực tiếp dự đoán trung bình."
  - "Viết lại trạng thái nhiễu hóa x_t và hàm mất mát đơn giản hóa."
  - "So sánh mạng riêng từng bước thời gian với mạng dùng mã hóa thời gian."
  - "Mô tả vai trò của U-Net, skip connection, attention và sinusoidal time embedding."
prerequisites:
  - "Ôn tập: Nền tảng mô hình khuếch tán"
assessment: true
---

# Mạng khử nhiễu và mã hóa bước thời gian
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích mạng khử nhiễu nhận biết mức nhiễu hiện tại ra sao và vì sao DDPM thường huấn luyện mạng dự đoán nhiễu. Mã hóa bước thời gian cho phép một mạng dùng chung xử lý nhiều mức nhiễu thay vì cần một mạng riêng cho mỗi bước.

## 1. Tổng quan
Trong quá trình sinh ảnh, mô hình bắt đầu từ nhiễu và lặp lại việc ước lượng rồi loại bỏ nhiễu. Cùng một ảnh đầu vào có thể đang ở bước rất nhiễu hoặc gần ảnh sạch, nên mạng cần biết bước thời gian hiện tại. DDPM đơn giản hóa mục tiêu huấn luyện bằng cách dự đoán nhiễu đã được thêm vào ảnh. Bài này nối kiến thức về quá trình ngược với kiến trúc mạng khử nhiễu; bài đánh giá kế tiếp sẽ bàn cách đo chất lượng ảnh sinh.

## 2. Mục tiêu học tập
- [ ] Giải thích vì sao DDPM dự đoán nhiễu thay vì trực tiếp dự đoán trung bình.
- [ ] Viết lại trạng thái nhiễu hóa $x_t$ và hàm mất mát đơn giản hóa.
- [ ] So sánh mạng riêng từng bước thời gian với mạng dùng mã hóa thời gian.
- [ ] Mô tả vai trò của U-Net, skip connection, attention và sinusoidal time embedding.

## 3. Kiến thức cần chuẩn bị
Đọc [Ôn tập: Nền tảng mô hình khuếch tán](../01-nen-tang-khuech-tan/06-on-tap-nen-tang-mo-hinh-khuech-tan.md). Hai ý cần nhớ: quá trình tiến thêm nhiễu theo lịch beta_t; quá trình ngược dùng mạng để ước lượng thành phần cần thiết nhằm đi từ $x_t$ về trạng thái ít nhiễu hơn. Ký hiệu ở đây là $\alpha_t=1-\beta_t$ và $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$.

## 4. Thử đoán trước
1. Vì sao mạng cần nhận cả ảnh nhiễu lẫn chỉ số bước thời gian?
2. Nếu mỗi bước có mạng riêng, điều gì xảy ra khi số bước tăng lên?
3. Dự đoán nhiễu có thể giúp tính trung bình của bước ngược như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Từ dự đoán trung bình đến dự đoán nhiễu
Trong mô tả xác suất của bước ngược, ta có thể tham số hóa phân phối bằng trung bình $\mu_\theta(x_t,t)$ và phương sai. Một lựa chọn ban đầu là huấn luyện mạng dự đoán trung bình. Tuy nhiên, DDPM nhận thấy có thể biểu diễn trung bình qua lượng nhiễu được thêm vào lúc tạo $x_t$. Vì vậy mạng dự đoán $\epsilon$ dễ huấn luyện hơn trong mục tiêu đơn giản hóa.

Phương sai của bước ngược có thể được cố định theo lịch, chẳng hạn chọn $\beta_t$, thay vì yêu cầu mạng học thêm các tham số phương sai. Cách này giảm phần cần ước lượng và giảm độ phức tạp. Phương sai cố định là lựa chọn thiết kế của mô hình; nó không có nghĩa mọi biến ngẫu nhiên trong quá trình sinh đều bị loại bỏ.

### 5.2. Biểu diễn trạng thái nhiễu hóa
Với ảnh sạch $x_0$ và nhiễu chuẩn $\epsilon\sim\mathcal{N}(0,I)$, trạng thái ở bước $t$ có thể lấy trực tiếp:

$$x_t=\sqrt{\bar{\alpha}_t}x_0+\sqrt{1-\bar{\alpha}_t}\epsilon.$$

Do đó một lần lấy mẫu huấn luyện không nhất thiết phải mô phỏng lần lượt mọi bước tiến. Ta chọn $t$, lấy nhiễu, rồi tính $x_t$ từ công thức. Mạng $\epsilon_\theta(x_t,t)$ nhận trạng thái đó và thời gian, rồi dự đoán nhiễu đã thêm.

### 5.3. Mục tiêu mất mát đơn giản
Mục tiêu đơn giản thường dùng là sai số bình phương giữa nhiễu thật và nhiễu dự đoán:

$$L_{simple}=\mathbb{E}_{x_0,\epsilon,t}\left[\left\|\epsilon-\epsilon_\theta(x_t,t)\right\|^2\right].$$

Khi đã ước lượng $\epsilon$, có thể suy ra một ước lượng ảnh sạch: $\hat{x}_0=(x_t-\sqrt{1-\bar{\alpha}_t}\epsilon_\theta(x_t,t))/\sqrt{\bar{\alpha}_t}$. Từ đó công thức DDPM liên hệ dự đoán này với trung bình của phân phối ngược. Như vậy, mạng không cần trực tiếp xuất ra $\mu$ để sampler dùng được.

Việc viết lại mục tiêu tạo một bài toán hồi quy dễ hiểu: đưa ảnh nhiễu và thời gian vào, so sánh nhiễu dự đoán với nhiễu đã lấy mẫu. Mục tiêu này thường được chọn vì đơn giản và có hành vi huấn luyện ổn định; không nên diễn giải thành cam kết rằng mọi thiết lập đều cho mẫu tốt hơn hoặc gradient luôn có phương sai thấp hơn.

### 5.4. Vì sao phải điều kiện hóa theo thời gian
Một $x_t$ ở đầu lịch nhiễu chứa ít cấu trúc ảnh hơn một $x_t$ ở cuối lịch. Nếu chỉ nhìn ảnh mà không biết $t$, mạng phải suy đoán mức nhiễu. Cung cấp thời gian giúp mạng chọn cách khử nhiễu phù hợp.

```mermaid
flowchart LR
A["Ảnh sạch x0"] --> B["Thêm nhiễu theo t"]
C["Bước thời gian t"] --> D["Mã hóa thời gian"]
B --> E["Mạng khử nhiễu"]
D --> E
E --> F["Nhiễu dự đoán"]
```

### 5.5. Mạng dùng chung và mã hóa bước thời gian
Một cách ngây thơ là huấn luyện mạng riêng cho từng $t$. Ghi chú đưa ví dụ cấu hình 1000 bước và 1000 MLP hoặc mạng riêng, nhưng cách triển khai này không mở rộng tốt. Thay vào đó, mạng dùng chung nhận biểu diễn của $t$ như một điều kiện bổ sung.

| Cách làm | Cách xử lý thời gian | Hệ quả |
|---|---|---|
| Mạng riêng từng bước | Mỗi $t$ có phần tham số riêng | Tốn nhiều tham số, khó mở rộng khi số bước lớn |
| Mạng dùng chung, không mã hóa | Đưa số $t$ thô vào mạng | Mạng có thể khó học quan hệ thời gian hữu ích |
| Mạng dùng chung, có mã hóa | Biến $t$ thành vector đặc trưng rồi trộn vào mạng | Chia sẻ phần lớn tham số và biểu diễn thời gian rõ hơn |

**Positional encoding** (mã hóa vị trí) chuyển số bước thành vector nhiều chiều. Với **sinusoidal time embedding** (mã hóa thời gian hình sin), các thành phần vector dùng sin và cos ở nhiều tần số. Cách này giúp phân biệt các bước và cung cấp cấu trúc về khoảng cách thời gian; không phải một bảo đảm tuyệt đối rằng không mất thông tin.

### 5.6. U-Net, skip connection và attention
**U-Net** là kiến trúc encoder-decoder thường dùng cho ảnh. Nhánh encoder giảm độ phân giải để gom ngữ cảnh; nhánh decoder khôi phục độ phân giải để dự đoán nhiễu tại từng vị trí. **Skip connection** (kết nối tắt) nối đặc trưng ở độ phân giải tương ứng giữa hai nhánh, giúp decoder nhận lại chi tiết không gian đã có ở encoder.

**Self-attention** (tự chú ý) cho phép vị trí trong đặc trưng trao đổi thông tin với các vị trí khác. Nó có thể giúp mô hình hóa quan hệ xa trong ảnh. Mã thời gian thường được chiếu thành đặc trưng rồi thêm hoặc đưa vào các khối mạng; attention không phải cách duy nhất để đưa thời gian vào mạng. Attention cũng không có nghĩa mạng phải giữ một bản riêng cho mỗi bước.

## 6. Giải thích chi tiết

### 6.1. Tính tay một trạng thái nhiễu
Giả sử trong ví dụ minh họa một pixel ảnh sạch có giá trị $x_0=2$, một lần lấy nhiễu cho $\epsilon=-1$, và hệ số tại bước được chọn là $\bar{\alpha}_t=0.64$. Khi đó $\sqrt{0.64}=0.8$ và $\sqrt{1-0.64}=0.6$. Tính tay: $x_t=0.8(2)+0.6(-1)=1.0$. Mạng nhận $x_t=1.0$ cùng $t$ và cố dự đoán nhiễu $-1$. Nếu dự đoán chính xác, công thức đảo ở mục 5.3 khôi phục $x_0=2$.

Ví dụ chỉ minh họa phép toán trên một giá trị; ảnh thật là tensor nhiều chiều và nhiễu được lấy cho các phần tử. Hệ số ở ví dụ là giả định để tính tay, không phải số liệu thí nghiệm.

### 6.2. Lợi ích và giới hạn
Dự đoán nhiễu cho một mục tiêu thống nhất ở mọi thời điểm. Mạng dùng chung tránh nhân bản toàn bộ mạng cho từng $t$. Cố định phương sai cũng loại bớt phần tham số phải học. Tuy nhiên, chất lượng mẫu còn phụ thuộc lịch nhiễu, kiến trúc, dữ liệu, sampler và cách huấn luyện. Viết lại mất mát không tự động xóa mọi vấn đề tối ưu.

> [!TIP] Mẹo nhớ
> Hãy đọc $\epsilon_\theta(x_t,t)$ thành “nhiễu được dự đoán từ ảnh ở bước $t$”. Hai đầu vào có vai trò khác nhau: $x_t$ cho biết nội dung hiện tại, còn $t$ báo mức nhiễu.

> [!WARNING] Tránh nhầm
> Công thức $L_{simple}$ là mục tiêu hồi quy nhiễu. Nó không phải toàn bộ biểu thức ELBO có trọng số của DDPM, và không chứng minh chất lượng luôn tăng trong mọi thiết lập.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mạng nhận $t$ và dự đoán nhiễu có điều kiện theo $t$; không có “yếu tố” bí ẩn thay cho dự đoán này. Self-attention giúp trao đổi thông tin giữa vị trí đặc trưng, không phải cơ chế bắt buộc để liên hệ các bước thời gian. Mạng riêng từng bước là phương án minh họa hạn chế, không phải cấu hình Stable Diffusion cần 1000 mạng.

### 6.3. Mã hóa sin hoạt động trực giác ra sao
Nếu đưa chỉ số nguyên $t$ thô vào mạng, nó phải tự học cách biến con số đó thành các đặc trưng hữu ích. Vector sin-cos cung cấp nhiều biến thiên tuần hoàn ở các tần số khác nhau. Tầng chiếu tiếp theo có thể biến vector ấy thành đặc trưng phù hợp với từng khối U-Net. Trong một số kiến trúc, đặc trưng thời gian được cộng vào hoạt hóa; thiết kế cụ thể tùy mô hình.

## 7. Ví dụ minh họa
Giả sử nhóm nghiên cứu tạo dữ liệu huấn luyện từ ảnh một chiếc lá và muốn dùng một U-Net chung.

1. Lấy ảnh sạch $x_0$ và chọn một bước $t$. Lý do: huấn luyện cần bao phủ các mức nhiễu khác nhau.
2. Lấy $\epsilon$ từ phân phối chuẩn, rồi tính $x_t$ theo công thức ở mục 5.2. Lý do: có thể tạo trạng thái ở đúng bước mà không chạy cả chuỗi tiến.
3. Tính embedding từ $t$ và đưa cùng $x_t$ vào U-Net. Lý do: mạng nhận biết mức nhiễu và nội dung ảnh.
4. U-Net xuất $\epsilon_\theta(x_t,t)$; so sánh với $\epsilon$ bằng sai số bình phương. Lý do: nhiễu thật đã biết vì chính ta lấy mẫu nó.
5. Cập nhật tham số để giảm sai số. Khi lấy mẫu, dùng dự đoán nhiễu trong công thức bước ngược; phương sai có thể được giữ cố định theo lựa chọn DDPM.

## 8. Thực hành
**Đề bài:** Với $x_0=3$, $\epsilon=1$, $\bar{\alpha}_t=0.25$, hãy tính $x_t$. Sau đó mô tả đầu vào và mục tiêu của mạng. Cuối cùng, giải thích vì sao mã hóa $t$ tốt hơn một mạng độc lập cho mỗi bước.

- [ ] Tính $\sqrt{\bar{\alpha}_t}$ và $\sqrt{1-\bar{\alpha}_t}$.
- [ ] Thay các giá trị vào công thức nhiễu hóa.
- [ ] Nêu hai đầu vào của mạng và đại lượng đích.
- [ ] Nêu một lợi ích của mạng dùng chung có embedding thời gian.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $\sqrt{0.25}=0.5$ và $\sqrt{0.75}=\sqrt{3}/2\approx0.866$. Vậy $x_t=0.5(3)+0.866(1)\approx2.366$ (tính tay). Mạng nhận $x_t$ và $t$, rồi dự đoán $\epsilon$; mục tiêu là nhiễu đã lấy mẫu. Embedding thời gian giúp một mạng chia sẻ tham số xử lý nhiều bước, thay vì lưu mạng riêng cho từng bước.

</details>

## 9. Những lỗi thường gặp
- **Nhầm $\epsilon$ với $x_0$** — $\epsilon$ là nhiễu được thêm; $x_0$ là ảnh sạch. Mạng dự đoán nhiễu trong mục tiêu đơn giản.
- **Nhầm $\beta_t$ với $\bar{\alpha}_t$** — $\beta_t$ là mức phương sai nhiễu trong lịch; $\bar{\alpha}_t$ là tích các $\alpha$ đến bước $t$.
- **Nhầm cố định phương sai với cố định mọi bước lấy mẫu** — phương sai của phân phối ngược có thể được đặt theo lịch, trong khi mạng vẫn dự đoán theo ảnh và thời gian.
- **Nhầm attention với mã hóa thời gian** — attention trao đổi đặc trưng giữa vị trí; embedding biến $t$ thành điều kiện cho mạng.

## 10. Giải thích bằng lời của bạn
1. Vì sao biết $t$ giúp mạng khử nhiễu đúng mức?
2. Mạng dự đoán nhiễu hỗ trợ suy ra $x_0$ như thế nào?
3. Skip connection giữ lại thông tin nào trong U-Net?
4. Khi nào cách dùng mạng riêng cho mỗi thời điểm trở nên kém thực tế?

## 11. Câu hỏi ôn tập

### Câu 1
Trong biểu diễn trực tiếp $x_t$ từ $x_0$, nhiễu và thời gian, hệ số nào đứng trước $x_0$?

A. $\sqrt{\bar{\alpha}_t}$  
B. $\sqrt{1-\bar{\alpha}_t}$  
C. $\beta_t$  
D. $1/\alpha_t$  

**Đáp án:** A. **Giải thích:** Hệ số của ảnh sạch là $\sqrt{\bar{\alpha}_t}$; hệ số nhiễu là $\sqrt{1-\bar{\alpha}_t}$.

### Câu 2
Vì sao DDPM thường huấn luyện mạng dự đoán $\epsilon$?

A. Để xóa hoàn toàn nhu cầu lấy mẫu nhiễu trong quá trình tiến.  
B. Để dùng mục tiêu hồi quy đơn giản và liên hệ dự đoán với bước ngược.  
C. Để thay mọi phép tích chập bằng self-attention.  
D. Để mỗi bước thời gian cần một mạng độc lập.  

**Đáp án:** B. **Giải thích:** Nhiễu đã lấy mẫu là mục tiêu biết trước và dự đoán nó cho phép suy ra ước lượng $x_0$ cũng như trung bình ngược.

### Câu 3
Một mô hình có 1000 bước thời gian cần dùng phương án nào để tránh nhân bản mạng cho từng bước?

A. Bỏ hẳn thông tin thời gian khỏi đầu vào.  
B. Chỉ dùng một giá trị phương sai cho toàn bộ ảnh.  
C. Mã hóa thời gian thành vector và cung cấp cho mạng dùng chung.  
D. Huấn luyện một decoder riêng nhưng bỏ encoder.  

**Đáp án:** C. **Giải thích:** Embedding thời gian cho mạng dùng chung biết bước hiện tại mà không cần một mạng riêng cho từng bước.

### Câu 4
Mã hóa thời gian và U-Net (chọn nhiều)

A. Skip connection giúp truyền đặc trưng không gian giữa encoder và decoder.  
B. Sinusoidal embedding biến chỉ số thời gian thành vector đặc trưng.  
C. Cố định phương sai đồng nghĩa loại bỏ mọi nhiễu ngẫu nhiên khi sinh.  
D. Self-attention có thể giúp vị trí đặc trưng trao đổi thông tin.  

**Đáp án:** A, B, D. **Giải thích:** A, B và D mô tả đúng các vai trò này. C sai vì cố định phương sai không loại bỏ mọi nguồn ngẫu nhiên của quá trình sinh.

### Câu 5
Đúng hay sai: $L_{simple}$ so sánh nhiễu lấy mẫu với nhiễu mà mạng dự đoán.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là mục tiêu sai số bình phương giữa $\epsilon$ và $\epsilon_\theta(x_t,t)$.

### Câu 6
Trong U-Net khử nhiễu, vai trò chính của nhánh encoder và decoder là gì?

A. Encoder lấy nhiễu mẫu; decoder chọn chỉ số thời gian.  
B. Encoder giảm độ phân giải để gom ngữ cảnh; decoder khôi phục độ phân giải để dự đoán.  
C. Encoder dự đoán phương sai; decoder chỉ lưu ảnh sạch.  
D. Encoder và decoder cùng tạo một mạng riêng cho mỗi bước.  

**Đáp án:** B. **Giải thích:** Encoder gom đặc trưng ở nhiều mức; decoder đưa đặc trưng về kích thước không gian cần thiết cho dự đoán nhiễu.

### Câu 7
Hãy nêu công thức biểu diễn $x_t$ theo $x_0$, $\epsilon$ và $\bar{\alpha}_t$, rồi nói một lợi ích của embedding thời gian.

**Đáp án:** $x_t=\sqrt{\bar{\alpha}_t}x_0+\sqrt{1-\bar{\alpha}_t}\epsilon$. Embedding cung cấp cho mạng dùng chung thông tin về bước hiện tại mà không cần một mạng riêng cho mỗi bước.

## 12. Tóm tắt kiến thức
- Trạng thái nhiễu hóa có thể lấy trực tiếp từ $x_0$, nhiễu $\epsilon$ và $\bar{\alpha}_t$.
- Mục tiêu đơn giản huấn luyện $\epsilon_\theta(x_t,t)$ khớp với nhiễu đã thêm.
- Có thể cố định phương sai thay vì học thêm tham số phương sai.
- Embedding thời gian điều kiện hóa mạng dùng chung theo mức nhiễu.
- U-Net, skip connection và attention hỗ trợ dự đoán nhiễu trên ảnh ở nhiều độ phân giải.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa *Mô hình khuếch tán: từ DDPM đến Stable Diffusion*.
- *Denoising Diffusion Probabilistic Models*.
- U-Net.
- Sinusoidal positional encoding.

## 14. Bài học tiếp theo
Đọc [Đánh giá chất lượng ảnh sinh: FID, Inception Score và nội suy](./02-danh-gia-chat-luong-anh-sinh-fid-inception-score-va.md) để tìm hiểu cách so sánh chất lượng ảnh sinh bằng các thước đo và phép nội suy.
