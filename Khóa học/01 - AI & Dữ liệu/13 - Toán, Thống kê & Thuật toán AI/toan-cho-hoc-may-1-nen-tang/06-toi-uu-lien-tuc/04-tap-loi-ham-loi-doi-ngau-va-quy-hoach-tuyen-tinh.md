---
id: "toan-hoc-may--33"
title: "Tập lồi, hàm lồi, đối ngẫu và quy hoạch tuyến tính"
description: "Nhận diện tính lồi, kiểm tra điều kiện tối ưu và lập bài toán đối ngẫu cho quy hoạch tuyến tính."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["toi-uu", "ham-loi", "doi-ngau", "quy-hoach-tuyen-tinh"]
objectives:
  - "Giải thích tập lồi, hàm lồi và các tiêu chuẩn kiểm tra tính lồi."
  - "Nhận diện một bài toán tối ưu lồi và nêu vai trò của miền khả thi."
  - "Lập bài toán đối ngẫu của quy hoạch tuyến tính dạng chuẩn."
  - "So sánh quy hoạch tuyến tính và quy hoạch bậc hai qua hàm mục tiêu và ràng buộc."
prerequisites:
  - "Tối ưu có ràng buộc và nhân tử Lagrange"
assessment: true
---

# Tập lồi, hàm lồi, đối ngẫu và quy hoạch tuyến tính

> [!SUMMARY] Tóm tắt nhanh
> Bài học xây dựng cách nhận biết cấu trúc lồi và dùng cấu trúc đó để hiểu quy hoạch tuyến tính, quy hoạch bậc hai cùng bài toán đối ngẫu. Tính lồi giúp ta biết khi nào nghiệm tối ưu cục bộ cũng là tối ưu toàn cục và cách biến một bài toán thành dạng dễ giải hơn.

## 1. Tổng quan

Các thuật toán tối ưu liên tục cần phân biệt một đáy duy nhất với nhiều hõm và đỉnh. Tính lồi cung cấp ngôn ngữ hình học và đại số để mô tả cấu trúc thuận lợi đó. Bài này tiếp nối [Tối ưu có ràng buộc và nhân tử Lagrange](./03-toi-uu-co-rang-buoc-va-nhan-tu-lagrange.md), chuyển từ điều kiện ràng buộc sang hình dạng của tập khả thi và hàm mục tiêu. Ta cũng sẽ thấy đối ngẫu tạo ra một cách nhìn thứ hai về cùng bài toán, đặc biệt hữu ích khi số ràng buộc và số biến chênh lệch nhau.

## 2. Mục tiêu học tập

- [ ] Giải thích tập lồi, hàm lồi và các tiêu chuẩn kiểm tra tính lồi.
- [ ] Nhận diện một bài toán tối ưu lồi và nêu vai trò của miền khả thi.
- [ ] Lập bài toán đối ngẫu của quy hoạch tuyến tính dạng chuẩn.
- [ ] So sánh quy hoạch tuyến tính và quy hoạch bậc hai qua hàm mục tiêu và ràng buộc.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Tối ưu có ràng buộc và nhân tử Lagrange](./03-toi-uu-co-rang-buoc-va-nhan-tu-lagrange.md), giới thiệu nhân tử Lagrange và hàm Lagrange. Cần nhớ gradient là véc-tơ đạo hàm theo các biến; Hessian là ma trận đạo hàm bậc hai. Một bài toán có ràng buộc chỉ cho phép chọn nghiệm trong miền khả thi, tức tập các điểm thỏa mọi ràng buộc.

## 4. Thử đoán trước

1. Nếu lấy hai điểm trong một miền khả thi rồi nối chúng bằng đoạn thẳng, điều gì cần đúng để miền đó lồi?
2. Nếu hàm mục tiêu lồi, một điểm cực tiểu địa phương có thể không phải cực tiểu toàn cục không?
3. Vì sao đôi khi ta muốn giải bài toán đối ngẫu thay vì bài toán ban đầu?

## 5. Kiến thức cốt lõi

### 5.1. Tập lồi và hàm lồi

