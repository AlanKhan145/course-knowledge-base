---
id: "ibm-keras--05"
title: "Backpropagation và tiêu biến gradient"
description: "Giải thích cách backpropagation tính gradient qua từng lớp để cập nhật tham số và nhận biết nguyên nhân, hậu quả của tiêu biến gradient."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "backpropagation", "vanishing-gradient"]
objectives:
  - "Giải thích cách backpropagation dùng đạo hàm chuỗi để tính gradient cho trọng số và bias."
  - "Mô tả quy trình huấn luyện lặp từ lan truyền tiến đến cập nhật tham số và tiêu chí dừng."
  - "Phân tích vì sao sigmoid có thể làm gradient tiêu biến ở mạng nhiều lớp."
  - "So sánh sigmoid, ReLU và Leaky ReLU trong vai trò hạn chế tiêu biến gradient ở lớp ẩn."
prerequisites:
  - "Gradient descent"
assessment: true
---

# Backpropagation và tiêu biến gradient

> [!SUMMARY] Tóm tắt nhanh
> Backpropagation tính xem từng trọng số và bias góp phần thế nào vào lỗi dự đoán, rồi dùng gradient descent để điều chỉnh chúng. Hiểu cơ chế này cũng giúp nhận ra vì sao gradient có thể rất nhỏ ở các lớp đầu của mạng sâu.

## 1. Tổng quan

Ở [Gradient descent](./01-gradient-descent.md), ta đã thấy mô hình cập nhật tham số theo hướng làm giảm hàm mất mát. Câu hỏi tiếp theo là: trong mạng có nhiều lớp, làm thế nào biết mỗi trọng số góp phần vào sai số cuối cùng bao nhiêu? Backpropagation trả lời bằng cách truyền thông tin lỗi từ đầu ra ngược về các lớp trước, sử dụng đạo hàm chuỗi. Khi mạng sâu, các đạo hàm nhỏ có thể bị nhân liên tiếp và làm việc học ở lớp đầu chậm đi; hiện tượng đó gọi là tiêu biến gradient.

## 2. Mục tiêu học tập

- [ ] Giải thích cách backpropagation dùng đạo hàm chuỗi để tính gradient cho trọng số và bias.
- [ ] Mô tả quy trình huấn luyện lặp từ lan truyền tiến đến cập nhật tham số và tiêu chí dừng.
- [ ] Phân tích vì sao sigmoid có thể làm gradient tiêu biến ở mạng nhiều lớp.
- [ ] So sánh sigmoid, ReLU và Leaky ReLU trong vai trò hạn chế tiêu biến gradient ở lớp ẩn.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Gradient descent](./01-gradient-descent.md). Cần nhớ rằng gradient là đạo hàm của hàm mất mát theo tham số; cập nhật gradient descent có dạng tham số mới bằng tham số cũ trừ tốc độ học nhân gradient. Hai khái niệm hữu ích là lan truyền tiến, tức tính đầu ra từ dữ liệu đầu vào, và đạo hàm chuỗi, tức nhân các đạo hàm cục bộ trên một đường phụ thuộc.

## 4. Thử đoán trước

1. Nếu trọng số ở lớp đầu ảnh hưởng đến lỗi cuối qua nhiều phép biến đổi, ta có thể tính ảnh hưởng đó bằng cách nào?
2. Nếu đạo hàm của mỗi lớp nhỏ hơn 1, điều gì có thể xảy ra khi nhân đạo hàm qua nhiều lớp?
3. Vì sao đổi tốc độ học không giống với việc sửa một gradient quá nhỏ?

## 5. Kiến thức cốt lõi

### 5.1. Mạng và ký hiệu trong ví dụ

Xét mạng đơn giản có một đầu vào $x_1$, một nơ-ron ẩn và một nơ-ron đầu ra. $w_1,b_1$ là trọng số và bias của lớp ẩn; $w_2,b_2$ là tham số ở đầu ra. $z$ là tổng có trọng số trước hàm kích hoạt, còn $a$ là đầu ra sau hàm kích hoạt. $T$ là nhãn thực tế, hay **ground truth** (giá trị đích), và $a_2$ là dự đoán.

```mermaid
flowchart LR
X["Đầu vào x1"] --> H["Lớp ẩn z1, a1"]
H --> O["Đầu ra z2, a2"]
O --> E["Lỗi E so với T"]
E --> O
O --> H
```

