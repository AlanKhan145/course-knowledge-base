---
id: "mathai--17"
title: "Ma trận, phép toán, định thức, tổ hợp tuyến tính và hạng"
description: "Biểu diễn dữ liệu bằng ma trận, thực hiện phép toán cơ bản và nhận biết tính độc lập, khả nghịch qua định thức và hạng."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "ma-tran", "dinh-thuc", "khoa-hoc-du-lieu"]
objectives:
  - "Giải thích kích thước, hàng, cột và ý nghĩa của ma trận trong biểu diễn dữ liệu."
  - "Vận dụng phép cộng, nhân vô hướng và nhân ma trận đúng điều kiện kích thước."
  - "Tính định thức ma trận 2×2 và giải thích ý nghĩa khả nghịch."
  - "Nhận biết tổ hợp tuyến tính, phụ thuộc tuyến tính và hạng của các vector hoặc ma trận."
prerequisites:
  - "Ôn tập: Suy luận và kiểm định"
assessment: true
---

# Ma trận, phép toán, định thức, tổ hợp tuyến tính và hạng
> [!SUMMARY] Tóm tắt nhanh
> Ma trận sắp xếp nhiều giá trị theo hàng và cột để mô tả dữ liệu hoặc phép biến đổi. Bài học này giúp bạn đọc kích thước, tính các phép toán cơ bản và dùng định thức, tổ hợp tuyến tính, hạng để nhận ra thông tin độc lập.

## 1. Tổng quan

Trong khoa học dữ liệu, một bảng dữ liệu thường có hàng là quan sát và cột là đặc trưng. Ma trận là cách viết gọn bảng đó cùng các phép tính trên nó. Hiểu kích thước và điều kiện phép toán giúp tránh lỗi khi kết hợp dữ liệu. Định thức và hạng cung cấp cách nhìn về khả năng đảo ngược và mức độ thông tin độc lập; tích vô hướng, trị riêng và giải hệ sẽ được học tiếp ở các bài sau.

## 2. Mục tiêu học tập

- [ ] Giải thích kích thước, hàng, cột và ý nghĩa của ma trận trong biểu diễn dữ liệu.
- [ ] Vận dụng phép cộng, nhân vô hướng và nhân ma trận đúng điều kiện kích thước.
- [ ] Tính định thức ma trận 2×2 và giải thích ý nghĩa khả nghịch.
- [ ] Nhận biết tổ hợp tuyến tính, phụ thuộc tuyến tính và hạng của các vector hoặc ma trận.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Suy luận và kiểm định](../03-suy-luan-thong-ke/06-on-tap-suy-luan-va-kiem-dinh.md). Cần nhớ cách tính số với dấu ngoặc và giải phương trình cơ bản. Một vector có thể xem như danh sách số có thứ tự; trong bài này ta chủ yếu xét vector cột.

## 4. Thử đoán trước

1. Một bảng có bốn hàng và ba cột thì có kích thước nào?
2. Hai ma trận có thể cộng được chỉ vì chúng đều có bốn phần tử không?
3. Nếu một cột là tổng của hai cột khác, ma trận có bao nhiêu hướng thông tin độc lập?

## 5. Kiến thức cốt lõi

### 5.1. Ma trận và kích thước

**Matrix** (ma trận) là một bảng chữ nhật gồm các phần tử. Nếu có $m$ hàng và $n$ cột, kích thước là $m\times n$. Phần tử ở hàng $i$, cột $j$ thường viết $a_{ij}$. Hàng mô tả một dãy ngang; cột mô tả dãy dọc. Ma trận $m\times 1$ là vector cột, còn $1\times n$ là vector hàng.

Giả sử mỗi hàng là một khách hàng, còn ba cột lần lượt lưu số lần truy cập, số sản phẩm đã xem và số đơn hàng. Ma trận có $m$ khách hàng và ba đặc trưng sẽ có kích thước $m\times3$. Thứ tự hàng, cột quan trọng vì mỗi vị trí mang một ý nghĩa.

### 5.2. Phép toán cơ bản

Hai ma trận chỉ cộng hoặc trừ được khi cùng kích thước. Ta tính từng vị trí: $(A+B)_{ij}=a_{ij}+b_{ij}$. Nhân một ma trận với số $c$ nghĩa là nhân mọi phần tử với $c$.

