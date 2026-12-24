---
id: "dl5--02"
title: "RNN và các kiểu kiến trúc vào ra"
description: "Sau bài này bạn tính được lan truyền xuôi và hàm mất mát của một RNN đơn giản, và chọn đúng kiểu kiến trúc vào ra cho từng bài toán chuỗi."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "sequence-models", "bptt"]
objectives:
  - "Giải thích ba lý do mạng nơ-ron tiêu chuẩn không phù hợp với dữ liệu chuỗi"
  - "Vận dụng công thức RNN để tính trạng thái ẩn, đầu ra và hàm mất mát trên một chuỗi ngắn"
  - "Mô tả chiều tính toán của lan truyền xuôi và lan truyền ngược theo thời gian"
  - "So sánh các kiểu kiến trúc vào ra và chọn kiểu phù hợp cho một bài toán"
prerequisites:
  - "Bài trước: Mô hình chuỗi và nhận diện thực thể"
assessment: true
---

# RNN và các kiểu kiến trúc vào ra

> [!SUMMARY] Tóm tắt nhanh
> Mạng nơ-ron hồi quy đọc chuỗi từng bước, mang theo một trạng thái ẩn và dùng chung tham số ở mọi vị trí. Nhờ đó một mô hình xử lý được chuỗi dài ngắn khác nhau và lắp được thành nhiều kiểu kiến trúc vào ra.

## 1. Tổng quan

Câu văn, đoạn ghi âm, bản nhạc đều là dữ liệu chuỗi: thứ tự của các phần tử mang ý nghĩa, và độ dài mỗi mẫu một khác. Mạng nơ-ron kết nối đầy đủ không được thiết kế cho hai đặc điểm này. **Recurrent Neural Network** (RNN, mạng nơ-ron hồi quy) giải quyết bằng cách lặp lại cùng một phép tính qua từng bước thời gian. Bài này đi từ lý do cần RNN, đến công thức, cách huấn luyện và các kiểu kiến trúc vào ra. Đây là nền cho các bài về mô hình ngôn ngữ, GRU, LSTM và seq2seq phía sau.

## 2. Mục tiêu học tập

- [ ] Giải thích ba lý do mạng nơ-ron tiêu chuẩn không phù hợp với dữ liệu chuỗi.
- [ ] Vận dụng công thức RNN để tính trạng thái ẩn, đầu ra và hàm mất mát trên một chuỗi ngắn.
- [ ] Mô tả chiều tính toán của lan truyền xuôi và lan truyền ngược theo thời gian.
- [ ] So sánh các kiểu kiến trúc vào ra và chọn kiểu phù hợp cho một bài toán.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [Mô hình chuỗi và nhận diện thực thể](./01-mo-hinh-chuoi-va-nhan-dien-thuc-the.md). Hai điều cần nhớ:

- Phần tử thứ $t$ của chuỗi đầu vào ký hiệu là $x^{<t>}$, của chuỗi đầu ra là $y^{<t>}$. Độ dài hai chuỗi là $T_x$ và $T_y$.
- Một từ có thể biểu diễn bằng **one-hot vector**: vector dài bằng kích thước từ điển, có đúng một số 1 tại vị trí của từ đó, còn lại là 0.

## 4. Thử đoán trước

1. Một mạng đã học rằng "Harry" ở đầu câu là tên người. Nó có tự nhận ra "Harry" ở vị trí thứ bảy không?
2. Muốn đọc một bài đánh giá phim dài rồi chỉ trả về một điểm số, mô hình nên xuất kết quả ở bước nào?
3. Khi mới đọc đến chữ "Teddy", bạn đã chắc đó là tên người chưa?

## 5. Kiến thức cốt lõi

### 5.1. Ba hạn chế của mạng nơ-ron tiêu chuẩn

Cách làm thẳng thừng là nối tất cả các từ thành một vector đầu vào rất dài rồi đưa vào mạng kết nối đầy đủ. Cách này vướng ba chỗ.

