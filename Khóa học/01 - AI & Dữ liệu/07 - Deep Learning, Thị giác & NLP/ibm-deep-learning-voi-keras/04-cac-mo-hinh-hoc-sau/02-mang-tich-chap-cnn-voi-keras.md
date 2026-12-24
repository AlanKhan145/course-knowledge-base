---
id: "ibm-keras--13"
title: "Mạng tích chập (CNN) với Keras"
description: "Giải thích các thành phần của CNN và xây dựng mô hình phân loại chữ số MNIST bằng Keras."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "cnn", "computer-vision"]
objectives:
  - "Giải thích cách tích chập, bộ lọc, stride và padding tạo đặc trưng ảnh."
  - "So sánh pooling với lớp fully connected trong luồng xử lý của CNN."
  - "Vận dụng Keras để xây dựng mô hình CNN phân loại ảnh MNIST."
  - "Nhận diện ảnh hưởng của kích thước tensor và số lớp đến thiết kế mô hình."
prerequisites:
  - "Mạng nông và mạng sâu"
assessment: true
---

# Mạng tích chập (CNN) với Keras

> [!SUMMARY] Tóm tắt nhanh
> CNN học các đặc trưng không gian của ảnh bằng những bộ lọc được áp dụng trên từng vùng nhỏ. Bài này đi từ phép tích chập đến một mô hình Keras phân loại chữ số viết tay.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ảnh chứa cấu trúc không gian: các điểm ảnh gần nhau thường cùng tạo thành cạnh, nét hoặc bộ phận của vật thể. Nếu trải phẳng ảnh ngay từ đầu, mạng truyền thẳng không còn nhìn thấy trực tiếp quan hệ vị trí đó. **Convolutional neural network** (CNN, mạng nơ-ron tích chập) giữ cấu trúc lưới của ảnh và học các mẫu cục bộ bằng bộ lọc. Bài này nối kiến thức về mạng sâu trong [Mạng nông và mạng sâu](./01-mang-nong-va-mang-sau.md) với cách dựng mô hình phân loại ảnh bằng Keras.

## 2. Mục tiêu học tập

- [ ] Giải thích cách tích chập, bộ lọc, stride và padding tạo đặc trưng ảnh.
- [ ] So sánh pooling với lớp fully connected trong luồng xử lý của CNN.
- [ ] Vận dụng Keras để xây dựng mô hình CNN phân loại ảnh MNIST.
- [ ] Nhận diện ảnh hưởng của kích thước tensor và số lớp đến thiết kế mô hình.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ rằng mạng sâu gồm nhiều lớp biến đổi biểu diễn, và mỗi lớp học tham số qua quá trình tối ưu. Với ảnh, dữ liệu thường có chiều cao, chiều rộng và số kênh; ảnh xám có một kênh, ảnh màu thường có ba kênh. Lớp Dense xử lý vector, còn CNN thường nhận tensor ảnh để tận dụng bố cục không gian.

## 4. Thử đoán trước

1. Nếu một bộ lọc nhận ra cạnh ở góc trên trái, vì sao dùng cùng bộ lọc ở vị trí khác vẫn có ích?
2. Khi giảm chiều rộng và chiều cao của đặc trưng, pooling có thể giúp gì và làm mất gì?
3. Nếu lớp tích chập làm tăng số lượng bộ lọc, chiều nào của tensor đầu ra thay đổi?

## 5. Kiến thức cốt lõi

### 5.1. Tích chập và bộ lọc

**Convolution** (phép tích chập) trượt một cửa sổ nhỏ qua ảnh. Tại mỗi vị trí, các giá trị ảnh trong cửa sổ được nhân với trọng số tương ứng của bộ lọc rồi cộng lại, thường kèm bias. Kết quả là một giá trị trên bản đồ đặc trưng. Trong học sâu, cách gọi “tích chập” thường chỉ phép tương quan chéo: kernel không bị lật như định nghĩa toán học cổ điển. Điều quan trọng là trọng số được học và dùng chung ở mọi vị trí.

