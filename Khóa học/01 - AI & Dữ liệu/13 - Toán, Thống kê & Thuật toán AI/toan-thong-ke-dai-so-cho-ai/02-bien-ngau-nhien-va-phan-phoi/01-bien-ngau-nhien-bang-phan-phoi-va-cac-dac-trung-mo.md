---
id: "mathai--06"
title: "Biến ngẫu nhiên, bảng phân phối và các đặc trưng mô tả"
description: "Giải thích biến ngẫu nhiên, lập bảng phân phối và tính kỳ vọng, phương sai cùng độ lệch chuẩn để mô tả kết quả bất định."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xác-suất", "biến-ngẫu-nhiên", "phân-phối", "thống-kê"]
objectives:
  - "Giải thích biến ngẫu nhiên và phân biệt biến rời rạc với biến liên tục."
  - "Lập và kiểm tra bảng phân phối xác suất của một biến rời rạc."
  - "Tính và diễn giải kỳ vọng, phương sai, độ lệch chuẩn trong tình huống đơn giản."
  - "Phân biệt phân phối xác suất với một kết quả quan sát riêng lẻ."
prerequisites:
  - "Ôn tập: Xác suất và cách đếm"
assessment: true
---

# Biến ngẫu nhiên, bảng phân phối và các đặc trưng mô tả

> [!SUMMARY] Tóm tắt nhanh
> Biến ngẫu nhiên biến kết quả của một phép thử thành giá trị số; phân phối xác suất cho biết mỗi giá trị có thể xảy ra với xác suất nào. Từ phân phối, ta mô tả mức trung tâm và độ phân tán bằng kỳ vọng, phương sai và độ lệch chuẩn.

## 1. Tổng quan

Trong dữ liệu, ta thường quan tâm đến một đại lượng chưa biết trước khi quan sát, như số bàn thắng trong một trận. Xác suất mô tả khả năng của các kết quả, còn biến ngẫu nhiên giúp gắn những kết quả đó với con số để tính toán. Bài này nối kiến thức về sự kiện và xác suất với việc tóm tắt các đại lượng ngẫu nhiên. Các họ phân phối cụ thể sẽ được học tiếp sau; ở đây ta tập trung vào cách đọc và mô tả một phân phối.

## 2. Mục tiêu học tập

- [ ] Giải thích biến ngẫu nhiên và phân biệt biến rời rạc với biến liên tục.
- [ ] Lập và kiểm tra bảng phân phối xác suất của một biến rời rạc.
- [ ] Tính và diễn giải kỳ vọng, phương sai, độ lệch chuẩn trong tình huống đơn giản.
- [ ] Phân biệt phân phối xác suất với một kết quả quan sát riêng lẻ.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập: Xác suất và cách đếm](../01-xac-suat-co-ban/05-on-tap-xac-suat-va-cach-dem.md) nếu bạn muốn ôn cách gán xác suất cho sự kiện. Cần nhớ xác suất nằm từ $0$ đến $1$, và tổng xác suất của các kết quả loại trừ nhau, bao phủ mọi khả năng bằng $1$. Một biến số có thể nhận nhiều giá trị; bảng là cách trình bày các cặp giá trị và xác suất gọn gàng.

## 4. Thử đoán trước

1. Nếu một đại lượng có thể nhận các giá trị $0,1,2$ thì mỗi lần thử có nhất thiết cho cùng một giá trị không?
2. Nếu giá trị $2$ có xác suất cao hơn giá trị $0$, kỳ vọng có nhất thiết bằng $2$ không?
3. Vì sao xác suất tại mọi hàng trong một bảng phân phối phải cộng thành $1$?

## 5. Kiến thức cốt lõi

### 5.1. Biến ngẫu nhiên là gì?

**Random variable** (biến ngẫu nhiên) là một quy tắc gán một con số cho mỗi kết quả của phép thử ngẫu nhiên. Chữ “ngẫu nhiên” nằm ở kết quả chưa biết trước, không phải ở việc ta tùy ý đổi quy tắc gán số.

