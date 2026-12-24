---
id: "toan-hoc-may--32"
title: "Tối ưu có ràng buộc và nhân tử Lagrange"
description: "Mô hình hóa ràng buộc, lập Lagrangian và dùng đối ngẫu để phân tích nghiệm tối ưu."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["toi-uu", "rang-buoc", "lagrange", "doi-ngau"]
objectives:
  - "Giải thích miền khả thi và mô hình tối ưu có ràng buộc."
  - "Lập Lagrangian cho ràng buộc bất đẳng thức và đẳng thức."
  - "So sánh bài toán gốc, bài toán đối ngẫu và đối ngẫu yếu."
  - "Vận dụng điều kiện dừng để tìm nghiệm trong ví dụ một biến."
prerequisites:
  - "Kích thước bước, hội tụ và các biến thể giảm gradient"
assessment: true
---

# Tối ưu có ràng buộc và nhân tử Lagrange
> [!SUMMARY] Tóm tắt nhanh
> Khi nghiệm phải thỏa điều kiện như giới hạn tài nguyên, ta tối ưu trên miền khả thi thay vì toàn bộ không gian. Lagrangian đưa ràng buộc vào một hàm có trọng số, mở đường cho phân tích đối ngẫu.

## 1. Tổng quan
Ở các bài trước, ta tìm điểm làm hàm mục tiêu nhỏ nhất bằng gradient descent và xem xét ảnh hưởng của kích thước bước. Trong nhiều bài toán thực tế, nghiệm còn phải tuân theo giới hạn: chẳng hạn một tham số không âm hoặc tổng phân bổ phải bằng một. Các giới hạn đó tạo thành miền khả thi, và nghiệm tốt nhất có thể nằm ở biên thay vì tại điểm dừng tự do. Bài này trình bày cách viết ràng buộc, lập Lagrangian và hiểu mối liên hệ giữa bài toán gốc và bài toán đối ngẫu.

## 2. Mục tiêu học tập
- [ ] Giải thích miền khả thi và mô hình tối ưu có ràng buộc.
- [ ] Lập Lagrangian cho ràng buộc bất đẳng thức và đẳng thức.
- [ ] So sánh bài toán gốc, bài toán đối ngẫu và đối ngẫu yếu.
- [ ] Vận dụng điều kiện dừng để tìm nghiệm trong ví dụ một biến.

## 3. Kiến thức cần chuẩn bị
Ôn bài [Kích thước bước, hội tụ và các biến thể giảm gradient](./02-kich-thuoc-buoc-hoi-tu-va-cac-bien-the-giam-gradient.md). Cần nhớ gradient bằng không là điều kiện cần thường dùng cho điểm dừng bên trong miền; nó không tự đảm bảo đó là cực tiểu. Cũng cần phân biệt hàm mục tiêu cần tối ưu với các điều kiện mà nghiệm phải thỏa.

## 4. Thử đoán trước
1. Nếu nghiệm tối ưu không ràng buộc vi phạm giới hạn, nghiệm có ràng buộc có thể nằm ở đâu?
2. Vì sao hệ số nhân của một bất đẳng thức thường phải không âm?
3. Với điều kiện tổng hai biến bằng một, ta có thể biểu diễn điều kiện đó bằng những bất đẳng thức nào?

## 5. Kiến thức cốt lõi

### 5.1. Miền khả thi và bài toán có ràng buộc
Một bài toán không ràng buộc có dạng $\min_{x\in\mathbb{R}^D} f(x)$, trong đó $f$ là hàm mục tiêu. Khi thêm các hàm ràng buộc $g_i: \mathbb{R}^D\to\mathbb{R}$, bài toán thường viết:

$$\min_x f(x) \quad \text{với điều kiện } g_i(x)\le 0,\ i=1,\ldots,m.$$

Miền khả thi là tập tất cả $x$ thỏa mọi điều kiện. Chỉ các điểm trong tập này mới được xem là nghiệm hợp lệ. Hàm mục tiêu và ràng buộc nói chung có thể không lồi; khi đó bài toán có thể có nhiều cực tiểu địa phương và không có bảo đảm tìm được cực tiểu toàn cục. Ví dụ hình học quen thuộc là giới hạn hộp $-1\le x_1\le1$ và $-1\le x_2\le1$: dù cực tiểu tự do nằm ngoài hộp, nghiệm hợp lệ phải ở trong hộp hoặc trên biên của hộp.

