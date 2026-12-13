---
id: "gda-process--17"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ làm sạch dữ liệu trong bảng tính và vận dụng chúng để nhận diện, kiểm tra, chuẩn hóa và ghép dữ liệu."
order: 8
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lam-sach-du-lieu", "bang-tinh"]
objectives:
  - "Giải thích và phân biệt các loại dữ liệu bẩn cùng thuật ngữ làm sạch trong bảng tính."
  - "So sánh các hàm và công cụ xử lý văn bản, kiểm tra dữ liệu và loại bỏ trùng lặp."
  - "Mô tả cách lập bản đồ dữ liệu để tăng tính tương thích giữa các hệ thống."
  - "Vận dụng kiến thức module để chọn cách kiểm tra hoặc xử lý phù hợp trong tình huống cụ thể."
prerequisites:
  - "Khuyến nghị đã học các bài trước trong Module 2, đặc biệt là Lập bản đồ dữ liệu: khớp trường giữa các hệ thống."
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các khái niệm làm sạch dữ liệu trong bảng tính thành một bản đồ dễ ôn và giúp bạn tự kiểm tra khả năng áp dụng chúng. Nắm rõ loại lỗi, công cụ và cách ghép trường sẽ giúp dữ liệu đáng tin cậy hơn trước khi phân tích.

## 1. Tổng quan

Module 2 tập trung vào việc nhận diện và xử lý dữ liệu bẩn bằng tư duy có hệ thống cùng các công cụ bảng tính. Dữ liệu thiếu, sai, không nhất quán, lỗi thời, trùng lặp hoặc không liên quan đều có thể làm sai kết quả và khiến việc phân tích khó khăn. Làm sạch bắt đầu từ việc bảo vệ bản gốc, xác định vấn đề cần giải quyết, rồi dùng công cụ thích hợp để tìm và sửa lỗi.

Bạn đã gặp các công cụ như định dạng có điều kiện, xóa trùng lặp, `COUNTIF`, `LEN`, `SPLIT`, `LEFT`, `RIGHT`, `MID`, `CONCATENATE` và `TRIM`. Sắp xếp, lọc, bảng tổng hợp, `VLOOKUP` và biểu đồ giúp kiểm tra dữ liệu từ các góc độ khác nhau. Ở cuối module, lập bản đồ dữ liệu nối các trường giữa các hệ thống để dữ liệu có thể được di chuyển và sử dụng cùng nhau.

Bài ôn tập này giúp bạn phân biệt thuật ngữ gần nghĩa, chọn đúng công cụ và nhận ra lúc nào cần xác minh trước khi thay đổi dữ liệu. Công cụ tự động không thay thế việc hiểu ý nghĩa trường hay giữ lại bản sao dữ liệu gốc.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa dữ liệu sạch, dữ liệu bẩn và các dạng dữ liệu bẩn thường gặp.
- [ ] Chọn hàm hoặc công cụ bảng tính phù hợp với một tác vụ làm sạch cụ thể.
- [ ] Mô tả quy trình lập bản đồ dữ liệu và vai trò của tính tương thích.
- [ ] Đánh giá tình huống và đề xuất cách kiểm tra dữ liệu trước và sau khi làm sạch.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch](./01-vi-sao-phai-lam-sach-du-lieu.md) để nhớ mục tiêu của việc làm sạch. [Các lỗi dữ liệu bẩn thường gặp và kiểm tra tính hợp lệ](./02-cac-loi-du-lieu-ban-thuong-gap.md) giúp nhận diện lỗi và hiểu cách ngăn lỗi nhập liệu. Để thực hành hàm văn bản, xem [Làm việc với chuỗi văn bản: Split, LEFT, RIGHT, MID, CONCATENATE và TRIM](./05-ham-van-ban-split-left-right-mid-concatenate-trim.md); để ôn công cụ tổ chức và tra cứu, xem [Sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ trong làm sạch dữ liệu](./06-sap-xep-loc-bang-tong-hop-vlookup-va-bieu-do.md).

