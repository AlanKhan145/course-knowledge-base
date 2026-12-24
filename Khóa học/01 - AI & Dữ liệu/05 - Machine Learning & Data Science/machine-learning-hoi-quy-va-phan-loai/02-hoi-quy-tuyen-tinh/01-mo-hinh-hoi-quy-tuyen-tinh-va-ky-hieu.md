---
id: "ml-sml--04"
title: "Mô hình hồi quy tuyến tính và ký hiệu"
description: "Nhận diện bài toán hồi quy tuyến tính, đọc ký hiệu dữ liệu và giải thích vai trò của mô hình cùng các tham số w, b."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "mo-hinh-tuyen-tinh", "ky-hieu"]
objectives:
  - "Giải thích hồi quy và hồi quy tuyến tính bằng ví dụ dự đoán số."
  - "Phân biệt đặc trưng, mục tiêu, tập huấn luyện, tập kiểm tra và tập validation."
  - "Diễn giải f_{w,b}(x), y và ŷ trong một mô hình tuyến tính đơn giản."
  - "Vận dụng w và b để tính, so sánh các dự đoán tuyến tính."
prerequisites:
  - "Ôn tập: Giới thiệu học máy"
assessment: true
---

# Mô hình hồi quy tuyến tính và ký hiệu

> [!SUMMARY] Tóm tắt nhanh
> Hồi quy dùng dữ liệu có đáp án để dự đoán một giá trị số. Bài này giới thiệu đường thẳng $f_{w,b}(x)=wx+b$ và cách đọc những ký hiệu sẽ xuất hiện trong các bài về hàm chi phí, gradient descent.

## 1. Tổng quan

Trong học có giám sát, mỗi ví dụ gồm đầu vào và đáp án tương ứng. Nếu đáp án là một con số như giá nhà hoặc số lượng, ta thường gọi đây là bài toán hồi quy. Hồi quy tuyến tính biểu diễn dự đoán bằng một đường thẳng, đủ đơn giản để ta quan sát được ảnh hưởng của từng tham số. Đây là mô hình đầu tiên của Module 2; bài tiếp theo sẽ bàn cách đo mức sai lệch giữa dự đoán và giá trị thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích hồi quy và hồi quy tuyến tính bằng ví dụ dự đoán số.
- [ ] Phân biệt đặc trưng, mục tiêu, tập huấn luyện, tập kiểm tra và tập validation.
- [ ] Diễn giải $f_{w,b}(x)$, $y$ và $\hat{y}$ trong một mô hình tuyến tính đơn giản.
- [ ] Vận dụng $w$ và $b$ để tính, so sánh các dự đoán tuyến tính.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập: Giới thiệu học máy](../01-gioi-thieu/03-on-tap-gioi-thieu-hoc-may.md). Hai ý cần nhớ là học có giám sát học từ ví dụ đã có đáp án, và đầu vào được dùng để tạo dự đoán cho đầu ra.

## 4. Thử đoán trước

1. Nếu cần ước lượng giá nhà, vì sao kết quả thường được xem là một con số thay vì một nhãn?
2. Với công thức $wx+b$, thành phần nào làm đường thẳng nghiêng hơn?
3. Một dự đoán có nhất thiết bằng đúng giá trị thực tế không?

## 5. Kiến thức cốt lõi

### 5.1. Hồi quy dự đoán một giá trị số

**Regression** (hồi quy) là cách học có giám sát nhằm dự đoán một giá trị số từ một hay nhiều đầu vào. Mục tiêu là tìm mối quan hệ hữu ích giữa đầu vào và đầu ra, rồi dùng mối quan hệ ấy cho ví dụ mới. Đầu ra có thể là giá tiền, số lượng, hoặc một số âm hay số thập phân; chẳng hạn $1.5$ hay $-33.2$. Việc dự đoán một con số như vậy là dấu hiệu cơ bản của bài toán hồi quy.

Một số dạng hồi quy thường gặp gồm **linear regression** (hồi quy tuyến tính), **ridge regression** (hồi quy Ridge), **lasso regression** (hồi quy Lasso) và **polynomial regression** (hồi quy đa thức). Chúng khác nhau ở cách biểu diễn quan hệ hoặc cách kiểm soát mô hình; ta sẽ học sâu hơn ở các phần phù hợp.

