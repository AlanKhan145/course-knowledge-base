---
id: "gda-prepare--20"
title: "Chuẩn hóa dữ liệu, SQL và các loại khóa"
description: "Giải thích cách chuẩn hóa bảng, truy vấn bằng SQL và chọn khóa để liên kết dữ liệu."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "co-so-du-lieu"]
objectives:
  - "Giải thích mục đích và lợi ích của chuẩn hóa dữ liệu."
  - "Mô tả cách SQL truy vấn dữ liệu bằng SELECT, FROM và WHERE."
  - "Phân biệt khóa chính, khóa ngoại và khóa tổng hợp."
  - "Vận dụng các khái niệm để thiết kế bảng đơn giản."
prerequisites:
  - "Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại"
assessment: true
---

# Chuẩn hóa dữ liệu, SQL và các loại khóa

> [!SUMMARY] Tóm tắt nhanh
> Chuẩn hóa tổ chức dữ liệu thành các bảng giúp giảm lặp và giữ thông tin nhất quán. SQL cùng các loại khóa giúp nhà phân tích lấy đúng dữ liệu và nối các bảng có liên quan.

## 1. Tổng quan

Cơ sở dữ liệu quan hệ lưu thông tin trong các bảng có thể kết nối với nhau. Nếu thiết kế chưa hợp lý, cùng một thông tin có thể xuất hiện lặp lại, gây khó cập nhật và dễ tạo ra mâu thuẫn. Chuẩn hóa giúp sắp xếp dữ liệu để giảm dư thừa, tăng tính toàn vẹn và giảm độ phức tạp. Bài này nối tiếp [Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại](./01-co-so-du-lieu-quan-he-khoa-chinh-va-khoa-ngoai.md), đồng thời giới thiệu SQL và khóa tổng hợp để bạn biết cách truy vấn và kết nối dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và lợi ích của chuẩn hóa dữ liệu.
- [ ] Mô tả cách SQL truy vấn dữ liệu bằng SELECT, FROM và WHERE.
- [ ] Phân biệt khóa chính, khóa ngoại và khóa tổng hợp.
- [ ] Vận dụng các khái niệm để thiết kế bảng đơn giản.

## 3. Kiến thức cần chuẩn bị

Nên đọc [Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại](./01-co-so-du-lieu-quan-he-khoa-chinh-va-khoa-ngoai.md). Hãy nhớ rằng bảng gồm các hàng và cột; hàng chứa thông tin về một đối tượng hoặc sự kiện, còn cột mô tả từng thuộc tính. Khóa chính nhận diện duy nhất một hàng; khóa ngoại tham chiếu tới khóa chính của bảng khác để biểu diễn mối liên hệ.

## 4. Thử đoán trước

1. Nếu địa chỉ khách hàng được chép vào từng đơn hàng, điều gì xảy ra khi khách chuyển nhà?
2. Trong truy vấn, phần nào nêu điều kiện để chỉ lấy một nhóm hàng?
3. Khi một khách hàng có nhiều địa điểm, cần bao nhiêu cột để nhận diện duy nhất mỗi cặp khách hàng–địa điểm?

## 5. Kiến thức cốt lõi

### 5.1. Bảng liên kết tạo nên cơ sở dữ liệu quan hệ

**Relational database** (cơ sở dữ liệu quan hệ) là cơ sở dữ liệu gồm một loạt bảng có thể kết nối với nhau. Mối liên kết thường dựa trên một trường chung, chẳng hạn mã khách hàng. Cách tổ chức này giúp nhà phân tích sắp xếp, tìm kiếm và quản lý thông tin theo các điểm chung.

Cơ sở dữ liệu quan hệ phổ biến vì cấu trúc bảng rõ ràng, dễ truy cập và cho phép sử dụng thông tin từ nhiều bảng. Trong một bảng không được tổ chức thành các quan hệ phù hợp, các biến có liên quan có thể bị nhóm chung, khiến việc sắp xếp và sử dụng trở nên khó khăn.

### 5.2. Chuẩn hóa tổ chức dữ liệu hợp lý

**Normalization** (chuẩn hóa) là quá trình tổ chức dữ liệu trong cơ sở dữ liệu quan hệ nhằm bảo đảm tính toàn vẹn và tối ưu cấu trúc. Một cách thường gặp là tách dữ liệu về những loại đối tượng khác nhau thành các bảng riêng, rồi liên kết chúng bằng khóa.

Mục đích chính là loại bỏ dữ liệu dư thừa, tăng tính toàn vẹn và giảm độ phức tạp. Dư thừa không chỉ tốn chỗ: khi một địa chỉ bị lặp ở nhiều hàng, một số hàng có thể được cập nhật còn số khác bị bỏ sót. Khi đó, cùng một khách hàng lại có nhiều địa chỉ trái ngược trong dữ liệu.

