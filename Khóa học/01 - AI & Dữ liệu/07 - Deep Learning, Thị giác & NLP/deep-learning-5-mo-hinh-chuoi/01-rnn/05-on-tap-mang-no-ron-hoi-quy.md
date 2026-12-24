---
id: "dl5--05"
title: "Ôn tập: Mạng nơ-ron hồi quy"
description: "Hệ thống lại thuật ngữ, công thức và cách chọn kiến trúc RNN, rồi tự kiểm tra bằng đề ôn tập có giải thích."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "gru-lstm", "language-model", "on-tap"]
objectives:
  - "Giải thích cách RNN xử lý chuỗi, chia sẻ tham số và được huấn luyện bằng lan truyền ngược theo thời gian"
  - "Phân loại bài toán chuỗi theo các kiểu kiến trúc đầu vào và đầu ra"
  - "So sánh GRU, LSTM, RNN hai chiều và RNN sâu để chọn mô hình cho một tình huống"
  - "Vận dụng công thức để tính xác suất câu, mất mát và bước cập nhật ô nhớ GRU"
prerequisites:
  - "Bài trước: Tiêu biến gradient, GRU, LSTM, RNN hai chiều và sâu"
assessment: true
---

# Ôn tập: Mạng nơ-ron hồi quy

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính về mạng nơ-ron hồi quy: xử lý chuỗi, mô hình ngôn ngữ và các biến thể giúp nhớ xa hơn. Đề ôn tập giúp bạn biết phần nào đã chắc, phần nào cần đọc lại.

## 1. Tổng quan

Module này xoay quanh **sequence data** (dữ liệu chuỗi): văn bản, âm thanh, video, trình tự DNA. Thứ tự của các phần tử mang thông tin, nên mạng cần một cách ghi nhớ những gì đã đọc.

Bạn đã đi qua bốn chặng:

- Các bài toán chuỗi, đặc biệt là nhận diện thực thể có tên, và cách biểu diễn từ bằng từ điển cùng vector one-hot.
- Cấu trúc **RNN** (Recurrent Neural Network, mạng nơ-ron hồi quy) và các kiểu kiến trúc vào ra.
- Mô hình ngôn ngữ: huấn luyện, tính xác suất câu và lấy mẫu để sinh chuỗi mới.
- Tiêu biến gradient và các cách mở rộng: GRU, LSTM, RNN hai chiều, RNN sâu.

Bài ôn này không thêm kiến thức lớn. Nó đặt các khái niệm cạnh nhau, chỉ ra chỗ dễ nhầm và cho bạn luyện đề.

## 2. Mục tiêu học tập

- [ ] Viết lại được công thức một bước tính của RNN và nói rõ tham số nào được dùng chung.
- [ ] Chọn đúng kiểu kiến trúc vào ra cho một bài toán chuỗi.
- [ ] Giải thích được GRU, LSTM, RNN hai chiều và RNN sâu, mỗi loại giải quyết điều gì.
- [ ] Tự tính được xác suất câu, mất mát một bước và một lần cập nhật ô nhớ.

## 3. Kiến thức cần chuẩn bị

Nếu thấy phần nào còn lỏng, hãy đọc lại bài tương ứng:

- [Mô hình chuỗi và nhận diện thực thể](./01-mo-hinh-chuoi-va-nhan-dien-thuc-the.md)
- [RNN và các kiểu kiến trúc vào ra](./02-rnn-va-cac-kieu-kien-truc-vao-ra.md)
- [Mô hình ngôn ngữ và sinh chuỗi](./03-mo-hinh-ngon-ngu-va-sinh-chuoi.md)
- Bài trước: [Tiêu biến gradient, GRU, LSTM, RNN hai chiều và sâu](./04-tieu-bien-gradient-gru-lstm-rnn-hai-chieu-va-sau.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Bài toán chuỗi"] --> B["RNN chia sẻ tham số"]
    B --> C["Kiến trúc vào ra"]
    B --> D["Huấn luyện bằng BPTT"]
    B --> E["Mô hình ngôn ngữ"]
    E --> F["Lấy mẫu sinh chuỗi"]
    D --> G["Tiêu biến và bùng nổ gradient"]
    G --> H["GRU và LSTM"]
    B --> I["RNN hai chiều"]
    B --> J["RNN sâu"]
```

Bài toán chuỗi dẫn đến nhu cầu có một mạng đọc tuần tự và dùng lại cùng tham số. Từ RNN cơ bản, bạn đổi cách nối đầu vào và đầu ra để hợp với từng bài toán. Huấn luyện bằng lan truyền ngược theo thời gian làm lộ ra vấn đề gradient, và GRU, LSTM ra đời để giảm bớt tiêu biến gradient. RNN hai chiều và RNN sâu là hai hướng mở rộng khác: một hướng nhìn thêm ngữ cảnh phía sau, một hướng tăng sức biểu diễn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

Ký hiệu chung: $x^{\langle t \rangle}$ là đầu vào tại bước $t$, $a^{\langle t \rangle}$ là trạng thái ẩn, $\hat{y}^{\langle t \rangle}$ là dự đoán, $T_x$ và $T_y$ là độ dài chuỗi vào và ra.

### Bài toán và biểu diễn dữ liệu

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Sequence model** (mô hình chuỗi) | Mô hình xử lý dữ liệu mà đầu vào, đầu ra hoặc cả hai là chuỗi | Dịch máy, tạo nhạc |
| **Speech recognition** (nhận dạng giọng nói) | Chuyển tín hiệu âm thanh thành chuỗi từ | Đoạn ghi âm thành câu chữ |
| **Music generation** (tạo nhạc) | Sinh chuỗi nốt từ đầu vào rỗng, mã thể loại hoặc vài nốt đầu | Mã thể loại thành giai điệu |
| **Sentiment classification** (phân loại cảm xúc) | Đọc văn bản rồi dự đoán thái độ hoặc số sao | Lời chê phim thành 1 sao |
| **DNA sequence analysis** (phân tích trình tự DNA) | Tìm đoạn trong chuỗi A, C, G, T ứng với một protein | Đánh dấu từng vị trí của chuỗi |
| **Machine translation** (dịch máy) | Đổi câu từ ngôn ngữ này sang ngôn ngữ khác, độ dài có thể khác | Câu tiếng Pháp thành câu tiếng Việt |
| **Video activity recognition** (nhận dạng hoạt động từ video) | Đọc chuỗi khung hình để biết hành động đang diễn ra | Phát hiện hành vi đáng ngờ |
| **NER** (Named Entity Recognition, nhận diện thực thể có tên) | Tìm và phân loại tên người, địa điểm, tổ chức, thời gian, tiền tệ | "Tesla" là công ty |
| **Vocabulary** (từ điển) | Danh sách từ, mỗi từ có một chỉ số cố định | Từ điển minh họa 10.000 từ |
| **One-hot** (mã một vị trí) | Vector dài bằng từ điển, một phần tử bằng 1, còn lại bằng 0 | Từ số 4075 có số 1 ở vị trí 4075 |
| **UNK** (từ không xác định) | Token thay cho từ không có trong từ điển | Một tên riêng lạ thành UNK |
| **Tokenization** (tách token) | Chia văn bản thành đơn vị rồi ánh xạ sang chỉ số | Tách câu thành từng từ |
| **EOS** (End of Sentence) | Token đánh dấu kết thúc câu | Sinh ra EOS thì dừng |
| **Corpus** (kho ngữ liệu) | Tập văn bản lớn dùng để huấn luyện | Nhiều câu tiếng Anh |

Theo tài liệu khóa học, ứng dụng thương mại thường dùng từ điển 30.000 đến 50.000 từ, và công ty lớn có thể dùng hơn 1.000.000 từ.

### RNN và huấn luyện

Một bước tính của RNN:

$$a^{\langle t \rangle} = g_1\left(W_{aa}a^{\langle t-1 \rangle} + W_{ax}x^{\langle t \rangle} + b_a\right)$$

$$\hat{y}^{\langle t \rangle} = g_2\left(W_{ya}a^{\langle t \rangle} + b_y\right)$$

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Hidden state** (trạng thái ẩn) | Vector tóm tắt thông tin đã đọc, truyền sang bước sau | $a^{\langle 0 \rangle}$ thường là vector 0 |
| **Parameter sharing** (chia sẻ tham số) | Dùng cùng trọng số ở mọi bước thời gian | $W_{ax}$ dùng cho từ đầu lẫn từ cuối |
| **Zero-padding** (đệm số 0) | Thêm số 0 để các chuỗi dài bằng nhau | Câu 5 từ đệm thành 20 vị trí |
| **Activation function** (hàm kích hoạt) | $g_1$ thường là tanh; $g_2$ là sigmoid hoặc softmax tùy bài toán | Softmax để chọn một từ |
| **Forward propagation** (lan truyền xuôi) | Tính lần lượt trạng thái và dự đoán từ trái sang phải | Dùng $a^{\langle 1 \rangle}$ để tính $a^{\langle 2 \rangle}$ |
| **Cross-entropy loss** (mất mát entropy chéo) | Phạt nặng khi xác suất gán cho nhãn đúng thấp; mất mát chuỗi là tổng các bước | $L = \sum_t L^{\langle t \rangle}$ |
| **BPTT** (Backpropagation Through Time, lan truyền ngược theo thời gian) | Tính gradient từ bước cuối ngược về bước đầu | Cập nhật bằng gradient descent hoặc Adam |

### Kiến trúc vào ra

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **One-to-one** | Một đầu vào, một đầu ra; chỉ là mạng nơ-ron thường | Phân loại một ảnh |
| **One-to-many** | Một đầu vào, đầu ra là chuỗi | Tạo nhạc |
| **Many-to-one** | Chuỗi vào, một đầu ra ở bước cuối | Phân loại cảm xúc |
| **Many-to-many**, $T_x = T_y$ | Mỗi bước vào có một đầu ra | NER |
| **Many-to-many**, $T_x \neq T_y$ | Hai chuỗi có thể dài khác nhau | Dịch máy, tóm tắt văn bản |
| **Encoder-decoder** (mã hóa và giải mã) | Phần mã hóa đọc hết đầu vào, phần giải mã sinh đầu ra | Đọc xong câu Pháp rồi viết câu Việt |
| **Attention** (cơ chế chú ý) | Cho mô hình tập trung vào phần đầu vào liên quan khi sinh từng đầu ra | Dịch một từ, nhìn vào vài từ gốc |

### Mô hình ngôn ngữ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Language model** (mô hình ngôn ngữ) | Ước lượng xác suất của câu và của từ tiếp theo | Chọn "pear" thay vì "pair" |
| **Softmax** | Biến điểm số thành phân phối xác suất có tổng bằng 1 | Một xác suất cho mỗi từ |
| **Sampling** (lấy mẫu) | Rút ngẫu nhiên một token theo phân phối, rồi đưa nó vào bước sau | Dùng `np.random.choice` |
| **Word-level model** (mô hình cấp từ) | Đơn vị là từ; nắm ngữ cảnh dài tốt hơn nhưng phải xử lý UNK | Phổ biến hơn trong thực tế |
| **Character-level model** (mô hình cấp ký tự) | Đơn vị là chữ cái, dấu, chữ số; không cần UNK nhưng chuỗi dài, tốn tính toán | Hợp với từ vựng chuyên ngành |

Xác suất của một câu được tính theo quy tắc chuỗi:

$$P(y^{\langle 1 \rangle}, \dots, y^{\langle T_y \rangle}) = \prod_{t=1}^{T_y} P(y^{\langle t \rangle} \mid y^{\langle 1 \rangle}, \dots, y^{\langle t-1 \rangle})$$

### Gradient, GRU, LSTM và các mở rộng

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Vanishing gradient** (tiêu biến gradient) | Gradient nhỏ dần theo cấp số nhân khi đi ngược nhiều bước, khó học phụ thuộc xa | Quên chủ ngữ số ít trước khi chọn "was" |
| **Exploding gradient** (bùng nổ gradient) | Gradient lớn quá mức, làm huấn luyện mất ổn định | Mất mát thành NaN |
| **Gradient clipping** (cắt gradient) | Giới hạn gradient khi vượt ngưỡng | Co chuẩn gradient về mức tối đa |
| **Memory cell** (ô nhớ) | Biến $c^{\langle t \rangle}$ giữ thông tin qua nhiều bước | Nhớ "cat" là số ít |
| **GRU** (Gated Recurrent Unit) | Đơn vị hồi quy có hai cổng, với $a^{\langle t \rangle} = c^{\langle t \rangle}$ | Ít tham số hơn LSTM |
| **Update gate** (cổng cập nhật) | $\Gamma_u$ quyết định ghi bao nhiêu thông tin mới | Gần 0 thì giữ ô nhớ cũ |
| **Reset gate** hay **relevance gate** (cổng xóa, cổng liên quan) | $\Gamma_r$ quyết định trạng thái cũ ảnh hưởng bao nhiêu đến giá trị ứng viên | Gần 0 thì gần như bỏ qua quá khứ |
| **Candidate value** (giá trị ứng viên) | $\tilde{c}^{\langle t \rangle}$ là nội dung mới được đề xuất ghi vào ô nhớ | Tính qua tanh |
| **LSTM** (Long Short-Term Memory) | Đơn vị hồi quy có ba cổng: cập nhật, quên, đầu ra; $a^{\langle t \rangle}$ có thể khác $c^{\langle t \rangle}$ | Linh hoạt hơn GRU |
| **Forget gate** (cổng quên) | $\Gamma_f$ quyết định giữ lại bao nhiêu ô nhớ cũ | Gần 1 thì giữ lâu |
| **Output gate** (cổng đầu ra) | $\Gamma_o$ quyết định phần nào của ô nhớ được xuất ra | Điều chỉnh $a^{\langle t \rangle}$ |
| **Peephole connection** (kết nối lỗ nhìn) | Biến thể cho các cổng nhìn thêm ô nhớ $c^{\langle t-1 \rangle}$ | Thêm thông tin khi mở cổng |
| **BRNN** (Bidirectional RNN, RNN hai chiều) | Một lượt đọc xuôi và một lượt đọc ngược, rồi kết hợp hai trạng thái | Nhìn "Roosevelt" để hiểu "Teddy" |
| **Deep RNN** (RNN sâu) | Xếp chồng nhiều lớp hồi quy | 3 lớp hồi quy đã là khá sâu |

Công thức cốt lõi của GRU, trong đó $\odot$ là nhân từng phần tử:

$$c^{\langle t \rangle} = \Gamma_u \odot \tilde{c}^{\langle t \rangle} + (1 - \Gamma_u) \odot c^{\langle t-1 \rangle}$$

Với LSTM, cổng quên thay cho phần $(1 - \Gamma_u)$:

$$c^{\langle t \rangle} = \Gamma_u \odot \tilde{c}^{\langle t \rangle} + \Gamma_f \odot c^{\langle t-1 \rangle}, \quad a^{\langle t \rangle} = \Gamma_o \odot \tanh\left(c^{\langle t \rangle}\right)$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mất mát softmax tại một bước là $-\sum_i y_i^{\langle t \rangle} \log \hat{y}_i^{\langle t \rangle}$, với $y$ là nhãn thật dạng one-hot.
> Trong RNN sâu, $a^{[2]\langle 3 \rangle}$ nhận $a^{[1]\langle 3 \rangle}$ từ lớp dưới và $a^{[2]\langle 2 \rangle}$ từ bước trước cùng lớp.
> Cắt theo chuẩn giữ nguyên hướng gradient, còn cắt từng phần tử có thể làm đổi hướng.
> GRU và LSTM giảm đáng kể tiêu biến gradient nhưng không loại bỏ hoàn toàn.

## 6. Ví dụ minh họa

Ba câu dưới đây lấy từ đề ôn tập. Bạn có thể tự làm trước rồi đối chiếu.

### Mẫu 1: Đếm tham số (Câu 4)

Đề cho 100 đơn vị ẩn, từ điển 10.000 từ, và chỉ hỏi phần tính trạng thái ẩn.

1. $W_{aa}$ nối trạng thái cũ với trạng thái mới: $100 \times 100 = 10.000$.
2. $W_{ax}$ nối vector one-hot với trạng thái: $100 \times 10.000 = 1.000.000$.
3. $b_a$ có 100 phần tử.
4. Tổng (tính tay): $1.010.100$.

Cách loại phương án sai: 1.000.100 đã bỏ quên $W_{aa}$. Con số 10.100 đã bỏ quên $W_{ax}$. Con số 2.020.100 cộng cả lớp đầu ra, trong khi đề không hỏi. Độ dài chuỗi không xuất hiện trong phép tính vì tham số được dùng chung.

### Mẫu 2: Cập nhật ô nhớ GRU (Câu 9)

Đề cho $c^{\langle t-1 \rangle} = 0{,}8$, $\tilde{c}^{\langle t \rangle} = 0{,}2$ và $\Gamma_u = 0{,}25$.

1. Cổng cập nhật nhân với giá trị **mới**: $0{,}25 \times 0{,}2 = 0{,}05$.
2. Phần còn lại nhân với giá trị **cũ**: $0{,}75 \times 0{,}8 = 0{,}60$.
3. Cộng lại (tính tay): $0{,}65$.

Kết quả 0,35 xuất hiện khi gán ngược hai hệ số. Kiểm tra nhanh: cổng nhỏ thì kết quả phải nằm gần giá trị cũ 0,8 hơn giá trị ứng viên 0,2.

### Mẫu 3: Phụ đề trực tiếp (Câu 11)

Điểm mấu chốt của đề là chữ phải hiện **trong khi người nói chưa dứt câu**. Lượt đọc ngược của BRNN bắt đầu từ cuối chuỗi, nên nó phải chờ có đủ chuỗi. Đổi sang LSTM hay xếp thêm lớp không làm mất yêu cầu đó nếu mô hình vẫn hai chiều. Vì vậy hướng hợp lý là RNN một chiều với GRU hoặc LSTM, và chấp nhận mất phần ngữ cảnh phía sau.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Tiêu biến và bùng nổ gradient | Bùng nổ dễ thấy qua NaN và xử lý được bằng clipping; tiêu biến khó thấy hơn, thường cần đổi kiến trúc |
| Cổng xóa và cổng quên | Cổng xóa của GRU tác động lên quá khứ khi tính ứng viên; cổng quên của LSTM quyết định giữ bao nhiêu ô nhớ cũ |
| $c^{\langle t \rangle}$ và $a^{\langle t \rangle}$ | Trong GRU hai giá trị bằng nhau; trong LSTM có thể khác nhau |
| Đầu vào khi huấn luyện và khi lấy mẫu | Huấn luyện đưa từ thật $y^{\langle t-1 \rangle}$; lấy mẫu đưa từ mô hình vừa sinh |
| RNN hai chiều và RNN sâu | Hai chiều thêm hướng đọc; sâu thêm lớp; có thể kết hợp cả hai |
| Hai loại many-to-many | $T_x = T_y$ gán nhãn từng bước; $T_x \neq T_y$ thường cần encoder-decoder |

> [!WARNING] Cảnh báo
> LSTM một chiều nhớ quá khứ tốt hơn RNN thường, nhưng vẫn không nhìn thấy từ phía sau. Nhớ xa và nhìn hai phía là hai vấn đề khác nhau.

> [!TIP] Mẹo
> Gặp câu hỏi chọn mô hình, hãy hỏi lần lượt: đầu vào và đầu ra có phải chuỗi không, hai độ dài có bằng nhau không, có cần ngữ cảnh phía sau không, và có phải trả kết quả ngay không.

## 8. Câu hỏi ôn tập

### Câu 1

Bài toán nào sau đây thuộc kiểu many-to-one?

A. Dịch một câu tiếng Pháp sang một câu tiếng Việt  
B. Gán nhãn tên người cho từng từ trong một câu  
C. Chấm số sao cho một đoạn nhận xét phim  
D. Sinh một đoạn nhạc từ một mã thể loại  

**Đáp án:** C. **Giải thích:** đầu vào là chuỗi từ, đầu ra là một số sao duy nhất. A là many-to-many với độ dài có thể khác nhau. B là many-to-many với độ dài bằng nhau. D là one-to-many.

### Câu 2

Dùng mạng kết nối đầy đủ thông thường cho bài toán nhận diện tên người trong câu gặp những khó khăn nào? (chọn nhiều)

A. Độ dài câu thay đổi giữa các ví dụ  
B. Lớp đầu ra của mạng không thể dùng hàm sigmoid hay softmax  
C. Đặc trưng học ở vị trí này không tự dùng được cho vị trí khác  
D. Ghép các vector one-hot tạo đầu vào rất lớn và nhiều tham số  

**Đáp án:** A, C, D. **Giải thích:** A, C, D là ba hạn chế chính: độ dài không cố định, không chia sẻ đặc trưng giữa các vị trí và số tham số lớn. B sai vì mạng thông thường vẫn dùng được sigmoid hoặc softmax ở đầu ra.

### Câu 3

Đúng hay sai: Một RNN xử lý câu 10 từ cần 10 bộ trọng số khác nhau, mỗi bộ dành cho một bước thời gian.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** RNN dùng chung một bộ trọng số cho mọi bước. Nhờ vậy số tham số không tăng theo độ dài câu và mô hình xử lý được câu dài ngắn khác nhau.

### Câu 4

Một RNN có 100 đơn vị ẩn, đầu vào là vector one-hot 10.000 chiều. Phần tính trạng thái ẩn gồm $W_{aa}$, $W_{ax}$ và $b_a$ có bao nhiêu tham số?

A. 1.000.100  
B. 1.010.100  
C. 2.020.100  
D. 10.100  

**Đáp án:** B. **Giải thích:** $W_{aa}$ có 10.000, $W_{ax}$ có 1.000.000 và $b_a$ có 100 tham số, tổng là 1.010.100. A thiếu $W_{aa}$. C tính thêm cả lớp đầu ra. D thiếu $W_{ax}$.

### Câu 5

Mô hình ngôn ngữ cho $P(w_1) = 0{,}1$, $P(w_2 \mid w_1) = 0{,}2$ và $P(w_3 \mid w_1, w_2) = 0{,}5$. Xác suất của chuỗi ba từ này là bao nhiêu?

A. 0,8  
B. 0,02  
C. 0,1  
D. 0,01  

**Đáp án:** D. **Giải thích:** theo quy tắc chuỗi, $0{,}1 \times 0{,}2 \times 0{,}5 = 0{,}01$. A là phép cộng ba số. B chỉ nhân hai số đầu. C chỉ lấy xác suất của từ đầu tiên.

### Câu 6

Tại một bước thời gian, mô hình gán xác suất 0,1 cho từ đúng. Mất mát entropy chéo ở bước này (dùng logarit tự nhiên) xấp xỉ bao nhiêu?

A. 0,10  
B. 0,90  
C. 2,30  
D. 0,11  

**Đáp án:** C. **Giải thích:** mất mát bằng $-\ln 0{,}1 \approx 2{,}30$. A lấy chính xác suất làm mất mát. B lấy 1 trừ xác suất. D xấp xỉ $-\ln 0{,}9$, tức dùng nhầm phần xác suất còn lại.

### Câu 7

Muốn dùng một mô hình ngôn ngữ RNN đã huấn luyện để sinh ra một câu mới, cách làm nào đúng?

A. Lấy mẫu từ softmax rồi đưa từ đó vào bước sau  
B. Ở mỗi bước đưa vào từ thật lấy từ một câu có sẵn trong tập huấn luyện  
C. Luôn chọn từ xác suất cao nhất để mỗi lần chạy ra một câu khác nhau  
D. Lấy mẫu mọi vị trí cùng lúc chỉ từ trạng thái ban đầu của mạng  

**Đáp án:** A. **Giải thích:** từ vừa sinh trở thành đầu vào kế tiếp, lặp đến khi gặp EOS hoặc đạt giới hạn độ dài. B không sinh chuỗi tự do vì đầu vào bị cố định theo câu có sẵn. C cho cùng một kết quả khi điều kiện đầu vào không đổi. D bỏ mất sự phụ thuộc giữa các từ.

### Câu 8

Giả sử khi huấn luyện một RNN, mất mát đang giảm bỗng tăng vọt, rồi các trọng số thành NaN. Biện pháp trực tiếp nhất nên thử là gì?

A. Kéo dài chuỗi huấn luyện để mạng thấy nhiều ngữ cảnh hơn  
B. Cắt gradient khi chuẩn của nó vượt một ngưỡng  
C. Đổi sang mạng hai chiều để có thêm thông tin phía sau  
D. Tăng tốc độ học để mạng thoát khỏi vùng lỗi nhanh hơn  

**Đáp án:** B. **Giải thích:** đây là dấu hiệu bùng nổ gradient, và clipping giới hạn độ lớn bước cập nhật. A thường làm tích gradient dài hơn. C không kiểm soát độ lớn gradient. D làm bước cập nhật càng lớn.

### Câu 9

Một GRU một chiều có $c^{\langle t-1 \rangle} = 0{,}8$, giá trị ứng viên $\tilde{c}^{\langle t \rangle} = 0{,}2$ và cổng cập nhật $\Gamma_u = 0{,}25$. Giá trị $c^{\langle t \rangle}$ là bao nhiêu?

A. 0,65  
B. 0,35  
C. 0,50  
D. 0,20  

**Đáp án:** A. **Giải thích:** $0{,}25 \times 0{,}2 + 0{,}75 \times 0{,}8 = 0{,}65$. B gán ngược hai hệ số. C lấy trung bình cộng và bỏ qua cổng. D chỉ đúng khi $\Gamma_u = 1$.

### Câu 10

Nhận định nào đúng khi so sánh GRU và LSTM? (chọn nhiều)

A. LSTM có cổng quên riêng, tách khỏi cổng cập nhật  
B. GRU có ba cổng là cập nhật, quên và đầu ra  
C. Với cùng số đơn vị và đầu vào, GRU có ít tham số hơn  
D. LSTM luôn chính xác hơn GRU trên mọi tập dữ liệu  

**Đáp án:** A, C. **Giải thích:** LSTM điều khiển việc ghi và việc giữ bằng hai cổng độc lập; GRU có ít khối trọng số hơn. B mô tả LSTM, không phải GRU. D sai vì kết quả phụ thuộc bài toán và dữ liệu, cần thử để so sánh.

### Câu 11

Giả sử công ty An Phát cần hiển thị phụ đề ngay trong khi người dẫn chương trình đang nói. Lựa chọn nào phù hợp nhất?

A. BRNN dùng LSTM, chạy sau khi người dẫn nói xong cả câu  
B. BRNN nhiều lớp, vì thêm lớp sẽ bỏ được nhu cầu đọc cả câu  
C. Mạng kết nối đầy đủ, đệm mọi đoạn âm thanh về cùng độ dài  
D. RNN một chiều dùng GRU hoặc LSTM  

**Đáp án:** D. **Giải thích:** mô hình một chiều có thể trả kết quả dần theo thời gian. A buộc phải chờ hết câu. B sai vì BRNN nhiều lớp vẫn cần toàn bộ chuỗi cho lượt đọc ngược. C không tận dụng cấu trúc chuỗi và cũng phải chờ gom đủ đoạn.

### Câu 12

Đúng hay sai: Thay RNN thường một chiều bằng LSTM một chiều là đủ để mô hình dùng được từ "Roosevelt" đứng sau khi gán nhãn cho từ "Teddy".

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** LSTM giúp giữ thông tin quá khứ lâu hơn, nhưng khi xử lý "Teddy" nó chưa đọc "Roosevelt". Muốn dùng ngữ cảnh phía sau tại bước đó, cần mô hình như BRNN.

### Câu 13

Phát biểu nào đúng về mô hình ngôn ngữ cấp ký tự so với cấp từ?

A. Chuỗi ngắn hơn nên học phụ thuộc xa giữa các từ dễ hơn  
B. Không cần token cho từ lạ, nhưng chuỗi dài hơn nhiều  
C. Cần từ điển lớn hơn nhiều vì mỗi ký tự ứng với mọi từ chứa nó  
D. Không sinh được từ nào chưa xuất hiện trong tập huấn luyện  

**Đáp án:** B. **Giải thích:** mô hình ghép từ từ ký tự nên không cần UNK cho từ mới, đổi lại phải qua nhiều bước hơn. A ngược lại vì chuỗi dài làm phụ thuộc xa khó học. C sai vì bộ ký tự nhỏ hơn bộ từ. D sai vì ghép ký tự có thể tạo ra từ mới.

### Câu 14

Trong một RNN sâu, trạng thái $a^{[2]\langle 3 \rangle}$ của lớp 2 tại bước 3 được tính trực tiếp từ hai trạng thái nào?

A. $a^{[1]\langle 2 \rangle}$ và $a^{[2]\langle 1 \rangle}$  
B. $a^{[3]\langle 2 \rangle}$ và $a^{[2]\langle 4 \rangle}$  
C. $a^{[1]\langle 1 \rangle}$ và $a^{[1]\langle 2 \rangle}$  
D. $a^{[1]\langle 3 \rangle}$ và $a^{[2]\langle 2 \rangle}$  

**Đáp án:** D. **Giải thích:** lớp 2 nhận đầu ra lớp dưới tại cùng thời điểm và trạng thái của chính nó ở bước trước. A lấy sai thời điểm. B dùng lớp trên và bước tương lai. C không có trạng thái trước đó của lớp 2.

### Câu 15

Trả lời ngắn: Vì sao RNN thường khó học quan hệ giữa hai từ cách xa nhau, và cổng cập nhật giúp gì?

**Đáp án:** Khi lan truyền ngược qua nhiều bước, gradient bị nhân lặp và có thể nhỏ dần theo cấp số nhân, nên lỗi ở cuối câu hầu như không ảnh hưởng đến các bước đầu. Khi cổng cập nhật gần 0, ô nhớ được giữ gần như nguyên vẹn qua nhiều bước, nhờ đó thông tin và gradient truyền đi xa hơn.

### Câu 16

Trả lời ngắn: Vì sao dịch máy thường dùng kiến trúc encoder-decoder thay vì cho ra một từ đích ngay tại mỗi từ nguồn?

**Đáp án:** Câu nguồn và câu đích có thể khác độ dài và khác trật tự từ. Encoder đọc hết câu nguồn, sau đó decoder sinh câu đích với độ dài riêng; attention giúp decoder tập trung vào phần liên quan ở từng bước.

## 9. Tóm tắt kiến thức

- RNN đọc chuỗi theo từng bước, truyền trạng thái ẩn đi tiếp và dùng chung tham số.
- Huấn luyện dùng tổng mất mát các bước và lan truyền ngược theo thời gian.
- Chọn kiến trúc vào ra theo việc đầu vào, đầu ra là chuỗi hay không và độ dài có bằng nhau không.
- Mô hình ngôn ngữ tính xác suất câu bằng tích các xác suất có điều kiện, và sinh chuỗi bằng lấy mẫu từng bước.
- Clipping xử lý bùng nổ gradient; GRU và LSTM dùng cổng để giảm tiêu biến gradient.
- BRNN dùng cả ngữ cảnh trước và sau nhưng cần toàn bộ chuỗi.
- RNN sâu xếp chồng các lớp hồi quy, tốn tính toán nên thường chỉ có ít lớp.

## 10. Bài học tiếp theo

Vector one-hot không cho biết hai từ nào gần nghĩa nhau. Module tiếp theo giải quyết điều này, bắt đầu với [Word embeddings](../02-word-embeddings/01-word-embeddings.md).
