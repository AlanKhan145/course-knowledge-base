---
id: "toan-hoc-may-2--13"
title: "Tính véc-tơ riêng, xấp xỉ hạng thấp và PCA xác suất"
description: "Giải thích cách tính các thành phần chính, biểu diễn dữ liệu bằng xấp xỉ hạng thấp và diễn giải PCA như một mô hình xác suất có biến ẩn."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "pca", "giam-chieu", "xac-suat"]
objectives:
  - "Giải thích vì sao phép chiếu trực giao lên không gian chính giảm sai số tái tạo."
  - "So sánh phân rã trị riêng, SVD và xấp xỉ hạng thấp trong tính PCA."
  - "Vận dụng ma trận Gram để tìm thành phần chính khi số mẫu nhỏ hơn số chiều."
  - "Mô tả mô hình PPCA, phân phối hậu nghiệm của biến ẩn và ý nghĩa của độ bất định."
prerequisites:
  - "Góc nhìn phép chiếu và tìm không gian thành phần chính"
assessment: true
---

# Tính véc-tơ riêng, xấp xỉ hạng thấp và PCA xác suất

> [!SUMMARY] Tóm tắt nhanh
> Ta nối phép chiếu PCA với phân rã trị riêng và SVD, rồi mở rộng PCA thành mô hình xác suất có biến ẩn. Nhờ vậy, ta hiểu cả cách tính hiệu quả lẫn cách biểu diễn độ nhiễu và độ bất định.

## 1. Tổng quan

Ở bài [Góc nhìn phép chiếu và tìm không gian thành phần chính](./02-goc-nhin-phep-chieu-va-tim-khong-gian-thanh-phan.md), ta đã thấy PCA giữ lại một không gian con sao cho sai số tái tạo nhỏ. Bài này biến kết luận đó thành các phép tính cụ thể bằng ma trận hiệp phương sai và SVD. Khi số chiều rất lớn, ta sẽ đổi sang một ma trận nhỏ hơn nếu số mẫu ít. Cuối cùng, ta diễn giải dữ liệu như kết quả sinh ra từ một tọa độ ẩn thấp chiều cùng nhiễu quan sát.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao phép chiếu trực giao lên không gian chính giảm sai số tái tạo.
- [ ] So sánh phân rã trị riêng, SVD và xấp xỉ hạng thấp trong tính PCA.
- [ ] Vận dụng ma trận Gram để tìm thành phần chính khi số mẫu nhỏ hơn số chiều.
- [ ] Mô tả mô hình PPCA, phân phối hậu nghiệm của biến ẩn và ý nghĩa của độ bất định.

## 3. Kiến thức cần chuẩn bị

Ôn lại phép chiếu trực giao, véc-tơ đơn vị và ma trận hiệp phương sai trong [Góc nhìn phép chiếu và tìm không gian thành phần chính](./02-goc-nhin-phep-chieu-va-tim-khong-gian-thanh-phan.md). Với dữ liệu đã trừ trung bình, ma trận hiệp phương sai là $S=\frac{1}{N}XX^\top$, trong đó mỗi cột của $X\in\mathbb{R}^{D\times N}$ là một mẫu. Các véc-tơ riêng trực chuẩn của ma trận đối xứng tạo thành một cơ sở trực chuẩn.

## 4. Thử đoán trước

1. Vì sao giữ các véc-tơ riêng có trị riêng lớn lại làm sai số tái tạo nhỏ?
2. Nếu có rất nhiều đặc trưng nhưng ít mẫu, ma trận nào có thể giúp giảm kích thước phép tính?
3. Trong một mô hình xác suất cho PCA, biến ẩn đóng vai trò gì?

## 5. Kiến thức cốt lõi

### 5.1. Từ tọa độ đến phép chiếu

Gọi $B=[b_1,\ldots,b_M]\in\mathbb{R}^{D\times M}$ gồm các véc-tơ đơn vị trực chuẩn. Với một điểm $x$, tọa độ trong không gian con là $z=B^\top x$, còn điểm tái tạo là $\tilde{x}=Bz=BB^\top x$. Ma trận $BB^\top$ chiếu trực giao lên không gian do các cột của $B$ sinh ra. Ta chỉ lưu $M$ con số thay vì $D$ tọa độ.

