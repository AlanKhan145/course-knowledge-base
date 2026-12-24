---
id: "ibm-keras--10"
title: "Mô hình phân loại với Keras"
description: "Xây dựng, biên dịch và đọc đầu ra của mô hình phân loại nhiều lớp bằng Keras."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "classification", "softmax"]
objectives:
  - "Giải thích cách chuẩn bị target cho phân loại nhiều lớp."
  - "Mô tả cấu trúc lớp đầu ra softmax và cách diễn giải xác suất."
  - "Vận dụng Sequential, Dense và to_categorical để dựng mô hình phân loại."
  - "Phân biệt categorical cross-entropy, accuracy và các lựa chọn phù hợp cho hồi quy."
prerequisites:
  - "Mô hình hồi quy với Keras"
assessment: true
---

# Mô hình phân loại với Keras

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách biến nhãn thành dạng phù hợp, dựng và huấn luyện mạng phân loại nhiều lớp với Keras. Bạn cũng sẽ biết cách đọc xác suất dự đoán và phân biệt cấu hình phân loại với hồi quy.

## 1. Tổng quan

Trong hồi quy, mô hình dự đoán một giá trị liên tục như giá hoặc nhiệt độ. Trong phân loại, mô hình chọn một nhãn trong số các lớp đã định nghĩa. Chẳng hạn, một hệ thống có thể phân loại mức độ phù hợp của một chiếc xe thành bốn mức. Mạng nơ-ron vẫn nhận đặc trưng đầu vào và học qua quá trình huấn luyện, nhưng cách biểu diễn target, tầng đầu ra, hàm mất mát và chỉ số đánh giá thay đổi. Đây là bước tiếp theo sau [Mô hình hồi quy với Keras](./02-mo-hinh-hoi-quy-voi-keras.md).

## 2. Mục tiêu học tập

- [ ] Giải thích cách chuẩn bị target cho phân loại nhiều lớp.
- [ ] Mô tả cấu trúc lớp đầu ra softmax và cách diễn giải xác suất.
- [ ] Vận dụng Sequential, Dense và to_categorical để dựng mô hình phân loại.
- [ ] Phân biệt categorical cross-entropy, accuracy và các lựa chọn phù hợp cho hồi quy.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Mô hình hồi quy với Keras](./02-mo-hinh-hoi-quy-voi-keras.md) để nhớ cách tách predictors (các đặc trưng đầu vào) và target (nhãn cần dự đoán), tạo lớp Dense, biên dịch mô hình rồi gọi `.fit()`. Một lớp Dense kết nối mỗi nút với các đầu ra của lớp trước. Dữ liệu đặc trưng phân loại đã được mã hóa thành số, ví dụ bằng one-hot encoding; target cũng cần ở dạng mà hàm mất mát mong đợi.

## 4. Thử đoán trước

1. Nếu có bốn lớp cần dự đoán, tầng cuối nên có bao nhiêu nút?
2. Vì sao bốn điểm số độc lập không luôn thích hợp để biểu diễn bốn khả năng loại trừ nhau?
3. Nếu hai xác suất cao nhất gần nhau, bạn nên hiểu dự đoán thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Nhãn lớp và target

**Classification** (phân loại) là bài toán gán một quan sát vào một hoặc nhiều lớp được quy định. Ví dụ minh họa: giả sử dữ liệu đánh giá xe có các đặc trưng giá, chi phí bảo trì và số chỗ. Target có bốn lớp: `0` là không nên mua, `1` và `2` là các mức trung gian, `3` là rất nên mua. Trong ghi chú khóa học, ví dụ có tám đầu vào sau khi xử lý đặc trưng; con số này thuộc cấu hình minh họa, không phải yêu cầu chung.

Các cột đặc trưng dạng phân loại có thể được chuyển thành vector one-hot. Việc này tách biệt với chuyển đổi target: `to_categorical()` biến mỗi chỉ số lớp thành vector có đúng một vị trí bằng 1. Chẳng hạn, target lớp 2 trong bài toán bốn lớp thành `[0, 0, 1, 0]` (tính theo thứ tự lớp từ 0). Mảng target sau chuyển đổi có hình dạng gồm một hàng cho mỗi mẫu và bốn cột lớp.

