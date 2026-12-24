---
id: "sam--01"
title: "SAM là gì: mô hình nền tảng cho phân đoạn"
description: "Sau bài này bạn giải thích được SAM làm gì, ba thành phần kiến trúc, cách xử lý gợi ý mơ hồ và cách bộ dữ liệu SA-1B được xây dựng."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["segment-anything", "sam", "foundation-model", "image-segmentation", "promptable"]
objectives:
  - "Giải thích phân đoạn theo gợi ý và vì sao SAM được gọi là mô hình nền tảng"
  - "Mô tả vai trò của Image Encoder, Prompt Encoder và Mask Decoder"
  - "So sánh ba giai đoạn của Data Engine dùng để tạo bộ dữ liệu SA-1B"
  - "Vận dụng các loại gợi ý để chọn cách dùng SAM cho một tình huống cụ thể"
prerequisites:
  - "Khuyến nghị biết Python, mạng nơ-ron cơ bản và khái niệm phân đoạn ảnh"
assessment: true
---

# SAM là gì: mô hình nền tảng cho phân đoạn

> [!SUMMARY] Tóm tắt nhanh
> SAM (Segment Anything Model) của Meta AI nhận một ảnh và một gợi ý, rồi trả về mặt nạ của vùng được chỉ tới. Nhờ đó bạn có thể tách vật thể trong nhiều loại ảnh mà không phải huấn luyện một mô hình riêng cho từng loại.

## 1. Tổng quan

Muốn tách một loại vật thể khỏi ảnh, cách làm quen thuộc là thu thập ảnh, tô mặt nạ bằng tay rồi huấn luyện một mô hình cho đúng loại đó. Đổi sang loại vật thể khác thì thường phải làm lại. **SAM**, được Meta công bố năm 2023, đi theo hướng khác: học một khả năng phân đoạn chung và để người dùng chỉ ra cái cần tách. Đây là bài mở đầu khóa, tập trung vào ý tưởng, kiến trúc và dữ liệu của SAM. Cách viết mã để dùng SAM và phiên bản SAM 2 cho video được học ở các bài sau.

## 2. Mục tiêu học tập

- [ ] Giải thích phân đoạn theo gợi ý và vì sao SAM được gọi là mô hình nền tảng.
- [ ] Mô tả vai trò của Image Encoder, Prompt Encoder và Mask Decoder.
- [ ] So sánh ba giai đoạn của Data Engine dùng để tạo bộ dữ liệu SA-1B.
- [ ] Vận dụng các loại gợi ý để chọn cách dùng SAM cho một tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa nên không có bài trước. Bạn nên biết Python, mạng nơ-ron cơ bản và khái niệm phân đoạn ảnh, nhưng bài giải thích đủ để học độc lập.

Hai khái niệm cần nhớ:

- **Segmentation** (phân đoạn ảnh): chia ảnh thành các vùng nhỏ hơn, mỗi vùng ứng với một đối tượng cụ thể hoặc phần nền.
- **Embedding** (biểu diễn nhúng): các con số do mạng nơ-ron tính ra để tóm lược nội dung của dữ liệu đầu vào, giúp phần sau của mạng xử lý dễ hơn.

## 4. Thử đoán trước

1. Bạn bấm một điểm lên áo của một người trong ảnh. Mô hình nên tách cái áo, hay cả người?
2. SAM tách được một con vật rất lạ. Liệu nó có nói được tên con vật đó không?
3. Nếu bạn bấm 20 điểm khác nhau trên cùng một ảnh, mô hình có cần phân tích lại toàn bộ ảnh 20 lần không?

## 5. Kiến thức cốt lõi

### 5.1. Phân đoạn theo gợi ý

Kết quả phân đoạn thường là **mask** (mặt nạ): một ảnh cùng kích thước với ảnh gốc, trong đó mỗi điểm ảnh được đánh dấu là thuộc hay không thuộc vùng cần tách.

SAM là mô hình **promptable** (điều khiển được bằng gợi ý). **Prompt** (gợi ý) là thông tin bạn đưa vào để nói rằng mình quan tâm chỗ nào. Ý tưởng này giống các mô hình ngôn ngữ như GPT hay Bard: cùng một mô hình, đổi lời nhắc thì đổi việc được làm. Khác biệt là SAM xử lý ảnh, và đầu ra của nó là mask chứ không phải văn bản.

