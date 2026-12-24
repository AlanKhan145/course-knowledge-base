---
id: "gan--20"
title: "GFP-GAN phục chế khuôn mặt và Boundless mở rộng ảnh"
description: "Giải thích cách GFP-GAN phục chế khuôn mặt và Boundless mở rộng ảnh, đồng thời đánh giá mục tiêu, giới hạn và rủi ro của ảnh được tái tạo."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "phuc-che-anh", "inpainting"]
objectives:
  - "Giải thích vai trò của Generative Facial Prior trong phục chế khuôn mặt."
  - "So sánh GFP-GAN với các phương pháp phục chế khuôn mặt và siêu phân giải."
  - "Mô tả cách Boundless suy đoán vùng ảnh bị thiếu và diễn giải ba mức che khuất."
  - "Vận dụng tiêu chí phù hợp để chọn cách phục chế và nhận biết giới hạn của ảnh sinh."
prerequisites:
  - "BigGAN: sinh ảnh quy mô lớn"
assessment: true
---

# GFP-GAN phục chế khuôn mặt và Boundless mở rộng ảnh
> [!SUMMARY] Tóm tắt nhanh
> GFP-GAN dùng tri thức khuôn mặt để phục chế vùng mặt bị suy giảm; Boundless sinh phần ảnh tiếp nối ngoài vùng nhìn thấy. Cả hai tạo chi tiết hợp lý nhưng chi tiết được sinh không mặc nhiên là sự thật đã từng có trong ảnh.

## 1. Tổng quan

Ảnh cũ thường mờ, nhiễu, độ phân giải thấp hoặc bị hỏng; ảnh bị cắt thì thiếu hẳn một phần cảnh. Hai bài toán này cần mô hình suy luận từ phần còn lại, nhưng mục tiêu khác nhau: một bên tập trung vào khuôn mặt, bên kia mở rộng toàn cảnh. GFP-GAN là ví dụ về phục chế có **prior** (tri thức tiên nghiệm) chuyên biệt cho mặt, còn Boundless là mô hình mở rộng ảnh theo ngữ cảnh. Bài này nối tiếp BigGAN: sinh ảnh quy mô lớn bằng cách chuyển từ sinh ảnh mới sang phục chế và hoàn thiện ảnh đầu vào.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của Generative Facial Prior trong phục chế khuôn mặt.
- [ ] So sánh GFP-GAN với các phương pháp phục chế khuôn mặt và siêu phân giải.
- [ ] Mô tả cách Boundless suy đoán vùng ảnh bị thiếu và diễn giải ba mức che khuất.
- [ ] Vận dụng tiêu chí phù hợp để chọn cách phục chế và nhận biết giới hạn của ảnh sinh.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm khái niệm **generator** (bộ sinh) tạo nội dung và **discriminator** (bộ phân biệt) đánh giá tính chân thực trong GAN. Xem lại [BigGAN: sinh ảnh quy mô lớn](./02-biggan-sinh-anh-quy-mo-lon.md) để phân biệt sinh ảnh theo lớp với phục chế ảnh đầu vào. Một mô hình phục chế không chỉ phóng to pixel; nó còn phải suy luận chi tiết nào có thể phù hợp với nội dung nhìn thấy.

## 4. Thử đoán trước

1. Nếu ảnh chỉ còn một phần khuôn mặt, mô hình có thể khôi phục chính xác chi tiết đã mất đến mức nào?
2. Khi mở rộng ảnh ra ngoài khung ban đầu, vùng mới nên giống một bản ghi chắc chắn hay một giả thuyết hợp lý?
3. Nếu mục tiêu là phục chế một chiếc xe mờ, liệu mô hình chuyên khuôn mặt có phải lựa chọn thích hợp?

## 5. Kiến thức cốt lõi

### 5.1. GFP-GAN và tri thức tiên nghiệm về mặt

**Generative Facial Prior** (tri thức tiên nghiệm sinh khuôn mặt) là cách gọi phần tri thức mà mô hình sinh đã học về cấu trúc và diện mạo khuôn mặt. GFP là viết tắt của cụm này. **GFP-GAN** khai thác prior khuôn mặt để phục chế ảnh mặt bị suy giảm, đặc biệt hướng đến ảnh cũ. Đầu vào là ảnh mặt chất lượng thấp; đầu ra là phiên bản có khuôn mặt rõ hơn, với chi tiết được mô hình suy đoán dựa trên các quy luật khuôn mặt đã học.