**Độ dài không cố định.** $T_x$ và $T_y$ thay đổi giữa các mẫu. Có thể dùng **zero-padding** (chèn thêm số 0) để mọi đầu vào dài bằng câu dài nhất, nhưng đó không phải cách biểu diễn hiệu quả: câu ngắn mang theo rất nhiều ô vô nghĩa, câu dài hơn mức tối đa thì không nhét vừa.

**Không chia sẻ đặc trưng giữa các vị trí.** Mỗi vị trí nối với bộ trọng số riêng. Mạng học được "Harry" ở vị trí đầu là một phần của tên người, nhưng không tự áp dụng điều đó cho vị trí khác. Mạng tích chập (CNN) làm được việc tương tự với ảnh: đặc trưng học ở một vùng dùng lại được cho vùng khác. Chuỗi cũng cần tính chất đó.

**Quá nhiều tham số.** Với từ điển 10.000 từ, lớp đầu vào có kích thước bằng số từ tối đa nhân 10.000. Ví dụ minh họa (tính tay): câu tối đa 50 từ cho đầu vào 500.000 chiều. Nối vào một lớp 100 nút đã cần $500.000 \times 100 + 100 = 50.000.100$ tham số.

### 5.2. RNN đọc chuỗi từng bước

RNN xử lý chuỗi từ trái sang phải. Tại mỗi bước $t$, nó:

1. Nhận đầu vào $x^{<t>}$.
2. Lấy **hidden state** (trạng thái ẩn) của bước trước, $a^{<t-1>}$.
3. Tạo trạng thái ẩn mới $a^{<t>}$.
4. Dự đoán $\hat{y}^{<t>}$ nếu bài toán cần.

Trạng thái ẩn đóng vai trò bộ nhớ: nó tóm lại những gì mạng đã đọc. Khi "trải" mạng ra theo thời gian, ta được sơ đồ sau.

```mermaid
flowchart LR
    A0["a0 khởi tạo"] --> C1["Ô RNN bước 1"]
    X1["x1"] --> C1
    C1 --> Y1["Dự đoán 1"]
    C1 -->|"a1"| C2["Ô RNN bước 2"]
    X2["x2"] --> C2
    C2 --> Y2["Dự đoán 2"]
    C2 -->|"a2"| C3["Ô RNN bước 3"]
    X3["x3"] --> C3
    C3 --> Y3["Dự đoán 3"]
```

Ba ô trong sơ đồ không phải ba mạng khác nhau. Đó là một ô duy nhất được dùng ba lần.

### 5.3. Công thức và việc chia sẻ tham số

Trạng thái ban đầu $a^{<0>}$ thường là vector 0. Với mỗi $t$:

$$a^{<t>} = g_1\left(W_{aa}\,a^{<t-1>} + W_{ax}\,x^{<t>} + b_a\right)$$

$$\hat{y}^{<t>} = g_2\left(W_{ya}\,a^{<t>} + b_y\right)$$

Hàm kích hoạt $g_1$ thường là tanh. Hàm $g_2$ tùy bài toán: sigmoid cho nhãn nhị phân, softmax khi chọn một trong nhiều lớp.

| Tham số | Nối từ đâu đến đâu | Kích thước |
|---|---|---|
| $W_{ax}$ | đầu vào $x^{<t>}$ đến trạng thái ẩn $a^{<t>}$ | $(n_a, n_x)$ |
| $W_{aa}$ | trạng thái ẩn $a^{<t-1>}$ đến $a^{<t>}$ | $(n_a, n_a)$ |
| $W_{ya}$ | trạng thái ẩn $a^{<t>}$ đến đầu ra $\hat{y}^{<t>}$ | $(n_y, n_a)$ |
| $b_a$ | độ lệch của trạng thái ẩn | $(n_a, 1)$ |
| $b_y$ | độ lệch của đầu ra | $(n_y, 1)$ |

