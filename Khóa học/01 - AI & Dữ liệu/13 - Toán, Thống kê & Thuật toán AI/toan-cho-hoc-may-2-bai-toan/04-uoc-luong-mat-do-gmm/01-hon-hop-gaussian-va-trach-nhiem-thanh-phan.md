---
id: "toan-hoc-may-2--16"
title: "Hỗn hợp Gaussian và trách nhiệm thành phần"
description: "Giải thích mô hình hỗn hợp Gaussian, suy ra trách nhiệm thành phần và tính xác suất gán mềm cho dữ liệu."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "gmm", "xac-suat", "em"]
objectives:
  - "Giải thích cấu tạo của mô hình hỗn hợp Gaussian và vai trò của từng tham số."
  - "So sánh phân cụm cứng với trách nhiệm thành phần dạng xác suất."
  - "Tính trách nhiệm của từng thành phần cho một quan sát cụ thể."
  - "Nêu được giả định và giới hạn của mô hình hỗn hợp Gaussian."
prerequisites:
  - "Ôn tập: Giảm chiều bằng PCA"
assessment: true
---

# Hỗn hợp Gaussian và trách nhiệm thành phần
> [!SUMMARY] Tóm tắt nhanh
> Mô hình hỗn hợp Gaussian mô tả dữ liệu bằng tổng có trọng số của nhiều phân phối Gaussian. Trách nhiệm thành phần cho biết mỗi thành phần giải thích một quan sát đến mức nào, làm nền tảng cho thuật toán EM ở bài tiếp theo.

## 1. Tổng quan
Một đám mây dữ liệu có thể gồm nhiều nhóm chồng lấn, nên một Gaussian đơn thường không mô tả tốt toàn bộ hình dạng. Mô hình hỗn hợp Gaussian (Gaussian mixture model, GMM) giả định mỗi quan sát được sinh từ một trong nhiều thành phần Gaussian, nhưng nhãn thành phần không được quan sát. Vì vậy, thay vì gán mỗi điểm chắc chắn vào một nhóm, ta có thể tính xác suất điểm thuộc từng thành phần. Bài này giới thiệu cấu trúc xác suất đó trước khi học cách ước lượng tham số bằng EM.

## 2. Mục tiêu học tập
- [ ] Giải thích cấu tạo của mô hình hỗn hợp Gaussian và vai trò của từng tham số.
- [ ] So sánh phân cụm cứng với trách nhiệm thành phần dạng xác suất.
- [ ] Tính trách nhiệm của từng thành phần cho một quan sát cụ thể.
- [ ] Nêu được giả định và giới hạn của mô hình hỗn hợp Gaussian.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Ôn tập: Giảm chiều bằng PCA](../03-giam-chieu-pca/05-on-tap-giam-chieu-bang-pca.md). Hãy nhớ Gaussian nhiều chiều được xác định bởi véc-tơ trung bình và ma trận hiệp phương sai; hiệp phương sai mô tả độ phân tán và hướng kéo dài của dữ liệu. Cũng cần nhớ quy tắc Bayes: xác suất hậu nghiệm tỉ lệ với xác suất dữ liệu dưới giả thuyết nhân với xác suất tiên nghiệm của giả thuyết.

## 4. Thử đoán trước
1. Nếu một điểm nằm giữa hai cụm, có nhất thiết phải gán nó hoàn toàn cho một cụm không?
2. Thành phần có trọng số lớn hơn luôn có trách nhiệm cao hơn cho mọi điểm không?
3. Vì sao tổng các trách nhiệm của một điểm phải bằng một?

## 5. Kiến thức cốt lõi

### 5.1. Một Gaussian cho một kiểu hình dạng
Gaussian nhiều chiều có mật độ $\mathcal{N}(x\mid\mu_k,\Sigma_k)$, trong đó $x\in\mathbb{R}^D$ là quan sát, $\mu_k$ là tâm và $\Sigma_k$ là ma trận hiệp phương sai của thành phần $k$. Nếu hiệp phương sai gần đẳng hướng, đường đồng mật độ gần hình cầu; hiệp phương sai tổng quát cho phép hình elip với các hướng và độ rộng khác nhau.

Một Gaussian đơn buộc toàn bộ dữ liệu có một tâm và một cấu trúc phân tán. Khi dữ liệu có nhiều vùng tập trung, giả định đó có thể làm mật độ thấp ở nơi dữ liệu thực sự dày và cao ở vùng không phù hợp.

