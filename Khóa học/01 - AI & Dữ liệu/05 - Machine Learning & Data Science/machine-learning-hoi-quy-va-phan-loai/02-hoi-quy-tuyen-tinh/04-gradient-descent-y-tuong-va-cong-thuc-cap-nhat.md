---
id: "ml-sml--07"
title: "Gradient descent: ý tưởng và công thức cập nhật"
description: "Giải thích cách gradient descent dùng đạo hàm để cập nhật đồng thời w và b, rồi vận dụng vào hồi quy tuyến tính."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "gradient-descent", "toi-uu-hoa"]
objectives:
  - "Giải thích trực giác đi xuống dốc của gradient descent và vai trò của hàm chi phí."
  - "Viết và diễn giải công thức cập nhật đồng thời w và b bằng đạo hàm."
  - "Tính tay một vài bước cập nhật trên dữ liệu nhỏ."
  - "Nhận diện giới hạn của cực tiểu cục bộ và đọc được cài đặt NumPy cơ bản."
prerequisites:
  - "Trực quan hóa hàm chi phí"
assessment: true
---

# Gradient descent: ý tưởng và công thức cập nhật
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách giảm hàm chi phí bằng những bước nhỏ theo hướng dốc xuống. Ý tưởng này giúp mô hình tự điều chỉnh tham số thay vì phải thử mọi giá trị có thể.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Trực quan hóa hàm chi phí](./03-truc-quan-hoa-ham-chi-phi.md), ta xem mỗi cặp tham số tạo ra một giá trị chi phí và hình dung điểm thấp nhất trên bề mặt. Bây giờ ta cần một cách đi về phía vùng chi phí thấp mà không phải dò lần lượt mọi cặp tham số. **Gradient descent** (hạ dốc theo gradient) thực hiện việc đó bằng cách đo độ dốc của hàm chi phí rồi cập nhật tham số theo hướng làm chi phí giảm. Bài này tập trung vào mô hình hồi quy tuyến tính với một đặc trưng, hai tham số $w$ và $b$.

## 2. Mục tiêu học tập

- [ ] Giải thích trực giác đi xuống dốc và vai trò của hàm chi phí.
- [ ] Viết và diễn giải công thức cập nhật đồng thời $w$ và $b$.
- [ ] Tính tay một vài bước cập nhật trên bộ dữ liệu nhỏ.
- [ ] Nhận diện giới hạn của cực tiểu cục bộ và đọc được cài đặt NumPy cơ bản.

## 3. Kiến thức cần chuẩn bị

Xem lại [Trực quan hóa hàm chi phí](./03-truc-quan-hoa-ham-chi-phi.md). Mô hình đang xét có dạng $f_{w,b}(x)=wx+b$, trong đó $x$ là đầu vào, $f_{w,b}(x)$ là dự đoán, còn $w,b$ là tham số cần học. Với $m$ ví dụ huấn luyện, hàm chi phí bình phương trung bình có hệ số một phần hai là:

$$J(w,b)=\frac{1}{2m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})^2.$$

Hệ số $1/2$ làm đạo hàm gọn hơn; nó không đổi vị trí cực tiểu. Đạo hàm cho biết hàm thay đổi nhanh và theo chiều nào khi tham số thay đổi.

## 4. Thử đoán trước

1. Nếu độ dốc theo $w$ dương, nên tăng hay giảm $w$ để giảm chi phí?
2. Vì sao cần tính cả hai cập nhật từ cùng một cặp $w,b$ cũ?
3. Đạo hàm bằng không có luôn nghĩa là đã tìm được cực tiểu toàn cục không?

## 5. Kiến thức cốt lõi

### 5.1. Đi xuống dốc

Hãy hình dung đang đứng trên một sườn đồi trong sương và muốn xuống thấp. Ta không biết toàn bộ địa hình, nhưng có thể cảm nhận mặt đất nghiêng theo hướng nào ngay tại chỗ. Ta bước một đoạn ngắn theo hướng xuống, rồi đo lại độ nghiêng ở vị trí mới. Gradient descent làm tương tự trên bề mặt $J(w,b)$: mỗi vị trí là một cặp tham số, độ cao là chi phí.

