---
id: "ds-ml--18"
title: "Phân tích thành phần chính (PCA) từng bước"
description: "Giải thích và vận dụng sáu bước PCA để giảm số chiều, đọc phương sai được giữ lại và tránh rò rỉ dữ liệu."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "giam-chieu", "pca"]
objectives:
  - "Giải thích vai trò của chuẩn hóa, ma trận hiệp phương sai và eigenvector trong PCA."
  - "Mô tả đúng sáu bước biến đổi dữ liệu bằng PCA."
  - "Tính tỷ lệ phương sai giải thích và chọn số thành phần phù hợp."
  - "Vận dụng PCA bằng scikit-learn trong quy trình tránh rò rỉ dữ liệu."
prerequisites:
  - "Giảm chiều: chọn và trích xuất đặc trưng"
assessment: true
---

# Phân tích thành phần chính (PCA) từng bước

> [!SUMMARY] Tóm tắt nhanh
> PCA biến nhiều đặc trưng có tương quan thành một số trục mới giữ phần lớn biến thiên của dữ liệu. Bài này đi từ chuẩn hóa đến chiếu dữ liệu, đồng thời chỉ ra cách chọn số trục và những giới hạn cần kiểm tra.

## 1. Tổng quan

Một bảng dữ liệu có thể chứa nhiều cột đo những khía cạnh gần giống nhau, khiến việc trực quan hóa và huấn luyện mô hình trở nên nặng nề. Phân tích thành phần chính, viết tắt PCA, tạo các trục mới để biểu diễn dữ liệu bằng ít chiều hơn. Đây là kỹ thuật trích xuất đặc trưng, tiếp nối bài [Giảm chiều: chọn và trích xuất đặc trưng](./02-giam-chieu-chon-va-trich-xuat-dac-trung.md). PCA không chọn lại một số cột gốc; nó kết hợp các cột thành những tổ hợp tuyến tính. Vì thế cần hiểu cả lợi ích lẫn việc các trục mới khó diễn giải hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của chuẩn hóa, ma trận hiệp phương sai và eigenvector trong PCA.
- [ ] Mô tả đúng sáu bước biến đổi dữ liệu bằng PCA.
- [ ] Tính tỷ lệ phương sai giải thích và chọn số thành phần phù hợp.
- [ ] Vận dụng PCA bằng scikit-learn trong quy trình tránh rò rỉ dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nên nhớ cách [Giảm chiều: chọn và trích xuất đặc trưng](./02-giam-chieu-chon-va-trich-xuat-dac-trung.md) phân biệt việc chọn cột với tạo đặc trưng mới. PCA dùng đại số tuyến tính ở mức trực giác: vector là một hướng, phép chiếu cho biết điểm dữ liệu nằm bao xa theo hướng ấy, còn phương sai đo mức phân tán quanh trung bình. Ta sẽ dùng các khái niệm này mà không cần tự giải bài toán trị riêng bằng tay.

## 4. Thử đoán trước

1. Nếu một cột đo bằng centimet và cột khác đo bằng kilôgam, vì sao đưa thẳng cả hai vào PCA có thể gây lệch?
2. PCA giữ lại các cột gốc hay tạo trục mới?
3. Nếu chỉ giữ hai thành phần, điều gì có thể bị mất?

## 5. Kiến thức cốt lõi

### 5.1. PCA tìm hướng biến thiên lớn

**Principal Component Analysis** (phân tích thành phần chính, PCA) tìm các hướng mới sao cho dữ liệu phân tán nhiều nhất theo hướng thứ nhất, rồi tìm các hướng tiếp theo vuông góc với hướng trước và giữ phần biến thiên còn lại lớn nhất. Các hướng đó là **principal components** (thành phần chính). Thành phần thứ nhất không nhất thiết tương ứng với một cột gốc; nó có thể là tổng có trọng số của nhiều cột.

