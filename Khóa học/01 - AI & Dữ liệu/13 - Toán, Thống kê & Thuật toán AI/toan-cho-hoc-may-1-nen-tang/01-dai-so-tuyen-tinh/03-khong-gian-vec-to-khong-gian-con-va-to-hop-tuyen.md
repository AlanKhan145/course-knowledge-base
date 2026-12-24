---
id: "toan-hoc-may--03"
title: "Không gian véc-tơ, không gian con và tổ hợp tuyến tính"
description: "Nhận diện không gian véc-tơ và không gian con, biểu diễn véc-tơ bằng tổ hợp tuyến tính, đồng thời đọc ý nghĩa sơ bộ của cơ sở và hạng."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "khong-gian-vec-to", "to-hop-tuyen-tinh", "khong-gian-con"]
objectives:
  - "Giải thích được không gian véc-tơ và điều kiện để một tập là không gian con."
  - "Tính được tổ hợp tuyến tính và kiểm tra tính phụ thuộc tuyến tính bằng khử Gauss."
  - "Phân biệt tập sinh, cơ sở, số chiều và hạng ở mức nhập môn."
  - "Mô tả được vai trò của ánh xạ tuyến tính và tọa độ theo một cơ sở."
prerequisites:
  - "Ma trận, phép toán, nghịch đảo và nghiệm của hệ tuyến tính"
assessment: true
---

# Không gian véc-tơ, không gian con và tổ hợp tuyến tính
> [!SUMMARY] Tóm tắt nhanh
> Bài này mô tả các tập véc-tơ ổn định dưới phép cộng và nhân vô hướng, rồi chỉ ra cách kết hợp một số véc-tơ để tạo ra tập con mà chúng bao phủ. Các ý này giúp ta nhận ra cấu trúc và số hướng độc lập trong dữ liệu.

## 1. Tổng quan
Trong đại số tuyến tính, véc-tơ không chỉ là mũi tên mà còn có thể là hàng số, ma trận hoặc một đối tượng có phép cộng và nhân với số. Ta cần biết tập hợp nào vẫn giữ cấu trúc đó sau các phép toán. Từ đây, tổ hợp tuyến tính cho biết những véc-tơ nào có thể tạo ra một véc-tơ khác. Bài này đặt nền cho độc lập tuyến tính, cơ sở, hạng và ánh xạ tuyến tính ở bài kế tiếp.

## 2. Mục tiêu học tập
- [ ] Giải thích được không gian véc-tơ và điều kiện để một tập là không gian con.
- [ ] Tính được tổ hợp tuyến tính và kiểm tra tính phụ thuộc tuyến tính bằng khử Gauss.
- [ ] Phân biệt tập sinh, cơ sở, số chiều và hạng ở mức nhập môn.
- [ ] Mô tả được vai trò của ánh xạ tuyến tính và tọa độ theo một cơ sở.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Ma trận, phép toán, nghịch đảo và nghiệm của hệ tuyến tính](./02-ma-tran-phep-toan-nghich-dao-va-nghiem-cua-he-tuyen.md). Cần nhớ véc-tơ có thể cộng với véc-tơ cùng kích thước, và nhân với một số vô hướng. Hệ thuần nhất có dạng $Ax=0$; hệ không thuần nhất có dạng $Ax=b$.

## 4. Thử đoán trước
1. Nếu nhân mọi véc-tơ trong một tập với số bất kỳ, tập có nhất thiết còn nằm trong chính nó không?
2. Hai véc-tơ khác không nhưng cùng phương có thể tạo ra mặt phẳng không?
3. Một véc-tơ có thể có hai bộ tọa độ khác nhau khi đổi cơ sở không?

## 5. Kiến thức cốt lõi