**Filter** hoặc **kernel** (bộ lọc) là tập trọng số nhỏ. Một bộ lọc có thể học phản hồi với nét dọc, vùng sáng tối hoặc hoa văn khác. Ta không gán sẵn ý nghĩa này; đó là cách diễn giải trực giác sau khi huấn luyện. Mỗi bộ lọc tạo một **feature map** (bản đồ đặc trưng). Dùng nhiều bộ lọc tạo nhiều kênh đầu ra.

Ví dụ tính tay: vùng ảnh một kênh có hàng đầu là $[1, 2]$, hàng sau là $[0, 1]$. Bộ lọc $[[1, 0], [0, -1]]$ tại vị trí đó cho $1\times1 + 2\times0 + 0\times0 + 1\times(-1)=0$. Kết quả đơn lẻ chỉ là phép tính minh họa, không phải đầu ra của mô hình đã huấn luyện.

### 5.2. Stride và padding

**Stride** (bước trượt) là số điểm ảnh dịch chuyển bộ lọc mỗi lần. Stride lớn hơn làm đầu ra nhỏ hơn và bỏ qua một phần vị trí trung gian. **Padding** (đệm biên) thêm giá trị, thường là số 0, quanh ảnh. Với `padding="valid"`, không thêm đệm nên vùng lọc chỉ đặt ở nơi vừa khít. Với `padding="same"`, Keras đệm để đầu ra giữ gần cùng chiều cao và chiều rộng khi stride bằng 1.

Với mỗi chiều, kích thước đầu ra là $\left\lfloor\frac{n+2p-k}{s}\right\rfloor+1$, trong đó $n$ là kích thước đầu vào, $p$ là padding mỗi bên, $k$ là kích thước kernel và $s$ là stride. Cách chia đệm có thể lệch một bên khi tổng padding lẻ.

### 5.3. Pooling

**Pooling** (gộp vùng) tóm tắt các giá trị ở vùng lân cận và thường giảm chiều rộng, chiều cao. **Max pooling** lấy giá trị lớn nhất trong mỗi vùng; average pooling lấy trung bình. Pooling không có trọng số cần học. Nó giúp giảm lượng tính toán ở các lớp sau và khiến vị trí đặc trưng nhỏ dịch chuyển ít ảnh hưởng hơn. Đổi lại, chi tiết vị trí bị mất; pooling không phải lúc nào cũng phù hợp nếu cần định vị chính xác.

### 5.4. Fully connected và luồng CNN

**Fully connected layer** (lớp kết nối đầy đủ, thường là Dense) nối mỗi đầu vào với mỗi nút đầu ra. Sau các lớp tích chập, `Flatten` có thể chuyển tensor thành vector để Dense phân loại. Một lựa chọn khác là `GlobalAveragePooling2D`, lấy trung bình mỗi bản đồ đặc trưng để tạo vector ngắn hơn. Dense linh hoạt nhưng có thể tạo nhiều tham số; các lớp tích chập chia sẻ trọng số trên vị trí.

```mermaid
flowchart LR
A["Ảnh đầu vào"] --> B["Tích chập và kích hoạt"]
B --> C["Pooling"]
C --> D["Tích chập sâu hơn"]
D --> E["Flatten hoặc gộp trung bình"]
E --> F["Dense phân lớp"]
```

| Thành phần | Vai trò | Có tham số học? | Tác động thường thấy |
|---|---|---:|---|
| Tích chập | Phát hiện mẫu cục bộ | Có | Tạo bản đồ đặc trưng |
| Stride | Chọn khoảng dịch kernel | Không | Stride lớn giảm kích thước đầu ra |
| Padding | Xử lý biên | Không | Điều chỉnh kích thước không gian |
| Pooling | Tóm tắt vùng | Thường không | Giảm chiều cao và chiều rộng |
| Dense | Kết hợp đặc trưng để dự đoán | Có | Tạo điểm số lớp |

## 6. Giải thích chi tiết

