---
id: "sam--06"
title: "Quy trình gán nhãn dữ liệu với SAM"
description: "Sau bài này bạn thiết kế được quy trình gán nhãn mask có SAM hỗ trợ, kiểm tra chất lượng bằng IoU và Dice, và biết khi nào cần fine-tune hoặc đổi mô hình."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["segment-anything", "sam", "gan-nhan-du-lieu", "kiem-tra-chat-luong", "iou-dice"]
objectives:
  - "Mô tả được các bước của quy trình SAM tạo mask nháp, người sửa và kiểm tra chất lượng"
  - "Tính được IoU và Dice của hai mask và giải thích ý nghĩa của kết quả"
  - "Lựa chọn được cách xử lý đối tượng mảnh, trong suốt và chồng lấp"
  - "Đánh giá được khi nào cần fine-tune, dùng mô hình chuyên biệt, và các ràng buộc về giấy phép, quyền riêng tư"
prerequisites:
  - "Bài trước: Kiến trúc bộ nhớ và triển khai SAM 2"
assessment: true
---

# Quy trình gán nhãn dữ liệu với SAM

> [!SUMMARY] Tóm tắt nhanh
> SAM vẽ mask rất nhanh, nhưng mask nháp chưa phải là nhãn đáng tin. Bài này chỉ cách ghép mô hình, người sửa và bước kiểm tra thành một quy trình tạo dữ liệu dùng được.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Muốn huấn luyện một mô hình phân đoạn, bạn cần nhiều ảnh có **mask** (mặt nạ đánh dấu từng pixel thuộc đối tượng). Vẽ tay đường viền cho từng vật rất chậm và mỗi người lại vẽ hơi khác nhau. SAM và SAM 2 có thể đề xuất mask từ vài cú nhấp chuột, nên công việc chuyển từ "vẽ từ đầu" sang "kiểm tra và sửa". Bài này nằm cuối Module 2, dùng lại cách gợi ý bằng điểm, hộp và khả năng theo dõi qua video để xây một quy trình gán nhãn hoàn chỉnh.

## 2. Mục tiêu học tập

- [ ] Mô tả được các bước của quy trình SAM tạo mask nháp, người sửa và kiểm tra chất lượng.
- [ ] Tính được IoU và Dice của hai mask và giải thích ý nghĩa của kết quả.
- [ ] Lựa chọn được cách xử lý đối tượng mảnh, trong suốt và chồng lấp.
- [ ] Đánh giá được khi nào cần fine-tune, dùng mô hình chuyên biệt, và các ràng buộc về giấy phép, quyền riêng tư.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Kiến trúc bộ nhớ và triển khai SAM 2](./02-kien-truc-bo-nho-va-trien-khai-sam-2.md) trước.

Hai điều cần nhớ:

- **Prompt** (gợi ý) là điểm, hộp hoặc mask bạn đưa vào để chỉ cho mô hình biết cần tách vật nào. Điểm có thể mang nhãn "thuộc vật" hoặc "thuộc nền".
- SAM 2 có bộ nhớ, nên mask ở một khung hình video có thể được lan truyền sang các khung khác.

## 4. Thử đoán trước

1. Nếu mô hình chấm một mask điểm rất cao, bạn có cần nhìn lại mask đó không?
2. Một sợi dây điện dày 2 pixel bị vẽ lệch 1 pixel. Theo bạn, mức trùng khớp còn cao hay thấp?
3. Ảnh có một cái cốc thủy tinh đặt trước quyển sách. Pixel nhìn xuyên qua cốc nên thuộc về nhãn nào?

## 5. Kiến thức cốt lõi

### 5.1. Vòng quy trình gán nhãn

Ý tưởng trung tâm là **human-in-the-loop** (con người tham gia trong vòng lặp): mô hình làm phần nặng, con người quyết định đúng sai.

```mermaid
flowchart TD
    A["Viết hướng dẫn gán nhãn"] --> B["Chọn ảnh hoặc video"]
    B --> C["SAM tạo mask nháp"]
    C --> D["Người sửa và gán lớp"]
    D --> E["Kiểm tra chất lượng"]
    E -->|"Chưa đạt"| D
    E -->|"Đạt"| F["Lưu vào bộ dữ liệu"]
    F --> G["Fine-tune nếu cần"]
    G --> C
```

