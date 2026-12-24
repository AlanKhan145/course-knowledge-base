---
id: "pyai--03"
title: "Từ điển, tập hợp và tuple"
description: "Chọn cấu trúc dữ liệu phù hợp, thao tác với từ điển và tập hợp, đồng thời dùng tuple để biểu diễn dữ liệu cố định."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "cau-truc-du-lieu", "tuple"]
objectives:
  - "Giải thích đặc điểm và tình huống dùng từ điển, tập hợp và tuple."
  - "Tạo, truy cập, cập nhật, duyệt và kiểm tra thành viên trong các cấu trúc phù hợp."
  - "Loại bỏ phần tử trùng lặp và dùng tuple cho dữ liệu cố định."
  - "Vận dụng cấu trúc dữ liệu để lưu thông tin về một mẫu dữ liệu."
prerequisites:
  - "Series và danh sách: tạo, truy cập, cập nhật và xử lý phần tử"
assessment: true
---

# Từ điển, tập hợp và tuple
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn chọn cách lưu dữ liệu theo quan hệ khóa–giá trị, tập hợp phần tử duy nhất hoặc nhóm giá trị cố định. Chọn đúng cấu trúc giúp truy cập và kiểm tra dữ liệu rõ ràng hơn.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Danh sách hữu ích khi cần lưu một dãy phần tử có thứ tự và có thể thay đổi. Nhưng đôi khi ta cần tìm giá trị theo một nhãn, loại bỏ trùng lặp, hoặc ghi một nhóm giá trị cố định. Python có ba cấu trúc phù hợp cho các việc đó: từ điển, tập hợp và tuple. Đây là nền tảng để biểu diễn thông tin mẫu dữ liệu trước khi học mảng và bảng dữ liệu ở các bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích đặc điểm và tình huống dùng từ điển, tập hợp và tuple.
- [ ] Tạo, truy cập, cập nhật, duyệt và kiểm tra thành viên trong các cấu trúc phù hợp.
- [ ] Loại bỏ phần tử trùng lặp và dùng tuple cho dữ liệu cố định.
- [ ] Vận dụng cấu trúc dữ liệu để lưu thông tin về một mẫu dữ liệu.

## 3. Kiến thức cần chuẩn bị
Bạn nên biết cách tạo danh sách, dùng chỉ số để truy cập phần tử và cập nhật giá trị trong [Series và danh sách: tạo, truy cập, cập nhật và xử lý phần tử](./02-series-va-danh-sach-tao-truy-cap-cap-nhat-va-xu-ly.md). Chỉ số là vị trí; khóa trong từ điển là nhãn có ý nghĩa. Phép `in` kiểm tra một phần tử có thuộc cấu trúc hay không.

## 4. Thử đoán trước
1. Nếu muốn tra tên khách hàng từ mã khách hàng, bạn sẽ dùng danh sách hay từ điển?
2. Nếu một danh sách có tên mặt hàng lặp lại, cấu trúc nào giúp lấy các tên duy nhất?
3. Vì sao tọa độ $(x, y)$ thường có thể được lưu bằng tuple?

## 5. Kiến thức cốt lõi

### 5.1. Chọn cấu trúc theo cách sử dụng
**Data structure** (cấu trúc dữ liệu) là cách tổ chức các giá trị để chương trình lưu trữ và thao tác. **Dictionary** (từ điển, kiểu `dict`) ánh xạ khóa sang giá trị. **Set** (tập hợp, kiểu `set`) giữ các phần tử duy nhất. **Tuple** (bộ giá trị, kiểu `tuple`) lưu một dãy có thứ tự, thường dùng cho nhóm giá trị không dự định thay đổi.

