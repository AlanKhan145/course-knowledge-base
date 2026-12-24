---
id: "toan-hoc-may--18"
title: "Đạo hàm một biến và quy tắc dây chuyền"
description: "Giải thích ý nghĩa đạo hàm, tính đạo hàm cơ bản và vận dụng quy tắc dây chuyền cùng đa thức Taylor để xấp xỉ hàm số."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["giai-tich", "dao-ham", "quy-tac-day-chuyen", "taylor"]
objectives:
  - "Giải thích thương sai phân và đạo hàm bằng độ dốc trung bình và độ dốc tiếp tuyến."
  - "Tính đạo hàm của lũy thừa và hợp hàm bằng quy tắc dây chuyền."
  - "Lập đa thức Taylor quanh một điểm và phân biệt xấp xỉ với biểu diễn chính xác."
  - "Liên hệ đạo hàm với việc điều chỉnh tham số trong học máy."
prerequisites:
  - "Ôn tập: Phân rã ma trận"
assessment: true
---

# Đạo hàm một biến và quy tắc dây chuyền

> [!SUMMARY] Tóm tắt nhanh
> Đạo hàm đo tốc độ thay đổi tức thời của một hàm, còn quy tắc dây chuyền giúp tính tốc độ thay đổi qua nhiều bước biến đổi. Hai ý này là nền tảng để hiểu gradient và cách mô hình học máy cập nhật tham số.

## 1. Tổng quan

Trong học máy, ta thường điều chỉnh tham số để mô hình dự đoán tốt hơn hoặc giảm sai số. Ví dụ, hồi quy tuyến tính điều chỉnh trọng số để khớp đường cong và tối đa hóa khả năng xảy ra dữ liệu; bộ mã hóa tự động điều chỉnh trọng số và độ lệch để giảm lỗi tái tạo; mô hình hỗn hợp Gaussian điều chỉnh vị trí và hình dạng các thành phần để tăng khả năng xảy ra. Những bài toán này dùng thông tin gradient để tối ưu. Đạo hàm cho biết nếu thay đổi một tham số rất nhỏ thì giá trị hàm mục tiêu đổi theo hướng nào và nhanh đến đâu. Bài này bắt đầu với hàm một biến để xây trực giác trước khi chuyển sang nhiều biến ở các bài tiếp theo. Ta cũng học cách dùng các đạo hàm tại một điểm để dựng đa thức Taylor, một cách xấp xỉ hàm gần điểm đó.

## 2. Mục tiêu học tập

- [ ] Giải thích thương sai phân và đạo hàm bằng độ dốc trung bình và độ dốc tiếp tuyến.
- [ ] Tính đạo hàm của lũy thừa và hợp hàm bằng quy tắc dây chuyền.
- [ ] Lập đa thức Taylor quanh một điểm và phân biệt xấp xỉ với biểu diễn chính xác.
- [ ] Liên hệ đạo hàm với việc điều chỉnh tham số trong học máy.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Phân rã ma trận](../03-phan-ra-ma-tran/06-on-tap-phan-ra-ma-tran.md). Bài này dùng ít kiến thức ma trận; trọng tâm là hàm số thực, lũy thừa và phép thế giá trị vào biểu thức.

Một **hàm số** (function) gán cho mỗi đầu vào đúng một giá trị đầu ra. Với đầu vào véc-tơ, ta có thể viết $f: \mathbb{R}^D\to\mathbb{R}$, $x\mapsto f(x)$; miền xác định là $\mathbb{R}^D$ và miền giá trị nằm trong $\mathbb{R}$. Chẳng hạn, $f(x)=x^2$ nhận một số thực và trả về bình phương của số đó. **Miền xác định** là tập đầu vào được phép; **miền giá trị** là tập các đầu ra hàm thực sự nhận được. Khi viết $f: \mathbb{R}\to\mathbb{R}$, ta nói đầu vào và đầu ra đều là số thực, dù tập giá trị thực tế có thể hẹp hơn.

## 4. Thử đoán trước

1. Nếu đồ thị tăng rất dốc tại một điểm, đạo hàm ở đó có dấu và độ lớn ra sao?
2. Với $f(x)=x^2$, độ dốc trung bình từ $x=1$ đến $x=1.1$ có bằng độ dốc tức thời tại $x=1$ không?
3. Nếu $f(x)=g(u(x))$, vì sao thay đổi $x$ có thể ảnh hưởng tới $f$ qua hai lớp biến đổi?

## 5. Kiến thức cốt lõi

### 5.1. Thương sai phân: độ dốc trung bình

Với $y=f(x)$ và một bước dịch đầu vào $h\ne 0$, **thương sai phân** (difference quotient) là

