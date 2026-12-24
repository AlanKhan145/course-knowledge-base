---
id: "toan-hoc-may-2--17"
title: "Cập nhật tham số hợp lý cực đại và thuật toán EM"
description: "Tính trách nhiệm và cập nhật trung bình, hiệp phương sai, trọng số của GMM bằng thuật toán EM."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "gmm", "em", "maximum-likelihood"]
objectives:
  - "Giải thích vì sao hợp lý cực đại của GMM không có nghiệm đóng đơn giản."
  - "Tính trách nhiệm và tổng trách nhiệm của từng thành phần."
  - "Vận dụng các công thức cập nhật tham số trong bước M."
  - "Mô tả hai bước E và M cùng giới hạn của EM."
prerequisites:
  - "Hỗn hợp Gaussian và trách nhiệm thành phần"
assessment: true
---

# Cập nhật tham số hợp lý cực đại và thuật toán EM

> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách trách nhiệm biến thành các cập nhật có trọng số cho tham số GMM. Lặp hai bước E và M giúp tăng hợp lý dữ liệu mà không cần biết trước nhãn thành phần của từng điểm.

## 1. Tổng quan

Ước lượng mật độ cần một phân phối gọn để mô tả dữ liệu, thay vì lưu từng điểm quan sát. Một Gaussian đơn có thể không đủ khi dữ liệu có nhiều vùng tập trung; GMM khắc phục bằng cách trộn nhiều Gaussian. Tuy nhiên, trong hàm hợp lý của GMM, logarit nằm ngoài tổng các thành phần nên không thể tách thành các bài toán Gaussian độc lập để lấy nghiệm đóng. Bài này xây dựng cách cập nhật lặp, làm cầu nối giữa trách nhiệm thành phần và thuật toán EM.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao hợp lý cực đại của GMM không có nghiệm đóng đơn giản.
- [ ] Tính trách nhiệm và tổng trách nhiệm của từng thành phần.
- [ ] Vận dụng các công thức cập nhật tham số trong bước M.
- [ ] Mô tả hai bước E và M cùng giới hạn của EM.

## 3. Kiến thức cần chuẩn bị

Nên đọc [Hỗn hợp Gaussian và trách nhiệm thành phần](./01-hon-hop-gaussian-va-trach-nhiem-thanh-phan.md). Nhớ rằng trọng số trộn không âm và tổng bằng một; trách nhiệm $r_{nk}$ là xác suất mềm cho biết thành phần $k$ giải thích điểm $x_n$ đến mức nào. Dữ liệu $X=\{x_1,\ldots,x_N\}$ được giả định lấy độc lập cùng phân phối.

## 4. Thử đoán trước

1. Vì sao $\log(a+b)$ không thể thay bằng $\log a+\log b$?
2. Nếu trách nhiệm của một điểm với thành phần tăng, trung bình thành phần đó sẽ bị kéo theo hướng nào?
3. Sau một vòng cập nhật EM, hợp lý dữ liệu có thể giảm không?

## 5. Kiến thức cốt lõi

### 5.1. Hàm hợp lý của GMM

Với $K$ thành phần, mật độ một điểm là $p(x_n\mid\theta)=\sum_{k=1}^K\pi_k\mathcal N(x_n\mid\mu_k,\Sigma_k)$, trong đó $\theta$ gồm các trung bình, ma trận hiệp phương sai và trọng số. Vì các điểm độc lập, hợp lý toàn bộ dữ liệu là tích $p(X\mid\theta)=\prod_n p(x_n\mid\theta)$, còn log-hợp lý là

$$L(\theta)=\sum_{n=1}^N\log\left(\sum_{k=1}^K\pi_k\mathcal N(x_n\mid\mu_k,\Sigma_k)\right).$$

Với một Gaussian duy nhất, log mật độ có dạng bậc hai theo sai lệch khỏi trung bình và cho phép suy ra nghiệm cực đại trực tiếp. Với hỗn hợp, tổng bên trong log khiến đạo hàm của mỗi tham số phụ thuộc vào tất cả thành phần. Ta cần cập nhật lặp.

