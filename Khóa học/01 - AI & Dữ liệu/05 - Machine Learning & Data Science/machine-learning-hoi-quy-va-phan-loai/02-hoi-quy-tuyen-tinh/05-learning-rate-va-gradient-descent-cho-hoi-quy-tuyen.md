---
id: "ml-sml--08"
title: "Learning rate và gradient descent cho hồi quy tuyến tính"
description: "Giải thích cách learning rate điều khiển gradient descent, tính đạo hàm riêng và theo dõi quá trình tối ưu hàm chi phí hồi quy tuyến tính."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "gradient-descent", "learning-rate"]
objectives:
  - "Giải thích ảnh hưởng của learning rate quá nhỏ hoặc quá lớn đến quá trình tối ưu."
  - "Tính đạo hàm riêng của hàm chi phí bình phương theo w và b."
  - "Mô tả cách batch gradient descent cập nhật đồng thời w và b."
  - "Theo dõi đường học qua giá trị hàm chi phí và nhận biết hội tụ trên hàm lồi."
prerequisites:
  - "Gradient descent: ý tưởng và công thức cập nhật"
assessment: true
---

# Learning rate và gradient descent cho hồi quy tuyến tính

> [!SUMMARY] Tóm tắt nhanh
> Learning rate quyết định độ dài mỗi bước cập nhật của gradient descent. Bài này nối công thức cập nhật với đạo hàm của hàm chi phí hồi quy tuyến tính, đồng thời chỉ cách theo dõi xem quá trình học đang tiến gần cực tiểu hay không.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Gradient descent: ý tưởng và công thức cập nhật](./04-gradient-descent-y-tuong-va-cong-thuc-cap-nhat.md), ta đã biết tham số được cập nhật theo hướng làm giảm hàm chi phí. Còn một câu hỏi thực tế: bước đi dài bao nhiêu là hợp lý? Bài này tập trung vào **learning rate** (tốc độ học), cách tính độ dốc của chi phí theo hai tham số $w$ và $b$, và việc lặp cập nhật trên toàn bộ tập huấn luyện. Những ý này giúp ta phân biệt một quá trình đang học chậm, đang ổn định hay đang mất ổn định.

## 2. Mục tiêu học tập

- [ ] Giải thích ảnh hưởng của learning rate quá nhỏ hoặc quá lớn đến quá trình tối ưu.
- [ ] Tính đạo hàm riêng của hàm chi phí bình phương theo $w$ và $b$.
- [ ] Mô tả cách batch gradient descent cập nhật đồng thời $w$ và $b$.
- [ ] Theo dõi đường học qua giá trị hàm chi phí và nhận biết hội tụ trên hàm lồi.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Gradient descent: ý tưởng và công thức cập nhật](./04-gradient-descent-y-tuong-va-cong-thuc-cap-nhat.md). Hai ý cần nhớ là mô hình dự đoán $hat{y}=wx+b$, và hàm chi phí bình phương đo độ lệch giữa dự đoán với giá trị thực. Với $m$ ví dụ huấn luyện, ta dùng

$$J(w,b)=\frac{1}{2m}\sum_{i=1}^{m}(wx^{(i)}+b-y^{(i)})^2.$$

Ký hiệu $x^{(i)}$ và $y^{(i)}$ lần lượt là đầu vào và mục tiêu của ví dụ thứ $i$; $hat{y}^{(i)}=wx^{(i)}+b$ là dự đoán. Hệ số $1/2$ giúp đạo hàm gọn hơn.

## 4. Thử đoán trước

1. Nếu learning rate rất nhỏ, chi phí có thể vẫn giảm không?
2. Nếu chi phí tăng vọt qua các vòng cập nhật, bạn sẽ nghi ngờ điều gì?
3. Vì sao cần tính độ dốc trên nhiều ví dụ thay vì chỉ một ví dụ?

## 5. Kiến thức cốt lõi

### 5.1. Learning rate điều khiển kích thước bước

