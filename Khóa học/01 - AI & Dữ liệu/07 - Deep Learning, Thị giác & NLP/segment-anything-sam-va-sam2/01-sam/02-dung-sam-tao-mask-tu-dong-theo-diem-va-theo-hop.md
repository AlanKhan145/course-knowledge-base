---
id: "sam--02"
title: "Dùng SAM: tạo mask tự động, theo điểm và theo hộp"
description: "Sau bài này bạn dùng được SAM để sinh mask cho cả ảnh hoặc cho đúng đối tượng được chỉ bằng điểm, hộp, rồi chọn và kiểm tra kết quả."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["segment-anything", "sam", "image-segmentation", "prompt-segmentation", "data-annotation"]
objectives:
  - "Liệt kê các bước chuẩn bị môi trường, mô hình và ảnh để chạy SAM"
  - "So sánh chế độ tạo mask tự động với chế độ phân đoạn theo gợi ý"
  - "Vận dụng SamAutomaticMaskGenerator và SamPredictor để tạo mask từ ảnh, điểm và bounding box"
  - "Chọn mask phù hợp và kiểm tra kết quả khi chuyển bounding box thành segmentation mask"
prerequisites:
  - "Bài trước: SAM là gì: mô hình nền tảng cho phân đoạn"
assessment: true
---

# Dùng SAM: tạo mask tự động, theo điểm và theo hộp

> [!SUMMARY] Tóm tắt nhanh
> SAM có hai cách dùng chính: tự quét cả ảnh để sinh nhiều mask, hoặc tạo mask cho đúng vùng bạn chỉ bằng điểm hay hộp. Nắm được hai cách này, bạn có thể biến nhãn hộp thành nhãn phân đoạn và gán nhãn dữ liệu nhanh hơn.

## 1. Tổng quan

**Segment Anything Model** (SAM, mô hình phân đoạn mọi đối tượng) là mô hình phân đoạn ảnh do Meta AI công bố năm 2023. Đầu ra của nó là **segmentation mask** (mặt nạ phân đoạn), tức một bản đồ cho biết pixel nào thuộc vùng được chọn. SAM rất linh hoạt: bạn có thể bấm một điểm để tách một vật, hoặc ghép nó với mô hình phát hiện đối tượng thành giải pháp phân đoạn hai giai đoạn. Bài này đi từ khái niệm sang thực hành: cài đặt, tạo mask tự động, tạo mask theo gợi ý và chuyển bounding box thành mask.

## 2. Mục tiêu học tập

- [ ] Liệt kê được các bước chuẩn bị môi trường, mô hình và ảnh để chạy SAM.
- [ ] So sánh được chế độ tạo mask tự động với chế độ phân đoạn theo gợi ý.
- [ ] Vận dụng được `SamAutomaticMaskGenerator` và `SamPredictor` để tạo mask từ ảnh, điểm và bounding box.
- [ ] Chọn được mask phù hợp và kiểm tra kết quả khi chuyển bounding box thành segmentation mask.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [SAM là gì: mô hình nền tảng cho phân đoạn](./01-sam-la-gi-mo-hinh-nen-tang-cho-phan-doan.md). Hai khái niệm cần nhớ:

- **Prompt** (gợi ý): thông tin bạn đưa vào để chỉ cho SAM vùng cần tách, ví dụ một điểm hoặc một hộp.
- **Bounding box** (hộp bao): hình chữ nhật có cạnh song song với cạnh ảnh, bao quanh một đối tượng. Hộp chỉ cho biết vị trí gần đúng, còn mask cho biết hình dạng đến từng pixel.

## 4. Thử đoán trước

1. Nếu không đưa bất kỳ gợi ý nào, làm sao một mô hình cần gợi ý lại tách được mọi vật trong ảnh?
2. Bạn bấm một điểm lên cúc áo của một người. Vùng cần lấy là cúc áo, cái áo hay cả người?
3. Một hộp bao khít quanh quả chuối có chứa toàn pixel của quả chuối không?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn bị môi trường

