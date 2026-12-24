---
id: "ds-ml--13"
title: "Học không giám sát và xử lý văn bản"
description: "Giải thích cách nhóm dữ liệu chưa có nhãn và biến văn bản thành đặc trưng số bằng Bag of Words, n-gram và TF-IDF."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "xu-ly-van-ban", "hoc-khong-giam-sat"]
objectives:
  - "Giải thích mục tiêu và giới hạn của học không giám sát."
  - "Liệt kê và vận dụng các bước tiền xử lý văn bản cơ bản."
  - "So sánh Bag of Words, n-gram và TF-IDF."
  - "Tạo ma trận đặc trưng văn bản đơn giản và diễn giải các giá trị."
prerequisites:
  - "Thuật toán hồi quy và phân loại"
assessment: true
---

# Học không giám sát và xử lý văn bản
> [!SUMMARY] Tóm tắt nhanh
> Học không giám sát tìm cấu trúc trong dữ liệu chưa có nhãn; xử lý ngôn ngữ tự nhiên biến câu chữ thành đặc trưng mà thuật toán có thể làm việc. Hai ý này hữu ích khi ta muốn khám phá nhóm dữ liệu hoặc phân tích nhiều tài liệu.

## 1. Tổng quan
Ở các bài trước, ta dùng dữ liệu có nhãn để học cách dự đoán một kết quả. Nhưng nhiều bộ dữ liệu chỉ có mô tả, giao dịch hoặc bình luận mà chưa có câu trả lời đúng đi kèm. **Unsupervised learning** (học không giám sát) tìm cấu trúc, nhóm hoặc biểu diễn hữu ích từ dữ liệu đó. Văn bản cũng cần được chuyển thành dạng số trước khi đưa vào phần lớn thuật toán học máy. Bài này nối cách học không giám sát với các bước **natural language processing** (xử lý ngôn ngữ tự nhiên, NLP) cơ bản.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu và giới hạn của học không giám sát.
- [ ] Liệt kê và vận dụng các bước tiền xử lý văn bản cơ bản.
- [ ] So sánh Bag of Words, n-gram và TF-IDF.
- [ ] Tạo ma trận đặc trưng văn bản đơn giản và diễn giải các giá trị.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Thuật toán hồi quy và phân loại](./01-thuat-toan-hoi-quy-va-phan-loai.md). Hãy nhớ rằng mô hình thường nhận đầu vào là các đặc trưng số; với văn bản, ta phải tạo những đặc trưng đó từ từ và câu. Cũng cần phân biệt dữ liệu đầu vào với nhãn: học không giám sát thường không có nhãn đích để hướng dẫn từng ví dụ.

## 4. Thử đoán trước
1. Hai bình luận có cùng các từ nhưng khác thứ tự có thể nhận cùng biểu diễn Bag of Words không?
2. Vì sao từ “the” thường ít giúp phân biệt tài liệu tiếng Anh?
3. Nếu một từ xuất hiện trong mọi tài liệu, nó có nhất thiết là dấu hiệu quan trọng không?

## 5. Kiến thức cốt lõi

### 5.1. Học không giám sát
Trong học không giám sát, dữ liệu không cung cấp nhãn đích cho từng dòng. Thuật toán có thể tìm các nhóm điểm tương tự, cấu trúc tiềm ẩn hoặc biểu diễn gọn hơn. Chẳng hạn, nhóm các khách hàng có hành vi mua gần nhau có thể hỗ trợ khám phá phân khúc, nhưng thuật toán không tự biết tên hay ý nghĩa kinh doanh của từng nhóm. Kết quả cần được con người diễn giải và kiểm tra.

### 5.2. Tiền xử lý văn bản
**Text preprocessing** (tiền xử lý văn bản) làm cho cách viết nhất quán hơn trước khi tạo đặc trưng. Một quy trình thường gặp là:

1. Loại dấu câu không cần thiết như `. , ! ; ? ( ) % @`.
2. Chuyển chữ thường, để “Go” và “go” được xem như cùng dạng.
3. **Tokenization** (tách token): chia tài liệu thành từ hoặc câu.
4. Loại **stopwords** (từ dừng) như “you”, “is”, “the”, “a”, “an” nếu chúng ít ích lợi cho mục tiêu.
5. Có thể chuẩn hóa từ bằng stemming hoặc lemmatization.

Các bước không phải luật cứng. Dấu câu có thể quan trọng trong một số bài toán; từ “not” cũng có thể đảo nghĩa, nên không nên xóa nó một cách máy móc.

