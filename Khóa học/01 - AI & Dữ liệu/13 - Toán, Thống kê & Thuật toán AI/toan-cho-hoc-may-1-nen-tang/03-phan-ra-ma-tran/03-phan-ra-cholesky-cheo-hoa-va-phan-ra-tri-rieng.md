---
id: "toan-hoc-may--14"
title: "Phân rã Cholesky, chéo hóa và phân rã trị riêng"
description: "Giải thích và vận dụng Cholesky, chéo hóa trực giao và phân rã trị riêng để khai thác cấu trúc ma trận đối xứng."
order: 3
duration: 32
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "phan-ra-ma-tran", "tri-rieng", "cholesky"]
objectives:
  - "Giải thích điều kiện tồn tại và ý nghĩa của phân rã Cholesky, chéo hóa."
  - "Tính phân rã trị riêng của ma trận đối xứng nhỏ và kiểm tra kết quả."
  - "Vận dụng chéo hóa để tính lũy thừa và định thức của ma trận."
  - "So sánh phân rã trị riêng với SVD về điều kiện áp dụng và vai trò hình học."
prerequisites:
  - "Trị riêng, véc-tơ riêng và ý nghĩa của chúng"
assessment: true
---

# Phân rã Cholesky, chéo hóa và phân rã trị riêng
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách viết ma trận thành các thừa số dễ diễn giải và tính toán. Chéo hóa đặc biệt gọn cho ma trận đối xứng; Cholesky tận dụng tính xác định dương, còn SVD mở rộng ý tưởng sang mọi ma trận.

## 1. Tổng quan
Trị riêng mô tả những hướng mà phép biến đổi ma trận chỉ co giãn hoặc đảo chiều. Khi có đủ véc-tơ riêng độc lập, ta có thể đổi sang một hệ tọa độ thuận tiện để ma trận trở thành đường chéo. Ma trận đối xứng thực có tính chất mạnh hơn: luôn có thể chéo hóa bằng một cơ sở trực chuẩn. Bài này nối ý tưởng đó với Cholesky, cách tính lũy thừa và SVD, chuẩn bị cho việc lựa chọn phân rã trong bài toán dữ liệu.

## 2. Mục tiêu học tập
- [ ] Giải thích điều kiện tồn tại và ý nghĩa của phân rã Cholesky, chéo hóa.
- [ ] Tính phân rã trị riêng của ma trận đối xứng nhỏ và kiểm tra kết quả.
- [ ] Vận dụng chéo hóa để tính lũy thừa và định thức của ma trận.
- [ ] So sánh phân rã trị riêng với SVD về điều kiện áp dụng và vai trò hình học.

## 3. Kiến thức cần chuẩn bị
Ôn [Trị riêng, véc-tơ riêng và ý nghĩa của chúng](./02-tri-rieng-vec-to-rieng-va-y-nghia-cua-chung.md). Nhớ rằng $Ax=\lambda x$ với $x\ne0$ định nghĩa một véc-tơ riêng; các véc-tơ riêng độc lập có thể tạo thành cơ sở. Một ma trận trực giao $P$ thỏa $P^\top P=I$, nên $P^{-1}=P^\top$.

## 4. Thử đoán trước
1. Vì sao đổi sang cơ sở gồm các véc-tơ riêng có thể làm phép tính ma trận dễ hơn?
2. Nếu ma trận đối xứng, ta có cần lo thiếu véc-tơ riêng để lập cơ sở không?
3. Ma trận chữ nhật có thể có phân rã trị riêng theo nghĩa $A=PDP^{-1}$ không?

## 5. Kiến thức cốt lõi

### 5.1. Chéo hóa và định lý phổ
**Eigendecomposition** (phân rã trị riêng) viết ma trận vuông thành $A=PDP^{-1}$, trong đó các cột của $P$ là véc-tơ riêng độc lập và $D$ chứa trị riêng tương ứng trên đường chéo. Điều kiện cốt yếu là có đủ một cơ sở véc-tơ riêng. Nếu ma trận khuyết, không thể thực hiện phân rã này; dạng chuẩn Jordan xử lý một số trường hợp khuyết nhưng nằm ngoài phạm vi bài.

**Spectral theorem** (định lý phổ) đảm bảo mọi ma trận đối xứng thực $S\in\mathbb R^{n\times n}$ chéo hóa được bằng cơ sở trực chuẩn: $S=PDP^\top$, với $P^\top P=I$. Vì thế, đổi cơ sở bằng $P^\top$ đưa tọa độ sang các hướng riêng, $D$ co giãn từng hướng theo trị riêng, rồi $P$ đưa kết quả về hệ tọa độ ban đầu.