Phần dư $x-\tilde{x}$ nằm trong không gian trực giao với không gian đã giữ. Do đó, tổng bình phương phần dư chính là năng lượng dữ liệu ở các hướng bị bỏ qua. Với dữ liệu tâm hóa, sai số trung bình là

$$J_M=\frac{1}{N}\sum_{n=1}^N\|x_n-BB^\top x_n\|^2=\sum_{j=M+1}^{D}\lambda_j,$$

trong đó các trị riêng $\lambda_j$ được sắp giảm dần. Muốn giảm tổng này, ta bỏ các hướng có trị riêng nhỏ nhất, tương đương giữ $M$ véc-tơ riêng ứng với trị riêng lớn nhất. Đây chính là tiêu chuẩn phương sai cực đại.

### 5.2. Tính thành phần chính bằng trị riêng hoặc SVD

Ta có thể phân rã trị riêng trực tiếp ma trận hiệp phương sai đối xứng $S$. Cách khác là phân rã **singular value decomposition** (SVD, phân rã giá trị kỳ dị) của $X$: $X=U\Sigma V^\top$. Các cột của $U$ là véc-tơ riêng của $XX^\top$, và trị riêng của $S$ là $\lambda_d=\sigma_d^2/N$. Vì vậy hai cách cho cùng các hướng chính.

| Phương pháp | Đối tượng phân rã | Khi hữu ích |
|---|---|---|
| Phân rã trị riêng | $S=XX^\top/N$ | Ma trận hiệp phương sai đã có, muốn diễn giải trực tiếp phương sai |
| SVD | Ma trận dữ liệu $X$ | Muốn tính ổn định, tránh hình thành hiệp phương sai trong một số tình huống |
| SVD cắt cụt | Chỉ giữ $M$ hướng đầu | Cần biểu diễn hạng thấp, không cần toàn bộ thành phần |

Định lý **Eckart–Young** đảm bảo rằng SVD cắt sau $M$ trị kỳ dị lớn nhất cho xấp xỉ hạng không quá $M$ tối ưu theo chuẩn phổ (và cũng theo chuẩn Frobenius). Với $X_M=U_M\Sigma_M V_M^\top$, ta giữ cấu trúc biến thiên mạnh nhất của ma trận dữ liệu.

Một trực giác đến từ chữ viết tay. MNIST gồm 60.000 ảnh chữ số, mỗi ảnh $28\times28$, tức 784 pixel và có thể xem là véc-tơ 784 chiều. Khi chiếu chữ số 0 và 1 vào hai thành phần chính đầu, hai nhóm có thể tách tương đối rõ; độ biến thiên trong nhóm số 0 lớn hơn nhóm số 1. Trong một minh họa riêng dùng 5.389 ảnh huấn luyện chữ số 8, tái tạo với 1 thành phần còn mờ và chung chung; các mức 10, 100, rồi 500 thành phần giữ dần nhiều chi tiết hơn. Dùng 784 thành phần khôi phục ảnh chính xác trong không gian 784 chiều; khoảng 550 thành phần đã gần như tái tạo hết biến thiên tập huấn luyện trong minh họa đó. Đây là các con số của ví dụ tài liệu khóa học, không phải bảo đảm cho mọi cách chọn dữ liệu hay tiền xử lý.

### 5.3. Khi số chiều lớn hơn nhiều số mẫu

Nếu $N\ll D$, phân rã ma trận $D\times D$ có thể tốn kém. Thay vào đó, xét ma trận Gram $G=X^\top X/N$ kích thước $N\times N$. Các trị riêng khác không của $G$ và $S=XX^\top/N$ giống nhau. Nếu $Gc_m=\lambda_m c_m$, véc-tơ riêng trong không gian đặc trưng là $b_m=Xc_m/\sqrt{N\lambda_m}$ khi $\lambda_m>0$; phép chuẩn hóa bảo đảm $\|b_m\|=1$.

Khi các cột độc lập tuyến tính, hạng tối đa là $N$, nên trong không gian $D$ chiều có ít nhất $D-N$ trị riêng bằng không. Nếu có mẫu trùng hoặc phụ thuộc tuyến tính, hạng còn có thể nhỏ hơn. Cách dùng Gram vì thế không yêu cầu giả định “không trùng” để đồng nhất hai phổ khác không.

