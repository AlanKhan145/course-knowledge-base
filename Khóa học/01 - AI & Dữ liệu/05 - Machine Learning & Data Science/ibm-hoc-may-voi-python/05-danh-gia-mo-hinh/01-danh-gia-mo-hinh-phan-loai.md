---
id: "ibm-ml--20"
title: "Đánh giá mô hình phân loại"
description: "Giải thích cách kiểm tra mô hình phân loại trên dữ liệu chưa thấy và chọn chỉ số phù hợp với chi phí của từng loại sai lầm."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-loai", "danh-gia-mo-hinh"]
objectives:
  - "Giải thích mục đích của việc đánh giá mô hình phân loại trên dữ liệu chưa thấy."
  - "Mô tả cách chia dữ liệu thành tập huấn luyện và tập kiểm tra."
  - "Tính và diễn giải ma trận nhầm lẫn, accuracy, precision, recall và F1 score."
  - "So sánh các chỉ số để chọn cách đánh giá phù hợp với chi phí sai lầm."
prerequisites:
  - "Ôn tập: Mô hình học không giám sát"
assessment: true
---

# Đánh giá mô hình phân loại
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách kiểm tra dự đoán nhãn của mô hình trên dữ liệu chưa thấy và cách đọc các loại sai lầm. Accuracy, precision, recall và F1 trả lời những câu hỏi khác nhau, vì vậy cần chọn chỉ số theo mục tiêu thực tế.

## 1. Tổng quan
Một mô hình phân loại cần được đánh giá bằng những ví dụ mà nó chưa dùng để học, nếu không ta khó biết nó có áp dụng được cho dữ liệu mới hay chỉ ghi nhớ dữ liệu huấn luyện. Việc đánh giá giúp kiểm tra khả năng tổng quát hóa và nhận ra nguy cơ học quá mức. Bài này nằm ở đầu Module 5, sau các bài về mô hình có giám sát và không giám sát. Ta tập trung vào phân loại; bài tiếp theo xét hồi quy và mô hình không giám sát, còn cross-validation và rò rỉ dữ liệu sẽ được học riêng.

## 2. Mục tiêu học tập
- [ ] Giải thích mục đích của việc đánh giá mô hình phân loại trên dữ liệu chưa thấy.
- [ ] Mô tả cách chia dữ liệu thành tập huấn luyện và tập kiểm tra.
- [ ] Tính và diễn giải ma trận nhầm lẫn, accuracy, precision, recall và F1 score.
- [ ] So sánh các chỉ số để chọn cách đánh giá phù hợp với chi phí sai lầm.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Ôn tập: Mô hình học không giám sát](../04-hoc-khong-giam-sat/05-on-tap-mo-hinh-hoc-khong-giam-sat.md). Bài này dùng các ý cơ bản về dữ liệu huấn luyện, dự đoán và nhãn lớp. Trong phân loại nhị phân, ta gọi một lớp là dương và lớp còn lại là âm; cách gọi này chỉ là quy ước, không có nghĩa lớp dương tốt hơn.

## 4. Thử đoán trước
1. Nếu phần lớn email là thư bình thường, một mô hình luôn đoán “bình thường” có thể có accuracy cao không?
2. Trong sàng lọc bệnh, bỏ sót người thực sự mắc bệnh tương ứng với loại sai lầm nào?
3. Nếu mô hình báo dương tính rất nhiều nhưng nhiều trường hợp không mắc bệnh, chỉ số nào có thể thấp?

## 5. Kiến thức cốt lõi

### 5.1. Đánh giá trên dữ liệu chưa thấy
**Model evaluation** (đánh giá mô hình) là việc đo mức độ phù hợp giữa dự đoán và nhãn thực tế. Mục tiêu là biết mô hình dự đoán nhãn đầu ra chính xác đến đâu trên dữ liệu chưa thấy. Ta cần đánh giá để kiểm tra **generalization** (khả năng tổng quát hóa): mô hình có học được quy luật có ích hay chỉ khớp các ví dụ đã gặp.

