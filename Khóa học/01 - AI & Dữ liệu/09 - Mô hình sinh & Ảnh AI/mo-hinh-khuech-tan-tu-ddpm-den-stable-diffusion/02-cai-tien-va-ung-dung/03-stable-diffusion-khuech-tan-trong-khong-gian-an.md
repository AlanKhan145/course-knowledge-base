---
id: "diff--09"
title: "Stable Diffusion: khuếch tán trong không gian ẩn"
description: "Giải thích cách Stable Diffusion nén ảnh vào không gian ẩn để giảm chi phí khuếch tán và nêu được lợi ích cùng giới hạn của cách làm này."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "stable-diffusion", "latent-space"]
objectives:
  - "Giải thích vai trò của bộ mã hóa và bộ giải mã trong khuếch tán không gian ẩn."
  - "So sánh khuếch tán trên ảnh với khuếch tán trong không gian ẩn."
  - "Mô tả cách điều kiện hóa bằng văn bản hoặc hộp giới hạn và vai trò của attention."
  - "Nêu được đánh đổi về chi phí, tốc độ, khả năng huấn luyện và rủi ro xã hội."
prerequisites:
  - "Đánh giá chất lượng ảnh sinh: FID, Inception Score và nội suy"
assessment: true
---

# Stable Diffusion: khuếch tán trong không gian ẩn

> [!SUMMARY] Tóm tắt nhanh
> Stable Diffusion đưa quá trình khuếch tán từ ảnh có kích thước lớn sang biểu diễn ẩn gọn hơn, nhờ đó giảm đáng kể chi phí tính toán. Bài học này giải thích đường đi từ ảnh đến ảnh sinh, cách điều kiện hóa và những đánh đổi cần cân nhắc.

## 1. Tổng quan

Các dịch vụ như OpenAI API với DALL·E và Midjourney có thể tạo ảnh đẹp, nhưng thường hạn chế quyền truy cập mô hình và khả năng tùy chỉnh. Stable Diffusion nổi bật nhờ cách thực hiện khuếch tán trên biểu diễn nén của ảnh, giúp việc huấn luyện và sinh ảnh khả thi hơn. Đây là cầu nối từ kiến thức về mạng khử nhiễu và đánh giá ảnh sang các mô hình sinh ảnh có điều kiện. Bài tiếp theo sẽ tập trung riêng vào văn bản và classifier-free guidance.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của bộ mã hóa và bộ giải mã trong khuếch tán không gian ẩn.
- [ ] So sánh khuếch tán trên ảnh với khuếch tán trong không gian ẩn.
- [ ] Mô tả cách điều kiện hóa bằng văn bản hoặc hộp giới hạn và vai trò của attention.
- [ ] Nêu được đánh đổi về chi phí, tốc độ, khả năng huấn luyện và rủi ro xã hội.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Đánh giá chất lượng ảnh sinh: FID, Inception Score và nội suy](./02-danh-gia-chat-luong-anh-sinh-fid-inception-score-va.md). Bạn nên nhớ rằng chất lượng ảnh sinh có thể được xem xét từ độ giống phân phối dữ liệu, độ đa dạng và tính hợp lý của từng ảnh. Mạng khử nhiễu nhận ảnh nhiễu cùng thông tin bước thời gian để dự đoán thành phần nhiễu; ở đây ta sẽ áp dụng ý tưởng đó lên biểu diễn nén.

## 4. Thử đoán trước

1. Nếu mô hình chỉ xử lý một biểu diễn nhỏ hơn ảnh, phần nào của quy trình có thể tiết kiệm tính toán?
2. Vì sao nén ảnh trước khi khuếch tán có thể làm mất một số chi tiết?
3. Muốn ảnh sinh ra phù hợp với một mô tả văn bản, thông tin mô tả cần đi vào mô hình ở đâu?

## 5. Kiến thức cốt lõi

### 5.1. Từ dịch vụ tạo ảnh đến mô hình có thể tùy chỉnh

OpenAI API và DALL·E, cũng như Midjourney, được ghi nhận trong tài liệu khóa học là tạo ra hình ảnh đẹp mắt. Dùng dịch vụ thường tiện, nhưng có thể phải trả phí; người dùng không nhất thiết được truy cập mã nguồn, tải mô hình về chạy trên hệ thống của mình, hoặc tùy chỉnh sâu các tác vụ. Mức phí và quyền truy cập phụ thuộc dịch vụ, gói và thời điểm, nên không thể suy rộng thành một con số cố định.