### 5.2. Tầng đầu ra và softmax

Tầng cuối có một nút cho mỗi lớp. Với bốn lớp, bốn đầu ra được đưa qua **softmax** (hàm biến điểm số thành phân phối xác suất). Mỗi giá trị nằm trong khoảng 0 đến 1 và tổng các giá trị bằng 1. Lớp có xác suất cao nhất là dự đoán được chọn; các giá trị cũng cho thấy mức độ phân vân tương đối của mô hình.

```text
Đặc trưng xe → Hai lớp ẩn ReLU → Bốn điểm lớp → Softmax → Xác suất 4 lớp
```

| Thành phần | Phân loại bốn lớp | Hồi quy |
|---|---|---|
| Tầng đầu ra | Bốn nút, softmax | Thường một nút, linear |
| Ý nghĩa đầu ra | Xác suất theo lớp | Giá trị liên tục |
| Hàm mất mát thường dùng | categorical cross-entropy | mean squared error |
| Chỉ số dễ hiểu | accuracy | mean absolute error hoặc MSE |

### 5.3. Mã hóa target và hàm mất mát

**One-hot encoding** (mã hóa một-nóng) của target giúp khớp với **categorical cross-entropy** (entropy chéo phân loại). Hàm mất mát này phạt mô hình khi xác suất nó gán cho lớp thật thấp. Nếu target còn là chỉ số nguyên, một cấu hình khác thường dùng là `sparse_categorical_crossentropy`; không kết hợp cách đó với target one-hot. Trong bài này ta theo cách chuyển target bằng `to_categorical()` và dùng `categorical_crossentropy`.

**Accuracy** (độ chính xác phân loại) là tỷ lệ mẫu mà lớp dự đoán trùng lớp thật. Nó dễ diễn giải nhưng không cho biết mô hình sai ở lớp nào và có thể gây hiểu lầm khi các lớp rất mất cân bằng. Vì thế, ứng dụng thực tế đôi khi cần thêm precision, recall hoặc F1-score; không nên coi accuracy là thước đo duy nhất trong mọi tình huống.

### 5.4. Các bước xây dựng

Keras cung cấp API cấp cao. **Sequential** (mô hình tuần tự) phù hợp khi các lớp nối thành một đường thẳng; **Dense** tạo lớp kết nối đầy đủ. Ví dụ dùng hai lớp ẩn, mỗi lớp năm nút, và bốn nút đầu ra như cấu hình trong tài liệu khóa học.

```python
from keras.models import Sequential
from keras.layers import Dense
from keras.utils import to_categorical

X_train và y_train là dữ liệu huấn luyện đã được chuẩn bị.
y_train_encoded = to_categorical(y_train, num_classes=4)

model = Sequential([
    Dense(5, activation="relu", input_shape=(8,)),
    Dense(5, activation="relu"),
    Dense(4, activation="softmax"),
])
model.compile(
    optimizer="adam",
    loss="categorical_crossentropy",
    metrics=["accuracy"],
)
model.fit(X_train, y_train_encoded, epochs=10)
probabilities = model.predict(X_test)
```

`X_train` cần có tám cột trong ví dụ, và `y_train` chứa các chỉ số lớp hợp lệ từ 0 đến 3. `X_test` phải được xử lý cùng cách với dữ liệu huấn luyện. Số epoch trong đoạn mã chỉ minh họa cách truyền tham số; chọn số epoch thực tế cần dựa vào dữ liệu và theo dõi hiệu năng. Adam là optimizer dùng ở đây, nhưng có thể chọn optimizer khác phù hợp.

## 6. Giải thích chi tiết

