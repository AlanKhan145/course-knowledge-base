---
id: "ds-ml--19"
title: "Dự án khoa học dữ liệu hoàn chỉnh"
description: "Lập quy trình dự án học máy từ chọn bài toán, chuẩn bị dữ liệu đến đánh giá, diễn giải và báo cáo kết quả."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "pipeline", "chon-mo-hinh"]
objectives:
  - "Giải thích được các bước chính của một dự án khoa học dữ liệu hoàn chỉnh."
  - "Phân biệt được dữ liệu huấn luyện, kiểm định và kiểm tra trong quy trình chọn mô hình."
  - "Vận dụng Pipeline để tiền xử lý và so sánh một số mô hình mà không rò rỉ dữ liệu."
  - "Diễn giải kết quả và lập báo cáo nêu rõ giới hạn của mô hình."
prerequisites:
  - "Phân tích thành phần chính (PCA) từng bước"
assessment: true
---

# Dự án khoa học dữ liệu hoàn chỉnh
> [!SUMMARY] Tóm tắt nhanh
> Một dự án học máy tốt đi từ câu hỏi có thể hành động đến dữ liệu phù hợp, mô hình được đánh giá công bằng và báo cáo dễ hiểu. Quy trình này giúp tránh chọn mô hình chỉ vì một con số đẹp mà không biết nó có giải quyết đúng vấn đề hay không.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một mô hình không tự tạo ra giá trị nếu bài toán chưa rõ, dữ liệu không phù hợp hoặc kết quả không được giải thích cho người cần ra quyết định. Trong dự án thực tế, ta cần nối các việc đã học: khám phá và làm sạch dữ liệu, chọn đặc trưng, huấn luyện, đánh giá và trình bày kết quả. Bài này đưa các việc đó vào một quy trình thống nhất, dùng bộ dữ liệu công khai có sẵn trong scikit-learn để minh họa. Trọng tâm là lập luận có thể kiểm tra lại, không phải tìm một thuật toán thần kỳ.

## 2. Mục tiêu học tập
- [ ] Giải thích được các bước chính của một dự án khoa học dữ liệu hoàn chỉnh.
- [ ] Phân biệt được dữ liệu huấn luyện, kiểm định và kiểm tra trong quy trình chọn mô hình.
- [ ] Vận dụng Pipeline để tiền xử lý và so sánh một số mô hình mà không rò rỉ dữ liệu.
- [ ] Diễn giải kết quả và lập báo cáo nêu rõ giới hạn của mô hình.

## 3. Kiến thức cần chuẩn bị
Bài này tiếp nối [Phân tích thành phần chính (PCA) từng bước](./03-phan-tich-thanh-phan-chinh-pca-tung-buoc.md). Bạn nên nhớ rằng PCA tạo đặc trưng mới từ tổ hợp đặc trưng cũ, còn chọn đặc trưng giữ lại một tập con ban đầu. Cũng cần phân biệt dữ liệu đầu vào $X$ với nhãn cần dự đoán $y$; khi đánh giá, nhãn của tập kiểm tra không được dùng để huấn luyện hay điều chỉnh mô hình.

## 4. Thử đoán trước
1. Vì sao cần xác định người sẽ dùng dự đoán trước khi chọn chỉ số đánh giá?
2. Nếu chuẩn hóa dữ liệu trước khi chia tập, điều gì có thể rò rỉ từ tập kiểm tra?
3. Một mô hình đơn giản hơn nhưng dễ giải thích có thể hữu ích trong trường hợp nào?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ bài toán và dữ liệu
**data science project** (dự án khoa học dữ liệu) là chuỗi quyết định có mục tiêu: biến một câu hỏi thực tế thành phân tích hoặc mô hình có thể hỗ trợ hành động. Hãy viết rõ ai dùng kết quả, dự đoán điều gì, tại thời điểm nào và sai lầm nào gây tốn kém. Sau đó chọn dữ liệu có nhãn phù hợp, kiểm tra đơn vị quan sát, nguồn gốc, thời điểm thu thập và các cột có thể làm lộ đáp án.

