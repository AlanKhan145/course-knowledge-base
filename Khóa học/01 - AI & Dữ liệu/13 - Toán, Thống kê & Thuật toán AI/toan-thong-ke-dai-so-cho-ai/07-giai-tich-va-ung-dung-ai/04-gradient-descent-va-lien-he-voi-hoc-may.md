---
id: "mathai--31"
title: "Gradient descent và liên hệ với học máy"
description: "Giải thích và vận dụng gradient descent để giảm hàm mất mát, đồng thời nhận biết vai trò của tốc độ học, chuẩn hóa và biểu diễn ma trận."
order: 4
duration: 28
difficulty: beginner
language: vi
tags: ["giai-tich", "hoc-may", "toi-uu-hoa", "dai-so-tuyen-tinh"]
objectives:
  - "Giải thích hàm mất mát, gradient và quy tắc cập nhật tham số trong gradient descent."
  - "Tính một bước cập nhật tham số bằng đạo hàm và tốc độ học cho mô hình đơn giản."
  - "So sánh ảnh hưởng của tốc độ học và chuẩn hóa đặc trưng đến quá trình tối ưu."
  - "Mô tả hội tụ, cực tiểu địa phương và vai trò của đại số tuyến tính trong học máy."
prerequisites:
  - "Tích phân và kỳ vọng liên tục"
assessment: true
---

# Gradient descent và liên hệ với học máy

> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách điều chỉnh tham số mô hình để làm nhỏ sai số dự đoán. Gradient descent là cầu nối giữa đạo hàm, đại số tuyến tính và quá trình huấn luyện nhiều mô hình học máy.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một mô hình học máy nhận dữ liệu đầu vào, tạo dự đoán rồi so sánh dự đoán với kết quả mong muốn. Ta cần một cách định lượng mức sai lệch và một quy tắc sửa các tham số của mô hình. Đạo hàm cho biết hướng hàm số tăng nhanh nhất; đi ngược hướng đó thường giúp giảm sai số. Bài này kết nối kiến thức đạo hàm trong [Hàm, giới hạn và đạo hàm](./02-ham-gioi-han-va-dao-ham.md) với biểu diễn dữ liệu bằng vector, ma trận và bài toán tối ưu.

## 2. Mục tiêu học tập

- [ ] Giải thích hàm mất mát, gradient và quy tắc cập nhật tham số trong gradient descent.
- [ ] Tính một bước cập nhật tham số bằng đạo hàm và tốc độ học cho mô hình đơn giản.
- [ ] So sánh ảnh hưởng của tốc độ học và chuẩn hóa đặc trưng đến quá trình tối ưu.
- [ ] Mô tả hội tụ, cực tiểu địa phương và vai trò của đại số tuyến tính trong học máy.

## 3. Kiến thức cần chuẩn bị

Đọc [Tích phân và kỳ vọng liên tục](./03-tich-phan-va-ky-vong-lien-tuc.md) trước bài này. Hãy nhớ rằng đạo hàm đo tốc độ thay đổi cục bộ và dấu của đạo hàm cho biết chiều tăng hoặc giảm của hàm một biến. Với nhiều tham số, ta gom các đạo hàm riêng thành một vector gọi là gradient.

## 4. Thử đoán trước

1. Nếu sai số đang tăng khi tham số tăng, nên sửa tham số theo chiều nào để sai số giảm?
2. Tốc độ học quá lớn có thể gây ra điều gì?
3. Vì sao các đặc trưng có thang đo rất khác nhau có thể làm việc tối ưu khó hơn?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình, tham số và hàm mất mát

**Model** (mô hình) là quy tắc biến đầu vào thành dự đoán. Trong hồi quy tuyến tính đơn giản, nếu đầu vào là $x$, ta dự đoán $hat y=wx+b$. Hai số $w$ và $b$ là **parameters** (tham số) cần học: $w$ điều chỉnh độ dốc, còn $b$ điều chỉnh điểm cắt.

**Loss function** (hàm mất mát) đo mức dự đoán lệch khỏi mục tiêu. Với một điểm dữ liệu, mất mát bình phương là $L(w,b)=\frac{1}{2}(\hat y-y)^2$. Với nhiều điểm, thường lấy trung bình các mất mát. Hệ số $1/2$ giúp đạo hàm gọn hơn; nó không đổi vị trí nhỏ nhất của hàm.

### 5.2. Gradient chỉ hướng tăng

**Gradient** (gradient, hay vector đạo hàm riêng) gom độ nhạy của hàm theo từng tham số. Với hàm mất mát $L(w,b)$, ta có $\nabla L=(\partial L/\partial w,\partial L/\partial b)$. Mỗi thành phần cho biết nếu chỉ thay đổi tham số tương ứng một lượng nhỏ thì mất mát đổi ra sao.

