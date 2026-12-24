---
id: "ml-sml--15"
title: "Hồi quy logistic và đường biên quyết định"
description: "Giải thích cách hồi quy logistic biến đặc trưng thành xác suất phân loại và cách xác định đường biên quyết định."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "phan-loai", "duong-bien-quyet-dinh"]
objectives:
  - "Giải thích vì sao hồi quy tuyến tính không phù hợp để tạo dự đoán phân loại."
  - "Mô tả cách hàm sigmoid chuyển đầu ra thành xác suất."
  - "Vận dụng ngưỡng 0,5 để tạo nhãn dự đoán và diễn giải ý nghĩa của ngưỡng."
  - "So sánh đường biên quyết định tuyến tính và phi tuyến."
prerequisites:
  - "Ôn tập: Hồi quy nhiều biến"
assessment: true
---

# Hồi quy logistic và đường biên quyết định
> [!SUMMARY] Tóm tắt nhanh
> Bài này giới thiệu cách dự đoán xác suất cho bài toán phân loại và cách chuyển xác suất thành nhãn. Bạn sẽ thấy mô hình tạo ra đường biên phân chia các lớp như thế nào, từ đường thẳng đến hình dạng phi tuyến.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong hồi quy tuyến tính, mô hình dự đoán một giá trị số, chẳng hạn diện tích căn nhà. Nhưng nhiều câu hỏi cần một nhãn: thư có phải thư rác không, giao dịch có đáng ngờ không, hay khách hàng có gia hạn không. Đây là bài toán phân loại, trong đó đầu ra thuộc một hoặc nhiều lớp. Hồi quy logistic dùng một mô hình có cấu trúc tuyến tính rồi chuyển kết quả thành xác suất, nhờ đó ta có thể đưa ra quyết định phân lớp. Bài này nối kiến thức về nhiều đặc trưng với các bài tiếp theo về hàm mất mát và cách huấn luyện mô hình.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao hồi quy tuyến tính không phù hợp để tạo dự đoán phân loại.
- [ ] Mô tả cách hàm sigmoid chuyển đầu ra thành xác suất.
- [ ] Vận dụng ngưỡng 0,5 để tạo nhãn dự đoán và diễn giải ý nghĩa của ngưỡng.
- [ ] So sánh đường biên quyết định tuyến tính và phi tuyến.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: Hồi quy nhiều biến](../03-hoi-quy-nhieu-bien/05-on-tap-hoi-quy-nhieu-bien.md). Hai ý hữu ích là mô hình kết hợp đặc trưng bằng trọng số và hệ số chặn, cùng cách viết đầu vào dưới dạng vector. Với một mẫu có $n$ đặc trưng, tổng có trọng số có thể viết là $z = w_1x_1 + \cdots + w_nx_n + b$.

## 4. Thử đoán trước

1. Nếu mô hình hồi quy tuyến tính dự đoán giá trị 1,7 cho một câu hỏi có hai lớp, điều đó có vấn đề gì?
2. Làm thế nào một số bất kỳ có thể được chuyển thành xác suất nằm trong khoảng từ 0 đến 1?
3. Nếu ngưỡng phân loại được tăng lên, dự đoán lớp dương sẽ dễ hơn hay khó hơn?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại và giới hạn của hồi quy tuyến tính

**Classification** (phân loại) là nhiệm vụ gán một đầu vào vào một lớp. Với phân loại nhị phân, ta quy ước nhãn $y=0$ cho lớp âm và $y=1$ cho lớp dương. Ví dụ, $y=1$ có thể biểu thị một email là thư rác.

Hồi quy tuyến tính tạo ra giá trị dự đoán liên tục: $f_{w,b}(x)=w^Tx+b$. Các giá trị này không bị giới hạn trong khoảng 0 đến 1. Nếu diễn giải chúng như xác suất, dự đoán âm hoặc lớn hơn 1 sẽ vô nghĩa. Hơn nữa, một điểm dữ liệu xa có thể kéo đường hồi quy và làm thay đổi đáng kể vị trí ngưỡng phân lớp.

Vì thế, dù có thể đặt ngưỡng lên đầu ra tuyến tính, cách đó thường không tạo mô hình xác suất phù hợp. Hồi quy logistic giải quyết điểm này bằng cách dùng hàm chuyển đầu ra vào khoảng hợp lệ.

