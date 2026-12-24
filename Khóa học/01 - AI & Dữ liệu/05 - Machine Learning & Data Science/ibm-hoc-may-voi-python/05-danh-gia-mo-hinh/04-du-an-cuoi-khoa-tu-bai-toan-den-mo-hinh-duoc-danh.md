---
id: "ibm-ml--23"
title: "Dự án cuối khóa: từ bài toán đến mô hình được đánh giá"
description: "Thiết kế quy trình học máy để so sánh mô hình và báo cáo kết quả mà không làm rò rỉ dữ liệu."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "danh-gia-mo-hinh", "du-an"]
objectives:
  - "Giải thích các bước từ xác định bài toán đến đánh giá cuối cùng."
  - "Vận dụng Pipeline và cross-validation để so sánh mô hình."
  - "Tinh chỉnh siêu tham số bằng GridSearchCV mà không dùng tập test để lựa chọn."
  - "Chọn chỉ số phù hợp và viết báo cáo nêu rõ giới hạn, rủi ro rò rỉ dữ liệu."
prerequisites:
  - "Cross-validation, regularization và rò rỉ dữ liệu"
assessment: true
---

# Dự án cuối khóa: từ bài toán đến mô hình được đánh giá

> [!SUMMARY] Tóm tắt nhanh
> Bài này ghép các bước của một dự án học máy thành quy trình có thể lặp lại và kiểm tra. Cách chia dữ liệu, chọn chỉ số và giữ kín tập test quyết định kết quả có đáng tin hay không.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một dự án học máy không bắt đầu bằng việc chọn thuật toán. Trước hết cần xác định điều gì sẽ được dự đoán, dữ liệu nào có thể dùng tại thời điểm dự đoán và sai lầm nào gây tốn kém nhất. Sau đó ta chuẩn bị dữ liệu, xây dựng quy trình tiền xử lý, so sánh mô hình và chỉ đánh giá cuối cùng khi lựa chọn đã hoàn tất. Bài này là dự án tổng hợp của khóa, nối kiến thức về mô hình có giám sát với đánh giá và xác thực.

## 2. Mục tiêu học tập

- [ ] Giải thích các bước từ xác định bài toán đến đánh giá cuối cùng.
- [ ] Vận dụng Pipeline và cross-validation để so sánh mô hình.
- [ ] Tinh chỉnh siêu tham số bằng GridSearchCV mà không dùng tập test để lựa chọn.
- [ ] Chọn chỉ số phù hợp và viết báo cáo nêu rõ giới hạn, rủi ro rò rỉ dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Cross-validation, regularization và rò rỉ dữ liệu](./03-cross-validation-regularization-va-ro-ri-du-lieu.md). Hãy nhớ rằng cross-validation dùng nhiều lượt chia train/validation để ước lượng khả năng tổng quát hóa; tập test được giữ riêng cho đánh giá cuối cùng. Tiền xử lý như chuẩn hóa cũng phải được học chỉ từ phần train của mỗi lượt chia.

## 4. Thử đoán trước

1. Vì sao không nên chọn mô hình dựa trên điểm số tập test?
2. Nếu dữ liệu phân loại có lớp dương hiếm, accuracy có thể gây hiểu lầm thế nào?
3. Vì sao chuẩn hóa cần nằm bên trong Pipeline khi dùng cross-validation?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ quyết định cần hỗ trợ

**Problem framing** (định hình bài toán) là chuyển nhu cầu thực tế thành đầu vào, đầu ra và tiêu chí thành công có thể kiểm tra. Ví dụ, dự đoán một nhãn như “có bệnh/không có bệnh” là phân loại; dự đoán một giá trị liên tục như mức đo y tế là hồi quy. Nên xác định ai dùng dự đoán, dự đoán được tạo lúc nào và hậu quả của dương tính giả hay âm tính giả.

Một bộ dữ liệu có sẵn trong scikit-learn giúp thực hành quy trình mà không cần tải dữ liệu ngoài. Dự án dưới đây dùng load_breast_cancer, một bài toán phân loại nhị phân. Dữ liệu này chỉ là phương tiện học cách làm; điểm số không tự chứng minh mô hình phù hợp để dùng trong chăm sóc sức khỏe.

### 5.2. Quy trình dự án

