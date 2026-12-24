---
id: "pyai--07"
title: "Câu lệnh điều kiện, vòng lặp và bài toán gợi ý bán chéo"
description: "Dùng điều kiện và vòng lặp để giải quyết bài toán lựa chọn, nhập dữ liệu và tạo gợi ý bán chéo đơn giản bằng Python."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "điều-khiển", "bán-hàng"]
objectives:
  - "Giải thích cách rẽ nhánh bằng if, elif và else."
  - "So sánh vòng lặp for và while, đồng thời nhận diện cách lặp qua iterator."
  - "Vận dụng điều kiện và vòng lặp để xử lý bài toán số, phép toán và dữ liệu nhập."
  - "Xây dựng quy tắc gợi ý bán chéo đơn giản từ dữ liệu giao dịch minh họa."
prerequisites:
  - "Ôn tập: Nền tảng Python và dữ liệu"
assessment: true
---

# Câu lệnh điều kiện, vòng lặp và bài toán gợi ý bán chéo

> [!SUMMARY] Tóm tắt nhanh
> Điều kiện giúp chương trình chọn hành động, còn vòng lặp giúp xử lý nhiều giá trị mà không lặp lại mã. Hai công cụ này là nền tảng để tự động hóa quy tắc nghiệp vụ và tạo gợi ý sản phẩm đơn giản.

## 1. Tổng quan

Chương trình thường phải quyết định dựa trên dữ liệu: phương trình có nghiệm nào, phép tính cần thực hiện là gì, hay một khách hàng có thể quan tâm đến món hàng nào. Câu lệnh điều kiện biểu diễn các nhánh quyết định đó. Vòng lặp xử lý dãy dữ liệu hoặc lặp lại thao tác nhập liệu. Bài này nối kiến thức Python nền tảng với bài toán gợi ý bán chéo, trước khi chuyển sang cách đóng gói logic thành hàm.

## 2. Mục tiêu học tập

- [ ] Giải thích cách rẽ nhánh bằng `if`, `elif` và `else`.
- [ ] So sánh vòng lặp `for` và `while`, đồng thời nhận diện cách lặp qua iterator.
- [ ] Vận dụng điều kiện và vòng lặp để xử lý bài toán số, phép toán và dữ liệu nhập.
- [ ] Xây dựng quy tắc gợi ý bán chéo đơn giản từ dữ liệu giao dịch minh họa.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Nền tảng Python và dữ liệu](../01-nen-tang-python/06-on-tap-nen-tang-python-va-du-lieu.md). Bạn nên nhớ cách tạo biến, so sánh giá trị, dùng danh sách và từ điển. Biểu thức so sánh như `x > 0` tạo ra giá trị Boolean `True` hoặc `False`; điều kiện dùng giá trị đó để chọn nhánh.

## 4. Thử đoán trước

1. Nếu một phương trình có biệt thức âm, chương trình nên xử lý thế nào?
2. Khi cần nhập tối đa năm lần, nên dùng cấu trúc nào để vừa đếm lượt vừa dừng sớm?
3. Nếu khách hàng đã mua cà phê, gợi ý bánh mì có thể dựa trên thông tin nào?

## 5. Kiến thức cốt lõi

### 5.1. Rẽ nhánh với điều kiện

**Conditional statement** (câu lệnh điều kiện) cho phép chương trình chọn một nhánh dựa trên biểu thức đúng hoặc sai. Python dùng `if`, có thể nối thêm một hay nhiều `elif`, và tùy chọn kết thúc bằng `else`. Thụt lề xác định câu lệnh thuộc nhánh nào.

```python
score = 7
if score >= 8:
    level = "cao"
elif score >= 5:
    level = "trung bình"
else:
    level = "cần ôn thêm"
```

Các nhánh được kiểm tra từ trên xuống. Khi gặp điều kiện đúng đầu tiên, Python chạy nhánh đó và bỏ qua các nhánh còn lại. Vì vậy, thứ tự điều kiện quan trọng: ngưỡng rộng nên được đặt sau ngưỡng cụ thể hơn.

### 5.2. `for`, `while` và iterator

**Loop** (vòng lặp) giúp chạy một khối lệnh nhiều lần. Dùng `for` khi có một dãy phần tử hoặc số lượt hữu hạn. Dùng `while` khi muốn tiếp tục cho đến khi điều kiện dừng thay đổi. **Iterator** (bộ lặp) là đối tượng cung cấp lần lượt các phần tử; vòng `for` lấy từng phần tử từ iterator mà bạn không cần tự quản lý chỉ số.

