---
id: "toan-hoc-may--11"
title: "Ôn tập: Hình học giải tích"
description: "Hệ thống hóa chuẩn, tích vô hướng, trực giao, phép chiếu và phép quay để giải thích và kiểm tra các phép biến đổi hình học."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "hinh-hoc-giai-tich", "phep-chieu", "truc-giao"]
objectives:
  - "Giải thích mối liên hệ giữa tích vô hướng, chuẩn, khoảng cách, góc và trực giao."
  - "Phân biệt cơ sở trực giao, cơ sở trực chuẩn, phép chiếu và phép quay."
  - "Vận dụng công thức chiếu để tìm hình chiếu và sai số tái tạo."
  - "Kiểm tra các tính chất hình học bằng phép tính và lập luận."
prerequisites:
  - "Trực giác hình học và kiểm tra tính chất"
assessment: true
---

# Ôn tập: Hình học giải tích
> [!SUMMARY] Tóm tắt nhanh
> Module này biến véc-tơ và không gian thành những đối tượng có độ dài, khoảng cách, góc và phép chiếu đo được. Bài ôn giúp bạn chọn đúng công cụ, tính đúng kết quả và phát hiện phép biến đổi không bảo toàn hình học.

## 1. Tổng quan

Các bài trong module nối đại số véc-tơ với hình học. Chuẩn đo độ lớn; tích vô hướng tạo ra chuẩn, góc và phép kiểm tra trực giao; khoảng cách đo mức khác nhau giữa hai điểm véc-tơ. Cơ sở trực chuẩn giúp biểu diễn gọn, còn bù trực giao mô tả những hướng vuông góc với một không gian con.

Phép chiếu tìm điểm trong không gian con gần véc-tơ ban đầu nhất. Vì thế, phép chiếu xuất hiện trong xấp xỉ bình phương tối thiểu và giảm chiều dữ liệu. Phép quay là phép biến đổi bảo toàn độ dài và góc. Bài này gom các quan hệ trên thành bản đồ thuật ngữ, ví dụ tính tay và câu hỏi tự kiểm tra.

## 2. Mục tiêu học tập

