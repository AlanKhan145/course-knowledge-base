---
id: "pyai--02"
title: "Series và danh sách: tạo, truy cập, cập nhật và xử lý phần tử"
description: "Tạo và thao tác với danh sách Python cùng Series có nhãn để tổ chức dữ liệu một chiều."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "series", "danh-sach"]
objectives:
  - "Giải thích cấu trúc và cách đánh chỉ mục của list và Series."
  - "Tạo, truy cập, cắt lát và cập nhật phần tử bằng vị trí hoặc nhãn."
  - "Vận dụng các thao tác cơ bản để xử lý một dãy dữ liệu."
  - "Tạo Series theo ngày với giá trị số nguyên ngẫu nhiên."
prerequisites:
  - "Biến, số, Boolean, chuỗi, ngày giờ và toán tử"
assessment: true
---

# Series và danh sách: tạo, truy cập, cập nhật và xử lý phần tử

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn lưu một dãy giá trị, tìm đúng phần tử và cập nhật dữ liệu an toàn. Đây là kỹ năng nền để làm việc với dữ liệu trước khi chuyển sang mảng, ma trận và DataFrame.

## 1. Tổng quan

Khi dữ liệu có thứ tự như doanh thu theo ngày hoặc tên sản phẩm, ta cần một cấu trúc chứa nhiều giá trị. Python cung cấp danh sách để lưu các phần tử theo thứ tự và cho phép thay đổi chúng. Trong phân tích dữ liệu, pandas cung cấp Series: một dãy một chiều có nhãn, mỗi giá trị đi cùng một nhãn index. Bài học tập trung vào cách khởi tạo, truy cập, cập nhật và xử lý hai cấu trúc này.

## 2. Mục tiêu học tập

- [ ] Giải thích cấu trúc và cách đánh chỉ mục của list và Series.
- [ ] Tạo, truy cập, cắt lát và cập nhật phần tử bằng vị trí hoặc nhãn.
- [ ] Vận dụng các thao tác cơ bản để xử lý một dãy dữ liệu.
- [ ] Tạo Series theo ngày với giá trị số nguyên ngẫu nhiên.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ biến dùng để đặt tên cho giá trị, còn kiểu dữ liệu cho biết giá trị đó là số, chuỗi hay dạng khác. Bài trước là [Biến, số, Boolean, chuỗi, ngày giờ và toán tử](./01-bien-so-boolean-chuoi-ngay-gio-va-toan-tu.md).

Hai khái niệm cần nhớ: vị trí trong dãy thường bắt đầu từ `0`; một giá trị ngày tháng có thể được tạo bằng `datetime` hoặc `pandas.date_range`.

## 4. Thử đoán trước

1. Với danh sách gồm ba phần tử, vị trí của phần tử cuối cùng là bao nhiêu?
2. Nếu một Series có nhãn `"thu"` và `"chi"`, làm sao yêu cầu giá trị mang nhãn `"chi"`?
3. Khi một list được gán sang biến khác, liệu hai biến có luôn là hai danh sách độc lập?

## 5. Kiến thức cốt lõi

### 5.1. Danh sách Python

**List** (danh sách) là cấu trúc có thứ tự, có thể thay đổi, viết bằng dấu ngoặc vuông. Nó có thể chứa các kiểu giá trị khác nhau, dù trong dữ liệu phân tích ta thường giữ các phần tử cùng ý nghĩa và kiểu gần nhau.

```python
doan_thu = [120, 95, 140]
ten_san_pham = ["trà", "cà phê", "nước"]
```

Danh sách thứ nhất có ba số. Phần tử đầu ở vị trí `0`, phần tử tiếp theo ở vị trí `1`. Có thể dùng chỉ số âm để tính từ cuối: `-1` là phần tử cuối.

### 5.2. Series và index

**Series** (chuỗi dữ liệu một chiều) là cấu trúc một chiều có nhãn, có thể chứa số nguyên, chuỗi, số thực hoặc đối tượng Python. Tập hợp nhãn trên trục của Series gọi là **index** (chỉ mục). Series có thể hình dung như hai dãy song song: nhãn và giá trị.

