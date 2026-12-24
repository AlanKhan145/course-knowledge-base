---
id: "sam--03"
title: "Ôn tập: SAM: phân đoạn theo gợi ý"
description: "Sau bài này, người học hệ thống lại được kiến trúc, dữ liệu và cách dùng SAM, rồi tự kiểm tra bằng bộ câu hỏi có giải thích."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["segment-anything", "sam", "promptable-segmentation", "foundation-model", "on-tap"]
objectives:
  - "Giải thích vai trò của Image Encoder, Prompt Encoder và Mask Decoder trong SAM"
  - "So sánh chế độ tạo mask tự động với chế độ phân đoạn theo điểm hoặc hộp"
  - "Liệt kê ba giai đoạn của Data Engine dùng để xây dựng bộ dữ liệu SA-1B"
  - "Vận dụng định dạng hộp, nhãn điểm và chỉ số IoU để xử lý tình huống cụ thể"
prerequisites:
  - "Bài trước: Dùng SAM: tạo mask tự động, theo điểm và theo hộp"
assessment: true
---

# Ôn tập: SAM: phân đoạn theo gợi ý

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại các ý chính về SAM: mô hình làm được gì, hoạt động ra sao và gọi bằng code thế nào. Nắm chắc phần này giúp bạn dùng đúng công cụ và có nền để học tiếp SAM 2 trên video.

## 1. Tổng quan

Module này xoay quanh **Segment Anything Model (SAM)**, mô hình phân đoạn ảnh do Meta AI phát hành năm 2023. Bạn đã học hai mảng:

- **Ý tưởng:** SAM là một mô hình nền tảng, nhận gợi ý của người dùng và trả về mặt nạ cho vùng tương ứng.
- **Thực hành:** tạo mask tự động cho cả ảnh, hoặc phân đoạn một đối tượng theo điểm và theo hộp, rồi chọn kết quả phù hợp.

Bài ôn giúp bạn nối hai mảng đó lại. Bạn sẽ xem bản đồ kiến thức, bảng thuật ngữ, ba câu giải mẫu, các lỗi dễ mắc và bộ câu hỏi tự kiểm tra. Nên tự trả lời trước khi xem đáp án.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của ba thành phần trong kiến trúc SAM.
- [ ] So sánh được `SamAutomaticMaskGenerator` với `SamPredictor`.
- [ ] Liệt kê được ba giai đoạn thu thập dữ liệu của Data Engine.
- [ ] Vận dụng được định dạng hộp, nhãn điểm và IoU vào tình huống thực tế.

## 3. Kiến thức cần chuẩn bị

- [SAM là gì: mô hình nền tảng cho phân đoạn](./01-sam-la-gi-mo-hinh-nen-tang-cho-phan-doan.md): khái niệm, kiến trúc, dữ liệu.
- [Dùng SAM: tạo mask tự động, theo điểm và theo hộp](./02-dung-sam-tao-mask-tu-dong-theo-diem-va-theo-hop.md): cài đặt, các chế độ chạy, xử lý kết quả. Đây cũng là bài ngay trước bài này.

Bạn cũng cần biết Python cơ bản và cách một ảnh được biểu diễn thành mảng số.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    D["Data Engine và SA-1B"] --> S["SAM mô hình nền tảng"]
    I["Ảnh đầu vào"] --> E["Image Encoder"]
    P["Gợi ý điểm, hộp, mask"] --> PE["Prompt Encoder"]
    E --> M["Mask Decoder"]
    PE --> M
    S --> M
    M --> O["Nhiều mask kèm điểm tin cậy"]
    O --> H["Hậu xử lý và gán nhãn"]
