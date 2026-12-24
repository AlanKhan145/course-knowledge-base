---
id: "mathai--18"
title: "Tích vô hướng, trực giao, biến đổi tuyến tính và trị riêng"
description: "Giải thích và vận dụng tích vô hướng, tính trực giao, biến đổi tuyến tính và trị riêng trong biểu diễn dữ liệu."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "vector", "phep-chieu", "tri-rieng"]
objectives:
  - "Tính tích vô hướng, chuẩn và góc giữa hai vector đơn giản."
  - "Kiểm tra tính trực giao và giải thích ý nghĩa hình học của phép chiếu."
  - "Mô tả biến đổi tuyến tính bằng phép nhân ma trận và nhận diện các tính chất cơ bản."
  - "Giải thích trị riêng, vector riêng và ý nghĩa của chúng trong phân tích dữ liệu."
prerequisites:
  - "Ma trận, phép toán, định thức, tổ hợp tuyến tính và hạng"
assessment: true
---

# Tích vô hướng, trực giao, biến đổi tuyến tính và trị riêng
> [!SUMMARY] Tóm tắt nhanh
> Bài học kết nối phép đo độ tương đồng giữa vector với hình học của phép chiếu, biến đổi ma trận và các hướng đặc biệt được giữ nguyên qua biến đổi. Những ý này giúp hiểu cách dữ liệu được biểu diễn, xoay, co giãn và tóm tắt.

## 1. Tổng quan
Ở bài [Ma trận, phép toán, định thức, tổ hợp tuyến tính và hạng](./01-ma-tran-phep-toan-dinh-thuc-to-hop-tuyen-tinh-va.md), ta đã dùng vector và ma trận để biểu diễn dữ liệu và phép toán. Bài này bổ sung cách đo quan hệ giữa hai vector, đặc biệt là khi chúng vuông góc. Sau đó ta xem ma trận như một quy tắc biến đổi không gian. Cuối cùng, trị riêng và vector riêng cho biết những hướng nào không đổi hướng sau biến đổi.

## 2. Mục tiêu học tập
- [ ] Tính tích vô hướng, chuẩn và góc giữa hai vector đơn giản.
- [ ] Kiểm tra tính trực giao và giải thích ý nghĩa hình học của phép chiếu.
- [ ] Mô tả biến đổi tuyến tính bằng phép nhân ma trận và nhận diện các tính chất cơ bản.
- [ ] Giải thích trị riêng, vector riêng và ý nghĩa của chúng trong phân tích dữ liệu.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Ma trận, phép toán, định thức, tổ hợp tuyến tính và hạng](./01-ma-tran-phep-toan-dinh-thuc-to-hop-tuyen-tinh-va.md). Hai điều cần nhớ: vector có thể xem là một mũi tên hoặc một danh sách tọa độ; nhân ma trận với vector tạo ra vector mới nếu kích thước phù hợp.

## 4. Thử đoán trước
1. Nếu tích vô hướng của hai vector bằng 0, điều đó thường nói gì về hướng của chúng?
2. Một phép biến đổi có thể kéo dài vector nhưng vẫn giữ nguyên hướng của vector đó không?
3. Vì sao một hướng đặc biệt của dữ liệu có thể hữu ích khi giảm số chiều?

## 5. Kiến thức cốt lõi
### 5.1. Tích vô hướng và chuẩn
**Dot product** (tích vô hướng) của hai vector cùng số chiều là tổng tích các tọa độ tương ứng. Với $u=(u_1,ldots,u_n)$ và $v=(v_1,ldots,v_n)$, ta có $u\cdot v=\sum_{i=1}^{n}u_iv_i$. Kết quả là một số, không phải vector.

**Norm** (chuẩn) Euclid đo độ dài vector: $\|u\|=\sqrt{u\cdot u}$. Tích vô hướng cũng liên hệ với góc $\theta$: $u\cdot v=\|u\|\|v\|\cos\theta$. Khi hai vector khác vector không và cùng chiều, tích dương; khi ngược chiều, tích âm.