**Overfitting** (học quá mức) xảy ra khi mô hình bám quá sát dữ liệu huấn luyện, kể cả nhiễu hoặc chi tiết riêng của tập đó, nên kết quả trên dữ liệu mới kém. Kết quả huấn luyện tốt tự nó chưa chứng minh mô hình sẽ dùng tốt ngoài thực tế.

### 5.2. Chia tập huấn luyện và kiểm tra
**Train-test split** (chia tập huấn luyện và kiểm tra) tách dữ liệu thành hai phần. Mô hình học từ **training set** (tập huấn luyện), rồi được kiểm tra trên **test set** (tập kiểm tra) chưa dùng để huấn luyện. Theo tài liệu khóa học, tỷ lệ thường dùng là khoảng 70–80% cho tập huấn luyện và phần còn lại cho tập kiểm tra. Đây là hướng dẫn phổ biến, không phải quy tắc cố định cho mọi bài toán.

```mermaid
flowchart LR
    A["Dữ liệu có nhãn"] --> B["Tập huấn luyện"]
    A --> C["Tập kiểm tra"]
    B --> D["Huấn luyện mô hình"]
    D --> E["Dự đoán trên tập kiểm tra"]
    C --> E
    E --> F["So sánh dự đoán với nhãn thật"]
```

### 5.3. Ma trận nhầm lẫn
**Confusion matrix** (ma trận nhầm lẫn) là bảng đối chiếu nhãn thực tế với nhãn mô hình dự đoán. Với bài toán nhị phân, bốn ô cho biết dự đoán đúng hoặc sai ở lớp dương và lớp âm:

| Nhãn thực tế | Dự đoán dương | Dự đoán âm |
|---|---|---|
| Dương | True Positive (TP): dự đoán đúng lớp dương | False Negative (FN): thực tế dương nhưng dự đoán âm |
| Âm | False Positive (FP): thực tế âm nhưng dự đoán dương | True Negative (TN): dự đoán đúng lớp âm |

Cách nhớ: TP và TN là đúng; FP và FN là sai. FP là “báo có” trong khi thực tế không có. FN là “báo không” trong khi thực tế có. Khi dùng ma trận cho nhiều lớp, ta xem nhãn nào được dự đoán đúng và những lớp nào thường bị nhầm với nhau.

### 5.4. Accuracy
**Accuracy** (độ chính xác tổng thể) là tỷ lệ dự đoán đúng trên tất cả dự đoán:

$$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}$$

Chỉ số này hữu ích khi ta muốn biết tỷ lệ đúng tổng thể và các lớp không quá mất cân bằng, hoặc khi các loại sai lầm có chi phí tương tự. Nó có thể gây ấn tượng sai nếu một lớp chiếm đa số.

### 5.5. Precision
**Precision** (độ chính xác của dự đoán dương) hỏi: trong tất cả trường hợp mô hình dự đoán là dương, bao nhiêu trường hợp đúng?

$$\text{Precision} = \frac{TP}{TP + FP}$$

Precision thấp nghĩa là có nhiều cảnh báo dương tính giả. Chỉ số này đáng quan tâm khi mỗi dự đoán dương sai gây tốn kém, chẳng hạn hệ thống gợi ý phim mà ta muốn hạn chế gợi ý không phù hợp. Nếu mô hình không dự đoán trường hợp dương nào, mẫu số bằng không và precision không xác định theo công thức; thư viện có thể xử lý trường hợp này bằng quy ước cấu hình.

### 5.6. Recall
**Recall** (khả năng bao phủ lớp dương, còn gọi là độ nhạy) hỏi: trong tất cả trường hợp dương thực tế, bao nhiêu trường hợp mô hình tìm ra?

$$\text{Recall} = \frac{TP}{TP + FN}$$

