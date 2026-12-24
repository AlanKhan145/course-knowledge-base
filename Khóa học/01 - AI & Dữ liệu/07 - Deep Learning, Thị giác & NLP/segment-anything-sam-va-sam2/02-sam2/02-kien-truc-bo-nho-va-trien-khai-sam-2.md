---
id: "sam--05"
title: "Kiến trúc bộ nhớ và triển khai SAM 2"
description: "Sau bài này, bạn giải thích được cơ chế bộ nhớ của SAM 2 và viết được mã phân đoạn ảnh, video bằng gói sam2."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["segment-anything", "sam", "sam-2", "video-segmentation", "memory-attention"]
objectives:
  - "Giải thích được vai trò của từng khối trong kiến trúc SAM 2"
  - "Mô tả được vòng lặp đọc và cập nhật bộ nhớ khi xử lý video theo luồng"
  - "Vận dụng gói sam2 để phân đoạn ảnh theo hộp, điểm và lan truyền mask trên video"
  - "So sánh được các loại prompt và chọn loại phù hợp với tình huống"
prerequisites:
  - "Bài trước: SAM 2: những điểm mới so với SAM"
assessment: true
---

# Kiến trúc bộ nhớ và triển khai SAM 2

> [!SUMMARY] Tóm tắt nhanh
> SAM 2 thêm bộ nhớ vào cách phân đoạn theo gợi ý, nhờ đó bám được một vật thể qua nhiều khung hình. Hiểu bộ nhớ này giúp bạn triển khai đúng và biết cách sửa khi mask bị lệch.

## 1. Tổng quan

**SAM** (Segment Anything Model, 2023) của Meta mạnh ở ảnh tĩnh, nhưng mỗi ảnh được xử lý độc lập. **SAM 2** (2024) mở rộng sang video bằng **streaming** (xử lý theo luồng, từng khung một) và **memory attention** (chú ý vào bộ nhớ). Vấn đề cần giải quyết là làm sao khung hình thứ 100 vẫn biết "vật thể cần tách" là vật nào khi bạn chỉ nhấp ở khung đầu. Bài trước đã nêu các điểm mới của SAM 2. Bài này đi vào cách các khối phối hợp và cách chạy chúng bằng mã.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của từng khối trong kiến trúc SAM 2
- [ ] Mô tả được vòng lặp đọc và cập nhật bộ nhớ khi xử lý video theo luồng
- [ ] Vận dụng gói `sam2` để phân đoạn ảnh theo hộp, điểm và lan truyền mask trên video
- [ ] So sánh được các loại prompt và chọn loại phù hợp với tình huống

## 3. Kiến thức cần chuẩn bị

Đọc trước [SAM 2: những điểm mới so với SAM](./01-sam-2-nhung-diem-moi-so-voi-sam.md).

Hai khái niệm cần nhớ:

- **Prompt** (gợi ý) là thông tin bạn đưa vào để chỉ vật thể: điểm, hộp hoặc mask.
- **Mask** (mặt nạ) là ảnh nhị phân cho biết điểm ảnh nào thuộc vật thể.

## 4. Thử đoán trước

1. Một con chó đi khuất sau cái cây rồi xuất hiện lại. Mô hình cần lưu gì để nhận ra đó vẫn là con chó ban đầu?
2. Nếu chỉ lấy mask của khung trước chép sang khung sau, điều gì sẽ sai khi vật thể chuyển động?
3. Bạn có cần nhấp chọn lại vật thể ở mọi khung hình không?

## 5. Kiến thức cốt lõi

### 5.1. SAM 2 làm được gì

SAM 2 phân đoạn cả ảnh và video, có thể chạy thời gian thực trên phần cứng phù hợp. Ảnh tĩnh được coi như video chỉ có một khung, lúc đó bộ nhớ trống.

Theo công bố của Meta về SAM 2 so với các phương pháp trước (tài liệu khóa học dẫn lại):

- Độ chính xác cao hơn.
- Trên video, cần ít tương tác hơn khoảng 3 lần.
- Trên ảnh tĩnh, nhanh hơn khoảng 6 lần (mốc so sánh là SAM).

