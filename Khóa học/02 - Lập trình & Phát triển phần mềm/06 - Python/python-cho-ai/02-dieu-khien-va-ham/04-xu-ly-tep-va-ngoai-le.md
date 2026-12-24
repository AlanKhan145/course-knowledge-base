---
id: "pyai--10"
title: "Xử lý tệp và ngoại lệ"
description: "Đọc và ghi tệp văn bản, CSV, JSON an toàn; kiểm tra dữ liệu và xử lý lỗi bằng ngoại lệ có ích."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "xu-ly-tep", "ngoai-le"]
objectives:
  - "Giải thích cách mở, đọc và ghi tệp văn bản, CSV và JSON bằng with."
  - "So sánh lỗi dữ liệu, lỗi đường dẫn và ngoại lệ trong Python."
  - "Vận dụng kiểm tra đầu vào, bắt và phát sinh ngoại lệ với thông báo hữu ích."
  - "Liệt kê các bước xử lý tệp an toàn trong một quy trình dữ liệu nhỏ."
prerequisites:
  - "Comprehension, iterator và generator"
assessment: true
---

# Xử lý tệp và ngoại lệ

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu cần được đọc từ tệp, kiểm tra, xử lý rồi ghi lại; ngoại lệ giúp chương trình phản ứng rõ ràng khi một bước thất bại.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Chương trình phân tích dữ liệu thường bắt đầu bằng một tệp đầu vào và kết thúc bằng một tệp kết quả. Tệp có thể không tồn tại, sai định dạng hoặc chứa giá trị không hợp lệ, nên chỉ gọi lệnh đọc là chưa đủ. Trong bài này, ta học cách quản lý tệp văn bản, CSV và JSON, đồng thời kiểm tra dữ liệu và xử lý lỗi có chủ đích. Đây là bước nối giữa các cấu trúc dữ liệu đã học và những dự án dữ liệu ở các module sau.

## 2. Mục tiêu học tập

- [ ] Giải thích cách mở, đọc và ghi tệp văn bản, CSV và JSON bằng `with`.
- [ ] So sánh lỗi dữ liệu, lỗi đường dẫn và ngoại lệ trong Python.
- [ ] Vận dụng kiểm tra đầu vào, bắt và phát sinh ngoại lệ với thông báo hữu ích.
- [ ] Liệt kê các bước xử lý tệp an toàn trong một quy trình dữ liệu nhỏ.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Comprehension, iterator và generator](./03-comprehension-iterator-va-generator.md). Tệp là nơi dữ liệu được lưu bền vững sau khi chương trình kết thúc; danh sách và từ điển là các cấu trúc thường dùng để biểu diễn dữ liệu đã đọc. Khi lặp qua các dòng hoặc bản ghi, kiến thức về vòng lặp và hàm cũng hữu ích.

## 4. Thử đoán trước

1. Nếu quên đóng tệp sau khi đọc, điều gì có thể xảy ra?
2. CSV và JSON khác nhau thế nào về cấu trúc dữ liệu được lưu?
3. Nên báo lỗi gì khi một cột doanh thu chứa chữ thay vì số?

## 5. Kiến thức cốt lõi

### 5.1. Tệp và đường dẫn

**File** (tệp) là đơn vị lưu dữ liệu trên thiết bị. **Path** (đường dẫn) cho biết vị trí tệp. Đường dẫn tương đối được tính từ thư mục làm việc hiện tại của chương trình; đường dẫn tuyệt đối bắt đầu từ gốc hệ thống. Vì thư mục chạy có thể thay đổi, hãy xác định rõ thư mục dữ liệu thay vì dựa vào phỏng đoán.

**Encoding** (mã hóa ký tự) quy định cách chuyển chữ thành byte. Với văn bản tiếng Việt, chỉ định `encoding="utf-8"` khi mở tệp giúp tránh lỗi đọc ký tự. Chế độ `"r"` đọc, `"w"` ghi mới hoặc ghi đè, `"a"` ghi nối thêm. Chế độ ghi đè có thể xóa nội dung cũ, vì vậy hãy chọn cẩn thận.

