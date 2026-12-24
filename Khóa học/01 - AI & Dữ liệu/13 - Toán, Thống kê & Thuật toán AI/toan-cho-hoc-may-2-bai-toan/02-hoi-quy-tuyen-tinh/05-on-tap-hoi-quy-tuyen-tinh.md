---
id: "toan-hoc-may-2--10"
title: "Ôn tập: Hồi quy tuyến tính"
description: "Hệ thống hóa cách mô hình hóa, ước lượng, đánh giá và biểu diễn bất định trong hồi quy tuyến tính để chọn mô hình phù hợp."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "hoi-quy", "chinh-quy-hoa", "hoi-quy-bayes"]
objectives:
  - "Giải thích mô hình hồi quy tuyến tính và vai trò của đặc trưng."
  - "So sánh MLE, MAP, bình phương tối thiểu chính quy và hồi quy Bayes."
  - "Phân biệt sai số huấn luyện, sai số kiểm tra và bất định dự báo."
  - "Vận dụng các công thức cốt lõi để phân tích một tình huống hồi quy."
prerequisites:
  - "Đánh giá và chẩn đoán hồi quy"
assessment: true
---

# Ôn tập: Hồi quy tuyến tính

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý về mô hình hồi quy, ước lượng tham số, chính quy hóa, dự báo Bayes và đánh giá thành một quy trình suy luận thống nhất. Nắm được các mối liên hệ ấy giúp bạn chọn mô hình có khả năng dự báo dữ liệu mới, thay vì chỉ khớp tốt dữ liệu đã thấy.

## 1. Tổng quan

Module bắt đầu từ bài toán dự đoán một giá trị số từ đầu vào. Ta giả sử quan sát có nhiễu, chọn một họ hàm, rồi tìm tham số sao cho dự đoán hợp lý. “Tuyến tính” nói về tuyến tính theo tham số: dù đầu vào được biến đổi phi tuyến, đầu ra vẫn là tổng có trọng số của các đặc trưng.

Các bài tiếp theo đưa ra nhiều cách nhìn. Hợp lý cực đại (MLE) tìm một bộ tham số tốt nhất theo dữ liệu. MAP thêm niềm tin trước dữ liệu, tương đương một dạng chính quy hóa trong trường hợp Gaussian. Hồi quy Bayes giữ cả phân phối tham số và lấy trung bình khi dự đoán. Cuối cùng, đánh giá trên dữ liệu chưa dùng để khớp giúp phát hiện quá khớp và chọn mức độ phức tạp.

