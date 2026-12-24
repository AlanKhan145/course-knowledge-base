---
id: "toan-hoc-may--04"
title: "Độc lập tuyến tính, cơ sở, hạng và ánh xạ tuyến tính"
description: "Nhận biết véc-tơ dư thừa, tìm cơ sở và hạng, đồng thời phân tích ảnh, hạt nhân và biểu diễn của ánh xạ tuyến tính."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "doc-lap-tuyen-tinh", "co-so", "anh-xa-tuyen-tinh"]
objectives:
  - "Giải thích và kiểm tra tính độc lập tuyến tính của một họ véc-tơ."
  - "Tìm cơ sở, số chiều, hạng, ảnh và hạt nhân bằng khử Gauss."
  - "Vận dụng định lý hạng-không gian-kernel để kiểm tra kết quả."
  - "Mô tả ma trận ánh xạ trong các cơ sở khác nhau và phân biệt ánh xạ tuyến tính với affine."
prerequisites:
  - "Không gian véc-tơ, không gian con và tổ hợp tuyến tính"
assessment: true
---

# Độc lập tuyến tính, cơ sở, hạng và ánh xạ tuyến tính
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách phát hiện véc-tơ dư thừa, chọn một bộ mô tả gọn cho không gian và đọc cấu trúc của phép biến đổi qua ma trận. Các ý này giúp ta hiểu số chiều thật sự của dữ liệu và những thông tin bị mất hoặc giữ lại khi biến đổi.

## 1. Tổng quan

Ở bài [Không gian véc-tơ, không gian con và tổ hợp tuyến tính](./03-khong-gian-vec-to-khong-gian-con-va-to-hop-tuyen.md), ta đã thấy một tập véc-tơ có thể sinh ra cả không gian bằng các tổ hợp tuyến tính. Nhưng một tập sinh có thể chứa véc-tơ thừa. Bài này dùng tính độc lập tuyến tính để loại phần thừa và khái niệm cơ sở để biểu diễn không gian bằng số tọa độ tối thiểu. Sau đó, ta nối cơ sở với hạng, ảnh và hạt nhân của ánh xạ tuyến tính, rồi xem tọa độ thay đổi thế nào khi đổi cơ sở.

## 2. Mục tiêu học tập

- [ ] Giải thích và kiểm tra tính độc lập tuyến tính của một họ véc-tơ.
- [ ] Tìm cơ sở, số chiều, hạng, ảnh và hạt nhân bằng khử Gauss.
- [ ] Vận dụng định lý hạng-không gian-kernel để kiểm tra kết quả.
- [ ] Mô tả ma trận ánh xạ trong các cơ sở khác nhau và phân biệt ánh xạ tuyến tính với affine.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ rằng tổ hợp tuyến tính của $v_1,\ldots,v_k$ có dạng $\sum_i \lambda_i v_i$, còn bao tuyến tính là tập mọi tổ hợp như vậy. Một hệ phương trình thuần nhất $Ax=0$ luôn có nghiệm không; các phép biến đổi sơ cấp trên hàng giữ nguyên tập nghiệm. Đây là công cụ chính để kiểm tra phụ thuộc, tìm hạt nhân và xác định hạng.

## 4. Thử đoán trước

1. Nếu một véc-tơ trong danh sách là tổ hợp của những véc-tơ còn lại, danh sách có độc lập không?
2. Ma trận có bốn cột nhưng hạng bằng hai có thể có bao nhiêu chiều tự do trong nghiệm của $Ax=0$?
3. Một phép quay quanh gốc tọa độ có phải ánh xạ tuyến tính không?

## 5. Kiến thức cốt lõi

### 5.1. Độc lập tuyến tính: có véc-tơ dư thừa không?

Họ véc-tơ $v_1,\ldots,v_k$ **độc lập tuyến tính** (linearly independent) nếu phương trình
$$\lambda_1v_1+\cdots+\lambda_kv_k=0$$
chỉ có nghiệm $\lambda_1=\cdots=\lambda_k=0$. Nếu tồn tại nghiệm với ít nhất một hệ số khác không, họ **phụ thuộc tuyến tính** (linearly dependent). Khi đó, ít nhất một véc-tơ có thể viết thành tổ hợp của những véc-tơ khác.

