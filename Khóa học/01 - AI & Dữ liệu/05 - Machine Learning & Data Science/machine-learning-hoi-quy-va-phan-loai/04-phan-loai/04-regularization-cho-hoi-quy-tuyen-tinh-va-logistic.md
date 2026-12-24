---
id: "ml-sml--18"
title: "Regularization cho hồi quy tuyến tính và logistic"
description: "Giải thích cách regularization hạn chế overfitting bằng cách phạt trọng số lớn và vận dụng công thức cập nhật cho hồi quy tuyến tính lẫn logistic."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "phan-loai", "regularization"]
objectives:
  - "Giải thích regularization và vai trò của lambda trong việc hạn chế overfitting."
  - "Viết hàm chi phí có regularization cho hồi quy tuyến tính và logistic."
  - "Mô tả công thức cập nhật trọng số có weight decay và phân biệt trọng số với bias."
  - "Vận dụng regularization để chọn mô hình phù hợp trên dữ liệu chưa thấy."
prerequisites:
  - "Overfitting và cách khắc phục"
assessment: true
---

# Regularization cho hồi quy tuyến tính và logistic
> [!SUMMARY] Tóm tắt nhanh
> Regularization thêm một khoản phạt cho các trọng số lớn để mô hình bớt khớp quá mức với dữ liệu huấn luyện. Bài học trình bày cách dùng cùng một nguyên tắc trong hồi quy tuyến tính và logistic, đồng thời làm rõ vai trò của lambda và việc không phạt bias.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở bài trước, ta đã thấy một mô hình có thể hoạt động tốt trên dữ liệu huấn luyện nhưng kém trên dữ liệu mới vì đã học cả những dao động ngẫu nhiên. Regularization là một cách xử lý: thay vì chỉ yêu cầu dự đoán khớp dữ liệu, ta còn khuyến khích mô hình dùng các trọng số vừa phải. Ý tưởng này áp dụng cho cả hồi quy tuyến tính dự đoán số và hồi quy logistic dự đoán xác suất lớp. Đây là bước tiếp nối tự nhiên từ overfitting sang cách điều chỉnh hàm chi phí.

## 2. Mục tiêu học tập
- [ ] Giải thích regularization và vai trò của lambda trong việc hạn chế overfitting.
- [ ] Viết hàm chi phí có regularization cho hồi quy tuyến tính và logistic.
- [ ] Mô tả công thức cập nhật trọng số có weight decay và phân biệt trọng số với bias.
- [ ] Vận dụng regularization để chọn mô hình phù hợp trên dữ liệu chưa thấy.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Overfitting và cách khắc phục](./03-overfitting-va-cach-khac-phuc.md). Cần nhớ rằng hàm chi phí đo mức sai của mô hình trên tập huấn luyện; gradient descent điều chỉnh tham số theo hướng làm giảm hàm chi phí. Với nhiều đặc trưng, dự đoán tuyến tính có dạng $f_{w,b}(x)=w_1x_1+\cdots+w_nx_n+b$: $w_j$ là trọng số gắn với đặc trưng thứ $j$, còn $b$ là bias, tức độ dịch cơ sở.

## 4. Thử đoán trước
1. Nếu mô hình có trọng số rất lớn, điều đó có thể khiến dự đoán nhạy với thay đổi nhỏ của đầu vào như thế nào?
2. Lambda tăng thì khoản phạt trong hàm chi phí thay đổi ra sao?
3. Vì sao ta thường không đưa bias $b$ vào khoản phạt?

## 5. Kiến thức cốt lõi

### 5.1. Regularization thêm một mục tiêu vào hàm chi phí
**Regularization** (điều chuẩn) là cách sửa hàm chi phí để cân bằng hai điều: dự đoán phù hợp với dữ liệu và giữ độ lớn trọng số ở mức hợp lý. Trong cách điều chuẩn L2 thường dùng ở đây, ta cộng tổng bình phương các trọng số vào hàm chi phí. Mô hình vì thế không chỉ bị “phạt” khi dự đoán sai mà còn bị phạt khi dựa quá nhiều vào các hệ số lớn.