Mũi tên đi từ đầu vào tới đầu ra thể hiện lan truyền tiến. Các mũi tên ngược biểu thị việc tính gradient từ lỗi quay về tham số ở lớp đầu ra rồi lớp ẩn.

### 5.2. Đo lỗi và tính gradient đầu ra

Với một mẫu, có thể dùng lỗi bình phương:

$$E=\frac{1}{2}(T-a_2)^2.$$

Hệ số $\frac{1}{2}$ giúp đạo hàm gọn hơn. Theo quy tắc dây chuyền, gradient theo trọng số đầu ra là:

$$\frac{\partial E}{\partial w_2}=\frac{\partial E}{\partial a_2}\frac{\partial a_2}{\partial z_2}\frac{\partial z_2}{\partial w_2}.$$

Nếu đầu ra dùng sigmoid, $a_2=\sigma(z_2)$ và $\frac{\partial a_2}{\partial z_2}=a_2(1-a_2)$. Do $\frac{\partial E}{\partial a_2}=a_2-T=-(T-a_2)$ và $z_2=w_2a_1+b_2$, ta có $\frac{\partial z_2}{\partial w_2}=a_1$. Bias đi vào $z_2$ với hệ số 1 nên $\frac{\partial z_2}{\partial b_2}=1$. Cập nhật mỗi tham số bằng gradient descent: $w_2\leftarrow w_2-\eta\frac{\partial E}{\partial w_2}$; với bias cũng tương tự. $\eta$ là **learning rate** (tốc độ học).

### 5.3. Truyền lỗi về lớp ẩn

Trọng số lớp ẩn ảnh hưởng đến lỗi qua nhiều mắt xích. Cụ thể:

$$\frac{\partial E}{\partial w_1}=\frac{\partial E}{\partial a_2}\frac{\partial a_2}{\partial z_2}\frac{\partial z_2}{\partial a_1}\frac{\partial a_1}{\partial z_1}\frac{\partial z_1}{\partial w_1}.$$

Với $z_2=w_2a_1+b_2$, ta có $\frac{\partial z_2}{\partial a_1}=w_2$. Nếu lớp ẩn dùng sigmoid thì $\frac{\partial a_1}{\partial z_1}=a_1(1-a_1)$; nếu $z_1=w_1x_1+b_1$ thì $\frac{\partial z_1}{\partial w_1}=x_1$. Bias lớp ẩn có $\frac{\partial z_1}{\partial b_1}=1$. Như vậy, backpropagation không đoán hướng cập nhật: nó tính đóng góp theo từng phép toán rồi chuyển gradient ngược qua mạng.

### 5.4. Quy trình huấn luyện

**Backpropagation** (lan truyền ngược) là cách tính gradient bằng đạo hàm chuỗi. Nó phối hợp với gradient descent trong vòng lặp:

1. Khởi tạo trọng số và bias, thường bằng các giá trị nhỏ được lấy ngẫu nhiên theo một quy tắc khởi tạo.
2. Lan truyền tiến để tính đầu ra dự đoán.
3. Tính lỗi giữa dự đoán và nhãn.
4. Lan truyền ngược để tính gradient của các tham số.
5. Cập nhật trọng số và bias, rồi lặp lại.
6. Dừng khi đạt số vòng lặp đặt trước hoặc lỗi đủ nhỏ. Một ví dụ tiêu chí trong tài liệu khóa học là lỗi nhỏ hơn $0.001$.

Một vòng lặp thường được gọi là một bước cập nhật; khi huấn luyện theo lô, cách gom mẫu và thời điểm cập nhật có thể khác nhau. Dù cách tổ chức dữ liệu thế nào, quan hệ cốt lõi vẫn là dự đoán, đo lỗi, tính gradient và cập nhật.

### 5.5. Tiêu biến gradient

**Vanishing gradient** (tiêu biến gradient) là hiện tượng gradient trở nên rất nhỏ khi được truyền ngược qua nhiều lớp. Sigmoid cho đầu ra từ 0 đến 1 và đạo hàm $a(1-a)$ nhỏ hơn hoặc bằng $0.25$, thường nhỏ hơn 1. Khi đạo hàm cục bộ nhỏ bị nhân lặp qua nhiều lớp, tích có thể tiến gần 0. Khi đó các lớp gần đầu vào nhận tín hiệu cập nhật rất yếu, học chậm; quá trình huấn luyện có thể lâu và hiệu quả kém.