### 5.1. Không gian véc-tơ
**Vector space** (không gian véc-tơ) là một tập $V$ có phép cộng véc-tơ và phép nhân vô hướng, tuân theo các quy tắc quen thuộc: cộng có giao hoán, kết hợp, có véc-tơ không và véc-tơ đối; phép nhân vô hướng phân phối và kết hợp đúng quy luật. Các số vô hướng ở đây thuộc $mathbb R$. Ví dụ, $mathbb R^n$ là không gian các bộ gồm $n$ số thực. Tập ma trận kích thước $m\times n$ cũng là không gian véc-tơ; có thể xếp các phần tử thành một véc-tơ độ dài $mn$, nên hai không gian này có cùng số chiều và có thể tương ứng tuyến tính một-một. Số phức cũng tạo thành không gian véc-tơ trên $mathbb R$ với phép cộng và nhân số thực thông thường.

Thông thường ta viết véc-tơ cột $x\in\mathbb R^n$. Hàng $x^\top$ là chuyển vị của nó. Hàng, cột và bộ số là những cách ghi khác nhau, nhưng không nên nhầm hàng với cột khi nhân ma trận.

### 5.2. Không gian con
**Vector subspace** (không gian con) $U\subseteq V$ là tập con không rỗng vẫn là không gian véc-tơ với các phép toán thừa hưởng từ $V$. Khi kiểm tra, chỉ cần xác nhận $0\in U$, đóng với nhân vô hướng và đóng với phép cộng. Các quy tắc giao hoán, kết hợp và phân phối đã đúng trong $V$ nên tự truyền sang $U$.

Không gian tầm thường là $V$ và tập chỉ có véc-tơ không $\{0\}$. Nghiệm của hệ thuần nhất $Ax=0$ luôn tạo thành không gian con của $\mathbb R^n$. Nghiệm của $Ax=b$ với $b\ne0$ không phải không gian con vì thường không chứa véc-tơ không. Giao của bất kỳ số lượng không gian con nào vẫn là không gian con.

### 5.3. Tổ hợp tuyến tính và bao tuyến tính
**Linear combination** (tổ hợp tuyến tính) của $x_1,\ldots,x_k$ là véc-tơ dạng $v=\lambda_1x_1+\cdots+\lambda_kx_k$, với các hệ số thực $\lambda_i$. Mọi véc-tơ đều tạo được véc-tơ không bằng cách chọn tất cả hệ số bằng 0.

**Span** (bao tuyến tính) của một tập là tập gồm mọi tổ hợp tuyến tính của các véc-tơ trong tập đó. Nếu mọi véc-tơ trong $V$ nằm trong bao này, tập đã cho là **generating set** (tập sinh) của $V$.

### 5.4. Độc lập, phụ thuộc và cơ sở
Các véc-tơ phụ thuộc tuyến tính nếu có một tổ hợp tuyến tính bằng 0 mà ít nhất một hệ số khác 0. Nếu chỉ có nghiệm hệ số toàn 0, chúng độc lập tuyến tính. Có đúng hai khả năng. Tập chứa véc-tơ 0 hoặc hai véc-tơ giống nhau chắc chắn phụ thuộc. Với các véc-tơ đều khác 0, một véc-tơ là tổ hợp của những véc-tơ còn lại khi và chỉ khi cả tập phụ thuộc.

**Basis** (cơ sở) là tập sinh độc lập tuyến tính. Nó vừa sinh được toàn không gian, vừa không có véc-tơ dư thừa; thêm véc-tơ mới vào một cơ sở sẽ gây phụ thuộc. Mọi véc-tơ có biểu diễn duy nhất theo cơ sở. Cơ sở chuẩn của $\mathbb R^3$ gồm ba véc-tơ đơn vị theo ba trục, nhưng một không gian có thể có nhiều cơ sở khác nhau.

### 5.5. Số chiều và hạng
**Dimension** (số chiều) là số véc-tơ trong một cơ sở của không gian hữu hạn chiều, tức số hướng độc lập. Nó không phải số phần tử bên trong một véc-tơ: chẳng hạn $\operatorname{span}\{(0,1)^\top\}$ là không gian một chiều dù véc-tơ có hai tọa độ. Với không gian con $U\subseteq V$, $\dim(U)\leq\dim(V)$; bằng nhau khi và chỉ khi $U=V$.

