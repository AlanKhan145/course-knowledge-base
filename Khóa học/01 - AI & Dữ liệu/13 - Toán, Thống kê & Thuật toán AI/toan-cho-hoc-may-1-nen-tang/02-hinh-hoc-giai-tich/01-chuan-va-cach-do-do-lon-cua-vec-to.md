---
id: "toan-hoc-may--06"
title: "Chuẩn và cách đo độ lớn của véc-tơ"
description: "Giải thích chuẩn, kiểm tra các tính chất của chuẩn và tính độ lớn véc-tơ theo chuẩn Manhattan hoặc Euclid."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "hinh-hoc-giai-tich", "chuan", "vec-to"]
objectives:
  - "Giải thích ba tính chất xác định một chuẩn."
  - "Tính và so sánh chuẩn Manhattan với chuẩn Euclid của véc-tơ."
  - "Nhận biết mối liên hệ giữa tích trong, chuẩn và ma trận xác định dương."
  - "Vận dụng bất đẳng thức tam giác để kiểm tra một kết quả đo độ dài."
prerequisites:
  - "Ôn tập: Đại số tuyến tính"
assessment: true
---

# Chuẩn và cách đo độ lớn của véc-tơ
> [!SUMMARY] Tóm tắt nhanh
> Chuẩn là một quy tắc gán độ lớn không âm cho mỗi véc-tơ và tuân theo ba tính chất cốt lõi. Hai cách đo thường gặp là chuẩn Manhattan và chuẩn Euclid; chọn cách nào sẽ làm thay đổi ý nghĩa hình học của độ lớn.

## 1. Tổng quan

Trong đại số tuyến tính, véc-tơ có thể được xem như một danh sách số hoặc một mũi tên bắt đầu từ gốc tọa độ. Muốn nói véc-tơ nào “lớn hơn”, ta cần một quy tắc đo độ lớn. Bài này giới thiệu chuẩn và hai cách đo phổ biến, đồng thời giải thích vì sao độ dài Euclid liên quan đến tích trong. Đây là nền tảng cho việc đo khoảng cách, góc và độ tương tự trong các bài tiếp theo và trong học máy.

## 2. Mục tiêu học tập

- [ ] Giải thích ba tính chất xác định một chuẩn.
- [ ] Tính và so sánh chuẩn Manhattan với chuẩn Euclid của véc-tơ.
- [ ] Nhận biết mối liên hệ giữa tích trong, chuẩn và ma trận xác định dương.
- [ ] Vận dụng bất đẳng thức tam giác để kiểm tra một kết quả đo độ dài.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập: Đại số tuyến tính](../01-dai-so-tuyen-tinh/05-on-tap-dai-so-tuyen-tinh.md). Cần nhớ véc-tơ trong $\mathbb{R}^n$ có các tọa độ $x_1,\ldots,x_n$, véc-tơ không ký hiệu là $0$, và trị tuyệt đối $|a|$ đo độ lớn của số thực mà bỏ qua dấu. Một véc-tơ khác véc-tơ không có ít nhất một tọa độ khác 0.

## 4. Thử đoán trước

1. Nếu nhân véc-tơ với $-3$, độ lớn theo một cách đo hợp lý sẽ thay đổi ra sao?
2. Có thể một véc-tơ khác 0 lại có độ lớn bằng 0 không?
3. Khi đi từ điểm A đến B qua một điểm trung gian C, tổng quãng đường có thể ngắn hơn đường thẳng từ A đến B không?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn là một phép đo độ lớn

**Norm** (chuẩn) là hàm $\|\cdot\|:V\to\mathbb{R}$ gán cho mỗi véc-tơ $x$ một số $\|x\|$ gọi là độ lớn hoặc độ dài. Trên không gian véc-tơ thực hữu hạn chiều, một chuẩn phải thỏa ba điều kiện với mọi véc-tơ $x,y$ và số thực $\lambda$:

1. **Đồng nhất tuyệt đối**: $\|\lambda x\|=|\lambda|\,\|x\|$. Nhân véc-tơ lên $|\lambda|$ lần thì độ lớn cũng nhân lên bấy nhiêu; đổi dấu không làm đổi độ lớn.
2. **Bất đẳng thức tam giác**: $\|x+y\|\leq\|x\|+\|y\|$. Ghép hai bước đi không thể ngắn hơn tổng độ dài riêng của chúng.
3. **Xác định dương**: $\|x\|\geq0$, và $\|x\|=0$ khi và chỉ khi $x=0$. Chỉ véc-tơ không mới có độ lớn bằng 0.

Ba điều kiện này giúp phân biệt chuẩn với một công thức tùy ý cho ra số. Bất đẳng thức tam giác cũng đúng với ba cạnh của một tam giác: độ dài một cạnh không vượt tổng độ dài hai cạnh còn lại.