Stable Diffusion là một họ mô hình khuếch tán công khai gắn với nghiên cứu và phát triển tại Stability AI. Tài liệu khóa học nhắc bài báo được giới thiệu vào tháng 4 năm 2022, nhóm tác giả chủ yếu là các nhà nghiên cứu từ Đức và nhận xét rằng lúc ấy tiến bộ trong một năm rất đáng kể. Cụm “chỉ mới 12 tháng tuổi” là nhận xét theo thời điểm của tài liệu; không nên hiểu là mô hình vẫn chỉ mới 12 tháng tuổi hiện nay.

> [!NOTE] Hiệu chỉnh mốc thời gian
> Nhận xét “chỉ mới 12 tháng tuổi” là tương đối với thời điểm tài liệu khóa học được biên soạn, không phải tuổi hiện tại của Stable Diffusion. Bài báo nền tảng thường được biết đến với tên *High-Resolution Image Synthesis with Latent Diffusion Models*; mốc tháng 4 năm 2022 trong tài liệu khóa học cần hiểu là mốc được nhắc đến ở đó, không phải ngày công bố cuối cùng của mọi phiên bản hay tài liệu liên quan.

### 5.2. Ảnh được mã hóa thành không gian ẩn

**Không gian ẩn** (latent space) là một biểu diễn số gọn hơn, được học từ dữ liệu. **Bộ mã hóa** (encoder) ánh xạ ảnh $x$ sang biểu diễn $z$, còn **bộ giải mã** (decoder) chuyển biểu diễn đó trở lại ảnh. Ở Stable Diffusion, phần khuếch tán làm việc trên $z$ thay vì trực tiếp xử lý mọi điểm ảnh của $x$.

Đường đi khái quát:

```mermaid
flowchart LR
A["Ảnh huấn luyện"] --> B["Bộ mã hóa"]
B --> C["Biểu diễn ẩn z"]
C --> D["Khuếch tán và khử nhiễu"]
D --> E["Biểu diễn ẩn đã sinh"]
E --> F["Bộ giải mã"]
F --> G["Ảnh đầu ra"]
```

Trong huấn luyện, mô hình học cách khử nhiễu một biểu diễn ẩn đã bị làm nhiễu. Khi sinh, ta bắt đầu từ nhiễu trong không gian ẩn, lặp các bước khử nhiễu, rồi giải mã kết quả thành ảnh. Khác biệt cốt lõi không phải là bỏ khuếch tán, mà là đổi miền biểu diễn nơi khuếch tán diễn ra.

### 5.3. Vì sao không gian ẩn giảm chi phí

Một ảnh RGB có chiều cao $H$ và chiều rộng $W$ chứa $3HW$ giá trị điểm ảnh. Nếu mã hóa thành biểu diễn có chiều cao và chiều rộng thấp hơn, mạng khử nhiễu phải xử lý ít vị trí không gian hơn. Giảm kích thước biểu diễn có thể làm giảm bộ nhớ và phép tính của các lớp tích chập, đặc biệt trong các bước khuếch tán lặp lại nhiều lần.

| Cách làm | Đầu vào của mạng khử nhiễu | Lợi ích | Giới hạn |
|---|---|---|---|
| Khuếch tán trong không gian ảnh | Tensor điểm ảnh kích thước lớn | Tác động trực tiếp lên chi tiết ảnh | Chi phí tính toán và bộ nhớ cao |
| Khuếch tán trong không gian ẩn | Tensor nén do encoder tạo | Ít vị trí cần xử lý hơn, giảm chi phí | Chất lượng phụ thuộc biểu diễn và decoder |

Mã hóa không làm cho mọi phép tính biến mất. Bộ mã hóa và giải mã cũng cần tài nguyên, và mạng khuếch tán vẫn phải chạy nhiều bước. Nhưng do phần nặng được thực hiện trên biểu diễn gọn, tổng chi phí có thể thấp hơn đáng kể so với khuếch tán trực tiếp ở độ phân giải ảnh.

### 5.4. Điều kiện hóa để điều khiển nội dung

**Sinh có điều kiện** (conditional generation) nghĩa là mô hình nhận thêm thông tin chỉ dẫn bên cạnh nhiễu và bước thời gian. Điều kiện có thể là văn bản mô tả hoặc hộp giới hạn (bounding box) nêu vị trí, vùng cần có đối tượng. Mô hình dùng điều kiện đó để hướng ảnh về nội dung mong muốn.

