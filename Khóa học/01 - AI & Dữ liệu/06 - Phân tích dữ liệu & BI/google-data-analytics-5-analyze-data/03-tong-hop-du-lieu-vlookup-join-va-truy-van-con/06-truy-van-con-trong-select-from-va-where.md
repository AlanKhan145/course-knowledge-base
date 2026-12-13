---
id: "gda-analyze--23"
title: "Truy vấn con (subquery): đặt trong SELECT, FROM và WHERE"
description: "Giải thích cách truy vấn con cung cấp giá trị, bảng trung gian hoặc điều kiện lọc trong một truy vấn SQL."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "subquery"]
objectives:
  - "Giải thích quan hệ giữa truy vấn ngoài và truy vấn con, cùng thứ tự thực thi cơ bản."
  - "Phân biệt cách đặt truy vấn con trong SELECT, FROM và WHERE."
  - "Vận dụng truy vấn con để tính trung bình, tổng hợp chuyến đi và lọc trạm."
  - "Giải thích vì sao cần chuyển start_station_id sang STRING khi so sánh với station_id."
prerequisites:
  - "Viết truy vấn JOIN: các bước, đặt bí danh và cú pháp tổng quát"
assessment: true
---

# Truy vấn con (subquery): đặt trong SELECT, FROM và WHERE

> [!SUMMARY] Tóm tắt nhanh
> Truy vấn con là một truy vấn SQL nằm bên trong truy vấn khác. Bài học chỉ ra cách dùng nó để tạo giá trị, bảng trung gian hoặc điều kiện lọc, nhờ đó kết hợp nhiều bước xử lý trong một câu truy vấn.

## 1. Tổng quan

Khi phân tích dữ liệu, đôi khi ta cần tính một kết quả trung gian rồi mới dùng kết quả ấy để hoàn thành câu hỏi. Chẳng hạn, muốn biết mỗi trạm có bao nhiêu chuyến xe bắt đầu, ta cần đếm chuyến đi trước rồi ghép kết quả với tên trạm. SQL cho phép đặt truy vấn này bên trong truy vấn khác, thay vì phải chạy từng câu và tự chuyển kết quả. Bài này tiếp nối việc viết JOIN trong SQL và tập trung vào ba vị trí đặt truy vấn con: `SELECT`, `FROM` và `WHERE`.

## 2. Mục tiêu học tập

- [ ] Giải thích quan hệ giữa truy vấn ngoài và truy vấn con, cùng thứ tự thực thi cơ bản.
- [ ] Phân biệt cách đặt truy vấn con trong `SELECT`, `FROM` và `WHERE`.
- [ ] Vận dụng truy vấn con để tính trung bình, tổng hợp chuyến đi và lọc trạm.
- [ ] Giải thích vì sao cần chuyển `start_station_id` sang `STRING` khi so sánh với `station_id`.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Viết truy vấn JOIN: các bước, đặt bí danh và cú pháp tổng quát](./05-viet-truy-van-join-bi-danh-va-cu-phap-tong-quat.md). Cần nhớ `SELECT` chọn cột, `FROM` xác định bảng và `WHERE` lọc hàng. `JOIN` ghép dữ liệu từ các bảng bằng điều kiện tương ứng; kiểu dữ liệu của hai giá trị dùng để so khớp cũng cần tương thích.

## 4. Thử đoán trước

1. Nếu một câu truy vấn chứa truy vấn khác trong dấu ngoặc, phần nào cung cấp kết quả cho phần còn lại?
2. Trong ba ví dụ, vị trí nào dùng truy vấn con để tạo cột trung bình?
3. Vì sao mã trạm trong bảng chuyến đi được chuyển thành chuỗi trước khi nối với bảng trạm?

## 5. Kiến thức cốt lõi

### 5.1. Truy vấn con là gì?

**Subquery** (truy vấn con) là một truy vấn SQL được lồng bên trong một truy vấn lớn hơn. Truy vấn bao quanh được gọi là **outer query** (truy vấn ngoài) hoặc outer `SELECT`; câu truy vấn nằm bên trong là **inner query** (truy vấn trong) hoặc inner `SELECT`.

