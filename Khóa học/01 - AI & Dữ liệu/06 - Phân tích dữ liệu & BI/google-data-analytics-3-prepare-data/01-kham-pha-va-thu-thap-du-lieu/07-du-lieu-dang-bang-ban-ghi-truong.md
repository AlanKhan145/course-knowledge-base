---
id: "gda-prepare--07"
title: "Dữ liệu dạng bảng, bản ghi, trường và bảng tính"
description: "Phân biệt hàng, cột, bản ghi, trường và giá trị để đọc, tổ chức và phân tích dữ liệu dạng bảng trong bảng tính."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu-dang-bang", "bang-tinh"]
objectives:
  - "Giải thích cấu trúc hàng và cột của dữ liệu dạng bảng."
  - "Phân biệt bản ghi, trường và giá trị trong một bảng dữ liệu."
  - "Mô tả cách chọn kiểu dữ liệu phù hợp cho các trường."
  - "Vận dụng các khái niệm để đọc và kiểm tra một bảng tính."
prerequisites:
  - "Kiểu dữ liệu trong bảng tính và toán tử Boolean"
assessment: true
---

# Dữ liệu dạng bảng, bản ghi, trường và bảng tính
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn đọc đúng cấu trúc của một bảng dữ liệu: mỗi hàng mô tả một bản ghi, mỗi cột là một trường và mỗi ô chứa một giá trị cụ thể. Phân biệt được các phần này giúp bạn điều hướng bảng tính và phân tích dữ liệu từ nhiều bảng chính xác hơn.

## 1. Tổng quan

Dữ liệu thường được sắp xếp thành bảng để con người và phần mềm dễ đọc, lưu trữ, so sánh. Trong một bảng, các dòng và cột có vai trò khác nhau: dòng gom thông tin về một đối tượng hoặc sự kiện, còn cột cho biết loại thông tin đang được lưu. Khóa học đã giới thiệu kiểu dữ liệu trong bảng tính; bài này dùng hiểu biết đó để nhìn vào cấu trúc của cả bảng. Đây là nền tảng trước khi học cách chuyển dữ liệu giữa dạng rộng và dạng dài.

## 2. Mục tiêu học tập

- [ ] Giải thích cấu trúc hàng và cột của dữ liệu dạng bảng.
- [ ] Phân biệt bản ghi, trường và giá trị trong một bảng dữ liệu.
- [ ] Mô tả cách chọn kiểu dữ liệu phù hợp cho các trường.
- [ ] Vận dụng các khái niệm để đọc và kiểm tra một bảng tính.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Kiểu dữ liệu trong bảng tính và toán tử Boolean](./06-kieu-du-lieu-trong-bang-tinh-va-toan-tu-boolean.md). Hãy nhớ rằng một ô có thể chứa văn bản, số, ngày giờ hoặc giá trị Boolean; kiểu dữ liệu cần phù hợp với cách bạn định sử dụng thông tin. Một bảng tính thường biểu diễn dữ liệu theo hàng và cột, nhưng ý nghĩa của mỗi hàng và cột phụ thuộc vào cách bảng được thiết kế.

## 4. Thử đoán trước

1. Trong danh sách bài hát, một hàng thường đại diện cho điều gì?
2. Nếu một cột ghi “Nghệ sĩ”, cột đó là bản ghi hay trường?
3. Giá trị cụ thể “Có” trong ô yêu thích có vai trò gì?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu dạng bảng

**Tabular data** (dữ liệu dạng bảng) là dữ liệu có cấu trúc đơn giản, được sắp xếp thành hàng và cột. Bảng cho phép xem nhiều quan sát cùng lúc và đối chiếu chúng theo các loại thông tin chung. Ví dụ, bảng danh sách phát có thể lưu tiêu đề, nghệ sĩ, thời lượng và trạng thái yêu thích của từng bài hát.

### 5.2. Hàng là bản ghi, cột là trường

Trong nhiều ngữ cảnh dữ liệu, mỗi **row** (hàng) còn gọi là **record** (bản ghi). Một bản ghi tập hợp thông tin về một đối tượng hoặc một sự kiện cụ thể. Mỗi **column** (cột) còn gọi là **field** (trường), biểu thị một thuộc tính được ghi cho các bản ghi, chẳng hạn tiêu đề bài hát hoặc nghệ sĩ.