| Cấu trúc | Khi phù hợp | Điều cần kiểm soát |
|---|---|---|
| `for` | Duyệt danh sách hoặc số lượt xác định | Phần tử sẽ được lấy theo thứ tự |
| `while` | Lặp đến khi đạt điều kiện dừng | Cập nhật trạng thái để tránh lặp vô hạn |

```python
for product in ["trà", "bánh"]:
    print(product)

attempts = 0
while attempts < 3:
    attempts += 1
```

`range(5)` tạo dãy số bắt đầu từ 0 và dừng trước 5. Có thể dùng `break` để thoát vòng lặp sớm, hoặc `continue` để bỏ qua phần còn lại của lượt hiện tại.

### 5.3. Nhiều bài toán là lựa chọn nhánh

Giải phương trình bậc hai $ax^2 + bx + c = 0$ cần xử lý các trường hợp khác nhau. Nếu $a = 0$, đây không còn là phương trình bậc hai. Khi $a \ne 0$, xét biệt thức $\Delta = b^2 - 4ac$: âm thì không có nghiệm thực, bằng không thì có nghiệm kép, dương thì có hai nghiệm thực. Điều kiện giúp biến phân loại toán học thành luồng thực thi rõ ràng.

Tương tự, kiểm tra kiểu dữ liệu cần phân biệt kiểu thật của đối tượng với nội dung người dùng gõ. `input()` luôn trả về chuỗi. Muốn diễn giải dữ liệu gõ là số nguyên hay số thực, cần chuyển đổi và xử lý trường hợp không hợp lệ; không thể chỉ kiểm tra kiểu của kết quả `input()`.

### 5.4. Quy tắc gợi ý bán chéo

**Cross-selling** (bán chéo) là đề xuất một sản phẩm bổ sung cho sản phẩm khách đang quan tâm hoặc đã mua. **Upselling** (bán nâng cấp) là đề xuất phiên bản hoặc gói có giá trị cao hơn của cùng nhu cầu. Hai việc này khác nhau: bán chéo mở rộng giỏ hàng bằng món liên quan, còn bán nâng cấp thay đổi cấp sản phẩm.

Theo tài liệu khóa học, dữ liệu BigMart gồm doanh số năm 2013 của 1559 sản phẩm tại 10 cửa hàng ở các thành phố khác nhau, cùng một số thuộc tính sản phẩm và cửa hàng. Mục tiêu là xây dựng mô hình dự đoán doanh số từng sản phẩm tại một cửa hàng cụ thể, rồi hiểu thuộc tính nào có vai trò trong doanh số. Đây là bài toán dự đoán doanh số; gợi ý bán chéo là ứng dụng liên quan nhưng không thể suy ra chỉ từ doanh số tổng hợp. Muốn biết sản phẩm nào thường được mua cùng nhau, cần dữ liệu giao dịch theo giỏ hàng.

## 6. Giải thích chi tiết

Một điều kiện tốt chia vấn đề thành các trường hợp không chồng lấn và bao phủ những giá trị hợp lệ. Với phương trình, kiểm tra `a == 0` trước khi tính biệt thức để không áp dụng công thức bậc hai sai trường hợp. Với dữ liệu nhập, cần kiểm tra cú pháp trước khi dùng giá trị trong phép toán.

> [!TIP] Thử đầu vào biên
> Hãy kiểm tra giá trị ngay tại ranh giới điều kiện, chẳng hạn biệt thức bằng 0, hoặc lượt đoán cuối cùng. Lỗi thường nằm ở dấu `>` và `>=`.

`while` có thể chạy mãi nếu điều kiện luôn đúng. Hãy xác định biến nào thay đổi trong mỗi lượt và điều kiện nào làm vòng lặp kết thúc. Với giới hạn số lần thử, một vòng `for` thường dễ đọc hơn vì giới hạn lượt đã rõ.

> [!WARNING] Tránh vòng lặp vô hạn
> Trong vòng `while`, nếu biến điều khiển không được cập nhật hoặc điều kiện không thể trở thành sai, chương trình sẽ không tự dừng.

Vòng lặp có thể kiểm tra một giao dịch và bỏ qua dữ liệu thiếu, nhưng quy tắc đó không biến ví dụ thành mô hình học máy. Một gợi ý dựa trên quy tắc cố định chỉ phản ánh đúng giả định đã viết trong mã. Trong hệ thống thật, cần kiểm tra chất lượng dữ liệu, quyền riêng tư, độ phổ biến của sản phẩm và cách đánh giá gợi ý; các nội dung đó sẽ được học ở phần dữ liệu và dự án sau.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có các giỏ hàng minh họa: trà được mua cùng bánh ở một giao dịch; trà được mua cùng bánh ở giao dịch khác; cà phê được mua cùng bánh ở giao dịch thứ ba. Ta muốn tạo gợi ý đơn giản khi người mua đã chọn trà. Đây chỉ là ví dụ tính tay, không phải thống kê thị trường.

