---
id: "toan-hoc-may-2--22"
title: "Bài toán đối ngẫu và vai trò của các véc-tơ hỗ trợ"
description: "Giải thích cách suy ra bài toán đối ngẫu của SVM, đọc ý nghĩa các hệ số nhân và xác định những điểm dữ liệu chi phối ranh giới phân loại."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "svm", "classification", "optimization"]
objectives:
  - "Giải thích vì sao có thể chuẩn hóa biên về 1 và liên hệ với bài toán SVM nguyên thủy."
  - "Viết bài toán đối ngẫu SVM mềm và giải thích vai trò của các hệ số nhân Lagrange."
  - "Phân biệt véc-tơ hỗ trợ với điểm nằm ngoài biên và mô tả ảnh hưởng của chúng lên siêu phẳng."
  - "Liên hệ biến dư, hinge loss và tham số C trong SVM mềm."
prerequisites:
  - "Bài trước: Siêu phẳng phân tách, biên và SVM nguyên thủy"
assessment: true
---

# Bài toán đối ngẫu và vai trò của các véc-tơ hỗ trợ

> [!SUMMARY] Tóm tắt nhanh
> Bài học chuyển từ cách tối ưu trực tiếp siêu phẳng sang bài toán đối ngẫu, nơi dữ liệu đi vào qua tích vô hướng. Các hệ số đối ngẫu cho biết điểm nào thực sự neo ranh giới; đó là các véc-tơ hỗ trợ.

## 1. Tổng quan

Ở [Siêu phẳng phân tách, biên và SVM nguyên thủy](./01-sieu-phang-phan-tach-bien-va-svm-nguyen-thuy.md), ta chọn véc-tơ pháp tuyến $w$ và hệ số chặn $b$ để có biên rộng. Nhưng với nhiều đặc trưng, tối ưu trực tiếp trong không gian tham số không phải góc nhìn duy nhất. Dùng nhân tử Lagrange, ta có thể viết lại bài toán bằng hệ số gắn với từng ví dụ huấn luyện. Cách viết này làm lộ ra vai trò đặc biệt của một số điểm dữ liệu, đồng thời chuẩn bị cho kernel và thuật toán giải số ở [Kernel, giải số và cách đặt bài toán tối ưu](./03-kernel-giai-so-va-cach-dat-bai-toan-toi-uu.md).

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao có thể chuẩn hóa biên về 1 và liên hệ với bài toán SVM nguyên thủy.
- [ ] Viết bài toán đối ngẫu SVM mềm và giải thích vai trò của các hệ số nhân Lagrange.
- [ ] Phân biệt véc-tơ hỗ trợ với điểm nằm ngoài biên và mô tả ảnh hưởng của chúng lên siêu phẳng.
- [ ] Liên hệ biến dư, hinge loss và tham số C trong SVM mềm.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Siêu phẳng phân tách, biên và SVM nguyên thủy](./01-sieu-phang-phan-tach-bien-va-svm-nguyen-thuy.md). Cần nhớ hàm quyết định $f(x)=\langle w,x\rangle+b$, nhãn $y_n\in\{-1,+1\}$, và điều kiện biên $y_nf(x_n)\geq1$. Một bài toán đối ngẫu thường tạo ra từ bài toán nguyên thủy bằng cách đưa các ràng buộc vào hàm Lagrange rồi tối ưu theo biến ban đầu.

## 4. Thử đoán trước

1. Nếu một điểm nằm rất xa biên và được phân loại đúng, nó có nhất thiết quyết định vị trí biên không?
2. Vì sao hệ số gắn với từng điểm có thể bằng không?
3. Nếu cho phép một số điểm vi phạm biên, đại lượng nào trong hàm mục tiêu phạt các vi phạm đó?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn hóa biên và bài toán nguyên thủy

Khoảng cách có dấu từ $x$ đến siêu phẳng là $f(x)/\|w\|$. Ta có thể nhân đồng thời $w,b$ với một số dương mà không đổi siêu phẳng $f(x)=0$. Vì thế, với dữ liệu phân tách tuyến tính, ta chọn thang đo sao cho điểm gần nhất thỏa $y_nf(x_n)=1$. Khi ấy khoảng cách từ siêu phẳng đến mỗi biên song song là $1/\|w\|$, và độ rộng toàn biên là $2/\|w\|$.

