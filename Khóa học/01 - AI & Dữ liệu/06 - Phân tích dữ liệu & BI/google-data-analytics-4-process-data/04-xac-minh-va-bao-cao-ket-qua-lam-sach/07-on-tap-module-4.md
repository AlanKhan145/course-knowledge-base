---
id: "gda-process--30"
title: "Ôn tập Module 4 và tổng kết khóa"
description: "Hệ thống hóa cách xác minh, ghi lại và báo cáo dữ liệu sạch, đồng thời ôn thuật ngữ và vận dụng kiến thức của cả khóa."
order: 7
duration: 35
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "xac-minh-du-lieu", "lam-sach-du-lieu"]
objectives:
  - "Giải thích vai trò của xác minh, báo cáo và nhật ký thay đổi trong quy trình làm sạch dữ liệu."
  - "Phân biệt các thuật ngữ trọng tâm của Module 4 và các công cụ làm sạch dữ liệu đã học."
  - "Vận dụng danh sách kiểm tra để rà soát dữ liệu và mức độ phù hợp với mục tiêu dự án."
  - "Tổng hợp được các bước từ chuẩn bị, làm sạch đến xác minh kết quả phân tích."
prerequisites:
  - "Trình bày bằng chứng làm sạch và vòng phản hồi để cải thiện dữ liệu"
assessment: true
---

# Ôn tập Module 4 và tổng kết khóa

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại cách xác minh chất lượng dữ liệu, ghi lại thay đổi và truyền đạt kết quả. Bạn cũng sẽ nối các kỹ năng lấy mẫu, bảng tính, SQL và báo cáo thành một quy trình làm việc có thể kiểm tra lại.

## 1. Tổng quan

Module 4 chuyển trọng tâm từ việc sửa lỗi sang chứng minh rằng dữ liệu sau làm sạch đáng tin cậy và còn phù hợp với câu hỏi kinh doanh. Xác minh là bước kiểm tra kết quả; báo cáo và nhật ký thay đổi giúp người khác hiểu điều gì đã được làm, vì sao làm và có thể xem lại ra sao.

Khi làm sạch xong, đừng chỉ nhìn vài ô vừa sửa. Hãy đối chiếu dữ liệu gốc với dữ liệu sạch, rà soát lỗi còn sót, kiểm tra các con số có hợp lý không và quay lại mục tiêu dự án. Một bảng nhìn gọn gàng vẫn có thể sai nếu mất bản ghi, trùng lặp hoặc dùng định dạng không nhất quán.

Bài ôn tập này gồm thuật ngữ của module, liên hệ các công cụ từ ba module trước và câu hỏi tự kiểm tra. Khi hoàn thành, bạn có thể giải thích cách bảo vệ tính toàn vẹn dữ liệu từ lúc lấy mẫu đến lúc bàn giao kết quả.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao cần xác minh và báo cáo sau khi làm sạch.
- [ ] Nhận diện lỗi còn sót và lựa chọn cách kiểm tra phù hợp.
- [ ] Phân biệt nhật ký thay đổi, kiểm soát phiên bản, báo cáo và xác minh.
- [ ] Vận dụng kiến thức bốn module vào tình huống và câu hỏi ôn tập.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Xác minh dữ liệu là gì và vì sao cần xác minh](./01-xac-minh-du-lieu-la-gi.md), [Quy trình xác minh: đối chiếu dữ liệu gốc, nhìn tổng thể dự án và nhận diện bất thường](./02-quy-trinh-xac-minh-doi-chieu-va-nhin-tong-the.md), [Báo cáo và lập tài liệu quy trình làm sạch dữ liệu](./04-bao-cao-va-lap-tai-lieu-quy-trinh-lam-sach.md) và [Nhật ký thay đổi và hệ thống kiểm soát phiên bản](./05-nhat-ky-thay-doi-va-kiem-soat-phien-ban.md). Bài liền trước là [Trình bày bằng chứng làm sạch và vòng phản hồi để cải thiện dữ liệu](./06-trinh-bay-bang-chung-va-vong-phan-hoi-cua-du-lieu-sach.md).