Giả sử phép thử là ghi nhận số bàn thắng Việt Nam ghi được trong một trận. Gọi $X$ là số bàn thắng đó. Trước trận, $X$ chưa biết; sau trận, nó nhận một giá trị cụ thể như $0$, $1$ hoặc một số nguyên không âm khác. $X$ là biến ngẫu nhiên, còn con số đã quan sát sau trận là một hiện thực của $X$.

### 5.2. Rời rạc và liên tục

**Discrete random variable** (biến ngẫu nhiên rời rạc) nhận các giá trị có thể liệt kê, hữu hạn hoặc đếm được, chẳng hạn số sản phẩm lỗi. **Continuous random variable** (biến ngẫu nhiên liên tục) có thể nhận mọi giá trị trong một khoảng, như thời gian chờ được đo liên tục. Với biến liên tục, xác suất thường gắn với khoảng giá trị; xác suất tại đúng một điểm bằng $0$ trong mô hình liên tục.

### 5.3. Bảng phân phối xác suất

**Probability distribution table** (bảng phân phối xác suất) liệt kê giá trị có thể có của biến rời rạc cùng xác suất tương ứng. Ví dụ minh họa: xét một tình huống giả định có bảng sau. Các con số dưới đây là số tính tay để luyện cách đọc bảng, không phải thống kê về bóng đá thực tế.

| $x$ — số bàn thắng | $P(X=x)$ |
|---:|---:|
| 0 | 0.30 |
| 1 | 0.40 |
| 2 | 0.20 |
| 3 | 0.10 |
| **Tổng** | **1.00** |

Mỗi xác suất không âm và tổng bằng $1$. Chẳng hạn, xác suất có nhiều nhất một bàn là $P(X\leq 1)=0.30+0.40=0.70$. Bảng mô tả cả tập khả năng và mức độ của chúng, không khẳng định trận kế tiếp chắc chắn có một bàn.

### 5.4. Kỳ vọng: trung bình dài hạn

**Expected value** (kỳ vọng), ký hiệu $E[X]$ hoặc $\mu$, là trung bình có trọng số xác suất:

$$E[X]=\sum_x xP(X=x).$$

Với bảng trên, $E[X]=0(0.30)+1(0.40)+2(0.20)+3(0.10)=1.10$ bàn. Đây là trung bình lý thuyết qua nhiều lần lặp trong điều kiện mô hình giữ nguyên; một trận riêng lẻ không thể có $1.10$ bàn. Kỳ vọng cũng không nhất thiết là giá trị có xác suất lớn nhất.

### 5.5. Phương sai và độ lệch chuẩn

**Variance** (phương sai), ký hiệu $\operatorname{Var}(X)$ hoặc $\sigma^2$, đo độ phân tán quanh kỳ vọng: $\operatorname{Var}(X)=E[(X-\mu)^2]=\sum_x (x-\mu)^2P(X=x)$. Bình phương làm sai khác âm và dương không triệt tiêu nhau. **Standard deviation** (độ lệch chuẩn), ký hiệu $\sigma$, là căn bậc hai phương sai và có cùng đơn vị với $X$.

Với ví dụ số bàn thắng, tính tay $E[X^2]=0^2(0.30)+1^2(0.40)+2^2(0.20)+3^2(0.10)=2.10$. Do đó $\operatorname{Var}(X)=2.10-(1.10)^2=0.89$ bàn bình phương, và $\sigma=\sqrt{0.89}\approx0.94$ bàn. Độ lệch chuẩn tóm tắt mức lệch điển hình quanh trung bình, không nói rằng mọi kết quả nằm trong một khoảng cố định.

### 5.6. Phân phối là toàn bộ bức tranh xác suất

| Đại lượng | Câu hỏi trả lời | Đơn vị |
|---|---|---|
| Kỳ vọng | Trung tâm có trọng số ở đâu? | Như biến $X$ |
| Phương sai | Các giá trị phân tán đến mức nào? | Bình phương đơn vị của $X$ |
| Độ lệch chuẩn | Độ phân tán điển hình theo đơn vị gốc? | Như biến $X$ |
| Một lần quan sát | Lần này giá trị nào đã xảy ra? | Như biến $X$ |

