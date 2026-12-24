---
id: "mathai--07"
title: "Phân phối rời rạc và liên tục thường gặp"
description: "Phân biệt phân phối rời rạc và liên tục, đọc hàm khối lượng, mật độ và phân phối tích lũy, rồi chọn đặc trưng mô tả phù hợp."
order: 2
duration: 28
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "phân-phối", "biến-ngẫu-nhiên"]
objectives:
  - "Phân biệt biến rời rạc và biến liên tục qua tập giá trị có thể nhận."
  - "Giải thích hàm khối lượng, hàm mật độ và hàm phân phối tích lũy."
  - "Tính kỳ vọng, phương sai, độ lệch chuẩn và xác định trung vị, mốt, tứ phân vị trong ví dụ đơn giản."
  - "So sánh ý nghĩa của trung bình, trung vị và mốt khi mô tả dữ liệu."
prerequisites:
  - "Biến ngẫu nhiên, bảng phân phối và các đặc trưng mô tả"
assessment: true
---

# Phân phối rời rạc và liên tục thường gặp
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách biểu diễn xác suất cho biến rời rạc và liên tục, cùng những đặc trưng giúp tóm tắt vị trí và độ phân tán. Các phân biệt này là nền tảng để chọn mô hình xác suất phù hợp với dữ liệu.

## 1. Tổng quan

Ở bài [Biến ngẫu nhiên, bảng phân phối và các đặc trưng mô tả](./01-bien-ngau-nhien-bang-phan-phoi-va-cac-dac-trung-mo.md), ta đã xem biến ngẫu nhiên như một cách gán số cho kết quả ngẫu nhiên. Bài này đi sâu vào hai dạng phân phối: rời rạc, khi các giá trị có thể liệt kê, và liên tục, khi giá trị nằm trên một khoảng. Ta sẽ phân biệt cách gán xác suất cho từng dạng và cách dùng các thước đo mô tả. Hiểu đúng loại phân phối giúp tránh diễn giải sai xác suất và dữ liệu.

## 2. Mục tiêu học tập

- [ ] Phân biệt biến rời rạc và biến liên tục qua tập giá trị có thể nhận.
- [ ] Giải thích hàm khối lượng, hàm mật độ và hàm phân phối tích lũy.
- [ ] Tính kỳ vọng, phương sai, độ lệch chuẩn và xác định trung vị, mốt, tứ phân vị trong ví dụ đơn giản.
- [ ] So sánh ý nghĩa của trung bình, trung vị và mốt khi mô tả dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ xác suất của các kết quả rời rạc không âm và tổng bằng 1; kỳ vọng là trung bình có trọng số theo xác suất. Phương sai đo mức độ lệch quanh kỳ vọng, còn độ lệch chuẩn là căn bậc hai của phương sai.

## 4. Thử đoán trước

1. Nếu số bàn thắng là 0, 1, 2 hoặc 3, biến này rời rạc hay liên tục?
2. Với một biến liên tục, xác suất nhận đúng một điểm như 2 chính xác thường bằng bao nhiêu?
3. Trong dữ liệu có một giá trị rất lớn khác thường, trung bình hay trung vị thường bị kéo mạnh hơn?

## 5. Kiến thức cốt lõi

### 5.1. Phân phối xác suất và hai loại biến

**Probability distribution** (phân phối xác suất) mô tả các giá trị biến ngẫu nhiên có thể nhận cùng khả năng tương ứng. **Discrete random variable** (biến ngẫu nhiên rời rạc) có tập giá trị hữu hạn hoặc đếm được, như số lỗi trong một lô. **Continuous random variable** (biến ngẫu nhiên liên tục) có thể nhận mọi giá trị trong một khoảng, như thời gian chờ được đo liên tục.

Một bảng minh họa trong tài liệu khóa học cho biến $X$ là số bàn thắng của một đội trong trận đấu, với các giá trị 0, 1, 2, 3 và xác suất lần lượt 0.15, 0.4, 0.3, 0.15. Tổng xác suất bằng 1. Ví dụ này minh họa phân phối rời rạc: mỗi giá trị có xác suất riêng.