Tối đa hóa khoảng cách này tương đương tối thiểu hóa bình phương chuẩn. Bài toán biên cứng là
$$\min_{w,b}\frac12\|w\|^2\quad\text{với điều kiện } y_n(\langle w,x_n\rangle+b)\geq1.$$

Đây gọi là biên cứng vì mọi ví dụ phải ở đúng phía và ngoài biên. Bình phương là hàm tăng theo chuẩn không âm; hệ số $1/2$ không đổi nghiệm mà làm đạo hàm gọn hơn. Ràng buộc biên bằng 1 là cách chuẩn hóa, tương đương với việc tối đa hóa biên khi chuẩn véc-tơ pháp tuyến được cố định.

### 5.2. Từ biên cứng sang đối ngẫu

Với mỗi ràng buộc, gắn một hệ số Lagrange $\alpha_n\geq0$. Hàm Lagrange của bài toán biên cứng là
$$L(w,b,\alpha)=\frac12\|w\|^2-\sum_n\alpha_n[y_n(\langle w,x_n\rangle+b)-1].$$

Tối thiểu hóa theo $w,b$ cho điều kiện dừng $w=\sum_n\alpha_ny_nx_n$ và $\sum_n\alpha_ny_n=0$. Thay lại vào hàm Lagrange, ta được bài toán đối ngẫu:
$$\max_\alpha\sum_n\alpha_n-\frac12\sum_{n,m}\alpha_n\alpha_my_ny_m\langle x_n,x_m\rangle,$$
$$\text{với }\alpha_n\geq0,\qquad \sum_n\alpha_ny_n=0.$$

Điểm đáng chú ý là mục tiêu chỉ cần các tích vô hướng giữa từng cặp dữ liệu. Véc-tơ $w$ được khôi phục từ hệ số tối ưu $\alpha_n^*$; nó không cần được tìm như một biến trực tiếp trong bài toán đối ngẫu.

### 5.3. Biên mềm, biến dư và C

Dữ liệu thực tế có thể không tách tuyến tính. **Soft margin SVM** (SVM biên mềm) đưa vào biến dư $\xi_n\geq0$ cho mỗi ví dụ:
$$\min_{w,b,\xi}\frac12\|w\|^2+C\sum_n\xi_n,$$
$$y_nf(x_n)\geq1-\xi_n,\qquad \xi_n\geq0.$$

Biến dư đo mức thiếu hụt so với yêu cầu biên: $\xi_n=0$ có thể là đúng ngoài biên; $0<\xi_n<1$ thường là đúng phía nhưng ở trong biên; $\xi_n>1$ nghĩa là điểm đã qua ranh giới và bị phân loại sai. Tham số $C>0$ cân bằng giữa biên rộng và tổng vi phạm. Trong quy ước này, $C$ lớn phạt vi phạm mạnh, ưu tiên làm các ví dụ thỏa biên; do đó mức chính quy hóa hiệu dụng thấp hơn. $w$ được chính quy hóa, còn $b$ không có trong hạng chính quy hóa.

Đối ngẫu biên mềm giữ nguyên hàm mục tiêu theo $\alpha$, nhưng có thêm giới hạn trên:
$$\max_\alpha\sum_n\alpha_n-\frac12\sum_{n,m}\alpha_n\alpha_my_ny_m\langle x_n,x_m\rangle,$$
$$0\leq\alpha_n\leq C,\qquad\sum_n\alpha_ny_n=0.$$

### 5.4. Véc-tơ hỗ trợ và điều kiện tối ưu

**Support vector** (véc-tơ hỗ trợ) là ví dụ huấn luyện có hệ số đối ngẫu khác không. Do $w=\sum_n\alpha_ny_nx_n$, điểm có $\alpha_n=0$ không đóng góp trực tiếp vào hướng của siêu phẳng. Với biên mềm, các điều kiện KKT cho ta cách đọc hữu ích: $\alpha_n=0$ thường ứng với điểm ngoài biên; $0<\alpha_n<C$ ứng với điểm đúng sát biên; $\alpha_n=C$ có thể ứng với điểm trong biên hoặc bị phân loại sai. Các trạng thái biên đặc biệt phụ thuộc dữ liệu và nghiệm.

