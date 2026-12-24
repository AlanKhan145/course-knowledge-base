---
id: "toan-hoc-may-2--06"
title: "Bài toán hồi quy và ước lượng hợp lý cực đại"
description: "Mô tả hồi quy tuyến tính bằng mô hình xác suất và suy ra vì sao bình phương tối thiểu tương ứng với ước lượng hợp lý cực đại khi nhiễu Gaussian."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "hoi-quy", "maximum-likelihood", "model-selection"]
objectives:
  - "Giải thích mục tiêu hồi quy và cách mô hình tuyến tính ánh xạ đầu vào thành giá trị số."
  - "Thiết lập hàm hợp lý cho hồi quy với nhiễu Gaussian và liên hệ nó với tổng bình phương sai số."
  - "So sánh tập huấn luyện, tập kiểm định và tập kiểm tra trong đánh giá khả năng tổng quát hóa."
  - "Mô tả các ý tưởng chọn mô hình bằng kiểm định chéo lồng nhau, bằng chứng Bayes, Bayes factor, AIC và BIC."
prerequisites:
  - "Ôn tập: Khi mô hình gặp dữ liệu"
assessment: true
---

# Bài toán hồi quy và ước lượng hợp lý cực đại

> [!SUMMARY] Tóm tắt nhanh
> Hồi quy dự đoán một đại lượng số từ đầu vào; ta đặt một mô hình xác suất cho quan sát để ước lượng tham số. Với nhiễu Gaussian có phương sai cố định, cực đại hóa hợp lý tương đương với tối thiểu hóa tổng bình phương sai số.

## 1. Tổng quan

Ta thường muốn dự đoán một con số như thời gian giao hàng, mức tiêu thụ điện hoặc giá trị cảm biến. Hồi quy mô tả mối liên hệ giữa đầu vào và đầu ra, đồng thời thừa nhận rằng dữ liệu quan sát có nhiễu. Bài này xây dựng mô hình hồi quy tuyến tính từ giả định về nhiễu và giải thích vì sao bình phương tối thiểu xuất hiện tự nhiên từ ước lượng hợp lý cực đại. Cuối bài, ta nối việc khớp dữ liệu với câu hỏi rộng hơn: mô hình nào tổng quát hóa tốt trên dữ liệu chưa thấy?

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu hồi quy và cách mô hình tuyến tính ánh xạ đầu vào thành giá trị số.
- [ ] Thiết lập hàm hợp lý cho hồi quy với nhiễu Gaussian và liên hệ nó với tổng bình phương sai số.
- [ ] So sánh tập huấn luyện, tập kiểm định và tập kiểm tra trong đánh giá khả năng tổng quát hóa.
- [ ] Mô tả các ý tưởng chọn mô hình bằng kiểm định chéo lồng nhau, bằng chứng Bayes, Bayes factor, AIC và BIC.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Khi mô hình gặp dữ liệu](../01-khung-hoc-may/05-on-tap-khi-mo-hinh-gap-du-lieu.md). Hãy nhớ rằng mô hình được học từ tập huấn luyện, còn chất lượng quan trọng là khả năng dự đoán trên dữ liệu mới. Cũng cần phân biệt tham số, được học từ dữ liệu, với siêu tham số, là lựa chọn cấu trúc hoặc quy trình học.

## 4. Thử đoán trước

1. Nếu một đường thẳng đi gần mọi điểm huấn luyện, điều đó có bảo đảm dự đoán tốt cho điểm mới không?
2. Vì sao giả định nhiễu Gaussian lại dẫn đến bình phương sai số?
3. Nếu so sánh nhiều mô hình trên cùng tập kiểm tra, kết quả cuối có còn là đánh giá khách quan không?

## 5. Kiến thức cốt lõi

### 5.1. Hồi quy là dự đoán đại lượng số