Một tập $C$ là **convex set** (tập lồi) nếu với mọi $x,y\in C$ và $\theta\in[0,1]$, điểm $\theta x+(1-\theta)y$ cũng thuộc $C$. Nói cách khác, đoạn thẳng nối hai điểm bất kỳ trong tập không rời khỏi tập. Đường tròn đặc (đĩa) lồi; chỉ riêng đường biên đường tròn thì không lồi vì dây cung thường nằm ngoài đường biên.

Một hàm $f$ trên miền lồi là **convex function** (hàm lồi) nếu
$$f(\theta x+(1-\theta)y)\leq \theta f(x)+(1-\theta)f(y).$$
Đồ thị hàm nằm không cao hơn dây cung nối hai điểm trên đồ thị. Hàm lõm là hàm đối của một hàm lồi: $f$ lõm khi $-f$ lồi. Chẳng hạn $x^2$ lồi trên $\mathbb R$, còn $-x^2$ lõm.

### 5.2. Các cách kiểm tra tính lồi

Với hàm khả vi, tính lồi tương đương điều kiện tiếp tuyến nằm dưới đồ thị:
$$f(y)\geq f(x)+\nabla f(x)^\top(y-x)$$
với mọi $x,y$ trong miền. Nếu hàm khả vi hai lần, điều kiện tương đương là Hessian $\nabla^2 f(x)$ nửa xác định dương tại mọi điểm trong miền. Điều này nghĩa là $v^\top\nabla^2 f(x)v\geq0$ với mọi véc-tơ $v$.

**Epigraph** (tập trên đồ thị) của $f$ là tập các cặp $(x,t)$ sao cho $t\geq f(x)$. Với hàm lồi, epigraph là tập lồi: phần “được lấp phía trên” đồ thị giữ nguyên tính lồi.

### 5.3. Đóng dưới phép kết hợp

Nếu $f_1,f_2$ lồi thì tổng $f_1+f_2$ lồi. Nhân một hàm lồi với hệ số không âm vẫn lồi; do đó tổng có trọng số $\alpha f_1+\beta f_2$ lồi khi $\alpha,\beta\geq0$. Đây là **closure property** (tính đóng): thao tác đã biết giữ nguyên tính chất. Bất đẳng thức của hàm lồi liên hệ với **Jensen’s inequality** (bất đẳng thức Jensen), đặc biệt khi kết hợp nhiều giá trị với trọng số không âm có tổng bằng một.

### 5.4. Tối ưu lồi, LP và QP

Một **convex optimization problem** (bài toán tối ưu lồi) tối thiểu hóa hàm lồi trên miền khả thi lồi. Ràng buộc dạng $g_i(x)\leq0$ tạo tập lồi nếu $g_i$ lồi; ràng buộc đẳng thức cần có tập nghiệm lồi, thường là đẳng thức affine. Nếu bài toán khả thi, mọi cực tiểu địa phương của bài toán lồi là cực tiểu toàn cục.

**Linear program** (quy hoạch tuyến tính, LP) có dạng $\min c^\top x$ với $Ax\leq b$. Có $d$ biến và $m$ ràng buộc tuyến tính khi $A\in\mathbb R^{m\times d}$. Hàm mục tiêu và ràng buộc tuyến tính, nên miền khả thi là giao các nửa không gian lồi.

**Quadratic program** (quy hoạch bậc hai, QP) thường có dạng $\min \frac12x^\top Qx+c^\top x$ với $Ax\leq b$. Nếu $Q$ đối xứng nửa xác định dương thì mục tiêu lồi; nếu dương xác định thì Hessian dương xác định và hàm cong lên nghiêm ngặt. QP có mục tiêu bậc hai và ràng buộc affine.

| Đặc điểm | LP | QP |
|---|---|---|
| Hàm mục tiêu | Tuyến tính | Bậc hai lồi |
| Ràng buộc điển hình | Tuyến tính | Affine |
| Hình dạng đường mức | Siêu phẳng song song | Ellipse trong trường hợp xác định dương |
| Ứng dụng | Phân bổ nguồn lực | Tối ưu có phạt bình phương |

