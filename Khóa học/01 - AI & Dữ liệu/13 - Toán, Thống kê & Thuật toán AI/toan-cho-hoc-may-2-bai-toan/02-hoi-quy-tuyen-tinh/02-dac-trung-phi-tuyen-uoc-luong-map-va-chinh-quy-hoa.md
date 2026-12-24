---
id: "toan-hoc-may-2--07"
title: "Đặc trưng phi tuyến, ước lượng MAP và chính quy hóa"
description: "Bạn sẽ xây dựng hồi quy phi tuyến bằng đặc trưng, suy ra MAP từ prior Gaussian và giải thích tác dụng của chính quy hóa."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "hoi-quy", "dac-trung", "chinh-quy-hoa"]
objectives:
  - "Giải thích vì sao hồi quy tuyến tính theo tham số có thể biểu diễn hàm phi tuyến theo đầu vào."
  - "Lập ma trận đặc trưng và viết hàm mất mát bình phương cho hồi quy."
  - "Suy ra nghiệm MAP với prior Gaussian và liên hệ nó với chính quy hóa L2."
  - "So sánh tác dụng của độ linh hoạt mô hình và mức phạt đối với nguy cơ quá khớp."
prerequisites:
  - "Bài trước: Bài toán hồi quy và ước lượng hợp lý cực đại"
assessment: true
---

# Đặc trưng phi tuyến, ước lượng MAP và chính quy hóa

> [!SUMMARY] Tóm tắt nhanh
> Biến đổi đầu vào thành đặc trưng giúp mô hình tuyến tính theo tham số biểu diễn quan hệ cong. MAP thêm hiểu biết trước về tham số vào hợp lý cực đại, tạo ra chính quy hóa và giúp kiểm soát độ linh hoạt.

## 1. Tổng quan

Ở bài trước, ta dùng nhiễu Gaussian để biến bài toán hồi quy thành tối thiểu hóa tổng bình phương sai số. Một đường thẳng có thể không đủ để mô tả dữ liệu cong, nhưng ta có thể tạo đặc trưng mới rồi vẫn học bằng hồi quy tuyến tính theo tham số. Khi số đặc trưng tăng, mô hình linh hoạt hơn và có thể khớp cả nhiễu trong tập huấn luyện. Bài này nối xác suất với tối ưu hóa: một prior Gaussian trên tham số dẫn đến MAP và hình phạt L2, thường gọi là ridge.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao hồi quy tuyến tính theo tham số có thể biểu diễn hàm phi tuyến theo đầu vào.
- [ ] Lập ma trận đặc trưng và viết hàm mất mát bình phương cho hồi quy.
- [ ] Suy ra nghiệm MAP với prior Gaussian và liên hệ nó với chính quy hóa L2.
- [ ] So sánh tác dụng của độ linh hoạt mô hình và mức phạt đối với nguy cơ quá khớp.

## 3. Kiến thức cần chuẩn bị

Ôn [Bài toán hồi quy và ước lượng hợp lý cực đại](./01-bai-toan-hoi-quy-va-uoc-luong-hop-ly-cuc-dai.md). Hai ý cần nhớ: với nhiễu Gaussian độc lập có phương sai $\sigma^2$, cực đại hợp lý tương đương cực tiểu tổng bình phương sai số; nghiệm bình phương tối thiểu có dạng $(X^\top X)^{-1}X^\top y$ khi ma trận có đủ hạng cột. Trong thực hành, giải hệ tuyến tính bằng phương pháp số ổn định thường tốt hơn tính nghịch đảo tường minh.

## 4. Thử đoán trước

1. Một mô hình có thể tạo đường cong nhưng vẫn được gọi là hồi quy tuyến tính không?
2. Nếu nhiều bộ tham số khớp dữ liệu huấn luyện tương đương, prior có thể giúp gì?
3. Khi tăng bậc đa thức, sai số huấn luyện có nhất thiết tăng không?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình hồi quy và nhiễu

