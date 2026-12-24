---
id: "pyai--09"
title: "Comprehension, iterator và generator"
description: "Bạn sẽ vận dụng comprehension, iterator và generator để biến đổi dữ liệu rõ ràng và tiết kiệm bộ nhớ."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "comprehension", "generator"]
objectives:
  - "Giải thích iterable, iterator và generator bằng ví dụ Python."
  - "So sánh list, dict và set comprehension với vòng lặp thông thường."
  - "Vận dụng điều kiện để lọc và biến đổi dữ liệu."
  - "Tạo generator để xử lý dữ liệu tuần tự, hạn chế lưu dữ liệu trung gian."
prerequisites:
  - "Khai báo hàm, tham số, phạm vi biến, lambda và phân khúc khách hàng"
assessment: true
---

# Comprehension, iterator và generator

> [!SUMMARY] Tóm tắt nhanh
> Comprehension giúp lọc và biến đổi dữ liệu cô đọng; iterator và generator giúp xử lý dữ liệu lần lượt. Đây là công cụ hữu ích khi chuẩn bị dữ liệu cho phân tích và AI.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài trước, bạn đã dùng hàm để gom logic và lambda cho biểu thức ngắn. Khi cần biến đổi từng phần tử, vòng lặp vẫn phù hợp nhưng có thể dài nếu chỉ tạo cấu trúc mới. Python cung cấp comprehension để viết phép tạo và lọc dữ liệu cô đọng. Với dữ liệu lớn hoặc đến liên tục, iterator và generator cho phép xử lý lần lượt thay vì tạo trước toàn bộ kết quả.

## 2. Mục tiêu học tập

- [ ] Giải thích iterable, iterator và generator bằng ví dụ Python.
- [ ] So sánh list, dict và set comprehension với vòng lặp thông thường.
- [ ] Vận dụng điều kiện để lọc và biến đổi dữ liệu.
- [ ] Tạo generator để xử lý dữ liệu tuần tự, hạn chế lưu dữ liệu trung gian.

## 3. Kiến thức cần chuẩn bị

Đọc [Khai báo hàm, tham số, phạm vi biến, lambda và phân khúc khách hàng](./02-khai-bao-ham-tham-so-pham-vi-bien-lambda-va-phan.md). Hai ý cần nhớ: vòng lặp `for` lấy từng phần tử; hàm có thể nhận dữ liệu và trả kết quả. List, dict và set là cấu trúc dữ liệu đã học trong phần nền tảng.

## 4. Thử đoán trước

1. Có thể gộp bước lọc và bình phương các số chẵn trong danh sách như thế nào?
2. Vì sao một đối tượng duyệt được bằng `for` nhưng không gọi `next()` trực tiếp được?
3. Khi tệp có rất nhiều dòng, tạo danh sách tất cả dòng gây bất tiện gì?

## 5. Kiến thức cốt lõi

### 5.1. Comprehension tạo cấu trúc dữ liệu

**Comprehension** (cú pháp tạo cấu trúc dữ liệu ngắn gọn) kết hợp biểu thức, vòng lặp và tùy chọn điều kiện. List comprehension có dạng `[biểu_thức for biến in iterable if điều_kiện]`.

Giả sử điểm là `[45, 72, 88, 60]`. Ta giữ điểm từ 60 trở lên rồi đổi thành tỉ lệ:

```python
scores = [45, 72, 88, 60]
ratios = [score / 100 for score in scores if score >= 60]
```

Phần `for` duyệt từng điểm, `if` lọc, biểu thức trước `for` tạo giá trị mới. Ngưỡng chỉ là điều kiện minh họa. Dict và set cũng có comprehension:

```python
prices = {"tea": 30, "coffee": 55, "juice": 40}
discounted = {name: price * 0.9 for name, price in prices.items()}
unique_lengths = {len(name) for name in prices}
```

Dict comprehension tạo cặp khóa-giá trị. Set comprehension loại giá trị trùng và không đảm bảo thứ tự.

### 5.2. Lọc và rẽ nhánh

