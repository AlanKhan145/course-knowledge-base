---
id: "dl4--16"
title: "Phân đoạn ngữ nghĩa và U-Net"
description: "Sau bài này bạn giải thích được phân đoạn ngữ nghĩa, tự tính một phép tích chập chuyển vị và mô tả được kiến trúc U-Net cùng vai trò của kết nối tắt."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "semantic-segmentation", "u-net", "transposed-convolution"]
objectives:
  - "So sánh nhận diện đối tượng, phát hiện đối tượng và phân đoạn ngữ nghĩa qua dạng đầu ra"
  - "Tính được kết quả và kích thước đầu ra của một phép tích chập chuyển vị"
  - "Mô tả luồng dữ liệu và kích thước tensor qua encoder, decoder và lớp ra của U-Net"
  - "Giải thích vì sao kết nối tắt giúp đường biên phân đoạn chính xác hơn"
prerequisites:
  - "Bài trước: Thuật toán YOLO và region proposal"
assessment: true
---

# Phân đoạn ngữ nghĩa và U-Net

> [!SUMMARY] Tóm tắt nhanh
> Phân đoạn ngữ nghĩa gán một nhãn cho từng pixel, nhờ đó máy biết chính xác hình dạng của từng vùng trong ảnh. U-Net làm việc này bằng cách nén ảnh để hiểu ngữ cảnh, phóng to trở lại và dùng kết nối tắt để giữ chi tiết.

## 1. Tổng quan

Hộp giới hạn cho biết một vật nằm ở khoảng nào, nhưng không cho biết nó có hình dạng ra sao. Một chiếc xe tự lái cần biết chính xác phần nào của mặt đường có thể lăn bánh, và một bác sĩ cần biết ranh giới của khối u. Bài này giới thiệu bài toán phân đoạn ngữ nghĩa, phép tích chập chuyển vị và kiến trúc U-Net. Đây là bài học nội dung cuối của phần phát hiện và phân đoạn đối tượng, nối tiếp các ý tưởng định vị và phát hiện bằng hộp giới hạn.

## 2. Mục tiêu học tập

- [ ] So sánh nhận diện đối tượng, phát hiện đối tượng và phân đoạn ngữ nghĩa qua dạng đầu ra.
- [ ] Tính được kết quả và kích thước đầu ra của một phép tích chập chuyển vị.
- [ ] Mô tả luồng dữ liệu và kích thước tensor qua encoder, decoder và lớp ra của U-Net.
- [ ] Giải thích vì sao kết nối tắt giúp đường biên phân đoạn chính xác hơn.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Thuật toán YOLO và region proposal](./04-thuat-toan-yolo-va-region-proposal.md). Bạn nên nhớ hai điều:

- Một lớp tích chập với bộ lọc $f \times f$, padding $p$, stride $s$ biến cạnh $n$ thành $\lfloor (n + 2p - f)/s \rfloor + 1$. Số kênh đầu ra bằng số bộ lọc.
- **Max pooling** (gộp cực đại) làm giảm chiều cao và chiều rộng nhưng giữ nguyên số kênh.

## 4. Thử đoán trước

1. Ảnh có hai con mèo đứng sát nhau. Nếu chỉ tô màu theo loại vật, bạn có đếm được số mèo không?
2. Làm thế nào để một ma trận $2 \times 2$ trở thành $4 \times 4$ bằng một bộ lọc học được?
3. Sau khi thu ảnh xuống rất nhỏ rồi phóng to lại, chi tiết nào dễ bị mất nhất?

## 5. Kiến thức cốt lõi

### 5.1. Ba mức độ hiểu một bức ảnh

| Bài toán | Câu hỏi được trả lời | Đầu ra với ảnh có mèo |
|---|---|---|
| **Object recognition** (nhận diện đối tượng) | Trong ảnh có gì, có mèo hay không | Một nhãn cho cả ảnh |
| **Object detection** (phát hiện đối tượng) | Đối tượng nằm ở đâu | Một hộp giới hạn (bounding box) quanh mèo |
| **Semantic segmentation** (phân đoạn ngữ nghĩa) | Mỗi pixel thuộc về lớp nào | Vùng pixel của mèo, theo sát đường viền |

