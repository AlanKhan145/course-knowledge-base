---
id: "ibm-ml--12"
title: "Thuật toán K láng giềng gần nhất (KNN)"
description: "Giải thích cách KNN dự đoán, chọn K và xử lý đặc trưng để áp dụng mô hình phân loại hoặc hồi quy phù hợp."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "knn", "phan-loai"]
objectives:
  - "Giải thích quy trình KNN cho phân loại và hồi quy."
  - "So sánh ảnh hưởng của K nhỏ và K lớn đến dự đoán."
  - "Liệt kê cách xử lý mất cân bằng lớp, thang đo và đặc trưng nhiễu."
  - "Vận dụng KNN để dự đoán nhãn bằng khoảng cách và bỏ phiếu."
prerequisites:
  - "Máy vectơ hỗ trợ (SVM)"
assessment: true
---

# Thuật toán K láng giềng gần nhất (KNN)
> [!SUMMARY] Tóm tắt nhanh
> KNN dự đoán một điểm mới bằng cách tìm các điểm đã biết gần nó nhất. Chọn K, thang đo đặc trưng và cách tính khoảng cách có ảnh hưởng trực tiếp đến kết quả.

## 1. Tổng quan

K láng giềng gần nhất là thuật toán học có giám sát dùng cho phân loại và hồi quy. KNN tham khảo các ví dụ gần điểm cần dự đoán; ý nghĩa của “gần” phụ thuộc vào khoảng cách và đặc trưng được đưa vào. Trong Module 3, thuật toán này bổ sung cách nhìn dựa trên lân cận bên cạnh cây quyết định và SVM.

## 2. Mục tiêu học tập

- [ ] Giải thích quy trình KNN cho phân loại và hồi quy.
- [ ] So sánh ảnh hưởng của K nhỏ và K lớn đến dự đoán.
- [ ] Liệt kê cách xử lý mất cân bằng lớp, thang đo và đặc trưng nhiễu.
- [ ] Vận dụng KNN để dự đoán nhãn bằng khoảng cách và bỏ phiếu.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách phân loại dự đoán một nhãn từ các đặc trưng, và tập huấn luyện gồm những ví dụ đã có nhãn. Bài trước, [Máy vectơ hỗ trợ (SVM)](./03-may-vecto-ho-tro-svm.md), giới thiệu một cách tìm ranh giới phân lớp; KNN sẽ dựa vào các điểm lân cận thay vì chỉ dựa vào một ranh giới đã học.

Khoảng cách nhỏ biểu thị hai điểm gần nhau theo thước đo đã chọn. Đặc trưng mô tả mẫu, chẳng hạn chiều dài đài hoa.

## 4. Thử đoán trước

1. Nếu ba điểm gần nhất đều thuộc cùng một lớp, KNN thường dự đoán gì?
2. Vì sao một đặc trưng có con số lớn hơn hẳn các đặc trưng khác có thể gây vấn đề?
3. K quá nhỏ và K quá lớn có thể làm mô hình mắc hai kiểu lỗi nào?

## 5. Kiến thức cốt lõi

### 5.1. Ý tưởng KNN

**K-Nearest Neighbors (KNN)** (K láng giềng gần nhất) là thuật toán học có giám sát cho phân loại và hồi quy. Với điểm mới, thuật toán dùng các mẫu gần nhất trong tập đã gán nhãn hoặc có giá trị mục tiêu. Giả định là điểm gần nhau thường có đặc trưng giống nhau, nên thường thuộc cùng lớp hoặc có mục tiêu tương tự; điều này không phải lúc nào cũng đúng.

### 5.2. Quy trình phân loại và hồi quy

**K** là số láng giềng dùng để dự đoán. Phân loại chọn K điểm huấn luyện gần nhất rồi bỏ phiếu đa số; hồi quy thường lấy trung bình hoặc trung vị mục tiêu của các điểm đó.

```mermaid
flowchart LR
    A["Điểm mới"] --> B["Tính khoảng cách đến dữ liệu huấn luyện"]
    B --> C["Chọn K láng giềng gần nhất"]
    C --> D["Phân loại: bỏ phiếu"]
    C --> E["Hồi quy: trung bình hoặc trung vị"]
    D --> F["Dự đoán"]
    E --> F
```

### 5.3. Chọn K và mức độ phức tạp

