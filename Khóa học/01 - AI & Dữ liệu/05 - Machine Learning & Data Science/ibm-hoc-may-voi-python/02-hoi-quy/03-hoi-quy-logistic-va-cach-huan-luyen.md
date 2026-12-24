---
id: "ibm-ml--07"
title: "Hồi quy logistic và cách huấn luyện"
description: "Giải thích cách hồi quy logistic ước lượng xác suất nhị phân và cách tối ưu mô hình bằng log loss cùng các phương pháp gradient."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "hoi-quy-logistic", "phan-loai"]
objectives:
  - "Giải thích cách sigmoid chuyển điểm tuyến tính thành xác suất nhị phân."
  - "So sánh xác suất dự đoán với nhãn phân loại theo ngưỡng quyết định."
  - "Mô tả log loss, gradient descent và vai trò của learning rate."
  - "So sánh gradient descent toàn bộ dữ liệu với stochastic gradient descent."
prerequisites:
  - "Hồi quy nhiều biến, đa thức và phi tuyến"
assessment: true
---

# Hồi quy logistic và cách huấn luyện
> [!SUMMARY] Tóm tắt nhanh
> Hồi quy logistic dự đoán xác suất một mẫu thuộc lớp 1, sau đó có thể dùng ngưỡng để đổi xác suất thành nhãn. Bài học giải thích cách mô hình học tham số bằng log loss và các phương pháp gradient.

## 1. Tổng quan

Hồi quy logistic là mô hình phân loại thường dùng khi biến mục tiêu có hai lớp, chẳng hạn có/không hoặc 1/0. Khác với hồi quy tuyến tính, đầu ra của nó được giới hạn trong khoảng từ 0 đến 1 để có thể diễn giải như xác suất. Ta chuyển xác suất thành nhãn bằng một ngưỡng quyết định, nhưng ngưỡng không làm thay đổi xác suất mà mô hình đã dự đoán. Trong bài này, ta đi từ hàm sigmoid đến quá trình tối ưu tham số; bài tiếp theo sẽ giúp hệ thống lại hồi quy tuyến tính và logistic.

## 2. Mục tiêu học tập

- [ ] Giải thích cách sigmoid chuyển điểm tuyến tính thành xác suất nhị phân.
- [ ] So sánh xác suất dự đoán với nhãn phân loại theo ngưỡng quyết định.
- [ ] Mô tả log loss, gradient descent và vai trò của learning rate.
- [ ] So sánh gradient descent toàn bộ dữ liệu với stochastic gradient descent.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Hồi quy nhiều biến, đa thức và phi tuyến](./02-hoi-quy-nhieu-bien-da-thuc-va-phi-tuyen.md). Hai ý cần nhớ là mô hình tuyến tính tạo điểm số từ đặc trưng và tham số, còn tham số là các hệ số mô hình học từ dữ liệu. Trong ký hiệu dưới đây, $x_j$ là đặc trưng thứ $j$, $\theta_j$ là trọng số tương ứng và $\theta_0$ là hệ số chặn.

## 4. Thử đoán trước

1. Vì sao đầu ra tuyến tính không phù hợp để diễn giải trực tiếp như xác suất?
2. Nếu xác suất lớp 1 là 0,8, xác suất lớp 0 là bao nhiêu?
3. Learning rate quá lớn có thể khiến quá trình tối ưu ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Bài toán phân loại nhị phân

**Binary classification** (phân loại nhị phân) dự đoán một quan sát thuộc một trong hai lớp, thường mã hóa thành 0 và 1. Ví dụ, mục tiêu `churn` có thể quy ước khách hàng rời mạng là 1 và không rời mạng là 0. Mô hình có thể được dùng để dự đoán xác suất trước, rồi mới gán nhãn.

Hồi quy logistic phù hợp khi mục tiêu có hai giá trị, khi cần xác suất như khả năng khách mua hàng, hủy dịch vụ, mắc bệnh, sản phẩm lỗi hoặc người vay vỡ nợ. Trọng số còn giúp xem đặc trưng nào liên hệ với đầu ra theo chiều nào, dù không tự động chứng minh quan hệ nhân quả.