Ta giả sử quan sát $y$ tại đầu vào $x$ được sinh bởi
$y=f(x)+\epsilon$, trong đó $\epsilon\sim\mathcal N(0,\sigma^2)$ độc lập và cùng phân phối giữa các quan sát. Tương đương, $p(y\mid x)=\mathcal N(y\mid f(x),\sigma^2)$. Mục tiêu là tìm hàm gần với quy luật chưa biết và dự báo tốt cho đầu vào mới. Trong bài này, phương sai nhiễu được xem là đã biết; trọng tâm là tham số của hàm.

Mô hình $f(x)=x^\top\theta$ tuyến tính cả theo đầu vào lẫn tham số. Với một chiều, nó là đường thẳng qua gốc có độ dốc $\theta$. Không có nhiễu thì quan hệ trở thành tất định; có thể hình dung phân phối Gaussian co lại thành khối Dirac khi phương sai tiến về không.

### 5.2. Tuyến tính theo tham số, phi tuyến theo đầu vào

**Đặc trưng** (feature) là biểu diễn $\phi(x)$ của đầu vào. Chọn ánh xạ $\phi:\mathbb R^D\to\mathbb R^K$ rồi đặt
$y=\phi(x)^\top\theta+\epsilon=\sum_{k=0}^{K-1}\theta_k\phi_k(x)+\epsilon$.
Hàm có thể cong theo $x$, nhưng tham số vẫn xuất hiện tuyến tính. Vì vậy “hồi quy tuyến tính” nói về tính tuyến tính theo tham số, không bắt buộc đường dự báo là đường thẳng.

Với một đầu vào vô hướng, bộ đặc trưng đa thức là $\phi(x)=[1,x,x^2,\ldots,x^{K-1}]^\top$. Nó biểu diễn đa thức bậc không quá $K-1$. Hạng tử hằng cho phép đường cong có tung độ gốc khác không. Với dữ liệu $N$ điểm, ma trận đặc trưng $\Phi\in\mathbb R^{N\times K}$ có hàng thứ $n$ là $\phi(x_n)^\top$; dự báo trên toàn bộ tập là $\Phi\theta$.

### 5.3. Hợp lý cực đại với đặc trưng

**Ước lượng hợp lý cực đại** (maximum likelihood estimation, MLE) chọn tham số làm cho dữ liệu quan sát có mật độ lớn nhất:
$\theta_{ML}\in\arg\max_\theta p(y\mid X,\theta)$.
Likelihood là hàm của $\theta$, nhưng không phải phân phối xác suất trên $\theta$; nó được chuẩn hóa theo dữ liệu $y$ khi tham số cố định.

Do quan sát độc lập có điều kiện theo đầu vào và tham số, likelihood của tập huấn luyện là tích các likelihood riêng. Lấy log biến tích thành tổng, tránh underflow số học và làm đạo hàm gọn hơn. Với nhiễu Gaussian, bỏ các hằng số không phụ thuộc tham số, ta tối thiểu hóa
$L(\theta)=\frac{1}{2\sigma^2}\|y-\Phi\theta\|_2^2$.
Nếu $\Phi$ có hạng cột đầy đủ, nghiệm là $(\Phi^\top\Phi)^{-1}\Phi^\top y$. Nếu không, nghịch đảo này không tồn tại; cần xét nghiệm bình phương tối thiểu không duy nhất hoặc dùng phương pháp ổn định như giả nghịch đảo hay chính quy hóa.

### 5.4. Từ prior đến MAP và L2

**Ước lượng hậu nghiệm cực đại** (maximum a posteriori, MAP) chọn tham số có hậu nghiệm lớn nhất: $\theta_{MAP}=\arg\max_\theta p(\theta\mid y,X)$. Theo Bayes, hậu nghiệm tỉ lệ với likelihood nhân prior. Giả sử prior độc lập theo tọa độ, $\theta\sim\mathcal N(0,\tau^2 I)$. Log-prior đóng góp $-\|\theta\|_2^2/(2\tau^2)$; kết hợp với log-likelihood Gaussian, MAP tương đương tối thiểu hóa
$\frac{1}{2\sigma^2}\|y-\Phi\theta\|_2^2+\frac{1}{2\tau^2}\|\theta\|_2^2$.
Nhân cả biểu thức với $2\sigma^2$ không đổi nghiệm: bài toán là tổng bình phương sai số cộng $\lambda\|\theta\|_2^2$, với $\lambda=\sigma^2/\tau^2$ nếu giữ quy ước đó.

