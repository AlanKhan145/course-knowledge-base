---
id: "dl4--10"
title: "Dùng CNN trong thực tế: chuyển giao và tăng cường dữ liệu"
description: "Sau bài này, bạn biết cách lấy mô hình mã nguồn mở, áp dụng học chuyển giao, tăng cường dữ liệu và chọn chiến lược theo lượng dữ liệu đang có."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "transfer-learning", "data-augmentation", "computer-vision"]
objectives:
  - "Vận dụng học chuyển giao để chọn số lớp cần đóng băng theo lượng dữ liệu"
  - "Lựa chọn các phép tăng cường dữ liệu không làm đổi nhãn của ảnh"
  - "Giải thích quan hệ giữa lượng dữ liệu và mức độ thiết kế thủ công trong thị giác máy tính"
  - "Phân biệt kỹ thuật để đua điểm benchmark với kỹ thuật dùng cho sản phẩm"
prerequisites:
  - "Bài trước: MobileNet và EfficientNet"
assessment: true
---

# Dùng CNN trong thực tế: chuyển giao và tăng cường dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Ít dự án thị giác máy tính có đủ dữ liệu và GPU để huấn luyện một CNN lớn từ đầu. Dùng lại mã nguồn và trọng số có sẵn, kết hợp tăng cường dữ liệu, giúp bạn đạt kết quả tốt với nguồn lực hạn chế.

## 1. Tổng quan

Các bài trước đã giới thiệu nhiều kiến trúc như ResNet, Inception và MobileNet. Câu hỏi tiếp theo là làm sao dùng chúng cho bài toán của riêng bạn, khi bạn chỉ có vài trăm tấm ảnh. Bài này đi qua bốn việc: tận dụng mã nguồn mở, học chuyển giao, tăng cường dữ liệu và hiểu hiện trạng của ngành thị giác máy tính. Đây là bài nội dung cuối của phần kiến trúc CNN.

## 2. Mục tiêu học tập

- [ ] Vận dụng học chuyển giao để chọn số lớp cần đóng băng theo lượng dữ liệu.
- [ ] Lựa chọn các phép tăng cường dữ liệu không làm đổi nhãn của ảnh.
- [ ] Giải thích quan hệ giữa lượng dữ liệu và mức độ thiết kế thủ công.
- [ ] Phân biệt kỹ thuật để đua điểm benchmark với kỹ thuật dùng cho sản phẩm.

## 3. Kiến thức cần chuẩn bị

Nên học xong bài [MobileNet và EfficientNet](./04-mobilenet-va-efficientnet.md). Hai điều cần nhớ:

- Một CNN phân loại gồm phần trích đặc trưng (các lớp tích chập, pooling) và phần phân loại ở cuối (lớp fully connected với softmax).
- Các lớp đầu thường học đặc trưng đơn giản như cạnh và màu. Các lớp sâu hơn học đặc trưng phức tạp và gắn chặt hơn với bài toán.

## 4. Thử đoán trước

1. Bạn có 100 ảnh hai chú mèo nhà mình. Huấn luyện một CNN hàng chục lớp từ con số không có ổn không?
2. Lật ngang ảnh một con mèo thì vẫn là con mèo. Lật ngang ảnh biển báo "rẽ trái" thì sao?
3. Gộp năm mô hình để tăng thêm chút độ chính xác có đáng cho một ứng dụng trên điện thoại không?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ mã nguồn mở

Nhiều mạng nơ-ron rất khó tái tạo nếu chỉ đọc bài báo khoa học. Kết quả phụ thuộc vào những chi tiết nhỏ, ví dụ các **hyperparameter** (siêu tham số) như **learning rate decay** (giảm dần tốc độ học), cùng nhiều yếu tố khác. Ngay cả nghiên cứu sinh tiến sĩ về học sâu ở các đại học hàng đầu cũng gặp khó khi làm việc này.

May mắn là nhiều nhà nghiên cứu công khai mã trên GitHub, GitLab và các nơi tương tự. Dùng mã đó, bạn được:

- Bắt đầu nhanh, không phải viết lại từ đầu.
- Ít sai sót hơn so với tự cài đặt theo bài báo.
- Tiếp cận những mô hình đã được kiểm chứng.
- Có thể đóng góp ngược lại cho cộng đồng.

Giả sử bạn muốn dùng ResNet. Quy trình thường là:

1. Vào GitHub, tìm từ khóa "ResNet", xem danh sách **repository** (kho lưu trữ) và chọn một kho phù hợp.
2. Đọc mô tả và hướng dẫn dùng. Xem tác giả là ai, có thể chính là tác giả bài báo. Xem giấy phép, ví dụ **MIT License**.
3. Sao chép URL của kho, mở terminal hoặc command prompt, tải về bằng `git clone` rồi vào thư mục mã.

```bash
read -r REPO_URL                      # dán URL vừa sao chép, nhấn Enter
git clone "$REPO_URL" resnet-tham-khao
cd resnet-tham-khao
```

Đoạn trên viết cho Bash. Ở terminal khác, bạn gõ `git clone`, dán URL sau đó, rồi dùng `cd` vào thư mục vừa tạo.

4. Xem các tệp quan trọng. Với bản viết bằng **Caffe**, tệp `prototxt` chứa cấu hình chi tiết của mạng. Mã chính có thể viết bằng Python với TensorFlow, PyTorch hoặc Caffe. Nếu bạn dùng framework khác, hãy tìm bản cài đặt tương ứng.

### 5.2. Học chuyển giao

**Transfer learning** (học chuyển giao) là lấy một mô hình đã huấn luyện trên tập dữ liệu lớn rồi điều chỉnh cho nhiệm vụ mới. Bạn tải cả mã lẫn **trọng số** đã học.

Cộng đồng đã chia sẻ nhiều tập dữ liệu lớn:

| Tập dữ liệu | Đặc điểm | Thường dùng cho |
|---|---|---|
| **ImageNet** | Bộ con phổ biến có 1000 lớp | Phân loại ảnh |
| **MS COCO** | Ảnh có đánh dấu từng đối tượng | Phát hiện và phân đoạn đối tượng |
| **Pascal VOC** | Bộ chuẩn về nhận diện hình ảnh | Phân loại, phát hiện, phân đoạn |

Lợi ích chính có hai. Thứ nhất, tiết kiệm thời gian và tài nguyên: huấn luyện từ đầu có thể mất nhiều tuần trên GPU mạnh, còn tác giả đã làm việc đó giúp bạn. Thứ hai, hiệu suất cao hơn khi dữ liệu nhỏ, vì mô hình đã học được những đặc trưng quan trọng.

### 5.3. Đóng băng bao nhiêu lớp

**Đóng băng** (freeze) một lớp là giữ nguyên trọng số của lớp đó khi huấn luyện. Càng nhiều dữ liệu, bạn càng được phép huấn luyện nhiều lớp.

| Dữ liệu của bạn | Cách làm | Phần được học |
|---|---|---|
| Ít | Thay lớp softmax, đóng băng toàn bộ phần còn lại | Chỉ lớp softmax mới |
| Vừa, nhiều hơn | Đóng băng ít lớp hơn | Một số lớp cuối và softmax mới |
| Rất lớn | Dùng trọng số tải về làm điểm khởi tạo | Toàn bộ mạng |

Trong cả ba trường hợp, lớp đầu ra phải được thay cho khớp số nhãn mới. Việc huấn luyện tiếp các trọng số đã có thường được gọi là **fine-tuning** (tinh chỉnh).

```mermaid
flowchart TD
    A["Tải mô hình đã huấn luyện trước"] --> B["Thay lớp đầu ra theo số nhãn mới"]
    B --> C{"Có bao nhiêu dữ liệu"}
    C -->|"Ít"| D["Chỉ huấn luyện lớp softmax"]
    C -->|"Vừa"| E["Huấn luyện thêm vài lớp cuối"]
    C -->|"Rất lớn"| F["Huấn luyện lại toàn bộ mạng"]
```

### 5.4. Tăng cường dữ liệu về hình học

Đầu vào của thị giác máy tính là rất nhiều pixel, và hàm cần học từ pixel đến nội dung ảnh rất phức tạp. Vì vậy hầu hết bài toán trong ngành đều muốn có thêm dữ liệu. **Data augmentation** (tăng cường dữ liệu) tạo thêm mẫu huấn luyện từ ảnh đã có, không cần thu thập mới. Mô hình thấy nhiều biến thể hơn nên **tổng quát hóa** tốt hơn. Kỹ thuật này có ích cả khi học chuyển giao lẫn khi huấn luyện từ đầu.

