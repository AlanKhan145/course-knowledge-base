---
id: "toan-hoc-may--27"
title: "Họ mũ, phân phối liên hợp và phép biến đổi biến ngẫu nhiên"
description: "Nhận diện họ mũ và thống kê đủ, cập nhật prior liên hợp, đồng thời suy ra phân phối sau phép biến đổi."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["xac-suat", "phan-phoi", "bayes", "bien-ngau-nhien"]
objectives:
  - "Giải thích thống kê đủ, họ mũ và tham số tự nhiên bằng dạng mật độ."
  - "Vận dụng liên hợp Beta–Bernoulli và Beta–Binomial để cập nhật tham số."
  - "Tính trung bình, phương sai của hỗn hợp và phép biến đổi Gaussian."
  - "Suy ra mật độ biến đổi bằng hàm phân phối tích lũy hoặc công thức Jacobian."
prerequisites:
  - "Bayes, kỳ vọng, phương sai, độc lập và phân phối Gaussian"
assessment: true
---

# Họ mũ, phân phối liên hợp và phép biến đổi biến ngẫu nhiên

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối suy luận Bayes với các dạng phân phối có cấu trúc, rồi chỉ cách tìm phân phối của biến đổi ngẫu nhiên. Những công cụ này giúp mô hình hóa gọn và tính toán xác suất đáng tin cậy.

## 1. Tổng quan

Ở bài [Bayes, kỳ vọng, phương sai, độc lập và phân phối Gaussian](./03-bayes-ky-vong-phuong-sai-doc-lap-va-phan-phoi.md), ta đã dùng Bayes và các đại lượng tóm tắt phân phối. Bài này mở rộng bằng cách tìm cấu trúc chung đứng sau nhiều phân phối quen thuộc. Ta cũng xét cách một phép biến đổi tuyến tính hay phi tuyến làm thay đổi phân phối. Các ý này hữu ích khi mô hình hóa dữ liệu và suy luận tham số trong học máy.

## 2. Mục tiêu học tập

- [ ] Giải thích thống kê đủ, họ mũ và tham số tự nhiên bằng dạng mật độ.
- [ ] Vận dụng liên hợp Beta–Bernoulli và Beta–Binomial để cập nhật tham số.
- [ ] Tính trung bình, phương sai của hỗn hợp và phép biến đổi Gaussian.
- [ ] Suy ra mật độ biến đổi bằng hàm phân phối tích lũy hoặc công thức Jacobian.

## 3. Kiến thức cần chuẩn bị

Ôn lại bài [Bayes, kỳ vọng, phương sai, độc lập và phân phối Gaussian](./03-bayes-ky-vong-phuong-sai-doc-lap-va-phan-phoi.md). Cần nhớ kỳ vọng là phép toán tuyến tính, phương sai có dạng $\operatorname{Var}(X)=E[X^2]-E[X]^2$, và Bayes cho hậu nghiệm tỉ lệ với likelihood nhân prior.

## 4. Thử đoán trước

1. Nếu hai Gaussian độc lập được cộng có trọng số, kết quả có còn là Gaussian không?
2. Khi quan sát nhiều lần tung đồng xu, ta có cần lưu toàn bộ thứ tự ngửa sấp để cập nhật xác suất ngửa không?
3. Nếu $Y=X^2$, vì sao không thể luôn lấy mật độ của $X$ rồi thay $x=\sqrt y$?

## 5. Kiến thức cốt lõi

### 5.1. Hỗn hợp phân phối và Gaussian

Một **mixture distribution** (phân phối hỗn hợp) chọn thành phần theo trọng số. Với hai mật độ $p_1,p_2$, ta có $p(x)=\alpha p_1(x)+(1-\alpha)p_2(x)$, trong đó $0<\alpha<1$. Trung bình là $E[X]=\alpha\mu_1+(1-\alpha)\mu_2$. Phương sai gồm độ phân tán bên trong từng thành phần và độ lệch giữa các trung bình:
$$\operatorname{Var}(X)=\alpha\sigma_1^2+(1-\alpha)\sigma_2^2+\alpha\mu_1^2+(1-\alpha)\mu_2^2-[\alpha\mu_1+(1-\alpha)\mu_2]^2.$$
Đây là trường hợp của **law of total variance** (định luật phương sai toàn phần): $\operatorname{Var}(X)=E[\operatorname{Var}(X\mid Z)]+\operatorname{Var}(E[X\mid Z])$. Với véc-tơ, thay bình phương bằng $XX^\top$ để có ma trận hiệp phương sai.

