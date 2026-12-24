---
id: "toan-hoc-may-2--18"
title: "EM dưới góc nhìn biến ẩn và ước lượng mật độ"
description: "Giải thích GMM như mô hình sinh có biến ẩn, vận dụng EM để ước lượng mật độ và nhận diện giới hạn của cách làm này."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "gmm", "em", "density-estimation"]
objectives:
  - "Giải thích biến chỉ báo ẩn và trách nhiệm thành phần trong GMM."
  - "Vận dụng công thức cập nhật trung bình, hiệp phương sai và trọng số hỗn hợp."
  - "Mô tả các bước E-step và M-step cùng tính chất tăng hợp lý."
  - "Phân biệt phân cụm mềm với việc gán mỗi điểm vào một thành phần duy nhất."
prerequisites:
  - "Cập nhật tham số hợp lý cực đại và thuật toán EM"
assessment: true
---

# EM dưới góc nhìn biến ẩn và ước lượng mật độ

> [!SUMMARY] Tóm tắt nhanh
> GMM mô tả dữ liệu bằng nhiều Gaussian, trong đó thành phần sinh ra mỗi điểm là biến ẩn. EM luân phiên ước lượng xác suất thành phần và cập nhật tham số để cải thiện hợp lý dữ liệu.

## 1. Tổng quan

Ở bài [Cập nhật tham số hợp lý cực đại và thuật toán EM](./02-cap-nhat-tham-so-hop-ly-cuc-dai-va-thuat-toan-em.md), ta đã gặp các công thức cập nhật của GMM. Bài này giải thích vì sao chúng có dạng trung bình có trọng số và vì sao phải lặp. Ta sẽ xem nhãn thành phần là biến ẩn, còn trách nhiệm là xác suất hậu nghiệm của nhãn đó. Góc nhìn này nối cách ước lượng mật độ với thuật toán EM tổng quát cho mô hình có biến ẩn.

## 2. Mục tiêu học tập

- [ ] Giải thích biến chỉ báo ẩn và trách nhiệm thành phần trong GMM.
- [ ] Vận dụng công thức cập nhật trung bình, hiệp phương sai và trọng số hỗn hợp.
- [ ] Mô tả các bước E-step và M-step cùng tính chất tăng hợp lý.
- [ ] Phân biệt phân cụm mềm với việc gán mỗi điểm vào một thành phần duy nhất.

## 3. Kiến thức cần chuẩn bị

Cần nhớ GMM có $K$ thành phần, mỗi thành phần có trung bình $\mu_k$, hiệp phương sai $\Sigma_k$ và trọng số $\pi_k$, với $\sum_k \pi_k=1$. Mật độ của một điểm là $p(x)=\sum_k \pi_k\mathcal{N}(x\mid\mu_k,\Sigma_k)$. Trách nhiệm $r_{nk}$ biểu thị xác suất hậu nghiệm rằng thành phần $k$ sinh điểm $x_n$.

## 4. Thử đoán trước

1. Nếu một điểm nằm giữa hai Gaussian chồng lấn, có nhất thiết phải gán nó hoàn toàn cho một Gaussian không?
2. Vì sao cập nhật trung bình và hiệp phương sai dùng cùng các trách nhiệm?
3. Khi EM lặp, đại lượng nào được đảm bảo không giảm trong điều kiện chuẩn?

## 5. Kiến thức cốt lõi

### 5.1. Thành phần sinh dữ liệu là biến ẩn

Ta có thể nghĩ quá trình sinh một quan sát gồm hai bước: trước hết chọn một thành phần $z$, rồi lấy $x$ từ Gaussian của thành phần đó. Biến chọn thành phần là rời rạc, không quan sát được. Dùng biến chỉ báo $z_k\in\{0,1\}$, trong đó đúng một chỉ báo bằng 1 và các chỉ báo còn lại bằng 0. Khi $z_k=1$, điểm được sinh bởi Gaussian thứ $k$.

Khác với biến ẩn liên tục trong PCA xác suất, biến ẩn của GMM chọn một trong hữu hạn thành phần. Cách nhìn xác suất này giải thích trách nhiệm như xác suất hậu nghiệm, làm rõ các cập nhật vốn có vẻ là quy tắc kinh nghiệm, và cho phép suy ra EM một cách có nguyên tắc.