Điều kiện lọc đặt sau `for`. Nếu mỗi phần tử cần tạo một trong hai đầu ra, đặt biểu thức điều kiện ở phần biểu thức:

```python
labels = ["đạt" if score >= 60 else "cần xem lại"
          for score in scores]
```

Ở đây mọi điểm đều tạo nhãn; điều kiện không loại phần tử. Phân biệt vị trí giúp tránh nhầm giữa lọc và chọn giá trị. Nhiều vòng lặp có thể lồng, nhưng nếu khó theo dõi thì vòng lặp thường rõ hơn.

### 5.3. Iterable và iterator

**Iterable** (đối tượng có thể duyệt) cung cấp các phần tử lần lượt, ví dụ list, tuple, chuỗi hoặc đối tượng tệp. **Iterator** (bộ lặp) theo dõi trạng thái; mỗi lần gọi `next()`, nó trả phần tử tiếp. Khi hết, iterator báo `StopIteration`; vòng `for` tự xử lý tín hiệu kết thúc.

| Đặc điểm | Iterable | Iterator |
|---|---|---|
| Vai trò | Cho phép bắt đầu một lượt duyệt | Theo dõi vị trí, cấp phần tử kế |
| Cách dùng | Đưa vào vòng `for` | Dùng `next()` hoặc `for` |
| Duyệt lại | Thường tạo iterator mới được | Thường đã tiêu thụ thì không quay đầu |

```mermaid
flowchart LR
    A["Iterable"] --> B["Tạo iterator"]
    B --> C["Lấy phần tử kế tiếp"]
    C --> D["Xử lý phần tử"]
    D --> C
    C --> E["Hết dữ liệu"]
```

List là iterable nhưng không phải iterator. Gọi `iter(my_list)` để lấy iterator rồi dùng `next()`.

### 5.4. Generator và yield

**Generator** (bộ sinh) là iterator tạo giá trị theo nhu cầu. Hàm có từ khóa **yield** (tạm trả giá trị và giữ trạng thái) trở thành generator function. Mỗi lần lấy giá trị kế, hàm chạy tiếp từ điểm dừng.

```python
def positive_values(values):
    for value in values:
        if value > 0:
            yield value
```

Gọi `positive_values(data)` trả generator, chưa chạy hết để tạo list. Việc duyệt mới thực thi hàm lần lượt. Generator thường chỉ đi một lượt; muốn duyệt lại thì tạo generator mới từ đầu vào.

### 5.5. Chọn cách duyệt

| Cách làm | Khi phù hợp | Lưu ý |
|---|---|---|
| Vòng `for` | Nhiều bước, nhánh hoặc cập nhật trạng thái | Dễ kiểm tra từng bước |
| List comprehension | Tạo list bằng quy tắc gọn | Lưu toàn bộ kết quả |
| Dict/set comprehension | Tạo ánh xạ hoặc tập giá trị duy nhất | Set bỏ trùng |
| Generator | Tiêu thụ tuần tự, trì hoãn kết quả | Thường chỉ duyệt một lượt |

## 6. Giải thích chi tiết

Duyệt hiệu quả không chỉ là viết ít dòng. Nếu cần truy cập lại nhiều lần, sắp xếp hoặc dùng chỉ số, list đã tạo sẵn thường tiện. Nếu chỉ chuyển từng dòng thành giá trị rồi cộng dồn, generator có thể tránh lưu danh sách trung gian.

Giả sử tệp có nhiều dòng giao dịch. Quy trình có thể đọc dòng, chuyển thành bản ghi, lọc bản ghi hợp lệ rồi cộng dồn. Generator nối được các bước này. Bộ nhớ chủ yếu dành cho trạng thái hiện tại và kết quả tích lũy, nhưng generator không đảm bảo chương trình nhanh hơn. Chi phí tính toán, đọc dữ liệu và thuật toán vẫn quan trọng.

> [!TIP] Đọc theo dòng
> Lặp trực tiếp qua đối tượng tệp thường xử lý từng dòng. Tránh gọi `readlines()` nếu không cần giữ tất cả dòng cùng lúc.

