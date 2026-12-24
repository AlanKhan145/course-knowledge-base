---
id: "pyai--05"
title: "DataFrame và thực hành đọc dữ liệu bán hàng BigMart"
description: "Bạn sẽ giải thích cấu trúc DataFrame, đọc tệp có hoặc không có tiêu đề và kiểm tra dữ liệu bán hàng BigMart bằng Pandas."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "pandas", "dataframe"]
objectives:
  - "Giải thích DataFrame và vai trò của nhãn hàng, nhãn cột."
  - "So sánh cách đọc CSV, TXT và Excel khi tệp có hoặc không có tiêu đề."
  - "Vận dụng Pandas để đọc, kiểm tra và chọn dữ liệu bán hàng BigMart."
  - "Phân biệt thao tác trên bảng với thao tác trên mảng và ma trận."
prerequisites:
  - "Mảng và ma trận: tạo dữ liệu, thao tác và giải hệ tuyến tính"
assessment: true
---

# DataFrame và thực hành đọc dữ liệu bán hàng BigMart

> [!SUMMARY] Tóm tắt nhanh
> DataFrame giúp biểu diễn dữ liệu dạng bảng có hàng, cột và nhãn để kiểm tra, lọc và chuẩn bị cho phân tích. Bài này đưa bạn từ mảng và ma trận sang thực hành đọc tệp bán hàng BigMart bằng Pandas.

## 1. Tổng quan

Dữ liệu bán hàng thường được lưu thành bảng: mỗi dòng là một bản ghi, mỗi cột là một thuộc tính như mặt hàng hoặc doanh thu. Mảng và ma trận phù hợp với tính toán đồng nhất, còn bảng thực tế thường trộn văn bản, số và giá trị thiếu. **DataFrame** (khung dữ liệu) của Pandas là cấu trúc hai chiều có thể thay đổi kích thước, có nhãn hàng và cột, đồng thời cho phép các cột có kiểu dữ liệu khác nhau. Bài học nối kiến thức về mảng và ma trận với việc đọc dữ liệu trước khi phân tích cho AI.

## 2. Mục tiêu học tập

- [ ] Giải thích DataFrame và vai trò của nhãn hàng, nhãn cột.
- [ ] So sánh cách đọc CSV, TXT và Excel khi tệp có hoặc không có tiêu đề.
- [ ] Vận dụng Pandas để đọc, kiểm tra và chọn dữ liệu bán hàng BigMart.
- [ ] Phân biệt thao tác trên bảng với thao tác trên mảng và ma trận.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Mảng và ma trận: tạo dữ liệu, thao tác và giải hệ tuyến tính](./04-mang-va-ma-tran-tao-du-lieu-thao-tac-va-giai-he.md). Hãy nhớ mảng thường lưu các phần tử cùng kiểu để tính toán theo vị trí; ma trận là bảng số hai chiều dùng trong phép nhân và giải hệ như $A X = B$. DataFrame cũng có hai chiều, nhưng thêm nhãn và có thể chứa nhiều kiểu dữ liệu.

## 4. Thử đoán trước

1. Một bảng có cột tên cửa hàng dạng chữ và cột doanh thu dạng số có phù hợp với ma trận số thông thường không?
2. Nếu dòng đầu CSV là dữ liệu chứ không phải tên cột, điều gì có thể xảy ra khi đọc mặc định?
3. Muốn tìm tên bắt đầu bằng chữ S, nên xem cột nào trước?

## 5. Kiến thức cốt lõi

### 5.1. DataFrame gồm dữ liệu, hàng và cột

Một DataFrame có ba thành phần chính: dữ liệu bên trong, trục hàng và trục cột. Nhãn cột giúp ta gọi `Item_Type` hoặc `Item_Outlet_Sales` thay vì phải nhớ vị trí cột; nhãn hàng giúp định vị bản ghi. Mỗi hàng thường mô tả một đối tượng hoặc sự kiện, còn mỗi cột là một thuộc tính.

