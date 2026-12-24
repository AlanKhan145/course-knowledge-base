---
id: "ds-ml--06"
title: "Hồi quy và cách đánh giá"
description: "Giải thích hồi quy và vận dụng các chỉ số sai số để đánh giá dự đoán số liên tục."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "hoi-quy", "danh-gia-mo-hinh"]
objectives:
  - "Giải thích hồi quy và phân biệt dự đoán với nhãn thực tế."
  - "Tính sai số, MAE, MSE và RMSE từ các dự đoán nhỏ."
  - "So sánh các chỉ số hồi quy và nêu giới hạn của chúng."
  - "Vận dụng quy trình đánh giá để nhận xét một mô hình hồi quy."
prerequisites:
  - "Phân loại và các chỉ số đánh giá"
assessment: true
---

# Hồi quy và cách đánh giá

> [!SUMMARY] Tóm tắt nhanh
> Hồi quy dự đoán một đại lượng số, chẳng hạn giá nhà, từ các đặc trưng đầu vào. Bài này chỉ cách đọc dự đoán, đối chiếu với giá trị thật và chọn chỉ số phù hợp để đánh giá sai số.

## 1. Tổng quan

Trong học có giám sát, mỗi ví dụ huấn luyện thường có đặc trưng và một nhãn đã biết. Với bài toán giá nhà, diện tích, số tầng và thành phố có thể là đặc trưng; giá nhà là nhãn cần dự đoán. Khác với phân loại, đầu ra hồi quy thường là một con số trên một thang đo, không phải một lớp như “đạt” hoặc “không đạt”. Sau khi học về phân loại và các chỉ số đánh giá, ta chuyển sang cách đánh giá dự đoán số liên tục. Đây là bước giúp ta biết mô hình sai lệch bao nhiêu và sai lệch đó có đáng kể trong bối cảnh sử dụng hay không.

## 2. Mục tiêu học tập

- [ ] Giải thích hồi quy và phân biệt dự đoán với nhãn thực tế.
- [ ] Tính sai số, MAE, MSE và RMSE từ các dự đoán nhỏ.
- [ ] So sánh các chỉ số hồi quy và nêu giới hạn của chúng.
- [ ] Vận dụng quy trình đánh giá để nhận xét một mô hình hồi quy.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách chia dữ liệu thành tập huấn luyện và tập kiểm tra trong [Phân loại và các chỉ số đánh giá](./02-phan-loai-va-cac-chi-so-danh-gia.md). Mô hình học từ dữ liệu huấn luyện; đánh giá trên dữ liệu chưa dùng để học giúp ước lượng khả năng dự đoán trên ví dụ mới. Một **feature** (đặc trưng) là thông tin đầu vào, còn **label** (nhãn) là giá trị mục tiêu đã biết trong dữ liệu.

## 4. Thử đoán trước

1. Nếu mô hình dự đoán giá nhà là 3,45 còn giá thực tế là 3,75, sai số có dấu bằng bao nhiêu?
2. Khi hai dự đoán lệch nhau như nhau, chỉ số nào phạt sai số lớn mạnh hơn: MAE hay MSE?
3. Vì sao không nên đánh giá mô hình chỉ bằng các ví dụ nó đã dùng để học?

## 5. Kiến thức cốt lõi

### 5.1. Hồi quy dự đoán giá trị số

**Regression** (hồi quy) là nhóm bài toán học có giám sát trong đó mô hình dự đoán một giá trị số. Giá nhà là ví dụ trực quan: mô hình nhận các thông tin như diện tích, số tầng và thành phố, rồi trả về một mức giá dự đoán. Đầu ra có thể là số thập phân; mô hình không nhất thiết phải dự đoán đúng từng chữ số.

