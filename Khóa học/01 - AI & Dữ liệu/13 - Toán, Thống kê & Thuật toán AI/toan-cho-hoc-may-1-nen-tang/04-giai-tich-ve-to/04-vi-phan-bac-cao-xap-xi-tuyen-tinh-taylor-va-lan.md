---
id: "toan-hoc-may--21"
title: "Vi phân bậc cao, xấp xỉ tuyến tính, Taylor và lan truyền ngược"
description: "Giải thích đạo hàm bậc cao, xấp xỉ Taylor và cách lan truyền gradient ngược qua đồ thị tính toán."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["giai-tich-vec-to", "vi-phan", "taylor", "lan-truyen-nguoc"]
objectives:
  - "Giải thích Hessian và ý nghĩa độ cong cục bộ."
  - "Vận dụng xấp xỉ tuyến tính và khai triển Taylor đến bậc hai."
  - "So sánh chế độ vi phân thuận và ngược trên đồ thị tính toán."
  - "Tính gradient bằng quy tắc dây chuyền qua các biến trung gian."
prerequisites:
  - "Đạo hàm ma trận, Jacobian và các đồng nhất thức tính toán"
assessment: true
---

# Vi phân bậc cao, xấp xỉ tuyến tính, Taylor và lan truyền ngược

> [!SUMMARY] Tóm tắt nhanh
> Bài học nối đạo hàm bậc cao và khai triển Taylor với cách tính gradient hiệu quả trên đồ thị tính toán. Đây là nền tảng để hiểu lan truyền ngược trong mạng nơ-ron.

## 1. Tổng quan

Ở bài trước, ta đã dùng gradient và Jacobian để mô tả biến thiên bậc nhất. Bài này mở rộng sang độ cong, được biểu diễn bằng Hessian, và dùng các đạo hàm đó để xấp xỉ hàm quanh một điểm. Sau đó, ta nhìn một chương trình tính toán như chuỗi biến trung gian và áp dụng quy tắc dây chuyền theo chiều ngược. Các ý này giúp giải thích vì sao lan truyền ngược có thể tính gradient của nhiều tham số mà tận dụng lại phép tính đã có.

## 2. Mục tiêu học tập

- [ ] Giải thích Hessian và ý nghĩa độ cong cục bộ.
- [ ] Vận dụng xấp xỉ tuyến tính và khai triển Taylor đến bậc hai.
- [ ] So sánh chế độ vi phân thuận và ngược trên đồ thị tính toán.
- [ ] Tính gradient bằng quy tắc dây chuyền qua các biến trung gian.

## 3. Kiến thức cần chuẩn bị

Nên ôn [Đạo hàm ma trận, Jacobian và các đồng nhất thức tính toán](./03-dao-ham-ma-tran-jacobian-va-cac-dong-nhat-thuc-tinh.md). Nhớ rằng đạo hàm đo tốc độ biến thiên cục bộ, còn quy tắc dây chuyền truyền đạo hàm qua các hàm hợp. Với véc-tơ đầu vào và đầu ra, Jacobian gom các đạo hàm riêng thành ma trận.

## 4. Thử đoán trước

1. Nếu biết giá trị hàm và gradient tại một điểm, ta có thể dự đoán hàm gần điểm đó bằng cách nào?
2. Khi một biến trung gian ảnh hưởng đến đầu ra qua hai nhánh, các gradient từ hai nhánh được kết hợp ra sao?
3. Hessian cho biết điều gì mà gradient đơn lẻ chưa cho biết?

## 5. Kiến thức cốt lõi

### 5.1. Đạo hàm bậc cao và Hessian

Đạo hàm bậc hai là đạo hàm của đạo hàm. Với hàm $f(x,y)$, $\frac{partial^2 f}{partial x^2}$ lấy đạo hàm theo $x$ hai lần. Ký hiệu $\frac{partial^2 f}{partial ypartial x}$ nghĩa là lấy theo $x$ trước, rồi theo $y$; còn $\frac{partial^2 f}{partial xpartial y}$ lấy theo $y$ trước, rồi theo $x$.

