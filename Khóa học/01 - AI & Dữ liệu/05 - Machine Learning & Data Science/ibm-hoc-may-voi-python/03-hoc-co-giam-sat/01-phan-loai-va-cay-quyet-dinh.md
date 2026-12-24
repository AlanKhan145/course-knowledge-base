---
id: "ibm-ml--09"
title: "Phân loại và cây quyết định"
description: "Giải thích cách mô hình phân loại dự đoán nhãn và cách cây quyết định chia dữ liệu để tạo ra dự đoán dễ diễn giải."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-loai", "cay-quyet-dinh"]
objectives:
  - "Giải thích mục tiêu, nhãn và các kiểu bài toán phân loại."
  - "So sánh chiến lược One-vs-All và One-vs-One để mở rộng phân loại đa lớp."
  - "Mô tả cấu trúc, cách chia nút và các tiêu chí dừng của cây quyết định."
  - "Giải thích entropy, Information Gain, Gini Impurity và vai trò của cắt tỉa."
prerequisites:
  - "Ôn tập: Hồi quy tuyến tính và logistic"
assessment: true
---

# Phân loại và cây quyết định

> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách mô hình học có giám sát gán nhãn rời rạc cho dữ liệu mới, rồi đi sâu vào cây quyết định. Hiểu cách cây chọn câu hỏi để chia dữ liệu giúp ta đọc, giải thích và giới hạn độ phức tạp của mô hình.

## 1. Tổng quan

Trong học có giám sát, ta có các ví dụ đã biết đáp án và muốn dự đoán đáp án cho trường hợp mới. Nếu đáp án là một nhóm rời rạc như “vỡ nợ” hoặc “không vỡ nợ”, đó là bài toán phân loại. Cây quyết định giải bài toán này bằng chuỗi câu hỏi về đặc trưng, tương tự sơ đồ luồng. Bài nằm đầu Module 3, sau phần hồi quy và trước bài về cây hồi quy; trọng tâm ở đây là dự đoán lớp.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu, nhãn và các kiểu bài toán phân loại.
- [ ] So sánh chiến lược One-vs-All và One-vs-One để mở rộng phân loại đa lớp.
- [ ] Mô tả cấu trúc, cách chia nút và các tiêu chí dừng của cây quyết định.
- [ ] Giải thích entropy, Information Gain, Gini Impurity và vai trò của cắt tỉa.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Hồi quy tuyến tính và logistic](../02-hoi-quy/04-on-tap-hoi-quy-tuyen-tinh-va-logistic.md), đặc biệt là sự khác nhau giữa biến đầu vào và đầu ra cần dự đoán. Trong phân loại, đầu ra là nhãn thuộc một tập lớp hữu hạn. Mô hình học mối liên hệ từ dữ liệu đã gán nhãn, rồi áp dụng mối liên hệ đó cho dữ liệu mới.

## 4. Thử đoán trước

1. Nếu đầu ra chỉ có hai giá trị “đồng ý” và “không đồng ý”, đây là phân loại hay hồi quy?
2. Cây hỏi liên tiếp về tuổi và cholesterol thì mỗi câu hỏi tương ứng với thành phần nào của cây?
3. Một nút chứa cả hai lớp với tỷ lệ ngang nhau sẽ thuần hơn hay kém thuần hơn nút chỉ có một lớp?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại dự đoán nhãn rời rạc

**Classification** (phân loại) là một phương pháp **supervised learning** (học có giám sát): mô hình học từ dữ liệu đầu vào kèm đáp án, rồi dự đoán **label** (nhãn) cho dữ liệu mới. Nhãn là **categorical variable** (biến phân loại) với các giá trị rời rạc, chẳng hạn “có”/“không” hoặc “thuốc A”/“thuốc B”/“thuốc C”. Mô hình chỉ có thể chọn trong các lớp mà cách huấn luyện của nó hỗ trợ.

Trong **binary classification** (phân loại nhị phân), có hai lớp. Ví dụ, ngân hàng dùng tuổi, thu nhập và mức nợ để dự đoán khách hàng có vỡ nợ hay không. Trong **multi-class classification** (phân loại đa lớp), có từ ba lớp trở lên; ví dụ dùng thông tin bệnh nhân để dự đoán loại thuốc phù hợp nhất trong các loại thuốc có nhãn.

