---
id: "gan--22"
title: "GAN cho video"
description: "Giải thích cách GAN tạo và biến đổi video, nhận diện vấn đề nhất quán theo thời gian, cùng lý do mô hình khuếch tán nổi lên trong tạo video."
order: 5
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "video-sinh", "nhat-quan-thoi-gian", "mo-hinh-khuech-tan"]
objectives:
  - "Giải thích vì sao sinh video khó hơn sinh một ảnh tĩnh."
  - "Mô tả vai trò của discriminator thời gian và phân biệt video-to-video với face reenactment."
  - "So sánh ưu điểm, giới hạn của GAN video với mô hình khuếch tán video."
  - "Vận dụng tiêu chí nhất quán và trách nhiệm để đánh giá một video sinh."
prerequisites:
  - "SimSwap, deepfake và trách nhiệm"
assessment: true
---

# GAN cho video
> [!SUMMARY] Tóm tắt nhanh
> Sinh video cần tạo ra từng khung hình đẹp và bảo đảm chúng liên kết hợp lý theo thời gian. Bài này trình bày cách GAN xử lý quan hệ đó, các ứng dụng biến đổi video và vì sao mô hình khuếch tán đang chiếm ưu thế trong nhiều hướng tạo video.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

GAN tạo ảnh tĩnh học cách sinh một mẫu hình ảnh; GAN video phải tạo một chuỗi hình ảnh có chuyển động và quan hệ nhân quả dễ tin. Chỉ cần một vật thể đổi hình dạng, ánh sáng nhấp nháy hoặc khuôn mặt trôi giữa các khung hình, người xem sẽ nhận ra lỗi dù từng khung riêng lẻ trông sắc nét. Vì vậy, kiến trúc sinh video thường xét cả thông tin không gian lẫn thời gian. Bài này mở rộng các ý về hoán đổi khuôn mặt trong “SimSwap, deepfake và trách nhiệm” sang sinh và biến đổi chuỗi hình ảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao sinh video khó hơn sinh một ảnh tĩnh.
- [ ] Mô tả vai trò của discriminator thời gian và phân biệt video-to-video với face reenactment.
- [ ] So sánh ưu điểm, giới hạn của GAN video với mô hình khuếch tán video.
- [ ] Vận dụng tiêu chí nhất quán và trách nhiệm để đánh giá một video sinh.

## 3. Kiến thức cần chuẩn bị

Đọc [SimSwap, deepfake và trách nhiệm](./04-simswap-deepfake-va-trach-nhiem.md) để nhớ rằng biến đổi khuôn mặt cần giữ các yếu tố không chủ đích như tóc, màu sắc và bối cảnh. Hai ý cần nhớ: **khung hình** là một ảnh tại một thời điểm; **điều kiện** là thông tin điều khiển đầu ra, chẳng hạn video nguồn, tư thế hoặc văn bản. Một video là chuỗi khung hình có thứ tự, không phải tập ảnh rời.

## 4. Thử đoán trước

1. Vì sao một video gồm nhiều ảnh đẹp vẫn có thể trông giả?
2. Discriminator xem các khung hình riêng lẻ có thể bỏ sót loại lỗi nào?
3. Trong trường hợp nào cần biến đổi cả cảnh, còn trường hợp nào chỉ cần đổi cách một người biểu cảm hoặc cử động?

## 5. Kiến thức cốt lõi

### 5.1. Khó khăn của sinh video

Trong ảnh tĩnh, mô hình cần tạo cấu trúc, màu sắc, ánh sáng và chi tiết hợp lý tại một thời điểm. Video còn thêm **nhất quán theo thời gian**: danh tính, vật thể, nền và ánh sáng cần duy trì ổn định khi chuyển động thay đổi. Chuyển động cũng phải hợp lý: bàn tay đang cầm cốc không thể tự nhiên xuyên qua cốc ở khung kế tiếp.

Một cách biểu diễn đơn giản là chuỗi $x_1, x_2, \ldots, x_T$, trong đó mỗi $x_t$ là khung hình tại thời điểm $t$. Mô hình phải học cả vẻ ngoài của từng $x_t$ lẫn quy luật chuyển từ $x_t$ sang $x_{t+1}$. Khi số khung tăng, lượng thông tin cần xử lý tăng mạnh; vì thế sinh video thường tốn tài nguyên và khó ổn định hơn sinh ảnh.