SAM chạy tốt nhất trên GPU, ví dụ thiết bị `cuda:0`. CPU vẫn chạy được nhưng chậm hơn rõ rệt, nhất là với bản mô hình lớn. Ba việc cần làm:

1. Cài gói `segment_anything` từ kho mã chính thức của Meta AI, theo hướng dẫn đi kèm kho mã.
2. Cài các phụ thuộc Python. Số lượng khá ít nên cài nhanh: chủ yếu là PyTorch, torchvision, cùng OpenCV để đọc ảnh.
3. Tải file trọng số (checkpoint) của mô hình và chuẩn bị vài ảnh mẫu để thử.

```python
import torch
from segment_anything import sam_model_registry

device = "cuda:0" if torch.cuda.is_available() else "cpu"
sam = sam_model_registry["vit_b"](checkpoint="sam_vit_b_01ec64.pth")
sam.to(device=device)
```

SAM có ba cỡ bộ mã hóa ảnh: `vit_b`, `vit_l` và `vit_h`. Loại khai báo trong `sam_model_registry` phải khớp với file trọng số.

### 5.2. Hai chế độ làm việc

| Tiêu chí | Tạo mask tự động | Phân đoạn theo gợi ý |
|---|---|---|
| Class sử dụng | `SamAutomaticMaskGenerator` | `SamPredictor` |
| Đầu vào | Chỉ cần ảnh | Ảnh kèm điểm hoặc hộp |
| Đầu ra | Danh sách nhiều mask trên toàn ảnh | Một hoặc vài mask cho vùng được chỉ |
| Khi nào dùng | Khám phá ảnh, lấy sẵn các vùng ứng viên | Đã biết cần tách vật nào |
| Hạn chế chính | Nhiều mảnh thừa, tốn thời gian hơn | Cần người hoặc mô hình khác đưa gợi ý |

Cả hai chế độ đều không trả về tên lớp. SAM cho biết "vùng này là một khối", không cho biết khối đó là chó hay xe.

### 5.3. Tạo mask tự động

**Automated Mask Generation** (tạo mặt nạ tự động) không cần bạn đưa gợi ý. Bên trong, class này rải một lưới điểm đều lên ảnh, dùng từng điểm làm gợi ý, rồi lọc bỏ các mask kém chất lượng hoặc trùng nhau.

```python
import cv2
from segment_anything import sam_model_registry, SamAutomaticMaskGenerator

sam = sam_model_registry["vit_b"](checkpoint="sam_vit_b_01ec64.pth")
sam.to("cuda:0")

image_bgr = cv2.imread("sample.jpg")
image_rgb = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2RGB)

mask_generator = SamAutomaticMaskGenerator(sam)
results = mask_generator.generate(image_rgb)

largest = max(results, key=lambda item: item["area"])
print(len(results), largest["area"], largest["bbox"])
```

OpenCV đọc ảnh theo thứ tự kênh **BGR**, còn SAM mặc định nhận **RGB**, nên phải chuyển đổi trước khi gọi `.generate()`. Kết quả là một danh sách các dictionary, mỗi phần tử ứng với một mask:

| Khóa | Ý nghĩa |
|---|---|
| `segmentation` | Mảng boolean cùng chiều cao, rộng với ảnh; `True` là pixel thuộc vùng |
| `area` | Diện tích vùng, tính bằng số pixel |
| `bbox` | Hộp bao của vùng, dạng `[x, y, width, height]` |
| `predicted_iou` | Chất lượng mask do chính mô hình ước lượng |
| `stability_score` | Độ ổn định của mask khi thay đổi ngưỡng cắt |

Chú ý: `bbox` ở đây gồm góc trên trái cùng chiều rộng và chiều cao, khác với định dạng hộp mà `SamPredictor` nhận vào.

### 5.4. Phân đoạn theo điểm và theo hộp

