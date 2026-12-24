---
id: "webdev--18"
title: "Python: cú pháp, kiểu dữ liệu và luồng điều khiển"
description: "Nhận diện đặc điểm của Python và vận dụng cú pháp, kiểu dữ liệu, điều kiện cùng vòng lặp để viết chương trình backend nhỏ."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "python", "kieu-du-lieu", "luong-dieu-khien"]
objectives:
  - "Giải thích đặc điểm và các lĩnh vực ứng dụng phổ biến của Python."
  - "Nhận diện biến, kiểu dữ liệu cơ bản và phép chuyển đổi kiểu trong Python."
  - "Vận dụng biểu thức điều kiện và vòng lặp để xử lý dữ liệu đơn giản."
  - "Phân biệt các phong cách lập trình và lựa chọn công cụ Python phù hợp với bài toán."
prerequisites:
  - "Go: cấu trúc dữ liệu, đồng thời và dịch vụ web"
assessment: true
---

# Python: cú pháp, kiểu dữ liệu và luồng điều khiển
> [!SUMMARY] Tóm tắt nhanh
> Python giúp diễn đạt logic chương trình bằng cú pháp gọn, dễ đọc. Bài này giới thiệu kiểu dữ liệu và cách điều khiển luồng để bạn hiểu nền tảng trước khi học hàm, cấu trúc dữ liệu và ứng dụng backend.

## 1. Tổng quan
Python là ngôn ngữ bậc cao, thông dịch và đa dụng, thường được chọn khi cần viết chương trình rõ ràng hoặc thử nghiệm ý tưởng nhanh. Trong backend, Python có thể xử lý yêu cầu web, dữ liệu và các tác vụ tự động. Bài này đặt nền móng cú pháp, kiểu dữ liệu và luồng điều khiển; bài tiếp theo sẽ đi sâu vào hàm, cấu trúc dữ liệu và cách ghép chúng thành ứng dụng. Các thư viện như Django, Flask, Pandas, NumPy, TensorFlow và PyTorch cho thấy hệ sinh thái Python trải rộng ngoài web.

## 2. Mục tiêu học tập
- [ ] Giải thích đặc điểm và các lĩnh vực ứng dụng phổ biến của Python.
- [ ] Nhận diện biến, kiểu dữ liệu cơ bản và phép chuyển đổi kiểu trong Python.
- [ ] Vận dụng biểu thức điều kiện và vòng lặp để xử lý dữ liệu đơn giản.
- [ ] Phân biệt các phong cách lập trình và lựa chọn công cụ Python phù hợp với bài toán.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Go: cấu trúc dữ liệu, đồng thời và dịch vụ web](./06-go-cau-truc-du-lieu-dong-thoi-va-dich-vu-web.md). Biến là tên gắn với giá trị để chương trình dùng lại; biểu thức là cách kết hợp giá trị và phép toán để tạo ra kết quả. Python có thể tự suy ra kiểu từ giá trị được gán, nhưng người viết vẫn cần hiểu dữ liệu đang biểu diễn điều gì.

## 4. Thử đoán trước
1. Vì sao Python thường tiện để thử một ý tưởng nhỏ?
2. Nếu một biểu mẫu gửi tuổi dưới dạng chuỗi, điều gì cần làm trước khi so sánh tuổi với một số nguyên?
3. Khi cần xử lý từng mục trong danh sách, cấu trúc nào giúp tránh viết cùng một lệnh nhiều lần?

## 5. Kiến thức cốt lõi

### 5.1. Python và vị trí của nó
**Python** là ngôn ngữ lập trình **high-level** (bậc cao), **interpreted** (thông dịch) và **general-purpose** (đa dụng). Bậc cao nghĩa là cú pháp gần với cách con người mô tả bài toán hơn là chi tiết phần cứng. Thông dịch nghĩa là chương trình được thực thi thông qua môi trường Python; khi chạy, môi trường thường chuyển mã nguồn thành dạng trung gian rồi thực thi, nên không nên hiểu đơn giản rằng mọi dòng luôn được dịch riêng lẻ ngay tại thời điểm chạy. Đa dụng nghĩa là Python không giới hạn ở một loại ứng dụng.