### 5.2. Các cách ra gợi ý

Trên trang demo của Meta, bạn tải lên một ảnh bất kỳ, kể cả ảnh SAM chưa từng thấy, rồi chọn một trong các cách sau.

| Cách dùng | Bạn làm gì | SAM trả về |
|---|---|---|
| **Point** (điểm) | Bấm vào một điểm, ví dụ trên khuôn mặt | Mask của vùng liên quan, ví dụ khuôn mặt |
| **Bounding box** (hộp giới hạn) | Vẽ khung quanh một vật thể | Mask của vật thể trong khung |
| Nhiều mức (multi-layer view) | Bấm một điểm ở chỗ có nhiều cách hiểu | Nhiều mask ứng với các mức khác nhau |
| Tự động | Một thao tác, không chỉ điểm nào | Mask cho tất cả các đối tượng mà mô hình tìm được |

SAM **không gắn nhãn** đối tượng. Nó cho biết "vùng này là một khối riêng", không cho biết khối đó là chó, ghế hay khối u. Vì vậy SAM thường là một bước trong **pipeline** (chuỗi xử lý), đi cùng một mô hình **object detection** (phát hiện đối tượng), một bộ phân loại hoặc tác vụ xử lý ảnh khác.

### 5.3. Mô hình nền tảng

Mục tiêu chính của Meta là xây dựng một **foundation model** (mô hình nền tảng) cho phân đoạn ảnh. Đó là mô hình được huấn luyện trên lượng dữ liệu cực lớn và có thể điều chỉnh cho nhiều tác vụ khác nhau. Các ví dụ hay được nhắc là BERT, CLIP, GPT-4 và Bard (Bard là tên một trợ lý trò chuyện chạy trên mô hình ngôn ngữ lớn, sau đổi tên thành Gemini).

| Tiêu chí | Mô hình phân đoạn chuyên biệt | SAM |
|---|---|---|
| Đối tượng xử lý được | Các lớp đã định trước khi huấn luyện | Vùng bất kỳ được gợi ý |
| Đầu vào | Ảnh | Ảnh và gợi ý |
| Tên lớp của vùng | Thường có | Không có |
| Gặp loại ảnh mới | Thường phải huấn luyện thêm | Thử ngay được, chất lượng cần kiểm tra |

### 5.4. Ba thành phần của kiến trúc

```mermaid
flowchart LR
    A["Ảnh đầu vào"] --> B["Image Encoder"]
    B --> C["Embedding của ảnh"]
    D["Gợi ý: điểm, hộp, mask"] --> E["Prompt Encoder"]
    C --> F["Mask Decoder"]
    E --> F
    F --> G["Các mask và điểm tin cậy"]
```

- **Image Encoder** (bộ mã hóa ảnh): biến ảnh thành embedding. SAM dùng một **Vision Transformer** (ViT, mạng Transformer cho ảnh) cỡ lớn. Đây là bước nặng nhất về tính toán, chỉ chạy **một lần** cho mỗi ảnh.
- **Prompt Encoder** (bộ mã hóa gợi ý): biến điểm, hộp, mask có sẵn hoặc văn bản thành embedding.
- **Mask Decoder** (bộ giải mã mặt nạ): kết hợp embedding của ảnh và của gợi ý để tạo mask. Phần này nhỏ và nhẹ.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Embedding của ảnh trong SAM không phải một vector duy nhất. Nó là một bản đồ đặc trưng hai chiều, mỗi vị trí có một vector, nên vẫn giữ được thông tin "cái gì nằm ở đâu".
> Gợi ý văn bản mới được bài báo SAM thử nghiệm ở mức khảo sát, dựa trên CLIP. Mã và trọng số SAM được phát hành chỉ nhận điểm, hộp và mask.

### 5.5. Xử lý sự mơ hồ

Một cú bấm lên áo có thể nghĩa là cái túi trên áo, cả cái áo, hoặc cả người. Tương tự, bấm lên mặt có thể là muốn lấy khuôn mặt hay toàn thân. Nếu buộc trả về đúng một mask, mô hình dễ đưa ra một kết quả lưng chừng giữa các cách hiểu.

