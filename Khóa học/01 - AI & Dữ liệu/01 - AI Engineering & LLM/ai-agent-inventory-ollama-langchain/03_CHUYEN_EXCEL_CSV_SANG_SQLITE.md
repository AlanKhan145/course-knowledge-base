---
id: sql-agent--bai-03-ton-kho-sqlite
title: "Bài 03 — Chuyển dữ liệu tồn kho từ Excel/CSV sang SQLite"
description: "Đọc dữ liệu tồn kho bằng pandas, kiểm tra chất lượng, nạp vào SQLite và xác minh bảng report để SQL agent truy vấn."
order: 3
difficulty: beginner
language: vi
tags: [python, pandas, csv, excel, sqlite, etl, sql-agent, data-validation]
objectives:
  - Giải thích ý nghĩa và kiểu dữ liệu của bảy trường tồn kho.
  - Đọc CSV hoặc Excel và kiểm tra dữ liệu bằng pandas.
  - Tạo bảng report trong SQLite và xác minh bằng SELECT.
  - Phân biệt replace, append và UPSERT.
  - Thực hiện truy vấn tham số hóa theo SKU.
prerequisites:
  - Python cơ bản và khái niệm bảng dữ liệu.
assessment: true
---

# Bài 03 — Chuyển dữ liệu tồn kho từ Excel/CSV sang SQLite

> [!SUMMARY] Tóm tắt
> Xây dựng quy trình ETL từ bảng tồn kho CSV/Excel sang cơ sở dữ liệu SQLite. Kết quả là tệp `grocery_data.db` chứa bảng `report` với bảy trường dữ liệu đã kiểm tra, sẵn sàng cho SQL agent thực hiện các truy vấn đọc.

## 1. Tổng quan

Một cửa hàng thường quản lý số lượng hàng, giá bán hoặc giá nhập, hạn sử dụng và ngưỡng đặt hàng bằng Excel. Khi người dùng hỏi SQL agent: **“SKU-02 còn bao nhiêu hàng và giá mỗi đơn vị là bao nhiêu?”**, hệ thống cần một nguồn dữ liệu có cấu trúc để tạo và thực thi câu SQL chính xác.

Thay vì đưa toàn bộ bảng tính vào prompt, ta nhập dữ liệu vào SQLite. `pandas` đóng vai trò đọc và kiểm tra bảng dữ liệu; `sqlite3` kết nối tới database; SQL truy xuất các trường cần thiết. Agent chỉ là lớp sử dụng kết quả, không tự tạo ra số liệu tồn kho.

```mermaid
flowchart LR
    A["Bảng tính tồn kho"] --> B["Python + pandas"]
    B --> C[("SQLite: report")]
    U["Câu hỏi người dùng"] --> D["SQL agent"]
    D -->|"SELECT"| C
    C -->|"Hàng kết quả"| D
    D --> E["Câu trả lời"]
    classDef input fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    classDef processing fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef storage fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A,U input
    class B,D processing
    class C,E storage
```

*Sơ đồ 1. Luồng nhập dữ liệu và luồng truy vấn là hai quá trình riêng biệt. Bài này tập trung vào luồng nhập và kiểm tra dữ liệu; chưa triển khai SQL agent.*

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Mô tả được ý nghĩa của bảy trường dữ liệu tồn kho.
- [ ] Đọc CSV hoặc Excel thành `DataFrame` và kiểm tra tên cột, kiểu dữ liệu, giá trị thiếu.
- [ ] Phát hiện SKU trùng, số lượng âm, số lượng không nguyên và ngày hết hạn sai định dạng.
- [ ] Tạo bảng `report` trong `grocery_data.db` và đối chiếu số hàng sau khi nhập.
- [ ] Phân biệt `replace`, `append` và cập nhật theo khóa SKU.
- [ ] Truy vấn một SKU bằng placeholder `?` mà không nối trực tiếp đầu vào vào câu SQL.

## 3. Kiến thức cần chuẩn bị

Cần biết biến, hàm, điều kiện, exception và thao tác tệp cơ bản trong Python. Một bảng gồm các cột (thuộc tính) và hàng (bản ghi); một truy vấn SQL có thể chọn một số cột hoặc lọc những hàng thỏa điều kiện.

Cài thư viện trong môi trường Python của dự án:

```bash
python -m pip install pandas openpyxl
```

| Thành phần | Vai trò |
| --- | --- |
| `pandas` | Đọc, chuẩn hóa và kiểm tra dữ liệu dạng bảng |
| `openpyxl` | Engine hỗ trợ đọc/ghi Excel `.xlsx` trong ví dụ |
| `sqlite3` | Module có sẵn trong thư viện chuẩn Python, kết nối SQLite |
| DB Browser for SQLite (tùy chọn) | Xem bảng và chạy SQL bằng giao diện đồ họa |

