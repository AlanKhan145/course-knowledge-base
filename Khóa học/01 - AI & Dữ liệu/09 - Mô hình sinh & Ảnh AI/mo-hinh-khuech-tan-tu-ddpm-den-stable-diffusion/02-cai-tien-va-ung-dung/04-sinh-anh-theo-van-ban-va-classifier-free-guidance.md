---
id: "diff--10"
title: "Sinh ảnh theo văn bản và classifier-free guidance"
description: "Giải thích cách văn bản điều kiện hóa Stable Diffusion và vận dụng guidance, negative prompt cùng Diffusers để tạo ảnh có chủ đích."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "text-to-image", "guidance"]
objectives:
  - "Giải thích cách CLIP mã hóa văn bản và cross-attention đưa điều kiện vào mạng khử nhiễu."
  - "So sánh classifier guidance với classifier-free guidance và giải thích ảnh hưởng của thang guidance."
  - "Mô tả vai trò của negative prompt và vận dụng StableDiffusionPipeline trong Diffusers."
  - "Nhận diện rủi ro và nêu cách sử dụng mô hình sinh ảnh có trách nhiệm."
prerequisites:
  - "Stable Diffusion: khuếch tán trong không gian ẩn"
assessment: true
---

# Sinh ảnh theo văn bản và classifier-free guidance

> [!SUMMARY] Tóm tắt nhanh
> Văn bản cần được biến thành điều kiện số để mạng khử nhiễu có thể tạo ảnh đúng ý. Bài này giải thích cách đưa điều kiện vào Stable Diffusion và cách guidance làm thay đổi mức độ bám prompt.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Stable Diffusion: khuếch tán trong không gian ẩn](./03-stable-diffusion-khuech-tan-trong-khong-gian-an.md), ta đã thấy quá trình khử nhiễu diễn ra trên biểu diễn ẩn để giảm chi phí tính toán. Nhưng một latent ngẫu nhiên tự nó không biết người dùng muốn vẽ gì. Muốn sinh ảnh từ mô tả, hệ thống phải biến văn bản thành tín hiệu điều kiện và cung cấp tín hiệu ấy cho mạng ở nhiều bước khử nhiễu. Bài này đi từ bộ mã hóa văn bản đến cross-attention, rồi so sánh classifier guidance với classifier-free guidance (CFG).

## 2. Mục tiêu học tập

- [ ] Giải thích cách CLIP mã hóa văn bản và cross-attention đưa điều kiện vào mạng khử nhiễu.
- [ ] So sánh classifier guidance với classifier-free guidance và giải thích ảnh hưởng của thang guidance.
- [ ] Mô tả vai trò của negative prompt và vận dụng StableDiffusionPipeline trong Diffusers.
- [ ] Nhận diện rủi ro và nêu cách sử dụng mô hình sinh ảnh có trách nhiệm.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Stable Diffusion: khuếch tán trong không gian ẩn](./03-stable-diffusion-khuech-tan-trong-khong-gian-an.md). Hai ý cần nhớ: bộ mã hóa ảnh biến ảnh thành latent, còn U-Net dự đoán nhiễu dựa trên latent hiện tại và bước thời gian. Khi sinh ảnh có điều kiện, văn bản sẽ bổ sung thêm thông tin cho phép dự đoán này.

## 4. Thử đoán trước

1. Nếu cùng một latent nhiễu nhưng thay prompt, thành phần nào trong quy trình cần thay đổi để ảnh khác đi?
2. Tăng thang guidance luôn làm ảnh tốt hơn không? Vì sao?
3. Một negative prompt có thể đảm bảo ảnh không chứa yếu tố bị cấm không?

## 5. Kiến thức cốt lõi

### 5.1. Từ prompt đến biểu diễn văn bản

**Text encoder** (bộ mã hóa văn bản) biến prompt thành các vector số. Trong nhiều hệ thống Stable Diffusion, bộ mã hóa dựa trên **CLIP** (Contrastive Language–Image Pretraining), một mô hình được huấn luyện để liên hệ biểu diễn văn bản và hình ảnh. Prompt trước tiên được chia thành các **token** (đơn vị văn bản); encoder tạo một vector cho mỗi vị trí token. Mạng khử nhiễu có thể dùng cả chuỗi vector này thay vì chỉ một nhãn duy nhất.