### 5.3. SQL đặt câu hỏi cho cơ sở dữ liệu

**Structured Query Language (SQL)** (ngôn ngữ truy vấn có cấu trúc) là ngôn ngữ để nhà phân tích giao tiếp và thao tác với cơ sở dữ liệu. SQL cho phép viết truy vấn lấy thông tin cụ thể từ tập dữ liệu lớn, bao gồm dữ liệu nằm ở các bảng liên quan. Vì vậy, SQL là công cụ quan trọng để quản lý và truy xuất thông tin hiệu quả.

Ở mức nhập môn, `SELECT` nêu cột cần xem, `FROM` nêu bảng, còn `WHERE` đặt điều kiện lọc. Ví dụ dưới đây chỉ minh họa cấu trúc:

```sql
SELECT customer_id, city
FROM customers
WHERE city = 'Hanoi';
```

Truy vấn yêu cầu xem mã khách hàng và thành phố từ bảng customers, chỉ với hàng có city là Hanoi. Tên bảng và cột ở đây là ví dụ minh họa, không đại diện cho hệ thống cụ thể.

### 5.4. Ba loại khóa có vai trò khác nhau

**Primary key** (khóa chính) là mã định danh duy nhất cho từng hàng trong một bảng. Mỗi giá trị phải duy nhất trong toàn bảng. Ví dụ, `customer_id` có thể làm khóa chính của bảng khách hàng để phân biệt từng khách hàng.

**Foreign key** (khóa ngoại) là trường trong một bảng tham chiếu đến khóa chính của bảng khác, tạo liên kết giữa hai bảng. Một bảng có thể chứa nhiều khóa ngoại nhưng chỉ có một khóa chính được khai báo làm khóa chính của bảng.

**Composite key** (khóa tổng hợp) là khóa chính hình thành từ nhiều cột. Tổ hợp giá trị của các cột phải duy nhất. Ví dụ, trong bảng liên kết khách hàng với địa điểm, `customer_id` kết hợp `location_id` có thể nhận diện duy nhất từng cặp.

| Loại khóa | Dùng để làm gì? | Điều kiện hoặc ví dụ |
|---|---|---|
| Khóa chính | Nhận diện duy nhất mỗi hàng | `customer_id` duy nhất trong bảng khách hàng |
| Khóa ngoại | Tham chiếu khóa chính ở bảng khác | `customer_id` trong bảng đơn hàng tham chiếu bảng khách hàng |
| Khóa tổng hợp | Nhận diện hàng bằng tổ hợp nhiều cột | `customer_id` và `location_id` cùng tạo thành khóa |

### 5.5. Quy trình nối các ý

```mermaid
flowchart TD
    A["Tổ chức dữ liệu thành bảng"] --> B["Giảm thông tin lặp"]
    B --> C["Chọn khóa chính cho từng bảng"]
    C --> D["Dùng khóa ngoại tạo liên kết"]
    D --> E["Viết SQL để lấy dữ liệu cần thiết"]
```

## 6. Giải thích chi tiết

Chuẩn hóa không chỉ là chia bảng cho nhỏ. Cần xác định mỗi bảng mô tả loại đối tượng nào và trường nào thuộc về đối tượng đó. Nếu cùng một thuộc tính được lưu ở nhiều nơi, việc sửa đổi có thể không đồng đều. Tách bảng khách hàng khỏi bảng đơn hàng giúp lưu thông tin khách hàng một lần, trong khi mỗi đơn hàng vẫn tham chiếu được khách tương ứng.

Khóa chính và khóa ngoại hỗ trợ cấu trúc này. Khóa chính tạo điểm nhận diện ổn định cho từng hàng; khóa ngoại cho biết hàng ở bảng khác có liên quan tới đối tượng nào. SQL sau đó có thể lấy, lọc hoặc kết hợp dữ liệu dựa trên các trường này. Ở mức căn bản, hãy đọc truy vấn theo thứ tự: cột muốn xem, bảng chứa dữ liệu, rồi điều kiện cần thỏa mãn.

> [!TIP] Đọc truy vấn
> Hãy tìm `FROM` trước để biết dữ liệu lấy từ bảng nào, sau đó xem `SELECT` lấy cột gì và `WHERE` giới hạn hàng ra sao.

> [!WARNING] Chọn khóa
> Một trường có giá trị trùng lặp không thể tự nó nhận diện duy nhất từng hàng. Với khóa tổng hợp, phải kiểm tra tính duy nhất của cả tổ hợp, không chỉ từng cột riêng lẻ.

