---
id: "ml-sml--10"
title: "Nhiều đặc trưng và vector hóa với NumPy"
description: "Biểu diễn nhiều đặc trưng thành vector, tính dự đoán bằng tích vô hướng và dùng NumPy để vector hóa phép tính."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "numpy", "vector-hoa"]
objectives:
  - "Giải thích cách biểu diễn một ví dụ huấn luyện có nhiều đặc trưng bằng vector."
  - "Viết hàm dự đoán hồi quy nhiều biến dưới dạng tích vô hướng cộng độ lệch."
  - "Vận dụng np.dot để tính dự đoán và đối chiếu với vòng lặp."
  - "Nhận biết lợi ích và giới hạn của vector hóa trong tính toán."
prerequisites:
  - "Ôn tập: Hồi quy tuyến tính, hàm chi phí và gradient descent"
assessment: true
---

# Nhiều đặc trưng và vector hóa với NumPy

> [!SUMMARY] Tóm tắt nhanh
> Khi một dự đoán cần nhiều thông tin đầu vào, ta gom chúng thành vector và tính tổng có trọng số bằng tích vô hướng. NumPy giúp biểu diễn phép tính này gọn và thường hiệu quả hơn vòng lặp Python.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Hồi quy tuyến tính một đặc trưng dùng một giá trị đầu vào để dự đoán kết quả. Nhiều tình huống cần đồng thời nhiều thông tin, chẳng hạn diện tích, số phòng và tuổi của một căn nhà. Mô hình hồi quy nhiều biến gán một trọng số cho từng thông tin rồi cộng các đóng góp lại. Bài này nối ký hiệu đó với cách tính bằng vector và NumPy; bài tiếp theo sẽ dùng mô hình nhiều biến trong gradient descent.

## 2. Mục tiêu học tập

- [ ] Giải thích cách biểu diễn một ví dụ huấn luyện có nhiều đặc trưng bằng vector.
- [ ] Viết hàm dự đoán hồi quy nhiều biến dưới dạng tích vô hướng cộng độ lệch.
- [ ] Vận dụng `np.dot` để tính dự đoán và đối chiếu với vòng lặp.
- [ ] Nhận biết lợi ích và giới hạn của vector hóa trong tính toán.

## 3. Kiến thức cần chuẩn bị

Trong [Ôn tập: Hồi quy tuyến tính, hàm chi phí và gradient descent](../02-hoi-quy-tuyen-tinh/06-on-tap-hoi-quy-tuyen-tinh-ham-chi-phi-va-gradient.md), bạn đã gặp mô hình dự đoán tuyến tính dạng $f_{w,b}(x)=wx+b$. Ở đây, $w$ là trọng số, $b$ là độ lệch (bias), còn $x$ là đầu vào. Hãy nhớ rằng mô hình tạo ra dự đoán, còn tham số $w,b$ được học để dự đoán phù hợp với dữ liệu.

Ta cũng cần phân biệt một ví dụ với một đặc trưng: ví dụ là một đối tượng được quan sát, còn đặc trưng là một thuộc tính được đo trên đối tượng đó.

## 4. Thử đoán trước

1. Nếu một căn nhà được mô tả bằng diện tích và số phòng, cần bao nhiêu trọng số trong mô hình tuyến tính?
2. Vì sao không thể cộng trực tiếp hai đặc trưng với nhau nếu mỗi đặc trưng cần có mức ảnh hưởng riêng?
3. `np.dot` làm gì khi nhận hai vector cùng độ dài?

## 5. Kiến thức cốt lõi

### 5.1. Từ một đặc trưng sang nhiều đặc trưng

Với $n$ đặc trưng, ký hiệu đầu vào của một ví dụ là vector $\mathbf{x}=[x_1,x_2,\ldots,x_n]$. Mỗi $x_j$ là giá trị của đặc trưng thứ $j$. Vector trọng số là $\mathbf{w}=[w_1,w_2,\ldots,w_n]$, trong đó $w_j$ thể hiện mức thay đổi dự đoán khi đặc trưng thứ $j$ tăng một đơn vị và các yếu tố khác giữ nguyên.

Mô hình tuyến tính nhiều biến viết là:

$$f_{\mathbf{w},b}(\mathbf{x})=w_1x_1+w_2x_2+\cdots+w_nx_n+b$$

Phần tổng có trọng số được gọi là **dot product** (tích vô hướng), ký hiệu $\mathbf{w}\cdot\mathbf{x}$. Vì vậy dự đoán cũng có thể viết ngắn là $\mathbf{w}\cdot\mathbf{x}+b$. Độ lệch $b$ được cộng một lần, không phải một trọng số gắn với mỗi đặc trưng.

### 5.2. Vector hóa phép tính

**Vectorization** (vector hóa) là diễn đạt phép tính trên các mảng hoặc vector để thư viện số học thực hiện nhiều thao tác theo cách tối ưu, thay vì ta viết vòng lặp Python cho từng phần tử. Với NumPy, `np.dot(w, x)` tính tổng các tích tương ứng: $w_1x_1+\cdots+w_nx_n$.

```python
import numpy as np

w = np.array([2.0, 3.0])
x = np.array([4.0, 5.0])
b = 1.0

prediction = np.dot(w, x) + b
```

Hai vector phải có cùng số phần tử để phép tích vô hướng này hợp lệ. Dòng tính `np.dot` không tự cộng $b$, nên ta cộng riêng.

### 5.3. Vòng lặp và phép tính vector

| Cách tính | Ý tưởng | Điểm cần để ý |
|---|---|---|
| Vòng lặp | Nhân từng cặp $w_j,x_j$, rồi cộng các tích | Dễ nhìn từng bước nhưng phải quản lý biến tổng và chỉ số |
| `np.dot(w, x)` | Giao phép tích vô hướng cho NumPy | Gọn, cần đảm bảo hình dạng và thứ tự đặc trưng khớp nhau |

Sơ đồ dòng tính dự đoán:

```mermaid
flowchart LR
 A["Đặc trưng x"] --> C["Tích vô hướng w dot x"]
 B["Trọng số w"] --> C
 C --> D["Cộng độ lệch b"]
 D --> E["Dự đoán f w b x"]
```

## 6. Giải thích chi tiết

Trong thực tế, một kết quả thường phụ thuộc nhiều yếu tố. Giả sử muốn ước lượng giá nhà, các đặc trưng có thể là diện tích, số phòng và tuổi căn nhà. Mô hình có thể tăng dự đoán theo diện tích, tăng theo số phòng và giảm theo tuổi. Những xu hướng này được biểu diễn qua dấu và độ lớn của từng trọng số. Trọng số không tự nói lên quan hệ nhân quả; nó chỉ là tham số của mô hình đã khớp với dữ liệu.

Tích vô hướng là cách viết có cấu trúc cho tổng đóng góp. Mỗi cặp gồm giá trị đặc trưng và trọng số tương ứng. Nếu hoán đổi thứ tự đặc trưng mà không hoán đổi trọng số cùng cách, kết quả sẽ sai dù độ dài vector vẫn đúng. Do đó, quy ước thứ tự cột phải ổn định giữa lúc huấn luyện và dự đoán.

Vòng lặp minh họa trực tiếp công thức: bắt đầu tổng bằng 0, lần lượt cộng $w_jx_j$, rồi cộng $b$. Vector hóa diễn đạt cùng phép tính ở mức cao hơn. NumPy thực hiện phần việc trên mảng bằng mã được tối ưu ở tầng thấp hơn Python thuần, nên thường nhanh hơn khi có nhiều phép tính. Tuy nhiên, với một phép tính rất nhỏ, chênh lệch thời gian có thể không đáng kể; không nên khẳng định luôn nhanh hơn trong mọi tình huống.

> [!TIP] Kiểm tra kích thước
> Trước khi gọi `np.dot`, kiểm tra `w` và `x` có cùng số phần tử. Mỗi vị trí phải biểu thị cùng một đặc trưng ở cả hai vector.

> [!WARNING] Đừng cộng độ lệch nhiều lần
> Công thức là tổng các tích cộng $b$ một lần. Nếu đặt `+ b` bên trong vòng lặp, mô hình sẽ cộng độ lệch lặp lại theo số đặc trưng.

