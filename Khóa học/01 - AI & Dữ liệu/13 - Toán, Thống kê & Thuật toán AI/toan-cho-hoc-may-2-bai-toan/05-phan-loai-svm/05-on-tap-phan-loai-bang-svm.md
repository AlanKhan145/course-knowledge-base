---
id: "toan-hoc-may-2--25"
title: "Ôn tập: Phân loại bằng SVM"
description: "Hệ thống hóa hình học, tối ưu hóa và kernel của SVM để giải thích và lựa chọn cách phân loại phù hợp."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "svm", "classification", "optimization"]
objectives:
  - "Giải thích siêu phẳng, biên và véc-tơ hỗ trợ bằng hình học."
  - "So sánh SVM biên cứng, biên mềm, primal và dual."
  - "Diễn giải hinge loss, tham số C và vai trò của kernel."
  - "Vận dụng các ràng buộc SVM để phân tích tình huống phân loại."
prerequisites:
  - "SVM trong bài toán thực tế"
assessment: true
---

# Ôn tập: Phân loại bằng SVM

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý hình học và tối ưu hóa của SVM thành một quy trình suy luận thống nhất. Bạn sẽ ôn cách đặt biên, cho phép vi phạm, đọc nghiệm đối ngẫu và hiểu khi nào kernel hữu ích.

## 1. Tổng quan

Module bắt đầu từ bài toán phân loại nhị phân: mỗi ví dụ có véc-tơ đặc trưng và nhãn thuộc hai lớp, thường mã hóa bằng $+1$ và $-1$. Một siêu phẳng chia không gian thành hai phía; dấu của hàm quyết định cho biết phía dự đoán.

Khi có nhiều siêu phẳng cùng phân loại đúng dữ liệu huấn luyện, SVM chọn một biên có khoảng cách an toàn lớn. Với dữ liệu không thể tách hoàn hảo, biên mềm cho phép một số ví dụ nằm trong biên hoặc sai phía, đồng thời phạt mức vi phạm. Góc nhìn primal tối ưu trực tiếp véc-tơ trọng số; góc nhìn dual biểu diễn nghiệm qua các ví dụ huấn luyện và tích vô hướng. Kernel thay tích vô hướng bằng phép tính tương đương trong không gian đặc trưng mà không cần dựng tường minh tọa độ mới.

Bài ôn tập giúp bạn kiểm tra cả trực giác hình học lẫn cách đọc công thức, để tránh nhầm giữa phân loại đúng, nằm ngoài biên và có véc-tơ hỗ trợ.

## 2. Mục tiêu học tập