```mermaid
flowchart LR
 A["Khởi tạo w và b"] --> B["Tính độ dốc của J"]
 B --> C["Cập nhật w và b"]
 C --> D["Đánh giá chi phí mới"]
 D --> B
```

### 5.2. Đạo hàm định hướng cập nhật

**Đạo hàm** theo $w$, ký hiệu $\frac{\partial J}{\partial w}$, mô tả chi phí đổi thế nào khi ta thay đổi $w$ một lượng rất nhỏ và giữ $b$ cố định. Đạo hàm theo $b$ có ý nghĩa tương tự. Nếu đạo hàm dương, tăng tham số làm chi phí tăng tại vùng đang xét, nên bước cập nhật trừ đi một lượng dương. Nếu đạo hàm âm, phép trừ một số âm làm tham số tăng.

Đặt **learning rate** (tốc độ học) là $\alpha$, một số dương quyết định độ dài bước. Quy tắc cập nhật là:

$$w := w-\alpha\frac{\partial J(w,b)}{\partial w},\qquad b := b-\alpha\frac{\partial J(w,b)}{\partial b}.$$

Ký hiệu $:=$ nghĩa là gán giá trị mới. Hai đạo hàm ở đây được tính tại cùng cặp tham số cũ. Sau khi cả hai giá trị mới được tính, ta mới bắt đầu vòng lặp tiếp theo.

### 5.3. Công thức cho hồi quy tuyến tính

Với hàm chi phí đã nêu, các đạo hàm là:

$$\frac{\partial J}{\partial w}=\frac{1}{m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})x^{(i)},\qquad
\frac{\partial J}{\partial b}=\frac{1}{m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)}).$$

Đạo hàm theo $w$ có thêm $x^{(i)}$ vì thay đổi $w$ tác động đến dự đoán theo độ lớn đầu vào. Cả hai đạo hàm cộng đóng góp của mọi mẫu huấn luyện rồi lấy trung bình. Một vòng tính trên toàn bộ mẫu như vậy thường được gọi là một bước gradient descent theo lô.

### 5.4. Cập nhật đồng thời và điểm dừng

| Ý | Cách thực hiện | Lý do |
|---|---|---|
| Tính gradient | Tính cả hai đạo hàm tại $w,b$ hiện tại | Chúng mô tả cùng một vị trí trên bề mặt chi phí |
| Tính tham số mới | Tạo $w_{mới}$ và $b_{mới}$ từ giá trị cũ | Tránh để cập nhật trước ảnh hưởng phép tính còn lại |
| Lặp lại | Dùng cặp mới cho vòng kế tiếp | Tiếp tục đi về vùng chi phí thấp |
| Dừng | Khi chi phí hoặc thay đổi tham số đủ nhỏ, hoặc đạt giới hạn bước đã đặt | Tránh lặp vô ích; cần theo dõi để không dừng quá sớm |

Gradient descent có thể tiến đến **cực tiểu cục bộ**, tức điểm thấp hơn các điểm lân cận, nhưng chưa chắc thấp nhất trên toàn miền. Với hồi quy tuyến tính và hàm chi phí bình phương, bề mặt là lồi; mọi cực tiểu cục bộ đều là cực tiểu toàn cục. Với hàm chi phí không lồi ở các bài toán khác, vị trí khởi tạo có thể ảnh hưởng điểm dừng.

## 6. Giải thích chi tiết

Gradient gồm các đạo hàm theo từng tham số. Có thể xem nó như mũi tên chỉ hướng tăng nhanh nhất của chi phí. Vì mục tiêu là giảm chi phí, ta đi theo hướng ngược mũi tên. Dấu trừ trong công thức chính là thao tác đảo hướng đó.

Kích thước bước phụ thuộc vào $\alpha$ và độ lớn đạo hàm. Nếu $\alpha$ quá nhỏ, chi phí có thể giảm nhưng cần nhiều vòng lặp. Nếu quá lớn, bước đi có thể vượt qua vùng thấp và làm chi phí dao động hoặc tăng. Việc chọn learning rate sẽ được đào sâu ở bài tiếp theo.

