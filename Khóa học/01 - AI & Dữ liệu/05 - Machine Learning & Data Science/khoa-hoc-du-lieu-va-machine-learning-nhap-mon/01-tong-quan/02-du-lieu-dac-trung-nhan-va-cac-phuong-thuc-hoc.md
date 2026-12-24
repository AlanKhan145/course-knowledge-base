---
id: "ds-ml--02"
title: "Dữ liệu, đặc trưng, nhãn và các phương thức học"
description: "Phân biệt đặc trưng, nhãn và dữ liệu đầu ra, đồng thời chọn được phương thức học phù hợp với mục tiêu và dữ liệu."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "du-lieu", "dac-trung"]
objectives:
  - "Giải thích được vai trò của dữ liệu, đặc trưng, mô hình và dự đoán trong một bài toán học máy."
  - "Phân loại được đặc trưng số và đặc trưng phân loại, gồm các kiểu con thường gặp."
  - "So sánh được học có giám sát, học không giám sát và học tăng cường qua mục tiêu và ví dụ."
  - "Vận dụng được cách phân biệt phân loại, hồi quy, phân cụm, kết hợp và gợi ý theo mục tiêu bài toán."
prerequisites:
  - "AI, học máy, học sâu và khoa học dữ liệu"
assessment: true
---

# Dữ liệu, đặc trưng, nhãn và các phương thức học
> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu được biểu diễn thành đặc trưng để mô hình xử lý; khi có nhãn, mô hình có thể học dự đoán nhãn cho trường hợp mới. Mục tiêu và loại phản hồi quyết định ta dùng phương thức học nào.

## 1. Tổng quan
Ở bài trước, ta đã phân biệt AI, học máy, học sâu và khoa học dữ liệu. Bài này zoom vào vật liệu mà mô hình học từ đó: dữ liệu và các đặc trưng của từng trường hợp. Ta cũng làm rõ nhãn khác đặc trưng ra sao, rồi nối cấu trúc dữ liệu với các cách học phổ biến. Đây là bước nền trước khi đi sâu vào huấn luyện, đánh giá và thuật toán ở các module sau.

## 2. Mục tiêu học tập
- [ ] Giải thích được vai trò của dữ liệu, đặc trưng, nhãn và đầu ra dự đoán.
- [ ] Phân loại được các kiểu đặc trưng số và phân loại.
- [ ] So sánh được ba phương thức học máy chính.
- [ ] Chọn được kiểu bài toán phù hợp với mục tiêu mô tả.

## 3. Kiến thức cần chuẩn bị
Đọc [AI, học máy, học sâu và khoa học dữ liệu](./01-ai-hoc-may-hoc-sau-va-khoa-hoc-du-lieu.md) để nhớ rằng học máy là một cách xây dựng hệ thống học quy luật từ dữ liệu. Hai ý cần nhớ: dữ liệu ghi nhận các trường hợp; mô hình nhận đầu vào và tạo đầu ra. Trong bài này, ta sẽ gọi các thông tin đầu vào hữu ích là đặc trưng.

## 4. Thử đoán trước
1. Trong dữ liệu email, “có phải thư rác hay không” là đặc trưng hay nhãn?
2. Nếu chỉ có thông tin về khách hàng mà chưa biết họ thuộc nhóm nào, máy có thể làm gì?
3. Một chiếc xe tự hành nhận điểm thưởng khi đi an toàn thuộc kiểu học nào?

## 5. Kiến thức cốt lõi

### 5.1. Từ dữ liệu đến dự đoán
**Machine learning** (học máy) dùng dữ liệu để học một quy luật. Một **dataset** (bộ dữ liệu) thường gồm nhiều trường hợp; mỗi trường hợp có các giá trị mô tả nó. **Feature** (đặc trưng) là một thuộc tính được dùng làm đầu vào. Tập đặc trưng của một trường hợp có thể viết thành **feature vector** (vector đặc trưng), tức một dãy giá trị có thứ tự.

