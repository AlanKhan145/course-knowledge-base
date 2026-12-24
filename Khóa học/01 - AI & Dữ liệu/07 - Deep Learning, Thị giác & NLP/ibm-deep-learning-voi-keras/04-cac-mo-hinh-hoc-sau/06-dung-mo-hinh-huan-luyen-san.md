---
id: "ibm-keras--17"
title: "Dùng mô hình huấn luyện sẵn"
description: "Giải thích và vận dụng transfer learning với mô hình Keras đã huấn luyện sẵn, từ tiền xử lý đến fine-tune an toàn."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "transfer-learning", "computer-vision"]
objectives:
  - "Giải thích cách transfer learning tái sử dụng đặc trưng đã học."
  - "So sánh trích xuất đặc trưng với fine-tune mô hình nền."
  - "Liệt kê các bước tiền xử lý và đóng băng lớp phù hợp."
  - "Vận dụng keras.applications để xây dựng bộ phân loại ảnh mới."
prerequisites:
  - "Autoencoder"
assessment: true
---

# Dùng mô hình huấn luyện sẵn

> [!SUMMARY] Tóm tắt nhanh
> Transfer learning giúp bắt đầu một bài toán mới từ mô hình đã học được đặc trưng hữu ích, thay vì huấn luyện mọi trọng số từ đầu. Bài này trình bày cách chọn mô hình nền, tiền xử lý đầu vào, đóng băng lớp và tinh chỉnh có kiểm soát.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một mạng sâu thường cần nhiều dữ liệu và tài nguyên để học từ đầu. Nhưng các lớp đầu của mạng ảnh có thể đã học những mẫu dùng được ở nhiều nhiệm vụ, như cạnh, góc và kết cấu. **Transfer learning** (học chuyển giao) tận dụng kiến thức đó cho một tập dữ liệu hoặc mục tiêu mới. Đây là cách tiếp nối các chủ đề CNN và Keras, đồng thời chuẩn bị tư duy cho dự án phân loại và chú thích ảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích cách transfer learning tái sử dụng đặc trưng đã học.
- [ ] So sánh trích xuất đặc trưng với fine-tune mô hình nền.
- [ ] Liệt kê các bước tiền xử lý và đóng băng lớp phù hợp.
- [ ] Vận dụng keras.applications để xây dựng bộ phân loại ảnh mới.

## 3. Kiến thức cần chuẩn bị

Đọc [Autoencoder](./05-autoencoder.md) để ôn cách mạng nơ-ron mã hóa đầu vào thành biểu diễn. Hai ý cần nhớ: mô hình có các lớp biến đổi dữ liệu thành đặc trưng; khi huấn luyện, trọng số được cập nhật để giảm hàm mất mát. Trong transfer learning, ta thường giữ một phần trọng số có sẵn và chỉ học phần phù hợp với nhiệm vụ mới.

## 4. Thử đoán trước

1. Vì sao một mô hình nhận diện ảnh tổng quát có thể hữu ích khi phân loại một nhóm ảnh mới?
2. Nếu dữ liệu mới ít, nên cập nhật toàn bộ mô hình ngay từ đầu hay thử giữ nguyên phần lớn mô hình trước?
3. Vì sao tiền xử lý đầu vào phải khớp với mô hình nền?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình nền và transfer learning

Mô hình huấn luyện sẵn là mạng đã có trọng số học từ một tập dữ liệu và nhiệm vụ trước đó. **Mô hình nền** (*base model*) cung cấp các lớp biểu diễn đầu vào. Với ảnh, những lớp gần đầu thường phát hiện mẫu cơ bản; những lớp sâu hơn thường kết hợp chúng thành cấu trúc phức tạp hơn.

Transfer learning chuyển phần biểu diễn hữu ích đó sang nhiệm vụ mới. Ví dụ, ta dùng mạng đã học nhận diện nhiều loại vật thể làm nền cho bài toán phân biệt một số loại lá. Mô hình không tự động biết nhãn mới; ta cần gắn một **đầu phân loại** (*classification head*) mới và huấn luyện đầu này bằng nhãn của dữ liệu hiện tại.

