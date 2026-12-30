# Consider generators instead of returning lists

**Khóa học:** High Performance Python: Master Speed, Scale, and Efficiency  
**Module 03:** Generators & Comprehensions  
**Thứ tự:** Bài 005 · **Loại mục Udemy:** VIDEO_LECTURE · **Thời lượng metadata:** 7.8 phút  
**Trang khóa học:** https://www.udemy.com/course/writing-high-performance-python  

> **Phạm vi:** Tên bài trùng với *Effective Python* (Brett Slatkin), bản 3, Item 43 "Consider Generators Instead of Returning Lists". Ghi chú này viết lại bằng lời của người học, dựa trên code ví dụ chính thức của sách (repo `bslatkin/effectivepython`, Apache 2.0). Số đo bộ nhớ là của Python 3.14.6, chạy lại ngày 2026-12-30. Đây không phải bản chép lời video hay trích sách.

## 1. Tóm tắt

Một hàm tạo dãy kết quả thường gom tất cả vào list rồi `return`. Cách đó có hai nhược điểm: code rối vì phải gọi `append` liên tục, và toàn bộ kết quả phải nằm trong RAM trước khi người gọi nhận được phần tử đầu tiên. Viết hàm thành generator bằng `yield` thì code gọn hơn, mỗi lần chỉ sinh một giá trị, và bộ nhớ không phụ thuộc vào kích thước đầu vào.

## 2. Mục tiêu học tập

1. Chuyển một hàm trả về list sang hàm generator dùng `yield`.
2. Giải thích vì sao generator giữ bộ nhớ ổn định với đầu vào lớn (file, luồng dữ liệu).
3. Dùng `next()`, `list()` và `itertools.islice` với generator.
4. Biết các bẫy: generator chỉ lặp được một lần và có trạng thái.

## 3. Kiến thức cốt lõi

- Hàm có `yield` khi được gọi sẽ **không chạy ngay**. Nó trả về một iterator. Mỗi lần `next()`, hàm chạy tiếp đến lệnh `yield` kế tiếp, trả giá trị đó ra, rồi tạm dừng.
- Không còn list tạm trong hàm, nên mỗi kết quả hiện ngay tại chỗ được tạo ra. Code dễ đọc hơn vì bớt các lệnh `result.append(...)`.
- Cần list thì vẫn có: `list(gen)`. Nhưng làm vậy là lại nạp tất cả vào RAM.
- Generator kết hợp tốt với dữ liệu đọc dần, như file đọc từng dòng hay socket. Người gọi chỉ lấy bao nhiêu cần bấy nhiêu (`itertools.islice`).

## 4. Ví dụ thực hành

Code ví dụ chính thức (`example_code/item_043.py`, © Brett Slatkin, Pearson Education, Apache 2.0). Hàm tìm vị trí bắt đầu của từng từ, bản trả về list:

```python
def index_words(text):
    result = []
    if text:
        result.append(0)
    for index, letter in enumerate(text):
        if letter == " ":
            result.append(index + 1)
    return result
```

Bản generator, cùng kết quả nhưng gọn hơn:

```python
def index_words_iter(text):
    if text:
        yield 0
    for index, letter in enumerate(text):
        if letter == " ":
            yield index + 1

it = index_words_iter(address)
print(next(it))   # 0
print(next(it))   # 5
result = list(index_words_iter(address))   # cần list thì gọi list()
```

Đọc file từng dòng nên bộ nhớ chỉ bằng một dòng, không phụ thuộc vào kích thước file:

```python
import itertools

def index_file(handle):
    offset = 0
    for line in handle:
        if line:
            yield offset
        for letter in line:
            offset += 1
            if letter == " ":
                yield offset

with open("address.txt", "r") as f:
    it = index_file(f)
    results = itertools.islice(it, 0, 10)   # chỉ lấy 10 kết quả đầu
    print(list(results))
```

**Tự đo:** lấy `max()` các vị trí trên một chuỗi khoảng 600 nghìn từ, đo mức đỉnh bằng `tracemalloc.get_traced_memory()`:

```text
index_words (list) -> max()              peak   23.34 MB
index_words_iter (yield) -> max()        peak    0.00 MB
```

Bản list phải giữ khoảng 600 nghìn số nguyên cùng lúc. Bản generator chỉ giữ một số tại mỗi thời điểm.

## 5. Lỗi thường gặp

- **Lặp generator lần thứ hai:** lần sau nhận về rỗng mà không có lỗi nào báo.

  ```python
  it = index_words_iter("a b c")
  list(it)   # [0, 2, 4]
  list(it)   # []  (đã cạn)
  ```

  Hàm nào cần duyệt dữ liệu nhiều lần thì phải nhận một container, hoặc một đối tượng có `__iter__` trả iterator mới mỗi lần. Đây là nội dung bài "Be defensive" (Item 21).
- **Gọi `list()` ngay sau generator:** mất hết lợi ích bộ nhớ. Chỉ nên làm khi thật sự cần đủ dữ liệu, như sắp xếp hoặc truy cập theo chỉ số.
- **Generator giữ tài nguyên:** file hoặc kết nối mở bên trong generator chỉ đóng khi generator chạy hết hoặc bị đóng. Nên mở tài nguyên bằng `with` ở phía người gọi rồi truyền vào, như `index_file(handle)` ở trên.
- **Nhầm rằng generator luôn nhanh hơn:** với dữ liệu nhỏ, list thường nhanh hơn một chút. Lợi ích chính của generator là bộ nhớ và việc trả kết quả sớm.

## 6. Câu hỏi ôn tập

### Câu 1

Khi gọi `index_words_iter(text)`, điều gì xảy ra ngay lập tức?

A. Hàm chạy hết và trả về list  
B. Hàm trả về một iterator và chưa chạy dòng nào trong thân  
C. Hàm in ra phần tử đầu tiên  
D. Python báo lỗi vì thiếu `return`  

**Đáp án:** B. **Giải thích:** Thân hàm generator chỉ chạy khi gọi `next()` hoặc lặp bằng `for`.

### Câu 2

Vì sao `index_file(handle)` dùng được với file hàng chục GB?

A. Vì nó nén dữ liệu  
B. Vì nó đọc từng dòng và `yield` từng vị trí, không giữ toàn bộ kết quả  
C. Vì Python tự chuyển list sang đĩa  
D. Vì `itertools` dùng ít RAM  

**Đáp án:** B. **Giải thích:** Mỗi thời điểm chỉ có một dòng và một giá trị trong RAM.

### Câu 3

`it = index_words_iter("a b c")`, sau đó gọi `list(it)` hai lần. Lần thứ hai trả về gì?

A. `[0, 2, 4]`  
B. Lỗi `StopIteration`  
C. `[]`  
D. `None`  

**Đáp án:** C. **Giải thích:** Generator đã cạn sau lần đầu. Lặp tiếp chỉ ra dãy rỗng, không báo lỗi.

## 7. Tổng kết

Khi một hàm tạo ra một dãy kết quả, hãy cân nhắc `yield` trước `return list`. Code gọn hơn, bộ nhớ ổn định với đầu vào bất kỳ, và người gọi tự quyết định lấy bao nhiêu. Chỉ cần nhớ generator dùng một lần.

## Nguồn

- Code ví dụ chính thức của *Effective Python* bản 3, Item 43: https://github.com/bslatkin/effectivepython/blob/main/example_code/item_043.py (Apache 2.0)
- Tài liệu Python, generator: https://docs.python.org/3/howto/functional.html#generators
- Trang sách: https://effectivepython.com
