---
id: "toan-hoc-may--02"
title: "Ma trận, phép toán, nghịch đảo và nghiệm của hệ tuyến tính"
description: "Biểu diễn hệ tuyến tính bằng ma trận, tìm mọi nghiệm qua khử Gauss và hiểu khi nào ma trận có nghịch đảo."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "ma-tran", "he-tuyen-tinh", "nghich-dao"]
objectives:
  - "Giải thích cách ma trận mở rộng biểu diễn hệ tuyến tính và các phép biến đổi hàng bảo toàn nghiệm."
  - "Phân biệt dạng bậc thang, dạng bậc thang rút gọn, biến cơ bản và biến tự do."
  - "Vận dụng khử Gauss để tìm nghiệm riêng, nghiệm tổng quát và nghịch đảo của ma trận khả nghịch."
  - "So sánh cách giải trực tiếp, công thức nghịch đảo và phương pháp lặp trong các tình huống phù hợp."
prerequisites:
  - "Véc-tơ, hệ phương trình và phép khử Gauss"
assessment: true
---

# Ma trận, phép toán, nghịch đảo và nghiệm của hệ tuyến tính

> [!SUMMARY] Tóm tắt nhanh
> Ma trận giúp viết gọn hệ phương trình và cho phép biến đổi hệ theo cách giữ nguyên tập nghiệm. Bài này nối khử Gauss với nghiệm tổng quát, nghịch đảo và các cách giải hệ trong tính toán học máy.

## 1. Tổng quan

Trong bài [Véc-tơ, hệ phương trình và phép khử Gauss](./01-vec-to-he-phuong-trinh-va-phep-khu-gauss.md), ta đã gặp hệ phương trình và ý tưởng khử để giải chúng. Ở đây, ta nhìn hệ như một phép biến đổi ma trận $Ax=b$, rồi dùng cấu trúc cột và hàng để mô tả tất cả nghiệm. Ta cũng thấy vì sao nghiệm riêng cộng với nghiệm của hệ thuần nhất tạo thành nghiệm tổng quát. Cuối bài, nghịch đảo ma trận được hiểu như một cách giải nhiều hệ cùng lúc, nhưng không phải công cụ phù hợp cho mọi bài toán.

## 2. Mục tiêu học tập

- [ ] Giải thích cách ma trận mở rộng biểu diễn hệ tuyến tính và các phép biến đổi hàng bảo toàn nghiệm.
- [ ] Phân biệt dạng bậc thang, dạng bậc thang rút gọn, biến cơ bản và biến tự do.
- [ ] Vận dụng khử Gauss để tìm nghiệm riêng, nghiệm tổng quát và nghịch đảo của ma trận khả nghịch.
- [ ] So sánh cách giải trực tiếp, công thức nghịch đảo và phương pháp lặp trong các tình huống phù hợp.

## 3. Kiến thức cần chuẩn bị

Nên nhớ cách viết một véc-tơ cột, phép nhân ma trận với véc-tơ và phép khử Gauss từ bài trước. Với $A=[c_1|\cdots|c_n]$, phương trình $Ax=b$ cũng có nghĩa là tìm các hệ số $x_i$ sao cho $x_1c_1+\cdots+x_nc_n=b$. Hệ thuần nhất là trường hợp vế phải bằng véc-tơ không: $Ax=0$.

## 4. Thử đoán trước

1. Nếu một hệ có hai phương trình và bốn ẩn, hệ chắc chắn có vô số nghiệm không?
2. Vì sao cộng một nghiệm của $Ax=0$ vào một nghiệm của $Ax=b$ vẫn cho nghiệm của hệ ban đầu?
3. Nếu khử Gauss tạo ra hàng $[0\ 0\ 0\vert 5]$, điều đó nói gì về nghiệm?

## 5. Kiến thức cốt lõi

### 5.1. Nghiệm riêng và nghiệm tổng quát