### 5.2. Quản lý tệp với with

**Context manager** (trình quản lý ngữ cảnh) thiết lập và dọn dẹp tài nguyên tự động. Câu lệnh `with` đóng tệp ngay cả khi có ngoại lệ giữa chừng.

```python
from pathlib import Path

path = Path("data") / "ghi_chu.txt"
with path.open("w", encoding="utf-8") as file:
    file.write("Dữ liệu đã kiểm tra\n")

with path.open("r", encoding="utf-8") as file:
    noi_dung = file.read()
```

`read()` lấy toàn bộ nội dung, phù hợp tệp nhỏ. `readline()` lấy một dòng, còn lặp trực tiếp trên `file` phù hợp xử lý từng dòng và tránh giữ toàn bộ tệp lớn trong bộ nhớ.

### 5.3. CSV và JSON

**CSV** (comma-separated values, giá trị phân tách bằng dấu phẩy) thường biểu diễn bảng với hàng tiêu đề và các dòng dữ liệu. Dùng thư viện `csv` thay vì tự tách chuỗi bằng dấu phẩy, vì trường dữ liệu có thể chứa dấu phẩy hoặc dấu nháy.

**JSON** (JavaScript Object Notation, ký pháp đối tượng JavaScript) biểu diễn các giá trị lồng nhau như từ điển và danh sách. Thư viện `json` chuyển qua lại giữa văn bản JSON và kiểu Python. JSON thường phù hợp cho cấu trúc lồng nhau; CSV thuận tiện khi dữ liệu dạng bảng.

| Định dạng | Cách tổ chức thường gặp | API Python |
|---|---|---|
| Văn bản | Dòng chữ tự do | `Path.open`, `read`, `write` |
| CSV | Hàng và cột | `csv.DictReader`, `csv.DictWriter` |
| JSON | Danh sách, đối tượng lồng nhau | `json.load`, `json.dump` |

### 5.4. Ngoại lệ và kiểm tra dữ liệu

**Exception** (ngoại lệ) là tình huống bất thường được Python biểu diễn khi lệnh không thể hoàn thành bình thường. Ví dụ: `FileNotFoundError` khi không tìm thấy tệp, `PermissionError` khi thiếu quyền, `ValueError` khi giá trị không chuyển đổi được, và `json.JSONDecodeError` khi nội dung không phải JSON hợp lệ.

**Validation** (kiểm tra tính hợp lệ) là xác nhận dữ liệu đáp ứng quy tắc trước khi dùng. Chẳng hạn, doanh thu phải chuyển được thành số và không âm. `try` bao quanh phần có thể lỗi, `except` xử lý loại lỗi cụ thể, `else` chạy khi không có lỗi, còn `finally` chạy dù có lỗi hay không. Có thể dùng `raise` để phát sinh ngoại lệ khi quy tắc nghiệp vụ bị vi phạm.

```mermaid
flowchart TD
A["Mở tệp bằng with"] --> B["Đọc và phân tích"]
B --> C["Kiểm tra dữ liệu"]
C --> D["Xử lý hoặc ghi kết quả"]
B --> E["Bắt lỗi cụ thể"]
C --> E
E --> F["Thông báo hữu ích"]
```

## 6. Giải thích chi tiết

Hãy bắt lỗi ở nơi bạn có thể làm điều gì đó có ích. Nếu không tìm thấy tệp cấu hình bắt buộc, thông báo nên nêu tên tệp và cách khắc phục, thay vì tiếp tục với dữ liệu rỗng. Nếu một dòng dữ liệu sai định dạng, chương trình có thể báo dòng nào sai hoặc bỏ qua dòng đó theo chính sách đã định. Không nên bắt mọi lỗi bằng `except:` rồi im lặng; cách đó che mất lỗi lập trình như truy cập nhầm biến.

