---
id: "toan-hoc-may-2--23"
title: "Kernel, giải số và cách đặt bài toán tối ưu"
description: "Giải thích cách chuyển SVM sang dạng đối ngẫu, dùng kernel và hiểu các ràng buộc khi tối ưu số."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "svm", "kernel", "toi-uu-hoa"]
objectives:
  - "Giải thích sự tương đương giữa hinge loss và biến slack trong SVM mềm."
  - "Thiết lập dạng đối ngẫu SVM và diễn giải các hệ số alpha."
  - "Mô tả cách kernel thay tích vô hướng và cách khôi phục ngưỡng phân loại."
  - "So sánh góc nhìn đối ngẫu với hình học bao lồi."
prerequisites:
  - "Bài toán đối ngẫu và vai trò của các véc-tơ hỗ trợ"
assessment: true
---

# Kernel, giải số và cách đặt bài toán tối ưu
> [!SUMMARY] Tóm tắt nhanh
> Ta chuyển SVM mềm sang một bài toán theo hệ số của từng mẫu, từ đó hiểu véc-tơ hỗ trợ, kernel và các ràng buộc mà bộ giải số cần thỏa.

## 1. Tổng quan
Ở bài trước, ta đã thấy nghiệm SVM có thể được mô tả qua các nhân tử đối ngẫu và chỉ một số mẫu có hệ số khác không. Bài này nối kết quả đó với cách tính thực tế: thay tích vô hướng bằng kernel, tìm nghiệm có ràng buộc, rồi dựng lại hàm phân loại. Góc nhìn đối ngẫu có lợi khi số đặc trưng lớn so với số mẫu. Ta cũng xem hình học bao lồi để hiểu trực giác khoảng cách giữa hai lớp.

## 2. Mục tiêu học tập
- [ ] Giải thích sự tương đương giữa hinge loss và biến slack trong SVM mềm.
- [ ] Thiết lập dạng đối ngẫu SVM và diễn giải các hệ số alpha.
- [ ] Mô tả cách kernel thay tích vô hướng và cách khôi phục ngưỡng phân loại.
- [ ] So sánh góc nhìn đối ngẫu với hình học bao lồi.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Bài toán đối ngẫu và vai trò của các véc-tơ hỗ trợ](./02-bai-toan-doi-ngau-va-vai-tro-cua-cac-vec-to-ho-tro.md). Cần nhớ nhãn SVM nhị phân là $y_i\in\{-1,+1\}$ và biên có điều kiện $y_i(w^\top x_i+b)\ge 1$ trong trường hợp phân tách cứng. Với dữ liệu khó phân tách, biến slack $\xi_i$ cho phép vi phạm có kiểm soát.

## 4. Thử đoán trước
1. Vì sao nghiệm $w$ có thể viết bằng tổng có trọng số của các mẫu huấn luyện?
2. Nếu một hệ số đối ngẫu bằng không, mẫu tương ứng đóng góp thế nào vào dự đoán?
3. Kernel giúp tránh thao tác nào khi đặc trưng được biến đổi?

## 5. Kiến thức cốt lõi

### 5.1. Hinge loss và biến slack
Với một mẫu có lề có dấu $t=y(w^\top x+b)$, hinge loss là $\max(0,1-t)$. Ta có thể thay việc tối thiểu hóa biểu thức này bằng cách đưa vào $\xi$ và tối thiểu hóa $\xi$, với $\xi\ge0$ và $\xi\ge1-t$. Giá trị nhỏ nhất hợp lệ của $\xi$ chính là hinge loss. Đưa từng cặp ràng buộc vào hàm mục tiêu SVM mềm cho ta dạng quen thuộc: phạt độ lớn $w$ và cộng $C\sum_i\xi_i$.

Hinge loss tập trung vào việc đưa mẫu đúng phía và đủ xa biên. Trong hồi quy tuyến tính với nhiễu Gaussian, cực đại hợp lý tương đương cực tiểu tổng bình phương sai số; đó là một hàm mất mát khác, phù hợp với mục tiêu dự báo giá trị liên tục.

