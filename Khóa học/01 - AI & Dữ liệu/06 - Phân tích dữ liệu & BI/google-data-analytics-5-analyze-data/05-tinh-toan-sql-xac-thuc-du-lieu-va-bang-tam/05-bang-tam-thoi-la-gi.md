---
id: "gda-analyze--36"
title: "Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ"
description: "Giải thích bảng tạm trong SQL, xác định khi nào nên dùng và truy vấn một tập dữ liệu trung gian trong phiên làm việc."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "bang-tam"]
objectives:
  - "Giải thích bảng tạm thời và phạm vi tồn tại của nó trong phiên SQL."
  - "Liệt kê các tình huống phân tích phù hợp để dùng bảng tạm."
  - "Mô tả cách tạo bảng tạm từ kết quả truy vấn và truy vấn dữ liệu đó."
  - "Phân biệt lợi ích của bảng tạm với các giới hạn về phiên làm việc."
prerequisites:
  - "Sáu kiểm tra xác thực: kiểu dữ liệu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã"
assessment: true
---

# Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ

> [!SUMMARY] Tóm tắt nhanh
> Bảng tạm lưu kết quả trung gian để bạn tiếp tục phân tích trong một phiên SQL mà không phải lặp lại toàn bộ bước xử lý. Bảng này thường tự bị xóa khi phiên kết thúc, vì vậy cần hiểu rõ phạm vi tồn tại trước khi dùng.

## 1. Tổng quan

Trong phân tích dữ liệu, một câu truy vấn đôi khi gồm nhiều bước: lọc dữ liệu, kết hợp bảng, rồi mới tính chỉ số. Viết tất cả trong một truy vấn dài có thể khiến mã khó đọc và khó sửa. Bảng tạm thời cung cấp một nơi lưu kết quả trung gian trong thời gian ngắn để các bước tiếp theo có thể dùng lại. Bài này tiếp nối chủ đề xác thực dữ liệu bằng cách chuyển sang cách tổ chức quy trình truy vấn; bài tiếp theo sẽ đi sâu vào các phương pháp tạo bảng tạm.

## 2. Mục tiêu học tập

- [ ] Giải thích bảng tạm thời là gì và khi nào nó bị xóa.
- [ ] Liệt kê ba tình huống sử dụng: nối nhiều bảng, thu thập từ nhiều cơ sở dữ liệu và xử lý tập lớn.
- [ ] Mô tả cách tạo bảng tạm từ kết quả truy vấn và cách truy vấn bảng đó.
- [ ] Nêu lợi ích và giới hạn của bảng tạm trong công việc phân tích.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm bài [Sáu kiểm tra xác thực: kiểu dữ liệu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã](./04-sau-kieu-kiem-tra-xac-thuc-du-lieu.md). Hai ý cần nhớ: truy vấn SQL lấy dữ liệu từ bảng và có thể lọc bằng điều kiện; phép nối (**JOIN**, kết hợp các hàng liên quan từ nhiều bảng) thường là một bước trong phân tích. Bảng tạm không thay thế các bảng chuẩn chứa dữ liệu lâu dài.

## 4. Thử đoán trước

1. Nếu bạn lọc một tập dữ liệu lớn rồi chạy nhiều phép tính trên phần đã lọc, điều gì có thể giúp tránh viết lại bước lọc?
2. Một bảng tạm có còn dùng được sau khi đóng phiên SQL không?
3. Khi cần nối nhiều bảng, vì sao có thể chia quy trình thành các phần nhỏ?

## 5. Kiến thức cốt lõi

### 5.1. Bảng tạm lưu kết quả trung gian

**Temporary table** (bảng tạm thời) là bảng cơ sở dữ liệu được tạo ra và tồn tại tạm thời trên máy chủ cơ sở dữ liệu. Nó có thể lưu một tập con dữ liệu lấy từ bảng chuẩn trong một khoảng thời gian nhất định. Bạn có thể truy vấn tập dữ liệu đó như một bảng trong các bước phân tích tiếp theo.

