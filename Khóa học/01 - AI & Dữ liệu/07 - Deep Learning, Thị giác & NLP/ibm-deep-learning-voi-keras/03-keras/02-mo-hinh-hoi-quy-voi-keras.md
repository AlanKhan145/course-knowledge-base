---
id: "ibm-keras--09"
title: "Mô hình hồi quy với Keras"
description: "Bạn sẽ chuẩn bị dữ liệu, xây dựng, huấn luyện và dùng một mạng nơ-ron Keras cho bài toán hồi quy."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "hoi-quy", "xay-dung-mo-hinh"]
objectives:
  - "Giải thích cách tách predictors và target cho bài toán hồi quy."
  - "Mô tả kiến trúc Dense Network phù hợp với dữ liệu có tám đặc trưng."
  - "Vận dụng Sequential và Dense để xây dựng mô hình hồi quy bằng Keras."
  - "Liệt kê vai trò của mean_squared_error, Adam, fit và predict."
prerequisites:
  - "Các thư viện học sâu"
assessment: true
---

# Mô hình hồi quy với Keras
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách biến dữ liệu có đầu vào dạng số thành dự đoán số bằng một mạng Keras. Bạn sẽ đi từ tách dữ liệu đến thiết kế lớp, biên dịch, huấn luyện và dự đoán.

## 1. Tổng quan
Hồi quy là cách mô hình dự đoán một đại lượng số, chẳng hạn độ bền nén của bê tông. Đầu vào có thể gồm nhiều thành phần vật liệu, còn đầu ra là một giá trị cần ước lượng. Trong khóa học, bài này chuyển từ việc tìm hiểu thư viện sang sử dụng Keras để dựng một mô hình cụ thể. Trọng tâm là hiểu vai trò của từng bước, thay vì chỉ ghi nhớ cú pháp.

## 2. Mục tiêu học tập
- [ ] Giải thích cách tách predictors và target cho bài toán hồi quy.
- [ ] Mô tả kiến trúc Dense Network phù hợp với dữ liệu có tám đặc trưng.
- [ ] Vận dụng Sequential và Dense để xây dựng mô hình hồi quy bằng Keras.
- [ ] Liệt kê vai trò của mean_squared_error, Adam, fit và predict.

## 3. Kiến thức cần chuẩn bị
Đọc trước [Các thư viện học sâu](./01-cac-thu-vien-hoc-sau.md). Hãy nhớ rằng dữ liệu đầu vào được biểu diễn bằng các đặc trưng, còn giá trị mô hình cần dự đoán được gọi là nhãn hoặc mục tiêu. Một lớp mạng nhận đầu ra từ lớp trước và biến đổi nó bằng các trọng số đã học.

## 4. Thử đoán trước
1. Nếu mỗi mẫu bê tông có tám thông tin đầu vào, hình dạng đầu vào của một mẫu là gì?
2. Vì sao lớp cuối của mô hình hồi quy thường chỉ có một nút?
3. Khi nào ta gọi predict thay vì fit?

## 5. Kiến thức cốt lõi

### 5.1. Tách dữ liệu đầu vào và mục tiêu
**Predictor** (đặc trưng dự đoán) là thông tin dùng làm đầu vào. **Target** (biến mục tiêu) là giá trị mô hình cần học cách dự đoán. Với dữ liệu bê tông, các thành phần vật liệu như cement, water và aggregate là một phần trong tám đặc trưng; độ bền nén là đầu ra duy nhất.

Có thể hình dung bảng dữ liệu như sau: mỗi hàng là một mẫu, các cột đặc trưng tạo thành ma trận $X$, còn cột độ bền tạo thành vector $y$. Mô hình học ánh xạ từ $X$ sang $y$. Tách nhầm cột mục tiêu vào đầu vào sẽ khiến việc đánh giá không còn phản ánh dự đoán thực tế.

