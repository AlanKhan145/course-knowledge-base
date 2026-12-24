---
id: "pyai--21"
title: "Thống kê mô tả, IQR, Bayes, phân phối, softmax và chuỗi Markov"
description: "Tóm tắt dữ liệu, nhận diện ngoại lệ và vận dụng xác suất, softmax, chuỗi Markov cùng hàm kích hoạt trong bài toán AI."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "thống-kê", "xác-suất"]
objectives:
  - "Giải thích trung bình, trung vị, độ phân tán và IQR trong mô tả dữ liệu."
  - "Vận dụng Bayes và phân phối xác suất để diễn giải kết quả có điều kiện."
  - "Tính softmax và mô tả cách chuỗi Markov biểu diễn chuyển trạng thái."
  - "So sánh sigmoid, tanh, ReLU và liên hệ gradient descent với việc học của mạng nơ-ron."
prerequisites:
  - "Hàm, đạo hàm, gradient và thuật toán gradient descent"
assessment: true
---

# Thống kê mô tả, IQR, Bayes, phân phối, softmax và chuỗi Markov

> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn mô tả dữ liệu và đọc các xác suất thường gặp trong AI, từ IQR và Bayes đến softmax, chuỗi Markov. Bạn cũng sẽ nối các khái niệm này với hàm kích hoạt và gradient descent của mạng nơ-ron.

## 1. Tổng quan

Một mô hình AI nhận dữ liệu, nhưng dữ liệu thô chưa tự nói lên điều gì. Thống kê mô tả giúp tóm lược dữ liệu; xác suất giúp biểu diễn điều chưa chắc chắn và cập nhật niềm tin khi có bằng chứng. Trong phân loại, mô hình thường biến điểm số thành xác suất bằng softmax; trong dữ liệu theo thời gian, chuỗi Markov là cách đơn giản để mô tả chuyển trạng thái. Bài này nằm sau phần giải tích và trước phần thực hành NumPy, Pandas, nên tập trung vào trực giác, công thức và Python cơ bản.

## 2. Mục tiêu học tập

- [ ] Giải thích trung bình, trung vị, độ phân tán và IQR trong mô tả dữ liệu.
- [ ] Vận dụng Bayes và phân phối xác suất để diễn giải kết quả có điều kiện.
- [ ] Tính softmax và mô tả cách chuỗi Markov biểu diễn chuyển trạng thái.
- [ ] So sánh sigmoid, tanh, ReLU và liên hệ gradient descent với việc học của mạng nơ-ron.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Hàm, đạo hàm, gradient và thuật toán gradient descent](./02-ham-dao-ham-gradient-va-thuat-toan-gradient-descent.md). Bạn cần nhớ rằng đạo hàm biểu diễn độ dốc cục bộ, còn gradient gom các đạo hàm theo nhiều tham số để chỉ hướng thay đổi nhanh nhất. Python list và vòng lặp cũng đủ để theo dõi một vài phép tính nhỏ.

## 4. Thử đoán trước

1. Khi một giá trị rất lớn kéo trung bình lên, đại lượng nào thường ít bị ảnh hưởng hơn: trung bình hay trung vị?
2. Nếu softmax nhận các điểm số bằng nhau, xác suất các lớp sẽ phân bố ra sao?
3. Vì sao một neuron ReLU có thể ngừng kích hoạt trên dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Thống kê mô tả và IQR

**Descriptive statistics** (thống kê mô tả) tóm tắt tập dữ liệu mà không khẳng định nguyên nhân. Với dữ liệu đã sắp xếp, trung vị chia dữ liệu thành hai nửa. Trung bình cộng là tổng các giá trị chia cho số lượng; nó nhạy với giá trị cực đoan. **Variance** (phương sai) đo mức bình phương lệch quanh trung bình; **standard deviation** (độ lệch chuẩn) là căn bậc hai của phương sai và có cùng đơn vị với dữ liệu.

**Interquartile range**, viết tắt IQR (khoảng tứ phân vị), bằng $Q_3-Q_1$. Nó đo độ rộng của 50% dữ liệu ở giữa và thường bền vững hơn khoảng biến thiên trước ngoại lệ. Quy ước thường dùng gắn cờ điểm nhỏ hơn $Q_1-1.5\,IQR$ hoặc lớn hơn $Q_3+1.5\,IQR$. Cách tính tứ phân vị có thể khác nhẹ giữa thư viện; hãy ghi rõ phương pháp khi cần tái lập.

### 5.2. Xác suất, phân phối và Bayes

**Probability distribution** (phân phối xác suất) cho biết xác suất gắn với các kết quả có thể xảy ra. Phân phối rời rạc có tổng xác suất bằng 1; phân phối liên tục dùng mật độ, và xác suất trên một khoảng là diện tích dưới đường mật độ. **Conditional probability** (xác suất có điều kiện) $P(A\mid B)$ là xác suất A khi đã biết B.

