---
id: "dl4--14"
title: "IoU, non-max suppression và anchor box"
description: "Sau bài này bạn tính được IoU, chạy tay được non-max suppression và giải thích được cách anchor box giúp một ô lưới phát hiện nhiều đối tượng."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "object-detection", "yolo", "non-max-suppression", "anchor-box"]
objectives:
  - "Tính được IoU của hai hộp giới hạn và vận dụng ngưỡng IoU để đánh giá dự đoán"
  - "Liệt kê đúng thứ tự các bước của non-max suppression, kể cả khi có nhiều lớp"
  - "Giải thích cách gán đối tượng vào anchor box và xác định kích thước đầu ra"
  - "So sánh cách chọn anchor box bằng tay với cách dùng K-means"
prerequisites:
  - "Bài trước: Sliding window và ý tưởng YOLO"
assessment: true
---

# IoU, non-max suppression và anchor box

> [!SUMMARY] Tóm tắt nhanh
> IoU đo hai hộp trùng nhau đến đâu, non-max suppression xóa các phát hiện lặp, còn anchor box cho phép một ô lưới báo cáo nhiều đối tượng. Đây là ba mảnh ghép biến ý tưởng chia lưới thành một bộ phát hiện đối tượng dùng được.

## 1. Tổng quan

Với cách chia lưới của YOLO, mạng dự đoán cho mỗi ô xem có đối tượng hay không, hộp nằm đâu và thuộc lớp nào. Cách làm này để lại ba câu hỏi. Làm sao biết một hộp dự đoán là đúng? Làm gì khi nhiều hộp cùng chỉ vào một chiếc xe? Làm gì khi hai đối tượng có tâm rơi vào cùng một ô? Bài này trả lời lần lượt bằng IoU, non-max suppression và anchor box.

## 2. Mục tiêu học tập

- [ ] Tính được IoU của hai hộp giới hạn và vận dụng ngưỡng IoU để đánh giá dự đoán.
- [ ] Liệt kê đúng thứ tự các bước của non-max suppression, kể cả khi có nhiều lớp.
- [ ] Giải thích cách gán đối tượng vào anchor box và xác định kích thước đầu ra.
- [ ] So sánh cách chọn anchor box bằng tay với cách dùng K-means.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Sliding window và ý tưởng YOLO](./02-sliding-window-va-y-tuong-yolo.md) trước. Hai điều cần nhớ:

- **Bounding box** (hộp giới hạn) là hình chữ nhật bao quanh đối tượng, thường mô tả bằng tâm $(b_x, b_y)$, chiều cao $b_h$ và chiều rộng $b_w$.
- Trong cách chia lưới, một đối tượng được giao cho ô chứa **tâm** của nó. Mỗi ô xuất ra một vector gồm $p_c$ (có đối tượng hay không), bốn số của hộp và điểm của từng lớp.

## 4. Thử đoán trước

1. Một hộp dự đoán phủ kín chiếc xe nhưng to gấp bốn lần hộp thật. Nó có nên được tính là đúng không?
2. Ba ô cạnh nhau cùng báo "có ô tô" cho một chiếc xe. Bạn giữ hộp nào, bỏ hộp nào?
3. Một người đứng ngay trước ô tô, tâm hai đối tượng trùng một ô. Vector đầu ra của ô đó chứa được mấy đối tượng?

## 5. Kiến thức cốt lõi

### 5.1. IoU là gì

**IoU** (Intersection over Union, tỉ số giữa phần giao và phần hợp) đo độ trùng khớp giữa **predicted bounding box** (hộp dự đoán) và **ground-truth bounding box** (hộp thực tế do người gán nhãn).

$$\text{IoU} = \frac{\text{Diện tích phần giao}}{\text{Diện tích phần hợp}}$$

Cách tính gồm bốn bước:

1. Xác định hai hộp: hộp thực tế và hộp dự đoán.
2. Tính diện tích **phần giao**, tức vùng chung của cả hai hộp.
3. Tính diện tích **phần hợp**, tức vùng thuộc ít nhất một trong hai hộp. Công thức nhanh là tổng hai diện tích trừ phần giao, để vùng chung không bị đếm hai lần.
4. Chia phần giao cho phần hợp.

IoU nằm trong khoảng từ 0 đến 1. Hai hộp không chạm nhau cho IoU bằng 0, hai hộp trùng khít cho IoU bằng 1. IoU càng cao thì hộp dự đoán càng chính xác.