Trong dự án mẫu, ta có thể chọn bộ dữ liệu ung thư vú Wisconsin dạng phân loại trong scikit-learn. Mỗi hàng biểu diễn một mẫu, các cột số là đặc trưng và nhãn có hai lớp. Đây là dữ liệu minh họa để học quy trình; nó không phải căn cứ để đưa ra chẩn đoán y tế.

### 5.2. Khám phá và làm sạch
**exploratory data analysis** (khám phá dữ liệu) giúp hiểu kích thước bảng, kiểu dữ liệu, phân bố nhãn, giá trị thiếu, giá trị bất thường và quan hệ giữa các cột. Cần hỏi dữ liệu đại diện cho đối tượng nào và có lệch lớp hay không. Một giá trị lạ có thể là lỗi nhập liệu, nhưng cũng có thể là trường hợp thật; không xóa chỉ vì nhìn khác số đông.

**data cleaning** (làm sạch dữ liệu) là sửa hoặc xử lý vấn đề có căn cứ. Với cột số có giá trị thiếu, có thể điền bằng trung vị; với cột phân loại, có thể dùng giá trị xuất hiện nhiều nhất. Việc học giá trị điền thiếu phải diễn ra chỉ trên phần huấn luyện của mỗi lần chia dữ liệu. Không dùng mã hóa nhãn làm đặc trưng đầu vào, và không giữ cột được tạo sau thời điểm cần dự đoán.

### 5.3. Tách dữ liệu và tránh rò rỉ
**data leakage** (rò rỉ dữ liệu) xảy ra khi thông tin không nên có tại thời điểm dự đoán lọt vào quá trình huấn luyện hoặc chọn mô hình. Chia dữ liệu thành tập huấn luyện và tập kiểm tra trước các bước tiền xử lý có tham số giúp mô phỏng đúng tình huống: mô hình chỉ được học từ dữ liệu đã có.

Trong tập huấn luyện, có thể dùng kiểm định chéo để so sánh ứng viên và điều chỉnh siêu tham số. Tập kiểm tra được giữ kín đến khi đã chốt quy trình. Nếu cứ nhìn điểm kiểm tra rồi sửa mô hình nhiều lần, tập đó dần trở thành một tập kiểm định và đánh giá cuối cùng mất tính độc lập.

### 5.4. Chọn đặc trưng và mô hình
**feature selection** (chọn đặc trưng) giữ một số cột ban đầu; **feature extraction** (trích xuất đặc trưng) biến đổi chúng sang biểu diễn mới, như PCA. Chọn đặc trưng có thể giúp giảm nhiễu và làm mô hình gọn hơn. Tuy nhiên, cần chọn trong từng lượt huấn luyện chứ không chọn một lần trên toàn bộ dữ liệu rồi mới đánh giá.

Bắt đầu với mô hình đơn giản làm mốc. Sau đó chọn vài ứng viên phù hợp kiểu dữ liệu và mục tiêu. Mô hình quá đơn giản có thể có bias cao và bỏ lỡ cấu trúc; mô hình quá phức tạp có thể có variance cao, khớp quá mức với dữ liệu huấn luyện. Với nhiều dữ liệu và nhiều đặc trưng, giảm chiều có thể hữu ích; lợi ích cần được kiểm chứng bằng đánh giá, không mặc định rằng nhiều thành phần PCA luôn tốt hơn.

### 5.5. Đóng gói Pipeline
**Pipeline** (quy trình xử lý nối tiếp) ghép các bước tiền xử lý với mô hình thành một quy trình duy nhất. Khi dùng kiểm định chéo, mỗi bước được khớp riêng trong phần huấn luyện của từng lượt, giảm rủi ro rò rỉ và giúp so sánh nhất quán.

```python
from sklearn.datasets import load_breast_cancer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_validate, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True, as_frame=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
model = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scale", StandardScaler()),
    ("classifier", LogisticRegression(max_iter=2000))
])
scores = cross_validate(model, X_train, y_train, cv=5,
                        scoring=["accuracy", "recall", "f1"])
model.fit(X_train, y_train)
test_scores = model.score(X_test, y_test)
```