> [!WARNING] Iterator đã cạn
> Iterator và generator thường không tự quay về đầu. Muốn duyệt lại, tạo iterator mới từ iterable ban đầu hoặc lưu kết quả thành list nếu kích thước cho phép.

Generator expression dùng ngoặc tròn:

```python
values = [2, 3, 4, 5]
squares = (value * value for value in values if value % 2 == 0)
total = sum(squares)
```

`sum` tiêu thụ `squares`; sau khi hết, generator không phát lại phần tử. Generator trì hoãn tạo phần tử, nhưng không tiết kiệm bộ nhớ nếu ta vẫn giữ mọi kết quả vào list. Cần xem toàn bộ cách tiêu thụ dữ liệu.

> [!NOTE] Độ phức tạp
> Comprehension nhiều tầng có thể khó đọc. Tách thành vòng lặp có tên bước nếu người đọc phải suy ngược nhiều điều kiện.

## 7. Ví dụ minh họa

Giả sử cửa hàng muốn giảm giá 10% cho sản phẩm có giá từ 50 trở lên.

1. Đầu vào là dict tên và giá.
2. Duyệt cặp tên-giá bằng `.items()`.
3. Lọc giá đạt điều kiện.
4. Tạo dict mới với giá nhân 0.9.

```python
prices = {"sổ": 30, "bút": 55, "balo": 120}
sale_prices = {
    name: price * 0.9
    for name, price in prices.items()
    if price >= 50
}
```

Tính tay, bút có giá sau giảm 49.5, balo là 108; sổ bị loại. Khi cần xử lý tuần tự, có thể viết generator:

```python
def sale_items(items):
    for name, price in items:
        if price >= 50:
            yield name, price * 0.9

for name, sale_price in sale_items(prices.items()):
    print(name, sale_price)
```

Generator không tạo dict hoàn chỉnh. Dùng dict comprehension nếu cần tra cứu lại; dùng generator nếu xử lý từng cặp.

## 8. Thực hành

Đề bài: Cho `measurements = [12, -3, 8, 0, 5]`. Tạo list bình phương số dương, set chứa số dương duy nhất và generator phát số dương theo thứ tự. Tính tổng giá trị generator.