Ứng dụng gồm lọc email, nhận diện chữ viết tay, chuyển giọng nói thành văn bản, nhận dạng sinh trắc học và phân loại văn bản. Doanh nghiệp cũng có thể dự đoán khách hàng rời bỏ dịch vụ (**churn prediction**) hoặc phản hồi quảng cáo (**advertising response**). “Phân nhóm khách hàng” (**customer segmentation**) chỉ là phân loại nếu có các nhóm đích đã gán nhãn; nếu cần tự tìm nhóm chưa biết trước thì đó thường là bài toán phân cụm không giám sát.

### 5.2. Từ phân loại nhị phân đến đa lớp

Các thuật toán thường gặp gồm **Naive Bayes**, **Logistic Regression** (hồi quy logistic), **Decision Trees** (cây quyết định), **K-Nearest Neighbors** (KNN, K láng giềng gần nhất), **Support Vector Machines** (SVM, máy vectơ hỗ trợ) và mạng nơ-ron. Khả năng xử lý nhiều lớp phụ thuộc thuật toán và cách triển khai. Logistic Regression, KNN và cây quyết định có thể được dùng cho đa lớp; một số bộ phân loại nhị phân được mở rộng bằng cách kết hợp nhiều mô hình.

**One-vs-All** (một so với tất cả, còn gọi One-vs-Rest) huấn luyện một mô hình nhị phân cho mỗi lớp. Với $k$ lớp, cần $k$ mô hình; mỗi mô hình hỏi liệu mẫu có thuộc lớp của nó hay không. Khi dự đoán, thường chọn lớp có điểm số cao nhất. Nếu không lớp nào đạt ngưỡng phù hợp, hệ thống có thể từ chối gán nhãn hoặc đánh dấu mẫu cần xem xét; khả năng đó tùy cách thiết kế, không tự động có trong mọi triển khai.

**One-vs-One** (một so với một) huấn luyện một mô hình cho từng cặp lớp, mỗi mô hình chỉ xét hai lớp của cặp đó. Với $k$ lớp, số mô hình là $k(k-1)/2$. Các mô hình bỏ phiếu, lớp có nhiều phiếu thường được chọn; nếu hòa, cách xử lý có thể dùng điểm tin cậy hoặc quy tắc khác của thư viện. Khi số cặp trở nên bất tiện, One-vs-All là một phương án đơn giản hơn.

### 5.3. Cấu trúc cây quyết định

**Decision tree** (cây quyết định) có thể hình dung như một sơ đồ luồng. **Internal node** (nút trong) kiểm tra một điều kiện trên đặc trưng, **branch** (nhánh) biểu diễn kết quả kiểm tra, còn **leaf node** (nút lá) đưa ra lớp dự đoán. Đi từ nút gốc đến nút lá tương đương trả lời một chuỗi câu hỏi.

```mermaid
flowchart TD
 A["Nút gốc: cholesterol? "] --> B["Bình thường"]
 A --> C["Cao"]
 B --> D["Nút tiếp: tuổi? "]
 D --> E["Lớp thuốc B"]
 D --> F["Lớp thuốc A"]
 C --> G["Lớp thuốc A"]
```

### 5.4. Cây chọn cách chia như thế nào

Cây bắt đầu ở nút gốc với dữ liệu đã có nhãn. Thuật toán xét các đặc trưng và điểm chia khả dĩ, chọn cách làm các nhóm con thuần hơn theo một tiêu chí chia. Sau đó nó lặp lại quy trình tại từng nút con. Một nút thuần chứa các mẫu cùng lớp; cây có thể dừng khi đạt điều kiện dừng hoặc không còn cách chia hữu ích.

Hai tiêu chí phổ biến là **Gini Impurity** (độ không thuần Gini) và **Information Gain** (lợi ích thông tin). **Entropy** (độ hỗn loạn) đo mức độ không chắc chắn về lớp trong một nút. Với tỷ lệ lớp $p_i$, entropy được tính bằng $H=-\sum_i p_i\log_2(p_i)$, quy ước thành phần có $p_i=0$ đóng góp bằng 0. Nút chỉ có một lớp có entropy bằng 0. Với hai lớp cân bằng, entropy bằng 1; nếu có nhiều lớp, giá trị cực đại là $\log_2(k)$ khi $k$ lớp cân bằng.

