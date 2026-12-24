---
id: "toan-hoc-may--15"
title: "Phân rã giá trị kỳ dị và xấp xỉ hạng thấp"
description: "Giải thích SVD, liên hệ với trị riêng và vận dụng xấp xỉ hạng thấp để nén, lọc nhiễu và tìm cấu trúc dữ liệu."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "phan-ra-ma-tran", "giam-chieu", "nen-du-lieu"]
objectives:
  - "Giải thích phân rã SVD và mối liên hệ giữa véc-tơ kỳ dị với véc-tơ riêng."
  - "Phân biệt SVD đầy đủ, rút gọn và cắt cụt theo kích thước cùng mục đích."
  - "Tính một xấp xỉ hạng thấp đơn giản và diễn giải sai số chuẩn phổ."
  - "Nêu được ứng dụng và giới hạn của xấp xỉ hạng thấp trong dữ liệu."
prerequisites:
  - "Phân rã Cholesky, chéo hóa và phân rã trị riêng"
assessment: true
---

# Phân rã giá trị kỳ dị và xấp xỉ hạng thấp

> [!SUMMARY] Tóm tắt nhanh
> SVD tách ma trận thành các hướng trực giao và mức độ quan trọng của từng hướng. Giữ lại vài hướng lớn nhất tạo ra xấp xỉ hạng thấp tối ưu theo chuẩn phổ, hữu ích cho nén và tìm cấu trúc dữ liệu.

## 1. Tổng quan

Phân rã trị riêng mô tả tốt ma trận vuông, nhưng bảng dữ liệu thường có số hàng và số cột khác nhau. **Singular value decomposition** (SVD, phân rã giá trị kỳ dị) áp dụng được cho mọi ma trận thực, kể cả ma trận chữ nhật. SVD cũng cho ta cách biểu diễn dữ liệu bằng một số ít thành phần có ảnh hưởng lớn. Bài này nối ý tưởng véc-tơ riêng với phép nén gần đúng, trước khi bài “Lựa chọn phân rã trong bài toán dữ liệu” bàn cách chọn công cụ theo tình huống.

## 2. Mục tiêu học tập

- [ ] Giải thích phân rã SVD và mối liên hệ giữa véc-tơ kỳ dị với véc-tơ riêng.
- [ ] Phân biệt SVD đầy đủ, rút gọn và cắt cụt theo kích thước cùng mục đích.
- [ ] Tính một xấp xỉ hạng thấp đơn giản và diễn giải sai số chuẩn phổ.
- [ ] Nêu được ứng dụng và giới hạn của xấp xỉ hạng thấp trong dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nên ôn [Phân rã Cholesky, chéo hóa và phân rã trị riêng](./03-phan-ra-cholesky-cheo-hoa-va-phan-ra-tri-rieng.md). Hai ý cần nhớ: ma trận trực giao có các cột trực chuẩn và nghịch đảo bằng chuyển vị; hạng là số chiều của không gian cột. SVD sẽ dùng các cơ sở trực chuẩn riêng cho không gian đầu vào và đầu ra, nên hai ma trận đổi cơ sở không cần là nghịch đảo của nhau.

## 4. Thử đoán trước

1. Một bảng có 4 hàng và 3 cột có thể phân rã SVD dù không vuông không?
2. Nếu bỏ một thành phần có giá trị kỳ dị nhỏ, điều gì xảy ra với độ chính xác và kích thước biểu diễn?
3. Vì sao véc-tơ kỳ dị trái và phải thuộc hai không gian khác nhau?

## 5. Kiến thức cốt lõi

### 5.1. Cấu trúc SVD và liên hệ với trị riêng