Khi có nhiều ví dụ, dữ liệu thường được lưu thành ma trận: mỗi hàng là một ví dụ, mỗi cột là một đặc trưng. Bài này tập trung vào dự đoán cho một vector đầu vào. Mở rộng phép tính cho cả ma trận cần chú ý quy ước hàng/cột và kích thước; đó là một lý do quan trọng để hiểu vector đơn trước.

## 7. Ví dụ minh họa

Giả sử một mô hình minh họa dự đoán một chỉ số nhà ở từ diện tích và số phòng. Đặt $x_1=4$, $x_2=5$, $w_1=2$, $w_2=3$, và $b=1$. Đây là các con số giả định để tính tay, không phải kết quả từ dữ liệu thực.

1. Ghép đặc trưng thành $\mathbf{x}=[4,5]$ và trọng số thành $\mathbf{w}=[2,3]$. Thứ tự đều là diện tích trước, số phòng sau.
2. Nhân theo cặp: $2\times4=8$ và $3\times5=15$.
3. Cộng hai đóng góp được $23$, rồi cộng độ lệch $1$, nên dự đoán là $24$.
4. Trong NumPy, `np.dot(w, x) + b` thực hiện đúng phép tính ấy. Một vòng lặp đi qua hai vị trí cũng sẽ cộng $8$ rồi $15$, sau đó cộng $1$.

Lý do dùng hai trọng số riêng là mỗi đặc trưng có thể ảnh hưởng khác nhau. Nếu dùng một trọng số duy nhất cho cả hai, mô hình không còn biểu diễn đúng công thức tổng quát đã nêu.

## 8. Thực hành

Tự tính dự đoán với $\mathbf{x}=[3,2,6]$, $\mathbf{w}=[2,-1,0.5]$ và $b=4$. Sau đó viết đoạn Python dùng `np.dot`, và mô tả cách vòng lặp sẽ tính cùng kết quả.

- [ ] Xác định số đặc trưng và số trọng số.
- [ ] Tính từng tích tương ứng rồi cộng chúng.
- [ ] Cộng $b$ đúng một lần.
- [ ] Kiểm tra đoạn mã dùng vector cùng thứ tự đặc trưng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ba đặc trưng đi cùng ba trọng số. Các tích tính tay là $3\times2=6$, $2\times(-1)=-2$ và $6\times0.5=3$. Tổng là $7$; cộng độ lệch $4$ cho dự đoán $11$.

```python
import numpy as np

x = np.array([3.0, 2.0, 6.0])
w = np.array([2.0, -1.0, 0.5])
b = 4.0
prediction = np.dot(w, x) + b
```

Vòng lặp sẽ khởi tạo tổng bằng 0, cộng ba tích tương ứng, rồi cộng $b$ một lần. Hai cách biểu diễn cùng một mô hình.
</details>

## 9. Những lỗi thường gặp

- **Nhầm đặc trưng với ví dụ** — một ví dụ là một đối tượng; các đặc trưng là những thuộc tính mô tả đối tượng đó.
- **Nhầm tích vô hướng với phép nhân hai vector theo từng phần tử** — tích vô hướng nhân từng cặp rồi cộng các tích thành một số.
- **Nhầm độ lệch với trọng số của đặc trưng** — $b$ được cộng một lần sau tổng có trọng số.
- **Nhầm vector hóa với đổi công thức** — vector hóa thay cách triển khai phép tính, không thay ý nghĩa mô hình.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao mô hình có $n$ đặc trưng cần $n$ trọng số.
2. Hãy mô tả tích vô hướng bằng lời, không dùng ký hiệu.
3. Hãy nói rõ `np.dot(w, x) + b` gồm những bước nào.
4. Hãy nêu một trường hợp vòng lặp có thể hữu ích để kiểm tra phép tính vector.

## 11. Câu hỏi ôn tập

### Câu 1

Một ví dụ có bốn đặc trưng. Mô hình tuyến tính nhiều biến cơ bản cần bao nhiêu trọng số?

A. Một trọng số dùng chung cho mọi đặc trưng  
B. Bốn trọng số, mỗi đặc trưng một trọng số  
C. Năm trọng số vì độ lệch là trọng số thứ năm  
D. Hai trọng số cho đặc trưng đầu và cuối  

**Đáp án:** B. **Giải thích:** Mỗi đặc trưng có trọng số riêng; độ lệch là tham số riêng được cộng một lần.

