---
id: "toan-hoc-may--19"
title: "Đạo hàm riêng, gradient và hàm véc-tơ"
description: "Tính đạo hàm riêng và gradient, áp dụng quy tắc dây chuyền nhiều biến, lập Jacobian và giải thích tác động cục bộ của phép biến đổi."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["giai-tich-vec-to", "dao-ham-rieng", "gradient", "jacobian"]
objectives:
  - "Giải thích đạo hàm riêng và cách sắp xếp gradient theo quy ước véc-tơ hàng."
  - "Tính đạo hàm riêng và vận dụng quy tắc dây chuyền cho hàm nhiều biến."
  - "Lập Jacobian của hàm véc-tơ và kiểm tra kích thước của nó."
  - "Giải thích định thức Jacobian như hệ số co giãn diện tích trong phép biến đổi vuông chiều."
prerequisites:
  - "Đạo hàm một biến và quy tắc dây chuyền"
assessment: true
---

# Đạo hàm riêng, gradient và hàm véc-tơ
> [!SUMMARY] Tóm tắt nhanh
> Bài này mở rộng đạo hàm từ một đầu vào sang nhiều biến và nhiều đầu ra. Gradient cho biết mức thay đổi của một đại lượng vô hướng, còn Jacobian ghi lại cách toàn bộ đầu ra biến thiên theo đầu vào.

## 1. Tổng quan
Trong học máy, một hàm thường nhận nhiều đặc trưng đầu vào, chẳng hạn hai giá trị mô tả một điểm, rồi trả về một điểm số hoặc nhiều giá trị dự đoán. Để hiểu đầu vào nào làm kết quả đổi và đổi ra sao, ta cần đạo hàm riêng và quy tắc dây chuyền nhiều biến. Gradient là trường hợp đầu ra vô hướng; Jacobian tổng quát hóa ý tưởng đó cho đầu ra véc-tơ. Bài này nối đạo hàm một biến với cách tính đạo hàm ma trận ở bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích đạo hàm riêng và cách sắp xếp gradient theo quy ước véc-tơ hàng.
- [ ] Tính đạo hàm riêng và vận dụng quy tắc dây chuyền cho hàm nhiều biến.
- [ ] Lập Jacobian của hàm véc-tơ và kiểm tra kích thước của nó.
- [ ] Giải thích định thức Jacobian như hệ số co giãn diện tích trong phép biến đổi vuông chiều.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Đạo hàm một biến và quy tắc dây chuyền](./01-dao-ham-mot-bien-va-quy-tac-day-chuyen.md). Nhớ rằng đạo hàm đo tốc độ thay đổi cục bộ và quy tắc dây chuyền áp dụng khi hàm được ghép từ nhiều bước. Với hàm nhiều biến, khi lấy đạo hàm theo một biến, ta tạm giữ các biến còn lại cố định.

## 4. Thử đoán trước
1. Nếu một hàm phụ thuộc vào $x$ và $y$, đạo hàm theo $x$ có cần tính đến việc $y$ thay đổi không?
2. Hàm nhận hai số và trả về ba số có Jacobian kích thước nào?
3. Nếu một phép biến đổi phẳng làm diện tích tăng gấp ba, trị tuyệt đối định thức của ma trận biến đổi là bao nhiêu?

## 5. Kiến thức cốt lõi

### 5.1. Đạo hàm riêng
Với hàm vô hướng $f: \mathbb{R}^n\to\mathbb{R}$, đạo hàm riêng theo $x_i$ được định nghĩa bằng giới hạn sai phân khi chỉ thay đổi tọa độ thứ $i$:

$$\frac{\partial f}{\partial x_i}(x)=\lim_{h\to 0}\frac{f(x_1,\ldots,x_i+h,\ldots,x_n)-f(x)}{h}.$$

Nói đơn giản, ta “đóng băng” các tọa độ khác và đo độ dốc theo một trục. Mỗi đạo hàm riêng là một đạo hàm một biến nên các quy tắc tổng, tích, thương và dây chuyền quen thuộc vẫn dùng được.

### 5.2. Gradient và quy ước hàng
**Gradient** (véc-tơ độ dốc) gom các đạo hàm riêng của hàm vô hướng. Trong bài này, gradient được viết thành véc-tơ hàng:

$$\nabla_x f=\frac{df}{dx}=\begin{bmatrix}\frac{\partial f}{\partial x_1}&\cdots&\frac{\partial f}{\partial x_n}\end{bmatrix}\in\mathbb{R}^{1\times n}.$$

Một số tài liệu viết gradient thành véc-tơ cột. Cả hai quy ước đều có thể dùng, miễn nhất quán; ở đây cách viết hàng giúp quy tắc dây chuyền khớp trực tiếp với phép nhân ma trận.