- [ ] Giải thích các tính chất của chuẩn và metric.
- [ ] Tính góc, kiểm tra trực giao và nhận diện cơ sở trực chuẩn.
- [ ] Lập công thức chiếu lên đường thẳng hoặc không gian con.
- [ ] Mô tả phép chiếu affine và phép quay trong 2D, 3D.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Chuẩn và cách đo độ lớn của véc-tơ](./01-chuan-va-cach-do-do-lon-cua-vec-to.md), [Tích vô hướng, độ dài và khoảng cách](./02-tich-vo-huong-do-dai-va-khoang-cach.md), [Góc, trực giao và cơ sở trực chuẩn](./03-goc-truc-giao-va-co-so-truc-chuan.md), [Bù trực giao, phép chiếu và phép quay](./04-bu-truc-giao-phep-chieu-va-phep-quay.md), và [Trực giác hình học và kiểm tra tính chất](./05-truc-giac-hinh-hoc-va-kiem-tra-tinh-chat.md). Bạn nên đọc được véc-tơ cột, tích ma trận và phép nhân chuyển vị.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Tích vô hướng"] --> B["Chuẩn và độ dài"]
A --> C["Góc và trực giao"]
B --> D["Khoảng cách"]
C --> E["Cơ sở trực chuẩn"]
C --> F["Bù trực giao"]
E --> G["Phép chiếu"]
F --> G
G --> H["Xấp xỉ và giảm chiều"]
C --> I["Phép quay"]
```

Tích vô hướng cho biết hai véc-tơ cùng hướng đến mức nào; từ tích vô hướng của véc-tơ với chính nó ta có chuẩn. Hiệu hai véc-tơ kết hợp với chuẩn tạo khoảng cách. Trực giao dẫn đến cơ sở trực chuẩn và bù trực giao, là nền tảng để dựng phép chiếu. Phép quay là một phép biến đổi trực giao, còn phép chiếu thường làm mất thành phần nằm ngoài không gian con.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **norm** (chuẩn) | Hàm đo độ lớn, thỏa tính thuần nhất tuyệt đối, bất đẳng thức tam giác và xác định dương. | Với $x=(3,-4)$, chuẩn Euclid là $5$. |
| **Manhattan norm / ℓ1 norm** (chuẩn Manhattan) | Tổng trị tuyệt đối các thành phần: $\|x\|_1=\sum_i |x_i|$. | $(3,-4)$ có chuẩn $7$. |
| **Euclidean norm / ℓ2 norm** (chuẩn Euclid) | Căn bậc hai tổng bình phương thành phần: $\|x\|_2=\sqrt{x^\top x}$. | $(3,-4)$ có chuẩn $5$. |
| **dot product / scalar product** (tích vô hướng chuẩn) | Với véc-tơ thực, $x^\top y=\sum_i x_i y_i$. | $(1,2)^\top(3,4)=11$. |
| **bilinear mapping** (ánh xạ song tuyến tính) | Ánh xạ hai đối số, tuyến tính theo từng đối số khi cố định đối số còn lại. | Tích vô hướng chuẩn là song tuyến tính. |
| **inner product** (tích trong) | Ánh xạ song tuyến tính đối xứng, xác định dương; ký hiệu $\langle x,y\rangle$. | Tích $x^\top A y$ với $A$ đối xứng xác định dương. |
| **inner product space** (không gian tích trong) | Không gian véc-tơ đi cùng một tích trong. | $\mathbb R^n$ với tích vô hướng chuẩn. |
| **Euclidean vector space** (không gian véc-tơ Euclid) | Không gian véc-tơ thực dùng tích vô hướng chuẩn. | $\mathbb R^2$ với $x^\top y$. |
| **symmetric positive definite matrix** (ma trận đối xứng xác định dương) | Ma trận đối xứng $A$ sao cho $x^\top Ax>0$ với mọi $x\ne0$. | $I$ có tính chất này. |
| **symmetric positive semidefinite matrix** (ma trận đối xứng nửa xác định dương) | Ma trận đối xứng với $x^\top Ax\ge0$ cho mọi $x$. | $A^\top A$ luôn nửa xác định dương. |
| **Cauchy–Schwarz inequality** (bất đẳng thức Cauchy–Schwarz) | $|\langle x,y\rangle|\le\|x\|\|y\|$. | Bảo đảm tỷ số dùng định nghĩa cos góc nằm trong $[-1,1]$. |
| **metric** (metric/khoảng cách) | Hàm khoảng cách không âm, bằng 0 đúng khi hai điểm trùng, đối xứng và thỏa bất đẳng thức tam giác. | $d(x,y)=\|x-y\|_2$. |
| **orthogonality** (trực giao) | $x$ và $y$ trực giao khi $\langle x,y\rangle=0$. | $(1,0)$ trực giao với $(0,1)$. |
| **orthonormal** (trực chuẩn) | Các véc-tơ trực giao đôi một và mỗi véc-tơ có chuẩn 1. | Hai véc-tơ chuẩn hóa theo hai trục tọa độ. |
| **orthogonal matrix** (ma trận trực giao) | Ma trận vuông có cột trực chuẩn, tương đương $Q^\top Q=QQ^\top=I$ và $Q^{-1}=Q^\top$. | Ma trận quay 2D. |
| **orthonormal basis / ONB** (cơ sở trực chuẩn) | Cơ sở gồm các véc-tơ trực giao đôi một, mỗi véc-tơ dài 1. | Cơ sở chuẩn của $\mathbb R^n$. |
| **orthogonal basis** (cơ sở trực giao) | Cơ sở có các véc-tơ khác nhau trực giao đôi một, chưa yêu cầu độ dài 1. | $(2,0),(0,3)$ trong $\mathbb R^2$. |
| **orthogonal complement** (bù trực giao) | $U^\perp$ gồm các véc-tơ trực giao với mọi véc-tơ trong $U$. | Bù của một mặt phẳng qua gốc trong $\mathbb R^3$ là đường pháp tuyến. |
| **normal vector** (véc-tơ pháp tuyến) | Véc-tơ vuông góc với mặt phẳng hoặc siêu phẳng. | Hướng của đường vuông góc với mặt phẳng. |
| **projection** (phép chiếu) | Ánh xạ tuyến tính $P$ thỏa $P^2=P$; chiếu trực giao chọn điểm gần nhất trong không gian con. | Chiếu $(a,b)$ lên trục hoành thành $(a,0)$. |
| **projection matrix** (ma trận chiếu) | Ma trận biểu diễn phép chiếu; chiếu trực giao lên một không gian con có ma trận đối xứng và lũy đẳng. | $P=bb^\top/(b^\top b)$ khi chiếu lên đường sinh bởi $b$. |
| **normal equation** (phương trình chuẩn) | Hệ $B^\top B\lambda=B^\top x$ tìm tọa độ hình chiếu lên không gian cột của $B$. | Dùng để tìm hệ số của phép chiếu. |
| **pseudo-inverse** (nghịch đảo giả) | Với $B$ đủ hạng cột, $(B^\top B)^{-1}B^\top$ trả tọa độ chiếu theo cơ sở cột. | Nhân vào $x$ để nhận hệ số gần nhất. |
| **projection error / reconstruction error** (sai số chiếu/tái tạo) | Độ dài phần dư $\|x-Px\|$. | Đo lượng véc-tơ bị bỏ khi chiếu. |
| **Gram–Schmidt orthogonalization** (trực giao hóa Gram–Schmidt) | Trừ lần lượt các hình chiếu lên những hướng đã dựng để tạo cơ sở trực giao; chuẩn hóa để được cơ sở trực chuẩn. | $u_1=b_1$, $u_2=b_2-\pi_{\mathrm{span}(u_1)}(b_2)$. |
| **rotation / rotation matrix** (phép quay/ma trận quay) | Phép biến đổi tuyến tính quay quanh gốc, bảo toàn độ dài và góc. | Trong 2D, $R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$. |

## 6. Ví dụ minh họa

**Ví dụ minh họa 1: chiếu lên một đường thẳng.** Giả sử $b=(1,2,2)^\top$ sinh ra đường thẳng $U$ và $x=(1,1,1)^\top$. Ta có $b^\top b=9$, $b^\top x=5$, nên tọa độ chiếu là $\lambda=5/9$. Hình chiếu là $\pi_U(x)=\lambda b=(5/9,10/9,10/9)^\top$, và ma trận chiếu là $P=bb^\top/9$. Không thể lấy trực tiếp $b^\top x$ làm điểm chiếu: đó chỉ là hệ số khi $b$ đã là véc-tơ đơn vị.

**Ví dụ minh họa 2: dùng phương trình chuẩn.** Giả sử các cột của $B$ là $b_1=(1,1,1)^\top$ và $b_2=(0,1,2)^\top$, còn $x=(6,0,0)^\top$. Khi đó $B^\top B=\begin{bmatrix}3&3\\3&5\end{bmatrix}$ và $B^\top x=(6,0)^\top$. Giải hệ cho $\lambda=(5,-3)^\top$, do đó hình chiếu là $B\lambda=(5,2,-1)^\top$. Đây là phép chiếu lên không gian cột, không phải nghiệm chính xác $B\lambda=x$; phần dư vuông góc với từng cột của $B$.

**Ví dụ minh họa 3: phân biệt trực giao theo tích trong.** Giả sử $x=(1,1)$, $y=(-1,1)$ và tích trong được định bởi $A=\begin{bmatrix}2&0\\0&1\end{bmatrix}$. Khi đó $\langle x,y\rangle=x^\top Ay=-1$, nên hai véc-tơ không trực giao theo tích trong này. Theo tích vô hướng chuẩn, tích của chúng bằng $0$. Vì vậy, trực giao phụ thuộc vào tích trong được chọn; không thể chỉ nhìn góc trên hình vẽ để kết luận trong mọi metric.

## 7. Những lỗi thường gặp

- **Chuẩn và tích trong:** chuẩn là một số đo độ lớn; tích trong nhận hai véc-tơ và trả về số. Một tích trong sinh ra chuẩn $\|x\|=\sqrt{\langle x,x\rangle}$, nhưng không phải mọi chuẩn đều đến từ tích trong. Chuẩn Manhattan là ví dụ.
- **Khoảng cách và tích trong:** khoảng cách nhỏ biểu thị hai điểm gần nhau; tích trong lớn thường biểu thị hướng tương đồng. Khoảng cách từ chuẩn là $d(x,y)=\|x-y\|$.
- **Trực giao và trực chuẩn:** trực giao chỉ yêu cầu tích trong bằng 0; trực chuẩn còn yêu cầu mỗi véc-tơ có chuẩn 1.
- **Phép chiếu và phép quay:** phép chiếu thường giảm thành phần và thỏa $P^2=P$; phép quay bảo toàn độ dài, góc và có nghịch đảo là chuyển vị.
- **Tọa độ và véc-tơ chiếu:** $\lambda$ là tọa độ trong cơ sở của không gian con; $B\lambda$ mới là véc-tơ chiếu trong không gian ban đầu.
- **Không gian con và affine:** không gian con đi qua gốc; không gian affine có dạng $x_0+U$. Chiếu affine cần tịnh tiến về gốc, chiếu lên $U$, rồi tịnh tiến lại.

## 8. Câu hỏi ôn tập

### Câu 1

Với $x=(2,-1)$, chuẩn Manhattan bằng bao nhiêu?

A. $\sqrt{5}$  
B. $1$  
C. $3$  
D. $5$  

**Đáp án:** C. **Giải thích:** Chuẩn Manhattan cộng trị tuyệt đối các thành phần: $|2|+|-1|=3$. Các lựa chọn khác lần lượt là chuẩn Euclid, tổng có dấu và bình phương độ dài.

### Câu 2

Đúng hay sai: Nếu $Q$ là ma trận trực giao thì $Q^{-1}=Q^\top$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cột trực chuẩn cho $Q^\top Q=I$, nên chuyển vị chính là nghịch đảo.

### Câu 3

Phát biểu nào mô tả đúng một metric?

A. Hàm nhận hai véc-tơ và luôn trả số không âm, không cần đối xứng.  
B. Hàm khoảng cách bằng 0 đúng khi hai điểm trùng, đối xứng và thỏa bất đẳng thức tam giác.  
C. Hàm tuyến tính theo từng đối số như tích trong.  
D. Hàm chỉ có thể được định nghĩa từ tích vô hướng chuẩn.  

**Đáp án:** B. **Giải thích:** Ba tính chất trong B là các điều kiện cốt lõi của metric. Metric không nhất thiết đến từ tích vô hướng; A thiếu điều kiện, C mô tả song tuyến tính.

### Câu 4

Cho $x=(1,2)$ và $y=(2,-1)$. Theo tích vô hướng chuẩn, kết luận nào đúng?

A. Hai véc-tơ cùng hướng.  
B. Góc giữa chúng bằng $0$.  
C. Tích vô hướng bằng $3$.  
D. Hai véc-tơ trực giao.  

**Đáp án:** D. **Giải thích:** $x^\top y=1\cdot2+2\cdot(-1)=0$. Cùng hướng sẽ có góc 0 và tích vô hướng dương.

### Câu 5

Đúng hay sai: Mọi chuẩn đều được sinh ra bởi một tích trong.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chuẩn Manhattan là chuẩn nhưng không được sinh bởi tích trong; tích trong luôn sinh ra một chuẩn Euclid tương ứng.

### Câu 6

Với $b\ne0$, ma trận chiếu trực giao lên đường qua gốc sinh bởi $b$ là gì?

A. $bb^\top$  
B. $b^\top b$  
C. $bb^\top/(b^\top b)$  
D. $(b^\top b)^{-1}b$  

**Đáp án:** C. **Giải thích:** Mẫu số chuẩn hóa theo độ dài bình phương của $b$. Công thức tạo ma trận vuông đối xứng, lũy đẳng và đưa mọi véc-tơ vào đường sinh bởi $b$.

### Câu 7

Trong phép chiếu lên không gian cột của ma trận đủ hạng cột $B$, phương trình chuẩn nào dùng để tìm tọa độ $\lambda$?

A. $B^\top B\lambda=B^\top x$  
B. $BB^\top\lambda=x$  
C. $B\lambda=B^\top x$  
D. $B^\top\lambda=Bx$  

**Đáp án:** A. **Giải thích:** Phần dư $x-B\lambda$ phải trực giao với mọi cột của $B$, dẫn đến $B^\top(x-B\lambda)=0$.

### Câu 8

(chọn nhiều) Tính chất nào đúng với ma trận chiếu trực giao lên một không gian con?

A. $P^2=P$  
B. $P^\top=P$  
C. $P^{-1}=P$ trong mọi trường hợp  
D. $Px$ nằm trong không gian con được chiếu tới  

**Đáp án:** A, B, D. **Giải thích:** Chiếu lặp không đổi kết quả, ma trận chiếu trực giao đối xứng, và ảnh của phép chiếu thuộc không gian đích. Ma trận chiếu thường không khả nghịch.

### Câu 9

Đúng hay sai: Nếu $U$ có chiều $M$ trong không gian $D$ chiều với tích trong, thì $U^\perp$ có chiều $D-M$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trong không gian hữu hạn chiều với tích trong, hai không gian bù trực giao có tổng chiều bằng $D$ và giao chỉ gồm véc-tơ không.

### Câu 10

Giả sử $L=x_0+U$ là một không gian affine. Công thức chiếu đúng của $x$ lên $L$ là gì?

A. $\pi_L(x)=x_0+\pi_U(x)$  
B. $\pi_L(x)=\pi_U(x-x_0)$  
C. $\pi_L(x)=x-x_0+\pi_U(x_0)$  
D. $\pi_L(x)=x_0+\pi_U(x-x_0)$  

**Đáp án:** D. **Giải thích:** Trừ điểm neo để đưa bài toán về không gian con qua gốc, chiếu phần đã tịnh tiến rồi cộng lại điểm neo.

### Câu 11

Với $u_1=b_1$, bước tiếp theo của Gram–Schmidt để tạo véc-tơ trực giao thứ hai là gì?

A. $u_2=b_2+\pi_{\mathrm{span}(u_1)}(b_2)$  
B. $u_2=b_2-\pi_{\mathrm{span}(u_1)}(b_2)$  
C. $u_2=b_2/\|b_1\|$  
D. $u_2=\pi_{\mathrm{span}(b_2)}(u_1)$  

**Đáp án:** B. **Giải thích:** Trừ thành phần của $b_2$ theo hướng $u_1$ làm phần còn lại trực giao với $u_1$. Chuẩn hóa sau đó sẽ cho véc-tơ đơn vị.

### Câu 12

Trong mặt phẳng, ma trận quay góc $\theta$ ngược chiều kim đồng hồ quanh gốc có dạng nào?

A. $\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}$  
B. $\begin{bmatrix}\sin\theta&-\cos\theta\\\cos\theta&\sin\theta\end{bmatrix}$  
C. $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$  
D. $\begin{bmatrix}1&0\\0&\cos\theta\end{bmatrix}$  

**Đáp án:** C. **Giải thích:** Cột thứ nhất là ảnh của $(1,0)$, tức $(\cos\theta,\sin\theta)$, còn cột thứ hai là $(-\sin\theta,\cos\theta)$. Ma trận này trực giao và bảo toàn độ dài.

### Câu 13

Giả sử một nhóm cần xấp xỉ véc-tơ quan sát $b$ bằng tổ hợp tuyến tính của các cột ma trận $A$, nhưng hệ $Ax=b$ không có nghiệm chính xác. Nên tìm gì?

**Đáp án:** Tìm hình chiếu trực giao của $b$ lên không gian cột của $A$. Hệ số tương ứng là nghiệm bình phương tối thiểu; phần dư có độ dài là sai số tái tạo.

### Câu 14

Đúng hay sai: Nếu cơ sở của không gian con là trực chuẩn và các cột của $B$ là các véc-tơ cơ sở đó, tọa độ phép chiếu của $x$ là $B^\top x$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với cơ sở trực chuẩn, $B^\top B=I$, nên nghiệm phương trình chuẩn rút gọn thành $\lambda=B^\top x$; véc-tơ chiếu là $BB^\top x$.

## 9. Tóm tắt kiến thức

- Chuẩn đo độ lớn; chuẩn Euclid đến từ tích vô hướng chuẩn, còn chuẩn Manhattan cộng trị tuyệt đối.
- Tích trong xác định độ dài, khoảng cách, góc và trực giao; các kết quả hình học phụ thuộc vào tích trong.
- Cơ sở trực chuẩn vừa trực giao đôi một vừa có các véc-tơ đơn vị; Gram–Schmidt dựng cơ sở như vậy.
- Bù trực giao chứa các hướng vuông góc với không gian con; véc-tơ pháp tuyến mô tả hướng vuông góc với siêu phẳng.
- Phép chiếu là lũy đẳng; chiếu trực giao lên không gian cột dùng phương trình chuẩn, và phần dư vuông góc với không gian đó.
- Chiếu affine thực hiện bằng tịnh tiến về gốc rồi tịnh tiến kết quả trở lại.
- Ma trận quay trực giao bảo toàn góc và độ dài; trong 3D có thể quay quanh một trục.

## 10. Bài học tiếp theo

Tiếp tục với [Định thức, vết và khả nghịch](../03-phan-ra-ma-tran/01-dinh-thuc-vet-va-kha-nghich.md) để dùng các đại lượng ma trận trong việc nhận biết khả nghịch và chuẩn bị cho phân rã ma trận.