### 5.2. Hồi quy tuyến tính dùng đường thẳng

**Linear regression** (hồi quy tuyến tính) mô tả quan hệ bằng một biểu thức tuyến tính. Với một đầu vào $x$, mô hình cơ bản là:

$$\hat{y}=f_{w,b}(x)=wx+b$$

Ở đây, $x$ là đầu vào, $\hat{y}$ (đọc là “y mũ”) là giá trị mô hình dự đoán, $w$ là hệ số góc và $b$ là hệ số chệch. Khi vẽ các cặp dữ liệu trên biểu đồ, mô hình tương ứng với một đường thẳng. Đường đó có thể khớp tương đối với các điểm, nhưng không nhất thiết đi qua từng điểm.

### 5.3. Dữ liệu gồm đặc trưng và mục tiêu

**Feature** (đặc trưng) là biến đầu vào mô tả ví dụ. **Target** (mục tiêu) là đầu ra cần dự đoán. Với bài toán nhà ở có một đặc trưng, diện tích có thể là $x$, còn giá bán đã biết là $y$. Một tập hợp các cặp $(x,y)$ cho biết đầu vào nào đi cùng đáp án nào.

| Khái niệm | Ký hiệu thường dùng | Ý nghĩa trong ví dụ nhà ở |
|---|---|---|
| Đặc trưng | $x$ | Diện tích nhà |
| Mục tiêu thực tế | $y$ | Giá bán đã biết |
| Dự đoán | $\hat{y}$ | Giá do mô hình ước lượng |

### 5.4. Các tập dữ liệu phục vụ những việc khác nhau

**Training set** (tập huấn luyện) là dữ liệu có đầu vào và mục tiêu mà thuật toán dùng để học mô hình. **Validation set** (tập validation) hỗ trợ lựa chọn mô hình và điều chỉnh thiết lập trong quá trình phát triển. **Test set** (tập kiểm tra) được giữ để đánh giá mô hình sau khi đã huấn luyện và lựa chọn. Các vai trò này giúp ta tránh đánh giá mô hình chỉ trên dữ liệu nó đã dùng để học.

```mermaid
flowchart LR
A["Dữ liệu có cặp x và y"] --> B["Tập huấn luyện"]
A --> C["Tập validation"]
A --> D["Tập kiểm tra"]
B --> E["Học mô hình"]
C --> F["Chọn và điều chỉnh"]
D --> G["Đánh giá sau cùng"]
```

### 5.5. Tham số quyết định đường thẳng

**Parameter** (tham số) là giá trị mô hình cần học. Trong mô hình một đặc trưng, hai tham số là $w$ và $b$. $w$ là trọng số hay hệ số của $x$; nó quyết định độ dốc. $b$ là bias (hệ số chệch), dịch đường thẳng lên hoặc xuống. Mỗi cặp $(w,b)$ tạo ra một hàm và một đường thẳng riêng.

> [!NOTE] Hiệu chỉnh thuật ngữ
> Trọng số là $w$, còn $b$ là hệ số chệch (bias). Không nên gọi $b$ là trọng số; cách gọi đó đảo lẫn hai thành phần trong công thức.

## 6. Giải thích chi tiết

Khi có tập huấn luyện, thuật toán nhận cả đặc trưng và mục tiêu rồi tạo ra một hàm dự đoán, thường ký hiệu là $f$. Trong hồi quy tuyến tính một đặc trưng, ta viết rõ các tham số thành $f_{w,b}(x)=wx+b$. Khi đưa một đầu vào mới vào hàm, kết quả là một ước lượng $\hat{y}$.

Giá trị thực tế $y$ là đáp án đã quan sát, chẳng hạn giá bán được ghi nhận trong dữ liệu huấn luyện. Giá trị $\hat{y}$ là kết quả mô hình dự đoán. Hai giá trị này có thể khác nhau; mô hình không biến ước lượng thành sự thật. Bài kế tiếp sẽ định nghĩa cách lượng hóa chênh lệch này.

Hàm tuyến tính được chọn ở bước đầu vì đơn giản và dễ làm việc: chỉ cần xem độ dốc và vị trí của đường là hiểu được tác động của $w$ và $b$. Tuy nhiên, một đường thẳng không thể mô tả mọi quan hệ. Nếu dữ liệu uốn cong rõ rệt, mô hình tuyến tính có thể dự đoán kém; khi ấy ta cần cân nhắc dạng mô hình khác.

