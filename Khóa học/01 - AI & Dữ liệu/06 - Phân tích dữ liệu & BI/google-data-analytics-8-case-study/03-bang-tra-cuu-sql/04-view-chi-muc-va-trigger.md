---
id: "gda-case--12"
title: "View, chỉ mục và trigger"
description: "Phân biệt view, chỉ mục và trigger, chọn cách dùng phù hợp và đọc các mẫu SQL cơ bản."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "co-so-du-lieu"]
objectives:
  - "Giải thích vai trò và giới hạn của view, chỉ mục và trigger."
  - "So sánh view với bảng và đánh giá cột phù hợp để tạo chỉ mục."
  - "Nhận diện các thành phần của trigger và lựa chọn thời điểm kích hoạt."
  - "Vận dụng mẫu SQL để tạo, dùng và xóa các đối tượng này."
prerequisites:
  - "Quản lý bảng, ràng buộc và sửa dữ liệu"
assessment: true
---

# View, chỉ mục và trigger
> [!SUMMARY] Tóm tắt nhanh
> View đặt tên cho truy vấn, chỉ mục hỗ trợ tìm kiếm và trigger tự chạy khi dữ liệu phát sinh sự kiện. Dùng đúng từng công cụ giúp truy vấn dễ quản lý mà vẫn kiểm soát được chi phí và tác động phụ.

## 1. Tổng quan
Trong Module 3, bạn đã truy vấn một hoặc nhiều bảng, rồi quản lý cấu trúc và sửa dữ liệu. Bài này bổ sung ba đối tượng thường gặp khi làm việc với cơ sở dữ liệu: view, chỉ mục và trigger. Chúng giải quyết những vấn đề khác nhau: tái sử dụng truy vấn, tìm dữ liệu hiệu quả và tự động phản ứng với thay đổi. Mỗi công cụ đều có giới hạn, nên cần chọn theo mục tiêu thay vì tạo theo thói quen.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò và giới hạn của view, chỉ mục và trigger.
- [ ] So sánh view với bảng và đánh giá cột phù hợp để tạo chỉ mục.
- [ ] Nhận diện các thành phần của trigger và lựa chọn thời điểm kích hoạt.
- [ ] Vận dụng mẫu SQL để tạo, dùng và xóa các đối tượng này.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ lại [Quản lý bảng, ràng buộc và sửa dữ liệu](./03-quan-ly-bang-rang-buoc-va-sua-du-lieu.md). Bảng lưu các dòng dữ liệu; `SELECT` đọc dữ liệu; `INSERT`, `UPDATE` và `DELETE` làm thay đổi dữ liệu. Với `UPDATE` hoặc `DELETE`, hãy chạy `SELECT` cùng điều kiện trước để xem chính xác dòng nào bị tác động. Nếu thiếu `WHERE`, thao tác có thể áp dụng lên mọi dòng.

## 4. Thử đoán trước
1. Khi nhiều người cần cùng một phép lọc, có thể dùng đối tượng nào để đặt tên cho truy vấn?
2. Tạo chỉ mục trên mọi cột có luôn làm cơ sở dữ liệu tốt hơn không?
3. Trigger chạy trước hay sau sự kiện, và có thể chạy một lần cho nhiều dòng không?

## 5. Kiến thức cốt lõi

### 5.1. View: truy vấn được đặt tên
**View** (khung nhìn) là truy vấn được lưu dưới một tên để có thể tham chiếu như một bảng trong truy vấn khác. Thông thường view không giữ một bản dữ liệu riêng; khi đọc view, hệ quản trị thực hiện truy vấn định nghĩa view trên các bảng gốc. View giúp che bớt chi tiết, chuẩn hóa phép lọc và giới hạn cột hiển thị. Nó không thay thế bảng nguồn.

Ví dụ minh họa: một danh sách “đơn hàng đang mở” có thể là view dựa trên bảng đơn hàng, thay vì mỗi người viết lại điều kiện trạng thái.

