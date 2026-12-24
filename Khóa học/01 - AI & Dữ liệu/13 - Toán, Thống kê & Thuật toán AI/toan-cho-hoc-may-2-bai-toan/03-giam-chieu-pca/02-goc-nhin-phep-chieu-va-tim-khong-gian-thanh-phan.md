---
id: "toan-hoc-may-2--12"
title: "Góc nhìn phép chiếu và tìm không gian thành phần chính"
description: "Giải thích PCA như phép mã hóa, giải mã và phép chiếu tối ưu để tìm các hướng giữ lại nhiều biến thiên nhất."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "pca", "linear-algebra"]
objectives:
  - "Giải thích vai trò mã hóa và giải mã trong PCA."
  - "Vận dụng bài toán tối ưu phương sai để liên hệ thành phần chính với véc-tơ riêng."
  - "So sánh góc nhìn phương sai cực đại với sai số tái tạo cực tiểu."
  - "Tính tọa độ chiếu và điểm tái tạo trên một không gian con trực chuẩn."
prerequisites:
  - "Bài toán giảm chiều và phương sai cực đại"
assessment: true
---

# Góc nhìn phép chiếu và tìm không gian thành phần chính

> [!SUMMARY] Tóm tắt nhanh
> PCA nén dữ liệu bằng cách giữ tọa độ theo một không gian con có phương sai lớn, rồi tái tạo điểm gần dữ liệu gốc nhất trong không gian đó. Hai góc nhìn này dẫn tới cùng một không gian thành phần chính.

## 1. Tổng quan

Ở bài trước, ta đặt bài toán giảm chiều thành việc tìm hướng mà dữ liệu biến thiên mạnh nhất. Bài này nối ý tưởng đó với phép chiếu trực giao và sai số tái tạo. Cách nhìn mã hóa và giải mã giúp thấy PCA như một nút thắt thông tin tuyến tính. Từ đây, ta suy ra từng thành phần chính từ bài toán tối ưu và hiểu vì sao chọn các véc-tơ riêng ứng với trị riêng lớn nhất.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò mã hóa và giải mã trong PCA.
- [ ] Vận dụng bài toán tối ưu phương sai để liên hệ thành phần chính với véc-tơ riêng.
- [ ] So sánh góc nhìn phương sai cực đại với sai số tái tạo cực tiểu.
- [ ] Tính tọa độ chiếu và điểm tái tạo trên một không gian con trực chuẩn.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Bài toán giảm chiều và phương sai cực đại](./01-bai-toan-giam-chieu-va-phuong-sai-cuc-dai.md). Hai điều cần nhớ: véc-tơ đơn vị có độ dài bằng $1$; ma trận hiệp phương sai đối xứng nên có các véc-tơ riêng trực chuẩn. Dữ liệu thường được trừ trung bình trước khi lập ma trận hiệp phương sai.

## 4. Thử đoán trước

1. Vì sao không thể tối đa hóa phương sai chiếu nếu không ràng buộc độ dài véc-tơ chiếu?
2. Khi chỉ giữ một hướng, tọa độ chiếu của điểm $x$ lên véc-tơ đơn vị $b$ là gì?
3. Hướng có phương sai lớn nhất có liên hệ thế nào với sai số tái tạo?

## 5. Kiến thức cốt lõi

### 5.1. PCA như mã hóa và giải mã

**Encoder** (bộ mã hóa) biến điểm $x\in\mathbb R^D$ thành mã thấp chiều $z\in\mathbb R^M$ bằng $z=B^\top x$. Ở đây, các cột của $B\in\mathbb R^{D\times M}$ là các hướng cơ sở được giữ lại. **Decoder** (bộ giải mã) đưa mã về không gian ban đầu bằng $\tilde x=Bz$. Gộp hai bước ta được $\tilde x=BB^\top x$.

Mã $z$ là nút thắt: nếu $M<D$, nó chỉ chứa $M$ tọa độ thay vì $D$, nên không thể giữ mọi thông tin của điểm bất kỳ. Với dữ liệu ảnh chữ số MNIST, mỗi ảnh xám kích thước $28\times28$ có thể xem như véc-tơ $x\in\mathbb R^{784}$. Tài liệu khóa học nêu bộ dữ liệu có 60.000 ví dụ chữ số từ 0 đến 9; đây là ví dụ về dữ liệu nhiều chiều, không phải dữ liệu dùng trong phép tính tay bên dưới.

### 5.2. Một hướng có phương sai cực đại

Giả sử dữ liệu đã được định tâm, nghĩa là trung bình bằng véc-tơ không. Với một véc-tơ đơn vị $b_1$, tọa độ chiếu của điểm thứ $n$ là $z_{1n}=b_1^\top x_n$. Nếu ma trận hiệp phương sai là $S=\frac1N\sum_{n=1}^N x_nx_n^\top$, phương sai của các tọa độ chiếu bằng

