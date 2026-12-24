---
id: "dl4--19"
title: "Neural style transfer và điều mạng học được"
description: "Sau bài này bạn giải thích được neural style transfer hoạt động ra sao và mỗi tầng của một ConvNet thường học loại đặc trưng nào."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "neural-style-transfer", "feature-visualization"]
objectives:
  - "Giải thích vai trò của ảnh nội dung, ảnh phong cách và ảnh kết quả trong neural style transfer"
  - "Liệt kê các thành phần của hàm mất mát và nêu tác dụng của từng thành phần"
  - "So sánh đặc trưng mà các lớp nông và lớp sâu của ConvNet thường phát hiện"
  - "Vận dụng kiến thức để chọn lớp đặc trưng và chẩn đoán ảnh kết quả bị lỗi"
prerequisites:
  - "Bài trước: Nhận diện khuôn mặt: one-shot, Siamese và triplet loss"
assessment: true
---

# Neural style transfer và điều mạng học được

> [!SUMMARY] Tóm tắt nhanh
> Neural style transfer vẽ lại một bức ảnh theo phong cách của một bức tranh, nhờ tận dụng đặc trưng mà một ConvNet đã học. Muốn hiểu vì sao làm được, bạn cần biết mỗi tầng của mạng đang "nhìn" thấy gì.

## 1. Tổng quan

Bạn có một ảnh chụp con phố và một bức tranh sơn dầu. Bạn muốn con phố đó trông như được vẽ bằng chính nét cọ của bức tranh. Đây là bài toán của **neural style transfer** (NST, chuyển phong cách bằng mạng nơ-ron). Bài này mở đầu phần chuyển phong cách của khóa: trước hết nắm ý tưởng của NST, sau đó xem các tầng ConvNet học được điều gì, vì đó là nền để xây hàm chi phí.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của ảnh nội dung, ảnh phong cách và ảnh kết quả trong neural style transfer.
- [ ] Liệt kê các thành phần của hàm mất mát và nêu tác dụng của từng thành phần.
- [ ] So sánh đặc trưng mà các lớp nông và lớp sâu của ConvNet thường phát hiện.
- [ ] Vận dụng kiến thức để chọn lớp đặc trưng và chẩn đoán ảnh kết quả bị lỗi.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Nhận diện khuôn mặt: one-shot, Siamese và triplet loss](./01-nhan-dien-khuon-mat-one-shot-siamese-va-triplet-loss.md).

Hai điều cần nhớ:

- Đầu ra của một lớp tích chập là một khối kích hoạt $n_H \times n_W \times n_C$. Mỗi kênh cho biết một loại đặc trưng xuất hiện mạnh hay yếu ở từng vị trí.
- Một mạng đã huấn luyện có thể dùng làm bộ mã hóa ảnh. Với nhận diện khuôn mặt, ta so khoảng cách giữa hai vector đặc trưng. NST cũng so đặc trưng, nhưng để sửa chính bức ảnh.

## 4. Thử đoán trước

1. Để tạo ảnh mới theo phong cách một bức tranh, ta cập nhật trọng số của mạng hay cập nhật thứ gì khác?
2. Một đơn vị ở lớp đầu tiên của ConvNet có thể nhận ra cả một con chó không? Vì sao?
3. Hai ảnh cùng phong cách có cần giống nhau về vị trí các vật thể không?

## 5. Kiến thức cốt lõi

### 5.1. Neural style transfer là gì

**Neural style transfer** là một kỹ thuật trí tuệ nhân tạo dùng **Convolutional Neural Network** (CNN, mạng nơ-ron tích chập, còn gọi là ConvNet) để tái tạo một bức ảnh theo phong cách của một bức tranh khác. Nguyên tắc là tách **content** (nội dung) khỏi **style** (phong cách), rồi ghép nội dung của ảnh này với phong cách của ảnh kia.

Có ba loại ảnh:

| Ảnh | Ký hiệu | Vai trò |
|---|---|---|
| **Content image** (ảnh gốc, ảnh nội dung) | $C$ | Chứa nội dung chính cần giữ: vật thể, bố cục |
| **Style image** (ảnh phong cách) | $S$ | Chứa phong cách cần áp dụng: màu sắc, họa tiết, nét vẽ |
| **Generated image** (ảnh kết quả) | $G$ | Ảnh được tạo ra, mang nội dung của $C$ và phong cách của $S$ |

Mạng dùng để trích đặc trưng thường là CNN đã huấn luyện trước, ví dụ **VGG-19** được huấn luyện trên tập **ImageNet**.

### 5.2. Ảnh được tạo ra như thế nào

Điểm khác với huấn luyện thông thường: trọng số $W^{[l]}, b^{[l]}$ của mạng được **đóng băng**. Thứ được cập nhật bằng gradient descent là **các điểm ảnh của $G$**.

```mermaid
flowchart LR
  C["Ảnh nội dung C"] --> V["VGG đã huấn luyện, đóng băng"]
  S["Ảnh phong cách S"] --> V
  G["Ảnh kết quả G"] --> V
  V --> J["Hàm mất mát J"]
  J --> U["Gradient theo điểm ảnh"]
  U --> G
```

Quy trình gồm bốn bước:

1. Khởi tạo $G$ bằng nhiễu ngẫu nhiên hoặc bằng bản sao của $C$.
2. Đưa $C$, $S$, $G$ qua mạng, lấy kích hoạt ở một số lớp.
3. Tính hàm mất mát $J(G)$ đo xem $G$ còn lệch bao xa so với mong muốn.
4. Sửa điểm ảnh của $G$ để $J$ giảm, rồi lặp lại từ bước 2. Đặc trưng của $C$ và $S$ không đổi nên chỉ cần tính một lần.

### 5.3. Ba thành phần của hàm mất mát

**Content loss** (mất mát nội dung) giữ cấu trúc và bố cục của ảnh gốc. Nó là khoảng cách bình phương giữa đặc trưng của $C$ và $G$ tại một lớp $l$ khá sâu:

$$J_{content}(C,G) = \frac{1}{2}\left\lVert a^{[l](C)} - a^{[l](G)} \right\rVert^2$$

**Style loss** (mất mát phong cách) làm cho họa tiết, màu sắc và nét vẽ của $G$ giống $S$. Nó dựa trên **Gram matrix** (ma trận Gram), đo mức tương quan giữa các kênh đặc trưng, và được tính ở nhiều lớp khác nhau.

**Total variation loss** (TV loss, mất mát biến thiên toàn phần) làm ảnh mượt hơn, giảm nhiễu và các chi tiết không mong muốn. Nó phạt sự chênh lệch giữa các điểm ảnh kề nhau:

$$J_{TV}(G) = \sum_{i,j}\left[(G_{i+1,j}-G_{i,j})^2 + (G_{i,j+1}-G_{i,j})^2\right]$$

Ba phần được cộng có trọng số:

$$J(G) = \alpha\, J_{content}(C,G) + \beta\, J_{style}(S,G) + \gamma\, J_{TV}(G)$$

Tăng $\beta$ so với $\alpha$ thì ảnh đậm chất tranh hơn. Tăng $\alpha$ thì ảnh sát ảnh chụp hơn. Cách tính chi tiết của hai phần đầu được dành cho bài kế tiếp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> TV là viết tắt của total variation, nghĩa là biến thiên toàn phần, không phải mất mát "tổng quát". Công thức neural style transfer cơ bản chỉ gồm content loss và style loss. TV loss là phần điều chuẩn thêm vào tùy chọn để làm mượt ảnh.

### 5.4. Nhìn vào bên trong một ConvNet

Làm sao biết một đơn vị ẩn đang phát hiện thứ gì? Cách làm trực quan: chọn một đơn vị ở lớp $l$, đưa rất nhiều ảnh qua mạng, rồi giữ lại vài mảnh ảnh làm đơn vị đó kích hoạt mạnh nhất. Nhìn các mảnh này, ta đoán được đơn vị "thích" gì. Lặp lại cho nhiều đơn vị ở nhiều lớp.