### 5.2. Ngưỡng IoU

Theo quy ước phổ biến, dự đoán vị trí được coi là đúng khi $\text{IoU} \geq 0.5$, và sai khi $\text{IoU} < 0.5$. Nếu muốn đánh giá khắt khe hơn, bạn chọn ngưỡng cao hơn, chẳng hạn 0.6 hoặc 0.7. Người ta hiếm khi dùng ngưỡng dưới 0.5.

Con số 0.5 chỉ là quy ước do con người đặt ra, không xuất phát từ lý thuyết nào.

IoU được dùng vào ba việc:

- **Đánh giá thuật toán**: đếm số lần thuật toán định vị đúng đối tượng.
- **Đo độ tương đồng** giữa hai hộp bất kỳ, không nhất thiết phải có hộp thực tế.
- **Cải thiện đầu ra** bằng kỹ thuật bổ sung, tiêu biểu là non-max suppression.

### 5.3. Non-max suppression

Mạng chạy trên mọi ô lưới, nên nhiều ô gần nhau có thể cùng tin rằng tâm của một đối tượng nằm trong ô mình. Kết quả là một chiếc xe bị báo nhiều lần.

**Non-max suppression**, viết tắt **NMS** (triệt tiêu các giá trị không cực đại), giữ lại hộp đáng tin nhất và bỏ những hộp chồng lấn nhiều với nó. Với một lớp đối tượng, thuật toán như sau:

```mermaid
flowchart TD
    A["Tất cả hộp dự đoán"] --> B["Bỏ hộp có điểm thấp hơn ngưỡng, ví dụ 0.6"]
    B --> C{"Còn hộp chưa xử lý?"}
    C -->|"Còn"| D["Chọn hộp điểm cao nhất và giữ làm kết quả"]
    D --> E["Xóa các hộp còn lại có IoU cao với hộp vừa chọn"]
    E --> C
    C -->|"Hết"| F["Trả về các hộp đã giữ"]
```

"IoU cao" cũng cần một ngưỡng cụ thể, thường là 0.5. Ở đây IoU so hai **hộp dự đoán** với nhau, không cần hộp thực tế.

Khi có nhiều lớp, chẳng hạn người đi bộ, ô tô và xe máy, bạn chạy NMS **riêng cho từng lớp**. Ba lớp nghĩa là quy trình được thực hiện ba lần.

### 5.4. Anchor box

Khi mỗi ô chỉ có một vector đầu ra, nó chỉ mô tả được một đối tượng. Nếu người đi bộ và ô tô có tâm rơi vào cùng một ô, hệ thống buộc phải chọn một và mất thông tin về đối tượng kia.

**Anchor box** (hộp neo) là các hộp có hình dạng định trước. Mỗi ô lưới được cấp vài anchor box, mỗi anchor có một phần đầu ra riêng. Đối tượng được gán vào ô chứa tâm của nó **và** vào anchor có hình dạng giống nó nhất, đo bằng IoU.

Giả sử ảnh chia lưới 3×3, có 3 lớp. Đầu ra thay đổi như sau:

| Tiêu chí | Không dùng anchor box | Dùng 2 anchor box |
|---|---|---|
| Đối tượng được gán cho | Ô chứa tâm | Cặp gồm ô chứa tâm và anchor |
| Số giá trị mỗi ô | 8 | 16 |
| Kích thước $Y$ | 3 × 3 × 8 | 3 × 3 × 16, hay 3 × 3 × 2 × 8 |
| Số đối tượng tối đa mỗi ô | 1 | 2 |

Tám giá trị của mỗi anchor là $(p_c, b_x, b_y, b_h, b_w, c_1, c_2, c_3)$. Trong đó $p_c$ cho biết có đối tượng hay không, bốn số tiếp theo mô tả hộp, và $c_1, c_2, c_3$ ứng với người đi bộ, ô tô, xe máy.

## 6. Giải thích chi tiết

### 6.1. Vì sao chia cho phần hợp

Giả sử chỉ đo "phần giao chiếm bao nhiêu hộp thật". Một hộp dự đoán phủ cả bức ảnh sẽ đạt điểm tuyệt đối. Chia cho phần hợp thì phần thừa của hộp quá to làm mẫu số lớn lên, và điểm giảm. Hộp quá nhỏ cũng bị phạt vì phần giao nhỏ. Do đó IoU chỉ cao khi hộp dự đoán khớp cả vị trí lẫn kích thước.