Để giảm hàm, ta bước ngược chiều gradient. **Gradient descent** (hạ gradient) lặp lại thao tác này: tính gradient tại tham số hiện tại, rồi cập nhật tham số. Với vector tham số $\theta$, quy tắc là $\theta_{mới}=\theta_{cũ}-\eta\nabla L(\theta_{cũ})$.

### 5.3. Tốc độ học và cập nhật

**Learning rate** (tốc độ học, ký hiệu $\eta$) quyết định độ dài bước cập nhật. Giá trị nhỏ thường tạo bước thận trọng nhưng cần nhiều vòng lặp hơn; giá trị lớn có thể đi qua điểm tốt, dao động hoặc làm mất mát tăng. Không có một giá trị phù hợp cho mọi bài toán.

| Lựa chọn tốc độ học | Hành vi có thể gặp | Điều cần quan sát |
|---|---|---|
| Quá nhỏ | Tiến bộ chậm | Mất mát giảm nhưng rất ít qua từng bước |
| Vừa phải | Tiến về vùng mất mát thấp | Mất mát giảm ổn định |
| Quá lớn | Vượt qua vùng tốt hoặc dao động | Mất mát không giảm ổn định, thậm chí tăng |

### 5.4. Quy trình huấn luyện

**Training** (huấn luyện) là quá trình tìm tham số từ dữ liệu. Một vòng lặp tổng quát:

```mermaid
flowchart LR
    A["Dữ liệu và tham số"] --> B["Tạo dự đoán"]
    B --> C["Tính hàm mất mát"]
    C --> D["Tính gradient"]
    D --> E["Cập nhật tham số"]
    E --> B
```

Có thể dừng khi mất mát thay đổi rất ít, gradient đủ nhỏ, hoặc đạt giới hạn số bước đã đặt. Việc dừng không tự chứng minh rằng ta đã tìm được nghiệm tốt nhất toàn cục.

### 5.5. Đại số tuyến tính trong biểu diễn mô hình

Với nhiều đặc trưng, một dự đoán tuyến tính có dạng $\hat y=\mathbf{x}^{T}\mathbf{w}+b$. Nếu gom $n$ hàng dữ liệu vào ma trận $X$, các dự đoán viết gọn thành $\hat{\mathbf{y}}=X\mathbf{w}+b\mathbf{1}$. Vector và ma trận giúp biểu diễn nhiều phép tính cùng lúc; gradient theo vector tham số chỉ ra cần điều chỉnh từng trọng số theo hướng nào.

## 6. Giải thích chi tiết

Giả sử mô hình dự đoán chiều cao cây từ số tuần chăm sóc. Nếu dự đoán thấp hơn giá trị quan sát, mất mát bình phương lớn hơn khi chênh lệch lớn. Với nhiều quan sát, tổng hợp mất mát thành một hàm của tham số cho phép ta đặt câu hỏi: tham số nào làm sai số trung bình thấp? Gradient trả lời câu hỏi cục bộ về hướng thay đổi, chứ không tự cho biết giá trị tham số tối ưu ngay lập tức.

**Convergence** (hội tụ) mô tả việc các lần cập nhật tiến tới một vùng ổn định, chẳng hạn tham số thay đổi rất ít hoặc hàm mất mát gần như không giảm thêm. Với hàm lồi trơn trong điều kiện phù hợp, thuật toán có thể tiến về cực tiểu toàn cục. Nhưng hàm mất mát của mô hình phức tạp có thể không lồi; thuật toán có thể dừng ở **local minimum** (cực tiểu địa phương), nơi các điểm lân cận có mất mát cao hơn nhưng vẫn còn điểm xa hơn tốt hơn.

> [!TIP] Theo dõi mất mát
> Ghi nhận giá trị hàm mất mát qua các vòng lặp giúp phát hiện bước cập nhật đang có ích hay gây dao động. Mất mát giảm trên dữ liệu huấn luyện cũng chưa đảm bảo mô hình dự đoán tốt trên dữ liệu chưa dùng để huấn luyện.

**Feature scaling** (chuẩn hóa hoặc co giãn đặc trưng) đưa các đặc trưng về thang đo dễ so sánh, chẳng hạn bằng cách trừ trung bình rồi chia độ lệch chuẩn khi các đại lượng này được tính trên tập huấn luyện. Nếu một đặc trưng đo bằng đơn vị rất lớn còn đặc trưng khác rất nhỏ, đường đồng mức của mất mát có thể kéo dài và gradient descent zigzag, khó chọn tốc độ học phù hợp. Chuẩn hóa cải thiện hình dạng bài toán trong nhiều trường hợp nhưng không đảm bảo giải quyết mọi vấn đề; cần áp dụng phép biến đổi đã khớp trên tập huấn luyện cho dữ liệu kiểm tra để tránh rò rỉ thông tin.