| Cấu trúc | Cách truy cập | Trùng lặp | Có thể cập nhật? | Ví dụ phù hợp |
|---|---|---|---|---|
| `dict` | Theo khóa | Khóa không trùng; giá trị có thể trùng | Có | Mã sản phẩm → tên sản phẩm |
| `set` | Kiểm tra thành viên, không theo vị trí | Không giữ phần tử trùng | Có thể thêm, xóa | Tập nhãn duy nhất |
| `tuple` | Theo vị trí | Có thể có giá trị trùng | Không sửa phần tử sau khi tạo | Tọa độ hoặc cấu hình cố định |

### 5.2. Tạo và thao tác với từ điển
Từ điển viết bằng dấu ngoặc nhọn, gồm các cặp `khóa: giá trị`. Khóa phải là kiểu không thay đổi được và có thể băm, chẳng hạn chuỗi, số hoặc tuple gồm các giá trị phù hợp. Chuỗi thường là khóa dễ đọc nhất. Truy cập bằng `d[key]` sẽ báo `KeyError` nếu khóa chưa có; `get` cho phép đặt giá trị mặc định.

```python
san_pham = {"SP01": "Trà", "SP02": "Cà phê"}
ten = san_pham["SP01"]
khong_ro = san_pham.get("SP03", "Chưa có")
san_pham["SP03"] = "Ca cao"
san_pham["SP02"] = "Cà phê rang"

for ma, ten_hang in san_pham.items():
    print(ma, ten_hang)

if "SP01" in san_pham:
    print("Đã biết mã sản phẩm")
```

`in` trên từ điển kiểm tra khóa, không kiểm tra giá trị. Dùng `value in d.values()` nếu cần kiểm tra một giá trị.

### 5.3. Tập hợp và loại trùng
Tập hợp phù hợp khi câu hỏi chính là “giá trị này có xuất hiện không?” hoặc “những giá trị khác nhau là gì?”. Có thể tạo tập hợp từ một danh sách bằng `set(danh_sach)`. Tập hợp rỗng phải viết `set()` vì `{}` tạo ra từ điển rỗng. Các phần tử tập hợp phải có thể băm; danh sách không thể là phần tử trực tiếp.

```python
nhan = ["mua", "mới", "mua", "khuyến mãi"]
nhan_duy_nhat = set(nhan)
nhan_duy_nhat.add("giảm giá")
nhan_duy_nhat.discard("mới")
co_nhan_mua = "mua" in nhan_duy_nhat
```

Tập hợp không cam kết thứ tự hiển thị. Nếu thứ tự xuất hiện ban đầu quan trọng, có thể dùng cách khác để loại trùng và giữ thứ tự: `list(dict.fromkeys(danh_sach))`.

### 5.4. Tuple cho nhóm giá trị cố định
Tuple được tạo bằng dấu phẩy; dấu ngoặc thường giúp dễ đọc. Tuple một phần tử cần dấu phẩy: `(7,)`, còn `(7)` chỉ là số nguyên trong ngoặc. Tuple không cho gán lại từng phần tử, nhưng nếu nó chứa một đối tượng biến đổi như danh sách thì đối tượng đó vẫn có thể được thay đổi.

```python
toa_do = (3.5, 8.0)
x, y = toa_do
kich_thuoc_mau = (120, 5)
```

Tuple thích hợp cho dữ liệu có ý nghĩa như một nhóm cố định: tọa độ, cặp giới hạn hoặc số hàng và số cột. Dùng từ điển nếu cần truy cập theo tên trường thay vì vị trí.

### 5.5. Duyệt và kiểm tra thành viên
Có thể duyệt khóa của từ điển trực tiếp, duyệt cặp bằng `.items()`, hoặc duyệt từng phần tử của tập hợp và tuple bằng `for`. Phép `in` thường diễn đạt rõ ý định. Khi cần xem phần tử theo vị trí, tuple có chỉ số như danh sách, nhưng tập hợp không có chỉ số vị trí.

```python
thong_ke = {"số": 4, "nhãn": 2}
for truong in thong_ke:
    print(truong, thong_ke[truong])

for gia_tri in ("số", "nhãn"):
    print(gia_tri)
```

