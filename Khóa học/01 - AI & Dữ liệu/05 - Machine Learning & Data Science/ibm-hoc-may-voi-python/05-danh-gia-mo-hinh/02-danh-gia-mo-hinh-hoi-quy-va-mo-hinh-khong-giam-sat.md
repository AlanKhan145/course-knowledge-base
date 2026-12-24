---
id: "ibm-ml--21"
title: "Đánh giá mô hình hồi quy và mô hình không giám sát"
description: "Bạn sẽ chọn và diễn giải các chỉ số phù hợp để đánh giá mô hình hồi quy, phân cụm và giảm chiều."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "hoi-quy", "phan-cum"]
objectives:
  - "Giải thích và tính MAE, MSE, RMSE, R² từ dự đoán hồi quy."
  - "So sánh đánh giá nội tại, ngoại tại, kinh nghiệm và tính ổn định của phân cụm."
  - "Liệt kê cách đánh giá kết quả phân cụm và giảm chiều bằng chỉ số và trực quan hóa."
  - "Vận dụng nhiều bằng chứng để chọn cách đánh giá phù hợp với bài toán."
prerequisites:
  - "Đánh giá mô hình phân loại"
assessment: true
---

# Đánh giá mô hình hồi quy và mô hình không giám sát

> [!SUMMARY] Tóm tắt nhanh
> Bài học này giúp đo sai số của dự đoán liên tục và đánh giá cấu trúc phân cụm, giảm chiều khi không phải lúc nào cũng có nhãn đúng. Kết hợp chỉ số với biểu đồ giúp tránh kết luận sai từ một con số đơn lẻ.

## 1. Tổng quan

Sau khi biết cách đánh giá phân loại bằng Accuracy, Precision, Recall và F1, ta cần cách đo khác cho bài toán dự đoán giá trị liên tục. Với học không giám sát, khó khăn lớn hơn: thường không có nhãn chuẩn để xác nhận từng cụm. Bài này giới thiệu các chỉ số hồi quy, các nhóm đánh giá phân cụm và cách xem xét kết quả giảm chiều. Đây là bài thứ hai trong Module 5, trước khi học cách xác thực mô hình bằng cross-validation và tránh rò rỉ dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích và tính MAE, MSE, RMSE, R² từ dự đoán hồi quy.
- [ ] So sánh đánh giá nội tại, ngoại tại, kinh nghiệm và tính ổn định của phân cụm.
- [ ] Liệt kê cách đánh giá kết quả phân cụm và giảm chiều bằng chỉ số và trực quan hóa.
- [ ] Vận dụng nhiều bằng chứng để chọn cách đánh giá phù hợp với bài toán.

## 3. Kiến thức cần chuẩn bị

Đọc [Đánh giá mô hình phân loại](./01-danh-gia-mo-hinh-phan-loai.md) để nhớ rằng chỉ số phải phù hợp với mục tiêu và chi phí sai lầm. Với hồi quy, **giá trị mục tiêu** là con số liên tục; với phân cụm, các nhãn cụm do thuật toán đặt tên không nhất thiết là nhãn đúng. Sai số của một quan sát có thể viết là $e_i = y_i - \hat{y}_i$, trong đó $y_i$ là giá trị thật và $\hat{y}_i$ là dự đoán.

## 4. Thử đoán trước

1. Nếu một mô hình có vài sai số rất lớn, chỉ số nào sẽ phạt chúng mạnh hơn: MAE hay MSE?
2. Có thể kết luận hai cụm là tốt chỉ vì chúng có màu khác nhau trên biểu đồ không?
3. Nếu không có nhãn chuẩn, cách nào vẫn cho phép đánh giá cấu trúc cụm?

## 5. Kiến thức cốt lõi

### 5.1. Sai số hồi quy nhìn theo nhiều cách