Mỗi đơn vị ở lớp nông chỉ nhìn thấy một vùng nhỏ của ảnh. Vùng đó gọi là **receptive field** (vùng tiếp nhận). Càng vào sâu, vùng tiếp nhận càng lớn, nên đơn vị có thể ghép các chi tiết nhỏ thành cấu trúc lớn.

```mermaid
flowchart LR
  A["Lớp 1: cạnh, màu"] --> B["Lớp 2: kết cấu, hình đơn giản"]
  B --> C["Lớp 3: cấu trúc tổng quát"]
  C --> D["Lớp 4: đối tượng cụ thể"]
  D --> E["Lớp 5: đối tượng hoàn chỉnh"]
```

| Lớp | Đặc trưng thường thấy | Ví dụ đơn vị |
|---|---|---|
| 1 | Cạnh và màu sắc | Nhạy với đường xiên; phát hiện cạnh dọc có màu xanh lá ở bên trái; phản ứng với màu cam |
| 2 | Kết cấu, hoa văn, hình dạng đơn giản | Kết cấu nhiều đường thẳng đứng; vùng tròn ở bên trái; đường kẻ mỏng thẳng đứng |
| 3 | Hình dạng phức tạp hơn, ghép từ đặc trưng nhỏ | Hình tròn ở góc trái dưới; cấu trúc dạng tổ ong hoặc ô vuông; vài mẫu khó gọi tên bằng mắt |
| 4 | Đối tượng hoặc bộ phận cụ thể | Gần như một bộ phát hiện chó; đơn vị nhận ra nước; đơn vị phát hiện chân chim |
| 5 | Đối tượng hoàn chỉnh, đa dạng hình thức | Nhiều loại chó khác nhau; bàn phím hoặc vật có bố cục giống bàn phím; chữ viết; hoa |

Tóm lại, **shallow layers** (lớp nông) giữ chi tiết cụ thể như cạnh, đường nét, hoa văn đơn giản. **Deeper layers** (lớp sâu) giữ cấu trúc tổng thể, hình dạng và bố cục.

## 6. Giải thích chi tiết

### Vì sao tách được nội dung và phong cách

Lớp sâu quan tâm "có vật gì, nằm ở đâu" hơn là giá trị chính xác của từng điểm ảnh. Vì vậy, nếu $G$ khớp $C$ ở một lớp sâu, ngôi nhà vẫn là ngôi nhà đúng chỗ, dù màu và nét vẽ đã khác.

Phong cách thì gần như không phụ thuộc vị trí. Giả sử bức tranh có những vệt xoáy màu vàng. Điều tạo nên phong cách là "đặc trưng xoáy và đặc trưng màu vàng hay xuất hiện cùng nhau", chứ không phải vệt xoáy nằm ở góc nào. Ma trận Gram cộng dồn trên mọi vị trí nên bỏ đi thông tin vị trí và giữ lại mối đi kèm giữa các kênh. Lấy nhiều lớp giúp bắt được cả nét cọ nhỏ lẫn mảng họa tiết lớn.

> [!TIP] Chọn lớp nội dung
> Nếu lấy lớp quá nông cho content loss, $G$ bị ép giống $C$ gần như từng điểm ảnh nên khó đổi phong cách. Nếu lấy lớp quá sâu, $G$ chỉ cần có cùng loại vật thể và hình khối có thể méo. Một lớp ở khoảng giữa đến khá sâu thường là điểm khởi đầu hợp lý.

### Cách đọc đúng thứ bậc đặc trưng

Thứ tự "cạnh, kết cấu, cấu trúc, đối tượng" là xu hướng quan sát được khi trực quan hóa một mạng phân loại ảnh có năm lớp tích chập. Với mạng sâu hơn như VGG-19, nên hiểu "lớp 1 đến lớp 5" là các mức từ nông đến sâu. Một đơn vị cũng không được lập trình để tìm chó hay hoa. Nó tự hình thành trong lúc học, vì đặc trưng đó giúp giảm lỗi phân loại.

