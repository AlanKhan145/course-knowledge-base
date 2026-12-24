---
id: "ds-ml--15"
title: "Ôn tập: Các thuật toán tiêu biểu"
description: "Hệ thống hóa thuật toán hồi quy, phân loại, học không giám sát, xử lý văn bản và dự báo chuỗi thời gian để chọn cách tiếp cận phù hợp."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "xu-ly-van-ban", "chuoi-thoi-gian"]
objectives:
  - "Phân biệt hồi quy, phân loại và học không giám sát qua mục tiêu đầu ra."
  - "Giải thích vai trò của các thuật toán tiêu biểu và cách biểu diễn văn bản."
  - "So sánh dự báo chuỗi thời gian nhiều bước theo cách đệ quy và trực tiếp."
  - "Vận dụng kiến thức để chọn thuật toán phù hợp với tình huống đơn giản."
prerequisites:
  - "Dự báo chuỗi thời gian"
assessment: true
---

# Ôn tập: Các thuật toán tiêu biểu
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các nhóm thuật toán với loại đầu ra và cách biểu diễn dữ liệu mà chúng cần. Nắm được bản đồ đó giúp bạn chọn điểm bắt đầu hợp lý trước khi đi sâu vào đánh giá và điều chỉnh mô hình.

## 1. Tổng quan
Module này đi từ các mô hình hồi quy và phân loại đến học không giám sát, xử lý văn bản và dự báo chuỗi thời gian. Mỗi nhóm xử lý một dạng câu hỏi khác nhau: cần dự đoán một con số, gán nhãn, tìm cấu trúc chưa có nhãn, biến câu chữ thành đặc trưng số, hay dự đoán các thời điểm tương lai.

Không có thuật toán nào tốt nhất cho mọi bài toán. Trước hết hãy xác định dữ liệu có nhãn hay không, đầu ra cần là số liên tục hay nhóm, và dữ liệu có thứ tự thời gian hay cấu trúc ngôn ngữ đặc biệt không. Sau đó mới chọn mô hình, chuẩn bị đầu vào và đánh giá theo cách phù hợp. Bài ôn tập này gom các khái niệm trọng tâm thành một bản đồ, bảng thuật ngữ và câu hỏi tự kiểm tra.

## 2. Mục tiêu học tập
- [ ] Phân biệt bài toán hồi quy, phân loại và học không giám sát.
- [ ] Nêu được đặc điểm chính của các thuật toán tiêu biểu trong module.
- [ ] Mô tả các bước biến văn bản thành vector đặc trưng.
- [ ] So sánh dự báo chuỗi thời gian nhiều bước đệ quy và trực tiếp.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Thuật toán hồi quy và phân loại](./01-thuat-toan-hoi-quy-va-phan-loai.md), [Học không giám sát và xử lý văn bản](./02-hoc-khong-giam-sat-va-xu-ly-van-ban.md), và bài trước [Dự báo chuỗi thời gian](./03-du-bao-chuoi-thoi-gian.md). Không cần nhớ công thức phức tạp; hãy tập trung vào đầu vào, đầu ra và giả định của từng cách làm.

