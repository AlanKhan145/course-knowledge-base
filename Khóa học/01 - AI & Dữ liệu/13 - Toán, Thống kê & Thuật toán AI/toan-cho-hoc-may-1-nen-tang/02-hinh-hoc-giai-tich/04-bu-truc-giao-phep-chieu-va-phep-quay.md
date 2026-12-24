---
id: "toan-hoc-may--09"
title: "Bù trực giao, phép chiếu và phép quay"
description: "Giải thích bù trực giao, tính phép chiếu lên không gian con và không gian affine, trực chuẩn hóa Gram–Schmidt, và biểu diễn phép quay bằng ma trận."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "hinh-hoc-giai-tich", "phep-chieu", "phep-quay"]
objectives:
  - "Giải thích bù trực giao và điều kiện đặc trưng của hình chiếu trực giao."
  - "Tính hình chiếu lên không gian con và không gian affine bằng tọa độ hoặc ma trận."
  - "Thực hiện các bước Gram–Schmidt và nhận biết khi nào cần chuẩn hóa."
  - "Viết ma trận quay trong hai và ba chiều, đồng thời giải thích tính chất bảo toàn độ dài."
prerequisites:
  - "Góc, trực giao và cơ sở trực chuẩn"
assessment: true
---

# Bù trực giao, phép chiếu và phép quay

> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ cách tách một véc-tơ thành phần nằm trong không gian con và phần vuông góc với nó, rồi dùng phép chiếu để tìm xấp xỉ gần nhất. Ta cũng xây dựng cơ sở trực chuẩn và mô tả phép quay bằng ma trận.

## 1. Tổng quan

Bài trước, [Góc, trực giao và cơ sở trực chuẩn](./03-goc-truc-giao-va-co-so-truc-chuan.md), giới thiệu tích vô hướng, góc và tính vuông góc. Ở đây ta dùng các ý đó để tìm hình chiếu gần nhất của một véc-tơ lên một đường, mặt phẳng hoặc không gian con bất kỳ. Hình chiếu giúp xử lý hệ phương trình không có nghiệm chính xác và là nền tảng cho phương pháp bình phương tối thiểu. Sau đó, ta học cách tạo cơ sở trực giao từ một cơ sở bất kỳ và biểu diễn phép quay, một phép biến đổi bảo toàn độ dài và góc.

## 2. Mục tiêu học tập

- [ ] Giải thích bù trực giao và điều kiện đặc trưng của hình chiếu trực giao.
- [ ] Tính hình chiếu lên không gian con và không gian affine bằng tọa độ hoặc ma trận.
- [ ] Thực hiện các bước Gram–Schmidt và nhận biết khi nào cần chuẩn hóa.
- [ ] Viết ma trận quay trong hai và ba chiều, đồng thời giải thích tính chất bảo toàn độ dài.

## 3. Kiến thức cần chuẩn bị

Cần nhớ cách tính tích vô hướng, độ dài và kiểm tra hai véc-tơ vuông góc. Một véc-tơ $r$ vuông góc với mọi véc-tơ trong không gian con $U$ được gọi là thuộc **bù trực giao** (orthogonal complement) của $U$, ký hiệu $U^\perp$. Hình chiếu trực giao của $x$ lên $U$ là véc-tơ trong $U$ sao cho sai lệch $x-\pi_U(x)$ vuông góc với toàn bộ $U$.

## 4. Thử đoán trước

1. Nếu đã tìm được hình chiếu của $x$ lên $U$, điều gì phải đúng với véc-tơ sai lệch?
2. Nếu các cột của ma trận cơ sở đã trực chuẩn, phép tính hình chiếu còn cần nghịch đảo ma trận nào không?
3. Trong mặt phẳng, phép quay dương thường đi theo chiều kim đồng hồ hay ngược chiều kim đồng hồ?

## 5. Kiến thức cốt lõi

### 5.1. Bù trực giao và phép chiếu

Bù trực giao $U^\perp$ gồm mọi véc-tơ vuông góc với mọi véc-tơ của $U$. Trong không gian Euclid hữu hạn chiều, mỗi $x$ có thể viết duy nhất thành tổng $x=u+r$, với $u\in U$ và $r\in U^\perp$. Khi đó $u=\pi_U(x)$ là hình chiếu trực giao, còn $r=x-\pi_U(x)$ là sai lệch hoặc lỗi tái tạo. Hình chiếu là điểm trong $U$ gần $x$ nhất theo khoảng cách Euclid.

