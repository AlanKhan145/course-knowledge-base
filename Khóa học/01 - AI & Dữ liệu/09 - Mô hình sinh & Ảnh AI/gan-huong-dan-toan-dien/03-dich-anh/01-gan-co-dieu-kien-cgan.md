---
id: "gan--09"
title: "GAN có điều kiện (cGAN)"
description: "Giải thích cách cGAN dùng điều kiện để điều khiển ảnh sinh ra và phân biệt cGAN với các hướng dịch ảnh tiếp theo."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "gan-co-dieu-kien", "dich-anh"]
objectives:
  - "Giải thích hạn chế điều khiển của GAN truyền thống và vai trò của điều kiện trong cGAN."
  - "Mô tả cách generator và discriminator nhận, sử dụng nhãn điều kiện."
  - "So sánh GAN truyền thống với cGAN và phân biệt dữ liệu ghép cặp với không ghép cặp."
  - "Vận dụng điều kiện để phác thảo một bài toán sinh hoặc dịch ảnh phù hợp."
prerequisites:
  - "Ôn tập: DCGAN và WGAN"
assessment: true
---

# GAN có điều kiện (cGAN)
> [!SUMMARY] Tóm tắt nhanh
> cGAN bổ sung nhãn hoặc thông tin ngữ cảnh vào cả generator và discriminator để hướng ảnh sinh ra theo yêu cầu. Đây là nền tảng để hiểu các bài toán dịch ảnh, nơi Pix2Pix dùng dữ liệu ghép cặp còn CycleGAN học từ hai miền ảnh không ghép cặp.

## 1. Tổng quan
GAN truyền thống học cách tạo ảnh trông giống dữ liệu huấn luyện, nhưng một vector nhiễu thường không cho ta nút điều khiển rõ ràng để yêu cầu một lớp cụ thể. GAN có điều kiện, gọi tắt là cGAN, giải quyết việc định hướng này bằng cách đưa thêm thông tin như nhãn lớp hoặc đặc điểm mong muốn vào quá trình sinh và đánh giá ảnh. Bài này nằm ở đầu Module 3, nối kiến thức về generator và discriminator với các mô hình dịch ảnh. Ta sẽ làm rõ cGAN là ý tưởng điều kiện hóa, còn Pix2Pix và CycleGAN là những cách áp dụng vào dịch ảnh với giả định dữ liệu khác nhau.

## 2. Mục tiêu học tập
- [ ] Giải thích hạn chế điều khiển của GAN truyền thống và vai trò của điều kiện trong cGAN.
- [ ] Mô tả cách generator và discriminator nhận, sử dụng nhãn điều kiện.
- [ ] So sánh GAN truyền thống với cGAN và phân biệt dữ liệu ghép cặp với không ghép cặp.
- [ ] Vận dụng điều kiện để phác thảo một bài toán sinh hoặc dịch ảnh phù hợp.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Ôn tập: DCGAN và WGAN](../02-dcgan-va-wgan/04-on-tap-dcgan-va-wgan.md). Hai ý cần nhớ: generator tạo mẫu giả từ đầu vào; discriminator/critic đánh giá mẫu để cung cấp tín hiệu đối kháng trong huấn luyện. Trong GAN, **latent vector** (vector ẩn) thường ký hiệu $z$, là biểu diễn đầu vào được lấy mẫu từ một phân phối nhiễu. Nó không tự mang ý nghĩa dễ đọc như “chữ số 4” nếu mô hình chưa học cách liên kết biểu diễn đó với đặc điểm dữ liệu.

## 4. Thử đoán trước
1. Nếu chỉ lấy ngẫu nhiên $z$, ta có thể chắc chắn yêu cầu mô hình chỉ sinh chữ số 1 không?
2. Vì sao discriminator cần biết nhãn đang được yêu cầu, thay vì chỉ nhìn ảnh?
3. Khi không có ảnh đầu vào tương ứng cho từng ảnh đích, loại dữ liệu nào vẫn có thể dùng cho dịch ảnh?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần điều kiện
GAN truyền thống nhận nhiễu ngẫu nhiên rồi sinh ảnh. Khi huấn luyện trên MNIST, mô hình có thể học phân phối ảnh chữ số, nhưng không có cơ chế tường minh để ta nói “lần này hãy tạo số 1” hoặc “chỉ tạo số 4”. Tương tự, ta khó yêu cầu sinh khuôn mặt có kính hoặc đội mũ nếu đầu vào chỉ là nhiễu không được gắn với những thuộc tính ấy.

