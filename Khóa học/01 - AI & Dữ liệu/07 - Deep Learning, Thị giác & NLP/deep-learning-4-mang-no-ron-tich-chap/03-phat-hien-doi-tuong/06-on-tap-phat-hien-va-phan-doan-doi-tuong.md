---
id: "dl4--17"
title: "Ôn tập: Phát hiện và phân đoạn đối tượng"
description: "Sau bài này, bạn hệ thống lại được các khái niệm định vị, phát hiện và phân đoạn đối tượng, và tự kiểm tra bằng câu hỏi có giải thích."
order: 6
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "object-detection", "yolo", "u-net"]
objectives:
  - "Phân biệt định vị, phát hiện mốc, phát hiện đối tượng và phân đoạn ngữ nghĩa qua đầu ra của mạng"
  - "Tính được IoU, kết quả non-max suppression và kích thước tensor đầu ra của YOLO"
  - "So sánh sliding window, YOLO và các phương pháp region proposal"
  - "Giải thích vai trò của tích chập chuyển vị và kết nối tắt trong U-Net"
prerequisites:
  - "Bài trước: Phân đoạn ngữ nghĩa và U-Net"
assessment: true
---

# Ôn tập: Phát hiện và phân đoạn đối tượng

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của module thành một bản đồ, một bảng thuật ngữ và một đề tự kiểm tra. Nắm chắc đầu ra của từng bài toán là cách nhanh nhất để không lẫn các thuật toán với nhau.

## 1. Tổng quan

Module đi từ câu hỏi "ảnh này có gì" đến "vật nằm ở đâu" và "mỗi pixel thuộc về cái gì". Chặng đầu là định vị một đối tượng và phát hiện các điểm mốc. Chặng tiếp theo là phát hiện nhiều đối tượng bằng sliding window, YOLO và các phương pháp đề xuất vùng, kèm các công cụ IoU, non-max suppression và anchor box. Chặng cuối là phân đoạn ngữ nghĩa với U-Net.

Bài ôn này giúp bạn nối các mảnh đó lại. Hãy thử tự trả lời từng câu hỏi trước khi đọc đáp án. Câu nào sai thì quay lại đúng bài tương ứng.

## 2. Mục tiêu học tập

- [ ] Nêu được đầu vào, đầu ra và nhãn huấn luyện của từng bài toán trong module.
- [ ] Tính tay được IoU, chạy được non-max suppression trên vài hộp và suy ra kích thước đầu ra của YOLO.
- [ ] So sánh được tốc độ và cách làm của sliding window, YOLO, R-CNN, Fast R-CNN, Faster R-CNN.
- [ ] Giải thích được vì sao U-Net cần cả tích chập chuyển vị lẫn kết nối tắt.

## 3. Kiến thức cần chuẩn bị

Bạn nên đã học các bài sau của module:

- [Định vị đối tượng và phát hiện mốc](./01-dinh-vi-doi-tuong-va-phat-hien-moc.md)
- [Sliding window và ý tưởng YOLO](./02-sliding-window-va-y-tuong-yolo.md)
- [IoU, non-max suppression và anchor box](./03-iou-non-max-suppression-va-anchor-box.md)
- [Thuật toán YOLO và region proposal](./04-thuat-toan-yolo-va-region-proposal.md)
- Bài trước: [Phân đoạn ngữ nghĩa và U-Net](./05-phan-doan-ngu-nghia-va-u-net.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Định vị một đối tượng"] --> B["Phát hiện mốc"]
    A --> C["Sliding window dạng tích chập"]
    C --> D["YOLO chia lưới"]
    D --> E["IoU và non-max suppression"]
    D --> F["Anchor box"]
    C --> G["Region proposal và họ R-CNN"]
    A --> H["Phân đoạn ngữ nghĩa"]
    H --> I["U-Net với kết nối tắt"]
```

Định vị là gốc: mạng phân loại được gắn thêm các số mô tả vị trí. Phát hiện mốc dùng cùng ý đó, nhưng xuất tọa độ nhiều điểm thay vì một hộp. Muốn tìm nhiều vật, ta quét ảnh bằng sliding window, rồi YOLO dự đoán hộp trực tiếp trên từng ô lưới, kèm anchor box và non-max suppression. Họ R-CNN đi hướng khác: chọn vùng đáng ngờ trước rồi mới phân loại. Phân đoạn ngữ nghĩa đẩy độ chi tiết xuống từng pixel.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

### Bài toán và đầu ra

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Image classification** (phân loại ảnh) | Dự đoán ảnh chứa loại đối tượng gì | Trả về nhãn "car" |
| **Classification with localization** (phân loại có định vị) | Phân loại một đối tượng và vẽ hộp quanh nó | Nhãn "car" kèm hộp |
| **Object detection** (phát hiện đối tượng) | Tìm mọi đối tượng trong ảnh, mỗi vật một hộp và một lớp | Người đi bộ, xe máy, biển báo |
| **Bounding box** (hộp giới hạn) | Hộp mô tả bằng tâm $b_x, b_y$, chiều cao $b_h$, chiều rộng $b_w$ | Hộp quanh một chiếc xe |
| $p_c$ | Cho biết có đối tượng cần tìm hay không | Ảnh chỉ có nền thì nhãn $p_c = 0$ |
| **Landmark detection** (phát hiện mốc) | Dự đoán tọa độ các điểm đặc trưng | Góc mắt, viền miệng |
| **Pose detection** (nhận diện tư thế) | Phát hiện mốc trên cơ thể người | Vai, khuỷu tay, đầu gối |
| **Semantic segmentation** (phân đoạn ngữ nghĩa) | Gán một lớp cho từng pixel | Pixel nào là mặt đường |

Vector nhãn khi định vị với ba lớp là $y = [p_c, b_x, b_y, b_h, b_w, c_1, c_2, c_3]$. Khi $p_c = 1$, loss tính trên cả tám thành phần. Khi $p_c = 0$, bảy thành phần còn lại là "don't care" và chỉ $p_c$ bị phạt. Cách đơn giản là dùng tổng bình phương sai số. Cách thường gặp hơn là cross-entropy cho các lớp, bình phương sai số cho hộp và logistic loss cho $p_c$.

Với phát hiện mốc, nhãn phải nhất quán giữa mọi ảnh. Nếu mốc số 1 là góc mắt trái thì ảnh nào cũng vậy. Các hiệu ứng AR đội vương miện hay gắn tai thỏ, và việc đoán cảm xúc qua hình dạng miệng, đều dựa trên các mốc này.

### Thuật toán phát hiện

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Sliding windows** (cửa sổ trượt) | Cắt từng vùng ảnh ở nhiều kích thước rồi đưa vào bộ phân loại | Trượt ô vuông tìm ô tô |
| **Convolutional sliding windows** (cửa sổ trượt bằng tích chập) | Đổi lớp fully connected thành lớp tích chập, chạy cả ảnh một lần | Đầu ra $2 \times 2 \times 4$ cho 4 cửa sổ |
| **YOLO** (You Only Look Once) | Chia ảnh thành lưới, dự đoán hộp và lớp cho mọi ô trong một lần truyền xuôi | Lưới $19 \times 19$ |
| **Grid cell** (ô lưới) | Ô chứa tâm của vật chịu trách nhiệm dự đoán vật đó | Xe phủ 4 ô nhưng chỉ gán 1 ô |
| **IoU** (Intersection over Union, tỉ số giao trên hợp) | Diện tích giao chia diện tích hợp của hai hộp | Trùng khít thì IoU bằng 1 |
| **Non-max suppression** (NMS, loại bỏ không cực đại) | Giữ hộp điểm cao nhất, xóa các hộp chồng lấn nhiều với nó | Ba hộp quanh một xe còn một |
| **Anchor box** (hộp neo) | Hình dạng hộp định trước, cho phép một ô dự đoán nhiều vật | Hộp cao cho người, hộp rộng cho xe |
| **K-means clustering** (phân cụm K-means) | Gom các hộp trong dữ liệu để chọn anchor đại diện | Chọn anchor thay vì vẽ tay |
| **Region proposal** (đề xuất vùng) | Chọn trước các vùng có khả năng chứa vật | Khoảng 2000 vùng ở R-CNN |
| **R-CNN** | Đề xuất vùng bằng thuật toán phân đoạn, chạy CNN riêng cho từng vùng | Chính xác hơn nhưng chậm |
| **Fast R-CNN** | Trích đặc trưng cả ảnh một lần, dùng chung cho các vùng | Bước đề xuất vẫn chậm |
| **RoI pooling** (pooling vùng quan tâm) | Đưa đặc trưng của vùng kích thước bất kỳ về kích thước cố định | Dùng trong Fast R-CNN |
| **Faster R-CNN** | Thay thuật toán đề xuất vùng bằng một mạng nơ-ron | Vẫn thường chậm hơn YOLO |
| **Region Proposal Network** (RPN, mạng đề xuất vùng) | Mạng tích chập sinh ra các vùng đề xuất | Thành phần của Faster R-CNN |

IoU từ 0,5 trở lên thường được coi là đúng. Đây là quy ước, không phải định lý. Muốn chấm khắt khe hơn thì dùng 0,6 hoặc 0,7.

### Phân đoạn

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Transposed convolution** (tích chập chuyển vị) | Phép tăng kích thước không gian bằng bộ lọc học được | Từ $2 \times 2$ lên $4 \times 4$ |
| **Encoder** (bộ mã hóa) | Giảm chiều cao, chiều rộng và tăng số kênh | Conv, ReLU, max pooling |
| **Bottleneck** (nút cổ chai) | Đoạn giữa, độ phân giải nhỏ nhất, giàu ngữ cảnh | Biết trong ảnh có mèo |
| **Decoder** (bộ giải mã) | Khôi phục độ phân giải để gán nhãn từng pixel | Chuỗi tích chập chuyển vị |
| **Skip connection** (kết nối tắt) | Sao chép đặc trưng từ encoder sang tầng tương ứng của decoder rồi ghép lại | Giữ đường viền lông mèo |
| **U-Net** | Kiến trúc encoder và decoder hình chữ U có kết nối tắt | Phân đoạn khối u trên ảnh MRI |

U-Net do Olaf Ronneberger, Philipp Fischer và Thomas Brox đề xuất, ban đầu cho ảnh y tế. Lớp cuối là tích chập $1 \times 1$ cho đầu ra $h \times w \times n_{classes}$. Lấy argmax theo trục lớp sẽ được bản đồ phân đoạn. Ngoài y tế, U-Net còn dùng cho ảnh vệ tinh, xe tự lái và nông nghiệp. Tích chập chuyển vị cũng xuất hiện trong mạng GAN và siêu phân giải ảnh.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Điểm dùng trong NMS theo từng lớp là $p_c \times c_i$, tức xác suất có vật nhân xác suất lớp. Bản thân $p_c$ chỉ là xác suất có vật, không phải tích này.

> [!NOTE] Hiệu chỉnh kích thước đầu ra
> Với đầu vào $2 \times 2$, bộ lọc $3 \times 3$, stride 2, padding 1, công thức $s(n-1) + f - 2p$ cho kết quả 3. Muốn ra $4 \times 4$ như ví dụ trong tài liệu khóa học, cần thêm output padding bằng 1.

## 6. Ví dụ minh họa

### Giải mẫu câu 4: cửa sổ trượt bằng tích chập

Mạng được thiết kế cho ảnh $14 \times 14 \times 3$. Đề đưa vào ảnh $16 \times 16 \times 3$. Đi từng lớp:

1. Tích chập 16 bộ lọc $5 \times 5$: $16 - 5 + 1 = 12$, được $12 \times 12 \times 16$.
2. Max pooling $2 \times 2$: được $6 \times 6 \times 16$.
3. Tích chập 400 bộ lọc $5 \times 5$: $6 - 5 + 1 = 2$, được $2 \times 2 \times 400$.
4. Các lớp $1 \times 1$ giữ nguyên lưới, lớp cuối cho $2 \times 2 \times 4$.

Phương án $1 \times 1 \times 4$ là kết quả của ảnh $14 \times 14$. Phương án $8 \times 8 \times 4$ ứng với ảnh $28 \times 28$. Phương án $4 \times 4 \times 4$ xuất phát từ việc đoán theo tỉ lệ mà không tính từng lớp.

### Giải mẫu câu 5: tính IoU

Hộp thứ nhất đi từ $(0, 0)$ đến $(4, 4)$, hộp thứ hai từ $(2, 0)$ đến $(6, 4)$. Phần giao rộng $4 - 2 = 2$, cao $4$, diện tích 8. Phần hợp là $16 + 16 - 8 = 24$.

$$\text{IoU} = \frac{8}{24} = \frac{1}{3}$$

Chọn $1/2$ là lỗi lấy phần giao chia diện tích một hộp. Chọn $1/4$ là lỗi quên trừ phần giao khi tính hợp, vì $8/32 = 1/4$. Chọn $2/3$ là lấy phần không chung của hai hộp, 16, chia cho phần hợp.

```python
def iou(a, b):
    # Mỗi hộp: (x1, y1, x2, y2)
    w = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = w * h
    area_a = (a[2] - a[0]) * (a[3] - a[1])
    area_b = (b[2] - b[0]) * (b[3] - b[1])
    return inter / (area_a + area_b - inter)

print(iou((0, 0, 4, 4), (2, 0, 6, 4)))
```

### Giải mẫu câu 6: non-max suppression

Làm theo đúng thứ tự:

1. Bỏ hộp dưới ngưỡng điểm 0,6: hộp D (0,5) bị loại.
2. Giữ hộp điểm cao nhất là A (0,9).
3. So các hộp còn lại với A. B có IoU 0,7 nên bị xóa. C có IoU 0,2 nên ở lại.
4. Lặp lại: C là hộp cao nhất còn lại, được giữ.

Kết quả là A và C. Chỉ giữ A là sai, vì NMS không chọn một hộp cho cả ảnh: C có thể là một chiếc xe khác.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Định vị và phát hiện | Định vị xử lý một vật chính, phát hiện xử lý nhiều vật |
| Phát hiện và phân đoạn ngữ nghĩa | Phát hiện cho hộp, phân đoạn cho nhãn từng pixel |
| IoU và NMS | IoU là phép đo, NMS là thuật toán dùng phép đo đó |
| Ngưỡng điểm và ngưỡng IoU | Ngưỡng điểm bỏ hộp kém tin cậy, ngưỡng IoU bỏ hộp trùng |
| Ô lưới và anchor box | Ô được chọn theo tâm vật, anchor được chọn theo hình dạng |
| Sliding window và region proposal | Một bên quét mọi vị trí, một bên chỉ xét vùng đáng ngờ |
| Tích chập chuyển vị và kết nối tắt | Một bên tăng kích thước, một bên mang lại chi tiết không gian |

> [!WARNING] Giới hạn của anchor box
> Hai anchor không xử lý tốt trường hợp ba vật có tâm trong cùng một ô. Hai vật cùng hợp một anchor cũng cần quy tắc phá thế hòa. Lưới mịn như $19 \times 19$ làm các tình huống này hiếm hơn, nhưng không loại bỏ hẳn.

> [!TIP] Mẹo đọc tensor YOLO
> Kích thước đầu ra là $S \times S \times B \times (5 + C)$, với $S$ là số ô mỗi cạnh, $B$ là số anchor, $C$ là số lớp. Tọa độ tâm $b_x, b_y$ tính trong phạm vi ô nên nằm từ 0 đến 1. Còn $b_h, b_w$ tính theo cỡ ô nên có thể lớn hơn 1.

## 8. Câu hỏi ôn tập

### Câu 1

Giả sử một nhóm làm xe tự lái cần biết chính xác phần nào của ảnh là mặt đường lái được, kể cả khi mép đường cong queo. Bài toán nào phù hợp nhất?

A. Phân loại ảnh với một nhãn "có đường" cho cả khung hình  
B. Phát hiện đối tượng với một hộp giới hạn bao quanh mặt đường  
C. Phân đoạn ngữ nghĩa gán lớp cho từng pixel  
D. Phát hiện mốc với bốn điểm cố định ở bốn góc mặt đường  

**Đáp án:** C. **Giải thích:** Chỉ phân đoạn mới mô tả được vùng có hình dạng bất kỳ. A không cho vị trí. B cho hình chữ nhật, gồm cả phần không phải đường. D chỉ tạo được một tứ giác, không bám được mép cong.

### Câu 2

Trong bài toán phân loại có định vị, một ảnh huấn luyện chỉ có nền nên nhãn $p_c = 0$. Hàm mất mát cho mẫu này nên xử lý thế nào?

A. Chỉ tính sai số của thành phần $p_c$  
B. Tính sai số của cả tám thành phần, coi tọa độ và lớp đúng đều bằng 0  
C. Bỏ hẳn mẫu này khỏi quá trình huấn luyện vì không có hộp nào  
D. Chỉ tính sai số của bốn số mô tả hộp và ba số mô tả lớp  

**Đáp án:** A. **Giải thích:** Khi không có vật, hộp và lớp không có ý nghĩa nên là "don't care". B ép mạng học những giá trị vô nghĩa. C khiến mạng không học được cách nhận ra nền. D bỏ đúng thành phần cần phạt.

### Câu 3

Một mạng cần cho biết trong ảnh có người hay không, và xuất tọa độ $(x, y)$ của 32 điểm mốc trên cơ thể. Lớp đầu ra cần bao nhiêu đơn vị?

A. 32  
B. 33  
C. 64  
D. 65  

**Đáp án:** D. **Giải thích:** $1 + 32 \times 2 = 65$. A chỉ đếm số điểm. B quên rằng mỗi điểm có hai tọa độ. C quên đơn vị báo có người.

### Câu 4

Một ConvNet cho ảnh $14 \times 14 \times 3$ gồm: 16 bộ lọc $5 \times 5$, max pooling $2 \times 2$, 400 bộ lọc $5 \times 5$, 400 bộ lọc $1 \times 1$, rồi 4 bộ lọc $1 \times 1$. Không dùng padding. Nếu đưa ảnh $16 \times 16 \times 3$ vào, đầu ra có kích thước nào?

A. $1 \times 1 \times 4$  
B. $2 \times 2 \times 4$  
C. $4 \times 4 \times 4$  
D. $8 \times 8 \times 4$  

**Đáp án:** B. **Giải thích:** Kích thước đi lần lượt 16, 12, 6, 2. Mỗi vị trí trong lưới $2 \times 2$ ứng với một cửa sổ $14 \times 14$. A là đầu ra của ảnh $14 \times 14$, D là của ảnh $28 \times 28$, C không khớp phép tính nào.

### Câu 5

Hộp thật có hai góc đối diện $(0, 0)$ và $(4, 4)$. Hộp dự đoán có hai góc đối diện $(2, 0)$ và $(6, 4)$. IoU của hai hộp bằng bao nhiêu?

A. $1/2$  
B. $1/4$  
C. $1/3$  
D. $2/3$  

**Đáp án:** C. **Giải thích:** Phần giao là 8, phần hợp là $16 + 16 - 8 = 24$, nên IoU bằng $1/3$. A lấy giao chia một hộp. B quên trừ phần giao khỏi tổng. D lấy phần không chung chia phần hợp.

### Câu 6

Bốn hộp cùng lớp "ô tô" có điểm: A 0,9; B 0,8; C 0,7; D 0,5. Biết IoU(A, B) = 0,7 và IoU(A, C) = 0,2. Chạy NMS với ngưỡng điểm 0,6 và ngưỡng IoU 0,5. Những hộp nào được giữ?

A. A và C  
B. Chỉ A  
C. A, B và C  
D. A, C và D  

**Đáp án:** A. **Giải thích:** D bị loại vì điểm thấp. A được giữ, B bị xóa vì chồng lấn với A quá ngưỡng. C chồng lấn ít nên được giữ. B sai vì bỏ mất C. C sai vì giữ hộp trùng B. D sai vì giữ hộp dưới ngưỡng điểm.

### Câu 7

Những phát biểu nào về anchor box là đúng? (chọn nhiều)

A. Mỗi vật được gán cho ô chứa tâm và anchor có IoU hình dạng cao nhất  
B. Hai anchor giúp một ô xử lý tốt mọi trường hợp có từ ba vật trở lên  
C. Có thể chọn hình dạng anchor bằng K-means trên các hộp trong dữ liệu  
D. Thêm anchor làm số ô lưới tăng lên, còn số giá trị mỗi ô giữ nguyên  

**Đáp án:** A, C. **Giải thích:** A là quy tắc gán nhãn, C là cách chọn anchor từ dữ liệu. B sai vì số vật một ô biểu diễn được bị giới hạn bởi số anchor. D sai vì lưới giữ nguyên, còn độ sâu đầu ra tăng.

### Câu 8

YOLO dùng lưới $19 \times 19$, 5 anchor box và 3 lớp. Mỗi anchor xuất $p_c$, bốn số mô tả hộp và điểm của các lớp. Kích thước đầu ra là gì?

A. $19 \times 19 \times 8$  
B. $19 \times 19 \times 15$  
C. $19 \times 19 \times 25$  
D. $19 \times 19 \times 40$  

**Đáp án:** D. **Giải thích:** $5 \times (5 + 3) = 40$. A mới tính cho một anchor. B chỉ nhân số anchor với số lớp. C chỉ tính $p_c$ và hộp, thiếu lớp.

### Câu 9

Đúng hay sai: Trong YOLO, một vật lớn phủ lên nhiều ô lưới thì khi gán nhãn, mọi ô bị phủ đều nhận vật đó với $p_c = 1$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vật chỉ được gán cho ô chứa tâm của nó. Lúc dự đoán, các ô lân cận vẫn có thể cùng báo vật này, và NMS dọn các hộp trùng đó.

### Câu 10

Thay đổi chính của Faster R-CNN so với Fast R-CNN là gì?

A. Chạy một CNN riêng trên từng vùng đề xuất thay vì dùng chung đặc trưng  
B. Dùng mạng nơ-ron (RPN) để đề xuất vùng thay cho thuật toán phân đoạn  
C. Bỏ bước đề xuất vùng và dự đoán trực tiếp hộp trên từng ô lưới  
D. Thay RoI pooling bằng việc quét cửa sổ trượt trên ảnh gốc ở nhiều kích cỡ  

**Đáp án:** B. **Giải thích:** Đề xuất vùng là nút thắt của Fast R-CNN và RPN giải quyết nó. A là cách làm của R-CNN. C là ý tưởng của YOLO. D đưa trở lại cách quét tốn kém.

### Câu 11

Trong tích chập chuyển vị, khi các vùng do hai giá trị đầu vào khác nhau tạo ra chồng lên nhau ở đầu ra, ta làm gì?

A. Giữ giá trị được ghi sau cùng và ghi đè giá trị trước  
B. Giữ giá trị lớn nhất giống như cách max pooling làm  
C. Lấy trung bình cộng của các giá trị tại vị trí đó  
D. Cộng các giá trị tại vị trí đó lại với nhau  

**Đáp án:** D. **Giải thích:** Mỗi giá trị đầu vào nhân với cả bộ lọc, các phần chồng nhau được cộng dồn. A, B, C không phải định nghĩa của phép này.

### Câu 12

Vai trò chính của kết nối tắt trong U-Net là gì?

A. Tăng chiều cao và chiều rộng của feature map thay cho tích chập chuyển vị  
B. Giảm số kênh ở bottleneck để mạng chạy được trên ảnh lớn hơn  
C. Đưa chi tiết không gian từ encoder sang decoder  
D. Loại các vùng dự đoán trùng nhau trước khi lấy argmax cho từng pixel  

**Đáp án:** C. **Giải thích:** Encoder làm mờ thông tin vị trí, kết nối tắt đem đặc trưng độ phân giải cao sang để vẽ biên chính xác. A là việc của tích chập chuyển vị. B không phải mục đích của kết nối tắt. D nhầm với NMS trong phát hiện đối tượng.

### Câu 13

U-Net phân đoạn ảnh kích thước $h \times w \times 3$ thành 10 lớp, đầu ra cùng chiều cao và rộng với ảnh. Những phát biểu nào đúng? (chọn nhiều)

A. Đầu ra trước argmax có kích thước $h \times w \times 10$  
B. Đầu ra trước argmax có kích thước $h \times w \times 3$ như ảnh vào  
C. Lớp của mỗi pixel là vị trí đạt argmax theo trục lớp  
D. Một phép argmax duy nhất trên toàn tensor cho nhãn của cả ảnh  

**Đáp án:** A, C. **Giải thích:** Lớp $1 \times 1$ cuối cho mỗi pixel 10 điểm số, argmax được tính riêng từng pixel. B nhầm số kênh màu với số lớp. D biến bài toán phân đoạn thành phân loại cả ảnh.

### Câu 14

Đúng hay sai: Khi phát hiện nhiều loại đối tượng, non-max suppression nên được chạy riêng cho từng lớp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chạy riêng giúp hộp của một người không bị xóa chỉ vì chồng lên hộp của một chiếc xe máy. Với ba lớp, quy trình được thực hiện ba lần.

### Câu 15

Tự luận ngắn: Vì sao cửa sổ trượt bằng tích chập nhanh hơn chạy từng cửa sổ, và nó vẫn còn hạn chế gì mà YOLO khắc phục?

**Đáp án:** Các cửa sổ chồng nhau dùng chung phép tính nên chỉ cần một lần truyền xuôi. Tuy vậy, vị trí và hình dạng hộp vẫn bị bó theo cửa sổ và stride cố định. YOLO cho mạng dự đoán trực tiếp $b_x, b_y, b_h, b_w$ nên hộp chính xác hơn, với tỉ lệ khung linh hoạt.

### Câu 16

Tự luận ngắn: Giả sử một bộ phát hiện dùng lưới $3 \times 3$ không có anchor box thường bỏ sót người đứng ngay trước ô tô. Hãy nêu nguyên nhân và hai cách cải thiện.

**Đáp án:** Tâm của người và xe rơi vào cùng một ô, mà ô đó chỉ biểu diễn được một vật. Có thể dùng lưới mịn hơn như $19 \times 19$, và thêm anchor box cao hẹp cho người, rộng cho xe.

## 9. Tóm tắt kiến thức

- Định vị xuất $p_c$, hộp và lớp. Phát hiện mốc xuất tọa độ các điểm với thứ tự nhất quán.
- Đổi lớp fully connected thành tích chập cho phép quét mọi cửa sổ trong một lần truyền xuôi.
- YOLO gán mỗi vật cho ô chứa tâm và anchor hợp hình dạng, rồi dự đoán tất cả cùng lúc.
- IoU đo độ trùng của hai hộp. NMS dùng IoU để bỏ phát hiện trùng, theo từng lớp.
- R-CNN, Fast R-CNN và Faster R-CNN đề xuất vùng rồi phân loại, cải tiến dần về tốc độ.
- Phân đoạn ngữ nghĩa gán lớp cho từng pixel.
- U-Net nén để hiểu ngữ cảnh, phóng to bằng tích chập chuyển vị, và dùng kết nối tắt để giữ chi tiết.

## 10. Bài học tiếp theo

Module tiếp theo chuyển sang bài toán so sánh khuôn mặt, nơi mỗi người thường chỉ có rất ít ảnh mẫu. Đọc tiếp: [Nhận diện khuôn mặt: one-shot, Siamese và triplet loss](../04-khuon-mat-va-phong-cach/01-nhan-dien-khuon-mat-one-shot-siamese-va-triplet-loss.md)