### 5.2. Hàm chỉ thị và Lagrangian
Một cách mã hóa ràng buộc là cộng hàm chỉ thị: giá trị bằng 0 khi $g_i(x)\le0$ và bằng vô hạn khi vi phạm. Tối thiểu hóa hàm mới giữ nguyên nghiệm hợp lệ, nhưng mức phạt vô hạn làm việc tối ưu khó xử lý.

Thay vào đó, gắn với mỗi bất đẳng thức một **Lagrange multiplier** (nhân tử Lagrange) $\lambda_i\ge0$, rồi lập **Lagrangian** (hàm Lagrange):

$$\mathcal{L}(x,\lambda)=f(x)+\sum_{i=1}^m\lambda_i g_i(x)=f(x)+\lambda^\top g(x).$$

Nếu $x$ vi phạm một ràng buộc, $g_i(x)>0$, số hạng tương ứng làm tăng hàm khi $\lambda_i>0$. Nếu ràng buộc đang thỏa nghiêm ngặt thì số hạng có thể âm; vì vậy Lagrangian không phải một mức phạt luôn không âm tại từng điểm. Vai trò của nó là tạo ra cận và điều kiện tối ưu trong bài toán đối ngẫu.

### 5.3. Bài toán gốc và bài toán đối ngẫu
Bài toán ban đầu theo biến $x$ gọi là **primal problem** (bài toán gốc). Với mỗi $\lambda\ge0$, định nghĩa hàm đối ngẫu $D(\lambda)=\inf_x\mathcal{L}(x,\lambda)$; nếu cực tiểu đạt được, có thể viết $\min_x$. **Lagrangian dual problem** (bài toán đối ngẫu Lagrange) là $\max_{\lambda\ge0}D(\lambda)$.

| Đặc điểm | Bài toán gốc | Bài toán đối ngẫu |
|---|---|---|
| Biến tối ưu | $x$ | $\lambda$ |
| Mục tiêu | Tối thiểu $f(x)$ | Tối đa $D(\lambda)$ |
| Điều kiện | $g_i(x)\le0$ | $\lambda_i\ge0$ |
| Cách đọc | Tìm nghiệm hợp lệ tốt nhất | Tìm cận dưới tốt nhất từ Lagrangian |

Sơ đồ quan hệ:

```mermaid
flowchart LR
A["Hàm mục tiêu và ràng buộc"] --> B["Lagrangian theo x và lambda"]
B --> C["Lấy infimum theo x"]
C --> D["Tối đa hóa D(lambda) với lambda không âm"]
```

### 5.4. Đối ngẫu yếu và tính lõm
**Weak duality** (đối ngẫu yếu) phát biểu rằng giá trị tối ưu của bài toán đối ngẫu không vượt giá trị tối ưu của bài toán gốc trong bài toán cực tiểu có ràng buộc dạng này. Trực giác: với mọi điểm khả thi $x$ và $\lambda\ge0$, ta có $\mathcal{L}(x,\lambda)\le f(x)$ vì $g_i(x)\le0$. Do đó $D(\lambda)=\inf_x\mathcal{L}(x,\lambda)\le f(x)$; lấy cực đại theo $\lambda$ và cực tiểu theo điểm khả thi vẫn cho cận dưới.

Cơ sở tổng quát là **minimax inequality** (bất đẳng thức cực đại-cực tiểu): $\sup_y\inf_x\phi(x,y)\le\inf_x\sup_y\phi(x,y)$. Với hàm Lagrangian, đổi thứ tự tối ưu theo $x$ và $\lambda$ tạo ra cận đối ngẫu. Hơn nữa, $D(\lambda)$ là infimum theo $x$ của các hàm affine theo $\lambda$, nên $D$ là hàm lõm, kể cả khi $f$ và $g_i$ không lồi. Điều này không có nghĩa bài toán tối ưu tổng thể tự động dễ.

### 5.5. Ràng buộc đẳng thức và lồi
Điều kiện $h_j(x)=0$ có thể viết thành hai bất đẳng thức $h_j(x)\le0$ và $-h_j(x)\le0$. Hai nhân tử không âm tương ứng có thể gộp thành một nhân tử đẳng thức không bị giới hạn dấu trong Lagrangian: $\mathcal{L}=f+\lambda^\top g+\nu^\top h$, với $\lambda\ge0$ còn $\nu$ tự do.