**Hessian** (ma trận Hessian) thu thập mọi đạo hàm riêng bậc hai. Với hàm vô hướng hai biến:

$$H(x,y)=\begin{bmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy}\end{bmatrix}.$$

Nếu các đạo hàm bậc hai liên tục trong vùng đang xét, hai đạo hàm hỗn hợp bằng nhau và Hessian đối xứng. Hessian mô tả độ cong cục bộ: các trị số lớn về độ lớn thường tương ứng với biến thiên cong mạnh theo một số hướng. Với hàm véc-tơ từ $\mathbb{R}^n$ sang $\mathbb{R}^m$, đạo hàm bậc hai có thể được xem là tensor kích thước $m\times n\times n$.

### 5.2. Xấp xỉ tuyến tính

Gần điểm $x_0$, ta thay hàm cong bằng mặt phẳng tiếp tuyến:

$$f(x)\approx f(x_0)+\nabla f(x_0)^\top(x-x_0).$$

Trong một biến, đây là đường tiếp tuyến. Xấp xỉ tốt khi $x$ gần $x_0$ và hàm đủ trơn; đi xa hơn, phần độ cong bị bỏ qua làm sai số tăng.

### 5.3. Khai triển Taylor nhiều biến

Đặt $\delta=x-x_0$. **Multivariate Taylor series** (chuỗi Taylor nhiều biến) biểu diễn hàm trơn quanh $x_0$ bằng tổng các hạng bậc tăng dần. **Taylor polynomial** (đa thức Taylor) bậc $n$ giữ các hạng từ bậc $0$ đến $n$.

Các hạng đầu là:

$$f(x_0+\delta)\approx f(x_0)+\nabla f(x_0)^\top\delta+\frac{1}{2}\delta^\top H(x_0)\delta.$$

Hạng bậc hai là tích vô hướng giữa Hessian và tích ngoài $\delta\delta^\top$. Tổng quát, $\delta^{\otimes k}$ là tích ngoài của $k$ bản sao véc-tơ $\delta$, tạo tensor $k$ chiều; đạo hàm bậc $k$ cũng là tensor, và phép co tensor với $\delta^{\otimes k}$ tạo ra một đa thức bậc $k$. Có thể viết hạng bậc hai là $\sum_i\sum_j H_{ij}\delta_i\delta_j$; hạng bậc ba gồm tổng trên ba chỉ số.

### 5.4. Đồ thị tính toán và vi phân tự động

**Automatic differentiation** (vi phân tự động) áp dụng quy tắc dây chuyền cho các phép toán sơ cấp như cộng, nhân, sin, cos, exp và log trong một chương trình. Nó cho đạo hàm chính xác đến sai số làm tròn máy, khác với đạo hàm ký hiệu và xấp xỉ sai phân hữu hạn.

Một **computation graph** (đồ thị tính toán) biểu diễn biến đầu vào, biến trung gian và đầu ra. Nếu $x_j=g_j(x_{Pa(x_j)})$, thì $Pa(x_j)$ là tập các nút cha trực tiếp của $x_j$. Lan truyền xuôi tính các giá trị; lan truyền ngược tính đạo hàm bằng cách cộng đóng góp từ mọi nút con:

$$\frac{\partial f}{\partial x_i}=\sum_{j:i\in Pa(x_j)}\frac{\partial f}{\partial x_j}\frac{\partial x_j}{\partial x_i}.$$

### 5.5. Chế độ thuận, chế độ ngược và mạng nơ-ron

| Chế độ | Hướng truyền đạo hàm | Thuận lợi khi |
|---|---|---|
| **Forward mode** (vi phân thuận) | Cùng chiều dữ liệu, từ đầu vào đến đầu ra | Số đầu vào cần xét ít |
| **Reverse mode** (vi phân ngược) | Từ đầu ra quay về đầu vào | Một đầu ra vô hướng, nhiều đầu vào |

