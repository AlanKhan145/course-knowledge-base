---
id: "ibm-keras--06"
title: "Hàm kích hoạt"
description: "Giải thích vai trò của hàm kích hoạt và lựa chọn sigmoid, tanh, ReLU, softmax phù hợp với từng lớp."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "activation-functions", "neural-networks"]
objectives:
  - "Giải thích vai trò của hàm kích hoạt trong việc tạo phi tuyến cho mạng nơ-ron."
  - "So sánh đầu ra và hạn chế của sigmoid, tanh, ReLU và softmax."
  - "Vận dụng nguyên tắc chọn hàm kích hoạt cho lớp ẩn và lớp đầu ra."
prerequisites:
  - "Backpropagation và tiêu biến gradient"
assessment: true
---

# Hàm kích hoạt
> [!SUMMARY] Tóm tắt nhanh
> Hàm kích hoạt biến tổng đầu vào của nơ-ron thành đầu ra và giúp mạng học được quan hệ phi tuyến. Chọn hàm phù hợp cũng ảnh hưởng đến khả năng lan truyền gradient và cách diễn giải đầu ra.

## 1. Tổng quan
Một nơ-ron nhận các đầu vào, tính tổng có trọng số rồi tạo ra một giá trị đầu ra. Nếu mọi lớp chỉ dùng phép biến đổi tuyến tính, ghép nhiều lớp lại vẫn chỉ tương đương một phép biến đổi tuyến tính. Hàm kích hoạt đưa tính phi tuyến vào mạng để mô hình biểu diễn được những quan hệ phức tạp hơn. Bài này tiếp nối Backpropagation và tiêu biến gradient, tập trung vào bốn lựa chọn thường gặp: sigmoid, tanh, ReLU và softmax.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của hàm kích hoạt trong việc tạo phi tuyến cho mạng nơ-ron.
- [ ] So sánh đầu ra và hạn chế của sigmoid, tanh, ReLU và softmax.
- [ ] Vận dụng nguyên tắc chọn hàm kích hoạt cho lớp ẩn và lớp đầu ra.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Backpropagation và tiêu biến gradient](./02-backpropagation-va-tieu-bien-gradient.md). Hai ý cần nhớ: lan truyền ngược dùng đạo hàm để cập nhật trọng số; gradient quá nhỏ qua nhiều lớp có thể khiến các lớp đầu học rất chậm. Hàm kích hoạt tham gia vào phép tính đầu ra của nơ-ron và đạo hàm của nó xuất hiện trong quá trình này.

## 4. Thử đoán trước
1. Nếu bỏ hàm kích hoạt phi tuyến khỏi mọi lớp ẩn, nhiều lớp có còn giúp mạng học quan hệ phi tuyến không?
2. Vì sao đầu ra của sigmoid có thể bất tiện khi cần phân biệt các lớp?
3. Khi các lớp đầu ra đại diện cho những lớp loại trừ lẫn nhau, hàm nào thường biến điểm số thành phân phối xác suất?

## 5. Kiến thức cốt lõi

### 5.1. Hàm kích hoạt làm gì?
Trước khi kích hoạt, nơ-ron tính một giá trị $z$, thường là tổng có trọng số của đầu vào cộng độ lệch. Hàm kích hoạt $g$ biến giá trị đó thành $a=g(z)$. Hàm này quyết định tín hiệu nào được truyền tiếp và theo hình dạng nào.

Tính phi tuyến là điểm then chốt. Nếu mỗi lớp chỉ áp dụng phép tuyến tính, tích hợp nhiều phép tuyến tính vẫn tạo ra một phép tuyến tính. Những ranh giới cong hoặc quan hệ phức tạp sẽ khó mô tả. Hàm kích hoạt phi tuyến giúp mạng xây dựng các biểu diễn phong phú hơn.

```mermaid
flowchart LR
A["Đầu vào"] --> B["Tổng có trọng số z"]
B --> C["Hàm kích hoạt g"]
C --> D["Đầu ra a"]
D --> E["Lớp tiếp theo"]
```

### 5.2. Sigmoid
**Sigmoid** (hàm logistic) được định nghĩa bởi $a=\frac{1}{1+e^{-z}}$. Đầu ra nằm trong khoảng từ 0 đến 1. Khi $z$ âm rất lớn, đầu ra gần 0; khi $z$ dương rất lớn, đầu ra gần 1. Vì thế, sigmoid hữu ích khi cần một đầu ra đơn lẻ có thể diễn giải như điểm xác suất cho một nhãn nhị phân.

Sigmoid luôn cho giá trị dương, nên đầu ra không đối xứng quanh 0. Ở vùng rất âm hoặc rất dương, đường cong gần như phẳng; đạo hàm nhỏ làm gradient dễ suy giảm khi truyền qua nhiều lớp. Vì vậy, sigmoid thường không phải lựa chọn ưu tiên cho các lớp ẩn của mạng sâu.

