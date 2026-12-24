---
id: "toan-hoc-may--29"
title: "Ôn tập: Xác suất và phân phối"
description: "Hệ thống hóa các khái niệm xác suất, phân phối và thống kê để phân tích bất định trong dữ liệu học máy."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["xac-suat", "phan-phoi", "thong-ke", "hoc-may"]
objectives:
  - "Phân biệt không gian mẫu, biến cố, biến ngẫu nhiên, hàm khối xác suất, mật độ và hàm phân phối tích lũy."
  - "Vận dụng quy tắc tổng, quy tắc tích và Bayes để tính xác suất có điều kiện."
  - "Tính và diễn giải kỳ vọng, phương sai, hiệp phương sai, độc lập và phân phối Gaussian."
  - "Nhận diện Bernoulli, nhị thức, Beta, họ mũ, liên hợp và phép biến đổi biến ngẫu nhiên."
prerequisites:
  - "Thực hành xác suất có điều kiện và mô phỏng"
assessment: true
---

# Ôn tập: Xác suất và phân phối

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các quy tắc xác suất với những phân phối và thống kê dùng để mô tả dữ liệu bất định. Bạn sẽ ôn cách chọn công cụ, tính toán và nhận ra giới hạn của từng kết luận.

## 1. Tổng quan

Module bắt đầu từ việc mô tả một phép thử ngẫu nhiên, sau đó đưa xác suất lên các đại lượng quan tâm bằng biến ngẫu nhiên. Ta học cách biểu diễn phân phối rời rạc và liên tục, lấy phân phối biên và có điều kiện, rồi dùng quy tắc tổng, quy tắc tích và Bayes để suy luận.

Các bài tiếp theo dùng kỳ vọng và phương sai để tóm tắt vị trí và độ phân tán; hiệp phương sai và tương quan để mô tả quan hệ giữa các đại lượng; độc lập để xác định khi nào có thể tách phân phối chung. Phân phối Gaussian, Bernoulli, nhị thức và Beta là các mô hình tiêu biểu. Họ mũ, thống kê đủ và phân phối liên hợp giải thích vì sao một số phép suy luận cập nhật gọn. Cuối cùng, phép biến đổi biến ngẫu nhiên cho biết phân phối của một đại lượng sau khi đổi thang đo hoặc áp dụng hàm.

Trong học máy, những ý này giúp biểu diễn bất định của dữ liệu, tham số và dự đoán. Chúng cũng giúp ta phân biệt mô hình xác suất giả định với dữ liệu quan sát dùng để đánh giá mô hình.

## 2. Mục tiêu học tập