**Hồi quy** (regression) dự đoán giá trị liên tục, chẳng hạn điểm thi, giá nhà hoặc thời gian giao hàng. Sai số là chênh lệch giữa giá trị thực tế và giá trị dự đoán. Dấu âm hay dương cho biết dự đoán thấp hay cao; khi tổng hợp hiệu năng, ta thường cần cách xử lý dấu để sai số không triệt tiêu nhau.

### 5.2. MAE, MSE và RMSE

**Mean Absolute Error (MAE, sai số tuyệt đối trung bình)** lấy trung bình độ lớn của sai số:

$$MAE = \frac{1}{n}\sum_{i=1}^{n}|y_i-\hat{y}_i|$$

**Mean Squared Error (MSE, sai số bình phương trung bình)** bình phương từng sai số trước khi lấy trung bình:

$$MSE = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{y}_i)^2$$

**Root Mean Squared Error (RMSE, căn bậc hai sai số bình phương trung bình)** là căn bậc hai của MSE. MAE dễ diễn giải theo đơn vị mục tiêu, còn MSE nhấn mạnh các sai số lớn. RMSE trở lại đơn vị ban đầu nên thường dễ giải thích hơn MSE, nhưng vẫn nhạy với sai số lớn.

Ví dụ minh họa, sai số của ba dự đoán là $1$, $-1$ và $3$ điểm. Tính tay: MAE bằng $(1+1+3)/3 = 5/3$ điểm; MSE bằng $(1+1+9)/3 = 11/3$ điểm bình phương; RMSE bằng $\sqrt{11/3}$ điểm. MSE và RMSE khiến sai số 3 điểm có trọng số lớn hơn so với cách lấy trị tuyệt đối.

### 5.3. R-squared

**R-squared (R², hệ số xác định)** biểu thị mức độ biến thiên của đầu ra được mô hình giải thích so với dự đoán bằng trung bình trên cùng tập đánh giá. Giá trị 1 biểu thị khớp hoàn hảo; 0 tương ứng với mức hiệu năng của cách dự đoán trung bình theo định nghĩa chuẩn; giá trị âm cho biết mô hình tệ hơn mốc trung bình đó. R² không phải phần trăm dự đoán đúng, và không cho biết sai số tính theo đơn vị thực tế.

> [!NOTE] Diễn giải R²
> Cụm “đoán ngẫu nhiên” dễ gây hiểu nhầm. Mốc so sánh của R² chuẩn là dự đoán trung bình, không phải một dự đoán ngẫu nhiên tùy ý. Vì vậy R² âm nghĩa là mô hình kém hơn mốc trung bình trên tập đang xét.

### 5.4. Bốn góc nhìn đánh giá phân cụm

**Học không giám sát** (unsupervised learning) thường không có nhãn đúng để so sánh trực tiếp kết quả. Ta có thể dùng **heuristics** (kỹ thuật kinh nghiệm): dựa vào hiểu biết miền và trực quan hóa để xem cụm có hữu ích, dễ diễn giải hay không.

**Internal evaluation** (đánh giá nội tại) không cần nhãn gốc. **Silhouette Score** (điểm silhouette) nằm trong khoảng từ -1 đến 1; giá trị cao hơn thường cho thấy điểm gần cụm của mình và tách biệt hơn với cụm khác. **Davies-Bouldin Index** (chỉ số Davies-Bouldin) càng thấp càng tốt. **Inertia** (quán tính trong K-means) là tổng bình phương khoảng cách trong cụm đến tâm cụm; thấp hơn thể hiện các điểm gần tâm hơn, nhưng thường giảm khi tăng số cụm nên không tự nó quyết định số cụm phù hợp.

**External evaluation** (đánh giá ngoại tại) so sánh cụm với nhãn thật khi nhãn đó có sẵn. **Adjusted Rand Index (ARI, chỉ số Rand hiệu chỉnh)** có miền giá trị [-1, 1], trong đó 1 là trùng khớp hoàn hảo. **Normalized Mutual Information (NMI, thông tin tương hỗ chuẩn hóa)** nằm trong [0, 1], đo lượng thông tin chung giữa phân cụm và nhãn thật. **Fowlkes-Mallows Index (FMI)** là trung bình hình học của precision và recall khi xem các cặp điểm có cùng cụm.

