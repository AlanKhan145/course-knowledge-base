---
id: "toan-hoc-may--08"
title: "Góc, trực giao và cơ sở trực chuẩn"
description: "Giải thích góc và trực giao, rồi vận dụng cơ sở trực chuẩn và phép chiếu để biểu diễn dữ liệu trong không gian con."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "hinh-hoc-giai-tich", "truc-giao", "phep-chieu"]
objectives:
  - "Giải thích cách tích vô hướng xác định góc và tính trực giao."
  - "Phân biệt cơ sở trực giao với cơ sở trực chuẩn và chuẩn hóa véc-tơ."
  - "Tính phép chiếu trực giao lên đường thẳng và không gian con."
  - "Giải thích phương trình chuẩn và vai trò của giả nghịch đảo trong phép chiếu."
prerequisites:
  - "Tích vô hướng, độ dài và khoảng cách"
assessment: true
---

# Góc, trực giao và cơ sở trực chuẩn
> [!SUMMARY] Tóm tắt nhanh
> Tích vô hướng giúp đo góc và nhận biết hai hướng vuông góc, còn phép chiếu tìm véc-tơ gần nhất trong một không gian con. Những ý tưởng này cho phép mô tả dữ liệu bằng ít tọa độ hơn và là nền tảng cho giảm chiều, hồi quy tuyến tính và nhiều phương pháp học máy.

## 1. Tổng quan

Ở bài [Tích vô hướng, độ dài và khoảng cách](./02-tich-vo-huong-do-dai-va-khoang-cach.md), ta đã dùng tích vô hướng để đo độ lớn và khoảng cách. Bài này nối các phép đo đó với góc, tính vuông góc và những hệ tọa độ thuận tiện. Sau đó, ta xây dựng phép chiếu vuông góc lên đường thẳng hoặc không gian con. Phép chiếu là cách giữ lại phần của véc-tơ nằm trong một số hướng đã chọn, nhờ đó dữ liệu nhiều chiều có thể được biểu diễn gọn hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích cách tích vô hướng xác định góc và tính trực giao.
- [ ] Phân biệt cơ sở trực giao với cơ sở trực chuẩn và chuẩn hóa véc-tơ.
- [ ] Tính phép chiếu trực giao lên đường thẳng và không gian con.
- [ ] Giải thích phương trình chuẩn và vai trò của giả nghịch đảo trong phép chiếu.

## 3. Kiến thức cần chuẩn bị

Ta cần biết tích vô hướng, chuẩn và khoảng cách. Với véc-tơ khác không $x,y$ trong không gian Euclid, góc $\theta$ giữa chúng thỏa

$$\cos\theta=\frac{x^\top y}{\|x\|\|y\|}.$$

Một không gian con được tạo bởi các véc-tơ sinh; nếu các véc-tơ sinh độc lập tuyến tính, chúng tạo thành một cơ sở. Véc-tơ không có độ dài bằng không nên không xác định được góc theo công thức trên.

## 4. Thử đoán trước

1. Nếu tích vô hướng của hai véc-tơ khác không bằng $0$, góc giữa chúng là bao nhiêu?
2. Vì sao một véc-tơ đã chuẩn hóa có độ dài bằng $1$?
3. Khi thay một véc-tơ bằng phép chiếu của nó lên đường thẳng, phần sai khác có hướng như thế nào so với đường thẳng?

## 5. Kiến thức cốt lõi

### 5.1. Góc và trực giao

Với tích vô hướng chuẩn, $x^\top y=\|x\|\|y\|\cos\theta$. Do đó, tích vô hướng dương tương ứng với góc nhọn, bằng không với góc vuông, và âm với góc tù. Hai véc-tơ được gọi là **orthogonal** (trực giao) nếu tích vô hướng của chúng bằng $0$. Trực giao không có nghĩa là một véc-tơ phải nằm theo trục tọa độ; nó chỉ nói về quan hệ góc giữa hai hướng.

Ý tưởng này cũng áp dụng cho hàm. Có thể định nghĩa tích vô hướng giữa hai hàm trên đoạn bằng tích phân tích của chúng. Chẳng hạn, trên $[-\pi,\pi]$, tích của $\sin x$ và $\cos x$ là hàm lẻ, nên tích phân trên đoạn đối xứng bằng $0$. Vì vậy hai hàm trực giao theo tích vô hướng này. Họ hàm $\{1,\cos x,\cos(2x),\cos(3x),\ldots\}$ cũng trực giao từng đôi trên đoạn đó; chúng sinh ra một không gian con lớn gồm các hàm chẵn tuần hoàn. Chiếu hàm lên không gian con này là ý tưởng nền tảng của chuỗi Fourier.

### 5.2. Cơ sở trực giao và trực chuẩn