**Regression** (hồi quy) tìm một hàm $f$ ánh xạ đầu vào $x\in\mathbb{R}^D$ thành giá trị thực $f(x)\in\mathbb{R}$. Ví dụ, đầu vào có thể là diện tích và số phòng; đầu ra là giá nhà. Dữ liệu huấn luyện gồm các cặp $(x_n,y_n)$, trong đó $y_n=f(x_n)+\epsilon_n$. Nhiễu $\epsilon_n$ biểu diễn sai số đo và những yếu tố chưa được mô hình hóa; trong bài này, ta giả sử chúng độc lập, cùng phân phối và có phân phối Gaussian trung bình không.

Mục tiêu không chỉ là đi qua các điểm đã quan sát. Hàm tìm được cần dự đoán hợp lý tại đầu vào mới. Hồi quy được dùng trong phân tích chuỗi thời gian, nhận dạng hệ thống, điều khiển và robot, tối ưu hóa, cũng như làm thành phần bên trong một số phương pháp phân loại.

### 5.2. Mô hình tuyến tính và nhiễu

Với véc-tơ đặc trưng $\phi(x)\in\mathbb{R}^M$ và tham số $w\in\mathbb{R}^M$, mô hình có dạng $f(x;w)=w^\top\phi(x)$. Nếu $\phi(x)=[1,x_1,\ldots,x_D]^\top$, mô hình là tuyến tính theo đầu vào và có hệ số chặn. Mô hình xác suất nói rằng
$$y_n\mid x_n,w\sim\mathcal{N}(w^\top\phi(x_n),\sigma^2).$$
Giá trị trung bình là dự đoán, còn $\sigma^2$ mô tả độ phân tán do nhiễu. Giả định này không nói rằng mọi quan sát nằm đúng trên đường hoặc mặt phẳng.

### 5.3. Từ hợp lý đến bình phương tối thiểu

**Maximum likelihood estimation (MLE)** (ước lượng hợp lý cực đại) chọn tham số làm cho dữ liệu quan sát có xác suất cao nhất. Với các quan sát độc lập và nhiễu Gaussian, hợp lý là
$$p(y_{1:N}\mid X,w,\sigma^2)=\prod_{n=1}^N\frac{1}{\sqrt{2\pi\sigma^2}}\exp\left(-\frac{(y_n-w^\top\phi(x_n))^2}{2\sigma^2}\right).$$
Lấy log biến tích thành tổng. Các hạng không phụ thuộc $w$ không ảnh hưởng đến cực đại, nên tối đa log-hợp-lý theo $w$ tương đương tối thiểu hóa
$$\sum_{n=1}^N(y_n-w^\top\phi(x_n))^2.$$
Đây là tổng bình phương sai số. Nếu dùng trung bình thay tổng, nghiệm tối ưu vẫn như nhau vì chỉ nhân với hằng số dương. MLE là một quy tắc suy ra từ mô hình nhiễu đã chọn, không phải bảo đảm rằng giả định ấy đúng hoàn toàn.

### 5.4. Khớp mô hình và chọn mô hình

Có hai câu hỏi khác nhau. Ước lượng tham số hỏi hệ số nào tốt nhất bên trong một mô hình đã chọn; chọn mô hình hỏi lớp hàm hoặc cấu hình nào đáng dùng. Những lựa chọn cấp cao gồm bậc đa thức, số thành phần của mô hình hỗn hợp, kiến trúc mạng sâu, loại kernel của SVM, số chiều không gian ẩn của PCA, và lịch tốc độ học của thuật toán tối ưu.

| Cách nhìn | Câu hỏi | Ví dụ |
|---|---|---|
| Ước lượng tham số | Hệ số nào khớp dữ liệu? | Tìm $w$ cho mô hình tuyến tính |
| Chọn mô hình | Cấu trúc nào nên được dùng? | Chọn bậc đa thức |
| Đánh giá tổng quát hóa | Mô hình dự đoán dữ liệu mới ra sao? | Đánh giá trên tập kiểm tra |

### 5.5. Đánh giá tổng quát hóa