Với $A\in\mathbb{R}^{m\times n}$, phân rã đầy đủ có dạng $A=U\Sigma V^\top$. $U\in\mathbb{R}^{m\times m}$ và $V\in\mathbb{R}^{n\times n}$ trực giao; $\Sigma\in\mathbb{R}^{m\times n}$ có các giá trị kỳ dị không âm trên đường chéo và bằng 0 ở các vị trí đường chéo còn lại. Các cột $u_i$ của $U$ là véc-tơ kỳ dị trái, các cột $v_i$ của $V$ là véc-tơ kỳ dị phải. Số giá trị kỳ dị dương bằng hạng $r$ của $A$.

Các cột của $U$ và $V$ nói chung không phải hai ma trận nghịch đảo nhau: một ma trận mô tả hướng trong không gian đầu ra, ma trận kia trong không gian đầu vào. Ngược lại, trong chéo hóa $A=PDP^{-1}$, hai ma trận đổi cơ sở là nghịch đảo nhau. SVD cũng khác ở chỗ các giá trị trên đường chéo của $\Sigma$ luôn thực, không âm; trị riêng trong chéo hóa nói chung có thể âm hoặc phức.

Hai cách phân rã liên hệ qua $AA^\top$ và $A^\top A$: véc-tơ kỳ dị trái là véc-tơ riêng của $AA^\top$, véc-tơ kỳ dị phải là véc-tơ riêng của $A^\top A$. Giá trị riêng khác 0 của cả hai ma trận này là bình phương các giá trị kỳ dị khác 0 của $A$. Với ma trận đối xứng thực, định lý phổ cho phép chọn phân rã trị riêng trực chuẩn; SVD và phân rã trị riêng khi đó trùng nhau về cấu trúc, với giá trị kỳ dị là trị tuyệt đối của trị riêng (và có thể chọn dấu véc-tơ để khớp).

### 5.2. Các dạng SVD

| Dạng | Kích thước thường dùng | Mục đích |
|---|---|---|
| SVD đầy đủ | $U:m\times m$, $\Sigma:m\times n$, $V:n\times n$ | Giữ đủ các cơ sở trực chuẩn và biểu diễn chính xác $A$. |
| SVD rút gọn | Khi $m\ge n$: $U:m\times n$, $\Sigma:n\times n$, $V:n\times n$ | Lược các véc-tơ bổ sung không cần thiết; vẫn biểu diễn chính xác. |
| SVD hạng $r$ | $U:m\times r$, $\Sigma:r\times r$, $V^\top:r\times n$ | Chỉ giữ các hướng có giá trị kỳ dị khác 0. |
| SVD cắt cụt | Giữ $k<r$ thành phần đầu | Tạo xấp xỉ hạng $k$, giảm lưu trữ hoặc tính toán. |

Tên gọi giữa các tài liệu có thể khác, nhưng quan hệ toán học không đổi. Nếu $m<n$, phần đường chéo bổ sung có giá trị 0; các giá trị kỳ dị $\sigma_{m+1},\ldots,\sigma_n$ bằng 0. Không cần giả định ma trận phải cao hơn rộng.

### 5.3. Từ SVD đến tổng các ma trận hạng một

Đặt $A_i=u_iv_i^\top$. Tích ngoài này là ma trận hạng một, nếu cả hai véc-tơ đều khác 0. Khi đó

$$A=\sum_{i=1}^{r}\sigma_i u_i v_i^\top=\sum_{i=1}^{r}\sigma_i A_i.$$

Do $\Sigma$ chỉ có phần tử khác 0 trên đường chéo, mỗi hướng $u_i$ chỉ ghép với hướng tương ứng $v_i$, rồi được nhân độ lớn $\sigma_i$. Các tích ghép chéo biến mất; các số hạng sau hạng $r$ có trọng số 0. Giá trị kỳ dị thường được sắp giảm dần: thành phần đầu mô tả biến thiên mạnh nhất theo chuẩn phổ.

### 5.4. Xấp xỉ hạng thấp và sai số