SAM giải quyết bằng cách dự đoán **nhiều mask hợp lệ** (thường là ba, ứng với toàn thể, bộ phận và bộ phận con), mỗi mask kèm một **confidence score** (điểm tin cậy). Điểm này là ước lượng của mô hình về độ khớp của mask. Bạn hoặc chương trình chọn mask phù hợp với mục đích.

### 5.6. Data Engine và bộ dữ liệu SA-1B

Ảnh trên mạng rất nhiều, nhưng mask thì hiếm vì tô tay tốn công. Meta giải quyết bằng **Data Engine**: mô hình giúp gán nhãn, dữ liệu mới lại được dùng để cải thiện mô hình. Quá trình có ba giai đoạn (số liệu theo tài liệu khóa học).

| Giai đoạn | Ai làm gì | Kết quả |
|---|---|---|
| **Assisted Manual** (hỗ trợ thủ công) | Đội ngũ chuyên gán nhãn tô đối tượng, có mô hình phân đoạn ban đầu hỗ trợ | 4 triệu mask từ 120.000 ảnh |
| **Semi-automatic** (bán tự động) | Người nhận ảnh đã có sẵn một số mask và bổ sung các đối tượng còn thiếu | Thêm 5,9 triệu mask, trung bình mỗi ảnh tăng từ 44 lên 72 mask |
| **Fully Automatic** (tự động hoàn toàn) | SAM được gợi ý bằng lưới 32×32 điểm để tự tạo mask | 1,1 tỷ mask trên 11 triệu ảnh độ phân giải cao |

Kết quả là bộ dữ liệu **SA-1B**. Theo tài liệu khóa học, nó lớn hơn các bộ dữ liệu phân đoạn trước đó khoảng 6 lần về số ảnh và 400 lần về số mask. Meta đã công bố công khai bộ dữ liệu này.

## 6. Giải thích chi tiết

### Vì sao tách bộ mã hóa ảnh khỏi bộ giải mã

Người dùng thường bấm nhiều lần trên cùng một ảnh. Ảnh không đổi, chỉ gợi ý đổi. Vì vậy SAM dồn phần tính toán nặng vào Image Encoder, lưu embedding lại, rồi mỗi lần bấm chỉ chạy Prompt Encoder và Mask Decoder.

Giả sử mã hóa ảnh tốn 100 đơn vị công việc và mỗi lần giải mã tốn 1 đơn vị. Đây là số giả định để dễ hình dung. Với 10 cú bấm, tính tay được:

$$100 + 10 \times 1 = 110 \quad \text{so với} \quad 10 \times (100 + 1) = 1010$$

Đoạn mã sau cho thấy đúng cấu trúc đó trong gói `segment_anything`. Nó cần một ảnh và tệp trọng số ViT-B đã tải về.

```python
import cv2
import numpy as np
from segment_anything import sam_model_registry, SamPredictor

sam = sam_model_registry["vit_b"](checkpoint="sam_vit_b_01ec64.pth")
predictor = SamPredictor(sam)

image = cv2.cvtColor(cv2.imread("anh.jpg"), cv2.COLOR_BGR2RGB)
predictor.set_image(image)  # phần nặng, chạy một lần

for x, y in [(100, 150), (300, 200)]:
    masks, scores, _ = predictor.predict(
        point_coords=np.array([[x, y]]),
        point_labels=np.array([1]),  # 1 là điểm thuộc đối tượng
        multimask_output=True,
    )
    best_mask = masks[np.argmax(scores)]
```

### Zero-shot và prompt engineering

**Zero-shot** nghĩa là áp dụng mô hình cho một loại ảnh hoặc tác vụ mới mà không huấn luyện thêm cho nó. **Prompt engineering** ở đây là thiết kế gợi ý và khâu xử lý sau để biến khả năng phân đoạn chung thành lời giải cho việc khác.

Ví dụ tiêu biểu là **edge detection** (phát hiện cạnh). SAM không được huấn luyện trực tiếp cho việc này. Ta rải một lưới điểm lên ảnh, lấy các mask thu được, rồi rút đường biên của chúng và lọc bớt để có bản đồ cạnh.

### Tiềm năng