Phép nhân ma trận $A_{m\times n}B_{n\times p}$ hợp lệ khi số cột của ma trận trái bằng số hàng của ma trận phải. Kết quả có kích thước $m\times p$. Mỗi phần tử kết quả là tổng các tích tương ứng giữa một hàng của $A$ với một cột của $B$.

| Phép toán | Điều kiện | Kích thước kết quả |
|---|---|---|
| $A+B$ | Hai ma trận cùng kích thước | Như kích thước của $A$ |
| $cA$ | $c$ là một số | Như kích thước của $A$ |
| $AB$ | Số cột $A$ bằng số hàng $B$ | Số hàng $A$ × số cột $B$ |

### 5.3. Định thức và khả nghịch

**Determinant** (định thức) là một số gắn với ma trận vuông. Với ma trận hai nhân hai $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, ta có $\det(A)=ad-bc$. Nếu định thức khác không, ma trận khả nghịch: tồn tại phép biến đổi ngược có thể khôi phục đầu vào duy nhất. Nếu định thức bằng không, ma trận suy biến và làm mất ít nhất một chiều thông tin.

### 5.4. Tổ hợp tuyến tính và hạng

**Linear combination** (tổ hợp tuyến tính) của các vector $v_1,\ldots,v_k$ là biểu thức $c_1v_1+\cdots+c_kv_k$, trong đó $c_i$ là các số. Các vector phụ thuộc tuyến tính nếu có thể biểu diễn ít nhất một vector bằng tổ hợp của những vector còn lại; tương đương, có một tổ hợp tuyến tính không tầm thường bằng vector không.

**Rank** (hạng) là số hàng hoặc cột độc lập tuyến tính tối đa của ma trận; hai cách đếm luôn cho cùng kết quả. Hạng cho biết số chiều thông tin độc lập mà ma trận chứa, không nhất thiết bằng tổng số cột.

```mermaid
flowchart TD
 A["Ma trận"] --> B["Kích thước"]
 A --> C["Phép toán"]
 A --> D["Định thức nếu vuông"]
 A --> E["Hạng và thông tin độc lập"]
 D --> F["Khả nghịch khi định thức khác không"]
```

## 6. Giải thích chi tiết

### Nhìn phép nhân như ghép phép biến đổi

Điều kiện kích thước khi nhân không phải quy ước tùy ý. Mỗi cột của ma trận thứ hai cần có số thành phần khớp với một hàng của ma trận thứ nhất để tạo tổng tích. Nếu $A$ biến vector $n$ chiều thành vector $m$ chiều, rồi $B$ nhận đầu vào $p$ chiều, thứ tự ghép cần được kiểm tra bằng kích thước. Nói chung $AB\ne BA$; thậm chí một thứ tự có thể hợp lệ còn thứ tự kia không.

### Diện tích và định thức

Với ma trận hai nhân hai, hai cột có thể xem là hai vector trên mặt phẳng. Trị tuyệt đối của định thức bằng diện tích hình bình hành do hai vector tạo ra. Định thức bằng không khi hai vector cùng phương hoặc một vector bằng không, nên phép biến đổi ép mặt phẳng xuống một đường hoặc một điểm. Định thức âm cho biết phép biến đổi còn đảo hướng; dấu không ảnh hưởng đến việc kiểm tra khả nghịch.

### Hạng và dữ liệu trùng thông tin

Nếu một đặc trưng là tổng của hai đặc trưng khác, nó không bổ sung một hướng thông tin tuyến tính mới. Khi đó các cột phụ thuộc tuyến tính và hạng nhỏ hơn số cột. Điều này thường quan trọng khi mô hình hóa: thông tin lặp có thể khiến việc xác định hệ số không duy nhất. Hạng không nói dữ liệu tốt hay xấu, mà chỉ đếm số hướng độc lập theo nghĩa tuyến tính.

> [!TIP] Kiểm tra kích thước
> Trước khi nhân, hãy viết kích thước cạnh nhau: $(m\times n)(n\times p)$. Hai số ở giữa phải trùng; kết quả giữ hai số ngoài.

> [!WARNING] Không giao hoán
> Không đổi thứ tự hai ma trận trong phép nhân. Hãy kiểm tra điều kiện kích thước riêng cho $AB$ và $BA$.

