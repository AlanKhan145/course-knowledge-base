---
id: "gda-prepare--04"
title: "Các loại và định dạng dữ liệu: định tính, định lượng, rời rạc, liên tục, có cấu trúc"
description: "Phân loại dữ liệu theo ý nghĩa, cách đo lường, nguồn gốc và mức độ tổ chức để chọn cách phân tích phù hợp."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "phan-loai-du-lieu", "du-lieu-co-cau-truc"]
objectives:
  - "Giải thích và phân biệt dữ liệu định tính, định lượng, rời rạc và liên tục."
  - "So sánh dữ liệu danh nghĩa với dữ liệu thứ bậc."
  - "Phân loại dữ liệu theo nơi tạo ra và mức độ cấu trúc."
  - "Vận dụng các phân loại để đánh giá dữ liệu phim và chọn cách phân tích."
prerequisites:
  - "Nguồn gốc dữ liệu và cách chọn dữ liệu phù hợp với nhu cầu"
assessment: true
---

# Các loại và định dạng dữ liệu: định tính, định lượng, rời rạc, liên tục, có cấu trúc

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn phân biệt dữ liệu theo nội dung, cách đo, nguồn gốc và cấu trúc. Phân loại đúng giúp chọn phép so sánh phù hợp và tránh coi mọi giá trị viết bằng số là cùng một loại dữ liệu.

## 1. Tổng quan

Khi chọn giữa hai bộ phim, sở thích như muốn hồi hộp hay muốn cười có thể định hướng quyết định ban đầu. Nếu còn phân vân, ta có thể dùng dữ liệu về thể loại, điểm đánh giá, thời lượng và năm phát hành để so sánh có căn cứ hơn. Những trường dữ liệu ấy không cùng loại: có trường mô tả, có trường là con số đo đếm, và chúng có thể được tổ chức theo những cách khác nhau. Bài này nằm trong Module 1, sau phần tìm hiểu nguồn dữ liệu và trước phần học mô hình dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích và phân biệt dữ liệu định tính, định lượng, rời rạc và liên tục.
- [ ] So sánh dữ liệu danh nghĩa với dữ liệu thứ bậc.
- [ ] Phân loại dữ liệu theo nơi tạo ra và mức độ cấu trúc.
- [ ] Vận dụng các phân loại để đánh giá dữ liệu phim và chọn cách phân tích.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Nguồn gốc dữ liệu và cách chọn dữ liệu phù hợp với nhu cầu](./03-nguon-goc-du-lieu-va-chon-du-lieu-phu-hop.md). Hãy nhớ rằng dữ liệu cần được chọn theo câu hỏi phân tích, và một bảng dữ liệu có thể chứa nhiều loại trường khác nhau. Cùng một bộ dữ liệu cũng có thể được mô tả theo nhiều chiều, chẳng hạn vừa là dữ liệu nội bộ, vừa có cấu trúc.

## 4. Thử đoán trước

1. Điểm đánh giá 4,5 sao là dữ liệu định tính hay định lượng? Có thứ tự không?
2. Chiều cao của một tòa nhà chọc trời là dữ liệu rời rạc hay liên tục?
3. Bình luận văn bản có thể chứa cấu trúc nào dù chưa được sắp thành bảng?

## 5. Kiến thức cốt lõi

### 5.1. Định tính và định lượng

**Qualitative data** (dữ liệu định tính) mô tả đặc điểm hoặc thuộc tính, thay vì biểu diễn số lượng. Thể loại phim như hành động, hài, kinh dị là định tính. Cảm nhận như hay, dở, thú vị cũng là định tính; chúng cho biết tính chất hoặc đánh giá, không trực tiếp cho biết bao nhiêu.

**Quantitative data** (dữ liệu định lượng) có thể đo lường hoặc biểu diễn thành lượng số. Điểm đánh giá, số người xem và doanh thu là ví dụ. Tuy vậy, con số không phải lúc nào cũng có ý nghĩa số lượng: mã phim “1042” có thể chỉ là nhãn nhận dạng.

### 5.2. Rời rạc và liên tục

**Discrete data** (dữ liệu rời rạc) nhận các giá trị riêng biệt, thường là kết quả đếm. Số phim một đạo diễn đã sản xuất hoặc số phần trong một bộ phim thường là số nguyên; không có 2,4 phần phim theo cách đếm thông thường.

**Continuous data** (dữ liệu liên tục) có thể nhận bất kỳ giá trị nào trong một khoảng đo. Chiều cao tòa nhà và thời lượng phim là ví dụ. Thời lượng có thể được ghi thành phút nguyên để tiện dùng, nhưng thời gian thực có thể đo chính xác hơn đến giây hoặc phần giây. Doanh thu cũng có thể biến thiên liên tục trong một khoảng, tùy độ chính xác và đơn vị ghi nhận.

