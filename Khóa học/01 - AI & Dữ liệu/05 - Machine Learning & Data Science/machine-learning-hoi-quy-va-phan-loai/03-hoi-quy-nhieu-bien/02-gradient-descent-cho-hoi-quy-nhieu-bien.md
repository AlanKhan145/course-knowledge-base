---
id: "ml-sml--11"
title: "Gradient descent cho hồi quy nhiều biến"
description: "Giải thích và vận dụng cách gradient descent cập nhật đồng thời các hệ số của mô hình hồi quy nhiều biến, đồng thời so sánh với phương trình pháp tuyến."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "gradient-descent", "phuong-trinh-phap-tuyen"]
objectives:
  - "Giải thích vai trò của vector w và hệ số b trong hồi quy nhiều biến."
  - "Viết công thức đạo hàm và cập nhật đồng thời w, b bằng gradient descent."
  - "Vận dụng công thức để tính một bước cập nhật trên dữ liệu nhỏ."
  - "So sánh gradient descent với phương trình pháp tuyến và nêu giới hạn của phương trình pháp tuyến."
prerequisites:
  - "Nhiều đặc trưng và vector hóa với NumPy"
assessment: true
---

# Gradient descent cho hồi quy nhiều biến

> [!SUMMARY] Tóm tắt nhanh
> Bài này mở rộng gradient descent từ một đặc trưng sang nhiều đặc trưng: mỗi hệ số trong vector $w$ và hệ số chặn $b$ được cập nhật theo đạo hàm riêng của hàm chi phí. Ta cũng so sánh cách lặp này với phương trình pháp tuyến, một cách giải trực tiếp có giới hạn khi số đặc trưng lớn.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Với một đặc trưng, mô hình tuyến tính có một hệ số góc và một hệ số chặn. Khi dữ liệu có nhiều đặc trưng, mô hình cần một hệ số cho mỗi đặc trưng, nhưng nguyên tắc học vẫn là giảm sai số dự đoán. Gradient descent thực hiện điều đó bằng cách tính độ dốc của hàm chi phí theo từng tham số rồi điều chỉnh tất cả tham số trong mỗi vòng lặp. Bài này nối tiếp [Nhiều đặc trưng và vector hóa với NumPy](./01-nhieu-dac-trung-va-vector-hoa-voi-numpy.md), tập trung vào công thức cập nhật và một cách giải trực tiếp để đối chiếu.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của vector $w$ và hệ số $b$ trong hồi quy nhiều biến.
- [ ] Viết công thức đạo hàm và cập nhật đồng thời $w$, $b$ bằng gradient descent.
- [ ] Vận dụng công thức để tính một bước cập nhật trên dữ liệu nhỏ.
- [ ] So sánh gradient descent với phương trình pháp tuyến và nêu giới hạn của phương trình pháp tuyến.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Nhiều đặc trưng và vector hóa với NumPy](./01-nhieu-dac-trung-va-vector-hoa-voi-numpy.md) trước. Cần nhớ rằng một ví dụ có thể được biểu diễn bằng vector đặc trưng $x^{(i)}$, và mô hình dự đoán bằng tích vô hướng giữa vector hệ số $w$ với vector đặc trưng đó, cộng hệ số chặn $b$.

Ký hiệu $m$ là số ví dụ huấn luyện, $n$ là số đặc trưng. Chỉ số trên $(i)$ chỉ ví dụ thứ $i$, còn chỉ số dưới $j$ chỉ đặc trưng thứ $j$.

## 4. Thử đoán trước

1. Nếu mô hình có ba đặc trưng, cần bao nhiêu hệ số trong $w$ và có bao nhiêu hệ số chặn?
2. Khi đạo hàm theo một hệ số cho biết chi phí tăng khi hệ số tăng, ta nên điều chỉnh hệ số theo hướng nào?
3. Phương trình pháp tuyến có cần lặp nhiều bước như gradient descent không?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình và hàm chi phí

Với $n$ đặc trưng, dự đoán cho ví dụ $i$ là:

$$f_{w,b}(x^{(i)}) = w_1x_1^{(i)} + w_2x_2^{(i)} + \cdots + w_nx_n^{(i)} + b$$