### 5.2. Từ điểm tuyến tính đến xác suất

Với một đặc trưng, điểm tuyến tính là $z=\theta_0+\theta_1x$. Với nhiều đặc trưng, $z=\theta_0+\theta_1x_1+\cdots+\theta_px_p$. Hồi quy tuyến tính có thể cho giá trị nhỏ hơn 0 hoặc lớn hơn 1. Chỉ lấy một ngưỡng 0,5 để biến giá trị đó thành nhãn không giải quyết được vấn đề: đầu ra không phải xác suất và có thể thay đổi không phù hợp.

**Sigmoid** (hàm logistic) đưa điểm số bất kỳ về khoảng từ 0 đến 1:

$$\sigma(z)=\frac{1}{1+e^{-z}}$$

Khi $z=0$, đầu ra là 0,5; khi $z$ lớn dần, đầu ra tiến gần 1; khi $z$ âm lớn, đầu ra tiến gần 0. Mô hình tính $\hat p=\sigma(z)$, trong đó $\hat p$ là xác suất dự đoán của lớp 1.

### 5.3. Xác suất và ngưỡng phân loại

**Threshold** (ngưỡng quyết định) là mốc dùng để đổi xác suất thành nhãn. Với ngưỡng 0,5, nếu $\hat p>0,5$ thì dự đoán lớp 1; nếu $\hat p\leq0,5$ thì dự đoán lớp 0. Một ngưỡng khác có thể được chọn theo chi phí của hai loại sai lầm.

Giả sử $\hat p=0,8$ cho churn. Khi đó xác suất không churn là $1-0,8=0,2$. Con số 0,8 là mức độ tin cậy xác suất của mô hình, không phải nhãn; nhãn chỉ được quyết định sau khi so với ngưỡng.

### 5.4. Ranh giới quyết định

**Decision boundary** (ranh giới quyết định) là nơi xác suất dự đoán chạm ngưỡng. Với ngưỡng 0,5, sigmoid cho xác suất 0,5 khi $z=0$, vì vậy ranh giới thỏa $\theta_0+\theta_1x_1+\theta_2x_2=0$. Trong hai chiều đó là đường, trong ba chiều là mặt phẳng, và với nhiều chiều là siêu phẳng. Dữ liệu phân tách tuyến tính thường phù hợp với dạng ranh giới này; quan hệ phức tạp hơn có thể cần đặc trưng biến đổi hoặc mô hình khác.

| Khâu | Đầu ra | Vai trò |
|---|---|---|
| Điểm tuyến tính | $z$ bất kỳ | Kết hợp đặc trưng và trọng số |
| Sigmoid | $\hat p$ từ 0 đến 1 | Ước lượng xác suất lớp 1 |
| Ngưỡng | Nhãn 0 hoặc 1 | Đưa ra quyết định phân loại |

### 5.5. Log loss đo sai số

**Log loss** (mất mát logarit, hay binary cross-entropy) đo chất lượng xác suất dự đoán. Với $n$ mẫu, nhãn thật $y_i\in\{0,1\}$ và xác suất lớp 1 $p_i$:

$$L=-\frac{1}{n}\sum_{i=1}^{n}\left[y_i\log(p_i)+(1-y_i)\log(1-p_i)\right]$$

Mẫu có nhãn 1 được thưởng khi $p_i$ gần 1; mẫu có nhãn 0 được thưởng khi $p_i$ gần 0. Dự đoán chắc chắn nhưng sai bị phạt mạnh. Vì thế log loss xét cả độ tin cậy của xác suất, không chỉ nhãn sau ngưỡng.

### 5.6. Tối ưu tham số

Mục tiêu huấn luyện là tìm tập tham số $\theta$ giúp dự đoán lớp chính xác và làm nhỏ log loss. Quy trình khái quát là khởi tạo tham số, tính xác suất từng mẫu, tính mất mát, cập nhật tham số rồi lặp lại. Việc dừng thường xảy ra khi mất mát đủ thấp hoặc đã đạt giới hạn số vòng lặp.

