---
id: "ibm-keras--07"
title: "Ôn tập: Nền tảng học sâu"
description: "Hệ thống hóa cách tối ưu trọng số, lan truyền ngược và chọn hàm kích hoạt để giải thích các quyết định huấn luyện mạng nơ-ron."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "gradient-descent", "backpropagation"]
objectives:
  - "Giải thích cách gradient descent dùng gradient và tốc độ học để giảm hàm mất mát."
  - "Mô tả cách backpropagation áp dụng đạo hàm chuỗi để cập nhật trọng số và bias."
  - "So sánh sigmoid, tanh, ReLU và softmax theo miền giá trị và vai trò."
  - "Nhận diện nguyên nhân, hậu quả và cách hạn chế tiêu biến gradient."
prerequisites:
  - "Hàm kích hoạt"
assessment: true
---

# Ôn tập: Nền tảng học sâu

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối gradient descent, backpropagation, tiêu biến gradient và hàm kích hoạt thành một quy trình huấn luyện thống nhất. Hiểu các mối liên hệ đó giúp bạn đọc được vì sao mô hình học chậm, cập nhật sai hướng hoặc cần một hàm kích hoạt phù hợp.

## 1. Tổng quan

Trong module này, bạn đã gặp các thành phần cốt lõi của việc huấn luyện mạng nơ-ron. Gradient descent tìm cách giảm hàm mất mát bằng những cập nhật lặp. Backpropagation tính gradient của lỗi đối với trọng số và bias ở nhiều lớp, rồi dùng các gradient đó để cập nhật tham số. Hàm kích hoạt tạo tính phi tuyến, nhưng đạo hàm của chúng cũng ảnh hưởng đến tín hiệu gradient truyền ngược.

Bài ôn tập này giúp bạn nhìn chúng như các phần của một vòng lặp: mạng dự đoán, ta đo sai số, tính gradient, cập nhật tham số và lặp lại. Bạn sẽ ôn thuật ngữ, kiểm tra các tình huống thường gặp và phân biệt đâu là lựa chọn phù hợp cho lớp ẩn hay lớp đầu ra.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao gradient descent cập nhật tham số theo hướng ngược gradient.
- [ ] Mô tả vai trò của quy tắc dây chuyền trong backpropagation.
- [ ] Phân biệt đặc tính của sigmoid, tanh, ReLU và softmax.
- [ ] Phân tích cách tốc độ học và tiêu biến gradient ảnh hưởng đến huấn luyện.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Gradient descent](./01-gradient-descent.md), đặc biệt là hàm mất mát và ảnh hưởng của tốc độ học. Sau đó ôn [Backpropagation và tiêu biến gradient](./02-backpropagation-va-tieu-bien-gradient.md) để nhớ cách đạo hàm đi qua các lớp. Bài gần nhất là [Hàm kích hoạt](./03-ham-kich-hoat.md), nơi các hàm sigmoid, tanh, ReLU và softmax được trình bày chi tiết.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Dữ liệu đầu vào"] --> B["Lan truyền tiến"]
    B --> C["Dự đoán và hàm mất mát"]
    C --> D["Backpropagation và quy tắc dây chuyền"]
    D --> E["Gradient của tham số"]
    E --> F["Gradient descent cập nhật w và b"]
    F --> B
    G["Hàm kích hoạt"] --> B
    G --> D
    H["Tiêu biến gradient"] --> D