K nhỏ nhạy với từng điểm và nhiễu, nên dễ quá khớp (**overfitting**). K lớn xét vùng rộng hơn, có thể làm mất cấu trúc cục bộ và khớp thiếu (**underfitting**). Cần tìm điểm cân bằng phù hợp dữ liệu.

| Lựa chọn | Tác động thường gặp | Rủi ro |
|---|---|---|
| K nhỏ | Theo sát các điểm gần | Nhạy với nhiễu, quá khớp |
| K lớn | Dự đoán trơn hơn, xét nhiều điểm | Mất chi tiết, khớp thiếu |
| K vừa phải | Cân bằng ảnh hưởng cục bộ và tổng quát | Vẫn cần kiểm chứng trên dữ liệu phù hợp |

### 5.4. Khoảng cách và thang đo

**Khoảng cách Euclid** là một thước đo thường dùng trong không gian đặc trưng. Với hai điểm có các tọa độ $x_i$ và $y_i$, khoảng cách là $d(x,y)=\sqrt{\sum_i (x_i-y_i)^2}$. Nếu một đặc trưng có phạm vi giá trị lớn hơn nhiều, nó có thể chi phối tổng khoảng cách dù không quan trọng hơn.

**Standardization** (chuẩn hóa theo độ lệch chuẩn) đưa đặc trưng về thang đo tương đương hơn. Chỉ khớp phép chuẩn hóa trên tập huấn luyện, rồi áp dụng phép biến đổi ấy cho dữ liệu kiểm định.

### 5.5. Iris và biên quyết định

Bộ dữ liệu hoa Iris có Iris Setosa, Iris Virginica và Iris Versicolor, mỗi loài 50 mẫu. Mỗi mẫu có bốn đặc trưng: chiều dài và chiều rộng đài hoa (**sepal**), chiều dài và chiều rộng cánh hoa (**petal**). Có thể vẽ đồ thị tán xạ chiều dài đài hoa theo chiều dài cánh hoa.

Với K = 3 và hai đặc trưng chiều dài đài hoa, chiều dài cánh hoa, KNN tạo vùng dự đoán cho từng lớp. **Biên quyết định** là ranh giới giữa các vùng màu. Theo tài liệu khóa học, cấu hình này đạt độ chính xác khoảng 93% trên dữ liệu kiểm tra; kết quả phụ thuộc thiết lập và dữ liệu.

### 5.6. KNN là “lazy learner”

**Lazy learner** (mô hình học lười) giữ dữ liệu huấn luyện và tính khoảng cách khi cần dự đoán, thay vì xây dựng trước một mô hình dự đoán. Do đó, dự đoán trên nhiều mẫu có thể tốn công; giảm đặc trưng dư thừa có thể giảm số phép tính.

### 5.7. Trọng số và lựa chọn đặc trưng

Khi nhãn phân bố không đều, bỏ phiếu đa số có thể thiên về lớp phổ biến. Bỏ phiếu có trọng số theo khoảng cách cho điểm gần ảnh hưởng nhiều hơn. Đặc trưng nhiễu hoặc không liên quan có thể giảm độ chính xác và làm chọn K khó hơn. So sánh hiệu suất khi có và không có đặc trưng, trên cùng cách chia dữ liệu, để kiểm tra đóng góp của nó.

## 6. Giải thích chi tiết

### Vì sao K thay đổi kết quả?

Gần ranh giới hai lớp, một mẫu nhiễu có thể đổi kết quả khi K nhỏ. Tăng K giảm ảnh hưởng từng điểm, nhưng vùng quá rộng có thể kéo mẫu từ cụm khác vào. Không có một K tốt nhất cho mọi dữ liệu.

Có thể thử nhiều K và đo hiệu suất. Theo tài liệu khóa học, K = 4 tốt nhất trong một trường hợp cụ thể. Khi chọn mô hình, dùng tập xác thực hoặc cross-validation; giữ tập kiểm tra cuối cùng cho đánh giá sau lựa chọn.

> [!TIP] Chọn K
> Thử một dải giá trị K trên dữ liệu xác thực và so sánh cùng một chỉ số phù hợp. Với phân loại, có thể xem xét độ chính xác hoặc chỉ số khác phù hợp khi lớp mất cân bằng.

### Thang đo và lớp không cân bằng

Nếu đặc trưng đo bằng hàng nghìn và phần mười, đặc trưng lớn có thể lấn át khoảng cách; chuẩn hóa hạn chế tác động này. Khi lớp phổ biến áp đảo, trọng số khoảng cách giúp điểm gần có ảnh hưởng lớn hơn, nhưng không tự giải quyết mọi mất cân bằng.