Có thể hình dung các lớp truy vấn như búp bê Nga **matryoshka**: truy vấn lớn chứa truy vấn nhỏ; truy vấn nhỏ hơn nữa cũng có thể nằm bên trong. Dù có nhiều lớp, toàn bộ vẫn là một câu truy vấn SQL duy nhất.

### 5.2. Truy vấn trong cung cấp gì?

Thông thường, inner query chạy trước. Kết quả của nó được outer query sử dụng. Tùy vị trí đặt, kết quả có thể là một giá trị để đưa vào `SELECT`, một bảng trung gian trong `FROM`, hoặc danh sách giá trị để kiểm tra trong `WHERE`.

```mermaid
flowchart TD
    A["Truy vấn trong chạy trước"] --> B["Tạo giá trị hoặc tập hàng"]
    B --> C["Truy vấn ngoài sử dụng kết quả"]
    C --> D["Trả về kết quả cuối"]
```

### 5.3. Ba vị trí thường dùng

| Vị trí | Kết quả truy vấn con cung cấp | Ví dụ mục đích |
|---|---|---|
| `SELECT` | Một giá trị, thường là kết quả tổng hợp | Thêm mức trung bình vào mỗi hàng trạm |
| `FROM` | Một tập hàng như bảng tạm trong phạm vi truy vấn | Đếm chuyến theo trạm rồi JOIN với bảng trạm |
| `WHERE` | Giá trị hoặc danh sách để kiểm tra điều kiện | Chỉ giữ các trạm có người đăng ký sử dụng |

### 5.4. Kết hợp nhiều logic trong một câu

Truy vấn con cho phép gộp các bước phụ thuộc nhau vào một câu SQL. Outer query có thể dựa trên kết quả của inner query, nên không cần xuất kết quả trung gian để xử lý riêng. Gom logic vào một chỗ có thể giúp quy trình dễ theo dõi và quản lý hơn, nhất là khi từng phần được đặt tên và thụt lề rõ ràng.

### 5.5. Kiểu dữ liệu khi so khớp mã trạm

Trong các ví dụ, `station_id` ở bảng `citibike_stations` là mã dạng chuỗi, còn `start_station_id` từ `citibike_trips` có thể là kiểu số. `CAST(start_station_id AS STRING)` chuyển mã chuyến đi thành chuỗi để cùng kiểu với `station_id` khi so sánh hoặc JOIN. Việc ép kiểu giúp phép so khớp hợp lệ; nó không tự sửa các mã thiếu hoặc sai.

## 6. Giải thích chi tiết

### Truy vấn con trong `SELECT`

Khi đặt một truy vấn trong danh sách cột của `SELECT`, nó có thể tính ra một giá trị bổ sung. Ví dụ đầu tiên tính `AVG(num_bikes_available)` trên toàn bộ bảng trạm xe đạp chia sẻ. Giá trị trung bình ấy được đặt bí danh `avg_num_bikes_available` và xuất hiện cùng từng `station_id` và số xe hiện có của trạm đó. Nhờ vậy, người đọc có thể đối chiếu số xe ở từng trạm với mức trung bình chung.

Truy vấn trung bình này không có điều kiện liên hệ với hàng hiện tại của truy vấn ngoài. Vì thế, nó là một kết quả tổng hợp chung, được đưa vào các hàng trả về. Cách làm này hữu ích khi muốn đặt một mốc so sánh toàn cục bên cạnh từng quan sát.

### Truy vấn con trong `FROM`

Một truy vấn trong `FROM` tạo ra một tập kết quả mà truy vấn ngoài xem như bảng. Ví dụ chia sẻ xe đạp đếm chuyến theo `start_station_id`, rồi gọi tập kết quả ấy là `station_num_trips`. Truy vấn ngoài JOIN tập này với `citibike_stations` để bổ sung tên trạm, sau đó sắp xếp số chuyến giảm dần.

Bên trong, `COUNT(*)` đếm số hàng chuyến đi trong mỗi nhóm. Cùng một biểu thức `CAST(start_station_id AS STRING)` được dùng trong `SELECT` và `GROUP BY`, để nhóm theo mã trạm đã chuyển kiểu. Sau đó khóa chuỗi này được ghép với `station_id`. Bí danh bảng giúp truy vấn ngoài tham chiếu đến kết quả trung gian.