### 5.2. Trộn nhiều thành phần
GMM dùng $K$ Gaussian. Trọng số trộn $\pi_k$ thỏa $\pi_k\geq 0$ và $\sum_{k=1}^K\pi_k=1$. Mật độ của quan sát là

$$p(x)=\sum_{k=1}^K\pi_k\,\mathcal{N}(x\mid\mu_k,\Sigma_k).$$

Có thể hiểu quá trình sinh dữ liệu theo hai bước: trước hết lấy nhãn ẩn $z$ theo phân phối phân loại có xác suất $\pi_k$, sau đó lấy $x$ từ Gaussian của thành phần được chọn. Nhãn $z$ là biến ẩn vì ta chỉ thấy $x$.

```mermaid
flowchart LR
A["Chọn thành phần z"] --> B["Lấy mẫu Gaussian k"]
B --> C["Quan sát x"]
C --> D["Tính trách nhiệm từng k"]
```

### 5.3. Trách nhiệm là xác suất hậu nghiệm
**Responsibility** (trách nhiệm thành phần) của thành phần $k$ đối với điểm $x_n$ là

$$r_{nk}=p(z_n=k\mid x_n)=\frac{\pi_k\mathcal{N}(x_n\mid\mu_k,\Sigma_k)}{\sum_{j=1}^K\pi_j\mathcal{N}(x_n\mid\mu_j,\Sigma_j)}.$$

Tử số kết hợp mức độ phù hợp của điểm với Gaussian thành phần và độ phổ biến tiên nghiệm của thành phần. Mẫu số chuẩn hóa các giá trị để $\sum_k r_{nk}=1$. Vì thế trách nhiệm là gán mềm: mỗi điểm nhận một phân phối xác suất trên các thành phần.

### 5.4. Gán mềm và gán cứng
| Cách gán | Kết quả cho một điểm | Khi hữu ích |
|---|---|---|
| Gán cứng | Một nhãn duy nhất, thường là thành phần có trách nhiệm lớn nhất | Cần quyết định phân nhóm nhanh |
| Gán mềm | Một xác suất cho mỗi thành phần | Cụm chồng lấn hoặc cần giữ độ bất định |

Gán cứng có thể lấy $\arg\max_k r_{nk}$, nhưng nó bỏ thông tin về mức độ phân vân. Trách nhiệm không phải nhãn thật; nó là xác suất hậu nghiệm theo các tham số hiện tại của mô hình.

## 6. Giải thích chi tiết

GMM vừa là mô hình mật độ vừa có thể dùng để phân cụm. Khi biết tham số, ta tính mật độ tổng bằng cách cộng đóng góp của từng thành phần. Nếu muốn diễn giải nhóm, ta nhìn vào trách nhiệm. Thành phần có trung bình gần điểm thường có mật độ cao hơn tại điểm đó, nhưng hiệp phương sai cũng quan trọng: Gaussian rộng có thể gán xác suất đáng kể cho điểm xa tâm hơn Gaussian hẹp.

Trọng số $\pi_k$ là xác suất chọn thành phần trước khi thấy dữ liệu. Nó không phải xác suất hậu nghiệm sau khi đã quan sát một điểm. Trách nhiệm kết hợp cả trọng số và độ phù hợp theo mật độ. Do mật độ có đơn vị phụ thuộc số chiều và thang đo, so sánh riêng giá trị mật độ không nên bị diễn giải như một xác suất rời rạc; sau khi chuẩn hóa qua các thành phần, trách nhiệm mới là xác suất thành phần.

> [!TIP] Tính ổn định
> Trong số chiều cao, mật độ Gaussian có thể rất nhỏ. Khi cài đặt, nên tính log mật độ và dùng phép log-sum-exp để chuẩn hóa, tránh tràn hoặc hụt số.

> [!WARNING] Giả định mô hình
> GMM giả định mỗi thành phần có dạng Gaussian. Một cụm cong, nhiều nhánh hoặc có đuôi rất nặng có thể không được một Gaussian đơn biểu diễn tốt; thêm thành phần cũng có thể dẫn đến mô hình phức tạp hoặc thành phần suy biến.

Số thành phần $K$ thường được chọn trước khi tối ưu trong bài toán cơ bản. Chọn $K$ quá nhỏ có thể gộp các vùng khác nhau; chọn quá lớn có thể tách một cụm thành nhiều thành phần. Việc chọn và kiểm tra mô hình sẽ được bàn ở bài riêng. Phần tiếp theo sẽ cập nhật trọng số, trung bình và hiệp phương sai dựa trên trách nhiệm.