Gọi $m$ là số ví dụ, $n$ là số đặc trưng, và $w_j$ là trọng số đặc trưng thứ $j$. Với hồi quy tuyến tính, hàm chi phí bình phương sai số có regularization là:

$$J_{reg}(w,b)=\frac{1}{2m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})^2+\frac{\lambda}{2m}\sum_{j=1}^{n}w_j^2.$$

Số hạng thứ nhất đo sai số dự đoán; số hạng thứ hai phạt trọng số lớn. Hệ số $\frac{1}{2m}$ giúp quy mô khoản phạt tương thích với cách lấy trung bình sai số trong số hạng đầu. Quan trọng là tổng chỉ chạy từ $j=1$ đến $n$, không bao gồm $b$.

### 5.2. Cùng khoản phạt cho hồi quy logistic
Hồi quy logistic dự đoán xác suất bằng hàm sigmoid $a=\sigma(w\cdot x+b)$. Hàm mất mát logistic cho mỗi ví dụ là $-y\log(a)-(1-y)\log(1-a)$. Khi điều chuẩn, ta cộng cùng khoản phạt L2:

$$J_{reg}(w,b)=\frac{1}{m}\sum_{i=1}^{m}\left[-y^{(i)}\log(a^{(i)})-(1-y^{(i)})\log(1-a^{(i)})\right]+\frac{\lambda}{2m}\sum_{j=1}^{n}w_j^2.$$

Khác biệt giữa hai mô hình nằm ở phần đo lỗi: hồi quy tuyến tính dùng bình phương sai số, logistic dùng mất mát logistic. Phần phạt trọng số có cùng ý tưởng.

| Thành phần | Hồi quy tuyến tính | Hồi quy logistic |
|---|---|---|
| Dự đoán | Giá trị số $f_{w,b}(x)$ | Xác suất $a=\sigma(w\cdot x+b)$ |
| Phần lỗi | Bình phương sai số | Mất mát logistic |
| Phần điều chuẩn | $\frac{\lambda}{2m}\sum_j w_j^2$ | $\frac{\lambda}{2m}\sum_j w_j^2$ |
| Bias $b$ | Không bị phạt | Không bị phạt |

### 5.3. Lambda quyết định mức phạt
**Lambda** ($\lambda$) là siêu tham số điều khiển độ mạnh của regularization. Khi $\lambda=0$, khoản phạt biến mất và ta trở lại hàm chi phí ban đầu. Khi lambda lớn hơn, mô hình phải trả giá cao hơn cho trọng số lớn; quá trình tối ưu có xu hướng kéo các trọng số về gần 0.

Đây là sự cân bằng. Lambda quá nhỏ có thể để mô hình tiếp tục overfit. Lambda quá lớn có thể làm trọng số nhỏ đến mức mô hình không biểu diễn được quan hệ quan trọng, dẫn đến underfitting. Không có một giá trị tối ưu cho mọi bài toán; cần chọn dựa trên hiệu quả ở dữ liệu kiểm định, không chỉ nhìn lỗi huấn luyện.

### 5.4. Cập nhật gradient có co trọng số
Với hồi quy tuyến tính, gradient của khoản phạt theo $w_j$ là $\frac{\lambda}{m}w_j$. Do đó cập nhật gradient descent cho từng trọng số trở thành:

$$w_j := w_j-\alpha\left[\frac{1}{m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})x_j^{(i)}+\frac{\lambda}{m}w_j\right].$$

Có thể tách thành:

$$w_j := \left(1-\alpha\frac{\lambda}{m}\right)w_j-\alpha\frac{1}{m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})x_j^{(i)}.$$

