---
id: "toan-hoc-may--35"
title: "Ôn tập: Tối ưu liên tục"
description: "Hệ thống hóa các khái niệm tối ưu liên tục và vận dụng chúng để phân tích bước cập nhật, ràng buộc, tính lồi và đối ngẫu."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["toi-uu", "gradient-descent", "toi-uu-loi", "doi-ngau"]
objectives:
  - "Giải thích mục tiêu, điểm dừng và vai trò của kích thước bước trong giảm gradient."
  - "So sánh giảm gradient theo lô, mini-batch, SGD và phương pháp có quán tính."
  - "Thiết lập bài toán có ràng buộc và diễn giải nhân tử Lagrange, bài toán đối ngẫu."
  - "Nhận diện tính lồi và phân biệt quy hoạch tuyến tính với quy hoạch bậc hai."
prerequisites:
  - "Chẩn đoán và thực hành tối ưu"
assessment: true
---

# Ôn tập: Tối ưu liên tục

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính về tìm cực tiểu, cập nhật gradient, ràng buộc và tính lồi thành một bản đồ để bạn tự kiểm tra. Nắm được các mối liên hệ này giúp chọn cách tối ưu phù hợp và đọc đúng điều kiện bảo đảm nghiệm.

## 1. Tổng quan

Tối ưu liên tục tìm giá trị tham số trong không gian số thực để làm nhỏ hoặc lớn một hàm mục tiêu. Trong học máy, ta thường tối thiểu hóa hàm mất mát theo tham số mô hình. Module đi từ điểm dừng và cập nhật giảm gradient, qua lựa chọn kích thước bước và các biến thể, đến bài toán có ràng buộc, đối ngẫu và tối ưu lồi.

Bài ôn này giúp nối các phần ấy: đạo hàm cho biết hướng đi cục bộ; kích thước bước quyết định độ dài; ràng buộc giới hạn miền khả thi; tính lồi cho phép kết luận mạnh hơn về nghiệm toàn cục. Phần cuối gồm câu hỏi chọn đáp án, đúng/sai và tự luận ngắn.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao đi ngược gradient thường làm giảm hàm mục tiêu tại một bước đủ nhỏ.
- [ ] Phân biệt ảnh hưởng của kích thước mini-batch, quán tính và điều kiện của bài toán.
- [ ] Viết được Lagrangian cơ bản và nêu quan hệ yếu giữa giá trị primal và dual.
- [ ] Kiểm tra tính lồi bằng định nghĩa hoặc điều kiện gradient/Hessian, đồng thời nhận dạng LP và QP.

## 3. Kiến thức cần chuẩn bị

Ôn lại đạo hàm và gradient trong [Đạo hàm riêng, gradient và hàm véc-tơ](../04-giai-tich-ve-to/02-dao-ham-rieng-gradient-va-ham-vec-to.md), cùng ý nghĩa Hessian trong [Vi phân bậc cao, xấp xỉ tuyến tính, Taylor và lan truyền ngược](../04-giai-tich-ve-to/04-vi-phan-bac-cao-xap-xi-tuyen-tinh-taylor-va-lan.md). Hai công cụ này giúp đọc điều kiện điểm dừng và độ cong.