| Cấu trúc | Cách nhận diện | Khi phù hợp |
|---|---|---|
| Danh sách | Phần tử theo vị trí | Một dãy giá trị đơn giản |
| Mảng hoặc ma trận | Vị trí và phép toán số | Tính toán số học đồng nhất |
| DataFrame | Nhãn hàng, nhãn cột, cột có thể khác kiểu | Dữ liệu dạng bảng cần lọc và xem theo tên |

DataFrame có thể thay đổi kích thước: có thể thêm cột hoặc hàng. Các cột có thể chứa kiểu dữ liệu khác nhau, chẳng hạn cột tên là chuỗi và cột doanh thu là số. Bên trong một cột, dữ liệu thường được xử lý như một **Series** (dãy có nhãn) của Pandas.

### 5.2. Đọc dữ liệu thành bảng

**Pandas** là thư viện Python thường dùng để làm việc với dữ liệu dạng bảng. CSV là văn bản phân tách bằng dấu phẩy hoặc ký tự khác; TXT là văn bản có cấu trúc phân tách; XLS/XLSX là định dạng bảng tính. Hàm thường dùng là `read_csv` cho CSV và văn bản phân tách, `read_excel` cho Excel.

```python
import pandas as pd

sales = pd.read_csv("bigmart.csv")
print(sales.head())
print(sales.shape)
print(sales.columns)
```

Khi tệp không có hàng tiêu đề, dùng `header=None` để dòng đầu được đọc như dữ liệu. Có thể cấp tên cột bằng `names`:

```python
sales = pd.read_csv(
    "bigmart.csv",
    header=None,
    names=["item", "outlet", "sales"]
)
```

Với TXT phân tách bằng tab, có thể dùng `sep="\t"`; nếu dùng dấu chấm phẩy, đặt `sep=";"`. Excel không có tiêu đề có thể đọc bằng `pd.read_excel("bigmart.xlsx", header=None)`. Tên cột tự đặt phải khớp số cột trong tệp.

### 5.3. Kiểm tra trước khi phân tích

Sau khi đọc, xem vài dòng bằng `head()`, kích thước bằng `shape`, tên cột bằng `columns`, và kiểu cùng số giá trị không thiếu bằng `info()`. Các bước này giúp phát hiện đọc lệch cột, tiêu đề bị coi nhầm là dữ liệu, hoặc dữ liệu số đang là chuỗi. Tên cột và cấu trúc thực tế tùy phiên bản, nguồn tệp và cách xuất dữ liệu; hãy kiểm tra bảng đang có thay vì đoán.

### 5.4. Chọn hàng và cột

Dùng `sales["Item_Outlet_Sales"]` để lấy một cột theo tên. Dùng `loc` với nhãn và điều kiện để lọc hàng. Giả sử muốn xem các dòng có doanh thu lớn hơn ngưỡng do người phân tích đặt, điều kiện tạo ra một mặt nạ Boolean; DataFrame chỉ giữ các hàng có điều kiện đúng. Không nên giả định mọi tệp BigMart đều có chính xác tên cột này: hãy đối chiếu `sales.columns` trước.

Một câu hỏi kiểu “tìm phần tử bắt đầu bằng S” cần xác định đang tìm trong cột văn bản nào. Với tên hàng trong cột `item`, có thể dùng `sales["item"].str.startswith("S", na=False)` để tạo điều kiện. `na=False` xem giá trị thiếu là không khớp.

### 5.5. Liên hệ với mảng và ma trận