Giải pháp thực tế thường là tránh dùng sigmoid ở các lớp ẩn sâu và cân nhắc **ReLU** (đơn vị tuyến tính chỉnh lưu) hoặc **Leaky ReLU** (ReLU có độ dốc nhỏ ở phía âm). Đây không phải bảo đảm tuyệt đối: các lựa chọn này có đặc tính và giới hạn riêng, nên vẫn cần thiết kế mạng và khởi tạo phù hợp.

## 6. Giải thích chi tiết

### Gradient là tín hiệu trách nhiệm

Hãy tưởng tượng lỗi ở đầu ra là một khoản chênh lệch cần truy nguyên. Đạo hàm cho biết nếu thay đổi một đại lượng rất nhỏ thì lỗi đổi theo chiều nào và mức độ ra sao. Với $w_2$, đường đi ngắn: trọng số làm đổi $z_2$, rồi $a_2$, rồi lỗi. Với $w_1$, ảnh hưởng phải đi qua thêm nơ-ron ẩn. Quy tắc dây chuyền ghép các ảnh hưởng cục bộ thành ảnh hưởng tổng thể.

Dấu của gradient cũng quan trọng. Cập nhật trừ gradient khiến tham số đi theo hướng giảm lỗi cục bộ. Nếu gradient âm, phép trừ số âm làm tham số tăng; nếu dương, tham số giảm. Tốc độ học điều khiển độ dài bước chứ không thay đổi công thức đạo hàm.

### Vì sao sigmoid làm tín hiệu yếu

Đạo hàm sigmoid lớn nhất ở vùng giữa và nhỏ khi đầu ra gần 0 hoặc 1. Nhiều lớp sigmoid nối nhau có thể tạo tích nhiều đạo hàm nhỏ. Gradient đến lớp đầu vì thế yếu, dù lớp đầu có thể cần điều chỉnh để cải thiện dự đoán. Đây là một vấn đề khác với lỗi dự đoán lớn: lỗi có thể đáng kể nhưng đạo hàm truyền về một tham số vẫn rất nhỏ.

> [!TIP] Theo dõi đường truyền
> Khi tính gradient của tham số ở lớp sớm, viết rõ chuỗi đạo hàm từ lỗi về tham số. Mỗi thừa số tương ứng với một quan hệ giữa hai đại lượng nối tiếp.

> [!WARNING] Đừng tuyệt đối hóa
> ReLU thường giúp giảm vấn đề sigmoid làm gradient nhỏ ở phía dương, nhưng ReLU có thể cho gradient bằng 0 ở phía âm. Leaky ReLU giữ một độ dốc nhỏ ở phía âm; lựa chọn phù hợp còn phụ thuộc mô hình và dữ liệu.

> [!NOTE] Đọc số cập nhật
> Tài liệu khóa học nêu một ví dụ sau một vòng lặp với $x_1=0.1$ và learning rate $0.4$: $w_2\to0.427$, $b_2\to0.612$, $w_1\to0.1496$ và $b_1\to0.3959$. Không có đủ giá trị khởi tạo và toàn bộ phép tính trung gian để tái tạo độc lập các con số này; hãy xem chúng là các kết quả được nêu cho ví dụ huấn luyện, không phải kết quả tính từ riêng $x_1$ và tốc độ học.

## 7. Ví dụ minh họa

Giả sử một mạng hai lớp dùng sigmoid ở lớp ẩn và đầu ra, với $x_1=0.1$. Mục tiêu là điều chỉnh $w_1,b_1,w_2,b_2$ để giảm lỗi giữa $T$ và $a_2$. Ta chưa cần biết giá trị số của tất cả tham số để hiểu thứ tự tính.

1. **Lan truyền tiến:** dùng $z_1=w_1x_1+b_1$, rồi $a_1=\sigma(z_1)$. Tiếp đó tính $z_2=w_2a_1+b_2$ và $a_2=\sigma(z_2)$. Lý do: cần dự đoán trước mới đo được độ lệch so với nhãn.
2. **Tính lỗi:** dùng $E=\frac{1}{2}(T-a_2)^2$. Nếu dự đoán gần nhãn hơn, lỗi bình phương nhỏ hơn.
3. **Tính gradient đầu ra:** tính $a_2-T$, nhân với $a_2(1-a_2)$ và $a_1$ để có gradient theo $w_2$. Với $b_2$, thay thừa số cuối $a_1$ bằng 1.
4. **Truyền về lớp ẩn:** nhân tiếp với $w_2$, đạo hàm sigmoid của lớp ẩn và $x_1$ để có gradient theo $w_1$. Với $b_1$, thừa số cuối là 1.
5. **Cập nhật:** trừ $0.4$ nhân gradient khỏi từng tham số nếu dùng learning rate $0.4$.