- [ ] Phân biệt không gian mẫu, biến cố, biến ngẫu nhiên, phân phối rời rạc và liên tục.
- [ ] Vận dụng quy tắc tổng, quy tắc tích và Bayes trong bài toán ngắn.
- [ ] Diễn giải kỳ vọng, phương sai, hiệp phương sai, tương quan và độc lập.
- [ ] Nhận diện phân phối thông dụng, tính chất Gaussian và ý tưởng biến đổi biến.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Không gian xác suất, biến cố và biến ngẫu nhiên](./01-khong-gian-xac-suat-bien-co-va-bien-ngau-nhien.md), [Xác suất rời rạc, liên tục, quy tắc tổng và quy tắc tích](./02-xac-suat-roi-rac-lien-tuc-quy-tac-tong-va-quy-tac.md), và [Bayes, kỳ vọng, phương sai, độc lập và phân phối Gaussian](./03-bayes-ky-vong-phuong-sai-doc-lap-va-phan-phoi.md). Phần thực hành gần nhất là [Thực hành xác suất có điều kiện và mô phỏng](./05-thuc-hanh-xac-suat-co-dieu-kien-va-mo-phong.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Phép thử và không gian mẫu"] --> B["Biến cố và xác suất"]
 B --> C["Biến ngẫu nhiên"]
 C --> D["Phân phối rời rạc hoặc liên tục"]
 D --> E["Biên, có điều kiện và Bayes"]
 D --> F["Kỳ vọng và độ phân tán"]
 F --> G["Độc lập và Gaussian"]
 D --> H["Họ mũ và liên hợp"]
 D --> I["Phép biến đổi"]
```

Không gian mẫu liệt kê kết quả của phép thử; biến cố là tập kết quả ta quan tâm. Biến ngẫu nhiên ánh xạ kết quả sang một giá trị, và phân phối gán xác suất cho các giá trị ấy. Quy tắc tổng loại bỏ biến không quan tâm, còn Bayes đảo chiều suy luận khi có quan sát. Thống kê tóm tắt phân phối; các họ phân phối và phép biến đổi giúp xây dựng mô hình phù hợp hơn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **sample space** (không gian mẫu) | Tập hợp mọi kết quả có thể của phép thử, thường ký hiệu $\Omega$. | Tung hai đồng xu: $\{HH, HT, TH, TT\}$. |
| **event** (biến cố) | Tập con của không gian mẫu mà ta có thể xác định có xảy ra hay không. | “Có ít nhất một mặt ngửa”. |
| **random variable** (biến ngẫu nhiên) | Hàm ánh xạ kết quả phép thử sang một tập giá trị quan tâm. | Đếm số mặt ngửa trong hai lần tung. |
| **probability distribution** (phân phối xác suất) | Quy luật gán xác suất cho giá trị hoặc tập giá trị của biến ngẫu nhiên. | Xác suất số mặt ngửa bằng 1. |
| **probability mass function** (hàm khối xác suất, pmf) | Với biến rời rạc, $P(X=x)$ là xác suất tại từng giá trị; tổng các xác suất bằng 1. | Bernoulli có hai giá trị 0 và 1. |
| **probability density function** (hàm mật độ xác suất, pdf) | Hàm không âm có tích phân bằng 1; xác suất một khoảng là tích phân mật độ trên khoảng đó. | Diện tích dưới đường mật độ trên một khoảng. |
| **cumulative distribution function** (hàm phân phối tích lũy, cdf) | $F_X(x)=P(X\le x)$, xác suất biến không vượt quá ngưỡng. | Xác suất thời gian chờ không quá một ngưỡng. |
| **joint probability** (xác suất chung) | Xác suất hai hoặc nhiều biến cùng nhận các giá trị chỉ định. | $P(X=x,Y=y)$. |
| **marginal probability** (xác suất biên) | Phân phối của một biến sau khi cộng hoặc tích phân các giá trị của biến còn lại. | $p(x)=\sum_y p(x,y)$. |
| **conditional probability** (xác suất có điều kiện) | Xác suất một biến cố khi biết biến cố khác xảy ra. | $P(A\mid B)=P(A\cap B)/P(B)$ khi $P(B)>0$. |
| **sum rule** (quy tắc tổng) | Lấy tổng hoặc tích phân phân phối chung theo biến không cần giữ lại để thu được phân phối biên. | Cộng các trạng thái $y$ để có $p(x)$. |
| **product rule** (quy tắc tích) | Phân phối chung phân tích thành phân phối biên nhân phân phối có điều kiện: $p(x,y)=p(y\mid x)p(x)$. | Tách xác suất đồng thời thành hai thừa số. |
| **Bayes’ theorem** (định lý Bayes) | Cập nhật xác suất giả thuyết sau khi quan sát: $p(x\mid y)=p(y\mid x)p(x)/p(y)$. | Dùng kết quả kiểm tra để cập nhật mức tin vào giả thuyết. |
| **prior / likelihood / posterior** (tiên nghiệm / hợp lý / hậu nghiệm) | Lần lượt là mức tin trước dữ liệu, mô hình xác suất dữ liệu khi biết giả thuyết, và mức tin sau dữ liệu. | Bayes kết hợp tiên nghiệm và hợp lý để cho hậu nghiệm. |
| **expected value** (kỳ vọng) | Trung bình có trọng số theo xác suất; với rời rạc là $E[g(X)]=\sum_x g(x)p(x)$. | Kỳ vọng của biến chỉ báo biến cố bằng xác suất biến cố. |
| **mean / median / mode** (trung bình / trung vị / mốt) | Trung bình là kỳ vọng; trung vị chia phân phối thành hai phía; mốt là điểm có khối lượng hoặc mật độ cao nhất. | Phân phối lệch có thể có trung bình khác trung vị. |
| **variance / standard deviation** (phương sai / độ lệch chuẩn) | Phương sai là kỳ vọng bình phương độ lệch; độ lệch chuẩn là căn bậc hai phương sai. | Phương sai lớn biểu thị độ phân tán lớn hơn. |
| **covariance / correlation** (hiệp phương sai / tương quan) | Hiệp phương sai đo đồng biến tuyến tính theo thang đo gốc; tương quan chuẩn hóa nó về $[-1,1]$. | Tương quan âm biểu thị xu hướng một biến tăng khi biến kia giảm. |
| **statistical independence** (độc lập thống kê) | Hai biến độc lập khi $p(x,y)=p(x)p(y)$; biết biến này không thêm thông tin về biến kia. | Hai lần lấy có hoàn lại có thể độc lập nếu cơ chế lấy không đổi. |
| **conditionally independent** (độc lập có điều kiện) | $X$ và $Y$ độc lập khi đã biết $Z$ nếu $p(x,y\mid z)=p(x\mid z)p(y\mid z)$. | Sau khi biết nguyên nhân chung, hai quan sát có thể độc lập. |
| **Gaussian / normal distribution** (phân phối Gaussian / chuẩn) | Phân phối liên tục xác định bởi véc-tơ trung bình và ma trận hiệp phương sai. | Chuẩn tắc có trung bình 0 và hiệp phương sai đơn vị. |
| **Bernoulli / Binomial** (Bernoulli / nhị thức) | Bernoulli mô hình một kết quả nhị phân; nhị thức đếm số lần thành công trong số phép thử Bernoulli. | Một lần thành công/thất bại; tổng số thành công sau nhiều lần. |
| **Beta distribution** (phân phối Beta) | Phân phối liên tục trên $[0,1]$, thường mô tả tham số xác suất nhị phân. | Tiên nghiệm cho xác suất thành công của Bernoulli. |
| **conjugate prior** (tiên nghiệm liên hợp) | Tiên nghiệm khiến hậu nghiệm cùng dạng phân phối với tiên nghiệm. | Beta liên hợp với likelihood Bernoulli. |
| **sufficient statistic** (thống kê đủ) | Thống kê giữ toàn bộ thông tin từ dữ liệu cần cho suy luận về tham số trong mô hình. | Số lần thành công và số lần thất bại trong dữ liệu Bernoulli. |
| **exponential family** (họ mũ) | Dạng phân phối $h(x)\exp(\theta^T\phi(x)-A(\theta))$ với thống kê đủ $\phi(x)$ và hàm chuẩn hóa log-partition $A$. | Bernoulli và Gaussian thuộc họ mũ. |
| **change of variables** (phép đổi biến) | Quy tắc tìm phân phối của biến sau khi áp dụng hàm, có xét miền và hệ số biến đổi. | Từ $X$ suy ra phân phối của $Y=X^2$. |
| **probability integral transform** (biến đổi tích phân xác suất) | Nếu cdf liên tục thích hợp, $F_X(X)$ có phân phối đều trên $[0,1]$. | Dùng nghịch đảo cdf để biến mẫu đều thành mẫu từ phân phối đích. |

## 6. Ví dụ minh họa

**Câu 4** kiểm tra mẫu số trong Bayes. Ta có $P(A\mid B)=P(B\mid A)P(A)/P(B)$. Tử số kết hợp mức tin ban đầu với khả năng quan sát; mẫu số là xác suất của quan sát dưới mọi khả năng. Chọn $P(A)$ thay cho $P(B)$ sẽ không chuẩn hóa xác suất hậu nghiệm. Chọn $P(A\mid B)=P(B\mid A)$ bỏ qua tiên nghiệm và mẫu số, nên không đúng nói chung.

**Câu 7** hỏi vì sao hiệp phương sai bằng không chưa đủ để kết luận độc lập. Hiệp phương sai chỉ bắt được quan hệ tuyến tính. Nếu $X$ đối xứng quanh 0 và $Y=X^2$, ta có thể có $Cov(X,Y)=E[X^3]=0$, nhưng $Y$ vẫn được xác định hoàn toàn bởi $X$. Vì vậy đáp án là sai; phương án đối lập nhầm “không tương quan” với “độc lập”.

**Câu 10** phân biệt biến đổi tuyến tính và biến đổi bình phương. Với $Y=AX+b$, trung bình đổi thành $A\mu+b$, hiệp phương sai thành $A\Sigma A^T$. Đây không phải quy tắc cho mọi hàm phi tuyến như bình phương. Để tìm phân phối sau biến đổi phi tuyến, cần xét cdf hoặc công thức đổi biến; phương án khẳng định chỉ cần biến đổi trung bình và phương sai nói quá phạm vi áp dụng.

## 7. Những lỗi thường gặp

- **Xác suất điểm** và **mật độ tại điểm** khác nhau: biến liên tục có thể có mật độ lớn hơn 1, nhưng xác suất tại một điểm đơn lẻ bằng 0.
- **Phân phối chung** chứa đồng thời các biến; **phân phối biên** đã cộng hoặc tích phân bỏ biến khác.
- **$p(y\mid x)$** không phải phân phối theo $x$ khi đang coi $x$ là giả thuyết; đây là likelihood của dữ liệu $y$ ứng với $x$.
- **Không tương quan** không kéo theo **độc lập**. Độc lập kéo theo hiệp phương sai bằng 0 nếu các moment cần thiết tồn tại.
- **Phương sai** đo độ phân tán bình phương; **độ lệch chuẩn** cùng đơn vị với biến. Ma trận hiệp phương sai có phương sai trên đường chéo.
- **Tổng có trọng số các biến Gaussian độc lập** khác **hỗn hợp các mật độ Gaussian**. Hỗn hợp nói về chọn thành phần phân phối và thường không còn là một Gaussian đơn.
- **Phương sai tổng** có thêm các số hạng hiệp phương sai; chỉ cộng phương sai khi các biến không tương quan.
- **Biến đổi affine** giữ tính Gaussian; với biến đổi phi tuyến, không nên tự động biến đổi riêng trung bình và phương sai.
- **Thống kê đủ** là khái niệm gắn với mô hình và tham số; nó không có nghĩa mọi tóm tắt dữ liệu đều giữ nguyên thông tin.

## 8. Câu hỏi ôn tập

### Câu 1

Tung đồng xu hai lần và đặt $X$ bằng số lần xuất hiện mặt ngửa. Tập giá trị nào là target space của $X$?

A. $\{HH, HT, TH, TT\}$  
B. $\{0,1,2\}$  
C. $\{H,T\}$  
D. $\{1/4,1/2,1\}$  

**Đáp án:** B. **Giải thích:** $X$ đếm số mặt ngửa nên nhận 0, 1 hoặc 2; các chuỗi kết quả thuộc không gian mẫu.

### Câu 2

Với biến ngẫu nhiên liên tục có mật độ $f(x)$, phát biểu nào đúng?

A. Mọi giá trị $f(x)$ đều phải nằm trong $[0,1]$.  
B. $P(X=x)=f(x)$ tại mọi điểm.  
C. Tích phân mật độ trên toàn miền bằng 1, còn xác suất khoảng là tích phân trên khoảng.  
D. Cộng các giá trị mật độ tại mọi điểm luôn bằng 1.  

**Đáp án:** C. **Giải thích:** Mật độ không âm và tích phân bằng 1; mật độ có thể lớn hơn 1. Xác suất điểm của biến liên tục bằng 0.

### Câu 3

Cho phân phối chung rời rạc $p(x,y)$. Muốn tìm $p(x)$, ta làm gì?

A. Cộng $p(x,y)$ theo mọi giá trị $y$.  
B. Chia $p(x,y)$ cho $p(y)$.  
C. Lấy $p(x,y)$ tại giá trị $y$ lớn nhất.  
D. Nhân $p(x,y)$ với $p(y)$.  

**Đáp án:** A. **Giải thích:** Quy tắc tổng lấy biên bằng cách cộng qua các trạng thái của biến cần loại.

### Câu 4

Công thức nào là định lý Bayes cho $P(A\mid B)$, với $P(B)>0$?

A. $P(A\mid B)=P(A)P(B)$  
B. $P(A\mid B)=P(A\cap B)+P(B)$  
C. $P(A\mid B)=P(A\mid B)P(B)$  
D. $P(A\mid B)=P(B\mid A)P(A)/P(B)$  

**Đáp án:** D. **Giải thích:** Công thức xuất phát từ hai cách phân tích xác suất chung; các phương án khác không chuẩn hóa điều kiện.

### Câu 5

Với biến rời rạc $X$ có xác suất $p(x)$, biểu thức nào cho $E[g(X)]$?

A. $\sum_x g(x)$  
B. $\sum_x g(x)p(x)$  
C. $\prod_x g(x)p(x)$  
D. $\sum_x p(x)/g(x)$  

**Đáp án:** B. **Giải thích:** Kỳ vọng là trung bình có trọng số xác suất; các biểu thức khác thiếu hoặc đảo trọng số.

### Câu 6

Một biến Gaussian có trung bình 0 và phương sai 1. Tên gọi chuẩn tắc tương ứng là gì?

A. Phân phối Beta chuẩn tắc.  
B. Phân phối nhị thức chuẩn tắc.  
C. Phân phối chuẩn tắc.  
D. Phân phối Bernoulli chuẩn tắc.  

**Đáp án:** C. **Giải thích:** Gaussian có trung bình 0 và hiệp phương sai đơn vị là Gaussian chuẩn tắc.

### Câu 7

Đúng hay sai: Nếu $Cov(X,Y)=0$ thì $X$ và $Y$ luôn độc lập thống kê.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hiệp phương sai chỉ phản ánh phụ thuộc tuyến tính. Chẳng hạn $Y=X^2$ có thể phụ thuộc vào $X$ dù hiệp phương sai bằng 0.

### Câu 8

Phát biểu nào mô tả đúng phân phối nhị thức?

A. Đếm số lần thành công trong một số phép thử Bernoulli với xác suất thành công cố định.  
B. Mô tả một biến liên tục bất kỳ trên toàn trục số.  
C. Mô tả xác suất của một biến cố sau khi đã điều kiện hóa.  
D. Mô tả phân phối của một tham số trên ma trận hiệp phương sai.  

**Đáp án:** A. **Giải thích:** Nhị thức đếm số thành công trong $N$ phép thử Bernoulli; các mô tả khác thuộc khái niệm khác.

### Câu 9

(chọn nhiều) Những phát biểu nào đúng về phân phối Beta và liên hợp?

A. Beta là phân phối rời rạc chỉ nhận hai giá trị.  
B. Beta có miền giá trị $[0,1]$ và có thể mô hình hóa tham số xác suất.  
C. Beta là tiên nghiệm liên hợp của tham số trong likelihood Bernoulli.  
D. Beta và Bernoulli là cùng một phân phối.  

**Đáp án:** B, C. **Giải thích:** Beta liên tục trên $[0,1]$ và liên hợp với tham số Bernoulli; nó không phải Bernoulli.

### Câu 10

Nếu $X$ là Gaussian với trung bình $\mu$ và hiệp phương sai $\Sigma$, thì với $Y=AX+b$, cặp trung bình và hiệp phương sai của $Y$ là gì?

A. $\mu+b$ và $\Sigma+A$  
B. $A\mu$ và $A\Sigma$  
C. $A\mu+b$ và $A\Sigma A^T$  
D. $A^T\mu+b$ và $A^T\Sigma A$  

**Đáp án:** C. **Giải thích:** Phép biến đổi affine cho trung bình $A\mu+b$ và hiệp phương sai $A\Sigma A^T$.

### Câu 11

Đúng hay sai: Hai biến độc lập có phân phối chung phân tích được thành tích hai phân phối biên.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Độc lập được định nghĩa bởi $p(x,y)=p(x)p(y)$; biết một biến không làm đổi phân phối của biến kia.

### Câu 12

Một nhóm quan sát hai biến $X,Y$ và muốn biết phân phối của $X$ khi đã biết $Y=y$. Họ nên dùng khái niệm nào?

A. Phân phối biên $p(x)$.  
B. Phân phối có điều kiện $p(x\mid y)$.  
C. Hàm mật độ biên của $Y$.  
D. Phương sai mẫu của $Y$.  

**Đáp án:** B. **Giải thích:** Điều kiện hóa theo $Y=y$ trả lời trực tiếp câu hỏi về $X$ trong nhóm có giá trị $Y$ đã biết.

### Câu 13

Tự luận ngắn: Phân biệt xác suất và thống kê bằng một câu cho mỗi khái niệm.

**Đáp án:** Xác suất bắt đầu từ mô hình quá trình ngẫu nhiên để suy ra kết quả có thể xảy ra. Thống kê bắt đầu từ dữ liệu quan sát để tìm hiểu mô hình hoặc quá trình đã tạo ra dữ liệu.

### Câu 14

Tự luận ngắn: Nêu dạng tổng quát của một phân phối thuộc họ mũ và vai trò của hai thành phần.

**Đáp án:** Dạng tổng quát là $p(x\mid\theta)=h(x)\exp(\theta^T\phi(x)-A(\theta))$. $\phi(x)$ là thống kê đủ; $A(\theta)$ là hàm chuẩn hóa log-partition giúp phân phối có tổng hoặc tích phân bằng 1.

## 9. Tóm tắt kiến thức

- Không gian mẫu, biến cố và biến ngẫu nhiên là ba lớp khác nhau: kết quả, tập kết quả, và hàm ánh xạ kết quả.
- Biến rời rạc dùng pmf; biến liên tục dùng pdf để tính xác suất khoảng và cdf để tính xác suất không vượt ngưỡng.
- Quy tắc tổng lấy biên; quy tắc tích phân tích phân phối chung; Bayes cập nhật giả thuyết bằng dữ liệu.
- Kỳ vọng đo vị trí trung bình; phương sai đo độ phân tán; hiệp phương sai và tương quan mô tả quan hệ tuyến tính.
- Độc lập mạnh hơn không tương quan; độc lập có điều kiện cần xét sau khi biết biến điều kiện.
- Gaussian được xác định bởi trung bình và hiệp phương sai; Bernoulli, nhị thức và Beta mô hình các tình huống xác suất quen thuộc.
- Họ mũ, thống kê đủ, tiên nghiệm liên hợp và phép đổi biến cung cấp cấu trúc để suy luận và biến đổi phân phối.

## 10. Bài học tiếp theo

Tiếp theo là [Hàm mục tiêu, điểm dừng và bước cập nhật gradient descent](../06-toi-uu-lien-tuc/01-ham-muc-tieu-diem-dung-va-buoc-cap-nhat-gradient.md). Module kế tiếp chuyển trọng tâm từ mô tả bất định sang tìm tham số làm giảm hàm mục tiêu.