### 5.2. Generator và discriminator thời gian

**Discriminator thời gian** (temporal discriminator) đánh giá một đoạn gồm nhiều khung hình thay vì chỉ một ảnh đơn. Nó có thể học dấu hiệu như chuyển động giật, kết cấu nhấp nháy hoặc vật thể biến mất không lý do. Một số hệ thống phối hợp discriminator không gian, chuyên xem độ chân thực của khung riêng lẻ, với discriminator thời gian, chuyên xem mạch chuyển động.

Sơ đồ khái quát:

```mermaid
flowchart LR
A["Điều kiện và nhiễu"] --> B["Generator video"]
B --> C["Chuỗi khung hình"]
C --> D["Discriminator không gian"]
C --> E["Discriminator thời gian"]
D --> F["Tín hiệu học"]
E --> F
F --> B
```

Trong huấn luyện đối kháng, generator tìm cách làm đầu ra thuyết phục, còn discriminator học phát hiện dấu hiệu giả. Discriminator thời gian không tự bảo đảm mọi chuyển động đúng vật lý; nó chỉ cung cấp tín hiệu học dựa trên dữ liệu và cách thiết kế mô hình.

### 5.3. Video-to-video

**Video-to-video** là biến đổi một video đầu vào thành video đầu ra theo một miền hoặc phong cách khác. Ví dụ minh họa: chuyển một cảnh quay ban ngày thành phong cách minh họa nhưng giữ vị trí người đi bộ, hướng chuyển động và bố cục đường phố. Đầu vào cung cấp cấu trúc theo thời gian, nên mô hình có thể dùng thông tin khung trước để ổn định khung sau.

Thách thức là biến đổi vừa đủ: thay chất liệu hình ảnh nhưng không làm vật thể méo, nền trôi hoặc màu sắc đổi ngẫu nhiên. Nếu mô hình chỉ xử lý từng khung như ảnh độc lập, đầu ra có thể nhấp nháy dù từng khung nhìn ổn.

### 5.4. Face reenactment

**Face reenactment** (tái hiện biểu cảm hoặc chuyển động khuôn mặt) điều khiển khuôn mặt ở video đích theo biểu cảm, chuyển động đầu hoặc tín hiệu diễn xuất từ nguồn. Mục tiêu là tạo chuỗi chuyển động khuôn mặt phù hợp và giữ danh tính, ánh sáng, góc nhìn tương đối ổn định. Nó khác với hoán đổi danh tính thuần túy: reenactment nhấn mạnh chuyển động/biểu cảm được điều khiển, dù một hệ thống thực tế có thể kết hợp nhiều thao tác.

Ứng dụng hợp lệ có thể gồm làm hoạt hình nhân vật hoặc sản xuất nội dung với người tham gia đã đồng ý. Tuy nhiên, video có khuôn mặt thật dễ bị dùng để giả mạo phát ngôn. Cần có sự đồng ý, ghi nhãn phù hợp và kiểm soát việc phát tán; vẻ chân thực không chứng minh video là thật.

### 5.5. So sánh cách đánh giá

| Tiêu chí | Chỉ xét từng khung | Xét cả chuỗi |
|---|---|---|
| Độ sắc nét | Có thể đánh giá chi tiết ảnh | Vẫn quan trọng nhưng chưa đủ |
| Danh tính và vật thể | Có thể trông đúng tại một thời điểm | Cần duy trì qua nhiều thời điểm |
| Chuyển động | Khó kết luận từ một ảnh | Xét độ liên tục và hợp lý |
| Lỗi dễ thấy | Mờ, méo, màu sai | Nhấp nháy, trôi hình, biến mất |

Đánh giá video vì thế cần xem cả khung riêng lẻ và phát lại theo thời gian. Một chỉ số tự động có thể đo một khía cạnh nhưng không thay thế hoàn toàn việc kiểm tra nội dung, chuyển động và tác động thực tế.

## 6. Giải thích chi tiết

Khung hình liền nhau thường tương quan cao. Nếu generator sinh mỗi khung từ nhiễu độc lập, nó có thể tạo chất liệu khác nhau ở mỗi thời điểm: họa tiết áo đổi, đường viền mặt rung hoặc hậu cảnh dịch nhẹ. Dùng thông tin thời gian giúp mô hình hiểu điều gì cần giữ lại và điều gì được phép thay đổi. Cân bằng này khó: giữ quá chặt thì chuyển động bị cứng; thay đổi quá tự do thì cảnh mất ổn định.