Ở đây $n_x$, $n_a$, $n_y$ là số chiều của đầu vào, trạng thái ẩn và đầu ra. Người ta hay ghép $W_{aa}$ và $W_{ax}$ theo chiều ngang thành $W_a$, khi đó $a^{<t>} = g_1(W_a [a^{<t-1>}, x^{<t>}] + b_a)$. Tên $W_y$ cũng được dùng thay cho $W_{ya}$.

Mọi bước thời gian dùng chung bộ tham số này. Nhờ vậy số tham số không tăng theo độ dài câu, và điều học được ở một vị trí áp dụng được cho vị trí khác. Với $n_x = 10.000$, $n_a = 100$, $n_y = 1$ (tính tay), RNN có $10.000 + 1.000.000 + 100 + 100 + 1 = 1.010.201$ tham số, dù câu dài 5 hay 500 từ.

### 5.4. Lan truyền xuôi và hàm mất mát

**Forward propagation** (lan truyền xuôi) tính các kích hoạt từ trái sang phải: dùng $a^{<0>}$ và $x^{<1>}$ để tính $a^{<1>}$, dùng $a^{<1>}$ và $x^{<2>}$ để tính $a^{<2>}$, cứ thế đến $a^{<T_x>}$. Tham số $W_a$, $b_a$ dùng để tính các $a^{<t>}$. Tham số $W_y$, $b_y$ dùng để tính các $\hat{y}^{<t>}$.

Ở mỗi bước, mức sai được đo bằng **cross-entropy loss** (mất mát entropy chéo). Với nhãn nhị phân:

$$L^{<t>} = -y^{<t>}\log \hat{y}^{<t>} - \left(1-y^{<t>}\right)\log\left(1-\hat{y}^{<t>}\right)$$

Giả sử một từ có nhãn thật $y^{<t>} = 1$ nhưng mạng chỉ cho xác suất 0,1. Mất mát là $-\log 0{,}1 \approx 2{,}303$ (logarit tự nhiên, tính tay). Nếu mạng cho 0,9 thì chỉ còn khoảng 0,105. Mất mát của cả chuỗi là tổng mất mát từng bước:

$$L = \sum_{t=1}^{T_y} L^{<t>}\left(\hat{y}^{<t>}, y^{<t>}\right)$$

### 5.5. Lan truyền ngược theo thời gian

**Backpropagation** (lan truyền ngược) đi ngược chiều lan truyền xuôi, nhằm tính đạo hàm của $L$ theo các tham số. Quy trình gồm:

1. Tính đạo hàm của mất mát tại từng bước thời gian.
2. Truyền lỗi ngược từ bước cuối cùng về bước đầu tiên.
3. Cập nhật $W_a$, $b_a$, $W_y$, $b_y$ bằng **gradient descent**.

Thuật toán này có tên **Backpropagation Through Time** (BPTT, lan truyền ngược theo thời gian). Lan truyền xuôi quét từ trái sang phải, tức theo thời gian. Lan truyền ngược quét từ phải sang trái, giống như quay ngược thời gian để tính đạo hàm.

```mermaid
flowchart LR
    A["Bước 1"] -->|"tính xuôi"| B["Bước 2"]
    B -->|"tính xuôi"| C["Bước 3"]
    C --> L["Tổng mất mát"]
    L -->|"đạo hàm"| C
    C -->|"lỗi truyền ngược"| B
    B -->|"lỗi truyền ngược"| A
```

Vì tham số được dùng chung, đạo hàm theo $W_a$ là tổng đóng góp của mọi bước. Các đóng góp được cộng lại rồi mới cập nhật một lần.

### 5.6. Các kiểu kiến trúc vào ra

Cùng một ô RNN có thể lắp thành nhiều hình dạng, tùy số phần tử ở đầu vào và đầu ra.