### 5.3. Quy tắc đạo hàm và dây chuyền
Quy tắc tổng và tích vẫn có dạng quen thuộc: $\partial(f+g)/\partial x=\partial f/\partial x+\partial g/\partial x$ và $\partial(fg)/\partial x=(\partial f/\partial x)g+f(\partial g/\partial x)$. Với hàm hợp $g(f(x))$, ta có $\partial(g\circ f)/\partial x=(\partial g/\partial f)(\partial f/\partial x)$. Thứ tự quan trọng vì phép nhân ma trận nói chung không giao hoán.

Nếu $f=f(x_1,x_2)$, còn $x_1,x_2$ cùng phụ thuộc $t$, thì
$$\frac{df}{dt}=\frac{\partial f}{\partial x_1}\frac{dx_1}{dt}+\frac{\partial f}{\partial x_2}\frac{dx_2}{dt}.$$
Nếu các đầu vào phụ thuộc $(s,t)$, đạo hàm của $f$ theo $(s,t)$ có thể viết gọn thành tích gradient theo $x$ với ma trận đạo hàm của $x$ theo $(s,t)$.

### 5.4. Hàm véc-tơ và Jacobian
**Hàm véc-tơ** $f:\mathbb{R}^n\to\mathbb{R}^m$ có thể xem như danh sách $m$ hàm vô hướng: $f(x)=[f_1(x),\ldots,f_m(x)]^\top$. Đạo hàm riêng theo một đầu vào là một véc-tơ cột gồm đạo hàm của từng thành phần đầu ra.

**Jacobian** là ma trận gom tất cả đạo hàm riêng, theo quy ước tử số:
$$J=\frac{df}{dx}=\begin{bmatrix}\partial f_1/\partial x_1&\cdots&\partial f_1/\partial x_n\\\vdots& &\vdots\\\partial f_m/\partial x_1&\cdots&\partial f_m/\partial x_n\end{bmatrix}\in\mathbb{R}^{m\times n},\quad J_{ij}=\frac{\partial f_i}{\partial x_j}.$$
Hàng ứng với đầu ra; cột ứng với đầu vào. Khi $m=1$, Jacobian là hàng gradient. Cũng tồn tại quy ước mẫu số là chuyển vị của quy ước này.

| Đối tượng | Đầu vào và đầu ra | Đạo hàm | Kích thước |
|---|---|---|---|
| Hàm vô hướng | $\mathbb{R}^n\to\mathbb{R}$ | Gradient/Jacobian | $1\times n$ |
| Hàm véc-tơ | $\mathbb{R}^n\to\mathbb{R}^m$ | Jacobian | $m\times n$ |

### 5.5. Định thức và co giãn diện tích
Với phép biến đổi vuông chiều, trị tuyệt đối định thức của Jacobian tại một điểm mô tả hệ số co giãn diện tích cục bộ (trong hai chiều) hoặc thể tích ở số chiều cao hơn. Định thức âm còn cho biết hướng bị đảo. Ý nghĩa này cũng xuất hiện khi đổi biến trong xác suất.

Một hình bình hành có hai cạnh $b_1=[1,0]^\top$, $b_2=[0,1]^\top$ là hình vuông đơn vị, diện tích $|\det I|=1$. Với hai cạnh $c_1=[-2,1]^\top$, $c_2=[1,1]^\top$, ma trận cạnh là $\begin{bmatrix}-2&1\\1&1\end{bmatrix}$, định thức bằng $-3$, nên diện tích bằng $|-3|=3$. Phép biến đổi tuyến tính đó làm diện tích tăng gấp ba.

## 6. Giải thích chi tiết
Đạo hàm riêng chỉ khảo sát một hướng tọa độ tại một thời điểm. Gradient tập hợp các hướng đó, nên nếu hàm khả vi thì thay đổi nhỏ $\Delta x$ làm $f$ đổi xấp xỉ $\nabla f(x)\Delta x$. Cách nhìn này hữu ích khi đánh giá độ nhạy của điểm số theo từng đặc trưng. Gradient không tự nói rằng đầu vào thực tế sẽ di chuyển theo hướng nào; nó mô tả độ dốc quanh điểm đang xét.

Quy tắc dây chuyền theo dõi ảnh hưởng qua từng mắt xích. Nếu $x$ đổi làm $z$ đổi, rồi $z$ làm $f$ đổi, ta nhân đạo hàm của bước sau với đạo hàm bước trước. Với nhiều biến trung gian, các kích thước ma trận phải khớp. Hình thức “triệt tiêu” ký hiệu biến ở tử và mẫu chỉ là mẹo trực giác; đạo hàm riêng không phải phân số thông thường.

> [!TIP] Kiểm tra kích thước
> Nếu $f:\mathbb{R}^n\to\mathbb{R}^m$, Jacobian phải có $m$ hàng và $n$ cột. Dùng kích thước này để phát hiện việc đảo nhầm quy ước.