Ví dụ, “một chiếc thuyền giấy trên mặt hồ, phong cách minh họa màu nước” chứa đối tượng, bối cảnh và phong cách. Các token giữ thông tin để mạng có thể kết hợp những phần này trong lúc tạo ảnh. Cách biểu diễn không phải là bản vẽ thu nhỏ của prompt; nó là tín hiệu số mà mạng đã học cách diễn giải.

### 5.2. Cross-attention kết nối latent với văn bản

**Cross-attention** (chú ý chéo) cho phép đặc trưng hình ảnh đang được xử lý truy vấn biểu diễn văn bản. Có thể hình dung mỗi vùng latent hỏi: “Trong prompt, phần nào liên quan đến tôi lúc này?” Cơ chế này giúp các vùng khác nhau tập trung vào token khác nhau, chẳng hạn vùng trung tâm chú ý “chiếc thuyền”, còn nền chú ý “mặt hồ”. Đây là trực giác, không phải quy tắc vị trí cứng.

Trong quá trình denoise, U-Net nhận latent, bước thời gian và các biểu diễn văn bản. Dự đoán nhiễu vì thế phụ thuộc vào prompt. Khi prompt thay đổi, hướng khử nhiễu cũng thay đổi, dù quy trình vẫn khởi đầu từ latent nhiễu.

```mermaid
flowchart LR
A["Prompt"] --> B["CLIP text encoder"]
B --> C["Biểu diễn token"]
D["Latent nhiễu"] --> E["U-Net khử nhiễu"]
F["Bước thời gian"] --> E
C --> G["Cross-attention"]
G --> E
E --> H["Latent ảnh"]
```

### 5.3. Classifier guidance

**Classifier guidance** (hướng dẫn bằng bộ phân loại) dùng một bộ phân loại riêng để đánh giá mức phù hợp của ảnh nhiễu với lớp hoặc điều kiện mong muốn. Gradient của log xác suất lớp theo ảnh điều chỉnh điểm khử nhiễu, kéo mẫu về phía có xác suất điều kiện cao hơn. Thang guidance điều khiển độ mạnh của lực điều chỉnh.

Cách này có thể tăng mức bám điều kiện, nhưng cần bộ phân loại hoạt động trên ảnh ở các mức nhiễu tương ứng. Với điều kiện văn bản tự do, huấn luyện và vận hành một classifier phù hợp phức tạp hơn. Classifier cũng có thể dẫn hướng sai nếu tín hiệu của nó không đáng tin.

### 5.4. Classifier-free guidance

**Classifier-free guidance** (hướng dẫn không cần bộ phân loại) bỏ classifier riêng. Khi huấn luyện, mô hình đôi lúc nhận điều kiện rỗng, bên cạnh điều kiện thật. Nhờ vậy, cùng một mạng học cả dự đoán có điều kiện và không điều kiện. Khi lấy mẫu, ta kết hợp hai dự đoán nhiễu:

$$\hat{\epsilon}=\epsilon_{\text{uncond}}+s(\epsilon_{\text{cond}}-\epsilon_{\text{uncond}}).$$

Trong đó $\epsilon_{\text{uncond}}$ là dự đoán khi không có prompt, $\epsilon_{\text{cond}}$ là dự đoán có prompt, và $s$ là thang guidance. Khi $s=1$, kết quả bằng dự đoán có điều kiện. Khi $s$ lớn hơn, hiệu giữa hai dự đoán được khuếch đại, thường khiến mẫu bám prompt mạnh hơn. Công thức là cách phối hợp tín hiệu ở mỗi bước, không phải phép bảo đảm nội dung cuối cùng.

| Cách hướng dẫn | Tín hiệu bổ sung | Ưu điểm | Giới hạn |
|---|---|---|---|
| Classifier guidance | Gradient từ classifier riêng | Điều chỉnh theo xác suất điều kiện của classifier | Cần classifier phù hợp; có thể dẫn hướng lệch |
| Classifier-free guidance | Chênh lệch dự đoán có và không điều kiện | Không cần classifier riêng khi lấy mẫu | Có thể làm giảm đa dạng hoặc tạo lỗi khi đẩy quá mạnh |

### 5.5. Negative prompt và thang guidance

