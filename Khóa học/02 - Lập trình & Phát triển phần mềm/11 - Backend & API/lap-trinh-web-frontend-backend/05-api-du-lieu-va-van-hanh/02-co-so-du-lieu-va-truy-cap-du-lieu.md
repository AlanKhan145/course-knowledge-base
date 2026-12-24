---
id: "webdev--35"
title: "Cơ sở dữ liệu và truy cập dữ liệu"
description: "Mô hình hóa dữ liệu quan hệ, viết truy vấn SQL an toàn và kết nối backend với cơ sở dữ liệu bằng transaction, migration và ORM."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "co-so-du-lieu", "sql", "bao-mat"]
objectives:
  - "Giải thích bảng, khóa và quan hệ trong mô hình dữ liệu quan hệ."
  - "Vận dụng SELECT, INSERT, UPDATE và DELETE với ràng buộc phù hợp."
  - "Mô tả cách backend kết nối cơ sở dữ liệu và vai trò của migration, ORM."
  - "Nhận diện SQL injection và áp dụng truy vấn tham số hóa cùng transaction."
prerequisites:
  - "HTTP và REST API"
assessment: true
---

# Cơ sở dữ liệu và truy cập dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách tổ chức dữ liệu quan hệ và cách backend đọc, ghi dữ liệu an toàn. Đây là nền tảng để API trả lời đúng, giữ dữ liệu nhất quán và tránh lỗi bảo mật.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
API thường cần lưu người dùng, sản phẩm, đơn hàng hoặc bài viết qua nhiều lần khởi động máy chủ. Cơ sở dữ liệu đảm nhiệm việc lưu trữ và tìm lại những dữ liệu đó theo cấu trúc rõ ràng. Trong mô hình phổ biến, backend nhận yêu cầu HTTP, kiểm tra dữ liệu rồi trao đổi với cơ sở dữ liệu; frontend không nên kết nối trực tiếp bằng thông tin đăng nhập cơ sở dữ liệu. Bài này nối kiến thức API trong “HTTP và REST API” với phần xác thực, phân quyền và bảo mật web tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích bảng, khóa và quan hệ trong mô hình dữ liệu quan hệ.
- [ ] Vận dụng SELECT, INSERT, UPDATE và DELETE với ràng buộc phù hợp.
- [ ] Mô tả cách backend kết nối cơ sở dữ liệu và vai trò của migration, ORM.
- [ ] Nhận diện SQL injection và áp dụng truy vấn tham số hóa cùng transaction.

## 3. Kiến thức cần chuẩn bị
Học trước [HTTP và REST API](./01-http-va-rest-api.md). Cần nhớ backend xử lý yêu cầu và API trao đổi dữ liệu theo tài nguyên; cơ sở dữ liệu là nơi lưu trạng thái lâu dài mà backend truy cập.

## 4. Thử đoán trước
1. Vì sao không nên lưu nhiều sản phẩm trong một ô văn bản duy nhất?
2. Nếu cập nhật số dư và lịch sử giao dịch nhưng chỉ một thao tác thành công, điều gì có thể sai?
3. Dữ liệu người dùng nhập vào có thể được ghép thẳng vào câu SQL không?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình quan hệ: bảng, hàng và cột
**Relational model** (mô hình quan hệ) tổ chức dữ liệu thành các **table** (bảng). Mỗi bảng mô tả một loại thực thể, chẳng hạn `users` hoặc `orders`; mỗi **row** (hàng/bản ghi) là một thực thể, còn **column** (cột) là một thuộc tính với kiểu dữ liệu nhất định. Ví dụ bảng `users` có `id`, `email`, `created_at`. Kiểu dữ liệu giúp giới hạn giá trị hợp lệ: ngày ở cột ngày, số lượng ở cột số nguyên.

Một bảng nên biểu diễn một chủ thể rõ ràng. Nếu lưu danh sách nhiều sản phẩm thành chuỗi “Bút, Sổ” trong một ô đơn hàng, việc tìm một sản phẩm, đổi tên hoặc tính số lượng sẽ khó và dễ sai. Thay vào đó, tách sản phẩm và dòng đơn hàng thành các bảng liên quan.

