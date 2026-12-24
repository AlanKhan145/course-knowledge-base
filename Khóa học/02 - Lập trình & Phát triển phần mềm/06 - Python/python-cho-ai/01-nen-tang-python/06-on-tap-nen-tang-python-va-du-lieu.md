---
id: "pyai--06"
title: "Ôn tập: Nền tảng Python và dữ liệu"
description: "Hệ thống hóa kiểu dữ liệu, cấu trúc dữ liệu và thao tác bảng để đọc, kiểm tra và biểu diễn dữ liệu bằng Python."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "kiểu-dữ-liệu", "pandas"]
objectives:
  - "Giải thích vai trò của các kiểu dữ liệu và cấu trúc dữ liệu đã học."
  - "So sánh list, Series, array, matrix và DataFrame theo cách lưu trữ dữ liệu."
  - "Vận dụng phép toán, chỉ mục và thao tác dữ liệu để giải bài tập cơ bản."
  - "Nhận diện cách biểu diễn dữ liệu giá cổ phiếu OHLCV và dữ liệu bảng."
prerequisites:
  - "Bài trước: DataFrame và thực hành đọc dữ liệu bán hàng BigMart"
assessment: true
---

# Ôn tập: Nền tảng Python và dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các kiểu dữ liệu Python với cấu trúc thường dùng để tổ chức dữ liệu. Nắm được cách chọn cấu trúc phù hợp giúp bạn tránh nhầm chỉ mục, kiểu giá trị và hình dạng dữ liệu khi chuyển sang phân tích.

## 1. Tổng quan

Module đầu tiên đi từ giá trị đơn lẻ như số, chuỗi, ngày giờ đến tập hợp như danh sách, từ điển, tập hợp, tuple, mảng, ma trận và bảng dữ liệu. Bạn cũng đã gặp các phép toán, phép so sánh và cách đọc dữ liệu bán hàng.

Bài ôn tập này giúp bạn nhìn lại mối liên hệ giữa chúng. Một cột doanh thu có thể được biểu diễn bằng list hoặc Series; nhiều cột bán hàng ghép lại thành DataFrame. Mỗi cấu trúc có cách truy cập và mục đích riêng. Khi hiểu điều đó, việc chuẩn bị dữ liệu cho phân tích hay AI sẽ rõ ràng hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa số nguyên, số thực, số phức, Boolean, chuỗi và ngày giờ.
- [ ] So sánh list, tuple, set, dictionary, Series, array, matrix và DataFrame.
- [ ] Chọn phép toán hoặc cấu trúc phù hợp cho một tình huống dữ liệu nhỏ.
- [ ] Phân tích dữ liệu OHLCV và xác định vai trò của hàng, cột, chỉ mục.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Biến, số, Boolean, chuỗi, ngày giờ và toán tử](./01-bien-so-boolean-chuoi-ngay-gio-va-toan-tu.md), [Series và danh sách: tạo, truy cập, cập nhật và xử lý phần tử](./02-series-va-danh-sach-tao-truy-cap-cap-nhat-va-xu-ly.md), [Từ điển, tập hợp và tuple](./03-tu-dien-tap-hop-va-tuple.md), [Mảng và ma trận: tạo dữ liệu, thao tác và giải hệ tuyến tính](./04-mang-va-ma-tran-tao-du-lieu-thao-tac-va-giai-he.md), và [DataFrame và thực hành đọc dữ liệu bán hàng BigMart](./05-dataframe-va-thuc-hanh-doc-du-lieu-ban-hang-bigmart.md). Phần gần nhất cần nhớ là cách đọc dữ liệu bảng, nhận diện hàng và cột, cùng vai trò của chỉ mục.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Giá trị và kiểu dữ liệu"] --> B["Phép toán và so sánh"]
 A --> C["Chuỗi và ngày giờ"]
 D["List, tuple, set, dictionary"] --> E["Series và array"]
 E --> F["Matrix"]
 E --> G["DataFrame"]
 B --> G
 C --> G
