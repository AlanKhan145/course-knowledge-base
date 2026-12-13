---
id: "gda-analyze--11"
title: "Chuyển đổi dữ liệu bằng SQL: CAST và SAFE_CAST"
description: "Sau bài này, bạn có thể dùng CAST và SAFE_CAST để đổi kiểu dữ liệu trong SQL, dự đoán lỗi chuyển đổi và xử lý giá trị không hợp lệ."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "chuyen-doi-du-lieu"]
objectives:
  - "Giải thích cú pháp CAST và vai trò của expression, AS, typename."
  - "Nhận diện các trường hợp chuyển đổi số, chuỗi và ngày bằng CAST."
  - "So sánh cách CAST và SAFE_CAST xử lý chuyển đổi thất bại."
  - "Vận dụng SAFE_CAST để tìm và xử lý dữ liệu không chuyển đổi được."
prerequisites:
  - "Xác thực dữ liệu và định dạng có điều kiện trong bảng tính"
assessment: true
---

# Chuyển đổi dữ liệu bằng SQL: CAST và SAFE_CAST

> [!SUMMARY] Tóm tắt nhanh
> CAST đổi kiểu của một giá trị trong truy vấn SQL theo kiểu đích mà bạn chỉ định. SAFE_CAST giúp truy vấn tiếp tục chạy khi một giá trị không đổi được bằng cách trả về NULL cho giá trị đó.

## 1. Tổng quan

Dữ liệu có thể trông giống nhau nhưng được lưu dưới các kiểu khác nhau: chẳng hạn mã số ở dạng chuỗi và số lượng ở dạng số nguyên. Khi cần tính toán, so sánh hoặc trình bày dữ liệu, nhà phân tích thường phải chuyển kiểu. SQL có thể thực hiện việc này ngay trong truy vấn, tương tự như thao tác chuyển đổi trong bảng tính. Bài học tập trung vào CAST và SAFE_CAST; các kiểu đích cụ thể có thể khác nhau tùy hệ cơ sở dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích cú pháp CAST và vai trò của expression, AS, typename.
- [ ] Nhận diện các trường hợp chuyển đổi số, chuỗi và ngày bằng CAST.
- [ ] So sánh cách CAST và SAFE_CAST xử lý chuyển đổi thất bại.
- [ ] Vận dụng SAFE_CAST để tìm và xử lý dữ liệu không chuyển đổi được.

## 3. Kiến thức cần chuẩn bị

Nên học trước [Xác thực dữ liệu và định dạng có điều kiện trong bảng tính](./03-xac-thuc-du-lieu-va-dinh-dang-co-dieu-kien.md). Hãy nhớ rằng kiểu dữ liệu quy định những phép toán phù hợp với một giá trị; chuỗi ký tự “125” không tự động là số 125 để cộng hoặc tính trung bình. Việc hiển thị một giá trị theo định dạng khác cũng không nhất thiết làm thay đổi kiểu dữ liệu thật của nó.

## 4. Thử đoán trước

1. Nếu cột số lượng được lưu thành chuỗi, vì sao phép cộng có thể không cho kết quả mong muốn?
2. Điều gì xảy ra khi CAST chuỗi “không rõ” sang số nguyên?
3. NULL trong kết quả SAFE_CAST có cho biết giá trị ban đầu là chuỗi rỗng hay không?

## 5. Kiến thức cốt lõi

### 5.1. Chuyển đổi kiểu trong truy vấn

**Data conversion** (chuyển đổi dữ liệu) là việc biểu diễn một giá trị bằng kiểu dữ liệu khác. CAST cho phép thực hiện việc này khi đọc dữ liệu trong truy vấn, không cần chờ người khác chuẩn hóa trước. Khả năng tự chuyển đổi giúp nhà phân tích tiến hành phân tích liền mạch hơn, giống như người lái xe biết thay lốp bị xì để tiếp tục hành trình.

CAST là một hàm theo chuẩn ANSI, được nhiều ngôn ngữ và hệ cơ sở dữ liệu sử dụng, trong đó có BigQuery. Cú pháp tổng quát:

```sql
CAST(expression AS typename)
```

- `expression`: giá trị hoặc biểu thức cần đổi kiểu.
- `AS`: từ khóa đứng trước kiểu đích.
- `typename`: tên kiểu dữ liệu muốn nhận về.

### 5.2. Các chuyển đổi thường gặp

| Mục đích | Ví dụ | Ý nghĩa |
|---|---|---|
| Số sang chuỗi | `CAST(MyCount AS STRING)` | Biểu diễn số dưới dạng văn bản |
| Chuỗi sang số nguyên | `CAST(MyVarcharCol AS INT)` | Đọc chuỗi số thành số nguyên |
| Ngày sang chuỗi | `CAST(MyDate AS STRING)` | Biểu diễn ngày dưới dạng văn bản |
| Ngày sang ngày giờ | `CAST(MyDate AS DATETIME)` | Chuyển ngày thành giá trị ngày giờ |

