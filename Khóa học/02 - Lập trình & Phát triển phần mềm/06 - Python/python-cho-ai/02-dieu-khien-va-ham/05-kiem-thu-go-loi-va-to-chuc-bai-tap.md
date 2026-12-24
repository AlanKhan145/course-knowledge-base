---
id: "pyai--11"
title: "Kiểm thử, gỡ lỗi và tổ chức bài tập"
description: "Bạn sẽ chia chương trình thành hàm nhỏ, kiểm tra kết quả và lần theo lỗi để xây dựng một chương trình phân tích dữ liệu đáng tin cậy."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "kiem-thu", "go-loi"]
objectives:
  - "Giải thích vai trò của kiểm thử và gỡ lỗi trong chương trình Python."
  - "Chia một bài toán phân tích dữ liệu nhỏ thành các hàm có trách nhiệm rõ ràng."
  - "Vận dụng assert và unittest để kiểm tra kết quả cùng các ca biên."
  - "Đọc traceback, tái tạo lỗi và sửa chương trình có căn cứ."
prerequisites:
  - "Xử lý tệp và ngoại lệ"
assessment: true
---

# Kiểm thử, gỡ lỗi và tổ chức bài tập

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn cách chia chương trình thành phần nhỏ, kiểm tra hành vi mong đợi và lần theo traceback khi xảy ra lỗi. Các kỹ năng đó giúp bạn tự tin hơn khi xử lý dữ liệu và làm các dự án Python cho AI.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một chương trình có thể chạy mà vẫn trả về kết quả sai, chẳng hạn tính trung bình nhưng quên loại dữ liệu không hợp lệ. Kiểm thử giúp phát hiện sai lệch; gỡ lỗi giúp tìm nguyên nhân và sửa có căn cứ. Khi bài toán được chia thành các hàm nhỏ, ta có thể kiểm tra từng bước thay vì dò cả chương trình cùng lúc. Đây là bài cuối của phần điều khiển và hàm trước khi bạn ôn tập và chuyển sang lập trình có cấu trúc.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của kiểm thử và gỡ lỗi trong chương trình Python.
- [ ] Chia một bài toán phân tích dữ liệu nhỏ thành các hàm có trách nhiệm rõ ràng.
- [ ] Vận dụng `assert` và `unittest` để kiểm tra kết quả cùng các ca biên.
- [ ] Đọc traceback, tái tạo lỗi và sửa chương trình có căn cứ.

## 3. Kiến thức cần chuẩn bị

Trong [Xử lý tệp và ngoại lệ](./04-xu-ly-tep-va-ngoai-le.md), bạn đã gặp lỗi khi đọc tệp và cách xử lý ngoại lệ. Hãy nhớ rằng hàm nhận đầu vào, thực hiện một nhiệm vụ và có thể trả về kết quả; ngoại lệ là thông tin Python dùng để báo một tình huống lỗi. Những ý này đủ để học độc lập bài hiện tại.

## 4. Thử đoán trước

1. Nếu hàm tính trung bình chạy được nhưng trả kết quả sai, đó có phải lỗi cần kiểm tra không?
2. Vì sao nên thử danh sách rỗng, dù dữ liệu thông thường có nhiều phần tử?
3. Trong traceback, dòng cuối thường cho biết điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Chia bài toán thành hàm nhỏ

Hàm nhỏ nên có một trách nhiệm dễ mô tả. Với chương trình phân tích doanh thu, ta có thể tách việc đọc dữ liệu, lọc giá trị hợp lệ, tính trung bình và trình bày kết quả. Mỗi hàm có thể được thử riêng. Khi có lỗi, phạm vi cần xem xét cũng hẹp hơn.

Ví dụ minh họa: giả sử một danh sách chứa doanh thu theo đơn hàng. Hàm `valid_sales` lọc số không âm; hàm `average` tính trung bình; phần chính gọi các hàm và hiển thị kết quả. Tên hàm, tham số và giá trị trả về nên nói rõ mục đích.

### 5.2. Kiểm thử và ca biên

**Kiểm thử** (testing) là kiểm tra chương trình với đầu vào xác định và so sánh kết quả thực tế với kết quả mong đợi. **Ca biên** (edge case) là đầu vào ở giới hạn hoặc tình huống đặc biệt: danh sách rỗng, một phần tử, số âm, giá trị bằng không hoặc dữ liệu sai kiểu.

