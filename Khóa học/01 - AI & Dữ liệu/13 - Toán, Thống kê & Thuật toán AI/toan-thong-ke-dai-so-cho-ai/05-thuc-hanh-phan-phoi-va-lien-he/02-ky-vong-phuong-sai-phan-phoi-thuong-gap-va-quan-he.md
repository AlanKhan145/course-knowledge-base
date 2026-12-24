---
id: "mathai--22"
title: "Kỳ vọng, phương sai, phân phối thường gặp và quan hệ giữa các biến"
description: "Tính và diễn giải kỳ vọng, phương sai, phân phối quen thuộc cùng mối liên hệ giữa các biến."
order: 2
duration: 28
difficulty: beginner
language: vi
tags: ["xac-suat", "ky-vong", "phuong-sai", "phan-phoi"]
objectives:
  - "Giải thích và tính kỳ vọng, phương sai, độ lệch chuẩn của biến ngẫu nhiên rời rạc."
  - "So sánh một số phân phối xác suất qua điều kiện sử dụng."
  - "Vận dụng hiệp phương sai và tương quan để mô tả chiều liên hệ."
  - "Phân biệt liên hệ thống kê với quan hệ nhân quả."
prerequisites:
  - "Bài trước: Bài toán đếm có ràng buộc, xác suất nhiều bước và biến ngẫu nhiên"
assessment: true
---

# Kỳ vọng, phương sai, phân phối thường gặp và quan hệ giữa các biến

> [!SUMMARY] Tóm tắt nhanh
> Kỳ vọng mô tả trung bình dài hạn, phương sai mô tả độ phân tán, còn hiệp phương sai và tương quan mô tả cách hai biến cùng thay đổi. Những khái niệm này giúp tóm tắt dữ liệu và chọn mô hình xác suất phù hợp.

## 1. Tổng quan

Một xác suất riêng lẻ thường chưa đủ để hiểu dữ liệu. Ta có thể cần biết số đơn hàng trung bình mỗi ngày và mức dao động quanh mức đó. Bài này nối biến ngẫu nhiên với các đại lượng tóm tắt và một số phân phối thường gặp. Phần cuối giới thiệu cách mô tả quan hệ giữa hai biến trước khi đi sâu vào tương quan, nhân quả và dữ liệu thực tế ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích và tính kỳ vọng, phương sai, độ lệch chuẩn của biến ngẫu nhiên rời rạc.
- [ ] So sánh một số phân phối xác suất qua điều kiện sử dụng.
- [ ] Vận dụng hiệp phương sai và tương quan để mô tả chiều liên hệ.
- [ ] Phân biệt liên hệ thống kê với quan hệ nhân quả.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Bài toán đếm có ràng buộc, xác suất nhiều bước và biến ngẫu nhiên](./01-bai-toan-dem-co-rang-buoc-xac-suat-nhieu-buoc-va.md). Nhớ rằng biến ngẫu nhiên gán một con số cho kết quả phép thử; phân phối liệt kê giá trị cùng xác suất của chúng. Tổng xác suất bằng $1$.

## 4. Thử đoán trước

1. Kỳ vọng của một lần gieo xúc xắc công bằng có phải là một mặt có thể xuất hiện không?
2. Hai tập dữ liệu cùng trung bình nhưng khác phương sai khác nhau thế nào?
3. Tương quan dương có đủ để kết luận nhân quả không?

## 5. Kiến thức cốt lõi

### 5.1. Kỳ vọng

**Expected value** (kỳ vọng), ký hiệu $E[X]$ hoặc $mu$, là trung bình dài hạn khi phép thử lặp lại trong điều kiện tương tự. Với biến rời rạc:
$$E[X]=sum_x xP(X=x).$$
Mỗi giá trị được cân theo xác suất. Kỳ vọng có thể không phải kết quả có thể quan sát. Ví dụ minh họa: xúc xắc công bằng có kỳ vọng $(1+2+3+4+5+6)/6=3{,}5$ tính tay, dù không mặt nào ghi 3,5.