Phân phối xác suất cũng có thể được suy ra bằng cách chia không gian mẫu thành một nhóm đầy đủ $E_1,\ldots,E_n$: các sự kiện đôi một xung khắc và hợp của chúng là toàn bộ không gian mẫu. Khi đó, xác suất một sự kiện $A$ được tính bằng $P(A)=\sum_i P(E_i)P(A\mid E_i)$, gọi là công thức xác suất đầy đủ. Chẳng hạn một ví dụ minh họa dùng $A$: “bạn có người yêu”, với bốn nhóm $E_1$: đẹp trai và giàu, $E_2$: đẹp trai và nghèo, $E_3$: xấu trai và giàu, $E_4$: xấu trai và nghèo. Nếu bốn nhóm thật sự bao phủ và không chồng lấn, công thức là $P(A)=P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)+P(E_3)P(A\mid E_3)+P(E_4)P(A\mid E_4)$. Đây chỉ minh họa phép chia trường hợp, không phải kết luận thực tế hay mô hình đáng tin về con người.

## 6. Giải thích chi tiết

### 6.1. Từ sự kiện đến biến

Sự kiện là mệnh đề có thể đúng hoặc sai, như “đội ghi ít nhất hai bàn”. Biến ngẫu nhiên là đại lượng số, như $X$ là số bàn thắng. Ta có thể diễn tả sự kiện bằng biến: “ít nhất hai bàn” tương đương $X\geq2$. Nhờ vậy, xác suất sự kiện được đọc trực tiếp từ phân phối.

Khi xây dựng biến, hãy nêu rõ đại lượng đang đo, đơn vị và phạm vi phép thử. “Số bàn” cần xác định đội nào và trận nào; “thời gian” cần xác định mốc bắt đầu, kết thúc và đơn vị. Định nghĩa rõ giúp tránh gộp các đại lượng khác nhau vào cùng một ký hiệu.

> [!TIP] Mẹo kiểm tra
> Với bảng rời rạc, kiểm tra từng xác suất không âm và cộng tất cả lại. Nếu tổng không bằng $1$, bảng chưa phải phân phối hợp lệ hoặc còn thiếu khả năng.

### 6.2. Vì sao cần nhiều đặc trưng?

Hai phân phối có thể có cùng kỳ vọng nhưng khác độ phân tán. Một chỉ số trung tâm không thể hiện đầy đủ rủi ro hoặc độ bất định. Phương sai cho phép so sánh mức biến động về mặt toán học; độ lệch chuẩn dễ diễn giải hơn vì trở lại đơn vị gốc.

Kỳ vọng cũng không phải lời tiên đoán chính xác cho lần kế tiếp. Nó là trung bình có trọng số của mô hình. Nếu mô hình xác suất không phù hợp với tình huống, các đặc trưng tính từ mô hình cũng không đáng tin. Trong dữ liệu thực, ta thường ước lượng chúng từ mẫu; sự khác nhau giữa đại lượng lý thuyết và ước lượng mẫu sẽ được học ở các bài sau.

> [!WARNING] Cẩn thận đơn vị
> Phương sai có đơn vị bình phương, ví dụ bàn bình phương. Không diễn giải $0.89$ như số bàn; độ lệch chuẩn khoảng $0.94$ mới có đơn vị bàn.

### 6.3. Cầu nối với xác suất có điều kiện

Quy tắc nhân cho biết $P(A\cap B)=P(A)P(B\mid A)$; nếu $A$ và $B$ độc lập, công thức rút thành $P(A)P(B)$. Công thức xác suất đầy đủ cộng xác suất theo các trường hợp của một phân hoạch. Công thức Bayes đảo chiều điều kiện, suy ra $P(E_i\mid A)=P(A\mid E_i)P(E_i)/P(A)$ khi $P(A)>0$. Những công thức này giúp xác định xác suất trước khi lập phân phối; trọng tâm bài này là biểu diễn và tóm tắt phân phối sau đó.