| Cách kiểm tra | Phù hợp khi | Giới hạn |
|---|---|---|
| `assert` | Kiểm tra nhanh giả định trong lúc viết mã | Có thể bị tắt khi Python chạy ở chế độ tối ưu |
| `unittest` | Tổ chức nhiều phép thử có tên và chạy lặp lại | Cần viết lớp và phương thức theo cấu trúc thư viện |
| Chạy thủ công | Quan sát nhanh một tình huống | Dễ bỏ sót, khó lặp lại nhất quán |

`assert` thích hợp để kiểm tra nhanh, ví dụ kết quả của hàm lọc. Với kiểm thử cần chạy thường xuyên, `unittest` giúp nhóm các trường hợp và báo rõ phép thử nào thất bại. Không nên dùng `assert` để xác thực dữ liệu đầu vào quan trọng của chương trình sản phẩm, vì chế độ tối ưu có thể loại bỏ các câu lệnh này.

### 5.3. Đọc traceback và tái tạo lỗi

**Traceback** là dấu vết các lời gọi hàm dẫn đến ngoại lệ. Hãy đọc phần cuối để thấy loại ngoại lệ và thông báo, rồi lần ngược các dòng tệp và số dòng được nêu. Tái tạo lỗi nghĩa là chạy lại với đầu vào và các bước đủ cụ thể để lỗi xuất hiện ổn định. Sau đó sửa nguyên nhân, không chỉ che thông báo lỗi.

### 5.4. Quy trình sửa lỗi

```mermaid
flowchart TD
 A["Ghi nhận hành vi sai"] --> B["Tái tạo bằng đầu vào cụ thể"]
 B --> C["Đọc traceback và khoanh vùng"]
 C --> D["Sửa nguyên nhân"]
 D --> E["Chạy lại kiểm thử"]
 E -->|"Còn lỗi"| B
 E -->|"Đạt"| F["Ghi nhận kết quả"]
```

Một thay đổi có thể sửa ca này nhưng làm hỏng ca khác. Vì vậy, sau khi sửa cần chạy lại cả kiểm thử cũ và kiểm thử cho tình huống mới. Nếu có thể, lưu đầu vào tái tạo lỗi thành một phép thử để lỗi không quay lại âm thầm.

## 6. Giải thích chi tiết

Xét hàm tính trung bình. Nếu chỉ thử với danh sách `[2, 4]`, ta có thể không phát hiện lỗi chia cho số phần tử khi danh sách rỗng. Ca rỗng buộc ta quyết định hành vi: báo lỗi rõ ràng, hay trả về một giá trị quy ước. Quyết định phải nhất quán với ý nghĩa của bài toán.

Với dữ liệu thực tế, mỗi bước nên có hợp đồng đơn giản: đầu vào được chấp nhận là gì, đầu ra có dạng nào, trường hợp không hợp lệ được xử lý ra sao. Ví dụ, hàm lọc doanh thu chỉ giữ số không âm; hàm tính trung bình yêu cầu có ít nhất một số. Nhờ vậy, lỗi dữ liệu có thể được phát hiện tại đúng ranh giới thay vì tạo ra kết quả sai ở cuối.

> [!TIP] Mẹo
> Khi một phép thử thất bại, kiểm tra trước đầu vào và kết quả mong đợi. Sau đó xem hàm nhỏ nhất chịu trách nhiệm cho phép tính đó.

> [!WARNING] Cảnh báo
> Không sửa bằng cách bắt mọi ngoại lệ rồi bỏ qua. Cách đó có thể làm chương trình tiếp tục chạy với dữ liệu thiếu hoặc kết quả không đáng tin.

**unittest** là thư viện kiểm thử có sẵn trong Python. Một lớp kiểm thử kế thừa `unittest.TestCase`; các phương thức bắt đầu bằng `test_` và dùng `assertEqual` hoặc các phép khẳng định tương tự. Kiểm thử không chứng minh chương trình đúng với mọi đầu vào, nhưng giúp xác nhận các hành vi quan trọng đã chọn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng cần tính doanh thu trung bình từ danh sách số tiền mỗi đơn. Quy ước của ví dụ là bỏ số âm, tính trung bình trên các số còn lại và báo lỗi nếu không còn số nào.

Bước 1: tách lọc và tính toán thành hai hàm. Lý do là mỗi phần có thể được kiểm tra độc lập.

