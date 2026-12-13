---
id: "gda-analyze--03"
title: "Sắp xếp, lọc và bảng chéo: khái niệm và lợi ích"
description: "Giải thích cách sắp xếp, lọc và dùng bảng chéo để tổ chức dữ liệu, tập trung vào thông tin cần phân tích."
order: 3
duration: 20
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sap-xep-du-lieu", "loc-du-lieu", "bang-cheo"]
objectives:
  - "Giải thích mục đích và lợi ích của sắp xếp dữ liệu."
  - "Phân biệt sắp xếp với lọc và nêu cách lọc hỗ trợ phân tích."
  - "Mô tả bảng chéo và lợi ích của việc nhóm, tóm tắt dữ liệu."
  - "Chọn thao tác phù hợp cho một tình huống phân tích đơn giản."
prerequisites:
  - "Tổ chức dữ liệu: bảng, trường, kiểu dữ liệu và cấu trúc cơ sở dữ liệu"
assessment: true
---

# Sắp xếp, lọc và bảng chéo: khái niệm và lợi ích

> [!SUMMARY] Tóm tắt nhanh
> Sắp xếp thay đổi thứ tự hiển thị, lọc giới hạn những hàng đang hiển thị, còn bảng chéo tổ chức và tóm tắt dữ liệu theo tiêu chí. Chọn đúng thao tác giúp bạn tìm thông tin nhanh hơn và nhận ra mẫu dữ liệu rõ hơn.

## 1. Tổng quan

Một bảng dữ liệu có thể chứa nhiều hàng và nhiều cột, nhưng thứ tự ban đầu thường không giúp trả lời câu hỏi phân tích. Nhà phân tích có thể sắp xếp để xếp hạng hoặc gom các giá trị tương tự cạnh nhau, lọc để tập trung vào một tập con, hay dùng bảng chéo để nhóm và tóm tắt. Những thao tác này hỗ trợ giai đoạn phân tích bằng cách làm dữ liệu dễ đọc hơn. Bài này giới thiệu khái niệm và lợi ích; các bài tiếp theo sẽ hướng dẫn thao tác sắp xếp cụ thể trong bảng tính và SQL.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và lợi ích của sắp xếp dữ liệu.
- [ ] Phân biệt sắp xếp với lọc và nêu cách lọc hỗ trợ phân tích.
- [ ] Mô tả bảng chéo và lợi ích của việc nhóm, tóm tắt dữ liệu.
- [ ] Chọn thao tác phù hợp cho một tình huống phân tích đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm các khái niệm về hàng, cột, trường và kiểu dữ liệu trong [Tổ chức dữ liệu: bảng, trường, kiểu dữ liệu và cấu trúc cơ sở dữ liệu](./02-to-chuc-du-lieu-bang-truong-va-kieu-du-lieu.md).

Hai điều cần nhớ:

- Mỗi hàng thường mô tả một đối tượng hoặc sự kiện; mỗi cột mô tả một thuộc tính của đối tượng đó.
- Giá trị trong cùng một cột nên có kiểu và ý nghĩa nhất quán. Chẳng hạn, cột số lượng cần chứa số lượng, không lẫn tên địa điểm.

## 4. Thử đoán trước

1. Bạn muốn tìm khu nghỉ dưỡng có nhiều đường trượt nhất: nên sắp xếp hay lọc trước?
2. Bạn chỉ muốn xem các khu nghỉ dưỡng ở một quốc gia cụ thể: thao tác nào phù hợp?
3. Nếu muốn nhìn số khu nghỉ dưỡng theo từng quốc gia, bảng chéo có thể giúp gì?

## 5. Kiến thức cốt lõi

### 5.1. Sắp xếp tạo thứ tự có ý nghĩa

**Sorting** (sắp xếp) là quá trình đặt các hàng dữ liệu theo một thứ tự có ý nghĩa để dễ hiểu, phân tích và trực quan hóa. Thứ tự có thể dựa trên một chỉ số cụ thể do người dùng chọn, chẳng hạn tên, số thang máy hoặc diện tích.

