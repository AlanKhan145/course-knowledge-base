---
id: "nmkhdl--23"
title: "Học máy là gì và biểu diễn bài toán"
description: "Giải thích cách học máy cải thiện nhờ kinh nghiệm và biểu diễn bài toán bằng nhiệm vụ, tiêu chí hiệu năng, dữ liệu cùng ánh xạ dự đoán."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "mo-hinh", "du-lieu"]
objectives:
  - "Giải thích học máy và bộ ba nhiệm vụ, tiêu chí hiệu năng, kinh nghiệm."
  - "Biểu diễn đầu vào, nhãn và ánh xạ dự đoán trong bài toán học máy."
  - "Phân biệt hồi quy, phân loại, học có giám sát, không giám sát và bán giám sát."
  - "Vận dụng bộ ba nhiệm vụ, hiệu năng, kinh nghiệm để mô tả một tình huống."
prerequisites:
  - "Ôn tập: Trực quan hóa dữ liệu"
assessment: true
---

# Học máy là gì và biểu diễn bài toán
> [!SUMMARY] Tóm tắt nhanh
> Học máy xây dựng mô hình từ kinh nghiệm để cải thiện kết quả của một nhiệm vụ theo tiêu chí đã chọn. Biểu diễn rõ nhiệm vụ, hiệu năng và kinh nghiệm giúp xác định cần dữ liệu nào và đánh giá dự đoán ra sao.

## 1. Tổng quan

Chương trình thông thường thực hiện quy tắc do con người viết sẵn. Với **machine learning** (học máy), ta cung cấp dữ liệu và cách đánh giá để máy tính tìm quy tắc hữu ích rồi áp dụng cho dữ liệu mới. Học máy là một lĩnh vực con của **artificial intelligence** (trí tuệ nhân tạo). Bài này mở đầu Module Học máy bằng cách xác định bài toán trước khi học sâu hơn về các loại nhiệm vụ và hiện tượng mô hình học quá sát dữ liệu ở bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích học máy và bộ ba nhiệm vụ, tiêu chí hiệu năng, kinh nghiệm.
- [ ] Biểu diễn đầu vào, nhãn và ánh xạ dự đoán trong bài toán học máy.
- [ ] Phân biệt hồi quy, phân loại, học có giám sát, không giám sát và bán giám sát.
- [ ] Vận dụng bộ ba nhiệm vụ, hiệu năng, kinh nghiệm để mô tả một tình huống.

## 3. Kiến thức cần chuẩn bị

Bạn đã học cách chọn và đọc biểu đồ trong [Ôn tập: Trực quan hóa dữ liệu](../05-truc-quan-hoa/04-on-tap-truc-quan-hoa-du-lieu.md). Hãy nhớ mỗi hàng có thể mô tả một quan sát, mỗi cột một thuộc tính. Nhãn là kết quả mong muốn gắn với quan sát, chẳng hạn “thư rác” hoặc “thư thường”.

## 4. Thử đoán trước

1. Làm sao chương trình phân loại thư có thể cải thiện nếu ta không viết quy tắc cho từng email?
2. Giá trị căn hộ nên được dự đoán thành nhãn rời rạc hay một số?
3. Vì sao cần nêu tiêu chí hiệu năng trước khi kết luận mô hình đã tốt hơn?

## 5. Kiến thức cốt lõi

### 5.1. Ý tưởng và câu hỏi trung tâm

Học máy đặt câu hỏi làm sao xây dựng hệ thống máy tính tự cải thiện nhờ kinh nghiệm, và những quy luật cơ bản nào chi phối quá trình học. Cách đặt vấn đề này thường được gắn với Mitchell (2006). Simon (1983) nhấn mạnh việc xây dựng hệ thống tự cải thiện hiệu suất; Alpaydin (2020) mô tả lập trình máy tính để tối ưu một tiêu chí hiệu suất cho nhiệm vụ cụ thể dựa trên dữ liệu và kinh nghiệm quá khứ. Điểm chung là máy dùng kinh nghiệm để làm tốt hơn một việc xác định thay vì chỉ chạy quy tắc bất biến. Học máy không đồng nghĩa với mọi chương trình tự động: cần có cải thiện nhờ kinh nghiệm và có nhiệm vụ cụ thể để đánh giá.

### 5.2. Bộ ba T–P–E

**Task, performance, experience** (nhiệm vụ, tiêu chí hiệu năng, kinh nghiệm) tạo thành bộ ba T–P–E. Máy được xem là học khi hiệu năng P cho nhiệm vụ T cải thiện nhờ kinh nghiệm E.