Điểm mạnh cũng là giới hạn: mô hình tập trung vào khuôn mặt, không phải bộ phục chế tổng quát cho mọi vật thể. Nếu ảnh cần xử lý chủ yếu là xe, nhà hoặc phong cảnh, một phương pháp **super-resolution GAN** (GAN siêu phân giải) phù hợp với miền dữ liệu đó sẽ hợp lý hơn.

### 5.2. Phục chế mặt khác với phóng to đơn thuần

**Face restoration** (phục chế khuôn mặt) thường xử lý đồng thời nhiều suy giảm như mờ, nhiễu và thiếu chi tiết, rồi tạo ra khuôn mặt dễ nhìn hơn. **Super-resolution** (siêu phân giải) nhấn mạnh việc suy ra ảnh có độ phân giải cao hơn từ ảnh thấp; hai mục tiêu có thể chồng lấn. Chẳng hạn, phục chế khuôn mặt thường cũng làm mặt rõ hơn, nhưng không nên xem mọi thao tác tăng độ phân giải là phục chế đầy đủ.

Tài liệu khóa học nêu rằng GFP-GAN hướng tới tăng độ phân giải khuôn mặt mà không thay đổi đặc điểm người trong ảnh, và đối chiếu với PSP, vốn có thể làm thay đổi nội dung hoặc đặc điểm. Đây là mục tiêu mong muốn, không phải bảo đảm tuyệt đối: mọi chi tiết không rõ đều cần được mô hình suy đoán. Khuôn mặt đầu ra có thể trông tự nhiên nhưng khác với người thật ở chi tiết nhỏ.

### 5.3. Một số phương pháp được đem ra so sánh

Tài liệu khóa học liệt kê **HiFaceGAN**, **DFDNet**, **PSP** và **GFPGAN** trong phần so sánh, và ghi nhận GFPGAN có kết quả tốt nhất trong phép so sánh được trình bày. Không nên biến nhận xét đó thành kết luận rằng GFPGAN luôn tốt nhất: kết quả phụ thuộc dữ liệu, mức hư hại, cách đánh giá và cấu hình mô hình. Tên đầy đủ thường dùng cho PSP là **Pixel2Style2Pixel**; đây là một hướng ánh xạ ảnh vào không gian tiềm ẩn của StyleGAN, có thể hữu ích cho phục chế nhưng cũng có thể làm thay đổi chi tiết.

| Phương pháp hoặc nhóm | Trọng tâm | Cách hiểu khi lựa chọn |
|---|---|---|
| GFP-GAN | Phục chế khuôn mặt bằng prior mặt | Dùng khi vùng cần cải thiện chủ yếu là mặt |
| HiFaceGAN, DFDNet | Các hướng phục chế khuôn mặt | So sánh trên cùng dữ liệu và tiêu chí |
| PSP / Pixel2Style2Pixel | Ánh xạ ảnh vào không gian tiềm ẩn StyleGAN | Có thể tái tạo mặt nhưng chi tiết có thể biến đổi |
| GAN siêu phân giải | Tăng chi tiết, độ phân giải theo miền dữ liệu | Cân nhắc khi đối tượng không phải khuôn mặt |

### 5.4. Boundless mở rộng vùng ảnh

**Boundless** là GAN thiết kế để mở rộng vùng ảnh đã bị cắt hoặc chưa có trong khung. Thay vì người dùng tự vẽ phần nối bằng phần mềm như GIMP hay Photoshop, mô hình thêm pixel mới và dự đoán nội dung tiếp nối từ phần ảnh còn nhìn thấy. Việc tái tạo vùng bị cắt theo ngữ cảnh còn được gọi là **outpainting** (mở rộng ảnh ra ngoài khung).

Một cách kiểm tra là che một phần ảnh vốn có rồi yêu cầu mô hình hoàn thành. Tài liệu khóa học nêu ba trường hợp: có 75% ảnh và hoàn thành 25%; có 50% và hoàn thành 50%; có 25% và hoàn thành 75%. Trường hợp cuối khó nhất vì mô hình có ít manh mối nhất và phải sinh phần lớn nội dung.

### 5.5. Luồng xử lý khái quát

Sơ đồ này mô tả ý tưởng chung, không phải kiến trúc đầy đủ của từng mô hình:

```mermaid
flowchart LR
    A["Ảnh đầu vào"] --> B["Xác định vùng suy giảm hoặc bị thiếu"]
    B --> C["Chọn prior phù hợp"]
    C --> D["Mô hình sinh chi tiết"]
    D --> E["Ảnh đầu ra"]
    E --> F["Kiểm tra độ hợp lý và độ trung thực"]
```

Với ảnh mặt, prior là tri thức khuôn mặt; với Boundless, ngữ cảnh cảnh vật nhìn thấy giúp đoán phần ngoài khung. Bước kiểm tra cuối quan trọng vì độ tự nhiên không đồng nghĩa với độ chính xác lịch sử.

## 6. Giải thích chi tiết

### Vì sao prior khuôn mặt có ích?

Khuôn mặt có những cấu trúc thường gặp: vị trí tương đối của mắt, mũi, miệng và đường viền mặt. Khi ảnh bị mờ, prior giúp mô hình điền chi tiết sao cho tổng thể có vẻ giống một khuôn mặt rõ nét. Vì vậy GFP-GAN có thể tạo kết quả ấn tượng hơn kỹ thuật phục chế cổ điển trong một số trường hợp, như nhận xét trong tài liệu khóa học. Nhưng mô hình không thể nhìn xuyên qua thông tin đã mất; nó chọn một khả năng có vẻ phù hợp.

Ảnh chụp từ máy ảnh cổ có thể có độ phân giải thấp, nhòe hoặc dấu vết hao mòn. Đưa ảnh vào mô hình có thể làm mặt rõ hơn đáng kể, kể cả ảnh đã hơn 30–40 năm tuổi. Khoảng thời gian này là ví dụ ứng dụng được nêu trong tài liệu khóa học, không phải ngưỡng kỹ thuật mà mô hình yêu cầu.

> [!NOTE] Độ rõ và độ thật
> Kết quả sắc nét cho biết ảnh dễ nhìn hơn, không chứng minh rằng từng nếp nhăn, mắt hay đường nét được khôi phục đúng như ảnh gốc.

### Boundless phải suy luận ra sao?

Nếu chỉ còn một nửa bức ảnh, nhiều phần mở rộng khác nhau có thể khớp với nửa còn lại. Mô hình dựa vào màu sắc, đường nét, vật thể và bố cục để sinh phần tiếp nối có vẻ hợp lý. Chẳng hạn, một đường chân trời có thể tiếp tục ngang qua ranh giới; nhưng mô hình không biết chắc cảnh thật phía ngoài có vật thể nào.

Mức 75%/25% thường để lại nhiều ngữ cảnh hơn mức 25%/75%. Khi phần cần sinh càng lớn, số cách hoàn thiện hợp lý càng tăng. Do đó, đánh giá nên xét cả độ liền mạch ở ranh giới lẫn việc mô hình có bịa ra nội dung quan trọng hay không.

> [!TIP] Giữ bản gốc
> Khi phục chế ảnh kỷ niệm hoặc tư liệu, lưu riêng ảnh đầu vào và ghi rõ phần nào đã được mô hình sinh. Điều này giúp người xem phân biệt cải thiện hình ảnh với bằng chứng lịch sử.

### Chọn mô hình theo mục tiêu

Nếu cần nhìn rõ khuôn mặt trong ảnh cũ, thử công cụ chuyên mặt như GFP-GAN và kiểm tra các chi tiết nhận dạng. Nếu cần mở rộng cảnh bị cắt, Boundless là hướng phù hợp hơn. Nếu cần tăng độ phân giải một vật thể không phải mặt, cân nhắc mô hình siêu phân giải phù hợp với đối tượng. Không có một lựa chọn thắng trong mọi trường hợp; hãy xác định trước ưu tiên là dễ nhìn, liền mạch hay trung thực với dữ liệu gốc.

> [!WARNING] Chi tiết có thể bị suy đoán
> Không dùng ảnh phục chế như bằng chứng duy nhất để nhận dạng người hoặc xác nhận một chi tiết lịch sử. Nên công bố rằng ảnh đã qua xử lý khi chia sẻ trong bối cảnh tư liệu, báo chí hoặc nghiên cứu.

## 7. Ví dụ minh họa

Giả sử một gia đình tìm thấy ảnh chân dung cũ, khuôn mặt bị mờ nhưng phần nền và trang phục còn tương đối rõ. Họ muốn lưu bản số hóa dễ xem mà không biến ảnh thành một chân dung tưởng tượng.