**Rank** (hạng) của ma trận là số cột độc lập, bằng số hàng độc lập. Cột của $A\in\mathbb R^{m\times n}$ sinh một không gian con của $\mathbb R^m$ có số chiều bằng hạng. Hàng sinh không gian con của $\mathbb R^n$ cũng có số chiều bằng hạng. Ma trận vuông cấp $n$ khả nghịch khi và chỉ khi hạng bằng $n$. Ma trận đủ hạng có hạng $\min(m,n)$; nếu thấp hơn, nó thiếu hạng.

| Khái niệm | Câu hỏi cần trả lời | Cách nhận biết |
|---|---|---|
| Tập sinh | Có tạo được mọi véc-tơ cần thiết không? | Mọi véc-tơ là tổ hợp tuyến tính |
| Độc lập | Có véc-tơ dư thừa không? | $\sum_i\lambda_i x_i=0$ chỉ có nghiệm 0 |
| Cơ sở | Vừa đủ sinh, không dư thừa? | Tập sinh và độc lập |
| Hạng | Có bao nhiêu cột/hàng độc lập? | Đếm pivot sau khử Gauss |

### 5.5a. Đọc cơ sở và hạng qua ví dụ
Trong $\mathbb R^4$, ba véc-tơ $(1,2,-3,4)^\top$, $(1,1,0,2)^\top$, $(-1,-2,1,1)^\top$ độc lập: khử ma trận cột cho ba pivot. Ngược lại, nếu bốn véc-tơ $x_1=b_1-2b_2+b_3-b_4$, $x_2=-4b_1-2b_2+4b_4$, $x_3=2b_1+3b_2-b_3-3b_4$, $x_4=17b_1-10b_2+11b_3+b_4$ được viết theo bộ độc lập $b_1,\ldots,b_4$, các cột hệ số là $(1,-2,1,-1)^\top$, $(-4,-2,0,4)^\top$, $(2,3,-1,-3)^\top$, $(17,-10,11,1)^\top$. Khử cho thấy cột cuối bằng $-7$ lần cột đầu, $-15$ lần cột thứ hai và $-18$ lần cột thứ ba; vì vậy $x_1,\ldots,x_4$ phụ thuộc.

Trong $\mathbb R^4$, một tập ba véc-tơ có thể độc lập mà chưa sinh toàn không gian: chẳng hạn $(1,2,3,4)^\top$, $(2,-1,0,2)^\top$, $(1,1,0,-4)^\top$ không thể sinh $(1,0,0,0)^\top$. Ví dụ này phân biệt “độc lập” với “là cơ sở”. Một bộ sinh có thể thừa véc-tơ; khử ma trận gồm các véc-tơ sinh làm cột, rồi lấy các cột pivot ban đầu để có cơ sở. Với các cột $(1,2,-1,-1,-1)^\top$, $(2,-1,1,2,-2)^\top$, $(3,-4,3,5,-3)^\top$, $(-1,8,-5,-6,1)^\top$, pivot là cột 1, 2 và 4; do đó ba véc-tơ tương ứng là cơ sở của không gian con chúng sinh.