Trong mạng nhiều lớp, $f^0=x$ và $f^i=\sigma_i(A_{i-1}f^{i-1}+b_{i-1})$. Hàm kích hoạt có thể là sigmoid $1/(1+e^{-z})$, tanh hoặc ReLU. Với nhãn $y$, một loss bình phương có thể viết $L(\theta)=\|y-f^K(\theta,x)\|^2$, trong đó $\theta$ gom các ma trận $A_j$ và véc-tơ $b_j$. Để cập nhật tham số, cần gradient loss theo từng lớp. Lan truyền ngược đưa gradient từ loss qua các lớp; phần đạo hàm theo đầu vào lớp được tái sử dụng, rồi kết hợp với đạo hàm theo tham số lớp.

## 6. Giải thích chi tiết

### 6.1. Vì sao lan truyền ngược tiết kiệm

Xét một chuỗi $x\to a\to b\to y$. Quy tắc dây chuyền cho $dy/dx=(dy/db)(db/da)(da/dx)$. Vi phân thuận nhân từ trái sang phải: trước hết truyền ảnh hưởng của thay đổi đầu vào. Vi phân ngược gom ảnh hưởng từ đầu ra quay về. Phép nhân ma trận có tính kết hợp nên có thể đổi thứ tự nhóm phép nhân, dù kích thước Jacobian khiến chi phí thực tế khác nhau.

Trong học sâu, thường cần đạo hàm của một loss vô hướng theo rất nhiều tham số. Reverse mode thường rẻ hơn forward mode trong trường hợp này, vì một lượt ngược truyền gradient tới nhiều đầu vào. Đó là lý do lan truyền ngược là dạng vi phân tự động phổ biến khi huấn luyện mạng.

> [!TIP] Mẹo
> Với một biến có nhiều nhánh đi tới đầu ra, hãy cộng các đóng góp gradient của từng nhánh. Với một chuỗi đơn, nhân các đạo hàm cục bộ.

### 6.2. Ví dụ đồ thị với biến trung gian

Giả sử một chương trình tính $a=x^2$, $b=e^a$, $c=a+b$, $d=\sqrt{c}$, $e=\cos(c)$ và $f=d+e$. Đặt tên biến trung gian giúp tránh tính lại $x^2$ và $e^a$, đồng thời cho ta đồ thị dễ lan truyền đạo hàm.

Từ đầu ra, $\partial f/\partial d=1$ và $\partial f/\partial e=1$. Do đó:

$$\frac{\partial f}{\partial c}=\frac{1}{2\sqrt{c}}-\sin(c),\quad \frac{\partial f}{\partial b}=\frac{\partial f}{\partial c},$$

$$\frac{\partial f}{\partial a}=\frac{\partial f}{\partial b}e^a+\frac{\partial f}{\partial c},\quad \frac{\partial f}{\partial x}=2x\frac{\partial f}{\partial a}.$$

Đạo hàm của hàm tổng thể có thể trông dài nếu khai triển, nhưng tính theo từng phép toán có độ phức tạp cùng bậc với việc tính hàm. Vi phân tự động có thể áp dụng cho chương trình biểu diễn được dưới dạng đồ thị với các phép toán khả vi. Vòng lặp và nhánh if cần xử lý cẩn thận; nếu chương trình chứa phép toán không có đạo hàm thích hợp thì không thể áp dụng trực tiếp quy tắc này.

> [!WARNING] Giới hạn
> “Chính xác đến độ chính xác máy” không có nghĩa là không có sai số số học. Vi phân tự động tránh sai số xấp xỉ sai phân hữu hạn, nhưng vẫn chịu làm tròn và điều kiện của phép tính.

### 6.3. Taylor và độ cong

