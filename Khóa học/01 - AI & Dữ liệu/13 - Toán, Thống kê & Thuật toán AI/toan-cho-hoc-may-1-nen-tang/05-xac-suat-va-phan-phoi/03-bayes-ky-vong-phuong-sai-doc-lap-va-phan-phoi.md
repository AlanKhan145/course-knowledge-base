---
id: "toan-hoc-may--26"
title: "Bayes, kỳ vọng, phương sai, độc lập và phân phối Gaussian"
description: "Vận dụng Bayes, kỳ vọng và hiệp phương sai để mô tả bất định, kiểm tra độc lập và tính toán với phân phối Gaussian."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["xac-suat", "bayes", "phuong-sai", "gaussian"]
objectives:
  - "Giải thích và vận dụng định lý Bayes để cập nhật xác suất khi có bằng chứng."
  - "Tính kỳ vọng, phương sai, hiệp phương sai và tương quan; diễn giải ma trận hiệp phương sai."
  - "Phân biệt độc lập, độc lập có điều kiện và không tương quan."
  - "Nhận diện phân phối Gaussian và vận dụng quy tắc về biên, điều kiện, tổng và biến đổi affine."
prerequisites:
  - "Xác suất rời rạc, liên tục, quy tắc tổng và quy tắc tích"
assessment: true
---

# Bayes, kỳ vọng, phương sai, độc lập và phân phối Gaussian

> [!SUMMARY] Tóm tắt nhanh
> Bài học kết nối xác suất có điều kiện với các đại lượng mô tả trung tâm, độ phân tán và quan hệ giữa biến ngẫu nhiên. Những công cụ này giúp cập nhật niềm tin từ dữ liệu và xây dựng các mô hình xác suất thường gặp trong học máy.

## 1. Tổng quan

Khi quan sát dữ liệu, ta thường muốn cập nhật khả năng của một giả thuyết, tóm tắt dữ liệu bằng vài con số và hiểu các đại lượng có cùng thay đổi hay không. Định lý Bayes giải quyết việc cập nhật xác suất; kỳ vọng và phương sai mô tả vị trí và độ phân tán. Hiệp phương sai, tương quan và độc lập mô tả quan hệ giữa biến. Cuối bài, phân phối Gaussian cho ta một mô hình liên tục linh hoạt, có các phép tính biên, điều kiện và biến đổi đặc biệt thuận tiện.

## 2. Mục tiêu học tập

- [ ] Giải thích và vận dụng định lý Bayes để cập nhật xác suất khi có bằng chứng.
- [ ] Tính kỳ vọng, phương sai, hiệp phương sai và tương quan; diễn giải ma trận hiệp phương sai.
- [ ] Phân biệt độc lập, độc lập có điều kiện và không tương quan.
- [ ] Nhận diện phân phối Gaussian và vận dụng quy tắc về biên, điều kiện, tổng và biến đổi affine.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Xác suất rời rạc, liên tục, quy tắc tổng và quy tắc tích](./02-xac-suat-roi-rac-lien-tuc-quy-tac-tong-va-quy-tac.md). Hai ý cần nhớ: xác suất có điều kiện là $p(A\mid B)=p(A,B)/p(B)$ khi $p(B)>0$; kỳ vọng của biến rời rạc là tổng giá trị nhân xác suất, còn biến liên tục dùng tích phân mật độ.

## 4. Thử đoán trước

1. Nếu một phép đo dương thường gặp ở người có bệnh nhưng bệnh hiếm, phép đo dương có đồng nghĩa chắc chắn mắc bệnh không?
2. Hai biến có hiệp phương sai bằng không có nhất thiết độc lập không?
3. Nếu cộng một hằng số vào mọi giá trị của biến, phương sai đổi thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Bayes: cập nhật từ bằng chứng

**Định lý Bayes** viết xác suất của giả thuyết $H$ sau khi thấy bằng chứng $E$ thành
$$p(H\mid E)=\frac{p(E\mid H)p(H)}{p(E)}.$$
Trong đó $p(H)$ là xác suất tiên nghiệm, $p(E\mid H)$ là khả năng thấy bằng chứng nếu giả thuyết đúng, còn $p(H\mid E)$ là xác suất hậu nghiệm. Mẫu số chuẩn hóa các khả năng; với hai trường hợp $H$ và $\neg H$, $p(E)=p(E\mid H)p(H)+p(E\mid\neg H)p(\neg H)$.

### 5.2. Kỳ vọng và phương sai