| Thành phần | Câu hỏi | Ví dụ lọc thư |
|---|---|---|
| T — Nhiệm vụ | Máy cần làm gì? | Dự đoán email nào là thư rác |
| P — Hiệu năng | Đo kết quả tốt đến đâu bằng gì? | Số email được phân loại chính xác |
| E — Kinh nghiệm | Máy học từ dữ liệu nào? | Email mẫu có thuộc tính và nhãn |

Nếu thiếu T, ta không biết máy phải làm việc gì. Thiếu P, “tốt hơn” không có nghĩa đo được. Thiếu E, ta không biết mô hình dựa trên trải nghiệm nào. Một mô tả tốt nói được cả ba phần, không chỉ đặt tên thuật toán.

### 5.3. Đầu vào, đầu ra và ánh xạ

Mô hình học một **mapping** (ánh xạ), tức hàm $f$ biến đầu vào $x$ thành đầu ra $y$: $y=f(x)$. $x$ là quan sát hoặc dữ liệu đầu vào; $y$ là phán đoán, tri thức mới hoặc kết quả tương ứng. Khi học, mô hình tìm một hàm nối ví dụ đã thấy với kết quả phù hợp. Sau đó, với quan sát mới $z$, ta dùng mô hình để suy diễn hoặc dự đoán: $y=f(z)$.

Tập học có thể viết là các đầu vào $x_1, x_2, \ldots, x_N$ và nhãn tương ứng $y_1, y_2, \ldots, y_N$. Chỉ số phải khớp: $y_i$ là phản hồi của chính $x_i$. Một ký hiệu tổng quát đôi khi dùng $N$ và $M$ riêng cho số đầu vào và nhãn; trong bài toán có giám sát thông thường, mỗi đầu vào được ghép với một nhãn nên hai dãy có cùng số phần tử. Bộ dữ liệu này thường được gọi là tập học hoặc tập huấn luyện.

### 5.4. Ba chế độ học

**Supervised learning** (học có giám sát) dùng ví dụ đã có nhãn. Mục tiêu là học hàm $f$ sao cho dự đoán $f(x_i)$ gần với nhãn $y_i$ trên các ví dụ học, tức $y_i \approx f(x_i)$. “Giám sát” nghĩa là có kết quả để đối chiếu.

**Unsupervised learning** (học không giám sát) dùng các quan sát chưa có nhãn mục tiêu. Mô hình có thể tìm cụm dữ liệu hoặc cấu trúc ẩn. Trong mô tả khái quát, đầu ra $y$ có thể đại diện cho cụm hoặc cấu trúc được phát hiện; nó không nhất thiết là nhãn đúng do con người cung cấp.

**Semi-supervised learning** (học bán giám sát) kết hợp dữ liệu có nhãn và không có nhãn: một phần quan sát có kết quả gắn sẵn, phần còn lại chưa có. Cách này hữu ích khi gán nhãn tốn công nhưng vẫn có nhiều dữ liệu thô.

### 5.5. Phân loại và hồi quy

**Classification** (phân loại) dự đoán một giá trị thuộc tập nhãn rời rạc, chẳng hạn {cá, cây, quả, mèo} hoặc “thư rác/thư thường”. **Regression** (hồi quy) dự đoán một giá trị số thực, chẳng hạn giá trị chứng khoán. Hai loại được phân biệt bởi kiểu đầu ra, không phải ở việc đầu vào có là số hay không: đầu vào phân loại vẫn có thể chứa thuộc tính số.

### 5.6. Hai ví dụ T–P–E

Với lọc thư rác, T là dự đoán email nào là thư rác; P có thể là số email được phân loại chính xác; E là tập email mẫu. Mỗi email được biểu diễn bởi tập thuộc tính như từ khóa và được gắn nhãn “thư thường” hoặc “thư rác”.

Với gán nhãn ảnh, T là đưa ra một vài mô tả có ý nghĩa cho ảnh. P có thể xét độ chính xác của nhãn, mức độ trùng khớp giữa nhãn dự đoán và thực tế, hoặc **precision** (độ chính xác), **recall** (độ bao phủ) và **F1-score** (trung bình điều hòa của precision và recall). E là tập ảnh, mỗi ảnh được gán một tập từ mô tả ý nghĩa.

### 5.7. Từ kinh nghiệm đến dự đoán

```mermaid
flowchart LR
A["Quan sát quá khứ"] --> B["Nhãn hoặc cấu trúc"]
B --> C["Học ánh xạ f"]
C --> D["Mô hình"]
D --> E["Quan sát mới z"]
E --> F["Dự đoán y"]
```

## 6. Giải thích chi tiết

T–P–E là khung mô tả bài toán, không phải công thức chọn thuật toán. Hãy nêu hành động máy cần làm bằng động từ cụ thể: phát hiện, xếp loại, ước lượng hoặc gợi ý. Sau đó chọn cách đo gắn với mục tiêu và xác định kinh nghiệm có thể cung cấp: dữ liệu đầu vào, nhãn nếu có, cùng cách ghép các ví dụ.