$$
\frac{f(x+h)-f(x)}{h}.
$$

Tử số là mức đổi của đầu ra, mẫu số là mức đổi của đầu vào. Do đó thương này là độ dốc của đường thẳng nối hai điểm trên đồ thị, gọi là cát tuyến. Nó cũng là tốc độ thay đổi trung bình trên khoảng từ $x$ tới $x+h$.

### 5.2. Đạo hàm: độ dốc tức thời

**Đạo hàm** (derivative) tại $x$ là giới hạn của thương sai phân khi bước dịch tiến về $0$:

$$
f'(x)=\frac{df}{dx}=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}.
$$

Khi giới hạn hai phía tồn tại, cát tuyến tiến tới tiếp tuyến của đồ thị tại điểm đó. Đạo hàm là độ dốc của tiếp tuyến và mô tả mức thay đổi tức thời. Đạo hàm dương nghĩa là hàm tăng cục bộ; âm nghĩa là hàm giảm cục bộ. Độ lớn cho biết mức thay đổi nhanh hay chậm theo đơn vị đầu vào.

> [!NOTE] Quy ước giới hạn
> Một số cách trình bày chỉ cho $h>0$ sẽ định nghĩa đạo hàm phải. Ở đây dùng đạo hàm thông thường, cần giới hạn hai phía $h\to 0$ với $h\ne 0$; tại điểm biên, đạo hàm một phía có thể được xét riêng.

### 5.3. Quy tắc dây chuyền

Nếu $f(x)=g(u(x))$ và các đạo hàm liên quan tồn tại, **quy tắc dây chuyền** (chain rule) cho biết

$$
f'(x)=g'(u(x))u'(x).
$$

Ta lấy tốc độ thay đổi của lớp ngoài tại đầu ra lớp trong, rồi nhân với tốc độ thay đổi của lớp trong theo $x$. Với $f(x)=(3x+1)^4$, lớp ngoài là lũy thừa bậc bốn và lớp trong là $3x+1$, nên $f'(x)=4(3x+1)^3\cdot 3$.

### 5.4. Đa thức Taylor quanh một điểm

**Đa thức Taylor** (Taylor polynomial) bậc $n$ của hàm $f$ quanh $x_0$ là

$$
T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k.
$$

Ở đây $f^{(k)}$ là đạo hàm bậc $k$, $f^{(0)}=f$, và $k!$ là giai thừa. Các đạo hàm tại $x_0$ quyết định các hệ số: giá trị hàm, độ dốc, độ cong và các hiệu chỉnh bậc cao. **Chuỗi Taylor** (Taylor series) là tổng vô hạn tương ứng, nếu biểu thức có nghĩa.

| Khái niệm | Dùng bao nhiêu đạo hàm | Vai trò |
|---|---:|---|
| Đa thức Taylor bậc $n$ | Từ bậc 0 đến $n$ | Xấp xỉ gần $x_0$ bằng một đa thức hữu hạn |
| Chuỗi Taylor | Mọi bậc $k\ge 0$ | Biểu diễn vô hạn; cần xét hội tụ và có bằng hàm ban đầu hay không |
| Chuỗi Maclaurin | Chuỗi Taylor tại $x_0=0$ | Trường hợp đặc biệt của chuỗi Taylor |

## 6. Giải thích chi tiết

**Giả sử…** một mô hình có tham số $x$ và sai số $f(x)$. Khi ta thử một thay đổi nhỏ $h$, tỉ số $[f(x+h)-f(x)]/h$ cho biết sai số thay đổi trung bình bao nhiêu trên mỗi đơn vị thay đổi tham số. Cho $h$ nhỏ dần, ta ước lượng tác động tức thời. Trong nhiều biến, khái niệm tương ứng trở thành đạo hàm riêng và gradient; gradient chỉ hướng tăng nhanh nhất của hàm. Vì muốn giảm sai số, thuật toán thường đi ngược hướng gradient. Các chi tiết đó sẽ được phát triển ở những bài sau.

Quy tắc dây chuyền rất quan trọng khi mô hình gồm nhiều phép biến đổi nối tiếp. Chẳng hạn một lớp tạo giá trị trung gian, lớp kế tiếp biến đổi giá trị đó, rồi hàm mất mát đo kết quả cuối. Tác động của tham số đầu tiên truyền qua từng lớp; đạo hàm toàn phần là tích các đạo hàm cục bộ. Đây là ý tưởng nền của lan truyền ngược trong mạng nơ-ron.

> [!TIP] Mẹo tính
> Đặt tên biến trung gian, ví dụ $u=3x+1$. Tính đạo hàm lớp ngoài theo $u$, sau đó nhân với $du/dx$. Cách viết này giúp không bỏ sót hệ số từ lớp trong.