### Truy vấn con trong `WHERE`

Trong ví dụ thứ ba, inner query lấy các mã `start_station_id` của những chuyến mà `usertype = 'Subscriber'`. Outer query giữ các hàng từ bảng trạm khi `station_id IN (...)`, tức mã trạm thuộc danh sách do truy vấn trong trả về. Kết quả là danh sách trạm đã được người đăng ký sử dụng.

Inner query có thể trả về nhiều giá trị ở vị trí này, vì `IN` kiểm tra thành viên trong một danh sách. Truy vấn con trong `SELECT` ở ví dụ trung bình thì có vai trò tạo giá trị cho cột; không nên nhầm hai hình thức sử dụng này với nhau.

> [!TIP] Mẹo
> Đọc từ truy vấn trong cùng ra ngoài. Tự hỏi truy vấn con trả về một giá trị hay nhiều hàng, rồi xác định outer query dùng kết quả đó làm cột, bảng hay điều kiện.

> [!WARNING] Cảnh báo
> Nhiều lớp lồng nhau dễ khiến ta nhầm tên cột, bí danh hoặc điều kiện. Thụt lề mỗi lớp, kiểm tra riêng logic trong cùng, rồi lần lượt kiểm tra cách truy vấn ngoài dùng kết quả.

> [!NOTE] Ghi chú
> Thứ tự inner query chạy trước là mô hình tư duy hữu ích để hiểu phụ thuộc logic. Bộ tối ưu SQL có thể chọn cách thực thi vật lý khác, miễn kết quả đúng theo ngữ nghĩa của câu truy vấn.

## 7. Ví dụ minh họa

Ta lần lượt đọc ba câu truy vấn về hệ thống chia sẻ xe đạp. Tên bảng công khai và cột được giữ theo đúng ví dụ: `bigquery-public-data.new_york.citibike_stations` lưu thông tin trạm, còn `bigquery-public-data.new_york.citibike_trips` lưu chuyến đi.

**Ví dụ 1 — thêm trung bình xe khả dụng vào mỗi trạm.**

```sql
SELECT
  station_id,
  num_bikes_available,
  (SELECT
     AVG(num_bikes_available)
   FROM `bigquery-public-data.new_york.citibike_stations`) AS avg_num_bikes_available
FROM `bigquery-public-data.new_york.citibike_stations`;
```

Bước 1: Truy vấn trong tính trung bình `num_bikes_available` trên bảng trạm. Bước 2: Truy vấn ngoài lấy mã trạm và số xe hiện có. Bước 3: Cột `avg_num_bikes_available` đưa mức trung bình chung vào kết quả để tiện so sánh từng hàng.

**Ví dụ 2 — đếm chuyến xuất phát tại trạm, rồi lấy tên trạm.**

```sql
SELECT
  station_id,
  name,
  number_of_rides AS number_of_rides_starting_at_station
FROM
  (
    SELECT
      CAST(start_station_id AS STRING) AS start_station_id_str,
      COUNT(*) AS number_of_rides
    FROM `bigquery-public-data.new_york.citibike_trips`
    GROUP BY CAST(start_station_id AS STRING)
  ) AS station_num_trips
INNER JOIN `bigquery-public-data.new_york.citibike_stations`
  ON station_id = start_station_id_str
ORDER BY number_of_rides DESC;
```

Bước 1: `CAST` tạo `start_station_id_str` dạng chuỗi. Bước 2: `COUNT(*)` đếm chuyến cho từng mã đã chuyển kiểu, và `GROUP BY` dùng cùng biểu thức đó để lập nhóm. Bước 3: truy vấn ngoài xem kết quả như bảng `station_num_trips` rồi JOIN với bảng trạm bằng hai mã chuỗi tương ứng. Bước 4: kết quả có `station_id`, `name` và số chuyến với tên cột dễ hiểu; `ORDER BY ... DESC` đưa trạm có nhiều chuyến lên trước.

**Ví dụ 3 — tìm trạm đã được người đăng ký sử dụng.**

