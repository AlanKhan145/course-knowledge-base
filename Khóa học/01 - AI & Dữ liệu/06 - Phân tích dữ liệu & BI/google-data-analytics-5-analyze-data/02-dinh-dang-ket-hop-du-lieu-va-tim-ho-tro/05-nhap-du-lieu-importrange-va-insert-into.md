---
id: "gda-analyze--12"
title: "Nhập dữ liệu từ nơi khác: IMPORTRANGE và INSERT INTO với SELECT"
description: "Giải thích cách đưa phạm vi từ bảng tính khác bằng IMPORTRANGE và chèn các hàng được chọn vào bảng SQL có sẵn."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "importrange", "sql"]
objectives:
  - "Giải thích khi nào cần nhập dữ liệu giữa các tệp hoặc vị trí lưu trữ."
  - "Vận dụng IMPORTRANGE để lấy một phạm vi từ bảng tính khác, kể cả khi phạm vi nằm ở tab khác."
  - "Mô tả và đọc câu lệnh INSERT INTO kết hợp SELECT và WHERE."
  - "So sánh cách nhập dữ liệu trong bảng tính với cách chèn hàng trong SQL."
prerequisites:
  - "Chuyển đổi dữ liệu bằng SQL: CAST và SAFE_CAST"
assessment: true
---

# Nhập dữ liệu từ nơi khác: IMPORTRANGE và INSERT INTO với SELECT
> [!SUMMARY] Tóm tắt nhanh
> Bài học giới thiệu hai cách đưa dữ liệu vào nơi làm việc hiện tại: IMPORTRANGE trong bảng tính và INSERT INTO với SELECT trong SQL. Chọn đúng cách giúp tập hợp dữ liệu cần thiết mà vẫn kiểm soát được phạm vi và các hàng được thêm.

## 1. Tổng quan

Nhà phân tích thường phải lấy dữ liệu từ tệp hoặc vị trí lưu trữ khác để chuẩn bị cho một câu hỏi kinh doanh. Trong Google Sheets, IMPORTRANGE tham chiếu một phạm vi của bảng tính khác. Trong SQL, INSERT INTO kết hợp SELECT có thể chèn các hàng được truy vấn từ một bảng nguồn vào một bảng đích đã tồn tại. Bài này tiếp nối phần chuyển đổi kiểu dữ liệu bằng SQL và chuẩn bị nền tảng cho bài kết hợp, tách văn bản sau đó.

## 2. Mục tiêu học tập

- [ ] Giải thích khi nào cần nhập dữ liệu giữa các tệp hoặc vị trí lưu trữ.
- [ ] Vận dụng IMPORTRANGE để lấy một phạm vi từ bảng tính khác, kể cả khi phạm vi nằm ở tab khác.
- [ ] Mô tả và đọc câu lệnh INSERT INTO kết hợp SELECT và WHERE.
- [ ] So sánh cách nhập dữ liệu trong bảng tính với cách chèn hàng trong SQL.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm các thao tác chuyển đổi dữ liệu đã học trong [Chuyển đổi dữ liệu bằng SQL: CAST và SAFE_CAST](./04-chuyen-doi-du-lieu-bang-sql-cast-va-safe-cast.md). Hãy nhớ rằng bảng tính chứa dữ liệu theo ô và tab, còn bảng SQL có tên bảng và cột. Khi đưa dữ liệu sang nơi khác, cần biết rõ bảng tính hoặc bảng nào là nguồn, nơi nào là đích, và dữ liệu nào cần chuyển.

## 4. Thử đoán trước

1. Nếu chỉ cần lấy vài cột từ một tab khác, bạn cần cung cấp những thông tin nào cho IMPORTRANGE?
2. Vì sao câu lệnh chèn dữ liệu vào bảng SQL cần có bảng đích trước?
3. Nếu bỏ điều kiện WHERE khỏi truy vấn nguồn, kết quả có thể thay đổi ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Nhu cầu nhập dữ liệu