Ta duyệt từng giỏ bằng `for`. Nếu giỏ có trà, duyệt tiếp các món trong giỏ và cộng số lần xuất hiện của món khác trà. Cuối cùng chọn món có số đếm cao nhất. Ví dụ này minh họa cách điều kiện và vòng lặp phối hợp; một hệ thống hoàn chỉnh cần xử lý hòa điểm, giỏ rỗng và dữ liệu lớn hơn.

```python
baskets = [
    {"trà", "bánh"},
    {"trà", "bánh"},
    {"cà phê", "bánh"},
]
counts = {}
for basket in baskets:
    if "trà" in basket:
        for item in basket:
            if item != "trà":
                counts[item] = counts.get(item, 0) + 1

recommendation = max(counts, key=counts.get) if counts else None
```

Từng bước: điều kiện đầu chỉ giữ giỏ có trà; vòng lặp trong lấy các món còn lại; `get(item, 0)` bắt đầu số đếm từ không; cuối cùng `max` chọn khóa có giá trị đếm lớn nhất. Từ dữ liệu minh họa, bánh được ghi nhận trong cả hai giỏ có trà, nên được chọn. Đây là quy tắc đồng xuất hiện, chưa chứng minh trà làm tăng khả năng mua bánh.

## 8. Thực hành

Viết chương trình xử lý lựa chọn phép toán và tạo gợi ý từ các giỏ hàng dưới đây. Nếu toán hạng không phải số, báo lỗi nhập; nếu phép chia có số chia bằng không, báo lỗi riêng. Với phần gợi ý, chỉ đếm món đi cùng `"sách"`.

```python
baskets = [
    {"sách", "bút"},
    {"sách", "bút"},
    {"vở", "bút"},
]
```

- [ ] Dùng `if`/`elif` để xử lý `+`, `-`, `*`, `/`.
- [ ] Dùng `try`/`except` để nhận biết đầu vào số không hợp lệ.
- [ ] Dùng vòng lặp để đếm món đi cùng sách.
- [ ] Không đưa chính sách vào danh sách gợi ý.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
try:
    left = float(input("Số thứ nhất: "))
    right = float(input("Số thứ hai: "))
    operator = input("Phép toán (+, -, *, /): ")
    if operator == "+":
        result = left + right
    elif operator == "-":
        result = left - right
    elif operator == "*":
        result = left * right
    elif operator == "/" and right != 0:
        result = left / right
    else:
        result = "Phép toán không hợp lệ hoặc chia cho 0"
    print(result)
except ValueError:
    print("Vui lòng nhập số hợp lệ")

counts = {}
for basket in baskets:
    if "sách" in basket:
        for item in basket:
            if item != "sách":
                counts[item] = counts.get(item, 0) + 1
print(counts)
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm `=` với `==`** — `=` gán giá trị cho biến; `==` so sánh hai giá trị trong điều kiện.
- **Nhầm `if` độc lập với chuỗi `if`/`elif`** — các `if` độc lập có thể cùng chạy; chuỗi `elif` chỉ chọn nhánh đúng đầu tiên.
- **Nhầm `for` với `while`** — `for` duyệt phần tử của dãy; `while` kiểm tra điều kiện tiếp tục ở mỗi lượt.
- **Nhầm bán chéo với bán nâng cấp** — bán chéo đề xuất món bổ sung; bán nâng cấp đề xuất phiên bản cao hơn.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần kiểm tra `a == 0` trước khi giải phương trình bậc hai?
2. Khi nào bạn chọn `for`, và khi nào chọn `while`?
3. Iterator giúp vòng `for` làm việc với danh sách ra sao?
4. Vì sao dữ liệu doanh số BigMart chưa đủ để kết luận món nào thường nằm cùng một giỏ hàng?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Python, khi điều kiện `if` đầu tiên trong chuỗi `if`/`elif` đúng, điều gì xảy ra?

A. Chương trình chạy nhánh đúng đầu tiên rồi bỏ qua các nhánh còn lại.  
B. Chương trình luôn chạy tiếp nhánh `else` sau đó.  
C. Python đánh giá lại nhánh đầu tiên cho đến khi sai.  
D. Tất cả các nhánh có điều kiện đúng đều chạy.  