Một **particular solution** (nghiệm riêng) là một nghiệm cụ thể của $Ax=b$. Nghiệm riêng không nhất thiết duy nhất. Mọi nghiệm khác có thể thu được bằng cách cộng vào nghiệm riêng một nghiệm của hệ thuần nhất $Az=0$, bởi vì $A(x+z)=Ax+Az=b+0=b$.

Do đó, cách nhìn tổng quát gồm ba bước: tìm một nghiệm riêng của $Ax=b$; tìm tất cả nghiệm của $Ax=0$; cộng hai phần để mô tả toàn bộ nghiệm. Nếu hệ có nghiệm thì cách viết này đầy đủ, dù nghiệm riêng được chọn có thể khác.

**Ví dụ minh họa:** Giả sử hai cột đầu của ma trận là $c_1=(1,0)^\top$, $c_2=(0,1)^\top$, cột thứ ba là $c_3=(8,2)^\top$, cột thứ tư là $c_4=(-4,12)^\top$, và $b=(42,8)^\top$. Khi đó $x_p=(42,8,0,0)^\top$ là nghiệm riêng. Ta có $8c_1+2c_2-c_3=0$ và $-4c_1+12c_2-c_4=0$. Vì vậy toàn bộ nghiệm là

$$x=x_p+\lambda_1(8,2,-1,0)^\top+\lambda_2(-4,12,0,-1)^\top,\quad \lambda_1,\lambda_2\in\mathbb R.$$

### 5.2. Biến đổi sơ cấp và ma trận mở rộng

**Elementary transformations** (phép biến đổi sơ cấp) trên hệ gồm đổi chỗ hai phương trình, nhân một phương trình với hằng số khác 0, và cộng một bội của phương trình này vào phương trình khác. Mỗi phép biến đổi tương đương giữ nguyên tập nghiệm. Ta thực hiện chúng trên các hàng của **augmented matrix** (ma trận mở rộng) $[A\vert b]$; vạch đứng chỉ phân biệt hệ số với vế phải.

**Gaussian elimination** (khử Gauss) áp dụng các phép biến đổi hàng để đưa ma trận về dạng thuận tiện, thường là dạng bậc thang hoặc bậc thang rút gọn. Không được nhân một hàng với 0 vì phép đó có thể làm mất thông tin và thay đổi tập nghiệm.

### 5.3. Dạng bậc thang, pivot và biến tự do

**Row-echelon form** (dạng bậc thang) có các hàng toàn số 0 nằm dưới cùng; ở các hàng khác, phần tử khác 0 đầu tiên của mỗi hàng nằm nghiêm ngặt về bên phải phần tử đầu tiên của hàng trên. Phần tử đầu tiên khác 0 này gọi là **pivot** (phần tử trụ). Một số quy ước yêu cầu pivot bằng 1, nhưng định nghĩa dạng bậc thang cơ bản không bắt buộc.

Ẩn ở cột có pivot là **basic variable** (biến cơ bản); ẩn ở cột không có pivot là **free variable** (biến tự do). Biến tự do được gán tham số, rồi các biến cơ bản được biểu diễn theo chúng. Hàng dạng $[0\ \cdots\ 0\vert c]$ với $c\ne0$ biểu thị $0=c$, nên hệ vô nghiệm.

**Reduced row-echelon form** (dạng bậc thang rút gọn) là dạng bậc thang có thêm hai điều kiện: mọi pivot bằng 1 và là phần tử khác 0 duy nhất trong cột của nó. Dạng này giúp đọc nghiệm trực tiếp.

| Dạng | Điều kiện về pivot | Điều kiện về hàng/cột | Cách dùng |
|---|---|---|---|
| Bậc thang | Pivot đi sang phải theo từng hàng | Hàng không toàn 0 ở trên hàng 0 | Thế ngược để giải |
| Bậc thang rút gọn | Pivot bằng 1 và đi sang phải | Mỗi cột pivot chỉ có một số khác 0 | Đọc nghiệm thuận tiện |