Tên kiểu có thể khác giữa các hệ cơ sở dữ liệu. Trong BigQuery, kiểu số nguyên chuẩn là INT64; INT là tên khác của kiểu đó. Vì vậy, trước khi chạy truy vấn ở một nền tảng cụ thể, hãy kiểm tra tên kiểu mà nền tảng hỗ trợ.

### 5.3. CAST và SAFE_CAST

CAST báo lỗi nếu không thể chuyển giá trị sang kiểu đích. SAFE_CAST dùng cú pháp tương tự, nhưng thay vì làm hỏng cả truy vấn, trả về NULL tại giá trị không chuyển đổi được. NULL là giá trị thiếu/không xác định trong SQL; nó không đồng nghĩa với số 0 hay chuỗi rỗng.

| Hàm | Khi chuyển đổi được | Khi thất bại |
|---|---|---|
| CAST | Trả về giá trị kiểu đích | Truy vấn có thể báo lỗi |
| SAFE_CAST | Trả về giá trị kiểu đích | Trả về NULL cho giá trị đó |

### 5.4. Luồng quyết định

```mermaid
flowchart TD
    A["Xác định kiểu hiện tại"] --> B["Chọn kiểu đích"]
    B --> C["Giá trị có thể chuyển đổi?"]
    C -->|"Có"| D["Nhận giá trị kiểu đích"]
    C -->|"Không, dùng CAST"| E["Truy vấn báo lỗi"]
    C -->|"Không, dùng SAFE_CAST"| F["Trả về NULL"]
```

Chọn CAST khi dữ liệu đã được kiểm soát và lỗi cần được phát hiện ngay. Chọn SAFE_CAST khi đầu vào có thể lẫn giá trị không hợp lệ và bạn muốn truy vấn hoàn tất để kiểm tra các trường hợp đó.

## 6. Giải thích chi tiết

### Kiểu dữ liệu và ý nghĩa phân tích

Chuyển đổi không chỉ là làm đẹp dữ liệu. Nếu cột số được lưu thành chuỗi, truy vấn có thể không thực hiện phép tính số học như mong đợi. CAST cho phép tạo giá trị đã chuyển kiểu ngay trong phần SELECT. Chẳng hạn, truy vấn có thể lấy cột mã số dưới dạng chuỗi để ghép với văn bản, hoặc đổi một cột chuỗi chứa chữ số thành số để tính toán.

Chuyển đổi cũng không tự xác minh rằng dữ liệu có ý nghĩa nghiệp vụ. Chuỗi “999” có thể đổi được thành số, nhưng vẫn có thể vượt ngoài phạm vi hợp lệ của bài toán. Tương tự, đổi ngày thành DATETIME không tự sửa ngày sai hoặc xác nhận ngày đó hợp lý.

### Xử lý thất bại an toàn

Với dữ liệu có chất lượng chưa rõ, một dòng chứa “không rõ” trong cột dự kiến là số có thể khiến CAST thất bại. SAFE_CAST biến riêng trường hợp đó thành NULL để truy vấn trả về các dòng khác. Sau đó, nhà phân tích nên đếm, lọc hoặc xem các giá trị NULL để quyết định cách xử lý. Không nên âm thầm thay NULL bằng 0: số 0 là một giá trị đo lường, còn NULL cho biết không có kết quả chuyển đổi.

> [!TIP] Kiểm tra giá trị
> Khi dùng SAFE_CAST, hãy chủ động tìm các dòng cho kết quả NULL. Chúng có thể phản ánh dữ liệu sai định dạng, giá trị rỗng hoặc nội dung không phải số.

> [!WARNING] Không sửa dữ liệu gốc
> CAST trong SELECT tạo ra giá trị chuyển đổi trong kết quả truy vấn. Nó không tự ghi đè cột nguồn. Hãy giữ nguyên dữ liệu gốc cho đến khi đã xác định quy tắc làm sạch và được phép cập nhật bảng.

Một vài khác biệt cần nhớ:

- **Kiểu dữ liệu với định dạng hiển thị:** định dạng ngày trong bảng tính có thể đổi cách nhìn mà không đổi giá trị nền; CAST thì yêu cầu kết quả mang kiểu đích.
- **CAST với SAFE_CAST:** CAST làm lỗi lộ rõ khi không chuyển đổi được; SAFE_CAST đổi thất bại thành NULL để có thể tiếp tục kiểm tra.
- **Chuyển đổi với xác thực:** chuyển được về mặt cú pháp không có nghĩa giá trị hợp lệ theo quy tắc nghiệp vụ.
- **Tên kiểu giữa các nền tảng:** ví dụ dùng STRING, INT và DATETIME để minh họa theo cú pháp tương thích BigQuery; hệ khác có thể dùng tên hoặc cú pháp khác.