**Negative prompt** (prompt phủ định) là văn bản mô tả các đặc điểm người dùng muốn giảm, chẳng hạn “chữ bị méo” hoặc “nền lộn xộn”. Trong cách triển khai phổ biến, embedding của negative prompt đóng vai trò nhánh không điều kiện hoặc nhánh đối chiếu trong phép phối hợp guidance. Vì thế, “không điều kiện” ở công thức tổng quát không nhất thiết có nghĩa là chuỗi token trống trong mọi pipeline.

Thang guidance thấp thường cho mô hình nhiều khoảng trống hơn để diễn giải prompt; thang cao thúc đẩy mức bám điều kiện nhưng có thể làm ảnh gắt, bão hòa, kém tự nhiên hoặc ít đa dạng. Mức hợp lý phụ thuộc checkpoint, prompt, scheduler và nội dung ảnh. Không có một con số tối ưu dùng chung cho mọi trường hợp.

## 6. Giải thích chi tiết

Prompt không trực tiếp vẽ từng pixel. Nó thay đổi các dự đoán nhiễu lặp đi lặp lại. Ở bước đầu, mạng có thể dùng prompt để hình thành bố cục tổng quát; về sau, các lần cập nhật tiếp tục định hình chi tiết. Cross-attention là một trong các cơ chế giúp thông tin token tác động lên đặc trưng không gian, trong khi mã hóa thời gian cho biết latent đang ở mức nhiễu nào.

CFG có thể hiểu là lấy dự đoán không điều kiện làm mốc rồi dịch dự đoán theo hướng mà điều kiện làm thay đổi. Nếu khoảng cách giữa hai dự đoán nhỏ, guidance không đẩy nhiều. Nếu thang $s$ lớn, chênh lệch được nhân lên. Điều này giải thích vì sao tăng guidance không đồng nghĩa với tăng chất lượng: tín hiệu điều kiện cũng có thể chứa xung đột hoặc bị mô hình diễn giải kém.

> [!TIP] Thử từng biến
> Khi tinh chỉnh ảnh, giữ nguyên latent seed và thay một yếu tố mỗi lần: prompt, negative prompt hoặc thang guidance. So sánh như vậy giúp nhận ra thay đổi nào thực sự tạo khác biệt.

> [!WARNING] Guidance quá mạnh
> Guidance quá cao có thể khiến kết cấu lặp, màu sắc gắt hoặc chi tiết sai. Hãy xem ảnh đầu ra, không đánh giá chỉ bằng việc prompt có nhiều từ được thể hiện hay không.

> [!NOTE] Phụ thuộc pipeline
> Ý nghĩa chính xác của tham số guidance và negative prompt có thể khác theo pipeline hoặc scheduler. Tên tham số trong thư viện không thay thế việc kiểm tra tài liệu của mô hình đang dùng.

Stable Diffusion có thể được điều kiện hóa bằng văn bản hoặc điều kiện khác như hộp giới hạn. Cơ chế chú ý là một cách đưa điều kiện vào mạng. So với GAN, quy trình khuếch tán thường cần nhiều lần cập nhật tuần tự nên có thể chậm hơn, dù cách huấn luyện và điều khiển thường ổn định, linh hoạt. Chạy trong latent giảm chi phí so với thực hiện khuếch tán trực tiếp trên ảnh độ phân giải cao, nhưng không làm chi phí biến mất.

## 7. Ví dụ minh họa

Giả sử Linh muốn tạo minh họa một chiếc thuyền giấy màu đỏ trên hồ lúc bình minh, phong cách màu nước.

1. Linh viết prompt có đối tượng, màu, bối cảnh và phong cách. Lý do: những thành phần quan trọng cần được nêu rõ bằng ngôn ngữ mà encoder có thể mã hóa.
2. Text encoder chuyển prompt thành chuỗi vector token. Lý do: U-Net xử lý số, không xử lý trực tiếp câu chữ.
3. Latent nhiễu đi vào U-Net cùng bước thời gian. Cross-attention giúp đặc trưng latent kết hợp với biểu diễn token. Lý do: điều kiện được áp dụng trong nhiều lần dự đoán nhiễu.
4. Pipeline tính cả nhánh điều kiện và nhánh đối chiếu rồi kết hợp theo thang guidance. Linh bắt đầu với mức vừa phải, sau đó thử mức thấp hơn hoặc cao hơn, giữ nguyên seed. Lý do: so sánh có kiểm soát giúp đánh giá độ bám prompt và độ tự nhiên.
5. Nếu ảnh có chữ giả không mong muốn, Linh thử thêm cụm đó vào negative prompt. Lý do: negative prompt điều chỉnh xu hướng, nhưng không phải bộ lọc chắc chắn.
6. Linh chọn ảnh dựa trên bố cục, màu sắc và lỗi nội dung, không chỉ dựa trên việc ảnh trông giống phong cách màu nước.

