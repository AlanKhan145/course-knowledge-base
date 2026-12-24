---
id: "toan-hoc-may--17"
title: "Ôn tập: Phân rã ma trận"
description: "Hệ thống hóa và vận dụng định thức, trị riêng, Cholesky, chéo hóa và SVD để chọn cách phân rã phù hợp."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "phan-ra-ma-tran", "tri-rieng", "svd"]
objectives:
  - "Giải thích vai trò của định thức, vết, trị riêng và véc-tơ riêng."
  - "So sánh điều kiện và kết quả của Cholesky, chéo hóa và SVD."
  - "Vận dụng SVD để mô tả xấp xỉ hạng thấp và sai số phổ."
  - "Chọn phương pháp phân rã dựa trên kích thước và tính chất ma trận."
prerequisites:
  - "Lựa chọn phân rã trong bài toán dữ liệu"
assessment: true
---

# Ôn tập: Phân rã ma trận
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các phép đo đặc trưng của ma trận với những cách phân rã và xấp xỉ thường gặp. Nắm điều kiện áp dụng giúp ta đọc cấu trúc dữ liệu và tránh dùng một công cụ sai chỗ.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu với định thức và vết, hai đại lượng tóm tắt tính chất của ma trận vuông. Trị riêng và véc-tơ riêng cho biết một số hướng đặc biệt được biến đổi như thế nào. Từ đó ta học Cholesky cho ma trận đối xứng xác định dương, chéo hóa cho ma trận có đủ véc-tơ riêng độc lập, và phân rã giá trị kỳ dị cho mọi ma trận thực chữ nhật.