> [!NOTE] Cầu nối thống kê
> Khi kiểm định trung bình với phương sai đã biết, ta lấy mẫu $X_1,\ldots,X_n$ độc lập và xây dựng thống kê $Z$ từ mẫu cùng giá trị giả định $\mu_0$. Nếu giả thuyết không đúng theo mô hình, $Z$ có phân phối chuẩn tắc $N(0,1)$ khi tổng thể chuẩn hoặc cỡ mẫu đủ lớn (thường dùng điều kiện $n>30$ trong quy tắc nhập môn). Miền bác bỏ $W_\alpha$ được chọn sao cho $P(Z\in W_\alpha\mid H_0)=\alpha$. Kiểm định hai phía dùng hai đuôi và mốc phân vị $1-\alpha/2$; kiểm định một phía dùng $1-\alpha$. Chẳng hạn với $\alpha=0.05$, phân vị hai phía là $0.975$ và giá trị tới hạn chuẩn tắc xấp xỉ $1.96$.
>

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với kiểm định hai phía, $1-\alpha/2=0.975$ tương ứng $\alpha=0.05$, không phải $\alpha=0.5$. Ghi chú cũng thiếu điều kiện mẫu độc lập trong lập luận chuẩn tắc; điều kiện này cần được nêu rõ.

## 7. Ví dụ minh họa

Giả sử hai cột dữ liệu biểu diễn hai đặc trưng: $v_1=\begin{bmatrix}1\\2\end{bmatrix}$ và $v_2=\begin{bmatrix}2\\1\end{bmatrix}$. Lập ma trận $A=[v_1\ v_2]=\begin{bmatrix}1&2\\2&1\end{bmatrix}$.

1. Kích thước là $2\times2$: hai hàng, hai cột.
2. Định thức tính tay: $1\cdot1-2\cdot2=-3$. Vì $-3\ne0$, hai cột độc lập và $A$ khả nghịch.
3. Tính $A\begin{bmatrix}3\\4\end{bmatrix}$ bằng tích hàng-cột: hàng đầu cho $1\cdot3+2\cdot4=11$, hàng sau cho $2\cdot3+1\cdot4=10$. Kết quả là $\begin{bmatrix}11\\10\end{bmatrix}$.
4. Nếu thay cột thứ hai bằng $2v_1$, hai cột phụ thuộc; định thức bằng không và hạng chỉ còn $1$. Cột mới không thêm hướng thông tin.

## 8. Thực hành

Cho $B=\begin{bmatrix}2&0\\1&3\end{bmatrix}$ và $C=\begin{bmatrix}1\\4\end{bmatrix}$. Tự tìm kích thước của $B$ và $C$, tính $BC$, tính định thức của $B$, rồi xác định hạng của $B$.

- [ ] Kiểm tra điều kiện kích thước của phép nhân.
- [ ] Tính từng tích hàng-cột.
- [ ] Dùng công thức định thức hai nhân hai.
- [ ] Kết luận hạng dựa trên khả nghịch.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$B$ có kích thước $2\times2$, $C$ có kích thước $2\times1$, nên phép nhân hợp lệ và kết quả là $2\times1$. Ta được $BC=\begin{bmatrix}2\cdot1+0\cdot4\\1\cdot1+3\cdot4\end{bmatrix}=\begin{bmatrix}2\\13\end{bmatrix}$. Định thức là $2\cdot3-0\cdot1=6$, khác không. Vì vậy $B$ có hạng $2$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số hàng với số cột** — kích thước luôn ghi hàng trước, cột sau.
- **Nhầm điều kiện nhân với điều kiện cộng** — cộng cần hai kích thước giống nhau; nhân cần hai kích thước ở giữa khớp.
- **Nhầm định thức bằng không với ma trận không** — ma trận khác ma trận không vẫn có thể suy biến nếu các hàng hoặc cột phụ thuộc.
- **Nhầm số cột với hạng** — chỉ khi các cột độc lập thì hạng mới bằng số cột.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích ma trận $m\times n$ cho biết điều gì.
2. Hãy mô tả cách kiểm tra phép nhân hai ma trận có hợp lệ không.
3. Hãy nêu ý nghĩa của định thức bằng không với ma trận vuông.
4. Hãy giải thích hạng liên quan thế nào đến các cột phụ thuộc tuyến tính.

## 11. Câu hỏi ôn tập

### Câu 1