Xấp xỉ tuyến tính là Taylor bậc một. Thêm hạng Hessian cho Taylor bậc hai, nhờ đó mô tả được độ cong quanh điểm. Phương pháp Newton trong tối ưu dùng thông tin đạo hàm bậc hai để chọn bước cập nhật; vì vậy Hessian có vai trò hơn là chỉ cung cấp một phép tính bổ sung.

Không phải lúc nào chuỗi Taylor cũng hội tụ tới hàm trên toàn miền. Xấp xỉ cục bộ cần tính trơn và thường đáng tin hơn khi bước $\delta$ nhỏ. Với hàm đa thức bậc ba, các đạo hàm bậc bốn trở lên bằng không nên khai triển Taylor đầy đủ đến bậc ba biểu diễn chính xác hàm.

## 7. Ví dụ minh họa

Giả sử ta muốn xấp xỉ $f(x,y)=x^2+xy+y^3$ gần $(1,1)$. Tính tay:

1. Giá trị tại điểm: $f(1,1)=3$.
2. Gradient là $(2x+y, x+3y^2)$, nên tại $(1,1)$ bằng $(3,4)$.
3. Hessian là $\begin{bmatrix}2&1\\1&6y\end{bmatrix}$, tại điểm bằng $\begin{bmatrix}2&1\\1&6\end{bmatrix}$.
4. Với $\delta=(h,k)$, xấp xỉ bậc hai là $3+3h+4k+\frac12(2h^2+2hk+6k^2)$.

Nếu chỉ lấy bậc nhất, ta bỏ phần $h^2$, $hk$ và $k^2$. Các hạng này hiệu chỉnh dự đoán theo độ cong. Ở đây hàm vốn là đa thức bậc ba, nên Taylor đầy đủ còn có hạng $k^3$ và biểu diễn đúng hàm.

## 8. Thực hành

Cho đồ thị $u=x^2$, $v=\exp(u)$, $w=u+v$, $q=\sqrt{w}$. Hãy tính $dq/dx$ bằng lan truyền ngược tại dạng ký hiệu.

- [ ] Viết đạo hàm cục bộ của $q$ theo $w$.
- [ ] Tính đạo hàm của $w$ theo $u$.
- [ ] Kết hợp đạo hàm theo $x$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $dq/dw=1/(2\sqrt{w})$, $dw/du=1+e^u$ và $du/dx=2x$. Vậy $dq/dx=x(1+e^u)/\sqrt{w}$, với $u=x^2$ và $w=u+e^u$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm gradient với Hessian** — gradient chứa đạo hàm bậc nhất; Hessian chứa đạo hàm bậc hai.
- **Nhầm tích ngoài với tích vô hướng** — $\delta\delta^\top$ là ma trận; $\delta^\top H\delta$ là số vô hướng.
- **Nhầm vi phân tự động với sai phân hữu hạn** — vi phân tự động áp dụng quy tắc dây chuyền; sai phân hữu hạn ước lượng đạo hàm bằng hiệu các giá trị hàm.
- **Nhầm lan truyền ngược là chỉ đạo hàm qua chuỗi** — tại nút có nhiều nhánh, phải cộng đóng góp của mọi nhánh.

## 10. Giải thích bằng lời của bạn

1. Hessian cho ta biết thông tin gì về một hàm quanh một điểm?
2. Vì sao xấp xỉ tuyến tính thường kém dần khi đi xa điểm gốc?
3. Đồ thị tính toán giúp lan truyền đạo hàm như thế nào?
4. Khi nào chế độ ngược có lợi hơn chế độ thuận?

## 11. Câu hỏi ôn tập

### Câu 1

Với hàm vô hướng khả vi hai lần, Hessian gom thông tin nào?

A. Các đạo hàm riêng bậc nhất theo từng biến  
B. Các đạo hàm riêng bậc hai theo mọi cặp biến  
C. Các giá trị hàm tại mọi điểm trong miền  
D. Các véc-tơ riêng của ma trận đầu vào  