### 5.5. Đối ngẫu và liên hợp lồi

Với LP $\min c^\top x$ sao cho $Ax\leq b$, Lagrangian là $L(x,\lambda)=c^\top x+\lambda^\top(Ax-b)$, trong đó $\lambda\geq0$. Thu gọn theo $x$ cho hệ số $(c+A^\top\lambda)^\top x$. Để cực tiểu theo $x$ hữu hạn, cần $c+A^\top\lambda=0$. Bài toán đối ngẫu là
$$\max_{\lambda\geq0}-b^\top\lambda\quad\text{sao cho }c+A^\top\lambda=0.$$
Đối ngẫu có $m$ biến nhân tử. Ta có thể cân nhắc giải phía có cấu trúc hoặc kích thước thuận lợi hơn. Theo đối ngẫu yếu, giá trị của bài toán đối ngẫu không vượt giá trị tối ưu của bài toán gốc khi cả hai theo quy ước min-primal/max-dual phù hợp.

**Supporting hyperplane** (siêu phẳng đỡ) cắt một tập lồi và toàn bộ tập nằm về một phía của nó. Với đồ thị lồi trơn, tiếp tuyến là một ví dụ trực giác về siêu phẳng đỡ. **Legendre–Fenchel transform** (biến đổi Legendre–Fenchel), còn gọi là **convex conjugate** (liên hợp lồi), của hàm $f$ được định nghĩa:
$$f^*(s)=\sup_x\big(s^\top x-f(x)\big).$$
Nó biến hàm thành một hàm theo véc-tơ hệ số $s$, không phải chỉ thay biến $x$. Định nghĩa này vẫn dùng được cả khi $f$ không lồi hoặc không khả vi; liên hệ với độ dốc giúp diễn giải dễ hơn trong trường hợp lồi trơn.

## 6. Giải thích chi tiết

Tính lồi là bảo đảm về hình dạng toàn cục. Định nghĩa bằng đoạn thẳng nói rằng pha trộn hai điểm không thể tạo ra giá trị hàm cao hơn mức pha trộn hai giá trị đầu mút. Với một biến, ta thường hình dung cái bát mở lên. Trong nhiều biến, Hessian thay cho độ cong: mọi hướng đều có độ cong không âm.

> [!TIP] Kiểm tra nhanh
> Với hàm bậc hai $f(x)=\frac12x^\top Qx+c^\top x$, hãy xét phần đối xứng của $Q$. Nếu $Q$ đối xứng nửa xác định dương thì hàm lồi; phần tuyến tính không làm thay đổi độ cong.

Các tính chất đóng tiết kiệm công sức. Thay vì quay lại định nghĩa cho một tổng dài, ta chứng minh từng thành phần lồi rồi cộng với trọng số không âm. Tuy nhiên, lấy hiệu hai hàm lồi nói chung không giữ tính lồi. Một ví dụ trong tài liệu khóa học là $f(x)=x\log_2x$ với $x>0$. Đạo hàm là $\log_2x+1/\ln2$, đạo hàm bậc hai là $1/(x\ln2)>0$, nên hàm lồi. Tính tay tại $x=2, y=4, \theta=0.5$: vế trái là $3\log_2 3\approx4.75$, vế phải là $0.5(2\log_2 2)+0.5(4\log_2 4)=5$. Bất đẳng thức được thỏa ở cặp điểm này; riêng phép thử này chưa chứng minh tính lồi cho mọi điểm. Tiếp tuyến tại $x=2$ cho vế phải của bất đẳng thức tiếp tuyến ở $y=4$ bằng $2+(1+1/\ln2)\cdot2\approx6.9$, thấp hơn $f(4)=8$.

> [!WARNING] Điều kiện miền
> Tính lồi được xét trên miền lồi. Chẳng hạn $x\log_2x$ ở đây chỉ xác định với $x>0$; không thay miền bằng toàn bộ trục số. Một vài phép thử bằng số cũng không đủ chứng minh tính lồi.

