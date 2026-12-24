---
id: "dl4--01"
title: "Thị giác máy tính và phát hiện biên"
description: "Sau bài này bạn tính được phép tích chập bằng tay, dùng bộ lọc để phát hiện biên và giải thích vì sao CNN tự học bộ lọc."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "computer-vision", "convolution", "edge-detection"]
objectives:
  - "Liệt kê các bài toán thị giác máy tính tiêu biểu và giải thích thách thức do ảnh có kích thước lớn"
  - "Tính được đầu ra và kích thước đầu ra của phép tích chập trên ảnh xám"
  - "So sánh bộ lọc biên dọc, biên ngang, Sobel và Scharr, kể cả ý nghĩa dấu của kết quả"
  - "Giải thích vì sao các giá trị trong bộ lọc nên được học bằng lan truyền ngược"
prerequisites:
  - "Khuyến nghị biết Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông"
assessment: true
---

# Thị giác máy tính và phát hiện biên

> [!SUMMARY] Tóm tắt nhanh
> Ảnh chứa quá nhiều số để nối thẳng vào một mạng dày đặc. Phép tích chập dùng một bộ lọc nhỏ quét khắp ảnh để tìm đặc trưng như đường biên, và là khối xây dựng chính của mạng nơ-ron tích chập.

## 1. Tổng quan

**Computer Vision** (thị giác máy tính) là lĩnh vực của trí tuệ nhân tạo giúp máy tính hiểu và phân tích hình ảnh hoặc video theo cách gần giống con người. Học sâu đã cải thiện mạnh khả năng này. Vấn đề là máy chỉ thấy một bảng số, nên nó cần một cách để rút ra thông tin có nghĩa từ bảng số đó. Đây là bài mở đầu khóa: bạn sẽ gặp các bài toán thị giác tiêu biểu, rồi học phép tích chập qua ví dụ dễ nhìn nhất là phát hiện biên.

## 2. Mục tiêu học tập

- [ ] Liệt kê các bài toán thị giác máy tính tiêu biểu và giải thích thách thức do ảnh có kích thước lớn
- [ ] Tính được đầu ra và kích thước đầu ra của phép tích chập trên ảnh xám
- [ ] So sánh bộ lọc biên dọc, biên ngang, Sobel và Scharr, kể cả ý nghĩa dấu của kết quả
- [ ] Giải thích vì sao các giá trị trong bộ lọc nên được học bằng lan truyền ngược

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Bạn nên biết Python, NumPy cơ bản, đại số tuyến tính và đạo hàm phổ thông, nhưng bài giải thích đủ để học độc lập.

Hai khái niệm cần nhớ:

- **Ảnh là một mảng số.** Ảnh xám là ma trận, mỗi ô là độ sáng của một điểm ảnh (pixel). Ảnh màu RGB có ba ma trận như vậy, gọi là ba kênh: đỏ, lục, lam.
- **Tham số của mạng** là những con số được điều chỉnh khi huấn luyện, chẳng hạn $W^{[l]}$ và $b^{[l]}$ của lớp $l$.

## 4. Thử đoán trước

1. Một ảnh màu 1000x1000 pixel đưa vào mạng gồm bao nhiêu con số?
2. Nếu chỉ được nhìn một vùng 3x3 pixel, bạn làm phép tính gì để biết ở đó có đường ranh giữa sáng và tối?
3. Quét bộ lọc 3x3 lên ảnh 6x6 thì kết quả còn kích thước bao nhiêu?

## 5. Kiến thức cốt lõi

### 5.1. Thị giác máy tính làm được gì

Một số ứng dụng quan trọng của học sâu trong lĩnh vực này:

- Xe tự lái xác định vị trí phương tiện và người đi bộ để tránh va chạm.
- Nhận diện khuôn mặt hoạt động hiệu quả hơn, cho phép mở khóa điện thoại hoặc cửa chỉ bằng khuôn mặt.
- Ứng dụng chọn ra ảnh đồ ăn, khách sạn, phong cảnh đẹp và phù hợp nhất để hiển thị.
- Tạo ra những loại hình nghệ thuật mới.