Trong lớp tích chập 2D, đầu vào có dạng `(batch, height, width, channels)` theo định dạng mặc định phổ biến của Keras. Với mỗi kernel, trọng số trải qua toàn bộ kênh đầu vào; đầu ra của kernel là một kênh. Nếu đầu vào có 1 kênh và lớp có 32 bộ lọc, đầu ra có 32 kênh. Batch là số mẫu được xử lý cùng nhau, không phải một chiều không gian của ảnh.

Các lớp đầu thường học mẫu đơn giản như cạnh hoặc đoạn nét; lớp sau kết hợp chúng thành hình dạng phức tạp hơn. Đây là cách nhìn khái niệm, không đảm bảo mỗi bộ lọc tương ứng gọn gàng với một khái niệm con người đặt tên. Kích thước kernel, số bộ lọc, stride và pooling là lựa chọn thiết kế. Mạng sâu hơn không tự động tốt hơn: nó tốn tài nguyên hơn và có thể học quá khớp nếu dữ liệu ít hoặc mô hình quá lớn.

> [!TIP] Theo dõi kích thước
> Ghi kích thước tensor sau mỗi lớp. Khi `Conv2D` dùng `padding="same"` và stride mặc định 1, chiều cao và rộng được giữ nguyên; `MaxPooling2D` mặc định thường làm chúng giảm. Xác nhận cấu hình cụ thể trong mã thay vì đoán.

### Ví dụ Keras với MNIST

MNIST gồm ảnh chữ số xám có kích thước 28 × 28 và nhãn thuộc một trong mười lớp chữ số. Mã dưới đây định nghĩa mô hình và cách huấn luyện; không giả định trước độ chính xác hoặc kết quả đánh giá. Tên API trong ví dụ thuộc Keras `tf.keras`.

```python
import tensorflow as tf

(x_train, y_train), (x_test, y_test) = tf.keras.datasets.mnist.load_data()
x_train = x_train.astype("float32") / 255.0
x_test = x_test.astype("float32") / 255.0
x_train = x_train[..., tf.newaxis]
x_test = x_test[..., tf.newaxis]

model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(28, 28, 1)),
    tf.keras.layers.Conv2D(32, 3, padding="same", activation="relu"),
    tf.keras.layers.MaxPooling2D(pool_size=2),
    tf.keras.layers.Conv2D(64, 3, padding="same", activation="relu"),
    tf.keras.layers.MaxPooling2D(pool_size=2),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(64, activation="relu"),
    tf.keras.layers.Dense(10, activation="softmax"),
])
model.compile(optimizer="adam",
              loss="sparse_categorical_crossentropy",
              metrics=["accuracy"])
model.fit(x_train, y_train, validation_split=0.1, epochs=5)
model.evaluate(x_test, y_test)
```

Mỗi ảnh được chia 255 để đưa giá trị điểm ảnh về khoảng từ 0 đến 1. Thêm trục cuối tạo một kênh xám, nên mỗi mẫu khớp `(28, 28, 1)`. Lớp tích chập đầu dùng 32 bộ lọc kích thước 3 × 3; lớp kế dùng 64 bộ lọc. Pooling giảm kích thước không gian. `Flatten` đổi phần đặc trưng còn lại thành vector, Dense kết hợp vector, và lớp cuối có 10 đầu ra softmax để biểu diễn phân phối xác suất trên các lớp.

Nhãn MNIST ở dạng số nguyên, vì vậy `sparse_categorical_crossentropy` phù hợp; nếu nhãn được mã hóa one-hot thì thường dùng `categorical_crossentropy`. Tập kiểm tra chỉ nên dùng để đánh giá sau khi đã chọn mô hình, không dùng lặp đi lặp lại để tinh chỉnh như tập validation.

> [!WARNING] Coi chừng rò rỉ
> Không dùng nhãn tập kiểm tra để điều chỉnh kiến trúc hoặc lựa chọn siêu tham số. Việc đó làm cho đánh giá cuối không còn là phép kiểm tra độc lập.

## 7. Ví dụ minh họa

Giả sử nhóm học viên muốn phân loại ảnh chữ số viết tay thành một trong mười lớp. Họ dùng ảnh xám 28 × 28.