Đây là khung minh họa, không in ra điểm số vì kết quả phụ thuộc phiên bản thư viện và cách chạy. Với bài toán mất cân bằng hoặc chi phí bỏ sót cao, cần chọn chỉ số phù hợp thay vì chỉ dựa vào accuracy. Có thể so sánh logistic regression với một mô hình cây hoặc rừng, nhưng phải dùng cùng cách chia và cùng tiêu chí.

### 5.6. Chọn chỉ số theo mục tiêu
**evaluation metric** (chỉ số đánh giá) diễn tả một khía cạnh hiệu quả. Accuracy là tỷ lệ dự đoán đúng chung; precision quan tâm trong các dự đoán dương tính có bao nhiêu đúng; recall quan tâm trong các trường hợp dương tính thật có bao nhiêu được tìm ra; F1 cân bằng precision và recall bằng trung bình điều hòa. Chỉ số tốt nhất phụ thuộc hậu quả sai lầm và cách vận hành.

| Tiêu chí | Câu hỏi cần trả lời | Điều cần cân nhắc |
|---|---|---|
| Accuracy | Bao nhiêu dự đoán đúng? | Có thể gây hiểu nhầm khi lớp lệch mạnh |
| Precision | Cảnh báo dương tính có đáng tin? | Quan trọng khi cảnh báo sai gây tốn kém |
| Recall | Bao nhiêu ca dương tính được phát hiện? | Quan trọng khi bỏ sót gây hậu quả lớn |
| Tốc độ và bộ nhớ | Mô hình có chạy kịp và vừa thiết bị? | Ràng buộc triển khai có thể loại ứng viên |
| Khả năng diễn giải | Có giải thích được kết quả và đặc trưng? | Có ích khi cần kiểm tra, giải trình hoặc hành động |

## 6. Giải thích chi tiết
Quy trình dự án có thể hình dung như sau:

```mermaid
flowchart LR
A["Câu hỏi và người dùng"] --> B["Chọn dữ liệu"]
B --> C["Khám phá và làm sạch"]
C --> D["Tách tập dữ liệu"]
D --> E["Pipeline và so sánh"]
E --> F["Đánh giá cuối"]
F --> G["Diễn giải và báo cáo"]
```

Việc chọn mô hình không chỉ dựa vào thuật toán. Hãy cân nhắc loại dữ liệu, lượng dữ liệu, số đặc trưng, chỉ số ưu tiên, tốc độ dự đoán, bộ nhớ và khả năng giải thích. Mô hình tuyến tính thường là mốc dễ diễn giải; cây có thể biểu đạt quan hệ phi tuyến nhưng cây quá sâu dễ khớp quá mức. Rừng cây có thể giảm biến động so với một cây đơn lẻ, nhưng thường phức tạp hơn khi giải thích. Đây là xu hướng, không phải bảo đảm cho mọi dữ liệu.

**hyperparameter tuning** (điều chỉnh siêu tham số) tìm cấu hình mô hình tốt hơn. GridSearchCV thử các tổ hợp đã liệt kê, hợp lý khi số tổ hợp nhỏ; RandomizedSearchCV lấy mẫu một số tổ hợp, hữu ích khi không gian tìm kiếm lớn. Dù cách nào, việc tìm kiếm phải đặt bên trong quy trình đánh giá trên tập huấn luyện. Sau đó so sánh các mô hình ứng viên với siêu tham số đã chọn và chỉ đánh giá cuối một lần trên tập kiểm tra.

> [!TIP] Mẹo chọn mô hình
> Hãy bắt đầu với mô hình đơn giản. Nếu đáp ứng mục tiêu, chi phí giải thích và bảo trì thấp hơn có thể có giá trị hơn một cải thiện nhỏ nhưng khó triển khai.

