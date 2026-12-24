---
id: "pyai--14"
title: "Kế thừa, đa hình, module và package"
description: "Giải thích và vận dụng kế thừa, đa hình, module và package để tổ chức mã Python có thể mở rộng, tái sử dụng."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["python", "tri-tue-nhan-tao", "huong-doi-tuong", "module-package"]
objectives:
  - "Giải thích cách lớp con kế thừa và ghi đè phương thức của lớp cha."
  - "So sánh thuộc tính đối tượng với biến lớp và phân biệt gán tham chiếu với sao chép."
  - "Vận dụng đa hình để xử lý các đối tượng qua cùng một giao diện."
  - "Tổ chức mã thành module và package, đồng thời sử dụng constructor phù hợp."
prerequisites:
  - "Lớp, đối tượng, thuộc tính, phương thức và khởi tạo"
assessment: true
---

# Kế thừa, đa hình, module và package
> [!SUMMARY] Tóm tắt nhanh
> Bài học cho thấy cách mở rộng lớp mà vẫn tái sử dụng mã, rồi chia chương trình thành module và package để dễ quản lý. Đây là nền tảng để xây dựng dự án dữ liệu và AI có cấu trúc.

## 1. Tổng quan
Ở bài [Lớp, đối tượng, thuộc tính, phương thức và khởi tạo](./01-lop-doi-tuong-thuoc-tinh-phuong-thuc-va-khoi-tao.md), bạn đã làm quen với lớp, đối tượng và `__init__`. Khi chương trình có nhiều loại đối tượng liên quan, viết lại cùng logic ở từng lớp dễ gây trùng lặp. Kế thừa giúp lớp mới sử dụng và mở rộng hành vi của lớp cũ; đa hình cho phép gọi cùng một phương thức trên nhiều loại đối tượng. Module và package giúp đặt mã vào những đơn vị dễ tìm, kiểm tra và tái sử dụng.

## 2. Mục tiêu học tập
- [ ] Giải thích cách lớp con kế thừa và ghi đè phương thức của lớp cha.
- [ ] So sánh thuộc tính đối tượng với biến lớp và phân biệt gán tham chiếu với sao chép.
- [ ] Vận dụng đa hình để xử lý các đối tượng qua cùng một giao diện.
- [ ] Tổ chức mã thành module và package, đồng thời sử dụng constructor phù hợp.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Lớp, đối tượng, thuộc tính, phương thức và khởi tạo](./01-lop-doi-tuong-thuoc-tinh-phuong-thuc-va-khoi-tao.md). Hãy nhớ rằng mỗi đối tượng có trạng thái riêng; phương thức là hành vi được định nghĩa trong lớp. Tham số `self` trỏ đến đối tượng hiện tại.

## 4. Thử đoán trước
1. Nếu lớp con định nghĩa lại một phương thức của lớp cha, khi gọi phương thức trên đối tượng lớp con thì phiên bản nào chạy?
2. Nếu gán `b = a` với `a` là một đối tượng, có bao nhiêu đối tượng được tạo?
3. Hai tệp Python có thể dùng lại hàm của nhau bằng cách nào?

## 5. Kiến thức cốt lõi

### 5.1. Kế thừa và lớp con
**Inheritance** (kế thừa) cho phép một lớp mới nhận thuộc tính và phương thức từ lớp khác. Lớp cung cấp hành vi chung gọi là lớp cha (**parent class**); lớp nhận và mở rộng hành vi gọi là lớp con (**child class**), còn gọi là lớp dẫn xuất (**derived class**). Python cho phép một lớp kế thừa từ một hoặc nhiều lớp.

```python
class Shape:
    def describe(self):
        return "Một hình dạng"

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
```

`Rectangle` có thể gọi `describe` dù chưa tự định nghĩa phương thức đó. Cú pháp `class Rectangle(Shape)` thể hiện quan hệ kế thừa.

### 5.2. Khởi tạo và ghi đè
**Constructor** (phương thức khởi tạo) trong Python thường là `__init__`. Nó nhận `self` làm tham số đầu tiên, gán các giá trị ban đầu cho thuộc tính của đối tượng. Mỗi lớp chỉ có một phương thức `__init__` được định nghĩa trực tiếp; có thể dùng tham số mặc định để hỗ trợ nhiều cách khởi tạo.