**Bayes’ theorem** (định lý Bayes) đảo chiều điều kiện:

$$P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$$

$P(A)$ là xác suất ban đầu, còn $P(B\mid A)$ mô tả bằng chứng B nếu A đúng. Công thức hữu ích khi suy luận lớp có khả năng nào dựa trên đặc trưng quan sát, nhưng kết quả phụ thuộc chất lượng xác suất ban đầu và giả định của mô hình.

### 5.3. Softmax

**Softmax** (hàm chuẩn hóa điểm thành xác suất) biến các điểm số thực thành các giá trị dương có tổng bằng 1:

$$\operatorname{softmax}(z_i)=\frac{e^{z_i}}{\sum_j e^{z_j}}$$

Nó thường dùng ở đầu ra phân loại nhiều lớp. Điểm lớn hơn thường nhận xác suất lớn hơn; tuy nhiên, xác suất đầu ra không tự động bảo đảm mô hình đã được hiệu chuẩn tốt.

### 5.4. Chuỗi Markov

**Markov chain** (chuỗi Markov) mô tả các trạng thái và xác suất chuyển từ trạng thái hiện tại sang trạng thái kế tiếp. Tính Markov nói rằng, khi đã biết trạng thái hiện tại, phân phối trạng thái tiếp theo không cần toàn bộ lịch sử trước đó. Một ma trận chuyển trạng thái có hàng là trạng thái hiện tại, cột là trạng thái kế tiếp; mỗi hàng cộng lại bằng 1. Đây là giả định mô hình hóa, không phải quy luật đúng cho mọi dữ liệu.

### 5.5. Hàm kích hoạt và gradient

**Activation function** (hàm kích hoạt) tạo tính phi tuyến cho mạng nơ-ron. Sigmoid cho đầu ra giữa 0 và 1, phù hợp với đầu ra nhị phân; nhưng ở vùng rất cao hoặc rất thấp, độ dốc gần 0, khiến gradient truyền ngược yếu. Đầu ra sigmoid không zero-centered (tâm tại 0), có thể làm tối ưu kém thuận lợi.

Tanh cho đầu ra giữa -1 và 1, gần zero-centered nên thường thuận tiện hơn sigmoid ở lớp ẩn, nhưng vẫn có thể gặp vanishing gradient (gradient tiêu biến) khi bão hòa. ReLU được định nghĩa $\max(0,x)$, tính toán đơn giản và thường tạo kích hoạt thưa; nó giảm vấn đề gradient tiêu biến ở phía dương nhưng có thể tạo dead neuron (neuron chết) nếu đầu vào luôn âm khiến gradient bằng 0.

Gradient descent cập nhật tham số theo hướng ngược gradient: $w_{mới}=w_{cũ}-\eta\nabla L(w)$, trong đó $\eta$ là learning rate (tốc độ học), còn $L$ là hàm mất mát. Lặp cập nhật nhằm giảm mất mát; mức giảm không được bảo đảm nếu tốc độ học hoặc bề mặt hàm không phù hợp.

| Khái niệm | Đầu ra / vai trò | Điểm cần nhớ |
|---|---|---|
| Sigmoid | Giá trị từ 0 đến 1 | Thường dùng đầu ra nhị phân; có thể bão hòa |
| Tanh | Giá trị từ -1 đến 1 | Zero-centered hơn; vẫn có gradient tiêu biến |
| ReLU | $\max(0,x)$ | Đơn giản; có thể có neuron chết |
| Softmax | Các xác suất tổng bằng 1 | Dùng để phân phối điểm giữa nhiều lớp |

## 6. Giải thích chi tiết

Thống kê mô tả trả lời câu hỏi “dữ liệu trông như thế nào?”, không trả lời “vì sao dữ liệu có dạng đó?”. Nếu phân bố lệch hoặc có ngoại lệ, báo cáo trung bình cùng trung vị và IQR sẽ hữu ích hơn chỉ báo cáo một con số. IQR chỉ là quy ước phát hiện điểm cần xem xét; một điểm xa không nhất thiết là lỗi, có thể là trường hợp hiếm nhưng hợp lệ.

> [!TIP] Chọn thước đo
> Với dữ liệu lệch hoặc có vài giá trị cực đoan, hãy xem trung vị và IQR cùng nhau. Với dữ liệu tương đối cân đối, trung bình và độ lệch chuẩn thường dễ diễn giải.