Giả sử các cột của $B\in\mathbb R^{n\times m}$ tạo thành một cơ sở của $U$. Viết hình chiếu dưới dạng $B\lambda$. Điều kiện sai lệch vuông góc với từng cột của $B$ cho phương trình chuẩn:
$$B^\top B\lambda=B^\top x.$$
Vì các cột độc lập tuyến tính nên $B^\top B$ khả nghịch. Do đó
$$\pi_U(x)=B(B^\top B)^{-1}B^\top x,\qquad P_\pi=B(B^\top B)^{-1}B^\top.$$
Ma trận $P_\pi$ biến mọi $x$ thành hình chiếu của nó.

| Tình huống | Công thức tiện dùng | Điều kiện |
|---|---|---|
| Cơ sở bất kỳ, ma trận cột $B$ | $P_\pi=B(B^\top B)^{-1}B^\top$ | Cột của $B$ độc lập |
| Cơ sở trực chuẩn | $P_\pi=BB^\top$ | $B^\top B=I$ |
| Một hướng sinh bởi véc-tơ $b$ | $P_\pi=\frac{bb^\top}{b^\top b}$ | $b\ne 0$ |

Ma trận chiếu có $P_\pi^2=P_\pi$: chiếu lần nữa không làm thay đổi kết quả. Nó cũng đối xứng, $P_\pi^\top=P_\pi$. Nếu cơ sở trực chuẩn, tọa độ của hình chiếu theo cơ sở là $\lambda=B^\top x$, tránh phải tính nghịch đảo.

### 5.2. Bình phương tối thiểu

Với hệ $Az=b$ không có nghiệm, $b$ không nằm trong không gian sinh bởi các cột của $A$. Ta chọn véc-tơ $Az$ gần $b$ nhất bằng cách chiếu $b$ lên không gian cột của $A$. Véc-tơ $z$ thu được là nghiệm **bình phương tối thiểu** (least-squares solution), vì nó làm nhỏ nhất bình phương độ dài sai lệch $\|Az-b\|^2$. Sai lệch này cũng gọi là lỗi tái tạo. Ý tưởng dùng lỗi tái tạo còn xuất hiện khi xây dựng phân tích thành phần chính (PCA). Một biến thể có thêm phạt lên độ lớn của hệ số là ridge; cách nhìn Bayes có thể suy ra một cách chặt chẽ dạng điều chuẩn này.

### 5.3. Trực chuẩn hóa Gram–Schmidt

**Trực chuẩn hóa Gram–Schmidt** (Gram–Schmidt orthogonalization) biến cơ sở $(b_1,\ldots,b_n)$ thành một cơ sở trực giao có cùng không gian sinh. Đặt $u_1=b_1$. Với từng $k=2,\ldots,n$, lấy
$$u_k=b_k-\pi_{\operatorname{span}(u_1,\ldots,u_{k-1})}(b_k).$$
Ta trừ khỏi $b_k$ phần đã nằm trong các hướng trước đó; phần còn lại vuông góc với các hướng ấy. Chuẩn hóa từng $u_k$ bằng cách chia cho $\|u_k\|$ sẽ cho cơ sở trực chuẩn. Với đầu vào là một cơ sở, các $u_k$ khác không.

### 5.4. Chiếu lên không gian affine

Không gian affine có dạng $L=x_0+U$: nó là không gian con $U$ được dời khỏi gốc đến điểm $x_0$. Để chiếu $x$ lên $L$, dời bài toán về gốc, chiếu lên $U$, rồi dời kết quả trở lại:
$$\pi_L(x)=x_0+\pi_U(x-x_0).$$
Khoảng cách đến $L$ bằng khoảng cách từ $x-x_0$ đến $U$:
$$d(x,L)=\|x-\pi_L(x)\|=d(x-x_0,U).$$

### 5.5. Ma trận quay