### 5.2. Biến đổi Gaussian

Nếu $X\sim\mathcal N(\mu,\Sigma)$ và $Y=AX+b$, thì $Y$ vẫn Gaussian, có trung bình $A\mu+b$ và hiệp phương sai $A\Sigma A^\top$. Cộng hằng số chỉ dịch chuyển trung bình. Trường hợp độc lập vô hướng: $aX+bY$ với hai Gaussian có phương sai $a^2\sigma_X^2+b^2\sigma_Y^2$. Phép cộng Gaussian ngẫu nhiên khác với lấy tổng có trọng số của hai mật độ Gaussian; tổng mật độ thường là hỗn hợp, không nhất thiết Gaussian.

Để lấy mẫu từ Gaussian đa biến, trước hết tạo các mẫu chuẩn độc lập rồi ghép thành $Z\sim\mathcal N(0,I)$. Có thể tạo chuẩn một chiều từ số giả ngẫu nhiên đều bằng biến đổi phi tuyến như Box–Muller. Với $\Sigma=LL^\top$ là phân rã Cholesky, đặt $X=LZ+\mu$. Ma trận hiệp phương sai đối xứng xác định dương nên phân rã Cholesky tồn tại; $L$ tam giác giúp tính toán gọn.

> [!NOTE] Điều kiện suy ngược
> Từ likelihood $p(y\mid x)=\mathcal N(Ax,\Sigma)$ không thể tự suy ra hậu nghiệm $p(x\mid y)$ nếu chưa có prior cho $x$. Nếu đã có biến Gaussian $Y$ và biến đổi khả nghịch $X=BY$, thì $X$ Gaussian với mean $B E[Y]$ và covariance $B\operatorname{Cov}(Y)B^\top$. Với ma trận chữ nhật, giả nghịch đảo chỉ tạo một phép biến đổi tuyến tính của $Y$, không tự giải quyết suy luận ngược.
### 5.3. Phân phối Bernoulli, Binomial và Beta

**Bernoulli distribution** (phân phối Bernoulli) mô tả một kết quả nhị phân $x\in\{0,1\}$ với xác suất thành công $\mu$: $p(x\mid\mu)=\mu^x(1-\mu)^{1-x}$. Kỳ vọng là $\mu$, phương sai là $\mu(1-\mu)$. Viết 0/1 ở số mũ là cách gọn để gộp hai trường hợp.

**Binomial distribution** (phân phối nhị thức) đếm số thành công $m$ trong $N$ phép thử Bernoulli độc lập:
$p(m\mid N,\mu)=\binom Nm\mu^m(1-\mu)^{N-m}$; kỳ vọng $N\mu$, phương sai $N\mu(1-\mu)$.

**Beta distribution** (phân phối Beta) mô tả tham số liên tục $\mu\in[0,1]$:
$$p(\mu\mid\alpha,\beta)=\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\mu^{\alpha-1}(1-\mu)^{\beta-1},\quad \alpha,\beta>0.$$
Hàm Gamma thỏa $\Gamma(t)=\int_0^\infty x^{t-1}e^{-x}\,dx$ với $t>0$ và $\Gamma(t+1)=t\Gamma(t)$. Hệ số Gamma chuẩn hóa mật độ. $\alpha$ thiên khối xác suất về 1, $\beta$ thiên về 0. Khi $\alpha=\beta=1$, phân phối đều; cả hai nhỏ hơn 1 tạo dạng hai đỉnh gần hai đầu; cả hai lớn hơn 1 tạo một đỉnh; nếu còn bằng nhau thì đối xứng quanh $1/2$ và mode, mean ở giữa. Mean là $\alpha/(\alpha+\beta)$, variance là $\alpha\beta/[(\alpha+\beta)^2(\alpha+\beta+1)]$.

### 5.4. Liên hợp và thống kê đủ

**Conjugate prior** (prior liên hợp) là prior mà hậu nghiệm có cùng dạng phân phối. Điều này biến cập nhật Bayes thành cập nhật tham số. Ví dụ, với $h$ lần thành công trong $N$ phép thử và prior $\operatorname{Beta}(\alpha,\beta)$, hậu nghiệm là $\operatorname{Beta}(\alpha+h,\beta+N-h)$. Với một quan sát Bernoulli $x$, tham số thành $(\alpha+x,\beta+1-x)$.

