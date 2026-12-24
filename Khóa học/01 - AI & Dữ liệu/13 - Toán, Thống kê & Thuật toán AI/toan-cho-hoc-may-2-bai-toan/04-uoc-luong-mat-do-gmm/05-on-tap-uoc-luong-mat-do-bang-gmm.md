---
id: "toan-hoc-may-2--20"
title: "Ôn tập: Ước lượng mật độ bằng GMM"
description: "Giải thích và vận dụng mô hình hỗn hợp Gaussian, trách nhiệm thành phần, EM và cách kiểm tra mô hình mật độ."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "gmm", "mat-do", "em"]
objectives:
  - "Giải thích cấu tạo và cách diễn giải xác suất của GMM."
  - "Tính trách nhiệm thành phần và cập nhật tham số bằng EM."
  - "So sánh gán cụm mềm với gán cứng và nhận diện giới hạn của EM."
  - "Vận dụng log-likelihood, AIC, BIC và kiểm tra thực nghiệm để đánh giá GMM."
prerequisites:
  - "Chọn và kiểm tra mô hình GMM"
assessment: true
---

# Ôn tập: Ước lượng mật độ bằng GMM

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống cách GMM biểu diễn mật độ nhiều đỉnh, cách EM học tham số và cách kiểm tra mô hình. Nắm các ý này giúp bạn phân biệt xác suất dữ liệu với nhãn cụm và tránh chọn mô hình chỉ vì nó khớp dữ liệu huấn luyện tốt.

## 1. Tổng quan

Module này bắt đầu từ nhu cầu mô tả phân bố dữ liệu. Một phân bố Gaussian đơn thường quá cứng khi dữ liệu có nhiều vùng tập trung hoặc hình dạng phức tạp. **Mixture model** (mô hình hỗn hợp) kết hợp nhiều phân bố thành phần bằng các trọng số để tạo một mật độ linh hoạt hơn. Khi các thành phần là Gaussian, ta có **Gaussian mixture model, GMM** (mô hình hỗn hợp Gaussian).

Các tham số của GMM gồm trung bình, ma trận hiệp phương sai và trọng số của từng thành phần. Vì logarit của tổng mật độ thành phần không tách thành tổng các logarit đơn giản, việc cực đại hóa hợp lý không có nghiệm đóng gọn như ước lượng một Gaussian. **Expectation maximization, EM** (kỳ vọng cực đại) giải bài toán bằng cách luân phiên tính trách nhiệm và cập nhật tham số.

Bài ôn tập gom lại trực giác, công thức, cách đọc kết quả và các lỗi thường gặp. Mục tiêu không phải thuộc máy móc công thức mà là biết chúng đang đo điều gì và khi nào cần nghi ngờ một kết quả.

## 2. Mục tiêu học tập

- [ ] Giải thích GMM, trọng số hỗn hợp và trách nhiệm thành phần bằng lời.
- [ ] Vận dụng các công thức E-step và M-step để mô tả một vòng EM.
- [ ] Phân biệt log-likelihood, trách nhiệm, số thành phần hiệu dụng và nhãn cụm.
- [ ] Nhận diện các giới hạn của EM và nêu cách kiểm tra mô hình phù hợp.

## 3. Kiến thức cần chuẩn bị