## 7. Ví dụ minh họa

Dùng bảng số bàn thắng ở mục 5. Giả sử cần tính xác suất trận có ít nhất hai bàn, kỳ vọng và độ phân tán.

**Bước 1: Chuyển lời thành biến cố.** “Ít nhất hai” là $X\geq2$, gồm các giá trị $2$ và $3$ trong bảng.

**Bước 2: Cộng xác suất tương ứng.** $P(X\geq2)=P(X=2)+P(X=3)=0.20+0.10=0.30$. Ta cộng vì hai trường hợp không thể xảy ra đồng thời.

**Bước 3: Tính trung bình có trọng số.** $E[X]=1.10$ bàn, như đã tính bằng tổng các tích giá trị với xác suất.

**Bước 4: Tính độ phân tán.** Dùng $E[X^2]-E[X]^2=2.10-1.21=0.89$; lấy căn được độ lệch chuẩn khoảng $0.94$ bàn. Phương sai lớn hơn khi các giá trị xác suất đáng kể nằm xa kỳ vọng hơn.

## 8. Thực hành

Giả sử số đơn hàng một cửa hàng nhận trong một khoảng quan sát được mô hình hóa bằng biến rời rạc $Y$. Bảng giả định là: $P(Y=0)=0.25$, $P(Y=1)=0.50$, $P(Y=2)=0.25$.

- [ ] Kiểm tra bảng có thể là phân phối xác suất không.
- [ ] Tính $P(Y\geq1)$.
- [ ] Tính $E[Y]$, $\operatorname{Var}(Y)$ và độ lệch chuẩn.
- [ ] Viết một câu giải thích vì sao kỳ vọng không mô tả riêng một khoảng quan sát.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tổng xác suất là $0.25+0.50+0.25=1$, và mọi xác suất không âm nên bảng hợp lệ. $P(Y\geq1)=0.50+0.25=0.75$. Kỳ vọng là $0(0.25)+1(0.50)+2(0.25)=1$. Tính tay $E[Y^2]=0+0.50+1=1.50$, nên phương sai $1.50-1^2=0.50$ và độ lệch chuẩn $\sqrt{0.50}\approx0.71$. Một khoảng quan sát có thể cho $0$, $1$ hoặc $2$ đơn hàng; kỳ vọng $1$ là trung bình lý thuyết, không đảm bảo mọi khoảng đều có đúng một đơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm biến ngẫu nhiên với kết quả đã quan sát** — biến là đại lượng trước khi biết kết quả; quan sát là một giá trị cụ thể của nó.
- **Nhầm kỳ vọng với giá trị chắc chắn hoặc phổ biến nhất** — kỳ vọng là trung bình có trọng số, có thể không phải giá trị xuất hiện nhiều nhất.
- **Nhầm phương sai với độ lệch chuẩn** — phương sai dùng đơn vị bình phương; độ lệch chuẩn lấy căn để trở về đơn vị ban đầu.
- **Nhầm xác suất của các giá trị với xác suất của một khoảng** — muốn tính khoảng, cộng xác suất của mọi giá trị nằm trong khoảng đó.

## 10. Giải thích bằng lời của bạn

1. Biến ngẫu nhiên làm cầu nối giữa kết quả phép thử và con số như thế nào?
2. Bạn sẽ kiểm tra một bảng phân phối rời rạc hợp lệ bằng những điều kiện nào?
3. Kỳ vọng diễn tả điều gì, và điều gì nó không đảm bảo?
4. Vì sao độ lệch chuẩn dễ diễn giải hơn phương sai trong nhiều tình huống?

## 11. Câu hỏi ôn tập

### Câu 1

Biến ngẫu nhiên là gì?

A. Một quy tắc gán giá trị số cho kết quả phép thử ngẫu nhiên  
B. Một con số luôn thay đổi theo thời gian trong mọi phép thử  
C. Một xác suất được ghi sẵn trước khi đặt câu hỏi  
D. Một giá trị đã quan sát và không thể thay đổi  

