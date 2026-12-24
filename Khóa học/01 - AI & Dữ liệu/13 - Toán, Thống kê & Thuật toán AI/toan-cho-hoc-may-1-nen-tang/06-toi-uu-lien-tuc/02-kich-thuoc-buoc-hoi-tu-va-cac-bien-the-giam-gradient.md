---
id: "toan-hoc-may--31"
title: "Kích thước bước, hội tụ và các biến thể giảm gradient"
description: "Giải thích cách chọn kích thước bước, nhận biết hội tụ và so sánh gradient descent, momentum với SGD."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["toi-uu", "gradient-descent", "hoi-tu", "sgd"]
objectives:
  - "Giải thích ảnh hưởng của kích thước bước đến cập nhật và hội tụ."
  - "Phân biệt gradient descent toàn bộ dữ liệu, momentum và SGD."
  - "Vận dụng cập nhật gradient trên hàm đơn giản và hàm mất mát dạng tổng."
  - "Nhận diện ảnh hưởng của điều kiện số và tiền điều kiện hóa."
prerequisites:
  - "Hàm mục tiêu, điểm dừng và bước cập nhật gradient descent"
assessment: true
---

# Kích thước bước, hội tụ và các biến thể giảm gradient
> [!SUMMARY] Tóm tắt nhanh
> Kích thước bước quyết định mỗi lần cập nhật đi xa đến đâu; chọn không phù hợp có thể khiến tối ưu chậm hoặc mất ổn định. Bài này nối quy tắc gradient descent với momentum, SGD và các cách chẩn đoán hội tụ trong bài toán học máy.

## 1. Tổng quan
Ở bài [Hàm mục tiêu, điểm dừng và bước cập nhật gradient descent](./01-ham-muc-tieu-diem-dung-va-buoc-cap-nhat-gradient.md), ta đã biết cập nhật tham số theo hướng ngược gradient. Hướng đi cho biết nên đi về đâu, nhưng chưa quyết định độ dài bước. Trong thực tế, dữ liệu lớn làm việc tính gradient đầy đủ tốn kém, còn bề mặt mục tiêu có thể tạo ra những bước cập nhật dao động. Bài này xét cách chọn bước, ý nghĩa của hội tụ và ba biến thể thường gặp trước khi chuyển sang tối ưu có ràng buộc.

## 2. Mục tiêu học tập
- [ ] Giải thích ảnh hưởng của kích thước bước đến cập nhật và hội tụ.
- [ ] Phân biệt gradient descent toàn bộ dữ liệu, momentum và SGD.
- [ ] Vận dụng cập nhật gradient trên hàm đơn giản và hàm mất mát dạng tổng.
- [ ] Nhận diện ảnh hưởng của điều kiện số và tiền điều kiện hóa.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ gradient chỉ hướng tăng nhanh nhất cục bộ; hướng $-\nabla f$ thường làm hàm giảm khi bước đủ nhỏ. Biến tham số sau mỗi vòng lặp được ký hiệu $x_i$ hoặc $\theta_i$. Bài trước cung cấp quy tắc cập nhật cơ bản và khái niệm điểm dừng.

## 4. Thử đoán trước
1. Nếu tăng kích thước bước gấp đôi, thuật toán luôn hội tụ nhanh gấp đôi không?
2. Vì sao một thuật toán dùng gradient gần đúng vẫn có thể hữu ích?
3. Trong một thung lũng dài và hẹp, vì sao các bước có thể zigzag?

## 5. Kiến thức cốt lõi

### 5.1. Quy tắc cập nhật và kích thước bước
Với hàm khả vi $f: \mathbb{R}^d\to\mathbb{R}$, gradient descent lặp:

$$x_{i+1}=x_i-\gamma_i(\nabla f(x_i))^\top.$$

Ở quy ước véc-tơ hàng, phép chuyển vị giúp kích thước khớp với véc-tơ tham số. $\gamma_i\ge 0$ là **step-size** (kích thước bước), còn gọi là **learning rate** (tốc độ học). Gradient chỉ hướng tăng nhanh nhất; gradient âm chỉ hướng giảm nhanh nhất tại điểm hiện tại. Trên đường đồng mức $f(x)=c$, gradient vuông góc với đường đó.

