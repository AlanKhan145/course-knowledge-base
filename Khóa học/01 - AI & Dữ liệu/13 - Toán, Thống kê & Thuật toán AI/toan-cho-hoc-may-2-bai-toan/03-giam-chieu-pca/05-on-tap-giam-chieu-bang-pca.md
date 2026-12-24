---
id: "toan-hoc-may-2--15"
title: "Ôn tập: Giảm chiều bằng PCA"
description: "Giải thích các góc nhìn của PCA, tính mã và sai số tái tạo, đồng thời chọn cách tính và quy trình áp dụng phù hợp."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "pca", "giam-chieu", "dai-so-tuyen-tinh"]
objectives:
  - "Giải thích quan hệ giữa phương sai cực đại, phép chiếu trực giao và sai số tái tạo của PCA."
  - "Vận dụng trị riêng hoặc SVD để xác định thành phần chính và lượng phương sai được giữ."
  - "So sánh PCA chuẩn, PCA xác suất và cách tính PCA trong không gian chiều cao."
  - "Liệt kê các bước tiền xử lý, chiếu và tái tạo dữ liệu bằng PCA."
prerequisites:
  - "PCA trong quy trình dữ liệu"
assessment: true
---

# Ôn tập: Giảm chiều bằng PCA
> [!SUMMARY] Tóm tắt nhanh
> PCA nén dữ liệu bằng cách chiếu lên một không gian con tuyến tính giữ lại nhiều biến thiên nhất, tương đương giảm sai số tái tạo bình phương. Bài ôn này hệ thống hóa các cách nhìn, phép tính và lựa chọn thực tế để bạn biết PCA giữ gì và làm mất gì.

## 1. Tổng quan

Trong module này, ta bắt đầu từ dữ liệu nhiều chiều có tương quan hoặc dư thừa. Mục tiêu là thay tọa độ ban đầu bằng ít tọa độ hơn, sao cho dữ liệu vẫn được biểu diễn gần đúng. PCA chọn các hướng trực giao có phương sai lớn nhất; nhìn theo hình học, đó là phép chiếu trực giao giảm sai số bình phương trung bình.

Bài này gom các ý về mã hóa và giải mã, trị riêng và SVD, xấp xỉ hạng thấp, trường hợp chiều cao, quy trình tiền xử lý, cùng diễn giải xác suất qua PPCA. Phần câu hỏi giúp kiểm tra cả trực giác lẫn khả năng dùng công thức.

## 2. Mục tiêu học tập

- [ ] Giải thích quan hệ giữa phương sai cực đại, phép chiếu trực giao và sai số tái tạo.
- [ ] Tính mã PCA, phép tái tạo và phương sai giữ lại từ các đại lượng đã cho.
- [ ] So sánh cách tìm thành phần bằng phân rã trị riêng, SVD và ma trận Gram.
- [ ] Mô tả quy trình PCA, bao gồm định tâm, chuẩn hóa khi phù hợp và biến đổi dữ liệu mới.

## 3. Kiến thức cần chuẩn bị

