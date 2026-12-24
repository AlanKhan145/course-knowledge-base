---
id: "toan-hoc-may--22"
title: "Đạo hàm cho hàm không trơn và kiểm tra gradient"
description: "Nhận diện điểm không khả vi, hiểu dưới gradient và kiểm tra đạo hàm bằng sai phân hữu hạn."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["giai-tich-ve-to", "gradient", "dao-ham", "hoc-may"]
objectives:
  - "Giải thích đạo hàm tại điểm gấp khúc và khái niệm dưới gradient ở mức nhập môn."
  - "Nhận diện hàm mất mát không khả vi và mô tả cách xử lý phù hợp."
  - "Vận dụng sai phân hữu hạn để kiểm tra gradient trên hàm nhỏ."
  - "Phát hiện sai sót do quy tắc dây chuyền hoặc quy ước kích thước ma trận."
prerequisites:
  - "Vi phân bậc cao, xấp xỉ tuyến tính, Taylor và lan truyền ngược"
assessment: true
---

# Đạo hàm cho hàm không trơn và kiểm tra gradient

> [!SUMMARY] Tóm tắt nhanh
> Không phải hàm mục tiêu nào cũng có đạo hàm tại mọi điểm, và gradient do chương trình tính cũng có thể sai. Bài này giúp nhận biết ngoại lệ đó và đối chiếu gradient giải tích với sai phân hữu hạn.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong học máy, ta thường tối ưu hàm mất mát theo các tham số của mô hình. Gradient cho biết hàm thay đổi thế nào khi từng tham số thay đổi, nhưng một số hàm phổ biến có góc nhọn hoặc điểm nối khiến đạo hàm thông thường không tồn tại tại vài điểm. Đồng thời, phép tính đạo hàm bằng tay có thể bị sai do bỏ sót một nhánh của quy tắc dây chuyền hoặc đặt sai chiều ma trận. Bài này nối tiếp ý tưởng lan truyền ngược bằng cách bàn về điểm không trơn và một phép kiểm tra độc lập bằng sai phân hữu hạn.

## 2. Mục tiêu học tập

- [ ] Giải thích đạo hàm tại điểm gấp khúc và khái niệm dưới gradient ở mức nhập môn.
- [ ] Nhận diện hàm mất mát không khả vi và mô tả cách xử lý phù hợp.
- [ ] Vận dụng sai phân hữu hạn để kiểm tra gradient trên hàm nhỏ.
- [ ] Phát hiện sai sót do quy tắc dây chuyền hoặc quy ước kích thước ma trận.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Vi phân bậc cao, xấp xỉ tuyến tính, Taylor và lan truyền ngược](./04-vi-phan-bac-cao-xap-xi-tuyen-tinh-taylor-va-lan.md). Đạo hàm là giới hạn của tỷ số biến thiên; gradient của hàm vô hướng gom các đạo hàm riêng. Quy tắc dây chuyền nhân các đạo hàm theo đúng thứ tự kích thước.

## 4. Thử đoán trước

1. Hàm $f(x)=|x|$ có đạo hàm tại $x=0$ không? Vì sao?
2. Nếu hai cách tính gradient gần như trùng nhau tại một điểm, điều đó chứng minh mã luôn đúng không?
3. Với đầu vào có hai tọa độ, ta cần thay đổi cả hai tọa độ cùng lúc hay lần lượt để kiểm tra từng thành phần?

## 5. Kiến thức cốt lõi

### 5.1. Điểm gấp khúc và không khả vi

Hàm khả vi tại một điểm khi có một độ dốc tiếp tuyến duy nhất tại đó. Với $f(x)=|x|$, khi $x<0$ độ dốc là $-1$, còn khi $x>0$ độ dốc là $1$. Tại $0$, độ dốc bên trái và bên phải không khớp, nên đạo hàm cổ điển không tồn tại. Đồ thị vẫn liên tục, nhưng có một góc nhọn.