### 5.2. Trách nhiệm và tổng trách nhiệm

**Responsibility** (trách nhiệm) được tính bằng Bayes:

$$r_{nk}=\frac{\pi_k\mathcal N(x_n\mid\mu_k,\Sigma_k)}{\sum_j\pi_j\mathcal N(x_n\mid\mu_j,\Sigma_j)}.$$

Mỗi $r_{nk}\geq0$ và $\sum_k r_{nk}=1$. Véc-tơ trách nhiệm của một điểm là phân phối xác suất trên các thành phần, tức gán mềm chứ không ép chọn một nhãn. Tổng $N_k=\sum_n r_{nk}$ là khối lượng trách nhiệm mà thành phần $k$ nhận từ dữ liệu; nhìn theo cột trách nhiệm sẽ biết thành phần đang giải thích bao nhiêu điểm.

### 5.3. Các cập nhật có trọng số

Giữ trách nhiệm cố định, bước tối đa hóa cập nhật:

$$\mu_k^{new}=\frac{\sum_n r_{nk}x_n}{N_k},\qquad
\Sigma_k^{new}=\frac{\sum_n r_{nk}(x_n-\mu_k^{new})(x_n-\mu_k^{new})^\top}{N_k},\qquad
\pi_k^{new}=\frac{N_k}{N}.$$

Trung bình là trung bình có trọng số. Hiệp phương sai đo độ phân tán quanh trung bình mới, cũng được cân theo trách nhiệm. Trọng số trộn là tỷ lệ trách nhiệm tổng trên tổng số điểm, nên các trọng số mới vẫn cộng thành một.

### 5.4. Một vòng EM

**Expectation-maximization (EM)** (kỳ vọng-tối đa hóa) luân phiên ước lượng trách nhiệm rồi tối đa hóa tham số dựa trên trách nhiệm đó. E-step tính $r_{nk}$ từ tham số hiện tại. M-step dùng các công thức trên để tạo tham số mới. Vòng lặp thường dừng khi log-hợp lý cải thiện rất ít hoặc đạt giới hạn vòng lặp đã đặt.

```mermaid
flowchart LR
A["Khởi tạo tham số GMM"] --> B["E: tính trách nhiệm"]
B --> C["M: cập nhật tham số"]
C --> D["Đánh giá log-hợp lý"]
D --> E["Dừng hoặc lặp lại"]
E --> B
```

| Bước | Đầu vào được giữ cố định | Kết quả |
|---|---|---|
| E | Tham số GMM hiện tại | Trách nhiệm của từng điểm |
| M | Trách nhiệm hiện tại | Trung bình, hiệp phương sai, trọng số mới |

## 6. Giải thích chi tiết

Khi lấy đạo hàm log-hợp lý theo một tham số, quy tắc dây chuyền tạo ra tỷ số gồm mật độ thành phần đó chia cho mật độ hỗn hợp. Tỷ số này chính là trách nhiệm. Vì thế, các điểm có trách nhiệm cao ảnh hưởng mạnh hơn đến cập nhật của thành phần tương ứng. Có thể xem $r_{nk}/N_k$ là một phân phối xác suất rời rạc trên các điểm, và trung bình mới là kỳ vọng của $X$ dưới phân phối đó.

EM không giải đồng thời mọi phương trình đạo hàm bằng một công thức đóng. Nó thay việc gán thành phần chưa biết bằng phân phối trách nhiệm mềm, rồi tối ưu tham số có điều kiện theo trách nhiệm. Mỗi bước M không chỉ cập nhật trung bình; hiệp phương sai và trọng số cũng phải được cập nhật để mô hình nhất quán.

> [!TIP] Đọc trách nhiệm
> Xét từng hàng để xem một điểm được chia xác suất ra sao; xét từng cột để xem một thành phần nhận tổng khối lượng bao nhiêu.