PCA thường hữu ích để nén dữ liệu số, giảm nhiễu nhỏ và vẽ dữ liệu nhiều chiều trên mặt phẳng. Kết quả phụ thuộc vào thang đo và các cột đầu vào. PCA cơ bản là tuyến tính, nên không nhất thiết nắm bắt được cấu trúc cong hoặc quan hệ phi tuyến.

### 5.2. Sáu bước của PCA

| Bước | Việc làm | Ý nghĩa |
|---|---|---|
| 1 | Chuẩn hóa tập dữ liệu | Đưa các cột về thang đo so sánh được |
| 2 | Tính ma trận hiệp phương sai | Mô tả mức biến thiên riêng và biến thiên cùng nhau |
| 3 | Tính eigenvector và eigenvalue | Tìm hướng chính và lượng phương sai theo hướng đó |
| 4 | Sắp xếp eigenvalue và eigenvector tương ứng | Đặt hướng giải thích nhiều biến thiên nhất lên trước |
| 5 | Chọn k eigenvalue và lập ma trận | Giữ k hướng đầu, tạo phép chiếu có ít cột hơn |
| 6 | Biến đổi ma trận đặc trưng | Chiếu dữ liệu ban đầu lên các hướng đã chọn |

**Standardization** (chuẩn hóa) thường trừ trung bình từng cột rồi chia cho độ lệch chuẩn. Sau đó mỗi cột có trung bình gần 0 và độ lệch chuẩn gần 1 trên tập dùng để ước lượng. Với dữ liệu đã chuẩn hóa, **covariance matrix** (ma trận hiệp phương sai) ghi phương sai trên đường chéo và hiệp phương sai giữa các cột ở ngoài đường chéo. Hiệp phương sai dương gợi ý hai cột thường tăng cùng nhau; âm gợi ý chúng thường biến thiên ngược chiều.

**Eigenvector** (vector riêng) xác định một hướng; **eigenvalue** (trị riêng) cho biết phương sai theo hướng đó. PCA sắp trị riêng giảm dần và phải sắp vector riêng theo đúng cùng thứ tự. Chọn k vector đầu để tạo ma trận chiếu W. Nếu dữ liệu X có N hàng và p cột, W có p hàng và k cột, do đó Z = XW có N hàng và k cột.

```mermaid
flowchart LR
A["Dữ liệu số"] --> B["Chuẩn hóa"]
B --> C["Ma trận hiệp phương sai"]
C --> D["Trị riêng và vector riêng"]
D --> E["Sắp xếp và chọn k hướng"]
E --> F["Chiếu thành dữ liệu ít chiều"]
```

### 5.3. Chọn số thành phần

**Explained variance ratio** (tỷ lệ phương sai giải thích) của một thành phần là trị riêng của nó chia cho tổng các trị riêng. Cộng tỷ lệ của k thành phần đầu cho biết phần biến thiên tổng thể được giữ lại. Có thể chọn k theo mức giữ lại mong muốn, biểu đồ phương sai tích lũy, khả năng diễn giải và hiệu quả trên tập validation. Không có một ngưỡng k phù hợp cho mọi bài toán.

### 5.4. PCA trong Python

Trong scikit-learn, `StandardScaler` học trung bình và độ lệch chuẩn của các cột, còn `PCA` học các hướng chiếu. Dùng pipeline giúp mỗi bước chỉ được khớp trên phần dữ liệu huấn luyện trong từng lượt đánh giá.

```python
from sklearn.decomposition import PCA
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(
    StandardScaler(),
    PCA(n_components=2)
)
X_train_pca = model.fit_transform(X_train)
X_test_pca = model.transform(X_test)

pca = model.named_steps["pca"]
print(pca.explained_variance_ratio_)
```

`X_train` và `X_test` cần là ma trận số đã xử lý thiếu phù hợp. `fit_transform` học tham số tiền xử lý và hướng PCA từ tập huấn luyện rồi biến đổi tập đó. `transform` áp dụng chính các tham số đã học lên tập kiểm tra; không khớp lại PCA trên tập kiểm tra.