Mục đích thường gặp là xếp hạng các đối tượng theo chỉ số. Sắp xếp số lượng từ lớn đến nhỏ có thể đưa giá trị cao nhất lên đầu; sắp xếp tên từ A đến Z giúp tìm hoặc so sánh tên thuận tiện. Thứ tự tăng dần và giảm dần là hai lựa chọn phổ biến; với văn bản, ta thường dùng thứ tự chữ cái.

Sắp xếp có thể thực hiện trong bảng tính, cơ sở dữ liệu SQL hoặc bảng trong tài liệu. Khi bộ dữ liệu lớn, SQL thường là cách phù hợp để sắp xếp kết quả truy vấn. Bài này chỉ nêu các công cụ ở mức khái niệm; thao tác cụ thể sẽ được học sau.

### 5.2. Lọc tập trung vào hàng cần thiết

**Filtering** (lọc) là quá trình chỉ hiển thị dữ liệu đáp ứng một tiêu chí cụ thể và tạm ẩn các dữ liệu còn lại. Tiêu chí có thể là một địa điểm, một khoảng giá trị hoặc trạng thái dữ liệu.

Lọc hữu ích khi câu hỏi phân tích chỉ liên quan đến một phần bảng. Bạn cũng có thể lọc để tìm dữ liệu có khả năng bị lỗi, chẳng hạn các hàng thiếu tên hoặc có giá trị ngoài phạm vi hợp lý. Lọc tiết kiệm thời gian vì bạn không phải rà từng hàng để tìm dữ liệu cần thiết. Hầu hết bảng tính và cơ sở dữ liệu SQL đều hỗ trợ lọc bằng những cách khác nhau.

### 5.3. Bảng chéo tổ chức và tóm tắt dữ liệu

**Pivot table** (bảng chéo, hay bảng tổng hợp) là công cụ tóm tắt dữ liệu, cho phép sắp xếp, tổ chức lại, nhóm, đếm, tính tổng hoặc tính trung bình. Thay vì xem tất cả hàng chi tiết, bạn có thể nhóm dữ liệu theo các tiêu chí để nhìn phần tổng quan.

Các mục trong bảng chéo có thể được sắp xếp tăng dần hoặc theo danh sách tùy chỉnh. Nếu không chỉ định danh sách tùy chỉnh, thứ tự tăng dần thường được dùng mặc định. Điều này có thể giúp các nhóm dễ so sánh và dễ tìm hơn.

Trong bộ dữ liệu khu nghỉ dưỡng trượt tuyết, bạn có thể tổ chức các khu nghỉ dưỡng theo bang, lãnh thổ hoặc quốc gia, rồi sắp xếp tên các nhóm theo thứ tự chữ cái. Bảng chéo cũng có thể giúp đếm số khu nghỉ dưỡng theo từng địa điểm hoặc tóm tắt một chỉ số theo nhóm. Bài này chỉ giới thiệu khái niệm; thao tác tạo bảng tổng hợp sẽ được học ở phần sau của khóa.

### 5.4. Chọn thao tác theo câu hỏi

| Nhu cầu | Thao tác phù hợp | Điều thay đổi |
|---|---|---|
| Xếp hạng khu nghỉ dưỡng theo diện tích | Sắp xếp | Thứ tự các hàng |
| Chỉ xem khu nghỉ dưỡng ở một quốc gia | Lọc | Những hàng được hiển thị |
| Đếm khu nghỉ dưỡng theo bang hoặc quốc gia | Bảng chéo | Cách nhóm và phần tóm tắt |
| Xem các hàng thuộc một nhóm theo tên | Lọc rồi sắp xếp | Tập hàng hiển thị và thứ tự |

## 6. Giải thích chi tiết