Giữ $k$ thành phần đầu cho $A^{(k)}=\sum_{i=1}^{k}\sigma_i u_i v_i^\top$, với $k<r$. Đây là xấp xỉ hạng $k$; phần dư là $A-A^{(k)}=\sum_{i=k+1}^{r}\sigma_i u_i v_i^\top$.

**Spectral norm** (chuẩn phổ) của ma trận $A$ được định nghĩa bởi $\|A\|_2=\max_{x\ne0}\|Ax\|_2/\|x\|_2$. Nó đo hệ số kéo giãn lớn nhất của ma trận và bằng giá trị kỳ dị lớn nhất $\sigma_1$. Định lý Eckart–Young phát biểu rằng trong mọi ma trận hạng không quá $k$, $A^{(k)}$ có sai số chuẩn phổ nhỏ nhất, bằng $\|A-A^{(k)}\|_2=\sigma_{k+1}$. Khi các giá trị kỳ dị được sắp giảm dần, chỉ số $k+1$ chính là thành phần bị bỏ có ảnh hưởng lớn nhất.

### 5.5. Sơ đồ lựa chọn thành phần

```mermaid
flowchart TD
A["Ma trận dữ liệu A"] --> B["Phân rã thành các thành phần SVD"]
B --> C["Xếp theo giá trị kỳ dị giảm dần"]
C --> D["Chọn k thành phần đầu"]
D --> E["Tạo xấp xỉ hạng k"]
E --> F["Đổi dung lượng lấy sai số"]
```

## 6. Giải thích chi tiết

Hãy hình dung ma trận dữ liệu như một tấm ảnh xám: một số mẫu hình có thể lặp lại qua nhiều hàng và cột. Mỗi $u_iv_i^\top$ tạo một mẫu hai chiều dạng lưới, còn $\sigma_i$ quyết định mẫu ấy đóng góp mạnh đến đâu. Cộng các mẫu lớn trước sẽ làm hình dáng chính hiện ra; những thành phần nhỏ hơn bổ sung chi tiết.

**Eckart–Young theorem** (định lý Eckart–Young) đưa ra đảm bảo chính xác cho chuẩn phổ: không có ma trận hạng không quá $k$ nào gần $A$ hơn $A^{(k)}$ theo phép đo đó. Trực giác chứng minh: phần dư gồm các thành phần từ $k+1$ trở đi nên chuẩn phổ là $\sigma_{k+1}$. Giả sử một ma trận hạng không quá $k$ tốt hơn; không gian-kernel của nó có ít nhất $n-k$ chiều. Không gian sinh bởi $v_1,\ldots,v_{k+1}$ có $k+1$ chiều, nên hai không gian phải giao nhau ở một véc-tơ khác 0. Trên véc-tơ giao ấy, bất đẳng thức chuẩn sẽ vừa buộc độ kéo giãn nhỏ hơn $\sigma_{k+1}$, vừa ít nhất bằng $\sigma_{k+1}$, tạo mâu thuẫn.

> [!TIP] Chọn số hạng
> Nếu $\sigma_{k+1}$ nhỏ, sai số tệ nhất theo chuẩn phổ sau khi giữ $k$ thành phần cũng nhỏ. Hãy cân nhắc đồng thời mục tiêu lưu trữ và mức sai số chấp nhận được.

> [!WARNING] Phụ thuộc phép đo
> Tối ưu theo chuẩn phổ không đồng nghĩa tối ưu theo mọi chuẩn hoặc mọi tiêu chí của ứng dụng. Cũng không có nghĩa từng phần tử trong bảng sẽ gần như nhau; chuẩn phổ nhìn vào hướng bị kéo giãn mạnh nhất.

> [!NOTE] Đọc cấu trúc dữ liệu
> Diễn giải véc-tơ kỳ dị thành “kiểu người” hay “chủ đề” là giả định mô hình hóa. Ý nghĩa ấy chỉ đáng tin khi dữ liệu có đủ đa dạng để bộc lộ các kiểu liên quan.