Đoạn NumPy sau cài đặt một vòng lặp cho dữ liệu một đặc trưng. Các mảng `x` và `y` chứa dữ liệu huấn luyện; `alpha` và số vòng lặp do người dùng đặt. Mỗi vòng tính gradient trước khi thay đổi tham số.

```python
import numpy as np

x = np.array([1.0, 2.0])
y = np.array([1.0, 2.0])
w = 0.0
b = 0.0
alpha = 0.1
num_iters = 100
m = x.size

for _ in range(num_iters):
    predictions = w * x + b
    errors = predictions - y
    dj_dw = np.sum(errors * x) / m
    dj_db = np.sum(errors) / m
    w_new = w - alpha * dj_dw
    b_new = b - alpha * dj_db
    w, b = w_new, b_new
```

`w_new` và `b_new` giữ hai kết quả tính từ cùng tham số cũ. Biểu thức `errors * x` nhân từng sai số với đầu vào tương ứng; `np.sum` cộng các đóng góp để lấy trung bình.

> [!TIP] Tự kiểm tra
> Sau một cập nhật, tính lại $J(w,b)$. Nếu chi phí giảm đều, dấu và phép cập nhật có vẻ hợp lý; nếu tăng mạnh, hãy kiểm tra learning rate, đạo hàm và cách dùng tham số cũ.

> [!WARNING] Cập nhật đồng thời
> Không thay $w$ trước rồi dùng $w$ mới để tính đạo hàm hoặc cập nhật $b$ trong cùng vòng. Hai đạo hàm phải được tính từ cùng một điểm cũ, rồi hai giá trị mới mới được gán.

> [!NOTE] Điểm dừng
> Đạo hàm gần không cho biết bề mặt gần phẳng tại đó. Với hàm lồi bình phương trong hồi quy tuyến tính, điểm dừng tối ưu là cực tiểu toàn cục; với bài toán không lồi, điểm dừng còn có thể là cực đại hoặc điểm yên ngựa.

Gradient descent là phương pháp lặp, nên kết quả phụ thuộc vào cách khởi tạo, độ chính xác số học, cách tính gradient và tiêu chí dừng. Nó không tự bảo đảm rằng mọi thiết lập sẽ hội tụ nhanh. Trong bài toán một biến, có thể vẽ đường chi phí để quan sát; khi có nhiều tham số, ta thường theo dõi giá trị chi phí qua các vòng lặp.

## 7. Ví dụ minh họa

Giả sử có hai mẫu huấn luyện $(x,y)$ là $(1,1)$ và $(2,2)$. Dùng mô hình $f_{w,b}(x)=wx+b$, khởi tạo $w=0,b=0$ và chọn $\alpha=0.1$. Các con số dưới đây đều là tính tay.

Ở điểm đầu, dự đoán cho cả hai mẫu là $0$. Sai số dự đoán trừ giá trị thực lần lượt là $-1$ và $-2$. Vì $m=2$:

$$\frac{\partial J}{\partial w}=\frac{(-1)(1)+(-2)(2)}{2}=-2.5,\qquad
\frac{\partial J}{\partial b}=\frac{-1+(-2)}{2}=-1.5.$$

Cả hai đạo hàm âm, nên phép trừ gradient làm cả $w$ và $b$ tăng. Từ tham số cũ, ta tính đồng thời:

$$w_{mới}=0-0.1(-2.5)=0.25,\qquad b_{mới}=0-0.1(-1.5)=0.15.$$

Ở vòng hai, dùng $w=0.25,b=0.15$. Dự đoán là $0.4$ và $0.65$, nên sai số là $-0.6$ và $-1.35$. Khi đó:

$$\frac{\partial J}{\partial w}=\frac{(-0.6)(1)+(-1.35)(2)}{2}=-1.65,\qquad
\frac{\partial J}{\partial b}=\frac{-0.6-1.35}{2}=-0.975.$$