Trong mỗi vòng, gradient descent điều chỉnh tham số ngược chiều độ dốc. Với learning rate $alpha$, quy tắc cập nhật là

$$w:=w-\alpha\frac{\partial J}{\partial w},\qquad b:=b-\alpha\frac{\partial J}{\partial b}.$$

Đạo hàm cho biết hướng và độ dốc cục bộ; $alpha$ nhân độ dốc để tạo ra bước cập nhật. Khi $alpha$ nhỏ, các bước thường ngắn, nên tiến trình ổn định nhưng có thể cần nhiều vòng để giảm chi phí đáng kể. Khi $alpha$ quá lớn, bước có thể vượt qua vùng thấp nhất, nhảy qua lại hoặc làm chi phí tăng thay vì giảm.

### 5.2. Đạo hàm riêng theo $w$ và $b$

Áp dụng quy tắc dây chuyền cho hàm chi phí bình phương, ta được

$$\frac{\partial J}{\partial w}=\frac{1}{m}\sum_{i=1}^{m}(wx^{(i)}+b-y^{(i)})x^{(i)},$$

$$\frac{\partial J}{\partial b}=\frac{1}{m}\sum_{i=1}^{m}(wx^{(i)}+b-y^{(i)}).$$

Đạo hàm theo $w$ nhân sai số với đầu vào vì thay đổi độ dốc tác động mạnh hơn ở các giá trị $x$ lớn. Đạo hàm theo $b$ lấy trung bình sai số, bởi thay đổi hệ số chặn dịch mọi dự đoán lên hoặc xuống cùng một lượng. Hai đạo hàm được tính tại cùng cặp tham số hiện tại.

### 5.3. Batch gradient descent

**Batch gradient descent** (gradient descent theo toàn bộ lô) tính gradient bằng tất cả $m$ ví dụ huấn luyện trước mỗi lần cập nhật. Hai tổng trong công thức đạo hàm chính là phần “batch”: mỗi ví dụ đóng góp sai số vào một gradient chung. Sau đó, thuật toán cập nhật $w$ và $b$ đồng thời, cùng dựa trên giá trị tham số trước cập nhật.

```mermaid
flowchart LR
 A["Tham số hiện tại"] --> B["Dự đoán trên toàn bộ tập"]
 B --> C["Tính sai số và hai đạo hàm"]
 C --> D["Cập nhật w và b"]
 D --> E["Đo J mới"]
 E --> B
```

### 5.4. Hàm lồi và cực tiểu

Với hồi quy tuyến tính một đặc trưng và hàm chi phí bình phương, $J(w,b)$ là hàm lồi theo hai tham số. Có thể hình dung bề mặt chi phí như một chiếc bát: điểm thấp nhất là cực tiểu toàn cục. Khi bài toán có nghiệm xác định tốt (dữ liệu có đủ thông tin để xác định đường thẳng), hàm có một cực tiểu; các đường đồng mức quanh đó có dạng bầu dục. Nếu đặc trưng suy biến, cực tiểu vẫn có thể không duy nhất, dù hàm vẫn lồi. Learning rate phù hợp giúp các bước đi hướng về vùng thấp nhất.

### 5.5. Đường học

**Đường học** (learning curve trong ngữ cảnh tối ưu) là cách theo dõi giá trị $J$ qua các vòng cập nhật. Ta ghi lại chi phí sau mỗi vòng hoặc sau một số vòng, rồi xem xu hướng. Nếu chi phí giảm và dần thay đổi rất ít, quá trình có dấu hiệu hội tụ. Nếu chi phí dao động mạnh hoặc tăng, learning rate có thể quá lớn; nếu giảm đều nhưng cực chậm, learning rate có thể quá nhỏ.

| Quan sát qua các vòng | Diễn giải có thể có | Hành động kiểm tra |
|---|---|---|
| Chi phí giảm khá đều | Cập nhật đang đi theo hướng có ích | Tiếp tục theo dõi |
| Chi phí giảm rất chậm | Bước cập nhật có thể quá nhỏ | Thử learning rate lớn hơn một cách có kiểm soát |
| Chi phí dao động hoặc tăng | Bước có thể quá lớn | Giảm learning rate và quan sát lại |
| Chi phí gần như đứng yên | Có thể đã hội tụ hoặc gradient rất nhỏ | Kiểm tra tham số và tiêu chí dừng |