### 5.2. Hội tụ và điểm bắt đầu
Với kích thước bước thích hợp, dãy giá trị mục tiêu có thể không tăng, $f(x_0)\ge f(x_1)\ge\cdots$, và tiến đến cực tiểu địa phương. Điều này không tự động bảo đảm tìm được cực tiểu toàn cục: ở hàm không lồi, điểm bắt đầu có thể đưa ta vào một vùng hút khác. Với hàm lồi, mọi cực tiểu địa phương đều là cực tiểu toàn cục.

### 5.3. So sánh các cách cập nhật
**Gradient descent** (giảm gradient) là thuật toán bậc nhất vì chỉ dùng gradient. Trong học máy, phiên bản đầy đủ thường gọi là batch, tính gradient trên toàn bộ tập huấn luyện. **Momentum** (động lượng) lưu ảnh hưởng cập nhật trước để làm mượt chuyển động. **Stochastic gradient descent**, thường viết **SGD** (giảm gradient ngẫu nhiên), dùng một gradient xấp xỉ nhiễu, thường tính từ một ví dụ hoặc một tập con.

| Phương pháp | Thông tin mỗi bước | Lợi ích | Hạn chế |
|---|---|---|---|
| Batch gradient descent | Toàn bộ tập dữ liệu | Gradient tổng thể ít nhiễu | Mỗi bước có thể tốn kém |
| Momentum | Gradient hiện tại và cập nhật trước | Giảm dao động, tích lũy hướng nhất quán | Cần chọn thêm hệ số động lượng |
| SGD | Gradient xấp xỉ từ dữ liệu lấy mẫu | Bước cập nhật rẻ, phù hợp dữ liệu lớn | Đường đi nhiễu, giá trị hàm có thể dao động |

### 5.4. Hàm mất mát dạng tổng
Nếu có $N$ ví dụ, hàm mục tiêu thường là tổng các mất mát từng mẫu:

$$L(\theta)=\sum_{n=1}^{N}L_n(\theta).$$

Ví dụ trong hồi quy là tổng âm log-likelihood:

$$L(\theta)=-\sum_{n=1}^{N}\log p(y_n\mid x_n,\theta),$$

trong đó $x_n\in\mathbb{R}^D$ là đầu vào, $y_n$ là đích và $\theta$ là tham số. Batch tính gradient của cả tổng; SGD thay nó bằng ước lượng từ một phần dữ liệu. Nếu các ước lượng có phân phối phù hợp, lý thuyết vẫn có thể bảo đảm hội tụ.

### 5.5. Điều kiện số và tiền điều kiện hóa
Trong bài toán bình phương tối thiểu $\|Ax-b\|_2^2$, gradient theo quy ước véc-tơ hàng là $2(Ax-b)^\top A$. Độ nhanh hội tụ phụ thuộc **condition number** (số điều kiện) $\kappa=\sigma_{\max}(A)/\sigma_{\min}(A)$, với các giá trị kỳ dị lớn nhất và nhỏ nhất. Số điều kiện lớn thường tương ứng một hướng cong mạnh và một hướng phẳng, tạo thung lũng dài hẹp. **Preconditioner** (tiền điều kiện) $P^{-1}$ có thể biến đổi phương trình thành $P^{-1}(Ax-b)=0$ để cải thiện số điều kiện, nếu phép tính $P^{-1}$ vẫn thuận tiện.

## 6. Giải thích chi tiết
### Chọn bước vừa đủ
Bước quá nhỏ làm tiến triển chậm. Bước quá lớn có thể vượt qua vùng tốt, không hội tụ hoặc phân kỳ. Quy tắc thực dụng là theo dõi giá trị mục tiêu: nếu nó tăng sau bước cập nhật, hoàn tác bước và giảm kích thước bước; nếu giảm, có thể thử tăng. Hoàn tác tốn thêm phép tính, nhưng cách này giữ dãy giá trị giảm đơn điệu khi mỗi bước được chấp nhận.

> [!TIP] Theo dõi quỹ đạo
> Ghi lại cả giá trị hàm và độ lớn gradient. Giá trị giảm nhưng bước tiến rất nhỏ có thể báo hiệu đang chậm; gradient nhỏ cho thấy gần điểm dừng, nhưng cần diễn giải cùng tiêu chuẩn dừng.

Trong một chiều, ta có thể vẽ toàn bộ đồ thị. Ở nhiều chiều, đường đồng mức và bề mặt giúp hình dung, nhưng không phải đặc điểm nào ở một chiều cũng khái quát trực tiếp. Gradient địa phương không cho biết toàn cảnh hàm.