```python

def valid_sales(values):
    return [value for value in values if value >= 0]


def average(values):
    if not values:
        raise ValueError("Cần ít nhất một giá trị")
    return sum(values) / len(values)
```

Bước 2: viết kiểm tra nhanh cho ca thông thường và ca biên. Tính tay, danh sách `[10, 20]` có trung bình là `15`.

```python
assert valid_sales([10, -3, 20]) == [10, 20]
assert average([10, 20]) == 15

try:
    average([])
except ValueError:
    pass
else:
    raise AssertionError("Danh sách rỗng phải báo lỗi")
```

Bước 3: nếu kết quả không như mong đợi, ghi lại chính xác danh sách đầu vào, chạy lại, đọc dòng báo lỗi rồi xác định hàm liên quan. Trong chương trình hoàn chỉnh, nên thay các phép thử nhanh bằng `unittest` để chạy lặp lại và quản lý nhiều tình huống.

## 8. Thực hành

Viết chương trình nhỏ phân tích điểm số trong danh sách. Chương trình cần bỏ điểm âm, trả về điểm lớn nhất và trung bình; nếu không còn điểm hợp lệ, báo `ValueError`. Tạo tối thiểu ba kiểm thử gồm danh sách thường, danh sách có điểm âm và danh sách không còn điểm hợp lệ.

- [ ] Tạo hàm lọc điểm hợp lệ.
- [ ] Tạo hàm tính lớn nhất và trung bình với dữ liệu hợp lệ.
- [ ] Viết ít nhất một phép thử dùng `assert`.
- [ ] Viết một lớp `unittest.TestCase` với các phương thức `test_`.
- [ ] Chạy lại kiểm thử sau khi cố ý đổi một phép tính, quan sát thất bại rồi khôi phục mã đúng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import unittest

def valid_scores(scores):
    return [score for score in scores if score >= 0]

def summary(scores):
    clean = valid_scores(scores)
    if not clean:
        raise ValueError("Cần ít nhất một điểm hợp lệ")
    return max(clean), sum(clean) / len(clean)

assert summary([2, 4]) == (4, 3)

class SummaryTests(unittest.TestCase):
    def test_filters_negative(self):
        self.assertEqual(summary([-2, 2, 4]), (4, 3))

    def test_empty_after_filter(self):
        with self.assertRaises(ValueError):
            summary([-1])

if __name__ == "__main__":
    unittest.main()
