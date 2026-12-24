---
id: "pyai--13"
title: "Lớp, đối tượng, thuộc tính, phương thức và khởi tạo"
description: "Bạn sẽ mô hình hóa dữ liệu và hành vi bằng lớp, tạo đối tượng có trạng thái ban đầu rõ ràng và viết phương thức dễ kiểm tra."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "lap-trinh-huong-doi-tuong", "class-object"]
objectives:
  - "Giải thích sự khác nhau giữa lớp, đối tượng, thuộc tính và phương thức."
  - "Viết lớp Python có hàm khởi tạo và phương thức sử dụng trạng thái của đối tượng."
  - "So sánh cách tổ chức hướng thủ tục với hướng đối tượng trong một bài toán dữ liệu."
  - "Vận dụng lớp để biểu diễn khách hàng và thực hiện thao tác phân tích đơn giản."
prerequisites:
  - "Ôn tập: Điều khiển chương trình và hàm"
assessment: true
---

# Lớp, đối tượng, thuộc tính, phương thức và khởi tạo
> [!SUMMARY] Tóm tắt nhanh
> Lớp mô tả một kiểu đối tượng, còn đối tượng lưu dữ liệu cụ thể và cung cấp hành vi thao tác trên dữ liệu đó. Biết tổ chức các thành phần này giúp chương trình Python dễ mở rộng khi dữ liệu và nghiệp vụ AI ngày càng nhiều.

## 1. Tổng quan

Khi chương trình chỉ xử lý vài phép tính, các hàm riêng lẻ thường đã đủ rõ ràng. Khi một thực thể như khách hàng vừa có dữ liệu vừa có hành vi, gom chúng vào một cấu trúc giúp ta theo dõi và sửa đổi dễ hơn. Python hỗ trợ cả cách lập trình hướng thủ tục và hướng đối tượng. Bài này nằm ở đầu Module 3, tạo nền để đọc các khái niệm kế thừa, đa hình, module và package trong bài học tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa lớp, đối tượng, thuộc tính và phương thức.
- [ ] Viết lớp Python có hàm khởi tạo và phương thức sử dụng trạng thái của đối tượng.
- [ ] So sánh cách tổ chức hướng thủ tục với hướng đối tượng trong một bài toán dữ liệu.
- [ ] Vận dụng lớp để biểu diễn khách hàng và thực hiện thao tác phân tích đơn giản.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Điều khiển chương trình và hàm](../02-dieu-khien-va-ham/06-on-tap-dieu-khien-chuong-trinh-va-ham.md). Bài đó giúp bạn quen với biến, điều kiện, vòng lặp và cách định nghĩa hàm.

Hai ý cần nhớ: hàm nhận dữ liệu qua tham số và có thể trả kết quả; từ điển có thể lưu các cặp khóa–giá trị như tên khách hàng và số lần mua. Bài này dùng lại kiến thức hàm, nhưng đặt hàm bên trong lớp để nó có thể làm việc trực tiếp với dữ liệu của một đối tượng.

## 4. Thử đoán trước

1. Nếu tạo hai khách hàng từ cùng một khuôn mẫu, dữ liệu mua hàng của họ có tự động giống nhau không?
2. Vì sao một phương thức thường nhận tham số `self`?
3. Khi nào nên dùng một hàm độc lập, khi nào dữ liệu và hành vi nên nằm trong cùng một lớp?

## 5. Kiến thức cốt lõi

### 5.1. Hai cách tổ chức chương trình

**Procedural-oriented programming** (lập trình hướng thủ tục) tổ chức công việc thành các hàm. Ta định nghĩa hàm rồi gọi chúng ở những nơi cần thiết; trong Python, hàm cũng có thể được dùng từ module khác khi được tổ chức và nhập đúng cách.

**Object-oriented programming** (lập trình hướng đối tượng) tổ chức chương trình quanh lớp và đối tượng. Python hỗ trợ cả hai cách; đây không phải hai ngôn ngữ hay hai chế độ loại trừ nhau. Hàm phù hợp với thao tác tổng quát, còn lớp hữu ích khi dữ liệu và những thao tác gắn với dữ liệu thường đi cùng nhau.

### 5.2. Lớp và đối tượng

**Class** (lớp) là bản mô tả để tạo ra những đối tượng cùng kiểu. **Object** (đối tượng), còn gọi là **instance** (thể hiện), là một thực thể cụ thể được tạo từ lớp. Có thể hình dung lớp là khuôn làm bánh, còn mỗi chiếc bánh tạo ra là một đối tượng riêng. Khuôn quy định hình dạng chung; từng chiếc có thể có trạng thái riêng.