```

Dữ liệu quy mô lớn là thứ giúp SAM phân đoạn được cả những ảnh chưa từng thấy. Khi chạy, ảnh đi qua Image Encoder, còn gợi ý đi qua Prompt Encoder. Mask Decoder ghép hai luồng này để sinh mask. Vì một gợi ý có thể mơ hồ, mô hình trả về nhiều phương án kèm điểm. Bạn chọn, chỉnh và dùng chúng cho các bước sau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Segmentation** (phân đoạn ảnh) | Chia ảnh thành các vùng, mỗi vùng ứng với một đối tượng, một phần đối tượng hoặc nền | Tách con mèo khỏi ghế sofa |
| **Segmentation mask** (mặt nạ phân đoạn) | Mảng cùng kích thước ảnh, đánh dấu pixel nào thuộc vùng được chọn | Pixel thuộc mèo là `True` |
| **Bounding box** (hộp giới hạn) | Hình chữ nhật bao quanh một vùng | Khung quanh chiếc xe |
| **Prompt** (gợi ý) | Thông tin đầu vào chỉ cho mô hình cần phân đoạn chỗ nào | Một cú click lên khuôn mặt |
| **Promptable segmentation** (phân đoạn theo gợi ý) | Nhiệm vụ trả về mask hợp lệ cho một gợi ý bất kỳ | Đưa hộp vào, nhận mask |
| **Foundation model** (mô hình nền tảng) | Mô hình huấn luyện trên dữ liệu rất lớn, thích ứng được cho nhiều tác vụ | BERT, CLIP, GPT-4, SAM |
| **Zero-shot** (không cần huấn luyện thêm) | Áp dụng cho loại ảnh hoặc tác vụ mới mà không huấn luyện riêng | Thử phát hiện cạnh bằng SAM |
| **Image Encoder** (bộ mã hóa ảnh) | Biến ảnh thành embedding; là phần nặng tính toán nhất | Chạy một lần khi gọi `set_image` |
| **Embedding** (vectơ nhúng) | Biểu diễn bằng số, giữ các đặc trưng của đầu vào | Đặc trưng của cả bức ảnh |
| **Prompt Encoder** (bộ mã hóa gợi ý) | Biến điểm, hộp hoặc mask thành embedding | Mã hóa tọa độ điểm click |
| **Mask Decoder** (bộ giải mã mask) | Kết hợp embedding ảnh và gợi ý để dự đoán mask | Sinh mask cho điểm vừa click |
| **Ambiguity** (tính mơ hồ) | Một gợi ý có thể ứng với nhiều vùng hợp lý | Click vào áo: cái áo hay cả người |
| **Confidence score** (điểm tin cậy) | Điểm mô hình tự ước lượng chất lượng mask; trong SAM là IoU dự đoán | Chọn mask có `scores` cao nhất |
| **Logits** (đầu ra thô) | Giá trị mask độ phân giải thấp, trước khi cắt ngưỡng | Đưa lại vào `mask_input` để tinh chỉnh |
| **IoU** (tỉ lệ giao trên hợp) | $\text{IoU} = \frac{\vert A \cap B \vert}{\vert A \cup B \vert}$ | Hai mask trùng khít có IoU bằng 1 |
| **Automated mask generation** (tạo mask tự động) | Rải lưới điểm trên ảnh để phân đoạn mọi thứ, không cần người chỉ | `SamAutomaticMaskGenerator` |
| **SamPredictor** (bộ dự đoán theo gợi ý) | Lớp dùng để phân đoạn theo điểm, hộp hoặc mask đầu vào | Gọi `.predict()` với một hộp |
| **Post-processing** (hậu xử lý) | Lọc, chọn hoặc làm sạch mask sau khi mô hình trả về | Bỏ các mask có diện tích quá nhỏ |
| **Two-stage segmentation** (phân đoạn hai giai đoạn) | Mô hình phát hiện tìm hộp trước, SAM tạo mask từ hộp sau | Tìm khối u trên ảnh MRI rồi tách viền |
| **Annotation** (chú thích, gán nhãn) | Thông tin được gắn vào dữ liệu để huấn luyện hoặc đánh giá | Gán nhãn nhanh trong công cụ của Roboflow |
| **Data Engine** (cỗ máy dữ liệu) | Vòng lặp dùng mô hình hỗ trợ gán nhãn, rồi dùng nhãn mới cải thiện mô hình | Ba giai đoạn thu thập của Meta |
| **SA-1B** (bộ dữ liệu của SAM) | Bộ dữ liệu khoảng 11 triệu ảnh và 1,1 tỷ mask, được Meta công bố | Dùng để huấn luyện SAM |

Ba giai đoạn của Data Engine, với số liệu theo tài liệu khóa học:

| Giai đoạn | Cách làm | Kết quả |
|---|---|---|
| Hỗ trợ thủ công | Người gán nhãn làm việc cùng một mô hình ban đầu | 4 triệu mask từ 120.000 ảnh |
| Bán tự động | Người gán nhãn bổ sung đối tượng còn thiếu trên ảnh đã có mask | Thêm 5,9 triệu mask; trung bình mỗi ảnh tăng từ 44 lên 72 mask |
| Tự động hoàn toàn | SAM được nhắc bằng lưới $32 \times 32$ điểm | 1,1 tỷ mask trên 11 triệu ảnh độ phân giải cao |

Cũng theo tài liệu khóa học, SA-1B có số ảnh gấp 6 lần và số mask gấp 400 lần so với các bộ dữ liệu phân đoạn trước đó.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu liệt kê văn bản là một loại gợi ý của SAM. Bài báo SAM chỉ thử nghiệm gợi ý văn bản ở mức minh chứng ý tưởng. Gói `segment_anything` được công bố nhận điểm, hộp và mask, không nhận trực tiếp văn bản.

## 6. Ví dụ minh họa

### Giải mẫu câu 5: đổi định dạng hộp

Đề cho `bbox` bằng `[120, 80, 200, 150]` lấy từ chế độ tự động, và hỏi hộp tương ứng cho `SamPredictor`.

1. Xác định định dạng đầu vào. `bbox` của chế độ tự động là `[x, y, rộng, cao]`.
2. Xác định định dạng cần có. `predict` nhận `[x_min, y_min, x_max, y_max]`.
3. Tính tay: $x_{max} = 120 + 200 = 320$, $y_{max} = 80 + 150 = 230$.
4. Kết quả là `[120, 80, 320, 230]`.

Phương án giữ nguyên bốn số là bẫy phổ biến nhất: mô hình sẽ hiểu góc dưới phải là $(200, 150)$, tức một hộp nhỏ hơn hẳn. Phương án trừ tọa độ làm sai chiều phép tính. Phương án đổi chỗ rộng và cao cho ra một hộp lệch hình dạng.

### Giải mẫu câu 9: tính IoU

Mask dự đoán có 600 pixel, mask chuẩn có 500 pixel, phần chung có 400 pixel.

1. Tính phần hợp, nhớ trừ phần chung để không đếm hai lần: $600 + 500 - 400 = 700$.
2. Lấy phần giao chia phần hợp: $400 / 700 \approx 0{,}57$ (tính tay).

Giá trị 0,80 là phần giao chia cho mask chuẩn. Giá trị 0,67 là phần giao chia cho mask dự đoán. Giá trị 0,36 đến từ việc quên trừ phần chung, lấy 400 chia cho 1100.

### Giải mẫu câu 7: gợi ý mơ hồ

Người dùng click lên áo nhưng muốn lấy cả người.

1. Nhận ra nguyên nhân: một điểm không nói rõ cấp độ cần lấy (áo, nửa thân hay toàn thân).
2. Bổ sung thông tin: thêm điểm tiền cảnh lên quần và mặt, hoặc vẽ hộp quanh cả người.
3. Chạy lại `predict` trên cùng embedding ảnh, rồi xem các mask trả về.

Đổi sang điểm nền trên quần sẽ loại chính phần bạn muốn giữ. Huấn luyện lại mô hình là quá tốn kém cho một việc mà thêm gợi ý đã giải quyết được. Chỉ lấy mask đầu tiên thì không có gì bảo đảm đó là mask đúng ý.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Phân biệt |
|---|---|
| Phân đoạn và phân loại | SAM cho biết pixel nào thuộc một vùng, không cho biết vùng đó tên gì |
| `SamAutomaticMaskGenerator` và `SamPredictor` | Một bên quét cả ảnh, một bên làm theo gợi ý bạn đưa |
| Hộp `XYWH` và hộp `XYXY` | `bbox` của chế độ tự động là `XYWH`; `box` đưa vào `predict` là `XYXY` |
| Nhãn điểm 1 và 0 | 1 là tiền cảnh cần lấy, 0 là nền cần loại |
| `scores` và IoU thật | `scores` là ước lượng của mô hình; IoU thật cần có mask chuẩn để so |
| `masks` và `logits` | `masks` là kết quả đã cắt ngưỡng; `logits` là giá trị thô, độ phân giải thấp |
| BGR và RGB | OpenCV đọc ảnh theo BGR, còn SAM mặc định chờ RGB |

Đoạn mã sau gom các điểm dễ sai vào một chỗ. Bạn cần tự chuẩn bị file ảnh và file trọng số.

```python
import cv2
import numpy as np
from segment_anything import sam_model_registry, SamPredictor