```

Hàm lọc tách riêng dữ liệu âm; `summary` xử lý trường hợp rỗng trước khi tính. Kiểm thử xác nhận kết quả và ngoại lệ dự kiến.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chạy được với đúng** — chương trình không báo lỗi vẫn có thể tính sai; so sánh đầu ra với kết quả mong đợi.
- **Nhầm `assert` với xác thực đầu vào** — `assert` phù hợp kiểm tra giả định khi phát triển; dữ liệu đầu vào cần được kiểm tra bằng logic rõ ràng.
- **Nhầm dòng cuối traceback là toàn bộ nguyên nhân** — dòng cuối nêu ngoại lệ; các dòng phía trên giúp lần tới nơi lời gọi bắt đầu.
- **Nhầm kiểm thử một ví dụ là đủ** — dữ liệu bình thường không đại diện cho danh sách rỗng, một phần tử hoặc giá trị bất thường.

## 10. Giải thích bằng lời của bạn

1. Vì sao chia bài toán thành các hàm nhỏ giúp gỡ lỗi?
2. `assert` hữu ích trong trường hợp nào và có giới hạn gì?
3. Bạn sẽ đọc traceback theo trình tự nào khi chương trình báo lỗi?
4. Nêu một ca biên cho hàm phân tích dữ liệu và hành vi bạn mong muốn.

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của kiểm thử một hàm Python là gì?

A. So sánh kết quả thực tế với kết quả mong đợi  
B. Làm chương trình chạy nhanh hơn trong mọi trường hợp  
C. Tự động sửa mọi lỗi cú pháp trong dự án  
D. Thay thế hoàn toàn việc đọc mã nguồn  

**Đáp án:** A. **Giải thích:** Kiểm thử xác nhận hành vi đã chọn; nó không tự tăng tốc, sửa mọi lỗi hay thay thế việc đọc mã.

### Câu 2

Một hàm tính trung bình cần kiểm tra ca nào để xử lý trường hợp đặc biệt quan trọng?

A. Danh sách gồm nhiều số dương khác nhau  
B. Danh sách rỗng và danh sách chỉ có một phần tử  
C. Danh sách đã được sắp xếp tăng dần  
D. Danh sách có tên biến dài hơn bình thường  

**Đáp án:** B. **Giải thích:** Danh sách rỗng có thể gây chia cho không; một phần tử giúp xác nhận hành vi ở kích thước nhỏ nhất có dữ liệu.

### Câu 3

Trong `unittest`, phương thức kiểm thử thường có đặc điểm nào?

A. Luôn phải đọc một tệp bên ngoài  
B. Có tên bắt đầu bằng `test_` trong lớp kiểm thử  
C. Chỉ chứa câu lệnh `print`  
D. Không thể kiểm tra ngoại lệ  

**Đáp án:** B. **Giải thích:** Bộ chạy `unittest` nhận diện các phương thức bắt đầu bằng `test_`; chúng có thể kiểm tra kết quả và ngoại lệ.

### Câu 4

Khi một phép thử thất bại, hành động nào nên làm trước để khoanh vùng lỗi? (chọn nhiều)

A. Bỏ phép thử vì chương trình đã từng chạy  
B. Thay mọi ngoại lệ bằng `pass`  
C. Xem đầu vào, kết quả mong đợi và hàm liên quan  
D. Tái tạo lỗi với cùng đầu vào rồi đọc traceback  

**Đáp án:** C, D. **Giải thích:** C và D giúp tái hiện và xác định vị trí sai; bỏ thử hoặc nuốt ngoại lệ che khuất nguyên nhân.

### Câu 5

Đúng hay sai: dùng `assert` để kiểm tra một giả định trong lúc phát triển luôn tương đương với xác thực dữ liệu đầu vào trong chương trình sản phẩm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `assert` có thể bị loại bỏ ở chế độ tối ưu, nên không thay thế kiểm tra đầu vào cần thiết.

### Câu 6

Giả sử hàm lọc doanh thu trả về danh sách rỗng và hàm tính trung bình phát sinh `ValueError`. Đây có thể là hành vi hợp lý khi nào?

A. Khi chương trình muốn báo rõ rằng không có số liệu hợp lệ để tính  
B. Khi muốn biến lỗi thành một trung bình bằng không trong mọi tình huống  
C. Khi muốn bỏ qua mọi dữ liệu của lần chạy tiếp theo  
D. Khi muốn traceback không còn thông tin về lỗi  

**Đáp án:** A. **Giải thích:** Báo lỗi rõ ràng phù hợp nếu không có dữ liệu để định nghĩa trung bình; các lựa chọn kia che giấu hoặc đổi nghĩa kết quả.

### Câu 7

Traceback cho biết ngoại lệ phát sinh khi một hàm chia tổng cho số phần tử. Bạn sẽ làm gì tiếp theo để sửa lỗi một cách có căn cứ?

**Đáp án:** Tôi sẽ tái tạo lỗi với đầu vào cụ thể, kiểm tra vì sao số phần tử bằng không và quyết định rõ cách xử lý danh sách rỗng. Sau đó tôi sửa hàm và chạy lại các kiểm thử liên quan.

## 12. Tóm tắt kiến thức

- Chia chương trình thành hàm nhỏ giúp kiểm tra và khoanh vùng lỗi dễ hơn.
- Kiểm thử so sánh hành vi thực tế với kết quả mong đợi, gồm cả ca biên.
- `assert` tiện cho giả định nhanh; `unittest` tổ chức các phép thử có thể chạy lặp lại.
- Traceback cho biết ngoại lệ và đường gọi hàm; hãy tái tạo lỗi trước khi sửa.
- Sau mỗi sửa đổi, chạy lại kiểm thử để bảo vệ hành vi đã đúng.

## 13. Tài liệu tham khảo

- Lập trình Python cho trí tuệ nhân tạo
- Python Tutorial: Errors and Exceptions
- Python Standard Library: `unittest`
- Khái niệm kiểm thử đơn vị và ca biên

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Điều khiển chương trình và hàm](./06-on-tap-dieu-khien-chuong-trinh-va-ham.md) để hệ thống hóa cách dùng điều kiện, vòng lặp, hàm và xử lý lỗi trước khi sang phần lập trình có cấu trúc.