Tốc độ thực tế của bạn còn phụ thuộc phiên bản thư viện, kích thước mô hình, dữ liệu và phần cứng.

### 5.2. Các khối chính

| Khối | Đầu vào | Việc làm |
|---|---|---|
| **Image encoder** (bộ mã hóa ảnh) | Một khung hình | Trích xuất đặc trưng của khung |
| **Memory attention** | Đặc trưng khung và bộ nhớ | Bổ sung ngữ cảnh từ các khung đã xử lý |
| **Prompt encoder** (bộ mã hóa gợi ý) | Điểm, hộp, mask | Biến gợi ý thành vector hoặc bản đồ đặc trưng |
| **Mask decoder** (bộ giải mã mask) | Đặc trưng đã bổ sung và gợi ý | Dự đoán mask cho khung hiện tại |
| **Memory encoder** (bộ mã hóa bộ nhớ) | Mask dự đoán và đặc trưng khung | Nén kết quả thành một "ký ức" |
| **Memory bank** (ngân hàng bộ nhớ) | Các ký ức | Lưu lại để khung sau đọc |

```mermaid
flowchart LR
    F["Khung hình t"] --> E["Image encoder"]
    E --> A["Memory attention"]
    B["Memory bank"] --> A
    P["Prompt nếu có"] --> Q["Prompt encoder"]
    A --> D["Mask decoder"]
    Q --> D
    D --> M["Mask khung t"]
    M --> N["Memory encoder"]
    N --> B
```

Memory encoder còn nhận đặc trưng của khung từ image encoder, sơ đồ lược bớt mũi tên này cho dễ nhìn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học gọi mô hình là "SAMHU"; tên đúng là SAM 2. Đặc trưng thô của image encoder cũng không được đưa thẳng vào memory bank để rồi đọc lại làm khung hiện tại. Khung hiện tại đi từ image encoder. Memory bank chứa ký ức của các khung đã phân đoạn, do memory encoder tạo ra.

### 5.3. Vòng lặp phân đoạn theo luồng

Với mỗi khung hình, SAM 2 làm lần lượt:

1. Mã hóa khung hiện tại bằng image encoder.
2. Đọc các ký ức trong memory bank và trộn vào đặc trưng khung qua memory attention.
3. Áp dụng prompt nếu khung đó có, rồi giải mã mask.
4. Mã hóa kết quả thành ký ức mới và cập nhật memory bank.

Thông thường, khung đầu được phân đoạn hoàn toàn từ prompt vì chưa có ký ức. Các khung sau dựa vào bộ nhớ để lan truyền thông tin, nên bạn không phải gợi ý lại. Nhờ vậy vật thể được duy trì liên tục và giảm hiện tượng **flicker** (mask nhấp nháy giữa các khung).

### 5.4. Ba dạng prompt

| Prompt | Cách mô tả | Hợp khi |
|---|---|---|
| **Box** (hộp) | Tọa độ $(x_1, y_1, x_2, y_2)$ quanh vật thể | Vật thể gọn, tách biệt, hoặc có sẵn hộp từ bộ phát hiện |
| **Point** (điểm) | Tọa độ $(x, y)$ kèm nhãn 1 là **foreground** (vật thể), 0 là **background** (nền) | Muốn chọn nhanh hoặc sửa chỗ sai |
| **Mask** ban đầu | Một mask thô có sẵn | Muốn tinh chỉnh mask, hoặc hình dạng khó tả bằng hộp |

## 6. Giải thích chi tiết

### 6.1. Memory attention hoạt động thế nào

Trực giác: mỗi vị trí trên khung hiện tại đặt câu hỏi "trong các khung đã xem, chỗ nào giống mình, và chỗ đó có thuộc vật thể không?". Đây là **cross-attention** (chú ý chéo):

$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^\top}{\sqrt{d}}\right)V$$

Trong đó $Q$ đến từ khung hiện tại, còn $K$ và $V$ đến từ memory bank.