PCA tìm một không gian con tuyến tính có phương sai lớn, còn GMM mô tả phân phối bằng nhiều thành phần xác suất. Hai công cụ có thể bổ trợ: giảm chiều trước có thể giúp biểu diễn dữ liệu, nhưng PCA không tự cung cấp nhãn cụm hay xác suất thành phần.

## 7. Ví dụ minh họa
Giả sử một hệ thống mô tả hai kiểu trạng thái thiết bị bằng một đặc trưng đo đã chuẩn hóa. Tại điểm $x$, đóng góp có trọng số của hai Gaussian lần lượt là $0.18$ và $0.12$ (các số này là ví dụ tính tay, không phải số liệu thực nghiệm).

1. Cộng hai đóng góp để được mật độ hỗn hợp tại điểm: $0.18+0.12=0.30$.
2. Trách nhiệm thành phần thứ nhất là $0.18/0.30=0.60$.
3. Trách nhiệm thành phần thứ hai là $0.12/0.30=0.40$.
4. Tổng là $1$. Gán mềm giữ cả hai khả năng; nếu buộc gán cứng thì điểm vào thành phần thứ nhất vì trách nhiệm lớn hơn.

Lý do không thể kết luận chỉ từ trọng số trộn là điểm có thể nằm sát một trung bình nhưng xa trung bình kia. Ta cần đánh giá mật độ Gaussian tại chính $x$, rồi nhân với trọng số trước khi chuẩn hóa.

## 8. Thực hành
Một GMM có hai thành phần. Với một điểm, đóng góp có trọng số của thành phần A là $0.21$, của thành phần B là $0.09$. Hãy tính mật độ hỗn hợp, hai trách nhiệm và nhãn cứng nếu cần chọn thành phần có trách nhiệm cao nhất.

- [ ] Cộng hai đóng góp để tìm mật độ hỗn hợp.
- [ ] Chia từng đóng góp cho tổng.
- [ ] Kiểm tra hai trách nhiệm cộng thành một.
- [ ] Nêu nhãn cứng và thông tin mà nhãn đó làm mất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mật độ hỗn hợp là $0.21+0.09=0.30$. Trách nhiệm A là $0.21/0.30=0.70$, trách nhiệm B là $0.09/0.30=0.30$. Chúng cộng thành một. Gán cứng chọn A, nhưng cách đó làm mất mức độ B vẫn có thể giải thích điểm với xác suất hậu nghiệm $0.30$.

</details>

## 9. Những lỗi thường gặp
- **Nhầm trọng số trộn với trách nhiệm** — trọng số là xác suất thành phần trước khi thấy điểm; trách nhiệm là hậu nghiệm sau khi thấy điểm.
- **Nhầm mật độ với xác suất điểm** — mật độ là giá trị hàm liên tục; xác suất trên một khoảng mới thu được bằng tích phân.
- **Nhầm gán mềm với nhãn thật** — trách nhiệm phụ thuộc tham số GMM hiện tại, không xác nhận nhóm khách quan.
- **Nhầm thành phần với cụm luôn có hình cầu** — hiệp phương sai đầy đủ cho phép các hướng và độ rộng khác nhau.

## 10. Giải thích bằng lời của bạn
1. Vì sao một GMM có thể mô tả dữ liệu nhiều đỉnh tốt hơn một Gaussian?
2. Trọng số trộn và trách nhiệm khác nhau ở thời điểm nào?
3. Vì sao trách nhiệm của các thành phần cho một điểm phải cộng thành một?
4. Trong tình huống nào bạn sẽ giữ gán mềm thay vì chuyển ngay sang nhãn cứng?

## 11. Câu hỏi ôn tập

### Câu 1
Trong GMM, mật độ của một quan sát được tính như thế nào?

A. Lấy tổng mật độ từng Gaussian nhân với trọng số tương ứng  
B. Chỉ lấy Gaussian có trung bình gần quan sát nhất  
C. Lấy tích các mật độ thành phần rồi chuẩn hóa  
D. Cộng các trung bình thành phần rồi đánh giá một Gaussian duy nhất  

**Đáp án:** A. **Giải thích:** Mật độ hỗn hợp là tổng có trọng số của mật độ thành phần; các lựa chọn khác thay đổi phép kết hợp hoặc bỏ qua thành phần.

### Câu 2
Trọng số trộn $\pi_k$ biểu diễn điều gì?

