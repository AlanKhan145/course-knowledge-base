---
id: "gda-ask--18"
title: "Ôn tập Module 3: bảng tính, tư duy cấu trúc và thuật ngữ"
description: "Hệ thống hóa thuật ngữ bảng tính, tư duy cấu trúc và bối cảnh dữ liệu, rồi tự đánh giá qua câu hỏi ôn tập."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "tu-duy-cau-truc"]
objectives:
  - "Giải thích và phân biệt các thuật ngữ bảng tính thường gặp."
  - "Mô tả cách tư duy có cấu trúc và phạm vi công việc hỗ trợ giải quyết vấn đề."
  - "Liệt kê sáu câu hỏi giúp đặt dữ liệu vào đúng bối cảnh."
  - "Vận dụng thuật ngữ để chọn cách tổ chức và phân tích dữ liệu phù hợp."
prerequisites:
  - "Bối cảnh của dữ liệu, thiên kiến và sáu câu hỏi who, what, where, when, why, how"
assessment: true
---

# Ôn tập Module 3: bảng tính, tư duy cấu trúc và thuật ngữ

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa cách bảng tính tổ chức, tính toán và trình bày dữ liệu, cùng cách xác định vấn đề, phạm vi và bối cảnh. Phần câu hỏi giúp bạn kiểm tra khả năng phân biệt thuật ngữ và áp dụng chúng vào tình huống thực tế.

## 1. Tổng quan

Module 3 nối hai nhóm kỹ năng. Nhóm thứ nhất là làm việc với bảng tính: đọc cấu trúc hàng, cột và ô; dùng công thức, hàm, sắp xếp và lọc để biến dữ liệu thành bằng chứng dễ kiểm tra. Nhóm thứ hai là tư duy có cấu trúc: xác định vấn đề trước khi lao vào giải pháp, nhận diện các hoạt động liên quan và thống nhất phạm vi công việc.

Bảng tính không tự quyết định câu hỏi nào đáng hỏi. Nhà phân tích cần hiểu dữ liệu được tạo ra trong hoàn cảnh nào, ai tạo hoặc thu thập dữ liệu, vì sao dữ liệu tồn tại và phương pháp thu thập là gì. Nếu bỏ qua bối cảnh hoặc để thiên kiến chi phối, phép tính có thể đúng nhưng kết luận vẫn sai lệch.

Bài ôn này tập trung vào thuật ngữ cốt lõi và những mối nối giữa chúng. Khi làm câu hỏi, hãy đọc kỹ động từ: “đếm”, “cộng”, “lọc”, “sắp xếp” và “xác định phạm vi” mô tả những thao tác khác nhau.

## 2. Mục tiêu học tập