### 5.6. Thông tin mẫu dữ liệu
Một mẫu dữ liệu là một đơn vị quan sát, chẳng hạn một đơn hàng hoặc một dòng khách hàng. Có thể dùng `dict` cho các trường có tên, `tuple` cho danh sách tên trường cố định, và `set` cho danh sách nhãn duy nhất.

```python
mau = {
    "ma": "DH07",
    "so_tien": 250,
    "nhan": {"online", "mới"},
}
truong_co_dinh = ("ma", "so_tien", "nhan")
```

Đây chỉ là cách biểu diễn một mẫu trong Python cơ bản. Khi làm việc với nhiều hàng và phân tích cột, DataFrame ở bài sau trong module sẽ phù hợp hơn.

## 6. Giải thích chi tiết
Từ điển thường được chọn khi dữ liệu có nhãn và cần tìm giá trị bằng nhãn đó. Nếu lưu mã và tên sản phẩm trong hai danh sách song song, người đọc phải nhớ hai vị trí tương ứng; một từ điển diễn đạt quan hệ trực tiếp hơn. Khóa phải duy nhất, nên gán lại một khóa sẽ thay giá trị cũ thay vì tạo thêm cặp cùng khóa.

Tập hợp loại trùng bằng cách giữ lại một lần xuất hiện của mỗi giá trị. Do không lưu thứ tự như danh sách, không nên dùng tập hợp khi thứ tự là một phần yêu cầu. Các phép toán tập hợp như hợp, giao và hiệu giúp so sánh nhóm giá trị.

Tuple biểu đạt nhóm giá trị theo vị trí và không cho thay phần tử sau khi tạo. Tính bất biến hữu ích khi muốn tránh vô tình sửa một cấu hình nhỏ. Tuple không tự làm cho mọi dữ liệu bên trong bất biến: tuple chứa danh sách vẫn cho phép sửa nội dung danh sách đó.

> [!TIP] Chọn theo câu hỏi
> Cần tra giá trị bằng nhãn: dùng `dict`. Cần biết phần tử có thuộc nhóm hay cần nhóm giá trị duy nhất: dùng `set`. Cần một nhóm có thứ tự cố định: cân nhắc `tuple`.

> [!WARNING] Khóa và thành viên
> `"ten" in thong_tin` kiểm tra khóa `ten`. `"Lan" in thong_tin.values()` mới kiểm tra giá trị. Đừng dựa vào thứ tự của `set` để ghép dữ liệu theo vị trí.

> [!NOTE] Tập rỗng
> `{}` là từ điển rỗng. Hãy viết `set()` khi cần khởi tạo tập hợp rỗng.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích muốn lưu thông tin của một mẫu khảo sát gồm mã mẫu, số lượt truy cập, hai nhãn có thể lặp trong dữ liệu đầu vào, và kích thước cố định gồm số hàng cùng số cột.

1. Các trường có tên (`ma`, `luot_truy_cap`, `nhan`) được lưu bằng từ điển để đọc theo nhãn.
2. Danh sách nhãn được chuyển thành tập hợp để loại trùng.
3. Kích thước hai chiều được lưu trong tuple vì đó là một cặp có thứ tự cố định.
4. Dùng `get` để đọc trường có thể chưa được cung cấp và `in` để kiểm tra nhãn.

```python
nhan_nhap = ["web", "mới", "web"]
mau = {
    "ma": "M12",
    "luot_truy_cap": 6,
    "nhan": set(nhan_nhap),
}
kich_thuoc = (3, 2)

so_luot = mau.get("luot_truy_cap", 0)
co_nhan_web = "web" in mau["nhan"]
for truong, gia_tri in mau.items():
    print(truong, gia_tri)
```

Mã mẫu và số lượt được đặt theo tình huống giả định, không phải số liệu thực nghiệm. Lý do chọn từng kiểu nằm ở cách truy cập: trường theo tên dùng `dict`, nhãn duy nhất dùng `set`, kích thước cố định dùng `tuple`.

