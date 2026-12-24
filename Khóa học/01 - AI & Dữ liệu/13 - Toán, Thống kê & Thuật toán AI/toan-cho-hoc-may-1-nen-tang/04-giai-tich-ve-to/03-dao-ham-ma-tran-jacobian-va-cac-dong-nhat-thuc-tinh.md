---
id: "toan-hoc-may--20"
title: "Đạo hàm ma trận, Jacobian và các đồng nhất thức tính toán"
description: "Xác định kích thước và tính đạo hàm của ánh xạ véc-tơ, ma trận, đồng thời vận dụng Jacobian và các đồng nhất thức vào bài toán học máy."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["giai-tich-vec-to", "jacobian", "dao-ham-ma-tran", "quy-tac-day-chuyen"]
objectives:
  - "Giải thích kích thước Jacobian và tensor đạo hàm theo kích thước đầu vào, đầu ra."
  - "Tính Jacobian của ánh xạ tuyến tính và đạo hàm ma trận bằng cách vector hóa."
  - "Vận dụng quy tắc dây chuyền và các đồng nhất thức đạo hàm trong bài toán mất mát."
  - "Giải thích định thức Jacobian như hệ số co giãn cục bộ của diện tích hoặc thể tích."
prerequisites:
  - "Đạo hàm riêng, gradient và hàm véc-tơ"
assessment: true
---

# Đạo hàm ma trận, Jacobian và các đồng nhất thức tính toán

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp ta theo dõi kích thước đạo hàm khi đầu vào và đầu ra là véc-tơ hoặc ma trận. Quy ước rõ ràng và quy tắc dây chuyền giúp tính gradient đáng tin cậy trong mô hình học máy.

## 1. Tổng quan

Ở bài [Đạo hàm riêng, gradient và hàm véc-tơ](./02-dao-ham-rieng-gradient-va-ham-vec-to.md), ta đã gặp gradient của hàm vô hướng và Jacobian của hàm véc-tơ. Khi tham số là cả ma trận, đạo hàm có thể mang nhiều chiều và dễ gây nhầm lẫn. Bài này xây dựng cách xác định kích thước trước, rồi tính từng phần tử hoặc vector hóa ma trận. Cuối cùng, ta dùng các đồng nhất thức quen thuộc để rút gọn phép tính trong bài toán tối ưu.

## 2. Mục tiêu học tập

- [ ] Giải thích kích thước Jacobian và tensor đạo hàm theo kích thước đầu vào, đầu ra.
- [ ] Tính Jacobian của ánh xạ tuyến tính và đạo hàm ma trận bằng cách vector hóa.
- [ ] Vận dụng quy tắc dây chuyền và các đồng nhất thức đạo hàm trong bài toán mất mát.
- [ ] Giải thích định thức Jacobian như hệ số co giãn cục bộ của diện tích hoặc thể tích.

## 3. Kiến thức cần chuẩn bị

Nên nhớ đạo hàm riêng đo mức thay đổi theo một tọa độ khi giữ các tọa độ khác cố định; Jacobian gom các đạo hàm riêng của đầu ra theo đầu vào. Ma trận biểu diễn ánh xạ tuyến tính, còn phép nhân véc-tơ phải tương thích kích thước.

## 4. Thử đoán trước

1. Nếu $f:mathbb{R}^D\to\mathbb{R}^E$, Jacobian có bao nhiêu hàng và cột?
2. Vì sao đạo hàm của một ma trận theo một véc-tơ thường cần tensor?
3. Nếu một Jacobian có định thức tuyệt đối bằng $3$, diện tích nhỏ được biến đổi ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Kích thước cho ta biết phải tính gì

**Jacobian** (ma trận Jacobi) là ma trận đạo hàm của một hàm véc-tơ theo véc-tơ. Với $f:\mathbb{R}^D\to\mathbb{R}^E$, quy ước ở đây đặt đầu ra theo hàng và đầu vào theo cột:
$$
\frac{df}{dx}\in\mathbb{R}^{E\times D},\qquad
\left[\frac{df}{dx}\right]_{ij}=\frac{\partial f_i}{\partial x_j}.
$$
Trường hợp đầu ra là vô hướng, đạo hàm là hàng $1\times D$. Trường hợp đầu vào vô hướng và đầu ra có $E$ thành phần, đạo hàm là cột $E\times1$. Hàm một biến ra một biến cho một số.