Bảng tạm không phải nơi lưu trữ lâu dài. Theo cách hoạt động thường gặp được trình bày ở đây, nó tự bị xóa khi phiên làm việc SQL kết thúc. Phiên là khoảng thời gian kết nối và làm việc với cơ sở dữ liệu; nếu phiên kết thúc, truy vấn phụ thuộc vào bảng tạm sẽ không còn chạy được.

### 5.2. Ba tình huống sử dụng

- **Nối nhiều bảng:** Khi cần kết hợp nhiều bảng, chẳng hạn 7–8 bảng, có thể nối trước những bảng có ít hàng hơn rồi lưu kết quả vào bảng tạm. Sau đó dùng kết quả này để nối tiếp với các bảng lớn hơn.
- **Thu thập dữ liệu từ nhiều cơ sở dữ liệu:** Chạy truy vấn ban đầu riêng trên từng cơ sở dữ liệu, sau đó tổng hợp các kết quả vào một bảng tạm để xử lý tiếp.
- **Xử lý tập dữ liệu lớn:** Lọc ra tập con phù hợp, lưu tập con đó, rồi thực hiện nhiều truy vấn trên nó mà không cần lọc lại từ đầu mỗi lần.

### 5.3. Quy trình khái quát

```mermaid
flowchart LR
    A["Chọn dữ liệu nguồn"] --> B["Lọc hoặc kết hợp"]
    B --> C["Lưu kết quả tạm"]
    C --> D["Truy vấn các bước tiếp"]
    D --> E["Kết thúc phiên và xóa"]
```

Quy trình này giúp chia một bài toán lớn thành các bước có tên và có thể kiểm tra riêng. Bảng tạm thường được tạo từ kết quả của truy vấn, không nhất thiết phải sao chép toàn bộ bảng nguồn.

### 5.4. Cú pháp minh họa

Một dạng cú pháp tạo bảng tạm từ kết quả truy vấn là:

```sql
CREATE TEMPORARY TABLE table_name AS
SELECT *
FROM original_table
WHERE condition;
```

Sau khi tạo thành công, có thể truy vấn bảng tạm:

```sql
SELECT *
FROM table_name
WHERE column_name = value;
```

Tên bảng, bảng nguồn, cột và giá trị trong ví dụ là chỗ giữ vai trò minh họa; khi dùng thật, hãy thay bằng tên phù hợp với dữ liệu và hệ quản trị. Cú pháp cụ thể có thể khác giữa các hệ quản trị cơ sở dữ liệu.

### 5.5. Lợi ích và giới hạn

| Khía cạnh | Bảng tạm hỗ trợ | Điều cần nhớ |
|---|---|---|
| Tái sử dụng | Giảm việc lặp lại mã truy vấn giống nhau | Kết quả chỉ dùng được trong phạm vi phiên thích hợp |
| Tổ chức mã | Chia quy trình thành các bước ngắn, dễ hiểu | Cần đặt tên rõ để biết mỗi bước chứa gì |
| Xử lý dữ liệu | Có thể thao tác trên tập con đã lọc | Tạo bảng tạm không tự đảm bảo dữ liệu đúng |
| Làm việc nhóm | Mã gọn hơn, dễ chia sẻ giữa thành viên | Người khác cần hiểu và có thể chạy cùng quy trình |

## 6. Giải thích chi tiết

### 6.1. Vì sao lưu một bước trung gian?

Hãy hình dung bạn cần xác định doanh thu theo nhóm khách hàng. Trước hết, bạn có thể lọc các giao dịch hợp lệ và nối với bảng khách hàng. Sau đó, nhiều câu truy vấn khác nhau có thể tính tổng doanh thu, đếm giao dịch hoặc so sánh nhóm. Nếu mỗi câu đều lặp lại toàn bộ phần lọc và nối, mã sẽ dài hơn và dễ sai khác giữa các phiên bản. Lưu kết quả trung gian giúp các bước sau bắt đầu từ một điểm chung.

