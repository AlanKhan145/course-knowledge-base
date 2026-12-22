---
id: python-beginners--003
title: "Viết và chạy chương trình Python đầu tiên"
description: "Tạo thư mục dự án trong VS Code, viết tệp Python và kiểm tra kết quả bằng print()."
order: 3
difficulty: beginner
language: vi
tags: [python, vscode, print, bien]
objectives:
  - Tạo và mở thư mục dự án trong VS Code.
  - Viết, lưu và chạy một tệp Python có phần mở rộng .py.
  - In trực tiếp một chuỗi và in giá trị qua biến.
  - Sửa lỗi thường gặp khi chạy tệp đầu tiên.
prerequisites:
  - Biết tạo thư mục và tệp trên máy tính.
assessment: true
---

# Bài 03. Viết và chạy chương trình Python đầu tiên

**Khóa học:** Python for Beginners: Become a Confident Python Programmer  
**Module 02:** Python Basics: Your First Steps in Coding  
**Mục:** Bài 003 · VIDEO_LECTURE · Thời lượng video theo metadata 4,7 phút  
**Khóa học:** [Trang Udemy](https://www.udemy.com/course/complete-python-programming-bootcamp)

> [!SUMMARY] Tóm tắt
> Tạo một thư mục dự án, mở bằng VS Code, viết tệp `first_program.py` rồi chạy để in `Hello World`. Bạn cũng sẽ sửa thông điệp và dùng biến để tái sử dụng giá trị.

## 1. Tổng quan

Một dự án Python nhỏ có thể bắt đầu bằng một thư mục chứa tệp mã nguồn. VS Code hiển thị thư mục trong Explorer để bạn tạo, mở và quản lý các tệp. Khi chạy tệp, trình thông dịch Python đọc mã và ghi kết quả ra đầu ra chuẩn, thường xuất hiện trong terminal của VS Code.

Bài thực hành dùng hai thông điệp để kiểm tra chương trình. Thông điệp đầu được viết trực tiếp trong `print()`. Thông điệp còn lại được lưu qua tên biến `message` trước khi in.

## 2. Mục tiêu học tập

- [ ] Tạo thư mục dự án và mở bằng VS Code.
- [ ] Tạo tệp có phần mở rộng `.py`, lưu và chạy tệp.
- [ ] Phân biệt `print("Hello World")` với `print(message)`.
- [ ] Kiểm tra kết quả sau khi sửa mã và xử lý lỗi chạy cơ bản.

## 3. Kiến thức cần chuẩn bị

Cài [Python 3](https://www.python.org/downloads/) và [Visual Studio Code](https://code.visualstudio.com/). Trong VS Code, mở Extensions và cài extension [Python của Microsoft](https://marketplace.visualstudio.com/items?itemName=ms-python.python). Extension hỗ trợ chọn trình thông dịch và chạy tệp Python trong trình soạn thảo.

Nếu dùng Windows, macOS hoặc Linux, hãy mở terminal và thử `python --version` hoặc `python3 --version`. Lệnh khả dụng tùy cách cài đặt. Trong VS Code, có thể mở Command Palette và chọn **Python: Select Interpreter** để chọn bản Python đã cài.

## 4. Thử đoán trước

1. Nếu đổi nội dung tệp nhưng chưa lưu, lần chạy tiếp theo sẽ dùng nội dung nào?
2. Với `message = "Hello World"`, lệnh `print("message")` sẽ in gì?

Hãy đối chiếu dự đoán với kết quả thực tế sau khi thực hành.

## 5. Kiến thức cốt lõi

### 5.1. Tạo và mở thư mục dự án

1. Tạo thư mục có tên `Python Project` ở vị trí dễ tìm, chẳng hạn thư mục tài liệu.
2. Mở VS Code, chọn **File > Open Folder** hoặc **Open Folder** trong Explorer.
3. Chọn thư mục `Python Project` và xác nhận mở.
4. Trong Explorer, tạo thư mục con `Basic`. Chọn thư mục này rồi tạo tệp `first_program.py`.

Thư mục có thể rỗng khi mới mở. Trong ví dụ này, dự án là cách tổ chức tệp đơn giản. Bạn chưa cần tạo gói Python hoặc cài thư viện bổ sung.

Cấu trúc thư mục sau khi tạo tệp.

```text
Python Project/
    Basic/
        first_program.py
```

![Explorer của VS Code với tệp hello.py vừa được tạo](https://code.visualstudio.com/docs/python/images/tutorial/hello-py-file-created.png "Ví dụ Explorer trong tài liệu VS Code")

*Hình 1. Explorer hiển thị tệp Python trong thư mục đang mở. Tên tệp trong ảnh là `hello.py`, còn bài thực hành dùng `first_program.py`. [Hướng dẫn Python của VS Code](https://code.visualstudio.com/docs/python/python-tutorial).*

### 5.2. Viết chương trình Hello World

Mở `first_program.py` và nhập mã sau.

```python
print("Hello World")
```

Hàm dựng sẵn `print()` xuất giá trị ra đầu ra chuẩn theo mặc định. Chuỗi `"Hello World"` nằm trong dấu nháy, còn dấu ngoặc tròn chứa đối số truyền cho hàm. Lưu tệp bằng **Ctrl+S** trên Windows/Linux hoặc **Command+S** trên macOS.

Trong VS Code, khi extension và trình thông dịch đã được cấu hình, bạn có thể nhấn nút **Run Python File** ở góc trên bên phải trình soạn thảo. Kết quả dự kiến trong terminal.

```text
Hello World
```

![Nút Run Python File trong VS Code](https://code.visualstudio.com/docs/python/images/tutorial/run-python-file-in-terminal-button.png "Vị trí nút chạy tệp Python")

*Hình 2. Nút chạy tệp Python trong VS Code. Nếu không thấy nút, kiểm tra extension Python và trình thông dịch đã chọn.*

Sửa mã thành `print("Hello World with Python")`, lưu lại rồi chạy lần nữa. Kết quả dự kiến là `Hello World with Python`.

### 5.3. Lưu thông điệp vào biến

Phép gán `=` liên kết tên biến với giá trị. Khi gọi `print(message)`, Python tra cứu giá trị hiện gắn với tên `message`.

```python
print("Hello World with Python")

message = "Hello World"
print(message)
```

Kết quả dự kiến.

```text
Hello World with Python
Hello World
```

Dòng đầu in chuỗi trực tiếp. Lệnh cuối in giá trị của biến, vì vậy tên `message` không đặt trong dấu nháy.

```mermaid
flowchart TD
    A["Gán chuỗi cho message"] --> B["Tra cứu tên message"]
    B --> C["Truyền giá trị vào print"]
    C --> D["In Hello World"]
```

Nếu thay dòng cuối bằng `print("message")`, đầu ra của dòng đó sẽ là chữ `message`. Dấu nháy làm nội dung trở thành một chuỗi văn bản.

## 6. Giải thích chi tiết

### 6.1. Từ tệp mã đến kết quả

Khi bạn nhấn Run Python File, VS Code dùng trình thông dịch đã chọn để chạy tệp. Terminal có thể hiển thị cả lệnh khởi chạy và kết quả chương trình. Lời chào là phần do `print()` tạo ra.

![Kết quả chương trình Python trong terminal của VS Code](https://code.visualstudio.com/docs/python/images/tutorial/output-in-terminal.png "Ví dụ đầu ra trong terminal")

*Hình 3. Vùng terminal hiển thị kết quả chạy. Nội dung trong ảnh có thể khác với thông điệp bạn nhập.*

Bạn cũng có thể chạy tệp từ terminal. Nếu terminal đang ở thư mục `Python Project`, dùng một trong các lệnh phù hợp sau.

```bash
python Basic/first_program.py
```

Nếu lệnh trên không có trên máy, thử `python3 Basic/first_program.py`. Trên Windows, máy có cài Python Launcher có thể dùng `py Basic/first_program.py`. Nếu terminal đang ở thư mục `Basic`, chỉ cần truyền tên `first_program.py`.

### 6.2. Theo dõi đầu ra qua từng câu lệnh

Mỗi lời gọi `print()` trong ví dụ sau mặc định thêm ký tự xuống dòng ở cuối. Đồ thị minh họa số dòng văn bản được in tích lũy sau mỗi lệnh trong ví dụ cụ thể này.

```python
print("Xin chào")
print("Tôi đang học Python")
print("Bắt đầu")
```

```mermaid
xychart-beta
    title "Số dòng đầu ra tích lũy"
    x-axis ["Lệnh 1", "Lệnh 2", "Lệnh 3"]
    y-axis "Số dòng" 0 --> 3
    line [1, 2, 3]
```

Đồ thị giả định mỗi chuỗi không chứa ký tự xuống dòng và dùng thiết lập mặc định của `print()`. Nếu truyền chuỗi có `\n` hoặc đổi tham số `end`, số dòng có thể thay đổi.

## 7. Ví dụ minh họa

**Bài toán.** In lời chào cá nhân và mục tiêu học tập trong cùng một tệp.

1. Gán tên và mục tiêu vào hai biến.
2. Dùng `print()` để xuất từng giá trị.
3. Lưu tệp, chạy và so sánh đầu ra với kết quả dự kiến.

```python
name = "An"
goal = "Học Python"
print("Xin chào", name)
print(goal)
```

```text
Xin chào An
Học Python
```

Khi nhận nhiều đối số, `print()` mặc định ngăn cách chúng bằng một dấu cách. Hãy thay `name` bằng tên của bạn rồi chạy lại.

## 8. Thực hành

**Bài tự làm.** Trong thư mục `Basic`, tạo tệp `loi_chao.py` để in một lời chào và tên người học.

- [ ] Gán tên của bạn cho biến `name`.
- [ ] In `Xin chào` cùng giá trị `name`.
- [ ] In thêm một dòng chứa mục tiêu học tập.
- [ ] Lưu tệp, chạy và thay tên để kiểm tra kết quả mới.

<details>
<summary>Xem lời giải sau khi tự làm</summary>

```python
name = "An"
print("Xin chào", name)
print("Mục tiêu: học Python")
```

Lệnh đầu tạo liên kết giữa tên `name` và chuỗi. Lệnh thứ hai in hai đối số với dấu cách ở giữa. Lệnh cuối in chuỗi mục tiêu.

</details>

## 9. Những lỗi thường gặp

| Biểu hiện | Nguyên nhân có thể | Cách xử lý |
| --- | --- | --- |
| Không thấy thay đổi sau khi chạy | Tệp chưa lưu hoặc đang chạy tệp khác. | Lưu tệp và kiểm tra đường dẫn trong lệnh terminal. |
| `NameError` | Dùng tên biến chưa được gán hoặc viết sai. | Gán giá trị trước khi dùng và kiểm tra chữ hoa, chữ thường. |
| `SyntaxError` | Thiếu dấu nháy hoặc dấu ngoặc đóng. | Kiểm tra các cặp dấu trong lời gọi hàm. |
| Không có nút chạy Python | Extension chưa cài hoặc trình thông dịch chưa được chọn. | Kiểm tra extension Python và chọn **Python: Select Interpreter**. |
| Không tìm thấy tệp | Terminal đang ở thư mục khác hoặc đường dẫn sai. | Kiểm tra thư mục hiện tại và đường dẫn tới tệp. |
| Tệp có tên `first_program.py.txt` | Trình quản lý tệp đã thêm phần mở rộng văn bản. | Đổi tên để tệp kết thúc bằng `.py`. |

## 10. Giải thích bằng lời của bạn

- Vì sao cần lưu tệp trước khi kiểm tra thay đổi?
- Khi nào `print(message)` có thể gây `NameError`?
- Nếu nút Run không xuất hiện, bạn có thể chạy tệp bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1

Tệp mã Python thông thường nên có tên nào?

A. `first_program.py`  
B. `first_program.txt`  
C. `first_program.png`  
D. `first_program.py.txt`

**Đáp án:** A. **Giải thích:** Phần mở rộng `.py` là quy ước thông dụng cho tệp mã nguồn Python.

### Câu 2

Đoạn mã `message = "Hello World"` rồi `print(message)` in gì?

A. `message`  
B. `Hello World`  
C. `message = Hello World`  
D. `NameError`

**Đáp án:** B. **Giải thích:** Tên `message` đã được gán chuỗi trước khi được tra cứu trong lời gọi `print()`.

### Câu 3

Với `message = "Hello World"`, lệnh `print("message")` in gì?

A. `Hello World`  
B. Chuỗi rỗng  
C. `message`  
D. Lỗi cú pháp

**Đáp án:** C. **Giải thích:** Dấu nháy tạo chuỗi chứa chữ `message`, nên không cần tra cứu biến.

### Câu 4

Bạn sửa lời chào nhưng terminal vẫn hiển thị bản cũ. Nên kiểm tra gì trước?

A. Cài lại hệ điều hành.  
B. Đổi tên mọi biến.  
C. Xóa thư mục dự án.  
D. Lưu tệp và kiểm tra đúng tệp đang được chạy.

**Đáp án:** D. **Giải thích:** Nội dung chưa lưu hoặc chạy nhầm đường dẫn đều có thể khiến kết quả không đổi.

### Câu 5

Terminal đang ở `Python Project`, tệp nằm trong `Basic`. Lệnh nào chạy đúng tệp nếu lệnh Python là `python`?

A. `python Basic/first_program.py`  
B. `python Basic`  
C. `python first_program.txt`  
D. `print Basic/first_program.py`

**Đáp án:** A. **Giải thích:** Đường dẫn tương đối chỉ đến tệp trong thư mục con `Basic`.

### Câu 6

Phát biểu sau đúng hay sai? Một thư mục mới và rỗng có thể được mở trong VS Code.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** VS Code có thể mở thư mục rỗng để bạn tạo tệp và thư mục con.

### Câu 7

Phát biểu sau đúng hay sai? Muốn dùng `print()` để in chuỗi, phải cài một thư viện riêng.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** `print()` là hàm dựng sẵn của Python.

## 12. Luyện thêm

Dự đoán đầu ra của đoạn mã sau, sau đó chạy để kiểm tra.

```python
message = "Hello World"
print(message)
message = "Hello World with Python"
print(message)
```

<details>
<summary>Đối chiếu kết quả</summary>

```text
Hello World
Hello World with Python
```

Tên `message` được gán lại trước lời gọi `print()` thứ hai. Mỗi lần in dùng giá trị đang gắn với tên tại thời điểm đó.

</details>

## 13. Tóm tắt kiến thức

- Tạo thư mục, mở trong VS Code và lưu mã vào tệp có phần mở rộng `.py`.
- Chọn trình thông dịch Python, chạy đúng tệp và xem kết quả trong terminal.
- `print("message")` in văn bản, còn `print(message)` tra cứu giá trị của tên.
- Sau mỗi lần sửa, lưu và chạy lại để kiểm tra đầu ra.

## 14. Tài liệu tham khảo

1. [Getting Started with Python in VS Code](https://code.visualstudio.com/docs/python/python-tutorial) — cài extension, chọn trình thông dịch và chạy tệp.
2. [Python Tutorial — An Informal Introduction](https://docs.python.org/3/tutorial/introduction.html) — chuỗi và biểu thức cơ bản.
3. [Python — print()](https://docs.python.org/3/library/functions.html#print) — tham số và hành vi mặc định của hàm.