1. Đưa ảnh về số thực và chuẩn hóa cường độ bằng cách chia cho 255. Lý do: đầu vào có thang đo nhất quán và phù hợp để tối ưu.
2. Thêm chiều kênh để hình dạng mỗi ảnh là `(28, 28, 1)`. Lý do: lớp tích chập cần biết số kênh, kể cả ảnh xám chỉ có một kênh.
3. Dùng `Conv2D` với kernel 3 × 3 và `padding="same"`. Lý do: mỗi bộ lọc xét vùng cục bộ mà vẫn giữ kích thước không gian ở stride 1.
4. Dùng max pooling kích thước 2. Với đầu vào 28 × 28, pooling hợp lệ theo cửa sổ 2 và stride mặc định 2 cho 14 × 14. Đây là phép tính kích thước, không phải kết quả mô hình.
5. Lặp lại tích chập và pooling để học đặc trưng kết hợp hơn, rồi chuyển tensor thành vector bằng `Flatten`.
6. Dùng Dense 10 nút với softmax. Chọn chỉ số lớp có xác suất lớn nhất làm dự đoán; dùng nhãn thật trong huấn luyện để tính loss và cập nhật trọng số.

Thiết kế này là điểm bắt đầu dễ đọc, không phải cấu hình tối ưu cho mọi dữ liệu. Với ảnh lớn hoặc bài toán định vị đối tượng, cách giảm kích thước và đầu ra cần được thiết kế khác.

## 8. Thực hành

Tự phác luồng một CNN cho ảnh xám 28 × 28, có một lớp tích chập với 16 bộ lọc 3 × 3, pooling 2 × 2 và lớp phân loại 10 chữ số. Nêu kích thước đầu ra sau từng bước nếu tích chập dùng `padding="same"`, stride 1 và pooling dùng stride 2.

- [ ] Ghi hình dạng đầu vào, gồm cả chiều kênh.
- [ ] Ghi hình dạng sau tích chập và giải thích vì sao số kênh đổi.
- [ ] Tính kích thước sau pooling.
- [ ] Nêu lớp đầu ra và hàm kích hoạt phù hợp cho phân loại nhiều lớp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đầu vào là `(28, 28, 1)`. Sau tích chập là `(28, 28, 16)`: cùng kích thước không gian do padding same và có 16 kênh do dùng 16 bộ lọc. Pooling 2 × 2 với stride 2 cho `(14, 14, 16)`. Trước Dense, có thể dùng `Flatten` thành vector; lớp cuối có 10 nút và softmax để phân phối xác suất trên mười chữ số.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bộ lọc với ảnh đầu ra** — bộ lọc là trọng số được học; bản đồ đặc trưng là kết quả khi áp dụng bộ lọc lên ảnh.
- **Nhầm stride với pooling** — stride quy định bước dịch trong một lớp; pooling là phép tóm tắt các giá trị vùng, thường giảm kích thước.
- **Nhầm padding same với thêm một pixel mỗi cạnh** — same là cách chọn lượng đệm để giữ kích thước đầu ra theo quy tắc lớp, không phải luôn thêm đúng một pixel.
- **Nhầm Flatten với học đặc trưng** — Flatten chỉ đổi cách sắp xếp tensor thành vector; nó không có trọng số để học.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả tích chập bằng hình ảnh một cửa sổ trượt trên ảnh.
2. Vì sao một bộ lọc có thể phát hiện cùng một mẫu ở nhiều vị trí?
3. Pooling làm giảm điều gì và đánh đổi điều gì?
4. Hãy lần theo hình dạng tensor từ ảnh MNIST đến lớp phân loại cuối.

## 11. Câu hỏi ôn tập

### Câu 1

Trong CNN, một bộ lọc 2D được áp dụng lên ảnh xám có tác dụng chính nào?

A. Tạo một bản đồ đặc trưng bằng cách tính trên các vùng cục bộ  
B. Đổi nhãn số nguyên thành vector one-hot trước khi huấn luyện  
C. Xáo trộn thứ tự điểm ảnh để mạng tránh học vị trí  
D. Chọn ngẫu nhiên một lớp đầu ra cho mỗi ảnh  