**Phép quay** (rotation) là ánh xạ tuyến tính quay quanh gốc; gốc được giữ cố định. Góc dương trong mặt phẳng theo quy ước là ngược chiều kim đồng hồ. Vì quay bảo toàn độ dài và góc, ma trận quay là ma trận trực giao. Trong $\mathbb R^2$, ảnh của hai véc-tơ cơ sở chuẩn tạo thành hai cột:
$$R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}.$$
Do đó $e_1$ biến thành $(\cos\theta,\sin\theta)^\top$, còn $e_2$ biến thành $(-\sin\theta,\cos\theta)^\top$. Hai ảnh vẫn độc lập và tạo thành một cơ sở mới. Chẳng hạn, quay góc $112.5^\circ$ cho ma trận xấp xỉ $\begin{bmatrix}-0.38&-0.92\\0.92&-0.38\end{bmatrix}$ (các số được làm tròn).

Trong $\mathbb R^3$, phép quay quanh một trục quay một mặt phẳng vuông góc với trục đó. Ba phép quay quanh các trục tọa độ là:
$$R_1(\theta)=\begin{bmatrix}1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{bmatrix},\quad
R_2(\theta)=\begin{bmatrix}\cos\theta&0&\sin\theta\\0&1&0\\-\sin\theta&0&\cos\theta\end{bmatrix},$$
$$R_3(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix}.$$
Quy ước chiều dương quanh trục trong không gian ba chiều được xác định bằng cách nhìn từ đầu trục hướng về gốc. Các phép quay hữu ích trong đồ họa máy tính và robot, chẳng hạn để định hướng khớp tay máy khi gắp hoặc đặt vật.

## 6. Giải thích chi tiết

Tại sao hình chiếu lại là điểm gần nhất? Với bất kỳ $v\in U$, ta có $x-v=(x-\pi_U(x))+ (\pi_U(x)-v)$. Hai thành phần vuông góc, nên định lý Pythagore cho $\|x-v\|^2=\|x-\pi_U(x)\|^2+\|\pi_U(x)-v\|^2$. Vế phải nhỏ nhất khi $v=\pi_U(x)$. Đây cũng giải thích vì sao kiểm tra véc-tơ sai lệch vuông góc là cách xác minh kết quả.

> [!TIP] Kiểm tra nhanh
> Sau khi tính hình chiếu, thử kiểm tra $B^\top(x-B\lambda)=0$. Đồng thời kiểm tra $P_\pi^2=P_\pi$ nếu đã lập ma trận chiếu.

Công thức $B(B^\top B)^{-1}B^\top$ cần các cột của $B$ độc lập. Nếu dùng một tập véc-tơ phụ thuộc, nghịch đảo không tồn tại; hãy rút gọn về một cơ sở trước. Với cơ sở trực chuẩn, $B^\top B=I$, nên công thức rút gọn thành $BB^\top$. Đây không chỉ là tiện tính: mỗi tọa độ $b_i^\top x$ đo thành phần của $x$ theo một hướng trực chuẩn.

> [!WARNING] Không nhầm
> Phép chiếu lên không gian con giữ kết quả trong $U$, nhưng không nhất thiết giữ độ dài ban đầu. Phép quay giữ độ dài và góc. Hình chiếu nói chung không phải phép quay.

Gram–Schmidt có thể bị ảnh hưởng bởi sai số làm tròn khi các véc-tơ gần phụ thuộc tuyến tính; phần dư khi trừ phép chiếu có thể rất nhỏ. Trong bài tính tay, hãy giữ phân số chính xác nếu có thể. Trong không gian với tích vô hướng khác tích vô hướng chuẩn, góc và khoảng cách phải được tính theo tích vô hướng đã định nghĩa, không tự động dùng công thức Euclid.

Trong không gian affine, $x_0$ là điểm đỡ, còn $U$ là không gian hướng. Chỉ trừ $x_0$ khỏi $x$ mà quên cộng lại sau khi chiếu sẽ cho điểm thuộc không gian con đã dời về gốc, không phải điểm trên $L$. Phép chiếu affine cũng là cách hình học để chuẩn bị cho khái niệm siêu phẳng phân tách trong các bài toán phân loại.

## 7. Ví dụ minh họa

