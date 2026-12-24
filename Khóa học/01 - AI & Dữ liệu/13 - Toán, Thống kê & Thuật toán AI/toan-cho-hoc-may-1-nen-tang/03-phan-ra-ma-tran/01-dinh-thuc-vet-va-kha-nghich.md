---
id: "toan-hoc-may--12"
title: "Định thức, vết và khả nghịch"
description: "Tính định thức và vết, rồi dùng định thức để nhận biết khả nghịch và hiểu tác động hình học của ma trận vuông."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "ma-tran", "dinh-thuc", "kha-nghich"]
objectives:
  - "Giải thích định thức như hệ số co giãn thể tích có dấu và nêu liên hệ với tính khả nghịch."
  - "Tính định thức ma trận cấp hai, cấp ba và ma trận tam giác bằng các quy tắc phù hợp."
  - "Tính vết và vận dụng các tính chất cơ bản của định thức để kiểm tra kết quả."
  - "Phân biệt ý nghĩa của định thức, vết và nghịch đảo trong một phép biến đổi tuyến tính."
prerequisites:
  - "Ôn tập: Hình học giải tích"
assessment: true
---

# Định thức, vết và khả nghịch

> [!SUMMARY] Tóm tắt nhanh
> Định thức tóm tắt cách ma trận vuông làm đổi thể tích và cho biết phép biến đổi có thể đảo ngược hay không. Vết là tổng các phần tử đường chéo, một đại lượng tóm tắt khác sẽ kết nối tự nhiên với trị riêng ở phần kế tiếp.

## 1. Tổng quan

Trong bài [Ôn tập: Hình học giải tích](../02-hinh-hoc-giai-tich/06-on-tap-hinh-hoc-giai-tich.md), ta đã dùng véc-tơ để mô tả độ dài, góc và phép biến đổi hình học. Giờ đây, các véc-tơ được đặt làm cột của một ma trận vuông. Định thức cho biết phép biến đổi ấy làm thể tích co giãn bao nhiêu và có làm mất chiều hay không. Vết, tức tổng các phần tử trên đường chéo, cung cấp một con số tóm tắt bổ sung. Hai đại lượng này chuẩn bị nền tảng cho việc học trị riêng và các phân rã ma trận.

## 2. Mục tiêu học tập

- [ ] Giải thích định thức như hệ số co giãn thể tích có dấu và nêu liên hệ với tính khả nghịch.
- [ ] Tính định thức ma trận cấp hai, cấp ba và ma trận tam giác bằng các quy tắc phù hợp.
- [ ] Tính vết và vận dụng các tính chất cơ bản của định thức để kiểm tra kết quả.
- [ ] Phân biệt ý nghĩa của định thức, vết và nghịch đảo trong một phép biến đổi tuyến tính.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Hình học giải tích](../02-hinh-hoc-giai-tich/06-on-tap-hinh-hoc-giai-tich.md). Cần nhớ véc-tơ cột, phép nhân ma trận, cơ sở chuẩn và ý nghĩa của hai véc-tơ độc lập tuyến tính. Với ma trận vuông $A$, phép biến đổi $x\mapsto Ax$ đưa các véc-tơ cột chuẩn thành chính các cột của $A$.

## 4. Thử đoán trước

1. Nếu hai cột của một ma trận vuông phụ thuộc tuyến tính, thể tích do chúng tạo ra có thể khác 0 không?
2. Một ma trận có định thức bằng 0 có nghịch đảo không?
3. Vết của ma trận có phải là tổng mọi phần tử của ma trận không?

## 5. Kiến thức cốt lõi

### 5.1. Định thức đo điều gì?

**Determinant** (định thức) của ma trận vuông $A\in\mathbb R^{n\times n}$ là một số thực, viết $\det(A)$ hoặc $|A|$. Ký hiệu $|A|$ ở đây là định thức, không phải giá trị tuyệt đối của từng phần tử ma trận.

