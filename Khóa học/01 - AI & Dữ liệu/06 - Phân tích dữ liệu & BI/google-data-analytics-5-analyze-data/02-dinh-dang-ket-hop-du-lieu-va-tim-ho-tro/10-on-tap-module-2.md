---
id: "gda-analyze--17"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Ôn lại cách định dạng và chuyển đổi dữ liệu, kiểm soát đầu vào, kết hợp văn bản, tìm hỗ trợ và chọn công cụ phù hợp."
order: 10
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "dinh-dang-du-lieu", "on-tap"]
objectives:
  - "Giải thích vai trò của định dạng và chuyển đổi kiểu dữ liệu trong phân tích."
  - "Phân biệt các công cụ bảng tính và SQL dùng để kiểm soát, kết hợp dữ liệu."
  - "Vận dụng thuật ngữ của module để chọn cách xử lý tình huống."
  - "Mô tả cách tìm hỗ trợ và chọn công cụ phù hợp với quy mô công việc."
prerequisites:
  - "Tìm kiếm trực tuyến hiệu quả và chọn đúng công cụ: bảng tính, SQL hay R"
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này giúp dữ liệu có kiểu và định dạng phù hợp, hỗ trợ kết hợp dữ liệu, kiểm soát đầu vào và xử lý bế tắc trong phân tích. Ôn tập giúp bạn nhận diện đúng khái niệm và chọn thao tác phù hợp trước khi học tổng hợp dữ liệu.

## 1. Tổng quan

Dữ liệu có thể trông đúng nhưng vẫn gây sai lệch nếu được lưu sai kiểu hoặc dùng đơn vị không nhất quán. Một ngày bị lưu thành văn bản có thể sắp xếp theo thứ tự chữ cái; một giá trị số lưu dạng chuỗi có thể không tham gia phép tính như mong muốn. Module 2 tập trung vào việc định dạng, chuyển đổi kiểu dữ liệu, nhập và kết hợp dữ liệu, cũng như tìm cách tháo gỡ vấn đề.

Trong bảng tính, bạn có thể chọn định dạng số, ngày, tiền tệ hoặc phần trăm; dùng `CONVERT` để đổi đơn vị; và dán giá trị để cố định kết quả thay vì giữ công thức. Xác thực dữ liệu giúp giới hạn nội dung được nhập, còn định dạng có điều kiện giúp làm nổi bật ô theo quy tắc. Với SQL, `CAST` và `SAFE_CAST` chuyển kiểu dữ liệu. Các hàm nối chuỗi giúp ghép thông tin từ nhiều cột.

Phần cuối module nhắc rằng nhà phân tích có thể hỏi đồng nghiệp, tra cứu tài liệu trực tuyến và đổi công cụ khi công cụ hiện tại không phù hợp. Bài này hệ thống lại các ý đó và cung cấp câu hỏi để tự kiểm tra.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao kiểu dữ liệu, định dạng và đơn vị nhất quán quan trọng.
- [ ] So sánh các thao tác chuyển đổi, cố định giá trị và kiểm soát dữ liệu.
- [ ] Nhận diện công dụng của các hàm nhập, ghép và tách chuỗi trong module.
- [ ] Chọn cách tìm hỗ trợ hoặc công cụ xử lý phù hợp với tình huống.

## 3. Kiến thức cần chuẩn bị