Một mô hình tách được vùng bất kỳ có thể làm thành phần cho nhiều hệ thống: tái dựng 3D (tách vật thể trên từng ảnh trước khi dựng hình), xử lý vật thể mới chưa có trong danh sách lớp, hay phân đoạn đối tượng qua các khung hình của video. Đây là các hướng nghiên cứu được mở ra, không phải việc SAM tự làm trọn vẹn.

> [!WARNING] Zero-shot có giới hạn
> Zero-shot không bảo đảm kết quả tốt trên mọi ảnh. Vật thể mảnh, biên mờ, ảnh y tế hoặc ảnh chuyên ngành có thể cho mask kém. Hãy kiểm tra trên chính dữ liệu của bạn trước khi dùng, và cân nhắc tinh chỉnh nếu cần.

> [!NOTE] Điểm tin cậy
> Điểm tin cậy cao chỉ nói rằng mô hình đánh giá mask đó khớp tốt với một vùng. Nó không nói đó là vùng bạn muốn. Mask cả người có thể được điểm cao hơn trong khi bạn chỉ cần cái áo.

### Cài đặt và thử nghiệm

Mã nguồn, trọng số SAM và bộ dữ liệu SA-1B đều được công bố công khai. Theo tài liệu khóa học, việc thiết lập để chạy trên máy cá nhân chỉ mất khoảng 5 phút. Thời gian thực tế phụ thuộc đường truyền, phần cứng và môi trường Python sẵn có.

> [!TIP] Bắt đầu gọn nhẹ
> Trọng số SAM có ba cỡ là ViT-B, ViT-L và ViT-H. Hãy thử ViT-B trước vì nhẹ nhất, rồi đổi sang cỡ lớn hơn nếu chất lượng chưa đủ. Trước khi dùng dữ liệu cho sản phẩm, hãy đọc điều khoản sử dụng đi kèm.

## 7. Ví dụ minh họa

Ví dụ minh họa: một cửa hàng muốn tách nền cho ảnh chụp đôi giày đặt trên bàn, bên cạnh có hộp đựng và một chậu cây.

1. **Chọn kiểu gợi ý.** Đặt một điểm lên chiếc giày bên trái. Lý do: đây là cách nhanh nhất để thử.
2. **Xem các mask trả về.** Có thể có mask phần đế, mask một chiếc giày, mask vùng lớn hơn. Lý do: một điểm không nói rõ bạn muốn mức nào.
3. **Làm rõ ý định.** Vẽ một hộp bao quanh cả đôi giày. Lý do: hộp cho biết phạm vi, nên ít mơ hồ hơn điểm.
4. **Sửa phần sai.** Nếu mask dính cả hộp đựng, thêm một điểm loại trừ (nhãn nền) lên hộp đó. Lý do: mô hình được biết thêm vùng nào không thuộc đối tượng.
5. **Gắn ý nghĩa.** Chương trình của cửa hàng tự ghi nhãn "giày" cho mask, hoặc dùng một mô hình phát hiện đối tượng. Lý do: SAM không đặt tên cho vùng.

Cả năm bước dùng chung một embedding của ảnh ở phía SAM, vì ảnh không thay đổi.

## 8. Thực hành

**Đề bài.** Giả sử bạn làm việc cho một trại rau và có ảnh chụp từ trên xuống một luống xà lách. Bạn cần đếm số cây và đo diện tích lá của từng cây theo số điểm ảnh. Hãy viết ra phương án dùng SAM.

