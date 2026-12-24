---
id: "ds-ml--05"
title: "Phân loại và các chỉ số đánh giá"
description: "Phân biệt bài toán phân loại, lập ma trận nhầm lẫn và chọn chỉ số đánh giá phù hợp với mục tiêu."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "phan-loai", "danh-gia-mo-hinh"]
objectives:
  - "Giải thích sự khác nhau giữa phân loại nhị phân và phân loại nhiều lớp."
  - "Xác định TP, FP, FN và TN từ dự đoán và nhãn thật."
  - "Tính và so sánh accuracy, precision, recall và F1."
  - "Giải thích TPR, FPR và ý nghĩa của đường ROC cùng AUC."
prerequisites:
  - "Huấn luyện mô hình, hàm mất mát và chia tập dữ liệu"
assessment: true
---

# Phân loại và các chỉ số đánh giá
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn đọc kết quả phân loại thay vì chỉ nhìn một con số accuracy. Chọn đúng chỉ số quan trọng vì bỏ sót một ca nguy hiểm và báo động nhầm có thể gây hậu quả rất khác nhau.

## 1. Tổng quan

Trong học có giám sát, mô hình học từ dữ liệu có nhãn rồi dự đoán nhãn hoặc giá trị cho dữ liệu mới. Bài trước, [Huấn luyện mô hình, hàm mất mát và chia tập dữ liệu](./01-huan-luyen-mo-hinh-ham-mat-mat-va-chia-tap-du-lieu.md), giới thiệu cách huấn luyện và đánh giá trên tập dữ liệu phù hợp. Bài này tập trung vào **classification** (phân loại), nơi đầu ra là một lớp như chó hay mèo. Ta sẽ xem dự đoán đúng và sai ra sao, rồi chọn chỉ số phản ánh mục tiêu thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa phân loại nhị phân và phân loại nhiều lớp.
- [ ] Xác định TP, FP, FN và TN từ dự đoán và nhãn thật.
- [ ] Tính và so sánh accuracy, precision, recall và F1.
- [ ] Giải thích TPR, FPR và ý nghĩa của đường ROC cùng AUC.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ nhãn là câu trả lời đã biết, còn mô hình dự đoán từ các đặc trưng. Xem lại [Huấn luyện mô hình, hàm mất mát và chia tập dữ liệu](./01-huan-luyen-mo-hinh-ham-mat-mat-va-chia-tap-du-lieu.md) nếu cần ôn cách đánh giá trên dữ liệu chưa dùng khi huấn luyện. Dự đoán đúng khi nhãn dự đoán trùng nhãn thật.

## 4. Thử đoán trước

1. Nếu hệ thống lọc thư rác đánh dấu nhầm thư quan trọng là rác, lỗi đó khác gì với việc bỏ lọt thư rác?
2. Khi dữ liệu có nhiều ca âm tính hơn dương tính, accuracy cao có luôn hữu ích không?
3. Với sàng lọc bệnh, bạn muốn hạn chế bỏ sót hay hạn chế báo động nhầm hơn?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại nhị phân và nhiều lớp

**Binary classification** (phân loại nhị phân) chọn giữa hai lớp. Ví dụ trong tài liệu khóa học gồm phát hiện gian lận, nhận diện email rác và chẩn đoán. Một ví dụ quen thuộc là phân biệt chó với mèo.

**Multiclass classification** (phân loại nhiều lớp) chọn một lớp trong từ ba lớp trở lên. Ví dụ: phân loại động vật thành chó, mèo hoặc ngựa; trái cây thành táo, cam hoặc chanh; hoa thành hồng, cúc hoặc hướng dương.

Các bài toán đó khác với **regression** (hồi quy), vốn dự đoán giá trị số liên tục. Ước lượng giá nhà, dự đoán giá cổ phiếu và dự báo nhiệt độ là các ví dụ hồi quy. Loại bài toán phụ thuộc vào đầu ra cần dự đoán, không phụ thuộc đầu vào là số hay văn bản.

### 5.2. Ma trận nhầm lẫn

Để tính chỉ số cho phân loại nhị phân, chọn một lớp làm **positive class** (lớp dương), tức lớp ta quan tâm. Những lớp còn lại là **negative class** (lớp âm). Nếu mục tiêu là tìm chó, chó là dương và mèo là âm. Nhãn thật và dự đoán kết hợp thành bốn trường hợp:

| Nhãn thật | Dự đoán | Tên | Diễn giải khi lớp dương là chó |
|---|---|---|---|
| Dương | Dương | TP, dương tính đúng | Chó được dự đoán là chó |
| Âm | Dương | FP, dương tính giả | Mèo bị dự đoán là chó |
| Dương | Âm | FN, âm tính giả | Chó bị dự đoán là mèo |
| Âm | Âm | TN, âm tính đúng | Mèo được dự đoán là mèo |

Tài liệu khóa học minh họa với tổng số 7 trường hợp: TP = 3, FP = 1, FN = 2 và TN = 1. Đây là số ví dụ của tài liệu, không phải kết quả của một mô hình thực tế. Tổng phải bằng $3+1+2+1=7$.

### 5.3. Bốn chỉ số thường dùng

**Accuracy** (độ chính xác tổng thể) là tỷ lệ dự đoán đúng trên toàn bộ trường hợp: $\text{Accuracy}=(TP+TN)/\text{All}$. Với các số vừa nêu, tính tay được $(3+1)/7=4/7$, xấp xỉ $0{,}571$.

**Precision** (độ chính xác của dự đoán dương) trả lời: trong số dự đoán là dương, bao nhiêu trường hợp thật sự dương? Công thức là $TP/(TP+FP)$. Ví dụ chó: trong các trường hợp mô hình gọi là chó, bao nhiêu là chó thật?

**Recall** (độ bao phủ, hay độ nhạy) trả lời: trong số trường hợp thật sự dương, mô hình tìm ra bao nhiêu? Công thức là $TP/(TP+FN)$. Precision tập trung vào các dự đoán dương; recall tập trung vào các ca dương thật.

**F1 score** là trung bình điều hòa của precision và recall: $F1=2\times(\text{Precision}\times\text{Recall})/(\text{Precision}+\text{Recall})$. Trung bình điều hòa bị kéo xuống khi một trong hai giá trị thấp, nên F1 hữu ích khi cần cân bằng precision và recall. Với ví dụ, precision $=3/(3+1)=0{,}75$, recall $=3/(3+2)=0{,}6$, và F1 tính tay $=(2\times0{,}75\times0{,}6)/(0{,}75+0{,}6)\approx0{,}667$.

### 5.4. TPR, FPR, ROC và AUC

**True positive rate (TPR)** (tỷ lệ dương tính đúng) chính là recall: $TP/(TP+FN)$. **False positive rate (FPR)** (tỷ lệ dương tính giả) là $FP/(FP+TN)$, tức tỷ lệ trường hợp âm tính thật bị gắn nhầm là dương.

Mô hình thường tạo điểm số rồi dùng một ngưỡng để quyết định lớp. Thay đổi ngưỡng làm TPR và FPR thay đổi. **Receiver operating characteristic curve (ROC)** (đường đặc tính hoạt động của bộ thu) biểu diễn TPR theo FPR ở nhiều ngưỡng. **Area under the ROC curve (AUC)** (diện tích dưới đường ROC) tóm tắt khả năng xếp hạng ca dương cao hơn ca âm trên các ngưỡng. AUC không tự cho biết ngưỡng nào phù hợp với chi phí sai lầm trong ứng dụng.

## 6. Giải thích chi tiết

Bốn ô TP, FP, FN, TN giúp mô tả lỗi theo hậu quả. Gắn nhầm giao dịch hợp lệ là gian lận là FP; bỏ qua giao dịch gian lận là FN. Đổi lớp dương sẽ đổi cách diễn giải, vì vậy cần nói rõ lớp đang quan tâm.

Accuracy dễ hiểu khi các lớp tương đối cân bằng và hai loại lỗi có mức độ quan trọng tương tự. Nếu lớp dương hiếm, mô hình đoán âm gần như mọi lúc vẫn có thể đạt accuracy cao nhưng bỏ sót phần lớn ca cần tìm. Precision hữu ích khi báo động dương gây tốn kém; recall hữu ích khi bỏ sót ca dương gây hại. F1 gộp hai chỉ số nhưng không tính TN trực tiếp.

> [!TIP] Chọn chỉ số
> Xác định lỗi nào đắt hơn, rồi chọn precision, recall hay cả hai theo yêu cầu. Báo cáo thêm **confusion matrix** (ma trận nhầm lẫn) để thấy số lỗi cụ thể.