Mô hình không tự “biết” thư rác theo nghĩa con người. Nó tìm quy luật trong đặc trưng và nhãn được cung cấp. Nếu thư mẫu thiếu kiểu thư hệ thống sẽ gặp, dự đoán có thể kém. Nếu nhãn sai hoặc tiêu chí lệch mục tiêu, mô hình có thể tối ưu đúng điều được đo nhưng vẫn tạo kết quả ít hữu ích.

> [!TIP] Đặt câu hỏi
> Hãy viết một câu cho T, một câu cho P và một câu cho E. Nếu một câu còn mơ hồ, mô tả bài toán chưa đủ rõ.

$f$ là mô hình rút ra từ kinh nghiệm; $f(z)$ là kết quả khi áp dụng nó vào quan sát mới. Có mô hình không đảm bảo mọi dự đoán đều đúng. Cần đánh giá theo tiêu chí phù hợp với nhiệm vụ.

> [!WARNING] Đừng đánh đồng
> Có nhiều dữ liệu không tự động đồng nghĩa với học máy. Nếu dữ liệu không được dùng để cải thiện hiệu năng của một nhiệm vụ, điều đó chưa thể hiện định nghĩa học máy.

P cần phản ánh nhu cầu thực tế. Đếm số phân loại chính xác dễ hiểu, nhưng bỏ sót thư rác và chặn nhầm thư thường có thể gây hậu quả khác nhau. Với ảnh có nhiều nhãn, mức trùng khớp từng nhãn có thể hữu ích hơn việc chỉ xét một nhãn. Vì thế, cách đo cần phù hợp bối cảnh.

> [!NOTE] Cặp dữ liệu
> Trong học có giám sát, mỗi đầu vào và nhãn cần đi cùng nhau. Nếu xáo trộn nhãn độc lập với quan sát, mô hình nhận ví dụ sai cặp và khó học quan hệ cần thiết.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn xây bộ lọc email nội bộ từ thư do nhân viên phân loại.

1. **T:** nhận email và dự đoán thư rác hay thư thường. Vì kết quả thuộc hai nhãn rời rạc, đây là phân loại.
2. **P:** dùng số email được phân loại chính xác làm tiêu chí ban đầu. Khi vận hành, nhóm có thể xem riêng việc bỏ sót thư rác và chặn nhầm thư thường.
3. **E:** tập email mẫu có nội dung hoặc thuộc tính từ khóa cùng nhãn tương ứng. Email thứ $i$ là $x_i$, nhãn của nó là $y_i$.
4. **Học:** mô hình tìm $f$ sao cho $f(x_i)$ phù hợp với $y_i$ trên ví dụ có nhãn.
5. **Dự đoán:** với thư mới $z$, tính $f(z)$ để đưa ra nhãn.

Bộ ba nối mục tiêu với cách đo và dữ liệu. Câu “dùng AI lọc thư” không cho biết đầu vào là gì, đầu ra dạng nào hoặc kết quả tốt được xác định ra sao.

## 8. Thực hành

**Đề bài:** Thư viện muốn ước lượng số ngày một cuốn sách sẽ được mượn trong lần tiếp theo từ các lượt mượn trước. Hãy viết T, P, E; xác định dạng đầu ra và mô tả ánh xạ.

- [ ] Nêu nhiệm vụ bằng một câu.
- [ ] Chọn tiêu chí hiệu năng phù hợp.
- [ ] Nêu ít nhất hai thuộc tính đầu vào và nhãn dự đoán.
- [ ] Phân loại bài toán theo dạng đầu ra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

T là ước lượng số ngày mượn sách trong lần tiếp theo. P có thể đo sai số giữa số ngày dự đoán và thực tế; đầu ra là số nên đây là hồi quy. E là các lượt mượn trước với thuộc tính như loại sách, thời điểm mượn và số ngày thực tế. Mô hình học $f$ từ các cặp $x_i,y_i$ rồi dự đoán $f(z)$ cho lượt mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm T với P** — T là công việc máy cần làm; P là cách đo mức độ hoàn thành.
- **Nhầm kinh nghiệm với mô hình** — E là dữ liệu dùng để học; $f$ là mô hình thu được.
- **Nhầm phân loại với hồi quy** — phân loại trả nhãn rời rạc; hồi quy trả số thực.
- **Nhầm không giám sát với bán giám sát** — không giám sát tìm cấu trúc từ dữ liệu không nhãn; bán giám sát kết hợp phần có nhãn và phần không nhãn.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Học máy khác gì với việc chạy quy tắc cố định?
2. Bộ ba T–P–E làm rõ những quyết định nào?
3. $x$, $y$, $f$ và $z$ đại diện cho điều gì?
4. Vì sao dạng đầu ra quyết định bài toán là phân loại hay hồi quy?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bộ ba T–P–E, P đại diện cho điều gì?

