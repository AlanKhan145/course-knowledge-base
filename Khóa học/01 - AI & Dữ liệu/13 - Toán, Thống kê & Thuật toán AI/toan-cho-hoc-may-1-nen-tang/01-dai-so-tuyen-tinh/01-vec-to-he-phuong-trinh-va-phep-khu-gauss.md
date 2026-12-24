---
id: "toan-hoc-may--01"
title: "Véc-tơ, hệ phương trình và phép khử Gauss"
description: "Biểu diễn véc-tơ và hệ tuyến tính, phân loại nghiệm, rồi giải hệ bằng phép khử Gauss có kiểm tra."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "vec-to", "he-phuong-trinh", "khu-gauss"]
objectives:
  - "Giải thích véc-tơ qua các phép cộng và nhân với số, đồng thời nêu được ví dụ trong dữ liệu."
  - "Biểu diễn hệ phương trình tuyến tính dưới dạng Ax=b và diễn giải nghiệm là giao của các ràng buộc."
  - "Phân biệt hệ vô nghiệm, có nghiệm duy nhất và có vô số nghiệm."
  - "Vận dụng phép khử Gauss để giải hệ nhỏ và kiểm tra nghiệm bằng thế ngược."
prerequisites:
  - "Khuyến nghị biết Đại số phổ thông, hàm số và đạo hàm một biến ở mức cơ bản; biết đọc biểu thức và thao tác số học."
assessment: true
---

# Véc-tơ, hệ phương trình và phép khử Gauss
> [!SUMMARY] Tóm tắt nhanh
> Bài này cho ta cách mô tả các đại lượng nhiều thành phần bằng véc-tơ, rồi biến các ràng buộc tuyến tính thành một hệ có thể giải có quy trình. Đây là nền để đọc dữ liệu và thuật toán học máy dưới dạng đại số.

## 1. Tổng quan
Nhiều bài toán bắt đầu với các đại lượng cần tìm và các ràng buộc chúng phải thỏa mãn. Chẳng hạn, lượng sản xuất của từng mặt hàng phải dùng đúng lượng tài nguyên khả dụng. Đại số tuyến tính biểu diễn các đại lượng ấy bằng véc-tơ và gói nhiều phương trình vào một hệ. Khử Gauss cung cấp cách biến đổi hệ mà không đổi tập nghiệm. Các bài sau sẽ mở rộng cách viết này thành phép toán ma trận và những cấu trúc véc-tơ tổng quát hơn.

## 2. Mục tiêu học tập
- [ ] Giải thích véc-tơ qua các phép cộng và nhân với số, đồng thời nêu được ví dụ trong dữ liệu.
- [ ] Biểu diễn hệ phương trình tuyến tính dưới dạng $Ax=b$ và diễn giải nghiệm là giao của các ràng buộc.
- [ ] Phân biệt hệ vô nghiệm, có nghiệm duy nhất và có vô số nghiệm.
- [ ] Vận dụng phép khử Gauss để giải hệ nhỏ và kiểm tra nghiệm bằng thế ngược.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết Đại số phổ thông, hàm số và đạo hàm một biến ở mức cơ bản; biết đọc biểu thức và thao tác số học. Bài vẫn giải thích ký hiệu để bạn có thể học độc lập.

Hai điều cần nhớ: một phương trình là một ràng buộc cần đúng; khi biến đổi phương trình, phải bảo toàn các nghiệm của hệ. Với phương trình tuyến tính, các ẩn chỉ xuất hiện ở bậc nhất, không nhân với nhau và không nằm trong hàm phi tuyến.

## 4. Thử đoán trước
1. Hai đường thẳng song song khác nhau có nghiệm chung không?
2. Nếu một phương trình trong hệ là bản sao tổ hợp của các phương trình khác, nó có thể tạo thêm nghiệm mới không?
3. Một véc-tơ có nhất thiết phải là mũi tên vẽ trên mặt phẳng không?