### 5.2. Hai cách đo quen thuộc

**Manhattan norm** (chuẩn Manhattan, hay chuẩn $\ell_1$) cộng độ lớn từng tọa độ:

$$\|x\|_1=\sum_{i=1}^n |x_i|.$$

Tên gọi gợi cách đi trên lưới phố: nếu chỉ đi ngang và dọc, tổng các chặng cần thiết tương ứng với tổng độ thay đổi tọa độ.

**Euclidean norm** (chuẩn Euclid, hay chuẩn $\ell_2$) là căn bậc hai của tổng bình phương các tọa độ:

$$\|x\|_2=\sqrt{\sum_{i=1}^n x_i^2}=\sqrt{x^\top x}.$$

Đây là khoảng cách thẳng từ đầu mũi tên véc-tơ đến gốc tọa độ. Nếu không nêu chuẩn nào khác, quy ước thường dùng là chuẩn Euclid.

| Đặc điểm | Chuẩn Manhattan $\ell_1$ | Chuẩn Euclid $\ell_2$ |
|---|---|---|
| Công thức | Cộng trị tuyệt đối tọa độ | Căn tổng bình phương tọa độ |
| Trực giác | Đi theo các trục | Đo đường thẳng |
| Đường chuẩn bằng 1 trong mặt phẳng | Hình thoi | Đường tròn |
| Ví dụ với $(3,4)$ | $7$ | $5$ |

### 5.3. Đường mức cho thấy cách đo khác nhau

Trong mặt phẳng, tập các véc-tơ thỏa $\|x\|_1=1$ tạo thành một hình thoi với các đỉnh $(1,0),(0,1),(-1,0),(0,-1)$. Tập $\|x\|_2=1$ tạo thành đường tròn đơn vị. Vì hình dạng đường mức khác nhau, cùng một véc-tơ có thể có độ lớn khác nhau tùy chuẩn.

### 5.4. Tích trong tạo ra chuẩn

**Inner product** (tích trong) là phép lấy hai véc-tơ và trả về một số thực, có tính tuyến tính theo từng đối số, đối xứng và xác định dương. Tích vô hướng quen thuộc là ví dụ trên $\mathbb{R}^n$: $\langle x,y\rangle=x^\top y=\sum_i x_i y_i$. Tích trong tạo ra một chuẩn bằng công thức $\|x\|=\sqrt{\langle x,x\rangle}$.

Điều ngược lại không đúng cho mọi chuẩn: chuẩn Manhattan không được tạo ra bởi một tích trong. Hình học của nó có góc cạnh ở đường mức đơn vị, trong khi chuẩn sinh từ tích trong tuân theo quy luật hình học Euclid. Bất đẳng thức Cauchy–Schwarz nói rằng $|\langle x,y\rangle|\leq\|x\|\,\|y\|$ trong mọi không gian tích trong.

### 5.5. Ma trận biểu diễn một tích trong

Với một cơ sở có thứ tự, mọi tích trong trên không gian thực hữu hạn chiều có dạng $\langle x,y\rangle=\hat{x}^{\top}A\hat{y}$, trong đó dấu mũ biểu thị tọa độ theo cơ sở đó. Ma trận $A$ đối xứng và **xác định dương** (positive definite): $z^\top Az>0$ với mọi $z\ne0$. Ngược lại, ma trận đối xứng xác định dương cũng xác định một tích trong theo công thức này.

Nếu chỉ có $z^\top Az\geq0$, ma trận là **bán xác định dương** (positive semidefinite), nhưng có thể có véc-tơ khác 0 cho giá trị 0 nên không đủ để xác định một tích trong. Với ma trận xác định dương, hạt nhân chỉ gồm véc-tơ 0 và mọi phần tử đường chéo đều dương. Chẳng hạn $A=\begin{bmatrix}2&0\\0&1\end{bmatrix}$ cho $z^\top Az=2z_1^2+z_2^2>0$ khi $z\ne0$.

## 6. Giải thích chi tiết

Đồng nhất tuyệt đối mô tả cách chuẩn phản ứng với việc đổi tỷ lệ. Nếu một bước dịch chuyển dài $4$ đơn vị theo chuẩn đang dùng, đi cùng hướng gấp ba lần có độ lớn $12$; đi ngược chiều vẫn dài $12$. Điều này không yêu cầu véc-tơ phải nằm trong mặt phẳng. Công thức đúng trong mọi số chiều hữu hạn.

Bất đẳng thức tam giác giúp kiểm tra trực giác. Khi cộng $x+y$, ta có thể hình dung đi theo véc-tơ $x$ rồi tiếp tục theo $y$. Độ dài đường gấp khúc không thể ngắn hơn đoạn nối trực tiếp hai đầu mút. Dấu bằng có thể xảy ra, chẳng hạn hai véc-tơ cùng hướng; nếu chúng ngược hướng, tổng có thể ngắn hơn đáng kể.