Bước đầu tiên hay bị bỏ qua nhất là viết hướng dẫn. Hướng dẫn phải trả lời trước các câu hỏi: có những lớp nào, phần bị che có vẽ không, lỗ bên trong vật có trừ ra không, vật nhỏ đến mức nào thì bỏ qua.

SAM chỉ cho biết **hình dạng** của vùng. Nó không tự đặt tên lớp như "ốc vít" hay "vết nứt". Tên lớp do người gán, hoặc do một mô hình phân loại khác đề xuất.

### 5.2. Tạo mask nháp

Có ba cách lấy mask nháp:

| Cách tạo nháp | Người làm gì | Hợp khi | Điểm yếu |
|---|---|---|---|
| Tạo mask tự động | Chọn, gộp, xóa mask rồi gán lớp | Ảnh có nhiều vật, cần gán gần hết | Nhiều mask thừa hoặc vỡ thành mảnh |
| Gợi ý bằng hộp | Vẽ hộp quanh từng vật | Vật rời nhau, hoặc đã có hộp từ bộ phát hiện | Hộp chứa vật khác dễ gây lấn mask |
| Gợi ý bằng điểm | Nhấp điểm thuộc vật và điểm thuộc nền | Sửa lỗi cục bộ, vật hình dạng phức tạp | Tốn nhiều thao tác nếu vật rất nhiều |

Đoạn mã sau tạo nháp cho một vật bằng SAM 2. Tên file cấu hình và trọng số phụ thuộc phiên bản bạn tải về.

```python
import numpy as np
from PIL import Image
from sam2.build_sam import build_sam2
from sam2.sam2_image_predictor import SAM2ImagePredictor

model_cfg = "configs/sam2.1/sam2.1_hiera_l.yaml"
checkpoint = "checkpoints/sam2.1_hiera_large.pt"
predictor = SAM2ImagePredictor(build_sam2(model_cfg, checkpoint))

image = np.array(Image.open("anh.jpg").convert("RGB"))
predictor.set_image(image)

masks, scores, _ = predictor.predict(
    box=np.array([100, 80, 420, 360]),  # x1, y1, x2, y2
    multimask_output=True,
)
draft = masks[np.argmax(scores)].astype(bool)
```

Với video, dùng `build_sam2_video_predictor`: gợi ý ở một khung, lan truyền, rồi sửa ở những khung mask bắt đầu trôi. Cách này đỡ phải gán từng khung một.

### 5.3. Người sửa mask

Thứ tự sửa nên đi từ rẻ đến đắt:

1. Mask chọn sai mức (cả người thay vì chiếc áo): đổi sang một trong các mask ứng viên khác.
2. Mask thiếu một phần: thêm điểm thuộc vật vào đúng chỗ thiếu.
3. Mask lấn ra nền: thêm điểm thuộc nền vào chỗ lấn.
4. Vẫn sai ở chi tiết nhỏ: dùng cọ và tẩy để sửa tay.

Đặt ra một giới hạn, ví dụ sau vài lần nhấp mà mask chưa ổn thì chuyển sang vẽ tay. Cố ép mô hình có thể tốn công hơn tự vẽ.

### 5.4. Đo chất lượng bằng IoU và Dice

Gọi $A$ là tập pixel của mask cần kiểm tra và $B$ là mask tham chiếu do người có chuyên môn duyệt.

**IoU** (Intersection over Union, tỉ số giao trên hợp):

$$\text{IoU} = \frac{\vert A \cap B \vert}{\vert A \cup B \vert}$$

**Dice** (hệ số Dice):

$$\text{Dice} = \frac{2\,\vert A \cap B \vert}{\vert A \vert + \vert B \vert}$$

Cả hai nằm trong khoảng từ 0 (không trùng pixel nào) đến 1 (trùng hoàn toàn).

Ví dụ tính tay: $A$ có 18 pixel, $B$ có 20 pixel, phần chung là 16 pixel.

- Hợp: $18 + 20 - 16 = 22$ pixel.
- $\text{IoU} = 16 / 22 \approx 0{,}727$.
- $\text{Dice} = 32 / 38 \approx 0{,}842$.

Hai số khác nhau dù cùng một cặp mask. Chúng liên hệ theo công thức $\text{Dice} = \frac{2\,\text{IoU}}{1 + \text{IoU}}$, nên Dice không bao giờ nhỏ hơn IoU. Vì vậy, khi đặt ngưỡng phải ghi rõ đang dùng thước đo nào.