Hệ số $1-\alpha\frac{\lambda}{m}$ làm trọng số co nhẹ về 0 trong mỗi bước. Cơ chế này thường gọi là **weight decay** (co trọng số). Với logistic, công thức có cấu trúc tương tự: thay phần gradient lỗi tuyến tính bằng $\frac{1}{m}\sum_i(a^{(i)}-y^{(i)})x_j^{(i)}$, rồi cộng $\frac{\lambda}{m}w_j$. Cập nhật bias vẫn chỉ dùng gradient lỗi, không có số hạng điều chuẩn.

### 5.5. Sơ đồ quyết định trực giác
```mermaid
flowchart TD
A["Chọn hàm lỗi phù hợp"] --> B["Cộng lambda trên 2m nhân tổng bình phương w"]
B --> C["Gradient cập nhật w gồm lỗi và khoản phạt"]
C --> D["Trọng số co về gần 0"]
D --> E["So sánh hiệu quả trên dữ liệu kiểm định"]
E --> F["Điều chỉnh lambda nếu cần"]
```

## 6. Giải thích chi tiết
Một trọng số lớn nghĩa là dự đoán thay đổi mạnh khi đặc trưng tương ứng thay đổi. Điều này đôi lúc hợp lý, nhưng nếu mô hình có quá nhiều đặc trưng hoặc đặc trưng đa thức bậc cao, trọng số lớn có thể giúp nó chạy theo những dao động riêng của dữ liệu huấn luyện. Khoản phạt L2 làm các lời giải cực đoan kém hấp dẫn hơn. Nó không cấm mô hình dùng một đặc trưng; nó chỉ khiến mô hình phải cân nhắc xem mức tăng độ khớp có đáng với khoản phạt không.

> [!TIP] Chọn lambda
> Thử một số giá trị lambda trên tập huấn luyện và so sánh trên tập kiểm định. Chọn mức cân bằng tốt giữa lỗi dự đoán và độ phức tạp; giữ tập kiểm tra cuối cùng để đánh giá sau cùng.

Không nên hiểu rằng lambda càng lớn thì mô hình luôn càng tốt. Nếu lambda quá lớn, tất cả trọng số bị ép quá gần 0, dự đoán tuyến tính có thể gần như chỉ còn bias. Logistic khi đó khó phân biệt các lớp. Nếu lambda quá nhỏ, khoản phạt gần như không ảnh hưởng và vấn đề overfitting vẫn còn.

> [!WARNING] Chuẩn hóa đặc trưng
> Nếu các đặc trưng có thang đo rất khác nhau, cùng một trọng số không có ý nghĩa so sánh trực tiếp. Hãy cân nhắc chuẩn hóa đặc trưng trước khi dùng điều chuẩn, và áp dụng cùng phép biến đổi đã học từ tập huấn luyện cho dữ liệu kiểm định hoặc dữ liệu mới.

Bias không bị phạt vì nó dịch toàn bộ đầu ra, không đại diện cho mức phụ thuộc vào một đặc trưng cụ thể. Phạt bias có thể ép mô hình phải dự đoán gần 0 khi mọi đặc trưng bằng 0, dù điều đó không phù hợp với dữ liệu. Trong công thức cập nhật, vì vậy chỉ các $w_j$ nhận thêm số hạng $\frac{\lambda}{m}w_j$.

Regularization không thay thế việc chọn mô hình hay kiểm tra dữ liệu. Nếu nhãn sai, đặc trưng thiếu, hoặc giả định mô hình không phù hợp, chỉ tăng lambda không giải quyết được nguyên nhân. Nó là một công cụ điều chỉnh độ phức tạp trong hàm mục tiêu.

## 7. Ví dụ minh họa
Giả sử một nhóm dự đoán giá thuê nhà từ diện tích và số phòng, đồng thời thêm nhiều đặc trưng bậc cao của diện tích. Mô hình huấn luyện có thể gán hệ số rất lớn cho một đặc trưng bậc cao để khớp vài căn nhà đặc biệt. Ta thêm regularization với lambda dương.