Hạng của ma trận bằng hạng của ma trận chuyển vị. Không gian nghiệm thuần nhất $Ax=0$ (kernel/null space) có số chiều $n-\operatorname{rk}(A)$. Hạng đầy đủ và khả nghịch đã nêu ở trên. Một ma trận ví dụ $\begin{bmatrix}1&0&1\\0&1&1\\0&0&0\end{bmatrix}$ có hạng 2; ma trận $\begin{bmatrix}1&2&1\\-2&-3&1\\3&5&0\end{bmatrix}$ cũng có hạng 2 sau khử. Các cột của ma trận thứ nhất sinh một không gian con hai chiều.
### 5.6. Ánh xạ tuyến tính và tọa độ
**Linear mapping** (ánh xạ tuyến tính) $\Phi:V\to W$ giữ phép cộng và nhân vô hướng: $\Phi(\lambda x+\psi y)=\lambda\Phi(x)+\psi\Phi(y)$. Ánh xạ đơn ánh có $\Phi(x)=\Phi(y)$ kéo theo $x=y$; toàn ánh nếu ảnh của cả miền bằng $W$; song ánh nếu vừa đơn ánh vừa toàn ánh. Đẳng cấu là ánh xạ tuyến tính song ánh giữa hai không gian; tự đồng cấu đi từ $V$ vào chính $V$; tự đẳng cấu là tự đồng cấu song ánh. Ánh xạ đồng nhất gửi mỗi $x$ về chính nó. Hợp của hai ánh xạ tuyến tính là tuyến tính; ánh xạ ngược của đẳng cấu cũng là đẳng cấu; tổng và bội vô hướng của hai ánh xạ tuyến tính cùng miền, cùng đích vẫn tuyến tính.

**Coordinate vector** (véc-tơ tọa độ) ghi hệ số của một véc-tơ theo một cơ sở có thứ tự. Đổi cơ sở có thể đổi tọa độ dù véc-tơ hình học không đổi. Ma trận của ánh xạ tuyến tính theo hai cơ sở được lập bằng cách đặt tọa độ ảnh của từng véc-tơ cơ sở vào các cột tương ứng.

```mermaid
flowchart LR
A["Chọn véc-tơ"] --> B["Lập ma trận cột"]
B --> C["Khử Gauss"]
C --> D["Đọc pivot"]
D --> E["Độc lập, cơ sở, hạng"]
```

Một cơ sở chuẩn là $(e_1,e_2,e_3)$ trong $\mathbb R^3$; các cơ sở khác cũng được phép nếu độc lập và sinh đủ. Chẳng hạn hai véc-tơ cơ sở $(1,-1)^\top,(1,1)^\top$ biểu diễn $(2,3)^\top$ thành $-\frac12(1,-1)^\top+\frac52(1,1)^\top$. Cùng véc-tơ ấy có tọa độ $(2,3)^\top$ theo cơ sở chuẩn. Tương tự, một hình minh họa khác có véc-tơ tọa độ $(2,2)^\top$ theo cơ sở chuẩn và xấp xỉ $(1.09,0.72)^\top$ theo cơ sở $(b_1,b_2)$.

Ánh xạ $\Phi:\mathbb R^2\to\mathbb C$, $\Phi(x_1,x_2)=x_1+ix_2$, bảo toàn cộng và nhân vô hướng thực; cách viết số phức như cặp số thực vì thế tương thích với cấu trúc tuyến tính. Hai không gian hữu hạn chiều đẳng cấu khi và chỉ khi chúng có cùng số chiều; do đó ma trận $m\times n$ và véc-tơ độ dài $mn$ có thể đổi qua lại bằng một ánh xạ tuyến tính song ánh. Với cơ sở có thứ tự $B=(b_1,\ldots,b_n)$, thứ tự là thiết yếu; $B$ là cách ghi bộ có thứ tự, $\{b_i\}$ là tập không thứ tự, còn $[b_1,\ldots,b_n]$ là ma trận cột. Ánh xạ gửi véc-tơ chuẩn $e_i$ thành $b_i$ là đẳng cấu. Ma trận của ánh xạ $\Phi:V\to W$ theo cơ sở đầu $B$ và cơ sở đích $C$ có cột thứ $j$ là tọa độ của $\Phi(b_j)$ theo $C$.
## 6. Giải thích chi tiết

### Kiểm tra không gian con
Điều kiện đóng nghĩa là mọi phép toán hợp lệ bên trong tập vẫn đưa ta về tập đó. Một đường thẳng qua gốc tọa độ trong $\mathbb R^2$ là không gian con: cộng hai điểm trên đường vẫn ở đường, nhân với số vẫn ở đường. Một đường thẳng không qua gốc thất bại ngay vì không chứa 0. Các miền A và C trong hình minh họa kinh điển bị hở dưới phép toán; miền B thiếu gốc; chỉ miền D là không gian con.

