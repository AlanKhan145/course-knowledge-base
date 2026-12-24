---
id: "gan--03"
title: "Generator, Discriminator và quá trình huấn luyện đối kháng"
description: "Giải thích vai trò của Generator và Discriminator, cách chúng cạnh tranh qua hàm mất mát và mục tiêu khớp phân phối dữ liệu."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "generator", "discriminator"]
objectives:
  - "Giải thích đầu vào, đầu ra và mục tiêu của Generator và Discriminator."
  - "Mô tả các bước huấn luyện đối kháng và vai trò của hàm mất mát."
  - "Phân biệt phân phối ảnh thật và phân phối do Generator tạo ra."
  - "Vận dụng sơ đồ huấn luyện để giải thích một tình huống GAN đơn giản."
prerequisites:
  - "Nguồn gốc, khả năng và các kiến trúc GAN phổ biến"
assessment: true
---

# Generator, Discriminator và quá trình huấn luyện đối kháng
> [!SUMMARY] Tóm tắt nhanh
> Bài này phân tích hai mạng tạo và phân biệt phối hợp ra sao để GAN học sinh dữ liệu mới. Hiểu vòng lặp cập nhật giúp bạn đọc các kiến trúc GAN ở những phần sau.

## 1. Tổng quan
Một GAN có hai mạng nơ-ron với nhiệm vụ trái chiều: mạng tạo mẫu mới và mạng đánh giá mẫu có giống dữ liệu thật hay không. Generator nhận nhiễu ngẫu nhiên, còn Discriminator xem cả ảnh thật lẫn ảnh do Generator tạo. Trong huấn luyện, hai mạng được cập nhật luân phiên dựa trên các hàm mất mát khác nhau. Bài này nối phần giới thiệu GAN với các bài thực hành kiến trúc như DCGAN và WGAN.

## 2. Mục tiêu học tập
- [ ] Giải thích đầu vào, đầu ra và mục tiêu của Generator và Discriminator.
- [ ] Mô tả các bước huấn luyện đối kháng và vai trò của hàm mất mát.
- [ ] Phân biệt phân phối ảnh thật và phân phối do Generator tạo ra.
- [ ] Vận dụng sơ đồ huấn luyện để giải thích một tình huống GAN đơn giản.

## 3. Kiến thức cần chuẩn bị
Bài trước: [Nguồn gốc, khả năng và các kiến trúc GAN phổ biến](./02-nguon-goc-kha-nang-va-cac-kien-truc-gan-pho-bien.md).

Hai ý cần nhớ: GAN học từ dữ liệu huấn luyện thay vì sao chép từng ảnh làm mẫu; mạng nơ-ron thay đổi trọng số để giảm một hàm mất mát. Trong bài này, ảnh là ví dụ chính, nhưng cùng nguyên lý có thể áp dụng cho loại dữ liệu khác.

## 4. Thử đoán trước
1. Nếu Generator chỉ nhận một vector số ngẫu nhiên, làm sao nó tạo được ảnh có cấu trúc?
2. Khi Discriminator trả về 0,8, điều đó chắc chắn có nghĩa ảnh là thật không?
3. Vì sao cần cập nhật cả hai mạng thay vì chỉ huấn luyện Generator?

## 5. Kiến thức cốt lõi
### 5.1. Hai mạng, hai vai trò
**Generator** (mạng tạo) biến vector nhiễu thành một mẫu mới, thường là ảnh. **Discriminator** (mạng phân biệt) nhận ảnh và đưa ra điểm hoặc xác suất ảnh thuộc lớp thật. Trong thiết kế cơ bản, nó hoạt động như bộ phân loại nhị phân. Điểm gần 1 thường biểu thị ảnh có vẻ thật; điểm gần 0 biểu thị ảnh có vẻ giả. Đây là cách diễn giải đầu ra trong thiết lập cơ bản, không phải lời đảm bảo ảnh thật.

### 5.2. Từ nhiễu đến ảnh
Generator nhận một vector $z$ lấy từ một phân phối nhiễu đã chọn, rồi tính ảnh $G(z)$. Vector đầu vào có thể khác nhau ở mỗi lần lấy mẫu, nên Generator có cơ hội tạo ra nhiều kết quả. Mạng không vẽ theo quy tắc thủ công; các trọng số đã học biến đổi tín hiệu nhiễu thành cấu trúc có đặc điểm giống dữ liệu huấn luyện.