- **Mirroring** (lật gương qua trục dọc): đổi trái thành phải. Ảnh mèo lật lại vẫn là mèo. Chỉ dùng khi phép lật không làm đổi ý nghĩa ảnh.
- **Random cropping** (cắt ngẫu nhiên): lấy những vùng ngẫu nhiên của ảnh gốc, giúp mô hình nhận ra vật thể cả khi chỉ thấy một phần. Vùng cắt không được quá nhỏ.
- **Rotation** (xoay): xoay một góc nhỏ.
- **Shearing** (làm xiên): kéo lệch ảnh theo một hướng, hình chữ nhật thành hình bình hành.
- **Local warping** (biến dạng cục bộ): bóp méo nhẹ một số vùng trong ảnh.
- **Scaling** (đổi tỷ lệ): phóng to hoặc thu nhỏ để mô hình quen với nhiều kích thước.

### 5.5. Tăng cường dữ liệu về màu sắc

**Color shifting** (dịch chuyển màu) thay đổi độ sáng, độ tương phản hoặc các kênh R, G, B. Nhờ đó mô hình đỡ bị ảnh hưởng khi điều kiện ánh sáng khác đi.

Ví dụ minh họa tính tay: một pixel có giá trị (R, G, B) = (100, 150, 200).

| Phép dịch | Kết quả | Xu hướng màu |
|---|---|---|
| R +20, G −20, B +20 | (120, 130, 220) | Ngả tím |
| R +20, G +20, B −20 | (120, 170, 180) | Ngả vàng |
| R −20, G +20, B +20 | (80, 170, 220) | Ngả xanh lơ |

"Ngả" là so với màu ban đầu. Giá trị sau khi cộng cần được giới hạn trong khoảng 0 đến 255.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi rằng giảm đỏ, tăng xanh lá và xanh dương sẽ cho hiệu ứng vàng. Theo phép trộn màu RGB, cách đó cho màu xanh lơ (cyan). Muốn ngả vàng phải tăng đỏ, xanh lá và giảm xanh dương.

**PCA color augmentation** là cách dịch màu nâng cao, được đề xuất trong bài báo AlexNet. Nó dùng **PCA** (phân tích thành phần chính) trên giá trị RGB của tập huấn luyện để tìm các hướng mà màu hay biến thiên. Mỗi ảnh được cộng thêm vào mọi pixel một lượng:

$$\Delta = [p_1, p_2, p_3]\,[\alpha_1\lambda_1,\ \alpha_2\lambda_2,\ \alpha_3\lambda_3]^T$$

Ở đây $p_i$ và $\lambda_i$ là vector riêng và trị riêng của ma trận hiệp phương sai RGB, $\alpha_i$ là số ngẫu nhiên nhỏ. Kênh nào vốn biến thiên mạnh thì bị dịch nhiều hơn, nên sắc thái tổng thể của ảnh được giữ lại. Ví dụ, nếu màu thiên về tím, đỏ và xanh dương sẽ thay đổi nhiều, xanh lá thay đổi ít.

### 5.6. Hiện trạng ngành thị giác máy tính

Học sâu đã thành công ở thị giác máy tính, xử lý ngôn ngữ tự nhiên, nhận dạng giọng nói, quảng cáo trực tuyến, logistics và nhiều bài toán khác. Riêng thị giác máy tính có một đặc điểm: dữ liệu tuy lớn nhưng vẫn chưa đủ so với độ khó của bài toán.

Hai bài toán sau cần lượng công gán nhãn rất khác nhau:

- **Image recognition** (nhận dạng ảnh): trả lời ảnh chứa gì, ví dụ "đây có phải con bò không".
- **Object detection** (phát hiện đối tượng): chỉ ra thêm vị trí đối tượng bằng **bounding box** (hộp giới hạn).

Vẽ hộp tốn công hơn gắn một nhãn, nên dữ liệu cho phát hiện đối tượng ít hơn dữ liệu cho nhận dạng ảnh.

| Lượng dữ liệu | Kiến trúc thường dùng | Thiết kế thủ công |
|---|---|---|
| Nhiều | Mạng lớn, kiến trúc đơn giản hơn | Ít |
| Ít | Kiến trúc tùy chỉnh, phức tạp hơn | Nhiều |