| Thành phần | Vai trò | Ví dụ với hình chữ nhật |
|---|---|---|
| Lớp | Mô tả cấu trúc và hành vi chung | `HinhChuNhat` |
| Đối tượng | Một thể hiện cụ thể của lớp | Một hình có chiều rộng 4, chiều cao 3 |
| Thuộc tính | Dữ liệu gắn với lớp hoặc đối tượng | `width`, `height` |
| Phương thức | Hàm được định nghĩa trong lớp | Tính diện tích |

### 5.3. Khai báo lớp, thuộc tính và phương thức

**Attribute** (thuộc tính) là dữ liệu gắn với lớp hoặc một đối tượng. Với hình chữ nhật, `width` và `height` biểu diễn chiều rộng và chiều cao. **Method** (phương thức) là hàm được khai báo trong lớp và thường được gọi thông qua đối tượng. Tham số đầu tiên của phương thức thông thường tên là `self`; đó là tham chiếu đến đối tượng hiện tại, không phải từ khóa đặc biệt của Python.

```python
class HinhChuNhat:
    """Lưu kích thước của một hình chữ nhật."""

    def __init__(self, width, height):
        self.width = width
        self.height = height

    def dien_tich(self):
        return self.width * self.height


hinh = HinhChuNhat(4, 3)
print(hinh.dien_tich())
```

Chuỗi đứng đầu thân lớp là **docstring** (chuỗi tài liệu), dùng mô tả ngắn gọn về lớp và không bắt buộc. Có thể đọc nó qua `HinhChuNhat.__doc__`. Khi gọi `hinh.dien_tich()`, Python truyền đối tượng `hinh` vào `self` một cách tự động.

### 5.4. Khởi tạo đối tượng

**Constructor** (phương thức khởi tạo) là cách gọi quen thuộc cho phần thiết lập trạng thái ban đầu của đối tượng. Trong Python, phương thức `__init__` thường làm việc này sau khi đối tượng được tạo. Nó có thể nhận các giá trị cần thiết rồi gán vào thuộc tính qua `self`, để đối tượng sẵn sàng được sử dụng.

### 5.5. Hàm cho các bài toán dữ liệu

Nhiều bài toán có thể được giải bằng hàm độc lập: giải phương trình bậc hai với đầu vào `a`, `b`, `c` và giá trị mặc định phù hợp; tìm thông tin trong danh sách câu hỏi–đáp án; hoặc trả về các thống kê của DataFrame tương tự thao tác `describe`. Một hàm lambda cũng có thể nhận hai vector dạng danh sách và chuỗi tên phép toán để cộng, trừ hoặc tính tích vô hướng. Khi dữ liệu và nhiều hành vi cần được giữ cùng nhau, lớp có thể là cách tổ chức bổ sung.

### 5.6. Nhìn luồng tạo và dùng đối tượng

```mermaid
flowchart LR
    A["Định nghĩa lớp"] --> B["Gọi lớp với dữ liệu ban đầu"]
    B --> C["Khởi tạo thuộc tính"]
    C --> D["Đối tượng sẵn sàng"]
    D --> E["Gọi phương thức"]
    E --> F["Nhận kết quả hoặc trạng thái mới"]
```

## 6. Giải thích chi tiết

Hãy phân biệt hàm với phương thức qua ngữ cảnh gọi. Hàm độc lập như `giai_phuong_trinh(a, b, c)` nhận mọi dữ liệu cần thiết qua tham số. Phương thức như `khach_hang.diem_tich_luy()` có thể đọc dữ liệu đã được lưu trong `khach_hang`. Cả hai vẫn là những cách viết mã để thực hiện hành vi; khác biệt hữu ích nằm ở nơi chúng được tổ chức và dữ liệu chúng làm việc cùng.

Trong Python, `self` là tên quy ước phổ biến. Khi viết `self.width = width`, vế trái là thuộc tính được gắn lên đối tượng hiện tại, còn vế phải là tham số được truyền vào. Nếu bỏ `self`, `width` chỉ là biến cục bộ trong phương thức và không được lưu để phương thức khác dùng về sau.

**Default values** (giá trị mặc định) có thể làm một hàm thuận tiện hơn, nhưng cần chọn giá trị hợp lý và xử lý trường hợp biên. Chẳng hạn, hàm giải phương trình bậc hai cần nhận `a`, `b`, `c`; nếu `a` bằng 0 thì biểu thức không còn là phương trình bậc hai. Không nên mặc định tùy tiện các hệ số để che đi dữ liệu đầu vào còn thiếu.

> [!TIP] Chọn cấu trúc
> Nếu dữ liệu được truyền vào rồi xử lý một lần, bắt đầu bằng hàm thường đơn giản. Nếu nhiều thao tác cùng đọc hoặc cập nhật một nhóm dữ liệu, hãy cân nhắc lớp.

> [!WARNING] Phân biệt trạng thái
> Thuộc tính đối tượng như `self.width` thuộc về từng đối tượng. Một biến khai báo trực tiếp trong thân lớp có thể là thuộc tính lớp và được các đối tượng chia sẻ; đừng dùng nó cho trạng thái cần độc lập nếu chưa hiểu rõ hành vi chia sẻ.