**Stability evaluation** (đánh giá tính ổn định) kiểm tra xem kết quả phân cụm có thay đổi nhiều khi dữ liệu có nhiễu hoặc được chia lại hay không. Một cấu trúc hữu ích thường không biến mất chỉ vì thay đổi nhỏ trong dữ liệu.

| Cách đánh giá | Cần nhãn thật? | Ví dụ công cụ | Cách đọc |
|---|---|---|---|
| Kinh nghiệm | Không | Hiểu biết miền, trực quan hóa | Cụm có ý nghĩa thực tế không? |
| Nội tại | Không | Silhouette, Davies-Bouldin, Inertia | Đo độ gắn kết và tách biệt theo tiêu chí chỉ số |
| Ngoại tại | Có | ARI, NMI, FMI | So kết quả cụm với nhãn có sẵn |
| Ổn định | Không nhất thiết | Chạy lại với nhiễu hoặc cách chia khác | Kết quả có bền vững không? |

### 5.5. Đánh giá giảm chiều

**Dimensionality reduction** (giảm chiều) biến dữ liệu thành ít chiều hơn để trực quan hóa hoặc làm đầu vào gọn hơn. **Explained Variance Ratio** (tỷ lệ phương sai giải thích) của PCA cho biết phần phương sai được giữ lại bởi các thành phần chính. Trong biểu đồ phương sai giải thích, có thể quan sát số lượng **principal components** (thành phần chính) và phần phương sai tương ứng.

**Reconstruction Error** (sai số tái tạo) đo độ khác biệt giữa dữ liệu ban đầu và dữ liệu được dựng lại từ không gian giảm chiều. **Neighborhood Preservation** (bảo toàn lân cận) xem các điểm vốn là láng giềng có còn gần nhau sau biến đổi hay không; điều này đặc biệt quan trọng khi đánh giá t-SNE và UMAP. Không có chỉ số đơn lẻ nào thay thế được việc kiểm tra mục đích sử dụng và cấu trúc dữ liệu.

### 5.6. Biểu đồ bổ sung cho chỉ số

Biểu đồ đường hồi quy cùng các điểm dữ liệu thực giúp phát hiện xu hướng mà chỉ số tổng hợp che khuất. Scatter plot sau PCA, t-SNE hoặc UMAP giúp quan sát phân bố cụm; silhouette plot cho thấy điểm nào được gán rõ ràng hay mơ hồ. Heatmap confusion matrix có thể dùng để đối chiếu cụm với nhãn thật, nhưng cần nhớ tên cụm không tương ứng cố định với tên nhãn. Trực quan hóa là bằng chứng hỗ trợ, không phải phép chứng minh rằng mô hình đúng.

```mermaid
flowchart TD
  A["Loại bài toán"] --> B["Hồi quy"]
  A --> C["Phân cụm"]
  A --> D["Giảm chiều"]
  B --> E["MAE MSE RMSE R²"]
  C --> F["Nội tại ngoại tại ổn định"]
  D --> G["Phương sai tái tạo lân cận"]
  E --> H["Kết hợp chỉ số và biểu đồ"]
  F --> H
  G --> H
```

## 6. Giải thích chi tiết

Không tồn tại một chỉ số tốt nhất cho mọi bài toán. Nếu sai số lớn gây hậu quả nghiêm trọng, MSE hoặc RMSE có thể làm nổi bật chúng; nếu muốn mô tả sai lệch điển hình theo đơn vị dễ hiểu, MAE thường trực quan hơn. Khi so sánh mô hình, hãy dùng cùng tập đánh giá và cùng cách tính. R² bổ sung góc nhìn về mức cải thiện so với mốc trung bình, nhưng nên xem cùng MAE hoặc RMSE để biết sai số thực tế lớn cỡ nào.