Giả sử một ma trận điểm phim có hàng là phim, cột là người xem, điểm từ 0 (tệ nhất) đến 5 (tốt nhất). SVD có thể gợi ra hướng phim khoa học viễn tưởng và hướng người thích thể loại ấy. Trong ví dụ minh họa từ tài liệu khóa học, véc-tơ trái đầu tiên có độ lớn cao ở hai phim khoa học viễn tưởng; véc-tơ phải đầu tiên nổi bật ở Ali và Beatrix, những người chấm cao thể loại đó. Thành phần thứ hai gợi phim nghệ thuật Pháp và Chandra. Mỗi phim hoặc người xem được biểu diễn bằng tổ hợp tuyến tính của các hướng mẫu. Tuy nhiên, cách hiểu giả định rằng mọi người chấm theo cùng một ánh xạ tuyến tính và dữ liệu không có nhiễu; đó là giả định để diễn giải, không phải sự thật bảo đảm.

## 7. Ví dụ minh họa

**Giả sử** dữ liệu điểm gồm ba người xem Ali, Beatrix, Chandra và bốn phim, theo thứ tự Star Wars, Blade Runner, Amelie, Delicatessen. Ma trận tính tay là

$$A=\begin{bmatrix}5&4&1\\5&5&0\\0&0&5\\0&0&4\end{bmatrix}.$$

Giả sử phân rã cho hai hướng chính, hướng đầu đại diện gần đúng cho khoa học viễn tưởng và hướng hai cho phim nghệ thuật Pháp. Lập luận từng bước:

1. Mỗi hàng là một phim, mỗi cột là một người xem. Vì vậy véc-tơ cột là hồ sơ điểm của từng người.
2. Thành phần hạng một thứ nhất $\sigma_1u_1v_1^\top$ kết hợp một mẫu phim với một mẫu người xem. Nó mô tả phần tương thích mạnh giữa hai hướng.
3. Thành phần thứ hai $\sigma_2u_2v_2^\top$ bổ sung mẫu còn thiếu, chẳng hạn xu hướng của Chandra với hai phim cuối.
4. Cộng hai thành phần cho xấp xỉ $A^{(2)}$. Nếu thành phần thứ ba nhỏ, bỏ nó tiết kiệm lưu trữ mà chỉ thêm sai số phổ $\sigma_3$.

Đây là cách đọc cấu trúc, không phải lời khẳng định rằng một thể loại thực sự giải thích toàn bộ sở thích. Trong ví dụ số của tài liệu khóa học, xấp xỉ hạng 2 gần bảng điểm ban đầu và các giá trị kỳ dị tiếp theo được xem là có thể bỏ qua; điều đó gợi không cần thêm một chủ đề thứ ba trong dữ liệu minh họa ấy.

Một ví dụ nén ảnh trong tài liệu khóa học biểu diễn ảnh xám $1432\times1910$, mỗi giá trị từ 0 (đen) đến 1 (trắng). Ảnh gốc cần $1432\cdot1910=2{,}735{,}120$ số. Xấp xỉ hạng 5 lưu năm giá trị kỳ dị cùng năm véc-tơ trái và phải, cần $5(1432+1910+1)=16{,}715$ số, hơn 0.6% một chút so với ban đầu. Các giá trị kỳ dị của năm thành phần đầu lần lượt xấp xỉ 228,052; 40,647; 26,125; 20,232; 15,436. Các con số này thuộc ví dụ ảnh cụ thể, không phải tỷ lệ phổ quát.

## 8. Thực hành

Cho $A=\begin{bmatrix}3&0\\0&2\end{bmatrix}$. Ma trận này đã ở dạng SVD với $U=V=I$ và giá trị kỳ dị lần lượt là 3, 2. Hãy viết $A^{(1)}$, tìm sai số chuẩn phổ và nêu số lượng số cần lưu nếu giữ riêng các véc-tơ cùng giá trị kỳ dị theo dạng hạng $k$.

