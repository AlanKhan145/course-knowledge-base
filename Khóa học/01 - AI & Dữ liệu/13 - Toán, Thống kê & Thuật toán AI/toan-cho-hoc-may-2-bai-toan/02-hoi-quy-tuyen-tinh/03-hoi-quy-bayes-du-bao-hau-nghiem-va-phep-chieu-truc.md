---
id: "toan-hoc-may-2--08"
title: "Hồi quy Bayes, dự báo hậu nghiệm và phép chiếu trực giao"
description: "Tính phân phối hậu nghiệm của tham số và dự báo có độ bất định, đồng thời hiểu hồi quy tuyến tính như phép chiếu trực giao."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "hoi-quy", "bayes", "du-bao"]
objectives:
  - "Giải thích sự khác nhau giữa MLE, MAP và hồi quy tuyến tính Bayes."
  - "Tính trung bình và hiệp phương sai hậu nghiệm trong mô hình hồi quy Gaussian."
  - "Phân biệt bất định tham số với nhiễu quan sát khi dự báo."
  - "Diễn giải nghiệm bình phương tối thiểu như một phép chiếu trực giao."
prerequisites:
  - "Đặc trưng phi tuyến, ước lượng MAP và chính quy hóa"
assessment: true
---

# Hồi quy Bayes, dự báo hậu nghiệm và phép chiếu trực giao
> [!SUMMARY] Tóm tắt nhanh
> Bài này chuyển từ một nghiệm tham số duy nhất sang phân phối trên các nghiệm và dự báo. Nhờ vậy, mô hình vừa đưa ra giá trị dự đoán vừa cho biết mức độ bất định của nó.

## 1. Tổng quan
Trong hồi quy tuyến tính, dữ liệu có thể phù hợp với nhiều bộ tham số, nhất là khi số đặc trưng lớn hoặc dữ liệu ít. Ước lượng hợp lý cực đại (MLE) và MAP chọn một bộ tham số; hồi quy Bayes giữ lại cả phân phối hậu nghiệm. Bài này phát triển ý tưởng đó thành dự báo hậu nghiệm, đồng thời nối bình phương tối thiểu với hình học phép chiếu. Đây là phần tiếp nối chính quy hóa trước khi chuyển sang đánh giá và chẩn đoán hồi quy.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa MLE, MAP và hồi quy tuyến tính Bayes.
- [ ] Tính trung bình và hiệp phương sai hậu nghiệm trong mô hình hồi quy Gaussian.
- [ ] Phân biệt bất định tham số với nhiễu quan sát khi dự báo.
- [ ] Diễn giải nghiệm bình phương tối thiểu như một phép chiếu trực giao.

## 3. Kiến thức cần chuẩn bị
Đọc [Đặc trưng phi tuyến, ước lượng MAP và chính quy hóa](./02-dac-trung-phi-tuyen-uoc-luong-map-va-chinh-quy-hoa.md). Cần nhớ mô hình $y=\Phi\theta+\epsilon$, trong đó các hàng của $\Phi$ là véc-tơ đặc trưng, và nhiễu Gaussian độc lập có phương sai $\sigma^2$. Với phân phối Gaussian, ma trận hiệp phương sai mô tả độ phân tán quanh trung bình.

## 4. Thử đoán trước
1. Hai mô hình có cùng giá trị dự báo trung bình nhưng độ bất định khác nhau có cung cấp cùng thông tin không?
2. Nếu tăng độ linh hoạt của đa thức, sai số huấn luyện có thể tăng không?
3. Dự báo một quan sát mới có cần tính cả nhiễu đo không?

## 5. Kiến thức cốt lõi

### 5.1. Sai số và quá khớp
**Root mean square error (RMSE, căn bậc hai sai số bình phương trung bình)** là $\sqrt{\frac{1}{N}\sum_{n=1}^N(y_n-\phi(x_n)^\top\theta)^2}$. RMSE cùng đơn vị với đầu ra; nếu giá nhà đo bằng EUR thì RMSE cũng là EUR, còn tổng bình phương sai số có đơn vị EUR$^2$. Negative log-likelihood có thể được chuẩn hóa theo phương sai nhiễu để thành đại lượng không thứ nguyên.