Khi phép nối liên quan nhiều bảng, việc chia nhỏ cũng giúp bạn kiểm tra đầu ra từng chặng. Bạn có thể xem số hàng, các cột cần thiết và liệu khóa nối có tạo ra kết quả mong đợi trước khi tiếp tục. Việc nối trước các bảng ít hàng là cách tổ chức được nêu trong tình huống này, nhưng không phải quy tắc đảm bảo truy vấn luôn nhanh nhất. Hiệu năng còn tùy dữ liệu, chỉ mục, công cụ và kế hoạch thực thi của hệ quản trị.

> [!TIP] Chia bước rõ ràng
> Đặt tên bảng tạm theo nội dung và bước xử lý, chẳng hạn temp_orders_filtered. Tên rõ giúp bạn và đồng đội hiểu dữ liệu trung gian đại diện cho điều gì.

### 6.2. Phạm vi tồn tại gắn với phiên làm việc

Bảng tạm tồn tại trong phiên SQL hiện tại. Nếu phiên bị đóng, bảng bị xóa tự động theo mô tả ở đây và câu lệnh dùng bảng đó sẽ thất bại vì bảng không còn tồn tại. Vì thế, hãy chạy bước tạo bảng trước các bước truy vấn phụ thuộc vào nó. Nếu cần kết quả lâu dài hoặc chia sẻ cho người khác ngoài phiên, cần dùng một cách lưu trữ lâu dài phù hợp với quyền truy cập và quy định của dự án.

> [!WARNING] Đừng phụ thuộc sau khi đóng phiên
> Truy vấn bảng tạm chỉ hoạt động khi bảng còn tồn tại trong phiên. Hãy lưu câu lệnh tạo bảng để có thể dựng lại kết quả khi cần.

### 6.3. Tập con hữu ích nhưng cần kiểm tra

Lọc dữ liệu trước có thể giảm lượng dữ liệu các truy vấn sau phải xử lý. Điều này đặc biệt hữu ích khi cùng một tập con được dùng nhiều lần. Dù vậy, bảng tạm chỉ là nơi chứa kết quả tại thời điểm tạo. Nếu bảng nguồn thay đổi, bảng tạm không nhất thiết tự cập nhật theo. Muốn dùng dữ liệu mới, bạn thường cần tạo lại bảng hoặc chạy lại quy trình.

Bảng tạm cũng không tự xác thực dữ liệu. Bạn vẫn cần kiểm tra kiểu, phạm vi giá trị, tính nhất quán và cấu trúc của tập con, nhất là sau các phép nối. Các phép nối có thể làm tăng số hàng nếu khóa không duy nhất như dự kiến. Do đó, hãy xem bảng tạm như một điểm kiểm tra được trong quy trình chứ không phải bằng chứng rằng kết quả đã đúng.

> [!NOTE] Khác biệt giữa hệ quản trị
> Từ khóa và phạm vi chính xác của bảng tạm có thể khác nhau giữa các hệ SQL. Hãy tham khảo tài liệu của hệ quản trị đang dùng trước khi đưa cú pháp vào quy trình thật.

### 6.4. Làm việc nhóm với kết quả trung gian

Mã ngắn và chia theo bước thường dễ đọc, sửa và chia sẻ hơn một câu truy vấn phức tạp. Khi gửi mã cho đồng đội, hãy nêu thứ tự chạy và mục đích mỗi bảng trung gian. Người nhận cần chạy bước tạo bảng trong phiên của họ; bảng tạm ở phiên bạn không mặc nhiên xuất hiện trong phiên của họ.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có bảng `orders` rất lớn, nhưng phân tích hiện tại chỉ cần các đơn đã giao. Bạn muốn tính tổng doanh thu, rồi đếm đơn theo khu vực bằng các truy vấn riêng.

**Bước 1: Tạo tập con đơn đã giao.**

```sql
CREATE TEMPORARY TABLE delivered_orders AS
SELECT order_id, customer_id, amount
FROM orders
WHERE status = 'delivered';
```

Lý do: bảng tạm giữ các cột cần dùng và chỉ giữ đơn đã giao. Như vậy, những truy vấn tiếp theo không cần viết lại điều kiện lọc này.

**Bước 2: Truy vấn tập con để tính tổng.**

```sql
SELECT SUM(amount) AS total_revenue
FROM delivered_orders;
```