> [!WARNING] Đừng gắn nhãn chắc chắn
> Gọi một đơn vị là "bộ phát hiện chó" chỉ là cách mô tả các mảnh ảnh làm nó kích hoạt mạnh nhất. Đơn vị đó có thể phản ứng với những thứ khác, và nhiều đơn vị cùng tham gia nhận ra một vật.

### Ứng dụng

- **Nghệ thuật số:** biến ảnh chụp thành tranh theo phong cách các họa sĩ nổi tiếng.
- **Thời trang:** thiết kế vải và họa tiết quần áo bằng cách áp phong cách hội họa lên hình ảnh.
- **Điện ảnh và game:** tạo hiệu ứng hình ảnh độc đáo, đổi phong cách hình ảnh.
- **Thực tế ảo (VR) và thực tế tăng cường (AR):** biến đổi môi trường theo một phong cách nghệ thuật.

### Hạn chế

- **Tốn tính toán:** mỗi ảnh là một lần tối ưu lặp nhiều bước, cần GPU mạnh để chạy nhanh.
- **Chất lượng ảnh:** nếu không tinh chỉnh tốt, ảnh bị nhiễu hoặc mất chi tiết.
- **Khó kiểm soát phong cách:** khó chỉnh mức độ áp phong cách đúng như ý muốn. Các trọng số $\alpha, \beta$ chỉ điều khiển khá thô.

### Các hướng cải tiến

| Phương pháp | Ý tưởng chính | Được gì |
|---|---|---|
| **Fast neural style transfer** | Huấn luyện trước một mạng biến đổi, sau đó chỉ cần một lượt lan truyền xuôi | Xử lý nhanh hơn nhiều; bản cơ bản cần một mạng cho mỗi phong cách |
| **Adaptive Instance Normalization** (AdaIN) | Chỉnh trung bình và độ lệch chuẩn từng kênh đặc trưng của ảnh nội dung cho khớp ảnh phong cách | Áp được phong cách mới mà không huấn luyện lại |
| **Style prediction** (dự đoán phong cách) | Một mạng phụ đọc ảnh phong cách và sinh tham số cho mạng biến đổi | Một mô hình phục vụ nhiều phong cách |
| Kết hợp với **StyleGAN** | Dùng khả năng sinh ảnh của mô hình GAN cùng kỹ thuật chuyển phong cách | Hướng tới ảnh chất lượng cao hơn |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> StyleGAN bản thân là một mô hình sinh ảnh, không phải một biến thể của neural style transfer. Nó mượn ý tưởng điều khiển "style" kiểu AdaIN, và có thể được kết hợp với chuyển phong cách.

## 7. Ví dụ minh họa

Giả sử bạn muốn biến ảnh chụp một cây cầu thành tranh theo một bức tranh có nét cọ xoáy.

**Bước 1. Xác định vai trò.** Ảnh cây cầu là $C$, bức tranh là $S$. Lý do: thứ cần giữ hình dáng là cây cầu, thứ cần mượn nét vẽ là bức tranh.

**Bước 2. Chọn mạng.** Dùng VGG-19 huấn luyện sẵn trên ImageNet và đóng băng trọng số. Lý do: mạng đã có sẵn bộ phát hiện cạnh, kết cấu và hình khối.

**Bước 3. Chọn lớp.** Content loss lấy một lớp khá sâu để giữ bố cục cầu. Style loss lấy nhiều lớp từ nông đến sâu để bắt cả màu, nét cọ và mảng xoáy.

**Bước 4. Tối ưu điểm ảnh.** Đoạn mã PyTorch sau chỉ minh họa phần content loss và TV loss. Tensor ngẫu nhiên đóng vai ảnh đã chuẩn hóa để mã tự đứng được.