### 5.2. Từ nguyên thủy đến đối ngẫu
Dạng **primal** (nguyên thủy) tối ưu trực tiếp $w,b,\xi$. Nếu đầu vào có $D$ đặc trưng thì $w$ có $D$ thành phần. Dạng **dual** (đối ngẫu) tối ưu các hệ số $\alpha_i$ theo số mẫu $N$. Nó hữu ích khi $D$ lớn so với $N, và thuận tiện cho kernel vì dữ liệu chỉ xuất hiện qua tích vô hướng.

Với ràng buộc mềm, đặt thêm nhân tử Lagrange $\alpha_i\ge0$ cho điều kiện lề và $\gamma_i\ge0$ cho $\xi_i\ge0$. Hàm Lagrange là
$$L=\frac12\|w\|^2+C\sum_i\xi_i-\sum_i\alpha_i[y_i(w^\top x_i+b)-1+\xi_i]-\sum_i\gamma_i\xi_i.$$

Cho đạo hàm theo các biến nguyên thủy bằng không, ta được
$$w=\sum_i\alpha_i y_i x_i,\qquad \sum_i\alpha_i y_i=0,\qquad C-\alpha_i-\gamma_i=0.$$
Vì $\gamma_i\ge0$, suy ra $0\le\alpha_i\le C$. Thay lại và cực tiểu hóa số hạng đối ngẫu âm tương đương cực đại hóa đối ngẫu, ta thường viết bài toán cực tiểu:
$$\min_{\alpha}\;\frac12\sum_i\sum_j y_i y_j\alpha_i\alpha_j\langle x_i,x_j\rangle-\sum_i\alpha_i$$
$$\text{với }\sum_i y_i\alpha_i=0,\quad 0\le\alpha_i\le C.$$
Các giới hạn $0$ và $C$ trên mỗi trục tạo thành **box constraints** (ràng buộc hộp), thuận tiện cho các bộ giải tối ưu.

### 5.3. Vì sao chỉ một số mẫu là véc-tơ hỗ trợ
Công thức $w=\sum_i\alpha_i y_i x_i$ nói rằng nghiệm nằm trong không gian sinh bởi các mẫu huấn luyện. Đây là trường hợp cụ thể của **representer theorem** (định lý biểu diễn): nghiệm tối ưu có thể biểu diễn bằng tổ hợp các ví dụ. Mẫu có $\alpha_i=0$ không góp phần vào $w$; mẫu có $\alpha_i>0$ được gọi là véc-tơ hỗ trợ vì chúng nâng đỡ siêu phẳng quyết định.

Theo điều kiện KKT, mẫu nằm đúng trên biên thường có $0<\alpha_i<C$. Mẫu vi phạm biên có thể chạm cận trên $C$; do đó không nên đồng nhất mọi véc-tơ hỗ trợ với mẫu nằm đúng trên biên.

### 5.4. Kernel thay phép tính trong không gian đặc trưng
Giả sử ta ánh xạ đầu vào qua $\phi(x)$ để có biên tuyến tính trong không gian mới. Dạng đối ngẫu và dự đoán chỉ cần tích vô hướng $\langle\phi(x_i),\phi(x_j)\rangle$. **Kernel** (hàm nhân) $k(x,z)$ tính trực tiếp tích này mà không cần dựng tường minh véc-tơ $\phi(x)$. Hàm quyết định trở thành
$$f(x)=\sum_i\alpha_i y_i k(x_i,x)+b.$$
Kernel cho phép biên phi tuyến theo đầu vào gốc, nhưng kết quả tối ưu vẫn dựa trên một bài toán lồi nếu kernel hợp lệ (ma trận Gram nửa xác định dương).

### 5.5. Góc nhìn bao lồi
**Convex hull** (bao lồi) của các điểm là tập mọi tổ hợp lồi của chúng: $\sum_i\lambda_i x_i$, với $\lambda_i\ge0$ và $\sum_i\lambda_i=1$. Hai điểm tạo đoạn thẳng; ba điểm không thẳng hàng tạo tam giác; khi có thêm điểm, một số điểm có thể nằm bên trong bao. Với hai lớp phân tách được, xét bao lồi của từng lớp. Hai điểm gần nhau nhất $c$ thuộc bao lớp dương và $d$ thuộc bao lớp âm cho véc-tơ nối $w=c-d$; khoảng cách giữa hai bao là $\|c-d\|$. Đây là trực giác hình học về việc tìm hai lớp gần nhau nhất.