Một tập $C$ là **convex set** (tập lồi) nếu với mọi $x,y\in C$ và $0\le t\le1$, điểm $tx+(1-t)y$ cũng thuộc $C$. Đường thẳng nối hai điểm trong tập không đi ra ngoài tập. Hàm $f$ trên miền lồi là **convex function** (hàm lồi) nếu $f(tx+(1-t)y)\le tf(x)+(1-t)f(y)$; dây cung giữa hai điểm nằm phía trên đồ thị. Tối ưu lồi là trường hợp hữu ích vì cực tiểu địa phương là cực tiểu toàn cục. Đối ngẫu mạnh, tức hai giá trị tối ưu gốc và đối ngẫu bằng nhau, cần các điều kiện bổ sung thích hợp bên cạnh tính lồi.

## 6. Giải thích chi tiết
Lagrange nhân tử có thể hiểu như trọng số cho mức vi phạm: khi một ràng buộc đang quyết định nghiệm, thay đổi nhỏ ở giới hạn của nó có thể làm giá trị tối ưu thay đổi đáng kể. Tuy nhiên, không nên diễn giải $\lambda_i$ đơn giản như “mức phạt cố định” trong mọi bài toán. Tại nghiệm, nhân tử còn phải phù hợp với điều kiện dừng và trạng thái hoạt động của ràng buộc.

> [!TIP] Mẹo lập dấu
> Hãy đưa bất đẳng thức về dạng $g_i(x)\le0$ trước, rồi dùng $+\lambda_i g_i(x)$ với $\lambda_i\ge0$. Nếu viết ràng buộc theo chiều ngược, dấu của số hạng Lagrangian phải đổi tương ứng.

Điều kiện cực đại-cực tiểu dùng sup và inf để áp dụng cả khi cực trị không đạt được. Trong ví dụ hữu hạn, ta thường dùng max và min. Đối ngẫu yếu luôn cho cận dưới, nhưng cận đó có thể lỏng; chỉ khi có điều kiện đối ngẫu mạnh thì nghiệm đối ngẫu mới khớp giá trị gốc.

> [!WARNING] Đừng kết luận quá sớm
> Hàm mục tiêu lõm theo biến đối ngẫu không đủ để kết luận bài toán gốc lồi hoặc nghiệm gốc là toàn cục. Với bài toán không lồi, Lagrangian vẫn lập được nhưng có thể tồn tại khoảng cách đối ngẫu.

Trong huấn luyện học máy, gradient trên toàn bộ dữ liệu có thể tốn bộ nhớ và thời gian. **Stochastic gradient descent** (giảm gradient ngẫu nhiên) dùng một mẫu ngẫu nhiên; mini-batch dùng một tập con. Nếu gradient mẫu là ước lượng không chệch của gradient tổng thể thì trung bình nó đúng hướng, dù mỗi bước có nhiễu. Kích thước mini-batch lớn thường giảm phương sai và tận dụng phép toán ma trận vector hóa, nhưng mỗi bước tốn hơn; batch nhỏ tính nhanh hơn và nhiễu đôi lúc giúp thoát một cực tiểu địa phương kém. Với tốc độ học giảm thích hợp và một số giả thiết tương đối nhẹ, SGD hội tụ gần như chắc chắn tới cực tiểu địa phương. Mục tiêu huấn luyện còn là khả năng tổng quát hóa, nên không phải lúc nào cũng cần ước lượng cực tiểu hàm mục tiêu thật chính xác. Các bối cảnh quy mô lớn được nêu gồm mạng nơ-ron sâu huấn luyện trên hàng triệu ảnh, mô hình chủ đề, học tăng cường và Gaussian process quy mô lớn.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tính lồi của mục tiêu và tập khả thi tự nó chưa luôn bảo đảm đối ngẫu mạnh. Cần thêm điều kiện chính quy thích hợp, chẳng hạn điều kiện Slater trong nhiều bài toán lồi; vì vậy không thể khẳng định hai giá trị tối ưu bằng nhau chỉ từ tính lồi.

## 7. Ví dụ minh họa
Giả sử một người chọn mức phân bổ $x$ để tối thiểu hóa chi phí $f(x)=(x-2)^2$, nhưng quy định yêu cầu $x\ge3$. Viết ràng buộc theo dạng chuẩn: $g(x)=3-x\le0$. Bài toán là $\min_x (x-2)^2$ với $3-x\le0$.

Lập Lagrangian $\mathcal{L}(x,\lambda)=(x-2)^2+\lambda(3-x)$, $\lambda\ge0$. Với $\lambda$ cố định, đạo hàm theo $x$ bằng $2(x-2)-\lambda$. Cho đạo hàm bằng không được $x=2+\lambda/2$. Thay vào Lagrangian:

$$D(\lambda)=\lambda-\frac{\lambda^2}{4},\qquad \lambda\ge0.$$

Đạo hàm theo $\lambda$ là $1-\lambda/2$, nên cực đại trên miền không âm tại $\lambda=2$. Khi đó $x=3$ và chi phí bằng $1$. Kiểm tra trực tiếp: miền khả thi là $x\ge3$, và $(x-2)^2$ nhỏ nhất tại điểm khả thi gần 2 nhất, tức $x=3$. Nhân tử dương phản ánh ràng buộc đang chạm biên.

## 8. Thực hành
Giả sử cần tối thiểu hóa $f(x)=(x-1)^2$ với điều kiện $x\ge2$. Hãy đổi ràng buộc về dạng $g(x)\le0$, viết Lagrangian, tìm nghiệm bằng điều kiện dừng và kiểm tra lại trên miền khả thi.

- [ ] Tôi đã viết được ràng buộc theo đúng chiều.
- [ ] Tôi đã ghi điều kiện dấu của nhân tử.
- [ ] Tôi đã kiểm tra nghiệm có thỏa ràng buộc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Đặt $g(x)=2-x\le0$, nên $\mathcal{L}=(x-1)^2+\lambda(2-x)$ với $\lambda\ge0$. Điều kiện dừng theo $x$ cho $2(x-1)-\lambda=0$. Hàm đối ngẫu là $D(\lambda)=\lambda-\lambda^2/4$; cực đại tại $\lambda=2$, suy ra $x=2$. Kiểm tra trực tiếp trên $x\ge2$, điểm gần 1 nhất là 2, nên đây là nghiệm và giá trị mục tiêu bằng 1.
</details>

## 9. Những lỗi thường gặp
- **Nhầm điểm dừng với nghiệm khả thi** — điểm có gradient bằng không vẫn phải được kiểm tra mọi ràng buộc.
- **Nhầm dấu nhân tử bất đẳng thức với nhân tử đẳng thức** — nhân tử của $g_i\le0$ không âm, còn nhân tử của $h_j=0$ tự do dấu.
- **Nhầm đối ngẫu yếu với đối ngẫu mạnh** — đối ngẫu yếu chỉ nói cận dưới; hai giá trị bằng nhau cần điều kiện bổ sung.
- **Nhầm hàm đối ngẫu lõm với bài toán gốc lồi** — $D$ lõm do cấu trúc infimum-affine, ngay cả khi bài toán gốc không lồi.

## 10. Giải thích bằng lời của bạn
1. Miền khả thi có ý nghĩa gì trong một bài toán tối ưu?
2. Vì sao ta đặt nhân tử của bất đẳng thức không âm?
3. Bài toán đối ngẫu tạo ra loại thông tin nào về bài toán gốc?
4. Điều gì phân biệt đối ngẫu yếu và đối ngẫu mạnh?

## 11. Câu hỏi ôn tập

### Câu 1
Trong bài toán tối thiểu hóa có điều kiện $g_i(x)\le0$, điểm nào được xem là khả thi?

A. Điểm thỏa tất cả các bất đẳng thức ràng buộc.  
B. Điểm làm gradient của hàm mục tiêu bằng không, bất kể giới hạn.  
C. Điểm làm ít nhất một ràng buộc đạt dấu bằng.  
D. Điểm làm Lagrangian nhỏ nhất với mọi giá trị nhân tử.  

**Đáp án:** A. **Giải thích:** Khả thi nghĩa là thỏa mọi ràng buộc; điểm dừng hay điểm trên một biên chưa chắc thỏa các điều kiện còn lại.

### Câu 2
Với ràng buộc $g(x)\le0$, biểu thức Lagrangian tiêu chuẩn là gì?

A. $f(x)-\lambda g(x)$ với $\lambda\le0$.  
B. $f(x)+\lambda g(x)$ với $\lambda\ge0$.  
C. $f(x)+\lambda g(x)$ với $\lambda$ tự do dấu.  
D. $f(x)g(x)$ với $\lambda\ge0$.  

**Đáp án:** B. **Giải thích:** Nhân tử của bất đẳng thức dạng $g\le0$ bị giới hạn không âm và cộng với ràng buộc trong Lagrangian.

### Câu 3
Định nghĩa hàm đối ngẫu đúng là gì?