`SamPredictor` làm việc theo hai bước. `set_image()` mã hóa ảnh một lần. Sau đó `predict()` nhận gợi ý và trả mask, có thể gọi nhiều lần trên cùng ảnh đó.

```mermaid
flowchart LR
    A["Ảnh RGB"] --> B["Mã hóa ảnh bằng set_image"]
    B --> D["Gọi predict"]
    C["Điểm hoặc hộp"] --> D
    D --> E["masks, scores, logits"]
    E --> F["Chọn và kiểm tra mask"]
```

Với gợi ý điểm, mỗi điểm có tọa độ `(x, y)` và một nhãn: `1` là điểm thuộc đối tượng, `0` là điểm thuộc nền cần loại ra.

```python
import cv2
import numpy as np
from segment_anything import sam_model_registry, SamPredictor

sam = sam_model_registry["vit_b"](checkpoint="sam_vit_b_01ec64.pth")
sam.to("cuda:0")
predictor = SamPredictor(sam)

image = cv2.cvtColor(cv2.imread("sample.jpg"), cv2.COLOR_BGR2RGB)
predictor.set_image(image)

masks, scores, logits = predictor.predict(
    point_coords=np.array([[320, 240]]),
    point_labels=np.array([1]),
    multimask_output=True,
)
best_mask = masks[np.argmax(scores)]
```

Ba giá trị trả về:

- `masks`: các mặt nạ nhị phân, kích thước bằng ảnh gốc.
- `scores`: điểm tin cậy của từng mask, là **IoU** (tỉ số giữa phần giao và phần hợp của hai vùng) do mô hình tự dự đoán.
- `logits`: đầu ra thô trước khi cắt ngưỡng, ở độ phân giải thấp. Bạn có thể đưa lại vào tham số `mask_input` để tinh chỉnh ở lần gọi sau.

Với gợi ý hộp, truyền `box` theo định dạng `[x_min, y_min, x_max, y_max]`:

```python
box = np.array([100, 150, 420, 380])
masks, scores, logits = predictor.predict(box=box, multimask_output=False)
```

Đoạn này dùng lại `predictor` đã gọi `set_image()` ở trên.

### 5.5. Lấy hộp từ thao tác vẽ trên notebook

Trong Jupyter, bạn có thể dùng một widget vẽ hộp tương tác, ví dụ `jupyter_bbox_widget`, để kéo chuột quanh đối tượng. Widget này trả về góc trên trái cùng chiều rộng, chiều cao, nên cần đổi định dạng:

```python
import numpy as np

drawn = {"x": 100, "y": 150, "width": 320, "height": 230}
box = np.array([
    drawn["x"],
    drawn["y"],
    drawn["x"] + drawn["width"],
    drawn["y"] + drawn["height"],
])
```

Kết quả là `[100, 150, 420, 380]`. Widget khác có thể dùng quy ước khác, nên hãy in dữ liệu ra xem trước khi đổi.

### 5.6. Từ bounding box sang segmentation mask

Nhiều bộ dữ liệu **object detection** (phát hiện đối tượng) chỉ có hộp. Đưa từng hộp vào `SamPredictor`, bạn thu được dữ liệu phân đoạn mà không phải tô từng đường biên bằng tay.

```mermaid
flowchart TD
    A["Nạp ảnh và annotation hộp"] --> B["Đổi hộp sang x_min y_min x_max y_max"]
    B --> C["SamPredictor phân đoạn theo từng hộp"]
    C --> D["So sánh mask với hộp gốc"]
    D --> E["Người kiểm tra và sửa mask"]
    E --> F["Lưu nhãn phân đoạn"]
```

Một ứng dụng điển hình là ảnh MRI não có hộp đánh dấu khối u. Hộp chứa cả mô xung quanh, còn mask có thể bám sát đường viền khối u hơn. Lớp của mask (ở đây là "khối u") lấy từ annotation gốc, không phải từ SAM.

## 6. Giải thích chi tiết