### 5.3. Stemming và lemmatization
**Stemming** (cắt gốc từ) thường loại phần đuôi theo quy tắc hình thái đơn giản. Ví dụ minh họa: `learning` có thể rút thành `learn`, `cool` vẫn thành `cool`, còn `machine` có thể thành `machin`. Kết quả đôi khi không phải từ chuẩn.

**Lemmatization** (đưa về dạng từ điển) dùng thông tin ngôn ngữ để đưa các dạng biến đổi về từ gốc phù hợp. Ví dụ, `send`, `sent`, `sending` có thể quy về `send`. Thường lemmatization cho dạng dễ đọc hơn stemming, nhưng cần xử lý ngôn ngữ và ngữ cảnh tốt hơn.

### 5.4. Bag of Words
**Bag of Words** (túi từ, BoW) tạo một từ vựng từ các token trong tập tài liệu, rồi biểu diễn mỗi tài liệu bằng số lần xuất hiện của từng từ. “Túi” nghĩa là thứ tự từ thường bị bỏ qua. **CountVectorizer** là một công cụ thường dùng để thực hiện các bước đếm từ và tạo ma trận đặc trưng trong Python.

Giả sử dùng các tài liệu sau, bỏ stopwords nhưng giữ từ “not”:

| Tài liệu | Nội dung |
|---|---|
| D1 | This is a good job. I will not ignore it. |
| D2 | This is not a good job. I will ignore it. |
| D3 | This is a good job. I will take it. |

Với từ vựng theo thứ tự `good, job, not, ignore, take`, vector nhị phân (có từ thì 1, không có thì 0) là:

| Tài liệu | Vector |
|---|---|
| D1 | `[1, 1, 1, 1, 0]` |
| D2 | `[1, 1, 1, 1, 0]` |
| D3 | `[1, 1, 0, 0, 1]` |

D1 và D2 có cùng vector dù ý nghĩa khác nhau do vị trí “not” khác nhau. Đây là giới hạn quan trọng của BoW. Một biến thể lưu số lần xuất hiện thay vì chỉ 0/1.

### 5.5. N-gram
**N-gram** là chuỗi gồm n token liền nhau. Unigram (n bằng 1) dùng từng từ riêng; bigram (n bằng 2) dùng cặp từ liên tiếp, chẳng hạn `not good`. N-gram giữ được một phần thứ tự cục bộ và có thể phân biệt một số cụm, nhưng làm từ vựng lớn hơn. Chọn n tùy dữ liệu và mục tiêu.

### 5.6. TF-IDF
**Term Frequency-Inverse Document Frequency** (TF-IDF, tần suất từ nghịch đảo tần suất tài liệu) gán trọng số dựa trên hai ý. **Term Frequency** (TF) phản ánh mức độ một từ xuất hiện trong một tài liệu; **Inverse Document Frequency** (IDF) phản ánh từ đó phổ biến hay hiếm trên toàn bộ tập tài liệu. Một dạng công thức thường gặp là $\mathrm{TFIDF}(t,d)=\mathrm{TF}(t,d)\times\mathrm{IDF}(t)$, với IDF tăng khi từ xuất hiện ở ít tài liệu hơn. Từ phổ biến trong một tài liệu nhưng hiếm ở các tài liệu khác có thể nhận trọng số cao hơn từ xuất hiện khắp nơi.

## 6. Giải thích chi tiết
BoW dễ hiểu và tạo được đặc trưng thưa: mỗi tài liệu chỉ dùng một phần nhỏ trong từ vựng chung. Tuy vậy, biểu diễn có thể rất rộng khi vốn từ lớn. BoW còn bỏ qua thứ tự, ngữ cảnh, phủ định và quan hệ giữa các từ. Vì thế, hai câu trái nghĩa có thể trông giống nhau nếu chúng chứa cùng tập từ.

N-gram bổ sung cụm từ liền nhau. Với `not good`, bigram có thể giữ tín hiệu phủ định; nhưng cách nói tương đương khác như `not very good` tạo một cụm khác. N-gram không giải quyết toàn bộ hiểu biết ngôn ngữ.

TF-IDF giảm ảnh hưởng của các từ xuất hiện ở nhiều tài liệu và nhấn mạnh từ có tính phân biệt hơn. “Hiếm” không đồng nghĩa với “quan trọng”: lỗi chính tả hoặc mã ngẫu nhiên cũng có thể hiếm. Cần xem xét chất lượng dữ liệu, mục tiêu và cách đánh giá.

> [!TIP] Giữ đúng nghĩa
> Trước khi bỏ stopwords, kiểm tra xem từ phủ định như “not” có cần cho bài toán không. Với phân tích cảm xúc, xóa từ này có thể làm mất tín hiệu quan trọng.