```sql
SELECT
  station_id,
  name
FROM `bigquery-public-data.new_york.citibike_stations`
WHERE station_id IN
  (
    SELECT
      CAST(start_station_id AS STRING) AS start_station_id_str
    FROM `bigquery-public-data.new_york.citibike_trips`
    WHERE usertype = 'Subscriber'
  );
```

Bước 1: truy vấn trong lọc chuyến có `usertype` bằng `'Subscriber'`. Bước 2: truy vấn trong trả về mã trạm bắt đầu dưới dạng chuỗi. Bước 3: truy vấn ngoài dùng `IN` để chỉ giữ trạm có `station_id` nằm trong tập mã đó. Truy vấn con ở đây cung cấp điều kiện, không tạo thêm cột kết quả.

## 8. Thực hành

Bạn cần danh sách mã và tên các trạm xuất hiện trong chuyến đi của người đăng ký. Hãy viết truy vấn ngoài trên bảng `citibike_stations`, dùng `IN` và truy vấn con trên `citibike_trips`. Lọc `usertype` bằng `'Subscriber'`, đồng thời chuyển `start_station_id` sang `STRING` để so sánh với `station_id`.

- [ ] Chọn `station_id` và `name` trong truy vấn ngoài.
- [ ] Đặt truy vấn con trong `WHERE station_id IN (...)`.
- [ ] Lọc đúng `usertype` và ép kiểu mã trạm.
- [ ] Kiểm tra bảng, tên cột và dấu ngoặc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```sql
SELECT
  station_id,
  name
FROM `bigquery-public-data.new_york.citibike_stations`
WHERE station_id IN
  (
    SELECT
      CAST(start_station_id AS STRING) AS start_station_id_str
    FROM `bigquery-public-data.new_york.citibike_trips`
    WHERE usertype = 'Subscriber'
  );
```

Truy vấn trong tạo danh sách mã trạm bắt đầu của chuyến do người đăng ký thực hiện. Truy vấn ngoài lọc bảng trạm theo danh sách ấy.

</details>

## 9. Những lỗi thường gặp

- **Nhầm truy vấn con với một câu truy vấn độc lập** — truy vấn con nằm trong câu lớn và kết quả được truy vấn ngoài sử dụng.
- **Nhầm `SELECT` với `FROM`** — trong ví dụ, `SELECT` thêm một giá trị trung bình; `FROM` đưa tập hàng tổng hợp vào như một bảng trung gian.
- **Nhầm `IN` với phép nối** — `IN` lọc theo việc giá trị có thuộc tập kết quả hay không; `JOIN` kết hợp cột từ các tập dữ liệu.
- **Nhầm mã số với mã chuỗi** — ép `start_station_id` thành `STRING` giúp khớp kiểu với `station_id`; nếu bỏ qua, điều kiện so sánh hoặc nối có thể không hợp lệ.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích truy vấn con bằng phép so sánh với búp bê Nga lồng nhau.
2. Mô tả kết quả của inner query được outer query sử dụng như thế nào.
3. Phân biệt vai trò của subquery trong `SELECT`, `FROM` và `WHERE`.
4. Giải thích vì sao ví dụ đếm chuyến dùng `CAST(start_station_id AS STRING)`.

## 11. Câu hỏi ôn tập

### Câu 1

Truy vấn con là gì?

A. Một truy vấn SQL nằm bên trong truy vấn lớn hơn  
B. Một bảng lưu kết quả vĩnh viễn  
C. Một lệnh chỉ dùng để sắp xếp dữ liệu  
D. Một loại khóa ngoại  

**Đáp án:** A. **Giải thích:** Truy vấn con được lồng trong truy vấn ngoài. B nói về bảng lưu trữ; C chỉ mô tả một mục đích của `ORDER BY`; D là một khái niệm quan hệ bảng.

### Câu 2

Theo mô hình tư duy cơ bản, phần nào được thực thi trước?

A. `ORDER BY` của truy vấn ngoài  
B. Truy vấn trong cùng  
C. `SELECT` của truy vấn ngoài luôn luôn  
D. Không phần nào có thể chạy trước phần khác  

