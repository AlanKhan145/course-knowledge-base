---
id: "ibm-cv--27"
title: "SSD, YOLO và Faster R-CNN"
description: "Giải thích và so sánh detector một giai đoạn với hai giai đoạn, đồng thời vận dụng Faster R-CNN có sẵn để nhận diện đối tượng."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phat-hien-doi-tuong", "ssd", "yolo", "faster-r-cnn"]
objectives:
  - "Giải thích khác nhau giữa detector một giai đoạn và hai giai đoạn."
  - "Mô tả vai trò của anchor box, IoU và non-maximum suppression."
  - "So sánh SSD, YOLO và Faster R-CNN theo luồng xử lý và đánh đổi tốc độ, độ chính xác."
  - "Vận dụng mô hình Faster R-CNN huấn luyện sẵn của torchvision để suy luận trên ảnh."
prerequisites:
  - "Haar Cascade và phát hiện đối tượng bằng CNN"
assessment: true
---

# SSD, YOLO và Faster R-CNN
> [!SUMMARY] Tóm tắt nhanh
> Bài học phân biệt cách detector đề xuất vùng ảnh với cách detector dự đoán trực tiếp trên toàn ảnh. Hiểu các bước này giúp chọn mô hình phù hợp và đọc kết quả phát hiện một cách có căn cứ.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Phân loại ảnh trả lời ảnh có lớp gì; phát hiện đối tượng còn phải chỉ ra vị trí từng đối tượng bằng hộp giới hạn. Bài trước đã giới thiệu Haar Cascade và CNN với đầu ra lớp cùng tọa độ hộp. Ở đây, ta đi từ ý tưởng đó đến ba kiến trúc tiêu biểu: SSD, YOLO và Faster R-CNN. Chúng khác nhau chủ yếu ở cách tìm vùng ứng viên và kết hợp dự đoán lớp với hộp, tạo ra đánh đổi giữa tốc độ và độ chính xác.

## 2. Mục tiêu học tập

- [ ] Giải thích khác nhau giữa detector một giai đoạn và hai giai đoạn.
- [ ] Mô tả vai trò của anchor box, IoU và non-maximum suppression.
- [ ] So sánh SSD, YOLO và Faster R-CNN theo luồng xử lý và đánh đổi tốc độ, độ chính xác.
- [ ] Vận dụng Faster R-CNN huấn luyện sẵn của torchvision để suy luận trên ảnh.

## 3. Kiến thức cần chuẩn bị

Đọc [Haar Cascade và phát hiện đối tượng bằng CNN](./02-haar-cascade-va-phat-hien-doi-tuong-bang-cnn.md) để ôn khái niệm lớp, bounding box, điểm tin cậy và việc CNN có thể dự đoán cả lớp lẫn vị trí. Một dự đoán thường gồm lớp, hộp và điểm số từ 0 đến 1; ngưỡng điểm có thể loại dự đoán quá yếu.

## 4. Thử đoán trước

1. Vì sao tạo vùng đề xuất trước khi phân loại có thể làm mô hình chậm hơn?
2. Nếu hai hộp gần như chồng lên nhau và cùng chỉ một con chó, ta có cần giữ cả hai không?
3. Một detector nhanh hơn có nhất thiết chính xác hơn trong mọi tình huống không?

## 5. Kiến thức cốt lõi

### 5.1. Hai giai đoạn và một giai đoạn

**Object detection** (phát hiện đối tượng) tìm nhiều đối tượng trong ảnh, mỗi đối tượng có lớp và bounding box. Detector **hai giai đoạn** trước tiên tìm các vùng có khả năng chứa vật thể, sau đó phân loại và tinh chỉnh hộp ở các vùng ấy. R-CNN, Fast R-CNN và Faster R-CNN thuộc họ này. Detector **một giai đoạn** dự đoán lớp và hộp trực tiếp trên các vị trí của đặc trưng ảnh; SSD và YOLO là các ví dụ tiêu biểu.

