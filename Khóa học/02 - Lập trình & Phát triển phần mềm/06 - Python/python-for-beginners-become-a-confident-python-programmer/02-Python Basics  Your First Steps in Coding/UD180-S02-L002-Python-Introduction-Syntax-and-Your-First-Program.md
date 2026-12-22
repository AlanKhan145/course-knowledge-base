---
id: python-beginners--002
title: "Python cơ bản — Cú pháp và chương trình đầu tiên"
description: "Viết và chạy chương trình Python đầu tiên, sử dụng print(), biến và thụt lề đúng cú pháp."
order: 2
difficulty: beginner
language: vi
tags: [python, cu-phap, lap-trinh-co-ban]
objectives:
  - Giải thích được Python và vai trò của trình thông dịch.
  - Viết và chạy chương trình Hello World.
  - Phân biệt chuỗi văn bản với tên biến.
  - Sửa lỗi dấu ngoặc, dấu nháy và thụt lề cơ bản.
prerequisites:
  - Biết sử dụng trình soạn thảo và mở terminal hoặc notebook.
assessment: true
---

# Bài 02. Python cơ bản — Cú pháp và chương trình đầu tiên

**Khóa học:** Python for Beginners: Become a Confident Python Programmer  
**Module 02:** Python Basics: Your First Steps in Coding  
**Mục:** Bài 002 · VIDEO_LECTURE · Thời lượng video theo metadata 7,5 phút  
**Khóa học:** [Trang Udemy](https://www.udemy.com/course/complete-python-programming-bootcamp)

> [!SUMMARY] Tóm tắt
> Python cho phép viết chương trình bằng các câu lệnh tương đối dễ đọc. Bài này hướng dẫn in văn bản, lưu giá trị vào biến và nhận diện các lỗi cú pháp đầu tiên.

## 1. Tổng quan

Một chương trình là tập hợp chỉ dẫn được viết theo quy tắc của ngôn ngữ lập trình. Khi viết `print("Hello World")`, bạn yêu cầu Python gọi hàm `print` với một chuỗi văn bản. Kết quả mặc định được ghi ra luồng đầu ra chuẩn, thường hiển thị trong terminal hoặc vùng kết quả của notebook.

Python là ngôn ngữ lập trình cấp cao, hỗ trợ nhiều cách tổ chức chương trình và được dùng trong phát triển web, tự động hóa, phân tích dữ liệu và AI. Bạn có thể học từ ví dụ một dòng rồi dần bổ sung biến và cấu trúc điều kiện.

![Logo Python chính thức với biểu tượng hai hình rắn xanh và vàng](https://www.python.org/static/community_logos/python-logo-generic.svg "Logo Python của Python Software Foundation")

*Hình 1. Logo Python. Xem [trang logo chính thức và điều kiện sử dụng](https://www.python.org/community/logos/).*

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tự kiểm tra các mục tiêu sau.

- [ ] Giải thích được vì sao Python được gọi là ngôn ngữ cấp cao.
- [ ] Chạy một tệp Python hoặc một ô notebook và tìm được kết quả.
- [ ] Phân biệt `"message"` với `message` trong lời gọi `print()`.
- [ ] Sửa được lỗi thiếu dấu nháy, thiếu dấu ngoặc và thụt lề sai.

## 3. Kiến thức cần chuẩn bị

Bạn cần trình soạn thảo văn bản hoặc môi trường notebook như [Google Colab](https://colab.research.google.com/). Nếu dùng máy cá nhân, cài [Python 3](https://www.python.org/downloads/) và kiểm tra lệnh `python --version` hoặc `python3 --version` trong terminal. Tên lệnh phụ thuộc cách cài đặt và hệ điều hành.

Trong các ví dụ bên dưới, hãy nhập mã vào tệp `hello.py` hoặc ô mã của notebook. Các khối có nhãn `text` thể hiện kết quả dự kiến.

## 4. Thử đoán trước

1. Hai câu lệnh `print("2 + 3")` và `print(2 + 3)` có cho cùng kết quả không?
2. Nếu viết `message = "Xin chào"` rồi gọi `print("message")`, màn hình sẽ hiện gì?

Hãy ghi dự đoán trước khi chạy. Sau khi học xong, hãy giải thích từng kết quả.

## 5. Kiến thức cốt lõi

### 5.1. Python là ngôn ngữ như thế nào?

**Ngôn ngữ cấp cao** cung cấp cách biểu đạt gần với thao tác của người lập trình và thường che bớt chi tiết phần cứng. Ví dụ, `print("Hello World")` yêu cầu xuất văn bản qua một hàm có sẵn. Mức độ dễ đọc còn phụ thuộc vào cách đặt tên và tổ chức chương trình.

Python được gọi là **ngôn ngữ thông dịch** trong cách dùng phổ biến. Với CPython, triển khai phổ biến của Python, mã nguồn được phân tích và biên dịch thành bytecode trước khi bộ máy thực thi xử lý bytecode. Vì vậy, cách nói chương trình luôn chạy từng dòng chỉ là mô tả đơn giản. Một câu lệnh có thể trải trên nhiều dòng, và lỗi cú pháp trong một tệp có thể được phát hiện trước khi tệp bắt đầu thực thi.

Python có hệ sinh thái và cộng đồng lớn. Bạn có thể tìm thư viện cho nhiều lĩnh vực, đọc tài liệu và trao đổi khi gặp lỗi. Nhu cầu tuyển dụng phụ thuộc vị trí và thị trường. Việc học Python là nền tảng hữu ích cho nhiều công việc có sử dụng ngôn ngữ này.

### 5.2. Viết Hello World

Mở tệp `hello.py` và nhập dòng sau.

```python
print("Hello World")
```

Kết quả dự kiến.

```text
Hello World
```

Trong lệnh này, `print` là hàm dựng sẵn dùng để xuất giá trị. Dấu ngoặc tròn chứa các đối số truyền cho hàm. `"Hello World"` là một **chuỗi** (string), tức một giá trị văn bản. Dấu nháy đánh dấu ranh giới của chuỗi và không xuất hiện trong kết quả trên.

Có thể dùng dấu nháy đơn hoặc kép khi chúng được đóng đúng cặp.

```python
print('Xin chào')
print("Xin chào")
```

Cả hai lệnh đều in `Xin chào` trên một dòng riêng.

### 5.3. Dùng biến để lưu thông điệp

**Biến** là tên được gắn với một đối tượng. Phép gán `=` liên kết tên với giá trị ở bên phải.

```python
message = "Hello World"
print(message)
```

Ở dòng đầu, tên `message` được gắn với chuỗi. Khi thực thi dòng tiếp theo, Python tra cứu giá trị của tên đó rồi truyền giá trị vào `print()`.

So sánh ba cách viết sau.

| Mã | Kết quả khi chạy độc lập | Lý do |
| --- | --- | --- |
| `print("message")` | `message` | Xuất chuỗi có nội dung message. |
| `message = "Hello World"` rồi `print(message)` | `Hello World` | Tra cứu tên đã được gán. |
| `print(message)` khi chưa gán tên | `NameError` | Python không tìm thấy tên trong môi trường chạy. |

Sơ đồ mô tả luồng dữ liệu của ví dụ có biến.

```mermaid
flowchart TD
    A["Chuỗi Hello World"] --> B["Gán cho tên message"]
    B --> C["Tra cứu message"]
    C --> D["Gọi print"]
    D --> E["Đầu ra Hello World"]
```

Tên biến cho phép tái sử dụng giá trị. Nếu đổi chuỗi ở dòng gán, lệnh `print(message)` sẽ dùng giá trị mới.

### 5.4. Cú pháp và thụt lề

**Cú pháp** là các quy tắc xác định mã nguồn hợp lệ. Trong Python, xuống dòng thường kết thúc một câu lệnh đơn. Dấu chấm phẩy không bắt buộc ở cuối dòng. Có thể đặt nhiều câu lệnh đơn trên cùng một dòng bằng dấu chấm phẩy, nhưng nên tách dòng để dễ đọc.

Python dùng **thụt lề** để xác định các khối câu lệnh. Ví dụ, phần thụt vào sau `if` thuộc khối điều kiện.

```python
score = 8
if score >= 5:
    print("Đạt")
print("Hoàn thành")
```

Dấu `:` kết thúc dòng mở khối `if`. Khi điều kiện đúng, chương trình in `Đạt`. Lệnh cuối nằm ngoài khối nên vẫn chạy khi điều kiện sai. PEP 8 khuyến nghị dùng 4 dấu cách cho mỗi mức thụt lề. Hãy giữ cách thụt lề nhất quán và tránh trộn tab với dấu cách.

```mermaid
flowchart TD
    A["Kiểm tra score >= 5"] --> B{"Điều kiện đúng?"}
    B -- Có --> C["In Đạt"]
    B -- Không --> D["In Hoàn thành"]
    C --> D
```

Đổi `score` thành `3` để quan sát nhánh bỏ qua lệnh in `Đạt`.

## 6. Giải thích chi tiết

### 6.1. Chạy tệp và dùng chế độ tương tác

Trong terminal, chuyển đến thư mục chứa tệp rồi chạy lệnh tương ứng với máy của bạn.

```bash
python hello.py
```

Nếu máy dùng lệnh `python3`, chạy `python3 hello.py`. Trong notebook, nhập mã Python vào ô và chạy ô đó. Không nhập dấu `>>>` của dấu nhắc tương tác vào tệp mã nguồn.

| Môi trường | Cách chạy | Khi nào tiện |
| --- | --- | --- |
| Tệp `.py` | Chạy tệp từ terminal hoặc nút Run của trình soạn thảo | Lưu và chạy lại toàn bộ chương trình. |
| Python REPL | Nhập lệnh sau dấu nhắc `>>>` | Thử nhanh từng biểu thức. |
| Notebook | Chạy ô mã | Thử từng bước và xem kết quả ngay dưới ô. |

REPL là môi trường nhập và thực thi tương tác. Trong notebook hoặc REPL, tên đã gán có thể còn tồn tại trong phiên. Hãy kiểm tra lại bằng một phiên mới nếu muốn bảo đảm chương trình không phụ thuộc trạng thái cũ.

### 6.2. Văn bản và phép tính

Dấu nháy quyết định nội dung được hiểu là chuỗi. Khi không có dấu nháy, Python có thể tính biểu thức trước khi gọi hàm.

```python
print("2 + 3")
print(2 + 3)
```

```text
2 + 3
5
```

Đồ thị dưới đây biểu diễn giá trị số của một ví dụ in lần lượt `1 * 2`, `2 * 2`, `3 * 2`, `4 * 2` và `5 * 2`. Trục ngang là thứ tự ví dụ, trục dọc là giá trị in ra.

```mermaid
xychart-beta
    title "Giá trị của các phép nhân"
    x-axis ["1 × 2", "2 × 2", "3 × 2", "4 × 2", "5 × 2"]
    y-axis "Giá trị" 0 --> 10
    line [2, 4, 6, 8, 10]
```

Có thể vẽ lại đồ thị bằng mã sau trong Colab nếu môi trường có thư viện Matplotlib. Phần này là ví dụ mở rộng để luyện quan sát kết quả.

```python
import matplotlib.pyplot as plt

so_thu_tu = [1, 2, 3, 4, 5]
gia_tri = [n * 2 for n in so_thu_tu]

plt.plot(so_thu_tu, gia_tri, marker="o", color="#3776AB")
plt.title("Giá trị của phép nhân với 2")
plt.xlabel("Số nhân")
plt.ylabel("Kết quả")
plt.xticks(so_thu_tu)
plt.grid(alpha=0.3)
plt.show()
```

Mỗi điểm biểu diễn một phép nhân. Danh sách và vòng lặp trong biểu thức tạo danh sách có thể được đọc đơn giản là lấy từng số rồi nhân với 2.

## 7. Ví dụ minh họa

**Bài toán.** Viết chương trình giới thiệu tên, mục tiêu học và tổng của hai số.

1. Gán tên và mục tiêu cho hai biến để có thể sửa nội dung ở một chỗ.
2. In từng biến bằng `print()`.
3. Truyền biểu thức `7 + 5` vào `print()` để kiểm tra phép tính.

```python
name = "An"
goal = "Học Python"
print(name)
print(goal)
print(7 + 5)
```

Kết quả dự kiến.

```text
An
Học Python
12
```

Nếu viết `print("7 + 5")`, kết quả sẽ là văn bản `7 + 5`. Hãy thử sửa tên và hai số, dự đoán kết quả rồi chạy lại.

## 8. Thực hành

**Bài tự làm.** Viết tệp `gioi_thieu.py` in tên của bạn, một câu nói về mục tiêu học và kết quả của phép nhân 6 với 7.

- [ ] Dùng ít nhất một biến để lưu văn bản.
- [ ] Dùng `print()` cho từng dòng đầu ra.
- [ ] Chạy chương trình và kiểm tra dòng cuối là `42`.
- [ ] Đổi giá trị của biến rồi chạy lại.

<details>
<summary>Xem một lời giải sau khi tự làm</summary>

```python
name = "An"
print(name)
print("Tôi muốn học lập trình")
print(6 * 7)
```

Dòng đầu gán chuỗi cho `name`. Lệnh tiếp theo tra cứu tên. Lệnh cuối tính tích rồi in giá trị số.

</details>

## 9. Những lỗi thường gặp

| Biểu hiện | Nguyên nhân có thể | Cách xử lý |
| --- | --- | --- |
| `SyntaxError` | Thiếu dấu ngoặc đóng hoặc dấu nháy đóng. | Kiểm tra cặp `(` và `)`, dấu nháy và vị trí lỗi được báo. |
| `NameError` | Dùng tên chưa được gán hoặc viết sai hoa thường. | Kiểm tra dòng gán và cách viết tên. |
| `IndentationError` | Khối cần thụt lề nhưng thiếu hoặc thụt sai. | Căn các câu lệnh cùng khối và dùng 4 dấu cách mỗi mức. |
| Kết quả hiện tên biến | Đặt tên biến trong dấu nháy. | Bỏ dấu nháy nếu muốn tra cứu giá trị của biến. |

> [!TIP] Đọc thông báo lỗi
> Xem loại lỗi và số dòng trong traceback. Kiểm tra cả dòng được chỉ ra và dòng ngay trước đó, vì một dấu ngoặc chưa đóng có thể làm lỗi được phát hiện muộn hơn.

## 10. Giải thích bằng lời của bạn

Hãy tự trả lời mà không nhìn lại mã mẫu.

- `print()` nhận gì và thường ghi kết quả ở đâu?
- Vì sao `print(name)` và `print("name")` có thể cho kết quả khác nhau?
- Thụt lề giúp Python nhận biết điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Kết quả của `print("4 * 3")` là gì?

A. `12`  
B. `4 * 3`  
C. `7`  
D. `NameError`

**Đáp án:** B. **Giải thích:** Dấu nháy tạo chuỗi văn bản, nên nội dung được in nguyên dạng.

### Câu 2

Sau khi chạy `x = 9`, lệnh `print(x)` in gì?

A. `9`  
B. `x`  
C. `x = 9`  
D. Không có đầu ra

**Đáp án:** A. **Giải thích:** Python tra cứu tên `x` và truyền giá trị 9 cho `print()`.

### Câu 3

Vì sao đoạn mã sau có lỗi?

```python
print("Hello World"
```

A. Python không dùng dấu nháy kép.  
B. `print` cần viết hoa chữ đầu.  
C. Thiếu dấu ngoặc tròn đóng.  
D. Thiếu dấu chấm phẩy cuối dòng.

**Đáp án:** C. **Giải thích:** Lời gọi hàm phải đóng dấu ngoặc. Dấu chấm phẩy không cần thiết ở đây.

### Câu 4

Khi `score = 3`, đoạn mã ở mục 5.4 in gì?

A. Chỉ `Đạt`  
B. Cả `Đạt` và `Hoàn thành`  
C. Không in gì  
D. Chỉ `Hoàn thành`

**Đáp án:** D. **Giải thích:** Điều kiện `score >= 5` sai, còn lệnh in cuối nằm ngoài khối.

### Câu 5

Phát biểu nào mô tả đúng việc thực thi mã trong CPython?

A. Mã luôn được chạy từng dòng mà không qua biên dịch.  
B. Mã nguồn được biên dịch thành bytecode trước khi thực thi bytecode.  
C. Mọi chương trình phải được chuyển thành mã máy độc lập trước khi chạy.  
D. Thụt lề chỉ dùng để trang trí.

**Đáp án:** B. **Giải thích:** CPython thường biên dịch mã nguồn thành bytecode rồi thực thi bằng bộ máy của nó.

### Câu 6

Phát biểu `print("name")` luôn tra cứu giá trị của biến `name` là đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** `"name"` là chuỗi. Muốn tra cứu tên, viết `print(name)` sau khi tên đã được gán.

### Câu 7

Dùng dấu chấm phẩy ở cuối mọi dòng Python là bắt buộc. Đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Một câu lệnh đơn thường kết thúc bằng xuống dòng. Dấu chấm phẩy có thể phân cách các câu lệnh đơn trên cùng dòng.

### Câu 8

PEP 8 khuyến nghị dùng 4 dấu cách cho mỗi mức thụt lề. Đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Đây là quy ước trình bày được khuyến nghị. Cú pháp yêu cầu thụt lề hợp lệ và nhất quán.

## 12. Luyện thêm

Tự sửa đoạn mã sau để in thông điệp khi điểm từ 5 trở lên. Sau đó thử cả `score = 8` và `score = 3`.

```python
score = 8
if score >= 5:
print("Đạt")
```

<details>
<summary>Đối chiếu cách sửa</summary>

```python
score = 8
if score >= 5:
    print("Đạt")
```

Lệnh `print` cần được thụt vào để tạo khối của `if`. Với điểm 3, chương trình không in thông điệp.

</details>

## 13. Tóm tắt kiến thức

- `print()` ghi các giá trị ra đầu ra chuẩn theo mặc định.
- Dấu nháy tạo chuỗi văn bản, còn tên biến được tra cứu trong môi trường thực thi.
- Python dùng thụt lề để xác định khối câu lệnh.
- Chạy lại ví dụ với dữ kiện khác giúp kiểm tra dự đoán và phát hiện lỗi.

## 14. Tài liệu tham khảo

1. [Python Tutorial — An Informal Introduction to Python](https://docs.python.org/3/tutorial/introduction.html) — số, văn bản và chuỗi.
2. [Built-in Functions — print](https://docs.python.org/3/library/functions.html#print) — hành vi và tham số của `print()`.
3. [Lexical analysis — Indentation](https://docs.python.org/3/reference/lexical_analysis.html#indentation) — quy tắc thụt lề.
4. [PEP 8](https://peps.python.org/pep-0008/#indentation) — hướng dẫn trình bày mã.
5. [Python Interpreter](https://docs.python.org/3/tutorial/interpreter.html) — chạy tệp và chế độ tương tác.
6. [CPython bytecode](https://docs.python.org/3/library/dis.html) — thông tin về bytecode của CPython.