### 5.2. Trích xuất đặc trưng và fine-tune

Có hai cách dùng phổ biến:

| Cách dùng | Mô hình nền | Phần được huấn luyện | Khi phù hợp |
|---|---|---|---|
| Trích xuất đặc trưng | Đóng băng các lớp nền | Đầu phân loại mới | Muốn làm điểm bắt đầu đơn giản, nhất là khi dữ liệu mới hạn chế |
| **Fine-tune** (tinh chỉnh) | Mở một số lớp nền sau khi đã huấn luyện đầu mới | Đầu mới và một phần lớp nền | Dữ liệu mới đủ phù hợp để điều chỉnh biểu diễn cho nhiệm vụ |

Trích xuất đặc trưng giữ nguyên kiến thức cũ. Fine-tune cho phép mô hình nền thích nghi hơn, nhưng cũng có thể làm hỏng biểu diễn hữu ích nếu cập nhật quá mạnh. Thực tế thường bắt đầu bằng cách đóng băng nền, sau đó mới cân nhắc mở một vài lớp cuối.

### 5.3. Luồng xây dựng

```mermaid
flowchart LR
A["Ảnh có nhãn mới"] --> B["Tiền xử lý đúng chuẩn"]
B --> C["Mô hình nền đóng băng"]
C --> D["Đặc trưng ảnh"]
D --> E["Đầu phân loại mới"]
E --> F["Huấn luyện đầu mới"]
F --> G["Đánh giá và cân nhắc fine-tune"]
```

### 5.4. Keras Applications

`keras.applications` cung cấp kiến trúc thường dùng cùng trọng số đã huấn luyện sẵn. Chẳng hạn **VGG16** là mạng tích chập có cấu trúc tuần tự; **ResNet50** dùng các kết nối tắt trong kiến trúc residual. Khi chọn, cần kiểm tra kích thước đầu vào, cấu hình trọng số, cách tiền xử lý và giấy phép sử dụng phù hợp với mục đích.

Ta thường khởi tạo mô hình không gồm đầu phân loại gốc bằng `include_top=False`. Khi đó đầu ra là đặc trưng, và ta thêm lớp pooling cùng đầu phân loại cho số lớp mới. `weights="imagenet"` yêu cầu trọng số đã học trên ImageNet nếu bộ trọng số đó được cung cấp trong môi trường cài đặt.

### 5.5. Đóng băng lớp và tiền xử lý

**Đóng băng lớp** nghĩa là đặt lớp không được cập nhật trọng số khi huấn luyện. Trong Keras, có thể đặt `base_model.trainable = False`. Dữ liệu vẫn đi qua các lớp này ở bước lan truyền tiến, nhưng bộ tối ưu không điều chỉnh trọng số của chúng.

Tiền xử lý phải đúng với kiến trúc được chọn. Các hàm `preprocess_input` trong `keras.applications` có thể chuyển đổi kênh màu và thang giá trị theo yêu cầu của mô hình. Không nên giả định mọi mạng đều muốn ảnh RGB có giá trị từ 0 đến 1: một số hàm tiền xử lý dùng quy ước khác. Kích thước ảnh cũng phải tương thích với đầu vào được hỗ trợ.

## 6. Giải thích chi tiết

### Bắt đầu bằng đầu phân loại mới

Khi loại bỏ đầu cũ, mô hình nền trả về các đặc trưng thay vì dự đoán nhãn cũ. Đầu mới nhận các đặc trưng ấy và tạo điểm số cho các lớp mục tiêu. Nếu có $K$ lớp, tầng cuối thường có $K$ đầu ra; cách diễn giải đầu ra phụ thuộc bài toán phân loại nhiều lớp hay đa nhãn.