### 5.4. Đọc nghiệm thuần nhất từ cột không pivot

Với $Ax=0$, các cột không pivot có thể được biểu diễn bằng tổ hợp các cột pivot. Mỗi quan hệ phụ thuộc cột tạo ra một véc-tơ nghiệm: lấy hệ số của các cột pivot, đặt hệ số của cột không pivot tương ứng bằng $-1$, và các vị trí tự do còn lại bằng 0.

**Ví dụ minh họa:** Giả sử dạng rút gọn là

$$A=\begin{bmatrix}1&3&0&0&3\\0&0&1&0&9\\0&0&0&1&-4\end{bmatrix}.$$

Pivot nằm ở cột 1, 3, 4; cột 2 và 5 là cột không pivot. Cột 2 bằng 3 lần cột 1, nên nghiệm tương ứng là $(3,-1,0,0,0)^\top$. Cột 5 bằng 3 lần cột 1 cộng 9 lần cột 3 trừ 4 lần cột 4, nên véc-tơ nghiệm tương ứng là $(3,0,9,-4,-1)^\top$. Mọi nghiệm là tổ hợp tuyến tính của hai véc-tơ này.

Một mẹo gọi là **minus-1 trick** (mẹo đặt dấu trừ một) dựng các véc-tơ ấy trực tiếp từ dạng rút gọn: bổ sung vào ma trận các hàng đơn vị có một số $-1$ tại mỗi vị trí cột không pivot, rồi đọc các cột chứa $-1$. Các cột đó tạo thành một cơ sở của tập nghiệm thuần nhất, tức **kernel** (hạt nhân) hay **null space** (không gian-không). Mẹo này hữu ích để đọc nhanh; khi chưa quen, lập quan hệ cột như trên giúp tránh nhầm chỉ số.

### 5.5. Nghịch đảo từ khử Gauss

Với ma trận vuông $A\in\mathbb R^{n\times n}$, nghịch đảo $A^{-1}$ là ma trận thỏa $AA^{-1}=I_n$. Xem $A^{-1}$ gồm các cột $x_i$, ta cần giải đồng thời $Ax_i=e_i$ cho mọi cột đơn vị $e_i$. Vì thế ta khử ma trận mở rộng $[A\vert I_n]$; nếu biến đổi được thành $[I_n\vert B]$, thì $B=A^{-1}$. Nếu vế trái không thể thành $I_n$, $A$ không khả nghịch.

Luôn có thể kiểm tra kết quả bằng phép nhân $AA^{-1}=I_n$. Nghịch đảo chỉ tồn tại cho ma trận vuông khả nghịch; giải một hệ đơn lẻ thường không cần dựng nghịch đảo.

### 5.6. Chọn cách giải hệ

Nếu $A$ vuông và khả nghịch, về mặt đại số $x=A^{-1}b$. Với ma trận chữ nhật có các cột độc lập tuyến tính, nếu hệ có nghiệm chính xác thì nghiệm duy nhất có thể viết qua $(A^\top A)^{-1}A^\top b$. Ma trận $(A^\top A)^{-1}A^\top$ là một dạng của **Moore-Penrose pseudoinverse** (nghịch đảo giả Moore–Penrose); trong bài toán không có nghiệm chính xác, công thức cho nghiệm bình phương tối thiểu, và trong trường hợp cột độc lập nó là nghiệm bình phương tối thiểu có chuẩn nhỏ nhất.

Tuy nhiên, lập tích $A^\top A$ rồi tính nghịch đảo có thể tốn phép tính và kém ổn định số. Trong thực hành số, thường dùng thuật toán giải hệ hoặc các phân rã phù hợp thay vì tính nghịch đảo tường minh. Khử Gauss trực quan, hữu ích cả khi tính định thức, kiểm tra độc lập tuyến tính, tính hạng, tìm cơ sở và nghịch đảo. Với hệ có hàng triệu ẩn, số phép toán tăng theo bậc ba theo kích thước hệ vuông, nên cách trực tiếp có thể không thực tế.