**Data import** (nhập dữ liệu) là đưa dữ liệu từ nguồn này sang vị trí làm việc khác. Nguồn có thể là một tệp bảng tính khác hoặc một bảng trong cơ sở dữ liệu; đích là nơi bạn cần dùng dữ liệu cho việc tổng hợp hay phân tích. Cả bảng tính lẫn SQL đều hỗ trợ quy trình này, nhưng cách thao tác khác nhau.

Giả sử nhóm nhân sự quản lý thông tin đóng góp hưu trí trong một bảng tính, còn dữ liệu lương và thưởng cuối năm nằm ở bảng tính khác. Nhà phân tích cần đưa thông tin đóng góp vào đúng nơi để kiểm tra nhân viên có đủ điều kiện nhận khoản đóng góp đối ứng hay không.

### 5.2. Lấy phạm vi bằng IMPORTRANGE

**IMPORTRANGE** (hàm nhập phạm vi từ bảng tính khác) lấy các ô được chỉ định từ một bảng tính nguồn và hiển thị chúng trong bảng tính hiện tại. Cú pháp tổng quát:

`=IMPORTRANGE(spreadsheet_url, range_string)`

- `spreadsheet_url`: URL của bảng tính nguồn.
- `range_string`: phạm vi cần lấy, chẳng hạn `A2:B6`. Nếu phạm vi nằm trong một tab cụ thể, chuỗi phạm vi phải kèm tên tab, ví dụ `TenTab!A2:B6`.

Hai đối số này trả lời hai câu hỏi: lấy từ bảng tính nào và lấy ô nào. Hàm có thể dùng để lấy một dải ô thay vì sao chép từng ô thủ công. Lần đầu kết nối hai bảng tính, Google Sheets có thể yêu cầu cấp quyền truy cập; người dùng cần cho phép để dữ liệu nguồn được hiển thị.

### 5.3. Chèn hàng bằng INSERT INTO với SELECT

Trong SQL, **INSERT INTO** (chèn vào bảng) kết hợp với **SELECT** (truy vấn lấy dữ liệu) để thêm các hàng lấy từ bảng nguồn vào bảng đích. Cấu trúc tổng quát:

```sql
INSERT INTO destination_table_name
SELECT column_name_1, column_name_2
FROM source_table_name
WHERE condition;
```

`FROM` chỉ ra bảng nguồn; `WHERE` giới hạn hàng được chọn; `SELECT` xác định cột cần lấy; `INSERT INTO` chỉ ra bảng nhận các hàng. Thứ tự và số cột được chọn phải tương thích với các cột đích mà câu lệnh đang ghi. Bảng đích phải có sẵn.

### 5.4. So sánh hai cách

| Khía cạnh | IMPORTRANGE | INSERT INTO với SELECT |
|---|---|---|
| Môi trường | Bảng tính | Cơ sở dữ liệu SQL |
| Nguồn | Bảng tính khác và phạm vi ô | Bảng nguồn và các cột được truy vấn |
| Đích | Ô tại bảng tính hiện tại | Bảng đích đã tồn tại |
| Chọn dữ liệu | Chuỗi phạm vi, thường gồm tên tab và ô | SELECT chọn cột, WHERE lọc hàng |
| Kết quả | Hiển thị phạm vi được tham chiếu | Chèn các hàng được truy vấn vào bảng đích |

```mermaid
flowchart LR
    A["Xác định nguồn"] --> B["Chọn dữ liệu cần lấy"]
    B --> C["Chọn nơi nhận"]
    C --> D["Kiểm tra quyền và cấu trúc"]
```

## 6. Giải thích chi tiết

### Từ nguồn đến đích

Trước khi nhập dữ liệu, xác định câu hỏi cần trả lời. Nếu cần đối chiếu đóng góp hưu trí với lương và thưởng, dữ liệu đóng góp là một nguồn, còn bảng tổng hợp lương và thưởng là nơi sử dụng. Việc này giúp tránh nhập cả tệp lớn trong khi chỉ cần một phần dữ liệu.