### Câu 2

Với $\mathbf{w}=[2,3]$, $\mathbf{x}=[4,5]$ và $b=1$, dự đoán $\mathbf{w}\cdot\mathbf{x}+b$ bằng bao nhiêu?

A. 24  
B. 23  
C. 20  
D. 25  

**Đáp án:** A. **Giải thích:** Tính tay: $2\times4+3\times5+1=24$.

### Câu 3

`np.dot(w, x)` làm gì khi `w` và `x` là hai vector cùng độ dài?

A. Ghép hai vector thành một vector mới  
B. Tính trung bình của mọi phần tử  
C. Nhân từng cặp phần tử tương ứng rồi cộng các tích  
D. Cộng độ lệch $b$ vào từng phần tử  

**Đáp án:** C. **Giải thích:** Với hai vector, `np.dot` tính tích vô hướng; độ lệch phải được cộng riêng.

### Câu 4

Vì sao vector hóa thường hữu ích khi thực hiện nhiều phép tính số học?

A. Nó loại bỏ nhu cầu chọn trọng số phù hợp  
B. Nó tự sửa sai thứ tự đặc trưng trong dữ liệu  
C. Nó làm cho mọi mô hình tuyến tính chính xác tuyệt đối  
D. Nó cho phép thư viện tối ưu xử lý mảng thay vì lặp Python từng phần tử  

**Đáp án:** D. **Giải thích:** NumPy thường xử lý thao tác mảng hiệu quả hơn vòng lặp Python thuần, nhưng không sửa dữ liệu hay đảm bảo mô hình chính xác.

### Câu 5

Chọn tất cả phát biểu đúng về $\mathbf{w}\cdot\mathbf{x}+b$. (chọn nhiều)

A. Mỗi trọng số cần tương ứng với đúng một đặc trưng  
B. Độ lệch được cộng một lần sau các tích  
C. Đổi thứ tự đặc trưng nhưng giữ nguyên thứ tự trọng số vẫn luôn cho cùng dự đoán  
D. Tích vô hướng trả về tổng các tích theo từng cặp  

**Đáp án:** A, B, D. **Giải thích:** Trọng số và đặc trưng phải khớp vị trí, độ lệch cộng một lần, và tích vô hướng là tổng các tích tương ứng. Đổi thứ tự một phía có thể đổi kết quả.

### Câu 6

Đúng hay sai: Vector hóa thay đổi công thức toán học của mô hình hồi quy nhiều biến so với vòng lặp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vector hóa thay cách triển khai; công thức tổng có trọng số cộng độ lệch vẫn giữ nguyên.

### Câu 7

Vì sao cần giữ cùng thứ tự đặc trưng giữa vector đầu vào và vector trọng số?

**Đáp án:** Mỗi trọng số được học để ứng với một đặc trưng cụ thể. Nếu đổi thứ tự ở một vector mà không đổi ở vector kia, các cặp nhân sẽ sai ý nghĩa và dự đoán có thể thay đổi.

## 12. Tóm tắt kiến thức

- Một ví dụ có $n$ đặc trưng được biểu diễn bằng vector $\mathbf{x}$ gồm $n$ giá trị.
- Mô hình hồi quy nhiều biến có một trọng số cho mỗi đặc trưng và một độ lệch $b$.
- Dự đoán có dạng $\mathbf{w}\cdot\mathbf{x}+b$; tích vô hướng là tổng các tích theo cặp.
- `np.dot(w, x)` tính tích vô hướng, còn $b$ được cộng riêng đúng một lần.
- Vector hóa thường giúp tính toán mảng hiệu quả; kích thước và thứ tự đặc trưng vẫn phải khớp.

## 13. Tài liệu tham khảo

- Supervised Machine Learning: Regression and Classification (DeepLearning.AI, Stanford Online)
- NumPy: Arrays và `numpy.dot`
- Hồi quy tuyến tính nhiều biến

## 14. Bài học tiếp theo

Tiếp tục với [Gradient descent cho hồi quy nhiều biến](./02-gradient-descent-cho-hoi-quy-nhieu-bien.md) để xem cách cập nhật đồng thời các trọng số và độ lệch từ sai số dự đoán.