### 5.2. Khóa và quan hệ
**Primary key** (khóa chính) nhận diện duy nhất mỗi hàng, thường là `id`; không được trùng và không được thiếu. **Foreign key** (khóa ngoại) là cột tham chiếu khóa chính của bảng khác, giúp biểu diễn liên kết và ngăn tham chiếu đến hàng không tồn tại. Một người dùng có thể có nhiều đơn hàng: mỗi đơn hàng giữ `user_id` làm khóa ngoại. Quan hệ nhiều-nhiều, như đơn hàng có nhiều sản phẩm và sản phẩm xuất hiện trong nhiều đơn, thường cần bảng nối `order_items`.

| Khái niệm | Vai trò | Ví dụ |
|---|---|---|
| Khóa chính | Nhận diện hàng trong chính bảng | `users.id` |
| Khóa ngoại | Tham chiếu hàng bảng khác | `orders.user_id` |
| Quan hệ một-nhiều | Một hàng phía cha liên kết nhiều hàng phía con | Người dùng và đơn hàng |
| Bảng nối | Biểu diễn quan hệ nhiều-nhiều | `order_items` |

### 5.3. SQL đọc và ghi dữ liệu
**SQL** (ngôn ngữ truy vấn có cấu trúc) cho phép yêu cầu cơ sở dữ liệu thao tác dữ liệu. `SELECT` đọc, `INSERT` thêm, `UPDATE` sửa và `DELETE` xóa. `WHERE` giới hạn hàng tác động; thiếu điều kiện ở `UPDATE` hoặc `DELETE` có thể làm thay đổi/xóa toàn bộ hàng trong bảng.

```sql
SELECT id, email
FROM users
WHERE id = 7;

INSERT INTO users (email)
VALUES ('linh@example.test');

UPDATE users
SET email = 'linh-moi@example.test'
WHERE id = 7;

DELETE FROM users
WHERE id = 7;
```

Các giá trị và cú pháp cụ thể có thể khác nhẹ giữa hệ quản trị, nhưng ý nghĩa thao tác cơ bản tương tự. Truy vấn thực tế nên chọn cột cần dùng, lọc có chủ đích và kiểm tra số hàng bị tác động.

### 5.4. Ràng buộc và transaction
**Constraint** (ràng buộc) là quy tắc cơ sở dữ liệu tự kiểm tra. `NOT NULL` bắt buộc có giá trị; `UNIQUE` cấm trùng; `PRIMARY KEY` định danh hàng; `FOREIGN KEY` bảo vệ liên kết; `CHECK` giới hạn điều kiện như số lượng không âm. Kiểm tra ở backend vẫn cần thiết để báo lỗi thân thiện, còn ràng buộc là lớp bảo vệ cuối trước dữ liệu không hợp lệ.

**Transaction** (giao dịch) gộp nhiều thao tác thành một đơn vị: hoặc cùng thành công, hoặc cùng được hoàn tác. Giả sử chuyển tiền cần trừ tài khoản A rồi cộng tài khoản B; nếu bước sau thất bại, transaction giúp không để tiền chỉ bị trừ một phía. Nhiều hệ quản trị mô tả tính chất này bằng ACID: nguyên tử, nhất quán, cô lập và bền vững.

### 5.5. Backend, migration và ORM
Backend dùng thư viện điều khiển hoặc trình điều khiển để mở kết nối tới cơ sở dữ liệu. Cấu hình kết nối, như chuỗi kết nối và mật khẩu, thuộc môi trường máy chủ và không đưa vào mã frontend. Kết nối thường được quản lý qua pool để tái sử dụng thay vì mở một kết nối mới cho mọi thao tác.

**Migration** (bản di trú lược đồ) ghi lại thay đổi cấu trúc có thứ tự, ví dụ tạo bảng `users` rồi thêm cột `status`. Nhờ đó các môi trường phát triển và triển khai có thể áp dụng cùng lịch sử thay đổi, đồng thời việc rà soát và quay lui dễ kiểm soát hơn. **ORM** (ánh xạ quan hệ đối tượng) cho phép thao tác bảng qua đối tượng hoặc API của thư viện; ORM có thể giảm mã lặp nhưng không loại bỏ nhu cầu hiểu SQL, quan hệ, hiệu năng hay bảo mật.