**Sufficient statistic** (thống kê đủ) là hàm của dữ liệu giữ toàn bộ thông tin về tham số cần suy luận. Định lý Fisher–Neyman nói $T(x)$ đủ cho $\theta$ khi và chỉ khi $p(x\mid\theta)=h(x)g_\theta(T(x))$, trong đó $h$ không phụ thuộc $\theta$. Với Bernoulli, tổng số lần thành công là thống kê đủ; thứ tự quan sát không cần thiết cho suy luận về xác suất thành công.

Một số cặp liên hợp thường gặp:

| Likelihood | Prior liên hợp | Hậu nghiệm |
|---|---|---|
| Bernoulli | Beta | Beta |
| Binomial | Beta | Beta |
| Gaussian, trung bình chưa biết | Gaussian | Gaussian |
| Gaussian, phương sai vô hướng chưa biết | inverse-Gamma | inverse-Gamma |
| Gaussian đa biến, hiệp phương sai chưa biết | inverse-Wishart | inverse-Wishart |
| Multinomial | Dirichlet | Dirichlet |

### 5.5. Họ mũ

**Exponential family** (họ mũ) có dạng
$$p(x\mid\theta)=h(x)\exp(\theta^\top\phi(x)-A(\theta)).$$
Ở đây $\phi(x)$ là véc-tơ thống kê đủ, $\theta$ là **natural parameters** (tham số tự nhiên), còn $A(\theta)$ là hàm log-partition bảo đảm tổng hoặc tích phân bằng 1. $h(x)$ không phụ thuộc tham số. Dạng trực giác thường viết $p(x\mid\theta)\propto\exp(\theta^\top\phi(x))$.

Gaussian một chiều dùng $\phi(x)=(x,x^2)^\top$ và tham số tự nhiên $\theta=(\mu/\sigma^2,-1/(2\sigma^2))^\top$. Bernoulli có $\phi(x)=x$, $\theta=\log(\mu/(1-\mu))$ và $A(\theta)=\log(1+e^\theta)$. Ánh xạ ngược là sigmoid $\mu=1/(1+e^{-\theta})$, đưa số thực về $(0,1)$.

### 5.6. Phép biến đổi biến ngẫu nhiên

Với biến rời rạc và hàm khả nghịch $Y=U(X)$, $P(Y=y)=P(X=U^{-1}(y))$. Với biến liên tục, có hai cách: tìm CDF $F_Y(y)=P(Y\le y)$ rồi đạo hàm; hoặc dùng công thức đổi biến với trị tuyệt đối đạo hàm nghịch đảo. Nếu hàm không đơn ánh, phải cộng đóng góp từ mọi nghiệm $x_i$ của $U(x_i)=y$:
$$f_Y(y)=\sum_i f_X(x_i)\left|\frac{dx_i}{dy}\right|.$$

**Probability integral transform** (phép biến đổi tích phân xác suất) cho biết nếu CDF liên tục, tăng nghiêm ngặt thì $F_X(X)$ phân phối đều trên $[0,1]$. Vì vậy có thể lấy $U\sim\operatorname{Uniform}(0,1)$ rồi đặt $X=F_X^{-1}(U)$ để lấy mẫu từ phân phối mong muốn, nếu tính được nghịch đảo. Kỹ thuật này cũng dùng trong kiểm định giả thuyết và là nền tảng cho copula.

## 6. Giải thích chi tiết

Họ mũ hữu ích vì nhiều dữ liệu chỉ cần một số thống kê gọn để cập nhật tham số. Khi lấy mẫu độc lập, tổng các thống kê đủ thường vẫn là thống kê đủ. Các phân phối trong họ này có prior liên hợp thuận tiện; ước lượng cực đại hợp lý thường có cấu trúc tốt, và log-likelihood là hàm lõm theo tham số tự nhiên trong thiết lập chuẩn. Họ mũ không có nghĩa mọi bài toán suy luận đều dễ hoặc mọi mô hình phù hợp dữ liệu.

> [!TIP] Nhìn phần phụ thuộc
> Khi kiểm tra một phân phối có thuộc họ mũ hay không, gom mọi phần phụ thuộc dữ liệu vào $\phi(x)$; gom phần phụ thuộc tham số vào $\theta$ và $A(\theta)$.

