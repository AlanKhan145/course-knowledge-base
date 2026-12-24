---
id: "mathai--19"
title: "Hệ phương trình tuyến tính và bình phương tối thiểu"
description: "Biểu diễn hệ tuyến tính bằng ma trận, xác định điều kiện có nghiệm và tìm nghiệm gần đúng bằng bình phương tối thiểu."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "he-phuong-trinh", "binh-phuong-toi-thieu"]
objectives:
  - "Giải thích cách biểu diễn hệ phương trình dưới dạng Ax=b."
  - "Phân loại hệ có nghiệm dựa trên hạng của ma trận hệ số và ma trận mở rộng."
  - "Giải thích phép chiếu và phần dư trong bài toán xấp xỉ."
  - "Vận dụng bình phương tối thiểu để tìm nghiệm gần đúng và kiểm tra phần dư."
prerequisites:
  - "Tích vô hướng, trực giao, biến đổi tuyến tính và trị riêng"
assessment: true
---

# Hệ phương trình tuyến tính và bình phương tối thiểu

> [!SUMMARY] Tóm tắt nhanh
> Bài học biểu diễn nhiều phương trình tuyến tính bằng một phép nhân ma trận và phân biệt hệ có nghiệm chính xác với hệ cần xấp xỉ. Bình phương tối thiểu chọn nghiệm làm tổng bình phương sai lệch nhỏ nhất, nền tảng của hồi quy tuyến tính.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong dữ liệu, ta thường muốn tìm các giá trị chưa biết từ nhiều quan hệ tuyến tính. Viết từng phương trình riêng lẻ nhanh chóng trở nên rối, nên đại số tuyến tính gom chúng thành dạng ma trận. Có hệ khớp hoàn toàn, có hệ không thể khớp mọi phương trình cùng lúc vì dữ liệu nhiễu hoặc ràng buộc mâu thuẫn. Hạng giúp xác định tình trạng có nghiệm; phép chiếu và bình phương tối thiểu giúp tìm đáp án tốt nhất khi không có nghiệm chính xác.

## 2. Mục tiêu học tập

- [ ] Giải thích cách biểu diễn hệ phương trình dưới dạng $Ax=b$.
- [ ] Phân loại hệ có nghiệm dựa trên hạng của ma trận hệ số và ma trận mở rộng.
- [ ] Giải thích phép chiếu và phần dư trong bài toán xấp xỉ.
- [ ] Vận dụng bình phương tối thiểu để tìm nghiệm gần đúng và kiểm tra phần dư.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Tích vô hướng, trực giao, biến đổi tuyến tính và trị riêng](./02-tich-vo-huong-truc-giao-bien-doi-tuyen-tinh-va-tri.md). Cần nhớ vector có thể biểu diễn các ẩn, còn ma trận biểu diễn một phép biến đổi tuyến tính. Hạng là số chiều của không gian cột, tương đương số cột độc lập tuyến tính.

## 4. Thử đoán trước

1. Một hệ có nhiều phương trình hơn số ẩn có nhất thiết vô nghiệm không?
2. Nếu không có vector $x$ nào khiến $Ax=b$, ta có thể định nghĩa “gần đúng nhất” bằng cách nào?
3. Phần dư bằng không nói lên điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Viết hệ thành $Ax=b$

Một **linear system** (hệ phương trình tuyến tính) gồm các phương trình có ẩn chỉ xuất hiện ở bậc nhất. Gom hệ số vào ma trận $A$, các ẩn vào vector $x$, và vế phải vào vector $b$:

$$Ax=b.$$

Nếu có $m$ phương trình và $n$ ẩn thì $A$ có kích thước $m\times n$, $x$ có $n$ phần tử, còn $b$ có $m$ phần tử. Phép nhân hàng thứ $i$ của $A$ với $x$ tạo ra vế trái của phương trình thứ $i$.

Ví dụ minh họa: $2x_1+x_2=5$ và $x_1-x_2=1$ được viết thành
$$\begin{bmatrix}2&1\\1&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}5\\1\end{bmatrix}.$$