**Hand-engineering** (thiết kế thủ công) gồm tự thiết kế đặc trưng, chỉnh kiến trúc mạng và tinh chỉnh siêu tham số theo kinh nghiệm. Đây không phải mẹo chữa cháy mà là kỹ năng quan trọng khi dữ liệu hạn chế. Khi ít dữ liệu, học chuyển giao cũng là công cụ rất mạnh.

## 6. Giải thích chi tiết

### Vì sao chuyển giao được

Cạnh, góc, hoa văn xuất hiện trong hầu hết mọi loại ảnh. Một mạng học từ ImageNet đã biết nhận ra chúng, nên bạn không cần dùng vài trăm ảnh của mình để dạy lại. Phần chuyển giao kém nhất là các lớp cuối, vì chúng gắn với 1000 nhãn cũ. Chuyển giao cũng hiệu quả hơn khi ảnh mới giống ảnh cũ. Ảnh chụp đời thường gần ImageNet hơn ảnh X-quang, nên với ảnh X-quang có thể cần huấn luyện lại nhiều lớp hơn.

### Tính trước đặc trưng

Khi các lớp đầu đã đóng băng, chúng là một hàm cố định: cùng một ảnh luôn cho cùng đầu ra. Bạn có thể chạy mọi ảnh qua phần này một lần, lưu đặc trưng ra ổ đĩa, rồi chỉ huấn luyện phần còn lại trên đặc trưng đã lưu. Mỗi **epoch** (một lượt qua toàn bộ tập huấn luyện) sẽ nhanh hơn nhiều.

> [!WARNING] Xung đột với tăng cường
> Đặc trưng đã lưu ứng với đúng ảnh lúc tính. Nếu muốn lật, cắt ngẫu nhiên ở mỗi epoch thì không dùng lại được bộ đặc trưng cũ. Bạn phải lưu sẵn nhiều biến thể, hoặc chạy qua phần đóng băng mỗi lần.

> [!WARNING] Khớp tiền xử lý
> Ảnh đưa vào mô hình đã huấn luyện trước phải được đổi kích thước và chuẩn hóa đúng như lúc huấn luyện gốc. Với các lớp batch normalization đã đóng băng, hãy để ở chế độ suy luận, nếu không thống kê của chúng vẫn bị cập nhật.

### Khi nào dùng chuyển giao, khi nào tự làm

Nên dùng khi dữ liệu nhỏ hoặc vừa, khi muốn huấn luyện nhanh và đạt kết quả tốt hơn, hoặc khi thiếu tài nguyên tính toán. Nếu có dữ liệu cực lớn và đủ máy, bạn không bắt buộc phải dùng. Khi đó trọng số tải về vẫn có thể làm điểm khởi tạo.

Tự cài đặt từ đầu hợp lý khi bạn làm nghiên cứu: muốn hiểu sâu thuật toán, cần sửa mô hình theo nhu cầu riêng, thử thuật toán mới hoặc đóng góp mã cho cộng đồng.

> [!TIP] Kiểm tra giấy phép
> Trước khi đưa mã hoặc trọng số của người khác vào sản phẩm, hãy đọc giấy phép của cả hai. Giấy phép của mã không mặc nhiên áp dụng cho trọng số hay dữ liệu.

### Đường ống tăng cường dữ liệu

Dữ liệu huấn luyện thường nằm trên ổ cứng. Một luồng CPU đọc ảnh, cắt, lật, đổi màu và gom thành mini-batch. Một luồng khác, trên CPU hoặc GPU, nhận mini-batch đó để huấn luyện. Hai luồng chạy song song nên bộ phận huấn luyện ít phải chờ.

```mermaid
flowchart LR
    A["Ảnh trên ổ cứng"] --> B["CPU đọc và biến đổi ảnh"]
    B --> C["Mini-batch đã tăng cường"]
    C --> D["CPU hoặc GPU huấn luyện"]
```

Mức đổi màu và kích thước vùng cắt cũng là siêu tham số. Đổi màu quá mạnh hoặc cắt quá nhỏ sẽ làm mất thông tin quyết định nhãn. Bạn có thể bắt đầu từ cấu hình trong một bản mã nguồn mở, rồi chỉnh theo ứng dụng.

Đoạn mã sau dùng torchvision:

```python
from torchvision import transforms

train_transform = transforms.Compose([
    transforms.RandomResizedCrop(224, scale=(0.7, 1.0)),
    transforms.RandomHorizontalFlip(),
    transforms.RandomRotation(10),
    transforms.ColorJitter(brightness=0.2, contrast=0.2),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std=[0.229, 0.224, 0.225]),
])
```