1. Giữ nguyên phần bình phương sai số làm thước đo độ khớp trên dữ liệu huấn luyện.
2. Cộng $\frac{\lambda}{2m}\sum_jw_j^2$. Hệ số lớn bị phạt nhiều hơn vì được bình phương.
3. Khi gradient descent cập nhật từng hệ số, ngoài gradient từ sai số còn có $\frac{\lambda}{m}w_j$. Nếu hệ số đang dương, số hạng này khiến bước cập nhật giảm nó; nếu âm, bước cập nhật đẩy nó về 0.
4. Không thêm số hạng phạt vào cập nhật $b$. Bias tiếp tục được điều chỉnh để đặt mức nền dự đoán.
5. Thử các lambda khác nhau và so sánh lỗi trên tập kiểm định. Chọn mức giảm sự nhạy quá mức mà vẫn giữ khả năng dự đoán.

Lý do cách này có thể tổng quát hóa tốt hơn là mô hình được khuyến khích không dựa quá mạnh vào một vài hệ số. Đây không phải bảo đảm: kết quả vẫn phụ thuộc dữ liệu và cách chia tập.

## 8. Thực hành
Một mô hình logistic có ba đặc trưng, $m$ ví dụ huấn luyện, trọng số $w_1,w_2,w_3$ và bias $b$. Tự viết hàm mất mát có regularization và mô tả cập nhật của $w_2$ và $b$.

- [ ] Viết phần mất mát logistic trung bình.
- [ ] Thêm khoản phạt L2 với lambda.
- [ ] Nêu số hạng điều chuẩn trong gradient của $w_2$.
- [ ] Nêu rõ cập nhật bias có khoản phạt hay không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hàm mục tiêu là mất mát logistic trung bình cộng $\frac{\lambda}{2m}(w_1^2+w_2^2+w_3^2)$. Gradient của $w_2$ nhận thêm $\frac{\lambda}{m}w_2$, nên cập nhật là $w_2:=w_2-\alpha(\text{gradient lỗi theo }w_2+\frac{\lambda}{m}w_2)$. Bias chỉ cập nhật bằng gradient lỗi theo $b$; không có số hạng phạt.

</details>

## 9. Những lỗi thường gặp
- **Nhầm lambda với learning rate** — learning rate $\alpha$ quyết định kích thước bước cập nhật; lambda quyết định mức phạt trọng số trong hàm chi phí.
- **Nhầm phạt trọng số với phạt bias** — công thức L2 ở đây cộng bình phương các $w_j$, không cộng $b^2$.
- **Nhầm regularization làm giảm lỗi huấn luyện** — khoản phạt có thể làm tổng hàm mục tiêu tăng, nhưng mục tiêu là cải thiện khả năng dự đoán dữ liệu mới.
- **Nhầm lambda lớn luôn tốt hơn** — phạt quá mạnh gây underfitting; cần cân bằng qua tập kiểm định.

## 10. Giải thích bằng lời của bạn
1. Regularization thay đổi hàm chi phí như thế nào?
2. Lambda nhỏ và lambda lớn khác nhau ở tác động nào lên trọng số?
3. Weight decay xuất hiện ra sao trong công thức cập nhật?
4. Vì sao bias thường không nằm trong tổng bình phương bị phạt?

## 11. Câu hỏi ôn tập
### Câu 1
Trong regularization L2, khoản phạt được thêm vào hàm chi phí có dạng nào?

A. $\frac{\lambda}{2m}\sum_{j=1}^{n}w_j^2$  
B. $\frac{1}{m}\sum_{i=1}^{m}y^{(i)}$  
C. $\alpha\sum_{j=1}^{n}x_j$  
D. $\frac{\lambda}{m}\sum_{i=1}^{m}b^2$  

**Đáp án:** A. **Giải thích:** Điều chuẩn L2 phạt tổng bình phương trọng số; B không phụ thuộc trọng số, C dùng nhầm learning rate và đặc trưng, D phạt bias theo tổng ví dụ.

### Câu 2
Lambda trong hàm chi phí regularization điều khiển điều gì?