```python
import torch
from torchvision import models

weights = models.VGG19_Weights.DEFAULT
net = models.vgg19(weights=weights).features[:22].eval()  # đến conv4_2
for p in net.parameters():
    p.requires_grad_(False)  # đóng băng mạng

content = torch.rand(1, 3, 224, 224)  # thay bằng ảnh thật đã chuẩn hóa
target = net(content)

generated = torch.randn_like(content).requires_grad_(True)
optimizer = torch.optim.Adam([generated], lr=0.02)

for step in range(100):
    optimizer.zero_grad()
    content_loss = ((net(generated) - target) ** 2).mean()
    dh = generated[:, :, 1:, :] - generated[:, :, :-1, :]
    dw = generated[:, :, :, 1:] - generated[:, :, :, :-1]
    tv_loss = (dh ** 2).mean() + (dw ** 2).mean()
    loss = content_loss + 0.1 * tv_loss
    loss.backward()
    optimizer.step()
```

Chú ý dòng tạo `optimizer`: nó nhận `[generated]`, không nhận tham số của mạng. Đoạn mã lấy trung bình thay vì tổng, nên giá trị trọng số không so trực tiếp được với công thức dạng tổng.

**Bước 5. Chẩn đoán kết quả.**

| Hiện tượng | Nguyên nhân hay gặp | Hướng chỉnh |
|---|---|---|
| Ảnh gần như y hệt ảnh chụp | Trọng số phong cách quá nhỏ | Tăng $\beta$ |
| Cây cầu biến dạng, khó nhận ra | Phong cách lấn át nội dung | Tăng $\alpha$ hoặc giảm $\beta$ |
| Ảnh lấm tấm nhiễu | Điểm ảnh kề nhau chênh lệch mạnh | Tăng $\gamma$ |
| Ảnh nhòe, mất chi tiết | TV loss quá mạnh | Giảm $\gamma$ |

## 8. Thực hành

**Đề bài.** Tính tay trên một ví dụ thu nhỏ.

- Kích hoạt tại lớp nội dung: $a^{(C)} = [1, 3, 0, 2]$ và $a^{(G)} = [2, 1, 0, 4]$.
- Ảnh $G$ xám cỡ $2 \times 2$: hàng trên là $10, 12$; hàng dưới là $11, 15$.
- Dùng công thức content loss có hệ số $\frac{1}{2}$ và TV loss dạng tổng bình phương hiệu các cặp điểm ảnh kề nhau theo chiều dọc và ngang.
- Bỏ qua style loss. Lấy $\alpha = 2$, $\gamma = 0.1$.

- [ ] Tính $J_{content}$.
- [ ] Tính $J_{TV}$.
- [ ] Tính tổng $J = \alpha J_{content} + \gamma J_{TV}$.
- [ ] Trả lời: ảnh $2 \times 2$ toàn giá trị 12 có TV loss bằng bao nhiêu, và vì sao không nên chỉ tối thiểu hóa TV loss?

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Hiệu từng phần tử là $-1, 2, 0, -2$. Tổng bình phương là $1 + 4 + 0 + 4 = 9$, nên $J_{content} = 4.5$.
- Theo chiều dọc: $(11-10)^2 + (15-12)^2 = 1 + 9 = 10$. Theo chiều ngang: $(12-10)^2 + (15-11)^2 = 4 + 16 = 20$. Vậy $J_{TV} = 30$.
- $J = 2 \times 4.5 + 0.1 \times 30 = 12$.
- Ảnh đồng màu có TV loss bằng 0. Nếu chỉ tối thiểu hóa TV loss, ta được một mảng phẳng không còn nội dung. Vì vậy TV loss chỉ đóng vai trò phụ với trọng số vừa phải.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cập nhật ảnh với cập nhật mạng** — trong NST cơ bản, trọng số mạng đứng yên, chỉ điểm ảnh của $G$ thay đổi. Fast neural style transfer thì khác: nó huấn luyện một mạng biến đổi.
- **Nhầm content loss với so sánh từng điểm ảnh** — content loss so kích hoạt ở một lớp của CNN, nên $G$ được phép khác màu và nét so với $C$.
- **Nhầm phong cách với màu sắc** — màu chỉ là một phần. Phong cách còn gồm họa tiết và nét vẽ, thể hiện qua tương quan giữa các kênh.
- **Nhầm lớp sâu với lớp "tốt hơn"** — lớp sâu trừu tượng hơn nhưng mất chi tiết. NST cần cả lớp nông lẫn lớp sâu.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Neural style transfer làm gì, và ba ảnh $C$, $S$, $G$ liên hệ với nhau ra sao?
2. Vì sao một mạng được huấn luyện để phân loại ảnh lại giúp được việc chuyển phong cách?
3. Đặc trưng thay đổi thế nào từ lớp 1 đến lớp 5, và receptive field liên quan gì đến điều đó?
4. Nếu ảnh kết quả bị nhiễu hoặc méo, bạn sẽ chỉnh trọng số nào trước và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong neural style transfer cơ bản dùng VGG đã huấn luyện sẵn, gradient descent cập nhật đại lượng nào?