**Chính quy hóa** (regularization) là thêm hình phạt hoặc ràng buộc để hạn chế nghiệm. Phạt L2 khiến hệ số lớn trở nên tốn kém; nghiệm ridge là $(\Phi^\top\Phi+\lambda I)^{-1}\Phi^\top y$ khi $\lambda>0$. Nếu có hệ số chệch, người ta thường không phạt hệ số đó; cần biểu diễn ngoại lệ này rõ trong ma trận phạt. Prior Gaussian quanh giá trị khác không cũng tạo hình phạt co về tâm prior, thay vì về không.

| Cách nhìn | Hàm mục tiêu | Ý nghĩa |
|---|---|---|
| MLE | Sai số bình phương | Ưu tiên khớp dữ liệu |
| MAP với prior Gaussian | Sai số + phạt L2 | Ưu tiên khớp dữ liệu và hệ số vừa phải |
| Tăng số đặc trưng | Thêm khả năng biểu diễn | Có thể giảm sai số huấn luyện nhưng tăng nguy cơ quá khớp |

### 5.5. Quá khớp và tổng quát hóa

**Quá khớp** (overfitting) xảy ra khi hàm khớp tập huấn luyện quá sát, kể cả nhiễu, rồi dự báo kém trên dữ liệu chưa thấy. Đa thức bậc cao có thể uốn mạnh để đi qua nhiều điểm. Hình phạt lớn làm hệ số co lại, thường giảm độ biến thiên của mô hình nhưng có thể tạo thiên lệch và khớp thiếu. Chọn số đặc trưng và mức phạt bằng quy trình đánh giá trên dữ liệu giữ riêng, không dựa vào tập kiểm tra cuối cùng để tinh chỉnh.

Sơ đồ dưới đây tóm tắt hai con đường tạo độ cong và kiểm soát độ phức tạp:

```mermaid
flowchart LR
A["Đầu vào x"] --> B["Ánh xạ đặc trưng phi x"]
B --> C["Tổ hợp tuyến tính theo theta"]
C --> D["Dự báo"]
E["Prior Gaussian"] --> F["Phạt L2"]
F --> C
```

## 6. Giải thích chi tiết

Khi $\Phi^\top\Phi$ gần suy biến, một số tổ hợp hệ số có thể thay đổi lớn mà dự báo trên dữ liệu gần như không đổi. Đây là tình trạng đa cộng tuyến hoặc thiếu thông tin. Phạt L2 làm ma trận hệ phương trình ổn định hơn và giảm hệ số cực đoan. Đổi lại, dự báo có thể lệch khỏi giá trị mà MLE chọn; đó là sự đánh đổi có chủ đích giữa độ khớp và độ ổn định.

> [!TIP] Chọn mức phạt
> Hãy thử một lưới giá trị $\lambda$ trên tập huấn luyện và chọn bằng kiểm định chéo hoặc tập xác thực. Chuẩn hóa đặc trưng thường giúp mức phạt tác động công bằng hơn, vì đơn vị đo khác nhau làm độ lớn hệ số khó so sánh.

> [!WARNING] Kiểm tra rò rỉ
> Trung bình và độ lệch chuẩn dùng để chuẩn hóa phải được tính chỉ từ phần huấn luyện của mỗi lượt chia. Nếu dùng toàn bộ dữ liệu trước khi chia, thông tin từ tập xác thực có thể lọt vào quy trình học.

> [!NOTE] Dự báo và bất định
> MLE hoặc MAP trả về một bộ tham số. Với tham số cố định, dự báo mục tiêu vẫn có nhiễu Gaussian quanh $\phi(x_*)^\top\theta$ nếu mô hình giả định nhiễu như trên. Chúng chưa mô tả đầy đủ bất định về chính tham số; hồi quy Bayes sẽ xử lý điều đó ở bài tiếp theo.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn mô tả lượng điện dùng theo nhiệt độ ngoài trời. Quan hệ có thể cong: ở nhiệt độ vừa phải nhu cầu thấp, còn khi quá nóng hoặc quá lạnh nhu cầu tăng. Ta dùng đặc trưng $\phi(x)=[1,x,x^2]^\top$, nên dự báo là $\theta_0+\theta_1x+\theta_2x^2$.