### 5.2. Trách nhiệm và cập nhật trung bình

Với tham số hiện tại, trách nhiệm là

$$r_{nk}=\frac{\pi_k\mathcal{N}(x_n\mid\mu_k,\Sigma_k)}{\sum_{j=1}^K\pi_j\mathcal{N}(x_n\mid\mu_j,\Sigma_j)}.$$

Mỗi hàng trách nhiệm cộng thành 1. Tổng trách nhiệm của thành phần $k$ là $N_k=\sum_{n=1}^N r_{nk}$. Trung bình cập nhật là $\mu_k^{new}=\frac{1}{N_k}\sum_n r_{nk}x_n$. Điểm có trách nhiệm cao ảnh hưởng mạnh hơn đến trung bình.

### 5.3. Hiệp phương sai và trọng số hỗn hợp

Hiệp phương sai mới là

$$\Sigma_k^{new}=\frac{1}{N_k}\sum_{n=1}^N r_{nk}(x_n-\mu_k^{new})(x_n-\mu_k^{new})^\top.$$

Đây là hiệp phương sai có trọng số của dữ liệu đã định tâm quanh trung bình mới. Trong một chiều, nó trở thành phương sai có trọng số. Trọng số hỗn hợp cập nhật theo $\pi_k^{new}=N_k/N$. Vì $\sum_k N_k=N$, trọng số thể hiện phần trách nhiệm tổng cộng của thành phần trong toàn bộ dữ liệu.

| Đại lượng | Cập nhật | Ý nghĩa |
|---|---|---|
| $\mu_k$ | Trung bình có trọng số trách nhiệm | Vị trí đại diện |
| $\Sigma_k$ | Hiệp phương sai có trọng số quanh trung bình mới | Độ phân tán và hướng dữ liệu |
| $\pi_k$ | $N_k/N$ | Tỷ lệ trách nhiệm của thành phần |

### 5.4. Hai bước của EM

**Expectation-maximization (EM, kỳ vọng–cực đại)** luân phiên hai thao tác. E-step dùng tham số hiện tại để tính trách nhiệm. M-step giữ các trách nhiệm đó và cập nhật $\mu_k,\Sigma_k,\pi_k$. Sau đó E-step lại tính trách nhiệm theo tham số vừa cập nhật.

```mermaid
flowchart LR
A["Khởi tạo tham số"] --> B["E-step: tính trách nhiệm"]
B --> C["M-step: cập nhật tham số"]
C --> D["Kiểm tra hội tụ"]
D -->|"chưa hội tụ"| B
D -->|"đã hội tụ"| E["Mô hình GMM"]
```

Các cập nhật riêng lẻ không tạo ra nghiệm đóng một lần cho toàn bộ bài toán: trách nhiệm phụ thuộc vào tất cả $\pi_j,\mu_j,\Sigma_j$, còn các tham số mới lại phụ thuộc vào trách nhiệm. EM xử lý vòng phụ thuộc này bằng lặp.

## 6. Giải thích chi tiết

Trong M-step, khi đã biết trách nhiệm, mỗi điểm đóng góp vào thành phần theo mức độ tin cậy hiện tại. Cập nhật trung bình là kỳ vọng thực nghiệm có trọng số; cập nhật hiệp phương sai đo độ lệch khỏi trung bình mới. Trọng số hỗn hợp chuẩn hóa tổng trách nhiệm thành tỷ lệ trên $N$ điểm. Vì vậy ba cập nhật cùng sử dụng thông tin mềm từ E-step.

> [!TIP] Đọc trách nhiệm
> Hãy đọc $r_{nk}$ như “bao nhiêu phần của điểm $n$ được quy cho thành phần $k$”. Các phần này chia nhau tổng bằng 1; đó không phải nhãn cứng.

> [!WARNING] Cực đại cục bộ
> EM không đảm bảo tìm cực đại toàn cục. Kết quả phụ thuộc khởi tạo; hội tụ chỉ có nghĩa là tiêu chuẩn dừng đã đạt, không chứng minh mô hình là tốt nhất.

