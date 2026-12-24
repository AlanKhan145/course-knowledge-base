---
id: "ml-sml--09"
title: "Ôn tập: Hồi quy tuyến tính, hàm chi phí và gradient descent"
description: "Hệ thống hóa mô hình hồi quy tuyến tính, hàm chi phí và gradient descent, rồi vận dụng chúng để giải câu hỏi ôn tập."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "ham-chi-phi", "gradient-descent"]
objectives:
  - "Giải thích đầu vào, đầu ra và tham số của mô hình hồi quy tuyến tính."
  - "Diễn giải sai số và hàm chi phí bình phương trung bình."
  - "Mô tả cách đọc bề mặt chi phí và đồ thị đồng mức."
  - "Phân biệt hồi quy với phân loại và vận dụng kiến thức để trả lời câu hỏi."
prerequisites:
  - "Learning rate và gradient descent cho hồi quy tuyến tính"
assessment: true
---

# Ôn tập: Hồi quy tuyến tính, hàm chi phí và gradient descent

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối lại các ý về dự đoán giá trị, đo sai số và điều chỉnh tham số để mô hình hồi quy tuyến tính khớp dữ liệu. Bạn sẽ dùng bản đồ khái niệm, thuật ngữ và câu hỏi để kiểm tra xem mình đã hiểu cách tối ưu hàm chi phí hay chưa.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ mô hình hồi quy tuyến tính một đặc trưng, có dạng $f_{w,b}(x)=wx+b$. Mô hình nhận đầu vào $x$, rồi trả về dự đoán $hat y$. Tham số $w$ điều chỉnh độ dốc, còn $b$ điều chỉnh vị trí đường thẳng theo chiều dọc. Mục tiêu là chọn hai tham số sao cho đường thẳng dự đoán gần các điểm huấn luyện.

Khoảng chênh giữa giá trị thật $y$ và dự đoán $hat y$ là sai số. Hàm chi phí tổng hợp sai số của toàn bộ tập huấn luyện thành một con số, giúp so sánh các lựa chọn tham số. Gradient descent cập nhật $w$ và $b$ từng bước để làm chi phí giảm. Learning rate quyết định độ lớn mỗi bước; nếu quá lớn, quá trình có thể vượt qua vùng tối thiểu hoặc không ổn định.