## 8. Thực hành

Tự phác thảo một lần sinh ảnh cho prompt “một nhà kính nhỏ giữa rừng thông sau mưa, ánh sáng dịu”. Nêu nội dung negative prompt phù hợp và dự đoán điều có thể xảy ra nếu tăng thang guidance quá mạnh.

- [ ] Gạch chân đối tượng, bối cảnh và phong cách trong prompt.
- [ ] Viết một negative prompt nhắm vào lỗi cụ thể, không chỉ ghi “xấu”.
- [ ] Nêu vai trò của text encoder, cross-attention và U-Net.
- [ ] Mô tả một giới hạn của guidance.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đối tượng là nhà kính nhỏ, bối cảnh là rừng thông sau mưa, ánh sáng dịu là đặc điểm ánh sáng. Có thể thử negative prompt như “chữ trên ảnh, vật thể lặp, cấu trúc méo” nếu đó là lỗi cần giảm. Text encoder biến prompt thành vector token; cross-attention nối token với đặc trưng latent; U-Net dự đoán nhiễu theo latent, thời gian và điều kiện. Guidance mạnh hơn có thể tăng độ bám các cụm từ, nhưng cũng làm ảnh kém tự nhiên hoặc bão hòa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm negative prompt với bộ lọc** — nó chỉ điều chỉnh quá trình sinh và không đảm bảo loại bỏ nội dung.
- **Nhầm guidance cao với chất lượng cao** — mức cao có thể tăng độ bám nhưng cũng gây biến dạng hoặc giảm đa dạng.
- **Nhầm classifier-free guidance với classifier guidance** — CFG phối hợp hai dự đoán của mô hình; classifier guidance dùng gradient của classifier riêng.
- **Nhầm embedding văn bản với ảnh thu nhỏ** — embedding là biểu diễn số cho mô hình, không phải hình ảnh minh họa của prompt.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích cho bạn học cách prompt đi từ câu chữ thành điều kiện cho U-Net.
2. Vì sao cross-attention hữu ích khi prompt có nhiều thành phần?
3. Hãy mô tả bằng lời công thức CFG và vai trò của $s$.
4. Nêu một cách dùng negative prompt có trách nhiệm và giới hạn của nó.

## 11. Câu hỏi ôn tập

### Câu 1

Trong sinh ảnh theo văn bản, text encoder có vai trò nào?

A. Chuyển văn bản thành biểu diễn số để mô hình dùng làm điều kiện  
B. Nén latent ảnh cuối thành tệp nhỏ hơn sau khi sinh  
C. Thay scheduler bằng một bộ phân loại ảnh  
D. Đảm bảo mọi vật thể trong prompt xuất hiện chính xác  

**Đáp án:** A. **Giải thích:** Encoder tạo biểu diễn văn bản làm điều kiện; nó không nén ảnh cuối, thay scheduler hay bảo đảm kết quả hoàn hảo.

### Câu 2

Cross-attention giúp quá trình sinh ảnh theo prompt như thế nào?

A. Xóa nhiễu mà không cần mạng khử nhiễu  
B. Cho đặc trưng latent kết hợp có chọn lọc với biểu diễn token văn bản  
C. Chuyển prompt thành nhãn lớp cố định duy nhất  
D. Bảo đảm mỗi token tương ứng với một vùng pixel xác định  

**Đáp án:** B. **Giải thích:** Cross-attention kết nối đặc trưng đang xử lý với token liên quan; nó không loại bỏ U-Net hay áp đặt ánh xạ pixel cứng.

### Câu 3

Điểm khác biệt chính của classifier-free guidance là gì?

A. Nó chỉ hoạt động khi có classifier được huấn luyện riêng  
B. Nó thay văn bản bằng hộp giới hạn trong mọi trường hợp  
C. Nó phối hợp dự đoán có điều kiện và không điều kiện của mô hình  
D. Nó bỏ qua bước thời gian khi lấy mẫu  