Phân đoạn ngữ nghĩa được dùng khi bài toán cần độ chính xác không gian cao hơn mức mà hộp giới hạn đáp ứng được.

### 5.2. Gán nhãn cho từng pixel

Giả sử ảnh chụp một chiếc xe trên đường. Ta quy ước nhãn 1 là xe, nhãn 2 là tòa nhà, nhãn 3 là mặt đường. Đầu ra là một bảng số cùng chiều cao và chiều rộng với ảnh, mỗi ô chứa nhãn của pixel tương ứng. Một góc nhỏ của bảng có thể trông như sau:

| Hàng | Cột 1 | Cột 2 | Cột 3 | Cột 4 |
|---|---|---|---|---|
| Hàng 1 | 2 | 2 | 2 | 2 |
| Hàng 2 | 2 | 1 | 1 | 2 |
| Hàng 3 | 3 | 1 | 1 | 3 |
| Hàng 4 | 3 | 3 | 3 | 3 |

Mô hình phải học để đoán đúng từng ô, thay vì chỉ đoán bốn con số mô tả một hộp.

### 5.3. Vì sao mạng phân loại là chưa đủ

Một CNN phân loại ảnh thu nhỏ dần chiều cao, chiều rộng và kết thúc bằng một vector xác suất cho cả ảnh. Vector đó không còn cho biết pixel nào là xe. Mạng phân đoạn cần thêm một nửa phía sau để đưa biểu diễn trở lại kích thước ảnh:

- **Encoder** (bộ mã hóa): giảm kích thước không gian, tăng số kênh, trích xuất đặc trưng.
- **Decoder** (bộ giải mã): phóng to trở lại để cho ra nhãn của từng pixel.

### 5.4. Tích chập chuyển vị

**Transposed convolution** (tích chập chuyển vị) là phép biến một đầu vào nhỏ thành đầu ra lớn hơn, ví dụ $2 \times 2$ thành $4 \times 4$. Bộ lọc của nó được học khi huấn luyện.

| Tiêu chí | Tích chập thường | Tích chập chuyển vị |
|---|---|---|
| Vị trí đặt bộ lọc | Trượt trên đầu vào | Đặt lên đầu ra |
| Cách tính | Nhân từng phần tử rồi cộng thành một số | Lấy một số đầu vào nhân cả bộ lọc, ghi thành một mảng |
| Chỗ các vị trí chồng nhau | Một pixel đầu vào được dùng nhiều lần | Các giá trị ghi vào cùng ô được cộng lại |
| Vai trò của stride | Bước nhảy trên đầu vào | Bước nhảy trên đầu ra |
| Ví dụ kích thước | $6 \times 6 \times 3$ qua 5 bộ lọc $3 \times 3 \times 3$ thành $4 \times 4 \times 5$ | $2 \times 2$ qua bộ lọc $3 \times 3$ thành $4 \times 4$ |

Tích chập thường với $p = 0$, $s = 1$ làm đầu vào nhỏ đi. Khi dùng padding "same" và stride 1 thì kích thước giữ nguyên. Tích chập chuyển vị với stride lớn hơn 1 được dùng để làm kích thước tăng lên.

### 5.5. Kiến trúc U-Net

**U-Net** là kiến trúc phổ biến cho phân đoạn ảnh, do Olaf Ronneberger, Philipp Fischer và Thomas Brox đề xuất, ban đầu để phân đoạn ảnh y tế. Nó gồm encoder, một đoạn đáy gọi là **bottleneck** (nút thắt cổ chai), decoder, và các **skip connection** (kết nối tắt) nối hai nửa ở cùng độ phân giải.