### 5.2. Chỉ mục: hỗ trợ tìm kiếm
**Index** (chỉ mục) là cấu trúc phụ trợ giúp hệ quản trị tìm dòng phù hợp nhanh hơn trong một số truy vấn. Có thể tạo chỉ mục trên một hoặc nhiều cột; chỉ mục duy nhất còn ngăn các giá trị khóa bị trùng theo quy tắc của hệ quản trị. Đổi lại, chỉ mục dùng thêm dung lượng và khiến thao tác ghi phải cập nhật cấu trúc chỉ mục, nên có thể chậm hơn.

### 5.3. Trigger: phản ứng tự động
**Trigger** (bộ kích hoạt) là đoạn xử lý tự chạy khi một sự kiện dữ liệu xảy ra trên bảng. Có thể kích hoạt trước (**BEFORE**) hoặc sau (**AFTER**) sự kiện `INSERT`, `UPDATE`, `DELETE`. Trigger có thể chạy cho từng dòng (**FOR EACH ROW**) hoặc cho cả câu lệnh (**FOR EACH STATEMENT**). Cú pháp bên trong và khả năng của trigger phụ thuộc hệ quản trị.

| Công cụ | Vai trò | Chi phí hoặc giới hạn cần nhớ |
|---|---|---|
| View | Đặt tên và tái sử dụng truy vấn | Thông thường không lưu dữ liệu riêng; đọc vẫn cần xử lý truy vấn |
| Chỉ mục | Hỗ trợ tìm dòng theo cột | Tốn chỗ và làm ghi dữ liệu nặng hơn |
| Trigger | Tự chạy khi có sự kiện | Tác dụng phụ có thể khó thấy khi chỉ đọc câu lệnh gọi |

### 5.4. Mối liên hệ
```mermaid
flowchart TD
A["Bảng dữ liệu"] --> B["View trình bày kết quả truy vấn"]
A --> C["Chỉ mục hỗ trợ tìm kiếm"]
A --> D["Sự kiện INSERT UPDATE DELETE"]
D --> E["Trigger chạy theo cấu hình"]
```

## 6. Giải thích chi tiết

### 6.1. Tạo và quản lý view
Mẫu tạo view có thể chỉ rõ tên cột đầu ra. Mệnh đề `CHECK OPTION` dùng để kiểm soát việc ghi qua view: dòng được thêm hoặc cập nhật qua view phải tiếp tục thỏa điều kiện của view. Tùy hệ quản trị, `LOCAL` và `CASCADED` quy định phạm vi kiểm tra khi view dựa trên view khác; không nên giả định cú pháp hay cách hỗ trợ giống nhau ở mọi nơi.

```sql
CREATE VIEW open_orders (order_id, customer_id, status) AS
SELECT order_id, customer_id, status
FROM orders
WHERE status = 'open';
```

Dữ liệu mẫu của `orders`:

| order_id | customer_id | status |
|---:|---:|---|
| 101 | 7 | open |
| 102 | 8 | closed |
| 103 | 7 | open |

Truy vấn định nghĩa lọc `status = 'open'`, nên view trả lại đúng dòng 101 và 103, với ba cột đã liệt kê. Không có dòng 102 trong kết quả. Dùng view như sau:

```sql
SELECT order_id, customer_id
FROM open_orders;
```

Kết quả có hai dòng: `(101, 7)` rồi `(103, 7)`; thứ tự này do ví dụ dữ liệu, SQL chỉ đảm bảo thứ tự khi có `ORDER BY`.

Có thể tạo view đệ quy khi truy vấn cần mở rộng quan hệ lặp, chẳng hạn cây phân cấp. Mẫu khái niệm gồm phần neo (**anchor part**) tạo tập ban đầu, rồi phần đệ quy (**recursive part**) nối kết quả đã có để tìm thêm cấp; hai phần kết hợp bằng `UNION` hoặc `UNION ALL`. `UNION` loại bản sao, còn `UNION ALL` giữ chúng. Dạng viết `CREATE RECURSIVE VIEW` trong bảng tra chỉ là mẫu khái quát, không phải cú pháp chung.

View tạm thường chỉ tồn tại trong phạm vi phiên làm việc theo quy tắc hệ quản trị. `CREATE TEMPORARY VIEW` là cách viết khái quát, không dùng được đồng nhất ở mọi hệ. `DROP VIEW view_name;` xóa định nghĩa view; việc xóa view không đồng nghĩa xóa dữ liệu bảng gốc.

