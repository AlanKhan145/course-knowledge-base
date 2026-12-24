---
id: "mathai--28"
title: "Phép toán ma trận và định thức qua các dạng bài tổng hợp"
description: "Sau bài này, người học vận dụng được phép toán ma trận, kiểm tra kích thước và dùng định thức để nhận biết khi nào ma trận vuông khả nghịch."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "ma-tran", "dinh-thuc", "khoa-hoc-du-lieu"]
objectives:
  - "Giải thích kích thước ma trận và điều kiện thực hiện các phép toán cơ bản."
  - "Tính tổng, tích vô hướng, tích ma trận và chuyển vị của các ma trận nhỏ."
  - "Tính định thức ma trận cấp hai và diễn giải ý nghĩa của định thức bằng không."
  - "Vận dụng quy tắc kiểm tra kích thước để phát hiện lỗi trong biểu diễn dữ liệu."
prerequisites:
  - "Bài trước: Ôn tập: Thực hành suy luận thống kê"
assessment: true
---

# Phép toán ma trận và định thức qua các dạng bài tổng hợp

> [!SUMMARY] Tóm tắt nhanh
> Ma trận giúp gom dữ liệu và phép tính tuyến tính vào một biểu diễn có cấu trúc. Bài này rèn cách tính đúng, kiểm tra kích thước và đọc định thức như dấu hiệu về khả năng đảo ngược của một phép biến đổi.

## 1. Tổng quan

Trong khoa học dữ liệu, một bảng có nhiều hàng và cột thường được biểu diễn bằng ma trận để tính toán gọn và nhất quán. Sai sót thường không nằm ở số học mà ở việc cộng hai ma trận khác cỡ hoặc nhân theo sai thứ tự. Định thức bổ sung một phép kiểm tra quan trọng cho ma trận vuông: nó cho biết phép biến đổi có làm mất một chiều thông tin hay không. Bài này nối lại kiến thức đại số tuyến tính trước đó và chuẩn bị cho việc học đạo hàm, tối ưu hóa và mô hình học máy.

## 2. Mục tiêu học tập

- [ ] Giải thích kích thước ma trận và điều kiện thực hiện các phép toán cơ bản.
- [ ] Tính tổng, tích vô hướng, tích ma trận và chuyển vị của các ma trận nhỏ.
- [ ] Tính định thức ma trận cấp hai và diễn giải ý nghĩa của định thức bằng không.
- [ ] Vận dụng quy tắc kiểm tra kích thước để phát hiện lỗi trong biểu diễn dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Thực hành suy luận thống kê](../06-kiem-dinh-va-mo-hinh-hoa/03-on-tap-thuc-hanh-suy-luan-thong-ke.md). Bạn nên nhớ cách giải phương trình đơn giản, phép nhân số và cách đọc bảng theo hàng, cột. Một ma trận $m \times n$ có $m$ hàng và $n$ cột; thứ tự này rất quan trọng khi xét phép nhân.

## 4. Thử đoán trước

1. Có thể cộng ma trận $2 \times 3$ với ma trận $3 \times 2$ không? Vì sao?
2. Nếu $A$ có kích thước $2 \times 3$ và $B$ có kích thước $3 \times 4$, tích nào có nghĩa và kết quả có cỡ bao nhiêu?
3. Theo bạn, định thức bằng không nói gì về khả năng khôi phục dữ liệu sau một phép biến đổi tuyến tính?

## 5. Kiến thức cốt lõi

### 5.1. Kích thước và phép cộng

**Matrix** (ma trận) là bảng chữ nhật gồm các phần tử được sắp theo hàng và cột. Nếu ma trận $A$ có $m$ hàng, $n$ cột thì viết $A \in \mathbb{R}^{m \times n}$. Hai ma trận chỉ cộng hoặc trừ được khi chúng cùng kích thước; phép tính được thực hiện tại từng vị trí. Nhân ma trận với một số thì nhân số đó vào mọi phần tử.

Ví dụ, với $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ và $B=\begin{bmatrix}5&-1\\0&2\end{bmatrix}$, ta có $A+B=\begin{bmatrix}6&1\\3&6\end{bmatrix}$. Hai phần tử cùng vị trí được cộng với nhau.