Mảng ngẫu nhiên từ 10 đến 20 là bài tập tạo dữ liệu số; cách gọi cụ thể phụ thuộc thư viện và quy ước biên có bao gồm 20 hay không. Câu hỏi tìm phần tử bắt đầu bằng S lại thuộc dữ liệu văn bản, nên không thể áp dụng trực tiếp phép so sánh số. Với ma trận, câu hỏi giải $A X = B$ là bài toán đại số tuyến tính: cần ma trận $A$ và véc-tơ hoặc ma trận $B$ cụ thể, cùng điều kiện để nghiệm xác định. DataFrame có thể lưu các con số ấy, nhưng bản thân nó không tự giải hệ.

```mermaid
flowchart LR
    A["Tệp bán hàng"] --> B["Đọc bằng Pandas"]
    B --> C["Kiểm tra hàng cột và kiểu"]
    C --> D["Chọn hoặc lọc dữ liệu"]
    D --> E["Phân tích tiếp cho AI"]
```

## 6. Giải thích chi tiết

DataFrame hữu ích vì dữ liệu thực tế không chỉ là một khối số. Một bảng cửa hàng có thể gồm tên sản phẩm, loại hàng, mã cửa hàng và doanh thu. Nhãn cột làm rõ ý nghĩa; nếu dùng vị trí cột thứ ba, người đọc phải nhớ thứ tự và mã dễ hỏng khi thứ tự thay đổi.

Đọc tệp là bước diễn giải cấu trúc. Tham số `header` quyết định Pandas coi hàng nào là tên cột. Nếu tệp không có tiêu đề mà vẫn dùng mặc định, hàng dữ liệu đầu có thể bị dùng làm nhãn cột và mất khỏi phần dữ liệu. Ngược lại, nếu tệp có tiêu đề nhưng đặt `header=None`, tiêu đề bị đưa vào như một hàng dữ liệu. Vì vậy hãy mở hoặc xem một vài dòng đầu tệp để xác nhận.

> [!TIP] Kiểm tra đầu vào
> Sau khi đọc, đối chiếu `head()`, `shape` và `columns` với cấu trúc mong đợi. Một lần kiểm tra ngắn giúp phát hiện lỗi phân tách trước khi lọc hay tính toán.

> [!WARNING] Không đoán tiêu đề
> Chỉ đặt `header=None` khi hàng đầu thực sự là dữ liệu. Nếu không chắc, kiểm tra tệp gốc và kiểu giá trị ở các dòng đầu.

> [!NOTE] Tên cột BigMart
> Các ví dụ dùng tên cột minh họa. Tệp bạn đang dùng có thể có tên khác, chữ hoa/thường khác hoặc ký tự phân tách khác; thay tên trong mã theo `columns` thực tế.

DataFrame không thay thế ma trận trong mọi tình huống. Khi cần nhân ma trận hoặc giải hệ, chuyển phần dữ liệu số phù hợp sang công cụ tính toán số. Không đưa cột tên sản phẩm vào phép toán số nếu chưa mã hóa và xác định ý nghĩa. Tương tự, không xem mã cửa hàng dạng số là đại lượng có thể cộng trừ có ý nghĩa chỉ vì nó được lưu dưới dạng số.

## 7. Ví dụ minh họa

Giả sử một tệp `bigmart.csv` có tiêu đề `item,outlet,sales`, trong đó `sales` là doanh thu của từng dòng. Ta muốn đọc bảng, xem cấu trúc và tìm mặt hàng có tên bắt đầu bằng S.

1. Đọc tệp bằng `pd.read_csv` vì đây là CSV và có tiêu đề. Pandas dùng hàng đầu làm nhãn cột.
2. Xem `head()` và `columns` để xác nhận cột `item` cùng cột `sales` tồn tại.
3. Lọc cột `item` bằng `str.startswith`, đồng thời đặt `na=False` để dòng thiếu tên không gây lỗi.
4. Chỉ in cột cần xem nhằm giữ kết quả gọn.

```python
import pandas as pd

sales = pd.read_csv("bigmart.csv")
print(sales.head())
print(sales.columns)

starts_with_s = sales["item"].str.startswith("S", na=False)
items_s = sales.loc[starts_with_s, ["item", "outlet", "sales"]]
print(items_s)
```