> [!TIP] Kiểm tra nhanh
> Bắt đầu bằng véc-tơ không. Nếu tập không chứa 0, dừng: đó không phải không gian con. Sau đó kiểm tra một véc-tơ tổng quát và một hệ số vô hướng tùy ý.

Với hệ $Ax=0$, nếu $x,y$ là nghiệm thì $A(x+y)=Ax+Ay=0$; nếu $\lambda$ là số thực thì $A(\lambda x)=\lambda Ax=0$. Nghiệm vì vậy đóng. Trái lại, hệ không thuần nhất có $A0=0\ne b$, nên 0 không là nghiệm khi $b\ne0$.

### Kiểm tra độc lập
Xếp véc-tơ thành các cột của ma trận rồi khử Gauss. Cột pivot cho biết véc-tơ độc lập với các cột trước đó; cột không pivot là tổ hợp của các cột pivot đứng trước. Nếu mọi cột đều pivot thì cả tập độc lập. Ví dụ dạng bậc thang $\begin{bmatrix}1&3&0\\0&0&2\end{bmatrix}$ có cột pivot thứ nhất và thứ ba; cột thứ hai bằng ba lần cột thứ nhất.

Một ví dụ địa lý làm rõ sự dư thừa: coi mặt phẳng là bản đồ phẳng và bỏ qua độ cao, độ cong Trái Đất. Từ Nairobi có thể mô tả Kigali bằng véc-tơ đi 506 km Tây Bắc đến Kampala rồi 374 km Tây Nam. Mô tả thêm “751 km về phía Tây” không cần thiết: véc-tơ thứ ba là tổ hợp của hai véc-tơ đầu (các hướng và khoảng cách được xấp xỉ). Hai hướng đầu độc lập, nhưng thêm véc-tơ thứ ba làm cả bộ phụ thuộc.

> [!WARNING] Chú ý thứ tự cột
> Khử Gauss giữ thông tin quan hệ tuyến tính, nhưng cột pivot được nhận diện theo thứ tự các véc-tơ đã xếp. Hãy lấy véc-tơ gốc ở các cột pivot của ma trận ban đầu làm cơ sở, không đọc các cột của ma trận sau khử như véc-tơ ban đầu.

Nếu $x_j=B\lambda_j$ với $B$ có cột là các véc-tơ độc lập $b_1,\ldots,b_k$, thì $m$ véc-tơ $x_1,\ldots,x_m$ độc lập đúng khi các véc-tơ hệ số $\lambda_1,\ldots,\lambda_m$ độc lập. Do đó, hơn $k$ tổ hợp của $k$ véc-tơ luôn phụ thuộc.

## 7. Ví dụ minh họa
Giả sử một nhóm đặc trưng gồm ba véc-tơ trong $\mathbb R^4$: $x_1=(1,2,-3,4)^\top$, $x_2=(1,1,0,2)^\top$ và $x_3=(-1,-2,1,1)^\top$. Muốn biết chúng độc lập, ta giải $\lambda_1x_1+\lambda_2x_2+\lambda_3x_3=0$, tương đương khử ma trận cột
$$A=\begin{bmatrix}1&1&-1\\2&1&-2\\-3&0&1\\4&2&1\end{bmatrix}.$$
Khử Gauss cho dạng bậc thang có pivot ở cả ba cột (chẳng hạn các hàng khác 0 lần lượt có dạng $(1,1,-1)$, $(0,1,0)$, $(0,0,1)$). Vì không có cột không pivot, nghiệm chỉ có $\lambda_1=\lambda_2=\lambda_3=0$. Ba véc-tơ độc lập; chúng chưa thể là cơ sở của $\mathbb R^4$ vì chỉ có ba véc-tơ nên không sinh được toàn bộ không gian bốn chiều.

