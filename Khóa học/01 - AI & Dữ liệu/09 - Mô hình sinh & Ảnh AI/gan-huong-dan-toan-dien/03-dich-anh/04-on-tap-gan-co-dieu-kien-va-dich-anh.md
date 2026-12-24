---
id: "gan--12"
title: "Ôn tập: GAN có điều kiện và dịch ảnh"
description: "Hệ thống hóa cGAN, Pix2Pix và CycleGAN để chọn kiến trúc phù hợp, giải thích các thành phần và đánh giá giới hạn."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "cgan", "dich-anh"]
objectives:
  - "Giải thích cách điều kiện kiểm soát đầu ra của cGAN."
  - "So sánh yêu cầu dữ liệu và mục tiêu huấn luyện của Pix2Pix với CycleGAN."
  - "Liệt kê vai trò của generator, discriminator và các hàm mất mát chính."
  - "Vận dụng tiêu chí ghép cặp dữ liệu để chọn Pix2Pix hoặc CycleGAN."
prerequisites:
  - "CycleGAN: dịch ảnh không cần ghép cặp"
assessment: true
---

# Ôn tập: GAN có điều kiện và dịch ảnh
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối ba ý: điều kiện giúp định hướng GAN, Pix2Pix học từ các cặp ảnh, còn CycleGAN học từ hai miền ảnh không ghép cặp. Nắm rõ dữ liệu và hàm mất mát giúp chọn đúng phương pháp và nhận ra giới hạn của kết quả.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.
Module bắt đầu từ **conditional GAN** (GAN có điều kiện, cGAN), nơi generator nhận thêm nhãn hoặc thuộc tính mong muốn. Từ đó, ta xét dịch ảnh: Pix2Pix cần ảnh đầu vào và ảnh đích tương ứng; CycleGAN chỉ cần hai tập ảnh độc lập và dùng ràng buộc chu kỳ để giữ thông tin khi chuyển đi rồi quay lại.