### 5.2. Nghiệm và vai trò của hạng

**Rank** (hạng) đếm số ràng buộc tuyến tính độc lập. Ma trận mở rộng $[A\mid b]$ tạo bằng cách ghép $b$ vào cuối $A$. Hệ có nghiệm khi và chỉ khi $\operatorname{rank}(A)=\operatorname{rank}([A\mid b])$. Nếu hai hạng khác nhau, một ràng buộc mâu thuẫn với các ràng buộc còn lại. Nếu bằng nhau, hệ có nghiệm; nghiệm duy nhất khi hạng bằng số ẩn $n$, còn hạng nhỏ hơn $n$ thì có vô số nghiệm.

### 5.3. Khi dữ liệu không khớp chính xác

Trong hệ quá xác định, số phương trình nhiều hơn số ẩn. Các phương trình có thể không cùng đúng với một $x$, chẳng hạn mỗi phép đo có sai số. Ta tìm $x$ sao cho vector dự đoán $Ax$ gần $b$ nhất. “Gần” được đo bằng khoảng cách Euclid.

### 5.4. Phép chiếu, phần dư và bình phương tối thiểu

**Projection** (phép chiếu) đưa vector $b$ tới điểm gần nhất trong không gian cột của $A$. Gọi điểm đó là $\hat b=A\hat x$. **Residual** (phần dư) là $r=b-A\hat x$. Trong phép chiếu vuông góc, $r$ trực giao với mọi cột của $A$, nên $A^Tr=0$ và nghiệm thỏa phương trình chuẩn $A^TA\hat x=A^Tb$.

**Least squares** (bình phương tối thiểu) chọn $\hat x$ làm nhỏ nhất tổng bình phương phần dư:
$$\hat x=\arg\min_x\|Ax-b\|_2^2.$$

| Trường hợp | Điều kiện | Kết luận |
|---|---|---|
| Hệ khớp chính xác | $b$ thuộc không gian cột của $A$ | Có $Ax=b$; phần dư bằng 0 |
| Hệ không khớp | $b$ không thuộc không gian cột của $A$ | Chiếu $b$ lên không gian cột; phần dư vuông góc |
| Nghiệm tối ưu không duy nhất | Các cột của $A$ phụ thuộc tuyến tính | Có thể có nhiều $x$ tạo cùng $A\hat x$ |

## 6. Giải thích chi tiết

Không gian cột của $A$ chứa mọi vector có dạng $Ax$. Vì vậy, hệ $Ax=b$ có nghiệm chính xác đúng khi $b$ nằm trong không gian này. Hạng cho biết kích thước của không gian đó. Thêm phương trình không độc lập không làm tăng hạng và không nhất thiết tạo mâu thuẫn; phương trình mới có thể chỉ lặp lại thông tin cũ. Trái lại, nếu phương trình mới đòi một giá trị khác cho cùng tổ hợp ẩn, hệ mất tính nhất quán.

Khi $b$ nằm ngoài không gian cột, không thể làm mọi sai lệch bằng không. Phép chiếu tìm điểm $\hat b$ trong không gian cột gần $b$ nhất. Hình học cho thấy đoạn nối từ $\hat b$ tới $b$ vuông góc với không gian cột; đó là lý do xuất hiện điều kiện $A^Tr=0$. Hàm mục tiêu bình phương khoảng cách tránh căn bậc hai, luôn không âm và phạt sai lệch lớn mạnh hơn sai lệch nhỏ.

> [!TIP] Đọc phần dư
> Xét dấu và độ lớn từng thành phần của $r=b-A\hat x$ để xem mô hình dự đoán thấp hay cao ở mỗi phương trình. Tổng bình phương nhỏ không đảm bảo từng phần dư đều nhỏ.