Có thể kiểm tra mã tính gradient bằng sai phân hữu hạn. Chọn $h$ nhỏ, chẳng hạn $10^{-4}$, rồi xấp xỉ đạo hàm theo tọa độ $i$ bằng $[f(x+h e_i)-f(x)]/h$ và so với kết quả giải tích. Một tiêu chí minh họa là tổng bình phương sai khác chia tổng bình phương tổng của hai ước lượng nhỏ hơn $10^{-6}$. Đây là kiểm tra gần đúng, không phải chứng minh; bước $h$ quá lớn gây sai số xấp xỉ, quá nhỏ có thể làm sai số làm tròn đáng kể.

> [!WARNING] Phân biệt đạo hàm
> Khi đầu vào $x_i$ phụ thuộc vào $t$, đạo hàm toàn phần $df/dt$ phải cộng ảnh hưởng qua mọi đầu vào đang thay đổi. Chỉ lấy một đạo hàm riêng sẽ bỏ sót các đường ảnh hưởng còn lại.

Một liên hệ hữu ích với chuỗi Taylor: khai triển Taylor là một dạng chuỗi lũy thừa $\sum_{k=0}^{\infty}a_k(x-c)^k$. Với $f(x)=\sin x+\cos x$, khai triển quanh $0$ có các đạo hàm đầu lần lượt $1,1,-1,-1,1$; chu kỳ đạo hàm lặp sau bốn bậc. Do đó chuỗi là $1+x-x^2/2!-x^3/3!+x^4/4!+x^5/5!-\cdots=\cos x+\sin x$. Đa thức Taylor bậc cao thường xấp xỉ tốt hơn trên một vùng rộng hơn quanh điểm khai triển, nhưng không nên mặc định điều đó đúng trên mọi miền.

## 7. Ví dụ minh họa
Giả sử một mô hình tạo hai đầu ra từ hai đặc trưng: $f_1(x,y)=x^2+y$ và $f_2(x,y)=xy$. Ta tìm Jacobian tại $(x,y)=(2,3)$.

1. Theo $x$, $\partial f_1/\partial x=2x$ và $\partial f_2/\partial x=y$.
2. Theo $y$, $\partial f_1/\partial y=1$ và $\partial f_2/\partial y=x$.
3. Xếp mỗi đầu ra thành một hàng, thay $(2,3)$ vào:
$$J(2,3)=\begin{bmatrix}4&1\\3&2\end{bmatrix}.$$

Ma trận có hai hàng vì có hai đầu ra, và hai cột vì có hai đầu vào. Chẳng hạn biến thiên nhỏ $[\Delta x,\Delta y]^\top$ được ánh xạ xấp xỉ thành $J[\Delta x,\Delta y]^\top$.

## 8. Thực hành
Cho $q(x,y)=(x+2y^3)^2$. Tính gradient theo quy ước hàng tại $(1,1)$, sau đó kiểm tra kích thước. Trước khi xem lời giải, tự hoàn tất:
- [ ] Xác định biểu thức bên trong bình phương.
- [ ] Lấy đạo hàm riêng theo $x$ và theo $y$ bằng quy tắc dây chuyền.
- [ ] Thay $(1,1)$ và ghi gradient thành hàng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Đặt $u=x+2y^3$, khi đó $q=u^2$. Ta có $\partial q/\partial x=2u$ và $\partial q/\partial y=2u\cdot6y^2=12uy^2$. Tại $(1,1)$, $u=3$, nên $\nabla q=[6,36]$, kích thước $1\times2$.
</details>

## 9. Những lỗi thường gặp
- **Nhầm đạo hàm riêng với đạo hàm toàn phần** — đạo hàm riêng giữ các biến khác cố định; đạo hàm toàn phần tính mọi đường phụ thuộc đang thay đổi.
- **Nhầm gradient với véc-tơ cột** — bài này dùng gradient hàng; hãy ghi rõ quy ước trước khi nhân ma trận.
- **Nhầm thứ tự hàng và cột trong Jacobian** — hàng là thành phần đầu ra, cột là biến đầu vào.
- **Nhầm định thức với diện tích có dấu** — diện tích dùng trị tuyệt đối định thức; dấu âm thể hiện đảo hướng.

## 10. Giải thích bằng lời của bạn
1. Vì sao đạo hàm riêng chỉ thay đổi một tọa độ?
2. Gradient hàng giúp viết quy tắc dây chuyền dưới dạng tích ma trận như thế nào?
3. Bạn sẽ xác định kích thước Jacobian ra sao trước khi tính từng phần tử?
4. Trị tuyệt đối định thức cho biết điều gì về một phép biến đổi phẳng?

## 11. Câu hỏi ôn tập