### 5.3. Danh nghĩa và thứ bậc

**Nominal data** (dữ liệu danh nghĩa) là các tên hoặc loại không có thứ tự tự nhiên. Thể loại hài, kinh dị và lãng mạn không xếp từ thấp đến cao. Có thể đếm số phim mỗi thể loại, nhưng không thể lấy “kinh dị trừ hài” để tạo ra một khoảng có ý nghĩa.

**Ordinal data** (dữ liệu thứ bậc) có thứ tự, nhưng khoảng cách giữa các mức không được xác định rõ. Xếp hạng phim từ 1 đến 5 sao cho biết mức cao thấp; chênh lệch giữa 1 và 2 sao không nhất thiết bằng chênh lệch giữa 4 và 5 sao. Điểm số có thể được lưu dưới dạng số, nhưng cần hiểu quy tắc tạo điểm trước khi tính toán.

### 5.4. Nguồn gốc và cấu trúc

**Internal data** (dữ liệu nội bộ) được thu thập và lưu trong hệ thống của tổ chức, chẳng hạn thông tin phim trong cơ sở dữ liệu của một nền tảng phát trực tuyến. **External data** (dữ liệu bên ngoài) được tạo ra hoặc tồn tại bên ngoài tổ chức, chẳng hạn đánh giá phim từ IMDb hoặc Rotten Tomatoes.

**Structured data** (dữ liệu có cấu trúc) được tổ chức theo định dạng nhất định nên dễ tìm, lọc và phân tích. Bảng phim có cột tên phim, thể loại và điểm đánh giá là ví dụ. **Unstructured data** (dữ liệu không có cấu trúc) không được tổ chức theo định dạng dễ nhận biết để phân tích trực tiếp; bình luận tự do của khán giả là ví dụ. Dữ liệu không cấu trúc vẫn có thể có cấu trúc nội bộ, như câu, từ, dấu câu hoặc quy ước định dạng.

| Chiều phân loại | Loại | Ví dụ về phim |
|---|---|---|
| Ý nghĩa | Định tính | Thể loại, cảm nhận |
| Ý nghĩa | Định lượng | Điểm, lượng người xem, doanh thu |
| Cách đo | Rời rạc | Số phần phim |
| Cách đo | Liên tục | Thời lượng |
| Thang đo | Danh nghĩa | Thể loại |
| Thang đo | Thứ bậc | Xếp hạng sao |
| Nguồn gốc | Nội bộ / bên ngoài | Cơ sở dữ liệu nền tảng / IMDb |
| Tổ chức | Có cấu trúc / không có cấu trúc | Bảng / bình luận tự do |

Các hàng trong bảng là những chiều phân loại độc lập. Một điểm sao có thể vừa định lượng theo cách lưu trữ, vừa thứ bậc theo ý nghĩa. Dữ liệu phim từ hệ thống nội bộ vẫn có thể là bảng có cấu trúc.

## 6. Giải thích chi tiết

Phân loại giúp chọn phép phân tích phù hợp. Với thể loại phim, ta có thể đếm số phim từng loại hoặc so sánh điểm trung bình giữa các thể loại. Với số người xem, ta có thể tính tổng hoặc trung bình. Với số sao, nên nhớ rằng thứ tự được xác định nhưng khoảng cách có thể không đồng đều; không nên mặc định mọi phép toán đều diễn giải được như trên thước đo chính xác.

> [!TIP] Mẹo
> Hãy hỏi hai câu: “Giá trị này mô tả loại gì hay đo bao nhiêu?” và “Nếu là số, nó được đếm hay đo trên một thang liên tục?”

> [!WARNING] Cảnh báo
> Đừng kết luận dữ liệu định lượng chỉ vì ô chứa chữ số. Mã phim, số điện thoại hoặc mã bưu chính thường là nhãn; cộng các mã đó không tạo ra kết quả có ý nghĩa.

Nguồn gốc và cấu trúc trả lời các câu hỏi khác. “Nội bộ hay bên ngoài?” cho biết dữ liệu đến từ đâu so với tổ chức. “Có cấu trúc hay không?” cho biết dữ liệu được sắp xếp ra sao. Hai câu hỏi này không thay thế nhau: bình luận IMDb là dữ liệu bên ngoài và thường không có cấu trúc rõ theo hàng-cột; bảng điểm người xem do nền tảng lưu có thể là dữ liệu nội bộ và có cấu trúc.