| Ánh xạ | Kích thước đạo hàm | Hình dung |
|---|---:|---|
| $\mathbb{R}\to\mathbb{R}$ | $1\times1$ | Một độ dốc |
| $\mathbb{R}^D\to\mathbb{R}$ | $1\times D$ | Một đạo hàm theo mỗi tọa độ |
| $\mathbb{R}\to\mathbb{R}^E$ | $E\times1$ | Mỗi đầu ra thay đổi theo biến |
| $\mathbb{R}^D\to\mathbb{R}^E$ | $E\times D$ | Jacobian đầy đủ |

### 5.2. Ánh xạ tuyến tính và quy tắc dây chuyền

Với $f(x)=Ax$, trong đó $A\in\mathbb{R}^{M\times N}$ và $x\in\mathbb{R}^N$, đầu ra thuộc $\mathbb{R}^M$. Vì $f_i=\sum_{j=1}^N A_{ij}x_j$, ta có $\partial f_i/\partial x_j=A_{ij}$, nên $df/dx=A$.

Quy tắc dây chuyền nối Jacobian của từng chặng bằng phép nhân ma trận. Nếu $x=g(t)$ rồi $y=f(x)$ thì $dy/dt=(df/dx)(dx/dt)$. Kích thước trung gian phải khớp: $(1\times D)(D\times1)=1\times1$ khi $t$ là một biến và $f$ vô hướng.

### 5.3. Đạo hàm của ma trận

Nếu $A\in\mathbb{R}^{m\times n}$ phụ thuộc vào $x\in\mathbb{R}^p$, mỗi đạo hàm riêng $\partial A/\partial x_k$ là ma trận $m\times n$. Gom chúng lại thành tensor kích thước $m\times n\times p$. Tensor là mảng nhiều chiều lưu các đạo hàm.

Một cách tương đương là **vector hóa** (xếp phần tử ma trận thành véc-tơ). Khi xếp cột, ma trận $A$ thành véc-tơ dài $mn$; Jacobian của véc-tơ này theo véc-tơ dài $pq$ có kích thước $mn\times pq$. Việc xếp hàng hay xếp cột phải được giữ nhất quán. Vector hóa giúp quy tắc dây chuyền trở thành nhân ma trận thông thường.

### 5.4. Hai phép tính mẫu

Với $f=Ax$, đạo hàm theo ma trận $A$ có thể xem là tensor $M\times(MN)$ nếu gom đạo hàm của từng $f_i$ thành hàng theo các phần tử của $A$. Vì $f_i=\sum_j A_{ij}x_j$, đạo hàm theo hàng thứ $i$ của $A$ là véc-tơ $x^\top$, còn theo hàng khác là không. Cụ thể, $\partial f_i/\partial A_{kq}=\mathbf{1}_{i=k}x_q$.

Với $R\in\mathbb{R}^{M\times N}$ và $K=R^\top R\in\mathbb{R}^{N\times N}$, đạo hàm của $K$ theo $R$ là tensor có kích thước $(N^2)\times(MN)$ sau khi vector hóa hai ma trận. Theo chỉ số:
$$
\frac{\partial K_{pq}}{\partial R_{ij}}
=\mathbf{1}_{i=j}\big(\mathbf{1}_{j=p}R_{iq}+\mathbf{1}_{j=q}R_{ip}\big).
$$
Do đó khi $p=q=j$, đạo hàm là $2R_{ip}$; khi $j=p\ne q$ là $R_{iq}$; khi $j=q\ne p$ là $R_{ip}$; các trường hợp khác bằng không.

### 5.5. Jacobian và thay đổi diện tích

Jacobian mô tả phép biến đổi tuyến tính cục bộ. Với phép đổi tọa độ tuyến tính trong $\mathbb{R}^2$, nó chính là ma trận đổi cơ sở. Chẳng hạn
$$
J=\begin{bmatrix}-2&1\\1&1\end{bmatrix},\qquad
y_1=-2x_1+x_2,\quad y_2=x_1+x_2.
$$
Các đạo hàm riêng tạo đúng ma trận $J$. Ta có $|\det J|=3$, vì vậy diện tích được nhân ba. Với ánh xạ phi tuyến, Jacobian tại một điểm xấp xỉ ánh xạ đó cục bộ; định thức tuyệt đối cho hệ số co giãn diện tích hoặc thể tích rất nhỏ quanh điểm ấy. Nếu định thức bằng không, biến đổi làm mất một chiều cục bộ.