Nếu cột của $A$ là các véc-tơ tạo thành một hình hộp song song trong $\mathbb R^n$, thì $|\det(A)|$ là thể tích của hình đó. Dấu của định thức cho biết hướng của bộ véc-tơ so với cơ sở chuẩn. Đổi chỗ hai cột làm đổi hướng, vì thế đổi dấu định thức nhưng không đổi thể tích.

Trong mặt phẳng, hai cột tạo một hình bình hành; trị tuyệt đối định thức bằng diện tích. Nếu hai cột cùng phương, hình bình hành bị ép thành đoạn thẳng và diện tích bằng 0. Trong không gian ba chiều, ba cột tạo hình hộp; trị tuyệt đối định thức bằng thể tích. Ý tưởng tương tự đúng ở số chiều cao hơn.

### 5.2. Các cách tính cơ bản

Với ma trận một phần tử, định thức chính là phần tử đó: $\det([a])=a$. Với ma trận cấp hai:

$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.$$

Với ma trận cấp ba, quy tắc Sarrus cộng ba tích theo các đường chéo xuôi và trừ ba tích theo các đường chéo ngược. Quy tắc này chỉ dùng cho cấp ba, không mở rộng trực tiếp thành công thức cho cấp cao hơn.

Một ma trận tam giác trên có các số 0 dưới đường chéo; ma trận tam giác dưới có số 0 phía trên đường chéo. Với cả hai loại, định thức bằng tích các phần tử đường chéo: $\det(T)=\prod_{i=1}^n T_{ii}$. Tính chất này thường tránh được nhiều phép tính.

### 5.3. Khai triển Laplace

**Laplace expansion** (khai triển Laplace) tính định thức bằng cách khai triển theo một hàng hoặc một cột. Bỏ hàng $k$ và cột $j$ khỏi $A$ tạo ma trận con $A_{k,j}$. Định thức của ma trận con gọi là minor; nhân với dấu $(-1)^{k+j}$ ta được cofactor.

Khai triển theo cột $j$ là
$$\det(A)=\sum_{k=1}^n(-1)^{k+j}a_{kj}\det(A_{k,j}).$$
Khai triển theo hàng $j$ là
$$\det(A)=\sum_{k=1}^n(-1)^{j+k}a_{jk}\det(A_{j,k}).$$

Có thể lặp lại việc khai triển để đưa bài toán về định thức cấp hai. Hãy chọn hàng hoặc cột có nhiều số 0 để giảm số hạng phải tính.

### 5.4. Định thức và khả nghịch

**Invertible matrix** (ma trận khả nghịch) là ma trận vuông có phép biến đổi ngược, tức tồn tại $A^{-1}$ sao cho $AA^{-1}=A^{-1}A=I$. Định lý nền tảng cho biết:

$$A\text{ khả nghịch}\iff \det(A)\ne 0.$$

Với ma trận cấp hai, công thức $A^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ chỉ có nghĩa khi $ad-bc\ne0$. Nếu định thức bằng 0 thì các cột phụ thuộc tuyến tính, phép biến đổi ép ít nhất một hướng thành suy biến và không thể khôi phục đầu vào duy nhất.

### 5.5. Vết và các tính chất hữu ích

**Trace** (vết) của ma trận vuông là tổng các phần tử đường chéo: $\operatorname{tr}(A)=\sum_i a_{ii}$. Vết không đo thể tích và không phải tổng mọi phần tử. Chẳng hạn, với ma trận cấp hai, định thức là $a_{11}a_{22}-a_{12}a_{21}$ còn vết là $a_{11}+a_{22}$.

Một số tính chất giúp kiểm tra phép tính: $\det(AB)=\det(A)\det(B)$; $\det(A^\top)=\det(A)$; nếu $A$ khả nghịch thì $\det(A^{-1})=1/\det(A)$. Hai ma trận đồng dạng biểu diễn cùng một phép biến đổi trong hai cơ sở khác nhau nên có cùng định thức. Tương tự, vết cũng không đổi khi chuyển giữa các biểu diễn đồng dạng.