Cập nhật lần hai cho $w=0.415$ và $b=0.2475$. Hai tham số tiếp tục tăng vì mô hình ban đầu dự đoán thấp hơn cả hai mục tiêu. Một bước không đưa mô hình đến nghiệm cuối, nhưng minh họa cách gradient điều chỉnh độ dốc và độ dời của đường thẳng.

## 8. Thực hành

Với dữ liệu $(1,2)$ và $(2,3)$, dùng $f_{w,b}(x)=wx+b$, khởi tạo $w=0,b=0$ và $\alpha=0.1$. Hãy tính hai đạo hàm, sau đó tính một cặp tham số mới. Không làm tròn giữa chừng.

- [ ] Tính dự đoán và sai số của mỗi mẫu.
- [ ] Tính $\frac{\partial J}{\partial w}$ và $\frac{\partial J}{\partial b}$.
- [ ] Từ cùng cặp tham số cũ, cập nhật đồng thời $w,b$.
- [ ] Kiểm tra xem hai tham số mới có cùng chiều tăng hay không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dự đoán ban đầu đều bằng $0$, sai số là $-2$ và $-3$. Do đó $\frac{\partial J}{\partial w}=((-2)(1)+(-3)(2))/2=-4$ và $\frac{\partial J}{\partial b}=(-2-3)/2=-2.5$. Cập nhật cho $w=0-0.1(-4)=0.4$ và $b=0-0.1(-2.5)=0.25$. Cả hai tăng vì dự đoán ban đầu thấp hơn mục tiêu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm gradient với hướng giảm chi phí** — gradient chỉ hướng tăng nhanh nhất; công thức dùng dấu trừ để đi ngược lại.
- **Nhầm đạo hàm dương là cần tăng tham số** — đạo hàm dương nghĩa là tăng tham số làm chi phí tăng tại điểm hiện tại, nên phép cập nhật thường giảm tham số.
- **Nhầm cập nhật tuần tự với cập nhật đồng thời** — cả hai gradient phải xuất phát từ cùng cặp tham số cũ.
- **Nhầm một điểm dừng là cực tiểu toàn cục** — điều này đúng với hàm chi phí lồi đang xét, nhưng không được bảo đảm cho hàm không lồi.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả bề mặt hàm chi phí và vị trí của cặp tham số trên đó.
2. Hãy giải thích dấu của đạo hàm ảnh hưởng thế nào đến hướng cập nhật.
3. Vì sao $w$ và $b$ cần được tính mới từ cùng các giá trị cũ?
4. Khi nào điểm dừng của gradient descent chưa chắc là cực tiểu toàn cục?

## 11. Câu hỏi ôn tập

### Câu 1

Trong gradient descent, gradient của hàm chi phí tại một điểm chỉ hướng nào?

A. Hướng chi phí tăng nhanh nhất tại điểm đó  
B. Hướng chi phí luôn bằng không trên toàn bộ miền  
C. Hướng tham số có độ lớn nhỏ nhất  
D. Hướng đi đến mọi cực tiểu toàn cục trực tiếp  

**Đáp án:** A. **Giải thích:** Gradient chỉ hướng tăng nhanh nhất cục bộ; muốn giảm chi phí, ta cập nhật theo hướng ngược lại.

### Câu 2

Quy tắc cập nhật nào phù hợp cho tham số $w$?

A. $w := w+\alpha\frac{\partial J}{\partial w}$  
B. $w := w-\alpha\frac{\partial J}{\partial w}$  
C. $w := \alpha-\frac{\partial J}{\partial w}$  
D. $w := w\frac{\partial J}{\partial w}$  

**Đáp án:** B. **Giải thích:** Phép trừ gradient đưa tham số theo hướng giảm chi phí khi learning rate dương và thiết lập phù hợp.

### Câu 3

Khi tính một vòng cập nhật hồi quy tuyến tính, đạo hàm theo $w$ và theo $b$ nên được tính như thế nào?