Vector $w$ chứa $n$ hệ số, mỗi hệ số biểu thị mức ảnh hưởng tuyến tính của một đặc trưng khi các đặc trưng khác giữ nguyên. Hệ số chặn $b$ điều chỉnh mức dự đoán nền. Hàm chi phí bình phương sai số trung bình được viết:

$$J(w,b) = \frac{1}{2m}\sum_{i=1}^{m}\left(f_{w,b}(x^{(i)})-y^{(i)}\right)^2$$

Hệ số $1/2$ giúp đạo hàm gọn hơn; nó không làm thay đổi vị trí tham số tối ưu.

### 5.2. Đạo hàm riêng theo từng tham số

**Đạo hàm riêng** cho biết chi phí thay đổi theo một tham số khi tạm giữ các tham số còn lại cố định. Đặt sai số dự đoán của ví dụ $i$ là $e^{(i)}=f_{w,b}(x^{(i)})-y^{(i)}$. Khi đó:

$$\frac{\partial J(w,b)}{\partial w_j}=\frac{1}{m}\sum_{i=1}^{m}e^{(i)}x_j^{(i)},\quad j=1,\ldots,n$$

$$\frac{\partial J(w,b)}{\partial b}=\frac{1}{m}\sum_{i=1}^{m}e^{(i)}$$

Đạo hàm theo $w_j$ cân nhắc cả sai số và giá trị đặc trưng $x_j$ ở từng ví dụ. Đạo hàm theo $b$ cộng trung bình sai số vì $b$ tác động như nhau lên mọi dự đoán.

### 5.3. Cập nhật đồng thời

**Gradient descent** (hạ gradient) dùng đạo hàm để đi xuống theo hướng làm giảm chi phí. Với learning rate $\alpha$, một bước cập nhật là:

$$w_j := w_j-\alpha\frac{\partial J(w,b)}{\partial w_j}\quad (j=1,\ldots,n),\qquad b := b-\alpha\frac{\partial J(w,b)}{\partial b}$$

Dấu trừ đưa tham số ngược hướng đạo hàm. Các đạo hàm phải được tính từ cùng bộ giá trị $w,b$ hiện tại, rồi tất cả tham số được cập nhật đồng thời. Không dùng $w_1$ vừa cập nhật để tính đạo hàm cho $w_2$ trong cùng lượt.

### 5.4. Hai cách tìm tham số

**Phương trình pháp tuyến** (**normal equation**) tính nghiệm tối ưu trực tiếp bằng đại số tuyến tính cho hồi quy bình phương tối thiểu. Bảng sau đối chiếu hai phương pháp.

| Tiêu chí | Gradient descent | Phương trình pháp tuyến |
|---|---|---|
| Cách tìm nghiệm | Cập nhật lặp tham số theo gradient | Tính nghiệm trực tiếp từ ma trận dữ liệu |
| Learning rate | Cần chọn $\alpha$ | Không cần $\alpha$ |
| Tính toán chính | Lặp đạo hàm và cập nhật | Giải hệ tuyến tính hoặc dùng phép toán ma trận |
| Khi số đặc trưng tăng | Có thể tối ưu theo từng bước; hiệu quả tùy dữ liệu và cách cài đặt | Phép giải ma trận có thể tốn nhiều thời gian và bộ nhớ |
| Khi ma trận suy biến | Vẫn có thể tối ưu, dù nghiệm có thể không duy nhất | Cần xử lý nghiệm không duy nhất hoặc ma trận không khả nghịch |

Trong ký hiệu ma trận, thêm một cột toàn số 1 vào $X$ để biểu diễn hệ số chặn, gọi ma trận kết quả là $X_b$. Nếu $X_b^TX_b$ khả nghịch, nghiệm là $\theta=(X_b^TX_b)^{-1}X_b^Ty$, trong đó $\theta$ gom $b$ và các hệ số của $w$. Trong thực tế, bộ giải tuyến tính ổn định thường được ưu tiên hơn việc tính nghịch đảo tường minh.

## 6. Giải thích chi tiết

### 6.1. Vì sao mỗi hệ số có một đạo hàm?

