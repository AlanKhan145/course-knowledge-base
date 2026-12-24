---
id: "pyai--26"
title: "Dự án dữ liệu tự sinh 2: dự đoán giá nhà"
description: "Tự sinh dữ liệu nhà có kiểm soát, huấn luyện hồi quy tuyến tính và đánh giá giới hạn của mô hình."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "hồi-quy", "dữ-liệu-tự-sinh"]
objectives:
  - "Giải thích vai trò của seed, đặc trưng, nhãn và nhiễu trong dữ liệu nhà tự sinh."
  - "Phân tích tương quan và chia dữ liệu thành tập huấn luyện, tập kiểm tra."
  - "Vận dụng hồi quy tuyến tính để dự đoán giá nhà và tính sai số cơ bản."
  - "Nêu giới hạn khi dùng dữ liệu giả lập để suy luận về nhà ở thực tế."
prerequisites:
  - "NumPy trong tính toán AI"
assessment: true
---

# Dự án dữ liệu tự sinh 2: dự đoán giá nhà

> [!SUMMARY] Tóm tắt nhanh
> Bài này xây dựng một quy trình dự đoán giá nhà từ dữ liệu tự sinh, từ tạo đặc trưng đến kiểm tra sai số. Quy trình giúp hiểu cách mô hình học, đồng thời cho thấy vì sao kết quả trên dữ liệu giả lập không đại diện trực tiếp cho thị trường thật.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Giá nhà thường liên quan đến diện tích và số phòng, nhưng còn chịu ảnh hưởng của vị trí, tình trạng căn nhà, pháp lý và nhiều yếu tố khác. Ta sẽ tạo một bộ dữ liệu nhỏ bằng Python, trong đó có một quy luật giá đơn giản cùng nhiễu ngẫu nhiên. Từ bộ dữ liệu ấy, ta xem tương quan, chia dữ liệu thành hai phần, rồi huấn luyện mô hình hồi quy tuyến tính. Bài này nối việc dùng mảng NumPy với một quy trình học máy có thể kiểm tra được.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của seed, đặc trưng, nhãn và nhiễu trong dữ liệu nhà tự sinh.
- [ ] Phân tích tương quan và chia dữ liệu thành tập huấn luyện, tập kiểm tra.
- [ ] Vận dụng hồi quy tuyến tính để dự đoán giá nhà và tính sai số cơ bản.
- [ ] Nêu giới hạn khi dùng dữ liệu giả lập để suy luận về nhà ở thực tế.

## 3. Kiến thức cần chuẩn bị

Bài trước là [NumPy trong tính toán AI](./01-numpy-trong-tinh-toan-ai.md). Cần nhớ rằng mảng NumPy lưu nhiều giá trị cùng kiểu và cho phép tính toán theo phần tử. Trong học máy, **feature** (đặc trưng) là thông tin đầu vào, còn **target** (nhãn mục tiêu) là giá trị cần dự đoán.

## 4. Thử đoán trước

1. Nếu diện tích tăng trong dữ liệu tạo theo một quy luật cố định, giá được tạo ra sẽ thường thay đổi thế nào?
2. Vì sao cần giữ lại một phần dữ liệu chưa dùng khi huấn luyện?
3. Mô hình có thể chính xác với dữ liệu giả lập nhưng vẫn dự đoán kém giá nhà thật không?

## 5. Kiến thức cốt lõi

### 5.1. Tạo dữ liệu có thể tái lập

Dữ liệu tự sinh cho phép ta luyện quy trình mà không cần tệp giao dịch thật. Ta định nghĩa trước cách diện tích và số phòng đóng góp vào giá, rồi thêm nhiễu để các căn không nằm chính xác trên một đường thẳng.

**Seed** (hạt giống ngẫu nhiên) cố định trạng thái ban đầu của bộ sinh số giả ngẫu nhiên. Cùng seed, cùng mã và cùng môi trường thường cho cùng chuỗi số, thuận tiện khi sửa lỗi hoặc so sánh thay đổi. Seed không làm dữ liệu trở nên đại diện hay đúng với đời thực.

### 5.2. Đặc trưng, nhãn và tương quan

Ta dùng diện tích và số phòng làm đặc trưng; giá là nhãn. **Correlation** (tương quan) mô tả mức độ hai đại lượng biến thiên cùng nhau theo quan hệ tuyến tính. Hệ số gần 1 biểu thị xu hướng cùng tăng mạnh, gần -1 là xu hướng ngược chiều, còn gần 0 là ít quan hệ tuyến tính. Tương quan không chứng minh nguyên nhân, và một hệ số đơn lẻ có thể bỏ qua quan hệ phi tuyến hoặc yếu tố bị thiếu.