Bài ôn tập tập trung vào quan hệ giữa các khái niệm này. Hãy xem một công thức như câu trả lời cho ba câu hỏi: mô hình giả định gì, nó tối ưu đại lượng nào, và mức bất định nào còn được giữ lại?

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao hồi quy tuyến tính vẫn có thể biểu diễn quan hệ phi tuyến.
- [ ] So sánh MLE, MAP và dự báo hồi quy Bayes.
- [ ] Phân tích tác động của độ phức tạp và chính quy hóa lên khả năng tổng quát hóa.
- [ ] Tính và diễn giải trung bình, phương sai dự báo trong mô hình Bayes tuyến tính.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Bài toán hồi quy và ước lượng hợp lý cực đại](./01-bai-toan-hoi-quy-va-uoc-luong-hop-ly-cuc-dai.md), [Đặc trưng phi tuyến, ước lượng MAP và chính quy hóa](./02-dac-trung-phi-tuyen-uoc-luong-map-va-chinh-quy-hoa.md), và [Hồi quy Bayes, dự báo hậu nghiệm và phép chiếu trực giao](./03-hoi-quy-bayes-du-bao-hau-nghiem-va-phep-chieu-truc.md). Trước hết, xem lại [Đánh giá và chẩn đoán hồi quy](./04-danh-gia-va-chan-doan-hoi-quy.md), đặc biệt ý nghĩa của sai số trên dữ liệu kiểm tra.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu và nhiễu Gaussian"] --> B["Đặc trưng và mô hình tuyến tính theo tham số"]
B --> C["MLE và bình phương sai số"]
B --> D["MAP và chính quy hóa"]
D --> E["Hồi quy Bayes"]
C --> F["Đánh giá trên dữ liệu mới"]
D --> F
E --> G["Dự báo và bất định"]
F --> H["Chọn mô hình và chẩn đoán"]
G --> H
```

Nhiễu Gaussian dẫn đến hàm hợp lý Gaussian; khi tối ưu MLE, ta thu được bài toán bình phương sai số. Biến đổi đầu vào thành đặc trưng cho phép tạo đường cong nhưng vẫn tuyến tính theo tham số. MAP đưa thông tin tiên nghiệm vào, còn hồi quy Bayes tính trên cả phân phối tham số. Sai số kiểm tra đo khả năng dự đoán ngoài tập huấn luyện; dự báo Bayes còn tách được bất định tham số khỏi nhiễu quan sát.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **regression** (hồi quy) | Dự đoán giá trị số liên tục từ đầu vào, có tính đến sai lệch quan sát. | Dự đoán nhu cầu từ các đặc trưng đầu vào. |
| **feature** (đặc trưng) | Biểu diễn đầu vào dùng làm thành phần của mô hình. | Với một biến $x$, có thể dùng $1,x,x^2$. |
| **design matrix / feature matrix** (ma trận thiết kế / ma trận đặc trưng) | Ma trận mỗi hàng chứa véc-tơ đặc trưng của một điểm dữ liệu. | Hàng thứ $n$ là $\phi(x_n)^\top$. |
| **maximum likelihood estimation, MLE** (ước lượng hợp lý cực đại) | Chọn tham số làm cực đại xác suất dữ liệu quan sát theo mô hình; với nhiễu Gaussian, tương đương cực tiểu tổng bình phương sai số. | Chọn $\theta$ để $\|y-\Phi\theta\|^2$ nhỏ nhất. |
| **overfitting** (quá khớp) | Mô hình khớp dữ liệu huấn luyện quá sát nhưng dự báo kém trên dữ liệu mới. | Đa thức bậc cao dao động mạnh giữa các điểm đã quan sát. |
| **maximum a posteriori, MAP** (ước lượng hậu nghiệm cực đại) | Chọn tham số làm cực đại hậu nghiệm, kết hợp hợp lý dữ liệu với tiên nghiệm tham số. | Tiên nghiệm Gaussian quanh 0 hạn chế hệ số lớn. |
| **regularization** (chính quy hóa) | Thêm hạng phạt vào hàm mất mát để hạn chế nghiệm quá phức tạp hoặc hệ số lớn. | Ridge thêm $\lambda\|\theta\|_2^2$. |
| **regularized least squares** (bình phương tối thiểu chính quy) | Tối thiểu hóa sai số bình phương cộng hạng phạt tham số. | $\|y-\Phi\theta\|^2+\lambda\|\theta\|_2^2$. |
| **LASSO** (toán tử co rút và chọn biến bằng trị tuyệt đối) | Chính quy hóa bằng chuẩn $L_1$, thường tạo nghiệm thưa với nhiều hệ số bằng không. | Một số đặc trưng bị loại khỏi biểu thức dự đoán. |
| **Bayesian linear regression** (hồi quy tuyến tính Bayes) | Dùng phân phối tiên nghiệm và hậu nghiệm của tham số để lấy trung bình qua các tham số khi dự đoán. | Dự báo có trung bình cùng phương sai phụ thuộc vị trí đầu vào. |
| **marginal likelihood / evidence** (hợp lý biên / bằng chứng) | Xác suất dữ liệu sau khi lấy tích phân theo tham số dưới tiên nghiệm. | Dùng để so sánh mô hình Bayes. |
| **posterior predictive distribution** (phân phối dự báo hậu nghiệm) | Phân phối dự báo cho quan sát mới sau khi lấy trung bình theo hậu nghiệm tham số. | Phương sai gồm bất định tham số và nhiễu quan sát. |
| **root mean square error, RMSE** (căn sai số bình phương trung bình) | Căn bậc hai của trung bình sai số bình phương; có cùng đơn vị với mục tiêu. | Nếu mục tiêu đo bằng đồng, RMSE cũng đo bằng đồng. |

## 6. Ví dụ minh họa

**Câu khó: tuyến tính có nghĩa gì?** Giả sử mô hình dùng $\phi(x)=[1,x,x^2]^\top$ và tham số $\theta=[\theta_0,\theta_1,\theta_2]^\top$. Khi đó dự đoán là $\theta_0+\theta_1x+\theta_2x^2$. Đường cong theo $x$ nhưng tuyến tính theo từng tham số. Vì vậy, gọi mô hình này là hồi quy tuyến tính là chính xác; nhầm lẫn thường gặp là đồng nhất “tuyến tính” với đường thẳng theo đầu vào.

**Câu khó: MLE hay MAP?** Nếu chỉ tối đa hóa hợp lý, tham số lớn vẫn có thể được chọn để giảm sai số huấn luyện. MAP thêm log tiên nghiệm vào log hợp lý. Với tiên nghiệm Gaussian đồng nhất quanh 0, tối thiểu hóa âm log hậu nghiệm tương đương sai số bình phương cộng một hạng phạt bình phương hệ số. MAP không đảm bảo hết quá khớp: nó chỉ thay đổi nghiệm theo độ mạnh của tiên nghiệm.

**Câu khó: đọc phương sai dự báo Bayes.** Với đặc trưng $\phi(x_*)$, hậu nghiệm $\mathcal N(m_N,S_N)$ và nhiễu phương sai $\sigma^2$, dự báo mục tiêu nhiễu có trung bình $\phi(x_*)^\top m_N$ và phương sai $\phi(x_*)^\top S_N\phi(x_*)+\sigma^2$. Bỏ $\sigma^2$ thì ta mô tả giá trị hàm không nhiễu. Hạng đầu thay đổi theo vị trí vì mức chắc chắn về tham số khác nhau; hạng sau là nhiễu đo lường.

## 7. Những lỗi thường gặp

- **Tuyến tính theo đầu vào** và **tuyến tính theo tham số** không đồng nghĩa. Đa thức là phi tuyến theo $x$ nhưng tuyến tính theo hệ số.
- **Sai số huấn luyện** và **khả năng tổng quát hóa** khác nhau. Sai số huấn luyện có thể giảm khi tăng độ linh hoạt, trong khi sai số kiểm tra có thể tăng.
- **Hợp lý** là hàm của tham số khi dữ liệu cố định; **tiên nghiệm** mô tả tham số trước dữ liệu; **hậu nghiệm** kết hợp cả hai.
- **MAP** là một ước lượng điểm. Hồi quy Bayes giữ phân phối tham số để phản ánh bất định.
- **Nhiễu quan sát** và **bất định tham số** là hai phần phương sai dự báo khác nhau. Dự báo giá trị hàm không nhiễu không cộng phương sai nhiễu.
- **Sai số bình phương** có đơn vị bình phương của mục tiêu; RMSE có cùng đơn vị với mục tiêu.
- Công thức nghiệm dạng $(\Phi^\top\Phi)^{-1}$ chỉ dùng trực tiếp khi ma trận khả nghịch. Khi đặc trưng phụ thuộc tuyến tính hoặc thiếu dữ liệu theo chiều tham số, cần cách giải ổn định phù hợp, chẳng hạn phân rã ma trận hoặc chính quy hóa.

## 8. Câu hỏi ôn tập

### Câu 1

Trong hồi quy với nhiễu Gaussian độc lập, đại lượng nào MLE tối thiểu hóa theo tham số, bỏ qua các hằng số không phụ thuộc tham số?

A. Tổng bình phương sai số giữa mục tiêu và dự đoán  
B. Tổng trị tuyệt đối của các tham số  
C. Phương sai của các đầu vào  
D. Số lượng điểm dữ liệu trong tập huấn luyện  

**Đáp án:** A. **Giải thích:** Log hợp lý Gaussian biến thành hạng bình phương sai số. B là một dạng phạt có thể thêm vào; C và D không phải mục tiêu MLE.

### Câu 2

Một mô hình dùng các đặc trưng $1,x,x^2$ nhưng hệ số xuất hiện trong tổng có trọng số. Nhận định nào đúng?

A. Đây là mô hình phi tuyến theo tham số vì có $x^2$.  
B. Đây là hồi quy tuyến tính theo tham số, dù hàm theo $x$ có thể cong.  
C. Đây chỉ là hồi quy tuyến tính nếu hệ số bậc hai bằng không.  
D. Đây không phải hồi quy vì đầu vào chỉ có một chiều.  

**Đáp án:** B. **Giải thích:** Tính tuyến tính được xét theo tham số; lũy thừa nằm trong đặc trưng. A nhầm biến đầu vào với tham số; C và D đặt điều kiện không cần thiết.

### Câu 3

Đa thức bậc cao thường có nguy cơ quá khớp vì lý do nào?

A. Nó luôn có sai số huấn luyện lớn hơn mô hình bậc thấp.  
B. Nó không thể biểu diễn các điểm huấn luyện.  
C. Độ linh hoạt có thể làm mô hình khớp nhiễu và dao động mạnh, gây dự báo kém trên dữ liệu mới.  
D. Nó buộc mọi hệ số bằng không.  

**Đáp án:** C. **Giải thích:** Quá nhiều độ linh hoạt có thể giảm lỗi huấn luyện nhưng làm tăng lỗi kiểm tra. A và B nói ngược khả năng khớp; D không phải tính chất đa thức.

### Câu 4

Giả sử nhóm phân tích thêm hạng phạt bình phương hệ số vào sai số bình phương. Trong diễn giải MAP với tiên nghiệm Gaussian đồng nhất, hạng phạt này tương ứng gần nhất với điều gì?

A. Một tiên nghiệm tham số tập trung quanh 0.  
B. Một tiên nghiệm buộc mọi mục tiêu bằng nhau.  
C. Việc loại bỏ hoàn toàn nhiễu quan sát.  
D. Việc tối đa hóa sai số kiểm tra.  

**Đáp án:** A. **Giải thích:** Âm log của tiên nghiệm Gaussian quanh 0 tỷ lệ với bình phương chuẩn tham số. Các phương án còn lại không mô tả tiên nghiệm tham số.

### Câu 5

Phát biểu nào mô tả đúng khác biệt giữa MAP và hồi quy Bayes?

A. MAP không dùng dữ liệu, còn hồi quy Bayes chỉ dùng dữ liệu huấn luyện.  
B. MAP cho một ước lượng điểm, còn hồi quy Bayes lấy phân phối hậu nghiệm tham số để dự báo.  
C. Cả hai đều luôn cho cùng một phương sai dự báo bằng không.  
D. Hồi quy Bayes không cần mô hình nhiễu.  

**Đáp án:** B. **Giải thích:** MAP tối đa hóa hậu nghiệm để lấy một bộ tham số; hồi quy Bayes tích phân theo hậu nghiệm. Hai cách không xóa bất định, và mô hình Bayes vẫn có thể mô tả nhiễu.

### Câu 6

Trong dự báo Bayes cho một quan sát mới có nhiễu, phương sai dự báo gồm những phần nào? (chọn nhiều)

A. Bất định tham số được biến đổi qua véc-tơ đặc trưng.  
B. Phương sai nhiễu quan sát.  
C. Số chiều đầu vào cộng với số điểm kiểm tra.  
D. Sai số huấn luyện trừ đi trung bình hậu nghiệm.  

**Đáp án:** A, B. **Giải thích:** Phương sai là $\phi(x_*)^\top S_N\phi(x_*)+\sigma^2$. C và D không phải thành phần của công thức.

### Câu 7

Đúng hay sai: RMSE có cùng đơn vị với biến mục tiêu, còn sai số bình phương có đơn vị bình phương của biến mục tiêu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lấy căn bậc hai đưa đơn vị về cùng bậc với mục tiêu.

### Câu 8

Đúng hay sai: Một mô hình có sai số huấn luyện thấp hơn mô hình khác thì chắc chắn tổng quát hóa tốt hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình phức tạp có thể khớp sát tập huấn luyện nhưng dự báo kém; cần đánh giá bằng dữ liệu phù hợp chưa dùng để khớp.

### Câu 9

Vì sao thường biến tích các xác suất thành tổng log xác suất khi tối ưu MLE?

A. Log làm mất sự phụ thuộc giữa các quan sát.  
B. Log bảo đảm mọi tham số đều dương.  
C. Log giúp tránh tích các số rất nhỏ và biến tích thành tổng dễ đạo hàm.  
D. Log thay dữ liệu kiểm tra bằng dữ liệu huấn luyện.  

**Đáp án:** C. **Giải thích:** Phép log đơn điệu nên giữ nguyên điểm cực đại, đồng thời giúp tính toán ổn định và đơn giản hơn. A, B, D không phải tác dụng đó.

### Câu 10

Giả sử một nhóm dự báo giá trị hàm không nhiễu tại một đầu vào. So với phương sai dự báo cho quan sát có nhiễu cùng đầu vào, thành phần nào được bỏ đi?

A. Trung bình hậu nghiệm của tham số.  
B. Phương sai do nhiễu đo lường.  
C. Bất định tham số hậu nghiệm.  
D. Véc-tơ đặc trưng của đầu vào.  

**Đáp án:** B. **Giải thích:** Giá trị hàm không nhiễu chỉ còn bất định tham số; quan sát mới còn cộng thêm phương sai nhiễu.

### Câu 11

Nêu ý nghĩa của mỗi hàng trong ma trận thiết kế $\Phi$ của hồi quy với đặc trưng $\phi(x)$.

**Đáp án:** Hàng thứ $n$ là véc-tơ đặc trưng $\phi(x_n)^\top$ của đầu vào huấn luyện thứ $n$. Nhân $\Phi\theta$ tạo các dự đoán tại các điểm huấn luyện.

### Câu 12

Giải thích vì sao tăng bậc đa thức có thể làm lỗi huấn luyện giảm nhưng lỗi kiểm tra tăng.

**Đáp án:** Mô hình linh hoạt hơn có thể khớp cả nhiễu trong dữ liệu huấn luyện, nên lỗi trên tập đó giảm. Trên dữ liệu mới, các dao động không phản ánh quy luật thật làm dự đoán kém và lỗi kiểm tra tăng.

### Câu 13

Trong hồi quy Bayes với hậu nghiệm tham số $\mathcal N(m_N,S_N)$, trung bình dự báo mục tiêu tại $x_*$ là gì?

A. $\phi(x_*)^\top m_N$  
B. $\phi(x_*)^\top S_N\phi(x_*)$  
C. $\sigma^2+\phi(x_*)^\top S_N\phi(x_*)$  
D. $\|y-\Phi\theta\|^2$  

**Đáp án:** A. **Giải thích:** Trung bình là đặc trưng nhân trung bình hậu nghiệm. B là phần phương sai tham số, C là phương sai dự báo có nhiễu, D là sai số bình phương.

### Câu 14

Khi $\Phi^\top\Phi$ không khả nghịch, công thức nghiệm MLE dùng nghịch đảo trực tiếp không còn áp dụng. Nêu một nguyên nhân và một hướng xử lý hợp lý.

**Đáp án:** Các cột đặc trưng có thể phụ thuộc tuyến tính hoặc số chiều tham số vượt thông tin độc lập trong dữ liệu. Có thể dùng phân rã ma trận để giải ổn định hơn, hoặc thêm chính quy hóa để làm hệ phương trình xác định tốt hơn.

## 9. Tóm tắt kiến thức

- Hồi quy tuyến tính là tuyến tính theo tham số; biến đổi đặc trưng có thể tạo hàm phi tuyến theo đầu vào.
- Với nhiễu Gaussian, MLE tương đương tối thiểu hóa sai số bình phương.
- MAP thêm tiên nghiệm; tiên nghiệm Gaussian quanh 0 tương ứng với phạt bình phương hệ số.
- Quá khớp xảy ra khi mô hình khớp dữ liệu huấn luyện nhưng không tổng quát hóa tốt.
- Hồi quy Bayes giữ phân phối hậu nghiệm tham số để mô tả trung bình và bất định dự báo.
- Phương sai dự báo quan sát gồm bất định tham số và nhiễu đo lường; RMSE giữ cùng đơn vị với mục tiêu.

## 10. Bài học tiếp theo

Tiếp tục với [Bài toán giảm chiều và phương sai cực đại](../03-giam-chieu-pca/01-bai-toan-giam-chieu-va-phuong-sai-cuc-dai.md), nơi ta chuyển từ dự đoán một mục tiêu sang tìm biểu diễn gọn cho dữ liệu.