Có hai lý do khiến mảng này đáng học. Thứ nhất, nó mở ra những ứng dụng từng được cho là bất khả thi, và nắm được công cụ thì bạn có thể tự tạo sản phẩm mới. Thứ hai, cộng đồng nghiên cứu thị giác máy tính rất sáng tạo về thuật toán, nên ý tưởng của họ lan sang lĩnh vực khác. Ví dụ, nhận dạng giọng nói đã lấy cảm hứng từ các ý tưởng trong thị giác máy tính.

### 5.2. Ba bài toán tiêu biểu

| Bài toán | Đầu vào | Đầu ra |
|---|---|---|
| **Image Classification** (phân loại ảnh) | Một ảnh, ví dụ 64x64 pixel | Ảnh có chứa đối tượng cần tìm không, ví dụ có phải mèo không |
| **Object Detection** (phát hiện đối tượng) | Một ảnh, ví dụ từ camera xe | Nhiều đối tượng, mỗi đối tượng có một hộp bao chỉ vị trí |
| **Neural Style Transfer** (chuyển phong cách bằng mạng nơ-ron) | Một ảnh nội dung và một ảnh phong cách | Ảnh mới giữ nội dung của ảnh thứ nhất, vẽ theo phong cách của ảnh thứ hai |

Với xe tự lái, chỉ biết "trong ảnh có ô tô" là chưa đủ. Xe cần biết từng ô tô nằm ở đâu để tránh va chạm. Đó là khác biệt giữa phân loại và phát hiện.

Với chuyển phong cách, ảnh nội dung có thể là ảnh chụp ngôi nhà của bạn, còn ảnh phong cách là một bức tranh Picasso. Kết quả vẫn là ngôi nhà đó, nhưng nét vẽ và màu sắc giống bức tranh.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ảnh kết quả mang phong cách của **ảnh phong cách**, còn bố cục và vật thể lấy từ ảnh nội dung (ảnh gốc). Nó không lấy phong cách của ảnh gốc.

### 5.3. Thách thức: đầu vào rất lớn

Ảnh 64x64 màu gồm $64 \times 64 \times 3 = 12288$ số, vẫn xử lý được. Ảnh 1000x1000 màu gồm 3 triệu số.

Ví dụ minh họa (tính tay): nếu lớp ẩn đầu tiên dạng dày đặc có 1000 nơ-ron, riêng $W^{[1]}$ đã có kích thước $(1000, 3000000)$, tức 3 tỉ tham số. Số tham số này tốn rất nhiều bộ nhớ, tính toán, và cần rất nhiều dữ liệu để tránh quá khớp.

Giải pháp là **Convolutional Neural Network** (CNN, mạng nơ-ron tích chập), được xây trên **convolution** (phép tích chập).

### 5.4. Vì sao bắt đầu từ phát hiện biên

**Edge** (biên, còn gọi là cạnh) là chỗ độ sáng thay đổi đột ngột. Mạng cần tìm ra đặc trưng quan trọng trong ảnh để nhận diện vật thể và phân loại chính xác, và biên là loại đặc trưng cơ bản nhất. Trong một CNN, độ phức tạp của đặc trưng thường tăng dần theo độ sâu:

```mermaid
flowchart LR
    A["Ảnh đầu vào"] --> B["Lớp đầu: các đường biên"]
    B --> C["Lớp giữa: bộ phận của vật thể"]
    C --> D["Lớp sâu: vật thể hoàn chỉnh như khuôn mặt"]
    D --> E["Dự đoán"]
```

Giả sử bạn chụp một con phố. Ảnh có nhiều đường dọc của các tòa nhà và đường ngang của lan can. Một bộ phát hiện biên dọc làm nổi nhóm đường thứ nhất, bộ phát hiện biên ngang làm nổi nhóm thứ hai.

### 5.5. Phép tích chập

Ta cần một ma trận nhỏ gọi là **filter** (bộ lọc), còn gọi là **kernel**. Phép toán diễn ra như sau:

1. Đặt bộ lọc 3x3 lên góc trên bên trái của ảnh.
2. Nhân từng phần tử của bộ lọc với pixel nằm ngay dưới nó.
3. Cộng 9 tích lại, được một số của ảnh đầu ra.
4. Trượt bộ lọc sang phải một ô và lặp lại. Hết hàng thì xuống một ô, cho đến khi quét hết ảnh.

Kết quả là một ma trận mới, cho biết đặc trưng mà bộ lọc tìm kiếm xuất hiện mạnh ở đâu. Với ảnh $n \times n$ và bộ lọc $f \times f$, khi mỗi bước trượt một ô và không thêm viền, đầu ra có kích thước

$$(n - f + 1) \times (n - f + 1)$$

Ảnh xám 6x6 (một kênh) với bộ lọc 3x3 cho đầu ra $4 \times 4$.

### 5.6. Bộ lọc phát hiện biên dọc

Bộ lọc biên dọc cơ bản là

$$\begin{bmatrix} 1 & 0 & -1 \\ 1 & 0 & -1 \\ 1 & 0 & -1 \end{bmatrix}$$

Cách đọc rất đơn giản: cộng ba pixel cột trái, bỏ qua cột giữa, trừ ba pixel cột phải. Hai bên sáng như nhau thì kết quả bằng 0. Bên trái sáng hơn bên phải thì kết quả dương và lớn.

Xét ảnh 6x6 có nửa trái là 10 (sáng), nửa phải là 0 (tối). Mọi hàng đều giống nhau:

$$\begin{bmatrix} 10 & 10 & 10 & 0 & 0 & 0 \end{bmatrix}$$

Sau tích chập, cả 4 hàng của đầu ra đều là

$$\begin{bmatrix} 0 & 30 & 30 & 0 \end{bmatrix}$$

Dải giá trị 30 ở giữa chính là biên dọc mà bộ lọc tìm được. Trong ảnh tí hon này dải trông khá dày so với ảnh. Với ảnh lớn như 1000x1000, phép toán không đổi và dải phản hồi rất mảnh so với cả ảnh, nên đường biên hiện ra rõ ràng.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ma trận có hàng trên toàn 1, hàng giữa toàn 0, hàng dưới toàn -1 là bộ lọc biên **ngang**. Bộ lọc biên **dọc** có cột trái 1, cột giữa 0, cột phải -1. Tương tự, các ma trận Sobel và Scharr dạng hàng trên dương, hàng dưới âm cũng là bản phát hiện biên ngang.

## 6. Giải thích chi tiết

### 6.1. Dấu của kết quả cho biết hướng chuyển sáng tối

Đảo ảnh trên lại: nửa trái là 0, nửa phải là 10. Khi đó các số 30 thành -30. Đường biên vẫn ở chỗ cũ, nhưng hướng đã đổi.

- **Biên dương**: chuyển từ sáng sang tối (đọc từ trái sang phải, hoặc từ trên xuống dưới).
- **Biên âm**: chuyển từ tối sang sáng.

Nếu chỉ cần biết có biên hay không, hãy lấy giá trị tuyệt đối của ma trận đầu ra.

> [!TIP] Mẹo đọc bộ lọc
> Nhìn vào vị trí số dương và số âm. Bộ lọc phản hồi mạnh nhất với vùng ảnh sáng ở chỗ có số dương và tối ở chỗ có số âm.

### 6.2. Biên dọc, biên ngang và các biến thể

Biên dọc là chỗ trong vùng 3x3 có pixel sáng bên trái, tối bên phải. Biên ngang là chỗ có pixel sáng bên trên, tối bên dưới. Để có bộ lọc biên ngang, chỉ cần xoay bộ lọc dọc 90 độ.

Không có một bộ lọc tốt nhất cho mọi ảnh. Bảng dưới ghi dạng phát hiện biên dọc, mỗi ô là ba hàng viết lần lượt từ trên xuống:

| Bộ lọc | Hàng trên | Hàng giữa | Hàng dưới | Đặc điểm |
|---|---|---|---|---|
| Cơ bản | 1, 0, -1 | 1, 0, -1 | 1, 0, -1 | Ba hàng có trọng số bằng nhau |
| **Sobel** | 1, 0, -1 | 2, 0, -2 | 1, 0, -1 | Nhấn mạnh hàng giữa, ổn định hơn trước nhiễu |
| **Scharr** | 3, 0, -3 | 10, 0, -10 | 3, 0, -3 | Trọng số khác Sobel, đáp ứng đồng đều hơn theo các hướng |

Độ lớn đầu ra của ba bộ lọc khác nhau vì tổng trọng số khác nhau. Do đó đừng so trực tiếp con số giữa hai bộ lọc để kết luận biên nào mạnh hơn.

### 6.3. Từ chọn tay sang học tự động

Trước đây, các nhà nghiên cứu phải tự chọn từng giá trị trong bộ lọc. Cách làm của học sâu là coi 9 số của bộ lọc 3x3 là tham số:

$$W = \begin{bmatrix} w_1 & w_2 & w_3 \\ w_4 & w_5 & w_6 \\ w_7 & w_8 & w_9 \end{bmatrix}$$

Chúng được khởi tạo, rồi được tối ưu bằng **backpropagation** (lan truyền ngược) và gradient descent giống mọi trọng số khác.

```mermaid
flowchart LR
    A["Ảnh huấn luyện"] --> B["Tích chập với bộ lọc W"]
    B --> C["Các lớp tiếp theo"]
    C --> D["Hàm mất mát"]
    D --> E["Lan truyền ngược"]
    E --> F["Cập nhật 9 số của W"]
    F --> B
```

Nhờ vậy bạn không phải gõ tay các số 1, 0, -1. Mô hình có thể học ra bộ lọc giống Sobel, Scharr, hoặc một bộ lọc hợp với dữ liệu hơn. Nó cũng học được biên ở nhiều góc khác nhau, như 45 độ hay 73 độ, là những góc mà bộ lọc dọc và ngang không mô tả đúng.

> [!WARNING] Giới hạn cần nhớ
> Một bộ lọc 3x3 chỉ nhìn 9 pixel mỗi lần. Một mình nó không nhận ra được khuôn mặt hay ô tô. Khả năng đó đến từ việc dùng nhiều bộ lọc và xếp nhiều lớp chồng lên nhau.

> [!NOTE] Tên gọi tích chập
> Trong toán học, phép tích chập lật bộ lọc trước khi nhân. Phép "trượt, nhân, cộng" không lật có tên chính xác là **cross-correlation** (tương quan chéo). Cộng đồng học sâu quen gọi luôn là tích chập, và khi bộ lọc được học thì việc lật hay không không ảnh hưởng đến khả năng của mạng.

Phép tích chập là một trong những khối xây dựng chính của CNN. Nó góp mặt trong nhận diện khuôn mặt, phân loại ảnh, xử lý ảnh y tế và việc xe tự lái nhận diện biển báo giao thông.

## 7. Ví dụ minh họa

**Tình huống:** ảnh xám 6x6 có hai vùng sáng nằm ở góc trên bên trái và góc dưới bên phải, mỗi vùng 3x3 giá trị 10, phần còn lại là 0. Hãy tìm biên ngang.

$$X = \begin{bmatrix} 10 & 10 & 10 & 0 & 0 & 0 \\ 10 & 10 & 10 & 0 & 0 & 0 \\ 10 & 10 & 10 & 0 & 0 & 0 \\ 0 & 0 & 0 & 10 & 10 & 10 \\ 0 & 0 & 0 & 10 & 10 & 10 \\ 0 & 0 & 0 & 10 & 10 & 10 \end{bmatrix}$$

**Bước 1. Chọn bộ lọc.** Cần biên ngang nên dùng bộ lọc có hàng trên 1, hàng giữa 0, hàng dưới -1. Mỗi ô đầu ra bằng tổng hàng trên trừ tổng hàng dưới của cửa sổ 3x3.