Ngôn ngữ bậc cao giúp người viết tập trung vào logic, dễ đọc và bảo trì hơn. Môi trường thông dịch hỗ trợ chạy thử, kiểm tra ý tưởng, viết script và phân tích từng bước. Python được ưa chuộng vì cú pháp rõ, thường cần ít mã hơn cho cùng một việc, có nhiều thư viện và phù hợp cả người mới lẫn người làm dự án thực tế.

### 5.2. Cú pháp, thụt lề và biến
Python dùng dấu `=` để gán giá trị. Khối lệnh được nhận diện bằng thụt lề nhất quán thay vì cặp ngoặc nhọn. Tên biến nên mô tả ý nghĩa, chẳng hạn `user_name` hoặc `item_count`.

```python
user_name = "An"
item_count = 3
is_active = True

if is_active:
    print(user_name, item_count)
```

**Syntax** (cú pháp) là quy tắc để viết câu lệnh hợp lệ. Thụt lề không chỉ để trình bày; nó xác định câu lệnh nào thuộc khối `if`, vòng lặp hoặc hàm. Python phân biệt chữ hoa và chữ thường, vì vậy `score` và `Score` là hai tên khác nhau. Một biến có thể được gán giá trị thuộc kiểu khác sau đó, nhưng đổi kiểu tùy tiện khiến chương trình khó hiểu và dễ lỗi.

### 5.3. Kiểu dữ liệu thường gặp
**Data type** (kiểu dữ liệu) cho biết giá trị có thể biểu diễn gì và phép toán nào hợp lý với nó. `int` là số nguyên, `float` là số có phần thập phân, `str` là chuỗi văn bản, `bool` là giá trị đúng/sai. `None` biểu thị sự vắng mặt của một giá trị cụ thể.

```python
quantity = 4          # int
price = 12.5          # float
product_name = "Bút"  # str
in_stock = True       # bool
selected_item = None
```

Python cũng có cấu trúc chứa nhiều giá trị như danh sách và từ điển; phần sau sẽ khai thác sâu hơn. Có thể xem kiểu của một giá trị bằng `type(value)`. Dữ liệu nhận từ biểu mẫu hoặc yêu cầu web thường cần được kiểm tra và chuyển đổi trước khi tính toán.

| Kiểu | Dùng cho | Ví dụ |
|---|---|---|
| `int` | Số nguyên | `4` |
| `float` | Số có phần thập phân | `12.5` |
| `str` | Văn bản | `"Bút"` |
| `bool` | Đúng hoặc sai | `True` |
| `NoneType` | Chưa có giá trị | `None` |

### 5.4. Toán tử và biểu thức
Toán tử số học gồm `+`, `-`, `*`, `/`, `//`, `%` và `**`. Phép `/` tạo kết quả chia thông thường, còn `//` lấy phần nguyên theo quy tắc làm tròn xuống; `%` lấy phần dư. Toán tử so sánh như `==`, `!=`, `<`, `<=`, `>` và `>=` tạo ra giá trị Boolean. `and`, `or`, `not` kết hợp hoặc đảo điều kiện.

```python
subtotal = 3 * 20
has_discount = subtotal >= 50
is_member = True
can_apply = has_discount and is_member
```

Cần phân biệt `=` (gán) với `==` (so sánh bằng). Dùng ngoặc khi biểu thức nhiều điều kiện để làm rõ ý định, kể cả khi đã biết thứ tự ưu tiên toán tử.

### 5.5. Rẽ nhánh và lặp
**Control flow** (luồng điều khiển) là thứ tự các câu lệnh được thực hiện. `if`, `elif`, `else` chọn nhánh theo điều kiện. `for` thường duyệt qua từng phần tử của một chuỗi hoặc dãy; `while` lặp khi điều kiện còn đúng. `break` kết thúc vòng lặp hiện tại, còn `continue` bỏ qua phần còn lại của lượt hiện tại.

```python
score = 72
if score >= 80:
    result = "Tốt"
elif score >= 50:
    result = "Đạt"
else:
    result = "Cần ôn thêm"

for attempt in range(3):
    print("Lần thử", attempt + 1)
```

