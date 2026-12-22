---
id: python-beginners--005
title: "Chạy mã Python từ dòng lệnh"
description: "Dùng terminal để kiểm tra thư mục hiện tại, điều hướng và chạy tệp Python bằng đường dẫn phù hợp."
order: 5
difficulty: beginner
language: vi
tags: [python, terminal, command-line, vscode]
objectives:
  - Kiểm tra thư mục làm việc hiện tại bằng pwd.
  - Dùng cd để chuyển đến thư mục chứa tệp Python.
  - Chạy tệp bằng trình thông dịch Python từ terminal.
  - Phân biệt đường dẫn tương đối và lỗi không tìm thấy tệp.
prerequisites:
  - Có Python 3 và một terminal.
  - Biết tạo tệp Python và dùng print().
assessment: true
---

# Bài 05. Chạy mã Python từ dòng lệnh

**Khóa học:** Python for Beginners: Become a Confident Python Programmer  
**Module 02:** Python Basics: Your First Steps in Coding  
**Mục:** Bài 005 · VIDEO_LECTURE · Thời lượng video theo metadata 2,6 phút  
**Khóa học:** [Trang Udemy](https://www.udemy.com/course/complete-python-programming-bootcamp)

> [!SUMMARY] Tóm tắt
> Mở terminal, kiểm tra thư mục làm việc bằng `pwd`, rồi dùng trình thông dịch Python để chạy tệp. Bạn có thể chuyển vào thư mục chứa tệp hoặc truyền đường dẫn tới tệp từ thư mục hiện tại.

## 1. Tổng quan

Nút Run trong VS Code giúp chạy nhanh tệp đang mở. Terminal cho phép bạn tự nhập lệnh gọi Python, chọn tệp cần chạy và xem kết quả. Cách này cũng hữu ích khi chạy chương trình trên máy chủ hoặc trong quy trình tự động.

Terminal là giao diện để nhập lệnh vào một **shell**, chẳng hạn PowerShell, Bash hoặc Zsh. Shell tìm và khởi động chương trình được yêu cầu. Khi bạn gọi Python kèm tên tệp, trình thông dịch đọc và thực thi mã trong tệp đó.

![Terminal tích hợp ở phần dưới cửa sổ VS Code](https://code.visualstudio.com/docs/terminal/images/basics/integrated-terminal.png "Terminal tích hợp của VS Code")

*Hình 1. Terminal tích hợp trong VS Code. [Hướng dẫn terminal của VS Code](https://code.visualstudio.com/docs/terminal/basics).*

## 2. Mục tiêu học tập

- [ ] Mở terminal và xác định thư mục làm việc hiện tại.
- [ ] Dùng `cd` để chuyển thư mục và kiểm tra lại bằng `pwd`.
- [ ] Chạy `first_program.py` bằng lệnh Python phù hợp với máy.
- [ ] Giải thích vì sao lệnh chạy có thể thất bại khi đổi thư mục.

## 3. Kiến thức cần chuẩn bị

Cài [Python 3](https://www.python.org/downloads/) và dùng terminal của hệ điều hành hoặc **Terminal > New Terminal** trong [VS Code](https://code.visualstudio.com/docs/terminal/basics). Bạn cần một tệp `first_program.py` đã lưu.

Để kiểm tra lệnh Python nào có trên máy, thử lệnh phù hợp trong terminal.

| Môi trường | Lệnh thường dùng | Ghi chú |
| --- | --- | --- |
| macOS hoặc Linux | `python3 --version` | Dùng `python3` nếu lệnh này có sẵn. |
| Windows | `py -3 --version` | Dùng khi có Python Launcher hỗ trợ lệnh `py`. |
| Windows hoặc môi trường đã cấu hình | `python --version` | Có thể dùng `python` nếu lệnh trỏ đến Python 3. |

Kết quả có dạng `Python 3.x.y`, trong đó số phiên bản cụ thể tùy bản đã cài. Nếu lệnh không được nhận diện, kiểm tra cách cài Python và cấu hình PATH. Trên Windows, cũng cần chú ý các bí danh lệnh ứng dụng có thể mở Microsoft Store.

## 4. Thử đoán trước

1. Nếu terminal đang ở thư mục dự án, lệnh `python3 first_program.py` có tìm thấy tệp nằm trong thư mục con `Basic` không?
2. Sau khi dùng `cd Basic`, đường dẫn tương đối tới tệp trong `Basic` sẽ thay đổi thế nào?

Ghi dự đoán trước khi thử các lệnh bên dưới.

## 5. Kiến thức cốt lõi

### 5.1. Thư mục làm việc hiện tại

**Thư mục làm việc hiện tại** là vị trí shell đang dùng làm mốc cho các đường dẫn tương đối. Mở terminal không bảo đảm bạn luôn ở đúng thư mục chứa tệp. Dùng `pwd` để xem vị trí hiện tại trong Bash, Zsh hoặc PowerShell.

Ví dụ, dự án có cấu trúc như sau.

```text
Python Project/
    Basic/
        first_program.py
```

Nội dung tệp `first_program.py` có thể là

```python
message = "Hello World"
print(message)
```

Đầu ra mong đợi là `Hello World`.

### 5.2. Di chuyển bằng cd

Giả sử terminal đang ở thư mục `Python Project`. Chạy lệnh sau để xem vị trí.

```bash
pwd
```

Trong Bash hoặc Zsh, bạn có thể thấy đường dẫn tương tự `/home/an/Python Project`. Đường dẫn thực tế phụ thuộc máy.

Chuyển vào thư mục con rồi xem lại vị trí.

```bash
cd Basic
pwd
```

Lúc này đường dẫn sẽ kết thúc bằng `Basic`. Dùng `cd ..` để quay về thư mục cha. Giữ đúng tên và chữ hoa của thư mục để lệnh hoạt động trên các hệ thống phân biệt hoa thường.

```mermaid
flowchart TD
    A["Python Project"] -->|"cd Basic"| B["Basic"]
    B -->|"cd .."| A
    B --> C["first_program.py"]
```

Sơ đồ biểu diễn vị trí thư mục và tệp. `cd` chuyển thư mục làm việc. Tệp Python vẫn ở vị trí cũ.

### 5.3. Gọi trình thông dịch

Khi đang ở `Basic`, chạy lệnh phù hợp với hệ điều hành và bản Python đã cài.

```bash
python3 first_program.py
```

Kết quả dự kiến

```text
Hello World
```

Trên Windows có Python Launcher, bạn có thể dùng `py -3 first_program.py`. Nếu `python --version` xác nhận lệnh `python` trỏ tới Python 3, dùng `python first_program.py` cũng được.

Lệnh gồm tên chương trình `python3` và đối số là đường dẫn tệp `first_program.py`. Nhấn Enter để thực thi. Đừng gõ dấu nhắc terminal nếu ví dụ trên màn hình có hiển thị dấu nhắc.

## 6. Giải thích chi tiết

### 6.1. Chạy từ hai vị trí

Từ thư mục `Python Project`, bạn có thể chạy trực tiếp bằng đường dẫn tới tệp con.

```bash
python3 Basic/first_program.py
```

Nếu đã chuyển vào `Basic`, dùng tên tệp.

```bash
python3 first_program.py
```

Cả hai lệnh có thể chạy cùng tệp khi được nhập ở đúng vị trí tương ứng. Trên Windows, PowerShell cũng chấp nhận dấu `/` trong ví dụ đường dẫn này. Với đường dẫn có dấu cách, đặt toàn bộ đường dẫn trong dấu nháy.

```powershell
py -3 "C:\Users\An\Python Project\Basic\first_program.py"
```

Đường dẫn trên chỉ là ví dụ. Thay bằng đường dẫn thật trên máy. Đường dẫn tuyệt đối bắt đầu từ gốc hệ thống tệp hoặc ổ đĩa, còn đường dẫn tương đối được tính từ thư mục làm việc.

![Ví dụ kết quả chương trình Python trong terminal VS Code](https://code.visualstudio.com/docs/python/images/tutorial/output-in-terminal.png "Đầu ra chương trình trong terminal")

*Hình 2. Terminal có thể hiển thị lệnh khởi chạy cùng đầu ra của chương trình. [Ví dụ chạy Python trong VS Code](https://code.visualstudio.com/docs/python/python-tutorial).*

### 6.2. So sánh nút Run và terminal

| Tiêu chí | Run trong VS Code | Lệnh trong terminal |
| --- | --- | --- |
| Cách khởi chạy | Chọn lệnh Run Python File khi đã cấu hình extension. | Nhập tên trình thông dịch và đường dẫn tệp. |
| Trình thông dịch | VS Code dùng trình thông dịch đã chọn cho thao tác chạy. | Shell tìm lệnh Python theo môi trường của nó. |
| Khi cần chú ý | Kiểm tra tệp đang mở và cấu hình Python. | Kiểm tra thư mục hiện tại, đường dẫn và phiên bản Python. |

Hai cách có thể cho cùng kết quả nếu chạy cùng mã với môi trường phù hợp. Nếu kết quả khác, hãy so sánh tệp, thư mục và trình thông dịch.

### 6.3. Số lệnh trong hai cách chạy

Đồ thị đếm số lệnh cần nhập để chạy một tệp từ thư mục dự án trong ví dụ này. Các lệnh kiểm tra như `pwd` không được tính.

```mermaid
xychart-beta
    title "Số lệnh để chạy tệp từ thư mục dự án"
    x-axis ["Đường dẫn trực tiếp", "Chuyển thư mục"]
    y-axis "Số lệnh" 0 --> 2
    bar [1, 2]
```

Dùng đường dẫn trực tiếp cần một lệnh gọi Python. Cách còn lại cần một lệnh `cd` và một lệnh gọi Python. Số lệnh này không đo tốc độ chạy chương trình.

## 7. Ví dụ minh họa

**Bài toán.** Chạy tệp trong `Basic` và xác nhận phiên bản Python đang dùng.

1. Mở terminal tại thư mục dự án và chạy `pwd`.
2. Chạy `cd Basic` rồi `pwd` để kiểm tra vị trí mới.
3. Chạy `python3 --version` và `python3 first_program.py` nếu máy dùng lệnh `python3`.

```bash
pwd
cd Basic
pwd
python3 --version
python3 first_program.py
```

Dòng cuối dự kiến in `Hello World` nếu tệp chứa mã ở mục 5.1. Trên Windows có thể thay `python3` bằng `py -3` hoặc `python` đã xác nhận là Python 3.

## 8. Thực hành

**Bài tự làm.** Tạo tệp `Basic/loi_chao.py` chứa một lệnh in lời chào của bạn.

```python
print("Xin chào từ terminal")
```

- [ ] Từ thư mục dự án, chạy tệp bằng đường dẫn tương đối.
- [ ] Dùng `cd Basic`, kiểm tra bằng `pwd` rồi chạy lại với tên tệp.
- [ ] Ghi lại lệnh, phiên bản Python và đầu ra.
- [ ] Sửa lời chào, lưu tệp và chạy lại.

<details>
<summary>Xem một cách thực hiện</summary>

```bash
python3 Basic/loi_chao.py
cd Basic
pwd
python3 loi_chao.py
```

Cả hai lần chạy đều in `Xin chào từ terminal` nếu mã chưa thay đổi. Thay `python3` bằng lệnh Python 3 có sẵn trên máy.

</details>

## 9. Những lỗi thường gặp

| Biểu hiện | Nguyên nhân và cách xử lý |
| --- | --- |
| Không nhận diện `python3` | Kiểm tra Python đã cài và PATH. Thử lệnh phù hợp như `python --version` hoặc `py -3 --version` trên Windows. |
| `can't open file` | Kiểm tra thư mục bằng `pwd`, xem danh sách tệp bằng `ls` hoặc `dir`, rồi kiểm tra tên và đường dẫn. |
| Terminal đang hiện `>>>` | Bạn đang ở Python REPL. Gõ `exit()` để trở về shell trước khi nhập lệnh hệ thống. |
| Chạy ra lời chào cũ | Lưu tệp và kiểm tra đường dẫn của tệp đang chạy. |
| Chạy khác kết quả với nút Run | So sánh trình thông dịch, tệp và thư mục làm việc của hai cách chạy. |

> [!TIP] Kiểm tra theo thứ tự
> Khi lệnh thất bại, xem vị trí bằng `pwd`, kiểm tra tệp bằng `ls` hoặc `dir`, rồi kiểm tra phiên bản Python. Các bước này giúp khoanh vùng lỗi đường dẫn và lỗi cài đặt.

## 10. Giải thích bằng lời của bạn

- `pwd` cho biết điều gì?
- Vì sao cùng một tệp có thể được chạy bằng hai đường dẫn tương đối khác nhau?
- Khi nào nên kiểm tra phiên bản Python trong terminal?

## 11. Câu hỏi ôn tập

### Câu 1

Lệnh nào thường dùng để xem thư mục làm việc trong Bash, Zsh và PowerShell?

A. `pwd`  
B. `cd Basic`  
C. `python3 --version`  
D. `print()`

**Đáp án:** A. **Giải thích:** `pwd` hiển thị vị trí hiện tại. `cd` chuyển vị trí, còn `--version` hỏi phiên bản.

### Câu 2

Bạn đang ở `Python Project`, tệp nằm trong `Basic`. Nếu máy có lệnh `python3`, lệnh nào chạy tệp?

A. `python3 first_program.py`  
B. `python3 Basic/first_program.py`  
C. `cd first_program.py`  
D. `python3 Basic`

**Đáp án:** B. **Giải thích:** Đường dẫn tương đối đi qua thư mục `Basic` tới tệp Python.

### Câu 3

Sau khi chạy `cd Basic` từ thư mục dự án, tệp `first_program.py` nằm ngay trong thư mục hiện tại. Lệnh nào phù hợp?

A. `python3 ../first_program.py`  
B. `cd first_program.py`  
C. `python3 first_program.py`  
D. `python3 --version first_program.py`

**Đáp án:** C. **Giải thích:** Tệp ở ngay thư mục hiện tại nên tên tệp đủ để chỉ đường dẫn.

### Câu 4

Bạn thấy lỗi `can't open file`. Việc nên kiểm tra trước là gì?

A. Tăng bộ nhớ máy.  
B. Cài thêm thư viện.  
C. Đổi nội dung của `print()`.  
D. Kiểm tra thư mục hiện tại và đường dẫn tệp.

**Đáp án:** D. **Giải thích:** Trình thông dịch có thể không tìm được tệp tại đường dẫn đã truyền.

### Câu 5

Phát biểu nào đúng về đường dẫn tuyệt đối?

A. Nó luôn được tính từ thư mục hiện tại.  
B. Nó chỉ có tên tệp.  
C. Nó xác định vị trí từ gốc hệ thống tệp hoặc ổ đĩa.  
D. Nó chỉ hoạt động trong VS Code.

**Đáp án:** C. **Giải thích:** Đường dẫn tuyệt đối xác định vị trí mà không phụ thuộc thư mục làm việc hiện tại.

### Câu 6

Phát biểu sau đúng hay sai? `python3 --version` dùng để chạy nội dung tệp Python.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Tùy chọn `--version` hiển thị phiên bản trình thông dịch.

### Câu 7

Phát biểu sau đúng hay sai? Nút Run và terminal có thể chạy cùng tệp và cho cùng đầu ra.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Hai cách đều có thể gọi trình thông dịch để thực thi cùng tệp trong môi trường tương đương.

## 12. Luyện thêm

Terminal đang ở `Python Project/Basic`. Hãy viết lệnh quay về thư mục cha rồi chạy lại `first_program.py` bằng đường dẫn tương đối.

<details>
<summary>Đối chiếu lời giải</summary>

```bash
cd ..
python3 Basic/first_program.py
```

Sau `cd ..`, thư mục hiện tại là thư mục dự án. Đường dẫn mới cần có tiền tố `Basic/` để tới tệp.

</details>

## 13. Tóm tắt kiến thức

- `pwd` cho biết thư mục làm việc và `cd` chuyển thư mục.
- Lệnh gọi Python nhận đường dẫn tệp cần chạy.
- Đường dẫn tương đối phụ thuộc thư mục hiện tại. Đường dẫn tuyệt đối xác định vị trí từ gốc hệ thống tệp hoặc ổ đĩa.
- Khi chạy lỗi, kiểm tra vị trí, tên tệp và phiên bản trình thông dịch.

## 14. Tài liệu tham khảo

1. [Python — Command line and environment](https://docs.python.org/3/using/cmdline.html) — cách gọi trình thông dịch và truyền tệp.
2. [Python — Using the Python Interpreter](https://docs.python.org/3/tutorial/interpreter.html) — chạy tệp và chế độ tương tác.
3. [VS Code — Getting Started with Python](https://code.visualstudio.com/docs/python/python-tutorial) — chạy tệp bằng extension Python.
4. [PowerShell — Get-Location](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location) — xem vị trí hiện tại trong PowerShell.