Discriminator không gian và thời gian bổ sung cho nhau. Discriminator không gian có thể phát hiện một mắt méo trong một khung, nhưng không nhất thiết thấy mắt đó dịch vị trí bất thường giữa hai khung. Discriminator thời gian có thể phạt nhấp nháy, nhưng một đoạn chuyển động trơn vẫn có thể sai ngữ nghĩa, chẳng hạn người bước mà không tiến lên. Do đó, chất lượng video gồm nhiều chiều: vẻ ngoài, chuyển động, tính liên tục, điều kiện điều khiển và mức phù hợp với nội dung yêu cầu.

GAN video có thể sinh nhanh khi đã huấn luyện và phù hợp với miền dữ liệu, tác vụ có điều kiện rõ hoặc đầu ra độ dài cố định. Nhưng huấn luyện đối kháng vốn nhạy với cân bằng giữa generator và discriminator. Khi thêm chiều thời gian, dữ liệu đa dạng và bộ nhớ tính toán, việc tối ưu càng khó; mô hình cũng có thể học thuộc kiểu chuyển động hẹp hoặc tạo lỗi tích lũy ở đoạn dài.

Mô hình khuếch tán hiện chiếm ưu thế trong nhiều hệ thống tạo video tổng quát và nghiên cứu gần đây vì chúng kế thừa chất lượng biểu diễn mạnh từ mô hình ảnh, dễ kết hợp điều kiện văn bản/hình ảnh và hỗ trợ quy trình chỉnh sửa linh hoạt. Các kiến trúc video khuếch tán có thể đưa các lớp không-thời gian vào mô hình ảnh đã huấn luyện, hoặc xử lý không gian và thời gian ở nhiều mức để tạo chuyển động gắn kết. Công trình Lumiere nêu rõ tính nhất quán toàn cục theo thời gian là thách thức trọng tâm; các cách chỉ tạo khung xa nhau rồi nội suy có thể khó giữ mạch toàn video. Dù vậy, “chiếm ưu thế” không có nghĩa GAN đã biến mất: GAN vẫn hữu ích trong tác vụ chuyên biệt, và mô hình khuếch tán cũng tốn tính toán, có thể tạo chuyển động hoặc chi tiết sai.

> [!TIP] Xem theo chuỗi
> Khi đánh giá đầu ra, phát lại nhiều lần và chú ý một vật thể cố định như logo áo hoặc đường viền cửa. Nếu nó rung dù cảnh gần như đứng yên, mô hình có thể chưa giữ được nhất quán thời gian.

> [!WARNING] Rủi ro danh tính
> Video reenactment có thể khiến người xem tưởng một người thật đã nói hoặc làm điều họ chưa từng làm. Hãy dùng dữ liệu có quyền sử dụng, xin đồng ý khi cần và trình bày rõ nội dung đã được tạo hoặc chỉnh sửa.

## 7. Ví dụ minh họa

Giả sử một nhóm làm phim muốn biến video quay một người đang đi bộ thành hoạt hình, đồng thời giữ nguyên đường đi và nhịp bước.

1. **Xác định điều kiện:** video gốc là điều kiện cấu trúc. Nhóm cần giữ tư thế, hướng đi và vị trí tương đối của người.
2. **Chọn mục tiêu biến đổi:** phong cách hoạt hình là thuộc tính cần đổi; nhận dạng nhân vật, quần áo và nền là thuộc tính cần duy trì theo yêu cầu.
3. **Xem vai trò của hai discriminator:** discriminator không gian kiểm tra từng khung có hình dáng hoạt hình hợp lý; discriminator thời gian kiểm tra viền áo, màu sắc và dáng đi có rung hoặc nhảy bất thường không.
4. **Đánh giá khi phát lại:** nhóm xem tay chân qua nhiều khung, kiểm tra bước chân có trượt, nền có uốn cong và màu áo có đổi vô cớ không.
5. **Sửa mục tiêu nếu lỗi:** nếu hình đẹp nhưng dáng đi trượt, tăng trọng tâm vào cấu trúc chuyển động hoặc dùng mô hình/điều kiện kiểm soát chuyển động phù hợp. Nếu video dùng hình người thật, xác nhận quyền sử dụng và ghi rõ đã biến đổi.