Recall thấp nghĩa là nhiều trường hợp dương bị bỏ sót. Trong y tế, nếu lớp dương là người mắc bệnh, recall thường quan trọng vì bỏ sót người bệnh có thể gây hậu quả. Tăng recall đôi khi đồng thời làm tăng FP; không có chỉ số nào tự giải quyết mọi đánh đổi.

### 5.7. F1 score
**F1 score** (điểm F1) là trung bình điều hòa của precision và recall:

$$\text{F1} = 2 \cdot \frac{\text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$$

F1 hữu ích khi cả precision lẫn recall đều quan trọng. Trung bình điều hòa khiến điểm số bị kéo xuống nếu một trong hai chỉ số thấp; vì thế F1 không giống trung bình cộng đơn giản. F1 không tính TN trực tiếp, nên nó không mô tả mọi khía cạnh của hiệu năng.

## 6. Giải thích chi tiết
Các chỉ số bắt đầu từ cùng một bảng nhưng nhấn mạnh những câu hỏi khác nhau. Accuracy gộp tất cả dự đoán đúng. Precision chỉ nhìn các dự đoán dương và đo mức độ đáng tin của cảnh báo. Recall nhìn các trường hợp dương thực tế và đo mức độ tìm đủ trường hợp. F1 kết hợp precision và recall thành một con số cân bằng.

> [!TIP] Chọn chỉ số
> Hãy xác định trước điều gì tốn kém hơn: báo động nhầm hay bỏ sót. Nếu báo động dương sai là vấn đề chính, theo dõi precision. Nếu bỏ sót trường hợp dương nguy hiểm, theo dõi recall. Nếu cần cân bằng hai điều đó, cân nhắc F1.

> [!WARNING] Mất cân bằng lớp
> Accuracy có thể cao dù mô hình bỏ qua gần hết lớp hiếm. Luôn xem confusion matrix và chỉ số theo lớp, nhất là khi số lượng lớp không cân bằng hoặc chi phí sai lầm khác nhau.

> [!NOTE] Tập kiểm tra
> Tập kiểm tra cần đại diện cho dữ liệu mà mô hình sẽ gặp. Nếu dùng tập này lặp đi lặp lại để chọn mô hình hoặc điều chỉnh cách làm, ta dần thích nghi với tập kiểm tra và đánh giá cuối cùng có thể lạc quan. Cách xác thực mô hình kỹ hơn sẽ được bàn ở bài về cross-validation và rò rỉ dữ liệu.

## 7. Ví dụ minh họa
Giả sử hệ thống phân loại kết quả bài thi sinh học thành đạt (dương) và chưa đạt (âm). Tài liệu khóa học nêu ví dụ accuracy là 70%; con số này chỉ minh họa accuracy, chưa cho biết precision hay recall. Để hiểu các chỉ số còn lại, xét một ví dụ nhỏ tính tay với 20 bài đã có nhãn thật: 8 bài đạt và 12 bài chưa đạt. Mô hình dự đoán đúng 6 bài đạt (TP), bỏ sót 2 bài đạt (FN), báo nhầm 3 bài chưa đạt thành đạt (FP), và dự đoán đúng 9 bài chưa đạt (TN).

1. Kiểm tra tổng số: $6 + 2 + 3 + 9 = 20$.
2. Accuracy: $(6+9)/20 = 15/20 = 0{,}75$, tức 75% tính tay.
3. Precision: $6/(6+3) = 6/9$, tức khoảng 0,67 tính tay. Trong số bài mô hình báo đạt, tỷ lệ đúng xấp xỉ 0,67.
4. Recall: $6/(6+2) = 6/8 = 0{,}75$. Mô hình tìm thấy ba phần tư số bài thực sự đạt.
5. F1: $2 \cdot (0{,}67 \cdot 0{,}75)/(0{,}67+0{,}75)$, xấp xỉ 0,71 tính tay. Giá trị gần đúng dùng precision đã làm tròn; tính bằng phân số chính xác cho kết quả khoảng 0,71.

Con số 70% trong ví dụ của tài liệu khóa học không phải kết quả của phép tính trên. Ta thấy accuracy đơn lẻ không nói rõ mô hình bỏ sót bao nhiêu bài đạt hoặc gắn nhầm bao nhiêu bài chưa đạt.

## 8. Thực hành
Một bộ lọc xác định email rác xem 10 email. Trong đó có 4 email rác và 6 email bình thường. Mô hình nhận đúng 3 email rác, bỏ sót 1 email rác, đánh nhầm 2 email bình thường thành rác và nhận đúng 4 email bình thường. Hãy điền TP, TN, FP, FN rồi tính bốn chỉ số. Sau đó nêu một tình huống mà precision quan trọng hơn recall và một tình huống ngược lại.

- [ ] Xác định TP, TN, FP và FN.
- [ ] Tính accuracy, precision, recall và F1.
- [ ] Dùng một câu để giải thích ý nghĩa của precision và recall trong ví dụ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

TP = 3, FN = 1, FP = 2, TN = 4. Accuracy = (3+4)/10 = 0,70; precision = 3/(3+2) = 0,60; recall = 3/(3+1) = 0,75; F1 = 2 × (0,60 × 0,75)/(0,60+0,75) ≈ 0,67, tất cả tính tay. Precision 0,60 nghĩa là trong các email bị gắn nhãn rác, 60% là rác. Recall 0,75 nghĩa là mô hình tìm thấy 75% email rác thực tế. Precision quan trọng nếu việc cách ly nhầm email bình thường gây phiền; recall quan trọng nếu cần hạn chế email rác lọt vào hộp thư.

</details>

## 9. Những lỗi thường gặp
- **Nhầm accuracy với precision** — accuracy tính tỷ lệ đúng trên mọi dự đoán; precision chỉ xét các dự đoán dương.
- **Nhầm precision với recall** — precision bắt đầu từ dự đoán dương; recall bắt đầu từ các trường hợp dương thực tế.
- **Nhầm FP với FN** — FP là báo dương nhầm; FN là bỏ sót trường hợp dương thật.
- **Coi F1 là thước đo toàn diện** — F1 cân bằng precision và recall nhưng không phản ánh TN trực tiếp hay mọi chi phí vận hành.

## 10. Giải thích bằng lời của bạn
Hãy tự viết 4 câu vào ghi chú cá nhân:
1. Vì sao cần kiểm tra mô hình trên dữ liệu chưa thấy?
2. Mô tả bằng lời bốn ô TP, TN, FP và FN.
3. Nêu sự khác nhau giữa precision và recall.
4. Cho biết khi nào accuracy có thể khiến ta đánh giá quá lạc quan.

## 11. Câu hỏi ôn tập

### Câu 1
Mục tiêu quan trọng của việc đánh giá mô hình phân loại trên tập kiểm tra là gì?

A. Đo khả năng dự đoán trên dữ liệu chưa dùng để huấn luyện  
B. Làm cho mô hình có thêm nhãn để học  
C. Thay thế hoàn toàn bước huấn luyện  
D. Bảo đảm mọi lần dự đoán mới đều đúng  

**Đáp án:** A. **Giải thích:** Tập kiểm tra giúp ước lượng hiệu năng trên dữ liệu chưa thấy; nó không bổ sung nhãn để huấn luyện, không thay huấn luyện và không bảo đảm dự đoán luôn đúng.

### Câu 2
Theo tỷ lệ thường dùng trong tài liệu khóa học, phần nào thường chiếm khoảng 70–80% dữ liệu?

A. Tập kiểm tra  
B. Tập huấn luyện  
C. Tập chỉ chứa dự đoán sai  
D. Tập chỉ chứa lớp dương  

**Đáp án:** B. **Giải thích:** Khoảng 70–80% thường dành cho tập huấn luyện, phần còn lại cho tập kiểm tra; đây là tỷ lệ tham khảo chứ không phải luật cố định.

### Câu 3
Một mô hình báo bệnh nhưng người đó thực tế không mắc bệnh. Đây là trường hợp nào?

A. True Negative  
B. False Negative  
C. False Positive  
D. True Positive  

**Đáp án:** C. **Giải thích:** Mô hình dự đoán dương trong khi thực tế âm là false positive; các lựa chọn khác mô tả đúng âm, bỏ sót ca dương hoặc đúng dương.

### Câu 4
Một hệ thống sàng lọc ưu tiên không bỏ sót người thực sự mắc bệnh. Chỉ số nào cần được chú ý đặc biệt?

A. Accuracy  
B. Precision  
C. Tỷ lệ TN  
D. Recall  

**Đáp án:** D. **Giải thích:** Recall đo tỷ lệ trường hợp dương thực tế được phát hiện, nên phù hợp với mục tiêu hạn chế bỏ sót. Precision tập trung vào độ tin cậy của các dự đoán dương.

### Câu 5
Mô hình có TP = 8, FP = 2, FN = 4 và TN = 6. (chọn nhiều) Những phát biểu nào đúng?

A. Precision bằng 8/10, tức 0,8  
B. Recall bằng 8/12, tức khoảng 0,67  
C. Accuracy bằng 14/20, tức 0,7  
D. F1 bằng 0,8 vì precision bằng 0,8  

**Đáp án:** A, B, C. **Giải thích:** Precision = 8/(8+2) = 0,8; recall = 8/(8+4) ≈ 0,67; accuracy = (8+6)/20 = 0,7. F1 kết hợp precision và recall, không bằng precision trong trường hợp này.

### Câu 6
Đúng hay sai: F1 score là trung bình điều hòa của precision và recall, nên hữu ích khi cả hai chỉ số đều quan trọng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là định nghĩa và cách dùng cơ bản của F1. F1 không phải trung bình cộng và không thay thế được mọi chỉ số khác.

### Câu 7
Giả sử một bộ phân loại có accuracy cao nhưng lớp dương rất hiếm. Vì sao vẫn cần xem confusion matrix và các chỉ số theo lớp? **Đáp án:** Mô hình có thể đoán lớp âm trong phần lớn trường hợp và đạt accuracy cao, nhưng bỏ sót nhiều trường hợp dương. Confusion matrix cùng precision và recall làm rõ các kiểu sai lầm mà accuracy gộp chung.

## 12. Tóm tắt kiến thức
- Đánh giá trên dữ liệu chưa thấy giúp kiểm tra khả năng tổng quát hóa và phát hiện dấu hiệu học quá mức.
- Train-test split tách dữ liệu để huấn luyện và kiểm tra; tỷ lệ 70–80% huấn luyện là mức thường dùng trong tài liệu khóa học.
- Ma trận nhầm lẫn gồm TP, TN, FP và FN, thể hiện dự đoán đúng hoặc sai theo lớp.
- Accuracy đo tỷ lệ đúng tổng thể; precision đo độ tin cậy của dự đoán dương; recall đo mức phát hiện lớp dương thực tế.
- F1 cân bằng precision và recall; hãy chọn chỉ số theo loại sai lầm cần hạn chế.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Machine Learning with Python (IBM).
- Confusion matrix, precision, recall và F1 score.
- Đánh giá mô hình phân loại trong scikit-learn.

## 14. Bài học tiếp theo
Đọc [Đánh giá mô hình hồi quy và mô hình không giám sát](./02-danh-gia-mo-hinh-hoi-quy-va-mo-hinh-khong-giam-sat.md) để tìm hiểu cách đánh giá các loại mô hình khác, nơi những chỉ số phân loại không còn phù hợp.
