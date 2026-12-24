---
id: "pyai--01"
title: "Biến, số, Boolean, chuỗi, ngày giờ và toán tử"
description: "Bạn sẽ biết cách gán tên cho dữ liệu, chọn kiểu số, xử lý chuỗi và ngày giờ, rồi kết hợp toán tử để tính toán và kiểm tra điều kiện."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["python", "tri-tue-nhan-tao", "bien-so", "chuoi-ngay-gio"]
objectives:
  - "Giải thích cách biến liên kết tên với giá trị và phân biệt các kiểu số, Boolean, chuỗi, ngày giờ."
  - "So sánh số thực với Decimal và Fraction, đồng thời chọn kiểu phù hợp cho từng phép tính."
  - "Vận dụng toán tử số học, so sánh, logic và các phương thức chuỗi để giải quyết tình huống nhỏ."
  - "Tính khoảng thời gian giữa hai mốc và diễn giải giới hạn của phép tính ngày, tháng, năm."
prerequisites:
  - "Khuyến nghị biết Không yêu cầu kinh nghiệm lập trình; cần biết sử dụng máy tính và thao tác với tệp"
assessment: true
---

# Biến, số, Boolean, chuỗi, ngày giờ và toán tử

> [!SUMMARY] Tóm tắt nhanh
> Bài này giới thiệu cách Python biểu diễn những dữ liệu cơ bản và cách tính toán, so sánh chúng. Đây là nền để đọc, làm sạch và phân tích dữ liệu trong các phần sau.

## 1. Tổng quan

Một chương trình dữ liệu bắt đầu từ những giá trị như số lượng đơn hàng, giá, tên sản phẩm và thời điểm giao dịch. Python gắn các giá trị đó với tên dễ nhớ, sau đó cho phép tính toán hoặc kiểm tra điều kiện. Mỗi kiểu dữ liệu có hành vi riêng: số dùng cho phép tính, chuỗi dùng cho văn bản, Boolean dùng cho trạng thái đúng hoặc sai. Bài đầu này đặt nền cho các cấu trúc chứa nhiều phần tử được học trong “Series và danh sách: tạo, truy cập, cập nhật và xử lý phần tử”.

## 2. Mục tiêu học tập

- [ ] Giải thích cách biến liên kết tên với giá trị và phân biệt các kiểu số, Boolean, chuỗi, ngày giờ.
- [ ] So sánh số thực với Decimal và Fraction, đồng thời chọn kiểu phù hợp cho từng phép tính.
- [ ] Vận dụng toán tử số học, so sánh, logic và các phương thức chuỗi để giải quyết tình huống nhỏ.
- [ ] Tính khoảng thời gian giữa hai mốc và diễn giải giới hạn của phép tính ngày, tháng, năm.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Không yêu cầu kinh nghiệm lập trình; cần biết sử dụng máy tính và thao tác với tệp. Bài giải thích đủ để học độc lập. Bạn chỉ cần nhớ rằng dữ liệu có thể là số hoặc văn bản, và chương trình thực hiện lệnh theo thứ tự từ trên xuống dưới.

## 4. Thử đoán trước

1. Nếu gán `gia = 12.5`, tên `gia` lưu trực tiếp một con số hay tham chiếu tới một giá trị?
2. Vì sao `0.1 + 0.2` đôi khi không hiển thị đúng bằng `0.3`?
3. Muốn tính số ngày giữa hai mốc ngày, nên dùng phép trừ trên chuỗi hay trên đối tượng ngày?

## 5. Kiến thức cốt lõi

### 5.1. Biến và kiểu dữ liệu

**Variable** (biến) là tên được gắn với một đối tượng giá trị. Gán bằng dấu `=`:

```python
so_luong = 3
ten_san_pham = "ca phe"
con_hang = True
```

Có thể kiểm tra kiểu bằng `type(so_luong)`. Tên biến nên mô tả ý nghĩa, dùng chữ thường và dấu gạch dưới. Python phân biệt chữ hoa chữ thường; `gia` và `Gia` là hai tên khác nhau.

### 5.2. Các kiểu số