### 5.2. Cholesky
**Cholesky decomposition** (phân rã Cholesky) biểu diễn ma trận đối xứng xác định dương $S$ dưới dạng $S=LL^\top$, trong đó $L$ là ma trận tam giác dưới. Đây là cách viết riêng tận dụng điều kiện xác định dương, không phải mọi ma trận vuông đều có Cholesky thực. Nếu ma trận chỉ nửa xác định dương thì có thể cần dạng Cholesky suy biến hoặc xử lý riêng.

Cholesky không đưa trị riêng lên đường chéo. Nó biểu diễn ma trận qua hai thừa số tam giác, hữu ích khi giải hệ $Sx=b$ hoặc mô tả dạng toàn phương. Vì vậy, nó khác với chéo hóa dù cả hai đều khai thác cấu trúc của ma trận.

### 5.3. Tính toán từ chéo hóa
Nếu $A=PDP^{-1}$ thì $A^k=PD^kP^{-1}$ với số nguyên dương $k$. Lũy thừa của $D$ chỉ cần nâng từng phần tử đường chéo lên lũy thừa $k$. Đồng thời, $\det(A)=\det(D)$ vì $\det(P)\det(P^{-1})=1$; do đó định thức bằng tích các trị riêng, tính theo số lần lặp.

### 5.4. SVD và ý nghĩa hình học
**Singular value decomposition (SVD)** (phân rã giá trị kỳ dị) tồn tại với mọi $A\in\mathbb R^{m\times n}$, kể cả ma trận chữ nhật: $A=U\Sigma V^\top$. $U$ và $V$ là ma trận trực giao; $\Sigma$ cùng kích thước với $A$, có các giá trị không âm trên đường chéo và số 0 ở các vị trí còn lại. Các giá trị kỳ dị thường được xếp giảm dần. Cột của $U$ là véc-tơ kỳ dị trái, cột của $V$ là véc-tơ kỳ dị phải.

| Phân rã | Điều kiện áp dụng | Ma trận giữa | Ý nghĩa đổi tọa độ |
|---|---|---|---|
| Trị riêng $PDP^{-1}$ | Vuông, có đủ véc-tơ riêng | $D$ chứa trị riêng, có thể âm hoặc phức | Một cơ sở riêng được đổi rồi đổi ngược |
| Trị riêng đối xứng $PDP^\top$ | Vuông, đối xứng thực | $D$ thực | Cơ sở trực chuẩn trong cùng không gian |
| Cholesky $LL^\top$ | Đối xứng xác định dương | Hai thừa số tam giác | Tách cấu trúc xác định dương |
| SVD $U\Sigma V^\top$ | Mọi kích thước $m\times n$ | $\Sigma$ không âm, cùng kích thước $A$ | Đổi cơ sở ở miền xác định và miền giá trị |

SVD thực hiện đổi cơ sở ở miền xác định bằng $V^\top$, co giãn và có thể thêm/bớt chiều bằng $\Sigma$, rồi đổi cơ sở ở miền giá trị bằng $U$. Nếu $A$ đối xứng xác định dương thì SVD trùng với phân rã trị riêng: có thể chọn $U=V=P$ và $\Sigma=D$.

## 6. Giải thích chi tiết
Trong chéo hóa, ma trận $P^{-1}$ đọc véc-tơ đầu vào theo cơ sở riêng. $D$ nhân riêng từng tọa độ với trị riêng tương ứng. Cuối cùng $P$ chuyển véc-tơ đã biến đổi về tọa độ chuẩn. Với ma trận đối xứng, các hướng riêng có thể chọn trực chuẩn, nên bước đổi cơ sở chính là phép quay hoặc phản xạ trực giao và phép nghịch đảo đơn giản là chuyển vị.

Với SVD, đầu vào và đầu ra có thể thuộc hai không gian có số chiều khác nhau. Chẳng hạn, phép biến đổi từ $\mathbb R^2$ sang $\mathbb R^3$ trước hết đổi hướng trong mặt phẳng bằng $V^\top$, sau đó $\Sigma$ co giãn theo các giá trị kỳ dị và nhúng mặt phẳng vào không gian ba chiều; tọa độ thứ ba ở bước giữa có thể bằng 0. $U$ xoay mặt phẳng đó trong không gian đầu ra. Đây là điểm khác với chéo hóa, vốn dùng một cơ sở cho cùng một không gian.

Có thể dựng SVD từ $A^\top A$: ma trận này đối xứng nửa xác định dương, nên có cơ sở trực chuẩn riêng. Các véc-tơ riêng là véc-tơ kỳ dị phải, còn trị riêng $\lambda_i$ bằng bình phương giá trị kỳ dị $\sigma_i^2$. Tương tự, véc-tơ riêng của $AA^\top$ cho véc-tơ kỳ dị trái; hai ma trận có cùng trị riêng khác 0. Với $\sigma_i>0$, $u_i=Av_i/\sigma_i$, do đó $Av_i=\sigma_i u_i$. Các véc-tơ kỳ dị phải ứng với giá trị 0 tạo cơ sở trực chuẩn cho kernel của $A$.


