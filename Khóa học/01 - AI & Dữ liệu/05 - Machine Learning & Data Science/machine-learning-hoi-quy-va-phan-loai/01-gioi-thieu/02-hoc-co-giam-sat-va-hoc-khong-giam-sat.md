---
id: "ml-sml--02"
title: "Học có giám sát và học không giám sát"
description: "Phân biệt hai cách học máy qua nhãn dữ liệu, nhận diện các bài toán hồi quy, phân loại và khám phá cấu trúc."
order: 2
duration: 24
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "phan-loai", "phan-cum"]
objectives:
  - "Giải thích cách học có giám sát học từ cặp đầu vào và nhãn đầu ra."
  - "Phân biệt hồi quy, phân loại và các mục tiêu học không giám sát."
  - "Nhận diện phân cụm, giảm chiều, phát hiện bất thường và ước lượng mật độ."
  - "Vận dụng tiêu chí có nhãn hay không có nhãn để chọn loại bài toán phù hợp."
prerequisites:
  - "Học máy là gì và được dùng ở đâu"
assessment: true
---

# Học có giám sát và học không giám sát

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt cách học từ ví dụ có đáp án với cách khám phá cấu trúc trong dữ liệu chưa có đáp án. Sự phân biệt đó giúp bạn xác định đúng loại bài toán trước khi chọn mô hình.

## 1. Tổng quan

Một chương trình có thể học từ dữ liệu theo nhiều cách, tùy việc dữ liệu có câu trả lời đúng đi kèm hay không. Học có giám sát thường dùng các ví dụ đã gán nhãn để dự đoán kết quả cho đầu vào mới. Học không giám sát tìm nhóm, cấu trúc hoặc điểm khác thường trong dữ liệu không có nhãn đích. Đây là nền tảng để hiểu hồi quy và phân loại ở các phần tiếp theo của khóa.

## 2. Mục tiêu học tập

- [ ] Giải thích cách học có giám sát học từ cặp đầu vào và nhãn đầu ra.
- [ ] Phân biệt hồi quy, phân loại và các mục tiêu học không giám sát.
- [ ] Nhận diện phân cụm, giảm chiều, phát hiện bất thường và ước lượng mật độ.
- [ ] Vận dụng tiêu chí có nhãn hay không có nhãn để chọn loại bài toán phù hợp.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Học máy là gì và được dùng ở đâu](./01-hoc-may-la-gi-va-duoc-dung-o-dau.md). Hai ý cần nhớ: dữ liệu là các ví dụ mà máy dùng để học; mô hình sau khi học có thể đưa ra dự đoán hoặc tìm mẫu trong dữ liệu mới.

## 4. Thử đoán trước

1. Nếu mỗi email trong tập huấn luyện đã được đánh dấu spam hoặc không spam, đây là học có giám sát hay không giám sát?
2. Nếu mục tiêu là chia khách hàng thành các nhóm tương tự nhưng chưa biết trước tên nhóm, ta cần dự đoán nhãn hay khám phá cấu trúc?
3. Giá nhà là một con số, còn tình trạng bệnh thuộc một trong hai lớp. Hai mục tiêu này khác nhau thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Số ví dụ và khả năng học

Arthur Samuel xây dựng chương trình chơi cờ caro có thể cải thiện qua kinh nghiệm chơi. Nếu chỉ được chơi 10 ván, chương trình gặp ít tình huống, nên kinh nghiệm và chiến lược có thể hạn chế. Nếu được chơi 10,000 ván, chương trình có cơ hội quan sát nhiều tình huống hơn, phát triển chiến thuật phức tạp hơn và tối ưu cách chơi.

Số ván nhiều hơn không tự động bảo đảm chương trình giỏi: dữ liệu và cách học vẫn quan trọng. Nhưng nhiều trải nghiệm phù hợp thường giúp mô hình học được nhiều mẫu hơn. Samuel mô tả học máy là lĩnh vực nghiên cứu trao cho máy tính khả năng học mà không cần được lập trình tường minh cho từng hành động.

### 5.2. Hai cách học từ dữ liệu

**Supervised learning** (học có giám sát) sử dụng dữ liệu đã gắn nhãn. Với mỗi ví dụ, ta có đầu vào $x$ và đầu ra đúng $y$. Mô hình học mối quan hệ giữa chúng rồi dùng đầu vào mới để dự đoán $y$.