Ánh xạ từ $z$ sang đặc điểm nhìn thấy của ảnh thường giống một “hộp đen”: ta không biết tọa độ nào trong vector điều khiển kính, tóc hay hình dáng chữ số. Vì vậy, thao túng trực tiếp $z$ để có đúng kết quả mong muốn là khó. Đầu ra vẫn phụ thuộc vào lấy mẫu ngẫu nhiên và những gì mô hình học được.

### 5.2. Ý tưởng cGAN
**Conditional Generative Adversarial Network** (mạng đối sinh có điều kiện) thêm thông tin phụ $y$, chẳng hạn nhãn lớp, thuộc tính hoặc một ảnh ngữ cảnh, vào mô hình. Generator tạo ảnh từ cả nhiễu và điều kiện: $G(z,y)$. Điều kiện cho biết loại kết quả cần tạo; nhiễu vẫn có thể tạo ra biến thể khác nhau trong cùng loại.

Discriminator nhận ảnh cùng điều kiện: $D(x,y)$. Nó đánh giá xem ảnh có thật và có phù hợp với điều kiện hay không. Ví dụ, ảnh số 4 đi kèm nhãn “1” không phải là một cặp phù hợp, dù bản thân ảnh đó là ảnh thật trong tập dữ liệu. Việc đưa điều kiện vào cả hai mạng giúp mục tiêu huấn luyện gắn kết với yêu cầu cụ thể.

```mermaid
flowchart LR
Z["Nhiễu z"] --> G["Generator"]
Y["Điều kiện y"] --> G
G --> X["Ảnh sinh"]
X --> D["Discriminator"]
Y --> D
R["Ảnh thật x"] --> D
D --> J["Đánh giá thật giả và phù hợp"]
```

### 5.3. Hai mạng dùng điều kiện ra sao
Generator có thể nối vector nhãn với $z$, mã hóa nhãn thành vector rồi kết hợp ở một tầng, hoặc dùng một cơ chế điều biến khác. Chi tiết kiến trúc thay đổi tùy bài toán; nguyên tắc là thông tin điều kiện phải có đường đi tới generator để ảnh có thể phụ thuộc vào nó.

Discriminator được cung cấp ảnh thật cùng nhãn đúng và ảnh giả cùng nhãn đã dùng để sinh. Nó học phân biệt các cặp phù hợp, đồng thời giúp generator cải thiện ảnh. Với điều kiện lớp, nhãn có thể được biểu diễn one-hot: chẳng hạn với năm lớp, lớp 3 có vector $[0,0,1,0,0]$ nếu quy ước chỉ số bắt đầu từ 1. Đây chỉ là cách biểu diễn minh họa, không phải yêu cầu duy nhất.

| Đặc điểm | GAN truyền thống | cGAN |
|---|---|---|
| Đầu vào generator | Nhiễu $z$ | Nhiễu $z$ và điều kiện $y$ |
| Đầu vào discriminator | Ảnh | Ảnh và điều kiện tương ứng |
| Cách định hướng | Gián tiếp qua phân phối đã học | Trực tiếp hơn nhờ điều kiện được cung cấp |
| Ví dụ yêu cầu | Sinh một chữ số bất kỳ | Sinh chữ số theo nhãn được chọn |

### 5.4. Liên hệ tới dịch ảnh
**Image-to-image translation** (dịch ảnh sang ảnh) học ánh xạ từ một miền ảnh sang miền khác. Pix2Pix dùng dữ liệu ghép cặp: mỗi ảnh đầu vào có ảnh đích tương ứng, như bản đồ nhãn đường phố và ảnh cảnh thực, ảnh đen trắng và ảnh màu, hoặc ảnh mùa hè và ảnh mùa đông. CycleGAN học từ hai miền không ghép cặp, ví dụ ảnh ngựa và ảnh ngựa vằn, hoặc ảnh mùa hè và mùa đông, mà không cần từng ảnh nguồn đi kèm một ảnh đích chính xác.