**ReLU** (đơn vị tuyến tính chỉnh lưu) ở hai lớp ẩn cho phép mạng học quan hệ phi tuyến giữa thuộc tính xe và mức độ phù hợp. Softmax chỉ ở tầng đầu ra vì nhiệm vụ là tạo phân phối giữa các lớp. Nếu dùng sigmoid ở mỗi nút, các đầu ra không buộc phải cộng thành 1; điều đó thường phù hợp hơn cho các nhãn độc lập, không phải một lựa chọn duy nhất trong bốn lớp.

`.predict()` trả về xác suất, không phải nhãn văn bản. Chọn chỉ số lớn nhất ở mỗi hàng rồi ánh xạ về tên lớp. Ví dụ minh họa: `[0.08, 0.12, 0.62, 0.18]` chọn lớp 2 theo argmax. Đây là số giả định để minh họa, không phải kết quả thí nghiệm. Nếu hai xác suất đầu bảng gần nhau, mô hình còn phân vân; xác suất không mặc nhiên là độ tin cậy đã hiệu chuẩn.

> [!TIP] Mẹo
> Kiểm tra số nút tầng cuối bằng số lớp, rồi kiểm tra dạng target có khớp với hàm mất mát hay không. Hai bước này phát hiện sớm nhiều lỗi cấu hình.

> [!WARNING] Cảnh báo
> `to_categorical()` cần chỉ số lớp nguyên không âm và số lớp phải đủ bao phủ nhãn. Nếu nhãn ban đầu là tên hoặc mã không liên tiếp, hãy ánh xạ chúng sang chỉ số hợp lệ trước.

Keras là API cấp cao, thường chạy trên TensorFlow, giúp phát triển nhanh. TensorFlow cho phép kiểm soát chi tiết; PyTorch hỗ trợ GPU và được ưa chuộng trong nghiên cứu học thuật. Cả hai framework có nhiều khái niệm cần làm quen. Keras hỗ trợ Sequential, Functional API và subclassing. “Dense” là loại lớp, không phải kiểu API mô hình ngang hàng với Sequential. Theano và scikit-learn là các thư viện khác.

> [!NOTE] Phân biệt bài toán
> Với hồi quy dự đoán giá cổ phiếu, MSE đo bình phương sai số giữa giá trị thật và dự đoán; MAE đo sai số tuyệt đối trung bình. Accuracy, precision và F1-score dành cho đánh giá phân loại, không phải thước đo trực tiếp cho giá trị liên tục. Một cấu hình hồi quy có thể dùng `loss="mean_squared_error"`, optimizer `adam` và `metrics=["mean_absolute_error"]`.

## 7. Ví dụ minh họa

Giả sử một bộ dữ liệu xe có tám đặc trưng đầu vào và nhãn thuộc bốn lớp từ 0 đến 3. Ta muốn huấn luyện mạng để đưa ra một trong bốn mức khuyến nghị.

1. Tách ma trận đặc trưng `X` và vector nhãn `y`. One-hot encode các đặc trưng dạng danh mục nếu cần; áp dụng cùng phép biến đổi cho tập kiểm tra.
2. Chuyển `y` thành dạng categorical với bốn lớp. Ví dụ nhãn 0 thành `[1, 0, 0, 0]`, nhãn 3 thành `[0, 0, 0, 1]`. Như vậy mỗi hàng thể hiện rõ một lớp đúng.
3. Dựng Sequential gồm Dense(5, relu), Dense(5, relu), Dense(4, softmax). Hai tầng ẩn học biểu diễn từ đặc trưng; tầng cuối tạo một khả năng cho mỗi lớp.
4. Biên dịch với categorical cross-entropy và theo dõi accuracy. Hàm mất mát tối ưu độ phù hợp của phân phối xác suất với nhãn; accuracy giúp đọc tỷ lệ chọn đúng lớp.
5. Gọi `.fit()` với dữ liệu huấn luyện rồi `.predict()` với dữ liệu kiểm tra. Với mỗi hàng đầu ra, chọn vị trí có xác suất lớn nhất và diễn giải lại theo bảng ánh xạ lớp. Nếu xác suất lớp 1 và lớp 2 gần nhau, nên xem đó là trường hợp mô hình còn phân vân, không phải bằng chứng chắc chắn rằng hai nhãn tương đương.