> [!WARNING] Rò rỉ khi chuẩn hóa
> Không tính trung bình và độ lệch chuẩn từ toàn bộ dữ liệu trước khi chia tập. Thông tin từ tập kiểm định khi đó lọt vào quy trình huấn luyện và làm đánh giá kém đáng tin cậy.

### Giới hạn thực tế
KNN cần khoảng cách có ý nghĩa. Đặc trưng nhiễu, không liên quan hoặc chưa chuẩn hóa có thể khiến điểm gần theo phép tính nhưng không giống nhau về bản chất. Dữ liệu nhiều chiều cũng làm khó việc tìm lân cận hữu ích. Chọn đặc trưng có lý do và đánh giá trên dữ liệu chưa dùng để điều chỉnh.

## 7. Ví dụ minh họa

Giả sử ta phân loại hoa mới bằng chiều dài đài hoa và cánh hoa với K = 3. Ba mẫu gần nhất đều mang nhãn virginica nên dự đoán là virginica. Nếu nhãn thật cũng là virginica, dự đoán đúng.

Với điểm thứ hai, ba láng giềng là versicolor nhưng nhãn thật virginica, nên dự đoán sai. Các đặc trưng và lân cận không đảm bảo tách lớp hoàn hảo; biên quyết định có thể không khớp mọi mẫu.

Ví dụ tính tay: giả sử K = 3 và ba nhãn lân cận là A, A, B. Nhãn A nhận hai phiếu, B nhận một phiếu; KNN phân loại điểm mới thành A. Nếu đây là hồi quy và ba giá trị mục tiêu là 2, 4, 9, trung bình tính tay là $(2+4+9)/3=5$; trung vị là 4. Hai cách tổng hợp có thể khác nhau, nhất là khi có giá trị xa phần còn lại.

## 8. Thực hành

Một điểm mới có K = 5 láng giềng với nhãn: mèo, chó, mèo, mèo, chó. Hãy tự xác định nhãn dự đoán bằng bỏ phiếu đa số. Sau đó nêu một rủi ro nếu một đặc trưng có thang đo lớn hơn nhiều các đặc trưng còn lại.

- [ ] Đếm số phiếu cho mỗi lớp.
- [ ] Chọn lớp có số phiếu nhiều nhất.
- [ ] Nêu cách xử lý chênh lệch thang đo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mèo có ba phiếu, chó có hai nên dự đoán mèo. Đặc trưng lớn có thể chi phối khoảng cách; chuẩn hóa dựa trên tập huấn luyện trước khi áp dụng KNN.

</details>

## 9. Những lỗi thường gặp

- **Nhầm K nhỏ với mô hình luôn tốt hơn** — K nhỏ nhạy với từng điểm và nhiễu; cần kiểm tra khả năng khái quát hóa.
- **Nhầm bỏ phiếu đa số với bỏ phiếu có trọng số** — bỏ phiếu đa số cho mỗi láng giềng một phiếu; cách có trọng số ưu tiên điểm gần.
- **Nhầm chuẩn hóa là thao tác tùy chọn không ảnh hưởng** — thang đo có thể thay đổi khoảng cách và vì thế thay đổi láng giềng.
- **Nhầm loại đặc trưng là luôn cải thiện** — chỉ nên bỏ đặc trưng khi so sánh cho thấy hiệu suất trên dữ liệu xác thực tốt hơn hoặc quy trình có lý do phù hợp.

## 10. Giải thích bằng lời của bạn

1. Vì sao điểm gần có thể giúp dự đoán nhãn?
2. Phân loại KNN gồm những bước nào?
3. K quá nhỏ và quá lớn gây kiểu lỗi gì?
4. Làm sao giảm ảnh hưởng đặc trưng nhiễu hoặc lệch thang đo?

## 11. Câu hỏi ôn tập

### Câu 1

KNN dùng quy trình nào để phân loại một điểm mới?

A. Tìm K điểm gần nhất rồi lấy nhãn có nhiều phiếu nhất  
B. Tính trung bình tất cả nhãn trong tập dữ liệu  
C. Tạo một cây quyết định trước khi nhận dữ liệu mới  
D. Chọn ngẫu nhiên một lớp trong các lớp đã biết  

**Đáp án:** A. **Giải thích:** KNN bỏ phiếu giữa K láng giềng gần nhất; các phương án khác không phải quy tắc của thuật toán.