Nếu nhận `KeyError`, nghĩa là tên cột `item` không có trong bảng; kiểm tra `columns` rồi thay bằng tên thật. Nếu tệp không có tiêu đề, phải đọc với `header=None` và cấp `names` phù hợp trước khi dùng biểu thức này. Đây là ví dụ cấu trúc; kết quả cụ thể phụ thuộc nội dung tệp của bạn.

## 8. Thực hành

Tạo hoặc dùng tệp CSV nhỏ do bạn tự chuẩn bị với ba cột: tên mặt hàng, mã cửa hàng và doanh thu. Nếu tệp không có tiêu đề, đặt tên cột khi đọc. Không cần dùng dữ liệu bán hàng thật.

- [ ] Đọc tệp bằng Pandas với thiết lập tiêu đề phù hợp.
- [ ] In một vài dòng, số hàng/cột và danh sách cột.
- [ ] Lọc các mặt hàng có tên bắt đầu bằng S.
- [ ] Ghi một câu giải thích vì sao dữ liệu bảng phù hợp hơn ma trận số cho tình huống này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải khả thi khi tệp không có tiêu đề:

```python
import pandas as pd

sales = pd.read_csv(
    "my_sales.csv",
    header=None,
    names=["item", "outlet", "sales"]
)
print(sales.head())
print(sales.shape)
print(sales.columns)

mask = sales["item"].str.startswith("S", na=False)
print(sales.loc[mask, ["item", "outlet", "sales"]])
```

Nếu tệp đã có tiêu đề, bỏ `header=None` và `names`. DataFrame phù hợp vì mỗi dòng là một giao dịch hoặc mặt hàng, còn các cột chứa kiểu thông tin khác nhau.

</details>

## 9. Những lỗi thường gặp

- **Nhầm DataFrame với ma trận** — ma trận thường là số và phép toán theo vị trí; DataFrame có nhãn và cột có thể khác kiểu.
- **Nhầm `header=None` với tiêu đề tự nhận diện** — `header=None` nói rằng tệp không có hàng tiêu đề; hãy đặt `names` nếu cần nhãn dễ hiểu.
- **Nhầm lỗi tên cột với lỗi đọc tệp** — `KeyError` thường báo tên được gọi không tồn tại; xem `columns` để kiểm tra.
- **Nhầm mã số với đại lượng** — mã cửa hàng dạng số vẫn có thể chỉ là nhãn, không có ý nghĩa cộng trừ.

## 10. Giải thích bằng lời của bạn

1. DataFrame khác ma trận ở những điểm nào?
2. Hãy mô tả dữ liệu nào tạo thành một hàng và một cột trong bảng bán hàng bạn hình dung.
3. Vì sao cần kiểm tra tên cột sau khi đọc tệp?
4. Tệp không có tiêu đề cần được đọc và đặt nhãn ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả đúng nhất DataFrame của Pandas?

A. Cấu trúc hai chiều có nhãn hàng, cột và có thể chứa cột khác kiểu  
B. Một biến chỉ lưu đúng một con số nguyên  
C. Ma trận bắt buộc mọi ô đều là số thực  
D. Tập hợp không có thứ tự và không có nhãn  

**Đáp án:** A. **Giải thích:** DataFrame là bảng hai chiều có nhãn và hỗ trợ dữ liệu không đồng nhất giữa các cột; các lựa chọn còn lại mô tả cấu trúc khác hoặc áp đặt giới hạn sai.

### Câu 2

Một CSV không có hàng tiêu đề cần được đọc như thế nào?

A. Dùng `pd.read_excel` và mặc định coi dòng đầu là tiêu đề  
B. Dùng `pd.read_csv(..., header=None)` và có thể truyền `names`  
C. Dùng `pd.read_csv(..., header=0)` để giữ dòng đầu làm dữ liệu  
D. Dùng `pd.DataFrame` mà không đọc nội dung tệp  