### 5.2. Tích ma trận

Tích $AB$ được xác định khi số cột của $A$ bằng số hàng của $B$. Nếu $A$ cỡ $m \times n$ và $B$ cỡ $n \times p$, tích $AB$ cỡ $m \times p$. Phần tử hàng $i$, cột $j$ của tích là tổng các tích tương ứng giữa hàng $i$ của $A$ và cột $j$ của $B$.

| Phép toán | Điều kiện | Kích thước kết quả |
|---|---|---|
| $A+B$ | Hai ma trận cùng kích thước | Kích thước chung |
| $cA$ | $c$ là một số | Như $A$ |
| $AB$ | Số cột $A$ bằng số hàng $B$ | Số hàng $A$ nhân số cột $B$ |
| $A^T$ | Luôn xác định | Đổi số hàng và cột của $A$ |

Thông thường $AB \ne BA$. Thậm chí một tích có nghĩa nhưng tích theo thứ tự ngược lại có thể không xác định.

### 5.3. Chuyển vị và ma trận vuông

**Transpose** (ma trận chuyển vị) của $A$, ký hiệu $A^T$, được tạo bằng cách đổi hàng thành cột. Chẳng hạn, nếu $A=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}$ thì $A^T=\begin{bmatrix}1&4\\2&5\\3&6\end{bmatrix}$. Ma trận vuông có cùng số hàng và cột; định thức chỉ được định nghĩa cho ma trận vuông.

### 5.4. Định thức cấp hai

**Determinant** (định thức) của ma trận vuông $A$ là một số, ký hiệu $\det(A)$. Với $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, công thức là $\det(A)=ad-bc$. Ví dụ, định thức của $\begin{bmatrix}2&1\\3&4\end{bmatrix}$ bằng $2\cdot4-1\cdot3=5$ (tính tay).

Về hình học, trị tuyệt đối của định thức biểu thị hệ số thay đổi diện tích do phép biến đổi tuyến tính trong mặt phẳng. Dấu của định thức cho biết hướng có bị đảo hay không. Với bài toán dữ liệu, điểm cốt yếu là: định thức khác không thì ma trận vuông khả nghịch; định thức bằng không thì phép biến đổi làm các chiều phụ thuộc và không thể đảo ngược duy nhất.

### 5.5. Luồng kiểm tra một phép tính

```mermaid
flowchart LR
A["Xác định kích thước"] --> B["Kiểm tra điều kiện"]
B --> C["Tính từng phần tử"]
C --> D["Kiểm tra kích thước kết quả"]
D --> E["Diễn giải kết quả"]
```

## 6. Giải thích chi tiết

Kích thước giống như quy cách kết nối các khối. Khi nhân, mỗi hàng của ma trận bên trái phải có cùng số phần tử với mỗi cột của ma trận bên phải để tạo tích vô hướng. Vì thế quy tắc có thể nhớ là “hai kích thước ở giữa phải khớp”. Hai kích thước bên ngoài cho kích thước kết quả.

Giả sử bảng dữ liệu có ba đặc trưng cho mỗi quan sát và có bốn quan sát. Nếu mỗi hàng là một quan sát, ma trận dữ liệu có cỡ $4 \times 3$. Một bộ trọng số cho ba đặc trưng có thể viết thành vector cột cỡ $3 \times 1$; nhân vào dữ liệu sẽ cho vector kết quả cỡ $4 \times 1$, một giá trị cho mỗi quan sát.

> [!TIP] Mẹo kiểm tra
> Trước khi nhân ma trận, ghi kích thước ngay phía trên phép tính: $(m\times n)(n\times p)=(m\times p)$. Nếu hai số ở giữa không bằng nhau, dừng lại và kiểm tra cách sắp dữ liệu hoặc hướng vector.

Định thức bằng không có thể xuất hiện khi một hàng là bội của hàng khác. Khi đó, hai hàng không mang hai hướng thông tin độc lập. Trong dữ liệu, các cột phụ thuộc tuyến tính có thể làm nghiệm của một hệ tuyến tính không duy nhất. Định thức khác không cho biết có thể đảo ma trận về mặt toán học, nhưng không tự động bảo đảm phép tính số ổn định khi dữ liệu nhiễu hoặc ma trận gần suy biến.

