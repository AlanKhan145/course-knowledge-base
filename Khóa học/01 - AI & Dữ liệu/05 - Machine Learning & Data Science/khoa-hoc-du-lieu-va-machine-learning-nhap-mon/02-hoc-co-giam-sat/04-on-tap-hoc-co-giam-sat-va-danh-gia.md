---
id: "ds-ml--07"
title: "Ôn tập: Học có giám sát và đánh giá"
description: "Hệ thống hóa cách huấn luyện, phân biệt bài toán phân loại và hồi quy, và vận dụng chỉ số đánh giá phù hợp."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "hoc-co-giam-sat", "danh-gia-mo-hinh"]
objectives:
  - "Giải thích vai trò của mẫu, đặc trưng, nhãn và hàm mất mát trong huấn luyện."
  - "Phân biệt phân loại nhị phân, phân loại nhiều lớp và hồi quy."
  - "Tính và diễn giải accuracy, precision, recall, F1 từ ma trận nhầm lẫn."
  - "Chọn cách đánh giá phù hợp với câu hỏi dự đoán và dữ liệu."
prerequisites:
  - "Hồi quy và cách đánh giá"
assessment: true
---

# Ôn tập: Học có giám sát và đánh giá

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa cách mô hình học từ dữ liệu có nhãn, phân biệt phân loại với hồi quy và đọc các chỉ số đánh giá. Nhờ đó, bạn có thể nhận ra mô hình đang trả lời câu hỏi gì và sai theo cách nào.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Trong học có giám sát, mỗi mẫu có đặc trưng đầu vào và nhãn đích đã biết. Mô hình tìm mối liên hệ giữa chúng để dự đoán nhãn cho mẫu mới. Module này đi từ quy trình huấn luyện và hàm mất mát, qua phân loại cùng các chỉ số, đến hồi quy và cách đánh giá sai số.