## 4. Bản đồ kiến thức của module
```mermaid
flowchart LR
A["Dữ liệu và mục tiêu"] --> B["Hồi quy: dự đoán số"]
A --> C["Phân loại: dự đoán nhãn"]
A --> D["Không giám sát: tìm cấu trúc"]
A --> E["Văn bản: tiền xử lý và vector"]
A --> F["Chuỗi thời gian: dự báo tương lai"]
E --> G["Bag of words, TF-IDF"]
F --> H["Đệ quy hoặc trực tiếp"]
```
Hồi quy và phân loại thường thuộc học có giám sát vì mô hình học từ ví dụ có đầu ra mục tiêu. Học không giám sát tìm cấu trúc khi không có nhãn đích đã biết. Với văn bản, cần chuẩn hóa và biểu diễn từ ngữ dưới dạng đặc trưng số trước khi đưa vào nhiều mô hình. Chuỗi thời gian có thứ tự thời điểm, vì vậy cách chia dữ liệu và tạo dự báo cần tôn trọng thứ tự đó. Các thuật toán trong bản đồ là những lựa chọn tiêu biểu; mục tiêu và dữ liệu quyết định cách dùng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Regression** (hồi quy) | Học có giám sát để dự đoán một giá trị số liên tục. | Ước lượng mức tiêu thụ điện. |
| **Classification** (phân loại) | Học có giám sát để gán một mẫu vào lớp hoặc nhãn. | Phân loại thư thành rác hoặc không rác. |
| **Linear Regression** (hồi quy tuyến tính) | Mô hình hóa quan hệ đầu vào và đầu ra bằng tổ hợp tuyến tính; là thuật toán cơ bản, đơn giản, phù hợp khi quan hệ gần tuyến tính. | Dùng diện tích và số phòng để ước lượng giá nhà. |
| **Simple linear regression** (hồi quy tuyến tính đơn) | Hồi quy tuyến tính dùng một đặc trưng đầu vào. | Dùng riêng diện tích để dự đoán giá. |
| **Multiple linear regression** (hồi quy tuyến tính bội) | Hồi quy tuyến tính dùng từ hai đặc trưng đầu vào trở lên. | Dùng diện tích, số phòng và vị trí. |
| **Polynomial Regression** (hồi quy đa thức) | Mở rộng đặc trưng bằng các lũy thừa để mô tả quan hệ cong, nhưng vẫn học một đầu ra số. | Quan hệ giữa tuổi thiết bị và chi phí có độ cong. |
| **Logistic Regression** (hồi quy logistic) | Mô hình phân loại thường ước lượng xác suất lớp; tên có “hồi quy” nhưng thường dùng cho phân loại. | Ước lượng xác suất khách rời dịch vụ. |
| **Support Vector Machine, SVM** (máy vector hỗ trợ) | Tìm ranh giới phân tách các lớp với biên lớn; có thể dùng cho phân loại và, với biến thể thích hợp, hồi quy. | Phân tách hai nhóm mẫu dựa trên đặc trưng. |
| **K-nearest neighbours, KNN** (k láng giềng gần nhất) | Dự đoán dựa trên nhãn hoặc giá trị của các điểm gần mẫu mới theo thước đo khoảng cách. | Xem các hồ sơ gần nhau để gán lớp. |
| **Naive Bayes** (Bayes ngây thơ) | Bộ phân loại xác suất dựa trên định lý Bayes và giả định đơn giản hóa về tính độc lập có điều kiện giữa đặc trưng. | Phân loại văn bản từ sự xuất hiện của từ. |
| **Decision Tree** (cây quyết định) | Mô hình chia dữ liệu qua các điều kiện dạng nhánh để đưa ra dự đoán. | Hỏi lần lượt về đặc trưng để gán nhãn. |
| **Random Forest** (rừng ngẫu nhiên) | Tổ hợp nhiều cây quyết định được huấn luyện có tính ngẫu nhiên, rồi kết hợp dự đoán. | Nhiều cây bỏ phiếu cho lớp cuối. |
| **Unsupervised Learning** (học không giám sát) | Tìm mẫu hoặc cấu trúc trong dữ liệu mà không dùng nhãn mục tiêu có sẵn. | Nhóm các hồ sơ tương tự để khám phá phân khúc. |
| **Natural Language Processing, NLP** (xử lý ngôn ngữ tự nhiên) | Các kỹ thuật xử lý và phân tích ngôn ngữ con người ở dạng văn bản hoặc lời nói. | Phân tích nội dung nhận xét. |
| **Bag of words** (túi từ) | Biểu diễn văn bản bằng số lần hoặc sự có mặt của từ trong một từ vựng; thường bỏ qua thứ tự từ. | Vector chỉ ra câu có các từ trong từ vựng nào. |
| **Vocabulary** (từ vựng) | Tập từ được chọn làm các chiều đặc trưng sau tiền xử lý. | Các từ “good”, “job”, “not”. |
| **CountVectorizer** (bộ đếm vector) | Công cụ tạo từ vựng và biến văn bản thành vector đếm từ. | Từ xuất hiện trong tài liệu thì chiều tương ứng có số đếm. |
| **Tokenization** (tách token) | Chia văn bản thành đơn vị như từ hoặc câu. | Tách “Go and go” thành các từ. |
| **Stopwords** (từ dừng) | Các từ chức năng thường được loại bỏ tùy mục tiêu và ngôn ngữ. | “the”, “a”, “is” trong ví dụ tiếng Anh. |
| **Stemming** (rút gọn gốc từ) | Cắt hoặc biến đổi từ theo quy tắc để đưa về dạng gốc gần đúng, có thể không phải từ chuẩn. | “machine” có thể thành “machin”. |
| **Lemmatization** (đưa về từ nguyên mẫu) | Đưa từ về dạng từ điển dựa trên ngữ cảnh/ngữ pháp; thường chính xác hơn stemming nhưng cần xử lý ngôn ngữ. | Các dạng biến đổi của “send” về “send”. |
| **N-grams** (cụm n từ) | Các chuỗi gồm n token liên tiếp, giúp giữ lại một phần thông tin thứ tự. | Bigram là cụm hai từ cạnh nhau. |
| **Term Frequency, TF** (tần suất từ) | Mức độ một từ xuất hiện trong một tài liệu, thường được chuẩn hóa theo tài liệu. | Từ lặp nhiều trong một văn bản có TF cao hơn. |
| **Inverse Document Frequency, IDF** (tần suất tài liệu nghịch đảo) | Đánh trọng số từ phổ biến ít hơn và từ hiếm hơn trong toàn bộ tập tài liệu cao hơn. | Từ có mặt ở gần mọi tài liệu ít phân biệt hơn từ đặc thù. |
| **Time series data** (dữ liệu chuỗi thời gian) | Quan sát được ghi theo thứ tự thời điểm, thường nhằm phân tích hoặc dự báo diễn biến theo thời gian. | Lượng bán theo từng ngày. |
| **Recursive multi-step forecasting** (dự báo nhiều bước đệ quy) | Dự đoán bước kế tiếp rồi dùng dự đoán đó làm đầu vào cho bước sau. | Dự báo ngày kế tiếp, rồi tiếp tục từ kết quả vừa dự báo. |
| **Direct multi-step forecasting** (dự báo nhiều bước trực tiếp) | Tạo dự báo cho nhiều chân trời bằng mô hình hoặc đầu ra được huấn luyện trực tiếp cho từng bước. | Ước lượng riêng các ngày phía trước từ dữ liệu hiện có. |