| Góc nhìn | Biến tối ưu | Dữ liệu xuất hiện ở đâu | Hữu ích khi |
|---|---|---|---|
| Nguyên thủy | $w,b,\xi_i$ | véc-tơ đặc trưng trực tiếp | số đặc trưng ít hơn đáng kể |
| Đối ngẫu | $\alpha_i$ | tích vô hướng giữa mẫu | muốn dùng kernel hoặc số mẫu ít hơn số đặc trưng |

```mermaid
flowchart LR
 A["Mẫu huấn luyện"] --> B["Tích vô hướng hoặc kernel"]
 B --> C["Tối ưu alpha có ràng buộc"]
 C --> D["Giữ mẫu alpha dương"]
 D --> E["Dự đoán và khôi phục b"]
```

## 6. Giải thích chi tiết
Từ đạo hàm theo $w$, mỗi hướng của nghiệm là tổng các hướng mẫu, có trọng số mang dấu lớp và độ lớn $\alpha_i$. Vì vậy không cần lưu toàn bộ tọa độ $w$ khi chỉ cần tính quyết định bằng tích vô hướng. Với kernel, ta thay từng tích vô hướng bằng $k(x_i,x_j)$ và trong dự đoán bằng $k(x_i,x)$.

Ngưỡng $b$ có thể khôi phục từ một mẫu nằm đúng trên biên: $b=y_i-w^\top x_i$. Trong SVM mềm, chọn mẫu có $0<\alpha_i<C$ thường cho công thức này trực tiếp. Nếu không có mẫu đúng biên rõ ràng, cách lấy trung vị các giá trị $y_i-w^\top x_i$ trên các véc-tơ hỗ trợ là một ước lượng bền hơn. Không lấy trị tuyệt đối ở đây: dấu của nhãn đã được giữ trong biểu thức.

> [!TIP] Mẹo nhớ
> Hãy lần theo ba điều kiện dừng: đạo hàm theo $w$ tạo biểu diễn theo mẫu; theo $b$ tạo cân bằng nhãn có trọng số; theo slack tạo cận trên $C$ cho alpha.

> [!WARNING] Chọn kernel
> Kernel linh hoạt hơn không tự động tốt hơn. Kernel phải hợp lệ và tham số của nó cần được chọn bằng quy trình đánh giá phù hợp; nếu không, mô hình có thể khớp quá mức hoặc quá cứng.

> [!NOTE] Phân biệt mất mát
> Bình phương sai số của hồi quy Gaussian và hinge loss của SVM phát sinh từ mục tiêu khác nhau. Không thay hàm này bằng hàm kia chỉ vì cả hai đều được tối ưu.

> [!NOTE] Hiệu chỉnh
> Điều kiện $\sum_i y_i\alpha_i=0$ không nói các hệ số trong biểu diễn $w=\sum_i(\alpha_i y_i)x_i$ có tổng bằng một, nên đó không phải tổ hợp affine theo định nghĩa chuẩn. Khi khôi phục $b$, dùng các giá trị có dấu $y_i-w^\top x_i$; lấy trung vị của trị tuyệt đối sẽ làm mất thông tin dấu.
>
> Trong giải số, bộ giải tìm alpha thỏa đồng thời đẳng thức $\sum_i y_i\alpha_i=0$ và các cận hộp. Sai số làm tròn có thể khiến ràng buộc chỉ đúng gần đúng. Thực hành tốt là xem trạng thái hội tụ, dung sai và các hệ số sát cận, thay vì chỉ tin vào một nhãn dự đoán.