Trong dịch ảnh, ảnh đầu vào thường đóng vai trò điều kiện. Điều này gần với cGAN nhưng không đồng nghĩa mọi cGAN đều là mô hình dịch ảnh: cGAN cũng có thể chỉ dùng nhãn lớp để sinh ảnh từ nhiễu. Pix2Pix và CycleGAN sẽ được học riêng, lần lượt tập trung vào cặp ảnh tương ứng và ràng buộc khi dữ liệu không được ghép cặp.

## 6. Giải thích chi tiết

### 6.1. Điều kiện cải thiện khả năng kiểm soát, không phải phép bảo đảm
Nếu người dùng chọn nhãn “4”, generator được hướng tới ảnh số 4. Nhưng mô hình chỉ làm tốt khi đã học đủ mối liên hệ giữa nhãn và ảnh từ dữ liệu, điều kiện được đưa vào đúng cách, và huấn luyện ổn định. Nhãn sai, dữ liệu mất cân bằng hoặc tín hiệu huấn luyện yếu có thể khiến ảnh không phù hợp. Điều kiện mở ra cách điều khiển rõ ràng hơn; nó không đảm bảo mọi đầu ra hoàn hảo.

> [!TIP] Mẹo
> Khi kiểm tra cGAN, cố định $z$ rồi đổi $y$ để xem điều kiện có làm thay đổi lớp/thuộc tính không. Sau đó cố định $y$ và đổi $z$ để quan sát biến thể trong cùng điều kiện.

### 6.2. Tốc độ hội tụ và chất lượng phụ thuộc bài toán
Tài liệu khóa học nêu rằng cGAN có thể hội tụ nhanh hơn vì ảnh giả được định hướng theo cùng mẫu điều kiện, và có thể tăng độ chính xác nhờ thông tin bổ sung. Đây là lợi ích có thể có, không phải định luật chung. Điều kiện hữu ích nếu dữ liệu và thiết kế mô hình hỗ trợ nó; thêm đầu vào cũng có thể làm mô hình khó huấn luyện hơn. Không thể suy ra tốc độ hoặc chất lượng tăng trong mọi bộ dữ liệu chỉ từ việc dùng cGAN.

> [!WARNING] Cảnh báo
> Discriminator cần đánh giá sự tương thích giữa ảnh và điều kiện. Nếu nó chỉ học thật/giả mà bỏ qua nhãn, generator có thể tạo ảnh trông thật nhưng sai lớp.

### 6.3. Dữ liệu ghép cặp và không ghép cặp
Với dữ liệu ghép cặp, ta biết ảnh nguồn nào ứng với ảnh đích nào. Cặp này cung cấp mục tiêu trực tiếp để học ánh xạ. Dữ liệu không ghép cặp chỉ cho biết hai miền ảnh, chẳng hạn “ngựa” và “ngựa vằn”; không khẳng định ảnh ngựa cụ thể nào phải biến thành ảnh vằn cụ thể nào. Cách học vì thế cần thêm ý tưởng phù hợp với trường hợp thiếu cặp. Đây là khác biệt dữ liệu cốt lõi giữa Pix2Pix và CycleGAN, không chỉ là đổi tên kiến trúc.

## 7. Ví dụ minh họa
Giả sử nhóm học tập muốn sinh ảnh chữ số MNIST theo nhãn được chọn. Họ huấn luyện cGAN với ảnh chữ số và nhãn lớp tương ứng.

1. Nhóm chọn nhãn $y=4$ và lấy một vector nhiễu $z$. Lý do dùng cả hai là nhãn chọn loại chữ số, còn nhiễu cho phép các nét viết biến thiên.
2. Generator nhận $(z,4)$ và tạo ảnh giả. Trong lúc huấn luyện, discriminator cũng nhận ảnh giả đó cùng nhãn 4.
3. Discriminator so sánh cặp ảnh-nhãn giả với các cặp ảnh thật và nhãn đúng. Nếu ảnh trông như số 1 nhưng đi với nhãn 4, cặp đó cần bị đánh giá là không phù hợp.
4. Qua các bước cập nhật đối kháng, generator được khuyến khích tạo ảnh vừa giống chữ số thật vừa phù hợp nhãn. Khi suy luận, nhóm có thể đổi nhãn sang 1 để hướng đầu ra sang chữ số 1.