Trong ví dụ được tài liệu khóa học nêu, sau một vòng lặp các giá trị là $w_2=0.427$, $b_2=0.612$, $w_1=0.1496$ và $b_1=0.3959$. Các số này minh họa kết quả cập nhật đã được cho; lý do từng tham số có thể đổi khác nhau là mỗi tham số có gradient riêng.

## 8. Thực hành

Một mạng có $z_2=w_2a_1+b_2$, $a_2=\sigma(z_2)$ và $E=\frac{1}{2}(T-a_2)^2$. Hãy tự viết chuỗi đạo hàm để tìm gradient theo $b_2$, rồi mô tả một lượt huấn luyện. Sau đó giải thích điều có thể xảy ra nếu nhiều lớp sigmoid khiến các đạo hàm nhỏ được nhân liên tiếp.

- [ ] Viết $\frac{\partial E}{\partial a_2}$.
- [ ] Viết $\frac{\partial a_2}{\partial z_2}$ và $\frac{\partial z_2}{\partial b_2}$.
- [ ] Ghép thành $\frac{\partial E}{\partial b_2}$.
- [ ] Nêu các bước từ lan truyền tiến đến cập nhật và tiêu chí dừng.
- [ ] Nêu hậu quả của tiêu biến gradient và một lựa chọn thường dùng ở lớp ẩn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $\frac{\partial E}{\partial a_2}=a_2-T$, $\frac{\partial a_2}{\partial z_2}=a_2(1-a_2)$ và $\frac{\partial z_2}{\partial b_2}=1$. Do đó $\frac{\partial E}{\partial b_2}=(a_2-T)a_2(1-a_2)$. Quy trình là lan truyền tiến, tính lỗi, backpropagation, cập nhật tham số, rồi lặp đến số vòng đã định hoặc khi lỗi dưới ngưỡng. Nếu nhiều đạo hàm nhỏ bị nhân liên tiếp, gradient về lớp đầu có thể gần 0 và các lớp ấy học chậm; ReLU hoặc Leaky ReLU thường được cân nhắc thay sigmoid ở lớp ẩn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm backpropagation với gradient descent** — backpropagation tính gradient; gradient descent dùng gradient đó để cập nhật tham số.
- **Nhầm lỗi nhỏ với gradient nhỏ** — lỗi đo độ lệch đầu ra, còn gradient đo độ nhạy của lỗi theo tham số.
- **Nhầm bias với trọng số đầu vào** — đạo hàm của $z=wx+b$ theo $b$ là 1, còn theo $w$ là đầu vào $x$.
- **Nhầm ReLU là cách chữa mọi vấn đề** — ReLU thường giảm nguy cơ gradient nhỏ do sigmoid ở phía dương, nhưng phía âm có thể có gradient bằng 0.

## 10. Giải thích bằng lời của bạn

1. Backpropagation cần thông tin nào từ lan truyền tiến?
2. Vì sao đạo hàm chuỗi cho phép tính ảnh hưởng của trọng số lớp đầu?
3. Hãy diễn đạt bằng lời cơ chế sigmoid có thể làm gradient tiêu biến.
4. Phân biệt vai trò của learning rate và lựa chọn hàm kích hoạt.

## 11. Câu hỏi ôn tập

### Câu 1

Backpropagation chủ yếu làm gì trong lúc huấn luyện mạng nơ-ron?

A. Tính gradient của lỗi theo các tham số bằng cách truyền đạo hàm qua mạng.  
B. Tạo thêm nhãn thực tế cho những mẫu không có nhãn.  
C. Chọn số lớp tối ưu chỉ từ kích thước tập dữ liệu.  
D. Thay thế hoàn toàn bước lan truyền tiến bằng phép tính ngược.  

**Đáp án:** A. **Giải thích:** Backpropagation tính gradient theo tham số. Nó cần đầu ra từ lan truyền tiến và không tạo nhãn hay tự chọn kiến trúc.

### Câu 2

Với $z_2=w_2a_1+b_2$, đạo hàm $\frac{\partial z_2}{\partial b_2}$ bằng bao nhiêu?

A. $a_1$  
B. $w_2$  
C. $1$  
D. $b_2$  