Quy trình văn bản có thể bắt đầu bằng loại dấu câu, chuyển chữ thường, token hóa rồi loại stopwords. Tùy bài toán, ta thêm stemming hoặc lemmatization. Sau đó tạo vocabulary và gán điểm cho mỗi từ trong mỗi tài liệu, chẳng hạn bằng đếm từ hoặc TF-IDF. Với TF-IDF, TF phản ánh tần suất trong một tài liệu; IDF phản ánh độ phổ biến trên toàn bộ tập tài liệu. Trong ví dụ văn bản tiếng Anh, hai câu “This is a good job. I will not ignore it” và “This is not a good job. I will ignore it” khác nhau bởi “not”; nếu loại từ này hoặc bỏ thứ tự, biểu diễn có thể làm mất một tín hiệu quan trọng. N-grams giúp giữ các cụm từ cạnh nhau.

## 6. Ví dụ minh họa

**Câu khó 1: chọn hồi quy hay phân loại.** Hãy nhìn vào dạng đầu ra trước. Nếu cần dự đoán một số liên tục như nhu cầu hoặc mức tiêu thụ, hồi quy phù hợp; nếu cần nhãn như “có/không”, phân loại phù hợp. Không chọn chỉ vì tên thuật toán nghe quen: Logistic Regression thường dùng phân loại, còn Linear Regression dự đoán số.

**Câu khó 2: hiểu tác động tiền xử lý.** Giả sử cần phân tích cảm xúc của câu “This is not a good job”. Nếu xóa “not” như một stopword, tín hiệu phủ định có thể biến mất. CountVectorizer có thể tạo vector đếm từ, nhưng bản thân nó không hiểu ý nghĩa câu; lựa chọn từ vựng và tiền xử lý ảnh hưởng đến thông tin còn lại. Phương án nói rằng mọi stopword luôn phải xóa là sai vì quyết định phụ thuộc ngôn ngữ và mục tiêu.