Lớp con có thể định nghĩa `__init__` riêng. Khi đó, nếu cần khởi tạo phần trạng thái do lớp cha quản lý, hãy gọi `super().__init__(...)`. Nếu lớp con không định nghĩa constructor, nó dùng constructor được tìm thấy theo thứ tự kế thừa, thường là của lớp cha.

**Override** (ghi đè) là định nghĩa lại phương thức cùng tên ở lớp con để thay đổi hành vi phù hợp hơn. Phương thức lớp con có thể gọi bản lớp cha qua `super()` rồi bổ sung xử lý.

```python
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "Âm thanh"

class Dog(Animal):
    def sound(self):
        return "Gâu"
```

### 5.3. Đa hình
**Polymorphism** (đa hình) nghĩa là các đối tượng khác lớp có thể được sử dụng qua cùng một giao diện, chẳng hạn cùng có phương thức `sound()`. Mã gọi phương thức không cần phân nhánh theo tên lớp, miễn là đối tượng cung cấp hành vi cần thiết.

```mermaid
flowchart TD
A["Đối tượng Animal"] --> C["Gọi sound"]
B["Đối tượng Dog"] --> C
C --> D["Mỗi lớp cung cấp hành vi phù hợp"]
```

### 5.4. Thuộc tính đối tượng và biến lớp
**Attribute** (thuộc tính) là dữ liệu gắn với đối tượng hoặc lớp. Thuộc tính như `self.name` thường là thuộc tính đối tượng: mỗi đối tượng có thể lưu giá trị riêng. **Class variable** (biến lớp) được đặt trực tiếp trong thân lớp và dùng chung theo lớp, trừ khi đối tượng tạo thuộc tính cùng tên che khuất nó.

| Đặc điểm | Thuộc tính đối tượng | Biến lớp |
|---|---|---|
| Vị trí thường gặp | Gán qua `self` | Gán trong thân lớp |
| Phạm vi dữ liệu | Riêng từng đối tượng | Chia sẻ ở cấp lớp |
| Ví dụ | `self.name` | `kind = "hình"` |

### 5.5. Tham chiếu đối tượng
Khi tạo một đối tượng, Python cấp một thực thể và biến giữ tham chiếu đến thực thể đó. Phép gán `b = a` không tạo đối tượng mới; cả `a` và `b` cùng tham chiếu một đối tượng. Muốn có bản sao độc lập, cần sao chép phù hợp, đặc biệt lưu ý khác biệt giữa sao chép nông và sâu với cấu trúc lồng nhau.

### 5.6. Module và package
**Module** (mô-đun) thường là một tệp `.py` chứa hàm, lớp hoặc hằng số. Có thể nhập thành phần bằng `import` hoặc `from ... import ...`. **Package** (gói) là cách tổ chức nhiều module trong thư mục; package thường có `__init__.py`, dù các namespace package hiện đại có thể hoạt động không cần tệp này.

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height
```

```python
from geometry import Rectangle

shape = Rectangle(3, 4)
print(shape.area())
```

## 6. Giải thích chi tiết
Kế thừa hữu ích khi lớp con thực sự là một dạng cụ thể của lớp cha và có thể dùng thay lớp cha trong ngữ cảnh tương ứng. Chẳng hạn `Rectangle` là một `Shape`. Nếu hai lớp chỉ tình cờ có vài đoạn mã giống nhau, có thể tách hàm dùng chung thay vì tạo quan hệ kế thừa gượng ép.

Đa hình giảm các nhánh kiểu `if` khi xử lý nhiều loại đối tượng. Một vòng lặp có thể gọi `.area()` trên từng hình; mỗi lớp tự tính diện tích theo cách riêng. Python thường dựa vào hành vi có sẵn thay vì bắt buộc lớp phải khai báo một giao diện cụ thể.

> [!TIP] Dùng super
> Khi constructor lớp con cần cả thuộc tính chung lẫn thuộc tính riêng, gọi `super().__init__` trước, sau đó gán thuộc tính riêng.

> [!WARNING] Trạng thái dùng chung
> Danh sách hoặc từ điển làm biến lớp sẽ được chia sẻ giữa các đối tượng. Nếu mỗi đối tượng cần dữ liệu riêng, hãy tạo nó trong `__init__` bằng `self.items = []`.

> [!NOTE] Tên tệp và import
> Tránh đặt tên module trùng với thư viện chuẩn hoặc thư viện cài thêm. Chạy chương trình từ thư mục dự án và dùng import nhất quán giúp giảm lỗi không tìm thấy module.

Module giúp giới hạn trách nhiệm: ví dụ một module chứa lớp dữ liệu, module khác chứa hàm phân tích. Package gom các module liên quan. Khi dự án lớn hơn, cấu trúc rõ ràng giúp người đọc biết nơi sửa và hỗ trợ kiểm thử từng phần.

## 7. Ví dụ minh họa
Giả sử một chương trình cần quản lý hình chữ nhật và hình vuông. Cả hai đều có thể trả về diện tích, nhưng công thức riêng. Hình vuông là trường hợp đặc biệt có hai cạnh bằng nhau.

```python
class Shape:
    def area(self):
        raise NotImplementedError("Lớp con cần định nghĩa area")

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