Ví dụ minh họa (tính tay, đã đơn giản hóa): một điểm ảnh khớp với hai ký ức theo trọng số 0,8 và 0,2. Ký ức thứ nhất mang giá trị 1 (thuộc vật thể), ký ức thứ hai mang giá trị 0 (nền). Kết quả là $0{,}8 \times 1 + 0{,}2 \times 0 = 0{,}8$, tức nghiêng mạnh về phía vật thể. Mô hình thật dùng vector nhiều chiều và nhiều lớp, không phải một con số.

Vì so khớp theo đặc trưng chứ không chép mask theo tọa độ, mask vẫn đi theo được vật thể khi nó di chuyển hoặc đổi dáng.

### 6.2. Memory bank giữ những gì

Bộ nhớ có giới hạn. Nó giữ một hàng đợi các khung gần nhất, khung cũ bị đẩy ra khi có khung mới. Ký ức của các khung có prompt được giữ trong một nhóm riêng, vì đó là chỗ người dùng đã xác nhận vật thể. Ngoài bản đồ đặc trưng, SAM 2 còn lưu **object pointer** (vector tóm tắt danh tính vật thể). Mask decoder cũng dự đoán vật thể có đang xuất hiện trong khung hay không, để xử lý trường hợp bị che khuất.

> [!WARNING] Cảnh báo
> Bộ nhớ không đảm bảo bám đúng mãi. Vật thể bị che lâu, nhiều vật giống hệt nhau, chuyển động rất nhanh hoặc cảnh bị cắt có thể làm mask mất dấu hay nhảy sang vật khác. Mask sai lại được ghi vào bộ nhớ, nên lỗi có thể kéo dài.

### 6.3. Chi phí tính toán

Lan truyền bằng bộ nhớ chủ yếu giảm công tương tác: bạn không phải gợi ý từng khung. Image encoder vẫn chạy trên mọi khung mới. Muốn nhẹ hơn, hãy chọn checkpoint nhỏ hơn.

> [!TIP] Mẹo
> Khi mask bắt đầu lệch, hãy thêm một điểm foreground hoặc background ngay tại khung lỗi rồi lan truyền lại. Một lần sửa đúng chỗ thường hiệu quả hơn làm lại từ đầu.

### 6.4. Cài đặt và gọi API

Cài các thư viện nền, sau đó tải mã nguồn chính thức `sam2` của facebookresearch và cài từ thư mục đó:

```bash
pip install torch torchvision numpy opencv-python pillow
cd sam2
pip install -e .
```

Trọng số được tải bằng script đi kèm trong thư mục `checkpoints`. File cấu hình phải khớp với checkpoint. Phân đoạn ảnh theo hộp và theo điểm:

```python
import numpy as np
from PIL import Image
from sam2.build_sam import build_sam2
from sam2.sam2_image_predictor import SAM2ImagePredictor

model = build_sam2("configs/sam2.1/sam2.1_hiera_l.yaml",
                   "checkpoints/sam2.1_hiera_large.pt", device="cuda")
predictor = SAM2ImagePredictor(model)
image = np.array(Image.open("anh.jpg").convert("RGB"))
predictor.set_image(image)

box_masks, box_scores, _ = predictor.predict(  # gợi ý bằng hộp
    box=np.array([50, 80, 220, 300]), multimask_output=False)

point_masks, point_scores, _ = predictor.predict(  # gợi ý bằng điểm, nhãn 1 là vật thể
    point_coords=np.array([[135, 190]]),
    point_labels=np.array([1]), multimask_output=True)
```

Tọa độ trong đoạn mã chỉ là giá trị mẫu, hãy thay theo ảnh của bạn. Với video, dùng `build_sam2_video_predictor` (xem phần Thực hành). Kết quả có thể vẽ chồng lên ảnh gốc bằng OpenCV hoặc Matplotlib, rồi lưu thành chuỗi ảnh, video hoặc GIF.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Gói đúng là `sam2`, không phải `samhu`. Image predictor dùng một hàm `predict` cho mọi loại prompt, trả về ba giá trị; không có `predict_boxes` hay `predict_points`. Tên checkpoint và lệnh tải cũng được thay theo SAM 2.

## 7. Ví dụ minh họa

**Tình huống:** bạn có đoạn phim một em bé chơi cạnh một con dê và cần tách riêng hai đối tượng trong suốt đoạn phim.