Trong điều kiện chuẩn, mỗi vòng EM không làm giảm log-hợp-lý của dữ liệu. Có thể theo dõi log-hợp-lý hoặc độ thay đổi tham số để dừng. Nếu theo dõi âm log-hợp-lý thì đường đi thường không tăng; giá trị thấp hơn nghĩa là hợp lý cao hơn. Một lần cập nhật đầy đủ trong ví dụ một chiều của tài liệu khóa học làm log-hợp-lý tăng từ $-28.3$ lên $-14.4$. Một ví dụ minh họa khác hội tụ sau năm vòng; đó là kết quả của ví dụ cụ thể, không phải số vòng cố định cho mọi dữ liệu.

Trách nhiệm cũng cho thấy sự mơ hồ tự nhiên của mô hình. Nếu hai cụm chồng lấn, điểm vùng giao có thể có trách nhiệm gần $0.5$ cho mỗi thành phần; không nên ép cách diễn giải thành một nhãn duy nhất nếu mục tiêu là mô hình hóa mật độ.

> [!NOTE] Hiệp phương sai hợp lệ
> Hiệp phương sai phải đối xứng nửa xác định dương. Trong dữ liệu hữu hạn hoặc khi thành phần nhận rất ít trách nhiệm, ước lượng có thể suy biến; thực tế thường cần khởi tạo và biện pháp ổn định phù hợp.

## 7. Ví dụ minh họa

Giả sử một thành phần một chiều có hai quan sát $0$ và $2$, với trách nhiệm lần lượt là $0.8$ và $0.2$. Tính tay, $N_k=0.8+0.2=1$. Trung bình mới là $(0.8\cdot0+0.2\cdot2)/1=0.4$. Phương sai mới dùng trung bình này: $[0.8(0-0.4)^2+0.2(2-0.4)^2]/1=0.32+0.512=0.832$. Nếu tổng số điểm là 2, trọng số mới của thành phần là $1/2=0.5$. Lý do: thành phần nhận tổng trách nhiệm bằng một điểm trên hai điểm dữ liệu.

Các số trên là ví dụ tính tay để minh họa công thức. Trong ví dụ phương sai của tài liệu khóa học, ba phương sai thay đổi lần lượt $1\to0.14$, $0.2\to0.44$, $3\to1.53$: hai thành phần co lại đáng kể, thành phần còn lại tăng nhẹ. Trọng số tương ứng đổi từ đều $1/3$ thành $0.29,0.29,0.42$, nên thành phần thứ ba nhận tỷ trọng lớn hơn. Sau cập nhật trung bình, phương sai và trọng số, mật độ dịch chuyển khối lượng về phía dữ liệu.

## 8. Thực hành

Giả sử một thành phần có hai điểm $1$ và $3$, trách nhiệm tương ứng $0.25$ và $0.75$, còn tổng dữ liệu có bốn điểm. Tính $N_k$, trung bình mới và trọng số mới. Sau đó nêu hai điều cần kiểm tra trước khi kết luận EM đã hội tụ.

- [ ] Tính tổng trách nhiệm.
- [ ] Tính trung bình có trọng số.
- [ ] Chia tổng trách nhiệm cho tổng số điểm.
- [ ] Nêu tiêu chuẩn hội tụ có thể theo dõi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$N_k=1$. Trung bình mới là $(0.25\cdot1+0.75\cdot3)/1=2.5$. Trọng số mới là $1/4=0.25$. Có thể theo dõi log-hợp-lý và độ thay đổi tham số; cần nhớ tiêu chuẩn dừng không chứng minh cực đại toàn cục.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trách nhiệm với nhãn cứng** — trách nhiệm là xác suất mềm; một điểm có thể chia khối lượng cho nhiều thành phần.
- **Nhầm $N_k$ với số điểm nguyên** — $N_k$ là tổng trách nhiệm, thường không nguyên.
- **Nhầm tăng log-hợp-lý với giảm âm log-hợp-lý** — hai cách theo dõi cùng chiều cải thiện nhưng dấu ngược nhau.
- **Nhầm hội tụ với tối ưu toàn cục** — EM có thể dừng tại nghiệm phụ thuộc khởi tạo.

## 10. Giải thích bằng lời của bạn

1. Biến ẩn trong GMM biểu thị điều gì?
2. Vì sao trách nhiệm được gọi là xác suất hậu nghiệm?
3. Mỗi tham số trong M-step tóm tắt khía cạnh nào của dữ liệu?
4. Vì sao hai Gaussian chồng lấn tạo ra phân cụm mềm?

## 11. Câu hỏi ôn tập

### Câu 1