Với hai nhiệt độ ký hiệu $a$ và $b$, ma trận đặc trưng là
$\Phi=\begin{bmatrix}1&a&a^2\\1&b&b^2\end{bmatrix}$.
Có ba hệ số nhưng chỉ hai quan sát, nên không thể xác định duy nhất ba hệ số bằng hai phương trình nói chung. Thêm quan sát hoặc prior/regularization giúp đặt ra lựa chọn ổn định hơn; phạt L2 chọn nghiệm không cần hệ số quá lớn. Đây là lý do không nên chỉ tăng bậc đa thức để ép đường cong đi sát mọi điểm. Khi có đủ dữ liệu, ta so sánh mức phạt bằng xác thực rồi đánh giá tổng quát hóa trên dữ liệu chưa dùng để chọn mô hình.

## 8. Thực hành

Cho mô hình $\phi(x)=[1,x,x^2]^\top$ và ba điểm huấn luyện $(0,1),(1,2),(2,5)$. Hãy tự lập ma trận đặc trưng, nêu hàm mất mát Gaussian bỏ hằng số, và giải thích prior $\theta\sim\mathcal N(0,\tau^2 I)$ thay đổi mục tiêu ra sao.

- [ ] Viết đúng kích thước ma trận đặc trưng.
- [ ] Phân biệt sai số bình phương với hình phạt L2.
- [ ] Nêu được tác dụng và đánh đổi của tăng $\lambda$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ma trận đặc trưng là $\Phi=\begin{bmatrix}1&0&0\\1&1&1\\1&2&4\end{bmatrix}$, kích thước $3\times3$. Với $y=[1,2,5]^\top$, mục tiêu MLE là $\frac{1}{2\sigma^2}\|y-\Phi\theta\|_2^2$. Prior Gaussian thêm $\frac{1}{2\tau^2}\|\theta\|_2^2$ vào negative log posterior, bỏ hằng số. Tăng hình phạt làm hệ số co về không mạnh hơn; điều này có thể ổn định dự báo nhưng cũng có thể làm mô hình khớp thiếu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tuyến tính theo tham số với tuyến tính theo đầu vào** — kiểm tra xem tham số có xuất hiện bậc nhất hay không; đặc trưng $x^2$ vẫn cho mô hình tuyến tính theo $\theta$.
- **Nhầm likelihood với prior** — likelihood đánh giá dữ liệu khi biết tham số, còn prior mô tả niềm tin về tham số trước dữ liệu.
- **Nhầm MAP với MLE** — MAP có thêm log-prior; chúng trùng nhau khi prior không tạo khác biệt giữa các tham số.
- **Nhầm fit tốt với tổng quát hóa tốt** — sai số huấn luyện thấp không đảm bảo dự báo tốt trên dữ liệu mới.

## 10. Giải thích bằng lời của bạn

1. Vì sao một đa thức vẫn thuộc hồi quy tuyến tính theo tham số?
2. Likelihood của tập dữ liệu phân rã thành tích các thành phần trong điều kiện nào?
3. Prior Gaussian quanh không tạo ra hình phạt nào và vì sao?
4. Khi nào tăng mức phạt có thể làm mô hình khớp thiếu?

## 11. Câu hỏi ôn tập

### Câu 1

Trong mô hình $y=\phi(x)^\top\theta+\epsilon$, điều gì làm mô hình vẫn là hồi quy tuyến tính?

A. Mỗi thành phần của $\phi$ bắt buộc là hàm tuyến tính của $x$  
B. Các tham số $\theta$ xuất hiện tuyến tính trong tổ hợp đặc trưng  
C. Dự báo luôn là một đường thẳng trong không gian đầu vào  
D. Nhiễu phải bằng không ở mọi quan sát  

**Đáp án:** B. **Giải thích:** Tính tuyến tính được xét theo tham số; đặc trưng của đầu vào có thể phi tuyến.

### Câu 2

Với nhiễu Gaussian độc lập, phương sai đã biết, mục tiêu MLE tương đương tối thiểu hóa đại lượng nào?