`range(3)` tạo các số bắt đầu từ 0 và dừng trước 3. Thụt lề phải nhất quán để Python biết câu lệnh nào nằm trong từng nhánh hay vòng lặp.

### 5.6. Phong cách lập trình và hệ sinh thái
**Paradigm** (mô hình lập trình) là cách tổ chức tư duy và mã. Python hỗ trợ **procedural programming** (lập trình thủ tục), nơi chương trình tiến hành qua các bước; **object-oriented programming** (lập trình hướng đối tượng), nơi dữ liệu và hành vi được tổ chức quanh đối tượng; và **functional programming** (lập trình hàm), chú trọng biến đổi dữ liệu bằng hàm. Bài toán nhỏ có thể viết theo thủ tục; hệ thống lớn có thể dùng lớp; xử lý dữ liệu có thể áp dụng một số ý tưởng hàm. Đây là các lựa chọn có thể kết hợp, không phải những ngăn tách biệt tuyệt đối.

Trong web, Django thường hợp với ứng dụng có cấu trúc và nhiều tính năng sẵn; Flask thường hợp với backend nhỏ hoặc API gọn cần kiểm soát linh hoạt. Pandas hỗ trợ bảng, CSV, Excel, lọc, nhóm và thống kê cơ bản; NumPy tập trung vào mảng nhiều chiều và tính toán số, đồng thời làm nền cho nhiều thư viện khoa học. TensorFlow và PyTorch là các framework nổi bật cho học máy và học sâu. Python còn được dùng trong phân tích và trực quan hóa dữ liệu, chuẩn bị dữ liệu cho machine learning, nghiên cứu, công cụ nội bộ, automation và scripting.

```mermaid
flowchart TD
    A["Bài toán"] --> B["Chọn cách tổ chức mã"]
    B --> C["Web: Django hoặc Flask"]
    B --> D["Dữ liệu: Pandas hoặc NumPy"]
    B --> E["AI: TensorFlow hoặc PyTorch"]
    B --> F["Tác vụ lặp: script Python"]
```

## 6. Giải thích chi tiết
Cú pháp dễ đọc không có nghĩa là chương trình tự đúng. Người viết vẫn phải chọn tên rõ, kiểm tra đầu vào, xử lý trường hợp thiếu dữ liệu và tổ chức logic hợp lý. Python giúp giảm phần cú pháp rườm rà để tập trung hơn vào bài toán, nhưng điều đó không thay thế thiết kế và kiểm thử.

Một ưu điểm thực tế là khả năng chạy chương trình nhỏ nhanh, hữu ích khi học, thử nghiệm, làm prototype, phân tích dữ liệu từng bước hoặc viết script quản trị, build/deploy, test và tiện ích nội bộ. Automation có thể là đổi tên nhiều tệp, đọc ghi tệp, xử lý Excel, gửi email hoặc thao tác lặp. Crawl dữ liệu cũng là một ví dụ, nhưng cần tôn trọng quyền truy cập và quy tắc của dịch vụ đang dùng.

> [!TIP] Mẹo
> Khi đọc mã Python, hãy nhìn vào thụt lề trước. Nó thường cho biết nhánh hoặc vòng lặp nào đang bao quanh câu lệnh.

> [!WARNING] Cảnh báo
> Không cộng trực tiếp chuỗi nhận từ biểu mẫu với số. Hãy xác thực dữ liệu trước, rồi chuyển đổi có chủ đích; chuyển đổi thất bại nếu chuỗi không biểu diễn số hợp lệ.

> [!NOTE] Ghi chú
> Python có thể dùng trong website, REST API, hệ thống quản trị, dịch vụ backend và công cụ nội bộ. Một framework hỗ trợ tổ chức ứng dụng, nhưng không thay thế kiến thức về dữ liệu, HTTP, bảo mật hay xử lý lỗi.