**Integer** (số nguyên, `int`) biểu diễn số không có phần thập phân. Giá trị `int` không bị giới hạn ở một số bit cố định như kiểu số nguyên máy ở nhiều ngôn ngữ; kích thước thực tế bị giới hạn bởi bộ nhớ khả dụng. `int.bit_length()` cho biết số bit cần để biểu diễn trị tuyệt đối ở dạng nhị phân, không tính dấu và không có số 0 đứng đầu.

**Float** (số dấu phẩy động, `float`) biểu diễn gần đúng các số thực bằng dấu chấm thập phân hoặc dạng mũ. Do lưu trữ nhị phân hữu hạn, một số thập phân như 0.1 không được biểu diễn chính xác tuyệt đối. Với giá trị hữu hạn, `as_integer_ratio()` cho biết tỷ số số nguyên chính xác mà float đang biểu diễn; `int(x)` bỏ phần lẻ về phía 0, còn `x - int(x)` tính phần còn lại.

**Complex** (số phức, `complex`) có dạng $a + bi$, trong đó $a,b$ là số thực và $i^2=-1$. Python viết đơn vị ảo bằng `j`, chẳng hạn `2 + 3j`. Phần thực và ảo đọc bằng `.real`, `.imag`; mô-đun là độ dài đến gốc tọa độ, pha là góc:

```python
import cmath

z = 2 + 3j
do_lon = abs(z)
goc = cmath.phase(z)
```

### 5.3. Boolean và phép logic

**Boolean** (giá trị luận lý, `bool`) chỉ có `True` hoặc `False`. Biểu thức so sánh như `gia < 100` tạo ra Boolean. Toán tử `and`, `or`, `not` lần lượt biểu diễn đồng thời đúng, ít nhất một điều kiện đúng và phủ định. XOR đúng khi hai đầu vào khác nhau; NAND là phủ định của AND; NOR là phủ định của OR.

```python
a, b = True, False
xor = a != b
nand = not (a and b)
nor = not (a or b)
```

### 5.4. Chuỗi và văn bản

**String** (chuỗi, `str`) là dãy ký tự Unicode bất biến. Có thể truy cập từng ký tự bằng chỉ số, nhưng không thể sửa trực tiếp một ký tự tại chỗ; tạo chuỗi mới bằng cách nối hoặc dùng phương thức. Chuỗi không phải “mảng byte” trong Python 3; byte là kiểu riêng `bytes`.

```python
ten = "Lan"
san_pham = "sổ tay"
print(ten.upper(), san_pham.lower())
print(" ".join([ten, "đặt", san_pham]))
```

`lower()` và `upper()` chuẩn hóa chữ thường/hoa để so khớp; `casefold()` hữu ích hơn cho so sánh không phân biệt hoa thường trong nhiều ngôn ngữ. Có thể dùng `in` để tìm chuỗi con.

### 5.5. Ngày và thời gian

**Datetime** (ngày giờ) trong thư viện chuẩn `datetime` gồm các lớp như `date`, `time`, `datetime` và `timedelta`. Hai đối tượng `date` có thể trừ nhau để được `timedelta`, rồi đọc `.days`. Tháng có độ dài khác nhau, nên không tồn tại một phép đổi cố định từ ngày sang tháng hoặc năm. Muốn tính tuổi lịch hoặc số tháng lịch cần quy ước rõ ràng, hoặc thư viện chuyên dụng; múi giờ cũng cần được xét khi so sánh thời điểm thực tế.

### 5.6. Toán tử và mô-đun số học

**Arithmetic operator** (toán tử số học) gồm `+`, `-`, `*`, `/`, `//` (chia lấy phần nguyên), `%` (phần dư), `**` (lũy thừa). Toán tử so sánh gồm `==`, `!=`, `<`, `<=`, `>`, `>=`; chúng tạo Boolean. `and`, `or`, `not` kết hợp điều kiện. Độ ưu tiên có thể gây bất ngờ, vì vậy dùng ngoặc để thể hiện ý định.

Thư viện chuẩn cung cấp các công cụ chuyên biệt:

| Công cụ | Đặc điểm | Thường dùng khi |
|---|---|---|
| `decimal.Decimal` | Số thập phân với quy tắc làm tròn xác định | Tiền hoặc phép tính cần kiểm soát biểu diễn thập phân |
| `fractions.Fraction` | Phân số chính xác, bất biến và có thể băm | Tỷ số hữu tỉ chính xác |
| `math` | Hàm toán học cho số thực | Căn bậc hai, lượng giác, hằng số pi |
| `statistics` | Thống kê toán học cho dữ liệu số | Trung bình, trung vị, phương sai, độ trải |

`Decimal` nên được tạo từ chuỗi khi cần tránh đưa sai số float vào: `Decimal("0.1")`. Tách phần nguyên và thập phân có thể dùng `to_integral_value(rounding=ROUND_DOWN)` và phép trừ, với cách làm tròn được chọn rõ. `Fraction` có thể tạo từ hai số nguyên, chuỗi như `"3/4"` hoặc số hữu tỉ khác; `1 / f` lấy nghịch đảo, còn `divmod(a, b)` trả thương nguyên và số dư khi các giá trị phù hợp. `math.pi` giúp tính chu vi, diện tích hình tròn; hình chữ nhật dùng dài nhân rộng, ellipse dùng công thức diện tích $pi ab$ nếu $a,b$ là hai bán trục.

### 5.7. Chuyển đổi nhị phân

Hàm `bin(n)` trả biểu diễn nhị phân có tiền tố `0b`. Với số không âm nhỏ hơn 100, chỉ cần truyền số nguyên vào. Có thể bỏ tiền tố bằng lát cắt `[2:]`. Đây là biểu diễn ký hiệu; nếu cần lưu đúng số bit cố định, phải chọn độ rộng và quy ước dấu riêng.

## 6. Giải thích chi tiết

Kiểu dữ liệu quyết định phép toán có nghĩa ra sao. `"2" + "3"` nối văn bản thành `"23"`, trong khi `2 + 3` cho tổng số học. Chuyển kiểu có chủ đích bằng `int()`, `float()` hoặc định dạng đầu vào phù hợp; không nên dựa vào việc Python tự đoán.

> [!TIP] Chọn kiểu số
> Dùng `int` cho số đếm, `float` cho tính toán gần đúng, `Decimal` cho quy tắc thập phân và `Fraction` cho tỷ số chính xác. Chọn kiểu theo yêu cầu nghiệp vụ, không chỉ theo cách hiển thị.

> [!WARNING] So sánh float
> Không nên kiểm tra kết quả float bằng đẳng thức khi sai số làm tròn có thể xuất hiện. Với phép tính gần đúng, dùng `math.isclose(a, b)` và chọn ngưỡng phù hợp với bài toán.

Phép trừ hai ngày cho số ngày chính xác giữa hai mốc lịch, nhưng không trực tiếp trả “số tháng”. Ví dụ, hai khoảng cùng số ngày có thể đi qua số tháng khác nhau. Với ngày giờ có múi giờ, cần so sánh các thời điểm có thông tin múi giờ nhất quán; thời gian địa phương có thể đổi theo quy tắc múi giờ.

Các hàm trong `statistics` nhận dữ liệu số. Phương sai tổng thể và phương sai mẫu khác nhau ở mẫu số: hàm `variance` dùng cho mẫu, còn `pvariance` dùng cho toàn bộ tổng thể. Khoảng biến thiên (range) đơn giản là giá trị lớn nhất trừ nhỏ nhất; cần dữ liệu không rỗng.

Toán tử chia lấy phần dư cũng cần chú ý dấu. Trong Python, `//` làm tròn xuống, không phải luôn cắt phần thập phân về 0; vì thế `-7 // 3` là `-3`. Dùng ngoặc khi kết hợp phép tính và điều kiện để mã dễ đọc.

Một chuỗi tên khách hàng và danh sách sản phẩm có thể ghép thành dòng đơn hàng bằng f-string. Chỉ nên định dạng sau khi đã kiểm tra kiểu và nội dung đầu vào. Việc tìm từ không phân biệt chữ hoa thường nên chuẩn hóa cả chuỗi cần tìm và văn bản, hoặc dùng `casefold()`.