**Đáp án:** B. **Giải thích:** `header=None` cho biết không có tiêu đề; `names` đặt nhãn cột. Các lựa chọn khác không thể hiện đúng cấu hình đó.

### Câu 3

Vì sao nên xem `sales.columns` sau khi đọc tệp bán hàng?

A. Để Pandas tự xóa mọi giá trị thiếu  
B. Để chuyển tất cả chuỗi thành số  
C. Để xác nhận tên cột trước khi chọn hoặc lọc  
D. Để tự giải phương trình ma trận  

**Đáp án:** C. **Giải thích:** Xem tên cột giúp dùng đúng nhãn trong biểu thức; thao tác này không tự làm sạch dữ liệu hay giải hệ.

### Câu 4

Cần đọc một tệp văn bản phân tách bằng tab, không có tiêu đề. Các thao tác nào phù hợp? (chọn nhiều)

A. Đọc như CSV với `sep="\t"`  
B. Đặt `header=None` để dòng đầu không bị coi là tên cột  
C. Dùng `read_excel` vì mọi tệp bảng đều là Excel  
D. Có thể truyền `names` nếu muốn đặt nhãn cột  

**Đáp án:** A, B, D. **Giải thích:** Tệp phân tách bằng tab có thể đọc bằng `read_csv` với dấu phân cách tương ứng; `header=None` và `names` xử lý tệp không tiêu đề. TXT không tự biến thành Excel.

### Câu 5

Đúng hay sai: Một DataFrame chỉ có thể chứa số và không thể có cột văn bản.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các cột DataFrame có thể có kiểu khác nhau, ví dụ cột tên mặt hàng và cột doanh thu.

### Câu 6

Giả sử muốn lọc các tên mặt hàng bắt đầu bằng S trong cột `item`. Cách nào trực tiếp tạo điều kiện phù hợp và xử lý tên thiếu như không khớp?

A. `sales["item"].sum()`  
B. `sales["item"].str.startswith("S", na=False)`  
C. `sales.shape[0] == "S"`  
D. `sales.columns.startswith("S")`  

**Đáp án:** B. **Giải thích:** `str.startswith` kiểm tra đầu chuỗi theo từng phần tử; `na=False` coi giá trị thiếu là không khớp. Các lựa chọn khác không lọc chuỗi trong cột.

### Câu 7

Vì sao DataFrame phù hợp để lưu bảng bán hàng gồm tên mặt hàng, cửa hàng và doanh thu? Trả lời ngắn.

**Đáp án:** DataFrame biểu diễn mỗi bản ghi thành một hàng, mỗi thuộc tính thành một cột có nhãn. Các cột có thể chứa dữ liệu khác kiểu, nên phù hợp với tên dạng chữ và doanh thu dạng số.

## 12. Tóm tắt kiến thức

- DataFrame là cấu trúc bảng hai chiều có nhãn hàng và cột, kích thước thay đổi được.
- Các cột DataFrame có thể chứa kiểu dữ liệu khác nhau, phù hợp với dữ liệu bán hàng.
- Dùng `read_csv` hoặc `read_excel` theo định dạng; `header=None` dành cho tệp không có tiêu đề.
- Kiểm tra `head()`, `shape`, `columns` và `info()` trước khi phân tích.
- Lọc dữ liệu văn bản bằng điều kiện chuỗi; kiểm tra tên cột thực tế trước khi chạy mã.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- Pandas DataFrame
- Pandas `read_csv` và `read_excel`
- Tài liệu Python về kiểu dữ liệu chuỗi

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Nền tảng Python và dữ liệu](./06-on-tap-nen-tang-python-va-du-lieu.md) để kết nối cấu trúc dữ liệu, mảng, ma trận và bảng qua các câu hỏi tổng hợp.