Lý do cách làm này có kiểm soát hơn GAN thường là nhãn được truyền trực tiếp vào generator và được discriminator dùng để kiểm tra. Tuy nhiên, các nét cụ thể vẫn không được đảm bảo; chúng phụ thuộc dữ liệu và mô hình đã học.

## 8. Thực hành
Bài tự làm: thiết kế bằng lời một cGAN sinh khuôn mặt có kính hoặc không kính. Nêu điều kiện, đầu vào của hai mạng, cặp dữ liệu cần dùng và một cách kiểm tra generator có tuân theo điều kiện. Không cần viết mã.

- [ ] Chọn cách biểu diễn điều kiện “có kính/không kính”.
- [ ] Nêu generator nhận những đầu vào nào.
- [ ] Nêu discriminator nhận ảnh và thông tin nào.
- [ ] Đề xuất phép thử giữ cố định một đầu vào và thay đổi đầu vào còn lại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể mã hóa thuộc tính thành hai nhãn, chẳng hạn 0 là không kính và 1 là có kính. Generator nhận nhiễu $z$ cùng nhãn; discriminator nhận ảnh cùng nhãn và đánh giá tính chân thực lẫn sự phù hợp. Để kiểm tra ảnh hưởng của điều kiện, giữ $z$ cố định rồi sinh với hai nhãn và so sánh xem kính có xuất hiện đúng yêu cầu không. Cần tập dữ liệu có nhãn đáng tin cậy; phép thử này kiểm tra hành vi chứ không chứng minh mô hình luôn đúng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm điều kiện với nhiễu** — $z$ tạo biến thể ngẫu nhiên; $y$ nêu lớp hoặc ngữ cảnh cần tuân theo.
- **Nhầm “có điều kiện” với “chắc chắn đúng”** — điều kiện hướng mô hình, còn độ tuân thủ phụ thuộc dữ liệu và huấn luyện.
- **Nhầm cGAN với Pix2Pix** — cGAN là ý tưởng thêm điều kiện; Pix2Pix là cách dịch ảnh có dữ liệu ghép cặp.
- **Nhầm không ghép cặp với không cần dữ liệu tương ứng nào** — vẫn cần dữ liệu ở hai miền, chỉ không cần cặp từng ảnh nguồn-đích.

## 10. Giải thích bằng lời của bạn
Hãy tự viết vào ghi chú cá nhân, mỗi câu trả lời một hoặc hai câu:

1. Vì sao vector nhiễu đơn thuần khó giúp ta gọi đúng một lớp ảnh?
2. Điều kiện đi vào generator và discriminator để làm gì?
3. Khi nào ta gọi hai miền dữ liệu là ghép cặp?
4. Vì sao lợi ích về tốc độ hội tụ không nên xem là bảo đảm?

## 11. Câu hỏi ôn tập

### Câu 1
Một GAN chỉ nhận nhiễu $z$ được huấn luyện trên ảnh nhiều lớp chữ số. Nhận định nào mô tả đúng nhất khả năng điều khiển lớp đầu ra?

A. Nó luôn sinh lớp có nhiều ảnh nhất trong mỗi lần chạy.  
B. Nó không có đầu vào tường minh để yêu cầu một nhãn cụ thể.  
C. Nó có thể nhận nhãn lúc suy luận dù chưa huấn luyện với nhãn.  
D. Nó tự tách mỗi chiều của $z$ thành đúng một lớp.  

**Đáp án:** B. **Giải thích:** GAN truyền thống nhận nhiễu, không nhận yêu cầu lớp tường minh; các lựa chọn khác gán cho nó cơ chế không được thiết lập.

### Câu 2
Trong cGAN sinh chữ số theo lớp, cặp đầu vào nào phù hợp nhất cho generator?

A. Chỉ ảnh thật và nhãn của ảnh đó.  
B. Chỉ nhãn, vì nhiễu làm giảm khả năng điều khiển.  
C. Ảnh giả và điểm discriminator.  
D. Nhiễu $z$ cùng nhãn điều kiện $y$.  

**Đáp án:** D. **Giải thích:** Generator dùng nhiễu để tạo biến thể và điều kiện để hướng lớp; các lựa chọn còn lại mô tả dữ liệu/đầu ra chứ không phải cặp đầu vào chuẩn của generator.

### Câu 3
Điều discriminator của cGAN cần xem xét là gì?