Tên “một” hay “hai” mô tả cấu trúc suy luận, không phải số lần huấn luyện. Detector hai giai đoạn thường dành tính toán tập trung vào các vùng ứng viên, nhờ vậy có thể đạt độ chính xác cao nhưng thường chậm hơn. Detector một giai đoạn gom dự đoán vào một luồng trực tiếp, thường phù hợp khi cần tốc độ.

| Họ mô hình | Luồng chính | Điểm mạnh thường gặp | Đánh đổi thường gặp |
|---|---|---|---|
| Hai giai đoạn: R-CNN, Fast R-CNN, Faster R-CNN | Tạo vùng đề xuất, rồi phân loại và chỉnh hộp | Độ chính xác cao | Nhiều bước xử lý, thường chậm hơn |
| Một giai đoạn: SSD, YOLO | Dự đoán lớp và hộp trực tiếp | Tốc độ tốt | Có thể kém chính xác hơn tùy dữ liệu, phiên bản và cấu hình |

### 5.2. Họ R-CNN và region proposal network

**Region proposal** (vùng đề xuất) là vùng ảnh được chọn vì có khả năng chứa đối tượng. R-CNN xử lý từng vùng đề xuất qua mạng CNN, nên có nhiều phép tính lặp lại. Fast R-CNN dùng chung đặc trưng CNN của ảnh cho nhiều vùng, giảm lặp. Faster R-CNN đưa **region proposal network (RPN)** (mạng đề xuất vùng) vào mô hình để sinh ứng viên từ đặc trưng ảnh, thay vì phụ thuộc vào một thuật toán đề xuất bên ngoài. Sau đó mô hình phân loại ứng viên và tinh chỉnh hộp.

### 5.3. Anchor box, IoU và lọc hộp

**Anchor box** (hộp neo) là các hộp tham chiếu với kích thước và tỷ lệ hình dạng định trước, đặt tại các vị trí trên bản đồ đặc trưng. Mô hình dự đoán độ lệch so với hộp neo và điểm lớp. Nhiều kích thước, tỷ lệ giúp mô hình có lựa chọn ban đầu cho vật thể dài, dẹt hoặc gần vuông; đổi lại, cấu hình và việc gán hộp thật cho neo cần được xử lý.

**Intersection over Union (IoU)** (tỷ lệ giao trên hợp) đo mức chồng lấp giữa hai hộp: diện tích phần giao chia cho diện tích phần hợp. IoU bằng 0 nghĩa là hai hộp không giao nhau; IoU bằng 1 nghĩa là chúng trùng khít. IoU có thể dùng để xác định anchor nào khớp với hộp thật khi huấn luyện, hoặc để so sánh hộp dự đoán với hộp chuẩn khi đánh giá.

**Non-maximum suppression (NMS)** (loại bỏ phi cực đại) giảm các dự đoán trùng lặp: xếp hộp theo điểm tin cậy, giữ hộp điểm cao nhất, rồi loại các hộp cùng lớp có IoU với nó vượt ngưỡng; lặp lại với hộp còn lại. NMS không sửa hộp, cũng không đảm bảo hộp được giữ là đúng. Nó chỉ xử lý sự dư thừa dự đoán.

### 5.4. SSD và YOLO

**Single Shot Detector (SSD)** dự đoán lớp và hộp tại nhiều mức hoặc vị trí của bản đồ đặc trưng trong một lượt. Nhiều độ phân giải đặc trưng giúp mô hình xử lý vật thể có kích thước khác nhau. **You Only Look Once (YOLO)** cũng là detector một giai đoạn: ảnh được xử lý trực tiếp để dự đoán các hộp và lớp, sau đó thường lọc điểm yếu và áp dụng NMS. “Một lượt” không có nghĩa là mô hình chỉ tạo đúng một hộp.

### 5.5. Hàm mất mát và đánh giá

Trong huấn luyện, phần phân loại đo sai khác giữa lớp dự đoán và nhãn thật; phần hồi quy hộp đo sai khác tọa độ. Một cách mô tả tổng quát là $L = L_{cls} + L_{box}$, trong đó các kiến trúc có thể dùng dạng hàm mất mát và trọng số khác nhau. L2 loss là một lựa chọn đo sai số tọa độ; cross-entropy thường dùng cho phân loại. Không nên hiểu rằng mọi detector hiện đại đều dùng đúng cùng một công thức.