## 6. Giải thích chi tiết

Độ dốc là thông tin về hướng tăng nhanh nhất của hàm chi phí. Gradient descent trừ gradient, nên đi theo hướng giảm cục bộ. Tuy nhiên, gradient không tự quyết định bước dài bao nhiêu. $alpha$ quá bé làm mỗi lần chỉnh đường thẳng rất ít; $alpha$ quá lớn khiến đường thẳng thay đổi quá mức, nên sai số có thể tệ hơn ở vòng kế tiếp.

Với batch gradient descent, mỗi vòng cần quét toàn bộ tập huấn luyện để tính hai tổng. Điều này có lợi vì gradient phản ánh toàn bộ dữ liệu tại thời điểm cập nhật, nhưng khi tập rất lớn, một vòng có thể tốn công tính toán. Trong bài này, trọng tâm là công thức dùng toàn bộ tập; các phương án cập nhật khác có thể dùng một phần dữ liệu ở mỗi bước.

> [!TIP] Theo dõi chi phí
> Ghi lại $J(w,b)$ sau mỗi vòng là cách đơn giản để phát hiện bước nhảy bất thường. Hãy so sánh xu hướng qua nhiều vòng, không kết luận chỉ từ một giá trị riêng lẻ.

> [!WARNING] Bước quá lớn
> Chi phí tăng liên tiếp hoặc dao động mạnh là dấu hiệu đáng kiểm tra learning rate. Giảm $alpha$ rồi chạy lại từ tham số khởi tạo có thể giúp xác định vấn đề; không nên mặc định rằng thêm vòng lặp sẽ sửa được bước cập nhật quá lớn.

> [!NOTE] Cực tiểu và dữ liệu
> Tính lồi cho biết không có các “hố” địa phương tách biệt như một số hàm phi lồi. Nó không đảm bảo mọi bộ dữ liệu đều xác định duy nhất cả $w$ và $b$; cần dữ liệu có thông tin đủ để phân biệt các đường thẳng.

## 7. Ví dụ minh họa

Giả sử một mô hình dự đoán một đại lượng từ đầu vào $x$, với hai ví dụ huấn luyện $(1,2)$ và $(2,3)$. Ta bắt đầu ở $w=0$, $b=0$ và chọn $alpha=0.1$. Các con số trong ví dụ này được tính tay.

**Bước 1: Tính dự đoán và sai số.** Cả hai dự đoán đều bằng $0$. Theo quy ước sai số dự đoán trừ giá trị thật, sai số là $-2$ và $-3$.

**Bước 2: Tính đạo hàm.** Với $m=2$,

$$\frac{\partial J}{\partial w}=\frac{(-2)(1)+(-3)(2)}{2}=-4,$$

$$\frac{\partial J}{\partial b}=\frac{-2+(-3)}{2}=-2.5.$$

Đạo hàm âm nghĩa là tăng tham số theo hướng tương ứng sẽ làm giảm chi phí tại điểm hiện tại.

**Bước 3: Cập nhật cùng lúc.** Dùng tham số cũ cho cả hai đạo hàm:

$$w_{mới}=0-0.1(-4)=0.4,\qquad b_{mới}=0-0.1(-2.5)=0.25.$$

**Bước 4: Đo lại chi phí.** Dự đoán mới là $0.65$ khi $x=1$ và $1.05$ khi $x=2$. Chi phí bình phương trung bình có hệ số $1/2$ là

$$J=\frac{(0.65-2)^2+(1.05-3)^2}{2\cdot 2}=1.45125.$$

Chi phí ban đầu là $\frac{2^2+3^2}{4}=3.25$, nên sau vòng cập nhật này chi phí giảm. Ta chưa kết luận đã hội tụ; cần tiếp tục theo dõi nhiều vòng.