## 7. Ví dụ minh họa
Giả sử một bộ phân loại có ba mẫu và bộ giải trả về $\alpha_1=0$, $\alpha_2=0.4$, $\alpha_3=0.7$, với nhãn lần lượt $+1,-1,+1$. Đây là số tính tay để minh họa, không phải kết quả thực nghiệm.

Bước 1: kiểm tra cân bằng đối ngẫu: $\sum_i y_i\alpha_i=0-0.4+0.7=0.3$. Các giá trị giả định này chưa tạo nghiệm khả thi, nên chưa thể dùng làm nghiệm SVM hợp lệ. Điều đó minh họa vì sao ràng buộc đẳng thức phải được kiểm tra.

Bước 2: sửa ví dụ thành $\alpha_3=0.4$. Khi đó tổng có dấu là $0-0.4+0.4=0$. Nếu các alpha cũng nằm trong $[0,C]$, mẫu thứ nhất không góp vào $w$; hai mẫu còn lại góp theo $w=0.4(-1)x_2+0.4(+1)x_3$.

Bước 3: nếu dùng kernel, không cần tạo vector $w$: với đầu vào mới $x$, tính $f(x)= -0.4k(x_2,x)+0.4k(x_3,x)+b$. Dấu của $f(x)$ quyết định lớp; để xác định $b$, dùng một mẫu biên phù hợp hoặc cách tổng hợp các giá trị biên khi không có mẫu như vậy.

## 8. Thực hành
Cho một SVM mềm với $C=2$ và ba hệ số $\alpha=(0, 0.5, 1.5)$, nhãn $y=(+1,-1,+1)$. Hãy kiểm tra các cận hộp, kiểm tra điều kiện đẳng thức, rồi nêu mẫu nào tham gia biểu diễn $w$.

- [ ] Tính $\sum_i y_i\alpha_i$.
- [ ] So sánh từng alpha với đoạn $[0,C]$.
- [ ] Viết $w$ theo các mẫu còn đóng góp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Tổng có dấu là $0-0.5+1.5=1$, nên bộ alpha này không khả thi do vi phạm đẳng thức. Từng hệ số đều nằm trong $[0,2]$. Nếu chỉ xét biểu diễn, mẫu 2 và 3 có alpha dương; tuy nhiên chưa thể xem cả bộ là nghiệm đối ngẫu hợp lệ.
</details>

## 9. Những lỗi thường gặp
- **Nhầm hinge loss với slack** — slack là biến phụ; khi được tối thiểu hóa dưới hai ràng buộc, nó nhận đúng giá trị hinge loss.
- **Nhầm alpha dương với điểm nằm đúng biên** — alpha dương xác định véc-tơ hỗ trợ; chỉ alpha nằm nghiêm ngặt giữa 0 và C gắn với biên theo điều kiện KKT chuẩn.
- **Nhầm kernel là một ánh xạ dữ liệu phải tính ra** — kernel chỉ cần cho giá trị tích vô hướng trong không gian đặc trưng.
- **Nhầm biểu diễn đối ngẫu tự bảo đảm nghiệm khả thi** — còn phải thỏa đẳng thức nhãn và mọi cận hộp.

## 10. Giải thích bằng lời của bạn
1. Vì sao đưa slack vào bài toán giúp diễn đạt vi phạm biên?
2. Hãy giải thích bằng lời vai trò của $\alpha_i$ trong biểu diễn $w$.
3. Kernel tiết kiệm phép tính nào, và nó không loại bỏ yêu cầu gì?
4. Bao lồi giúp hình dung khoảng cách giữa hai lớp ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Với $t=y(w^\top x+b)$, biểu thức nào tương đương hinge loss khi tối ưu theo slack $\xi$?

A. Tối thiểu hóa $\xi$ với $\xi\ge0$ và $\xi\ge1-t$  
B. Tối đa hóa $\xi$ với $\xi\le0$ và $\xi\le1-t$  
C. Tối thiểu hóa $t$ với $t\ge1$  
D. Tối thiểu hóa $\xi^2$ với $\xi=1-t$  

**Đáp án:** A. **Giải thích:** Hai cận buộc slack không âm và đủ lớn để bao phủ vi phạm lề; các lựa chọn khác đổi chiều hoặc áp đặt đẳng thức sai.