> [!WARNING] Tránh lộ dữ liệu
> Khi đánh giá mô hình, hãy học từ vựng và các thống kê TF-IDF từ tập huấn luyện, rồi áp dụng chúng lên tập kiểm tra. Nếu dùng toàn bộ dữ liệu để dựng từ vựng hoặc IDF, thông tin từ tập kiểm tra có thể lọt vào quá trình huấn luyện.

> [!NOTE] Chọn cách biểu diễn
> BoW, n-gram và TF-IDF đều là cách biểu diễn, không phải mô hình dự đoán hoàn chỉnh. Sau đó, ta vẫn cần chọn thuật toán phù hợp với nhiệm vụ.

| Cách biểu diễn | Giữ điều gì | Giới hạn chính |
|---|---|---|
| BoW unigram | Từ và số lần hoặc sự hiện diện | Mất thứ tự từ |
| BoW n-gram | Cụm token liền nhau | Từ vựng có thể tăng nhanh |
| TF-IDF | Tần suất có điều chỉnh theo độ phổ biến tài liệu | Không tự hiểu ngữ nghĩa hoặc ngữ cảnh xa |

## 7. Ví dụ minh họa
Giả sử một nhóm phân tích muốn tìm từ phân biệt ba bình luận D1, D2, D3 ở mục 5.4.

1. Chuyển chữ thường: `Good` và `good` thành cùng một dạng.
2. Loại dấu câu và tách token. Bỏ các từ dừng thông thường nhưng giữ `not`, vì nó có thể đổi ý câu.
3. Lập từ vựng theo thứ tự `good, job, not, ignore, take`.
4. Đếm sự hiện diện từng từ. D1 có cả `good`, `job`, `not`, `ignore`, không có `take`, nên vector nhị phân là `[1, 1, 1, 1, 0]`.
5. Làm tương tự, D2 cũng có vector `[1, 1, 1, 1, 0]`; D3 có `[1, 1, 0, 0, 1]`. Các giá trị này được tính tay từ câu minh họa.
6. Nếu cần phân biệt cụm `not good` với `good` đứng riêng, thử thêm bigram. Nếu muốn giảm trọng số từ phổ biến ở mọi tài liệu, cân nhắc TF-IDF.

Kết quả cho thấy một lựa chọn tiền xử lý hoặc biểu diễn có thể làm thay đổi thông tin mà mô hình nhìn thấy. Vì vậy, phải kiểm tra xem biểu diễn có giữ tín hiệu cần thiết cho câu hỏi đang giải quyết hay không.

## 8. Thực hành
Tự xử lý ba câu sau bằng tay. Dùng từ vựng theo thứ tự `good, job, not, ignore, take`; bỏ `this`, `is`, `a`, `i`, `will`, `it`, giữ `not`. Tạo vector nhị phân.

- D1: `This is a good job. I will not ignore it.`
- D2: `This is not a good job. I will ignore it.`
- D3: `This is a good job. I will take it.`

- [ ] Viết danh sách token còn lại của mỗi câu.
- [ ] Tạo vector cho từng câu theo đúng thứ tự từ vựng.
- [ ] Nêu một thông tin bị mất khi dùng unigram BoW.
- [ ] Nêu cách biểu diễn có thể giữ cụm `not good`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- D1: `good, job, not, ignore` → `[1, 1, 1, 1, 0]`.
- D2: `not, good, job, ignore` → `[1, 1, 1, 1, 0]`.
- D3: `good, job, take` → `[1, 1, 0, 0, 1]`.
- Unigram BoW mất thứ tự, nên hai câu đầu có cùng vector dù vị trí của `not` khác nhau.
- Thêm bigram có thể biểu diễn cụm `not good`.

</details>

## 9. Những lỗi thường gặp
- **Nhầm học không giám sát với dự đoán có nhãn** — học không giám sát không có nhãn đích cho từng ví dụ; kết quả nhóm vẫn cần diễn giải.
- **Nhầm stemming với lemmatization** — stemming cắt theo quy tắc, có thể tạo dạng như `machin`; lemmatization hướng đến dạng từ điển như `send`.
- **Nhầm BoW với hiểu câu** — vector đếm từ không giữ đầy đủ trật tự và ngữ nghĩa.
- **Nhầm từ hiếm với từ quan trọng** — IDF tăng trọng số cho từ hiếm theo tài liệu, nhưng hiếm không đảm bảo hữu ích.