**Vì sao một gợi ý có thể cho nhiều mask?** Một điểm trên cúc áo có thể ám chỉ cúc áo, cái áo hoặc cả người. Với `multimask_output=True`, SAM trả ba mask cho ba cách hiểu như vậy. Vì thế cần **post-processing** (hậu xử lý) để chọn kết quả: theo điểm số, theo diện tích hợp lý với vật cần lấy, hoặc theo IoU so với hộp hay mask tham chiếu. Gợi ý càng rõ, chẳng hạn một hộp hoặc nhiều điểm, thì càng ít mơ hồ, và khi đó thường đặt `multimask_output=False`.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học gợi ý chọn mask dựa trên IoU. Cần phân biệt: `scores` chỉ là IoU do mô hình ước lượng. IoU thật chỉ tính được khi có mask chuẩn để đối chiếu.

**Vì sao tách `set_image()` khỏi `predict()`?** Phần nặng nhất là bộ mã hóa ảnh. Phần giải mã mask từ gợi ý thì nhẹ. Mã hóa một lần rồi thử nhiều gợi ý giúp việc tương tác phản hồi nhanh. Nhanh đến đâu còn tùy phần cứng và cỡ mô hình.

**Chế độ tự động chỉnh được gì?** Tham số `points_per_side` quyết định độ dày lưới điểm. Giá trị mặc định 32 tương ứng $32 \times 32 = 1024$ điểm (tính tay). Tăng lên có thể bắt thêm vật nhỏ nhưng tốn thời gian hơn. `pred_iou_thresh` và `stability_score_thresh` càng cao thì lọc càng chặt. `min_mask_region_area` giúp dọn các mảnh và lỗ nhỏ.

**Hiển thị kết quả.** Theo tài liệu khóa học, từ phiên bản `supervision==0.5.0`, thư viện `supervision` đã hỗ trợ trực tiếp SAM, giúp chú thích mask lên ảnh nhanh và trực quan. API của thư viện này đã thay đổi qua các phiên bản. Đoạn dưới theo cách viết của các bản mới hơn, với `results` và `image_bgr` lấy từ phần tạo mask tự động:

```python
import supervision as sv

detections = sv.Detections.from_sam(sam_result=results)
annotator = sv.MaskAnnotator(color_lookup=sv.ColorLookup.INDEX)
annotated = annotator.annotate(scene=image_bgr.copy(), detections=detections)
```

> [!TIP] Mẹo gỡ lỗi
> Luôn vẽ mask và hộp đè lên ảnh trước khi tin vào con số. Lỗi sai định dạng tọa độ hay nhầm thứ tự kênh màu thường lộ ra ngay khi nhìn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học mô tả SAM phân đoạn được bất kỳ đối tượng nào nhìn thấy và phân đoạn chính xác, cực kỳ nhanh. Nên hiểu là SAM tổng quát hóa tốt, không phải luôn đúng. Vật rất mảnh, biên mờ, ngụy trang hoặc ảnh chuyên ngành có thể cho mask kém. Tốc độ cũng phụ thuộc phần cứng.

> [!WARNING] Cảnh báo ảnh y tế
> SAM không được huấn luyện riêng cho ảnh y tế. Mask khối u sinh từ hộp chỉ là bản nháp gán nhãn, phải được người có chuyên môn kiểm tra. Không dùng trực tiếp để chẩn đoán.

SAM cũng có thể được tích hợp vào công cụ chú thích, ví dụ Roboflow Annotation Tool, để gán nhãn nhanh hơn: người gán nhãn bấm hoặc vẽ hộp, xem mask đề xuất rồi sửa chỗ sai. Nhờ vậy nó hữu ích cho cả người mới học lẫn người làm chuyên sâu về phân đoạn ảnh.

## 7. Ví dụ minh họa

Ví dụ minh họa: Giả sử bạn có một lát ảnh MRI xám kèm một hộp khối u dạng `[x, y, width, height]` là `[60, 80, 50, 40]`, và cần tạo mask.