Mỗi đặc trưng đóng góp một thành phần vào dự đoán. Nếu sai số lớn, việc điều chỉnh hệ số của một đặc trưng có thể giảm hoặc làm tăng sai số, tùy giá trị đặc trưng đó. Vì vậy gradient của $w_j$ lấy sai số nhân với $x_j$. Nếu đặc trưng bằng không ở một ví dụ, ví dụ đó không tạo lực trực tiếp lên hệ số tương ứng trong đạo hàm của ví dụ ấy. Còn $b$ dịch mọi dự đoán cùng một lượng nên gradient của nó chỉ phụ thuộc sai số.

Gradient là tập hợp các đạo hàm riêng. Ta có thể hình dung nó như mũi tên chỉ hướng chi phí tăng nhanh nhất trong không gian tham số. Đi ngược hướng ấy tạo ra một bước đi xuống. Learning rate quá nhỏ làm bước đi ngắn; quá lớn có thể vượt qua vùng chi phí thấp và khiến chi phí dao động hoặc tăng. Việc kiểm tra hội tụ và chọn learning rate được học ở bài kế tiếp.

> [!TIP] Mẹo nhớ
> Với mỗi $w_j$, lấy sai số của từng ví dụ nhân với đặc trưng thứ $j$, rồi lấy trung bình. Với $b$, lấy trung bình sai số. Sau đó trừ learning rate nhân đạo hàm khỏi tham số cũ.

### 6.2. Vì sao cập nhật phải đồng thời?

Hãy coi một lượt cập nhật là bước đi từ một điểm hiện tại $(w,b)$ trên bề mặt chi phí. Tất cả thành phần gradient mô tả độ dốc tại chính điểm đó. Nếu tính một thành phần từ điểm mới vừa tạo bởi thành phần trước, ta đã trộn thông tin từ hai điểm khác nhau; đó không còn là công thức batch gradient descent đang xét.

Một lượt batch dùng toàn bộ $m$ ví dụ để tính mỗi đạo hàm. Vì thế cập nhật hướng tới giảm chi phí trung bình trên tập huấn luyện, không chỉ giảm sai số của một ví dụ riêng lẻ.

> [!WARNING] Cảnh báo
> Không nhầm việc cập nhật đồng thời với việc cập nhật từng hệ số theo thứ tự. Hãy lưu các gradient trước, sau đó mới thay đổi toàn bộ $w$ và $b$.

### 6.3. Giới hạn của phương trình pháp tuyến

Phương trình pháp tuyến tránh việc chọn learning rate và không cần lặp gradient, nhưng không phải lúc nào cũng là lựa chọn tiện lợi. Khi có rất nhiều đặc trưng, các phép toán ma trận lớn có thể đòi hỏi đáng kể tài nguyên. Nếu các cột đặc trưng phụ thuộc tuyến tính hoặc dữ liệu thiếu hạng, ma trận cần nghịch đảo có thể không khả nghịch; khi đó phải dùng cách giải phù hợp như giả nghịch đảo hoặc bộ giải ổn định. Gradient descent có thể phù hợp hơn với bài toán lớn, nhưng cần theo dõi quá trình tối ưu và chọn bước học hợp lý.

Không có một phương pháp luôn thắng trong mọi tình huống. Quyết định phụ thuộc số đặc trưng, kích thước dữ liệu, cấu trúc ma trận và công cụ tính toán. Trong cả hai cách, mô hình vẫn là hồi quy tuyến tính cùng tiêu chí bình phương sai số; khác biệt nằm ở cách tìm tham số.

## 7. Ví dụ minh họa

Giả sử có hai ví dụ huấn luyện, mỗi ví dụ có hai đặc trưng. Dữ liệu là $x^{(1)}=(1,2), y^{(1)}=5$ và $x^{(2)}=(2,1), y^{(2)}=5$. Khởi đầu với $w=(0,0)$, $b=0$ và chọn $\alpha=0.1$. Các con số dưới đây là tính tay để minh họa một bước.

1. Dự đoán ban đầu ở cả hai ví dụ đều là $0$. Sai số $e^{(1)}=0-5=-5$, $e^{(2)}=0-5=-5$.
2. Đạo hàm theo $w_1$: lấy trung bình $(-5)(1)$ và $(-5)(2)$, được $-7.5$. Theo $w_2$: trung bình $(-5)(2)$ và $(-5)(1)$, cũng được $-7.5$.
3. Đạo hàm theo $b$ là trung bình của $-5$ và $-5$, bằng $-5$.
4. Cập nhật đồng thời: $w_1=0-0.1(-7.5)=0.75$, $w_2=0.75$, $b=0-0.1(-5)=0.5$.