- [ ] Viết số hạng hạng một được giữ lại.
- [ ] Tính ma trận xấp xỉ và phần dư.
- [ ] Dùng định lý Eckart–Young để xác định sai số.
- [ ] Đếm một giá trị kỳ dị, một véc-tơ trái và một véc-tơ phải.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$A^{(1)}=3e_1e_1^\top=\begin{bmatrix}3&0\\0&0\end{bmatrix}$. Phần dư là $\begin{bmatrix}0&0\\0&2\end{bmatrix}$, có chuẩn phổ 2, cũng bằng giá trị kỳ dị bị bỏ $\sigma_2$. Dạng hạng một lưu $1+2+2=5$ số (một giá trị kỳ dị, véc-tơ trái dài 2 và véc-tơ phải dài 2), so với 4 số của ma trận gốc; nén chỉ có lợi khi kích thước lớn và $k$ đủ nhỏ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm véc-tơ kỳ dị trái với véc-tơ riêng của $A$** — chúng là véc-tơ riêng của $AA^\top$; véc-tơ phải thuộc $A^\top A$.
- **Nhầm SVD với chéo hóa** — SVD dùng hai cơ sở trực giao cho hai không gian; chéo hóa dùng một phép đổi cơ sở và nghịch đảo của nó.
- **Nhầm cắt cụt với biểu diễn chính xác** — chỉ SVD đầy đủ hoặc giữ đủ hạng mới tái tạo đúng; cắt cụt chấp nhận sai số.
- **Nhầm bảo đảm tối ưu với hoàn hảo theo mọi tiêu chí** — tối ưu hạng $k$ trong định lý là theo chuẩn phổ.

## 10. Giải thích bằng lời của bạn

1. Vì sao SVD dùng được cho ma trận chữ nhật?
2. Hai ma trận $U$ và $V$ mô tả những không gian nào?
3. Giá trị kỳ dị bị bỏ lớn nhất cho biết điều gì về sai số phổ?
4. Khi nào việc diễn giải các thành phần như chủ đề dữ liệu có thể gây hiểu nhầm?

## 11. Câu hỏi ôn tập

### Câu 1

Véc-tơ kỳ dị trái của $A$ là véc-tơ riêng của ma trận nào?

A. $A^\top A$ vì nó có cùng số cột với $A$  
B. $AA^\top$ vì nó hoạt động trong không gian đầu ra  
C. $A+A^\top$ với mọi kích thước của $A$  
D. $A^{-1}$ ngay cả khi $A$ không vuông  

**Đáp án:** B. **Giải thích:** $AA^\top u_i=\sigma_i^2u_i$; $A^\top A$ liên hệ với véc-tơ kỳ dị phải. Hai lựa chọn còn lại không có tính chất tổng quát này.

### Câu 2

Đặc điểm nào luôn đúng với các giá trị kỳ dị trong SVD thực?

A. Chúng luôn bằng 1 do các ma trận véc-tơ trực giao  
B. Chúng luôn là số nguyên không âm  
C. Chúng thực và không âm  
D. Chúng luôn bằng trị riêng của ma trận ban đầu  

**Đáp án:** C. **Giải thích:** Giá trị kỳ dị là căn bậc hai không âm của trị riêng tương ứng khác âm của $A^\top A$ hoặc $AA^\top$. Chúng không nhất thiết nguyên, bằng 1 hay bằng trị riêng của $A$.

### Câu 3

Với $A$ hạng $r$, xấp xỉ SVD hạng $k<r$ có sai số chuẩn phổ bằng biểu thức nào?

A. $\sigma_{k+1}$  
B. $\sigma_k+1$  
C. Tổng $\sum_{i=1}^{k}\sigma_i$  
D. 0 vì các véc-tơ trong SVD trực giao  