**Train-test split** (chia tập huấn luyện và kiểm tra) tạo phần dữ liệu để phát triển mô hình và phần để đánh giá cuối. Thường dành khoảng 70–80% cho train theo tài liệu khóa học, phần còn lại cho test; tỷ lệ thực tế tùy kích thước, cấu trúc và mục tiêu dữ liệu. Với phân loại, **stratify** (phân tầng theo lớp) giữ tỷ lệ lớp gần tương tự giữa hai phần.

**Pipeline** (quy trình xử lý) gói tiền xử lý cùng mô hình. **Cross-validation** (xác thực chéo) lặp lại việc chia train thành các fold để so sánh cấu hình ổn định hơn một lần chia đơn. **GridSearchCV** thử các tổ hợp siêu tham số trên các fold. Sau cùng, mô hình được chọn đánh giá một lần trên test đã giữ kín.

~~~mermaid
flowchart LR
A["Định hình bài toán"] --> B["Khám phá dữ liệu"]
B --> C["Tách train và test"]
C --> D["Pipeline và cross-validation"]
D --> E["GridSearchCV"]
E --> F["Đánh giá test một lần"]
F --> G["Báo cáo giới hạn"]
~~~

### 5.3. Chọn chỉ số theo cái giá của sai lầm

Với phân loại, **accuracy** (độ chính xác tổng thể) là tỷ lệ dự đoán đúng; **precision** (độ chính xác của dự đoán dương) cho biết trong các dự đoán dương, bao nhiêu là đúng; **recall** (khả năng bao phủ lớp dương) cho biết trong các trường hợp dương thật, bao nhiêu được tìm ra. **F1-score** là trung bình điều hòa của precision và recall, hữu ích khi cần cân bằng hai loại. Nếu bỏ sót ca bệnh nguy hiểm, recall có thể quan trọng hơn accuracy. Nếu cảnh báo nhầm rất tốn kém, precision đáng chú ý.

Với hồi quy, **MAE** là sai số tuyệt đối trung bình, dễ diễn giải theo đơn vị mục tiêu; **MSE** bình phương sai số nên phạt lỗi lớn mạnh hơn; **RMSE** lấy căn MSE và trở về đơn vị mục tiêu. **R-squared** biểu thị mức phương sai được giải thích, nhưng không phải tỷ lệ dự đoán đúng và có thể âm trên dữ liệu đánh giá.

Bài toán không giám sát không có nhãn đúng để so sánh trực tiếp. Có thể phối hợp hiểu biết miền, trực quan hóa, **silhouette score** (điểm silhouette, cao hơn thường tốt hơn), **Davies-Bouldin index** (thấp hơn thường tốt hơn), hoặc đánh giá ổn định. Khi có nhãn tham chiếu, ARI và NMI là ví dụ chỉ số so sánh cụm với nhãn; chúng không thay thế việc xem xét mục tiêu ứng dụng.

| Giai đoạn | Dùng dữ liệu nào | Quyết định phù hợp |
|---|---|---|
| Phát triển | Train, gồm các fold CV | So sánh mô hình và chọn siêu tham số |
| Đánh giá cuối | Test giữ kín | Ước lượng hiệu năng của cấu hình đã chọn |
| Báo cáo | Kết quả CV và test | Nêu chỉ số, quy trình, giới hạn và nguy cơ rò rỉ |
### 5.4. So sánh mô hình công bằng

Cross-validation phải áp dụng cùng cách chia và cùng chỉ số cho các ứng viên. Mô hình tuyến tính thường dễ diễn giải hơn; SVM có thể phân định ranh giới phi tuyến; cây quyết định có thể học tương tác và không cần chuẩn hóa theo cùng cách như mô hình dựa trên khoảng cách. Không có mô hình thắng trong mọi dữ liệu. Mục tiêu là so sánh bằng quy trình nhất quán, sau đó cân nhắc độ phức tạp và khả năng giải thích.

## 6. Giải thích chi tiết

Trong ví dụ, ba ứng viên là logistic regression, SVM và cây quyết định. Dữ liệu số được chuẩn hóa bên trong Pipeline cho hai mô hình đầu. Cây cũng có thể đi qua bước chuẩn hóa; thao tác này không làm nó phụ thuộc vào thang đo, nhưng giữ Pipeline thống nhất. Khi CV tạo một fold validation, bước chuẩn hóa chỉ khớp trên fold train tương ứng. Nếu chuẩn hóa toàn bộ dữ liệu trước CV, thông tin phân phối của validation lọt vào quá trình huấn luyện.

