---
id: "ibm-keras--16"
title: "Autoencoder"
description: "Giải thích kiến trúc autoencoder và vận dụng nó để giảm chiều, khử nhiễu, phát hiện bất thường bằng Keras."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "autoencoder", "unsupervised-learning"]
objectives:
  - "Giải thích vai trò của encoder, bottleneck và decoder trong autoencoder."
  - "So sánh cách dùng autoencoder để giảm chiều, khử nhiễu và phát hiện bất thường."
  - "Vận dụng Keras để xây dựng và huấn luyện autoencoder đơn giản trên MNIST."
  - "Nhận diện giới hạn và lỗi thường gặp khi đánh giá đầu ra autoencoder."
prerequisites:
  - "Transformer và cơ chế attention"
assessment: true
---

# Autoencoder

> [!SUMMARY] Tóm tắt nhanh
> Autoencoder học cách nén dữ liệu rồi tái tạo dữ liệu đó, nhờ vậy có thể tạo biểu diễn gọn, khử nhiễu hoặc hỗ trợ phát hiện bất thường. Mấu chốt là buộc mô hình học đặc trưng hữu ích thay vì chỉ ghi nhớ đầu vào.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Các mô hình trước đó thường học để dự đoán nhãn hoặc chuỗi đầu ra. **Autoencoder** (mạng tự mã hóa) có mục tiêu khác: đầu ra của nó là phiên bản tái tạo của đầu vào. Mô hình phải đưa dữ liệu qua một biểu diễn trung gian có kích thước hạn chế, nên cần giữ lại đặc trưng quan trọng. Cách học này thường không cần nhãn lớp và bổ sung cho CNN, RNN, Transformer đã gặp trong module. Trong bài này, ta sẽ xây dựng autoencoder nhỏ với ảnh MNIST và xem vì sao tái tạo tốt không đồng nghĩa với hiểu ảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của encoder, bottleneck và decoder trong autoencoder.
- [ ] So sánh cách dùng autoencoder để giảm chiều, khử nhiễu và phát hiện bất thường.
- [ ] Vận dụng Keras để xây dựng và huấn luyện autoencoder đơn giản trên MNIST.
- [ ] Nhận diện giới hạn và lỗi thường gặp khi đánh giá đầu ra autoencoder.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách một mạng nơ-ron nhận đầu vào, tính đầu ra và cập nhật trọng số khi huấn luyện. Nếu cần ôn cấu trúc mô hình hiện đại trước khi tiếp tục, xem [Transformer và cơ chế attention](./04-transformer-va-co-che-attention.md). Trong autoencoder, đầu vào đồng thời đóng vai trò mục tiêu huấn luyện; không có nhãn “số 3” hay “số 7” bắt buộc.

Hai khái niệm cần nhớ: **loss** (hàm mất mát) đo mức khác nhau giữa dự đoán và mục tiêu; **epoch** (vòng huấn luyện) là một lượt mô hình xử lý toàn bộ tập huấn luyện.

## 4. Thử đoán trước

1. Nếu đầu ra phải giống đầu vào, điều gì khiến mô hình không chỉ sao chép từng pixel một?
2. Vì sao biểu diễn trung gian nhỏ có thể giúp giảm chiều?
3. Nếu một ảnh lạ được tái tạo kém, điều đó có thể gợi ý điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Ba phần của kiến trúc

**Encoder** (bộ mã hóa) biến đầu vào thành biểu diễn gọn. **Bottleneck** (nút thắt cổ chai) là lớp hoặc vùng biểu diễn trung gian bị giới hạn kích thước. **Decoder** (bộ giải mã) dùng biểu diễn ấy để tạo lại dữ liệu gần với đầu vào.

```mermaid
flowchart LR
A["Đầu vào x"] --> B["Encoder"]
B --> C["Bottleneck z"]
C --> D["Decoder"]
D --> E["Đầu ra x tái tạo"]
E --> F["So sánh với x"]
```

Ký hiệu gọn: $z = f(x)$ là mã của đầu vào; $hat{x} = g(z)$ là đầu ra tái tạo. Mô hình tối ưu để $hat{x}$ gần $x$ theo một hàm mất mát phù hợp. Nếu mã $z$ quá rộng và mạng đủ mạnh, mô hình có thể học phép ánh xạ gần như đồng nhất mà không nắm được cấu trúc hữu ích. Nút thắt tạo áp lực nén, dù không đảm bảo tự động rằng mã sẽ có ý nghĩa với mọi mục tiêu.

### 5.2. Hàm mất mát tái tạo