### 5.2. Từ tổng có trọng số đến xác suất

**Logistic regression** (hồi quy logistic) trước hết tính một giá trị tuyến tính $z=w^Tx+b$, giống phần bên trong của mô hình hồi quy tuyến tính. Sau đó, mô hình đưa $z$ qua **sigmoid function** (hàm sigmoid):

$$g(z)=\frac{1}{1+e^{-z}}.$$

Dự đoán của mô hình là $f_{w,b}(x)=g(w^Tx+b)$. Hàm sigmoid luôn cho kết quả nằm giữa 0 và 1. Khi $z$ lớn và dương, đầu ra gần 1; khi $z$ lớn và âm, đầu ra gần 0; tại $z=0$, đầu ra bằng 0,5.

```mermaid
flowchart LR
A["Đặc trưng x"] --> B["Tổng có trọng số z"]
B --> C["Hàm sigmoid"]
C --> D["Xác suất dự đoán"]
D --> E["Áp dụng ngưỡng"]
E --> F["Nhãn phân loại"]
```

Con số sigmoid trả về thường được diễn giải là xác suất lớp dương, $P(y=1\mid x)$. Chẳng hạn, đầu ra 0,8 nghĩa là mô hình ước lượng xác suất thuộc lớp dương là 80% trong điều kiện đầu vào đã cho. Đây là mức độ tin tưởng của mô hình theo cách diễn giải xác suất, không phải cam kết rằng một trường hợp riêng lẻ chắc chắn thuộc lớp đó.

### 5.3. Ngưỡng và nhãn dự đoán

**Decision threshold** (ngưỡng quyết định) là mốc dùng để chuyển xác suất thành nhãn. Với ngưỡng mặc định 0,5, quy tắc phổ biến là dự đoán lớp dương nếu $f_{w,b}(x) \geq 0.5$, ngược lại dự đoán lớp âm. Tương ứng:

$$\hat{y}=\begin{cases}1 & \text{nếu } f_{w,b}(x)\geq 0.5,\\0 & \text{nếu } f_{w,b}(x)<0.5.\end{cases}$$

Ngưỡng 0,5 không phải một hằng số bắt buộc cho mọi ứng dụng. Nếu bỏ sót một trường hợp dương rất tốn kém, ta có thể cân nhắc ngưỡng thấp hơn để gắn nhãn dương nhiều hơn. Nếu báo động nhầm gây tốn kém, ngưỡng cao hơn có thể phù hợp. Việc chọn ngưỡng cần xét hậu quả của các loại sai lầm và thường được đánh giá trên dữ liệu phù hợp.

### 5.4. Đường biên quyết định

**Decision boundary** (đường biên quyết định) là ranh giới giữa các vùng mà mô hình dự đoán các lớp khác nhau. Với ngưỡng 0,5, sigmoid bằng 0,5 đúng khi $z=0$. Do đó, đường biên được xác định bởi $w^Tx+b=0$. Điểm ở hai phía của đường biên có dấu của $z$ khác nhau và thường nhận hai nhãn khác nhau.

Nếu chỉ dùng đặc trưng gốc và tổng có trọng số tuyến tính, đường biên là đường thẳng trong không gian hai chiều, mặt phẳng trong không gian ba chiều, hoặc siêu phẳng trong không gian nhiều chiều. Tên gọi “hồi quy” trong hồi quy logistic không có nghĩa đây là hồi quy tuyến tính dùng để dự đoán một đại lượng liên tục; mục tiêu ở đây là phân loại.

### 5.5. Biên tuyến tính và phi tuyến

Một **linear decision boundary** (đường biên quyết định tuyến tính) có thể phân chia các lớp khi hình học dữ liệu phù hợp với ranh giới tuyến tính. Nhưng dữ liệu có thể tạo thành vòng tròn, vùng lồng nhau hoặc đường cong. Khi đó, ta có thể bổ sung các đặc trưng biến đổi như $x_1^2$, $x_2^2$ hoặc tích $x_1x_2$ vào tổng có trọng số. Trong không gian đặc trưng đã biến đổi, mô hình vẫn tuyến tính theo trọng số, nhưng ranh giới khi nhìn trên các trục ban đầu có thể cong.