> [!WARNING] Bước quá lớn
> Khi tốc độ học quá lớn, phép cập nhật có thể nhảy qua vùng có mất mát thấp lặp đi lặp lại. Nếu mất mát tăng mạnh hoặc trở nên không ổn định, cần xem lại tốc độ học, thang đo đặc trưng và cách tính gradient.

Gradient descent cũng không thay thế việc xây dựng dữ liệu và chọn mô hình. Mất mát chỉ phản ánh mục tiêu được mã hóa; nếu mục tiêu không phù hợp, tối ưu tốt vẫn có thể tạo dự đoán không hữu ích. Ngoài ra, thuật toán có thể nhạy với khởi tạo tham số, nhiễu dữ liệu và lựa chọn cách lấy mẫu.

## 7. Ví dụ minh họa

Giả sử chỉ có một đầu vào $x=2$ và mục tiêu $y=5$. Mô hình $\hat y=wx$ có mất mát $L(w)=\frac{1}{2}(2w-5)^2$. Ta bắt đầu tại $w=1$ và chọn tốc độ học $\eta=0.1$.

1. Dự đoán hiện tại là $\hat y=1\cdot2=2$; sai lệch dự đoán so với mục tiêu là $2-5=-3$.
2. Theo quy tắc dây chuyền, $L'(w)=(2w-5)\cdot2$. Tại $w=1$, gradient bằng $-6$.
3. Cập nhật: $w_{mới}=1-0.1(-6)=1.6$. Dấu âm khiến ta tăng $w$, phù hợp vì dự đoán đang thấp.
4. Dự đoán sau cập nhật là $3.2$; mất mát giảm từ tính tay $\frac12(2-5)^2=4.5$ xuống tính tay $\frac12(3.2-5)^2=1.62$.

Một bước đã giảm sai số, nhưng chưa đến nghiệm $w=2.5$. Ta tiếp tục tính gradient và cập nhật cho đến khi thỏa điều kiện dừng phù hợp.

## 8. Thực hành

Giả sử mô hình $\hat y=wx$ có một quan sát $x=1$, $y=3$, mất mát $L(w)=\frac12(w-3)^2$, tham số ban đầu $w=0$ và tốc độ học $\eta=0.2$. Tự tính gradient, tham số sau một bước và so sánh mất mát trước với sau.

- [ ] Tính $L'(w)$ và thay $w=0$ để tìm gradient.
- [ ] Áp dụng $w_{mới}=w_{cũ}-\eta L'(w_{cũ})$.
- [ ] Tính hai giá trị mất mát bằng phép tính tay.
- [ ] Giải thích dấu của gradient khiến tham số thay đổi theo chiều nào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đạo hàm là $L'(w)=w-3$, nên tại $w=0$ gradient bằng $-3$. Cập nhật được $w_{mới}=0-0.2(-3)=0.6$. Mất mát ban đầu là tính tay $\frac12(0-3)^2=4.5$; sau cập nhật là tính tay $\frac12(0.6-3)^2=2.88$. Mất mát giảm, và gradient âm đã đẩy $w$ tăng về phía 3.

</details>

## 9. Những lỗi thường gặp

- **Nhầm gradient với hướng giảm** — gradient chỉ hướng tăng nhanh nhất; muốn giảm hàm thì đi ngược chiều gradient.
- **Nhầm tốc độ học với số vòng lặp** — tốc độ học quyết định độ dài mỗi bước, còn số vòng lặp quyết định số lần cập nhật.
- **Nhầm hội tụ với tối ưu toàn cục** — ổn định cục bộ không đảm bảo đã tìm được nghiệm tốt nhất trên toàn miền.
- **Nhầm chuẩn hóa với thay đổi nhãn** — chuẩn hóa biến đổi thang đo đặc trưng đầu vào; mục tiêu dự đoán không tự đổi theo phép đó.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao cần một hàm mất mát trước khi điều chỉnh tham số.
2. Hãy mô tả gradient như thông tin chỉ đường cho một bước cập nhật.
3. Hãy nêu điều có thể xảy ra nếu tốc độ học quá nhỏ hoặc quá lớn.
4. Hãy giải thích chuẩn hóa đặc trưng và một vai trò của vector, ma trận trong mô hình.

## 11. Câu hỏi ôn tập

### Câu 1

Trong mô hình $\hat y=wx+b$, $w$ và $b$ có vai trò gì?

A. Là các tham số mô hình được điều chỉnh khi huấn luyện  
B. Là các nhãn luôn được giữ nguyên trong mọi phép tính  
C. Là số vòng lặp và tốc độ học của thuật toán  
D. Là hai loại hàm mất mát không liên quan đến dự đoán  