**Kỳ vọng** $\mathbb E[X]$ là trung bình có trọng số theo phân phối. Tính tuyến tính cho biết $\mathbb E[aX+bY+c]=a\mathbb E[X]+b\mathbb E[Y]+c$, không cần giả sử $X,Y$ độc lập. **Phương sai** $\operatorname{Var}(X)=\mathbb E[(X-\mu)^2]$, với $\mu=\mathbb E[X]$, đo độ phân tán quanh trung bình; độ lệch chuẩn là căn bậc hai phương sai và có cùng đơn vị với $X$.

Công thức điểm thô là $\operatorname{Var}(X)=\mathbb E[X^2]-(\mathbb E[X])^2$. Với dữ liệu $x_1,\ldots,x_N$, trung bình mẫu $\bar x=\frac1N\sum_n x_n$ và hiệp phương sai thực nghiệm $\Sigma=\frac1N\sum_n(x_n-\bar x)(x_n-\bar x)^\top$ là các đại lượng tính từ quan sát. Đây là ước lượng có chệch theo quy ước đang dùng; phiên bản hiệu chỉnh không chệch thay mẫu số $N$ bằng $N-1$.

### 5.3. Hiệp phương sai, ma trận và tương quan

**Hiệp phương sai** $\operatorname{Cov}(X,Y)=\mathbb E[(X-\mathbb E X)(Y-\mathbb E Y)]=\mathbb E[XY]-\mathbb E[X]\mathbb E[Y]$ cho biết hai biến cùng lệch khỏi trung bình theo hướng nào. Dương thường biểu thị xu hướng cùng tăng, âm biểu thị xu hướng ngược chiều. Phương sai chính là hiệp phương sai của biến với chính nó.

Với véc-tơ ngẫu nhiên $X\in\mathbb R^D$, ma trận hiệp phương sai là $\Sigma=\mathbb E[(X-\mu)(X-\mu)^\top]=\mathbb E[XX^\top]-\mu\mu^\top$. Đường chéo là phương sai từng tọa độ; ngoài đường chéo là hiệp phương sai giữa từng cặp. Ma trận đối xứng và nửa xác định dương. **Tương quan** chuẩn hóa hiệp phương sai: $\rho_{XY}=\operatorname{Cov}(X,Y)/(\sigma_X\sigma_Y)$, nằm trong $[-1,1]$ nếu các độ lệch chuẩn dương. Ma trận tương quan là ma trận hiệp phương sai sau khi chuẩn hóa từng biến bằng độ lệch chuẩn.

| Đại lượng | Đơn vị | Diễn giải |
|---|---|---|
| Phương sai | Bình phương đơn vị của biến | Mức phân tán quanh trung bình |
| Hiệp phương sai | Tích đơn vị hai biến | Chiều đồng biến thiên, phụ thuộc thang đo |
| Tương quan | Không đơn vị | Mức liên hệ tuyến tính đã chuẩn hóa |

### 5.4. Biến đổi và cộng biến ngẫu nhiên

Với véc-tơ $Y=AX+b$, nếu $X$ có trung bình $\mu$ và hiệp phương sai $\Sigma$, thì $\mathbb E[Y]=A\mu+b$ và $\operatorname{Cov}(Y)=A\Sigma A^\top$. Cộng hằng số chỉ tịnh tiến trung bình, không đổi phương sai. Với hai biến, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$; dấu trừ đổi dấu hai hạng hiệp phương sai. Nếu độc lập, hiệp phương sai bằng không và phương sai tổng bằng tổng phương sai.

### 5.5. Độc lập và độc lập có điều kiện

**Độc lập thống kê** nghĩa là phân phối kết hợp tách thành tích: $p(x,y)=p(x)p(y)$. Khi độc lập, biết một biến không cung cấp thêm thông tin về biến kia; $p(y\mid x)=p(y)$ và hiệp phương sai bằng không. Chiều ngược không luôn đúng: hiệp phương sai chỉ nhận ra phụ thuộc tuyến tính.

**Độc lập có điều kiện** của $X,Y$ khi biết $Z$ được viết $X\perp\!\!\!\perp Y\mid Z$, nghĩa là $p(x,y\mid z)=p(x\mid z)p(y\mid z)$ với mọi giá trị $z$. Tương đương, khi đã biết $z$, việc biết $y$ không làm đổi phân phối của $x$: $p(x\mid y,z)=p(x\mid z)$. Độc lập là trường hợp đặc biệt khi không có biến điều kiện.