> [!WARNING] Đừng nhầm tỷ lệ
> Precision có mẫu số $TP+FP$, còn recall có mẫu số $TP+FN$. Precision xét những gì mô hình dự đoán dương; recall xét những gì thật sự dương. Đổi mẫu số sẽ trả lời một câu hỏi khác.

> [!NOTE] Ngưỡng dự đoán
> Mô hình phân loại có thể đưa ra xác suất hoặc điểm số trước khi gán lớp. Hạ ngưỡng thường làm nhiều trường hợp được dự đoán dương hơn: recall có thể tăng, nhưng FP cũng có thể tăng. Hãy đánh giá ngưỡng trên dữ liệu phù hợp và giữ tập kiểm tra cuối cùng tách biệt.

Với nhiều lớp, lần lượt coi mỗi lớp là dương và các lớp còn lại là âm để tính chỉ số. Khi gộp kết quả, hãy nêu cách trung bình: cho mỗi lớp trọng số bằng nhau hoặc cân theo số mẫu. Một con số tổng hợp có thể che lỗi ở lớp ít gặp.

## 7. Ví dụ minh họa

Giả sử mô hình kiểm tra 7 ảnh và lớp dương là chó. Khi đối chiếu dự đoán với nhãn thật, ta đếm được 3 chó dự đoán đúng là chó, 1 mèo bị gọi nhầm là chó, 2 chó bị gọi nhầm là mèo và 1 mèo dự đoán đúng là mèo.

1. Gán TP = 3, FP = 1, FN = 2, TN = 1. Tổng 7 xác nhận số trường hợp.
2. Tính accuracy: $(TP+TN)/7=(3+1)/7=4/7\approx0{,}571$. Mô hình dự đoán đúng 4 trong 7 ảnh.
3. Tính precision: $3/(3+1)=0{,}75$. Trong các ảnh được gọi là chó, 75% là chó thật.
4. Tính recall: $3/(3+2)=0{,}6$. Mô hình tìm ra 60% số chó thật.
5. Tính F1: $2\times0{,}75\times0{,}6/(0{,}75+0{,}6)\approx0{,}667$. Đây là mức cân bằng giữa precision và recall, không phải phần trăm dự đoán đúng tổng thể.

Các giá trị thập phân được tính tay. Mỗi chỉ số trả lời một câu hỏi riêng.

## 8. Thực hành

Bài toán: một bộ lọc đánh dấu email là rác (lớp dương). Trong 20 email, có 6 email rác được nhận diện đúng, 2 email thường bị đánh dấu nhầm là rác, 3 email rác bị bỏ lọt và 9 email thường được nhận diện đúng.

- [ ] Ghi TP, FP, FN, TN và xác nhận tổng số email.
- [ ] Tính accuracy, precision và recall.
- [ ] Nêu một tình huống mà precision quan trọng hơn recall.
- [ ] Nêu một tình huống mà recall quan trọng hơn precision.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

TP = 6, FP = 2, FN = 3, TN = 9; tổng $6+2+3+9=20$. Accuracy $=(6+9)/20=0{,}75$. Precision $=6/(6+2)=0{,}75$. Recall $=6/(6+3)=2/3\approx0{,}667$. Precision quan trọng nếu đánh dấu nhầm email thường làm người dùng bỏ lỡ thư cần thiết. Recall quan trọng nếu mục tiêu là bắt được càng nhiều thư rác càng tốt, chấp nhận kiểm tra thêm một số cảnh báo nhầm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm precision với recall** — precision chia cho số dự đoán dương; recall chia cho số ca dương thật.
- **Nhầm accuracy với chất lượng ở mọi lớp** — accuracy gộp đúng sai toàn bộ, có thể che việc bỏ sót lớp hiếm.
- **Nhầm FP với FN** — FP là báo dương nhầm; FN là bỏ sót ca dương thật.
- **Nhầm AUC với accuracy tại một ngưỡng** — AUC tóm tắt khả năng phân biệt qua nhiều ngưỡng, còn accuracy đánh giá nhãn sau một quyết định cụ thể.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích TP, FP, FN và TN bằng một tình huống bạn tự chọn.
2. Precision trả lời câu hỏi nào, và khi nào nó quan trọng?
3. Recall khác precision ở điểm nào?
4. Vì sao ROC và AUC hữu ích khi xem xét nhiều ngưỡng?

## 11. Câu hỏi ôn tập

### Câu 1