Lý do: bảng tạm có thể được dùng như một nguồn dữ liệu thông thường trong phiên hiện tại.

**Bước 3: Dùng lại tập con cho một câu hỏi khác.**

```sql
SELECT customer_id, COUNT(*) AS delivered_order_count
FROM delivered_orders
GROUP BY customer_id;
```

Lý do: tập con được dùng lại mà không phải lọc bảng `orders` từ đầu. Trong bài toán có nhiều bảng, cũng có thể lưu kết quả nối từng phần rồi nối tiếp với bảng lớn hơn. Sau khi phiên kết thúc, cần tạo lại `delivered_orders` trước khi chạy các truy vấn phụ thuộc vào nó.

## 8. Thực hành

Bạn có bảng `sales` gồm `sale_id`, `region`, `status` và `amount`. Hãy viết các bước SQL để lưu những giao dịch đã hoàn tất vào bảng tạm tên `completed_sales`, rồi truy vấn tổng số tiền theo khu vực.

- [ ] Tạo bảng tạm từ `sales`.
- [ ] Chỉ lấy các cột cần thiết và lọc `status` là `completed`.
- [ ] Truy vấn bảng tạm, nhóm theo khu vực và tính tổng `amount`.
- [ ] Nêu điều gì xảy ra nếu bạn đóng phiên trước khi truy vấn bước hai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tạo bảng tạm:

```sql
CREATE TEMPORARY TABLE completed_sales AS
SELECT sale_id, region, amount
FROM sales
WHERE status = 'completed';
```

Tính tổng theo khu vực:

```sql
SELECT region, SUM(amount) AS total_amount
FROM completed_sales
GROUP BY region;
```

Nếu phiên kết thúc, bảng tạm bị xóa theo phạm vi đã mô tả. Cần chạy lại câu lệnh tạo bảng trước khi truy vấn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bảng tạm với bảng lưu lâu dài** — bảng tạm được dùng trong thời gian ngắn và thường bị xóa khi phiên kết thúc; bảng lâu dài được giữ lại theo quy trình lưu trữ.
- **Nhầm tạo bảng tạm với làm sạch dữ liệu hoàn tất** — bảng chỉ chứa kết quả truy vấn; dữ liệu bên trong vẫn cần kiểm tra.
- **Nhầm phiên của mình với phiên của đồng đội** — bảng tạm của phiên này không mặc nhiên có sẵn trong phiên khác.
- **Nhầm bảng tạm luôn làm truy vấn nhanh hơn** — bảng tạm giúp tái sử dụng và tổ chức bước xử lý; hiệu năng thực tế phụ thuộc dữ liệu và hệ quản trị.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời vào ghi chú cá nhân:

1. Bảng tạm là gì và nó thường tồn tại trong bao lâu?
2. Khi cần nối nhiều bảng, bạn có thể chia bước bằng bảng tạm như thế nào?
3. Vì sao tập con đã lọc hữu ích khi cần chạy nhiều truy vấn?
4. Bạn cần lưu ý điều gì khi chia sẻ quy trình có bảng tạm cho đồng đội?

## 11. Câu hỏi ôn tập

### Câu 1

Bảng tạm thời trong SQL thường được dùng để làm gì?

A. Lưu trữ dữ liệu vĩnh viễn cho mọi dự án  
B. Lưu kết quả trung gian để tiếp tục xử lý trong thời gian ngắn  
C. Thay thế mọi bảng chuẩn trong cơ sở dữ liệu  
D. Tự động sửa mọi lỗi dữ liệu  

**Đáp án:** B. **Giải thích:** B đúng vì bảng tạm chứa dữ liệu trung gian để dùng trong phiên. A và C nhầm bảng tạm với kho lưu trữ lâu dài; D nhầm việc lưu dữ liệu với xác thực và sửa lỗi.

### Câu 2

Điều gì thường xảy ra với bảng tạm khi phiên SQL kết thúc?

A. Tự động chuyển thành bảng chuẩn  
B. Được gửi sang mọi phiên của đồng đội  
C. Tự bị xóa và truy vấn phụ thuộc vào nó không còn hiệu lực  
D. Được giữ lại cho đến khi máy chủ khởi động lại  

