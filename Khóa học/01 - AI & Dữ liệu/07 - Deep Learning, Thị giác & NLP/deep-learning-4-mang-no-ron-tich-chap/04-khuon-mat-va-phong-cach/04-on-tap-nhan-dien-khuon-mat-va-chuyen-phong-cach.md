---
id: "dl4--21"
title: "Ôn tập: Nhận diện khuôn mặt và chuyển phong cách"
description: "Sau bài này bạn hệ thống lại được nhận diện khuôn mặt và neural style transfer, tự tính được triplet loss, ma trận Gram và kích thước đầu ra của tích chập 1D, 3D."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "face-recognition", "style-transfer", "on-tap"]
objectives:
  - "Phân biệt được xác minh và nhận diện khuôn mặt, giải thích vì sao cần one-shot learning"
  - "So sánh được cách huấn luyện bằng triplet loss và bằng phân loại nhị phân trên mạng Siamese"
  - "Liệt kê được các thành phần của hàm chi phí style transfer và vai trò của từng thành phần"
  - "Vận dụng được công thức để tính triplet loss, ma trận Gram và kích thước đầu ra tích chập 1D, 3D"
prerequisites:
  - "Bài trước: Hàm chi phí của style transfer và tích chập 1D, 3D"
assessment: true
---

# Ôn tập: Nhận diện khuôn mặt và chuyển phong cách

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại hai ứng dụng của CNN: so khớp khuôn mặt và ghép phong cách tranh vào ảnh. Cả hai đều dựa trên một ý: dùng đặc trưng ở các lớp ẩn của mạng, không chỉ dùng nhãn đầu ra.

## 1. Tổng quan

Module này có hai mạch nội dung.

Mạch thứ nhất là nhận diện khuôn mặt. Mạng biến mỗi ảnh thành một vector số, gọi là mã hóa. Hai ảnh được so sánh bằng khoảng cách giữa hai vector. Nhờ vậy hệ thống làm việc được khi mỗi người chỉ có một ảnh lưu sẵn.

Mạch thứ hai là neural style transfer. Ở đây trọng số của mạng được giữ cố định, còn thứ được tối ưu là các pixel của ảnh mới. Cuối mạch là phần mở rộng tích chập sang dữ liệu 1D và 3D.

Bài ôn này giúp bạn nhớ thuật ngữ, tránh các cặp khái niệm dễ nhầm và tự kiểm tra bằng bộ câu hỏi có giải thích.

## 2. Mục tiêu học tập

- [ ] Phân biệt xác minh và nhận diện khuôn mặt, giải thích được bài toán one-shot.
- [ ] So sánh triplet loss với cách phân loại nhị phân trên mạng Siamese.
- [ ] Viết và giải thích hàm chi phí nội dung, phong cách và tổng.
- [ ] Tính được triplet loss, ma trận Gram và kích thước đầu ra tích chập 1D, 3D.

## 3. Kiến thức cần chuẩn bị