Information Gain là mức entropy giảm sau khi chia: entropy của nút cha trừ entropy trung bình có trọng số của các nút con. Cây tìm phép chia có Information Gain cao. Gini Impurity cũng đo độ không thuần, thường viết $1-\sum_i p_i^2$; giá trị càng thấp thì nút càng thuần. Không cần tính tay trong công việc thường ngày, nhưng hiểu trực giác giúp kiểm tra vì sao một phép chia được ưu tiên.

### 5.5. Điều kiện dừng và cắt tỉa

Cây có thể dừng khi đạt độ sâu tối đa, số mẫu ở nút quá ít, số lá chạm giới hạn, mọi mẫu ở nút thuộc cùng lớp, hoặc không còn đặc trưng/điểm chia hữu ích. Cây sâu có thể ghi nhớ những chi tiết riêng của tập huấn luyện thay vì quy luật khái quát. **Pruning** (cắt tỉa) giới hạn việc phát triển hoặc loại bỏ nhánh ít hữu ích sau khi cây đã được tạo.

| Khía cạnh | Cây phát triển quá sâu | Cây được giới hạn hoặc cắt tỉa |
|---|---|---|
| Độ phức tạp | Nhiều nút và quy tắc | Ít nút hơn, quy tắc gọn hơn |
| Nguy cơ | Dễ khớp cả nhiễu trong dữ liệu huấn luyện | Có thể khái quát tốt hơn |
| Diễn giải | Khó theo dõi nhiều nhánh | Dễ giải thích hơn |
| Đánh đổi | Có thể dự đoán kém trên dữ liệu mới | Giới hạn quá mạnh cũng có thể bỏ mất quy luật |

## 6. Giải thích chi tiết

Một phép chia tốt tạo ra các nhánh mà nhãn bên trong ít lẫn lộn hơn trước. Hãy tưởng tượng nút cha có cả bệnh nhân được gán thuốc A và B. Nếu hỏi “cholesterol cao hay bình thường?” mà hai nhánh vẫn trộn cả hai loại thuốc gần như nhau, phép chia chưa giúp nhiều. Nếu hỏi “giới tính?” và mỗi nhánh trở nên rõ hơn, độ hỗn loạn giảm và Information Gain có thể cao hơn. Tuy vậy, kết quả phụ thuộc dữ liệu thật; không có đặc trưng nào luôn là tốt nhất.

Theo tài liệu khóa học, trong ví dụ thuốc, chia theo cholesterol ban đầu chưa rõ ràng; chia theo giới tính tạo nhánh nữ đa số dùng thuốc B, còn nhánh nam cần chia tiếp theo cholesterol để tạo nút thuần. Đây là minh họa cho việc cây có thể dùng câu hỏi kế tiếp để làm rõ một nhánh chưa phân biệt tốt.

> [!TIP] Đọc đường đi
> Muốn giải thích dự đoán của một mẫu, lần theo điều kiện từ gốc đến lá. Mỗi điều kiện là một lý do cục bộ cho quyết định của cây, nhưng không chứng minh quan hệ nhân quả.

> [!WARNING] Cây quá sâu
> Cây lớn thường dễ kể lại dữ liệu huấn luyện, kể cả nhiễu. Giới hạn độ sâu, số mẫu tối thiểu tại nút hoặc số lá, và cắt tỉa là các cách kiểm soát độ phức tạp. Cắt tỉa không bảo đảm độ chính xác tăng trong mọi trường hợp; cần đánh giá trên dữ liệu chưa dùng để huấn luyện.

> [!NOTE] Dùng đặc trưng
> Một đặc trưng không nhất thiết chỉ xuất hiện một lần trong toàn cây. Cây có thể kiểm tra lại cùng đặc trưng ở các nhánh khác hoặc dùng nhiều ngưỡng khác nhau cho đặc trưng số.

Cây quyết định có ưu điểm là trực quan hóa được, dễ giải thích đường đi và có thể cho thấy đặc trưng nào được dùng để chia. Tuy nhiên, đặc trưng được dùng gần gốc không mặc nhiên là nguyên nhân quan trọng nhất ngoài ngữ cảnh; cấu trúc cây có thể thay đổi theo dữ liệu, tham số, và cách xử lý các phép chia tương đương. Cây phân loại có hiệu quả với dữ liệu phân loại theo nghĩa nhãn rời rạc; cây cũng có thể làm việc với đặc trưng số tùy triển khai. Bài tiếp theo sẽ xét cây dự đoán giá trị liên tục.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Cây không bắt buộc chỉ dùng mỗi đặc trưng một lần; một đặc trưng có thể được kiểm tra lại ở các nhánh. Entropy bằng 1 là mức tối đa khi chỉ có hai lớp cân bằng, còn với $k$ lớp mức tối đa là $\log_2(k)$. Cắt tỉa có thể giảm overfitting và làm cây dễ hiểu hơn, nhưng không bảo đảm luôn tăng độ chính xác. Phân nhóm khách hàng chỉ là phân loại khi nhóm đích đã có nhãn.