**Đáp án:** A. **Giải thích:** Chuỗi `if`/`elif` chọn nhánh đúng đầu tiên; `else` chỉ chạy nếu không nhánh nào đúng.

### Câu 2

Cấu trúc nào phù hợp nhất khi duyệt từng tên sản phẩm trong một danh sách đã có?

A. `while` không có điều kiện dừng.  
B. `for` để lấy lần lượt từng phần tử.  
C. `if` để tự tạo phần tử tiếp theo.  
D. `break` để duyệt toàn bộ danh sách.  

**Đáp án:** B. **Giải thích:** `for` duyệt các phần tử của một iterable; các lựa chọn còn lại không thực hiện việc duyệt phù hợp.

### Câu 3

Trong phương trình $ax^2 + bx + c = 0$, khi nào công thức nghiệm bậc hai không nên áp dụng trực tiếp?

A. Khi $b$ là số âm.  
B. Khi $c$ bằng không.  
C. Khi $a$ bằng không.  
D. Khi biệt thức dương.  

**Đáp án:** C. **Giải thích:** Nếu $a = 0$, phương trình không còn bậc hai nên cần xử lý như phương trình bậc thấp hơn.

### Câu 4

Giả sử cửa hàng có dữ liệu giao dịch dạng giỏ hàng và muốn đề xuất món thường xuất hiện cùng sản phẩm khách chọn. (chọn nhiều) Những cách làm nào phù hợp với ý tưởng gợi ý bán chéo?

A. Duyệt các giỏ chứa sản phẩm được chọn.  
B. Chỉ xem mã thành phố của cửa hàng và bỏ qua giao dịch.  
C. Đếm các sản phẩm khác cùng xuất hiện trong những giỏ đó.  
D. Đổi mọi sản phẩm thành phiên bản đắt hơn mà không xét giao dịch.  

**Đáp án:** A, C. **Giải thích:** Giỏ hàng cho biết các sản phẩm cùng xuất hiện; chỉ dữ liệu thành phố không cung cấp quan hệ theo giỏ, còn ép nâng cấp là một mục tiêu khác.

### Câu 5

Đúng hay sai: `input()` trong Python trả về trực tiếp một giá trị số nguyên nếu người dùng gõ chữ số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `input()` trả về chuỗi; muốn dùng số nguyên cần chuyển đổi, chẳng hạn `int(...)`, và xử lý đầu vào không hợp lệ.

### Câu 6

Mô tả nào phân biệt đúng bán chéo và bán nâng cấp?

A. Bán chéo luôn giảm giá, bán nâng cấp luôn miễn phí.  
B. Bán chéo gợi ý món bổ sung, bán nâng cấp gợi ý phiên bản cao hơn.  
C. Bán chéo dự đoán doanh số, bán nâng cấp làm sạch dữ liệu.  
D. Hai thuật ngữ luôn chỉ cùng một hành động.  

**Đáp án:** B. **Giải thích:** Bán chéo mở rộng lựa chọn bằng sản phẩm bổ sung; bán nâng cấp hướng khách đến phiên bản hoặc gói cao hơn.

### Câu 7

Tại sao vòng `while` có thể chạy vô hạn?

**Đáp án:** Vòng lặp có thể chạy vô hạn nếu điều kiện luôn đúng, chẳng hạn biến điều khiển không được cập nhật để đưa chương trình đến trạng thái dừng.

## 12. Tóm tắt kiến thức

- `if`, `elif`, `else` chọn nhánh theo biểu thức Boolean; thứ tự và thụt lề quyết định cách chạy.
- `for` duyệt phần tử; `while` lặp khi điều kiện còn đúng và cần có đường dừng.
- Iterator cung cấp lần lượt phần tử cho vòng lặp; `break` thoát sớm, `continue` bỏ qua lượt hiện tại.
- Điều kiện giúp xử lý các trường hợp toán học, kiểu nhập và lựa chọn phép toán.
- Gợi ý bán chéo dựa trên món bổ sung; dữ liệu giao dịch theo giỏ hữu ích cho quy tắc đồng xuất hiện.
- Dự đoán doanh số BigMart và gợi ý theo giỏ là các mục tiêu khác nhau, cần loại dữ liệu phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- Python Language Reference: Compound statements
- Python Tutorial: Control flow tools
- Iterator protocol

## 14. Bài học tiếp theo

Học tiếp [Khai báo hàm, tham số, phạm vi biến, lambda và phân khúc khách hàng](./02-khai-bao-ham-tham-so-pham-vi-bien-lambda-va-phan.md) để đóng gói các nhánh và vòng lặp thành những khối có thể tái sử dụng.