Ví dụ minh họa: Ma trận đối xứng $\begin{bmatrix}5/2&-1\\-1&5/2\end{bmatrix}$ có trị riêng $7/2$ và $3/2$, với hai hướng riêng trực chuẩn tỷ lệ với $(1,-1)^\top$ và $(1,1)^\top$. Bởi vậy các giá trị đường chéo cho phép tính định thức bằng $21/4$ và lũy thừa bằng cách nâng riêng từng trị riêng.

Một ví dụ SVD khác là ma trận $A=\begin{bmatrix}1&0&1\\-2&1&0\end{bmatrix}$ kích thước $2\times3$. Phân rã có hạng 2, hai giá trị kỳ dị là 6 và 1, nên $\Sigma=\begin{bmatrix}6&0&0\\0&1&0\end{bmatrix}$; véc-tơ kỳ dị phải thứ ba thuộc kernel. Trong ví dụ đánh giá phim, ma trận 4 phim × 3 người có các hàng $(5,5,1)$, $(5,5,0)$, $(0,0,5)$, $(1,0,4)$ cho Star Wars, Blade Runner, Amelie và Delicatessen. SVD hiển thị các giá trị kỳ dị xấp xỉ $9.6438$, $6.3639$ và $0.7056$, minh họa việc tách xu hướng chung khỏi các hướng yếu hơn.
> [!TIP] Mẹo kiểm tra
> Sau khi phân rã, kiểm tra $P^\top P=I$ nếu ma trận đối xứng, rồi nhân lại $PDP^\top$ để xem có thu được ma trận ban đầu.

> [!WARNING] Cảnh báo số
> Dù có thể suy ra SVD qua trị riêng của $A^\top A$, cách tính này thường kém ổn định số trên máy tính. Thư viện số thường dùng thuật toán SVD trực tiếp.

## 7. Ví dụ minh họa
Giả sử ta muốn chéo hóa $A=\begin{bmatrix}5&-2\\-2&5\end{bmatrix}$ để tính $A^2$. Đây là ma trận đối xứng.

1. Hướng $(1,1)^\top$ cho $A(1,1)^\top=(3,3)^\top$, nên có trị riêng $3$. Hướng $(1,-1)^\top$ cho $A(1,-1)^\top=(7,-7)^\top$, nên có trị riêng $7$.
2. Chuẩn hóa hai véc-tơ trực giao này, lập $P=\frac{1}{\sqrt2}\begin{bmatrix}1&1\\-1&1\end{bmatrix}$ và $D=\begin{bmatrix}7&0\\0&3\end{bmatrix}$. Khi đó $P^\top P=I$ và $A=PDP^\top$.
3. Tính $A^2=PD^2P^\top$, với $D^2=\begin{bmatrix}49&0\\0&9\end{bmatrix}$. Nhân lại được $A^2=\begin{bmatrix}29&-20\\-20&29\end{bmatrix}$.

Lý do phép tính gọn là hai hướng riêng không trộn lẫn khi áp dụng $A$; mỗi hướng chỉ được nhân lần lượt 7 hoặc 3.

## 8. Thực hành
Cho $S=\begin{bmatrix}4&1\\1&4\end{bmatrix}$. Tìm trị riêng và véc-tơ riêng trực chuẩn, viết phân rã $S=PDP^\top$, rồi tính định thức bằng tích trị riêng. Thử tìm một phân rã Cholesky $S=LL^\top$.

- [ ] Kiểm tra $S$ đối xứng.
- [ ] Tính ảnh của $(1,1)^\top$ và $(1,-1)^\top$.
- [ ] Chuẩn hóa hai hướng và lập $P,D$.
- [ ] Kiểm tra định thức từ $D$ và từ $S$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hai hướng trên có trị riêng lần lượt là 5 và 3. Chọn $P=\frac{1}{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}$, $D=\operatorname{diag}(5,3)$, nên $S=PDP^\top$ và $\det(S)=15$. Một Cholesky là $L=\begin{bmatrix}2&0\\1/2&\sqrt{15}/2\end{bmatrix}$; nhân $LL^\top$ thu lại $S$.

</details>