Bài ôn tập hệ thống hóa kiến trúc, dữ liệu, mục tiêu và giới hạn. Trọng tâm không phải ghi nhớ tên riêng lẻ mà là suy luận: có cặp ảnh chuẩn thì dùng cách nào, thiếu cặp thì cần cơ chế gì, và kết quả có thể sai ở đâu.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).
- [ ] Giải thích cách đưa điều kiện vào generator và discriminator.
- [ ] So sánh dữ liệu ghép cặp của Pix2Pix với dữ liệu không ghép cặp của CycleGAN.
- [ ] Mô tả GAN loss, L1 loss và cycle consistency loss ở mức trực giác.
- [ ] Chọn kiến trúc cho một tình huống dịch ảnh và nêu rủi ro cần kiểm tra.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.
- [GAN có điều kiện (cGAN)](./01-gan-co-dieu-kien-cgan.md): nhãn điều kiện đi vào hai mạng như thế nào.
- [Pix2Pix: dịch ảnh có dữ liệu ghép cặp](./02-pix2pix-dich-anh-co-du-lieu-ghep-cap.md): học ánh xạ từ ảnh nguồn sang ảnh đích.
- [CycleGAN: dịch ảnh không cần ghép cặp](./03-cyclegan-dich-anh-khong-can-ghep-cap.md): hai chiều chuyển đổi và tính nhất quán chu kỳ.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.
```mermaid
flowchart LR
A["Nhiễu và nhãn điều kiện"] --> B["cGAN"]
B --> C["Dịch ảnh"]
C --> D["Pix2Pix: ảnh ghép cặp"]
C --> E["CycleGAN: ảnh không ghép cặp"]
D --> F["GAN loss và L1 loss"]
E --> G["Hai generator và cycle loss"]
F --> H["Chọn theo dữ liệu"]
G --> H
```
Điều kiện bổ sung tín hiệu điều khiển cho quá trình sinh ảnh, nhưng không làm latent vector trở nên hoàn toàn dễ diễn giải. Pix2Pix ghép ảnh nguồn, ảnh đích và điều kiện tương ứng để học ánh xạ có giám sát. CycleGAN có hai generator và hai discriminator vì cần đánh giá cả hai miền và chiều chuyển đổi. Cycle loss khuyến khích ảnh đi qua một vòng chuyển đổi rồi quay về gần ảnh ban đầu; nó không đảm bảo mọi chi tiết đều được bảo toàn tuyệt đối.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **latent vector** (vector ẩn) | Nhiễu đầu vào biểu diễn một trạng thái tiềm ẩn dùng để sinh ảnh; các chiều của nó thường khó gắn trực tiếp với thuộc tính dễ hiểu. | Nhiễu tạo ra một chữ số khác nhau. |
| **conditional GAN, cGAN** (GAN có điều kiện) | GAN đưa thông tin bổ sung như nhãn lớp vào generator và discriminator để định hướng việc sinh và đánh giá ảnh. | Nhãn lớp yêu cầu sinh số 4. |
| **image-to-image translation** (dịch ảnh sang ảnh) | Bài toán ánh xạ ảnh ở miền nguồn thành ảnh ở miền đích theo một quan hệ mong muốn. | Bản đồ biên thành ảnh giày. |
| **paired dataset** (dữ liệu ghép cặp) | Tập dữ liệu có ảnh nguồn và ảnh đích tương ứng cho cùng nội dung hoặc mẫu. | Đường viền mèo đi kèm ảnh mèo thật. |
| **unpaired dataset** (dữ liệu không ghép cặp) | Hai tập ảnh thuộc hai miền nhưng không có chỉ định cặp tương ứng từng ảnh. | Tập ngựa và tập ngựa vằn độc lập. |
| **Pix2Pix** | Kiến trúc cGAN cho dịch ảnh có giám sát bằng các cặp ảnh tương ứng. | Bản đồ vệ tinh thành bản đồ đường phố. |
| **U-Net** | Kiến trúc generator có nhánh mã hóa giảm kích thước và nhánh giải mã tăng kích thước, thường nối các tầng tương ứng để chuyển đặc trưng mức thấp. | Dùng cho ánh xạ bản đồ cạnh sang ảnh. |
| **PatchGAN** | Discriminator đánh giá các vùng nhỏ của ảnh, tạo ma trận điểm thật giả thay vì chỉ một điểm cho toàn ảnh. | Chấm nhiều patch của ảnh giày. |
| **sigmoid cross-entropy loss** (mất mát entropy chéo sigmoid) | Hàm mất mát nhị phân so sánh điểm dự đoán với nhãn thật hoặc giả. | Discriminator học gán ảnh thật nhãn 1. |
| **GAN loss** (mất mát đối kháng) | Mục tiêu đối kháng khuyến khích generator tạo ảnh khiến discriminator khó nhận ra là giả. | Ảnh giả được chấm gần nhãn thật. |
| **L1 loss** (mất mát L1) | Sai khác tuyệt đối trung bình giữa ảnh sinh và ảnh đích theo từng giá trị pixel. | Tính trung bình độ lệch pixel giữa hai ảnh. |
| **CycleGAN** | Mạng đối sinh nhất quán chu kỳ, dịch giữa hai miền không cần cặp ảnh tương ứng. | Chuyển ngựa thành ngựa vằn. |
| **cycle consistency loss** (mất mát nhất quán chu kỳ) | Phạt sai khác giữa ảnh ban đầu và ảnh được tái tạo sau khi chuyển qua miền kia rồi quay lại. | Ngựa → ngựa vằn → ngựa gần ảnh đầu. |
| **adversarial loss** (mất mát đối kháng) | Mất mát buộc ảnh chuyển miền trông giống ảnh thật thuộc miền đích, theo đánh giá của discriminator miền đó. | Ảnh ngựa vằn giả giống phân bố ảnh ngựa vằn thật. |
| **random jitter** (biến đổi ngẫu nhiên nhẹ) | Phép biến đổi ngẫu nhiên trong tiền xử lý, chẳng hạn thay đổi vị trí cắt hoặc lật, nhằm tăng đa dạng mẫu huấn luyện. | Cắt ngẫu nhiên cặp ảnh đồng bộ. |
| **normalize** (chuẩn hóa) | Đưa giá trị ảnh về thang đo thuận tiện cho mô hình. | Chuẩn hóa pixel trước khi đưa vào mạng. |
| **gradient** (gradient) | Đạo hàm cho biết hướng điều chỉnh trọng số để giảm mất mát trong huấn luyện. | Tính gradient rồi cập nhật trọng số mạng. |