> [!TIP] Xử lý từng dòng
> Với tệp lớn, lặp từng dòng hoặc từng bản ghi giúp giảm lượng dữ liệu giữ trong bộ nhớ. Chỉ dùng `read()` khi kích thước tệp phù hợp.

> [!WARNING] Tránh ghi đè
> Chế độ `"w"` làm rỗng tệp trước khi ghi. Nếu cần giữ dữ liệu cũ, hãy dùng chế độ nối thêm hoặc ghi ra tệp kết quả riêng sau khi kiểm tra đầu vào.

Đường dẫn an toàn bắt đầu từ một thư mục dữ liệu mà chương trình kiểm soát. `pathlib.Path` giúp ghép đường dẫn theo hệ điều hành, thay vì nối chuỗi bằng dấu gạch chéo cố định. Nếu tên tệp do người dùng nhập, cần giới hạn vị trí cho phép và xác minh đường dẫn không thoát khỏi thư mục dự kiến; đừng tin tên đường dẫn tùy ý như thể nó luôn trỏ đến tệp an toàn.

Một thông báo lỗi tốt nêu thao tác thất bại, dữ liệu liên quan và bước cần sửa, nhưng không phơi bày thông tin nhạy cảm. Khi chuyển đổi kiểu, chỉ bắt `ValueError` quanh chính phép chuyển đổi. Khi phân tích JSON, bắt `JSONDecodeError` riêng. Ngoại lệ khác không liên quan nên được để lộ để người phát triển sửa đúng nguyên nhân.

## 7. Ví dụ minh họa

Giả sử nhóm phân tích nhận một tệp CSV có cột `product` và `sales`, rồi cần tính tổng doanh thu. Một cách triển khai là đọc từng bản ghi, kiểm tra ô doanh thu trước khi cộng:

```python
import csv
from pathlib import Path

path = Path("data") / "sales.csv"
total = 0.0

try:
    with path.open("r", encoding="utf-8", newline="") as file:
        for line_number, row in enumerate(csv.DictReader(file), start=2):
            raw_sales = row.get("sales", "").strip()
            try:
                sales = float(raw_sales)
            except ValueError as error:
                raise ValueError(
                    f"Dòng {line_number}: sales phải là số"
                ) from error
            if sales < 0:
                raise ValueError(f"Dòng {line_number}: sales không được âm")
            total += sales
except FileNotFoundError as error:
    raise FileNotFoundError(f"Không tìm thấy tệp: {path}") from error
```

Bước một, `Path("data") / "sales.csv"` tạo đường dẫn có cấu trúc. Bước hai, `with` bảo đảm tệp được đóng. `DictReader` ánh xạ mỗi dòng theo tên cột, và `newline=""` là cách mở được khuyến nghị khi dùng `csv`. Bước ba, mã chuyển chuỗi thành số; nếu không thành công, lỗi mới chỉ rõ số dòng và cột. Bước bốn, kiểm tra quy tắc doanh thu không âm trước khi đưa dữ liệu vào tổng. Tệp mẫu thiếu hoặc sai cột cũng nên được kiểm tra rõ trong chương trình thực tế, vì các quy tắc nghiệp vụ cần được định nghĩa theo dữ liệu dự án.

## 8. Thực hành

Tạo tệp `sales.csv` trong thư mục `data`, gồm tiêu đề `product,sales` và một vài dòng sản phẩm tự chọn. Viết chương trình tính tổng doanh thu, báo lỗi nếu tệp không tồn tại, và từ chối ô `sales` rỗng, không phải số hoặc âm.

- [ ] Dùng `Path` để ghép thư mục và tên tệp.
- [ ] Dùng `with` cùng `encoding="utf-8"` và `csv.DictReader`.
- [ ] Chuyển đổi và kiểm tra từng giá trị trước khi cộng.
- [ ] Bắt lỗi cụ thể và đưa số dòng vào thông báo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import csv
from pathlib import Path