**Độc lập và cùng phân phối** (**i.i.d.**) nghĩa là các biến trong mẫu vừa độc lập lẫn nhau (mọi tập con cũng độc lập), vừa đến từ cùng một phân phối. Đây là giả định phổ biến nhưng không phải lúc nào dữ liệu thực cũng thỏa.

### 5.6. Phân phối Gaussian

**Phân phối Gaussian** (phân phối chuẩn) một chiều có mật độ
$$p(x\mid\mu,\sigma^2)=\frac{1}{\sqrt{2\pi\sigma^2}}\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right).$$
Tham số $\mu$ là trung bình, $\sigma^2>0$ là phương sai. Gaussian nhiều chiều được xác định bởi véc-tơ trung bình $\mu$ và ma trận hiệp phương sai xác định dương $\Sigma$:
$$p(x\mid\mu,\Sigma)=(2\pi)^{-D/2}|\Sigma|^{-1/2}\exp\left(-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\right).$$
Ký hiệu $X\sim\mathcal N(\mu,\Sigma)$. Trường hợp $\mu=0,\Sigma=I$ gọi là Gaussian chuẩn. Gaussian xuất hiện tự nhiên trong tổng của nhiều biến i.i.d. theo định lý giới hạn trung tâm, đồng thời hữu ích vì nhiều phép tính có dạng đóng. Gaussian biên và Gaussian có điều kiện vẫn là Gaussian; tổng của Gaussian độc lập và biến đổi affine cũng giữ dạng Gaussian.

## 6. Giải thích chi tiết

Trong thực nghiệm, hiệp phương sai tổng thể là đặc trưng của phân phối thật; hiệp phương sai thực nghiệm thay kỳ vọng bằng trung bình trên hữu hạn quan sát. Công thức điểm thô tính được bằng cách cộng bình phương và bình phương tổng, nhưng nếu hai số lớn gần bằng nhau, phép trừ có thể mất độ chính xác dấu phẩy động. Cách tính quanh trung bình thường ổn định hơn. Một đồng nhất thức khác là trung bình của $(x_i-x_j)^2$ trên mọi cặp có thứ tự bằng hai lần phương sai thực nghiệm dùng mẫu số $N$: các khoảng cách cặp đôi quy về độ lệch quanh tâm.

> [!TIP] Mẹo
> Với $Y=AX+b$, hãy biến đổi trung bình bằng cả phép nhân và phép cộng; hiệp phương sai chỉ chịu phép nhân: $A\Sigma A^\top$. Công thức này cũng giải thích vì sao tịnh tiến không làm thay đổi độ phân tán.

Phương sai của tổng có thêm hiệp phương sai vì hai biến có thể cùng dao động. Nếu $X,Y$ không tương quan, $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$, giống định lý Pythagoras về bình phương độ dài. Có thể xem biến ngẫu nhiên đã trừ trung bình như véc-tơ; tích vô hướng tương ứng là hiệp phương sai, độ dài là độ lệch chuẩn, và góc có cosin bằng tương quan. Cách nhìn này hữu ích cho trực giác, nhưng không biến khoảng cách Euclid giữa các mật độ thành thước đo tốt phổ quát. Phân phối bị ràng buộc bởi tính không âm và tổng khối lượng bằng một; hình học thông tin nghiên cứu không gian này. KL divergence là một độ phân kỳ thường dùng, thuộc các họ rộng hơn như Bregman divergence và f-divergence.

> [!WARNING] Lưu ý độc lập
> $\operatorname{Cov}(X,Y)=0$ không đủ để kết luận độc lập. Chẳng hạn, nếu $X$ đối xứng quanh 0 và $Y=X^2$, thì $X,Y$ phụ thuộc; nhưng khi $\mathbb E[X]=0$ và $\mathbb E[X^3]=0$, ta có $\operatorname{Cov}(X,Y)=\mathbb E[X^3]=0$.

Gaussian nhiều chiều có thể chia biến thành hai khối $X,Y$, với ma trận hiệp phương sai gồm các khối $\Sigma_{XX},\Sigma_{XY},\Sigma_{YX},\Sigma_{YY}$. Biên của $X$ lấy trực tiếp $\mu_X,\Sigma_{XX}$ bằng cách tích phân bỏ $Y$. Khi đã quan sát $Y=y$, phân phối điều kiện của $X$ có
$$\mu_{X\mid y}=\mu_X+\Sigma_{XY}\Sigma_{YY}^{-1}(y-\mu_Y),\quad
\Sigma_{X\mid y}=\Sigma_{XX}-\Sigma_{XY}\Sigma_{YY}^{-1}\Sigma_{YX}.$$
Công thức cho thấy quan sát $y$ điều chỉnh trung bình theo liên hệ chéo; độ bất định giảm theo phần thông tin được giải thích. Nếu hai khối độc lập Gaussian thì khối chéo bằng không và quan sát $Y$ không đổi phân phối $X$.