```mermaid
flowchart LR
A["Yêu cầu HTTP"] --> B["Backend kiểm tra"]
B --> C["Truy vấn tham số hóa"]
C --> D["Cơ sở dữ liệu"]
D --> E["Kết quả"]
E --> B
```

### 5.6. Ngăn SQL injection
**SQL injection** (chèn mã SQL) xảy ra khi dữ liệu đầu vào bị diễn giải như một phần cú pháp truy vấn. Ghép chuỗi trực tiếp tạo rủi ro: một giá trị được nhập có thể làm biến đổi điều kiện truy vấn. Dùng tham số hóa để gửi câu SQL và giá trị riêng biệt; thư viện sẽ xử lý giá trị như dữ liệu. Không dựa vào việc tự xóa vài ký tự nguy hiểm. Tên cột hoặc hướng sắp xếp thường không thể truyền như giá trị tham số; hãy chọn từ danh sách cho phép cố định.

## 6. Giải thích chi tiết
Cơ sở dữ liệu và backend có trách nhiệm khác nhau. Backend hiểu quy tắc nghiệp vụ và quyền của người gọi; cơ sở dữ liệu lưu trữ, tìm kiếm và đảm bảo các ràng buộc cấu trúc. Ví dụ backend có thể xác nhận đơn hàng chỉ được tạo khi giỏ hàng hợp lệ, trong khi khóa ngoại bảo đảm đơn không trỏ tới người dùng không tồn tại.

Ràng buộc nên được đặt ở nơi dữ liệu được lưu để bảo vệ trước nhiều đường ghi khác nhau. Nếu chỉ kiểm tra `email` ở một biểu mẫu frontend, một yêu cầu khác vẫn có thể gửi email trùng. Ràng buộc `UNIQUE` ngăn việc lưu trùng, còn backend chuyển lỗi đó thành phản hồi phù hợp. Tương tự, dữ liệu từ trình duyệt luôn cần được kiểm tra ở máy chủ.

> [!TIP] Dùng tham số
> Tách câu truy vấn khỏi giá trị người dùng nhập. Với thư viện Node.js, dùng placeholder và mảng tham số theo đúng API của thư viện đang dùng.

> [!WARNING] Cẩn thận điều kiện
> Trước khi chạy `UPDATE` hoặc `DELETE`, kiểm tra `WHERE` có giới hạn đúng bản ghi. Trong thao tác quan trọng, transaction và kiểm tra kết quả giúp tránh trạng thái dở dang.

> [!NOTE] ORM không tự bảo đảm
> ORM hỗ trợ ánh xạ và tạo truy vấn, nhưng cấu hình sai, truy vấn thô nối chuỗi hoặc phân quyền thiếu vẫn có thể gây lỗi. Hãy xem truy vấn cuối cùng và hiểu cách thư viện xử lý tham số.

Transaction hữu ích khi nhiều thay đổi phải nhất quán cùng nhau. Không nên giữ transaction mở trong lúc chờ thao tác mạng dài hoặc tương tác người dùng, vì nó có thể giữ tài nguyên và ảnh hưởng truy cập đồng thời. Migration cũng cần được đưa vào quy trình phát triển để cấu trúc thực tế không lệch khỏi mã ứng dụng.

## 7. Ví dụ minh họa
Giả sử một API cần tìm người dùng theo email. Backend nhận email trong yêu cầu và dùng Node.js với một thư viện cơ sở dữ liệu có hỗ trợ tham số hóa. Quy trình:

1. Kiểm tra email có mặt và đúng định dạng cơ bản. Lý do: phản hồi sớm với dữ liệu thiếu hoặc sai.
2. Gửi câu lệnh cố định cùng giá trị email riêng biệt:

```js
const result = await db.query(
  "SELECT id, email FROM users WHERE email = ?",
  [email]
);
```

3. Đọc hàng phù hợp từ kết quả và trả dữ liệu cần thiết qua API. Không trả mật khẩu hoặc thông tin nội bộ không cần thiết.
4. Nếu email phải duy nhất, đặt ràng buộc `UNIQUE` trong bảng. Kiểm tra backend giúp thông báo tốt hơn, nhưng ràng buộc bảo vệ trước hai yêu cầu đồng thời.