A. Tổng trị tuyệt đối của tham số  
B. Tổng bình phương sai số giữa mục tiêu và dự báo  
C. Số chiều của đầu vào  
D. Tổng bình phương hệ số mà không xét dữ liệu  

**Đáp án:** B. **Giải thích:** Negative log-likelihood Gaussian bằng tổng bình phương sai số nhân hệ số dương, cộng hằng số.

### Câu 3

Prior $\theta\sim\mathcal N(0,\tau^2I)$ thêm phần nào vào negative log-posterior, bỏ hằng số?

A. $\|\theta\|_2^2/(2\tau^2)$  
B. $\|y-\Phi\theta\|_2^2/(2\tau^2)$  
C. $\tau^2\|y\|_2^2/2$  
D. $\|\theta\|_1/(2\sigma^2)$  

**Đáp án:** A. **Giải thích:** Log mật độ Gaussian theo tham số chứa bình phương khoảng cách đến tâm prior chia cho hai lần phương sai.

### Câu 4

Nếu ma trận đặc trưng có các cột phụ thuộc tuyến tính, phát biểu nào đúng?

A. $\Phi^\top\Phi$ chắc chắn có nghịch đảo  
B. MLE luôn duy nhất bất kể dữ liệu  
C. Công thức nghịch đảo thường dùng không áp dụng trực tiếp  
D. Nhiễu Gaussian không còn được phép dùng  

**Đáp án:** C. **Giải thích:** Thiếu hạng cột làm $\Phi^\top\Phi$ suy biến; có thể dùng giả nghịch đảo hoặc chính quy hóa.

### Câu 5

Đúng hay sai: Tăng bậc đa thức có thể giảm sai số huấn luyện nhưng đồng thời làm tăng nguy cơ quá khớp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mô hình linh hoạt hơn thường có khả năng khớp dữ liệu huấn luyện cao hơn, kể cả nhiễu, nên tổng quát hóa có thể kém.

### Câu 6

Chọn các phát biểu đúng về likelihood và MAP (chọn nhiều).

A. Likelihood là một phân phối xác suất đã chuẩn hóa trên tham số $\theta$  
B. Với các quan sát độc lập có điều kiện, likelihood tập dữ liệu phân rã thành tích các likelihood riêng  
C. MAP kết hợp likelihood với prior trên tham số  
D. Lấy log của likelihood tích giúp tránh underflow và biến tích thành tổng  

**Đáp án:** B, C, D. **Giải thích:** Likelihood là hàm theo tham số, không nhất thiết chuẩn hóa trên tham số; các phát biểu còn lại đúng theo giả định độc lập có điều kiện và quy tắc log.

### Câu 7

Vì sao hình phạt L2 từ prior Gaussian có thể cải thiện độ ổn định, và đánh đổi chính là gì?  
**Đáp án:** Phạt L2 hạn chế hệ số lớn, đặc biệt hữu ích khi các đặc trưng tương quan hoặc dữ liệu chưa đủ để xác định tham số chắc chắn. Đánh đổi là tạo thiên lệch về phía tâm prior, nên mức phạt quá mạnh có thể làm mô hình khớp thiếu.

## 12. Tóm tắt kiến thức

- Hồi quy tuyến tính theo tham số có thể biểu diễn hàm phi tuyến bằng cách biến đổi đầu vào thành đặc trưng.
- Với nhiễu Gaussian, MLE tương đương tối thiểu hóa tổng bình phương sai số.
- Prior Gaussian trên tham số dẫn đến hình phạt L2 trong mục tiêu MAP.
- Chính quy hóa hạn chế hệ số lớn, nhưng mức phạt quá mạnh có thể làm tăng sai lệch.
- Chọn độ phức tạp và mức phạt bằng dữ liệu xác thực; đánh giá cuối cùng trên dữ liệu chưa dùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning
- Hồi quy ridge và ước lượng hậu nghiệm cực đại

## 14. Bài học tiếp theo

Tiếp tục với [Hồi quy Bayes, dự báo hậu nghiệm và phép chiếu trực giao](./03-hoi-quy-bayes-du-bao-hau-nghiem-va-phep-chieu-truc.md) để chuyển từ một ước lượng tham số sang mô tả bất định hậu nghiệm.
