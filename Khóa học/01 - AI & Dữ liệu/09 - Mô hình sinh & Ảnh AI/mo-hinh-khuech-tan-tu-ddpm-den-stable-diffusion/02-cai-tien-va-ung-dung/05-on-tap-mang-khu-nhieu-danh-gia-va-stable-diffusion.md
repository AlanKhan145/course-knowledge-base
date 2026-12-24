---
id: "diff--11"
title: "Ôn tập: Mạng khử nhiễu, đánh giá và Stable Diffusion"
description: "Hệ thống hóa cách mạng khử nhiễu dùng thời gian, cách đánh giá ảnh sinh và cách Stable Diffusion tạo ảnh có điều kiện trong không gian ẩn."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "stable-diffusion", "danh-gia-anh"]
objectives:
  - "Giải thích vì sao DDPM dự đoán nhiễu và đưa bước thời gian vào mạng bằng mã hóa."
  - "So sánh mục tiêu mất mát, phương sai cố định và phương sai được học."
  - "Phân biệt FID, Inception Score và nội suy trong đánh giá ảnh sinh."
  - "Mô tả khuếch tán trong không gian ẩn và vai trò của điều kiện văn bản."
prerequisites:
  - "Sinh ảnh theo văn bản và classifier-free guidance"
assessment: true
---

# Ôn tập: Mạng khử nhiễu, đánh giá và Stable Diffusion
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối kiến trúc mạng khử nhiễu, đánh giá mẫu sinh và Stable Diffusion thành một mạch kiến thức. Nắm được mối liên hệ giúp bạn chọn cách biểu diễn thời gian, đọc chỉ số có phê phán và hiểu vì sao khuếch tán trong không gian ẩn giảm chi phí.

## 1. Tổng quan

Module này đi từ mạng khử nhiễu đến cách đánh giá ảnh và ứng dụng sinh ảnh có điều kiện. Mạng phải biết ảnh đang ở mức nhiễu nào; nếu bỏ thông tin bước thời gian, cùng một đầu vào có thể đòi hỏi những phép khử nhiễu khác nhau. Các bài về đánh giá giúp nhìn chất lượng từ nhiều góc: độ gần với phân bố ảnh thật, độ đa dạng, và tính liên tục của phép nội suy.