Các hàm như $max(0,x)$, thường gọi là ReLU, cũng có điểm gấp khúc tại $0$. Điều này không khiến hàm vô dụng: khi tính toán, ta có thể dùng một quy ước đạo hàm tại đúng điểm gấp khúc. Tuy nhiên, cần hiểu đó là lựa chọn kỹ thuật, không phải đạo hàm cổ điển duy nhất.

### 5.2. Dưới gradient

**Subgradient** (dưới gradient) mở rộng ý tưởng độ dốc cho một số hàm lồi không khả vi. Với hàm lồi một biến, một số $g$ là dưới gradient tại $x_0$ nếu đường thẳng qua $(x_0,f(x_0))$ có độ dốc $g$ nằm dưới đồ thị: $f(x)ge f(x_0)+g(x-x_0)$ với mọi $x$.

Với $|x|$ tại $0$, mọi $gin[-1,1]$ thỏa điều kiện này. Vì vậy tập dưới gradient tại đây là đoạn $[-1,1]$, thay vì một giá trị đơn. Ở nơi hàm khả vi, tập này co lại về đạo hàm thông thường. Khái niệm này hữu ích với các hàm lồi có góc, như chuẩn trị tuyệt đối hay hàm phạt L1.

### 5.3. Mất mát không khả vi và quy ước tính toán

Hàm mất mát có thể không khả vi ở một số điểm do trị tuyệt đối, giá trị lớn nhất hoặc các phép ghép từng đoạn. Một điểm không khả vi không nhất thiết làm toàn bộ quá trình tối ưu thất bại; nó chỉ yêu cầu diễn giải gradient cẩn thận. Các thư viện thường chọn một đạo hàm hoặc dưới gradient theo quy ước ở điểm gấp khúc. Với ReLU, quy ước thường gặp tại $0$ là chọn $0$, nhưng lựa chọn tại điểm đó không phải đạo hàm duy nhất theo định nghĩa cổ điển.

| Tình huống | Đạo hàm cổ điển | Cách hiểu phù hợp |
|---|---|---|
| Hàm trơn tại điểm | Có một giá trị | Dùng gradient thông thường |
| Góc nhọn của hàm lồi | Không có duy nhất | Xem xét tập dưới gradient |
| Mã tự động tại điểm gấp khúc | Có thể trả một quy ước | Đọc quy ước của phép toán |

### 5.4. Sai phân hữu hạn

**Finite differences** (sai phân hữu hạn) ước lượng đạo hàm bằng cách đánh giá hàm ở các điểm lân cận. Sai phân tiến tại $x$ là
$$
\frac{f(x+h)-f(x)}{h}.
$$
Khi $h$ nhỏ, biểu thức này thường gần với $f'(x)$ nếu hàm trơn quanh $x$. Sai phân trung tâm dùng hai phía:
$$
\frac{f(x+h)-f(x-h)}{2h}.
$$
Nó thường chính xác hơn với cùng cỡ bước trên hàm đủ trơn, nhưng cần hai lần đánh giá hàm.

Với $f:mathbb{R}^n	omathbb{R}$, để kiểm tra thành phần thứ $i$, chỉ dịch tọa độ $i$: $x+h e_i$ hoặc $x-h e_i$, trong đó $e_i$ là véc-tơ đơn vị. Không dịch tất cả tọa độ cùng lúc nếu mục đích là kiểm tra từng thành phần gradient.

### 5.5. Chọn bước và đọc kết quả

Bước $h$ phải đủ nhỏ để đại diện cho lân cận, nhưng không quá nhỏ đến mức sai số làm tròn khi trừ hai số gần nhau lấn át tín hiệu. Theo tài liệu khóa học, một giá trị minh họa là $h=10^{-4}$; đây là điểm bắt đầu, không phải quy tắc tối ưu cho mọi hàm và mọi thang đo.