Một bộ phân loại nhị phân dự đoán chó hoặc mèo. Nếu chó là lớp dương, một con mèo thật bị mô hình dự đoán là chó thuộc trường hợp nào?

A. TP, vì dự đoán là chó  
B. FP, vì dự đoán dương nhưng nhãn thật là âm  
C. FN, vì nhãn thật là âm  
D. TN, vì dự đoán sai lớp  

**Đáp án:** B. **Giải thích:** Mèo là lớp âm nhưng được dự đoán dương nên là FP.

### Câu 2

Trong 7 trường hợp có TP = 3, FP = 1, FN = 2, TN = 1, precision bằng bao nhiêu?

A. $3/5=0{,}6$  
B. $4/7\approx0{,}571$  
C. $3/4=0{,}75$  
D. $3/7\approx0{,}429$  

**Đáp án:** C. **Giải thích:** Precision $=TP/(TP+FP)=3/(3+1)=0{,}75$.

### Câu 3

Chỉ số nào trả lời “trong các trường hợp thật sự dương, mô hình tìm ra bao nhiêu”?

A. Recall  
B. Accuracy  
C. Precision  
D. FPR  

**Đáp án:** A. **Giải thích:** Recall chia TP cho tổng số ca dương thật, $TP+FN$.

### Câu 4

Chọn tất cả nhận định đúng về F1 và ROC/AUC. (chọn nhiều)

A. F1 là trung bình điều hòa của precision và recall.  
B. AUC chỉ đo accuracy tại ngưỡng mặc định.  
C. ROC biểu diễn TPR theo FPR ở nhiều ngưỡng.  
D. F1 dùng TN trực tiếp trong công thức.  

**Đáp án:** A, C. **Giải thích:** F1 kết hợp precision và recall bằng trung bình điều hòa; ROC khảo sát TPR và FPR qua các ngưỡng. Công thức F1 không có TN, còn AUC tóm tắt đường ROC chứ không phải accuracy tại một ngưỡng.

### Câu 5

Đúng hay sai: Với lớp dương là chó, một con chó thật bị dự đoán là mèo là FN.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ca thật sự dương bị dự đoán âm là âm tính giả (FN).

### Câu 6

Một mô hình có thể đạt accuracy cao nhưng vẫn bỏ sót nhiều ca dương khi nào?

A. Khi lớp dương chiếm gần như mọi trường hợp  
B. Khi số ca âm nhiều và mô hình chủ yếu dự đoán âm  
C. Khi TP và TN đều bằng không  
D. Khi precision và recall bằng nhau  

**Đáp án:** B. **Giải thích:** Nếu lớp âm áp đảo, dự đoán âm thường xuyên có thể tạo nhiều dự đoán đúng tổng thể, trong khi recall của lớp dương vẫn thấp.

### Câu 7

Tóm tắt ngắn cách phân biệt precision và recall, đồng thời nêu lý do cần chọn lớp dương trước khi diễn giải các chỉ số.

**Đáp án:** Precision cho biết trong các dự đoán dương có bao nhiêu ca dương thật; recall cho biết trong các ca dương thật mô hình tìm ra bao nhiêu. Chọn lớp dương trước vì các trường hợp TP, FP, FN và TN được diễn giải theo lớp đang quan tâm.

## 12. Tóm tắt kiến thức

- Phân loại dự đoán lớp; hồi quy dự đoán giá trị số như giá nhà hoặc nhiệt độ.
- Phân loại nhị phân có hai lớp; phân loại nhiều lớp có từ ba lớp trở lên.
- TP, FP, FN và TN mô tả bốn kết quả khi đối chiếu nhãn thật với dự đoán.
- Accuracy đo tỷ lệ đúng chung; precision tập trung dự đoán dương; recall tập trung ca dương thật.
- F1 cân bằng precision và recall; TPR bằng recall, còn FPR là $FP/(FP+TN)$.
- ROC xem TPR theo FPR ở nhiều ngưỡng; AUC tóm tắt đường ROC và không thay thế việc chọn ngưỡng theo mục tiêu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Ma trận nhầm lẫn và các chỉ số đánh giá phân loại.
- Đường ROC và diện tích dưới đường ROC.

## 14. Bài học tiếp theo

Tiếp tục với [Hồi quy và cách đánh giá](./03-hoi-quy-va-cach-danh-gia.md) để học cách đánh giá mô hình khi đầu ra là một giá trị số.