Bài ôn này tập trung vào mối liên hệ giữa các khái niệm. Đây là nền tảng để bước sang hồi quy nhiều đặc trưng, nơi phép tính được mở rộng bằng vector hóa.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vai trò của $x$, $y$, $hat y$, $w$ và $b$ trong hồi quy tuyến tính.
- [ ] Viết và diễn giải hàm chi phí bình phương trung bình cho tập huấn luyện.
- [ ] So sánh biểu diễn bề mặt 3D với đồ thị đồng mức của hàm chi phí.
- [ ] Vận dụng kiến thức module để phân biệt hồi quy, phân loại và cách tối ưu mô hình.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn có thể xem lại [Mô hình hồi quy tuyến tính và ký hiệu](./01-mo-hinh-hoi-quy-tuyen-tinh-va-ky-hieu.md), [Hàm chi phí: đo sai số của mô hình](./02-ham-chi-phi-do-sai-so-cua-mo-hinh.md), và [Trực quan hóa hàm chi phí](./03-truc-quan-hoa-ham-chi-phi.md). Phần cập nhật tham số được nối tiếp trong [Learning rate và gradient descent cho hồi quy tuyến tính](./05-learning-rate-va-gradient-descent-cho-hoi-quy-tuyen.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Dữ liệu huấn luyện x và y"] --> B["Mô hình f w b x"]
B --> C["Dự đoán y mũ"]
C --> D["Sai số y trừ y mũ"]
D --> E["Hàm chi phí J w b"]
E --> F["Gradient descent"]
F --> G["Cập nhật w và b"]
G --> B
```

Dữ liệu huấn luyện gồm các cặp đầu vào và đầu ra tương ứng. Mô hình dùng tham số hiện tại để tạo dự đoán, rồi sai số giữa dự đoán và giá trị thật được đưa vào hàm chi phí. Gradient descent dùng độ dốc của chi phí để quyết định hướng cập nhật tham số. Vòng lặp này tiếp tục cho đến khi chi phí đủ thấp hoặc đạt điều kiện dừng đã chọn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Regression model** (mô hình hồi quy) | Mô hình học có giám sát dự đoán một giá trị số từ một hoặc nhiều đầu vào. | Ước lượng giá nhà. |
| **Linear regression model** (mô hình hồi quy tuyến tính) | Mô hình biểu diễn quan hệ giữa đầu vào và đầu ra bằng hàm tuyến tính; trường hợp một đặc trưng có dạng $wx+b$. | Một đường thẳng dự đoán giá theo diện tích. |
| **Classification model** (mô hình phân loại) | Mô hình học có giám sát dự đoán một danh mục hoặc lớp. | Phân biệt ảnh mèo và chó. |
| **Supervised learning** (học có giám sát) | Cách học từ ví dụ có đầu vào và đầu ra tương ứng. | Học từ diện tích nhà và giá bán đã biết. |
| **Training set** (tập huấn luyện) | Dữ liệu được dùng để huấn luyện mô hình. | Các cặp $(x,y)$ dùng để tìm tham số. |
| **Validation set** (tập xác thực) | Dữ liệu dùng trong quá trình phát triển để điều chỉnh tham số lựa chọn hoặc chọn mô hình. | So sánh các lựa chọn mô hình khi phát triển. |
| **Test set** (tập kiểm tra) | Dữ liệu dành để đánh giá hiệu suất sau huấn luyện, thường được giữ riêng khỏi việc điều chỉnh mô hình. | Đánh giá mô hình trên ví dụ chưa dùng để khớp. |
| **Feature** (đặc trưng) | Biến đầu vào mô tả thuộc tính của ví dụ. | Diện tích nhà là một đặc trưng. |
| **Target** (mục tiêu) | Giá trị đầu ra cần dự đoán từ các đặc trưng. | Giá nhà là mục tiêu. |
| **Training algorithm** (thuật toán huấn luyện) | Quy trình dùng dữ liệu huấn luyện để tạo hoặc điều chỉnh hàm dự đoán. | Tìm các tham số của đường thẳng. |
| **Prediction** (dự đoán) | Ước lượng đầu ra do mô hình tạo ra, ký hiệu $hat y$; có thể khác giá trị thật $y$. | Mô hình ước lượng giá nhà. |
| **Parameter** (tham số) | Giá trị mô hình học để quyết định dự đoán. | $w$ và $b$ trong $wx+b$. |
| **Coefficient / weight** (hệ số / trọng số) | Trong mô hình một đặc trưng, $w$ là hệ số góc, cho biết dự đoán thay đổi thế nào theo $x$. | $w$ lớn hơn làm đường thẳng dốc hơn. |
| **Bias / intercept** (độ chệch / hệ số chặn) | $b$ là hằng số dịch đường thẳng lên hoặc xuống. | Thay đổi $b$ mà giữ $w$ làm đường thẳng song song dịch vị trí. |
| **Error** (sai số) | Chênh lệch giữa giá trị thật và dự đoán; có thể viết $y-\hat y$. | Nếu dự đoán thấp hơn giá thật, sai số dương. |
| **Cost function** (hàm chi phí) | Hàm gộp sai số trên tập huấn luyện thành thước đo để đánh giá tham số. | $J(w,b)$ nhỏ hơn thường biểu thị khớp tập huấn luyện tốt hơn. |
| **Mean squared error** (sai số bình phương trung bình) | Trung bình các sai số sau khi bình phương; trong công thức của module có hệ số $1/2$. | Sai số âm hay dương đều cho bình phương không âm. |
| **Gradient descent** (gradient descent, phương pháp hạ gradient) | Phương pháp lặp cập nhật tham số theo hướng làm hàm chi phí giảm. | Cập nhật $w$ và $b$ sau mỗi bước. |
| **Learning rate** (tốc độ học) | Hệ số điều chỉnh độ lớn bước cập nhật trong gradient descent. | Bước quá lớn có thể khiến chi phí dao động hoặc tăng. |
| **Cost surface** (bề mặt chi phí) | Biểu diễn giá trị $J(w,b)$ theo các cặp tham số; với hồi quy tuyến tính cơ bản, thường có dạng chiếc bát. | Trục tham số là $w,b$, chiều cao là $J$. |
| **Contour lines** (đường đồng mức) | Các đường nối những cặp tham số có cùng giá trị hàm chi phí. | Mỗi ellipse trên mặt phẳng $w,b$ ứng với một mức chi phí. |
| **Ridge regression** (hồi quy Ridge) | Biến thể hồi quy tuyến tính có thêm regularization để hạn chế độ lớn tham số. | Dùng khi muốn phạt tham số lớn. |
| **Lasso regression** (hồi quy Lasso) | Biến thể hồi quy tuyến tính dùng regularization kiểu L1, có thể đưa một số hệ số về 0. | Có thể tạo mô hình thưa hơn. |
| **Polynomial regression** (hồi quy đa thức) | Hồi quy sử dụng các đặc trưng biến đổi như lũy thừa để mô tả quan hệ cong. | Thêm đặc trưng $x^2$ để mô tả độ cong. |

Với $m$ ví dụ huấn luyện, hàm chi phí bình phương trung bình có hệ số một phần hai được viết như sau:

$$J(w,b)=\frac{1}{2m}\sum_{i=1}^{m}\left(f_{w,b}(x^{(i)})-y^{(i)}\right)^2$$

Bình phương khiến sai số âm và dương đều đóng góp chi phí không âm, đồng thời sai số lớn bị phạt mạnh hơn. Chia cho $m$ lấy mức trung bình để thước đo không tăng chỉ vì có thêm ví dụ. Hệ số $1/2$ thuận tiện khi đạo hàm vì triệt tiêu hệ số 2; nó không làm thay đổi vị trí cực tiểu.

Với một đặc trưng, gradient descent cập nhật đồng thời hai tham số theo dạng:

$$w := w-\alpha\frac{\partial J(w,b)}{\partial w},\qquad b := b-\alpha\frac{\partial J(w,b)}{\partial b}$$

Trong đó, $\alpha$ là learning rate. Hai đạo hàm cho biết chi phí thay đổi theo từng tham số; dấu trừ đưa tham số theo hướng giảm chi phí. Cập nhật đồng thời nghĩa là cả hai giá trị mới được tính từ cùng trạng thái tham số cũ.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Ví dụ minh họa: nhận diện đầu vào của mô hình.** Trong $f_{w,b}(x)=wx+b$, mô hình nhận $x$. Các giá trị $w,b$ là tham số, không phải đặc trưng; $y$ là đầu ra thật dùng làm mục tiêu khi huấn luyện; $m$ chỉ số lượng ví dụ. Vì vậy, nếu hỏi đầu vào hay đặc trưng đơn lẻ thì chọn $x$, không chọn cặp $(x,y)$ vốn mô tả ví dụ huấn luyện đầy đủ.

**Ví dụ minh họa: hiểu chi phí gần bằng không.** Nếu tìm được $w,b$ khiến $J(w,b)$ gần 0 trên tập huấn luyện, các dự đoán nhìn chung rất gần mục tiêu trong tập đó. Điều này không chứng minh mã bị lỗi, cũng không có nghĩa mô hình khớp kém. Kết luận chỉ giới hạn ở dữ liệu huấn luyện; muốn biết khả năng tổng quát hóa cần đánh giá trên dữ liệu giữ riêng.

**Ví dụ minh họa: đọc đường đồng mức.** Mỗi điểm trên một ellipse có cùng giá trị chi phí, dù $w,b$ khác nhau. Ellipse nhỏ hơn thường gần vùng tối thiểu hơn, và tâm các ellipse đồng tâm thể hiện vị trí cực tiểu. Không thể kết luận mọi điểm trên các ellipse khác nhau có cùng chi phí: mỗi đường tương ứng một mức riêng.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Đầu vào $x$ và đầu ra $y$:** $x$ đi vào mô hình; $y$ là giá trị thật cần dự đoán. Cặp $(x,y)$ là một ví dụ có giám sát.
- **$y$ và $\hat y$:** $y$ là giá trị quan sát thật, còn $\hat y$ là dự đoán. Sai số không nhất thiết bằng 0.
- **Tham số và dữ liệu:** $w,b$ được học từ dữ liệu nhưng không phải đặc trưng. Đặc trưng là thuộc tính đầu vào như diện tích nhà.
- **Hồi quy và phân loại:** hồi quy dự đoán số; phân loại dự đoán danh mục. Một con số như $1.5$ vẫn là đầu ra hồi quy nếu được dự đoán như giá trị số.
- **Chi phí và sai số của một ví dụ:** sai số thuộc một ví dụ; chi phí tổng hợp sai số của nhiều ví dụ trong tập huấn luyện.
- **Training, validation và test:** tập huấn luyện dùng để khớp mô hình; validation hỗ trợ lựa chọn trong quá trình phát triển; test đánh giá sau cùng. Dùng test để liên tục chọn mô hình làm đánh giá kém độc lập.
- **Hệ số góc và hệ số chặn:** $w$ làm đổi độ dốc; $b$ dịch đường thẳng. Đổi $b$ một mình không làm đường dốc hơn.
- **Giảm chi phí và đảm bảo tổng quát hóa:** chi phí thấp trên tập huấn luyện cho biết mức khớp trên tập đó, chưa đảm bảo dự đoán tốt trên dữ liệu mới.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Mô hình hồi quy tuyến tính một đặc trưng có dạng $f_{w,b}(x)=wx+b$. Đầu vào được đưa vào mô hình để dự đoán là gì?

A. $x$  
B. $(x,y)$  
C. $m$  
D. $w$ và $b$  

**Đáp án:** A. **Giải thích:** $x$ là đặc trưng đầu vào. $(x,y)$ là một ví dụ huấn luyện đầy đủ, $m$ là số ví dụ, còn $w,b$ là tham số của mô hình.

### Câu 2

Nếu các tham số $w,b$ làm cho $J(w,b)$ gần bằng 0 trên tập huấn luyện, kết luận nào phù hợp nhất?

A. Mô hình chắc chắn không thể dự đoán dữ liệu mới.  
B. Mô hình khớp rất tốt với tập huấn luyện theo hàm chi phí đang dùng.  
C. Chắc chắn có lỗi trong chương trình.  
D. Mô hình khớp rất kém với tập huấn luyện.  

**Đáp án:** B. **Giải thích:** Chi phí gần 0 cho thấy sai số tổng hợp trên tập huấn luyện nhỏ. Nó không tự chứng minh lỗi hay hiệu suất trên dữ liệu mới.

### Câu 3

Đại lý có dữ liệu kích thước và giá nhà tại Portland. Theo ví dụ trong tài liệu khóa học, mô hình ước lượng giá căn nhà diện tích 1250 feet vuông khoảng bao nhiêu?

A. 1250 USD  
B. 1.5 USD  
C. 220.000 USD  
D. -33.2 USD  

**Đáp án:** C. **Giải thích:** Ví dụ nêu mức ước lượng khoảng 220.000 USD. Các phương án còn lại không phải mức dự đoán của ví dụ.

### Câu 4

Một mô hình học có giám sát dự đoán một con số như $-33.2$. Đây là loại bài toán nào?

A. Phân loại, vì mọi dự đoán đều là nhãn.  
B. Học không giám sát, vì đầu ra là số.  
C. Phân loại, nếu số đó có dấu âm.  
D. Hồi quy, vì đầu ra được dự đoán là giá trị số.  

**Đáp án:** D. **Giải thích:** Dấu hay độ lớn không quyết định loại bài toán; dự đoán giá trị số là hồi quy. Phân loại dự đoán danh mục.

### Câu 5

Đúng hay sai: Mô hình phân loại có thể dự đoán một danh mục như “mèo” hoặc “chó”.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phân loại dự đoán lớp hoặc danh mục, chẳng hạn mèo hay chó.

### Câu 6

Giả sử một tập dữ liệu gồm các cặp diện tích nhà $x$ và giá bán $y$. Cách hiểu nào đúng?

A. $x$ là mục tiêu, còn $y$ là tham số.  
B. $x$ là đặc trưng đầu vào, còn $y$ là mục tiêu đầu ra.  
C. Cả $x$ và $y$ đều là tham số của đường thẳng.  
D. $y$ là số lượng ví dụ, còn $x$ là dự đoán.  

**Đáp án:** B. **Giải thích:** Diện tích mô tả đầu vào, còn giá bán là giá trị cần dự đoán. Tham số là $w,b$, và số lượng ví dụ được ký hiệu $m$.

### Câu 7

Tập dữ liệu nào được dùng để đánh giá hiệu suất sau khi mô hình đã huấn luyện?

A. Tập mục tiêu  
B. Tập đặc trưng  
C. Tập kiểm tra  
D. Tập tham số  

**Đáp án:** C. **Giải thích:** Tập kiểm tra dành cho đánh giá hiệu suất sau huấn luyện. Tập xác thực thường hỗ trợ lựa chọn mô hình trong quá trình phát triển.

### Câu 8

Đúng hay sai: Với $f_{w,b}(x)=wx+b$, thay đổi $b$ nhưng giữ $w$ cố định sẽ làm đường thẳng đổi độ dốc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** $b$ dịch đường thẳng lên hoặc xuống. Độ dốc do $w$ quyết định.

### Câu 9

Với $m$ ví dụ huấn luyện, công thức nào là hàm chi phí bình phương trung bình có hệ số một phần hai?

A. $J(w,b)=\frac{1}{2m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})^2$  
B. $J(w,b)=\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})$  
C. $J(w,b)=\frac{1}{m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})+y^{(i)})^2$  
D. $J(w,b)=\frac{1}{2}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})$  

**Đáp án:** A. **Giải thích:** Công thức lấy chênh lệch giữa dự đoán và giá trị thật, bình phương từng chênh lệch, cộng qua $m$ ví dụ rồi chia $2m$. Các lựa chọn khác thiếu bình phương hoặc dùng phép cộng sai.

### Câu 10

Vì sao bình phương sai số trước khi lấy trung bình trong hàm chi phí?

A. Để biến mọi dự đoán thành danh mục.  
B. Để làm $m$ bằng 2.  
C. Để loại bỏ tham số $b$.  
D. Để sai số âm và dương không triệt tiêu, đồng thời phạt sai số lớn mạnh hơn.  

**Đáp án:** D. **Giải thích:** Bình phương cho giá trị không âm và làm chênh lệch lớn đóng góp mạnh hơn. Nó không đổi loại đầu ra hay xóa tham số.

### Câu 11

Trên đồ thị đồng mức của $J(w,b)$, mỗi ellipse biểu diễn điều gì?

A. Các cặp $(w,b)$ có cùng giá trị chi phí.  
B. Các ví dụ có cùng giá trị $x$.  
C. Các đường thẳng có cùng hệ số chặn nhưng khác chi phí.  
D. Các giá trị thật $y$ bằng nhau.  

**Đáp án:** A. **Giải thích:** Đường đồng mức nối các cặp tham số cho cùng mức $J$. Các ellipse khác nhau thường biểu diễn các mức chi phí khác nhau.

### Câu 12

Gradient descent dùng learning rate để làm gì trong bước cập nhật tham số?

A. Chọn số lượng ví dụ huấn luyện $m$.  
B. Đặt giá trị thật $y$ cho mỗi ví dụ.  
C. Điều chỉnh độ lớn bước cập nhật $w$ và $b$.  
D. Chuyển đầu ra số thành nhãn lớp.  

**Đáp án:** C. **Giải thích:** Learning rate nhân với gradient để quyết định độ lớn bước cập nhật. Nó không thay dữ liệu hay biến hồi quy thành phân loại.

### Câu 13

Chọn nhiều: Những loại nào là biến thể hoặc dạng hồi quy được nêu trong module?

A. Ridge regression  
B. Lasso regression  
C. Polynomial regression  
D. Phân loại mèo và chó  

**Đáp án:** A, B, C. **Giải thích:** Ridge, Lasso và hồi quy đa thức là các loại hồi quy. Phân loại mèo và chó là ví dụ bài toán phân loại.

### Câu 14

Nêu ngắn gọn vai trò khác nhau của tập huấn luyện, tập xác thực và tập kiểm tra.

**Đáp án:** Tập huấn luyện dùng để khớp mô hình. Tập xác thực hỗ trợ lựa chọn và điều chỉnh trong quá trình phát triển. Tập kiểm tra dùng để đánh giá hiệu suất sau huấn luyện.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Hồi quy dự đoán giá trị số; phân loại dự đoán danh mục.
- Với một đặc trưng, mô hình tuyến tính là $f_{w,b}(x)=wx+b$, trong đó $w,b$ là tham số.
- $y$ là giá trị thật; $\hat y$ là giá trị dự đoán; sai số có thể viết $y-\hat y$.
- Hàm chi phí tổng hợp sai số bình phương trên các ví dụ huấn luyện và thường được tối thiểu hóa.
- Bề mặt chi phí cho biết $J$ theo tham số; đồ thị đồng mức nối các điểm có cùng chi phí.
- Gradient descent cập nhật tham số theo hướng giảm chi phí; learning rate quyết định độ lớn bước.
- Tập huấn luyện, xác thực và kiểm tra phục vụ các vai trò khác nhau trong xây dựng và đánh giá mô hình.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học các thuật toán nâng cao (mạng nơ-ron, cây quyết định) hoặc khóa Deep Learning).

Tiếp theo, học cách mở rộng mô hình sang nhiều đầu vào trong [Nhiều đặc trưng và vector hóa với NumPy](../03-hoi-quy-nhieu-bien/01-nhieu-dac-trung-va-vector-hoa-voi-numpy.md).