> [!NOTE] Tên self
> `self` không phải từ khóa. Có thể đặt tên khác về mặt cú pháp, nhưng dùng `self` là quy ước giúp người đọc hiểu ngay phương thức đang thao tác trên đối tượng nào.

## 7. Ví dụ minh họa

Giả sử cần biểu diễn khách hàng trong một bài toán phân khúc. Mỗi khách hàng có tên và số lần mua; trước mắt, phương thức chỉ phân loại theo ngưỡng số lần mua do ta đặt. Đây là ví dụ minh họa, không phải ngưỡng thống kê hay kết quả thực nghiệm.

```python
class KhachHang:
    """Lưu thông tin cơ bản của một khách hàng."""

    def __init__(self, ten, so_lan_mua):
        self.ten = ten
        self.so_lan_mua = so_lan_mua

    def nhom_mua(self):
        if self.so_lan_mua >= 5:
            return "mua thường xuyên"
        return "mua chưa thường xuyên"


khach = KhachHang("An", 6)
print(khach.nhom_mua())
```

1. Lớp `KhachHang` mô tả cấu trúc chung cho khách hàng.
2. Khi gọi `KhachHang("An", 6)`, `__init__` nhận tên và số lần mua rồi lưu vào `self.ten` và `self.so_lan_mua`.
3. `khach` là một đối tượng; nếu tạo thêm đối tượng khác, nó có thuộc tính riêng.
4. `nhom_mua` đọc trạng thái của chính đối tượng qua `self`. Ngưỡng 5 ở đây là lựa chọn tính tay để minh họa điều kiện, không phải kết luận phân tích khách hàng.

Ta cũng có thể giữ một danh sách câu hỏi–đáp án trong đối tượng có phương thức tra cứu, hoặc giữ dữ liệu cần tóm tắt rồi gọi phương thức trả thống kê. Tuy nhiên, đối với DataFrame, thao tác `describe` sẵn có thường đã thực hiện phần thống kê mô tả; không cần bọc nó vào lớp chỉ để đổi tên. Với vector dạng danh sách, phép cộng, trừ hoặc tích vô hướng có thể viết thành hàm nhận hai vector và chuỗi chỉ phép toán. Lớp có ích khi vector cần mang thêm trạng thái hoặc nhiều hành vi liên quan.

## 8. Thực hành

Tạo lớp `SanPham` lưu tên và giá bán. Viết phương thức `gia_sau_giam(phan_tram)` trả về giá sau khi giảm theo tỷ lệ phần trăm. Dùng một đối tượng để gọi phương thức; tự kiểm tra rằng dữ liệu ban đầu được khởi tạo và phép tính dùng đúng thuộc tính của đối tượng. Không cần tạo dữ liệu thật.

- [ ] Khai báo lớp và docstring mô tả ngắn.
- [ ] Viết `__init__` nhận tên và giá.
- [ ] Lưu các giá trị vào thuộc tính qua `self`.
- [ ] Viết phương thức và gọi qua một đối tượng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
class SanPham:
    """Lưu tên và giá của một sản phẩm."""

    def __init__(self, ten, gia):
        self.ten = ten
        self.gia = gia

    def gia_sau_giam(self, phan_tram):
        return self.gia * (1 - phan_tram / 100)


