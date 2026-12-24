---
id: "toan-hoc-may-2--03"
title: "Ước lượng tham số, mô hình xác suất và lựa chọn mô hình"
description: "Giải thích cách ước lượng tham số bằng rủi ro và xác suất, biểu diễn phụ thuộc, rồi chọn độ phức tạp mô hình phù hợp."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "uoc-luong", "xac-suat", "chon-mo-hinh"]
objectives:
  - "Giải thích và so sánh rủi ro thực nghiệm, rủi ro kỳ vọng, MLE và MAP."
  - "Mô tả vai trò của prior, posterior, biến ẩn và suy luận Bayes trong dự báo."
  - "Đọc phân tích nhân tử của phân phối chung bằng đồ thị xác suất có hướng."
  - "Phân biệt quá khớp, thiếu khớp và mô hình phù hợp để định hướng chọn mô hình."
prerequisites:
  - "Bài trước: Rủi ro thực nghiệm, lớp giả thuyết và kiểm định chéo"
assessment: true
---

# Ước lượng tham số, mô hình xác suất và lựa chọn mô hình

> [!SUMMARY] Tóm tắt nhanh
> Ta có thể tìm tham số bằng cách tối thiểu hóa lỗi trên dữ liệu hoặc tối đa hóa xác suất dữ liệu dưới một mô hình. Prior, biến ẩn và cấu trúc phụ thuộc giúp mô tả điều chưa biết; đánh giá ngoài mẫu giúp chọn mức phức tạp có khả năng khái quát.

## 1. Tổng quan

Ở bài trước, ta đã gặp rủi ro thực nghiệm và kiểm định chéo như cách đo hiệu quả trên dữ liệu hữu hạn. Bài này nối các ý đó với ước lượng tham số và mô hình xác suất: cùng một phép khớp dữ liệu có thể được nhìn như tối thiểu hóa hàm mất mát hoặc tối đa hóa likelihood. Ta cũng sẽ phân biệt một ước lượng tham số đơn lẻ với phân phối hậu nghiệm đầy đủ. Cuối cùng, cấu trúc đồ thị và độ phức tạp mô hình cho biết ta đang giả định điều gì và cần kiểm tra khả năng khái quát ra sao.

## 2. Mục tiêu học tập

- [ ] Giải thích và so sánh rủi ro thực nghiệm, rủi ro kỳ vọng, MLE và MAP.
- [ ] Mô tả vai trò của prior, posterior, biến ẩn và suy luận Bayes trong dự báo.
- [ ] Đọc phân tích nhân tử của phân phối chung bằng đồ thị xác suất có hướng.
- [ ] Phân biệt quá khớp, thiếu khớp và mô hình phù hợp để định hướng chọn mô hình.

## 3. Kiến thức cần chuẩn bị

Đọc [Rủi ro thực nghiệm, lớp giả thuyết và kiểm định chéo](./02-rui-ro-thuc-nghiem-lop-gia-thuyet-va-kiem-dinh-cheo.md) trước. Cần nhớ rằng hàm mất mát đo mức sai của dự đoán, còn tập kiểm định/validation được giữ lại để ước lượng khả năng tổng quát hóa. Hai khái niệm xác suất cần nhớ: phân phối có điều kiện mô tả một biến khi đã biết biến khác; độc lập có nghĩa phân phối chung tách thành tích các phân phối thành phần.

## 4. Thử đoán trước

1. Nếu một mô hình đạt lỗi huấn luyện gần bằng không, điều đó có bảo đảm dự đoán tốt cho dữ liệu mới không?
2. Vì sao giả định nhiễu Gaussian thường dẫn tới bình phương sai số?
3. Khi có nhiều bộ tham số còn hợp lý sau khi quan sát dữ liệu, một dự báo duy nhất có thể bỏ sót điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Từ lỗi huấn luyện đến likelihood

**Empirical risk** (rủi ro thực nghiệm) là trung bình hàm mất mát trên các cặp huấn luyện: $R_{emp}(\theta)=\frac{1}{N}\sum_{n=1}^{N}\ell(y_n,f(x_n,\theta))$. Chẳng hạn với **squared loss** (mất mát bình phương) và dự đoán tuyến tính $f(x_n,\theta)=x_n^\top\theta$, ta tối thiểu hóa $\frac{1}{N}\sum_n(y_n-x_n^\top\theta)^2$, hay dạng ma trận $\frac{1}{N}\|y-X\theta\|^2$. Đây là bài toán bình phương tối thiểu; trong điều kiện phù hợp có thể giải bằng phương trình chuẩn.