Một **model** (mô hình) nhận vector đầu vào và tạo **prediction** (dự đoán). Dữ liệu đầu vào không tự nói mô hình phải làm gì: mục tiêu bài toán mới quyết định đầu ra cần có dạng nào. “Adult dataset” là tên bộ dữ liệu xuất hiện trong tài liệu khóa học; ở đây có thể hiểu đơn giản đó là một ví dụ về bộ dữ liệu gồm nhiều bản ghi và thuộc tính.

```mermaid
flowchart LR
A["Dữ liệu của một trường hợp"] --> B["Đặc trưng và vector đầu vào"]
B --> C["Mô hình"]
C --> D["Đầu ra dự đoán"]
```

### 5.2. Các kiểu đặc trưng
Đặc trưng **numerical** (số) có giá trị biểu diễn bằng số. **Integer** (số nguyên) có thể là số đếm hoặc giá trị rời rạc, như 1, 2, 3 hoặc -2, -1, 0, 1, 2. **Float** (số thực) có phần thập phân, như 0.1, 0.2, 0.3. Không phải cứ mã hóa một nhãn bằng số thì thuộc tính đó trở thành số có ý nghĩa toán học.

Đặc trưng **categorical** (phân loại) biểu thị nhóm hoặc trạng thái. **Nominal** (định danh) không có thứ tự tự nhiên: màu Red, green, blue hoặc quốc gia US, Vietnam, Thailand. **Ordinal** (thứ bậc) có trật tự: XS, S, M, L, XL; hoặc các mức Happy, normal, sad trong ví dụ của tài liệu khóa học. Với ví dụ cảm xúc này, cần xác định rõ quy ước thứ tự khi dùng, vì người khác nhau có thể hiểu mức “sad” và “happy” theo chiều khác nhau. **Boolean** (logic) chỉ có hai trạng thái, như True/False hoặc Yes/No.

| Kiểu | Có thứ tự tự nhiên? | Ví dụ | Cần lưu ý |
|---|---|---|---|
| Số nguyên | Không nhất thiết | Số lần mua | Khoảng cách số có thể có ý nghĩa |
| Số thực | Thường có | Nhiệt độ đo được | Có thể có phần thập phân |
| Định danh | Không | Red, green, blue | Không lấy trung bình các mã màu |
| Thứ bậc | Có | XS, S, M, L, XL | Khoảng cách giữa bậc chưa chắc bằng nhau |
| Logic | Hai trạng thái | Yes, No | Có thể mã hóa thành hai giá trị |

### 5.3. Nhãn và học có giám sát
**Label** (nhãn) là giá trị mục tiêu đã biết trong dữ liệu huấn luyện. Khi có đầu vào cùng nhãn tương ứng, mô hình học có giám sát tìm cách dự đoán nhãn cho trường hợp mới. Đặc trưng trả lời “trường hợp này có những gì?”, còn nhãn trả lời “ta muốn dự đoán điều gì?”.

**Classification** (phân loại) dự đoán một lớp hoặc nhóm, như thư rác/không rác. **Regression** (hồi quy) dự đoán một giá trị số, như điểm số hoặc mức rủi ro biểu diễn bằng số. Ví dụ trong tài liệu khóa học gồm phát hiện gian lận, lọc email spam, chẩn đoán và phân loại ảnh cho phân loại; đánh giá rủi ro và dự đoán điểm cho hồi quy. Loại bài toán phụ thuộc dạng mục tiêu, không phụ thuộc việc dữ liệu đầu vào là ảnh hay bảng.

### 5.4. Học không giám sát và học tăng cường
**Unsupervised learning** (học không giám sát) làm việc với dữ liệu không có nhãn mục tiêu được cung cấp sẵn. **Clustering** (phân cụm) gom các trường hợp tương tự thành nhóm, chẳng hạn phân nhóm khách hàng. Trực quan hóa dữ liệu có thể hỗ trợ con người khám phá cấu trúc; hệ thống gợi ý cũng có thể dùng tín hiệu và phương pháp không giám sát, nhưng không phải mọi hệ thống gợi ý đều thuộc duy nhất kiểu học này. **Association** (khai phá kết hợp) tìm các mục hoặc sự kiện thường xuất hiện cùng nhau.