> [!WARNING] Cẩn thận thứ tự
> Phép nhân ma trận không giao hoán. Không được đổi $AB$ thành $BA$ chỉ vì phép nhân số thông thường có thể đổi thứ tự; hãy kiểm tra kích thước và ý nghĩa của từng thứ tự.

Định thức chỉ áp dụng cho ma trận vuông. Không có định thức cho ma trận $2 \times 3$. Với ma trận lớn hơn, định thức có các quy tắc tính tổng quát, nhưng khi triển khai số thường dùng phép khử hoặc phân tích ma trận thay vì khai triển thủ công. Trong bài nhập môn này, công thức cấp hai là cách luyện bản chất mà không biến việc tính thành thao tác máy móc.

## 7. Ví dụ minh họa

Giả sử một bảng có hai quan sát và hai đặc trưng được biểu diễn bởi $A=\begin{bmatrix}1&2\\0&1\end{bmatrix}$. Một phép biến đổi khác là $B=\begin{bmatrix}3&1\\2&0\end{bmatrix}$. Ta cần tính $AB$ và xét $\det(A)$.

**Bước 1: Kiểm tra kích thước.** Cả hai ma trận đều cỡ $2 \times 2$, do đó $AB$ xác định và kết quả cũng cỡ $2 \times 2$.

**Bước 2: Tính từng phần tử bằng hàng nhân cột.** Phần tử hàng một cột một là $1\cdot3+2\cdot2=7$. Hàng một cột hai là $1\cdot1+2\cdot0=1$. Hàng hai cột một là $0\cdot3+1\cdot2=2$; hàng hai cột hai là $0\cdot1+1\cdot0=0$. Vậy $AB=\begin{bmatrix}7&1\\2&0\end{bmatrix}$ (tính tay).

**Bước 3: Tính định thức của $A$.** Ta có $\det(A)=1\cdot1-2\cdot0=1$ (tính tay), khác không. Vì vậy $A$ khả nghịch; biến đổi do $A$ mô tả không ép hai chiều thành một đường duy nhất.

## 8. Thực hành

Cho $C=\begin{bmatrix}2&-1\\1&3\end{bmatrix}$ và $D=\begin{bmatrix}0&4\\2&1\end{bmatrix}$. Tính $C+D$, $CD$, $C^T$ và $\det(C)$. Sau đó nêu một câu kết luận về khả nghịch của $C$.

- [ ] Kiểm tra kích thước trước khi tính.
- [ ] Tính tích theo hàng nhân cột.
- [ ] Dùng công thức $ad-bc$ cho định thức.
- [ ] Giải thích kết luận định thức bằng không hoặc khác không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$C+D=\begin{bmatrix}2&3\\3&4\end{bmatrix}$. Tích $CD=\begin{bmatrix}-2&7\\6&7\end{bmatrix}$, vì từng phần tử là tích vô hướng của một hàng với một cột. Chuyển vị $C^T=\begin{bmatrix}2&1\\-1&3\end{bmatrix}$. Định thức $C$ là $2\cdot3-(-1)\cdot1=7$ (tính tay), nên $C$ khả nghịch.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hàng với cột khi ghi kích thước** — $m \times n$ luôn là $m$ hàng, $n$ cột.
- **Nhầm điều kiện cộng với điều kiện nhân** — cộng cần hai kích thước trùng nhau; nhân chỉ cần số cột ma trận trái bằng số hàng ma trận phải.
- **Nhầm $AB$ với $BA$** — thứ tự có ý nghĩa và hai tích có thể khác nhau hoặc chỉ một tích xác định.
- **Nhầm định thức bằng không với ma trận không** — định thức bằng không chỉ nói ma trận vuông suy biến, không có nghĩa mọi phần tử đều bằng không.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích quy tắc kích thước để cộng hai ma trận.
2. Hãy mô tả vì sao hai kích thước ở giữa phải khớp khi nhân ma trận.
3. Hãy nêu ý nghĩa của chuyển vị bằng một ví dụ nhỏ.
4. Hãy giải thích định thức bằng không nói gì về khả năng đảo ngược.

## 11. Câu hỏi ôn tập

### Câu 1