Ví dụ minh họa: $3x^2-5x+2$ có đạo hàm bậc hai bằng $6>0$, nên là hàm lồi; đồ thị của nó mở lên. Trong một LP hai biến, mục tiêu $-5x_1+3x_2$ có các đường mức thẳng song song. Một ví dụ miền khả thi được mô tả bởi $2x_1+2x_2\leq33$, $2x_1-4x_2\leq8$, $-2x_1+x_2\leq5$, $x_2\geq1$, và $x_2\leq8$. Mỗi ràng buộc là một nửa mặt phẳng; giao của chúng là miền khả thi. Ta dịch các đường mức mục tiêu theo hướng giảm mục tiêu đến khi chạm miền; nghiệm tối ưu thường xuất hiện ở biên hoặc đỉnh. Nếu miền không bị chặn theo hướng giảm, giá trị có thể không có cận dưới; nếu miền rỗng thì không có nghiệm khả thi. Tính lồi không tự bảo đảm nghiệm tồn tại.

Ví dụ minh họa: một QP hai biến có thể dùng ma trận đối xứng $Q=\begin{bmatrix}2&1\\1&4\end{bmatrix}$, véc-tơ $c=(5,3)^\top$, và các ràng buộc $-1\leq x_1\leq1$, $-1\leq x_2\leq1$. Ma trận này xác định dương vì định thức là $7>0$ và phần tử đầu là $2>0$, nên mục tiêu $\frac12x^\top Qx+c^\top x$ lồi nghiêm ngặt; miền khả thi là hình vuông. Với LP, Lagrangian tuyến tính theo $x$. Nếu hệ số $c+A^\top\lambda$ khác không, có thể đi theo một hướng làm $L$ giảm vô hạn. Vì vậy điều kiện hệ số bằng không là thiết yếu để hàm đối ngẫu hữu hạn. Đối với QP có $Q$ dương xác định, giải phương trình gradient bằng không cho $x=-Q^{-1}(c+A^\top\lambda)$. Thay lại vào Lagrangian thu được hàm đối ngẫu:
$$D(\lambda)=-\frac12(c+A^\top\lambda)^\top Q^{-1}(c+A^\top\lambda)-\lambda^\top b,$$
và bài toán đối ngẫu cực đại hóa biểu thức này với $\lambda\geq0$. Khi $Q$ chỉ nửa xác định dương, nó có thể không khả nghịch; công thức nghịch đảo trên khi đó không áp dụng trực tiếp.

Sơ đồ sau nhắc lại hai hướng nhìn:

```mermaid
flowchart TD
 A["Hàm mục tiêu lồi"] --> B["Miền khả thi lồi"]
 B --> C["Bài toán tối ưu lồi"]
 C --> D["Bài toán gốc"]
 C --> E["Bài toán đối ngẫu"]
 D --> F["Tối thiểu hóa"]
 E --> G["Tối đa hóa"]
```

## 7. Ví dụ minh họa

Giả sử một xưởng chọn hai lượng sản phẩm $x_1,x_2$ và muốn giảm chi phí $3x_1+2x_2$, với $x_1,x_2\geq0$ và giới hạn $x_1+x_2\leq4$. Đây là một LP; mục tiêu tuyến tính và miền khả thi là giao các nửa không gian.

Ta viết $c=(3,2)^\top$, $A=(1,1)$, $b=4$. Lagrangian là $L=3x_1+2x_2+\lambda(x_1+x_2-4)$, với $\lambda\geq0$. Hệ số của $x$ là $(3+\lambda,2+\lambda)$; không thể bằng véc-tơ không với $\lambda\geq0$. Do đó infimum theo $x$ tự do trong cách biểu diễn này không hữu hạn, và công thức dual tuyến tính cho thấy dual vô khả thi. Lý do là bài toán gốc đang dùng thêm điều kiện $x\geq0$ nhưng dạng công thức $Ax\leq b$ phía trên giả định $x$ tự do. Muốn lập đúng dual, ta đưa $-x\leq0$ vào ma trận ràng buộc: hai ràng buộc không âm được biểu diễn tường minh. Điều này nhấn mạnh rằng quy ước dấu và miền biến phải được ghi đầy đủ trước khi lấy đối ngẫu.

