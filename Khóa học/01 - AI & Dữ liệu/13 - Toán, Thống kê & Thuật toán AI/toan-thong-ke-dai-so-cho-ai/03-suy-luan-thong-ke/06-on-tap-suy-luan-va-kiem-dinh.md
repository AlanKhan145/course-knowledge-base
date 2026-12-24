---
id: "mathai--16"
title: "Ôn tập: Suy luận và kiểm định"
description: "Hệ thống hóa các khái niệm suy luận thống kê và vận dụng chúng để chọn giả thuyết, thống kê kiểm định và kết luận phù hợp."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["thong-ke", "kiem-dinh", "suy-luan", "phan-phoi"]
objectives:
  - "Giải thích phân phối chuẩn, quy tắc ba độ lệch chuẩn và xấp xỉ chuẩn cho phân phối nhị thức."
  - "So sánh phân phối đồng thời, hiệp phương sai và hệ số tương quan."
  - "Phân biệt giả thuyết không, đối thuyết, mức ý nghĩa, lực kiểm định và hai loại sai lầm."
  - "Vận dụng quy trình kiểm định để mô tả kết luận đúng giới hạn."
prerequisites:
  - "Ước lượng khoảng tin cậy"
assessment: true
---

# Ôn tập: Suy luận và kiểm định

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các phân phối và đặc trưng của biến ngẫu nhiên với cách đặt giả thuyết, đánh giá bằng chứng và phát biểu kết luận. Nắm chắc giới hạn của từng kết luận giúp tránh biến một kết quả mẫu thành khẳng định quá mức về tổng thể.

## 1. Tổng quan

Module này đi từ giả thuyết thống kê đến quyết định kiểm định, sai lầm loại I và II, kiểm định Z, kiểm định t và khoảng tin cậy. Để hiểu vì sao các quy tắc ấy hoạt động, cần nhớ nền tảng về phân phối chuẩn, phân phối nhị thức, định lý giới hạn trung tâm và mối liên hệ giữa các biến.

Bài ôn tập gom các mảnh đó thành một quy trình: mô tả đại lượng cần biết, phát biểu $H_0$ và $H_1$, chọn thống kê phù hợp, rồi kết luận bằng ngôn ngữ thận trọng. Những câu hỏi cuối bài kiểm tra cả khái niệm lẫn cách suy luận trong tình huống.

## 2. Mục tiêu học tập

- [ ] Giải thích kỳ vọng, phương sai và ý nghĩa của quy tắc ba độ lệch chuẩn.
- [ ] Nhận diện khi nào có thể xấp xỉ nhị thức bằng chuẩn và mô tả vai trò của định lý giới hạn trung tâm.
- [ ] Phân biệt độc lập, không tương quan và phụ thuộc qua các đặc trưng đồng thời.
- [ ] Lập cặp giả thuyết và trình bày kết luận kiểm định mà không khẳng định quá dữ liệu.

## 3. Kiến thức cần chuẩn bị