IoU chỉ đo vị trí. Một hộp khít hoàn hảo nhưng gán nhãn "xe máy" cho ô tô vẫn là phát hiện sai.

### 6.2. Điểm số dùng trong NMS

Mỗi hộp cần một điểm để xếp hạng. Trong mô hình nhiều lớp, điểm của lớp $k$ thường được tính như sau:

$$\text{score}_k = p_c \times c_k$$

Ở đây $p_c$ là xác suất có đối tượng, $c_k$ là xác suất đối tượng đó thuộc lớp $k$, với điều kiện đã có đối tượng. Khi chỉ có một lớp, bạn dùng thẳng $p_c$ làm điểm.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu viết $P_c = P(\text{object}) \times C(\text{class})$. Theo ký hiệu chuẩn, $p_c$ chính là xác suất có đối tượng. Tích $p_c \times c_k$ là điểm tin cậy theo từng lớp, một đại lượng khác với $p_c$.

### 6.3. Chọn ngưỡng cho NMS

NMS không biết hai hộp chồng nhau là do một đối tượng bị báo hai lần hay do hai đối tượng đứng sát nhau. Nó chỉ nhìn IoU.

> [!WARNING] Cảnh báo
> Ngưỡng IoU quá thấp làm NMS xóa nhầm hộp của hai đối tượng đứng gần nhau. Ngưỡng quá cao lại để sót nhiều hộp lặp. Hãy thử vài giá trị trên tập kiểm định thay vì mặc nhiên tin vào 0.5.

Làm đúng thì NMS mang lại ba lợi ích: mỗi đối tượng chỉ được báo một lần, độ chính xác tăng vì bớt phát hiện thừa, và số hộp đầu ra giảm nên kết quả dễ dùng hơn. NMS là bước hậu xử lý, nó không làm mạng nhỏ đi.

### 6.4. Anchor box giúp gì và không giúp gì

Lợi ích đầu tiên là một ô giữ được nhiều đối tượng. Lợi ích thứ hai là **chuyên biệt hóa**: một số đầu ra chuyên học vật cao và mảnh như người đi bộ, số khác chuyên học vật rộng và to như ô tô. Điều này giúp tăng độ chính xác trên dữ liệu có nhiều hình dạng đối tượng.

Có hai trường hợp anchor box xử lý chưa tốt:

- **Số đối tượng trong một ô nhiều hơn số anchor**, ví dụ ba đối tượng với hai anchor. Cần một quy tắc mặc định, chẳng hạn giữ hai đối tượng có IoU cao nhất với hai anchor.
- **Hai đối tượng cùng hợp nhất với một anchor**. Cần một cơ chế phá vỡ thế hòa (tiebreaker), và một đối tượng có thể bị gán vào anchor kém hợp hơn hoặc bị bỏ.

### 6.5. Chọn hình dạng anchor box

Cách đơn giản là chọn bằng tay vài hình dạng hợp với dữ liệu, như một hộp cao mảnh cho người đi bộ và một hộp rộng cho ô tô.

Cách nâng cao là dùng **K-means clustering** (phân cụm K-means) để gom các hộp thực tế trong tập huấn luyện theo hình dạng, rồi lấy đại diện mỗi cụm làm anchor. Các phiên bản YOLO về sau, từ YOLOv2, dùng cách này với khoảng cách dựa trên $1 - \text{IoU}$.

> [!TIP] Mẹo
> Trước khi chọn số anchor, hãy vẽ biểu đồ phân tán chiều rộng và chiều cao của các hộp trong dữ liệu. Các đám điểm tách rời gợi ý bạn cần bao nhiêu hình dạng.

## 7. Ví dụ minh họa

### 7.1. Chạy tay NMS

Ví dụ minh họa: mạng trả về năm hộp cho lớp ô tô. Mỗi hộp ghi theo góc trên trái và góc dưới phải $(x_1, y_1, x_2, y_2)$. Dùng ngưỡng điểm 0.6 và ngưỡng IoU 0.5.

| Hộp | Tọa độ | Điểm |
|---|---|---|
| H1 | (1, 1, 5, 4) | 0.90 |
| H2 | (1.5, 1, 5.5, 4) | 0.80 |
| H3 | (7, 2, 11, 5) | 0.70 |
| H4 | (8, 2, 12, 5) | 0.65 |
| H5 | (3, 1, 7, 4) | 0.40 |