**Đáp án:** A. **Giải thích:** Bộ lọc tạo phản hồi theo vị trí trên các vùng ảnh; các lựa chọn khác mô tả thao tác không phải vai trò tích chập.

### Câu 2

Khi tăng stride của lớp tích chập trong khi giữ các tham số khác cố định, điều gì thường xảy ra?

A. Số kênh đầu ra nhất thiết tăng  
B. Lớp tự động có thêm nhiều bộ lọc  
C. Chiều không gian đầu ra thường giảm  
D. Kernel không còn được học  

**Đáp án:** C. **Giải thích:** Bước dịch lớn hơn đặt kernel ở ít vị trí hơn; stride không tự đổi số bộ lọc hay tính học được của kernel.

### Câu 3

Trong lớp `Conv2D` có 16 bộ lọc, điều nào xác định số kênh đầu ra?

A. Số ảnh trong batch huấn luyện  
B. Số bộ lọc của lớp  
C. Số lớp trong tập dữ liệu  
D. Giá trị stride  

**Đáp án:** B. **Giải thích:** Mỗi bộ lọc tạo một kênh đầu ra; batch và stride không quyết định số kênh.

### Câu 4

Chọn các nhận định đúng về pooling trong CNN (chọn nhiều).

A. Max pooling lấy giá trị lớn nhất trong từng vùng  
B. Pooling luôn giữ nguyên toàn bộ thông tin vị trí  
C. Pooling thường giảm chiều cao và chiều rộng  
D. Pooling thông thường có một kernel trọng số riêng được học như Conv2D  

**Đáp án:** A, C. **Giải thích:** Max pooling chọn cực đại trong vùng và thường giảm kích thước không gian; đổi lại nó bỏ bớt chi tiết. Pooling thông thường không có kernel trọng số học được.

### Câu 5

Đúng hay sai: Với ảnh xám MNIST, thêm một trục cuối tạo hình dạng `(28, 28, 1)` cho mỗi ảnh phù hợp với `Input(shape=(28, 28, 1))`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trục cuối biểu thị một kênh ảnh xám, khớp với hình dạng đầu vào đã khai báo.

### Câu 6

Trong ví dụ MNIST, vì sao lớp đầu ra có 10 nút và softmax?

A. Vì ảnh có đúng 10 hàng sau pooling  
B. Vì Dense cần số nút bằng số pixel đầu vào  
C. Vì softmax biến ảnh xám thành ảnh màu  
D. Vì bài toán có mười lớp chữ số và cần phân phối xác suất giữa chúng  

**Đáp án:** D. **Giải thích:** MNIST phân loại chữ số 0 đến 9; mỗi nút biểu diễn một lớp, softmax chuẩn hóa điểm số thành phân phối xác suất.

### Câu 7

Nêu vai trò của `Flatten` trong CNN và cho biết nó có học trọng số hay không.

**Đáp án:** `Flatten` chuyển tensor đặc trưng thành vector để đưa vào Dense. Bản thân lớp này chỉ đổi hình dạng dữ liệu và không học trọng số.

## 12. Tóm tắt kiến thức

- Tích chập áp dụng các bộ lọc được học trên vùng cục bộ, tạo bản đồ đặc trưng.
- Stride điều khiển bước trượt; padding điều chỉnh cách xử lý biên và kích thước đầu ra.
- Pooling tóm tắt vùng, giảm kích thước không gian nhưng có thể làm mất chi tiết vị trí.
- Dense kết hợp đặc trưng để dự đoán; Flatten chỉ đổi tensor thành vector.
- CNN Keras cho MNIST cần chuẩn hóa ảnh, thêm chiều kênh, chọn loss khớp dạng nhãn và giữ tập kiểm tra cho đánh giá.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Convolutional Neural Networks
- Keras API: Conv2D, MaxPooling2D, Flatten và Dense
- MNIST database

## 14. Bài học tiếp theo

Tiếp tục với [Mạng hồi quy (RNN) và LSTM](./03-mang-hoi-quy-rnn-va-lstm.md) để tìm hiểu mô hình xử lý dữ liệu có thứ tự như chuỗi văn bản hoặc tín hiệu.