Dữ liệu không cấu trúc khó phân tích trực tiếp hơn vì mỗi mục dữ liệu không nhất thiết tuân theo các trường nhất quán. Dù vậy, không có cấu trúc rõ không có nghĩa là hoàn toàn không có trật tự. Một bình luận vẫn gồm từ và câu; công việc phân tích có thể cần bước xử lý để rút ra thông tin hữu ích. Bài về mô hình dữ liệu sẽ đi sâu hơn vào các cấp độ và kỹ thuật tổ chức dữ liệu.

## 7. Ví dụ minh họa

Giả sử bạn cần chọn phim cho một buổi tối và muốn so sánh một danh sách phim từ nền tảng xem trực tuyến với đánh giá bên ngoài.

1. Xác định trường: tên phim, thể loại, điểm sao, số người xem, thời lượng và bình luận.
2. Phân loại thể loại là định tính, danh nghĩa vì các thể loại không có thứ tự tự nhiên. Có thể đếm phim hành động và phim hài, nhưng không thể lấy hiệu giữa hai tên thể loại.
3. Phân loại điểm sao là có thứ bậc vì mức sao xếp từ thấp đến cao, còn khoảng cách giữa các mức chưa chắc bằng nhau. Dùng điểm để tham khảo, nhưng cần thận trọng khi diễn giải trung bình.
4. Phân loại số người xem là định lượng, rời rạc vì đó là số lượng đếm được. Thời lượng là định lượng, liên tục vì có thể đo chi tiết hơn đơn vị phút.
5. Gắn nhãn nguồn và cấu trúc riêng: bảng do nền tảng lưu là nội bộ, có cấu trúc; bình luận từ IMDb hoặc Rotten Tomatoes là bên ngoài và thường là văn bản không có cấu trúc rõ.
6. So sánh theo mục tiêu: nếu muốn vui, lọc thể loại hài; nếu muốn phim được đánh giá cao, xem xếp hạng; nếu cần phim ngắn, so sánh thời lượng. Mỗi tiêu chí dùng loại dữ liệu khác nhau.

## 8. Thực hành

Một danh sách phim có các trường: thể loại, xếp hạng 1–5 sao, số phần, thời lượng, bình luận tự do và đánh giá lấy từ một dịch vụ bên ngoài. Hãy phân loại từng trường theo chiều phù hợp và nêu một phép phân tích có thể thực hiện.

- [ ] Phân biệt trường định tính và định lượng.
- [ ] Xác định trường rời rạc, liên tục, danh nghĩa hoặc thứ bậc.
- [ ] Xác định bình luận có cấu trúc hay không.
- [ ] Nêu nguồn gốc của đánh giá bên ngoài.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thể loại là định tính, danh nghĩa. Xếp hạng sao là thứ bậc; nó được biểu diễn bằng số nhưng khoảng cách giữa mức không chắc bằng nhau. Số phần là định lượng, rời rạc. Thời lượng là định lượng, liên tục. Bình luận tự do thường không có cấu trúc rõ, dù văn bản có cấu trúc nội bộ như từ và câu. Đánh giá từ dịch vụ ngoài tổ chức là dữ liệu bên ngoài. Có thể đếm số phim mỗi thể loại, so sánh phân bố sao hoặc lọc phim theo thời lượng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm định tính với dữ liệu không có cấu trúc** — thể loại là định tính nhưng có thể nằm gọn trong bảng có cấu trúc.
- **Nhầm số được ghi với dữ liệu định lượng** — mã phim là số viết ra nhưng thường chỉ là nhãn.
- **Nhầm thứ bậc với khoảng cách bằng nhau** — mức sao có thứ tự, nhưng khoảng giữa các mức không được bảo đảm bằng nhau.
- **Nhầm nguồn gốc với cấu trúc** — “bên ngoài” nói dữ liệu đến từ đâu; “có cấu trúc” nói cách dữ liệu được tổ chức.

## 10. Giải thích bằng lời của bạn

1. Giải thích bằng ví dụ của riêng bạn sự khác nhau giữa định tính và định lượng.
2. Mô tả vì sao số lượng phim rời rạc còn chiều cao liên tục.
3. Nêu một ví dụ danh nghĩa và một ví dụ thứ bậc, rồi giải thích điểm khác biệt.
4. Giải thích vì sao một tổ chức có thể có cả dữ liệu nội bộ có cấu trúc lẫn dữ liệu bên ngoài không có cấu trúc rõ.

## 11. Câu hỏi ôn tập

### Câu 1

Chiều cao của một tòa nhà chọc trời thuộc loại dữ liệu nào?

A. Rời rạc  
B. Định tính  
C. Liên tục  
D. Danh nghĩa  

**Đáp án:** C. **Giải thích:** Chiều cao được đo trên một khoảng và có thể ghi với nhiều mức độ chính xác. Rời rạc thường là số đếm; định tính mô tả thuộc tính; danh nghĩa là loại không có thứ tự.

### Câu 2