## 8. Thực hành

Một tập huấn luyện gồm $(1,1)$ và $(3,2)$. Mô hình hiện tại có $w=0$, $b=0$, learning rate $alpha=0.1$. Hãy tự tính hai đạo hàm, cập nhật cả hai tham số đồng thời, rồi tính chi phí mới.

- [ ] Tính dự đoán và sai số của từng ví dụ.
- [ ] Tính $\partial J/\partial w$ và $\partial J/\partial b$.
- [ ] Cập nhật $w$ và $b$ bằng tham số hiện tại.
- [ ] Tính $J$ mới và so sánh với chi phí ban đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hai dự đoán ban đầu đều bằng $0$, nên sai số là $-1$ và $-2$. Do đó $\partial J/\partial w=((-1)(1)+(-2)(3))/2=-3.5$ và $\partial J/\partial b=(-1-2)/2=-1.5$. Cập nhật đồng thời cho $w=0.35$, $b=0.15$. Dự đoán mới là $0.5$ và $1.2$, vì vậy $J=((0.5-1)^2+(1.2-2)^2)/4=0.2225$. Chi phí ban đầu là $1.25$, nên chi phí giảm sau bước này.

</details>

## 9. Những lỗi thường gặp

- **Nhầm learning rate với gradient** — gradient do hàm chi phí và tham số hiện tại quyết định; learning rate là hệ số ta chọn để điều chỉnh kích thước bước.
- **Nhầm đạo hàm riêng với sai số** — đạo hàm theo $b$ là trung bình sai số, còn đạo hàm theo $w$ là trung bình sai số nhân với đầu vào.
- **Nhầm cập nhật đồng thời với cập nhật tuần tự** — trong một vòng chuẩn, cả hai đạo hàm được tính từ cùng cặp tham số cũ rồi mới cập nhật cả $w$ và $b$.
- **Nhầm chi phí giảm một lần với hội tụ** — một bước tốt chưa chứng minh đã tới cực tiểu; cần xem xu hướng qua nhiều vòng.

## 10. Giải thích bằng lời của bạn

1. Learning rate làm thay đổi điều gì trong công thức cập nhật?
2. Vì sao đạo hàm theo $w$ có nhân thêm $x^{(i)}$?
3. Batch gradient descent dùng những ví dụ nào để tính một bước cập nhật?
4. Bạn sẽ diễn giải thế nào khi chi phí giảm đều rồi gần như không đổi?

## 11. Câu hỏi ôn tập

### Câu 1

Trong hồi quy tuyến tính, learning rate $α$ chủ yếu điều khiển điều gì trong gradient descent?

A. Kích thước bước cập nhật tham số theo gradient  
B. Số lượng đặc trưng có trong tập huấn luyện  
C. Số ví dụ được gán nhãn đúng trong dữ liệu  
D. Giá trị dự đoán của mọi mẫu trước khi huấn luyện  

**Đáp án:** A. **Giải thích:** $α$ nhân với gradient để quyết định độ lớn thay đổi của tham số; nó không trực tiếp chọn số đặc trưng hay sửa dữ liệu.

### Câu 2

Nếu learning rate quá nhỏ, điều nào có khả năng xảy ra nhất?

A. Hàm chi phí chắc chắn trở thành phi lồi  
B. Các bước cập nhật rất ngắn và tiến trình có thể chậm  
C. Mô hình bỏ qua hoàn toàn hệ số chặn $b$  
D. Mỗi vòng tự động dùng ít ví dụ hơn trong batch  

**Đáp án:** B. **Giải thích:** Bước nhỏ thường làm việc tối ưu ổn định nhưng chậm; learning rate không thay đổi hình dạng hàm chi phí hoặc định nghĩa batch.

### Câu 3

Với $J(w,b)=\frac{1}{2m}\sum_i(wx^{(i)}+b-y^{(i)})^2$, đạo hàm riêng theo $b$ là biểu thức nào?