Dấu `?` là ký hiệu placeholder phổ biến ở một số thư viện; một số cơ sở dữ liệu dùng cú pháp tham số khác. Hãy theo API của thư viện đang dùng, không thay placeholder bằng cách nối chuỗi.

## 8. Thực hành
Tự thiết kế dữ liệu cho cửa hàng nhỏ có người dùng, đơn hàng và sản phẩm. Viết các câu lệnh SQL cần thiết và mô tả ranh giới transaction cho thao tác tạo đơn.

- [ ] Nêu cột và khóa chính cho ba bảng `users`, `orders`, `products`.
- [ ] Chọn khóa ngoại cho đơn hàng và tạo bảng nối nếu đơn hàng chứa nhiều sản phẩm.
- [ ] Viết `SELECT` để tìm đơn hàng của một người dùng.
- [ ] Viết `INSERT` cho đơn mới và nêu ít nhất hai ràng buộc hữu ích.
- [ ] Giải thích cách dùng tham số hóa khi lọc theo email.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một thiết kế khả thi: `users(id, email UNIQUE)`, `orders(id, user_id FK, status)` và `products(id, name, price)`. Bảng `order_items(order_id FK, product_id FK, quantity CHECK quantity > 0)` nối đơn hàng với sản phẩm. Truy vấn đơn có thể là `SELECT id, status FROM orders WHERE user_id = ?`. Khi tạo đơn, backend bắt đầu transaction, thêm hàng `orders`, thêm các `order_items`, rồi commit; nếu bước thêm dòng thất bại thì rollback. Giá trị email được truyền riêng làm tham số, không nối vào câu SQL.

</details>

## 9. Những lỗi thường gặp
- **Nhầm khóa chính với khóa ngoại** — khóa chính định danh hàng trong bảng hiện tại; khóa ngoại tham chiếu bảng khác.
- **Nhầm kiểm tra frontend với ràng buộc dữ liệu** — frontend hỗ trợ người dùng, backend và cơ sở dữ liệu vẫn phải kiểm tra.
- **Nhầm ORM là lá chắn bảo mật** — ORM không cứu truy vấn thô nối chuỗi hoặc quyền truy cập sai.
- **Nhầm nhiều lệnh riêng lẻ với transaction** — chỉ transaction mới gom thay đổi thành một đơn vị có thể commit hoặc rollback.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bảng, hàng và cột bằng ví dụ một loại dữ liệu bạn quen thuộc.
2. Vì sao khóa ngoại giúp dữ liệu nhất quán?
3. Khi nào một thao tác cần transaction? Nêu tình huống cụ thể.
4. Hãy mô tả cách tham số hóa ngăn SQL injection.

## 11. Câu hỏi ôn tập

### Câu 1
Trong bảng `orders`, cột `user_id` tham chiếu `users.id`. `user_id` thường đóng vai trò gì?

A. Khóa ngoại trỏ tới người dùng sở hữu đơn hàng.  
B. Khóa chính của mọi bảng trong cơ sở dữ liệu.  
C. Cột lưu câu SQL dùng để tìm người dùng.  
D. Ràng buộc bắt buộc mọi đơn hàng có cùng chủ sở hữu.  

**Đáp án:** A. **Giải thích:** `user_id` liên kết đơn hàng với người dùng. Khóa chính thuộc bảng định danh hàng; cột không lưu câu SQL và mỗi hàng có thể có chủ sở hữu khác nhau.

### Câu 2
Lệnh SQL nào đọc các cột `id` và `email` từ bảng `users`?

A. `UPDATE users SET id, email`  
B. `SELECT id, email FROM users`  
C. `INSERT users (id, email)`  
D. `DELETE id, email FROM users`  

**Đáp án:** B. **Giải thích:** `SELECT` dùng để đọc dữ liệu. `UPDATE` sửa, `INSERT` thêm và `DELETE` xóa hàng.

### Câu 3
Điều gì có thể xảy ra nếu chạy `DELETE FROM orders` không có `WHERE`?

A. Chỉ xóa đơn mới nhất.  
B. Chỉ xóa đơn chưa thanh toán.  
C. Xóa mọi hàng trong bảng `orders`.  
D. Tự động hoàn tác vì thiếu khóa ngoại.  