### 5.4. PCA xác suất

**Probabilistic PCA (PPCA, PCA xác suất)** giả định mỗi quan sát được tạo từ tọa độ ẩn liên tục $z\in\mathbb{R}^M$: $z\sim\mathcal{N}(0,I)$ và $x=Bz+\mu+\epsilon$, với nhiễu $\epsilon\sim\mathcal{N}(0,\sigma^2I)$. Khi biết $z$, quan sát có phân phối $p(x\mid z)=\mathcal{N}(Bz+\mu,\sigma^2I)$.

Tích phân bỏ biến ẩn cho ta $x\sim\mathcal{N}(\mu,BB^\top+\sigma^2I)$. Mô hình này cung cấp likelihood để ước lượng tham số, mô tả nhiễu, sinh dữ liệu, so sánh mô hình bằng likelihood biên, và suy luận tọa độ ẩn. Nó cũng tạo nền tảng cho mô hình hỗn hợp PCA, xử lý một số dữ liệu thiếu ngẫu nhiên bằng Bayes, và đánh giá mức độ mới lạ của quan sát. PCA cổ điển xuất hiện như trường hợp giới hạn nhiễu bằng không trong ước lượng hợp lý cực đại.

Likelihood biên là Gaussian với trung bình $\mu$ và hiệp phương sai $BB^\top+\sigma^2I$. Ước lượng hợp lý cực đại hoặc MAP phải dùng likelihood này, vì phân phối có điều kiện $p(x\mid z,B,\mu,\sigma^2)$ vẫn chứa biến ẩn chưa quan sát. Phân phối chung của $(x,z)$ cũng là Gaussian; hiệp phương sai chéo là $\operatorname{Cov}(x,z)=B$ và $\operatorname{Cov}(z,x)=B^\top$.

## 6. Giải thích chi tiết

Khi giữ một không gian con, việc tối ưu từng tọa độ chiếu không phải bài toán khó: với cơ sở trực chuẩn, tọa độ tốt nhất là $z=B^\top x$. Phần khó còn lại là chọn cơ sở. Nếu chọn một hướng có phương sai nhỏ, ta gần như không mất thông tin khi loại hướng đó. Ngược lại, bỏ hướng có phương sai lớn làm nhiều điểm bị dịch chuyển xa. Vì thế bài toán sai số tái tạo và bài toán phương sai cực đại là hai cách nhìn tương đương.

**power iteration** (lặp lũy thừa) là một cách gần đúng véc-tơ riêng lớn nhất. Bắt đầu từ véc-tơ không nằm trong không gian-không của $S$, lặp $x_{k+1}=Sx_k/\|Sx_k\|$. Thành phần theo hướng riêng lớn nhất được khuếch đại tương đối qua mỗi bước. Hội tụ cần trị riêng lớn nhất trội và khởi tạo có thành phần theo hướng đó; nếu trị riêng lớn nhất lặp, có thể hội tụ về một hướng trong không gian riêng tương ứng. Thư viện số có các thuật toán lặp tổng quát để lấy vài véc-tơ riêng mà không phân rã toàn bộ.

Phương trình đặc trưng không phải cách giải số thực tế cho ma trận lớn. Định lý Abel–Ruffini nói đa thức tổng quát bậc từ năm trở lên không có công thức nghiệm bằng căn thức; điều đó không có nghĩa là không thể tính trị riêng bằng thuật toán số. Các gói đại số tuyến tính dùng phương pháp số, chẳng hạn `eigh` cho ma trận đối xứng hoặc `svd` cho SVD.

> [!TIP] Chọn phép tính
> Nếu số chiều $D$ lớn hơn số mẫu $N$, hãy cân nhắc $X^\top X$ thay vì $XX^\top$. Nếu cần nhiều hướng hoặc dữ liệu lớn, hãy dùng triển khai SVD/PCA tối ưu thay vì tự viết vòng lặp.

Trong thực tế, tâm hóa là bước thiết yếu để PCA mô tả biến thiên quanh trung bình. Chuẩn hóa theo độ lệch chuẩn từng đặc trưng là một lựa chọn phụ thuộc đơn vị đo: nếu một đặc trưng có thang đo lớn, nó có thể chi phối PCA. Chuẩn hóa đưa phương sai từng trục về một, nhưng cũng có thể khuếch đại đặc trưng gần như hằng số; cần kiểm tra dữ liệu và quy trình huấn luyện. Thống kê trung bình và độ lệch chuẩn phải được tính trên tập huấn luyện rồi dùng lại khi chiếu dữ liệu mới.