Cụ thể đặt $A'=\begin{bmatrix}1&1\\-1&0\\0&-1\end{bmatrix}$ và $b'=(4,0,0)^\top$. Dual là cực đại hóa $-4\lambda_1$ với điều kiện $3+\lambda_1-\lambda_2=0$, $2+\lambda_1-\lambda_3=0$, và $\lambda_i\geq0$. Hai phương trình buộc $\lambda_2=3+\lambda_1$, $\lambda_3=2+\lambda_1$. Chọn $\lambda_1=0$ cho giá trị dual $0$. Bài toán gốc có nghiệm $x=(0,0)$ với chi phí $0$, nên hai giá trị khớp. Mỗi bước cho thấy vì sao cần tính cả các ràng buộc miền biến.

## 8. Thực hành

Cho $f(x)=x^2+2x$ trên $\mathbb R$. Hãy kiểm tra tính lồi bằng đạo hàm bậc hai, rồi viết tiếp tuyến tại $x=1$ và kiểm tra bất đẳng thức tiếp tuyến tại $y=3$.

- [ ] Tính $f''(x)$.
- [ ] Tính $f(1)$ và $f'(1)$.
- [ ] So sánh $f(3)$ với $f(1)+f'(1)(3-1)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $f'(x)=2x+2$ và $f''(x)=2>0$, nên hàm lồi trên $\mathbb R$. Tại $x=1$, $f(1)=3$ và $f'(1)=4$. Vế tiếp tuyến tại $y=3$ là $3+4(2)=11$, còn $f(3)=15$. Vì $15\geq11$, bất đẳng thức tiếp tuyến được thỏa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lồi với lõm** — hàm lồi nằm dưới dây cung; hàm lõm nằm trên dây cung, tương đương đối của nó lồi.
- **Nhầm điều kiện cần với phép thử hữu hạn** — kiểm tra vài cặp điểm chỉ minh họa, không chứng minh tính lồi trên cả miền.
- **Nhầm mọi ràng buộc đẳng thức đều lồi** — cần xét tập nghiệm; đẳng thức affine tạo tập lồi, còn đẳng thức phi tuyến nói chung thì không.
- **Nhầm đối ngẫu chỉ là đổi min thành max** — phải lập Lagrangian, giữ đúng dấu nhân tử và điều kiện để infimum hữu hạn.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả tập lồi bằng hình ảnh một đoạn thẳng nối hai điểm.
2. Hãy giải thích vì sao Hessian nửa xác định dương là dấu hiệu của hàm lồi.
3. Hãy nêu một lý do thực tế để xem xét bài toán đối ngẫu.
4. Hãy phân biệt LP với QP bằng một câu về hàm mục tiêu.

## 11. Câu hỏi ôn tập

### Câu 1

Điều kiện nào định nghĩa một tập lồi?

A. Mọi điểm trong tập có cùng khoảng cách tới gốc tọa độ.  
B. Đoạn thẳng nối hai điểm bất kỳ trong tập nằm trọn trong tập.  
C. Tập chứa ít nhất một điểm cực tiểu của mọi hàm.  
D. Mọi biên của tập đều là đường thẳng.  

**Đáp án:** B. **Giải thích:** Đó là định nghĩa tập lồi; các tính chất còn lại không cần đúng.

### Câu 2

Với hàm khả vi hai lần trên miền lồi, điều kiện nào bảo đảm hàm lồi?

A. Hessian âm xác định tại mọi điểm.  
B. Gradient bằng không tại mọi điểm.  
C. Hessian nửa xác định dương tại mọi điểm.  
D. Hàm nhận giá trị không âm tại mọi điểm.  

**Đáp án:** C. **Giải thích:** Hessian nửa xác định dương biểu thị độ cong không âm theo mọi hướng.

### Câu 3

Đúng hay sai: Nhận định sau đúng hay sai: tổng của hai hàm lồi vẫn lồi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cộng hai bất đẳng thức lồi cho ta bất đẳng thức lồi của tổng.

### Câu 4

