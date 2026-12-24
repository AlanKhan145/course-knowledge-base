---
id: "gan--15"
title: "ProGAN và không gian ẩn"
description: "Giải thích cách ProGAN tăng độ phân giải dần và cách vector ẩn ảnh hưởng đến ảnh được sinh."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "progan", "khong-gian-an"]
objectives:
  - "Giải thích nguyên lý tăng dần độ phân giải của ProGAN."
  - "Mô tả vai trò của generator và discriminator ở từng giai đoạn."
  - "Phân biệt vector ẩn với ảnh đầu ra và giải thích khả năng điều khiển ảnh."
  - "Vận dụng nội suy vector ẩn để suy luận về biến đổi ảnh."
prerequisites:
  - "ESRGAN: cải tiến siêu phân giải"
assessment: true
---

# ProGAN và không gian ẩn

> [!SUMMARY] Tóm tắt nhanh
> ProGAN bắt đầu học ở độ phân giải thấp rồi mở rộng dần cả generator và discriminator. Vector ẩn là biểu diễn số đầu vào mà generator chuyển thành ảnh, nên thay đổi vector có thể làm thay đổi đầu ra.

## 1. Tổng quan

GAN tạo ảnh lớn phải học bố cục tổng thể và chi tiết nhỏ cùng lúc, khiến việc huấn luyện trở nên khó khăn. **Progressive Growing of GANs** (GAN phát triển tăng dần), thường gọi là **ProGAN**, chia quá trình đó thành các giai đoạn: bắt đầu từ ảnh nhỏ, rồi thêm lớp để tăng độ phân giải. Bài này đặt ProGAN trong tiến trình phát triển GAN tạo ảnh chất lượng cao và giới thiệu **latent space** (không gian ẩn), cách nhìn đầu vào số của generator. Sau đó, [StyleGAN và các phiên bản](./04-stylegan-va-cac-phien-ban.md) sẽ tiếp tục bàn về kiến trúc tạo ảnh có khả năng điều khiển tốt hơn.

> [!NOTE] Hiệu chỉnh
> ProGAN được công bố năm 2017, với mục tiêu cải thiện chất lượng, độ ổn định và độ đa dạng khi sinh ảnh. Tạo deepfake không phải định nghĩa hay mục tiêu duy nhất của kiến trúc. Ảnh khuôn mặt tổng hợp có thể bị lạm dụng để giả mạo, nhưng việc sinh ảnh không mặc nhiên đồng nghĩa với deepfake.

## 2. Mục tiêu học tập

- [ ] Giải thích nguyên lý tăng dần độ phân giải của ProGAN.
- [ ] Mô tả vai trò của generator và discriminator ở từng giai đoạn.
- [ ] Phân biệt vector ẩn với ảnh đầu ra và giải thích khả năng điều khiển ảnh.
- [ ] Vận dụng nội suy vector ẩn để suy luận về biến đổi ảnh.

## 3. Kiến thức cần chuẩn bị

Bài trước: [ESRGAN: cải tiến siêu phân giải](./02-esrgan-cai-tien-sieu-phan-giai.md). GAN có **generator** (bộ sinh) tạo ảnh và **discriminator** (bộ phân biệt) đánh giá ảnh thật với ảnh sinh. ProGAN vẫn dùng hai mạng này, nhưng thay đổi cách xây dựng và huấn luyện chúng.

Độ phân giải $4\times4$ nghĩa là ảnh có 4 pixel theo mỗi chiều. Vector là dãy số, ví dụ $z=[0.2,-0.4,0.7]$. Các số này chỉ minh họa dạng biểu diễn; generator học cách chuyển vector thành ảnh.

## 4. Thử đoán trước

1. Vì sao nên cho mạng học ảnh nhỏ trước khi yêu cầu tạo ảnh lớn?
2. Hai vector ẩn khác nhau có nhất thiết tạo ra cùng một ảnh không?
3. Khi tăng độ phân giải, cần mở rộng generator, discriminator hay cả hai?

## 5. Kiến thức cốt lõi

### 5.1. Ý tưởng tăng trưởng lũy tiến

ProGAN (Progressively Growing GAN) được T. Karras và cộng sự giới thiệu năm 2017. Thay vì bắt đầu với ảnh lớn, mô hình huấn luyện generator và discriminator ở độ phân giải thấp. Sau đó, các lớp mới được thêm dần để nâng độ phân giải và năng lực của cả hai mạng. Mục tiêu là để mạng học cấu trúc thô trước khi phải biểu diễn nhiều chi tiết.