Lưới siêu tham số trong mã cố ý nhỏ để dễ đọc. Mỗi ứng viên được so sánh bằng recall trung bình qua các fold; lựa chọn này thể hiện ưu tiên hạn chế bỏ sót lớp dương trong bài tập. Nó không phải khuyến nghị y tế. GridSearchCV tự đánh giá các cấu hình trên CV; sau khi chọn cấu hình, test chỉ được dùng để ước lượng kết quả cuối. Nếu xem test nhiều lần rồi sửa mô hình theo kết quả, test đã trở thành một phần của quá trình lựa chọn.

> [!WARNING] Giữ kín test
> Không dùng điểm test để chọn mô hình, siêu tham số, cách xử lý dữ liệu hay ngưỡng dự đoán. Nếu đã điều chỉnh theo test, cần một tập đánh giá mới để có ước lượng cuối đáng tin hơn.

> [!TIP] Xem cả lớp
> Khi lớp mất cân bằng, hãy xem confusion matrix và precision/recall cùng chỉ số tổng hợp. Một accuracy cao vẫn có thể che việc mô hình bỏ sót phần lớn lớp dương.

**Data leakage** (rò rỉ dữ liệu) xảy ra khi huấn luyện hoặc lựa chọn mô hình được tiếp cận thông tin không sẵn có trong tình huống dự đoán thật. Ngoài chuẩn hóa trước khi chia fold, rò rỉ có thể xuất hiện nếu dùng đặc trưng được tạo sau kết quả cần dự đoán, hoặc tính thống kê từ toàn bộ dữ liệu trước khi tách. Với dữ liệu theo thời gian, chia ngẫu nhiên có thể khiến dữ liệu tương lai góp mặt trong train; cần chia theo thứ tự thời gian.

Các mô hình khác nhau cũng có yêu cầu khác nhau. Logistic regression cần siêu tham số điều chuẩn; SVM dùng C để điều chỉnh mức phạt sai phân loại; cây có thể bị quá sâu và học quá sát dữ liệu train. So sánh CV giúp chọn cấu hình, còn regularization hạn chế độ phức tạp theo cách riêng của từng mô hình. Điểm CV không phải bảo đảm cho dữ liệu tương lai, nhất là khi dữ liệu mới khác phân phối.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn sàng lọc hồ sơ để ưu tiên xem xét thêm, và lớp dương là trường hợp cần chú ý.

1. **Định nghĩa đầu ra:** dự đoán nhãn nhị phân, không đưa ra chẩn đoán hay quyết định tự động. Nhóm ưu tiên recall để giảm bỏ sót, đồng thời theo dõi precision vì cảnh báo nhầm cũng có chi phí.
2. **Nạp và khám phá:** dùng load_breast_cancer trong scikit-learn. Kiểm tra kích thước, kiểu dữ liệu, số lớp và thiếu giá trị. Không dùng nhãn để tạo đặc trưng.
3. **Tách dữ liệu:** dành test riêng và phân tầng theo nhãn. Mọi quyết định về mô hình diễn ra từ phần train.
4. **So sánh và tinh chỉnh:** dùng Pipeline cùng StratifiedKFold và GridSearchCV. Chọn cấu hình theo recall CV.
5. **Đánh giá cuối:** gọi predict trên test một lần, tính recall và confusion matrix. Diễn giải chúng cùng giới hạn dữ liệu, không tuyên bố mô hình sẵn sàng triển khai.

Mã dưới đây tự tải bộ dữ liệu qua API của scikit-learn, dùng API ổn định và không cần tệp ngoài. Khi chạy, các điểm số phụ thuộc phiên bản thư viện, cách cài đặt và dữ liệu; bài này không đưa ra kết quả số.

~~~python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, StratifiedKFold, GridSearchCV
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import recall_score, confusion_matrix

data = load_breast_cancer()
X, y = data.data, data.target
print("Kích thước:", X.shape, "Số lớp:", len(set(y)))

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
models = {
    "logistic": (LogisticRegression(max_iter=5000),
                 {"model__C": [0.1, 1.0, 10.0]}),
    "svm": (SVC(), {"model__C": [0.1, 1.0, 10.0]}),
    "tree": (DecisionTreeClassifier(random_state=42),
             {"model__max_depth": [2, 4, None]}),
}
searches = {}
for name, (estimator, params) in models.items():
    pipe = Pipeline([("scale", StandardScaler()), ("model", estimator)])
    search = GridSearchCV(pipe, params, scoring="recall", cv=cv)
    search.fit(X_train, y_train)
    searches[name] = search
    print(name, search.best_score_, search.best_params_)