| Kiểu | Vào và ra | Cách hoạt động | Ví dụ |
|---|---|---|---|
| **One-to-one** | một vào, một ra | nhận $x$, xuất $y$ | mạng nơ-ron tiêu chuẩn, không cần RNN |
| **One-to-many** | một vào, chuỗi ra | nhận một giá trị, sinh liên tiếp một chuỗi | tạo nhạc từ thể loại; sinh một câu từ một từ |
| **Many-to-one** | chuỗi vào, một ra | đọc hết chuỗi, xuất nhãn hoặc điểm ở bước cuối | phân loại cảm xúc đánh giá phim; nhận cảm xúc từ giọng nói |
| **Many-to-many**, $T_x = T_y$ | chuỗi vào, chuỗi ra cùng độ dài | mỗi bước đọc một phần tử và xuất một kết quả | nhận diện thực thể có tên (NER) |
| **Many-to-many**, $T_x \neq T_y$ | chuỗi vào, chuỗi ra khác độ dài | đọc hết đầu vào rồi mới sinh đầu ra | dịch máy; tóm tắt văn bản |

Kiểu cuối gồm hai phần. **Encoder** (bộ mã hóa) đọc toàn bộ đầu vào. **Decoder** (bộ giải mã) sinh chuỗi đầu ra sau khi đã nhận đủ thông tin. Câu tiếng Pháp có thể dài hơn hoặc ngắn hơn câu tiếng Anh tương ứng, nên không thể ép mỗi từ vào ra đúng một từ.

```mermaid
flowchart LR
    X["Câu tiếng Pháp"] --> E["Encoder đọc hết câu"]
    E --> V["Thông tin đã mã hóa"]
    V --> D["Decoder sinh từng từ"]
    D --> Y["Câu tiếng Anh"]
```

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học xếp phụ đề tự động vào kiểu $T_x = T_y$ vì mỗi từ thoại có một từ phụ đề. Trong thực tế, đầu vào của hệ thống tạo phụ đề là tín hiệu âm thanh, số khung âm thanh lớn hơn nhiều và không khớp một đối một với số từ. Vì vậy đây là bài toán $T_x \neq T_y$. Chỉ khi đầu vào đã được tách sẵn thành từng từ và cần một nhãn cho mỗi từ thì mới có $T_x = T_y$.

## 6. Giải thích chi tiết

### Vì sao RNN nhớ được và khái quát được

Hai lợi ích này đến từ hai cơ chế khác nhau. Khả năng mang thông tin từ bước trước sang bước sau đến từ kết nối hồi quy, tức đường đi từ $a^{<t-1>}$ đến $a^{<t>}$. Việc dùng chung tham số giúp giảm số tham số, xử lý được độ dài bất kỳ và khái quát qua các vị trí.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi rằng chia sẻ tham số giúp giữ lại thông tin từ các bước trước. Chính xác thì trạng thái ẩn làm việc đó, còn chia sẻ tham số giúp tiết kiệm tham số và khái quát hóa.

### Giới hạn: chỉ nhìn được về phía trước

Khi dự đoán $\hat{y}^{<t>}$, RNN một chiều chỉ dùng $x^{<1>}, \dots, x^{<t>}$. Các từ phía sau chưa được đọc. Xét câu "Anh ấy nói Teddy Roosevelt là một tổng thống vĩ đại." Muốn biết "Teddy" có thuộc tên người không, cần thấy chữ "Roosevelt" đứng sau. Ví dụ minh họa: nếu câu là "Anh ấy nói Teddy là loại gấu bông bán chạy", phần đầu "Anh ấy nói Teddy" giống hệt câu trước. Mạng một chiều buộc phải cho "Teddy" cùng một dự đoán ở cả hai câu.

**Bidirectional RNN** (BRNN, mạng hồi quy hai chiều) đọc chuỗi theo cả hai hướng, nên mỗi dự đoán dùng được ngữ cảnh trước và sau. Đổi lại, nó cần có toàn bộ chuỗi trước khi đưa ra kết quả.