Bayes nhấn mạnh rằng bằng chứng cần đặt trong bối cảnh xác suất ban đầu. Một dấu hiệu hiếm có thể xuất hiện ở nhiều nhóm; vì vậy, $P(B\mid A)$ không thể thay thế trực tiếp cho $P(A\mid B)$. Softmax cũng không phải định lý Bayes: softmax chuẩn hóa điểm số do mô hình tạo, còn Bayes kết hợp xác suất ban đầu với khả năng quan sát bằng chứng.

> [!WARNING] Diễn giải xác suất
> Đầu ra softmax là phân phối điểm số đã chuẩn hóa. Đừng diễn giải nó như xác suất đáng tin tuyệt đối nếu chưa đánh giá hiệu chuẩn và dữ liệu kiểm tra.

Trong mạng sâu, gradient truyền qua đạo hàm của các hàm kích hoạt. Sigmoid và tanh có thể có đạo hàm rất nhỏ ở vùng bão hòa. ReLU giữ độ dốc ở phía dương, nhưng phía âm có độ dốc bằng 0. Learning rate quá lớn có thể khiến bước cập nhật vượt qua vùng tốt; quá nhỏ thì tiến triển chậm. Vì vậy, gradient descent là quy trình lặp có mục tiêu giảm mất mát chứ không phải phép đảm bảo tìm được tối ưu toàn cục.

## 7. Ví dụ minh họa

Giả sử số phút xử lý năm yêu cầu đã sắp xếp là $[2,3,4,5,20]$. Đây là ví dụ tính tay. Trung vị là 4. Theo cách lấy trung vị của hai nửa không gồm trung vị chung, $Q_1=(2+3)/2=2.5$, $Q_3=(5+20)/2=12.5$, nên IQR bằng 10. Ngưỡng trên theo quy ước là $12.5+1.5\times10=27.5$; giá trị 20 chưa bị gắn cờ. Trung bình là 6.8, cao hơn trung vị do giá trị 20 kéo lên. Kết luận: 20 đáng chú ý nhưng quy tắc IQR này không gắn cờ nó.

Tiếp theo, giả sử một bộ phân loại cho điểm hai lớp là $[0,\ln 3]$. Softmax cho trọng số mũ $[1,3]$, nên xác suất là $[1/4,3/4]$. Tổng bằng 1 và lớp thứ hai có xác suất lớn hơn. Đây là tính tay từ điểm số giả định, không phải kết quả thực nghiệm.

Cuối cùng, nếu tham số hiện tại là $w=2$, gradient là 0.5 và learning rate là 0.1, bước gradient descent cho $w_{mới}=2-0.1(0.5)=1.95$. Bước này đi ngược chiều gradient; cần tính mất mát sau cập nhật để biết nó có thực sự hữu ích hay không.

## 8. Thực hành

Dùng list Python để tính trung bình và trung vị cho dữ liệu `[1, 2, 2, 3, 12]`. Với quy ước tứ phân vị đã nêu trong ví dụ, tính IQR và ngưỡng trên. Sau đó viết hàm softmax cho một list điểm số, trừ điểm lớn nhất trước khi lấy hàm mũ để tránh tràn số.

- [ ] Tính trung bình và trung vị.
- [ ] Tính $Q_1$, $Q_3$, IQR và ngưỡng trên.
- [ ] Cài đặt softmax và kiểm tra tổng đầu ra xấp xỉ 1.
- [ ] Viết một câu giải thích vì sao trung vị có thể hữu ích khi có điểm cực đoan.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ mã softmax:

```python
import math

def softmax(scores):
    largest = max(scores)
    exps = [math.exp(score - largest) for score in scores]
    total = sum(exps)
    return [value / total for value in exps]
```

Tính tay: trung bình là 4, trung vị là 2. $Q_1=1.5$, $Q_3=7.5$, IQR bằng 6 và ngưỡng trên là 16.5; giá trị 12 chưa vượt ngưỡng. Trung vị ít bị kéo lên bởi giá trị lớn hơn các điểm còn lại.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trung bình với trung vị** — trung bình dùng tổng chia số lượng; trung vị là điểm giữa sau khi sắp xếp.
- **Nhầm IQR với khoảng biến thiên** — IQR chỉ trải từ $Q_1$ đến $Q_3$, còn khoảng biến thiên dùng cực đại trừ cực tiểu.
- **Nhầm $P(B\mid A)$ với $P(A\mid B)$** — hai xác suất đổi điều kiện, nên không thể hoán đổi tùy ý.
- **Nhầm softmax với sigmoid** — sigmoid xử lý từng đầu vào riêng; softmax chuẩn hóa một nhóm điểm số thành phân phối tổng bằng 1.

## 10. Giải thích bằng lời của bạn