**Đáp án:** C. **Giải thích:** C mô tả phạm vi tồn tại của bảng tạm trong bài. A, B và D không phải hành vi được đảm bảo.

### Câu 3

Trong tình huống cần nối 7–8 bảng, cách tổ chức nào được nêu trong bài?

A. Nối các bảng ít hàng trước, lưu kết quả, rồi nối với bảng lớn hơn  
B. Bỏ qua khóa nối để giảm số bước  
C. Chỉ nối bảng lớn nhất với chính nó  
D. Sao chép vĩnh viễn mọi bảng vào một bảng mới  

**Đáp án:** A. **Giải thích:** A chia phép nối thành các chặng dễ xử lý. B có thể làm sai quan hệ dữ liệu, C không giải quyết bài toán, còn D không phải mục đích của bảng tạm.

### Câu 4

(Chọn nhiều) Những tình huống nào phù hợp với việc dùng bảng tạm theo bài?

A. Lưu tập con đã lọc để chạy nhiều truy vấn  
B. Tổng hợp kết quả truy vấn từ nhiều cơ sở dữ liệu để xử lý tiếp  
C. Bảo đảm dữ liệu đúng mà không cần kiểm tra  
D. Lưu kết quả nối một phần trước khi nối tiếp với bảng lớn  

**Đáp án:** A, B, D. **Giải thích:** A, B và D là các tình huống sử dụng đã nêu. C sai vì bảng tạm không tự xác thực chất lượng dữ liệu.

### Câu 5

Đúng hay sai: Có thể truy vấn bảng tạm sau khi phiên chứa nó đã kết thúc mà không cần tạo lại bảng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** B đúng vì bảng tạm bị xóa khi phiên kết thúc; cần tạo lại bảng trước khi truy vấn. A sai vì giả định bảng vẫn còn tồn tại.

### Câu 6

Lợi ích nào mô tả đúng việc tái sử dụng tập con trong bảng tạm?

A. Mã truy vấn giống nhau ít phải lặp lại  
B. Dữ liệu nguồn tự cập nhật vào bảng tạm trong mọi hệ thống  
C. Các thành viên tự động nhìn thấy bảng tạm của nhau  
D. Không cần quan tâm đến điều kiện lọc ban đầu  

**Đáp án:** A. **Giải thích:** A là lợi ích trực tiếp: giảm lặp mã và làm quy trình gọn hơn. B, C không được đảm bảo; D sai vì điều kiện lọc vẫn quyết định nội dung bảng.

### Câu 7

Tự luận ngắn: Hãy nêu một giới hạn của bảng tạm và một cách xử lý khi cần chạy lại truy vấn sau khi phiên kết thúc.

**Đáp án:** Bảng tạm thường bị xóa khi phiên SQL kết thúc nên truy vấn phụ thuộc vào bảng đó sẽ không còn chạy được. Tôi cần lưu câu lệnh tạo bảng và chạy lại câu lệnh đó trong phiên mới trước khi tiếp tục.

## 12. Tóm tắt kiến thức

- Bảng tạm là bảng trung gian tồn tại trong thời gian ngắn trên máy chủ cơ sở dữ liệu.
- Bảng thường tự bị xóa khi phiên SQL kết thúc; truy vấn phụ thuộc vào bảng sẽ mất hiệu lực.
- Có thể dùng bảng tạm khi nối nhiều bảng, tổng hợp kết quả từ nhiều cơ sở dữ liệu hoặc tái sử dụng tập con đã lọc.
- Bảng tạm giúp giảm lặp mã, chia quy trình thành bước dễ đọc và hỗ trợ chia sẻ cách làm.
- Bảng tạm không tự đảm bảo dữ liệu chính xác và không mặc nhiên tồn tại giữa các phiên hoặc tự cập nhật theo bảng nguồn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Các cách tạo bảng tạm: WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE](./06-ba-cach-tao-bang-tam-with-select-into-create-table.md) để so sánh các phương pháp tạo kết quả trung gian trong SQL.