> [!NOTE] Phạm vi của LSTM, GRU
> **LSTM** và **GRU** là các ô hồi quy cải tiến, chủ yếu giúp nhớ được phụ thuộc xa và giảm tiêu biến gradient. Bản thân chúng khi chạy một chiều vẫn không thấy được từ phía sau. Muốn có ngữ cảnh hai phía, phải ghép chúng theo cấu trúc hai chiều.

### Khi nào xuất đầu ra

Trong kiểu many-to-one, trạng thái ẩn ở bước cuối đã đi qua toàn bộ chuỗi, nên lấy đầu ra tại đó là hợp lý. Trong kiểu one-to-many, đầu ra của bước trước thường được đưa lại làm đầu vào cho bước sau, để chuỗi sinh ra liền mạch.

> [!TIP] Cách chọn kiểu kiến trúc
> Hỏi lần lượt ba câu: đầu vào có phải chuỗi không, đầu ra có phải chuỗi không, và nếu cả hai là chuỗi thì mỗi phần tử vào có ứng với đúng một phần tử ra không.

### Attention

Với encoder và decoder cơ bản, cả câu đầu vào phải gói vào một lượng thông tin cố định, câu càng dài càng khó. **Attention** (cơ chế chú ý) giúp mạng tập trung vào những phần quan trọng của đầu vào tại từng thời điểm sinh đầu ra. Hai ứng dụng chính là dịch máy, nơi mô hình chú ý vào các từ liên quan khi dịch, và nhận diện giọng nói, nơi nó chú ý vào các đoạn âm thanh quan trọng.

> [!WARNING] Huấn luyện chuỗi dài
> BPTT phải đi qua mọi bước, nên chuỗi càng dài càng tốn bộ nhớ và thời gian. Lỗi truyền qua nhiều bước cũng có thể nhỏ dần đến gần 0, khiến mạng khó học liên hệ giữa các từ ở xa nhau.

## 7. Ví dụ minh họa

Ví dụ minh họa: một RNN tí hon, mọi đại lượng là số đơn. Cho $W_{aa} = 0{,}5$, $W_{ax} = 1$, $W_{ya} = 2$, $b_a = b_y = 0$, $a^{<0>} = 0$. Hàm $g_1$ là tanh, $g_2$ là sigmoid. Chuỗi vào là $x^{<1>} = 1$, $x^{<2>} = 0$, nhãn thật là $y^{<1>} = 1$, $y^{<2>} = 0$. Các số dưới đây tính tay, đã làm tròn.

**Bước 1.** Tính trạng thái ẩn trước, vì đầu ra phụ thuộc vào nó.

$$a^{<1>} = \tanh(0{,}5 \times 0 + 1 \times 1) \approx 0{,}762$$

$$\hat{y}^{<1>} = \sigma(2 \times 0{,}762) \approx 0{,}821$$

**Bước 2.** Đầu vào bằng 0, nhưng trạng thái ẩn vẫn khác 0 vì còn nhớ bước 1.

$$a^{<2>} = \tanh(0{,}5 \times 0{,}762 + 1 \times 0) \approx 0{,}363$$

$$\hat{y}^{<2>} = \sigma(2 \times 0{,}363) \approx 0{,}674$$

**Bước 3.** Tính mất mát từng bước. Nhãn bước 1 là 1 nên dùng $-\log \hat{y}$, nhãn bước 2 là 0 nên dùng $-\log(1-\hat{y})$.

$$L^{<1>} = -\log 0{,}821 \approx 0{,}197 \qquad L^{<2>} = -\log(1 - 0{,}674) \approx 1{,}121$$

**Bước 4.** Cộng lại: $L \approx 1{,}318$. Phần lớn mất mát đến từ bước 2, nơi mạng nghiêng về 1 trong khi nhãn là 0. Khi BPTT chạy, lỗi ở bước 2 truyền về cả bước 1 qua $a^{<1>}$.