| Trạng thái | Hệ số đối ngẫu | Ý nghĩa hình học thường gặp |
|---|---:|---|
| Ngoài biên, đúng phía | $\alpha_n=0$ | Không neo trực tiếp siêu phẳng |
| Nằm trên biên | $0<\alpha_n<C$ | Đóng góp vào véc-tơ pháp tuyến |
| Trong biên hoặc sai phía | $\alpha_n=C$ | Được phép vi phạm, vẫn ảnh hưởng nghiệm |

Từ nghiệm đối ngẫu, hàm quyết định có dạng
$$f(x)=\sum_n\alpha_n^*y_n\langle x_n,x\rangle+b.$$

### 5.5. Hinge loss là cách nhìn theo từng ví dụ

**Hinge loss** (mất mát bản lề) cho một ví dụ được định nghĩa là $\ell(t)=\max(0,1-t)$ với $t=yf(x)$. Nếu $t\geq1$, mất mát bằng không. Nếu $0<t<1$, dự đoán đúng nhưng điểm nằm trong biên nên vẫn bị phạt. Nếu $t<0$, điểm sai phía và mức phạt tăng tuyến tính khi điểm đi xa hơn về phía sai.

Do đó SVM mềm cũng có thể viết thành bài toán không ràng buộc:
$$\min_{w,b}\frac12\|w\|^2+C\sum_n\max(0,1-y_nf(x_n)).$$

Hạng đầu là **regularizer** (hạng chính quy hóa), còn hạng sau là tổng mất mát. **Zero-one loss** (mất mát không-một) chỉ đếm sai hay đúng, nhưng không lồi theo tham số và dẫn đến tối ưu tổ hợp khó hơn. Hinge loss là một chặn trên lồi của mất mát này, nên hữu ích cho tối ưu liên tục. Bình phương thường dùng trong hồi quy không phản ánh trực tiếp cấu trúc nhãn nhị phân.

### 5.6. Sơ đồ quan hệ giữa hai cách viết

```mermaid
flowchart TD
A["Dữ liệu và nhãn"] --> B["Bài toán nguyên thủy"]
B --> C["Nhân tử Lagrange"]
C --> D["Bài toán đối ngẫu"]
D --> E["Hệ số alpha"]
E --> F["Véc-tơ hỗ trợ"]
F --> G["Siêu phẳng quyết định"]
```

## 6. Giải thích chi tiết

Đối ngẫu không chỉ là phép biến đổi đại số. Nó thay câu hỏi “tìm một véc-tơ $w$ trong không gian đặc trưng” bằng “gán trọng số cho ví dụ huấn luyện sao cho các ràng buộc cân bằng”. Tổng có trọng số $\sum_n\alpha_ny_nx_n$ tạo nên $w$. Những điểm có trọng số bằng không không góp vào tổng này, vì vậy tập véc-tơ hỗ trợ thường nhỏ hơn tập huấn luyện và tóm tắt điểm neo của ranh giới.

> [!TIP] Đọc hệ số alpha
> Hãy nhìn $\alpha_n$ cùng nhãn và vị trí điểm. Hệ số dương nói rằng điểm tham gia biểu diễn siêu phẳng; trong biên mềm, hệ số chạm trần $C$ thường báo hiệu điểm bị phép tối ưu xử lý trong vùng vi phạm.

Không nên suy ra rằng mọi điểm gần ranh giới đều có cùng ảnh hưởng. Trong nghiệm biên cứng, điểm nằm đúng trên biên có thể có hệ số dương; điểm ở xa thường có hệ số không. Với biên mềm, điểm sai phía vẫn có thể ảnh hưởng mạnh. Số véc-tơ hỗ trợ và vị trí của chúng phụ thuộc dữ liệu, đặc trưng, $C$ và nghiệm tối ưu.

> [!WARNING] Không đồng nhất C
> Trong công thức đang dùng, $C$ nhân tổng biến dư hoặc tổng hinge loss. $C$ lớn nghĩa là phạt vi phạm mạnh. Một số tài liệu đặt hệ số nghịch đảo ở trước hạng chuẩn hóa, nên trực giác về tham số ở dạng đó cần được đổi tương ứng.

Đối ngẫu cũng giải thích vì sao kernel có thể hữu ích: nếu tích vô hướng $\langle x_n,x_m\rangle$ được thay bằng một hàm kernel hợp lệ, biểu thức quyết định vẫn dùng dữ liệu qua từng cặp. Phần tiếp theo sẽ tập trung vào cách khai thác đặc điểm này và cách giải bài toán trên thực tế.

## 7. Ví dụ minh họa