### 5.3. Chia dữ liệu trước khi đánh giá

**Training set** (tập huấn luyện) dùng để điều chỉnh mô hình. **Test set** (tập kiểm tra) được giữ lại để ước lượng khả năng dự đoán trên dữ liệu chưa dùng lúc học. Nếu đánh giá trên chính dữ liệu huấn luyện, ta có thể lạc quan quá mức.

| Phần dữ liệu | Dùng để làm gì | Có dùng để khớp mô hình không? |
|---|---|---|
| Tập huấn luyện | Tìm hệ số mô hình | Có |
| Tập kiểm tra | Đo dự đoán sau khi khớp | Không |

### 5.4. Hồi quy tuyến tính và sai số

**Linear regression** (hồi quy tuyến tính) biểu diễn giá dự đoán bằng tổng có trọng số của các đặc trưng và một hệ số chặn: $\hat{y}=b+w_1x_1+w_2x_2$. Ký hiệu $\hat{y}$ là giá dự đoán, còn $y$ là giá được tạo trong dữ liệu. Mô hình chọn hệ số để giảm sai khác giữa dự đoán và nhãn huấn luyện.

Một thước đo dễ hiểu là **mean absolute error** (MAE, sai số tuyệt đối trung bình): $MAE=\frac{1}{n}\sum_{i=1}^{n}|y_i-\hat{y}_i|$. MAE ở cùng đơn vị với giá, nên nếu giá tính bằng nghìn USD thì sai số cũng là nghìn USD. Nó cho biết độ lệch tuyệt đối trung bình, không cho biết mô hình sai theo hướng nào.

```mermaid
flowchart LR
 A["Tạo đặc trưng và giá"] --> B["Xem dữ liệu và tương quan"]
 B --> C["Chia train và test"]
 C --> D["Khớp hồi quy"]
 D --> E["Dự đoán và tính MAE"]
```

## 6. Giải thích chi tiết

Ta sẽ dùng quy ước giá tính bằng nghìn USD. Đây chỉ là đơn vị thuận tiện cho ví dụ, không phải giá thị trường. Quy luật tạo giá có thể gồm phần nền, phần theo diện tích, phần theo số phòng và nhiễu. Nhiễu là dao động được thêm vào để mô phỏng việc các căn có cùng diện tích vẫn có giá khác nhau.

Trong NumPy, `default_rng(seed)` tạo bộ sinh ngẫu nhiên hiện đại. Ta tạo một ma trận đặc trưng gồm hai cột, mỗi hàng là một căn. Khi chia dữ liệu, dùng hoán vị chỉ số có seed để tránh lấy riêng một đoạn có thứ tự. Sau khi khớp mô hình, áp dụng hệ số lên các hàng test và tính MAE.

> [!TIP] Mẹo
> Lưu seed, công thức sinh nhãn và cách chia dữ liệu cùng mã nguồn. Khi kết quả đổi, bạn có thể biết đó là do đổi mô hình hay đổi dữ liệu.

> [!WARNING] Giới hạn
> Dữ liệu giả lập được tạo từ chính quy luật ta đặt ra. Mô hình có thể học tốt quy luật ấy mà không học được ảnh hưởng thật của khu vực, lãi suất, pháp lý hoặc chất lượng xây dựng.

Cũng cần phân biệt tương quan với quan hệ nhân quả. Nếu diện tích và giá cùng tăng trong tập dữ liệu, điều đó chưa chứng minh rằng tăng diện tích là nguyên nhân duy nhất khiến giá tăng. Số phòng còn có thể phụ thuộc vào diện tích, nên hai đặc trưng có thể mang thông tin trùng lặp.

Với dữ liệu ít, một vài điểm nhiễu có thể làm hệ số và MAE thay đổi đáng kể. Tập test nhỏ cũng cho ước lượng không ổn định. Dự án này tập trung vào luồng xử lý; dự án thật cần dữ liệu có nguồn gốc rõ, kiểm tra chất lượng, xử lý đặc trưng phù hợp và đánh giá trên dữ liệu có liên quan đến mục tiêu sử dụng.

## 7. Ví dụ minh họa

Giả sử ta sinh mỗi căn từ diện tích $x_1$, số phòng $x_2$, và quy luật tính tay $y=40+2x_1+8x_2+\epsilon$, trong đó $\epsilon$ là nhiễu. Các con số này chỉ là tham số minh họa do ta đặt, không phải thống kê nhà ở. Ta tạo 120 căn, dùng seed 42, rồi giữ lại một phần làm test.

