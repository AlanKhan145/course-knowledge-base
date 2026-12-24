---
id: "dl4--15"
title: "Thuật toán YOLO và region proposal"
description: "Sau bài này, bạn tạo được nhãn huấn luyện cho YOLO, lọc dự đoán bằng NMS theo từng lớp và so sánh YOLO với dòng R-CNN."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "object-detection", "yolo", "region-proposal"]
objectives:
  - "Xác định kích thước đầu ra của YOLO và lập vector nhãn cho một ảnh cụ thể"
  - "Vận dụng ngưỡng điểm và non-max suppression theo từng lớp để lọc dự đoán"
  - "Giải thích cách R-CNN, Fast R-CNN và Faster R-CNN giảm chi phí tính toán"
  - "So sánh phương pháp một bước và phương pháp hai bước trong phát hiện đối tượng"
prerequisites:
  - "Bài trước: IoU, non-max suppression và anchor box"
assessment: true
---

# Thuật toán YOLO và region proposal

> [!SUMMARY] Tóm tắt nhanh
> YOLO ghép lưới ô, anchor box và non-max suppression thành một bộ phát hiện chỉ cần một lượt chạy mạng. Dòng R-CNN đi hướng khác: đề xuất vùng đáng ngờ trước, rồi mới phân loại từng vùng.

## 1. Tổng quan

Phát hiện đối tượng đòi hỏi trả lời hai câu hỏi cùng lúc: trong ảnh có những gì, và mỗi vật nằm ở đâu. **YOLO** (You Only Look Once, "chỉ nhìn một lần") là một trong những thuật toán mạnh và hiệu quả nhất cho việc này. Nó kết hợp nhiều ý tưởng bạn đã gặp: chia ảnh thành lưới, dự đoán hộp giới hạn, dùng anchor box và lọc trùng bằng non-max suppression. Bài này ráp các mảnh đó thành một quy trình hoàn chỉnh. Sau đó bài giới thiệu **region proposal** (đề xuất vùng) và họ thuật toán R-CNN để bạn thấy hai cách thiết kế khác nhau.

## 2. Mục tiêu học tập

- [ ] Xác định kích thước đầu ra của YOLO và lập vector nhãn cho một ảnh cụ thể.
- [ ] Vận dụng ngưỡng điểm và non-max suppression theo từng lớp để lọc dự đoán.
- [ ] Giải thích cách R-CNN, Fast R-CNN và Faster R-CNN giảm chi phí tính toán.
- [ ] So sánh phương pháp một bước và phương pháp hai bước.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [IoU, non-max suppression và anchor box](./03-iou-non-max-suppression-va-anchor-box.md). Hai khái niệm cần nhớ:

- **IoU** (tỉ lệ phần giao trên phần hợp) đo mức chồng nhau của hai hộp, từ 0 đến 1.
- **Anchor box** (hộp neo) là các hình dạng hộp định trước, giúp một ô lưới dự đoán được nhiều vật có dáng khác nhau.

## 4. Thử đoán trước

1. Lưới 3×3, mỗi ô có 2 anchor box, có 3 lớp đối tượng. Mạng cần xuất ra bao nhiêu con số?
2. Nếu một hộp người đi bộ đè lên một hộp ô tô, có nên xóa bớt một hộp không?
3. Một ảnh đường phố phần lớn là trời và mặt đường. Làm sao để khỏi tốn công chạy bộ phân loại trên những vùng đó?

## 5. Kiến thức cốt lõi

### 5.1. Bài toán và các lớp đối tượng

Xét bài toán phát hiện ba loại vật trên đường: người đi bộ (lớp 1), ô tô (lớp 2) và xe máy (lớp 3). Phần lớn diện tích ảnh không chứa vật nào trong ba loại này. Đó là **background** (nền). Mô hình phải biết nói "ở đây không có gì", nếu không nó sẽ buộc phải gán mọi vùng vào một trong ba lớp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nói cần có một lớp nền. Trong vector đầu ra YOLO ở bài này, nền không phải là một thành phần lớp thứ tư. Nền được biểu diễn bằng $P_c = 0$, còn $C_1, C_2, C_3$ chỉ dành cho ba loại vật.