## 8. Thực hành
Tự tạo cấu trúc lưu một mẫu dữ liệu sách gồm mã, tên, năm xuất bản, tập thể loại duy nhất và tuple gồm hai giá trị cố định: số trang và số chương. Dùng dữ liệu tự đặt, không cần số liệu thật.

- [ ] Tạo từ điển với ít nhất ba trường có tên.
- [ ] Tạo danh sách thể loại có một giá trị lặp, rồi chuyển thành tập hợp.
- [ ] Lưu số trang và số chương trong tuple.
- [ ] Dùng `.get()` để đọc một trường có thể vắng mặt.
- [ ] Dùng `in` kiểm tra một thể loại và duyệt các cặp khóa–giá trị.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm hợp lệ là:

```python
the_loai_nhap = ["Python", "Dữ liệu", "Python"]
sach = {
    "ma": "S01",
    "ten": "Nhập môn dữ liệu",
    "nam": 2020,
    "the_loai": set(the_loai_nhap),
    "kich_thuoc": (240, 12),
}

phu_de = sach.get("phu_de", "Chưa có")
co_python = "Python" in sach["the_loai"]
for truong, gia_tri in sach.items():
    print(truong, gia_tri)
```

Các giá trị chỉ minh họa cách tạo cấu trúc. Trường có nhãn nằm trong từ điển; thể loại dùng tập hợp để giữ giá trị duy nhất; cặp kích thước dùng tuple.
</details>

## 9. Những lỗi thường gặp
- **Nhầm khóa với giá trị** — `key in d` kiểm tra khóa; dùng `value in d.values()` để kiểm tra giá trị.
- **Nhầm tập hợp với danh sách** — tập hợp loại trùng và không truy cập theo chỉ số; danh sách giữ thứ tự và phần tử lặp.
- **Nhầm tuple bất biến với dữ liệu bên trong bất biến** — không gán lại được phần tử tuple, nhưng đối tượng biến đổi bên trong vẫn có thể thay đổi.
- **Nhầm `{}` là tập hợp rỗng** — `{}` tạo từ điển; tập hợp rỗng là `set()`.

## 10. Giải thích bằng lời của bạn
1. Khi nào bạn sẽ chọn từ điển thay vì danh sách?
2. Tập hợp xử lý dữ liệu trùng như thế nào, và vì sao thứ tự có thể không phù hợp?
3. Tuple khác danh sách ở điểm nào khi chương trình chạy?
4. Với một mẫu dữ liệu, bạn sẽ lưu trường có tên, nhãn duy nhất và kích thước cố định bằng cấu trúc nào? Vì sao?

## 11. Câu hỏi ôn tập

### Câu 1
Bạn cần ánh xạ mã khách hàng sang tên khách hàng. Cấu trúc nào phù hợp nhất?

A. Từ điển với mã làm khóa và tên làm giá trị  
B. Tập hợp chứa lần lượt mã rồi đến tên  
C. Tuple chỉ gồm một chuỗi ghép mã và tên  
D. Danh sách các số nguyên làm vị trí tra cứu  

**Đáp án:** A. **Giải thích:** Từ điển biểu diễn trực tiếp quan hệ khóa–giá trị; tập hợp không gắn cặp, tuple không tra theo khóa, còn danh sách đòi hỏi quy ước vị trí riêng.

### Câu 2
Câu lệnh nào tạo tập hợp rỗng trong Python?

A. `{}` vì ngoặc nhọn luôn tạo tập hợp  
B. `set()` vì `{}` được dành cho từ điển rỗng  
C. `[]` vì danh sách và tập hợp tương đương  
D. `()` vì tuple rỗng có thể thêm phần tử  

**Đáp án:** B. **Giải thích:** `set()` tạo tập hợp rỗng. `{}` là từ điển rỗng; danh sách và tuple là kiểu khác.

