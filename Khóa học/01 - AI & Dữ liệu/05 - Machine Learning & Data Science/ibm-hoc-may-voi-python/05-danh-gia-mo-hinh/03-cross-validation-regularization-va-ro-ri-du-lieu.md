---
id: "ibm-ml--22"
title: "Cross-validation, regularization và rò rỉ dữ liệu"
description: "Bạn sẽ biết cách xác thực mô hình, điều chỉnh regularization và ngăn rò rỉ dữ liệu để ước lượng khả năng tổng quát hóa đáng tin cậy."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "cross-validation", "regularization"]
objectives:
  - "Giải thích vai trò của tập train, validation và test trong quy trình đánh giá."
  - "Mô tả và so sánh K-fold với stratified cross-validation."
  - "So sánh Ridge và Lasso, đồng thời nêu tác động của penalty."
  - "Nhận diện và phòng tránh data leakage trong pipeline và quy trình modeling."
prerequisites:
  - "Đánh giá mô hình hồi quy và mô hình không giám sát"
assessment: true
---

# Cross-validation, regularization và rò rỉ dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ cách ước lượng khả năng mô hình làm tốt trên dữ liệu mới mà không vô tình để dữ liệu đánh giá ảnh hưởng đến quá trình học. Cross-validation, regularization và pipeline giúp kiểm soát overfitting, nhưng chỉ đáng tin khi cách chia dữ liệu phù hợp với bài toán.

## 1. Tổng quan
Một mô hình có thể đạt điểm cao trên dữ liệu đã dùng để lựa chọn cấu hình nhưng lại thất bại khi đưa vào sử dụng. **Model validation** (xác thực mô hình) giúp ước lượng khả năng tổng quát hóa trên dữ liệu chưa từng thấy. Bài này nối tiếp cách đọc các chỉ số phân loại, hồi quy và không giám sát bằng việc tập trung vào cách tổ chức dữ liệu đánh giá. Ta cũng xem regularization hạn chế độ phức tạp của hồi quy tuyến tính ra sao, và vì sao data leakage làm kết quả đẹp một cách giả tạo.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của tập train, validation và test trong quy trình đánh giá.
- [ ] Mô tả và so sánh K-fold với stratified cross-validation.
- [ ] So sánh Ridge và Lasso, đồng thời nêu tác động của penalty.
- [ ] Nhận diện và phòng tránh data leakage trong pipeline và quy trình modeling.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Đánh giá mô hình hồi quy và mô hình không giám sát](./02-danh-gia-mo-hinh-hoi-quy-va-mo-hinh-khong-giam-sat.md). Cần nhớ rằng chỉ số đánh giá phải phù hợp với mục tiêu; điểm trên dữ liệu huấn luyện không chứng minh mô hình sẽ làm tốt trên dữ liệu mới. **Hyperparameter** (siêu tham số) là lựa chọn cấu hình đặt trước khi mô hình học, chẳng hạn mức phạt trong Ridge hoặc Lasso.

## 4. Thử đoán trước
1. Nếu thử nhiều cấu hình và chọn cấu hình có điểm test cao nhất, test còn là đánh giá độc lập không?
2. Khi mỗi fold chỉ có một ví dụ thuộc lớp hiếm, cách chia ngẫu nhiên thông thường có thể gây vấn đề gì?
3. Vì sao cần học bước chuẩn hóa lại trong từng fold thay vì chuẩn hóa cả dữ liệu trước?

## 5. Kiến thức cốt lõi

### 5.1. Ba vai trò dữ liệu
**Training set** (tập huấn luyện) dùng để khớp tham số mô hình. **Validation set** (tập xác thực) dùng trong quá trình lựa chọn mô hình và tinh chỉnh siêu tham số. **Test set** (tập kiểm tra) được giữ riêng, chỉ dùng cho đánh giá cuối cùng sau khi các lựa chọn đã chốt. Validation thường được lấy từ phần dữ liệu dành cho phát triển mô hình; không nhất thiết phải xem nó như một tập độc lập với train theo nghĩa dữ liệu ban đầu.