- [ ] Giải thích các hàm, thành phần và thao tác bảng tính trong bảng thuật ngữ.
- [ ] So sánh công thức với hàm, lọc với sắp xếp, doanh thu với ROI.
- [ ] Mô tả vai trò của problem domain và scope of work trong dự án.
- [ ] Vận dụng bối cảnh dữ liệu để diễn giải một kết quả thận trọng.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại thao tác và chức năng bảng tính, hãy đọc [Vai trò của bảng tính, hàm và công thức](./01-vai-tro-cua-bang-tinh-ham-va-cong-thuc.md). Để ôn cách xác định nhiệm vụ và giới hạn dự án, xem [Xác định vấn đề, tư duy có cấu trúc và phạm vi công việc (SOW)](./03-tu-duy-co-cau-truc-va-pham-vi-cong-viec.md). Bài gần nhất là [Bối cảnh của dữ liệu, thiên kiến và sáu câu hỏi who, what, where, when, why, how](./04-boi-canh-du-lieu-va-thien-kien.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["Vấn đề và problem domain"] --> B["Tư duy có cấu trúc"]
    B --> C["Scope of work"]
    C --> D["Bảng tính và dữ liệu"]
    D --> E["Công thức và hàm"]
    D --> F["Lọc và sắp xếp"]
    E --> G["Bằng chứng và kết quả"]
    F --> G
    H["Bối cảnh và sáu câu hỏi"] --> G
    I["Thiên kiến"] --> G
```

Trước tiên, xác định vấn đề và problem domain để biết những hoạt động nào ảnh hưởng đến hoặc chịu ảnh hưởng bởi vấn đề. Tư duy có cấu trúc chia việc lớn thành các phần có thứ tự; scope of work ghi rõ những phần đã thống nhất cần hoàn thành. Bảng tính hỗ trợ tổ chức và tính toán dữ liệu bằng công thức, hàm, lọc và sắp xếp. Kết quả cần được diễn giải cùng bối cảnh, đồng thời kiểm tra thiên kiến trước khi dùng làm bằng chứng cho quyết định.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **AVERAGE** (trung bình) | *“A spreadsheet function that returns an average of the values from a selected range”* — hàm trả về giá trị trung bình của một vùng được chọn. | Tính chi phí trung bình từ các ô chi phí. |
| **Borders** (đường viền) | *“Lines that can be added around two or more cells on a spreadsheet”* — các đường kẻ có thể thêm quanh từ hai ô trở lên. | Viền quanh tiêu đề và bảng tổng hợp. |
| **Cell reference** (tham chiếu ô) | *“A cell or a range of cells in a worksheet typically used in formulas and functions”* — một ô hoặc vùng ô trong trang tính, thường được dùng trong công thức và hàm. | `A1` là tham chiếu một ô; `A1:A5` là vùng ô. |
| **COUNT** (đếm ô) | *“A spreadsheet function that counts the number of cells in a range that meet a specific criteria”* — hàm đếm số ô trong vùng. Trong Google Sheets và Excel, `COUNT` đếm các ô chứa số; muốn đếm theo điều kiện (ví dụ loại chi phí là “vật liệu”) cần dùng `COUNTIF`. | Đếm có bao nhiêu ô trong cột chi phí đã nhập số liệu. |
| **Equation** (phương trình/biểu thức toán học) | *“A calculation that involves addition, subtraction, multiplication, or division (also called a math expression)”* — phép tính gồm cộng, trừ, nhân hoặc chia; còn gọi là biểu thức toán học. | `3 + 4` là một phép tính. |
| **Fill handle** (núm điều khiển điền) | *“A box in the lower-right-hand corner of a selected spreadsheet cell that can be dragged through neighboring cells in order to continue an instruction”* — ô vuông ở góc dưới bên phải ô đang chọn; kéo qua các ô kế bên để tiếp tục quy tắc hoặc chỉ dẫn. | Kéo công thức xuống các hàng tiếp theo. |
| **Filtering** (lọc) | *“The process of showing only the data that meets a specified criteria while hiding the rest”* — chỉ hiển thị dữ liệu đáp ứng tiêu chí và ẩn phần còn lại. | Chỉ xem các giao dịch thuộc một loại chi phí. |
| **Header** (hàng tiêu đề) | *“The first row in a spreadsheet that labels the type of data in each column”* — hàng đầu tiên đặt nhãn cho loại dữ liệu ở từng cột. | Các nhãn “Ngày”, “Dự án”, “Chi phí”. |
| **Math expression** (biểu thức toán học) | *“A calculation that involves addition, subtraction, multiplication, or division (also called an equation)”* — phép tính có cộng, trừ, nhân hoặc chia; cũng được gọi là equation. | `A1+B1` biểu diễn phép cộng hai giá trị. |
| **Math function** (hàm toán học) | *“A function that is used as part of a mathematical formula”* — hàm được dùng như một phần của công thức toán học. | Dùng SUM trong một công thức tính toán. |
| **MAX** (giá trị lớn nhất) | *“A spreadsheet function that returns the largest numeric value from a range of cells”* — hàm trả về giá trị số lớn nhất trong vùng ô. | Tìm khoản chi lớn nhất trong vùng. |
| **MIN** (giá trị nhỏ nhất) | *“A spreadsheet function that returns the smallest numeric value from a range of cells”* — hàm trả về giá trị số nhỏ nhất trong vùng. | Tìm khoản chi nhỏ nhất trong vùng. |
| **Open data** (dữ liệu mở) | *“Data that is available to the public”* — dữ liệu có sẵn để công chúng truy cập. | Bộ dữ liệu được công khai cho mọi người sử dụng. |
| **Operator** (toán tử) | *“A symbol that names the operation or calculation to be performed”* — ký hiệu chỉ phép toán hoặc phép tính cần thực hiện. | `+` chỉ phép cộng; `*` chỉ phép nhân. |
| **Order of operations** (thứ tự thực hiện phép tính) | *“Using parentheses to group together spreadsheet values in order to clarify the order in which operations should be performed”* — dùng dấu ngoặc để nhóm giá trị và làm rõ thứ tự thực hiện phép tính. | `(A1+B1)*C1` yêu cầu cộng trước rồi nhân. |
| **Problem domain** (lĩnh vực vấn đề) | *“The area of analysis that encompasses every activity affecting or affected by a problem”* — lĩnh vực phân tích bao gồm mọi hoạt động tác động đến vấn đề hoặc bị vấn đề tác động. | Với trễ giao hàng, xét cả khâu chuẩn bị và giao nhận. |
| **Range** (vùng ô) | *“A collection of two or more cells in a spreadsheet”* — tập hợp từ hai ô trở lên trong bảng tính. | `B2:B8` là một vùng ô. |
| **Report** (báo cáo) | *“A static collection of data periodically given to stakeholders”* — tập hợp dữ liệu tĩnh được gửi định kỳ cho các bên liên quan. | Báo cáo tháng gửi cho nhóm quản lý. |
| **Return on investment (ROI)** (tỷ suất hoàn vốn) | *“A formula that uses the metrics of investment and profit to evaluate the success of an investment”* — công thức dùng các chỉ số đầu tư và lợi nhuận để đánh giá mức thành công của khoản đầu tư. | Đánh giá một khoản đầu tư bằng chi phí bỏ ra và lợi nhuận thu được. |
| **Revenue** (doanh thu) | *“The total amount of income generated by the sale of goods or services”* — tổng thu nhập tạo ra từ việc bán hàng hóa hoặc dịch vụ. | Tổng tiền thu từ dịch vụ đã bán. |
| **Scope of work (SOW)** (phạm vi công việc) | *“An agreed-upon outline of the tasks to be performed during a project”* — bản mô tả các nhiệm vụ đã được thống nhất sẽ thực hiện trong dự án. | Thống nhất việc lập danh sách, in và gửi thiệp. |
| **Sorting** (sắp xếp) | *“The process of arranging data into a meaningful order to make it easier to understand, analyze, and visualize”* — sắp dữ liệu theo thứ tự có ý nghĩa để dễ hiểu, phân tích và trực quan hóa. | Sắp dự án theo chi phí từ cao xuống thấp. |
| **SUM** (tổng) | *“A spreadsheet function that adds the values of a selected range of cells”* — hàm cộng các giá trị trong vùng ô được chọn. | Cộng các chi phí của một dự án. |

Một số hàm khác cũng thường gặp trong bảng tính là IF để tính theo điều kiện và VLOOKUP để tìm rồi trả về dữ liệu từ bảng khác. Công thức do người dùng nhập để tính trên dữ liệu; hàm là công cụ được định nghĩa sẵn, có thể dùng trong công thức. Khi chia sẻ dữ liệu, cần xem xét quyền truy cập và bảo mật. Bảng tính có thể lưu trữ, tổ chức, lọc, cập nhật dữ liệu, kết nối nguồn khác, tạo biểu đồ hoặc bảng tổng hợp. Bảng tính ít dùng có thể được lưu trữ để tham chiếu; chỉ xóa khi không còn cần thiết, đã có bản sao lưu phù hợp và tuân thủ quy định liên quan.

## 6. Ví dụ minh họa

**Ví dụ minh họa: chọn hàm và thao tác để phân tích chi phí.** Giả sử một bảng có các cột Dự án, Tháng và Chi phí. Trước tiên, kiểm tra header để chắc các cột có nhãn rõ ràng. Dùng filtering để chỉ hiện các dòng đáp ứng tiêu chí thời gian hoặc loại chi phí; dùng sorting để sắp các dòng theo chi phí và thấy thứ tự lớn nhỏ. Hai thao tác này không thay thế nhau: lọc ẩn dòng không phù hợp, còn sắp xếp đổi thứ tự dòng.

Tiếp theo, nếu cần tổng chi phí của các ô trong vùng, dùng SUM; nếu cần trung bình, dùng AVERAGE; nếu cần giá trị cao nhất hoặc thấp nhất, dùng MAX hoặc MIN. COUNT phù hợp khi cần đếm số ô chứa số (muốn đếm theo một điều kiện, dùng COUNTIF), chứ không phải cộng giá trị tiền. Công thức `=A1+B1` dùng tham chiếu ô và toán tử cộng; khi dùng fill handle, công thức có thể được tiếp tục ở các ô liền kề. Kiểm tra thứ tự phép tính bằng ngoặc khi biểu thức có nhiều phép toán.

**Ví dụ minh họa: xác định phạm vi trước khi phân tích.** Giả sử một nhóm muốn tìm hiểu vì sao giao hàng bị trễ. Problem domain gồm hoạt động có thể tác động đến việc trễ và hoạt động bị việc trễ ảnh hưởng. Trước khi xử lý, nhóm cần thống nhất scope of work: câu hỏi nào cần trả lời, dữ liệu nào cần xem, nhiệm vụ và sản phẩm bàn giao nào thuộc dự án. Nếu chỉ xem giờ giao hàng mà bỏ qua khâu chuẩn bị, nhóm có thể bỏ sót yếu tố quan trọng. Một phạm vi rõ giúp tránh hiểu khác nhau về nhiệm vụ và kỳ vọng.

## 7. Những lỗi thường gặp

- **Công thức và hàm:** công thức là biểu thức tính toán được nhập; hàm là công cụ tính toán đã được định nghĩa sẵn. Hàm có thể nằm trong công thức.
- **SUM và COUNT:** SUM cộng các giá trị; COUNT đếm ô chứa số. Đếm số khoản chi không đồng nghĩa tính tổng tiền.
- **Filtering và sorting:** lọc giữ lại phần đáp ứng tiêu chí để hiển thị; sắp xếp đặt dữ liệu theo thứ tự có ý nghĩa.
- **Range và cell reference:** range là tập hợp nhiều ô; cell reference là cách chỉ tới một ô hoặc một vùng trong công thức/hàm.
- **Revenue và ROI:** doanh thu là tổng thu từ bán hàng hóa hoặc dịch vụ; ROI dùng chỉ số đầu tư và lợi nhuận để đánh giá thành công khoản đầu tư.
- **Problem domain và SOW:** problem domain mô tả khu vực phân tích rộng gồm các hoạt động liên quan; SOW nêu những nhiệm vụ dự án đã thống nhất.
- **Bối cảnh và phép tính:** phép tính đúng không tự giải thích nguyên nhân hay ý nghĩa. Cần biết ai tạo dữ liệu, dữ liệu nói về gì, từ đâu, khi nào, vì sao và bằng cách nào.
- **Thiên kiến và tính khách quan:** kinh nghiệm, niềm tin hoặc thiếu thông tin có thể làm lệch cách diễn giải. Cần xem xét các khía cạnh liên quan trước khi kết luận.

## 8. Câu hỏi ôn tập

### Câu 1

Hàm nào trả về giá trị trung bình của một vùng ô?

A. SUM  
B. COUNT  
C. AVERAGE  
D. MAX  

**Đáp án:** C. **Giải thích:** A cộng giá trị; B đếm ô chứa số; C tính trung bình; D trả về số lớn nhất.

### Câu 2

Bạn cần chỉ hiển thị những dòng đáp ứng tiêu chí “loại chi phí là vật liệu”. Thao tác nào phù hợp?

A. Filtering  
B. Sorting  
C. Thêm borders  
D. Dùng fill handle  

**Đáp án:** A. **Giải thích:** Filtering chỉ hiện phần dữ liệu thỏa tiêu chí. Sorting chỉ thay đổi thứ tự; borders định dạng ô; fill handle tiếp tục chỉ dẫn hoặc công thức.

### Câu 3

Một nhà phân tích muốn tìm khoản chi lớn nhất trong một vùng. Hàm nào phù hợp?

A. MIN  
B. MAX  
C. SUM  
D. AVERAGE  

**Đáp án:** B. **Giải thích:** MAX trả về giá trị số lớn nhất. MIN trả về số nhỏ nhất; SUM cộng; AVERAGE tính trung bình.

### Câu 4

Trong bảng tính, hàng đầu tiên ghi tên loại dữ liệu của từng cột được gọi là gì?

A. Range  
B. Cell reference  
C. Operator  
D. Header  

**Đáp án:** D. **Giải thích:** Header gắn nhãn dữ liệu ở các cột. Range là tập hợp ô; cell reference chỉ tới ô/vùng; operator là ký hiệu phép tính.

### Câu 5

Cụm nào mô tả ký hiệu chỉ phép tính cần thực hiện, chẳng hạn cộng hoặc nhân?

A. Math function  
B. Operator  
C. Report  
D. Open data  

**Đáp án:** B. **Giải thích:** Operator là ký hiệu phép toán như `+` hoặc `*`. Math function là hàm dùng trong công thức; report là tập hợp dữ liệu tĩnh gửi định kỳ; open data là dữ liệu công khai.

### Câu 6

Một nhóm muốn cộng các giá trị trong vùng `C2:C8`. Hàm nào phù hợp?

A. COUNT  
B. MIN  
C. SUM  
D. MAX  

**Đáp án:** C. **Giải thích:** SUM cộng giá trị của vùng. COUNT đếm ô chứa số; MIN và MAX lần lượt trả về số nhỏ nhất và lớn nhất.

### Câu 7

Trong biểu thức `(A1+B1)*C1`, vì sao có dấu ngoặc quanh `A1+B1`?

A. Để làm rõ phép cộng phải được thực hiện trước phép nhân  
B. Để ẩn các ô không đáp ứng tiêu chí  
C. Để sắp xếp các ô theo thứ tự  
D. Để biến biểu thức thành một báo cáo  

**Đáp án:** A. **Giải thích:** Dấu ngoặc nhóm giá trị để làm rõ thứ tự phép tính. Ẩn dữ liệu là lọc; sắp xếp là sorting; biểu thức không tự trở thành report.

### Câu 8

**Chọn nhiều.** Những phát biểu nào mô tả đúng thao tác bảng tính?

A. Fill handle có thể kéo để tiếp tục một chỉ dẫn qua các ô lân cận.  
B. Borders là các đường kẻ có thể thêm quanh các ô.  
C. Sorting chỉ hiển thị các dòng đáp ứng một tiêu chí và ẩn phần còn lại.  
D. Range là tập hợp từ hai ô trở lên.  

**Đáp án:** A, B, D. **Giải thích:** A, B và D đúng theo chức năng tương ứng. C mô tả filtering; sorting sắp dữ liệu theo thứ tự có ý nghĩa.

### Câu 9

Một nhà phân tích cần biết có bao nhiêu ô trong vùng `B2:B30` đã nhập số liệu doanh thu (các ô chứa số). Hàm nào phù hợp nhất?

A. SUM  
B. AVERAGE  
C. COUNT  
D. MAX  

**Đáp án:** C. **Giải thích:** COUNT đếm số ô chứa số trong vùng. SUM cộng giá trị, AVERAGE tính trung bình, MAX tìm số lớn nhất.

### Câu 10

Phát biểu nào phân biệt đúng revenue và return on investment (ROI)?

A. Revenue là khoản đầu tư; ROI là tổng thu từ bán hàng.  
B. Revenue là tổng thu từ bán hàng hóa hoặc dịch vụ; ROI đánh giá thành công đầu tư bằng chỉ số đầu tư và lợi nhuận.  
C. Revenue là số ô được đếm; ROI là số ô được lọc.  
D. Hai thuật ngữ đều chỉ cùng một hàm bảng tính.  

**Đáp án:** B. **Giải thích:** Revenue nói về tổng thu từ bán hàng hóa/dịch vụ; ROI dùng chỉ số đầu tư và lợi nhuận để đánh giá khoản đầu tư. Các đáp án khác đánh tráo hoặc đồng nhất hai khái niệm.

### Câu 11

**Đúng/Sai.** Dữ liệu mở là dữ liệu có sẵn để công chúng truy cập.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Open data là dữ liệu được cung cấp cho công chúng. Điều đó không có nghĩa mọi dữ liệu cá nhân đều được phép công khai.

### Câu 12

**Đúng/Sai.** Problem domain chỉ gồm các hoạt động gây ra vấn đề, không gồm hoạt động chịu ảnh hưởng bởi vấn đề.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Problem domain bao gồm mọi hoạt động ảnh hưởng đến vấn đề hoặc bị vấn đề ảnh hưởng.

### Câu 13

Nêu hai lợi ích của việc thống nhất scope of work trước khi bắt đầu dự án phân tích.

**Đáp án:** SOW làm rõ nhiệm vụ và kỳ vọng giữa các bên, giúp không bỏ sót phần việc. Nó cũng giúp xác định giới hạn dự án và giảm trở ngại do hiểu nhầm.

### Câu 14

Kể sáu câu hỏi giúp đặt dữ liệu vào bối cảnh và nêu ngắn gọn chúng hướng đến điều gì.

**Đáp án:** Who hỏi ai tạo, thu thập hoặc tài trợ dữ liệu; what hỏi dữ liệu liên quan đến điều gì; where hỏi dữ liệu bắt nguồn từ đâu; when hỏi thời điểm tạo/thu thập; why hỏi động lực thu thập; how hỏi phương pháp tạo hoặc thu thập.

### Câu 15

Một bảng tính cho biết chi phí du lịch tăng so với kỳ trước. Vì sao chưa thể chỉ từ con số đó kết luận nguyên nhân tăng?

**Đáp án:** Con số cần bối cảnh như cách thu thập, thời điểm, phạm vi và các hoạt động liên quan. Cần điều tra thêm để hình thành cách giải thích; nếu thiếu bối cảnh hoặc chịu thiên kiến, kết luận nguyên nhân có thể sai.

## 9. Tóm tắt kiến thức

- Bảng tính giúp tổ chức, tính toán, lọc, sắp xếp, trực quan hóa và hỗ trợ xây dựng bằng chứng.
- Công thức dùng tham chiếu ô, toán tử và có thể chứa hàm; SUM, AVERAGE, COUNT, MAX và MIN trả lời các nhu cầu khác nhau.
- Header giúp nhận diện cột; range và cell reference giúp mô tả vùng dữ liệu; fill handle tiếp tục chỉ dẫn qua các ô kế bên.
- Tư duy có cấu trúc bắt đầu từ việc hiểu vấn đề, chia nhỏ công việc và tổ chức thông tin theo trình tự.
- Problem domain bao quát hoạt động tác động đến hoặc chịu tác động bởi vấn đề; SOW ghi nhiệm vụ đã thống nhất.
- Bối cảnh làm cho dữ liệu có ý nghĩa; hãy hỏi who, what, where, when, why và how, đồng thời nhận diện thiên kiến.

## 10. Bài học tiếp theo

Tiếp theo là [Kỹ năng phi kỹ thuật và vì sao phải nhớ nhu cầu của nhóm](../04-luon-nho-den-cac-ben-lien-quan/01-ky-nang-phi-ky-thuat-va-nhu-cau-cua-nhom.md).