- [ ] Chọn cách ra gợi ý và giải thích lý do.
- [ ] Nêu cách loại các mask không phải cây (đất, đá, ống nước).
- [ ] Nêu cách xử lý khi một cây bị tách thành nhiều mask lá.
- [ ] Nêu cách tính diện tích từ mask.
- [ ] Nêu cách kiểm tra kết quả có đáng tin không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- **Gợi ý:** nếu chưa biết vị trí cây, dùng chế độ tự động. Nếu đã có mô hình phát hiện cây, đưa từng hộp của nó làm gợi ý; cách này kiểm soát tốt hơn mức "cả cây".
- **Loại mask thừa:** SAM không có nhãn, nên cần thêm bộ lọc, chẳng hạn theo màu xanh, theo kích thước, hoặc một bộ phân loại nhỏ chạy trên từng vùng.
- **Cây bị chia nhỏ:** dùng hộp bao cả cây làm gợi ý, hoặc gộp các mask nằm trong cùng một hộp.
- **Diện tích:** đếm số điểm ảnh có giá trị đúng trong mask. Muốn đổi sang đơn vị thật thì cần vật chuẩn có kích thước đã biết trong ảnh.
- **Kiểm tra:** tô tay một tập ảnh nhỏ, so sánh mask và số cây với kết quả tự động, chú ý các cây chạm nhau.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phân đoạn với nhận diện** — SAM trả về hình dạng và vị trí của vùng, không trả về tên lớp.
- **Nhầm Image Encoder với Mask Decoder** — bộ mã hóa ảnh nặng và chạy một lần cho mỗi ảnh; bộ giải mã nhẹ và chạy lại theo từng gợi ý.
- **Nhầm nhiều mask với nhiều đối tượng** — ba mask từ một điểm thường là ba cách hiểu của cùng một cú bấm, không phải ba vật thể riêng.
- **Nhầm zero-shot với luôn chính xác** — zero-shot nói về việc không cần huấn luyện thêm để thử, không nói về chất lượng đạt được.

## 10. Giải thích bằng lời của bạn

1. SAM khác một mô hình phân đoạn chuyên biệt ở điểm nào?
2. Vì sao chỉ cần mã hóa ảnh một lần dù có nhiều gợi ý?
3. Vì sao trả về nhiều mask lại hợp lý khi người dùng chỉ bấm một điểm?
4. Data Engine giúp mô hình và dữ liệu cải thiện lẫn nhau như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Phát biểu nào mô tả đúng đầu ra của SAM khi người dùng bấm vào một con vật trong ảnh?

A. Tên loài của con vật kèm một hộp giới hạn bao quanh nó  
B. Một đoạn văn mô tả con vật và khung cảnh xung quanh nó  
C. Các mask của vùng liên quan, mỗi mask kèm điểm tin cậy  
D. Một ảnh mới trong đó con vật được vẽ lại rõ nét hơn  

**Đáp án:** C. **Giải thích:** SAM tạo mask và điểm tin cậy. A sai vì SAM không gắn nhãn lớp. B sai vì SAM không sinh văn bản. D sai vì SAM không tạo hay chỉnh sửa nội dung ảnh.

### Câu 2

Trong kiến trúc SAM, thành phần nào tốn tính toán nhất và chỉ cần chạy một lần cho mỗi ảnh?

A. Image Encoder  
B. Prompt Encoder cho điểm và hộp  
C. Mask Decoder kết hợp ảnh với gợi ý  
D. Bước chọn mask có điểm tin cậy cao nhất  

**Đáp án:** A. **Giải thích:** Image Encoder tính embedding của ảnh, sau đó được dùng lại cho mọi gợi ý. B và C là phần nhẹ, chạy lại theo gợi ý. D chỉ là phép so sánh vài con số.

### Câu 3

Những phát biểu nào đúng về SAM? (chọn nhiều)

A. Có thể nhận gợi ý là điểm hoặc hộp giới hạn  
B. Tự đặt tên lớp cho từng vùng mà nó tách ra  
C. Có thể trả về nhiều mask cho cùng một điểm  
D. Phải huấn luyện lại trước khi xử lý một ảnh mới  

**Đáp án:** A, C. **Giải thích:** SAM là mô hình điều khiển bằng gợi ý và dự đoán nhiều mask khi gợi ý mơ hồ. B sai vì SAM không gắn nhãn. D sai vì SAM áp dụng được ngay cho ảnh chưa từng thấy.

### Câu 4

Ở giai đoạn bán tự động của Data Engine, người gán nhãn làm công việc chính nào?

A. Tô mask cho mọi đối tượng từ một ảnh hoàn toàn trống  
B. Viết mô tả văn bản cho từng mask mà mô hình đã tạo  
C. Đặt lưới điểm thủ công lên ảnh để mô hình sinh mask  
D. Bổ sung các đối tượng còn thiếu trên ảnh đã có mask  

**Đáp án:** D. **Giải thích:** ảnh được điền sẵn một số mask, người gán nhãn tập trung vào phần còn thiếu. A gần với cách làm thủ công không có hỗ trợ. B không thuộc quy trình này. C sai vì lưới điểm được dùng ở giai đoạn tự động hoàn toàn, không đặt bằng tay.