best = max(searches.values(), key=lambda item: item.best_score_)
predictions = best.predict(X_test)
print("Recall test:", recall_score(y_test, predictions))
print("Confusion matrix:", confusion_matrix(y_test, predictions))
~~~

Trong bộ dữ liệu này, nhãn số 1 được định nghĩa trong đối tượng dữ liệu là lớp dương của phép tính recall. Luôn kiểm tra ý nghĩa nhãn trước khi diễn giải. Đoạn mã chọn ứng viên theo CV rồi đánh giá test; nếu muốn báo cáo nhiều chỉ số test, có thể tính chúng cùng lượt dự đoán cuối đó. Không chọn lại mô hình dựa trên những con số test vừa xem.

## 8. Thực hành

Tự lập kế hoạch dự án dùng load_diabetes để dự đoán giá trị liên tục. Không cần chạy mã. Ghi rõ mục tiêu, cách tách dữ liệu, ít nhất ba mô hình hồi quy, chỉ số CV và nội dung báo cáo. Có thể cân nhắc Linear Regression, Ridge và cây hồi quy.

- [ ] Nêu biến mục tiêu, người dùng dự kiến và loại sai số cần quan tâm.
- [ ] Chọn MAE hoặc RMSE làm chỉ số chính, giải thích lý do.
- [ ] Đặt bước chuẩn hóa bên trong Pipeline cho mô hình cần nó.
- [ ] So sánh mô hình bằng K-fold CV chỉ trên train.
- [ ] Giữ test cho lần đánh giá cuối và liệt kê một nguy cơ leakage.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý xác định mục tiêu là ước lượng một giá trị liên tục. Dùng MAE nếu muốn diễn giải độ lệch tuyệt đối trung bình theo đơn vị của biến mục tiêu; dùng RMSE nếu lỗi lớn cần bị phạt mạnh hơn. Tách train/test trước khi phát triển, so sánh Linear Regression, Ridge và DecisionTreeRegressor bằng cùng K-fold CV trên train. Đặt StandardScaler trong Pipeline của Linear Regression và Ridge; cây có thể dùng Pipeline tương tự. Sau GridSearchCV trên train, đánh giá mô hình đã chọn trên test một lần. Nguy cơ leakage là tính trung bình và độ lệch chuẩn trên toàn dữ liệu trước khi chia fold. Báo cáo nên ghi chỉ số, quy trình chia, cấu hình được chọn, kết quả test và giới hạn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm validation với test** — validation hoặc fold CV hỗ trợ lựa chọn; test dành cho kết quả cuối.
- **Nhầm chuẩn hóa dữ liệu với chuẩn hóa mô hình** — scaling đổi thang đặc trưng; regularization phạt hệ số để hạn chế độ phức tạp.
- **Nhầm accuracy với khả năng tìm lớp dương** — accuracy tính đúng trên toàn bộ mẫu; recall tập trung vào các trường hợp dương thật.
- **Nhầm điểm CV cao với bảo đảm triển khai** — CV là ước lượng từ các fold; dữ liệu thực tế có thể khác và cần theo dõi sau triển khai.

## 10. Giải thích bằng lời của bạn

1. Mô tả đường đi của dữ liệu từ lúc nạp đến khi có kết quả test.
2. Giải thích vì sao Pipeline giúp tránh leakage khi dùng cross-validation.
3. Nêu lý do chọn chỉ số chính trong một tình huống cụ thể.
4. Viết một giới hạn của mô hình mà điểm số không thể hiện đầy đủ.

## 11. Câu hỏi ôn tập

### Câu 1

Trong dự án phân loại, tập test nên được dùng như thế nào?

A. Dùng để tìm hệ số chuẩn hóa trước khi tách fold.  
B. Dùng để chọn cấu hình có recall cao nhất sau mỗi lần sửa.  
C. Giữ riêng và đánh giá mô hình đã chọn ở giai đoạn cuối.  
D. Gộp vào validation để tăng số lượt thử siêu tham số.  

**Đáp án:** C. **Giải thích:** Test được giữ riêng để ước lượng cuối. A và B làm rò rỉ thông tin; D biến test thành dữ liệu lựa chọn.

### Câu 2

Vì sao đặt StandardScaler bên trong Pipeline khi dùng cross-validation?