Mục tiêu thật là **expected risk** (rủi ro kỳ vọng, còn gọi population risk), $R_{true}(f)=\mathbb{E}_{x,y}[\ell(y,f(x))]$, tức trung bình trên phân phối sinh dữ liệu chưa biết. ERM không cần chỉ rõ dạng phân phối đó, nhưng vẫn ngầm dựa vào việc dữ liệu được sinh từ một phân phối chung. Nhãn cũng có thể ngẫu nhiên. Hàm mất mát dùng lúc học đôi khi không trùng khít với thước đo ứng dụng như độ chính xác hay RMSE, vì cân nhắc tối ưu hoặc tiện triển khai.

**Likelihood** (hàm hợp lý) $p(x\mid\theta)$ xem dữ liệu là đã quan sát và đánh giá các giá trị tham số khác nhau. **Maximum likelihood estimation** (ước lượng hợp lý cực đại, MLE) chọn tham số làm likelihood lớn nhất, tương đương tối thiểu hóa **negative log-likelihood** (log-hợp lý âm) $L(\theta)=-\log p(x\mid\theta)$. Với các mẫu độc lập cùng phân phối, likelihood của cả tập là tích likelihood từng mẫu; lấy log biến tích thành tổng, thuận tiện cho tối ưu.

Giả sử hồi quy tuyến tính có nhiễu Gaussian độc lập, trung bình không và phương sai đã biết $\sigma^2$: $y_n\mid x_n,\theta\sim\mathcal{N}(x_n^\top\theta,\sigma^2)$. Bỏ hằng số không phụ thuộc $\theta$, log-hợp lý âm tỷ lệ với tổng bình phương sai số. Vì vậy MLE trùng nghiệm bình phương tối thiểu trong tình huống này. Với likelihood khác, nghiệm đóng có thể không tồn tại và cần tối ưu số.

### 5.2. Prior, regularization và MAP

**Prior** (phân phối tiên nghiệm) $p(\theta)$ mã hóa niềm tin trước khi thấy dữ liệu. Bayes kết hợp prior với likelihood để tạo **posterior** (phân phối hậu nghiệm): $p(\theta\mid x)=\frac{p(x\mid\theta)p(\theta)}{p(x)}$. Vì mẫu số không đổi theo $\theta$, tối đa hóa posterior tương đương tối thiểu hóa log-hợp lý âm cộng với mức phạt $-\log p(\theta)$. **Maximum a posteriori estimation** (ước lượng cực đại hậu nghiệm, MAP) lấy điểm tham số có posterior cao nhất.

**Regularization** (chính quy hóa) tạo thiên lệch có chủ đích để tránh nghiệm quá linh hoạt. Ví dụ bình phương tối thiểu chính quy có dạng $\frac{1}{N}\|y-X\theta\|^2+\lambda\|\theta\|^2$. Thành phần $\|\theta\|^2$ là **regularizer** (hạng chính quy), còn $\lambda$ là hệ số điều hòa giữa độ khớp dữ liệu và độ lớn tham số. Với prior Gaussian tâm không, hạng phạt tương ứng tỷ lệ với bình phương chuẩn tham số. Do đó chính quy hóa và MAP có liên hệ trực tiếp.

| Góc nhìn | Mục tiêu | Kết quả điển hình |
|---|---|---|
| MLE | Khớp dữ liệu qua likelihood | Một ước lượng tham số |
| MAP | Khớp dữ liệu và prior | Một ước lượng tham số có điều chỉnh |
| Bayes đầy đủ | Cập nhật toàn bộ phân phối tham số | Posterior và dự báo tích phân |

### 5.3. Mô hình xác suất và biến ẩn

**Probabilistic model** (mô hình xác suất) được xác định bởi phân phối chung của các biến ngẫu nhiên trong mô hình. Phân phối chung chứa prior, likelihood, và cho phép lấy phân phối biên bằng cách tích phân tham số; chia joint cho marginal thu được posterior. Với MLE/MAP ta tối ưu để có một điểm $\theta^*$ rồi dự báo có điều kiện theo điểm đó. **Bayesian inference** (suy luận Bayes) giữ posterior và dự báo bằng cách lấy trung bình $p(x_{new}\mid X)=\int p(x_{new}\mid\theta)p(\theta\mid X)d\theta$. Cách sau truyền bất định tham số sang dự báo, hữu ích khi quyết định nhạy với rủi ro; đổi lại cần tính tích phân.