### Câu 2
Khi nào dạng đối ngẫu thường có lợi hơn dạng nguyên thủy?

A. Khi muốn bỏ hoàn toàn mọi ràng buộc tối ưu  
B. Khi số đặc trưng lớn so với số mẫu hoặc cần dùng kernel  
C. Khi mọi nhãn đều liên tục thay vì nhị phân  
D. Khi cần đảm bảo mọi mẫu có alpha bằng nhau  

**Đáp án:** B. **Giải thích:** Đối ngẫu có một hệ số theo mẫu và biểu diễn qua tích vô hướng; các điều kiện còn lại không phải lợi thế của nó.

### Câu 3
Điều gì suy ra từ $\partial L/\partial b=0$?

A. $\alpha_i=C$ với mọi mẫu  
B. $w=0$  
C. $\sum_i y_i\alpha_i=0$  
D. Mọi slack bằng không  

**Đáp án:** C. **Giải thích:** Đạo hàm theo bias tạo điều kiện cân bằng nhãn có trọng số; không kéo theo ba phát biểu kia.

### Câu 4
Kernel $k(x,z)$ được dùng trong SVM đối ngẫu để làm gì? (chọn nhiều)

A. Tính tích vô hướng của biểu diễn đặc trưng mà không dựng tường minh $\phi$  
B. Thay mọi nhãn huấn luyện bằng xác suất  
C. Cho phép biên cong trong không gian đầu vào gốc  
D. Xóa các điều kiện $0\le\alpha_i\le C$  

**Đáp án:** A, C. **Giải thích:** Kernel thay tích vô hướng đã biến đổi và nhờ đó tạo biên phi tuyến trong không gian gốc; nó không thay nhãn hay bỏ ràng buộc.

### Câu 5
Đúng hay sai: mọi véc-tơ hỗ trợ của SVM mềm đều nằm chính xác trên biên hình học.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Alpha dương xác định véc-tơ hỗ trợ; alpha ở cận trên có thể tương ứng mẫu vi phạm biên.

### Câu 6
Bao lồi của một tập điểm gồm những tổ hợp nào?

A. Tổ hợp tuyến tính với hệ số bất kỳ, tổng hệ số bằng không  
B. Chỉ các điểm nằm trên biên ngoài  
C. Tổ hợp lồi với hệ số không âm và tổng bằng một  
D. Mọi điểm có khoảng cách bằng nhau tới các điểm dữ liệu  

**Đáp án:** C. **Giải thích:** Định nghĩa bao lồi dùng trọng số không âm tổng bằng một; các điều kiện khác mô tả tập khác.

### Câu 7
Vì sao nghiệm $w$ có dạng tổ hợp của các mẫu, và alpha bằng không có ý nghĩa gì? Trả lời ngắn.

**Đáp án:** Điều kiện dừng theo $w$ cho $w=\sum_i\alpha_i y_i x_i$, nên nghiệm nằm trong không gian sinh bởi mẫu huấn luyện. Mẫu có alpha bằng không không đóng góp vào véc-tơ trọng số.

## 12. Tóm tắt kiến thức
- Hinge loss có thể viết bằng slack với hai bất đẳng thức đơn giản.
- Dạng đối ngẫu tối ưu alpha, thỏa cân bằng nhãn và ràng buộc hộp $[0,C]$.
- Nghiệm $w$ là tổ hợp có trọng số của dữ liệu; alpha dương đánh dấu véc-tơ hỗ trợ.
- Kernel thay tích vô hướng trong không gian đặc trưng và cho phép biên phi tuyến.
- Bao lồi mô tả hình học các lớp; khoảng cách gần nhất giữa hai bao gợi trực giác về biên.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning: Convex Optimization, Support Vector Machines, Kernel Methods.

## 14. Bài học tiếp theo
Học [SVM trong bài toán thực tế](./04-svm-trong-bai-toan-thuc-te.md) để xem cách lựa chọn và đánh giá mô hình khi dữ liệu có nhiều đặc điểm thực tế.