Với dữ liệu liên tục, có thể dùng sai số bình phương trung bình: $L = \frac{1}{n}sum_i(x_i-hat{x}_i)^2$. Với pixel được chuẩn hóa về khoảng 0 đến 1, binary cross-entropy cũng là lựa chọn thường gặp khi xem giá trị pixel như mục tiêu trong khoảng đó. Lựa chọn tốt phụ thuộc dữ liệu và giả định về nhiễu. Mất mát thấp chỉ cho biết đầu ra gần mục tiêu theo phép đo đã chọn, không chứng minh biểu diễn trung gian tốt cho phân loại.

### 5.3. Ba ứng dụng thường gặp

| Ứng dụng | Ý tưởng | Điểm cần lưu ý |
|---|---|---|
| Giảm chiều | Dùng mã $z$ nhỏ thay cho dữ liệu đầu vào lớn | Mã có thể giữ thông tin tái tạo nhưng bỏ thông tin hữu ích cho tác vụ khác |
| Khử nhiễu | Đưa ảnh nhiễu vào, yêu cầu đầu ra gần ảnh sạch | Cần huấn luyện với cặp nhiễu–sạch hoặc cách tạo nhiễu phù hợp |
| Phát hiện bất thường | Đo lỗi tái tạo; mẫu khác dữ liệu quen thuộc có thể có lỗi cao | Cần chọn ngưỡng trên dữ liệu kiểm định, không có ngưỡng phổ quát |

### 5.4. Giảm chiều không phải lúc nào cũng là trực quan hóa

Nếu đầu vào là vector nhiều chiều nhưng mã chỉ có ít giá trị, mã là biểu diễn nén. Ta có thể lưu hoặc dùng mã thay cho đầu vào trong một số bước sau. Tuy nhiên, hai thành phần của mã không mặc nhiên tương ứng với hai ý nghĩa dễ đặt tên. Mô hình cũng có thể bỏ qua chi tiết nhỏ nếu những chi tiết đó ít ảnh hưởng đến mất mát tái tạo.

### 5.5. Khử nhiễu và phát hiện bất thường

Với **denoising autoencoder** (autoencoder khử nhiễu), đầu vào bị làm nhiễu còn mục tiêu là ảnh sạch. Như vậy, mô hình được dạy bỏ qua nhiễu cụ thể thay vì tái tạo cả nhiễu. Với phát hiện bất thường, ta thường huấn luyện chủ yếu trên dữ liệu bình thường, sau đó đo **reconstruction error** (lỗi tái tạo) cho mẫu mới. Mẫu có lỗi cao có thể bất thường, nhưng mô hình mạnh vẫn có thể tái tạo tốt cả một số mẫu lạ.

## 6. Giải thích chi tiết

Điểm đặc biệt của autoencoder là mục tiêu huấn luyện được tạo từ chính dữ liệu đầu vào. Với từng ảnh $x$, mạng tạo $hat{x}$ và giảm khoảng cách giữa hai ảnh. Đây là học không giám sát theo nghĩa không cần nhãn lớp cho mục tiêu tái tạo; dữ liệu vẫn cần được chuẩn bị và chia tập cẩn thận.

Kích thước nút thắt là một lựa chọn thiết kế. Nếu quá lớn, mô hình có thể sao chép đầu vào dễ dàng. Nếu quá nhỏ, ảnh tái tạo mất nét hoặc cấu trúc quan trọng. Kiến trúc sâu hơn không tự đảm bảo tốt hơn; dữ liệu, tiền xử lý, hàm mất mát và cách đánh giá đều quan trọng.

> [!TIP] Xem cả hai
> Khi kiểm tra autoencoder, nhìn song song ảnh đầu vào và ảnh tái tạo. Một con số loss không cho biết mô hình làm mờ nét nào hoặc bỏ sót cấu trúc nào.

Trong khử nhiễu, cần tránh để ảnh nhiễu vô tình trở thành mục tiêu. Khi phát hiện bất thường, ngưỡng phải dựa trên dữ liệu phù hợp với môi trường sử dụng. Nếu dùng cả mẫu bất thường trong huấn luyện, mô hình có thể học tái tạo chúng và làm giảm khả năng phân biệt.

> [!WARNING] Lỗi tái tạo
> Lỗi cao không chứng minh một mẫu là bất thường. Nó cũng có thể xuất hiện do tiền xử lý khác, dữ liệu hỏng, hoặc mẫu bình thường nhưng hiếm. Hãy kiểm tra phân phối lỗi và đánh giá trên tập có nhãn nếu có.

