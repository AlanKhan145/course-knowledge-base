---
id: python-beginners--004
title: "Comment trong Python — Một dòng và nhiều dòng"
description: "Viết comment bằng dấu #, phân biệt chuỗi nhiều dòng với comment và tạm vô hiệu hóa mã khi kiểm tra."
order: 4
difficulty: beginner
language: vi
tags: [python, comment, docstring, vscode]
objectives:
  - Viết comment một dòng và nhiều dòng bằng dấu thăng.
  - Phân biệt comment với chuỗi ba dấu nháy và docstring.
  - Tạm vô hiệu hóa một câu lệnh rồi kiểm tra đầu ra.
prerequisites:
  - Biết chạy tệp Python và dùng print().
assessment: true
---

# Bài 04. Comment trong Python — Một dòng và nhiều dòng

**Khóa học:** Python for Beginners: Become a Confident Python Programmer  
**Module 02:** Python Basics: Your First Steps in Coding  
**Mục:** Bài 004 · VIDEO_LECTURE · Thời lượng video theo metadata 4,7 phút  
**Khóa học:** [Trang Udemy](https://www.udemy.com/course/complete-python-programming-bootcamp)

> [!SUMMARY] Tóm tắt
> Dùng `#` để ghi chú trong mã Python. Với ghi chú nhiều dòng, đặt `#` ở từng dòng. Chuỗi ba dấu nháy là một giá trị chuỗi, còn docstring dùng để mô tả mô-đun, lớp hoặc hàm.

## 1. Tổng quan

Khi đọc một chương trình cũ, bạn có thể thấy phép tính mà chưa rõ vì sao tác giả chọn cách tính đó. Một comment ngắn giúp ghi lại lý do, giả định hoặc điều cần chú ý khi sửa mã.

Comment thông thường bắt đầu bằng `#` ở ngoài chuỗi và kéo dài đến hết dòng. Python không thực thi phần comment như một câu lệnh. Comment cũng có thể được dùng để tạm tắt một dòng mã trong lúc thử nghiệm.

![Ví dụ trình soạn thảo VS Code với tệp Python](https://code.visualstudio.com/docs/python/images/tutorial/hello-py-file-created.png "Trình soạn thảo VS Code")

*Hình 1. Khu vực soạn thảo trong VS Code, nơi bạn có thể thêm comment vào tệp Python. [Hướng dẫn Python của VS Code](https://code.visualstudio.com/docs/python/python-tutorial).*

## 2. Mục tiêu học tập

- [ ] Viết comment riêng một dòng và comment cuối dòng.
- [ ] Ghi chú nhiều dòng bằng `#`.
- [ ] Giải thích vì sao chuỗi ba dấu nháy khác comment.
- [ ] Dự đoán và kiểm tra đầu ra khi tạm comment một lệnh `print()`.

## 3. Kiến thức cần chuẩn bị

Bạn cần Python 3 và một trình soạn thảo như VS Code, hoặc một notebook như [Google Colab](https://colab.research.google.com/). Các ví dụ có thể chạy trực tiếp bằng Python 3 và không cần thư viện ngoài.

## 4. Thử đoán trước

1. Với `print("Xin chào")  # In lời chào`, phần sau dấu `#` có xuất hiện trong đầu ra không?
2. Trong `print("Mã #12")`, dấu `#` có bắt đầu comment không?

Hãy chạy thử hai lệnh rồi đối chiếu kết quả với dự đoán.

## 5. Kiến thức cốt lõi

### 5.1. Comment một dòng

Đặt `#` trước phần ghi chú. Bạn có thể viết comment trên một dòng riêng hoặc sau câu lệnh.

```python
# In lời chào đầu tiên
print("Hello World with Python")

message = "Hello World"  # Lưu lời chào để in lại
print(message)
```

Kết quả dự kiến.

```text
Hello World with Python
Hello World
```

Comment cuối dòng bắt đầu tại dấu `#` nằm ngoài chuỗi. Phần câu lệnh đứng trước vẫn được thực thi. Theo PEP 8, nên có ít nhất hai dấu cách trước comment cuối dòng và một dấu cách sau `#`.

```mermaid
flowchart TD
    A["Đọc mã nguồn"] --> B{"Dấu # ở ngoài chuỗi?"}
    B -- Có --> C["Phần còn lại là comment"]
    B -- "Không, nằm trong chuỗi" --> D["Dấu # là nội dung chuỗi"]
    C --> E["Tiếp tục đọc dòng sau"]
```

Sơ đồ tập trung vào dấu `#` trong ví dụ chuỗi thông thường. Python nhận biết ranh giới chuỗi khi phân tích mã.

```python
print("Mã #12")
print("Xin chào")  # Lời chào
```

```text
Mã #12
Xin chào
```

### 5.2. Ghi chú nhiều dòng

Python không có cú pháp comment khối riêng như `/* ... */` trong C. Cách thông dụng để viết ghi chú nhiều dòng là đặt `#` ở đầu từng dòng.

```python
# Tính tổng tiền của hai món hàng.
# Giá đã bao gồm thuế.
gia_1 = 20
gia_2 = 30
tong = gia_1 + gia_2
print(tong)
```

Kết quả là `50`. Hai dòng ghi chú giúp người đọc biết giả định về giá, còn phép cộng được thực hiện ở dòng gán `tong`.

### 5.3. Chuỗi ba dấu nháy và docstring

Dấu `"""` hoặc `'''` có thể bao một chuỗi trải trên nhiều dòng. Một chuỗi đứng riêng trong mã đôi khi được dùng như ghi chú, nhưng nó vẫn là một biểu thức chuỗi trong cú pháp Python.

```python
"""
Đây là một chuỗi nhiều dòng.
Nó có thể chứa ký tự xuống dòng.
"""
print("Hello World")
```

Đoạn trên in `Hello World`. Chuỗi đứng đầu mô-đun còn đóng vai trò **docstring**. Tương tự, chuỗi đầu tiên trong thân hàm hoặc lớp có thể trở thành docstring của đối tượng đó và được truy cập qua `__doc__`.

```python
def tinh_tong(a, b):
    """Trả về tổng của hai số."""
    return a + b

print(tinh_tong.__doc__)
print(tinh_tong(20, 30))
```

```text
Trả về tổng của hai số.
50
```

| Cách viết | Ý nghĩa | Dùng khi |
| --- | --- | --- |
| `# ghi chú` | Comment đến hết dòng | Giải thích mã hoặc ghi chú nhiều dòng bằng nhiều dấu `#`. |
| `"""văn bản"""` | Chuỗi Python | Cần một giá trị chuỗi, kể cả chuỗi nhiều dòng. |
| Docstring | Chuỗi tài liệu ở vị trí đầu của mô-đun, lớp hoặc hàm | Mô tả cách sử dụng đối tượng. |

> [!NOTE] Điểm dễ nhầm
> Chuỗi ba dấu nháy không phải comment cú pháp. Nếu đặt vào biến hoặc truyền cho `print()`, nó có thể được sử dụng như mọi chuỗi khác. Khi cần tạm tắt nhiều dòng mã, hãy thêm `#` vào từng dòng.

## 6. Giải thích chi tiết

### 6.1. Tạm vô hiệu hóa một lệnh

Khi kiểm tra đầu ra, bạn có thể thêm `#` trước một câu lệnh để Python bỏ qua câu lệnh đó.

```python
# print("Hello World with Python")
message = "Hello World"
print(message)
```

Kết quả chỉ còn `Hello World`. Khi bỏ dấu `#` ở dòng đầu, chương trình in cả hai thông điệp. Hãy kiểm tra lại thụt lề và các lệnh phụ thuộc nếu bạn tắt mã bên trong một khối.

```mermaid
flowchart TD
    A["Bắt đầu chạy tệp"] --> B["Bỏ qua dòng đã comment"]
    B --> C["Gán giá trị cho message"]
    C --> D["In giá trị message"]
    D --> E["Kết thúc"]
```

Đây là luồng của ví dụ trên. Dòng đã comment không tạo thêm đầu ra.

### 6.2. Dùng comment trong VS Code

Chọn một hoặc nhiều dòng mã rồi dùng **Toggle Line Comment**. Phím tắt mặc định thường là **Ctrl+/** trên Windows/Linux và **Command+/** trên macOS. Khi chọn nhiều dòng, VS Code thêm hoặc gỡ dấu comment theo ngôn ngữ đang chọn.

Nếu phím tắt không hoạt động, mở Command Palette và tìm **Toggle Line Comment**. Bố cục bàn phím hoặc cấu hình phím tắt có thể ảnh hưởng tổ hợp phím.

### 6.3. Quan sát số dòng đầu ra

Ví dụ sau có hai lệnh in. Khi comment lệnh đầu, số dòng được in giảm từ hai xuống một.

```python
print("Bắt đầu")
print("Hoàn thành")
```

```mermaid
xychart-beta
    title "Số dòng in trong ví dụ"
    x-axis ["Hai lệnh hoạt động", "Một lệnh bị comment"]
    y-axis "Số dòng" 0 --> 2
    bar [2, 1]
```

Đồ thị đếm dòng của hai lệnh `print()` trong ví dụ này, mỗi chuỗi không chứa ký tự xuống dòng. Bạn có thể tự chạy hai phiên bản và đối chiếu.

## 7. Ví dụ minh họa

**Bài toán.** Tính tổng số lượng sản phẩm của hai đơn hàng và ghi chú lý do không cộng đơn hàng đã hủy.

```python
don_hang_1 = 4
don_hang_2 = 6
# Đơn đã hủy không được tính vào tổng đã xác nhận.
# don_hang_huy = 3
tong = don_hang_1 + don_hang_2
print(tong)
```

Kết quả dự kiến là `10`. Comment giải thích quy tắc loại đơn hủy. Dòng gán đã comment không tạo biến `don_hang_huy` khi chạy.

## 8. Thực hành

**Bài tự làm.** Viết chương trình tính tổng `8 + 12`, thêm một comment riêng dòng và một comment cuối dòng. Tạm tắt lệnh in lời mở đầu rồi chạy lại.

- [ ] Dự đoán kết quả trước khi chạy.
- [ ] Kiểm tra tổng vẫn bằng `20`.
- [ ] Bỏ dấu `#` ở lệnh in lời mở đầu và quan sát đầu ra mới.

<details>
<summary>Xem một lời giải</summary>

```python
# Cộng hai số đã nhập sẵn.
# print("Bắt đầu")
a = 8
b = 12
tong = a + b  # Tổng hai số
print(tong)
```

Khi lệnh mở đầu còn bị comment, chương trình chỉ in `20`. Sau khi bỏ dấu `#` trước `print("Bắt đầu")`, chương trình in thêm lời mở đầu.

</details>

## 9. Những lỗi thường gặp

| Lỗi hoặc nhầm lẫn | Cách xử lý |
| --- | --- |
| Dùng `//` để comment | Trong Python, `//` là phép chia lấy sàn. Dùng `#` để ghi chú. |
| Đặt `#` trong chuỗi rồi mong tắt mã | Dấu `#` trong chuỗi là một ký tự bình thường. |
| Dùng ba dấu nháy để tắt đoạn mã chứa cùng loại dấu nháy | Chuỗi có thể kết thúc sớm và gây lỗi cú pháp. Thêm `#` vào từng dòng mã cần tắt. |
| Giữ comment đã lỗi thời | Cập nhật hoặc xóa ghi chú khi thay đổi logic để tránh gây hiểu nhầm. |
| Comment dòng duy nhất trong một khối `if` | Khối cần có câu lệnh hợp lệ. Nếu chỉ cần giữ khối tạm thời, có thể dùng `pass`. |

## 10. Giải thích bằng lời của bạn

- Vì sao một comment giải thích lý do chọn công thức thường hữu ích?
- Khi nào chuỗi ba dấu nháy trở thành docstring?
- Điều gì xảy ra nếu bạn comment dòng gán rồi vẫn dùng tên biến đó?

## 11. Câu hỏi ôn tập

### Câu 1

Lệnh nào ghi comment hợp lệ sau một phép gán?

A. `x = 5 // số lượng`  
B. `x = 5  # số lượng`  
C. `x = 5 /* số lượng */`  
D. `x = 5 -- số lượng`

**Đáp án:** B. **Giải thích:** Dấu `#` ngoài chuỗi mở đầu comment đến hết dòng.

### Câu 2

Đoạn mã sau in gì?

```python
# print("A")
print("B")
```

A. Chỉ `A`  
B. `A` rồi `B`  
C. Chỉ `B`  
D. Lỗi cú pháp

**Đáp án:** C. **Giải thích:** Lệnh in `A` nằm trong comment nên chỉ lệnh in `B` được thực thi.

### Câu 3

Cách thông dụng để ghi chú ba dòng là gì?

A. Thêm `#` vào đầu mỗi dòng.  
B. Dùng `/*` và `*/` bao đoạn.  
C. Dùng `//` ở đầu mỗi dòng.  
D. Viết ba dấu `#` ở cuối đoạn.

**Đáp án:** A. **Giải thích:** Mỗi comment bắt đầu bằng `#` và kết thúc ở cuối dòng.

### Câu 4

Với `print("Mã #12")`, điều gì được in?

A. Chỉ `Mã`  
B. Chỉ `12`  
C. Không có đầu ra  
D. `Mã #12`

**Đáp án:** D. **Giải thích:** Dấu `#` ở trong chuỗi nên được in như một ký tự.

### Câu 5

Phát biểu nào mô tả đúng docstring của một hàm?

A. Mọi comment trong hàm đều trở thành docstring.  
B. Chuỗi tài liệu ở câu lệnh đầu tiên của thân hàm có thể được đọc qua `__doc__`.  
C. Docstring bắt buộc phải bắt đầu bằng `#`.  
D. Chuỗi ở bất kỳ vị trí nào trong hàm cũng là docstring.

**Đáp án:** B. **Giải thích:** Vị trí đầu thân hàm xác định docstring và giá trị của nó được lưu ở thuộc tính `__doc__`.

### Câu 6

Phát biểu sau đúng hay sai? Chuỗi ba dấu nháy luôn là comment và Python không thể dùng giá trị của nó.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Đây là cú pháp chuỗi. Chuỗi có thể được gán cho biến hoặc dùng làm docstring.

### Câu 7

Phát biểu sau đúng hay sai? Khi tắt dòng `message = "Hi"`, lệnh `print(message)` trong một tệp chạy mới có thể báo `NameError`.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Nếu không có chỗ nào khác gán tên `message`, Python không tìm thấy tên khi chạy lệnh in.

## 12. Luyện thêm

Sửa đoạn mã để chỉ in tổng, đồng thời thêm một comment giải thích vì sao cần cộng hai số.

```python
print("Đang tính")
a = 3
b = 7
print(a + b)
```

<details>
<summary>Đối chiếu lời giải</summary>

```python
# print("Đang tính")
a = 3
b = 7
# Cộng hai khoản để tìm tổng.
print(a + b)
```

Kết quả là `10`. Dấu `#` ở dòng đầu tạm tắt lời thông báo.

</details>

## 13. Tóm tắt kiến thức

- Comment thông thường bắt đầu bằng `#` ở ngoài chuỗi và kết thúc khi hết dòng.
- Ghi chú nhiều dòng thường dùng `#` trên từng dòng.
- Ba dấu nháy tạo chuỗi. Docstring là chuỗi tài liệu ở vị trí đầu thích hợp.
- Sau khi comment mã, hãy chạy lại để kiểm tra đầu ra và các tên biến còn được sử dụng.

## 14. Tài liệu tham khảo

1. [Python Language Reference — Comments](https://docs.python.org/3/reference/lexical_analysis.html#comments) — quy tắc comment.
2. [PEP 8 — Comments](https://peps.python.org/pep-0008/#comments) — cách trình bày comment.
3. [PEP 257 — Docstring Conventions](https://peps.python.org/pep-0257/) — quy ước viết docstring.
4. [VS Code — Default keyboard shortcuts](https://code.visualstudio.com/docs/reference/default-keybindings) — tìm mục Toggle Line Comment.