Với gradient giải tích $d$ và gradient sai phân $g$, có thể so sánh sai số tương đối:
$$
\frac{sum_i(g_i-d_i)^2}{sum_i(g_i+d_i)^2}.
$$
Theo tài liệu khóa học, ngưỡng minh họa cho “nhỏ” là dưới $10^{-6}$. Khi mẫu số gần $0$, tỷ số này kém ổn định; khi đó nên xem thêm sai số tuyệt đối hoặc chuẩn hóa bằng một ngưỡng nhỏ. So khớp ở một điểm là bằng chứng hữu ích, không phải chứng minh mọi đầu vào đều đúng.

## 6. Giải thích chi tiết

Kiểm tra gradient tận dụng định nghĩa đạo hàm mà không cần biết đạo hàm giải tích của hàm đang kiểm tra. Ta đưa cùng một đầu vào vào hai cách tính: mã gradient tự viết và phép xấp xỉ bằng cách dịch một tọa độ. Nếu hai kết quả lệch nhiều tại điểm trơn, có thể có lỗi trong công thức, chỉ số hoặc chương trình.

Quy tắc dây chuyền là nguồn lỗi thường gặp. Giả sử $z=x^2+1$ và $L=z^2$. Đạo hàm đúng là $\frac{dL}{dx}=\frac{dL}{dz}\frac{dz}{dx}=2zcdot2x$. Bỏ thừa số $2x$ tức là chỉ đạo hàm lớp ngoài và không truyền ảnh hưởng của $x$ qua $z$.

Kích thước cũng giúp tìm lỗi. Theo quy ước numerator layout, nếu $f:mathbb{R}^n	omathbb{R}^m$, Jacobian có kích thước $m\times n$. Với hàm vô hướng, gradient là hàng $1\times n$ trong quy ước này; một số tài liệu dùng véc-tơ cột, nên cần xác định quy ước nhất quán. Khi áp dụng dây chuyền, các kích thước liền kề phải nhân được.

> [!TIP] Kiểm tra từng tọa độ
> Dùng sai phân trung tâm cho từng thành phần, rồi so với gradient giải tích theo cùng thứ tự tọa độ. Thử nhiều điểm trơn nếu cần rà soát thêm.

> [!WARNING] Tránh điểm gấp khúc
> Sai phân hữu hạn quanh điểm không khả vi có thể cho kết quả phụ thuộc quy ước hoặc phía dịch. Hãy kiểm tra gradient ở điểm trơn trước; nếu kiểm tra ngay tại góc, diễn giải riêng hai phía.

Một cỡ bước duy nhất không giải quyết mọi trường hợp. Nếu $h$ quá lớn, độ cong của hàm làm sai lệch xấp xỉ cục bộ. Nếu quá nhỏ, phép trừ gần bằng nhau dễ mất chữ số có nghĩa. Hãy thử một vài cỡ bước quanh giá trị khởi đầu hợp lý và xem kết quả có ổn định trong vùng trơn không.

Sai phân hữu hạn cũng tốn phép đánh giá hàm. Với $n$ tham số, kiểm tra từng thành phần cần nhiều lần tính hàm; vì vậy nó phù hợp để kiểm tra trên ví dụ nhỏ hoặc một số tham số được chọn, không nhất thiết dùng trong mỗi bước huấn luyện mô hình lớn.

## 7. Ví dụ minh họa

Ví dụ minh họa: kiểm tra gradient của $f(x,y)=x^2+3y^2$ tại $(1,2)$ bằng sai phân trung tâm, lấy $h=10^{-4}$.

1. Tính giải tích: $
abla f=(2x,6y)$, nên tại điểm đã chọn, gradient là $(2,12)$.
2. Với tọa độ $x$, giữ $y=2$: $f(1+h,2)= (1+h)^2+12$ và $f(1-h,2)=(1-h)^2+12$. Hiệu chia $2h$ rút gọn thành $2$.
3. Với tọa độ $y$, giữ $x=1$: $f(1,2+h)=1+3(2+h)^2$ và $f(1,2-h)=1+3(2-h)^2$. Hiệu chia $2h$ rút gọn thành $12$.
4. Hai thành phần sai phân khớp gradient giải tích. Vì hàm là đa thức bậc hai, sai phân trung tâm ở đây cho kết quả chính xác theo phép biến đổi đại số; trong tính máy vẫn có thể có sai số làm tròn.