### 5.2. Định dạng đầu ra

Ảnh được chia thành lưới, ở đây là 3×3, tức 9 ô. Mỗi ô có 2 anchor box, mỗi anchor box đi kèm 8 con số:

$$[P_c,\ b_x,\ b_y,\ b_w,\ b_h,\ C_1,\ C_2,\ C_3]$$

- $P_c$: xác suất có đối tượng ứng với anchor box đó trong ô.
- $b_x, b_y$: vị trí tâm hộp giới hạn.
- $b_w, b_h$: chiều rộng và chiều cao hộp.
- $C_1, C_2, C_3$: đối tượng thuộc lớp nào.

Vậy đầu ra có kích thước $3 \times 3 \times 2 \times 8$, cũng có thể viết gộp thành $3 \times 3 \times 16$. Tổng quát, với lưới $S \times S$, $B$ anchor box và $K$ lớp:

$$S \times S \times B \times (5 + K)$$

### 5.3. Tạo nhãn cho tập huấn luyện

Với mỗi ảnh huấn luyện, người ta vẽ hộp quanh từng vật và ghi lớp của nó. Từ đó tạo ra khối nhãn $y$:

1. Tìm ô chứa **tâm** của hộp. Vật được giao cho ô này, dù hộp có thể lấn sang ô khác.
2. Trong ô đó, chọn anchor box có IoU về hình dạng cao nhất với hộp thật.
3. Ở vị trí của anchor box được chọn, đặt $P_c = 1$, ghi tọa độ hộp và đặt lớp tương ứng bằng 1.
4. Mọi vị trí còn lại đặt $P_c = 0$. Các giá trị đi kèm không có ý nghĩa.

Ví dụ, ô chứa tâm một chiếc ô tô sẽ có $P_c = 1$, bốn số $b_x, b_y, b_w, b_h$ mô tả hộp, và $C_2 = 1$ vì ô tô là lớp thứ hai.

Theo quy ước thường dùng trong khóa, $b_x, b_y$ đo so với góc trên bên trái của ô và nằm trong khoảng 0 đến 1. $b_w, b_h$ đo theo kích thước ô nên có thể lớn hơn 1.

### 5.4. Mạng dự đoán như thế nào

Mạng CNN nhận ảnh đầu vào, ví dụ 100×100×3, đi qua các lớp tích chập và pooling, rồi xuất ra khối 3×3×16. Cả 9 ô được tính trong **một lần lan truyền xuôi**. Mạng không chạy 9 lần cho 9 ô.

- Ô không chứa đối tượng: mạng cần cho $P_c$ gần 0. Bảy số còn lại là nhiễu và bị bỏ qua.
- Ô chứa đối tượng: mạng cần cho $P_c$ gần 1, và các số còn lại xác định vị trí hộp cùng lớp đối tượng.

### 5.5. Lọc kết quả bằng non-max suppression

Với 2 anchor box, mỗi ô luôn sinh ra 2 hộp, dù ô đó trống. Lưới 3×3 cho 18 hộp. Ta lọc theo thứ tự sau:

1. Loại các hộp có điểm tin cậy thấp. Điểm của một hộp cho lớp $i$ thường được tính là $P_c \times C_i$.
2. Chạy **non-max suppression** (NMS, triệt tiêu các hộp không cực đại) riêng cho từng lớp: một lần cho người đi bộ, một lần cho ô tô, một lần cho xe máy.
3. Gộp các hộp còn lại thành danh sách đối tượng phát hiện được.

```mermaid
flowchart LR
    A["Ảnh đầu vào"] --> B["CNN chạy một lần"]
    B --> C["Khối 3x3x16"]
    C --> D["18 hộp dự đoán"]
    D --> E["Bỏ hộp điểm thấp"]
    E --> F["NMS theo từng lớp"]
    F --> G["Danh sách đối tượng"]
```