### 5.3. Tanh
**Tanh** (hyperbolic tangent, hàm tang hyperbol) có công thức $a=\frac{e^z-e^{-z}}{e^z+e^{-z}}$. Đầu ra nằm trong khoảng từ -1 đến 1 và đối xứng quanh gốc: đầu vào bằng 0 cho đầu ra bằng 0. Việc có cả giá trị âm và dương có thể thuận tiện hơn sigmoid trong một số biểu diễn.

Tuy vậy, tanh cũng bão hòa ở hai đầu. Khi đầu vào có độ lớn lớn, đạo hàm tiến gần 0, nên vấn đề tiêu biến gradient vẫn có thể xảy ra. Tanh có thể phù hợp trong một số cấu hình, nhưng không tự loại bỏ khó khăn của mạng sâu.

### 5.4. ReLU
**ReLU** (Rectified Linear Unit, đơn vị tuyến tính chỉnh lưu) được viết $a=\max(0,z)$. Với đầu vào âm, đầu ra bằng 0; với đầu vào dương, đầu ra bằng chính đầu vào. ReLU tạo ra vùng đầu ra thưa: không phải mọi nơ-ron đều phát tín hiệu ở mọi đầu vào. Cách tính đơn giản và gradient ở vùng dương không bị co nhỏ như sigmoid hay tanh, nên ReLU thường được ưu tiên ở lớp ẩn.

Ở vùng âm, gradient của ReLU bằng 0. Nếu một nơ-ron liên tục nhận đầu vào âm, nó có thể ít cập nhật; đây là giới hạn cần biết khi theo dõi quá trình học. ReLU giảm một nguyên nhân thường gặp của tiêu biến gradient, nhưng không bảo đảm gradient luôn tốt trong mọi mạng.

### 5.5. Softmax
**Softmax** (hàm chuẩn hóa mũ) thường dùng ở lớp đầu ra cho bài toán phân loại nhiều lớp loại trừ lẫn nhau. Với các điểm số $z_i$, hàm tính $\operatorname{softmax}(z_i)=\frac{e^{z_i}}{\sum_j e^{z_j}}$. Các đầu ra đều dương và tổng bằng 1, nên có thể diễn giải như phân phối xác suất dự đoán giữa các lớp.

Theo ví dụ trong tài liệu khóa học, đầu ra $[1.6, 0.55, 0.98]$ sau softmax thành xấp xỉ $[0.51, 0.18, 0.31]$. Các giá trị này cộng thành 1. Chúng biểu thị mức tin cậy tương đối của mô hình với ba lớp, không phải xác suất chắc chắn rằng dự đoán đúng.

### 5.6. So sánh nhanh

| Hàm | Miền đầu ra | Đặc điểm | Cách dùng thường gặp |
|---|---|---|---|
| Sigmoid | 0 đến 1 | Luôn dương; có thể bão hòa và làm gradient nhỏ | Đầu ra nhị phân đơn lẻ |
| Tanh | -1 đến 1 | Đối xứng quanh 0; vẫn có thể bão hòa | Một số lớp ẩn hoặc cấu hình cần đầu ra âm, dương |
| ReLU | 0 đến vô hạn | Đầu ra bằng 0 ở vùng âm; gradient vùng dương thuận lợi | Lớp ẩn |
| Softmax | Các giá trị từ 0 đến 1, tổng bằng 1 | Chuẩn hóa điểm số giữa các lớp | Đầu ra phân loại nhiều lớp loại trừ nhau |

## 6. Giải thích chi tiết
Khi lan truyền ngược, gradient đi qua các hàm kích hoạt. Nếu nhiều lớp liên tiếp nằm ở vùng bão hòa của sigmoid hoặc tanh, mỗi đạo hàm nhỏ có thể khiến gradient giảm mạnh qua chuỗi phép nhân. Đây là lý do lời khuyên thực hành thường tránh dùng sigmoid và tanh ở các lớp ẩn của mạng sâu, đồng thời ưu tiên ReLU. Đây là nguyên tắc phổ biến, không phải luật tuyệt đối cho mọi kiến trúc.

> [!TIP] Chọn theo vai trò
> Hãy xác định lớp đang làm nhiệm vụ gì. Lớp ẩn thường bắt đầu với ReLU; lớp đầu ra nhị phân có thể dùng sigmoid; đầu ra phân loại nhiều lớp loại trừ nhau thường dùng softmax.

Không nên coi đầu ra của mọi mô hình là xác suất. ReLU có thể lớn hơn 1, tanh có thể âm, còn sigmoid chỉ giới hạn từng đầu ra trong khoảng 0–1. Softmax tạo phân phối tổng bằng 1, phù hợp khi mô hình phải chọn tương đối giữa các lớp loại trừ nhau. Với các nhãn có thể cùng đúng, giả định cạnh tranh của softmax có thể không phù hợp.