### 5.2. Mạng Dense cho hồi quy
**Dense layer** (lớp kết nối đầy đủ) nối mỗi nút của lớp hiện tại với tất cả nút của lớp kế tiếp. Một mạng gồm các lớp Dense được gọi là **Dense Network** (mạng kết nối đầy đủ). Với tám đặc trưng, kiến trúc ví dụ có hai lớp ẩn, mỗi lớp năm nút, và lớp đầu ra một nút.

```mermaid
flowchart LR
A["8 đặc trưng"] --> B["Dense 5 nút, ReLU"]
B --> C["Dense 5 nút, ReLU"]
C --> D["1 giá trị độ bền"]
```

**Activation function** (hàm kích hoạt) ReLU tạo khả năng biểu diễn quan hệ phi tuyến trong hai lớp ẩn. Lớp đầu ra không đặt hàm kích hoạt trong ví dụ này để có thể trả về giá trị số liên tục.

| Thành phần | Cấu hình ví dụ | Vai trò |
|---|---:|---|
| Đầu vào | 8 đặc trưng | Mô tả thành phần vật liệu |
| Lớp ẩn thứ nhất | 5 nút, ReLU | Học tổ hợp đặc trưng |
| Lớp ẩn thứ hai | 5 nút, ReLU | Biến đổi biểu diễn đã học |
| Đầu ra | 1 nút, không kích hoạt | Dự đoán độ bền nén |

### 5.3. Tạo mô hình bằng Keras
**Sequential** (mô hình tuần tự) biểu diễn các lớp nối tiếp theo một thứ tự. Ta thêm lớp bằng `.add(Dense(...))`. `input_shape=(8,)` báo rằng mỗi mẫu có tám giá trị đầu vào. Trong các phiên bản Keras hiện hành, cách tương đương và thường được khuyến nghị là khai báo `keras.Input(shape=(8,))` trước lớp Dense; cả hai đều diễn đạt cùng hình dạng đầu vào.

```python
from keras.models import Sequential
from keras.layers import Dense

model = Sequential()
model.add(Dense(5, activation="relu", input_shape=(8,)))
model.add(Dense(5, activation="relu"))
model.add(Dense(1))
```

### 5.4. Biên dịch, huấn luyện và dự đoán
**Loss function** (hàm mất mát) đo mức chênh giữa dự đoán và mục tiêu. `mean_squared_error` (sai số bình phương trung bình, MSE) bình phương sai số từng mẫu rồi lấy trung bình. Mô hình được tối ưu để giảm đại lượng này.

**Adam** là một thuật toán tối ưu hóa dựa trên gradient, điều chỉnh bước cập nhật tham số theo thông tin gradient tích lũy. Adam vẫn có learning rate; không nên hiểu rằng người dùng không cần chọn hoặc rằng thuật toán luôn tốt hơn mọi cách gradient descent. Keras cung cấp giá trị mặc định, nhưng learning rate có thể được cấu hình.

`fit()` dùng dữ liệu huấn luyện để cập nhật trọng số. `predict()` áp dụng trọng số đã học lên đầu vào để tạo dự đoán. Hai thao tác có mục đích khác nhau.

## 6. Giải thích chi tiết
Mạng không nhận trực tiếp ý nghĩa “xi măng” hay “nước”; nó nhận các con số được đặt ở vị trí cột nhất quán. Vì vậy, lúc dự đoán, thứ tự và cách tiền xử lý đặc trưng phải giống lúc huấn luyện. Nếu dữ liệu có đơn vị hoặc thang đo rất khác nhau, chuẩn hóa có thể giúp quá trình học ổn định hơn, dù ví dụ tối giản ở đây chưa trình bày bước đó.

MSE phạt sai số lớn mạnh hơn sai số nhỏ do bình phương. Tính tay: nếu hai dự đoán lệch mục tiêu lần lượt 2 và 4 đơn vị, MSE là $(2^2+4^2)/2=10$. MSE có đơn vị bình phương của đại lượng mục tiêu, nên khi diễn giải trực tiếp độ lệch, người ta có thể xem thêm căn bậc hai của nó.

