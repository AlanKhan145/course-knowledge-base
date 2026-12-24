---
id: "dl4--20"
title: "Hàm chi phí của style transfer và tích chập 1D, 3D"
description: "Sau bài này, bạn viết được hàm chi phí của neural style transfer và tính được kích thước đầu ra của tích chập 1D, 3D."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "style-transfer", "gram-matrix", "conv1d", "conv3d"]
objectives:
  - "Giải thích vai trò của chi phí nội dung, chi phí phong cách và các trọng số trong hàm chi phí tổng"
  - "Tính được ma trận Gram, chi phí nội dung và chi phí phong cách trên ví dụ nhỏ"
  - "So sánh tác động của việc chọn lớp nông và lớp sâu khi đo nội dung"
  - "Vận dụng công thức kích thước đầu ra cho tích chập 1D, 2D và 3D"
prerequisites:
  - "Bài trước: Neural style transfer và điều mạng học được"
assessment: true
---

# Hàm chi phí của style transfer và tích chập 1D, 3D

> [!SUMMARY] Tóm tắt nhanh
> Neural style transfer tạo ảnh mới bằng cách giảm dần một hàm chi phí đo độ lệch về nội dung và phong cách. Phép tích chập dùng cho ảnh cũng mở rộng được cho chuỗi 1D và khối 3D.

## 1. Tổng quan

**Neural style transfer** (NST, chuyển phong cách bằng mạng nơ-ron) lấy nội dung của một ảnh và phong cách của một ảnh khác để tạo ra ảnh mới. Muốn máy làm được việc đó, ta phải biến hai yêu cầu "giống nội dung" và "giống phong cách" thành con số có thể tối ưu. Bài này xây dựng các con số ấy từ kích hoạt của một **CNN** (mạng nơ-ron tích chập). Phần cuối đưa phép tích chập ra khỏi phạm vi ảnh, sang tín hiệu 1D như điện tâm đồ và khối 3D như ảnh CT.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của chi phí nội dung, chi phí phong cách và các trọng số trong hàm chi phí tổng.
- [ ] Tính được ma trận Gram, chi phí nội dung và chi phí phong cách trên ví dụ nhỏ.
- [ ] So sánh tác động của việc chọn lớp nông và lớp sâu khi đo nội dung.
- [ ] Vận dụng công thức kích thước đầu ra cho tích chập 1D, 2D và 3D.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Neural style transfer và điều mạng học được](./02-neural-style-transfer-va-dieu-mang-hoc-duoc.md).

Hai điều cần nhớ:

- Kích hoạt của lớp $l$ là một khối $A^{[l]}$ có kích thước $n_H \times n_W \times n_C$ (cao, rộng, số kênh). Mỗi kênh cho biết một loại đặc trưng xuất hiện mạnh hay yếu ở từng vị trí.
- Với tích chập không padding, stride 1, đầu vào dài $n$ và bộ lọc dài $f$ cho đầu ra dài $n - f + 1$.

## 4. Thử đoán trước

1. Khi chạy style transfer, gradient descent thay đổi trọng số của mạng hay thay đổi thứ gì khác?
2. Hai ảnh có cùng phong cách nhưng vẽ hai vật khác nhau. Làm sao đo được "cùng phong cách" mà không so từng vị trí?
3. Một tín hiệu dài 14 giá trị đi qua bộ lọc dài 5 sẽ cho đầu ra dài bao nhiêu?

## 5. Kiến thức cốt lõi

### 5.1. Đầu vào, đầu ra và hàm chi phí tổng

Thuật toán có ba ảnh:

- $C$ (**content image**, ảnh nội dung): chứa nội dung chính cần giữ lại.
- $S$ (**style image**, ảnh phong cách): chứa phong cách nghệ thuật cần áp dụng.
- $G$ (**generated image**, ảnh sinh ra): có nội dung giống $C$ và mang phong cách của $S$.