### 5.3. Discriminator đánh giá mẫu
Discriminator được cung cấp ảnh thật từ tập huấn luyện và ảnh giả $G(z)$. Nó học để gán điểm cao cho ảnh thật và điểm thấp cho ảnh giả. Trong lúc cập nhật Generator, ta cần truyền tín hiệu sai số qua Discriminator để biết ảnh giả nên thay đổi theo hướng nào; khi ấy trọng số Discriminator thường được giữ cố định trong bước đó.

### 5.4. Vòng lặp đối kháng
```mermaid
flowchart LR
A["Lấy nhiễu z"] --> B["Generator tạo ảnh giả"]
B --> C["Discriminator chấm ảnh giả"]
D["Ảnh thật từ dữ liệu"] --> E["Discriminator chấm ảnh thật"]
C --> F["Cập nhật Generator"]
E --> G["Cập nhật Discriminator"]
```
Một vòng huấn luyện thường gồm: lấy ảnh thật và nhiễu; tạo ảnh giả; cập nhật Discriminator để phân biệt hai nhóm; sau đó cập nhật Generator để khiến ảnh giả được Discriminator chấm giống thật hơn. Chi tiết cách tính và lịch cập nhật tùy biến thể GAN.

### 5.5. Hàm mất mát và cạnh tranh
**Hàm mất mát** (loss function) đo mức độ chưa đạt mục tiêu. Discriminator muốn phân biệt đúng ảnh thật và giả; Generator muốn tạo ảnh khiến Discriminator khó nhận ra là giả. Hai mạng vì vậy tối ưu mục tiêu đối nghịch. Có thể hình dung như một trò chơi: một bên nâng khả năng phát hiện, bên kia cải thiện mẫu. “Cạnh tranh” mô tả mục tiêu huấn luyện, không có nghĩa hai mạng tự ý thay đổi ngoài vòng cập nhật.

### 5.6. Hai phân phối dữ liệu
Gọi $P_r$ là phân phối ảnh thật và $P_g$ là phân phối do Generator tạo ra. $P_g$ thường là phân phối ẩn: ta có thể lấy mẫu bằng cách đưa nhiễu qua Generator, nhưng không nhất thiết có biểu thức xác suất dễ tính. Mục tiêu trực giác là làm $P_g$ gần $P_r$ để các mẫu tạo ra có đặc điểm giống dữ liệu thật. GAN thực tế có thể không khớp hoàn hảo; việc học còn phụ thuộc kiến trúc, dữ liệu và cách tối ưu.

| Thành phần | Đầu vào chính | Mục tiêu trong huấn luyện |
|---|---|---|
| Generator | Vector nhiễu | Tạo mẫu giống dữ liệu thật |
| Discriminator | Ảnh thật hoặc ảnh giả | Phân biệt thật và giả |

## 6. Giải thích chi tiết
Ở bước huấn luyện Discriminator, ảnh thật được xem là ví dụ dương và ảnh giả là ví dụ âm. Sai số cho biết Discriminator cần điều chỉnh ra sao để tách chúng tốt hơn. Sau đó, ở bước huấn luyện Generator, ta dùng phản hồi của Discriminator: nếu ảnh giả bị nhận ra quá dễ, tín hiệu gradient hướng Generator tới những thay đổi có thể làm ảnh trông hợp lý hơn.

**Gradient** là tín hiệu toán học cho biết tham số nên thay đổi theo hướng nào để giảm mất mát. Dù Generator tạo ảnh trước rồi Discriminator đánh giá, hai mạng không nhất thiết được cập nhật đồng thời. Cách phổ biến là thực hiện các bước cập nhật luân phiên; số lần và biến thể cụ thể tùy thuật toán.

> [!TIP] Mẹo ghi nhớ
> Generator tạo mẫu; Discriminator chấm mẫu. Khi nhìn sơ đồ, lần theo hướng dữ liệu trước, rồi lần theo mạng nào được cập nhật bởi từng mục tiêu.

Nếu Discriminator quá giỏi rất sớm, tín hiệu hữu ích cho Generator có thể yếu hoặc khó tối ưu. Nếu Generator tạo ra một số mẫu lặp lại, nó có thể đánh lừa Discriminator mà chưa bao phủ đa dạng dữ liệu. Vì vậy, “Discriminator khó phân biệt” không tự động chứng minh mọi khía cạnh của phân phối đã được học tốt.