Có thể chọn bậc đa thức bằng cách so sánh RMSE hoặc negative log-likelihood trên tập kiểm tra. Với $N$ điểm và đa thức một biến có $M+1$ hệ số, các bậc $0\le M\le N-1$ là phạm vi tự nhiên để khảo sát. Khi $M<N$ và các vị trí đầu vào phân biệt, ma trận đặc trưng Vandermonde có hạng đầy đủ nên nghiệm duy nhất. Khi $M\ge N$, hệ thường thiếu xác định: có thể có vô số nghiệm khớp như nhau. Ở bậc $N-1$, đa thức có thể đi qua mọi điểm huấn luyện, nhưng dao động mạnh và tổng quát hóa kém.

Trong ví dụ mô phỏng được mô tả trong tài liệu khóa học, tập huấn luyện có $N=10$, tập kiểm tra có 200 điểm trên lưới trong $[-5,5]$. Bậc thấp như 0 hoặc 1 khớp kém; bậc 3 đến 6 trông hợp lý; bậc 9 đi qua hết điểm. Sai số huấn luyện không tăng khi tăng bậc, nhưng sai số kiểm tra giảm lúc đầu rồi tăng rõ từ bậc 6; bậc 4 có sai số kiểm tra nhỏ nhất trong ví dụ đó. Đây là minh họa cho quá khớp, không phải quy luật bậc 4 luôn tốt.

### 5.2. MAP và chính quy hóa
**Maximum a posteriori (MAP, cực đại hậu nghiệm)** tối đa hóa $p(\theta\mid X,Y)\propto p(Y\mid X,\theta)p(\theta)$. Lấy log biến tích thành tổng: log-likelihood cộng log-prior. Vì thế MAP cân bằng độ phù hợp dữ liệu và mức độ hợp lý của tham số theo prior.

Với prior $\theta\sim\mathcal N(0,b^2I)$ và nhiễu phương sai $\sigma^2$, nghiệm là
$$\theta_{MAP}=(\Phi^\top\Phi+\frac{\sigma^2}{b^2}I)^{-1}\Phi^\top y.$$
Số hạng cộng thêm làm ma trận xác định dương, nên nghịch đảo tồn tại. Prior Gaussian kéo tham số về 0, giảm biên độ quá lớn. Prior đơn vị có thể được hiểu là khoảng giá trị thường gặp quanh 0, chẳng hạn trong phạm vi hai độ lệch chuẩn.

**Regularization (chính quy hóa)** thêm phạt vào mất mát. Bình phương tối thiểu chính quy hóa dùng $\|y-\Phi\theta\|_2^2+\lambda\|\theta\|_2^2$; nghiệm là $(\Phi^\top\Phi+\lambda I)^{-1}\Phi^\top y$. Khi $\lambda=\sigma^2/b^2$, nghiệm trùng MAP Gaussian. Phạt chuẩn $L_1$ là **LASSO** (least absolute shrinkage and selection operator); nó thường tạo nghiệm thưa, tức nhiều hệ số bằng 0, hữu ích cho chọn biến. MAP vẫn là một điểm ước lượng và không tự giải quyết mọi dạng quá khớp.

### 5.3. Mô hình hồi quy tuyến tính Bayes
**Bayesian linear regression (hồi quy tuyến tính Bayes)** đặt prior Gaussian $\theta\sim\mathcal N(m_0,S_0)$ và likelihood $y\mid X,\theta\sim\mathcal N(\Phi\theta,\sigma^2I)$. Thay vì chọn một $\theta$, ta suy ra toàn bộ phân phối hậu nghiệm. Phân phối chung là $p(y,\theta\mid X)=p(y\mid X,\theta)p(\theta)$.