- [Nhận diện khuôn mặt: one-shot, Siamese và triplet loss](./01-nhan-dien-khuon-mat-one-shot-siamese-va-triplet-loss.md)
- [Neural style transfer và điều mạng học được](./02-neural-style-transfer-va-dieu-mang-hoc-duoc.md)
- Bài ngay trước: [Hàm chi phí của style transfer và tích chập 1D, 3D](./03-ham-chi-phi-cua-style-transfer-va-tich-chap-1d-3d.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Đặc trưng ở lớp ẩn của CNN"] --> B["Mã hóa khuôn mặt"]
    A --> C["Kích hoạt và ma trận Gram"]
    B --> D["Mạng Siamese"]
    D --> E["Triplet loss"]
    D --> F["Phân loại nhị phân"]
    C --> G["Chi phí nội dung và phong cách"]
    G --> H["Gradient descent trên pixel ảnh G"]
    A --> I["Tích chập 1D và 3D"]
```

Gốc của sơ đồ là đặc trưng mà CNN học được. Với khuôn mặt, đặc trưng ở lớp sâu trở thành mã hóa, và mạng được huấn luyện bằng triplet loss hoặc phân loại nhị phân. Với style transfer, kích hoạt lớp ẩn mô tả nội dung, ma trận Gram mô tả phong cách. Tích chập 1D và 3D là cùng phép toán đó, áp dụng cho dữ liệu có số chiều khác.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Face verification** (xác minh khuôn mặt) | Bài toán một đối một: ảnh có đúng là người mang tên hoặc ID đã khai không | Quẹt thẻ nhân viên rồi nhìn vào camera |
| **Face recognition** (nhận diện khuôn mặt) | Bài toán một đối nhiều: ảnh là ai trong cơ sở dữ liệu nhiều người | Đi qua cổng, máy tự gọi đúng tên |
| **Liveness detection** (phát hiện sự sống) | Kiểm tra trước camera là người thật, không phải ảnh hay video; có thể học có giám sát | Chặn việc giơ ảnh in trước camera |
| **One-shot learning** (học từ một ví dụ) | Nhận ra một người khi chỉ có một ảnh mẫu của họ | Nhân viên mới nộp một ảnh thẻ |
| **Similarity function** (hàm tương đồng) | Hàm $d(x_1, x_2)$ cho giá trị nhỏ nếu cùng người, lớn nếu khác người | Cùng người khi $d \le \tau$ |
| **Threshold** $\tau$ (ngưỡng) | Mốc quyết định hai ảnh có cùng người không | Hạ $\tau$ thì hệ thống khắt khe hơn |
| **Encoding / embedding** (mã hóa) | Vector $f(x)$ biểu diễn ảnh, ví dụ 128 số | $f(x_1)$ là vector của ảnh $x_1$ |
| **Siamese network** (mạng song sinh) | Hai nhánh cùng kiến trúc, cùng trọng số, xử lý hai ảnh | Tính $f(x_1)$ và $f(x_2)$ |
| **Triplet loss** (hàm mất mát bộ ba) | Kéo Anchor gần Positive, đẩy Anchor xa Negative kèm một khoảng lề | Hai ảnh của An và một ảnh của Bình |
| **Hard triplet** (bộ ba khó) | Bộ ba có $d(A,P)$ gần bằng $d(A,N)$ | Hai người khác nhau nhưng trông rất giống |
| **Pre-computing embeddings** (tính sẵn mã hóa) | Tính trước vector cho ảnh trong cơ sở dữ liệu | Lúc kiểm tra chỉ chạy mạng cho ảnh mới |
| **Neural style transfer** (chuyển phong cách) | Tạo ảnh G mang nội dung của ảnh C và phong cách của ảnh S | Ảnh phố vẽ theo kiểu sơn dầu |
| **Content cost** (chi phí nội dung) | Độ khác nhau giữa kích hoạt của C và G tại một lớp | Giữ bố cục và đối tượng chính |
| **Gram matrix** (ma trận Gram) | Ma trận $n_C \times n_C$, mỗi ô đo mức hai kênh cùng kích hoạt | Kênh "sọc dọc" đi cùng kênh "màu cam" |
| **Style cost** (chi phí phong cách) | Độ khác nhau giữa ma trận Gram của S và G, cộng qua nhiều lớp | Giữ màu, nét cọ, hoa văn |
| **Total variation loss** (mất mát biến thiên toàn phần) | Phạt chênh lệch giữa các pixel kề nhau để ảnh mượt | Giảm nhiễu hạt trong ảnh G |
| **1D / 3D convolution** (tích chập 1D, 3D) | Tích chập trên chuỗi hoặc trên khối | Tín hiệu EKG, ảnh CT, video |

Các công thức chính:

$$d(x_1, x_2) = \lVert f(x_1) - f(x_2) \rVert_2^2$$

$$\mathcal{L}(A,P,N) = \max\left(\lVert f(A)-f(P) \rVert^2 - \lVert f(A)-f(N) \rVert^2 + \alpha,\; 0\right)$$

$$J_{content}(C,G) = \frac{1}{2}\sum \left(A^{[l](C)} - A^{[l](G)}\right)^2$$

$$G^{[l]}_{kk'} = \sum_{i=1}^{n_H}\sum_{j=1}^{n_W} A^{[l]}_{ijk}\, A^{[l]}_{ijk'}$$

$$J^{[l]}_{style}(S,G) = \frac{1}{(2 n_H n_W n_C)^2}\sum_{k}\sum_{k'} \left(G^{[l](S)}_{kk'} - G^{[l](G)}_{kk'}\right)^2$$

$$J(G) = \alpha J_{content}(C,G) + \beta J_{style}(S,G), \quad J_{style} = \sum_l \lambda^{[l]} J^{[l]}_{style}$$

Trong triplet loss, $\alpha$ là khoảng lề (margin). Trong $J(G)$, $\alpha$ là trọng số của nội dung. Hai ký hiệu trùng tên nhưng không liên quan.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Total variation loss là "biến thiên toàn phần", không phải hàm mất mát tổng quát. Đây là thành phần thêm vào tùy chọn, dạng $\gamma J_{TV}(G)$. Công thức cơ bản của style transfer chỉ gồm chi phí nội dung và chi phí phong cách.

> [!NOTE] Về con số 100 lần
> Tài liệu khóa học nêu: xác minh đúng 99%, đem nhận diện trên 100 người thì lỗi tăng khoảng 100 lần. Đây là cách ước lượng thô. Nếu giả sử 100 phép so độc lập, mỗi phép sai 1%, xác suất có ít nhất một phép sai là $1 - 0{,}99^{100} \approx 63\%$ (tính tay). Kết luận vẫn đúng: cơ sở dữ liệu càng lớn, độ chính xác xác minh càng phải cao, ví dụ từ 99,9% trở lên.

## 6. Ví dụ minh họa

### Làm mẫu câu 4: tính triplet loss

Đề cho $d(A,P) = 0{,}5$, $d(A,N) = 0{,}6$ (đều là khoảng cách bình phương) và lề $\alpha = 0{,}2$.

1. Lấy hiệu hai khoảng cách: $0{,}5 - 0{,}6 = -0{,}1$.
2. Cộng lề: $-0{,}1 + 0{,}2 = 0{,}1$.
3. Lấy giá trị lớn hơn giữa kết quả và 0: loss bằng $0{,}1$.

Loại phương án sai: chọn 0 là quên lề, vì Negative tuy đã xa hơn Positive nhưng chưa xa đủ 0,2. Chọn 0,3 là đảo dấu hai khoảng cách. Chọn 1,3 là cộng cả ba số.

```python
def triplet_loss(d_ap, d_an, alpha):
    return max(d_ap - d_an + alpha, 0.0)

print(round(triplet_loss(0.5, 0.6, 0.2), 2))
```

### Làm mẫu câu 9: một phần tử của ma trận Gram

Lớp có $n_H = 1$, $n_W = 2$, $n_C = 2$. Kênh 1 có giá trị $(1, 2)$, kênh 2 có giá trị $(3, 0)$.

1. $G_{12}$ ghép kênh 1 với kênh 2 tại cùng vị trí.
2. Nhân từng cặp: $1 \times 3 = 3$ và $2 \times 0 = 0$.
3. Cộng lại: $G_{12} = 3$.

Loại phương án sai: 5 là $G_{11}$, 9 là $G_{22}$. Còn 6 đến từ việc ghép giá trị 2 của kênh 1 với giá trị 3 của kênh 2, tức là lấy hai vị trí khác nhau.

### Làm mẫu câu 11: kích thước qua hai lớp tích chập 1D

Công thức khi không padding, stride 1 là $n - f + 1$.

1. Lớp đầu: $14 - 5 + 1 = 10$, có 16 bộ lọc nên đầu ra là $10 \times 16$.
2. Lớp hai: mỗi bộ lọc dài 5 và phải phủ đủ 16 kênh, tức $5 \times 16$.
3. Độ dài mới: $10 - 5 + 1 = 6$, có 32 bộ lọc nên đầu ra là $6 \times 32$.

Lỗi hay gặp là nhân hoặc cộng số kênh của hai lớp. Số kênh đầu ra chỉ bằng số bộ lọc của lớp đang xét.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Xác minh và nhận diện | Xác minh có kèm tên hoặc ID, so một lần. Nhận diện phải dò trong nhiều người |
| Softmax và hàm tương đồng | Softmax gắn mỗi đầu ra với một người. Hàm tương đồng chỉ so hai ảnh |
| Khoảng cách $d$ và xác suất $\hat{y}$ | $d$ nhỏ nghĩa là cùng người. Với đầu ra logistic, $\hat{y}$ gần 1 mới là cùng người |
| Dữ liệu huấn luyện và lúc dùng | Huấn luyện triplet loss cần nhiều ảnh mỗi người. Lúc đăng ký người mới chỉ cần một ảnh |
| Trọng số mạng và pixel ảnh G | Style transfer giữ nguyên trọng số mạng, chỉ cập nhật pixel của G |
| Kích hoạt và ma trận Gram | Kích hoạt còn giữ vị trí, hợp cho nội dung. Gram cộng gộp mọi vị trí, hợp cho phong cách |
| Lớp nông và lớp sâu cho nội dung | Lớp nông ép G giống từng pixel. Lớp sâu chỉ giữ đối tượng và bố cục |

> [!WARNING] Cảnh báo
> Ảnh G được cập nhật theo $G := G - \eta \, \partial J(G) / \partial G$. Đây là gradient theo ảnh, không phải theo $W^{[l]}$ hay $b^{[l]}$.

## 8. Câu hỏi ôn tập

### Câu 1

Giả sử một công ty cho nhân viên quẹt thẻ, sau đó camera kiểm tra khuôn mặt người quẹt có khớp với chủ thẻ không. Đây là bài toán nào?

A. Xác minh khuôn mặt, so một ảnh với đúng một danh tính đã khai  
B. Nhận diện khuôn mặt, dò ảnh trong toàn bộ danh sách nhân viên  
C. Phát hiện sự sống, xác định trước camera là người thật hay ảnh in  
D. Phát hiện đối tượng, khoanh hộp quanh từng khuôn mặt trong khung hình  

**Đáp án:** A. **Giải thích:** Thẻ đã cho biết danh tính cần kiểm tra nên đây là bài toán một đối một. B là một đối nhiều, không cần thẻ. C chỉ chống giả mạo, không cho biết có đúng chủ thẻ. D chỉ tìm vị trí khuôn mặt.

### Câu 2

Giả sử một văn phòng dùng CNN với lớp softmax, mỗi đầu ra ứng với một nhân viên, và mỗi người chỉ có một ảnh. Những vấn đề nào sẽ gặp phải? (chọn nhiều)

A. Một ảnh cho mỗi người là quá ít để mạng tổng quát hóa tốt  
B. Mạng không thể dùng lớp tích chập cho ảnh khuôn mặt màu  
C. Khi tuyển người mới phải thêm đầu ra và huấn luyện lại  
D. Lớp softmax chỉ hoạt động được khi có đúng hai lớp  

**Đáp án:** A, C. **Giải thích:** Dữ liệu quá ít và số đầu ra cố định là hai hạn chế chính. B sai vì tích chập xử lý tốt ảnh nhiều kênh. D sai vì softmax dùng cho nhiều lớp.

### Câu 3

Đúng hay sai: Trong mạng Siamese, hai nhánh xử lý hai ảnh có hai bộ trọng số riêng, được cập nhật độc lập với nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai nhánh dùng chung một bộ tham số. Nhờ vậy cùng một hàm $f$ được áp dụng cho cả hai ảnh và khoảng cách giữa hai mã hóa mới có ý nghĩa.

### Câu 4

Một bộ ba ảnh có khoảng cách bình phương giữa Anchor và Positive là 0,5, giữa Anchor và Negative là 0,6. Khoảng lề là 0,2. Triplet loss của bộ ba này bằng bao nhiêu?

A. 0  
B. 0,3  
C. 0,1  
D. 1,3  

**Đáp án:** C. **Giải thích:** $\max(0{,}5 - 0{,}6 + 0{,}2,\; 0) = 0{,}1$. A bỏ quên lề. B lấy $0{,}6 - 0{,}5 + 0{,}2$, tức đảo dấu. D cộng cả ba số.

### Câu 5

Vì sao khi huấn luyện bằng triplet loss không nên chỉ chọn bộ ba một cách ngẫu nhiên?

A. Ảnh chọn ngẫu nhiên làm mạng không thể tính được mã hóa  
B. Phần lớn bộ ba quá dễ, loss bằng 0 nên mạng học được rất ít  
C. Ngẫu nhiên khiến Anchor và Positive thuộc hai người khác nhau  
D. Gradient descent chỉ chạy được khi các bộ ba được xếp theo tên  

**Đáp án:** B. **Giải thích:** Người khác nhau chọn ngẫu nhiên thường khác xa, điều kiện đã thỏa sẵn. Nên ưu tiên bộ ba có $d(A,P)$ gần $d(A,N)$. A và D không đúng với cách mạng hoạt động. C sai vì Positive theo định nghĩa luôn cùng người với Anchor.

### Câu 6

Trong cách dùng mạng Siamese kèm một đơn vị hồi quy logistic, đầu vào của đơn vị logistic và nhãn được thiết lập thế nào?

A. Đầu vào là pixel của hai ảnh, nhãn là tên của người trong ảnh thứ nhất  
B. Đầu vào là mã hóa của một ảnh, nhãn là số thứ tự của người trong danh sách  
C. Đầu vào là ma trận Gram của hai ảnh, nhãn là khoảng cách giữa hai ảnh  
D. Đầu vào là độ chênh từng phần tử của hai mã hóa, nhãn là 1 nếu cùng người  

**Đáp án:** D. **Giải thích:** Đầu ra là $\hat{y} = \sigma\left(\sum_k w_k \vert f(x_i)_k - f(x_j)_k \vert + b\right)$; có thể thay độ chênh tuyệt đối bằng đặc trưng chi-bình phương $(f(x_i)_k - f(x_j)_k)^2 / (f(x_i)_k + f(x_j)_k)$. Nhãn bằng 0 khi khác người. A và B quay về bài toán phân loại theo người. C dùng công cụ của style transfer.

### Câu 7

Hệ thống chấm công có vài nghìn nhân viên, mỗi lượt kiểm tra đang chạy lại mạng cho toàn bộ ảnh đã lưu. Nêu cách tăng tốc và giải thích vì sao không làm giảm chất lượng so khớp.

**Đáp án:** Tính sẵn mã hóa của mọi ảnh trong cơ sở dữ liệu và lưu lại; khi có ảnh mới chỉ tính mã hóa của ảnh đó rồi so với các vector đã lưu. Kết quả không đổi vì trọng số mạng cố định nên mỗi ảnh luôn cho cùng một mã hóa.

### Câu 8

Trong style transfer, nếu tính chi phí nội dung ở một lớp rất nông thì ảnh G có xu hướng nào?

A. Bám rất sát giá trị pixel của ảnh nội dung  
B. Chỉ cần có cùng loại đối tượng với ảnh nội dung, bố cục tùy ý  
C. Sao chép màu và nét cọ của ảnh phong cách tại đúng từng vị trí  
D. Giữ nguyên là ảnh nhiễu ngẫu nhiên vì lớp nông không có gradient  

**Đáp án:** A. **Giải thích:** Lớp nông giữ chi tiết cạnh và màu nên ép G gần như trùng C. B nghiêng về đặc điểm của lớp rất sâu. C không liên quan đến chi phí nội dung. D sai vì gradient vẫn truyền được về pixel. Thực tế thường chọn lớp ở mức giữa.

### Câu 9

Một lớp có chiều cao 1, chiều rộng 2 và 2 kênh. Kênh 1 có giá trị (1, 2), kênh 2 có giá trị (3, 0) tại hai vị trí tương ứng. Phần tử Gram giữa kênh 1 và kênh 2 bằng bao nhiêu?

A. 5  
B. 3  
C. 6  
D. 9  

**Đáp án:** B. **Giải thích:** $1 \times 3 + 2 \times 0 = 3$. A là phần tử của kênh 1 với chính nó. D là phần tử của kênh 2 với chính nó. C ghép hai giá trị ở hai vị trí khác nhau.

### Câu 10

Những phát biểu nào đúng về quá trình tối ưu trong neural style transfer? (chọn nhiều)

A. Ảnh G thường được khởi tạo bằng nhiễu ngẫu nhiên  
B. Trọng số của CNN được huấn luyện lại cho mỗi cặp ảnh C và S  
C. Gradient descent cập nhật trực tiếp các pixel của ảnh G  
D. Tăng $\beta$ so với $\alpha$ làm ảnh G bám ảnh nội dung hơn  

**Đáp án:** A, C. **Giải thích:** Mạng đã huấn luyện sẵn, ví dụ VGG, được giữ cố định và chỉ dùng để trích đặc trưng, nên B sai. D sai vì $\beta$ là trọng số của phong cách.

### Câu 11

Tín hiệu 1D dài 14, một kênh. Lớp đầu dùng 16 bộ lọc dài 5, lớp hai dùng 32 bộ lọc dài 5, không padding, stride 1. Đầu ra của lớp hai có kích thước nào?

A. 10 × 32  
B. 6 × 16  
C. 6 × 512  
D. 6 × 32  

**Đáp án:** D. **Giải thích:** Độ dài giảm từ 14 xuống 10 rồi xuống 6; số kênh bằng số bộ lọc của lớp hai là 32. A chỉ giảm độ dài một lần. B giữ số kênh của lớp đầu. C nhân số bộ lọc của hai lớp.

### Câu 12

Đầu vào là khối CT kích thước 14 × 14 × 14 với một kênh. Áp dụng 16 bộ lọc 5 × 5 × 5, không padding, stride 1. Kích thước đầu ra là gì?

A. 10 × 10 × 14 × 16  
B. 10 × 10 × 10 × 1  
C. 10 × 10 × 10 × 16  
D. 14 × 14 × 14 × 16  

**Đáp án:** C. **Giải thích:** Cả ba chiều đều giảm còn $14 - 5 + 1 = 10$, và 16 bộ lọc tạo 16 kênh. A không trượt bộ lọc theo chiều sâu. B bỏ quên số bộ lọc. D là kết quả khi có padding giữ nguyên kích thước.

### Câu 13

Đơn vị ẩn ở lớp đầu và ở các lớp sâu của một ConvNet khác nhau thế nào về thứ chúng phát hiện?

**Đáp án:** Đơn vị ở lớp đầu nhìn một vùng nhỏ của ảnh và phản ứng với cạnh hoặc màu. Đơn vị ở lớp sâu nhìn vùng rộng hơn và phản ứng với cấu trúc phức tạp, như bộ phận hoặc cả đối tượng (chó, hoa, chữ viết).

### Câu 14

Đúng hay sai: Một mạng đã được huấn luyện bằng triplet loss có thể nhận người mới chỉ bằng cách lưu thêm ảnh hoặc mã hóa của họ, không cần huấn luyện lại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mạng học cách so sánh khuôn mặt, không ghi nhớ danh sách người cố định. Vì vậy người mới chỉ cần được thêm vào cơ sở dữ liệu.

## 9. Tóm tắt kiến thức

- Xác minh là một đối một, nhận diện là một đối nhiều và đòi hỏi độ chính xác cao hơn nhiều. Liveness detection chống giả mạo bằng ảnh hoặc video.
- One-shot learning được giải bằng cách học hàm khoảng cách giữa các mã hóa, so với ngưỡng $\tau$.
- Mạng Siamese dùng chung trọng số, huấn luyện bằng triplet loss hoặc phân loại nhị phân. Bộ ba khó giúp mạng học hiệu quả.
- Theo tài liệu khóa học, một ví dụ dữ liệu huấn luyện là 10.000 ảnh của 1.000 người. Hệ thống thương mại dùng hàng triệu ảnh, nên tải mô hình đã huấn luyện sẵn là lựa chọn thực tế.
- Style transfer tối ưu pixel của G theo chi phí nội dung và chi phí phong cách dựa trên ma trận Gram.
- Lớp nông phát hiện cạnh và màu, lớp sâu phát hiện bộ phận và đối tượng.
- Tích chập áp dụng được cho dữ liệu 1D và 3D với cùng quy tắc kích thước theo từng chiều.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa Deep Learning 4. Bước tiếp theo gợi ý là Deep Learning 5: mô hình chuỗi. Ở đó bạn sẽ gặp RNN và LSTM, vốn thường hợp với dữ liệu chuỗi hơn tích chập 1D, và có cơ sở để so sánh hai cách làm.
