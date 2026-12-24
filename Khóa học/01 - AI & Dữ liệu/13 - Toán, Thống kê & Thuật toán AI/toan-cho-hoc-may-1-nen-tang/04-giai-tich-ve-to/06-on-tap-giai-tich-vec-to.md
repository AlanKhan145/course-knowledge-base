---
id: "toan-hoc-may--23"
title: "Ôn tập: Giải tích véc-tơ"
description: "Hệ thống hóa đạo hàm, gradient, Jacobian, Hessian và lan truyền ngược để phân tích, tính và kiểm tra đạo hàm trong mô hình học máy."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "giai-tich-vec-to", "gradient", "dao-ham"]
objectives:
  - "Giải thích ý nghĩa của đạo hàm, gradient, Jacobian và Hessian."
  - "So sánh vi phân hữu hạn, đạo hàm giải tích và tự động vi phân."
  - "Vận dụng quy tắc dây chuyền để tính đạo hàm của hàm hợp và hàm mất mát."
  - "Kiểm tra kích thước và tính hợp lý của một gradient."
prerequisites:
  - "Đạo hàm cho hàm không trơn và kiểm tra gradient"
assessment: true
---

# Ôn tập: Giải tích véc-tơ

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các quy tắc đạo hàm với cách đạo hàm được biểu diễn và tính trong mô hình học máy. Nắm chắc chiều kích thước, quy tắc dây chuyền và cách kiểm tra gradient giúp phát hiện lỗi trước khi chúng làm sai bước học.

## 1. Tổng quan

Module này bắt đầu từ đạo hàm một biến và quy tắc dây chuyền, rồi mở rộng sang hàm nhiều biến, hàm véc-tơ, ma trận đạo hàm và các đạo hàm bậc cao. Các ý tưởng đó xuất hiện khi ta điều chỉnh tham số để mô hình khớp dữ liệu: đạo hàm cho biết hàm thay đổi thế nào khi đầu vào hoặc tham số thay đổi.

Với hàm vô hướng, gradient gom các đạo hàm riêng. Với hàm véc-tơ, Jacobian gom đạo hàm của từng đầu ra theo từng đầu vào. Hessian mô tả độ cong cục bộ. Trong mạng nhiều tầng, quy tắc dây chuyền được áp dụng lặp lại để truyền gradient từ hàm mất mát về các tham số. Bài ôn này tập trung vào cách chọn đúng công cụ, theo dõi kích thước và nhận biết giới hạn của xấp xỉ.

## 2. Mục tiêu học tập

