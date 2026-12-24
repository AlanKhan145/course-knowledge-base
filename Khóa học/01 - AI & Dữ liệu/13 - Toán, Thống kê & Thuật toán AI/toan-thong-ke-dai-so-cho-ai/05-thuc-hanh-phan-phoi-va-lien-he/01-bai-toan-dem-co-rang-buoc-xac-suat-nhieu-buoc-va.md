---
id: "mathai--21"
title: "Bài toán đếm có ràng buộc, xác suất nhiều bước và biến ngẫu nhiên"
description: "Giải thích ma trận và phép biến đổi tuyến tính, tính định thức, nhận biết không gian vector và diễn giải trị riêng trong biểu diễn dữ liệu."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "đại-số-tuyến-tính", "biến-đổi-dữ-liệu"]
objectives:
  - "Giải thích kích thước ma trận, phép toán ma trận và vai trò của định thức."
  - "Phân biệt tổ hợp tuyến tính, độc lập tuyến tính, hạng và không gian vector."
  - "Vận dụng tích vô hướng để diễn giải trực giao và trực chuẩn."
  - "Mô tả phép biến đổi tuyến tính và ý nghĩa của trị riêng, vector riêng."
prerequisites:
  - "Ôn tập: Vector và ma trận"
assessment: true
---

# Bài toán đếm có ràng buộc, xác suất nhiều bước và biến ngẫu nhiên
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các phép toán ma trận với cách chúng biến đổi dữ liệu, đồng thời làm rõ định thức, không gian vector và trị riêng. Những khái niệm này giúp ta hiểu cấu trúc của dữ liệu trước khi dùng mô hình khoa học dữ liệu.

## 1. Tổng quan
Trong khoa học dữ liệu, một hàng số thường mô tả một quan sát, còn cả tập dữ liệu có thể được xếp thành ma trận. Nhân ma trận với vector tạo ra một phép biến đổi có quy tắc, chẳng hạn làm giãn, co, phản chiếu, xoay hoặc làm méo dữ liệu. Để biết phép biến đổi có làm mất thông tin hay không, ta cần hiểu định thức và hạng. Bài này tiếp nối [Ôn tập: Vector và ma trận](../04-dai-so-tuyen-tinh/04-on-tap-vector-va-ma-tran.md), rồi chuẩn bị nền tảng cho các bài xác suất và thống kê tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích kích thước ma trận, phép toán ma trận và vai trò của định thức.
- [ ] Phân biệt tổ hợp tuyến tính, độc lập tuyến tính, hạng và không gian vector.
- [ ] Vận dụng tích vô hướng để diễn giải trực giao và trực chuẩn.
- [ ] Mô tả phép biến đổi tuyến tính và ý nghĩa của trị riêng, vector riêng.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Ôn tập: Vector và ma trận](../04-dai-so-tuyen-tinh/04-on-tap-vector-va-ma-tran.md). Hãy nhớ vector là một danh sách có thứ tự các thành phần; ma trận là bảng số có hàng và cột. Khi nhân ma trận $A$ kích thước $m\times n$ với vector $x$ có $n$ thành phần, kết quả $Ax$ có $m$ thành phần.

## 4. Thử đoán trước
1. Vì sao nói phép nhân ma trận nói chung không đổi chỗ được?
2. Điều gì xảy ra với dữ liệu khi định thức của ma trận vuông bằng $0$?
3. Có vector nào sau phép biến đổi vẫn giữ nguyên phương, dù độ dài đổi không?

## 5. Kiến thức cốt lõi

### 5.1. Ma trận và phép toán
**Matrix** (ma trận) cấp $m\times n$ là bảng chữ nhật gồm $m$ hàng và $n$ cột. Cộng hai ma trận cần cùng kích thước; nhân ma trận với số thì nhân từng phần tử. Tích $AB$ chỉ xác định khi số cột của $A$ bằng số hàng của $B$. Nói chung $AB\ne BA$, và đôi khi một chiều nhân xác định còn chiều kia không.