1. **Vẽ hai hộp ở khung đầu**, một quanh dê, một quanh bé. Lý do: hộp nói rõ phạm vi của cả vật thể, ít mơ hồ hơn một điểm (điểm trên áo có thể hiểu là cái áo hoặc cả người).
2. **Gán hai mã vật thể khác nhau.** Lý do: mỗi đối tượng cần ký ức và mask riêng.
3. **Kiểm tra mask khung đầu.** Lý do: khung này là mốc cho các khung sau. Nếu thiếu chân dê, thêm một điểm foreground vào đó.
4. **Lan truyền qua video**, chạy trên GPU và quan sát mask có liên tục không.
5. **Sửa tại khung lỗi.** Giả sử bé ôm dê làm mask hai bên lấn nhau, hãy thêm điểm background cho đối tượng bị lấn rồi lan truyền lại.

**Bộ nhớ lúc đó chứa gì?** Giả sử, để dễ tính, hàng đợi chỉ giữ 3 khung gần nhất, prompt đặt ở khung 0 và đang xử lý khung 8. Tính tay: ba khung gần nhất là 5, 6, 7. Cộng khung có prompt, mô hình đọc ký ức của các khung 0, 5, 6, 7. Con số 3 chỉ để minh họa.

Một trường hợp đơn giản hơn: trên một ảnh chụp trong xe, bạn muốn chọn người lái. Đặt hai điểm foreground, một ở mặt và một ở thân. Hai điểm cho biết bạn muốn cả người chứ không chỉ khuôn mặt.

## 8. Thực hành

**Đề:** tách hai đối tượng trong một video ngắn của bạn và xuất video có mask tô màu. Tách video thành các ảnh JPEG đặt tên theo số (`00000.jpg`, `00001.jpg`) trong thư mục `frames`.

- [ ] Khởi tạo video predictor và trạng thái suy luận
- [ ] Thêm hộp cho hai đối tượng ở khung 0 với hai `obj_id` khác nhau
- [ ] Lan truyền qua toàn bộ video
- [ ] Vẽ chồng mask và ghi ra file `out.mp4`
- [ ] Ghi lại khung đầu tiên mask bị sai, nếu có, và đoán nguyên nhân

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import os
import cv2
import numpy as np
import torch
from sam2.build_sam import build_sam2_video_predictor

names = sorted(os.listdir("frames"), key=lambda n: int(os.path.splitext(n)[0]))
predictor = build_sam2_video_predictor(
    "configs/sam2.1/sam2.1_hiera_l.yaml",
    "checkpoints/sam2.1_hiera_large.pt", device="cuda")
boxes = {1: [50, 80, 220, 300], 2: [260, 120, 380, 310]}
colors = {1: (0, 255, 0), 2: (0, 0, 255)}
h, w = cv2.imread(os.path.join("frames", names[0])).shape[:2]
writer = cv2.VideoWriter("out.mp4", cv2.VideoWriter_fourcc(*"mp4v"), 25, (w, h))

with torch.inference_mode():
    state = predictor.init_state(video_path="frames")
    for obj_id, box in boxes.items():
        predictor.add_new_points_or_box(
            state, frame_idx=0, obj_id=obj_id, box=np.array(box, dtype=np.float32))
    for idx, obj_ids, logits in predictor.propagate_in_video(state):
        frame = cv2.imread(os.path.join("frames", names[idx]))
        for i, obj_id in enumerate(obj_ids):
            m = (logits[i, 0] > 0).cpu().numpy()
            frame[m] = (0.5 * frame[m] + 0.5 * np.array(colors[obj_id])).astype(np.uint8)
        writer.write(frame)