> [!WARNING] Đừng đồng nhất
> ReLU giúp gradient ở vùng dương không bị co nhỏ bởi hàm kích hoạt, nhưng vùng âm có gradient bằng 0. Sigmoid và tanh có thể bão hòa, nhưng điều đó không có nghĩa chúng vô dụng ở mọi vị trí.

Một cách trực giác để hiểu phi tuyến: nếu một mô hình chỉ cộng, nhân với trọng số và cộng độ lệch qua nhiều lớp, nó vẫn bị giới hạn như một phép biến đổi tuyến tính duy nhất. Một hàm như ReLU tạo các vùng hoạt động khác nhau, cho phép mô hình ghép nhiều hành vi đơn giản thành quan hệ phức tạp.

## 7. Ví dụ minh họa
Giả sử một mô hình nhận ảnh và cần dự đoán ảnh thuộc một trong ba loại: mèo, chó hoặc chim. Các lớp ẩn tạo đặc trưng; lớp cuối tạo điểm số cho ba loại.

1. Ở một nơ-ron lớp ẩn, giả sử tổng trước kích hoạt là $z=-2$. Với ReLU, đầu ra là $\max(0,-2)=0$. Nơ-ron này không truyền tín hiệu dương trong lượt tính đó.
2. Với một nơ-ron khác có $z=2$, ReLU cho đầu ra $2$. Ở vùng này, tín hiệu được giữ lại và đạo hàm của ReLU không bị co nhỏ như ở vùng bão hòa của sigmoid hay tanh.
3. Lớp cuối tạo ba điểm số, chẳng hạn $[1.6,0.55,0.98]$. Áp dụng softmax cho kết quả xấp xỉ $[0.51,0.18,0.31]$ theo ví dụ trong tài liệu khóa học.
4. Các giá trị sau softmax cộng thành 1. Mô hình nghiêng nhiều nhất về lớp ứng với giá trị 0.51, nhưng đây vẫn là dự đoán của mô hình, không phải bảo đảm.

Lý do lựa chọn: ReLU là điểm bắt đầu hợp lý cho lớp ẩn; softmax phù hợp ở đầu ra vì ba lớp được giả định loại trừ lẫn nhau.

## 8. Thực hành
Một nơ-ron lớp ẩn nhận $z=-0.7$. Lớp đầu ra của một bài toán chọn duy nhất một trong bốn loại cần biểu diễn mức tin cậy tương đối. Hãy làm trước khi xem lời giải:

- [ ] Tính đầu ra của ReLU ở lớp ẩn.
- [ ] Chọn hàm kích hoạt phù hợp cho lớp đầu ra.
- [ ] Nêu một hạn chế của sigmoid hoặc tanh nếu dùng lặp lại trong mạng sâu.
- [ ] Giải thích vì sao đầu ra softmax có thể được đọc như phân phối xác suất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

ReLU cho $\max(0,-0.7)=0$. Với đầu ra chọn duy nhất một trong bốn loại, dùng softmax để chuẩn hóa các điểm số thành các giá trị có tổng bằng 1. Sigmoid và tanh có thể bão hòa ở vùng đầu vào lớn về độ lớn, làm đạo hàm nhỏ và góp phần gây tiêu biến gradient. Softmax tạo các giá trị dương có tổng bằng 1, nên chúng biểu diễn phân phối dự đoán giữa bốn lớp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hàm kích hoạt với trọng số** — trọng số tham gia tính $z$; hàm kích hoạt biến $z$ thành đầu ra.
- **Nhầm đầu ra trong khoảng 0–1 với phân phối xác suất nhiều lớp** — sigmoid giới hạn từng đầu ra, còn softmax chuẩn hóa các đầu ra để tổng bằng 1.
- **Nhầm ReLU loại bỏ hoàn toàn tiêu biến gradient** — ReLU giảm vấn đề ở vùng dương nhưng có gradient bằng 0 ở vùng âm.
- **Nhầm tanh không thể tiêu biến gradient vì đối xứng quanh 0** — tính đối xứng là ưu điểm, nhưng tanh vẫn bão hòa ở hai đầu.

## 10. Giải thích bằng lời của bạn
1. Vì sao mạng cần hàm kích hoạt phi tuyến?
2. Sigmoid và tanh khác nhau thế nào về miền đầu ra và tính đối xứng?
3. Vì sao ReLU thường được dùng ở lớp ẩn, và hạn chế của nó là gì?
4. Khi nào softmax giúp diễn giải đầu ra của mô hình?

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò cốt lõi của hàm kích hoạt trong mạng nơ-ron là gì?