| Khía cạnh | Đường biên tuyến tính | Đường biên phi tuyến |
|---|---|---|
| Hình dạng trong không gian đặc trưng gốc | Đường thẳng hoặc siêu phẳng | Có thể cong hoặc phức tạp |
| Cách tạo thường gặp | Dùng đặc trưng gốc với tổng tuyến tính | Thêm đặc trưng biến đổi như bình phương hoặc tích |
| Khi phù hợp | Các lớp tách được gần như bằng một ranh giới phẳng | Ranh giới lớp có cấu trúc cong hoặc phức tạp hơn |
| Điều cần cân nhắc | Có thể không khớp mẫu hình cong | Nhiều đặc trưng hơn cần được kiểm soát để tránh quá khớp |

## 6. Giải thích chi tiết

### Vì sao sigmoid hữu ích?

Hồi quy logistic giữ lại phép kết hợp tuyến tính quen thuộc: mỗi đặc trưng đóng góp theo trọng số, cộng thêm hệ số chặn. Điểm khác nằm ở bước sau cùng. Thay vì xem $z$ như một giá trị đầu ra cuối cùng, sigmoid nén nó thành một con số trong khoảng 0 đến 1. Nhờ vậy mô hình có thể cung cấp xác suất để người dùng xem xét trước khi quyết định.

Nếu một đặc trưng làm $z$ tăng, xác suất lớp dương cũng tăng; nếu nó làm $z$ giảm, xác suất giảm. Tuy nhiên, mức thay đổi xác suất không cố định theo một lượng cộng đơn giản, vì sigmoid có dạng cong. Trọng số tác động tuyến tính lên $z$, còn tác động lên xác suất phụ thuộc vị trí hiện tại trên đường cong sigmoid.

> [!TIP] Đọc theo hai bước
> Hãy tính tổng có trọng số $z$ trước, rồi mới diễn giải xác suất sau sigmoid. Cách tách này giúp nhận ra ranh giới $z=0$ và tránh nhầm điểm tuyến tính với xác suất.

### Ngưỡng là lựa chọn quyết định

Mô hình có thể xuất xác suất 0,47 hoặc 0,53; ngưỡng 0,5 biến hai giá trị gần nhau đó thành hai nhãn khác nhau. Vì vậy, nhãn dự đoán phụ thuộc cả vào mô hình lẫn ngưỡng. Nếu đổi ngưỡng, đường biên quyết định cũng đổi: với ngưỡng xác suất khác 0,5, đường biên thỏa $g(z)=t$, tương đương một mức $z$ khác 0 khi $0<t<1$.

> [!WARNING] Cảnh báo
> Xác suất do mô hình xuất ra không tự động bảo đảm được hiệu chỉnh tốt. Một dự đoán 0,8 không có nghĩa mọi nhóm trường hợp được gán 0,8 sẽ luôn có đúng 80% thuộc lớp dương. Cần dữ liệu và đánh giá phù hợp để kiểm tra điều đó.

### Khi nào cần đường biên phi tuyến?

Đường biên tuyến tính đơn giản và dễ diễn giải, nhưng sẽ không thể tách đúng các lớp nếu hình dạng dữ liệu không phù hợp. Đặc trưng biến đổi cho phép biểu diễn ranh giới phong phú hơn. Chẳng hạn, nếu phân lớp phụ thuộc khoảng cách đến tâm, các bình phương tọa độ có thể giúp biểu diễn ranh giới dạng tròn. Đổi lại, không nên thêm thật nhiều đặc trưng một cách tùy tiện: mô hình có thể bám quá sát dữ liệu huấn luyện và kém trên dữ liệu mới. Overfitting và regularization sẽ được học ở các bài sau.

## 7. Ví dụ minh họa

Giả sử một dịch vụ muốn phân loại một lần đăng nhập là bình thường ($y=0$) hay cần kiểm tra ($y=1$). Mô hình dùng hai đặc trưng: $x_1$ là độ lệch vị trí đăng nhập và $x_2$ là tín hiệu bất thường khác. Sau huấn luyện, giả sử để minh họa mô hình có $w_1=1$, $w_2=0.5$, $b=-2$. Đây là các con số giả định để tính tay, không phải kết quả thực nghiệm.

