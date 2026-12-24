---
id: "mathai--20"
title: "Ôn tập: Vector và ma trận"
description: "Hệ thống hóa vector, ma trận và các phép toán tuyến tính để giải thích, kiểm tra và vận dụng chúng trong bài toán dữ liệu."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "vector", "ma-tran", "binh-phuong-toi-thieu"]
objectives:
  - "Giải thích ý nghĩa và kích thước của vector, ma trận cùng các phép toán cơ bản."
  - "So sánh hạng, định thức, trực giao và trị riêng trong các tình huống phù hợp."
  - "Vận dụng tích vô hướng, hệ tuyến tính và bình phương tối thiểu để mô tả bài toán dữ liệu."
  - "Phân biệt điều kiện để hệ có nghiệm duy nhất, vô số nghiệm hoặc không có nghiệm."
prerequisites:
  - "Hệ phương trình tuyến tính và bình phương tối thiểu"
assessment: true
---

# Ôn tập: Vector và ma trận

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các phép biểu diễn và biến đổi tuyến tính thành một bản đồ để bạn nhận ra công cụ phù hợp trong bài toán dữ liệu. Nắm chắc kích thước, điều kiện áp dụng và cách diễn giải kết quả giúp tránh lỗi tính toán lẫn lỗi mô hình hóa.

## 1. Tổng quan

Module này bắt đầu từ vector và ma trận, rồi mở rộng sang phép toán, định thức, tổ hợp tuyến tính, hạng, tích vô hướng, trực giao, biến đổi tuyến tính và trị riêng. Phần cuối dùng hệ phương trình tuyến tính để biểu diễn nhiều ràng buộc cùng lúc; khi dữ liệu không khớp hoàn toàn, bình phương tối thiểu tìm nghiệm có sai số bình phương tổng nhỏ nhất.

Trong khoa học dữ liệu, một hàng đặc trưng có thể xem là vector, còn nhiều hàng dữ liệu xếp lại thành ma trận. Ma trận biến đổi có thể mô tả cách dữ liệu được chiếu hoặc biến đổi. Bài ôn này gom các ý đó thành thuật ngữ, lỗi thường gặp và đề tự kiểm tra.

## 2. Mục tiêu học tập