```python
import pandas as pd

diem = pd.Series([8.5, 7.0, 9.0], index=["An", "Bình", "Chi"])
```

Trong ví dụ này, `"An"`, `"Bình"`, `"Chi"` là nhãn; các số là giá trị. Nếu không truyền index, pandas tạo chỉ mục số nguyên mặc định. Series khác list ở chỗ nó hỗ trợ thao tác theo nhãn và tích hợp nhiều phép xử lý dữ liệu.

### 5.3. Truy cập, cắt lát và cập nhật

List truy cập bằng vị trí. Có thể thay phần tử tại vị trí hợp lệ bằng phép gán. Cú pháp cắt lát `danh_sach[đầu:cuối]` lấy từ đầu đến trước cuối.

```python
gia = [12, 15, 18, 20]
gia_dau = gia[0]
hai_gia_dau = gia[:2]
gia[1] = 16
```

Series có thể truy cập theo nhãn bằng `.loc` và theo vị trí bằng `.iloc`. Dùng `.loc` để diễn đạt đúng ý nghĩa dữ liệu, ví dụ cập nhật điểm của `"Bình"`; dùng `.iloc` khi thật sự muốn phần tử ở vị trí cụ thể.

```python
diem.loc["Bình"] = 7.5
diem.iloc[0]
```

### 5.4. Một số thao tác thường dùng

Với list, `append` thêm một phần tử vào cuối, `len` đếm số phần tử, `sum` cộng các số, `sorted` trả về danh sách mới đã sắp xếp. Với Series số, có thể dùng `sum`, `mean`, `min` và `max` để tính tổng, trung bình, nhỏ nhất và lớn nhất. Các phép toán pandas thường căn chỉnh dữ liệu theo nhãn index.

| Đặc điểm | List | Series |
|---|---|---|
| Cách tạo | `[2, 4, 6]` | `pd.Series([2, 4, 6])` |
| Truy cập chính | Vị trí | Nhãn qua `.loc`, vị trí qua `.iloc` |
| Nhãn tùy chỉnh | Không có sẵn | Có |
| Phù hợp | Dãy Python tổng quát | Dữ liệu một chiều có nhãn |

## 6. Giải thích chi tiết

Vị trí và nhãn là hai cách định danh khác nhau. Vị trí cho biết phần tử đứng thứ mấy trong dãy, còn nhãn cho biết phần tử đại diện cho đối tượng nào, chẳng hạn ngày hoặc mã khách hàng. Nhãn có thể không phải số thứ tự và có thể trùng nhau; nếu trùng, truy cập một nhãn có thể trả về nhiều giá trị. Vì vậy, nên dùng nhãn duy nhất khi cần định danh từng quan sát.

> [!TIP] Chọn cách truy cập
> Dùng `.loc["Bình"]` khi muốn thao tác với nhãn Bình. Dùng `.iloc[1]` khi muốn lấy phần tử ở vị trí thứ hai. Cách viết rõ ràng giúp tránh nhầm index mặc định với nhãn tùy chỉnh.

Gán list cho biến khác không tự tạo bản sao. Hai biến có thể cùng trỏ đến một list, nên thay đổi qua biến này sẽ thấy qua biến kia. Nếu cần một bản sao nông độc lập, dùng `list.copy()`; với cấu trúc lồng nhau, bản sao nông vẫn dùng chung các đối tượng con.

> [!WARNING] Chỉ số ngoài phạm vi
> Truy cập list bằng vị trí không tồn tại gây `IndexError`. Truy cập Series bằng nhãn không có trong index cũng có thể gây lỗi. Hãy kiểm tra dữ liệu hoặc dùng phương thức phù hợp trước khi cập nhật.

Series có thể nhận dữ liệu bất kỳ, nhưng trộn nhiều kiểu khiến thao tác số học và phân tích khó đoán hơn. Giữ một cột dữ liệu cùng ý nghĩa thường là lựa chọn dễ kiểm soát. Ngoài ra, phép toán giữa hai Series được ghép theo nhãn; nếu nhãn không khớp, kết quả có thể chứa giá trị thiếu thay vì ghép theo vị trí.