1. Với trường hợp có $x_1=1$ và $x_2=1$, ta tính $z=1(1)+0.5(1)-2=-0.5$.
2. Áp dụng sigmoid: $g(-0.5)=1/(1+e^{0.5})$, xấp xỉ 0,38 tính tay.
3. So sánh với ngưỡng 0,5: 0,38 thấp hơn, nên mô hình dự đoán $\hat y=0$.
4. Đường biên ở ngưỡng 0,5 là $x_1+0.5x_2-2=0$. Trường hợp đã cho nằm phía có tổng $z$ âm.

Lý do phân lớp không phải vì $z=-0.5$ tự nó là xác suất. Nó chỉ là điểm tuyến tính; sigmoid mới chuyển nó thành xác suất ước lượng. Nếu ngưỡng được hạ xuống thấp hơn 0,38, cùng trường hợp này có thể đổi sang lớp dương, cho thấy ngưỡng là một phần của chính sách quyết định.

## 8. Thực hành

Một mô hình phân loại có $z=2x_1-x_2-1$. Với điểm dữ liệu $x_1=1$, $x_2=1$, hãy tự xác định $z$, xác suất sigmoid gần đúng, nhãn theo ngưỡng 0,5 và phương trình đường biên. Sau đó trả lời: nếu dùng các đặc trưng gốc, ranh giới này tuyến tính hay phi tuyến?

- [ ] Tính $z$ bằng cách thay từng giá trị đặc trưng.
- [ ] Dùng $g(z)=1/(1+e^{-z})$ để ước lượng xác suất.
- [ ] So sánh xác suất với 0,5 để chọn nhãn.
- [ ] Cho $z=0$ để viết phương trình đường biên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thay số được $z=2(1)-1-1=0$. Vì $g(0)=0,5$, quy tắc đã nêu gắn trường hợp bằng ngưỡng vào lớp dương, nên $\hat y=1$. Đường biên là $2x_1-x_2-1=0$. Đây là đường thẳng trong mặt phẳng đặc trưng, nên ranh giới tuyến tính.

</details>

## 9. Những lỗi thường gặp

- **Nhầm điểm tuyến tính với xác suất** — $z=w^Tx+b$ có thể nằm ngoài khoảng 0 đến 1; chỉ sau sigmoid mới có giá trị xác suất dự đoán.
- **Nhầm hồi quy logistic với dự đoán số liên tục** — tên gọi có chữ “hồi quy”, nhưng mô hình thường được dùng để phân loại bằng xác suất và ngưỡng.
- **Nhầm ngưỡng 0,5 là quy tắc bắt buộc** — đó là lựa chọn mặc định thường dùng; ngưỡng có thể thay đổi theo chi phí của sai lầm.
- **Nhầm mô hình tuyến tính với đường biên luôn thẳng trên mọi cách biểu diễn** — khi thêm đặc trưng phi tuyến, ranh giới vẫn tuyến tính theo trọng số nhưng có thể cong theo tọa độ ban đầu.

## 10. Giải thích bằng lời của bạn

1. Vì sao đầu ra thô của hồi quy tuyến tính không phải xác suất phù hợp cho phân loại nhị phân?
2. Hãy mô tả bằng lời vai trò của sigmoid trong hồi quy logistic.
3. Với ngưỡng 0,5, điều kiện nào khiến mô hình dự đoán lớp dương?
4. Đặc trưng biến đổi có thể giúp tạo đường biên phi tuyến trên dữ liệu gốc bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao đầu ra thô của hồi quy tuyến tính có thể không phù hợp để diễn giải là xác suất?

A. Vì đầu ra tuyến tính luôn bằng 0 hoặc 1.  
B. Vì đầu ra có thể nhỏ hơn 0 hoặc lớn hơn 1.  
C. Vì mô hình tuyến tính không thể dùng đặc trưng số.  
D. Vì hồi quy tuyến tính không có trọng số.  

**Đáp án:** B. **Giải thích:** Tổng tuyến tính không bị chặn trong khoảng 0 đến 1; các lựa chọn còn lại mô tả sai tính chất của mô hình.

### Câu 2

Vai trò chính của sigmoid trong hồi quy logistic là gì?