Đâu là định nghĩa liên hợp lồi của hàm $f$?

A. $f^*(s)=\inf_x(f(x)-s^\top x)$.  
B. $f^*(s)=\sup_x(s^\top x-f(x))$.  
C. $f^*(s)=f(s)+s^\top x$.  
D. $f^*(s)=\nabla f(s)$ với mọi hàm.  

**Đáp án:** B. **Giải thích:** Liên hợp lấy supremum theo $x$ của tích vô hướng trừ giá trị hàm.

### Câu 5

LP dạng $\min c^\top x$ với $Ax\leq b$, trong đó $A$ có $m$ hàng và $d$ cột, có bao nhiêu biến và bao nhiêu ràng buộc?

A. $m$ biến và $d$ ràng buộc.  
B. $d$ biến và $m$ ràng buộc.  
C. $d+m$ biến và một ràng buộc.  
D. Một biến và $d+m$ ràng buộc.  

**Đáp án:** B. **Giải thích:** Véc-tơ $x$ có $d$ thành phần và mỗi hàng của $A$ tạo một trong $m$ ràng buộc.

### Câu 6

Trong LP với $Ax\leq b$, Lagrangian $L=c^\top x+\lambda^\top(Ax-b)$ có hệ số tuyến tính theo $x$ là $c+A^\top\lambda$. Điều kiện nào cần để infimum theo $x$ tự do là hữu hạn?

A. $b+A\lambda=0$.  
B. $\lambda$ phải có mọi thành phần âm.  
C. $c+A^\top\lambda=0$.  
D. $A$ phải là ma trận vuông.  

**Đáp án:** C. **Giải thích:** Nếu hệ số tuyến tính khác không, có hướng làm Lagrangian giảm vô hạn.

### Câu 7

Chọn nhiều: Những nhận định nào đúng về LP và QP?

A. LP có hàm mục tiêu tuyến tính.  
B. QP có thể có mục tiêu bậc hai lồi và ràng buộc affine.  
C. QP bắt buộc có ma trận Hessian âm xác định.  
D. Cả LP và QP đều có thể có miền khả thi là giao các nửa không gian.  

**Đáp án:** A, B, D. **Giải thích:** LP tuyến tính; QP lồi dùng ma trận nửa xác định dương; ràng buộc affine tạo các nửa không gian.

### Câu 8

Vì sao trong một số bài toán ta giải đối ngẫu thay vì chỉ giải bài toán gốc? Trả lời ngắn.

**Đáp án:** Đối ngẫu biểu diễn cùng cấu trúc tối ưu qua các nhân tử ràng buộc và có thể có số biến hoặc dạng tính toán thuận lợi hơn. Với LP gốc có $d$ biến và $m$ ràng buộc, đối ngẫu có $m$ biến nhân tử, nên kích thước tương đối có thể ảnh hưởng lựa chọn.

## 12. Tóm tắt kiến thức

- Tập lồi chứa trọn đoạn thẳng nối hai điểm bất kỳ của nó; hàm lồi nằm dưới các dây cung.
- Với hàm khả vi, tiếp tuyến là cận dưới toàn cục; với hàm khả vi hai lần, Hessian nửa xác định dương tương đương tính lồi.
- Tổng có trọng số không âm của các hàm lồi vẫn lồi; epigraph của hàm lồi là tập lồi.
- LP có mục tiêu tuyến tính; QP có mục tiêu bậc hai lồi và thường có ràng buộc affine.
- Đối ngẫu xuất phát từ Lagrangian; quy ước miền biến và dấu ràng buộc phải được ghi rõ.
- Liên hợp lồi là supremum của $s^\top x-f(x)$ theo $x$.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning — phần tối ưu liên tục.
- Convex Optimization — tập lồi, hàm lồi và đối ngẫu.

## 14. Bài học tiếp theo

Tiếp tục với [Chẩn đoán và thực hành tối ưu](./05-chan-doan-va-thuc-hanh-toi-uu.md) để luyện cách nhận diện vấn đề hội tụ, ràng buộc và lựa chọn phương pháp tối ưu trong tình huống cụ thể.