Giả sử một bộ dữ liệu ghi diện tích 40, số tầng 6, thành phố Hồ Chí Minh và một đặc trưng nhị phân “trong ngõ” là No. Mô hình cho dự đoán 3,45, trong khi nhãn giá thực tế là 3,75. Đơn vị giá không được nêu, vì vậy ta chỉ so sánh các con số, không gán thêm đơn vị.

### 5.2. Dự đoán và nhãn

**Prediction** (dự đoán) là đầu ra mô hình tạo ra cho một ví dụ. **Label** (nhãn) là giá trị mục tiêu thực tế đã được ghi nhận. Hiệu giữa hai số cho biết độ lệch; để nhất quán, ta định nghĩa sai số có dấu là dự đoán trừ nhãn:

$$e_i = \hat{y}_i - y_i$$

Trong đó $\hat{y}_i$ là dự đoán và $y_i$ là nhãn. Sai số âm nghĩa là mô hình dự đoán thấp hơn thực tế; sai số dương nghĩa là dự đoán cao hơn. Khi chỉ quan tâm độ lớn, dùng trị tuyệt đối $|e_i|$.

| Đặc trưng trong ví dụ | Prediction | Label | Sai số dự đoán trừ nhãn |
|---|---:|---:|---:|
| Diện tích 40, 6 tầng, Hồ Chí Minh, trong ngõ No | 3,45 | 3,75 | -0,30 |
| Diện tích 60, 4 tầng | 3,9 | 4,12 | -0,22 |
| Diện tích 120, 3 tầng, Hà Nội, trong ngõ No | 2,12 | 2,2 | -0,08 |
| Diện tích 50, 4 tầng | 2,9 | 2,3 | 0,60 |

Bảng trên giữ các giá trị số trong ví dụ giá nhà. Một số hàng không có thành phố hoặc trạng thái trong ngõ đi kèm rõ ràng. Không nên tự điền các giá trị còn thiếu. Các mục “Hải Dương — Yes” và “Huế — No” cũng xuất hiện như những giá trị rời, không có prediction hay label tương ứng; vì vậy không thể tính sai số cho chúng.

### 5.3. Sai số tổng hợp

**Mean Absolute Error (MAE)** (sai số tuyệt đối trung bình) lấy trung bình độ lớn các sai số. Mỗi hàng đóng góp theo khoảng cách tuyệt đối giữa dự đoán và nhãn:

$$MAE = \frac{1}{n}\sum_{i=1}^{n}|\hat{y}_i-y_i|$$

MAE dễ diễn giải vì vẫn cùng đơn vị với nhãn. MAE nhỏ hơn nghĩa là khoảng lệch tuyệt đối trung bình nhỏ hơn trên tập đang xét.

**Mean Squared Error (MSE)** (sai số bình phương trung bình) bình phương từng sai số rồi lấy trung bình:

$$MSE = \frac{1}{n}\sum_{i=1}^{n}(\hat{y}_i-y_i)^2$$

Sai số lớn bị phạt nặng hơn sai số nhỏ. MSE có đơn vị bình phương, nên thường kém trực quan khi giải thích theo đơn vị giá.

**Root Mean Squared Error (RMSE)** (căn bậc hai sai số bình phương trung bình) là căn bậc hai của MSE:

$$RMSE = \sqrt{MSE}$$

RMSE trở lại đơn vị của nhãn, đồng thời vẫn nhạy với các sai số lớn. Cả MAE và RMSE đều không âm; bằng 0 chỉ khi mọi dự đoán khớp nhãn trong tập tính toán.

### 5.4. Một chỉ số tương đối: hệ số xác định

**R-squared (R²)** (hệ số xác định) so sánh mức sai số của mô hình với một mốc dự đoán đơn giản dựa trên trung bình của nhãn trong tập đánh giá. Giá trị gần 1 thường cho thấy mô hình giải thích được nhiều biến thiên hơn so với mốc đó; R² có thể âm khi mô hình dự đoán còn tệ hơn mốc trung bình. R² không phải phần trăm dự đoán đúng, và không thay thế việc xem sai số theo đơn vị thực tế. Với tập dữ liệu nhỏ hoặc phân bố khác nhau, cách diễn giải cần thận trọng.