cGAN giúp điều khiển loại hoặc đặc điểm ảnh, nhưng chất lượng không tự động tốt hơn trong mọi trường hợp; còn phụ thuộc dữ liệu và cách huấn luyện. Pix2Pix thường dùng U-Net làm generator và PatchGAN làm discriminator. Trong Pix2Pix, GAN loss khuyến khích tính chân thực, còn L1 loss giữ đầu ra gần ảnh đích theo pixel. CycleGAN bổ sung chu kỳ để huấn luyện khi không có ảnh đích ghép đôi. Cách ghép các hàm mất mát thường dùng trọng số, nên tổng quát không nhất thiết chỉ là phép cộng không trọng số.

> [!NOTE] Hiệu chỉnh
> Cách mô tả Pix2Pix nhận thêm vector nhiễu độc lập có thể gây hiểu nhầm: cấu hình phổ biến dùng dropout trong generator để tạo biến thiên, còn ánh xạ thường được mô tả chủ yếu từ ảnh điều kiện. CycleGAN thuộc họ GAN có điều kiện theo ảnh đầu vào, nhưng không cần nhãn lớp rời rạc như cGAN sinh chữ số.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu về lựa chọn kiến trúc:** Giả sử một nhóm có nhiều ảnh đường viền của tòa nhà và ảnh chụp đúng tòa nhà tương ứng. Xét trước hết cấu trúc dữ liệu: mỗi đầu vào đã có đích để so sánh, vì vậy Pix2Pix tận dụng trực tiếp cặp giám sát. CycleGAN có thể học từ hai miền riêng, nhưng ở đây bỏ qua thông tin tương ứng sẵn có; cGAN cơ bản chỉ nói đến điều kiện, không phải tên cụ thể cho quy trình dịch ảnh ghép cặp.

**Câu về CycleGAN:** Giả sử chỉ có các ảnh ngựa và ảnh ngựa vằn độc lập. CycleGAN dùng generator G chuyển miền ngựa sang ngựa vằn, generator F chuyển ngược; discriminator ở mỗi miền kiểm tra ảnh có giống ảnh thật trong miền đó không. Không thể kết luận cycle loss tự nó làm ảnh chân thực: mục tiêu chân thực đến từ adversarial loss, còn chu kỳ giúp ảnh quay về gần đầu vào.

**Câu về Pix2Pix loss:** Với một ảnh đích, L1 đo sai khác pixel giữa ảnh sinh và ảnh đích; discriminator dùng nhãn thật/giả để tạo tín hiệu đối kháng. Vì vậy phát biểu “L1 thay thế hoàn toàn discriminator” sai, cũng như phát biểu “GAN loss đảm bảo từng pixel khớp” sai. Hai mục tiêu bổ trợ nhau.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.
- **Nhiễu ngẫu nhiên và điều kiện:** nhiễu tạo biến thiên; điều kiện yêu cầu loại hoặc thuộc tính mong muốn. Chỉ thêm nhiễu không bảo đảm sinh đúng lớp.
- **Ghép cặp và không ghép cặp:** Pix2Pix học từ các cặp nguồn–đích; CycleGAN cần hai miền nhưng không cần biết ảnh nào tương ứng.
- **GAN loss và L1 loss:** GAN loss hướng tới vẻ chân thực theo discriminator; L1 đo độ lệch pixel với đích đã biết.
- **Cycle loss và adversarial loss:** cycle loss khuyến khích khả năng quay lại ảnh ban đầu; adversarial loss khuyến khích ảnh chuyển miền trông thuộc miền đích.
- **Discriminator toàn ảnh và PatchGAN:** PatchGAN đưa ra đánh giá theo vùng; đó vẫn là discriminator, không phải phép đo trực tiếp độ chính xác từng pixel.
- **Chất lượng miền đích và bảo toàn nội dung:** ảnh có thể trông hợp miền mới nhưng làm đổi nền hoặc người ngoài ý muốn. Cần kiểm tra nội dung cụ thể.
- **Miền có hình dạng tương tự và khác biệt lớn:** CycleGAN thường phù hợp hơn khi biến đổi chủ yếu là màu hoặc kết cấu. Ngựa sang ô tô là thay đổi hình dạng lớn và thường khó hơn.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tính toán, tự luận ngắn).

### Câu 1

Trong GAN truyền thống, đầu vào nào trực tiếp định hướng generator tạo ra một lớp ảnh cụ thể?

A. Nhãn lớp được nối vào cả hai mạng  
B. Nhiễu ngẫu nhiên, không có nhãn điều kiện  
C. Ảnh đích tương ứng cho từng mẫu  
D. Ma trận điểm của PatchGAN  