A. Trọng số của các lớp tích chập trong VGG  
B. Giá trị điểm ảnh của ảnh kết quả  
C. Giá trị điểm ảnh của ảnh phong cách  
D. Trọng số của lớp phân loại cuối cùng trong VGG  

**Đáp án:** B. **Giải thích:** Mạng được đóng băng và chỉ ảnh kết quả được tối ưu. A và D sai vì không trọng số nào của mạng thay đổi. C sai vì ảnh phong cách là đầu vào cố định.

### Câu 2

Thành phần nào của hàm mất mát có nhiệm vụ chính là giữ bố cục của ảnh gốc trong ảnh kết quả?

A. Style loss tính từ ma trận Gram ở nhiều lớp của mạng  
B. Total variation loss tính từ các điểm ảnh kề nhau  
C. Content loss so đặc trưng tại một lớp khá sâu  
D. Mất mát phân loại ImageNet tính trên nhãn của ảnh kết quả  

**Đáp án:** C. **Giải thích:** Content loss buộc kích hoạt ở lớp sâu của ảnh kết quả gần với ảnh gốc, nhờ đó giữ cấu trúc. A lo về phong cách. B làm mượt ảnh. D không thuộc hàm mất mát của neural style transfer.

### Câu 3

Khi trực quan hóa một ConvNet phân loại ảnh, một đơn vị ở lớp đầu tiên thường phản ứng mạnh với loại mẫu nào?

A. Một cạnh theo hướng nhất định hoặc một màu  
B. Một khuôn mặt chó nhìn thẳng với đầy đủ mắt và mũi  
C. Một bàn phím hoặc vật có bố cục giống bàn phím  
D. Một cấu trúc dạng tổ ong trải trên vùng ảnh lớn  

**Đáp án:** A. **Giải thích:** Đơn vị lớp đầu chỉ thấy một vùng rất nhỏ nên phát hiện cạnh và màu. B và C là đối tượng, thường xuất hiện ở các lớp sâu. D là cấu trúc phức tạp hơn, cần vùng tiếp nhận lớn hơn.

### Câu 4

Giả sử An chạy neural style transfer và nhận được ảnh đúng bố cục, đúng phong cách nhưng lấm tấm nhiễu hạt. Điều chỉnh nào hợp lý nhất để thử trước?

A. Tăng trọng số của style loss để nét vẽ lấn át nhiễu  
B. Bỏ content loss để mạng tự do làm mượt các vùng ảnh  
C. Mở băng trọng số VGG để mạng học thêm cách khử nhiễu  
D. Tăng trọng số của total variation loss  

**Đáp án:** D. **Giải thích:** Total variation loss phạt chênh lệch giữa điểm ảnh kề nhau nên giảm nhiễu hạt. A không nhắm vào nhiễu và có thể làm mất nội dung. B làm mất bố cục. C thay đổi bộ trích đặc trưng và không phải cách làm mượt ảnh.

### Câu 5

Những phát biểu nào sau đây đúng về đặc trưng trong ConvNet? (chọn nhiều)