### 5.6. Region proposal và R-CNN

Cách truyền thống là **sliding window** (cửa sổ trượt): quét bộ phát hiện qua toàn ảnh bằng nhiều cửa sổ với nhiều kích thước. Rất nhiều cửa sổ rơi vào vùng trống, gây lãng phí, nhất là khi ảnh lớn hoặc có nhiều vật.

Region proposal đảo lại cách làm: trước hết chọn ra những vùng **có khả năng** chứa đối tượng, rồi chỉ xử lý các vùng đó.

**R-CNN** (Regions with CNNs, các vùng kết hợp CNN) làm như sau:

1. Dùng một thuật toán phân đoạn ảnh để tìm những mảng có vẻ là một vật.
2. Đặt hộp giới hạn quanh các mảng đó, khoảng 2.000 vùng theo tài liệu khóa học.
3. Chạy bộ phân loại CNN trên từng vùng.

Số vùng phải kiểm tra giảm so với cửa sổ trượt, và CNN giúp phân loại chính xác hơn. Nhưng mỗi vùng phải đi qua CNN riêng nên vẫn chậm và tốn tài nguyên.

### 5.7. Fast R-CNN và Faster R-CNN

**Fast R-CNN** chạy CNN trên toàn ảnh đúng một lần để được một bản đồ đặc trưng. Mỗi vùng đề xuất được chiếu lên bản đồ này. Lớp **RoI pooling** (pooling trên vùng quan tâm) cắt phần đặc trưng tương ứng và đưa về kích thước cố định để phân loại. Nhờ vậy các vùng chia sẻ phần tính toán tích chập. Điểm nghẽn còn lại là bước đề xuất vùng, vẫn dùng thuật toán phân đoạn truyền thống.

**Faster R-CNN** thay thuật toán đó bằng một mạng nơ-ron gọi là **Region Proposal Network** (RPN, mạng đề xuất vùng). RPN dùng chung bản đồ đặc trưng với phần phân loại và học cách đề xuất vùng từ dữ liệu. Nó nhanh hơn Fast R-CNN và giúp tăng độ chính xác, nhưng vẫn thường chậm hơn YOLO.

| Phương pháp | Cách tạo vùng | Cách tính đặc trưng | Hạn chế chính |
|---|---|---|---|
| R-CNN | Thuật toán phân đoạn | CNN chạy riêng cho từng vùng | Rất chậm |
| Fast R-CNN | Thuật toán phân đoạn | CNN chạy một lần, dùng RoI pooling | Đề xuất vùng còn chậm |
| Faster R-CNN | Mạng RPN | Dùng chung đặc trưng cho RPN và phân loại | Vẫn hai bước, thường chậm hơn YOLO |
| YOLO | Không có bước đề xuất riêng | Một lượt chạy cho cả ảnh | Có thể khó với vật nhỏ, nằm sát nhau |

## 6. Giải thích chi tiết

### Vì sao YOLO nhanh

Các phiên bản R-CNN đều làm hai bước: đề xuất vùng, rồi phân loại từng vùng. Đó là **two-stage** (phương pháp hai bước). YOLO là **one-stage** (một bước): ảnh đi qua mạng một lần và ra luôn cả hộp lẫn lớp. Vì vậy YOLO hợp với ứng dụng thời gian thực, chẳng hạn xử lý hình từ camera giao thông.

Tài liệu khóa học đánh giá hướng một bước như YOLO có tiềm năng hơn cho tương lai. Nên hiểu đây là một nhận định, không phải quy luật. Phương pháp hai bước vẫn là lựa chọn hợp lý khi bạn ưu tiên độ chính xác hơn tốc độ. Tốc độ và độ chính xác thực tế phụ thuộc phiên bản mô hình, kích thước ảnh, dữ liệu và phần cứng.

### Vì sao NMS chạy riêng từng lớp