Đóng băng nền giúp cô lập việc học ban đầu vào đầu phân loại. Điều này có ích khi muốn giảm số trọng số cần cập nhật và tránh làm biến đổi biểu diễn trước khi biết đầu mới có hoạt động hợp lý hay không. Dù vậy, mô hình vẫn cần dữ liệu được chia hợp lý và đánh giá trên dữ liệu chưa dùng để cập nhật trọng số.

### Khi nào fine-tune

Sau khi đầu mới đã học được, có thể mở một số lớp gần cuối của nền. Sau khi đổi thuộc tính `trainable`, cần biên dịch lại mô hình để cấu hình huấn luyện phản ánh thay đổi. Fine-tune thường dùng tốc độ học thấp để tránh bước cập nhật lớn làm lệch trọng số đã học. Theo dõi tập xác thực; nếu khả năng tổng quát hóa xấu đi, hãy xem lại mức mở lớp, tốc độ học và độ phù hợp giữa dữ liệu.

> [!TIP] Mẹo
> Xây dựng đường cơ sở bằng nền đóng băng trước. Ghi lại cấu hình tiền xử lý, kích thước ảnh và lớp được mở để việc so sánh có ý nghĩa.

> [!WARNING] Cảnh báo
> Nếu áp dụng chuẩn hóa sai, đầu vào có thể không còn theo quy ước mà mô hình đã học. Nếu mở quá nhiều lớp với tốc độ học cao, trọng số nền có thể bị cập nhật mạnh và làm giảm chất lượng biểu diễn.

### Tách dữ liệu và giới hạn

Chia dữ liệu huấn luyện, xác thực và kiểm tra trước khi tinh chỉnh để đánh giá không vô tình dùng lại dữ liệu huấn luyện. Tăng cường dữ liệu, nếu dùng, áp dụng cho phần huấn luyện theo cách phù hợp với nhãn. Mô hình nền cũng có giới hạn: dữ liệu mới có thể khác xa dữ liệu trước, nhãn có thể mơ hồ, hoặc đặc trưng cần thiết có thể không được biểu diễn tốt. Khi đó transfer learning không đảm bảo kết quả tốt; cần đánh giá và cân nhắc dữ liệu, kiến trúc hoặc cách huấn luyện khác.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn phân loại ảnh thành ba loại lá. Nhóm có ảnh đã gán nhãn nhưng chưa muốn huấn luyện mạng sâu từ đầu. Ta dùng VGG16 làm nền và thêm đầu phân loại ba lớp.

1. Chọn ảnh đầu vào có kích thước được VGG16 hỗ trợ, thống nhất cách đọc ảnh và nhãn.
2. Dùng `keras.applications.vgg16.preprocess_input` cho ảnh. Không tự thay bằng phép chia cho 255 nếu chưa xác nhận quy ước tương đương.
3. Tải VGG16 với trọng số có sẵn và `include_top=False`. Đặt `trainable=False` để đóng băng nền.
4. Thêm global average pooling, rồi Dense có ba đầu ra. Dùng softmax nếu mỗi ảnh thuộc đúng một trong ba loại.
5. Biên dịch và huấn luyện mô hình trên tập huấn luyện, theo dõi tập xác thực.
6. Nếu cần thích nghi thêm và dữ liệu cho phép, mở một số lớp cuối, biên dịch lại với tốc độ học thấp, rồi đánh giá lại.

```python
import keras
from keras import layers
from keras.applications import VGG16
from keras.applications.vgg16 import preprocess_input

base = VGG16(weights="imagenet", include_top=False,
             input_shape=(224, 224, 3))
base.trainable = False

inputs = keras.Input(shape=(224, 224, 3))
x = layers.Lambda(preprocess_input)(inputs)
x = base(x, training=False)
x = layers.GlobalAveragePooling2D()(x)
outputs = layers.Dense(3, activation="softmax")(x)
model = keras.Model(inputs, outputs)
model.compile(optimizer="adam", loss="sparse_categorical_crossentropy",
              metrics=["accuracy"])
```