**Đáp án:** B. **Giải thích:** GAN truyền thống sinh từ latent vector ngẫu nhiên; A mô tả cGAN, C là giám sát ghép cặp, D là đầu ra của discriminator.

### Câu 2

Trong cGAN, thông tin nhãn hoặc thuộc tính mong muốn được đưa vào những thành phần nào?

A. Chỉ discriminator  
B. Chỉ generator  
C. Cả generator và discriminator  
D. Chỉ bộ tiền xử lý  

**Đáp án:** C. **Giải thích:** Generator dùng điều kiện để sinh ảnh và discriminator nhận điều kiện khi đánh giá ảnh; A và B thiếu một mạng, D không phải cơ chế cốt lõi.

### Câu 3

Pix2Pix phù hợp nhất với tình huống dữ liệu nào?

A. Hai tập ảnh độc lập không có ảnh tương ứng  
B. Chỉ có một tập ảnh đích không có ảnh nguồn  
C. Ảnh ngẫu nhiên không có mục tiêu dịch  
D. Ảnh nguồn và ảnh đích được ghép tương ứng  

**Đáp án:** D. **Giải thích:** Pix2Pix cần paired dataset; A mô tả bối cảnh điển hình của CycleGAN, còn B và C không cung cấp bài toán ánh xạ có giám sát.

### Câu 4

Một nhóm có tập ảnh ngựa và tập ảnh ngựa vằn độc lập, không có ảnh chụp cùng cá thể để ghép cặp. Nhóm muốn đổi kết cấu lông. Phương pháp nào phù hợp hơn?

A. CycleGAN  
B. Pix2Pix  
C. GAN truyền thống không điều kiện  
D. Chỉ dùng L1 loss  

**Đáp án:** A. **Giải thích:** CycleGAN được thiết kế cho chuyển miền không ghép cặp và phù hợp với đổi kết cấu giữa hình dạng tương tự. Pix2Pix cần cặp ảnh, GAN thường không định nghĩa ánh xạ ảnh nguồn–đích, còn L1 đơn lẻ không phải kiến trúc.

### Câu 5

Trong Pix2Pix, L1 loss chủ yếu đo điều gì?

A. Mức discriminator phân biệt được ảnh thật  
B. Sai khác tuyệt đối trung bình giữa ảnh sinh và ảnh đích  
C. Mức ảnh thuộc đúng miền theo nhãn lớp  
D. Số patch mà discriminator tạo ra  

**Đáp án:** B. **Giải thích:** L1 đo độ lệch pixel giữa ảnh sinh và ảnh đích; A gần với mục tiêu discriminator, C là điều kiện lớp, D là đặc điểm dạng đầu ra của PatchGAN.

### Câu 6

Discriminator của Pix2Pix thường nhận gì để đánh giá một ảnh đầu ra?

A. Chỉ latent vector và nhãn lớp  
B. Chỉ ảnh nguồn chưa biến đổi  
C. Ảnh nguồn cùng ảnh đích thật hoặc ảnh sinh  
D. Hai ảnh đầu ra của generator liên tiếp  

**Đáp án:** C. **Giải thích:** Discriminator đánh giá cặp điều kiện–đầu ra để xét tính phù hợp và chân thực; các lựa chọn khác không mô tả đầu vào cốt lõi của nó.

### Câu 7

Trong CycleGAN, vai trò của hai generator G và F là gì?

A. G và F đều phân loại ảnh thật, giả  
B. G chỉ tạo nhiễu, F chỉ dự đoán nhãn  
C. G chuyển ảnh trong cùng một miền, F chuẩn hóa pixel  
D. G chuyển từ miền X sang Y, F chuyển từ Y về X  

**Đáp án:** D. **Giải thích:** Hai generator tạo hai chiều chuyển đổi; việc phân biệt ảnh thật giả thuộc về hai discriminator, không phải G và F.

### Câu 8

Cycle consistency loss trong CycleGAN khuyến khích điều gì?

A. Ảnh sau khi chuyển đi rồi quay lại gần ảnh ban đầu  
B. Ảnh giả chỉ cần có màu trung bình của miền đích  
C. Hai tập ảnh độc lập trở thành các cặp được gán nhãn  
D. Discriminator luôn dự đoán mọi ảnh là thật  

**Đáp án:** A. **Giải thích:** Mất mát chu kỳ so sánh ảnh gốc với ảnh tái tạo sau vòng chuyển đổi; nó không tạo cặp dữ liệu mới hay thay thế mục tiêu đối kháng.