| Đại lượng | Cách tính | Điều gợi ý |
|---|---|---|
| $\det(A)$ | Tổ hợp các phần tử của ma trận vuông | Co giãn thể tích có dấu; bằng 0 khi suy biến |
| $\operatorname{tr}(A)$ | Cộng các phần tử đường chéo | Tổng tóm tắt liên hệ với trị riêng |
| $A^{-1}$ | Ma trận thực hiện phép biến đổi ngược | Tồn tại khi và chỉ khi định thức khác 0 |

### 5.6. Từ định thức đến phân rã ma trận

Các con số đặc trưng như định thức và trị riêng tóm tắt tính chất của ma trận vuông. Sau đó, phân rã ma trận biểu diễn ma trận bằng các thừa số có cấu trúc dễ diễn giải hơn. Phân rã Cholesky áp dụng cho ma trận đối xứng xác định dương; chéo hóa diễn tả phép biến đổi trong một cơ sở thích hợp; SVD mở rộng ý tưởng phân tích sang cả ma trận không vuông. Các kỹ thuật này có ích khi dữ liệu được biểu diễn bằng ma trận lớn, chẳng hạn trong giảm chiều và ước lượng mật độ.

```mermaid
flowchart LR
A["Ma trận vuông"] --> B["Định thức và vết"]
B --> C["Kiểm tra khả nghịch"]
B --> D["Trị riêng"]
D --> E["Chéo hóa"]
D --> F["Phân rã SVD"]
E --> G["Giảm chiều"]
F --> G
```

## 6. Giải thích chi tiết

Hãy hình dung ma trận nhận các véc-tơ cơ sở làm đầu vào. Các cột của ma trận chính là ảnh của các véc-tơ đó. Nếu các ảnh vẫn độc lập, chúng tạo thành một hình có thể tích khác 0. Nếu chúng bị ép vào cùng một mặt phẳng, đường thẳng hoặc điểm trong không gian thấp chiều hơn, thể tích bằng 0. Khi ấy, nhiều đầu vào có thể dẫn đến cùng đầu ra, nên phép biến đổi không đảo ngược được.

Định thức của tích phản ánh hai lần biến đổi liên tiếp: thể tích được nhân lần lượt với $\det(A)$ và $\det(B)$, do đó tổng hệ số là tích của chúng. Chuyển vị không làm đổi định thức vì đổi cách nhìn hàng thành cột không đổi hệ số thể tích. Nghịch đảo phải khôi phục thể tích ban đầu, nên hệ số co giãn của nó là nghịch đảo của hệ số ban đầu.

> [!TIP] Chọn đường tính
> Với ma trận tam giác, nhân đường chéo. Với cấp hai, dùng $ad-bc$. Với cấp ba, có thể dùng Sarrus hoặc Laplace. Với cấp lớn, khai triển Laplace vẫn đúng nhưng thường tốn nhiều phép tính; trong thực hành số, phép khử thường phù hợp hơn để kiểm tra khả nghịch.

> [!WARNING] Tránh nhầm ký hiệu
> $|A|$ thường viết tắt cho định thức khi $A$ là ma trận. Nó không có nghĩa là lấy trị tuyệt đối từng ô. Trị tuyệt đối chỉ lấy sau khi đã có con số định thức, chẳng hạn $|\det(A)|$ để có thể tích không âm.

> [!NOTE] Vết và trị riêng
> Vết sẽ có vai trò rõ hơn ở bài tiếp theo: với ma trận vuông, vết bằng tổng các trị riêng nếu tính cả bội đại số trên trường phức. Ở đây chỉ cần nhớ định nghĩa trực tiếp là tổng đường chéo.

Định thức và vết không thay thế toàn bộ ma trận. Hai ma trận có cùng định thức và vết vẫn có thể tác động rất khác nhau lên từng véc-tơ. Chúng là các chỉ dấu gọn, hữu ích để kiểm tra và nối sang khái niệm sâu hơn, chứ không mô tả trọn vẹn phép biến đổi.