Quy trình thực hành là: trừ trung bình, tùy mục tiêu chia từng chiều cho độ lệch chuẩn, phân rã hiệp phương sai đối xứng, rồi lấy $B$ từ các véc-tơ riêng ứng với trị riêng lớn nhất. Với điểm mới, dùng đúng thống kê huấn luyện để chuẩn hóa, tính $z_*=B^\top x_*$ rồi nếu cần tái tạo trong không gian chuẩn hóa dùng $\tilde{x}_*=Bz_*$. PCA thường trả về tọa độ $z_*$; để đưa tái tạo về đơn vị gốc, nhân từng chiều với độ lệch chuẩn rồi cộng trung bình. Tâm hóa không đổi nghiệm PCA lý tưởng nhưng giúp tính toán đúng quanh trung bình và giảm rủi ro số.

> [!WARNING] Giới hạn tái tạo
> PCA tối ưu sai số bình phương, không đảm bảo giữ nhãn hoặc cấu trúc quan trọng cho tác vụ sau. Trên dữ liệu ảnh, vài thành phần có thể cho hình mờ tổng quát; thêm thành phần thường giữ thêm chi tiết nhưng giảm mức nén.

Trong PPCA, mũi tên sinh dữ liệu đi từ $z$ tới $x$: tọa độ ẩn là nguyên nhân thấp chiều, còn $x$ là quan sát nhiễu. Khi đã thấy $x$, Bayes đảo chiều suy luận để tìm phân phối của $z$. Hậu nghiệm là $p(z\mid x)=\mathcal{N}(m,C)$, với

$$m=B^\top(BB^\top+\sigma^2I)^{-1}(x-\mu),\qquad C=I-B^\top(BB^\top+\sigma^2I)^{-1}B.$$

Ma trận $C$ không phụ thuộc giá trị quan sát $x$ trong mô hình này. Định thức nhỏ của $C$ tương ứng thể tích bất định thấp, còn bất định lớn có thể là dấu hiệu quan sát khó giải thích; đây là gợi ý chứ không tự nó chứng minh điểm ngoại lai. Với quan sát mới, có thể lấy mẫu từ hậu nghiệm rồi dùng quy trình sinh để xem những dữ liệu nào phù hợp.

Sinh mẫu theo mô hình tiến hành theo hai bước: lấy $z$ từ chuẩn tắc đa biến, sau đó lấy $x$ quanh $Bz+\mu$ với nhiễu đã giả định. Chẳng hạn, nếu hai tọa độ ẩn được học từ ảnh chữ số 8, mỗi vị trí $z$ tạo ra một ảnh dạng $Bz$ (cộng trung bình nếu đã tâm hóa). Vị trí gần vùng có dữ liệu huấn luyện thường cho ảnh hợp lý hơn; đi xa có thể xuất hiện tạo tác. Một biểu diễn hai chiều có nghĩa ảnh sinh bị giới hạn trong một họ chỉ có hai tọa độ tự do, không có nghĩa ảnh chứa đúng hai pixel.

## 7. Ví dụ minh họa

Giả sử dữ liệu tâm hóa có ma trận hiệp phương sai $S=\begin{bmatrix}4&0\\0&1\end{bmatrix}$. Ta muốn nén từ hai chiều xuống một chiều.

1. Hai véc-tơ riêng chuẩn là $b_1=(1,0)^\top$ và $b_2=(0,1)^\top$, với trị riêng lần lượt $4$ và $1$.
2. Giữ hướng $b_1$ vì trị riêng lớn hơn. Với điểm $x=(2,3)^\top$, tọa độ nén là $z=b_1^\top x=2$.
3. Tái tạo được $\tilde{x}=b_1z=(2,0)^\top$. Phần dư $(0,3)^\top$ nằm theo hướng bị bỏ.
4. Sai số tái tạo kỳ vọng trên dữ liệu bằng tổng trị riêng bị bỏ, tức $1$ (tính tay). Nếu giữ hướng $b_2$ thay vì $b_1$, sai số là $4$.