Ví dụ trong tài liệu khóa học bắt đầu ở $4\times4$, chuyển lên $8\times8$, rồi tiếp tục các mức lớn hơn cho tới $1024\times1024$. Các mức cụ thể phụ thuộc cấu hình; chuỗi này là ví dụ được nêu trong tài liệu.

### 5.2. Hai mạng cùng theo kịp độ phân giải

Ban đầu generator tạo ảnh $4\times4$ và discriminator đánh giá ảnh ở cùng kích thước. Khi thêm lớp, generator tạo ảnh lớn hơn; discriminator cũng được mở rộng để đánh giá dữ liệu ở độ phân giải mới. Hai mạng vẫn học đối kháng, nhưng nhiệm vụ tăng dần thay vì đột ngột bắt đầu ở mức phức tạp cao.

```mermaid
flowchart LR
A["4x4: học cấu trúc thô"] --> B["8x8: thêm lớp"]
B --> C["Mở rộng generator"]
B --> D["Mở rộng discriminator"]
C --> E["Độ phân giải cao hơn"]
D --> E
E --> F["Ví dụ: 1024x1024"]
```

| Cách huấn luyện | Generator | Discriminator |
|---|---|---|
| Bắt đầu ngay ở ảnh lớn | Học bố cục và chi tiết cùng lúc | Đánh giá nhiều cấp chi tiết ngay |
| Tăng dần như ProGAN | Học ảnh nhỏ rồi mở rộng | Theo kịp độ phân giải mới |

### 5.3. Từ ảnh thô tới chi tiết

Ảnh $4\times4$ quá nhỏ để trông rõ như một khuôn mặt. Mạng có thể học phân bố màu hoặc vùng sáng tối ở mức thô. Ở $8\times8$, ảnh có nhiều vị trí pixel hơn để thể hiện hình dạng; các mức lớn tiếp theo cho phép biểu diễn cấu trúc và chi tiết tinh hơn. Việc tăng kích thước không tự làm ảnh đẹp lên: generator vẫn phải học, còn discriminator vẫn phải đưa ra tín hiệu đánh giá hữu ích.

### 5.4. Không gian ẩn và vector ẩn

**Latent vector** (vector ẩn), thường ký hiệu là $z$, là biểu diễn trung gian bằng số. Generator nhận vector này và sinh ảnh $G(z)$. Có thể hình dung mỗi điểm trong không gian ẩn là một đầu vào dẫn tới một ảnh. Khi vẽ một biểu diễn hai chiều của nhiều khuôn mặt, mỗi mặt có thể được biểu diễn thành một điểm dựa trên đặc trưng. Trong mô hình thật, không gian có thể nhiều chiều; điểm đó không phải ảnh thu nhỏ hay nhãn danh tính.

### 5.5. Thử điều khiển đầu ra

Vector ẩn thường được lấy ngẫu nhiên từ một phân bố đã chọn. Generator biến các số đó thành ảnh. Nếu dùng vector khác, ảnh thường thay đổi, vì vậy đầu vào có thể giúp điều khiển kết quả. Tuy nhiên, từng tọa độ không mặc nhiên có nghĩa rõ ràng như “tóc” hay “góc mặt”.

Có thể **nội suy** giữa hai vector $z_1$ và $z_2$ bằng cách tạo các điểm ở giữa rồi quan sát ảnh. Nếu ảnh biến đổi mượt, vùng đó có thể có cấu trúc hữu ích. Đây là một phép khảo sát, không phải bảo đảm điều khiển độc lập mọi thuộc tính.

## 6. Giải thích chi tiết

Ở ảnh nhỏ, mạng có thể tập trung vào cấu trúc tổng thể thay vì chi tiết pixel. Khi thêm lớp mới, những gì đã học được mở rộng lên độ phân giải lớn hơn. Trong ProGAN, chuyển tiếp thường được làm từ từ để nhánh mới không gây thay đổi quá đột ngột. Cách này giúp quá trình học ổn định hơn, nhưng không xóa bỏ mọi khó khăn của GAN.