```

Giá trị đơn lẻ có kiểu, và kiểu quyết định những phép toán phù hợp. List, tuple, set và dictionary tổ chức nhiều giá trị theo các cách khác nhau. Series và array phù hợp với dữ liệu một chiều, còn matrix biểu diễn dữ liệu hai chiều đồng nhất. DataFrame kết hợp nhiều cột có thể khác kiểu, thường dùng để làm việc với dữ liệu dạng bảng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **integer** (số nguyên) | Số không có phần thập phân; Python cho phép số nguyên lớn đến giới hạn bộ nhớ khả dụng. | `12`, `-4` |
| **float** (số thực dấu phẩy động) | Kiểu số dùng để biểu diễn gần đúng các giá trị thực, thường viết với dấu chấm thập phân. | `3.5` |
| **complex number** (số phức) | Số có phần thực và phần ảo, thường viết dạng $a + bj$ trong Python. | `2 + 3j` |
| **Boolean** (kiểu luận lý) | Kiểu chỉ có hai giá trị `True` và `False`, dùng trong điều kiện và phép logic. | `5 > 2` cho kết quả đúng |
| **string** (chuỗi) | Dãy ký tự Unicode có thứ tự; có thể truy cập ký tự theo vị trí và xử lý chữ hoa, chữ thường. | `"Python"` |
| **datetime** (ngày giờ) | Kiểu và công cụ biểu diễn, thao tác với ngày và thời điểm. | Trừ hai thời điểm để lấy khoảng thời gian |
| **Decimal** (số thập phân chính xác) | Kiểu số thập phân của module `decimal`, hữu ích khi cần quy tắc làm tròn thập phân rõ ràng. | Tạo từ chuỗi `"0.1"` |
| **Fraction** (phân số) | Kiểu biểu diễn số hữu tỉ theo tử và mẫu; đối tượng Fraction nên được xem là bất biến. | $1/3$ |
| **list** (danh sách) | Tập hợp có thứ tự, thay đổi được, viết bằng ngoặc vuông và có thể chứa nhiều kiểu. | `["Lan", 3]` |
| **tuple** (bộ) | Tập hợp có thứ tự, thường dùng khi không muốn thay đổi cấu trúc phần tử sau khi tạo. | `("Lan", 3)` |
| **set** (tập hợp) | Tập các phần tử không trùng lặp, thích hợp kiểm tra hoặc loại phần tử lặp. | `{2, 4}` |
| **dictionary** (từ điển) | Cấu trúc ánh xạ khóa sang giá trị. | `{"ma": "A1"}` |
| **Series** (chuỗi dữ liệu có nhãn) | Cấu trúc một chiều có nhãn chỉ mục, có thể chứa số, chuỗi hoặc đối tượng Python. | Chỉ mục ngày gắn với giá đóng cửa |
| **array** (mảng) | Cấu trúc nhiều phần tử, thường dùng cho tính toán số và thao tác theo vị trí. | Mảng các giá trị nhiệt độ |
| **matrix** (ma trận) | Bảng số hai chiều; có thể dùng để biểu diễn hệ tuyến tính $AX=B$. | Ma trận hệ số $A$ |
| **DataFrame** (khung dữ liệu) | Cấu trúc bảng hai chiều có hàng và cột mang nhãn; các cột có thể chứa kiểu dữ liệu khác nhau. | Bảng mã hàng và doanh thu |
| **OHLCV** (mở cửa, cao nhất, thấp nhất, đóng cửa, khối lượng) | Nhóm trường mô tả giao dịch: giá mở, giá cao nhất, giá thấp nhất, giá đóng và khối lượng. Giá điều chỉnh tính đến sự kiện doanh nghiệp. | Một hàng dữ liệu giao dịch có đủ các trường trên |
| **arithmetic operators** (toán tử số học) | Toán tử thực hiện tính toán như cộng, trừ, nhân và chia. | `a + b` |
| **comparison operators** (toán tử so sánh) | Toán tử so sánh hai giá trị và tạo kết quả Boolean. | `price >= 10` |

## 6. Ví dụ minh họa

**Câu 5** kiểm tra cách phân biệt cấu trúc một chiều và bảng. Hãy xét dữ liệu tên mặt hàng và số lượng. Nếu chỉ có một dãy số lượng, Series có thể gắn mỗi số với chỉ mục tương ứng. Nếu cần giữ cả tên hàng lẫn số lượng thành các cột, DataFrame phù hợp hơn. Mảng thường hướng đến tính toán phần tử cùng kiểu; không nên xem nó như bảng linh hoạt chứa cột chuỗi và số khác nhau.

**Câu 8** dùng dữ liệu giá cổ phiếu. OHLCV không phải năm phép toán: đó là tên nhóm trường. “High” là giá lớn nhất trong kỳ, “low” là nhỏ nhất; “open” và “close” là giá lúc bắt đầu và kết thúc giao dịch. “Volume” đo tổng hoạt động giao dịch. Giá điều chỉnh phản ánh các sự kiện như cổ tức hoặc tách cổ phiếu. Vì vậy, nếu câu hỏi hỏi số lượng giao dịch thì chọn volume, không phải close.

**Câu 10** hỏi phép cập nhật Series theo chỉ mục. Cần phân biệt nhãn chỉ mục với vị trí thứ tự. Với chỉ mục được gán rõ như `"a"`, cập nhật qua `series.loc["a"]` có nghĩa là tìm nhãn `"a"`; `iloc` dùng vị trí nguyên theo thứ tự. Đáp án nào nói rằng hai cách luôn đồng nghĩa đều sai.

## 7. Những lỗi thường gặp

- **List và Series:** cả hai đều có thứ tự, nhưng Series có nhãn chỉ mục rõ ràng; list thường truy cập theo vị trí.
- **Array và DataFrame:** array thuận tiện cho tính toán số theo cấu trúc mảng; DataFrame có tên hàng, tên cột và có thể có cột khác kiểu.
- **Tuple và list:** list thay đổi được; tuple thường được dùng như cấu trúc cố định.
- **Set và list:** set loại bỏ trùng lặp và không dùng để giữ thứ tự như một danh sách thông thường.
- **Số nguyên và số thực:** số thực dấu phẩy động có thể biểu diễn gần đúng; Decimal giúp xử lý phép toán thập phân theo quy tắc rõ hơn.
- **Nhãn và vị trí:** nhãn là khóa chỉ mục; vị trí là thứ tự phần tử. Đọc nhầm hai khái niệm có thể lấy sai dữ liệu.
- **Ngày và khoảng thời gian:** datetime biểu diễn mốc thời gian; hiệu của hai mốc tạo khoảng thời gian, nhưng quy đổi chính xác sang tháng hoặc năm cần quy ước lịch.

## 8. Câu hỏi ôn tập

### Câu 1

Kiểu dữ liệu nào của Python biểu diễn một trong hai giá trị luận lý?

A. `str`  
B. `bool`  
C. `float`  
D. `datetime`  

**Đáp án:** B. **Giải thích:** `bool` nhận `True` hoặc `False`; các lựa chọn khác lần lượt biểu diễn chuỗi, số thực và ngày giờ.

### Câu 2

Trong Python, phần ảo của số phức thường được viết với ký tự nào?

A. `i`  
B. `x`  
C. `j`  
D. `r`  

**Đáp án:** C. **Giải thích:** Python dùng hậu tố `j`, chẳng hạn `2 + 3j`; các ký tự còn lại không phải ký hiệu phần ảo chuẩn trong cú pháp số phức Python.

### Câu 3

Đúng hay sai: List Python bắt buộc mọi phần tử phải cùng một kiểu dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** List có thể chứa phần tử thuộc nhiều kiểu khác nhau; việc trộn kiểu có thể hữu ích nhưng cần xử lý cẩn thận.

### Câu 4

Cấu trúc nào ánh xạ một khóa sang một giá trị để tra cứu theo khóa?

A. Dictionary  
B. Matrix  
C. Tuple  
D. Float  

**Đáp án:** A. **Giải thích:** Dictionary lưu cặp khóa và giá trị; matrix, tuple và float không phải cấu trúc ánh xạ khóa-value.

### Câu 5

Giả sử bảng sản phẩm cần có hai cột tên hàng và số lượng, đồng thời muốn truy cập theo tên cột. Cấu trúc nào phù hợp nhất?

A. Một Boolean cho mỗi bảng  
B. Một Fraction có tử và mẫu  
C. Một chuỗi chứa toàn bộ dữ liệu nối bằng dấu phẩy  
D. Một DataFrame có hai cột được đặt tên  

**Đáp án:** D. **Giải thích:** DataFrame biểu diễn hàng và cột có nhãn, hợp với bảng nhiều trường. Chuỗi nối gây khó lọc và tính toán; Boolean và Fraction không chứa bảng dữ liệu.

### Câu 6

(chọn nhiều) Tính chất nào phù hợp với Series?

A. Là cấu trúc một chiều  
B. Có thể có nhãn chỉ mục  
C. Chỉ chứa được số nguyên  
D. Có thể giữ dữ liệu thuộc nhiều kiểu  

**Đáp án:** A, B, D. **Giải thích:** Series là cấu trúc một chiều có chỉ mục và có thể chứa nhiều kiểu dữ liệu. Nó không bị giới hạn chỉ ở số nguyên.

### Câu 7

Đúng hay sai: Phép so sánh như `x < y` thường tạo kết quả Boolean.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phép so sánh trả về đúng hoặc sai để có thể dùng trong điều kiện; nó không mặc nhiên trả về một chuỗi hay ngày giờ.

### Câu 8

Trong bộ dữ liệu OHLCV, trường nào biểu thị tổng lượng hoạt động giao dịch?

A. Open  
B. Volume  
C. High  
D. Close  

**Đáp án:** B. **Giải thích:** Volume là khối lượng giao dịch. Open và close là giá đầu kỳ, cuối kỳ; high là giá cao nhất.

### Câu 9

(chọn nhiều) Giả sử một nhóm muốn tổ chức dữ liệu thành bảng gồm các cột ngày giao dịch, giá đóng cửa và khối lượng. Cách nào phù hợp? (chọn nhiều)

A. Mỗi hàng đại diện cho một quan sát giao dịch  
B. Đưa cả dữ liệu vào một biến Boolean duy nhất  
C. Đặt tên cột để nhận diện từng loại thông tin  
D. Dùng DataFrame để biểu diễn dữ liệu theo hàng và cột  

**Đáp án:** A, C, D. **Giải thích:** Bảng cần các hàng quan sát và cột có ý nghĩa; DataFrame hỗ trợ cách tổ chức đó. Một Boolean không thể đại diện đầy đủ nhiều trường dữ liệu.

### Câu 10

Khi cập nhật giá trị Series bằng nhãn chỉ mục `"a"`, cách truy cập nào nêu rõ ý nghĩa theo nhãn?

A. `series.loc["a"]`  
B. `series.iloc["a"]`  
C. `series.type("a")`  
D. `series.column("a")`  

**Đáp án:** A. **Giải thích:** `loc` truy cập theo nhãn. `iloc` dùng vị trí nguyên; hai tên hàm còn lại không phải cách truy cập Series chuẩn.

### Câu 11

Đúng hay sai: Decimal được thiết kế để hỗ trợ số học thập phân với làm tròn có kiểm soát hơn kiểu float thông thường.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Decimal hỗ trợ số học thập phân với quy tắc làm tròn xác định; nó không làm mọi phép tính trở nên miễn phí hay tự động đúng nếu chọn sai quy tắc.

### Câu 12

Để biểu diễn hệ phương trình tuyến tính có dạng $AX=B$, đối tượng nào thường biểu diễn các hệ số ở vế trái?

A. Một string  
B. Một set  
C. Một matrix  
D. Một datetime  

**Đáp án:** C. **Giải thích:** Matrix biểu diễn hệ số theo hàng và cột. String, set và datetime không thể hiện trực tiếp cấu trúc hệ tuyến tính.

### Câu 13

Nêu một điểm khác nhau giữa list và tuple, đồng thời nêu một tình huống phù hợp với Series.

**Đáp án:** List có thể thay đổi phần tử, còn tuple thường dùng cho nhóm giá trị cố định. Series phù hợp khi cần lưu một dãy giá trị có chỉ mục, chẳng hạn giá đóng cửa gắn với ngày giao dịch.

## 9. Tóm tắt kiến thức

- Kiểu dữ liệu như số, Boolean, chuỗi và datetime quyết định cách biểu diễn và thao tác giá trị.
- Decimal và Fraction phục vụ nhu cầu biểu diễn số thập phân và số hữu tỉ.
- List, tuple, set và dictionary khác nhau về thứ tự, khả năng thay đổi và cách tra cứu.
- Series và array thường biểu diễn dữ liệu một chiều; matrix biểu diễn dữ liệu hai chiều.
- DataFrame tổ chức dữ liệu dạng bảng với hàng, cột và nhãn.
- OHLCV mô tả giá mở, cao nhất, thấp nhất, đóng cửa và khối lượng; giá điều chỉnh tính đến sự kiện doanh nghiệp.
- Toán tử số học tính toán, còn toán tử so sánh tạo kết quả luận lý.

## 10. Bài học tiếp theo

Tiếp tục với [Câu lệnh điều kiện, vòng lặp và bài toán gợi ý bán chéo](../02-dieu-khien-va-ham/01-cau-lenh-dieu-kien-vong-lap-va-bai-toan-goi-y-ban.md) để điều khiển luồng chương trình và xử lý các tình huống dựa trên dữ liệu.