Sau bước này, mô hình dự đoán ví dụ thứ nhất là $0.75(1)+0.75(2)+0.5=2.75$, thấp hơn nhãn $5$ nhưng cao hơn dự đoán ban đầu $0$. Bước cập nhật đã đưa dự đoán theo hướng giảm sai số. Một bước chưa đảm bảo đạt nghiệm tối ưu; gradient descent tiếp tục tính gradient tại tham số mới.

## 8. Thực hành

Cho hai ví dụ $x^{(1)}=(1,0), y^{(1)}=2$ và $x^{(2)}=(0,1), y^{(2)}=4$. Bắt đầu với $w=(0,0)$, $b=0$, learning rate $\alpha=0.1$. Hãy tính hai sai số, ba đạo hàm riêng, rồi cập nhật đồng thời tham số một lần.

- [ ] Tính dự đoán và sai số của mỗi ví dụ.
- [ ] Tính đạo hàm theo $w_1$, $w_2$ và $b$.
- [ ] Dùng cùng gradient tại tham số ban đầu để cập nhật cả ba tham số.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dự đoán ban đầu đều bằng $0$, nên sai số là $-2$ và $-4$. Đạo hàm theo $w_1$ là trung bình $(-2)(1)$ và $(-4)(0)$, bằng $-1$. Theo $w_2$ là trung bình $(-2)(0)$ và $(-4)(1)$, bằng $-2$. Theo $b$ là trung bình $-2$ và $-4$, bằng $-3$. Cập nhật cho kết quả $w_1=0.1$, $w_2=0.2$, $b=0.3$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đạo hàm với giá trị tham số** — đạo hàm là độ dốc tại điểm hiện tại; cập nhật dùng tham số cũ trừ learning rate nhân độ dốc.
- **Nhầm cập nhật đồng thời với cập nhật tuần tự** — tính mọi gradient trước, rồi thay toàn bộ tham số trong một lượt.
- **Nhầm $w_j$ với $b$** — $w_j$ gắn với đặc trưng thứ $j$; $b$ là phần cộng chung cho mọi ví dụ.
- **Nhầm phương trình pháp tuyến luôn khả nghịch** — nghiệm đóng có thể cần xử lý khi ma trận suy biến hoặc đặc trưng phụ thuộc tuyến tính.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả vai trò của $w$ và $b$ bằng ví dụ một căn nhà có nhiều đặc trưng.
2. Vì sao đạo hàm theo $w_j$ có tích $e^{(i)}x_j^{(i)}$?
3. Hãy giải thích ý nghĩa của dấu trừ trong công thức cập nhật.
4. Nêu một trường hợp phương trình pháp tuyến kém thuận tiện hơn gradient descent.

## 11. Câu hỏi ôn tập

### Câu 1

Mô hình hồi quy có bốn đặc trưng cần bao nhiêu hệ số trong $w$?

A. Một hệ số cho mỗi đặc trưng, tức bốn hệ số  
B. Ba hệ số vì một hệ số được thay bằng $b$  
C. Năm hệ số đều nằm trong vector $w$  
D. Một hệ số duy nhất dùng chung cho tất cả đặc trưng  

**Đáp án:** A. **Giải thích:** Mỗi đặc trưng có một hệ số trong $w$; $b$ là tham số riêng, không thuộc số hệ số đặc trưng.

### Câu 2

Trong hồi quy bình phương sai số, đạo hàm theo $b$ bằng biểu thức nào?

A. Trung bình của sai số bình phương nhân với $b$  
B. Trung bình sai số dự đoán trừ nhãn trên các ví dụ  
C. Tổng các giá trị đặc trưng chia cho số hệ số  
D. Trung bình sai số nhân với learning rate  

**Đáp án:** B. **Giải thích:** Vì $b$ cộng như nhau vào từng dự đoán, đạo hàm của chi phí theo $b$ là trung bình các sai số $f_{w,b}(x^{(i)})-y^{(i)}$.