Bài liền trước là [Lập bản đồ dữ liệu: khớp trường giữa các hệ thống](./07-lap-ban-do-du-lieu.md). Hãy nhớ ba việc cốt lõi: xác định trường tương ứng, chuẩn hóa định dạng đích, rồi kiểm tra dữ liệu sau khi di chuyển.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Mục tiêu phân tích"] --> B["Nhận diện dữ liệu bẩn"]
B --> C["Kiểm tra và bảo vệ dữ liệu"]
C --> D["Làm sạch bằng công cụ bảng tính"]
D --> E["Chuẩn hóa trường"]
E --> F["Lập bản đồ dữ liệu"]
F --> G["Kiểm tra tính tương thích"]
G --> H["Dữ liệu sẵn sàng phân tích"]
```

Bắt đầu từ mục tiêu: một giá trị chỉ được xem là liên quan khi nó giúp trả lời câu hỏi đang cần giải quyết. Tiếp theo, nhận diện dạng lỗi và giữ bản sao để có thể khôi phục dữ liệu gốc. Dùng hàm văn bản, kiểm tra hợp lệ hoặc công cụ trực quan để phát hiện và xử lý vấn đề phù hợp. Khi ghép dữ liệu, lập bản đồ trường và chuẩn hóa định dạng để các hệ thống hiểu dữ liệu theo cùng cách. Cuối cùng, kiểm tra kết quả để xác nhận dữ liệu đã được chuyển đúng và có thể làm việc cùng nhau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

Các định nghĩa tiếng Anh dưới đây được giữ nguyên ý và cách diễn đạt cốt lõi; phần tiếng Việt giải thích cách hiểu khi làm việc thực tế.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Clean data** (dữ liệu sạch) | *“Data that is complete, correct, and relevant to the problem being solved”* — dữ liệu đầy đủ, chính xác và liên quan đến vấn đề cần giải quyết. | Có đủ ngày tư vấn, ngày đúng và thuộc nhóm khách hàng đang phân tích. |
| **Compatibility** (tính tương thích) | *“How well two or more datasets are able to work together”* — mức độ hai hay nhiều tập dữ liệu có thể hoạt động cùng nhau. | Hai bảng dùng chung mã khách hàng cùng định dạng. |
| **CONCATENATE** (hàm nối chuỗi) | *“A spreadsheet function that joins together two or more text strings”* — hàm nối hai hay nhiều chuỗi văn bản. | Ghép mã khu vực với mã thành viên. |
| **Conditional formatting** (định dạng có điều kiện) | *“A spreadsheet tool that changes how cells appear when values meet specific conditions”* — công cụ thay đổi cách hiển thị ô khi giá trị thỏa điều kiện. | Tô màu mã không có độ dài yêu cầu. |
| **Data engineer** (kỹ sư dữ liệu) | *“A professional who transforms data into a useful format for analysis and gives it a reliable infrastructure”* — chuyên gia chuyển đổi dữ liệu sang dạng hữu ích cho phân tích và xây dựng hạ tầng đáng tin cậy. | Chuẩn bị luồng dữ liệu ổn định cho nhóm phân tích. |
| **Data mapping** (lập bản đồ dữ liệu) | *“The process of matching fields from one data source to another”* — quá trình khớp trường từ nguồn dữ liệu này sang nguồn khác. | Ghép `member_id` với `ID hội viên`. |
| **Data merging** (hợp nhất dữ liệu) | *“The process of combining two or more datasets into a single dataset”* — quá trình kết hợp từ hai tập dữ liệu trở lên thành một tập. | Gộp danh sách hội viên từ hai chi nhánh. |
| **Data validation** (xác thực dữ liệu) | *“A tool for checking the accuracy and quality of data”* — công cụ kiểm tra độ chính xác và chất lượng dữ liệu, thường ngay khi nhập. | Chỉ cho phép nhập ngày theo định dạng đã quy định. |
| **Data warehousing specialist** (chuyên gia kho dữ liệu) | *“A professional who develops processes and procedures to effectively store and organize data”* — chuyên gia phát triển quy trình lưu trữ và tổ chức dữ liệu hiệu quả. | Xây dựng quy trình tổ chức dữ liệu trong kho. |
| **Delimiter** (ký tự phân tách) | *“A character that indicates the beginning or end of a data item”* — ký tự đánh dấu ranh giới các phần dữ liệu. | Dấu phẩy phân cách tên và mã trong một chuỗi. |
| **Dirty data** (dữ liệu bẩn) | *“Data that is incomplete, incorrect, or irrelevant to the problem to be solved”* — dữ liệu thiếu, sai hoặc không liên quan đến vấn đề cần giải quyết. | Dữ liệu khách hàng có email sai chính tả. |
| **Duplicate data** (dữ liệu trùng lặp) | *“Any record that inadvertently shares data with another record”* — bản ghi vô tình lặp thông tin với bản ghi khác. | Cùng một giao dịch bị nhập hai lần. |
| **Field length** (độ dài trường) | *“A tool for determining how many characters can be keyed into a spreadsheet field”* — thiết lập hoặc công cụ xác định số ký tự có thể nhập vào một trường bảng tính. | Giới hạn trường năm sinh ở bốn chữ số. |
| **Incomplete data** (dữ liệu không đầy đủ) | *“Data that is missing important fields”* — dữ liệu thiếu các trường quan trọng. | Hồ sơ thiếu ngày đăng ký. |
| **Inconsistent data** (dữ liệu không nhất quán) | *“Data that uses different formats to represent the same thing”* — dữ liệu dùng định dạng khác nhau để biểu diễn cùng một thứ. | Cùng ngày được ghi theo hai kiểu định dạng. |
| **Incorrect/inaccurate data** (dữ liệu sai/không chính xác) | *“Data that is complete but inaccurate”* — dữ liệu có đủ trường nhưng giá trị không chính xác. | Hồ sơ có địa chỉ nhưng địa chỉ bị nhập sai. |
| **LEFT** (hàm lấy bên trái) | *“A function that returns a set number of characters from the left side of a text string”* — hàm trả về số ký tự xác định từ bên trái chuỗi. | Lấy tiền tố mã sản phẩm. |
| **LEN** (hàm đếm độ dài) | *“A function that returns the length of a text string by counting the number of characters it contains”* — hàm đếm số ký tự trong chuỗi. | Kiểm tra mã thành viên có đủ ký tự. |
| **Length** (độ dài chuỗi) | *“The number of characters in a text string”* — số ký tự có trong một chuỗi văn bản. | Đếm chữ cái, chữ số và khoảng trắng trong chuỗi. |
| **Merger** (sáp nhập tổ chức) | *“An agreement that unites two organizations into a single new one”* — thỏa thuận hợp nhất hai tổ chức thành một tổ chức mới. | Hai tổ chức đồng ý hoạt động dưới một tổ chức mới. |
| **MID** (hàm lấy đoạn giữa) | *“A function that returns a segment from the middle of a text string”* — hàm lấy một đoạn ký tự ở vị trí chỉ định trong chuỗi. | Tách mã tỉnh nằm giữa mã khách hàng. |
| **Null** (giá trị không tồn tại) | *“An indication that a value does not exist in a dataset”** — dấu hiệu cho biết giá trị không tồn tại trong tập dữ liệu; có thể biểu hiện ô thiếu giá trị. | Hồ sơ chưa có email được lưu là null. |
| **Outdated data** (dữ liệu lỗi thời) | *“Any data that has been superseded by newer and more accurate information”* — dữ liệu đã được thay thế bởi thông tin mới và chính xác hơn. | Địa chỉ cũ sau khi khách hàng cập nhật nơi ở. |
| **Remove duplicates** (công cụ xóa trùng lặp) | *“A spreadsheet tool that automatically searches for and eliminates duplicate entries from a spreadsheet”* — công cụ tự tìm và loại bỏ mục trùng trong bảng tính. | Dò các hàng có giá trị trùng theo cột đã chọn. |
| **Split** (tách chuỗi) | *“A function that divides text around a specified character and puts each fragment into a new, separate cell”* — chức năng tách văn bản theo ký tự chỉ định và đặt từng phần vào ô riêng. | Tách họ tên dựa vào dấu cách. |
| **Substring** (chuỗi con) | *“A smaller subset of a text string”* — một phần nhỏ hơn của chuỗi văn bản. | Ba ký tự đầu của một mã dài là chuỗi con. |
| **Text string** (chuỗi văn bản) | *“A group of characters within a cell, most often composed of letters”* — nhóm ký tự trong một ô, thường gồm chữ cái. | `AB-204` là chuỗi ký tự trong một ô. |
| **TRIM** (hàm bỏ khoảng trắng thừa) | *“A function that removes leading, trailing, and repeated spaces in data”* — hàm loại bỏ khoảng trắng đầu, cuối và khoảng trắng lặp trong dữ liệu. | Chuẩn hóa ` Lan  Anh ` thành `Lan Anh`. |
| **Unique** (duy nhất) | *“A value that can’t have a duplicate”* — giá trị không thể có bản sao trùng lặp trong phạm vi được xét. | Mã giao dịch được quy định duy nhất cho mỗi giao dịch. |

## 6. Ví dụ minh họa

**Tình huống 1: chọn hàm xử lý mã.** Giả sử một ô chứa chuỗi `HN-58321-Q`. Bạn cần lấy hai ký tự đầu, hai ký tự ở giữa và ghép chúng với một nhãn. `LEFT` phù hợp để lấy `HN`; `MID` lấy đoạn ở vị trí giữa nếu biết vị trí bắt đầu và độ dài; `CONCATENATE` ghép các phần. `LEN` chỉ đếm ký tự, không trích xuất nội dung; `TRIM` xử lý khoảng trắng, không tách mã. Nếu ranh giới các phần được đánh dấu bằng dấu gạch nối, `SPLIT` có thể tách theo delimiter.

**Tình huống 2: xử lý các hàng giống nhau.** Giả sử danh sách được nhập từ hai phòng ban. Trước khi hợp nhất, hãy xác định thế nào là một bản ghi trùng: có thể phải so sánh mã giao dịch chứ không chỉ tên người. Công cụ `Remove duplicates` có thể tự xóa các hàng theo cột được chọn, vì vậy hãy giữ bản sao và chọn đúng phạm vi/cột. Sắp xếp hoặc lọc giúp xem các mục đáng ngờ; xóa mọi hàng cùng tên mà không kiểm tra có thể loại nhầm hai người khác nhau.

**Tình huống 3: ghép trường giữa hai hệ thống.** Giả sử một bảng có số căn hộ trong cột riêng, còn bảng kia gộp số căn hộ vào địa chỉ. Trước hết xác định trường nào cần chuyển và định dạng đích. Lập bản đồ các trường tương ứng, chuyển chúng sang cùng định dạng, rồi hợp nhất và kiểm tra mẫu, giá trị null và lỗi. Chỉ gộp hai bảng chưa bảo đảm tương thích: dữ liệu có thể dùng đơn vị tiền tệ, định dạng ngày hoặc khóa nhận diện khác nhau. Vì vậy, kiểm tra trường và giá trị sau chuyển là bước thiết yếu.

## 7. Những lỗi thường gặp

- **Dữ liệu không đầy đủ và dữ liệu sai:** thiếu trường quan trọng khác với trường đã có nhưng chứa giá trị không chính xác.
- **Null và dữ liệu lỗi thời:** null cho biết giá trị không tồn tại/không được ghi nhận; dữ liệu lỗi thời là giá trị có tồn tại nhưng đã bị thông tin mới hơn thay thế.
- **Dữ liệu trùng lặp và giá trị không duy nhất:** duplicate là bản ghi vô tình lặp; unique mô tả thuộc tính của một giá trị trong phạm vi xét. Không phải mọi giá trị lặp đều là lỗi: một danh mục có thể lặp tên sản phẩm một cách hợp lệ.
- **Không nhất quán và không chính xác:** hai cách ghi khác nhau cho cùng một thông tin là không nhất quán; một giá trị sai thực tế là không chính xác. Một dữ liệu có thể gặp cả hai vấn đề.
- **Data mapping và data merging:** mapping xác định trường nào tương ứng; merging kết hợp các tập dữ liệu thành một tập. Merging mà không mapping có thể ghép nhầm cột.
- **Delimiter và substring:** delimiter là ký tự ranh giới; substring là phần ký tự con được trích từ chuỗi.
- **Length và field length:** length là số ký tự hiện có; field length giới hạn số ký tự được phép nhập vào trường.
- **Data validation và conditional formatting:** validation kiểm tra/giới hạn dữ liệu khi nhập hoặc trước khi chấp nhận; định dạng có điều kiện đổi cách hiển thị để giúp phát hiện giá trị đáng chú ý.
- **Merger và data merging:** merger là thỏa thuận sáp nhập tổ chức; data merging là thao tác kết hợp các bộ dữ liệu.
- **Hàm và kết quả:** `LEN` đếm, `LEFT` lấy phần trái, `MID` lấy đoạn giữa, `TRIM` xử lý khoảng trắng, còn `CONCATENATE` nối chuỗi. Chọn hàm theo tác vụ, không theo tên gần giống.

## 8. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả dữ liệu sạch?

A. Đầy đủ, chính xác và liên quan đến vấn đề cần giải quyết.  
B. Có nhiều cột và nhiều hàng nhất có thể.  
C. Được lưu trong một bảng tính duy nhất.  
D. Không có bất kỳ giá trị nào lặp lại.  

**Đáp án:** A. **Giải thích:** A nêu đủ ba tiêu chí của dữ liệu sạch. B và C không bảo đảm chất lượng hoặc sự phù hợp. D sai vì một số giá trị lặp có thể hợp lệ, dù bản ghi trùng do vô ý cần được xử lý.

### Câu 2

Một hồ sơ có đủ các trường nhưng ngày sinh nhập sai. Đây là dạng dữ liệu nào?

A. Không đầy đủ.  
B. Không chính xác.  
C. Lỗi thời.  
D. Không liên quan.  

**Đáp án:** B. **Giải thích:** Hồ sơ đủ trường nhưng giá trị sai là dữ liệu không chính xác. A là thiếu trường, C là thông tin bị thông tin mới hơn thay thế, D là dữ liệu không phục vụ vấn đề cần giải quyết.

### Câu 3

Công cụ nào thay đổi cách hiển thị của ô khi giá trị thỏa một điều kiện?

A. `TRIM`  
B. `VLOOKUP`  
C. Định dạng có điều kiện  
D. `CONCATENATE`  

**Đáp án:** C. **Giải thích:** Định dạng có điều kiện làm nổi bật ô theo quy tắc. `TRIM` bỏ khoảng trắng, `VLOOKUP` tra cứu, còn `CONCATENATE` nối chuỗi.

### Câu 4

Bạn muốn đếm số ký tự trong mã thành viên để kiểm tra độ dài. Nên dùng hàm nào?

A. `LEFT`  
B. `SPLIT`  
C. `MID`  
D. `LEN`  

**Đáp án:** D. **Giải thích:** `LEN` đếm số ký tự. `LEFT` và `MID` trích ký tự; `SPLIT` chia chuỗi quanh dấu phân tách.

### Câu 5

Trong chuỗi `SP-0845`, bạn cần lấy hai ký tự đầu. Hàm nào phù hợp?

A. `LEFT`  
B. `RIGHT`  
C. `TRIM`  
D. `LEN`  

**Đáp án:** A. **Giải thích:** `LEFT` lấy số ký tự từ bên trái. `RIGHT` lấy từ bên phải, `TRIM` bỏ khoảng trắng, `LEN` đếm độ dài.

### Câu 6

Trong một chuỗi mã, bạn cần lấy một đoạn ký tự từ giữa chuỗi. Hàm nào phù hợp nhất?

A. `CONCATENATE`  
B. `MID`  
C. `LEFT`  
D. `TRIM`  

**Đáp án:** B. **Giải thích:** `MID` trả về một đoạn từ vị trí chỉ định trong chuỗi. Các hàm còn lại lần lượt nối, lấy bên trái hoặc bỏ khoảng trắng.

### Câu 7

Một ô chứa khoảng trắng thừa ở đầu, cuối và lặp giữa các từ. Hàm nào trực tiếp xử lý vấn đề này?

A. `TRIM`  
B. `LEN`  
C. `CONCATENATE`  
D. `VLOOKUP`  

**Đáp án:** A. **Giải thích:** `TRIM` loại bỏ khoảng trắng đầu, cuối và khoảng trắng lặp. `LEN` chỉ đếm, `CONCATENATE` nối, `VLOOKUP` tra cứu.

### Câu 8

Bạn cần ghép hai phần văn bản đã tách thành một chuỗi duy nhất. Công cụ nào thích hợp?

A. `MID`  
B. `Remove duplicates`  
C. `CONCATENATE`  
D. `Conditional formatting`  

**Đáp án:** C. **Giải thích:** `CONCATENATE` nối các chuỗi. `MID` lấy đoạn giữa, công cụ xóa trùng tìm mục lặp, còn định dạng có điều kiện đổi cách hiển thị.

### Câu 9

Ký tự được dùng để đánh dấu ranh giới giữa các phần trong chuỗi, để một chức năng tách dựa vào đó, gọi là gì?

A. Substring  
B. Null  
C. Field length  
D. Delimiter  

**Đáp án:** D. **Giải thích:** Delimiter là ký tự phân tách/đánh dấu ranh giới. Substring là phần con của chuỗi, null báo giá trị không tồn tại, còn field length liên quan giới hạn ký tự trong trường.

### Câu 10

Một tập dữ liệu ghi cùng một loại ngày theo hai định dạng khác nhau. Đây chủ yếu là vấn đề gì?

A. Dữ liệu lỗi thời  
B. Dữ liệu không nhất quán  
C. Dữ liệu không đầy đủ  
D. Dữ liệu trùng lặp  

**Đáp án:** B. **Giải thích:** Cùng thông tin được biểu diễn bằng định dạng khác nhau là không nhất quán. Các lựa chọn khác chỉ tình huống khác: dữ liệu cũ, thiếu trường hoặc bản ghi lặp.

### Câu 11

Hai tập dữ liệu sẽ được hợp nhất. Hoạt động nào xác định trường nào ở nguồn thứ nhất tương ứng với trường ở nguồn thứ hai?

A. Data mapping  
B. Data merging  
C. Merger  
D. Conditional formatting  

**Đáp án:** A. **Giải thích:** Data mapping khớp các trường giữa nguồn. Data merging là bước kết hợp tập dữ liệu; merger là thỏa thuận sáp nhập tổ chức; định dạng có điều kiện không lập quan hệ giữa trường.

### Câu 12

Đúng hay sai: Nếu hai tập dữ liệu đã được ghép thành một bảng, chúng chắc chắn tương thích và không cần kiểm tra thêm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ghép bảng không bảo đảm trường, định dạng hay giá trị khớp nhau. Cần lập bản đồ, chuẩn hóa và kiểm tra kết quả sau khi chuyển.

### Câu 13

Đúng hay sai: `Null` cho biết một giá trị không tồn tại trong tập dữ liệu; điều đó tự nó không cho biết giá trị đúng cần điền là gì.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Null biểu thị giá trị không tồn tại/không được ghi nhận. Muốn bổ sung cần tìm bằng chứng phù hợp; không nên đoán giá trị.

### Câu 14

Một chuyên gia chuyển đổi dữ liệu sang định dạng hữu ích cho phân tích và xây dựng hạ tầng dữ liệu đáng tin cậy. Vai trò nào phù hợp nhất?

A. Data warehousing specialist  
B. Data engineer  
C. Nhà phân tích chỉ lập biểu đồ  
D. Người dùng nhập liệu  

**Đáp án:** B. **Giải thích:** Mô tả này khớp vai trò data engineer. Chuyên gia kho dữ liệu tập trung phát triển quy trình lưu trữ và tổ chức dữ liệu; hai lựa chọn còn lại không tương ứng với định nghĩa.

### Câu 15

Nêu hai việc cần làm để giảm rủi ro khi xóa các hàng trùng lặp trong bảng tính.

**Đáp án:** Tạo bản sao dữ liệu trước khi chỉnh sửa và xác định tiêu chí/cột dùng để nhận diện trùng lặp. Sau khi xóa, kiểm tra lại các hàng để tránh loại nhầm bản ghi hợp lệ.

### Câu 16

Giải thích ngắn gọn sự khác nhau giữa `Length` và `Field length`.

**Đáp án:** `Length` là số ký tự hiện có trong chuỗi. `Field length` là giới hạn hoặc thiết lập số ký tự có thể nhập vào trường.

### Câu 17

Tổ chức A và B cùng hợp nhất thành một tổ chức mới. Từ nào mô tả thỏa thuận giữa hai tổ chức, và từ nào mô tả việc kết hợp hai bảng dữ liệu?

**Đáp án:** `Merger` mô tả thỏa thuận hợp nhất hai tổ chức; `Data merging` mô tả kết hợp hai hay nhiều tập dữ liệu thành một tập.

### Câu 18

Bạn nhận hai bảng khách hàng: một bảng dùng mã hội viên, bảng kia dùng email. Nêu các bước chính để chuẩn bị ghép chúng đáng tin cậy.

**Đáp án:** Xác định mục tiêu và trường cần chuyển, lập bản đồ các trường tương ứng, thống nhất định dạng/khóa nhận diện phù hợp, rồi ghép và kiểm tra mẫu cùng giá trị thiếu hoặc lỗi. Không nên giả định hai trường khác tên luôn tương ứng nếu chưa xác minh ý nghĩa.

## 9. Tóm tắt kiến thức

- Dữ liệu sạch phải đầy đủ, chính xác và liên quan đến vấn đề cần giải quyết.
- Dữ liệu bẩn có thể thiếu, sai, không nhất quán, lỗi thời, trùng lặp hoặc không liên quan; xác định đúng loại lỗi trước khi xử lý.
- `LEN` đếm ký tự; `LEFT`, `MID` trích ký tự; `TRIM` bỏ khoảng trắng; `CONCATENATE` nối chuỗi; `SPLIT` tách theo delimiter.
- Định dạng có điều kiện, xác thực dữ liệu, sắp xếp, lọc và biểu đồ hỗ trợ kiểm tra; công cụ xóa trùng cần tiêu chí đúng.
- Data mapping khớp trường; data merging kết hợp tập dữ liệu; kiểm tra tương thích sau khi chuyển.
- Bảo vệ bản gốc, chuẩn hóa định dạng và kiểm tra kết quả giúp tránh biến lỗi nhỏ thành kết luận sai.

## 10. Bài học tiếp theo

Tiếp theo là [SQL là gì, vì sao phân tích viên cần SQL và lịch sử phát triển](../03-lam-sach-du-lieu-bang-sql/01-sql-la-gi-va-lich-su-phat-trien.md), mở đầu cho module làm sạch dữ liệu bằng SQL.