Để ôn toàn khóa, hãy nhớ Module 1 về tính toàn vẹn, quần thể, mẫu, sai số và kiểm định; Module 2 về làm sạch trong bảng tính; Module 3 về SQL và biến đổi dữ liệu; Module 4 về xác minh, tài liệu hóa, báo cáo và phản hồi.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Mục tiêu kinh doanh"] --> B["Đối chiếu dữ liệu gốc"]
B --> C["Làm sạch và sửa lỗi"]
C --> D["Xác minh kết quả"]
D --> E["Ghi nhật ký thay đổi"]
E --> F["Báo cáo bằng chứng"]
F --> G["Phản hồi và cải tiến"]
G --> A
```

Bắt đầu bằng câu hỏi dự án cần trả lời; mục tiêu này quyết định dữ liệu nào cần thiết. So sánh bản gốc và bản sạch để tìm lỗi, sau đó kiểm tra cả lỗi kỹ thuật lẫn tính hợp lý theo nghiệp vụ.

Nhật ký thay đổi giúp tái dựng các quyết định, còn kiểm soát phiên bản cho phép theo dõi và khôi phục các trạng thái trước. Báo cáo truyền đạt kết quả cho nhóm và các bên liên quan. Phản hồi từ quá trình báo cáo có thể giúp cải thiện biểu mẫu, quy trình thu thập hoặc kiểm soát chất lượng cho dự án sau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **CASE** (biểu thức điều kiện SQL) | *"A SQL statement that returns records that meet conditions by including an if/then statement in a query"* — cấu trúc SQL xét điều kiện và trả về giá trị phù hợp, thường có nhánh `WHEN` và `ELSE`. | Chuẩn hóa biến thể tên sai về tên chuẩn khi điều kiện khớp. |
| **Changelog** (nhật ký thay đổi) | *"A file containing a chronologically ordered list of modifications made to a project"* — tệp liệt kê các sửa đổi của dự án theo thứ tự thời gian. | Ghi ngày, nội dung, lý do và người thực hiện. |
| **COUNTA** (hàm đếm ô có giá trị) | *"A spreadsheet function that counts the total number of values within a specified range"* — hàm bảng tính đếm các ô có giá trị trong phạm vi chỉ định. | Đếm số ô chứa dữ liệu trong cột phản hồi. |
| **Find and replace** (tìm và thay thế) | *"A tool that finds a specified search term and replaces it with something else"* — công cụ tìm một chuỗi được chỉ định rồi thay bằng nội dung khác. | Tìm mã viết sai lặp lại và thay bằng mã chuẩn sau khi xác nhận. |
| **Verification** (xác minh) | *"A process to confirm that a data-cleaning effort was well executed and the resulting data is accurate and reliable"* — quy trình xác nhận việc làm sạch được thực hiện đúng và dữ liệu kết quả chính xác, đáng tin cậy. | Đối chiếu bản sạch với bản gốc và mục tiêu phân tích. |
| **Data integrity** (tính toàn vẹn dữ liệu) | Mức độ dữ liệu được duy trì chính xác, nhất quán và không bị mất hoặc sai lệch trong quá trình xử lý. | Lưu bản gốc để có thể đối chiếu thay đổi. |
| **Data cleaning** (làm sạch dữ liệu) | Phát hiện và sửa hoặc xử lý dữ liệu sai, thiếu, trùng, không nhất quán hay không phù hợp mục tiêu. | Loại bỏ khoảng trắng thừa và thống nhất cách ghi ngày. |
| **Report / reporting** (báo cáo) | Cách tổng hợp và truyền đạt các bước làm sạch, kết quả xác minh và giới hạn liên quan cho người cần sử dụng thông tin. | Nêu lỗi đã sửa, cách sửa và phần cần theo dõi. |
| **Version control system** (hệ thống kiểm soát phiên bản) | Công cụ quản lý lịch sử thay đổi của dữ liệu, mã hoặc tài liệu, hỗ trợ so sánh và hoàn nguyên phiên bản. | Xem lại truy vấn trước khi sửa và khôi phục khi cần. |
| **Pivot table** (bảng tổng hợp) | Công cụ tái tổ chức, nhóm, đếm, tổng hợp hoặc tính trung bình dữ liệu để nhìn mẫu hình. | Nhóm phản hồi theo loại vấn đề để thấy lỗi lặp lại. |
| **Margin of error** (biên độ sai số) | Khoảng sai lệch dự kiến quanh một ước lượng mẫu; thường được trình bày cùng mức tin cậy. | Dùng khi diễn giải ước lượng khảo sát, không coi con số mẫu là tuyệt đối. |
| **Confidence level** (mức tin cậy) | Tỷ lệ dài hạn mà phương pháp tạo khoảng tin cậy bao phủ giá trị thật của quần thể nếu lặp lại lấy mẫu. | Phải nêu cùng khoảng tin cậy và biên độ sai số khi báo cáo khảo sát. |
| **SQL** (ngôn ngữ truy vấn có cấu trúc) | Ngôn ngữ dùng để truy vấn và thao tác dữ liệu trong cơ sở dữ liệu quan hệ. | `SELECT` lấy các trường cần kiểm tra. |
| **DISTINCT** (lọc giá trị duy nhất) | Từ khóa SQL giúp trả về các hàng khác nhau, thường dùng để xem hoặc loại trùng trong kết quả truy vấn. | Liệt kê các mã sản phẩm duy nhất để rà soát biến thể. |
| **TRIM** (loại khoảng trắng thừa) | Hàm loại bỏ khoảng trắng đầu/cuối và khoảng trắng dư thừa theo cách triển khai của công cụ. | Chuẩn hóa chuỗi tên trước khi so khớp. |
| **CAST** (chuyển kiểu dữ liệu) | Hàm chuyển một giá trị sang kiểu dữ liệu khác khi kiểu đích phù hợp. | Chuyển chuỗi số sang kiểu số trước phép tính. |
| **COALESCE** (chọn giá trị không rỗng đầu tiên) | Hàm trả về biểu thức đầu tiên không NULL trong danh sách, hữu ích khi cần giá trị thay thế có chủ đích. | Dùng giá trị mặc định đã được thống nhất khi trường có NULL. |

## 6. Ví dụ minh họa

**Ví dụ minh họa: Một cột ngày có nhiều cách ghi.** Giả sử bản gốc có ngày dưới dạng văn bản, một số hàng dùng tháng/ngày/năm, hàng khác dùng ngày/tháng/năm. Trước tiên xác định định dạng đúng từ quy tắc dự án và nguồn dữ liệu; sau đó chuyển về kiểu ngày thống nhất rồi so sánh số bản ghi trước và sau. Không nên chọn định dạng chỉ vì nó làm bảng trông đồng đều: khi ngày và tháng đều có giá trị nhỏ, hai định dạng có thể bị hiểu nhầm mà không báo lỗi.

**Ví dụ minh họa: Dùng CASE để chuẩn hóa lỗi lặp.** Nếu tên khách hàng `Tnoy` là lỗi đã được xác nhận và cần đổi thành `Tony`, có thể viết:

```sql
SELECT customer_id,
CASE
WHEN first_name = 'Tnoy' THEN 'Tony'
ELSE first_name
END AS cleaned_name
FROM customer_name;
```

Điều kiện `WHEN` chỉ sửa giá trị khớp chính xác; `ELSE` giữ nguyên các tên khác. Không nên thay mọi tên gần giống bằng `Tony`, vì có thể làm sai người. Sau truy vấn, kiểm tra số hàng, các giá trị còn lại và một số trường hợp đối chiếu với bản gốc.

**Ví dụ minh họa: Khảo sát có nhiều phản hồi hơn số người được mời.** Nếu gửi khảo sát cho 1.000 khách hàng mà kết quả có hơn 1.000 phản hồi, không kết luận ngay là dữ liệu sai. Kiểm tra khóa nhận diện, phản hồi lặp và quy tắc cho phép gửi nhiều lần; một người có thể phản hồi nhiều lần hoặc quy trình làm sạch chưa xử lý trùng. Sau khi xác minh nguyên nhân, ghi cách xử lý vào changelog và giải thích ảnh hưởng trong báo cáo.

> [!TIP] Rà soát hai lượt
> Lượt đầu kiểm tra lỗi kỹ thuật như NULL, chính tả, kiểu dữ liệu, khoảng trắng, trùng lặp và ngày tháng. Lượt sau hỏi dữ liệu có hợp lý với lĩnh vực, vấn đề kinh doanh và mục tiêu dự án không.

## 7. Những lỗi thường gặp

- **Làm sạch và xác minh:** Làm sạch là sửa hoặc xử lý lỗi; xác minh là kiểm tra việc sửa có đúng và kết quả có đáng tin hay không.
- **Changelog và lịch sử phiên bản:** Lịch sử phiên bản ghi trạng thái hoặc chỉnh sửa tự động; changelog diễn giải thay đổi theo thời gian, thường gồm lý do và tác động.
- **Báo cáo và nhật ký thay đổi:** Nhật ký lưu từng thay đổi để truy vết; báo cáo chọn thông tin cần thiết để truyền đạt kết quả và bằng chứng.
- **Đếm giá trị và đếm hàng:** `COUNTA` đếm ô có giá trị, không khẳng định số đó là số người duy nhất. Muốn xác định người duy nhất phải dùng định danh và quy tắc trùng phù hợp.
- **Sửa lỗi lặp và thay thế mù quáng:** `Find and replace` tiện khi chuỗi sai đã được xác nhận; thay thế toàn cục có thể sửa nhầm giá trị hợp lệ.
- **Dữ liệu sạch và dữ liệu phù hợp:** Hết lỗi định dạng không đồng nghĩa dữ liệu trả lời đúng câu hỏi. Luôn quay lại mục tiêu kinh doanh.
- **Mẫu và quần thể:** Mẫu là phần quan sát được dùng để suy luận về quần thể. Biên độ sai số và mức tin cậy giúp diễn giải ước lượng, không loại bỏ sai lệch do chọn mẫu hay lỗi thu thập.

## 8. Câu hỏi ôn tập

### Câu 1

Xác minh dữ liệu chủ yếu nhằm mục đích nào?

A. Xóa mọi giá trị thiếu khỏi mọi bảng dữ liệu  
B. Xác nhận việc làm sạch được thực hiện đúng và kết quả đáng tin cậy  
C. Tăng số hàng để mẫu lớn hơn  
D. Thay thế báo cáo phân tích bằng nhật ký thay đổi  

**Đáp án:** B. **Giải thích:** Xác minh kiểm tra chất lượng quy trình và dữ liệu kết quả. A không phải lúc nào cũng đúng vì NULL có thể có ý nghĩa; C không phải mục tiêu; D nhầm báo cáo với nhật ký.

### Câu 2

Sau khi chuẩn hóa một cột tên sản phẩm, bước nào giúp kiểm tra xem lỗi ban đầu đã được xử lý mà không làm mất dữ liệu hợp lệ?

A. Xóa bản dữ liệu gốc  
B. Chỉ xem biểu đồ cuối cùng  
C. Đối chiếu bản gốc với bản sạch và rà các trường hợp đã sửa  
D. Đổi tên cột để che các giá trị bất thường  

**Đáp án:** C. **Giải thích:** Đối chiếu cho thấy điều gì đổi và hỗ trợ phát hiện sửa nhầm. A làm mất điểm tham chiếu; B không kiểm tra từng trường hợp; D không xử lý vấn đề dữ liệu.

### Câu 3

Trong SQL, `CASE` hữu ích nhất khi nào?

A. Cần áp dụng điều kiện để trả về giá trị phù hợp cho từng hàng  
B. Cần đếm ô không rỗng trong bảng tính  
C. Cần ghi lịch sử phiên bản tự động  
D. Cần tính biên độ sai số của khảo sát  

**Đáp án:** A. **Giải thích:** `CASE` xét các điều kiện và trả giá trị theo nhánh phù hợp. B là vai trò của `COUNTA`; C thuộc công cụ kiểm soát phiên bản; D là vấn đề thống kê.

### Câu 4

Một tệp liệt kê các thay đổi của dự án theo ngày, kèm lý do sửa truy vấn. Thuật ngữ phù hợp nhất là gì?

A. Quần thể  
B. Pivot table  
C. Khoảng tin cậy  
D. Changelog  

**Đáp án:** D. **Giải thích:** Changelog lưu danh sách sửa đổi theo thời gian và có thể kèm lý do. Các lựa chọn còn lại lần lượt là tập đối tượng nghiên cứu, công cụ tổng hợp và khoảng ước lượng thống kê.

### Câu 5

Trong bảng tính, `COUNTA` đếm điều gì?

A. Tổng số giá trị có mặt trong phạm vi chỉ định  
B. Số giá trị khác nhau sau khi loại trùng  
C. Số lỗi chính tả trong một cột  
D. Số ô chỉ chứa số  

**Đáp án:** A. **Giải thích:** `COUNTA` đếm ô có giá trị, gồm các loại nội dung được công cụ xem là không rỗng. B cần cách đếm giá trị duy nhất; C và D không phải chức năng của COUNTA.

### Câu 6

Một mã lỗi đã được xác nhận xuất hiện nhiều lần. Công cụ tìm kiếm chuỗi đó và thay bằng mã chuẩn được gọi là gì?

A. CAST  
B. Find and replace  
C. COALESCE  
D. Version control  

**Đáp án:** B. **Giải thích:** Find and replace tìm chuỗi chỉ định và thay bằng chuỗi khác. CAST đổi kiểu dữ liệu; COALESCE chọn giá trị không NULL đầu tiên; kiểm soát phiên bản quản lý lịch sử thay đổi.

### Câu 7

Đúng hay sai: Nếu dữ liệu không còn lỗi định dạng, dữ liệu chắc chắn phù hợp với mục tiêu kinh doanh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Sửa định dạng chỉ xử lý một nhóm vấn đề. Cần xác nhận dữ liệu thực sự giúp trả lời vấn đề kinh doanh và đáp ứng mục tiêu dự án.

### Câu 8

Nhóm thấy một khách hàng có nhiều phản hồi khảo sát. Cách xử lý ban đầu hợp lý nhất là gì?

A. Xóa tất cả phản hồi của khách hàng đó ngay  
B. Giữ lại phản hồi cuối cùng mà không cần quy tắc  
C. Kiểm tra định danh, quy tắc khảo sát và nguyên nhân trùng trước khi xử lý  
D. Cộng các phản hồi thành một con số  

**Đáp án:** C. **Giải thích:** Cần hiểu quy tắc thu thập và ý nghĩa của bản ghi trước khi xóa hay gộp. A, B và D đều áp dụng xử lý tùy tiện, có thể làm lệch kết quả.

### Câu 9

Chọn nhiều: Những nội dung nào nên có trong danh sách rà soát dữ liệu sạch?

A. Giá trị NULL, lỗi chính tả và lỗi gõ số  
B. Khoảng trắng, ký tự thừa và dữ liệu trùng  
C. Kiểu dữ liệu, định dạng ngày và nhãn cột  
D. Màu nền yêu thích của người phân tích  

**Đáp án:** A, B, C. **Giải thích:** Đây đều là vấn đề chất lượng cần kiểm tra; cũng cần xem dữ liệu bị cắt ngắn, chuỗi không nhất quán và logic nghiệp vụ. Màu nền cá nhân không xác minh chất lượng dữ liệu.

### Câu 10

Một bảng tổng hợp được dùng để nhóm lỗi theo loại và đếm số lần xuất hiện. Công cụ đó là gì?

A. COALESCE  
B. Changelog  
C. CAST  
D. Pivot table  

**Đáp án:** D. **Giải thích:** Pivot table có thể nhóm, đếm và tổng hợp dữ liệu. Các lựa chọn kia lần lượt là hàm xử lý NULL, nhật ký thay đổi và chuyển kiểu dữ liệu.

### Câu 11

Đúng hay sai: Nhật ký thay đổi có thể ghi lại lý do sửa và người thực hiện để đồng nghiệp truy vết quyết định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nhật ký thay đổi thường ghi thành phần sửa, mô tả, thời điểm, người thực hiện và lý do. Chi tiết này giúp cộng tác và xem lại quyết định.

### Câu 12

Một mẫu khảo sát có ước lượng kèm biên độ sai số và mức tin cậy. Cách hiểu nào đúng nhất?

A. Hai chỉ số đảm bảo không có sai lệch do cách chọn mẫu  
B. Chúng giúp mô tả độ bất định lấy mẫu, nhưng không tự sửa sai lệch thu thập  
C. Biên độ sai số là số lượng bản ghi trùng  
D. Mức tin cậy là tỷ lệ dữ liệu đã được làm sạch  

**Đáp án:** B. **Giải thích:** Các khái niệm này mô tả độ bất định của ước lượng theo phương pháp lấy mẫu. Chúng không khắc phục sai lệch chọn mẫu, lỗi đo lường hay lỗi nhập liệu; A, C và D diễn giải sai.

### Câu 13

Nêu hai việc cần làm khi phát hiện định dạng ngày tháng không nhất quán sau khi làm sạch.

**Đáp án:** Xác định định dạng đúng dựa trên quy tắc dự án và nguồn dữ liệu, rồi chuẩn hóa kiểu ngày. Sau đó đối chiếu bản gốc, kiểm tra các trường hợp mơ hồ và xác nhận số hàng không bị mất hoặc diễn giải sai.

### Câu 14

Một đồng nghiệp cần tiếp quản dự án khi bạn vắng mặt. Những tài liệu nào giúp họ hiểu thay đổi và kiểm tra kết quả?

**Đáp án:** Cung cấp báo cáo làm sạch, tài liệu quy trình, changelog và quyền xem lịch sử phiên bản phù hợp. Báo cáo giải thích kết quả; changelog nêu thay đổi và lý do; lịch sử phiên bản hỗ trợ xem hoặc khôi phục trạng thái.

### Câu 15

Nêu một cách dùng SQL và một cách dùng bảng tính có thể hỗ trợ làm sạch dữ liệu.

**Đáp án:** Trong SQL có thể dùng `TRIM` để xử lý khoảng trắng, `DISTINCT` để xem các giá trị duy nhất hoặc `CAST` để chuyển kiểu. Trong bảng tính có thể lọc, dùng định dạng có điều kiện, `COUNTA` hoặc Find and replace sau khi đã xác nhận quy tắc sửa.

## 9. Tóm tắt kiến thức

- Xác minh xác nhận việc làm sạch đúng cách và dữ liệu kết quả chính xác, đáng tin cậy, phù hợp mục tiêu.
- Đối chiếu dữ liệu gốc và dữ liệu sạch; rà NULL, chính tả, số, khoảng trắng, trùng lặp, kiểu dữ liệu, ngày tháng, nhãn và logic nghiệp vụ.
- Báo cáo truyền đạt thay đổi, phương pháp, kết quả và những điểm cần chú ý; tài liệu rõ ràng tăng minh bạch và hỗ trợ cộng tác.
- Changelog ghi sửa đổi theo trình tự thời gian; kiểm soát phiên bản giúp so sánh và hoàn nguyên.
- Công cụ chỉ hữu ích khi được dùng theo quy tắc đã xác nhận: `CASE`, Pivot table, `TRIM`, `DISTINCT`, `CAST`, `COALESCE` và hàm bảng tính đều cần kiểm tra kết quả.
- Trong toàn khóa, lấy mẫu và kiểm định giúp hiểu giới hạn suy luận; bảng tính và SQL hỗ trợ xử lý; xác minh và báo cáo giúp bảo vệ chất lượng đầu ra.

## 10. Bài học tiếp theo

Đây là bài cuối của Khóa 4. Khóa tiếp theo là Khóa 5: **Analyze Data to Answer Questions**.