## 7. Ví dụ minh họa

**Ví dụ minh họa:** Giả sử một biến đổi trong mặt phẳng được biểu diễn bởi $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$. Ta muốn biết liệu biến đổi có đảo ngược được không và diện tích bị co giãn thế nào.

1. Dùng công thức cấp hai: $\det(A)=2\cdot3-1\cdot1=5$.
2. Vì định thức khác 0, $A$ khả nghịch. Phép biến đổi không ép mặt phẳng xuống đường thẳng.
3. Trị tuyệt đối định thức là $5$, nên diện tích hình bình hành tạo bởi hai cột của $A$ gấp 5 lần diện tích hình vuông đơn vị.
4. Định thức dương nghĩa là hướng được giữ nguyên so với cơ sở chuẩn.
5. Vết là $2+3=5$. Con số này khác định thức về định nghĩa và ý nghĩa; trùng giá trị ở ví dụ này chỉ là ngẫu nhiên.

## 8. Thực hành

Cho $T=\begin{pmatrix}2&1&0\\0&-3&4\\0&0&5\end{pmatrix}$.

- [ ] Tính $\det(T)$ bằng tính chất ma trận tam giác.
- [ ] Kết luận $T$ có khả nghịch không.
- [ ] Tính $\operatorname{tr}(T)$.
- [ ] Nêu hệ số đổi thể tích có dấu của phép biến đổi $x\mapsto Tx$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ma trận tam giác nên định thức là tích đường chéo: $2\cdot(-3)\cdot5=-30$. Vì định thức khác 0, $T$ khả nghịch. Vết bằng $2+(-3)+5=4$. Hệ số co giãn thể tích có dấu là $-30$; thể tích không dấu được nhân với $30$ và hướng bị đảo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm định thức với giá trị tuyệt đối** — định thức có thể âm; chỉ $|\det(A)|$ mới là thể tích không âm.
- **Nhầm vết với tổng mọi phần tử** — vết chỉ cộng các ô nằm trên đường chéo chính.
- **Dùng Sarrus cho ma trận cấp bốn** — quy tắc này chỉ dành cho ma trận cấp ba; dùng khai triển hoặc phương pháp phù hợp khác.
- **Cho rằng định thức khác 0 nghĩa là mọi véc-tơ đều dài ra** — định thức chỉ cho hệ số đổi thể tích tổng thể, từng hướng có thể co hoặc giãn khác nhau.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng hình dung hình học vì sao định thức bằng 0 báo hiệu phép biến đổi suy biến.
2. Hãy mô tả sự khác nhau giữa định thức và trị tuyệt đối của định thức.
3. Hãy nêu cách nhận biết nhanh định thức ma trận tam giác.
4. Hãy giải thích vì sao ma trận khả nghịch phải có định thức khác 0.

## 11. Câu hỏi ôn tập

### Câu 1

Định thức của ma trận vuông biểu thị điều gì một cách hình học?

A. Hệ số co giãn thể tích có dấu của phép biến đổi  
B. Tổng độ dài của mọi cột trong ma trận  
C. Góc lớn nhất giữa hai cột kề nhau  
D. Số phần tử khác 0 trên đường chéo chính  

**Đáp án:** A. **Giải thích:** Trị tuyệt đối định thức cho hệ số đổi thể tích, còn dấu cho biết hướng; các lựa chọn còn lại không phải ý nghĩa của định thức.

### Câu 2

Ma trận $M=\begin{pmatrix}4&2\\3&1\end{pmatrix}$ có định thức bằng bao nhiêu?

A. $10$  
B. $-2$  
C. $-6$  
D. $2$  

**Đáp án:** B. **Giải thích:** $4\cdot1-2\cdot3=-2$; các giá trị khác không bằng hiệu hai tích theo công thức định thức cấp hai.