Lý do giữ tọa độ còn lại cố định là để đo đúng đạo hàm riêng. Nếu thay đổi cả hai tọa độ thì ta đo biến thiên theo một hướng kết hợp, chứ không tách riêng từng thành phần.

## 8. Thực hành

Cho $q(a,b)=a^2+2b^2$, hãy tính gradient giải tích tại $(2,-1)$, rồi dùng sai phân trung tâm với $h=10^{-4}$ để kiểm tra từng thành phần. Nêu một lý do không nên dùng kết quả tại điểm gấp khúc để kết luận mã gradient sai.

- [ ] Tính hai đạo hàm riêng.
- [ ] Dịch riêng $a$ và $b$ theo hai phía.
- [ ] So sánh hai thành phần và ghi chú giới hạn của phép thử.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $
abla q=(2a,4b)$, nên tại $(2,-1)$ gradient là $(4,-4)$. Sai phân trung tâm theo $a$ cho $4$, theo $b$ cho $-4$ sau khi rút gọn. Đây là điểm trơn. Tại điểm gấp khúc, đạo hàm cổ điển có thể không tồn tại, nên mã có thể dùng một quy ước dưới gradient khác với phép sai phân đang đo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm liên tục với khả vi** — đồ thị $|x|$ liên tục tại $0$ nhưng không có đạo hàm duy nhất ở đó.
- **Nhầm dưới gradient với một đạo hàm duy nhất** — tại góc của hàm lồi, dưới gradient có thể là cả một tập giá trị.
- **Nhầm sai phân với đạo hàm chính xác** — đó là xấp xỉ số, chịu ảnh hưởng của cỡ bước và làm tròn.
- **Nhầm kích thước Jacobian** — với $f:mathbb{R}^n	omathbb{R}^m$, numerator layout đặt đầu ra theo hàng, đầu vào theo cột, nên kích thước là $m\times n$.

## 10. Giải thích bằng lời của bạn

1. Mô tả bằng lời vì sao $|x|$ không có đạo hàm tại $0$.
2. Giải thích dưới gradient giúp mô tả điều gì ở góc của hàm lồi.
3. Viết các bước dùng sai phân hữu hạn để kiểm tra một thành phần gradient.
4. Nêu cách kiểm tra xem lỗi có thể đến từ quy tắc dây chuyền hay kích thước ma trận.

## 11. Câu hỏi ôn tập

### Câu 1

Đạo hàm cổ điển của $f(x)=|x|$ tại $x=0$ có đặc điểm nào?

A. Không tồn tại vì độ dốc hai phía khác nhau  
B. Bằng $0$ vì hàm đạt giá trị nhỏ nhất  
C. Bằng $1$ do nhánh bên phải  
D. Bằng $-1$ do nhánh bên trái  

**Đáp án:** A. **Giải thích:** Độ dốc trái là $-1$, độ dốc phải là $1$, nên không có một đạo hàm duy nhất.

### Câu 2

Sai phân trung tâm để ước lượng đạo hàm một biến tại $x$ là biểu thức nào?

A. $\frac{f(x+h)+f(x-h)}{2h}$  
B. $\frac{f(x+h)-f(x-h)}{2h}$  
C. $\frac{f(x+h)-f(x)}{h^2}$  
D. $\frac{f(x)-f(x-h)}{2h}$  

**Đáp án:** B. **Giải thích:** Sai phân trung tâm lấy hiệu giá trị ở hai phía rồi chia cho khoảng cách $2h$.

### Câu 3

Với $f:mathbb{R}^n	omathbb{R}^m$, Jacobian theo quy ước numerator layout có kích thước nào?

A. $n\times m$  
B. $m\times n$  
C. $m\times m$  
D. $n\times n$  