san_pham = SanPham("Sổ", 100)
print(san_pham.gia_sau_giam(10))
```

`__init__` lưu giá vào đối tượng. Phương thức dùng `self.gia` nên có thể tính giá giảm cho đúng sản phẩm được gọi.
</details>

## 9. Những lỗi thường gặp

- **Nhầm lớp với đối tượng** — lớp là mô tả chung; đối tượng là một thể hiện cụ thể được tạo từ lớp.
- **Nhầm thuộc tính với biến cục bộ** — `self.ten` được lưu trên đối tượng; `ten` không có `self` chỉ tồn tại trong phạm vi phương thức.
- **Nhầm `self` với từ khóa** — đây là tên tham số theo quy ước, Python truyền đối tượng vào tham số đầu tiên khi gọi phương thức qua đối tượng.
- **Nhầm mọi hàm đều cần lớp** — hàm độc lập phù hợp với phép biến đổi tổng quát; lớp phù hợp khi dữ liệu và hành vi liên quan cần đi cùng nhau.

## 10. Giải thích bằng lời của bạn

1. Hãy tự mô tả lớp và đối tượng bằng một ví dụ gần gũi.
2. Vì sao cần `self` khi lưu thuộc tính trong `__init__`?
3. Nêu một tình huống dùng hàm độc lập và một tình huống dùng lớp.
4. Mô tả điều gì xảy ra từ lúc gọi tên lớp đến lúc gọi một phương thức của đối tượng.

## 11. Câu hỏi ôn tập

### Câu 1

Trong Python, lớp thường đóng vai trò nào khi làm việc với đối tượng?

A. Một tệp văn bản chứa toàn bộ kết quả chương trình  
B. Một khuôn mô tả dữ liệu và hành vi chung để tạo đối tượng  
C. Một biến cục bộ chỉ dùng trong một vòng lặp  
D. Một giá trị số được trả về từ phương thức  

**Đáp án:** B. **Giải thích:** Lớp mô tả cấu trúc và hành vi chung; các lựa chọn còn lại mô tả tệp, biến cục bộ hoặc kết quả.

### Câu 2

Khi khai báo phương thức `dien_tich(self)` và gọi `hinh.dien_tich()`, `self` thường tham chiếu đến điều gì?

A. Đối tượng `hinh` đang gọi phương thức  
B. Lớp cha chưa được khai báo  
C. Một chuỗi tài liệu của lớp  
D. Giá trị trả về từ lần gọi trước  

**Đáp án:** A. **Giải thích:** Python truyền đối tượng gọi phương thức vào tham số đầu tiên; `self` là tên quy ước cho tham số đó.

### Câu 3

Trong đoạn mã có `self.width = width`, ý nghĩa phù hợp nhất là gì?

A. Xóa thuộc tính `width` khỏi lớp  
B. Gọi một hàm độc lập tên là `self`  
C. Lưu giá trị tham số vào thuộc tính của đối tượng hiện tại  
D. Tạo một module mới cho hình chữ nhật  

**Đáp án:** C. **Giải thích:** `self.width` là thuộc tính trên đối tượng hiện tại, được gán giá trị từ tham số `width`.

### Câu 4

Khi nào nên cân nhắc tổ chức bằng lớp? (chọn nhiều)

A. Khi một thực thể có dữ liệu và nhiều hành vi liên quan cần đi cùng nhau  
B. Khi muốn mọi phép tính, dù không liên quan, đều nằm chung một lớp  
C. Khi cần tạo nhiều đối tượng có cấu trúc chung nhưng trạng thái riêng  
D. Khi muốn tránh đặt tên cho biến trong chương trình  

**Đáp án:** A, C. **Giải thích:** Lớp hợp lý khi gom dữ liệu và hành vi liên quan, hoặc khi tạo nhiều thể hiện có cấu trúc chung. Nó không phải cách gom tùy tiện mọi phép tính.

### Câu 5

Đúng hay sai: Chuỗi tài liệu ở đầu thân lớp là bắt buộc để Python tạo được lớp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Docstring hữu ích để mô tả lớp nhưng không bắt buộc; nếu có, có thể truy cập qua `ClassName.__doc__`.

### Câu 6

Trong Python, phát biểu nào đúng về hướng thủ tục và hướng đối tượng?

A. Python chỉ hỗ trợ hướng thủ tục và không có lớp  
B. Python chỉ hỗ trợ hướng đối tượng nên không thể định nghĩa hàm  
C. Hai cách tổ chức này có thể cùng được dùng trong một chương trình Python  
D. Hai cách tổ chức này yêu cầu hai ngôn ngữ riêng biệt  

**Đáp án:** C. **Giải thích:** Python hỗ trợ hàm và lớp, vì vậy chương trình có thể kết hợp cách tổ chức hướng thủ tục với hướng đối tượng.

### Câu 7

Vì sao `__init__` thường được dùng trong một lớp Python?

**Đáp án:** `__init__` thường thiết lập trạng thái ban đầu của đối tượng sau khi đối tượng được tạo. Nó có thể nhận dữ liệu đầu vào và lưu thành thuộc tính để các phương thức sử dụng.

## 12. Tóm tắt kiến thức

- Python hỗ trợ cả cách tổ chức hướng thủ tục bằng hàm và hướng đối tượng bằng lớp, đối tượng.
- Lớp mô tả cấu trúc, còn mỗi đối tượng là một thể hiện có trạng thái riêng.
- Thuộc tính lưu dữ liệu; phương thức là hàm trong lớp, thường nhận `self` để thao tác với đối tượng gọi nó.
- `__init__` thường thiết lập thuộc tính ban đầu; docstring lớp là tùy chọn và đọc được qua `ClassName.__doc__`.
- Chọn hàm hay lớp theo mối quan hệ giữa dữ liệu và hành vi, không cần ép mọi bài toán vào cùng một cấu trúc.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- Python Classes
- Object-Oriented Programming
- Python Data Model

## 14. Bài học tiếp theo

Đọc [Kế thừa, đa hình, module và package](./02-ke-thua-da-hinh-module-va-package.md) để tìm hiểu cách mở rộng lớp và tổ chức mã Python thành các thành phần có thể tái sử dụng.