Lý do của quy trình là tách điều cần thay đổi khỏi điều cần giữ. Chỉ đánh giá một ảnh đại diện sẽ bỏ qua phần quan trọng nhất: cảm giác chuyển động liên tục.

## 8. Thực hành

Một studio giả định muốn chuyển video quay một người đang nói thành phong cách tranh vẽ, giữ nguyên lời nói và danh tính, đồng thời làm cho chuyển động môi tự nhiên. Hãy viết một kế hoạch kiểm tra ngắn gồm điều kiện đầu vào, ít nhất hai dấu hiệu nhất quán thời gian, vai trò của discriminator không gian/thời gian và một biện pháp trách nhiệm.

- [ ] Nêu rõ thuộc tính cần giữ và thuộc tính được phép thay đổi.
- [ ] Chọn một dấu hiệu kiểm tra khuôn mặt và một dấu hiệu kiểm tra nền hoặc ánh sáng.
- [ ] Giải thích hai discriminator sẽ phát hiện loại lỗi nào.
- [ ] Nêu biện pháp về sự đồng ý hoặc công khai nội dung chỉnh sửa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Video nguồn là điều kiện; phong cách tranh vẽ được phép thay đổi, còn danh tính và nội dung lời nói cần giữ. Có thể kiểm tra xem hình dạng mắt, mũi và miệng có trôi giữa các khung hay không, đồng thời xem nền và ánh sáng có nhấp nháy vô cớ không. Discriminator không gian đánh giá độ hợp lý của từng khung; discriminator thời gian đánh giá độ liên tục của nét vẽ, chuyển động môi và các vùng ổn định. Studio cần quyền sử dụng hình ảnh/giọng nói, sự đồng ý phù hợp và thông báo rõ video đã được chỉnh sửa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chất lượng khung hình với chất lượng video** — khung sắc nét không chứng minh chuyển động liên tục; hãy đánh giá cả khi phát lại.
- **Nhầm discriminator thời gian với bộ kiểm tra vật lý** — nó học dấu hiệu từ dữ liệu, không bảo đảm mọi hành động tuân theo vật lý.
- **Nhầm video-to-video với face reenactment** — video-to-video biến đổi miền hoặc phong cách của cả cảnh; reenactment tập trung điều khiển biểu cảm/chuyển động khuôn mặt.
- **Nhầm ưu thế của khuếch tán với việc GAN không còn giá trị** — khuếch tán nổi trội ở nhiều hệ tổng quát, còn GAN vẫn phù hợp với một số tác vụ chuyên biệt.

## 10. Giải thích bằng lời của bạn

1. Vì sao tạo một chuỗi ảnh nhất quán khó hơn tạo một ảnh đơn?
2. Discriminator thời gian nhận đầu vào gì và bổ sung điều gì cho discriminator không gian?
3. Phân biệt video-to-video với face reenactment bằng một ví dụ.
4. Vì sao mô hình khuếch tán được dùng rộng rãi cho video, và hạn chế nào vẫn cần lưu ý?

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào làm sinh video khó hơn sinh một ảnh tĩnh?

A. Mỗi khung phải có cùng một màu nền  
B. Các khung cần vừa hợp lý riêng lẻ vừa liên tục theo thời gian  
C. Video không thể dùng dữ liệu hình ảnh  
D. Generator phải bỏ qua chuyển động  

**Đáp án:** B. **Giải thích:** Video cần giữ vật thể, danh tính và chuyển động qua các khung; A không phải yêu cầu chung, C sai vì video gồm ảnh, D trái với mục tiêu sinh video.

### Câu 2

Discriminator thời gian chủ yếu giúp đánh giá điều gì?

A. Tốc độ tải tệp video  
B. Độ phân giải màn hình phát  
C. Tính liên tục của chuyển động và dấu hiệu nhấp nháy qua chuỗi khung  
D. Danh sách lớp đối tượng trong ImageNet  

**Đáp án:** C. **Giải thích:** Nó xét quan hệ giữa các khung; A và B thuộc môi trường phát, D là phân loại ảnh chứ không phải mục tiêu chính của discriminator thời gian.

### Câu 3