Tải công cụ đồ họa tại [DB Browser for SQLite](https://sqlitebrowser.org/dl/). Không cần cài một máy chủ database riêng cho bài thực hành này.

## 4. Thử đoán trước

Trả lời trong đầu trước khi đọc phần triển khai:

1. Nếu bảng Excel ghi cột `Inventory ` (có khoảng trắng cuối), còn agent truy vấn `inventory`, điều gì có thể xảy ra nếu không chuẩn hóa tên cột?
2. Nếu hai hàng có cùng SKU nhưng số lượng khác nhau, agent nên trả về số lượng nào? Vì sao cần quy ước trước?
3. Nếu chạy script nhập cùng một CSV hai lần với `append`, số bản ghi thay đổi thế nào khi bảng không có ràng buộc duy nhất?
4. Nếu SKU là `0002`, điều gì có thể xảy ra khi pandas tự suy luận mã là số nguyên?

## 5. Kiến thức cốt lõi

### 5.1. CSV, Excel, DataFrame và SQLite

CSV là tệp văn bản lưu dữ liệu theo hàng, thường phân cách cột bằng dấu phẩy. Excel `.xlsx` là workbook có thể chứa nhiều sheet, kiểu ô, công thức và định dạng. `DataFrame` là cấu trúc bảng hai chiều trong bộ nhớ, cho phép đọc dữ liệu từ các định dạng đó và thao tác thống nhất.

SQLite là hệ quản trị cơ sở dữ liệu nhúng. Trong ví dụ này, các bảng được lưu trong một tệp `.db` và có thể truy vấn bằng SQL sau khi chương trình Python kết thúc.

![Minh họa pandas đọc và ghi dữ liệu giữa DataFrame và các định dạng tệp](https://pandas.pydata.org/docs/_images/02_io_readwrite.svg "Pandas I/O: DataFrame là cấu trúc trung gian khi đọc và ghi dữ liệu")

*Hình 1. Minh họa từ [tài liệu chính thức pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html). Trong bài này chỉ sử dụng CSV, Excel và SQL.*

| Tiêu chí | CSV/Excel | DataFrame | SQLite |
| --- | --- | --- | --- |
| Vai trò | Nguồn đầu vào | Xử lý trung gian | Nơi lưu và truy vấn |
| Lưu trữ | Tệp trên đĩa | Bộ nhớ tiến trình | Tệp database |
| Truy cập | Đọc tệp/sheet | Hàm và phép lọc pandas | Câu lệnh SQL |
| Ràng buộc dữ liệu | Tùy định dạng và quy trình | Kiểm tra bằng code | Có thể khai báo khóa, CHECK, NOT NULL |

### 5.2. Thiết kế bảng `report`

**SKU (Stock Keeping Unit)** là mã định danh một đơn vị quản lý hàng hóa theo quy ước doanh nghiệp. Bài thực hành giả định mỗi SKU xuất hiện đúng một lần trong bảng báo cáo hiện tại. Nếu hàng hóa được quản lý theo lô hoặc nhiều kho, giả định này có thể không phù hợp và cần thiết kế khóa khác.

| Cột | Ý nghĩa | Kiểu SQLite mong muốn | Ví dụ SKU-02 |
| --- | --- | --- | --- |
| `sku` | Mã đơn vị lưu kho | TEXT | SKU-02 |
| `inventory` | Số lượng đang có | INTEGER | 475 |
| `daily_order_quantity` | Lượng đặt hàng trong một ngày | INTEGER | 35 |
| `expiration_date` | Ngày hết hạn | TEXT (ISO `YYYY-MM-DD`) | 2027-02-15 |
| `unit_price` | Giá một đơn vị | REAL (demo) | 28.0 |
| `reorder_point` | Ngưỡng cần đặt hàng lại | INTEGER | 180 |
| `safety_stock` | Mức dự trữ an toàn | INTEGER | 100 |

```mermaid
erDiagram
    REPORT {
        TEXT sku "Dinh danh logic trong demo"
        INTEGER inventory "So luong ton"
        INTEGER daily_order_quantity "Luong dat moi ngay"
        TEXT expiration_date "Ngay ISO"
        REAL unit_price "Gia don vi"
        INTEGER reorder_point "Nguong dat hang"
        INTEGER safety_stock "Du tru an toan"
    }
```

*Sơ đồ 2. Lược đồ logic của bảng `report`. `sku` chưa được khai báo khóa chính vật lý nếu chỉ tạo bảng bằng `to_sql()` như demo; kiểm tra trùng ở Python không tự tạo ràng buộc database.*

SQLite không có lớp lưu trữ ngày riêng. Ta chọn lưu ngày theo chuỗi ISO để ngày có định dạng nhất quán và dễ so sánh/sắp xếp. SQLite có cơ chế **type affinity**: khai báo `INTEGER` hoặc `REAL` trong bảng thông thường không đồng nghĩa mọi giá trị sai kiểu đều bị từ chối. Do đó phải kiểm tra trước khi nhập và, khi cần, bổ sung ràng buộc ở database. Đọc thêm [Datatypes in SQLite](https://www.sqlite.org/datatype3.html).

### 5.3. ETL — Extract, Transform, Load

**ETL** là quy trình lấy dữ liệu từ nguồn, biến đổi/kiểm tra theo quy tắc, rồi ghi dữ liệu vào hệ thống đích.

```mermaid
flowchart TD
    subgraph EX["01 · EXTRACT"]
        A["CSV / Excel"] --> B["read_csv / read_excel"]
    end
    subgraph TR["02 · TRANSFORM"]
        B --> C["Chuẩn hóa tên cột"]
        C --> D{"Đủ cột, SKU hợp lệ, số và ngày hợp lệ?"}
        D -->|"Không"| X["Báo lỗi và dừng trước khi ghi"]
    end
    subgraph LO["03 · LOAD"]
        D -->|"Có"| E["DataFrame.to_sql"]
        E --> F[("grocery_data.db")]
    end
    F --> G["SELECT / COUNT / PRAGMA"]
    G --> H{"Kết quả khớp dữ liệu đã kiểm tra?"}
    H -->|"Có"| I["Hoàn tất"]
    H -->|"Không"| J["Điều tra lỗi, không công bố dữ liệu"]
    classDef source fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    classDef validate fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef good fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef error fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D
    class A,B source
    class C,D,G,H validate
    class E,F,I good
    class X,J error
```

*Sơ đồ 3. Dữ liệu không đạt yêu cầu bị chặn trước bước Load. Sau Load vẫn cần kiểm tra để phát hiện kết quả không đúng kỳ vọng.*

## 6. Giải thích chi tiết

### 6.1. Đọc và chuẩn hóa dữ liệu

```python
import pandas as pd

frame = pd.read_csv("grocery_data.csv", dtype=str)
# Hoặc đọc Excel:
# frame = pd.read_excel("grocery_data.xlsx", dtype=str, engine="openpyxl")

frame.columns = frame.columns.str.strip().str.lower()
print(frame.head())
print(frame.dtypes)
```

`dtype=str` giúp giữ mã SKU dạng văn bản, kể cả mã có số 0 ở đầu nếu chúng thực sự được lưu dạng văn bản trong nguồn. Nếu Excel lưu `0002` dưới dạng số 2 và chỉ dùng định dạng hiển thị, đọc thành chuỗi không thể tự phục hồi quy tắc mã gốc. Hãy lưu cột SKU dưới dạng Text trong Excel.

`strip()` loại bỏ khoảng trắng đầu/cuối tên cột; `lower()` đưa tên cột về chữ thường. Đây là chuẩn hóa **tên trường**, không phải tự ý đổi mã SKU. Nếu Excel dùng tên tiếng Việt hoặc tên khác, hãy ánh xạ rõ ràng, chẳng hạn `frame.rename(columns={"mã hàng": "sku"})`, theo quy ước đã thống nhất.

### 6.2. Kiểm tra chất lượng dữ liệu

| Quy tắc | Ví dụ sai | Hậu quả nếu bỏ qua |
| --- | --- | --- |
| Đủ bảy trường | Thiếu `unit_price` | Agent không truy vấn được giá |
| Không trùng tên cột sau chuẩn hóa | `SKU` và `sku` | Không biết cột nào là nguồn chính |
| SKU không rỗng, không trùng | Hai dòng `SKU-02` | Truy vấn một mã trả nhiều hàng |
| Số lượng nguyên, không âm | `-10`, `2.5` | Báo cáo tồn kho không phù hợp quy tắc demo |
| Giá hữu hạn, không âm | `abc`, `inf`, `-28` | Kết quả tính toán sai |
| Ngày hợp lệ theo ISO | `2027-02-30` | Lọc ngày không đáng tin cậy |

> [!WARNING] Không tự sửa mã SKU theo phỏng đoán
> `SKU2`, `SKU-2`, `SKU-02` và `SKU 02` có thể là các mã khác nhau. Chỉ chuẩn hóa chúng về một mã khi có quy tắc hoặc bảng ánh xạ đã được doanh nghiệp xác nhận. Ví dụ này chỉ bỏ khoảng trắng đầu/cuối giá trị SKU, theo quy ước của bộ dữ liệu minh họa.

### 6.3. Chọn chế độ ghi bảng

`DataFrame.to_sql()` ghi các hàng của DataFrame vào bảng SQL. Tham số `if_exists` xác định điều gì xảy ra khi bảng đích đã tồn tại.

| Chế độ | Hành vi khi bảng đã tồn tại | Khi nên dùng |
| --- | --- | --- |
| `fail` | Báo lỗi, không thay bảng | Muốn tránh ghi đè ngoài ý muốn |
| `replace` | Xóa bảng cũ, tạo lại và ghi dữ liệu | Demo hoặc làm mới toàn bộ snapshot đã kiểm tra |
| `append` | Chèn thêm bản ghi vào bảng | Bổ sung dữ liệu mới khi đã có chiến lược khóa và kiểm tra |
| UPSERT (SQL riêng) | Chèn hoặc cập nhật theo xung đột khóa | Đồng bộ bản ghi theo SKU khi đã thiết kế khóa |

```mermaid
flowchart TD
    A{"Mục tiêu nhập dữ liệu?"}
    A -->|"Làm mới toàn bộ snapshot demo"| B["replace"]
    A -->|"Thêm bản ghi mới"| C["append"]
    A -->|"Cập nhật hoặc thêm theo SKU"| D["UPSERT"]
    A -->|"Không được ghi đè bảng có sẵn"| E["fail"]
    B --> F["Bảng mới từ dữ liệu đầu vào"]
    C --> G["Hàng cũ + hàng mới nếu hợp lệ"]
    D --> H["Cần PRIMARY KEY hoặc UNIQUE phù hợp"]
    E --> I["Báo lỗi nếu bảng đã tồn tại"]
    classDef caution fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef normal fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    class B,F caution
    class C,D,E,G,H,I normal
```

*Sơ đồ 4. Chọn cách nạp dựa trên mục đích đồng bộ, không chọn theo thói quen.*

> [!WARNING] `replace` có thể làm mất dữ liệu và cấu trúc cũ
> `replace` không chỉ cập nhật các hàng. Nó có thể loại bỏ bảng, index, trigger và ràng buộc gắn với bảng cũ. Chỉ dùng với database thực hành hoặc snapshot có thể tái tạo. Kiểm tra dữ liệu đầu vào không bảo đảm thao tác ghi với `sqlite3` và pandas có thể rollback toàn bộ nếu xảy ra lỗi. Với dữ liệu thật cần sao lưu và thiết kế chiến lược giao dịch/staging thích hợp.

Ví dụ bảng có 3 hàng và nhập lại cùng 3 hàng: `replace` cho 3 hàng; `append` cho 6 hàng nếu không có ràng buộc ngăn trùng. UPSERT không phải giá trị của `if_exists`; cần viết câu SQL riêng, chẳng hạn `INSERT ... ON CONFLICT(sku) DO UPDATE ...` trên bảng có khóa thích hợp. Xem [SQLite UPSERT](https://www.sqlite.org/lang_upsert.html) và [pandas to_sql](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_sql.html).

### 6.4. Giá tiền và độ chính xác

Trong demo, `unit_price` được lưu bằng `REAL` cho đơn giản. Số dấu phẩy động có thể biểu diễn xấp xỉ một số giá thập phân, do đó không phải lựa chọn lý tưởng cho hạch toán tiền chính xác. Hệ thống thực tế có thể dùng số nguyên theo đơn vị tiền nhỏ nhất (ví dụ cent nếu đồng tiền có cent), hoặc `Decimal` trong lớp tính toán kết hợp cách lưu phù hợp. Khai báo `NUMERIC` trong SQLite không tự bảo đảm số thập phân chính xác tuyệt đối.

## 7. Ví dụ minh họa — xây dựng quy trình hoàn chỉnh

### 7.1. Tạo CSV tồn kho

Tạo tệp `grocery_data.csv` với nội dung sau. Đây là **dữ liệu minh họa tự tạo**, không phải báo cáo kinh doanh thật. Hai giá trị 475 và 28 của SKU-02 được giữ đúng như ví dụ bài học; các số khác dùng để thực hành.

```csv
sku,inventory,daily_order_quantity,expiration_date,unit_price,reorder_point,safety_stock
SKU-01,120,20,2027-01-20,15.50,150,60
SKU-02,475,35,2027-02-15,28.00,180,100
SKU-03,60,12,2027-01-10,42.00,100,75
SKU-04,210,25,2027-03-01,19.90,160,80
SKU-05,95,10,2027-02-28,12.50,95,40
```

| SKU | Tồn kho | Ngưỡng đặt lại | Dự trữ an toàn |
| --- | ---: | ---: | ---: |
| SKU-01 | 120 | 150 | 60 |
| SKU-02 | 475 | 180 | 100 |
| SKU-03 | 60 | 100 | 75 |
| SKU-04 | 210 | 160 | 80 |
| SKU-05 | 95 | 95 | 40 |

```mermaid
xychart-beta
    title "Tồn kho so với ngưỡng đặt lại (dữ liệu demo)"
    x-axis ["SKU-01", "SKU-02", "SKU-03", "SKU-04", "SKU-05"]
    y-axis "Số đơn vị hàng" 0 --> 500
    bar [120, 475, 60, 210, 95]
    line [150, 180, 100, 160, 95]
```

*Biểu đồ 1. Cột biểu diễn tồn kho thực tế trong bộ dữ liệu demo, đường nối biểu diễn ngưỡng đặt lại theo SKU (không phải chuỗi thời gian). SKU-01 và SKU-03 thấp hơn ngưỡng; SKU-05 bằng ngưỡng. Nếu quy tắc demo là `inventory <= reorder_point`, ba SKU này cần được xem xét đặt hàng lại.*

> [!NOTE] Biểu đồ được viết bằng Mermaid `xychart-beta`, không cần Matplotlib hay tệp Python để vẽ. Nếu phiên bản Mermaid của trình đọc chưa hỗ trợ XY Chart, bảng số liệu phía trên vẫn cung cấp đầy đủ dữ kiện.

Có thể tạo thêm bản Excel từ CSV bằng cách chạy đoạn Python sau (tùy chọn):

```python
import pandas as pd

pd.read_csv("grocery_data.csv").to_excel(
    "grocery_data.xlsx", index=False, sheet_name="inventory"
)
```

### 7.2. Nạp bảng bằng phiên bản tối giản

Tạo `load_excel.py` để hiểu phần Load trước. Đoạn này chỉ minh họa thao tác nhập và kiểm tra tên một số cột bắt buộc, chưa phải phiên bản kiểm tra dữ liệu đầy đủ.

```python
import sqlite3
from contextlib import closing
from pathlib import Path
import pandas as pd

DATABASE = Path("grocery_data.db")
SOURCE = Path("grocery_data.csv")

frame = pd.read_csv(SOURCE, dtype={"sku": "string"})
# Với Excel: frame = pd.read_excel("grocery_data.xlsx", engine="openpyxl")
frame.columns = frame.columns.str.strip().str.lower()

required = {"sku", "inventory", "unit_price"}
missing = required - set(frame.columns)
if missing:
    raise ValueError(f"Thiếu cột bắt buộc: {sorted(missing)}")

with closing(sqlite3.connect(DATABASE)) as conn:
    with conn:
        frame.to_sql("report", conn, if_exists="replace", index=False)

print("Đã tạo grocery_data.db với bảng report")
```

- `sqlite3.connect()` mở kết nối, đồng thời tạo tệp database nếu chưa tồn tại.
- `closing()` bảo đảm đóng kết nối sau khi dùng; `with conn` xử lý commit/rollback của giao dịch đang mở theo quy tắc sqlite3.
- `index=False` không ghi index mặc định của pandas thành cột SQL.
- `if_exists="replace"` phù hợp khi tạo lại bảng demo từ snapshot CSV.

### 7.3. Nâng cấp thành script có kiểm tra dữ liệu

Thay toàn bộ nội dung `load_excel.py` bằng phiên bản sau. Đây là bản thực hành tự chứa, không cần tải mã từ thư mục `assets/`. Tất cả kiểm tra được thực hiện trước khi mở kết nối ghi database.

```python
import math
import sqlite3
from contextlib import closing
from pathlib import Path
import pandas as pd

DATABASE = Path("grocery_data.db")
SOURCE = Path("grocery_data.csv")  # hoặc grocery_data.xlsx
COLUMNS = [
    "sku", "inventory", "daily_order_quantity", "expiration_date",
    "unit_price", "reorder_point", "safety_stock",
]
COUNT_COLUMNS = [
    "inventory", "daily_order_quantity", "reorder_point", "safety_stock",
]
SQL_TYPES = {
    "sku": "TEXT", "expiration_date": "TEXT", "unit_price": "REAL",
    **{column: "INTEGER" for column in COUNT_COLUMNS},
}


def load_and_validate(path: Path) -> pd.DataFrame:
    suffix = path.suffix.lower()
    if suffix == ".csv":
        frame = pd.read_csv(path, dtype=str)
    elif suffix == ".xlsx":
        frame = pd.read_excel(path, dtype=str, engine="openpyxl")
    else:
        raise ValueError("Chỉ hỗ trợ CSV hoặc XLSX trong bài này")

    frame.columns = frame.columns.str.strip().str.lower()
    if frame.columns.duplicated().any():
        raise ValueError("Tên cột bị trùng sau chuẩn hóa")
    missing = set(COLUMNS) - set(frame.columns)
    if missing:
        raise ValueError(f"Thiếu cột: {sorted(missing)}")
    frame = frame[COLUMNS].copy()
    if frame.empty:
        raise ValueError("Bảng không có dữ liệu")

    if frame.isna().any().any():
        raise ValueError("Có giá trị rỗng trong trường bắt buộc")

    frame["sku"] = frame["sku"].str.strip()
    if frame["sku"].eq("").any():
        raise ValueError("SKU không được rỗng")
    if frame["sku"].duplicated().any():
        raise ValueError("SKU bị trùng")

    for column in COUNT_COLUMNS:
        text = frame[column].str.strip()
        if not text.str.fullmatch(r"[0-9]+").all():
            raise ValueError(f"{column}: cần số nguyên không âm")
        integers = text.map(int)
        if any(value > 2**63 - 1 for value in integers):
            raise ValueError(f"{column}: vượt phạm vi INTEGER của SQLite")
        frame[column] = integers.astype("int64")

    price = pd.to_numeric(frame["unit_price"], errors="raise")
    if not price.map(math.isfinite).all() or price.lt(0).any():
        raise ValueError("unit_price phải hữu hạn và không âm")
    frame["unit_price"] = price.astype(float)

    date_text = frame["expiration_date"].str.strip()
    if suffix == ".xlsx":
        # Excel có thể trả ngày dạng chuỗi kèm giờ 00:00:00.
        date_text = date_text.str.replace(r" 00:00:00$", "", regex=True)
    if not date_text.str.fullmatch(r"\d{4}-\d{2}-\d{2}").all():
        raise ValueError("expiration_date phải theo YYYY-MM-DD")
    dates = pd.to_datetime(date_text, format="%Y-%m-%d", errors="raise")
    frame["expiration_date"] = dates.dt.strftime("%Y-%m-%d")
    return frame


def main() -> None:
    frame = load_and_validate(SOURCE)
    with closing(sqlite3.connect(DATABASE)) as conn:
        with conn:
            frame.to_sql(
                "report", conn, if_exists="replace", index=False,
                dtype=SQL_TYPES,
            )
            count = conn.execute("SELECT COUNT(*) FROM report").fetchone()[0]
            distinct = conn.execute(
                "SELECT COUNT(DISTINCT sku) FROM report"
            ).fetchone()[0]
        if count != len(frame) or distinct != count:
            raise RuntimeError("Số hàng hoặc số SKU không khớp")
    print(f"Đã nhập {count} hàng vào {DATABASE}, bảng report")


if __name__ == "__main__":
    main()
```

Trong script này, `dtype=SQL_TYPES` xác định kiểu khai báo cho các cột; không tự tạo `PRIMARY KEY` hoặc `CHECK`. Những quy tắc không âm và duy nhất được kiểm tra ở Python trước khi ghi. Cột số lượng trong demo chỉ chấp nhận chuỗi chữ số (ví dụ `12`, không chấp nhận `12.0`); nếu nguồn doanh nghiệp dùng cách biểu diễn khác, cần định nghĩa quy tắc chuyển đổi có chủ đích.

Chạy:

```bash
python load_excel.py
```

Kết quả với CSV mẫu:

```text
Đã nhập 5 hàng vào grocery_data.db, bảng report
```

### 7.4. Xác minh dữ liệu bằng SQL

Mở `grocery_data.db` trong DB Browser for SQLite. Vào **Database Structure** để xem bảng, **Browse Data** để xem các hàng, hoặc **Execute SQL** để chạy truy vấn.

![Ảnh giao diện công cụ DB Browser for SQLite](https://github.com/sqlitebrowser/sqlitebrowser/raw/master/images/sqlitebrowser.png "DB Browser for SQLite — giao diện duyệt và kiểm tra bảng")

*Hình 2. Ảnh giao diện từ [kho mã chính thức DB Browser for SQLite](https://github.com/sqlitebrowser/sqlitebrowser). Ảnh minh họa công cụ, không phải kết quả chạy bộ dữ liệu SKU của bài.*

**Kiểm tra cấu trúc:**

```sql
PRAGMA table_info(report);
```

**Kiểm tra số hàng và số mã khác nhau:**

```sql
SELECT COUNT(*) AS total_rows,
       COUNT(DISTINCT sku) AS distinct_skus
FROM report;
```

| total_rows | distinct_skus |
| ---: | ---: |
| 5 | 5 |

**Đọc tối đa năm hàng theo thứ tự SKU:**

```sql
SELECT sku, inventory, unit_price
FROM report
ORDER BY sku
LIMIT 5;
```

| sku | inventory | unit_price |
| --- | ---: | ---: |
| SKU-01 | 120 | 15.5 |
| SKU-02 | 475 | 28.0 |
| SKU-03 | 60 | 42.0 |
| SKU-04 | 210 | 19.9 |
| SKU-05 | 95 | 12.5 |

**Truy vấn đúng hai trường của một SKU:**

```sql
SELECT inventory, unit_price
FROM report
WHERE sku = 'SKU-02';
```

| inventory | unit_price |
| ---: | ---: |
| 475 | 28.0 |

> [!TIP] `LIMIT 5` không tự bảo đảm thứ tự của hàng. Dùng `ORDER BY` nếu cần kết quả có thứ tự nhất quán.

### 7.5. Truy vấn tham số hóa trong Python

Khi SKU do người dùng cung cấp, không nối trực tiếp đầu vào vào chuỗi câu SQL. Dùng placeholder `?` để driver truyền giá trị dưới dạng tham số.

```python
import sqlite3
from contextlib import closing

sku = "SKU-02"
with closing(sqlite3.connect("grocery_data.db")) as conn:
    row = conn.execute(
        "SELECT inventory, unit_price FROM report WHERE sku = ?",
        (sku,),
    ).fetchone()

if row is None:
    print("Không tìm thấy SKU")
else:
    print(row)
```

Kết quả:

```text
(475, 28.0)
```

`(sku,)` là tuple một phần tử; dấu phẩy là cần thiết. Placeholder chỉ dùng cho **giá trị**, không dùng thay cho tên bảng hay tên cột. Nếu agent được phép tạo cả câu SQL, tham số hóa không đủ để bảo đảm an toàn: cần giới hạn quyền và kiểm tra câu truy vấn theo chính sách của hệ thống.

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant P as Python
    participant S as SQLite
    U->>P: SKU-02
    P->>S: SELECT ... WHERE sku = ? (giá trị SKU riêng)
    S-->>P: (475, 28.0)
    P-->>U: Tồn 475, giá 28.0
```

*Sơ đồ 5. Cấu trúc câu SQL được giữ cố định, giá trị SKU truyền riêng cho driver. Khi không tìm thấy bản ghi, `fetchone()` trả `None`.*

## 8. Thực hành

**Bài tự làm:** sử dụng CSV ở mục 7.1 và script ở mục 7.3.

- [ ] Chạy lần đầu, kiểm tra database có đúng bảng `report` và đủ bảy cột.
- [ ] Đếm số hàng và đối chiếu với CSV.
- [ ] Đổi `inventory` của SKU-02 từ 475 thành 500 rồi nạp lại bằng `replace`.
- [ ] Truy vấn SKU-02 và kiểm tra kết quả mới.
- [ ] Thử nhập `inventory=-10`, xác minh script báo lỗi trước khi ghi.
- [ ] Thử tạo một dòng SKU-02 trùng, kiểm tra thông báo lỗi.
- [ ] Khôi phục CSV hợp lệ; thử truy vấn các SKU có tồn kho nhỏ hơn hoặc bằng ngưỡng đặt lại.

<details>
<summary>Xem lời giải và kết quả mong đợi sau khi tự làm</summary>

Sau khi thay 475 thành 500 và nạp lại, bảng vẫn có 5 hàng vì `replace` tạo lại toàn bộ snapshot. Truy vấn SKU-02 trả `(500, 28.0)`. Dữ liệu âm và SKU trùng bị chặn trước khi mở kết nối ghi, nên database của lần nhập hợp lệ gần nhất vẫn còn nguyên đối với các lỗi đầu vào này.

Truy vấn các SKU chạm hoặc thấp hơn ngưỡng đặt hàng:

```sql
SELECT sku, inventory, reorder_point
FROM report
WHERE inventory <= reorder_point
ORDER BY sku;
```

| sku | inventory | reorder_point |
| --- | ---: | ---: |
| SKU-01 | 120 | 150 |
| SKU-03 | 60 | 100 |
| SKU-05 | 95 | 95 |

Có thể tính số đơn vị thiếu so với ngưỡng bằng `MAX(reorder_point - inventory, 0)` trong SQLite. Đây chỉ là khoảng thiếu so với ngưỡng, không phải số lượng đặt hàng tối ưu thực tế.

</details>

## 9. Những lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| `FileNotFoundError` | Chạy script ở sai thư mục hoặc sai đường dẫn | Kiểm tra `SOURCE` và thư mục hiện tại |
| Thiếu dependency Excel | Chưa cài `openpyxl` | `python -m pip install openpyxl` |
| `no such table: report` | Chưa nạp dữ liệu hoặc mở nhầm file `.db` | Kiểm tra đường dẫn database, chạy script nhập |
| `no such column` | Tên trường trong SQL không khớp schema | Dùng `PRAGMA table_info(report)` |
| Mã `0002` thành `2` | SKU bị suy luận thành số hoặc nguồn Excel chỉ lưu số 2 | Lưu SKU dạng text và đọc với kiểu chuỗi |
| Kết quả `None` | Không có SKU khớp điều kiện | Kiểm tra mã chính thức, không tự suy diễn mã khác |
| Số hàng tăng sau mỗi lần nhập | Dùng `append` với snapshot trùng | Chọn chiến lược đồng bộ và khóa phù hợp |
| Giá tính toán có sai số nhỏ | Dùng số dấu phẩy động | Dùng cách biểu diễn tiền chính xác trong hệ thống thật |

## 10. Giải thích bằng lời của bạn

Trước khi làm quiz, viết ngắn gọn vào ghi chú cá nhân:

- Vì sao cần `DataFrame` trung gian thay vì chỉ mở CSV bằng SQL agent?
- `replace` khác `append` như thế nào khi chạy lại cùng dữ liệu?
- Vì sao SKU cần giữ dạng text và không tự ý đồng nhất các mã?
- Nếu `inventory` không hợp lệ, quy trình cần dừng ở bước nào?
- Một truy vấn SQL có tham số an toàn hơn nối chuỗi ở điểm nào?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao cần kiểm tra tên cột trước khi SQL agent tạo truy vấn?

A. Để mô hình chạy nhanh gấp đôi.  
B. Để tránh truy vấn vào trường không tồn tại trong schema.  
C. Để tự tạo thêm một cột giá.  
D. Để tự đổi tất cả mã SKU.

**Đáp án:** B. **Giải thích:** SQL phải dùng tên trường thực tế của database. Kiểm tra schema không tự làm tăng tốc mô hình, thêm giá hoặc đổi SKU.

### Câu 2

Bảng `report` có 5 hàng. Nạp một snapshot mới có 5 hàng bằng `if_exists="replace"` thành công. Kết quả là gì?

A. Bảng có 10 hàng.  
B. Chỉ hàng có SKU mới được thêm.  
C. Bảng cũ được sao lưu tự động.  
D. Bảng cũ được thay bằng bảng mới chứa 5 hàng.

**Đáp án:** D. **Giải thích:** `replace` tạo lại bảng từ DataFrame; không tự lưu lịch sử, không tự UPSERT và không nối thêm hàng.

### Câu 3

Câu SQL nào lấy tồn kho và giá của riêng SKU-02?

A. `SELECT inventory, unit_price FROM report WHERE sku = 'SKU-02';`  
B. `SELECT inventory, unit_price FROM report;`  
C. `SELECT sku FROM report WHERE sku = 'SKU-02';`  
D. `SELECT * FROM report WHERE sku = 'SKU-03';`

**Đáp án:** A. **Giải thích:** A chọn đúng hai cột và lọc đúng mã. B thiếu điều kiện lọc, C thiếu hai trường cần lấy, D lọc sai mã.

### Câu 4

Lợi ích chính của placeholder `?` trong `WHERE sku = ?` là gì?

A. Tự xác minh SKU tồn tại.  
B. Tự tạo index.  
C. Tách giá trị đầu vào khỏi cấu trúc SQL.  
D. Cho phép dùng tham số thay mọi tên bảng.

**Đáp án:** C. **Giải thích:** Driver xử lý giá trị tham số thay vì ghép chuỗi SQL. Placeholder không tự xác minh bản ghi, tạo index hoặc thay thế identifier.

### Câu 5

Muốn giữ mã SKU `0002` từ CSV, nên chọn kiểu dữ liệu nào?

A. INTEGER.  
B. TEXT hoặc chuỗi trong pandas.  
C. REAL.  
D. DATE.

**Đáp án:** B. **Giải thích:** SKU là mã định danh, không phải đại lượng số. Chuyển sang số có thể làm mất các số 0 ở đầu.

### Câu 6

Theo bảng dữ liệu mẫu, SKU nào có tồn kho bằng đúng ngưỡng đặt lại?

A. SKU-01.  
B. SKU-02.  
C. SKU-03.  
D. SKU-05.

**Đáp án:** D. **Giải thích:** SKU-05 có tồn kho và ngưỡng đều bằng 95. SKU-01 và SKU-03 thấp hơn ngưỡng, SKU-02 cao hơn.

### Câu 7

Tại sao sử dụng `index=False` khi ghi DataFrame vào bảng `report`?

A. Để không ghi index của DataFrame thành cột SQL bổ sung.  
B. Để xóa tất cả index của database.  
C. Để tự tạo khóa chính SKU.  
D. Để không ghi dữ liệu hàng đầu tiên.

**Đáp án:** A. **Giải thích:** Tham số điều khiển việc ghi nhãn index pandas, không tự quản lý khóa SQL hoặc bỏ hàng đầu.

### Câu 8

Một dòng dữ liệu có `inventory=2.5`. Script kiểm tra của bài nên làm gì?

A. Tự làm tròn lên 3.  
B. Tự làm tròn xuống 2.  
C. Báo lỗi trước khi ghi bảng.  
D. Đổi thành giá trị rỗng rồi tiếp tục.

**Đáp án:** C. **Giải thích:** Theo quy tắc demo, số lượng hàng phải nguyên không âm. Tự làm tròn hoặc bỏ dữ liệu làm thay đổi ý nghĩa chưa được xác nhận.

### Câu 9

Bảng có 5 hàng, không có khóa duy nhất. Gọi `append` thành công hai lần, mỗi lần thêm cùng 5 hàng. Tổng cộng có bao nhiêu hàng?

A. 5.  
B. 10.  
C. 0.  
D. 15.

**Đáp án:** D. **Giải thích:** Ban đầu có 5 hàng, mỗi lần append thêm 5, nên tổng là 5 + 5 + 5 = 15. Append không tự loại SKU trùng.

### Câu 10

Nếu muốn đồng bộ một SKU: có thì cập nhật, chưa có thì thêm, cần chọn những biện pháp nào? (chọn nhiều)

A. Thiết kế khóa `PRIMARY KEY` hoặc `UNIQUE` thích hợp cho SKU.  
B. Dùng `append` và giả định nó tự cập nhật dòng cũ.  
C. Dùng `INSERT ... ON CONFLICT ... DO UPDATE` với khóa tương ứng.  
D. Dùng `replace` để chỉ cập nhật một hàng và chắc chắn giữ mọi hàng khác.

**Đáp án:** A, C. **Giải thích:** UPSERT dựa trên xung đột ràng buộc duy nhất. Append không tự cập nhật, còn replace của pandas thay cả bảng.

### Câu 11

Phát biểu sau đúng hay sai: “SQLite có lớp lưu trữ ngày riêng giống kiểu DATE chuyên biệt của mọi hệ quản trị cơ sở dữ liệu.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** SQLite không có storage class ngày riêng; bài này lưu chuỗi ISO trong cột TEXT.

### Câu 12

Phát biểu sau đúng hay sai: “Trong ví dụ thực hành, nếu dữ liệu đầu vào có SKU trùng, script dừng trước khi gọi `to_sql()`.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** `duplicated().any()` được kiểm tra trong `load_and_validate()` trước khi mở kết nối ghi.

### Câu 13

Phát biểu sau đúng hay sai: “Khai báo `dtype={"sku": "TEXT"}` khi gọi `to_sql()` tự động tạo khóa chính cho cột SKU.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Kiểu khai báo TEXT không tạo ràng buộc PRIMARY KEY hoặc UNIQUE. Phải thiết kế khóa riêng nếu cần.

### Câu 14

Phát biểu sau đúng hay sai: “Nếu không tìm thấy SKU nào thỏa điều kiện, `fetchone()` trả về `None`.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Không có hàng tiếp theo thì cursor trả `None`; chương trình cần xử lý trường hợp này thay vì giả định luôn có kết quả.

### Câu 15

Phát biểu sau đúng hay sai: “`SKU-2` chắc chắn là cùng một sản phẩm với `SKU-02`.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Sự tương đương phụ thuộc quy ước SKU của doanh nghiệp. Tự sửa có thể gộp hai mặt hàng khác nhau.

### Câu 16

Phát biểu sau đúng hay sai: “`REAL` dùng được cho demo nhưng không bảo đảm biểu diễn chính xác tuyệt đối mọi số tiền thập phân.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Số dấu phẩy động có sai số biểu diễn; hệ thống tiền tệ có thể dùng đơn vị nhỏ nhất dạng integer hoặc Decimal với cách lưu phù hợp.

## 12. Luyện thêm

Khối quiz YAML dưới đây được nhúng ngay trong Markdown, theo cú pháp CourseFlow. Các dạng điền khuyết, sắp xếp, ghép cặp và đọc code giúp luyện lại kiến thức theo nhiều cách thay vì chỉ nhận diện đáp án.

```quiz
title: Luyện thêm — ETL và SQLite
questions:
  - type: fill_blank
    prompt: "Hàm pandas đọc tệp CSV là pd.___(...)."
    blanks: [["read_csv"]]
    explanation: "read_csv đọc dữ liệu CSV thành DataFrame."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp các bước nhập dữ liệu tồn kho theo đúng thứ tự."
    items: ["Đọc CSV hoặc Excel", "Chuẩn hóa tên cột", "Kiểm tra kiểu dữ liệu và SKU", "Ghi vào SQLite", "Xác minh bằng truy vấn SQL"]
  - type: matching
    prompt: "Ghép thuật ngữ với chức năng tương ứng."
    pairs:
      - { left: "Extract", right: "Đọc dữ liệu từ CSV hoặc Excel" }
      - { left: "Transform", right: "Chuẩn hóa và kiểm tra dữ liệu" }
      - { left: "Load", right: "Ghi dữ liệu vào database" }
      - { left: "SELECT", right: "Truy xuất hàng và cột cần thiết" }
  - type: single
    prompt: "Đoạn code trả về bao nhiêu hàng với CSV demo ban đầu?"
    code: "conn.execute(\"SELECT COUNT(*) FROM report WHERE inventory <= reorder_point\").fetchone()[0]"
    codeLanguage: python
    options:
      - { id: A, text: "2" }
      - { id: B, text: "3" }
      - { id: C, text: "5" }
      - { id: D, text: "0" }
    answer: B
    explanation: "SKU-01, SKU-03 và SKU-05 đều có tồn kho nhỏ hơn hoặc bằng ngưỡng."
    difficulty: medium
  - type: fill_blank
    prompt: "Trong sqlite3, ký hiệu placeholder được dùng trong WHERE sku = ___ là gì?"
    blanks: [["?"]]
    explanation: "Dấu ? giữ chỗ cho giá trị truyền qua tham số của execute."
    difficulty: easy
  - type: single
    prompt: "Đoạn code sẽ trả về gì nếu SKU-99 không có trong bảng?"
    code: "conn.execute(\"SELECT inventory FROM report WHERE sku = ?\", (\"SKU-99\",)).fetchone()"
    codeLanguage: python
    options:
      - { id: A, text: "0" }
      - { id: B, text: "[]" }
      - { id: C, text: "None" }
      - { id: D, text: "SKU-99" }
    answer: C
    explanation: "fetchone trả None nếu không có hàng kết quả."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

Quy trình nhập dữ liệu là nền tảng cho độ chính xác của SQL agent. Nguồn dữ liệu có cấu trúc và schema nhất quán giúp câu truy vấn có thể được kiểm chứng, thay vì để mô hình phỏng đoán số liệu.

| Kiến thức | Điều cần nhớ |
| --- | --- |
| Đọc nguồn | `read_csv()` / `read_excel()` |
| Chuẩn hóa | Kiểm tra tên cột, giữ SKU dạng text |
| Chất lượng | Chặn SKU trùng, giá trị rỗng, số lượng sai và ngày sai |
| Ghi bảng | `to_sql("report", conn, if_exists="replace", index=False)` |
| Kiểm tra | `PRAGMA table_info`, `COUNT`, `SELECT`, đối chiếu SKU |
| Đồng bộ | `replace` thay bảng; `append` thêm hàng; UPSERT cập nhật theo khóa |
| Truy vấn | `WHERE sku = ?` và truyền giá trị riêng |

## 14. Tài liệu tham khảo

1. [Pandas — How do I read and write tabular data?](https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html): đọc và ghi dữ liệu bảng, hình minh họa I/O.
2. [Pandas — read_csv](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html) và [read_excel](https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html): kiểu dữ liệu, tham số đọc và Excel engine.
3. [Pandas — DataFrame.to_sql](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_sql.html): `if_exists`, `index`, `dtype` và các lưu ý khi ghi SQL.
4. [Python — sqlite3](https://docs.python.org/3/library/sqlite3.html): kết nối, thực thi truy vấn và placeholder.
5. [SQLite — Datatypes](https://www.sqlite.org/datatype3.html): storage class, type affinity, kiểu ngày.
6. [SQLite — UPSERT](https://www.sqlite.org/lang_upsert.html): chèn hoặc cập nhật theo xung đột khóa.
7. [DB Browser for SQLite](https://sqlitebrowser.org/): công cụ kiểm tra database; [ảnh giao diện gốc](https://github.com/sqlitebrowser/sqlitebrowser/raw/master/images/sqlitebrowser.png).
8. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html): cú pháp biểu đồ Markdown; [Mermaid Live Editor](https://mermaid.live/) để xem và chỉnh sửa sơ đồ.