> [!TIP] Chọn chỉ số
> Trước khi chọn metric, hỏi: sai số nào gây tốn kém, đơn vị nào người dùng hiểu, và có nhãn chuẩn hay không? Ghi rõ tập dữ liệu và cách tính để so sánh công bằng.

Với phân cụm, chỉ số nội tại đánh giá cấu trúc theo hình học, không biết mục đích nghiệp vụ. Một cụm có thể gọn và tách biệt nhưng không hữu ích cho quyết định. Ngược lại, nhãn có sẵn có thể không hoàn hảo hoặc không khớp với mục tiêu mới; khi đó ARI, NMI và FMI cũng chỉ đo mức đồng thuận với nhãn ấy. Kết hợp kiểm tra miền, chỉ số nội tại, nhãn nếu có, và độ ổn định sẽ tạo bằng chứng đa chiều.

> [!WARNING] Cẩn thận với Inertia
> Inertia giảm khi K-means được phép tạo thêm cụm. Không chọn số cụm chỉ bằng cách tìm giá trị nhỏ nhất; hãy cân nhắc cấu trúc, độ ổn định, mục tiêu và các chỉ số khác.

Trong giảm chiều, PCA giữ phương sai theo hướng tuyến tính, còn t-SNE và UMAP thường được dùng để biểu diễn cấu trúc lân cận. Khoảng cách nhìn thấy trên một biểu đồ hai chiều có thể không phản ánh đầy đủ khoảng cách trong không gian ban đầu. Vì vậy, hãy xem biểu đồ như công cụ khám phá và đối chiếu thêm với explained variance ratio, reconstruction error hoặc neighborhood preservation phù hợp.

## 7. Ví dụ minh họa

Giả sử một nhóm dự đoán điểm thi cho ba học viên. Giá trị thật lần lượt là 60, 70, 80; mô hình dự đoán 62, 68, 75.

1. Tính sai số thực trừ dự đoán: $-2$, $2$, $5$. Ta giữ dấu ở bước này để biết hướng lệch.
2. Lấy trị tuyệt đối: 2, 2, 5. MAE tính tay là $9/3 = 3$ điểm, dễ diễn giải là độ lệch tuyệt đối trung bình 3 điểm.
3. Bình phương sai số: 4, 4, 25. MSE tính tay là $33/3 = 11$ điểm bình phương; RMSE là $\sqrt{11}$ điểm. Sai số 5 điểm bị phạt mạnh hơn.
4. R² cần so tổng sai số bình phương với biến thiên quanh trung bình của giá trị thật. Ở đây trung bình thật là 70, tổng bình phương sai số là 33, tổng bình phương quanh trung bình là 200, nên R² tính tay bằng $1 - 33/200 = 0.835$. Mô hình giải thích phần lớn biến thiên trong ví dụ, nhưng MAE/RMSE vẫn cần thiết để hiểu độ lệch theo điểm.

Giả sử một đội phân nhóm khách hàng không có nhãn chuẩn. Họ có thể xem silhouette và Davies-Bouldin, kiểm tra inertia khi thay đổi số cụm, rồi hỏi chuyên gia nghiệp vụ xem các nhóm có hành động khác nhau được không. Nếu dữ liệu bị nhiễu nhẹ mà các nhóm đổi hoàn toàn, kết quả thiếu ổn định dù một chỉ số nội tại có vẻ thuận lợi.

## 8. Thực hành

Một mô hình hồi quy có giá trị thật $[10, 12, 14]$ và dự đoán $[8, 12, 17]$. Tính MAE, MSE và RMSE bằng tay. Sau đó trả lời vì sao không nên chỉ báo cáo một chỉ số. Cuối cùng, chọn cách đánh giá cho tình huống phân cụm không có nhãn và tình huống có nhãn tham chiếu.

