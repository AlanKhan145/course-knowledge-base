---
id: "toan-hoc-may--07"
title: "Tích vô hướng, độ dài và khoảng cách"
description: "Tính tích vô hướng, độ dài và khoảng cách trong các chuẩn khác nhau, đồng thời giải thích quan hệ của chúng với góc và trực giao."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "hinh-hoc-giai-tich", "tich-vo-huong", "khoang-cach"]
objectives:
  - "Giải thích cách tích vô hướng sinh ra độ dài và khoảng cách."
  - "Tính và so sánh tích vô hướng, độ dài, khoảng cách trong ví dụ hữu hạn chiều."
  - "Phân biệt metric với tích vô hướng và nêu ba tính chất của metric."
  - "Mô tả cách tích phân mở rộng tích vô hướng cho hàm số."
prerequisites:
  - "Chuẩn và cách đo độ lớn của véc-tơ"
assessment: true
---

# Tích vô hướng, độ dài và khoảng cách
> [!SUMMARY] Tóm tắt nhanh
> Tích vô hướng đo mức độ hai véc-tơ cùng hướng và tạo ra độ dài, từ đó tạo ra khoảng cách. Chọn tích vô hướng khác có thể làm thay đổi hình học mà ta đo được, vì vậy cần đọc công thức cùng với cách đo.

## 1. Tổng quan

Ở bài [Chuẩn và cách đo độ lớn của véc-tơ](./01-chuan-va-cach-do-do-lon-cua-vec-to.md), ta đã gặp nhiều cách đo độ lớn của véc-tơ. Bài này tập trung vào cách một tích vô hướng xác định độ dài và khoảng cách. Từ cùng một công thức tích vô hướng, ta cũng có thể định nghĩa góc và trực giao; các ý đó giúp kết nối đại số với hình học. Cuối bài, ta mở rộng ý tưởng từ véc-tơ hữu hạn chiều sang hàm số, nơi tổng các thành phần được thay bằng tích phân.

## 2. Mục tiêu học tập

- [ ] Giải thích cách tích vô hướng sinh ra độ dài và khoảng cách.
- [ ] Tính và so sánh tích vô hướng, độ dài, khoảng cách trong ví dụ hữu hạn chiều.
- [ ] Phân biệt metric với tích vô hướng và nêu ba tính chất của metric.
- [ ] Mô tả cách tích phân mở rộng tích vô hướng cho hàm số.

## 3. Kiến thức cần chuẩn bị

Nên nhớ chuẩn là một cách gán độ lớn không âm cho véc-tơ, và chuẩn bằng 0 chỉ khi véc-tơ không. Với tích vô hướng chuẩn trong $\mathbb{R}^n$, $\langle x,y\rangle=x^\top y=\sum_i x_i y_i$. Hiệu $x-y$ là véc-tơ đi từ điểm $y$ đến điểm $x$.

## 4. Thử đoán trước

1. Nếu $x=(1,1)$, độ dài Euclid của $x$ có bằng tổng hai tọa độ không?
2. Nếu đổi tích vô hướng, khoảng cách giữa cùng hai véc-tơ có thể đổi không?
3. Hai véc-tơ có trực giao theo một tích vô hướng thì có nhất thiết trực giao theo mọi tích vô hướng không?

## 5. Kiến thức cốt lõi

### 5.1. Tích vô hướng tạo ra độ dài

**Inner product** (tích vô hướng) là phép kết hợp hai véc-tơ để cho ra một số, thỏa các tính chất như tuyến tính, đối xứng và xác định dương. Từ nó, **norm** (chuẩn) do tích vô hướng sinh ra được định nghĩa bởi
$$\|x\|=\sqrt{\langle x,x\rangle}.$$
Căn bậc hai là cần thiết vì bình phương độ dài bằng $\langle x,x\rangle$. Với tích vô hướng chấm, $\|x\|_2=\sqrt{\sum_i x_i^2}$.

Ví dụ tính tay: nếu $x=(1,1)$ thì tích vô hướng chấm cho $\langle x,x\rangle=1+1=2$, nên $\|x\|_2=\sqrt2$.

### 5.2. Tích vô hướng có thể thay đổi hình học

Trong không gian hữu hạn chiều, một cách tạo tích vô hướng phổ biến là $\langle x,y\rangle_A=x^\top Ay$, với $A$ đối xứng xác định dương. Chọn $A$ khác nhau thì độ dài và khoảng cách có thể khác nhau.

