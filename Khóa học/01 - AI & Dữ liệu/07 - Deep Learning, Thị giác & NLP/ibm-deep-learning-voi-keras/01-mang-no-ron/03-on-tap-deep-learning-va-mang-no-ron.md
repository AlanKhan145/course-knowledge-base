---
id: "ibm-keras--03"
title: "Ôn tập: Deep Learning và mạng nơ-ron"
description: "Hệ thống hóa khái niệm nền tảng của Deep Learning và vận dụng chúng để giải thích, tính toán đầu ra của mạng nơ-ron đơn giản."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "neural-networks", "forward-propagation"]
objectives:
  - "Giải thích vai trò của mạng nơ-ron trong Deep Learning và nêu ứng dụng tiêu biểu."
  - "So sánh neuron sinh học với neuron nhân tạo và phân biệt các lớp của mạng."
  - "Tính tổng có trọng số và đầu ra qua hàm sigmoid trong lan truyền tiến."
  - "Phân biệt lan truyền tiến, lan truyền ngược và hàm kích hoạt."
prerequisites:
  - "Nơ-ron nhân tạo và lan truyền tiến"
assessment: true
---

# Ôn tập: Deep Learning và mạng nơ-ron

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối ý tưởng Deep Learning với neuron sinh học, neuron nhân tạo và cách dữ liệu đi qua mạng. Bạn sẽ ôn thuật ngữ và tự kiểm tra khả năng giải thích, nhận diện và tính đầu ra đơn giản.

## 1. Tổng quan

Module này giới thiệu Deep Learning (học sâu) như một nhánh học máy dựa trên mạng nơ-ron nhiều lớp. Các mạng này học cách biến đầu vào thành đầu ra qua những phép tính liên tiếp. Nền tảng ấy giúp giải quyết nhiều nhiệm vụ từng khó tự động hóa, như nhận diện đối tượng trong ảnh, dịch máy, tạo chữ viết tay, chatbot và xe tự lái.

Ta đã đi từ phép so sánh với não bộ đến mô hình toán học. Neuron sinh học nhận và truyền tín hiệu; neuron nhân tạo kết hợp các đầu vào bằng trọng số, cộng bias rồi áp dụng hàm kích hoạt. Nối các neuron thành lớp tạo thành mạng có thể xử lý dữ liệu từ lớp đầu vào qua lớp ẩn tới lớp đầu ra.