### 5.2. Trực giao và phép chiếu
**Orthogonal** (trực giao) nghĩa là vuông góc; trong không gian tọa độ Euclid, hai vector trực giao khi tích vô hướng bằng 0. Vector không có tích vô hướng bằng 0 với mọi vector, nhưng không được gán một góc xác định theo công thức góc.

**Projection** (phép chiếu) của $v$ lên hướng khác vector không $u$ là $\operatorname{proj}_u(v)=\frac{v\cdot u}{u\cdot u}u$. Kết quả là thành phần của $v$ nằm dọc hướng $u$; phần dư $v-\operatorname{proj}_u(v)$ trực giao với $u$.

### 5.3. Biến đổi tuyến tính
**Linear transformation** (biến đổi tuyến tính) là quy tắc $T$ thỏa $T(u+v)=T(u)+T(v)$ và $T(cu)=cT(u)$ với mọi vector và số vô hướng phù hợp. Trong tọa độ, phép biến đổi thường được biểu diễn bằng $T(x)=Ax$. Các cột của $A$ là ảnh của các vector cơ sở chuẩn. Ma trận có thể xoay, phản xạ, co giãn, chiếu hoặc kết hợp các thao tác này.

### 5.4. Vector riêng và trị riêng
**Eigenvector** (vector riêng) khác vector không, nếu ma trận $A$ tác động lên nó chỉ làm thay đổi độ lớn hoặc đảo chiều: $Av=\lambda v$. Số $\lambda$ là **eigenvalue** (trị riêng). Có thể tìm trị riêng bằng điều kiện $\det(A-\lambda I)=0$, rồi tìm vector không tầm thường thỏa $(A-\lambda I)v=0$.

| Khái niệm | Câu hỏi trả lời | Kết quả |
|---|---|---|
| Tích vô hướng | Hai hướng liên hệ ra sao? | Một số |
| Phép chiếu | Thành phần theo một hướng là gì? | Một vector |
| Biến đổi tuyến tính | Quy tắc thay đổi vector là gì? | Vector mới |
| Trị riêng | Hướng nào chỉ co giãn hoặc đảo chiều? | Một số gắn với vector riêng |

```mermaid
flowchart LR
A["Vector đầu vào"] --> B["Ma trận biến đổi"]
B --> C["Vector đầu ra"]
B --> D["Hướng riêng"]
D --> E["Độ co giãn lambda"]
```

## 6. Giải thích chi tiết
Tích vô hướng không chỉ là phép tính tọa độ. Qua công thức góc, nó cho biết hai vector cùng hướng đến đâu. Trong học máy, tích vô hướng xuất hiện trong điểm số tuyến tính, độ tương đồng và phép chiếu. Nếu chuẩn của vector bằng 1, tích vô hướng với vector đó chính là độ dài có dấu của thành phần theo hướng ấy.

> [!TIP] Mẹo tính
> Tính từng tích tọa độ rồi cộng. Để kiểm tra trực giao, chỉ cần xem tổng có bằng 0 hay không; không cần tính góc.

Phép chiếu thường được dùng để tách tín hiệu thành phần theo một hướng khỏi phần còn lại. Trong không gian nhiều chiều, “vuông góc” vẫn được xác định bằng tích vô hướng dù khó hình dung bằng hình vẽ. Phép chiếu lên một không gian con có thể cần nhiều vector cơ sở; công thức ở đây chỉ là trường hợp một hướng.

> [!WARNING] Điều kiện kích thước
> Tích vô hướng yêu cầu hai vector cùng số tọa độ. Phép chiếu lên $u$ yêu cầu $u\ne0$, vì mẫu $u\cdot u$ sẽ bằng 0 nếu $u=0$.

Ma trận biểu diễn biến đổi tuyến tính khi quy tắc giữ phép cộng và phép nhân vô hướng. Phép tịnh tiến thuần túy không phải biến đổi tuyến tính vì thường không giữ gốc: $T(0)$ phải bằng 0. Trị riêng cũng không phải lúc nào tồn tại trong tập số thực cho mọi ma trận; có thể cần số phức. Trong dữ liệu, các hướng riêng của ma trận hiệp phương sai liên quan đến hướng biến thiên, nhưng ý nghĩa thực tế phụ thuộc cách dữ liệu được chuẩn hóa và ma trận được chọn.