### 5.2. Hàm khối lượng và hàm mật độ

**Probability mass function (PMF)** (hàm khối lượng xác suất) áp dụng cho biến rời rạc: $p(x)=P(X=x)$. Mỗi xác suất nằm tại một giá trị; các giá trị có thể xảy ra có tổng xác suất bằng 1.

**Probability density function (PDF)** (hàm mật độ xác suất) áp dụng cho biến liên tục. Mật độ không phải xác suất tại một điểm. Xác suất một khoảng được tính bằng diện tích dưới đường mật độ trên khoảng ấy. Với biến liên tục, $P(X=a)=0$ tại một điểm đơn lẻ; điều đó không có nghĩa là biến không thể rơi vào vùng quanh điểm đó.

### 5.3. Hàm phân phối tích lũy

**Cumulative distribution function (CDF)** (hàm phân phối tích lũy) được định nghĩa là $F(x)=P(Xle x)$. CDF cộng dồn xác suất từ phía dưới đến $x$, dùng được cho cả biến rời rạc lẫn liên tục. Với biến rời rạc, đồ thị thường nhảy tại các giá trị có xác suất; với biến liên tục, CDF thường tăng liên tục.

| Khía cạnh | Biến rời rạc | Biến liên tục |
|---|---|---|
| Giá trị | Liệt kê hoặc đếm được | Trải trên khoảng |
| Biểu diễn cơ bản | PMF: $P(X=x)$ | PDF: mật độ |
| Xác suất khoảng | Cộng xác suất các điểm thuộc khoảng | Diện tích dưới mật độ |
| CDF | Tổng xác suất đến $x$ | Tích phân mật độ đến $x$ |

### 5.4. Kỳ vọng và phương sai

**Expectation** (kỳ vọng) là trung bình dài hạn theo phân phối. Với biến rời rạc, $E[X]=sum_x x p(x)$; với biến liên tục, $E[X]=int x f(x),dx$. Kỳ vọng không nhất thiết là một giá trị thường xuất hiện hoặc một kết quả có thể xảy ra.

**Variance** (phương sai) đo độ phân tán quanh kỳ vọng: $Var(X)=E[(X-mu)^2]$, trong đó $mu=E[X]$. Công thức tính nhanh tương đương là $E[X^2]-mu^2$. **Standard deviation** (độ lệch chuẩn) là $sigma=sqrt{Var(X)}$, nên có cùng đơn vị với biến ban đầu.

### 5.5. Mốt, trung vị và tứ phân vị

**Mode** (mốt) là giá trị có tần suất hoặc xác suất cao nhất. **Median** (trung vị) chia dữ liệu đã sắp xếp thành hai nửa: khoảng một nửa quan sát không lớn hơn nó và một nửa không nhỏ hơn nó. **Quartiles** (tứ phân vị) chia dữ liệu đã sắp xếp thành bốn phần, thường ký hiệu $Q_1$, $Q_2$, $Q_3$, với $Q_2$ là trung vị. Quy ước tính tứ phân vị có thể khác nhau ở mẫu nhỏ.

## 6. Giải thích chi tiết

PMF đặt “khối xác suất” lên từng điểm, nên ta có thể hỏi xác suất đúng một giá trị. PDF thì mô tả mật độ: vùng có đường cao hơn có thể chứa xác suất lớn hơn nếu độ rộng tương đương, nhưng xác suất thật là diện tích. CDF trả lời câu hỏi tích lũy, chẳng hạn xác suất biến không vượt quá một ngưỡng. CDF không giảm và tiến từ 0 đến 1.