- [ ] Giải thích ý nghĩa của thương sai phân và đạo hàm.
- [ ] Phân biệt gradient, Jacobian và Hessian qua kiểu hàm và kích thước.
- [ ] Tính đạo hàm bằng quy tắc dây chuyền và diễn giải lan truyền ngược.
- [ ] Dùng xấp xỉ sai phân hữu hạn để kiểm tra một gradient giải tích.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Đạo hàm một biến và quy tắc dây chuyền](./01-dao-ham-mot-bien-va-quy-tac-day-chuyen.md), [Đạo hàm riêng, gradient và hàm véc-tơ](./02-dao-ham-rieng-gradient-va-ham-vec-to.md), và [Đạo hàm ma trận, Jacobian và các đồng nhất thức tính toán](./03-dao-ham-ma-tran-jacobian-va-cac-dong-nhat-thuc-tinh.md). Hai bài cuối giúp kết nối đạo hàm bậc cao, xấp xỉ Taylor, lan truyền ngược và kiểm tra gradient: [Vi phân bậc cao, xấp xỉ tuyến tính, Taylor và lan truyền ngược](./04-vi-phan-bac-cao-xap-xi-tuyen-tinh-taylor-va-lan.md) và [Đạo hàm cho hàm không trơn và kiểm tra gradient](./05-dao-ham-cho-ham-khong-tron-va-kiem-tra-gradient.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Thương sai phân"] --> B["Đạo hàm một biến"]
B --> C["Quy tắc dây chuyền"]
C --> D["Đạo hàm riêng và gradient"]
D --> E["Jacobian của hàm véc-tơ"]
E --> F["Đạo hàm ma trận"]
D --> G["Hessian và Taylor"]
C --> H["Tự động vi phân"]
H --> I["Lan truyền ngược"]
D --> J["Kiểm tra gradient"]
```

Thương sai phân so sánh hai điểm gần nhau; lấy giới hạn khi khoảng cách tiến về không cho đạo hàm tại điểm đang xét. Với nhiều biến, ta lần lượt thay đổi từng tọa độ để có đạo hàm riêng. Gom các đạo hàm theo quy ước hàng và cột đã chọn cho ta gradient hoặc Jacobian. Đạo hàm bậc hai tạo thành Hessian và hỗ trợ xấp xỉ độ cong. Quy tắc dây chuyền là mạch nối chung: nó giúp tính đạo hàm của hàm hợp, tạo nên tự động vi phân và lan truyền ngược.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **function** (hàm số) | Quy tắc gán cho mỗi đầu vào trong miền xác định đúng một giá trị đầu ra. | $f(x)=x^2$ gán mỗi số thực $x$ với $x^2$. |
| **domain** (miền xác định) | Tập các đầu vào được phép đưa vào hàm. | Với $f(x)=sqrt{x}$ trên số thực, miền là $x\geq 0$. |
| **codomain** (đối miền) | Tập đích mà hàm được khai báo nhận giá trị. Ảnh thực tế có thể chỉ là một phần của đối miền. | $f:\mathbb{R}\to\mathbb{R}$ có đối miền là $\mathbb{R}$. |
| **difference quotient** (thương sai phân) | Tỉ số $(f(x+h)-f(x))/h$, là độ dốc dây cung qua hai điểm của đồ thị. | Với $f(x)=x^2$, thương sai phân là $2x+h$. |
| **derivative** (đạo hàm) | Giới hạn của thương sai phân khi độ dịch chuyển tiến về không, nếu giới hạn tồn tại; cho độ dốc tiếp tuyến và mức thay đổi tức thời. | Đạo hàm của $x^2$ tại $x$ là $2x$. |
| **Taylor polynomial** (đa thức Taylor) | Đa thức tạo từ các đạo hàm tại một điểm, dùng để xấp xỉ hàm gần điểm đó. | Gần $x_0$, xấp xỉ bậc nhất là $f(x_0)+f'(x_0)(x-x_0)$. |
| **Taylor series** (chuỗi Taylor) | Chuỗi lũy thừa có hệ số lấy từ các đạo hàm tại điểm khai triển. | Khai triển tại $0$ được gọi là chuỗi Maclaurin. |
| **Maclaurin series** (chuỗi Maclaurin) | Trường hợp riêng của chuỗi Taylor với tâm khai triển bằng $0$. | Chuỗi của hàm trơn có các hệ số là đạo hàm tại $0$ chia cho giai thừa tương ứng. |
| **analytic function** (hàm giải tích) | Hàm bằng chuỗi Taylor của nó trong lân cận đang xét. Có vô hạn đạo hàm liên tục chưa tự động bảo đảm tính chất này. | Một hàm bằng khai triển Taylor của nó trên lân cận là giải tích tại đó. |
| **partial derivative** (đạo hàm riêng) | Đạo hàm theo một biến khi giữ cố định các biến còn lại. | Với $f(x,y)=x^2y$, $\partial f/\partial x=2xy$. |
| **gradient** (gradient) | Với hàm vô hướng nhiều biến, véc-tơ hàng các đạo hàm riêng theo quy ước tử số. Gradient chỉ hướng tăng nhanh nhất theo hình học Euclid. | Nếu $f(x,y)=x^2+y$, gradient là $[2x,1]$. |
| **Jacobian** (ma trận Jacobian) | Ma trận gồm đạo hàm bậc nhất của hàm véc-tơ; hàng ứng với đầu ra, cột ứng với đầu vào trong quy ước tử số. | Với $f(x)=Ax$, Jacobian theo $x$ là $A$. |
| **numerator layout** (quy ước tử số) | Quy ước sắp đạo hàm của hàm $\mathbb{R}^n\to\mathbb{R}^m$ thành ma trận $m\times n$. | Hàm hai đầu vào, ba đầu ra có Jacobian kích thước $3\times2$. |
| **denominator layout** (quy ước mẫu số) | Quy ước sắp đạo hàm theo chiều ngược lại, là chuyển vị của quy ước tử số. | Cùng ánh xạ trên cho ma trận $2\times3$. |
| **Jacobian determinant** (định thức Jacobian) | Định thức Jacobian vuông cho hệ số co giãn diện tích hoặc thể tích cục bộ theo trị tuyệt đối. | Nếu trị tuyệt đối bằng $3$, diện tích nhỏ được nhân cục bộ ba lần. |
| **tensor** (tensor) | Mảng nhiều chiều tổng quát hóa véc-tơ và ma trận, dùng để lưu các đạo hàm có nhiều chỉ số. | Đạo hàm ma trận $m\times n$ theo ma trận $p\times q$ có thể xếp thành tensor bốn chiều. |
| **Hessian** (ma trận Hessian) | Ma trận các đạo hàm riêng bậc hai của hàm vô hướng; mô tả độ cong cục bộ. Với hàm véc-tơ, mỗi đầu ra có Hessian, tạo tensor. | Với hai biến, Hessian có kích thước $2\times2$. |
| **multivariate Taylor series** (chuỗi Taylor nhiều biến) | Biểu diễn hoặc xấp xỉ hàm nhiều biến quanh một điểm bằng các đạo hàm bậc cao và lũy thừa tensor của độ lệch. | Hạng bậc hai chứa dạng toàn phương $\delta^\top H\delta$. |
| **backpropagation** (lan truyền ngược) | Cách áp dụng quy tắc dây chuyền từ đầu ra về các tầng trước để tính gradient hàm mất mát theo tham số. | Gradient ở tầng cuối được truyền ngược qua các Jacobian từng tầng. |
| **automatic differentiation** (tự động vi phân) | Tính đạo hàm bằng cách áp dụng quy tắc dây chuyền trên các phép toán cơ bản trong đồ thị tính toán, chính xác đến sai số máy. | Đồ thị gồm phép cộng, nhân và hàm mũ có thể truyền các đạo hàm cục bộ. |
| **forward mode** (chế độ xuôi) | Truyền đạo hàm cùng chiều dữ liệu từ đầu vào đến đầu ra. | Hữu ích khi số hướng đầu vào cần xét ít. |
| **reverse mode** (chế độ ngược) | Truyền đạo hàm từ đầu ra ngược về đầu vào; là cơ sở của lan truyền ngược. | Thường hiệu quả khi đầu vào có nhiều chiều và đầu ra là một hàm mất mát vô hướng. |
| **least-squares loss** (hàm mất mát bình phương) | Hàm mất mát lấy bình phương chuẩn Euclid của phần dư giữa quan sát và dự đoán. | $L(\theta)=\|y-\Phi\theta\|_2^2$. |

## 6. Ví dụ minh họa

**Ví dụ minh họa 1: đạo hàm qua hai tầng.** Giả sử $h(t)=(u(t))^2+3u(t)$ với $u(t)=2t+1$. Đặt hàm ngoài $g(u)=u^2+3u$. Khi đó $g'(u)=2u+3$ và $u'(t)=2$, nên $h'(t)=(2u+3)2=4(2t+1)+6$. Không được chỉ lấy đạo hàm của hàm ngoài mà quên nhân đạo hàm của tầng trong. Cũng không thay $u$ bằng $t$: biến trung gian phải được thế bằng biểu thức của nó sau khi áp dụng quy tắc dây chuyền.

**Ví dụ minh họa 2: chiều Jacobian.** Giả sử $f:\mathbb{R}^2\to\mathbb{R}^3$ và $f(x_1,x_2)=[x_1+x_2, x_1x_2, x_2^2]^\top$. Theo quy ước tử số, mỗi hàng là một đầu ra, mỗi cột là một đầu vào:
$$J_f(x)=\begin{bmatrix}1&1\\x_2&x_1\\0&2x_2\end{bmatrix}.$$
Kích thước phải là $3\times2$. Ma trận $2\times3$ là chuyển vị theo quy ước mẫu số, không phải Jacobian theo quy ước đang dùng. Nếu sau đó ánh xạ này được đưa vào một hàm vô hướng, nhân kích thước theo đúng thứ tự trong quy tắc dây chuyền sẽ giúp tránh lỗi.

**Ví dụ minh họa 3: kiểm tra gradient.** Với $f(x,y)=x^2+xy$, gradient giải tích là $[2x+y,x]$. Tại $(1,2)$, gradient là $[4,1]$. Xấp xỉ sai phân trung tâm cho tọa độ đầu là $[f(1+h,2)-f(1-h,2)]/(2h)$; với hàm này biểu thức rút gọn đúng thành $4$. Tọa độ hai được kiểm tra tương tự. Trong tính toán máy, chọn $h$ đủ nhỏ nhưng không quá nhỏ để sai số làm tròn lấn át; so sánh sai số tương đối thay vì chỉ nhìn từng giá trị riêng lẻ.

## 7. Những lỗi thường gặp

- **Thương sai phân và đạo hàm:** thương sai phân dùng một khoảng dịch chuyển hữu hạn; đạo hàm là giới hạn khi khoảng đó tiến về không.
- **Đạo hàm riêng và gradient:** đạo hàm riêng là một thành phần; gradient gom mọi thành phần theo thứ tự biến đã thống nhất.
- **Gradient và Jacobian:** gradient thường chỉ đạo hàm của hàm vô hướng; Jacobian là khái niệm tổng quát cho hàm nhiều đầu ra. Theo quy ước tử số, hàm $\mathbb{R}^n\to\mathbb{R}$ có Jacobian hàng $1\times n$.
- **Jacobian và Hessian:** Jacobian chứa đạo hàm bậc nhất; Hessian của hàm vô hướng chứa đạo hàm bậc hai và có kích thước $n\times n$.
- **Đạo hàm giải tích và sai phân hữu hạn:** sai phân hữu hạn là phép kiểm tra số gần đúng, không phải quy trình tự động vi phân.
- **Tự động vi phân và vi phân ký hiệu:** tự động vi phân đi theo các phép tính trung gian; vi phân ký hiệu biến đổi biểu thức đại số. Nó cũng khác xấp xỉ sai phân hữu hạn.
- **Chiều thuận và chiều ngược:** cả hai dùng quy tắc dây chuyền, nhưng thứ tự truyền đạo hàm khác nhau. Với một đầu ra vô hướng và rất nhiều đầu vào, chế độ ngược thường phù hợp.
- **Xấp xỉ tuyến tính và hàm toàn cục:** tuyến tính hóa thường tốt gần điểm khai triển; đi xa hơn thì sai số có thể tăng.
- **Đạo hàm bậc hai hỗn hợp:** thứ tự lấy đạo hàm chỉ đổi được khi có đủ điều kiện trơn, chẳng hạn đạo hàm bậc hai liên tục quanh điểm.
- **Tích ma trận trong quy tắc dây chuyền:** không được đổi thứ tự tùy ý; hãy kiểm tra kích thước từng thừa số.

## 8. Câu hỏi ôn tập

### Câu 1

Với hàm $f:\mathbb{R}^n\to\mathbb{R}^m$ theo quy ước tử số, kích thước Jacobian là gì?

A. $n\times m$, vì biến đầu vào luôn đặt thành hàng  
B. $m\times n$, hàng ứng với đầu ra và cột ứng với đầu vào  
C. $m\times m$, vì chỉ có $m$ đầu ra  
D. $n\times n$, vì đạo hàm luôn vuông  

**Đáp án:** B. **Giải thích:** Mỗi đầu ra có đạo hàm theo từng đầu vào, nên có $m$ hàng và $n$ cột; các kích thước còn lại không biểu diễn đầy đủ các cặp đầu ra–đầu vào.

### Câu 2

Với $f(x,y)=x^2y+3y$, đạo hàm riêng $\partial f/\partial y$ bằng gì?

A. $2xy+3$  
B. $x^2+3x$  
C. $x^2+3$  
D. $2xy$  

**Đáp án:** C. **Giải thích:** Khi lấy theo $y$, giữ $x$ cố định; đạo hàm của $x^2y$ là $x^2$, còn của $3y$ là $3$.

### Câu 3

Một mô hình có đầu vào nhiều chiều nhưng hàm mất mát cuối cùng là một số. Chế độ tự động vi phân nào thường tính gradient theo tham số hiệu quả hơn?

A. Chế độ ngược, truyền đạo hàm từ hàm mất mát về tham số  
B. Chế độ xuôi, truyền một hướng đạo hàm riêng biệt qua mọi đầu ra  
C. Sai phân hữu hạn, vì luôn cần đúng một lần đánh giá hàm  
D. Khai triển Taylor vô hạn, vì không cần biết đồ thị tính toán  

**Đáp án:** A. **Giải thích:** Với một đầu ra vô hướng và nhiều đầu vào, chế độ ngược gom gradient về nhiều tham số trong một lượt lan truyền ngược; các lựa chọn kia không nêu đúng ưu thế này.

### Câu 4

Đúng hay sai: Jacobian của hàm véc-tơ $f:\mathbb{R}^n\to\mathbb{R}^m$ theo quy ước tử số có phần tử hàng $i$, cột $j$ bằng $\partial f_i/\partial x_j$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây chính là cách sắp các đạo hàm thành ma trận $m\times n$ theo quy ước tử số.

### Câu 5

Đạo hàm của $q(t)=(3t-2)^4$ là biểu thức nào?

A. $4(3t-2)^3$  
B. $12(3t-2)^4$  
C. $3(3t-2)^3$  
D. $12(3t-2)^3$  

**Đáp án:** D. **Giải thích:** Đạo hàm tầng ngoài là $4(3t-2)^3$, nhân đạo hàm tầng trong là $3$; các phương án khác thiếu hoặc đặt sai thừa số.

### Câu 6

Một đầu ra véc-tơ có ba thành phần phụ thuộc vào hai đầu vào. Jacobian có hình dạng nào?

A. Ma trận $3\times2$  
B. Ma trận $2\times3$ theo quy ước tử số  
C. Tensor bậc ba kích thước $3\times2\times2$  
D. Ma trận $3\times3$  

**Đáp án:** A. **Giải thích:** Jacobian bậc nhất có một hàng cho mỗi đầu ra và một cột cho mỗi đầu vào; đây chưa phải đạo hàm bậc hai.

### Câu 7

Đúng hay sai: Nếu một hàm có vô hạn đạo hàm liên tục thì hàm đó nhất thiết bằng chuỗi Taylor của nó quanh mọi điểm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có vô hạn đạo hàm liên tục không tự bảo đảm hàm trùng với chuỗi Taylor; tính giải tích đòi hỏi sự trùng khớp đó trong lân cận đang xét.

### Câu 8

Với hàm vô hướng trơn $f:\mathbb{R}^n\to\mathbb{R}$, ma trận Hessian có kích thước nào?

A. $1\times n$  
B. $n\times1$  
C. $n\times n$  
D. $n\times n\times n$  

**Đáp án:** C. **Giải thích:** Hessian ghi đạo hàm bậc hai theo từng cặp biến, nên có một hàng và một cột cho mỗi biến.

### Câu 9

Hai đạo hàm riêng bậc hai hỗn hợp của một hàm bằng nhau trong trường hợp nào dưới đây?

A. Luôn luôn, kể cả tại điểm hàm không trơn  
B. Khi hàm là tuyến tính theo từng biến  
C. Khi các biến đầu vào độc lập thống kê  
D. Khi hàm đủ trơn quanh điểm, chẳng hạn đạo hàm bậc hai liên tục  

**Đáp án:** D. **Giải thích:** Điều kiện trơn phù hợp cho phép đổi thứ tự vi phân hỗn hợp; tính tuyến tính riêng hay độc lập thống kê không phải điều kiện cần nêu ở đây.

### Câu 10

Chọn các phát biểu đúng về kiểm tra gradient bằng sai phân hữu hạn (chọn nhiều).

A. Có thể so sánh gradient giải tích với thương sai phân tại bước dịch chuyển nhỏ  
B. Sai phân hữu hạn luôn bằng chính xác đạo hàm trong số học máy  
C. Sai số nhỏ là bằng chứng hữu ích rằng cài đặt gradient có thể đúng  
D. Phương pháp này không cần đánh giá hàm tại các điểm lân cận  

**Đáp án:** A, C. **Giải thích:** Sai phân hữu hạn xấp xỉ đạo hàm bằng giá trị hàm lân cận và giúp kiểm tra cài đặt; nó không chính xác tuyệt đối trong số học máy và cần các lần đánh giá hàm.

### Câu 11

Một hàm véc-tơ $f:\mathbb{R}^n\to\mathbb{R}^m$ được tạo từ các hàm thành phần $f_i$. Phát biểu nào đúng?

A. Chỉ hàm thành phần cuối cùng cần được vi phân  
B. Có thể tính đạo hàm từng thành phần rồi xếp thành các hàng Jacobian  
C. Mỗi đạo hàm riêng theo đầu vào luôn là một số vô hướng  
D. Jacobian không phụ thuộc vào thứ tự đầu vào  

**Đáp án:** B. **Giải thích:** Mỗi $f_i$ là hàm vô hướng nên có một hàng đạo hàm theo mọi biến; đạo hàm của cả véc-tơ theo một biến là véc-tơ, không nhất thiết là số.

### Câu 12

Một hàm mất mát là $L(\theta)=\|y-\Phi\theta\|_2^2$. Phần dư là gì?

A. $e(\theta)=y+\Phi\theta$  
B. $e(\theta)=\Phi y-\theta$  
C. $e(\theta)=y-\Phi\theta$  
D. $e(\theta)=\theta-y$  

**Đáp án:** C. **Giải thích:** Phần dư là quan sát trừ dự đoán; các biểu thức kia thay đổi dấu hoặc không khớp kích thước tổng quát.

### Câu 13

Đúng hay sai: Trong lan truyền ngược, gradient hàm mất mát được truyền từ đầu ra qua các tầng trước bằng quy tắc dây chuyền.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lan truyền ngược tái sử dụng các đạo hàm cục bộ để đưa gradient từ tầng sau về tham số và đầu vào của tầng trước.

### Câu 14

Giả sử một hàm số được xấp xỉ quanh điểm $x_0$ bằng giá trị tại điểm đó cộng gradient tại điểm đó nhân độ lệch. Xấp xỉ này thường đáng tin nhất ở đâu?

A. Ở mọi điểm, không phụ thuộc khoảng cách tới $x_0$  
B. Chỉ tại các điểm mà hàm có giá trị bằng không  
C. Ở xa $x_0$ vì đạo hàm bậc nhất tích lũy lớn hơn  
D. Gần $x_0$, và thường kém chính xác hơn khi đi xa  

**Đáp án:** D. **Giải thích:** Tuyến tính hóa mô tả biến thiên cục bộ; đi xa điểm khai triển, các thành phần bậc cao có thể trở nên đáng kể.

### Câu 15

Nêu một khác biệt chính giữa tự động vi phân và sai phân hữu hạn.

**Đáp án:** Tự động vi phân áp dụng quy tắc dây chuyền qua các phép toán trong đồ thị tính toán để tính đạo hàm đến độ chính xác máy; sai phân hữu hạn ước lượng đạo hàm từ các giá trị hàm tại những điểm lân cận.

## 9. Tóm tắt kiến thức

- Thương sai phân là độ dốc dây cung; đạo hàm là giới hạn của nó khi bước dịch chuyển tiến về không.
- Đạo hàm riêng thay đổi một tọa độ; gradient gom đạo hàm của hàm vô hướng.
- Jacobian là ma trận đạo hàm của hàm véc-tơ; hãy xác định quy ước và kiểm tra chiều trước khi nhân.
- Hessian chứa đạo hàm bậc hai; nó mô tả độ cong và xuất hiện trong xấp xỉ Taylor nhiều biến.
- Quy tắc dây chuyền là cơ sở để tính đạo hàm hàm hợp, tự động vi phân và lan truyền ngược.
- Sai phân hữu hạn là phép kiểm tra số cho gradient giải tích; sai số nhỏ ủng hộ nhưng không chứng minh tuyệt đối rằng cài đặt đúng.
- Xấp xỉ Taylor bậc thấp thường hữu ích gần điểm khai triển; các hạng bậc cao mô tả thêm biến thiên và độ cong.

## 10. Bài học tiếp theo

Tiếp tục với [Không gian xác suất, biến cố và biến ngẫu nhiên](../05-xac-suat-va-phan-phoi/01-khong-gian-xac-suat-bien-co-va-bien-ngau-nhien.md) để chuyển từ mô tả biến đổi liên tục sang mô hình hóa bất định bằng xác suất.