**Nested cross-validation** (kiểm định chéo lồng nhau) dùng hai vòng chia dữ liệu. Vòng trong so sánh mô hình hoặc siêu tham số bằng các tập huấn luyện và kiểm định. Vòng ngoài giữ lại phần dữ liệu để ước lượng hiệu năng của quy trình chọn mô hình. Tập dùng chọn mô hình thường gọi là validation set (tập kiểm định); tập dành cho đánh giá cuối gọi là test set (tập kiểm tra).

Nếu vòng trong có $K$ lượt, ước lượng rủi ro trung bình của mô hình $M$ là $\frac{1}{K}\sum_{k=1}^K R(V^{(k)}\mid M)$, trong đó $R$ có thể là RMSE trên tập kiểm định $V^{(k)}$. Các lượt cũng cho phép ước lượng độ bất định, chẳng hạn sai số chuẩn, bằng độ lệch chuẩn của các rủi ro chia cho $\sqrt K$. Sau khi chọn mô hình bằng vòng trong, vòng ngoài đánh giá lựa chọn đó. Cuối cùng, khi đã chốt quy trình, tập kiểm tra độc lập có thể dùng cho đánh giá cuối.

### 5.6. Chọn mô hình Bayes

**Bayesian model selection** (chọn mô hình Bayes) đặt phân phối tiên nghiệm lên các mô hình và lên tham số bên trong từng mô hình. Một quy trình sinh dữ liệu phân cấp là: chọn $M_k\sim p(M)$, chọn $\theta_k\sim p(\theta\mid M_k)$, rồi sinh $D\sim p(D\mid\theta_k)$. Sau khi quan sát dữ liệu:
$$p(M_k\mid D)\propto p(M_k)p(D\mid M_k).$$
Đại lượng $p(D\mid M_k)=\int p(D\mid\theta_k,M_k)p(\theta_k\mid M_k)d\theta_k$ gọi là **model evidence** (bằng chứng mô hình) hay **marginal likelihood** (hợp lý biên). Nó tích phân các tham số ra khỏi bài toán. Nếu tiên nghiệm trên các mô hình đồng đều, mô hình có bằng chứng lớn nhất cũng có xác suất hậu nghiệm lớn nhất.

Trực giác Occam: mô hình linh hoạt có thể giải thích nhiều bộ dữ liệu khác nhau, nhưng vì xác suất phải chuẩn hóa trên toàn bộ không gian dữ liệu, nó có thể dành ít xác suất cho một bộ dữ liệu cụ thể. Mô hình đơn giản hơn đôi khi dự đoán đúng dữ liệu quan sát tốt hơn. Bằng chứng Bayes tự cân bằng độ khớp và độ phức tạp theo tiên nghiệm đã đặt; nó không đơn giản là phạt số tham số.

### 5.7. Bayes factor và tiêu chuẩn thông tin

**Bayes factor** (tỉ số Bayes) so sánh hai mô hình qua tỉ số bằng chứng $p(D\mid M_1)/p(D\mid M_2)$. Tỉ số hậu nghiệm bằng tỉ số tiên nghiệm nhân Bayes factor; đó lần lượt là **posterior odds** (tỉ số hậu nghiệm) và **prior odds** (tỉ số tiên nghiệm). Khi hai mô hình có tiên nghiệm bằng nhau, Bayes factor lớn hơn 1 nghiêng về $M_1$. Nghịch lý Jeffreys–Lindley cảnh báo rằng một mô hình phức tạp với tiên nghiệm rất phân tán có thể nhận bằng chứng thấp vì xác suất được trải rộng trên nhiều khả năng.

Tích phân tính bằng chứng thường khó giải chính xác. Có thể dùng tích phân số, xấp xỉ Monte Carlo hoặc Bayesian Monte Carlo; với mô hình liên hợp, đôi khi có công thức đóng. Hai tiêu chuẩn thường dùng khi dựa trên MLE là **Akaike information criterion (AIC)** (tiêu chuẩn thông tin Akaike) và **Bayesian information criterion (BIC)** (tiêu chuẩn thông tin Bayes). Dạng điểm cần cực đại hóa là $\log p(x\mid\hat\theta)-M$ cho AIC và xấp xỉ $\log p(x\mid\hat\theta)-\frac{M}{2}\log N$ cho BIC, với $M$ là số tham số và $N$ là số điểm dữ liệu. BIC phạt độ phức tạp mạnh hơn AIC khi $N$ đủ lớn. Trong cách viết phổ biến khác, AIC/BIC được nhân với $-2$ và chọn giá trị nhỏ nhất; thứ hạng mô hình không đổi.