Kỳ vọng mô tả tâm theo trọng số xác suất, còn phương sai và độ lệch chuẩn mô tả độ lan rộng quanh tâm. Trung bình, trung vị và mốt cung cấp những góc nhìn khác nhau: trung bình dùng mọi giá trị và nhạy với ngoại lệ; trung vị dựa vào thứ tự và thường vững hơn; mốt chỉ ra giá trị phổ biến nhất.

> [!TIP] Chọn thước đo
> Nếu dữ liệu lệch hoặc có ngoại lệ, hãy xem trung vị cùng tứ phân vị. Nếu cần một tâm có tính đến mọi giá trị, dùng trung bình và báo thêm độ lệch chuẩn.

> [!WARNING] Mật độ không phải xác suất
> Giá trị PDF tại một điểm có thể lớn hơn 1. Điều kiện chuẩn hóa là diện tích toàn bộ dưới đường mật độ bằng 1, không phải từng chiều cao đều là xác suất.

> [!NOTE] Biên của khoảng
> Với biến liên tục, đưa hay không đưa một đầu mút vào khoảng không làm thay đổi xác suất. Với biến rời rạc, việc này có thể làm thay đổi xác suất vì đầu mút có thể mang khối xác suất.

## 7. Ví dụ minh họa

Giả sử số bàn thắng $X$ có bảng xác suất: $P(X=0)=0.15$, $P(X=1)=0.4$, $P(X=2)=0.3$, $P(X=3)=0.15$.

1. Kiểm tra tổng: $0.15+0.4+0.3+0.15=1$, nên đây là bảng phân phối hợp lệ.
2. Tính kỳ vọng: $E[X]=0(0.15)+1(0.4)+2(0.3)+3(0.15)=1.45$ bàn (tính tay). Đây là trung bình dài hạn, không khẳng định trận cụ thể có 1.45 bàn.
3. Tính $E[X^2]=0+1(0.4)+4(0.3)+9(0.15)=2.95$. Do đó $Var(X)=2.95-(1.45)^2=0.8475$, và độ lệch chuẩn là $sqrt{0.8475}approx0.92$ bàn (đều tính tay).
4. Mốt là 1 vì xác suất tại 1 lớn nhất. CDF tại 1 là $P(Xle1)=0.15+0.4=0.55$.

## 8. Thực hành

Một biến rời rạc $Y$ có $P(Y=0)=0.2$, $P(Y=1)=0.5$, $P(Y=2)=0.3$. Hãy xác định kỳ vọng, phương sai, độ lệch chuẩn, mốt và $P(Yle1)$.

- [ ] Kiểm tra tổng xác suất.
- [ ] Tính $E[Y]$ và $E[Y^2]$.
- [ ] Dùng $Var(Y)=E[Y^2]-E[Y]^2$ rồi lấy căn để có độ lệch chuẩn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tổng xác suất là 1. $E[Y]=0(0.2)+1(0.5)+2(0.3)=1.1$. $E[Y^2]=0+0.5+1.2=1.7$, nên phương sai là $1.7-1.1^2=0.49$ và độ lệch chuẩn là $0.7$ (tính tay). Mốt là 1; $P(Yle1)=0.2+0.5=0.7$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm PMF với PDF** — PMF cho xác suất tại điểm rời rạc; PDF là mật độ, cần diện tích để ra xác suất.
- **Nhầm mật độ với xác suất** — chiều cao PDF không phải xác suất; xác suất nằm trên một khoảng là diện tích.
- **Nhầm kỳ vọng với kết quả chắc chắn** — kỳ vọng là trung bình theo phân phối, có thể không nằm trong tập giá trị có thể nhận.
- **Nhầm trung bình với trung vị** — trung bình cộng giá trị, trung vị lấy vị trí giữa sau khi sắp xếp.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng ví dụ của bạn thế nào là biến rời rạc.
2. Vì sao PDF tại một điểm không được đọc như xác suất?
3. Kỳ vọng và độ lệch chuẩn cùng cho biết những khía cạnh nào?
4. Khi nào trung vị hữu ích hơn trung bình?

## 11. Câu hỏi ôn tập

### Câu 1