Lựa chọn hướng có phương sai lớn giữ lại nhiều biến thiên hơn. Lưu ý sai số của một điểm cụ thể ở trên là $9$, còn số $1$ là sai số bình phương trung bình theo phân phối có hiệp phương sai đã cho.

## 8. Thực hành

Cho $S=\begin{bmatrix}9&0\\0&2\end{bmatrix}$ và yêu cầu chiếu xuống một chiều.

- [ ] Xác định véc-tơ riêng nào cần giữ.
- [ ] Tính tọa độ và điểm tái tạo của $x=(1,-2)^\top$.
- [ ] Nêu sai số tái tạo bình phương của điểm này và sai số trung bình theo hiệp phương sai.
- [ ] Mô tả ma trận nào nhỏ hơn nên dùng nếu có rất nhiều chiều nhưng ít mẫu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giữ $b_1=(1,0)^\top$ vì trị riêng $9$ lớn hơn. Tọa độ là $z=1$, điểm tái tạo là $(1,0)^\top$, nên sai số bình phương của điểm là $(-2)^2=4$. Sai số trung bình là trị riêng bị bỏ, bằng $2$. Khi số mẫu ít hơn nhiều số chiều, dùng ma trận Gram $X^\top X/N$ kích thước theo số mẫu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tọa độ với điểm tái tạo** — $z=B^\top x$ có $M$ số; $\tilde{x}=Bz$ có $D$ số.
- **Nhầm trị riêng với trị kỳ dị** — với $S=XX^\top/N$, trị riêng bằng bình phương trị kỳ dị chia cho $N$.
- **Nhầm “nhiều chiều” với “nhiều thông tin”** — hướng có phương sai bằng không không thêm biến thiên độc lập.
- **Nhầm độ bất định thấp với dữ liệu chắc chắn đúng** — hậu nghiệm hẹp chỉ phản ánh sự tự tin theo giả định PPCA.

## 10. Giải thích bằng lời của bạn

1. Vì sao sai số tái tạo bằng tổng phương sai ở các hướng bị bỏ?
2. Khi nào ma trận Gram giúp tính PCA tiết kiệm hơn?
3. SVD cắt cụt có ý nghĩa gì đối với ma trận dữ liệu?
4. PPCA thêm điều gì mà PCA chỉ dựa trên phép chiếu chưa mô tả?

## 11. Câu hỏi ôn tập

### Câu 1

Với cơ sở trực chuẩn $B$, đại lượng nào sau đây đúng về phép chiếu trực giao của $x$? (chọn nhiều)

A. Tọa độ trong không gian con là $B^\top x$  
B. Điểm chiếu trong không gian ban đầu là $BB^\top x$  
C. Tọa độ luôn là $B^{-1}x$ dù $B$ không vuông  
D. Điểm chiếu luôn là một số vô hướng $x^\top x$  

**Đáp án:** A, B. **Giải thích:** $B^\top x$ cho tọa độ theo các cột trực chuẩn của $B$, còn nhân lại với $B$ cho điểm chiếu $BB^\top x$; hai lựa chọn còn lại không đúng tổng quát.

### Câu 2

Với dữ liệu tâm hóa $X$ và $S=XX^\top/N$, quan hệ đúng giữa trị riêng $\lambda_d$ của $S$ và trị kỳ dị $\sigma_d$ của $X$ là gì?

A. $\lambda_d=N\sigma_d$  
B. $\lambda_d=\sigma_d^2/N$  
C. $\lambda_d=\sigma_d/N^2$  
D. $\lambda_d=\sigma_d^2N$  

**Đáp án:** B. **Giải thích:** Từ $XX^\top=U\Sigma\Sigma^\top U^\top$, trị riêng của $S$ là bình phương trị kỳ dị chia cho số mẫu.

### Câu 3

Vì sao giữ các véc-tơ riêng có trị riêng lớn nhất giúp giảm sai số tái tạo PCA?

A. Chúng làm mọi tọa độ sau chiếu bằng nhau.  
B. Chúng khiến ma trận hiệp phương sai trở thành ma trận đơn vị.  
C. Tổng trị riêng bị bỏ nhỏ nhất khi bỏ các hướng có phương sai thấp.  
D. Chúng loại bỏ hoàn toàn nhiễu của mọi quan sát.  