**Bước 1. Đưa ảnh về ba kênh.** SAM nhận ảnh RGB. Đọc bằng `cv2.imread()` mặc định đã cho ba kênh, sau đó đổi BGR sang RGB. Nếu dữ liệu là mảng một kênh, hãy chuẩn hóa về kiểu `uint8` rồi nhân thành ba kênh.

**Bước 2. Đổi định dạng hộp.** $x_{max} = 60 + 50 = 110$, $y_{max} = 80 + 40 = 120$. Hộp đưa vào SAM là `[60, 80, 110, 120]`. Nếu quên đổi, SAM sẽ hiểu `50` và `40` là tọa độ góc dưới phải, tạo ra hộp vô lý.

**Bước 3. Phân đoạn.** Gọi `set_image()`, rồi `predict(box=..., multimask_output=False)` vì hộp đã chỉ rõ đối tượng.

**Bước 4. So với hộp gốc.** Hộp có diện tích $50 \times 40 = 2000$ pixel. Giả sử mask có 1400 pixel và nằm trọn trong hộp. Tỉ lệ lấp đầy là $1400 / 2000 = 0{,}7$ (tính tay). Nghĩa là 30% diện tích hộp không thuộc vùng được tách. Đó là phần thông tin mà nhãn hộp không thể hiện được.

```python
x_min, y_min, x_max, y_max = box
mask = masks[0]
box_area = (x_max - x_min) * (y_max - y_min)
inside = mask[y_min:y_max, x_min:x_max].sum()
print("fill ratio:", inside / box_area)
print("pixels outside box:", mask.sum() - inside)
```

Đoạn mã dùng `box` dạng mảng số nguyên và `masks` từ bước 3.

**Bước 5. Kiểm tra bằng mắt.** Tỉ lệ lấp đầy không chứng minh mask đúng. Mask có thể lấn sang mô lành mà con số vẫn trông hợp lý. Vì vậy vẫn phải chồng mask lên ảnh và nhờ người có chuyên môn xác nhận.

## 8. Thực hành

**Đề bài.** Widget vẽ hộp trả về `{"x": 40, "y": 30, "width": 120, "height": 90}`. Bạn đưa hộp này vào SAM với `multimask_output=True` và nhận ba mask:

| Chỉ số mask | score | Số pixel |
|---|---|---|
| 0 | 0.81 | 2100 |
| 1 | 0.93 | 7560 |
| 2 | 0.88 | 10500 |

Giả sử cả ba mask đều nằm trong hộp. Hãy làm các việc sau:

- [ ] Đổi hộp sang định dạng `[x_min, y_min, x_max, y_max]`.
- [ ] Chọn mask theo `score` cao nhất.
- [ ] Tính tỉ lệ lấp đầy của mask đã chọn so với hộp.
- [ ] Viết đoạn mã đổi hộp, gọi `predict` và chọn mask, giả sử `predictor` đã được gọi `set_image()`.
- [ ] Nêu một trường hợp mà mask điểm cao nhất vẫn không phải mask bạn cần.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hộp sau khi đổi là `[40, 30, 160, 120]`. Chọn mask chỉ số 1 vì score 0.93 cao nhất. Diện tích hộp là $120 \times 90 = 10800$ pixel, nên tỉ lệ lấp đầy là $7560 / 10800 = 0{,}7$ (tính tay).

```python
import numpy as np

d = {"x": 40, "y": 30, "width": 120, "height": 90}
box = np.array([d["x"], d["y"], d["x"] + d["width"], d["y"] + d["height"]])

masks, scores, logits = predictor.predict(box=box, multimask_output=True)
best = int(np.argmax(scores))
best_mask = masks[best]
print(box, best, scores[best], best_mask.sum())
```