**Latent variable** (biến ẩn) $z$ là biến không quan sát được, có thể giải thích cơ chế sinh dữ liệu hoặc làm cấu trúc mô hình gọn hơn. Likelihood dữ liệu phải lấy tổng/tích phân biến ẩn: $p(x\mid\theta)=\int p(x\mid z,\theta)p(z)dz$. Nếu tích phân khó tính, ta dùng xấp xỉ; các hướng gồm MCMC, xấp xỉ Laplace, suy luận biến phân và expectation propagation. EM là một cách học thường dùng với biến ẩn. PCA xác suất, GMM, mô hình Markov ẩn và hệ động lực là các ví dụ.

### 5.4. Đồ thị biểu diễn phụ thuộc

**Directed graphical model** (mô hình đồ thị có hướng, hay Bayesian network) dùng nút cho biến ngẫu nhiên và mũi tên cho cấu trúc điều kiện. Nếu $p(a,b,c)=p(c\mid a,b)p(b\mid a)p(a)$, đồ thị có $a\to b$, $a\to c$, $b\to c$. Tổng quát, joint bằng tích mỗi nút có điều kiện theo cha của nó: $p(x)=\prod_k p(x_k\mid pa_k)$. Mũi tên biểu diễn phụ thuộc theo mô hình; chỉ với giả định bổ sung mới có thể diễn giải nhân quả.

Trong phép thử đồng xu lặp độc lập, một tham số $\mu$ điều khiển các kết quả Bernoulli $x_n$. Ta có $p(x_1,\ldots,x_N\mid\mu)=\prod_n p(x_n\mid\mu)$. Một khung plate biểu thị gọn rằng cùng cấu trúc được lặp $N$ lần. Có thể đặt prior Beta với siêu tham số $\alpha,\beta$ lên $\mu$; prior của prior được gọi là hyperprior.

**D-separation** (tách d) giúp suy ra độc lập có điều kiện bằng cách kiểm tra mọi đường đi giữa hai nhóm nút. Đường bị chặn nếu nút trên đường là cấu trúc chuỗi/cha chung và đã được điều kiện hóa; hoặc nếu hai mũi tên hội tụ tại nút collider mà nút đó cùng hậu duệ không được điều kiện hóa. Nếu mọi đường bị chặn thì hai nhóm độc lập có điều kiện. Ngoài đồ thị có hướng còn có đồ thị vô hướng/Markov random field và factor graph; mỗi dạng biểu diễn cấu trúc phân rã khác nhau.

### 5.5. Độ phức tạp và khả năng khái quát

**Overfitting** (quá khớp) xảy ra khi mô hình học cả nhiễu: lỗi huấn luyện thấp nhưng lỗi kiểm định cao. Mô hình lớp giả thuyết quá giàu, dữ liệu ít và tham số nhiều làm rủi ro này tăng. **Underfitting** (thiếu khớp) xảy ra khi lớp mô hình quá hạn chế, chẳng hạn dùng đường thẳng cho quan hệ dạng sin. Mô hình phù hợp đủ linh hoạt để nắm tín hiệu nhưng không chạy theo nhiễu.

Mô hình đa thức bậc hai chứa được đường thẳng bằng cách đặt hệ số bậc hai bằng không, nên biểu diễn rộng hơn mô hình bậc nhất. Tuy nhiên, “rộng hơn” không đồng nghĩa tổng quát hóa tốt hơn. Regularization, prior, kiểm định chéo và lựa chọn cấu trúc giúp cân bằng. Kiểm định chéo K-fold huấn luyện K lần, mỗi lần giữ một fold làm validation rồi lấy trung bình hiệu năng; các lượt có thể chạy song song, nhưng vẫn tốn tài nguyên. Khi chọn siêu tham số rồi báo cáo hiệu năng, cần lớp kiểm định ngoài (nested cross-validation) để tránh dùng đi dùng lại tập test và vô tình rò rỉ thông tin.

## 6. Giải thích chi tiết

Hãy xem $θ$ như núm chỉnh mô hình. ERM hỏi: núm nào làm trung bình lỗi quan sát nhỏ nhất? MLE hỏi: núm nào khiến dữ liệu đã thấy có khả năng được sinh ra cao nhất? Hai câu hỏi có thể cho cùng đáp án nếu loss được chọn là log-hợp-lý âm. Nhưng lựa chọn likelihood là giả định về nhiễu: Gaussian dẫn đến bình phương sai số, còn nhãn nhị phân có thể cần một mô hình xác suất khác.

