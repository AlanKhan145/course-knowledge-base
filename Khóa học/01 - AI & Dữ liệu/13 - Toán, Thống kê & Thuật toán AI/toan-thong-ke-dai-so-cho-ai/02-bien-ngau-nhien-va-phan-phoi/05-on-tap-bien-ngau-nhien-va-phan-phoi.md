---
id: "mathai--10"
title: "Ôn tập: Biến ngẫu nhiên và phân phối"
description: "Hệ thống hóa cách mô tả biến ngẫu nhiên, chọn phân phối phù hợp và diễn giải các đặc trưng xác suất."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "biến-ngẫu-nhiên", "phân-phối"]
objectives:
  - "Phân biệt biến ngẫu nhiên rời rạc và liên tục cùng hàm mô tả phù hợp."
  - "Giải thích kỳ vọng, phương sai, độ lệch chuẩn, trung vị, mốt và tứ phân vị."
  - "So sánh các phân phối thông dụng và chọn mô hình phù hợp với tình huống."
  - "Vận dụng quy tắc xác suất toàn phần và Bayes trong tình huống đơn giản."
prerequisites:
  - "Lấy mẫu và sai số chuẩn"
assessment: true
---

# Ôn tập: Biến ngẫu nhiên và phân phối

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối cách biểu diễn biến ngẫu nhiên với các phân phối và đặc trưng mô tả. Nắm được mối liên hệ giúp bạn chọn mô hình hợp lý trước khi tính toán hoặc suy luận từ dữ liệu.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ việc gán giá trị số cho kết quả ngẫu nhiên, rồi mô tả xác suất bằng bảng hoặc hàm. Bạn đã gặp kỳ vọng, phương sai, độ lệch chuẩn, trung vị, mốt và tứ phân vị; tiếp đó là các phân phối thường dùng như Bernoulli, nhị thức, Poisson và mũ. Module cũng nối phân phối với phân phối đồng thời, định lý giới hạn trung tâm, lấy mẫu và sai số chuẩn.