**Đáp án:** B. **Giải thích:** Truy vấn trong cùng tạo kết quả mà lớp bên ngoài cần dùng. Bộ tối ưu có thể thay đổi kế hoạch thực thi vật lý nhưng phải giữ nguyên ngữ nghĩa.

### Câu 3

Trong ví dụ tính trung bình xe hiện có, truy vấn con đặt ở đâu?

A. Trong `WHERE`  
B. Trong `GROUP BY`  
C. Trong danh sách cột của `SELECT`  
D. Trong `ORDER BY`  

**Đáp án:** C. **Giải thích:** Truy vấn trung bình được chọn như một cột có bí danh `avg_num_bikes_available`. Các vị trí còn lại không phải nơi đặt truy vấn con trong ví dụ đó.

### Câu 4

Truy vấn con trong `FROM` ở ví dụ đếm chuyến đóng vai trò gì?

A. Điều kiện để lọc loại người dùng  
B. Một giá trị trung bình chung  
C. Một lệnh tạo bảng lưu lâu dài  
D. Một tập hàng được truy vấn ngoài dùng như bảng  

**Đáp án:** D. **Giải thích:** Truy vấn tổng hợp được đặt bí danh `station_num_trips` rồi JOIN với bảng trạm. Nó không tạo bảng lưu lâu dài.

### Câu 5

Chọn tất cả phát biểu đúng về `CAST(start_station_id AS STRING)` trong ví dụ JOIN. (chọn nhiều)

A. Chuyển mã trạm bắt đầu thành chuỗi  
B. Đếm số chuyến đi  
C. Giúp kiểu mã phù hợp với `station_id` khi so khớp  
D. Thay thế điều kiện JOIN  

**Đáp án:** A, C. **Giải thích:** `CAST` chuyển kiểu và giúp hai khóa tương thích khi so sánh. `COUNT(*)` mới đếm chuyến; điều kiện `ON` vẫn cần để ghép hai bảng.

### Câu 6

Đúng hay sai: mọi truy vấn con chỉ được phép trả về đúng một giá trị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Truy vấn con trong `WHERE ... IN (...)` có thể trả về nhiều mã. Một truy vấn con ở vị trí tạo một giá trị trong `SELECT` cần phù hợp với ngữ cảnh một giá trị.

### Câu 7

Trong ví dụ lọc trạm của người đăng ký, `IN` kiểm tra điều gì?

A. Tên trạm có dài hơn mã trạm không  
B. Số chuyến có bằng số xe khả dụng không  
C. `station_id` có thuộc tập mã do truy vấn con trả về không  
D. Trạm có đứng đầu sau khi sắp xếp không  

**Đáp án:** C. **Giải thích:** Truy vấn trong trả về mã trạm bắt đầu của chuyến do Subscriber thực hiện; `IN` giữ lại các trạm có mã nằm trong tập đó.

### Câu 8

Nêu mối quan hệ giữa truy vấn trong và truy vấn ngoài, đồng thời cho biết vì sao truy vấn con hữu ích.

**Đáp án:** Truy vấn trong tạo kết quả trung gian, còn truy vấn ngoài sử dụng kết quả ấy để tạo cột, tập hàng hoặc điều kiện lọc. Cách lồng truy vấn giúp kết hợp nhiều bước logic trong một câu SQL để dễ quản lý tại một nơi.

## 12. Tóm tắt kiến thức

- Truy vấn con là truy vấn SQL nằm bên trong một truy vấn lớn hơn; các lớp hợp thành một câu truy vấn.
- Truy vấn trong cùng cung cấp kết quả mà truy vấn ngoài sử dụng.
- Đặt subquery trong `SELECT` để đưa giá trị vào cột, trong `FROM` để dùng tập hàng như bảng, hoặc trong `WHERE` để lọc.
- `CAST(start_station_id AS STRING)` giúp mã trạm cùng kiểu với `station_id` khi JOIN hoặc so sánh.
- Viết thụt lề rõ ràng và kiểm tra từng lớp để tránh nhầm lẫn trong truy vấn lồng nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [HAVING, CASE và bài toán phân tích kho hàng](./07-having-case-va-bai-toan-phan-tich-kho-hang.md) để mở rộng cách lọc và phân loại kết quả tổng hợp trong SQL.