```mermaid
flowchart TD
    I["Ảnh đầu vào h x w x 3"] --> E1["Encoder tầng 1: conv và ReLU"]
    E1 -->|"max pooling"| E2["Encoder tầng 2: conv và ReLU"]
    E2 -->|"max pooling"| B["Bottleneck: nhỏ nhất, nhiều kênh nhất"]
    B -->|"conv chuyển vị"| D2["Decoder tầng 2: ghép và conv"]
    D2 -->|"conv chuyển vị"| D1["Decoder tầng 1: ghép và conv"]
    E2 -->|"kết nối tắt"| D2
    E1 -->|"kết nối tắt"| D1
    D1 -->|"conv 1x1"| O["Đầu ra h x w x số lớp"]
```

Sơ đồ rút gọn còn hai tầng. Mạng thật thường lặp nhiều tầng hơn. Trong các hình vẽ U-Net quen thuộc, ảnh đầu vào được vẽ như một hình chữ nhật mỏng và kết nối tắt là các mũi tên xám nằm ngang, tạo nên hình chữ U.

### 5.6. Lớp ra và bản đồ phân đoạn

Sau decoder, biểu diễn đã trở lại kích thước $h \times w$. Một lớp tích chập $1 \times 1$ đổi số kênh thành số lớp, cho đầu ra $h \times w \times \text{num\_classes}$. Có 3 lớp thì đầu ra là $h \times w \times 3$, có 10 lớp thì là $h \times w \times 10$.

Tại mỗi pixel, ta có một điểm số cho mỗi lớp. Phép **argmax** (lấy chỉ số của giá trị lớn nhất) theo chiều kênh cho ra nhãn của pixel đó. Kết quả là **segmentation map** (bản đồ phân đoạn) kích thước $h \times w$.

## 6. Giải thích chi tiết

### 6.1. Nén thì được ngữ cảnh, mất vị trí

Khi đi sâu vào encoder, mỗi ô trong biểu diễn "nhìn" một vùng ảnh ngày càng rộng. Nhờ vậy mạng hiểu được ngữ cảnh: đây là một con mèo. Đổi lại, lưới ngày càng thô. Một lớp giữa có thể biết có con mèo ở góc dưới bên phải, nhưng không còn đủ chi tiết để vẽ đúng đường viền của nó.

Tích chập chuyển vị khôi phục được kích thước, nhưng không tự khôi phục được thông tin đã mất. Nếu decoder chỉ dựa vào đặc trưng cấp cao, đường biên thường nhòe và các kết cấu nhỏ bị bỏ qua.

### 6.2. Kết nối tắt giải quyết việc đó thế nào

U-Net sao chép khối kích hoạt ở mỗi tầng encoder sang tầng decoder tương ứng, rồi **concatenation** (ghép nối) theo chiều kênh. Lớp tích chập phía sau nhận cùng lúc hai loại thông tin:

- Từ dưới lên: đặc trưng cấp cao, cho biết vùng này là gì.
- Từ kết nối tắt: đặc trưng độ phân giải cao, cho biết cạnh, lông mèo hay vách tế bào nằm chính xác ở đâu.

Ví dụ, khối $64 \times 64 \times 16$ từ decoder ghép với khối $64 \times 64 \times 16$ từ encoder thành $64 \times 64 \times 32$. Chiều cao và chiều rộng không đổi, chỉ số kênh cộng lại.

> [!TIP] Phân biệt với ResNet
> Kết nối tắt của ResNet cộng từng phần tử trong một khối ngắn, chủ yếu để mạng sâu dễ huấn luyện. Kết nối tắt của U-Net ghép kênh và bắc từ encoder sang decoder, để trả lại chi tiết không gian.

### 6.3. Kích thước đầu ra của tích chập chuyển vị

Với cạnh đầu vào $n$, bộ lọc $f$, stride $s$, padding $p$ và phần bù đầu ra $p_{out}$:

$$n_{out} = (n - 1)s - 2p + f + p_{out}$$

Ở đây padding có tác dụng cắt bớt viền của đầu ra. Với $n = 2$, $f = 3$, $s = 2$, $p = 1$, $p_{out} = 1$ ta được $n_{out} = 4$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nêu bộ lọc $3 \times 3$, $s = 2$, $p = 1$ biến $2 \times 2$ thành $4 \times 4$. Theo công thức chuẩn, các tham số này chỉ cho $3 \times 3$. Muốn được $4 \times 4$ cần thêm một hàng và một cột ở phía dưới, bên phải, tức $p_{out} = 1$. Nếu không có padding ($p = 0$, $p_{out} = 0$) thì đầu ra là $5 \times 5$.