## 6. Giải thích chi tiết

Một ánh xạ phi tuyến có thể cong hoặc co giãn khác nhau ở các điểm. Jacobian là mô hình tuyến tính tốt nhất ở lân cận điểm khả vi đang xét. Vì thế định thức của nó mô tả sự thay đổi thể tích cục bộ, chứ không nhất thiết là một hệ số toàn cục cho cả miền. Ý tưởng này sẽ hữu ích khi đổi biến trong phân phối xác suất.

> [!TIP] Kiểm tra kích thước
> Viết kích thước đầu ra trước, đầu vào sau. Nếu $f:\mathbb{R}^D\to\mathbb{R}^E$, mọi thành phần $\partial f_i/\partial x_j$ nằm ở hàng $i$, cột $j$.

Khi đạo hàm ma trận theo ma trận, tensor bốn chiều dễ khó đọc. Vector hóa biến nó thành Jacobian hai chiều, nhưng thứ tự xếp phần tử quyết định vị trí các đạo hàm. Trong thư viện tính toán, quy ước xếp có thể khác nhau, nên cần kiểm tra tài liệu và kiểm tra kích thước.

> [!WARNING] Đạo hàm ma trận
> Không thể tùy tiện dùng phép chuyển vị thông thường cho tensor nhiều chiều. Các phép co chỉ số phải được định nghĩa rõ; chuyển vị tensor thường có nghĩa là hoán đổi hai trục đã chỉ định.

Các đồng nhất thức dưới đây dùng quy ước đạo hàm vô hướng theo véc-tơ là hàng. Với ma trận khả nghịch $X$, các công thức cần điều kiện khả nghịch tại điểm đang xét:
$$
\frac{\partial (x^\top a)}{\partial x}=a^\top,\quad
\frac{\partial (a^\top x)}{\partial x}=a^\top,\quad
\frac{\partial (a^\top Xb)}{\partial X}=ab^\top.
$$
Hai biểu thức tuyến tính theo $x$ bằng nhau vì vô hướng chuyển vị không đổi giá trị. Với $x^\top Bx$, đạo hàm là $x^\top(B+B^\top)$; nếu $B$ đối xứng thì thành $2x^\top B$.

Vết là tổng các phần tử đường chéo và định thức đo hệ số thể tích có hướng. Với $F(X)$ khả nghịch, quy tắc đạo hàm chuẩn là
$$
\frac{\partial\,\mathrm{tr}(F(X))}{\partial X}=\mathrm{tr}\!\left(\frac{\partial F(X)}{\partial X}\right),\qquad
\frac{\partial\,\det F(X)}{\partial X}=\det(F(X))\,\mathrm{tr}\!\left(F(X)^{-1}\frac{\partial F(X)}{\partial X}\right),
$$
trong biểu thức tensor, phép lấy vết là một phép co chỉ số. Đạo hàm nghịch đảo thỏa
$$
d(F^{-1})=-F^{-1}(dF)F^{-1}.
$$
Bởi vậy $\partial(a^\top X^{-1}b)/\partial X=-(X^{-1})^\top ab^\top(X^{-1})^\top$. Công thức này không đòi $X$ đối xứng, chỉ cần khả nghịch.

Với $e=x-As$ và $W$ đối xứng, đạo hàm hàng của dạng toàn phương theo $s$ là $-2e^\top WA$. Nếu $W$ không đối xứng thì công thức tổng quát cần $(W+W^\top)$ thay cho $2W$. Đây là lý do phải nêu giả thiết đối xứng.

Trong hồi quy tuyến tính, đặt $e=y-\Phi\theta$ và $L=e^\top e=\|e\|_2^2$. Ta có $\partial L/\partial e=2e^\top$ và $\partial e/\partial\theta=-\Phi$, nên
$$
\frac{\partial L}{\partial\theta}=-2e^\top\Phi=-2(y^\top-\theta^\top\Phi^\top)\Phi.
$$
Cách khai triển trực tiếp bình phương có thể dùng cho biểu thức đơn giản, nhưng quy tắc dây chuyền dễ mở rộng hơn khi hàm gồm nhiều tầng.