Đa thức Taylor khớp với hàm tại điểm khai triển và dùng các đạo hàm để khớp hành vi quanh điểm đó. Bậc một là xấp xỉ tuyến tính: $f(x)\approx f(x_0)+f'(x_0)(x-x_0)$. Bậc cao hơn thêm thông tin về độ cong và biến thiên tiếp theo. Xấp xỉ thường tốt hơn khi $x$ gần $x_0$, nhưng không có bảo đảm sai số nhỏ ở xa nếu chưa biết thêm tính chất của hàm.

> [!WARNING] Xấp xỉ cục bộ
> Một hàm trơn có thể có chuỗi Taylor nhưng chuỗi đó không nhất thiết bằng hàm ở mọi nơi. Với hàm đa thức bậc không quá $n$, đa thức Taylor bậc $n$ cho biểu diễn chính xác; với hàm khác, thường chỉ là xấp xỉ.

Nếu $f$ có đạo hàm liên tục ở mọi bậc, ta viết $f\in C^\infty$. Điều đó cho phép lập chuỗi Taylor formal tại điểm, nhưng tự nó không đảm bảo chuỗi hội tụ về $f$ trên một vùng. Hàm được gọi là **giải tích** (analytic) tại vùng đang xét nếu nó bằng chuỗi Taylor của nó trong vùng đó. Phân biệt hai tính chất này tránh kết luận quá mức từ việc hàm có nhiều đạo hàm.

## 7. Ví dụ minh họa

**Giả sử…** ta muốn xấp xỉ $f(x)=x^4$ gần $x_0=1$ bằng đa thức Taylor bậc 4.

1. Tính các đạo hàm: $f'(x)=4x^3$, $f''(x)=12x^2$, $f^{(3)}(x)=24x$, $f^{(4)}(x)=24$; các đạo hàm bậc cao hơn bằng $0$.
2. Thay $x_0=1$: các giá trị lần lượt là $f(1)=1$, $f'(1)=4$, $f''(1)=12$, $f^{(3)}(1)=24$, $f^{(4)}(1)=24$.
3. Chia từng đạo hàm bậc $k$ cho $k!$: hệ số là $1,4,6,4,1$.
4. Thế vào công thức:

$$
T_4(x)=1+4(x-1)+6(x-1)^2+4(x-1)^3+(x-1)^4.
$$

Vì hàm ban đầu là đa thức bậc 4, đây không chỉ là xấp xỉ: khai triển và thu gọn cho đúng $x^4$. Các đạo hàm bậc 5 trở lên bằng không nên không còn số hạng nào cần thêm.

## 8. Thực hành

Cho $f(x)=(2x-1)^3$. Hãy tìm đạo hàm bằng quy tắc dây chuyền, rồi lập đa thức Taylor bậc 1 quanh $x_0=1$.

- [ ] Xác định lớp trong và lớp ngoài.
- [ ] Tính $f'(x)$, có xét đạo hàm của lớp trong.
- [ ] Tính $f(1)$ và $f'(1)$.
- [ ] Viết $T_1(x)$ và nêu đây là xấp xỉ hay biểu diễn chính xác quanh điểm khai triển.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đặt $u=2x-1$, khi đó $f=u^3$. Theo quy tắc dây chuyền, $f'(x)=3(2x-1)^2\cdot 2=6(2x-1)^2$. Tại $x=1$, $f(1)=1$ và $f'(1)=6$, nên $T_1(x)=1+6(x-1)$. Đây là xấp xỉ tuyến tính gần $1$, không phải biểu diễn chính xác của hàm bậc ba trên cả vùng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm độ dốc trung bình với độ dốc tức thời** — thương sai phân dùng hai điểm; đạo hàm là giới hạn khi khoảng cách giữa hai điểm tiến về không.
- **Nhầm đạo hàm lớp ngoài với đạo hàm toàn phần** — khi biểu thức là hàm hợp, còn phải nhân đạo hàm lớp trong.
- **Nhầm đa thức Taylor với hàm gốc** — chúng thường chỉ gần nhau quanh điểm khai triển; chỉ một số trường hợp, như đa thức đủ bậc, mới bằng nhau chính xác.
- **Nhầm có mọi đạo hàm với giải tích** — trơn vô hạn không tự đảm bảo chuỗi Taylor hội tụ về hàm.

## 10. Giải thích bằng lời của bạn

1. Hãy diễn đạt thương sai phân như một phép đo trên đồ thị.
2. Hãy mô tả bằng lời vì sao quy tắc dây chuyền cần nhân hai đạo hàm.
3. Hãy giải thích vai trò của $x_0$ trong đa thức Taylor.
4. Hãy nêu một giới hạn của việc dùng xấp xỉ Taylor.