Nên ôn lại [Hỗn hợp Gaussian và trách nhiệm thành phần](./01-hon-hop-gaussian-va-trach-nhiem-thanh-phan.md), nơi định nghĩa mật độ hỗn hợp và xác suất gán mềm. Tiếp theo, xem [Cập nhật tham số hợp lý cực đại và thuật toán EM](./02-cap-nhat-tham-so-hop-ly-cuc-dai-va-thuat-toan-em.md) để nhớ các cập nhật tham số. [EM dưới góc nhìn biến ẩn và ước lượng mật độ](./03-em-duoi-goc-nhin-bien-an-va-uoc-luong-mat-do.md) giải thích vì sao trách nhiệm là xác suất hậu nghiệm. Bài học ngay trước là [Chọn và kiểm tra mô hình GMM](./04-chon-va-kiem-tra-mo-hinh-gmm.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu"] --> B["GMM và mật độ hỗn hợp"]
B --> C["Trách nhiệm hậu nghiệm"]
C --> D["E-step"]
D --> E["M-step"]
E --> F["Tham số mới"]
F --> D
F --> G["Đánh giá và chọn mô hình"]
```

GMM mô tả một điểm dữ liệu bằng tổng có trọng số của nhiều Gaussian. Trách nhiệm cho biết mỗi thành phần giải thích điểm đó đến mức nào, nên đây là cách gán mềm. E-step tính lại trách nhiệm từ tham số hiện tại; M-step dùng chúng để cập nhật trung bình, hiệp phương sai và trọng số. Lặp hai bước thường làm log-likelihood không giảm, nhưng điểm dừng có thể phụ thuộc khởi tạo. Cuối cùng, cần xét cả độ khớp và độ phức tạp, đồng thời kiểm tra trên dữ liệu phù hợp.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Mixture model** (mô hình hỗn hợp) | Mật độ là tổng có trọng số của các mật độ thành phần: $p(x)=\sum_{k=1}^K\pi_kp_k(x)$, với $\pi_k\geq0$ và tổng trọng số bằng 1. | Trộn hai Gaussian để mô tả hai vùng tập trung. |
| **Mixture weight** (trọng số hỗn hợp) | $\pi_k$ là tỷ lệ xác suất của thành phần $k$ trong mô hình; mọi trọng số không âm và cộng lại bằng 1. | Thành phần có trọng số cao đóng góp nhiều hơn vào mật độ tổng. |
| **Gaussian mixture model, GMM** (mô hình hỗn hợp Gaussian) | Mô hình hỗn hợp mà từng mật độ thành phần là Gaussian, được xác định bởi trung bình $\mu_k$, hiệp phương sai $\Sigma_k$ và trọng số $\pi_k$. | Một GMM có thể biểu diễn dữ liệu với vài vùng tập trung. |
| **Responsibility** (trách nhiệm thành phần) | Xác suất hậu nghiệm thành phần $k$ đã sinh ra điểm $x_n$: $r_{nk}=\frac{\pi_k\mathcal N(x_n\mid\mu_k,\Sigma_k)}{\sum_j\pi_j\mathcal N(x_n\mid\mu_j,\Sigma_j)}$. Theo mỗi điểm, các trách nhiệm cộng thành 1. | Nếu hai thành phần đều hợp lý, một điểm có thể nhận trách nhiệm gần nhau từ cả hai. |
| **Soft assignment** (gán mềm) | Biểu diễn mức độ thuộc về mỗi thành phần bằng một véc-tơ xác suất, thay vì ép điểm vào đúng một cụm. | Véc-tơ $(0.6,0.4)$ giữ lại sự mơ hồ của điểm nằm giữa hai vùng. |
| **Log-likelihood** (log hợp lý) | Tổng log mật độ mô hình gán cho các điểm dữ liệu; với dữ liệu độc lập, $L=\sum_n\log p(x_n\mid\theta)$. | Khi tham số được cập nhật tốt hơn trong EM, log-likelihood thường tăng. |
| **E-step** (bước kỳ vọng) | Tính trách nhiệm của từng thành phần cho từng điểm bằng tham số GMM hiện tại. | Tính các $r_{nk}$ trước khi cập nhật trung bình. |
| **M-step** (bước cực đại hóa) | Cập nhật tham số để tối ưu kỳ vọng log-likelihood có trọng số bởi trách nhiệm hiện tại. | Trung bình mới là trung bình có trọng số của dữ liệu. |
| **EM algorithm** (thuật toán kỳ vọng cực đại) | Quy trình lặp E-step và M-step để ước lượng tham số trong mô hình có biến ẩn; mỗi bước không làm log-likelihood giảm trong điều kiện thuật toán chuẩn. | Khởi tạo tham số, lặp hai bước đến khi hội tụ. |
| **Latent variable** (biến ẩn) | Biến không quan sát trực tiếp nhưng được giả định tạo ra dữ liệu; trong GMM, biến chọn thành phần là biến rời rạc. | Biến $z_n$ chỉ ra thành phần nào sinh điểm $x_n$. |
| **Effective count $N_k$** (tổng trách nhiệm) | Tổng mức trách nhiệm của thành phần $k$: $N_k=\sum_n r_{nk}$; đây là số điểm hiệu dụng, có thể không nguyên. | Nếu nhiều điểm chia sẻ trách nhiệm, $N_k$ cộng các phần xác suất đó. |
| **Model selection** (chọn mô hình) | So sánh các cấu hình, chẳng hạn số thành phần, cân bằng độ khớp dữ liệu và độ phức tạp. | Dùng BIC hoặc kiểm định chéo để cân nhắc số thành phần. |
| **AIC** (tiêu chí thông tin Akaike) | Tiêu chí chọn mô hình phạt số tham số và thưởng độ khớp qua log-likelihood; giá trị thấp hơn được ưu tiên trong cùng phép so sánh. | So sánh vài cấu hình GMM được khớp trên cùng dữ liệu. |
| **BIC** (tiêu chí thông tin Bayes) | Tiêu chí tương tự AIC nhưng mức phạt độ phức tạp phụ thuộc số quan sát; giá trị thấp hơn thường được ưu tiên trong cùng thiết lập. | Dùng để hạn chế việc thêm thành phần chỉ nhằm khớp nhiễu. |
| **Cross-validation** (kiểm định chéo) | Chia dữ liệu thành các phần để đánh giá khả năng khái quát hóa trên phần không dùng để khớp. | Chọn số thành phần bằng điểm trên các phần giữ lại. |

## 6. Ví dụ minh họa

**Câu 2** kiểm tra phép tính E-step. Giả sử một điểm có hai thành phần với trọng số và mật độ thành phần lần lượt là $0.4, 0.5$ và $0.6, 0.2$. Tích trọng số với mật độ là $0.20$ và $0.12$. Chuẩn hóa theo tổng $0.32$ cho trách nhiệm $0.625$ và $0.375$. Phương án chỉ dùng mật độ bỏ mất trọng số; phương án không chuẩn hóa không thể là véc-tơ xác suất.

**Câu 5** hỏi cập nhật M-step. Trung bình mới của thành phần là tổng $r_{nk}x_n$ chia cho $N_k$, không phải trung bình đều nếu trách nhiệm khác nhau. Hiệp phương sai cũng dùng cùng trách nhiệm nhưng tính các tích ngoài của độ lệch so với trung bình mới. Trọng số mới bằng $N_k/N$, nhờ đó các trọng số vẫn cộng thành 1 vì tổng trách nhiệm trên mọi điểm và thành phần là $N$.

**Câu 9** phân biệt hội tụ với tìm tối ưu toàn cục. EM thường làm log-likelihood không giảm, nhưng đây không phải bảo đảm tìm cực đại toàn cục; khởi tạo khác nhau có thể dẫn đến nghiệm khác. Vì vậy, phương án khẳng định một lần chạy chắc chắn cho nghiệm tốt nhất là quá mạnh. Khởi tạo nhiều lần và so sánh nghiệm là một cách thực hành hợp lý.

## 7. Những lỗi thường gặp

- **Mật độ tổng và mật độ thành phần:** $p(x)$ là tổng có trọng số; đường cong của một thành phần riêng lẻ không phải toàn bộ GMM.
- **Trọng số và trách nhiệm:** $\pi_k$ là tỷ lệ của thành phần trong mô hình; $r_{nk}$ phụ thuộc cả điểm $x_n$ lẫn mọi thành phần.
- **Gán mềm và gán cứng:** trách nhiệm là phân bố xác suất; chọn thành phần lớn nhất mới tạo nhãn cứng và làm mất thông tin bất định.
- **Log của tổng và tổng các log:** $\log\sum_k a_k$ không bằng $\sum_k\log a_k$. Đây là lý do tối ưu trực tiếp GMM không giống tối ưu một Gaussian đơn.
- **Một vòng EM và nghiệm cuối:** một vòng chỉ cải thiện tham số theo trách nhiệm hiện tại; thường cần lặp cho đến tiêu chí dừng.
- **Hội tụ và tối ưu toàn cục:** log-likelihood không giảm không có nghĩa đã tìm được nghiệm tốt nhất trong mọi khởi tạo.
- **Khớp tốt và mô hình tốt:** thêm thành phần thường có thể tăng độ khớp tập huấn luyện nhưng cũng tăng độ phức tạp; xem AIC, BIC, kiểm định chéo và tính hợp lý của kết quả.
- **Nhãn thành phần và ý nghĩa tự nhiên:** thứ tự chỉ số thành phần tùy ý; đổi tên hoán vị thành phần không làm thay đổi mật độ GMM.

## 8. Câu hỏi ôn tập

### Câu 1

Trong GMM, biểu thức nào mô tả đúng mật độ tổng?

A. Tích các mật độ Gaussian, không cần trọng số.  
B. Tổng các mật độ thành phần có trọng số không âm, tổng trọng số bằng 1.  
C. Chỉ mật độ của thành phần có trung bình gần điểm nhất.  
D. Trung bình các trung bình thành phần, xem đó là mật độ.  

**Đáp án:** B. **Giải thích:** GMM là tổ hợp lồi các mật độ thành phần; các lựa chọn khác bỏ cấu trúc hỗn hợp hoặc không tạo mật độ đúng.

### Câu 2

Giả sử với một điểm, hai tích trọng số nhân mật độ thành phần lần lượt là $0.20$ và $0.12$. Trách nhiệm của thành phần thứ nhất bằng bao nhiêu?

A. $0.20$.  
B. $0.375$.  
C. $0.625$.  
D. $0.80$.  

**Đáp án:** C. **Giải thích:** Chuẩn hóa tích thứ nhất theo tổng $0.20+0.12=0.32$ được $0.625$; trách nhiệm phải cộng thành 1.

### Câu 3

Đúng hay sai: Với mỗi điểm dữ liệu, tổng trách nhiệm trên tất cả thành phần bằng 1.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trách nhiệm là các xác suất hậu nghiệm của những thành phần loại trừ nhau, nên tổng bằng 1.

### Câu 4

Giả sử một điểm nằm giữa hai cụm và cả hai Gaussian đều gán mật độ đáng kể. Cách biểu diễn nào giữ lại sự không chắc chắn?

A. Gán điểm cho cả hai với trách nhiệm hậu nghiệm, chẳng hạn hai xác suất cộng thành 1.  
B. Tăng số chiều của điểm cho đến khi nó thuộc hẳn một cụm.  
C. Bỏ qua trọng số hỗn hợp vì hai cụm cùng gần điểm.  
D. Thay trách nhiệm bằng trung bình của hai hiệp phương sai.  

**Đáp án:** A. **Giải thích:** Gán mềm lưu mức độ phù hợp với từng thành phần; các lựa chọn còn lại không phải định nghĩa trách nhiệm.

### Câu 5

Công thức nào cập nhật trung bình của thành phần $k$ trong M-step?

A. $\mu_k=\frac{1}{N}\sum_n x_n$ cho mọi thành phần.  
B. $\mu_k=\sum_n r_{nk}x_n$ mà không chia chuẩn hóa.  
C. $\mu_k=\frac{1}{K}\sum_j\mu_j$.  
D. $\mu_k=\frac{1}{N_k}\sum_n r_{nk}x_n$, với $N_k=\sum_n r_{nk}$.  

**Đáp án:** D. **Giải thích:** Đây là trung bình dữ liệu có trọng số trách nhiệm; các lựa chọn khác bỏ trọng số hoặc chuẩn hóa sai.

### Câu 6

Đúng hay sai: Trọng số hỗn hợp cập nhật theo $\pi_k=N_k/N$.

A. Sai  
B. Đúng  

**Đáp án:** B. **Giải thích:** $N_k$ là tổng trách nhiệm của thành phần; chia cho tổng số điểm cho tỷ lệ thành phần sau M-step.

### Câu 7

Trong một vòng EM cho GMM, việc nào xảy ra ở E-step?

A. Ước lượng trung bình từ dữ liệu không trọng số.  
B. Tính trách nhiệm với các tham số hiện tại.  
C. Chọn số thành phần bằng BIC.  
D. Thay mỗi Gaussian bằng một phân phối đều.  

**Đáp án:** B. **Giải thích:** E-step tính xác suất hậu nghiệm thành phần; cập nhật tham số diễn ra ở M-step.

### Câu 8

Mệnh đề nào đúng về hiệp phương sai trong M-step?

A. Dùng các điểm đã chuẩn hóa về tổng bằng 1, không cần trung bình.  
B. Dùng khoảng cách tới trung bình toàn cục cho mọi thành phần.  
C. Là trung bình có trọng số trách nhiệm của tích ngoài độ lệch quanh trung bình thành phần.  
D. Bằng bình phương của trọng số hỗn hợp.  

**Đáp án:** C. **Giải thích:** Hiệp phương sai thành phần dùng độ lệch quanh $\mu_k$ và trách nhiệm làm trọng số, chia cho $N_k$.

### Câu 9

Đúng hay sai: Vì EM không làm log-likelihood giảm, một lần chạy từ khởi tạo bất kỳ chắc chắn tìm được cực đại toàn cục.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tính đơn điệu không bảo đảm cực đại toàn cục; kết quả có thể phụ thuộc khởi tạo.

### Câu 10

Giả sử một nhóm phân tích thử thêm thành phần và thấy log-likelihood trên dữ liệu huấn luyện tăng. Kết luận nào thận trọng nhất?

A. Mô hình mới chắc chắn khái quát hóa tốt hơn.  
B. Số thành phần mới là cấu trúc thật duy nhất của dữ liệu.  
C. Không cần kiểm tra thêm vì log-likelihood đã tăng.  
D. Cần cân nhắc độ phức tạp và đánh giá bằng tiêu chí chọn mô hình hoặc dữ liệu giữ lại.  

**Đáp án:** D. **Giải thích:** Độ khớp huấn luyện tăng chưa đủ chứng minh mô hình tổng quát tốt; AIC, BIC hoặc kiểm định chéo giúp cân nhắc.

### Câu 11

Chọn các phát biểu đúng về tổng trách nhiệm $N_k$ (chọn nhiều).

A. $N_k=\sum_n r_{nk}$.  
B. $N_k$ luôn là số nguyên vì đếm điểm.  
C. $N_k$ có thể được hiểu là số điểm hiệu dụng của thành phần.  
D. Tổng $N_k$ trên mọi thành phần bằng số điểm $N$.  

**Đáp án:** A, C, D. **Giải thích:** Tổng trách nhiệm có thể không nguyên; do mỗi điểm có tổng trách nhiệm bằng 1, tổng trên thành phần bằng $N$.

### Câu 12

Đúng hay sai: Trong GMM, biến ẩn chọn thành phần là biến rời rạc, còn trách nhiệm là xác suất hậu nghiệm của biến đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Biến ẩn chỉ số thành phần nhận một trong hữu hạn trạng thái; trách nhiệm biểu diễn xác suất hậu nghiệm của từng trạng thái.

### Câu 13

Vì sao tối ưu trực tiếp log-likelihood GMM khó cho nghiệm đóng đơn giản như Gaussian đơn?

**Đáp án:** Vì log-likelihood chứa log của tổng mật độ thành phần có trọng số. Log không phân phối qua tổng, khiến các tham số liên hệ với nhau; EM xử lý bằng cách luân phiên tính trách nhiệm và cập nhật tham số.

### Câu 14

Nêu hai cách kiểm tra việc chọn số thành phần của GMM và một hạn chế cần nhớ khi dùng EM.

**Đáp án:** Có thể dùng AIC hoặc BIC, và kiểm định chéo trên dữ liệu giữ lại. EM có thể phụ thuộc khởi tạo và hội tụ tới cực đại cục bộ, nên một lần chạy không bảo đảm nghiệm toàn cục.

## 9. Tóm tắt kiến thức

- GMM là tổng có trọng số của các Gaussian; trọng số không âm và cộng thành 1.
- Trách nhiệm là xác suất hậu nghiệm thành phần, tạo ra cách gán mềm cho mỗi điểm.
- E-step tính trách nhiệm; M-step cập nhật trung bình, hiệp phương sai và trọng số bằng trách nhiệm.
- Tổng trách nhiệm $N_k$ là số điểm hiệu dụng; trọng số mới là $N_k/N$.
- EM thường làm log-likelihood không giảm, nhưng có thể phụ thuộc khởi tạo và không bảo đảm nghiệm toàn cục.
- Chọn mô hình cần cân bằng độ khớp với độ phức tạp, kết hợp kiểm tra trên dữ liệu phù hợp.

## 10. Bài học tiếp theo

Tiếp tục với [Siêu phẳng phân tách, biên và SVM nguyên thủy](../05-phan-loai-svm/01-sieu-phang-phan-tach-bien-va-svm-nguyen-thuy.md), nơi trọng tâm chuyển từ mô tả phân bố dữ liệu sang phân loại có giám sát.