## 6. Giải thích chi tiết

Giả định Gaussian tạo ra liên hệ toán học rõ ràng: sai số lớn bị phạt bình phương, nên vài sai số lớn có thể chi phối hàm mục tiêu. Nếu dữ liệu có ngoại lệ mạnh hoặc nhiễu lệch đáng kể, bình phương tối thiểu có thể không phù hợp. Ngoài ra, “tuyến tính” ở đây nói về tuyến tính theo tham số $w$; chọn đặc trưng phi tuyến vẫn có thể tạo đường cong theo $x$. Bài tiếp theo sẽ khai triển đặc trưng và xem cách tiên nghiệm dẫn đến chính quy hóa.

> [!TIP] Tách đúng hai vai
> Dùng tập kiểm định để chọn cấu hình trong quy trình. Giữ tập kiểm tra ngoài vòng lựa chọn để con số đánh giá cuối không bị tối ưu gián tiếp theo nó.

> [!WARNING] Đừng chỉ nhìn huấn luyện
> MLE có thể khớp rất sát tập huấn luyện, nhất là khi dữ liệu ít và mô hình linh hoạt. Sai số huấn luyện thấp không tự chứng minh khả năng tổng quát hóa.

> [!NOTE] Hai nghĩa của tuyến tính
> Hồi quy tuyến tính có thể dùng đặc trưng $x^2$ hoặc các biến đổi khác. Mô hình vẫn tuyến tính theo các hệ số, dù đường dự đoán cong theo đầu vào.

Bằng chứng Bayes và kiểm định chéo trả lời các câu hỏi gần nhau nhưng không giống nhau. Kiểm định chéo ước lượng hiệu năng dự đoán của một quy trình trên các phần dữ liệu giữ lại. Bằng chứng Bayes tích phân tham số theo tiên nghiệm và so sánh khả năng dự đoán dữ liệu của các mô hình. AIC và BIC là tiêu chuẩn xấp xỉ dựa trên hợp lý và số tham số; chúng không thay thế việc kiểm tra giả định hay thiết kế đánh giá phù hợp.

## 7. Ví dụ minh họa

Giả sử một cảm biến ghi thời gian chạy máy $x$ và mức tiêu thụ $y$. Ta dùng mô hình $y=w_0+w_1x+\epsilon$, với nhiễu Gaussian có phương sai cố định.

1. Từ dữ liệu huấn luyện, chọn các hệ số $w_0,w_1$ để tối đa hóa xác suất quan sát các giá trị $y_n$.
2. Log-hợp-lý bỏ các hạng không phụ thuộc hệ số. Phần còn lại là âm của tổng bình phương sai số, nhân với hằng số dương.
3. Vì vậy, cực đại hóa hợp lý tương đương tìm đường thẳng có tổng bình phương sai số nhỏ nhất.
4. Nếu muốn cân nhắc đường thẳng với đa thức bậc cao, đó là chọn mô hình. Ta so sánh cấu hình trong vòng kiểm định, rồi dùng vòng ngoài hoặc tập kiểm tra độc lập để ước lượng hiệu năng tổng quát hóa.

Lý do của bước cuối: thêm bậc đa thức có thể giảm sai số huấn luyện nhưng cũng tăng khả năng bám nhiễu. Chỉ đánh giá trên dữ liệu chưa tham gia chọn bậc mới cho phép kiểm tra liệu cải thiện có chuyển sang quan sát mới hay không.

## 8. Thực hành

Giả sử mô hình dự đoán $y_n$ có trung bình $w^\top\phi(x_n)$ và nhiễu Gaussian độc lập cùng phương sai. Hãy viết mục tiêu MLE theo $w$, nêu cách so sánh hai cấu hình đặc trưng, và giải thích vì sao không nên dùng tập kiểm tra để chọn cấu hình.