- [ ] Viết list comprehension lọc số dương.
- [ ] Viết set comprehension.
- [ ] Viết generator expression và dùng `sum`.
- [ ] Nêu khác biệt giữa list và generator.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
measurements = [12, -3, 8, 0, 5]
positive_squares = [x * x for x in measurements if x > 0]
positive_unique = {x for x in measurements if x > 0}
positive_stream = (x for x in measurements if x > 0)
positive_total = sum(positive_stream)
```

List lưu bình phương; set lưu số dương không trùng; generator phát số dương khi tiêu thụ. Tổng tính tay là 25.

</details>

## 9. Những lỗi thường gặp

- **Nhầm iterable với iterator** — list duyệt được nhưng `next(list)` không hợp lệ; gọi `iter(list)` trước.
- **Nhầm điều kiện lọc với biểu thức điều kiện** — `if` sau `for` loại phần tử; `a if điều_kiện else b` chọn đầu ra.
- **Nhầm generator với list** — generator chưa lưu sẵn mọi kết quả và thường chỉ duyệt một lượt.
- **Nhầm comprehension luôn dễ đọc** — nhiều tầng phức tạp thì vòng lặp tường minh hơn.

## 10. Giải thích bằng lời của bạn

1. Iterable là gì? Nêu ví dụ.
2. Iterator khác list ở điểm nào?
3. Khi nào chọn list comprehension thay vì generator?
4. Vì sao generator hữu ích với luồng lớn nhưng vẫn cần cân nhắc cách tiêu thụ?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Python, `[x * 2 for x in values if x > 0]` làm gì?

A. Nhân đôi mọi phần tử rồi xóa list ban đầu  
B. Lấy phần tử dương, nhân đôi và tạo list mới  
C. Tạo iterator có thể quay lại đầu tự động  
D. Sắp xếp phần tử dương tăng dần  

**Đáp án:** B. **Giải thích:** Điều kiện giữ số dương và biểu thức tạo giá trị gấp đôi; các lựa chọn khác không phải thao tác của cú pháp này.

### Câu 2

Cú pháp nào tạo set comprehension lấy độ dài mỗi tên trong `names`?

A. `(len(name) for name in names)`  
B. `{name: len(name) for name in names}`  
C. `[len(name) for name in names]`  
D. `{len(name) for name in names}`  

**Đáp án:** D. **Giải thích:** Ngoặc nhọn với biểu thức đơn tạo set; A là generator, B là dict, C là list.

### Câu 3

Cách nào lấy iterator từ list `items`?

A. `iter(items)`  
B. `next(items)`  
C. `yield(items)`  
D. `items.iterator()`  

**Đáp án:** A. **Giải thích:** Hàm dựng sẵn `iter` tạo iterator từ iterable; các cách khác không đúng với list.

### Câu 4

Điều gì xảy ra khi gọi `next()` sau khi iterator đã hết?

A. Iterator quay về phần tử đầu  
B. Iterator thêm phần tử rỗng  
C. Python phát sinh `StopIteration`  
D. Iterator chuyển thành list  

**Đáp án:** C. **Giải thích:** `StopIteration` báo iterator đã hết; vòng `for` tự xử lý tín hiệu này.

### Câu 5

Giả sử cần lọc từng dòng từ luồng dài, chuyển thành giá trị rồi cộng dồn ngay. Cách nào thường tránh list trung gian?

A. Sao chép dòng vào hai list  
B. Dùng generator phát từng giá trị  
C. Chuyển mọi giá trị thành tuple trước  
D. Sắp xếp toàn bộ luồng trước  

**Đáp án:** B. **Giải thích:** Generator phát theo nhu cầu; lựa chọn khác giữ hoặc tổ chức toàn bộ dữ liệu trước.

### Câu 6

Đúng hay sai: Comprehension luôn nhanh và dễ đọc hơn vòng `for`, kể cả khi có nhiều nhánh lồng nhau. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Comprehension hợp với quy tắc ngắn; logic lồng nhau có thể khó đọc và vòng lặp rõ hơn.

### Câu 7

Chọn nhiều nhận định đúng về generator trong Python (chọn nhiều).

A. Generator thường chỉ tiêu thụ tuần tự một lượt  
B. Generator expression dùng ngoặc vuông để trì hoãn tạo list  
C. Hàm có `yield` trả giá trị qua từng lần tiếp tục chạy  
D. Generator luôn làm toàn bộ chương trình nhanh hơn  

**Đáp án:** A, C. **Giải thích:** Generator thường một lượt và `yield` tạm dừng để phát giá trị; ngoặc vuông tạo list, còn tốc độ tùy bài toán.

### Câu 8

Vì sao có thể chọn list comprehension cho tập nhỏ nhưng generator cho luồng lớn xử lý tuần tự?  
**Đáp án:** List comprehension tạo và giữ toàn bộ kết quả, thuận tiện khi cần truy cập lại. Generator phát từng giá trị khi cần, nên tránh lưu toàn bộ kết quả trung gian cùng lúc.

## 12. Tóm tắt kiến thức

- Comprehension gộp biểu thức tạo dữ liệu, vòng lặp và điều kiện lọc.
- List, dict và set comprehension tạo list, ánh xạ và tập giá trị duy nhất.
- Iterable có thể cung cấp lượt duyệt; iterator theo dõi trạng thái và trả phần tử kế.
- Generator phát giá trị theo nhu cầu; hàm dùng `yield` giữ trạng thái giữa các lần chạy.
- Chọn list để lưu và dùng lại; chọn generator để xử lý tuần tự, hạn chế dữ liệu trung gian.

## 13. Tài liệu tham khảo

- Lập trình Python cho trí tuệ nhân tạo
- Python Language Reference: Expressions
- Python Language Reference: The yield statement
- Iterator Types

## 14. Bài học tiếp theo

[Xử lý tệp và ngoại lệ](./04-xu-ly-tep-va-ngoai-le.md) giúp bạn đọc ghi dữ liệu, thường là đầu vào của quy trình xử lý tuần tự.