> [!WARNING] Cực trị cục bộ
> EM thường không làm giảm log-hợp lý qua các vòng cập nhật chuẩn, nhưng không bảo đảm tìm cực đại toàn cục. Kết quả có thể phụ thuộc khởi tạo; các hiệp phương sai suy biến cũng cần được xử lý trong triển khai thực tế.

Nếu $N_k$ bằng không hoặc gần không, công thức chia cho $N_k$ không ổn định. Khi đó cần chính sách triển khai như khởi tạo lại thành phần yếu hoặc đặt sàn cho hiệp phương sai. Những biện pháp ấy là lựa chọn số học bổ sung, không làm thay đổi ý nghĩa công thức lý tưởng. Bài toán cũng có thể có nhiều cực đại địa phương, vì vậy chạy từ vài khởi tạo rồi so sánh hợp lý là thực hành thường dùng.

## 7. Ví dụ minh họa

Giả sử có ba điểm một chiều $x_1=0$, $x_2=2$, $x_3=5$ và hai thành phần đang có trách nhiệm lần lượt là $(0.9,0.1)$, $(0.5,0.5)$, $(0.1,0.9)$. Đây là trách nhiệm đã chuẩn hóa theo hàng.

Tính tay, tổng trách nhiệm thành phần 1 là $N_1=0.9+0.5+0.1=1.5$; thành phần 2 cũng có $N_2=1.5$. Trung bình mới thành phần 1 là $(0.9\cdot0+0.5\cdot2+0.1\cdot5)/1.5=1/1.5\approx0.67$. Thành phần 2 có trung bình $(0.1\cdot0+0.5\cdot2+0.9\cdot5)/1.5=5.5/1.5\approx3.67$. Hai trung bình nằm gần vùng dữ liệu mà mỗi thành phần chịu trách nhiệm hơn.

Trọng số mới mỗi thành phần bằng $1.5/3=0.5$. Để cập nhật phương sai, lấy tổng có trọng số của bình phương khoảng cách tới trung bình mới rồi chia cho $1.5$. Sau M-step, E-step sẽ dùng các Gaussian mới và trọng số mới để tính lại trách nhiệm; các số trách nhiệm cũ không được giữ mãi.

## 8. Thực hành

Cho dữ liệu một chiều $0, 2, 4$ và trách nhiệm của thành phần A lần lượt là $1, 0.5, 0$. Tính $N_A$, trung bình mới của A, rồi cho biết trọng số mới nếu có đúng ba điểm.

- [ ] Cộng trách nhiệm để tính $N_A$.
- [ ] Tính tổng có trọng số của các điểm.
- [ ] Chia tổng đó cho $N_A$ và tính $N_A/3$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$N_A=1.5$. Trung bình mới là $(1\cdot0+0.5\cdot2+0\cdot4)/1.5=2/1.5\approx1.33$. Trọng số mới là $1.5/3=0.5$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trách nhiệm với trọng số trộn** — $r_{nk}$ phụ thuộc cả điểm $x_n$; $\pi_k$ là tỷ lệ tiên nghiệm chung của thành phần.
- **Nhầm tổng trách nhiệm với số điểm nguyên** — $N_k$ có thể là số thực vì mỗi điểm được chia mềm.
- **Nhầm log của tổng với tổng log** — log-hợp-lý GMM giữ tổng thành phần bên trong log.
- **Nhầm hội tụ với tối ưu toàn cục** — dừng lặp chỉ cho biết tiêu chí dừng đạt, không chứng minh nghiệm tốt nhất toàn cục.

## 10. Giải thích bằng lời của bạn

1. Vì sao một Gaussian đơn không phù hợp với mọi cấu trúc mật độ?
2. Trách nhiệm $r_{nk}$ mang ý nghĩa gì đối với một điểm?
3. Vì sao trung bình GMM được cập nhật bằng trung bình có trọng số?
4. Hãy mô tả bằng lời một vòng E-step và M-step.

## 11. Câu hỏi ôn tập

### Câu 1

Trong hàm log-hợp-lý GMM, điều gì cản trở việc lấy nghiệm đóng đơn giản?