- [ ] Viết hợp lý dưới dạng tích các mật độ Gaussian.
- [ ] Lấy log và chỉ ra phần phụ thuộc $w$.
- [ ] Nêu tập kiểm định và tập kiểm tra làm nhiệm vụ gì.
- [ ] Nêu một giới hạn của MLE khi dữ liệu huấn luyện ít.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hợp lý là tích các mật độ Gaussian quanh trung bình $w^\top\phi(x_n)$. Log-hợp-lý theo $w$ tương đương âm của tổng bình phương sai số chia cho $2\sigma^2$, nên MLE tối thiểu hóa tổng bình phương sai số. So sánh cấu hình bằng tập kiểm định hoặc vòng trong của kiểm định chéo; tập kiểm tra chỉ dùng đánh giá cuối. Với ít dữ liệu, mô hình linh hoạt có thể quá khớp nên hiệu năng huấn luyện không phản ánh dự đoán mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hồi quy với hồi quy tuyến tính theo đầu vào** — hồi quy dự đoán số; mô hình tuyến tính có thể tuyến tính theo tham số dù dùng đặc trưng phi tuyến.
- **Nhầm hợp lý với xác suất của tham số** — hợp lý xem dữ liệu là biến đổi còn tham số cố định; muốn có hậu nghiệm tham số cần thêm tiên nghiệm Bayes.
- **Nhầm tập kiểm định với tập kiểm tra** — tập kiểm định hỗ trợ lựa chọn; tập kiểm tra ước lượng hiệu năng cuối.
- **Nhầm bằng chứng với hợp lý tại một tham số** — bằng chứng tích phân hợp lý trên phân phối tham số, còn likelihood tại $\hat\theta$ đánh giá ở một giá trị cụ thể.

## 10. Giải thích bằng lời của bạn

1. Vì sao một bài toán dự đoán số được gọi là hồi quy?
2. Hãy diễn đạt bằng lời cách giả định nhiễu Gaussian dẫn đến bình phương tối thiểu.
3. Phân biệt vai trò của vòng trong và vòng ngoài của kiểm định chéo lồng nhau.
4. Vì sao mô hình nhiều tham số không mặc nhiên có bằng chứng Bayes cao hơn?

## 11. Câu hỏi ôn tập

### Câu 1

Trong hồi quy, đầu ra mục tiêu thường thuộc loại nào?

A. Một giá trị số thực  
B. Một nhãn lớp bắt buộc  
C. Một chỉ số cụm không thứ tự  
D. Một véc-tơ xác suất đã chuẩn hóa  

**Đáp án:** A. **Giải thích:** Hồi quy ánh xạ đầu vào sang giá trị số; các lựa chọn còn lại mô tả mục tiêu khác.

### Câu 2

Với nhiễu Gaussian độc lập, phương sai cố định, cực đại hóa hợp lý theo hệ số hồi quy tương đương với việc nào?

A. Tối đa hóa số tham số  
B. Tối thiểu hóa tổng bình phương sai số  
C. Tối thiểu hóa số điểm huấn luyện  
D. Tối đa hóa độ lớn của phần dư  

**Đáp án:** B. **Giải thích:** Log-hợp-lý chỉ khác âm tổng bình phương sai số bởi hằng số và hệ số dương; các phương án khác không tương đương.

### Câu 3

Trong kiểm định chéo lồng nhau, vòng ngoài chủ yếu dùng để làm gì?

A. Ước lượng hiệu năng của quy trình chọn mô hình  
B. Chọn từng hệ số hồi quy bằng đạo hàm  
C. Tạo thêm đặc trưng từ nhãn kiểm tra  
D. Thay thế giả định xác suất về nhiễu  

**Đáp án:** A. **Giải thích:** Vòng ngoài đánh giá khả năng tổng quát hóa sau khi vòng trong chọn mô hình; nó không thực hiện các việc còn lại.

### Câu 4