1. **Xác định phần cần xử lý.** Khuôn mặt là vùng suy giảm chính, nên GFP-GAN phù hợp hơn Boundless. Boundless nhắm tới phần ảnh ngoài khung, không phải phục chế mặt.
2. **Lưu ảnh gốc.** Tạo một bản làm việc riêng để có thể đối chiếu và giữ lại bằng chứng ban đầu.
3. **Chạy phục chế và so sánh.** Quan sát mắt, miệng, đường nét và vùng ranh giới mặt. Nếu đầu ra tự nhiên hơn nhưng có chi tiết mới rõ rệt, ghi nhận đó là suy đoán của mô hình.
4. **Quyết định cách sử dụng.** Có thể dùng bản phục chế để xem trên màn hình, nhưng khi đăng như tư liệu gia đình nên giữ kèm bản gốc và thông tin đã xử lý.

Lý do chọn GFP-GAN nằm ở prior chuyên khuôn mặt. Lý do không gọi kết quả là “khôi phục chính xác” là vì phần mờ không chứa đủ dữ kiện để xác minh mọi chi tiết.

## 8. Thực hành

Một ảnh phong cảnh bị cắt mất mép phải, trong đó đường bờ biển và một phần cây cối còn nhìn thấy. Hãy lập kế hoạch thử Boundless theo ba mức: giữ lại 75%, 50% và 25% ảnh. Viết trước tiêu chí để nhận xét phần sinh ra.

- [ ] Nêu vùng nào là đầu vào và vùng nào cần mô hình sinh.
- [ ] Giải thích vì sao thử nghiệm 25% đầu vào khó hơn 75%.
- [ ] Đề xuất hai dấu hiệu cho thấy phần mở rộng liền mạch.
- [ ] Nêu một lý do khiến phần sinh ra vẫn có thể không đúng với cảnh thật.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ở lượt đầu, giữ 75% ảnh và yêu cầu sinh 25% mép phải; sau đó thử giữ 50% rồi chỉ giữ 25%. Lượt cuối khó nhất vì có ít bờ biển, cây cối và màu nền làm manh mối. Có thể xem đường bờ, màu sắc và kết cấu cây có nối hợp lý qua ranh giới hay không. Dù liền mạch, mô hình vẫn có thể tự thêm vật thể hoặc hình dạng không tồn tại trong cảnh gốc, nên kết quả là một phương án hoàn thiện chứ không phải bằng chứng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm GFP-GAN với mô hình phục chế mọi vật thể** — GFP-GAN tập trung vào mặt; vật thể khác cần mô hình phù hợp với miền đó.
- **Nhầm ảnh rõ hơn với ảnh đúng hơn** — chi tiết sắc nét có thể do prior sinh ra chứ không được xác nhận từ ảnh gốc.
- **Nhầm Boundless với cắt ảnh** — cắt ảnh bỏ pixel; Boundless sinh thêm pixel ngoài vùng đã thấy.
- **Nhầm 75%/25% là điểm số chất lượng** — đây là các tỷ lệ phần ảnh có sẵn và cần hoàn thành trong ba tình huống kiểm tra.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích Generative Facial Prior là gì bằng một ví dụ về ảnh chân dung.
2. Vì sao GFP-GAN hợp với khuôn mặt hơn một vật thể bất kỳ?
3. Boundless dùng manh mối nào để mở rộng vùng bị cắt, và tại sao kết quả không thể được xem là chắc chắn?
4. Hãy nêu một cách trình bày ảnh phục chế có trách nhiệm khi chia sẻ ảnh cũ.

## 11. Câu hỏi ôn tập

### Câu 1

GFP là viết tắt của cụm nào?

A. Generative Facial Prior  
B. General Feature Projection  
C. Guided Face Pixelization  
D. Global Framing Process  

**Đáp án:** A. **Giải thích:** Generative Facial Prior là tri thức tiên nghiệm sinh khuôn mặt; các lựa chọn còn lại không phải tên được dùng cho GFP.

### Câu 2

Mục tiêu chuyên biệt của GFP-GAN là gì?

A. Sinh cảnh vật mới theo nhãn lớp  
B. Phục chế khuôn mặt bị suy giảm bằng prior khuôn mặt  
C. Chuyển ảnh màu thành văn bản mô tả  
D. Mở rộng mọi ảnh bị cắt bất kể nội dung  