Autoencoder cơ bản cũng có thể tạo mã không ổn định hoặc không dễ diễn giải. Nếu cần sinh dữ liệu mới có cấu trúc, biến thể như **variational autoencoder** (autoencoder biến phân) đưa thêm ràng buộc xác suất vào biểu diễn; đây là chủ đề mở rộng, không phải mô hình trong ví dụ dưới.

## 7. Ví dụ minh họa

Giả sử ta có ảnh chữ số MNIST kích thước 28 × 28. Mỗi ảnh có 784 pixel. Ta nén ảnh thành vector 32 chiều rồi giải mã về 784 giá trị pixel.

1. Chuyển pixel về khoảng 0 đến 1 bằng cách chia cho 255. Việc này giúp đầu ra sigmoid có cùng miền giá trị.
2. Dùng một lớp Dense 32 nút làm bottleneck. Encoder ánh xạ 784 giá trị thành mã ngắn.
3. Dùng decoder để ánh xạ mã thành 784 giá trị và reshape về ảnh 28 × 28.
4. Huấn luyện sao cho đầu ra gần ảnh đầu vào. Cùng tập ảnh được dùng ở hai vị trí: đầu vào và mục tiêu.
5. Sau huấn luyện, mã 32 chiều có thể được dùng như biểu diễn nén. Ảnh tái tạo giúp đánh giá bằng mắt xem mất mát chi tiết đến đâu.

Đây là ví dụ minh họa cách thiết kế, không phải cam kết về chất lượng hay kết quả chạy cụ thể.

```python
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

(x_train, _), (x_test, _) = keras.datasets.mnist.load_data()
x_train = x_train.astype("float32") / 255.0
x_test = x_test.astype("float32") / 255.0
x_train = x_train.reshape((-1, 784))
x_test = x_test.reshape((-1, 784))

inputs = keras.Input(shape=(784,))
encoded = layers.Dense(32, activation="relu")(inputs)
decoded = layers.Dense(784, activation="sigmoid")(encoded)
autoencoder = keras.Model(inputs, decoded)
autoencoder.compile(optimizer="adam", loss="binary_crossentropy")
autoencoder.fit(
    x_train, x_train,
    validation_data=(x_test, x_test),
    epochs=10,
    batch_size=256,
)
```

Số epoch và batch size trong đoạn mã là lựa chọn cấu hình minh họa, không phải số liệu hiệu năng. MNIST được nạp từ API tập dữ liệu Keras. Hai biến nhãn được bỏ qua vì mục tiêu là tái tạo ảnh, không dự đoán lớp.

## 8. Thực hành

Giả sử một nhóm muốn thử autoencoder giảm chiều trên ảnh xám 28 × 28. Hãy tự làm các bước sau:

- [ ] Ghi kích thước vector đầu vào sau khi làm phẳng ảnh.
- [ ] Chọn kích thước bottleneck nhỏ hơn đầu vào và giải thích lý do.
- [ ] Chỉ ra tensor nào dùng làm đầu vào và tensor nào làm mục tiêu huấn luyện.
- [ ] Nêu một cách quan sát ảnh tái tạo và một giới hạn của cách đánh giá đó.
- [ ] Mô tả cách đổi bài toán thành khử nhiễu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ảnh 28 × 28 có 784 giá trị khi làm phẳng. Có thể chọn mã nhỏ hơn, chẳng hạn 32 chiều như ví dụ; đó là lựa chọn cấu hình chứ không phải đáp án duy nhất. Đầu vào là ảnh đã chuẩn hóa, mục tiêu là chính ảnh sạch ban đầu. Có thể hiển thị cạnh nhau ảnh gốc và ảnh tái tạo, nhưng đánh giá bằng mắt không thay thế đo lường trên nhiều mẫu. Để khử nhiễu, đưa phiên bản đã thêm nhiễu vào đầu vào còn giữ ảnh sạch làm mục tiêu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tái tạo với phân loại** — autoencoder cơ bản học tạo lại đầu vào; nó không tự dự đoán nhãn chữ số.
- **Nhầm mã nén với đặc trưng hoàn hảo** — mã phục vụ mục tiêu tái tạo, có thể không tối ưu cho phân loại hoặc diễn giải.
- **Nhầm lỗi cao với bất thường chắc chắn** — lỗi cao chỉ là tín hiệu cần điều tra và so với ngưỡng đã hiệu chỉnh.
- **Nhầm khử nhiễu với làm mờ tùy ý** — mô hình cần học từ đầu vào nhiễu và mục tiêu sạch, nếu không chưa chắc biết loại nhiễu nào cần bỏ.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích encoder, bottleneck và decoder bằng một ví dụ nén rồi giải nén ảnh.
2. Vì sao việc giới hạn bottleneck ảnh hưởng đến thông tin được giữ lại?
3. Hãy mô tả khác biệt giữa tái tạo thông thường và khử nhiễu.
4. Khi dùng lỗi tái tạo để tìm bất thường, vì sao vẫn cần kiểm định ngưỡng?