Nếu cần ôn lại thao tác cụ thể, xem [Định dạng đúng dữ liệu: kiểu dữ liệu, CONVERT và khóa giá trị](./01-dinh-dang-dung-kieu-du-lieu-va-ham-convert.md), [Xác thực dữ liệu và định dạng có điều kiện trong bảng tính](./03-xac-thuc-du-lieu-va-dinh-dang-co-dieu-kien.md), [Chuyển đổi dữ liệu bằng SQL: CAST và SAFE_CAST](./04-chuyen-doi-du-lieu-bang-sql-cast-va-safe-cast.md) và [Kết hợp và tách văn bản: CONCATENATE, CONCAT, CONCAT_WS, LEN, FIND, LEFT và RIGHT](./06-ket-hop-va-tach-van-ban-concat-len-find-left-right.md). Bài liền trước là [Tìm kiếm trực tuyến hiệu quả và chọn đúng công cụ: bảng tính, SQL hay R](./09-tim-kiem-hieu-qua-va-chon-cong-cu-bang-tinh-sql-r.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
 A["Kiểm tra dữ liệu"] --> B["Định dạng và chuyển đổi kiểu"]
 B --> C["Đơn vị và giá trị nhất quán"]
 B --> D["Xác thực đầu vào"]
 D --> E["Định dạng có điều kiện"]
 C --> F["Nhập và kết hợp dữ liệu"]
 F --> G["Hàm chuỗi trong bảng tính và SQL"]
 G --> H["Tìm hỗ trợ và chọn công cụ"]
```

Bắt đầu bằng việc kiểm tra dữ liệu và xác định kiểu dữ liệu cần có. Nếu cần đổi đơn vị, hãy giữ kết quả trong cột riêng để có thể kiểm tra trước khi thay thế hoặc cố định giá trị.

Xác thực dữ liệu tác động lúc nhập: nó có thể yêu cầu người dùng chọn từ danh sách hoặc nhập ngày hợp lệ. Định dạng có điều kiện tác động đến cách ô hiển thị, chẳng hạn tô màu trạng thái.

Nhập dữ liệu và nối chuỗi là hai việc khác nhau: `IMPORTRANGE` lấy một phạm vi từ bảng tính khác, trong khi hàm nối ghép các mảnh văn bản thành một chuỗi.

Khi gặp vấn đề, hãy thu hẹp câu hỏi, kiểm tra công thức và dữ liệu, rồi tìm tài liệu hoặc hỏi người có kinh nghiệm. Nếu công cụ đang dùng không xử lý được quy mô công việc, cân nhắc công cụ khác.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **ROUND** (hàm SQL làm tròn) | *"A SQL function that returns a number rounded to a certain number of decimal places"* — hàm SQL trả về một số đã được làm tròn đến số chữ số thập phân được chỉ định. | `ROUND(3.14159, 2)` cho kết quả `3.14`. |
| **CONVERT** (hàm chuyển đổi) | Trong bảng tính, hàm chuyển một giá trị đo lường từ đơn vị này sang đơn vị khác. | `=CONVERT(B2, "F", "C")` đổi nhiệt độ ở B2 từ Fahrenheit sang Celsius. |
| **CAST** (ép kiểu) | Hàm SQL chuyển một biểu thức sang kiểu dữ liệu đích theo cú pháp `CAST(expression AS typename)`. | `CAST(MyCount AS STRING)` chuyển giá trị sang chuỗi. |
| **SAFE_CAST** (ép kiểu an toàn) | Cách chuyển kiểu trong BigQuery trả về `NULL` khi chuyển đổi thất bại, thay vì làm truy vấn báo lỗi. | `SAFE_CAST(MyVarcharCol AS INT64)` có thể trả `NULL` nếu nội dung không chuyển thành số nguyên. |
| **Xác thực dữ liệu** (data validation) | Quy tắc kiểm soát dữ liệu người dùng được phép nhập hoặc chọn trong bảng tính. | Tạo danh sách trạng thái hoặc chỉ cho phép nhập ngày. |
| **Định dạng có điều kiện** (conditional formatting) | Quy tắc thay đổi cách hiển thị ô khi nội dung thỏa điều kiện; không tự sửa giá trị. | Tô màu ô trạng thái “Đang tiến hành”. |
| **IMPORTRANGE** | Hàm Google Sheets nhập một phạm vi ô từ bảng tính khác. | `=IMPORTRANGE(url, "Sheet1!A2:B6")`. |
| **CONCATENATE** | Hàm bảng tính nối hai hoặc nhiều chuỗi hoặc nội dung ô. | `=CONCATENATE(A2, " ", B2)` ghép họ và tên. |
| **CONCAT** | Hàm SQL nối nhiều chuỗi thành một chuỗi. | `CONCAT(first_name, ' ', last_name)` ghép tên. |
| **CONCAT_WS** | Hàm nối nhiều chuỗi và chèn ký tự phân tách được chỉ định giữa các phần. | `CONCAT_WS('.', 'www', 'example', 'com')`. |
| **LEN** | Hàm bảng tính trả về số ký tự trong chuỗi. | `=LEN(A2)` đếm ký tự ở A2. |
| **FIND** | Hàm bảng tính trả về vị trí xuất hiện đầu tiên của ký tự hoặc chuỗi con cần tìm. | `=FIND("-", A2)` tìm dấu gạch ngang. |
| **LEFT** | Hàm bảng tính lấy số ký tự được yêu cầu từ bên trái chuỗi. | `=LEFT(A2, 3)` lấy ba ký tự đầu. |
| **RIGHT** | Hàm bảng tính lấy số ký tự được yêu cầu từ bên phải chuỗi. | `=RIGHT(A2, 4)` lấy bốn ký tự cuối. |
| **MOD** | Hàm lấy phần dư phép chia; trong ví dụ tính thời gian, có thể giúp biểu diễn khoảng thời gian đi qua nửa đêm theo chu kỳ một ngày. | Có thể dùng `MOD` trong công thức tính số giờ giữa hai thời điểm. |
| **Paste values only** (chỉ dán giá trị) | Thao tác dán kết quả hiện tại của công thức thành giá trị cố định, không mang theo công thức. | Sao chép ô có `CONVERT`, rồi dán giá trị sang cột khác. |
| **Kiểu dữ liệu** (data type) | Loại giá trị mà dữ liệu biểu diễn, như số, văn bản, ngày hoặc ngày giờ; kiểu phù hợp giúp thao tác và tính toán đúng. | Ngày cần được nhận diện là ngày để sắp xếp theo thời gian. |

## 6. Ví dụ minh họa

**Tình huống 1: cố định kết quả chuyển đổi.** Giả sử cột F chứa công thức đổi nhiệt độ và bạn cần lưu kết quả không phụ thuộc công thức đó. Sao chép ô F2, chọn ô đích rồi dùng Paste special → Paste values only. Khi kiểm tra thanh công thức ở ô đích, bạn thấy giá trị chứ không còn `=CONVERT(...)`. Chỉ định dạng hiển thị ô không làm công thức biến mất; vì vậy định dạng số và dán giá trị là hai thao tác khác nhau.

**Tình huống 2: chọn CAST hay SAFE_CAST.** Một cột văn bản có giá trị số hợp lệ lẫn nội dung không chuyển được thành số. `CAST` phù hợp khi dữ liệu bảo đảm chuyển đổi được; nếu một giá trị không hợp lệ xuất hiện, truy vấn có thể lỗi. `SAFE_CAST` giúp truy vấn tiếp tục bằng cách trả `NULL` cho giá trị không chuyển được. Không nên coi `NULL` là số 0: đó là dấu hiệu cần xem lại dữ liệu.

**Tình huống 3: xác thực hay định dạng có điều kiện.** Giả sử cột Trạng thái có các lựa chọn “Chưa bắt đầu”, “Đang tiến hành”, “Sẵn sàng”. Dùng xác thực dữ liệu để tạo danh sách và giảm biến thể nhập sai; sau đó dùng định dạng có điều kiện để tô màu theo từng trạng thái. Màu sắc giúp đọc nhanh nhưng không ngăn ai nhập văn bản tùy ý; danh sách và quy tắc hiển thị giải quyết hai vấn đề khác nhau.

## 7. Những lỗi thường gặp

- **Định dạng hiển thị và chuyển kiểu:** đổi cách hiển thị tiền tệ không nhất thiết sửa dữ liệu văn bản thành số. Hãy xác nhận giá trị có thể tham gia phép tính.
- **Chuyển đơn vị và đổi kiểu:** `CONVERT` đổi đơn vị đo, còn `CAST` đổi kiểu dữ liệu; chuyển một số thành chuỗi không tự đổi Fahrenheit sang Celsius.
- **Công thức và giá trị cố định:** công thức có thể thay đổi khi dữ liệu tham chiếu đổi; Paste values only giữ kết quả tại thời điểm dán.
- **Xác thực và định dạng có điều kiện:** xác thực kiểm soát đầu vào; định dạng có điều kiện làm nổi bật dữ liệu đã có.
- **IMPORTRANGE và CONCATENATE/CONCAT:** hàm đầu nhập phạm vi từ bảng tính khác; các hàm sau nối nội dung.
- **CAST và SAFE_CAST:** `CAST` có thể làm truy vấn thất bại khi dữ liệu không chuyển được; `SAFE_CAST` trả `NULL` cho trường hợp lỗi chuyển đổi.
- **LEN và FIND:** `LEN` đếm ký tự; `FIND` tìm vị trí chuỗi con. `LEFT` và `RIGHT` lấy ký tự theo phía, không tìm vị trí.
- **Bảng tính, SQL và R:** chọn công cụ theo quy mô và loại việc. Bảng tính thuận tiện với dữ liệu nhỏ; SQL phù hợp truy vấn dữ liệu lớn trong cơ sở dữ liệu; R hỗ trợ phân tích thống kê và trực quan hóa.

## 8. Câu hỏi ôn tập

### Câu 1

Hàm `ROUND` dùng để làm gì?

A. Ghép nhiều chuỗi thành một chuỗi  
B. Làm tròn số đến số chữ số thập phân được chỉ định  
C. Chuyển nhiệt độ giữa hai đơn vị  
D. Đếm số ký tự trong chuỗi  

**Đáp án:** B. **Giải thích:** `ROUND` trả về số đã làm tròn đến số chữ số thập phân yêu cầu. A là thao tác nối chuỗi; C là công dụng của `CONVERT`; D là công dụng của `LEN`.

### Câu 2

Trong bảng tính, công thức nào chuyển giá trị ở B2 từ Fahrenheit sang Celsius?

A. `=CONVERT(B2, "F", "C")`  
B. `=CAST(B2, "F", "C")`  
C. `=ROUND(B2, "F", "C")`  
D. `=IMPORTRANGE(B2, "F", "C")`  

**Đáp án:** A. **Giải thích:** `CONVERT` nhận giá trị, đơn vị hiện tại và đơn vị đích. Các hàm ở B, C, D không có cú pháp hay chức năng đổi đơn vị như vậy.

### Câu 3

Trong BigQuery, điều gì xảy ra khi `SAFE_CAST` không thể chuyển một giá trị sang kiểu đích?

A. Giá trị được tự đổi thành 0  
B. Toàn bộ bảng bị xóa  
C. Giá trị đó trở thành `NULL`  
D. Truy vấn luôn dừng với lỗi như `CAST`  

**Đáp án:** C. **Giải thích:** `SAFE_CAST` trả `NULL` khi chuyển đổi thất bại. Nó không tự suy đoán giá trị thay thế; A và B không đúng, còn D mô tả rủi ro của `CAST` thông thường.

### Câu 4

Bạn muốn hạn chế người dùng nhập trạng thái công việc ngoài ba lựa chọn định sẵn. Nên dùng gì?

A. Định dạng tiền tệ  
B. Định dạng có điều kiện  
C. Paste values only  
D. Xác thực dữ liệu với danh sách thả xuống  

**Đáp án:** D. **Giải thích:** Danh sách thả xuống đưa ra lựa chọn hợp lệ cho người nhập. Định dạng có điều kiện chỉ đổi cách hiển thị, còn A và C không kiểm soát đầu vào.

### Câu 5

Một ô có công thức `=CONVERT(B2, "F", "C")`. Bạn muốn giữ kết quả hiện tại thành giá trị cố định. Thao tác nào phù hợp?

A. Đổi màu nền ô  
B. Sao chép rồi dán bằng Paste values only  
C. Tạo danh sách thả xuống  
D. Sắp xếp trang tính  

**Đáp án:** B. **Giải thích:** Paste values only dán kết quả mà không giữ công thức. Các thao tác còn lại không thay công thức bằng giá trị.

### Câu 6

Công thức `=IMPORTRANGE(url, "Sheet1!A2:B6")` có mục đích gì?

A. Nối hai cột thành một chuỗi  
B. Chuyển văn bản thành ngày  
C. Nhập phạm vi ô từ một bảng tính khác  
D. Tô màu ô trống  

**Đáp án:** C. **Giải thích:** `IMPORTRANGE` lấy một phạm vi từ bảng tính nguồn. Nó không ghép chuỗi, chuyển kiểu hay định dạng ô.

### Câu 7

Bạn cần ghép họ ở A2 và tên ở B2, có một khoảng trắng ở giữa. Công thức nào phù hợp trong bảng tính?

A. `=CONCATENATE(A2, " ", B2)`  
B. `=LEN(A2, B2)`  
C. `=FIND(A2, B2)`  
D. `=RIGHT(A2, B2)`  

**Đáp án:** A. **Giải thích:** `CONCATENATE` nối nội dung; chuỗi khoảng trắng tạo dấu cách giữa hai phần. B đếm độ dài, C tìm vị trí, D lấy ký tự bên phải.

### Câu 8

Chọn tất cả phát biểu đúng về `LEN` và `FIND`.

A. `LEN` trả về số ký tự trong chuỗi.  
B. `FIND` trả về vị trí đầu tiên của chuỗi con cần tìm.  
C. Cả hai hàm đều chuyển Fahrenheit sang Celsius.  
D. `FIND` luôn trả về độ dài toàn bộ chuỗi.  

**Đáp án:** A, B. **Giải thích:** `LEN` đếm ký tự và `FIND` xác định vị trí tìm thấy. C nhầm với `CONVERT`; D nhầm chức năng của `FIND` với phép đếm độ dài.

### Câu 9

Đúng hay sai: định dạng có điều kiện có thể tô màu trạng thái, nhưng bản thân nó không thay thế quy tắc xác thực đầu vào.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Quy tắc định dạng làm thay đổi cách hiển thị khi điều kiện đúng. Muốn giới hạn lựa chọn nhập vào, cần xác thực dữ liệu.

### Câu 10

Đúng hay sai: nếu một ngày được lưu dưới dạng chuỗi văn bản, sắp xếp có thể cho thứ tự chữ cái thay vì thứ tự thời gian.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kiểu dữ liệu không phù hợp có thể khiến thao tác sắp xếp không theo nghĩa ngày tháng. Cần kiểm tra và chuyển đổi thành ngày hợp lệ trước khi phân tích.

### Câu 11

Trong một nhóm, cột “Review By This Date” cần chỉ nhận ngày hợp lệ và làm nổi bật ngày sau hôm nay. Nên kết hợp hai tính năng nào?

A. `CONCAT` và `LEN`  
B. `CAST` và `ROUND`  
C. `IMPORTRANGE` và `FIND`  
D. Xác thực dữ liệu kiểu ngày và định dạng có điều kiện theo ngày  

**Đáp án:** D. **Giải thích:** Xác thực bảo đảm đầu vào là ngày; quy tắc định dạng có điều kiện tô màu những ngày thỏa điều kiện, chẳng hạn sau hôm nay. Các hàm ở lựa chọn khác không thực hiện hai mục tiêu đó.

### Câu 12

Khi thời gian kết thúc một chuyến xe đạp nhỏ hơn thời gian bắt đầu vì chuyến đi qua nửa đêm, cách xử lý nào được nêu trong module?

A. Cộng thời gian bắt đầu với thời gian kết thúc  
B. Dùng công thức có điều kiện `1 - thời gian bắt đầu + thời gian kết thúc` khi chuyến đi qua ngày mới; có thể tìm hiểu cách dùng `MOD`  
C. Xóa các hàng có thời gian kết thúc nhỏ hơn  
D. Đổi mọi thời gian thành văn bản  

**Đáp án:** B. **Giải thích:** Thời gian trong ngày có thể đi qua ranh giới một ngày; công thức điều kiện cộng phần còn lại của ngày rồi cộng thời gian kết thúc. Xóa hàng làm mất dữ liệu, còn đổi sang văn bản không giải quyết phép tính.

### Câu 13

Một bảng tính nhỏ chỉ có vài hàng và vài cột cần được tóm tắt. Công cụ nào có thể phù hợp để khám phá dữ liệu nhanh?

A. Bảng tổng hợp trong bảng tính  
B. Một bảng tính mới cho mỗi hàng  
C. `SAFE_CAST`  
D. Hộp kiểm tùy chỉnh  

**Đáp án:** A. **Giải thích:** Bảng tổng hợp phù hợp để tập trung và khám phá dữ liệu dạng bảng nhỏ. Các lựa chọn khác không tạo bản tóm tắt phân tích.

### Câu 14

Bảng tính có hơn một triệu hàng khiến thao tác bị treo. Bạn nên cân nhắc điều gì?

A. Tô màu từng ô thủ công  
B. Chuyển toàn bộ số thành chuỗi  
C. Dùng SQL để truy vấn dữ liệu trong cơ sở dữ liệu  
D. Chỉ dùng hàm `LEFT`  

**Đáp án:** C. **Giải thích:** SQL có thể truy vấn dữ liệu lớn trong cơ sở dữ liệu và là lựa chọn đáng cân nhắc khi bảng tính quá lớn. Những lựa chọn còn lại không xử lý giới hạn quy mô.

### Câu 15

Nêu ngắn gọn một cách tìm hỗ trợ khi công thức không cho kết quả mong đợi.

**Đáp án:** Mô tả vấn đề cụ thể, kiểm tra công thức rồi xác nhận dữ liệu đầu vào. Có thể hỏi đồng nghiệp hoặc cố vấn, hay tìm kiếm bằng từ khóa chính xác và đọc tài liệu phù hợp.

## 9. Tóm tắt kiến thức

- Kiểu dữ liệu và định dạng đúng giúp sắp xếp, tính toán và phân tích chính xác.
- `CONVERT` đổi đơn vị; `CAST` đổi kiểu, còn `SAFE_CAST` trả `NULL` khi chuyển đổi thất bại.
- Paste values only biến kết quả công thức thành giá trị cố định.
- Xác thực dữ liệu kiểm soát đầu vào; định dạng có điều kiện làm nổi bật nội dung theo quy tắc.
- `IMPORTRANGE` nhập phạm vi từ bảng tính khác; các hàm chuỗi giúp nối, đếm, tìm hoặc trích ký tự.
- Khi bế tắc, hãy chia nhỏ vấn đề, hỏi người có kinh nghiệm hoặc tìm kiếm trực tuyến bằng từ khóa cụ thể.
- Chọn bảng tính, SQL hoặc R theo quy mô dữ liệu và loại phân tích cần làm.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ học [Tổng hợp dữ liệu là gì: mục đích, quy trình và ứng dụng](../03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/01-tong-hop-du-lieu-la-gi.md), mở đầu cho việc kết hợp dữ liệu liên quan để trả lời câu hỏi phân tích.