### Câu 1
Với hàm $f:\mathbb{R}^4\to\mathbb{R}$, gradient theo quy ước của bài có kích thước nào?

A. $4\times1$  
B. $1\times4$  
C. $4\times4$  
D. $1\times1$  

**Đáp án:** B. **Giải thích:** Hàm vô hướng có một hàng đạo hàm và bốn cột ứng với bốn biến.

### Câu 2
Cho $r(x,y)=x^2y$. Giá trị $\partial r/\partial y$ là gì?

A. $2xy$  
B. $x^2+y$  
C. $x^2$  
D. $2x^2y$  

**Đáp án:** C. **Giải thích:** Khi lấy theo $y$, $x$ cố định nên đạo hàm của $x^2y$ là $x^2$.

### Câu 3
Hàm $g:\mathbb{R}^3\to\mathbb{R}^2$ có Jacobian kích thước nào?

A. $3\times2$  
B. $2\times3$  
C. $3\times3$  
D. $2\times2$  

**Đáp án:** B. **Giải thích:** Jacobian có số hàng bằng số đầu ra và số cột bằng số đầu vào.

### Câu 4
Đạo hàm nào biểu diễn đầy đủ thay đổi của $f(x_1,x_2)$ theo $t$ khi cả $x_1(t)$ và $x_2(t)$ cùng thay đổi?

A. Chỉ $\partial f/\partial x_1$  
B. Chỉ $\partial f/\partial x_2$  
C. Tổng hai ảnh hưởng $\frac{\partial f}{\partial x_1}\frac{dx_1}{dt}+\frac{\partial f}{\partial x_2}\frac{dx_2}{dt}$  
D. Tích $\frac{\partial f}{\partial x_1}\frac{\partial f}{\partial x_2}$  

**Đáp án:** C. **Giải thích:** Quy tắc dây chuyền cộng ảnh hưởng đi qua từng biến trung gian.

### Câu 5
Một phép biến đổi tuyến tính trong mặt phẳng có ma trận định thức $-3$. Diện tích hình sau biến đổi bằng bao nhiêu lần diện tích ban đầu?

A. Ba lần  
B. Âm ba lần  
C. Một phần ba lần  
D. Không đổi  

**Đáp án:** A. **Giải thích:** Hệ số co giãn diện tích là trị tuyệt đối định thức, $|-3|=3$.

### Câu 6
(chọn nhiều) Phát biểu nào đúng về Jacobian theo quy ước tử số?

A. Phần tử hàng $i$, cột $j$ là $\partial f_i/\partial x_j$.  
B. Số hàng bằng số biến đầu vào.  
C. Với đầu ra vô hướng, Jacobian là véc-tơ hàng.  
D. Jacobian chỉ tồn tại nếu số đầu vào bằng số đầu ra.  

**Đáp án:** A, C. **Giải thích:** Hàng ứng với đầu ra, cột ứng với đầu vào; Jacobian vẫn có thể chữ nhật.

### Câu 7
Đúng hay sai: Trong quy tắc dây chuyền nhiều biến, thứ tự nhân các đạo hàm có thể đổi tùy ý vì phép nhân ma trận giao hoán.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phép nhân ma trận nói chung không giao hoán, nên phải theo dõi thứ tự và kích thước.

### Câu 8
Nêu ngắn gọn sự khác nhau giữa gradient và Jacobian, đồng thời giải thích ý nghĩa của trị tuyệt đối định thức Jacobian trong phép biến đổi phẳng vuông chiều.

**Đáp án:** Gradient của hàm vô hướng là trường hợp Jacobian có một hàng. Với phép biến đổi phẳng vuông chiều, trị tuyệt đối định thức Jacobian cho biết hệ số co giãn diện tích cục bộ.

## 12. Tóm tắt kiến thức
- Đạo hàm riêng đo thay đổi theo một tọa độ khi giữ các tọa độ khác cố định.
- Gradient gom đạo hàm riêng của hàm vô hướng; bài này dùng véc-tơ hàng.
- Quy tắc dây chuyền cộng ảnh hưởng qua các biến trung gian và giữ đúng thứ tự nhân.
- Jacobian của $\mathbb{R}^n\to\mathbb{R}^m$ có kích thước $m\times n$.
- Trị tuyệt đối định thức Jacobian vuông chiều biểu diễn hệ số co giãn diện tích hoặc thể tích.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning.
- Đạo hàm riêng, gradient và Jacobian.

## 14. Bài học tiếp theo
Tiếp tục với [Đạo hàm ma trận, Jacobian và các đồng nhất thức tính toán](./03-dao-ham-ma-tran-jacobian-va-cac-dong-nhat-thuc-tinh.md) để mở rộng phép tính đạo hàm sang biểu thức ma trận thường gặp trong học máy.