> [!NOTE] Khác biệt giữa các hệ quản trị
> Cú pháp tạo view tạm, view đệ quy và trigger khác nhau theo hệ. Mẫu trong bảng tra là khái quát; mỗi hệ có cách viết hàm hoặc thủ tục và cú pháp riêng. Hãy tra tài liệu của hệ đang dùng trước khi chạy.

### 6.2. Tạo và xóa chỉ mục
Chọn cột dựa trên truy vấn thực tế, nhất là cột thường dùng để lọc hoặc nối bảng. Chỉ mục ghép có thứ tự cột; lựa chọn thứ tự ảnh hưởng loại truy vấn được hỗ trợ. Đừng tạo chỉ mục chỉ vì cột tồn tại.

```sql
CREATE INDEX idx_orders_status ON orders (status, customer_id);
```

Đây là chỉ mục thường trên hai cột. Chỉ mục duy nhất:

```sql
CREATE UNIQUE INDEX idx_customer_email ON customers (email);
```

Mẫu thứ hai đòi hỏi giá trị `email` tuân theo tính duy nhất theo quy tắc của hệ quản trị. Cần kiểm tra dữ liệu trùng trước khi tạo. Xóa chỉ mục dùng `DROP INDEX idx_name;` ở một số hệ; MySQL và SQL Server cần thêm `ON` cùng tên bảng. Cú pháp thực tế phụ thuộc hệ.

### 6.3. Chọn thời điểm trigger
`WHEN` trong mẫu trigger chỉ thời điểm `BEFORE` hoặc `AFTER`; `EVENT` là `INSERT`, `UPDATE` hay `DELETE`; `TRIGGER_TYPE` là `FOR EACH ROW` hoặc `FOR EACH STATEMENT`. Trigger trước mỗi dòng có thể dùng để kiểm tra hoặc chuẩn hóa một dòng; trigger sau một câu lệnh phù hợp cho phản ứng sau khi thao tác hoàn tất. Tình huống cụ thể còn tùy hệ quản trị.

Ví dụ tổng quát trong bảng tra:

```sql
CREATE TRIGGER before_insert_person
BEFORE INSERT ON person
FOR EACH ROW
EXECUTE stored_procedure;
```

Tên `before_insert_person` gợi ý trigger chạy trước khi chèn dòng vào `person`; phần `EXECUTE stored_procedure` chỉ biểu diễn khái quát thủ tục cần gọi, không phải cú pháp chạy được ở mọi hệ. Xóa một trigger cụ thể theo mẫu `DROP TRIGGER trigger_name;`, với khác biệt cú pháp tùy hệ.

> [!WARNING] Cảnh báo
> Trigger có thể sửa thêm bảng hoặc từ chối thao tác mà người chạy câu lệnh không nhìn thấy trực tiếp. Ghi lại mục đích, kiểm tra luồng dữ liệu liên quan và tránh để nhiều trigger tạo ra chuỗi tác động khó theo dõi.

> [!TIP] Mẹo
> Trước khi thêm chỉ mục, viết ra truy vấn cần hỗ trợ. Trước khi thêm trigger, diễn đạt bằng lời sự kiện, thời điểm và tác động dự kiến; nếu chưa giải thích được ba điều đó, chưa nên tự động hóa.

## 7. Ví dụ minh họa
Giả sử một cửa hàng có bảng đơn hàng nhỏ sau và nhóm phân tích thường xem đơn mở theo khách hàng:

| order_id | customer_id | status | amount |
|---:|---:|---|---:|
| 201 | 4 | open | 30 |
| 202 | 5 | closed | 50 |
| 203 | 4 | open | 20 |

Bước 1: tạo view chỉ đưa ra mã đơn, khách hàng và trạng thái mở.

```sql
CREATE VIEW open_orders (order_id, customer_id, status) AS
SELECT order_id, customer_id, status
FROM orders
WHERE status = 'open';
```

Điều kiện giữ dòng 201 và 203; dòng 202 bị loại vì trạng thái là `closed`. View gom định nghĩa truy vấn vào một tên có thể tái sử dụng.