```python
import numpy as np

def iou_dice(a, b):
    a, b = a.astype(bool), b.astype(bool)
    inter = np.logical_and(a, b).sum()
    total = a.sum() + b.sum()
    if total == 0:
        return 1.0, 1.0  # quy ước: cả hai mask đều rỗng
    return inter / (total - inter), 2 * inter / total
```

## 6. Giải thích chi tiết

### 6.1. Tổ chức kiểm tra chất lượng

Không phải ảnh nào cũng có mask tham chiếu. Một cách làm thực tế gồm ba lớp:

- **Tập chuẩn:** vài ảnh được chuyên gia gán kỹ, trộn vào công việc hằng ngày. So mask của người gán với tập này bằng IoU hoặc Dice.
- **Gán trùng:** hai người gán độc lập cùng một số ảnh. IoU thấp giữa hai người thường cho thấy hướng dẫn còn mơ hồ.
- **Soát bằng mắt:** người thứ hai xem mẫu ngẫu nhiên và các ca khó, để bắt lỗi sai lớp hoặc bỏ sót vật.

IoU giữa mask cuối và mask nháp chỉ cho biết người đã sửa nhiều hay ít. Nó không chứng minh mask đúng. Nếu người gán bấm "chấp nhận" mà không nhìn, con số này vẫn bằng 1.

> [!WARNING] Điểm số tự chấm
> Giá trị `scores` mà SAM trả về là IoU do mô hình tự dự đoán, không phải IoU đo với nhãn thật. Dùng nó để xếp thứ tự xem lại thì được, dùng nó để thay người duyệt thì không.

### 6.2. Ba loại đối tượng khó

**Đối tượng mảnh** (dây điện, cành cây, mạch máu). Mask nháp thường đứt đoạn hoặc phình to. IoU cũng rất nhạy ở đây. Tính tay: dải ngang rộng 2 pixel, dài 100 pixel, bị lệch dọc 1 pixel. Phần chung là 100, hợp là 300, nên IoU chỉ khoảng 0,33. Trong khi đó hình vuông cạnh 100 pixel lệch ngang 1 pixel có IoU là $9900 / 10100 \approx 0{,}98$.

Cách xử lý: cắt vùng quanh vật và phóng to trước khi gợi ý, đặt nhiều điểm dọc theo vật, sửa bằng cọ nhỏ. Khi đánh giá, nên kiểm tra thêm độ khớp đường biên hoặc độ liền mạch.

**Đối tượng trong suốt hoặc phản chiếu** (kính, nước, chai nhựa). Đường biên mờ, và pixel nhìn thấy có thể là của vật phía sau. Không có đáp án đúng tự nhiên, nên hướng dẫn phải quy định. Ví dụ minh họa: một dự án cho robot gắp cốc quy định toàn bộ thân cốc thuộc nhãn "cốc", kể cả phần nhìn xuyên thấy nền.

**Đối tượng chồng lấp.** Cần chọn một trong hai quy ước và giữ nhất quán:

- **Visible mask** (mask phần nhìn thấy): mỗi vật chỉ gồm pixel đang thấy.
- **Amodal mask** (mask toàn thể): vẽ cả phần bị che theo phỏng đoán.

SAM chủ yếu tách theo phần nhìn thấy, nên mask toàn thể thường phải vẽ thêm bằng tay. Mỗi vật nên được lưu thành một mask riêng, vì một ảnh nhãn duy nhất chỉ giữ được một giá trị cho mỗi pixel.

### 6.3. Khi nào fine-tune hoặc dùng mô hình chuyên biệt

**Fine-tune** (tinh chỉnh) là huấn luyện tiếp mô hình có sẵn trên dữ liệu của bạn. Hãy nghĩ đến nó khi, sau khi đã thử nhiều kiểu gợi ý:

- cùng một loại lỗi lặp đi lặp lại và người gán phải sửa phần lớn mask;
- ảnh khác xa ảnh đời thường, như ảnh hiển vi, ảnh vệ tinh, ảnh nhiệt, ảnh y tế;
- "đối tượng" cần tách được định nghĩa bằng kiến thức chuyên môn chứ không bằng đường biên rõ ràng.