Để tạo index ngày tháng, `pd.date_range` sinh một dãy ngày theo tần suất chỉ định. Một bài tập trong thực hành dữ liệu là tạo Series có nhãn từ ngày đầu tháng đến ngày hiện tại, mỗi nhãn đi với một số nguyên ngẫu nhiên. Số ngẫu nhiên ở đây chỉ là dữ liệu mô phỏng, không phải quan sát thực tế. Cần cố định seed nếu muốn tái lập cùng kết quả.

## 7. Ví dụ minh họa

Giả sử cửa hàng ghi doanh thu theo ngày. Ta muốn tạo dữ liệu mẫu từ ngày đầu tháng đến hiện tại rồi sửa giá trị của ngày đầu tiên.

1. Tạo các nhãn ngày bằng `pd.date_range` với tần suất `"D"` (mỗi ngày).
2. Tạo số nguyên ngẫu nhiên có cùng số lượng với nhãn.
3. Tạo Series từ hai dãy song song.
4. Lấy giá trị theo ngày bằng `.loc`, rồi cập nhật cũng bằng `.loc`.

```python
import numpy as np
import pandas as pd

ngay_hom_nay = pd.Timestamp.today().normalize()
ngay = pd.date_range(
    start=ngay_hom_nay.replace(day=1),
    end=ngay_hom_nay,
    freq="D",
)
rng = np.random.default_rng(42)
gia_tri = rng.integers(0, 100, size=len(ngay))
doanh_thu_mau = pd.Series(gia_tri, index=ngay)
doanh_thu_mau.loc[ngay[0]] = 25
```

Các ngày là index, còn mảng số nguyên là giá trị tương ứng. Seed `42` chỉ giúp kết quả mô phỏng có thể tái lập, không làm dữ liệu trở thành số liệu thực. Giới hạn trên `100` không được lấy; dải số chỉ để minh họa cách gọi hàm. Giá trị cập nhật cuối cùng là dữ liệu gán vào nhãn ngày đầu tiên, không hàm ý doanh thu thực.

> [!NOTE] Ngày làm index
> Khi dùng ngày làm nhãn, hãy tạo đúng kiểu ngày tháng và chọn cùng quy ước múi giờ cho cả dữ liệu. Chuỗi trông giống ngày nhưng chưa chắc đã là kiểu ngày mà phép lọc thời gian cần.

## 8. Thực hành

Tạo list `nhiet_do` gồm các giá trị `28, 30, 29, 31`. Tạo Series với bốn nhãn ngày giả định `"ngay_1"` đến `"ngay_4"`. Truy cập giá trị ngày thứ ba, cập nhật thành `32`, rồi tính trung bình.

- [ ] Tạo list và kiểm tra số phần tử.
- [ ] Tạo Series với index tùy chỉnh.
- [ ] Truy cập và cập nhật bằng `.loc`.
- [ ] Tính trung bình và tự kiểm tra phép tính.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import pandas as pd