NMS xóa các hộp chồng nhiều lên hộp có điểm cao nhất, vì coi chúng là cùng một vật. Giả định này chỉ hợp lý trong cùng một lớp. Một người đứng trước ô tô tạo ra hai hộp chồng nhau, nhưng đó là hai vật thật. Chạy NMS chung cho mọi lớp có thể xóa mất người đi bộ.

> [!WARNING] Ngưỡng ảnh hưởng kết quả
> Ngưỡng điểm quá cao làm mất vật khó thấy, quá thấp làm lọt nhiều hộp sai. Ngưỡng IoU của NMS quá thấp có thể xóa hai vật cùng lớp đứng sát nhau, quá cao thì để lại hộp trùng. Hãy chọn ngưỡng trên tập validation.

### Khi nhãn là "không quan tâm"

Khi $P_c = 0$ trong nhãn, không có hộp thật nào để so sánh. Vì vậy hàm chi phí chỉ phạt sai số ở $P_c$ và bỏ qua bảy thành phần còn lại. Khi $P_c = 1$, cả tám thành phần đều được tính.

> [!TIP] Kiểm tra kích thước trước
> Trước khi huấn luyện, hãy tự nhân $B \times (5 + K)$ và so với số kênh của lớp cuối. Đổi số lớp mà quên đổi lớp cuối là lỗi rất dễ xảy ra.

### Giới hạn của lưới và anchor box

Nếu hai vật có tâm rơi vào cùng một ô và hợp với cùng một anchor box, cách gán nhãn này chỉ giữ được một vật. Số vật trong một ô nhiều hơn số anchor box cũng gặp vấn đề tương tự. Lưới mịn hơn, ví dụ 19×19, làm tình huống này hiếm đi.

> [!NOTE] Nhiều phiên bản YOLO
> YOLO đã qua nhiều phiên bản, khác nhau về cách mã hóa hộp, cách gán nhãn và hàm chi phí. Một số bản không dùng anchor box. Bài này mô tả dạng cơ bản để nắm ý tưởng.

## 7. Ví dụ minh họa

Giả sử ảnh có kích thước 300×300 điểm ảnh, lưới 3×3, nên mỗi ô rộng và cao 100. Có một ô tô với hộp thật trải từ $x = 130$ đến $250$ và từ $y = 160$ đến $220$. Gốc tọa độ ở góc trên bên trái. Các số dưới đây được tính tay.

**Bước 1: tìm ô.** Tâm hộp là $(190, 190)$. Vì cả hai tọa độ nằm trong khoảng 100 đến 200, tâm thuộc ô giữa (hàng 2, cột 2). Hộp lấn sang ô bên phải nhưng điều đó không đổi việc gán.

**Bước 2: mã hóa hộp.** Đo theo ô giữa, có góc tại $(100, 100)$:

$$b_x = 0{,}9;\quad b_y = 0{,}9;\quad b_w = 1{,}2;\quad b_h = 0{,}6$$

**Bước 3: chọn anchor box.** Anchor 1 dáng đứng (rộng 0,5, cao 1,2), anchor 2 dáng ngang (rộng 1,4, cao 0,7). Để so hình dạng, ta đặt các hộp trùng tâm.

- Với anchor 1: phần giao là $0{,}5 \times 0{,}6 = 0{,}30$, phần hợp là $0{,}72 + 0{,}60 - 0{,}30 = 1{,}02$, IoU khoảng 0,29.
- Với anchor 2: phần giao là $0{,}72$, phần hợp là $0{,}98$, IoU khoảng 0,73.

Ô tô được gán cho anchor 2 vì dáng khớp hơn.

**Bước 4: lập vector của ô giữa.** Dấu ? là giá trị không quan tâm.

| Anchor | $P_c$ | $b_x$ | $b_y$ | $b_w$ | $b_h$ | $C_1$ | $C_2$ | $C_3$ |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | ? | ? | ? | ? | ? | ? | ? |
| 2 | 1 | 0,9 | 0,9 | 1,2 | 0,6 | 0 | 1 | 0 |