$$V_1=\frac1N\sum_{n=1}^N z_{1n}^2=b_1^\top S b_1.$$

Ta cần cực đại hóa $b_1^\top S b_1$ với điều kiện $b_1^\top b_1=1$. Điều kiện này quan trọng vì nếu tăng độ dài $b_1$ lên hai lần, biểu thức phương sai tăng bốn lần dù hướng không đổi. Dùng nhân tử Lagrange, điều kiện cực trị cho $Sb_1=\lambda_1b_1$. Vậy hướng tối ưu là véc-tơ riêng của $S$; để phương sai lớn nhất, chọn véc-tơ riêng ứng với trị riêng lớn nhất. Với véc-tơ đơn vị đó, phương sai chiếu đúng bằng trị riêng: $b_1^\top Sb_1=\lambda_1$.

### 5.3. M hướng và phần thông tin còn lại

Với $M$ hướng trực chuẩn, viết $B=[b_1,\ldots,b_M]$ và $z=B^\top x$. Phép chiếu lên không gian con là $BB^\top x$. Tổng phương sai giữ lại là tổng các trị riêng tương ứng. Do đó, chọn $M$ véc-tơ riêng có trị riêng lớn nhất của $S$ cho tổng phương sai giữ lại cực đại.

Có thể hình dung tìm hướng tiếp theo bằng cách bỏ phần đã được các hướng trước giải thích. Nếu $B_{m-1}$ là phép chiếu lên các hướng đầu, phần dư là $\hat X=(I-B_{m-1})X$, với các điểm dữ liệu đặt thành cột trong $X\in\mathbb R^{D\times N}$. Lưu ý một số quy ước đặt điểm dữ liệu thành hàng; ở đây dùng cột để phép nhân ma trận khớp trực tiếp. Phần dư trực giao với các hướng đã chọn. Các véc-tơ riêng cũ ứng với hướng đã lấy trở thành hướng có phương sai bằng không trong dữ liệu dư; các hướng chưa lấy vẫn giữ trị riêng tương ứng. Vì thế, chọn hướng có trị riêng lớn nhất ở bước tiếp theo cũng chính là chọn trị riêng lớn thứ hai, rồi thứ ba, của ma trận ban đầu.

### 5.4. Hai góc nhìn của cùng phép chiếu

**Reconstruction error** (sai số tái tạo) đo khoảng cách giữa điểm gốc và điểm chiếu. Với mã $z_n$ và bản tái tạo $\tilde x_n=Bz_n$, mục tiêu là giảm trung bình $\frac1N\sum_n\|x_n-\tilde x_n\|^2$. Khi cơ sở $B$ đã cố định và trực chuẩn, tọa độ tốt nhất là $z_n=B^\top x_n$: đó là phép chiếu vuông góc, vì sai khác còn lại vuông góc với không gian con.

| Góc nhìn | Đại lượng tối ưu | Cách chọn không gian con |
|---|---|---|
| Phương sai | Tổng phương sai tọa độ $B^\top x$ | Các véc-tơ riêng có trị riêng lớn nhất |
| Tái tạo | Trung bình bình phương $\|x-BB^\top x\|$ | Cùng các véc-tơ riêng đó |

Hai mục tiêu tương đương trên dữ liệu định tâm. Tổng phương sai toàn phần là tổng mọi trị riêng; phương sai bị mất là tổng các trị riêng bị bỏ. Tỉ lệ giữ lại là phương sai giữ lại chia tổng phương sai; tỉ lệ mất là một trừ tỉ lệ giữ lại.

### 5.5. Sơ đồ mã hóa và tái tạo

```mermaid
flowchart LR
A["Điểm gốc x"] --> B["Mã hóa z = Bᵀx"]
B --> C["Mã thấp chiều"]
C --> D["Giải mã x̃ = Bz"]
D --> E["Điểm tái tạo trong không gian gốc"]
```

## 6. Giải thích chi tiết

Khi dữ liệu được định tâm, dịch mọi điểm bởi cùng một véc-tơ trung bình không làm thay đổi phương sai. Vì vậy PCA thường thực hiện trên $x-\mu$; sau khi chiếu và giải mã, cộng lại $\mu$ để trở về tọa độ ban đầu. Nếu không định tâm, hướng biến thiên quanh gốc có thể bị chi phối bởi vị trí trung bình thay vì cấu trúc phân tán.