Phép đổi biến điều chỉnh mật độ vì khoảng nhỏ ở miền đầu vào có thể bị co hoặc giãn. Với $y=U(x)$ đơn điệu, $f_Y(y)=f_X(U^{-1}(y))|dU^{-1}(y)/dy|$. Dấu trị tuyệt đối bảo toàn mật độ không âm và tổng xác suất. Cách CDF thường dễ hiểu hơn; cách Jacobian thường nhanh hơn.

> [!WARNING] Kiểm tra miền giá trị
> Mật độ mới chỉ có trên miền mà phép biến đổi có thể đạt tới. Ví dụ $X^2$ không thể âm; ngoài miền đó mật độ bằng 0.

Ba mức mô tả phân phối cần phân biệt: một phân phối cụ thể với tham số cố định; một dạng phân phối với tham số chưa biết cần ước lượng; và cả họ các dạng phân phối. Tên phân phối được tạo ra để mô hình hóa một số hiện tượng, nhưng có thể dùng trong bối cảnh khác nếu giả định phù hợp. Các họ mũ là lớp có thống kê đủ hữu hạn chiều trong bối cảnh lấy mẫu lặp độc lập; nói chung, mô hình phi tham số có thể cần độ phức tạp tăng theo dữ liệu.

## 7. Ví dụ minh họa

Giả sử một nhóm ghi nhận kết quả của các lần kiểm tra nhị phân. Trước khi có dữ liệu, họ đặt xác suất thành công $\theta$ có prior $\operatorname{Beta}(2,3)$. Sau đó quan sát 4 lần thành công và 2 lần thất bại.

1. Likelihood của dữ liệu tỉ lệ với $\theta^4(1-\theta)^2$.
2. Prior tỉ lệ với $\theta^{2-1}(1-\theta)^{3-1}$.
3. Nhân hai biểu thức, số mũ thành công là $4+2-1=5$, số mũ thất bại là $2+3-1=4$.
4. Hậu nghiệm là $\operatorname{Beta}(6,5)$. Mean hậu nghiệm là $6/11$.

Điều cần lưu là hai số đếm thành công và thất bại, không cần thứ tự của sáu kết quả. Đây vừa là cập nhật liên hợp, vừa minh họa thống kê đủ.

## 8. Thực hành

Cho $X$ có mật độ $f_X(x)=3x^2$ trên $0\le x\le1$, và $Y=X^2$. Hãy tìm miền của $Y$, CDF và mật độ.

- [ ] Xác định miền giá trị của $Y$.
- [ ] Viết $F_Y(y)=P(X^2\le y)$.
- [ ] Lấy đạo hàm để tìm $f_Y(y)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Vì $X$ nằm từ 0 đến 1, nên $Y$ cũng nằm từ 0 đến 1. Với miền này, $F_Y(y)=P(X\le\sqrt y)=\int_0^{\sqrt y}3x^2dx=y^{3/2}$. Do đó $f_Y(y)=\frac32\sqrt y$ trên $[0,1]$, và bằng 0 ngoài miền này. Tích phân mật độ bằng 1.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hỗn hợp Gaussian với tổng Gaussian** — hỗn hợp chọn một thành phần, còn tổng cộng các biến ngẫu nhiên; hai thao tác có phân phối khác nhau.
- **Nhầm likelihood với hậu nghiệm** — likelihood xem tham số là biến tự do của hàm; hậu nghiệm còn nhân prior và chuẩn hóa.
- **Nhầm thống kê đủ với dữ liệu đầy đủ** — thống kê đủ là hàm tóm tắt giữ thông tin về tham số, không nhất thiết tái tạo từng quan sát.
- **Nhầm thay biến với thay tên biến** — phải tính hệ số co giãn $|dx/dy|$ và kiểm tra miền hỗ trợ.

## 10. Giải thích bằng lời của bạn

1. Vì sao tổng số lần thành công đủ để cập nhật xác suất Bernoulli?
2. Hãy giải thích vai trò của $A(\theta)$ trong họ mũ.
3. Vì sao phương sai hỗn hợp còn phụ thuộc vào khoảng cách giữa các trung bình?
4. Mô tả bằng lời cách tìm mật độ của một biến đổi đơn điệu.

## 11. Câu hỏi ôn tập

### Câu 1

Với prior $\operatorname{Beta}(\alpha,\beta)$ và $h$ thành công trong $N$ phép thử Bernoulli độc lập, hậu nghiệm là gì?