> [!NOTE] Ngày và múi giờ
> DATETIME trong BigQuery biểu diễn ngày cùng giờ nhưng không mang múi giờ. CAST ngày sang DATETIME thường cho thời điểm đầu ngày; nếu bài toán cần thời điểm theo múi giờ, phải chọn cách biểu diễn thời gian phù hợp thay vì chỉ đổi kiểu.

## 7. Ví dụ minh họa

Giả sử bảng `Orders` có cột `MyCount` chứa số lượng, `MyVarcharCol` là chuỗi có cả chữ số lẫn vài giá trị ghi “không rõ”, và `MyDate` là ngày đặt hàng. Ta muốn xem lượng hàng dưới dạng chuỗi để tạo nhãn, đổi chuỗi số thành số nguyên, đồng thời tạo thêm cách biểu diễn ngày.

**Bước 1: Chuyển số sang chuỗi.**

```sql
SELECT CAST(MyCount AS STRING) AS count_text
FROM Orders;
```

CAST lấy giá trị trong MyCount; AS STRING yêu cầu kết quả là chuỗi. Bí danh count_text giúp người đọc nhận ra dạng kết quả.

**Bước 2: Chuyển chuỗi thành số nguyên nếu đã chắc đầu vào sạch.**

```sql
SELECT CAST(MyVarcharCol AS INT) AS count_value
FROM Orders;
```

Câu lệnh này phù hợp khi mọi giá trị đều biểu diễn được số nguyên. Với nền tảng BigQuery, INT là bí danh của INT64. Nếu có chuỗi “không rõ”, CAST có thể khiến truy vấn báo lỗi.

**Bước 3: Bảo vệ truy vấn trước giá trị lẫn lộn.**

```sql
SELECT
  MyVarcharCol,
  SAFE_CAST(MyVarcharCol AS INT) AS count_value
FROM Orders;
```

Dòng có chuỗi số sẽ có count_value là số nguyên. Dòng có “không rõ” nhận NULL; giữ lại cột gốc giúp ta biết giá trị nào cần kiểm tra.

**Bước 4: Chuyển đổi ngày theo nhu cầu.**

```sql
SELECT
  CAST(MyDate AS STRING) AS date_text,
  CAST(MyDate AS DATETIME) AS order_datetime
FROM Orders;
```

date_text tiện cho mục đích trình bày hoặc ghép văn bản. order_datetime có kiểu ngày giờ để dùng ở các phép xử lý phù hợp. Chọn kiểu dựa trên phép phân tích kế tiếp, không chỉ dựa trên hình thức hiển thị.

## 8. Thực hành

Bảng `Shipments` có các cột `units_text` (chuỗi gồm “18”, “7” và “chưa cân”), `ship_date` (ngày giao hàng), và `units` (số nguyên). Hãy viết truy vấn để: chuyển units sang STRING; chuyển units_text sang số nguyên an toàn; lấy ship_date dưới dạng STRING và DATETIME.

Checklist:

- [ ] Dùng CAST với units và STRING.
- [ ] Dùng SAFE_CAST với units_text và kiểu số nguyên.
- [ ] Chọn bí danh rõ nghĩa cho các cột kết quả.
- [ ] Giữ units_text trong kết quả để nhận biết dòng không chuyển đổi được.
- [ ] Chuyển ship_date thành cả STRING lẫn DATETIME.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT
  CAST(units AS STRING) AS units_as_text,
  units_text,
  SAFE_CAST(units_text AS INT) AS units_value,
  CAST(ship_date AS STRING) AS ship_date_text,
  CAST(ship_date AS DATETIME) AS ship_datetime