Đặt các véc-tơ làm cột của ma trận $A$. Kiểm tra độc lập bằng cách giải $A\lambda=0$. Khử Gauss cho biết cột nào là cột trụ. Mỗi cột không trụ được sinh bởi các cột trụ.

### 5.2. Cơ sở và số chiều

Một **cơ sở** (basis) của không gian là một họ vừa độc lập tuyến tính vừa sinh ra toàn bộ không gian. Mọi véc-tơ trong không gian có biểu diễn duy nhất theo cơ sở ấy. Số véc-tơ trong một cơ sở là **số chiều** (dimension), ký hiệu $\dim(V)$.

Ví dụ, cơ sở chuẩn của $\mathbb R^n$ gồm các véc-tơ có một tọa độ bằng một và phần còn lại bằng không. Trong một không gian con, ta thường ghép các véc-tơ sinh thành ma trận, khử Gauss, rồi giữ các cột trụ ban đầu làm cơ sở. Không lấy cột trụ của ma trận đã biến đổi làm cơ sở cho không gian cột ban đầu; các phép biến đổi hàng có thể đổi không gian cột.

### 5.3. Hạng, ảnh và hạt nhân

Với ma trận $A\in\mathbb R^{m\times n}$, ánh xạ $\Phi(x)=Ax$ đi từ $\mathbb R^n$ đến $\mathbb R^m$. **Ảnh** (image, range) là tập đầu ra có thể đạt tới:
$$\operatorname{Im}(\Phi)=\{Ax:x\in\mathbb R^n\}=\operatorname{span}(a_1,\ldots,a_n),$$
trong đó $a_i$ là các cột của $A$. Ảnh chính là không gian cột và là không gian con của $\mathbb R^m$. **Hạt nhân** (kernel, null space) gồm đầu vào bị đưa về véc-tơ không: $\ker(\Phi)=\{x:Ax=0\}$, là không gian con của $\mathbb R^n$.

**Hạng** (rank) là $\dim(\operatorname{Im}(\Phi))$, bằng số cột trụ. Định lý hạng-không gian-kernel (rank-nullity theorem) cho biết
$$\dim(\ker(\Phi))+\dim(\operatorname{Im}(\Phi))=\dim(V).$$
Với $A$ có $n$ cột, số chiều hạt nhân bằng $n-\operatorname{rank}(A)$. Ánh xạ là đơn ánh khi và chỉ khi hạt nhân chỉ có véc-tơ không. Nếu miền và đối miền có cùng số chiều hữu hạn, đơn ánh, toàn ánh và song ánh là tương đương.

### 5.4. Ánh xạ tuyến tính và ma trận

Ánh xạ $\Phi:V\to W$ tuyến tính nếu giữ phép cộng và nhân vô hướng: $\Phi(u+v)=\Phi(u)+\Phi(v)$ và $\Phi(\lambda u)=\lambda\Phi(u)$. Vì thế $\Phi(0_V)=0_W$. Với cơ sở có thứ tự $B=(b_1,\ldots,b_n)$ của $V$ và $C=(c_1,\ldots,c_m)$ của $W$, cột thứ $j$ của ma trận biểu diễn là tọa độ của $\Phi(b_j)$ theo $C$. Nếu $\hat x$ là tọa độ đầu vào theo $B$, thì tọa độ đầu ra $\hat y=A_\Phi\hat x$ theo $C$.

Các phép biến đổi tuyến tính quen thuộc trên mặt phẳng có thể quay, co giãn hoặc kết hợp phản xạ, quay và co giãn. Chẳng hạn ma trận quay góc $\pi/4$ là $\begin{bmatrix}\cos(\pi/4)&-\sin(\pi/4)\\\sin(\pi/4)&\cos(\pi/4)\end{bmatrix}$; ma trận $\begin{bmatrix}2&0\\0&1\end{bmatrix}$ kéo giãn tọa độ ngang gấp hai. Một ma trận tổng quát có thể kết hợp nhiều hiệu ứng.

### 5.5. Đổi cơ sở