- [ ] Viết ba sai số theo quy ước thật trừ dự đoán.
- [ ] Tính MAE, MSE, RMSE và ghi đúng đơn vị.
- [ ] Nêu một chỉ số nội tại và một kiểm tra bổ sung cho phân cụm không nhãn.
- [ ] Nêu một chỉ số ngoại tại phù hợp khi có nhãn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Sai số là $2, 0, -3$, nên trị tuyệt đối là $2, 0, 3$ và bình phương là $4, 0, 9$. MAE tính tay bằng $5/3$; MSE bằng $13/3$; RMSE bằng $\sqrt{13/3}$. MAE diễn giải sai lệch tuyệt đối theo đơn vị mục tiêu, còn RMSE nhấn mạnh hơn sai số lớn. Với phân cụm không nhãn có thể xem Silhouette Score cùng đánh giá ổn định hoặc ý nghĩa miền; khi có nhãn tham chiếu, có thể dùng ARI, NMI hoặc FMI.

</details>

## 9. Những lỗi thường gặp

- **Nhầm MSE với RMSE** — MSE có đơn vị bình phương; RMSE lấy căn nên trở về đơn vị mục tiêu.
- **Nhầm R² âm với “độ chính xác âm”** — R² âm là hiệu năng kém hơn mốc dự đoán trung bình trên tập đánh giá, không phải tỷ lệ dự đoán đúng âm.
- **Nhầm Inertia thấp với phân cụm tốt** — Inertia chỉ đo độ gần tâm trong K-means và thường giảm khi tăng số cụm; cần xem thêm các tiêu chí khác.
- **Nhầm biểu đồ đẹp với bằng chứng đủ** — scatter plot sau giảm chiều có thể làm cấu trúc trông rõ hơn; cần xét chỉ số, mục tiêu và độ ổn định.

## 10. Giải thích bằng lời của bạn

1. Vì sao MAE và RMSE có thể kể hai câu chuyện khác nhau về cùng một mô hình?
2. Hãy giải thích R² bằng lời và nêu ý nghĩa của giá trị âm.
3. Khi nào bạn chọn đánh giá nội tại, ngoại tại hoặc ổn định cho phân cụm?
4. Vì sao explained variance ratio và neighborhood preservation trả lời những câu hỏi khác nhau?

## 11. Câu hỏi ôn tập

### Câu 1

Chỉ số nào là trung bình độ lớn sai số và giữ nguyên đơn vị của biến mục tiêu?

A. MAE  
B. MSE  
C. Inertia  
D. R²  

**Đáp án:** A. **Giải thích:** MAE lấy trung bình trị tuyệt đối sai số. MSE bình phương sai số, Inertia đo độ phân tán trong cụm K-means, còn R² so sánh mức giải thích biến thiên với mốc trung bình.

### Câu 2

Điều gì phân biệt RMSE với MSE?

A. RMSE cần nhãn cụm còn MSE thì không.  
B. RMSE là căn bậc hai của MSE và có đơn vị như biến mục tiêu.  
C. RMSE luôn nhỏ hơn MAE.  
D. RMSE chỉ áp dụng cho hồi quy logistic.  

**Đáp án:** B. **Giải thích:** Lấy căn bậc hai đưa MSE về đơn vị gốc. RMSE không cần nhãn cụm, không luôn nhỏ hơn MAE, và dùng cho hồi quy nói chung.

### Câu 3

Phát biểu nào đúng về R² trong đánh giá hồi quy?

A. R² luôn nằm trong khoảng từ 0 đến 1 trên mọi tập đánh giá.  
B. R² bằng 1 khi mô hình khớp hoàn hảo và có thể âm nếu kém hơn mốc trung bình.  
C. R² là phần trăm quan sát được dự đoán chính xác tuyệt đối.  
D. R² có cùng đơn vị với giá trị mục tiêu.  