## 5. Kiến thức cốt lõi

### 5.1. Véc-tơ là đối tượng có phép cộng và phép co giãn
**Véc-tơ** (vector) là đối tượng có thể cộng với véc-tơ cùng loại và nhân với một **vô hướng** (scalar), thường là số thực, để được một đối tượng cùng loại. Véc-tơ hình học quen thuộc là mũi tên có hướng và độ lớn. Nhưng véc-tơ không chỉ là mũi tên: đa thức có thể cộng với đa thức, nhân với số; tín hiệu âm thanh rời rạc là dãy số, cũng cộng và co giãn được.

Trong khóa này ta chủ yếu dùng $\mathbb{R}^n$, tập các bộ gồm $n$ số thực. Ví dụ $a=(1,2,3)\in\mathbb{R}^3$. Cộng véc-tơ theo từng thành phần: $(1,2)+(3,4)=(4,6)$; nhân $-2(1,2)=(-2,-4)$. Trên máy tính, chúng thường được lưu như mảng số. Cần kiểm tra thư viện đang thực hiện phép toán véc-tơ hay phép toán từng phần tử, vì cú pháp giống nhau có thể mang nghĩa khác.

Ý tưởng **đóng** (closure) hỏi rằng sau khi cộng và nhân vô hướng các đối tượng đã có, ta vẫn ở trong tập nào. Tập đóng thích hợp cùng các quy tắc phép toán tạo nên không gian véc-tơ; khái niệm này sẽ được phát triển trong Không gian véc-tơ, không gian con và tổ hợp tuyến tính. Trong không gian hữu hạn chiều, nhiều loại véc-tơ có thể biểu diễn tương ứng bằng các bộ số thực.

### 5.2. Hệ tuyến tính diễn tả nhiều ràng buộc
Một **hệ phương trình tuyến tính** (system of linear equations) gồm các phương trình tuyến tính cùng dùng chung các ẩn. Viết tổng quát:
$$
a_{i1}x_1+\cdots+a_{in}x_n=b_i,\quad i=1,\ldots,m.
$$
Các hệ số $a_{ij}$ và vế phải $b_i$ đã biết; $x_j$ là ẩn. Một bộ $(x_1,\ldots,x_n)$ là **nghiệm** (solution) nếu thay vào mọi phương trình đều đúng.

Giả sử một xưởng làm hai loại sản phẩm, cần dùng hai loại tài nguyên. Nếu lượng sản phẩm là $x_1,x_2$, hai ràng buộc có dạng $2x_1+x_2=8$ và $x_1+3x_2=9$. Các hệ số cho biết mỗi đơn vị sản phẩm dùng bao nhiêu tài nguyên. Đây là mô hình đơn giản của kế hoạch sản xuất; nếu còn tài nguyên thừa hoặc có mục tiêu tối ưu riêng, mô hình cần mở rộng.

### 5.3. Ba khả năng của tập nghiệm
Với hệ số thực, hệ tuyến tính có thể vô nghiệm, có đúng một nghiệm hoặc có vô số nghiệm. Trong hai ẩn, mỗi phương trình là một đường thẳng. Nghiệm chung là giao của các đường: song song khác nhau thì rỗng, cắt nhau thì một điểm, trùng nhau thì cả đường. Trong ba ẩn, mỗi phương trình thường biểu diễn mặt phẳng; giao chung có thể rỗng, là điểm, đường thẳng hoặc mặt phẳng (cũng có thể có cấu trúc lớn hơn khi ràng buộc suy biến).

Ví dụ, $x+y=2$ và $x+y=5$ không thể đồng thời đúng. Ngược lại, $x+y=2$ và $2x+2y=4$ mô tả cùng ràng buộc, nên có vô số nghiệm.