Sắp xếp không tự làm thay đổi giá trị trong một hàng; nó thay đổi vị trí hàng theo cột được chọn. Khi sắp xếp theo một cột, các dữ liệu của hàng cần đi cùng nhau. Nếu chỉ sắp xếp riêng một cột mà bỏ các cột khác, tên khu nghỉ dưỡng có thể bị ghép nhầm với số thang máy hoặc diện tích. Những rủi ro thao tác đó sẽ được thực hành trong bài về Sort sheet và Sort range.

Lọc cũng không đồng nghĩa với xóa. Các hàng không đáp ứng tiêu chí thường chỉ bị ẩn khỏi chế độ xem hiện tại; khi bỏ lọc, chúng có thể xuất hiện trở lại. Vì vậy, nếu bạn muốn loại bỏ dữ liệu khỏi tập phân tích, cần xác nhận rõ yêu cầu và cách thực hiện thay vì nhầm trạng thái ẩn với xóa thật.

> [!TIP] Mẹo
> Hãy diễn đạt câu hỏi trước khi chọn thao tác. “Ai đứng đầu?” thường cần sắp xếp; “chỉ xem nhóm nào?” cần lọc; “mỗi nhóm có bao nhiêu?” thường cần bảng chéo.

Một bảng chéo tóm tắt dữ liệu theo nhóm, nên có thể làm mất chi tiết từng hàng trong cách trình bày. Ví dụ, bảng đếm theo quốc gia trả lời câu hỏi về số lượng theo nhóm, nhưng không cho biết ngay tên từng khu nghỉ dưỡng. Hãy giữ dữ liệu chi tiết để có thể quay lại kiểm tra khi cần.

> [!WARNING] Cảnh báo
> Bảng chéo chỉ tóm tắt đúng khi cột được nhóm và cột được tính có ý nghĩa rõ ràng. Nếu kiểu dữ liệu lẫn lộn hoặc giá trị địa điểm viết không thống nhất, các nhóm có thể bị tách sai hoặc kết quả đếm gây hiểu nhầm.

Một bảng tính là lựa chọn quen thuộc khi dữ liệu ở quy mô vừa và cần thao tác trực quan. SQL hữu ích khi làm việc với dữ liệu trong cơ sở dữ liệu, nhất là khi tập dữ liệu lớn hoặc cần lặp lại thao tác trong truy vấn. Bảng trong tài liệu có thể phù hợp để trình bày dữ liệu đã chọn hoặc kết quả đã chuẩn bị. Công cụ cần dựa trên nơi dữ liệu đang nằm, quy mô dữ liệu và cách bạn cần chia sẻ kết quả.

## 7. Ví dụ minh họa

Giả sử một công ty thiết kế khu nghỉ dưỡng trượt tuyết muốn so sánh các khu nghỉ dưỡng cạnh tranh. Bảng có các cột tên khu nghỉ dưỡng, bang/quốc gia, số thang máy, số đường trượt và diện tích. Nhân viên phân tích cần trả lời ba câu hỏi: khu nào có nhiều đường trượt, khu nào thuộc một quốc gia nhất định, và có bao nhiêu khu theo từng quốc gia.

1. **Xếp hạng theo số đường trượt.** Sắp xếp cột số đường trượt theo thứ tự giảm dần. Các khu có số đường trượt lớn sẽ xuất hiện ở đầu, phù hợp để so sánh theo chỉ số.
2. **Tập trung vào một địa điểm.** Lọc cột bang/quốc gia theo quốc gia cần khảo sát. Các hàng khác tạm ẩn, giúp nhân viên chỉ xem phần liên quan.
3. **Tóm tắt theo địa điểm.** Tạo bảng chéo, nhóm theo bang, lãnh thổ hoặc quốc gia và đếm số khu nghỉ dưỡng. Sau đó sắp xếp các tên nhóm theo thứ tự chữ cái để dễ tra cứu.
4. **Kiểm tra lại ý nghĩa.** Xác nhận cột dùng để nhóm có giá trị nhất quán, rồi đối chiếu một vài hàng chi tiết với bảng gốc nếu kết quả bất ngờ.