**Câu khó 3: phân biệt dự báo đệ quy và trực tiếp.** Với cách đệ quy, dự đoán bước đầu được đưa tiếp vào mô hình để dự đoán bước sau; sai số bước đầu có thể lan truyền. Cách trực tiếp nhắm đến các chân trời dự báo từ dữ liệu quan sát, nên không bắt buộc lấy dự đoán trước làm đầu vào cho bước kế. Không có cách nào luôn tốt hơn: lựa chọn phụ thuộc dữ liệu, mục tiêu và cách huấn luyện.

## 7. Những lỗi thường gặp

- **Hồi quy và phân loại:** hồi quy dự đoán số liên tục; phân loại dự đoán lớp. “Logistic Regression” có chữ hồi quy trong tên nhưng thường là mô hình phân loại.
- **Hồi quy tuyến tính đơn và bội:** khác nhau ở số đặc trưng đầu vào, không phải số lượng mẫu. Đơn dùng một đặc trưng; bội dùng ít nhất hai.
- **Hồi quy tuyến tính và đa thức:** hồi quy đa thức tạo đặc trưng lũy thừa để mô tả độ cong; tên “đa thức” không biến đầu ra thành nhãn lớp.
- **SVM và KNN:** SVM học ranh giới phân tách; KNN dựa vào lân cận của mẫu mới. KNN thường nhạy với cách đo khoảng cách và thang đo đặc trưng.
- **Cây quyết định và rừng ngẫu nhiên:** một cây là một mô hình dạng nhánh; rừng kết hợp nhiều cây. Rừng không chỉ là một cây lớn hơn.
- **Stemming và lemmatization:** stemming có thể cho chuỗi không phải từ; lemmatization hướng đến dạng từ điển.
- **TF và IDF:** TF nhìn trong một tài liệu; IDF nhìn độ phổ biến qua nhiều tài liệu. Hai thành phần bổ sung nhau.
- **Đệ quy và trực tiếp:** đệ quy dùng dự đoán trước cho bước kế; trực tiếp không nhất thiết có chuỗi phụ thuộc đó.

## 8. Câu hỏi ôn tập

### Câu 1

Một nhóm muốn ước lượng lượng điện tiêu thụ liên tục từ đặc trưng của hộ gia đình. Loại bài toán phù hợp nhất là gì?

A. Phân loại  
B. Hồi quy  
C. Học không giám sát  
D. Tokenization  

**Đáp án:** B. **Giải thích:** Đầu ra cần là giá trị số liên tục nên là hồi quy; phân loại gán lớp, học không giám sát không dùng nhãn đích, còn tokenization chia văn bản.

### Câu 2

Mô hình hồi quy tuyến tính chỉ dùng một đặc trưng đầu vào được gọi là gì?

A. Hồi quy tuyến tính bội  
B. Hồi quy logistic  
C. Hồi quy tuyến tính đơn  
D. Hồi quy đa thức  

**Đáp án:** C. **Giải thích:** Hồi quy tuyến tính đơn dùng một đặc trưng; bội dùng từ hai đặc trưng trở lên. Logistic thường dành cho phân loại, còn đa thức tạo đặc trưng lũy thừa.

### Câu 3

Giả sử một dịch vụ cần gán nhãn “có khả năng rời dịch vụ” hoặc “tiếp tục sử dụng”. Nhận định nào phù hợp nhất?

A. Logistic Regression có thể dùng cho bài toán phân loại này.  
B. Linear Regression luôn là lựa chọn phân loại nhãn nhị phân.  
C. TF-IDF là thuật toán phân loại bắt buộc cho mọi nhãn.  
D. Recursive forecasting phù hợp vì có hai nhãn.  

**Đáp án:** A. **Giải thích:** Logistic Regression thường ước lượng xác suất lớp để phục vụ phân loại. Linear Regression chủ yếu dự đoán số; TF-IDF biểu diễn văn bản; dự báo đệ quy dành cho chuỗi thời gian nhiều bước.

### Câu 4

Đặc điểm nào mô tả SVM phù hợp nhất?

A. Đếm số lần mỗi từ xuất hiện trong một tài liệu.  
B. Luôn chia văn bản thành token trước khi dự đoán.  
C. Kết hợp dự đoán của nhiều cây quyết định.  
D. Tìm ranh giới phân tách các lớp với biên lớn.  