class Square(Rectangle):
    def __init__(self, side):
        super().__init__(side, side)
```

Bước 1: `Rectangle` kế thừa giao diện `area` từ `Shape` nhưng cung cấp cách tính bằng chiều rộng nhân chiều cao. Bước 2: `Square` tái sử dụng constructor và cách tính của `Rectangle`, truyền cùng cạnh hai lần. Bước 3: gọi `area()` trên cả hai loại hình qua cùng tên phương thức.

```python
shapes = [Rectangle(3, 4), Square(5)]
areas = [shape.area() for shape in shapes]
```

Tính tay, diện tích lần lượt là 12 và 25 đơn vị vuông. Đây là đa hình: vòng lặp chỉ cần biết mỗi đối tượng có `area`, không cần kiểm tra lớp cụ thể.

## 8. Thực hành
Tạo lớp `Report` có constructor nhận `name`, rồi lớp con `SalesReport` nhận thêm `total` và có phương thức `summary()` trả về chuỗi mô tả tên báo cáo cùng tổng doanh thu. Tạo hai đối tượng và lưu lớp vào module `reports.py`, sau đó nhập lớp trong một tệp chạy riêng.

- [ ] Định nghĩa constructor lớp cha và gán thuộc tính đối tượng.
- [ ] Dùng `super().__init__` trong constructor lớp con.
- [ ] Gọi `summary()` trên đối tượng lớp con.
- [ ] Tách lớp ra module và import đúng tên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trong `reports.py`:

```python
class Report:
    def __init__(self, name):
        self.name = name

class SalesReport(Report):
    def __init__(self, name, total):
        super().__init__(name)
        self.total = total

    def summary(self):
        return f"{self.name}: {self.total}"
```

Trong tệp chạy:

```python
from reports import SalesReport