**Mean Average Precision (mAP)** (độ chính xác trung bình tổng hợp) là chỉ số đánh giá phát hiện qua nhiều lớp. Precision và recall được tổng hợp thành average precision cho từng lớp theo quy tắc đánh giá đã chọn, rồi lấy trung bình. Kết quả phụ thuộc ngưỡng IoU, tập lớp và cách tính; vì vậy khi so sánh cần biết giao thức đánh giá, không chỉ nhìn một con số mAP.

```mermaid
flowchart LR
 A["Ảnh đầu vào"] --> B["Đặc trưng CNN"]
 B --> C["Một giai đoạn: dự đoán lớp và hộp"]
 B --> D["Hai giai đoạn: RPN tạo vùng đề xuất"]
 D --> E["Phân loại và tinh chỉnh hộp"]
 C --> F["Lọc điểm và NMS"]
 E --> F
```

## 6. Giải thích chi tiết

Sự khác nhau bắt đầu từ cách dùng tính toán. Với hai giai đoạn, RPN chọn các vùng đáng quan tâm rồi phần sau xem xét chúng kỹ hơn. Điều này hữu ích khi cần hộp chính xác hoặc vật thể xuất hiện trong bối cảnh phức tạp. Tuy nhiên, việc tạo và xử lý ứng viên làm luồng phức tạp hơn. Một giai đoạn không chờ một danh sách vùng riêng; mô hình dự đoán trên lưới đặc trưng, thuận tiện cho suy luận nhanh. Tốc độ và độ chính xác thực tế còn phụ thuộc kích thước ảnh, phần cứng, dữ liệu, phiên bản và cách đo.

IoU giúp diễn đạt “hai hộp giống nhau đến đâu” một cách định lượng. Giả sử hộp A có diện tích 20, hộp B có diện tích 20, phần giao là 10. Phần hợp là $20 + 20 - 10 = 30$, nên IoU bằng $10/30 = 1/3$ (tính tay). Đây là cách tính minh họa, không phải điểm đo của mô hình.

> [!TIP] Đọc hộp dự đoán
> Hãy xem lớp, điểm tin cậy và vị trí cùng nhau. Điểm cao chỉ thể hiện mô hình tự tin theo đầu ra của nó, không chứng minh dự đoán đúng.

Ngưỡng NMS tạo ra một đánh đổi: ngưỡng IoU thấp loại nhiều hộp chồng lấp, nhưng có thể bỏ hai vật thể gần nhau; ngưỡng cao giữ nhiều hộp hơn, kể cả hộp trùng. Các cài đặt thường áp dụng NMS theo lớp để hộp của hai lớp khác nhau không triệt tiêu nhau.

> [!WARNING] Đừng nhầm chỉ số
> mAP không phải phần trăm dự đoán đúng của một ảnh. So sánh mAP có ý nghĩa khi cách tính, lớp và ngưỡng IoU tương thích.

Các mô hình huấn luyện sẵn giúp thử nghiệm nhanh, nhưng nhãn lớp và miền dữ liệu của chúng bị giới hạn bởi dữ liệu huấn luyện. Nếu cần phát hiện biển báo cụ thể, chẳng hạn, có thể cần dữ liệu có nhãn phù hợp và tinh chỉnh mô hình; không nên mặc định mô hình tổng quát nhận ra đúng mọi loại biển báo.

## 7. Ví dụ minh họa

Giả sử một ảnh đường phố có một xe đạp và một người đi bộ. Ta chọn Faster R-CNN có sẵn của torchvision để xem các hộp dự đoán.