Trong GMM, biến chỉ báo $z_k$ biểu thị điều gì?

A. Thành phần nào sinh ra quan sát  
B. Khoảng cách từ điểm đến trung bình  
C. Số vòng lặp đã chạy  
D. Giá trị log-hợp-lý của toàn bộ dữ liệu  

**Đáp án:** A. **Giải thích:** $z_k=1$ chỉ thành phần $k$ sinh điểm đó; các lựa chọn còn lại là đại lượng khác.

### Câu 2

Công thức nào cập nhật trọng số hỗn hợp của thành phần $k$?

A. $N/N_k$  
B. $N_k/N$  
C. $1/K$ trong mọi vòng lặp  
D. $\sum_n r_{nk}x_n$  

**Đáp án:** B. **Giải thích:** Trọng số là tỷ lệ trách nhiệm tổng cộng trên số điểm; nó không nhất thiết bằng nhau sau cập nhật.

### Câu 3

Điều gì được đảm bảo qua mỗi bước EM chuẩn khi tối ưu cùng mục tiêu hợp lý?

A. Mọi trách nhiệm đều thành 0 hoặc 1  
B. Số thành phần tự giảm  
C. Log-hợp-lý không giảm  
D. Mô hình đạt cực đại toàn cục  

**Đáp án:** C. **Giải thích:** EM cải thiện hoặc giữ nguyên log-hợp-lý; không đảm bảo nhãn cứng hay cực đại toàn cục.

### Câu 4

Mệnh đề nào đúng về cập nhật hiệp phương sai trong GMM (chọn nhiều)?

A. Mỗi điểm có trọng số bằng trách nhiệm của nó  
B. Nó được tính quanh trung bình mới của thành phần  
C. Nó luôn là ma trận đơn vị sau M-step  
D. Trong một chiều, nó tương ứng phương sai có trọng số  

**Đáp án:** A, B, D. **Giải thích:** Trách nhiệm cân trọng số độ lệch quanh trung bình mới; không có quy tắc nào buộc hiệp phương sai thành ma trận đơn vị.

### Câu 5

Đúng hay sai: Nếu một điểm có trách nhiệm gần $0.5$ cho hai thành phần, GMM vẫn có thể biểu diễn sự không chắc chắn về thành phần sinh điểm đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trách nhiệm là xác suất hậu nghiệm mềm, nên hai thành phần có thể cùng giải thích điểm ở vùng chồng lấn.

### Câu 6

Vì sao không thể tính một lần để có ngay toàn bộ nghiệm đóng cho các tham số GMM bằng các công thức cập nhật?

A. Vì GMM không có hàm mật độ  
B. Vì $N$ bắt buộc phải là số lẻ  
C. Vì các Gaussian không thể có trung bình  
D. Vì trách nhiệm phụ thuộc các tham số, còn tham số mới phụ thuộc trách nhiệm  

**Đáp án:** D. **Giải thích:** Có vòng phụ thuộc giữa trách nhiệm và tham số, nên các cập nhật được thực hiện luân phiên.

### Câu 7

Hãy mô tả ngắn gọn ý nghĩa E-step và M-step trong EM cho GMM.

**Đáp án:** E-step tính xác suất hậu nghiệm mỗi thành phần đã sinh từng điểm. M-step dùng các xác suất đó để cập nhật trung bình, hiệp phương sai và trọng số hỗn hợp.

## 12. Tóm tắt kiến thức

- GMM có thể được hiểu là mô hình sinh với biến ẩn rời rạc chọn thành phần.
- Trách nhiệm là xác suất hậu nghiệm và tạo ra các trọng số mềm cho dữ liệu.
- M-step cập nhật trung bình, hiệp phương sai và trọng số từ tổng trách nhiệm $N_k$.
- EM lặp E-step và M-step; log-hợp-lý không giảm trong điều kiện chuẩn.
- EM có thể hội tụ về nghiệm phụ thuộc khởi tạo, và điểm ở vùng chồng lấn có thể có trách nhiệm chia sẻ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning, Phần II, chương 11.
- Expectation-Maximization Algorithm.

## 14. Bài học tiếp theo

Tiếp tục với [Chọn và kiểm tra mô hình GMM](./04-chon-va-kiem-tra-mo-hinh-gmm.md) để biết cách chọn số thành phần và đánh giá mức phù hợp của mô hình.