A. Đạo hàm theo $b$ tính sau khi đã thay $w$ bằng giá trị mới  
B. Chỉ cần tính đạo hàm theo tham số có độ lớn lớn hơn  
C. Cả hai đạo hàm tính tại cùng cặp $w,b$ hiện tại  
D. Đạo hàm theo $w$ chỉ dùng mẫu cuối cùng  

**Đáp án:** C. **Giải thích:** Cùng một vòng lặp phải dùng gradient tại cùng một điểm; sau đó mới gán cả hai tham số mới.

### Câu 4

Trong hàm chi phí bình phương của hồi quy tuyến tính một đặc trưng, công thức đạo hàm theo $w$ chứa thành phần nào ngoài sai số?

A. Số lượng tham số $b$  
B. Bình phương của số mẫu $m$  
C. Giá trị mục tiêu $y$ được cộng thêm một lần  
D. Đầu vào $x^{(i)}$ của từng mẫu  

**Đáp án:** D. **Giải thích:** Đạo hàm của dự đoán $wx+b$ theo $w$ là $x$, vì vậy mỗi sai số được nhân với đầu vào tương ứng.

### Câu 5

Đánh giá nhận định: Với mọi hàm chi phí, một điểm mà gradient bằng không chắc chắn là cực tiểu toàn cục.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm gradient bằng không có thể là cực tiểu, cực đại hoặc điểm yên ngựa. Với hàm lồi bình phương của hồi quy tuyến tính, cực tiểu cục bộ là toàn cục.

### Câu 6

Về cập nhật $w$ và $b$ trong một vòng gradient descent, những nhận định nào đúng? (chọn nhiều)

A. Learning rate dương điều chỉnh độ dài bước cập nhật  
B. Hai đạo hàm được tính từ cùng cặp tham số hiện tại  
C. Nếu một đạo hàm âm, phép trừ đạo hàm làm tham số tương ứng tăng  
D. Đổi dấu trừ thành dấu cộng luôn bảo đảm chi phí giảm  

**Đáp án:** A, B, C. **Giải thích:** Learning rate đặt độ lớn bước; gradient cùng xuất phát từ một điểm; trừ một số âm làm giá trị tăng. Dấu cộng không bảo đảm giảm chi phí.

### Câu 7

**Giả sử** một mô hình hồi quy tuyến tính có đạo hàm theo $b$ âm tại cặp tham số hiện tại và learning rate dương. Hãy giải thích ngắn gọn hướng thay đổi của $b$ trong bước kế tiếp và ý nghĩa của dấu đó.

**Đáp án:** $b$ tăng vì cập nhật trừ learning rate nhân với một đạo hàm âm. Tại điểm hiện tại, thay đổi này đi theo chiều làm chi phí giảm theo thành phần $b$, nếu bước được chọn phù hợp.

## 12. Tóm tắt kiến thức

- Gradient descent lặp lại việc tính độ dốc và bước về hướng ngược gradient để giảm hàm chi phí.
- Cập nhật dùng $w := w-\alpha\frac{\partial J}{\partial w}$ và $b := b-\alpha\frac{\partial J}{\partial b}$.
- Hai đạo hàm phải được tính tại cùng cặp tham số cũ, rồi mới gán đồng thời hai giá trị mới.
- Với hồi quy tuyến tính, đạo hàm theo $w$ lấy trung bình sai số nhân đầu vào; đạo hàm theo $b$ lấy trung bình sai số.
- Điểm dừng không phải lúc nào cũng là cực tiểu toàn cục; tính lồi của hàm chi phí bình phương giúp bảo đảm điều đó trong bài toán này.

## 13. Tài liệu tham khảo

- Supervised Machine Learning: Regression and Classification — DeepLearning.AI, Stanford Online.
- Gradient Descent
- Đạo hàm riêng và hàm lồi
- NumPy: tính toán mảng và vector hóa

## 14. Bài học tiếp theo

Học tiếp [Learning rate và gradient descent cho hồi quy tuyến tính](./05-learning-rate-va-gradient-descent-cho-hoi-quy-tuyen.md) để xem cách learning rate ảnh hưởng đến quá trình hội tụ và cách áp dụng gradient descent trong thực tế.