Stable Diffusion đưa quá trình khuếch tán vào không gian ẩn được bộ mã hóa tạo ra. Nhờ làm việc trên biểu diễn gọn hơn, mô hình giảm gánh nặng tính toán so với khuếch tán trực tiếp trên ảnh độ phân giải cao. Bài ôn tập hệ thống thuật ngữ, chỉ ra các cặp dễ nhầm và kiểm tra khả năng áp dụng kiến thức vào tình huống.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của dự đoán nhiễu và mã hóa bước thời gian trong mạng khử nhiễu.
- [ ] So sánh phương sai cố định với phương sai được học và mục tiêu mất mát biến phân với mục tiêu đơn giản.
- [ ] Phân biệt ý nghĩa của FID, Inception Score và nội suy.
- [ ] Mô tả luồng mã hóa, khuếch tán trong không gian ẩn và điều kiện hóa bằng văn bản.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Mạng khử nhiễu và mã hóa bước thời gian](./01-mang-khu-nhieu-va-ma-hoa-buoc-thoi-gian.md), [Đánh giá chất lượng ảnh sinh: FID, Inception Score và nội suy](./02-danh-gia-chat-luong-anh-sinh-fid-inception-score-va.md), và [Stable Diffusion: khuếch tán trong không gian ẩn](./03-stable-diffusion-khuech-tan-trong-khong-gian-an.md). Bài gần nhất là [Sinh ảnh theo văn bản và classifier-free guidance](./04-sinh-anh-theo-van-ban-va-classifier-free-guidance.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Ảnh sạch và lịch nhiễu"] --> B["Mạng dự đoán nhiễu"]
B --> C["Mã hóa bước thời gian"]
C --> D["Lấy mẫu ngược"]
D --> E["Đánh giá FID và IS"]
D --> F["Nội suy trong không gian ẩn"]
F --> G["Mã hóa ảnh"]
G --> H["Khuếch tán tiềm ẩn"]
H --> I["Điều kiện văn bản và CFG"]
```

Lịch nhiễu xác định mức nhiễu tương ứng với mỗi thời điểm. Mạng dự đoán nhiễu dựa trên ảnh nhiễu và mã thời gian, rồi quy trình lấy mẫu lặp lại phép khử nhiễu. FID và Inception Score đo các khía cạnh khác nhau của tập mẫu, còn nội suy cho biết chuyển tiếp giữa các biểu diễn có mượt và hợp lý không. Stable Diffusion chuyển sang biểu diễn tiềm ẩn; văn bản có thể điều kiện hóa quá trình qua cơ chế chú ý, còn classifier-free guidance điều chỉnh mức độ bám theo điều kiện.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Forward process** (quá trình tiến) | Quá trình cố định dần thêm nhiễu Gaussian vào dữ liệu theo lịch phương sai beta_t. | Ảnh rõ dần trở thành nhiễu gần chuẩn. |
| **Reverse process** (quá trình ngược) | Chuỗi chuyển tiếp được học để biến trạng thái nhiễu thành ảnh có cấu trúc. | Từ x_T lấy mẫu lần lượt về x_0. |
| **Variance schedule** (lịch phương sai) | Dãy beta_t quy định lượng nhiễu thêm ở từng bước; alpha_t = 1 - beta_t và alpha_bar_t là tích các alpha đến t. | Beta_t tăng thì mức nhiễu mỗi bước có thể tăng. |
| **Fixed variance** (phương sai cố định) | Giữ phương sai chuyển tiếp ngược ở giá trị quy định thay vì yêu cầu mạng dự đoán nó. | Mạng tập trung dự đoán nhiễu, giảm số đại lượng cần học. |
| **Mean estimation** (ước lượng trung bình) | Cách tham số hóa chuyển tiếp ngược bằng cách dự đoán trung bình có điều kiện của trạng thái trước. | Có thể biểu diễn trung bình qua dự đoán nhiễu epsilon. |
| **Noise prediction** (dự đoán nhiễu) | Mạng epsilon_theta(x_t,t) ước lượng nhiễu đã trộn vào x_0 để tạo x_t. | Mục tiêu đơn giản là bình phương sai khác giữa epsilon và epsilon dự đoán. |
| **Simplified objective** (mục tiêu đơn giản hóa) | Mục tiêu lấy mẫu thời điểm t và tối thiểu hóa sai số bình phương dự đoán nhiễu, bỏ trọng số của một số hạng trong cận biến phân. | Sai số giữa epsilon và epsilon_theta(x_t,t) được bình phương rồi lấy trung bình. |
| **Positional encoding** (mã hóa vị trí/thời gian) | Ánh xạ chỉ số thời gian thành biểu diễn nhiều chiều để mạng phân biệt các bước. | Mã hóa sin-cos đưa t vào U-Net. |
| **Self-attention** (chú ý nội tại) | Cơ chế cho phép các vị trí trong biểu diễn trao đổi thông tin để mô hình hóa quan hệ. | Đặc trưng ở các vùng ảnh có thể tham chiếu lẫn nhau. |
| **FID** (khoảng cách Inception Fréchet) | So sánh thống kê đặc trưng của ảnh thật và ảnh sinh; điểm thấp hơn thường biểu thị hai phân bố gần nhau hơn trong cách đo này. | Dùng để đối chiếu tập ảnh sinh với tập tham chiếu. |
| **Inception Score** (điểm Inception) | Đánh giá dựa trên dự đoán lớp của bộ phân loại: ảnh riêng lẻ nên rõ lớp, tập ảnh nên đa dạng lớp. | Điểm cao có thể phản ánh ảnh rõ và phong phú theo lớp. |
| **Interpolation** (nội suy) | Kết hợp hai biểu diễn tiềm ẩn rồi giải mã để xem các thuộc tính chuyển tiếp ra sao. | Trộn hai mã ảnh để quan sát thay đổi tư thế. |
| **Latent space** (không gian tiềm ẩn) | Không gian biểu diễn gọn do bộ mã hóa tạo ra, nơi mô hình có thể thực hiện khuếch tán. | Mã ảnh nhỏ hơn ảnh điểm ảnh đầu vào. |
| **Conditional generation** (sinh có điều kiện) | Sinh mẫu dựa trên thông tin bổ sung như văn bản hoặc hộp giới hạn. | Prompt mô tả một cảnh làm điều kiện cho ảnh. |
| **Attention mechanism** (cơ chế chú ý) | Cách đưa thông tin điều kiện vào mạng để đặc trưng ảnh có thể sử dụng ngữ cảnh liên quan. | Token văn bản định hướng vùng ảnh cần tạo. |
| **Classifier-free guidance** (hướng dẫn không cần bộ phân loại) | Kết hợp dự đoán có điều kiện và không điều kiện để điều chỉnh độ bám theo prompt. | Tăng hệ số hướng dẫn thường làm ảnh bám prompt mạnh hơn, đồng thời có thể ảnh hưởng độ tự nhiên. |
| **GAN** (mạng đối sinh) | Mô hình sinh học qua cạnh tranh giữa bộ sinh và bộ phân biệt; trong so sánh module, thường lấy mẫu nhanh hơn vì không phải khử nhiễu tuần tự nhiều bước. | Dùng làm mốc so sánh tốc độ và độ ổn định huấn luyện. |
| **Denoising score matching** (khớp điểm khử nhiễu) | Cách học thông tin hướng về vùng dữ liệu có xác suất cao bằng cách khử nhiễu ở nhiều mức. | Dự đoán nhiễu ở các t khác nhau có liên hệ với mục tiêu này. |
| **Progressive generation** (sinh ảnh tiến triển) | Ảnh được hình thành dần trong các bước ngược, thường hiện cấu trúc lớn trước rồi mới đến chi tiết. | Các bước đầu cho thấy bố cục, bước sau làm rõ kết cấu. |

Mạng dùng chung tham số theo thời gian có thể xử lý nhiều mức nhiễu mà không cần một mạng riêng cho mỗi t. Mã hóa t giúp mạng nhận tín hiệu thời gian trong không gian nhiều chiều. Trong DDPM, một cách học phổ biến là khôi phục epsilon; với biểu diễn tiến, ta có $x_t = \sqrt{\bar{\alpha}_t}x_0 + \sqrt{1-\bar{\alpha}_t}\epsilon$. Mục tiêu đơn giản hóa là dự đoán epsilon bằng sai số bình phương.

Stable Diffusion không phải tên chung cho mọi mô hình khuếch tán. Điểm phân biệt trong module là khuếch tán diễn ra trên biểu diễn tiềm ẩn thay vì trực tiếp trên toàn bộ ảnh. Cơ chế chú ý đưa điều kiện như văn bản vào mạng, còn đánh giá vẫn cần nhiều phép đo vì một điểm số riêng không mô tả toàn bộ chất lượng.

## 6. Ví dụ minh họa

**Ví dụ minh họa: chọn biểu diễn thời gian.** Một nhóm đề xuất huấn luyện một MLP riêng cho mỗi t. Nếu có nhiều bước, số mạng và tham số riêng tăng theo số bước, gây khó mở rộng. Ta có thể dùng một mạng chung, đưa t qua positional encoding rồi kết hợp mã thời gian với đặc trưng ảnh. Self-attention có thể hỗ trợ mô hình hóa quan hệ giữa các vị trí; nó không thay thế vai trò chỉ rõ thời điểm của mã t.

**Ví dụ minh họa: đọc mục tiêu mất mát.** Với ảnh sạch x_0, chọn t và nhiễu Gaussian epsilon, ta tạo x_t theo công thức đóng. Mạng nhận (x_t,t) và dự đoán epsilon_theta. Nếu đề hỏi đại lượng bị phạt trong mục tiêu đơn giản, đáp án là sai khác giữa nhiễu đã lấy mẫu và nhiễu dự đoán, không phải sai khác trực tiếp giữa ảnh sạch và ảnh sinh. Phương sai chuyển tiếp ngược có thể được cố định để giảm gánh nặng học; điều đó không có nghĩa toàn bộ quy trình không còn ngẫu nhiên.

**Ví dụ minh họa: chọn chỉ số đánh giá.** Nếu muốn so phân bố đặc trưng của ảnh sinh với ảnh tham chiếu, FID phù hợp hơn. Nếu muốn xem ảnh riêng lẻ có rõ lớp và tập ảnh có đa dạng lớp theo bộ phân loại hay không, Inception Score liên quan hơn. Không thể kết luận một mô hình tốt toàn diện chỉ vì một chỉ số có vẻ thuận lợi; cần xét cách tạo tập tham chiếu, độ đa dạng và mục tiêu sử dụng.

## 7. Những lỗi thường gặp

- **Mạng chung có mã thời gian** và **mạng riêng cho từng thời điểm**: phương án thứ nhất chia sẻ trọng số và điều kiện hóa theo t; phương án thứ hai cần nhiều mạng hoặc nhiều đầu riêng, khó mở rộng khi số bước lớn.
- **Dự đoán trung bình** và **dự đoán nhiễu**: đây là các cách tham số hóa liên hệ với nhau, nhưng mục tiêu đơn giản hóa thường viết trực tiếp theo epsilon.
- **Phương sai cố định** và **phương sai học được**: cố định giảm số tham số cần học; học phương sai tăng tính linh hoạt nhưng có thể làm huấn luyện khó ổn định hơn trong thiết lập DDPM được mô tả.
- **FID** và **Inception Score**: FID so thống kê đặc trưng giữa hai tập; Inception Score dựa trên độ chắc chắn phân lớp từng ảnh và độ đa dạng dự đoán của tập.
- **Nội suy** và **lấy mẫu ngẫu nhiên**: nội suy bắt đầu từ mã của các ảnh nguồn; lấy mẫu ngẫu nhiên bắt đầu từ nhiễu theo prior.
- **Ảnh điểm ảnh** và **không gian tiềm ẩn**: Stable Diffusion khuếch tán trong latent để giảm tính toán; bộ giải mã đưa kết quả trở về miền ảnh.
- **Tốc độ** và **độ ổn định**: lấy mẫu khuếch tán tuần tự có thể chậm hơn GAN, dù huấn luyện thường ổn định và dễ kiểm soát hơn trong so sánh khái quát của module.

## 8. Câu hỏi ôn tập

### Câu 1

Trong một DDPM, vì sao mạng nhận thêm chỉ số thời gian t?

A. Vì cùng một mức nhiễu cần được thêm lại ở mỗi lần suy luận  
B. Vì phép khử nhiễu cần thay đổi theo mức nhiễu của trạng thái hiện tại  
C. Vì t thay thế hoàn toàn cho ảnh x_t trong đầu vào  
D. Vì t cho biết lớp đối tượng cần sinh mà không cần prompt  

**Đáp án:** B. **Giải thích:** Mức nhiễu khác nhau đòi hỏi phép khử nhiễu khác nhau. A nhầm chiều tiến và ngược, C bỏ mất dữ liệu ảnh, D nhầm thời gian với nhãn điều kiện.

### Câu 2

Cách nào giúp một mạng dùng chung tham số xử lý nhiều bước thời gian?

A. Tạo một mạng đầy đủ riêng cho từng t  
B. Bỏ t khỏi đầu vào để mạng tự suy ra chính xác mọi thời điểm  
C. Đưa t qua mã hóa vị trí rồi cấp biểu diễn đó cho mạng  
D. Thay t bằng nhãn lớp của bộ phân loại ảnh  

**Đáp án:** C. **Giải thích:** Mã hóa vị trí đưa thông tin t vào biểu diễn nhiều chiều. A lặp tham số và khó mở rộng, B làm mất điều kiện thời gian, D thay đổi ý nghĩa của đầu vào.

### Câu 3

Mục tiêu đơn giản hóa nào phù hợp với cách DDPM dự đoán nhiễu?

A. $L = \|\epsilon - \epsilon_\theta(x_t,t)\|^2$  
B. $L = \|x_t - t\|^2$  
C. $L = \|\beta_t - \alpha_t\|^2$  
D. $L = \|x_0 - t\|^2$  

**Đáp án:** A. **Giải thích:** Mạng được huấn luyện để khớp nhiễu đã thêm. B, C và D không so sánh nhiễu thật với nhiễu dự đoán.

### Câu 4

Phát biểu nào đúng về cố định phương sai chuyển tiếp ngược?

A. Nó khiến toàn bộ quá trình ngược trở thành tất định  
B. Nó buộc mạng dự đoán ảnh sạch trực tiếp ở mọi bước  
C. Nó làm lịch phương sai tiến không còn cần thiết  
D. Nó giảm đại lượng cần học, nhưng trạng thái lấy mẫu vẫn có thể chứa nhiễu ngẫu nhiên  

**Đáp án:** D. **Giải thích:** Cố định phương sai không đồng nghĩa loại bỏ mọi ngẫu nhiên. A phóng đại hệ quả, B nhầm tham số hóa, C nhầm lịch tiến với phương sai ngược.

### Câu 5

Vì sao dùng một mạng riêng biệt cho mỗi bước t là khó mở rộng?

A. Mỗi mạng chỉ có thể nhận ảnh màu  
B. Số mạng và phần tham số riêng tăng theo số bước thời gian  
C. Cách đó không thể dùng hàm mất mát  
D. Các mạng riêng buộc phải dùng cùng một nhiễu đầu vào  

**Đáp án:** B. **Giải thích:** Khi có nhiều bước, cần nhiều mô hình hoặc nhiều phần đầu ra riêng, tốn tài nguyên. Các lựa chọn còn lại không phải hệ quả tất yếu của cách thiết kế này.

### Câu 6

Trong công thức $x_t = \sqrt{\bar{\alpha}_t}x_0 + \sqrt{1-\bar{\alpha}_t}\epsilon$, $\epsilon$ đại diện cho gì?

A. Trung bình của phân bố ảnh sạch  
B. Mã văn bản đã được mã hóa  
C. Nhiễu Gaussian được trộn vào ảnh sạch  
D. Phương sai học được của mạng ngược  

**Đáp án:** C. **Giải thích:** epsilon là nhiễu dùng để tạo trạng thái x_t. A, B và D là các đại lượng khác.

### Câu 7

Phát biểu nào đúng về việc dự đoán nhiễu thay vì dự đoán trung bình chuyển tiếp?

A. Đây là một cách tham số hóa giúp viết mục tiêu huấn luyện đơn giản theo nhiễu  
B. Nó chứng minh rằng mô hình không cần ảnh đầu vào  
C. Nó biến quá trình ngược thành mạng phân loại  
D. Nó khiến mọi bước t dùng cùng một lượng nhiễu  

**Đáp án:** A. **Giải thích:** Dự đoán epsilon liên hệ với cách biểu diễn trung bình và cho phép dùng sai số bình phương đơn giản. B, C, D đều không theo từ lựa chọn này.

### Câu 8

FID thường được dùng để làm gì?

A. Đếm chính xác số ảnh trùng lặp trong tập sinh  
B. Đo số bước cần để huấn luyện mạng  
C. Đo độ bám prompt trên từng token  
D. So sánh thống kê đặc trưng giữa ảnh sinh và ảnh tham chiếu  

**Đáp án:** D. **Giải thích:** FID so phân bố đặc trưng của hai tập ảnh. Nó không trực tiếp đo ba đại lượng còn lại.

### Câu 9

Inception Score có cách nhìn nào đặc trưng?

A. Chỉ đo độ giống pixel giữa ảnh sinh và ảnh thật  
B. Xét độ chắc chắn phân lớp của ảnh riêng lẻ và độ đa dạng lớp của tập  
C. Đếm số bước khuếch tán đã chạy  
D. So sánh dung lượng file ảnh nén  

**Đáp án:** B. **Giải thích:** IS kết hợp tính rõ lớp ở từng ảnh với độ đa dạng dự đoán của toàn tập. A, C, D không phải định nghĩa của chỉ số.

### Câu 10

Giả sử một nhóm muốn tạo ảnh từ prompt nhưng giảm chi phí so với chạy khuếch tán trực tiếp trên ảnh lớn. Thành phần nào của Stable Diffusion hỗ trợ mục tiêu đó?

A. Thay toàn bộ mạng bằng bộ phân loại lớp  
B. Chỉ lưu prompt mà không mã hóa ảnh  
C. Mã hóa ảnh sang không gian tiềm ẩn rồi khuếch tán tại đó  
D. Tạo riêng một GAN cho mỗi từ trong prompt  

**Đáp án:** C. **Giải thích:** Không gian tiềm ẩn là biểu diễn gọn hơn để thực hiện quá trình khuếch tán. Các lựa chọn khác không mô tả cơ chế này.

### Câu 11

Giả sử cần khảo sát cách thuộc tính thay đổi giữa hai ảnh nguồn bằng cách trộn biểu diễn của chúng rồi giải mã. Đó là kỹ thuật nào?

A. Nội suy trong không gian tiềm ẩn  
B. Cố định phương sai chuyển tiếp  
C. Tính Inception Score  
D. Huấn luyện một mạng cho từng thời điểm  

**Đáp án:** A. **Giải thích:** Nội suy trộn các biểu diễn nguồn và giải mã kết quả. B liên quan tham số nhiễu, C là đánh giá, D là thiết kế mạng.

### Câu 12

Đúng hay sai: Khuếch tán thường cần nhiều bước lấy mẫu tuần tự nên có thể chậm hơn GAN, dù có thể ổn định và dễ huấn luyện hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là đánh đổi khái quát được nêu trong module; tốc độ thực tế phụ thuộc thiết kế và triển khai.

### Câu 13

Đúng hay sai: Cơ chế chú ý có thể giúp mô hình dùng thông tin điều kiện như văn bản khi tạo ảnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Attention có thể kết nối đặc trưng ảnh với thông tin điều kiện. Nó không có nghĩa mọi mô hình khuếch tán đều bắt buộc dùng cùng một cấu hình chú ý.

### Câu 14

Nêu hai lợi ích của việc thực hiện khuếch tán trong không gian tiềm ẩn.

**Đáp án:** Biểu diễn tiềm ẩn gọn hơn giúp giảm chi phí tính toán. Nó cũng cho phép mô hình tập trung xử lý biểu diễn có cấu trúc thay vì trực tiếp thao tác trên toàn bộ ảnh điểm ảnh.

### Câu 15

Vì sao không nên kết luận chất lượng mô hình chỉ từ một chỉ số đánh giá?

**Đáp án:** Mỗi chỉ số phản ánh một khía cạnh và phụ thuộc cách xây dựng tập tham chiếu hoặc bộ phân loại. Cần kết hợp chỉ số với kiểm tra độ đa dạng, tính hợp lý và mục tiêu sử dụng.

## 9. Tóm tắt kiến thức

- Mạng khử nhiễu cần biết t để điều chỉnh phép dự đoán theo mức nhiễu hiện tại.
- Positional encoding giúp đưa thời gian vào một mạng dùng chung; self-attention mô hình hóa quan hệ giữa các đặc trưng.
- DDPM có thể dự đoán nhiễu epsilon với mục tiêu sai số bình phương đơn giản; phương sai cố định giảm đại lượng cần học.
- FID so thống kê đặc trưng giữa hai tập, còn Inception Score xét độ rõ lớp và độ đa dạng dự đoán.
- Nội suy khảo sát chuyển tiếp giữa các biểu diễn; nó khác với lấy mẫu ngẫu nhiên từ nhiễu.
- Stable Diffusion khuếch tán trong không gian tiềm ẩn và dùng điều kiện như văn bản để định hướng ảnh.
- Khuếch tán có lợi thế về độ ổn định huấn luyện nhưng lấy mẫu tuần tự có thể chậm hơn GAN.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo gợi ý là thực hành sinh ảnh bằng thư viện diffusers, sau đó so sánh quy trình và đặc điểm lấy mẫu với GAN.