```

Lan truyền tiến đưa đầu vào qua các nơ-ron để tạo dự đoán. Hàm mất mát đo khoảng cách giữa dự đoán và nhãn thực tế. Backpropagation dùng quy tắc dây chuyền để tìm ảnh hưởng của từng tham số lên lỗi; gradient descent biến thông tin đó thành bước cập nhật. Hàm kích hoạt tạo phi tuyến trong quá trình tính toán, còn đạo hàm quá nhỏ qua nhiều lớp có thể dẫn đến tiêu biến gradient.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Gradient descent** (hạ dốc theo gradient) | Thuật toán tối ưu lặp tìm cách làm giảm hàm mất mát bằng cách cập nhật tham số theo hướng ngược gradient. | Nếu gradient dương, bước cập nhật làm w giảm. |
| **Cost function** (hàm mất mát) | Hàm đo khác biệt giữa đầu ra thực tế và đầu ra dự đoán; mục tiêu là tìm tham số khiến giá trị hàm nhỏ. | Với mô hình tuyến tính, $J(w)=\sum (z-wx)^2$. |
| **Gradient** (gradient/đạo hàm theo tham số) | Độ dốc cho biết hàm thay đổi thế nào khi tham số thay đổi; nó cung cấp hướng và độ lớn cho bước cập nhật. | Dùng đạo hàm của J tại w hiện tại. |
| **Learning rate** (tốc độ học) | Hệ số điều chỉnh độ lớn mỗi lần cập nhật tham số. | Tốc độ quá lớn có thể làm bước nhảy vượt điểm cực tiểu. |
| **Convergence** (hội tụ) | Trạng thái các cập nhật tiến đến vùng ổn định, thường khi hàm mất mát gần cực tiểu. | Lặp đến khi lỗi đủ nhỏ hoặc đạt số vòng định trước. |
| **Forward propagation** (lan truyền tiến) | Tính đầu ra qua các lớp từ đầu vào đến đầu ra. | Tính $z_1$, kích hoạt $a_1$, rồi tính dự đoán $a_2$. |
| **Backpropagation** (lan truyền ngược) | Tính gradient lỗi đối với tham số bằng cách truyền đạo hàm từ đầu ra ngược về các lớp trước. | Tính gradient của E theo $w_2$ rồi theo $w_1$. |
| **Chain rule** (quy tắc dây chuyền) | Quy tắc đạo hàm hợp, nhân các đạo hàm cục bộ dọc theo đường từ tham số đến lỗi. | $\partial E/\partial w_2=(\partial E/\partial a_2)(\partial a_2/\partial z_2)(\partial z_2/\partial w_2)$. |
| **Weight** (trọng số) | Tham số nhân với tín hiệu đầu vào hoặc đầu ra của lớp trước, được điều chỉnh trong huấn luyện. | $\partial z_2/\partial w_2=a_1$. |
| **Bias** (độ lệch) | Tham số cộng vào tổng có trọng số; cũng được cập nhật bằng gradient. | Vì $\partial z/\partial b=1$, bias có gradient tương tự phần trước của chuỗi. |
| **Vanishing gradient** (tiêu biến gradient) | Hiện tượng gradient rất nhỏ khi truyền ngược qua nhiều lớp, khiến các lớp đầu cập nhật chậm. | Các đạo hàm nhỏ hơn 1 liên tiếp có thể làm tích của chúng gần 0. |
| **Activation function** (hàm kích hoạt) | Hàm biến đổi tổng đầu vào của nơ-ron; thường tạo tính phi tuyến cho mạng. | ReLU trả về giá trị lớn hơn giữa 0 và z. |
| **Sigmoid** (hàm sigmoid) | Hàm kích hoạt có đầu ra trong khoảng 0 đến 1; luôn dương và có thể góp phần gây tiêu biến gradient. | $a=1/(1+e^{-z})$. |
| **Tanh** (hàm tang hyperbolic) | Hàm kích hoạt có đầu ra từ -1 đến 1, đối xứng quanh gốc; vẫn có thể gây tiêu biến gradient. | $a=(e^z-e^{-z})/(e^z+e^{-z})$. |
| **ReLU** (đơn vị tuyến tính chỉnh lưu) | Hàm kích hoạt $a=\max(0,z)$; thường dùng ở lớp ẩn và có thể giảm vấn đề tiêu biến gradient. | z âm cho đầu ra 0; z dương được giữ nguyên. |
| **Softmax** (hàm softmax) | Chuyển các điểm số đầu ra thành các giá trị xác suất chuẩn hóa, thường dùng cho phân loại nhiều lớp. | Với điểm số [1.6, 0.55, 0.98], đầu ra minh họa là [0.51, 0.18, 0.31]. |

Trong ví dụ tuyến tính, $z$ là giá trị thực tế và $wx$ là dự đoán. Hàm $J(w)$ có dạng parabol và có một cực tiểu toàn cục trong thiết lập này. Một giá trị khởi tạo như $w_0=0.2$ chỉ là điểm bắt đầu; sau đó ta đo độ dốc và cập nhật.

Với mạng hai lớp trong ví dụ, lỗi được viết $E=0.5(T-a_2)^2$, trong đó T là nhãn thực tế và $a_2$ là dự đoán. Đạo hàm theo $w_2$ gồm ba phần: đạo hàm lỗi theo đầu ra, đạo hàm kích hoạt theo tổng đầu vào và đạo hàm tổng đầu vào theo trọng số. Với sigmoid, $\partial a_2/\partial z_2=a_2(1-a_2)$; nếu thay đổi bias đầu ra, phần cuối chuỗi là $\partial z_2/\partial b_2=1$. Tương tự, gradient theo $w_1$ đi qua cả lớp đầu ra lẫn lớp ẩn; phần cuối là $\partial z_1/\partial w_1=x_1$, còn theo $b_1$ thì $\partial z_1/\partial b_1=1$.

## 6. Ví dụ minh họa

**Câu 4:** Tốc độ học quá lớn thường gây ra điều gì? Hãy nhìn cách loại phương án. Đáp án đúng phải nói về kích thước bước cập nhật và khả năng vượt qua cực tiểu. “Luôn làm gradient biến mất” không phải tác động trực tiếp của learning rate; “đảm bảo hội tụ nhanh và chính xác” bỏ qua việc bước quá lớn có thể dao động; còn “đổi hàm mất mát thành đường thẳng” không liên quan.

**Câu 6:** Vì sao các lớp đầu có thể học chậm khi gradient bị tiêu biến? Gradient được truyền về bằng tích các đạo hàm cục bộ. Khi nhiều hệ số nhỏ hơn 1 được nhân liên tiếp, giá trị có thể gần 0; vì vậy cập nhật ở lớp đầu rất nhỏ. Đáp án nói đạo hàm lớn dần qua lớp sẽ khiến lớp đầu học nhanh là đảo ngược cơ chế.

**Câu 9:** Với đầu ra softmax [0.51, 0.18, 0.31], lớp nào được mô hình ưu tiên? Chọn lớp thứ nhất vì giá trị xác suất của nó lớn nhất trong ba giá trị. Không thể kết luận lớp đó chắc chắn đúng; softmax chuẩn hóa điểm số thành phân phối xác suất, còn nhãn thực tế mới cho biết dự đoán có đúng hay không.

## 7. Những lỗi thường gặp

- **Gradient descent và backpropagation:** gradient descent là quy tắc cập nhật tham số; backpropagation tính gradient cần thiết cho cập nhật. Hai khái niệm phối hợp nhưng không đồng nghĩa.
- **Lan truyền tiến và lan truyền ngược:** lan truyền tiến tính dự đoán; lan truyền ngược bắt đầu từ lỗi để tính đạo hàm theo các tham số.
- **Gradient và learning rate:** gradient xác định hướng, độ dốc; learning rate điều chỉnh độ dài bước. Giảm learning rate không làm đổi dấu gradient.
- **Trọng số và bias:** trọng số nhân với tín hiệu; bias được cộng vào tổng. Cả hai đều là tham số học được.
- **Sigmoid và softmax:** sigmoid biến một giá trị thành đầu ra 0–1; softmax chuẩn hóa một tập điểm số thành phân phối trên các lớp.
- **Tanh và sigmoid:** tanh đối xứng quanh 0, sigmoid luôn dương; cả hai vẫn có thể có đạo hàm nhỏ ở vùng bão hòa.
- **ReLU và softmax:** ReLU thường phù hợp ở lớp ẩn; softmax thường dùng ở đầu ra phân loại nhiều lớp.
- **Hội tụ và dừng tùy ý:** huấn luyện có thể dừng khi đạt số vòng đã chọn hoặc lỗi đủ nhỏ, chẳng hạn ngưỡng minh họa dưới 0.001 trong quy trình đã học. Ngưỡng đó không phải quy tắc phù hợp cho mọi bài toán.

> [!TIP] Mẹo ghi nhớ
> Hãy lần theo một lượt: dự đoán → đo lỗi → truyền đạo hàm ngược → cập nhật tham số. Khi phân vân về hàm kích hoạt, hỏi nó đang ở lớp ẩn hay lớp đầu ra và đầu ra cần mang ý nghĩa gì.

## 8. Câu hỏi ôn tập

### Câu 1

Mục tiêu của gradient descent trong bài toán tối ưu mạng nơ-ron là gì?

A. Tìm tham số làm hàm mất mát nhỏ đi qua các lần cập nhật.  
B. Chuyển mọi đầu ra thành xác suất của các lớp.  
C. Tạo thêm lớp ẩn để mô hình sâu hơn.  
D. Thay nhãn thực tế bằng dự đoán của mô hình.  

**Đáp án:** A. **Giải thích:** Gradient descent cập nhật tham số để giảm hàm mất mát. Chuyển điểm số thành xác suất là vai trò của softmax; thêm lớp hay thay nhãn không phải mục tiêu của thuật toán này.

### Câu 2

Với $J(w)=\sum (z-wx)^2$, đại lượng nào được tìm để giảm sai số dự đoán trong mô hình tuyến tính?

A. Giá trị z của nhãn thực tế.  
B. Giá trị w làm J(w) nhỏ nhất.  
C. Số lớp ẩn trong mạng.  
D. Miền giá trị của hàm sigmoid.  

**Đáp án:** B. **Giải thích:** w là tham số của dự đoán $wx$ và mục tiêu là chọn w để J(w) đạt giá trị nhỏ. z là dữ liệu thực tế, còn hai lựa chọn sau không phải tham số được tối ưu trong biểu thức này.

### Câu 3

Trong công thức $w_{new}=w_{old}-learning\_rate\times gradient$, learning rate điều khiển điều gì?

A. Số nhãn thực tế dùng để chấm mô hình.  
B. Dấu của đạo hàm tại mọi điểm.  
C. Độ lớn bước cập nhật tham số.  
D. Số đầu ra của hàm softmax.  

**Đáp án:** C. **Giải thích:** Learning rate nhân với gradient để đặt độ lớn bước cập nhật. Nó không ấn định dấu gradient hay số lớp đầu ra.

### Câu 4

Learning rate quá lớn có thể gây ra hệ quả nào?

A. Mọi gradient trở thành đạo hàm của softmax.  
B. Hàm mất mát luôn có giá trị bằng không sau một bước.  
C. Các bias tự động bị loại khỏi mô hình.  
D. Bước cập nhật vượt qua cực tiểu và làm quá trình khó ổn định.  

**Đáp án:** D. **Giải thích:** Bước lớn có thể nhảy qua điểm cực tiểu, khiến cập nhật dao động hoặc khó hội tụ. Các lựa chọn kia không phải hệ quả của tốc độ học lớn.

### Câu 5

Trong biểu thức lỗi $E=0.5(T-a_2)^2$, T và $a_2$ lần lượt biểu thị gì?

A. T là nhãn thực tế, $a_2$ là đầu ra dự đoán.  
B. T là learning rate, $a_2$ là trọng số lớp ẩn.  
C. T là bias, $a_2$ là gradient tổng.  
D. T là đầu vào, $a_2$ là hàm mất mát.  

**Đáp án:** A. **Giải thích:** E đo chênh lệch giữa mục tiêu thực tế T và dự đoán $a_2$. Những cách gán còn lại nhầm ký hiệu đầu ra với tham số hoặc dữ liệu khác.

### Câu 6

Vì sao việc nhân nhiều đạo hàm nhỏ hơn 1 có thể khiến gradient gần 0 khi lan truyền ngược?

A. Vì quy tắc dây chuyền luôn cộng các đạo hàm thành 1.  
B. Vì tích của nhiều thừa số nhỏ có thể tiếp tục giảm mạnh.  
C. Vì trọng số không xuất hiện trong phép tính gradient.  
D. Vì lan truyền tiến xóa bỏ hoàn toàn hàm kích hoạt.  

**Đáp án:** B. **Giải thích:** Quy tắc dây chuyền nhân các đạo hàm cục bộ dọc đường truyền; tích đó có thể rất nhỏ. Các phương án khác mô tả sai quy tắc hoặc nhầm với lan truyền tiến.

### Câu 7

Đúng hay sai: Backpropagation dùng đạo hàm chuỗi để tính ảnh hưởng của tham số lên lỗi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Backpropagation áp dụng quy tắc dây chuyền qua các phép biến đổi trong mạng để tìm gradient theo trọng số và bias.

### Câu 8

Giả sử một mạng dùng sigmoid ở nhiều lớp ẩn và các lớp đầu cập nhật rất chậm. Nhận định nào phù hợp nhất?

A. Softmax chắc chắn đã được dùng ở mọi lớp.  
B. Mô hình không thể tính lan truyền tiến.  
C. Gradient có thể bị tiêu biến; cân nhắc ReLU ở lớp ẩn.  
D. Cần tăng số bias để đạo hàm thành 1.  

**Đáp án:** C. **Giải thích:** Sigmoid có đạo hàm nhỏ ở vùng bão hòa; nhân qua nhiều lớp có thể làm gradient yếu. ReLU thường được ưu tiên ở lớp ẩn để giảm vấn đề này; các kết luận còn lại không suy ra từ tình huống.

### Câu 9

Một lớp phân loại có đầu ra softmax [0.51, 0.18, 0.31]. Mô hình đang ưu tiên lớp nào?

A. Lớp thứ hai vì có chỉ số giữa.  
B. Lớp thứ ba vì tổng các xác suất nghiêng về phía cuối.  
C. Không lớp nào vì các giá trị không bằng nhau.  
D. Lớp thứ nhất vì giá trị đầu ra của lớp đó cao nhất.  

**Đáp án:** D. **Giải thích:** 0.51 là giá trị lớn nhất nên lớp thứ nhất được ưu tiên theo phân phối đầu ra. Điều đó không tự chứng minh dự đoán đúng với nhãn thực tế.

### Câu 10

Chọn tất cả phát biểu đúng về hàm kích hoạt (chọn nhiều).

A. Sigmoid có đầu ra từ 0 đến 1 và luôn dương.  
B. Tanh có đầu ra từ -1 đến 1 và đối xứng quanh gốc.  
C. ReLU được định nghĩa là $a=\max(0,z)$.  
D. Softmax thường dùng để chuyển điểm số thành xác suất ở đầu ra phân loại.  

**Đáp án:** A, B, C, D. **Giải thích:** Cả bốn phát biểu đều mô tả đúng đặc tính và vai trò đã nêu của từng hàm. Sigmoid và tanh có thể gây tiêu biến gradient; ReLU thường dùng ở lớp ẩn, còn softmax ở đầu ra phân loại.

### Câu 11

Trong một cập nhật tham số, nếu gradient dương và learning rate dương thì công thức gradient descent làm w thay đổi theo hướng nào?

A. w tăng vì gradient luôn được cộng vào.  
B. w giảm vì tích learning rate và gradient bị trừ đi.  
C. w không đổi vì dấu dương triệt tiêu nhau.  
D. w thành xác suất trong khoảng 0 đến 1.  

**Đáp án:** B. **Giải thích:** Công thức trừ một tích dương khỏi $w_{old}$ nên giá trị mới nhỏ hơn giá trị cũ. Chuyển thành xác suất không phải chức năng của cập nhật này.

### Câu 12

Đúng hay sai: Trong lan truyền ngược, gradient bias đầu ra dùng phần đạo hàm $\partial z_2/\partial b_2=1$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bias được cộng trực tiếp vào tổng đầu vào $z_2$, nên đạo hàm của tổng đó theo bias bằng 1. Các đạo hàm còn lại trong chuỗi vẫn cần được tính.

### Câu 13

Giả sử một mạng đang huấn luyện theo vòng lặp. Trình tự nào mô tả đúng quy trình cơ bản?

A. Cập nhật bias, bỏ dự đoán, rồi chọn nhãn mới.  
B. Tính softmax, khởi tạo lại dữ liệu, rồi dừng.  
C. Khởi tạo tham số, lan truyền tiến, tính lỗi, lan truyền ngược và cập nhật.  
D. Lan truyền ngược trước khi có dự đoán, rồi giữ nguyên trọng số.  

**Đáp án:** C. **Giải thích:** Cần dự đoán và lỗi trước khi tính gradient ngược; sau đó cập nhật trọng số và bias rồi lặp lại. Những trình tự khác bỏ mất các bước cần thiết.

### Câu 14

Nêu ngắn gọn điểm khác nhau giữa gradient descent và backpropagation.

**Đáp án:** Gradient descent là cách cập nhật tham số để giảm hàm mất mát. Backpropagation tính gradient của lỗi theo các tham số bằng quy tắc dây chuyền; gradient descent sử dụng gradient đó để cập nhật.

### Câu 15

Nêu một lý do chọn ReLU ở lớp ẩn và một vai trò điển hình của softmax.

**Đáp án:** ReLU thường dùng ở lớp ẩn vì tạo phi tuyến và có thể giảm vấn đề tiêu biến gradient. Softmax thường dùng ở lớp đầu ra phân loại để chuẩn hóa điểm số thành phân phối xác suất.

## 9. Tóm tắt kiến thức

- Hàm mất mát đo chênh lệch giữa dự đoán và thực tế; tối ưu hóa tìm tham số làm giảm hàm đó.
- Gradient descent cập nhật tham số ngược hướng gradient; learning rate đặt độ lớn bước.
- Backpropagation dùng quy tắc dây chuyền để tính gradient theo trọng số và bias.
- Đạo hàm nhỏ nhân qua nhiều lớp có thể gây tiêu biến gradient và làm lớp đầu học chậm.
- Sigmoid cho đầu ra 0–1; tanh cho -1–1 và đối xứng quanh gốc.
- ReLU thường dùng ở lớp ẩn; softmax thường dùng ở đầu ra phân loại nhiều lớp.
- Quá trình huấn luyện lặp lại lan truyền tiến, tính lỗi, lan truyền ngược và cập nhật cho đến điều kiện dừng.

## 10. Bài học tiếp theo

Tiếp tục với [Các thư viện học sâu](../03-keras/01-cac-thu-vien-hoc-sau.md) để tìm hiểu những công cụ dùng triển khai và huấn luyện mô hình.