Cùng một phép biến đổi có ma trận khác nhau khi cách ghi tọa độ thay đổi. Gọi $S$ là ma trận đổi tọa độ mới của miền về tọa độ cũ, và $T$ là ma trận đổi tọa độ mới của đối miền về tọa độ cũ. Khi đó
$$\widetilde A_\Phi=T^{-1}A_\Phi S.$$
Thứ tự thao tác từ phải sang trái: đổi tọa độ đầu vào bằng $S$, áp dụng $A_\Phi$, rồi đổi tọa độ đầu ra bằng $T^{-1}$. Các cột của $S$ là tọa độ các véc-tơ cơ sở mới theo cơ sở cũ; tương tự cho $T$. Cả hai khả nghịch vì đều đổi giữa hai cơ sở.

Hai ma trận chữ nhật tương đương nếu $\widetilde A=T^{-1}AS$ với $S,T$ khả nghịch. Hai ma trận vuông đồng dạng nếu có cùng một ma trận khả nghịch dùng ở hai phía: $\widetilde A=S^{-1}AS$. Ma trận đồng dạng luôn tương đương, nhưng điều ngược lại không nhất thiết. Với phép hợp thành $\Psi\circ\Phi$, ma trận là $A_\Psi A_\Phi$.

### 5.6. Không gian affine và phép affine

Một **không gian affine** là bản dịch $L=x_0+U=\{x_0+u:u\in U\}$ của không gian con $U$. $U$ là phương của không gian affine, còn $x_0$ là điểm đỡ. Nếu $x_0\notin U$, tập này không chứa véc-tơ không nên không phải không gian con. Đường thẳng có dạng $x_0+\lambda b$; mặt phẳng có dạng $x_0+\lambda_1b_1+\lambda_2b_2$. Trong $\mathbb R^n$, không gian affine chiều $n-1$ gọi là siêu phẳng. Nghiệm của hệ không thuần nhất $Ax=b$, nếu không rỗng, là không gian affine chiều $n-\operatorname{rank}(A)$; nghiệm của $Ax=0$ là trường hợp đặc biệt có điểm đỡ bằng không.

**Ánh xạ affine** có dạng $\varphi(x)=a+\Phi(x)$, với $\Phi$ tuyến tính và $a$ là véc-tơ tịnh tiến. Phép affine là hợp thành của phép tuyến tính với phép tịnh tiến; hợp thành các phép affine vẫn affine. Nếu song ánh, phép affine bảo toàn cấu trúc hình học, số chiều và tính song song. Tịnh tiến khác không thường làm ảnh của gốc không còn là gốc, vì vậy ánh xạ ấy không tuyến tính.

| Khái niệm | Câu hỏi cần hỏi | Dấu hiệu tính toán |
|---|---|---|
| Độc lập | Có tổ hợp không tầm thường bằng không không? | $A\lambda=0$ chỉ có nghiệm không |
| Cơ sở | Có vừa độc lập vừa sinh không? | Số véc-tơ bằng số chiều |
| Hạng | Ảnh có bao nhiêu chiều? | Số cột trụ |
| Hạt nhân | Đầu vào nào bị triệt tiêu? | Giải $Ax=0$ |

## 6. Giải thích chi tiết

Khử Gauss liên kết trực tiếp các khái niệm. Cột trụ cho biết số chiều không gian cột; biến tự do của hệ thuần nhất cho biết số chiều hạt nhân. Định lý hạng-không gian-kernel là phép kiểm tra chéo: tổng hai số chiều phải bằng số tọa độ đầu vào.

Tính tuyến tính cũng áp dụng cho các không gian hàm. Tích phân trên một khoảng cố định là tuyến tính vì tích phân giữ tổng và nhân vô hướng. Phép lấy đạo hàm từ các hàm khả vi liên tục sang hàm liên tục cũng tuyến tính. Ngược lại, $x\mapsto\cos x$ không tuyến tính: nó không đưa số không về không. Phép nhân véc-tơ bởi một ma trận cố định là tuyến tính; phép quay quanh gốc cũng vậy.

> [!TIP] Đọc cột ma trận
> Ảnh của từng véc-tơ cơ sở là một cột. Vì mọi đầu vào là tổ hợp của các véc-tơ cơ sở, tính tuyến tính cho phép tính đầu ra bằng đúng tổ hợp các cột đó.