> [!WARNING] Cảnh báo
> Điểm 0,5 không chứng minh ảnh thật hay giả ngang nhau trên mọi tình huống. Nó chỉ là đầu ra của Discriminator trong mô hình, phụ thuộc vào trạng thái huấn luyện và cách diễn giải đầu ra.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn huấn luyện GAN tạo ảnh chữ số viết tay.

1. Nhóm lấy một vector nhiễu $z$. Generator biến nó thành ảnh chữ số giả. Lúc đầu ảnh có thể chỉ là các nét chưa rõ vì trọng số chưa học tốt.
2. Nhóm đưa ảnh giả cùng ảnh thật từ tập huấn luyện vào Discriminator. Discriminator chấm ảnh thật gần phía “thật” và ảnh giả gần phía “giả” nếu phân biệt được.
3. Nhóm cập nhật Discriminator dựa trên các nhãn thật/giả. Lý do: mạng cần học cách nhận ra đặc điểm của ảnh trong dữ liệu huấn luyện.
4. Nhóm giữ Discriminator làm bộ đánh giá tạm thời và cập nhật Generator. Lý do: Generator cần giảm khả năng bị nhận ra là giả, không phải học cách phân loại ảnh.
5. Qua các vòng lặp, nhóm theo dõi cả chất lượng lẫn độ đa dạng mẫu. Mục tiêu là $P_g$ gần $P_r$, chứ không phải chỉ tạo một ảnh dễ đánh lừa Discriminator.

## 8. Thực hành
**Đề:** Một GAN tạo ảnh lá cây. Hãy viết lại vòng lặp một lượt huấn luyện, chỉ rõ đầu vào của mỗi mạng, mục tiêu của mỗi bước cập nhật và vì sao cần xem ảnh thật lẫn ảnh giả.

- [ ] Nêu vector nhiễu và ảnh Generator tạo ra.
- [ ] Nêu ảnh thật lấy từ đâu.
- [ ] Phân biệt mục tiêu cập nhật Discriminator với Generator.
- [ ] Nêu mục tiêu phân phối ở mức trực giác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Lấy vector nhiễu z và tạo ảnh lá giả G(z); đồng thời lấy ảnh lá thật từ tập huấn luyện. Cập nhật Discriminator để chấm ảnh thật là thật và ảnh giả là giả. Tiếp đó cập nhật Generator để ảnh giả khiến Discriminator khó nhận ra là giả. Cần cả hai nhóm để Discriminator học ranh giới thật/giả; mục tiêu dài hạn là phân phối ảnh do Generator tạo ra gần phân phối ảnh thật.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm Generator với Discriminator** — Generator tạo ảnh từ nhiễu; Discriminator đánh giá ảnh.
- **Nhầm điểm xác suất với phán quyết chắc chắn** — điểm là đầu ra mô hình, không phải bằng chứng tuyệt đối về nguồn gốc ảnh.
- **Nhầm mục tiêu đánh lừa với mục tiêu phân loại** — Generator muốn ảnh giả được xem là thật; Discriminator muốn tách đúng hai nhóm.
- **Nhầm một mẫu tốt với phân phối tốt** — một ảnh thuyết phục chưa cho thấy Generator tạo được nhiều kiểu ảnh phù hợp.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả Generator bằng một câu có nhắc đến đầu vào và đầu ra.
2. Hãy mô tả Discriminator và cách hiểu điểm đầu ra.
3. Vì sao hai mạng cần hàm mất mát khác nhau?
4. Bạn sẽ giải thích $P_g$ và $P_r$ thế nào cho người mới học?

## 11. Câu hỏi ôn tập
### Câu 1
Generator nhận đầu vào nào trong GAN cơ bản?

A. Vector nhiễu  
B. Nhãn “thật” cho mọi ảnh  
C. Điểm do Discriminator tạo ra  
D. Chỉ ảnh thật đã gắn nhãn  

**Đáp án:** A. **Giải thích:** Generator thường biến vector nhiễu thành mẫu mới; các lựa chọn còn lại không phải đầu vào cơ bản của nó.

### Câu 2
Trong thiết lập phân loại cơ bản, đầu ra gần 0 của Discriminator thường biểu thị điều gì?