report = SalesReport("Bán hàng", 120)
print(report.summary())
```

</details>

## 9. Những lỗi thường gặp
- **Nhầm biến lớp với thuộc tính đối tượng** — biến lớp được chia sẻ; thuộc tính qua `self` thuộc trạng thái từng đối tượng.
- **Nhầm gán tham chiếu với sao chép** — `b = a` làm hai tên cùng trỏ một đối tượng; thay đổi qua một tên có thể thấy qua tên kia.
- **Nhầm ghi đè với nạp chồng constructor** — một lớp Python chỉ có một `__init__` được định nghĩa trực tiếp; dùng tham số mặc định hoặc kiểm tra tham số để hỗ trợ cách gọi khác nhau.
- **Nhầm module với package** — module thường là một tệp; package tổ chức nhiều module trong một cấu trúc thư mục.

## 10. Giải thích bằng lời của bạn
1. Kế thừa giúp lớp con tái sử dụng điều gì từ lớp cha?
2. Khi nào bạn sẽ ghi đè một phương thức?
3. Vì sao đa hình giúp vòng lặp xử lý nhiều loại đối tượng gọn hơn?
4. Module và package khác nhau thế nào trong một dự án Python?

## 11. Câu hỏi ôn tập

### Câu 1
Trong Python, phương thức khởi tạo thường có tên nào?

A. `__start__`  
B. `__init__`  
C. `constructor`  
D. `__create__`  

**Đáp án:** B. **Giải thích:** `__init__` khởi tạo trạng thái đối tượng sau khi đối tượng được tạo.

### Câu 2
Khi lớp con định nghĩa phương thức cùng tên với lớp cha, điều gì thường xảy ra khi gọi phương thức đó trên đối tượng lớp con?

A. Python luôn gọi cả hai phiên bản theo thứ tự ngẫu nhiên.  
B. Python báo lỗi vì tên phương thức bị trùng.  
C. Phiên bản lớp con được ưu tiên theo thứ tự tìm kiếm phương thức.  
D. Phương thức lớp cha bị xóa khỏi mọi lớp.  

**Đáp án:** C. **Giải thích:** Định nghĩa ở lớp con ghi đè hành vi lớp cha khi tra cứu trên đối tượng lớp con.

### Câu 3
Giả sử `a` tham chiếu một đối tượng và thực hiện `b = a`. Nhận định nào đúng?

A. `a` và `b` cùng tham chiếu một đối tượng.  
B. Python tạo một đối tượng mới có trạng thái giống hệt.  
C. `b` nhận một bản sao sâu tự động.  
D. `a` bị xóa sau phép gán.  

**Đáp án:** A. **Giải thích:** Gán tên đối tượng tạo thêm tham chiếu, không tự sao chép thực thể.

### Câu 4
Chọn tất cả phát biểu đúng về module và package (chọn nhiều).

A. Module thường là một tệp Python có thể chứa lớp và hàm.  
B. Package bắt buộc luôn phải chứa đúng một module.  
C. `from geometry import Rectangle` có thể nhập lớp từ module `geometry`.  
D. Tên package phải trùng với tên một thư viện chuẩn.  

**Đáp án:** A, C. **Giải thích:** Module thường là tệp `.py`; cú pháp nhập minh họa việc lấy lớp từ module. Package có thể chứa nhiều module và nên tránh tên gây xung đột.

### Câu 5
Đúng hay sai: Nếu lớp con không định nghĩa `__init__` riêng, Python có thể dùng constructor được kế thừa từ lớp cha.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Constructor được tra cứu theo thứ tự kế thừa nếu lớp con không cung cấp định nghĩa riêng.

### Câu 6
Một tệp Python chứa lớp `Rectangle` được đặt tên `geometry.py`. Cách nào nhập lớp đó trong tệp khác cùng dự án?

A. `include geometry.Rectangle`  
B. `load Rectangle from geometry`  
C. `using geometry.Rectangle`  
D. `from geometry import Rectangle`  

**Đáp án:** D. **Giải thích:** Đây là cú pháp import hợp lệ của Python để nhập tên `Rectangle` từ module `geometry`.

### Câu 7
Vì sao một vòng lặp có thể gọi cùng phương thức `area()` trên đối tượng của nhiều lớp hình khác nhau mà không cần kiểm tra từng lớp?

**Đáp án:** Vì mỗi đối tượng cung cấp cùng giao diện `area()`, còn cách thực hiện cụ thể được quyết định bởi lớp của đối tượng; đó là đa hình.

## 12. Tóm tắt kiến thức
- Lớp con kế thừa thuộc tính và phương thức từ lớp cha, có thể mở rộng hoặc ghi đè hành vi.
- `__init__` khởi tạo thuộc tính; `super()` gọi hành vi tương ứng của lớp cha.
- Đa hình cho phép xử lý các loại đối tượng khác nhau qua cùng một giao diện.
- Thuộc tính đối tượng thường riêng từng đối tượng, còn biến lớp được chia sẻ.
- Phép gán tên đối tượng tạo tham chiếu; module và package tổ chức mã để tái sử dụng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình Python cho trí tuệ nhân tạo.
- Python Tutorial: Classes
- Python Tutorial: Modules
- Khái niệm kế thừa, đa hình và tổ chức package trong Python

## 14. Bài học tiếp theo
Tiếp tục với [Bài toán churn: khái niệm rời bỏ khách hàng và mục tiêu phân tích](./03-bai-toan-churn-khai-niem-roi-bo-khach-hang-va-muc.md) để hiểu bài toán dữ liệu sẽ được dùng làm ví dụ cho dự án ứng dụng.