Xét $A=\begin{bmatrix}1&-1/2\\-1/2&1\end{bmatrix}$. Khi $x=(1,1)$, $\langle x,x\rangle_A=1-1+1=1$, nên độ dài theo tích vô hướng này bằng $1$, ngắn hơn $\sqrt2$ theo tích vô hướng chấm. Ở đây hai tọa độ cùng dấu làm số hạng chéo âm; nói chung, với ma trận này, tích vô hướng của một véc-tơ với chính nó nhỏ hơn chuẩn chấm khi hai tọa độ cùng dấu và tích của chúng dương, còn lớn hơn khi tích âm. Ma trận xác định dương bảo đảm kết quả vẫn dương với véc-tơ khác 0.

### 5.3. Khoảng cách và metric

**Distance** (khoảng cách) do chuẩn sinh ra là
$$d(x,y)=\|x-y\|.$$
Nếu chuẩn được sinh bởi tích vô hướng chấm, ta có **Euclidean distance** (khoảng cách Euclid), $d_2(x,y)=\sqrt{\sum_i(x_i-y_i)^2}$. Khoảng cách Euclid là khoảng cách giữa hai điểm theo đường thẳng trong không gian Euclid.

Một **metric** (hàm khoảng cách) là ánh xạ $d:V\times V\to\mathbb{R}$ thỏa các tính chất sau:

| Tính chất | Điều kiện | Cách hiểu |
|---|---|---|
| Xác định dương | $d(x,y)\ge 0$ và $d(x,y)=0\Leftrightarrow x=y$ | Khoảng cách không âm; chỉ điểm trùng nhau mới cách 0 |
| Đối xứng | $d(x,y)=d(y,x)$ | Đổi thứ tự hai điểm không đổi khoảng cách |
| Bất đẳng thức tam giác | $d(x,z)\le d(x,y)+d(y,z)$ | Đi vòng qua $y$ không ngắn hơn đi thẳng |

Không phải metric nào cũng cần bắt nguồn từ tích vô hướng; chỉ cần một chuẩn là đủ để đặt $d(x,y)=\|x-y\|$. Tuy vậy, nếu chuẩn được sinh bởi tích vô hướng thì lựa chọn tích vô hướng sẽ ảnh hưởng khoảng cách. Tích vô hướng lớn thường biểu thị hai véc-tơ cùng hướng mạnh hơn, còn metric nhỏ biểu thị hai điểm gần nhau: hai đại lượng có vai trò khác nhau.

### 5.4. Từ độ dài đến góc và trực giao

Bất đẳng thức Cauchy–Schwarz cho $|\langle x,y\rangle|\le\|x\|\|y\|$. Với $x,y\ne0$, tỉ số $\langle x,y\rangle/(\|x\|\|y\|)$ nằm trong $[-1,1]$, nên xác định duy nhất góc $\omega\in[0,\pi]$ qua
$$\cos\omega=\frac{\langle x,y\rangle}{\|x\|\|y\|}.$$
Góc nhỏ biểu thị hướng gần nhau. Chẳng hạn, với tích vô hướng chấm, véc-tơ $y=4x$ cùng hướng với $x$, nên góc bằng 0.

Hai véc-tơ **orthogonal** (trực giao) khi tích vô hướng của chúng bằng 0, ký hiệu $x\perp y$. Trực giao khái quát vuông góc và phụ thuộc tích vô hướng đã chọn. Nếu cả hai véc-tơ trực giao đều có chuẩn 1, chúng là **orthonormal** (trực chuẩn). Véc-tơ không trực giao với mọi véc-tơ vì tích vô hướng của nó với véc-tơ bất kỳ bằng 0.

### 5.5. Cơ sở và phép biến đổi bảo toàn

Một **orthonormal basis** (cơ sở trực chuẩn) của không gian $n$ chiều gồm $n$ véc-tơ cơ sở, đôi một trực giao và mỗi véc-tơ có độ dài 1. Nếu các véc-tơ chỉ đôi một trực giao mà chưa chuẩn hóa độ dài, đó là **orthogonal basis** (cơ sở trực giao). Cơ sở chuẩn trong $\mathbb{R}^n$ là trực chuẩn theo tích vô hướng chấm. Trong $\mathbb{R}^2$, $(1,1)/\sqrt2$ và $(1,-1)/\sqrt2$ là một cơ sở trực chuẩn.