### Câu 3

Định thức của ma trận tam giác $\begin{pmatrix}2&7&1\\0&-1&4\\0&0&3\end{pmatrix}$ bằng bao nhiêu?

A. $6$  
B. $-5$  
C. $-6$  
D. $24$  

**Đáp án:** C. **Giải thích:** Định thức là tích đường chéo $2\cdot(-1)\cdot3=-6$; các phần tử ngoài đường chéo không tham gia tích này.

### Câu 4

Điều kiện nào tương đương với việc ma trận vuông $A$ khả nghịch?

A. $\operatorname{tr}(A)=0$  
B. Mọi phần tử của $A$ đều dương  
C. $A$ có ít nhất một phần tử khác 0  
D. $\det(A)\ne0$  

**Đáp án:** D. **Giải thích:** Định thức khác 0 khi và chỉ khi ma trận vuông khả nghịch; vết hay dấu của từng phần tử không quyết định điều đó.

### Câu 5

Chọn nhiều tính chất đúng của định thức với các ma trận vuông phù hợp kích thước.

A. $\det(A^\top)=\det(A)$  
B. $\det(AB)=\det(A)+\det(B)$  
C. Nếu $A$ khả nghịch thì $\det(A^{-1})=1/\det(A)$  
D. Hai ma trận đồng dạng luôn có định thức khác nhau  

**Đáp án:** A, C. **Giải thích:** Định thức bất biến qua chuyển vị và định thức nghịch đảo là nghịch đảo của định thức. Định thức tích là tích, không phải tổng; ma trận đồng dạng có cùng định thức.

### Câu 6

Đúng hay sai: nếu một ma trận vuông có định thức bằng 0 thì các cột của nó phụ thuộc tuyến tính và ma trận không khả nghịch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Định thức bằng 0 tương đương với các cột phụ thuộc tuyến tính, và cũng tương đương với không khả nghịch.

### Câu 7

Giả sử một ma trận vuông $P$ biểu diễn phép biến đổi trong mặt phẳng và $\det(P)=-3$. Hãy giải thích ngắn ý nghĩa về thể tích và hướng.

**Đáp án:** Diện tích bị nhân với $3$; dấu âm cho biết phép biến đổi đảo hướng so với cơ sở chuẩn. Vì định thức khác 0 nên phép biến đổi khả nghịch.

### Câu 8

Một ma trận vuông có vết bằng $7$. Điều gì được cộng để nhận con số này?

A. Tất cả các phần tử ngoài đường chéo  
B. Các phần tử trên đường chéo chính  
C. Bình phương từng phần tử của ma trận  
D. Tích các phần tử trên đường chéo  

**Đáp án:** B. **Giải thích:** Vết là tổng các phần tử đường chéo chính; tích đường chéo cho định thức của ma trận tam giác, không phải vết.

## 12. Tóm tắt kiến thức

- Định thức chỉ xác định cho ma trận vuông; trị tuyệt đối của nó là hệ số đổi thể tích, dấu mô tả hướng.
- Cấp hai dùng $ad-bc$, cấp ba có thể dùng Sarrus, còn ma trận tam giác có định thức bằng tích đường chéo.
- Khai triển Laplace quy định thức cấp $n$ về định thức các ma trận con cấp $n-1$.
- Ma trận vuông khả nghịch khi và chỉ khi định thức khác 0.
- Định thức của tích là tích các định thức; chuyển vị giữ nguyên định thức; vết là tổng các phần tử đường chéo.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy I: Nền tảng.
- Determinant and Trace
- Matrix Decompositions
- Đại số tuyến tính

## 14. Bài học tiếp theo

Học tiếp [Trị riêng, véc-tơ riêng và ý nghĩa của chúng](./02-tri-rieng-vec-to-rieng-va-y-nghia-cua-chung.md) để hiểu thêm những hướng đặc biệt mà phép biến đổi ma trận chỉ co giãn mà không đổi hướng véc-tơ.