A. Vùng ảnh mà một đơn vị nhìn thấy thường lớn dần khi vào sâu hơn  
B. Lớp nông giữ thông tin về đối tượng hoàn chỉnh tốt hơn lớp sâu  
C. Đơn vị ở lớp sâu có thể phản ứng với nhiều biến thể của cùng một loại vật  
D. Người lập trình gán trước cho từng đơn vị loại vật mà nó phải phát hiện  

**Đáp án:** A, C. **Giải thích:** Receptive field tăng theo độ sâu, và đơn vị sâu có thể nhận ra chẳng hạn nhiều loại chó. B ngược thực tế vì đối tượng hoàn chỉnh được biểu diễn ở lớp sâu. D sai vì đặc trưng được học từ dữ liệu.

### Câu 6

Đúng hay sai: Adaptive Instance Normalization (AdaIN) chuyển phong cách bằng cách chỉnh thống kê trung bình và độ lệch chuẩn của các kênh đặc trưng ảnh nội dung cho khớp với ảnh phong cách.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây đúng là cơ chế của AdaIN. Nhờ phong cách được mô tả bằng các thống kê lấy từ ảnh phong cách bất kỳ, mô hình áp được phong cách mới mà không cần huấn luyện lại.

### Câu 7

Một mạng gồm hai lớp tích chập liên tiếp, mỗi lớp có kernel $3 \times 3$ và stride 1. Mỗi đơn vị ở đầu ra lớp thứ hai nhìn thấy vùng nào của ảnh đầu vào?

A. $3 \times 3$  
B. $5 \times 5$  
C. $6 \times 6$  
D. $9 \times 9$  

**Đáp án:** B. **Giải thích:** Lớp thứ nhất cho vùng tiếp nhận rộng 3 điểm ảnh, lớp thứ hai mở thêm 2 điểm ảnh thành 5. A chỉ tính một lớp. C cộng thẳng hai kích thước kernel. D nhân hai kích thước kernel.

### Câu 8

Vì sao content loss thường dùng đặc trưng ở một lớp khá sâu thay vì so trực tiếp điểm ảnh? Trả lời ngắn.

**Đáp án:** Đặc trưng ở lớp khá sâu mô tả vật thể và bố cục nhiều hơn giá trị từng điểm ảnh. Nhờ vậy ảnh kết quả giữ được nội dung mà vẫn được tự do đổi màu, họa tiết và nét vẽ theo ảnh phong cách.

## 12. Tóm tắt kiến thức

- Neural style transfer ghép nội dung của ảnh $C$ với phong cách của ảnh $S$ thành ảnh $G$, thường dùng VGG-19 huấn luyện trên ImageNet.
- Trong cách làm cơ bản, mạng được đóng băng và gradient descent sửa điểm ảnh của $G$.
- Hàm mất mát gồm content loss, style loss dựa trên ma trận Gram và phần làm mượt tùy chọn là total variation loss.
- ConvNet học theo thứ bậc: cạnh và màu, rồi kết cấu, cấu trúc lớn hơn, cuối cùng là đối tượng.
- Hạn chế chính là tốn tính toán, dễ nhiễu và khó kiểm soát mức phong cách; fast neural style transfer và AdaIN là các hướng cải thiện.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập, phần neural style transfer và trực quan hóa ConvNet.
- Nên đọc thêm: "A Neural Algorithm of Artistic Style"; "Visualizing and Understanding Convolutional Networks"; "Perceptual Losses for Real-Time Style Transfer and Super-Resolution"; "Arbitrary Style Transfer in Real-time with Adaptive Instance Normalization"; khái niệm receptive field và Gram matrix.

## 14. Bài học tiếp theo

Tiếp tục với [Hàm chi phí của style transfer và tích chập 1D, 3D](./03-ham-chi-phi-cua-style-transfer-va-tich-chap-1d-3d.md). Bạn sẽ tính cụ thể content loss và style loss bằng ma trận Gram, là phần biến trực giác ở bài này thành thứ máy tối ưu được.