## 6. Giải thích chi tiết

### Chuẩn hóa để các cột có tiếng nói công bằng

Nếu một cột có phạm vi số lớn chỉ vì đơn vị đo, PCA có thể ưu tiên nó dù nó không quan trọng hơn. Chuẩn hóa theo độ lệch chuẩn làm cho độ lớn đơn vị ít chi phối hơn. Tuy vậy, chuẩn hóa không phải lựa chọn mặc định trong mọi tình huống: nếu độ lớn tuyệt đối có ý nghĩa thực chất và các cột cùng đơn vị, cần cân nhắc dữ liệu trước khi chuẩn hóa.

### Ma trận hiệp phương sai và trực giác về hướng

Hãy hình dung các điểm dữ liệu tạo thành đám mây. Ma trận hiệp phương sai giúp xác định đám mây kéo dài theo hướng nào. Vector riêng là trục của các hướng đặc biệt đó; trị riêng biểu thị độ phân tán theo trục. Trục có trị riêng lớn nhất là hướng thành phần chính đầu tiên. PCA không dùng nhãn để tìm hướng, nên đây là phép biến đổi không giám sát.

> [!TIP] Kiểm tra kích thước
> Với N mẫu, p đặc trưng và k thành phần, X có kích thước N × p, W có kích thước p × k, còn Z có kích thước N × k. Kiểm tra kích thước giúp phát hiện việc đặt vector riêng sai chiều.

> [!WARNING] Tránh rò rỉ dữ liệu
> Không chuẩn hóa hoặc khớp PCA trên toàn bộ dữ liệu trước khi chia train/test. Khi đó thông tin phân bố từ tập kiểm tra đã ảnh hưởng phép biến đổi. Đặt các bước trong pipeline và đánh giá trên dữ liệu chưa dùng để khớp.

PCA tối đa có thể tạo số thành phần không vượt quá số đặc trưng ban đầu; các giới hạn thực tế còn phụ thuộc số mẫu và hạng của dữ liệu. Thành phần chính có thể khó giải thích vì mỗi trục trộn nhiều cột. PCA cũng nhạy với ngoại lai vì các điểm xa có thể làm thay đổi phương sai và hướng trục. Xử lý ngoại lai cần dựa trên ngữ cảnh, không tự động xóa mọi điểm khác thường.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích đo chiều cao và cân nặng của mỗi người. Hai biến thường cùng tăng, nên đám mây điểm có thể kéo dài theo hướng cả hai tăng. Mục tiêu là tạo biểu diễn hai biến thành một thành phần để vẽ hoặc làm đầu vào gọn hơn.

1. **Chuẩn hóa:** trừ trung bình và chia độ lệch chuẩn riêng cho chiều cao, cân nặng. Lý do: hai phép đo có đơn vị và khoảng giá trị khác nhau.
2. **Lập ma trận hiệp phương sai:** sau chuẩn hóa, phương sai mỗi cột thường gần 1; hiệp phương sai ngoài đường chéo phản ánh chúng biến thiên cùng nhau đến mức nào.
3. **Tìm các hướng:** phép phân rã trị riêng cho các vector riêng và trị riêng. Không cần tự tính số trong ví dụ này; phần mềm thực hiện trên dữ liệu thực.
4. **Sắp xếp:** đặt vector ứng với trị riêng lớn nhất trước. Giữ nguyên cặp vector-trị riêng khi đổi thứ tự.
5. **Chọn k = 1:** ma trận W chỉ còn một cột, là vector riêng đầu tiên.
6. **Chiếu:** nhân X đã chuẩn hóa với W. Kết quả có một cột điểm thành phần chính cho mỗi người; có thể mất một phần biến thiên vốn nằm ở hướng thứ hai.