path = Path("data") / "sales.csv"
total = 0.0
try:
    with path.open("r", encoding="utf-8", newline="") as file:
        for number, row in enumerate(csv.DictReader(file), start=2):
            raw = row.get("sales", "").strip()
            if not raw:
                raise ValueError(f"Dòng {number}: sales bị rỗng")
            try:
                value = float(raw)
            except ValueError as error:
                raise ValueError(f"Dòng {number}: sales phải là số") from error
            if value < 0:
                raise ValueError(f"Dòng {number}: sales không được âm")
            total += value
except FileNotFoundError as error:
    raise FileNotFoundError(f"Không tìm thấy {path}") from error
print(total)
```

Giải pháp duyệt từng hàng, kiểm tra trước khi cộng và giữ ngữ cảnh dòng trong lỗi. Trong ứng dụng hoàn chỉnh, có thể hiển thị lỗi thân thiện ở giao diện hoặc ghi vào nhật ký thay vì để chương trình kết thúc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đọc tệp với phân tích dữ liệu** — đọc CSV chỉ tạo bản ghi dạng chuỗi; cần chuyển kiểu và kiểm tra trước khi tính toán.
- **Nhầm `except` rộng với xử lý đầy đủ** — bắt đúng loại lỗi giúp giữ lại các lỗi ngoài dự kiến.
- **Nhầm đường dẫn tương đối với đường dẫn cố định** — đường dẫn tương đối phụ thuộc thư mục làm việc hiện tại.
- **Nhầm `write` với ghi nối tiếp** — `"w"` ghi đè nội dung cũ, `"a"` nối thêm vào cuối.

## 10. Giải thích bằng lời của bạn

1. Vì sao dùng `with` khi làm việc với tệp?
2. Khi nào CSV phù hợp hơn JSON, và khi nào ngược lại?
3. Bạn sẽ kiểm tra những điều kiện nào trước khi cộng một giá trị doanh thu?
4. Một thông báo lỗi hữu ích nên giúp người dùng biết điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Lợi ích trực tiếp của `with path.open(...) as file` là gì?

A. Tự đóng tệp khi khối lệnh kết thúc, kể cả khi phát sinh ngoại lệ  
B. Tự biến mọi dữ liệu trong tệp thành số thực  
C. Tự sửa đường dẫn sai thành đường dẫn tuyệt đối hợp lệ  
D. Tự bỏ qua những hàng không có đủ cột  

**Đáp án:** A. **Giải thích:** `with` quản lý vòng đời tệp và đóng tệp khi thoát khối; nó không chuyển đổi dữ liệu, sửa đường dẫn hay xác thực hàng.

### Câu 2

Định dạng nào thường phù hợp nhất để lưu một cấu trúc từ điển lồng nhau?

A. Văn bản thuần chỉ có một dòng  
B. CSV với một cột chứa toàn bộ dữ liệu  
C. JSON với đối tượng và danh sách lồng nhau  
D. Tệp Python chứa các câu lệnh gán biến  

**Đáp án:** C. **Giải thích:** JSON biểu diễn được đối tượng và danh sách lồng nhau. CSV hướng đến dữ liệu dạng hàng cột, còn văn bản thuần không có cấu trúc chuẩn tương đương.

### Câu 3

Giả sử chương trình không mở được `data/sales.csv` vì tệp không tồn tại. Nên bắt ngoại lệ nào để đưa ra thông báo phù hợp?

A. `TypeError`  
B. `FileNotFoundError`  
C. `ZeroDivisionError`  
D. `IndexError`  

**Đáp án:** B. **Giải thích:** `FileNotFoundError` biểu thị đường dẫn tệp cần mở không tìm thấy; các lựa chọn khác liên quan đến lỗi kiểu, chia cho không hoặc chỉ số.

### Câu 4

Khi ghi một tệp kết quả mới, cách nào giúp hạn chế vô tình làm mất tệp đầu vào?

A. Mở chính tệp đầu vào với chế độ `"w"` ngay khi bắt đầu  
B. Đọc toàn bộ dữ liệu rồi ghi đè đầu vào mà không kiểm tra  
C. Bỏ qua mọi lỗi ghi để chương trình luôn tiếp tục  
D. Ghi ra đường dẫn kết quả riêng sau khi kiểm tra dữ liệu  

**Đáp án:** D. **Giải thích:** Đường dẫn đầu ra riêng giữ nguyên đầu vào và cho phép kiểm tra trước khi ghi. Chế độ `"w"` xóa nội dung cũ; bỏ qua lỗi có thể làm mất kết quả.

### Câu 5

Giả sử dữ liệu bán hàng có thể bị rỗng, không phải số hoặc âm. Những hành động nào là kiểm tra đầu vào phù hợp trước khi cộng giá trị? (chọn nhiều)

A. Kiểm tra chuỗi không rỗng trước khi chuyển kiểu  
B. Chuyển bằng `float` và xử lý `ValueError`  
C. Chấp nhận mọi giá trị âm vì Python cộng được  
D. Từ chối giá trị nhỏ hơn không nếu quy tắc yêu cầu doanh thu không âm  

**Đáp án:** A, B, D. **Giải thích:** Cần phát hiện chuỗi rỗng, xử lý chuyển đổi thất bại và áp dụng quy tắc không âm; khả năng cộng được về mặt cú pháp không làm giá trị âm hợp lệ về nghiệp vụ.

### Câu 6

Đúng hay sai: Bắt mọi ngoại lệ bằng `except:` rồi bỏ qua lỗi luôn tạo thông báo hữu ích và giúp phát hiện lỗi lập trình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bắt quá rộng rồi im lặng che giấu cả lỗi ngoài dự kiến. Bắt ngoại lệ cụ thể và nêu nguyên nhân giúp xử lý đúng hơn.

### Câu 7

Nêu hai điểm khác nhau giữa CSV và JSON, đồng thời cho biết một nguyên tắc xử lý lỗi khi đọc dữ liệu.

**Đáp án:** CSV thường tổ chức dữ liệu theo hàng và cột, còn JSON hỗ trợ cấu trúc lồng nhau như danh sách và từ điển. Khi đọc, nên bắt ngoại lệ cụ thể tại thao tác có thể thất bại và đưa thông tin đủ để xác định lỗi.

## 12. Tóm tắt kiến thức

- Dùng `with` để tự đóng tệp; chỉ định mã hóa UTF-8 khi xử lý văn bản tiếng Việt.
- Dùng `csv` cho dữ liệu dạng bảng và `json` cho cấu trúc dữ liệu lồng nhau.
- Dùng `Path` để ghép đường dẫn rõ ràng, và kiểm soát đường dẫn đầu vào khi tên tệp do người dùng cung cấp.
- Kiểm tra dữ liệu trước khi dùng, bắt ngoại lệ cụ thể và tạo thông báo chỉ ra cách khắc phục.
- Chọn chế độ mở tệp có chủ đích vì `"w"` ghi đè còn `"a"` ghi nối thêm.

## 13. Tài liệu tham khảo

- Lập trình Python cho trí tuệ nhân tạo
- Python Tutorial: Input and Output
- Python Standard Library: `pathlib`, `csv`, `json`
- Python Tutorial: Errors and Exceptions

## 14. Bài học tiếp theo

Tiếp tục với [Kiểm thử, gỡ lỗi và tổ chức bài tập](./05-kiem-thu-go-loi-va-to-chuc-bai-tap.md) để xác nhận chương trình xử lý đúng cả dữ liệu hợp lệ lẫn tình huống lỗi.