Chuẩn Manhattan hữu ích khi mỗi tọa độ biểu thị một lượng thay đổi riêng và ta muốn cộng tổng độ thay đổi tuyệt đối. Chuẩn Euclid phù hợp khi khoảng cách thẳng có ý nghĩa. Trong học máy, việc chọn chuẩn ảnh hưởng đến cách đánh giá sai khác hoặc phạt độ lớn tham số; không có một chuẩn tốt nhất cho mọi mục tiêu. Chuẩn $\ell_1$ thường khuyến khích nghiệm có nhiều tọa độ bằng 0 trong các bài toán tối ưu, còn $\ell_2$ đo độ lớn theo hình học tròn.

> [!TIP] Mẹo tính
> Với chuẩn $\ell_1$, lấy trị tuyệt đối trước rồi cộng. Với chuẩn $\ell_2$, bình phương từng tọa độ, cộng rồi mới lấy căn.

> [!WARNING] Cảnh báo
> $x^\top x$ là bình phương chuẩn Euclid, không phải chính chuẩn: $\|x\|_2=\sqrt{x^\top x}$. Bỏ căn sẽ làm sai độ lớn.

> [!NOTE] Ghi chú
> Một chuẩn có thể được định nghĩa mà không cần nêu tích trong. Chỉ những chuẩn được tạo bởi tích trong mới nhất thiết thỏa các quan hệ hình học đi kèm tích trong.

## 7. Ví dụ minh họa

Giả sử một bộ lọc dữ liệu thay đổi hai đặc trưng lần lượt $3$ và $-4$ đơn vị, biểu diễn bởi $x=(3,-4)$. Ta muốn so độ lớn theo hai cách.

**Bước 1: Tính chuẩn Manhattan.** Lấy trị tuyệt đối từng tọa độ: $|3|=3$, $|-4|=4$. Do đó $\|x\|_1=3+4=7$.

**Bước 2: Tính chuẩn Euclid.** Bình phương tọa độ: $3^2=9$ và $(-4)^2=16$. Tổng bằng $25$, nên $\|x\|_2=\sqrt{25}=5$.

**Bước 3: Kiểm tra tỷ lệ.** Với $-2x=(-6,8)$, chuẩn Manhattan bằng $14$ và chuẩn Euclid bằng $10$. Cả hai đều gấp $|-2|=2$ lần độ lớn ban đầu, đúng tính đồng nhất tuyệt đối. Hai kết quả ban đầu khác nhau vì chuẩn đo theo hai hình học khác nhau.

## 8. Thực hành

Cho $u=(-2,1,2)$. Tính $\|u\|_1$ và $\|u\|_2$, rồi kiểm tra chuẩn Euclid của $3u$ có bằng $3\|u\|_2$ không.

- [ ] Tính trị tuyệt đối của từng tọa độ và cộng.
- [ ] Bình phương tọa độ, cộng và lấy căn.
- [ ] Dùng tính đồng nhất tuyệt đối để kiểm tra véc-tơ $3u$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$\|u\|_1=2+1+2=5$. Với chuẩn Euclid, tổng bình phương là $4+1+4=9$, nên $\|u\|_2=3$. Theo tính đồng nhất tuyệt đối, $\|3u\|_2=|3|\|u\|_2=9$. Có thể kiểm tra trực tiếp vì $3u=(-6,3,6)$ và căn của $36+9+36=81$ là $9$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chuẩn với bình phương chuẩn** — $x^\top x=\|x\|_2^2$; cần lấy căn để có độ dài Euclid.
- **Nhầm trị tuyệt đối với bình phương** — chuẩn Manhattan cộng $|x_i|$, còn chuẩn Euclid cộng $x_i^2$ rồi lấy căn.
- **Nhầm đổi dấu với đổi độ lớn** — nhân véc-tơ với số âm đảo hướng, nhưng chuẩn chỉ nhân với trị tuyệt đối của số đó.
- **Nhầm mọi chuẩn đều đến từ tích trong** — chuẩn Manhattan là phản ví dụ; tính chất chuẩn không tự đảm bảo có tích trong sinh ra nó.

## 10. Giải thích bằng lời của bạn

1. Hãy diễn đạt bằng lời vì sao véc-tơ không phải có chuẩn bằng 0.
2. Hãy giải thích bất đẳng thức tam giác bằng một hành trình có hai chặng.
3. Hãy mô tả khác biệt trực giác giữa cách đo Manhattan và cách đo Euclid.
4. Hãy viết mối liên hệ giữa tích trong của một véc-tơ với chính nó và chuẩn do tích trong sinh ra.

## 11. Câu hỏi ôn tập

### Câu 1