> [!TIP] Mẹo
> Kiểm tra số cột của $X$ trước khi tạo lớp đầu tiên. Số này phải khớp với số đặc trưng mà mỗi mẫu cung cấp.

> [!WARNING] Cảnh báo
> Không dùng tập kiểm tra để cập nhật trọng số bằng fit nếu mục tiêu là đánh giá khả năng tổng quát hóa. Hãy giữ riêng dữ liệu đánh giá; nếu không, kết quả dễ quá lạc quan.

> [!NOTE] Lưu ý về Adam
> Adam thường giúp tối ưu thuận tiện nhờ điều chỉnh bước cập nhật, nhưng vẫn có siêu tham số và không bảo đảm tìm được mô hình tốt. Kết quả còn phụ thuộc dữ liệu, kiến trúc và cách huấn luyện.

## 7. Ví dụ minh họa
Giả sử một nhóm kỹ sư muốn ước lượng độ bền nén từ tám đặc trưng thành phần của từng mẫu bê tông.

1. Họ đặt tám cột đầu vào vào $X$ và cột độ bền đo được vào $y$. Lý do: mô hình phải học quan hệ từ thành phần tới độ bền.
2. Họ tạo mạng với Dense(5, ReLU), Dense(5, ReLU), rồi Dense(1). Hai lớp ẩn có thể phối hợp đặc trưng; nút đầu ra phát ra một số liên tục.
3. Họ biên dịch với MSE và Adam. MSE cho biết sai số dự đoán theo mục tiêu; Adam cập nhật trọng số để giảm mất mát.
4. Họ gọi `fit(X_train, y_train)` để học từ mẫu huấn luyện, sau đó gọi `predict(X_new)` với dữ liệu có cùng tám cột. Bước dự đoán không tự huấn luyện lại mô hình.

## 8. Thực hành
Hãy phác thảo mô hình dự đoán một giá trị số từ tám đặc trưng. Viết các bước bằng lời hoặc mã, rồi tự kiểm tra:

- [ ] Tách dữ liệu thành $X$ và $y$.
- [ ] Tạo hai lớp ẩn, mỗi lớp năm nút, dùng ReLU.
- [ ] Thêm một nút đầu ra không chỉ định activation.
- [ ] Chọn MSE và Adam khi biên dịch.
- [ ] Phân biệt bước huấn luyện với bước dự đoán.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
from keras.models import Sequential
from keras.layers import Dense