**Unsupervised learning** (học không giám sát) dùng dữ liệu chưa có nhãn đích $y$. Mục tiêu là tìm cấu trúc, nhóm hoặc mẫu đáng chú ý mà không được cung cấp đáp án cho từng ví dụ.

| Tiêu chí | Học có giám sát | Học không giám sát |
|---|---|---|
| Dữ liệu đầu vào | Ví dụ có nhãn | Ví dụ không có nhãn đích |
| Câu hỏi chính | Đầu ra đúng cho $x$ là gì? | Dữ liệu có cấu trúc hoặc nhóm nào? |
| Kết quả thường gặp | Giá trị dự đoán hoặc lớp dự đoán | Cụm, biểu diễn gọn, điểm bất thường |
| Ví dụ | Dự đoán giá nhà | Gom bài viết tương tự |

**Reinforcement learning** (học tăng cường) là một cách học khác: tác nhân tương tác với môi trường và nhận phản hồi như phần thưởng hoặc hình phạt. Không nên gộp nó thành một trong hai loại trên; nó có mục tiêu và cách phản hồi riêng.

### 5.3. Đầu vào, nhãn và dự đoán

Trong học có giám sát, một ví dụ huấn luyện có dạng cặp $(x,y)$. $x$ có thể gồm một đặc trưng hoặc nhiều đặc trưng; $y$ là nhãn mục tiêu đã biết. Khi học xong, mô hình nhận $x$ mới và ước lượng đầu ra tương ứng. Nhãn được gọi là “đúng” trong dữ liệu huấn luyện, nhưng dữ liệu thực tế vẫn có thể chứa sai sót hoặc bất định.

Email có thể là đầu vào, còn nhãn là “spam” hoặc “không spam”. Đoạn âm thanh có thể là đầu vào, còn đầu ra là văn bản được nhận dạng. Trong dịch máy, câu tiếng Anh là đầu vào và câu đích có thể là bản dịch sang tiếng Tây Ban Nha, Ả Rập, Hindi, Trung Quốc hoặc Nhật Bản.

### 5.4. Hồi quy và phân loại

**Regression** (hồi quy) là bài toán có giám sát dự đoán một giá trị số, thường là giá trị liên tục như giá nhà, nhiệt độ hoặc giá cổ phiếu. **Classification** (phân loại) dự đoán một danh mục hoặc lớp, chẳng hạn spam/không spam hay lành tính/ác tính.

**Class** (lớp) là một nhãn thuộc tập danh mục được xác định cho bài toán. Trong ví dụ khối u, quy ước lành tính = 0 và ác tính = 1. Con số 0 và 1 ở đây biểu diễn hai lớp; chúng không có nghĩa là mức độ bệnh tạo thành một đại lượng liên tục.

### 5.5. Các mục tiêu học không giám sát

**Clustering** (phân cụm) nhóm các ví dụ tương tự nhau mà không cần nhãn nhóm có sẵn. **Dimensionality reduction** (giảm chiều dữ liệu) biểu diễn dữ liệu bằng ít biến hơn trong khi cố giữ lại thông tin quan trọng. **Anomaly detection** (phát hiện bất thường) tìm điểm khác đáng kể so với phần lớn dữ liệu. **Density estimation** (ước lượng mật độ) mô tả dữ liệu tập trung ở đâu trong không gian, thường qua một phân phối xác suất ước lượng.

**Generative adversarial network** (mạng nơ-ron đối kháng, GAN) gồm hai mạng: mạng sinh tạo dữ liệu mới; mạng phân biệt cố nhận ra dữ liệu thật và dữ liệu do mạng sinh tạo. GAN là một kiểu mô hình sinh, có liên hệ với việc học cấu trúc dữ liệu, nhưng không đồng nghĩa với phân cụm hay là đại diện cho mọi bài toán không giám sát.

### 5.6. Phân cụm trong tình huống thực tế

Hệ thống tin tức có thể nhóm các bài viết có nội dung gần nhau. Chẳng hạn, bài có tiêu đề về gấu trúc khổng lồ sinh đôi tại sở thú lâu đời nhất Nhật Bản có thể gần với bài khác nhắc đến “gấu trúc”, “sinh đôi” và “sở thú”. Hệ thống dựa vào độ tương tự nội dung, không cần người gán sẵn mỗi bài vào một chủ đề.

