---
id: "toan-hoc-may--05"
title: "Ôn tập: Đại số tuyến tính"
description: "Hệ thống hóa các khái niệm đại số tuyến tính và vận dụng chúng để phân tích hệ phương trình, không gian véc-tơ và ánh xạ tuyến tính."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "he-phuong-trinh", "khong-gian-vec-to", "anh-xa-tuyen-tinh"]
objectives:
  - "Giải thích mối liên hệ giữa hệ phương trình, ma trận và phép khử Gauss."
  - "Phân biệt không gian con, độc lập tuyến tính, cơ sở và hạng."
  - "Vận dụng hạng và không gian nghiệm để mô tả nghiệm của hệ tuyến tính."
  - "Nhận diện ảnh, hạt nhân và tính tuyến tính của một ánh xạ."
prerequisites:
  - "Độc lập tuyến tính, cơ sở, hạng và ánh xạ tuyến tính"
assessment: true
---

# Ôn tập: Đại số tuyến tính

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối véc-tơ, ma trận, hệ phương trình và ánh xạ tuyến tính thành một bức tranh thống nhất. Nắm được các mối liên hệ ấy giúp ta biểu diễn dữ liệu và biết khi nào một mô hình tuyến tính có nghiệm, có dư thừa hay làm mất thông tin.

## 1. Tổng quan

Module bắt đầu từ véc-tơ và hệ phương trình, rồi dùng ma trận để viết gọn phép tính và phép khử Gauss để tìm nghiệm. Tiếp đó, ta mở rộng ý tưởng véc-tơ thành không gian véc-tơ, xét các tập con đóng dưới phép cộng và nhân vô hướng, rồi đo mức dư thừa của các véc-tơ bằng độc lập tuyến tính, cơ sở và hạng. Cuối module, ánh xạ tuyến tính cho ta cách mô tả phép biến đổi giữa các không gian bằng ma trận.

Các ý này liên kết chặt chẽ. Hệ $Ax=b$ hỏi liệu $b$ có thể tạo thành từ các cột của $A$ hay không. Nếu có nhiều cách biểu diễn, hiệu giữa hai nghiệm nằm trong hạt nhân của $A$. Hạng cho biết có bao nhiêu hướng độc lập mà ma trận tạo ra; cơ sở là một bộ véc-tơ độc lập vừa đủ để biểu diễn mọi véc-tơ trong không gian đang xét.

Bài ôn này giúp bạn tự kiểm tra cả định nghĩa lẫn khả năng tính toán. Hãy thử trả lời trước khi xem đáp án, và chú ý giải thích vì sao các phương án còn lại không phù hợp.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao phép khử Gauss giữ nguyên tập nghiệm của hệ.
- [ ] Phân loại một tập véc-tơ là không gian con, độc lập hay phụ thuộc tuyến tính.
- [ ] Dùng cột trụ, hạng và biến tự do để suy ra tính chất nghiệm.
- [ ] Mô tả ảnh, hạt nhân và cách biểu diễn một ánh xạ tuyến tính bằng ma trận.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Véc-tơ, hệ phương trình và phép khử Gauss](./01-vec-to-he-phuong-trinh-va-phep-khu-gauss.md) để đọc hệ dưới dạng $Ax=b$ và biến đổi hàng. Bài [Ma trận, phép toán, nghịch đảo và nghiệm của hệ tuyến tính](./02-ma-tran-phep-toan-nghich-dao-va-nghiem-cua-he-tuyen.md) nhắc lại kích thước ma trận, phép nhân và nghịch đảo. Bạn cũng có thể xem [Không gian véc-tơ, không gian con và tổ hợp tuyến tính](./03-khong-gian-vec-to-khong-gian-con-va-to-hop-tuyen.md).