> [!WARNING] Nghiệm chuẩn
> Công thức $\hat x=(A^TA)^{-1}A^Tb$ chỉ dùng trực tiếp khi $A^TA$ khả nghịch, tương đương các cột của $A$ độc lập tuyến tính. Tính nghịch đảo tường minh thường không phải cách tính số ổn định nhất; thực tế nên dùng phân rã QR hoặc SVD hay bộ giải bình phương tối thiểu.

Bình phương tối thiểu không tự khẳng định mô hình tuyến tính phù hợp với dữ liệu, cũng không loại bỏ ngoại lệ. Một quan sát có sai lệch rất lớn có thể ảnh hưởng mạnh vì sai lệch được bình phương. Khi các cột gần phụ thuộc, nghiệm có thể nhạy với thay đổi nhỏ của dữ liệu. Những vấn đề này cần được xem xét khi diễn giải kết quả.

## 7. Ví dụ minh họa

Giả sử một hệ đo tạo ra hai quan hệ cho một ẩn $x$: $x\approx1$ và $x\approx3$. Không có giá trị nào thỏa cả hai chính xác. Viết $A=\begin{bmatrix}1\\1\end{bmatrix}$, $b=\begin{bmatrix}1\\3\end{bmatrix}$, nên $Ax$ dự đoán cùng một giá trị ở cả hai hàng.

Bình phương tối thiểu chọn $x$ để $(x-1)^2+(x-3)^2$ nhỏ nhất. Phương trình chuẩn là $A^TAx=A^Tb$, tức $2x=4$, do đó $\hat x=2$. Khi ấy $A\hat x=\begin{bmatrix}2\\2\end{bmatrix}$ và $r=b-A\hat x=\begin{bmatrix}-1\\1\end{bmatrix}$. Tổng bình phương phần dư là $(-1)^2+1^2=2$ (tính tay). Hai sai lệch bù nhau; phần dư có tích vô hướng bằng không với cột duy nhất của $A$, như điều kiện phép chiếu yêu cầu.

## 8. Thực hành

Xét hệ $x+y=2$, $x-y=0$, $2x=2$. Hãy viết thành $Ax=b$, tìm nghiệm chính xác, nêu hạng của $A$, rồi tính phần dư tại nghiệm.

- [ ] Xác định số hàng và số cột của $A$.
- [ ] Giải hai phương trình đầu và kiểm tra phương trình thứ ba.
- [ ] Tính $b-A\hat x$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>$A=\begin{bmatrix}1&1\\1&-1\\2&0\end{bmatrix}$, $x=\begin{bmatrix}x\\y\end{bmatrix}$, $b=\begin{bmatrix}2\\0\\2\end{bmatrix}$. Hai phương trình đầu cho $x=1,y=1$; phương trình thứ ba cũng đúng. Hai cột độc lập nên hạng của $A$ bằng 2. Với $\hat x=(1,1)^T$, $A\hat x=b$, vì thế phần dư là vector không.</p>
</details>

## 9. Những lỗi thường gặp

- **Nhầm nhiều phương trình với vô nghiệm** — số phương trình nhiều hơn số ẩn vẫn có thể nhất quán; hãy so sánh hạng.
- **Nhầm hạng của $A$ với hạng của $[A\mid b]$** — chúng khác nhau chính là dấu hiệu vô nghiệm.
- **Nhầm phần dư với nghiệm** — nghiệm là $\hat x$, phần dư là sai lệch $b-A\hat x$.
- **Nhầm nghiệm bình phương tối thiểu với nghiệm chính xác** — chỉ khi phần dư bằng không thì $A\hat x=b$ đúng hoàn toàn.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả vai trò của $A$, $x$ và $b$ trong $Ax=b$.
2. Hãy giải thích vì sao hai hạng bằng nhau quyết định hệ có nghiệm.
3. Hãy nói phép chiếu chọn điểm nào và phần dư chỉ hướng nào.
4. Hãy nêu một giới hạn của bình phương tối thiểu khi dùng với dữ liệu thực.

## 11. Câu hỏi ôn tập

### Câu 1