## 8. Thực hành

Tự phác thảo cấu hình cho bài toán dự đoán một trong bốn loại hoa từ dữ liệu đã có bảy đặc trưng số. Nêu dạng target, số nút tầng cuối, activation, loss và metric. Sau đó giải thích cách đọc một hàng đầu ra có xác suất cao nhất ở vị trí thứ ba (đếm vị trí từ 0).

- [ ] Chuyển target chỉ số lớp thành one-hot với bốn lớp.
- [ ] Chọn tầng cuối có bốn nút và softmax.
- [ ] Dùng categorical cross-entropy và theo dõi accuracy.
- [ ] Nêu lớp được chọn khi vị trí có xác suất cao nhất là 2.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Target có thể chuyển bằng `to_categorical(y, num_classes=4)`. Tầng cuối là `Dense(4, activation="softmax")`; dùng `categorical_crossentropy` và `accuracy`. Vị trí thứ ba khi đếm từ 0 là chỉ số 2, nên dự đoán lớp 2. Số đặc trưng là bảy nên input shape của lớp đầu tiên là `(7,)`.
</details>

## 9. Những lỗi thường gặp

- **Nhầm số nút đầu ra với số đặc trưng** — tầng đầu vào phản ánh số đặc trưng; tầng cuối phản ánh số lớp. Ví dụ có tám đặc trưng và bốn lớp thì hai con số khác nhau.
- **Nhầm xác suất với nhãn dự đoán** — `.predict()` trả về vector xác suất; cần chọn chỉ số lớn nhất để lấy lớp theo quy tắc argmax.
- **Nhầm categorical với sparse categorical cross-entropy** — target one-hot dùng categorical; target chỉ số nguyên thường dùng sparse categorical.
- **Nhầm accuracy với hàm mất mát** — accuracy là metric dễ diễn giải; cross-entropy là loss thường được tối ưu trong phân loại nhiều lớp.

## 10. Giải thích bằng lời của bạn

1. Vì sao target bốn lớp có thể được biểu diễn bằng bốn vị trí one-hot?
2. Softmax đảm bảo điều gì về các đầu ra?
3. Khi nào bạn gọi một dự đoán là còn phân vân?
4. Nêu một khác biệt giữa cấu hình phân loại và cấu hình hồi quy trong Keras.

## 11. Câu hỏi ôn tập

### Câu 1

Trong Keras, công cụ nào là API cấp cao giúp mô tả nhanh mô hình học sâu?

A. Keras  
B. CUDA  
C. Scikit-learn  
D. NumPy  

**Đáp án:** A. **Giải thích:** Keras cung cấp API cấp cao để dựng mô hình nhanh. CUDA là nền tảng tính toán GPU; scikit-learn và NumPy có vai trò khác.

### Câu 2

Muốn kiểm soát chi tiết các thành phần mạng nơ-ron tùy chỉnh, lựa chọn nào trong các phương án sau được nhắc đến như một framework cho phép kiểm soát ở mức thấp?

A. Sequential  
B. TensorFlow  
C. `to_categorical`  
D. Accuracy  

**Đáp án:** B. **Giải thích:** TensorFlow có thể cho phép kiểm soát chi tiết kiến trúc. Sequential là kiểu mô hình Keras, `to_categorical` mã hóa nhãn và accuracy là metric.

### Câu 3

Những cách nào sau đây là cách xây mô hình được Keras hỗ trợ? (chọn nhiều)

A. Dense model như một kiểu API riêng biệt  
B. Sequential model  
C. Subclassing model  
D. Functional API  

**Đáp án:** B, C, D. **Giải thích:** Keras hỗ trợ Sequential, subclassing và Functional API. Dense là loại lớp, không phải kiểu API mô hình ngang hàng.

### Câu 4