> [!WARNING] Coi chừng chiều
> Với $A\in\mathbb R^{m\times n}$, hạt nhân nằm trong $\mathbb R^n$, còn ảnh nằm trong $\mathbb R^m$. Số chiều của chúng cộng lại bằng $n$, không phải $m$.

> [!NOTE] Đổi cơ sở
> Nếu tìm cột của ma trận đổi cơ sở, hãy biểu diễn véc-tơ cơ sở mới theo cơ sở cũ. Đảo chiều đổi tọa độ sẽ khiến dùng nhầm ma trận nghịch đảo.

## 7. Ví dụ minh họa

Giả sử một phép biến đổi nhận véc-tơ $x=(x_1,x_2,x_3,x_4)$ và trả về $(x_1+2x_2-x_3,\ x_1+x_4)$. Ma trận là
$$A=\begin{bmatrix}1&2&-1&0\\1&0&0&1\end{bmatrix}.$$

Để tìm ảnh, nhìn các cột: $a_1=(1,1)$ và $a_2=(2,0)$ độc lập vì định thức của ma trận hai cột này bằng $-2\ne0$. Chúng sinh $\mathbb R^2$, nên ảnh là $\mathbb R^2$ và hạng bằng hai.

Để tìm hạt nhân, giải $Ax=0$: $x_1+2x_2-x_3=0$ và $x_1+x_4=0$. Chọn $x_3=s$, $x_4=t$ tự do, suy ra $x_1=-t$, $x_2=(s+t)/2$. Do đó
$$x=s(0,1/2,1,0)+t(-1,1/2,0,1).$$
Hai véc-tơ sinh trong biểu diễn này độc lập, vậy hạt nhân có cơ sở gồm chúng và số chiều hai. Kiểm tra: $2+2=4$, đúng bằng số tọa độ đầu vào. Vì hạt nhân không chỉ có véc-tơ không, ánh xạ không đơn ánh. Vì ảnh bằng $\mathbb R^2$, ánh xạ toàn ánh.

## 8. Thực hành

Cho $A=\begin{bmatrix}1&2&3\\0&1&1\end{bmatrix}$, ánh xạ $\Phi(x)=Ax$ từ $\mathbb R^3$ đến $\mathbb R^2$.

- [ ] Tìm hạng và một cơ sở của ảnh.
- [ ] Giải $Ax=0$ và nêu một cơ sở của hạt nhân.
- [ ] Kiểm tra định lý hạng-không gian-kernel.
- [ ] Kết luận ánh xạ đơn ánh, toàn ánh hay cả hai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Cột đầu và cột hai độc lập, nên hạng là hai và ảnh là $\mathbb R^2$. Hệ cho $x_1+2x_2+3x_3=0$, $x_2+x_3=0$. Đặt $x_3=t$, ta được $x_2=-t$, $x_1=-t$, nên hạt nhân là $\operatorname{span}\{(-1,-1,1)\}$. Tổng chiều là $2+1=3$. Ánh xạ toàn ánh nhưng không đơn ánh.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tập sinh với cơ sở** — tập sinh có thể chứa véc-tơ thừa; cơ sở phải độc lập.
- **Nhầm hạng với số cột** — hạng là số cột trụ, có thể nhỏ hơn số cột.
- **Nhầm ảnh với hạt nhân** — ảnh nằm ở đối miền, hạt nhân nằm ở miền.
- **Nhầm tuyến tính với affine** — phép affine có thể tịnh tiến gốc; phép tuyến tính luôn giữ véc-tơ không.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả độc lập tuyến tính như cách phát hiện một véc-tơ thừa.
2. Vì sao cơ sở vừa phải sinh vừa phải độc lập?
3. Hạng và hạt nhân cho biết hai điều gì khác nhau về một ánh xạ?
4. Hãy giải thích bằng lời vì sao công thức đổi cơ sở có phép nhân ma trận ở thứ tự $T^{-1}AS$.

## 11. Câu hỏi ôn tập

### Câu 1

Điều kiện nào xác định một họ véc-tơ độc lập tuyến tính?

A. Chỉ tổ hợp với mọi hệ số bằng không mới cho véc-tơ không.  
B. Có ít nhất một véc-tơ khác véc-tơ không.  
C. Mọi véc-tơ đều có cùng số tọa độ.  
D. Họ véc-tơ sinh ra một không gian con bất kỳ.  