Giả sử một SVM biên mềm có ba điểm huấn luyện và nghiệm đối ngẫu lần lượt là $\alpha_1=0$, $\alpha_2=0.4$, $\alpha_3=C$, với nhãn tương ứng $+1,-1,+1$. Đây là ví dụ minh họa bằng ký hiệu, không phải kết quả thực nghiệm.

1. Từ $w=\sum_n\alpha_ny_nx_n$, điểm thứ nhất không góp vào $w$ vì hệ số bằng không.
2. Điểm thứ hai góp thành phần $0.4(-1)x_2=-0.4x_2$.
3. Điểm thứ ba góp thành phần $C(+1)x_3=Cx_3$; do hệ số chạm trần, điểm này có thể đang ở trong biên hoặc sai phía.
4. Hàm quyết định được tính bằng tổng có trọng số các tích vô hướng với điểm mới, rồi cộng $b$. Dấu của kết quả cho nhãn dự đoán.

Lý do phép tính chỉ cần hai điểm là véc-tơ hỗ trợ rất rõ: điểm có hệ số không triệt tiêu khỏi biểu thức. Tuy vậy, muốn tính ranh giới số cụ thể vẫn cần tọa độ điểm và giá trị $b$.

## 8. Thực hành

Cho một điểm có nhãn $+1$ với điểm số $f(x)=0.6$, và một điểm có nhãn $-1$ với điểm số $f(x)=-1.4$. Dùng hinge loss và xem hai điểm độc lập.

- [ ] Tính $t=yf(x)$ cho mỗi điểm.
- [ ] Tính hinge loss của mỗi điểm.
- [ ] Nêu điểm nào nằm trong biên và điểm nào không bị phạt.
- [ ] Giải thích vì sao điểm đúng phía vẫn có thể có mất mát dương.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Điểm thứ nhất có $t=0.6$, nên mất mát là $\max(0,1-0.6)=0.4$. Điểm thứ hai có $t=(-1)(-1.4)=1.4$, nên mất mát bằng $0$. Điểm thứ nhất đúng phía nhưng chưa đạt biên đơn vị; điểm thứ hai vượt biên nên không bị phạt.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đối ngẫu với một mô hình khác** — đây là cách viết lại cùng bài toán tối ưu dưới các giả thiết thích hợp.
- **Nhầm hệ số dương với điểm bị phân loại sai** — $\alpha_n>0$ chỉ nói điểm có đóng góp; điểm có thể nằm đúng trên biên.
- **Nhầm điểm nằm trong biên với điểm sai nhãn** — $0<t<1$ là đúng phía nhưng vẫn chịu hinge loss.
- **Nhầm $C$ lớn với chính quy hóa mạnh** — theo quy ước ở đây, $C$ lớn ưu tiên giảm vi phạm hơn.

## 10. Giải thích bằng lời của bạn

1. Vì sao chuẩn hóa điểm gần nhất về điểm số 1 không làm mất tính tổng quát của bài toán biên cứng?
2. Hãy giải thích vai trò của $\alpha_n$ trong biểu thức của $w$.
3. Một ví dụ có thể có hinge loss dương trong trường hợp nào dù dự đoán đúng?
4. So sánh tác động của $C$ nhỏ và $C$ lớn trong cách viết SVM mềm ở bài này.

## 11. Câu hỏi ôn tập

### Câu 1

Trong bài toán đối ngẫu SVM biên cứng, điều kiện nào ràng buộc các hệ số đối ngẫu?

A. $\alpha_n\leq0$ và $\sum_n\alpha_n=1$  
B. $\alpha_n\geq0$ và $\sum_n\alpha_ny_n=0$  
C. $\alpha_n=1$ với mọi điểm  
D. $\sum_n\alpha_nx_n=0$ bắt buộc theo từng tọa độ  

**Đáp án:** B. **Giải thích:** Hệ số không âm đến từ ràng buộc bất đẳng thức, còn điều kiện tổng có nhãn bằng không đến từ tối ưu theo $b$.

### Câu 2

Trong nghiệm SVM, véc-tơ hỗ trợ là ví dụ nào?

A. Ví dụ có hệ số đối ngẫu khác không.  
B. Ví dụ luôn bị phân loại sai.  
C. Ví dụ xa ranh giới nhất trong tập huấn luyện.  
D. Ví dụ có nhãn dương bất kể vị trí.  