**Gradient descent** (hạ gradient) dùng đạo hàm của hàm mất mát để cập nhật tham số theo hướng làm giảm mất mát:

$$\theta\leftarrow\theta-\eta\nabla_\theta L$$

Ở đây $\eta$ là **learning rate** (tốc độ học), còn $\nabla_\theta L$ là gradient. Learning rate quyết định độ dài bước cập nhật. Bước quá lớn có thể vượt qua vùng tốt hoặc làm mất mát dao động; bước nhỏ thường ổn định hơn nhưng cần nhiều lượt cập nhật.

### 5.7. Gradient descent và SGD

**Stochastic gradient descent (SGD)** (hạ gradient ngẫu nhiên) tính cập nhật từ một mẫu hoặc một tập con ngẫu nhiên, thay vì toàn bộ dữ liệu mỗi lần. Cách này có thể cập nhật nhanh hơn trên dữ liệu lớn, nhưng đường đi thường dao động và không mượt. Dao động đôi khi giúp rời vùng cực tiểu cục bộ; tuy nhiên không bảo đảm luôn tìm được cực tiểu toàn cục. Có thể giảm learning rate dần khi tiến gần vùng tối ưu hoặc tăng kích thước tập con theo thời gian.

| Phương pháp | Dữ liệu mỗi lần cập nhật | Đặc điểm |
|---|---|---|
| Gradient descent toàn bộ | Toàn bộ tập huấn luyện | Gradient ổn định hơn, mỗi bước có thể tốn kém |
| SGD | Một mẫu hoặc tập con ngẫu nhiên | Cập nhật linh hoạt, có thể dao động |

## 6. Giải thích chi tiết

Hồi quy logistic kết hợp mô hình tuyến tính với sigmoid. Mô hình tuyến tính tạo điểm $z$; sigmoid biến điểm đó thành xác suất. Sau đó ngưỡng tạo nhãn nếu ứng dụng cần quyết định. Có thể dùng xác suất trực tiếp để xếp hạng mức rủi ro, chẳng hạn ưu tiên xem xét khách hàng có xác suất rời mạng cao.

**Feature** (đặc trưng) có thể là tuổi, giới tính, BMI, chỉ số y tế, dịch vụ đã đăng ký hoặc thông tin tài khoản. Hệ số dương làm điểm tuyến tính tăng khi đặc trưng tăng (giữ các đặc trưng khác cố định), từ đó thường làm xác suất lớp 1 tăng; hệ số âm có chiều ngược lại. Cách diễn giải phụ thuộc cách mã hóa, chuẩn hóa và quan hệ giữa các đặc trưng.

> [!TIP] Mẹo nhớ
> Tách ba câu hỏi: mô hình tạo xác suất nào, ngưỡng đổi xác suất thành nhãn ra sao, và log loss đánh giá xác suất ấy thế nào.

> [!WARNING] Cảnh báo
> Xác suất 0,8 không có nghĩa chắc chắn sự kiện xảy ra. Nó là dự đoán của mô hình; chất lượng xác suất cần được đánh giá trên dữ liệu phù hợp.

> [!NOTE] Ghi chú
> Ranh giới $z=0$ tương ứng ngưỡng xác suất 0,5. Nếu thay ngưỡng, ranh giới quyết định cũng đổi dù các tham số và xác suất không đổi.

Trong huấn luyện, log loss không đo trực tiếp số nhãn sai. Nó phạt mạnh trường hợp mô hình rất tự tin nhưng dự đoán ngược nhãn thật. Gradient cho biết mỗi tham số nên dịch chuyển theo hướng nào để giảm mất mát tại bước hiện tại. Learning rate điều khiển độ dịch chuyển đó; SGD đổi độ ổn định lấy các cập nhật nhỏ và thường xuyên hơn.

## 7. Ví dụ minh họa