**Đáp án:** D. **Giải thích:** Ý tưởng tiêu biểu của SVM là tìm ranh giới có biên lớn. Đếm từ thuộc biểu diễn văn bản, còn kết hợp nhiều cây là đặc trưng của Random Forest.

### Câu 5

KNN thường dựa vào điều gì khi dự đoán cho mẫu mới?

A. Các mẫu gần nó theo thước đo khoảng cách.  
B. Một từ vựng được tạo riêng cho từng nhãn.  
C. Giá trị của các thời điểm tương lai đã biết.  
D. Một cây duy nhất với số nhánh cố định.  

**Đáp án:** A. **Giải thích:** KNN tham chiếu các láng giềng gần nhất. Nó không dựa vào thời điểm tương lai; từ vựng là bước biểu diễn văn bản; mô tả cây không phải cơ chế KNN.

### Câu 6

Chọn tất cả các phát biểu đúng về cây quyết định và rừng ngẫu nhiên (chọn nhiều).

A. Cây quyết định chia dữ liệu qua các điều kiện dạng nhánh.  
B. Rừng ngẫu nhiên chỉ là một cây quyết định có tên khác.  
C. Rừng ngẫu nhiên kết hợp dự đoán từ nhiều cây.  
D. Cả hai chỉ dùng được khi đầu vào là văn bản.  

**Đáp án:** A, C. **Giải thích:** Cây quyết định dùng các nhánh điều kiện; rừng kết hợp nhiều cây. Rừng không phải một cây đổi tên, và các mô hình này không bị giới hạn ở văn bản.

### Câu 7

Đúng hay sai: Học không giám sát tìm cấu trúc trong dữ liệu mà không cần nhãn mục tiêu có sẵn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là đặc trưng của học không giám sát. Có nhãn mục tiêu là thiết lập thường gặp của học có giám sát.

### Câu 8

Trong một quy trình xử lý văn bản, bước nào chia văn bản thành từ hoặc câu?

A. Lemmatization  
B. Tokenization  
C. IDF  
D. Random Forest  

**Đáp án:** B. **Giải thích:** Tokenization chia văn bản thành token. Lemmatization chuẩn hóa dạng từ; IDF tính trọng số theo tập tài liệu; Random Forest là mô hình cây tổ hợp.

### Câu 9

Giả sử hai câu đánh giá chỉ khác nhau ở từ phủ định “not”. Vì sao cần cân nhắc trước khi loại từ này?

A. Vì từ phủ định có thể làm thay đổi ý nghĩa câu.  
B. Vì mọi vector đếm từ đều tự lưu thứ tự câu.  
C. Vì IDF tự khôi phục mọi từ đã bị loại bỏ.  
D. Vì stemming luôn giữ nguyên mọi từ dừng.  

**Đáp án:** A. **Giải thích:** “Not” có thể đảo nghĩa, nên xóa nó làm mất tín hiệu. Bag of words thường không giữ thứ tự, IDF không phục hồi dữ liệu đã loại, và stemming không đảm bảo giữ stopwords.

### Câu 10

Công cụ nào có thể tạo vocabulary và biến văn bản thành vector đếm từ?

A. Logistic Regression  
B. SVM  
C. CountVectorizer  
D. Recursive forecasting  

**Đáp án:** C. **Giải thích:** CountVectorizer tạo từ vựng và vector đếm. Các lựa chọn khác là mô hình phân loại hoặc cách dự báo, không phải công cụ đếm từ.

### Câu 11

Điểm khác nhau chính giữa stemming và lemmatization là gì?

A. Stemming dùng nhiều cây, lemmatization chỉ dùng một cây.  
B. Stemming chỉ áp dụng cho số, lemmatization chỉ áp dụng cho nhãn.  
C. Stemming tạo IDF, lemmatization tạo TF.  
D. Stemming có thể cắt về dạng gần đúng, lemmatization hướng đến dạng từ điển.  

**Đáp án:** D. **Giải thích:** Stemming thường biến đổi theo quy tắc và có thể tạo chuỗi không chuẩn; lemmatization tìm dạng nguyên mẫu từ điển.