> [!NOTE] Phạm vi công thức
> Các công thức tích vô hướng và góc trong bài dùng hình học Euclid chuẩn. Với dữ liệu có đơn vị hoặc thang đo rất khác nhau, cần cân nhắc chuẩn hóa trước khi diễn giải khoảng cách hay hướng.

Ghi chú khóa học có một đoạn về miền bác bỏ, Z-test và T-test. Đó là nội dung suy luận thống kê, không phải nội dung của tích vô hướng hay trị riêng. Các mốc $Z_{\alpha}$, $Z_{\alpha/2}$ và việc thay bằng phân phối t khi chưa biết phương sai thuộc bài kiểm định; trong bài này ta giữ chúng tách biệt để tránh nhầm công cụ thống kê với phép biến đổi đại số tuyến tính.

## 7. Ví dụ minh họa
Giả sử vector đặc trưng của một hồ sơ là $v=(3,1)$ và hướng quan tâm là $u=(1,1)$. Ta muốn biết thành phần của hồ sơ theo hướng này.

1. Tính tích vô hướng: $v\cdot u=3\cdot1+1\cdot1=4$ (tính tay).
2. Tính $u\cdot u=1^2+1^2=2$ (tính tay).
3. Phép chiếu là $\frac{4}{2}(1,1)=(2,2)$ (tính tay). Thành phần này nằm trên đường theo hướng $u$.
4. Phần dư là $(3,1)-(2,2)=(1,-1)$ (tính tay). Kiểm tra $(1,-1)\cdot(1,1)=1-1=0$ (tính tay), nên phần dư trực giao với hướng quan tâm.

Có thể biểu diễn một phép biến đổi khác bằng $A=\begin{pmatrix}2&0\\0&1\end{pmatrix}$. Với $e_1=(1,0)$, $Ae_1=(2,0)=2e_1$; với $e_2=(0,1)$, $Ae_2=(0,1)=1e_2$. Hai hướng cơ sở là vector riêng, với trị riêng tương ứng 2 và 1. Ma trận kéo dài hướng thứ nhất gấp đôi và giữ nguyên hướng thứ hai.

## 8. Thực hành
Cho $a=(2,1)$, $b=(1,-2)$ và ma trận $M=\begin{pmatrix}3&0\\0&-1\end{pmatrix}$. Hãy tính $a\cdot b$, xác định hai vector có trực giao không, rồi nêu một vector riêng và trị riêng của $M$.

- [ ] Tính tích vô hướng bằng tọa độ.
- [ ] Dựa vào kết quả để kết luận trực giao.
- [ ] Thử tác động $M$ lên một vector cơ sở khác vector không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$a\cdot b=2\cdot1+1\cdot(-2)=0$ (tính tay), nên $a$ và $b$ trực giao. Với $e_1=(1,0)$, $Me_1=(3,0)=3e_1$, vậy $e_1$ là vector riêng và trị riêng là 3.
</details>

## 9. Những lỗi thường gặp
- **Nhầm tích vô hướng với phép nhân vector** — tích vô hướng cho một số; phép chiếu cho một vector.
- **Nhầm tích bằng 0 với vector có độ dài bằng 0** — hai vector khác vector không vẫn có thể trực giao.
- **Nhầm mọi vector với vector riêng** — vector sau biến đổi phải cùng phương với vector ban đầu.
- **Nhầm biến đổi tuyến tính với mọi phép biến đổi** — tịnh tiến đơn lẻ không giữ gốc nên không tuyến tính.

## 10. Giải thích bằng lời của bạn
1. Tích vô hướng có thể giúp nhận biết góc giữa hai hướng như thế nào?
2. Vì sao phép chiếu tạo ra một phần dư trực giao?
3. Nêu hai điều kiện xác định một biến đổi tuyến tính.
4. Diễn giải $Av=\lambda v$ bằng lời và cho biết $\lambda$ biểu thị gì.