Ma trận $A$ có kích thước $3 \times 2$, còn ma trận $B$ có kích thước $2 \times 4$. Kích thước của $AB$ là gì?

A. $3 \times 4$  
B. $2 \times 2$  
C. $4 \times 3$  
D. Tích không xác định  

**Đáp án:** A. $3 \times 4$. **Giải thích:** Hai kích thước ở giữa cùng bằng $2$; kết quả giữ số hàng của $A$ và số cột của $B$.

### Câu 2

Khi nào hai ma trận có thể cộng với nhau?

A. Khi chúng có cùng số hàng, bất kể số cột.  
B. Khi số cột ma trận thứ nhất bằng số hàng ma trận thứ hai.  
C. Khi chúng có cùng số hàng và cùng số cột.  
D. Khi cả hai đều là ma trận vuông.  

**Đáp án:** C. Khi chúng có cùng số hàng và cùng số cột. **Giải thích:** Phép cộng ghép từng phần tử cùng vị trí; hai ma trận vuông khác cỡ vẫn không cộng được.

### Câu 3

Cho $A=\begin{bmatrix}2&1\\1&1\end{bmatrix}$. Giá trị $\det(A)$ là bao nhiêu?

A. $1$  
B. $3$  
C. $-1$  
D. $2$  

**Đáp án:** A. $1$. **Giải thích:** Theo công thức cấp hai, $2\cdot1-1\cdot1=1$.

### Câu 4

Chọn tất cả phát biểu đúng về chuyển vị (chọn nhiều).

A. Chuyển vị đổi hàng thành cột.  
B. Chuyển vị luôn làm ma trận vuông.  
C. Ma trận $2 \times 3$ chuyển vị thành ma trận $3 \times 2$.  
D. Chuyển vị thay đổi từng giá trị theo dấu đối.  

**Đáp án:** A, C. **Giải thích:** Chuyển vị đổi vị trí hàng và cột nhưng không đổi giá trị phần tử; ma trận chữ nhật vẫn có thể là chữ nhật.

### Câu 5

Đúng hay sai: Nếu định thức của một ma trận vuông bằng không thì ma trận đó khả nghịch.

A. Đúng  
B. Sai  

**Đáp án:** B. Sai. **Giải thích:** Ma trận vuông khả nghịch khi định thức khác không; định thức bằng không biểu thị suy biến.

### Câu 6

Vì sao tích ma trận $AB$ thường khác $BA$?

A. Vì phép nhân ma trận tính theo hàng nhân cột, và thứ tự xác định hàng, cột được ghép.  
B. Vì ma trận không thể chứa số âm.  
C. Vì mọi ma trận vuông có định thức bằng một.  
D. Vì chuyển vị bắt buộc phải thực hiện trước khi nhân.  

**Đáp án:** A. **Giải thích:** Đổi thứ tự đổi cách ghép hàng với cột, nên kết quả thay đổi; đôi khi một trong hai thứ tự còn không xác định.

### Câu 7

Cho ma trận vuông $M=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Nêu định thức của $M$ và ý nghĩa của kết quả đối với khả năng đảo ngược.

**Đáp án:** $\det(M)=1\cdot4-2\cdot2=0$. Vì định thức bằng không, $M$ suy biến và không có ma trận nghịch đảo; hai hàng phụ thuộc tuyến tính.

## 12. Tóm tắt kiến thức

- Ma trận $m \times n$ có $m$ hàng và $n$ cột; cộng cần cùng kích thước.
- Tích $AB$ xác định khi số cột của $A$ bằng số hàng của $B$; kích thước kết quả lấy hai kích thước ngoài.
- Chuyển vị đổi hàng thành cột, còn tích ma trận nói chung phụ thuộc thứ tự.
- Với ma trận cấp hai, định thức bằng $ad-bc$.
- Ma trận vuông có định thức khác không thì khả nghịch; định thức bằng không báo hiệu mất tính khả nghịch.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Đại số tuyến tính cơ bản.
- Ma trận, định thức và biến đổi tuyến tính.

## 14. Bài học tiếp theo

Tiếp tục với [Hàm, giới hạn và đạo hàm](./02-ham-gioi-han-va-dao-ham.md) để xây nền tảng cho việc mô tả tốc độ thay đổi và tối ưu hóa trong học máy.