A. $\frac{1}{m}\sum_i(wx^{(i)}+b-y^{(i)})x^{(i)}$  
B. $\frac{1}{2m}\sum_i(wx^{(i)}+b-y^{(i)})$  
C. $\frac{1}{m}\sum_i(wx^{(i)}+b-y^{(i)})$  
D. $\frac{1}{m}\sum_i(x^{(i)}-y^{(i)})$  

**Đáp án:** C. **Giải thích:** Đạo hàm của dự đoán theo $b$ bằng $1$, nên đạo hàm chi phí là trung bình sai số. Phương án A có thêm thừa số $x^{(i)}$, vốn thuộc đạo hàm theo $w$.

### Câu 4

Batch gradient descent cập nhật tham số thế nào? (chọn nhiều)

A. Tính gradient từ toàn bộ ví dụ huấn luyện ở mỗi bước  
B. Chỉ lấy ví dụ có sai số nhỏ nhất để quyết định bước  
C. Cập nhật $w$ và $b$ cùng dựa trên tham số hiện tại  
D. Bỏ qua hàm chi phí sau khi tính đạo hàm lần đầu  

**Đáp án:** A, C. **Giải thích:** Batch dùng toàn bộ tập để tính gradient, rồi hai tham số được cập nhật từ cùng trạng thái cũ. Không chọn riêng mẫu có sai số nhỏ nhất.

### Câu 5

Đúng hay sai: Hàm chi phí bình phương của hồi quy tuyến tính theo $w$ và $b$ là hàm lồi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tổng các bình phương của biểu thức tuyến tính theo tham số tạo thành hàm lồi. Tính lồi không tự đảm bảo cực tiểu duy nhất nếu dữ liệu suy biến.

### Câu 6

Nếu chi phí dao động mạnh và thường tăng sau các bước cập nhật, điều gì nên được kiểm tra trước?

A. Có nên đổi mọi nhãn số thành danh mục hay không  
B. Có nên bỏ toàn bộ ví dụ huấn luyện hay không  
C. Có nên thay hàm tuyến tính bằng một đường ngang hay không  
D. Learning rate có quá lớn khiến bước vượt qua vùng thấp hay không  

**Đáp án:** D. **Giải thích:** Bước quá lớn có thể làm thuật toán nhảy qua vùng có chi phí thấp và gây dao động hoặc tăng chi phí. Đây là lý do nên xem đường học.

### Câu 7

Vì sao cần theo dõi giá trị $J(w,b)$ qua nhiều vòng cập nhật thay vì chỉ xem một lần?

**Đáp án:** Nhiều giá trị cho thấy xu hướng giảm, đứng yên hay dao động của chi phí. Một lần đo riêng lẻ không đủ để xác định quá trình có đang hội tụ hoặc learning rate có phù hợp hay không.

## 12. Tóm tắt kiến thức

- Learning rate quyết định độ dài bước; quá nhỏ làm học chậm, quá lớn có thể gây dao động hoặc tăng chi phí.
- Đạo hàm theo $w$ là trung bình sai số nhân đầu vào; theo $b$ là trung bình sai số.
- Batch gradient descent tính gradient trên toàn bộ tập huấn luyện rồi cập nhật $w$ và $b$ đồng thời.
- Hàm chi phí bình phương của hồi quy tuyến tính là hàm lồi; với dữ liệu đủ thông tin, có một cực tiểu xác định.
- Theo dõi đường học bằng $J$ qua các vòng giúp đánh giá tiến trình tối ưu.

## 13. Tài liệu tham khảo

- Supervised Machine Learning: Regression and Classification — DeepLearning.AI, Stanford Online.
- Gradient Descent; Convex Functions; Partial Derivatives.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Hồi quy tuyến tính, hàm chi phí và gradient descent](./06-on-tap-hoi-quy-tuyen-tinh-ham-chi-phi-va-gradient.md) để kết nối mô hình, hàm chi phí và cách tối ưu trong một lượt ôn tập.
