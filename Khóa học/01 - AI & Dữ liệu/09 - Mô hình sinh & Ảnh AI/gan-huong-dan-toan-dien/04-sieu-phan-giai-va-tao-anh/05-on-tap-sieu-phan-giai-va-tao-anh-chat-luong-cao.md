---
id: "gan--17"
title: "Ôn tập: Siêu phân giải và tạo ảnh chất lượng cao"
description: "Hệ thống hóa và vận dụng các ý tưởng siêu phân giải, không gian ẩn và điều khiển phong cách trong GAN."
order: 5
duration: 30
difficulty: "intermediate"
language: "vi"
tags: ["gan", "mo-hinh-sinh", "sieu-phan-giai", "tao-anh"]
objectives:
  - "Giải thích nhiệm vụ siêu phân giải và vai trò của các hàm mất mát trong SRGAN."
  - "So sánh các cải tiến kiến trúc và huấn luyện của ESRGAN với SRGAN."
  - "Mô tả cách ProGAN tăng dần độ phân giải và ý nghĩa của không gian ẩn."
  - "Phân biệt luồng xử lý và khả năng điều khiển của StyleGAN cùng các phiên bản sau."
prerequisites:
  - "StyleGAN và các phiên bản"
assessment: true
---

# Ôn tập: Siêu phân giải và tạo ảnh chất lượng cao

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý tưởng từ khôi phục chi tiết ảnh đến sinh ảnh độ phân giải cao có thể điều khiển. Nắm được khác biệt giữa độ trung thực nội dung và vẻ tự nhiên giúp bạn chọn mô hình và đánh giá kết quả thận trọng hơn.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu với **super-resolution (siêu phân giải)**: tái tạo ảnh độ phân giải cao từ ảnh độ phân giải thấp. SRGAN kết hợp một mạng sinh với mục tiêu đối kháng và mục tiêu giữ nội dung để ảnh vừa có vẻ tự nhiên vừa không rời quá xa ảnh đầu vào. ESRGAN tiếp tục sửa kiến trúc và cách tính mất mát để tạo chi tiết rõ hơn.