Một hệ quả dùng được ngay: hệ $Ax=b$ có nghiệm khi và chỉ khi $\operatorname{rk}(A)=\operatorname{rk}([A\mid b])$. Không gian nghiệm của $Ax=0$ có số chiều $n-\operatorname{rk}(A)$, thường gọi là kernel hay null space. Hai ma trận nhỏ sau đều có hạng 2: $\begin{bmatrix}1&0&1\\0&1&1\\0&0&0\end{bmatrix}$; và $\begin{bmatrix}1&2&1\\-2&-3&1\\3&5&0\end{bmatrix}$ sau khử có hai hàng độc lập.

## 8. Thực hành
Cho $u=(1,2)^\top$, $v=(2,4)^\top$, và $U=\{(x,y)^\top:y=2x\}$. Hãy xét độc lập của $u,v$, kiểm tra $U$ là không gian con, rồi xác định $\operatorname{span}\{u,v\}$.

- [ ] Viết một quan hệ tuyến tính không tầm thường giữa $u,v$.
- [ ] Kiểm tra véc-tơ không, phép cộng và nhân vô hướng đối với $U$.
- [ ] Nêu một véc-tơ bất kỳ trong bao tuyến tính của $u,v$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $v=2u$, nên $u,v$ phụ thuộc tuyến tính. Tập $U$ chứa $(0,0)$; tổng của $(x_1,2x_1)$ và $(x_2,2x_2)$ vẫn có dạng $(x_1+x_2,2(x_1+x_2))$; nhân vô hướng cũng giữ dạng ấy. Vậy $U$ là không gian con. Cả $u$ lẫn $v$ nằm trên đường $y=2x$, và $v$ là bội của $u$, nên $\operatorname{span}\{u,v\}=U$.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tập con với không gian con** — tập con còn phải chứa 0 và đóng dưới cộng, nhân vô hướng.
- **Nhầm nghiệm bất kỳ của hệ với không gian con** — chỉ nghiệm hệ thuần nhất chắc chắn là không gian con.
- **Nhầm số chiều với số tọa độ** — số chiều đếm véc-tơ cơ sở, không đếm thành phần của một véc-tơ.
- **Nhầm cột pivot sau khử với véc-tơ cơ sở gốc** — pivot chỉ vị trí; chọn cột tương ứng trong ma trận ban đầu.

## 10. Giải thích bằng lời của bạn
1. Vì sao không gian con cần chứa véc-tơ không?
2. Tổ hợp tuyến tính cho biết điều gì về khả năng tạo một véc-tơ?
3. Nêu khác biệt giữa tập sinh và cơ sở.
4. Vì sao hạng không vượt quá số hàng hoặc số cột?

## 11. Câu hỏi ôn tập

### Câu 1
Điều kiện nào đủ để một tập con $U$ của không gian véc-tơ là không gian con?

A. Chứa một véc-tơ khác không và đóng dưới phép trừ.  
B. Chứa véc-tơ không, đóng dưới cộng và nhân với mọi số thực.  
C. Chứa hữu hạn véc-tơ và đóng dưới nhân vô hướng.  
D. Có ít nhất một cơ sở được chọn trước.  

**Đáp án:** B. **Giải thích:** Các điều kiện này bảo đảm tập không rỗng và đóng dưới hai phép toán; các tính chất còn lại thừa hưởng từ không gian lớn.

### Câu 2
Tổ hợp tuyến tính của $x_1,\ldots,x_k$ có dạng nào?

A. Tích từng tọa độ tương ứng của các véc-tơ.  
B. Tổng các véc-tơ, mỗi véc-tơ dùng đúng một lần.  
C. Tổng các véc-tơ nhân với hệ số vô hướng.  
D. Hiệu của hai véc-tơ bất kỳ trong không gian.  

**Đáp án:** C. **Giải thích:** Tổ hợp tuyến tính là $\sum_i\lambda_i x_i$ với hệ số vô hướng, có thể bằng 0.