Các lựa chọn khác gồm phương pháp lặp dừng như Richardson, Jacobi, Gauss–Seidel, successive over-relaxation; hoặc phương pháp không gian Krylov như conjugate gradients, generalized minimal residual và biconjugate gradients. Ý tưởng chung là tạo dãy $x^{(k+1)}=Cx^{(k)}+d$ sao cho sai số so với nghiệm $x^\ast$ giảm và dãy hội tụ. Ta sẽ cần khái niệm chuẩn để đo độ lớn sai số ở phần hình học giải tích.

## 6. Giải thích chi tiết

Cột của ma trận là “đóng góp” mỗi biến vào vế trái. Vì vậy $Ax=b$ hỏi liệu $b$ có thể được tạo thành từ các cột của $A$, và nếu có thì bằng những hệ số nào. Khi có nhiều cách biểu diễn, các nghiệm của $Az=0$ mô tả chính xác những thay đổi hệ số không làm đổi tổng cột.

Trong một hệ bốn ẩn nhưng chỉ hai phương trình, thường có biến tự do, nhưng không thể kết luận máy móc rằng luôn vô số nghiệm: hệ có thể vô nghiệm nếu các phương trình mâu thuẫn. Sau khử, hàng mâu thuẫn cho biết vô nghiệm; nếu không mâu thuẫn nhưng còn cột không pivot thì có vô số nghiệm; nếu mỗi cột biến có pivot thì nghiệm duy nhất.

> [!TIP] Đọc biến tự do
> Đánh dấu cột pivot trước khi giải. Gán tham số cho các cột còn lại, rồi thế ngược để tránh bỏ sót một hướng nghiệm.

**Ví dụ minh họa:** Giả sử hai phương trình là $u+v=4$ và $2u+2v=8$. Sau khử, phương trình thứ hai biến mất; một ẩn tự do và có vô số nghiệm. Nếu vế phải phương trình thứ hai là 9, khử sẽ cho $0=1$, nên không có nghiệm.

> [!WARNING] Nghịch đảo không phải phép chia
> Chỉ ma trận vuông khả nghịch mới có nghịch đảo. Ngay cả khi có, dùng $A^{-1}b$ để trình bày không đồng nghĩa rằng ta nên tính $A^{-1}$ tường minh trong mã số.

Dạng bậc thang và dạng rút gọn phục vụ hai mức tiện lợi. Khử đến dạng bậc thang thường đủ để thế ngược; khử tiếp để có dạng rút gọn giúp đọc nghiệm ngay nhưng có thể làm thêm phép tính. Với ma trận mở rộng, cần áp dụng cùng phép biến đổi cho cả phần bên phải, nếu không phương trình sẽ thay đổi.

## 7. Ví dụ minh họa

**Ví dụ minh họa:** Giả sử một cửa hàng cân đối hai nguyên liệu với bốn mức sử dụng $x_1,\ldots,x_4$. Hệ có ma trận hệ số và vế phải

$$A=\begin{bmatrix}-2&4&-2&-1&4\\4&-8&3&-3&1\\1&-2&1&-1&1\\1&-2&0&-3&4\end{bmatrix},\quad b=\begin{bmatrix}-3\\2\\0\\a\end{bmatrix}.$$

Ma trận mở rộng sau khử Gauss tương đương với hệ

$$x_1-2x_2+x_3-x_4+x_5=0,\quad x_3-x_4+3x_5=-2,\quad x_4-2x_5=1,\quad 0=a+1.$$