Số lỗi được đếm trong một gói hàng là 0, 1, 2 hoặc hơn. Biến này thuộc loại nào?

A. Biến rời rạc  
B. Biến liên tục  
C. Hàm phân phối tích lũy  
D. Mật độ xác suất  

**Đáp án:** A. **Giải thích:** Số lỗi là đại lượng đếm được; B là đại lượng trên khoảng, C và D là hàm mô tả phân phối.

### Câu 2

Đại lượng nào được dùng để tính xác suất một khoảng của biến liên tục?

A. Giá trị mốt tại đầu khoảng  
B. Diện tích dưới PDF trên khoảng  
C. Chiều cao PDF tại một điểm  
D. Trung vị của khoảng  

**Đáp án:** B. **Giải thích:** Xác suất khoảng bằng diện tích dưới mật độ; chiều cao tại điểm không phải xác suất.

### Câu 3

CDF của $X$ tại $x$ biểu thị điều gì?

A. $P(X=x)$ với mọi loại biến  
B. Độ lệch chuẩn đến $x$  
C. $P(Xle x)$  
D. Giá trị lớn nhất của mật độ  

**Đáp án:** C. **Giải thích:** CDF được định nghĩa là xác suất tích lũy đến $x$.

### Câu 4

Với một biến liên tục có PDF hợp lệ, nhận định nào sau đây đúng? (chọn nhiều)

A. Tổng diện tích dưới PDF trên toàn miền bằng 1  
B. PDF tại mỗi điểm luôn là xác suất  
C. Xác suất tại đúng một điểm bằng 0  
D. Xác suất trên một khoảng có thể tính bằng diện tích  

**Đáp án:** A, C, D. **Giải thích:** PDF chuẩn hóa bằng diện tích 1; xác suất một điểm đơn lẻ bằng 0; xác suất khoảng là diện tích. B nhầm mật độ với xác suất.

### Câu 5

Đúng hay sai: Độ lệch chuẩn có cùng đơn vị với biến ngẫu nhiên ban đầu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Độ lệch chuẩn là căn phương sai nên đơn vị trở về đơn vị ban đầu.

### Câu 6

Một bảng rời rạc có xác suất tại các giá trị bằng 0.2, 0.5 và 0.3. Giá trị nào là mốt?

A. Giá trị có xác suất 0.2  
B. Giá trị có xác suất 0.3  
C. Mọi giá trị như nhau  
D. Giá trị có xác suất 0.5  

**Đáp án:** D. **Giải thích:** Mốt là giá trị có xác suất lớn nhất; trong ba xác suất đã cho, 0.5 lớn nhất.

### Câu 7

Nêu ngắn gọn sự khác nhau giữa trung bình và trung vị khi dữ liệu có một ngoại lệ rất lớn.

**Đáp án:** Trung bình thường bị kéo về phía ngoại lệ vì dùng độ lớn của mọi giá trị. Trung vị dựa trên thứ tự nên thường ít bị ảnh hưởng hơn.

## 12. Tóm tắt kiến thức

- Phân phối xác suất ghép các giá trị có thể nhận với khả năng tương ứng.
- PMF dùng cho biến rời rạc; PDF dùng cho biến liên tục và xác suất khoảng là diện tích.
- CDF là $P(Xle x)$, áp dụng cho cả hai loại biến.
- Kỳ vọng mô tả tâm; phương sai và độ lệch chuẩn mô tả độ phân tán.
- Mốt, trung vị, tứ phân vị tóm tắt độ phổ biến và vị trí; trung vị thường vững hơn trước ngoại lệ.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Probability distributions
- Descriptive statistics

## 14. Bài học tiếp theo

Tiếp tục với [Định lý giới hạn trung tâm và phân phối đồng thời](./03-dinh-ly-gioi-han-trung-tam-va-phan-phoi-dong-thoi.md) để hiểu hành vi của tổng và mối liên hệ giữa nhiều biến ngẫu nhiên.