## 7. Ví dụ minh họa

Giả sử một phòng khám muốn dự đoán thuốc A hay B cho bệnh nhân mới. Bộ dữ liệu huấn luyện có tuổi, giới tính, huyết áp và cholesterol cùng nhãn thuốc phù hợp. Ta không cần tự đặt ra quy tắc y khoa; mục tiêu là hiểu cách một cây học quy tắc từ nhãn đã có.

1. **Tạo nút gốc:** đặt toàn bộ bệnh nhân huấn luyện vào nút đầu tiên.
2. **Xét phép chia:** thuật toán so sánh các câu hỏi có thể đặt, chẳng hạn về tuổi, giới tính hoặc cholesterol. Nó ưu tiên phép chia làm các nhóm con thuần hơn theo Gini hoặc Information Gain.
3. **Chia nhánh:** nếu phép chia theo giới tính làm nhánh nữ chủ yếu mang nhãn B nhưng nhánh nam còn lẫn A và B, nhánh nam chưa phải lá cuối.
4. **Chia tiếp nhánh còn lẫn:** cây có thể kiểm tra cholesterol trong nhánh nam. Nếu một nhánh con lúc này chỉ có một loại nhãn, cây gán loại thuốc đó tại nút lá.
5. **Dự đoán:** với bệnh nhân mới, lần theo câu trả lời cho từng điều kiện đến lá. Lá cung cấp lớp dự đoán, không phải lời khuyên điều trị thực tế.

Nếu cây tiếp tục tạo nhiều nhánh rất nhỏ để khớp từng bệnh nhân huấn luyện, ta đặt điều kiện dừng hoặc cắt tỉa. Như vậy, mô hình dễ đọc hơn và có cơ hội khái quát tốt hơn cho bệnh nhân mới.

## 8. Thực hành

Một nhóm dữ liệu có ba lớp nhãn: A, B và C. Hãy trả lời: (1) One-vs-All cần bao nhiêu mô hình? (2) One-vs-One cần bao nhiêu mô hình? (3) Nêu một lý do để dừng hoặc cắt tỉa cây. (4) Nếu một nút chỉ chứa lớp A, entropy của nút đó là bao nhiêu?

- [ ] Tự viết phép tính số mô hình của từng chiến lược.
- [ ] Giải thích bằng lời vì sao nút chỉ có một lớp là thuần.
- [ ] Nêu một giới hạn độ phức tạp của cây.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

One-vs-All cần 3 mô hình, mỗi lớp một mô hình. One-vs-One cần $3(3-1)/2=3$ mô hình, mỗi cặp lớp một mô hình. Có thể giới hạn độ sâu tối đa hoặc cắt bỏ nhánh ít hữu ích để giảm độ phức tạp và nguy cơ overfitting. Nút chỉ có lớp A có entropy bằng 0 vì không còn bất định về nhãn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phân loại với hồi quy** — phân loại dự đoán lớp rời rạc; hồi quy dự đoán giá trị số liên tục.
- **Nhầm nút với nhánh** — nút chứa câu hỏi hoặc kết quả lớp; nhánh là đường đi biểu diễn kết quả của câu hỏi.
- **Nhầm entropy thấp với Information Gain thấp** — entropy thấp nói nút hiện tại thuần; Information Gain cao nói phép chia làm giảm entropy nhiều.
- **Nhầm cắt tỉa với bảo đảm chính xác hơn** — cắt tỉa kiểm soát độ phức tạp; hiệu quả cần được kiểm tra trên dữ liệu phù hợp.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích phân loại cho một người bạn bằng ví dụ có nhãn rời rạc.
2. Mô tả nút gốc, nút trong, nhánh và nút lá trong cây quyết định.
3. Vì sao một phép chia làm các nhóm con thuần hơn thường được xem là hữu ích?
4. Nêu một cách kiểm soát cây quá phức tạp và đánh đổi có thể xảy ra.