Sau đó, ProGAN giới thiệu cách huấn luyện tăng dần từ ảnh nhỏ lên ảnh lớn. Không gian ẩn là biểu diễn số trung gian mà mạng sinh chuyển thành ảnh. StyleGAN mở rộng khả năng điều khiển đặc điểm ảnh qua một không gian trung gian, đồng thời thêm nhiễu ở các tầng để tạo biến thiên chi tiết. Bài ôn giúp bạn ghép các ý đó thành bản đồ, nhận diện giới hạn của việc “phục hồi”, và tự kiểm tra bằng câu hỏi nhiều dạng.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích nhiệm vụ SR và nêu vai trò của adversarial loss, content loss trong SRGAN.
- [ ] So sánh Bicubic, ResNet, SRGAN và các thay đổi chính của ESRGAN.
- [ ] Mô tả progressive growing, latent space và luồng Z sang W của StyleGAN.
- [ ] Vận dụng kiến thức để đánh giá một kết quả siêu phân giải và chỉ ra giới hạn của nó.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [SRGAN: tăng độ phân giải ảnh](./01-srgan-tang-do-phan-giai-anh.md), [ESRGAN: cải tiến siêu phân giải](./02-esrgan-cai-tien-sieu-phan-giai.md) và [ProGAN và không gian ẩn](./03-progan-va-khong-gian-an.md). Bài liền trước là [StyleGAN và các phiên bản](./04-stylegan-va-cac-phien-ban.md). Bạn nên nhớ Generator tạo ảnh, Discriminator phân biệt ảnh thật và ảnh sinh, còn hàm mất mát định hướng cách hai mạng học.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Ảnh độ phân giải thấp"] --> B["SRGAN: nội dung và đối kháng"]
B --> C["ESRGAN: RDB và RaGAN"]
D["ProGAN: tăng độ phân giải dần"] --> E["Không gian ẩn"]
E --> F["StyleGAN: không gian W và noise"]
C --> G["Ảnh độ phân giải cao"]
F --> G
```

SRGAN giải bài toán nâng độ phân giải có điều kiện theo ảnh thấp, nên đầu vào là ảnh chứ không phải chỉ một vector ngẫu nhiên. ESRGAN vẫn làm siêu phân giải nhưng cải tiến khối đặc trưng và mục tiêu huấn luyện. ProGAN giải bài toán sinh ảnh bằng cách mở rộng dần độ phân giải trong lúc huấn luyện. Không gian ẩn tạo cầu nối giữa các con số đầu vào và đặc điểm ảnh. StyleGAN tổ chức việc điều khiển phong cách bằng ánh xạ sang W và nhiễu chi tiết.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Super-resolution (SR, siêu phân giải)** | Tái tạo ảnh độ phân giải cao từ ảnh độ phân giải thấp. | Phóng lớn ảnh mờ để suy đoán kết cấu tóc. |
| **Perceptual loss (mất mát cảm nhận)** | Nhóm mục tiêu đánh giá ảnh qua đặc trưng cảm nhận; trong SRGAN gồm adversarial loss và content loss. | Cân bằng ảnh trông thật với ảnh vẫn đúng nội dung. |
| **Adversarial loss (mất mát đối kháng)** | Tín hiệu từ trò chơi Generator–Discriminator, khuyến khích ảnh sinh trông tự nhiên. | Discriminator học phân biệt ảnh thật và ảnh SR. |
| **Content loss (mất mát nội dung)** | Đo độ giống nội dung ở mức đặc trưng thay vì chỉ so từng pixel. | Giữ ảnh mèo còn nhận ra là mèo sau phóng lớn. |
| **Residual block (khối dư)** | Khối mạng có đường tắt để kết hợp thông tin đầu vào với biến đổi qua các lớp. | Đường tắt giúp tín hiệu đặc trưng đi qua nhiều lớp. |
| **Skip connection (kết nối tắt)** | Kết nối đưa thông tin từ lớp trước tới lớp sau, hỗ trợ truyền đặc trưng và gradient. | Đầu vào khối được cộng hoặc kết hợp với đầu ra khối. |
| **Discriminator (mạng phân biệt)** | Mạng đánh giá ảnh thật hay ảnh sinh; SRGAN dùng CNN và đầu ra sigmoid biểu diễn xác suất. | Giá trị gần 1 nghiêng về ảnh thật, gần 0 nghiêng về ảnh giả trong cách mô tả nhị phân. |
| **Bicubic (nội suy bicubic)** | Cách nội suy ảnh không dùng mạng nơ-ron; thường tạo ảnh phóng lớn nhưng thiếu sắc nét. | Phóng lớn ảnh bằng nội suy lân cận. |
| **ResNet (mạng dư)** | Kiến trúc mạng dùng kết nối dư; trong so sánh ở module, hiệu quả hơn Bicubic nhưng chưa đạt mức chi tiết mong muốn. | Dùng các khối dư để xử lý ảnh. |
| **ESRGAN (Enhanced SRGAN)** | Biến thể SRGAN dùng RDB, bỏ Batch Normalization và điều chỉnh hàm mất mát. | Kết cấu cỏ hoặc mặt mèo thường rõ hơn SRGAN. |
| **Residual in Residual Dense Block (RDB, khối dày đặc dư trong dư)** | Cấu trúc lồng các khối dày đặc và đường dư; các lớp tích chập, Leaky ReLU và thông tin gốc được kết hợp. | Đặc trưng từ nhiều lớp được nối/kết hợp để giữ thông tin. |
| **Batch Normalization (chuẩn hóa theo lô)** | Lớp chuẩn hóa kích hoạt theo thống kê của lô; ESRGAN bỏ lớp này để tránh làm mất một phần thông tin chi tiết trong thiết lập siêu phân giải. | Bỏ chuẩn hóa ở các khối đặc trưng. |
| **Relativistic Average GAN (RaGAN, GAN trung bình tương đối)** | Biến thể đối kháng so sánh tương đối tính “thật” giữa ảnh thật và ảnh sinh, thay cho cách đánh giá độc lập thông thường. | Discriminator xét ảnh sinh thật hơn hay kém ảnh thật trung bình. |
| **Perceptual loss cải tiến** | Trong ESRGAN, đặc trưng được lấy trước activation để tính mục tiêu cảm nhận. | So sánh biểu diễn trung gian trước khi áp hàm kích hoạt. |
| **Pixel-wise loss (mất mát theo pixel)** | Mất mát tính sai khác trực tiếp giữa các pixel; ví dụ dùng mean squared error (MSE, lỗi bình phương trung bình). | Đối chiếu từng vị trí pixel của ảnh tái tạo và ảnh đích. |
| **Ground truth (ảnh chuẩn)** | Ảnh mục tiêu được xem là chuẩn để so sánh với ảnh tái tạo. | Đối chiếu ảnh SR với ảnh HR tương ứng. |
| **Upsampling (lấy mẫu lên)** | Các phép biến đổi làm tăng kích thước không gian của đặc trưng hoặc ảnh. | Tầng cuối biến đặc trưng thành ảnh lớn hơn. |
| **Progressive growing (tăng trưởng dần)** | Cách huấn luyện bắt đầu ở độ phân giải thấp rồi thêm các tầng để tăng độ phân giải cho cả Generator và Discriminator. | Tiến trình trong tài liệu khóa học đi từ 4×4 lên 8×8 rồi tới 1024×1024. |
| **Latent space (không gian ẩn)** | Không gian biểu diễn trung gian; điểm trong không gian tương ứng với một mã có thể được Generator biến thành ảnh. | Đổi vector đầu vào có thể đổi khuôn mặt sinh ra. |
| **Latent Z (không gian Z)** | Vector ngẫu nhiên đầu vào trong cách mô tả StyleGAN. | Lấy một vector Z làm mã khởi đầu cho ảnh. |
| **Intermediate W (không gian W trung gian)** | Không gian sau mạng ánh xạ từ Z, thuận tiện hơn để điều khiển các thuộc tính phong cách. | Thay đổi mã W có thể tác động đặc điểm ở các mức khác nhau. |
| **Style transfer (chuyển phong cách)** | Ý tưởng điều khiển cách các đặc điểm phong cách được thể hiện trong ảnh. | Điều chỉnh tóc hoặc diện mạo mà vẫn sinh ảnh cùng miền. |
| **Adaptive Instance Normalization (AdaIN, chuẩn hóa thể hiện thích nghi)** | Cơ chế điều chỉnh đặc trưng theo mã phong cách; tên này khác với progressive growing và không phải phép đổi độ phân giải. | Mã phong cách tác động thống kê đặc trưng ở tầng. |
| **Gaussian noise (nhiễu Gaussian)** | Nhiễu ngẫu nhiên được đưa vào các tầng để bổ sung biến thiên chi tiết cục bộ. | Tạo khác biệt nhỏ về kết cấu tóc. |
| **Alias-Free GAN (GAN hạn chế răng cưa)** | Định hướng của StyleGAN3 nhằm giảm hiện tượng aliasing và cải thiện tính nhất quán khi biến đổi ảnh. | Đặc điểm không bị trượt bất thường khi ảnh dịch chuyển. |

> [!NOTE] Hiệu chỉnh
> Một số mô tả rút gọn dễ gán nhầm tên. StyleGAN dùng **AdaIN** (Adaptive Instance Normalization) trong StyleGAN đời đầu, không phải “ADA” để đổi độ phân giải; **ADA** thường chỉ adaptive discriminator augmentation. StyleGAN3 được gọi là *Alias-Free Generative Adversarial Networks*, không có nghĩa mọi chi tiết đều hoàn hảo. ProGAN là *Progressive Growing of GANs*; gọi đây là “game” là nhầm từ.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 3** kiểm tra sự khác nhau giữa SRGAN và ESRGAN. Hãy tách câu hỏi thành hai phần: kiến trúc và mục tiêu. SRGAN có residual blocks và perceptual loss gồm thành phần đối kháng cùng nội dung; ESRGAN dùng Residual-in-Residual Dense Blocks, bỏ Batch Normalization, dùng RaGAN và thay cách tính perceptual loss. Vì thế phương án chỉ nói “ESRGAN là Bicubic có thêm CNN” sai; phương án gán mọi thay đổi cho việc tăng kích thước ảnh cũng không đủ.

**Câu 8** hỏi về thông tin đầu vào đã mất. Khi ảnh thấp không còn dấu vết của một chi tiết, mô hình không thể biết chính xác chi tiết thật ban đầu là gì. Nó có thể tạo một kết cấu hợp lý theo mẫu đã học, nhưng đó là dự đoán chứ không phải phục hồi bằng chứng. Do vậy, chọn phát biểu “mô hình luôn khôi phục đúng” là sai; cũng sai nếu kết luận rằng mô hình không thể tạo thêm bất kỳ chi tiết nào.

**Câu 11** phân biệt Z, W và nhiễu. Theo luồng được trình bày, Z được ánh xạ thành W, W cung cấp tín hiệu phong cách cho mạng sinh, còn noise bổ sung biến thiên chi tiết. Phương án nói noise là ảnh đầu vào HR nhầm giữa nhiễu nội bộ và dữ liệu đích; phương án nói W là đầu ra ảnh cũng bỏ qua bước Generator.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Ảnh sắc nét hơn** không đồng nghĩa **chi tiết được xác minh là đúng**. SRGAN/ESRGAN có thể tạo kết cấu trông hợp lý nhưng không có cách khôi phục chính xác thông tin đã mất hoàn toàn.
- **Content loss** không phải đơn giản là mất mát pixel. Nó nhắm vào tương đồng cảm nhận/đặc trưng; pixel-wise loss mới trực tiếp so từng vị trí, thường dùng MSE.
- **Adversarial loss** thúc đẩy vẻ tự nhiên, nhưng không tự bảo đảm nội dung đúng. Vì thế cần cân bằng với mục tiêu giữ nội dung.
- **SRGAN và ESRGAN** đều tăng độ phân giải; ESRGAN không phải một tên khác cho bicubic. ESRGAN thay đổi khối đặc trưng, chuẩn hóa và cách huấn luyện đối kháng.
- **Tăng trưởng dần của ProGAN** là chiến lược huấn luyện ở độ phân giải tăng dần, không phải việc nội suy một ảnh đơn lẻ từ 4×4 lên ảnh lớn.
- **Z, W và noise** có vai trò khác nhau. Z là mã ngẫu nhiên khởi đầu, W là biểu diễn phong cách trung gian, noise bổ sung biến thiên chi tiết.
- **AdaIN** và **progressive growing** không phải một. Một bên điều chỉnh đặc trưng theo phong cách, một bên mô tả lịch mở rộng độ phân giải khi huấn luyện.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Nhiệm vụ chính của siêu phân giải là gì?

A. Tái tạo ảnh độ phân giải cao từ ảnh độ phân giải thấp  
B. Phân loại ảnh thành các nhãn cố định  
C. Nén ảnh thành một tệp nhỏ hơn  
D. Tạo chú thích văn bản cho ảnh  

**Đáp án:** A. **Giải thích:** SR dự đoán ảnh độ phân giải cao từ ảnh thấp; các lựa chọn còn lại là nhiệm vụ khác.

### Câu 2

Những hàm mất mát nào được tổng hợp trong mô tả ESRGAN? (chọn nhiều)

A. GAN loss  
B. Perceptual loss  
C. Pixel-wise loss  
D. Latent Z và Gaussian noise  

**Đáp án:** A, B, C. **Giải thích:** Mô tả ESRGAN tổng hợp GAN loss, perceptual loss và pixel-wise loss; Batch Normalization, upsampling và sigmoid không phải các mục trong danh sách hàm mất mát đó.

### Câu 3

Thay đổi nào mô tả đúng ESRGAN so với SRGAN?

A. Bỏ Generator và chỉ nội suy bicubic  
B. Dùng latent Z làm ảnh thấp đầu vào  
C. Dùng Residual-in-Residual Dense Blocks, bỏ Batch Normalization và dùng RaGAN  
D. Chỉ thay Discriminator bằng bộ phân loại văn bản  

**Đáp án:** C. **Giải thích:** Đây là các cải tiến được nêu cho ESRGAN. Những lựa chọn khác mô tả nhiệm vụ không liên quan hoặc loại bỏ cấu trúc GAN.

### Câu 4

Trong ESRGAN, perceptual loss cải tiến được tính dựa trên đặc trưng ở thời điểm nào?

A. Sau khi ảnh đã được lưu thành tệp  
B. Chỉ từ đầu ra sigmoid của Discriminator  
C. Sau khi cộng toàn bộ pixel thành một giá trị  
D. Trước khi áp dụng hàm kích hoạt  

**Đáp án:** D. **Giải thích:** Cách tính được nêu dùng đặc trưng trước activation; ba đáp án khác không mô tả điểm thay đổi này.

### Câu 5

Điểm khác nhau phù hợp nhất giữa content loss và pixel-wise loss là gì?

A. Content loss đánh giá tương đồng cảm nhận/đặc trưng, pixel-wise loss so sai khác trực tiếp theo pixel  
B. Content loss chỉ dùng cho văn bản, pixel-wise loss chỉ dùng cho âm thanh  
C. Cả hai luôn là cùng một phép tính MSE  
D. Pixel-wise loss quyết định ảnh thật hay giả, content loss chỉ tăng kích thước ảnh  

**Đáp án:** A. **Giải thích:** Hai mục tiêu đo lường khác nhau; MSE là ví dụ cho pixel-wise loss, không phải định nghĩa của mọi content loss.

### Câu 6

Giả sử một nhóm chỉ cần phóng lớn ảnh nhanh bằng phương pháp nội suy cơ bản, không dùng mạng nơ-ron. Cách nào phù hợp với mô tả đó?

A. StyleGAN  
B. Bicubic  
C. RaGAN  
D. ProGAN  

**Đáp án:** B. **Giải thích:** Bicubic là phương pháp nội suy cơ bản không dùng mạng nơ-ron. RaGAN là mục tiêu đối kháng; StyleGAN và ProGAN là kiến trúc GAN.

### Câu 7

Trong mô tả Discriminator của SRGAN, đầu ra sigmoid gần 1 thường biểu thị điều gì?

A. Ảnh có độ phân giải thấp  
B. Ảnh chắc chắn chứa đầy đủ chi tiết bị mất  
C. Ảnh được đánh giá gần với ảnh thật  
D. Mạng đã hoàn tất upsampling  

**Đáp án:** C. **Giải thích:** Sigmoid được dùng để biểu diễn xác suất/độ tin rằng ảnh là thật; nó không chứng nhận chi tiết được khôi phục chính xác.

### Câu 8

Một ảnh đầu vào đã mất hoàn toàn dấu hiệu của một chi tiết. Nhận định nào chính xác nhất về kết quả của SRGAN hoặc ESRGAN?

A. Mô hình luôn tái tạo chính xác chi tiết ban đầu  
B. Mô hình chỉ có thể sao chép nguyên pixel đầu vào  
C. Mô hình không thể tạo ra bất kỳ pixel mới nào  
D. Mô hình có thể dự đoán chi tiết hợp lý, nhưng không bảo đảm đó là chi tiết thật đã mất  

**Đáp án:** D. **Giải thích:** Siêu phân giải ước lượng từ thông tin còn lại và mẫu đã học. Khi bằng chứng biến mất hoàn toàn, không thể xác nhận dự đoán là bản gốc.

### Câu 9

Trong chiến lược progressive growing của ProGAN, điều gì diễn ra khi huấn luyện tiến triển?

A. Generator và Discriminator bắt đầu ở độ phân giải thấp rồi được mở rộng dần  
B. Chỉ Discriminator tăng kích thước, Generator luôn giữ nguyên  
C. Mạng bỏ dần các lớp để giảm ảnh về 4×4  
D. Mô hình chuyển từ ảnh sang phân loại văn bản  

**Đáp án:** A. **Giải thích:** ProGAN tăng dần khả năng của cả hai mạng bằng cách thêm tầng theo độ phân giải. Những lựa chọn khác đảo ngược hoặc đổi nhiệm vụ.

### Câu 10

Theo luồng StyleGAN được học, mô tả nào đúng về Z và W?

A. Z là ảnh đầu ra, W là nhãn do Discriminator dự đoán  
B. Z được ánh xạ sang W, rồi W điều khiển phong cách trong quá trình sinh ảnh  
C. W là nhiễu Gaussian được cộng sau mỗi pixel  
D. Z chỉ xuất hiện sau khi ảnh đã được tạo xong  

**Đáp án:** B. **Giải thích:** Z là mã ngẫu nhiên ban đầu, W là không gian trung gian từ mạng ánh xạ và được dùng để điều khiển phong cách.

### Câu 11

Trong StyleGAN, Gaussian noise chủ yếu đóng vai trò gì?

A. Thay thế toàn bộ mã W  
B. Phân biệt ảnh thật với ảnh giả  
C. Bổ sung biến thiên chi tiết cục bộ ở các tầng  
D. Làm tăng kích thước dữ liệu huấn luyện  

**Đáp án:** C. **Giải thích:** Noise bổ sung biến thiên nhỏ, chẳng hạn kết cấu, còn mã phong cách W có vai trò điều khiển đặc điểm ở các mức rộng hơn.

### Câu 12

Nhận định sau đúng hay sai: StyleGAN3 được gọi là Alias-Free GAN và vì vậy mọi chi tiết do nó tạo ra đều chắc chắn hoàn hảo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tên Alias-Free nói tới định hướng giảm vấn đề aliasing và cải thiện tính nhất quán khi biến đổi, không bảo đảm mọi chi tiết hoàn hảo.

### Câu 13

Nêu hai lợi ích và một giới hạn của siêu phân giải dựa trên GAN.

**Đáp án:** Mô hình có thể làm ảnh trông sắc nét, tự nhiên hơn và hỗ trợ nâng chất lượng ảnh cũ hoặc ảnh mờ. Tuy vậy, chi tiết đã mất hoàn toàn không thể được khôi phục chắc chắn; mô hình chỉ có thể dự đoán.

### Câu 14

Giải thích vì sao SRGAN cần cả mục tiêu đối kháng lẫn mục tiêu nội dung.

**Đáp án:** Mục tiêu đối kháng khuyến khích ảnh có vẻ tự nhiên, còn mục tiêu nội dung giúp giữ ý nghĩa và đặc trưng của ảnh gốc. Chỉ tối ưu vẻ tự nhiên có thể làm lệch nội dung, còn chỉ giữ nội dung có thể chưa tạo được chi tiết sắc nét.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- SR biến ảnh độ phân giải thấp thành ảnh có độ phân giải cao; ứng dụng có thể gồm ảnh cũ, y tế, giám sát và chỉnh sửa ảnh.
- SRGAN phối hợp adversarial loss để tăng vẻ tự nhiên với content loss để giữ nội dung.
- ESRGAN dùng RDB, bỏ Batch Normalization, dùng RaGAN và cải tiến perceptual loss; pixel-wise loss như MSE vẫn có thể là một thành phần.
- Bicubic là nội suy cơ bản; ResNet có thể hiệu quả hơn nhưng SRGAN hướng tới ảnh sắc nét hơn theo mô tả của module.
- Siêu phân giải GAN dự đoán chi tiết dựa trên ảnh vào; nó không thể biết chắc những gì đã mất hoàn toàn.
- ProGAN tăng dần độ phân giải huấn luyện; latent space biểu diễn trung gian giữa mã và ảnh.
- StyleGAN ánh xạ Z sang W, thêm noise cho biến thiên chi tiết; StyleGAN2 và StyleGAN3 là các phiên bản phát triển tiếp.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học mô hình khuếch tán (diffusion) để so sánh hai họ mô hình sinh ảnh).

Tiếp theo, học [VQGAN và CLIP: tạo ảnh từ văn bản](../05-mo-hinh-lon-va-ung-dung/01-vqgan-va-clip-tao-anh-tu-van-ban.md) để xem cách kết hợp biểu diễn ảnh và hướng dẫn bằng ngôn ngữ.