sam = sam_model_registry["vit_b"](checkpoint="sam_vit_b_01ec64.pth")
sam.to("cuda")  # dùng "cpu" nếu không có GPU, tốc độ sẽ chậm hơn
predictor = SamPredictor(sam)

image = cv2.imread("anh.jpg")
image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
predictor.set_image(image)  # Image Encoder chạy ở bước này

masks, scores, logits = predictor.predict(
    point_coords=np.array([[300, 200]]),
    point_labels=np.array([1]),
    multimask_output=True,
)
best = int(np.argmax(scores))
best_mask = masks[best]
```

> [!TIP] Mẹo nhớ
> Ảnh mã hóa một lần, gợi ý hỏi nhiều lần. Chỉ gọi lại `set_image` khi chuyển sang ảnh khác.

## 8. Câu hỏi ôn tập

### Câu 1

Khi SAM phân đoạn một bức ảnh đường phố, đầu ra của mô hình cho bạn biết điều gì?

A. Tên lớp của từng đối tượng, chẳng hạn xe, người hay cây  
B. Vùng pixel của các đối tượng hoặc bộ phận, không kèm tên lớp  
C. Quỹ đạo di chuyển của từng đối tượng theo thời gian  
D. Khoảng cách từ máy ảnh đến từng đối tượng trong ảnh  

**Đáp án:** B. **Giải thích:** SAM trả về các mask và không gán nhãn ngữ nghĩa. Muốn có tên lớp (A) cần thêm mô hình phân loại hoặc phát hiện. Quỹ đạo (C) thuộc bài toán theo dõi trên video. Khoảng cách (D) là bài toán ước lượng độ sâu.

### Câu 2

Trong kiến trúc SAM, thành phần nào nặng tính toán nhất và chỉ cần chạy một lần cho mỗi ảnh?

A. Mask Decoder, vì nó sinh ra mask cho từng gợi ý  
B. Prompt Encoder, vì nó xử lý mọi điểm và hộp của người dùng  
C. Image Encoder, vì nó biến cả bức ảnh thành embedding  
D. Bước cắt ngưỡng logits, vì nó duyệt qua từng pixel của mask  

**Đáp án:** C. **Giải thích:** Image Encoder là phần lớn nhất của mô hình và embedding của nó được dùng lại cho mọi gợi ý. Mask Decoder (A) và Prompt Encoder (B) nhẹ và chạy lại theo từng gợi ý. Cắt ngưỡng (D) chỉ là một phép so sánh đơn giản.

### Câu 3

Những loại đầu vào nào có thể đưa trực tiếp vào `SamPredictor` để làm gợi ý? (chọn nhiều)

A. Tọa độ điểm kèm nhãn tiền cảnh hoặc nền  
B. Hộp giới hạn theo dạng góc trên trái và góc dưới phải  
C. Một chuỗi văn bản mô tả tên đối tượng cần lấy  
D. Mask độ phân giải thấp từ lần dự đoán trước  

**Đáp án:** A, B, D. **Giải thích:** `predict` nhận `point_coords` cùng `point_labels`, `box` và `mask_input`. Gói `segment_anything` không có tham số nhận văn bản, nên C sai.

### Câu 4

Ở chế độ tự động, SAM được nhắc bằng một lưới điểm $32 \times 32$ trên ảnh. Lưới này có bao nhiêu điểm?

A. 64  
B. 96  
C. 3072  
D. 1024  

**Đáp án:** D. **Giải thích:** $32 \times 32 = 1024$. Số 64 là phép cộng $32 + 32$. Số 96 là $32 \times 3$. Số 3072 là $1024 \times 3$, tức nhầm số điểm với số mask khi mỗi điểm cho ba phương án trước khi lọc.

### Câu 5

`SamAutomaticMaskGenerator` trả về một mask có `bbox` bằng `[120, 80, 200, 150]`. Bạn muốn đưa hộp này vào `SamPredictor.predict`. Giá trị `box` đúng là gì?

A. `[120, 80, 320, 230]`  
B. `[120, 80, 200, 150]`  
C. `[80, 70, 200, 150]`  
D. `[120, 80, 270, 280]`  

**Đáp án:** A. **Giải thích:** `bbox` có dạng `[x, y, rộng, cao]`, còn `box` cần `[x_min, y_min, x_max, y_max]`, nên $x_{max} = 120 + 200 = 320$ và $y_{max} = 80 + 150 = 230$. B giữ nguyên định dạng cũ. C lấy hiệu các tọa độ. D cộng nhầm chiều cao vào $x$ và chiều rộng vào $y$.

### Câu 6

Đúng hay sai: Mỗi dictionary do `SamAutomaticMaskGenerator` trả về có sẵn tên lớp của đối tượng được phân đoạn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dictionary chứa thông tin hình học và chất lượng như `segmentation`, `area`, `bbox`, `predicted_iou`, `stability_score`. Không có trường tên lớp vì SAM không nhận diện loại đối tượng.

### Câu 7

Giả sử bạn click một điểm lên áo của một người, SAM chỉ lấy cái áo trong khi bạn cần cả người. Cách xử lý hợp lý nhất là gì?

A. Thêm một điểm nền lên quần để mô hình hiểu rõ ranh giới hơn  
B. Huấn luyện lại toàn bộ SAM trên một tập ảnh chụp người  
C. Thêm điểm tiền cảnh lên quần và mặt, hoặc vẽ hộp quanh cả người  
D. Luôn lấy mask đầu tiên trong danh sách vì đó là mask lớn nhất  

**Đáp án:** C. **Giải thích:** Gợi ý bổ sung làm giảm mơ hồ về cấp độ cần lấy. Điểm nền trên quần (A) sẽ loại phần cần giữ. Huấn luyện lại (B) không cần thiết cho một trường hợp mơ hồ. Thứ tự mask (D) không bảo đảm mask đầu là lớn nhất hay đúng ý.

### Câu 8

Đặc điểm nào mô tả đúng giai đoạn bán tự động trong Data Engine của SAM?

A. Người gán nhãn tự vẽ mọi mask từ đầu mà không có mô hình hỗ trợ  
B. Người gán nhãn bổ sung các đối tượng còn thiếu trên ảnh đã có sẵn mask  
C. Mô hình nhận lưới điểm và tạo toàn bộ mask mà không cần người gán  
D. Người gán nhãn chỉ đặt tên lớp cho các mask do mô hình tạo ra  

**Đáp án:** B. **Giải thích:** Giai đoạn này giúp dữ liệu đa dạng hơn bằng cách để con người tập trung vào những đối tượng mô hình chưa chắc chắn. A bỏ qua vai trò hỗ trợ của mô hình. C là giai đoạn tự động hoàn toàn. D không đúng vì mask của SA-1B không nhằm gán tên lớp.

### Câu 9

Mask dự đoán có 600 pixel, mask chuẩn có 500 pixel, phần hai mask cùng chứa là 400 pixel. IoU xấp xỉ bằng bao nhiêu?

A. 0,80  
B. 0,67  
C. 0,36  
D. 0,57  

**Đáp án:** D. **Giải thích:** Phần hợp là $600 + 500 - 400 = 700$, nên IoU bằng $400 / 700 \approx 0{,}57$. A chia phần giao cho mask chuẩn. B chia cho mask dự đoán. C quên trừ phần giao khi tính phần hợp.

### Câu 10

Một người đọc ảnh bằng `cv2.imread` rồi gọi ngay `predictor.set_image(image)` với tham số mặc định. Chương trình không báo lỗi nhưng mask kém hơn mong đợi. Nguyên nhân cần kiểm tra trước tiên là gì?

A. Ảnh đang ở thứ tự kênh BGR trong khi mô hình mặc định chờ RGB  
B. Ảnh đọc bằng OpenCV là mảng NumPy nên mô hình không xử lý được  
C. Phải gọi `predict` trước rồi mới được gọi `set_image` cho ảnh  
D. SAM chỉ phân đoạn được ảnh xám nên cần bỏ bớt hai kênh màu  

**Đáp án:** A. **Giải thích:** OpenCV đọc ảnh theo BGR, cần đổi bằng `cv2.cvtColor`. B sai vì `set_image` nhận chính mảng NumPy. C ngược thứ tự: phải đặt ảnh trước khi dự đoán. D sai vì SAM làm việc với ảnh màu ba kênh.

### Câu 11

Những đặc điểm nào khiến SAM được xem là mô hình nền tảng cho phân đoạn? (chọn nhiều)

A. Chỉ hoạt động tốt trên đúng một loại ảnh đã được gán nhãn tên lớp  
B. Được huấn luyện trên tập dữ liệu ảnh và mask quy mô rất lớn  
C. Thích ứng được với nhiều tác vụ thông qua cách thiết kế gợi ý  
D. Phải được huấn luyện lại từ đầu mỗi khi gặp một loại đối tượng mới  

**Đáp án:** B, C. **Giải thích:** Dữ liệu lớn và khả năng dùng lại qua gợi ý là hai dấu hiệu của mô hình nền tảng. A mô tả một mô hình chuyên biệt. D trái với khả năng zero-shot.

### Câu 12

Giả sử một nhóm nghiên cứu có bộ ảnh MRI đã khoanh khối u bằng bounding box và muốn có mask chi tiết để huấn luyện mô hình phân đoạn. Quy trình nào phù hợp nhất?

A. Tô đặc toàn bộ phần trong mỗi hộp và dùng luôn làm mask chuẩn  
B. Chạy chế độ tự động rồi giữ mọi mask làm mask khối u  
C. Đưa từng hộp vào `SamPredictor`, rồi cho người có chuyên môn kiểm tra mask  
D. Đưa tên bệnh dạng văn bản vào `SamPredictor` để mô hình tự tìm khối u  

**Đáp án:** C. **Giải thích:** Hộp có sẵn là gợi ý tốt để SAM tạo mask, nhưng ảnh y khoa có ranh giới khó nên cần người kiểm tra. A gộp cả mô lành vào khối u. B giữ cả những vùng không liên quan. D không được vì gói `segment_anything` không nhận văn bản.

### Câu 13

Đúng hay sai: Có thể đưa logits của lần dự đoán trước vào `mask_input`, kèm thêm điểm gợi ý, để tinh chỉnh mask.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Logits độ phân giải thấp đóng vai trò gợi ý dạng mask. Thường ta lấy logits của mask tốt nhất, giữ các điểm cũ, thêm điểm sửa lỗi rồi dự đoán lại.

### Câu 14

Câu tự luận ngắn: Vì sao sau khi gọi `set_image` một lần, bạn có thể thử nhiều điểm và hộp trên cùng ảnh khá nhanh?

**Đáp án:** Embedding của ảnh đã được Image Encoder tính và lưu lại. Mỗi gợi ý mới chỉ cần chạy Prompt Encoder và Mask Decoder, vốn nhẹ hơn nhiều.

### Câu 15

Câu tự luận ngắn: Khi nào nên dùng `SamAutomaticMaskGenerator`, khi nào nên dùng `SamPredictor`?

**Đáp án:** Dùng `SamAutomaticMaskGenerator` khi muốn phân đoạn mọi vùng trong ảnh mà chưa chỉ định đối tượng. Dùng `SamPredictor` khi đã biết đối tượng cần lấy và chỉ ra được bằng điểm, hộp hoặc mask.

## 9. Tóm tắt kiến thức

- SAM là mô hình nền tảng cho phân đoạn theo gợi ý, tạo mask nhưng không gán tên lớp.
- Kiến trúc gồm Image Encoder, Prompt Encoder và Mask Decoder; embedding ảnh được tính một lần rồi dùng lại.
- Gợi ý mơ hồ được xử lý bằng nhiều mask kèm điểm tin cậy; thêm điểm hoặc hộp giúp nói rõ ý muốn.
- Data Engine đi qua ba giai đoạn (hỗ trợ thủ công, bán tự động, tự động hoàn toàn) để tạo ra SA-1B.
- `SamAutomaticMaskGenerator` quét cả ảnh, còn `SamPredictor` làm theo gợi ý.
- Cần đổi BGR sang RGB, phân biệt hộp `XYWH` với `XYXY`, và kiểm tra lại mask trước khi dùng làm nhãn.
- Kết hợp mô hình phát hiện đối tượng với SAM giúp biến nhãn hộp thành nhãn phân đoạn.

## 10. Bài học tiếp theo

SAM xử lý từng ảnh riêng lẻ và không nhớ gì giữa các khung hình. Bài tiếp theo giới thiệu cách phiên bản mới giải quyết điều đó: [SAM 2: những điểm mới so với SAM](../02-sam2/01-sam-2-nhung-diem-moi-so-voi-sam.md).
