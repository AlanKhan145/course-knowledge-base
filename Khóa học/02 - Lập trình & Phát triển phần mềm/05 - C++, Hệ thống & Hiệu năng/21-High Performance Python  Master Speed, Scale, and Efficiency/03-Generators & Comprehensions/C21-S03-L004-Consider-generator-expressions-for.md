# Consider generator expressions for large comprehensions

**Khóa học:** High Performance Python: Master Speed, Scale, and Efficiency  
**Module 03:** Generators & Comprehensions  
**Thứ tự:** Bài 004 · **Loại mục Udemy:** VIDEO_LECTURE · **Thời lượng metadata:** 5.9 phút  
**Trang khóa học:** https://www.udemy.com/course/writing-high-performance-python  

> **Phạm vi:** Tên bài trùng với *Effective Python* (Brett Slatkin), bản 3, Item 44 "Consider Generator Expressions for Large List Comprehensions". Ghi chú này viết lại bằng lời của người học, dựa trên code ví dụ chính thức của sách (repo `bslatkin/effectivepython`, Apache 2.0). Số đo bộ nhớ là của Python 3.14.6, chạy lại ngày 2026-12-30. Đây không phải bản chép lời video hay trích sách.

## 1. Tóm tắt

List comprehension `[...]` tạo ngay một list mới chứa mọi phần tử. Với đầu vào lớn hoặc vô hạn, như file rất lớn hay socket, cách này tốn nhiều RAM và có thể làm chương trình sập. Generator expression `(...)` có cú pháp gần như y hệt nhưng trả về iterator, mỗi lần chỉ tính một phần tử. Các generator expression còn nối được với nhau thành dây chuyền xử lý mà vẫn ít tốn bộ nhớ.

## 2. Mục tiêu học tập

1. Viết generator expression thay cho list comprehension.
2. Giải thích khác biệt về bộ nhớ giữa hai cách.
3. Nối nhiều generator expression thành dây chuyền xử lý.
4. Biết bẫy: iterator có trạng thái và chỉ dùng được một lần.

## 3. Kiến thức cốt lõi

- `[f(x) for x in data]` tính hết ngay, kết quả là một `list` có đủ `len(data)` phần tử.
- `(f(x) for x in data)` không tính gì cho tới khi có `next()` hoặc vòng `for`. Kết quả là một `generator`.
- Khi truyền làm đối số duy nhất cho hàm thì bỏ được cặp ngoặc thừa: `sum(x * x for x in data)`.
- **Nối dây chuyền:** generator expression này có thể lấy đầu vào từ một generator expression khác. Mỗi lần `next()` ở đầu ra, cả dây chuyền chỉ đi thêm đúng một bước.

## 4. Ví dụ thực hành

Code ví dụ chính thức (`example_code/item_044.py`, © Brett Slatkin, Pearson Education, Apache 2.0).

List comprehension đọc độ dài từng dòng. File càng lớn, list càng lớn:

```python
value = [len(x) for x in open("my_file.txt")]
print(value)   # [100, 57, 15, 1, 12, 75, 5, 86, 89, 11]
```

Generator expression, chưa đọc dòng nào cho tới khi được hỏi:

```python
it = (len(x) for x in open("my_file.txt"))
print(it)          # <generator object <genexpr> at 0x...>
print(next(it))    # 100
print(next(it))    # 57
```

Nối hai generator expression. Mỗi `next(roots)` chỉ kéo thêm một dòng từ file:

```python
roots = ((x, x**0.5) for x in it)
print(next(roots))   # (15, 3.872983346207417)
```

**Tự đo** mức đỉnh bộ nhớ khi tính tổng bình phương 1 triệu số:

```text
sum([x*x for x in range(N)])             peak   38.57 MB
sum(x*x for x in range(N))               peak    0.00 MB
```

Bản list phải tạo cả triệu số rồi mới cộng. Bản generator cộng dần từng số.

## 5. Lỗi thường gặp

- **Dùng lại iterator đã cạn:** ở ví dụ trên, `roots` lấy dữ liệu từ `it`. Nếu đã gọi `next(it)` vài lần trước đó, `roots` bắt đầu từ chỗ `it` đang đứng (vì vậy kết quả là 15, không phải 100). Iterator có trạng thái, nên không dùng chung một iterator cho hai việc.
- **Bọc ngay bằng `list(...)`:** làm vậy là quay lại tốn bộ nhớ như list comprehension.
- **Cần duyệt nhiều lần:** generator expression chỉ duyệt được một lần. Cần nhiều lần thì giữ dữ liệu trong container (xem bài "Be defensive").
- **File mở bên trong generator:** chỉ đóng khi generator chạy hết. Với code lâu dài, nên mở bằng `with` rồi tạo generator bên trong khối đó.

## 6. Câu hỏi ôn tập

### Câu 1

Kiểu của `(len(x) for x in open("f.txt"))` là gì?

A. `list`  
B. `tuple`  
C. `generator`  
D. `set`  

**Đáp án:** C. **Giải thích:** Ngoặc tròn quanh một comprehension tạo ra generator expression, không tạo tuple.

### Câu 2

Vì sao `sum(x * x for x in range(10**6))` có mức đỉnh bộ nhớ gần 0?

A. Python tự tối ưu `range`  
B. Mỗi số được tính, cộng vào tổng rồi bỏ đi, không có list trung gian  
C. `sum` chạy trên GPU  
D. Số nguyên nhỏ được cache  

**Đáp án:** B. **Giải thích:** Không có list một triệu phần tử nào được tạo ra.

### Câu 3

`roots = ((x, x**0.5) for x in it)`. Gọi `next(roots)` thì điều gì xảy ra với `it`?

A. `it` được duyệt hết  
B. `it` tiến thêm đúng một phần tử  
C. `it` không bị ảnh hưởng  
D. `it` bị đặt lại về đầu  

**Đáp án:** B. **Giải thích:** Dây chuyền generator kéo dữ liệu từng bước một, theo yêu cầu.

## 7. Tổng kết

Khi đầu vào có thể lớn, dùng `( ... )` thay cho `[ ... ]`. Kết quả vẫn đúng như vậy nhưng bộ nhớ giữ ổn định, và có thể nối nhiều bước xử lý mà không tạo list trung gian. Nhớ rằng mỗi iterator chỉ dùng được một lần.

## Nguồn

- Code ví dụ chính thức của *Effective Python* bản 3, Item 44: https://github.com/bslatkin/effectivepython/blob/main/example_code/item_044.py (Apache 2.0)
- Tài liệu Python, generator expression: https://docs.python.org/3/reference/expressions.html#generator-expressions
- Trang sách: https://effectivepython.com