## 11. Câu hỏi ôn tập

### Câu 1

Đầu ra nào dưới đây phù hợp với bài toán phân loại?

A. Nhiệt độ dự báo là một số liên tục  
B. Nhãn email là “thư rác” hoặc “không phải thư rác”  
C. Thời gian giao hàng tính bằng phút  
D. Khoảng cách từ nhà đến trường tính bằng kilômét  

**Đáp án:** B. **Giải thích:** B là nhãn rời rạc gồm hai lớp. Các phương án còn lại là giá trị số liên tục, phù hợp với hồi quy.

### Câu 2

Với 4 lớp, One-vs-One cần bao nhiêu bộ phân loại nhị phân?

A. 4  
B. 6  
C. 8  
D. 12  

**Đáp án:** B. **Giải thích:** Số cặp là $k(k-1)/2=4(3)/2=6$. One-vs-All cần 4 mô hình; 8 và 12 không phải số cặp lớp.

### Câu 3

Thành phần nào của cây quyết định kiểm tra điều kiện trên một đặc trưng?

A. Nút trong  
B. Nhánh  
C. Nút lá  
D. Nhãn  

**Đáp án:** A. **Giải thích:** Nút trong chứa phép kiểm tra. Nhánh biểu diễn kết quả kiểm tra, nút lá dự đoán lớp, còn nhãn là đáp án cần dự đoán.

### Câu 4

Điều nào mô tả đúng Information Gain?

A. Số mẫu ở nút con lớn nhất  
B. Số lớp có trong toàn bộ tập dữ liệu  
C. Mức giảm entropy sau một phép chia  
D. Độ sâu tối đa của cây  

**Đáp án:** C. **Giải thích:** Information Gain đo entropy trước chia trừ entropy sau chia có tính trọng số. Các phương án khác không phải định nghĩa của chỉ số này.

### Câu 5

Một kỹ sư muốn mỗi nút lá của cây chứa nhiều mẫu hơn để hạn chế các nhánh quá nhỏ. Những cách nào phù hợp? (chọn nhiều)

A. Giới hạn số lá tối đa  
B. Giới hạn độ sâu tối đa  
C. Đặt số mẫu tối thiểu tại nút hoặc lá  
D. Cho cây tiếp tục chia đến khi nhớ hết mẫu huấn luyện  

**Đáp án:** A, B, C. **Giải thích:** Giới hạn số lá, độ sâu và số mẫu là các cách kiểm soát độ phức tạp. D khuyến khích cây khớp quá mức với dữ liệu huấn luyện.

### Câu 6

Đúng hay sai: Nếu nút có hai lớp với tỷ lệ bằng nhau, entropy của nút đó bằng 0.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nút chỉ thuần và entropy bằng 0 khi có một lớp. Với hai lớp cân bằng, entropy đạt mức tối đa là 1.

### Câu 7

Giả sử một hệ thống phân loại khách hàng thành các nhóm đã được gán nhãn từ trước. Vì sao đây có thể là bài toán phân loại, và khi nào cùng mục tiêu sẽ gần với phân cụm?

**Đáp án:** Khi nhóm đích đã được gán nhãn trong dữ liệu huấn luyện, mô hình học có giám sát có thể dự đoán nhóm cho khách hàng mới, nên đây là phân loại. Nếu hệ thống phải tự tìm cấu trúc nhóm mà chưa có nhãn đích, đó thường là phân cụm không giám sát.

## 12. Tóm tắt kiến thức

- Phân loại là học có giám sát để dự đoán nhãn rời rạc; bài toán có thể nhị phân hoặc đa lớp.
- One-vs-All dùng một mô hình cho mỗi lớp; One-vs-One dùng một mô hình cho mỗi cặp lớp.
- Cây quyết định gồm nút kiểm tra, nhánh và nút lá dự đoán lớp.
- Entropy và Gini đo độ không thuần; Information Gain đo mức giảm entropy sau phép chia.
- Giới hạn phát triển và cắt tỉa giúp giảm độ phức tạp, nhưng kết quả cần được đánh giá.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM).
- Classification
- Decision Trees
- Entropy and Information Gain
- Gini Impurity

## 14. Bài học tiếp theo

Tiếp tục với [Cây hồi quy](./02-cay-hoi-quy.md) để thấy cây quyết định có thể dự đoán giá trị liên tục như thế nào.