nhiet_do = [28, 30, 29, 31]
series_nhiet_do = pd.Series(
    nhiet_do,
    index=["ngay_1", "ngay_2", "ngay_3", "ngay_4"],
)
gia_tri_ngay_3 = series_nhiet_do.loc["ngay_3"]
series_nhiet_do.loc["ngay_3"] = 32
trung_binh = series_nhiet_do.mean()
```

Trước khi cập nhật, giá trị ngày thứ ba là `29`. Sau cập nhật, trung bình tính tay là $(28 + 30 + 32 + 31) / 4 = 30.25$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm vị trí với nhãn** — `iloc` nhận vị trí, còn `loc` nhận nhãn index.
- **Nhầm vị trí cuối trong cắt lát** — `danh_sach[:2]` lấy vị trí `0` và `1`, không lấy vị trí `2`.
- **Nhầm phép gán biến với sao chép list** — `b = a` khiến cả hai tên cùng tham chiếu một list.
- **Nhầm dữ liệu ngẫu nhiên với dữ liệu quan sát** — giá trị tạo bằng bộ sinh ngẫu nhiên chỉ là mô phỏng.

## 10. Giải thích bằng lời của bạn

1. List dùng để giải quyết loại nhu cầu nào trong chương trình?
2. Series bổ sung đặc điểm gì so với list?
3. Khi nào bạn sẽ chọn `.loc`, khi nào chọn `.iloc`?
4. Vì sao dữ liệu ngẫu nhiên cần được ghi rõ là mô phỏng?

## 11. Câu hỏi ôn tập

### Câu 1

List Python bắt đầu đếm vị trí từ đâu?

A. Từ `0`  
B. Từ `1`  
C. Từ `-1`  
D. Tùy từng lần chạy  

**Đáp án:** A. **Giải thích:** Chỉ số vị trí của list bắt đầu từ `0`; `-1` là chỉ số đặc biệt lấy phần tử cuối.

### Câu 2

Trong Series `s` có index là `"An"` và `"Bình"`, cách nào lấy giá trị gắn với nhãn `"Bình"`?

A. `s.iloc["Bình"]`  
B. `s.loc["Bình"]`  
C. `s[2]`  
D. `s.index("Bình")`  

**Đáp án:** B. **Giải thích:** `.loc` truy cập theo nhãn; `.iloc` dùng vị trí nguyên.

### Câu 3

Đâu là mô tả đúng về index của Series?

A. Luôn là dãy số liên tục bắt đầu từ không  
B. Chỉ chứa được chuỗi, không chứa ngày  
C. Là tập hợp nhãn trên trục của Series  
D. Là bản sao của các giá trị Series  

**Đáp án:** C. **Giải thích:** Index chứa nhãn để định danh hoặc truy cập các giá trị, có thể là số, chuỗi hoặc ngày.

### Câu 4

Phát biểu nào đúng về `b = a` khi `a` là list?

A. Python luôn sắp xếp list trước khi gán  
B. `b` trở thành bản sao sâu của `a`  
C. Các phần tử của `a` bị xóa sau phép gán  
D. Hai tên cùng tham chiếu đến cùng một list  

**Đáp án:** D. **Giải thích:** Phép gán tạo thêm tên tham chiếu, không sao chép list.

### Câu 5

Chọn tất cả phát biểu đúng về list và Series (chọn nhiều).

A. List có thứ tự và có thể cập nhật phần tử  
B. Series là cấu trúc dữ liệu hai chiều  
C. Series có thể dùng nhãn index tùy chỉnh  
D. `.iloc` dùng để truy cập Series theo nhãn chuỗi  

**Đáp án:** A, C. **Giải thích:** List có thứ tự và có thể cập nhật; Series là một chiều và hỗ trợ nhãn. `.iloc` truy cập theo vị trí.

### Câu 6

Đúng hay sai: Khi cắt `a[:2]`, list lấy cả phần tử tại vị trí `2`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm kết thúc trong slicing không được lấy, nên `a[:2]` gồm các vị trí `0` và `1`.

### Câu 7

Nêu điểm khác nhau giữa truy cập Series bằng `.loc` và `.iloc`, đồng thời cho biết trường hợp phù hợp cho từng cách.

**Đáp án:** `.loc` truy cập theo nhãn index, phù hợp khi biết mã hoặc ngày của quan sát. `.iloc` truy cập theo vị trí nguyên, phù hợp khi cần lấy phần tử đứng ở vị trí xác định.

## 12. Tóm tắt kiến thức

- List lưu các phần tử theo thứ tự, truy cập theo vị trí bắt đầu từ `0` và có thể cập nhật.
- Series là dãy một chiều có index, chứa giá trị nhiều kiểu và truy cập được bằng nhãn hoặc vị trí.
- `.loc` dùng nhãn; `.iloc` dùng vị trí; slicing bỏ qua điểm kết thúc.
- Các thao tác như thêm, đếm, tổng hợp và cập nhật giúp chuẩn bị dữ liệu cho phân tích.
- `pd.date_range` có thể tạo nhãn ngày; giá trị ngẫu nhiên là dữ liệu mô phỏng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- Python Data Model
- pandas Series
- Python Lists

## 14. Bài học tiếp theo

Học tiếp [Từ điển, tập hợp và tuple](./03-tu-dien-tap-hop-va-tuple.md) để biết thêm các cấu trúc lưu trữ phù hợp với quan hệ khóa giá trị, tập hợp duy nhất và dữ liệu bất biến.