**Cơ chế chú ý** (attention mechanism) cho phép các phần của biểu diễn ảnh tập trung vào những phần liên quan của thông tin điều kiện. Chẳng hạn, khi tạo ảnh theo mô tả có “một chiếc thuyền trên mặt hồ”, biểu diễn vùng chiếc thuyền có thể tận dụng token liên quan đến thuyền, còn vùng nền tận dụng thông tin về hồ. Đây là trực giác, không phải bảo đảm mỗi từ luôn ánh xạ gọn vào một vùng ảnh.

### 5.5. Đánh đổi với GAN

**GAN** (mạng đối sinh) thường sinh ảnh qua một lần truyền tiến của bộ sinh sau khi huấn luyện. Mô hình khuếch tán cần nhiều bước khử nhiễu tuần tự khi lấy mẫu, nên có thể chậm hơn. Đổi lại, quá trình huấn luyện khuếch tán thường ổn định hơn và dễ thiết lập hơn so với việc cân bằng hai mạng đối kháng trong GAN. “Dễ huấn luyện hơn” không có nghĩa là rẻ hoặc đơn giản tuyệt đối: dữ liệu, kiến trúc, lịch nhiễu và tài nguyên vẫn quan trọng.

## 6. Giải thích chi tiết

Một cách hình dung là mã hóa ảnh thành bản tóm tắt có cấu trúc. Mô hình không cần khôi phục từng điểm ảnh ngay ở mỗi bước; nó sửa dần cấu trúc ẩn, rồi decoder dựng lại ảnh. Nếu biểu diễn ẩn nhỏ đi, mỗi bước có thể nhẹ hơn. Do lấy mẫu vẫn có chuỗi bước nối tiếp, tốc độ không tự động vượt GAN trong mọi thiết lập. Các cải tiến về số bước, phần cứng và kích thước mô hình cũng ảnh hưởng kết quả.

**Mô hình khuếch tán tiềm ẩn** (latent diffusion model) thường được mô tả bằng chuỗi: mã hóa ảnh, thêm nhiễu vào biểu diễn, học dự đoán nhiễu, sau đó khử nhiễu và giải mã. Với quy ước chuẩn, $\alpha_t=1-\beta_t$ và $\bar{\alpha}_t=\prod_{s=1}^{t}\alpha_s$. Biểu diễn nhiễu ở bước $t$ có thể viết $z_t=\sqrt{\bar{\alpha}_t}z_0+\sqrt{1-\bar{\alpha}_t}\epsilon$, trong đó $\epsilon$ là nhiễu Gaussian. Công thức này tương tự khuếch tán trên ảnh nhưng biến cần khử nhiễu là $z$.

> [!TIP] Mẹo nhớ
> Hãy lần theo ba động từ: mã hóa ảnh, khử nhiễu biểu diễn, giải mã ảnh. Nếu bỏ qua bước mã hóa hoặc giải mã khi mô tả Stable Diffusion, bạn sẽ dễ nhầm nó với khuếch tán trực tiếp trên điểm ảnh.

Giảm chi phí là mục tiêu thiết kế quan trọng vì huấn luyện các mô hình khuếch tán trước đó có thể cần hàng trăm ngày GPU, như tài liệu khóa học nêu. Đây là mô tả quy mô chi phí trong ngữ cảnh tài liệu, không phải thời lượng cố định cho mọi lần huấn luyện. Kết quả phụ thuộc số GPU, phần cứng, cấu hình, dữ liệu và cách tính thời gian.

> [!WARNING] Cảnh báo
> Nén có thể làm mờ hoặc bỏ qua chi tiết nhỏ nếu biểu diễn không giữ được chúng. Decoder không thể tái tạo chắc chắn thông tin đã mất. Vì vậy, biểu diễn ẩn cần cân bằng giữa gọn nhẹ và khả năng giữ cấu trúc, màu sắc, chi tiết có ích.

Khả năng điều kiện hóa mở rộng ứng dụng nhưng cũng làm tăng trách nhiệm sử dụng. Công nghệ có thể tạo ảnh giả mạo, ví dụ ảnh giả Giáo hoàng được nhắc trong tài liệu khóa học. Ảnh sinh có thể gây nhầm lẫn nếu bị chia sẻ như ảnh thật. Người tạo và người dùng cần chú ý ngữ cảnh, nguồn gốc và cách gắn nhãn nội dung tổng hợp.