### 5.4. Viết gọn thành $Ax=b$
Thu thập hệ số vào **ma trận** (matrix) $A$, ẩn vào véc-tơ $x$, và vế phải vào véc-tơ $b$. Khi đó hệ trở thành $Ax=b$. Với $m$ phương trình và $n$ ẩn, $A$ có $m$ hàng, $n$ cột; $x$ có $n$ thành phần; $b$ có $m$ thành phần. Tích $Ax$ là tổ hợp tuyến tính các cột của $A$, mỗi cột được nhân với ẩn tương ứng rồi cộng lại.

| Cách nhìn | Ý nghĩa | Câu hỏi hữu ích |
|---|---|---|
| Từng phương trình | Mỗi hàng là một ràng buộc | Bộ ẩn có thỏa mọi hàng không? |
| Từng cột của $A$ | Cột là đóng góp của một ẩn | Có thể ghép các cột để tạo $b$ không? |
| Hình học | Giao các đường hoặc mặt phẳng | Tập giao rỗng, một điểm hay nhiều điểm? |

### 5.5. Phép khử Gauss giữ nguyên nghiệm
**Phép khử Gauss** (Gaussian elimination) dùng ba phép biến đổi hàng cơ bản: đổi chỗ hai hàng; nhân một hàng với số khác không; cộng vào một hàng bội của hàng khác. Mỗi phép đều đảo ngược được, nên tập nghiệm không đổi. Ta thường ghi hệ số và vế phải trong ma trận mở rộng $[A\mid b]$, khử các hệ số dưới phần tử dẫn đầu để tạo dạng bậc thang, rồi thế ngược.

Kết quả có hàng dạng $[0\ \cdots\ 0\mid c]$ với $c\ne0$ thì hệ vô nghiệm. Nếu không mâu thuẫn và mỗi ẩn được xác định thì nghiệm duy nhất. Nếu có ẩn tự do thì thường có vô số nghiệm, biểu diễn bằng tham số.

## 6. Giải thích chi tiết
Khử Gauss không phải mẹo đoán nghiệm. Ta thay hệ bằng hệ tương đương qua các phép hàng có thể đảo ngược. Khi một hàng cho biết một ẩn theo các ẩn còn lại, ta thế dần ngược lên. Hàng toàn số 0 chỉ là ràng buộc dư thừa; hàng toàn hệ số 0 nhưng vế phải khác 0 lại đòi $0=c$, nên mâu thuẫn.

> [!TIP] Mẹo tính
> Viết rõ phép biến đổi hàng bên cạnh ma trận. Chọn hàng có hệ số dẫn đầu dễ tính, và kiểm tra nghiệm cuối bằng cách thế vào hệ ban đầu.

> [!WARNING] Cẩn thận
> Chỉ cộng bội hàng khác là phép biến đổi luôn tương đương. Nhân hàng với 0 làm mất thông tin; chia cho hệ số 0 là không hợp lệ.

Một phương trình dư thừa không làm thay đổi tập nghiệm. Nếu phương trình thứ ba chính là tổng của hai phương trình đầu, nó không thêm ràng buộc độc lập. Khi hệ có vô số nghiệm, hãy nêu rõ biến tự do và miền giá trị của nó; một nghiệm cụ thể chưa mô tả hết tập nghiệm.

Máy tính thực hiện khử số học, nhưng dữ liệu thực có thể gần phụ thuộc tuyến tính và làm tròn tạo sai khác. Bài này dùng số nhỏ và phép tính chính xác; xử lý ổn định số sẽ cần kiến thức sâu hơn. Hệ không có nghiệm chính xác cũng không có nghĩa bài toán dữ liệu vô dụng: hồi quy tuyến tính sẽ xét nghiệm gần đúng theo tiêu chí sai số.

## 7. Ví dụ minh họa
Giả sử một quầy bán hai loại hộp. Số hộp loại thứ nhất là $x$, loại thứ hai là $y$. Hai điều kiện kiểm kê cho hệ $x+y=5$ và $2x-y=1$. Ta giải từng bước:

1. Ghi ma trận mở rộng $\left[\begin{smallmatrix}1&1&\mid&5\\2&-1&\mid&1\end{smallmatrix}\right]$.
2. Thực hiện $R_2\leftarrow R_2-2R_1$, được $\left[\begin{smallmatrix}1&1&\mid&5\\0&-3&\mid&-9\end{smallmatrix}\right]$. Phép này khử $x$ ở hàng hai mà không đổi nghiệm.
3. Hàng hai cho $-3y=-9$, nên $y=3$. Thế vào hàng đầu: $x+3=5$, vậy $x=2$.
4. Kiểm tra: $2+3=5$ và $2(2)-3=1$. Nghiệm $(2,3)$ thỏa cả hai ràng buộc.

Nếu một hàng sau khử có dạng $[0\ 0\mid 4]$, ta kết luận vô nghiệm. Nếu hàng cuối là $[0\ 0\mid 0]$ và còn ẩn chưa có hàng dẫn đầu, ít nhất một ẩn tự do; cần viết nghiệm theo tham số.

## 8. Thực hành
Tự giải hệ $x+y=7$, $2x-y=2$ bằng khử Gauss. Ghi ma trận mở rộng, nêu phép biến đổi hàng, tìm nghiệm rồi thế kiểm tra.

- [ ] Tôi đã ghi đúng hệ số và vế phải.
- [ ] Tôi đã khử một ẩn bằng phép hàng hợp lệ.
- [ ] Tôi đã thế nghiệm vào cả hai phương trình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ma trận mở rộng là $\left[\begin{smallmatrix}1&1&\mid&7\\2&-1&\mid&2\end{smallmatrix}\right]$. Thực hiện $R_2\leftarrow R_2-2R_1$ được hàng hai $[0\ -3\mid -12]$, nên $y=4$. Hàng đầu cho $x=3$. Kiểm tra: $3+4=7$ và $2(3)-4=2$.

</details>

## 9. Những lỗi thường gặp
- **Nhầm véc-tơ với mũi tên** — mũi tên là một ví dụ; bộ số, đa thức hay tín hiệu cũng có thể là véc-tơ nếu phép cộng và nhân vô hướng được xác định.
- **Nhầm phương trình dư thừa với phương trình mới** — tổ hợp của các hàng đã có không làm tập nghiệm nhỏ hơn.
- **Nhầm hàng toàn 0 với mâu thuẫn** — $0=0$ là dư thừa, còn $0=c$ với $c\ne0$ là vô nghiệm.
- **Nhầm một nghiệm với toàn bộ nghiệm** — khi có biến tự do, phải mô tả cả họ nghiệm bằng tham số.

## 10. Giải thích bằng lời của bạn
1. Vì sao đa thức có thể được xem là véc-tơ?
2. Hãy giải thích ý nghĩa của $Ax=b$ bằng lời, không chỉ đọc ký hiệu.
3. Trong hai ẩn, ba tình huống hình học nào tương ứng với số nghiệm của hệ?
4. Vì sao mỗi phép biến đổi hàng dùng trong khử Gauss bảo toàn tập nghiệm?

## 11. Câu hỏi ôn tập

### Câu 1
Một đối tượng nào dưới đây có thể là véc-tơ theo nghĩa đại số tuyến tính?

A. Chỉ một mũi tên có hướng trên mặt phẳng  
B. Một đa thức, nếu phép cộng và nhân với số cho ra đa thức  
C. Chỉ một số nguyên dương  
D. Một nhãn phân loại bất kỳ, không cần phép toán  

**Đáp án:** B. **Giải thích:** Đa thức đóng dưới cộng và nhân vô hướng; véc-tơ không chỉ là mũi tên.

### Câu 2
Hệ hai phương trình theo hai ẩn có hai đường thẳng song song khác nhau. Hệ có kết luận nào?