### 5.5. Chọn thước đo theo mục đích

| Chỉ số | Cách tính | Khi hữu ích | Điểm cần nhớ |
|---|---|---|---|
| MAE | Trung bình trị tuyệt đối sai số | Muốn diễn giải độ lệch điển hình | Ít nhạy với một sai số cực lớn hơn MSE |
| MSE | Trung bình bình phương sai số | Muốn phạt mạnh sai số lớn | Đơn vị bị bình phương |
| RMSE | Căn bậc hai MSE | Cần phạt sai số lớn nhưng giữ đơn vị ban đầu | Một vài sai số lớn có thể chi phối |
| R² | So với mốc trung bình | Muốn đo mức cải thiện tương đối trên cùng tập | Không cho biết trực tiếp sai số giá trị là bao nhiêu |

## 6. Giải thích chi tiết

Để tính chỉ số, trước tiên lấy dự đoán trừ nhãn cho từng dòng. Sau đó áp dụng cùng một phép biến đổi lên tất cả sai số: lấy trị tuyệt đối cho MAE, bình phương cho MSE, hoặc bình phương rồi lấy căn cho RMSE. Không được lấy trung bình các sai số có dấu để thay cho MAE: sai số âm và dương có thể triệt tiêu, tạo cảm giác mô hình tốt dù từng dự đoán lệch đáng kể.

> [!TIP] Chọn theo đơn vị
> Khi cần nói với người dùng “dự đoán thường lệch khoảng bao nhiêu đơn vị”, MAE dễ giải thích. Nếu sai số lớn gây hậu quả đặc biệt nghiêm trọng, hãy xem thêm RMSE để các sai số lớn được nhấn mạnh.

Ví dụ tính tay trên bốn dòng trong bảng: các sai số có dấu lần lượt là -0,30; -0,22; -0,08; 0,60. Trị tuyệt đối là 0,30; 0,22; 0,08; 0,60. Tổng bằng 1,20 nên MAE bằng 1,20 chia 4, tức 0,30. Bình phương sai số là 0,09; 0,0484; 0,0064; 0,36. Trung bình các số này là 0,1262; RMSE là căn bậc hai của 0,1262, xấp xỉ 0,355 (tính tay). Không nên suy luận rằng một mô hình tốt chỉ vì chỉ số có vẻ nhỏ: ý nghĩa phụ thuộc thang đo của nhãn và chi phí thực tế của sai số.

Đánh giá cần được thực hiện trên dữ liệu phù hợp. Tập huấn luyện cho biết mô hình khớp dữ liệu đã học ra sao, nhưng không đại diện đáng tin cậy cho tình huống mới. Tập kiểm tra nên được giữ riêng để đánh giá cuối. Khi dùng nhiều cấu hình và điều chỉnh mô hình, việc xem đi xem lại tập kiểm tra cũng có thể khiến lựa chọn vô tình thích nghi với tập đó; nội dung chia tập và quy trình pipeline sẽ được phát triển thêm ở các bài sau.

> [!WARNING] Coi chừng đơn vị
> Một MAE 0,30 không thể tự nói là tốt hay xấu nếu chưa biết đơn vị, khoảng giá thường gặp và mức sai lệch có thể chấp nhận. Không so trực tiếp MAE của hai bài toán có thang đo khác nhau.

Sai số trung bình cũng có thể che khuất các trường hợp đặc biệt. Một mô hình có thể có MAE vừa phải nhưng mắc vài sai lầm rất lớn. Hãy xem phân bố sai số, sai số theo nhóm (chẳng hạn từng thành phố) và các ví dụ có lệch lớn. Nhóm này cần đủ dữ liệu để so sánh; kết quả trên nhóm rất nhỏ có thể thiếu ổn định.