**Đáp án:** A. **Giải thích:** Phần dư bắt đầu ở thành phần $k+1$; chuẩn phổ của nó là giá trị kỳ dị lớn nhất còn lại. Tổng các giá trị đã giữ không phải sai số.

### Câu 4

SVD cắt cụt được dùng để làm gì? (chọn nhiều)

A. Giảm số lượng tham số lưu trữ khi chọn $k$ phù hợp  
B. Đảm bảo mọi phần tử của ma trận gần đúng tuyệt đối  
C. Tạo biểu diễn hạng thấp tối ưu theo chuẩn phổ  
D. Biến mọi ma trận chữ nhật thành ma trận đối xứng  

**Đáp án:** A, C. **Giải thích:** SVD cắt cụt hỗ trợ nén và tối ưu sai số chuẩn phổ trong lớp ma trận hạng không quá $k$. Nó không bảo đảm khớp tuyệt đối và không đổi ma trận thành đối xứng.

### Câu 5

Đúng hay sai: Trong SVD của một ma trận chữ nhật, $U$ và $V$ nói chung là nghịch đảo của nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai ma trận biểu diễn cơ sở trực chuẩn ở hai không gian khác nhau; nói chung chúng không thể là nghịch đảo của nhau.

### Câu 6

Một ảnh xám kích thước $1432\times1910$ cần bao nhiêu số để lưu trực tiếp, và xấp xỉ hạng 5 cần bao nhiêu số theo cách đếm giá trị kỳ dị cùng hai véc-tơ?

A. 16,715 và 2,735,120  
B. 2,735,120 và 16,715  
C. 2,735,120 và 7,160  
D. 1432 và 1910  

**Đáp án:** B. **Giải thích:** Lưu trực tiếp cần $1432\cdot1910=2{,}735{,}120$ số; hạng 5 cần $5(1432+1910+1)=16{,}715$ số.

### Câu 7

Giải thích ngắn vì sao có thể diễn giải một hướng SVD của bảng phim như một chủ đề phim và một kiểu người xem.

**Đáp án:** Mỗi số hạng $\sigma_i u_i v_i^\top$ ghép một mẫu trên các phim với một mẫu trên người xem. Nếu các phần tử lớn tập trung ở một nhóm phim và một nhóm người, hướng ấy có thể biểu đạt một chủ đề cùng nhóm người tương thích, với điều kiện dữ liệu đủ đa dạng và giả định mô hình hợp lý.

## 12. Tóm tắt kiến thức

- SVD tồn tại cho mọi ma trận thực; $U,V$ trực giao và giá trị kỳ dị không âm.
- Véc-tơ trái/phải liên hệ với véc-tơ riêng của $AA^\top$ và $A^\top A$.
- Ma trận là tổng có trọng số của các thành phần hạng một.
- Giữ $k$ thành phần tạo xấp xỉ hạng thấp; sai số chuẩn phổ tối ưu là $\sigma_{k+1}$.
- Ứng dụng gồm nén ảnh, lọc nhiễu, giảm chiều, tiền xử lý, giải bài toán bình phương tối thiểu và hệ tuyến tính; hiệu quả thực tế phụ thuộc dữ liệu và cách tính.
- Phương pháp phổ như PCA, Fisher discriminant analysis, multidimensional scaling, Isomap, Laplacian eigenmaps, Hessian eigenmaps và spectral clustering có liên hệ với véc-tơ riêng và xấp xỉ hạng thấp. Với mảng nhiều chiều hơn, các mở rộng tensor gồm Tucker decomposition và CP decomposition.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- SVD, định lý Eckart–Young, phân tích thành phần chính, phân rã tensor Tucker và CP.

## 14. Bài học tiếp theo

Tiếp tục với [Lựa chọn phân rã trong bài toán dữ liệu](./05-lua-chon-phan-ra-trong-bai-toan-du-lieu.md) để biết cách cân nhắc SVD cùng các phân rã khác theo cấu trúc dữ liệu và mục tiêu tính toán.