Trong bảng tính, IMPORTRANGE tham chiếu một dải ô. Nếu bảng tính nguồn có nhiều tab, chỉ ghi `A2:B6` sẽ không chỉ rõ tab cần lấy. Hãy gắn tên tab với phạm vi, chẳng hạn `Contributions!A2:B6`. Công thức minh họa (URL được mô tả bằng tên đối số, không phải địa chỉ thật): `=IMPORTRANGE(spreadsheet_url, "Contributions!A2:B6")`. Tên tab và phạm vi phải khớp với bảng tính nguồn.

Trong SQL, INSERT INTO với SELECT tạo thao tác ghi dữ liệu: truy vấn bên trong xác định hàng phù hợp, rồi hệ quản trị thêm các hàng đó vào bảng đích. Đây không chỉ là cách xem kết quả của SELECT. Vì bảng đích thay đổi, cần kiểm tra điều kiện, kiểu dữ liệu và vị trí cột trước khi thực hiện. Cú pháp chi tiết có khác biệt nhỏ giữa các hệ quản trị cơ sở dữ liệu; cấu trúc tổng quát trong bài nhấn mạnh quan hệ giữa nguồn, điều kiện và đích.

> [!TIP] Kiểm tra phạm vi
> Trước khi dùng IMPORTRANGE, xác nhận đúng tên tab, cột đầu và cột cuối, hàng bắt đầu và hàng kết thúc. Một phạm vi sai có thể vẫn hợp lệ nhưng đưa nhầm dữ liệu vào phân tích.

> [!WARNING] Kiểm tra bảng đích
> INSERT INTO làm thay đổi bảng đích. Hãy bảo đảm bảng đích đã tồn tại và số lượng, thứ tự, kiểu dữ liệu của cột được chọn phù hợp với nơi nhận. Đừng bỏ WHERE nếu yêu cầu chỉ chèn một nhóm hàng cụ thể.

> [!NOTE] Dữ liệu mở
> Dữ liệu mở là dữ liệu được miễn phí truy cập, sử dụng và chia sẻ. Đây là nguồn thực hành miễn phí hữu ích để luyện kỹ năng phân tích.

### Chọn cột tường minh hay dùng dấu sao

Trong mẫu tổng quát, `SELECT *` có nghĩa là lấy tất cả cột của bảng nguồn. Cách này ngắn, nhưng chỉ an toàn khi thứ tự và cấu trúc cột nguồn tương thích với bảng đích. Khi cấu trúc có thể khác nhau, liệt kê tên cột cần chèn giúp câu lệnh dễ đọc và giảm nguy cơ gán dữ liệu vào sai cột. Dù dùng cách nào, vẫn cần kiểm tra schema (cấu trúc cột) và điều kiện lọc.

### Phân biệt tham chiếu và chèn

IMPORTRANGE đưa phạm vi được tham chiếu vào bảng tính đang làm việc. INSERT INTO với SELECT thêm các hàng vào một bảng SQL. Cả hai đều chuyển dữ liệu đến nơi cần dùng, nhưng hậu quả và cách kiểm soát khác nhau: công thức bảng tính tham chiếu dữ liệu, còn lệnh SQL là thao tác ghi vào bảng đích. Nhà phân tích cần hiểu đích trước khi chạy.

## 7. Ví dụ minh họa

Một công ty bán lẻ muốn lập danh sách khách hàng chưa mua hàng trong năm nay và đang sống tại mã bưu điện `12345`, rồi đưa danh sách vào bảng `customer_promotion` để chuẩn bị chương trình khuyến mãi.

1. Xác định nguồn là bảng `customers` và đích là bảng `customer_promotion`.
2. Xác định điều kiện: tổng doanh số năm nay bằng 0 và mã bưu điện bằng `12345`.
3. Chọn các hàng thỏa điều kiện bằng SELECT và WHERE.
4. Chèn kết quả truy vấn vào bảng đích:

```sql
INSERT INTO customer_promotion
SELECT *
FROM customers
WHERE total_sales = 0 AND postal_code = '12345';
```

`AND` yêu cầu hai điều kiện cùng đúng. Do đó, khách hàng có doanh số bằng 0 nhưng ở mã bưu điện khác sẽ không được chọn; khách ở mã `12345` nhưng có doanh số lớn hơn 0 cũng không được chọn. Ví dụ giả định `total_sales` phản ánh doanh số trong năm nay. Nếu cột này lưu doanh số toàn thời gian, điều kiện sẽ không trả lời chính xác yêu cầu; cần dùng cột phù hợp với khoảng thời gian.

Trước khi chạy, kiểm tra bảng đích đã tồn tại và cấu trúc của nó tương thích với tất cả cột được trả về bởi `SELECT *`. Có thể thay dấu sao bằng danh sách cột rõ ràng khi cần kiểm soát thứ tự. Đây là thao tác thêm hàng; chạy lặp lại có thể thêm lại các hàng nếu không có ràng buộc hoặc cách kiểm soát trùng lặp phù hợp.

## 8. Thực hành

Một bảng tính có tab `Retirement`, trong đó mã nhân viên nằm ở cột A và khoản đóng góp ở cột B. Hãy viết công thức để lấy dữ liệu từ hàng 2 đến hàng 20 của tab này từ URL của bảng tính nguồn, sau đó nêu ba điều cần xác nhận trước khi dùng dữ liệu cùng bảng lương và thưởng.

- [ ] Dùng đúng hàm IMPORTRANGE và đủ hai đối số.
- [ ] Ghi tên tab cùng phạm vi ô.
- [ ] Nêu việc xác nhận quyền truy cập, tab/phạm vi và sự tương ứng của mã nhân viên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Công thức có dạng `=IMPORTRANGE(spreadsheet_url, "Retirement!A2:B20")`. Thay `spreadsheet_url` bằng URL của bảng tính nguồn khi thao tác thật. Xác nhận tab và dải ô đúng; cấp quyền truy cập nếu được yêu cầu; kiểm tra mã nhân viên trong dữ liệu nhập khớp với mã trong bảng lương và thưởng để ghép đúng người.

</details>

## 9. Những lỗi thường gặp

- **Nhầm URL với phạm vi ô** — URL xác định bảng tính nguồn; chuỗi phạm vi xác định tab và các ô cần lấy.
- **Nhầm phạm vi không tab với phạm vi có tab** — nếu nguồn có nhiều tab, hãy chỉ rõ tên tab trước dải ô.
- **Nhầm SELECT với INSERT INTO** — SELECT xác định dữ liệu được đọc; INSERT INTO đưa kết quả vào bảng đích.
- **Nhầm `SELECT *` là luôn an toàn** — dấu sao lấy mọi cột; chỉ dùng khi cấu trúc và thứ tự cột tương thích với bảng đích.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích IMPORTRANGE làm gì và cần hai thông tin nào.
2. Hãy giải thích vì sao tên tab cần xuất hiện trong phạm vi khi bảng tính có nhiều tab.
3. Hãy mô tả vai trò của SELECT, FROM và WHERE trong thao tác chèn hàng.
4. Hãy nêu một điểm giống và một điểm khác giữa IMPORTRANGE và INSERT INTO với SELECT.

## 11. Câu hỏi ôn tập

### Câu 1

Hàm nào lấy một phạm vi ô từ bảng tính khác vào bảng tính hiện tại?

A. IMPORTRANGE  
B. INSERT INTO  
C. SAFE_CAST  
D. ORDER BY  

**Đáp án:** A. **Giải thích:** IMPORTRANGE tham chiếu phạm vi của bảng tính khác. INSERT INTO là lệnh SQL chèn hàng; SAFE_CAST chuyển kiểu dữ liệu; ORDER BY sắp xếp kết quả.