Bài ôn tập giúp bạn nhìn toàn cảnh: loại biến quyết định cách mô tả xác suất; cấu trúc tình huống gợi ý phân phối; đặc trưng tóm tắt những mặt khác nhau của dữ liệu. Phần kiểm tra yêu cầu nhận dạng, giải thích và tính toán nhỏ, không cần phần mềm.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Phân biệt biến rời rạc và liên tục, đồng thời chọn hàm xác suất thích hợp.
- [ ] Diễn giải các đặc trưng trung tâm và độ phân tán của biến ngẫu nhiên.
- [ ] So sánh phân phối đều, Bernoulli, nhị thức, Poisson và mũ.
- [ ] Vận dụng xác suất toàn phần, Bayes và sai số chuẩn trong câu hỏi cơ bản.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn nên xem lại [Biến ngẫu nhiên, bảng phân phối và các đặc trưng mô tả](./01-bien-ngau-nhien-bang-phan-phoi-va-cac-dac-trung-mo.md) để nhớ cách tính các đặc trưng; [Phân phối rời rạc và liên tục thường gặp](./02-phan-phoi-roi-rac-va-lien-tuc-thuong-gap.md) để nhận diện mô hình; và [Định lý giới hạn trung tâm và phân phối đồng thời](./03-dinh-ly-gioi-han-trung-tam-va-phan-phoi-dong-thoi.md) để nối các biến với nhau. Bài trước là [Lấy mẫu và sai số chuẩn](./04-lay-mau-va-sai-so-chuan.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Biến ngẫu nhiên"] --> B["Rời rạc hoặc liên tục"]
 B --> C["PMF hoặc PDF"]
 C --> D["CDF"]
 A --> E["Kỳ vọng và trung vị"]
 A --> F["Phương sai và độ lệch chuẩn"]
 B --> G["Phân phối thường gặp"]
 G --> H["Bernoulli và nhị thức"]
 G --> I["Poisson và mũ"]
 G --> J["Lấy mẫu và sai số chuẩn"]
```

Biến ngẫu nhiên chuyển kết quả của một phép thử thành giá trị số. Với biến rời rạc, hàm khối lượng xác suất gán xác suất cho từng giá trị; với biến liên tục, hàm mật độ mô tả xác suất trên khoảng. Hàm phân phối tích lũy cho biết xác suất biến không vượt quá một ngưỡng. Kỳ vọng và các phân vị tóm tắt vị trí, còn phương sai và độ lệch chuẩn mô tả độ phân tán. Phân phối phù hợp phụ thuộc vào điều ta đếm, khoảng thời gian xét và giả định của tình huống.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Random variable** (biến ngẫu nhiên) | Quy tắc gán một số cho mỗi kết quả của phép thử ngẫu nhiên. | $X$ là số bàn thắng của một đội trong trận. |
| **Probability distribution table** (bảng phân phối xác suất) | Bảng liệt kê giá trị có thể có và xác suất tương ứng của biến rời rạc. Tổng các xác suất bằng 1. | Với $X=0,1,2,3$, xác suất lần lượt là $0.15,0.4,0.3,0.15$ theo tài liệu khóa học. |
| **Probability distribution** (phân phối xác suất) | Mô tả đầy đủ cách xác suất được gán cho các giá trị của biến. | Có thể được biểu diễn bằng bảng, hàm khối lượng hoặc hàm mật độ. |
| **Probability mass function** (hàm khối lượng xác suất, PMF) | Với biến rời rạc, $p(x)=P(X=x)$; tổng PMF trên mọi giá trị khả dĩ bằng 1. | Bảng xác suất cho từng số bàn thắng là PMF dạng bảng. |
| **Probability density function** (hàm mật độ xác suất, PDF) | Với biến liên tục, mật độ không phải xác suất tại một điểm; xác suất trên khoảng là diện tích dưới đường mật độ. | Chiều cao của mật độ tại một giá trị không trực tiếp là xác suất điểm đó. |
| **Cumulative distribution function** (hàm phân phối tích lũy, CDF) | $F(x)=P(X\leq x)$, dùng được cho biến rời rạc và liên tục. | $F(2)$ là xác suất biến nhận giá trị không quá 2. |
| **Expectation** (kỳ vọng) | Trung bình có trọng số theo xác suất của biến; có thể hiểu là trung bình dài hạn qua nhiều lần lặp. | Với biến rời rạc, $E[X]=\sum_x xP(X=x)$. |
| **Variance** (phương sai) | Kỳ vọng của bình phương độ lệch so với kỳ vọng, đo độ phân tán theo đơn vị bình phương. | $\operatorname{Var}(X)=E[(X-E[X])^2]$. |
| **Standard deviation** (độ lệch chuẩn) | Căn bậc hai của phương sai, đo độ phân tán cùng đơn vị với biến. | $\sigma=\sqrt{\operatorname{Var}(X)}$. |
| **Median** (trung vị) | Giá trị phân chia dữ liệu sao cho ít nhất một nửa quan sát ở mỗi phía theo định nghĩa phân vị. | Trung vị ít bị kéo bởi một giá trị cực lớn hơn trung bình. |
| **Mode** (mốt) | Giá trị hoặc nhóm giá trị có tần suất cao nhất; trong phân phối rời rạc thường là giá trị có xác suất lớn nhất. | Một PMF có mốt tại giá trị có cột xác suất cao nhất. |
| **Quartiles** (tứ phân vị) | Các mốc chia dữ liệu đã sắp thứ tự thành bốn phần, thường gồm $Q_1$, trung vị $Q_2$ và $Q_3$. | Khoảng giữa $Q_1$ và $Q_3$ bao phủ nửa giữa dữ liệu. |
| **Uniform distribution** (phân phối đều) | Các kết quả trong tập hữu hạn có xác suất bằng nhau ở dạng rời rạc; dạng liên tục có mật độ không đổi trên một khoảng. | Một trong nhiều kết quả đối xứng có thể được mô hình hóa đều nếu giả định phù hợp. |
| **Bernoulli distribution** (phân phối Bernoulli) | Mô tả một phép thử có hai kết quả, thường mã hóa thành thành công 1 và thất bại 0, với xác suất thành công $p$. | Ghi nhận một lần một yêu cầu có chuyển đổi hay không. |
| **Binomial distribution** (phân phối nhị thức) | Mô tả số lần thành công trong $n$ phép thử Bernoulli độc lập, cùng xác suất thành công $p$. | Đếm số lần thành công trong một số lần thử cố định. |
| **Poisson distribution** (phân phối Poisson) | Mô hình hóa số lần sự kiện xảy ra trong một khoảng cố định khi tốc độ trung bình ổn định và các lần xảy ra phù hợp giả định mô hình. | Đếm số tai nạn trong một khoảng thời gian hoặc vùng xét. |
| **Exponential distribution** (phân phối mũ) | Mô hình hóa thời gian chờ giữa các sự kiện của quá trình Poisson với tốc độ trung bình $\lambda$ mỗi đơn vị thời gian. | Thời gian chờ đến sự kiện tiếp theo trong mô hình phù hợp. |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Các ngưỡng kiểu $n>20, p<0.05$ hoặc $n>100, p<0.10$ chỉ là quy tắc kinh nghiệm cho một số xấp xỉ nhị thức bằng Poisson, không phải định nghĩa hay điều kiện phổ quát. Cần kiểm tra giả định và độ phù hợp của xấp xỉ trong bài toán cụ thể.

**Phân phối và đặc trưng:** Bernoulli là một phép thử; nhị thức gộp số thành công trong $n$ phép thử. Poisson đếm số sự kiện trong khoảng; phân phối mũ mô tả thời gian chờ giữa các sự kiện trong mô hình Poisson. Trung bình, trung vị và mốt có thể khác nhau, nhất là khi phân phối lệch hoặc có ngoại lệ. Với biến liên tục, xác suất chính xác tại một điểm bằng 0; điều đó không có nghĩa điểm ấy không thể xuất hiện trong mẫu đo.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

### Ví dụ 1: Nhận diện mô hình đếm

Giả sử một nhóm cố định thực hiện $n$ lượt thử độc lập, mỗi lượt có cùng xác suất thành công $p$, và cần đếm tổng số lượt thành công. Đây là nhị thức vì số lượt được cố định, kết quả mỗi lượt là thành công/thất bại và xác suất giữ nguyên. Bernoulli chỉ mô tả một lượt; Poisson thường dùng để đếm sự kiện trong khoảng với tốc độ trung bình; phân phối mũ mô tả thời gian chờ nên các lựa chọn đó không khớp.

### Ví dụ 2: Tính kỳ vọng từ bảng

Theo tài liệu khóa học, số bàn thắng $X$ có các giá trị $0,1,2,3$ với xác suất tương ứng $0.15,0.4,0.3,0.15$. Tính tay:

$$E[X]=0(0.15)+1(0.4)+2(0.3)+3(0.15)=1.45.$$

Kỳ vọng là trung bình có trọng số, không nhất thiết là một giá trị quan sát chắc chắn. Cộng các xác suất được $1$, nên bảng hợp lệ; lấy trung bình không trọng số của bốn số sẽ bỏ qua xác suất và không phải kỳ vọng.

### Ví dụ 3: Phân biệt Poisson và mũ

Giả sử cần mô hình hóa số sự kiện xảy ra trong một khoảng thời gian đã định, với tốc độ trung bình ổn định. Biến đếm phù hợp với Poisson; nếu câu hỏi chuyển sang thời gian chờ đến lần xảy ra kế tiếp, phân phối mũ mới là lựa chọn tương ứng. Không chọn nhị thức trừ khi có số lượt thử cố định và mỗi lượt có hai kết quả theo các giả định của nhị thức.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **PMF và PDF:** PMF gán xác suất cho từng giá trị rời rạc; PDF là mật độ, phải lấy diện tích trên khoảng để có xác suất.
- **PDF và CDF:** PDF mô tả mật độ; CDF là xác suất tích lũy đến ngưỡng, không phải mật độ.
- **Kỳ vọng và kết quả chắc chắn:** kỳ vọng là trung bình lý thuyết dài hạn, không đảm bảo một lượt thử cho đúng giá trị ấy.
- **Phương sai và độ lệch chuẩn:** phương sai dùng đơn vị bình phương; độ lệch chuẩn trở về đơn vị ban đầu.
- **Bernoulli và nhị thức:** Bernoulli là một lần thử hai kết quả; nhị thức đếm thành công qua nhiều lần thử độc lập cùng xác suất.
- **Poisson và mũ:** Poisson đếm số lần xảy ra; mũ mô hình hóa thời gian chờ giữa các lần.
- **Độc lập và xung khắc:** độc lập là việc biết sự kiện này không làm thay đổi xác suất sự kiện kia; xung khắc nghĩa là không thể cùng xảy ra. Hai sự kiện có xác suất dương mà xung khắc thì không độc lập.
- **Nhóm đầy đủ và nhóm tùy ý:** các sự kiện $E_1,\ldots,E_n$ tạo nhóm đầy đủ khi đôi một xung khắc và hợp của chúng là toàn bộ không gian mẫu.
- **Xác suất toàn phần và Bayes:** xác suất toàn phần ghép xác suất theo các trường hợp; Bayes đảo chiều điều kiện để cập nhật xác suất trường hợp sau khi biết kết quả.
- **Tương quan và độc lập:** tương quan bằng 0 không nói chung chứng minh hai biến độc lập.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Đại lượng nào mô tả số lần một sự kiện thành công trong một số lượt thử cố định, độc lập và cùng xác suất thành công?

A. Phân phối nhị thức  
B. Phân phối mũ  
C. Phân phối đều liên tục  
D. Phân phối Poisson  

**Đáp án:** A. **Giải thích:** Nhị thức đếm số thành công qua $n$ phép thử Bernoulli. Phân phối mũ mô tả thời gian chờ; đều yêu cầu xác suất hoặc mật độ đều; Poisson thường đếm sự kiện theo khoảng với tốc độ trung bình.

### Câu 2

Với biến liên tục có hàm mật độ $f$, xác suất $P(a<X\leq b)$ được hiểu như thế nào?

A. Bằng giá trị $f(a)$ tại đầu khoảng  
B. Bằng diện tích dưới đường mật độ từ $a$ đến $b$  
C. Luôn bằng mật độ lớn nhất nhân $b-a$  
D. Bằng 1 vì biến liên tục nhận vô hạn giá trị  

**Đáp án:** B. **Giải thích:** Xác suất trên khoảng là tích phân của mật độ trên khoảng đó. Mật độ tại một điểm không phải xác suất; phép tính C hoặc D không đúng nói chung.

### Câu 3

Một phân phối rời rạc có $P(X=x)$ được mô tả trực tiếp cho từng giá trị $x$. Tên hàm phù hợp là gì?

A. Hàm phân phối tích lũy  
B. Hàm mật độ xác suất  
C. Hàm khối lượng xác suất  
D. Hàm sai số chuẩn  

**Đáp án:** C. **Giải thích:** PMF gán xác suất cho từng giá trị rời rạc. CDF cộng dồn xác suất; PDF áp dụng cho biến liên tục; sai số chuẩn mô tả độ biến thiên của một ước lượng.

### Câu 4

Trong bảng phân phối số bàn thắng $X$, các giá trị $0,1,2,3$ có xác suất lần lượt $0.15,0.4,0.3,0.15$. Kỳ vọng bằng bao nhiêu?

A. $1.00$  
B. $1.30$  
C. $1.35$  
D. $1.45$  

**Đáp án:** D. **Giải thích:** Tính tay: $0(0.15)+1(0.4)+2(0.3)+3(0.15)=1.45$. $1.00$ là trung bình không trọng số của các giá trị; hai số còn lại không bằng tổng có trọng số.

### Câu 5

Đại lượng nào đo độ phân tán nhưng có cùng đơn vị với biến ngẫu nhiên ban đầu?

A. Độ lệch chuẩn  
B. Phương sai  
C. Kỳ vọng  
D. Mốt  

**Đáp án:** A. **Giải thích:** Độ lệch chuẩn là căn bậc hai của phương sai nên cùng đơn vị với biến. Phương sai có đơn vị bình phương; kỳ vọng và mốt là đặc trưng vị trí.

### Câu 6

Giả sử cần mô hình hóa số tai nạn xe cộ trong một khoảng thời gian, với tốc độ trung bình ổn định. Mô hình nào thường được cân nhắc?

A. Bernoulli  
B. Poisson  
C. Mũ  
D. Nhị thức  

**Đáp án:** B. **Giải thích:** Poisson mô tả số sự kiện xảy ra trong một khoảng khi giả định phù hợp. Bernoulli là một phép thử hai kết quả; mũ mô tả thời gian chờ; nhị thức cần số lượt thử cố định.

### Câu 7

Giả sử một quy trình có số sự kiện tuân theo mô hình Poisson với tốc độ trung bình ổn định. Cần mô tả thời gian chờ giữa các sự kiện liên tiếp. Phân phối nào tương ứng?

A. Nhị thức  
B. Bernoulli  
C. Mũ  
D. Đều rời rạc  

**Đáp án:** C. **Giải thích:** Phân phối mũ mô hình hóa thời gian chờ giữa các sự kiện trong quá trình Poisson phù hợp. Nhị thức và Bernoulli liên quan số thành công trong phép thử; đều rời rạc không mô tả thời gian chờ theo giả định này.

### Câu 8

Những tính chất nào xác định một nhóm đầy đủ $E_1,\ldots,E_n$ của không gian mẫu? (chọn nhiều)

A. Các sự kiện đôi một xung khắc  
B. Mọi sự kiện đều có xác suất bằng nhau  
C. Hợp của chúng bằng không gian mẫu  
D. Mọi cặp sự kiện đều độc lập  

**Đáp án:** A, C. **Giải thích:** Một nhóm đầy đủ bao phủ toàn bộ không gian mẫu và các trường hợp loại trừ nhau từng đôi. Xác suất bằng nhau hay độc lập không phải điều kiện định nghĩa.

### Câu 9

Định lý nhân xác suất cho hai sự kiện bất kỳ $A$ và $B$ được viết thế nào?

A. $P(A\cap B)=P(A)+P(B)$  
B. $P(A\cap B)=P(A\mid B)P(B)$  
C. $P(A\cap B)=P(A)P(B)$ trong mọi trường hợp  
D. $P(A\cup B)=P(A\mid B)P(B)$  

**Đáp án:** B. **Giải thích:** Dạng tổng quát là $P(A\cap B)=P(A\mid B)P(B)$ (hoặc $P(B\mid A)P(A)$). Tích $P(A)P(B)$ chỉ dùng khi độc lập; cộng xác suất không cho giao nói chung; phương án D không phải quy tắc hợp.

### Câu 10

Khi $A$ và $B$ độc lập, công thức nào đúng?

A. $P(A\cap B)=P(A)+P(B)$  
B. $P(A\mid B)=0$  
C. $P(A\cup B)=P(A)P(B)$  
D. $P(A\cap B)=P(A)P(B)$  

**Đáp án:** D. **Giải thích:** Độc lập cho phép nhân xác suất biên để tính giao. Cộng xác suất không tính giao; xác suất có điều kiện không mặc định bằng 0; tích cũng không phải công thức hợp.

### Câu 11

Giả sử các trường hợp $E_1,\ldots,E_n$ tạo thành nhóm đầy đủ. Muốn tính $P(A)$ bằng cách xét từng trường hợp, công thức nào phù hợp?

A. $P(A)=\sum_i P(E_i)P(A\mid E_i)$  
B. $P(A)=\sum_i P(A\mid E_i)$  
C. $P(A)=P(A\mid E_1)P(E_1)$ duy nhất  
D. $P(A)=\prod_i P(E_i)$  

**Đáp án:** A. **Giải thích:** Xác suất toàn phần cộng xác suất của $A$ qua từng trường hợp, mỗi xác suất có điều kiện được cân theo xác suất trường hợp. B bỏ trọng số; C bỏ các trường hợp còn lại; D là tích không có ý nghĩa cho công thức này.

### Câu 12

Sau khi biết sự kiện $A$ đã xảy ra, cần cập nhật xác suất của một trường hợp $E_i$. Công thức nào thực hiện việc đảo điều kiện?

A. Quy tắc cộng  
B. Công thức Bayes  
C. Công thức phương sai  
D. Công thức độ lệch chuẩn  

**Đáp án:** B. **Giải thích:** Bayes tính $P(E_i\mid A)$ từ xác suất trước đó và khả năng quan sát $A$ trong trường hợp $E_i$. Ba lựa chọn còn lại không cập nhật xác suất có điều kiện theo cách này.

### Câu 13

Đúng hay sai: Nếu $X$ là biến liên tục có mật độ, thì $P(X=x)=0$ với một giá trị đơn lẻ $x$ không có nghĩa là giá trị đó không thể được quan sát.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Biến liên tục gán xác suất cho khoảng; một điểm đơn có xác suất bằng 0. Một phép đo vẫn có thể cho giá trị ấy hoặc giá trị làm tròn tương ứng.

### Câu 14

Nêu điểm khác nhau giữa kỳ vọng và trung vị, đồng thời cho biết vì sao chúng có thể không bằng nhau.

**Đáp án:** Kỳ vọng là trung bình có trọng số theo xác suất, còn trung vị chia phân phối hoặc dữ liệu đã sắp thứ tự thành hai nửa. Khi phân phối lệch hoặc có giá trị cực đoan, hai đặc trưng có thể khác nhau.

### Câu 15

Giả sử một đội muốn mô tả cả số yêu cầu đến trong một khoảng thời gian và thời gian chờ đến yêu cầu tiếp theo. Nêu cặp phân phối thường dùng tương ứng, kèm một điều kiện cần nhớ.

**Đáp án:** Poisson thường mô tả số yêu cầu trong khoảng; mũ thường mô tả thời gian chờ giữa các yêu cầu trong quá trình Poisson. Cần kiểm tra giả định như tốc độ ổn định và tính phù hợp của mô hình với tình huống.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Biến ngẫu nhiên biến kết quả ngẫu nhiên thành đại lượng số; phân phối mô tả xác suất của đại lượng đó.
- PMF dành cho biến rời rạc, PDF mô tả mật độ của biến liên tục, còn CDF tích lũy xác suất đến một ngưỡng.
- Kỳ vọng, trung vị và mốt mô tả vị trí theo những cách khác nhau; phương sai và độ lệch chuẩn mô tả độ phân tán.
- Bernoulli mô tả một phép thử hai kết quả; nhị thức đếm thành công qua số lượt thử cố định.
- Poisson thường đếm sự kiện theo khoảng; mũ thường mô tả thời gian chờ giữa sự kiện.
- Xác suất toàn phần tổng hợp các trường hợp trong một nhóm đầy đủ; Bayes cập nhật xác suất có điều kiện.
- Lấy mẫu tạo biến thiên giữa các mẫu; sai số chuẩn mô tả độ biến thiên của một thống kê lấy mẫu.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Học hồi quy và tối ưu hóa cho học máy, sau đó thực hành các phép tính bằng Python hoặc thư viện số).

Tiếp theo, bạn sẽ học [Giả thuyết thống kê, giả thuyết không và đối thuyết](../03-suy-luan-thong-ke/01-gia-thuyet-thong-ke-gia-thuyet-khong-va-doi-thuyet.md), nơi các khái niệm xác suất và phân phối được dùng để đặt câu hỏi có thể kiểm định từ dữ liệu.