## 9. Những lỗi thường gặp
- **Nhầm chéo hóa với Cholesky** — một bên dùng véc-tơ riêng và trị riêng, bên kia dùng thừa số tam giác của ma trận xác định dương.
- **Nhầm mọi ma trận đều chéo hóa được** — chỉ ma trận có đủ véc-tơ riêng độc lập; ma trận đối xứng thực thì luôn có.
- **Nhầm SVD với phân rã trị riêng** — SVD áp dụng cả ma trận chữ nhật và dùng hai cơ sở trực giao.
- **Nhầm giá trị kỳ dị với trị riêng** — giá trị kỳ dị không âm và là căn bậc hai trị riêng của $A^\top A$.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vai trò của $P$, $D$ và $P^{-1}$ trong chéo hóa.
2. Vì sao ma trận đối xứng có thể dùng $P^\top$ thay cho $P^{-1}$?
3. Khi nào Cholesky là lựa chọn phù hợp?
4. SVD mô tả phép biến đổi giữa hai không gian như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1
Điều kiện nào cho phép viết ma trận vuông $A=PDP^{-1}$?

A. $A$ phải có đủ véc-tơ riêng độc lập tạo thành cơ sở  
B. $A$ phải có mọi phần tử dương  
C. $A$ phải có định thức bằng 1  
D. $A$ phải là ma trận chữ nhật  

**Đáp án:** A. **Giải thích:** Các cột của $P$ cần là một cơ sở gồm véc-tơ riêng.

### Câu 2
Kết luận nào luôn đúng với ma trận đối xứng thực?

A. Mọi trị riêng đều bằng nhau  
B. Ma trận có cơ sở trực chuẩn gồm các véc-tơ riêng  
C. Mọi trị riêng đều dương  
D. Ma trận nhất thiết có định thức 1  

**Đáp án:** B. **Giải thích:** Định lý phổ bảo đảm có thể chéo hóa trực giao; trị riêng có thể âm hoặc bằng 0.

### Câu 3
Phân rã Cholesky dạng $S=LL^\top$ phù hợp với loại ma trận nào?

A. Ma trận phản đối xứng bất kỳ  
B. Ma trận chữ nhật có hạng bất kỳ  
C. Ma trận đối xứng xác định dương  
D. Ma trận có trị riêng phức bắt buộc  

**Đáp án:** C. **Giải thích:** Điều kiện chuẩn để có Cholesky thực là đối xứng xác định dương.

### Câu 4
Chọn các nhận định đúng về SVD (chọn nhiều).

A. Chỉ tồn tại cho ma trận vuông  
B. $V$ chứa cơ sở trực chuẩn của miền xác định  
C. Giá trị kỳ dị có thể âm  
D. $U$ chứa véc-tơ kỳ dị trái trực chuẩn  

**Đáp án:** B, D. **Giải thích:** SVD áp dụng cho mọi ma trận; các giá trị kỳ dị không âm, còn $U,V$ trực giao.

### Câu 5
Đúng hay sai: Nếu $A=PDP^{-1}$ thì $\det(A)$ bằng tích các phần tử đường chéo của $D$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Định thức nhân qua các thừa số và $\det(P)\det(P^{-1})=1$.

### Câu 6
Với SVD $A=U\Sigma V^\top$, phép nào trước tiên đổi tọa độ trong miền xác định sang cơ sở kỳ dị phải?

A. $U$  
B. $\Sigma$  
C. $V^\top$  
D. $U^\top$  

**Đáp án:** C. **Giải thích:** $V^\top$ tác động trước, rồi đến co giãn bởi $\Sigma$ và đổi cơ sở đầu ra bởi $U$.

### Câu 7
Giả sử $A^\top A$ có trị riêng 9 ứng với véc-tơ riêng đơn vị $v$. Giá trị kỳ dị tương ứng là bao nhiêu, và véc-tơ $Av$ liên hệ thế nào với véc-tơ kỳ dị trái $u$?

**Đáp án:** Giá trị kỳ dị là $3$, vì nó là căn bậc hai của 9. Nếu $Av\ne0$, véc-tơ kỳ dị trái tương ứng là $u=Av/3$, nên $Av=3u$.

## 12. Tóm tắt kiến thức
- Chéo hóa viết $A=PDP^{-1}$ khi có đủ véc-tơ riêng độc lập.
- Ma trận đối xứng thực luôn có phân rã trực giao $PDP^\top$.
- Cholesky viết ma trận đối xứng xác định dương thành $LL^\top$.
- Chéo hóa giúp tính lũy thừa và định thức qua ma trận đường chéo.
- SVD tồn tại cho mọi ma trận, kể cả chữ nhật; $A^\top A$ liên hệ với các giá trị kỳ dị.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Toán cho học máy I: Nền tảng.
- Định lý phổ, phân rã Cholesky, phân rã giá trị kỳ dị.

## 14. Bài học tiếp theo
Học [Phân rã giá trị kỳ dị và xấp xỉ hạng thấp](./04-phan-ra-gia-tri-ky-di-va-xap-xi-hang-thap.md) để đi sâu vào cách SVD biểu diễn và nén dữ liệu.