> [!TIP] Hình dung vector
> Hãy tưởng tượng $z$ là một bộ núm điều khiển chưa ghi nhãn. Xoay núm làm ảnh đổi, nhưng phải thử nghiệm mới biết thay đổi nào liên quan tới hướng nào.

Vector ẩn không phải bản sao thu nhỏ của ảnh. Nó là mã số mà generator học cách diễn giải. Một đầu vào bất kỳ không đảm bảo tạo ra khuôn mặt hợp lý; lấy mẫu thường theo phân bố đã dùng khi thiết kế mô hình. Đổi vector cũng có thể làm nhiều đặc điểm thay đổi đồng thời.

> [!WARNING] Cẩn trọng với mặt tổng hợp
> Một khuôn mặt sinh ra trông thật không chứng minh người đó tồn tại. Khi dùng ảnh khuôn mặt, cần cân nhắc quyền riêng tư, sự đồng thuận và nguy cơ khiến người xem hiểu nhầm ảnh tổng hợp là ảnh thật.

Theo tài liệu khóa học, kết quả ProGAN được minh họa bằng ảnh $1024\times1024$ tạo từ tập CelebA-HQ. Đây là ví dụ về đầu ra độ phân giải cao, không phải cam kết chất lượng cho mọi dữ liệu và cấu hình. Chất lượng cần được xem cùng độ đa dạng; một ảnh đẹp đơn lẻ không cho biết mô hình có bao phủ tốt dữ liệu hay không.

## 7. Ví dụ minh họa

Giả sử một nhóm đang khảo sát generator đã huấn luyện để hiểu ảnh thay đổi theo vector ẩn.

1. Họ đưa vector $z_1$ vào generator và ghi nhận ảnh $G(z_1)$. Vector là đầu vào số, còn $G(z_1)$ là ảnh đầu ra.
2. Họ đổi sang vector $z_2$ nhưng giữ nguyên generator. Ảnh thường khác vì generator nhận tọa độ đầu vào khác.
3. Họ thử các điểm giữa theo công thức $z(t)=(1-t)z_1+tz_2$, với $0\le t\le1$. Đây là phép nội suy tính tay giữa hai vector.
4. Họ quan sát các ảnh theo thứ tự. Nếu chuyển đổi mượt, hai vector nằm trong vùng có đường đi hữu ích; nếu ảnh méo, phép nội suy đó không tạo kết quả dễ diễn giải.

Thử nghiệm này giúp tách bạch vai trò của đầu vào và generator. Nó không chứng minh rằng một tọa độ cụ thể chỉ điều khiển một thuộc tính.

## 8. Thực hành

**Đề bài:** Giải thích cách ProGAN đi từ $4\times4$ tới độ phân giải cao hơn. Sau đó đề xuất thử nghiệm dùng hai vector ẩn để khảo sát ảnh đầu ra.

- [ ] Nêu vai trò của cả generator và discriminator.
- [ ] Nói vì sao ảnh $4\times4$ chưa giống mặt rõ.
- [ ] Phân biệt $z$ với ảnh $G(z)$.
- [ ] Mô tả so sánh hai vector hoặc nội suy giữa chúng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

ProGAN huấn luyện generator tạo ảnh $4\times4$ và discriminator đánh giá ảnh ở cùng mức. Ảnh nhỏ chưa có đủ pixel để biểu diễn rõ mặt, nhưng có thể giúp mạng học cấu trúc thô. Sau đó, cả generator và discriminator được mở rộng để xử lý $8\times8$ rồi các mức lớn hơn. Vector $z$ là đầu vào số; $G(z)$ là ảnh. Có thể giữ nguyên generator, đổi vector để so sánh đầu ra, rồi nội suy giữa hai vector để xem ảnh chuyển đổi ra sao.

</details>

## 9. Những lỗi thường gặp

- **Nhầm ProGAN với GAN chỉ dành cho deepfake** — đây là chiến lược huấn luyện tăng dần; ảnh giả mạo chỉ là một khả năng lạm dụng.
- **Nhầm tăng độ phân giải với phóng to ảnh** — mạng được mở rộng và tiếp tục học, không chỉ nội suy pixel.
- **Nhầm vector ẩn với ảnh thu nhỏ** — vector là biểu diễn số mà generator diễn giải.
- **Nhầm đổi vector là đổi đúng một thuộc tính** — nhiều đặc điểm có thể đổi cùng lúc, tùy mô hình.