**Reinforcement learning** (học tăng cường) cho tác nhân tương tác với môi trường, nhận phản hồi như phần thưởng hoặc hình phạt, rồi điều chỉnh hành động để đạt mục tiêu lâu dài. Trò chơi và xe tự hành là các bối cảnh có thể nghiên cứu bằng cách tiếp cận này. Lý thuyết trò chơi liên quan đến quyết định trong tương tác; nó không đồng nghĩa với học tăng cường.

| Phương thức | Dữ liệu/phản hồi chính | Câu hỏi điển hình | Ví dụ |
|---|---|---|---|
| Có giám sát | Đầu vào kèm nhãn | Trường hợp mới thuộc lớp nào, hoặc có giá trị bao nhiêu? | Phát hiện gian lận, dự đoán điểm |
| Không giám sát | Đầu vào chưa có nhãn mục tiêu | Những nhóm hoặc mối liên hệ nào tồn tại? | Phân cụm khách hàng, kết hợp |
| Tăng cường | Hành động và phản hồi từ môi trường | Hành động nào giúp đạt mục tiêu qua nhiều bước? | Tác nhân chơi trò chơi, xe tự hành |

### 5.5. Chọn theo câu hỏi cần trả lời
Một bài toán có thể được phân loại bằng cách xem đầu ra mong muốn. Nếu đầu ra là một trong các lớp đã định nghĩa, đó là phân loại; nếu là số cần ước lượng, đó là hồi quy. Nếu chưa có đáp án đúng cho từng trường hợp và muốn tìm nhóm, cân nhắc phân cụm. Nếu hệ thống phải chọn hành động rồi nhận phản hồi theo thời gian, cân nhắc học tăng cường. Gợi ý sản phẩm có thể dựa trên phân cụm, kết hợp hoặc học có giám sát tùy dữ liệu và mục tiêu.

## 6. Giải thích chi tiết
Dữ liệu thường được tổ chức thành hàng và cột: hàng là trường hợp, cột là thuộc tính. Ví dụ một hàng có thể mô tả một giao dịch; các cột là số tiền, thời điểm, quốc gia và kết quả kiểm tra gian lận. Khi xây dựng mô hình phát hiện gian lận, các thông tin giao dịch là đặc trưng, còn kết quả gian lận đã xác nhận là nhãn. Nhãn chỉ có sau khi con người hoặc quy trình đáng tin cậy xác định kết quả.

Vector đặc trưng giúp biểu diễn đầu vào thành dạng mô hình có thể xử lý. Tuy vậy, cách biểu diễn phải tôn trọng ý nghĩa dữ liệu. Với màu sắc định danh, gán Red=1, green=2, blue=3 không có nghĩa blue lớn hơn Red. Với kích cỡ áo theo bậc, thứ tự có ý nghĩa nhưng khoảng cách giữa XS và S chưa chắc bằng khoảng cách giữa L và XL. Các bài tiền xử lý sẽ bàn kỹ cách mã hóa và xử lý loại thuộc tính.

> [!TIP] Mẹo nhận diện
> Hãy hỏi “mô hình cần trả lời điều gì?” trước khi chọn thuật toán. Câu trả lời là tên lớp thường dẫn đến phân loại; một con số thường dẫn đến hồi quy.

Chất lượng nhãn quan trọng. Nếu nhãn sai hoặc được tạo theo quy tắc không nhất quán, mô hình có thể học lại sai lệch đó. Cũng cần tránh đưa vào đặc trưng một thông tin chỉ xuất hiện sau khi kết quả đã xảy ra; điều này làm mô hình có vẻ hữu ích trong dữ liệu huấn luyện nhưng không thể dùng đúng lúc dự đoán.

> [!WARNING] Cẩn thận với mã số
> Mã hóa quốc gia hoặc màu thành số chỉ là cách lưu trữ. Nếu mô hình hiểu các mã như đại lượng có thứ tự, kết quả có thể sai nghĩa. Cần chọn cách biểu diễn phù hợp với loại đặc trưng.

