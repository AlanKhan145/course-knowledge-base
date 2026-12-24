---
id: "ibm-ml--14"
title: "Ôn tập: Mô hình học có giám sát"
description: "Hệ thống hóa và vận dụng các mô hình học có giám sát qua thuật ngữ, tình huống và câu hỏi kiểm tra."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-loai", "hoi-quy", "mo-hinh-to-hop"]
objectives:
  - "Giải thích mục tiêu và cách hoạt động của các mô hình học có giám sát trong module."
  - "So sánh cây phân loại, cây hồi quy, SVM và KNN theo đầu ra và cách dự đoán."
  - "Phân biệt bias, variance, bagging và boosting."
  - "Vận dụng khái niệm để chọn cách xử lý cho tình huống đơn giản."
prerequisites:
  - "Bias, variance và mô hình tổ hợp"
assessment: true
---

# Ôn tập: Mô hình học có giám sát
> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các mô hình phân loại, hồi quy và tổ hợp đã học thành một bản đồ dễ tra cứu. Bạn sẽ dùng câu hỏi tình huống để kiểm tra cách chọn mô hình và nhận ra những đánh đổi thường gặp.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module tập trung vào học có giám sát: mô hình học từ dữ liệu đã có đặc trưng và mục tiêu, rồi dự đoán cho trường hợp mới. Với phân loại, mục tiêu là nhãn rời rạc; với hồi quy, mục tiêu là giá trị liên tục. Các bài tiếp theo mở rộng từ đường biên tuyến tính sang cây, SVM, KNN và mô hình tổ hợp.

Bài ôn tập giúp nối các ý đó: cây phân loại chia dữ liệu để gán lớp; cây hồi quy chia vùng để dự đoán số; SVM tìm biên phân tách có lề; KNN dựa vào láng giềng; bagging và boosting kết hợp nhiều mô hình. Không có mô hình tốt nhất cho mọi dữ liệu. Cần xét loại đầu ra, cấu trúc dữ liệu, độ phức tạp và cách đánh giá.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích sự khác nhau giữa phân loại và hồi quy.
- [ ] So sánh cây quyết định, cây hồi quy, SVM và KNN.
- [ ] Nêu tác động của bias, variance, bagging và boosting.
- [ ] Chọn phương án hợp lý trong các tình huống ôn tập.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nên xem lại [Phân loại và cây quyết định](./01-phan-loai-va-cay-quyet-dinh.md), [Cây hồi quy](./02-cay-hoi-quy.md), [Máy vectơ hỗ trợ (SVM)](./03-may-vecto-ho-tro-svm.md), [Thuật toán K láng giềng gần nhất (KNN)](./04-thuat-toan-k-lang-gieng-gan-nhat-knn.md) và [Bias, variance và mô hình tổ hợp](./05-bias-variance-va-mo-hinh-to-hop.md). Những bài này cung cấp chi tiết; phần dưới gom các điểm cần nhớ để tự kiểm tra.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
    A["Dữ liệu có nhãn"] --> B["Phân loại"]
    A --> C["Hồi quy"]
    B --> D["Cây quyết định"]
    C --> E["Cây hồi quy"]
    B --> F["SVM"]
    B --> G["KNN"]
    D --> H["Mô hình tổ hợp"]
    E --> H