Ma trận có kích thước $3\times5$ chứa bao nhiêu hàng và bao nhiêu cột?

A. Ba hàng, năm cột  
B. Năm hàng, ba cột  
C. Ba hàng, ba cột  
D. Năm hàng, năm cột  

**Đáp án:** A. **Giải thích:** Kích thước viết số hàng trước rồi đến số cột.

### Câu 2

Ma trận $A$ có kích thước $2\times3$ và $B$ có kích thước $3\times4$. Kích thước của $AB$ là gì?

A. $3\times3$  
B. $2\times4$  
C. $4\times2$  
D. Phép nhân không hợp lệ  

**Đáp án:** B. **Giải thích:** Hai kích thước giữa đều bằng $3$, nên phép nhân hợp lệ và kết quả có kích thước $2\times4$.

### Câu 3

Định thức của $\begin{bmatrix}2&1\\4&2\end{bmatrix}$ bằng bao nhiêu?

A. $8$  
B. $2$  
C. $0$  
D. $-2$  

**Đáp án:** C. **Giải thích:** Tính tay: $2\cdot2-1\cdot4=0$.

### Câu 4

Ma trận vuông có định thức khác không có tính chất nào sau đây?

A. Mọi cột đều bằng nhau  
B. Ma trận khả nghịch  
C. Các cột phụ thuộc tuyến tính  
D. Hạng nhỏ hơn số cột  

**Đáp án:** B. **Giải thích:** Định thức khác không tương đương khả nghịch; các lựa chọn còn lại gắn với suy biến hoặc phụ thuộc.

### Câu 5

Một ma trận có ba cột, trong đó cột thứ ba bằng tổng cột thứ nhất và cột thứ hai. Nhận định nào đúng? (chọn nhiều)

A. Ba cột độc lập tuyến tính  
B. Cột thứ ba không thêm hướng độc lập  
C. Hạng nhỏ hơn ba  
D. Ma trận chắc chắn có định thức khác không  

**Đáp án:** B, C. **Giải thích:** Cột thứ ba là tổ hợp tuyến tính của hai cột kia nên phụ thuộc; định thức chỉ xác định với ma trận vuông.

### Câu 6

Đúng hay sai: Phép nhân ma trận luôn giao hoán, tức là nếu $AB$ xác định thì $BA$ cũng xác định và bằng $AB$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thứ tự nhân có ý nghĩa; $BA$ có thể không xác định hoặc cho kết quả khác.

### Câu 7

Giả sử kiểm định chuẩn tắc hai phía dùng mức ý nghĩa $\alpha=0.05$. Phân vị cần tra ở đuôi trên là bao nhiêu?

A. $0.95$  
B. $0.5$  
C. $0.025$  
D. $0.975$  

**Đáp án:** D. **Giải thích:** Hai phía dùng phân vị $1-\alpha/2=1-0.025=0.975$.

### Câu 8

Giải thích ngắn gọn vì sao định thức bằng không cho biết một ma trận vuông không khả nghịch.

**Đáp án:** Định thức bằng không nghĩa là các hàng hoặc cột không tạo đủ số hướng độc lập, nên phép biến đổi làm mất thông tin và không thể đảo ngược duy nhất.

## 12. Tóm tắt kiến thức

- Ma trận $m\times n$ có $m$ hàng và $n$ cột; phép toán cần tuân theo kích thước.
- Tích $AB$ hợp lệ khi số cột của $A$ bằng số hàng của $B$.
- Định thức khác không cho biết ma trận vuông khả nghịch; bằng không cho biết suy biến.
- Tổ hợp tuyến tính tạo vector từ các vector khác bằng hệ số vô hướng.
- Hạng đếm số hướng hàng hoặc cột độc lập tuyến tính tối đa.
- Trong kiểm định Z hai phía, phân vị dùng là $1-\alpha/2$; với $\alpha=0.05$ giá trị tới hạn xấp xỉ $1.96$.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Đại số tuyến tính: ma trận, định thức, độc lập tuyến tính và hạng.

## 14. Bài học tiếp theo

Tiếp tục với [Tích vô hướng, trực giao, biến đổi tuyến tính và trị riêng](./02-tich-vo-huong-truc-giao-bien-doi-tuyen-tinh-va-tri.md) để hiểu cách đo góc, chiếu vector và nhận diện các hướng đặc biệt của phép biến đổi.