FROM Shipments;
```

INT minh họa tên kiểu trong cú pháp bài học; trong BigQuery, kiểu số nguyên chuẩn là INT64 và INT là bí danh của nó. Giá trị “chưa cân” cho units_value thành NULL; cột gốc vẫn còn để rà soát.

</details>

## 9. Những lỗi thường gặp

- **Nhầm CAST với định dạng hiển thị** — CAST tạo kết quả có kiểu dữ liệu đích; đổi cách hiển thị chưa chắc thay đổi kiểu nền.
- **Nhầm SAFE_CAST với sửa dữ liệu** — SAFE_CAST chỉ trả NULL khi thất bại, không đoán giá trị đúng thay người phân tích.
- **Nhầm NULL với 0** — NULL cho biết không có giá trị chuyển đổi, còn 0 là một giá trị số cụ thể.
- **Nhầm kiểu tên giống nhau trên mọi hệ SQL** — kiểm tra tài liệu hệ đang dùng; BigQuery dùng INT64 và chấp nhận INT như tên khác.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích CAST bằng một ví dụ về cột bạn từng gặp.
2. Vì sao chuyển chuỗi thành số có thể giúp phân tích?
3. SAFE_CAST xử lý giá trị không hợp lệ như thế nào?
4. Sau khi SAFE_CAST trả về NULL, bạn sẽ kiểm tra và xử lý các dòng đó ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong cú pháp `CAST(expression AS typename)`, expression là gì?

A. Kiểu dữ liệu muốn nhận về  
B. Giá trị hoặc biểu thức cần chuyển đổi  
C. Tên bảng nguồn  
D. Điều kiện lọc dữ liệu  

**Đáp án:** B. **Giải thích:** expression là đầu vào cần đổi kiểu; typename là kiểu đích, còn tên bảng và điều kiện lọc không thuộc thành phần bắt buộc của cú pháp CAST.

### Câu 2

Muốn đổi cột `MyDate` thành giá trị ngày giờ trong ví dụ BigQuery, nên dùng biểu thức nào?

A. `CAST(MyDate AS STRING)`  
B. `SAFE_CAST(MyDate AS INT)`  
C. `CAST(MyDate AS DATETIME)`  
D. `CAST(DATETIME AS MyDate)`  

**Đáp án:** C. **Giải thích:** DATETIME là kiểu đích trong ví dụ. STRING tạo văn bản, INT là số nguyên, còn phương án D đảo vị trí giá trị và kiểu.

### Câu 3

Điều gì thường xảy ra khi CAST một chuỗi không phải số sang kiểu số nguyên?

A. Truy vấn báo lỗi chuyển đổi  
B. Chuỗi tự đổi thành 0  
C. SQL xóa dòng dữ liệu gốc  
D. Kết quả luôn trở thành chuỗi rỗng  

**Đáp án:** A. **Giải thích:** CAST có thể làm truy vấn thất bại nếu giá trị không chuyển đổi được. Nó không tự thay giá trị bằng 0, xóa dòng hay tạo chuỗi rỗng.

### Câu 4

Trong BigQuery, những phát biểu nào đúng về tên kiểu số nguyên? (chọn nhiều)

A. INT64 là kiểu số nguyên chuẩn.  
B. INT là tên khác của INT64.  
C. STRING là kiểu số nguyên chuẩn.  
D. Tên kiểu luôn giống nhau trên mọi hệ cơ sở dữ liệu.  

**Đáp án:** A, B. **Giải thích:** BigQuery dùng INT64 làm kiểu số nguyên chuẩn và chấp nhận INT như bí danh. STRING là chuỗi, còn tên kiểu có thể khác giữa các nền tảng.

### Câu 5

SAFE_CAST trả về NULL khi một giá trị không thể đổi sang kiểu đích.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** SAFE_CAST cho kết quả NULL tại giá trị thất bại, giúp truy vấn tiếp tục; CAST có thể báo lỗi.

### Câu 6

Một truy vấn có cột số lượng dạng chuỗi gồm “18” và “chưa cân”. Nêu cách đổi các giá trị số thành số nguyên mà vẫn để truy vấn hoàn tất, và giải thích cách nhận diện dòng lỗi.

**Đáp án:** Dùng SAFE_CAST trên cột chuỗi với kiểu số nguyên. Dòng “18” thành số, còn “chưa cân” thành NULL; giữ cột gốc để xác định dòng cần kiểm tra.

## 12. Tóm tắt kiến thức

- CAST chuyển một giá trị sang kiểu đích theo cú pháp `CAST(expression AS typename)`.
- Có thể chuyển số sang STRING, chuỗi số sang số nguyên, ngày sang STRING hoặc ngày sang DATETIME.
- Tên kiểu dữ liệu có thể khác giữa các hệ; BigQuery dùng INT64 và chấp nhận INT như bí danh.
- CAST có thể báo lỗi khi chuyển đổi thất bại; SAFE_CAST trả NULL cho giá trị thất bại.
- Hãy giữ dữ liệu gốc và rà soát NULL trước khi quyết định bước làm sạch tiếp theo.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Nhập dữ liệu từ nơi khác: IMPORTRANGE và INSERT INTO với SELECT](./05-nhap-du-lieu-importrange-va-insert-into.md) để học cách đưa dữ liệu từ nguồn khác vào bảng tính hoặc bảng SQL.