Bài ngay trước là [Độc lập tuyến tính, cơ sở, hạng và ánh xạ tuyến tính](./04-doc-lap-tuyen-tinh-co-so-hang-va-anh-xa-tuyen-tinh.md). Các khái niệm trong bài đó là trọng tâm của phần ôn tập.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Véc-tơ và hệ phương trình"] --> B["Ma trận và phép khử Gauss"]
B --> C["Không gian véc-tơ và không gian con"]
C --> D["Tổ hợp tuyến tính"]
D --> E["Độc lập tuyến tính"]
E --> F["Cơ sở và số chiều"]
E --> G["Hạng và không gian nghiệm"]
F --> H["Ánh xạ tuyến tính"]
G --> H
```

Một hệ phương trình được gom thành $Ax=b$, trong đó $Ax$ là tổ hợp tuyến tính của các cột ma trận. Phép khử Gauss đưa hệ về dạng dễ đọc mà không đổi nghiệm. Các cột trụ nhận diện những véc-tơ độc lập; cột không trụ thể hiện sự dư thừa. Cơ sở là bộ sinh độc lập, còn số chiều đếm số véc-tơ trong một cơ sở. Ánh xạ tuyến tính bảo toàn phép cộng và nhân vô hướng, nên có thể biểu diễn bằng ma trận sau khi chọn cơ sở.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **linear system** (hệ phương trình tuyến tính) | Tập các phương trình tuyến tính cùng chia sẻ một bộ ẩn; nghiệm phải thỏa mãn tất cả phương trình. | $x_1+x_2=3$ và $x_1-x_2=1$. |
| **matrix** (ma trận) | Bảng chữ nhật gồm các phần tử, có số hàng và số cột xác định. | $A\in\mathbb{R}^{2\times 3}$ có hai hàng, ba cột. |
| **Gaussian elimination** (phép khử Gauss) | Các phép biến đổi sơ cấp trên hàng được dùng để đưa hệ về dạng bậc thang, giữ nguyên tập nghiệm. | Đổi hai hàng hoặc cộng bội một hàng vào hàng khác. |
| **vector space** (không gian véc-tơ) | Tập có phép cộng véc-tơ và nhân vô hướng thỏa các quy tắc không gian véc-tơ; kết quả vẫn thuộc tập. | $\mathbb{R}^n$ với phép toán theo từng thành phần. |
| **subspace** (không gian con) | Tập con không rỗng chứa véc-tơ không và đóng dưới phép cộng, nhân vô hướng. | Tập nghiệm của $Ax=0$. |
| **linear combination** (tổ hợp tuyến tính) | Tổng hữu hạn các véc-tơ nhân với các vô hướng. | $2u-3v$. |
| **linear independence** (độc lập tuyến tính) | Một bộ véc-tơ độc lập nếu tổ hợp bằng véc-tơ không chỉ xảy ra khi mọi hệ số đều bằng không. | Hai véc-tơ khác không không cùng phương trong mặt phẳng. |
| **span** (không gian sinh) | Tập mọi tổ hợp tuyến tính của một bộ véc-tơ. | $\operatorname{span}(u,v)$ gồm mọi $au+bv$. |
| **basis** (cơ sở) | Bộ véc-tơ vừa độc lập tuyến tính vừa sinh toàn bộ không gian đang xét. | Cơ sở chuẩn của $\mathbb{R}^2$ là $(1,0)$ và $(0,1)$. |
| **dimension** (số chiều) | Số véc-tơ trong một cơ sở của không gian hữu hạn chiều. | Một đường thẳng qua gốc có số chiều một. |
| **rank** (hạng) | Số cột độc lập tuyến tính của ma trận; bằng số hàng độc lập và số cột trụ. | Ma trận có hai cột trụ thì hạng là hai. |
| **linear mapping** (ánh xạ tuyến tính) | Ánh xạ bảo toàn tổ hợp tuyến tính: $\Phi(\lambda x+\psi y)=\lambda\Phi(x)+\psi\Phi(y)$. | $x\mapsto Ax$. |
| **image/range** (ảnh/miền giá trị) | Tập các đầu ra mà ánh xạ có thể tạo ra; với $x\mapsto Ax$, đó là không gian sinh bởi các cột của $A$. | Mọi véc-tơ dạng $Ax$. |
| **kernel/null space** (hạt nhân/không gian không) | Tập đầu vào được ánh xạ tới véc-tơ không; với $x\mapsto Ax$, là nghiệm của $Ax=0$. | Những $x$ thỏa $Ax=0$. |
| **affine subspace** (không gian affine) | Tịnh tiến của một không gian con, có dạng $x_0+U$; nói chung không chứa gốc. | Một đường thẳng không đi qua gốc. |

## 6. Ví dụ minh họa

### Câu 5

Giả sử hai cột của ma trận hệ là $c_1=(1,0)^\top$ và $c_2=(2,0)^\top$. Hệ số nào mô tả quan hệ giữa hai cột, và điều đó cho biết gì về tính độc lập?

A. $c_2=2c_1$; hai cột phụ thuộc tuyến tính.  
B. $c_1=2c_2$; hai cột độc lập tuyến tính.  
C. $c_1+c_2=0$; hai cột tạo thành cơ sở của $\mathbb{R}^2$.  
D. Không có quan hệ; hai cột độc lập vì chúng khác nhau.  

**Đáp án:** A. **Giải thích:** $2(1,0)^\top=(2,0)^\top$, nên một cột là bội của cột kia và có tổ hợp không tầm thường bằng không. B đảo sai hệ số; C sai vì tổng là $(3,0)^\top$ và hai cột không sinh $\mathbb{R}^2$; D nhầm “khác nhau” với “độc lập”.

### Câu 8

Giả sử một ma trận có $n$ cột và hạng $r$. Số chiều của không gian nghiệm $Ax=0$ bằng biểu thức nào?

A. $r$ vì mỗi cột trụ tạo một nghiệm tự do.  
B. $n+r$ vì cần tính cả cột trụ lẫn cột không trụ.  
C. $n-r$ vì mỗi cột không trụ tương ứng một biến tự do.  
D. $n$ trong mọi trường hợp vì có $n$ ẩn.  

**Đáp án:** C. **Giải thích:** Định lý hạng-không gian-kernel cho $\dim(\ker A)+\operatorname{rank}(A)=n$. Do đó số chiều kernel là $n-r$. A nhầm cột trụ với biến tự do; B cộng thay vì lấy phần còn lại; D bỏ qua các ràng buộc độc lập.

### Câu 12

Giả sử $\Phi:\mathbb{R}^2\to\mathbb{R}^2$ được cho bởi $\Phi(x_1,x_2)=(x_1+x_2,0)$. Hãy nêu một cơ sở của ảnh và một cơ sở của hạt nhân.

**Đáp án:** Ảnh là $\operatorname{span}((1,0))$, nên một cơ sở là $\{(1,0)\}$. Hạt nhân gồm các $(x_1,x_2)$ thỏa $x_1+x_2=0$, nên một cơ sở là $\{(1,-1)\}$. **Giải thích:** Đầu ra luôn nằm trên trục thứ nhất; đầu vào có tổng hai thành phần bằng không được ánh xạ về véc-tơ không.

## 7. Những lỗi thường gặp

- **Nghiệm riêng và nghiệm tổng quát:** Một nghiệm riêng chỉ là một điểm thỏa $Ax=b$. Muốn mô tả mọi nghiệm, cộng vào nghiệm riêng tất cả nghiệm của hệ thuần nhất $Ax=0$. Khi hệ có nghiệm, tập nghiệm có dạng một không gian affine.
- **Dạng bậc thang và dạng bậc thang rút gọn:** Dạng bậc thang yêu cầu các phần tử đầu tiên khác không dịch sang phải qua từng hàng khác không, còn hàng không nằm dưới cùng. Dạng rút gọn còn yêu cầu mỗi phần tử trụ bằng $1$ và là phần tử khác không duy nhất trong cột trụ.
- **Độc lập và sinh:** Độc lập nói rằng không véc-tơ nào thừa; sinh nói rằng có thể tạo ra mọi véc-tơ cần xét. Một bộ có thể độc lập nhưng chưa sinh không gian, hoặc sinh nhưng phụ thuộc. Cơ sở cần cả hai.
- **Không gian con và không gian affine:** Không gian con phải chứa véc-tơ không. Tập nghiệm $Ax=b$ với $b\ne0$ nếu không rỗng thường là không gian affine, không phải không gian con.
- **Hạng và số chiều miền:** Hạng là số chiều ảnh hoặc số cột trụ; số chiều kernel cộng với hạng bằng số chiều miền. Đừng nhầm hạng với số cột của ma trận.
- **Ánh xạ tuyến tính và phép tịnh tiến:** Ánh xạ tuyến tính gửi véc-tơ không về véc-tơ không. Phép cộng thêm một véc-tơ cố định tạo ánh xạ affine, thường không còn tuyến tính.
- **Nhân ma trận và nhân từng phần tử:** Tích ma trận dùng tổng tích giữa hàng và cột, đồng thời phải khớp kích thước trong. Nhân từng phần tử là phép khác, thường gọi là tích Hadamard.

## 8. Câu hỏi ôn tập

### Câu 1

Trong một hệ $Ax=b$, phát biểu nào mô tả đúng tích $Ax$ theo các cột của $A$?

A. Tích của từng phần tử tương ứng giữa $A$ và $x$.  
B. Tổ hợp tuyến tính các cột của $A$ với hệ số là các thành phần của $x$.  
C. Tổng các hàng của $A$ sau khi chia cho $b$.  
D. Ma trận nghịch đảo của $A$ nhân với véc-tơ $b$.  

**Đáp án:** B. **Giải thích:** Nếu các cột là $a_i$ thì $Ax=\sum_i x_i a_i$. A là phép nhân từng phần tử; C không định nghĩa tích ma trận; D chỉ là cách tìm nghiệm trong trường hợp vuông và khả nghịch.

### Câu 2

Một ma trận $A$ có kích thước $2\times3$. Ma trận nào sau đây có thể nhân bên phải với $A$ để tích được xác định?

A. Ma trận $2\times4$.  
B. Ma trận $3\times1$.  
C. Ma trận $1\times3$.  
D. Ma trận $4\times2$.  

**Đáp án:** B. **Giải thích:** Số cột của $A$ phải bằng số hàng của ma trận bên phải; kết quả khi đó có kích thước $2\times1$. Các lựa chọn khác có số hàng lần lượt không bằng ba.

### Câu 3

Đúng hay sai: Đổi chỗ hai phương trình của một hệ tuyến tính không làm thay đổi tập nghiệm của hệ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hai phương trình vẫn cùng phải được thỏa mãn; chỉ thứ tự hàng thay đổi.

### Câu 4

Điều kiện nào đủ để một tập con $U$ của không gian véc-tơ là không gian con?

A. $U$ có ít nhất hai véc-tơ khác nhau.  
B. $U$ chứa véc-tơ không và đóng dưới cộng, nhân vô hướng.  
C. $U$ chỉ chứa các véc-tơ có độ dài bằng một.  
D. $U$ có thể biểu diễn bằng một phương trình bất kỳ.  

**Đáp án:** B. **Giải thích:** Với các phép toán kế thừa từ không gian mẹ, cần kiểm tra không rỗng, chứa véc-tơ không và đóng dưới hai phép toán. Những điều kiện còn lại không đảm bảo tính đóng.

### Câu 5

Giả sử hai cột của một ma trận là $c_1=(1,0)^\top$ và $c_2=(2,0)^\top$. Kết luận nào đúng?

A. Hai cột độc lập vì chúng không bằng nhau.  
B. Hai cột sinh toàn bộ $\mathbb{R}^2$.  
C. Hai cột phụ thuộc vì $c_2=2c_1$.  
D. Hạng của ma trận bằng hai vì có hai cột.  

**Đáp án:** C. **Giải thích:** Một cột là bội của cột kia nên tồn tại tổ hợp không tầm thường bằng không. Chúng chỉ sinh một đường qua gốc; số cột không tự quyết định hạng.

### Câu 6

Một ma trận đang ở dạng bậc thang có hai cột trụ trong số năm cột. Phát biểu nào đúng về các cột?

A. Cả năm cột độc lập tuyến tính.  
B. Hai cột trụ độc lập; các cột không trụ phụ thuộc vào các cột trụ bên trái.  
C. Có năm biến cơ bản và hai biến tự do.  
D. Ma trận chắc chắn khả nghịch.  

**Đáp án:** B. **Giải thích:** Cột trụ đánh dấu véc-tơ độc lập theo thứ tự cột. Ba cột còn lại là cột không trụ; ma trận không vuông nên không thể khả nghịch.

### Câu 7

Đúng hay sai: Hai cơ sở bất kỳ của cùng một không gian véc-tơ hữu hạn chiều có cùng số véc-tơ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Số phần tử của một cơ sở được gọi là số chiều và không phụ thuộc vào lựa chọn cơ sở.

### Câu 8

Một ma trận có năm cột và hạng hai. Số chiều không gian nghiệm của hệ thuần nhất tương ứng là bao nhiêu?

A. Hai.  
B. Ba.  
C. Năm.  
D. Bảy.  

**Đáp án:** B. **Giải thích:** Định lý hạng-không gian-kernel cho số chiều kernel bằng số cột trừ hạng, tức $5-2=3$. Hạng là hai; số ẩn là năm.

### Câu 9

Một ánh xạ tuyến tính $\Phi:V\to W$ có hạt nhân chỉ gồm véc-tơ không. Tính chất nào suy ra được?

A. $\Phi$ là đơn ánh.  
B. $\Phi$ là toàn ánh trong mọi trường hợp.  
C. $\Phi$ luôn là ánh xạ đồng nhất.  
D. $V$ và $W$ chắc chắn có cùng số chiều.  

**Đáp án:** A. **Giải thích:** Ánh xạ tuyến tính đơn ánh khi và chỉ khi kernel chỉ có véc-tơ không. Điều này không tự đảm bảo toàn ánh nếu không có thêm điều kiện về không gian đích và số chiều.

### Câu 10

Đúng hay sai: Tập nghiệm không rỗng của hệ $Ax=b$ với $b\ne0$ nhất thiết là không gian con.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tập nghiệm của hệ không thuần nhất thường là một không gian affine. Nó không chứa véc-tơ không nếu $b\ne0$, vì $A0=0$.

### Câu 11

Một phép biến đổi được biểu diễn bởi $y=Ax$. Điều gì thay đổi khi ta đổi cơ sở ở cả miền và đối miền?

A. Ánh xạ hình học bắt buộc đổi, nên không còn là cùng phép biến đổi.  
B. Kích thước của mọi véc-tơ tự động tăng lên.  
C. Ma trận biểu diễn đổi theo các ma trận chuyển cơ sở, dù ánh xạ được mô tả vẫn là ánh xạ đó.  
D. Hạng của ma trận luôn trở thành không.  

**Đáp án:** C. **Giải thích:** Tọa độ phụ thuộc cơ sở, nên ma trận biểu diễn có thể đổi. Đổi cách ghi tọa độ không tự đổi ánh xạ ban đầu.

### Câu 12

Giả sử một ánh xạ tuyến tính từ $\mathbb{R}^2$ tới $\mathbb{R}^2$ gửi $(x_1,x_2)$ thành $(x_1+x_2,0)$. Hãy nêu cơ sở của ảnh và hạt nhân.

**Đáp án:** Một cơ sở của ảnh là $\{(1,0)\}$; một cơ sở của hạt nhân là $\{(1,-1)\}$. **Giải thích:** Đầu ra luôn là bội của $(1,0)$; điều kiện đầu ra bằng không là $x_1+x_2=0$.

### Câu 13

Đúng hay sai: Nếu $A$ là ma trận vuông và có hạng bằng kích thước của nó thì $A$ khả nghịch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với ma trận vuông cấp $n$, hạng $n$ nghĩa là các cột độc lập và tạo cơ sở của $\mathbb{R}^n$, tương đương khả nghịch.

### Câu 14

Giả sử một tập dữ liệu được biểu diễn bằng các cột của ma trận. Một cột có thể viết thành tổ hợp tuyến tính của các cột khác. Diễn giải nào hợp lý nhất?

A. Tập cột có quan hệ phụ thuộc, nên có thể có hướng dư thừa trong biểu diễn.  
B. Mọi cột đều bằng véc-tơ không.  
C. Ma trận nhất thiết không có nghiệm cho mọi $b$.  
D. Ma trận phải là ma trận vuông và đối xứng.  

**Đáp án:** A. **Giải thích:** Quan hệ tổ hợp tuyến tính không tầm thường làm các cột phụ thuộc và giảm số hướng độc lập. Điều đó không xác định tính chất các phương án còn lại.

## 9. Tóm tắt kiến thức

- Hệ tuyến tính viết gọn thành $Ax=b$; tích $Ax$ là tổ hợp tuyến tính các cột của $A$.
- Phép khử Gauss dùng biến đổi sơ cấp để đưa hệ về dạng bậc thang mà giữ nguyên nghiệm.
- Không gian con chứa véc-tơ không và đóng dưới cộng véc-tơ, nhân vô hướng.
- Cơ sở vừa độc lập tuyến tính vừa sinh không gian; số véc-tơ trong cơ sở là số chiều.
- Hạng là số cột trụ; với $n$ cột, số chiều kernel bằng $n-\operatorname{rank}(A)$.
- Ánh xạ tuyến tính bảo toàn tổ hợp tuyến tính; ảnh là đầu ra đạt được, kernel là đầu vào bị gửi về không.
- Hệ thuần nhất có tập nghiệm là không gian con; hệ không thuần nhất có tập nghiệm là không gian affine nếu có nghiệm.

## 10. Bài học tiếp theo

Tiếp tục với [Chuẩn và cách đo độ lớn của véc-tơ](../02-hinh-hoc-giai-tich/01-chuan-va-cach-do-do-lon-cua-vec-to.md). Ở đó, véc-tơ được gắn với khái niệm độ lớn, làm nền cho khoảng cách và các phép đo hình học dùng trong học máy.