A. $D(\lambda)=\max_x\mathcal{L}(x,\lambda)$ với $\lambda\ge0$.  
B. $D(\lambda)=f(\lambda)+g(\lambda)$ với $\lambda\ge0$.  
C. $D(\lambda)=\inf_x\mathcal{L}(x,\lambda)$ với $\lambda\ge0$.  
D. $D(x)=\inf_\lambda\mathcal{L}(x,\lambda)$ với $x\ge0$.  

**Đáp án:** C. **Giải thích:** Trước hết lấy infimum theo biến gốc $x$; sau đó bài toán đối ngẫu tối đa hóa kết quả theo $\lambda\ge0$.

### Câu 4
Vì sao hàm đối ngẫu $D(\lambda)$ là hàm lõm?

A. Vì mọi hàm mục tiêu gốc đều lồi theo định nghĩa.  
B. Vì ràng buộc bất đẳng thức làm $\lambda$ luôn bằng không.  
C. Vì cực đại của các hàm affine luôn lõm.  
D. Vì infimum theo $x$ của các hàm affine theo $\lambda$ là hàm lõm.  

**Đáp án:** D. **Giải thích:** Lagrangian affine theo nhân tử; infimum điểm của họ hàm affine tạo hàm lõm, không đòi hỏi bài toán gốc lồi.

### Câu 5
Khi ràng buộc đẳng thức $h(x)=0$ được đưa vào Lagrangian, nhân tử tương ứng có tính chất nào?

A. Không bị giới hạn dấu.  
B. Luôn không âm.  
C. Luôn không dương.  
D. Phải bằng không ở nghiệm.  

**Đáp án:** A. **Giải thích:** Đẳng thức tương đương hai bất đẳng thức ngược chiều; nhân tử tổng hợp có thể nhận cả dấu dương lẫn âm.

### Câu 6
Đúng hay sai: Đối ngẫu yếu đảm bảo giá trị tối ưu của bài toán gốc bằng giá trị tối ưu của bài toán đối ngẫu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đối ngẫu yếu chỉ đảm bảo giá trị đối ngẫu là cận dưới của giá trị gốc; bằng nhau là kết luận đối ngẫu mạnh và cần điều kiện thích hợp.

### Câu 7
Mini-batch gradient descent có thể hữu ích trong huấn luyện quy mô lớn vì lý do nào? (chọn nhiều)

A. Có thể giảm chi phí tính mỗi cập nhật khi dùng tập con dữ liệu.  
B. Ước lượng gradient luôn chính xác bằng gradient toàn bộ ở từng bước.  
C. Batch lớn hơn thường giảm phương sai của ước lượng gradient.  
D. Batch nhỏ có thể tạo nhiễu giúp thoát một số cực tiểu địa phương kém.  

**Đáp án:** A, C, D. **Giải thích:** Tập con giảm lượng tính toán; batch lớn thường ổn định hơn do phương sai thấp hơn, còn nhiễu từ batch nhỏ đôi khi có ích. Ước lượng từng bước không nhất thiết chính xác tuyệt đối.

### Câu 8
Vì sao trong tối ưu lồi người ta quan tâm đến tính chất của tập và hàm lồi? Trả lời ngắn.

**Đáp án:** Tập lồi chứa toàn bộ đoạn nối giữa hai điểm bất kỳ của nó, còn hàm lồi nằm dưới dây cung nối hai điểm trên đồ thị. Cấu trúc lồi giúp cực tiểu địa phương đồng thời là cực tiểu toàn cục, dù đối ngẫu mạnh vẫn cần điều kiện chính quy phù hợp.

## 12. Tóm tắt kiến thức
- Bài toán có ràng buộc chỉ chấp nhận nghiệm trong miền khả thi.
- Lagrangian cộng mỗi ràng buộc bất đẳng thức với một nhân tử không âm.
- Bài toán đối ngẫu tối đa hóa infimum theo biến gốc; đối ngẫu yếu cho cận dưới.
- Ràng buộc đẳng thức dùng nhân tử tự do dấu; tập và hàm lồi có định nghĩa hình học tương ứng.
- Mini-batch là ước lượng gradient có đánh đổi giữa chi phí, phương sai và độ ổn định.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning, phần tối ưu liên tục.
- Convex Optimization: tập lồi, hàm lồi và đối ngẫu Lagrange.

## 14. Bài học tiếp theo
Tiếp tục với [Tập lồi, hàm lồi, đối ngẫu và quy hoạch tuyến tính](./04-tap-loi-ham-loi-doi-ngau-va-quy-hoach-tuyen-tinh.md), nơi tính lồi được dùng để phân tích nghiệm và các bài toán tuyến tính.