### 5.2. Phương sai và độ lệch chuẩn

**Variance** (phương sai), ký hiệu $Var(X)$ hoặc $sigma^2$, đo độ phân tán quanh trung bình:
$$Var(X)=E[(X-mu)^2]=E[X^2]-mu^2.$$
Bình phương làm độ lệch âm và dương không triệt tiêu. **Standard deviation** (độ lệch chuẩn) là $sigma=sqrt{Var(X)}$, có cùng đơn vị với dữ liệu. Phương sai không âm; bằng $0$ khi biến luôn cố định.

### 5.3. Phân phối thường gặp

| Phân phối | Khi phù hợp | Kỳ vọng | Phương sai |
|---|---|---:|---:|
| Bernoulli$(p)$ | Một lần thử thành công hoặc thất bại | $p$ | $p(1-p)$ |
| Nhị thức $(n,p)$ | Đếm thành công trong $n$ lần độc lập, cùng xác suất | $np$ | $np(1-p)$ |
| Poisson$(lambda)$ | Đếm sự kiện trong khoảng có cường độ ổn định | $lambda$ | $lambda$ |
| Đều rời rạc trên $a,ldots,b$ | Các giá trị nguyên có xác suất bằng nhau | $(a+b)/2$ | $((b-a+1)^2-1)/12$ |
| Chuẩn $(mu,sigma^2)$ | Đại lượng liên tục có dạng chuông đối xứng | $mu$ | $sigma^2$ |

Nhị thức yêu cầu số lần thử cố định, độc lập và cùng xác suất. Poisson mô hình số lần xảy ra trong khoảng, thường với sự kiện tương đối hiếm và độc lập. Phân phối chuẩn liên tục nên xác suất tại một điểm chính xác bằng $0$; ta tính xác suất trên khoảng.

### 5.4. Hai biến cùng thay đổi

**Covariance** (hiệp phương sai) là $Cov(X,Y)=E[(X-E[X])(Y-E[Y])]$. Dấu dương gợi ý hai biến thường lệch cùng chiều quanh trung bình; dấu âm gợi ý chúng lệch ngược chiều. Độ lớn phụ thuộc đơn vị đo.

**Correlation** (tương quan) chuẩn hóa hiệp phương sai:
$$Corr(X,Y)=\frac{Cov(X,Y)}{sigma_Xsigma_Y}.$$
Khi hai độ lệch chuẩn khác $0$, tương quan nằm trong $[-1,1]$. Dấu chỉ chiều liên hệ tuyến tính; độ lớn cho biết mức chặt của xu hướng tuyến tính. Tương quan gần $0$ vẫn có thể đi cùng quan hệ phi tuyến.

### 5.5. Liên hệ và nhân quả

Hai biến có thể cùng biến động vì yếu tố thứ ba, cách chọn mẫu hoặc ngẫu nhiên. Muốn kết luận nhân quả cần thiết kế và lập luận xử lý nhiễu, thường dựa vào thử nghiệm có kiểm soát hoặc phương pháp phù hợp. Một hệ số tương quan tự nó không chứng minh cơ chế gây ra.

### 5.6. Kết nối với trị riêng

**Eigenvalue** (trị riêng) $lambda$ và **eigenvector** (vector riêng) khác vector không $v$ thỏa $Av=lambda v$. Vector riêng giữ nguyên phương dưới phép biến đổi $A$, còn trị riêng cho biết hệ số co giãn có dấu. Từ $(A-lambda I)v=0$, muốn có nghiệm khác không cần $det(A-lambda I)=0$. Trị riêng có thể bằng $0$, nhưng vector riêng không thể bằng vector không. Nếu $A$ có trị riêng $0$, $A$ không khả nghịch. Tổng trị riêng tính cả bội bằng tổng phần tử đường chéo chính, gọi là vết. Ma trận thực đối xứng có mọi trị riêng là số thực.

