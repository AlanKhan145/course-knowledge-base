---
id: python-beginners--03-001-variables
title: "Biến trong Python — Cú pháp và ví dụ"
description: "Tạo, đặt tên và sử dụng biến với các giá trị văn bản, số và logic trong Python."
order: 1
difficulty: beginner
language: vi
tags: [python, variables, data-types, naming]
objectives:
  - Giải thích được mối liên hệ giữa tên biến và đối tượng trong Python.
  - Gán giá trị và in giá trị của biến bằng print.
  - Phân biệt tên hợp lệ, từ khóa và quy ước đặt tên.
  - Nhận biết kiểu dữ liệu cơ bản và cách đặt tên hằng số.
assessment: true
---

# Biến trong Python — Cú pháp và ví dụ

> [!SUMMARY]
> Biến là tên dùng để tham chiếu đến một đối tượng trong Python. Phép gán `=` liên kết tên với đối tượng, giúp chương trình sử dụng lại dữ liệu và thể hiện ý nghĩa của dữ liệu qua tên gọi.

## 1. Tổng quan

Khi viết chương trình giới thiệu người dùng, ta cần lưu tên, tuổi và trạng thái hoạt động để có thể dùng chúng ở nhiều vị trí. Nếu viết trực tiếp cùng một giá trị ở mọi nơi, việc sửa thông tin sẽ dễ bỏ sót. Đặt tên cho dữ liệu giúp mã dễ đọc và thuận tiện khi cập nhật.