**Đáp án:** B. **Giải thích:** R² có thể âm trên tập đánh giá nếu mô hình kém hơn dự đoán trung bình. Nó không phải tỷ lệ dự đoán đúng và không có đơn vị của mục tiêu.

### Câu 4

Một nhóm không có nhãn gốc muốn đánh giá mức gắn kết và tách biệt của cụm. Chọn phát biểu đúng.

A. Chỉ số nội tại như Silhouette Score có thể dùng mà không cần nhãn.  
B. ARI là lựa chọn duy nhất vì không cần nhãn tham chiếu.  
C. FMI đo trực tiếp sai số bình phương của hồi quy.  
D. Confusion matrix luôn xác định chất lượng cụm không nhãn.  

**Đáp án:** A. **Giải thích:** Đánh giá nội tại không cần nhãn gốc. ARI và FMI là chỉ số ngoại tại dựa trên so sánh cặp với nhãn tham chiếu; confusion matrix cần có nhãn để đối chiếu.

### Câu 5

Một dự án có nhãn thật và muốn đo mức đồng thuận giữa cụm với nhãn. Chọn các chỉ số ngoại tại phù hợp (chọn nhiều).

A. Adjusted Rand Index  
B. Davies-Bouldin Index  
C. Normalized Mutual Information  
D. Fowlkes-Mallows Index  

**Đáp án:** A, C, D. **Giải thích:** ARI, NMI và FMI đối chiếu phân cụm với nhãn hoặc quan hệ cặp từ nhãn. Davies-Bouldin là chỉ số nội tại, không cần nhãn.

### Câu 6

Đúng hay sai: Nếu inertia của K-means giảm thì số cụm mới chắc chắn phù hợp hơn với mục tiêu sử dụng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Inertia thường giảm khi tăng số cụm, nhưng điều đó không chứng minh các cụm hữu ích hoặc phù hợp. Cần thêm tiêu chí như cấu trúc, độ ổn định và ý nghĩa nghiệp vụ.

### Câu 7

Vì sao nên phối hợp chỉ số và trực quan hóa khi đánh giá mô hình?

**Đáp án:** Chỉ số tóm tắt một khía cạnh như độ lớn sai số hoặc mức gắn kết cụm, còn biểu đồ giúp phát hiện xu hướng, điểm bất thường và cấu trúc mơ hồ. Nhiều bằng chứng cùng phù hợp sẽ hỗ trợ kết luận đáng tin cậy hơn một con số đơn lẻ.

## 12. Tóm tắt kiến thức

- Hồi quy dự đoán giá trị liên tục; MAE dễ diễn giải, MSE phạt mạnh sai số lớn, RMSE trở về đơn vị mục tiêu.
- R² so sánh khả năng giải thích biến thiên với mốc trung bình; giá trị âm biểu thị kết quả kém hơn mốc đó.
- Phân cụm có thể được đánh giá bằng heuristics, chỉ số nội tại, chỉ số ngoại tại khi có nhãn, và kiểm tra tính ổn định.
- PCA, t-SNE và UMAP cần được xem xét bằng mục tiêu thích hợp như phương sai giữ lại, sai số tái tạo và bảo toàn lân cận.
- Không một chỉ số nào phù hợp mọi trường hợp; hãy kết hợp chỉ số, trực quan hóa và hiểu biết miền.

## 13. Tài liệu tham khảo

- Machine Learning with Python (IBM) — ghi chú học của khóa.
- MAE, MSE, RMSE và hệ số xác định R².
- Silhouette Score, Davies-Bouldin Index, Adjusted Rand Index, Normalized Mutual Information và Fowlkes-Mallows Index.
- Explained variance, reconstruction error và neighborhood preservation.

## 14. Bài học tiếp theo

Tiếp tục với [Cross-validation, regularization và rò rỉ dữ liệu](./03-cross-validation-regularization-va-ro-ri-du-lieu.md) để học cách ước lượng khả năng tổng quát hóa và giữ cho đánh giá không bị rò rỉ thông tin.