Phép chiếu trực giao là lựa chọn tốt nhất khi không gian con đã cố định. Hãy phân tích $x$ thành phần nằm trong không gian con và phần vuông góc với nó. Chọn điểm tái tạo khác trên không gian con sẽ thêm một độ lệch trong không gian con; theo định lý Pythagore, bình phương khoảng cách khi đó tăng thêm bình phương độ lệch ấy. Do đó tọa độ tối ưu là tích vô hướng với các véc-tơ cơ sở.

> [!TIP] Mẹo kiểm tra
> Với một véc-tơ đơn vị $b$, hãy kiểm tra $b^\top b=1$. Sau đó tính mã $z=b^\top x$ và tái tạo $\tilde x=bz$. Phần dư $x-\tilde x$ phải vuông góc với $b$.

> [!WARNING] Giới hạn
> PCA giữ biến thiên tuyến tính lớn, không đảm bảo giữ thông tin hữu ích cho mọi nhiệm vụ. Hướng có phương sai lớn không nhất thiết phân biệt nhãn tốt. Kết quả cũng phụ thuộc thang đo đặc trưng; chuẩn hóa hay không cần dựa vào ý nghĩa đơn vị của dữ liệu.

Nếu trị riêng lặp, nhiều véc-tơ riêng trực chuẩn khác nhau có thể tạo ra cùng chất lượng trong không gian ứng với trị riêng lặp đó. Dấu của một véc-tơ riêng cũng có thể đảo mà không đổi không gian con hay kết quả tái tạo. Sang bài kế tiếp, ta sẽ xem cách tính véc-tơ riêng và liên hệ PCA với xấp xỉ hạng thấp.

## 7. Ví dụ minh họa

**Ví dụ minh họa:** Giả sử hai điểm định tâm là $x_1=(2,0)^\top$ và $x_2=(-2,0)^\top$. Ta chỉ giữ một hướng $b=(1,0)^\top$.

1. Kiểm tra $b^\top b=1$, nên véc-tơ có độ dài đơn vị.
2. Mã của điểm thứ nhất là $z_1=b^\top x_1=2$; của điểm thứ hai là $z_2=-2$.
3. Giải mã: $\tilde x_1=bz_1=(2,0)^\top$ và $\tilde x_2=bz_2=(-2,0)^\top$. Hai điểm được tái tạo chính xác.
4. Phương sai theo quy ước chia $N$ là $(2^2+(-2)^2)/2=4$ tính tay. Ma trận hiệp phương sai là $S=\begin{bmatrix}4&0\\0&0\end{bmatrix}$, vì vậy $b$ là véc-tơ riêng ứng với trị riêng $4$.

Nếu chọn hướng vuông góc $(0,1)^\top$, cả hai mã đều bằng không, bản tái tạo đều là gốc và sai số bình phương trung bình là $4$ tính tay. Ví dụ cho thấy phương sai chiếu cao đi cùng sai số tái tạo thấp trong tình huống này.

## 8. Thực hành

Giả sử điểm $x=(3,4)^\top$ được chiếu lên đường thẳng sinh bởi véc-tơ đơn vị $b=(0,1)^\top$. Hãy tự tìm tọa độ mã, điểm tái tạo và véc-tơ dư. Kiểm tra dư có vuông góc với đường thẳng hay không.

- [ ] Tính $z=b^\top x$.
- [ ] Tính $\tilde x=bz$.
- [ ] Tính $r=x-\tilde x$ và kiểm tra $b^\top r=0$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$z=4$, $\tilde x=(0,4)^\top$ và $r=(3,0)^\top$. Ta có $b^\top r=0$, nên phần dư vuông góc với đường chiếu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hướng với độ dài véc-tơ** — PCA tối ưu hướng; ràng buộc véc-tơ đơn vị ngăn việc tăng phương sai giả tạo bằng cách phóng đại độ dài.
- **Nhầm mã thấp chiều với điểm tái tạo** — $z$ có $M$ tọa độ, còn $\tilde x=Bz$ có $D$ tọa độ.
- **Nhầm trị riêng với phương sai tổng** — một trị riêng là phương sai theo một hướng riêng; tổng trị riêng các hướng giữ lại mới là phương sai giữ lại.
- **Nhầm phép chiếu với phép chọn tọa độ tùy ý** — chiếu vuông góc tạo điểm gần nhất trong không gian con theo khoảng cách Euclid.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả encoder và decoder trong PCA bằng lời của bạn.
2. Vì sao cần điều kiện véc-tơ đơn vị khi cực đại hóa phương sai?
3. Hãy giải thích vì sao véc-tơ riêng ứng với trị riêng lớn nhất tạo thành thành phần chính đầu tiên.
4. Hãy nêu mối liên hệ giữa phương sai được giữ lại và sai số tái tạo.

## 11. Câu hỏi ôn tập

### Câu 1

Trong PCA tuyến tính, công thức mã hóa điểm $x$ bằng ma trận cơ sở $B$ là gì?