**Đáp án:** B. **Giải thích:** Mỗi hàng ứng với một thành phần đầu ra và mỗi cột ứng với một tọa độ đầu vào.

### Câu 4

Khi kiểm tra riêng thành phần thứ $i$ của gradient một hàm nhiều biến bằng sai phân, nên làm gì?

A. Tăng mọi tọa độ cùng lúc một lượng $h$  
B. Thay đổi tọa độ có giá trị lớn nhất  
C. Chỉ thay đổi tọa độ thứ $i$, giữ các tọa độ khác cố định  
D. Thay đổi đầu ra của hàm thay vì đầu vào  

**Đáp án:** C. **Giải thích:** Đạo hàm riêng theo tọa độ $i$ được đo bằng cách chỉ dịch tọa độ đó.

### Câu 5

Chọn nhiều phát biểu đúng về sai phân hữu hạn.

A. Cỡ bước quá lớn có thể làm xấp xỉ kém cục bộ  
B. Cỡ bước quá nhỏ có thể khiến sai số làm tròn đáng kể  
C. Khớp tại một điểm chứng minh gradient đúng ở mọi nơi  
D. Sai phân trung tâm dùng giá trị hàm ở cả hai phía  

**Đáp án:** A, B, D. **Giải thích:** Hai giới hạn về cỡ bước và cách lấy hai phía đều đúng; thử tại một điểm không chứng minh tính đúng toàn cục.

### Câu 6

Đúng hay sai: Với hàm lồi $|x|$, tại $x=0$ tập dưới gradient là $[-1,1]$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mọi độ dốc trong đoạn này tạo đường thẳng đỡ nằm dưới đồ thị của trị tuyệt đối tại $0$.

### Câu 7

Một mã tính gradient của $L(z(x))$ chỉ dùng đạo hàm của $L$ theo $z$, không nhân đạo hàm của $z$ theo $x$. Lỗi nằm ở đâu?

A. Mã dùng sai phân trung tâm thay cho sai phân tiến  
B. Mã bỏ mất một thừa số trong quy tắc dây chuyền  
C. Mã đã chọn cỡ bước quá nhỏ  
D. Mã dùng gradient dưới tại điểm trơn  

**Đáp án:** B. **Giải thích:** Đạo hàm theo $x$ phải kết hợp đạo hàm ngoài với đạo hàm của biến trung gian theo $x$.

### Câu 8

Vì sao kiểm tra gradient bằng sai phân thường được thực hiện tại điểm trơn?

**Đáp án:** Tại điểm trơn, đạo hàm duy nhất và sai phân hữu hạn có một giá trị mục tiêu rõ ràng để đối chiếu. Ở điểm gấp khúc, đạo hàm cổ điển có thể không tồn tại và phép kiểm tra phụ thuộc phía dịch hoặc quy ước dưới gradient.

## 12. Tóm tắt kiến thức

- Hàm có thể liên tục nhưng không khả vi tại điểm gấp khúc vì độ dốc hai phía khác nhau.
- Dưới gradient mở rộng khái niệm độ dốc cho một số hàm lồi không trơn; tại điểm trơn, nó tương ứng với đạo hàm.
- Sai phân hữu hạn ước lượng gradient bằng cách dịch từng tọa độ, với bước vừa đủ nhỏ.
- Cỡ bước quá lớn gây sai lệch xấp xỉ; quá nhỏ làm sai số làm tròn đáng kể.
- So sánh gradient giải tích với sai phân có thể phát hiện lỗi quy tắc dây chuyền và quy ước kích thước, nhưng chỉ là kiểm tra tại các điểm được thử.

## 13. Tài liệu tham khảo

- Toán cho học máy I: Nền tảng
- Mathematics for Machine Learning
- Convex Analysis
- Automatic Differentiation in Machine Learning: a Survey

## 14. Bài học tiếp theo

Học tiếp [Ôn tập: Giải tích véc-tơ](./06-on-tap-giai-tich-vec-to.md) để củng cố cách dùng đạo hàm, gradient, Jacobian và các phép kiểm tra liên quan.