Giả sử một công ty viễn thông muốn dự đoán khách hàng có rời mạng trong tháng tới không. Bảng dữ liệu có dịch vụ đã đăng ký, tài khoản và thông tin nhân khẩu học như giới tính, tuổi; cột `churn` ghi 1 nếu rời mạng và 0 nếu ở lại.

1. Mỗi dòng là một khách hàng, các cột mô tả là đặc trưng, còn `churn` là mục tiêu nhị phân.
2. Mô hình kết hợp đặc trưng với trọng số để tạo $z$. Trọng số được học từ các ví dụ có nhãn.
3. Sigmoid đổi $z$ thành $\hat p$, xác suất churn. Giả sử xác suất dự đoán cho một khách hàng là 0,8; xác suất ở lại là $1-0,8=0,2$ (tính tay).
4. Với ngưỡng 0,5, mô hình gán nhãn churn = 1 vì 0,8 lớn hơn 0,5.
5. Trong huấn luyện, mô hình so xác suất của từng khách với nhãn thật qua log loss. Gradient descent cập nhật trọng số để giảm mất mát; quy trình lặp đến khi đạt điều kiện dừng.

Ngưỡng chỉ là quy tắc ra quyết định. Nếu công ty muốn giảm bỏ sót khách sắp rời mạng, có thể cân nhắc ngưỡng thấp hơn, rồi đánh giá hệ quả của các dự đoán dương tính nhầm.

## 8. Thực hành

Giả sử mô hình dự đoán churn với xác suất 0,7 và ngưỡng quyết định là 0,5. Hãy tự xác định nhãn dự đoán, xác suất không churn, và giải thích log loss sẽ phạt thế nào nếu nhãn thật là 0.

- [ ] So sánh 0,7 với ngưỡng 0,5 để tìm nhãn.
- [ ] Tính xác suất lớp còn lại bằng $1-\hat p$.
- [ ] Nêu vì sao dự đoán tự tin nhưng sai chịu phạt nặng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Nhãn dự đoán là 1 vì 0,7 lớn hơn 0,5. Xác suất không churn là $1-0,7=0,3$ (tính tay). Nếu nhãn thật là 0, mô hình đã gán xác suất cao cho lớp sai; log loss vì vậy phạt dự đoán này.

</details>

## 9. Những lỗi thường gặp

- **Nhầm xác suất với nhãn** — 0,8 là xác suất lớp 1; nhãn 0 hoặc 1 chỉ xuất hiện sau bước áp dụng ngưỡng.
- **Nhầm hồi quy logistic với hồi quy tuyến tính** — logistic dùng sigmoid để giới hạn đầu ra trong khoảng xác suất, tuyến tính không có giới hạn đó.
- **Nhầm ngưỡng với tham số mô hình** — ngưỡng là quy tắc quyết định, còn trọng số được học để tạo xác suất.
- **Nhầm SGD luôn tốt hơn** — SGD cập nhật linh hoạt trên tập con nhưng có thể dao động; lựa chọn phụ thuộc dữ liệu và cách huấn luyện.

## 10. Giải thích bằng lời của bạn

1. Vì sao hồi quy logistic cần hàm sigmoid sau điểm tuyến tính?
2. Hãy mô tả quan hệ giữa xác suất lớp 1, ngưỡng và nhãn dự đoán.
3. Log loss phản ứng thế nào trước một dự đoán chắc chắn nhưng sai?
4. Learning rate và cách lấy mẫu dữ liệu ảnh hưởng ra sao đến quá trình tối ưu?

## 11. Câu hỏi ôn tập

### Câu 1

Hàm sigmoid có vai trò chính nào trong hồi quy logistic?

A. Chuyển điểm tuyến tính thành giá trị trong khoảng 0 đến 1  
B. Chọn ngẫu nhiên nhãn cho từng quan sát  
C. Chuẩn hóa mọi đặc trưng về cùng đơn vị đo  
D. Tính số vòng lặp tối đa của quá trình huấn luyện  