**Đáp án:** C. **Giải thích:** Không có điều kiện lọc thì lệnh tác động mọi hàng. Khóa ngoại không tự thêm bộ lọc hay tự động rollback.

### Câu 4
Ràng buộc nào phù hợp để cấm hai người dùng có cùng email?

A. `CHECK` luôn đúng.  
B. `FOREIGN KEY`.  
C. `NOT NULL` đơn lẻ.  
D. `UNIQUE`.  

**Đáp án:** D. **Giải thích:** `UNIQUE` ngăn giá trị bị trùng. `NOT NULL` chỉ cấm thiếu giá trị; khóa ngoại kiểm tra tham chiếu.

### Câu 5
SQL injection là gì và biện pháp phù hợp nhất khi truy vấn theo giá trị người dùng nhập là gì?

A. Lỗi do nhiều bảng; đổi mọi khóa chính thành chuỗi.  
B. Dữ liệu đầu vào làm đổi cú pháp SQL; dùng truy vấn tham số hóa.  
C. Lỗi mất kết nối; mở kết nối mới cho từng người dùng.  
D. Lỗi frontend; ẩn ô nhập liệu khỏi trang.  

**Đáp án:** B. **Giải thích:** Ghép đầu vào vào SQL có thể khiến nó bị diễn giải thành cú pháp. Tham số hóa giữ giá trị tách biệt; đổi kiểu khóa hay ẩn giao diện không giải quyết nguyên nhân.

### Câu 6
Transaction phù hợp nhất với nhận định nào? (chọn nhiều)

A. Giúp nhiều thao tác liên quan cùng thành công hoặc cùng hoàn tác.  
B. Thay thế hoàn toàn việc kiểm tra dữ liệu đầu vào ở backend.  
C. Có thể dùng khi tạo đơn và các dòng sản phẩm phải nhất quán.  
D. Bảo đảm mọi câu truy vấn đều nhanh hơn.  

**Đáp án:** A, C. **Giải thích:** Transaction gom các thay đổi liên quan và hỗ trợ hoàn tác khi lỗi. Nó không thay kiểm tra đầu vào và không phải công cụ tăng tốc mọi truy vấn.

### Câu 7
Đúng hay sai: Migration giúp quản lý thay đổi cấu trúc cơ sở dữ liệu theo lịch sử có thứ tự. Đúng hay sai: migration có thể giúp các môi trường áp dụng cùng thay đổi lược đồ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Migration ghi lại và áp dụng thay đổi lược đồ có thứ tự, hỗ trợ đồng bộ cấu trúc giữa các môi trường.

### Câu 8
Hãy giải thích ngắn vai trò của ORM và nêu một điều ORM không tự bảo đảm. **Đáp án:** ORM ánh xạ dữ liệu quan hệ sang cách thao tác qua đối tượng hoặc API, giúp giảm mã lặp. ORM không tự bảo đảm truy vấn luôn an toàn hay quy tắc phân quyền luôn đúng.

## 12. Tóm tắt kiến thức
- Mô hình quan hệ tổ chức dữ liệu trong bảng; khóa chính định danh hàng, khóa ngoại biểu diễn liên kết.
- `SELECT`, `INSERT`, `UPDATE` và `DELETE` lần lượt đọc, thêm, sửa và xóa dữ liệu.
- Ràng buộc bảo vệ tính hợp lệ; transaction giữ nhiều thay đổi liên quan nhất quán.
- Backend quản lý kết nối; migration theo dõi lược đồ, ORM cung cấp cách thao tác thuận tiện.
- Truy vấn tham số hóa giữ đầu vào riêng khỏi cú pháp SQL và giúp ngăn SQL injection.

## 13. Tài liệu tham khảo
- Khóa học Lập trình web từ frontend cơ bản đến backend
- Cơ sở dữ liệu quan hệ và SQL
- Tài liệu PostgreSQL: SQL, constraints và transactions
- OWASP: SQL Injection Prevention Cheat Sheet

## 14. Bài học tiếp theo
Học [Xác thực, phân quyền và bảo mật web](./03-xac-thuc-phan-quyen-va-bao-mat-web.md) để kiểm soát ai được truy cập và thay đổi dữ liệu qua API.