**Bước 2. Tính kích thước.** $6 - 3 + 1 = 4$, đầu ra là 4x4.

**Bước 3. Xét hàng đầu và hàng cuối của đầu ra.** Ở hai vị trí này, hàng trên và hàng dưới của cửa sổ nằm trong cùng một nửa ảnh nên giống hệt nhau. Hiệu bằng 0.

**Bước 4. Xét hai hàng giữa của đầu ra.** Hàng trên của cửa sổ thuộc nửa trên của ảnh, hàng dưới thuộc nửa dưới. Trượt từ trái sang phải:

- Cột 1: tổng trên 30, tổng dưới 0, được 30.
- Cột 2: tổng trên 20, tổng dưới 10, được 10.
- Cột 3: tổng trên 10, tổng dưới 20, được -10.
- Cột 4: tổng trên 0, tổng dưới 30, được -30.

**Bước 5. Ghép kết quả.**

$$Y = \begin{bmatrix} 0 & 0 & 0 & 0 \\ 30 & 10 & -10 & -30 \\ 30 & 10 & -10 & -30 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Đọc kết quả.** Số 30 là biên dương: sáng ở trên, tối ở dưới. Số -30 là biên âm: tối ở trên, sáng ở dưới. Các số 10 và -10 xuất hiện khi cửa sổ phủ lên cả hai loại biên, nên hai tín hiệu trái dấu triệt tiêu một phần. Trên ảnh lớn, vùng chuyển tiếp này chỉ rộng vài pixel nên ít đáng kể.

Đoạn mã sau cài đặt đúng quy trình trên để bạn kiểm tra:

```python
import numpy as np

def conv2d(image, kernel):
    f = kernel.shape[0]
    height, width = image.shape
    out = np.zeros((height - f + 1, width - f + 1))
    for i in range(out.shape[0]):
        for j in range(out.shape[1]):
            patch = image[i:i + f, j:j + f]
            out[i, j] = np.sum(patch * kernel)
    return out

X = np.zeros((6, 6))
X[:3, :3] = 10
X[3:, 3:] = 10
horizontal = np.array([[1, 1, 1], [0, 0, 0], [-1, -1, -1]])

print(conv2d(X, horizontal))
```

Phép `patch * kernel` là nhân từng phần tử, không phải nhân ma trận.

## 8. Thực hành

**Đề bài.** Cho ảnh xám 5x5, mọi hàng đều là 0, 0, 8, 8, 8.

- [ ] Xác định kích thước đầu ra khi dùng bộ lọc 3x3.
- [ ] Tính tay đầu ra với bộ lọc biên dọc cơ bản.
- [ ] Giải thích dấu của các giá trị khác 0.
- [ ] Đoán đầu ra với bộ lọc biên ngang trước khi tính.
- [ ] Tính lại với bộ lọc Sobel dọc và so sánh.
- [ ] Kiểm tra bằng hàm `conv2d` ở phần ví dụ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đầu ra có kích thước $(5 - 3 + 1) \times (5 - 3 + 1) = 3 \times 3$.

**Biên dọc cơ bản:** mỗi hàng đầu ra là -24, -24, 0. Ở hai cửa sổ đầu, cột trái toàn 0 và cột phải toàn 8, nên được $0 - 24 = -24$. Cửa sổ thứ ba có cả hai cột bằng 8 nên được 0.

**Dấu âm** vì ảnh chuyển từ tối sang sáng khi đi từ trái sang phải.

**Biên ngang:** toàn bộ đầu ra bằng 0, vì các hàng của ảnh giống hệt nhau nên không có thay đổi theo chiều dọc.