Trong biểu diễn $Ax=b$ có $m$ phương trình và $n$ ẩn, kích thước của $A$ là gì?

A. $n\times m$  
B. $m\times n$  
C. $m\times m$  
D. $n\times n$  

**Đáp án:** B. **Giải thích:** Mỗi phương trình là một hàng và mỗi ẩn ứng với một cột.

### Câu 2

Điều kiện nào bảo đảm hệ $Ax=b$ có ít nhất một nghiệm?

A. $\operatorname{rank}(A)=n$ trong mọi trường hợp  
B. $A$ là ma trận vuông  
C. $\operatorname{rank}(A)=\operatorname{rank}([A\mid b])$  
D. $b$ là vector không  

**Đáp án:** C. **Giải thích:** Hai hạng bằng nhau tương đương tính nhất quán của hệ.

### Câu 3

Nếu hệ có nghiệm và hạng của $A$ nhỏ hơn số ẩn, kết luận nào đúng?

A. Hệ có vô số nghiệm  
B. Hệ không có nghiệm  
C. Hệ có đúng một nghiệm  
D. Mọi phần dư đều khác không  

**Đáp án:** A. **Giải thích:** Có ít nhất một ẩn tự do nên nghiệm không duy nhất.

### Câu 4

Trong bình phương tối thiểu, đại lượng nào được tối thiểu hóa?

A. Tổng các hệ số của $A$  
B. Hạng của ma trận mở rộng  
C. Độ dài của vector $x$  
D. Tổng bình phương các thành phần của $b-Ax$  

**Đáp án:** D. **Giải thích:** Mục tiêu là làm nhỏ nhất bình phương chuẩn Euclid của phần dư.

### Câu 5

Điều nào đúng về chọn nhiều đặc điểm của nghiệm bình phương tối thiểu? (chọn nhiều)

A. Phần dư vuông góc với mọi cột của $A$ tại nghiệm tối ưu  
B. Nghiệm tối ưu luôn làm mọi phương trình khớp chính xác  
C. Vector dự đoán là điểm trong không gian cột gần $b$ nhất  
D. Nghiệm luôn duy nhất kể cả khi cột của $A$ phụ thuộc  

**Đáp án:** A, C. **Giải thích:** Điều kiện trực giao mô tả phép chiếu; dữ liệu ngoài không gian cột thường không khớp chính xác, và phụ thuộc cột có thể làm nghiệm không duy nhất.

### Câu 6

Đúng hay sai: Nếu $b$ thuộc không gian cột của $A$, hệ $Ax=b$ có nghiệm với phần dư bằng vector không.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thuộc không gian cột nghĩa là tồn tại $x$ sao cho $Ax=b$.

### Câu 7

Vì sao nghiệm bình phương tối thiểu có thể khác nghiệm chính xác của hệ?

**Đáp án:** Khi $b$ nằm ngoài không gian cột của $A$, không có $x$ nào khiến $Ax=b$. Bình phương tối thiểu chọn vector $Ax$ gần $b$ nhất, nên phần dư còn khác không.

## 12. Tóm tắt kiến thức

- Hệ tuyến tính được gom thành $Ax=b$; số hàng ứng với phương trình, số cột ứng với ẩn.
- Hệ có nghiệm khi hạng của $A$ bằng hạng của ma trận mở rộng $[A\mid b]$.
- Hạng bằng số ẩn cho nghiệm duy nhất nếu hệ nhất quán; hạng thấp hơn dẫn tới nghiệm không duy nhất.
- Bình phương tối thiểu tìm $\hat x$ làm nhỏ nhất $\|A\hat x-b\|_2^2$.
- Phần dư ở nghiệm tối ưu vuông góc với không gian cột của $A$.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Essential Math for Data Science
- Introduction to Linear Algebra
- Numerical Linear Algebra

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Vector và ma trận](./04-on-tap-vector-va-ma-tran.md) để hệ thống lại các phép toán và khái niệm của module trước khi chuyển sang ứng dụng.