Trong module này, có thể xem lại [Hàm mục tiêu, điểm dừng và bước cập nhật gradient descent](./01-ham-muc-tieu-diem-dung-va-buoc-cap-nhat-gradient.md), [Tối ưu có ràng buộc và nhân tử Lagrange](./03-toi-uu-co-rang-buoc-va-nhan-tu-lagrange.md), [Tập lồi, hàm lồi, đối ngẫu và quy hoạch tuyến tính](./04-tap-loi-ham-loi-doi-ngau-va-quy-hoach-tuyen-tinh.md), và bài trước [Chẩn đoán và thực hành tối ưu](./05-chan-doan-va-thuc-hanh-toi-uu.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Hàm mục tiêu"] --> B["Gradient và điểm dừng"]
 B --> C["Kích thước bước"]
 C --> D["Batch, mini-batch, SGD"]
 C --> E["Quán tính"]
 A --> F["Ràng buộc"]
 F --> G["Lagrangian và đối ngẫu"]
 G --> H["Tối ưu lồi"]
 H --> I["LP và QP"]
```

Hàm mục tiêu xác định điều ta muốn cải thiện; gradient chỉ hướng tăng nhanh nhất tại điểm hiện tại. Đi ngược hướng ấy tạo bước giảm, nhưng độ dài bước quá lớn có thể vượt qua vùng tốt hoặc làm thuật toán phân kỳ. Khi dữ liệu lớn, mini-batch ước lượng gradient rẻ hơn; quán tính dùng lịch sử cập nhật để giảm dao động.

Ràng buộc thu hẹp miền nghiệm hợp lệ. Nhân tử Lagrange đưa ảnh hưởng ràng buộc vào một hàm mới, rồi đối ngẫu chuyển trọng tâm sang các nhân tử. Nếu mục tiêu và miền ràng buộc có cấu trúc lồi thích hợp, nghiệm cục bộ cũng là nghiệm toàn cục; LP và QP là hai lớp bài toán tiêu biểu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **objective function** (hàm mục tiêu) | Hàm gán một giá trị cho mỗi lựa chọn tham số; tối ưu hóa tìm giá trị nhỏ nhất hoặc lớn nhất theo yêu cầu. | Hàm mất mát của mô hình theo tham số $\theta$. |
| **stationary point** (điểm dừng) | Điểm mà gradient bằng không; có thể là cực tiểu, cực đại hoặc điểm yên ngựa. | Với hàm một biến, nghiệm của $f'(x)=0$. |
| **global minimum** (cực tiểu toàn cục) | Điểm có giá trị hàm không lớn hơn giá trị tại mọi điểm trong miền. | Đáy thấp nhất trong toàn miền xét. |
| **local minimum** (cực tiểu địa phương) | Điểm có giá trị không lớn hơn các điểm đủ gần nó. | Một đáy trong một “lòng chảo” của hàm không lồi. |
| **gradient descent** (giảm gradient) | Thuật toán bậc nhất cập nhật tham số theo hướng ngược gradient để giảm mục tiêu. | $x_{i+1}=x_i-\gamma_i\nabla f(x_i)$. |
| **step-size / learning rate** (kích thước bước / tốc độ học) | Hệ số quyết định độ dài cập nhật gradient. | Bước nhỏ thường chậm; bước quá lớn có thể vượt đích. |
| **condition number** (số điều kiện) | Tỉ số độ co giãn lớn nhất trên nhỏ nhất; với ma trận $A$, thường là $\sigma_{\max}(A)/\sigma_{\min}(A)$. | Số điều kiện lớn thường gắn với thung lũng dài, hẹp. |
| **preconditioner** (tiền điều kiện) | Phép biến đổi được chọn để cải thiện số điều kiện mà vẫn dễ tính. | Dùng $P^{-1}(Ax-b)=0$ thay cho hệ ban đầu. |
| **momentum** (quán tính) | Thành phần dùng thông tin cập nhật trước đó để làm trơn bước đi và giảm dao động. | Kết hợp gradient hiện tại với $\alpha\Delta x_i$. |
| **stochastic gradient descent, SGD** (giảm gradient ngẫu nhiên) | Cách dùng ước lượng nhiễu nhưng thường rẻ hơn của gradient; có thể lấy từ một mẫu hoặc một mini-batch. | Chọn ngẫu nhiên một phần dữ liệu để tính cập nhật. |
| **mini-batch gradient descent** (giảm gradient theo lô nhỏ) | Ước lượng gradient từ một tập con dữ liệu trong mỗi bước. | Mỗi bước xử lý một nhóm ví dụ thay vì toàn bộ tập. |
| **constraint** (ràng buộc) | Điều kiện giới hạn nghiệm được phép, chẳng hạn $g_i(x)\leq 0$. | Giới hạn tham số nằm trong một miền. |
| **Lagrange multiplier** (nhân tử Lagrange) | Biến phụ gắn với ràng buộc; với bất đẳng thức, nhân tử thường bị yêu cầu không âm. | $\lambda_i\geq0$ đi cùng $g_i(x)$. |
| **Lagrangian** (hàm Lagrange) | Hàm kết hợp mục tiêu và các ràng buộc có trọng số nhân tử: $L(x,\lambda)=f(x)+\lambda^\top g(x)$. | Thêm $\lambda g(x)$ vào $f(x)$. |
| **primal problem** (bài toán gốc) | Bài toán tối ưu ban đầu theo biến quyết định và các ràng buộc. | Tối thiểu hóa $f(x)$ với $g(x)\leq0$. |
| **Lagrangian dual problem** (bài toán đối ngẫu Lagrange) | Bài toán tối đa hóa $D(\lambda)=\min_x L(x,\lambda)$ theo nhân tử khả thi. | Tối đa hóa cận dưới theo $\lambda\geq0$. |
| **weak duality** (đối ngẫu yếu) | Giá trị tối ưu dual không vượt giá trị tối ưu primal trong bài toán tối thiểu hóa tương ứng. | Cận dưới từ dual không lớn hơn giá trị primal. |
| **convex set** (tập lồi) | Tập chứa mọi đoạn thẳng nối hai điểm bất kỳ của tập. | Đoạn nối hai điểm trong hình tròn đặc vẫn nằm trong hình tròn. |
| **convex function** (hàm lồi) | Hàm thỏa $f(\theta x+(1-\theta)y)\leq\theta f(x)+(1-\theta)f(y)$ với $0\leq\theta\leq1$. | Hàm bậc hai có Hessian nửa xác định dương. |
| **concave function** (hàm lõm) | Hàm đối của một hàm lồi; đồ thị nằm trên các dây cung nối hai điểm. | Nếu $f$ lồi thì $-f$ lõm. |
| **epigraph** (miền trên đồ thị) | Tập các cặp $(x,t)$ thỏa $t\geq f(x)$; với hàm lồi, tập này lồi. | Phần phía trên đồ thị một hàm lồi. |
| **Jensen’s inequality** (bất đẳng thức Jensen) | Bất đẳng thức thể hiện giá trị hàm lồi tại trung bình không vượt trung bình có trọng số của các giá trị hàm. | Bất đẳng thức định nghĩa tính lồi. |
| **strong duality** (đối ngẫu mạnh) | Tính chất mà giá trị tối ưu primal và dual bằng nhau khi các điều kiện thích hợp được thỏa. | Bài toán lồi thỏa điều kiện đủ có khoảng cách đối ngẫu bằng không. |
| **linear program, LP** (quy hoạch tuyến tính) | Tối ưu hàm tuyến tính với các ràng buộc tuyến tính. | $\min c^\top x$ với $Ax\leq b$. |
| **quadratic program, QP** (quy hoạch bậc hai) | Tối ưu mục tiêu bậc hai với ràng buộc thường là affine; ma trận bậc hai nửa xác định dương cho tính lồi. | $\min \frac12x^\top Qx+c^\top x$ với $Ax\leq b$. |
| **convex conjugate** (liên hợp lồi) | Hàm $f^*(s)=\sup_x(\langle s,x\rangle-f(x))$, công cụ mô tả đối ngẫu của hàm. | Với mỗi $s$, xét độ lệch lớn nhất giữa tuyến tính $s^\top x$ và $f(x)$. |

## 6. Ví dụ minh họa

### Cập nhật gradient và vai trò kích thước bước

Giả sử $f(x)=x^2$, tại $x=2$ ta có $f'(2)=4$. Với kích thước bước $\gamma=0.1$, cập nhật cho $x_1=2-0.1(4)=1.6$, và giá trị hàm giảm từ $4$ xuống $2.56$. Đây là minh họa tính tay cho hướng đi xuống. Nếu tăng bước quá mạnh, cập nhật có thể nhảy sang phía bên kia và giá trị hàm tăng; vì vậy không thể kết luận “bước càng lớn càng nhanh càng tốt”. Điểm có đạo hàm bằng không cũng chưa chắc là cực tiểu: cần xem độ cong hoặc so sánh lân cận.

### Đối ngẫu yếu

Giả sử bài toán gốc là tối thiểu hóa $f(x)$ với $g(x)\leq0$. Với mọi $\lambda\geq0$, nếu $x$ khả thi thì $\lambda g(x)\leq0$, nên $L(x,\lambda)=f(x)+\lambda g(x)\leq f(x)$. Lấy cực tiểu theo $x$ rồi cực đại theo $\lambda$ tạo ra một cận dưới của giá trị tối ưu primal: đó là trực giác của đối ngẫu yếu. Không được đảo thành khẳng định hai giá trị luôn bằng nhau; sự bằng nhau cần điều kiện đối ngẫu mạnh.

### Nhận dạng lồi và QP

Giả sử mục tiêu có dạng $\frac12x^\top Qx+c^\top x$ và $Q$ đối xứng nửa xác định dương. Hessian của phần bậc hai là $Q$, do đó mục tiêu lồi. Nếu thêm ràng buộc tuyến tính $Ax\leq b$, ta có QP lồi. Điều kiện lồi bảo đảm mọi cực tiểu địa phương là cực tiểu toàn cục, nhưng không tự động nói nghiệm duy nhất; tính duy nhất cần điều kiện mạnh hơn như lồi nghiêm ngặt phù hợp.

## 7. Những lỗi thường gặp

- **Điểm dừng** không đồng nghĩa với **cực tiểu**. Gradient bằng không chỉ là điều kiện cần trong nhiều bài toán trơn nội điểm; cần kiểm tra độ cong hoặc cấu trúc toàn cục.
- **Cực tiểu địa phương** không nhất thiết là **cực tiểu toàn cục**. Với hàm lồi, mọi cực tiểu địa phương là toàn cục.
- **Kích thước bước nhỏ** thường ổn định hơn nhưng có thể tiến rất chậm; bước lớn có thể nhanh ở vài bước đầu nhưng gây vượt quá hoặc phân kỳ.
- **Batch** dùng toàn bộ dữ liệu để tính gradient; **mini-batch/SGD** dùng ước lượng từ tập con. Ước lượng nhiễu có thể giảm chi phí mỗi bước nhưng làm hướng cập nhật dao động.
- **Quán tính** tích lũy thông tin các bước trước; nó không thay thế lựa chọn tốc độ học và không bảo đảm mọi bài toán đều hội tụ.
- **Ràng buộc khả thi** khác với phạt mềm tùy ý. Lagrangian ghi nhận ràng buộc qua nhân tử; dấu và miền của nhân tử phụ thuộc loại ràng buộc.
- **Đối ngẫu yếu** luôn cho quan hệ cận trong khung điều kiện chuẩn; **đối ngẫu mạnh** đòi hỏi thêm điều kiện, thường được bảo đảm trong bài toán lồi thích hợp.
- **Tập lồi** là tính chất của miền; **hàm lồi** là tính chất của giá trị hàm. Với hàm hai lần khả vi trên miền lồi, Hessian nửa xác định dương là tiêu chuẩn kiểm tra.
- **LP** có mục tiêu tuyến tính; **QP** có mục tiêu bậc hai. Đừng gọi mọi bài toán có ràng buộc tuyến tính là LP nếu mục tiêu là bậc hai.

## 8. Câu hỏi ôn tập

### Câu 1

Trong tối thiểu hóa một hàm khả vi, gradient tại một điểm thường chỉ hướng nào?

A. Hướng tăng nhanh nhất cục bộ của hàm  
B. Hướng đến cực tiểu toàn cục bất kể điểm khởi tạo  
C. Hướng vuông góc với mọi hướng trong không gian  
D. Hướng làm gradient bằng một tại bước kế tiếp  

**Đáp án:** A. **Giải thích:** Gradient chỉ hướng tăng nhanh nhất tại điểm hiện tại; đi ngược nó là hướng giảm cục bộ. Nó không bảo đảm tìm được cực tiểu toàn cục.

### Câu 2

Với quy tắc $x_{i+1}=x_i-\gamma_i\nabla f(x_i)$, vai trò chính của $\gamma_i$ là gì?

A. Xác định số chiều của vector tham số  
B. Điều chỉnh độ dài bước cập nhật  
C. Bảo đảm mọi điểm dừng là cực tiểu  
D. Loại bỏ hoàn toàn nhiễu dữ liệu  

**Đáp án:** B. **Giải thích:** $\gamma_i$ là kích thước bước hay tốc độ học; nó không thay đổi số chiều và cũng không tự bảo đảm cực tiểu.

### Câu 3

Đúng hay sai: Nếu gradient bằng không tại một điểm của hàm khả vi, điểm đó chắc chắn là cực tiểu toàn cục.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm dừng có thể là cực đại hoặc điểm yên ngựa; với hàm không lồi, cũng có thể chỉ là cực tiểu địa phương.

### Câu 4

Giả sử kỹ sư huấn luyện mô hình trên tập dữ liệu lớn và mỗi bước tính toàn bộ gradient quá tốn kém. Họ lấy một tập con ngẫu nhiên để ước lượng gradient. Tên phù hợp nhất là gì?

A. Tối ưu chính xác bằng nghiệm đóng  
B. Phương pháp Newton không ràng buộc  
C. Giảm gradient theo lô nhỏ hoặc SGD  
D. Phép chiếu trực giao lên không gian con  

**Đáp án:** C. **Giải thích:** Mini-batch dùng một tập con; trường hợp chỉ lấy một mẫu là dạng SGD. Những lựa chọn còn lại không mô tả việc ước lượng gradient từ dữ liệu con.

### Câu 5

Đúng hay sai: Trong một thung lũng dài và hẹp, gradient descent có thể zigzag và tiến chậm do độ cong khác nhau mạnh theo các hướng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bài toán kém điều kiện có độ cong lớn theo hướng này nhưng nhỏ theo hướng khác, khiến bước đi dao động qua hai phía thung lũng.

### Câu 6

Trong bài toán tối thiểu hóa $f(x)$ với ràng buộc bất đẳng thức $g_i(x)\leq0$, dấu nào thường áp dụng cho nhân tử Lagrange?

A. $\lambda_i\leq0$  
B. $\lambda_i=0$ ở mọi nghiệm  
C. $\lambda_i$ bắt buộc là số nguyên  
D. $\lambda_i\geq0$  

**Đáp án:** D. **Giải thích:** Nhân tử của ràng buộc dạng $g_i(x)\leq0$ được giới hạn không âm trong thiết lập Lagrangian chuẩn.

### Câu 7

Đúng hay sai: Đối ngẫu yếu nói rằng giá trị tối ưu của bài toán đối ngẫu không lớn hơn giá trị tối ưu của bài toán gốc trong bài toán tối thiểu hóa.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Giá trị dual là cận dưới cho giá trị primal. Đối ngẫu mạnh mới nói hai giá trị bằng nhau khi điều kiện thích hợp thỏa.

### Câu 8

Phát biểu nào mô tả đúng tập lồi?

A. Mọi điểm trong tập có cùng giá trị hàm mục tiêu  
B. Đoạn thẳng nối hai điểm bất kỳ trong tập nằm trọn trong tập  
C. Mọi điểm biên của tập đều là điểm tối ưu  
D. Tập phải hữu hạn và chỉ chứa các điểm nguyên  

**Đáp án:** B. **Giải thích:** Đây là định nghĩa hình học của tập lồi; các phương án khác đưa thêm yêu cầu không liên quan.

### Câu 9

Cho $f$ khả vi trên miền lồi. Điều kiện nào tương đương với tính lồi của $f$?

A. $f(y)\leq f(x)+\nabla f(x)^\top(y-x)$ với mọi $x,y$  
B. $\nabla f(x)=0$ với mọi $x$  
C. $f(y)\geq f(x)+\nabla f(x)^\top(y-x)$ với mọi $x,y$  
D. Hessian phải xác định âm tại ít nhất một điểm  

**Đáp án:** C. **Giải thích:** Với hàm lồi khả vi, mọi tiếp tuyến là cận dưới toàn cục. Bất đẳng thức ngược mô tả hướng của hàm lõm; gradient không cần bằng không.

### Câu 10

Đúng hay sai: Nếu hàm hai lần khả vi có Hessian nửa xác định dương trên miền lồi, hàm đó là hàm lồi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là tiêu chuẩn Hessian cho tính lồi của hàm hai lần khả vi trên miền lồi.

### Câu 11

Bài toán nào là quy hoạch tuyến tính?

A. Tối thiểu hóa $c^\top x$ với $Ax\leq b$  
B. Tối thiểu hóa $x^\top Qx$ với ràng buộc phi tuyến  
C. Tối đa hóa hàm lượng giác với biến nguyên  
D. Tối thiểu hóa hàm mất mát bất kỳ bằng gradient  

**Đáp án:** A. **Giải thích:** LP có mục tiêu tuyến tính và ràng buộc tuyến tính. Các lựa chọn khác không thỏa đồng thời hai đặc điểm đó.

### Câu 12

Một bài toán có mục tiêu $\frac12x^\top Qx+c^\top x$ và ràng buộc affine. Điều kiện nào bảo đảm mục tiêu bậc hai lồi?

A. $Q$ đối xứng xác định âm  
B. $Q$ có ít nhất một trị riêng âm  
C. $Q$ nửa xác định dương  
D. $Q$ có mọi phần tử khác không  

**Đáp án:** C. **Giải thích:** Hessian của mục tiêu là $Q$; nửa xác định dương là điều kiện lồi. Xác định âm cho độ cong lõm, còn hai phương án khác không đủ.

### Câu 13

Nêu khác biệt chính giữa batch gradient descent và mini-batch gradient descent.

**Đáp án:** Batch tính gradient từ toàn bộ tập dữ liệu ở mỗi bước. Mini-batch dùng một tập con để tạo ước lượng rẻ hơn, thường có nhiễu hơn.

### Câu 14

Đúng hay sai: Đối ngẫu mạnh và đối ngẫu yếu là cùng một khẳng định, nên đối ngẫu yếu luôn cho hai giá trị tối ưu bằng nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đối ngẫu yếu cho quan hệ cận; đối ngẫu mạnh khẳng định bằng nhau khi các điều kiện bổ sung được thỏa.

### Câu 15

Giải thích ngắn gọn vì sao thêm momentum có thể giúp cập nhật bớt zigzag trong thung lũng dài.

**Đáp án:** Momentum kết hợp hướng gradient hiện tại với cập nhật trước đó. Thành phần nhớ này làm trơn dao động qua hai vách và có thể duy trì tiến triển theo hướng nhất quán.

## 9. Tóm tắt kiến thức

- Mục tiêu là hàm cần tối ưu; gradient chỉ hướng tăng nhanh nhất, còn điểm dừng chưa chắc là cực tiểu.
- Giảm gradient đi ngược gradient; kích thước bước quá nhỏ gây chậm, quá lớn có thể gây vượt quá hoặc phân kỳ.
- Mini-batch và SGD đổi độ chính xác tức thời lấy chi phí tính toán thấp hơn; momentum dùng lịch sử để làm trơn cập nhật.
- Ràng buộc xác định miền khả thi; Lagrangian ghép mục tiêu với nhân tử, còn đối ngẫu yếu tạo cận cho giá trị primal.
- Tập lồi chứa đoạn nối hai điểm; hàm lồi nằm dưới dây cung và có các tiếp tuyến làm cận dưới.
- Tính lồi giúp mọi cực tiểu địa phương trở thành toàn cục; LP có mục tiêu tuyến tính, QP có mục tiêu bậc hai.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là **Toán cho học máy II: mô hình, dữ liệu và các bài toán học có giám sát, suy luận xác suất**.