**Sobel dọc:** mỗi hàng đầu ra là -32, -32, 0. Vị trí biên không đổi, chỉ độ lớn khác vì tổng trọng số mỗi cột là 4 thay vì 3.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bộ lọc dọc với bộ lọc ngang** — bộ lọc biên dọc so sánh cột trái với cột phải; bộ lọc biên ngang so sánh hàng trên với hàng dưới.
- **Nhầm nhân từng phần tử với nhân ma trận** — tích chập nhân các phần tử cùng vị trí rồi cộng lại thành một số. Trong NumPy dùng `*` rồi `np.sum`, không dùng `@`.
- **Nhầm giá trị âm với "không có biên"** — số âm lớn vẫn là biên mạnh, chỉ ngược hướng. Số gần 0 mới cho thấy không có thay đổi theo hướng đang xét.
- **Nhầm kích thước đầu ra với kích thước ảnh gốc** — khi không thêm viền, đầu ra nhỏ đi còn $n - f + 1$ mỗi chiều.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao không nên nối thẳng một ảnh lớn vào lớp dày đặc?
2. Phép tích chập tạo ra một ô của đầu ra như thế nào?
3. Vì sao bộ lọc có cột 1, 0, -1 lại phát hiện được biên dọc?
4. Để bộ lọc được học từ dữ liệu có lợi gì so với chọn tay?

## 11. Câu hỏi ôn tập

### Câu 1

Một hệ thống trên ô tô phải cho biết từng chiếc xe phía trước đang nằm ở đâu trong khung hình. Đây là bài toán nào?

A. Phân loại ảnh, vì chỉ cần gán cho cả khung hình một nhãn có xe hoặc không  
B. Phát hiện đối tượng, vì cần vị trí của từng xe  
C. Chuyển phong cách, vì cần biến đổi khung hình thành một ảnh mới dễ nhìn  
D. Phát hiện biên, vì danh sách đường biên đã đủ cho biết đâu là xe  

**Đáp án:** B. **Giải thích:** Phát hiện đối tượng xác định nhiều đối tượng và vẽ hộp bao quanh từng cái. Phân loại ảnh không cho vị trí. Chuyển phong cách tạo ảnh mới chứ không định vị. Đường biên chỉ là đặc trưng cấp thấp, chưa cho biết vật nào là xe.

### Câu 2

Một ảnh xám 8x8 được tích chập với bộ lọc 3x3, mỗi bước trượt một ô và không thêm viền. Đầu ra có kích thước nào?

A. 8x8  
B. 5x5  
C. 6x6  
D. 3x3  

**Đáp án:** C. **Giải thích:** Kích thước mỗi chiều là $8 - 3 + 1 = 6$. Đầu ra 8x8 chỉ có được khi thêm viền. 5x5 là kết quả của phép trừ $8 - 3$ mà quên cộng 1. 3x3 là kích thước bộ lọc.

### Câu 3

Một vùng ảnh 3x3 có ba hàng lần lượt là (5, 5, 1), (6, 4, 2) và (7, 3, 0). Áp bộ lọc có mỗi hàng là (1, 0, -1) lên vùng này thì được giá trị nào?

A. 15  
B. -15  
C. 21  
D. 33  

**Đáp án:** A. **Giải thích:** Tổng cột trái là $5 + 6 + 7 = 18$, tổng cột phải là $1 + 2 + 0 = 3$, hiệu bằng 15. -15 là trừ ngược chiều. 21 là cộng hai cột ngoài thay vì trừ. 33 là tổng cả chín pixel, tức bỏ qua trọng số của bộ lọc.

### Câu 4

Phát biểu nào đúng về phát hiện biên bằng tích chập? (chọn nhiều)

A. Bộ lọc biên ngang có thể thu được bằng cách xoay bộ lọc biên dọc 90 độ  
B. Bộ lọc Sobel là lựa chọn tốt nhất cho mọi loại ảnh và mọi bài toán  
C. Bộ lọc Sobel đặt trọng số lớn hơn cho hàng hoặc cột đi qua tâm  
D. Giá trị đầu ra âm lớn vẫn cho thấy có biên tại vị trí đó  

**Đáp án:** A, C, D. **Giải thích:** Xoay bộ lọc đổi hướng so sánh từ trái phải sang trên dưới. Sobel dùng trọng số 2 ở giữa. Số âm lớn là biên theo hướng ngược. B sai vì không có bộ lọc nào tốt nhất cho mọi trường hợp.