**Transpose** (ma trận chuyển vị) $A^T$ đổi hàng thành cột. Quy tắc chuyển vị tích là $(AB)^T=B^TA^T$, thứ tự bị đảo. **Inverse** (ma trận nghịch đảo) $A^{-1}$ của ma trận vuông thỏa $AA^{-1}=A^{-1}A=I$, với $I$ là ma trận đơn vị. Chỉ ma trận khả nghịch mới có nghịch đảo.

### 5.2. Định thức đo điều gì
**Determinant** (định thức) là một số gắn với ma trận vuông, cho biết hệ số biến đổi diện tích hoặc thể tích có hướng. Với ma trận $2\times2$:

$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.$$

Với ma trận $3\times3$, có thể khai triển theo hàng đầu:

$$\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}=a(ei-fh)-b(di-fg)+c(dh-eg).$$

Trị tuyệt đối của định thức là hệ số phóng đại diện tích hoặc thể tích. Định thức bằng $0$ nghĩa là không gian bị ép vào chiều thấp hơn, nên ma trận vuông không khả nghịch. Định thức âm cho biết có sự đảo hướng, như một phép phản chiếu.

### 5.3. Tổ hợp tuyến tính và hạng
**Linear combination** (tổ hợp tuyến tính) của các vector là tổng các vector sau khi nhân mỗi vector với một hệ số. Tập vector độc lập tuyến tính nếu chỉ có cách kết hợp cho vector không bằng cách đặt mọi hệ số bằng $0$; nếu có cách khác thì chúng phụ thuộc tuyến tính.

**Rank** (hạng) của ma trận là số lớn nhất các hàng độc lập tuyến tính, tương đương số lớn nhất các cột độc lập tuyến tính. Hạng cho biết có bao nhiêu hướng thông tin độc lập trong phép biến đổi. Hạng nhỏ hơn số cột nghĩa là có ít nhất một hướng đầu vào bị mất.

### 5.4. Không gian vector
**Vector space** (không gian vector) là tập khác rỗng mà phép cộng vector và nhân vector với số thỏa tám tiên đề: đóng dưới hai phép toán; cộng có tính kết hợp và giao hoán; có vector không; mỗi vector có vector đối; nhân với số có tính phân phối theo phép cộng vector và phép cộng số; nhân liên tiếp tương thích với tích số; nhân với $1$ giữ nguyên vector. Các tiên đề bảo đảm phép tính tuyến tính vận hành nhất quán.

### 5.5. Tích vô hướng, trực giao
**Dot product** (tích vô hướng) của $x,y\in\mathbb{R}^n$ là $x\cdot y=\sum_i x_i y_i$. Nó cho biết mức độ hai vector cùng hướng: tích bằng $0$ thì chúng **orthogonal** (trực giao). Một tập vector trực giao mà mỗi vector có độ dài $1$ là **orthonormal** (trực chuẩn). Tích vô hướng cũng dùng để đo độ dài qua $\|x\|=\sqrt{x\cdot x}$ và chiếu một vector lên hướng khác.

### 5.6. Ma trận như phép biến đổi
**Linear transformation** (phép biến đổi tuyến tính) có thể viết $y=f(x)=Ax$. Tùy ma trận, dữ liệu có thể giãn, co, phản chiếu, xoay hoặc bị làm méo theo các hướng khác nhau.

```mermaid
flowchart LR
A["Vector đầu vào"] --> B["Nhân với ma trận A"]
B --> C["Vector đầu ra"]
C --> D["Giãn, co, xoay hoặc phản chiếu"]
```

### 5.7. Trị riêng và vector riêng
**Eigenvector** (vector riêng) của ma trận vuông $A$ là vector khác $0$ mà phép biến đổi chỉ làm đổi độ lớn hoặc đảo hướng, không đổi đường thẳng chứa nó: $Av=\lambda v$. Số $\lambda$ là **eigenvalue** (trị riêng). Mọi ma trận vuông $n\times n$ có $n$ trị riêng tính cả bội số trong tập số phức; chúng có thể trùng nhau. Nếu $v$ là vector riêng thì $kv$ cũng vậy với $k\ne0$. Tích các trị riêng, tính cả bội số, bằng định thức.