**Bước 1.** Bỏ H5 vì điểm 0.40 thấp hơn 0.6. Mạng không đủ tin vào hộp này.

**Bước 2.** Chọn H1 vì có điểm cao nhất, rồi so H1 với các hộp còn lại. Với H2, phần giao rộng 3.5 và cao 3, diện tích 10.5. Phần hợp là $12 + 12 - 10.5 = 13.5$. IoU tính tay khoảng 0.78, vượt 0.5, nên H2 bị xóa. H3 và H4 không chạm H1, IoU bằng 0, nên được giữ để xét tiếp.

**Bước 3.** Trong số còn lại, chọn H3. So với H4, phần giao là $3 \times 3 = 9$, phần hợp là $12 + 12 - 9 = 15$. IoU bằng 0.6, nên H4 bị xóa.

**Kết quả:** giữ H1 và H3, ứng với hai chiếc xe.

Đoạn mã sau làm đúng các bước trên:

```python
def iou(a, b):
    w = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = w * h
    area_a = (a[2] - a[0]) * (a[3] - a[1])
    area_b = (b[2] - b[0]) * (b[3] - b[1])
    union = area_a + area_b - inter
    return inter / union if union > 0 else 0.0

def nms(boxes, scores, score_thr=0.6, iou_thr=0.5):
    order = [i for i in range(len(boxes)) if scores[i] >= score_thr]
    order.sort(key=lambda i: scores[i], reverse=True)
    keep = []
    while order:
        best = order.pop(0)
        keep.append(best)
        order = [i for i in order if iou(boxes[best], boxes[i]) < iou_thr]
    return keep

boxes = [(1, 1, 5, 4), (1.5, 1, 5.5, 4), (7, 2, 11, 5),
         (8, 2, 12, 5), (3, 1, 7, 4)]
scores = [0.90, 0.80, 0.70, 0.65, 0.40]
print(nms(boxes, scores))  # chỉ số các hộp được giữ
```

Hàm `max(0, ...)` rất quan trọng: khi hai hộp rời nhau, hiệu tọa độ bị âm và phải đưa về 0.

### 7.2. Gán anchor cho người và ô tô

Giả sử một ô lưới chứa tâm của cả một người đi bộ và một ô tô. Kích thước tính theo cạnh ô, ghi dạng rộng × cao. Anchor 1 là 1 × 3, anchor 2 là 3 × 1.5. Người có hộp 0.8 × 2.6, ô tô có hộp 3.2 × 1.4.

Để so **hình dạng**, ta đặt hộp thật và anchor trùng tâm rồi tính IoU. Kết quả tính tay:

| Đối tượng | IoU với anchor 1 | IoU với anchor 2 | Gán vào |
|---|---|---|---|
| Người đi bộ | 0.69 | 0.22 | Anchor 1 |
| Ô tô | 0.23 | 0.88 | Anchor 2 |

Vector 16 giá trị của ô này có 8 số đầu mô tả người và 8 số sau mô tả ô tô. Cả hai đối tượng đều được giữ lại. Nếu ô chỉ có ô tô, phần của anchor 1 có $p_c = 0$ và 7 số còn lại không được tính vào hàm mất mát.

## 8. Thực hành

**Đề bài.**

1. Một lớp có ba hộp, ghi theo $(x_1, y_1, x_2, y_2)$: P = (0, 0, 4, 4) điểm 0.95; Q = (1, 0, 5, 4) điểm 0.85; R = (2, 0, 6, 4) điểm 0.75. Chạy NMS với ngưỡng điểm 0.6 và ngưỡng IoU 0.5.
2. Một mô hình dùng lưới 5×5, 3 anchor box và 4 lớp. Xác định kích thước của $Y$.

- [ ] Tính IoU của các cặp P–Q, P–R và Q–R.
- [ ] Ghi thứ tự hộp được chọn và hộp bị xóa.
- [ ] Tính số giá trị cho mỗi anchor, rồi cho mỗi ô.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Phần 1.** Mỗi hộp có diện tích 16.

- P và Q: giao $3 \times 4 = 12$, hợp $32 - 12 = 20$, IoU = 0.6.
- P và R: giao $2 \times 4 = 8$, hợp $32 - 8 = 24$, IoU khoảng 0.33.
- Q và R: giao 12, hợp 20, IoU = 0.6.