Một ước lượng điểm không nói hết mức độ chắc chắn. Nếu hai bộ tham số đều giải thích dữ liệu gần như nhau, dự báo dùng duy nhất một bộ có thể bỏ qua độ bất định. Bayes đầy đủ giữ nhiều khả năng và trung bình dự báo theo posterior. Tính toán này thường khó nếu prior không liên hợp; khi đó xấp xỉ là cần thiết. MLE cũng có đặc tính tiệm cận: dưới điều kiện phù hợp, khi số quan sát tiến tới vô hạn nó hội tụ về giá trị thật; sai số phương sai thường giảm theo bậc $1/N$. Tuy nhiên, mức dữ liệu cần thiết có thể lớn và mẫu nhỏ vẫn dễ quá khớp.

> [!TIP] Chẩn đoán bằng hai tập
> So sánh lỗi huấn luyện với validation. Chênh lệch lớn thường gợi ý quá khớp; cả hai cùng cao thường gợi ý thiếu khớp. Kiểm tra này chỉ là tín hiệu, cần xét cả chất lượng dữ liệu và cách chia tập.

> [!WARNING] Giữ kín tập test
> Sau khi đã xem kết quả test, đừng dùng kết quả đó để liên tục sửa mô hình. Khi ấy test đã ảnh hưởng quyết định và không còn là phép đo độc lập đáng tin cậy.

> [!NOTE] Phân biệt tham số
> Tham số mô hình $\theta$ quy định phân phối hay hàm dự đoán; biến ẩn $z$ mô tả trạng thái không quan sát trong cơ chế sinh. Cả hai đều chưa thấy trực tiếp, nhưng có vai trò khác nhau.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn dự đoán mức tiêu thụ điện theo nhiệt độ bằng đường thẳng $\hat y=ax+b$. Họ có ít quan sát và cân nhắc thêm nhiều bậc đa thức.

1. Chọn loss bình phương nếu sai số lớn cần bị phạt mạnh. Tìm $a,b$ bằng cách tối thiểu hóa tổng bình phương phần dư; đây cũng là MLE nếu giả định nhiễu Gaussian độc lập, cùng phương sai.
2. Khi thêm nhiều bậc đa thức, lỗi trên dữ liệu đã có có thể giảm, nhưng đường cong có thể bám cả nhiễu. Nếu validation lỗi cao hơn rõ rệt, đó là dấu hiệu quá khớp.
3. Thêm hạng phạt $\lambda\|\theta\|^2$ làm các hệ số lớn bị bất lợi. Chọn $\lambda$ trên validation hoặc qua cross-validation; không quyết định dựa trên test.
4. Nếu có kiến thức trước rằng hệ số thường nhỏ, prior Gaussian tâm không biểu diễn niềm tin ấy. MAP khi đó tương đương tối ưu loss cộng hạng phạt tương ứng.
5. Nếu muốn phản ánh bất định giữa nhiều đường cong hợp lý, dùng posterior tham số và lấy trung bình dự báo thay vì chỉ dùng một đường MAP.

Lý do chọn quy trình này là nó tách ba câu hỏi: mô hình giả định cách sinh dữ liệu nào, tham số được ước lượng ra sao, và hiệu năng ngoài mẫu được đo bằng dữ liệu nào.

## 8. Thực hành

Một bộ dữ liệu nhỏ dùng để dự đoán thời gian giao hàng từ quãng đường có một số điểm nhiễu. Bạn thử mô hình tuyến tính và đa thức bậc cao, đồng thời có thể áp dụng chính quy hóa.

- [ ] Viết loss phù hợp và nêu giả định xác suất khiến MLE tương đương bình phương tối thiểu.
- [ ] Nêu dấu hiệu quá khớp cần quan sát trên validation.
- [ ] Giải thích prior Gaussian tâm không ảnh hưởng thế nào tới nghiệm MAP.
- [ ] Nêu vì sao không nên chọn hệ số chính quy bằng cách xem test nhiều lần.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Loss bình phương là trung bình $(y_n-\hat y_n)^2$; dưới nhiễu Gaussian độc lập, đồng phương sai, log-hợp-lý âm chỉ khác loss này bởi hệ số và hằng số. Nếu đa thức bậc cao có lỗi train thấp nhưng validation cao, mô hình có thể đã học nhiễu. Prior Gaussian tâm không tạo hạng phạt tỷ lệ với bình phương độ lớn tham số, nên MAP co nghiệm về gần gốc. Hệ số chính quy cần chọn bằng validation hoặc cross-validation; test dành cho đánh giá cuối cùng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm likelihood với posterior** — likelihood đánh giá dữ liệu theo tham số; posterior kết hợp likelihood với prior sau khi thấy dữ liệu.
- **Nhầm MLE với MAP** — MLE chỉ dùng likelihood; MAP còn có prior.
- **Nhầm biến ẩn với tham số** — biến ẩn mô tả trạng thái chưa quan sát; tham số điều khiển mô hình, dù đôi khi cả hai đều được gọi là ẩn.
- **Nhầm mô hình linh hoạt với mô hình tốt** — linh hoạt giúp giảm lỗi train nhưng có thể làm lỗi validation tăng.