Điều kiện nào nói rằng chỉ véc-tơ không có chuẩn bằng 0?

A. Đồng nhất tuyệt đối  
B. Bất đẳng thức tam giác  
C. Tính xác định dương  
D. Tính đối xứng  

**Đáp án:** C. **Giải thích:** Tính xác định dương yêu cầu chuẩn không âm và bằng 0 đúng khi véc-tơ là 0; các điều kiện còn lại mô tả tỷ lệ, phép cộng hoặc tích trong.

### Câu 2

Chuẩn Manhattan của véc-tơ $(2,-5)$ bằng bao nhiêu?

A. $7$  
B. $\sqrt{29}$  
C. $3$  
D. $29$  

**Đáp án:** A. **Giải thích:** Chuẩn Manhattan là $|2|+|-5|=7$; căn tổng bình phương là chuẩn Euclid, hiệu tọa độ và tổng bình phương không phải chuẩn Manhattan.

### Câu 3

Với mọi chuẩn, biểu thức nào phải đúng với véc-tơ $x$ và số thực $\lambda$?

A. $\|\lambda x\|=\lambda^2\|x\|$  
B. $\|\lambda x\|=|\lambda|\|x\|$  
C. $\|\lambda x\|=\|x\|+|\lambda|$  
D. $\|\lambda x\|=\lambda+\|x\|$  

**Đáp án:** B. **Giải thích:** Đồng nhất tuyệt đối quy định chuẩn co giãn theo trị tuyệt đối của hệ số; các công thức còn lại không thỏa quy tắc này nói chung.

### Câu 4

Với véc-tơ $v=(1,-2)$, phát biểu nào đúng về hai chuẩn?

A. $\|v\|_1=\sqrt{5}$ và $\|v\|_2=3$  
B. $\|v\|_1=1$ và $\|v\|_2=2$  
C. $\|v\|_1=5$ và $\|v\|_2=3$  
D. $\|v\|_1=3$ và $\|v\|_2=\sqrt{5}$  

**Đáp án:** D. **Giải thích:** Chuẩn Manhattan là $|1|+|-2|=3$; chuẩn Euclid là $\sqrt{1^2+(-2)^2}=\sqrt{5}$.

### Câu 5

Chọn tất cả phát biểu đúng về một tích trong thực trên không gian hữu hạn chiều. (chọn nhiều)

A. Nó tuyến tính theo từng đối số.  
B. Ma trận biểu diễn theo cơ sở bất kỳ là phản đối xứng.  
C. Nó đối xứng và xác định dương.  
D. Nó sinh chuẩn bằng căn bậc hai của $\langle x,x\rangle$.  

**Đáp án:** A, C, D. **Giải thích:** Tích trong thực tuyến tính theo mỗi đối số, đối xứng, xác định dương và sinh chuẩn như đã nêu; ma trận biểu diễn của nó là đối xứng, không phải phản đối xứng.

### Câu 6

Đúng hay sai: Nếu $A$ đối xứng và $z^\top Az\geq0$ với mọi $z$, thì $A$ xác định dương.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điều kiện không âm chỉ cho bán xác định dương; để xác định dương cần giá trị lớn hơn 0 với mọi véc-tơ khác 0.

### Câu 7

Giải thích ngắn gọn vì sao chuẩn Manhattan không phải chuẩn do tích trong sinh ra.

**Đáp án:** Chuẩn Manhattan thỏa các tính chất của một chuẩn nhưng không được tạo bởi tích trong; hình dạng tập véc-tơ có chuẩn bằng 1 là hình thoi, trong khi chuẩn do tích trong tuân theo hình học Euclid. Vì vậy không phải mọi chuẩn đều bắt nguồn từ tích trong.

## 12. Tóm tắt kiến thức

- Chuẩn gán độ lớn không âm và thỏa đồng nhất tuyệt đối, bất đẳng thức tam giác, tính xác định dương.
- Chuẩn Manhattan cộng trị tuyệt đối các tọa độ; chuẩn Euclid là căn tổng bình phương tọa độ.
- Chuẩn Euclid đo khoảng cách thẳng từ véc-tơ đến gốc; nếu không nói khác, thường mặc định dùng chuẩn này.
- Tích trong sinh chuẩn qua $\|x\|=\sqrt{\langle x,x\rangle}$, nhưng có chuẩn như Manhattan không sinh từ tích trong.
- Tích trong thực hữu hạn chiều được biểu diễn bằng ma trận đối xứng xác định dương theo một cơ sở.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning; chuẩn, tích trong và ma trận xác định dương.

## 14. Bài học tiếp theo

Học tiếp [Tích vô hướng, độ dài và khoảng cách](./02-tich-vo-huong-do-dai-va-khoang-cach.md) để dùng tích vô hướng tính độ dài và khoảng cách giữa hai điểm.