Thuật ngữ “bản ghi” và “trường” có thể dùng với mọi loại bảng dữ liệu. Trong giao diện bảng tính, người dùng thường nói “hàng” và “cột” vì đó là vị trí nhìn thấy được. Khi làm việc với cơ sở dữ liệu, người phân tích thường dùng “bản ghi” và “trường”. Khác biệt chủ yếu nằm ở cách gọi theo ngữ cảnh; các khái niệm vẫn chỉ cùng cấu trúc hàng và cột.

### 5.3. Ô chứa giá trị cụ thể

**Value** (giá trị) là mẩu dữ liệu cụ thể trong một ô, tại giao điểm của hàng và cột. Tên trường cho biết loại thông tin; giá trị điền vào cho biết thông tin của bản ghi đó. Chẳng hạn, “Tiêu đề bài hát” là tên trường, còn “Mùa hè xanh” có thể là giá trị tại trường ấy của một bản ghi.

| Thành phần | Vai trò | Ví dụ trong bảng danh sách phát |
|---|---|---|
| Hàng / bản ghi | Tập hợp thông tin về một bài hát | Hàng mô tả một bài hát cụ thể |
| Cột / trường | Một loại thuộc tính dùng chung | Tiêu đề bài hát, nghệ sĩ |
| Ô / giá trị | Dữ liệu cụ thể tại giao điểm hàng và cột | “Mùa hè xanh”, “Nhóm A” |

### 5.4. Trường và kiểu dữ liệu

Các giá trị trong cùng một trường thường nên có kiểu dữ liệu nhất quán. Trường “Tiêu đề bài hát” là văn bản, còn trường “Yêu thích” có thể là Boolean với hai trạng thái như yêu thích hoặc không yêu thích. Trường “Độ dài bài hát” có thể được lưu dưới dạng số nếu cần tính toán thời lượng; nếu lưu theo định dạng thời gian thì kiểu ngày/giờ cũng có thể phù hợp. Cần chọn kiểu dựa trên mục đích xử lý, tránh lưu số dưới dạng văn bản nếu muốn tính toán trực tiếp.

### 5.5. Bảng tính có thể chứa nhiều chủ đề

Trong bảng tính, các bản ghi có thể liên quan đến khách hàng, sản phẩm, hóa đơn hoặc nhiều chủ đề khác. Các trường mô tả chủ đề tương ứng, ví dụ địa chỉ của khách hàng hoặc số tiền của hóa đơn. Khi phân tích nhiều dữ liệu từ các bảng khác nhau, cần hiểu rõ mỗi bảng ghi nhận đối tượng nào, mỗi bản ghi đại diện cho điều gì và từng trường có ý nghĩa ra sao.

## 6. Giải thích chi tiết

Hãy hình dung bảng dữ liệu như một mẫu biểu lặp lại. Mỗi bản ghi là một lần điền mẫu; trường là câu hỏi hoặc nhãn của từng mục; giá trị là câu trả lời cụ thể. Nhờ lặp cùng cấu trúc qua nhiều hàng, bạn có thể so sánh các bài hát theo nghệ sĩ, lọc các bài được yêu thích hoặc tính thời lượng nếu trường thời lượng được lưu dưới dạng có thể tính toán.

Ranh giới giữa các khái niệm rất hữu ích khi kiểm tra lỗi. Nếu một giá trị xuất hiện ở nhầm cột, thông tin có thể bị hiểu sai. Nếu mỗi hàng lại dùng một cách ghi khác nhau cho cùng một thuộc tính, việc so sánh cũng khó hơn. Trước khi phân tích, hãy xác nhận tên trường, ý nghĩa của từng bản ghi và kiểu giá trị dự kiến.

> [!TIP] Mẹo đọc bảng
> Chọn một hàng và diễn đạt thành câu: “Bản ghi này mô tả ___.” Sau đó nhìn từng tiêu đề cột và hỏi: “Trường này cho biết thuộc tính nào?” Cách đọc này nhanh chóng làm rõ đơn vị quan sát và ý nghĩa các trường.

> [!WARNING] Cảnh báo kiểu dữ liệu
> Cùng một thông tin có thể được lưu theo cách không phù hợp với mục đích. Thời lượng dạng văn bản có thể khó đem đi tính tổng hoặc trung bình. Trước khi dùng hàm, hãy kiểm tra kiểu dữ liệu và quy tắc biểu diễn của trường.

Một bảng tính có thể chứa dữ liệu của nhiều chủ đề, nhưng điều đó không có nghĩa mọi thứ nên đặt trong một bảng duy nhất. Nếu một bảng trộn hàng khách hàng, hàng sản phẩm và hàng hóa đơn mà không có quy tắc rõ, người đọc khó biết mỗi hàng đại diện cho điều gì. Khi mở một bảng lạ, hãy xem tiêu đề, vài hàng dữ liệu, kiểu giá trị và các bảng liên quan để hiểu cấu trúc trước khi phân tích.