### Câu 5

Đúng hay sai: Lấy giá trị tuyệt đối của đầu ra giúp ta phân biệt rõ hơn biên chuyển từ sáng sang tối với biên chuyển từ tối sang sáng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giá trị tuyệt đối xóa dấu, nên 30 và -30 đều thành 30. Cách này dùng khi ta không quan tâm hướng của biên.

### Câu 6

Trong một CNN, cách thông thường để xác định các giá trị của bộ lọc là gì?

A. Lập trình viên chọn sẵn bộ lọc Sobel và giữ cố định suốt quá trình huấn luyện  
B. Lấy giá trị trung bình các pixel của toàn bộ ảnh huấn luyện làm giá trị bộ lọc  
C. Sinh ngẫu nhiên một lần rồi dùng nguyên các giá trị đó khi dự đoán  
D. Coi chúng là tham số và tối ưu bằng lan truyền ngược  

**Đáp án:** D. **Giải thích:** Bộ lọc được học từ dữ liệu giống các trọng số khác. A giữ cách chọn tay, không thích nghi với dữ liệu. B không gắn với mục tiêu của bài toán. C chỉ có bước khởi tạo mà không huấn luyện.

### Câu 7

Giả sử bạn Minh đưa vào hệ thống chuyển phong cách một ảnh chụp cây cầu làm ảnh nội dung và một bức tranh sơn dầu làm ảnh phong cách. Kết quả mong đợi là gì?

A. Cảnh trong bức tranh sơn dầu, được làm sắc nét như ảnh chụp cây cầu  
B. Cây cầu trong ảnh chụp, được vẽ theo nét của bức tranh  
C. Nhãn cho biết ảnh chụp cây cầu có cùng loại với bức tranh hay không  
D. Ảnh chụp cây cầu kèm các hộp bao quanh những chi tiết giống bức tranh  

**Đáp án:** B. **Giải thích:** Nội dung lấy từ ảnh chụp, phong cách lấy từ bức tranh. A đảo ngược vai trò hai ảnh. C là bài toán phân loại. D là kiểu đầu ra của phát hiện đối tượng.

### Câu 8

Câu hỏi tự luận: Vì sao mạng chỉ gồm các lớp dày đặc gặp khó khăn với ảnh kích thước lớn?

**Đáp án:** Mỗi nơ-ron của lớp đầu nối với mọi giá trị pixel, nên số tham số tăng rất nhanh theo kích thước ảnh, gây tốn bộ nhớ và tính toán. Mô hình nhiều tham số như vậy cũng cần rất nhiều dữ liệu để tránh quá khớp.

## 12. Tóm tắt kiến thức

- Thị giác máy tính gồm các bài toán như phân loại ảnh, phát hiện đối tượng và chuyển phong cách.
- Ảnh lớn làm mạng dày đặc có quá nhiều tham số; CNN giải quyết bằng phép tích chập.
- Tích chập trượt bộ lọc trên ảnh, nhân từng phần tử rồi cộng; ảnh $n \times n$ với bộ lọc $f \times f$ cho đầu ra cạnh $n - f + 1$.
- Bộ lọc dọc so trái với phải, bộ lọc ngang so trên với dưới; dấu kết quả cho biết hướng chuyển sáng tối.
- Sobel và Scharr là các bộ lọc thiết kế tay với trọng số khác nhau.
- CNN coi giá trị bộ lọc là tham số và học chúng bằng lan truyền ngược, kể cả biên ở góc nghiêng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên tự đọc thêm: toán tử Sobel, toán tử Scharr, khái niệm cross-correlation, chương về mạng tích chập trong sách Deep Learning và trong sách Dive into Deep Learning.

## 14. Bài học tiếp theo

Tiếp theo là [Padding và stride](./02-padding-va-stride.md). Bạn vừa thấy ảnh bị nhỏ đi sau mỗi lần tích chập, và bài sau cho bạn cách kiểm soát kích thước đầu ra.