Dữ liệu DNA microarray có thể ghi hoạt động của nhiều gen ở nhiều cá nhân. Mỗi hàng có thể là một gen, mỗi cột là mức hoạt động gen của một người. Phân cụm có thể nhóm các cá nhân có kiểu biểu hiện gen tương tự thành các nhóm, ví dụ nhóm 1, 2 và 3. Các số tên nhóm chỉ là định danh; chúng không tự nói nhóm nào tốt hơn hoặc có chẩn đoán gì.

## 6. Giải thích chi tiết

### Nhãn quyết định câu hỏi mà mô hình học

Có nhãn nghĩa là có một đầu ra mục tiêu để so sánh dự đoán với đáp án trong lúc huấn luyện. Không có nhãn đích nghĩa là ta không thể yêu cầu mô hình đoán một đáp án đã biết cho từng ví dụ; thay vào đó, ta đặt câu hỏi về cấu trúc dữ liệu. Cùng một bảng dữ liệu có thể phục vụ hai loại bài toán khác nhau tùy mục tiêu. Ví dụ, dữ liệu bệnh nhân kèm chẩn đoán có thể hỗ trợ phân loại; bỏ cột chẩn đoán đi thì có thể dùng để tìm nhóm bệnh nhân tương tự.

> [!TIP] Hỏi về đầu ra
> Trước khi chọn thuật toán, hãy hỏi: “Tôi muốn dự đoán một nhãn/giá trị đã biết, hay muốn tìm cấu trúc chưa biết?” Câu trả lời thường giúp phân biệt học có giám sát với không giám sát.

### Hồi quy và phân loại khác ở loại kết quả

Với hồi quy, kết quả có thể nằm trên một thang số liên tục. Với phân loại, kết quả thuộc một số lớp đã định nghĩa. Kích thước khối u có thể dùng làm đặc trưng; nếu đầu ra là chẩn đoán lành tính hoặc ác tính, đó là phân loại. Mô hình có thể học một ngưỡng đơn giản theo kích thước, nhưng trong thực tế không nên xem kích thước đơn lẻ là đủ để chẩn đoán. Với nhiều đầu vào như kích thước và tuổi bệnh nhân, mô hình có thể tìm một ranh giới trong không gian đặc trưng để chia dự đoán thành các lớp.

> [!WARNING] Không đồng nhất nhãn
> Mã hóa lớp bằng 0 và 1 không biến bài toán phân loại thành hồi quy. Ý nghĩa của đầu ra phụ thuộc vào mục tiêu: một trong hai lớp hay một con số cần ước lượng.

### Đường thẳng hay đường cong

Trong ví dụ nhà, trục ngang là diện tích tính bằng feet vuông, trục dọc là giá tính bằng hàng ngàn USD. Với căn nhà 750 feet vuông, một đường thẳng khớp dữ liệu có thể dự đoán khoảng 150,000 USD; một đường cong phức tạp hơn có thể dự đoán gần 200,000 USD. Đây là hai kết quả minh họa được nêu trong tài liệu khóa học, không phải quy tắc rằng đường cong luôn tốt hơn. Chọn đường thẳng hay đường cong cần dựa trên mức độ phù hợp với dữ liệu và khả năng dự đoán trên ví dụ mới. Khóa học sẽ xem xét việc điều chỉnh mô hình ở phần hồi quy.

### Khám phá không đồng nghĩa với biết nguyên nhân

Phân cụm có thể phát hiện nhóm tương tự, nhưng nhóm không tự giải thích vì sao các điểm giống nhau, cũng không tự tạo ra nhãn có ý nghĩa nghiệp vụ. Người dùng cần kiểm tra đặc trưng và mục đích thực tế. Tương tự, một điểm bị đánh dấu bất thường chỉ có nghĩa là nó khác theo tiêu chí mô hình; cần điều tra trước khi kết luận đó là gian lận, lỗi hay một trường hợp hợp lệ hiếm gặp.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn dùng dữ liệu nhà để dự đoán giá bán. Bảng có diện tích và giá đã bán của từng căn.