**Đáp án:** A. **Giải thích:** $w$ và $b$ xác định dự đoán và có thể được điều chỉnh; các lựa chọn còn lại nhầm chúng với nhãn, siêu tham số hoặc hàm mất mát.

### Câu 2

Gradient của hàm mất mát tại một điểm chủ yếu cung cấp thông tin nào?

A. Số lượng dữ liệu còn thiếu trong tập huấn luyện  
B. Hướng hàm tăng nhanh nhất và độ nhạy theo các tham số  
C. Giá trị chính xác của nghiệm toàn cục trong mọi bài toán  
D. Tỷ lệ dự đoán đúng trên dữ liệu chưa quan sát  

**Đáp án:** B. **Giải thích:** Gradient gồm các đạo hàm riêng và mô tả hướng tăng cục bộ; nó không đảm bảo cho biết nghiệm toàn cục hay hiệu năng kiểm tra.

### Câu 3

Nếu tốc độ học quá lớn, điều gì có thể xảy ra?

A. Mọi điểm dữ liệu lập tức trở thành nhãn đúng  
B. Gradient tự động bằng không ở bước đầu tiên  
C. Các bước cập nhật vượt qua vùng tốt và làm mất mát dao động  
D. Mô hình không còn cần hàm mất mát  

**Đáp án:** C. **Giải thích:** Bước quá dài có thể đi qua vùng mất mát thấp và gây dao động hoặc tăng mất mát; các lựa chọn kia không phải hệ quả của tốc độ học.

### Câu 4

Vì sao chuẩn hóa đặc trưng có thể giúp gradient descent?

A. Nó đảm bảo mọi mô hình đạt cực tiểu toàn cục  
B. Nó loại bỏ nhu cầu chọn tốc độ học  
C. Nó biến mọi biến đầu vào thành nhãn phân loại  
D. Nó giúp các thang đo đặc trưng cân đối hơn, thường làm bước tối ưu dễ kiểm soát  

**Đáp án:** D. **Giải thích:** Thang đo gần nhau hơn thường cải thiện hình dạng bài toán tối ưu; chuẩn hóa không đảm bảo cực tiểu toàn cục hay bỏ được các lựa chọn khác.

### Câu 5

Đâu là các nhận định đúng về gradient descent (chọn nhiều)?

A. Mỗi bước dùng gradient tại tham số hiện tại để cập nhật tham số  
B. Thuật toán luôn tìm được cực tiểu toàn cục với mọi hàm mất mát  
C. Tốc độ học ảnh hưởng độ dài của bước cập nhật  
D. Mất mát huấn luyện thấp tự chứng minh mô hình tổng quát tốt  

**Đáp án:** A, C. **Giải thích:** Cập nhật dùng gradient hiện tại và tốc độ học quyết định độ dài bước; hàm không lồi có thể có cực tiểu địa phương, còn mất mát huấn luyện không đủ đánh giá tổng quát.

### Câu 6

Đúng hay sai: nếu gradient bằng không tại một điểm thì điểm đó chắc chắn là cực tiểu toàn cục.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Gradient bằng không có thể ứng với cực đại, điểm yên ngựa hoặc cực tiểu địa phương; chưa chắc là cực tiểu toàn cục.

### Câu 7

Giải thích ngắn gọn mối liên hệ giữa đại số tuyến tính và gradient descent trong mô hình có nhiều đặc trưng.

**Đáp án:** Đại số tuyến tính biểu diễn dữ liệu bằng ma trận và trọng số bằng vector để tính nhiều dự đoán gọn. Gradient theo vector tham số cho biết cần điều chỉnh từng trọng số theo hướng nào để giảm hàm mất mát.

## 12. Tóm tắt kiến thức

- Hàm mất mát định lượng sai lệch giữa dự đoán và mục tiêu; tham số quyết định đầu ra mô hình.
- Gradient gom đạo hàm riêng và chỉ hướng tăng cục bộ; cập nhật đi ngược hướng gradient.
- Tốc độ học quyết định độ dài bước, nên quá nhỏ làm chậm còn quá lớn có thể gây dao động.
- Hội tụ là ổn định theo tiêu chí dừng, không đồng nghĩa chắc chắn đạt cực tiểu toàn cục.
- Chuẩn hóa đặc trưng có thể làm tối ưu dễ kiểm soát hơn; vector và ma trận giúp mô tả mô hình nhiều đặc trưng.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Essential Math for Data Science
- Giải tích nhiều biến và tối ưu hóa số
- Đại số tuyến tính ứng dụng

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Giải tích và cầu nối tới học máy](./05-on-tap-giai-tich-va-cau-noi-toi-hoc-may.md) để củng cố đạo hàm, tích phân và cách tối ưu tham số trong cùng một mạch kiến thức.