**Đáp án:** A. **Giải thích:** Đây là định nghĩa độc lập tuyến tính; các điều kiện còn lại không loại trừ quan hệ dư thừa.

### Câu 2

Ma trận $A$ có $n$ cột và hạng $r$. Số chiều của hạt nhân là bao nhiêu?

A. $m-r$, trong đó $m$ là số hàng.  
B. $n-r$.  
C. $r-n$.  
D. $n+r$.  

**Đáp án:** B. **Giải thích:** Định lý hạng-không gian-kernel cho $\dim(\ker A)+r=n$.

### Câu 3

Với $A\in\mathbb R^{m\times n}$, ảnh của ánh xạ $x\mapsto Ax$ là gì?

A. Tập nghiệm của $Ax=0$ trong $\mathbb R^n$.  
B. Không gian sinh bởi các hàng của $A$ trong $\mathbb R^n$.  
C. Không gian sinh bởi các cột của $A$ trong $\mathbb R^m$.  
D. Tập tất cả véc-tơ trong $\mathbb R^m$ bất kể $A$.  

**Đáp án:** C. **Giải thích:** Mọi $Ax$ là tổ hợp tuyến tính của các cột; các lựa chọn khác nhầm ảnh với hạt nhân hoặc không gian hàng.

### Câu 4

Chọn các phát biểu đúng về đổi cơ sở của ánh xạ $\Phi$ (chọn nhiều).

A. Ma trận mới có dạng $T^{-1}A_\Phi S$.  
B. Các cột của $S$ là tọa độ cơ sở mới của miền theo cơ sở cũ.  
C. Đổi cơ sở làm thay đổi chính véc-tơ hình học mà ta đang biểu diễn.  
D. $S$ và $T$ khả nghịch vì mỗi bên mô tả một cơ sở.  

**Đáp án:** A, B, D. **Giải thích:** Đổi cơ sở chỉ đổi biểu diễn tọa độ; các véc-tơ vẫn vậy.

### Câu 5

Đúng hay sai: Nếu một ánh xạ tuyến tính có hạt nhân chỉ gồm véc-tơ không thì ánh xạ đơn ánh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hai đầu vào có cùng ảnh thì hiệu của chúng thuộc hạt nhân; hạt nhân tầm thường buộc hai đầu vào bằng nhau.

### Câu 6

Một tập affine $x_0+U$ với $x_0\notin U$ có phải không gian con không?

A. Có, vì $U$ là không gian con.  
B. Có, miễn là $U$ có cơ sở.  
C. Không, vì tập ấy không chứa véc-tơ không.  
D. Không, vì mọi tập affine đều rỗng.  

**Đáp án:** C. **Giải thích:** Mọi không gian con phải chứa véc-tơ không; khi $x_0\notin U$, điểm không không thuộc $x_0+U$.

### Câu 7

Giải thích ngắn gọn vì sao phép $\varphi(x)=a+\Phi(x)$ là affine, và khi nào nó là tuyến tính.

**Đáp án:** Phép này gồm biến đổi tuyến tính rồi tịnh tiến bởi $a$. Nó tuyến tính khi $a=0$, vì khi đó nó giữ véc-tơ không.

## 12. Tóm tắt kiến thức

- Độc lập tuyến tính nghĩa là tổ hợp bằng không chỉ có nghiệm hệ số không; cơ sở là tập độc lập và sinh không gian.
- Hạng bằng số chiều ảnh, cũng là số cột trụ; hạt nhân là nghiệm của hệ thuần nhất.
- Tổng số chiều ảnh và hạt nhân bằng số chiều miền; hạt nhân tầm thường tương đương đơn ánh.
- Ma trận ánh xạ phụ thuộc cơ sở, với công thức đổi cơ sở $\widetilde A=T^{-1}AS$.
- Tập affine là bản dịch của không gian con; ánh xạ affine là tuyến tính cộng tịnh tiến.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning
- Linear Algebra Done Right
- Cơ sở, hạng và định lý hạng-không gian-kernel

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Đại số tuyến tính](./05-on-tap-dai-so-tuyen-tinh.md) để củng cố các phép tính và khái niệm cốt lõi trước khi chuyển sang hình học giải tích.