```python
from PIL import Image
import torch
from torchvision.models.detection import (
    fasterrcnn_resnet50_fpn,
    FasterRCNN_ResNet50_FPN_Weights,
)

weights = FasterRCNN_ResNet50_FPN_Weights.DEFAULT
model = fasterrcnn_resnet50_fpn(weights=weights)
model.eval()
image = Image.open("duong-pho.jpg").convert("RGB")
transform = weights.transforms()
image_tensor = transform(image)

with torch.inference_mode():
    prediction = model([image_tensor])[0]

labels = weights.meta["categories"]
for box, label_id, score in zip(
    prediction["boxes"], prediction["labels"], prediction["scores"]
):
    if score >= 0.5:
        print(labels[label_id], box.tolist(), float(score))
```

1. Trọng số và phép biến đổi lấy từ cấu hình của weights, để tiền xử lý khớp với mô hình.
2. `eval()` chuyển mô hình sang chế độ suy luận; `inference_mode()` tránh tính gradient không cần thiết.
3. Mô hình nhận danh sách tensor ảnh và trả ra hộp, mã lớp, điểm cho từng ảnh. Hộp thường ở dạng $[x_{min}, y_{min}, x_{max}, y_{max}]$ theo pixel ảnh.
4. Ngưỡng `0.5` ở đây là lựa chọn minh họa để lọc điểm; không phải ngưỡng tối ưu phổ quát. Có thể đổi ngưỡng theo mục tiêu và dữ liệu.

## 8. Thực hành

Một ảnh có hai hộp dự đoán cùng lớp. Hộp A có điểm 0.91, hộp B có điểm 0.72, IoU giữa chúng là 0.8. Với ngưỡng NMS IoU là 0.6, hãy xác định hộp nào được giữ. Sau đó ghi một tình huống mà hai hộp chồng lấp cao có thể đại diện cho hai vật thể khác nhau.

- [ ] So sánh IoU đã cho với ngưỡng NMS.
- [ ] Nêu hộp giữ lại và lý do dựa trên điểm tin cậy.
- [ ] Giải thích vì sao NMS có thể bỏ nhầm một trong hai vật thể gần nhau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

IoU 0.8 vượt ngưỡng 0.6. NMS giữ A vì điểm 0.91 cao hơn rồi loại B do B cùng lớp và chồng lấp quá ngưỡng. Nếu hai người đi cạnh nhau, hai hộp có thể chồng lấp đáng kể nhưng vẫn là hai đối tượng thật; khi đó NMS mạnh có thể loại nhầm một hộp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm classification với object detection** — phân loại ảnh chỉ cần lớp; phát hiện cần lớp và hộp cho từng đối tượng.
- **Nhầm một giai đoạn với một hộp** — detector một giai đoạn vẫn có thể tạo nhiều hộp ở nhiều vị trí.
- **Nhầm IoU với độ tin cậy** — IoU so sánh hai hộp; confidence là điểm mô hình gán cho dự đoán.
- **Nhầm NMS với đánh giá mAP** — NMS lọc hộp trùng trong suy luận; mAP đánh giá chất lượng phát hiện trên tập dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi của dự đoán trong Faster R-CNN từ ảnh đến hộp đầu ra.
2. Vì sao RPN giúp Faster R-CNN đề xuất vùng ngay trong mạng?
3. Nêu điểm mạnh và đánh đổi của SSD hoặc YOLO so với detector hai giai đoạn.
4. Giải thích bằng lời IoU, NMS và mAP khác nhau ở mục đích nào.

## 11. Câu hỏi ôn tập

### Câu 1

Điểm khác biệt cốt lõi giữa detector hai giai đoạn và một giai đoạn là gì?

A. Hai giai đoạn tạo vùng đề xuất rồi phân loại, còn một giai đoạn dự đoán trực tiếp trên đặc trưng ảnh.  
B. Hai giai đoạn chỉ dự đoán hộp, còn một giai đoạn chỉ dự đoán lớp.  
C. Một giai đoạn không thể tạo nhiều hộp trong cùng một ảnh.  
D. Hai giai đoạn không cần dữ liệu có nhãn hộp.  

**Đáp án:** A. **Giải thích:** Detector hai giai đoạn tách đề xuất vùng và xử lý vùng; detector một giai đoạn dự đoán lớp cùng hộp trong luồng trực tiếp.

### Câu 2

Thành phần nào giúp Faster R-CNN sinh vùng đề xuất bên trong mạng?