A. Tập thuộc tính mô tả quan sát  
B. Tiêu chí đo hiệu năng của nhiệm vụ  
C. Các ví dụ quá khứ máy dùng để học  
D. Phán đoán do mô hình tạo ra  

**Đáp án:** B. **Giải thích:** P là tiêu chí hiệu năng; A mô tả đầu vào, C gần với E và D là đầu ra.

### Câu 2

Dự đoán giá trị chứng khoán dưới dạng số thực thuộc loại nào?

A. Phân loại vì giá trị lấy từ dữ liệu  
B. Không giám sát vì đầu ra thay đổi  
C. Hồi quy vì dự đoán giá trị số liên tục  
D. Bán giám sát vì có dữ liệu chưa gán nhãn  

**Đáp án:** C. **Giải thích:** Hồi quy dự đoán giá trị số thực; các lựa chọn khác không mô tả kiểu đầu ra đó.

### Câu 3

Tập email huấn luyện có nội dung và nhãn thư thường hoặc thư rác là kinh nghiệm kiểu nào?

A. Có giám sát, vì từng email có nhãn để đối chiếu  
B. Không giám sát, vì email chứa từ khóa  
C. Bán giám sát, vì nhãn là văn bản  
D. Tiêu chí hiệu năng, vì thư có thể phân loại đúng  

**Đáp án:** A. **Giải thích:** Học có giám sát dùng cặp quan sát và nhãn; nội dung văn bản không làm đổi điều đó.

### Câu 4

Học không giám sát có thể tìm ra kết quả nào? (chọn nhiều)

A. Các cụm quan sát có đặc điểm gần nhau  
B. Nhãn đúng do con người cung cấp cho mọi quan sát  
C. Một số cấu trúc ẩn trong dữ liệu  
D. Số ngày thực tế đi kèm mọi đầu vào huấn luyện  

**Đáp án:** A, C. **Giải thích:** Học không giám sát có thể tìm cụm và cấu trúc ẩn; B và D là thông tin có nhãn sẵn.

### Câu 5

Đúng hay sai: Nếu hệ thống cải thiện hiệu năng P cho nhiệm vụ T nhờ kinh nghiệm E, hệ thống được xem là đang học.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là định nghĩa học máy qua nhiệm vụ, hiệu năng và kinh nghiệm.

### Câu 6

Một hệ thống học ánh xạ $f$ từ đầu vào $x$ sang đầu ra $y$. Với quan sát mới $z$, biểu thức dự đoán nào phù hợp?

A. $z=f(y)$  
B. $x=f(z)$  
C. $f=y(x)$  
D. $y=f(z)$  

**Đáp án:** D. **Giải thích:** Mô hình $f$ nhận quan sát mới $z$ và tạo dự đoán $y$.

### Câu 7

Một nhóm gán cho mỗi ảnh tập mô tả ý nghĩa. Nêu nhiệm vụ, tiêu chí hiệu năng và kinh nghiệm phù hợp. **Đáp án:** Nhiệm vụ là gán mô tả phù hợp cho ảnh; có thể đo bằng độ chính xác nhãn, precision, recall, F1-score hoặc mức trùng khớp với nhãn thực tế; kinh nghiệm là tập ảnh đã được gán mô tả. Đây là mô tả có giám sát vì ảnh mẫu có nhãn.

## 12. Tóm tắt kiến thức

- Học máy là lĩnh vực con của trí tuệ nhân tạo, hướng tới cải thiện hiệu năng nhờ kinh nghiệm.
- T–P–E lần lượt là nhiệm vụ, tiêu chí hiệu năng và kinh nghiệm.
- Mô hình học ánh xạ $f$ từ $x$ tới $y$, rồi dùng $y=f(z)$ với quan sát mới.
- Học có giám sát dùng nhãn; học không giám sát tìm cụm hoặc cấu trúc ẩn; học bán giám sát kết hợp dữ liệu có và không nhãn.
- Phân loại dự đoán nhãn rời rạc; hồi quy dự đoán số thực.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Machine Learning của Tom M. Mitchell.
- Pattern Recognition and Machine Learning.
- Supervised learning, unsupervised learning và semi-supervised learning.

## 14. Bài học tiếp theo

Tiếp tục với [Phân loại, hồi quy, không giám sát và overfitting](./02-phan-loai-hoi-quy-khong-giam-sat-va-overfitting.md) để phân biệt các dạng bài toán và hiểu vì sao mô hình có thể học quá sát dữ liệu.