Phép biến đổi ngẫu nhiên chỉ áp dụng cho tập huấn luyện. Tập validation và test dùng tiền xử lý cố định để kết quả so sánh được.

### Benchmark khác với sản phẩm

**Benchmark** là tập dữ liệu chuẩn để so các phương pháp. Các nhà nghiên cứu tối ưu mạnh trên đó vì dễ công bố kết quả. Có hai kỹ thuật giúp tăng điểm nhưng ít dùng khi triển khai:

- **Ensembling** (tập hợp mô hình): huấn luyện nhiều mạng độc lập rồi lấy trung bình đầu ra của chúng, không phải trung bình trọng số. Theo tài liệu khóa học, cách này cải thiện khoảng 1–2% trên benchmark, đổi lại tốn thêm tài nguyên cho mỗi mạng.
- **Multi-crop** lúc kiểm tra: cắt một ảnh đầu vào thành nhiều phiên bản, ví dụ giữa, bốn góc và ảnh lật của chúng, rồi lấy trung bình dự đoán. Độ chính xác tăng nhưng suy luận chậm đi.

Một điểm thực tế khác: kiến trúc làm tốt một bài toán thị giác thường cũng làm tốt bài toán thị giác khác. Vì vậy hãy bắt đầu từ kiến trúc và mã đã được chứng minh. Nếu đủ tài nguyên, bạn vẫn có thể huấn luyện từ đầu để nghiên cứu thuật toán mới.

## 7. Ví dụ minh họa

**Tình huống:** bạn muốn một chương trình xem ảnh và trả lời đó là mèo Tigger, mèo Misty, hay không phải cả hai. Bạn chỉ có ít ảnh của hai bạn mèo.

**Bước 1. Chọn mô hình.** Lấy ResNet-50 đã huấn luyện trên ImageNet, gồm cả mã và trọng số. Lý do: ImageNet có nhiều ảnh động vật, nên đặc trưng đã học rất hợp.

**Bước 2. Thay đầu ra.** Bỏ lớp softmax 1000 nhãn, thêm softmax 3 đầu ra. Lớp "không phải cả hai" là cần thiết, nếu thiếu thì mọi ảnh bị ép thành Tigger hoặc Misty.

**Bước 3. Đóng băng.** Giữ nguyên mọi lớp trước đó. Lớp cuối của ResNet-50 nhận 2048 đặc trưng, nên số tham số cần học, tính tay, là $2048 \times 3 + 3 = 6147$. Con số nhỏ này phù hợp với tập dữ liệu nhỏ.

**Bước 4. Viết mã.**

```python
import torch
from torch import nn
from torchvision import models

weights = models.ResNet50_Weights.DEFAULT
model = models.resnet50(weights=weights)
for p in model.parameters():
    p.requires_grad = False

model.fc = nn.Linear(model.fc.in_features, 3)  # lớp mới, được học
model.eval()  # giữ cố định thống kê batch normalization
preprocess = weights.transforms()  # tiền xử lý khớp trọng số
loss_fn = nn.CrossEntropyLoss()    # đã bao gồm softmax
optimizer = torch.optim.Adam(model.fc.parameters(), lr=1e-3)
```

**Bước 5. Huấn luyện và đánh giá.** Huấn luyện lớp mới, đo trên ảnh chưa dùng để học. Có thể lật và đổi sáng nhẹ cho ảnh huấn luyện. Đừng đổi màu quá mạnh, vì màu lông có thể là dấu hiệu phân biệt hai con mèo.

**Bước 6. Khi có thêm ảnh.** Mở đóng băng vài lớp cuối và huấn luyện tiếp với learning rate nhỏ, để không phá hỏng trọng số tốt. Nếu một ngày nào đó có tập ảnh rất lớn, huấn luyện lại toàn bộ mạng từ trọng số đã tải.

## 8. Thực hành

**Đề bài:** Giả sử bạn làm bộ phân loại biển báo với 4 nhãn: rẽ trái, rẽ phải, dừng, và khác. Bạn có ít ảnh, chụp ở nhiều thời điểm trong ngày. Bạn dùng một mạng đã huấn luyện trên ImageNet, phần trích đặc trưng cho ra vector 512 chiều.