Quá trình Gram–Schmidt biến một cơ sở độc lập tuyến tính thành cơ sở trực chuẩn bằng cách lần lượt loại thành phần chiếu lên các véc-tơ đã xử lý rồi chuẩn hóa. Không thể áp dụng để cứu một danh sách phụ thuộc tuyến tính: khi bước mới cho véc-tơ không, danh sách ban đầu không phải cơ sở.

Một **orthogonal matrix** (ma trận trực giao) là ma trận vuông $A$ có các cột trực chuẩn, tương đương $A^\top A=AA^\top=I$ và $A^{-1}=A^\top$. Nó bảo toàn độ dài vì $\|Ax\|^2=x^\top A^\top Ax=x^\top x=\|x\|^2$. Do đó cũng bảo toàn khoảng cách giữa $x,y$ và góc giữa chúng khi biến đổi cả hai thành $Ax,Ay$. Các phép biến đổi này tương ứng với quay hoặc phản xạ (lật), hoặc kết hợp hai phép đó.

### 5.6. Bù trực giao và tích vô hướng của hàm

Với không gian $V$ có số chiều $D$ và không gian con $U$ có số chiều $M$, **orthogonal complement** (bù trực giao) $U^\perp$ gồm các véc-tơ trong $V$ trực giao với mọi véc-tơ của $U$. Nó có số chiều $D-M$, và $U\cap U^\perp=\{0\}$. Mỗi véc-tơ trong $V$ có thể phân tích duy nhất thành tổng một thành phần trong $U$ và một thành phần trong $U^\perp$. Trong không gian ba chiều, một mặt phẳng qua gốc có bù trực giao một chiều; véc-tơ đơn vị sinh chiều đó gọi là **normal vector** (véc-tơ pháp tuyến) của mặt phẳng. Ý tưởng này cũng mô tả siêu phẳng trong không gian véc-tơ hoặc không gian affine.

Ta có thể xem véc-tơ hữu hạn chiều như một hàm có hữu hạn giá trị. Với hàm số, tổng thành phần được thay bằng tích phân. Trên đoạn hữu hạn $[a,b]$, một định nghĩa điển hình là $\langle u,v\rangle=\int_a^b u(t)v(t)\,dt$. Nếu tích phân bằng 0, hai hàm trực giao. Từ tích vô hướng này có thể định nghĩa chuẩn và khoảng cách hàm. Cần xác định miền hàm và cách tích phân chính xác; tích phân có thể phân kỳ hoặc vô hạn. Nền tảng chặt chẽ hơn liên quan đến **Hilbert space** (không gian Hilbert).

### 5.7. Sơ đồ suy luận