**Đáp án:** B. **Giải thích:** GFP-GAN tập trung phục chế khuôn mặt; mở rộng vùng ảnh là mục tiêu của Boundless.

### Câu 3

Tài liệu khóa học liệt kê nhóm phương pháp nào trong phần so sánh phục chế khuôn mặt?

A. Pix2Pix, CycleGAN, WGAN và SRGAN  
B. StyleGAN, BigGAN, DCGAN và ESRGAN  
C. HiFaceGAN, DFDNet, PSP và GFPGAN  
D. Boundless, VQGAN, CLIP và ProGAN  

**Đáp án:** C. **Giải thích:** Bốn tên được liệt kê là HiFaceGAN, DFDNet, PSP và GFPGAN; các nhóm khác không khớp danh sách đó.

### Câu 4

Boundless giải quyết bài toán nào?

A. Tách khuôn mặt khỏi nền ảnh  
B. Phân loại ảnh theo danh mục  
C. Tạo phụ đề từ ảnh chân dung  
D. Sinh vùng ảnh tiếp nối ngoài phần khung nhìn thấy  

**Đáp án:** D. **Giải thích:** Boundless thêm pixel và dự đoán phần ảnh bị cắt hoặc chưa có dựa trên ngữ cảnh còn lại.

### Câu 5

Nhận định nào đúng về ba trường hợp kiểm tra Boundless? (chọn nhiều)

A. Có 75% ảnh thì mô hình hoàn thành 25% còn lại.  
B. Có 50% ảnh thì mô hình hoàn thành 50% còn lại.  
C. Có 25% ảnh thì mô hình hoàn thành 75% còn lại.  
D. Trường hợp chỉ có 25% ảnh là dễ nhất vì vùng sinh nhỏ nhất.  

**Đáp án:** A, B, C. **Giải thích:** Ba cặp tỷ lệ lần lượt là 75/25, 50/50 và 25/75; trường hợp cuối khó nhất vì phần thiếu lớn nhất.

### Câu 6

Đúng hay sai: Khi GFP-GAN tạo khuôn mặt sắc nét, mọi đặc điểm sinh ra đều chắc chắn giống hệt người trong ảnh gốc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình có thể suy đoán chi tiết không còn rõ trong đầu vào; độ sắc nét không bảo đảm độ trung thực tuyệt đối.

### Câu 7

Giả sử một ảnh cũ có khuôn mặt mờ nhưng không bị cắt khỏi khung. Nên cân nhắc mô hình nào trước và cần lưu ý điều gì khi xem kết quả?

**Đáp án:** Có thể cân nhắc GFP-GAN vì mô hình tập trung phục chế khuôn mặt. Cần đối chiếu với ảnh gốc và nhớ rằng chi tiết mới rõ nét có thể là suy đoán, không phải thông tin được khôi phục chắc chắn.

## 12. Tóm tắt kiến thức

- GFP là viết tắt của Generative Facial Prior; GFP-GAN dùng tri thức tiên nghiệm về khuôn mặt để phục chế mặt bị suy giảm.
- Mô hình chuyên mặt có thể tạo kết quả ấn tượng, nhưng không phù hợp mặc định cho mọi vật thể.
- Tài liệu khóa học nêu HiFaceGAN, DFDNet, PSP và GFPGAN trong so sánh, đồng thời ghi GFPGAN tốt nhất trong phép so sánh được trình bày.
- Boundless mở rộng ảnh bị cắt bằng cách sinh pixel và suy đoán phần tiếp nối từ ngữ cảnh còn lại.
- Ba mức kiểm tra là có 75%, 50% và 25% ảnh; mức 25% có phần cần sinh lớn nhất và khó nhất.
- Ảnh sinh tự nhiên không đồng nghĩa với sự thật lịch sử; giữ ảnh gốc và công khai việc xử lý.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Complete Guide to GANs.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: GFP-GAN; Boundless; face restoration; image outpainting; Pixel2Style2Pixel.

## 14. Bài học tiếp theo

Đọc [SimSwap, deepfake và trách nhiệm](./04-simswap-deepfake-va-trach-nhiem.md) để chuyển từ phục chế ảnh sang hoán đổi khuôn mặt và xem xét trách nhiệm khi tạo nội dung giống người thật.