Giả sử một mô hình cần xấp xỉ véc-tơ $x=(6,0,0)^\top$ bằng tổ hợp của hai hướng $b_1=(1,1,1)^\top$ và $b_2=(0,1,2)^\top$. Đặt
$$B=\begin{bmatrix}1&0\\1&1\\1&2\end{bmatrix}.$$
Hai cột độc lập nên tạo cơ sở cho không gian con $U$. Ta tính
$$B^\top B=\begin{bmatrix}3&3\\3&5\end{bmatrix},\qquad B^\top x=\begin{bmatrix}6\\0\end{bmatrix}.$$
Giải phương trình chuẩn $B^\top B\lambda=B^\top x$ được $\lambda=(5,-3)^\top$. Vì thế hình chiếu là
$$B\lambda=5b_1-3b_2=(5,2,-1)^\top.$$
Sai lệch từ hình chiếu đến $x$ là $x-\pi_U(x)=(1,-2,1)^\top$. Tích vô hướng của sai lệch với mỗi cột bằng $0$, xác nhận nó vuông góc với $U$. Độ dài lỗi tái tạo là $\sqrt{1^2+(-2)^2+1^2}=\sqrt6$.

Ma trận chiếu tính được là
$$P_\pi=\frac{1}{6}\begin{bmatrix}5&2&-1\\2&2&2\\-1&2&5\end{bmatrix}.$$
Áp dụng lên $(6,0,0)^\top$ cũng cho $(5,2,-1)^\top$. Ta còn có thể kiểm tra $P_\pi^2=P_\pi$. Véc-tơ chiếu vẫn nằm trong $\mathbb R^3$; để mô tả nó bên trong $U$ chỉ cần hai tọa độ $\lambda_1,\lambda_2$ theo cơ sở đã chọn.

## 8. Thực hành

Cho $L=x_0+U$, với $x_0=(1,0)^\top$, $U=\operatorname{span}((1,1)^\top)$ và $x=(3,1)^\top$. Hãy tìm hình chiếu của $x$ lên $L$ và khoảng cách từ $x$ đến $L$.

- [ ] Tính $x-x_0$.
- [ ] Chiếu véc-tơ đó lên hướng $(1,1)^\top$.
- [ ] Cộng lại $x_0$ và tính độ dài sai lệch.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $x-x_0=(2,1)^\top$. Hình chiếu lên hướng $(1,1)^\top$ là $\frac{(1,1)^\top(1,1)}{(1,1)^\top(1,1)}(1,1)^\top=(1.5,1.5)^\top$. Cộng lại điểm đỡ được $\pi_L(x)=(2.5,1.5)^\top$. Sai lệch là $(0.5,-0.5)^\top$, nên khoảng cách bằng $\sqrt{0.5}$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hình chiếu với véc-tơ tọa độ** — hình chiếu $B\lambda$ là véc-tơ trong không gian gốc; $\lambda$ chỉ là tọa độ theo cơ sở của $U$.
- **Nhầm phép chiếu với phép quay** — phép chiếu bỏ phần vuông góc, còn phép quay bảo toàn độ dài và góc.
- **Nhầm không gian affine với không gian con** — affine có thể không đi qua gốc; cần trừ điểm đỡ trước và cộng lại sau.
- **Nhầm trực giao với trực chuẩn** — trực giao chỉ yêu cầu tích vô hướng bằng không; trực chuẩn còn yêu cầu mỗi véc-tơ có độ dài một.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả hình chiếu trực giao bằng ý tưởng “điểm gần nhất”.
2. Vì sao véc-tơ sai lệch của phép chiếu phải thuộc bù trực giao?
3. Gram–Schmidt loại bỏ phần nào khỏi véc-tơ mới ở mỗi bước?
4. Ma trận quay trong mặt phẳng thể hiện ảnh của các véc-tơ cơ sở ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Véc-tơ $r=x-\pi_U(x)$ có quan hệ nào với không gian con $U$?

A. $r$ luôn nằm trong $U$  
B. $r$ vuông góc với mọi véc-tơ trong $U$  
C. $r$ luôn có độ dài bằng $1$  
D. $r$ song song với mọi véc-tơ trong $U$  

**Đáp án:** B. **Giải thích:** Sai lệch trực giao với không gian được chiếu; các lựa chọn khác không phải tính chất bắt buộc.