Python phù hợp với người mới vì cú pháp dễ đọc, phần cơ bản không quá nặng, có thể thấy kết quả của chương trình nhỏ nhanh, và có nhiều khóa học, bài viết, video, ví dụ cùng cộng đồng hỗ trợ. Kiến thức học được có thể áp dụng thực tế. Sau nền tảng, người học có thể tiếp tục biến, kiểu dữ liệu, hàm, cấu trúc dữ liệu, class và OOP, rồi chọn hướng Python cho web, dữ liệu hoặc automation.

## 7. Ví dụ minh họa
Giả sử một backend nhận số lượng sản phẩm và giá mỗi sản phẩm dưới dạng chuỗi từ biểu mẫu. Ta muốn tính tổng tiền trước giảm giá và phân loại đơn hàng theo ngưỡng minh họa do ta chọn.

```python
quantity_text = "3"
price_text = "20"

quantity = int(quantity_text)
price = float(price_text)
subtotal = quantity * price

if subtotal >= 50:
    message = "Đơn đủ điều kiện xem xét ưu đãi"
else:
    message = "Đơn chưa đạt ngưỡng ưu đãi"

print(message, subtotal)
```

Bước đầu, dữ liệu đầu vào là `str`, dù nội dung trông như số. Tiếp theo, `int()` và `float()` chuyển chúng thành kiểu phù hợp với phép nhân. Kết quả được so sánh với ngưỡng; `if` chọn thông báo tương ứng. Ngưỡng 50 và dữ liệu trong đoạn mã chỉ phục vụ ví dụ, không phải quy định chung. Trong backend thật, cần bắt lỗi chuyển đổi và kiểm tra giới hạn đầu vào trước khi xử lý.

## 8. Thực hành
Viết chương trình kiểm tra danh sách số lượng hàng `[2, 0, 5, -1]`. Với từng số, in thông báo “hết hàng” nếu bằng 0, “không hợp lệ” nếu nhỏ hơn 0, còn lại in “còn hàng”. Dùng vòng lặp và `if`/`elif`/`else`.

- [ ] Duyệt qua từng số lượng bằng `for`.
- [ ] Kiểm tra trường hợp nhỏ hơn 0 trước trường hợp bằng 0.
- [ ] Gán đúng một thông báo cho mỗi trường hợp.
- [ ] Không đổi kiểu dữ liệu nếu không cần thiết.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
quantities = [2, 0, 5, -1]

for quantity in quantities:
    if quantity < 0:
        status = "không hợp lệ"
    elif quantity == 0:
        status = "hết hàng"
    else:
        status = "còn hàng"
    print(quantity, status)