Bước 2: nếu các truy vấn thường lọc theo `status`, cân nhắc chỉ mục trên cột đó sau khi xem kiểu truy vấn và khối lượng ghi. Chỉ mục không làm thay đổi các dòng mẫu hay kết quả logic; nó hỗ trợ cách tìm dòng. Không tạo chỉ mục trên mọi cột vì mỗi chỉ mục có chi phí lưu trữ và cập nhật.

Bước 3: nếu nghiệp vụ cần ghi nhận một sự kiện sau khi thêm đơn, xác định trigger `AFTER INSERT`; nếu cần kiểm tra từng đơn trước khi chèn, xem xét `BEFORE INSERT` cho từng dòng. Chưa viết mã thủ tục cụ thể vì cách cài đặt tùy hệ. Cần xác định chính xác dữ liệu nào sẽ đổi và cách kiểm tra, để tác động tự động không gây bất ngờ.

## 8. Thực hành
Giả sử bảng `orders` có `order_id`, `customer_id`, `status`, `amount`; bảng `customers` có `customer_id`, `email`. Nhóm thường đọc danh sách đơn mở, lọc theo trạng thái, và muốn ngăn hai khách hàng dùng cùng email.

- [ ] Chọn dùng view hay tạo bảng riêng để tái sử dụng danh sách đơn mở.
- [ ] Chọn cột nên cân nhắc đánh chỉ mục dựa trên nhu cầu lọc đã nêu.
- [ ] Chọn loại chỉ mục phù hợp để email không trùng.
- [ ] Nếu cần kiểm tra mỗi đơn trước khi thêm, chọn thời điểm và phạm vi trigger.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Dùng view nếu mục tiêu là tái sử dụng truy vấn danh sách đơn mở; view thông thường không giữ bản dữ liệu riêng. Tạo bảng riêng chỉ khi có yêu cầu lưu và quản lý dữ liệu như dữ liệu độc lập.
2. Cân nhắc chỉ mục trên `status` vì truy vấn lọc theo cột này. Cần xem thêm mẫu truy vấn thực tế trước khi quyết định triển khai.
3. Cân nhắc chỉ mục duy nhất trên `customers.email`, sau khi kiểm tra giá trị hiện có và lưu ý khác biệt về xử lý `NULL` giữa hệ quản trị.
4. Chọn `BEFORE INSERT` và `FOR EACH ROW` nếu quy tắc cần kiểm tra từng dòng trước khi thêm; logic thủ tục cụ thể phải viết theo hệ đang sử dụng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm view với bảng** — view thông thường lưu định nghĩa truy vấn, không tự có bản dữ liệu riêng như bảng.
- **Nhầm chỉ mục với dữ liệu** — chỉ mục hỗ trợ tìm kiếm; nó không thay đổi giá trị hay tự đảm bảo truy vấn có thứ tự.
- **Nhầm `UNIQUE` với chỉ mục thường** — chỉ mục duy nhất còn áp đặt tính duy nhất theo quy tắc của hệ.
- **Nhầm trigger với lời gọi tường minh** — trigger tự chạy khi sự kiện xảy ra, nên có thể tạo tác động phụ khó nhận ra.

## 10. Giải thích bằng lời của bạn
1. View giải quyết vấn đề nào khi nhiều người cần cùng một phép lọc?
2. Vì sao tạo chỉ mục có thể giúp đọc nhưng làm ghi tốn công hơn?
3. Trigger `BEFORE INSERT` khác `AFTER INSERT` ở thời điểm nào?
4. Bạn sẽ kiểm tra điều gì trước khi triển khai trigger hoặc chỉ mục?

## 11. Câu hỏi ôn tập

### Câu 1
View thông thường có vai trò nào?

A. Lưu một bản dữ liệu độc lập cho mọi lần đọc  
B. Đặt tên cho truy vấn để có thể tái sử dụng  
C. Tự động tạo chỉ mục trên tất cả cột  
D. Chạy thủ tục sau mỗi lần đọc bảng  

**Đáp án:** B. **Giải thích:** View là truy vấn được đặt tên; nó thường không lưu bản dữ liệu riêng. Chỉ mục và trigger có vai trò khác, còn việc lưu dữ liệu độc lập thuộc về bảng hoặc cơ chế riêng.