A. Tạo phi tuyến để mạng biểu diễn quan hệ phức tạp  
B. Thay thế toàn bộ trọng số bằng các giá trị cố định  
C. Bảo đảm mọi dự đoán của mô hình đều chính xác  
D. Loại bỏ nhu cầu dùng dữ liệu huấn luyện  

**Đáp án:** A. **Giải thích:** Hàm kích hoạt đưa phi tuyến vào phép tính. Nó không thay trọng số, bảo đảm độ chính xác hay thay dữ liệu.

### Câu 2
Đầu ra của tanh nằm trong khoảng nào?

A. Từ 0 đến vô hạn  
B. Từ -1 đến 1  
C. Từ 0 đến 1  
D. Tổng của các đầu ra luôn bằng 1  

**Đáp án:** B. **Giải thích:** Tanh có đầu ra từ -1 đến 1 và đối xứng quanh gốc.

### Câu 3
Đâu là lý do ReLU thường được ưu tiên ở lớp ẩn?

A. Nó luôn biến đầu ra thành phân phối xác suất  
B. Nó đối xứng quanh gốc và không có vùng đầu ra bằng 0  
C. Nó đơn giản, tạo đầu ra thưa và có gradient thuận lợi ở vùng dương  
D. Nó bảo đảm không xảy ra bất kỳ vấn đề gradient nào  

**Đáp án:** C. **Giải thích:** ReLU đơn giản, cho đầu ra bằng 0 ở vùng âm và giữ gradient vùng dương. Nó không chuẩn hóa xác suất và không bảo đảm loại bỏ mọi vấn đề gradient.

### Câu 4
Với điểm số $[1.6,0.55,0.98]$, ví dụ softmax được nêu trong tài liệu khóa học cho kết quả nào gần đúng?

A. $[1.6,0.55,0.98]$  
B. $[0.31,0.51,0.18]$  
C. $[0.18,0.31,0.51]$  
D. $[0.51,0.18,0.31]$  

**Đáp án:** D. **Giải thích:** Kết quả gần đúng được nêu là $[0.51,0.18,0.31]$; các giá trị cộng thành 1.

### Câu 5
(chọn nhiều) Những nhận định nào đúng về sigmoid và tanh?

A. Sigmoid có đầu ra từ -1 đến 1 và đối xứng quanh gốc  
B. Tanh luôn cho đầu ra dương nên không thể biểu diễn số âm  
C. Sigmoid có đầu ra từ 0 đến 1 và luôn dương  
D. Cả sigmoid và tanh đều có thể bão hòa và làm gradient nhỏ  

**Đáp án:** C, D. **Giải thích:** Sigmoid nằm trong khoảng 0 đến 1, còn tanh nằm trong khoảng -1 đến 1. Cả hai đều có thể bão hòa ở vùng đầu vào lớn về độ lớn.

### Câu 6
Đúng hay sai: Softmax thường phù hợp ở đầu ra khi mô hình phân loại nhiều lớp loại trừ lẫn nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Softmax chuẩn hóa điểm số thành các giá trị dương có tổng bằng 1, phù hợp để biểu diễn phân phối dự đoán giữa các lớp loại trừ lẫn nhau.

### Câu 7
Vì sao không nên mặc định dùng sigmoid hoặc tanh ở mọi lớp ẩn của một mạng sâu?

**Đáp án:** Sigmoid và tanh có thể bão hòa, khiến đạo hàm nhỏ và gradient suy giảm khi truyền qua nhiều lớp. Vì vậy, ReLU thường là lựa chọn khởi đầu phổ biến hơn cho lớp ẩn, dù vẫn có hạn chế ở vùng đầu vào âm.

## 12. Tóm tắt kiến thức
- Hàm kích hoạt biến tổng đầu vào của nơ-ron thành đầu ra và tạo phi tuyến cho mạng.
- Sigmoid cho đầu ra 0–1; tanh cho đầu ra -1–1, đối xứng quanh gốc; cả hai có thể bão hòa.
- ReLU bằng 0 ở vùng âm và bằng đầu vào ở vùng dương; thường được dùng ở lớp ẩn.
- Softmax chuẩn hóa các điểm số thành phân phối có tổng bằng 1, thường dùng cho phân loại nhiều lớp loại trừ nhau.
- Việc chọn hàm kích hoạt phụ thuộc vai trò lớp và cần cân nhắc gradient cũng như cách diễn giải đầu ra.

## 13. Tài liệu tham khảo
- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Sigmoid function
- Hyperbolic tangent
- Rectified Linear Unit
- Softmax function

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Nền tảng học sâu](./04-on-tap-nen-tang-hoc-sau.md) để kết nối gradient descent, lan truyền ngược và hàm kích hoạt thành một bức tranh thống nhất.
