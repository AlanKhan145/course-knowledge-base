---
id: "toan-hoc-may--13"
title: "Trị riêng, véc-tơ riêng và ý nghĩa của chúng"
description: "Nhận diện trị riêng và véc-tơ riêng, tính chúng bằng đa thức đặc trưng, rồi diễn giải vai trò của chúng trong biến đổi tuyến tính và dữ liệu."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "phan-ra-ma-tran", "tri-rieng", "hoc-may"]
objectives:
  - "Giải thích phương trình trị riêng và ý nghĩa hình học của trị riêng, véc-tơ riêng."
  - "Tính đa thức đặc trưng, trị riêng và không gian riêng của ma trận nhỏ."
  - "So sánh bội đại số với bội hình học và nhận biết ma trận khuyết."
  - "Liên hệ phổ, vết, định thức và ý nghĩa của trị riêng trong dữ liệu."
prerequisites:
  - "Định thức, vết và khả nghịch"
assessment: true
---

# Trị riêng, véc-tơ riêng và ý nghĩa của chúng
> [!SUMMARY] Tóm tắt nhanh
> Bài này tìm những hướng mà một phép biến đổi tuyến tính chỉ kéo giãn, co lại hoặc đảo chiều. Trị riêng và véc-tơ riêng giúp mô tả cấu trúc đó, làm nền cho các phép phân rã ma trận và phân tích dữ liệu.

## 1. Tổng quan
Một ma trận vuông thường đổi hướng của véc-tơ đầu vào, nhưng vẫn có một số hướng đặc biệt được giữ nguyên đường thẳng. Trên những hướng ấy, tác động của ma trận chỉ còn là nhân với một số, gọi là trị riêng. Ta sẽ tìm chúng bằng đa thức đặc trưng, hiểu không gian riêng và các bội của trị riêng. Cuối bài, ta nối các khái niệm này với định thức, vết, mạng lưới và PageRank; phân rã đầy đủ sẽ được học ở bài sau.

## 2. Mục tiêu học tập
- [ ] Giải thích phương trình trị riêng và ý nghĩa hình học của trị riêng, véc-tơ riêng.
- [ ] Tính đa thức đặc trưng, trị riêng và không gian riêng của ma trận nhỏ.
- [ ] So sánh bội đại số với bội hình học và nhận biết ma trận khuyết.
- [ ] Liên hệ phổ, vết, định thức và ý nghĩa của trị riêng trong dữ liệu.

## 3. Kiến thức cần chuẩn bị
Ôn [Định thức, vết và khả nghịch](./01-dinh-thuc-vet-va-kha-nghich.md). Cần nhớ ma trận vuông khả nghịch khi định thức khác không; vết là tổng các phần tử trên đường chéo chính. Với hệ thuần nhất $Mx=0$, có nghiệm khác véc-tơ không khi và chỉ khi $M$ không đủ hạng.

## 4. Thử đoán trước
1. Nếu một ma trận nhân véc-tơ $x$ thành $-3x$, hướng của $x$ thay đổi thế nào?
2. Ma trận đơn vị tác động ra sao lên các véc-tơ khác không?
3. Một ma trận $2\times2$ có trị riêng 0 thì điều gì xảy ra với một hướng trong mặt phẳng?

## 5. Kiến thức cốt lõi

### 5.1. Phương trình trị riêng
Với ma trận vuông $A$, số $\lambda$ là **eigenvalue** (trị riêng) và véc-tơ $x\ne0$ là **eigenvector** (véc-tơ riêng) tương ứng nếu
$$Ax=\lambda x.$$
Véc-tơ không bị loại vì nó thỏa phương trình với mọi $\lambda$ và không xác định một hướng. Nếu $\lambda>1$, véc-tơ bị kéo dài; nếu $0<\lambda<1$, nó bị co; nếu $\lambda<0$, nó vừa đổi chiều vừa co hoặc kéo dài theo $|\lambda|$. Với $\lambda=0$, hướng đó bị ép về véc-tơ không.

Hai véc-tơ cùng phương hoặc ngược phương được gọi là thẳng hàng. Nếu $x$ là véc-tơ riêng thì mọi $cx$ với $c\ne0$ cũng là véc-tơ riêng cùng trị riêng: $A(cx)=cAx=\lambda(cx)$. Vì thế ta thường nói về một hướng riêng, không phải một véc-tơ duy nhất. Phần mềm có thể sắp trị riêng giảm dần, nhưng thứ tự đó là quy ước, không phải tính chất toán học bắt buộc.