A. Loại bỏ mọi đặc trưng có trọng số âm.  
B. Chọn tự động ngưỡng tối ưu cho mọi ứng dụng.  
C. Biến nhãn lớp thành đặc trưng đầu vào.  
D. Chuyển điểm tuyến tính thành giá trị trong khoảng 0 đến 1.  

**Đáp án:** D. **Giải thích:** Sigmoid đưa $z$ vào khoảng giữa 0 và 1 để diễn giải như xác suất dự đoán; nó không tự chọn ngưỡng.

### Câu 3

Với quy tắc ngưỡng 0,5 và quy ước xác suất bằng ngưỡng được xếp vào lớp dương, xác suất 0,5 cho nhãn dự đoán nào?

A. Lớp dương.  
B. Lớp âm.  
C. Không thể phân loại do bằng nhau.  
D. Cả hai lớp cùng lúc.  

**Đáp án:** A. **Giải thích:** Quy tắc dùng $f(x)\geq0,5$ cho lớp dương, nên trường hợp bằng đúng ngưỡng thuộc lớp dương.

### Câu 4

Với $z=w^Tx+b$, đường biên quyết định ở ngưỡng 0,5 thỏa mãn điều kiện nào?

A. $z=1$.  
B. $g(z)=0$.  
C. $z=0$.  
D. $w^Tx=1$ trong mọi mô hình.  

**Đáp án:** C. **Giải thích:** Sigmoid bằng 0,5 tại $z=0$, nên biên là $w^Tx+b=0$; các phương trình khác không phải điều kiện tổng quát.

### Câu 5

Trong các trường hợp sau, trường hợp nào có thể tạo đường biên cong trên mặt phẳng đặc trưng gốc dù mô hình tuyến tính theo trọng số? (chọn nhiều)

A. Thêm đặc trưng $x_1^2$ vào mô hình.  
B. Chỉ đổi tên hệ số chặn thành một ký hiệu khác.  
C. Thêm đặc trưng tích $x_1x_2$.  
D. Đổi nhãn lớp âm từ 0 thành một tên gọi bằng chữ.  

**Đáp án:** A, C. **Giải thích:** Bình phương và tích đặc trưng có thể làm phương trình biên phi tuyến theo tọa độ gốc. Đổi tên ký hiệu hoặc nhãn bằng chữ không tạo hình dạng biên mới.

### Câu 6

Đúng hay sai: Khi hạ ngưỡng xác suất, mô hình thường gắn nhãn dương cho nhiều trường hợp hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với cùng xác suất dự đoán, ngưỡng thấp hơn làm điều kiện vượt ngưỡng dễ thỏa mãn hơn.

### Câu 7

Giả sử một bộ lọc cần bắt được nhiều trường hợp dương hơn và chấp nhận việc kiểm tra nhầm thêm một số trường hợp âm. Hướng điều chỉnh ngưỡng nào có thể phù hợp, và vì sao?

**Đáp án:** Có thể hạ ngưỡng quyết định để nhiều dự đoán xác suất hơn được xếp vào lớp dương. Cần đánh giá hậu quả thực tế và kiểm tra lựa chọn đó trên dữ liệu phù hợp.

## 12. Tóm tắt kiến thức

- Hồi quy logistic dùng tổng có trọng số rồi qua sigmoid để tạo xác suất dự đoán trong khoảng 0 đến 1.
- Xác suất là đầu ra liên tục; ngưỡng quyết định biến nó thành nhãn lớp.
- Với ngưỡng 0,5, đường biên thỏa $w^Tx+b=0$.
- Đặc trưng gốc thường tạo biên tuyến tính; đặc trưng biến đổi có thể tạo biên phi tuyến theo tọa độ ban đầu.
- Chọn ngưỡng cần xét chi phí của dự đoán dương giả và âm giả.

## 13. Tài liệu tham khảo

- Học máy có giám sát: hồi quy và phân loại (Machine Learning Specialization, khóa 1).
- Logistic Regression.
- Sigmoid Function.
- Decision Boundary.

## 14. Bài học tiếp theo

Tiếp tục với [Hàm mất mát logistic và gradient descent](./02-ham-mat-mat-logistic-va-gradient-descent.md) để tìm hiểu cách đo sai số và cập nhật tham số giúp mô hình học từ dữ liệu.