## 6. Giải thích chi tiết
Một phép biến đổi tuyến tính có thể thay đổi đồng thời độ dài và phương của hầu hết vector. Vector riêng là ngoại lệ: nó nằm trên một hướng bất biến. Trị riêng lớn hơn $1$ làm độ dài theo hướng đó tăng; trị riêng có trị tuyệt đối nhỏ hơn $1$ làm co; trị riêng âm còn đảo hướng. Trị riêng bằng $0$ đưa hướng tương ứng về vector không.

> [!TIP] Đọc hình học
> Trong hai chiều, định thức cho biết diện tích hình được nhân lên bao nhiêu lần. Xét trị tuyệt đối để đo diện tích; dấu cho biết hướng có bị đảo hay không.

> [!WARNING] Tránh nhầm lẫn
> Định thức không phải hệ số phóng đại của mọi vector riêng lẻ. Nó là hệ số diện tích hoặc thể tích; các hướng khác nhau có thể co giãn khác nhau.

> [!NOTE] Trường hợp suy biến
> Định thức bằng $0$ tương đương với việc các cột phụ thuộc tuyến tính và ma trận vuông không có nghịch đảo. Khi ấy ít nhất một chiều bị mất trong phép biến đổi.

## 7. Ví dụ minh họa
Giả sử một phép biến đổi trên dữ liệu hai chiều được cho bởi $A=\begin{pmatrix}2&0\\0&1/2\end{pmatrix}$. Với vector $x=(1,2)^T$, ta tính tay:

$$Ax=\begin{pmatrix}2&0\\0&1/2\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}.$$

Thành phần theo trục thứ nhất được nhân $2$, thành phần theo trục thứ hai được nhân $1/2$, nên nói chung phương của vector đổi. Hai vector cơ sở $(1,0)^T$ và $(0,1)^T$ giữ nguyên phương: chúng là vector riêng, với trị riêng lần lượt $2$ và $1/2$. Định thức $2\cdot1/2=1$, nên diện tích được giữ nguyên dù hình bị kéo giãn theo một hướng và co theo hướng kia. Ma trận khả nghịch vì định thức khác $0$.

## 8. Thực hành
Cho $B=\begin{pmatrix}1&0\\0&3\end{pmatrix}$ và $u=(1,1)^T$.

- [ ] Tính $Bu$.
- [ ] Nêu hai vector riêng cơ sở và trị riêng tương ứng.
- [ ] Tính định thức và giải thích diện tích biến đổi ra sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $Bu=(1,3)^T$. Hai vector cơ sở $(1,0)^T$ và $(0,1)^T$ là vector riêng, với trị riêng $1$ và $3$. Định thức bằng $3$, nên diện tích được nhân $3$ lần.

</details>

## 9. Những lỗi thường gặp
- **Nhầm kích thước ma trận với giá trị phần tử** — kích thước đếm hàng và cột, còn phần tử là số nằm trong ô.
- **Nhầm định thức bằng $0$ với phép co thông thường** — co theo một số hướng vẫn có thể khả nghịch; định thức bằng $0$ làm mất ít nhất một chiều.
- **Nhầm trực giao với trực chuẩn** — trực giao yêu cầu tích vô hướng bằng $0$, trực chuẩn còn yêu cầu từng vector có độ dài $1$.
- **Nhầm mọi vector là vector riêng** — chỉ những vector giữ nguyên đường thẳng phương mới thỏa $Av=\lambda v$.

## 10. Giải thích bằng lời của bạn
1. Vì sao thứ tự nhân hai ma trận có thể quan trọng?
2. Định thức bằng $0$ nói gì về khả năng khôi phục dữ liệu?
3. Hạng liên hệ thế nào với số hướng thông tin độc lập?
4. Hãy giải thích vector riêng và trị riêng bằng một phép biến đổi bạn tự chọn.

## 11. Câu hỏi ôn tập