### Câu 2

Trong hồi quy KNN, giá trị dự đoán thường được tính thế nào?

A. Chọn lớp phổ biến nhất trong toàn bộ tập huấn luyện  
B. Lấy trung bình hoặc trung vị mục tiêu của các láng giềng  
C. Lấy giá trị nhỏ nhất trong tập kiểm tra  
D. Dùng số K làm giá trị dự đoán  

**Đáp án:** B. **Giải thích:** Hồi quy dùng trung bình hoặc trung vị mục tiêu; K là số điểm được xét.

### Câu 3

K quá lớn có thể khiến KNN gặp vấn đề nào?

A. Chỉ dựa vào đúng một điểm nhiễu  
B. Không thể tính bất kỳ khoảng cách nào  
C. Mất cấu trúc cục bộ và khớp thiếu  
D. Luôn đạt độ chính xác hoàn hảo  

**Đáp án:** C. **Giải thích:** Nhiều láng giềng làm mờ chi tiết và có thể gây underfitting.

### Câu 4

Khi lớp trong dữ liệu phân bố không đều, những biện pháp nào có thể cân nhắc? (chọn nhiều)

A. Gán trọng số lớn hơn cho láng giềng gần  
B. Bỏ qua mọi nhãn của tập huấn luyện  
C. Đánh giá bằng chỉ số phù hợp với lớp mất cân bằng  
D. Tăng K cho đến khi tập kiểm tra cho kết quả mong muốn  

**Đáp án:** A, C. **Giải thích:** Trọng số khoảng cách giảm ảnh hưởng đồng đều của bỏ phiếu; chỉ số phù hợp giúp đánh giá công bằng hơn. B bỏ thông tin cần thiết, còn D gây chọn mô hình theo tập kiểm tra.

### Câu 5

Đúng hay sai: Trong KNN, đặc trưng có giá trị lớn hơn nhiều đặc trưng khác có thể chi phối khoảng cách nếu chưa xử lý thang đo.

A. Đúng  
B. Sai  

**Đáp án:** A. Đúng. **Giải thích:** Phép tính khoảng cách có thể bị chi phối bởi độ lớn số học; chuẩn hóa thường giúp giảm ảnh hưởng chênh lệch thang đo.

### Câu 6

Vì sao KNN được gọi là “lazy learner”?

A. Vì thuật toán bỏ qua dữ liệu huấn luyện  
B. Vì thuật toán không cần chọn K  
C. Vì thuật toán luôn dự đoán một lớp phổ biến  
D. Vì tính khoảng cách chủ yếu khi cần dự đoán  

**Đáp án:** D. **Giải thích:** KNN giữ dữ liệu và thực hiện tính toán lân cận tại thời điểm dự đoán; thuật toán vẫn cần dữ liệu huấn luyện và lựa chọn K.

### Câu 7

Vì sao nên so sánh hiệu suất khi thêm hoặc bỏ một đặc trưng khỏi KNN?

**Đáp án:** Đặc trưng nhiễu hoặc không liên quan có thể làm sai lệch khoảng cách, khiến lựa chọn láng giềng kém hữu ích và giảm độ chính xác. So sánh trên dữ liệu xác thực cho biết đặc trưng đó có đóng góp thực tế hay không.

## 12. Tóm tắt kiến thức

- KNN là thuật toán học có giám sát dùng cho phân loại và hồi quy, dựa vào dữ liệu gần điểm cần dự đoán.
- Phân loại dùng bỏ phiếu; hồi quy thường dùng trung bình hoặc trung vị của các láng giềng.
- K quá nhỏ nhạy với nhiễu; K quá lớn có thể làm mất chi tiết và khớp thiếu.
- Chuẩn hóa, xử lý lớp không đều và lựa chọn đặc trưng phù hợp có thể cải thiện dự đoán.
- KNN tính khoảng cách khi dự đoán, nên tập dữ liệu lớn có thể làm tăng chi phí tính toán.

## 13. Tài liệu tham khảo

- Machine Learning with Python (IBM)
- K-Nearest Neighbors
- Standardization
- Cross-validation

## 14. Bài học tiếp theo

Tiếp tục với [Bias, variance và mô hình tổ hợp](./05-bias-variance-va-mo-hinh-to-hop.md) để hiểu cách độ phức tạp mô hình liên hệ với khả năng khái quát hóa và cách kết hợp nhiều mô hình.