1. Đầu vào $x$ là diện tích căn nhà; đầu ra $y$ là giá đã bán. Vì mỗi ví dụ có giá đi kèm, đây là học có giám sát.
2. Giá là một con số. Vì mục tiêu là dự đoán giá trị số, đây là hồi quy.
3. Với căn 750 feet vuông, tài liệu khóa học nêu hai khả năng minh họa: đường thẳng cho khoảng 150,000 USD, đường cong phức tạp cho gần 200,000 USD. Không thể chọn mô hình chỉ vì một dự đoán cao hơn; phải xem mô hình nào học quan hệ phù hợp hơn.
4. Nếu thay mục tiêu bằng “giá thuộc nhóm thấp, trung bình hay cao”, đầu ra trở thành một trong các danh mục. Khi đó bài toán là phân loại.
5. Nếu bỏ nhãn giá và chỉ yêu cầu nhóm các căn có đặc điểm tương tự, ta chuyển sang mục tiêu không giám sát, chẳng hạn phân cụm.

Lý do phân loại dựa trên loại nhãn và câu hỏi cần trả lời, không dựa vào việc bảng có bao nhiêu cột.

## 8. Thực hành

Một thư viện có dữ liệu về các cuốn sách: độ dài, chủ đề mô tả và lượt mượn. Hãy xác định loại bài toán phù hợp cho từng yêu cầu:

- [ ] Dự đoán số lượt mượn của một cuốn sách mới.
- [ ] Gán sách vào một trong các danh mục đã định nghĩa như khoa học, lịch sử hoặc tiểu thuyết.
- [ ] Tìm các nhóm sách có mô tả nội dung tương tự khi chưa có nhãn nhóm.
- [ ] Nêu rõ yêu cầu nào cần nhãn trong dữ liệu huấn luyện và yêu cầu nào không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Dự đoán lượt mượn là hồi quy có giám sát, vì đầu ra là một con số và cần ví dụ có lượt mượn đã biết.
- Gán danh mục là phân loại có giám sát, vì đầu ra là một lớp trong tập lớp đã định nghĩa.
- Tìm nhóm sách tương tự là phân cụm không giám sát, vì chưa có nhãn nhóm đúng cho từng sách.
- Hai yêu cầu đầu cần nhãn mục tiêu tương ứng; yêu cầu phân cụm không cần nhãn nhóm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hồi quy với phân loại** — hồi quy dự đoán giá trị số; phân loại chọn một lớp.
- **Nhầm dữ liệu không có nhãn với dữ liệu vô dụng** — dữ liệu không nhãn vẫn có thể cho thấy nhóm, mật độ hoặc điểm bất thường.
- **Nhầm phân cụm với phân loại** — phân loại học từ lớp đã đặt tên; phân cụm tự nhóm các ví dụ tương tự.
- **Nhầm mã lớp với đại lượng liên tục** — 0 và 1 có thể chỉ là tên lớp, không phải số lượng có thể nội suy.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Học có giám sát cần loại dữ liệu nào, và mô hình học mối quan hệ gì?
2. Vì sao dự đoán giá nhà là hồi quy nhưng dự đoán spam là phân loại?
3. Một thuật toán phân cụm làm gì khi dữ liệu chưa có nhãn nhóm?
4. Hãy tự nêu một trường hợp dùng học không giám sát và giải thích cấu trúc cần tìm.

## 11. Câu hỏi ôn tập

### Câu 1

Hai loại bài toán phổ biến trong học có giám sát là gì? (chọn nhiều)

A. Hồi quy  
B. Phân cụm  
C. Phân loại  
D. Ước lượng mật độ  

**Đáp án:** A, C. **Giải thích:** Hồi quy dự đoán giá trị số và phân loại dự đoán lớp. Phân cụm và ước lượng mật độ là các mục tiêu học không giám sát.

### Câu 2

Một thuật toán nhóm bài viết theo nội dung tương tự nhưng không được cung cấp chủ đề đúng cho từng bài. Đây là loại bài toán nào?

A. Hồi quy  
B. Phân loại  
C. Học tăng cường  
D. Phân cụm  

**Đáp án:** D. **Giải thích:** Phân cụm tìm nhóm tương tự trong dữ liệu không có nhãn nhóm. Hồi quy dự đoán số, phân loại cần lớp mục tiêu, còn học tăng cường dựa trên phản hồi môi trường.

### Câu 3

Đầu ra cần dự đoán là giá bán của một căn nhà, biểu diễn bằng một con số. Bài toán phù hợp là gì?

A. Hồi quy  
B. Phân loại  
C. Phân cụm  
D. Phát hiện bất thường  