A. Logarit nằm ngoài tổng mật độ thành phần.  
B. Dữ liệu được giả định độc lập.  
C. Mỗi trọng số phải không âm.  
D. Gaussian có ma trận hiệp phương sai.  

**Đáp án:** A. **Giải thích:** Tổng nằm bên trong log làm các tham số thành phần phụ thuộc nhau; các điều kiện còn lại không tự gây trở ngại này.

### Câu 2

Với một điểm dữ liệu, tổng trách nhiệm qua tất cả thành phần bằng bao nhiêu?

A. Tổng số điểm $N$.  
B. Một.  
C. Trọng số lớn nhất.  
D. Số thành phần $K$.  

**Đáp án:** B. **Giải thích:** Trách nhiệm là phân phối xác suất chuẩn hóa trên các thành phần cho từng điểm.

### Câu 3

Khi trách nhiệm $r_{nk}$ lớn hơn, điểm $x_n$ tác động thế nào đến trung bình mới $\mu_k$?

A. Tác động yếu hơn vì mẫu số tăng.  
B. Không tác động nếu trọng số cố định.  
C. Tác động mạnh hơn như một điểm có trọng số lớn.  
D. Buộc trung bình chuyển về gốc tọa độ.  

**Đáp án:** C. **Giải thích:** Trung bình mới là tổng có trọng số trách nhiệm chia tổng trách nhiệm.

### Câu 4

Công thức cập nhật trọng số trộn là gì?

A. $\pi_k=N/N_k$.  
B. $\pi_k=1/K$ trong mọi vòng.  
C. $\pi_k=\sum_n r_{nk}^2$.  
D. $\pi_k=N_k/N$.  

**Đáp án:** D. **Giải thích:** Tỷ lệ tổng trách nhiệm trên tổng số điểm vừa chuẩn hóa trọng số, vừa bảo toàn tổng bằng một.

### Câu 5

Trong một vòng EM, hãy chọn các phát biểu đúng (chọn nhiều).

A. E-step tính trách nhiệm từ tham số hiện tại.  
B. M-step cập nhật tham số dựa trên trách nhiệm.  
C. E-step gán nhãn cứng bắt buộc cho từng điểm.  
D. Mỗi vòng đảm bảo cực đại toàn cục.  

**Đáp án:** A, B. **Giải thích:** EM dùng phân phối trách nhiệm mềm trong E-step và tối đa hóa tham số ở M-step; hội tụ không bảo đảm cực đại toàn cục.

### Câu 6

Đúng hay sai: $N_k=\sum_n r_{nk}$ có thể không nguyên vì trách nhiệm là gán mềm.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi điểm đóng góp một lượng từ 0 đến 1 nên tổng có thể là số thực.

### Câu 7

Vì sao cập nhật hiệp phương sai dùng trung bình mới và trách nhiệm?

**Đáp án:** Hiệp phương sai mô tả độ phân tán quanh trung bình mới của thành phần. Trách nhiệm làm cho các điểm được thành phần giải thích tốt đóng góp nhiều hơn vào độ phân tán đó.

## 12. Tóm tắt kiến thức

- Log-hợp-lý GMM có logarit của tổng thành phần nên tham số phụ thuộc nhau.
- Trách nhiệm chuẩn hóa mức phù hợp của từng thành phần với từng điểm.
- Trung bình, hiệp phương sai và trọng số đều được cập nhật theo tổng trách nhiệm.
- EM lặp E-step và M-step để tăng hợp lý, nhưng có thể dừng ở cực đại địa phương.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
- Maximum likelihood estimation
- Gaussian mixture models
- Expectation-maximization algorithm

## 14. Bài học tiếp theo

Đọc [EM dưới góc nhìn biến ẩn và ước lượng mật độ](./03-em-duoi-goc-nhin-bien-an-va-uoc-luong-mat-do.md) để hiểu vì sao E-step và M-step có cơ sở từ biến ẩn và cách EM liên hệ với ước lượng mật độ.