### Câu 3

Khi thực hiện một lượt batch gradient descent, điều nào đúng?

A. Cập nhật $b$ trước, rồi dùng $b$ mới để tính gradient của $w$  
B. Chỉ cập nhật hệ số có đạo hàm lớn nhất  
C. Tính gradient tại tham số hiện tại rồi cập nhật toàn bộ tham số  
D. Tính gradient từ một ví dụ bất kỳ và bỏ qua các ví dụ còn lại  

**Đáp án:** C. **Giải thích:** Một lượt batch dùng toàn bộ dữ liệu và gradient tại cùng bộ tham số hiện tại để cập nhật đồng thời $w,b$.

### Câu 4

Phương trình pháp tuyến có ưu điểm nào so với gradient descent?

A. Luôn cần ít bộ nhớ hơn dù số đặc trưng rất lớn  
B. Không cần chọn learning rate cho cách giải trực tiếp  
C. Bảo đảm mô hình tổng quát hóa tốt trên dữ liệu mới  
D. Tự động loại bỏ mọi đặc trưng phụ thuộc tuyến tính  

**Đáp án:** B. **Giải thích:** Phương trình pháp tuyến tính nghiệm trực tiếp nên không có learning rate cần chọn; nó không đảm bảo tổng quát hóa hay tự loại bỏ phụ thuộc tuyến tính.

### Câu 5

Chọn các nhận định đúng về cập nhật gradient descent (chọn nhiều).

A. Tất cả đạo hàm trong một lượt được tính từ cùng tham số hiện tại.  
B. Hệ số $b$ có thể bỏ khỏi mô hình vì đạo hàm của nó luôn bằng không.  
C. Dấu trừ đưa tham số theo hướng ngược với gradient.  
D. Đạo hàm theo $w_j$ tính đến giá trị đặc trưng thứ $j$ của từng ví dụ.  

**Đáp án:** A, C, D. **Giải thích:** Gradient được tính tại cùng điểm rồi dùng dấu trừ để đi xuống; đạo hàm của $w_j$ gắn với $x_j$. Đạo hàm theo $b$ không luôn bằng không.

### Câu 6

Đúng hay sai: Nếu ma trận trong công thức phương trình pháp tuyến không khả nghịch, cần xem xét cách giải phù hợp thay vì mặc định phép nghịch đảo tồn tại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ma trận suy biến không có nghịch đảo thông thường; có thể cần giả nghịch đảo hoặc một bộ giải thích hợp.

### Câu 7

Hãy giải thích ngắn vì sao gradient descent cập nhật cả $w$ và $b$.

**Đáp án:** Vì cả $w$ và $b$ đều ảnh hưởng đến dự đoán và do đó ảnh hưởng đến hàm chi phí. Gradient cho biết mỗi tham số cần dịch chuyển theo hướng nào để giảm chi phí.

## 12. Tóm tắt kiến thức

- Mô hình nhiều biến có vector $w$ gồm một hệ số cho mỗi đặc trưng và hệ số chặn $b$.
- Đạo hàm theo $w_j$ là trung bình sai số nhân với đặc trưng thứ $j$; đạo hàm theo $b$ là trung bình sai số.
- Gradient descent trừ learning rate nhân đạo hàm khỏi mỗi tham số, dùng gradient từ cùng điểm để cập nhật đồng thời.
- Phương trình pháp tuyến giải trực tiếp mà không cần learning rate, nhưng phép toán ma trận có thể đắt và ma trận có thể không khả nghịch.
- Chọn phương pháp tùy quy mô và cấu trúc bài toán; phương trình pháp tuyến không thay thế mọi bước kiểm tra mô hình.

## 13. Tài liệu tham khảo

- Supervised Machine Learning: Regression and Classification, DeepLearning.AI và Stanford Online.
- Linear Regression and Least Squares.
- Gradient Descent.
- Normal Equations and Linear Systems.

## 14. Bài học tiếp theo

Tiếp tục với [Chuẩn hóa đặc trưng, kiểm tra hội tụ và chọn learning rate](./03-chuan-hoa-dac-trung-kiem-tra-hoi-tu-va-chon.md) để học cách chọn thang đo đặc trưng và theo dõi quá trình tối ưu.