A. Xác suất hậu nghiệm thành phần sau khi đã thấy từng điểm  
B. Xác suất tiên nghiệm chọn thành phần trước khi quan sát dữ liệu  
C. Độ lệch chuẩn của thành phần Gaussian thứ $k$  
D. Số điểm được gán cứng vào thành phần đó  

**Đáp án:** B. **Giải thích:** $\pi_k$ mô tả xác suất chọn thành phần trong bước sinh; hậu nghiệm theo điểm là trách nhiệm.

### Câu 3
Một điểm có trách nhiệm lần lượt $0.25$ và $0.75$ trong GMM hai thành phần. Nếu dùng gán cứng theo trách nhiệm lớn nhất, điểm được gán vào đâu?

A. Thành phần thứ nhất, vì mọi trách nhiệm đều được làm tròn lên  
B. Cả hai thành phần với trọng số bằng nhau  
C. Thành phần thứ hai, vì có trách nhiệm cao hơn  
D. Không thành phần nào vì trách nhiệm không bằng một  

**Đáp án:** C. **Giải thích:** Gán cứng chọn chỉ số có trách nhiệm lớn nhất; hai trách nhiệm đã cộng thành một.

### Câu 4
Điều nào đúng về trách nhiệm thành phần? (chọn nhiều)

A. Là xác suất hậu nghiệm thành phần khi đã biết quan sát  
B. Luôn bằng trọng số trộn của thành phần  
C. Các trách nhiệm của một điểm cộng lại bằng một  
D. Không phụ thuộc vào trung bình và hiệp phương sai  

**Đáp án:** A, C. **Giải thích:** Trách nhiệm được tính bằng Bayes nên phụ thuộc mật độ thành phần và trọng số; chuẩn hóa khiến tổng bằng một.

### Câu 5
Đúng hay sai: Một Gaussian có hiệp phương sai tổng quát có thể mô tả đường đồng mật độ dạng elip.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các trị riêng và véc-tơ riêng của hiệp phương sai quyết định độ dài trục và hướng của elip.

### Câu 6
Vì sao GMM dùng biến thành phần ẩn khi mô tả dữ liệu?

A. Vì nhãn thành phần được sinh nhưng thường không quan sát trực tiếp  
B. Vì véc-tơ trung bình không thể lưu trong bộ nhớ  
C. Vì mọi thành phần phải có cùng hiệp phương sai  
D. Vì mật độ hỗn hợp không thể tính từ các Gaussian  

**Đáp án:** A. **Giải thích:** Ta quan sát $x$ nhưng không biết thành phần nào đã sinh ra nó; do đó nhãn được xem là biến ẩn.

### Câu 7
Một GMM có đóng góp có trọng số cho điểm lần lượt là $0.16$ và $0.24$. Mật độ hỗn hợp và trách nhiệm của thành phần thứ hai là bao nhiêu?

**Đáp án:** Mật độ hỗn hợp là $0.40$ và trách nhiệm thành phần thứ hai là $0.60$. **Giải thích:** Tổng đóng góp tạo mật độ hỗn hợp, còn trách nhiệm thứ hai bằng đóng góp thứ hai chia cho tổng.

### Câu 8
Nêu một hạn chế của việc gán cứng điểm vào thành phần có trách nhiệm lớn nhất.

**Đáp án:** Gán cứng loại bỏ thông tin về các thành phần khác vẫn có thể giải thích điểm. Khi các thành phần chồng lấn, trách nhiệm mềm thể hiện độ bất định rõ hơn.

## 12. Tóm tắt kiến thức
- GMM biểu diễn mật độ bằng tổng có trọng số của nhiều Gaussian.
- Trọng số trộn, trung bình và hiệp phương sai lần lượt mô tả tần suất tiên nghiệm, tâm và hình dạng phân tán thành phần.
- Trách nhiệm là xác suất hậu nghiệm thành phần khi đã quan sát điểm; các trách nhiệm của điểm cộng thành một.
- Gán mềm giữ bất định; gán cứng chọn thành phần có trách nhiệm lớn nhất và làm mất phần thông tin còn lại.
- GMM hữu ích khi dữ liệu có nhiều vùng tập trung, nhưng phụ thuộc giả định Gaussian và lựa chọn số thành phần.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Toán cho học máy II: bốn bài toán trung tâm.
- Mixture Models and the EM Algorithm.

## 14. Bài học tiếp theo
[Cập nhật tham số hợp lý cực đại và thuật toán EM](./02-cap-nhat-tham-so-hop-ly-cuc-dai-va-thuat-toan-em.md) sẽ chỉ cách dùng trách nhiệm để cập nhật các tham số của GMM.