Mỗi thao tác trả lời một kiểu câu hỏi. Sắp xếp cho biết thứ tự tương đối; lọc giới hạn tập hàng đang xem; bảng chéo gom nhiều hàng thành kết quả theo nhóm.

## 8. Thực hành

Bạn có bảng tính các khu nghỉ dưỡng với tên, bang/quốc gia, số thang máy, số đường trượt và diện tích. Hãy tự xác định thao tác phù hợp cho từng yêu cầu:

- [ ] Tìm khu nghỉ dưỡng có diện tích lớn nhất.
- [ ] Chỉ xem các khu nghỉ dưỡng thuộc một quốc gia bạn chọn.
- [ ] Đếm số khu nghỉ dưỡng theo bang, lãnh thổ hoặc quốc gia.
- [ ] Nêu một kiểm tra cần làm để các nhóm địa điểm không bị chia tách do cách viết khác nhau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Với diện tích lớn nhất, sắp xếp diện tích giảm dần; hàng đầu tiên là ứng viên có diện tích lớn nhất.
- Với một quốc gia, lọc cột bang/quốc gia theo giá trị cần xem.
- Để đếm theo địa điểm, dùng bảng chéo, nhóm theo bang, lãnh thổ hoặc quốc gia và đếm số khu nghỉ dưỡng.
- Kiểm tra các cách viết có thống nhất không, ví dụ tên quốc gia có khoảng trắng thừa hoặc biến thể chính tả. Nếu chúng khác nhau, bảng chéo có thể xem chúng là các nhóm khác nhau.

</details>

## 9. Những lỗi thường gặp

- **Nhầm sắp xếp với lọc** — sắp xếp đổi thứ tự hàng; lọc chỉ hiển thị hàng thỏa tiêu chí.
- **Nhầm lọc với xóa** — lọc thường ẩn hàng khỏi chế độ xem; xóa loại hàng khỏi dữ liệu và có thể khó khôi phục.
- **Nhầm bảng chéo với bảng dữ liệu gốc** — bảng chéo nhóm và tóm tắt; bảng gốc giữ các hàng chi tiết.
- **Nhầm công cụ với mục tiêu** — bảng tính, SQL và bảng tài liệu là cách thực hiện; trước hết hãy xác định câu hỏi phân tích cần trả lời.

## 10. Giải thích bằng lời của bạn

Hãy viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Sắp xếp dữ liệu là gì, và bạn có thể chọn chỉ số nào để xếp hạng khu nghỉ dưỡng?
2. Một tình huống nào cần lọc thay vì sắp xếp?
3. Bảng chéo hỗ trợ nhóm và tóm tắt dữ liệu ra sao?
4. Vì sao cần kiểm tra tính nhất quán của các giá trị địa điểm trước khi tổng hợp?

## 11. Câu hỏi ôn tập

### Câu 1

Thao tác nào đặt các hàng theo một thứ tự có ý nghĩa dựa trên cột người dùng chọn?

A. Lọc  
B. Sắp xếp  
C. Xóa  
D. Đổi kiểu dữ liệu  

**Đáp án:** B. **Giải thích:** Sắp xếp đặt hàng theo thứ tự dựa trên chỉ số hoặc cột được chọn. Lọc giới hạn hàng hiển thị, xóa loại dữ liệu, còn đổi kiểu dữ liệu thay đổi cách biểu diễn giá trị.

### Câu 2

Bạn chỉ muốn xem các khu nghỉ dưỡng ở một quốc gia cụ thể. Thao tác nào phù hợp nhất?

A. Tính trung bình diện tích  
B. Sắp xếp tên từ A đến Z  
C. Tạo một bản sao của bảng  
D. Lọc theo cột quốc gia  