## 7. Ví dụ minh họa

Giả sử một mô hình định giá có bốn căn nhà với prediction và label như bảng ở mục 5.2. Ta cần mô tả mức lệch chung mà không nhầm giữa dự đoán thấp và cao.

1. Tính sai số dự đoán trừ nhãn cho từng căn: -0,30; -0,22; -0,08; 0,60. Ba số âm cho biết mô hình dự đoán thấp hơn nhãn ở ba dòng; số dương cho biết dự đoán cao hơn ở một dòng.
2. Bỏ dấu để tính MAE: 0,30 + 0,22 + 0,08 + 0,60 = 1,20. Chia cho bốn căn, MAE bằng 0,30 (tính tay).
3. Bình phương từng sai số rồi lấy trung bình: MSE bằng 0,1262 (tính tay). Căn bậc hai cho RMSE xấp xỉ 0,355 (tính tay).
4. MAE nhỏ hơn RMSE ở ví dụ này vì RMSE nhạy hơn với sai số 0,60. Hai con số trả lời hai góc nhìn khác nhau; nên báo rõ chỉ số và đơn vị của nhãn nếu đơn vị đã biết.

## 8. Thực hành

Dùng bốn dòng giá nhà trong bảng ở mục 5.2. Tính tay sai số có dấu, MAE, MSE và RMSE. Sau đó viết một câu nhận xét về việc mô hình dự đoán thấp hay cao nhiều hơn theo số dòng, và một câu nêu hạn chế của kết luận đó.

- [ ] Tính prediction trừ label ở cả bốn dòng.
- [ ] Tính trị tuyệt đối và lấy trung bình để ra MAE.
- [ ] Bình phương sai số, lấy trung bình để ra MSE.
- [ ] Lấy căn bậc hai MSE để ra RMSE.
- [ ] Nhận xét hướng sai số và giải thích vì sao chưa thể kết luận mô hình dùng tốt ngoài thực tế.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Sai số có dấu lần lượt là -0,30; -0,22; -0,08; 0,60. MAE = (0,30 + 0,22 + 0,08 + 0,60) / 4 = 0,30 (tính tay). MSE = (0,09 + 0,0484 + 0,0064 + 0,36) / 4 = 0,1262 (tính tay), RMSE xấp xỉ 0,355 (tính tay). Ba trong bốn dự đoán thấp hơn nhãn, nhưng chỉ bốn dòng chưa đủ để đại diện cho dữ liệu mới; ta cũng chưa biết đơn vị giá và mức sai số nào chấp nhận được.

</details>

## 9. Những lỗi thường gặp

- **Nhầm prediction với label** — prediction là số mô hình đưa ra; label là số thực tế được dùng để đối chiếu.
- **Nhầm sai số có dấu với độ lớn sai số** — sai số có dấu cho biết dự đoán cao hay thấp; MAE dùng trị tuyệt đối nên không triệt tiêu nhau.
- **Nhầm MAE với MSE** — MAE giữ đơn vị nhãn, MSE bình phương sai số và nhấn mạnh các lệch lớn.
- **Nhầm R² cao với mọi dự đoán đều chính xác** — R² là chỉ số so sánh tương đối, hãy xem thêm sai số cụ thể và từng nhóm dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Hồi quy giải quyết loại nhiệm vụ nào? Hãy nêu một ví dụ đầu vào và đầu ra.
2. Prediction và label khác nhau thế nào?
3. MAE và RMSE phản ứng khác nhau ra sao khi có một sai số lớn?
4. Vì sao cần đánh giá trên dữ liệu chưa dùng để huấn luyện?

## 11. Câu hỏi ôn tập

### Câu 1

Mô hình hồi quy thường dự đoán loại đầu ra nào?