### Câu 2

Đối số `range_string` trong IMPORTRANGE dùng để làm gì?

A. Cấp quyền sở hữu bảng tính nguồn  
B. Chỉ định tab và phạm vi ô cần nhập  
C. Chọn bảng SQL đích  
D. Đặt tên cho trang tính hiện tại  

**Đáp án:** B. **Giải thích:** `range_string` xác định các ô cần lấy, và khi cần có thể kèm tên tab. Các lựa chọn còn lại không phải chức năng của đối số này.

### Câu 3

Một câu lệnh cần chèn hàng vào bảng SQL đích. Câu nào mô tả đúng vai trò của WHERE?

A. Tạo bảng đích nếu bảng chưa tồn tại  
B. Đổi tên cột được chèn  
C. Lọc các hàng nguồn theo điều kiện  
D. Cấp quyền truy cập bảng tính  

**Đáp án:** C. **Giải thích:** WHERE giới hạn hàng mà SELECT trả về để chèn. Nó không tạo bảng, đổi tên cột hay quản lý quyền bảng tính.

### Câu 4

Một bảng tính nguồn có nhiều tab. Chọn các phát biểu đúng về IMPORTRANGE (chọn nhiều).

A. Chuỗi phạm vi nên nêu tab cần lấy.  
B. Đối số đầu tiên là tên bảng SQL đích.  
C. Đối số phạm vi có thể chỉ rõ các ô như A2:B6.  
D. Hàm luôn tự chọn tab đang mở trong bảng tính đích.  

**Đáp án:** A, C. **Giải thích:** Nêu tab giúp xác định đúng vị trí nguồn, và phạm vi có thể là A2:B6. Đối số đầu là URL bảng tính nguồn; hàm không tự chọn tab đang mở ở đích.

### Câu 5

Đúng hay sai: `INSERT INTO customer_promotion SELECT * FROM customers ...` chỉ xem kết quả truy vấn mà không thay đổi bảng đích.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** INSERT INTO thêm các hàng được SELECT trả về vào bảng đích, nên đây là thao tác ghi dữ liệu.

### Câu 6

Đúng hay sai: Dữ liệu mở được mô tả là miễn phí truy cập, sử dụng và chia sẻ, nên có thể dùng làm nguồn thực hành phân tích.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dữ liệu mở có các đặc điểm nêu trong câu và có thể là nguồn tài nguyên thực hành miễn phí.

### Câu 7

Vì sao cần kiểm tra cấu trúc bảng đích trước khi chèn dữ liệu bằng `INSERT INTO ... SELECT *`?

**Đáp án:** `SELECT *` lấy toàn bộ cột nguồn, vì vậy số lượng và thứ tự cột phải tương thích với bảng đích. Kiểm tra trước giúp tránh chèn sai cột hoặc gặp lỗi cấu trúc.

## 12. Tóm tắt kiến thức

- Cả bảng tính và SQL đều có cách đưa dữ liệu từ nguồn vào vị trí làm việc.
- IMPORTRANGE dùng URL của bảng tính nguồn và chuỗi phạm vi; nếu có nhiều tab, chuỗi phạm vi cần nêu tên tab.
- INSERT INTO với SELECT chèn các hàng được truy vấn vào bảng đích đã tồn tại.
- WHERE lọc hàng; cột được chọn phải tương thích với cấu trúc bảng đích, đặc biệt khi dùng `SELECT *`.
- Dữ liệu mở miễn phí truy cập, sử dụng và chia sẻ, nên hữu ích để thực hành phân tích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Kết hợp và tách văn bản: CONCATENATE, CONCAT, CONCAT_WS, LEN, FIND, LEFT và RIGHT](./06-ket-hop-va-tach-van-ban-concat-len-find-left-right.md) để xử lý và trích xuất thông tin từ các chuỗi văn bản.