## 10. Giải thích bằng lời của bạn

1. Rủi ro thực nghiệm khác rủi ro kỳ vọng ở điểm nào?
2. Vì sao giả định Gaussian nối MLE với bình phương tối thiểu?
3. Prior thay đổi ước lượng tham số như thế nào?
4. Đồ thị có hướng giúp đọc phân phối chung và độc lập có điều kiện ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong hồi quy tuyến tính với nhiễu Gaussian độc lập, đồng phương sai đã biết, đại lượng nào được tối thiểu hóa tương đương với MLE?

A. Tổng bình phương sai số dự đoán  
B. Tổng trị tuyệt đối của sai số  
C. Số lượng tham số khác không  
D. Phương sai của đầu vào  

**Đáp án:** A. **Giải thích:** Log-hợp-lý âm chỉ khác tổng bình phương sai số bởi hệ số dương và hằng số không phụ thuộc tham số.

### Câu 2

MAP khác MLE ở điểm nào?

A. MAP chỉ đánh giá lỗi trên tập test  
B. MAP kết hợp likelihood với prior  
C. MAP luôn trả về toàn bộ posterior  
D. MAP không cần dữ liệu quan sát  

**Đáp án:** B. **Giải thích:** MAP tối đa hóa posterior, tỷ lệ với likelihood nhân prior; MLE chỉ tối đa hóa likelihood.

### Câu 3

Đúng hay sai: Trong K-fold cross-validation, mỗi lượt giữ một fold làm validation và huấn luyện trên các fold còn lại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Quy trình lặp qua K lựa chọn fold validation rồi tổng hợp hiệu năng.

### Câu 4

Giả sử phân phối chung phân tích thành $p(a,b,c)=p(c\mid a,b)p(b\mid a)p(a)$. Mũi tên nào phù hợp với các điều kiện trong phân tích này? (chọn nhiều)

A. $a\to b$  
B. $c\to a$  
C. $a\to c$  
D. $b\to c$  

**Đáp án:** A, C, D. **Giải thích:** $b$ phụ thuộc trực tiếp vào $a$, còn $c$ phụ thuộc vào cả $a$ và $b$.

### Câu 5

Biểu hiện nào gợi ý mô hình đang quá khớp?

A. Lỗi train và validation đều thấp, gần nhau  
B. Lỗi train cao và validation cao  
C. Lỗi train thấp nhưng validation cao  
D. Không có tham số nào được học  

**Đáp án:** C. **Giải thích:** Khoảng cách lớn giữa hai rủi ro cho thấy mô hình có thể đã khớp cả nhiễu của tập huấn luyện.

### Câu 6

Vì sao dự báo Bayes có thể hữu ích hơn dự báo dùng một điểm $\theta^*$ khi quyết định nhạy với rủi ro?

**Đáp án:** Dự báo Bayes tích phân theo posterior tham số, nên truyền bất định về tham số sang phân phối dự báo. Điều này giúp quyết định xét đến nhiều giá trị tham số còn hợp lý, dù phép tích phân có thể tốn tính toán.

## 12. Tóm tắt kiến thức

- ERM tối thiểu hóa loss trên mẫu; rủi ro kỳ vọng là mục tiêu tổng quát hóa trên phân phối dữ liệu.
- MLE tối đa likelihood; với nhiễu Gaussian, log-hợp-lý âm tương đương bình phương tối thiểu.
- MAP thêm prior, tương ứng góc nhìn xác suất của chính quy hóa.
- Bayes đầy đủ giữ posterior và tích phân tham số khi dự báo; biến ẩn cũng cần được lấy biên.
- Đồ thị có hướng biểu diễn phân tích nhân tử và có thể suy ra độc lập có điều kiện bằng tách d.
- Chọn độ phức tạp cần cân bằng quá khớp và thiếu khớp bằng validation, cross-validation và quy trình giữ kín test.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning: Parameter Estimation, Probabilistic Modeling, Directed Graphical Models, Model Selection.

## 14. Bài học tiếp theo

Tiếp tục với [Quy trình thực nghiệm học máy](./04-quy-trinh-thuc-nghiem-hoc-may.md) để ghép các lựa chọn mô hình và phép đánh giá thành một quy trình có thể lặp lại.