Cách tìm: lập $A-lambda I$, giải phương trình định thức bằng $0$, rồi thay từng trị riêng vào $(A-lambda I)v=0$ để tìm vector riêng. Ví dụ minh họa: ma trận đường chéo với phần tử $2,3$ có trị riêng $2,3$, tổng bằng vết $5$.

## 6. Giải thích chi tiết

Kỳ vọng hữu ích khi quan tâm kết quả trung bình qua nhiều lần. Nhưng trung bình không cho biết mức rủi ro: hai quy trình có cùng kỳ vọng vẫn có thể dao động khác nhau. Phương sai và độ lệch chuẩn bổ sung thông tin đó.

> [!TIP] Tính nhanh
> Với bảng phân phối ngắn, tính $E[X]$ và $E[X^2]$ rồi dùng $Var(X)=E[X^2]-E[X]^2$.

> [!WARNING] Kiểm tra giả định
> Công thức nhị thức không phù hợp nếu các lần thử phụ thuộc nhau hoặc xác suất thành công thay đổi. Hãy kiểm tra cấu trúc phép thử trước khi áp dụng.

Hiệp phương sai giữ đơn vị tích của hai biến; tương quan không có đơn vị nên dễ so sánh. Tuy vậy, tương quan có thể bị điểm ngoại lệ ảnh hưởng và chỉ tóm tắt xu hướng tuyến tính. Nên xem biểu đồ phân tán và bối cảnh thu thập dữ liệu.

Kỳ vọng tuyến tính: $E[aX+b]=aE[X]+b$. Với hai biến, $Var(X+Y)=Var(X)+Var(Y)+2Cov(X,Y)$. Độc lập kéo theo hiệp phương sai bằng $0$, nhưng hiệp phương sai bằng $0$ không luôn kéo theo độc lập. Với mẫu, phương sai mẫu thường chia cho $n-1$ để ước lượng không chệch phương sai tổng thể; phương sai mô tả chính tập dữ liệu có thể chia cho $n$.

## 7. Ví dụ minh họa

Giả sử trò chơi cho $X=0$ với xác suất $1/2$ và $X=2$ với xác suất $1/2$. Tìm trung bình và độ dao động.

1. $E[X]=0(1/2)+2(1/2)=1$.
2. $E[X^2]=0^2(1/2)+2^2(1/2)=2$.
3. $Var(X)=2-1^2=1$, nên độ lệch chuẩn bằng $1$.

Trung bình là $1$, dù kết quả một lượt chỉ có thể là $0$ hoặc $2$. Kỳ vọng là trung bình xác suất, không phải lời hứa về lượt tiếp theo.

## 8. Thực hành

Giả sử số yêu cầu trong một khoảng được mô hình hóa Poisson với $lambda=2$. Tính kỳ vọng, phương sai và nêu một giả định của mô hình.

- [ ] Nêu kỳ vọng.
- [ ] Nêu phương sai.
- [ ] Nêu một giả định.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với Poisson$(lambda)$, kỳ vọng và phương sai đều bằng $lambda$, nên cả hai bằng $2$ theo phép tính từ tham số đề bài. Mô hình giả định cường độ trung bình ổn định trong khoảng và các lần xảy ra độc lập tương đối.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kỳ vọng với kết quả chắc chắn** — kỳ vọng là trung bình dài hạn, không nhất thiết xuất hiện trong một lượt.
- **Nhầm phương sai với độ lệch chuẩn** — phương sai có đơn vị bình phương, độ lệch chuẩn có đơn vị gốc.
- **Nhầm tương quan bằng không với độc lập** — phụ thuộc phi tuyến vẫn có thể tồn tại.
- **Nhầm tương quan với nhân quả** — đồng biến chưa chứng minh cơ chế gây ra.

## 10. Giải thích bằng lời của bạn