### Câu 5

Đúng hay sai: SAM có thể được dùng cho phát hiện cạnh dù không được huấn luyện trực tiếp cho tác vụ đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** có thể gợi ý SAM bằng lưới điểm, rồi rút đường biên từ các mask thu được. Đây là một ví dụ về khả năng zero-shot.

### Câu 6

Giả sử một nhóm muốn chạy SAM ở chế độ tự động với lưới 32×32 điểm, mỗi điểm cho 3 mask ứng viên. Trước khi lọc, một ảnh có bao nhiêu mask ứng viên?

A. 1.024 mask ứng viên  
B. 3.072 mask ứng viên  
C. 96 mask ứng viên  
D. 9.216 mask ứng viên  

**Đáp án:** B. **Giải thích:** lưới có $32 \times 32 = 1024$ điểm, nhân 3 được 3.072. A mới là số điểm. C lấy $32 \times 3$, bỏ mất một chiều của lưới. D nhân thừa thêm một lần 3.

### Câu 7

Giả sử bạn bấm một điểm lên cửa xe nhưng cần mask của cả chiếc xe, trong khi mask điểm cao nhất chỉ bao cánh cửa. Cách xử lý nào hợp lý nhất?

A. Huấn luyện lại Image Encoder chỉ với ảnh đang xử lý  
B. Luôn giữ mask điểm cao nhất vì điểm số phản ánh ý định  
C. Vẽ hộp bao quanh cả chiếc xe để làm gợi ý  
D. Bấm lại đúng điểm cũ nhiều lần cho đến khi mask lớn ra  

**Đáp án:** C. **Giải thích:** hộp cho mô hình biết phạm vi của đối tượng. A tốn công và không cần thiết. B sai vì điểm tin cậy không biết ý định của bạn. D không thêm thông tin mới nên không làm rõ được gợi ý.

### Câu 8

Vì sao việc tách SAM thành bộ mã hóa ảnh nặng và bộ giải mã mask nhẹ phù hợp với sử dụng tương tác? (tự luận ngắn)

**Đáp án:** Ảnh chỉ cần được mã hóa một lần, còn mỗi gợi ý mới chỉ chạy phần mã hóa gợi ý và giải mã mask vốn rất nhẹ. Nhờ vậy người dùng có thể bấm, xem kết quả và sửa nhiều lần mà không phải chờ tính lại toàn bộ ảnh.

## 12. Tóm tắt kiến thức

- SAM là mô hình nền tảng cho phân đoạn ảnh của Meta AI, điều khiển bằng gợi ý, tạo mask nhưng không gắn nhãn.
- Kiến trúc gồm Image Encoder chạy một lần cho mỗi ảnh, Prompt Encoder và Mask Decoder nhẹ.
- Khi gợi ý mơ hồ, SAM trả về nhiều mask hợp lệ kèm điểm tin cậy.
- SA-1B có 1,1 tỷ mask trên 11 triệu ảnh, được tạo qua ba giai đoạn từ hỗ trợ thủ công đến tự động hoàn toàn.
- Khả năng zero-shot cho phép thử SAM trên ảnh và tác vụ mới, nhưng vẫn phải kiểm tra chất lượng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa "Segment Anything: SAM và SAM 2 cho phân đoạn ảnh và video".
- Nên đọc thêm: bài báo "Segment Anything" (2023) của Meta AI; kho mã segment-anything; các khái niệm Vision Transformer, Masked Autoencoder, CLIP, Intersection over Union.

## 14. Bài học tiếp theo

Tiếp theo: [Dùng SAM: tạo mask tự động, theo điểm và theo hộp](./02-dung-sam-tao-mask-tu-dong-theo-diem-va-theo-hop.md). Bạn đã biết SAM làm gì và gồm những phần nào; bài tiếp theo biến điều đó thành mã chạy được trên ảnh của bạn.

<!-- KIEM-TRA: tỉ lệ "6 lần về số ảnh" của SA-1B được giữ theo tài liệu khóa học; phép so sánh trong bài báo SAM có thể dùng mốc khác (11 lần số ảnh so với Open Images), nên đối chiếu lại. -->