**Data snooping** là việc nhìn vào dữ liệu đánh giá để đưa ra quyết định mô hình. Nếu chỉnh siêu tham số dựa trên test, ta đã để thông tin từ test ảnh hưởng đến quá trình phát triển—một dạng rò rỉ. Vì vậy điểm test sau nhiều lượt thử không còn là ước lượng cuối cùng độc lập.

### 5.2. K-fold cross-validation
**K-fold cross-validation** (xác thực chéo K phần) chia dữ liệu thành K phần gần bằng nhau. Mỗi lượt lấy một phần làm validation và K−1 phần còn lại làm training; huấn luyện và đánh giá tổng cộng K lượt. Điểm số cuối thường là trung bình các điểm theo fold. Các quan sát được dùng cho cả huấn luyện lẫn xác thực qua các lượt khác nhau, nên dữ liệu được tận dụng tốt hơn một lần chia cố định và ta quan sát được độ biến động giữa các fold.

| Cách đánh giá | Cách dùng dữ liệu | Điểm mạnh | Lưu ý |
|---|---|---|---|
| Một validation set | Một phần train để tinh chỉnh | Đơn giản, dễ theo dõi | Kết quả nhạy với đúng lần chia đó |
| K-fold | Mỗi phần lần lượt làm validation | Tận dụng dữ liệu, xem được độ ổn định | Tốn K lượt huấn luyện; vẫn phải giữ test cuối |
| Stratified K-fold | Giữ gần tỉ lệ lớp trong từng fold | Hữu ích với phân loại mất cân bằng | Không thay thế cách chia theo nhóm hay thời gian khi dữ liệu phụ thuộc cấu trúc đó |

Trong phân loại mất cân bằng, **stratified cross-validation** (xác thực chéo phân tầng) cố gắng bảo toàn tỉ lệ các lớp trong từng fold. Ví dụ minh họa: nếu lớp dương hiếm, chia không phân tầng có thể tạo fold gần như không có ví dụ dương, khiến chỉ số của fold khó phản ánh bài toán.

### 5.3. Regularization: Ridge và Lasso
**Regularization** (điều chuẩn) giảm xu hướng overfit bằng cách thêm penalty (thành phần phạt) vào hàm mất mát để hạn chế độ lớn hệ số. Với hồi quy tuyến tính, Ridge dùng bình phương hệ số, còn Lasso dùng trị tuyệt đối:

$$L_{Ridge}=L_{data}+\lambda\sum_j w_j^2, \qquad L_{Lasso}=L_{data}+\lambda\sum_j |w_j|$$

Ở đây $L_{data}$ đo sai số trên dữ liệu huấn luyện, $w_j$ là hệ số và $\lambda$ điều khiển mức phạt. Ridge (L2) thường co nhỏ tất cả hệ số nhưng không đưa chúng về đúng không; Lasso (L1) có thể triệt tiêu một số hệ số, nhờ đó tạo lựa chọn đặc trưng. Khi chỉ ít đặc trưng thực sự quan trọng (hệ số thưa), Lasso có thể phù hợp. Khi nhiều đặc trưng đều hữu ích nhưng dữ liệu nhiễu, Ridge thường là lựa chọn hợp lý hơn. Hồi quy tuyến tính không penalty có thể overfit khi nhiễu cao.

### 5.4. Leakage và pipeline
**Data leakage** (rò rỉ dữ liệu) xảy ra khi mô hình hoặc quy trình lựa chọn dùng thông tin không thể có tại thời điểm dự đoán thực tế. Ví dụ, tính trung bình một đặc trưng từ toàn bộ dữ liệu gồm cả validation/test rồi dùng giá trị đó để điền thiếu cho train khiến thống kê của tập đánh giá lọt vào bước tiền xử lý.

Một **pipeline** (chuỗi xử lý) gồm các bước như scaling (chuẩn hóa), PCA (giảm chiều) và mô hình. Trong cross-validation, cần đưa cả chuỗi vào từng fold: học tham số chuẩn hóa và PCA chỉ trên phần training của fold, sau đó áp dụng chúng lên validation. Cách đó giữ ranh giới giữa hai phần.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge
from sklearn.model_selection import cross_val_score

model = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
scores = cross_val_score(model, X, y, cv=5, scoring="r2")
```

`X` và `y` là đặc trưng và nhãn đã có sẵn. Pipeline giúp scaler được fit riêng trong mỗi lượt. Giá trị `cv=5` là ví dụ cấu hình, không phải khuyến nghị phổ quát; cần chọn cách chia phù hợp với dữ liệu. Test cuối vẫn cần giữ riêng nếu muốn đánh giá sau lựa chọn.

### 5.5. Bẫy khi đọc feature importance
**Feature importance** (độ quan trọng đặc trưng) không phải bằng chứng nhân quả. Các đặc trưng tương quan cao có thể chia sẻ mức quan trọng, nên một đặc trưng riêng lẻ trông kém quan trọng dù nhóm thông tin đó hữu ích. Hệ số lớn cũng không tự động có nghĩa đặc trưng quan trọng: thang đo khác nhau ảnh hưởng độ lớn hệ số, và quan trọng để dự đoán không đồng nghĩa gây ra kết quả. Random Forest có thể học tương tác giữa các đặc trưng, nhưng mức quan trọng thông thường không nhất thiết thể hiện rõ tương tác ấy.

## 6. Giải thích chi tiết
Validation giải quyết câu hỏi “cấu hình nào có triển vọng?”, còn test trả lời “cấu hình đã chốt làm được gì trên phần dữ liệu chưa dùng?”. Dùng validation nhiều lần cũng có thể khiến quyết định dần khớp với chính validation. Cross-validation giảm phụ thuộc vào một lần chia, nhưng không xóa hoàn toàn nguy cơ này: nếu thử rất nhiều lựa chọn rồi chọn điểm cao nhất, điểm CV có thể lạc quan. Cần chốt quy trình trước khi mở test.

> [!WARNING] Giữ test riêng
> Đừng chọn siêu tham số bằng điểm test. Nếu đã làm vậy, hãy coi test là một phần của quá trình phát triển; cần dữ liệu đánh giá độc lập mới để có ước lượng cuối đáng tin hơn.

Không phải mọi dữ liệu đều nên chia ngẫu nhiên. Với dữ liệu phụ thuộc thời gian, huấn luyện trên tương lai để xác thực quá khứ không mô phỏng triển khai thực tế. Cần tôn trọng thứ tự thời gian. Tương tự, nếu nhiều dòng thuộc cùng một người hoặc nhóm, cần ngăn các dòng liên quan rơi vào cả train lẫn validation, nếu không mô hình có thể nhận diện dấu vết của nhóm thay vì học quy luật tổng quát.

> [!TIP] Học tiền xử lý trong fold
> Hãy đặt imputer, scaler, chọn đặc trưng, PCA và mô hình trong pipeline. Mỗi bước có trạng thái học được phải chỉ fit trên phần training tương ứng.

Regularization thường cần chuẩn hóa đặc trưng vì penalty tác động lên hệ số, mà hệ số phụ thuộc đơn vị đo. Một hệ số tính theo mét và một hệ số tính theo milimét có thể khác độ lớn dù biểu diễn cùng tín hiệu. Chuẩn hóa phải nằm trong pipeline để không rò rỉ. Chọn chỉ số đánh giá cũng quan trọng: accuracy có thể che khuất hiệu quả kém trên lớp hiếm, nên cần cân nhắc precision, recall, F1 hoặc chỉ số phù hợp mục tiêu ở bài toán phân loại.

Các bẫy modeling còn gồm bỏ qua mất cân bằng lớp, chọn sai metric, và dựa hoàn toàn vào AutoML mà không kiểm tra dữ liệu hay cách chia. Công cụ tự động có thể thử cấu hình, nhưng không thể thay quyết định về mục tiêu, leakage, nhóm, thời gian và ý nghĩa đặc trưng.

## 7. Ví dụ minh họa
Giả sử một nhóm dự đoán khách hàng có rời dịch vụ hay không, trong đó khách rời ít hơn nhiều so với khách ở lại.

1. Nhóm tách một phần test và không dùng nó để chọn cấu hình. Lý do: test cần mô phỏng dữ liệu chưa thấy ở bước cuối.
2. Trên phần phát triển, nhóm dùng stratified K-fold để giữ gần tỉ lệ hai lớp ở mỗi fold. Lý do: mỗi lượt validation có cơ hội chứa lớp hiếm.
3. Nhóm thử Ridge và Lasso, đồng thời đặt scaler và mô hình trong pipeline. Lý do: scaler chỉ học từ phần training của từng fold; penalty được so sánh bằng cùng quy trình.
4. Nhóm chọn cấu hình dựa trên chỉ số phù hợp, chẳng hạn recall nếu bỏ sót khách rời là vấn đề chính, rồi đánh giá một lần trên test. Lý do: mục tiêu quyết định metric, còn test không tham gia lựa chọn.
5. Nhóm kiểm tra rằng các bản ghi cùng khách không bị chia giữa train và validation, và dữ liệu tương lai không được dùng để dự đoán quá khứ. Lý do: nếu có, điểm CV có thể phản ánh rò rỉ chứ không phải khả năng triển khai.

## 8. Thực hành
Giả sử bạn xây mô hình dự đoán giá nhà từ diện tích, số phòng và một đặc trưng thiếu dữ liệu. Hãy viết kế hoạch đánh giá ngắn, gồm cách chia, cách xử lý thiếu, scaler, regularization và lần dùng test.

- [ ] Nêu vai trò của train, validation/CV và test.
- [ ] Chọn Ridge hoặc Lasso và giải thích lựa chọn.
- [ ] Đặt bước điền thiếu, scaler và mô hình trong pipeline.
- [ ] Nêu một nguy cơ leakage cần kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể giữ test riêng, rồi dùng K-fold trên phần phát triển để so sánh cấu hình. Đặt imputer, scaler và Ridge hoặc Lasso trong pipeline để mỗi bước chỉ fit trên train của fold. Ridge là lựa chọn ban đầu nếu nhiều đặc trưng có thể hữu ích; Lasso có thể phù hợp nếu kỳ vọng chỉ ít đặc trưng hữu ích. Chỉ đánh giá test sau khi chốt cấu hình. Kiểm tra rằng thống kê điền thiếu không được tính trên toàn bộ dữ liệu trước chia.

</details>

## 9. Những lỗi thường gặp
- **Nhầm validation với test** — validation tham gia lựa chọn; test chỉ dùng đánh giá cuối sau khi chốt.
- **Nhầm cross-validation với cách xóa overfitting** — CV cải thiện ước lượng và giảm phụ thuộc lần chia, nhưng thử quá nhiều cấu hình vẫn có thể overfit vào quy trình đánh giá.
- **Nhầm Ridge với Lasso** — Ridge co hệ số; Lasso có thể đưa một số hệ số về không.
- **Nhầm feature importance với nhân quả** — độ quan trọng mô tả tín hiệu dự đoán theo cách của mô hình, không chứng minh đặc trưng gây ra kết quả.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao không nên chọn siêu tham số bằng tập test.
2. Hãy mô tả một lượt trong K-fold bằng lời của bạn.
3. Hãy so sánh tác động của penalty Ridge và Lasso lên hệ số.
4. Hãy nêu một ví dụ leakage trong tiền xử lý và cách pipeline ngăn nó.

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò phù hợp nhất của test set là gì?

A. Dùng để fit scaler trước mọi lượt CV  
B. Dùng để chọn giá trị penalty tốt nhất  
C. Dùng cho đánh giá cuối sau khi chốt lựa chọn  
D. Dùng thay toàn bộ tập training  

**Đáp án:** C. **Giải thích:** Test dành cho đánh giá cuối; A và B làm lộ thông tin test vào quy trình, còn D đảo ngược mục đích của tập.

### Câu 2
Trong K-fold cross-validation, điều gì diễn ra?

A. Mỗi fold lần lượt làm validation, phần còn lại làm training  
B. Một fold luôn là test, các fold khác không được huấn luyện  
C. Tất cả fold chỉ được dùng để tính metric, không fit mô hình  
D. Mỗi fold chứa đúng một lớp duy nhất  

**Đáp án:** A. **Giải thích:** Mỗi lượt huấn luyện trên K−1 phần và đánh giá trên phần còn lại; B, C, D không mô tả K-fold chuẩn.

### Câu 3
Vì sao stratified cross-validation hữu ích cho phân loại mất cân bằng?

A. Nó loại bỏ hoàn toàn nhu cầu có tập test  
B. Nó cố giữ tỉ lệ lớp gần nhau giữa các fold  
C. Nó đảm bảo mọi fold có cùng điểm số  
D. Nó chỉ giữ lại lớp đa số để mô hình ổn định  

**Đáp án:** B. **Giải thích:** Phân tầng giữ gần tỉ lệ lớp; nó không đảm bảo điểm giống nhau, không bỏ test và không loại lớp thiểu số.

### Câu 4
Mô tả nào đúng về Lasso và Ridge? (chọn nhiều)

A. Ridge dùng penalty bình phương hệ số  
B. Lasso luôn giữ mọi hệ số khác không  
C. Cả hai có thể thêm penalty vào hàm mất mát  
D. Lasso có thể triệt tiêu một số hệ số  

**Đáp án:** A, C, D. **Giải thích:** Ridge dùng L2; cả hai điều chuẩn; Lasso L1 có thể đưa hệ số về không. B sai.

### Câu 5
Đúng hay sai: Chuẩn hóa toàn bộ dữ liệu trước khi cross-validation luôn tránh leakage vì scaler không dùng nhãn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Scaler học thống kê từ cả validation nếu fit trước khi chia fold. Không cần nhãn để xảy ra leakage; hãy fit scaler trong pipeline của từng fold.

### Câu 6
Một mô hình dùng trung bình của toàn bộ dữ liệu để điền giá trị thiếu trước khi chia train và validation. Đây là vấn đề gì?

A. Underfitting do penalty quá mạnh  
B. Data leakage từ phần validation vào tiền xử lý  
C. Stratification làm mất lớp hiếm  
D. Một cách tối ưu hóa K-fold  

**Đáp án:** B. **Giải thích:** Trung bình đã chứa thông tin validation. A, C và D không mô tả vấn đề được nêu.

### Câu 7
Vì sao hệ số lớn không đủ để kết luận một đặc trưng quan trọng hoặc có tác động nhân quả?

**Đáp án:** Độ lớn hệ số phụ thuộc thang đo và cách mô hình biểu diễn dữ liệu. Mức quan trọng cho dự đoán cũng không chứng minh đặc trưng gây ra kết quả.

### Câu 8
Hãy nêu cách sử dụng pipeline để giảm leakage khi so sánh Ridge bằng cross-validation.

**Đáp án:** Đặt imputer, scaler và Ridge trong cùng pipeline rồi đưa pipeline vào cross-validation. Khi đó các bước tiền xử lý được fit trên phần training của từng fold và chỉ transform phần validation.

## 12. Tóm tắt kiến thức
- Train dùng để học; validation hoặc CV hỗ trợ lựa chọn; test được giữ cho đánh giá cuối.
- K-fold luân phiên các phần làm validation; stratified K-fold giữ gần tỉ lệ lớp trong phân loại mất cân bằng.
- Ridge co hệ số bằng L2; Lasso dùng L1 và có thể đưa hệ số về không.
- Leakage làm điểm đánh giá lạc quan; tiền xử lý phải fit bên trong từng fold.
- Feature importance không đồng nghĩa nhân quả; tương quan cao, thang đo, tương tác và metric đều cần được cân nhắc.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa IBM Machine Learning with Python.
- Cross-validation; Ridge regression; Lasso regression; data leakage; scikit-learn Pipeline.

## 14. Bài học tiếp theo
Tiếp tục với [Dự án cuối khóa: từ bài toán đến mô hình được đánh giá](./04-du-an-cuoi-khoa-tu-bai-toan-den-mo-hinh-duoc-danh.md) để kết hợp chia dữ liệu, lựa chọn mô hình và đánh giá thành một quy trình hoàn chỉnh.