### Câu 1
Ma trận cấp $m\times n$ có nghĩa là gì?

A. Có $m$ cột và $n$ hàng  
B. Có $m$ hàng và $n$ cột  
C. Có $m+n$ phần tử  
D. Có định thức bằng $mn$  

**Đáp án:** B. **Giải thích:** Cấp ma trận ghi số hàng trước, số cột sau; các lựa chọn khác không phải định nghĩa.

### Câu 2
Với ma trận vuông $A$, điều kiện nào đảm bảo $A$ có nghịch đảo?

A. Tổng phần tử khác $0$  
B. Mọi phần tử đều khác $0$  
C. Định thức khác $0$  
D. Hạng bằng số hàng trừ một  

**Đáp án:** C. **Giải thích:** Ma trận vuông khả nghịch khi định thức khác $0$; tổng hay từng phần tử riêng lẻ không quyết định điều đó.

### Câu 3
Tích vô hướng của hai vector bằng $0$ cho biết điều gì?

A. Chúng có độ dài bằng nhau  
B. Chúng cùng phương  
C. Chúng đều là vector không  
D. Chúng trực giao  

**Đáp án:** D. **Giải thích:** Tích vô hướng bằng $0$ là điều kiện trực giao; nó không yêu cầu hai vector có độ dài bằng nhau.

### Câu 4
Đúng hay sai: Đúng hay sai: Tích của các trị riêng của ma trận vuông, tính cả bội số, bằng định thức của ma trận.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là tính chất chuẩn của trị riêng và định thức.

### Câu 5
Nhận định nào đúng về $AB$ và $BA$ (chọn nhiều)?

A. Hai tích luôn bằng nhau nếu cùng xác định  
B. Hai tích có thể khác nhau dù cùng xác định  
C. Có thể $AB$ xác định nhưng $BA$ không xác định  
D. Hai tích luôn có cùng kích thước  

**Đáp án:** B, C. **Giải thích:** Nhân ma trận không giao hoán; điều kiện kích thước cho phép một thứ tự nhưng không cho phép thứ tự kia.

### Câu 6
Ma trận vuông có định thức bằng $0$ có hệ quả nào?

A. Có nghịch đảo nhưng làm đổi hướng  
B. Bảo toàn mọi độ dài  
C. Làm mất ít nhất một chiều và không khả nghịch  
D. Có mọi trị riêng bằng $1$  

**Đáp án:** C. **Giải thích:** Định thức bằng $0$ nghĩa là phép biến đổi suy biến, không thể đảo ngược; các nhận định còn lại không theo từ điều kiện này.

### Câu 7
Nêu ý nghĩa hình học của vector riêng và trị riêng trong phép biến đổi $y=Ax$.

**Đáp án:** Vector riêng là hướng không đổi dưới phép biến đổi, còn trị riêng cho biết vector theo hướng ấy được co giãn bao nhiêu và có thể bị đảo hướng hay không.

## 12. Tóm tắt kiến thức
- Ma trận $m\times n$ có $m$ hàng, $n$ cột; phép nhân thường không giao hoán.
- Định thức mô tả hệ số biến đổi diện tích hoặc thể tích; bằng $0$ thì ma trận vuông không khả nghịch.
- Tổ hợp tuyến tính, độc lập và hạng mô tả số hướng thông tin độc lập.
- Tích vô hướng giúp nhận biết trực giao và tính độ dài; trực chuẩn gồm các vector trực giao độ dài $1$.
- Vector riêng giữ nguyên phương dưới phép biến đổi; trị riêng mô tả hệ số co giãn.

## 13. Tài liệu tham khảo
- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Đại số tuyến tính
- Không gian vector và phép biến đổi tuyến tính
- Trị riêng và vector riêng

## 14. Bài học tiếp theo
[ Kỳ vọng, phương sai, phân phối thường gặp và quan hệ giữa các biến](./02-ky-vong-phuong-sai-phan-phoi-thuong-gap-va-quan-he.md) giúp chuyển từ cấu trúc tuyến tính sang mô tả và phân tích biến ngẫu nhiên.