Một cơ sở trực giao gồm các véc-tơ khác không trực giao từng đôi. Nếu mỗi véc-tơ còn có chuẩn bằng $1$, đó là **orthonormal basis** (cơ sở trực chuẩn). Chuẩn hóa $b\ne0$ nghĩa là thay nó bằng $q=b/\|b\|$; hướng giữ nguyên, độ dài thành $1$. Trong cơ sở trực chuẩn, tọa độ của véc-tơ $x$ theo hướng $q_i$ chính là $q_i^\top x$.

| Hệ véc-tơ | Điều kiện | Thuận tiện chính |
|---|---|---|
| Cơ sở bất kỳ | Độc lập tuyến tính và sinh không gian | Mô tả mọi véc-tơ trong không gian |
| Cơ sở trực giao | Các véc-tơ khác không trực giao từng đôi | Tính tọa độ bằng cách chia tích vô hướng cho bình phương chuẩn |
| Cơ sở trực chuẩn | Trực giao từng đôi và mỗi véc-tơ có chuẩn $1$ | Tọa độ bằng tích vô hướng trực tiếp |

### 5.3. Phép chiếu là gì?

Một ánh xạ tuyến tính $\pi:V\to U$, với $U$ là không gian con của $V$, là một **projection** (phép chiếu) nếu áp dụng nó lần thứ hai không đổi kết quả: $\pi\circ\pi=\pi$. Ma trận $P$ của phép chiếu vì thế thỏa $P^2=P$. Phép chiếu trực giao chọn điểm trong $U$ gần véc-tơ đầu vào nhất; sai khác giữa đầu vào và điểm chiếu trực giao với mọi hướng trong $U$.

### 5.4. Chiếu lên đường thẳng

Đường thẳng qua gốc theo hướng $b\ne0$ gồm các véc-tơ $\lambda b$. Muốn chiếu $x$, ta chọn $\lambda$ sao cho phần dư $x-\lambda b$ trực giao với $b$. Từ $b^\top(x-\lambda b)=0$ suy ra

$$\lambda=\frac{b^\top x}{b^\top b},\qquad \pi_U(x)=\frac{b^\top x}{\|b\|^2}b.$$

Ma trận chiếu là $P=bb^\top/(b^\top b)$, đối xứng và có hạng một. Nếu $b$ là véc-tơ đơn vị thì $\lambda=b^\top x$ và $P=bb^\top$. Độ dài véc-tơ chiếu là $|\lambda|\|b\|=|\cos\theta|\|x\|$; dấu của tọa độ cho biết hướng dọc theo $b$, còn độ dài không âm. Nếu $x$ ban đầu có chuẩn $1$, độ dài hình chiếu là $|\cos\theta|$.

### 5.5. Chiếu lên không gian con bất kỳ

Giả sử các cột của $B\in\mathbb{R}^{n\times m}$ là một cơ sở của không gian con $U$. Mọi điểm chiếu có dạng $B\lambda$. Điều kiện phần dư trực giao với từng cột gộp thành **normal equation** (phương trình chuẩn):

$$B^\top(x-B\lambda)=0,\qquad B^\top B\lambda=B^\top x.$$

Vì các cột độc lập, $B^\top B$ khả nghịch và

$$\lambda=(B^\top B)^{-1}B^\top x,\qquad P=B(B^\top B)^{-1}B^\top.$$

Ma trận $(B^\top B)^{-1}B^\top$ là **pseudo-inverse** (giả nghịch đảo trái) của $B$ trong trường hợp cột độc lập. Nếu các véc-tơ được đưa ra chỉ là một tập sinh phụ thuộc tuyến tính, cần chọn một cơ sở trước khi dùng công thức nghịch đảo này. Trong tính toán số, đôi khi thêm lượng nhỏ $\epsilon I$ vào $B^\top B$ để tăng ổn định; đây là thủ thuật số học, không thay đổi định nghĩa phép chiếu chính xác.

### 5.6. Vì sao phép chiếu hữu ích cho dữ liệu?

Dữ liệu nhiều chiều có thể chứa phần lớn thông tin theo một số hướng, còn những hướng khác ít hữu ích cho mục tiêu đang xét. Chiếu lên không gian con thấp chiều giúp nén hoặc trực quan hóa dữ liệu, nhưng thường làm mất thông tin. Với không gian con đã cho, chiếu trực giao chọn véc-tơ trong đó có sai khác Euclid nhỏ nhất so với dữ liệu gốc. **Feature** (đặc trưng) thường chỉ một đại lượng dùng để biểu diễn dữ liệu. PCA, các bộ mã hóa tự động sâu và hồi quy tuyến tính đều khai thác phép chiếu hoặc các ý tưởng liên quan; PCA gắn với Pearson và Hotelling. Phép chiếu cũng có ứng dụng trong đồ họa, lý thuyết mã hóa và thống kê.