**Đáp án:** C. **Giải thích:** Sai số trung bình là tổng trị riêng ở không gian trực giao bị bỏ; giữ trị riêng lớn nhất làm phần tổng còn lại nhỏ nhất.

### Câu 4

Khi $N\ll D$, ma trận nào thường được phân rã để tìm phổ khác không thay cho ma trận hiệp phương sai $D\times D$?

A. $XX^\top$ kích thước $D\times D$  
B. $X+X^\top$ kích thước không xác định  
C. $BB^\top$ kích thước $D\times D$  
D. $X^\top X$ kích thước $N\times N$  

**Đáp án:** D. **Giải thích:** $X^\top X/N$ có cùng các trị riêng khác không với $XX^\top/N$ và nhỏ hơn khi số mẫu ít hơn số chiều.

### Câu 5

PPCA mô tả quan sát bằng phương trình nào?

A. $x=Bz+\mu+\epsilon$, với $z\sim\mathcal{N}(0,I)$ và nhiễu Gaussian đẳng hướng.  
B. $z=Bx+\mu$ với mọi quan sát không có nhiễu.  
C. $x=\mu+\epsilon$ và biến ẩn không ảnh hưởng đến quan sát.  
D. $x=B^\top z$ với $B$ luôn là ma trận vuông.  

**Đáp án:** A. **Giải thích:** PPCA sinh tọa độ ẩn chuẩn, ánh xạ tuyến tính cộng trung bình rồi cộng nhiễu Gaussian có hiệp phương sai $\sigma^2I$.

### Câu 6

Đúng hay sai: Trong PPCA, ma trận hiệp phương sai hậu nghiệm $C$ của $z$ phụ thuộc trực tiếp vào giá trị quan sát $x$.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Công thức $C=I-B^\top(BB^\top+\sigma^2I)^{-1}B$ phụ thuộc tham số mô hình, không phụ thuộc giá trị $x$.

### Câu 7

Trong PPCA, một định thức nhỏ của ma trận hậu nghiệm $C$ thường gợi ý điều gì?

A. Mô hình chắc chắn sinh đúng quan sát.  
B. Không gian ẩn có số chiều lớn hơn không gian quan sát.  
C. Phân phối hậu nghiệm có thể tích bất định nhỏ hơn.  
D. Mọi trị riêng của dữ liệu đều bằng không.  

**Đáp án:** C. **Giải thích:** Định thức liên hệ với thể tích; giá trị nhỏ gợi ý embedding ít bất định hơn, nhưng không chứng minh quan sát đúng.

### Câu 8

Giải thích ngắn gọn mối liên hệ giữa PCA cổ điển và PPCA.

**Đáp án:** PCA cổ điển tối ưu phương sai giữ lại hoặc sai số tái tạo. PPCA thêm biến ẩn và nhiễu Gaussian; trong giới hạn không nhiễu, nghiệm hợp lý cực đại khôi phục không gian chính của PCA cổ điển.

## 12. Tóm tắt kiến thức

- Phép chiếu trực giao có tọa độ $B^\top x$ và điểm tái tạo $BB^\top x$.
- PCA giữ các véc-tơ riêng có trị riêng lớn nhất vì sai số bằng tổng trị riêng bị bỏ.
- SVD liên hệ trực tiếp với trị riêng; cắt cụt tạo xấp xỉ hạng thấp tối ưu.
- Với ít mẫu và nhiều chiều, ma trận Gram $X^\top X/N$ giúp giảm kích thước bài toán.
- PPCA mô hình hóa dữ liệu bằng biến ẩn Gaussian, ánh xạ tuyến tính và nhiễu Gaussian.
- Hậu nghiệm của biến ẩn cung cấp tọa độ cùng mức độ bất định theo giả định mô hình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
- Phân tích thành phần chính và định lý Eckart–Young.
- Mô hình PCA xác suất của Tipping và Bishop.

## 14. Bài học tiếp theo

Tiếp tục với [PCA trong quy trình dữ liệu](./04-pca-trong-quy-trinh-du-lieu.md) để thực hành lựa chọn chuẩn hóa, số thành phần và cách đưa phép biến đổi vào quy trình học máy.