```python
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

rng = np.random.default_rng(42)
n = 120
area = rng.uniform(40, 180, size=n)
rooms = rng.integers(1, 6, size=n)
noise = rng.normal(0, 15, size=n)
price = 40 + 2 * area + 8 * rooms + noise
X = np.column_stack([area, rooms])

order = rng.permutation(n)
split = int(0.8 * n)
train_idx, test_idx = order[:split], order[split:]
model = LinearRegression().fit(X[train_idx], price[train_idx])
pred = model.predict(X[test_idx])
mae = mean_absolute_error(price[test_idx], pred)
print("MAE:", mae)
```

Bước 1: `area` và `rooms` là đặc trưng; `price` là nhãn. Bước 2: nhiễu làm dữ liệu không hoàn toàn khớp công thức nền. Bước 3: hoán vị chỉ số trước khi tách, để hàng test không chỉ là phần cuối theo thứ tự sinh. Bước 4: `fit` chỉ nhận tập huấn luyện. Bước 5: `predict` tạo dự đoán cho test, còn MAE so sánh chúng với nhãn test. Giá trị được in ra phụ thuộc thư viện và dữ liệu; không cần ghi nhớ một kết quả cụ thể.

Giả sử một dự đoán lệch 10 nghìn USD so với nhãn. Sai số tuyệt đối của trường hợp đó là 10 nghìn USD. MAE gộp độ lệch của mọi căn test bằng trung bình, vì vậy không nên suy ra rằng tất cả dự đoán đều lệch đúng bằng MAE.

## 8. Thực hành

Tự sửa ví dụ để dùng diện tích và số phòng, rồi kiểm tra mối liên hệ với giá. Không cần đưa ra kết luận về thị trường thật.

- [ ] Đổi seed và xác nhận mã vẫn chạy được.
- [ ] Tính ma trận tương quan của diện tích, số phòng và giá bằng `np.corrcoef`.
- [ ] Giữ cách chia train/test cố định và huấn luyện hồi quy tuyến tính.
- [ ] Tính MAE trên tập test và ghi rõ đơn vị.
- [ ] Viết một câu nêu giới hạn của bộ dữ liệu tự sinh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
corr = np.corrcoef(np.column_stack([area, rooms, price]), rowvar=False)
print(corr)