### 6.4. Huấn luyện và giới hạn

Có thể xem phân đoạn là phân loại lặp lại trên mọi pixel. Hàm mất mát thường dùng là cross-entropy tính tại từng pixel rồi lấy trung bình. Dữ liệu huấn luyện vì thế cần nhãn đến từng pixel, tốn công gán hơn nhiều so với vẽ hộp.

> [!WARNING] Cẩn thận lớp hiếm
> Giả sử khối u chỉ chiếm 1% số pixel. Mô hình đoán "không có u" ở mọi nơi vẫn đúng 99% số pixel (tính tay) nhưng hoàn toàn vô dụng. Hãy xem thêm IoU của từng lớp, và cân nhắc đặt trọng số cho lớp hiếm trong hàm mất mát.

Phân đoạn ngữ nghĩa cũng không tách các cá thể cùng loại. Hai chiếc xe dính nhau sẽ thành một vùng "xe". Bài toán tách từng cá thể gọi là **instance segmentation** (phân đoạn thực thể).

> [!NOTE] U-Net bản gốc
> Bản gốc dùng tích chập không padding, nên đầu ra nhỏ hơn ảnh vào và phải cắt đặc trưng của encoder trước khi ghép. Bài này dùng padding "same" để kích thước khớp nhau, dễ theo dõi hơn.

### 6.5. U-Net và tích chập chuyển vị được dùng ở đâu

| Lĩnh vực | Công việc cụ thể |
|---|---|
| Y tế | Phân đoạn tim, phổi, xương đòn trên X-quang; khối u trên MRI não; tế bào ung thư; ảnh CT |
| Xe tự lái | Tách xe, người đi bộ, vạch kẻ đường, vùng đường lái được để tránh chướng ngại vật |
| Ảnh vệ tinh | Phân loại địa hình, đo diện tích rừng, phát hiện vật thể |
| Nông nghiệp | Phát hiện cây trồng và vùng bị bệnh |
| Chỉnh sửa ảnh | Tách nền tự động, đổi màu riêng một đối tượng |
| Robot | Xác định và tương tác với vật thể trong môi trường thật |

Riêng tích chập chuyển vị còn xuất hiện trong **GAN** (mạng đối sinh) để tạo ảnh độ phân giải cao, và trong **super-resolution** (siêu phân giải) để cải thiện ảnh độ phân giải thấp.

## 7. Ví dụ minh họa

**Đề bài.** Tính tích chập chuyển vị của đầu vào $2 \times 2$ dưới đây với bộ lọc $3 \times 3$, $s = 2$, $p = 1$, đầu ra $4 \times 4$. Bộ lọc là ví dụ tự chọn.

$$X = \begin{bmatrix} 2 & 1 \\ 3 & 2 \end{bmatrix}, \quad K = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$

**Cách làm.** Dựng một khung nháp $5 \times 5$ toàn số 0. Mỗi số đầu vào tạo một mảng $3 \times 3$. Các mảng cách nhau 2 ô vì $s = 2$.

1. Số 2 (trên trái): đặt $2K$ tại góc trên trái của khung.
2. Số 1 (trên phải): đặt $1K$, dịch sang phải 2 ô. Cột giữa chồng lên mảng đầu, nên cộng lại chứ không ghi đè.
3. Số 3 (dưới trái): đặt $3K$, dịch xuống 2 ô.
4. Số 2 (dưới phải): đặt $2K$, dịch sang phải 2 ô và xuống 2 ô.

Sau khi cộng mọi phần chồng lấn (tính tay):

$$\begin{bmatrix} 2 & 2 & 3 & 1 & 1 \\ 2 & 4 & 3 & 2 & 1 \\ 5 & 5 & 8 & 3 & 3 \\ 3 & 6 & 5 & 4 & 2 \\ 3 & 3 & 5 & 2 & 2 \end{bmatrix}$$