\`\`\`mermaid
flowchart LR
  A["Tích vô hướng"] --> B["Bình phương độ dài"]
  B --> C["Độ dài"]
  C --> D["Khoảng cách từ hiệu"]
  A --> E["Góc và trực giao"]
  D --> F["Metric"]
\`\`\`

## 6. Giải thích chi tiết

Độ dài đo một véc-tơ tính từ gốc, còn khoảng cách đo độ tách biệt giữa hai véc-tơ. Vì vậy muốn tính khoảng cách, ta lấy hiệu trước: $x-y$ mô tả độ dời từ $y$ đến $x$, rồi đo độ dài của độ dời đó. Với chuẩn Euclid, khoảng cách không đổi khi ta dịch chuyển cả hai điểm cùng một véc-tơ, vì hiệu giữa chúng không đổi.

> [!TIP] Mẹo
> Khi làm phép tính, hãy viết rõ tích vô hướng đang dùng trước khi thế số. Với ma trận $A$, kiểm tra dạng $x^\top Ay$; với tích vô hướng chấm, dùng $x^\top y$.

> [!WARNING] Cảnh báo
> $\langle x,y\rangle$ không phải khoảng cách. Nó có thể âm và không bằng 0 chỉ khi hai véc-tơ trực giao; còn metric luôn không âm và bằng 0 chính xác khi hai điểm trùng nhau.

Độ dài và khoảng cách phụ thuộc cách đo. Điều này hữu ích nếu các hướng trong dữ liệu có ý nghĩa hoặc đơn vị khác nhau, nhưng không nên đổi tích vô hướng tùy tiện: ma trận dùng để định nghĩa phải đối xứng xác định dương để tạo ra độ dài hợp lệ. Một phép biến đổi trực giao thì khác: nó đổi tọa độ nhưng vẫn bảo toàn hình học Euclid.

Với hàm số, tích vô hướng là tích phân của tích hai hàm trên miền đã chọn. Đổi miền hoặc cách cân trọng số có thể đổi chuẩn, góc và trực giao, giống như đổi ma trận trong trường hợp véc-tơ. Cần kiểm tra tính hữu hạn của tích phân trước khi dùng các định nghĩa này.

## 7. Ví dụ minh họa

Ví dụ minh họa: Tính khoảng cách Euclid giữa $x=(1,2)$ và $y=(4,6)$.

1. Lấy hiệu: $x-y=(-3,-4)$. Ta làm vậy vì khoảng cách là độ dài của véc-tơ chênh lệch.
2. Tính bình phương độ dài: $(-3)^2+(-4)^2=9+16=25$.
3. Lấy căn: $d_2(x,y)=\sqrt{25}=5$.

Nếu dùng tích vô hướng chấm, kết quả này là khoảng cách Euclid. Đổi thứ tự hai điểm cho véc-tơ hiệu $(3,4)$, vẫn có độ dài 5, minh họa tính đối xứng.

## 8. Thực hành

Cho $p=(2,0)$ và $q=(0,3)$. Dùng tích vô hướng chấm để tìm $\langle p,q\rangle$, $\|p\|_2$, $\|q\|_2$ và $d_2(p,q)$. Sau đó xác định hai véc-tơ có trực giao không.

- [ ] Tính tích vô hướng.
- [ ] Tính riêng độ dài của từng véc-tơ.
- [ ] Lấy hiệu và tính khoảng cách.
- [ ] Dựa vào tích vô hướng để kết luận trực giao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$\langle p,q\rangle=2\cdot0+0\cdot3=0$, nên hai véc-tơ trực giao theo tích vô hướng chấm. Độ dài là $\|p\|_2=2$ và $\|q\|_2=3$. Hiệu $p-q=(2,-3)$, do đó $d_2(p,q)=\sqrt{2^2+(-3)^2}=\sqrt{13}$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bình phương độ dài với độ dài** — $\langle x,x\rangle=\|x\|^2$; muốn lấy độ dài phải lấy căn bậc hai.
- **Nhầm tích vô hướng với khoảng cách** — tích vô hướng có thể âm; khoảng cách không âm và đo hiệu hai điểm.
- **Nhầm trực giao là vuông góc theo mọi cách đo** — trực giao được xác định bởi tích vô hướng cụ thể.
- **Nhầm cơ sở trực giao với cơ sở trực chuẩn** — cơ sở trực chuẩn còn yêu cầu từng véc-tơ có độ dài 1.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao phải lấy căn của $\langle x,x\rangle$ để có độ dài.
2. Hãy mô tả cách tính khoảng cách từ hai véc-tơ.
3. Hãy nêu ba điều kiện để một hàm là metric.
4. Hãy giải thích bằng lời vì sao tích phân có thể đóng vai trò tích vô hướng của hàm.

## 11. Câu hỏi ôn tập

### Câu 1

Với $x=(1,1)$ và tích vô hướng chấm, độ dài của $x$ là bao nhiêu?

A. $2$ vì cộng hai tọa độ  
B. $\sqrt2$ vì căn của tổng bình phương tọa độ  
C. $1$ vì mỗi tọa độ bằng 1  
D. $0$ vì không có tọa độ âm  

**Đáp án:** B. **Giải thích:** Bình phương độ dài là $1^2+1^2=2$, nên độ dài là $\sqrt2$.

### Câu 2

Metric $d$ nào thỏa điều kiện xác định dương?

A. $d(x,y)=0$ với mọi cặp véc-tơ  
B. $d(x,y)$ có thể âm nếu $x$ và $y$ ngược hướng  
C. $d(x,y)\ge0$ và bằng 0 khi và chỉ khi $x=y$  
D. $d(x,y)=d(y,z)$ với mọi $x,y,z$  

**Đáp án:** C. **Giải thích:** Đây chính là điều kiện xác định dương của metric; các lựa chọn khác không mô tả điều kiện đó.

### Câu 3

Véc-tơ $y=4x$ với $x\ne0$ tạo góc nào với $x$ theo tích vô hướng chấm?

A. $0$  
B. $\pi/2$  
C. $\pi$  
D. Góc phụ thuộc độ dài của $x$  

**Đáp án:** A. **Giải thích:** Hai véc-tơ cùng hướng nên cos góc bằng 1 và góc bằng 0.

### Câu 4

Phát biểu nào đúng về ma trận trực giao vuông $A$? (chọn nhiều)

A. Các cột của $A$ trực chuẩn.  
B. $A^{-1}=A^\top$.  
C. Phép biến đổi $x\mapsto Ax$ giữ nguyên độ dài Euclid.  
D. Mọi véc-tơ khác 0 sau biến đổi đều có độ dài 1.  

**Đáp án:** A, B, C. **Giải thích:** Ba tính chất này theo định nghĩa và hệ thức $A^\top A=I$; phép biến đổi bảo toàn độ dài chứ không chuẩn hóa mọi véc-tơ thành véc-tơ đơn vị.

### Câu 5

Đúng hay sai: Một cặp véc-tơ trực giao theo tích vô hướng chấm chắc chắn trực giao theo mọi tích vô hướng khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đổi tích vô hướng có thể đổi kết quả; chẳng hạn véc-tơ $(1,1)$ và $(-1,1)$ trực giao theo tích vô hướng chấm nhưng không theo ma trận trọng số $\begin{bmatrix}2&0\\0&1\end{bmatrix}$.

### Câu 6

Điều gì phân biệt cơ sở trực chuẩn với cơ sở trực giao?

A. Cơ sở trực chuẩn có thêm điều kiện các véc-tơ độc lập tuyến tính.  
B. Cơ sở trực chuẩn chỉ có véc-tơ trong $\mathbb{R}^2$.  
C. Cơ sở trực chuẩn yêu cầu các véc-tơ đôi một vuông góc và đều dài 1.  
D. Cơ sở trực giao luôn có nhiều véc-tơ hơn số chiều.  

**Đáp án:** C. **Giải thích:** Cả hai loại đều có các véc-tơ cơ sở đôi một trực giao; loại trực chuẩn yêu cầu thêm mỗi véc-tơ có chuẩn 1.

### Câu 7

Trong tích vô hướng hàm $\langle u,v\rangle=\int_a^b u(t)v(t)\,dt$, điều kiện nào cho biết hai hàm trực giao trên miền đã chọn?

A. $u(t)=v(t)$ tại mọi $t$  
B. Tích phân của tích hai hàm bằng 0  
C. Cả hai hàm phải là véc-tơ hữu hạn chiều  
D. Tích phân của từng hàm phải bằng 1  

**Đáp án:** B. **Giải thích:** Trực giao được xác định bởi tích vô hướng bằng 0; miền và tính hội tụ của tích phân cũng cần được bảo đảm.

### Câu 8

Giải thích ngắn gọn mối liên hệ giữa chuẩn và khoảng cách, đồng thời nêu vì sao tích vô hướng không phải metric.

**Đáp án:** Chuẩn đo độ lớn của một véc-tơ; dùng chuẩn của hiệu $x-y$ ta có khoảng cách $d(x,y)=\|x-y\|$. Tích vô hướng không phải metric vì nó nhận hai véc-tơ làm đầu vào, có thể âm và không thỏa điều kiện bằng 0 chỉ khi hai đối tượng trùng nhau.

## 12. Tóm tắt kiến thức

- Tích vô hướng sinh chuẩn qua $\|x\|=\sqrt{\langle x,x\rangle}$.
- Khoảng cách sinh từ chuẩn là $d(x,y)=\|x-y\|$; khoảng cách Euclid dùng tích vô hướng chấm.
- Metric có tính xác định dương, đối xứng và bất đẳng thức tam giác; metric nhỏ biểu thị hai điểm gần nhau.
- Góc và trực giao phụ thuộc tích vô hướng; véc-tơ trực chuẩn có thêm độ dài 1.
- Ma trận trực giao bảo toàn độ dài, khoảng cách và góc Euclid.
- Tích phân mở rộng tích vô hướng cho hàm số, nhưng cần miền xác định và tính hội tụ phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng
- Mathematics for Machine Learning
- Không gian tích vô hướng và không gian Hilbert

## 14. Bài học tiếp theo

Học tiếp [Góc, trực giao và cơ sở trực chuẩn](./03-goc-truc-giao-va-co-so-truc-chuan.md) để luyện sâu cách dùng góc, quan hệ trực giao và các cơ sở thuận tiện trong tính toán.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Khoảng cách do tích vô hướng sinh ra phải viết $d(x,y)=\sqrt{\langle x-y,x-y\rangle}$; biểu thức không có căn là bình phương khoảng cách. Quy trình Gram–Schmidt là phép trực giao hóa lần lượt rồi chuẩn hóa, không phải chỉ khử Gauss trên ma trận ghép. Tích phân của hai hàm cần có phần tử vi phân, được viết rõ là $dt$.