### Câu 2
Điều gì thường là đánh đổi khi tạo thêm chỉ mục?

A. Truy vấn mất khả năng lọc dữ liệu  
B. Bảng gốc bị chuyển thành view  
C. Dữ liệu không thể cập nhật nữa  
D. Tốn thêm dung lượng và thao tác ghi phải cập nhật chỉ mục  

**Đáp án:** D. **Giải thích:** Chỉ mục có thể hỗ trợ tìm kiếm nhưng tốn chỗ và tăng công việc khi ghi. Nó không biến bảng thành view hay cấm cập nhật.

### Câu 3
Muốn đảm bảo email khách hàng không trùng bằng chỉ mục, lựa chọn nào phù hợp?

A. `CREATE UNIQUE INDEX` trên `email`  
B. `CREATE INDEX` thường trên `email`  
C. `DROP INDEX` trên `email`  
D. Tạo view chứa riêng cột `email`  

**Đáp án:** A. **Giải thích:** Chỉ mục duy nhất áp đặt tính duy nhất theo quy tắc hệ quản trị. Chỉ mục thường chỉ hỗ trợ tìm kiếm, còn view không tự ràng buộc trùng lặp.

### Câu 4
Trigger nào phù hợp nếu cần kiểm tra từng dòng trước khi thêm vào `person`?

A. `AFTER DELETE` cho cả câu lệnh  
B. `AFTER INSERT` cho cả câu lệnh  
C. `BEFORE INSERT` cho từng dòng  
D. `BEFORE UPDATE` cho từng câu lệnh  

**Đáp án:** C. **Giải thích:** Yêu cầu nói kiểm tra trước khi thêm từng dòng, nên thời điểm là `BEFORE INSERT` và phạm vi là `FOR EACH ROW`.

### Câu 5
Chọn các nhận định đúng về trigger (chọn nhiều).

A. `DELETE` có thể là sự kiện kích hoạt  
B. Mọi hệ quản trị dùng cú pháp trigger giống nhau  
C. Trigger có thể chạy cho từng dòng  
D. Trigger chỉ có thể chạy sau sự kiện  

**Đáp án:** A, C. **Giải thích:** `DELETE` là một loại sự kiện, và có thể chọn phạm vi từng dòng. Cú pháp không đồng nhất; trigger có thể được định nghĩa `BEFORE` hoặc `AFTER` tùy hệ.

### Câu 6
Đúng hay sai: `DROP VIEW` xóa định nghĩa view, đồng nghĩa xóa mọi dòng trong bảng nguồn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Xóa view không đồng nghĩa xóa dữ liệu bảng nguồn; đó là hai đối tượng khác nhau.

### Câu 7
Vì sao trigger có thể gây tác dụng phụ khó thấy, và cần làm gì để giảm rủi ro?

**Đáp án:** Trigger tự chạy khi sự kiện dữ liệu xảy ra nên có thể làm thêm thay đổi ngoài câu lệnh người dùng nhìn thấy. Cần xác định rõ sự kiện, thời điểm, phạm vi, ghi lại mục đích và kiểm tra các tác động liên quan.

## 12. Tóm tắt kiến thức
- View là truy vấn được đặt tên; thông thường nó không lưu bản dữ liệu riêng.
- `CHECK OPTION`, view tạm và view đệ quy cần được hiểu theo cú pháp của hệ quản trị.
- Chỉ mục hỗ trợ tìm kiếm; chỉ mục duy nhất còn kiểm soát trùng lặp theo quy tắc hệ.
- Chỉ mục dùng thêm chỗ và làm thao tác ghi phải cập nhật cấu trúc phụ trợ.
- Trigger phản ứng với `INSERT`, `UPDATE` hoặc `DELETE`, chạy trước/sau và theo dòng/câu lệnh.
- Cú pháp trigger khác nhau; tác động tự động cần được ghi lại và kiểm tra.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 8: Complete a Case Study.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Học tiếp [Ôn tập Module 3 và tổng kết khóa](./05-on-tap-module-3-va-tong-ket-khoa.md) để củng cố các thao tác SQL trong module và tổng kết nội dung khóa.