## 7. Ví dụ minh họa

Giả sử cửa hàng ghi một đơn gồm khách “Mai”, sản phẩm “Bình nước”, giá 12.5 và thời điểm đặt ngày 2025-03-10. Ta muốn tạo dòng mô tả, kiểm tra giá dưới 100, và đổi giá sang nhị phân ở dạng số nguyên gần nhất để minh họa chuyển đổi.

```python
from datetime import date
import math

khach = "Mai"
san_pham = "Bình nước"
gia = 12.5
ngay_dat = date(2025, 3, 10)
ngay_giao = date(2025, 3, 13)

mo_ta = f"{khach} đặt {san_pham}"
duoi_100 = gia < 100
so_nguyen_gia = int(gia)
nhi_phan = bin(so_nguyen_gia)
so_ngay = (ngay_giao - ngay_dat).days
gan_bang = math.isclose(0.1 + 0.2, 0.3)

print(mo_ta, duoi_100, nhi_phan, so_ngay, gan_bang)
```

Từng bước: f-string chèn tên vào văn bản; phép so sánh tạo Boolean; `int(gia)` bỏ phần lẻ về phía 0 trước khi `bin` đổi số nguyên; phép trừ ngày tạo khoảng thời gian; `isclose` kiểm tra gần bằng. Giá trị ngày chênh lệch và các kết quả số trong ví dụ này có thể tính tay, không đại diện cho dữ liệu thị trường.

## 8. Thực hành

Giả sử một đơn có khách tên “An”, hai sản phẩm “Bút” và “Vở”, tổng tiền là 24.75 và ngày bắt đầu xử lý là 2025-04-02. Tự viết đoạn chương trình in mô tả đơn, kiểm tra tổng tiền lớn hơn 20, tách ngày khỏi phần ngày giờ nếu tự tạo thêm một `datetime`, và tính biểu diễn nhị phân của phần nguyên tổng tiền.

- [ ] Gán tên khách, tên sản phẩm và số tiền vào biến có tên rõ nghĩa.
- [ ] Dùng f-string để tạo mô tả đơn.
- [ ] Dùng toán tử so sánh để tạo Boolean.
- [ ] Dùng `int()` rồi `bin()` để đổi phần nguyên.
- [ ] Tạo hai ngày và tính số ngày chênh lệch.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
from datetime import date

khach = "An"
san_pham = "Bút và Vở"
tong_tien = 24.75
ngay_bat_dau = date(2025, 4, 2)
ngay_ket_thuc = date(2025, 4, 5)

mo_ta = f"{khach} đặt {san_pham}"
vuot_20 = tong_tien > 20
nhi_phan = bin(int(tong_tien))
so_ngay = (ngay_ket_thuc - ngay_bat_dau).days
print(mo_ta, vuot_20, nhi_phan, so_ngay)
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm `=` với `==`** — `=` gán giá trị cho tên, còn `==` kiểm tra hai giá trị có bằng nhau không.
- **Nhầm `float` với số thập phân chính xác** — `float` là biểu diễn gần đúng; chọn `Decimal` khi quy tắc thập phân quan trọng.
- **Nhầm chuỗi với dãy byte** — `str` là văn bản Unicode; `bytes` là dữ liệu byte.
- **Nhầm khoảng ngày với số tháng** — `timedelta` cho khoảng ngày/giây, không tự suy ra số tháng lịch.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích biến là gì bằng một ví dụ tên và giá trị.
2. Khi nào bạn chọn `int`, `float`, `Decimal` hoặc `Fraction`?
3. Vì sao phép so sánh và phép logic hữu ích khi kiểm tra dữ liệu?
4. Bạn sẽ xử lý thế nào nếu yêu cầu tính số tháng giữa hai ngày?

## 11. Câu hỏi ôn tập

### Câu 1

Kiểu nào phù hợp để lưu số lượng sản phẩm nguyên?