Chuẩn hóa làm cấu trúc dữ liệu rõ hơn, nhưng không tự bảo đảm dữ liệu đầu vào chính xác. Một khóa ngoại có thể liên kết đúng cấu trúc nhưng thông tin nguồn vẫn sai hoặc lỗi thời. Nhà phân tích vẫn cần kiểm tra dữ liệu và hiểu ý nghĩa của từng trường. Ngoài ra, nhiều bảng hơn có nghĩa là truy vấn có thể cần kết hợp nhiều bước; thiết kế cần cân bằng khả năng quản lý và nhu cầu phân tích.

## 7. Ví dụ minh họa

Giả sử cửa hàng lưu thông tin khách, địa điểm và đơn hàng trong một bảng duy nhất. Mỗi đơn hàng lặp lại tên khách, địa chỉ và thông tin địa điểm. Khi khách đổi địa chỉ, nhân viên phải tìm và sửa mọi hàng liên quan; nếu bỏ sót một hàng, dữ liệu không nhất quán.

Bước 1: Tách thông tin khách hàng thành bảng khách hàng, với `customer_id` làm khóa chính. Mỗi khách có một mã riêng.

Bước 2: Tách địa điểm thành bảng địa điểm. Nếu mỗi khách có thể gắn với nhiều địa điểm, lập bảng liên kết khách hàng–địa điểm. Cặp `customer_id` và `location_id` có thể là khóa tổng hợp nếu không có hai hàng nào trùng cặp.

Bước 3: Trong bảng đơn hàng, lưu mã khách hàng làm khóa ngoại để tham chiếu khách. Nếu đơn hàng có mã riêng, mã đơn hàng là ứng viên phù hợp làm khóa chính của bảng đơn hàng.

Bước 4: Dùng SQL để lấy một phần thông tin, ví dụ:

```sql
SELECT customer_id, order_date
FROM orders
WHERE customer_id = 42;
```

`SELECT` chỉ định hai cột cần xem; `FROM` chọn bảng đơn hàng; `WHERE` giới hạn kết quả cho mã khách hàng 42. Kết quả tập trung vào các đơn hàng của khách đó, còn thông tin khách hàng vẫn được quản lý tại bảng riêng.

## 8. Thực hành

Một thư viện ghi mỗi lần mượn sách thành một hàng. Hiện bảng lưu mã người đọc, tên người đọc, mã sách, tên sách và ngày mượn. Hãy đề xuất cách tổ chức để giảm lặp, rồi xác định khóa.

- [ ] Nêu các bảng nên có và thông tin thuộc mỗi bảng.
- [ ] Chọn khóa chính cho bảng người đọc và bảng sách.
- [ ] Chọn khóa ngoại cho bảng lượt mượn.
- [ ] Nêu trường hợp nào một cặp cột có thể làm khóa tổng hợp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể tạo bảng người đọc với `reader_id` làm khóa chính, bảng sách với `book_id` làm khóa chính, và bảng lượt mượn lưu `reader_id`, `book_id`, ngày mượn. Hai mã trong bảng lượt mượn là khóa ngoại tham chiếu các bảng tương ứng. Nếu cùng một người có thể mượn cùng một sách nhiều lần, cặp `reader_id` và `book_id` không đủ để nhận diện từng lượt mượn; có thể cần thêm ngày mượn vào tổ hợp, hoặc dùng một mã lượt mượn riêng làm khóa chính. Điều kiện chính là khóa phải nhận diện duy nhất mỗi hàng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khóa chính với khóa ngoại** — khóa chính nhận diện hàng trong bảng hiện tại; khóa ngoại tham chiếu khóa chính ở bảng khác.
- **Nhầm khóa tổng hợp với nhiều khóa riêng lẻ** — khóa tổng hợp dựa vào tổ hợp cột; từng cột riêng có thể trùng giá trị.
- **Nhầm chuẩn hóa với xóa mọi dữ liệu lặp** — cần giảm lặp không cần thiết nhưng vẫn giữ đủ thông tin và mối liên hệ.
- **Nhầm SQL với một bảng dữ liệu** — SQL là ngôn ngữ truy vấn và thao tác dữ liệu, không phải tên của bảng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích cơ sở dữ liệu quan hệ là gì bằng ví dụ các bảng có thể kết nối.
2. Vì sao việc lưu cùng một địa chỉ khách hàng ở nhiều hàng có thể gây vấn đề?
3. Hãy mô tả chức năng của `SELECT`, `FROM` và `WHERE`.
4. Hãy phân biệt khóa chính, khóa ngoại và khóa tổng hợp bằng một tình huống tự chọn.