## 10. Giải thích bằng lời của bạn
1. Học không giám sát khác học có giám sát ở điểm nào?
2. Vì sao cần tiền xử lý văn bản trước khi tạo đặc trưng?
3. Bag of Words giữ lại thông tin gì và bỏ qua điều gì?
4. TF-IDF điều chỉnh tần suất từ bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1
Trong học không giám sát, điều gì thường đúng về dữ liệu huấn luyện?

A. Mỗi dòng luôn có một nhãn đích chính xác.  
B. Không có nhãn đích cho từng ví dụ, nên cần khám phá cấu trúc.  
C. Mọi đặc trưng đều phải là văn bản.  
D. Kết quả luôn là một con số dự báo duy nhất.  

**Đáp án:** B. **Giải thích:** Học không giám sát tìm cấu trúc từ dữ liệu chưa có nhãn; các lựa chọn khác mô tả yêu cầu không bắt buộc hoặc sai.

### Câu 2
Bước nào làm cho `Go` và `go` được xem như cùng dạng trong tiền xử lý?

A. Chuyển văn bản thành chữ thường.  
B. Tạo bigram cho mọi token.  
C. Tính IDF trên từng câu.  
D. Xóa mọi từ xuất hiện một lần.  

**Đáp án:** A. **Giải thích:** Chuyển chữ thường chuẩn hóa khác biệt chữ hoa và chữ thường; các bước còn lại không thực hiện việc đó.

### Câu 3
Trong Bag of Words unigram, hai tài liệu có cùng các từ nhưng khác thứ tự thường có đặc điểm nào?

A. Luôn có nhãn khác nhau.  
B. Không thể chuyển thành vector số.  
C. Có thể có cùng vector BoW.  
D. Vector luôn ghi lại vị trí từng từ.  

**Đáp án:** C. **Giải thích:** BoW unigram bỏ qua thứ tự, nên các tài liệu có cùng số lượng từ có thể có vector giống nhau.

### Câu 4
Chọn các nhận định đúng về xử lý văn bản (chọn nhiều).

A. Tokenization có thể chia tài liệu thành từ hoặc câu.  
B. Stopwords phải luôn bị xóa trong mọi bài toán.  
C. N-gram có thể ghi lại một phần thứ tự cục bộ.  
D. Stemming luôn tạo ra một từ chuẩn trong từ điển.  

**Đáp án:** A, C. **Giải thích:** Tokenization có thể tách từ hoặc câu, và n-gram giữ cụm token liền nhau; việc xóa stopwords phụ thuộc bài toán, còn stemming có thể tạo dạng không chuẩn.

### Câu 5
Đúng hay sai: Từ xuất hiện trong nhiều tài liệu thường có IDF cao hơn từ chỉ xuất hiện trong ít tài liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** IDF thường thấp với từ xuất hiện rộng khắp và cao hơn với từ xuất hiện ở ít tài liệu.

### Câu 6
`learning` được rút thành `learn`, còn `machine` thành `machin` trong một quy trình cắt gốc. Đây là phương pháp nào?

A. Tokenization.  
B. Lemmatization.  
C. TF-IDF.  
D. Stemming.  

**Đáp án:** D. **Giải thích:** Stemming cắt phần đuôi theo quy tắc và có thể cho ra dạng không phải từ chuẩn như `machin`.

### Câu 7
Vì sao có thể cân nhắc bigram khi cần phân biệt `not good` với `good`?

**Đáp án:** Bigram giữ cặp token liền nhau, nên có thể biểu diễn cụm `not good`. Unigram BoW không giữ vị trí tương đối giữa hai từ.

## 12. Tóm tắt kiến thức
- Học không giám sát tìm cấu trúc trong dữ liệu chưa có nhãn, nhưng kết quả cần được diễn giải.
- Tiền xử lý thường gồm bỏ dấu câu phù hợp, chuyển chữ thường, tách token, xử lý stopwords và chuẩn hóa từ.
- BoW tạo vector từ từ vựng; bản unigram đơn giản thường bỏ qua thứ tự.
- N-gram giữ cụm token cục bộ; TF-IDF điều chỉnh tần suất dựa trên độ phổ biến từ giữa các tài liệu.
- Mọi biểu diễn đều có giới hạn; giữ hoặc bỏ từ phải căn cứ vào mục tiêu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Bag of Words và CountVectorizer.
- Term Frequency-Inverse Document Frequency.
- Stemming và lemmatization trong xử lý ngôn ngữ tự nhiên.

## 14. Bài học tiếp theo
Tiếp tục với [Dự báo chuỗi thời gian](./03-du-bao-chuoi-thoi-gian.md) để tìm hiểu cách dữ liệu phụ thuộc thời điểm được dùng cho dự báo.