Bài ôn tập nối các khái niệm thành một chuỗi: biểu diễn dữ liệu, chia tập, huấn luyện, dự đoán, rồi so kết quả với nhãn thật. Loại nhãn quyết định loại bài toán: thư rác là một lớp rời rạc, còn giá nhà là giá trị số. Vì thế cách đánh giá cũng khác nhau.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích mẫu, đặc trưng, nhãn, vector đặc trưng và ma trận đặc trưng.
- [ ] Phân biệt phân loại nhị phân, phân loại nhiều lớp và hồi quy.
- [ ] Tính accuracy, precision, recall, F1 và các thành phần TP, FP, FN, TN.
- [ ] Phân biệt L1 với L2 và nêu vai trò của các tập train, validation, test.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn [Huấn luyện mô hình, hàm mất mát và chia tập dữ liệu](./01-huan-luyen-mo-hinh-ham-mat-mat-va-chia-tap-du-lieu.md) để nhớ quy trình học, và [Phân loại và các chỉ số đánh giá](./02-phan-loai-va-cac-chi-so-danh-gia.md) để đọc ma trận nhầm lẫn. Phần hồi quy nằm trong [Hồi quy và cách đánh giá](./03-hoi-quy-va-cach-danh-gia.md), bài ngay trước bài này.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Dữ liệu có nhãn"] --> B["Đặc trưng X và nhãn y"]
B --> C["Chia train validation test"]
C --> D["Huấn luyện mô hình"]
D --> E["Dự đoán"]
E --> F["So với nhãn thật"]
F --> G["Phân loại"]
F --> H["Hồi quy"]
G --> I["Chỉ số phân loại"]
H --> J["Sai số hồi quy"]
```

Dữ liệu có nhãn ghép mỗi mẫu với câu trả lời cần dự đoán. Các đặc trưng được gom thành ma trận $X$, nhãn tương ứng thành vector $y$. Tập huấn luyện dùng để điều chỉnh mô hình; validation hỗ trợ lựa chọn cấu hình; test dành cho đánh giá cuối. Sau khi có dự đoán, chọn chỉ số theo loại nhãn và mục tiêu sử dụng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Labeled data** (dữ liệu có nhãn) | Mẫu dữ liệu đi kèm nhãn đích đã biết. | Hồ sơ đi kèm kết quả cần dự đoán. |
| **Sample** (mẫu) | Một đơn vị quan sát trong tập dữ liệu. | Một hồ sơ bệnh nhân. |
| **Feature** (đặc trưng) | Thông tin đầu vào mô tả một mẫu. | Diện tích nhà. |
| **Label/target** (nhãn/đích) | Giá trị mà mô hình cần dự đoán. | Giá bán căn nhà. |
| **Feature vector** (vector đặc trưng) | Dãy giá trị đặc trưng của một mẫu. | Diện tích, số tầng, vị trí đã mã hóa. |
| **Feature matrix $X$** (ma trận đặc trưng) | Bảng có hàng là mẫu và cột là đặc trưng. | Mỗi hàng ứng với một căn nhà. |
| **Label vector $y$** (vector nhãn) | Dãy nhãn tương ứng với các hàng trong $X$. | Giá thật của từng căn nhà. |
| **Model training** (huấn luyện mô hình) | Dùng dữ liệu huấn luyện để điều chỉnh mô hình dự đoán. | Học quan hệ giữa đặc trưng nhà và giá. |
| **Prediction** (dự đoán) | Kết quả mô hình trả về cho mẫu. | Giá nhà ước lượng. |
| **Loss function** (hàm mất mát) | Đo sai khác giữa dự đoán và nhãn thật để làm tín hiệu tối ưu. | Sai lệch giữa giá dự đoán và giá thật. |
| **L1 loss** (mất mát L1) | Sai số tuyệt đối $\vert y_{prediction}-y_{actual}\vert$. Còn gọi là **Least Absolute Deviations (LAD)** hoặc **Absolute Error**; trung bình sai số tuyệt đối là **Mean Absolute Error (MAE)**. | Sai số 2 cho L1 bằng 2. |
| **L2 loss** (mất mát L2) | Sai số bình phương $(y_{prediction}-y_{actual})^2$. Còn gọi là **Least Square Errors (LS)** hoặc **Squared Error**; trung bình sai số bình phương là **Mean Squared Error (MSE)**. | Sai số 2 cho L2 bằng 4. |
| **Classification** (phân loại) | Dự đoán một nhãn lớp rời rạc. | Nhận diện thư spam. |
| **Binary classification** (phân loại nhị phân) | Chọn giữa hai lớp. | Gian lận hoặc bình thường. |
| **Multiclass classification** (phân loại nhiều lớp) | Chọn một lớp trong ít nhất ba lớp. | Mèo, chó hoặc ngựa. |
| **Class +** (lớp dương) | Lớp được chọn làm đối tượng quan tâm khi tính chỉ số. | “Chó” trong bài toán chó/mèo. |
| **Class -** (lớp âm) | Lớp còn lại so với lớp dương trong phân loại nhị phân. | “Mèo” nếu lớp dương là chó. |
| **True Positive (TP)** (dương tính đúng) | Mẫu dương thật được dự đoán dương. | Chó được nhận diện là chó. |
| **False Positive (FP)** (dương tính giả) | Mẫu âm bị dự đoán dương. | Mèo bị nhận nhầm là chó. |
| **False Negative (FN)** (âm tính giả) | Mẫu dương bị dự đoán âm. | Chó bị nhận thành mèo. |
| **True Negative (TN)** (âm tính đúng) | Mẫu âm được dự đoán âm. | Mèo được nhận diện là mèo. |
| **Accuracy** (độ chính xác tổng quát) | Tỷ lệ dự đoán đúng: $(TP+TN)/All$. | Số dự đoán đúng chia tổng mẫu. |
| **Precision** (độ chính xác lớp dương) | Trong các dự đoán dương, tỷ lệ thực sự dương: $TP/(TP+FP)$. | Trong các mẫu bị gọi là chó, bao nhiêu là chó thật. |
| **Recall** (độ bao phủ lớp dương) | Trong các mẫu dương thật, tỷ lệ được tìm thấy: $TP/(TP+FN)$. | Trong chó thật, mô hình tìm ra bao nhiêu. |
| **F1 score** (điểm F1) | Trung bình điều hòa của precision và recall: $2PR/(P+R)$. | Cân bằng precision với recall. |
| **True Positive Rate** (tỷ lệ dương tính thật) | Tỷ lệ mẫu dương thật dự đoán dương, bằng recall: $TP/(TP+FN)$. | Tỷ lệ chó thật nhận đúng. |
| **False Positive Rate** (tỷ lệ dương tính giả) | Tỷ lệ mẫu âm bị dự đoán dương: $FP/(FP+TN)$. | Tỷ lệ mèo bị gọi nhầm là chó. |
| **ROC curve** (đường cong ROC) | Biểu diễn true positive rate theo false positive rate khi thay đổi ngưỡng phân loại. | So sánh khả năng phân biệt ở nhiều ngưỡng. |
| **Area under the ROC curve (AUC)** (diện tích dưới đường ROC) | Tóm tắt khả năng phân biệt của mô hình qua các ngưỡng; cao hơn thường biểu thị xếp hạng lớp dương trên lớp âm tốt hơn. | So sánh khả năng phân biệt của bộ phân loại. |
| **Regression** (hồi quy) | Dự đoán giá trị số liên tục. | Ước lượng giá nhà hoặc nhiệt độ. |
| **Training set** (tập huấn luyện) | Dữ liệu dùng để điều chỉnh mô hình. | Các căn nhà cho mô hình học. |
| **Validation set** (tập xác thực) | Dữ liệu dùng chọn cấu hình trong lúc phát triển. | So sánh cấu hình mô hình. |
| **Test set** (tập kiểm tra) | Dữ liệu giữ lại để đánh giá cuối cùng. | Mẫu chưa dùng để chỉnh mô hình. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Tách precision khỏi recall.** Giả sử nhận diện chó có $TP=3$, $FP=1$, $FN=2$, $TN=1$. Precision là $3/(3+1)=0.75$: trong bốn dự đoán chó có ba dự đoán đúng. Recall là $3/(3+2)=0.6$: trong năm con chó thật mô hình tìm được ba. Không dùng mẫu số 5 cho precision vì đó là tổng lớp dương thật, không phải tổng dự đoán dương.

**Tính loss hồi quy.** Giả sử dự đoán giá lệch nhãn thật 2 đơn vị. L1 loss là $|2|=2$, còn L2 loss là $2^2=4$. L2 phạt mạnh sai số lớn hơn do bình phương; hai giá trị này là loss của một mẫu, không phải MAE hay MSE trung bình toàn tập.

**Nhận diện loại bài toán.** Đầu ra “mèo”, “chó” hoặc “ngựa” là phân loại nhiều lớp vì là một trong các nhãn rời rạc. Đầu ra giá nhà là hồi quy vì là giá trị số liên tục. Không quyết định loại bài toán chỉ từ việc đầu vào có con số; cần xem nhãn đích.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Feature và label:** feature là đầu vào, label là câu trả lời cần dự đoán. Đưa label vào feature có thể làm rò rỉ thông tin.
- **Nhị phân và nhiều lớp:** nhị phân có hai lớp; nhiều lớp chọn giữa ít nhất ba lớp.
- **Precision và recall:** precision chia cho $TP+FP$; recall chia cho $TP+FN$. Chọn chỉ số theo chi phí báo nhầm hoặc bỏ sót.
- **Accuracy và chất lượng theo lớp:** accuracy có thể che khuất việc bỏ sót lớp dương; cân nhắc precision, recall hoặc F1.
- **L1 và L2:** L1 lấy trị tuyệt đối, L2 bình phương. MAE và MSE là giá trị trung bình tương ứng trên nhiều mẫu.
- **Validation và test:** validation hỗ trợ lựa chọn; test dành cho đánh giá cuối. Chỉnh mô hình theo test nhiều lần làm mất tính độc lập của đánh giá.
- **Loss và metric:** loss cung cấp tín hiệu tối ưu; metric mô tả chất lượng theo mục tiêu. Chúng có thể khác nhau.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tính toán, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Một hàng dữ liệu tương ứng với một quan sát riêng lẻ được gọi là gì?

A. Nhãn  
B. Mẫu  
C. Hàm mất mát  
D. Tập xác thực  

**Đáp án:** B. **Giải thích:** Mẫu là một đơn vị quan sát. Nhãn là đích, hàm mất mát đo sai khác, còn tập xác thực là một phần dữ liệu.

### Câu 2

Trong dự đoán giá nhà, giá bán cần dự đoán là gì?

A. Đặc trưng đầu vào  
B. Mẫu  
C. Nhãn hoặc đích  
D. Tập huấn luyện  

**Đáp án:** C. **Giải thích:** Giá là đầu ra cần dự đoán. Diện tích có thể là đặc trưng; mẫu là quan sát, còn tập huấn luyện là phần dữ liệu dùng để học.

### Câu 3

Chọn giữa nhãn “mèo”, “chó” và “ngựa” là loại bài toán nào?

A. Hồi quy  
B. Phân loại nhị phân  
C. Dự báo sai số  
D. Phân loại nhiều lớp  

**Đáp án:** D. **Giải thích:** Có ba nhãn lớp rời rạc. Hồi quy dự đoán giá trị số, còn phân loại nhị phân chỉ có hai lớp.

### Câu 4

Với lớp dương là “chó”, một con chó thật bị mô hình dự đoán thành “mèo” là trường hợp nào?

A. False Negative  
B. True Positive  
C. False Positive  
D. True Negative  

**Đáp án:** A. **Giải thích:** Mẫu dương thật bị dự đoán âm là FN. TP là chó nhận đúng; FP là mèo bị gọi là chó; TN là mèo nhận đúng.

### Câu 5

Chỉ số nào cho biết trong các dự đoán lớp dương, tỷ lệ nào thực sự thuộc lớp dương?

A. Recall  
B. Precision  
C. Accuracy  
D. False Positive Rate  

**Đáp án:** B. **Giải thích:** Precision chia TP cho tổng dự đoán dương $TP+FP$. Recall tính trên dương thật; accuracy xét toàn bộ mẫu.

### Câu 6

Với $TP=3$, $FP=1$, $FN=2$, $TN=1$, recall bằng bao nhiêu?

A. $3/4$  
B. $4/7$  
C. $3/5$  
D. $1/3$  

**Đáp án:** C. **Giải thích:** Recall $=TP/(TP+FN)=3/(3+2)=3/5$. $3/4$ là precision, còn $4/7$ là accuracy.

### Câu 7

Với $TP=3$, $FP=1$, $FN=2$, $TN=1$, accuracy bằng bao nhiêu?

A. $3/4$  
B. $3/5$  
C. $2/7$  
D. $4/7$  

**Đáp án:** D. **Giải thích:** Có $TP+TN=4$ dự đoán đúng trên tổng cộng 7 mẫu, nên accuracy là $4/7$. $3/4$ là precision và $3/5$ là recall.

### Câu 8

(Chọn nhiều) Với lớp dương đã xác định, phát biểu nào đúng?

A. False Positive là mẫu âm bị dự đoán thành dương.  
B. True Negative là mẫu dương bị dự đoán thành âm.  
C. False Negative là mẫu dương bị dự đoán thành âm.  
D. True Positive là mẫu dương được dự đoán thành dương.  

**Đáp án:** A, C, D. **Giải thích:** FP là âm bị báo dương; FN là dương bị bỏ sót; TP là dương được nhận đúng. TN phải là mẫu âm được dự đoán âm.

### Câu 9

Đúng hay sai: Với lớp dương là “chó”, precision bằng số chó dự đoán đúng chia cho tổng số chó thật.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Precision có mẫu số là $TP+FP$, tổng dự đoán dương. Chia cho $TP+FN$, tổng dương thật, là recall.

### Câu 10

Đúng hay sai: Training set dùng để điều chỉnh mô hình, còn test set được giữ cho đánh giá cuối cùng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Training dùng để học, validation hỗ trợ lựa chọn trong phát triển, test dành cho đánh giá cuối.

### Câu 11

Giả sử một mô hình hồi quy dự đoán lệch nhãn thật 2 đơn vị. L1 loss và L2 loss lần lượt bằng bao nhiêu?

A. 4 và 2  
B. 2 và 4  
C. 2 và 2  
D. 4 và 4  

**Đáp án:** B. **Giải thích:** L1 lấy trị tuyệt đối sai số, bằng 2; L2 bình phương sai số, bằng 4. Đây là loss của mẫu đó, không phải trung bình toàn tập.

### Câu 12

Giả sử một nhóm cần chọn giữa các cấu hình mô hình trước khi chốt lựa chọn. Phần dữ liệu nào phù hợp nhất?

A. Tập test, vì đó là tập đánh giá cuối  
B. Tập huấn luyện, vì nó đã dùng để học  
C. Vector nhãn, vì chứa các đích  
D. Tập validation, vì hỗ trợ lựa chọn trong phát triển  

**Đáp án:** D. **Giải thích:** Validation được dùng để so sánh cấu hình trong quá trình phát triển. Test nên được giữ cho đánh giá cuối.

### Câu 13

Tự luận ngắn: Nêu một ví dụ phân loại và một ví dụ hồi quy, kèm dạng đầu ra.

**Đáp án:** Nhận diện spam/không spam là phân loại, đầu ra là nhãn lớp. Ước lượng giá nhà là hồi quy, đầu ra là giá trị số liên tục.

### Câu 14

Tự luận ngắn: Phân biệt precision và recall bằng cách nêu mẫu số của mỗi chỉ số.

**Đáp án:** Precision là $TP/(TP+FP)$, tính trên dự đoán dương. Recall là $TP/(TP+FN)$, tính trên các mẫu dương thật.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Dữ liệu có giám sát gồm mẫu, đặc trưng và nhãn; $X$ gom đặc trưng, $y$ gom nhãn.
- Huấn luyện điều chỉnh mô hình; loss đo sai khác giữa dự đoán và nhãn thật.
- Phân loại dự đoán lớp rời rạc; hồi quy dự đoán giá trị số liên tục.
- TP, TN là dự đoán đúng; FP, FN là hai kiểu dự đoán sai khác nhau.
- Accuracy xét toàn bộ mẫu; precision xét dự đoán dương; recall xét dương thật; F1 cân bằng precision và recall.
- L1 dùng trị tuyệt đối, L2 dùng bình phương; MAE và MSE là trung bình các sai số tương ứng.
- Training để học, validation để lựa chọn, test để đánh giá cuối.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học sâu hoặc đi sâu vào kỹ thuật đặc trưng và mô hình tổ hợp).

Tiếp theo, tìm hiểu cách tổ chức các bước xử lý và phân tích dữ liệu trong [Pipeline học máy và khám phá dữ liệu](../03-quy-trinh-du-lieu/01-pipeline-hoc-may-va-kham-pha-du-lieu.md).