Tích của hai mật độ Gaussian theo cùng biến vẫn tỷ lệ với một mật độ Gaussian. Nếu các tham số lần lượt là $(a,A)$ và $(b,B)$ thì hiệp phương sai mới $C=(A^{-1}+B^{-1})^{-1}$, trung bình $m=C(A^{-1}a+B^{-1}b)$. Còn có hằng số tỷ lệ $k=\mathcal N(a\mid b,A+B)=\mathcal N(b\mid a,A+B)$. Tích không nhất thiết tự tích phân thành một; $k$ giữ vai trò chuẩn hóa. Tính chất này xuất hiện khi kết hợp likelihood và prior trong suy luận Bayes.

## 7. Ví dụ minh họa

Giả sử bộ lọc thư đánh dấu thư khi phát hiện một tín hiệu. Trong một tình huống giả định, xác suất thư rác là $0.1$, bộ lọc báo tín hiệu ở thư rác với xác suất $0.8$, và báo tín hiệu ở thư thường với xác suất $0.2$. Ta cần xác suất thư thực sự là rác sau khi có tín hiệu.

1. Xác suất tín hiệu là $0.8\cdot0.1+0.2\cdot0.9=0.26$.
2. Bayes cho $p(\text{rác}\mid\text{tín hiệu})=0.8\cdot0.1/0.26=\frac4{13}\approx0.308$.
3. Vậy tín hiệu làm xác suất tăng từ $0.1$ lên khoảng $0.308$, nhưng chưa làm nó thành chắc chắn. Lý do là thư thường chiếm phần lớn trong giả định ban đầu và đôi khi cũng tạo tín hiệu.

Tiếp theo, giả sử hai phép đo $X,Y$ có phương sai lần lượt là $4,9$ và hiệp phương sai $-2$. Khi đó phương sai tổng là $4+9+2(-2)=9$, còn phương sai hiệu là $4+9-2(-2)=17$. Dấu âm cho biết phép đo có xu hướng lệch ngược chiều, làm tổng ổn định hơn nhưng hiệu dao động hơn. Các con số ở ví dụ này là số tính tay.

## 8. Thực hành

Giả sử một biến ngẫu nhiên $X$ có $\mathbb E[X]=3$, $\operatorname{Var}(X)=4$. Một biến độc lập $Y$ có $\mathbb E[Y]=1$, $\operatorname{Var}(Y)=9$. Đặt $Z=2X+Y+5$.

- [ ] Tính $\mathbb E[Z]$.
- [ ] Tính $\operatorname{Var}(Z)$.
- [ ] Nêu giả định nào giúp bỏ hạng hiệp phương sai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tính tay: $\mathbb E[Z]=2\cdot3+1+5=12$. Vì $X,Y$ độc lập, $\operatorname{Cov}(X,Y)=0$. Do đó $\operatorname{Var}(Z)=4\operatorname{Var}(X)+\operatorname{Var}(Y)=4\cdot4+9=25$. Hằng số 5 không làm thay đổi phương sai; độc lập cho phép bỏ hiệp phương sai.

</details>

## 9. Những lỗi thường gặp

- **Nhầm xác suất hậu nghiệm với likelihood** — $p(H\mid E)$ hỏi giả thuyết sau bằng chứng; $p(E\mid H)$ hỏi bằng chứng nếu giả thuyết đúng.
- **Nhầm phương sai với độ lệch chuẩn** — phương sai bình phương đơn vị; độ lệch chuẩn là căn phương sai.
- **Nhầm không tương quan với độc lập** — độc lập kéo theo không tương quan khi moment tồn tại, nhưng chiều ngược có thể sai.
- **Nhầm hiệp phương sai với tương quan** — hiệp phương sai phụ thuộc đơn vị đo; tương quan đã chuẩn hóa về $[-1,1]$.

## 10. Giải thích bằng lời của bạn

1. Hãy diễn giải từng thành phần của định lý Bayes bằng một ví dụ gần gũi.
2. Vì sao phương sai của tổng có thể khác tổng phương sai?
3. Bạn sẽ giải thích thế nào về sự khác nhau giữa độc lập và không tương quan?
4. Nêu một lý do Gaussian tiện dụng trong mô hình xác suất.

## 11. Câu hỏi ôn tập