### Vì sao thung lũng gây zigzag
Ở một thung lũng dài hẹp, gradient thường hướng mạnh về phía bức tường gần nhất, trong khi hướng đến đáy thung lũng lại là hướng phẳng hơn. Cập nhật liên tục đổi bên và chỉ tiến một đoạn ngắn dọc theo đáy. Đây là vấn đề điều kiện kém; gradient descent có thể hội tụ chậm gần cực tiểu và tốc độ tiệm cận kém hơn một số phương pháp khác.

> [!WARNING] Hướng không đủ
> Hướng giảm cục bộ không xác định bước đi an toàn. Ngay cả khi gradient đúng, kích thước bước quá lớn vẫn có thể làm hàm tăng.

### Momentum và ước lượng nhiễu
Một dạng momentum dùng $\Delta x_i=x_i-x_{i-1}$ và hệ số $\alpha\in[0,1]$:

$$x_{i+1}=x_i-\gamma_i(\nabla f(x_i))^\top+\alpha\Delta x_i,$$
$$\Delta x_i=\alpha\Delta x_{i-1}-\gamma_{i-1}(\nabla f(x_{i-1}))^\top.$$

Cập nhật cũ tạo “trí nhớ”: hướng lặp lại được tích lũy, hướng đổi qua lại bị làm dịu. Điều này có thể giảm dao động và làm mượt gradient nhiễu. Tuy nhiên momentum không thay thế việc chọn kích thước bước hợp lý.

## 7. Ví dụ minh họa
**Ví dụ minh họa:** Xét $f(x)=\frac{1}{2}x^2$, nên $\nabla f(x)=x$. Bắt đầu $x_0=2$ và lấy kích thước bước $\gamma=0.25$.

1. Cập nhật: $x_1=2-0.25(2)=1.5$. Hàm giảm từ $f(2)=2$ xuống $f(1.5)=1.125$ (tính tay).
2. Lặp tiếp: $x_2=1.5-0.25(1.5)=1.125$. Giá trị hàm là $f(x_2)=0.6328125$ (tính tay).
3. Mỗi bước nhân vị trí với $0.75$, nên điểm tiến dần về cực tiểu $x=0$.
4. Nếu chọn $\gamma=2.1$, hệ số cập nhật là $1-2.1=-1.1$: dấu đổi và độ lớn tăng, vì vậy các điểm rời xa $0$ thay vì hội tụ.

Ví dụ cho thấy bước vừa phải giúp giảm hàm, còn bước quá lớn có thể làm phân kỳ ngay cả với hàm lồi đơn giản.

## 8. Thực hành
Cho $f(x)=\frac{1}{2}x^2$, $x_0=-4$ và $\gamma=0.5$. Tự tính hai lần cập nhật, giá trị hàm ở mỗi điểm, rồi trả lời vì sao quỹ đạo hội tụ.

- [ ] Tính $\nabla f(x)$.
- [ ] Tìm $x_1$ và $x_2$.
- [ ] So sánh $f(x_0),f(x_1),f(x_2)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $\nabla f(x)=x$. $x_1=-4-0.5(-4)=-2$ và $x_2=-2-0.5(-2)=-1$. Các giá trị hàm lần lượt là $8,2,0.5$ (tính tay), giảm dần. Mỗi bước nhân $x_i$ với $0.5$, nên $x_i$ tiến về 0.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hướng giảm với khoảng cách cần đi** — gradient âm cho hướng; kích thước bước điều khiển khoảng cách.
- **Nhầm giảm giá trị hiện tại với bảo đảm tối ưu toàn cục** — hàm không lồi có thể có nhiều cực tiểu địa phương.
- **Nhầm SGD với gradient chính xác trên toàn bộ dữ liệu** — SGD dùng xấp xỉ nhiễu, còn batch dùng tổng gradient.
- **Nhầm momentum với tăng kích thước bước** — momentum kết hợp lịch sử cập nhật, không chỉ phóng to bước hiện tại.

## 10. Giải thích bằng lời của bạn
1. Vì sao cần chọn kích thước bước thay vì chỉ dùng hướng gradient?
2. Hãy mô tả một tình huống khiến gradient descent zigzag.
3. Momentum thay đổi cập nhật như thế nào?
4. Vì sao SGD hữu ích khi hàm mất mát là tổng trên nhiều ví dụ?