**Đáp án:** B. **Giải thích:** Hessian gồm mọi đạo hàm riêng bậc hai; gradient mới chứa đạo hàm bậc nhất.

### Câu 2

Khai triển Taylor bậc hai quanh $x_0$ thêm thông tin nào so với xấp xỉ tuyến tính?

A. Giá trị hàm tại một điểm khác xa $x_0$  
B. Đạo hàm bậc ba theo từng hướng  
C. Độ cong cục bộ thông qua Hessian  
D. Tập các nghiệm của phương trình $f(x)=0$  

**Đáp án:** C. **Giải thích:** Hạng bậc hai dùng Hessian để mô tả độ cong cục bộ.

### Câu 3

Đúng hay sai: Trong reverse mode, gradient được truyền ngược từ đầu ra về các biến đầu vào.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Reverse mode đi ngược chiều luồng dữ liệu trong đồ thị tính toán.

### Câu 4

Phát biểu nào đúng về vi phân tự động?

A. Luôn thay mỗi đạo hàm bằng một sai phân hữu hạn  
B. Chỉ áp dụng cho biểu thức đa thức viết trên giấy  
C. Tính gradient bằng cách bỏ qua quy tắc dây chuyền  
D. Áp dụng quy tắc dây chuyền cho các phép toán trong đồ thị  

**Đáp án:** D. **Giải thích:** Vi phân tự động truyền đạo hàm qua các phép toán sơ cấp của chương trình.

### Câu 5

(Chọn nhiều) Chọn các nhận định đúng về Taylor nhiều biến.

A. $\delta\delta^\top$ là một ma trận  
B. Hạng bậc hai có thể viết bằng $\delta^\top H\delta$  
C. Taylor bậc một bao gồm mọi hạng bậc cao  
D. Với hàm đa thức bậc ba, hạng bậc bốn trở lên không cần để biểu diễn chính xác  

**Đáp án:** A, B, D. **Giải thích:** Tích ngoài hai véc-tơ là ma trận; hạng bậc hai co Hessian với hai bản sao độ lệch. Đa thức bậc ba không có đạo hàm bậc bốn khác không.

### Câu 6

Trong đồ thị $u=x^2$, $v=e^u$, $w=u+v$, đạo hàm $dw/du$ bằng gì?

A. $1+e^u$  
B. $2x$  
C. $e^x$  
D. $u+e^u$  

**Đáp án:** A. **Giải thích:** Khi lấy theo $u$, đạo hàm của $u$ là $1$, còn đạo hàm của $e^u$ là $e^u$.

### Câu 7

Một mạng nơ-ron có nhiều đầu vào và loss vô hướng. Vì sao reverse mode thường phù hợp để tính gradient theo tham số?

**Đáp án:** Vì một lượt truyền ngược từ loss có thể tính đạo hàm theo nhiều tham số, trong khi forward mode thường phải truyền ảnh hưởng riêng theo nhiều hướng đầu vào.

## 12. Tóm tắt kiến thức

- Hessian chứa đạo hàm bậc hai và mô tả độ cong cục bộ.
- Xấp xỉ tuyến tính là Taylor bậc một; Taylor bậc hai bổ sung thông tin Hessian.
- Tích ngoài tạo tensor bậc cao; co tensor đạo hàm với độ lệch tạo các hạng Taylor.
- Vi phân tự động dùng quy tắc dây chuyền qua đồ thị tính toán, chính xác đến sai số làm tròn máy.
- Lan truyền ngược là reverse mode, đặc biệt hữu ích khi loss vô hướng phụ thuộc nhiều tham số.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning; Multivariate Taylor Series; Automatic Differentiation.

## 14. Bài học tiếp theo

Tiếp tục với [Đạo hàm cho hàm không trơn và kiểm tra gradient](./05-dao-ham-cho-ham-khong-tron-va-kiem-tra-gradient.md) để biết cách xử lý các điểm không khả vi và kiểm tra phép tính gradient.