| Cách làm | Kết quả về tham số | Dự báo |
|---|---|---|
| MLE | Một điểm tối đa likelihood | Một giá trị từ điểm đó |
| MAP | Một điểm tối đa posterior | Một giá trị từ điểm đó |
| Hồi quy Bayes | Phân phối posterior | Trung bình và độ bất định sau khi lấy trung bình theo posterior |

### 5.4. Prior, posterior và công thức đóng
Với ma trận đặc trưng $\Phi$, posterior vẫn Gaussian:
$$S_N=(S_0^{-1}+\sigma^{-2}\Phi^\top\Phi)^{-1},\qquad m_N=S_N(S_0^{-1}m_0+\sigma^{-2}\Phi^\top y).$$
Likelihood đóng góp thông tin từ dữ liệu; prior đóng góp $S_0^{-1}$ và $S_0^{-1}m_0$. Có thể suy ra bằng cách khai triển dạng bậc hai theo $\theta$ rồi hoàn thành bình phương. Với $x^\top Ax-2a^\top x+c$, ma trận precision là $A$, trung bình tương ứng là $A^{-1}a$.

### 5.5. Dự báo và phép chiếu
Trước dữ liệu, dự báo tại $x_*$ lấy trung bình theo prior. Trung bình là $\phi(x_*)^\top m_0$; phương sai của quan sát mới là $\phi(x_*)^\top S_0\phi(x_*)+\sigma^2$. Sau dữ liệu, thay $m_0,S_0$ bằng $m_N,S_N$. Phần $\phi^\top S_N\phi$ là bất định tham số, còn $\sigma^2$ là nhiễu đo. Với giá trị hàm sạch $f(x_*)=\phi(x_*)^\top\theta$, bỏ $\sigma^2$.

Nếu lấy mẫu nhiều véc-tơ $\theta$ từ prior hoặc posterior rồi biến đổi thành hàm $f(x)=\phi(x)^\top\theta$, ta có phân phối trên các hàm. Dải 67% và 95% thường biểu diễn các khoảng dự báo biên trong minh họa Gaussian; các hàm mẫu cho thấy những hình dạng phù hợp với phân phối.

Bình phương tối thiểu cũng có diễn giải hình học: $\hat y=\Phi\hat\theta$ là hình chiếu trực giao của $y$ lên không gian cột của $\Phi$. Phần dư $r=y-\hat y$ vuông góc với mọi cột của $\Phi$, tức $\Phi^\top r=0$. Khi ma trận thiếu hạng, hình chiếu $\hat y$ vẫn duy nhất dù tham số có thể không duy nhất.

## 6. Giải thích chi tiết
Tăng bậc đa thức mở rộng không gian hàm, nên mô hình có thể giảm sai số huấn luyện bằng cách uốn theo cả nhiễu. Sai số kiểm tra đo khả năng dự báo điểm mới; vì vậy nó có thể tăng dù sai số huấn luyện giảm. Cần phân biệt khớp dữ liệu đã thấy với tổng quát hóa.

> [!TIP] Đọc độ bất định
> Nếu dải posterior rộng tại một đầu miền dữ liệu, mô hình đang thiếu thông tin ở khu vực đó. Trung bình vẫn có thể trông hợp lý, nhưng quyết định dựa vào nó cần thận trọng.

> [!WARNING] Hai loại phương sai
> Phương sai dự báo quan sát mới gồm bất định tham số và nhiễu đo. Bỏ nhiễu chỉ đúng khi mục tiêu là giá trị hàm sạch, không phải quan sát thực tế.

> [!NOTE] MAP là trung bình
> Trong mô hình Gaussian tuyến tính với prior Gaussian, posterior là Gaussian và mode trùng trung bình $m_N$. Do đó dự báo trung bình Bayes trùng dự báo dùng MAP, nhưng Bayes còn giữ phương sai posterior.