Đoạn mã sau làm lại đúng phép tính đó. Bạn có thể đổi `xs` thành chuỗi dài hơn mà không phải thêm tham số nào.

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

w_aa, w_ax, w_ya = 0.5, 1.0, 2.0
b_a, b_y = 0.0, 0.0
xs = [1.0, 0.0]
ys = [1, 0]

a = 0.0
total_loss = 0.0
for x, y in zip(xs, ys):
    a = np.tanh(w_aa * a + w_ax * x + b_a)
    y_hat = sigmoid(w_ya * a + b_y)
    loss = -(y * np.log(y_hat) + (1 - y) * np.log(1 - y_hat))
    total_loss += loss
    print(a, y_hat, loss)

print(total_loss)
```

## 8. Thực hành

Giả sử bạn cần thiết kế mô hình cho bốn việc:

- (a) Gán cho mỗi từ trong câu một nhãn "là tên người" hoặc "không".
- (b) Đọc một bình luận và cho điểm từ 1 đến 5 sao.
- (c) Nhận tên một thể loại nhạc và sinh chuỗi nốt nhạc.
- (d) Tóm tắt một đoạn văn thành một câu.

Sau đó, với một RNN có $n_x = 5.000$, $n_a = 64$, $n_y = 1$, hãy đếm tổng số tham số.

- [ ] Chọn kiểu kiến trúc cho từng việc (a) đến (d).
- [ ] Nói rõ việc nào cần thông tin từ các từ phía sau.
- [ ] Viết kích thước của $W_{aa}$, $W_{ax}$, $W_{ya}$, $b_a$, $b_y$.
- [ ] Tính tổng số tham số và kiểm tra xem nó có phụ thuộc độ dài câu không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Kiểu kiến trúc.** (a) many-to-many với $T_x = T_y$, vì mỗi từ có một nhãn. (b) many-to-one, vì cả bình luận chỉ cho một điểm. (c) one-to-many, vì một đầu vào sinh ra một chuỗi. (d) many-to-many với $T_x \neq T_y$, dùng encoder và decoder.

**Ngữ cảnh phía sau.** (a) hưởng lợi rõ từ mạng hai chiều, như trường hợp "Teddy Roosevelt". (b) và (d) đọc hết đầu vào rồi mới xuất, nên đầu ra đã dựa trên cả chuỗi. Dù vậy, mạng hai chiều vẫn có thể giúp phần đọc đầu vào. (c) sinh tuần tự, chưa có phần "phía sau" để đọc.

**Tham số (tính tay).** $W_{aa}$ cỡ $(64, 64)$ có 4.096 số. $W_{ax}$ cỡ $(64, 5000)$ có 320.000 số. $b_a$ có 64 số. $W_{ya}$ cỡ $(1, 64)$ có 64 số. $b_y$ có 1 số. Tổng là 324.225. Con số này không phụ thuộc độ dài câu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số bước thời gian với số mạng khác nhau** — sơ đồ trải theo thời gian vẽ nhiều ô, nhưng tất cả là một ô dùng chung tham số.
- **Nhầm trạng thái ẩn với đầu ra** — $a^{<t>}$ là bộ nhớ truyền sang bước sau, còn $\hat{y}^{<t>}$ là dự đoán tính từ $a^{<t>}$ qua $W_{ya}$ và $b_y$.
- **Nhầm mất mát của một bước với mất mát của chuỗi** — $L^{<t>}$ chỉ đo một vị trí, còn $L$ dùng để huấn luyện là tổng trên mọi bước.
- **Nhầm many-to-many cùng độ dài với khác độ dài** — nếu không có tương ứng một đối một giữa phần tử vào và ra, như dịch máy, thì cần encoder và decoder.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao zero-padding và một mạng kết nối đầy đủ chưa giải quyết tốt bài toán chuỗi?
2. Trạng thái ẩn giữ vai trò gì, và chia sẻ tham số đem lại điều gì?
3. BPTT khác gì lan truyền ngược trong một mạng thông thường?
4. Chọn một ứng dụng bạn đang dùng. Nó thuộc kiểu vào ra nào, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Một RNN đã huấn luyện trên các câu 10 từ nay nhận một câu 25 từ. Số tham số của nó thay đổi thế nào?

A. Tăng 2,5 lần, vì mỗi từ mới cần thêm một bộ trọng số riêng  
B. Không đổi, vì mọi bước thời gian dùng chung một bộ tham số  
C. Chỉ riêng ma trận nối đầu vào với trạng thái ẩn phải lớn thêm  
D. Giảm đi, vì mỗi tham số được dùng lại ở nhiều vị trí hơn  

**Đáp án:** B. **Giải thích:** RNN lặp lại cùng một phép tính với cùng $W_{aa}$, $W_{ax}$, $W_{ya}$ và độ lệch. A mô tả mạng không chia sẻ tham số. C sai vì kích thước ma trận này phụ thuộc số chiều của một từ và của trạng thái ẩn, không phụ thuộc độ dài câu. D sai vì dùng lại nhiều lần không làm mất đi tham số nào.

### Câu 2

Giả sử một cửa hàng muốn mô hình đọc toàn bộ lời nhận xét của khách rồi trả về một nhãn hài lòng hoặc không hài lòng. Kiểu kiến trúc nào phù hợp nhất?

A. One-to-many, sinh lần lượt nhiều nhãn từ một lời nhận xét  
B. Many-to-many cùng độ dài, gán một nhãn hài lòng cho từng từ  
C. Many-to-one, đọc hết chuỗi rồi xuất nhãn ở bước cuối  
D. One-to-one, coi mỗi từ là một mẫu độc lập với các từ khác  

**Đáp án:** C. **Giải thích:** đầu vào là chuỗi từ và đầu ra chỉ là một nhãn. A đảo ngược vai trò của vào và ra. B cho quá nhiều đầu ra trong khi chỉ cần một đánh giá cho cả câu. D bỏ mất thứ tự và ngữ cảnh, ví dụ không nối được "không" với "tốt".

### Câu 3

Một chuỗi có hai bước thời gian, nhãn thật lần lượt là 1 và 0. Mạng dự đoán xác suất 0,5 ở cả hai bước. Dùng entropy chéo với logarit tự nhiên, $\ln 2 \approx 0{,}693$. Tổng mất mát của chuỗi là bao nhiêu?

A. 0,693  
B. 1,000  
C. 0,500  
D. 1,386  

**Đáp án:** D. **Giải thích:** mỗi bước có mất mát $-\ln 0{,}5 \approx 0{,}693$, tổng hai bước là 1,386. A chỉ tính một bước hoặc lấy trung bình. B là tổng hai xác suất, không phải mất mát. C là giá trị xác suất dự đoán.

### Câu 4

Những phát biểu nào đúng về RNN một chiều đơn giản? (chọn nhiều)

A. Trạng thái ẩn ở bước hiện tại được tính từ đầu vào hiện tại và trạng thái ẩn trước đó  
B. Dự đoán tại một vị trí dùng được cả những từ đứng sau vị trí đó trong câu  
C. Cùng một ma trận trọng số đầu vào được dùng ở mọi bước thời gian  
D. Mất mát của cả chuỗi là tổng các mất mát tại từng bước thời gian  

**Đáp án:** A, C, D. **Giải thích:** A là công thức truy hồi, C là chia sẻ tham số, D là cách định nghĩa hàm mất mát của chuỗi. B sai vì mạng một chiều chưa đọc đến các từ phía sau khi đưa ra dự đoán, muốn vậy cần mạng hai chiều.

### Câu 5

Đúng hay sai: Trong lan truyền ngược theo thời gian, lỗi được truyền từ bước thời gian đầu tiên đến bước cuối cùng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** chiều từ bước đầu đến bước cuối là của lan truyền xuôi. Lan truyền ngược đi từ bước cuối về bước đầu.

### Câu 6

Khi gán nhãn tên người cho từng từ, một RNN một chiều hay sai ở chữ "Teddy" trong câu "Anh ấy nói Teddy Roosevelt là một tổng thống vĩ đại". Thay đổi nào giải quyết đúng nguyên nhân?

A. Dùng mạng hai chiều để dự đoán tại "Teddy" thấy được "Roosevelt"  
B. Chèn thêm số 0 vào cuối câu để mọi câu trong tập huấn luyện dài bằng nhau  
C. Dùng ma trận trọng số riêng cho từng vị trí để nhớ chỗ "Teddy" xuất hiện  
D. Chuyển sang many-to-one và chỉ xuất một nhãn sau khi đọc hết cả câu  

**Đáp án:** A. **Giải thích:** nguyên nhân là thiếu ngữ cảnh phía sau, mạng hai chiều cung cấp đúng phần đó. B chỉ đồng nhất độ dài, không cho mạng thêm thông tin. C làm mất chia sẻ tham số và vẫn không nhìn thấy từ phía sau. D không còn gán được nhãn cho từng từ.

### Câu 7

Bài toán nào cần cấu trúc encoder và decoder vì độ dài đầu ra không khớp một đối một với đầu vào?

A. Gán nhãn thực thể cho từng từ trong một bản tin  
B. Chấm một điểm số cho một bài đánh giá phim  
C. Dịch một câu tiếng Pháp sang câu tiếng Anh  
D. Phân loại cảm xúc của một đoạn giọng nói  

**Đáp án:** C. **Giải thích:** câu dịch có thể dài hơn hoặc ngắn hơn câu gốc, nên cần đọc hết rồi mới sinh. A có $T_x = T_y$. B và D là many-to-one, chỉ có một đầu ra.

### Câu 8

Vì sao một mạng kết nối đầy đủ nhận các one-hot vector nối liền nhau khó khái quát sang vị trí mới của một từ?

**Đáp án:** Vì mỗi vị trí trong đầu vào nối với các trọng số riêng, nên điều học được về một từ ở vị trí này không tự áp dụng cho vị trí khác. RNN dùng chung tham số ở mọi bước nên khắc phục được điểm đó.

## 12. Tóm tắt kiến thức

- Mạng tiêu chuẩn vướng với chuỗi vì độ dài thay đổi, không chia sẻ đặc trưng giữa các vị trí và quá nhiều tham số.
- RNN đọc từ trái sang phải, cập nhật $a^{<t>}$ từ $a^{<t-1>}$ và $x^{<t>}$, dùng chung tham số ở mọi bước.
- Mất mát của chuỗi là tổng entropy chéo từng bước. BPTT truyền đạo hàm từ bước cuối về bước đầu.
- RNN một chiều chỉ thấy quá khứ. BRNN thấy cả hai phía, còn LSTM và GRU chủ yếu giúp nhớ xa.
- Các kiểu vào ra gồm one-to-one, one-to-many, many-to-one, many-to-many cùng hoặc khác độ dài.
- Encoder và decoder xử lý trường hợp khác độ dài, attention giúp tập trung vào phần liên quan của đầu vào.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi.
- Nên tự đọc thêm: chương về mô hình chuỗi trong sách Deep Learning của Goodfellow, Bengio và Courville; các khái niệm Backpropagation Through Time, Bidirectional RNN, encoder-decoder và attention.

## 14. Bài học tiếp theo

Tiếp theo là [Mô hình ngôn ngữ và sinh chuỗi](./03-mo-hinh-ngon-ngu-va-sinh-chuoi.md). Bạn sẽ dùng chính RNN này để ước lượng xác suất của một câu và sinh ra câu mới, một ứng dụng trực tiếp của việc đưa đầu ra bước trước làm đầu vào bước sau.