### Câu 3
Đoạn mã `d = {"ma": "X1"}` có biểu thức nào kiểm tra khóa `ma`?

A. `"X1" in d.keys()`  
B. `"ma" in d.values()`  
C. `"ma" in d`  
D. `d["ma"] in d`  

**Đáp án:** C. **Giải thích:** Phép `in` trên từ điển kiểm tra khóa. `d.keys()` cũng chứa khóa nhưng phương án A đang tìm giá trị `X1`, còn các biểu thức khác không kiểm tra khóa `ma` đúng cách.

### Câu 4
Đâu là nhận định đúng về tập hợp trong Python?

A. Tập hợp luôn giữ thứ tự thêm vào để truy cập bằng chỉ số  
B. Tập hợp cho phép lưu nhiều bản sao của cùng một phần tử  
C. Tập hợp chỉ chứa chuỗi, không thể chứa số nguyên  
D. Tập hợp loại phần tử trùng và không truy cập bằng chỉ số  

**Đáp án:** D. **Giải thích:** Tập hợp giữ các phần tử duy nhất và không cung cấp truy cập theo vị trí; nó có thể chứa nhiều kiểu phần tử có thể băm.

### Câu 5
Đâu là những cách tạo hoặc dùng tuple hợp lệ? (chọn nhiều)

A. `(7,)` biểu diễn tuple có một phần tử  
B. `(7)` tạo tuple một phần tử vì có ngoặc tròn  
C. `x, y = (2, 4)` gán hai phần tử lần lượt cho hai tên  
D. `kich_thuoc = (3, 2)` phù hợp để ghi một cặp giá trị theo thứ tự  

**Đáp án:** A, C, D. **Giải thích:** Tuple một phần tử cần dấu phẩy. Dấu ngoặc không đủ để tạo tuple; phép gán tháo gói và cặp kích thước là cách dùng hợp lệ.

### Câu 6
Đúng hay sai: Với `d = {"nhan": "mới"}`, biểu thức `"mới" in d` kiểm tra xem `"mới"` có phải là giá trị của từ điển hay không.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `in` trên từ điển kiểm tra khóa. Muốn kiểm tra giá trị thì dùng `"mới" in d.values()`.

### Câu 7
Vì sao một mẫu dữ liệu có các trường tên, nhóm nhãn không lặp và cặp kích thước cố định có thể được biểu diễn lần lượt bằng từ điển, tập hợp và tuple? **Đáp án:** Từ điển cho phép đọc giá trị theo tên trường. Tập hợp loại nhãn trùng, còn tuple biểu diễn cặp kích thước có thứ tự mà chương trình không dự định sửa từng phần tử.

## 12. Tóm tắt kiến thức
- `dict` lưu cặp khóa–giá trị; khóa duy nhất, có thể truy cập bằng `d[key]` hoặc an toàn hơn bằng `get` khi khóa có thể thiếu.
- `set` giữ các phần tử duy nhất, hỗ trợ kiểm tra thành viên nhưng không có chỉ số vị trí.
- `tuple` có thứ tự và không cho sửa phần tử sau khi tạo; tuple một phần tử cần dấu phẩy.
- Dùng `in` với từ điển là kiểm tra khóa; dùng `.values()` nếu cần kiểm tra giá trị.
- Với một mẫu dữ liệu, hãy chọn cấu trúc theo cách sử dụng từng trường thay vì chọn cùng một kiểu cho mọi thứ.

## 13. Tài liệu tham khảo
- Lập trình Python cho trí tuệ nhân tạo
- Python Tutorial: Data Structures
- Python Standard Library: Built-in Types

## 14. Bài học tiếp theo
Tiếp tục với [Mảng và ma trận: tạo dữ liệu, thao tác và giải hệ tuyến tính](./04-mang-va-ma-tran-tao-du-lieu-thao-tac-va-giai-he.md) để chuyển từ các cấu trúc Python cơ bản sang biểu diễn dữ liệu số nhiều chiều.