1. Hàng cuối buộc $a=-1$. Nếu $a\ne-1$, hệ vô nghiệm.
2. Khi $a=-1$, cột pivot là 1, 3, 4; chọn $x_2,x_5$ tự do.
3. Để tìm nghiệm riêng, đặt $x_2=x_5=0$. Từ dưới lên, $x_4=1$, $x_3=-1$, $x_1=2$. Vậy $x_p=(2,0,-1,1,0)^\top$.
4. Cho $x_2=\lambda_1,x_5=\lambda_2$. Từ phương trình thứ ba $x_4=1+2\lambda_2$; từ phương trình thứ hai $x_3=-1-\lambda_2$; từ phương trình đầu $x_1=2+2\lambda_1+2\lambda_2$.

Do đó

$$x=(2,0,-1,1,0)^\top+\lambda_1(2,1,0,0,0)^\top+\lambda_2(2,0,-1,2,1)^\top.$$

Lý do hai véc-tơ tham số xuất hiện là chúng giải hệ thuần nhất; vì thế thêm chúng không làm thay đổi vế phải. Việc đặt hai biến tự do bằng 0 chỉ chọn một nghiệm riêng tiện tính, không khẳng định các biến ấy bắt buộc bằng 0.

## 8. Thực hành

Giải hệ

$$x+2y-z=3,\qquad 2x+4y-2z=6.$$

- [ ] Viết ma trận mở rộng.
- [ ] Xác định biến cơ bản và biến tự do sau khi khử.
- [ ] Viết một nghiệm riêng và nghiệm tổng quát.
- [ ] Kiểm tra bằng cách thay biểu thức nghiệm vào cả hai phương trình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ma trận mở rộng khử về $\begin{bmatrix}1&2&-1&\vert&3\\0&0&0&\vert&0\end{bmatrix}$. $x,y$ là biến cơ bản, $z$ tự do. Đặt $z=t$ và $y=s$, ta có $x=3-2s+t$. Một nghiệm riêng là $(3,0,0)^\top$; nghiệm tổng quát là $(3,0,0)^\top+s(-2,1,0)^\top+t(1,0,1)^\top$. Phương trình thứ hai chỉ là hai lần phương trình thứ nhất nên không thêm ràng buộc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm nghiệm riêng với nghiệm tổng quát** — nghiệm riêng là một điểm; nghiệm tổng quát mô tả mọi điểm bằng tham số.
- **Nhầm biến tự do với biến không có giá trị** — biến tự do được chọn tùy ý; các biến cơ bản phụ thuộc vào lựa chọn đó.
- **Nhầm dạng bậc thang với dạng bậc thang rút gọn** — dạng rút gọn còn yêu cầu pivot bằng 1 và là số khác 0 duy nhất trong cột.
- **Nhầm ma trận vuông với ma trận khả nghịch** — vuông là điều kiện cần, nhưng còn phải có đủ pivot để nghịch đảo tồn tại.

## 10. Giải thích bằng lời của bạn

1. Hãy diễn đạt $Ax=b$ bằng ngôn ngữ tổ hợp các cột của $A$.
2. Hãy giải thích vì sao một nghiệm thuần nhất có thể cộng vào nghiệm riêng.
3. Hãy mô tả cách nhận biết hệ vô nghiệm sau khi khử.
4. Hãy nêu khi nào tính nghịch đảo tường minh là lựa chọn không phù hợp.

## 11. Câu hỏi ôn tập

### Câu 1

Trong $Ax=b$, cách diễn giải nào dùng các cột $c_i$ của $A$?

A. Tìm các hệ số để tổng có trọng số của các cột bằng $b$  
B. Tìm một hàng của $A$ bằng véc-tơ không  
C. Sắp xếp các cột theo độ lớn của chúng  
D. Tính tích vô hướng giữa mọi cặp cột  

**Đáp án:** A. **Giải thích:** Theo định nghĩa phép nhân ma trận, $Ax=\sum_i x_i c_i$; các lựa chọn còn lại là thao tác khác.

### Câu 2

Phép nào sau đây không phải biến đổi sơ cấp bảo toàn tập nghiệm?