Kích thước trong ví dụ là lựa chọn cấu hình minh họa, cần kiểm tra khả năng hỗ trợ của phiên bản thư viện. Nhãn nguyên dạng số nguyên tương thích với `sparse_categorical_crossentropy`; nếu nhãn được mã hóa one-hot thì chọn hàm mất mát tương ứng. Lớp Lambda minh họa đặt tiền xử lý trong mô hình; trong một pipeline khác, có thể xử lý trước, miễn là quy ước đầu vào nhất quán.

## 8. Thực hành

Tạo kế hoạch cho bộ phân loại ảnh hai lớp bằng ResNet50. Chưa cần chạy mã; hãy viết ra lựa chọn và lý do.

- [ ] Chọn cách khởi tạo ResNet50 không dùng đầu phân loại gốc.
- [ ] Nêu hàm tiền xử lý cần ghép với ResNet50.
- [ ] Mô tả đầu phân loại mới và số đầu ra.
- [ ] Giải thích vì sao ban đầu đóng băng nền.
- [ ] Nêu điều kiện để thử fine-tune và một cách giảm rủi ro.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng `ResNet50(weights="imagenet", include_top=False, ...)` với kích thước đầu vào hợp lệ. Tiền xử lý bằng `keras.applications.resnet50.preprocess_input`. Thêm global average pooling và Dense hai đầu ra; với bài toán mỗi ảnh thuộc một trong hai lớp, có thể dùng softmax. Ban đầu đóng băng nền để huấn luyện riêng đầu mới. Nếu kết quả xác thực cho thấy cần thích nghi thêm và dữ liệu phù hợp, mở một số lớp cuối, biên dịch lại và dùng tốc độ học thấp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đóng băng với bỏ qua lớp** — lớp đóng băng vẫn biến đổi đầu vào và tạo đặc trưng; chỉ trọng số không được cập nhật.
- **Nhầm fine-tune với huấn luyện lại từ đầu** — fine-tune bắt đầu từ trọng số có sẵn và chỉ mở một phần hoặc toàn bộ lớp để cập nhật.
- **Nhầm tiền xử lý chung với tiền xử lý đúng mô hình** — kiểm tra hàm gắn với kiến trúc cụ thể, thay vì áp cùng một chuẩn hóa cho mọi mạng.
- **Nhầm đầu phân loại cũ với nhãn mới** — khi bỏ đầu gốc, phải tạo đầu mới có số đầu ra và hàm kích hoạt phù hợp nhiệm vụ.

## 10. Giải thích bằng lời của bạn

1. Transfer learning tiết kiệm điều gì và kiến thức nào được chuyển sang?
2. Vì sao trích xuất đặc trưng là bước khởi đầu hợp lý?
3. Khi nào bạn sẽ thử fine-tune một vài lớp cuối?
4. Nếu tiền xử lý không khớp mô hình nền, điều gì có thể xảy ra?

## 11. Câu hỏi ôn tập

### Câu 1

Transfer learning trong phân loại ảnh mô tả điều gì?

A. Dùng đặc trưng của mô hình đã học cho nhiệm vụ mới và huấn luyện đầu phù hợp  
B. Tạo nhãn mới bằng cách đổi tên trọng số của mô hình  
C. Luôn xóa mọi lớp cũ rồi khởi tạo lại toàn bộ trọng số  
D. Chỉ sao chép ảnh từ tập huấn luyện sang tập kiểm tra  

**Đáp án:** A. **Giải thích:** Mô hình nền cung cấp biểu diễn đã học; đầu mới được điều chỉnh cho nhãn mới. Các lựa chọn khác không mô tả học chuyển giao.

### Câu 2

Khi mới bắt đầu trích xuất đặc trưng, đặt `base_model.trainable = False` có tác dụng gì?

A. Xóa các lớp nền khỏi đồ thị tính toán  
B. Giữ trọng số nền cố định trong khi huấn luyện phần mới  
C. Tắt mọi phép tính lan truyền tiến trong mô hình  
D. Tự động chọn hàm mất mát theo dữ liệu  