### Câu 3
Đâu là mô tả đúng về tập nghiệm của $Ax=b$ khi $b\ne0$?

A. Không là không gian con vì không chứa véc-tơ không.  
B. Luôn là không gian con vì $A$ là ma trận.  
C. Là không gian con khi $A$ có đủ hạng.  
D. Là không gian con khi hệ có nghiệm duy nhất.  

**Đáp án:** A. **Giải thích:** $A0=0$ khác $b$, nên véc-tơ không không thuộc tập nghiệm.

### Câu 4
Đúng hay sai: Nhận định sau đúng hay sai: Nếu tập véc-tơ có một véc-tơ bằng 0 thì tập đó phụ thuộc tuyến tính.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chọn hệ số 1 cho véc-tơ không và 0 cho các véc-tơ còn lại tạo ra quan hệ không tầm thường bằng 0.

### Câu 5
Đâu là hệ quả của việc khử Gauss một ma trận có cột véc-tơ?

A. Mỗi cột không pivot luôn độc lập với mọi cột khác.  
B. Các cột pivot xác định những véc-tơ độc lập theo thứ tự cột.  
C. Cột cuối luôn là tổ hợp của các cột đứng trước.  
D. Số pivot luôn bằng số hàng của ma trận.  

**Đáp án:** B. **Giải thích:** Cột pivot đánh dấu các véc-tơ độc lập; cột không pivot phụ thuộc vào các cột pivot đứng trước.

### Câu 6
Một cơ sở của không gian $V$ có đặc điểm nào? (chọn nhiều)

A. Là tập sinh của $V$.  
B. Có thể chứa véc-tơ không nếu vẫn sinh được $V$.  
C. Là tập độc lập tuyến tính.  
D. Mọi véc-tơ có biểu diễn duy nhất theo cơ sở.  

**Đáp án:** A, C, D. **Giải thích:** Cơ sở vừa sinh vừa độc lập, nên biểu diễn là duy nhất; véc-tơ không khiến tập phụ thuộc.

### Câu 7
Một ma trận $m\times n$ đủ hạng có hạng bằng bao nhiêu?

A. $m+n$.  
B. $mn$.  
C. $m-n$.  
D. $\min(m,n)$.  

**Đáp án:** D. **Giải thích:** Hạng tối đa bị chặn bởi cả số hàng và số cột, nên bằng giá trị nhỏ hơn.

### Câu 8
Vì sao cùng một véc-tơ có thể có tọa độ khác khi dùng hai cơ sở khác nhau?

**Đáp án:** Tọa độ là các hệ số dùng để ghép véc-tơ cơ sở đã chọn. Đổi cơ sở làm thay đổi các véc-tơ dùng để ghép, nên hệ số biểu diễn có thể khác dù véc-tơ ban đầu không đổi.

## 12. Tóm tắt kiến thức
- Không gian con chứa véc-tơ không và đóng dưới cộng, nhân vô hướng.
- Tổ hợp tuyến tính là tổng có hệ số; bao tuyến tính gồm mọi tổ hợp của tập véc-tơ.
- Độc lập nghĩa là phương trình tổ hợp bằng 0 chỉ có nghiệm hệ số toàn 0.
- Cơ sở vừa độc lập vừa sinh; số véc-tơ cơ sở là số chiều.
- Hạng đếm số cột độc lập, bằng số hàng độc lập và có thể đọc bằng pivot.
- Ánh xạ tuyến tính giữ phép cộng, nhân vô hướng; tọa độ phụ thuộc cơ sở.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning; Đại số tuyến tính; Không gian véc-tơ và ánh xạ tuyến tính.

## 14. Bài học tiếp theo
Học [Độc lập tuyến tính, cơ sở, hạng và ánh xạ tuyến tính](./04-doc-lap-tuyen-tinh-co-so-hang-va-anh-xa-tuyen-tinh.md) để rèn sâu cách xác định cơ sở, số chiều và biểu diễn ánh xạ bằng ma trận.