Ô chính giữa nhận đóng góp từ cả bốn mảng: $2 + 1 + 3 + 2 = 8$.

5. Áp dụng $p = 1$: bỏ hàng trên cùng và cột trái cùng. Vì $p_{out} = 1$, hàng dưới và cột phải được giữ lại.

$$Y = \begin{bmatrix} 4 & 3 & 2 & 1 \\ 5 & 8 & 3 & 3 \\ 6 & 5 & 4 & 2 \\ 3 & 5 & 2 & 2 \end{bmatrix}$$

Đoạn mã sau làm đúng các bước trên:

```python
import numpy as np

X = np.array([[2, 1], [3, 2]])
K = np.array([[1, 1, 1], [1, 2, 1], [1, 1, 1]])
s = 2

canvas = np.zeros((5, 5), dtype=int)
for i in range(2):
    for j in range(2):
        top, left = i * s, j * s
        canvas[top:top + 3, left:left + 3] += X[i, j] * K

Y = canvas[1:, 1:]
print(Y)
```

## 8. Thực hành

**Đề bài.**

1. Giữ nguyên bộ lọc $K$ gồm số 2 ở giữa và số 1 ở tám ô còn lại, với $s = 2$, $p = 1$, đầu ra $4 \times 4$. Tính tay tích chập chuyển vị cho đầu vào có hàng trên là $(1, 0)$, hàng dưới là $(2, 3)$.
2. Một U-Net nhỏ nhận ảnh $64 \times 64 \times 3$, phân 3 lớp, dùng padding "same". Encoder có hai tầng với 16 và 32 kênh, mỗi tầng kết thúc bằng max pooling $2 \times 2$. Bottleneck có 64 kênh. Mỗi tích chập chuyển vị gấp đôi cạnh và đưa số kênh về bằng tầng encoder tương ứng. Ghi kích thước tensor ở từng bước.

Tự kiểm tra:

- [ ] Đã cộng các ô chồng lấn, không ghi đè.
- [ ] Đã cắt đúng hàng trên và cột trái của khung nháp.
- [ ] Đã cộng số kênh sau mỗi lần ghép.
- [ ] Đầu ra cuối có cùng chiều cao, chiều rộng với ảnh vào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** Khung nháp $5 \times 5$ trước khi cắt:

$$\begin{bmatrix} 1 & 1 & 1 & 0 & 0 \\ 1 & 2 & 1 & 0 & 0 \\ 3 & 3 & 6 & 3 & 3 \\ 2 & 4 & 5 & 6 & 3 \\ 2 & 2 & 5 & 3 & 3 \end{bmatrix}$$

Bỏ hàng đầu và cột đầu:

$$\begin{bmatrix} 2 & 1 & 0 & 0 \\ 3 & 6 & 3 & 3 \\ 4 & 5 & 6 & 3 \\ 2 & 5 & 3 & 3 \end{bmatrix}$$

**Câu 2.**

| Bước | Kích thước |
|---|---|
| Ảnh vào | $64 \times 64 \times 3$ |
| Encoder tầng 1 | $64 \times 64 \times 16$ |
| Sau pooling | $32 \times 32 \times 16$ |
| Encoder tầng 2 | $32 \times 32 \times 32$ |
| Sau pooling | $16 \times 16 \times 32$ |
| Bottleneck | $16 \times 16 \times 64$ |
| Chuyển vị, rồi ghép với tầng 2 | $32 \times 32 \times 32$, ghép thành $32 \times 32 \times 64$ |
| Conv decoder tầng 2 | $32 \times 32 \times 32$ |
| Chuyển vị, rồi ghép với tầng 1 | $64 \times 64 \times 16$, ghép thành $64 \times 64 \times 32$ |
| Conv decoder tầng 1 | $64 \times 64 \times 16$ |
| Conv $1 \times 1$ | $64 \times 64 \times 3$ |

</details>

## 9. Những lỗi thường gặp