### 5.2. Đa thức đặc trưng và không gian riêng
**Characteristic polynomial** (đa thức đặc trưng) của $A\in\mathbb R^{n\times n}$ được định nghĩa là $p_A(\lambda)=\det(A-\lambda I)$. Nó có dạng đa thức bậc $n`; hệ số tự do là $\det(A)$ và hệ số của $\lambda^{n-1}$ là $(-1)^{n-1}\operatorname{tr}(A)$. Các nghiệm của đa thức chính là trị riêng.

Các điều kiện sau tương đương: $\lambda$ là trị riêng; $(A-\lambda I)x=0$ có nghiệm khác không; $\operatorname{rank}(A-\lambda I)<n$; và $\det(A-\lambda I)=0$. **Eigenspace** (không gian riêng) $E_\lambda=\ker(A-\lambda I)$ gồm véc-tơ không cùng mọi véc-tơ riêng ứng với $\lambda$. **Spectrum** (phổ) là tập các trị riêng.

### 5.3. Bội và khả năng tạo thành cơ sở
**Algebraic multiplicity** (bội đại số) là số lần một nghiệm xuất hiện trong đa thức đặc trưng. **Geometric multiplicity** (bội hình học) là số chiều của không gian riêng, tức số véc-tơ riêng độc lập tuyến tính tối đa. Bội hình học ít nhất là 1 và không vượt quá bội đại số; hai bội có thể khác nhau.

Nếu ma trận $n\times n$ có $n$ trị riêng phân biệt thì các véc-tơ riêng tương ứng độc lập tuyến tính, tạo thành cơ sở. Ma trận **defective** (khuyết) nếu không có đủ $n$ véc-tơ riêng độc lập. Ma trận không khuyết vẫn có thể có trị riêng lặp; điều quan trọng là tổng số chiều không gian riêng có đủ $n$ hay không.

| Tình huống | Bội đại số | Bội hình học | Hệ quả |
|---|---:|---:|---|
| Trị riêng đơn | 1 | 1 | Có một hướng riêng độc lập |
| Trị riêng lặp nhưng đủ hướng | Có thể lớn hơn 1 | Bằng bội đại số | Có thể góp đủ véc-tơ cho cơ sở |
| Trị riêng lặp thiếu hướng | Lớn hơn bội hình học | Nhỏ hơn bội đại số | Ma trận có thể khuyết |

### 5.4. Các tính chất quan trọng
Ma trận $A$ và chuyển vị $A^\top$ có cùng trị riêng, nhưng véc-tơ riêng không nhất thiết giống nhau. Hai ma trận đồng dạng có cùng trị riêng; do đó trị riêng của ánh xạ tuyến tính không phụ thuộc cơ sở biểu diễn. Định thức và vết cũng bất biến khi đổi cơ sở.

Ma trận đối xứng thực có trị riêng thực. Định lý phổ còn đảm bảo rằng nó có một cơ sở trực chuẩn gồm các véc-tơ riêng. Ma trận xác định dương đối xứng có các trị riêng thực dương. Với mọi ma trận $A$, ma trận $A^\top A$ đối xứng nửa xác định dương vì $x^\top A^\top Ax=\|Ax\|^2\ge0$; nếu $A$ đủ hạng cột thì ma trận này xác định dương.

### 5.5. Hình học và ứng dụng
Trị riêng của ma trận là nghiệm của phương trình đặc trưng; véc-tơ riêng chỉ ra hướng được giữ nguyên đường thẳng. Với phép quay thuần túy trong mặt phẳng một góc không phải bội của $\pi$, có thể không có véc-tơ riêng thực, dù vẫn có trị riêng phức. Trong không gian phức, trị riêng vẫn tồn tại theo đa thức đặc trưng.

Với trị riêng tính cả bội, tích của chúng bằng định thức, còn tổng bằng vết. Hai trị riêng của phép biến đổi mặt phẳng cho ta hệ số diện tích $|\lambda_1\lambda_2|$ khi các hướng riêng trực chuẩn. Ý tưởng phổ cũng hữu ích khi tóm tắt cấu trúc mạng và khi tìm trạng thái ổn định của quá trình chuyển tiếp.

## 6. Giải thích chi tiết
Khi thử tìm hướng riêng, ta không cần đoán véc-tơ trước. Chuyển $Ax=\lambda x$ thành $(A-\lambda I)x=0$. Muốn có nghiệm khác không, ma trận $A-\lambda I$ phải suy biến, nên định thức bằng 0. Tìm nghiệm $\lambda$ trước, rồi thay từng nghiệm vào hệ thuần nhất để tìm toàn bộ không gian riêng.

> [!TIP] Mẹo tính
> Sau khi tìm véc-tơ riêng, kiểm tra trực tiếp $Ax$ và $\lambda x$. Hai vế phải bằng nhau; phép kiểm tra này thường bắt lỗi dấu hoặc nhầm cột.

> [!WARNING] Cảnh báo
> Trị riêng lặp không tự động cho nhiều hướng riêng. Hãy giải $(A-\lambda I)x=0$ để đo số chiều không gian riêng, thay vì suy ra từ số lần nghiệm lặp.

> [!NOTE] Phạm vi thực
> Ma trận thực không nhất thiết có trị riêng thực. Phép quay $30^\circ$ trong mặt phẳng có cặp trị riêng phức $\cos(\pi/6)\pm i\sin(\pi/6)$; phép quay không có hướng riêng thực.

Ví dụ về ma trận đơn vị: $I$ có đa thức đặc trưng $(1-\lambda)^n$, nên trị riêng duy nhất là 1 với bội đại số $n$. Mọi véc-tơ khác không đều là véc-tơ riêng; không gian riêng có số chiều $n$.

Trong ví dụ tính tay, ma trận $\begin{bmatrix}4&2\\1&3\end{bmatrix}$ có đa thức $(4-\lambda)(3-\lambda)-2=(2-\lambda)(5-\lambda)$. Hai trị riêng 2 và 5, với không gian riêng lần lượt $\operatorname{span}\{(1,-1)^\top\}$ và $\operatorname{span}\{(2,1)^\top\}$. Ta sẽ làm một ví dụ khác từng bước ở mục 7.

Ma trận $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ có trị riêng 2 lặp hai lần, nhưng nghiệm của $(A-2I)x=0$ chỉ tạo hướng $(1,0)^\top$. Bội đại số là 2, bội hình học là 1, nên ma trận khuyết. Ngược lại, ma trận đối xứng $\begin{bmatrix}3&2&2\\2&3&2\\2&2&3\end{bmatrix}$ có trị riêng 1 (bội đại số 2) và 7. Hai véc-tơ riêng độc lập ứng với 1 có thể được trực chuẩn hóa; định lý phổ bảo đảm có cơ sở trực chuẩn, dù một bộ véc-tơ riêng ban đầu chưa chắc trực giao.

Một số phép biến đổi mặt phẳng minh họa khác: $\begin{bmatrix}1&0\\0&2\end{bmatrix}$ kéo dài trục đứng 2 lần, co trục ngang còn một nửa và giữ diện tích vì định thức 1. Ma trận shear $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ có trị riêng 1 lặp và chỉ một hướng riêng là trục ngang; nó vẫn làm nghiêng các điểm ngoài hướng đó. Phép quay $30^\circ$ có định thức 1. Ma trận $\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$ có trị riêng 0 và 2: một hướng bị sụp về 0, hướng vuông góc được kéo dài 2 lần, diện tích ảnh bằng 0. Ma trận $\begin{bmatrix}1&1/2\\1/2&1\end{bmatrix}$ có trị riêng 1.5 và 0.5 theo hai hướng vuông góc, định thức 0.75 nên diện tích co còn 75%.

Mạng thần kinh của giun *Caenorhabditis elegans* có 277 nơ-ron trong ví dụ của tài liệu khóa học. Ma trận kề $A\in\mathbb R^{277\times277}$ ghi 1 nếu nơ-ron hàng $i$ truyền tín hiệu đến nơ-ron cột $j$, ngược lại ghi 0. Vì kết nối có hướng, $A$ không đối xứng và trị riêng có thể phức. Ma trận $A+A^\top$ biểu diễn kết nối bất kể chiều và đối xứng; phổ của nó có dạng chữ S như được mô tả trong ví dụ. Mô tả đó không khẳng định một cơ chế sinh học đã được xác lập.

Trong PageRank, trọng số trang được mô tả qua ma trận chuyển tiếp của đồ thị liên kết. Khi lặp $x,Ax,A^2x,\ldots$ hội tụ về $x^*$, véc-tơ giới hạn thỏa $Ax^*=x^*$, là véc-tơ riêng ứng với trị riêng 1. Chuẩn hóa véc-tơ cho phép diễn giải các thành phần như xác suất. Trực giác: trang được liên kết từ các trang quan trọng cũng nhận trọng số cao.

## 7. Ví dụ minh họa
Giả sử một phép biến đổi trong mặt phẳng được cho bởi $A=\begin{bmatrix}3&1\\1&3\end{bmatrix}$. Ta tìm trị riêng và véc-tơ riêng.

1. Lập đa thức đặc trưng: $\det(A-\lambda I)=(3-\lambda)^2-1$.
2. Phân tích: $(2-\lambda)(4-\lambda)=0$, nên trị riêng là 2 và 4.
3. Với $\lambda=4$, hệ $(A-4I)x=0$ cho $x_1=x_2$. Không gian riêng là $\operatorname{span}\{(1,1)^\top\}$.
4. Với $\lambda=2$, hệ $(A-2I)x=0$ cho $x_1=-x_2$. Không gian riêng là $\operatorname{span}\{(1,-1)^\top\}$.
5. Kiểm tra: $A(1,1)^\top=(4,4)^\top$ và $A(1,-1)^\top=(2,-2)^\top$. Hai hướng vuông góc lần lượt được kéo dài 4 lần và 2 lần. Định thức $8$ bằng tích trị riêng; vết $6$ bằng tổng trị riêng.

## 8. Thực hành
Cho $B=\begin{bmatrix}2&1\\1&2\end{bmatrix}$. Tìm đa thức đặc trưng, trị riêng, không gian riêng, bội đại số và bội hình học. Kiểm tra tích trị riêng với định thức và tổng trị riêng với vết.

- [ ] Tính $\det(B-\lambda I)$.
- [ ] Giải phương trình đặc trưng.
- [ ] Giải hệ thuần nhất cho từng trị riêng.
- [ ] Đối chiếu định thức và vết.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$p_B(\lambda)=(2-\lambda)^2-1=(1-\lambda)(3-\lambda)$, nên trị riêng là 1 và 3. Với 1, không gian riêng là $\operatorname{span}\{(1,-1)^\top\}$; với 3 là $\operatorname{span}\{(1,1)^\top\}$. Mỗi trị riêng có bội đại số và hình học bằng 1. Định thức bằng 3, là tích $1\cdot3$; vết bằng 4, là tổng $1+3$.

</details>

## 9. Những lỗi thường gặp
- **Nhầm véc-tơ không với véc-tơ riêng** — véc-tơ riêng phải khác không để xác định hướng.
- **Nhầm trị riêng với độ dài luôn dương** — trị riêng âm đảo chiều; trị riêng có thể bằng 0 hoặc phức.
- **Nhầm bội đại số với bội hình học** — nghiệm lặp trong đa thức không đảm bảo có đủ hướng riêng độc lập.
- **Nhầm một hướng riêng với một véc-tơ duy nhất** — mọi bội khác không của véc-tơ riêng đều là véc-tơ riêng cùng trị riêng.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả phương trình $Ax=\lambda x$ bằng lời của bạn.
2. Vì sao cần điều kiện $x\ne0$?
3. Bội đại số và bội hình học trả lời hai câu hỏi khác nhau nào?
4. Một ứng dụng nào cần tìm hướng hoặc trạng thái ổn định đặc biệt của ma trận?

## 11. Câu hỏi ôn tập

### Câu 1
Điều kiện nào xác định véc-tơ riêng $x$ của ma trận vuông $A$ ứng với $\lambda$?

A. $Ax=\lambda x$ và $x\ne0$  
B. $A+x=\lambda$ với mọi $x$  
C. $A^{-1}x=\lambda x$ và $x=0$  
D. $\det(A)=\lambda$ với mọi véc-tơ $x$  

**Đáp án:** A. **Giải thích:** Đây là phương trình trị riêng và véc-tơ phải khác không để xác định hướng.

### Câu 2
Khi nào $\lambda$ là trị riêng của ma trận vuông $A$?

A. Khi $\operatorname{tr}(A-\lambda I)=1$  
B. Khi $\det(A-\lambda I)=0$  
C. Khi $A-\lambda I$ khả nghịch  
D. Khi $\det(A)=\lambda^n$  

**Đáp án:** B. **Giải thích:** Định thức bằng 0 tương đương hệ $(A-\lambda I)x=0$ có nghiệm khác không.

### Câu 3
Một ma trận $2\times2$ có hai trị riêng phân biệt. Điều gì chắc chắn đúng?

A. Hai véc-tơ riêng tương ứng luôn có cùng hướng.  
B. Ma trận phải có định thức bằng 0.  
C. Hai véc-tơ riêng tương ứng độc lập tuyến tính.  
D. Ma trận phải đối xứng.  

**Đáp án:** C. **Giải thích:** Véc-tơ riêng ứng với các trị riêng phân biệt độc lập tuyến tính; đối xứng không phải điều kiện cần.

### Câu 4
Ma trận $\begin{bmatrix}2&1\\0&2\end{bmatrix}$ có trị riêng 2 với bội đại số 2 và bội hình học 1. Nhận định nào đúng?

A. Ma trận có đủ hai véc-tơ riêng độc lập.  
B. Ma trận đối xứng và có cơ sở trực chuẩn riêng.  
C. Trị riêng 2 không phải nghiệm của đa thức đặc trưng.  
D. Ma trận khuyết vì thiếu một véc-tơ riêng độc lập.  

**Đáp án:** D. **Giải thích:** Bội hình học nhỏ hơn bội đại số, nên chỉ có một hướng riêng độc lập.

### Câu 5
Chọn các nhận định đúng về ma trận đối xứng thực $A$ (chọn nhiều).

A. Mọi trị riêng của $A$ đều là số thực.  
B. Luôn chỉ có một trị riêng phân biệt.  
C. Có thể chọn cơ sở trực chuẩn gồm các véc-tơ riêng.  
D. Mọi véc-tơ riêng ứng với trị riêng khác nhau đều song song.  

**Đáp án:** A, C. **Giải thích:** Định lý phổ đảm bảo trị riêng thực và có cơ sở trực chuẩn riêng; số trị riêng có thể khác nhau và hướng riêng khác nhau không song song.

### Câu 6
Đúng hay sai: Tổng các trị riêng, tính cả số lần lặp, bằng vết của ma trận vuông.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hệ thức $\operatorname{tr}(A)=\sum_i\lambda_i$ tính các trị riêng theo bội đại số.

### Câu 7
Giả sử một ma trận chuyển tiếp có véc-tơ giới hạn $x^*$ thỏa $Ax^*=x^*$. Trị riêng nào gắn với véc-tơ này, và điều đó nói gì?

**Đáp án:** Trị riêng là 1. Véc-tơ $x^*$ biểu diễn trạng thái ổn định vì phép biến đổi $A$ giữ nguyên nó.

## 12. Tóm tắt kiến thức
- Trị riêng và véc-tơ riêng thỏa $Ax=\lambda x$ với $x\ne0$.
- Nghiệm của $\det(A-\lambda I)=0$ là trị riêng; không gian riêng là $\ker(A-\lambda I)$.
- Bội hình học không vượt bội đại số; thiếu hướng riêng độc lập khiến ma trận khuyết.
- Ma trận đối xứng thực có cơ sở trực chuẩn gồm véc-tơ riêng và trị riêng thực.
- Định thức là tích, vết là tổng các trị riêng tính theo bội.
- Phổ có thể làm sáng tỏ phép biến đổi, cấu trúc mạng và trạng thái ổn định.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Toán cho học máy I: Nền tảng.
- Đa thức đặc trưng, định lý phổ, PageRank.

## 14. Bài học tiếp theo
Học [Phân rã Cholesky, chéo hóa và phân rã trị riêng](./03-phan-ra-cholesky-cheo-hoa-va-phan-ra-tri-rieng.md) để biến các tính chất vừa học thành cách phân tích và tính toán ma trận có cấu trúc.