Những phát biểu nào đúng về bằng chứng mô hình? (chọn nhiều)

A. Nó tích phân tham số theo phân phối tiên nghiệm  
B. Nó luôn bằng likelihood tại ước lượng MLE  
C. Nó có thể tự cân bằng độ khớp và độ phức tạp  
D. Nó chỉ được xác định bởi số lượng tham số  

**Đáp án:** A, C. **Giải thích:** Bằng chứng là likelihood đã lấy trung bình theo tiên nghiệm tham số và phản ánh vùng tham số dự đoán dữ liệu; nó không nhất thiết bằng likelihood tại MLE hay chỉ phụ thuộc số tham số.

### Câu 5

Đúng hay sai: Nếu mô hình có sai số huấn luyện thấp nhất thì chắc chắn nó có sai số kiểm tra thấp nhất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình có thể quá khớp dữ liệu huấn luyện; cần đánh giá dữ liệu chưa dùng để chọn mô hình.

### Câu 6

Một nhóm nghiên cứu thử nhiều bậc đa thức rồi chọn bậc có điểm tốt nhất trên tập kiểm tra. Nhận định nào phù hợp nhất?

A. Tập kiểm tra vẫn hoàn toàn độc lập với lựa chọn  
B. Điểm kiểm tra có thể lạc quan vì đã tham gia lựa chọn  
C. Nhiều bậc đa thức làm MLE không còn định nghĩa  
D. Chọn mô hình làm giả định Gaussian tự đúng  

**Đáp án:** B. **Giải thích:** Tối ưu lựa chọn theo tập kiểm tra làm tập đó không còn là đánh giá độc lập; các lựa chọn khác không theo sau từ thao tác này.

### Câu 7

Nếu tiên nghiệm trên hai mô hình bằng nhau và Bayes factor $p(D\mid M_1)/p(D\mid M_2)$ lớn hơn 1, kết luận nào đúng?

A. Hậu nghiệm ưu tiên $M_1$  
B. Tiên nghiệm ưu tiên $M_2$  
C. Hậu nghiệm của hai mô hình bằng nhau  
D. $M_1$ chắc chắn đúng trong thực tế  

**Đáp án:** A. **Giải thích:** Với tiên nghiệm bằng nhau, tỉ số hậu nghiệm bằng Bayes factor nên lớn hơn 1 nghiêng về $M_1$; điều đó không chứng minh chắc chắn mô hình đúng.

### Câu 8

Nêu ngắn gọn sự khác nhau giữa AIC và BIC về mức phạt độ phức tạp.

**Đáp án:** AIC trừ số tham số $M$ khỏi log-hợp-lý cực đại, còn BIC trừ khoảng $\frac{M}{2}\log N$. Vì vậy BIC phạt độ phức tạp mạnh hơn AIC khi kích thước dữ liệu đủ lớn.

## 12. Tóm tắt kiến thức

- Hồi quy ánh xạ đầu vào thành đại lượng số và cần dự đoán tốt trên đầu vào mới.
- Với nhiễu Gaussian độc lập, MLE theo hệ số tương đương tối thiểu hóa tổng bình phương sai số.
- Kiểm định chéo lồng nhau tách lựa chọn mô hình khỏi ước lượng hiệu năng của lựa chọn đó.
- Bằng chứng Bayes tích phân tham số; Bayes factor so sánh bằng chứng giữa hai mô hình.
- AIC và BIC cân bằng hợp lý với độ phức tạp bằng các mức phạt khác nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy II: bốn bài toán trung tâm.
- *Mathematics for Machine Learning*; maximum likelihood estimation; Bayesian model selection; nested cross-validation.

## 14. Bài học tiếp theo

Học tiếp [Đặc trưng phi tuyến, ước lượng MAP và chính quy hóa](./02-dac-trung-phi-tuyen-uoc-luong-map-va-chinh-quy-hoa.md) để mở rộng hồi quy sang đặc trưng linh hoạt hơn và hiểu vai trò của tiên nghiệm trong việc kiểm soát độ phức tạp.