## 11. Câu hỏi ôn tập

### Câu 1

Autoencoder cơ bản được huấn luyện để làm gì?

A. Tái tạo đầu vào ở đầu ra  
B. Dự đoán nhãn lớp luôn có sẵn  
C. Sinh văn bản từ ảnh đầu vào  
D. Sắp xếp dữ liệu theo thứ tự thời gian  

**Đáp án:** A. **Giải thích:** Mục tiêu tái tạo so sánh đầu ra với đầu vào; các lựa chọn còn lại là tác vụ khác.

### Câu 2

Trong autoencoder, thành phần nào tạo biểu diễn trung gian gọn từ đầu vào?

A. Hàm mất mát  
B. Encoder  
C. Bộ tối ưu  
D. Tập kiểm định  

**Đáp án:** B. **Giải thích:** Encoder ánh xạ đầu vào sang mã trung gian; các lựa chọn khác không thực hiện vai trò mã hóa.

### Câu 3

Trong ví dụ MNIST, nếu ảnh 28 × 28 được làm phẳng, vector đầu vào có bao nhiêu giá trị?

A. 32  
B. 256  
C. 784  
D. 1024  

**Đáp án:** C. **Giải thích:** Tính tay: 28 × 28 = 784 pixel.

### Câu 4

(chọn nhiều) Cách nào phù hợp với autoencoder?

A. Dùng mã trung gian làm biểu diễn nén  
B. Luôn xem lỗi cao là bằng chứng chắc chắn của gian lận  
C. Huấn luyện đầu vào nhiễu với mục tiêu ảnh sạch để khử nhiễu  
D. Đánh giá ảnh tái tạo bên cạnh loss tổng hợp  

**Đáp án:** A, C, D. **Giải thích:** Mã có thể dùng để nén; cặp nhiễu–sạch hỗ trợ khử nhiễu; xem ảnh bổ sung cho loss. Lỗi cao không chứng minh gian lận.

### Câu 5

Đúng hay sai: Autoencoder chỉ cần nhãn lớp chữ số để học tái tạo ảnh MNIST.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mục tiêu tái tạo là chính ảnh đầu vào, nên không cần nhãn lớp.

### Câu 6

Vì sao bottleneck quá rộng có thể làm giảm ích lợi của việc nén?

A. Vì decoder sẽ không thể nhận mã trung gian  
B. Vì mô hình có thể sao chép dữ liệu mà không cần học biểu diễn gọn  
C. Vì hàm mất mát sẽ luôn bằng không  
D. Vì encoder bị buộc phải dự đoán nhãn  

**Đáp án:** B. **Giải thích:** Không gian trung gian rộng làm giảm áp lực nén; loss không mặc nhiên bằng không và kiến trúc vẫn có thể giải mã.

### Câu 7

Nêu quy trình cơ bản để dùng lỗi tái tạo hỗ trợ phát hiện bất thường.

**Đáp án:** Huấn luyện autoencoder chủ yếu trên dữ liệu bình thường, tính lỗi tái tạo cho mẫu mới, rồi so sánh lỗi với ngưỡng được hiệu chỉnh trên dữ liệu phù hợp. Lỗi cao là tín hiệu cần xem xét chứ không phải kết luận chắc chắn.

## 12. Tóm tắt kiến thức

- Autoencoder gồm encoder, bottleneck và decoder; đầu ra được học để gần đầu vào.
- Bottleneck tạo áp lực nén nhưng không đảm bảo mã phù hợp với mọi tác vụ.
- Có thể dùng autoencoder để giảm chiều, khử nhiễu và hỗ trợ phát hiện bất thường.
- Phát hiện bất thường bằng lỗi tái tạo cần dữ liệu hiệu chỉnh và không đưa ra kết luận chắc chắn.
- Ví dụ Keras trên MNIST dùng ảnh làm cả đầu vào lẫn mục tiêu tái tạo.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Autoencoders
- Denoising Autoencoders
- Keras Sequential và Functional API

## 14. Bài học tiếp theo

Tiếp tục với [Dùng mô hình huấn luyện sẵn](./06-dung-mo-hinh-huan-luyen-san.md) để tìm hiểu cách tận dụng biểu diễn và năng lực đã học từ dữ liệu khác.
