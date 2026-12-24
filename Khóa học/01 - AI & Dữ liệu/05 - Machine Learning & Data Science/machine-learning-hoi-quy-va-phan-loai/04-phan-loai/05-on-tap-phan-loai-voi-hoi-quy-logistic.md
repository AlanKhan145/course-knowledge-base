---
id: "ml-sml--19"
title: "Ôn tập: Phân loại với hồi quy logistic"
description: "Hệ thống hóa hồi quy logistic, đánh giá lỗi phân loại và vận dụng regularization để chọn mô hình phù hợp."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "phan-loai", "logistic"]
objectives:
  - "Giải thích cách hồi quy logistic tạo xác suất và đường biên quyết định."
  - "So sánh log loss với bình phương sai số và mô tả gradient descent cho logistic."
  - "Phân biệt underfit, mô hình phù hợp và overfit; nêu cách khắc phục."
  - "Vận dụng regularization và giải thích vai trò của lambda."
prerequisites:
  - "Regularization cho hồi quy tuyến tính và logistic"
assessment: true
---

# Ôn tập: Phân loại với hồi quy logistic

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối mô hình logistic, hàm mất mát, gradient descent và regularization thành một quy trình phân loại. Nắm được mối liên hệ giúp bạn chọn cách huấn luyện và chẩn đoán mô hình thay vì chỉ ghi nhớ công thức.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ câu hỏi: làm sao dự đoán một nhãn rời rạc như thư rác hay không phải thư rác. Hồi quy tuyến tính không phù hợp để phân loại vì đầu ra của nó không bị giới hạn trong khoảng xác suất. Hồi quy logistic biến tổ hợp tuyến tính của đặc trưng qua hàm sigmoid để tạo giá trị từ 0 đến 1, rồi dùng ngưỡng để đưa ra nhãn.

Mô hình cần được học từ dữ liệu. Hàm mất mát logistic đo mức độ dự đoán sai theo cách phù hợp với nhãn nhị phân; gradient descent điều chỉnh tham số để giảm mất mát. Mô hình quá đơn giản có thể bỏ lỡ cấu trúc dữ liệu, còn mô hình quá phức tạp có thể khớp cả nhiễu. Regularization hạn chế độ lớn của trọng số để hỗ trợ khả năng tổng quát hóa.

Bài ôn tập gom các ý thành bản đồ, bảng thuật ngữ và câu hỏi. Khi làm đề, hãy phân biệt ba việc: tạo xác suất, quyết định nhãn, và đánh giá/điều chỉnh mô hình.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vai trò của sigmoid, xác suất và ngưỡng phân loại.
- [ ] So sánh log loss với bình phương sai số, mô tả gradient descent cho logistic.
- [ ] Nhận diện underfit và overfit, chọn biện pháp khắc phục thích hợp.
- [ ] Giải thích regularization, lambda, weight decay và vì sao không phạt $b$.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Hồi quy logistic và đường biên quyết định](./01-hoi-quy-logistic-va-duong-bien-quyet-dinh.md): sigmoid, xác suất, ngưỡng và đường biên.
- [Hàm mất mát logistic và gradient descent](./02-ham-mat-mat-logistic-va-gradient-descent.md): log loss và cập nhật tham số.
- [Overfitting và cách khắc phục](./03-overfitting-va-cach-khac-phuc.md): độ phức tạp và khả năng tổng quát hóa.
- [Regularization cho hồi quy tuyến tính và logistic](./04-regularization-cho-hoi-quy-tuyen-tinh-va-logistic.md): trọng số và lambda.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
    A["Đặc trưng và nhãn"] --> B["Tổ hợp tuyến tính z"]
    B --> C["Sigmoid thành xác suất"]
    C --> D["Ngưỡng và đường biên"]
    C --> E["Log loss"]
    E --> F["Gradient descent"]
    F --> G["Mô hình đã học"]
    G --> H["Underfit hoặc overfit"]
    H --> I["Regularization"]
    I --> F