Dự báo prior chỉ cần đầu vào mới và prior, không cần dữ liệu huấn luyện. Dự báo posterior thay prior bằng posterior. Marginal likelihood $p(Y\mid X)=\int p(Y\mid X,\theta)p(\theta)d\theta$ là likelihood đã lấy trung bình theo prior, độc lập với $\theta$ và chuẩn hóa posterior. Posterior predictive cũng là kỳ vọng likelihood, nhưng trung bình theo posterior và áp dụng cho mục tiêu mới.

## 7. Ví dụ minh họa
Giả sử có một đặc trưng vô hướng $\phi(x_*)=1$, posterior tham số $\theta\mid X,Y\sim\mathcal N(2,0.25)$ và phương sai nhiễu $\sigma^2=0.36$. Đây là số tính tay để minh họa.

1. Trung bình dự báo là $1\cdot2=2$.
2. Phương sai giá trị hàm sạch là $1\cdot0.25\cdot1=0.25$.
3. Phương sai quan sát mới là $0.25+0.36=0.61$; độ lệch chuẩn là $\sqrt{0.61}$.
4. Dự báo MAP cũng có trung bình 2 vì posterior Gaussian có mode bằng trung bình. Nhưng dự báo MAP đơn lẻ không thể hiện phần phương sai 0.25 hay nhiễu 0.36.

## 8. Thực hành
Cho prior vô hướng $\theta\sim\mathcal N(0,1)$, một quan sát $y=2$ với đặc trưng $\phi(x)=1$ và phương sai nhiễu $\sigma^2=1$. Tính posterior, rồi tính phương sai dự báo của quan sát mới có cùng đặc trưng.

- [ ] Xác định precision posterior từ prior và dữ liệu.
- [ ] Tính trung bình posterior.
- [ ] Cộng phương sai tham số và phương sai nhiễu khi dự báo quan sát.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Với một quan sát, $S_N=(1+1)^{-1}=1/2$. Trung bình $m_N=S_N(0+2)=1$. Phương sai tham số ở đặc trưng 1 là $1/2$; phương sai quan sát mới là $1/2+1=3/2$.
</details>

## 9. Những lỗi thường gặp
- **Nhầm sai số huấn luyện với sai số kiểm tra** — sai số huấn luyện phản ánh dữ liệu đã dùng khớp; sai số kiểm tra gần hơn với khả năng dự báo dữ liệu chưa thấy.
- **Nhầm MAP với hồi quy Bayes** — MAP trả một điểm; hồi quy Bayes giữ phân phối posterior, dù trung bình dự báo có thể trùng MAP.
- **Nhầm bất định tham số với nhiễu đo** — thành phần $\phi^\top S_N\phi$ đến từ tham số; $\sigma^2$ đến từ quan sát.
- **Nhầm nghiệm tham số duy nhất với dự báo duy nhất** — ma trận thiếu hạng có thể cho nhiều tham số cùng hình chiếu và cùng giá trị khớp.

## 10. Giải thích bằng lời của bạn
1. Vì sao sai số huấn luyện có thể giảm trong khi tổng quát hóa xấu đi?
2. Prior Gaussian tác động thế nào lên nghiệm MAP?
3. Dự báo hậu nghiệm khác dự báo MAP ở thông tin nào?
4. Phép chiếu trực giao nói gì về phần dư?

## 11. Câu hỏi ôn tập

### Câu 1
RMSE khác tổng bình phương sai số ở điểm nào?

A. RMSE có cùng đơn vị với đầu ra và được lấy trung bình trước khi căn bậc hai.  
B. RMSE luôn không thứ nguyên, còn tổng bình phương sai số luôn cùng đơn vị đầu ra.  
C. RMSE chỉ dùng được trên tập huấn luyện, không dùng trên tập kiểm tra.  
D. RMSE phạt hệ số mô hình trực tiếp thay vì phần dư.  