### Câu 2

Khi các cột của $B$ là cơ sở trực chuẩn của $U$, ma trận chiếu lên $U$ là gì?

A. $(B^\top B)^{-1}B$  
B. $B^\top B$  
C. $BB^\top$  
D. $B+B^\top$  

**Đáp án:** C. **Giải thích:** Khi đó $B^\top B=I$, nên công thức tổng quát rút gọn thành $BB^\top$.

### Câu 3

Phát biểu nào mô tả đúng nghiệm bình phương tối thiểu của hệ không có nghiệm chính xác?

A. Chọn $Az$ gần $b$ nhất trong không gian cột của $A$  
B. Chọn véc-tơ $z$ có mọi thành phần bằng nhau  
C. Chọn $Az$ vuông góc với mọi cột của $A$  
D. Thay $A$ bằng ma trận quay gần nhất  

**Đáp án:** A. **Giải thích:** Nghiệm tối thiểu hóa $\|Az-b\|^2$, tương đương chiếu $b$ lên không gian cột của $A$.

### Câu 4

Phép quay dương trong mặt phẳng theo quy ước chuẩn đi theo chiều nào?

A. Luôn theo chiều kim đồng hồ  
B. Chỉ có chiều xác định khi $\theta=0$  
C. Không có quy ước chung  
D. Ngược chiều kim đồng hồ  

**Đáp án:** D. **Giải thích:** Góc dương được quy ước quay ngược chiều kim đồng hồ quanh gốc.

### Câu 5

Phát biểu nào đúng về phép chiếu và phép quay? (chọn nhiều)

A. Phép chiếu trực giao có ma trận đối xứng  
B. Mọi phép chiếu đều bảo toàn độ dài  
C. Phép chiếu lặp lại cho cùng kết quả, tức $P_\pi^2=P_\pi$  
D. Phép quay bảo toàn độ dài và góc  

**Đáp án:** A, C, D. **Giải thích:** Ma trận chiếu trực giao đối xứng và lũy đẳng; phép quay bảo toàn độ dài, góc. Phép chiếu nói chung làm thay đổi độ dài.

### Câu 6

Đúng hay sai: Nếu không gian affine là $L=x_0+U$, có thể chiếu $x-x_0$ lên $U$ rồi cộng lại $x_0$ để được hình chiếu của $x$ lên $L$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Công thức là $\pi_L(x)=x_0+\pi_U(x-x_0)$.

### Câu 7

Mô tả ngắn cách Gram–Schmidt tạo véc-tơ trực giao thứ $k$ từ $b_k$.

**Đáp án:** Chiếu $b_k$ lên không gian sinh bởi các véc-tơ đã tạo trước đó, rồi lấy $b_k$ trừ đi hình chiếu ấy. Phần dư vuông góc với mọi véc-tơ trước đó.

## 12. Tóm tắt kiến thức

- Bù trực giao $U^\perp$ chứa các véc-tơ vuông góc với toàn bộ $U$; sai lệch của hình chiếu thuộc bù này.
- Với cơ sở cột $B$, phép chiếu là $B(B^\top B)^{-1}B^\top$; cơ sở trực chuẩn cho công thức $BB^\top$.
- Hình chiếu giải bài toán xấp xỉ gần nhất và dẫn đến nghiệm bình phương tối thiểu.
- Gram–Schmidt trừ các thành phần đã chiếu để tạo cơ sở trực giao; chuẩn hóa để được cơ sở trực chuẩn.
- Chiếu lên affine bằng cách dời về không gian hướng rồi dịch ngược lại.
- Ma trận quay trong $\mathbb R^2$ và các ma trận quay quanh trục trong $\mathbb R^3$ bảo toàn độ dài và góc.

## 13. Tài liệu tham khảo

- Toán cho học máy I: Nền tảng
- Hình học giải tích
- Phương pháp bình phương tối thiểu
- Trực chuẩn hóa Gram–Schmidt

## 14. Bài học tiếp theo

Học tiếp [Trực giác hình học và kiểm tra tính chất](./05-truc-giac-hinh-hoc-va-kiem-tra-tinh-chat.md) để luyện cách đọc ý nghĩa hình học và tự kiểm tra các tính chất vừa học.
