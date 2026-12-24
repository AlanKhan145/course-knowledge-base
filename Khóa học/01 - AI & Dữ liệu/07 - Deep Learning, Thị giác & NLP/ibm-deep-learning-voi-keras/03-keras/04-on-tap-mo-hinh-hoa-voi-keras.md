---
id: "ibm-keras--11"
title: "Ôn tập: Mô hình hóa với Keras"
description: "Hệ thống hóa cách chọn thư viện, chuẩn bị dữ liệu và xây dựng mô hình hồi quy hoặc phân loại bằng Keras."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "regression", "classification"]
objectives:
  - "Giải thích vai trò của TensorFlow, PyTorch và Keras trong quy trình xây dựng mô hình."
  - "So sánh đầu ra, hàm mất mát và cách đánh giá của hồi quy với phân loại nhiều lớp."
  - "Mô tả các bước chuẩn bị dữ liệu, tạo, biên dịch và huấn luyện mô hình Keras."
  - "Chọn cấu hình đầu ra và chỉ số đánh giá phù hợp với một tình huống cụ thể."
prerequisites:
  - "Mô hình phân loại với Keras"
assessment: true
---

# Ôn tập: Mô hình hóa với Keras

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý về thư viện, dữ liệu, kiến trúc và huấn luyện thành một quy trình có thể áp dụng. Nắm được khác biệt giữa hồi quy và phân loại giúp bạn tránh chọn sai tầng đầu ra, hàm mất mát hoặc chỉ số đánh giá.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module giới thiệu ba thư viện học sâu phổ biến là TensorFlow, PyTorch và Keras, sau đó dùng Keras để dựng hai nhóm bài toán cơ bản. Hồi quy dự đoán một giá trị số, chẳng hạn độ bền nén của bê tông từ thành phần vật liệu. Phân loại dự đoán một trong các nhãn, chẳng hạn mức độ phù hợp khi mua xe.

Điểm cốt lõi không phải là nhớ một đoạn mã riêng lẻ. Bạn cần biết dữ liệu nào là đầu vào, nhãn nào là mục tiêu, kiến trúc đầu ra cần biểu diễn điều gì và phép đo nào khớp với mục tiêu đó. Một pipeline thường đi từ chia dữ liệu thành predictors và target, dựng các lớp, biên dịch cấu hình học, gọi `fit()` để huấn luyện rồi dùng `predict()` để suy luận.

Keras là API cấp cao giúp viết các bước này gọn và dễ thử nghiệm. Phía dưới, nó dựa vào backend như TensorFlow để thực hiện tính toán. Khi cần tùy biến sâu hơn, TensorFlow hoặc PyTorch cung cấp nhiều quyền kiểm soát hơn, nhưng đòi hỏi người học làm quen với nhiều chi tiết hơn.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vai trò của TensorFlow, PyTorch và Keras trong quy trình xây dựng mô hình.
- [ ] So sánh đầu ra, hàm mất mát và cách đánh giá của hồi quy với phân loại nhiều lớp.
- [ ] Mô tả các bước chuẩn bị dữ liệu, tạo, biên dịch và huấn luyện mô hình Keras.
- [ ] Chọn cấu hình đầu ra và chỉ số đánh giá phù hợp với một tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Mô hình hồi quy với Keras](./02-mo-hinh-hoi-quy-voi-keras.md): predictors, target, tầng Dense và cấu hình hồi quy.
- [Mô hình phân loại với Keras](./03-mo-hinh-phan-loai-voi-keras.md): mã hóa nhãn, softmax và xác suất dự đoán.
- [Các thư viện học sâu](./01-cac-thu-vien-hoc-sau.md): bối cảnh TensorFlow, PyTorch và Keras.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Thư viện học sâu"] --> B["Keras API cấp cao"]
 B --> C["Dữ liệu: predictors và target"]
 C --> D["Dense Network"]
 D --> E["Hồi quy: giá trị số"]
 D --> F["Phân loại: xác suất lớp"]
 E --> G["MSE và MAE"]
 F --> H["Cross-entropy và accuracy"]