**Đáp án:** A. **Giải thích:** Sigmoid biến điểm tuyến tính thành xác suất; các lựa chọn còn lại mô tả việc khác.

### Câu 2

Với xác suất lớp 1 là 0,8 và ngưỡng là 0,5, nhãn dự đoán là gì?

A. Lớp 0 vì 0,8 gần 1  
B. Lớp 1 vì xác suất vượt ngưỡng  
C. Không thể dự đoán nếu chưa đổi trọng số  
D. Xác suất phải được cộng với ngưỡng  

**Đáp án:** B. **Giải thích:** Xác suất 0,8 lớn hơn ngưỡng 0,5 nên quy tắc gán lớp 1.

### Câu 3

Log loss phạt đặc biệt mạnh trường hợp nào?

A. Dự đoán gần 0,5 cho mẫu bất kỳ  
B. Dự đoán đúng nhưng xác suất chưa bằng 1  
C. Dự đoán rất chắc chắn nhưng ngược nhãn thật  
D. Đặc trưng đầu vào được đo bằng đơn vị khác nhau  

**Đáp án:** C. **Giải thích:** Log loss phạt mạnh xác suất cao dành cho lớp sai; nó đánh giá chất lượng xác suất.

### Câu 4

Điều nào mô tả đúng SGD? (chọn nhiều)

A. Mỗi cập nhật có thể dùng một mẫu hoặc tập con ngẫu nhiên  
B. Nó luôn tạo đường hội tụ mượt hơn khi dùng toàn bộ dữ liệu  
C. Các cập nhật có thể dao động quanh vùng cực tiểu  
D. Nó bảo đảm tìm cực tiểu toàn cục trong mọi bài toán  

**Đáp án:** A, C. **Giải thích:** SGD dùng mẫu hoặc tập con và có thể dao động. Nó không bảo đảm đường mượt hay tìm cực tiểu toàn cục.

### Câu 5

Đúng hay sai: learning rate quá lớn có thể khiến cập nhật vượt vùng có mất mát thấp hoặc dao động.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bước cập nhật quá lớn có thể vượt qua vùng tốt, khiến quá trình tối ưu thiếu ổn định.

### Câu 6

Ranh giới quyết định với ngưỡng 0,5 trong mô hình logistic thỏa điều kiện nào?

A. $z=1$ vì sigmoid luôn bắt đầu từ 1  
B. $\hat p=0$ vì hai lớp có tổng xác suất bằng 1  
C. $\theta_0=\theta_1=\cdots=0$ với mọi dữ liệu  
D. $z=0$ vì sigmoid của 0 bằng 0,5  

**Đáp án:** D. **Giải thích:** Khi điểm tuyến tính bằng 0, sigmoid bằng 0,5; đó là ranh giới ứng với ngưỡng này.

### Câu 7

Vì sao một công ty có thể muốn xem xác suất churn thay vì chỉ nhãn 0 hoặc 1?

**Đáp án:** Xác suất cho biết mức độ rủi ro ước lượng của từng khách hàng, nhờ đó công ty có thể xếp thứ tự ưu tiên xem xét hoặc chọn ngưỡng ra quyết định phù hợp với chi phí của sai lầm.

## 12. Tóm tắt kiến thức

- Hồi quy logistic phù hợp với mục tiêu nhị phân và dự đoán xác suất lớp 1.
- Sigmoid biến điểm tuyến tính thành giá trị trong khoảng 0 đến 1; ngưỡng biến xác suất thành nhãn.
- Log loss đo chất lượng xác suất và phạt mạnh dự đoán tự tin nhưng sai.
- Gradient descent cập nhật tham số theo hướng giảm log loss; learning rate quy định kích thước bước.
- SGD tính gradient từ mẫu hoặc tập con, linh hoạt nhưng có thể dao động.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM)
- Logistic Regression
- Binary Cross-Entropy
- Gradient Descent

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Hồi quy tuyến tính và logistic](./04-on-tap-hoi-quy-tuyen-tinh-va-logistic.md) để củng cố cách phân biệt hai mô hình và các ý chính của module.