Để biết $G$ tốt đến đâu, ta định nghĩa **cost function** (hàm chi phí) $J(G)$. Giá trị càng nhỏ, ảnh càng đạt yêu cầu:

$$J(G) = \alpha \, J_{content}(C, G) + \beta \, J_{style}(S, G)$$

Hai **siêu tham số** $\alpha$ và $\beta$ điều chỉnh mức độ quan trọng của nội dung và phong cách. Tăng $\beta$ so với $\alpha$ thì ảnh ngả mạnh về nét vẽ của $S$. Tăng $\alpha$ thì ảnh bám sát $C$ hơn.

NST do Leon Gatys, Alexander Ecker và Matthias Bethge phát triển, công bố năm 2015 trong bài báo "A Neural Algorithm of Artistic Style".

### 5.2. Quy trình tối ưu ảnh

```mermaid
flowchart TD
    A["Nhập ảnh C và ảnh S"] --> B["Khởi tạo G ngẫu nhiên"]
    B --> C["Đưa C, S, G qua CNN đã huấn luyện"]
    C --> D["Tính chi phí nội dung và phong cách"]
    D --> E["Tính đạo hàm của J theo từng pixel của G"]
    E --> F["Cập nhật pixel của G"]
    F --> G["Đã đủ số bước lặp chưa"]
    G -->|"Chưa"| C
    G -->|"Rồi"| H["Xuất ảnh G"]
```

Ảnh $G$ ban đầu thường là **white noise** (nhiễu trắng), mỗi pixel nhận một giá trị ngẫu nhiên. Kích thước có thể là $100 \times 100 \times 3$, $500 \times 500 \times 3$ hoặc cỡ khác. Sau đó **gradient descent** cập nhật chính các pixel:

$$G := G - \eta \, \frac{\partial J(G)}{\partial G}$$

Ở đây $\eta$ là **learning rate** (tốc độ học), còn $\frac{\partial J(G)}{\partial G}$ là gradient của chi phí theo ảnh. Gradient có cùng kích thước với $G$. Qua nhiều bước, đám nhiễu dần hiện ra nội dung của $C$ được vẽ bằng phong cách của $S$.

### 5.3. Chi phí nội dung

**Content cost** (chi phí nội dung) đo mức giống nhau về nội dung giữa $C$ và $G$. Ta không so pixel trực tiếp mà so kích hoạt tại một lớp ẩn $l$ của một mạng đã huấn luyện trước, ví dụ **VGG**.

Gọi $A^{[l](C)}$ là kích hoạt của lớp $l$ khi đưa $C$ vào mạng, $A^{[l](G)}$ là kích hoạt cùng lớp khi đưa $G$ vào:

$$J_{content}(C, G) = \frac{1}{2} \sum_{i,j,k} \left( A^{[l](C)}_{ijk} - A^{[l](G)}_{ijk} \right)^2$$

- Hiệu hai kích hoạt đo sự khác biệt về nội dung.
- Bình phương loại bỏ dấu âm và phạt nặng hơn các sai lệch lớn.
- Hằng số chuẩn hóa như $\frac{1}{2}$ không quá quan trọng, vì $\alpha$ có thể bù lại.

Nếu trải phẳng hai khối thành hai vector, công thức trên là một nửa bình phương **khoảng cách Euclid** (chuẩn L2) giữa chúng: $\frac{1}{2} \lVert a^{(C)} - a^{(G)} \rVert_2^2$. Hai vector gần nhau nghĩa là hai ảnh có nội dung tương đồng. Giảm chi phí này bằng gradient descent buộc $G$ giữ lại đối tượng chính và bố cục của $C$.

### 5.4. Chọn lớp nào để đo nội dung

| Lớp được chọn | Điều mà $G$ bị ép phải giống | Kết quả |
|---|---|---|
| Nông, gần đầu vào | Giá trị pixel, màu sắc, đường nét | $G$ gần như sao lại $C$, khó đổi phong cách |
| Trung bình | Bộ phận, hình khối, bố cục | Giữ được nội dung mà vẫn còn chỗ cho phong cách |
| Sâu, gần đầu ra | Sự có mặt của đối tượng và bố cục tổng thể | $G$ có thể khác $C$ nhiều ở chi tiết |