A. Một giá trị số như mức giá hoặc nhiệt độ  
B. Một tên tệp dữ liệu đầu vào đã được chuẩn hóa  
C. Một lớp cố định duy nhất cho mọi ví dụ  
D. Một phép chia tập dữ liệu thành huấn luyện và kiểm tra  

**Đáp án:** A. **Giải thích:** Hồi quy dự đoán giá trị số; các lựa chọn khác mô tả dữ liệu hoặc thao tác khác.

### Câu 2

Một căn nhà có prediction 2,9 và label 2,3. Nếu định nghĩa sai số bằng prediction trừ label, sai số là bao nhiêu?

A. -0,6  
B. 0,6  
C. 5,2  
D. 0,3  

**Đáp án:** B. **Giải thích:** 2,9 trừ 2,3 bằng 0,6, nghĩa là dự đoán cao hơn nhãn.

### Câu 3

Chỉ số nào lấy trung bình trị tuyệt đối của sai số?

A. R²  
B. MSE  
C. MAE  
D. RMSE  

**Đáp án:** C. **Giải thích:** MAE là trung bình các trị tuyệt đối sai số; MSE và RMSE dùng bình phương sai số, còn R² so với mốc trung bình.

### Câu 4

Mệnh đề sau đúng hay sai: sai số có dấu dương theo quy ước prediction trừ label nghĩa là mô hình dự đoán thấp hơn nhãn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sai số dương nghĩa là prediction lớn hơn label, tức dự đoán cao hơn nhãn.

### Câu 5

Chọn các phát biểu đúng về MAE và RMSE (chọn nhiều).

A. MAE và RMSE đều không âm.  
B. MSE luôn cùng đơn vị với nhãn.  
C. RMSE nhạy với sai số lớn hơn MAE.  
D. MAE bằng 0 nếu mọi prediction bằng label.  

**Đáp án:** A, C, D. **Giải thích:** MAE và RMSE không âm; RMSE dùng bình phương nên nhạy với sai số lớn. MAE bằng 0 khi mọi sai số bằng 0. MSE có đơn vị bình phương.

### Câu 6

Vì sao MAE 0,30 chưa đủ để kết luận một mô hình định giá tốt?

**Đáp án:** Cần biết đơn vị và thang đo giá, mức sai số có thể chấp nhận, cùng hiệu quả trên dữ liệu mới. MAE mô tả độ lệch trung bình nhưng có thể che khuất một vài sai số rất lớn.

### Câu 7

Một hàng chỉ có thành phố “Huế” và trạng thái “No”, không có prediction hay label. Có thể tính sai số hồi quy của hàng đó không?

A. Có, vì đã biết thành phố.  
B. Có, vì trạng thái No là một prediction.  
C. Không, vì thiếu prediction và label để đối chiếu.  
D. Không, vì hồi quy chỉ áp dụng cho dữ liệu có diện tích.  

**Đáp án:** C. **Giải thích:** Tính sai số cần cả giá trị mô hình dự đoán và nhãn thực tế; hai giá trị rời rạc không đủ.

## 12. Tóm tắt kiến thức

- Hồi quy dự đoán một giá trị số; prediction là đầu ra mô hình, label là giá trị thực tế.
- Sai số có dấu cho biết mô hình dự đoán cao hay thấp; trị tuyệt đối đo độ lệch mà không xét hướng.
- MAE dễ diễn giải theo đơn vị nhãn; MSE phạt sai số lớn; RMSE đưa thước đo về đơn vị ban đầu.
- R² là so sánh tương đối với mốc trung bình, không phải tỷ lệ dự đoán đúng.
- Đánh giá trên dữ liệu riêng và xem các trường hợp lệch lớn để hiểu giới hạn của chỉ số tổng hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python
- Hồi quy tuyến tính và các thước đo sai số trong học máy

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Học có giám sát và đánh giá](./04-on-tap-hoc-co-giam-sat-va-danh-gia.md) để củng cố cách phân biệt hai nhóm bài toán và chọn cách đánh giá phù hợp.