## 7. Ví dụ minh họa

Giả sử cần tạo ảnh “một chiếc xe đạp màu đỏ cạnh bức tường gạch” trên nền tảng khuếch tán tiềm ẩn.

1. Bộ mã hóa biến ảnh huấn luyện thành tensor ẩn. Lý do: mạng khử nhiễu sẽ làm việc trên biểu diễn gọn thay vì toàn bộ lưới điểm ảnh.
2. Trong lúc huấn luyện, một mức nhiễu được thêm vào tensor ẩn. Mạng nhận tensor nhiễu, bước thời gian và điều kiện văn bản, rồi học dự đoán nhiễu.
3. Khi sinh, ta khởi tạo biểu diễn ẩn nhiễu và áp dụng mạng nhiều lần. Điều kiện văn bản giúp các bước khử nhiễu hướng đến xe đạp đỏ và tường gạch.
4. Decoder chuyển biểu diễn cuối thành ảnh. Nếu bộ mã hóa nén mạnh, kết cấu nhỏ như từng viên gạch có thể kém rõ; nếu nén vừa đủ, chi phí được giảm mà cấu trúc chính vẫn giữ được.

Lý do dùng attention là để thông tin văn bản có thể được kết hợp với biểu diễn hình ảnh trong quá trình khử nhiễu. Điều này chưa bảo đảm mọi chi tiết đều đúng; mô hình có thể bỏ sót hoặc diễn giải sai điều kiện.

## 8. Thực hành

Hãy vẽ lại quy trình tạo ảnh khuếch tán tiềm ẩn bằng 5–7 khối. Sau đó giải thích trong 4–6 câu vì sao quy trình này có thể rẻ hơn khuếch tán trực tiếp trên ảnh và nêu một giới hạn.

- [ ] Có khối mã hóa ảnh thành biểu diễn ẩn.
- [ ] Có khối khử nhiễu lặp trong biểu diễn ẩn.
- [ ] Có khối giải mã biểu diễn thành ảnh.
- [ ] Nêu được lợi ích về số lượng vị trí cần tính.
- [ ] Nêu được giới hạn do mất chi tiết hoặc thời gian lấy mẫu tuần tự.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ảnh được encoder nén thành biểu diễn ẩn. Mạng khử nhiễu sửa biểu diễn này qua nhiều bước, rồi decoder biến kết quả thành ảnh. Vì tensor ẩn có ít vị trí hơn tensor ảnh, mỗi bước khử nhiễu thường cần ít phép tính và bộ nhớ hơn. Tuy vậy, lấy mẫu vẫn tuần tự và nén có thể làm mất chi tiết nhỏ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm không gian ẩn với không gian trống** — đây là biểu diễn số được encoder học, không phải vùng không có dữ liệu.
- **Nhầm giảm chi phí với không cần tính toán** — mô hình vẫn cần mã hóa, khử nhiễu nhiều bước và giải mã.
- **Nhầm sinh có điều kiện với bảo đảm chính xác** — văn bản hoặc hộp giới hạn định hướng kết quả nhưng không bảo đảm mô hình tuân thủ hoàn toàn.
- **Nhầm chậm hơn GAN với kém hữu ích hơn** — khuếch tán thường tốn nhiều bước lấy mẫu hơn, nhưng có lợi thế về độ ổn định huấn luyện và khả năng điều khiển.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích không gian ẩn bằng một phép so sánh đời thường.
2. Hãy mô tả đường đi từ ảnh đầu vào đến ảnh sinh ra.
3. Hãy nêu một lý do Stable Diffusion giảm chi phí so với khuếch tán trực tiếp trên ảnh.
4. Hãy giải thích một giới hạn kỹ thuật hoặc rủi ro xã hội của ảnh sinh.

## 11. Câu hỏi ôn tập

### Câu 1

Trong mô hình khuếch tán tiềm ẩn, mạng khử nhiễu chủ yếu làm việc trên gì?

A. Biểu diễn ẩn đã được làm nhiễu  
B. Ảnh đã giải mã ở từng bước cuối  
C. Danh sách nhãn lớp cố định  
D. Trọng số của bộ giải mã  