**Đáp án:** C. **Giải thích:** Bias cộng trực tiếp vào $z_2$ nên đạo hàm theo bias bằng 1.

### Câu 3

Điều gì xảy ra khi nhiều đạo hàm cục bộ nhỏ hơn 1 bị nhân liên tiếp trong quá trình truyền ngược?

A. Gradient nhất thiết tăng không giới hạn ở lớp đầu.  
B. Gradient có thể tiến gần 0 và làm lớp đầu học chậm.  
C. Mọi bias tự động trở thành 0 sau một vòng lặp.  
D. Hàm mất mát không còn cần được tính.  

**Đáp án:** B. **Giải thích:** Tích nhiều thừa số nhỏ có thể rất nhỏ, khiến tín hiệu cập nhật đến các lớp sớm yếu đi.

### Câu 4

Với $E=\frac{1}{2}(T-a_2)^2$, $a_2=\sigma(z_2)$ và $z_2=w_2a_1+b_2$, biểu thức nào là $\frac{\partial E}{\partial w_2}$?

A. $(T-a_2)a_2(1-a_2)$  
B. $(a_2-T)a_2(1-a_2)$  
C. $(a_2-T)a_2(1-a_2)a_1$  
D. $(a_2-T)a_1$  

**Đáp án:** C. **Giải thích:** Đạo hàm theo đầu ra là $a_2-T$, đạo hàm sigmoid là $a_2(1-a_2)$, và đạo hàm $z_2$ theo $w_2$ là $a_1$.

### Câu 5

(chọn nhiều) Những phát biểu nào mô tả đúng một lượt huấn luyện và tiêu chí dừng?

A. Lan truyền tiến tạo dự đoán trước khi tính lỗi.  
B. Khởi tạo tham số rồi lặp tính lỗi, backpropagation và cập nhật.  
C. Luôn dừng ngay sau một lần lan truyền tiến dù lỗi còn lớn.  
D. Có thể dừng khi đạt số vòng lặp định trước hoặc lỗi đủ nhỏ.  

**Đáp án:** A, B, D. **Giải thích:** Dự đoán và lỗi được tính trước khi gradient cập nhật tham số; quy trình lặp có thể dừng theo số vòng hoặc ngưỡng lỗi. D sai vì không phải quy tắc dừng chung.

### Câu 6

Đúng hay sai: Vì đầu ra sigmoid nằm trong khoảng 0 đến 1, đạo hàm sigmoid luôn lớn hơn 1 và gradient thường tăng qua nhiều lớp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đạo hàm sigmoid không lớn hơn 1; giá trị tối đa là $0.25$. Nhân nhiều đạo hàm nhỏ có thể làm gradient suy giảm.

### Câu 7

Vì sao ReLU hoặc Leaky ReLU thường được cân nhắc thay sigmoid ở lớp ẩn của mạng sâu, và giới hạn nào cần nhớ?

**Đáp án:** ReLU và Leaky ReLU thường giúp tránh việc nhân nhiều đạo hàm sigmoid nhỏ ở một số vùng, nên có thể cải thiện tín hiệu gradient. Tuy vậy, ReLU có thể có gradient bằng 0 ở phía âm; Leaky ReLU giữ độ dốc nhỏ ở phía âm nhưng không bảo đảm loại bỏ mọi khó khăn tối ưu.

## 12. Tóm tắt kiến thức

- Backpropagation truyền gradient từ lỗi đầu ra về các lớp trước bằng đạo hàm chuỗi.
- Gradient descent cập nhật từng trọng số và bias theo gradient riêng của tham số đó.
- Huấn luyện gồm khởi tạo, lan truyền tiến, tính lỗi, lan truyền ngược, cập nhật và lặp đến tiêu chí dừng.
- Sigmoid có đạo hàm nhỏ hơn 1; nhân nhiều đạo hàm có thể khiến gradient gần 0.
- Lớp đầu nhận gradient yếu có thể học chậm; ReLU và Leaky ReLU thường được cân nhắc cho lớp ẩn, với các giới hạn riêng.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM), ghi chú học của khóa.
- Quy tắc dây chuyền.
- Backpropagation.
- Vanishing gradient.

## 14. Bài học tiếp theo

Tiếp tục với [Hàm kích hoạt](./03-ham-kich-hoat.md) để hiểu sâu hơn cách lựa chọn hàm biến đổi đầu ra của từng nơ-ron ảnh hưởng đến học tập của mạng.