Tám ô còn lại có $P_c = 0$ ở cả hai anchor.

**Bước 5: lọc dự đoán.** Giả sử sau khi huấn luyện, mạng cho các hộp sau, với ngưỡng điểm 0,5 và ngưỡng IoU 0,5:

| Hộp | Lớp | Điểm | Quan hệ chồng lấn | Kết quả |
|---|---|---|---|---|
| A | Ô tô | 0,9 | Hộp điểm cao nhất của lớp | Giữ |
| B | Ô tô | 0,7 | IoU với A là 0,65 | Xóa vì trùng A |
| C | Ô tô | 0,6 | IoU với A là 0,1 | Giữ, là xe khác |
| D | Ô tô | 0,2 | Không cần xét | Xóa vì điểm thấp |
| E | Người đi bộ | 0,8 | IoU với A là 0,55 | Giữ, khác lớp |

Kết quả cuối cùng gồm A, C và E.

## 8. Thực hành

Ảnh 400×400, lưới 4×4, 3 lớp như trên. Một người đi bộ có hộp trải từ $x = 210$ đến $290$ và từ $y = 40$ đến $260$. Có hai anchor box tính theo đơn vị ô: anchor 1 rộng 0,7 cao 2,0; anchor 2 rộng 2,0 cao 0,7.

- [ ] Ghi kích thước khối đầu ra.
- [ ] Xác định ô nhận người đi bộ, đánh số hàng và cột từ 1.
- [ ] Tính $b_x, b_y, b_w, b_h$.
- [ ] Chọn anchor box bằng IoU về hình dạng.
- [ ] Viết vector 16 thành phần của ô đó.
- [ ] Mạng cho ba hộp người đi bộ P, Q, R có điểm 0,85; 0,75; 0,3. IoU giữa P và Q là 0,7. Với ngưỡng điểm 0,4 và ngưỡng IoU 0,5, hộp nào còn lại?

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Đầu ra: $4 \times 4 \times 2 \times 8$, hay $4 \times 4 \times 16$.
- Tâm hộp là $(250, 150)$, thuộc hàng 2, cột 3.
- $b_x = 0{,}5$; $b_y = 0{,}5$; $b_w = 0{,}8$; $b_h = 2{,}2$.
- Anchor 1: giao $1{,}4$, hợp $1{,}76$, IoU khoảng 0,80. Anchor 2: giao $0{,}56$, hợp $2{,}60$, IoU khoảng 0,22. Chọn anchor 1.
- Vector: $[1;\ 0{,}5;\ 0{,}5;\ 0{,}8;\ 2{,}2;\ 1;\ 0;\ 0;\ 0;\ ?;\ ?;\ ?;\ ?;\ ?;\ ?;\ ?]$.
- R bị loại vì điểm thấp. Q bị NMS xóa vì chồng nhiều lên P. Chỉ còn P.

Đoạn mã sau thực hiện bước lọc cho một lớp. Hộp được cho theo dạng góc $(x_1, y_1, x_2, y_2)$.

```python
import numpy as np

def iou(a, b):
    w = max(0.0, min(a[2], b[2]) - max(a[0], b[0]))
    h = max(0.0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = w * h
    area_a = (a[2] - a[0]) * (a[3] - a[1])
    area_b = (b[2] - b[0]) * (b[3] - b[1])
    return inter / (area_a + area_b - inter)

def nms_one_class(boxes, scores, score_thr=0.4, iou_thr=0.5):
    order = [i for i in np.argsort(-scores) if scores[i] >= score_thr]
    keep = []
    while order:
        best = order.pop(0)
        keep.append(int(best))
        order = [i for i in order if iou(boxes[best], boxes[i]) <= iou_thr]
    return keep

boxes = np.array([[0, 0, 10, 20], [1, 0, 11, 20], [30, 0, 40, 20]], dtype=float)
scores = np.array([0.85, 0.75, 0.3])
print(nms_one_class(boxes, scores))
```