1. Vì sao nên xem trung vị bên cạnh trung bình khi dữ liệu lệch?
2. IQR cho biết phần nào của dữ liệu, và ngưỡng 1.5 IQR có ý nghĩa gì?
3. Hãy giải thích Bayes bằng lời, phân biệt xác suất ban đầu và bằng chứng.
4. So sánh một ưu điểm và một giới hạn của sigmoid, tanh, ReLU.

## 11. Câu hỏi ôn tập

### Câu 1

Đại lượng nào là $Q_3-Q_1$?

A. Độ lệch chuẩn  
B. IQR  
C. Trung vị  
D. Phương sai  

**Đáp án:** B. **Giải thích:** IQR là khoảng tứ phân vị, bằng $Q_3-Q_1$; các lựa chọn khác đo đại lượng khác.

### Câu 2

Khi nào sigmoid thường phù hợp nhất?

A. Ở mọi lớp ẩn vì luôn tránh gradient tiêu biến  
B. Để tạo ma trận chuyển trạng thái  
C. Ở đầu ra phân loại nhị phân cần giá trị giữa 0 và 1  
D. Để chuẩn hóa nhiều điểm thành tổng bằng 1  

**Đáp án:** C. **Giải thích:** Sigmoid trả về giá trị giữa 0 và 1 và thường dùng ở đầu ra nhị phân; nó vẫn có thể bão hòa. D mô tả softmax.

### Câu 3

Một ma trận chuyển trạng thái của chuỗi Markov có đặc điểm nào?

A. Mỗi hàng là một trạng thái hiện tại và tổng xác suất chuyển trong hàng bằng 1  
B. Mọi phần tử phải bằng nhau để bảo đảm tính Markov  
C. Mỗi cột phải chứa đúng một xác suất khác 0  
D. Tổng toàn ma trận luôn bằng 1  

**Đáp án:** A. **Giải thích:** Mỗi hàng là phân phối chuyển tiếp có điều kiện theo trạng thái hiện tại; tổng từng hàng bằng 1.

### Câu 4

Phát biểu nào đúng về softmax? (chọn nhiều)

A. Nó tạo đầu ra không âm có tổng bằng 1  
B. Nó luôn bảo đảm xác suất dự đoán được hiệu chuẩn tốt  
C. Điểm số lớn hơn các điểm khác thường nhận xác suất lớn hơn  
D. Nó chỉ nhận được đầu vào là số nguyên  

**Đáp án:** A, C. **Giải thích:** Softmax chuẩn hóa số mũ của điểm số thành phân phối; nó không tự bảo đảm hiệu chuẩn và nhận điểm số thực.

### Câu 5

Đúng hay sai: ReLU có độ dốc bằng 0 ở phía đầu vào âm, nên neuron có thể ngừng kích hoạt nếu luôn ở vùng đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với đầu vào âm, ReLU bằng 0 và gradient bằng 0; cập nhật có thể không làm neuron hoạt động lại.

### Câu 6

Trong định lý Bayes, $P(A\mid B)$ biểu diễn điều gì?

A. Xác suất B khi A chưa xảy ra  
B. Xác suất A khi đã quan sát B  
C. Tích của mọi xác suất trong phân phối  
D. Xác suất A và B luôn độc lập  

**Đáp án:** B. **Giải thích:** Dấu gạch đứng biểu thị điều kiện; $P(A\mid B)$ là xác suất A khi biết B.

### Câu 7

Giải thích ngắn cách gradient descent cập nhật tham số và nêu một giới hạn của sigmoid.

**Đáp án:** Gradient descent cập nhật tham số theo hướng ngược gradient, với độ dài bước do learning rate điều khiển để giảm hàm mất mát. Sigmoid có thể bão hòa ở hai đầu, làm gradient nhỏ và khiến việc học chậm hoặc yếu.

## 12. Tóm tắt kiến thức

- Trung bình nhạy với cực trị; trung vị và IQR thường bền vững hơn khi dữ liệu lệch.
- Bayes cập nhật xác suất của giả thuyết dựa trên bằng chứng và xác suất ban đầu.
- Softmax biến điểm số thành phân phối có tổng bằng 1; chuỗi Markov mô tả chuyển trạng thái dựa trên trạng thái hiện tại.
- Sigmoid, tanh và ReLU có hành vi gradient khác nhau; gradient descent dùng gradient và learning rate để cập nhật tham số.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo.
- Thống kê mô tả và khoảng tứ phân vị.
- Định lý Bayes và phân phối xác suất.
- Chuỗi Markov và hàm kích hoạt trong mạng nơ-ron.

## 14. Bài học tiếp theo

[NumPy và Pandas cho xử lý dữ liệu](./04-numpy-va-pandas-cho-xu-ly-du-lieu.md) giúp bạn thao tác hiệu quả với mảng và bảng dữ liệu khi chuyển các phép tính vừa học sang tập dữ liệu lớn hơn.