A. Ảnh chắc chắn bị xóa khỏi tập dữ liệu  
B. Ảnh bị đánh giá là có vẻ giả  
C. Vector nhiễu có độ lớn bằng không  
D. Generator đã hội tụ hoàn toàn  

**Đáp án:** B. **Giải thích:** Điểm gần 0 thường ứng với lớp giả; nó không chứng minh các điều còn lại.

### Câu 3
Mục tiêu chính của Discriminator là gì?

A. Tạo thêm nhiễu đa dạng  
B. Biến ảnh thật thành vector  
C. Phân biệt ảnh thật với ảnh giả  
D. Làm cho mọi đầu ra Generator giống nhau  

**Đáp án:** C. **Giải thích:** Discriminator học phân biệt hai nhóm ảnh; các lựa chọn khác không mô tả nhiệm vụ này.

### Câu 4
(chọn nhiều) Những nhận định nào đúng về quá trình huấn luyện GAN?

A. Generator muốn tạo mẫu khiến Discriminator khó nhận ra là giả.  
B. Discriminator học từ ảnh thật và ảnh do Generator tạo.  
C. Hai mạng luôn có cùng một hàm mất mát và mục tiêu.  
D. Mục tiêu trực giác là làm phân phối tạo ra gần phân phối thật.  

**Đáp án:** A, B, D. **Giải thích:** A, B và D mô tả đúng mục tiêu đối kháng và mục tiêu phân phối; C sai vì hai mạng tối ưu mục tiêu đối nghịch.

### Câu 5
Đúng hay sai: Nếu Discriminator không phân biệt được một ảnh giả, điều đó chứng minh Generator đã khớp hoàn hảo toàn bộ phân phối ảnh thật.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một ảnh hoặc một lần đánh giá không chứng minh phân phối đã khớp hoàn hảo hay có đủ độ đa dạng.

### Câu 6
Thứ tự nào mô tả hợp lý một vòng huấn luyện cơ bản?

A. Discriminator tạo nhiễu, Generator gắn nhãn, rồi bỏ ảnh thật.  
B. Chỉ cập nhật Generator, vì Discriminator không học từ dữ liệu.  
C. Cập nhật cả hai mạng bằng cùng nhãn cho mọi ảnh.  
D. Tạo ảnh giả, đánh giá ảnh thật và giả, rồi cập nhật các mạng theo mục tiêu riêng.  

**Đáp án:** D. **Giải thích:** Vòng lặp cần tạo mẫu, đánh giá hai nhóm và cập nhật mỗi mạng theo mục tiêu của nó.

### Câu 7
$P_r$ và $P_g$ lần lượt chỉ điều gì?

A. Phân phối ảnh thật và phân phối ảnh Generator tạo ra  
B. Hai lớp nhãn của Discriminator  
C. Hai kiểu nhiễu đưa vào Generator  
D. Hai hàm mất mát giống hệt nhau  

**Đáp án:** A. **Giải thích:** $P_r$ là phân phối dữ liệu thật, còn $P_g$ là phân phối ngầm do Generator tạo mẫu.

### Câu 8
Giải thích ngắn vì sao huấn luyện GAN được gọi là đối kháng.

**Đáp án:** Discriminator cố phân biệt ảnh thật và giả, còn Generator cố tạo ảnh giả khiến Discriminator khó nhận ra. Hai mục tiêu trái chiều được tối ưu luân phiên trong quá trình huấn luyện.

## 12. Tóm tắt kiến thức
- Generator biến nhiễu thành mẫu mới; Discriminator đánh giá mẫu là thật hay giả.
- Hai mạng có hàm mất mát và mục tiêu đối nghịch, thường được cập nhật luân phiên.
- $P_r$ mô tả dữ liệu thật; $P_g$ mô tả mẫu do Generator tạo ra.
- GAN hướng tới làm hai phân phối gần nhau, nhưng một ảnh thuyết phục không đảm bảo độ đa dạng.
- Điểm Discriminator là đầu ra mô hình, cần diễn giải trong bối cảnh huấn luyện.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: *Complete Guide to GANs*.
- *Generative Adversarial Networks*; khái niệm hàm mất mát; phân phối xác suất.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Nhập môn GAN](./04-on-tap-nhap-mon-gan.md) để củng cố vai trò của hai mạng trước khi đi vào các kiến trúc cụ thể.