model = LinearRegression().fit(X[train_idx], price[train_idx])
pred = model.predict(X[test_idx])
mae = mean_absolute_error(price[test_idx], pred)
print("MAE theo nghìn USD:", mae)
```

Ma trận có thứ tự biến là diện tích, số phòng, giá; đường chéo chính bằng 1. Hệ số ngoài đường chéo thể hiện tương quan tuyến tính của từng cặp. Cách diễn giải cần thận trọng vì dữ liệu do công thức tự đặt tạo ra. MAE đo độ lệch tuyệt đối trung bình trên test, theo đơn vị nghìn USD.

</details>

## 9. Những lỗi thường gặp

- **Nhầm seed với chất lượng dữ liệu** — seed chỉ giúp lặp lại chuỗi ngẫu nhiên; nó không làm dữ liệu thực tế hơn.
- **Nhầm tương quan với nhân quả** — hai biến cùng thay đổi không đủ để khẳng định biến này gây ra biến kia.
- **Nhầm tập kiểm tra với tập huấn luyện** — dùng test để khớp hệ số khiến đánh giá không còn độc lập.
- **Nhầm MAE với sai số của từng căn** — MAE là trung bình độ lệch tuyệt đối trên nhiều dự đoán.

## 10. Giải thích bằng lời của bạn

1. Vì sao cố định seed hữu ích khi phát triển mô hình?
2. Đâu là đặc trưng và đâu là nhãn trong ví dụ nhà ở?
3. Tại sao không đánh giá cuối cùng trên dữ liệu đã dùng để khớp mô hình?
4. Nêu hai lý do khiến mô hình học từ dữ liệu giả lập có thể không dùng được cho giá nhà thật.

## 11. Câu hỏi ôn tập

### Câu 1

Trong bộ dữ liệu có diện tích, số phòng và giá cần dự đoán, giá đóng vai trò gì?

A. Nhãn mục tiêu cần dự đoán  
B. Seed để tạo số ngẫu nhiên  
C. Tập kiểm tra của mô hình  
D. Hệ số chặn của hồi quy  

**Đáp án:** A. **Giải thích:** Giá là nhãn mô hình cần dự đoán; seed điều khiển ngẫu nhiên, test là một phần dữ liệu và hệ số chặn là tham số mô hình.

### Câu 2

Seed trong bộ sinh số giả ngẫu nhiên chủ yếu giúp ích điều gì?

A. Bảo đảm dữ liệu giống thị trường nhà ở  
B. Tạo lại chuỗi ngẫu nhiên khi giữ thiết lập  
C. Làm giảm MAE trong mọi lần chạy  
D. Loại bỏ nhu cầu kiểm tra dữ liệu  

**Đáp án:** B. **Giải thích:** Seed hỗ trợ tái lập kết quả sinh dữ liệu; nó không đảm bảo tính thực tế, giảm sai số hay thay thế kiểm tra.

### Câu 3

Khi nào nên dùng tập kiểm tra trong quy trình cơ bản?

A. Để sinh nhiễu cho nhãn  
B. Để tìm trực tiếp hệ số hồi quy  
C. Sau khi khớp, để đo khả năng dự đoán  
D. Để thay thế toàn bộ đặc trưng  

**Đáp án:** C. **Giải thích:** Test được giữ ngoài quá trình khớp và dùng đánh giá dự đoán trên dữ liệu chưa dùng khi học.

### Câu 4

Chọn các phát biểu đúng về dữ liệu và đánh giá (chọn nhiều).

A. Nhiễu có thể làm giá không nằm chính xác trên quy luật nền.  
B. Tương quan cao tự nó chứng minh quan hệ nhân quả.  
C. MAE có cùng đơn vị với nhãn giá.  
D. Dữ liệu giả lập luôn đại diện cho mọi khu vực.  

**Đáp án:** A, C. **Giải thích:** Nhiễu tạo dao động quanh quy luật; MAE cùng đơn vị với giá. Tương quan không chứng minh nhân quả và dữ liệu giả lập không bao quát mọi khu vực.

### Câu 5

Đúng hay sai: Nếu MAE thấp trên dữ liệu tự sinh, mô hình chắc chắn dự đoán tốt giá nhà thật.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sai. MAE thấp chỉ phản ánh kết quả trên dữ liệu kiểm tra được tạo theo quy trình ấy, không bảo đảm dữ liệu đại diện cho thị trường.

### Câu 6

Giả sử mô hình dùng cả diện tích và số phòng, nhưng hai đặc trưng có tương quan. Điều đó cho biết chắc chắn điều gì về nguyên nhân giá nhà?

A. Diện tích là nguyên nhân duy nhất làm giá tăng.  
B. Số phòng không thể giúp dự đoán giá.  
C. Giá được xác định hoàn toàn bởi hai đặc trưng.  
D. Chưa thể kết luận nguyên nhân chỉ từ tương quan.  

**Đáp án:** D. **Giải thích:** Tương quan giữa đặc trưng và giá mô tả xu hướng trong dữ liệu, không đủ xác lập quan hệ nhân quả hay loại trừ yếu tố khác.

### Câu 7

Vì sao cần giữ tập kiểm tra ngoài quá trình huấn luyện, và MAE giúp ta hiểu điều gì?

**Đáp án:** Tập kiểm tra cung cấp đánh giá trên các hàng chưa dùng để khớp hệ số, nên giúp tránh chỉ đo mức độ mô hình ghi nhớ tập huấn luyện. MAE là độ lệch tuyệt đối trung bình giữa dự đoán và nhãn, tính cùng đơn vị với giá.

## 12. Tóm tắt kiến thức

- Seed giúp lặp lại quá trình sinh dữ liệu, nhưng không bảo đảm dữ liệu thực tế.
- Diện tích và số phòng có thể làm đặc trưng; giá là nhãn cần dự đoán.
- Chia train/test giúp đánh giá mô hình trên các hàng chưa dùng để khớp.
- Hồi quy tuyến tính kết hợp đặc trưng và hệ số để dự đoán giá.
- MAE diễn giải độ lệch tuyệt đối trung bình theo đơn vị của giá.
- Dữ liệu giả lập hữu ích để học quy trình, nhưng không thay thế dữ liệu thị trường phù hợp.

## 13. Tài liệu tham khảo

- Lập trình Python cho trí tuệ nhân tạo
- NumPy User Guide
- scikit-learn User Guide: Linear Models
- scikit-learn User Guide: Model Evaluation

## 14. Bài học tiếp theo

Tiếp tục với [Dự án dữ liệu tự sinh 3: phân loại chiến dịch tiếp thị](./03-du-an-du-lieu-tu-sinh-3-phan-loai-chien-dich-tiep.md) để so sánh bài toán dự đoán giá liên tục với phân loại nhãn.