**Đáp án:** A. **Giải thích:** Biến ngẫu nhiên ánh xạ kết quả thành số; các lựa chọn khác mô tả sai hoặc chỉ nói về một quan sát.

### Câu 2

Điều kiện nào là cần thiết để một bảng rời rạc là bảng phân phối xác suất hợp lệ?

A. Mọi giá trị của biến phải khác nhau đúng một đơn vị  
B. Các xác suất không âm và tổng xác suất bằng $1$  
C. Giá trị lớn nhất phải có xác suất lớn nhất  
D. Kỳ vọng phải bằng một giá trị có trong bảng  

**Đáp án:** B. **Giải thích:** Hai điều kiện kiểm tra cơ bản là không âm và tổng bằng $1$; các điều kiện còn lại không bắt buộc.

### Câu 3

Với phân phối $P(X=0)=0.30$, $P(X=1)=0.40$, $P(X=2)=0.20$, $P(X=3)=0.10$, kỳ vọng bằng bao nhiêu?

A. $0.30$  
B. $0.94$  
C. $1.10$  
D. $2.10$  

**Đáp án:** C. **Giải thích:** Tổng có trọng số là $0(0.30)+1(0.40)+2(0.20)+3(0.10)=1.10$.

### Câu 4

Trong cùng phân phối, xác suất $X\geq2$ là bao nhiêu?

A. $0.20$  
B. $0.70$  
C. $0.90$  
D. $0.30$  

**Đáp án:** D. **Giải thích:** Hai giá trị thỏa điều kiện là $2$ và $3$, nên cộng $0.20+0.10=0.30$.

### Câu 5

Chọn tất cả phát biểu đúng về phương sai và độ lệch chuẩn (chọn nhiều).

A. Độ lệch chuẩn là căn bậc hai không âm của phương sai.  
B. Phương sai luôn có cùng đơn vị với biến ban đầu.  
C. Phương sai đo độ phân tán quanh kỳ vọng bằng sai khác bình phương có trọng số.  
D. Độ lệch chuẩn bằng kỳ vọng của biến trong mọi phân phối.  

**Đáp án:** A, C. **Giải thích:** Độ lệch chuẩn là căn phương sai và phương sai dựa trên bình phương sai khác; đơn vị phương sai bị bình phương, còn độ lệch chuẩn không nhất thiết bằng kỳ vọng.

### Câu 6

Đúng hay sai: Một phân phối xác suất xác định kỳ vọng thì mọi lần quan sát đều phải bằng kỳ vọng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kỳ vọng là trung bình có trọng số của phân phối, không phải kết quả bắt buộc của từng lần thử.

### Câu 7

Nêu ngắn gọn điểm khác nhau giữa biến rời rạc và biến liên tục, kèm một ví dụ mỗi loại.

**Đáp án:** Biến rời rạc nhận các giá trị có thể liệt kê, như số bàn thắng; biến liên tục có thể nhận giá trị trên một khoảng, như thời gian chờ.

## 12. Tóm tắt kiến thức

- Biến ngẫu nhiên gán số cho kết quả của phép thử; một quan sát là một giá trị cụ thể của biến.
- Bảng phân phối rời rạc liệt kê giá trị và xác suất; xác suất không âm và tổng bằng $1$.
- Kỳ vọng là trung bình có trọng số xác suất, không phải cam kết cho lần thử tiếp theo.
- Phương sai đo độ phân tán quanh kỳ vọng theo đơn vị bình phương; độ lệch chuẩn là căn phương sai và dùng đơn vị gốc.
- Có thể cộng xác suất các giá trị phù hợp để tính xác suất biến cố dạng khoảng rời rạc.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Essential Math for Data Science; biến ngẫu nhiên và phân phối xác suất.

## 14. Bài học tiếp theo

Đọc [Phân phối rời rạc và liên tục thường gặp](./02-phan-phoi-roi-rac-va-lien-tuc-thuong-gap.md) để nhận diện các họ phân phối chuẩn và biết khi nào chúng phù hợp.