### Câu 12

TF và IDF lần lượt phản ánh điều gì?

A. Độ phổ biến toàn bộ tập; số lớp dự đoán.  
B. Tần suất từ trong tài liệu; mức phổ biến/hiếm của từ trên tập tài liệu.  
C. Số token trong câu; khoảng cách giữa hai mẫu.  
D. Số cây trong rừng; số bước dự báo.  

**Đáp án:** B. **Giải thích:** TF nhìn tần suất trong một tài liệu, còn IDF điều chỉnh theo độ phổ biến trên toàn tập tài liệu. Những diễn giải còn lại thuộc đại lượng khác hoặc không đúng.

### Câu 13

Đúng hay sai: Bag of words thường biểu diễn văn bản bằng đặc trưng từ nhưng bỏ qua thứ tự từ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bag of words tập trung vào sự có mặt hoặc số lần xuất hiện của từ, nên thứ tự thường không được giữ. N-grams có thể giữ một phần thứ tự cục bộ.

### Câu 14

Vì sao N-grams có thể hữu ích khi biểu diễn văn bản?

A. Chúng loại bỏ mọi từ hiếm khỏi vocabulary.  
B. Chúng thay thế hoàn toàn bước tokenization.  
C. Chúng giữ lại cụm gồm các token liên tiếp.  
D. Chúng biến chuỗi thời gian thành nhãn phân loại.  

**Đáp án:** C. **Giải thích:** N-grams tạo đặc trưng từ các cụm token liên tiếp, nhờ đó lưu được một phần thứ tự. Chúng không thay thế tokenization hay xử lý chuỗi thời gian.

### Câu 15

Giả sử cửa hàng dự báo doanh số nhiều ngày liên tiếp bằng cách dùng dự đoán ngày mai làm đầu vào để dự đoán ngày kế tiếp. Cách này là gì?

A. Dự báo nhiều bước trực tiếp  
B. Dự báo nhiều bước đệ quy  
C. Hồi quy tuyến tính đơn theo định nghĩa  
D. Học không giám sát  

**Đáp án:** B. **Giải thích:** Dự báo đệ quy lặp lại mô hình qua các bước và dùng dự đoán trước cho bước sau. Dự báo trực tiếp nhắm đến các chân trời từ dữ liệu quan sát mà không bắt buộc chuỗi phụ thuộc này.

### Câu 16

Nêu một điểm cần cân nhắc khi chọn giữa dự báo nhiều bước đệ quy và trực tiếp.

**Đáp án:** Dự báo đệ quy có thể tích lũy hoặc truyền sai số qua các bước vì dùng dự đoán trước làm đầu vào. Cách trực tiếp tránh phụ thuộc bắt buộc đó nhưng cần thiết kế đầu ra hoặc mô hình cho các chân trời dự báo.

## 9. Tóm tắt kiến thức
- Hồi quy dự đoán giá trị số; phân loại dự đoán nhãn; học không giám sát tìm cấu trúc không cần nhãn mục tiêu.
- Hồi quy tuyến tính đơn dùng một đặc trưng, hồi quy tuyến tính bội dùng từ hai đặc trưng trở lên; hồi quy đa thức biểu diễn quan hệ cong bằng đặc trưng mở rộng.
- Logistic Regression, SVM, KNN, Naive Bayes, Decision Tree và Random Forest là các lựa chọn phân loại tiêu biểu, với cơ chế khác nhau.
- Quy trình văn bản có thể gồm chuẩn hóa, tokenization, xử lý stopwords, stemming hoặc lemmatization, rồi tạo vector.
- Bag of words đếm từ và thường bỏ thứ tự; N-grams giữ cụm từ cục bộ; TF và IDF đo thông tin ở hai phạm vi khác nhau.
- Chuỗi thời gian giữ thứ tự thời điểm; dự báo nhiều bước có thể đệ quy hoặc trực tiếp.

## 10. Bài học tiếp theo
Tiếp theo, học [Sai số, bias-variance, chọn mô hình và regularization](../05-lua-chon-va-giam-chieu/01-sai-so-bias-variance-chon-mo-hinh-va-regularization.md) để hiểu cách đánh giá sai số, cân bằng độ khớp và chọn mô hình phù hợp.