Một biểu thức tính bằng nhiều hàm lồng nhau có thể sinh ra công thức đạo hàm rất dài. **Lan truyền ngược** (backpropagation) áp dụng quy tắc dây chuyền theo chiều ngược qua các tầng để tái sử dụng đạo hàm trung gian. **Tự động vi phân** (automatic differentiation) tính đạo hàm bằng cách áp dụng quy tắc đạo hàm trên đồ thị phép tính; đây không phải là sai phân hữu hạn. Với mạng sâu, đầu ra có dạng $y=(f_K\circ f_{K-1}\circ\cdots\circ f_1)(x)$, mỗi $f_i$ có tham số riêng. Gradient mục tiêu theo tham số được truyền qua chuỗi các ánh xạ. Bài kế tiếp sẽ đi sâu vào vi phân, xấp xỉ tuyến tính và lan truyền ngược.

## 7. Ví dụ minh họa

Giả sử một mô hình dự đoán hai quan sát bằng ma trận đặc trưng
$\Phi=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}$, tham số $\theta=\begin{bmatrix}1\\2\end{bmatrix}$ và giá trị quan sát $y=\begin{bmatrix}2\\2\\1\end{bmatrix}$. Ta tính gradient của $L=\|y-\Phi\theta\|_2^2$.

1. Tính dự đoán: $\Phi\theta=(1,3,2)^\top$. Do đó sai số $e=y-\Phi\theta=(1,-1,-1)^\top$.
2. Dùng $\partial L/\partial e=2e^\top=(2,-2,-2)$.
3. Theo quy tắc dây chuyền, $\partial e/\partial\theta=-\Phi$. Vậy gradient là $-2e^\top\Phi$.
4. Tính $e^\top\Phi=(0,-2)$, nên gradient bằng $(0,4)$.

Kết quả là véc-tơ hàng kích thước $1\times2$, đúng với hàm vô hướng theo hai tham số. Thành phần thứ nhất bằng không cho biết tại điểm này thay đổi tham số thứ nhất không làm đổi mất mát ở bậc nhất; thành phần thứ hai dương.

## 8. Thực hành

Cho $f(x)=Ax$, với $A=\begin{bmatrix}2&-1\\0&3\end{bmatrix}$ và $x\in\mathbb{R}^2$. Hãy xác định kích thước Jacobian, viết Jacobian, rồi cho biết diện tích cục bộ được co giãn bao nhiêu lần.

- [ ] Xác định ánh xạ đầu vào và đầu ra.
- [ ] Tính từng đạo hàm riêng.
- [ ] Tính định thức và lấy giá trị tuyệt đối.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đầu vào và đầu ra đều có hai thành phần nên Jacobian kích thước $2\times2$. Vì $f$ tuyến tính, Jacobian chính là $A$. Định thức là $2\cdot3-0\cdot(-1)=6$, vậy diện tích được nhân $6$ lần.

</details>

## 9. Những lỗi thường gặp

- **Nhầm gradient với Jacobian** — gradient thường nói về hàm vô hướng; Jacobian gom đạo hàm của hàm véc-tơ.
- **Nhầm kích thước đầu vào với đầu ra** — theo quy ước ở đây, Jacobian có số hàng bằng số đầu ra và số cột bằng số đầu vào.
- **Nhầm đạo hàm ma trận với ma trận đạo hàm** — đạo hàm theo từng phần tử ma trận nói chung là tensor; vector hóa mới đưa về Jacobian ma trận.
- **Nhầm định thức với hệ số toàn cục** — với ánh xạ phi tuyến, định thức Jacobian là hệ số co giãn cục bộ tại điểm.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao Jacobian của $f:\mathbb{R}^D\to\mathbb{R}^E$ có kích thước $E\times D$.
2. Mô tả bằng lời việc vector hóa giúp đơn giản hóa đạo hàm ma trận như thế nào.
3. Nêu ý nghĩa hình học của giá trị tuyệt đối định thức Jacobian.
4. Giải thích vì sao quy tắc dây chuyền hữu ích hơn khai triển trực tiếp trong hàm nhiều tầng.

## 11. Câu hỏi ôn tập

### Câu 1

Nếu $f:\mathbb{R}^3\to\mathbb{R}^2$, kích thước Jacobian theo quy ước đầu ra là hàng là gì?

A. $2\times3$  
B. $3\times2$  
C. $2\times2$  
D. $3\times3$  

**Đáp án:** A. **Giải thích:** Hai đầu ra tạo hai hàng và ba đầu vào tạo ba cột; các kích thước còn lại không khớp định nghĩa.

### Câu 2