Với phân loại nhiều lớp loại trừ lẫn nhau, activation nào phù hợp ở tầng đầu ra? Còn hồi quy giá trị thực thường dùng activation nào?

A. Sigmoid cho phân loại; softmax cho hồi quy  
B. ReLU cho phân loại; sigmoid cho hồi quy  
C. Softmax cho phân loại; linear cho hồi quy  
D. Linear cho phân loại; ReLU cho hồi quy  

**Đáp án:** C. **Giải thích:** Softmax tạo phân phối xác suất qua các lớp; linear không giới hạn giá trị dự đoán liên tục trong hồi quy.

### Câu 5

Đúng hay sai: Với target one-hot của bài toán phân loại bốn lớp, có thể dùng tầng cuối bốn nút softmax cùng categorical cross-entropy.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cấu hình này khớp số lớp, cách biểu diễn xác suất và dạng target one-hot.

### Câu 6

Hàm mất mát nào thường phù hợp cho phân loại nhiều lớp khi target đã one-hot?

A. Mean absolute error  
B. Mean squared error  
C. Binary cross-entropy  
D. Categorical cross-entropy  

**Đáp án:** D. **Giải thích:** Categorical cross-entropy so sánh phân phối xác suất dự đoán với nhãn one-hot. MSE thường gắn với hồi quy; binary cross-entropy dành cho nhị phân hoặc nhãn độc lập.

### Câu 7

Giả sử mô hình dự đoán giá cổ phiếu dưới dạng số liên tục. Cấu hình nào phù hợp với hồi quy trong Keras?

A. `loss="binary_crossentropy"`, `metrics=["accuracy"]`  
B. `loss="mean_squared_error"`, `optimizer="adam"`, `metrics=["mean_absolute_error"]`  
C. `loss="categorical_crossentropy"`, `metrics=["precision"]`  
D. `loss="sparse_categorical_crossentropy"`, `metrics=["accuracy"]`  

**Đáp án:** B. **Giải thích:** MSE và MAE đo sai số liên tục, phù hợp với hồi quy; cross-entropy và accuracy thường dành cho phân loại.

### Câu 8

Trong một mô hình phân loại, accuracy biểu thị điều gì?

A. Tỷ lệ dự đoán đúng trên các mẫu được đánh giá  
B. Số tham số được cập nhật trong một epoch  
C. Thời gian cần để huấn luyện mô hình  
D. Mức chênh lệch xác suất của hai lớp đứng đầu  

**Đáp án:** A. **Giải thích:** Accuracy là tỷ lệ nhãn dự đoán trùng nhãn thật. Nó không đo thời gian, số tham số hay khoảng cách riêng giữa hai lớp.

### Câu 9

Vì sao tầng đầu ra softmax của mô hình phân loại bốn lớp có bốn nút, và cần làm gì để biến đầu ra thành nhãn dự đoán?

**Đáp án:** Mỗi nút biểu diễn xác suất của một lớp trong bốn lớp. Chọn chỉ số có xác suất lớn nhất bằng argmax rồi ánh xạ chỉ số đó về tên lớp.
## 12. Tóm tắt kiến thức

- Tách predictors và target; one-hot encode đặc trưng danh mục và chuyển target lớp bằng `to_categorical()` khi dùng categorical cross-entropy.
- Phân loại bốn lớp thường có bốn nút đầu ra softmax, tạo xác suất có tổng bằng 1.
- Sequential, Dense, `.compile()`, `.fit()` và `.predict()` tạo nên luồng xây dựng và sử dụng mô hình Keras.
- Cross-entropy là loss thường dùng cho phân loại; accuracy là metric dễ hiểu nhưng có giới hạn.
- Hồi quy dự đoán giá trị liên tục, thường dùng đầu ra linear, MSE và metric như MAE.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Keras Sequential model
- Softmax function
- Categorical cross-entropy
- Classification metrics

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Mô hình hóa với Keras](./04-on-tap-mo-hinh-hoa-voi-keras.md) để hệ thống hóa cách chọn cấu hình cho các bài toán mô hình hóa.