```

Keras cung cấp giao diện để mô tả mô hình, còn backend thực thi phép tính. Với mạng Dense, mỗi nút của một lớp kết nối với các đầu ra của lớp trước. Cùng kiểu lớp ẩn có thể dùng cho nhiều nhiệm vụ, nhưng tầng cuối và mục tiêu huấn luyện phải đổi theo bài toán. Vì vậy, hãy xác định target trước khi chọn cấu hình biên dịch.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Deep learning libraries** (thư viện học sâu) | Công cụ cung cấp API và phép tính để xây dựng, huấn luyện mạng nơ-ron. TensorFlow, PyTorch và Keras là các lựa chọn được nêu trong module; Theano là thư viện từng được dùng nhưng đã ngừng phát triển. | Chọn Keras để dựng mô hình nhanh. |
| **TensorFlow** (thư viện TensorFlow) | Thư viện do Google phát triển, phát hành năm 2015; được dùng trong nghiên cứu và sản phẩm. Có cộng đồng, tài liệu lớn và khả năng kiểm soát chi tiết, nhưng cú pháp có thể khó với người mới. | Tùy biến cách tính trong một mô hình. |
| **PyTorch** (thư viện PyTorch) | Framework dựa trên Torch viết bằng Lua, được viết lại bằng Python; ra mắt năm 2016 và được Meta hỗ trợ, phát triển. Linh hoạt khi biểu diễn phép tính tùy chỉnh, thường được ưa chuộng trong nghiên cứu; vẫn có độ khó ban đầu. | Tạo phép tính riêng trong mô hình. |
| **Keras** (API Keras) | API cấp cao có cú pháp đơn giản, giúp xây và thử nghiệm mô hình nhanh; thường chạy trên nền tảng như TensorFlow. | Ghép các lớp bằng vài lệnh. |
| **Backend** (nền tảng thực thi) | Thư viện bên dưới thực hiện các phép tính mà API cấp cao gọi tới. | TensorFlow có thể là backend của Keras. |
| **Predictors** (đặc trưng đầu vào) | Các biến cung cấp thông tin cho mô hình để dự đoán. | Lượng xi măng, nước và cốt liệu. |
| **Target** (biến mục tiêu) | Giá trị hoặc nhãn mô hình cần dự đoán. | Độ bền nén hoặc mức mua xe. |
| **Dense layer** (lớp kết nối đầy đủ) | Lớp mà mỗi nút kết nối với các đầu ra của lớp trước; mạng gồm các lớp như vậy là Dense Network. | Hai lớp ẩn, mỗi lớp năm nút trong ví dụ hồi quy. |
| **Sequential model** (mô hình tuần tự) | Cách xếp các lớp nối tiếp theo một đường đi đơn giản. | Dùng `Sequential()` rồi thêm `Dense`. |
| **Subclassing model** (mô hình kế thừa lớp) | Cách định nghĩa mô hình bằng việc kế thừa lớp mô hình và tự mô tả hành vi, phù hợp cấu trúc tùy biến. | Tự viết luồng tính toán nhiều nhánh. |
| **Activation function** (hàm kích hoạt) | Hàm biến đổi đầu ra của nút, tạo khả năng biểu diễn phi tuyến hoặc định dạng đầu ra phù hợp. | ReLU ở lớp ẩn; softmax ở đầu ra phân loại. |
| **ReLU** (hàm ReLU) | Hàm kích hoạt thường dùng ở lớp ẩn; giữ giá trị dương và đưa giá trị âm về không. | Dùng cho hai lớp ẩn trong ví dụ. |
| **Linear activation** (kích hoạt tuyến tính) | Đầu ra không bị giới hạn bởi phép biến đổi phi tuyến của tầng cuối; phù hợp dự đoán giá trị thực. | Một nút đầu ra dự đoán độ bền. |
| **Softmax** (hàm softmax) | Chuyển các điểm số đầu ra thành phân phối xác suất trên nhiều lớp, với tổng xác suất bằng một. | Bốn nút tương ứng bốn lớp xe. |
| **One-hot encoding** (mã hóa one-hot) | Biểu diễn giá trị phân loại bằng vector có vị trí đại diện cho lớp. | Target bốn lớp thành vector bốn phần tử. |
| **`to_categorical()`** (chuyển nhãn sang dạng phân loại) | Hàm trong `keras.utils` chuyển nhãn số nguyên thành biểu diễn one-hot để dùng với phân loại nhiều lớp. | Nhãn 0–3 thành vector lớp. |
| **Loss function** (hàm mất mát) | Đo mức sai khác giữa dự đoán và mục tiêu trong quá trình tối ưu. | MSE cho hồi quy; categorical cross-entropy cho phân loại nhiều lớp. |
| **Mean squared error (MSE)** (sai số bình phương trung bình) | Trung bình bình phương sai khác giữa giá trị thật và dự đoán; phù hợp với hồi quy. | Đo sai lệch dự đoán độ bền. |
| **Mean absolute error (MAE)** (sai số tuyệt đối trung bình) | Trung bình độ lớn tuyệt đối của sai khác giữa giá trị thật và dự đoán; có thể dùng làm chỉ số hồi quy. | Theo dõi sai số theo đơn vị target. |
| **Categorical cross-entropy** (cross-entropy phân loại nhiều lớp) | Hàm mất mát so sánh phân phối xác suất dự đoán với nhãn thật của bài toán nhiều lớp. | Dùng khi target đã one-hot. |
| **Accuracy** (độ chính xác phân loại) | Tỷ lệ dự đoán lớp đúng trên tổng số trường hợp được đánh giá. | Đếm số nhãn dự đoán trùng nhãn thật. |
| **Adam** (bộ tối ưu Adam) | Bộ tối ưu cập nhật tham số dựa trên gradient với các điều chỉnh thích ứng; là lựa chọn được dùng trong ví dụ hồi quy. | `optimizer='adam'`. |
| **Epoch** (vòng lặp dữ liệu) | Một lượt mô hình học qua toàn bộ dữ liệu huấn luyện được đưa vào. | Chỉ định số epoch trong `fit()`. |
| **`fit()`** (huấn luyện) | Phương thức dùng dữ liệu để cập nhật tham số mô hình. | `model.fit(X, y)`. |
| **`predict()`** (dự đoán) | Phương thức tạo đầu ra từ dữ liệu đầu vào. | Phân loại trả về điểm/xác suất theo lớp. |
| **Mean absolute error metric** (chỉ số MAE) | Chỉ số báo cáo sai số tuyệt đối trung bình để đánh giá dự đoán số. | `metrics=['mean_absolute_error']`. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Ví dụ minh họa: chọn cấu hình hồi quy.** Nếu mô hình dự đoán độ bền bê tông là một đại lượng liên tục, đầu ra nên có một nút và thường để tuyến tính. MSE đo sai số giữa giá trị số thật và dự đoán; MAE cũng có thể dùng làm chỉ số dễ diễn giải. Cross-entropy và accuracy nhắm tới nhãn lớp, nên cấu hình dùng chúng không khớp mục tiêu hồi quy.

**Ví dụ minh họa: đọc đầu ra phân loại.** Với bốn mức target, dùng bốn nút softmax để biểu diễn xác suất của bốn lớp. Nếu vector xác suất có một phần tử lớn nhất, mô hình chọn lớp tương ứng; các xác suất gần nhau cho thấy phân biệt chưa rõ. ReLU không phải cách chuẩn để tạo phân phối xác suất nhiều lớp, còn sigmoid không đảm bảo tổng xác suất bằng một.

**Ví dụ minh họa: chọn thư viện.** Khi ưu tiên tạo mẫu nhanh, Keras giúp mô tả lớp bằng API gọn. Nếu cần kiểm soát chi tiết kiến trúc hoặc phép tính, TensorFlow hay PyTorch có thể phù hợp hơn. Theano đã ngừng phát triển nên không phải lựa chọn hiện hành trong nhóm công cụ được so sánh.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Predictors** và **target**: predictors là dữ liệu mô hình nhận vào; target là điều mô hình cần học để dự đoán. Với dữ liệu bê tông, thành phần vật liệu là predictors còn độ bền là target.
- Hồi quy và phân loại: hồi quy cho giá trị số liên tục; phân loại chọn nhãn. Không chọn metric chỉ vì tên quen thuộc, hãy xét kiểu target.
- Tầng ẩn và tầng đầu ra: ReLU thường dùng ở tầng ẩn. Tầng cuối hồi quy thường tuyến tính; tầng cuối phân loại nhiều lớp thường softmax.
- MSE và categorical cross-entropy: MSE đo sai số số học; categorical cross-entropy phù hợp phân phối xác suất nhiều lớp.
- **Accuracy** và loss: accuracy là tỷ lệ dự đoán đúng lớp, còn loss là đại lượng tối ưu hóa sai khác. Chỉ nhìn loss không thay cho mọi chỉ số đánh giá.
- Keras và backend: Keras là API cấp cao; TensorFlow có thể là nền tảng thực thi bên dưới. Không nên xem chúng là cùng một vai trò.
- `Sequential` và subclassing: Sequential hợp với các lớp xếp thành chuỗi đơn giản; subclassing hỗ trợ cấu trúc và hành vi tùy biến.
- `predict()` và `fit()`: `fit()` học từ dữ liệu; `predict()` tạo dự đoán sau khi mô hình đã được xây dựng hoặc huấn luyện.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Phát biểu nào mô tả đúng Keras?

A. Keras là API cấp cao giúp tạo mẫu mô hình nhanh và thường chạy trên backend như TensorFlow.  
B. Keras là framework viết lại từ Torch bằng Python và do Meta hỗ trợ chính.  
C. Keras là công cụ chỉ dùng để đánh giá mô hình sau khi huấn luyện.  
D. Keras là thư viện thay thế hoàn toàn cho mọi phép tính của backend.  

**Đáp án:** A. **Giải thích:** Keras cung cấp giao diện cấp cao, gọn để xây mô hình. B mô tả PyTorch; C thu hẹp sai vai trò; D nhầm API với nền tảng thực thi.

### Câu 2

Thư viện nào được phát triển bởi Google, phát hành năm 2015 và có thể cho phép kiểm soát chi tiết mô hình?

A. Theano  
B. TensorFlow  
C. Keras  
D. PyTorch  

**Đáp án:** B. **Giải thích:** TensorFlow gắn với Google và năm phát hành 2015 theo tài liệu khóa học. Keras là API cấp cao; PyTorch ra mắt năm 2016 và dựa trên Torch; Theano đã ngừng phát triển.

### Câu 3

Keras hỗ trợ những cách xây dựng mô hình nào sau đây? (chọn nhiều)

A. Chỉ có Dense Network, không có cách xếp lớp tuần tự.  
B. Sequential model.  
C. Subclassing model.  
D. Mọi mô hình đều bắt buộc mang tên “Keras model”.  

**Đáp án:** B, C. **Giải thích:** Sequential phù hợp các lớp nối tiếp; subclassing cho phép định nghĩa hành vi tùy biến. Dense mô tả kiểu lớp/mạng, không phải cách duy nhất; “Keras model” không phải một kiểu mô hình riêng trong các lựa chọn này.

### Câu 4

Đầu ra phù hợp cho mô hình dự đoán độ bền nén bê tông là gì?

A. Bốn nút softmax, mỗi nút cho một lớp.  
B. Một nút sigmoid để giới hạn độ bền vào khoảng xác suất.  
C. Một nút đầu ra tuyến tính để dự đoán giá trị số.  
D. Một nút ReLU vì mọi target đều là số dương.  

**Đáp án:** C. **Giải thích:** Đây là hồi quy một giá trị thực, nên một đầu ra tuyến tính là lựa chọn phù hợp. Softmax dành cho phân loại nhiều lớp; sigmoid giới hạn đầu ra; ReLU cũng giới hạn đầu ra và không phải lựa chọn mặc định được nêu cho hồi quy.

### Câu 5

Hàm kích hoạt nào phù hợp nhất cho tầng đầu ra của phân loại nhiều lớp với bốn nhãn?

A. Linear  
B. ReLU  
C. Sigmoid  
D. Softmax  

**Đáp án:** D. **Giải thích:** Softmax tạo phân phối xác suất trên các lớp, tổng bằng một. Linear và ReLU không chuẩn hóa thành phân phối; sigmoid xử lý xác suất độc lập và không áp đặt tổng bằng một.

### Câu 6

Một target phân loại có các nhãn số nguyên 0, 1, 2, 3. Hàm nào trong Keras được dùng để chuyển các nhãn này sang biểu diễn one-hot?

A. `to_categorical()` trong `keras.utils`  
B. `fit()` trong `keras.models`  
C. `predict()` trong `keras.layers`  
D. `Dense()` trong `keras.utils`  

**Đáp án:** A. **Giải thích:** `to_categorical()` chuyển nhãn số nguyên thành vector phân loại. `fit()` huấn luyện, `predict()` dự đoán, còn Dense tạo lớp mạng.

### Câu 7

Với target đã mã hóa one-hot cho phân loại nhiều lớp, hàm mất mát nào phù hợp nhất?

A. Mean absolute error  
B. Categorical cross-entropy  
C. Mean squared error  
D. Binary cross-entropy  

**Đáp án:** B. **Giải thích:** Categorical cross-entropy so sánh xác suất dự đoán với nhãn nhiều lớp one-hot. MSE và MAE thường gắn với sai số giá trị số; binary cross-entropy dành cho phân loại nhị phân.

### Câu 8

Giả sử một nhóm dự đoán giá trị cổ phiếu bằng mô hình hồi quy. Chỉ số nào trong các lựa chọn sau phù hợp để đánh giá sai số số học?

A. Accuracy  
B. Precision  
C. Mean squared error (MSE)  
D. F1-score  

**Đáp án:** C. **Giải thích:** MSE đo sai khác bình phương giữa giá trị thật và dự đoán. Accuracy, precision và F1-score đánh giá dự đoán nhãn phân loại.

### Câu 9

Cấu hình biên dịch nào phù hợp với mô hình hồi quy dự đoán một giá trị liên tục?

A. `loss='binary_crossentropy', optimizer='sgd', metrics=['precision']`  
B. `loss='sparse_categorical_crossentropy', optimizer='rmsprop', metrics=['accuracy']`  
C. `loss='categorical_crossentropy', optimizer='adam', metrics=['accuracy']`  
D. `loss='mean_squared_error', optimizer='adam', metrics=['mean_absolute_error']`  

**Đáp án:** D. **Giải thích:** MSE là loss hồi quy, Adam là optimizer được dùng trong ví dụ, MAE là metric hồi quy. Các lựa chọn còn lại dùng loss hoặc metric phân loại.

### Câu 10

Trong phân loại nhiều lớp, đầu ra softmax của một mẫu là `[0.1, 0.6, 0.2, 0.1]`. Mô hình chọn lớp nào theo quy tắc xác suất lớn nhất?

A. Lớp 1  
B. Lớp 2  
C. Lớp 3  
D. Không thể chọn lớp nếu chưa biết optimizer  

**Đáp án:** B. **Giải thích:** Phần tử lớn nhất là 0.6 ở vị trí lớp 1 nếu đánh số từ 0, tức nhãn 1. Optimizer không quyết định cách đọc vector dự đoán sau khi có xác suất.

### Câu 11

Đúng hay sai: Keras là API cấp cao, còn TensorFlow có thể làm backend thực thi cho Keras.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Keras là giao diện xây dựng mô hình và có thể dựa trên TensorFlow để thực hiện phép tính.

### Câu 12

Đúng hay sai: Trong mô hình hồi quy bê tông, tám đặc trưng đầu vào được dùng làm target và độ bền nén là predictor.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tám đặc trưng vật liệu là predictors; độ bền nén là target cần dự đoán.

### Câu 13

Nêu trình tự ngắn gọn để huấn luyện và lấy dự đoán bằng một mô hình Keras kiểu Sequential.

**Đáp án:** Chuẩn bị predictors và target, tạo mô hình Sequential và thêm các lớp, biên dịch với loss và optimizer phù hợp, gọi `fit()` để huấn luyện rồi `predict()` để tạo dự đoán.

### Câu 14

Vì sao Keras thường phù hợp với người mới học hơn khi cần tạo mẫu nhanh, và khi nào TensorFlow hoặc PyTorch có thể hữu ích hơn?

**Đáp án:** Keras che bớt chi tiết kỹ thuật bằng cú pháp cấp cao, giúp xây mô hình nhanh. TensorFlow hoặc PyTorch có thể hữu ích khi cần kiểm soát chi tiết lớp, phép tính hoặc cấu trúc tùy biến.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Keras là API cấp cao, thường dùng cùng backend như TensorFlow; TensorFlow và PyTorch cho phép tùy biến chi tiết hơn.
- Luôn tách dữ liệu thành predictors và target trước khi xây mô hình.
- Mạng Dense kết nối đầy đủ; Sequential xếp lớp theo chuỗi, còn subclassing hỗ trợ định nghĩa tùy biến.
- Hồi quy dự đoán giá trị số, thường dùng đầu ra tuyến tính, MSE và có thể theo dõi MAE.
- Phân loại nhiều lớp dùng nhãn phù hợp, đầu ra softmax, categorical cross-entropy và accuracy.
- `fit()` cập nhật mô hình qua các epoch; `predict()` tạo đầu ra, thường là xác suất theo lớp trong ví dụ phân loại.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học chuyên sâu về CNN, RNN và Transformer (Deep Learning Specialization)).

Tiếp theo, học [Mạng nông và mạng sâu](../04-cac-mo-hinh-hoc-sau/01-mang-nong-va-mang-sau.md) để mở rộng từ cách dựng mô hình với Keras sang vai trò của độ sâu mạng.