## 6. Giải thích chi tiết

Khi tìm điểm gần nhất trên đường thẳng, ta không thử mọi điểm. Ta dùng hình học: đường nối từ điểm chiếu đến $x$ phải vuông góc với đường thẳng. Điều kiện đó tạo ra một phương trình tuyến tính theo tọa độ $\lambda$. Với không gian con nhiều chiều, ta áp dụng cùng điều kiện cho từng véc-tơ cơ sở; các phương trình gộp thành $B^\top B\lambda=B^\top x$.

> [!TIP] Mẹo tính
> Nếu cơ sở trực chuẩn, $B^\top B=I$, nên tọa độ hình chiếu rút gọn thành $\lambda=B^\top x$ và hình chiếu là $BB^\top x$. Đây là lý do cơ sở trực chuẩn giúp phép tính gọn.

Phép chiếu không xóa chiều của véc-tơ kết quả: nếu $x\in\mathbb{R}^n$, thì $\pi_U(x)$ vẫn là véc-tơ trong $\mathbb{R}^n$. Tuy nhiên, để lưu điểm chiếu trong không gian con một chiều, chỉ cần tọa độ $\lambda$ theo $b$; trong không gian con $m$ chiều, chỉ cần $m$ tọa độ theo cơ sở.

> [!WARNING] Kiểm tra hạng
> Công thức dùng $(B^\top B)^{-1}$ đòi hỏi các cột của $B$ độc lập. Nếu cột phụ thuộc, ma trận này không khả nghịch; hãy rút gọn thành cơ sở hoặc dùng phương pháp giả nghịch đảo phù hợp.

Phép chiếu lặp lại không đổi điểm vì điểm chiếu đã nằm trong $U$. Do đó $P^2=P$. Với phép chiếu trực giao theo tích vô hướng Euclid, $P$ còn đối xứng. Ngược lại, không phải mọi phép chiếu đều là phép chiếu trực giao; tính đối xứng là đặc trưng quan trọng trong trường hợp này.

## 7. Ví dụ minh họa

**Ví dụ minh họa:** Giả sử một véc-tơ đặc trưng $x=(1,1,1)^\top$ cần được biểu diễn gần nhất theo hướng $b=(1,2,2)^\top$. Ta tính tay:

1. $b^\top x=1+2+2=5$, và $b^\top b=1+4+4=9$.
2. Tọa độ theo hướng $b$ là $\lambda=5/9$.
3. Véc-tơ chiếu là $\pi_U(x)=\lambda b=(5/9,10/9,10/9)^\top$.
4. Kiểm tra phần dư: $x-\pi_U(x)=(4/9,-1/9,-1/9)^\top$, tích vô hướng với $b$ là $4/9-2/9-2/9=0$.

Vậy điểm chiếu nằm trên đường thẳng sinh bởi $b$, còn phần dư vuông góc với đường thẳng. Áp dụng ma trận $P=bb^\top/9$ lần nữa sẽ giữ nguyên điểm chiếu.

## 8. Thực hành

Cho $b=(1,1)^\top$ và $x=(2,0)^\top$. Hãy tìm tọa độ và véc-tơ chiếu của $x$ lên đường thẳng do $b$ sinh ra, rồi kiểm tra phần dư trực giao với $b$.

- [ ] Tính $b^\top x$ và $b^\top b$.
- [ ] Tìm $\lambda$.
- [ ] Tính $\lambda b$ và kiểm tra tích vô hướng của phần dư với $b$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$b^\top x=2$ và $b^\top b=2$, nên $\lambda=1$. Véc-tơ chiếu là $(1,1)^\top$. Phần dư là $(1,-1)^\top$, có tích vô hướng với $b$ bằng $1-1=0$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trực giao với độc lập tuyến tính** — trực giao từng đôi khác không bảo đảm độc lập, nhưng một tập véc-tơ trực giao từng đôi, đều khác không, thì độc lập.
- **Nhầm cơ sở trực giao với trực chuẩn** — trực chuẩn còn yêu cầu chuẩn mỗi véc-tơ bằng $1$.
- **Nhầm tọa độ với véc-tơ chiếu** — $\lambda$ là tọa độ trên đường thẳng; $\lambda b$ là véc-tơ trong không gian gốc.
- **Nhầm phép chiếu với phép khử chiều tuyệt đối** — véc-tơ chiếu vẫn có $n$ tọa độ; chỉ cách biểu diễn trong không gian con cần ít tọa độ hơn.

## 10. Giải thích bằng lời của bạn