- [ ] Quyết định phần nào đóng băng, phần nào huấn luyện.
- [ ] Tính số tham số của lớp đầu ra mới, gồm cả bias.
- [ ] Chọn các phép tăng cường nên dùng và nên tránh, kèm lý do.
- [ ] Nêu cách làm thay đổi khi số ảnh tăng rất lớn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Dữ liệu ít nên đóng băng toàn bộ phần trích đặc trưng, chỉ huấn luyện lớp softmax mới có 4 đầu ra.
2. Tính tay: $512 \times 4 + 4 = 2052$ tham số.
3. Nên dùng: đổi độ sáng, độ tương phản (ảnh chụp nhiều thời điểm), xoay góc nhỏ, đổi tỷ lệ, cắt nhẹ. Nên tránh: lật ngang, vì biển rẽ trái sẽ thành rẽ phải mà nhãn vẫn giữ nguyên. Tránh đổi màu mạnh vì màu biển mang ý nghĩa. Tránh cắt quá nhỏ làm mất mũi tên.
4. Khi ảnh nhiều hơn, mở dần các lớp cuối. Khi ảnh rất lớn, huấn luyện lại toàn bộ mạng, dùng trọng số đã tải làm khởi tạo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đóng băng với xóa lớp** — lớp đóng băng vẫn tính toán khi lan truyền tiến, chỉ là trọng số không được cập nhật.
- **Nhầm phép tăng cường hợp lệ với phép làm đổi nhãn** — hãy tự hỏi một người nhìn ảnh đã biến đổi có còn gán đúng nhãn cũ không.
- **Nhầm tăng cường dữ liệu với thu thập dữ liệu mới** — các biến thể vẫn mang thông tin của ảnh gốc, không thay được ảnh về tình huống chưa từng có.
- **Nhầm điểm benchmark với chất lượng sản phẩm** — ensembling và multi-crop tăng điểm nhưng làm tốn bộ nhớ hoặc tăng thời gian suy luận.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi câu vài dòng:

1. Vì sao trọng số học từ ImageNet lại giúp được bài toán nhận diện mèo của bạn?
2. Lượng dữ liệu quyết định số lớp đóng băng như thế nào?
3. Cho một phép tăng cường đúng với bài toán này nhưng sai với bài toán khác.
4. Vì sao khi ít dữ liệu, người ta phải thiết kế thủ công nhiều hơn?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử bạn có rất ít ảnh để phân loại 3 loại trái cây và tải về một CNN đã huấn luyện trên ImageNet. Bước khởi đầu hợp lý nhất là gì?

A. Giữ nguyên softmax 1000 đầu ra và huấn luyện lại toàn bộ mạng  
B. Thay softmax bằng lớp 3 đầu ra, chỉ huấn luyện lớp mới này  
C. Đóng băng lớp đầu ra mới và chỉ huấn luyện các lớp tích chập đầu tiên  
D. Khởi tạo lại ngẫu nhiên mọi trọng số rồi huấn luyện từ đầu trên ảnh trái cây  

**Đáp án:** B. **Giải thích:** ít dữ liệu nên chỉ học ít tham số ở lớp đầu ra mới. A giữ đầu ra không khớp nhãn và học quá nhiều tham số. C đóng băng đúng phần cần học. D bỏ mất toàn bộ kiến thức đã có.

### Câu 2

Vì sao có thể tính trước và lưu đặc trưng của ảnh khi dùng học chuyển giao?

A. Vì lớp softmax mới không thay đổi trọng số trong suốt quá trình huấn luyện  
B. Vì đặc trưng của mọi ảnh trong cùng một lớp luôn giống hệt nhau  
C. Vì phần đóng băng là hàm cố định, cùng một ảnh cho cùng đầu ra  
D. Vì việc lưu đặc trưng làm mọi phép tăng cường ngẫu nhiên trở nên không cần thiết  

**Đáp án:** C. **Giải thích:** trọng số phần đóng băng không đổi nên đầu ra cho một ảnh cũng không đổi. A sai vì softmax mới chính là phần đang học. B sai vì mỗi ảnh có đặc trưng riêng. D sai vì lưu đặc trưng không thay được tăng cường.

### Câu 3

Với bài toán nào, lật ngang ảnh dễ gây hại nhất?

A. Đọc chữ số viết tay  
B. Phân biệt ảnh chó và ảnh mèo  
C. Nhận biết ảnh có bông hoa hay không  
D. Phân loại ảnh bãi biển và ảnh rừng cây  