> [!TIP] Đọc đồ thị
> Giữ $b$ cố định rồi đổi $w$: đường thẳng quay quanh theo độ dốc. Giữ $w$ cố định rồi đổi $b$: đường thẳng dịch lên hoặc xuống mà độ dốc không đổi.

> [!WARNING] Đừng suy rộng quá mức
> Ví dụ dự đoán giá từ diện tích chỉ minh họa một đặc trưng. Giá nhà thực tế có thể liên quan đến nhiều thuộc tính khác, và một dự đoán đơn lẻ không chứng minh rằng diện tích là nguyên nhân duy nhất tạo ra giá.

Hồi quy và phân loại đều thuộc học có giám sát, nhưng khác loại đầu ra. **Classification** (phân loại) dự đoán danh mục, chẳng hạn “mèo” hay “chó”. Hồi quy dự đoán số. Phân biệt loại đầu ra sẽ giúp chọn cách biểu diễn và đánh giá phù hợp trong các bài sau.

## 7. Ví dụ minh họa

Theo tài liệu khóa học, dữ liệu ví dụ gồm kích thước và giá nhà ở Portland, Mỹ. Giả sử bạn là đại lý bất động sản và khách hàng hỏi giá một căn nhà rộng $1250$ feet vuông. Mô hình hồi quy tuyến tính trong ví dụ ước lượng giá khoảng $220{,}000$ USD.

1. Đầu vào $x$ là diện tích $1250$ feet vuông; đây là đặc trưng.
2. Mục tiêu $y$ trong dữ liệu huấn luyện là giá bán thực tế của từng căn nhà.
3. Mô hình đã học một cặp tham số $w,b$ từ các ví dụ huấn luyện.
4. Khi thay $x=1250$ vào $f_{w,b}(x)=wx+b$, kết quả được nêu trong ví dụ là $\hat{y}\approx220{,}000$ USD.
5. Đây là dự đoán, không đảm bảo giá bán thực tế đúng bằng con số ấy.

Ví dụ tính tay để thấy vai trò tham số: nếu một mô hình minh họa có $w=2$ và $b=3$, tại $x=4$ thì $\hat{y}=2\cdot4+3=11$. Nếu giữ $w=2$ nhưng đổi $b=5$, kết quả tại $x=4$ thành $13$; đường thẳng dịch lên. Nếu giữ $b=3$ nhưng đổi $w=3$, kết quả thành $15$; độ dốc thay đổi. Các số này chỉ phục vụ phép tính minh họa, không phải số liệu nhà ở.

## 8. Thực hành

Một mô hình minh họa dự đoán điểm số từ số giờ luyện tập theo $f_{w,b}(x)=1.5x+2$. Với $x=4$, hãy tính $\hat{y}$, nêu đâu là đặc trưng và giải thích nếu $b$ tăng từ $2$ lên $4$ thì đường thẳng thay đổi thế nào.

- [ ] Thay $x=4$ vào công thức.
- [ ] Gọi tên đầu vào và đầu ra dự đoán.
- [ ] Mô tả ảnh hưởng của việc tăng $b$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$\hat{y}=1.5\cdot4+2=8$. Đặc trưng $x$ là số giờ luyện tập; $\hat{y}$ là điểm dự đoán. Tăng $b$ từ $2$ lên $4$ làm đường thẳng dịch lên, còn độ dốc $w=1.5$ giữ nguyên.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hồi quy với phân loại** — hồi quy dự đoán số, còn phân loại dự đoán nhãn danh mục.
- **Nhầm $y$ với $\hat{y}$** — $y$ là mục tiêu thực tế đã biết, $\hat{y}$ là ước lượng của mô hình.
- **Nhầm $w$ với $b$** — $w$ điều khiển độ dốc, $b$ dịch đường thẳng lên hoặc xuống.
- **Nhầm tập validation với tập kiểm tra** — validation hỗ trợ lựa chọn, điều chỉnh; test dùng để đánh giá sau cùng.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả hồi quy bằng một tình huống dự đoán số.
2. Hãy giải thích vì sao hồi quy tuyến tính được vẽ thành đường thẳng.
3. Hãy viết ý nghĩa của $x$, $y$ và $\hat{y}$ theo cách bạn dễ nhớ.
4. Hãy mô tả mỗi tham số $w$ và $b$ làm thay đổi đường thẳng ra sao.