**Đáp án:** A. **Giải thích:** Giá là giá trị số cần ước lượng nên phù hợp với hồi quy. Phân loại dự đoán lớp; phân cụm tìm nhóm và phát hiện bất thường tìm điểm khác biệt.

### Câu 4

Đúng hay sai: Nếu nhãn của hai lớp được mã hóa là 0 và 1, bài toán dự đoán lớp đó nhất thiết là hồi quy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mã 0 và 1 có thể chỉ hai lớp trong bài toán phân loại; cách mã hóa không quyết định mục tiêu là hồi quy.

### Câu 5

Mục tiêu chính của học không giám sát là gì?

A. Tìm một đáp án chính xác đã gán cho mọi ví dụ  
B. Luôn dự đoán một con số liên tục  
C. Tìm cấu trúc hoặc mẫu trong dữ liệu chưa có nhãn đích  
D. Nhận phần thưởng sau mỗi hành động trong môi trường  

**Đáp án:** C. **Giải thích:** Học không giám sát tìm cấu trúc trong dữ liệu chưa có nhãn đích. A mô tả học có giám sát, B là một dạng hồi quy, D gần với học tăng cường.

### Câu 6

Một bảng dữ liệu bệnh nhân có kích thước khối u nhưng không có chẩn đoán lành tính hay ác tính. Có thể phát biểu nào chính xác nhất?

A. Mô hình đã được cung cấp nhãn chẩn đoán chính xác  
B. Có thể tìm cấu trúc trong dữ liệu, nhưng chưa có nhãn để học dự đoán chẩn đoán có giám sát  
C. Đây chắc chắn là hồi quy vì kích thước là số  
D. Không thể áp dụng bất kỳ phương pháp học máy nào  

**Đáp án:** B. **Giải thích:** Thiếu nhãn chẩn đoán thì chưa có cặp đầu vào và đầu ra cần cho phân loại có giám sát; dữ liệu vẫn có thể dùng để khám phá cấu trúc. Kích thước số không quyết định loại mục tiêu, và dữ liệu không nhãn vẫn hữu ích.

### Câu 7

Vì sao các cá nhân có biểu hiện gen tương tự có thể được nhóm bằng phân cụm?

A. Vì mỗi người đã được gán sẵn một chẩn đoán đúng  
B. Vì phân cụm dự đoán giá trị liên tục của từng gen  
C. Vì phân cụm cần phần thưởng môi trường ở mỗi bước  
D. Vì độ tương tự trong các đặc trưng có thể giúp tìm nhóm dù chưa có nhãn nhóm  

**Đáp án:** D. **Giải thích:** Phân cụm dùng độ tương tự giữa các đặc trưng để tổ chức ví dụ thành nhóm mà không cần nhãn nhóm. Ba lựa chọn khác mô tả nhãn, hồi quy hoặc học tăng cường.

### Câu 8

Hãy giải thích ngắn gọn sự khác nhau giữa học có giám sát và học không giám sát, rồi nêu một ví dụ cho mỗi loại. **Đáp án:** Học có giám sát học từ các cặp đầu vào và nhãn đúng để dự đoán đầu ra mới, như dự đoán giá nhà từ diện tích và giá đã bán. Học không giám sát tìm cấu trúc trong dữ liệu chưa có nhãn, như nhóm các bài viết có nội dung tương tự.

## 12. Tóm tắt kiến thức

- Học có giám sát học quan hệ giữa đầu vào $x$ và nhãn đầu ra $y$ đã biết.
- Hồi quy dự đoán giá trị số; phân loại dự đoán một lớp.
- Học không giám sát tìm cấu trúc trong dữ liệu không có nhãn đích.
- Phân cụm, giảm chiều, phát hiện bất thường và ước lượng mật độ là các mục tiêu không giám sát thường gặp.
- Nhiều trải nghiệm có thể giúp mô hình học thêm tình huống, nhưng chất lượng dữ liệu và cách học vẫn quan trọng.

## 13. Tài liệu tham khảo

- Supervised Machine Learning: Regression and Classification (DeepLearning.AI, Stanford Online)
- Học có giám sát và học không giám sát
- Hồi quy, phân loại, phân cụm và ước lượng mật độ

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Giới thiệu học máy](./03-on-tap-gioi-thieu-hoc-may.md) để củng cố các khái niệm nền trước khi bước vào hồi quy tuyến tính.