**Đáp án:** A. **Giải thích:** Điểm có hệ số khác không đóng góp vào biểu diễn của $w$; nó không nhất thiết bị phân loại sai.

### Câu 3

Một điểm có nhãn $+1$ và $f(x)=0.7$. Hinge loss của điểm đó bằng bao nhiêu?

A. $0$  
B. $0.3$  
C. $0.7$  
D. $1.7$  

**Đáp án:** B. **Giải thích:** $t=yf(x)=0.7$, nên $\max(0,1-t)=0.3$.

### Câu 4

Trong SVM mềm với mục tiêu $\frac12\|w\|^2+C\sum_n\xi_n$, phát biểu nào đúng về $C$?

A. $C$ chỉ thay đổi nhãn của dữ liệu.  
B. $C$ lớn làm biến dư không còn bị phạt.  
C. $C$ lớn tăng mức phạt cho tổng vi phạm biên.  
D. $C$ lớn bắt buộc mọi điểm nằm đúng trên biên.  

**Đáp án:** C. **Giải thích:** $C$ nhân tổng biến dư, nên tăng $C$ làm phép tối ưu ưu tiên giảm vi phạm mạnh hơn.

### Câu 5

Chọn các phát biểu đúng về SVM biên mềm (chọn nhiều).

A. Điểm có $0<yf(x)<1$ nằm đúng phía nhưng trong biên.  
B. Hinge loss luôn bằng không khi dự đoán đúng phía.  
C. Điểm có $yf(x)<0$ nằm sai phía siêu phẳng.  
D. Biến dư chỉ được dùng khi điểm nằm ngoài biên.  

**Đáp án:** A, C. **Giải thích:** Hinge loss phạt điểm đúng phía nhưng chưa đạt biên, và giá trị margin âm cho biết sai phía. Biến dư đặc biệt cần cho vi phạm; điểm ngoài biên không cần biến dư dương.

### Câu 6

Đúng hay sai: Trong công thức SVM mềm $\frac12\|w\|^2+C\sum_n\xi_n$, véc-tơ $w$ được chính quy hóa còn hệ số chặn $b$ không xuất hiện trong hạng chính quy hóa.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hạng chuẩn hóa chỉ chứa $w$; $b$ vẫn tham gia các ràng buộc nhưng không bị phạt trực tiếp ở hạng này.

### Câu 7

Vì sao hinge loss được dùng thay cho zero-one loss trong SVM?

**Đáp án:** Hinge loss phạt cả điểm nằm trong biên và tăng tuyến tính khi điểm ở sai phía, đồng thời là một hàm lồi phù hợp hơn cho tối ưu liên tục. Zero-one loss chỉ đếm đúng sai và làm bài toán tìm tham số khó tối ưu trực tiếp.

### Câu 8

Một nghiệm SVM có $w=\sum_n\alpha_ny_nx_n$. Nếu $\alpha_k=0$, có thể kết luận gì về vai trò trực tiếp của điểm $x_k$ trong biểu diễn $w$?

**Đáp án:** Điểm $x_k$ không đóng góp trực tiếp vào tổng tạo nên $w$, dù nó vẫn thuộc tập huấn luyện và có thể hữu ích cho việc đánh giá dữ liệu.

## 12. Tóm tắt kiến thức

- Chuẩn hóa điểm gần nhất về điểm số 1 biến tối đa hóa biên thành tối thiểu hóa $\frac12\|w\|^2$.
- Đối ngẫu biểu diễn véc-tơ pháp tuyến bằng tổng có trọng số của các ví dụ: $w=\sum_n\alpha_ny_nx_n$.
- Véc-tơ hỗ trợ là điểm có hệ số đối ngẫu khác không và có thể neo vị trí siêu phẳng.
- SVM mềm dùng biến dư để cho phép vi phạm; $C$ cân bằng biên với tổng mức vi phạm.
- Hinge loss là mất mát lồi phạt điểm nằm trong biên, kể cả khi phân loại đúng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning
- Tối ưu hóa lồi và điều kiện Karush-Kuhn-Tucker

## 14. Bài học tiếp theo

Học [Kernel, giải số và cách đặt bài toán tối ưu](./03-kernel-giai-so-va-cach-dat-bai-toan-toi-uu.md) để hiểu cách tích vô hướng trong đối ngẫu mở rộng ranh giới phi tuyến và cách triển khai phép tối ưu.