**Đáp án:** C. **Giải thích:** CFG dùng hiệu giữa hai dự đoán để hướng mẫu; classifier guidance mới cần classifier riêng.

### Câu 4

Khi tăng thang guidance quá mạnh, kết quả nào có thể xảy ra?

A. Prompt tự động được rút gọn trước khi mã hóa  
B. Quá trình khuếch tán trở thành sinh một bước  
C. Negative prompt được biến thành bộ lọc chắc chắn  
D. Ảnh bám điều kiện mạnh hơn nhưng có thể kém tự nhiên hoặc bão hòa  

**Đáp án:** D. **Giải thích:** Guidance mạnh khuếch đại hướng điều kiện, có thể gây hiện tượng quá mức; nó không thay đổi prompt, số bước thành một hay tạo bảo đảm lọc.

### Câu 5

Chọn các phát biểu đúng về classifier-free guidance (chọn nhiều).

A. Mô hình được huấn luyện để dự đoán với điều kiện và điều kiện rỗng.  
B. CFG luôn cần một mạng phân loại văn bản riêng khi lấy mẫu.  
C. Thang guidance điều chỉnh cường độ kết hợp giữa hai dự đoán.  
D. Guidance cao bảo đảm ảnh đúng mọi chi tiết được yêu cầu.  

**Đáp án:** A, C. **Giải thích:** Huấn luyện với điều kiện bị bỏ ngẫu nhiên hỗ trợ nhánh không điều kiện, và thang điều khiển độ mạnh kết hợp. CFG không cần classifier riêng và không bảo đảm đúng tuyệt đối.

### Câu 6

Đúng hay sai: Negative prompt bảo đảm mọi đặc điểm được nêu sẽ vắng mặt hoàn toàn trong ảnh sinh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Negative prompt chỉ điều chỉnh xu hướng sinh; mô hình vẫn có thể tạo ra đặc điểm không mong muốn.

### Câu 7

StableDiffusionPipeline trong Diffusers thường đảm nhiệm những việc nào khi sinh ảnh từ văn bản?

A. Chỉ mã hóa prompt, còn người dùng phải tự nối từng bước khuếch tán  
B. Kết hợp thành phần cần thiết như mã hóa prompt, lấy mẫu và giải mã latent thành ảnh  
C. Huấn luyện lại CLIP và U-Net mỗi lần gọi pipeline  
D. Chỉ đánh giá ảnh bằng FID sau khi sinh  

**Đáp án:** B. **Giải thích:** Pipeline gom các thành phần suy luận thành quy trình sử dụng thống nhất; nó không đồng nghĩa với huấn luyện lại mô hình hay chỉ tính chỉ số.

### Câu 8

Nêu một rủi ro khi dùng mô hình sinh ảnh và một biện pháp giảm rủi ro phù hợp.

**Đáp án:** Ảnh giả có thể bị dùng để gây hiểu lầm hoặc mạo danh. Có thể ghi rõ ảnh là ảnh tổng hợp, kiểm tra quyền sử dụng dữ liệu và không trình bày ảnh giả như bằng chứng về một sự kiện thật.

## 12. Tóm tắt kiến thức

- Text encoder biến prompt thành biểu diễn token để mạng khử nhiễu sử dụng.
- Cross-attention kết nối thông tin văn bản với đặc trưng latent trong U-Net.
- Classifier guidance dùng classifier riêng; CFG phối hợp dự đoán có điều kiện và không điều kiện.
- Guidance và negative prompt điều chỉnh xu hướng sinh, không bảo đảm kết quả chính xác tuyệt đối.
- Diffusers cung cấp pipeline để kết nối các thành phần suy luận; đầu ra vẫn cần được kiểm tra có trách nhiệm.

## 13. Tài liệu tham khảo

- Khóa học: Mô hình khuếch tán: từ DDPM đến Stable Diffusion
- Denoising Diffusion Probabilistic Models
- Classifier-Free Diffusion Guidance
- CLIP: Learning Transferable Visual Models From Natural Language Supervision
- Stable Diffusion Pipeline và cross-attention

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Mạng khử nhiễu, đánh giá và Stable Diffusion](./05-on-tap-mang-khu-nhieu-danh-gia-va-stable-diffusion.md) để củng cố cách mạng khử nhiễu, đánh giá mẫu và điều kiện hóa ảnh.