```

Kiểm tra số âm trước giúp số lượng không hợp lệ không bị xếp vào trạng thái còn hàng. Mỗi vòng lặp gán trạng thái theo đúng một nhánh.
</details>

## 9. Những lỗi thường gặp
- **Nhầm `=` với `==`** — `=` gán một giá trị cho tên biến; `==` so sánh hai giá trị.
- **Nhầm thụt lề với trang trí** — thụt lề xác định phạm vi khối lệnh, nên lệch mức có thể đổi logic hoặc gây lỗi cú pháp.
- **Nhầm chuỗi số với số** — `"12"` là văn bản; cần kiểm tra rồi chuyển thành `int` hoặc `float` trước phép tính số học.
- **Nhầm thông dịch nghĩa là không có bước dịch nào** — chương trình Python cần môi trường thực thi và thường có bước chuyển mã trung gian; điểm quan trọng với người mới là có thể chạy thử thuận tiện mà không tự tạo tệp thực thi độc lập cho từng chương trình nhỏ.

## 10. Giải thích bằng lời của bạn
1. Python là ngôn ngữ bậc cao, thông dịch và đa dụng nghĩa là gì?
2. Vì sao cú pháp dễ đọc hữu ích khi bảo trì backend?
3. Hãy nêu khác biệt giữa `int`, `float`, `str` và `bool`.
4. Khi nào bạn chọn `if`, `for` hoặc `while`?

## 11. Câu hỏi ôn tập
### Câu 1
Đặc điểm nào mô tả Python là ngôn ngữ bậc cao?

A. Cú pháp giúp tập trung vào logic hơn chi tiết phần cứng.  
B. Mã chỉ chạy khi được viết trực tiếp bằng lệnh máy.  
C. Mỗi chương trình chỉ có thể xử lý một loại dữ liệu.  
D. Người viết phải tự quản lý từng ô nhớ cho mọi biến.  

**Đáp án:** A. **Giải thích:** Ngôn ngữ bậc cao gần cách con người diễn đạt bài toán; các lựa chọn còn lại mô tả sai hoặc không phải đặc trưng đó.

### Câu 2
Python hỗ trợ những mô hình lập trình nào? (chọn nhiều)

A. Chỉ lập trình hướng đối tượng.  
B. Lập trình thủ tục.  
C. Lập trình hàm.  
D. Lập trình hướng đối tượng.  

**Đáp án:** B, C, D. **Giải thích:** Python hỗ trợ cả ba mô hình; không giới hạn ở hướng đối tượng.

### Câu 3
Kiểu nào phù hợp để lưu trạng thái còn hàng đúng hoặc sai?

A. `str`  
B. `float`  
C. `bool`  
D. `NoneType`  

**Đáp án:** C. **Giải thích:** `bool` biểu diễn hai giá trị `True` và `False`; các kiểu khác có mục đích khác.

### Câu 4
Trong Python, `range(3)` tạo dãy số nào khi duyệt bằng `for`?

A. 1, 2, 3  
B. 0, 1, 2  
C. 0, 1, 2, 3  
D. 3, 2, 1  

**Đáp án:** B. **Giải thích:** `range(3)` bắt đầu từ 0 và dừng trước 3.

### Câu 5
Đúng hay sai: thụt lề trong Python chỉ ảnh hưởng cách trình bày, không ảnh hưởng phạm vi khối lệnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thụt lề xác định các câu lệnh thuộc khối nào trong điều kiện, vòng lặp và các cấu trúc khác.

### Câu 6
Thư viện nào phù hợp nhất với công việc thao tác bảng dữ liệu và lọc nội dung CSV?

A. PyTorch  
B. Flask  
C. Django  
D. Pandas  

**Đáp án:** D. **Giải thích:** Pandas cung cấp công cụ làm việc với bảng và tệp dữ liệu như CSV; các lựa chọn còn lại phục vụ web hoặc học máy.

### Câu 7
Giả sử một backend nhận chuỗi `"8"` từ biểu mẫu và cần nhân với số lượng hàng. Nêu hai việc cần làm trước khi dùng giá trị trong phép tính.

**Đáp án:** Kiểm tra chuỗi có biểu diễn một số hợp lệ hay không, rồi chuyển đổi nó sang kiểu số phù hợp như `int` hoặc `float`. Cần xử lý trường hợp chuyển đổi thất bại thay vì giả định mọi đầu vào đều đúng.

## 12. Tóm tắt kiến thức
- Python là ngôn ngữ bậc cao, thông dịch, đa dụng, dễ đọc và phù hợp nhiều lĩnh vực.
- `int`, `float`, `str`, `bool` và `None` biểu diễn những loại giá trị khác nhau; đầu vào cần được kiểm tra và chuyển kiểu khi cần.
- Thụt lề xác định khối lệnh; `if` chọn nhánh, `for` và `while` lặp theo những cách khác nhau.
- Python hỗ trợ phong cách thủ tục, hướng đối tượng và hàm; lựa chọn cách tổ chức theo bài toán.
- Django, Flask, Pandas, NumPy, TensorFlow và PyTorch phục vụ các nhu cầu khác nhau trong web, dữ liệu và AI.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: Python Tutorial; kiểu dữ liệu Python; cấu trúc điều khiển Python; Django; Flask; Pandas; NumPy; TensorFlow; PyTorch; Automate the Boring Stuff with Python.

## 14. Bài học tiếp theo
Tiếp tục với [Python: hàm, cấu trúc dữ liệu và ứng dụng backend](./08-python-ham-cau-truc-du-lieu-va-ung-dung-backend.md) để ghép các câu lệnh thành chương trình có cấu trúc và kết nối kiến thức với ứng dụng máy chủ.