**Đáp án:** A. **Giải thích:** chữ số bị lật thường không còn là chữ số đúng, nên nhãn không còn hợp lệ. Ở B, C, D, nội dung quyết định nhãn không đổi khi trái phải đảo nhau.

### Câu 4

Những kỹ thuật nào thường giúp tăng điểm benchmark nhưng ít dùng trong sản phẩm vì tốn tài nguyên hoặc làm chậm suy luận? (chọn nhiều)

A. Ensembling nhiều mạng được huấn luyện độc lập  
B. Thay lớp đầu ra cho khớp số nhãn của bài toán  
C. Multi-crop ảnh đầu vào tại thời điểm kiểm tra  
D. Đóng băng các lớp đầu của mô hình đã huấn luyện trước  

**Đáp án:** A, C. **Giải thích:** cả hai đều phải chạy suy luận nhiều lần cho một ảnh, riêng ensembling còn phải giữ nhiều mạng. B là bước bắt buộc khi đổi nhãn. D phục vụ việc huấn luyện, không làm suy luận chậm thêm.

### Câu 5

Đúng hay sai: Phát hiện đối tượng thường có nhiều dữ liệu gán nhãn hơn nhận dạng ảnh, vì mỗi ảnh có thể chứa nhiều hộp giới hạn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** vẽ hộp giới hạn tốn công và tốn chi phí hơn gắn một nhãn cho cả ảnh, nên dữ liệu cho phát hiện đối tượng thường ít hơn.

### Câu 6

Muốn một ảnh ngả sang màu vàng so với ban đầu, phép dịch kênh màu nào phù hợp?

A. Giảm R, tăng G và tăng B  
B. Tăng R, giảm G và tăng B  
C. Giảm R, giảm G và tăng B  
D. Tăng R, tăng G và giảm B  

**Đáp án:** D. **Giải thích:** màu vàng là trộn của đỏ và xanh lá. A cho xu hướng xanh lơ, B cho xu hướng tím, C cho xu hướng xanh dương.

### Câu 7

Phần trích đặc trưng đã đóng băng cho ra vector 1024 chiều. Bạn thêm một lớp softmax mới có 5 đầu ra, có bias. Số tham số cần huấn luyện là bao nhiêu?

A. 5120  
B. 5125  
C. 6144  
D. 1029  

**Đáp án:** B. **Giải thích:** $1024 \times 5 + 5 = 5125$. A quên 5 bias. C cộng nhầm kích thước đầu ra thành 6. D chỉ cộng hai kích thước thay vì nhân.

### Câu 8

Câu hỏi tự luận: Trong đường ống huấn luyện có tăng cường dữ liệu, vì sao nên để việc biến đổi ảnh và việc huấn luyện chạy song song?

**Đáp án:** Luồng CPU đọc ảnh từ ổ cứng, cắt, lật, đổi màu và chuẩn bị sẵn mini-batch trong khi GPU hoặc CPU khác đang huấn luyện trên mini-batch trước đó, nhờ vậy phần huấn luyện ít phải chờ dữ liệu.

## 12. Tóm tắt kiến thức

- Tái tạo mô hình từ bài báo rất khó, nên hãy bắt đầu từ mã nguồn mở và kiểm tra giấy phép.
- Học chuyển giao dùng trọng số đã huấn luyện trên tập lớn như ImageNet, MS COCO, Pascal VOC.
- Dữ liệu ít thì chỉ học lớp đầu ra; nhiều hơn thì mở thêm lớp cuối; rất lớn thì huấn luyện toàn mạng.
- Tăng cường dữ liệu gồm biến đổi hình học và màu sắc, với điều kiện không làm đổi nhãn.
- Ít dữ liệu thì cần nhiều thiết kế thủ công; phát hiện đối tượng thường thiếu dữ liệu hơn nhận dạng ảnh.
- Ensembling và multi-crop hợp với benchmark hơn là sản phẩm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: bài báo "ImageNet Classification with Deep Convolutional Neural Networks"; bài báo "How transferable are features in deep neural networks?"; tài liệu về transfer learning và torchvision transforms của PyTorch.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Kiến trúc CNN](./06-on-tap-kien-truc-cnn.md). Bài ôn giúp bạn nối các kiến trúc đã học với cách dùng chúng trong thực tế trước khi chuyển sang phát hiện đối tượng.