A. Có vô số nghiệm vì cả hai phương trình đều tuyến tính  
B. Có đúng một nghiệm tại điểm gần nhau nhất  
C. Không có nghiệm chung  
D. Có nghiệm nếu đổi thứ tự hai phương trình  

**Đáp án:** C. **Giải thích:** Hai đường song song khác nhau không giao nhau; đổi thứ tự phương trình không đổi ràng buộc.

### Câu 3
Với hệ $Ax=b$, nếu $A$ có $m$ hàng và $n$ cột thì véc-tơ $x$ có bao nhiêu thành phần?

A. $n$  
B. $m$  
C. $m+n$  
D. $mn$  

**Đáp án:** A. **Giải thích:** Mỗi cột của $A$ ứng với một ẩn, nên $x$ có $n$ thành phần.

### Câu 4
Phép nào sau đây thuộc phép biến đổi hàng hợp lệ trong khử Gauss? (chọn nhiều)

A. Đổi chỗ hai hàng  
B. Nhân một hàng với 0  
C. Cộng vào một hàng bội của hàng khác  
D. Nhân một hàng với số khác 0  

**Đáp án:** A, C, D. **Giải thích:** Ba phép này đảo ngược được và bảo toàn nghiệm. Nhân hàng với 0 làm mất thông tin.

### Câu 5
Đúng hay sai: Nhận định sau đúng hay sai: hàng $[0\ \ 0\mid 0]$ sau khử Gauss chứng minh hệ vô nghiệm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hàng này tương ứng $0=0$, nên chỉ là ràng buộc dư thừa; mâu thuẫn có dạng $[0\ \ 0\mid c]$ với $c\ne0$.

### Câu 6
Trong hệ tuyến tính, một phương trình là tổng của hai phương trình còn lại. Nếu bỏ phương trình đó, tập nghiệm thay đổi thế nào?

A. Luôn trở thành rỗng  
B. Luôn chỉ còn một nghiệm  
C. Không đổi, vì ràng buộc ấy đã được suy ra từ hai phương trình kia  
D. Không thể biết nếu chưa tính định thức  

**Đáp án:** C. **Giải thích:** Mọi nghiệm thỏa hai phương trình kia cũng thỏa tổng của chúng, nên phương trình tổng là dư thừa.

### Câu 7
Hãy nêu các bước chính để giải một hệ tuyến tính nhỏ bằng khử Gauss và kiểm tra kết quả.

**Đáp án:** Viết ma trận mở rộng, dùng phép biến đổi hàng hợp lệ để đưa về dạng bậc thang, rồi thế ngược để tìm ẩn. Cuối cùng thế nghiệm vào các phương trình ban đầu để kiểm tra.

## 12. Tóm tắt kiến thức
- Véc-tơ là đối tượng có thể cộng và nhân với vô hướng; véc-tơ không chỉ là mũi tên hình học.
- Hệ tuyến tính mô tả nhiều ràng buộc và có dạng gọn $Ax=b$.
- Tập nghiệm có thể rỗng, gồm một nghiệm hoặc vô hạn nghiệm; hình học giúp hình dung giao các ràng buộc.
- Khử Gauss dùng phép hàng đảo ngược được, sau đó thế ngược và kiểm tra nghiệm.
- Hàng mâu thuẫn cho biết vô nghiệm; ẩn tự do cho thấy cần mô tả nghiệm bằng tham số.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Toán cho học máy I: Nền tảng.
- Đại số tuyến tính sơ cấp; hệ phương trình tuyến tính; phép khử Gauss.

## 14. Bài học tiếp theo
Tiếp tục với [Ma trận, phép toán, nghịch đảo và nghiệm của hệ tuyến tính](./02-ma-tran-phep-toan-nghich-dao-va-nghiem-cua-he-tuyen.md) để hiểu sâu hơn cách ma trận biểu diễn và biến đổi hệ.