Một nền tảng lưu thông tin phim trong cơ sở dữ liệu nội bộ. Cách mô tả nào phù hợp nhất?

A. Dữ liệu nội bộ  
B. Dữ liệu bên ngoài  
C. Dữ liệu liên tục  
D. Dữ liệu thứ bậc  

**Đáp án:** A. **Giải thích:** Dữ liệu do hệ thống của tổ chức lưu là nội bộ. Các lựa chọn còn lại lần lượt nói về nguồn ngoài, kiểu đo liên tục và thang có thứ tự.

### Câu 3

Điều gì phân biệt dữ liệu thứ bậc với dữ liệu danh nghĩa?

A. Dữ liệu thứ bậc luôn là văn bản  
B. Dữ liệu thứ bậc có thứ tự, nhưng khoảng cách giữa các mức không xác định rõ  
C. Dữ liệu danh nghĩa luôn là số đếm  
D. Dữ liệu danh nghĩa có khoảng cách bằng nhau  

**Đáp án:** B. **Giải thích:** Thứ bậc có trật tự nhưng không bảo đảm khoảng cách bằng nhau. Danh nghĩa chỉ phân nhóm không có thứ tự; hai loại đều có thể được ghi bằng chữ hoặc mã.

### Câu 4

Những đặc điểm nào áp dụng cho dữ liệu không có cấu trúc? (chọn nhiều)

A. Không được tổ chức theo cách dễ nhận biết để phân tích trực tiếp  
B. Luôn vừa vặn trong hàng và cột cố định  
C. Có thể có cấu trúc nội bộ như từ, câu hoặc quy ước định dạng  
D. Không thể chứa bất kỳ mẫu hay trật tự nào  

**Đáp án:** A, C. **Giải thích:** Dữ liệu không cấu trúc thiếu cách tổ chức dễ nhận biết, nhưng vẫn có thể có cấu trúc nội bộ. B mô tả dữ liệu bảng có cấu trúc; D khẳng định quá mức vì văn bản vẫn có mẫu.

### Câu 5

Thể loại phim như hài, kinh dị và lãng mạn là dữ liệu gì?

A. Liên tục  
B. Rời rạc  
C. Thứ bậc  
D. Danh nghĩa  

**Đáp án:** D. **Giải thích:** Các thể loại là nhóm không có thứ tự tự nhiên. Rời rạc và liên tục nói về cách đo; thứ bậc cần có thứ tự.

### Câu 6

Thuật ngữ nào chỉ dữ liệu được tạo ra và tồn tại bên ngoài một tổ chức?

A. Ngoại vi  
B. Đa bên  
C. Nội bộ  
D. Bên ngoài  

**Đáp án:** D. **Giải thích:** Dữ liệu bên ngoài có nguồn gốc ngoài tổ chức. Nội bộ được lưu trong hệ thống tổ chức; ngoại vi và đa bên không phải thuật ngữ phân loại được hỏi ở đây.

### Câu 7

Đúng hay sai: Số sao đánh giá là dữ liệu thứ bậc vì các mức có thứ tự, nhưng khoảng cách giữa các mức không nhất thiết bằng nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thang sao xếp hạng mức đánh giá. Việc biểu diễn bằng số không tự chứng minh rằng các khoảng giữa các mức bằng nhau.

### Câu 8

Nêu ngắn gọn một điểm khác nhau giữa dữ liệu rời rạc và dữ liệu liên tục, kèm một ví dụ cho mỗi loại.

**Đáp án:** Dữ liệu rời rạc nhận các giá trị đếm riêng biệt, như số phần của một bộ phim. Dữ liệu liên tục được đo trong một khoảng, như thời lượng phim hoặc chiều cao tòa nhà.

## 12. Tóm tắt kiến thức

- Dữ liệu định tính mô tả loại hoặc thuộc tính; dữ liệu định lượng biểu diễn lượng đo hoặc đếm.
- Dữ liệu rời rạc thường là số đếm; dữ liệu liên tục được đo trên một khoảng.
- Danh nghĩa không có thứ tự; thứ bậc có thứ tự nhưng khoảng cách giữa mức không rõ.
- Nội bộ và bên ngoài phân loại theo nơi tạo ra; có cấu trúc và không có cấu trúc phân loại theo cách tổ chức.
- Một trường có thể mang nhiều nhãn phân loại cùng lúc; hãy dựa vào ý nghĩa của dữ liệu để chọn cách phân tích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Mô hình dữ liệu: các cấp độ, kỹ thuật và vai trò của dữ liệu có cấu trúc](./05-mo-hinh-du-lieu-va-du-lieu-co-cau-truc.md) để tìm hiểu cách tổ chức dữ liệu và cách mô hình hóa hỗ trợ phân tích.