1. Giải thích kỳ vọng bằng một tình huống ngẫu nhiên.
2. Vì sao phương sai bình phương độ lệch?
3. Khi nào nhị thức phù hợp hơn Poisson?
4. Vì sao tương quan không chứng minh nhân quả?

## 11. Câu hỏi ôn tập

### Câu 1

Biến $X$ nhận $0$ và $2$, mỗi giá trị xác suất $1/2$. Kỳ vọng bằng bao nhiêu?

A. $0$  
B. $1$  
C. $2$  
D. $4$  

**Đáp án:** B. **Giải thích:** $0(1/2)+2(1/2)=1$.

### Câu 2

Một biến có $E[X]=3$ và $E[X^2]=11$. Phương sai bằng bao nhiêu?

A. $2$  
B. $8$  
C. $11$  
D. $20$  

**Đáp án:** A. **Giải thích:** $Var(X)=11-3^2=2$.

### Câu 3

Một phép thử độc lập được lặp cố định $n$ lần, cùng xác suất thành công $p$. Phân phối nào mô hình hóa số thành công?

A. Chuẩn  
B. Poisson  
C. Nhị thức  
D. Đều liên tục  

**Đáp án:** C. **Giải thích:** Số lần thành công trong $n$ phép thử Bernoulli độc lập cùng xác suất tuân theo phân phối nhị thức.

### Câu 4

Đúng hay sai: Nếu hai biến có tương quan bằng $0$, chúng chắc chắn độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan bằng $0$ loại trừ xu hướng tuyến tính, không loại trừ mọi dạng phụ thuộc.

### Câu 5

Chọn tất cả phát biểu đúng về trị riêng và vector riêng (chọn nhiều).

A. Vector riêng phải khác vector không.  
B. Trị riêng bằng $0$ khiến ma trận không khả nghịch.  
C. Ma trận thực đối xứng có thể có trị riêng phức.  
D. Tổng trị riêng tính cả bội bằng vết ma trận.  

**Đáp án:** A, B, D. **Giải thích:** Vector riêng khác không; trị riêng $0$ làm định thức bằng $0$; tổng trị riêng bằng vết. Ma trận thực đối xứng chỉ có trị riêng thực.

### Câu 6

Giả sử ma trận thực đối xứng có hai trị riêng $1$ và $4$. Vết ma trận bằng bao nhiêu?

A. $-3$  
B. $1$  
C. $4$  
D. $5$  

**Đáp án:** D. **Giải thích:** Vết bằng tổng trị riêng tính cả bội, nên là $1+4=5$.

### Câu 7

Vì sao tương quan cao giữa hai đại lượng không tự chứng minh đại lượng này gây ra đại lượng kia?

**Đáp án:** Một yếu tố thứ ba có thể ảnh hưởng đến cả hai, hoặc dữ liệu có thể chịu sai lệch chọn mẫu. Tương quan mô tả sự đồng biến, không tự xác lập cơ chế nhân quả.

## 12. Tóm tắt kiến thức

- Kỳ vọng là trung bình xác suất có trọng số, không nhất thiết là kết quả quan sát được.
- Phương sai đo độ phân tán bình phương; độ lệch chuẩn ở đơn vị gốc.
- Chọn phân phối từ cấu trúc phép thử và giả định.
- Hiệp phương sai cho chiều liên hệ; tương quan chuẩn hóa liên hệ tuyến tính.
- Liên hệ thống kê không đủ để kết luận nhân quả.
- Trị riêng liên hệ với phép biến đổi tuyến tính; tổng trị riêng bằng vết.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Kỳ vọng, phương sai và các phân phối xác suất cơ bản.
- Hiệp phương sai, tương quan và trị riêng của ma trận.

## 14. Bài học tiếp theo

Tiếp tục với [Tương quan, nhân quả và dữ liệu thực tế](./03-tuong-quan-nhan-qua-va-du-lieu-thuc-te.md) để luyện diễn giải quan hệ trong dữ liệu và tránh kết luận nhân quả vội vàng.