### Câu 1

Nếu $X,Y$ độc lập và phương sai hữu hạn, công thức nào đúng cho phương sai tổng?

A. $\operatorname{Var}(X)+\operatorname{Var}(Y)$  
B. $\operatorname{Var}(X)-\operatorname{Var}(Y)$  
C. $\operatorname{Var}(X)\operatorname{Var}(Y)$  
D. $\operatorname{Var}(X)+\operatorname{Var}(Y)+\operatorname{Cov}(X,Y)$  

**Đáp án:** A. **Giải thích:** Độc lập làm hiệp phương sai bằng không; công thức tổng có hai lần hiệp phương sai.

### Câu 2

Trong ma trận hiệp phương sai của một véc-tơ, các phần tử đường chéo biểu diễn điều gì?

A. Tương quan của từng tọa độ với trung bình chung  
B. Phương sai của từng tọa độ  
C. Hiệp phương sai giữa mọi cặp tọa độ  
D. Xác suất biên của từng tọa độ  

**Đáp án:** B. **Giải thích:** Phần tử đường chéo thứ $i$ là $\operatorname{Cov}(X_i,X_i)=\operatorname{Var}(X_i)$.

### Câu 3

Phát biểu nào luôn đúng khi hai biến độc lập và các moment liên quan tồn tại?

A. Hai biến có cùng phương sai  
B. Tương quan của chúng bằng một  
C. Hiệp phương sai của chúng bằng không  
D. Cả hai biến phải có phân phối Gaussian  

**Đáp án:** C. **Giải thích:** Tích kỳ vọng phân rã khi độc lập, nên hiệp phương sai bằng không; các tính chất còn lại không bắt buộc.

### Câu 4

Với $Y=AX+b$, hiệp phương sai của $Y$ bằng biểu thức nào?

A. $A\Sigma+b$  
B. $A^\top\Sigma A$  
C. $A\Sigma A^\top+b$  
D. $A\Sigma A^\top$  

**Đáp án:** D. **Giải thích:** Hằng số tịnh tiến không ảnh hưởng hiệp phương sai; phép biến đổi tuyến tính cho $A\Sigma A^\top$.

### Câu 5

Phát biểu nào đúng về không tương quan? (chọn nhiều)

A. Hiệp phương sai bằng không  
B. Hai biến luôn độc lập  
C. Tương quan bằng không nếu độ lệch chuẩn dương  
D. Mọi phụ thuộc phi tuyến đều bị loại trừ  

**Đáp án:** A, C. **Giải thích:** Không tương quan nghĩa là hiệp phương sai bằng không và khi chuẩn hóa được thì tương quan bằng không; phụ thuộc phi tuyến vẫn có thể tồn tại.

### Câu 6

Đúng hay sai: Nếu $X,Y$ độc lập thì biết giá trị của $Y$ không làm thay đổi phân phối của $X$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Độc lập tương đương $p(x\mid y)=p(x)$ khi xác suất điều kiện được xác định.

### Câu 7

Một Gaussian nhiều chiều được xác định bởi những tham số nào, và Gaussian chuẩn có các tham số đó ra sao?

**Đáp án:** Gaussian nhiều chiều được xác định bởi véc-tơ trung bình $\mu$ và ma trận hiệp phương sai $\Sigma$. Gaussian chuẩn có $\mu=0$ và $\Sigma=I$.

## 12. Tóm tắt kiến thức

- Bayes kết hợp tiên nghiệm, likelihood và bằng chứng để tính hậu nghiệm.
- Kỳ vọng tóm tắt vị trí; phương sai và độ lệch chuẩn tóm tắt độ phân tán.
- Ma trận hiệp phương sai mô tả phương sai từng tọa độ và liên hệ giữa các tọa độ; tương quan chuẩn hóa hiệp phương sai.
- Độc lập kéo theo không tương quan, nhưng không tương quan không đủ để kết luận độc lập.
- Gaussian có dạng ổn định qua lấy biên, điều kiện, biến đổi affine và tổng của các Gaussian độc lập.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Định lý Bayes, kỳ vọng và hiệp phương sai
- Phân phối Gaussian đa biến và suy luận Gaussian

## 14. Bài học tiếp theo

Tiếp tục với [Họ mũ, phân phối liên hợp và phép biến đổi biến ngẫu nhiên](./04-ho-mu-phan-phoi-lien-hop-va-phep-bien-doi-bien-ngau.md) để mở rộng từ Gaussian sang các họ phân phối và cách mô tả biến đổi xác suất.