Với ảnh y tế, ranh giới tổn thương có thể rất mờ và người duyệt cần có chuyên môn. Lựa chọn gồm biến thể đã tinh chỉnh cho miền này như **MedSAM**, hoặc mô hình phân đoạn chuyên biệt như **nnU-Net**. Nếu lớp cần tách cố định và bạn muốn chạy hoàn toàn tự động, mô hình chuyên biệt thường hợp hơn vì SAM cần gợi ý. Dù chọn gì, hãy so sánh trên cùng một tập kiểm thử tách riêng.

Cách làm này có thể lặp: nhãn đã duyệt dùng để tinh chỉnh, mô hình tốt hơn cho nháp tốt hơn. Meta cũng xây dữ liệu cho SAM 2 theo kiểu đó, gọi là **data engine** (cỗ máy dữ liệu): dùng SAM hỗ trợ gán video, huấn luyện SAM 2 trên dữ liệu thu được, rồi dùng chính SAM 2 để gán nhanh hơn. Theo tài liệu khóa học, hiệu suất gán nhãn tăng khoảng 8 lần. Đây là con số công bố trong bối cảnh của Meta, không phải mức bạn chắc chắn đạt được.

### 6.4. Giấy phép và quyền riêng tư

Mã nguồn và trọng số của SAM và SAM 2 được Meta phát hành theo giấy phép Apache 2.0. Bộ dữ liệu có điều khoản riêng: SA-1B giới hạn cho mục đích nghiên cứu, còn SA-V dùng giấy phép CC BY 4.0. Biến thể tinh chỉnh của bên thứ ba và công cụ gán nhãn có thể có điều khoản khác. Hãy đọc giấy phép của đúng phiên bản bạn dùng, và kiểm tra cả quyền sử dụng ảnh đầu vào.

Ảnh có khuôn mặt, biển số xe, giấy tờ hay hồ sơ bệnh án là dữ liệu nhạy cảm. Cần có cơ sở hợp pháp hoặc sự đồng ý để dùng, che hoặc bỏ thông tin định danh, giới hạn người được truy cập, và tuân thủ quy định nơi bạn làm việc.

> [!TIP] Chạy tại chỗ
> Vì có trọng số công khai, bạn có thể chạy SAM trên máy của mình thay vì tải ảnh nhạy cảm lên dịch vụ bên ngoài. Vẫn cần bảo vệ máy và file nhãn.

## 7. Ví dụ minh họa

Giả sử một xưởng cần dữ liệu để phát hiện vết xước trên nắp chai nhựa trong.

**Bước 1. Viết quy tắc.** Có hai lớp: "nắp" và "vết xước". Vết xước nằm trong nắp nên mỗi loại lưu mask riêng. Lý do: tránh lớp này ghi đè lớp kia.

**Bước 2. Làm thử một lô nhỏ.** Hai người cùng gán vài chục ảnh. Họ thấy mask "nắp" rất khớp nhau, còn "vết xước" lệch nhiều. Lý do cần bước này: phát hiện chỗ mơ hồ trước khi gán hàng loạt.

**Bước 3. Tạo nháp.** Dùng hộp cho nắp. Với vết xước, cắt và phóng to vùng nắp rồi nhấp nhiều điểm. Lý do: vết xước mảnh, chiếm rất ít pixel trên ảnh gốc.

**Bước 4. Sửa.** Vết nào SAM bắt không được thì vẽ bằng cọ. Vệt phản sáng bị nhận nhầm thì xóa. Lý do: trên nhựa trong, phản sáng trông rất giống vết xước.

**Bước 5. Kiểm tra.** Một mask vết xước có 18 pixel, mask chuẩn có 20 pixel, chung 16 pixel, cho IoU khoảng 0,73 và Dice khoảng 0,84. Nhóm quyết định ngưỡng riêng cho lớp mảnh, đồng thời soát bằng mắt. Lý do: áp cùng ngưỡng của lớp "nắp" sẽ loại nhầm nhiều mask chấp nhận được.

**Bước 6. Cải tiến.** Nếu người gán vẫn phải vẽ tay phần lớn vết xước, nhóm dùng nhãn đã duyệt để thử tinh chỉnh SAM 2 hoặc một mô hình phân đoạn chuyên biệt.

## 8. Thực hành

**Đề bài.** Bạn cần gán nhãn ảnh kệ hàng: các chai thủy tinh đứng chồng lấp nhau, một số có dây treo nhãn giá rất mảnh. Hãy:

1. Viết 3 quy tắc gán nhãn.
2. Chọn cách tạo mask nháp.
3. Tính IoU và Dice khi mask nháp có 50 pixel, mask chuẩn có 40 pixel, phần chung là 36 pixel.

Checklist tự kiểm:

- [ ] Quy tắc nói rõ cách xử lý phần thủy tinh trong suốt.
- [ ] Quy tắc chọn mask nhìn thấy hoặc mask toàn thể.
- [ ] Có cách xử lý riêng cho dây mảnh.
- [ ] Tính đúng phần hợp trước khi tính IoU.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Quy tắc (một phương án hợp lý):** thân chai trong suốt vẫn thuộc nhãn "chai"; chỉ vẽ phần nhìn thấy, chai phía trước sở hữu pixel chồng lấp; dây treo là lớp riêng, không gộp vào chai.

**Tạo nháp:** vẽ hộp cho từng chai, thêm điểm thuộc nền vào chai bên cạnh nếu mask lấn sang. Với dây treo, phóng to vùng ảnh, nhấp nhiều điểm, sửa bằng cọ.

**Tính tay:** hợp $= 50 + 40 - 36 = 54$. $\text{IoU} = 36 / 54 \approx 0{,}667$. $\text{Dice} = 72 / 90 = 0{,}8$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm điểm tự chấm của SAM với chất lượng thật** — điểm tự chấm không cần nhãn tham chiếu; IoU thật thì phải so với mask đã được duyệt.
- **Nhầm IoU với Dice** — Dice đếm phần chung hai lần và chia cho tổng hai diện tích; IoU chia phần chung cho phần hợp.
- **Nhầm mask nhìn thấy với mask toàn thể** — hỏi xem pixel bị che có được tính cho vật phía sau không, và ghi câu trả lời vào hướng dẫn.
- **Nhầm mã nguồn mở với dữ liệu dùng tự do** — giấy phép của mô hình không cấp cho bạn quyền dùng ảnh của người khác.

## 10. Giải thích bằng lời của bạn

1. Quy trình gán nhãn có SAM khác gì so với vẽ tay từ đầu, và con người còn giữ vai trò nào?
2. Vì sao cùng một độ lệch 1 pixel lại gây hại cho vật mảnh nhiều hơn vật lớn?
3. Trong dự án bạn hình dung, quy ước nào cho vật trong suốt và vật chồng lấp là hợp lý?
4. Dấu hiệu nào khiến bạn quyết định tinh chỉnh mô hình thay vì tiếp tục sửa tay?

## 11. Câu hỏi ôn tập

### Câu 1

Trong quy trình gán nhãn có SAM hỗ trợ, việc nào nên làm trước khi gán hàng loạt?

A. Tinh chỉnh mô hình trên toàn bộ ảnh chưa có nhãn nào  
B. Đặt ngưỡng cho điểm tự chấm rồi tự động nhận mọi mask vượt ngưỡng  
C. Viết hướng dẫn gán nhãn và làm thử trên một lô nhỏ  
D. Chạy tạo mask tự động và lưu tất cả làm nhãn chính thức  

**Đáp án:** C. **Giải thích:** Hướng dẫn và lô thử giúp phát hiện chỗ mơ hồ sớm. A sai vì tinh chỉnh có giám sát cần nhãn. B sai vì điểm tự chấm không thay được người duyệt. D sai vì mask tự động còn thừa, thiếu và chưa có lớp.

### Câu 2

Một mask dự đoán có 40 pixel, mask tham chiếu có 50 pixel, phần chung là 30 pixel. IoU bằng bao nhiêu?

A. 0,50  
B. 0,60  
C. 0,67  
D. 0,75  

**Đáp án:** A. **Giải thích:** Hợp bằng 40 + 50 − 30 = 60, nên IoU = 30 / 60 = 0,50. B là phần chung chia cho diện tích tham chiếu. C là giá trị Dice. D là phần chung chia cho diện tích dự đoán.

### Câu 3

Mask nháp của một chiếc cốc lấn sang mặt bàn bên cạnh. Cách sửa nào nên thử trước?

A. Thêm một điểm thuộc vật vào đúng vùng mặt bàn bị lấn  
B. Thêm một điểm thuộc nền vào đúng vùng mặt bàn bị lấn  
C. Mở rộng hộp gợi ý để bao thêm nhiều phần mặt bàn hơn  
D. Giữ nguyên mask nếu điểm tự chấm của mô hình đang cao  