**Đáp án:** D. **Giải thích:** Lọc theo quốc gia chỉ giữ các hàng phù hợp trong chế độ xem. Sắp xếp tên không giới hạn địa điểm; tính trung bình và sao chép bảng không trả lời yêu cầu này.

### Câu 3

Bạn muốn biết mỗi quốc gia có bao nhiêu khu nghỉ dưỡng. Công cụ nào phù hợp nhất để nhóm và đếm dữ liệu?

A. Bảng chéo  
B. Sắp xếp cột tên  
C. Lọc theo diện tích  
D. Đổi tên bảng  

**Đáp án:** A. **Giải thích:** Bảng chéo có thể nhóm theo quốc gia và đếm số hàng trong mỗi nhóm. Các lựa chọn còn lại không tạo kết quả đếm theo nhóm.

### Câu 4

Những lợi ích nào có thể đạt được khi sắp xếp dữ liệu? (chọn nhiều)

A. Làm dữ liệu dễ hiểu và dễ phân tích hơn  
B. Tự động sửa mọi giá trị bị sai  
C. Nhóm các giá trị tương tự cạnh nhau  
D. Luôn làm giảm số hàng trong bảng  

**Đáp án:** A, C. **Giải thích:** Sắp xếp có thể giúp đọc, phân tích và nhận ra các hàng tương tự cạnh nhau. Nó không tự sửa dữ liệu lỗi và không làm giảm số hàng.

### Câu 5

Lọc dữ liệu thường chỉ ẩn các hàng không thỏa tiêu chí, thay vì xóa chúng khỏi bảng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bộ lọc thường giới hạn những hàng đang hiển thị; bỏ bộ lọc có thể làm các hàng trở lại. Việc xóa là thao tác khác.

### Câu 6

Công cụ nào thường hỗ trợ sắp xếp và lọc dữ liệu? Nêu vai trò của SQL khi bộ dữ liệu lớn.

**Đáp án:** Bảng tính và cơ sở dữ liệu SQL thường hỗ trợ sắp xếp và lọc; sắp xếp cũng có thể áp dụng cho bảng trong tài liệu. SQL hữu ích khi làm việc với bộ dữ liệu lớn trong cơ sở dữ liệu.

### Câu 7

Giải thích ngắn gọn sự khác nhau giữa sắp xếp, lọc và bảng chéo bằng ví dụ khu nghỉ dưỡng trượt tuyết.

**Đáp án:** Sắp xếp đặt các khu nghỉ dưỡng theo số đường trượt hoặc diện tích; lọc chỉ hiển thị các khu thuộc quốc gia được chọn; bảng chéo nhóm theo bang, lãnh thổ hoặc quốc gia để đếm số khu hoặc tóm tắt một chỉ số.

## 12. Tóm tắt kiến thức

- Sắp xếp đặt hàng theo thứ tự có ý nghĩa, thường để xếp hạng hoặc làm dữ liệu dễ hiểu hơn.
- Lọc chỉ hiển thị hàng thỏa tiêu chí, giúp tập trung vào phần dữ liệu cần phân tích hoặc kiểm tra.
- Bảng chéo sắp xếp, tổ chức, nhóm và tóm tắt dữ liệu bằng cách đếm, tính tổng hoặc tính trung bình.
- Bảng tính, SQL và bảng trong tài liệu có thể hỗ trợ các nhu cầu sắp xếp; bảng tính và SQL thường hỗ trợ lọc.
- Chọn thao tác theo câu hỏi, đồng thời kiểm tra dữ liệu và giữ liên hệ giữa các giá trị trong cùng một hàng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Sắp xếp trong bảng tính: Sort sheet và Sort range](./04-sap-xep-trong-bang-tinh-sort-sheet-va-sort-range.md) để thực hành sắp xếp mà vẫn giữ đúng mối liên hệ giữa các cột trong bảng.