## 11. Câu hỏi ôn tập
### Câu 1
Với $u=(1,2)$ và $v=(2,-1)$, tích vô hướng bằng bao nhiêu?

A. 0  
B. 1  
C. 3  
D. -4  

**Đáp án:** A. **Giải thích:** $1\cdot2+2\cdot(-1)=0$; các giá trị còn lại không phải tổng tích tọa độ tương ứng.

### Câu 2
Hai vector khác vector không có tích vô hướng bằng 0 thì chúng:

A. Cùng chiều  
B. Trực giao  
C. Bằng nhau  
D. Có chuẩn bằng 0  

**Đáp án:** B. **Giải thích:** Trong hình học Euclid, tích vô hướng bằng 0 biểu thị vuông góc; điều đó không buộc hai vector bằng nhau hay có chuẩn 0.

### Câu 3
Phép chiếu của $v$ lên hướng $u$ khác vector không có dạng nào?

A. $(u\cdot u)v$  
B. $(v\cdot u)u$  
C. $\frac{v\cdot u}{u\cdot u}u$  
D. $\frac{u\cdot u}{v\cdot u}v$  

**Đáp án:** C. **Giải thích:** Công thức cần hệ số $\frac{v\cdot u}{u\cdot u}$ nhân với $u$; các phương án khác không cho công thức phép chiếu tổng quát.

### Câu 4
Một vector riêng của $A$ phải thỏa điều kiện nào? (chọn nhiều)

A. Khác vector không  
B. Có chuẩn đúng bằng 1 trong mọi định nghĩa  
C. $Av=\lambda v$ với một số $\lambda$  
D. Luôn trực giao với mọi vector riêng khác  

**Đáp án:** A, C. **Giải thích:** Vector riêng phải khác 0 và sau biến đổi vẫn cùng phương. Chuẩn có thể được chuẩn hóa nhưng không bắt buộc; tính trực giao phụ thuộc loại ma trận và trị riêng.

### Câu 5
Đúng hay sai: mọi phép biến đổi tuyến tính đều giữ vector không tại chỗ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Từ tính tuyến tính, $T(0)=T(0\cdot v)=0\cdot T(v)=0$.

### Câu 6
Cho $D=\begin{pmatrix}4&0\\0&2\end{pmatrix}$. Vector $e_2=(0,1)$ là vector riêng với trị riêng nào?

A. 4  
B. 0  
C. -2  
D. 2  

**Đáp án:** D. **Giải thích:** $De_2=(0,2)=2e_2$, nên trị riêng tương ứng là 2.

### Câu 7
Nêu mối liên hệ giữa tích vô hướng, trực giao và phép chiếu.

**Đáp án:** Tích vô hướng đo quan hệ giữa hai hướng và bằng 0 khi hai vector trực giao. Phép chiếu dùng tích vô hướng để lấy thành phần của một vector theo hướng đã chọn; phần dư sau phép chiếu vuông góc với hướng đó.

## 12. Tóm tắt kiến thức
- Tích vô hướng cho một số, liên hệ với góc và mức độ cùng hướng của hai vector.
- Hai vector trực giao khi tích vô hướng bằng 0; chuẩn đo độ dài vector.
- Phép chiếu lấy thành phần theo một hướng, phần dư trực giao với hướng ấy.
- Ma trận biểu diễn biến đổi tuyến tính qua phép nhân ma trận-vector.
- Vector riêng giữ nguyên phương qua biến đổi; trị riêng cho biết hệ số co giãn có dấu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Đại số tuyến tính; tích vô hướng; phép chiếu trực giao; trị riêng và vector riêng.

## 14. Bài học tiếp theo
Học [Hệ phương trình tuyến tính và bình phương tối thiểu](./03-he-phuong-trinh-tuyen-tinh-va-binh-phuong-toi-thieu.md) để xem cách dùng phép chiếu và cấu trúc ma trận khi giải bài toán khớp dữ liệu.