**Đáp án:** B. **Giải thích:** Lớp nền vẫn xử lý đầu vào, nhưng trọng số không được cập nhật. Các lựa chọn còn lại không phải tác dụng của thuộc tính này.

### Câu 3

Điều nào cần làm khi fine-tune sau giai đoạn đóng băng nền?

A. Bỏ dữ liệu xác thực vì trọng số đã có sẵn  
B. Giữ tốc độ học cao để trọng số nền đổi nhanh  
C. Mở có chọn lọc lớp cần cập nhật, biên dịch lại và theo dõi xác thực  
D. Thay tiền xử lý bằng một quy tắc bất kỳ  

**Đáp án:** C. **Giải thích:** Sau khi đổi khả năng huấn luyện, cần biên dịch lại; cập nhật có kiểm soát và theo dõi xác thực giúp đánh giá rủi ro.

### Câu 4

Chọn các phát biểu đúng về tiền xử lý ảnh với `keras.applications` (chọn nhiều).

A. Mọi kiến trúc đều bắt buộc dùng một phép chia ảnh giống nhau  
B. Hàm tiền xử lý có thể khác nhau theo kiến trúc  
C. Kích thước đầu vào không cần quan tâm nếu dùng trọng số có sẵn  
D. Cần giữ quy ước tiền xử lý nhất quán giữa huấn luyện và suy luận  

**Đáp án:** B, D. **Giải thích:** Quy ước xử lý phụ thuộc mô hình và phải nhất quán khi dùng. Không thể mặc định một phép chuẩn hóa chung hoặc bỏ qua kích thước đầu vào.

### Câu 5

Đúng hay sai: Đóng băng mô hình nền có nghĩa là ảnh không đi qua các lớp nền.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ảnh vẫn đi qua nền để tạo đặc trưng; chỉ trọng số của nền không được cập nhật.

### Câu 6

Một mạng VGG16 bỏ đầu phân loại gốc trả về đặc trưng. Muốn phân loại ảnh vào ba lớp mới, cần làm gì ở mức khái quát?

A. Chỉ đổi tên ba lớp trong đầu cũ  
B. Thêm đầu phân loại mới có đầu ra phù hợp, tiền xử lý đúng và huấn luyện với nhãn mới  
C. Xóa toàn bộ lớp tích chập rồi chỉ giữ đầu cũ  
D. Đưa nhãn vào hàm tiền xử lý ảnh  

**Đáp án:** B. **Giải thích:** Mô hình nền cung cấp đặc trưng; đầu mới ánh xạ chúng sang nhãn hiện tại và cần được huấn luyện bằng dữ liệu có nhãn.

### Câu 7

Vì sao thường nên thử đóng băng nền trước khi fine-tune?

**Đáp án:** Cách này cho phép huấn luyện đầu mới trên biểu diễn có sẵn trước. Sau đó có thể đánh giá xem việc mở một số lớp nền có giúp thích nghi với dữ liệu mới hay không.

## 12. Tóm tắt kiến thức

- Transfer learning tái sử dụng biểu diễn đã học để giải quyết nhiệm vụ mới.
- Trích xuất đặc trưng giữ nền đóng băng; fine-tune mở một phần nền để cập nhật.
- `keras.applications` cung cấp kiến trúc như VGG16 và ResNet50 cùng trọng số có sẵn.
- Tiền xử lý và kích thước đầu vào phải phù hợp kiến trúc, nhất quán trong huấn luyện và suy luận.
- Tạo đầu phân loại mới, theo dõi xác thực và fine-tune có kiểm soát.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Keras Applications
- Transfer learning và fine-tuning
- VGG16
- ResNet

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Các mô hình học sâu](./07-on-tap-cac-mo-hinh-hoc-sau.md) để hệ thống hóa cách chọn và sử dụng các họ mô hình đã học.