Trường hợp điểm cao nhất chưa chắc đúng ý: bạn cần cả người, nhưng mô hình chấm cao nhất cho mask chỉ gồm chiếc áo. Mask áo có thể rất gọn gàng nên được điểm cao, dù không phải đối tượng bạn muốn. Khi đó hãy xem cả ba mask, hoặc thêm điểm dương và điểm âm để nói rõ hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm BGR với RGB** — ảnh đọc bằng OpenCV phải qua `cv2.cvtColor` với `cv2.COLOR_BGR2RGB`. Quên bước này chương trình vẫn chạy, không báo lỗi, nhưng mask có thể kém đi.
- **Nhầm hộp XYWH với hộp XYXY** — `bbox` của chế độ tự động và nhiều widget dùng chiều rộng, chiều cao; `predict()` cần hai góc.
- **Nhầm score với độ chính xác thật** — score là ước lượng của mô hình. Muốn biết đúng đến đâu phải so với mask chuẩn hoặc kiểm tra bằng mắt.
- **Nhầm phân đoạn với phân loại** — SAM tách vùng nhưng không đặt tên lớp. Tên lớp phải đến từ annotation, mô hình phát hiện hoặc người gán nhãn.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Khi nào tôi dùng chế độ tự động, khi nào dùng gợi ý? Cho một ví dụ với ảnh của tôi.
2. Vì sao một cú bấm chuột có thể ứng với nhiều mask đúng?
3. Các bước biến một bộ dữ liệu phát hiện đối tượng thành dữ liệu phân đoạn là gì?
4. Trong công việc của tôi, mask sai ở đâu sẽ gây hậu quả lớn nhất và tôi kiểm tra bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trong kết quả của `SamAutomaticMaskGenerator`, khóa `segmentation` của mỗi phần tử chứa gì?

A. Một mảng boolean đánh dấu các pixel thuộc vùng được tách  
B. Bốn số mô tả góc trên trái, chiều rộng và chiều cao của vùng  
C. Một số nguyên cho biết tổng số pixel nằm trong vùng đó  
D. Một chuỗi ký tự là tên lớp của đối tượng nằm trong vùng  

**Đáp án:** A. **Giải thích:** `segmentation` là mặt nạ nhị phân của vùng. B mô tả `bbox`, C mô tả `area`, còn D sai vì SAM không trả về tên lớp.

### Câu 2

Một widget cho hộp có góc trên trái (30, 50), chiều rộng 100 và chiều cao 60. Giá trị nào đúng để truyền vào tham số `box` của `SamPredictor.predict()`?

A. [30, 50, 100, 60]  
B. [50, 30, 110, 130]  
C. [30, 50, 130, 110]  
D. [30, 130, 50, 110]  

**Đáp án:** C. **Giải thích:** định dạng cần là [x_min, y_min, x_max, y_max], với x_max = 30 + 100 = 130 và y_max = 50 + 60 = 110. A giữ nguyên chiều rộng, chiều cao; B đảo trục x và y; D xáo trộn thứ tự các tọa độ.

### Câu 3

Những phát biểu nào đúng về `SamPredictor`? (chọn nhiều)

A. Cần gọi `set_image()` trước khi gọi `predict()`  
B. Tự đặt tên lớp cho từng mask mà nó trả về  
C. Nhận được gợi ý dạng điểm kèm nhãn hoặc dạng hộp  
D. Có thể trả về nhiều mask ứng viên cho cùng một gợi ý  

**Đáp án:** A, C, D. **Giải thích:** ảnh phải được mã hóa trước, gợi ý có thể là điểm hoặc hộp, và `multimask_output=True` cho nhiều mask. B sai vì SAM không phân loại đối tượng.

### Câu 4

Đúng hay sai: Mask có giá trị `scores` cao nhất luôn là mask khớp đúng nhất với đối tượng mà người dùng muốn tách.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `scores` là chất lượng do mô hình tự ước lượng, không biết ý định của người dùng. Một mask của bộ phận nhỏ có thể được điểm cao hơn mask của cả đối tượng.

### Câu 5