Không giám sát không có nghĩa là “không có mục tiêu”. Người phân tích vẫn phải nêu mục tiêu như tìm nhóm khách hàng hoặc khám phá quan hệ giữa các mặt hàng. Tương tự, học tăng cường không chỉ là thử ngẫu nhiên: tác nhân nhận phản hồi, và thiết kế phần thưởng ảnh hưởng mạnh đến hành vi nó học được.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn dự đoán khách hàng có quay lại mua hàng hay không. Mỗi hàng dữ liệu mô tả một khách hàng trong một giai đoạn đã quan sát. Các cột gồm số lần mua, tổng chi tiêu, khu vực và trạng thái đã quay lại.

1. Xác định đầu vào: số lần mua và tổng chi tiêu là đặc trưng số; khu vực là đặc trưng định danh.
2. Xác định mục tiêu: trạng thái quay lại có hai lớp, Có và Không, nên đây là nhãn phân loại.
3. Chọn phương thức: vì dữ liệu lịch sử có cả đặc trưng lẫn nhãn đã biết, dùng học có giám sát.
4. Tạo dự đoán: mô hình nhận đặc trưng của khách hàng mới và dự đoán Có hoặc Không.

Nếu cửa hàng chưa có nhãn quay lại mà muốn tìm các nhóm hành vi tương tự, có thể dùng phân cụm. Nếu muốn ước lượng số tiền khách sẽ chi, mục tiêu trở thành số và bài toán chuyển sang hồi quy.

## 8. Thực hành
Một phòng khám lưu tuổi, số lần tái khám trước đây, loại bảo hiểm và kết quả “có tái khám trong kỳ tiếp theo”. Hãy phân loại các cột và chọn kiểu bài toán nếu mục tiêu là dự đoán kết quả tái khám.

- [ ] Đánh dấu tuổi và số lần tái khám là số nguyên hay số thực.
- [ ] Xác định loại bảo hiểm là định danh hay thứ bậc.
- [ ] Xác định cột nào là nhãn.
- [ ] Chọn phương thức học và dạng bài toán.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tuổi thường là đặc trưng số; có thể lưu số nguyên theo năm hoặc số thực nếu đo chính xác hơn. Số lần tái khám là số nguyên. Loại bảo hiểm là đặc trưng định danh nếu tên các loại không có thứ tự tự nhiên. Kết quả tái khám là nhãn; nếu chỉ có Có/Không thì dùng học có giám sát cho bài toán phân loại.

</details>

## 9. Những lỗi thường gặp
- **Nhầm đặc trưng với nhãn** — đặc trưng là đầu vào mô tả trường hợp; nhãn là mục tiêu cần dự đoán.
- **Nhầm mã số với đặc trưng số** — số dùng làm mã định danh không tự tạo ra thứ tự hay khoảng cách có ý nghĩa.
- **Nhầm phân loại với hồi quy** — phân loại trả về lớp; hồi quy ước lượng giá trị số.
- **Nhầm phân cụm với phân loại** — phân cụm tìm nhóm từ dữ liệu chưa gắn nhãn; phân loại dự đoán lớp dựa trên ví dụ đã có nhãn.

## 10. Giải thích bằng lời của bạn
1. Hãy viết một câu phân biệt dữ liệu, đặc trưng và nhãn.
2. Hãy nêu một ví dụ đặc trưng định danh và giải thích vì sao nó không có thứ tự.
3. Hãy mô tả sự khác nhau giữa hồi quy và phân loại bằng một tình huống.
4. Hãy kể một trường hợp cần tác nhân nhận phản hồi sau hành động.

## 11. Câu hỏi ôn tập

### Câu 1
Trong một hệ thống lọc thư rác có nhãn “spam” hoặc “không spam”, nhãn là gì?

A. Tên miền người gửi  
B. Kết quả spam hoặc không spam  
C. Số từ trong email  
D. Thời điểm nhận thư  

**Đáp án:** B. **Giải thích:** Nhãn là mục tiêu cần dự đoán; các thông tin còn lại có thể được dùng làm đặc trưng.

### Câu 2
Đặc trưng nào dưới đây là định danh?

A. Mức áo XS, S, M, L  
B. Nhiệt độ 0.1, 0.2, 0.3  
C. Màu Red, green, blue  
D. Số lần mua 1, 2, 3  