model = Sequential()
model.add(Dense(5, activation="relu", input_shape=(8,)))
model.add(Dense(5, activation="relu"))
model.add(Dense(1))
model.compile(optimizer="adam", loss="mean_squared_error")
model.fit(X_train, y_train)
predictions = model.predict(X_new)
```

Ở đây `X_train`, `y_train` và `X_new` là dữ liệu đã được chuẩn bị trước. `fit` học trọng số; `predict` trả dự đoán cho đầu vào mới.
</details>

## 9. Những lỗi thường gặp
- **Nhầm predictor với target** — predictor là đầu vào, target là giá trị cần dự đoán.
- **Nhầm số nút đầu ra với số đặc trưng** — một mục tiêu độ bền dạng số cần một nút đầu ra, dù có tám đặc trưng.
- **Nhầm fit với predict** — fit cập nhật trọng số bằng dữ liệu và mục tiêu; predict chỉ tạo đầu ra từ trọng số hiện có.
- **Nhầm Adam với việc bỏ qua learning rate** — Adam tự điều chỉnh cập nhật theo gradient nhưng vẫn có learning rate.

## 10. Giải thích bằng lời của bạn
1. Vì sao phải tách cột mục tiêu khỏi các đặc trưng đầu vào?
2. Một Dense layer làm gì với đầu ra của lớp trước?
3. MSE đánh giá sai số như thế nào và vì sao sai số lớn bị ảnh hưởng mạnh?
4. Hãy giải thích khác nhau giữa fit và predict bằng ví dụ bê tông.

## 11. Câu hỏi ôn tập

### Câu 1
Một mẫu dữ liệu dùng tám đặc trưng để dự đoán độ bền nén. Hình dạng đầu vào phù hợp là gì?

A. `(8,)`  
B. `(1,)`  
C. `(5,)`  
D. `(2,)`  

**Đáp án:** A. **Giải thích:** Mỗi mẫu chứa tám giá trị đầu vào; năm là số nút lớp ẩn trong ví dụ, không phải số đặc trưng.

### Câu 2
Trong hồi quy độ bền nén, vai trò phù hợp của lớp đầu ra là gì?

A. Tám nút để giữ từng đặc trưng đầu vào  
B. Một nút để tạo một giá trị độ bền dự đoán  
C. Năm nút để thay thế lớp ẩn cuối  
D. Không có nút vì hồi quy không cần đầu ra  

**Đáp án:** B. **Giải thích:** Bài toán có một đại lượng mục tiêu liên tục nên ví dụ dùng một nút đầu ra.

### Câu 3
Trong Keras, lời gọi nào dùng để huấn luyện mô hình trên dữ liệu có mục tiêu?

A. `predict()`  
B. `Dense()`  
C. `fit()`  
D. `Sequential()`  

**Đáp án:** C. **Giải thích:** `fit()` cập nhật trọng số dựa trên dữ liệu huấn luyện; `predict()` tạo dự đoán.

### Câu 4
(chọn nhiều) Những mô tả nào đúng về ví dụ mạng hồi quy Keras?

A. Mạng có hai lớp ẩn, mỗi lớp năm nút.  
B. Lớp đầu ra cần tám nút vì đầu vào có tám đặc trưng.  
C. MSE là hàm mất mát có thể dùng cho hồi quy.  
D. Adam là tên của lớp đầu ra một nút.  

**Đáp án:** A, C. **Giải thích:** Kiến trúc có hai lớp ẩn năm nút và MSE đo sai số hồi quy; số nút đầu ra theo số mục tiêu, còn Adam là bộ tối ưu.

### Câu 5
Đúng hay sai: Adam là thuật toán tối ưu hóa dựa trên gradient và luôn khiến người dùng không cần quan tâm đến learning rate.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Adam dựa trên gradient nhưng vẫn có learning rate; giá trị mặc định không có nghĩa là siêu tham số này không tồn tại.

### Câu 6
Nếu sai số dự đoán của hai mẫu lần lượt là 2 và 4 đơn vị, MSE tính tay bằng bao nhiêu?

A. 6  
B. 8  
C. 10  
D. 12  

**Đáp án:** C. **Giải thích:** Bình phương sai số được 4 và 16; trung bình là 10.

### Câu 7
Vì sao lớp đầu ra của ví dụ hồi quy không chỉ định activation?

**Đáp án:** Vì mục tiêu là một giá trị số liên tục, lớp đầu ra tuyến tính có thể biểu diễn giá trị dự đoán mà không bị giới hạn bởi hàm kích hoạt như ReLU.

## 12. Tóm tắt kiến thức
- Tách dữ liệu thành đặc trưng đầu vào $X$ và mục tiêu $y$.
- Mạng ví dụ có tám đầu vào, hai lớp ẩn năm nút dùng ReLU, và một nút đầu ra.
- Sequential và Dense giúp mô tả các lớp nối tiếp trong Keras.
- MSE đo sai số bình phương trung bình; Adam tối ưu trọng số nhưng vẫn có learning rate.
- `fit()` huấn luyện, còn `predict()` tạo dự đoán từ mô hình đã học.

## 13. Tài liệu tham khảo
- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Keras Sequential Model
- Mean Squared Error
- Adam: A Method for Stochastic Optimization

## 14. Bài học tiếp theo
Tiếp tục với [Mô hình phân loại với Keras](./03-mo-hinh-phan-loai-voi-keras.md) để thấy cách thiết kế đầu ra và hàm mất mát thay đổi khi mục tiêu là một lớp thay vì một giá trị liên tục.