writer.release()
```

Mô hình trả về **logit** (điểm số chưa chuẩn hóa), nên ngưỡng lớn hơn 0 cho ra mask nhị phân. Hãy đổi tọa độ hộp theo video của bạn và đổi tốc độ 25 khung mỗi giây cho khớp video gốc. Nếu có mask ban đầu thay vì hộp, dùng hàm `add_new_mask`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm memory bank với bộ đệm đặc trưng khung hiện tại** — memory bank chứa ký ức về các khung đã phân đoạn; khung hiện tại được mã hóa mới.
- **Nhầm image predictor với video predictor** — gọi image predictor lần lượt từng khung thì không có bộ nhớ nối các khung; muốn bám vật thể phải dùng video predictor.
- **Nhầm nhãn điểm 0 với "bỏ qua điểm"** — nhãn 0 là chỉ dẫn chủ động rằng chỗ đó không thuộc vật thể.
- **Nhầm thứ tự tọa độ hộp** — định dạng là $(x_1, y_1, x_2, y_2)$, tức hai góc đối nhau, không phải góc kèm chiều rộng và chiều cao.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài:

1. Kể đường đi của một khung hình từ lúc vào mô hình đến lúc thành ký ức.
2. Vì sao chép mask khung trước sang khung sau không thay được memory attention?
3. Khi nào bạn chọn hộp, khi nào chọn điểm, khi nào dùng mask ban đầu?
4. Nêu một tình huống SAM 2 dễ mất dấu và cách bạn sẽ sửa.

## 11. Câu hỏi ôn tập

### Câu 1

Trong SAM 2, memory bank chủ yếu lưu gì để phục vụ các khung sau?

A. Toàn bộ ảnh gốc độ phân giải cao của mọi khung hình đã xem  
B. Ký ức nén từ đặc trưng và mask của các khung đã xử lý  
C. Trọng số của mô hình được huấn luyện lại sau mỗi khung hình  
D. Danh sách tọa độ prompt mà người dùng đã nhập từ đầu đến giờ  

**Đáp án:** B. **Giải thích:** memory encoder nén kết quả mỗi khung thành ký ức để memory attention đọc lại. A sai vì không cần giữ mọi ảnh gốc. C sai vì trọng số không đổi khi suy luận. D sai vì chỉ tọa độ thì không mô tả được hình dạng và diện mạo vật thể.

### Câu 2

Khối nào trộn thông tin từ các khung trước vào đặc trưng của khung đang xử lý?

A. Prompt encoder, khối mã hóa điểm, hộp và mask do người dùng đưa vào  
B. Memory encoder, khối nén mask vừa dự đoán thành một ký ức mới  
C. Memory attention, khối đối chiếu khung hiện tại với bộ nhớ  
D. Image encoder, khối trích xuất đặc trưng từ một khung hình đầu vào  

**Đáp án:** C. **Giải thích:** memory attention dùng cross-attention giữa khung hiện tại và memory bank. A chỉ xử lý gợi ý. B hoạt động sau khi đã có mask. D xử lý từng khung độc lập.

### Câu 3

Giả sử một hệ thống giữ ký ức của khung có prompt là khung 0, cộng với đúng 3 khung gần nhất trước khung đang xử lý. Khi xử lý khung 10, ký ức của những khung nào được đọc?

A. Các khung 7, 8, 9  
B. Các khung 0, 1, 2, 3  
C. Các khung 0, 8, 9, 10  
D. Các khung 0, 7, 8, 9  

**Đáp án:** D. **Giải thích:** ba khung gần nhất trước khung 10 là 7, 8, 9 và khung 0 được giữ vì có prompt. A thiếu khung 0. B lấy các khung đầu thay vì gần nhất. C tính cả khung 10, trong khi ký ức của nó chưa được tạo.

### Câu 4

Những loại nào sau đây là prompt hình học mà SAM 2 nhận trực tiếp để chỉ vật thể? (chọn nhiều)

A. Điểm kèm nhãn vật thể hoặc nền  
B. Một đoạn âm thanh mô tả vật thể  
C. Hộp chữ nhật bao quanh vật thể  
D. Mã số lớp trong một bộ dữ liệu phân loại ảnh  

**Đáp án:** A, C. **Giải thích:** SAM 2 nhận điểm, hộp và mask. B sai vì mô hình không xử lý âm thanh. D sai vì SAM 2 phân đoạn theo gợi ý, không chọn vật theo mã lớp.

### Câu 5

Đúng hay sai: Nhờ có memory attention, SAM 2 chỉ cần chạy image encoder ở khung đầu tiên của video.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** mỗi khung mới đều phải được mã hóa vì nội dung đã thay đổi. Memory attention bổ sung ngữ cảnh cho đặc trưng đó chứ không thay thế image encoder.

### Câu 6

Bạn cần bám một chiếc xe qua toàn bộ video, chỉ gợi ý ở khung đầu. Cách dùng gói `sam2` nào phù hợp?

A. Dùng `build_sam2_video_predictor` rồi lan truyền bằng `propagate_in_video`  
B. Dùng `SAM2ImagePredictor` và gọi `set_image` rồi `predict` riêng cho từng khung  
C. Dùng `SamAutomaticMaskGenerator` cho từng khung rồi lấy mask có diện tích lớn nhất  
D. Dùng `SamPredictor` với cùng một hộp cố định cho tất cả các khung hình của đoạn phim  

**Đáp án:** A. **Giải thích:** video predictor duy trì bộ nhớ giữa các khung. B không nối các khung với nhau. C có thể chọn nhầm vật khác vì không biết đâu là chiếc xe. D dùng hộp cố định nên sai khi xe di chuyển.

### Câu 7

Vì sao một mask sai ở giữa video có thể làm nhiều khung sau sai theo, và bạn xử lý thế nào?

**Đáp án:** Mask sai được mã hóa thành ký ức và các khung sau tham chiếu vào đó. Nên thêm điểm vật thể hoặc điểm nền tại khung bắt đầu sai, kiểm tra mask rồi lan truyền lại.

### Câu 8

Mask của một con chó đang lấn sang tấm thảm bên cạnh. Bạn muốn sửa bằng một điểm đặt trên phần thảm bị lấn. Điểm đó nên có nhãn gì?

A. Nhãn 1, để mô hình chú ý hơn đến vùng đang bị phân đoạn sai  
B. Nhãn 1, kèm một `obj_id` mới trùng vị trí với con chó  
C. Nhãn 0, để báo rằng vị trí đó thuộc về nền  
D. Không cần nhãn, vì mô hình tự suy ra ý định từ vị trí của điểm  

**Đáp án:** C. **Giải thích:** nhãn 0 đánh dấu nền, yêu cầu loại vùng đó khỏi mask. A làm mô hình hiểu thảm là một phần con chó. B tạo thêm vật thể chứ không sửa mask cũ. D sai vì mỗi điểm phải đi kèm nhãn.

## 12. Tóm tắt kiến thức

- SAM 2 mở rộng phân đoạn theo gợi ý từ ảnh sang video, coi ảnh là video một khung.
- Các khối chính gồm image encoder, memory attention, prompt encoder, mask decoder, memory encoder và memory bank.
- Mỗi khung được mã hóa, đối chiếu với bộ nhớ, giải mã thành mask rồi ghi thành ký ức mới.
- Prompt gồm hộp, điểm có nhãn và mask; có thể thêm ở khung bất kỳ để sửa lỗi.
- Ảnh dùng `SAM2ImagePredictor`, video dùng `build_sam2_video_predictor`.
- Bộ nhớ giúp mask ổn định nhưng vẫn có thể mất dấu khi che khuất lâu hoặc có nhiều vật giống nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Segment Anything: SAM và SAM 2 cho phân đoạn ảnh và video.
- Nên đọc thêm: bài báo "SAM 2: Segment Anything in Images and Videos" (Meta, 2024); bài báo "Segment Anything" (Meta, 2023); tài liệu đi kèm mã nguồn `sam2`; khái niệm cross-attention và video object segmentation.

## 14. Bài học tiếp theo

Tiếp tục với [Quy trình gán nhãn dữ liệu với SAM](./03-quy-trinh-gan-nhan-du-lieu-voi-sam.md). Khi đã biết tạo và sửa mask, bước tiếp theo là tổ chức các thao tác đó thành quy trình tạo dữ liệu huấn luyện.

<!-- KIEM-TRA: Đã đổi tên bài báo tham khảo thành "SAM 2: Segment Anything in Images and Videos" (2024); bỏ bài blog "Learn SAMHU in Minutes" vì không xác minh được. Mốc so sánh "nhanh hơn 6 lần trên ảnh" được ghi là so với SAM. -->