1. Tích vô hướng cho biết điều gì về góc giữa hai véc-tơ?
2. Cơ sở trực chuẩn giúp tính tọa độ nhanh hơn như thế nào?
3. Vì sao véc-tơ sai khác sau khi chiếu phải trực giao với không gian con?
4. Trong biểu diễn dữ liệu, phép chiếu có thể làm mất điều gì và vẫn giữ được điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Hai véc-tơ khác không có tích vô hướng bằng $0$. Góc giữa chúng là bao nhiêu?

A. $0$ độ  
B. $45$ độ  
C. $90$ độ  
D. $180$ độ  

**Đáp án:** C. **Giải thích:** Theo công thức góc từ tích vô hướng, cos góc bằng $0$ nên góc là $90$ độ.

### Câu 2

Điều kiện nào xác định một cơ sở trực chuẩn?

A. Các véc-tơ sinh không gian và đều có tọa độ nguyên.  
B. Các véc-tơ là cơ sở, trực giao từng đôi và có chuẩn bằng $1$.  
C. Các véc-tơ có cùng hướng nhưng độ dài khác nhau.  
D. Mọi cặp véc-tơ có tích vô hướng dương.  

**Đáp án:** B. **Giải thích:** Cơ sở trực chuẩn vừa là cơ sở, vừa trực giao từng đôi, vừa gồm các véc-tơ đơn vị.

### Câu 3

Với đường thẳng sinh bởi $b\ne0$, công thức nào cho hình chiếu trực giao của $x$?

A. $\frac{b^\top x}{b^\top b}b$  
B. $(b^\top b)b$  
C. $x-(b^\top x)b$  
D. $\frac{x^\top x}{b^\top b}x$  

**Đáp án:** A. **Giải thích:** Tọa độ theo $b$ là $b^\top x/(b^\top b)$; nhân tọa độ đó với $b$ cho véc-tơ chiếu.

### Câu 4

Giả sử các cột của $B$ độc lập. Điều kiện nào mô tả tọa độ $\lambda$ của hình chiếu lên không gian cột của $B$? (chọn nhiều)

A. $B^\top(x-B\lambda)=0$  
B. $B\lambda=x$ với mọi véc-tơ $x$  
C. $B^\top B\lambda=B^\top x$  
D. $B^\top B=0$  

**Đáp án:** A, C. **Giải thích:** A là điều kiện phần dư trực giao với các cột; biến đổi đại số cho phương trình chuẩn C.

### Câu 5

Đúng hay sai: Nhận định sau đúng hay sai: một ma trận chiếu $P$ thỏa $P^2=P$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Áp dụng phép chiếu lần thứ hai lên điểm đã chiếu không làm thay đổi điểm đó.

### Câu 6

Giả sử các cột của $B$ chỉ là một tập sinh phụ thuộc tuyến tính. Vì sao không thể mặc nhiên dùng $(B^\top B)^{-1}B^\top$?

A. Vì mọi ma trận chữ nhật đều có định thức bằng không.  
B. Vì phép chiếu chỉ áp dụng được cho ma trận vuông.  
C. Vì phần dư không thể trực giao với nhiều véc-tơ.  
D. Vì $B^\top B$ suy biến và nghịch đảo thông thường không tồn tại.  

**Đáp án:** D. **Giải thích:** Phụ thuộc tuyến tính giữa các cột làm Gram matrix $B^\top B$ suy biến; cần chọn cơ sở hoặc dùng giả nghịch đảo thích hợp.

### Câu 7

Giải thích ngắn vì sao phép chiếu trực giao lên một không gian con giữ lại véc-tơ gần nhất trong không gian con đó.

**Đáp án:** Điểm chiếu được chọn sao cho phần dư vuông góc với mọi hướng trong không gian con. Khi đó, theo định lý Pythagore, chọn một điểm khác trong không gian con sẽ tạo thêm thành phần sai khác và không thể có khoảng cách nhỏ hơn.

## 12. Tóm tắt kiến thức

- Tích vô hướng xác định góc; bằng không nghĩa là hai véc-tơ khác không trực giao.
- Cơ sở trực chuẩn gồm các véc-tơ đơn vị trực giao từng đôi.
- Phép chiếu trực giao tạo điểm gần nhất trong không gian con, với phần dư vuông góc không gian đó.
- Chiếu lên đường thẳng sinh bởi $b$ dùng $P=bb^\top/(b^\top b)$.
- Chiếu lên không gian cột của $B$ dẫn đến phương trình chuẩn; cần các cột độc lập để dùng nghịch đảo trong công thức cơ bản.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning: inner products, orthogonal projections.
- Chuỗi Fourier và phép chiếu trực giao.

## 14. Bài học tiếp theo

Tiếp tục với [Bù trực giao, phép chiếu và phép quay](./04-bu-truc-giao-phep-chieu-va-phep-quay.md) để mở rộng phép chiếu sang phần bù trực giao và các phép biến đổi hình học.