Với nhiều lớp, gọi hàm này một lần cho mỗi lớp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm ô chứa tâm với mọi ô mà hộp phủ lên** — chỉ ô chứa tâm nhận $P_c = 1$, các ô bị hộp lấn sang thì không.
- **Nhầm NMS chung với NMS theo lớp** — hộp thuộc các lớp khác nhau không được loại lẫn nhau trong quy trình ở bài này.
- **Nhầm Fast R-CNN với Faster R-CNN** — Fast R-CNN chia sẻ tính toán đặc trưng; Faster R-CNN thay thêm bước đề xuất vùng bằng RPN.
- **Nhầm region proposal với kết quả phát hiện** — vùng đề xuất chỉ là ứng viên, còn phải phân loại và tinh chỉnh hộp.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài:

1. Vì sao đầu ra của YOLO trong ví dụ có 16 kênh? Mỗi số mang ý nghĩa gì?
2. Một chiếc xe trong ảnh được biến thành nhãn huấn luyện qua những bước nào?
3. Vì sao phải chạy NMS riêng cho từng lớp?
4. Mỗi thế hệ trong dòng R-CNN đã gỡ điểm nghẽn nào của thế hệ trước?

## 11. Câu hỏi ôn tập

### Câu 1

Một mô hình kiểu YOLO dùng lưới 5×5, 3 anchor box mỗi ô và 4 lớp đối tượng. Mỗi anchor box dự đoán xác suất có vật, 4 số của hộp và các số của lớp. Khối đầu ra có kích thước nào?

A. 5×5×24  
B. 5×5×27  
C. 5×5×17  
D. 5×5×12  

**Đáp án:** B. **Giải thích:** Mỗi anchor box cần 1 + 4 + 4 = 9 số, ba anchor box cần 27 số. A thiếu xác suất có vật ở mỗi anchor box. C chỉ tính $P_c$ và 4 số của hộp một lần, trong khi mỗi anchor box cần bộ riêng. D chỉ nhân số anchor box với số lớp.

### Câu 2

Khi tạo nhãn huấn luyện YOLO, một anchor box trong ô không được gán vật nào. Nhãn của anchor box đó được xử lý ra sao?

A. Đặt toàn bộ tám thành phần bằng 0 và phạt sai số trên cả tám  
B. Đặt $P_c = 1$ và bật một thành phần lớp dành riêng cho nền  
C. Đặt $P_c = 0$ và không phạt sai số ở các thành phần còn lại  
D. Bỏ hẳn anchor box đó khỏi khối đầu ra để giảm số phần tử  

**Đáp án:** C. **Giải thích:** Không có vật thì không có hộp hay lớp thật để so sánh, nên chỉ $P_c$ được tính. A buộc mạng học những giá trị vô nghĩa. B mâu thuẫn với ý nghĩa của $P_c$. D sai vì kích thước đầu ra cố định.

### Câu 3

Thay đổi nào giúp Fast R-CNN nhanh hơn R-CNN?

A. Tính đặc trưng cho cả ảnh một lần rồi dùng RoI pooling cho từng vùng  
B. Thay thuật toán phân đoạn bằng một mạng nơ-ron chuyên đề xuất vùng  
C. Bỏ bước đề xuất vùng và dự đoán hộp trực tiếp trên một lưới cố định  
D. Tăng số vùng đề xuất để mỗi vùng nhỏ hơn và được phân loại nhanh hơn  

**Đáp án:** A. **Giải thích:** Các vùng dùng chung bản đồ đặc trưng nên không phải chạy CNN lại cho từng vùng. B là cải tiến của Faster R-CNN. C mô tả hướng một bước như YOLO. D làm tăng khối lượng tính toán.

### Câu 4

Giả sử một nhóm đang dùng Fast R-CNN và đo thấy phần lớn thời gian nằm ở bước tìm vùng ứng viên bằng thuật toán phân đoạn. Nếu muốn giữ kiến trúc hai bước, nhóm nên làm gì?