**Đáp án:** A. **Giải thích:** Mạng khử nhiễu hoạt động trên biểu diễn ẩn; ảnh chỉ được giải mã sau khi quá trình lấy mẫu hoàn tất.

### Câu 2

Thành phần nào chuyển ảnh sang biểu diễn ẩn trước khi khuếch tán?

A. Bộ phân loại  
B. Bộ mã hóa  
C. Bộ lấy mẫu GAN  
D. Bộ đánh giá FID  

**Đáp án:** B. **Giải thích:** Encoder ánh xạ ảnh sang biểu diễn ẩn; decoder thực hiện chiều ngược lại.

### Câu 3

Điều gì giải thích trực tiếp việc khuếch tán trong không gian ẩn có thể giảm chi phí?

A. Mô hình bỏ hẳn bước khử nhiễu  
B. Ảnh được tạo mà không cần decoder  
C. Mạng xử lý tensor gọn hơn với ít vị trí không gian hơn  
D. Mọi ảnh đều dùng cùng một điều kiện văn bản  

**Đáp án:** C. **Giải thích:** Biểu diễn nén thường có ít vị trí hơn nên các bước khử nhiễu cần ít phép tính hơn; các thành phần còn lại vẫn tồn tại.

### Câu 4

Cách nào có thể cung cấp điều kiện cho mô hình sinh ảnh? (chọn nhiều)

A. Văn bản mô tả nội dung  
B. Hộp giới hạn chỉ vùng ảnh  
C. Một biểu đồ FID không kèm điều kiện nào  
D. Nhiễu khởi tạo không chứa thông tin hướng dẫn  

**Đáp án:** A, B. **Giải thích:** Văn bản và hộp giới hạn có thể hướng dẫn nội dung hoặc bố cục. Chỉ số đánh giá và nhiễu khởi tạo tự thân không phải điều kiện ngữ nghĩa.

### Câu 5

Đúng hay sai: Vì Stable Diffusion khuếch tán trong không gian ẩn, quá trình sinh ảnh không cần giải mã về ảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biểu diễn ẩn cuối phải được decoder chuyển thành ảnh để người dùng xem.

### Câu 6

Vì sao khuếch tán có thể chậm hơn GAN khi sinh ảnh?

A. Vì GAN luôn cần nhiều bộ mã hóa hơn  
B. Vì khuếch tán thường khử nhiễu tuần tự qua nhiều bước  
C. Vì decoder không hoạt động với tensor ẩn  
D. Vì khuếch tán chỉ sinh được ảnh đơn sắc  

**Đáp án:** B. **Giải thích:** Các bước khử nhiễu phụ thuộc nhau nên việc lấy mẫu thường tuần tự; điều đó có thể làm thời gian sinh lâu hơn.

### Câu 7

Nêu hai lợi ích và một giới hạn của việc thực hiện khuếch tán trong không gian ẩn.

**Đáp án:** Hai lợi ích là giảm số vị trí tensor cần xử lý nên có thể giảm bộ nhớ và chi phí tính toán. Một giới hạn là nén có thể làm mất chi tiết, và quá trình lấy mẫu vẫn gồm nhiều bước tuần tự.

## 12. Tóm tắt kiến thức

- Stable Diffusion dùng encoder tạo biểu diễn ẩn, khuếch tán trên biểu diễn đó và dùng decoder tạo ảnh.
- Tensor ẩn gọn hơn ảnh có thể giảm chi phí trong các bước khử nhiễu lặp lại.
- Văn bản và hộp giới hạn là các dạng điều kiện; attention giúp kết hợp điều kiện với biểu diễn ảnh.
- Khuếch tán thường ổn định và dễ huấn luyện hơn GAN, nhưng lấy mẫu tuần tự có thể chậm hơn.
- Nén có thể mất chi tiết; ảnh giả mạo đặt ra thách thức về niềm tin và cách chia sẻ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa *Mô hình khuếch tán: từ DDPM đến Stable Diffusion*.
- *Denoising Diffusion Probabilistic Models*.
- *High-Resolution Image Synthesis with Latent Diffusion Models*.
- Không gian ẩn, attention và sinh ảnh có điều kiện.

## 14. Bài học tiếp theo

Tiếp tục với [Sinh ảnh theo văn bản và classifier-free guidance](./04-sinh-anh-theo-van-ban-va-classifier-free-guidance.md) để tìm hiểu cách văn bản điều khiển quá trình tạo ảnh và cách tăng mức độ tuân theo điều kiện.