**Đáp án:** C. **Giải thích:** Màu sắc là các nhóm không có thứ tự tự nhiên; kích cỡ có bậc, nhiệt độ là số thực và số lần mua là số đếm.

### Câu 3
Một nhóm muốn chia khách hàng thành các nhóm tương tự khi chưa có nhãn nhóm đúng. Cách tiếp cận nào phù hợp nhất?

A. Phân cụm trong học không giám sát  
B. Hồi quy trong học có giám sát  
C. Phân loại trong học có giám sát  
D. Học tăng cường qua phần thưởng  

**Đáp án:** A. **Giải thích:** Phân cụm tìm nhóm dựa trên độ tương tự mà không cần nhãn lớp cho từng khách hàng.

### Câu 4
(Chọn nhiều) Hoạt động nào có thể là ví dụ của học có giám sát?

A. Tìm mặt hàng thường được mua cùng nhau khi không có nhãn  
B. Gom khách hàng theo hành vi mà chưa định nghĩa nhóm  
C. Ước lượng điểm số từ dữ liệu đã có điểm  
D. Phân loại ảnh bằng ví dụ ảnh đã gắn nhãn  

**Đáp án:** C, D. **Giải thích:** Hồi quy điểm số và phân loại ảnh đều học từ các cặp đầu vào với mục tiêu đã biết; hai lựa chọn còn lại mô tả khám phá không giám sát.

### Câu 5
Đúng hay sai: Đặc trưng phân loại định danh được gán các số 1, 2, 3 thì các nhóm đó có thứ tự và khoảng cách toán học tương ứng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mã số có thể chỉ là nhãn thay thế; với loại định danh, số mã không biểu diễn thứ tự hoặc khoảng cách tự nhiên.

### Câu 6
Một mô hình dự đoán số tiền khách hàng có thể chi. Đây là bài toán gì?

A. Phân cụm vì khách hàng có thể chia nhóm  
B. Phân loại vì đầu ra được dự đoán từ dữ liệu  
C. Khai phá kết hợp vì tiền liên quan đến mua hàng  
D. Hồi quy vì đầu ra là một giá trị số  

**Đáp án:** D. **Giải thích:** Khi mục tiêu là ước lượng giá trị số, bài toán thuộc hồi quy.

### Câu 7
Trong học tăng cường, điều gì giúp tác nhân điều chỉnh hành động?

A. Nhãn cố định gắn với mọi đầu vào  
B. Phản hồi như phần thưởng sau khi tương tác  
C. Danh sách các nhóm được đặt tên sẵn  
D. Vector đặc trưng không có môi trường  

**Đáp án:** B. **Giải thích:** Tác nhân tương tác với môi trường và dùng phản hồi để cải thiện lựa chọn hành động.

### Câu 8
Vì sao loại bảo hiểm thường được xem là đặc trưng định danh?

**Đáp án:** Vì tên các loại bảo hiểm biểu thị các nhóm khác nhau nhưng thường không có trật tự tự nhiên. Gán số cho từng loại chỉ là mã hóa, không khiến loại này “lớn hơn” loại kia.

## 12. Tóm tắt kiến thức
- Bộ dữ liệu gồm các trường hợp; đặc trưng mô tả đầu vào, còn nhãn là mục tiêu cần dự đoán.
- Đặc trưng có thể là số nguyên, số thực, định danh, thứ bậc hoặc logic.
- Học có giám sát dùng dữ liệu có nhãn; phân loại dự đoán lớp, hồi quy dự đoán số.
- Học không giám sát khám phá nhóm hoặc quan hệ khi không có nhãn mục tiêu.
- Học tăng cường dùng hành động và phản hồi từ môi trường để hướng tới mục tiêu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python
- Nhập môn học máy có giám sát và không giám sát
- Đặc trưng số, định danh và thứ bậc
- Học tăng cường và tác tử

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Tổng quan AI và khoa học dữ liệu](./03-on-tap-tong-quan-ai-va-khoa-hoc-du-lieu.md) để củng cố cách phân biệt khái niệm và phương thức học trước khi chuyển sang huấn luyện mô hình.