## 10. Giải thích bằng lời của bạn

1. Vì sao ProGAN bắt đầu ở độ phân giải thấp?
2. Generator và discriminator thay đổi thế nào khi tăng độ phân giải?
3. Vector ẩn có vai trò gì trong quá trình sinh ảnh?
4. Vì sao không thể mặc định mỗi chiều của vector ẩn tương ứng với một đặc điểm dễ hiểu?

## 11. Câu hỏi ôn tập

### Câu 1

ProGAN tổ chức huấn luyện ảnh lớn theo cách nào?

A. Bắt đầu nhỏ rồi tăng dần độ phân giải của hai mạng  
B. Chỉ phóng to ảnh đầu ra sau khi huấn luyện  
C. Giữ generator cố định từ đầu tới cuối  
D. Bỏ discriminator khi ảnh vượt quá $8\times8$  

**Đáp án:** A. **Giải thích:** ProGAN mở rộng dần generator và discriminator. Các lựa chọn còn lại không mô tả nguyên tắc này.

### Câu 2

Theo ví dụ được nêu trong tài liệu khóa học, giai đoạn đầu bắt đầu ở kích thước nào?

A. $8\times8$  
B. $4\times4$  
C. $1024\times1024$  
D. $64\times64$  

**Đáp án:** B. **Giải thích:** Ví dụ bắt đầu ở $4\times4$, sau đó tăng lên $8\times8$ và các mức cao hơn.

### Câu 3

Vector ẩn $z$ trong GAN là gì?

A. Ảnh thật đưa vào discriminator  
B. Bản đồ pixel thu nhỏ  
C. Dãy số đầu vào được generator biến thành ảnh  
D. Nhãn danh tính bắt buộc của ảnh  

**Đáp án:** C. **Giải thích:** $z$ là đầu vào dạng số; generator tạo ảnh $G(z)$ từ vector đó.

### Câu 4

Cách nào giúp khảo sát ảnh thay đổi ra sao theo không gian ẩn? (chọn nhiều)

A. Thử các vector khác nhau với cùng generator  
B. Thay generator bằng bộ phóng to pixel  
C. Nội suy giữa hai vector và quan sát ảnh  
D. Giả định mỗi tọa độ luôn có nhãn thuộc tính cố định  

**Đáp án:** A, C. **Giải thích:** So sánh vector khác nhau và nội suy là cách khảo sát đầu vào đầu ra. Hai phương án kia không phải phương pháp phù hợp.

### Câu 5

Đúng hay sai: Trong ProGAN, discriminator luôn giữ nguyên trong khi generator được mở rộng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cả hai mạng đều được phát triển để theo kịp các độ phân giải tăng dần.

### Câu 6

Vì sao ảnh $4\times4$ có thể chưa giống khuôn mặt rõ ràng nhưng vẫn có ích cho huấn luyện?

**Đáp án:** Ảnh có quá ít pixel để thể hiện rõ các chi tiết của khuôn mặt. Giai đoạn này vẫn hữu ích vì mạng có thể học cấu trúc và phân bố thô trước khi xử lý ảnh lớn hơn.

## 12. Tóm tắt kiến thức

- ProGAN được giới thiệu năm 2017 và tăng độ phân giải qua nhiều giai đoạn.
- Generator và discriminator cùng được mở rộng, từ ví dụ $4\times4$ qua $8\times8$ tới mức cao hơn.
- Ảnh nhỏ giúp mạng bắt đầu với cấu trúc thô trước khi học chi tiết.
- Vector ẩn $z$ là biểu diễn số đầu vào; ảnh sinh ra là $G(z)$.
- Đổi hoặc nội suy vector giúp khảo sát đầu ra nhưng không bảo đảm điều khiển từng thuộc tính độc lập.
- Ví dụ trong tài liệu khóa học dùng CelebA-HQ và ảnh $1024\times1024$.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa *Complete Guide to GANs*.
- *Progressive Growing of GANs for Improved Quality, Stability, and Variation*.
- Khái niệm không gian ẩn trong mô hình sinh.

## 14. Bài học tiếp theo

Học tiếp [StyleGAN và các phiên bản](./04-stylegan-va-cac-phien-ban.md) để tìm hiểu cách các kiến trúc kế tiếp mở rộng khả năng điều khiển ảnh.