Phân rã không chỉ là viết lại một ma trận thành tích các ma trận khác. Cách viết mới làm lộ cấu trúc: hướng nào được co giãn, dữ liệu có thể biểu diễn bằng ít thành phần hay không, và phép tính nào phù hợp. Bài ôn tập giúp người học nhớ điều kiện, phân biệt các phương pháp và kiểm tra khả năng suy luận qua câu hỏi ngắn.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích quan hệ giữa định thức, hạng, tính khả nghịch và thể tích có hướng.
- [ ] Liên hệ đa thức đặc trưng, trị riêng, không gian riêng và khả năng chéo hóa.
- [ ] So sánh Cholesky, phân rã trị riêng và SVD theo điều kiện, kích thước và ý nghĩa hình học.
- [ ] Giải thích vì sao xấp xỉ hạng thấp từ SVD là tối ưu theo chuẩn phổ.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nên ôn lại [Định thức, vết và khả nghịch](./01-dinh-thuc-vet-va-kha-nghich.md), [Trị riêng, véc-tơ riêng và ý nghĩa của chúng](./02-tri-rieng-vec-to-rieng-va-y-nghia-cua-chung.md), [Phân rã Cholesky, chéo hóa và phân rã trị riêng](./03-phan-ra-cholesky-cheo-hoa-va-phan-ra-tri-rieng.md), và [Phân rã giá trị kỳ dị và xấp xỉ hạng thấp](./04-phan-ra-gia-tri-ky-di-va-xap-xi-hang-thap.md). Bài liền trước, [Lựa chọn phân rã trong bài toán dữ liệu](./05-lua-chon-phan-ra-trong-bai-toan-du-lieu.md), tập trung vào việc ghép yêu cầu dữ liệu với phương pháp thích hợp.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Định thức và vết"] --> B["Trị riêng và véc-tơ riêng"]
B --> C["Chéo hóa"]
B --> D["Cholesky"]
B --> E["SVD"]
E --> F["Xấp xỉ hạng thấp"]
A --> G["Khả nghịch và hạng"]
G --> C
```

Định thức bằng không báo hiệu ma trận vuông không khả nghịch, đồng thời hạng không đầy đủ. Vết và định thức liên hệ với tổng và tích các trị riêng, tính cả bội. Với ma trận đối xứng, các véc-tơ riêng có thể chọn thành cơ sở trực chuẩn; điều này làm chéo hóa đặc biệt gọn. SVD mở rộng ý tưởng về co giãn theo các hướng trực chuẩn cho cả ma trận chữ nhật. Bỏ các thành phần nhỏ nhất của SVD tạo xấp xỉ hạng thấp hữu ích cho nén và giảm chiều.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **determinant** (định thức) | Số gắn với ma trận vuông; bằng không khi và chỉ khi ma trận không khả nghịch. Trị tuyệt đối mô tả hệ số đổi thể tích, dấu cho biết đổi hướng hay không. | Ma trận tam giác có định thức bằng tích các phần tử đường chéo. |
| **trace** (vết) | Tổng các phần tử trên đường chéo chính của ma trận vuông; cũng bằng tổng các trị riêng kể cả bội. | Vết của ma trận chéo là tổng các số trên đường chéo. |
| **eigenvalue / eigenvector** (trị riêng / véc-tơ riêng) | Cặp số và véc-tơ khác không thỏa $Ax=\lambda x$; ánh xạ giữ nguyên đường thẳng do véc-tơ xác định, có thể đảo hướng nếu trị riêng âm. | Véc-tơ riêng của ma trận đơn vị có thể là mọi véc-tơ khác không. |
| **eigenspace / eigenspectrum** (không gian riêng / phổ trị riêng) | Không gian riêng ứng với $\lambda$ là $\ker(A-\lambda I)$; phổ là tập các trị riêng của ma trận. | Giải $(A-\lambda I)x=0$ để tìm không gian riêng. |
| **algebraic / geometric multiplicity** (bội đại số / bội hình học) | Bội đại số là số lần nghiệm lặp trong đa thức đặc trưng; bội hình học là số chiều không gian riêng. Bội hình học không vượt bội đại số. | Trị riêng lặp có thể có không gian riêng chỉ một chiều. |
| **diagonalization / eigendecomposition** (chéo hóa / phân rã trị riêng) | Viết $A=PDP^{-1}$ khi các véc-tơ riêng tạo thành một cơ sở; $D$ chứa trị riêng. | Ma trận đối xứng thực luôn chéo hóa được bằng ma trận trực giao. |
| **Cholesky decomposition** (phân rã Cholesky) | Với ma trận đối xứng xác định dương, viết duy nhất $A=LL^\top$, trong đó $L$ tam giác dưới có đường chéo dương. | Dùng để giải hệ với ma trận hiệp phương sai xác định dương. |
| **singular value decomposition, SVD** (phân rã giá trị kỳ dị) | Viết $A=U\Sigma V^\top$; $U,V$ trực giao, các giá trị kỳ dị không âm và xếp giảm dần. SVD tồn tại cho mọi ma trận thực. | Có thể phân rã ma trận chữ nhật, khác với chéo hóa trị riêng. |
| **singular values / left- and right-singular vectors** (giá trị kỳ dị / véc-tơ kỳ dị trái và phải) | $Av_i=\sigma_i u_i$; $v_i$ là hướng ở miền vào, $u_i$ là hướng ở miền ra. Bình phương giá trị kỳ dị là trị riêng tương ứng của $A^\top A$. | Các giá trị kỳ dị bằng căn bậc hai của trị riêng không âm. |
| **spectral norm** (chuẩn phổ) | $\|A\|_2=\max_{x\ne0}\|Ax\|_2/\|x\|_2$, tức độ co giãn lớn nhất của ma trận; bằng giá trị kỳ dị lớn nhất. | Phần dư sau xấp xỉ hạng $k$ có chuẩn phổ $\sigma_{k+1}$. |
| **rank-k approximation / Eckart–Young theorem** (xấp xỉ hạng k / định lý Eckart–Young) | Giữ $k$ thành phần SVD đầu tạo ma trận hạng $k$ gần $A$ nhất trong chuẩn phổ so với mọi ma trận hạng không quá $k$. | Bỏ các thành phần nhỏ hơn giúp nén dữ liệu có mất mát. |
| **positive semidefinite / positive definite** (bán xác định dương / xác định dương) | Ma trận đối xứng $S$ bán xác định dương nếu $x^\top Sx\ge0$; xác định dương nếu bất đẳng thức nghiêm với mọi $x\ne0$. | $A^\top A$ luôn bán xác định dương; nếu $A$ đủ hạng cột thì xác định dương. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Tình huống chọn phương pháp.** Giả sử nhóm học máy có ma trận dữ liệu chữ nhật và muốn giữ các hướng quan trọng nhất để nén dữ liệu. SVD phù hợp vì tồn tại cho mọi ma trận chữ nhật và xấp xỉ hạng $k$ tốt nhất theo chuẩn phổ được tạo từ $k$ thành phần đầu. Chéo hóa bị loại vì chỉ áp dụng cho ma trận vuông đủ véc-tơ riêng độc lập; Cholesky cần ma trận vuông đối xứng xác định dương.

**Kiểm tra khả chéo hóa.** Với ma trận $A=\begin{bmatrix}2&1\\0&2\end{bmatrix}$, đa thức đặc trưng có nghiệm $\lambda=2$ lặp hai lần. Giải $(A-2I)x=0$ cho $x_2=0$, nên không gian riêng chỉ có một chiều. Vì không có hai véc-tơ riêng độc lập, ma trận không chéo hóa được. Trị riêng lặp tự nó chưa đủ để kết luận; cần đếm số chiều không gian riêng.

**Sai số xấp xỉ.** Nếu các giá trị kỳ dị được sắp $\sigma_1\ge\sigma_2\ge\cdots$, giữ $k$ thành phần thì phần dư gồm các thành phần từ $k+1$ trở đi. Chuẩn phổ của phần dư bằng $\sigma_{k+1}$, vì đây là độ co giãn lớn nhất còn bị bỏ. Đây là sai số nhỏ nhất có thể đạt được trong chuẩn phổ bởi ma trận hạng không quá $k$; không thể suy ra rằng mọi chuẩn sai số đều cho cùng một kết luận tối ưu.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Định thức và vết:** định thức liên quan khả nghịch và thể tích có hướng; vết là tổng đường chéo, không quyết định khả nghịch một mình.
- **Bội đại số và bội hình học:** bội đại số đếm nghiệm của đa thức, bội hình học đếm hướng riêng độc lập. Trị riêng lặp không đảm bảo chéo hóa.
- **Khả nghịch và chéo hóa được:** khả nghịch nói định thức khác không; chéo hóa được nói có đủ véc-tơ riêng tạo cơ sở. Hai tính chất không tương đương.
- **Trị riêng và giá trị kỳ dị:** trị riêng áp dụng cho ma trận vuông và có thể âm hoặc phức; giá trị kỳ dị không âm và SVD áp dụng cả ma trận chữ nhật.
- **SVD đầy đủ và xấp xỉ:** phân rã đầy đủ biểu diễn chính xác ma trận; cắt còn $k$ thành phần là xấp xỉ hạng thấp, thường có mất mát.
- **Đối xứng bán xác định dương và xác định dương:** trường hợp bán xác định cho phép $x^\top Ax=0$ với véc-tơ khác không; xác định dương thì không.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Định thức của ma trận vuông $A$ bằng không nói lên điều gì?

A. $A$ không khả nghịch và không có hạng đầy đủ.  
B. $A$ đối xứng và xác định dương.  
C. Tổng các phần tử trên đường chéo bằng không.  
D. Mọi trị riêng của $A$ đều bằng không.  

**Đáp án:** A. **Giải thích:** Định thức bằng không tương đương không khả nghịch, và ma trận vuông khi đó không đủ hạng. Các lựa chọn còn lại không suy ra từ điều kiện này.

### Câu 2

Đúng hay sai: Đổi cơ sở của một ánh xạ tuyến tính từ một không gian vào chính nó có thể làm thay đổi vết của ma trận biểu diễn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai ma trận biểu diễn liên hệ bởi phép đồng dạng và có cùng vết.

### Câu 3

Với $A=\begin{bmatrix}4&2\\1&3\end{bmatrix}$, đa thức đặc trưng $\det(A-\lambda I)$ có các nghiệm nào?

A. $1$ và $6$  
B. $2$ và $5$  
C. $3$ và $4$  
D. $-2$ và $-5$  

**Đáp án:** B. **Giải thích:** Định thức là $(4-\lambda)(3-\lambda)-2=(\lambda-2)(\lambda-5)$. Các cặp khác không phải nghiệm của đa thức này.

### Câu 4

Véc-tơ riêng của ma trận $A$ ứng với trị riêng $\lambda$ phải thỏa điều kiện nào?

A. $Ax=0$ với mọi $x$ trong không gian.  
B. $A=\lambda I$ trên toàn bộ không gian.  
C. $Ax=\lambda x$ với $x\ne0$.  
D. $A^\top A=I$.  

**Đáp án:** C. **Giải thích:** Đây là phương trình trị riêng; $x$ bắt buộc khác véc-tơ không. Các điều kiện khác mô tả những tính chất không bắt buộc của ma trận.

### Câu 5

Đúng hay sai: Ma trận đối xứng thực có thể chọn một cơ sở trực chuẩn gồm các véc-tơ riêng và mọi trị riêng đều thực.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là nội dung của định lý phổ cho ma trận đối xứng thực.

### Câu 6

Giả sử một ma trận vuông có trị riêng lặp với bội đại số hai nhưng không gian riêng tương ứng chỉ có một chiều. Kết luận nào đúng?

A. Ma trận chắc chắn đối xứng.  
B. Ma trận có định thức bằng không.  
C. Ma trận có nghịch đảo trực giao.  
D. Ma trận thiếu véc-tơ riêng độc lập để chéo hóa.  

**Đáp án:** D. **Giải thích:** Bội hình học nhỏ hơn bội đại số nên không có đủ véc-tơ riêng độc lập cho trị riêng đó. Điều này không tự quyết định định thức hay tính đối xứng.

### Câu 7

Điều kiện chuẩn để dùng phân rã Cholesky $A=LL^\top$ là gì?

A. $A$ vuông, đối xứng và xác định dương.  
B. $A$ chữ nhật và có hạng một.  
C. $A$ có ít nhất một trị riêng bằng không.  
D. $A$ có các cột đôi một trực giao.  

**Đáp án:** A. **Giải thích:** Cholesky áp dụng cho ma trận đối xứng xác định dương; các điều kiện ở lựa chọn khác không đủ.

### Câu 8

Đẳng thức nào luôn đúng với ma trận thực $A$ có kích thước bất kỳ?

A. $A=PDP^{-1}$ với $D$ chéo.  
B. $A=U\Sigma V^\top$ với $U,V$ trực giao.  
C. $A=LL^\top$ với $L$ tam giác dưới.  
D. $A=A^\top$.  

**Đáp án:** B. **Giải thích:** SVD tồn tại cho mọi ma trận thực. Chéo hóa và Cholesky chỉ có điều kiện áp dụng; ma trận bất kỳ không nhất thiết đối xứng.

### Câu 9

(chọn nhiều) Những phát biểu nào đúng về SVD của $A$?

A. Các véc-tơ kỳ dị phải là véc-tơ riêng của $A$.  
B. Giá trị kỳ dị có thể âm nếu trị riêng tương ứng âm.  
C. Véc-tơ kỳ dị phải vuông góc nhau trong cùng một không gian.  
D. Véc-tơ kỳ dị phải của $A$ là véc-tơ riêng của $A^\top A$.  

**Đáp án:** C, D. **Giải thích:** Cột của $U$ và $V$ lần lượt tạo các hệ trực chuẩn ở hai không gian, và véc-tơ kỳ dị phải là véc-tơ riêng của $A^\top A$. Giá trị kỳ dị không âm; véc-tơ riêng của chính $A$ không phải điều kiện chung.

### Câu 10

Chuẩn phổ của ma trận bằng đại lượng nào?

A. Tổng các phần tử đường chéo.  
B. Tích mọi giá trị kỳ dị.  
C. Giá trị kỳ dị lớn nhất.  
D. Hạng của ma trận.  

**Đáp án:** C. **Giải thích:** Chuẩn phổ là độ co giãn lớn nhất và bằng giá trị kỳ dị lớn nhất, không phải tổng hay tích.

### Câu 11

Giữ $k$ thành phần kỳ dị lớn nhất để tạo xấp xỉ hạng không quá $k$. Sai số theo chuẩn phổ bằng bao nhiêu?

A. $\sigma_k$  
B. $\sigma_{k+1}$  
C. $\sum_{i=1}^k\sigma_i$  
D. $\sigma_1\sigma_{k+1}$  

**Đáp án:** B. **Giải thích:** Định lý Eckart–Young cho biết chuẩn phổ của phần dư tối ưu bằng giá trị kỳ dị đầu tiên bị bỏ.

### Câu 12

Giả sử một nhóm có ma trận đặc trưng gồm nhiều hàng và cột, không vuông, muốn tìm biểu diễn gọn theo các hướng quan trọng nhất. Nên ưu tiên phương pháp nào?

A. Tính định thức rồi đảo ma trận.  
B. Chéo hóa ma trận trong cùng cơ sở.  
C. Dùng Cholesky trực tiếp trên ma trận dữ liệu.  
D. Dùng SVD rồi giữ một số thành phần đầu.  

**Đáp án:** D. **Giải thích:** SVD dùng được cho ma trận chữ nhật, và cắt bớt thành phần tạo biểu diễn hạng thấp. Các phương pháp còn lại yêu cầu ma trận vuông hoặc xác định dương.

### Câu 13

Nêu một điểm khác nhau cốt lõi giữa chéo hóa trị riêng và SVD.

**Đáp án:** Chéo hóa áp dụng cho ma trận vuông có đủ véc-tơ riêng độc lập và dùng cùng một phép đổi cơ sở ở miền vào và ra. SVD áp dụng cho mọi ma trận, kể cả chữ nhật, với hai hệ trực chuẩn có thể thuộc hai không gian khác nhau.

### Câu 14

Đúng hay sai: Nếu ma trận vuông khả nghịch thì ma trận đó chắc chắn chéo hóa được trên số thực.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khả nghịch không đảm bảo có đủ véc-tơ riêng thực độc lập. Hai tính chất này là những điều kiện khác nhau.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Định thức bằng không khi ma trận vuông không khả nghịch; vết là tổng đường chéo.
- Trị riêng và véc-tơ riêng thỏa $Ax=\lambda x$ với véc-tơ khác không; không gian riêng là hạt nhân của $A-\lambda I$.
- Chéo hóa cần đủ véc-tơ riêng độc lập; ma trận đối xứng thực luôn chéo hóa trực giao.
- Cholesky phân tích ma trận đối xứng xác định dương thành $LL^\top$.
- SVD tồn tại cho mọi ma trận thực và tách biến đổi thành hai hệ trực chuẩn cùng một phép co giãn.
- Xấp xỉ hạng thấp từ $k$ thành phần SVD đầu là tối ưu theo chuẩn phổ, với sai số $\sigma_{k+1}$.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Toán cho học máy II: mô hình, dữ liệu và các bài toán học có giám sát, suy luận xác suất.).

Tiếp theo là [Đạo hàm một biến và quy tắc dây chuyền](../04-giai-tich-ve-to/01-dao-ham-mot-bien-va-quy-tac-day-chuyen.md).