> [!WARNING] Giữ kín tập kiểm tra
> Không dùng kết quả trên tập kiểm tra để chọn đặc trưng, ngưỡng hay siêu tham số. Nếu đã dùng kết quả đó để ra quyết định, hãy xem nó như dữ liệu đã tham gia phát triển mô hình.

> [!NOTE] Diễn giải có giới hạn
> Tầm quan trọng đặc trưng cho biết mô hình sử dụng thông tin ra sao trong một cách tính cụ thể; nó không tự chứng minh quan hệ nhân quả. Đặc trưng tương quan cao cũng có thể khiến việc phân bổ tầm quan trọng không ổn định.

Báo cáo cần giúp người đọc tái dựng quyết định: câu hỏi, dữ liệu và cách chia, tiền xử lý, mô hình ứng viên, chỉ số, kết quả kiểm tra, lựa chọn cuối và giới hạn. Nêu rõ mô hình dự đoán điều gì, không dự đoán điều gì, và cần giám sát điều gì khi dữ liệu thực tế thay đổi. Kết quả tốt trên một bộ dữ liệu công khai không đảm bảo hiệu quả ngoài bối cảnh đó.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn phân loại mẫu bệnh phẩm thành hai nhãn để hỗ trợ nghiên cứu. Nhóm dùng bộ dữ liệu công khai trong scikit-learn làm bài tập, không dùng kết quả để quyết định chăm sóc người bệnh.

1. **Viết mục tiêu:** xác định đầu vào là các phép đo trên mẫu, đầu ra là nhãn nhị phân, người dùng là nhóm nghiên cứu. Nêu rõ bỏ sót lớp dương tính đáng quan tâm hơn cảnh báo nhầm hay ngược lại.
2. **Kiểm tra dữ liệu:** xem số hàng và cột, kiểu cột, phân bố nhãn, giá trị thiếu và các cột có thể rò rỉ nhãn. Không suy diễn rằng dữ liệu minh họa đại diện cho mọi cơ sở.
3. **Chia tập:** tách tập kiểm tra có phân tầng theo nhãn để giữ tỷ lệ lớp gần với dữ liệu ban đầu. Giữ tập này ngoài mọi quyết định chọn mô hình.
4. **Lập ứng viên:** tạo Pipeline gồm điền thiếu, chuẩn hóa và logistic regression. Tạo Pipeline tương tự cho mô hình cây. So sánh bằng kiểm định chéo trên tập huấn luyện, theo recall nếu bỏ sót là ưu tiên, đồng thời ghi precision để hiểu đánh đổi.
5. **Chốt và đánh giá:** chọn mô hình dựa trên chỉ số, độ ổn định qua các lượt và khả năng vận hành. Khớp trên toàn bộ tập huấn luyện, rồi tính các chỉ số đã định trước trên tập kiểm tra đúng một lần.
6. **Diễn giải và báo cáo:** trình bày ma trận nhầm lẫn, các chỉ số, quy trình chia, đặc trưng quan trọng theo phương pháp phù hợp và giới hạn dữ liệu. Không gọi chỉ số kiểm tra là bằng chứng cho hiệu quả lâm sàng.

## 8. Thực hành
Dùng một bộ dữ liệu phân loại công khai có sẵn trong scikit-learn. Tự lập kế hoạch so sánh logistic regression với một mô hình cây. Viết ra các quyết định sau trước khi chạy:

- [ ] Nêu câu hỏi, người dùng dự kiến và loại sai lầm cần giảm.
- [ ] Ghi kích thước dữ liệu, kiểu đặc trưng, phân bố nhãn và vấn đề chất lượng quan sát được.
- [ ] Chọn cách chia tập; giữ tập kiểm tra riêng.
- [ ] Dựng Pipeline cho tiền xử lý và từng mô hình.
- [ ] Chọn chỉ số chính và một chỉ số bổ sung, giải thích lý do.
- [ ] So sánh trên tập huấn luyện bằng kiểm định chéo; chỉ dùng tập kiểm tra sau khi chốt lựa chọn.
- [ ] Viết kết luận gồm kết quả, giới hạn và bước kiểm tra tiếp theo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý xác định trước chi phí tương đối của bỏ sót và cảnh báo nhầm, dùng một phép chia có thể tái lập và đặt mọi bước học từ dữ liệu trong Pipeline. Logistic regression và cây được so sánh bằng cùng các phân vùng kiểm định chéo. Nếu bỏ sót là ưu tiên, recall có thể là chỉ số chính, nhưng precision và ma trận nhầm lẫn vẫn cần được báo cáo. Sau khi chọn cấu hình bằng dữ liệu huấn luyện, đánh giá một lần trên tập kiểm tra. Kết luận phải giới hạn trong dữ liệu minh họa và không khẳng định quan hệ nhân quả hay khả năng áp dụng y tế.

</details>

## 9. Những lỗi thường gặp
- **Nhầm điểm kiểm định với điểm kiểm tra** — kiểm định hỗ trợ chọn mô hình; kiểm tra ước lượng hiệu quả cuối sau khi quyết định đã chốt.
- **Nhầm tiền xử lý trước chia tập với xử lý an toàn** — mọi bước học tham số như điền thiếu, chuẩn hóa và chọn đặc trưng cần khớp trong từng phần huấn luyện.
- **Nhầm accuracy cao với mô hình phù hợp** — xem phân bố lớp và hậu quả của từng loại sai trước khi chọn chỉ số.
- **Nhầm tầm quan trọng đặc trưng với nguyên nhân** — mô hình cho thấy liên hệ trong dự đoán, không tự chứng minh điều gì gây ra kết quả.

## 10. Giải thích bằng lời của bạn
1. Vì sao cần chuyển một nhu cầu thực tế thành mục tiêu dự đoán cụ thể?
2. Pipeline ngăn một dạng rò rỉ dữ liệu như thế nào?
3. Khi nào recall có thể phù hợp hơn accuracy?
4. Một báo cáo dự án cần nêu giới hạn nào để người đọc không hiểu quá mức kết quả?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của tập kiểm tra trong một dự án phân loại là gì?

A. Ước lượng hiệu quả cuối trên dữ liệu chưa tham gia chọn mô hình  
B. Tìm giá trị điền thiếu dùng chung cho toàn bộ dữ liệu  
C. Chọn ngưỡng dự đoán sau mỗi lần xem kết quả  
D. Tăng số hàng được đưa vào quá trình huấn luyện  

**Đáp án:** A. **Giải thích:** Tập kiểm tra được giữ lại đến khi quy trình đã chốt; các lựa chọn B và C làm dữ liệu kiểm tra tham gia phát triển, còn D mô tả thay đổi dữ liệu chứ không phải mục đích đánh giá.

### Câu 2

Khi mục tiêu là giảm số trường hợp dương tính thật bị bỏ sót, chỉ số nào thường cần được chú ý?

A. Accuracy, vì nó tính đúng mọi lớp như nhau  
B. Recall, vì nó đo phần dương tính thật được phát hiện  
C. Precision, vì nó đo tỷ lệ âm tính được nhận diện  
D. Thời gian huấn luyện, vì nó thay thế đánh giá lỗi  

**Đáp án:** B. **Giải thích:** Recall đo tỷ lệ dương tính thật được mô hình tìm ra; precision tập trung vào độ tin cậy của dự đoán dương tính, còn accuracy và thời gian không trực tiếp đo bỏ sót lớp dương.

### Câu 3

Cách nào giảm rủi ro rò rỉ khi chuẩn hóa dữ liệu trong kiểm định chéo?

A. Chuẩn hóa toàn bộ dữ liệu rồi chia các fold  
B. Dùng trung bình và độ lệch chuẩn của tập kiểm tra  
C. Đặt bước chuẩn hóa trong Pipeline được khớp ở từng fold  
D. Chuẩn hóa nhãn cùng với các đặc trưng đầu vào  