A. $z=B^\top x$  
B. $z=Bx$  
C. $z=BB^\top x$  
D. $z=B^\top Bx$  

**Đáp án:** A. **Giải thích:** $B^\top x$ cho tọa độ trong cơ sở có $M$ cột; $Bx$ sai kích thước tổng quát, còn $BB^\top x$ là điểm tái tạo.

### Câu 2

Vì sao bài toán tìm hướng có phương sai cực đại đặt điều kiện $b^\top b=1$?

A. Để mọi điểm dữ liệu nằm trên một mặt cầu.  
B. Để hướng chiếu không đổi khi dữ liệu được định tâm.  
C. Để ngăn phương sai tăng chỉ do phóng đại độ dài véc-tơ.  
D. Để ma trận hiệp phương sai trở thành ma trận đơn vị.  

**Đáp án:** C. **Giải thích:** Biểu thức $b^\top Sb$ tăng theo bình phương độ dài của $b$; ràng buộc đơn vị khiến tối ưu chỉ chọn hướng.

### Câu 3

Với véc-tơ riêng đơn vị $b$ thỏa $Sb=\lambda b$, phương sai của dữ liệu định tâm khi chiếu lên $b$ bằng bao nhiêu?

A. $1/\lambda$  
B. $\lambda$  
C. $\lambda^2$  
D. Tổng mọi trị riêng của $S$  

**Đáp án:** B. **Giải thích:** $b^\top Sb=\lambda b^\top b=\lambda$ do $b$ có độ dài đơn vị.

### Câu 4

Nếu giữ $M$ thành phần chính, không gian con tối ưu theo PCA được tạo bởi những hướng nào?

A. $M$ véc-tơ riêng có trị riêng nhỏ nhất.  
B. $M$ véc-tơ cơ sở bất kỳ rồi chuẩn hóa dữ liệu.  
C. Các hướng song song với trung bình dữ liệu.  
D. $M$ véc-tơ riêng ứng với $M$ trị riêng lớn nhất.  

**Đáp án:** D. **Giải thích:** Các hướng này tối đa hóa tổng phương sai trong mã; chúng đồng thời tối thiểu hóa sai số tái tạo tuyến tính.

### Câu 5

Chọn nhiều: Với cơ sở trực chuẩn $B$ đã cố định, phát biểu nào đúng về phép tái tạo tốt nhất theo sai số Euclid bình phương?

A. Tọa độ tối ưu là $z=B^\top x$.  
B. Phần dư $x-BB^\top x$ vuông góc với không gian con.  
C. Có thể giảm sai số bằng cách thay điểm chiếu bằng một điểm bất kỳ trên không gian con.  
D. Điểm tái tạo là $BB^\top x$.  

**Đáp án:** A, B, D. **Giải thích:** Phép chiếu trực giao cho tọa độ và điểm tái tạo gần nhất; một điểm bất kỳ khác không thể cho khoảng cách nhỏ hơn.

### Câu 6

Đúng hay sai: Nếu dữ liệu được định tâm, phương sai của mã $B^\top x$ phụ thuộc vào trung bình của dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sau khi định tâm, trung bình bằng không; dịch dữ liệu bởi một hằng số không làm thay đổi phương sai, nên phương sai mã không phụ thuộc giá trị trung bình.

### Câu 7

Một điểm được chiếu trực giao lên một không gian con cố định. Vì sao điểm chiếu là điểm tái tạo có sai số Euclid nhỏ nhất trong không gian con đó?

**Đáp án:** Phần dư từ điểm gốc tới điểm chiếu vuông góc với không gian con. Mọi điểm khác trong không gian con tạo thêm một độ lệch vuông góc với phần dư, nên theo định lý Pythagore khoảng cách bình phương lớn hơn.

## 12. Tóm tắt kiến thức

- Encoder tạo mã $z=B^\top x$; decoder tái tạo $\tilde x=Bz$.
- Phương sai theo hướng đơn vị $b$ là $b^\top Sb$.
- Tối ưu có ràng buộc độ dài dẫn tới phương trình véc-tơ riêng $Sb=\lambda b$.
- Giữ các véc-tơ riêng có trị riêng lớn nhất tối đa hóa phương sai giữ lại.
- Phép chiếu trực giao tối thiểu hóa sai số tái tạo bình phương với không gian con cố định.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
2. Mathematics for Machine Learning — dimensionality reduction and PCA.

## 14. Bài học tiếp theo

Tiếp tục với [Tính véc-tơ riêng, xấp xỉ hạng thấp và PCA xác suất](./03-tinh-vec-to-rieng-xap-xi-hang-thap-va-pca-xac-suat.md) để nối cách chọn không gian con với phép tính ma trận và mô hình xác suất.