```

Dữ liệu có nhãn cho phép học mối liên hệ giữa đặc trưng và mục tiêu. Phân loại dự đoán lớp, còn hồi quy dự đoán số liên tục. Cây quyết định có thể phục vụ cả hai loại mục tiêu, nhưng tiêu chí chia và giá trị ở nút lá khác nhau. SVM và KNN là các cách tiếp cận khác cho phân loại, đồng thời có biến thể hồi quy. Mô hình tổ hợp gom nhiều mô hình để cải thiện dự đoán theo cách song song hoặc tuần tự.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Classification** (phân loại) | Học có giám sát để dự đoán một nhãn rời rạc cho dữ liệu mới. | Dự đoán email là spam hay không. |
| **Regression** (hồi quy) | Học có giám sát để dự đoán một giá trị liên tục. | Ước lượng doanh thu. |
| **Decision tree** (cây quyết định) | Mô hình chia dữ liệu theo các điều kiện; nút trong kiểm tra, nhánh là kết quả kiểm tra, nút lá đưa ra dự đoán. | Kiểm tra tuổi rồi cholesterol để gợi ý lớp thuốc. |
| **Multi-class classification** (phân loại đa lớp) | Phân loại một mẫu vào một trong nhiều lớp rời rạc. | Chọn một trong nhiều loại thuốc. |
| **One-vs-All** (một-chống-tất-cả) | Huấn luyện một bộ phân loại nhị phân cho mỗi lớp, phân biệt lớp đó với mọi lớp còn lại. | Mỗi mô hình hỏi mẫu có thuộc lớp mình phụ trách không. |
| **One-vs-One** (một-chống-một) | Huấn luyện bộ phân loại cho từng cặp lớp; quyết định cuối dựa trên bỏ phiếu, có thể dùng độ tin cậy hoặc xác suất khi hòa. | Các bộ phân loại cặp lớp bỏ phiếu cho nhãn. |
| **Entropy** (entropy, độ hỗn loạn) | Đo mức độ pha trộn hoặc ngẫu nhiên của các lớp trong một nút; nút thuần có entropy thấp. | Nút chỉ có một lớp có entropy bằng 0. |
| **Information Gain** (lợi ích thông tin) | Mức giảm entropy sau khi chia dữ liệu; chia tốt thường có lợi ích thông tin cao. | Chọn đặc trưng làm các nhánh thuần hơn. |
| **Gini impurity** (độ không thuần Gini) | Tiêu chí đo mức độ không thuần của các lớp tại nút, dùng để chọn phép chia. | So sánh độ thuần của các nhánh ứng viên. |
| **Pruning** (cắt tỉa) | Hạn chế cây phát triển hoặc bỏ nhánh ít hữu ích để giảm độ phức tạp và nguy cơ quá khớp. | Bỏ nhánh chỉ ghi nhớ vài mẫu huấn luyện. |
| **Regression tree** (cây hồi quy) | Cây dự đoán mục tiêu liên tục bằng cách chia dữ liệu thành vùng. | Dự đoán nhiệt độ. |
| **Mean Squared Error, MSE** (sai số bình phương trung bình) | Trung bình bình phương chênh lệch giữa giá trị thực và giá trị dự đoán; dùng đánh giá phép chia của cây hồi quy. | MSE nhỏ hơn biểu thị sai số bình phương trung bình thấp hơn. |
| **Support Vector Machine, SVM** (máy vectơ hỗ trợ) | Mô hình tìm siêu phẳng phân chia lớp, thường tối đa hóa lề giữa hai lớp. | Tìm đường phân cách hai nhóm điểm. |
| **Support vectors** (vectơ hỗ trợ) | Các điểm gần biên phân tách nhất, ảnh hưởng vị trí của siêu phẳng. | Điểm sát lề góp phần xác định biên. |
| **Kernel trick** (mẹo kernel) | Dùng kernel để biểu diễn quan hệ trong không gian đặc trưng biến đổi mà không cần dựng rõ toàn bộ tọa độ mới. | Kernel RBF hỗ trợ biên phi tuyến. |
| **Soft margin** (lề mềm) | Cho phép một số vi phạm hoặc phân loại sai để xử lý dữ liệu nhiễu, chồng lấn. | Chấp nhận vài điểm ở sai phía của biên. |
| **K-Nearest Neighbors, KNN** (K láng giềng gần nhất) | Mô hình dự đoán dựa trên các mẫu huấn luyện gần điểm cần dự đoán. | Lấy phiếu từ K láng giềng cho nhãn. |
| **Distance-weighted voting** (bỏ phiếu có trọng số theo khoảng cách) | Cho láng giềng gần ảnh hưởng mạnh hơn, hữu ích khi lớp mất cân bằng. | Phiếu của điểm sát mẫu nặng hơn phiếu điểm xa. |
| **Standardization** (chuẩn hóa) | Đưa thang đo đặc trưng về mức tương thích để đặc trưng lớn không lấn át khoảng cách. | Chuẩn hóa thu nhập và tuổi trước KNN. |
| **Bias** (độ lệch) | Sai lệch có tính hệ thống giữa dự đoán trung bình và mục tiêu; bias cao thường gắn với mô hình quá đơn giản. | Mô hình đường thẳng bỏ lỡ xu hướng cong. |
| **Variance** (phương sai) | Mức dự đoán thay đổi khi tập huấn luyện thay đổi; variance cao thường gắn với quá khớp. | Cây sâu đổi cấu trúc mạnh theo mẫu dữ liệu. |
| **Underfitting** (khớp thiếu) | Mô hình quá đơn giản để nắm bắt quan hệ, thường có bias cao. | Đường thẳng không mô tả được xu hướng phi tuyến. |
| **Overfitting** (quá khớp) | Mô hình học quá sát dữ liệu huấn luyện và kém ổn định trên dữ liệu mới, thường có variance cao. | Cây ghi nhớ nhiễu của mẫu huấn luyện. |
| **Weak learner** (mô hình học yếu) | Mô hình đơn lẻ chỉ nhỉnh hơn đoán ngẫu nhiên trong bối cảnh nhiệm vụ, thường đơn giản và có bias cao. | Cây nông làm bộ phận của AdaBoost. |
| **Strong learner** (mô hình học mạnh) | Mô hình hoặc tổ hợp có năng lực dự đoán tốt hơn; mô hình phức tạp có thể nhạy dữ liệu. | Tổ hợp nhiều mô hình yếu. |
| **Bagging** (bootstrap aggregating, gộp mẫu bootstrap) | Huấn luyện các mô hình trên mẫu bootstrap, kết hợp trung bình hoặc bỏ phiếu để chủ yếu giảm variance. | Random Forest tổng hợp nhiều cây. |
| **Boosting** (tăng cường) | Huấn luyện tuần tự, mô hình sau tập trung sửa lỗi trước đó, thường nhằm giảm bias. | AdaBoost tăng chú ý vào mẫu phân loại sai. |
| **AdaBoost** (tăng cường thích nghi) | Thuật toán boosting kết hợp chuỗi mô hình yếu thành mô hình mạnh bằng cách điều chỉnh trọng số mẫu theo lỗi. | Mẫu sai được chú ý hơn ở lượt sau. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu về hòa trong One-vs-One:** Mỗi bộ phân loại chỉ so sánh một cặp lớp, rồi phiếu từ nhiều cặp được cộng lại. Nếu số phiếu cao nhất bằng nhau, độ tin cậy hoặc xác suất có thể làm tiêu chí phân xử. Vì vậy phương án nói về cân nhắc độ tin cậy/xác suất đúng; chọn ngẫu nhiên bỏ qua tín hiệu mô hình, còn chọn tuần tự không phải quy tắc hòa chung.

**Câu về tìm kiếm ngưỡng của cây hồi quy:** Với đặc trưng liên tục, cây thử các ngưỡng ứng viên và tính MSE có trọng số của hai nhánh. Cách tìm toàn diện có thể chọn được ngưỡng tốt nhất trong các ngưỡng đã thử, nên phương án cho rằng nó không thể tìm ngưỡng tốt nhất là sai. Điểm yếu ở tập rất lớn là chi phí tính toán và khả năng mở rộng, không phải bất khả thi hay chỉ dùng được cho đặc trưng phân loại.

**Câu về kernel SVM:** Nếu dữ liệu không thể chia bằng đường thẳng trong không gian hiện tại, kernel cho phép SVM xử lý quan hệ tương ứng với một không gian đặc trưng khác, nơi có thể có biên tuyến tính. Kernel không nhằm giảm chiều, xóa ngoại lai hay luôn tăng tốc huấn luyện. Tùy kernel và dữ liệu, việc huấn luyện còn có thể tốn kém.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- Phân loại và hồi quy khác nhau ở mục tiêu: nhãn rời rạc so với giá trị liên tục. Một cây quyết định không mặc định chỉ làm phân loại; cây hồi quy là biến thể dự đoán số.
- Nút lá của cây phân loại thường đưa ra lớp; nút lá của cây hồi quy đưa ra giá trị như trung bình mục tiêu trong vùng. Tiêu chí entropy/Gini không thay thế MSE cho cây hồi quy.
- Entropy đo độ hỗn loạn tại nút; Information Gain đo entropy giảm sau phép chia. Nút thuần có entropy thấp, phép chia tốt thường tạo Information Gain cao.
- One-vs-All tạo một mô hình cho mỗi lớp; One-vs-One tạo một mô hình cho mỗi cặp. Với số lớp k, số mô hình One-vs-One là $k(k-1)/2$.
- SVM chọn biên dựa trên lề và vectơ hỗ trợ; KNN dựa trên khoảng cách tới các điểm huấn luyện. KNN nhạy với thang đo, do đó chuẩn hóa thường quan trọng.
- K nhỏ có thể nhạy nhiễu; K lớn có thể làm mất cấu trúc cục bộ. Không có một K tốt nhất cho mọi dữ liệu.
- Bias không đồng nghĩa với variance. Bias cao thường đi cùng khớp thiếu; variance cao thường đi cùng quá khớp.
- Bagging huấn luyện mô hình trên mẫu bootstrap và gom dự đoán, chủ yếu giảm variance. Boosting huấn luyện tuần tự, điều chỉnh chú ý tới lỗi, thường giảm bias.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Phát biểu nào đúng về cây quyết định?

A. Thường được dùng làm thuật toán phân cụm không giám sát.  
B. Có thể dùng cho phân loại nhiều lớp.  
C. Không phù hợp với bài toán phân loại.  
D. Chỉ dùng được cho phân loại nhị phân.  

**Đáp án:** B. **Giải thích:** Cây quyết định có thể gán một trong nhiều lớp ở nút lá. A nhầm với phân cụm; C phủ nhận một ứng dụng phổ biến; D giới hạn sai phạm vi của cây.

### Câu 2

Trong One-vs-One, nếu số phiếu giữa các lớp hòa nhau thì cách phân xử nào phù hợp?

A. Luôn chọn lớp được liệt kê trước.  
B. Chọn ngẫu nhiên để tránh thiên lệch.  
C. Bỏ qua mọi bộ phân loại đã bỏ phiếu.  
D. Xét độ tin cậy hoặc xác suất của các dự đoán.  

**Đáp án:** D. **Giải thích:** Khi hòa, có thể dùng confidence hoặc xác suất làm tiêu chí. A áp dụng thứ tự tùy tiện; B ngẫu nhiên hóa kết quả; C loại bỏ thông tin hữu ích. Bỏ phiếu đa số là cơ chế cơ bản, nhưng không giải quyết được tình huống hòa.

### Câu 3

Entropy trong cây quyết định là gì?

A. Thước đo mức độ hỗn loạn hoặc pha trộn lớp tại một nút.  
B. Số lượng nút lá hiện có trong cây.  
C. Độ sâu lớn nhất của cây.  
D. Số đặc trưng có trong dữ liệu.  

**Đáp án:** A. **Giải thích:** Entropy phản ánh độ không thuần của phân bố lớp; nút chỉ có một lớp có entropy bằng 0. B, C và D là các đặc điểm cấu trúc hoặc dữ liệu khác, không phải entropy.

### Câu 4

Vì sao tìm kiếm toàn diện ngưỡng chia có thể không phù hợp với tập dữ liệu rất lớn trong cây hồi quy?

A. Vì không thể tìm ngưỡng ứng viên cho đặc trưng liên tục.  
B. Vì luôn chọn ngưỡng có MSE cao nhất.  
C. Vì thử nhiều ngưỡng tiêu tốn tài nguyên và khó mở rộng.  
D. Vì chỉ hoạt động với đặc trưng phân loại.  

**Đáp án:** C. **Giải thích:** Tìm kiếm toàn diện tính chất lượng của nhiều ngưỡng, nên chi phí tăng khi dữ liệu lớn. A và D sai vì có thể thử ngưỡng trên đặc trưng liên tục; B đảo ngược mục tiêu chọn MSE thấp.

### Câu 5

Cách nào thường giúp KNN giảm thiên lệch về lớp phổ biến khi phân bố lớp mất cân bằng?

A. Luôn tăng K cho đến khi mọi lớp có cùng số mẫu.  
B. Dùng bỏ phiếu có trọng số theo khoảng cách.  
C. Bỏ qua khoảng cách và chọn lớp có tên ngắn nhất.  
D. Nhân mọi đặc trưng với cùng một hằng số lớn.  

**Đáp án:** B. **Giải thích:** Cho điểm gần trọng số lớn hơn có thể làm giảm ảnh hưởng của láng giềng xa thuộc lớp phổ biến. A không đảm bảo cân bằng; C không dựa trên dữ liệu; D không thay đổi tỷ lệ tương đối giữa các khoảng cách theo cách hữu ích.

### Câu 6

Vì sao SVM có thể dùng kernel khi dữ liệu không phân tách tuyến tính trong không gian đặc trưng ban đầu?

A. Kernel luôn loại bỏ mọi điểm ngoại lai.  
B. Kernel làm số chiều dữ liệu giảm về một.  
C. Kernel biến SVM thành thuật toán phân cụm.  
D. Kernel cho phép mô hình biểu diễn biên tuyến tính trong không gian đặc trưng biến đổi.  

**Đáp án:** D. **Giải thích:** Kernel trick cho phép tính quan hệ trong không gian biến đổi mà không cần dựng rõ tọa độ. A, B và C không phải mục tiêu hay bảo đảm của kernel.

### Câu 7

Mục tiêu chính của AdaBoost là gì?

A. Kết hợp chuỗi mô hình yếu thành mô hình mạnh, tập trung dần vào lỗi.  
B. Huấn luyện nhiều mô hình độc lập hoàn toàn song song.  
C. Giảm chiều dữ liệu trước khi chia lớp.  
D. Tăng độ sâu cây cho đến khi ghi nhớ toàn bộ tập huấn luyện.  

**Đáp án:** A. **Giải thích:** AdaBoost thuộc boosting: các mô hình được huấn luyện tuần tự và mẫu sai được chú ý hơn ở lượt tiếp theo. B mô tả gần với cách huấn luyện bagging; C là giảm chiều; D dễ làm tăng quá khớp.

### Câu 8

Một nút của cây phân loại chỉ chứa mẫu thuộc cùng một lớp. Entropy của nút đó là bao nhiêu?

A. 1.  
B. Phụ thuộc vào độ sâu cây.  
C. 0.  
D. Bằng số lượng đặc trưng.  

**Đáp án:** C. **Giải thích:** Nút thuần không có sự pha trộn lớp nên entropy bằng 0. Các đại lượng ở B và D không quyết định entropy; A thường tương ứng với phân bố hai lớp cân bằng theo quy ước nhị phân.

### Câu 9

Giả sử một nhóm kỹ sư chọn mô hình cho mục tiêu là giá nhà dự đoán bằng một con số. Mô hình nào phù hợp nhất trong các lựa chọn?

A. Cây phân loại trả về nhãn “đắt” hoặc “rẻ”.  
B. Cây hồi quy dự đoán giá trị liên tục.  
C. Bộ phân cụm tạo nhóm mà không dùng nhãn.  
D. Bộ lọc email phân loại spam.  

**Đáp án:** B. **Giải thích:** Giá là mục tiêu liên tục nên cây hồi quy phù hợp với loại đầu ra. A biến mục tiêu thành nhãn; C không phải cách dự đoán có giám sát mục tiêu số; D giải quyết nhiệm vụ khác.

### Câu 10

Giả sử một mô hình KNN dùng đặc trưng thu nhập có thang số lớn và đặc trưng tuổi có thang số nhỏ. Bước nào giúp hai đặc trưng đóng góp công bằng hơn vào khoảng cách?

A. Chuẩn hóa đặc trưng.  
B. Tăng số lớp mục tiêu.  
C. Cắt tỉa cây quyết định.  
D. Dùng entropy thay cho khoảng cách.  

**Đáp án:** A. **Giải thích:** Chuẩn hóa đưa thang đo đặc trưng về mức tương thích, giảm nguy cơ đặc trưng có trị số lớn lấn át. B và C không xử lý khoảng cách; D thuộc tiêu chí cây phân loại, không phải phép đo KNN.

### Câu 11

Đúng hay sai: Bagging thường huấn luyện các mô hình trên các mẫu bootstrap và kết hợp dự đoán để giảm variance.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bagging lấy mẫu có hoàn lại để tạo các tập huấn luyện khác nhau, rồi trung bình hoặc bỏ phiếu. Boosting mới đặc trưng bởi huấn luyện tuần tự để mô hình sau tập trung vào lỗi trước.

### Câu 12

Đúng hay sai: Khi K trong KNN quá nhỏ, mô hình có thể nhạy với nhiễu và quá khớp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ít láng giềng khiến dự đoán dễ bị tác động bởi điểm cục bộ hoặc nhiễu. K quá lớn lại có thể làm mất cấu trúc cục bộ và khớp thiếu.

### Câu 13

Nêu một khác biệt giữa One-vs-All và One-vs-One khi mở rộng bộ phân loại nhị phân sang nhiều lớp.

**Đáp án:** One-vs-All huấn luyện một mô hình cho mỗi lớp, đối chiếu lớp đó với phần còn lại. One-vs-One huấn luyện một mô hình cho mỗi cặp lớp rồi tổng hợp phiếu.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Phân loại dự đoán nhãn rời rạc; hồi quy dự đoán giá trị liên tục.
- Cây phân loại dùng nút, nhánh và lá; entropy, Gini và Information Gain giúp xem xét phép chia.
- Cây hồi quy chia vùng theo đặc trưng, thường chọn phép chia có MSE thấp; tìm toàn diện có thể tốn kém khi dữ liệu lớn.
- SVM tìm biên có lề, còn KNN dựa vào khoảng cách và cần chú ý thang đo, K và mất cân bằng lớp.
- Bias cao thường liên quan khớp thiếu; variance cao thường liên quan quá khớp.
- Bagging kết hợp mô hình song song trên bootstrap để giảm variance; boosting tuần tự sửa lỗi để thường giảm bias.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học sâu (mạng nơ-ron) hoặc làm một dự án học máy trên dữ liệu thật).

Tiếp theo là [Phân cụm và phân cụm phân cấp](../04-hoc-khong-giam-sat/01-phan-cum-va-phan-cum-phan-cap.md), nơi ta chuyển sang bài toán tìm cấu trúc trong dữ liệu chưa có nhãn.