Ví dụ: ảnh $C$ có một con chó. Nếu đo ở lớp sâu, $G$ chỉ cần có một con chó ở bố cục tương tự, không cần giống từng pixel. Trong thực tế, $l$ thường được chọn ở mức trung bình, không quá nông và không quá sâu.

### 5.5. Phong cách và ma trận Gram

**Phong cách** của ảnh được định nghĩa qua mối quan hệ giữa các kênh đặc trưng trong cùng một lớp. Giả sử một kênh phản ứng với nét sọc đứng, một kênh khác phản ứng với màu cam. Nếu hai kênh thường mạnh ở cùng vị trí, tranh có nhiều nét sọc màu cam.

**Gram matrix** (ma trận Gram, còn gọi là **style matrix** hay ma trận phong cách) ghi lại quan hệ đó:

$$\mathcal{G}^{[l]}_{kk'} = \sum_{i=1}^{n_H} \sum_{j=1}^{n_W} A^{[l]}_{ijk} \, A^{[l]}_{ijk'}$$

- $i, j$ là vị trí theo chiều cao và chiều rộng.
- $k, k'$ là chỉ số hai kênh.
- Ma trận có kích thước $n_C \times n_C$.

Với kích hoạt không âm (sau ReLU), $\mathcal{G}_{kk'}$ lớn cho thấy hai kênh hay cùng bật mạnh. Gần bằng 0 cho thấy chúng hiếm khi xuất hiện cùng nhau. Vì đã cộng qua mọi vị trí, ma trận Gram không còn thông tin "cái gì nằm ở đâu". Nó chỉ giữ lại "những đặc trưng nào đi cùng nhau".

### 5.6. Chi phí phong cách

**Style cost** (chi phí phong cách) tại lớp $l$ so hai ma trận Gram của $S$ và $G$:

$$J^{[l]}_{style}(S, G) = \frac{1}{(2 \, n_H n_W n_C)^2} \sum_{k} \sum_{k'} \left( \mathcal{G}^{[l](S)}_{kk'} - \mathcal{G}^{[l](G)}_{kk'} \right)^2$$

Phân số đứng trước là hệ số chuẩn hóa. Ảnh đẹp hơn khi dùng nhiều lớp cùng lúc:

$$J_{style}(S, G) = \sum_{l} \lambda^{[l]} J^{[l]}_{style}(S, G)$$

Trọng số $\lambda^{[l]}$ cân bằng đóng góp của từng lớp. Lớp thấp nắm bắt đặc trưng đơn giản như cạnh và **texture** (kết cấu bề mặt). Lớp cao nắm bắt đặc trưng phức tạp như hình dạng và bố cục.

### 5.7. Thêm số hạng làm mượt

Ảnh sinh ra có thể lốm đốm nhiễu. Một mở rộng thường dùng là thêm **total variation loss** (chi phí biến đổi tổng thể):

$$J(G) = \alpha \, J_{content}(C, G) + \beta \, J_{style}(S, G) + \gamma \, J_{TV}(G)$$

Một dạng phổ biến của số hạng này cộng bình phương chênh lệch giữa các pixel kề nhau:

$$J_{TV}(G) = \sum_{i,j,k} \left[ (G_{i+1,j,k} - G_{ijk})^2 + (G_{i,j+1,k} - G_{ijk})^2 \right]$$

Trọng số $\gamma$ điều chỉnh độ mượt. $\gamma$ quá lớn thì ảnh bị nhòe, mất nét vẽ.

### 5.8. Tích chập 1D, 2D và 3D

CNN xử lý dữ liệu có cấu trúc không gian. Nó phổ biến nhất với ảnh, nhưng cùng một ý tưởng "trượt bộ lọc và tái sử dụng trọng số" dùng được cho chuỗi và khối.

**Tích chập 2D.** Ảnh $14 \times 14$ tích chập với bộ lọc $5 \times 5$ cho đầu ra $10 \times 10$. Ảnh RGB có 3 kênh nên bộ lọc là $5 \times 5 \times 3$. Dùng 16 bộ lọc thì được $10 \times 10 \times 16$.

**Tích chập 1D.** **Điện tâm đồ** (EKG) là chuỗi thời gian ghi điện áp tại từng thời điểm, trong đó các đỉnh nhọn lặp lại theo nhịp tim. Giả sử đoạn tín hiệu có 14 giá trị và một kênh:

- Bộ lọc dài 5 (thay vì $5 \times 5$) trượt dọc tín hiệu, cho đầu ra dài 10.
- Với 16 bộ lọc, đầu ra là $10 \times 16$.
- Lớp kế tiếp dùng bộ lọc dài 5, sâu 16. Với 32 bộ lọc, đầu ra là $6 \times 32$.

**Tích chập 3D.** Dữ liệu 3D có chiều cao, chiều rộng và chiều sâu. **CT scan** dùng tia X chụp nhiều lát cắt rồi ghép thành mô hình 3D của cơ thể. Video cũng xem được là khối 3D, với thời gian là một chiều. Giả sử đầu vào là khối $14 \times 14 \times 14$ một kênh:

- Bộ lọc $5 \times 5 \times 5$ cho đầu ra $10 \times 10 \times 10$.
- Với 16 bộ lọc, đầu ra là $10 \times 10 \times 10 \times 16$.
- Lớp kế tiếp dùng bộ lọc $5 \times 5 \times 5 \times 16$. Với 32 bộ lọc, đầu ra là $6 \times 6 \times 6 \times 32$.

| Loại | Dữ liệu điển hình | Bộ lọc trượt theo | Ứng dụng |
|---|---|---|---|
| 1D | EKG, giá tài chính, âm thanh, cảm biến IoT | 1 chiều | Phát hiện nhịp tim bất thường, tìm mẫu trong chuỗi |
| 2D | Ảnh | 2 chiều | Nhận dạng ảnh, phát hiện đối tượng, nhận diện khuôn mặt, chuyển phong cách, tăng độ phân giải |
| 3D | CT, MRI, video | 3 chiều | Hỗ trợ chẩn đoán, nhận diện hành động và chuyển động người |

## 6. Giải thích chi tiết

### Vì sao dùng mạng đã huấn luyện sẵn

Một mạng như VGG đã học cách tách ảnh thành cạnh, kết cấu, bộ phận và vật thể. Trong NST, mạng chỉ đóng vai trò thước đo. Trọng số của nó được giữ nguyên, thứ duy nhất được học là các pixel của $G$. Vì vậy mỗi cặp ảnh cần một lượt tối ưu riêng gồm nhiều lần lan truyền xuôi và ngược.

> [!WARNING] Cập nhật đúng đối tượng
> Nếu viết mã mà đưa trọng số của CNN vào bộ tối ưu, thước đo sẽ thay đổi trong lúc đo. Hãy đóng băng mạng và chỉ tối ưu tensor ảnh.

### Vì sao Gram hợp với phong cách còn kích hoạt hợp với nội dung

Chi phí nội dung so từng phần tử tại đúng vị trí $(i, j, k)$. Dời một vật sang góc khác làm chi phí tăng. Chi phí phong cách cộng qua mọi vị trí trước khi so, nên một kiểu nét vẽ xuất hiện ở góc trái hay góc phải đều được tính như nhau. Đó là điều ta muốn: lấy cách vẽ của $S$, không lấy bố cục của $S$.

Ma trận Gram thường được mô tả là đo "tương quan" giữa các kênh. Theo nghĩa thống kê chặt chẽ, nó không trừ trung bình và không chia cho độ lệch chuẩn. Kênh nào có giá trị lớn thì phần tử tương ứng cũng lớn.

> [!TIP] Chỉnh trọng số
> Điều quan trọng là tỉ lệ giữa các trọng số, không phải từng con số riêng lẻ. Khi ảnh ra chưa ưng ý, hãy giữ $\alpha$ cố định rồi đổi $\beta$ theo bội số 10, sau đó mới tinh chỉnh.

### Giới hạn và hướng mở rộng

NST được dùng trong nghệ thuật số, cải thiện hình ảnh, thiết kế đồ họa và sáng tạo nội dung. Cách tối ưu từng ảnh như trên tốn nhiều bước lặp. Một hướng nghiên cứu là chuyển phong cách theo thời gian thực cho video và ứng dụng tương tác, chẳng hạn huấn luyện một mạng riêng sinh ảnh chỉ bằng một lần lan truyền xuôi. Ý tưởng NST cũng có thể mở rộng sang dữ liệu 1D hoặc 3D.

### Tích chập 1D so với mô hình chuỗi

CNN 1D áp dụng được cho dữ liệu chuỗi. Theo tài liệu khóa học, **RNN** (mạng nơ-ron hồi quy) và **LSTM** (một biến thể RNN có bộ nhớ dài hơn) thường hiệu quả hơn. Hai mô hình này thuộc khóa tiếp theo về mô hình chuỗi, nơi chúng được so sánh với CNN.

> [!NOTE] Ghi chú
> Lựa chọn tốt nhất phụ thuộc bài toán. CNN 1D tính song song được và mạnh khi cần tìm mẫu cục bộ. Muốn nhìn xa hơn trong chuỗi, nó cần nhiều lớp hoặc bộ lọc giãn cách.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Khoảng cách Euclid có lấy căn, còn chi phí nội dung là bình phương của khoảng cách đó, giữ cùng hệ số $\frac{1}{2}$ ở cả hai cách viết. Trên EKG, một nhịp tim gồm nhiều sóng, nên không phải đỉnh nào cũng ứng với một nhịp. Thường người ta đếm nhịp theo đỉnh cao nhất, gọi là đỉnh R.

## 7. Ví dụ minh họa

Ví dụ minh họa: một lớp có $n_H = n_W = 2$, $n_C = 2$. Mỗi kênh được trải thành 4 số, tương ứng 4 vị trí. Các số dưới đây được đặt ra để tính tay.

| Ảnh | Kênh 1 | Kênh 2 |
|---|---|---|
| $C$ | 1, 1, 2, 1 | 0, 1, 1, 0 |
| $S$ | 1, 0, 2, 1 | 1, 1, 0, 1 |
| $G$ | 1, 1, 1, 1 | 0, 1, 1, 0 |

**Bước 1: chi phí nội dung.** So $C$ với $G$ tại đúng từng vị trí. Chỉ vị trí thứ ba của kênh 1 lệch 1 đơn vị.

$$J_{content} = \frac{1}{2} \times 1^2 = 0.5$$

**Bước 2: ma trận Gram.** Nhân hai kênh theo từng vị trí rồi cộng lại.

- Với $S$: $\mathcal{G}_{11} = 1 + 0 + 4 + 1 = 6$, $\mathcal{G}_{12} = 1 + 0 + 0 + 1 = 2$, $\mathcal{G}_{22} = 3$.
- Với $G$: $\mathcal{G}_{11} = 4$, $\mathcal{G}_{12} = 2$, $\mathcal{G}_{22} = 2$.

**Bước 3: chi phí phong cách.** Ma trận đối xứng nên $\mathcal{G}_{21} = \mathcal{G}_{12}$. Tổng bình phương hiệu là $2^2 + 0 + 0 + 1^2 = 5$. Hệ số chuẩn hóa là $(2 \times 2 \times 2 \times 2)^2 = 256$.

$$J_{style} = \frac{5}{256} \approx 0.0195$$

**Bước 4: chi phí tổng.** Chọn $\alpha = 1$, $\beta = 40$:

$$J = 1 \times 0.5 + 40 \times \frac{5}{256} \approx 1.28$$

Lý do cần $\beta$ lớn trong ví dụ này: hệ số chuẩn hóa làm $J_{style}$ nhỏ hơn $J_{content}$ rất nhiều. Nếu để $\beta = 1$, gradient gần như chỉ lo giữ nội dung.

Đoạn mã sau kiểm tra lại các bước:

```python
import numpy as np

def to_volume(ch1, ch2):
    return np.stack([ch1, ch2], axis=-1).reshape(2, 2, 2).astype(float)

def gram(a):
    flat = a.reshape(-1, a.shape[-1])  # (n_H * n_W, n_C)
    return flat.T @ flat               # (n_C, n_C)

def content_cost(a_c, a_g):
    return 0.5 * np.sum((a_c - a_g) ** 2)

def style_cost(a_s, a_g):
    n_h, n_w, n_c = a_s.shape
    diff = gram(a_s) - gram(a_g)
    return np.sum(diff ** 2) / (2 * n_h * n_w * n_c) ** 2

a_C = to_volume([1, 1, 2, 1], [0, 1, 1, 0])
a_S = to_volume([1, 0, 2, 1], [1, 1, 0, 1])
a_G = to_volume([1, 1, 1, 1], [0, 1, 1, 0])

total = 1 * content_cost(a_C, a_G) + 40 * style_cost(a_S, a_G)
print(total)
```

## 8. Thực hành

Làm ba phần sau bằng giấy bút. Mọi tích chập đều không padding, stride 1, mỗi bộ lọc có một bias.

1. Một tín hiệu dài 100, một kênh. Lớp 1 có 8 bộ lọc dài 7. Lớp 2 có 4 bộ lọc dài 3. Tìm kích thước đầu ra và số tham số của từng lớp.
2. Một khối $32 \times 32 \times 32$, một kênh. Lớp 1 có 16 bộ lọc cạnh 3. Lớp 2 có 32 bộ lọc cạnh 3. Tìm kích thước đầu ra và số tham số của từng lớp.
3. Một lớp có $n_H = 1$, $n_W = 2$, $n_C = 2$. Với $S$: kênh 1 là (2, 0), kênh 2 là (1, 3). Với $G$: cả hai kênh đều là (1, 1). Tính hai ma trận Gram và chi phí phong cách của lớp này.

Checklist tự kiểm tra:

- [ ] Độ sâu của bộ lọc bằng số kênh của đầu vào lớp đó.
- [ ] Số kênh đầu ra bằng số bộ lọc.
- [ ] Đã tính cả bias khi đếm tham số.
- [ ] Ma trận Gram có kích thước $2 \times 2$ và đối xứng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Phần 1.** Lớp 1: chiều dài $100 - 7 + 1 = 94$, đầu ra $94 \times 8$, số tham số $(7 \times 1 + 1) \times 8 = 64$. Lớp 2: chiều dài $94 - 3 + 1 = 92$, đầu ra $92 \times 4$, số tham số $(3 \times 8 + 1) \times 4 = 100$.

**Phần 2.** Lớp 1: đầu ra $30 \times 30 \times 30 \times 16$, số tham số $(27 \times 1 + 1) \times 16 = 448$. Lớp 2: đầu ra $28 \times 28 \times 28 \times 32$, số tham số $(27 \times 16 + 1) \times 32 = 13856$.

**Phần 3.** Ma trận Gram của $S$ có $\mathcal{G}_{11} = 4$, $\mathcal{G}_{12} = \mathcal{G}_{21} = 2$, $\mathcal{G}_{22} = 10$. Ma trận Gram của $G$ có cả bốn phần tử bằng 2. Tổng bình phương hiệu là $2^2 + 0 + 0 + 8^2 = 68$. Hệ số chuẩn hóa là $(2 \times 1 \times 2 \times 2)^2 = 64$. Vậy chi phí phong cách là $68 / 64 = 1.0625$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cập nhật ảnh với huấn luyện mạng** — trong NST, trọng số CNN đứng yên, gradient được dùng để sửa pixel của $G$.
- **Nhầm kích thước Gram với kích thước không gian** — Gram có kích thước $n_C \times n_C$, không phụ thuộc $n_H$ hay $n_W$ về hình dạng.
- **Nhầm chi phí nội dung với chi phí phong cách** — nội dung so kích hoạt của $G$ với $C$ theo từng vị trí, phong cách so ma trận Gram của $G$ với $S$.
- **Nhầm tích chập 3D với tích chập trên ảnh RGB** — với ảnh RGB, bộ lọc sâu đúng bằng số kênh và chỉ trượt theo 2 chiều. Bộ lọc 3D còn trượt theo chiều sâu.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi câu vài dòng:

1. Ba số hạng trong hàm chi phí tổng kéo ảnh $G$ về những hướng nào?
2. Vì sao cộng qua mọi vị trí lại giúp ma trận Gram mô tả phong cách?
3. Nếu chọn lớp nội dung quá nông hoặc quá sâu, bạn dự đoán ảnh sẽ ra sao?
4. Hãy nghĩ một dữ liệu 1D hoặc 3D bạn quan tâm: bộ lọc trượt theo chiều nào và có thể phát hiện mẫu gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong neural style transfer theo phương pháp tối ưu ảnh, gradient descent cập nhật đại lượng nào?

A. Trọng số của các lớp tích chập trong mạng VGG  
B. Giá trị pixel của ảnh được sinh ra  
C. Giá trị pixel của ảnh phong cách đầu vào  
D. Trọng số của từng lớp trong chi phí phong cách  

**Đáp án:** B. **Giải thích:** Ảnh sinh ra G là biến duy nhất được tối ưu. A sai vì mạng được đóng băng và chỉ dùng làm thước đo. C sai vì ảnh phong cách là đầu vào cố định. D sai vì trọng số lớp là siêu tham số do người dùng chọn.

### Câu 2

Khi tính chi phí nội dung trong style transfer, điều gì dễ xảy ra nếu chọn một lớp rất nông của CNN?

A. Ảnh sinh ra chỉ cần chứa đúng loại vật thể, vị trí và chi tiết có thể khác hẳn  
B. Ảnh sinh ra mất toàn bộ liên hệ với ảnh nội dung và chỉ còn nét vẽ  
C. Ảnh sinh ra bị ép giống ảnh nội dung gần như từng pixel  
D. Ảnh sinh ra nhận màu sắc của ảnh phong cách nhiều hơn hẳn bình thường  

**Đáp án:** C. **Giải thích:** Lớp nông giữ thông tin sát pixel như màu và đường nét. A mô tả việc chọn lớp sâu. B sai vì chi phí nội dung ở lớp nông ràng buộc rất chặt. D sai vì lớp nông giữ màu của ảnh nội dung.

### Câu 3

Đúng hay sai: Ma trận Gram của một lớp có số hàng bằng chiều cao và số cột bằng chiều rộng của khối kích hoạt tại lớp đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ma trận Gram có kích thước số kênh nhân số kênh. Chiều cao và chiều rộng đã bị cộng dồn khi tính từng phần tử.

### Câu 4

Xét hàm chi phí gồm chi phí nội dung, chi phí phong cách và chi phí biến đổi tổng thể với các trọng số alpha, beta, gamma. Những nhận định nào đúng? (chọn nhiều)

A. Tăng beta so với alpha làm ảnh ưu tiên phong cách hơn  
B. Số hạng biến đổi tổng thể so ảnh sinh ra với ảnh phong cách  
C. Tăng gamma quá nhiều có thể làm ảnh bị nhòe  
D. Chi phí phong cách có thể cộng từ nhiều lớp với trọng số riêng  

**Đáp án:** A, C, D. **Giải thích:** Beta điều chỉnh tầm quan trọng của phong cách, gamma điều chỉnh độ mượt, và chi phí phong cách thường là tổng có trọng số qua nhiều lớp. B sai vì số hạng biến đổi tổng thể chỉ so các pixel kề nhau trong chính ảnh sinh ra.

### Câu 5

Một tín hiệu một kênh dài 20 đi qua 6 bộ lọc 1D dài 5, không padding, stride 1. Đầu ra có kích thước nào?

A. Chiều dài 20, số kênh 6  
B. Chiều dài 15, số kênh 6  
C. Chiều dài 16, số kênh 5  
D. Chiều dài 16, số kênh 6  

**Đáp án:** D. **Giải thích:** Chiều dài là 20 - 5 + 1 = 16, số kênh bằng số bộ lọc là 6. A chỉ đúng khi có padding giữ nguyên chiều dài. B quên cộng 1. C nhầm số kênh với độ dài bộ lọc.

### Câu 6

Đầu vào của một lớp tích chập 3D có kích thước không gian 12 × 12 × 12 và 8 kênh. Bộ lọc có cạnh 3. Mỗi bộ lọc có kích thước nào?

A. 3 × 3 × 3 × 8  
B. 3 × 3 × 3 × 12  
C. 3 × 3 × 8, trượt theo hai chiều  
D. 12 × 12 × 12 × 3  

**Đáp án:** A. **Giải thích:** Bộ lọc phủ một khối cạnh 3 và sâu đúng bằng số kênh đầu vào là 8. B lấy nhầm kích thước không gian làm số kênh. C là bộ lọc của tích chập 2D. D đảo vai trò giữa đầu vào và bộ lọc.

### Câu 7

Giải thích ngắn gọn vì sao ma trận Gram mô tả được phong cách mà không buộc ảnh sinh ra sao chép bố cục của ảnh phong cách.

**Đáp án:** Mỗi phần tử của ma trận Gram cộng tích của hai kênh đặc trưng qua mọi vị trí, nên nó ghi lại những đặc trưng nào hay xuất hiện cùng nhau và bỏ thông tin chúng nằm ở đâu.

### Câu 8

Tại một lớp, kích hoạt đã trải phẳng của ảnh nội dung là (3, 1, 2) và của ảnh sinh ra là (1, 1, 3). Chi phí nội dung bằng một nửa tổng bình phương hiệu là bao nhiêu?

A. 1.5  
B. 5  
C. 2.5  
D. 0.5  

**Đáp án:** C. **Giải thích:** Các hiệu là 2, 0, -1, tổng bình phương là 5, một nửa là 2.5. A là một nửa tổng trị tuyệt đối. B quên hệ số một nửa. D là một nửa của tổng các hiệu chưa bình phương.

## 12. Tóm tắt kiến thức

- NST tạo ảnh $G$ bằng cách giảm $J(G)$ bằng gradient descent trên pixel, thường khởi đầu từ nhiễu trắng.
- Chi phí nội dung so kích hoạt của $C$ và $G$ tại một lớp, thường là lớp trung bình.
- Phong cách được mô tả bằng ma trận Gram $n_C \times n_C$. Chi phí phong cách so Gram của $S$ và $G$ qua nhiều lớp.
- $\alpha$, $\beta$, $\gamma$ cân bằng nội dung, phong cách và độ mượt.
- Tích chập hoạt động trên dữ liệu 1D, 2D và 3D. Bộ lọc sâu bằng số kênh đầu vào, số kênh đầu ra bằng số bộ lọc.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên đọc thêm: bài báo "A Neural Algorithm of Artistic Style" của Gatys, Ecker và Bethge; các khái niệm Gram matrix, total variation loss, fast neural style transfer, 1D và 3D convolution.

## 14. Bài học tiếp theo

Bài tiếp theo: [Ôn tập: Nhận diện khuôn mặt và chuyển phong cách](./04-on-tap-nhan-dien-khuon-mat-va-chuyen-phong-cach.md). Bạn sẽ kiểm tra lại cách ghép embedding, triplet loss, ma trận Gram và hàm chi phí thành một bức tranh chung của module.
