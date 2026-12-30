# Learn to Use tracemalloc to understand memory usage and leaks

**Khóa học:** High Performance Python: Master Speed, Scale, and Efficiency  
**Module 07:** Learn How To Make Your Programs Robust  
**Thứ tự:** Bài 006 · **Loại mục Udemy:** VIDEO_LECTURE · **Thời lượng metadata:** 8.4 phút  
**Trang khóa học:** https://www.udemy.com/course/writing-high-performance-python  

> **Phạm vi:** Tên bài trùng với *Effective Python* (Brett Slatkin), bản 3, Item 115 "Use tracemalloc to Understand Memory Usage and Leaks". Ghi chú này viết lại bằng lời của người học, dựa trên code ví dụ chính thức của sách (repo `bslatkin/effectivepython`, Apache 2.0) và tài liệu Python. Kết quả chạy bên dưới là của Python 3.14.6, chạy lại ngày 2026-12-30. Đây không phải bản chép lời video hay trích sách.

## 1. Tóm tắt

Python tự quản lý bộ nhớ bằng đếm tham chiếu và bộ gom rác vòng (cycle GC). Dù vậy, chương trình vẫn có thể tốn RAM hoặc rò rỉ khi còn tham chiếu giữ object lại: cache không giới hạn, list toàn cục, closure... Module `tracemalloc` ghi lại **dòng code nào đã cấp phát** mỗi khối bộ nhớ. So sánh hai snapshot cho thấy dòng nào làm bộ nhớ tăng nhiều nhất, kèm cả stack dẫn tới dòng đó.

## 2. Mục tiêu học tập

1. Giải thích vì sao `gc.get_objects()` chưa đủ để tìm rò rỉ.
2. Dùng `tracemalloc.start()`, `take_snapshot()` và `compare_to()` để tìm dòng code tốn bộ nhớ.
3. Đọc kết quả nhóm theo `"lineno"` và theo `"traceback"`.
4. Biết giới hạn: tracemalloc chỉ thấy bộ nhớ do Python cấp phát.

## 3. Kiến thức cốt lõi

**Cách thứ nhất: `gc.get_objects()`.** Hàm này trả về mọi object mà GC đang theo dõi. Đếm trước và sau một đoạn code cho biết số object tăng bao nhiêu, nhưng không cho biết object được tạo ở đâu. Danh sách trả về cũng rất dài, khó lần ra nguồn gốc.

**Cách thứ hai: `tracemalloc`.**

- `tracemalloc.start(n)` bắt đầu ghi, mỗi khối nhớ lưu tối đa `n` frame của stack (mặc định là 1). Lưu nhiều frame thì thấy được đường gọi dài hơn nhưng tốn thêm RAM và CPU.
- `tracemalloc.take_snapshot()` chụp toàn bộ khối nhớ đang sống tại thời điểm đó.
- `snapshot2.compare_to(snapshot1, key)` trả về danh sách `StatisticDiff`, sắp theo mức tăng giảm dần:
  - `"lineno"`: gom theo từng dòng code cấp phát.
  - `"filename"`: gom theo file.
  - `"traceback"`: gom theo cả stack, cho biết dòng nào gọi tới dòng cấp phát.
- `tracemalloc.get_traced_memory()` trả về `(hiện tại, đỉnh)` tính bằng byte. Tiện để đo nhanh mức đỉnh của một đoạn code.

**Quy trình tìm rò rỉ:** bật tracemalloc càng sớm càng tốt, chụp snapshot trước, chạy đoạn nghi ngờ (lặp nhiều lần nếu rò rỉ tích dần), chụp snapshot sau, rồi xem dòng nào tăng mãi.

## 4. Ví dụ thực hành

Đoạn code "phung phí bộ nhớ" trong code ví dụ của sách (`example_code/item_115/tracemalloc/waste_memory.py`, © Brett Slatkin, Pearson Education, Apache 2.0):

```python
import os

class MyObject:
    def __init__(self):
        self.data = os.urandom(100)

def get_data():
    values = []
    for _ in range(100):
        obj = MyObject()
        values.append(obj)
    return values

def run():
    deep_values = []
    for _ in range(100):
        deep_values.append(get_data())
    return deep_values
```

**Bước 1, chỉ đếm object** (`using_gc.py`): số object tăng từ khoảng 9 nghìn lên khoảng 39 nghìn, nhưng không biết chúng từ đâu ra.

**Bước 2, tìm dòng tốn nhất** (`top_n.py`):

```python
import tracemalloc

tracemalloc.start(10)                      # độ sâu stack cần lưu
time1 = tracemalloc.take_snapshot()        # snapshot trước

import waste_memory

x = waste_memory.run()                     # đoạn code cần kiểm tra
time2 = tracemalloc.take_snapshot()        # snapshot sau

stats = time2.compare_to(time1, "lineno")  # so sánh hai snapshot
for stat in stats[:3]:
    print(stat)
```

Kết quả khi chạy lại:

```text
waste_memory.py:5: size=1299 KiB (+1299 KiB), count=10000 (+10000), average=133 B
waste_memory.py:10: size=869 KiB (+869 KiB), count=10100 (+10100), average=88 B
<frozen importlib._bootstrap>:491: size=3326 B (+3326 B), count=42 (+42), average=79 B
```

Dòng 5 (`os.urandom(100)`) tạo 10.000 khối, khoảng 1,3 MB. Dòng 10 (`MyObject()`) tạo phần thân object.

**Bước 3, xem cả đường gọi** (`with_trace.py`):

```python
stats = time2.compare_to(time1, "traceback")
top = stats[0]
print("Biggest offender is:")
print("\n".join(top.traceback.format()))
```

```text
  File "demo_trace.py", line 7
    x = waste_memory.run()
  File "waste_memory.py", line 16
    deep_values.append(get_data())
  File "waste_memory.py", line 10
    values.append(MyObject())
  File "waste_memory.py", line 5
    self.data = os.urandom(100)
```

Nhóm theo `"traceback"` cho thấy ai đã gọi tới dòng cấp phát. Thông tin này rất cần khi dòng cấp phát nằm trong thư viện dùng chung, vì lúc đó chỉ biết dòng đó thì chưa đủ.

## 5. Lỗi thường gặp và giới hạn

- **Bật tracemalloc quá muộn:** các khối cấp phát trước `start()` không được ghi.
- **Chụp snapshot lúc đang xử lý dở:** dữ liệu của request đang chạy trông giống rò rỉ. Nên gọi `gc.collect()`, đợi lúc rảnh rồi mới so sánh.
- **Chỉ chạy một vòng:** cache có giới hạn cũng tăng ở vòng đầu. Rò rỉ thật là thứ cứ tăng mãi qua nhiều vòng.
- **Quên chi phí:** `start(25)` lưu 25 frame cho mỗi khối, làm chậm chương trình và tốn RAM. Chỉ nên bật khi chẩn đoán.
- **Không thấy bộ nhớ ngoài Python:** tracemalloc không theo dõi phần do thư viện C (NumPy, Pillow...) tự cấp phát. Nó cũng không thấy phần bộ nhớ đã giải phóng mà bộ cấp phát vẫn giữ lại (phân mảnh). Vì vậy có thể gặp trường hợp heap theo tracemalloc đứng yên trong khi RSS của process vẫn tăng. Khi đó thủ phạm là bộ cấp phát, không phải code Python. Hãy so tracemalloc với RSS (`/proc/self/status`) trước khi kết luận có rò rỉ.

## 6. Câu hỏi ôn tập

### Câu 1

`gc.get_objects()` thiếu thông tin gì so với tracemalloc?

A. Số lượng object đang sống  
B. Nơi (dòng code, stack) đã tạo ra object  
C. Kiểu của object  
D. Danh sách object do GC theo dõi  

**Đáp án:** B. **Giải thích:** GC chỉ biết object nào đang sống. tracemalloc lưu cả traceback của lúc cấp phát.

### Câu 2

Muốn biết hàm nào gọi tới dòng cấp phát nhiều nhất, nên dùng tham số nào cho `compare_to`?

A. `"filename"`  
B. `"lineno"`  
C. `"traceback"`  
D. `"size"`  

**Đáp án:** C. **Giải thích:** `"traceback"` gom theo cả stack (tối đa số frame đã đặt ở `start(n)`).

### Câu 3

Heap theo tracemalloc gần như không đổi qua nhiều giờ, nhưng RSS của process tăng đều. Kết luận nào hợp lý nhất?

A. Chắc chắn có rò rỉ trong code Python  
B. Bộ nhớ đang bị giữ ngoài tầm nhìn của tracemalloc (thư viện C hoặc bộ cấp phát giữ lại vùng đã giải phóng)  
C. tracemalloc bị lỗi  
D. Cần tăng số frame trong `start()`  

**Đáp án:** B. **Giải thích:** tracemalloc chỉ thấy khối do Python cấp phát còn đang sống.

### Câu 4

Vì sao nên chạy đoạn code nghi ngờ nhiều vòng trước khi so snapshot?

A. Để tracemalloc chạy nhanh hơn  
B. Để phân biệt cache khởi tạo một lần với rò rỉ tăng mãi  
C. Vì `compare_to` cần ít nhất ba snapshot  
D. Không cần thiết  

**Đáp án:** B. **Giải thích:** Cache có giới hạn chỉ tăng đến một mức rồi dừng. Rò rỉ thì tăng theo số vòng.

## 7. Tổng kết

Đo trước rồi mới đoán. Dùng `get_traced_memory()` để đo nhanh mức đỉnh, `compare_to("lineno")` để biết dòng nào tốn, và `compare_to("traceback")` để biết ai gọi tới. Luôn đối chiếu với RSS, vì tracemalloc chỉ thấy phần bộ nhớ của Python.

## Nguồn

- Code ví dụ chính thức của *Effective Python* bản 3, Item 115: https://github.com/bslatkin/effectivepython/tree/main/example_code/item_115/tracemalloc (Apache 2.0)
- Tài liệu Python, `tracemalloc`: https://docs.python.org/3/library/tracemalloc.html
- Trang sách: https://effectivepython.com