A. Ảnh và điều kiện đi kèm, để đánh giá tính chân thực và phù hợp.  
B. Chỉ vector nhiễu, vì nhãn chỉ dành cho generator.  
C. Chỉ nhãn, không cần xem ảnh.  
D. Ảnh thật mà không có điều kiện.  

**Đáp án:** A. **Giải thích:** Discriminator được điều kiện hóa bằng nhãn/ngữ cảnh để phân biệt cặp ảnh-điều kiện; các phương án khác bỏ mất một phần thông tin cần thiết.

### Câu 4
Phát biểu nào sau đây đúng? (chọn nhiều)

A. Pix2Pix thường học từ ảnh nguồn và ảnh đích được ghép tương ứng.  
B. CycleGAN đòi hỏi mỗi ảnh ngựa phải đi cùng đúng ảnh ngựa vằn đích.  
C. CycleGAN có thể dùng ảnh thuộc hai miền không ghép cặp.  
D. Mọi cGAN đều bắt buộc là mô hình dịch ảnh.  

**Đáp án:** A, C. **Giải thích:** Pix2Pix dùng dữ liệu ghép cặp, còn CycleGAN có thể học từ hai miền không ghép cặp; cGAN rộng hơn bài toán dịch ảnh.

### Câu 5
Đúng hay sai: Chỉ cần thêm nhãn vào cGAN thì generator luôn tạo ảnh đúng nhãn và hội tụ nhanh hơn trong mọi bộ dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điều kiện giúp định hướng, nhưng sự tuân thủ và tốc độ hội tụ phụ thuộc dữ liệu, thiết kế và huấn luyện; lợi ích không được bảo đảm.

### Câu 6
Giả sử cần chuyển một ảnh bản đồ nhãn cụ thể thành cảnh đường phố tương ứng, và bộ dữ liệu có ảnh đích cho từng bản đồ. Hướng nào phù hợp với loại dữ liệu này?

A. GAN truyền thống, vì không cần dùng ảnh đầu vào.  
B. CycleGAN, vì luôn yêu cầu cặp ảnh chính xác.  
C. Pix2Pix, vì học ánh xạ từ các cặp ảnh tương ứng.  
D. cGAN sinh lớp, vì ảnh đích không liên quan ảnh đầu vào.  

**Đáp án:** C. **Giải thích:** Pix2Pix được thiết kế cho dịch ảnh có dữ liệu ghép cặp như bản đồ nhãn và cảnh thực tương ứng.

### Câu 7
Vì sao cGAN kiểm soát lớp sinh ra tốt hơn GAN truyền thống?

**Đáp án:** cGAN đưa nhãn hoặc thông tin điều kiện vào generator để hướng ảnh được tạo, đồng thời đưa điều kiện vào discriminator để đánh giá ảnh có phù hợp hay không. GAN truyền thống chỉ nhận nhiễu nên không có yêu cầu lớp tường minh như vậy.

## 12. Tóm tắt kiến thức
- GAN truyền thống sinh ảnh từ nhiễu nhưng không có đầu vào tường minh để yêu cầu một lớp cụ thể.
- cGAN bổ sung điều kiện vào generator và discriminator; generator dùng $(z,y)$, discriminator đánh giá ảnh cùng $y$.
- Điều kiện tăng khả năng điều khiển, nhưng không đảm bảo ảnh luôn đúng yêu cầu hay huấn luyện luôn nhanh hơn.
- Dịch ảnh có thể dùng dữ liệu ghép cặp như Pix2Pix hoặc hai miền không ghép cặp như CycleGAN.
- Nhãn lớp, thuộc tính và ảnh ngữ cảnh đều có thể đóng vai trò điều kiện tùy thiết kế.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: *Complete Guide to GANs*.
- *Conditional Generative Adversarial Nets*.
- *Image-to-Image Translation with Conditional Adversarial Networks*.
- *Unpaired Image-to-Image Translation using Cycle-Consistent Adversarial Networks*.

## 14. Bài học tiếp theo
[Pix2Pix: dịch ảnh có dữ liệu ghép cặp](./02-pix2pix-dich-anh-co-du-lieu-ghep-cap.md) sẽ chỉ cách dùng các cặp ảnh nguồn-đích để học phép biến đổi ảnh cụ thể.