Chọn P trước và xóa Q. R chỉ có IoU 0.33 với P nên còn lại, sau đó được chọn. Kết quả là P và R. Dù Q và R trùng nhau nhiều, Q đã bị xóa nên không thể loại R.

**Phần 2.** Mỗi anchor có $1 + 4 + 4 = 9$ giá trị. Mỗi ô có $3 \times 9 = 27$ giá trị. Vậy $Y$ có kích thước 5 × 5 × 27, hay 5 × 5 × 3 × 9.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phần hợp với tổng hai diện tích** — tổng đếm phần giao hai lần, phải trừ đi một lần.
- **Nhầm IoU khi đánh giá với IoU trong NMS** — khi đánh giá, so hộp dự đoán với hộp thực tế; trong NMS, so các hộp dự đoán với nhau.
- **Nhầm NMS chung với NMS theo lớp** — nếu gộp mọi lớp, hộp người đứng trước xe có thể bị hộp ô tô xóa mất.
- **Nhầm anchor box với hộp dự đoán** — anchor là khuôn hình dạng định trước; hộp dự đoán gồm $b_x, b_y, b_h, b_w$ do mạng xuất ra và có thể khác anchor.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. IoU đo điều gì, và vì sao một hộp quá to không thể đạt IoU cao?
2. NMS giải quyết vấn đề gì, và vì sao phải chọn hộp điểm cao nhất trước?
3. Một đối tượng được gán vào ô và anchor box theo quy tắc nào?
4. Trong tình huống nào anchor box vẫn làm mất đối tượng?

## 11. Câu hỏi ôn tập

### Câu 1

Hộp thực tế có diện tích 12, hộp dự đoán có diện tích 8, phần giao của chúng có diện tích 4. IoU bằng bao nhiêu?

A. 0.20  
B. 0.25  
C. 0.33  
D. 0.50  

**Đáp án:** B. **Giải thích:** Phần hợp là 12 + 8 − 4 = 16, nên IoU = 4 / 16 = 0.25. A lấy giao chia cho tổng hai diện tích. C chia cho diện tích hộp thực tế. D chia cho diện tích hộp dự đoán.

### Câu 2

Trong non-max suppression cho một lớp, sau khi đã bỏ các hộp điểm thấp, thuật toán làm gì tiếp theo?

A. Lấy trung bình tọa độ của mọi hộp còn lại để tạo ra một hộp duy nhất  
B. Xóa mọi cặp hộp có chồng lấn, kể cả hộp điểm cao nhất trong cặp đó  
C. Chọn hộp điểm cao nhất, rồi xóa các hộp có IoU cao với nó  
D. Chọn hộp diện tích lớn nhất, rồi xóa các hộp nằm lọt bên trong nó  

**Đáp án:** C. **Giải thích:** NMS giữ hộp đáng tin nhất và loại các bản lặp của nó, rồi lặp lại. A không phải NMS vì NMS không trộn tọa độ. B làm mất luôn đối tượng. D xếp hạng theo diện tích, trong khi NMS xếp hạng theo điểm tin cậy.

### Câu 3

Những phát biểu nào đúng về anchor box? (chọn nhiều)

A. Cho phép một ô lưới phát hiện nhiều đối tượng có hình dạng khác nhau  
B. Bảo đảm không bao giờ bỏ sót đối tượng, dù một ô chứa bao nhiêu tâm  
C. Giúp từng phần đầu ra chuyên biệt hóa theo một kiểu hình dạng đối tượng  
D. Thay thế hoàn toàn non-max suppression trong bước xử lý kết quả dự đoán  

**Đáp án:** A, C. **Giải thích:** Mỗi anchor có phần đầu ra riêng nên A và C đúng. B sai vì số đối tượng có thể vượt số anchor, hoặc hai đối tượng cùng hợp một anchor. D sai vì nhiều ô vẫn có thể báo cùng một đối tượng.

### Câu 4

Đúng hay sai: Khi mô hình phát hiện người đi bộ, ô tô và xe máy, cách làm chuẩn là chạy non-max suppression một lần chung cho cả ba lớp, để hộp điểm cao nhất xóa mọi hộp chồng lấn bất kể lớp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** NMS được chạy riêng cho từng lớp. Chạy chung có thể khiến hộp của một người bị hộp ô tô chồng lấn xóa mất, dù đó là hai đối tượng khác nhau.