Ôn [Bài toán giảm chiều và phương sai cực đại](./01-bai-toan-giam-chieu-va-phuong-sai-cuc-dai.md), đặc biệt là mã thấp chiều và hướng có phương sai lớn. Đọc lại [Góc nhìn phép chiếu và tìm không gian thành phần chính](./02-goc-nhin-phep-chieu-va-tim-khong-gian-thanh-phan.md) để nhớ vì sao chiếu trực giao là tái tạo tốt nhất trong một không gian con cố định. [Tính véc-tơ riêng, xấp xỉ hạng thấp và PCA xác suất](./03-tinh-vec-to-rieng-xap-xi-hang-thap-va-pca-xac-suat.md) nối các phép phân rã với PPCA. Bài gần nhất, [PCA trong quy trình dữ liệu](./04-pca-trong-quy-trinh-du-lieu.md), nhấn mạnh tiền xử lý và cách đưa PCA vào thực nghiệm.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu nhiều chiều"] --> B["Định tâm và chuẩn hóa phù hợp"]
B --> C["Hiệp phương sai"]
C --> D["Trị riêng hoặc SVD"]
D --> E["Không gian thành phần chính"]
E --> F["Mã thấp chiều"]
F --> G["Tái tạo và sai số"]
D --> H["PCA xác suất"]
E --> I["Quy trình dữ liệu"]
```

Định tâm giúp các hướng phản ánh biến thiên quanh trung bình, thay vì vị trí tuyệt đối của dữ liệu. Ma trận hiệp phương sai tóm tắt biến thiên và tương quan giữa các chiều. Các véc-tơ riêng ứng với trị riêng lớn tạo thành không gian chính; chiếu lên đó cho mã nén. SVD cho một cách tính tương đương và thường tiện trong thực hành. PPCA bổ sung mô hình xác suất với biến ẩn liên tục và nhiễu quan sát.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **dimensionality reduction** (giảm chiều) | Biểu diễn dữ liệu bằng ít tọa độ hơn, tận dụng tương quan hoặc cấu trúc để hạn chế mất thông tin. | Thay một véc-tơ ảnh bằng một mã có ít tọa độ. |
| **principal component analysis, PCA** (phân tích thành phần chính) | Phương pháp giảm chiều tuyến tính tìm các hướng trực giao có phương sai lớn nhất, tương đương tối thiểu hóa sai số tái tạo bình phương. | Giữ hai hướng đầu để tạo mã hai chiều. |
| **data covariance matrix** (ma trận hiệp phương sai dữ liệu) | Với dữ liệu đã định tâm, ma trận $S=\frac{1}{N}\sum_n x_nx_n^\top$ mô tả phương sai theo từng chiều và hiệp phương sai giữa các chiều. | Phương sai theo hướng đơn vị $b$ là $b^\top Sb$. |
| **principal component** (thành phần chính) | Hướng riêng của ma trận hiệp phương sai; hướng thứ nhất ứng với trị riêng lớn nhất, các hướng kế tiếp trực giao và có trị riêng giảm dần. | Chiếu $x$ lên hướng $b_1$ cho tọa độ $b_1^\top x$. |
| **principal subspace** (không gian con chính) | Không gian con sinh bởi $M$ véc-tơ riêng ứng với $M$ trị riêng lớn nhất. | Các cột của $B$ tạo một mặt phẳng nếu $M=2$. |
| **reconstruction error** (sai số tái tạo) | Khoảng cách bình phương giữa điểm gốc và điểm được dựng lại; PCA xét trung bình sai số này trên dữ liệu. | Với phép chiếu, sai số là $\|x-BB^\top x\|^2$. |
| **low-rank approximation** (xấp xỉ hạng thấp) | Ma trận hạng không vượt quá $M$ gần ma trận dữ liệu nhất theo chuẩn được chọn. Cắt SVD giữ các thành phần lớn nhất cho nghiệm tối ưu tương ứng. | Giữ $M$ giá trị kỳ dị lớn nhất để xấp xỉ $X$. |
| **singular value decomposition, SVD** (phân rã giá trị kỳ dị) | Phân tích $X=U\Sigma V^\top$; các cột của $U$ là hướng riêng của $XX^\top$, bình phương giá trị kỳ dị chia $N$ là trị riêng của hiệp phương sai. | Dùng các cột đầu của $U$ làm hướng PCA. |
| **standardization** (chuẩn hóa theo độ lệch chuẩn) | Trừ trung bình rồi chia từng chiều cho độ lệch chuẩn; hữu ích khi đơn vị và thang đo khác nhau. | Dùng cùng trung bình và độ lệch chuẩn đã khớp để biến đổi điểm mới. |
| **probabilistic PCA, PPCA** (PCA xác suất) | Mô hình sinh với biến ẩn chuẩn và ánh xạ tuyến tính cộng nhiễu Gaussian: $z\sim\mathcal N(0,I)$, $x=Bz+\mu+\epsilon$. | Từ một mã ẩn $z$, mô hình sinh quan sát quanh $Bz+\mu$. |
| **latent variable** (biến ẩn) | Đại lượng không quan sát trực tiếp, dùng để mô tả cấu trúc thấp chiều sinh ra dữ liệu. | $z$ có $M$ tọa độ dù $x$ có $D$ tọa độ. |
| **Gram matrix** (ma trận Gram) | Trong PCA chiều cao, ma trận $X^\top X/N$ kích thước $N\times N$ có cùng các trị riêng khác không với $XX^\top/N$. | Khi $N\ll D$, giải bài toán nhỏ hơn rồi ánh xạ véc-tơ về không gian dữ liệu. |

Với ma trận cột trực chuẩn $B\in\mathbb R^{D\times M}$, mã của điểm đã định tâm là $z=B^\top x$ và điểm tái tạo là $\tilde{x}=Bz=BB^\top x$. Tổng phương sai giữ được là $\sum_{j=1}^{M}\lambda_j$; sai số tái tạo trung bình là tổng trị riêng bị bỏ $\sum_{j=M+1}^{D}\lambda_j$.

## 6. Ví dụ minh họa

**Ví dụ minh họa:** Hai câu hỏi khó trong phần kiểm tra là chứng minh ý nghĩa của trị riêng và suy luận về PCA chiều cao.

Ở câu 2, nếu $Sb=\lambda b$ và $b^\top b=1$, phương sai của tọa độ chiếu $b^\top x$ bằng $b^\top Sb=b^\top(\lambda b)=\lambda$. Vì thế, tối đa hóa phương sai với ràng buộc véc-tơ đơn vị dẫn tới véc-tơ riêng có trị riêng lớn nhất. Không chọn véc-tơ dài tùy ý: nếu bỏ ràng buộc chuẩn, nhân véc-tơ với hằng số sẽ làm phương sai tăng theo bình phương hằng số mà không đổi hướng.

Ở câu 6, đặt $S=XX^\top/N$ và giả sử $Sb=\lambda b$, với $\lambda\ne0$. Nhân hai vế trái với $X^\top$ cho $(X^\top X/N)(X^\top b)=\lambda(X^\top b)$. Vậy $c=X^\top b$ là véc-tơ riêng của ma trận Gram với cùng trị riêng. Để khôi phục hướng trong không gian dữ liệu, dùng $Xc$ rồi chuẩn hóa. Phương án nói các trị riêng bằng bình phương giá trị kỳ dị chưa đủ chính xác nếu quên hệ số $1/N$; phương án nói ma trận Gram có kích thước $D\times D$ cũng sai vì kích thước của nó là $N\times N$.

Câu 9 kiểm tra quy trình: mỗi chiều có đơn vị khác nhau có thể khiến phương sai lớn chỉ vì thang đo. Chuẩn hóa có thể hợp lý, nhưng phải ước lượng trung bình và độ lệch chuẩn từ tập huấn luyện rồi dùng nguyên các giá trị ấy cho dữ liệu đánh giá và dữ liệu mới. Chuẩn hóa không phải quy tắc bắt buộc cho mọi dữ liệu; lựa chọn phụ thuộc ý nghĩa thang đo.

## 7. Những lỗi thường gặp

- **Phương sai giữ lại** đo độ phân tán của dữ liệu, còn **độ chính xác tác vụ** đo chất lượng dự đoán. PCA không dùng nhãn nên giữ nhiều phương sai chưa chắc giữ tín hiệu hữu ích cho một tác vụ cụ thể.
- **Mã** $z$ nằm trong $\mathbb R^M$; **điểm chiếu/tái tạo** $\tilde{x}$ vẫn có $D$ tọa độ nhưng bị ràng buộc nằm trong không gian con.
- **Định tâm** trừ trung bình. **Chuẩn hóa** thường còn chia cho độ lệch chuẩn; hai thao tác không đồng nghĩa.
- **Trị riêng** của ma trận hiệp phương sai bằng bình phương giá trị kỳ dị chia $N$, không phải lúc nào cũng bằng bình phương giá trị kỳ dị nguyên vẹn.
- PCA tuyến tính tối ưu phép chiếu tuyến tính theo sai số bình phương; nó không đảm bảo bảo toàn mọi quan hệ phi tuyến.
- Trong PPCA, phân phối có điều kiện $p(x\mid z, B,\mu,\sigma^2)$ còn phụ thuộc biến ẩn. Để dùng likelihood cho ước lượng tham số, cần lấy tích phân theo $z$.
- Véc-tơ riêng và đối của nó biểu diễn cùng một trục. Dấu của thành phần có thể đổi mà không làm đổi không gian con.

## 8. Câu hỏi ôn tập

### Câu 1

Với dữ liệu đã định tâm và ma trận thành phần trực chuẩn $B$, công thức nào cho mã thấp chiều của điểm $x$?

A. $z=B^\top x$  
B. $z=BB^\top x$  
C. $z=B x$  
D. $z=x-BB^\top x$  

**Đáp án:** A. **Giải thích:** Mã là tọa độ trong cơ sở thành phần, bằng $B^\top x$. $BB^\top x$ là điểm chiếu ở không gian gốc; $Bx$ không đúng kích thước tổng quát; $x-BB^\top x$ là phần dư.

### Câu 2

Nếu $b$ là véc-tơ đơn vị thỏa $Sb=\lambda b$, phương sai của dữ liệu đã định tâm sau khi chiếu lên hướng $b$ là gì?

A. $\lambda^2$  
B. $\lambda$  
C. $1/\lambda$  
D. $b^\top b+\lambda$  

**Đáp án:** B. **Giải thích:** Phương sai bằng $b^\top Sb=\lambda b^\top b=\lambda$. Các biểu thức còn lại không phải phương sai phép chiếu này.

### Câu 3

Trong PCA, tại sao véc-tơ dùng để tối đa hóa $b^\top Sb$ phải bị ràng buộc có chuẩn bằng một?

A. Để mọi trị riêng của $S$ trở thành một  
B. Để các điểm dữ liệu có cùng tọa độ  
C. Để ngăn tăng độ dài véc-tơ làm mục tiêu tăng mà hướng không đổi  
D. Để loại bỏ yêu cầu dữ liệu phải được định tâm  

**Đáp án:** C. **Giải thích:** Nếu thay $b$ bằng $ab$, mục tiêu nhân với $a^2$; ràng buộc chuẩn tập trung bài toán vào việc tìm hướng.

### Câu 4

Một nhóm giữ $M$ thành phần chính có trị riêng lớn nhất. Sai số tái tạo bình phương trung bình ứng với PCA được biểu diễn thế nào? (Chọn một.)

A. Tổng $M$ trị riêng lớn nhất  
B. Tích của mọi trị riêng  
C. Tổng bình phương các trị riêng bị bỏ  
D. Tổng các trị riêng bị bỏ từ $M+1$ đến $D$  

**Đáp án:** D. **Giải thích:** Phần phương sai còn lại trong không gian trực giao bị bỏ là $\sum_{j=M+1}^{D}\lambda_j$. Tổng $M$ trị riêng lớn nhất là lượng giữ lại, không phải lượng mất.

### Câu 5

Trong PCA với các véc-tơ thành phần trực chuẩn, nhận định nào đúng? (Chọn nhiều.)

A. Mã có thể được tính bằng $B^\top x$  
B. Điểm tái tạo là $BB^\top x$  
C. Mã có đúng $D$ tọa độ dù chỉ giữ $M$ thành phần  
D. Phần dư $x-BB^\top x$ nằm trong phần bù trực giao của không gian con chính  

**Đáp án:** A, B, D. **Giải thích:** $z$ có $M$ tọa độ, phép tái tạo có $D$ tọa độ, và phần dư trực giao với không gian con được giữ.

### Câu 6

Khi $X$ có kích thước $D\times N$ và $N\ll D$, cách nào có thể giảm kích thước bài toán tìm hướng PCA?

A. Phân tích ma trận $XX^\top/N$ kích thước $N\times N$  
B. Phân tích ma trận $X^\top X/N$ kích thước $N\times N$, rồi ánh xạ và chuẩn hóa hướng  
C. Tính nghịch đảo của $X$ vì $N$ nhỏ hơn $D$  
D. Bỏ định tâm để bảo đảm mọi véc-tơ riêng trực chuẩn  

**Đáp án:** B. **Giải thích:** Ma trận Gram $X^\top X/N$ có kích thước $N\times N$ và cùng trị riêng khác không với hiệp phương sai; véc-tơ riêng được ánh xạ về không gian dữ liệu bằng phép nhân với $X$. Phương án A gán sai kích thước.

### Câu 7

Đúng hay sai: Nếu $X=U\Sigma V^\top$ và $S=XX^\top/N$, các cột của $U$ là véc-tơ riêng của $S$.

A. Đúng  
B. Sai  

**Đáp án:** A. Đúng. **Giải thích:** $XX^\top=U\Sigma\Sigma^\top U^\top$, nên các cột tương ứng của $U$ là hướng riêng; trị riêng của $S$ bằng bình phương giá trị kỳ dị chia $N$.

### Câu 8

Đúng hay sai: PCA tuyến tính đảm bảo bảo toàn cấu trúc phi tuyến của dữ liệu nếu giữ lại một tỷ lệ phương sai đủ cao.

A. Đúng  
B. Sai  

**Đáp án:** B. Sai. **Giải thích:** PCA tối ưu một phép chiếu tuyến tính theo phương sai hoặc sai số tái tạo; điều đó không bảo đảm giữ cấu trúc phi tuyến.

### Câu 9

Giả sử một tập dữ liệu có hai đặc trưng đo bằng đơn vị khác nhau. Quy trình nào hợp lý khi dùng PCA trong đánh giá mô hình?

A. Ước lượng thống kê chuẩn hóa trên toàn bộ dữ liệu trước khi chia tập  
B. Bỏ qua đơn vị đo và luôn dùng ma trận tương quan  
C. Chọn cách chuẩn hóa theo ý nghĩa thang đo; khớp nó và PCA trên phần huấn luyện của từng lượt, rồi áp dụng đã khớp lên phần đánh giá  
D. Khớp PCA riêng trên mỗi mẫu đánh giá để thích nghi với mẫu đó  

**Đáp án:** C. **Giải thích:** Cách này xử lý thang đo có cân nhắc và ngăn rò rỉ thông tin. Khớp trên toàn bộ dữ liệu làm lộ thông tin đánh giá; chuẩn hóa không phải luôn bắt buộc; PCA theo từng mẫu không dùng chung phép biến đổi đã học.

### Câu 10

Một mô hình PPCA sinh dữ liệu theo $z\sim\mathcal N(0,I)$ và $x=Bz+\mu+\epsilon$, với nhiễu Gaussian. Ý nghĩa của $z$ là gì?

A. Biến ẩn liên tục có chiều thấp, từ đó mô hình sinh quan sát  
B. Nhãn phân loại rời rạc được suy ra trực tiếp từ trị riêng  
C. Thành phần nhiễu quan sát trong không gian dữ liệu  
D. Véc-tơ riêng của ma trận $X^\top X$ bắt buộc có chiều $D$  

**Đáp án:** A. **Giải thích:** $z$ là biến ẩn chiều $M$ với tiên nghiệm chuẩn; phép ánh xạ tuyến tính cộng trung bình và nhiễu tạo ra $x$.

### Câu 11

Giả sử Mai muốn nén dữ liệu bằng $M$ thành phần PCA rồi tái tạo về không gian ban đầu. Hãy nêu công thức mã hóa và tái tạo cho dữ liệu đã định tâm.

**Đáp án:** Mã là $z=B^\top x$; tái tạo là $\tilde{x}=Bz=BB^\top x$. Nếu dữ liệu ban đầu chưa định tâm, cần cộng lại trung bình sau khi tái tạo.

### Câu 12

Vì sao phân rã SVD có thể được dùng để tính PCA, và cần lưu ý gì về hệ số tỷ lệ?

**Đáp án:** Với $X=U\Sigma V^\top$, các cột của $U$ là hướng riêng của $XX^\top$, còn trị riêng của ma trận hiệp phương sai $XX^\top/N$ là $\sigma_i^2/N$. Vì vậy các hướng có giá trị kỳ dị lớn nhất là các thành phần chính đầu.

### Câu 13

Đúng hay sai: Trong PPCA, có thể dùng trực tiếp phân phối $p(x\mid z,B,\mu,\sigma^2)$ làm likelihood chỉ phụ thuộc dữ liệu và tham số mô hình khi $z$ chưa quan sát.

A. Đúng  
B. Sai  

**Đáp án:** B. Sai. **Giải thích:** Phân phối có điều kiện vẫn phụ thuộc $z$. Likelihood cho dữ liệu quan sát cần tích phân biến ẩn theo tiên nghiệm của nó.

### Câu 14

Hãy mô tả ngắn gọn các bước PCA thực tế để biến đổi một điểm dữ liệu mới khi mô hình đã được khớp.

**Đáp án:** Dùng trung bình và độ lệch chuẩn của dữ liệu huấn luyện để định tâm và, nếu đã chọn, chuẩn hóa điểm mới. Chiếu dữ liệu đã xử lý bằng $z=B^\top x$; dùng đúng các thành phần đã học. Nếu cần điểm tái tạo ở thang đo gốc, tính $BB^\top x$ rồi đảo chuẩn hóa và cộng lại trung bình.

## 9. Tóm tắt kiến thức

- PCA tìm không gian con sinh bởi các véc-tơ riêng ứng với trị riêng lớn nhất của ma trận hiệp phương sai.
- Mã là $z=B^\top x$; điểm tái tạo là $BB^\top x$ khi dữ liệu đã định tâm.
- Tổng trị riêng được giữ đo phương sai giữ lại; tổng trị riêng bị bỏ bằng sai số tái tạo bình phương trung bình.
- SVD tính các hướng tương đương; trị riêng hiệp phương sai bằng bình phương giá trị kỳ dị chia số mẫu.
- Khi số chiều lớn hơn nhiều số mẫu, ma trận Gram giúp giải bài toán nhỏ hơn; ánh xạ véc-tơ về không gian dữ liệu rồi chuẩn hóa.
- Định tâm là bước cơ bản; chuẩn hóa theo độ lệch chuẩn cần cân nhắc theo thang đo và chỉ khớp trên tập huấn luyện.
- PPCA bổ sung biến ẩn và nhiễu Gaussian, mở rộng PCA thành một mô hình sinh xác suất.

## 10. Bài học tiếp theo

Tiếp tục với [Hỗn hợp Gaussian và trách nhiệm thành phần](../04-uoc-luong-mat-do-gmm/01-hon-hop-gaussian-va-trach-nhiem-thanh-phan.md) để chuyển từ biểu diễn cấu trúc dữ liệu sang mô hình hóa phân phối dữ liệu bằng nhiều thành phần Gaussian.