## 11. Câu hỏi ôn tập

### Câu 1

Thương sai phân của $f$ tại $x$ với bước $h\ne 0$ là biểu thức nào?

A. $\frac{f(x+h)-f(x)}{h}$  
B. $\frac{f(x)-f(h)}{x}$  
C. $f'(x+h)-f'(x)$  
D. $h[f(x+h)-f(x)]$  

**Đáp án:** A. **Giải thích:** Thương sai phân chia mức đổi đầu ra cho mức đổi đầu vào; các biểu thức còn lại không biểu diễn độ dốc cát tuyến.

### Câu 2

Nếu $f(x)=g(u(x))$ và các đạo hàm tồn tại, công thức đạo hàm đúng là gì?

A. $f'(x)=g'(x)+u'(x)$  
B. $f'(x)=g'(u(x))u'(x)$  
C. $f'(x)=g(u'(x))$  
D. $f'(x)=g'(u(x))/u'(x)$  

**Đáp án:** B. **Giải thích:** Quy tắc dây chuyền nhân đạo hàm của lớp ngoài tại đầu ra lớp trong với đạo hàm lớp trong.

### Câu 3

Đa thức Maclaurin là trường hợp nào của đa thức Taylor?

A. Khai triển tại $x_0=1$  
B. Chỉ giữ số hạng bậc một  
C. Khai triển tại $x_0=0$  
D. Chỉ dùng đạo hàm bậc cao nhất  

**Đáp án:** C. **Giải thích:** Maclaurin là chuỗi Taylor với điểm khai triển bằng không.

### Câu 4

Với $f(x)=(x^2+1)^3$, hãy chọn tất cả biểu thức là đạo hàm đúng (chọn nhiều).

A. $6x(x^2+1)^2$  
B. $3(x^2+1)^2$  
C. $3(x^2+1)^2\cdot 2x$  
D. $3x(x^2+1)^2$  

**Đáp án:** A, C. **Giải thích:** Lấy đạo hàm lớp ngoài được $3(x^2+1)^2$, rồi nhân đạo hàm lớp trong $2x$, cho $6x(x^2+1)^2$. A là dạng đã rút gọn, C là cùng biểu thức trước khi nhân hệ số; B và D thiếu hệ số cần thiết.

### Câu 5

Đúng hay sai: Nếu một hàm có đạo hàm liên tục ở mọi bậc thì chuỗi Taylor của nó chắc chắn bằng hàm trên toàn trục số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có đạo hàm mọi bậc không đảm bảo chuỗi Taylor hội tụ về hàm trên toàn miền; cần thêm điều kiện giải tích và vùng hội tụ phù hợp.

### Câu 6

Với $f(x)=x^3$, đa thức Taylor bậc 1 quanh $x_0=2$ là gì?

A. $8+12(x-2)$  
B. $8+6(x-2)$  
C. $2+12(x-2)$  
D. $8+4(x-2)$  

**Đáp án:** A. **Giải thích:** $f(2)=8$ và $f'(x)=3x^2$ nên $f'(2)=12$; đa thức bậc một là giá trị tại điểm cộng độ dốc nhân độ lệch.

### Câu 7

Trong học máy, vì sao đạo hàm của hàm mục tiêu theo tham số hữu ích?

**Đáp án:** Đạo hàm cho biết hàm mục tiêu thay đổi thế nào khi tham số thay đổi nhỏ. Thuật toán có thể dùng thông tin đó để chọn hướng cập nhật nhằm giảm sai số.

## 12. Tóm tắt kiến thức

- Thương sai phân đo độ dốc trung bình giữa hai điểm trên đồ thị.
- Đạo hàm là giới hạn của thương sai phân và biểu thị độ dốc tiếp tuyến tại một điểm.
- Quy tắc dây chuyền truyền tác động qua các lớp hàm bằng cách nhân các đạo hàm.
- Đa thức Taylor ghép giá trị các đạo hàm tại điểm khai triển để xấp xỉ hàm gần điểm đó.
- Chuỗi Maclaurin khai triển tại không; hàm trơn vô hạn chưa chắc bằng chuỗi Taylor của nó.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning — Vector Calculus.
- Đạo hàm, quy tắc dây chuyền và chuỗi Taylor.

## 14. Bài học tiếp theo

Tiếp tục với [Đạo hàm riêng, gradient và hàm véc-tơ](./02-dao-ham-rieng-gradient-va-ham-vec-to.md) để mở rộng ý tưởng đạo hàm từ một biến sang nhiều biến.