- [ ] Giải thích vector, ma trận, kích thước, hạng và định thức bằng ví dụ ngắn.
- [ ] Tính tích vô hướng và nhận biết hai vector trực giao.
- [ ] Mô tả hệ tuyến tính, biến đổi tuyến tính và ý nghĩa của nghiệm bình phương tối thiểu.
- [ ] Phân biệt trị riêng, vector riêng và các điều kiện về khả nghịch.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ma trận, phép toán, định thức, tổ hợp tuyến tính và hạng](./01-ma-tran-phep-toan-dinh-thuc-to-hop-tuyen-tinh-va.md) và [Tích vô hướng, trực giao, biến đổi tuyến tính và trị riêng](./02-tich-vo-huong-truc-giao-bien-doi-tuyen-tinh-va-tri.md). Bài trực tiếp đứng trước là [Hệ phương trình tuyến tính và bình phương tối thiểu](./03-he-phuong-trinh-tuyen-tinh-va-binh-phuong-toi-thieu.md). Bạn nên quen với phép nhân số, giải phương trình và đọc bảng số.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Vector và ma trận"] --> B["Phép toán và kích thước"]
B --> C["Tổ hợp tuyến tính và hạng"]
C --> D["Hệ phương trình tuyến tính"]
A --> E["Tích vô hướng và trực giao"]
E --> F["Bình phương tối thiểu"]
B --> G["Định thức và khả nghịch"]
B --> H["Biến đổi tuyến tính"]
H --> I["Trị riêng và vector riêng"]
```

Vector lưu một danh sách có thứ tự; ma trận gom nhiều vector hoặc biểu diễn một phép biến đổi. Kích thước quyết định phép toán nào hợp lệ. Tổ hợp tuyến tính và hạng cho biết các cột độc lập đến mức nào. Hệ tuyến tính tìm đầu vào phù hợp với các ràng buộc, còn bình phương tối thiểu xử lý trường hợp không thể khớp mọi phương trình. Trực giao và trị riêng mô tả những cấu trúc hình học và hướng đặc biệt.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **vector** (véc-tơ) | Danh sách có thứ tự các thành phần, thường biểu diễn một điểm, hướng hoặc hàng đặc trưng. | $\mathbf{x}=(2,3)$ có hai thành phần. |
| **matrix** (ma trận) | Bảng chữ nhật gồm các số, có số hàng và số cột xác định. | $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ là ma trận $2\times2$. |
| **dimension** (kích thước) | Với ma trận, số hàng nhân số cột; với vector, thường là số thành phần. | Ma trận $3\times2$ có 3 hàng, 2 cột. |
| **linear combination** (tổ hợp tuyến tính) | Tổng các vector sau khi nhân mỗi vector với một hệ số vô hướng. | $2(1,0)+(0,1)=(2,1)$. |
| **rank** (hạng) | Số cột độc lập tuyến tính tối đa của ma trận; cũng bằng số hàng độc lập tối đa. | Hai cột tỉ lệ nhau chỉ đóng góp hạng 1. |
| **determinant** (định thức) | Một số gắn với ma trận vuông; định thức khác 0 tương đương ma trận khả nghịch. | Với ma trận $2\times2$, $\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc$. |
| **dot product** (tích vô hướng) | Tổng tích từng cặp thành phần tương ứng của hai vector cùng kích thước. | $(1,2)\cdot(3,4)=11$. |
| **orthogonal** (trực giao) | Hai vector có tích vô hướng bằng 0. | $(1,0)$ và $(0,2)$ trực giao. |
| **linear transformation** (biến đổi tuyến tính) | Ánh xạ bảo toàn phép cộng vector và phép nhân với vô hướng. | Nhân vector với ma trận cố định là một biến đổi tuyến tính. |
| **eigenvalue** (trị riêng) và **eigenvector** (vector riêng) | Với ma trận $A$, vector khác vector không là vector riêng nếu $A\mathbf{v}=\lambda\mathbf{v}$; $\lambda$ là trị riêng tương ứng. | Ma trận co giãn một hướng có vector theo hướng đó là vector riêng. |
| **linear system** (hệ phương trình tuyến tính) | Tập phương trình tuyến tính có thể viết gọn thành $A\mathbf{x}=\mathbf{b}$. | Nhiều phương trình cùng ràng buộc các ẩn. |
| **least squares** (bình phương tối thiểu) | Cách chọn nghiệm làm nhỏ nhất tổng bình phương phần dư khi hệ không khớp chính xác. | Chọn đường thẳng có tổng bình phương sai lệch theo phương đứng nhỏ nhất. |

## 6. Ví dụ minh họa

**Ví dụ minh họa:** Xét $A=\begin{bmatrix}1&2\\2&4\end{bmatrix}$. Định thức là $1\cdot4-2\cdot2=0$. Hai cột tỉ lệ nhau, nên hạng là 1 và ma trận không khả nghịch. Không thể kết luận “hai hàng, hai cột nên hạng 2”: kích thước đếm số hàng/cột, còn hạng đếm số hướng độc lập.

**Ví dụ minh họa:** Với $\mathbf{u}=(1,2)$ và $\mathbf{v}=(2,-1)$, tích vô hướng là $1\cdot2+2\cdot(-1)=0$, vì thế hai vector trực giao. Nếu tích vô hướng khác 0 thì chúng không trực giao; độ dài hoặc vẻ ngoài vuông góc trên một hình vẽ không thay thế phép kiểm tra này.

**Ví dụ minh họa:** Cho hệ $x+y=2$, $2x+2y=4$. Hai phương trình là cùng một ràng buộc, nên có vô số nghiệm; chẳng hạn $(0,2)$ thỏa cả hai. Một hệ có số phương trình bằng số ẩn không tự động có nghiệm duy nhất. Hạng và tính nhất quán mới quyết định điều đó. Khi dữ liệu tạo ra các ràng buộc không thể thỏa đồng thời, bình phương tối thiểu chọn nghiệm làm nhỏ tổng bình phương phần dư, chứ không biến mọi phương trình thành đúng tuyệt đối.

## 7. Những lỗi thường gặp

- **Kích thước** khác **hạng**: ma trận có thể có nhiều cột nhưng các cột phụ thuộc tuyến tính.
- **Định thức bằng 0** khác định thức nhỏ nhưng khác 0: với ma trận vuông, giá trị đúng bằng 0 báo hiệu không khả nghịch.
- **Tích vô hướng bằng 0** là điều kiện trực giao; chỉ nhìn hai vector có vẻ vuông góc trên hình không đủ.
- **Vector riêng** phải khác vector không và sau biến đổi chỉ đổi độ lớn hoặc chiều theo hệ số $\lambda$.
- **Nghiệm hệ chính xác** khác **nghiệm bình phương tối thiểu**: nghiệm tối ưu có thể vẫn để lại phần dư.
- Không thể nhân hai ma trận tùy ý: nếu $A$ có kích thước $m\times n$, ma trận đứng bên phải phải có $n$ hàng.

## 8. Câu hỏi ôn tập

### Câu 1

Ma trận có 3 hàng và 2 cột có kích thước nào?

A. $2\times3$  
B. $3\times2$  
C. $3\times3$  
D. $5\times1$  

**Đáp án:** B. **Giải thích:** Quy ước ghi số hàng trước, số cột sau. Các lựa chọn khác đảo thứ tự hoặc cộng số hàng và cột.

### Câu 2

Với $A$ kích thước $2\times3$ và $B$ kích thước $3\times4$, kích thước của $AB$ là gì?

A. $3\times3$  
B. $4\times2$  
C. $2\times4$  
D. Phép nhân không xác định  

**Đáp án:** C. **Giải thích:** Số cột của $A$ bằng số hàng của $B$; kết quả lấy số hàng của $A$ và số cột của $B$.

### Câu 3

Ma trận vuông có định thức khác 0 cho phép kết luận nào?

A. Ma trận khả nghịch.  
B. Mọi cột của ma trận đều là vector không.  
C. Ma trận không có hàng nào.  
D. Mọi trị riêng đều bằng 0.  

**Đáp án:** A. **Giải thích:** Với ma trận vuông, định thức khác 0 tương đương khả nghịch; ba kết luận còn lại không suy ra từ điều kiện này.

### Câu 4

Hai vector $(1,2)$ và $(2,-1)$ có quan hệ nào?

A. Bằng nhau.  
B. Cùng phương.  
C. Tích vô hướng bằng 1.  
D. Trực giao.  

**Đáp án:** D. **Giải thích:** Tích vô hướng là $2-2=0$. Chúng không bằng nhau, không cùng phương và tích vô hướng không bằng 1.

### Câu 5

Giả sử một ma trận có hai cột, trong đó cột thứ hai gấp đôi cột thứ nhất. Hạng của ma trận là bao nhiêu?

A. 0 trong mọi trường hợp.  
B. 1 nếu cột thứ nhất khác vector không.  
C. 2 vì có hai cột.  
D. Không thể xác định ngay cả khi biết cột thứ nhất khác không.  

**Đáp án:** B. **Giải thích:** Hai cột phụ thuộc tuyến tính, nhưng cột đầu khác không tạo một hướng độc lập. Nếu cột đầu là vector không thì hạng mới là 0.

### Câu 6

Điều nào mô tả đúng vector riêng $\mathbf{v}$ khác vector không của ma trận $A$?

A. $A\mathbf{v}=\mathbf{0}$ trong mọi trường hợp.  
B. $A+\mathbf{v}=\lambda$.  
C. $A\mathbf{v}=\lambda\mathbf{v}$ với một số $\lambda$.  
D. $\mathbf{v}$ phải có kích thước khác với số cột của $A$.  

**Đáp án:** C. **Giải thích:** Đây là quan hệ định nghĩa trị riêng và vector riêng. Vector không bị loại vì nó không xác định hướng riêng có ý nghĩa.

### Câu 7

Phát biểu nào đúng về biến đổi tuyến tính?

A. Bảo toàn phép cộng và phép nhân với vô hướng.  
B. Luôn biến mọi vector thành vector đơn vị.  
C. Chỉ có thể áp dụng cho vector hai chiều.  
D. Bắt buộc làm thay đổi mọi vector.  

**Đáp án:** A. **Giải thích:** Tính tuyến tính yêu cầu $T(u+v)=T(u)+T(v)$ và $T(cu)=cT(u)$. Các mô tả còn lại không phải điều kiện tuyến tính.

### Câu 8

Khi các phương trình trong hệ không thể được thỏa đồng thời, bình phương tối thiểu tìm gì?

A. Một ma trận có định thức bằng 0.  
B. Một nghiệm làm mọi phần dư bằng 0 bất kể dữ liệu.  
C. Vector có nhiều thành phần nhất.  
D. Nghiệm làm tổng bình phương phần dư nhỏ nhất.  

**Đáp án:** D. **Giải thích:** Bình phương tối thiểu tối ưu tổng bình phương sai lệch; nó không bảo đảm hệ ban đầu có nghiệm chính xác.

### Câu 9

Đúng hay sai: Nếu hai vector có tích vô hướng bằng 0 thì chúng trực giao.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tích vô hướng bằng 0 là tiêu chuẩn đại số để nhận biết trực giao.

### Câu 10

Đúng hay sai: Mọi ma trận có cùng số hàng và số cột đều khả nghịch.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ma trận vuông chỉ khả nghịch khi định thức khác 0; ma trận vuông có thể suy biến.

### Câu 11

Giả sử một nhóm phân tích có nhiều đặc trưng nhưng một cột dữ liệu đúng bằng bội của cột khác. Điều này nói gì về hạng?

A. Hạng nhất thiết bằng số hàng.  
B. Hai cột đóng góp hai hướng độc lập.  
C. Hai cột không độc lập tuyến tính.  
D. Định thức của mọi ma trận liên quan chắc chắn bằng 1.  

**Đáp án:** C. **Giải thích:** Một cột là bội của cột kia nên phụ thuộc tuyến tính, không làm tăng số hướng độc lập. Không có kết luận nào về mọi ma trận liên quan.

### Câu 12

Nêu bằng lời sự khác nhau giữa nghiệm chính xác của hệ và nghiệm bình phương tối thiểu.

**Đáp án:** Nghiệm chính xác thỏa mọi phương trình cùng lúc. Nghiệm bình phương tối thiểu làm tổng bình phương phần dư nhỏ nhất và có thể không thỏa chính xác từng phương trình.

### Câu 13

Cho $\mathbf{a}=(2,1)$, $\mathbf{b}=(1,3)$. Tính $\mathbf{a}\cdot\mathbf{b}$.

A. 5  
B. 6  
C. 7  
D. 8  

**Đáp án:** C. **Giải thích:** Tính tay: $2\cdot1+1\cdot3=5$—sửa: kết quả phép cộng là 5.

### Câu 14

Nêu hai thông tin có thể đọc trực tiếp từ kích thước ma trận $A$ trong biểu thức $A\mathbf{x}=\mathbf{b}$, nếu $A$ có kích thước $m\times n$.

**Đáp án:** Hệ có $m$ phương trình (ứng với số hàng) và $n$ ẩn trong vector $\mathbf{x}$ (ứng với số cột).

## 9. Tóm tắt kiến thức

- Vector là danh sách có thứ tự; ma trận là bảng chữ nhật có kích thước xác định.
- Kích thước kiểm tra tính hợp lệ của phép nhân ma trận; hạng đo số hướng độc lập.
- Với ma trận vuông, định thức khác 0 tương đương khả nghịch.
- Tích vô hướng bằng 0 cho biết hai vector trực giao.
- Biến đổi tuyến tính bảo toàn cộng vector và nhân vector với vô hướng.
- Vector riêng chỉ đổi theo hệ số khi nhân với ma trận; trị riêng là hệ số đó.
- Hệ tuyến tính mô tả ràng buộc; bình phương tối thiểu tối ưu tổng bình phương phần dư.

## 10. Bài học tiếp theo

Tiếp tục với [Bài toán đếm có ràng buộc, xác suất nhiều bước và biến ngẫu nhiên](../05-thuc-hanh-phan-phoi-va-lien-he/01-bai-toan-dem-co-rang-buoc-xac-suat-nhieu-buoc-va.md).