**Đáp án:** B. **Giải thích:** Điểm thuộc nền báo cho mô hình loại vùng đó. A làm mô hình càng giữ vùng lấn. C đưa thêm nền vào gợi ý. D bỏ qua lỗi đã nhìn thấy.

### Câu 4

Những trường hợp nào là lý do hợp lý để cân nhắc tinh chỉnh hoặc dùng mô hình chuyên biệt? (chọn nhiều)

A. Người gán phải sửa cùng một loại lỗi trên phần lớn ảnh dù đã đổi cách gợi ý  
B. Ảnh thuộc miền y tế có ranh giới mờ và kết quả thử trên tập kiểm thử chưa đạt yêu cầu  
C. Một ảnh duy nhất trong cả lô bị mask lỗi do ảnh đó chụp nhòe  
D. Cần tự động tách một tập lớp cố định mà không có người đưa gợi ý  

**Đáp án:** A, B, D. **Giải thích:** A và B cho thấy mô hình không hợp với dữ liệu. D cần khả năng tự nhận lớp, điều mà mô hình chuyên biệt làm tốt. C là lỗi đơn lẻ, sửa tay hoặc loại ảnh đó là đủ.

### Câu 5

Đúng hay sai: Với cùng một cặp mask có trùng một phần nhưng không trùng hoàn toàn, giá trị Dice lớn hơn giá trị IoU.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Vì Dice = 2·IoU / (1 + IoU), khi IoU nằm giữa 0 và 1 thì Dice lớn hơn IoU. Hai giá trị chỉ bằng nhau khi cùng bằng 0 hoặc 1.

### Câu 6

Giả sử công ty An Phát gán nhãn ảnh xe đỗ sát nhau theo quy ước mask phần nhìn thấy. Xe phía sau bị xe phía trước che một nửa. Mask của xe phía sau nên gồm gì?

A. Toàn bộ thân xe, gồm cả phần phỏng đoán phía sau xe trước  
B. Phần thân xe phía sau cộng với vùng đang bị xe trước che  
C. Một mask chung cho cả hai xe để không phải chia pixel  
D. Chỉ những pixel của xe phía sau đang nhìn thấy được  

**Đáp án:** D. **Giải thích:** Mask phần nhìn thấy chỉ tính pixel đang thấy của vật. A và B là cách làm của mask toàn thể. C làm mất thông tin về từng đối tượng riêng.

### Câu 7

Vì sao không nên dùng riêng một ngưỡng IoU cao chung cho cả vật lớn và vật rất mảnh?

**Đáp án:** Với vật mảnh, chỉ lệch một hai pixel đã làm phần chung giảm mạnh so với phần hợp, nên IoU tụt dù mask vẫn chấp nhận được; vì vậy nên đặt ngưỡng theo từng loại vật và kiểm tra thêm đường biên hoặc soát bằng mắt.

## 12. Tóm tắt kiến thức

- Quy trình cơ bản: viết hướng dẫn, SAM tạo nháp, người sửa và gán lớp, kiểm tra, rồi lưu.
- IoU là giao chia hợp; Dice là hai lần giao chia tổng diện tích.
- Điểm tự chấm của mô hình không thay được so sánh với nhãn đã duyệt.
- Vật mảnh, trong suốt và chồng lấp cần quy ước rõ và cách kiểm tra riêng.
- Tinh chỉnh hoặc dùng mô hình chuyên biệt khi lỗi lặp lại có hệ thống hoặc miền ảnh khác xa ảnh đời thường.
- Luôn kiểm tra giấy phép của mô hình, dữ liệu, ảnh đầu vào và bảo vệ thông tin cá nhân.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Segment Anything: SAM và SAM 2 cho phân đoạn ảnh và video.
- Nên đọc thêm: bài báo "Segment Anything"; bài báo "SAM 2: Segment Anything in Images and Videos"; bài báo "Segment Anything in Medical Images" về MedSAM; bài báo về nnU-Net; tài liệu về chỉ số IoU và hệ số Dice; văn bản giấy phép Apache 2.0 và CC BY 4.0.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: SAM 2 và video](./04-on-tap-sam-2-va-video.md) để nối các ý về điểm mới của SAM 2, bộ nhớ video và quy trình gán nhãn thành một bức tranh chung.