A. Số lượng ví dụ được dùng trong mỗi epoch  
B. Mức độ phạt các trọng số lớn  
C. Ngưỡng biến xác suất thành nhãn  
D. Số đặc trưng đầu vào của mô hình  

**Đáp án:** B. **Giải thích:** Lambda là cường độ khoản phạt; các lựa chọn khác mô tả những thành phần không do lambda quyết định.

### Câu 3
Khi lambda bằng 0, điều gì xảy ra với hàm chi phí regularization?

A. Bias bị xóa khỏi mô hình  
B. Mọi trọng số được đặt bằng 0  
C. Khoản phạt biến mất và còn hàm chi phí ban đầu  
D. Gradient descent tự dừng ngay lập tức  

**Đáp án:** C. **Giải thích:** Nhân với lambda bằng 0 làm số hạng điều chuẩn bằng 0; nó không tự xóa tham số hay dừng tối ưu.

### Câu 4
Trong một bước gradient descent có regularization, điều gì mô tả đúng cập nhật trọng số $w_j$?

A. Chỉ dùng gradient lỗi và bỏ lambda khỏi cập nhật  
B. Cộng khoản phạt vào bias nhưng không đổi trọng số  
C. Nhân trọng số với lambda rồi bỏ gradient lỗi  
D. Dùng gradient lỗi cộng $\frac{\lambda}{m}w_j$, tạo hiệu ứng co trọng số  

**Đáp án:** D. **Giải thích:** Gradient của khoản phạt là $\frac{\lambda}{m}w_j$; cập nhật vừa giảm lỗi vừa kéo trọng số về 0.

### Câu 5
Chọn tất cả phát biểu đúng về regularization L2 (chọn nhiều).

A. Có thể dùng với hồi quy tuyến tính và hồi quy logistic  
B. Thường không đưa bias $b$ vào tổng bình phương bị phạt  
C. Lambda càng lớn thì khả năng tổng quát hóa luôn tăng  
D. Lambda bằng 0 làm khoản phạt biến mất  

**Đáp án:** A, B, D. **Giải thích:** C sai vì lambda quá lớn có thể gây underfitting; A, B và D phù hợp với công thức và cách dùng đã nêu.

### Câu 6
Đúng hay sai: Trong công thức regularization L2 đang xét, bias $b$ được cộng bình phương vào khoản phạt cùng các trọng số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khoản phạt chỉ chạy qua các trọng số $w_j$; bias không bị phạt.

### Câu 7
Vì sao không nên chọn lambda chỉ dựa trên lỗi huấn luyện, và điều gì có thể xảy ra nếu lambda quá lớn?

**Đáp án:** Lỗi huấn luyện không cho biết đầy đủ khả năng dự đoán dữ liệu chưa thấy, nên cần so sánh trên tập kiểm định. Lambda quá lớn có thể ép trọng số gần 0 và làm mô hình underfit.

## 12. Tóm tắt kiến thức
- Regularization cộng khoản phạt L2 $\frac{\lambda}{2m}\sum_jw_j^2$ vào hàm chi phí.
- Hồi quy tuyến tính và logistic dùng cùng khoản phạt nhưng có phần đo lỗi khác nhau.
- Lambda bằng 0 bỏ khoản phạt; lambda lớn co trọng số mạnh hơn và có thể gây underfitting.
- Gradient cập nhật trọng số có thêm $\frac{\lambda}{m}w_j$, tạo weight decay.
- Bias $b$ không bị phạt trong công thức đang học.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Supervised Machine Learning: Regression and Classification (DeepLearning.AI, Stanford Online).
- Regularization and the Bias-Variance Tradeoff.
- Ridge Regression.
- Logistic Regression and Cross-Entropy Loss.

## 14. Bài học tiếp theo
Học tiếp [Ôn tập: Phân loại với hồi quy logistic](./05-on-tap-phan-loai-voi-hoi-quy-logistic.md) để hệ thống lại các ý về phân loại logistic, mất mát, overfitting và regularization.