A. $\operatorname{Beta}(\alpha+h,\beta+N-h)$  
B. $\operatorname{Beta}(\alpha+N,\beta+h)$  
C. $\operatorname{Beta}(h,N-h)$  
D. $\operatorname{Binomial}(N,\alpha+\beta)$  

**Đáp án:** A. **Giải thích:** Thành công cộng vào tham số thứ nhất, thất bại cộng vào tham số thứ hai.

### Câu 2

Trong biểu thức họ mũ $p(x\mid\theta)=h(x)\exp(\theta^\top\phi(x)-A(\theta))$, $\phi(x)$ đóng vai trò nào?

A. Hệ số chuẩn hóa chỉ phụ thuộc tham số  
B. Véc-tơ thống kê đủ của dữ liệu  
C. Ma trận hiệp phương sai của biến  
D. Hàm phân phối tích lũy của $X$  

**Đáp án:** B. **Giải thích:** Mọi phụ thuộc của dữ liệu liên quan đến tham số được gom qua thống kê đủ.

### Câu 3

Nếu $X\sim\mathcal N(\mu,\Sigma)$ và $Y=AX+b$, hiệp phương sai của $Y$ là gì?

A. $A\Sigma+b$  
B. $A\mu A^\top$  
C. $A\Sigma A^\top$  
D. $\Sigma+b b^\top$  

**Đáp án:** C. **Giải thích:** Hằng số dịch chuyển không làm đổi hiệp phương sai; phép tuyến tính biến đổi nó thành $A\Sigma A^\top$.

### Câu 4

Cặp nào dưới đây là liên hợp thường dùng cho likelihood Multinomial?

A. Gaussian và Gaussian  
B. Beta và Bernoulli  
C. inverse-Gamma và Gaussian vô hướng  
D. Dirichlet và Dirichlet  

**Đáp án:** D. **Giải thích:** Prior Dirichlet cho hậu nghiệm Dirichlet khi likelihood là Multinomial.

### Câu 5

Chọn các phát biểu đúng về phép đổi biến liên tục (chọn nhiều).

A. Mật độ mới cần hệ số Jacobian  
B. Biến đổi bình phương luôn khả nghịch trên toàn trục thực  
C. Nếu có nhiều nghiệm nghịch đảo thì cộng đóng góp của từng nghiệm  
D. Mật độ biến đổi phải có tổng tích phân bằng 0  

**Đáp án:** A, C. **Giải thích:** Hệ số Jacobian bù độ co giãn; các nhánh nghịch đảo đều đóng góp. Hàm bình phương không đơn ánh trên toàn trục, và mật độ hợp lệ tích phân bằng 1.

### Câu 6

Đúng hay sai: Nếu CDF $F_X$ liên tục và tăng nghiêm ngặt thì $F_X(X)$ có phân phối đều trên $[0,1]$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là phép biến đổi tích phân xác suất.

### Câu 7

Vì sao tổng số lần thành công có thể thay thế thứ tự kết quả khi suy luận xác suất thành công trong mô hình Bernoulli?

**Đáp án:** Likelihood phụ thuộc dữ liệu qua số lần thành công và thất bại, không phụ thuộc thứ tự. Vì vậy tổng số lần thành công là thống kê đủ cho tham số xác suất thành công.

## 12. Tóm tắt kiến thức

- Hỗn hợp có phương sai bằng phương sai có điều kiện trung bình cộng với phương sai của trung bình có điều kiện.
- Biến đổi affine của Gaussian vẫn Gaussian; Cholesky giúp tạo mẫu với hiệp phương sai chỉ định.
- Prior liên hợp giữ nguyên dạng khi cập nhật; Beta liên hợp với Bernoulli và Binomial.
- Thống kê đủ nén dữ liệu mà không mất thông tin về tham số; họ mũ biểu diễn nhiều phân phối qua một dạng chung.
- Biến đổi biến ngẫu nhiên cần xét CDF, miền giá trị và hệ số Jacobian.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning, Phần I, Chương 6.
- Định lý Fisher–Neyman.
- Phép biến đổi tích phân xác suất và công thức đổi biến.

## 14. Bài học tiếp theo

Học tiếp [Thực hành xác suất có điều kiện và mô phỏng](./05-thuc-hanh-xac-suat-co-dieu-kien-va-mo-phong.md) để chuyển các công thức xác suất thành mô phỏng và kiểm tra trực giác.