> [!NOTE] Ghi chú
> “Hàng/cột” mô tả vị trí trong giao diện bảng tính; “bản ghi/trường” nhấn mạnh vai trò dữ liệu. Hai cặp thuật ngữ tương ứng với nhau trong cách trình bày dạng bảng.

## 7. Ví dụ minh họa

Giả sử bạn nhận một bảng tính danh sách phát với các cột “Tiêu đề bài hát”, “Nghệ sĩ”, “Độ dài bài hát” và “Yêu thích”. Một dòng dữ liệu có tiêu đề “Mùa hè xanh”, nghệ sĩ “Nhóm A”, độ dài “03:40” và trạng thái “Có”.

1. Xác định đối tượng mỗi hàng: ở đây mỗi hàng mô tả một bài hát, nên mỗi hàng là một bản ghi.
2. Xác định trường: bốn tiêu đề cột mô tả bốn thuộc tính của bài hát, nên mỗi cột là một trường.
3. Xác định giá trị: “Mùa hè xanh”, “Nhóm A”, “03:40” và “Có” là các giá trị cụ thể trong các ô.
4. Kiểm tra kiểu: tiêu đề và nghệ sĩ là văn bản; “Yêu thích” là Boolean nếu trạng thái chỉ có hai lựa chọn. “Độ dài bài hát” có thể dùng kiểu số để tính toán, hoặc định dạng thời gian phù hợp nếu bảng tính hiểu được giờ, phút, giây.
5. Nêu đơn vị quan sát: mọi phép so sánh ở bảng này nên xem một bài hát là một đơn vị. Nhờ vậy, bạn có thể đếm số bài yêu thích hoặc so sánh bài hát theo nghệ sĩ mà không nhầm một ô với một bản ghi.

Lý do cần làm rõ cấu trúc trước là vì cùng một giá trị có thể mang nghĩa khác khi đứng ở trường khác. “03:40” trong trường thời lượng là thời gian; nếu nó nằm trong cột nghệ sĩ thì có thể báo hiệu dữ liệu bị lệch cột. Tên trường và vị trí hàng giúp phát hiện tình huống này.

## 8. Thực hành

Bạn có bảng theo dõi hóa đơn gồm các cột: “Mã hóa đơn”, “Ngày lập”, “Khách hàng”, “Số tiền”, “Đã thanh toán”. Một hàng ghi: “HD-204”, “12/05/2026”, “An”, “250000”, “Có”. Hãy tự xác định bản ghi, trường, giá trị của trường “Số tiền”, và kiểu dữ liệu phù hợp cho “Ngày lập” cùng “Đã thanh toán”.

- [ ] Nêu đối tượng mà mỗi hàng mô tả.
- [ ] Kể tên ít nhất ba trường trong bảng.
- [ ] Xác định giá trị tại trường “Số tiền”.
- [ ] Chọn kiểu dữ liệu phù hợp cho “Ngày lập” và “Đã thanh toán”, kèm lý do.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mỗi hàng là một bản ghi về một hóa đơn. Các trường gồm “Mã hóa đơn”, “Ngày lập”, “Khách hàng”, “Số tiền” và “Đã thanh toán”. Giá trị của trường “Số tiền” trong hàng này là 250000. “Ngày lập” nên dùng kiểu ngày để có thể sắp xếp hoặc lọc theo thời gian; “Đã thanh toán” nên dùng Boolean vì trạng thái có hai lựa chọn Có/Không. Nếu mục tiêu là cộng tiền, “Số tiền” nên được lưu như số, không phải chuỗi văn bản.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bản ghi với trường** — bản ghi là cả hàng mô tả một đối tượng; trường là một thuộc tính nằm ở cột.
- **Nhầm trường với giá trị** — “Nghệ sĩ” là trường; tên nghệ sĩ cụ thể trong ô mới là giá trị.
- **Nhầm ô với bản ghi** — một ô thường chỉ chứa một giá trị; một bản ghi thường gồm nhiều giá trị trên cùng hàng.
- **Nhầm định dạng hiển thị với ý nghĩa dữ liệu** — cách một giá trị trông như thế nào chưa đủ để biết nó có thể tính toán hay không; hãy kiểm tra kiểu dữ liệu của trường.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:

1. Dữ liệu dạng bảng được tổ chức như thế nào?
2. Vì sao có thể gọi một hàng là bản ghi và một cột là trường?
3. Giá trị trong ô khác tên trường ở điểm nào?
4. Một nhà phân tích cần hiểu cấu trúc bảng ra sao khi làm việc với dữ liệu từ nhiều bảng?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bảng dữ liệu dạng bảng, mỗi hàng thường được gọi là gì?

A. Trường  
B. Bản ghi  
C. Giá trị  
D. Kiểu dữ liệu  

**Đáp án:** B. **Giải thích:** Bản ghi là hàng chứa các thuộc tính của một đối tượng hoặc sự kiện. Trường thường là cột; giá trị nằm trong ô; kiểu dữ liệu mô tả dạng của giá trị.

### Câu 2

Trong bảng tính, cột “Nghệ sĩ” được gọi là gì khi nói về cấu trúc dữ liệu?

A. Bản ghi  
B. Giá trị  
C. Trường  
D. Ô  

**Đáp án:** C. **Giải thích:** “Nghệ sĩ” là tên một thuộc tính nên là trường. Bản ghi là một hàng, giá trị là tên nghệ sĩ cụ thể, còn ô là vị trí chứa giá trị.

### Câu 3

Trong danh sách phát, giá trị “Không yêu thích” thuộc trường “Yêu thích”. Kiểu dữ liệu nào phù hợp nhất nếu trường chỉ có hai trạng thái Có/Không?

A. Boolean  
B. Ngày giờ  
C. Văn bản dài  
D. Số thập phân  

**Đáp án:** A. **Giải thích:** Boolean biểu diễn hai trạng thái, phù hợp với Có/Không. Ngày giờ và số không thể hiện trực tiếp trạng thái này; văn bản cũng lưu được nhưng kém rõ kiểu hơn.

### Câu 4

Chọn tất cả phát biểu đúng về bản ghi và trường (chọn nhiều).

A. Bản ghi thường tương ứng với một hàng.  
B. Trường thường tương ứng với một cột.  
C. Bản ghi và trường chỉ dùng được trong bảng tính.  
D. Trong cơ sở dữ liệu, người phân tích thường dùng thuật ngữ bản ghi và trường.  

**Đáp án:** A, B, D. **Giải thích:** A và B mô tả đúng hai cặp thuật ngữ. D đúng vì cách gọi này phổ biến khi làm việc với cơ sở dữ liệu. C sai vì các thuật ngữ áp dụng cho mọi loại bảng dữ liệu, không chỉ bảng tính.

### Câu 5

Đúng hay sai: Trong bảng danh sách phát, mỗi hàng là một bản ghi về một bài hát và mỗi ô chứa một giá trị cụ thể.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi hàng tập hợp thông tin của bài hát, còn mỗi ô tại giao điểm hàng-cột chứa một giá trị cụ thể.

### Câu 6

Trường “Tiêu đề bài hát” thường có kiểu dữ liệu nào?

A. Boolean  
B. Ngày giờ  
C. Số nguyên  
D. Văn bản  

**Đáp án:** D. **Giải thích:** Tiêu đề là chuỗi ký tự. Boolean dùng cho trạng thái hai lựa chọn; ngày giờ và số nguyên không phù hợp với tên bài hát.

### Câu 7

Vì sao nhà phân tích cần hiểu bản ghi, trường và giá trị khi phân tích dữ liệu từ nhiều bảng?

**Đáp án:** Để biết mỗi hàng mô tả đối tượng hoặc sự kiện nào, mỗi cột cung cấp loại thông tin gì và dữ liệu cụ thể nằm ở đâu. Hiểu cấu trúc giúp điều hướng bảng và tránh diễn giải sai khi so sánh hoặc kết hợp dữ liệu.

## 12. Tóm tắt kiến thức

- Dữ liệu dạng bảng là dữ liệu có cấu trúc đơn giản theo hàng và cột.
- Hàng thường gọi là bản ghi; cột thường gọi là trường.
- Mỗi ô chứa một giá trị cụ thể thuộc một bản ghi và một trường.
- Các trường của danh sách phát có thể là tiêu đề, nghệ sĩ, thời lượng và trạng thái yêu thích, với kiểu dữ liệu phù hợp từng mục đích.
- Nhà phân tích cần hiểu ý nghĩa cấu trúc bảng để làm việc hiệu quả với dữ liệu ở nhiều bảng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Coursera.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Dữ liệu rộng, dữ liệu dài và chuyển đổi dữ liệu](./08-du-lieu-rong-du-lieu-dai-va-chuyen-doi.md) để tìm hiểu cách cùng một dữ liệu có thể được sắp xếp theo các cấu trúc bảng khác nhau.