```

Đặc trưng đi vào mô hình để tạo điểm số $z = w^T x + b$; sigmoid chuyển điểm số thành xác suất. Ngưỡng biến xác suất thành dự đoán lớp, còn đường biên là nơi mô hình vừa chạm ngưỡng quyết định. Log loss hướng dẫn mô hình sửa dự đoán sai, gradient descent cập nhật tham số. Cuối cùng, ta đánh giá độ phức tạp và dùng regularization nếu mô hình có nguy cơ overfit.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Logistic regression** (hồi quy logistic) | Mô hình phân loại tính $z=w^Tx+b$, rồi đưa $z$ qua sigmoid để ước lượng xác suất lớp 1. | Xác suất giao dịch gian lận. |
| **Sigmoid** (hàm sigmoid) | Hàm $g(z)=1/(1+e^{-z})$, ánh xạ số thực vào khoảng mở từ 0 đến 1. | Điểm số dương lớn cho xác suất gần 1. |
| **Threshold** (ngưỡng) | Mốc dùng để đổi xác suất thành nhãn dự đoán; 0,5 là lựa chọn thường dùng, không phải quy tắc bắt buộc. | Trên hoặc bằng 0,5 dự đoán lớp 1. |
| **Decision boundary** (đường biên quyết định) | Ranh giới trong không gian đặc trưng nơi mô hình đổi lớp dự đoán theo ngưỡng đã chọn. | Với mô hình tuyến tính, ranh giới là đường thẳng trong hai chiều. |
| **Log loss** (mất mát log) | Hàm mất mát phạt dự đoán xác suất sai; đặc biệt phạt nặng khi mô hình tự tin nhưng dự đoán ngược nhãn thật. | Nhãn 1 nhưng xác suất dự đoán rất gần 0 gây mất mát lớn. |
| **Gradient descent** (hạ gradient) | Cách tối ưu lặp lại, cập nhật tham số theo hướng làm giảm hàm chi phí. | Trừ learning rate nhân gradient khỏi trọng số. |
| **Underfit / high bias** (khớp thiếu / độ chệch cao) | Mô hình quá đơn giản, không nắm được cấu trúc cần thiết của dữ liệu. | Đường biên thẳng không mô tả được ranh giới cong rõ rệt. |
| **Just right** (độ phức tạp phù hợp) | Mô hình nắm được mẫu hữu ích mà không chạy theo nhiễu của dữ liệu huấn luyện. | Ranh giới đủ linh hoạt để phân tách mẫu. |
| **Overfit / high variance** (quá khớp / phương sai cao) | Mô hình khớp quá sát dữ liệu huấn luyện, kể cả nhiễu, nên khó tổng quát hóa. | Đường biên ngoằn ngoèo đi qua từng điểm. |
| **Regularization** (điều chuẩn) | Thành phần phạt độ lớn trọng số, giúp hạn chế mô hình quá phức tạp. | Thêm $λ/(2m)\sum_j w_j^2$ vào chi phí. |
| **Lambda ($\lambda$)** (hệ số điều chuẩn) | Tham số điều khiển mức phạt: tăng lambda làm trọng số bị hạn chế mạnh hơn; chọn quá lớn có thể gây underfit. | Lambda bằng 0 thì không có phần phạt này. |
| **Weight decay** (co trọng số) | Hiệu ứng cập nhật làm trọng số co về gần 0 qua regularization. | Thành phần cập nhật có thêm hệ số co theo lambda. |
| **Bias term ($b$)** (hệ số chệch) | Tham số dịch chuyển điểm số, thường không bị phạt trong regularization L2 của module. | $b$ dịch chuyển đường biên mà không đổi độ dốc. |
| **scikit-learn LogisticRegression** | Lớp thư viện scikit-learn dùng để huấn luyện hồi quy logistic; cách thiết lập mặc định và tham số phụ thuộc phiên bản. | Tạo bộ phân loại rồi gọi `fit` với dữ liệu huấn luyện. |

Với một ví dụ có nhãn $y\in\{0,1\}$ và xác suất dự đoán $f$, log loss gộp có dạng $-y\log(f)-(1-y)\log(1-f)$. Nếu $y=1$, biểu thức còn $-\log(f)$; nếu $y=0$, còn $-\log(1-f)$. Chi phí trên nhiều mẫu lấy trung bình các mất mát và regularization thêm phạt trọng số.

Dạng regularized cost được viết $J(w,b)=\frac{1}{m}\sum_{i=1}^{m}\ell(f_{w,b}(x^{(i)}),y^{(i)})+\frac{\lambda}{2m}\sum_{j=1}^{n}w_j^2$. Ở đây $m$ là số mẫu, $n$ là số đặc trưng. Thành phần phạt không cộng $b$.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Giả sử** một bộ phân loại cho xác suất lớp 1 là 0,72 và dùng ngưỡng 0,5. Vì 0,72 lớn hơn ngưỡng nên dự đoán là lớp 1. Không kết luận rằng nhãn thật chắc chắn là 1: xác suất là đầu ra mô hình, còn nhãn dự đoán là quyết định theo ngưỡng.

Với nhãn thật $y=1$, dự đoán xác suất $f=0,9$ cho mất mát $-\log(0,9)$; dự đoán $f=0,1$ cho mất mát $-\log(0,1)$ lớn hơn. Do đó log loss phản ánh việc mô hình tự tin sai nghiêm trọng hơn. Bình phương sai số không tạo ra đặc tính lồi mong muốn cho bài toán logistic khi tối ưu theo tham số; log loss được dùng để có hàm chi phí phù hợp và lồi trong mô hình logistic chuẩn.

**Giả sử** đường biên đang ngoằn ngoèo để khớp các điểm huấn luyện. Chọn bớt đặc trưng hoặc tăng regularization có thể giảm độ phức tạp; thu thêm dữ liệu cũng có thể giúp mô hình học mẫu tổng quát hơn. Nếu mô hình vốn quá đơn giản, tăng lambda sẽ làm tình hình tệ hơn vì trọng số bị co nhiều hơn. Vì vậy cần chẩn đoán underfit hay overfit trước khi chọn cách xử lý.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Xác suất và nhãn dự đoán:** sigmoid cho xác suất; ngưỡng mới quyết định nhãn. Đổi ngưỡng có thể đổi nhãn dự đoán mà không đổi tham số đã học.
- **Đường biên tuyến tính và phi tuyến:** mô hình tuyến tính tạo đường biên tuyến tính trong không gian đặc trưng. Có thể tạo ranh giới phi tuyến bằng đặc trưng biến đổi thích hợp; không nên nhầm với việc sigmoid tự làm đường biên cong.
- **Bình phương sai số và log loss:** bình phương sai số quen thuộc trong hồi quy tuyến tính nhưng không thích hợp làm chi phí chuẩn cho logistic vì tính chất tối ưu không thuận lợi; log loss khớp với xác suất nhị phân.
- **Underfit và overfit:** underfit là mô hình quá đơn giản, thường gắn với high bias; overfit là mô hình quá nhạy với dữ liệu huấn luyện, thường gắn với high variance.
- **Lambda nhỏ và lớn:** lambda nhỏ phạt nhẹ; lambda lớn phạt mạnh. Phạt quá mạnh có thể làm mô hình không học đủ.
- **Trọng số $w$ và bias $b$:** regularization L2 ở đây phạt các thành phần $w$, không phạt $b$. Không đưa $b$ vào tổng bình phương.
- **Gradient descent logistic và tuyến tính:** dạng cập nhật trông tương tự, nhưng logistic dùng đầu ra sigmoid $f_{w,b}(x)$; không thay nó bằng dự đoán tuyến tính thô.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Vì sao hồi quy tuyến tính không phù hợp trực tiếp làm bộ phân loại nhị phân?

A. Đầu ra có thể nằm ngoài khoảng xác suất từ 0 đến 1.  
B. Mô hình không thể nhận đặc trưng số.  
C. Mô hình chỉ dùng được khi có nhiều hơn hai lớp.  
D. Mô hình không có tham số cần học.  

**Đáp án:** A. **Giải thích:** Hồi quy tuyến tính không giới hạn đầu ra trong [0,1]. Các lựa chọn khác sai vì mô hình có thể dùng đặc trưng số, có tham số và không bị giới hạn ở bài toán nhiều lớp.

### Câu 2

Hàm sigmoid có vai trò gì trong hồi quy logistic?

A. Biến nhãn nhị phân thành đặc trưng mới.  
B. Ánh xạ điểm số thực thành giá trị có thể diễn giải là xác suất lớp 1.  
C. Chọn số lượng đặc trưng cần giữ lại.  
D. Tự động tìm ngưỡng tối ưu từ nhãn kiểm tra.  

**Đáp án:** B. **Giải thích:** Sigmoid biến $z$ thành giá trị trong (0,1). Nó không tự chọn đặc trưng hay ngưỡng, và không biến nhãn thành đặc trưng.

### Câu 3

Một mô hình trả xác suất lớp 1 là 0,42. Nếu ngưỡng là 0,5, nhãn dự đoán theo quy tắc “từ ngưỡng trở lên là lớp 1” là gì?

A. Lớp 1 vì xác suất khác 0.  
B. Không thể quyết định nếu thiếu giá trị lambda.  
C. Lớp 0 vì 0,42 nhỏ hơn 0,5.  
D. Xác suất phải được đổi thành điểm số tuyến tính trước.  

**Đáp án:** C. **Giải thích:** 0,42 dưới ngưỡng nên dự đoán lớp 0. Lambda điều chỉnh huấn luyện, không cần để áp dụng quy tắc ngưỡng sau khi đã có xác suất.

### Câu 4

Đường biên quyết định là gì?

A. Tập hợp điểm dữ liệu huấn luyện bị gán nhãn sai.  
B. Giá trị trung bình của các xác suất dự đoán.  
C. Đường biểu diễn chi phí theo số vòng lặp.  
D. Ranh giới nơi quyết định phân lớp đổi theo ngưỡng.  

**Đáp án:** D. **Giải thích:** Đường biên phân chia vùng dự đoán các lớp. Nó không phải tập điểm sai hay đồ thị chi phí.

### Câu 5

Đúng hay sai: Với mô hình logistic tuyến tính, đường biên trong không gian đặc trưng hai chiều là tuyến tính nếu dùng một ngưỡng cố định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Điều kiện xác suất bằng ngưỡng tương đương một phương trình tuyến tính theo đặc trưng khi $z=w^Tx+b$.

### Câu 6

Với nhãn thật $y=0$, dạng log loss cho một ví dụ là gì?

A. $-\log(f)$  
B. $-\log(1-f)$  
C. $\log(f+1)$  
D. $-(1-f)^2$  

**Đáp án:** B. **Giải thích:** Thay $y=0$ vào biểu thức gộp thì còn $-\log(1-f)$. $f$ là xác suất lớp 1.

### Câu 7

Vì sao log loss thường được chọn thay cho bình phương sai số trong hồi quy logistic chuẩn?

A. Vì log loss bỏ qua xác suất dự đoán.  
B. Vì bình phương sai số không cần tối ưu tham số.  
C. Vì log loss phù hợp với nhãn nhị phân dạng xác suất và cho hàm chi phí lồi trong mô hình logistic chuẩn.  
D. Vì bình phương sai số chỉ dùng cho dữ liệu văn bản.  

**Đáp án:** C. **Giải thích:** Log loss đánh giá xác suất nhị phân và có tính chất tối ưu thuận lợi. Bình phương sai số vẫn có thể tính, nhưng không cho hàm chi phí lồi chuẩn như log loss trong thiết lập này.

### Câu 8

Trong gradient descent cho logistic, khác biệt cốt lõi so với biểu thức cập nhật hồi quy tuyến tính là gì?

A. Dự đoán $f_{w,b}(x)$ được tính qua sigmoid trước khi tính sai số.  
B. Không cần nhãn huấn luyện.  
C. Tham số $b$ luôn bị loại khỏi mô hình.  
D. Mọi trọng số được đặt bằng 1 sau mỗi bước.  

**Đáp án:** A. **Giải thích:** Cấu trúc cập nhật tương tự, nhưng logistic dùng xác suất sigmoid làm đầu ra mô hình.

### Câu 9

**Giả sử** một cửa hàng dùng mô hình có quá nhiều đặc trưng và đường biên uốn lượn theo từng mẫu huấn luyện. Mô hình khớp huấn luyện nhưng kém trên dữ liệu mới. Chọn các biện pháp có thể giúp giảm overfit (chọn nhiều).

A. Thu thêm dữ liệu phù hợp.  
B. Thêm thật nhiều đặc trưng không liên quan.  
C. Chọn bớt đặc trưng.  
D. Dùng regularization.  

**Đáp án:** A, C, D. **Giải thích:** Thêm dữ liệu, giảm số đặc trưng và regularization đều có thể giúp hạn chế overfit. Đặc trưng không liên quan làm mô hình phức tạp hơn.

### Câu 10

Đúng hay sai: Tăng lambda quá lớn có thể khiến mô hình underfit vì các trọng số bị phạt mạnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phạt mạnh làm trọng số co về gần 0, mô hình có thể mất khả năng biểu diễn quan hệ cần học.

### Câu 11

Trong regularization L2 được mô tả ở module, thành phần nào được phạt?

A. Chỉ bias $b$.  
B. Cả $b$ và mọi nhãn $y$.  
C. Chỉ số lượng mẫu $m$.  
D. Các trọng số đặc trưng $w_j$, không gồm $b$.  

**Đáp án:** D. **Giải thích:** Phần phạt là $\frac{\lambda}{2m}\sum_j w_j^2$. Bias $b$ không nằm trong tổng.

### Câu 12

**Giả sử** một nhóm muốn dùng bộ phân loại logistic có sẵn trong scikit-learn. Tên lớp nào phù hợp?

A. `LinearRegression`  
B. `LogisticRegression`  
C. `GradientPlotter`  
D. `PolynomialTarget`  

**Đáp án:** B. **Giải thích:** `LogisticRegression` là lớp phân loại logistic trong scikit-learn. Các tên còn lại không phải tên lớp này.

### Câu 13

Nêu ngắn gọn sự khác nhau giữa underfit và overfit, đồng thời cho một cách xử lý mỗi trường hợp.

**Đáp án:** Underfit là mô hình quá đơn giản, không nắm được cấu trúc dữ liệu; có thể cần biểu diễn phù hợp hơn. Overfit là mô hình khớp cả nhiễu và tổng quát hóa kém; có thể thu thêm dữ liệu, chọn bớt đặc trưng hoặc regularize.

### Câu 14

Viết công thức chi phí logistic có regularization L2 và nêu tham số nào không bị phạt.

**Đáp án:** $J(w,b)=\frac{1}{m}\sum_{i=1}^{m}\ell(f_{w,b}(x^{(i)}),y^{(i)})+\frac{\lambda}{2m}\sum_{j=1}^{n}w_j^2$. Bias $b$ không bị phạt.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Hồi quy logistic đưa $w^Tx+b$ qua sigmoid để tạo xác suất lớp 1.
- Ngưỡng đổi xác suất thành nhãn; đường biên là nơi quyết định phân lớp đổi.
- Log loss xử lý nhãn nhị phân; dạng gộp bao gồm trường hợp $y=0$ và $y=1$.
- Gradient descent logistic có dạng cập nhật quen thuộc nhưng dùng dự đoán sigmoid.
- Underfit thường gắn với high bias; overfit thường gắn với high variance.
- Thu thêm dữ liệu, chọn bớt đặc trưng và regularization là các hướng giảm overfit.
- Regularization L2 phạt tổng bình phương trọng số, lambda điều khiển cường độ và bias $b$ không bị phạt.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học các thuật toán nâng cao (mạng nơ-ron, cây quyết định) hoặc khóa Deep Learning).

Đây là bài cuối của khóa. Bước tiếp theo có thể là học các thuật toán nâng cao như mạng nơ-ron và cây quyết định, hoặc tiếp tục với một khóa Deep Learning để tìm hiểu cách xây dựng mô hình nhiều lớp.