- [ ] Giải thích ý nghĩa của siêu phẳng, biên và véc-tơ hỗ trợ.
- [ ] So sánh biên cứng với biên mềm và diễn giải tham số $C$.
- [ ] Nhận diện điều kiện primal, dual và ý nghĩa của hệ số đối ngẫu.
- [ ] Vận dụng hàm quyết định và hinge loss trong các câu hỏi ngắn.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Siêu phẳng phân tách, biên và SVM nguyên thủy](./01-sieu-phang-phan-tach-bien-va-svm-nguyen-thuy.md) để nhớ cách viết hàm quyết định và ràng buộc biên. [Bài toán đối ngẫu và vai trò của các véc-tơ hỗ trợ](./02-bai-toan-doi-ngau-va-vai-tro-cua-cac-vec-to-ho-tro.md) giúp nối hệ số đối ngẫu với nghiệm. [Kernel, giải số và cách đặt bài toán tối ưu](./03-kernel-giai-so-va-cach-dat-bai-toan-toi-uu.md) nhắc lại cách xử lý ranh giới phi tuyến. Bài liền trước là [SVM trong bài toán thực tế](./04-svm-trong-bai-toan-thuc-te.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu và nhãn nhị phân"] --> B["Siêu phẳng và hàm quyết định"]
B --> C["Biên lớn nhất"]
C --> D["Biên cứng"]
C --> E["Biên mềm và slack"]
E --> F["Hinge loss"]
E --> G["Bài toán đối ngẫu"]
G --> H["Véc-tơ hỗ trợ"]
G --> I["Kernel"]
I --> J["Phân loại phi tuyến"]
```

Nhãn nhị phân quy định hai phía của siêu phẳng. Khoảng cách từ các ví dụ gần nhất tới siêu phẳng tạo nên biên, và SVM ưu tiên biên rộng. Biên cứng yêu cầu mọi mẫu thỏa ràng buộc; biên mềm thêm biến slack để xử lý dữ liệu chồng lấn. Hinge loss diễn đạt cùng sự đánh đổi bằng dạng hàm mất mát. Đối ngẫu làm lộ ra các véc-tơ hỗ trợ và cho phép dùng kernel để tạo ranh giới phi tuyến.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **binary classification** (phân loại nhị phân) | Dự đoán một trong hai nhãn rời rạc, thường là $+1$ hoặc $-1$. | Lọc thư thành thư cần giữ hoặc thư rác. |
| **hyperplane** (siêu phẳng) | Tập điểm thỏa $\langle w,x\rangle+b=0$; véc-tơ $w$ vuông góc với siêu phẳng. | Trong hai chiều, siêu phẳng là một đường thẳng. |
| **decision function** (hàm quyết định) | $f(x)=\langle w,x\rangle+b$; dấu của giá trị hàm chọn phía dự đoán. | $f(x)>0$ dự đoán lớp $+1$. |
| **margin** (biên) | Khoảng cách hình học từ siêu phẳng tới ví dụ gần nhất; SVM tìm biên lớn. | Với chuẩn hóa chuẩn, hai đường biên có mức $f(x)=+1$ và $f(x)=-1$. |
| **hard margin SVM** (SVM biên cứng) | Bài toán yêu cầu $y_n(\langle w,x_n\rangle+b)\geq 1$ cho mọi mẫu, không cho phép vi phạm. | Chỉ phù hợp khi dữ liệu tách tuyến tính được. |
| **soft margin SVM** (SVM biên mềm) | Cho phép vi phạm bằng slack không âm và phạt tổng slack trong mục tiêu. | Một mẫu nhiễu có thể nằm sai phía nhưng vẫn được tính phạt. |
| **slack variable** (biến độ chùng) | Biến $\xi_n\geq0$ đo mức vi phạm ràng buộc biên của mẫu thứ $n$. | $\xi_n=0$ không vi phạm; giá trị lớn hơn biểu thị vi phạm nhiều hơn. |
| **regularization parameter** (tham số chính quy hóa) | $C>0$ điều chỉnh mức phạt slack so với độ lớn trọng số trong cách viết $\frac12\|w\|^2+C\sum_n\xi_n$. | $C$ lớn khiến mô hình chú ý mạnh hơn tới slack. |
| **hinge loss** (mất mát bản lề) | $\ell(t)=\max(0,1-t)$ với $t=yf(x)$; bằng không khi mẫu đúng và ngoài biên. | Nếu $t<1$, mẫu chịu mất mát dương. |
| **primal SVM** (SVM nguyên thủy) | Cách đặt bài toán tối ưu trực tiếp theo $w,b$ và có thể cả các biến slack. | Tối thiểu hóa chuẩn của $w$ cùng tổng phạt slack. |
| **dual SVM** (SVM đối ngẫu) | Cách đặt tối ưu theo hệ số $\alpha_n$, với ràng buộc $0\leq\alpha_n\leq C$ và $\sum_n y_n\alpha_n=0$. | Dữ liệu có $\alpha_n>0$ góp vào nghiệm. |
| **support vector** (véc-tơ hỗ trợ) | Ví dụ huấn luyện có hệ số đối ngẫu khác không, góp vào véc-tơ trọng số và xác định siêu phẳng. | Mẫu nằm sát biên thường là véc-tơ hỗ trợ. |
| **kernel** (hàm nhân) | Hàm tính tích vô hướng trong không gian đặc trưng biến đổi mà không cần biểu diễn tường minh véc-tơ đã biến đổi. | Kernel có thể tạo ranh giới phi tuyến trong không gian đầu vào. |
| **zero-one loss** (mất mát không-một) | Mất mát bằng 0 nếu nhãn dự đoán khớp nhãn thật và bằng 1 nếu không khớp. | Dự đoán sai một mẫu chịu phạt 1. |
| **convex hull** (bao lồi) | Tập mọi tổ hợp lồi của các điểm: trọng số không âm và tổng trọng số bằng 1. | Bao lồi của hai điểm là đoạn thẳng nối chúng. |

## 6. Ví dụ minh họa

**Câu 3** kiểm tra cách hiểu dấu của hàm quyết định. Đề cho nhãn thật $y=+1$ và giá trị $f(x)=-0.4$. Tích có dấu là $t=yf(x)=-0.4$. Vì giá trị âm, điểm nằm sai phía siêu phẳng; quy tắc dự đoán theo dấu cho lớp $-1$. Không chọn phương án nói rằng điểm đúng lớp chỉ vì nhãn thật là dương: dự đoán phụ thuộc vào dấu của $f(x)$, không phải nhãn đã cho.

**Câu 7** yêu cầu áp dụng hinge loss. Với $t=0.6$, công thức cho $\ell(t)=\max(0,1-0.6)=0.4$. Mẫu nằm đúng phía nhưng chưa đạt mức biên 1, nên mất mát vẫn dương. Phương án cho mất mát bằng 0 chỉ đúng khi $t\geq1$; phương án dùng $|t|$ bỏ qua thông tin mẫu sai phía hay đúng phía.

**Câu 10** hỏi vì sao kernel giúp phân loại phi tuyến. Trong dual, dữ liệu đầu vào xuất hiện qua các tích vô hướng giữa cặp ví dụ. Ta thay mỗi tích bằng kernel tương ứng với tích vô hướng sau một ánh xạ đặc trưng. Bộ phân loại vẫn có thể tuyến tính theo không gian đặc trưng, nhưng ranh giới nhìn từ không gian đầu vào có thể cong. Điều này không đồng nghĩa kernel tự làm sạch dữ liệu hay bảo đảm chính xác cao.

## 7. Những lỗi thường gặp

- **Phân loại đúng** không đồng nghĩa **nằm ngoài biên**. Điều kiện $0<t<1$ cho dự đoán đúng nhưng vẫn có hinge loss dương.
- **Siêu phẳng phân tách** không phải duy nhất khi dữ liệu tách được. SVM chọn một siêu phẳng dựa trên tiêu chí biên lớn.
- **Biên cứng** không có slack; **biên mềm** cho slack và đánh đổi mức vi phạm với độ lớn $w$.
- Trong mục tiêu $\frac12\|w\|^2+C\sum_n\xi_n$, **$C$ lớn** tăng trọng số của slack, tức giảm mức chính quy hóa theo cách diễn giải tương đương. Đừng đảo chiều theo các biến thể viết mục tiêu khác.
- **Primal** tối ưu theo $w,b$; **dual** tối ưu theo $\alpha$. Không phải mọi mẫu đều là véc-tơ hỗ trợ.
- **Kernel** không phải một đặc trưng mới được tính ra rồi nhất thiết lưu lại. Nó cho phép tính tương tác trong không gian biến đổi qua tích vô hướng.
- **Zero-one loss** dễ diễn giải nhưng khó tối ưu trực tiếp; hinge loss là hàm lồi thay thế thường dùng trong SVM.

## 8. Câu hỏi ôn tập

### Câu 1

Một bộ phân loại nhị phân SVM thường nhận đầu vào và trả về dạng nhãn nào?

A. Một véc-tơ xác suất có tổng bằng một cho mọi bài toán  
B. Một giá trị liên tục không cần chuyển thành lớp  
C. Một trong hai nhãn, thường mã hóa là $+1$ hoặc $-1$  
D. Một nhãn bất kỳ trong tập số thực  

**Đáp án:** C. **Giải thích:** SVM nhị phân dự đoán một trong hai lớp; các nhãn khác có thể được mã hóa tương đương nhưng dạng thường dùng là $+1,-1$.

### Câu 2

Với $f(x)=\langle w,x\rangle+b$, nhận định nào đúng về siêu phẳng phân loại?

A. Nó gồm các điểm có $f(x)=0$, và $w$ vuông góc với nó.  
B. Nó gồm các điểm có $f(x)=1$, và $b$ là véc-tơ pháp tuyến.  
C. Nó là một véc-tơ có chiều bằng số lớp.  
D. Nó luôn đi qua gốc tọa độ bất kể giá trị $b$.  

**Đáp án:** A. **Giải thích:** Mặt mức không của hàm affine xác định siêu phẳng; $w$ là véc-tơ pháp tuyến, còn $b$ là hệ số chặn.

### Câu 3

Một ví dụ có nhãn thật $y=+1$ và $f(x)=-0.4$. Quy tắc phân loại theo dấu dự đoán lớp nào?

A. $+1$, vì nhãn thật dương quyết định dự đoán  
B. $-1$, vì giá trị hàm quyết định âm  
C. $+1$, vì độ lớn của giá trị nhỏ hơn một  
D. Không thể dự đoán nếu không biết $C$  

**Đáp án:** B. **Giải thích:** Dấu của $f(x)$ quyết định lớp dự đoán; giá trị âm thuộc phía lớp $-1$.

### Câu 4

Dữ liệu huấn luyện tách tuyến tính được và có nhiều siêu phẳng phân loại đúng. Tiêu chí hình học cốt lõi của SVM là gì?

A. Chọn siêu phẳng đi qua nhiều điểm nhất  
B. Chọn siêu phẳng có hệ số chặn bằng không  
C. Chọn siêu phẳng có ít đặc trưng đầu vào nhất  
D. Chọn siêu phẳng tối đa hóa khoảng cách tới các ví dụ gần nhất  

**Đáp án:** D. **Giải thích:** SVM tìm siêu phẳng có biên lớn nhất, thay vì chọn tùy ý một nghiệm phân tách.

### Câu 5

Điều kiện $y_n(\langle w,x_n\rangle+b)\geq1$ trong hard margin SVM có ý nghĩa gì?

A. Mọi mẫu phải nằm đúng phía và đạt ít nhất mức biên đã chuẩn hóa.  
B. Mọi mẫu được phép nằm sai phía nếu $C$ đủ lớn.  
C. Mọi mẫu phải có khoảng cách đúng bằng một đơn vị trong dữ liệu gốc.  
D. Tổng nhãn dương và âm phải bằng không.  

**Đáp án:** A. **Giải thích:** Ràng buộc yêu cầu mọi mẫu đúng phía và ngoài biên mức 1; hard margin không cho phép slack.

### Câu 6

Giả sử hai nhóm điểm chồng lấn nên không có siêu phẳng phân loại hoàn hảo. Cách mô hình hóa phù hợp trong SVM là gì?

A. Bỏ hàm quyết định và dùng khoảng cách Euclid làm nhãn  
B. Dùng biên mềm với biến slack không âm và phạt vi phạm  
C. Ép mọi điểm thỏa ràng buộc hard margin bằng cách bỏ nhãn  
D. Đặt tất cả hệ số đối ngẫu bằng không  

**Đáp án:** B. **Giải thích:** Biến slack cho phép mẫu vi phạm biên; mục tiêu vẫn phạt các vi phạm đó.

### Câu 7

Với một mẫu có $t=yf(x)=0.6$, hinge loss bằng bao nhiêu?

A. $0$  
B. $0.6$  
C. $0.4$  
D. $1.6$  

**Đáp án:** C. **Giải thích:** Hinge loss là $\max(0,1-t)$, nên với $t=0.6$ giá trị là $0.4$.

### Câu 8

Trong mục tiêu $\frac12\|w\|^2+C\sum_n\xi_n$, nếu tăng $C$ thì điều nào được nhấn mạnh hơn?

A. Giảm ảnh hưởng của các vi phạm slack  
B. Tăng hình phạt cho tổng slack so với hạng chuẩn hóa  
C. Buộc hệ số chặn $b$ phải bằng không  
D. Loại bỏ hoàn toàn các véc-tơ hỗ trợ  

**Đáp án:** B. **Giải thích:** $C$ nhân với tổng slack, nên tăng $C$ khiến việc giảm vi phạm được ưu tiên hơn trong đánh đổi mục tiêu.

### Câu 9

Trong biểu diễn dual, hệ số $\alpha_n$ của một ví dụ bằng không. Vai trò của ví dụ đó trong véc-tơ trọng số $w$ là gì?

A. Nó không góp trực tiếp vào tổng biểu diễn $w=\sum_n\alpha_n y_nx_n$.  
B. Nó buộc siêu phẳng đi qua chính điểm đó.  
C. Nó luôn là điểm phân loại sai.  
D. Nó quyết định duy nhất giá trị của $b$.  

**Đáp án:** A. **Giải thích:** Hệ số bằng không làm hạng tương ứng biến mất khỏi biểu diễn của $w$; ví dụ có hệ số dương được gọi là véc-tơ hỗ trợ.

### Câu 10

Vì sao biểu diễn dual thuận lợi khi muốn dùng kernel?

A. Dual loại bỏ nhu cầu sử dụng nhãn huấn luyện.  
B. Dual thay mọi tích vô hướng bằng khoảng cách Manhattan.  
C. Dual chỉ dùng được khi số mẫu bằng số đặc trưng.  
D. Dữ liệu đi vào qua tích vô hướng giữa cặp mẫu, có thể thay bằng giá trị kernel.  

**Đáp án:** D. **Giải thích:** Kernel cung cấp tích vô hướng trong không gian đặc trưng mà không cần dựng tường minh ánh xạ.

### Câu 11

Trong dual SVM biên mềm, hệ số đối ngẫu thỏa ràng buộc nào?

A. $\alpha_n\geq C$ với mọi $n$ và tổng bằng một  
B. $0\leq\alpha_n\leq C$ và $\sum_n y_n\alpha_n=0$  
C. $\alpha_n$ chỉ nhận giá trị $-1$ hoặc $+1$  
D. $\sum_n\alpha_n=0$ và $\alpha_n$ không bị chặn trên  

**Đáp án:** B. **Giải thích:** Đây là các ràng buộc hộp và ràng buộc đẳng thức của dual SVM biên mềm.

### Câu 12

Đúng hay sai: Hinge loss bằng không khi mẫu đúng phía và có $t=yf(x)\geq1$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Theo định nghĩa $\max(0,1-t)$, loss bằng không khi $t$ ít nhất bằng 1.

### Câu 13

Đúng hay sai: Một mẫu được phân loại đúng thì chắc chắn nằm ngoài biên và có hinge loss bằng không.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mẫu có thể đúng phía nhưng nằm trong biên, tức $0<t<1$, nên hinge loss vẫn dương.

### Câu 14

Nêu khác biệt chính giữa zero-one loss và hinge loss trong huấn luyện SVM.

**Đáp án:** Zero-one loss chỉ đếm đúng hoặc sai và dẫn đến bài toán tổ hợp khó tối ưu trực tiếp. Hinge loss phạt cả mẫu trong biên và là hàm thay thế thuận tiện cho tối ưu SVM.

### Câu 15

Bao lồi của một tập điểm được tạo từ những tổ hợp nào?

**Đáp án:** Đó là tập các tổ hợp lồi của điểm: trọng số mỗi điểm không âm và tổng các trọng số bằng một.

## 9. Tóm tắt kiến thức

- Hàm quyết định $f(x)=\langle w,x\rangle+b$ xác định siêu phẳng và phía dự đoán.
- SVM chọn siêu phẳng có biên lớn; biên cứng yêu cầu không vi phạm.
- Biên mềm dùng slack để dung nạp dữ liệu khó tách, còn $C$ cân bằng slack với độ lớn của $w$.
- Hinge loss bằng không khi $yf(x)\geq1$ và dương khi mẫu ở trong hoặc sai phía biên.
- Dual biểu diễn $w$ qua các mẫu có hệ số đối ngẫu khác không; đó là véc-tơ hỗ trợ.
- Kernel cho phép tạo ranh giới phi tuyến bằng phép tính tích vô hướng trong không gian đặc trưng.
- Bao lồi là tập các tổ hợp lồi; khoảng cách giữa hai bao lồi giúp nhìn SVM từ hình học.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo gợi ý là cài đặt một quy trình học máy nhỏ để so sánh hồi quy, PCA, GMM và SVM trên dữ liệu phù hợp.