### Câu 5

Một mô hình chia ảnh thành lưới 4×4, dùng 3 anchor box mỗi ô và có 2 lớp. Mỗi anchor dự đoán một giá trị có đối tượng, bốn giá trị hộp và điểm của từng lớp. Kích thước đầu ra là bao nhiêu?

A. 4 × 4 × 7  
B. 4 × 4 × 10  
C. 4 × 4 × 18  
D. 4 × 4 × 21  

**Đáp án:** D. **Giải thích:** Mỗi anchor có 1 + 4 + 2 = 7 giá trị, ba anchor cho 21. A chỉ tính một anchor. B cộng 3 với 7. C dùng 6 giá trị mỗi anchor, tức thiếu một giá trị.

### Câu 6

Giả sử công ty An Phát đếm người trong ảnh. Khi hai người đứng sát nhau, mạng dự đoán đúng cả hai hộp với điểm cao, nhưng sau NMS chỉ còn một. Điều chỉnh nào hợp lý nhất để thử?

A. Tăng ngưỡng IoU của NMS  
B. Giảm ngưỡng IoU của NMS  
C. Tăng ngưỡng điểm tối thiểu của hộp  
D. Gộp thêm mọi lớp khác vào cùng một lần chạy NMS  

**Đáp án:** A. **Giải thích:** Hộp thứ hai bị xóa vì IoU với hộp thứ nhất vượt ngưỡng, nên tăng ngưỡng giúp nó được giữ. B làm việc xóa mạnh tay hơn. C chỉ loại thêm hộp. D tạo thêm nguy cơ xóa nhầm.

### Câu 7

Với 2 anchor box mỗi ô, tình huống nào sau đây vẫn khiến cách gán đối tượng gặp khó khăn?

A. Hai đối tượng khác hình dạng, mỗi đối tượng hợp với một anchor, cùng tâm ô  
B. Hai đối tượng cùng hình dạng nhưng có tâm nằm ở hai ô lưới khác nhau  
C. Hai đối tượng cùng tâm ô và đều hợp nhất với cùng một anchor box  
D. Một đối tượng duy nhất có tâm trong ô và hình dạng hơi lệch so với cả hai anchor  

**Đáp án:** C. **Giải thích:** Hai đối tượng tranh cùng một vị trí trong vector đầu ra nên cần quy tắc phá vỡ thế hòa. A là trường hợp anchor box xử lý tốt. B không xung đột vì mỗi ô có đầu ra riêng. D vẫn được gán vào anchor có IoU cao hơn.

### Câu 8

Câu tự luận: Vì sao dùng K-means trên các hộp thực tế có thể cho bộ anchor box tốt hơn chọn bằng tay?

**Đáp án:** K-means gom các hộp trong tập huấn luyện theo hình dạng, nên anchor thu được phản ánh đúng những hình dạng phổ biến của dữ liệu. Chọn bằng tay dựa vào phỏng đoán, dễ bỏ sót một nhóm hình dạng hoặc chọn hai anchor gần giống nhau.

## 12. Tóm tắt kiến thức

- IoU bằng diện tích giao chia diện tích hợp; ngưỡng 0.5 là quy ước thường dùng để coi một hộp là đúng.
- NMS bỏ hộp điểm thấp, rồi lặp: giữ hộp điểm cao nhất và xóa các hộp có IoU cao với nó.
- Khi có nhiều lớp, NMS chạy riêng cho từng lớp.
- Anchor box gán mỗi đối tượng cho một cặp ô lưới và hình dạng; với 2 anchor và 3 lớp, lưới 3×3 cho đầu ra 3 × 3 × 16.
- Anchor box vẫn gặp khó khi số đối tượng vượt số anchor hoặc hai đối tượng cùng hợp một anchor.
- Hình dạng anchor có thể chọn bằng tay hoặc bằng K-means.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: chỉ số Jaccard, mean Average Precision, Soft-NMS, bài báo YOLO9000 (YOLOv2), thuật toán K-means.

## 14. Bài học tiếp theo

Tiếp theo là [Thuật toán YOLO và region proposal](./04-thuat-toan-yolo-va-region-proposal.md). Bài đó ghép lưới, anchor box và NMS thành một thuật toán hoàn chỉnh, rồi so với hướng đề xuất vùng.