Tác vụ nào phù hợp nhất với mô tả video-to-video?

A. Chuyển cảnh quay đường phố thành phong cách tranh vẽ nhưng giữ chuyển động của cảnh  
B. Tạo một ảnh chân dung mới từ một vector nhiễu  
C. Phân loại một ảnh thành chó hoặc mèo  
D. Tăng độ phân giải ảnh cũ mà không tạo chuỗi khung  

**Đáp án:** A. **Giải thích:** Video-to-video biến đổi video có sẵn sang miền hoặc phong cách khác; các lựa chọn còn lại là sinh ảnh, phân loại và phục chế ảnh tĩnh.

### Câu 4

Mô tả nào phân biệt face reenactment rõ nhất với hoán đổi danh tính đơn thuần?

A. Face reenactment chỉ làm sắc nét ảnh và không xử lý chuyển động  
B. Face reenactment thay toàn bộ bối cảnh, không tác động khuôn mặt  
C. Face reenactment luôn tạo khuôn mặt hoàn toàn mới  
D. Face reenactment điều khiển biểu cảm hoặc chuyển động khuôn mặt theo tín hiệu khác  

**Đáp án:** D. **Giải thích:** Reenactment tập trung tái hiện biểu cảm/chuyển động; A nói về tăng cường ảnh, B mô tả đổi cảnh, C không phải định nghĩa.

### Câu 5

Chọn các nhận định đúng về đánh giá video sinh (chọn nhiều).

A. Cần xem chuỗi khi phát lại để phát hiện nhấp nháy  
B. Một khung đẹp chứng minh toàn video nhất quán  
C. Discriminator không gian và thời gian có thể bổ sung cho nhau  
D. Chuyển động trơn luôn có nghĩa là chuyển động đúng ngữ nghĩa  

**Đáp án:** A, C. **Giải thích:** Xem chuỗi giúp phát hiện lỗi theo thời gian và hai discriminator xét các khía cạnh khác nhau; B và D khẳng định quá mức.

### Câu 6

Đúng hay sai: GAN video có thể gặp khó khăn về ổn định huấn luyện và lỗi có thể tích lũy trong đoạn dài.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Huấn luyện đối kháng vốn nhạy với cân bằng giữa hai mạng; các lỗi thời gian có thể lặp hoặc tích lũy khi sinh chuỗi dài.

### Câu 7

Vì sao mô hình khuếch tán đang được dùng rộng rãi trong nhiều hướng tạo video?

**Đáp án:** Chúng có thể tận dụng biểu diễn mạnh từ mô hình ảnh, kết hợp điều kiện như văn bản và hình ảnh, đồng thời hỗ trợ nhiều cách tạo hoặc chỉnh sửa nội dung. Tuy vậy, chúng vẫn tốn tính toán và chưa loại bỏ được lỗi chuyển động, chi tiết hay tính nhất quán thời gian.

## 12. Tóm tắt kiến thức

- Sinh video cần chất lượng từng khung và nhất quán giữa các khung.
- Discriminator thời gian đánh giá mẫu chuyển động, nhấp nháy và liên tục; nó bổ sung cho discriminator không gian.
- Video-to-video biến đổi cả video theo miền hoặc phong cách; face reenactment điều khiển biểu cảm/chuyển động khuôn mặt.
- GAN video có thể hữu ích cho tác vụ chuyên biệt nhưng khó tối ưu và có thể tích lũy lỗi.
- Mô hình khuếch tán nổi lên nhờ chất lượng biểu diễn và khả năng điều kiện hóa linh hoạt, song vẫn tốn tài nguyên và còn hạn chế.
- Video tạo hoặc chỉnh sửa từ khuôn mặt thật cần sự đồng ý và cách trình bày minh bạch.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Mạng đối sinh GAN: từ DCGAN đến StyleGAN và VQGAN+CLIP”
- “Video Diffusion Models”
- “Lumiere: A Space-Time Diffusion Model for Video Generation”
- “Structure and Content-Guided Video Synthesis with Diffusion Models”

## 14. Bài học tiếp theo

[Ôn tập: VQGAN+CLIP, GAN khác và trách nhiệm](./06-on-tap-vqgan-clip-gan-khac-va-trach-nhiem.md) giúp hệ thống hóa các mô hình và nguyên tắc trách nhiệm đã học trong module.