- **Nhầm phân đoạn ngữ nghĩa với phát hiện đối tượng** — phát hiện trả về hộp và lớp của hộp; phân đoạn trả về lớp của từng pixel.
- **Nhầm tích chập chuyển vị với phép nghịch đảo tích chập** — nó chỉ tạo đầu ra lớn hơn bằng trọng số học được, không lấy lại đúng giá trị ban đầu.
- **Nhầm ghép kênh với cộng phần tử** — U-Net ghép hai khối nên số kênh tăng; phép cộng kiểu ResNet giữ nguyên số kênh.
- **Nhầm số kênh đầu ra với 3 kênh màu** — số kênh ở lớp ra bằng số lớp cần phân đoạn, không phụ thuộc ảnh vào là RGB.

## 10. Giải thích bằng lời của bạn

Hãy viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Khi nào hộp giới hạn là đủ, khi nào phải phân đoạn đến từng pixel?
2. Tích chập chuyển vị làm một đầu vào nhỏ lớn lên bằng cách nào?
3. Encoder được gì và mất gì khi nén ảnh?
4. Nếu bỏ hết kết nối tắt của U-Net, bản đồ phân đoạn sẽ thay đổi ra sao và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một nhóm làm xe tự lái cần biết chính xác phần nào trong ảnh là mặt đường có thể lái được. Bài toán nào phù hợp nhất?

A. Nhận diện đối tượng, gán cho cả ảnh một nhãn là có đường hay không  
B. Phân đoạn ngữ nghĩa, gán cho mỗi pixel trong ảnh một nhãn lớp  
C. Phát hiện đối tượng, vẽ một hộp giới hạn lớn bao quanh toàn bộ con đường  
D. Định vị đối tượng, dự đoán tọa độ tâm và kích thước của con đường  

**Đáp án:** B. **Giải thích:** Vùng lái được có hình dạng bất kỳ nên cần nhãn theo pixel. A không cho vị trí. C và D chỉ cho một hình chữ nhật, trong đó lẫn cả vỉa hè, xe khác hoặc vật cản.

### Câu 2

Một U-Net nhận ảnh RGB kích thước $128 \times 128$ và cần phân đoạn thành 10 lớp, đầu ra có cùng chiều cao, chiều rộng với ảnh. Tensor điểm số ở lớp ra có kích thước nào?

A. $128 \times 128 \times 3$  
B. $128 \times 128 \times 1$  
C. $128 \times 128 \times 10$  
D. $10 \times 10 \times 128$  

**Đáp án:** C. **Giải thích:** Mỗi pixel cần một điểm số cho mỗi lớp nên có 10 kênh. A nhầm với số kênh màu. B là kích thước kiểu bản đồ nhãn sau argmax, không phải tensor điểm số. D đảo lẫn số lớp với kích thước ảnh.

### Câu 3

Vai trò chính của kết nối tắt trong U-Net là gì?

A. Giảm chiều cao và chiều rộng của biểu diễn để mạng tính toán nhanh hơn  
B. Thay thế các lớp tích chập chuyển vị trong việc phóng to biểu diễn  
C. Chuyển điểm số ở lớp ra thành nhãn lớp cho từng pixel của ảnh  
D. Đưa đặc trưng độ phân giải cao từ encoder sang decoder  

**Đáp án:** D. **Giải thích:** Đặc trưng ở tầng sớm còn giữ cạnh và kết cấu, giúp đường biên chính xác. A là việc của pooling hoặc stride. B sai vì kết nối tắt không làm tăng kích thước. C là việc của argmax.

### Câu 4

Những phát biểu nào về U-Net là đúng? (chọn nhiều)

A. Trong encoder, chiều cao và chiều rộng giảm dần còn số kênh thường tăng  
B. Trong decoder, max pooling được dùng để đưa biểu diễn về kích thước ảnh gốc  
C. Trọng số của bộ lọc tích chập chuyển vị được học trong quá trình huấn luyện  
D. Kết nối tắt cộng nhãn thật của từng pixel vào đầu vào của decoder  