A. Để scaler chỉ khớp trên phần train của mỗi fold.  
B. Để mọi đặc trưng có cùng ý nghĩa thực tế.  
C. Để mô hình luôn đạt recall cao nhất.  
D. Để bỏ qua bước tách train và test.  

**Đáp án:** A. **Giải thích:** Pipeline khớp scaler riêng trong từng fold train, tránh dùng thống kê validation. Chuẩn hóa không đổi ý nghĩa thực tế, không bảo đảm recall và không thay thế chia dữ liệu.

### Câu 3

Chọn nhiều phát biểu đúng về việc chọn chỉ số.

A. Recall quan tâm tỷ lệ trường hợp dương thật được phát hiện.  
B. Accuracy luôn là chỉ số tốt nhất dù lớp mất cân bằng.  
C. MAE giữ đơn vị của biến mục tiêu.  
D. Silhouette score cần nhãn đúng cho từng điểm.  

**Đáp án:** A, C. **Giải thích:** Recall đo khả năng bao phủ lớp dương và MAE có cùng đơn vị với mục tiêu. Accuracy có thể gây hiểu lầm khi mất cân bằng; silhouette là đánh giá nội tại, không cần nhãn gốc.

### Câu 4

Giả sử nhóm xem điểm test, chỉnh siêu tham số, rồi báo điểm test mới là kết quả cuối. Nhận định sau đúng hay sai: tập test vẫn hoàn toàn độc lập với quá trình lựa chọn mô hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi chỉnh mô hình dựa trên test, thông tin test đã ảnh hưởng lựa chọn. Cần tập đánh giá mới hoặc quy trình đánh giá độc lập.

### Câu 5

Trong GridSearchCV của một dự án phân loại, mục đích chính của cross-validation là gì?

A. Tạo thêm nhãn cho dữ liệu chưa được gán.  
B. Ước lượng và so sánh cấu hình qua nhiều lượt chia train/validation.  
C. Bảo đảm mô hình sẽ hoạt động tốt trên mọi dữ liệu tương lai.  
D. Thay thế việc chọn chỉ số đánh giá.  

**Đáp án:** B. **Giải thích:** CV so sánh cấu hình trên nhiều fold và giảm phụ thuộc vào một lần chia. Nó không tạo nhãn, không bảo đảm tương lai và vẫn cần chỉ số phù hợp.

### Câu 6

Điều nào mô tả đúng về load_breast_cancer trong dự án này?

A. Đây là dữ liệu không nhãn, thích hợp chỉ để phân cụm.  
B. Đây là dữ liệu phân loại có nhãn, dùng để minh họa quy trình.  
C. Đây là dữ liệu hồi quy cần đánh giá bằng RMSE.  
D. Đây là dữ liệu thực tế đủ để triển khai chẩn đoán.  

**Đáp án:** B. **Giải thích:** Bộ dữ liệu có nhãn phân loại và phù hợp minh họa quy trình. Nó không phải dữ liệu không nhãn hay hồi quy; việc dùng nó trong bài học không chứng minh mức sẵn sàng lâm sàng.

### Câu 7

Viết ngắn gọn vì sao cần nêu rủi ro leakage trong báo cáo dự án.

**Đáp án:** Rò rỉ dữ liệu có thể làm điểm đánh giá cao giả tạo vì mô hình đã tiếp cận thông tin không có trong tình huống dự đoán. Nêu cách phòng tránh giúp người đọc đánh giá mức đáng tin và khả năng áp dụng của kết quả.

## 12. Tóm tắt kiến thức

- Bắt đầu dự án bằng định hình đầu ra, người dùng và hậu quả của từng loại sai lầm.
- Tách train/test; dùng Pipeline và cross-validation trên train để so sánh.
- Dùng GridSearchCV tinh chỉnh, sau đó chỉ đánh giá test ở giai đoạn cuối.
- Chọn chỉ số theo mục tiêu; không một chỉ số nào mô tả đầy đủ mọi khía cạnh.
- Báo cáo quy trình, kết quả, rủi ro leakage và giới hạn dữ liệu.

## 13. Tài liệu tham khảo

- Machine Learning with Python (IBM)
- scikit-learn User Guide: Pipelines and composite estimators
- scikit-learn User Guide: Cross-validation
- scikit-learn User Guide: Model evaluation

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Đánh giá và xác thực mô hình](./05-on-tap-danh-gia-va-xac-thuc-mo-hinh.md) để tự kiểm tra các khái niệm và quyết định trong quy trình đánh giá.