## 11. Câu hỏi ôn tập
### Câu 1
Trong gradient descent, đại lượng nào trực tiếp điều khiển độ dài cập nhật?

A. Giá trị hàm tại nghiệm cuối  
B. Kích thước bước $\gamma_i$  
C. Số chiều của véc-tơ đầu vào  
D. Dấu của hàm mục tiêu  

**Đáp án:** B. **Giải thích:** $\gamma_i$ nhân với gradient và đặt độ dài bước; các lựa chọn còn lại không đóng vai trò đó.

### Câu 2
Điều gì có thể xảy ra khi kích thước bước quá lớn?

A. Gradient trở thành véc-tơ không  
B. Hàm mục tiêu chắc chắn lồi  
C. Thuật toán có thể vượt quá và phân kỳ  
D. Tập huấn luyện tự nhỏ lại  

**Đáp án:** C. **Giải thích:** Bước lớn có thể vượt qua vùng giảm, làm hàm tăng hoặc khiến dãy rời xa nghiệm.

### Câu 3
Với hàm mục tiêu khả vi, phát biểu nào mô tả đúng gradient?

A. Nó chỉ hướng tăng nhanh nhất cục bộ và vuông góc đường đồng mức  
B. Nó luôn chỉ đến cực tiểu toàn cục  
C. Nó không phụ thuộc điểm đang xét  
D. Nó chỉ dùng được cho hàm một biến  

**Đáp án:** A. **Giải thích:** Gradient là thông tin cục bộ; các lựa chọn khác khẳng định quá mức hoặc sai phạm vi.

### Câu 4
Momentum có thể giúp gì cho gradient descent? (chọn nhiều)

A. Ghi nhớ cập nhật trước  
B. Loại bỏ mọi cực tiểu địa phương  
C. Làm dịu dao động qua lại  
D. Làm mượt các ước lượng gradient nhiễu  

**Đáp án:** A, C, D. **Giải thích:** Momentum kết hợp cập nhật hiện tại với lịch sử, giúp làm mượt dao động và nhiễu; nó không xóa cực tiểu địa phương.

### Câu 5
Đúng hay sai: Một hàm lồi có thể có cực tiểu địa phương không phải cực tiểu toàn cục. Đúng hay sai: phát biểu này đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Với hàm lồi, mọi cực tiểu địa phương đều là cực tiểu toàn cục.

### Câu 6
Một bài toán có hàm mất mát $L(\theta)=\sum_{n=1}^N L_n(\theta)$. Batch gradient descent và SGD khác nhau chủ yếu ở đâu?

**Đáp án:** Batch tính gradient từ toàn bộ tổng mất mát ở mỗi bước. SGD dùng một gradient xấp xỉ, thường dựa trên một phần dữ liệu, nên rẻ hơn mỗi bước nhưng nhiễu hơn.

### Câu 7
Trong bài toán $Ax=b$, số điều kiện lớn thường gợi ý điều gì về hình học và tốc độ tối ưu?

**Đáp án:** Nó gợi ý độ cong khác nhau nhiều giữa các hướng, tạo thung lũng dài hẹp. Gradient descent thường zigzag và hội tụ chậm hơn; tiền điều kiện hóa có thể cải thiện số điều kiện nếu phép biến đổi dễ tính.

## 12. Tóm tắt kiến thức
- Kích thước bước quyết định độ dài cập nhật; quá nhỏ thì chậm, quá lớn có thể mất ổn định.
- Gradient descent lặp theo hướng âm gradient và có thể hội tụ đến cực tiểu địa phương với lựa chọn bước phù hợp.
- Momentum lưu ảnh hưởng cập nhật trước để giảm dao động và làm mượt gradient nhiễu.
- SGD xấp xỉ gradient của tổng mất mát bằng dữ liệu lấy mẫu, đổi độ chính xác mỗi bước lấy chi phí thấp hơn.
- Số điều kiện lớn tạo thung lũng khó tối ưu; tiền điều kiện hóa nhằm cải thiện hình dạng bài toán.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Gradient descent, stochastic approximation và condition number.

## 14. Bài học tiếp theo
Tiếp tục với [Tối ưu có ràng buộc và nhân tử Lagrange](./03-toi-uu-co-rang-buoc-va-nhan-tu-lagrange.md) để học cách tìm nghiệm khi tham số phải thỏa các điều kiện bổ sung.