A. Softmax  
B. RPN  
C. NMS  
D. mAP  

**Đáp án:** B. **Giải thích:** Region proposal network tạo các ứng viên vùng từ đặc trưng ảnh. NMS lọc hộp, còn mAP đánh giá mô hình.

### Câu 3

IoU giữa hai hộp dùng để đo điều gì?

A. Tỷ lệ ảnh được phân loại đúng trên toàn tập.  
B. Điểm tin cậy trung bình của các lớp.  
C. Tỷ lệ diện tích giao trên diện tích hợp của hai hộp.  
D. Số vùng đề xuất sinh ra trong mỗi ảnh.  

**Đáp án:** C. **Giải thích:** IoU là diện tích giao chia diện tích hợp, đo mức chồng lấp giữa hai hộp.

### Câu 4

Phát biểu nào đúng về NMS? (chọn nhiều)

A. NMS thường ưu tiên hộp có điểm tin cậy cao hơn.  
B. NMS thay thế việc huấn luyện mô hình với hộp thật.  
C. NMS có thể loại một hộp nếu nó chồng lấp quá mức với hộp cùng lớp đã giữ.  
D. NMS tính mAP trên toàn bộ tập kiểm tra.  

**Đáp án:** A, C. **Giải thích:** NMS sắp xếp và loại hộp dư thừa dựa trên điểm và IoU. Nó không huấn luyện mô hình và không tính mAP.

### Câu 5

Đúng hay sai: SSD và YOLO là các detector một giai đoạn, còn Faster R-CNN thuộc họ hai giai đoạn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** SSD và YOLO dự đoán trực tiếp lớp cùng hộp; Faster R-CNN có bước tạo vùng đề xuất trước khi phân loại và tinh chỉnh.

### Câu 6

Trong pipeline Faster R-CNN, vai trò chính của anchor box là gì?

A. Lưu tên lớp trong tập dữ liệu để tra cứu sau suy luận.  
B. Tạo các hộp tham chiếu để mô hình dự đoán độ lệch và điểm.  
C. Đo tốc độ xử lý ảnh trên GPU.  
D. Thay thế hoàn toàn bước lọc hộp trùng lặp.  

**Đáp án:** B. **Giải thích:** Anchor box cung cấp các hộp tham chiếu với hình dạng khác nhau; mô hình học cách điều chỉnh chúng.

### Câu 7

Vì sao hai mô hình cần được so sánh mAP theo cùng giao thức đánh giá?

**Đáp án:** Vì mAP phụ thuộc vào cách tổng hợp precision và recall, ngưỡng IoU cùng tập lớp. Dùng giao thức khác nhau có thể khiến hai con số không còn so sánh trực tiếp được.

## 12. Tóm tắt kiến thức

- Detector hai giai đoạn tạo vùng đề xuất rồi phân loại và tinh chỉnh hộp; RPN giúp Faster R-CNN tạo vùng bên trong mạng.
- SSD và YOLO dự đoán lớp cùng hộp trực tiếp trong họ một giai đoạn, thường có luồng suy luận nhanh.
- Anchor box là hộp tham chiếu; IoU đo độ chồng lấp; NMS loại bớt dự đoán trùng.
- Huấn luyện cần xử lý cả phân loại lớp và hồi quy hộp; mAP đánh giá chất lượng phát hiện theo quy tắc đã định.
- Mô hình huấn luyện sẵn tiện để thử, nhưng cần kiểm tra lớp và miền dữ liệu có phù hợp nhiệm vụ hay không.

## 13. Tài liệu tham khảo

- Introduction to Computer Vision and Image Processing (IBM), Coursera
- Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks
- SSD: Single Shot MultiBox Detector
- You Only Look Once: Unified, Real-Time Object Detection

## 14. Bài học tiếp theo

Tiếp tục với [Dự án cuối: nhận diện biển báo giao thông bằng học chuyển tiếp](./04-du-an-cuoi-nhan-dien-bien-bao-giao-thong-bang-hoc.md) để áp dụng mô hình đã học vào một bài toán nhận diện cụ thể.