Với $f(x)=Ax$, $A\in\mathbb{R}^{M\times N}$, $x\in\mathbb{R}^N$, Jacobian $df/dx$ bằng gì?

A. $A^\top$ vì đạo hàm luôn chuyển vị ma trận  
B. Ma trận không kích thước $N\times M$  
C. $A$ kích thước $M\times N$  
D. Ma trận đơn vị kích thước $N\times N$  

**Đáp án:** C. **Giải thích:** Từng phần tử đạo hàm là $\partial f_i/\partial x_j=A_{ij}$, nên Jacobian chính là $A$.

### Câu 3

Vector hóa một ma trận $A\in\mathbb{R}^{m\times n}$ theo cách xếp cột tạo véc-tơ có độ dài nào?

A. $m+n$  
B. $mn$  
C. $m^n$  
D. $n-m$  

**Đáp án:** B. **Giải thích:** Ma trận có $mn$ phần tử; vector hóa chỉ sắp xếp lại chúng thành véc-tơ dài $mn$.

### Câu 4

Với ánh xạ tuyến tính hai chiều có Jacobian $J$ thỏa $|\det J|=3$, diện tích một miền được biến đổi ra sao?

A. Bị chia ba lần tại mọi điểm kể cả khi ánh xạ phi tuyến  
B. Giữ nguyên vì định thức chỉ mô tả hướng  
C. Tăng thêm đúng ba đơn vị diện tích  
D. Diện tích được nhân ba  

**Đáp án:** D. **Giải thích:** Trị tuyệt đối định thức là hệ số co giãn diện tích của phép tuyến tính này, không phải lượng diện tích cộng thêm.

### Câu 5

Chọn các phát biểu đúng về đạo hàm ma trận theo véc-tơ (chọn nhiều).

A. Mỗi đạo hàm riêng theo một tọa độ là một ma trận cùng kích thước với ma trận đầu ra  
B. Có thể gom các đạo hàm riêng vào tensor nhiều chiều  
C. Vector hóa ma trận đầu ra có thể đưa phép tính về Jacobian ma trận  
D. Mọi tensor đạo hàm đều có thể chuyển vị như ma trận mà không cần nêu trục  

**Đáp án:** A, B, C. **Giải thích:** Mỗi lát đạo hàm giữ kích thước ma trận đầu ra; tensor gom các lát đó. Vector hóa cho Jacobian hai chiều, còn chuyển vị tensor cần xác định rõ trục.

### Câu 6

Đúng hay sai: Với $f:\mathbb{R}^D\to\mathbb{R}^E$, Jacobian có kích thước $D\times E$ theo quy ước đã dùng trong bài.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quy ước đã dùng đặt đầu ra theo hàng, đầu vào theo cột, nên kích thước là $E\times D$.

### Câu 7

Trong hồi quy tuyến tính với $e=y-\Phi\theta$ và $L=e^\top e$, hãy nêu gradient của $L$ theo $\theta$ theo quy ước đạo hàm hàng.

**Đáp án:** Gradient là $\partial L/\partial\theta=-2e^\top\Phi$. Ta có đạo hàm của bình phương sai số theo $e$ là $2e^\top$, còn $\partial e/\partial\theta=-\Phi$.

## 12. Tóm tắt kiến thức

- Jacobian của $\mathbb{R}^D\to\mathbb{R}^E$ có kích thước $E\times D$ theo quy ước đầu ra là hàng.
- Đạo hàm ma trận có thể là tensor; vector hóa đưa nó về Jacobian ma trận.
- Quy tắc dây chuyền kết hợp các đạo hàm trung gian theo thứ tự kích thước tương thích.
- Trị tuyệt đối định thức Jacobian là hệ số co giãn diện tích hoặc thể tích cục bộ.
- Các đồng nhất thức đạo hàm cần kiểm tra quy ước hàng/cột và giả thiết như tính khả nghịch, đối xứng.
- Lan truyền ngược tính hiệu quả gradient qua chuỗi phép tính bằng quy tắc dây chuyền.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Matrix Calculus; Jacobian; Automatic Differentiation.

## 14. Bài học tiếp theo

Học tiếp [Vi phân bậc cao, xấp xỉ tuyến tính, Taylor và lan truyền ngược](./04-vi-phan-bac-cao-xap-xi-tuyen-tinh-taylor-va-lan.md) để nối đạo hàm cục bộ với xấp xỉ hàm và tính gradient qua mạng nhiều tầng.