### Câu 9

PatchGAN tạo đánh giá nào?

A. Một nhãn lớp duy nhất cho toàn bộ tập dữ liệu  
B. Ma trận điểm thật/giả theo các vùng ảnh  
C. Bản đồ cạnh chính xác của ảnh đầu vào  
D. Vector latent dễ diễn giải cho từng pixel  

**Đáp án:** B. **Giải thích:** PatchGAN phân loại các patch và trả về ma trận điểm; nó không phải bộ phát hiện cạnh hay bộ sinh latent.

### Câu 10

Pix2Pix kết hợp GAN loss và L1 loss như thế nào về mặt mục tiêu?

A. GAN loss giữ chính xác từng pixel, L1 làm ảnh trông thật  
B. Cả hai chỉ dùng để huấn luyện discriminator  
C. GAN loss khuyến khích vẻ chân thực, L1 giữ gần ảnh đích  
D. L1 loss loại bỏ nhu cầu có ảnh ghép cặp  

**Đáp án:** C. **Giải thích:** Hai mất mát bổ trợ nhau: đối kháng hướng tới tính chân thực, L1 hướng tới tương đồng với ảnh đích; L1 không xóa yêu cầu dữ liệu cặp.

### Câu 11

Phát biểu sau đúng hay sai: “CycleGAN thường thuận lợi hơn khi hai miền có hình dạng tương tự và khác nhau chủ yếu về màu sắc hoặc kết cấu.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chuyển đổi như ngựa sang ngựa vằn giữ hình dạng tương tự; thay đổi lớn như ngựa sang ô tô khó hơn.

### Câu 12

Phát biểu sau đúng hay sai: “Có cycle consistency loss thì CycleGAN chắc chắn không làm thay đổi người hoặc nền ngoài ý muốn.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cycle loss không bảo đảm mọi chi tiết được giữ nguyên; người hoặc nền vẫn có thể bị biến đổi ngoài ý muốn.

### Câu 13

Giả sử nhóm thiết kế hệ thống biến ảnh đen trắng thành ảnh màu và có đúng ảnh màu tham chiếu cho từng đầu vào. Nên bắt đầu từ mô hình nào, và vì sao?

**Đáp án:** Nên bắt đầu từ Pix2Pix vì có cặp ảnh nguồn–đích tương ứng để huấn luyện ánh xạ có giám sát.

### Câu 14

Nêu hai hạn chế có thể gặp khi dùng CycleGAN.

**Đáp án:** Huấn luyện có thể tốn tài nguyên và thời gian hơn Pix2Pix; mô hình có thể xử lý kém khi hai miền khác hình dạng nhiều hoặc làm biến đổi nền và đối tượng không phải mục tiêu.

### Câu 15

Nêu sự khác nhau giữa điều kiện trong cGAN và tính nhất quán chu kỳ trong CycleGAN.

**Đáp án:** Điều kiện là thông tin được đưa vào generator và discriminator để định hướng loại ảnh hoặc phép dịch. Nhất quán chu kỳ là mục tiêu so sánh ảnh ban đầu với ảnh tái tạo sau khi chuyển qua miền kia rồi quay lại.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.
- cGAN thêm nhãn hoặc đặc điểm vào generator và discriminator để điều khiển đầu ra.
- Pix2Pix là phương pháp dịch ảnh có điều kiện, cần dữ liệu nguồn–đích ghép cặp.
- Generator Pix2Pix thường dùng U-Net; PatchGAN đánh giá các vùng của ảnh.
- GAN loss khuyến khích ảnh đầu ra trông chân thực; L1 loss giữ ảnh gần đích theo pixel.
- CycleGAN dùng hai generator và hai discriminator cho hai chiều giữa hai miền không ghép cặp.
- Cycle loss khuyến khích tái tạo gần ảnh ban đầu; adversarial loss hướng ảnh tới miền đích.
- CycleGAN hữu ích khi thiếu cặp ảnh nhưng có thể tốn tài nguyên, khó với khác biệt hình dạng lớn và gây biến đổi ngoài ý muốn.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học mô hình khuếch tán (diffusion) để so sánh hai họ mô hình sinh ảnh).
Tiếp theo, học [SRGAN: tăng độ phân giải ảnh](../04-sieu-phan-giai-va-tao-anh/01-srgan-tang-do-phan-giai-anh.md) để xem GAN được dùng cho bài toán khôi phục chi tiết ở ảnh độ phân giải cao.