A. Chạy CNN riêng trên từng vùng ứng viên để tránh phải dùng RoI pooling  
B. Áp dụng NMS theo từng lớp trước khi chạy thuật toán phân đoạn ảnh  
C. Dùng cửa sổ trượt nhiều kích thước để thay cho thuật toán phân đoạn  
D. Dùng Region Proposal Network chia sẻ đặc trưng với phần phân loại  

**Đáp án:** D. **Giải thích:** Đây là ý tưởng của Faster R-CNN, nhắm đúng điểm nghẽn đề xuất vùng. A quay về cách tính lặp của R-CNN. B không làm được vì trước bước đề xuất chưa có hộp nào để lọc. C tạo ra rất nhiều cửa sổ trống.

### Câu 5

Những phát biểu nào đúng về bước lọc dự đoán của YOLO? (chọn nhiều)

A. Các hộp có điểm tin cậy thấp được loại trước khi chạy NMS  
B. Một hộp ô tô điểm cao được phép xóa hộp người đi bộ chồng lên nó  
C. NMS được thực hiện riêng cho người đi bộ, ô tô và xe máy  
D. Mỗi ô lưới chỉ sinh hộp khi mạng chắc chắn ô đó có đối tượng  

**Đáp án:** A, C. **Giải thích:** Lọc theo điểm rồi chạy NMS theo lớp là quy trình chuẩn. B sai vì hai lớp khác nhau được xử lý độc lập. D sai vì mạng luôn xuất đủ số hộp cho mọi ô, việc loại bỏ diễn ra sau đó.

### Câu 6

Đúng hay sai: Với lưới 3×3, mạng YOLO phải chạy lan truyền xuôi 9 lần trên 9 mảnh ảnh để thu được đầu ra cho 9 ô.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Toàn bộ ảnh đi qua CNN một lần và khối đầu ra chứa dự đoán của cả 9 ô. Các phép tính tích chập được dùng chung giữa các ô.

### Câu 7

Vì sao các phương pháp kiểu R-CNN thường chậm hơn YOLO?

**Đáp án:** R-CNN và các bản cải tiến làm hai bước, gồm đề xuất vùng rồi phân loại từng vùng, còn YOLO dự đoán hộp và lớp cho cả ảnh trong một lần chạy mạng. Fast R-CNN và Faster R-CNN giảm bớt chi phí bằng cách chia sẻ đặc trưng và dùng RPN nhưng vẫn giữ cấu trúc hai bước.

## 12. Tóm tắt kiến thức

- Đầu ra YOLO có kích thước $S \times S \times B \times (5 + K)$; ví dụ của bài là 3×3×2×8, hay 3×3×16.
- Mỗi vật được gán cho ô chứa tâm hộp và anchor box khớp hình dạng nhất.
- $P_c = 0$ nghĩa là nền, các thành phần còn lại không được xét.
- Dự đoán được lọc bằng ngưỡng điểm, rồi NMS riêng cho từng lớp.
- R-CNN phân loại từng vùng đề xuất; Fast R-CNN chia sẻ đặc trưng; Faster R-CNN thêm RPN.
- YOLO là phương pháp một bước, thường nhanh hơn dòng R-CNN và hợp với ứng dụng thời gian thực.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Tài liệu và khái niệm nên đọc thêm: You Only Look Once: Unified, Real-Time Object Detection; Rich feature hierarchies for accurate object detection and semantic segmentation; Fast R-CNN; Faster R-CNN; selective search; mean average precision.

## 14. Bài học tiếp theo

Tiếp tục với [Phân đoạn ngữ nghĩa và U-Net](./05-phan-doan-ngu-nghia-va-u-net.md). Hộp giới hạn chỉ cho biết vị trí gần đúng, còn bài tiếp theo gán nhãn cho từng điểm ảnh để tách được đường viền của vật.