**Đáp án:** C. **Giải thích:** Pipeline chỉ khớp bộ chuẩn hóa trên phần huấn luyện của mỗi fold; chuẩn hóa toàn bộ dữ liệu hoặc dùng thống kê tập kiểm tra làm lộ thông tin, còn nhãn không được chuẩn hóa như đặc trưng.

### Câu 4

Giả sử một nhóm dự báo sự cố để nhân viên xử lý sớm, và bỏ sót sự cố gây hậu quả lớn. Nhóm nên làm gì khi chọn mô hình? (chọn nhiều)

A. Ưu tiên xem recall cùng ma trận nhầm lẫn  
B. Chỉ chọn accuracy cao nhất dù lớp sự cố hiếm  
C. Bỏ qua chi phí cảnh báo sai vì recall là đủ  
D. So sánh precision và yêu cầu vận hành cùng recall  

**Đáp án:** A, D. **Giải thích:** Recall giúp theo dõi bỏ sót, còn precision và yêu cầu vận hành cho biết đánh đổi do cảnh báo nhầm; accuracy đơn lẻ có thể che khuất lỗi lớp hiếm và không nên bỏ qua chi phí cảnh báo.

### Câu 5

Đúng hay sai: Nếu xem điểm trên tập kiểm tra rồi điều chỉnh siêu tham số, điểm cuối trên tập đó vẫn là đánh giá độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi kết quả kiểm tra ảnh hưởng đến điều chỉnh siêu tham số, tập kiểm tra đã tham gia phát triển mô hình và không còn là đánh giá độc lập.

### Câu 6

GridSearchCV và RandomizedSearchCV khác nhau thế nào trong điều chỉnh siêu tham số?

A. GridSearchCV thử các tổ hợp đã liệt kê; RandomizedSearchCV lấy mẫu một số tổ hợp  
B. GridSearchCV chỉ dùng cho hồi quy; RandomizedSearchCV chỉ dùng cho phân loại  
C. GridSearchCV đánh giá trên tập kiểm tra; RandomizedSearchCV dùng tập huấn luyện  
D. GridSearchCV chọn đặc trưng; RandomizedSearchCV luôn giảm chiều bằng PCA  

**Đáp án:** A. **Giải thích:** GridSearchCV duyệt lưới tổ hợp đã định, còn RandomizedSearchCV lấy mẫu từ không gian tham số; cả hai có thể áp dụng cho nhiều loại tác vụ và cần đặt trong quy trình đánh giá đúng.

### Câu 7

Vì sao báo cáo dự án cần nêu giới hạn dữ liệu và cách chia tập?

**Đáp án:** Cách chia cho biết kết quả được ước lượng như thế nào và giới hạn dữ liệu giúp người đọc biết kết luận áp dụng đến đâu. Thiếu các thông tin này dễ khiến một điểm số trên dữ liệu minh họa bị hiểu thành bảo đảm cho bối cảnh khác.

## 12. Tóm tắt kiến thức
- Bắt đầu dự án bằng câu hỏi, người dùng, thời điểm dự đoán và hậu quả sai lầm.
- Khám phá dữ liệu để hiểu chất lượng, phân bố và khả năng rò rỉ trước khi chọn cách xử lý.
- Dùng Pipeline và kiểm định chéo trên tập huấn luyện để so sánh các mô hình công bằng.
- Chọn chỉ số theo mục tiêu, đồng thời cân nhắc tốc độ, bộ nhớ và khả năng diễn giải.
- Giữ tập kiểm tra kín đến cuối; báo cáo quy trình, kết quả và giới hạn một cách rõ ràng.

## 13. Tài liệu tham khảo
- Khoa học dữ liệu và Machine Learning nhập môn với Python
- *An Introduction to Statistical Learning*
- *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*
- Tài liệu chuẩn về scikit-learn Pipeline, kiểm định chéo và lựa chọn mô hình

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Chọn mô hình và giảm chiều](./05-on-tap-chon-mo-hinh-va-giam-chieu.md) để hệ thống hóa cách đánh giá, chọn mô hình và giảm chiều trước khi kết thúc khóa.