**Đáp án:** A. **Giải thích:** RMSE có cùng đơn vị đầu ra; các lựa chọn còn lại mô tả sai đơn vị hoặc chức năng.

### Câu 2
Khi tăng bậc đa thức trong bài toán bình phương tối thiểu, phát biểu nào phù hợp?

A. Sai số kiểm tra bắt buộc giảm vì mô hình linh hoạt hơn.  
B. Sai số huấn luyện không tăng, nhưng sai số kiểm tra có thể tăng do quá khớp.  
C. Sai số huấn luyện và kiểm tra luôn bằng nhau.  
D. Bậc cao luôn làm nghiệm duy nhất hơn.  

**Đáp án:** B. **Giải thích:** Không gian mô hình lớn hơn có thể khớp dữ liệu huấn luyện hơn nhưng tổng quát hóa kém; các khẳng định còn lại không được bảo đảm.

### Câu 3
Với prior Gaussian đẳng hướng $\mathcal N(0,b^2I)$ và nhiễu phương sai $\sigma^2$, hệ số phạt L2 tương ứng với MAP là gì?

A. $b^2/\sigma^2$  
B. $b^2+\sigma^2$  
C. $\sigma^2/b^2$  
D. $1/(b^2+\sigma^2)$  

**Đáp án:** C. **Giải thích:** So sánh nghiệm MAP và nghiệm chính quy hóa cho $\lambda=\sigma^2/b^2$.

### Câu 4

Trong dự báo hồi quy Bayes, phát biểu nào đúng về phương sai? (chọn nhiều)

A. Phương sai của giá trị hàm sạch gồm bất định tham số posterior, không gồm nhiễu đo.  
B. Phương sai dự báo quan sát mới bằng phương sai tham số cộng với $\sigma^2$.  
C. Dùng prior thay posterior sau khi đã quan sát dữ liệu huấn luyện.  
D. Phương sai posterior của tham số không phụ thuộc các đầu vào huấn luyện.  

**Đáp án:** A, B. **Giải thích:** Giá trị hàm sạch có phương sai $\phi(x_*)^\top S_N\phi(x_*)$; quan sát mới cộng thêm nhiễu $\sigma^2$. Hai phát biểu còn lại sai vì dự báo sau huấn luyện dùng posterior và $S_N$ phụ thuộc ma trận đặc trưng huấn luyện.
### Câu 5
Đúng hay sai: marginal likelihood là likelihood được lấy trung bình theo prior trên tham số.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $p(Y\mid X)=\int p(Y\mid X,\theta)p(\theta)d\theta$.

### Câu 6
Trong hồi quy Bayes Gaussian, tại sao dự báo trung bình posterior trùng dự báo dùng MAP?

**Đáp án:** Posterior Gaussian có mode bằng trung bình $m_N$, nên hai cách dùng cùng giá trị tham số cho trung bình dự báo; hồi quy Bayes vẫn cung cấp thêm phương sai dự báo.

## 12. Tóm tắt kiến thức
- RMSE cùng đơn vị đầu ra; sai số huấn luyện giảm không đảm bảo tổng quát hóa tốt.
- Prior Gaussian tạo phạt L2 và dẫn tới nghiệm MAP ổn định hơn.
- Hồi quy Bayes tính posterior Gaussian thay vì chỉ giữ một điểm tham số.
- Dự báo posterior có trung bình $\phi^\top m_N$ và phương sai tham số $\phi^\top S_N\phi$.
- Quan sát mới còn có phương sai nhiễu $\sigma^2$; giá trị hàm sạch thì không.
- Bình phương tối thiểu là phép chiếu lên không gian cột, với phần dư vuông góc không gian đó.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning
- Bayesian linear regression
- Orthogonal projection and least squares

## 14. Bài học tiếp theo
Học tiếp [Đánh giá và chẩn đoán hồi quy](./04-danh-gia-va-chan-doan-hoi-quy.md) để kiểm tra chất lượng dự báo và nhận diện vấn đề trong mô hình.