## 11. Câu hỏi ôn tập

### Câu 1

Đầu ra nào phù hợp nhất với một bài toán hồi quy?

A. Nhãn “mèo” hoặc “chó”  
B. Một giá trị số như lượng mưa dự đoán  
C. Tên của cột đầu vào trong bảng  
D. Tên tập dữ liệu dùng để huấn luyện  

**Đáp án:** B. **Giải thích:** Hồi quy dự đoán giá trị số; nhãn danh mục thuộc phân loại.

### Câu 2

Trong công thức $f_{w,b}(x)=wx+b$, tham số nào quyết định độ dốc của đường thẳng?

A. $w$  
B. $b$  
C. $x$  
D. $\hat{y}$  

**Đáp án:** A. **Giải thích:** $w$ là hệ số của $x$ và quyết định độ dốc; $b$ dịch vị trí đường thẳng.

### Câu 3

Trong dữ liệu nhà ở, diện tích là đầu vào và giá bán đã biết là đáp án. Giá bán đã biết được ký hiệu nào?

A. $w$  
B. $b$  
C. $y$  
D. $\hat{y}$  

**Đáp án:** C. **Giải thích:** $y$ là mục tiêu thực tế; $\hat{y}$ là giá mô hình ước lượng.

### Câu 4

Trong công thức tuyến tính, thành phần nào là bias, tức hệ số chệch?

A. $x$  
B. $w$  
C. $y$  
D. $b$  

**Đáp án:** D. **Giải thích:** $b$ là bias; $w$ là trọng số hay hệ số của đặc trưng.

### Câu 5

Đâu là những nhận định đúng về tập huấn luyện, validation và kiểm tra? (chọn nhiều)

A. Tập huấn luyện cung cấp cặp đầu vào và mục tiêu để thuật toán học.  
B. Tập kiểm tra là dữ liệu dùng lặp lại để chỉnh tham số trong quá trình phát triển.  
C. Tập validation hỗ trợ lựa chọn mô hình và điều chỉnh thiết lập.  
D. Tập kiểm tra có thể dùng để đánh giá sau khi huấn luyện và lựa chọn mô hình.  

**Đáp án:** A, C, D. **Giải thích:** Train dùng để học, validation hỗ trợ lựa chọn và điều chỉnh, test dành cho đánh giá sau cùng; dùng test để tinh chỉnh sẽ làm mất vai trò đánh giá độc lập.

### Câu 6

Đúng hay sai: Với cùng một $w$, tăng $b$ làm đường thẳng dịch lên nhưng không đổi độ dốc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $b$ là hằng số cộng vào mọi dự đoán; thay đổi nó dịch đường thẳng theo chiều dọc mà không đổi hệ số góc $w$.

### Câu 7

Vì sao $\hat{y}$ không nhất thiết bằng $y$ trong một ví dụ huấn luyện?

**Đáp án:** $\hat{y}$ là ước lượng do mô hình tạo ra, còn $y$ là giá trị thực tế đã quan sát. Mô hình có thể sai lệch nên hai giá trị không nhất thiết trùng nhau.

## 12. Tóm tắt kiến thức

- Hồi quy là học có giám sát để dự đoán một giá trị số; phân loại dự đoán danh mục.
- Dữ liệu giám sát có đặc trưng $x$ và mục tiêu thực tế $y$; mô hình đưa ra dự đoán $\hat{y}$.
- Hồi quy tuyến tính một đặc trưng dùng $f_{w,b}(x)=wx+b$.
- $w$ là trọng số quyết định độ dốc; $b$ là bias dịch đường thẳng.
- Train dùng để học, validation hỗ trợ lựa chọn và điều chỉnh, test đánh giá sau cùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa *Supervised Machine Learning: Regression and Classification* (DeepLearning.AI, Stanford Online).
- Hồi quy tuyến tính đơn giản
- Học có giám sát

## 14. Bài học tiếp theo

Tiếp tục với [Hàm chi phí: đo sai số của mô hình](./02-ham-chi-phi-do-sai-so-cua-mo-hinh.md) để tìm hiểu cách lượng hóa khoảng cách giữa dự đoán và giá trị thực tế.