A. Đổi chỗ hai phương trình  
B. Nhân một phương trình với hằng số khác 0  
C. Cộng bội của một phương trình vào phương trình khác  
D. Nhân một phương trình với 0 rồi bỏ hàng cũ  

**Đáp án:** D. **Giải thích:** Phép đó có thể xóa một ràng buộc, trong khi ba phép còn lại có phép ngược và giữ nguyên nghiệm.

### Câu 3

Một ma trận dạng bậc thang có pivot lần lượt ở cột 1, 3 và 4. Với hệ có bốn ẩn, biến nào tự do?

A. Chỉ biến thứ nhất  
B. Biến thứ hai  
C. Biến thứ ba và thứ tư  
D. Không có biến tự do  

**Đáp án:** B. **Giải thích:** Cột 2 là cột duy nhất không có pivot; các cột 1, 3, 4 ứng với biến cơ bản.

### Câu 4

Những nhận định nào đúng về dạng bậc thang rút gọn? (chọn nhiều)

A. Mọi hàng toàn số 0 nằm dưới các hàng khác  
B. Mọi pivot bằng 1  
C. Pivot là số khác 0 duy nhất trong cột của nó  
D. Mọi cột của ma trận đều phải chứa pivot  

**Đáp án:** A, B, C. **Giải thích:** Dạng rút gọn thỏa định nghĩa dạng bậc thang, có pivot bằng 1 và cô lập trong cột; cột không pivot vẫn có thể tồn tại.

### Câu 5

Đúng hay sai: Nếu $x_p$ giải $Ax=b$ và $z$ giải $Az=0$, thì $x_p+z$ cũng giải $Ax=b$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $A(x_p+z)=Ax_p+Az=b+0=b$.

### Câu 6

Để tìm nghịch đảo của ma trận vuông khả nghịch $A$ bằng khử Gauss, ta bắt đầu với ma trận mở rộng nào?

A. $[I\vert A]$  
B. $[A\vert b]$ với véc-tơ $b$ tùy ý  
C. $[A\vert I]$  
D. $[A^\top\vert 0]$  

**Đáp án:** C. **Giải thích:** Biến đổi $[A\vert I]$ thành $[I\vert A^{-1}]$ nếu $A$ khả nghịch.

### Câu 7

Vì sao thực hành số thường tránh tính nghịch đảo tường minh chỉ để giải một hệ tuyến tính?

**Đáp án:** Tính nghịch đảo tường minh có thể tốn nhiều phép toán và gây vấn đề ổn định số. Thuật toán giải hệ trực tiếp thường tính nghiệm phù hợp hơn mà không cần dựng toàn bộ ma trận nghịch đảo.

## 12. Tóm tắt kiến thức

- $Ax=b$ diễn đạt việc tạo $b$ từ tổ hợp tuyến tính các cột của $A$.
- Biến đổi hàng sơ cấp giữ nguyên tập nghiệm; ma trận mở rộng ghi cả hệ số và vế phải.
- Pivot xác định biến cơ bản; cột không pivot xác định biến tự do.
- Nghiệm tổng quát bằng một nghiệm riêng cộng mọi nghiệm của hệ thuần nhất.
- Khử $[A\vert I]$ tìm nghịch đảo khi $A$ vuông và khả nghịch; bài toán số lớn thường cần thuật toán phù hợp hơn.

## 13. Tài liệu tham khảo

- Toán cho học máy I: Nền tảng
- Đại số tuyến tính
- Hệ phương trình tuyến tính và khử Gauss
- Không gian vectơ và hạt nhân của ánh xạ tuyến tính

## 14. Bài học tiếp theo

Tiếp tục với [Không gian véc-tơ, không gian con và tổ hợp tuyến tính](./03-khong-gian-vec-to-khong-gian-con-va-to-hop-tuyen.md) để hiểu tập nghiệm thuần nhất như một không gian có cấu trúc và cách tạo véc-tơ từ tổ hợp tuyến tính.