Bài ôn tập giúp bạn kiểm tra xem mình đã hiểu quan hệ giữa các khái niệm hay mới chỉ nhớ tên. Trọng tâm là phân biệt cấu trúc sinh học và cấu trúc tính toán, hiểu lan truyền tiến, và tính một ví dụ nhỏ. Những cách tối ưu trọng số và lan truyền ngược sẽ được học sâu hơn ở các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao mạng nơ-ron là nền tảng của Deep Learning và nêu các ứng dụng tiêu biểu.
- [ ] So sánh vai trò của dendrite, soma, axon, synapse với các thành phần trong neuron nhân tạo.
- [ ] Phân biệt lớp đầu vào, lớp ẩn, lớp đầu ra, lan truyền tiến, lan truyền ngược và hàm kích hoạt.
- [ ] Tính tổng có trọng số và đầu ra sigmoid cho một neuron đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ ý tưởng về Deep Learning và neuron sinh học trong [Deep Learning là gì và nơ-ron sinh học](./01-deep-learning-la-gi-va-no-ron-sinh-hoc.md), cùng cách một neuron nhân tạo tính đầu ra trong [Nơ-ron nhân tạo và lan truyền tiến](./02-no-ron-nhan-tao-va-lan-truyen-tien.md). Bài này cũng là phần ôn ngay sau [Nơ-ron nhân tạo và lan truyền tiến](./02-no-ron-nhan-tao-va-lan-truyen-tien.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Ứng dụng Deep Learning"] --> B["Mạng nơ-ron"]
C["Neuron sinh học"] --> B
B --> D["Input, hidden, output"]
D --> E["Trọng số và bias"]
E --> F["Tổng có trọng số z"]
F --> G["Hàm kích hoạt"]
G --> H["Đầu ra a"]
H --> I["Đầu vào lớp kế"]
```

Ứng dụng thực tế dựa trên khả năng mạng nơ-ron học từ dữ liệu. So sánh với neuron sinh học giúp hình dung tín hiệu được nhận, xử lý và truyền đi, dù neuron nhân tạo là mô hình toán học chứ không phải bản sao đầy đủ của tế bào thần kinh.

Trong một mạng, lớp đầu vào nhận đặc trưng, lớp ẩn biến đổi chúng, còn lớp đầu ra đưa ra kết quả. Mỗi neuron tính tổng có trọng số và bias, sau đó hàm kích hoạt chuyển tổng ấy thành đầu ra. Đầu ra của một lớp trở thành đầu vào cho lớp kế tiếp: đó là luồng lan truyền tiến.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Deep Learning** (học sâu) | Cách tiếp cận học máy dùng mạng nơ-ron nhiều lớp để học biểu diễn và tạo dự đoán từ dữ liệu. | Mạng phân loại ảnh thành các nhóm đối tượng. |
| **Neuron** (nơ-ron) | Tế bào thần kinh sinh học nhận, xử lý và truyền tín hiệu; trong mô hình nhân tạo, đơn vị tính toán kết hợp đầu vào. | Một neuron nhân tạo nhận $x$, nhân với $w$, cộng $b$. |
| **Dendrite** (sợi nhánh) | Bộ phận neuron sinh học tiếp nhận tín hiệu từ neuron khác. | Tín hiệu đi vào neuron qua các sợi nhánh. |
| **Soma** (thân neuron) | Phần thân chứa nhân, nơi các tín hiệu được kết hợp và xử lý. | Có thể hình dung soma như nơi tổng hợp tín hiệu nhận được. |
| **Axon** (sợi trục) | Phần truyền tín hiệu từ thân neuron ra các kết nối tiếp theo. | Tín hiệu rời thân neuron dọc theo axon. |
| **Synapse** (khớp thần kinh) | Vị trí kết nối nơi neuron truyền tín hiệu tới neuron kế tiếp; độ mạnh kết nối có thể thay đổi khi học. | Kích hoạt lặp lại một đường dẫn có thể làm kết nối mạnh hơn. |
| **Artificial neuron** (neuron nhân tạo) | Mô hình toán học nhận đầu vào, áp dụng trọng số và bias, rồi tạo đầu ra. | Perceptron nhận một hay nhiều giá trị đầu vào. |
| **Weight** (trọng số) | Hệ số nhân đầu vào, biểu thị mức ảnh hưởng của đầu vào trong phép tính. | $w=0.15$ nhân với $x=0.1$. |
| **Bias** (độ lệch) | Giá trị cộng thêm vào tổng có trọng số, giúp điều chỉnh phép tính của neuron. | Trong $z=wx+b$, $b$ là bias. |
| **Perceptron** (perceptron) | Neuron cơ bản tính tổng có trọng số và bias rồi so với ngưỡng để cho kết quả nhị phân 0 hoặc 1. | Đầu ra có thể biểu diễn quyết định bật hoặc tắt. |
| **Input layer** (lớp đầu vào) | Lớp tiếp nhận dữ liệu hoặc đặc trưng ban đầu. | Các giá trị mô tả một ảnh đi vào mạng. |
| **Hidden layer** (lớp ẩn) | Lớp nằm giữa đầu vào và đầu ra, biến đổi thông tin; mạng có thể có nhiều lớp ẩn. | Lớp ẩn kết hợp các đặc trưng đầu vào. |
| **Output layer** (lớp đầu ra) | Lớp tạo kết quả cuối cùng mà mạng đưa ra. | Nút đầu ra biểu diễn dự đoán của mô hình. |
| **Forward propagation** (lan truyền tiến) | Quá trình đưa dữ liệu từ lớp đầu vào qua các lớp để tính đầu ra. | Tính $z$, rồi $a$ cho từng neuron theo thứ tự. |
| **Backpropagation** (lan truyền ngược) | Quá trình lan truyền thông tin lỗi ngược qua mạng để điều chỉnh trọng số và bias. | Sai số ở đầu ra được dùng để cập nhật tham số các lớp trước. |
| **Activation function** (hàm kích hoạt) | Hàm biến đổi tổng đầu vào của neuron; hàm phi tuyến cho phép mạng học quan hệ phức tạp hơn. | Sigmoid hoặc ReLU. |
| **Sigmoid** (hàm sigmoid) | Hàm kích hoạt $\sigma(z)=1/(1+\exp(-z))$, biến một giá trị thực thành giá trị nằm giữa 0 và 1. | Với $z=0.415$, đầu ra xấp xỉ $0.60$. |

Ở neuron đơn giản, phép tính trước kích hoạt là $z=w_1x_1+w_2x_2+\cdots+b$. Sau đó $a=\sigma(z)$ nếu dùng sigmoid. Trong perceptron cổ điển, ngưỡng quyết định tạo đầu ra 0 hoặc 1; không nên nhầm phép so ngưỡng này với việc mọi neuron hiện đại đều dùng perceptron nhị phân.

## 6. Ví dụ minh họa

**Ví dụ 1: tính đầu ra neuron.** Cho $x=0.1$, $w=0.15$, $b=0.4$. Trước hết, $z=wx+b=0.15\times0.1+0.4=0.415$. Sau đó áp dụng sigmoid: $a=1/(1+\exp(-0.415))\approx0.60$ (tính tay). Vì vậy đầu ra là một giá trị gần 0.60, không phải 0.415; 0.415 là tổng trước hàm kích hoạt.

**Ví dụ 2: phân biệt các thành phần sinh học.** Dendrite nhận tín hiệu, soma kết hợp tín hiệu, axon truyền kết quả tới synapse, và synapse kết nối neuron kế tiếp. Nếu câu hỏi hỏi “bộ phận nào truyền tín hiệu đi?”, chọn axon; synapse là vùng kết nối, không phải tên của sợi truyền dài từ thân neuron.

**Ví dụ 3: đầu vào cho neuron tiếp theo.** Nếu neuron thứ nhất tạo đầu ra $a$, neuron thứ hai dùng $a$ làm đầu vào: $z_2=w_2a+b_2$, rồi $a_2=\sigma(z_2)$. Không dùng lại đầu vào ban đầu nếu cấu trúc câu hỏi nói neuron thứ hai nhận đầu ra neuron thứ nhất. Trọng số và bias của neuron thứ hai là tham số riêng của phép tính đó.

## 7. Những lỗi thường gặp

- **Neuron sinh học và neuron nhân tạo:** sự tương đồng giúp tạo trực giác, nhưng neuron nhân tạo chỉ mô phỏng một phép tính trừu tượng. Nó không có soma hay dendrite theo nghĩa tế bào thật.
- **Weight và bias:** trọng số nhân với đầu vào; bias được cộng vào tổng. Bỏ bias làm thay đổi công thức và khả năng điều chỉnh của neuron.
- **Tổng $z$ và đầu ra $a$:** $z$ là tổng trước kích hoạt. $a$ là kết quả sau khi áp dụng hàm kích hoạt.
- **Lớp ẩn và lớp đầu ra:** lớp ẩn xử lý trung gian; lớp đầu ra cung cấp kết quả cuối cùng.
- **Lan truyền tiến và lan truyền ngược:** lan truyền tiến tính dự đoán từ đầu vào; lan truyền ngược truyền thông tin lỗi để hỗ trợ điều chỉnh tham số.
- **Sigmoid và ngưỡng perceptron:** sigmoid cho giá trị liên tục giữa 0 và 1; perceptron cơ bản dùng quy tắc ngưỡng để cho 0 hoặc 1.
- **Hàm kích hoạt và phép cộng có trọng số:** phép cộng tạo $z$; hàm kích hoạt biến đổi $z$ thành đầu ra neuron.

## 8. Câu hỏi ôn tập

### Câu 1

Bộ phận nào của neuron sinh học chủ yếu tiếp nhận tín hiệu từ neuron khác?

A. Dendrite  
B. Axon  
C. Soma  
D. Synapse  

**Đáp án:** A. **Giải thích:** Dendrite nhận tín hiệu. Axon dẫn truyền tín hiệu ra; soma là thân neuron; synapse là vị trí kết nối giữa các neuron.

### Câu 2

Đúng hay sai: Synapse là vị trí kết nối giúp neuron truyền tín hiệu tới neuron kế tiếp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Synapse là vùng kết nối truyền tín hiệu giữa các neuron; axon đưa tín hiệu từ thân neuron tới vùng kết nối đó.

### Câu 3

Perceptron cơ bản xử lý đầu vào như thế nào?

A. Lấy trung bình các đầu vào rồi luôn trả về số thực bất kỳ.  
B. Nhân đầu vào với trọng số, cộng bias, rồi so tổng với ngưỡng để cho 0 hoặc 1.  
C. Chỉ chuyển dữ liệu qua các lớp mà không thay đổi giá trị.  
D. Đảo ngược đầu vào và cập nhật tham số trước khi tính đầu ra.  

**Đáp án:** B. **Giải thích:** Perceptron tính tổng có trọng số cộng bias rồi áp dụng ngưỡng. A bỏ qua trọng số và mô tả sai đầu ra; C không có phép tính; D nhầm với ý tưởng lan truyền ngược.

### Câu 4

Lớp nào nằm giữa lớp đầu vào và lớp đầu ra, thực hiện xử lý trung gian?

A. Lớp dữ liệu  
B. Lớp kết nối  
C. Lớp ẩn  
D. Lớp tín hiệu  

**Đáp án:** C. **Giải thích:** Hidden layer là lớp ẩn, có thể có nhiều lớp. Các tên ở phương án khác không phải tên chuẩn của lớp trong kiến trúc nêu ở đây.

### Câu 5

Với $x=0.1$, $w=0.15$ và $b=0.4$, tổng trước hàm kích hoạt là bao nhiêu?

A. $0.055$  
B. $0.40$  
C. $0.60$  
D. $0.415$  

**Đáp án:** D. **Giải thích:** $z=wx+b=0.15\times0.1+0.4=0.415$. $0.055$ là tích $wx$ cộng nhầm; $0.40$ bỏ qua tích; $0.60$ gần đầu ra sigmoid chứ không phải tổng trước kích hoạt.

### Câu 6

Với $z=0.415$, đầu ra sigmoid xấp xỉ giá trị nào?

A. $0.60$  
B. $0.415$  
C. $1.00$  
D. $0.00$  

**Đáp án:** A. **Giải thích:** $\sigma(0.415)=1/(1+\exp(-0.415))\approx0.60$ (tính tay). $0.415$ là đầu vào của sigmoid; hai giá trị 0 và 1 không phải kết quả gần đúng ở đây.

### Câu 7

Đầu ra $a$ của neuron thứ nhất được dùng làm đầu vào neuron thứ hai. Công thức nào mô tả đúng bước tính neuron thứ hai nếu dùng sigmoid?

A. $z_2=w_2+b_2$, rồi $a_2=\sigma(z_2)$  
B. $z_2=x+w_2+b_2$, rồi $a_2=z_2$  
C. $z_2=w_2a+b_2$, rồi $a_2=\sigma(z_2)$  
D. $z_2=\sigma(w_2+b_2)$, rồi $a_2=a+z_2$  

**Đáp án:** C. **Giải thích:** Đầu vào của neuron thứ hai là $a$, nên tổng là $w_2a+b_2$, sau đó mới áp dụng sigmoid. A bỏ đầu vào; B dùng sai biến và không kích hoạt; D đặt sigmoid sai vị trí.

### Câu 8

Đúng hay sai: Trong lan truyền tiến, đầu ra của lớp trước có thể trở thành đầu vào cho lớp kế tiếp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là cách dữ liệu đi từ lớp đầu vào qua các lớp để tạo đầu ra cuối.

### Câu 9

Mạng nơ-ron có thể có nhiều lớp ẩn. Cụm nào mô tả đúng thứ tự luồng dữ liệu trong lan truyền tiến?

A. Lớp đầu ra, lớp ẩn, lớp đầu vào  
B. Lớp đầu vào, lớp ẩn, lớp đầu ra  
C. Lớp ẩn, lớp đầu ra, lớp đầu vào  
D. Lớp đầu vào, lớp đầu ra, lớp ẩn  

**Đáp án:** B. **Giải thích:** Dữ liệu đi từ input layer qua hidden layer hoặc nhiều lớp ẩn rồi tới output layer. Các thứ tự còn lại đảo vị trí các lớp.

### Câu 10

Đúng hay sai: Lan truyền ngược là quá trình truyền dự đoán từ lớp đầu vào tới lớp đầu ra.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô tả đó là lan truyền tiến. Lan truyền ngược đưa thông tin lỗi ngược qua mạng để điều chỉnh trọng số và bias.

### Câu 11

Những nhận định nào đúng về neuron sinh học và neuron nhân tạo? (chọn nhiều)

A. Dendrite thường tiếp nhận tín hiệu từ neuron khác.  
B. Axon là thân neuron chứa nhân.  
C. Trọng số có thể được xem là tương tự độ mạnh của kết nối synapse.  
D. Neuron nhân tạo là bản sao đầy đủ của tế bào thần kinh.  

**Đáp án:** A, C. **Giải thích:** Dendrite tiếp nhận tín hiệu và trọng số tạo phép tương tự với độ mạnh kết nối. Axon truyền tín hiệu, còn thân chứa nhân là soma; neuron nhân tạo là mô hình trừu tượng chứ không phải bản sao đầy đủ.

### Câu 12

Hàm sigmoid có dạng nào?

A. $\sigma(z)=z+b$  
B. $\sigma(z)=1/(1+\exp(z))$  
C. $\sigma(z)=wz+b$  
D. $\sigma(z)=1/(1+\exp(-z))$  

**Đáp án:** D. **Giải thích:** Sigmoid chuẩn là $1/(1+\exp(-z))$. B thiếu dấu âm trong số mũ; A và C là các biểu thức tuyến tính, không phải sigmoid.

### Câu 13

Giả sử một nhóm phát triển công cụ tô màu ảnh đen-trắng và muốn dùng loại mạng được nêu cho tác vụ này. Họ nên chọn hướng nào?

A. Mạng tích chập (CNN)  
B. Mạng hồi quy (RNN)  
C. Perceptron chỉ dùng ngưỡng  
D. Mạng không có lớp đầu ra  

**Đáp án:** A. **Giải thích:** Tô màu ảnh đen-trắng được nêu là ứng dụng của CNN. RNN gắn với ví dụ sinh chữ viết tay; các lựa chọn còn lại không phải hướng ứng dụng đã nêu.

### Câu 14

Nêu hai ứng dụng tiêu biểu của Deep Learning ngoài tô màu ảnh đen-trắng.

**Đáp án:** Có thể kể đồng bộ khẩu hình với âm thanh, sinh chữ viết tay bằng RNN, dịch máy trên ảnh, thêm âm thanh cho phim câm, phân loại hoặc phát hiện đối tượng, xe tự lái, chatbot và text-to-image. Chỉ cần nêu đúng hai ứng dụng.

### Câu 15

Mô tả ngắn quá trình tín hiệu đi qua neuron sinh học và giải thích điều gì có thể xảy ra khi một đường dẫn được kích hoạt lặp lại.

**Đáp án:** Dendrite nhận tín hiệu, soma kết hợp tín hiệu, axon truyền kết quả tới synapse, rồi synapse kích hoạt neuron kế tiếp. Việc lặp lại kích hoạt cùng đường dẫn có thể làm kết nối synapse mạnh hơn.

## 9. Tóm tắt kiến thức

- Deep Learning dùng mạng nơ-ron nhiều lớp và có nhiều ứng dụng thực tế trong ảnh, ngôn ngữ, âm thanh, giao tiếp và tự động hóa.
- Neuron sinh học gồm dendrite nhận tín hiệu, soma xử lý, axon truyền tín hiệu và synapse kết nối neuron kế tiếp.
- Neuron nhân tạo tính tổng các đầu vào nhân trọng số rồi cộng bias.
- Mạng có lớp đầu vào, một hoặc nhiều lớp ẩn và lớp đầu ra.
- Lan truyền tiến tính đầu ra theo chiều từ đầu vào tới đầu ra; lan truyền ngược truyền thông tin lỗi để điều chỉnh tham số.
- Hàm kích hoạt biến đổi tổng $z$ thành đầu ra $a$; sigmoid là một ví dụ với đầu ra trong khoảng 0 đến 1.

## 10. Bài học tiếp theo

Tiếp tục với [Gradient descent](../02-nen-tang/01-gradient-descent.md) để tìm hiểu cách điều chỉnh tham số nhằm giảm sai số của mô hình.