## 11. Câu hỏi ôn tập

### Câu 1

Một cơ sở dữ liệu quan hệ chứa một loạt các _____ có thể được kết nối để hình thành mối quan hệ.

A. Bảng  
B. Trường  
C. Ô  
D. Bảng tính  

**Đáp án:** A. **Giải thích:** Các bảng được kết nối để tổ chức dữ liệu; trường là cột, ô là giao điểm hàng-cột, còn bảng tính không phải thành phần định nghĩa của cơ sở dữ liệu quan hệ.

### Câu 2

Thuật ngữ nào chỉ định danh tham chiếu đến một cột trong cơ sở dữ liệu mà mỗi giá trị là duy nhất?

A. Quan hệ  
B. Trường  
C. Khóa ngoại  
D. Khóa chính  

**Đáp án:** D. **Giải thích:** Khóa chính nhận diện duy nhất từng hàng. Quan hệ là liên kết giữa dữ liệu; trường là thuộc tính; khóa ngoại tham chiếu khóa chính ở bảng khác.

### Câu 3

Quá trình nào được dùng để giảm dư thừa, tăng tính toàn vẹn và giảm độ phức tạp trong cơ sở dữ liệu?

A. Xử lý  
B. Tổ hợp  
C. Chuẩn hóa  
D. Lặp lại  

**Đáp án:** C. **Giải thích:** Chuẩn hóa tổ chức bảng để đạt các mục tiêu trên. Các lựa chọn còn lại không mô tả quá trình thiết kế cấu trúc này.

### Câu 4

Khi dùng cơ sở dữ liệu quan hệ, nhà phân tích viết _____ để yêu cầu dữ liệu từ các bảng liên quan.

A. Truy vấn  
B. Khóa  
C. Chương trình  
D. Mối quan hệ  

**Đáp án:** A. **Giải thích:** Truy vấn diễn đạt yêu cầu lấy dữ liệu; SQL là ngôn ngữ thường dùng để viết truy vấn. Khóa và mối quan hệ hỗ trợ liên kết dữ liệu nhưng không phải yêu cầu truy xuất.

### Câu 5

Trong truy vấn SQL nhập môn, thành phần nào nêu điều kiện lọc hàng?

A. `SELECT`  
B. `FROM`  
C. `WHERE`  
D. `ORDER`  

**Đáp án:** C. **Giải thích:** `WHERE` đặt điều kiện lọc. `SELECT` chọn cột, `FROM` chọn bảng; `ORDER` không phải thành phần cần dùng trong ví dụ nhập môn này.

### Câu 6

(chọn nhiều) Những mục tiêu nào phù hợp với chuẩn hóa cơ sở dữ liệu quan hệ?

A. Loại bỏ dư thừa không cần thiết  
B. Làm mọi bảng có số cột bằng nhau  
C. Tăng tính toàn vẹn dữ liệu  
D. Giảm độ phức tạp của cấu trúc  

**Đáp án:** A, C, D. **Giải thích:** Chuẩn hóa hướng tới giảm dư thừa, tăng toàn vẹn và giảm phức tạp. Nó không yêu cầu các bảng có cùng số cột.

### Câu 7

Một bảng có thể có nhiều khóa ngoại nhưng chỉ có một khóa chính được khai báo. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bảng có thể tham chiếu nhiều bảng qua nhiều khóa ngoại, đồng thời có một khóa chính nhận diện hàng trong bảng đó.

### Câu 8

Hãy mô tả ngắn vai trò của khóa tổng hợp và nêu một ví dụ.

**Đáp án:** Khóa tổng hợp dùng tổ hợp từ hai hay nhiều cột để nhận diện duy nhất một hàng. Ví dụ, `customer_id` và `location_id` cùng nhận diện duy nhất một cặp khách hàng–địa điểm.

## 12. Tóm tắt kiến thức

- Cơ sở dữ liệu quan hệ gồm nhiều bảng có thể liên kết để tổ chức và tìm kiếm dữ liệu.
- Chuẩn hóa giảm dư thừa, tăng tính toàn vẹn và giảm độ phức tạp.
- SQL cho phép truy vấn dữ liệu; `SELECT` chọn cột, `FROM` chọn bảng, `WHERE` đặt điều kiện.
- Khóa chính nhận diện hàng; khóa ngoại liên kết tới khóa chính ở bảng khác.
- Khóa tổng hợp dùng tổ hợp nhiều cột; tổ hợp đó phải duy nhất.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Siêu dữ liệu và ba loại siêu dữ liệu](./03-sieu-du-lieu-va-ba-loai-sieu-du-lieu.md) để tìm hiểu cách dữ liệu được mô tả và phân loại.