- [Phân phối rời rạc và liên tục thường gặp](../02-bien-ngau-nhien-va-phan-phoi/02-phan-phoi-roi-rac-va-lien-tuc-thuong-gap.md) nhắc lại nhị thức và chuẩn.
- [Định lý giới hạn trung tâm và phân phối đồng thời](../02-bien-ngau-nhien-va-phan-phoi/03-dinh-ly-gioi-han-trung-tam-va-phan-phoi-dong-thoi.md) cung cấp cơ sở cho trung bình mẫu và các đại lượng đồng thời.
- [Giả thuyết thống kê, giả thuyết không và đối thuyết](./01-gia-thuyet-thong-ke-gia-thuyet-khong-va-doi-thuyet.md) giúp ôn cách phát biểu câu hỏi kiểm định.
- [Sai lầm loại I, loại II, mức ý nghĩa và lực kiểm định](./02-sai-lam-loai-i-loai-ii-muc-y-nghia-va-luc-kiem-dinh.md) và [Quy trình kiểm định, miền bác bỏ và kiểm định Z](./03-quy-trinh-kiem-dinh-mien-bac-bo-va-kiem-dinh-z.md) bổ sung cách ra quyết định.
- Bài trước: [Ước lượng khoảng tin cậy](./05-uoc-luong-khoang-tin-cay.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Biến ngẫu nhiên và phân phối"] --> B["Mẫu và phân phối lấy mẫu"]
B --> C["Giả thuyết H0 và H1"]
C --> D["Thống kê kiểm định"]
D --> E["Miền bác bỏ và mức ý nghĩa"]
E --> F["Sai lầm loại I và II"]
D --> G["Khoảng tin cậy"]
F --> H["Kết luận có giới hạn"]
G --> H
```

Phân phối mô tả cách biến thiên có thể xảy ra; phân phối lấy mẫu cho biết thống kê mẫu biến thiên ra sao giữa các lần lấy mẫu. Từ đó ta đặt giả thuyết về tham số hoặc đặc tính của tổng thể. Thống kê kiểm định và miền bác bỏ cung cấp quy tắc quyết định, nhưng quyết định luôn đi kèm khả năng sai lầm. Khoảng tin cậy là một cách khác để biểu đạt độ bất định về tham số.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Normal/Gaussian distribution** (phân phối chuẩn) | Phân phối liên tục đối xứng, được xác định bởi kỳ vọng $\mu$ và phương sai $\sigma^2$. | Trung bình mẫu thường có phân phối gần chuẩn khi cỡ mẫu đủ lớn và các điều kiện thích hợp được đáp ứng. |
| **Expectation** (kỳ vọng) | Giá trị trung bình lý thuyết có trọng số xác suất của biến ngẫu nhiên. | Với tổng số thành công nhị thức $X$, kỳ vọng là $np$. |
| **Variance** (phương sai) | Mức độ phân tán trung bình bình phương quanh kỳ vọng. | Với $X\sim B(n,p)$, phương sai là $np(1-p)$. |
| **Three-sigma rule** (quy tắc ba độ lệch chuẩn) | Nếu $X$ có phân phối chuẩn, xác suất tập trung trong khoảng $\mu-3\sigma$ đến $\mu+3\sigma$ là xấp xỉ $99.7\%$, nên biến nằm ngoài khoảng này rất hiếm. | Với phân phối chuẩn có tâm $\mu$, khoảng xét là $(\mu-3\sigma,\mu+3\sigma)$. |
| **Binomial distribution** (phân phối nhị thức) | Mô hình số lần thành công trong $n$ phép thử độc lập, mỗi phép thử có xác suất thành công $p$. | Số lần một kết quả nhị phân xuất hiện trong các phép thử. |
| **Central Limit Theorem** (định lý giới hạn trung tâm) | Dưới các điều kiện thích hợp, phân phối của trung bình mẫu chuẩn hóa tiến gần phân phối chuẩn khi cỡ mẫu tăng, kể cả khi tổng thể không chuẩn. | Mốc $n\ge 30$ thường là quy tắc kinh nghiệm, không phải bảo đảm cho mọi tổng thể. |
| **Joint PDF** (hàm mật độ xác suất đồng thời) | Mật độ của một cặp biến liên tục $(X,Y)$; xác suất trên miền được tính bằng tích phân mật độ trên miền đó. | Mật độ có thể mô tả đồng thời hai phép đo liên tục. |
| **Joint CDF** (hàm phân phối tích lũy đồng thời) | $F_{X,Y}(x,y)=P(X\le x,Y\le y)$, xác suất cả hai biến không vượt các ngưỡng tương ứng. | Tại một cặp ngưỡng, hàm trả về xác suất của giao hai sự kiện. |
| **Covariance** (hiệp phương sai) | $\operatorname{Cov}(X,Y)=E[(X-E[X])(Y-E[Y])]$, đo chiều hướng biến thiên tuyến tính chung, phụ thuộc đơn vị đo. | Hiệp phương sai dương biểu thị xu hướng cùng tăng quanh trung bình. |
| **Correlation coefficient** (hệ số tương quan) | Hiệp phương sai đã chuẩn hóa: $\rho=\operatorname{Cov}(X,Y)/(\sigma_X\sigma_Y)$ khi độ lệch chuẩn khác $0$; nằm từ $-1$ đến $1$. | Tương quan gần $0$ chỉ nói ít về quan hệ tuyến tính. |
| **Hypothesis** (giả thuyết) | Một mệnh đề được đưa ra để xem xét tính đúng sai. | Mệnh đề về trung bình của một tổng thể. |
| **Statistical hypothesis** (giả thuyết thống kê) | Mệnh đề về biến ngẫu nhiên hoặc tổng thể; có thể nói về tham số như kỳ vọng, phương sai, xác suất, hoặc về phân phối/tính chất. | Mệnh đề rằng kỳ vọng tổng thể bằng một giá trị xác định. |
| **Hypothesis testing** (kiểm định giả thuyết) | Quy trình dùng dữ liệu mẫu và quy tắc thống kê để đánh giá bằng chứng đối với giả thuyết. | So sánh thống kê kiểm định với miền bác bỏ. |
| **Null hypothesis, $H_0$** (giả thuyết không) | Mệnh đề được đặt làm chuẩn để kiểm định, thường chứa dấu bằng; không bị bác bỏ không đồng nghĩa đã chứng minh đúng. | $H_0:\mu=\mu_0$. |
| **Alternative hypothesis, $H_1$/$H_A$** (đối thuyết) | Mệnh đề nêu hướng khác với $H_0$, có thể hai phía hoặc một phía. | $H_1:\mu<\mu_0$. |
| **Significance level, $\alpha$** (mức ý nghĩa) | Xác suất mắc sai lầm loại I được kiểm soát theo quy tắc kiểm định khi $H_0$ đúng. | Bác bỏ $H_0$ chỉ khi thống kê rơi vào miền được quy định. |
| **Power** (lực kiểm định) | Xác suất bác bỏ $H_0$ khi một đối thuyết cụ thể đúng; bằng $1-\beta$ với $\beta$ là xác suất sai lầm loại II. | Lực cao hơn nghĩa là dễ phát hiện một độ lệch xác định hơn. |
| **Principle of small probability** (nguyên lý xác suất nhỏ) | Nếu kết quả quan sát có xác suất rất nhỏ dưới $H_0$, kết quả đó là bằng chứng để nghi ngờ $H_0$ theo quy tắc đã chọn. | Kết quả rơi vào miền bác bỏ khiến ta bác bỏ $H_0$. |
| **Proof by contradiction** (chứng minh phản chứng) | Giả sử mệnh đề cần chứng minh sai rồi suy ra mâu thuẫn; cách này minh họa cấu trúc suy luận, không thay cho kiểm định dữ liệu. | Giả sử số có bình phương chẵn lại là số lẻ, rồi xét tính chẵn lẻ của bình phương. |

Với hai biến liên tục, xác suất trên một vùng được suy ra từ joint PDF; joint CDF tích lũy xác suất đến các ngưỡng. Nếu $X,Y$ độc lập thì joint CDF phân tích thành tích hai CDF biên; trong trường hợp liên tục, mật độ đồng thời cũng phân tích thành tích mật độ biên.

Độc lập kéo theo hiệp phương sai bằng $0$ khi các kỳ vọng tồn tại, do đó không tương quan. Chiều ngược lại không đúng nói chung: không tương quan không bảo đảm độc lập, vì quan hệ phi tuyến vẫn có thể tồn tại.

## 6. Ví dụ minh họa

**Ví dụ minh họa: xấp xỉ nhị thức.** Giả sử $X\sim B(n,p)$ và các điều kiện cỡ mẫu đủ lớn, $np\ge5$, $n(1-p)\ge5$ được đáp ứng. Khi đó dùng phân phối chuẩn với kỳ vọng $np$ và phương sai $np(1-p)$ để xấp xỉ. Không dùng phương sai $np$ vì đó không phải công thức phương sai nhị thức; cũng không kết luận xấp xỉ tốt chỉ từ việc $n$ lớn nếu xác suất thành công quá sát biên khiến số kỳ vọng thành công hoặc thất bại quá nhỏ. Quy tắc thay thế $np(1-p)\ge20$ đôi khi được dùng như điều kiện kinh nghiệm trong ghi chú khóa học, song quy ước xấp xỉ có thể khác giữa tài liệu.

**Ví dụ minh họa: chọn đối thuyết.** Giả sử một nhóm muốn kiểm tra liệu thời lượng trung bình có khác mức công bố hay không. Ký hiệu trung bình tổng thể là $\mu$; cặp phù hợp là $H_0:\mu=\mu_0$ và $H_1:\mu\ne\mu_0$. Nếu câu hỏi chỉ quan tâm giảm, đối thuyết là $H_1:\mu<\mu_0$; nếu quan tâm tăng thì $H_1:\mu>\mu_0$. Không chọn hướng sau khi đã nhìn dữ liệu, vì hướng kiểm định phải gắn với câu hỏi nghiên cứu.

**Ví dụ minh họa: diễn giải quyết định.** Giả sử thống kê kiểm định rơi trong miền bác bỏ ở mức $\alpha$ đã chọn. Ta bác bỏ $H_0$ theo quy tắc đó. Nếu không rơi vào miền bác bỏ, chỉ kết luận chưa đủ bằng chứng để bác bỏ $H_0$; không nói “đã chấp nhận” hay “đã chứng minh” $H_0$, vì phép thử có thể chưa đủ lực để phát hiện khác biệt.

## 7. Những lỗi thường gặp

- **Không bác bỏ** không đồng nghĩa **chấp nhận**: kết quả có thể do dữ liệu chưa đủ thông tin.
- **Sai lầm loại I** là bác bỏ $H_0$ khi $H_0$ đúng; **sai lầm loại II** là không bác bỏ $H_0$ khi đối thuyết đúng.
- **Mức ý nghĩa $\alpha$** gắn với xác suất sai lầm loại I; **lực kiểm định $1-\beta$** gắn với xác suất phát hiện đối thuyết.
- **Tương quan bằng không** không hàm ý **độc lập**; nhưng độc lập (khi các đại lượng cần thiết tồn tại) kéo theo không tương quan.
- **Quy tắc $n\ge30$** là hướng dẫn thường gặp cho định lý giới hạn trung tâm, không bảo đảm mọi phân phối mẫu đều gần chuẩn ở đúng mốc ấy.
- **Khoảng ba độ lệch chuẩn** là đặc điểm của phân phối chuẩn; không áp dụng như xác suất chính xác cho mọi phân phối.

> [!NOTE] Hiệu chỉnh
> Định lý giới hạn trung tâm nói về phân phối của trung bình mẫu sau chuẩn hóa, không khẳng định trung bình của một mẫu riêng lẻ luôn xấp xỉ chính xác trung bình tổng thể. Với phân phối chuẩn, khoảng ba độ lệch chuẩn chứa xấp xỉ $99.7\%$ xác suất, chứ không phải “hầu như chắc chắn” theo nghĩa xác suất bằng $1$.

## 8. Câu hỏi ôn tập

### Câu 1

Trong mô hình $X\sim B(n,p)$, cặp kỳ vọng và phương sai nào đúng?

A. $E[X]=np$ và $\operatorname{Var}(X)=np(1-p)$  
B. $E[X]=p$ và $\operatorname{Var}(X)=n(1-p)$  
C. $E[X]=np(1-p)$ và $\operatorname{Var}(X)=np$  
D. $E[X]=n$ và $\operatorname{Var}(X)=p(1-p)$  

**Đáp án:** A. **Giải thích:** Đây là hai đặc trưng của phân phối nhị thức; các phương án còn lại đặt sai hệ số hoặc sai biểu thức.

### Câu 2

Với biến chuẩn có kỳ vọng $\mu$ và độ lệch chuẩn $\sigma$, quy tắc ba độ lệch chuẩn mô tả khoảng nào?

A. $(\mu-\sigma,\mu+\sigma)$ chứa gần như toàn bộ xác suất.  
B. $(\mu-3\sigma,\mu+3\sigma)$ chứa xấp xỉ $99.7\%$ xác suất.  
C. $(\mu-3\sigma,\mu+3\sigma)$ luôn có xác suất bằng $1$.  
D. $(0,3\sigma)$ chứa xấp xỉ $99.7\%$ xác suất.  

**Đáp án:** B. **Giải thích:** Với phân phối chuẩn, khoảng ba độ lệch chuẩn chứa xấp xỉ $99.7\%$; không phải toàn bộ xác suất, và khoảng phải lấy quanh $\mu$.

### Câu 3

Định lý giới hạn trung tâm chủ yếu mô tả điều gì khi cỡ mẫu tăng và điều kiện thích hợp được thỏa?

A. Mọi quan sát trong mẫu trở thành độc lập.  
B. Tổng thể ban đầu bắt buộc trở thành phân phối chuẩn.  
C. Phân phối của trung bình mẫu chuẩn hóa tiến gần phân phối chuẩn.  
D. Trung bình mẫu của từng mẫu bằng chính xác trung bình tổng thể.  

**Đáp án:** C. **Giải thích:** Định lý nói về phân phối lấy mẫu của trung bình; nó không biến tổng thể thành chuẩn và không xóa sai số giữa một mẫu với tổng thể.

### Câu 4

Hai biến liên tục độc lập có quan hệ nào giữa hàm phân phối đồng thời và hàm phân phối biên?

A. $F_{X,Y}(x,y)=F_X(x)+F_Y(y)$  
B. $F_{X,Y}(x,y)=F_X(x)-F_Y(y)$  
C. $F_{X,Y}(x,y)=F_X(x)/F_Y(y)$  
D. $F_{X,Y}(x,y)=F_X(x)F_Y(y)$  

**Đáp án:** D. **Giải thích:** Từ độc lập, xác suất giao hai biến cố dưới các ngưỡng bằng tích xác suất biên, nên joint CDF là tích.

### Câu 5

Đúng hay sai: Nếu hai biến không tương quan thì chúng chắc chắn độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không tương quan chỉ loại bỏ liên hệ tuyến tính theo hiệp phương sai; quan hệ phi tuyến vẫn có thể khiến hai biến phụ thuộc.

### Câu 6

Phát biểu nào phân biệt đúng giả thuyết tham số và phi tham số?

A. Tham số nói về đại lượng như kỳ vọng hoặc xác suất; phi tham số nói về phân phối hay tính chất của biến.  
B. Tham số chỉ nói về dữ liệu mẫu; phi tham số chỉ nói về cỡ mẫu.  
C. Tham số luôn là giả thuyết đối; phi tham số luôn là giả thuyết không.  
D. Hai loại này chỉ khác cách ký hiệu và không khác nội dung.  

**Đáp án:** A. **Giải thích:** Phân loại dựa vào đối tượng của mệnh đề, không dựa vào vai trò $H_0/H_1$ hay cỡ mẫu.

### Câu 7

Giả sử câu hỏi nghiên cứu là liệu trung bình tổng thể có thấp hơn mốc $\mu_0$ hay không. Cặp giả thuyết phù hợp là gì?

A. $H_0:\mu<\mu_0$; $H_1:\mu=\mu_0$  
B. $H_0:\mu=\mu_0$; $H_1:\mu<\mu_0$  
C. $H_0:\mu>\mu_0$; $H_1:\mu=\mu_0$  
D. $H_0:\mu\ne\mu_0$; $H_1:\mu<\mu_0$  

**Đáp án:** B. **Giải thích:** Đối thuyết nêu hướng giảm; giả thuyết không chứa dấu bằng để làm chuẩn so sánh.

### Câu 8

Trong kiểm định, sai lầm loại I là tình huống nào?

A. Không bác bỏ $H_0$ dù đối thuyết đúng.  
B. Chọn một thống kê không liên quan đến tham số.  
C. Bác bỏ $H_0$ dù $H_0$ đúng.  
D. Bác bỏ đối thuyết dù đối thuyết đúng.  

**Đáp án:** C. **Giải thích:** Sai lầm loại I là dương tính giả trong quyết định kiểm định; phương án A mô tả sai lầm loại II.

### Câu 9

Giả sử một kiểm định không bác bỏ $H_0$. Kết luận nào phù hợp nhất?

A. Dữ liệu chứng minh $H_0$ đúng.  
B. Đối thuyết chắc chắn sai.  
C. Có thể bỏ qua mức ý nghĩa đã chọn.  
D. Chưa đủ bằng chứng để bác bỏ $H_0$ theo quy tắc đã chọn.  

**Đáp án:** D. **Giải thích:** Không bác bỏ là mô tả quyết định dựa trên bằng chứng; nó không xác nhận tuyệt đối giả thuyết không.

### Câu 10

Mức ý nghĩa $\alpha$ được hiểu thế nào trong một quy tắc kiểm định?

A. Xác suất sai lầm loại II khi đối thuyết đúng.  
B. Xác suất sai lầm loại I được kiểm soát khi $H_0$ đúng.  
C. Xác suất $H_0$ đúng sau khi xem dữ liệu.  
D. Tỷ lệ quan sát nằm trong một độ lệch chuẩn.  

**Đáp án:** B. **Giải thích:** $\alpha$ kiểm soát xác suất bác bỏ nhầm $H_0$ khi $H_0$ đúng; nó không phải xác suất hậu nghiệm của giả thuyết.

### Câu 11

Đúng hay sai: Lực kiểm định bằng $1-\beta$, trong đó $\beta$ là xác suất sai lầm loại II đối với một đối thuyết cụ thể.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lực là xác suất bác bỏ $H_0$ khi đối thuyết cụ thể đúng, phần bù của xác suất không phát hiện được hiệu ứng đó.

### Câu 12

Giả sử kiểm định cho rằng mức trung bình của một đại lượng bằng mốc $\mu_0$, nhưng câu hỏi thực tế chỉ quan tâm mức này có cao hơn mốc hay không. Đối thuyết nên viết thế nào?

A. $H_1:\mu\ne\mu_0$  
B. $H_1:\mu=\mu_0$  
C. $H_1:\mu>\mu_0$  
D. $H_1:\mu<\mu_0$  

**Đáp án:** C. **Giải thích:** Câu hỏi có hướng tăng nên đối thuyết một phía là $\mu>\mu_0$; dấu khác sẽ hỏi hai phía.

### Câu 13

Nêu hai bước đầu tiên trong quy trình kiểm định giả thuyết được nhắc đến trong module.

**Đáp án:** Trước hết thành lập cặp giả thuyết $H_0$ và $H_1$. Sau đó chọn thống kê kiểm định $Z$ có liên quan đến biến cần khảo sát.

### Câu 14

Đúng hay sai: Nguyên lý xác suất nhỏ cho phép xem một kết quả rất hiếm dưới $H_0$ là bằng chứng để nghi ngờ $H_0$, nhưng không tự nó chứng minh đối thuyết đúng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kết quả hiếm dưới $H_0$ hỗ trợ quyết định bác bỏ theo quy tắc đã đặt; quyết định đó vẫn có thể sai và không chứng minh một mô hình thay thế cụ thể.

## 9. Tóm tắt kiến thức

- Phân phối chuẩn được mô tả bởi kỳ vọng và phương sai; khoảng ba độ lệch chuẩn chứa xấp xỉ $99.7\%$ xác suất.
- Nhị thức có kỳ vọng $np$, phương sai $np(1-p)$; có thể dùng xấp xỉ chuẩn khi điều kiện phù hợp được đáp ứng.
- Định lý giới hạn trung tâm nói về phân phối của trung bình mẫu chuẩn hóa khi cỡ mẫu tăng.
- Joint PDF và joint CDF mô tả xác suất của nhiều biến; độc lập kéo theo không tương quan, nhưng chiều ngược lại không đúng nói chung.
- $H_0$ là chuẩn kiểm định, $H_1$ nêu hướng cần tìm bằng chứng; hướng kiểm định phải xuất phát từ câu hỏi.
- Mức ý nghĩa kiểm soát sai lầm loại I; lực kiểm định bằng $1-\beta$.
- Kết luận không bác bỏ $H_0$ chỉ có nghĩa là chưa đủ bằng chứng để bác bỏ theo quy tắc đã chọn.

## 10. Bài học tiếp theo

Tiếp theo, học [Ma trận, phép toán, định thức, tổ hợp tuyến tính và hạng](../04-dai-so-tuyen-tinh/01-ma-tran-phep-toan-dinh-thuc-to-hop-tuyen-tinh-va.md).