**Tính tay minh họa:** nếu bốn trị riêng trong một ví dụ là 2.515, 1.065, 0.393 và 0.025 như các con số trên slide, tổng là 3.998. Hai trị riêng đầu cộng thành 3.580, nên tỷ lệ phương sai được giữ lại là 3.580 / 3.998, xấp xỉ 89.5%. Các con số này chỉ minh họa phép tính theo tài liệu khóa học, không phải kết quả chung cho dữ liệu khác. Khi chọn k = 2, lấy hai vector riêng đi cùng 2.515 và 1.065 để lập W kích thước 4 × 2; nhân ma trận dữ liệu N × 4 với W thu được N × 2.

## 8. Thực hành

Bạn có ma trận số gồm các cột `tuoi`, `thu_nhap` và `so_gio_hoc`. Hãy viết quy trình PCA giữ hai thành phần, tách dữ liệu trước khi khớp và nêu cách kiểm tra lượng phương sai được giữ lại.

- [ ] Nêu thứ tự chia dữ liệu, chuẩn hóa và PCA.
- [ ] Viết pipeline có `StandardScaler` và `PCA(n_components=2)`.
- [ ] Dùng `fit_transform` cho train và `transform` cho test.
- [ ] Cộng hai tỷ lệ phương sai giải thích để báo phần biến thiên được giữ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
from sklearn.decomposition import PCA
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X_train, X_test = train_test_split(X, test_size=0.2, random_state=0)
pipe = make_pipeline(StandardScaler(), PCA(n_components=2))
Z_train = pipe.fit_transform(X_train)
Z_test = pipe.transform(X_test)
ratios = pipe.named_steps["pca"].explained_variance_ratio_
retained = ratios.sum()
```

Trong dự án phân loại hoặc hồi quy, nên chia theo nhãn tương ứng và đánh giá mô hình downstream bằng quy trình phù hợp. Hai tỷ lệ trong `ratios` cộng lại cho phần phương sai mà phép chiếu hai chiều giải thích trên dữ liệu huấn luyện.

</details>

## 9. Những lỗi thường gặp

- **Nhầm PCA với chọn cột** — chọn cột giữ nguyên đặc trưng gốc; PCA tạo trục mới từ tổ hợp tuyến tính của các cột.
- **Nhầm vector riêng với trị riêng** — vector riêng là hướng chiếu; trị riêng đo phương sai theo hướng ấy.
- **Sắp trị riêng mà không sắp vector tương ứng** — điều này gán nhầm hướng cho mức phương sai; luôn giữ các cặp đi cùng nhau.
- **Nhầm giữ nhiều phương sai với giữ mọi thông tin hữu ích** — phương sai lớn không đảm bảo quan trọng cho mục tiêu dự đoán, nên cần đánh giá mô hình trên dữ liệu chưa dùng để khớp.

## 10. Giải thích bằng lời của bạn

1. Vì sao PCA thường được ghép với bước chuẩn hóa?
2. Ma trận hiệp phương sai giúp nhận ra điều gì về các cột?
3. Vector riêng và trị riêng đóng vai trò khác nhau ra sao?
4. Vì sao phải khớp PCA trong pipeline chỉ trên tập huấn luyện?

## 11. Câu hỏi ôn tập

### Câu 1

Trong PCA, vector riêng của ma trận hiệp phương sai chủ yếu mô tả điều gì?

A. Hướng của một thành phần chính  
B. Số lượng hàng dữ liệu  
C. Nhãn dự đoán của từng mẫu  
D. Độ lệch chuẩn của một cột riêng lẻ  

**Đáp án:** A. **Giải thích:** Vector riêng xác định hướng; trị riêng đi kèm đo phương sai theo hướng đó. Các lựa chọn khác không phải vai trò của vector riêng.

### Câu 2

Bước nào nên diễn ra trước khi tính ma trận hiệp phương sai trong quy trình PCA cơ bản?

A. Chọn nhãn dự đoán từ dữ liệu  
B. Chuẩn hóa các đặc trưng số  
C. Sắp xếp các mẫu theo giá trị dự đoán  
D. Nhân dữ liệu với ma trận chiếu cuối cùng  

**Đáp án:** B. **Giải thích:** Chuẩn hóa giúp hạn chế chênh lệch đơn vị chi phối phép phân tích; phép chiếu chỉ thực hiện sau khi đã chọn hướng.

### Câu 3

Một dữ liệu X có N hàng và 4 cột; ma trận chiếu W có 4 hàng và 2 cột. Kích thước của XW là gì?

A. 4 × 2  
B. N × 4  
C. N × 2  
D. 2 × N  

**Đáp án:** C. **Giải thích:** Số hàng giữ nguyên là N và số cột bằng số thành phần k = 2.

### Câu 4

Khi sắp eigenvalue theo thứ tự giảm dần, điều gì cần làm với eigenvector?

A. Bỏ vector có trị riêng lớn nhất  
B. Đảo dấu mọi vector  
C. Giữ nguyên thứ tự cũ  
D. Sắp vector theo cùng thứ tự tương ứng  

**Đáp án:** D. **Giải thích:** Mỗi vector phải ở cùng trị riêng của nó để hướng và lượng phương sai không bị ghép sai.

### Câu 5

Chọn nhiều phương án đúng: cách nào giúp đánh giá PCA mà tránh rò rỉ thông tin từ tập kiểm tra?

A. Khớp scaler trên train rồi dùng nó biến đổi test  
B. Dùng pipeline để khớp scaler và PCA trong bước huấn luyện  
C. Khớp PCA riêng trên toàn bộ dữ liệu trước khi chia  
D. Dùng `transform` trên test với các bước đã khớp bằng train  

**Đáp án:** A, B, D. **Giải thích:** A, B và D giữ việc học tham số trong train. C đưa phân bố của test vào quá trình khớp trước đánh giá.

### Câu 6

Đúng hay sai: PCA cơ bản sử dụng nhãn mục tiêu để tìm các hướng có phương sai lớn nhất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** PCA cơ bản là phép biến đổi không giám sát, tìm hướng từ biến thiên của đặc trưng mà không dựa vào nhãn.

### Câu 7

Vì sao tỷ lệ phương sai giải thích tích lũy hữu ích khi chọn số thành phần, và vì sao vẫn cần đánh giá mô hình?

**Đáp án:** Tỷ lệ tích lũy cho biết các thành phần đã giữ lại bao nhiêu biến thiên tổng thể, giúp cân nhắc mức nén với lượng thông tin mất. Tuy nhiên, biến thiên lớn không nhất thiết hữu ích cho nhãn hoặc mục tiêu dự đoán, nên cần đánh giá mô hình trên quy trình dữ liệu phù hợp.

## 12. Tóm tắt kiến thức

- PCA tạo các trục mới là tổ hợp tuyến tính của đặc trưng đầu vào.
- Quy trình gồm chuẩn hóa, tính hiệp phương sai, tìm trị riêng và vector riêng, sắp xếp cặp, chọn k rồi chiếu dữ liệu.
- Tổng tỷ lệ phương sai giải thích của k thành phần cho biết mức biến thiên được giữ.
- Kích thước phép chiếu từ N × p sang N × k; số thành phần k không vượt số đặc trưng đầu vào.
- Khớp chuẩn hóa và PCA trên train, sau đó áp dụng cùng biến đổi cho test.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python
- Phân tích thành phần chính

## 14. Bài học tiếp theo

Tiếp tục với [Dự án khoa học dữ liệu hoàn chỉnh](./04-du-an-khoa-hoc-du-lieu-hoan-chinh.md) để đặt PCA trong quy trình từ chuẩn bị dữ liệu đến đánh giá mô hình.