Giả sử công ty An Phát có nhiều ảnh sản phẩm đã gán bounding box và tên lớp, nay cần nhãn phân đoạn. Quy trình nào hợp lý nhất?

A. Chạy chế độ tự động trên từng ảnh và gán tên lớp ngẫu nhiên cho các mask thu được  
B. Tô kín toàn bộ diện tích của mỗi hộp rồi coi vùng chữ nhật đó là mask sản phẩm  
C. Bỏ hết hộp đã có, bấm lại một điểm trên mỗi vật và lưu mask đầu tiên nhận được  
D. Đưa từng hộp vào `SamPredictor`, giữ tên lớp cũ và cho người kiểm tra mask  

**Đáp án:** D. **Giải thích:** cách này tận dụng được cả vị trí lẫn tên lớp đã có và vẫn kiểm soát chất lượng. A làm sai nhãn lớp, B đưa cả nền vào mask, C bỏ phí thông tin và không kiểm tra kết quả.

### Câu 6

Vì sao đoạn mã đọc ảnh bằng OpenCV thường gọi `cv2.cvtColor` trước khi đưa ảnh vào SAM?

A. OpenCV đọc ảnh màu theo thứ tự BGR, còn SAM mặc định nhận RGB  
B. SAM chỉ nhận ảnh xám một kênh nên phải bỏ hết thông tin màu đi  
C. Phép chuyển này thu nhỏ ảnh về đúng kích thước mà mô hình yêu cầu  
D. Phép chuyển này đưa dữ liệu ảnh từ bộ nhớ CPU sang bộ nhớ GPU  

**Đáp án:** A. **Giải thích:** đây là khác biệt về thứ tự kênh màu. B sai vì SAM dùng ảnh ba kênh; C và D sai vì `cvtColor` với mã `COLOR_BGR2RGB` không đổi kích thước và không chuyển thiết bị.

### Câu 7

Câu tự luận ngắn: Vì sao mask thường hữu ích hơn bounding box khi cần đo phần diện tích mà một đối tượng chiếm trên ảnh?

**Đáp án:** Bounding box là hình chữ nhật nên chứa cả pixel nền, khiến diện tích đối tượng thường bị ước lượng lớn hơn thực tế. Mask đánh dấu từng pixel thuộc đối tượng nên bám theo hình dạng của nó, với điều kiện mask đã được kiểm tra là đúng.

## 12. Tóm tắt kiến thức

- SAM là mô hình phân đoạn ảnh của Meta AI, chạy tốt nhất trên GPU; cần cài gói `segment_anything` và tải checkpoint đúng loại.
- `SamAutomaticMaskGenerator.generate()` trả danh sách dictionary gồm `segmentation`, `area`, `bbox` và các chỉ số chất lượng.
- `SamPredictor` dùng `set_image()` rồi `predict()` với điểm hoặc hộp, trả `masks`, `scores`, `logits`.
- Hộp đưa vào `predict()` có dạng `[x_min, y_min, x_max, y_max]`; `bbox` của chế độ tự động có dạng `[x, y, width, height]`.
- Một gợi ý có thể ứng với nhiều mask, nên cần hậu xử lý và kiểm tra.
- Chuyển hộp sang mask giúp tạo dữ liệu phân đoạn từ dữ liệu phát hiện đối tượng, kể cả làm nhãn nháp cho ảnh MRI.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Segment Anything: SAM và SAM 2 cho phân đoạn ảnh và video.
- Nên tự đọc thêm: bài báo "Segment Anything"; tài liệu kèm kho mã `segment-anything` của Meta AI; tài liệu thư viện `supervision`; khái niệm Intersection over Union và promptable segmentation.

## 14. Bài học tiếp theo

Tiếp theo: [Ôn tập: SAM: phân đoạn theo gợi ý](./03-on-tap-sam-phan-doan-theo-goi-y.md). Bài ôn giúp bạn nối khái niệm về SAM với thao tác thực hành trước khi chuyển sang SAM 2 và video.