A. `str`, vì số lượng thường xuất hiện trong báo cáo  
B. `int`, vì giá trị đếm không cần phần thập phân  
C. `complex`, vì kiểu này chứa được phần thực  
D. `datetime`, vì mỗi sản phẩm có thể gắn với thời điểm  

**Đáp án:** B. **Giải thích:** `int` biểu diễn số nguyên; các kiểu còn lại dành cho văn bản, số phức hoặc thời gian.

### Câu 2

Phép nào cho biết một số nguyên cần bao nhiêu bit để biểu diễn trị tuyệt đối, không tính dấu và số 0 đầu?

A. `len(str(n))`  
B. `bin(n)`  
C. `n.bit_length()`  
D. `type(n)`  

**Đáp án:** C. **Giải thích:** `bit_length()` trả số bit của trị tuyệt đối ở dạng nhị phân.

### Câu 3

Với `z = 2 + 3j`, thuộc tính nào cho biết phần ảo?

A. `z.imag`  
B. `z.real`  
C. `z.phase`  
D. `z.modulus`  

**Đáp án:** A. **Giải thích:** `.imag` là phần ảo; phần thực nằm ở `.real`, còn pha và mô-đun cần hàm thích hợp.

### Câu 4

(chọn nhiều) Cách nào có thể tính XOR, NAND hoặc NOR từ hai Boolean `a` và `b`?

A. XOR dùng `a != b`  
B. NAND dùng `not (a and b)`  
C. NOR dùng `not (a or b)`  
D. NOR dùng `a and b`  

**Đáp án:** A, B, C. **Giải thích:** XOR đúng khi hai giá trị khác nhau; NAND và NOR lần lượt phủ định AND và OR.

### Câu 5

Đúng hay sai: Chuỗi `str` trong Python 3 là một dãy byte có thể sửa trực tiếp từng ký tự tại chỗ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `str` là chuỗi Unicode bất biến; `bytes` mới là kiểu dữ liệu byte riêng.

### Câu 6

Muốn lấy số ngày giữa hai đối tượng `date`, cách nào phù hợp?

A. Nối hai ngày thành chuỗi rồi lấy độ dài  
B. Chia năm của ngày đầu cho tháng của ngày sau  
C. Dùng `date.today()` bất kể hai mốc cần so sánh  
D. Trừ hai đối tượng ngày rồi đọc thuộc tính `.days`  

**Đáp án:** D. **Giải thích:** Phép trừ hai đối tượng `date` tạo `timedelta`, trong đó `.days` là số ngày chênh lệch.

### Câu 7

Tự luận ngắn: Vì sao không nên dùng một hằng số cố định để đổi mọi khoảng ngày thành số tháng?

**Đáp án:** Vì độ dài tháng lịch không cố định. Muốn tính số tháng cần xác định quy ước lịch và cách xử lý ngày ở đầu, cuối tháng.

## 12. Tóm tắt kiến thức

- Biến gắn tên với giá trị; kiểu dữ liệu quyết định phép toán phù hợp.
- `int`, `float`, `complex`, `Decimal` và `Fraction` có đặc tính biểu diễn khác nhau.
- Boolean kết hợp điều kiện bằng `and`, `or`, `not`; XOR, NAND, NOR có thể dựng từ các phép này.
- Chuỗi là văn bản Unicode bất biến; phương thức chuỗi giúp tìm kiếm và chuẩn hóa cách viết.
- `datetime` hỗ trợ thao tác ngày giờ; khoảng ngày không tự chuyển thành tháng lịch.
- Toán tử số học, so sánh và các mô-đun chuẩn giúp giải quyết phép tính thông dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Lập trình Python cho trí tuệ nhân tạo”.
- Python Language Reference: Expressions
- Python Standard Library: `decimal`, `fractions`, `math`, `statistics`, `datetime`
- Unicode Standard

## 14. Bài học tiếp theo

[Series và danh sách: tạo, truy cập, cập nhật và xử lý phần tử](./02-series-va-danh-sach-tao-truy-cap-cap-nhat-va-xu-ly.md) sẽ giúp bạn gom nhiều giá trị thành cấu trúc có thể truy cập và xử lý theo thứ tự.