**Khóa học** Python for Beginners: Become a Confident Python Programmer  
**Module 03** Working with Variables, Data Types, and Strings  
**Bài 001** Variables in Python: Introduction, Syntax & Examples  
**Thời lượng video theo metadata** 7,4 phút  
**Trang khóa học** [Python for Beginners](https://www.udemy.com/course/complete-python-programming-bootcamp)

## 2. Mục tiêu học tập

Sau bài học, bạn có thể

- [ ] Giải thích sự khác nhau giữa tên biến, giá trị và kiểu của đối tượng.
- [ ] Viết phép gán và dự đoán kết quả của `print()`.
- [ ] Nhận diện tên biến hợp lệ và sửa các lỗi đặt tên thường gặp.
- [ ] Dùng `snake_case` cho biến và chữ hoa cho tên hằng theo quy ước.
- [ ] Tạo chương trình giới thiệu người dùng và kiểm tra đầu ra.

## 3. Kiến thức cần chuẩn bị

Bạn cần biết mở trình soạn thảo, lưu tệp có đuôi `.py` và chạy một chương trình Python đơn giản. Các ví dụ sử dụng Python 3 và không cần cài thư viện bên ngoài.

## 4. Thử đoán trước

1. Với `user_age = 30`, đâu là tên và đâu là giá trị?
2. Hai dòng `name = "Alice"` và `print(name)` sẽ hiển thị gì?
3. Tên `1age` có thể dùng làm tên biến không? Vì sao?

Hãy ghi dự đoán rồi đối chiếu khi chạy ví dụ ở phần 7.

## 5. Kiến thức cốt lõi

### 5.1. Tên biến và đối tượng

Có thể hình dung tên biến như nhãn dán giúp ta tìm lại dữ liệu. Trong Python, tên được **liên kết với một đối tượng** có kiểu và giá trị. Cách hình dung chiếc hộp hữu ích khi mới học, nhưng một tên cũng có thể được liên kết với đối tượng khác khi thực hiện phép gán mới.

Ví dụ `my_age = 30` liên kết tên `my_age` với một đối tượng số nguyên có giá trị 30.

```mermaid
flowchart LR
    A["Tên biến<br/>my_age"] -->|"tham chiếu đến"| B["Đối tượng<br/>int · 30"]
    classDef name fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef value fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A name
    class B value
```

Mũi tên biểu diễn mối liên hệ giữa tên và đối tượng. Sơ đồ là mô hình khái niệm, không thể hiện địa chỉ bộ nhớ thực tế.

![Sơ đồ tên biến tham chiếu đến các đối tượng danh sách và chuỗi trong Python](https://pythonmorsels.s3.amazonaws.com/medialibrary/2022/02/variable-diagram-different-values.png "Minh họa quan hệ tên và đối tượng")

*Hình minh họa từ [Python Morsels — Variables and objects in Python](https://www.pythonmorsels.com/pointers/). Hình có cả danh sách, một kiểu dữ liệu có thể tìm hiểu thêm sau khi nắm phép gán.*

### 5.2. Cú pháp phép gán

```python
username = "Alice"
user_age = 25
```

Ở vế phải, Python đánh giá biểu thức để có một đối tượng. Ở vế trái, tên biến được liên kết với đối tượng đó. Với ví dụ trên, dấu ngoặc kép xác định chuỗi văn bản, còn 25 là một số nguyên.

| Thành phần | Vai trò | Ví dụ |
| --- | --- | --- |
| Tên biến | Tên dùng để truy cập đối tượng | `username` |
| Toán tử gán | Liên kết tên ở trái với kết quả ở phải | `=` |
| Biểu thức bên phải | Giá trị hoặc phép tính cần đánh giá | `"Alice"`, `25`, `10 + 15` |

```mermaid
flowchart TD
    A["user_age = 10 + 15"] --> B["Tính vế phải<br/>10 + 15 → 25"]
    B --> C["Liên kết tên user_age<br/>với đối tượng int 25"]
    C --> D["print(user_age)<br/>hiển thị 25"]
    classDef step fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    classDef result fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B,C step
    class D result
```

Dấu `=` thực hiện phép gán. Khi muốn so sánh hai giá trị bằng nhau, dùng `==`, chẳng hạn `user_age == 25` cho kết quả logic `True` sau phép gán ở trên.

### 5.3. Các kiểu dữ liệu trong ví dụ

| Kiểu đối tượng | Ví dụ | Ý nghĩa |
| --- | --- | --- |
| `str` | `"Alice"` | Chuỗi văn bản |
| `int` | `25` | Số nguyên |
| `float` | `3.14159` | Số thực dấu phẩy động |
| `bool` | `True`, `False` | Giá trị logic đúng hoặc sai |

Python xác định kiểu từ đối tượng được gán. Một tên có thể được gán lại để tham chiếu đến đối tượng thuộc kiểu khác.

```python
label = "30"
print(type(label))  # <class 'str'>
label = 30
print(type(label))  # <class 'int'>
```

Chuỗi `"30"` và số nguyên `30` có cách sử dụng khác nhau. Hàm `type()` cho biết kiểu của đối tượng hiện được tên tham chiếu đến.

### 5.4. Quy tắc đặt tên

Tên biến có thể bắt đầu bằng chữ cái hoặc dấu gạch dưới `_`. Các vị trí tiếp theo có thể chứa chữ cái, chữ số và dấu gạch dưới. Python hỗ trợ nhiều ký tự Unicode hợp lệ trong định danh, nhưng khi viết mã dùng chung, chữ cái ASCII thường giúp nhập và tìm kiếm thuận tiện hơn.

Python phân biệt chữ hoa và chữ thường. Những từ khóa như `if`, `for`, `while` và `class` không thể dùng làm tên biến thông thường.

| Tên | Hợp lệ | Giải thích |
| --- | --- | --- |
| `age1` | Có | Chữ số nằm sau chữ cái |
| `_age` | Có | Bắt đầu bằng dấu gạch dưới |
| `user_age` | Có | Dùng dấu gạch dưới giữa các từ |
| `1age` | Không | Bắt đầu bằng chữ số |
| `user-age` | Không | Dấu trừ không thuộc tên biến |
| `class` | Không | Là từ khóa của Python |

Có thể dùng `str.isidentifier()` để kiểm tra hình thức định danh và `keyword.iskeyword()` để kiểm tra từ khóa.

```python
import keyword

for name in ["age1", "1age", "class", "user_age"]:
    valid = name.isidentifier() and not keyword.iskeyword(name)
    print(name, valid)
```

Kết quả

```text
age1 True
1age False
class False
user_age True
```

Khi đặt tên, cũng nên tránh dùng tên các hàm dựng sẵn như `print` hoặc `str` vì phép gán có thể che khuất chúng.

### 5.5. Quy ước snake_case

Theo PEP 8, tên biến thường viết bằng chữ thường, dùng dấu gạch dưới để ngăn cách các từ khi cần. Cách viết này được gọi là `snake_case`.

| Cách viết | Cách viết khuyến nghị cho biến thông thường |
| --- | --- |
| `myAge` | `my_age` |
| `totalScore` | `total_score` |
| `isActive` | `is_active` |

Các tên ở cột trái vẫn hợp lệ về cú pháp. Quy ước giúp các thành viên trong nhóm đọc mã nhất quán. Với biến logic, tên như `is_active` giúp thể hiện rõ câu hỏi có kết quả đúng hoặc sai.

### 5.6. Tên hằng số

Khi một giá trị được dự định giữ cố định trong chương trình, PEP 8 khuyến nghị đặt tên bằng chữ hoa, ngăn cách các từ bằng dấu gạch dưới. Cách viết này thường được gọi là `UPPER_SNAKE_CASE`.

```python
PI = 3.14159
MAX_LOGIN_ATTEMPTS = 5
```

Tên viết hoa thể hiện ý định của người viết. Python vẫn cho phép gán lại `PI`, vì vậy việc giữ nguyên giá trị là trách nhiệm của chương trình và người bảo trì.

`3.14159` là giá trị gần đúng của số pi. Trong mã Python, dấu chấm được dùng cho phần thập phân. Biểu thức `3,1456` tạo một tuple gồm hai số nguyên, nên dùng `3.1456` nếu muốn viết một số thập phân.

## 6. Giải thích chi tiết

Khi in một tên đã được gán, Python tìm đối tượng mà tên đó đang tham chiếu đến và truyền đối tượng cho `print()`. Hàm hiển thị biểu diễn văn bản của đối tượng trên đầu ra chuẩn.

Ví dụ sau cho thấy tên được liên kết lại khi gán lần thứ hai.

```python
user_age = 25
user_age = 30
print(user_age)
```

Kết quả là `30`. Phép gán thứ hai làm `user_age` tham chiếu đến đối tượng có giá trị 30.

```mermaid
flowchart LR
    subgraph S1["Sau phép gán thứ nhất"]
        A["user_age"] --> B["int · 25"]
    end
    subgraph S2["Sau phép gán thứ hai"]
        C["user_age"] --> D["int · 30"]
    end
    classDef value fill:#dcfce7,stroke:#16a34a,color:#14532d
    class B,D value
```

Hai khung biểu diễn hai thời điểm khác nhau. Sơ đồ không khẳng định Python luôn tạo một đối tượng mới cho mỗi phép gán.

> [!TIP]
> Dùng `print(name)` để xem giá trị đang dùng và `print(type(name))` để kiểm tra kiểu khi kết quả tính toán có vẻ bất ngờ.

## 7. Ví dụ minh họa

**Bài toán** Tạo bốn tên biểu diễn tên người dùng, tuổi, trạng thái hoạt động và giá trị gần đúng của pi. Chỉ in tên và tuổi.

1. Gán chuỗi `"John"` cho `username` và số nguyên 30 cho `user_age`.
2. Gán giá trị logic `True` cho `is_active` và đặt tên hằng `PI` theo quy ước chữ hoa.
3. Gọi `print()` hai lần để hiển thị hai giá trị cần xem.

Tạo tệp `variable.py` với nội dung sau.

```python
username = "John"
user_age = 30
is_active = True
PI = 3.14159

print(username)
print(user_age)
```

Chạy tệp từ thư mục chứa nó bằng lệnh sau nếu lệnh `python` trỏ đến Python 3 trên máy của bạn.

```bash
python variable.py
```

Trên một số hệ thống, lệnh là `python3 variable.py` hoặc `py variable.py`. Kết quả mong đợi

```text
John
30
```

`is_active` và `PI` đã được gán nhưng chưa được in. Muốn xem cả hai, thêm `print(is_active)` và `print(PI)`.

## 8. Thực hành

**Bài tự làm** Viết chương trình giới thiệu một học viên với tên `"Linh"`, tuổi 22 và trạng thái đang học là `True`.

- [ ] Tạo các biến `student_name`, `student_age` và `is_studying`.
- [ ] Tạo hằng `PASS_SCORE` có giá trị 60.
- [ ] In tên và tuổi trên hai dòng riêng.
- [ ] Dùng `type()` kiểm tra kiểu của ba biến đầu.

**Tự kiểm tra** Đầu ra hai dòng đầu cần là `Linh` và `22`. Kiểu của ba đối tượng lần lượt là `str`, `int` và `bool`.

**Gợi ý đối chiếu**

```python
student_name = "Linh"
student_age = 22
is_studying = True
PASS_SCORE = 60

print(student_name)
print(student_age)
print(type(student_name))
print(type(student_age))
print(type(is_studying))
```

## 9. Những lỗi thường gặp

| Lỗi | Hậu quả | Cách sửa |
| --- | --- | --- |
| Viết `1age = 20` | Lỗi cú pháp | Dùng `age1 = 20` |
| Viết `class = "A"` | Dùng từ khóa làm tên | Dùng `class_name = "A"` |
| Viết `print(Username)` khi chỉ có `username` | Có thể gặp `NameError` | Viết đúng chữ hoa, chữ thường |
| Viết `username = John` khi `John` chưa được định nghĩa | Có thể gặp `NameError` | Viết `username = "John"` |
| Viết `PI = 3,14159` | Gán một tuple | Dùng `PI = 3.14159` |

Để thử lỗi cú pháp, hãy thử từng dòng lỗi riêng. Một lỗi cú pháp trong tệp có thể khiến cả tệp không chạy.

## 10. Giải thích bằng lời của bạn

- Tên biến giúp bạn làm gì khi chương trình cần dùng lại dữ liệu?
- Vì sao `user_age` dễ đọc hơn một tên viết liền khó phân biệt?
- Hãy tự viết một phép gán chuỗi và dự đoán kết quả của `type()`.
- Ghi lại điểm bạn còn phân vân về `=` và `==`.

## 11. Câu hỏi ôn tập

Hãy tự chọn đáp án trước khi đọc phần giải thích.

### Câu 1

Dòng nào gán chuỗi tên người dùng cho một biến hợp lệ?

A. `username = Alice`  
B. `username = "Alice"`  
C. `1username = "Alice"`  
D. `class = "Alice"`

**Đáp án:** B. **Giải thích:** Tên hợp lệ và chuỗi được đặt trong dấu ngoặc kép. A cần tên `Alice` đã được định nghĩa, còn C và D có tên không hợp lệ.

### Câu 2

Đoạn mã sau in ra gì?

```python
age = 20
age = 23
print(age)
```

A. `20`  
B. `20 23`  
C. `23`  
D. Báo lỗi vì gán hai lần

**Đáp án:** C. **Giải thích:** Phép gán thứ hai liên kết `age` với giá trị 23 trước khi gọi `print()`.

### Câu 3

Tên nào không hợp lệ làm định danh Python?

A. `age1`  
B. `_age`  
C. `user_age`  
D. `1age`

**Đáp án:** D. **Giải thích:** Tên biến không được bắt đầu bằng chữ số.

### Câu 4

Theo quy ước PEP 8, tên nào phù hợp nhất cho một biến thông thường gồm hai từ?

A. `total_score`  
B. `TOTAL_SCORE`  
C. `totalScore`  
D. `total-score`

**Đáp án:** A. **Giải thích:** `snake_case` dùng chữ thường và dấu gạch dưới. B thường dành cho tên hằng, C có thể chạy nhưng khác quy ước thông thường, D chứa dấu trừ.

### Câu 5

Đối tượng mà `is_active = True` tham chiếu đến có kiểu gì?

A. `str`  
B. `float`  
C. `bool`  
D. `int`

**Đáp án:** C. **Giải thích:** `True` là giá trị thuộc kiểu `bool`. Chuỗi `"True"` mới có kiểu `str`.

### Câu 6

Đoạn mã nào biểu thị đúng một số thập phân và đặt tên hằng theo quy ước?

A. `pi = 3,14159`  
B. `PI = 3.14159`  
C. `PI = "3.14159"`  
D. `PI = True`

**Đáp án:** B. **Giải thích:** Dấu chấm biểu diễn phần thập phân, còn tên viết hoa thể hiện ý định dùng như hằng số. A tạo tuple và C tạo chuỗi.

### Câu 7

Sau `username = "John"`, lệnh nào in giá trị hiện tại bằng cách sử dụng tên biến?

A. `print("username")`  
B. `print("John")`  
C. `print(type(username))`  
D. `print(username)`

**Đáp án:** D. **Giải thích:** Truyền tên biến giúp in giá trị đang liên kết với tên đó. B in cùng chữ John ở thời điểm này nhưng dùng chuỗi cố định, nên sẽ không theo giá trị mới nếu `username` được gán lại.

### Câu 8

Những tên nào hợp lệ? Chọn tất cả đáp án đúng.

A. `user_name`  
B. `for`  
C. `score2`  
D. `user name`

**Đáp án:** A, C. **Giải thích:** A và C thỏa quy tắc tên. B là từ khóa, còn D chứa khoảng trắng.

### Câu 9

Phát biểu sau đúng hay sai? Python tự động cấm gán lại một tên chỉ vì tên đó được viết bằng chữ hoa.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Chữ hoa là quy ước đặt tên hằng. Python vẫn cho phép gán lại.

### Câu 10

Phát biểu sau đúng hay sai? Sau `value = "30"`, `type(value)` cho biết kiểu `int`.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Dấu ngoặc kép tạo chuỗi, vì vậy kiểu là `str`.

### Câu 11

Phát biểu sau đúng hay sai? `age = 30` và `Age = 30` sử dụng cùng một tên biến.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Python phân biệt chữ hoa và chữ thường, nên `age` và `Age` là hai tên khác nhau.

### Câu 12

Phát biểu sau đúng hay sai? Có thể tạo một biến rồi sử dụng trong phép tính mà không cần in nó trước.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** `print()` chỉ hiển thị kết quả. Một tên đã được gán có thể được dùng trực tiếp trong biểu thức như `total = age + 1`.

### Câu 13

Vì sao `print("username")` và `print(username)` có thể cho kết quả khác nhau?

**Đáp án mẫu:** Cách thứ nhất in chuỗi ký tự username. Cách thứ hai tra cứu tên biến `username` và in đối tượng mà tên đó tham chiếu đến.

## 12. Luyện thêm

Dự đoán từng dòng đầu ra trước khi chạy đoạn mã sau.

```python
score = 80
backup_score = score
score = 90
print(backup_score)
print(score)
```

**Đối chiếu** Hai dòng lần lượt là `80` và `90`. Khi gán `score = 90`, tên `backup_score` vẫn tham chiếu đến số nguyên 80.

## 13. Tóm tắt kiến thức

- Tên biến tham chiếu đến đối tượng, còn đối tượng có kiểu và giá trị.
- Dấu `=` thực hiện phép gán, `==` dùng để so sánh giá trị.
- Tên biến không bắt đầu bằng chữ số và không được là từ khóa.
- Dùng `snake_case` cho biến thông thường và chữ hoa có dấu gạch dưới cho hằng theo quy ước PEP 8.
- `print()` hiển thị dữ liệu và `type()` giúp kiểm tra kiểu đối tượng.

## 14. Tài liệu tham khảo

1. [Python Tutorial — An Informal Introduction to Python](https://docs.python.org/3/tutorial/introduction.html) — ví dụ sử dụng tên và giá trị trong Python.
2. [Python Language Reference — Assignment statements](https://docs.python.org/3/reference/simple_stmts.html#assignment-statements) — cách phép gán hoạt động.
3. [Python Language Reference — Names](https://docs.python.org/3/reference/lexical_analysis.html#names) — quy tắc định danh và từ khóa.
4. [PEP 8 — Naming Conventions](https://peps.python.org/pep-0008/#naming-conventions) — quy ước đặt tên biến và hằng số.
5. [Python Standard Library — keyword](https://docs.python.org/3/library/keyword.html) — kiểm tra từ khóa.
6. [Python Morsels — Variables and objects in Python](https://www.pythonmorsels.com/pointers/) — hình minh họa quan hệ giữa tên và đối tượng.