**Đáp án:** A, C. **Giải thích:** A và C mô tả đúng encoder và phép phóng to có tham số học được. B sai vì max pooling làm giảm kích thước. D sai vì kết nối tắt chuyển đặc trưng của encoder, không chuyển nhãn thật.

### Câu 5

Đúng hay sai: Phân đoạn ngữ nghĩa tự gán cho hai con mèo đứng sát nhau hai nhãn khác nhau để tách riêng từng con.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phân đoạn ngữ nghĩa gán nhãn theo lớp, nên pixel của cả hai con đều mang nhãn "mèo". Tách từng cá thể là việc của phân đoạn thực thể.

### Câu 6

Một lớp tích chập chuyển vị có đầu vào $4 \times 4$, bộ lọc $3 \times 3$, stride 2, padding 1 và phần bù đầu ra 1. Kích thước không gian của đầu ra là bao nhiêu?

A. $8 \times 8$  
B. $7 \times 7$  
C. $9 \times 9$  
D. $10 \times 10$  

**Đáp án:** A. **Giải thích:** $(4 - 1) \times 2 - 2 \times 1 + 3 + 1 = 8$. B là kết quả khi quên phần bù đầu ra. C là kích thước khi không cắt padding và không bù. D là kết quả khi không trừ padding mà vẫn cộng phần bù.

### Câu 7

Trong tích chập chuyển vị, một ô đầu ra nhận giá trị 6 từ một vị trí đặt bộ lọc và giá trị 4 từ vị trí khác. Không có đóng góp nào khác. Ô đó bằng bao nhiêu?

A. 4, vì giá trị ghi sau đè lên giá trị ghi trước  
B. 6, vì chỉ giữ lại giá trị lớn nhất  
C. 5, vì lấy trung bình hai giá trị  
D. 10, vì hai giá trị được cộng lại  

**Đáp án:** D. **Giải thích:** Các đóng góp chồng lấn được cộng: $6 + 4 = 10$. Ghi đè, lấy lớn nhất hay lấy trung bình đều không thuộc định nghĩa của phép này.

### Câu 8

Câu hỏi tự luận: vì sao một mạng chỉ gồm encoder và decoder, không có kết nối tắt, thường cho đường biên phân đoạn kém chính xác?

**Đáp án:** Khi encoder nén ảnh, thông tin vị trí chi tiết như cạnh và kết cấu bị mất dần, và decoder không thể tự khôi phục chỉ từ đặc trưng cấp cao. Kết nối tắt đưa đặc trưng độ phân giải cao sang decoder, nên mạng vừa biết vật đó là gì vừa biết đường viền nằm ở đâu.

## 12. Tóm tắt kiến thức

- Phân đoạn ngữ nghĩa gán một nhãn lớp cho từng pixel, chi tiết hơn hộp giới hạn.
- Tích chập chuyển vị nhân mỗi số đầu vào với cả bộ lọc, đặt lên đầu ra theo stride và cộng phần chồng lấn.
- Encoder thu nhỏ biểu diễn để lấy ngữ cảnh; decoder phóng to để trở về kích thước ảnh.
- Kết nối tắt ghép đặc trưng của encoder vào decoder để giữ chi tiết không gian.
- Lớp conv $1 \times 1$ cho đầu ra $h \times w \times \text{num\_classes}$, argmax theo kênh cho bản đồ phân đoạn.
- U-Net xuất phát từ ảnh y tế và được dùng rộng rãi cho ảnh vệ tinh, xe tự lái, nông nghiệp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: bài báo "U-Net: Convolutional Networks for Biomedical Image Segmentation" của Ronneberger, Fischer và Brox; bài báo "Fully Convolutional Networks for Semantic Segmentation"; tài liệu về lớp ConvTranspose2d của PyTorch; khái niệm Dice loss và mean IoU.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Phát hiện và phân đoạn đối tượng](./06-on-tap-phat-hien-va-phan-doan-doi-tuong.md). Bài này giúp bạn đặt định vị, phát hiện và phân đoạn cạnh nhau để chọn đúng cách làm cho từng bài toán.
