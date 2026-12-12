---
id: sql-agent--bai-05-custom-tool
title: "Bài 05 — Xây dựng công cụ tùy chỉnh để tính giá trị tồn kho"
description: "Thiết kế, triển khai, kiểm thử và tích hợp custom tool tính giá trị tồn kho theo giá bán dự kiến vào SQL agent."
order: 5
difficulty: intermediate
language: vi
tags: [python, langchain, sql-agent, custom-tool, decimal, inventory, testing]
objectives:
  - Giải thích được vai trò của custom tool trong SQL agent.
  - Tính và diễn giải đúng giá trị tồn kho theo giá bán đơn vị.
  - Xây dựng tool bằng decorator @tool và kiểm tra đầu vào.
  - Kiểm thử các trường hợp hợp lệ, dữ liệu lỗi và tồn kho bằng 0.
  - Tích hợp tool với SQL toolkit và phân tích luồng gọi công cụ.
prerequisites:
  - Python cơ bản, hàm, kiểu dữ liệu và try/except.
  - Truy vấn SQL SELECT và WHERE cơ bản.
  - Khái niệm LLM, agent và tool.
assessment: true
---

# Bài 05 — Xây dựng công cụ tùy chỉnh để tính giá trị tồn kho

> [!SUMMARY] Từ truy vấn dữ liệu đến tính toán nghiệp vụ
> SQL toolkit giúp agent tìm đúng số liệu trong cơ sở dữ liệu. Custom tool giúp agent thực hiện phép tính nghiệp vụ bằng một hợp đồng đầu vào, công thức và quy tắc kiểm tra nhất quán. Bài này xây dựng `calculate_max_revenue` để tính giá trị hàng còn trong kho theo giá bán đơn vị, không phải doanh thu đã thực hiện.

## 1. Tổng quan

Hãy hình dung một nhân viên quản lý kho hỏi trợ lý AI: **“Nếu bán hết số hàng SKU-02 hiện có với giá niêm yết, tổng số tiền thu về trước các điều chỉnh là bao nhiêu?”** Agent phải tìm số lượng hàng còn lại, lấy giá bán đơn vị rồi áp dụng công thức thích hợp. Nếu chỉ lấy kết quả SQL và yêu cầu LLM tự tính, phép tính có thể đúng nhưng không có một thành phần nghiệp vụ riêng để kiểm tra và tái sử dụng.

![Các kiện hàng được sắp xếp theo vị trí trên kệ kho](https://upload.wikimedia.org/wikipedia/commons/c/c7/Warehouse_goods.jpg "Hình 1 — Hàng tồn kho là hàng đang được lưu giữ, chưa nhất thiết đã bán")

*Hình 1. Kho hàng IKEA Singapore, ảnh ProjectManhattan, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warehouse_goods.jpg), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Ảnh minh họa bối cảnh, không phải dữ liệu SKU-02.*

Giải pháp của bài học là tách hai trách nhiệm: SQL toolkit truy xuất dữ liệu, còn **custom tool** xử lý công thức và kiểm tra đầu vào. Agent điều phối các thành phần và diễn giải kết quả cho người dùng.

```mermaid
flowchart LR
    U([Câu hỏi người dùng]) --> A[SQL agent]
    A --> S[SQL toolkit]
    S --> D[(Cơ sở dữ liệu)]
    D --> S
    S -->|Số lượng và giá| A
    A -->|Chuỗi đầu vào| T[Custom tool]
    T -->|Kết quả hoặc lỗi| A
    A --> R([Câu trả lời])
    classDef actor fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    classDef agent fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef data fill:#F1F5F9,stroke:#64748B,color:#1E293B
    classDef calc fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class U,R actor
    class A agent
    class S,D data
    class T calc
```

*Sơ đồ 1. Agent điều phối hai nhóm công cụ: truy vấn dữ liệu và xử lý nghiệp vụ. Custom tool không kết nối trực tiếp với database.*

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Giải thích sự khác nhau giữa SQL toolkit, custom tool và agent.
- [ ] Tính đúng `inventory × unit_price` và phân biệt với doanh thu, lợi nhuận.
- [ ] Dùng `@tool` để đăng ký một hàm Python thành công cụ LangChain.
- [ ] Phân tích chuỗi `quantity,unit_price` thành số nguyên và số thập phân.
- [ ] Xử lý đầu vào thiếu trường, sai kiểu, số âm, `NaN`, `Infinity` và tồn kho bằng 0.
- [ ] Kiểm thử tool qua `.invoke()` trước khi tích hợp với agent.
- [ ] Kiểm tra agent lấy đúng SKU, gọi đúng công cụ và giải thích đúng kết quả.

## 3. Kiến thức cần chuẩn bị

| Kiến thức | Cần nắm được |
|---|---|
| Python | Hàm, type hint, chuỗi, `if`, `try/except`, `assert` |
| SQL | `SELECT`, `WHERE`, dữ liệu theo hàng và cột |
| Agent | Thành phần chọn công cụ, cung cấp tham số và xử lý kết quả |
| Tool | Hàm có tên, mô tả, schema đầu vào và đầu ra |
| SKU | Mã định danh một đơn vị lưu kho hoặc biến thể sản phẩm |

Để chạy phần custom tool độc lập, cài dependency nếu môi trường chưa có:

```bash
python -m pip install langchain-core
```

Phần tích hợp SQL sử dụng `SQLDatabaseToolkit` trong `langchain-community`. Ví dụ tích hợp ở mục 7 sử dụng `create_sql_agent`; cần môi trường LangChain tương thích, đối tượng `db` và `llm` đã được cấu hình. Không cần model hoặc database để kiểm thử riêng hàm tính toán.

## 4. Thử đoán trước

Trước khi đọc tiếp, hãy tự trả lời:

1. Kho còn 475 sản phẩm, giá mỗi sản phẩm là 28. Số 13.300 có chứng minh doanh nghiệp đã thu được tiền không?
2. Chuỗi `475,28.50` và `475,28,50` khác nhau ở điểm nào?
3. Nếu `inventory = 0`, tool nên trả kết quả bằng 0 hay báo lỗi?
4. Một tool tính chính xác có bảo đảm agent luôn lấy đúng SKU không?

## 5. Kiến thức cốt lõi

### 5.1. Giá trị tồn kho theo giá bán đơn vị

Trong bài này, `calculate_max_revenue` là tên công cụ được giữ để nhất quán với dự án. Công thức mà nó thực hiện là:

$$
V = Q \times P
$$

| Ký hiệu | Tên trường | Ý nghĩa | Đơn vị |
|---|---|---|---|
| $Q$ | `inventory` hoặc `quantity` | Số lượng hiện có trong kho | Sản phẩm |
| $P$ | `unit_price` | Giá bán dự kiến của một sản phẩm | Đơn vị tiền / sản phẩm |
| $V$ | Giá trị trả về | Giá trị tiềm năng theo giá bán | Đơn vị tiền |

Với SKU-02:

$$
\begin{aligned}
Q &= 475 \\
P &= 28 \\
V &= 475 \times 28 \\
  &= 13\,300
\end{aligned}
$$

Kết quả 13.300 đơn vị tiền chỉ là giá trị lý thuyết nếu toàn bộ số lượng được bán đúng mức giá đó, trước giảm giá, hoàn hàng, thuế và chi phí. Đơn vị tiền phải lấy từ dữ liệu nghiệp vụ; bài không giả định là VND hay USD.

> [!WARNING] Đặt tên chỉ tiêu chính xác
> Tên `calculate_max_revenue` không biến phép nhân thành doanh thu đã ghi nhận, lợi nhuận hoặc giá trị hàng tồn kho kế toán theo giá vốn. Trong một sản phẩm mới, `potential_inventory_value` là tên nghiệp vụ rõ nghĩa hơn. Bài này vẫn giữ tên hàm ban đầu để tương thích với mạch triển khai.

| Chỉ tiêu | Căn cứ | Được tool này tính? |
|---|---|---|
| Giá trị tiềm năng theo giá bán | Số lượng tồn × giá bán đơn vị | Có |
| Doanh thu thực hiện | Giao dịch bán và điều kiện ghi nhận | Không |
| Lợi nhuận | Doanh thu và chi phí liên quan | Không |
| Giá trị tồn kho kế toán | Cơ sở xác định giá trị theo chính sách kế toán | Không |

### 5.2. Đồ thị mối quan hệ giữa tồn kho và giá trị

Giữ giá bán cố định ở 28 đơn vị tiền/sản phẩm. Khi số lượng tồn kho tăng, giá trị tiềm năng tăng tuyến tính với hệ số góc bằng 28. Các điểm sau là dữ liệu minh họa được tính từ công thức, không phải số liệu quan sát của doanh nghiệp.

```mermaid
xychart-beta
    title "Giá trị tiềm năng khi giá bán cố định bằng 28"
    x-axis "Số lượng tồn kho" [0, 100, 200, 300, 400, 500]
    y-axis "Giá trị (đơn vị tiền)" 0 --> 14000
    line [0, 2800, 5600, 8400, 11200, 14000]
```

*Đồ thị 1. Hàm số $V(Q)=28Q$. Mỗi 100 sản phẩm tăng thêm tương ứng 2.800 đơn vị tiền.*

| Số lượng | Giá bán đơn vị | Giá trị tiềm năng |
|---:|---:|---:|
| 0 | 28 | 0 |
| 100 | 28 | 2.800 |
| 200 | 28 | 5.600 |
| 300 | 28 | 8.400 |
| 400 | 28 | 11.200 |
| 475 | 28 | 13.300 |
| 500 | 28 | 14.000 |

Nếu số lượng gấp đôi trong khi giá không đổi, giá trị cũng gấp đôi. Ngược lại, khi hết hàng, giá trị theo công thức bằng 0 dù giá mỗi sản phẩm vẫn dương.

### 5.3. Vì sao cần custom tool khi đã có SQL toolkit?

SQL hoàn toàn có thể thực hiện phép nhân trực tiếp, ví dụ `SELECT inventory * unit_price ...`. LLM cũng có thể tính phép nhân đơn giản. Custom tool không phải cách duy nhất để tính, nhưng hữu ích khi cần tập trung logic nghiệp vụ vào một thành phần tái sử dụng, có thể kiểm thử riêng và kiểm soát đầu vào.

| Tiêu chí | LLM tự tính | SQL tính trực tiếp | Custom tool |
|---|---|---|---|
| Công thức | Model suy luận | Biểu thức SQL | Hàm Python xác định |
| Nguồn dữ liệu | Do agent cung cấp | Database | Do bên gọi cung cấp |
| Kiểm thử độc lập nghiệp vụ | Khó kiểm soát hơn | Có thể kiểm thử truy vấn | Dễ kiểm thử qua `.invoke()` |
| Tính toán hàng loạt | Không lý tưởng | Phù hợp với dữ liệu trong DB | Có thể tăng số lần gọi nếu xử lý từng SKU |
| Mở rộng quy tắc ngoài DB | Phụ thuộc model | Phụ thuộc SQL | Dễ tổ chức thành hàm |

Custom tool phù hợp với mục tiêu bài học vì công thức có thể được dùng ở nhiều luồng, chẳng hạn kiểm tra hàng sắp hết, tính điểm đặt hàng lại hoặc áp dụng các quy tắc định giá. Tuy nhiên, tính toán trên toàn bộ kho với hàng triệu hàng có thể phù hợp hơn với SQL hoặc một dịch vụ xử lý theo lô.

### 5.4. Hợp đồng đầu vào và đầu ra

**Hợp đồng (contract)** là quy ước mà bên gọi phải tuân thủ để sử dụng công cụ đúng cách.

| Thành phần | Quy ước |
|---|---|
| Tên tool | `calculate_max_revenue` |
| Tham số | `tool_input: str` |
| Định dạng | `quantity,unit_price` |
| Số lượng | Số nguyên không âm |
| Giá | Số thập phân hữu hạn, không âm |
| Dấu phân cách | Dấu phẩy giữa hai trường, dấu chấm trong phần thập phân |
| Kết quả thành công | Chuỗi số có 2 chữ số sau dấu chấm, ví dụ `13300.00` |
| Kết quả lỗi | Chuỗi bắt đầu bằng `Lỗi:` |
| Tác dụng phụ | Không sửa dữ liệu, không tự truy vấn database |

```mermaid
flowchart LR
    I["tool_input = 475,28.50"] --> S["split(',')"]
    S --> Q["quantity = 475 (int)"]
    S --> P["price = 28.50 (Decimal)"]
    Q --> M["Kiểm tra và nhân"]
    P --> M
    M --> O["13537.50 (str)"]
    classDef inp fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef work fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef out fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class I inp
    class S,Q,P,M work
    class O out
```

*Sơ đồ 2. Chuỗi đầu vào được tách thành hai số; chỉ sau khi kiểm tra hợp lệ mới thực hiện phép nhân.*

### 5.5. `@tool`, type hint và docstring

Decorator `@tool` của LangChain chuyển một hàm Python thành đối tượng công cụ có tên, mô tả và schema tham số. Type hint `str` mô tả kiểu của tham số, còn docstring cho model biết khi nào cần gọi tool và định dạng nào phải sử dụng.

| Thành phần | Vai trò |
|---|---|
| `@tool` | Tạo đối tượng công cụ từ hàm |
| `def calculate_max_revenue(...)` | Xác định tên và logic của công cụ |
| `tool_input: str` | Khai báo tham số chuỗi |
| `-> str` | Mô tả kiểu kết quả mong đợi |
| Docstring | Hướng dẫn model sử dụng tool đúng nghiệp vụ |
| `.invoke(...)` | Gọi công cụ để thực thi |

> [!NOTE]
> Decorator không tự hiểu ý nghĩa nghiệp vụ, không tự lấy dữ liệu đúng từ SQL và không bảo đảm LLM luôn gọi tool theo trình tự mong muốn. Các quy tắc đó vẫn cần được triển khai và kiểm thử.

## 6. Giải thích chi tiết và triển khai

### 6.1. Vì sao sử dụng `Decimal` thay cho `float`?

Một số phân số thập phân như 0.1 không biểu diễn chính xác bằng số thực nhị phân `float`. Khi xử lý giá tiền, nên tạo `Decimal` trực tiếp từ chuỗi thập phân để tránh đưa sai số biểu diễn nhị phân vào phép tính.

```python
from decimal import Decimal

print(0.1 + 0.2)                         # 0.30000000000000004
print(Decimal("0.1") + Decimal("0.2"))   # 0.3
```

`Decimal` vẫn có ngữ cảnh độ chính xác và quy tắc làm tròn. Nó không tự bảo đảm mọi phép toán với số cực lớn đều chính xác tuyệt đối. Trong bài, định dạng `.2f` dùng để trả kết quả có hai chữ số thập phân; ứng dụng tài chính thực tế cần thống nhất thêm giới hạn số, đơn vị tiền và quy tắc làm tròn nghiệp vụ.

> [!TIP]
> Dùng `Decimal("28.50")`, không tạo `Decimal` từ một `float` nếu muốn giữ nguyên biểu diễn thập phân ban đầu.

### 6.2. Thiết kế quy trình kiểm tra

Tool phải phân biệt đầu vào hợp lệ có giá trị bằng 0 với đầu vào lỗi. Ngoài số âm, `Decimal` còn chấp nhận các giá trị đặc biệt như `NaN` và `Infinity`; cần loại bỏ chúng trước khi so sánh với 0 để tránh lỗi so sánh `NaN`.

```mermaid
flowchart TD
    A([Nhận tool_input]) --> B[Tách chuỗi theo dấu phẩy]
    B --> C{Có đúng hai trường?}
    C -->|Không| E1[Trả lỗi định dạng]
    C -->|Có| D[Chuyển int và Decimal]
    D --> F{Chuyển kiểu thành công?}
    F -->|Không| E2[Trả lỗi dữ liệu]
    F -->|Có| G{Giá hữu hạn và hai số không âm?}
    G -->|Không| E3[Trả lỗi miền giá trị]
    G -->|Có| H[Nhân số lượng với giá]
    H --> J{Tính toán thành công và hữu hạn?}
    J -->|Không| E2
    J -->|Có| K[Định dạng 2 chữ số thập phân]
    K --> L([Trả kết quả])
    E1 --> Z([Kết thúc với lỗi])
    E2 --> Z
    E3 --> Z
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef error fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D
    classDef valid fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class C,F,G,J decision
    class E1,E2,E3,Z error
    class H,K,L valid
```

*Sơ đồ 3. Kiểm tra định dạng, kiểu dữ liệu và miền giá trị trước khi tính toán. Số lượng 0 vẫn đi theo nhánh hợp lệ.*

### 6.3. Viết custom tool hoàn chỉnh

Tạo `custom_tools.py` trong dự án khi thực hành. Toàn bộ mã nguồn cần thiết được viết trực tiếp trong bài này; không có file Python đính kèm riêng.

```python
from decimal import Decimal, DecimalException
from langchain_core.tools import tool


@tool
def calculate_max_revenue(tool_input: str) -> str:
    """Calculate theoretical inventory value from 'quantity,unit_price'.

    Input example: '475,28'. Quantity must be a non-negative integer.
    Unit price must be finite and non-negative. Use a decimal point.
    This is not realized sales revenue.
    """
    try:
        parts = tool_input.split(",")

        if len(parts) != 2:
            return "Lỗi: dùng định dạng quantity,unit_price, ví dụ 475,28."

        quantity = int(parts[0].strip())
        price = Decimal(parts[1].strip())

        if not price.is_finite() or quantity < 0 or price < 0:
            return "Lỗi: số lượng và giá phải là số hữu hạn không âm."

        value = Decimal(quantity) * price
        if not value.is_finite():
            return "Lỗi: kết quả tính toán không hữu hạn."

        return f"{value:.2f}"

    except (ValueError, DecimalException):
        return "Lỗi: giá trị đầu vào hoặc phép tính không hợp lệ."
```

So với phiên bản tối giản, thứ tự kiểm tra `is_finite()` được đặt trước `price < 0`; `DecimalException` bao quát `InvalidOperation` và những ngoại lệ thập phân khác như `Overflow`. Tool cũng kiểm tra kết quả hữu hạn trước khi định dạng. Tên, công thức, hợp đồng chuỗi và kết quả hợp lệ vẫn được giữ nguyên. Đầu vào sai kiểu tại schema có thể bị LangChain từ chối trước khi thân hàm chạy.

### 6.4. Đọc hiểu từng khối code

| Đoạn code | Giải thích | Ví dụ |
|---|---|---|
| `tool_input.split(",")` | Tách chuỗi thành các trường | `"475,28"` → `["475", "28"]` |
| `len(parts) != 2` | Từ chối thiếu hoặc thừa trường | `"475,28,50"` bị từ chối |
| `parts[0].strip()` | Loại bỏ khoảng trắng ở hai đầu | `" 475 "` → `"475"` |
| `int(...)` | Chuyển số lượng thành số nguyên | `"475"` → `475` |
| `Decimal(...)` | Chuyển giá thành số thập phân | `"28.50"` → `Decimal("28.50")` |
| `not price.is_finite()` | Từ chối `NaN`, `Infinity` | `"475,NaN"` bị từ chối |
| `quantity < 0 or price < 0` | Từ chối số âm | `"-1,28"` bị từ chối |
| `Decimal(quantity) * price` | Áp dụng công thức nghiệp vụ | `475 × 28 = 13300` |
| `f"{value:.2f}"` | Trả chuỗi có hai chữ số thập phân | `"13300.00"` |
| `except (...)` | Chuyển ngoại lệ dự kiến thành thông báo lỗi | `"sai,28"` |

## 7. Ví dụ minh họa và kiểm thử

### 7.1. Ví dụ chạy tool độc lập

Sau khi tạo `custom_tools.py`, gọi tool thông qua `.invoke()`:

```python
from custom_tools import calculate_max_revenue

result = calculate_max_revenue.invoke("475,28")
print(result)

# Cũng có thể truyền đối tượng tham số theo schema:
print(calculate_max_revenue.invoke({"tool_input": "475,28"}))
```

Kết quả mong đợi:

```text
13300.00
13300.00
```

Hai cách gọi trên chỉ khác hình thức cung cấp tham số; giá trị được tính giống nhau. Khi tích hợp agent, đối tượng tham số có tên `tool_input` giúp mô tả rõ schema gọi công cụ.

### 7.2. Bảng ca kiểm thử

| Mã | Đầu vào | Kết quả mong đợi | Kiến thức kiểm tra |
|---|---|---|---|
| TC01 | `475,28` | `13300.00` | Ca chuẩn |
| TC02 | `1,15.5` | `15.50` | Giá lẻ, định dạng |
| TC03 | `0,28` | `0.00` | Tồn kho bằng 0 |
| TC04 | `20,0` | `0.00` | Giá bằng 0 |
| TC05 | ` 475 , 28.50 ` | `13537.50` | Khoảng trắng và giá lẻ |
| TC06 | `sai,28` | Lỗi dữ liệu | Số lượng sai kiểu |
| TC07 | `2.5,28` | Lỗi dữ liệu | Số lượng không nguyên |
| TC08 | `475` | Lỗi định dạng | Thiếu trường |
| TC09 | `475,28,50` | Lỗi định dạng | Thừa trường |
| TC10 | `-5,28` | Lỗi miền giá trị | Tồn kho âm |
| TC11 | `5,-28` | Lỗi miền giá trị | Giá âm |
| TC12 | `5,NaN` | Lỗi miền giá trị | Không phải số hữu hạn |
| TC13 | `5,Infinity` | Lỗi miền giá trị | Giá vô hạn |
| TC14 | `inventory=475,price=28` | Lỗi dữ liệu | Không chấp nhận nhãn |
| TC15 | `475,` | Lỗi dữ liệu | Giá rỗng |

```python
from custom_tools import calculate_max_revenue

valid_cases = {
    "475,28": "13300.00",
    "1,15.5": "15.50",
    "0,28": "0.00",
    "20,0": "0.00",
    " 475 , 28.50 ": "13537.50",
}

invalid_cases = [
    "sai,28", "2.5,28", "475", "475,28,50",
    "-5,28", "5,-28", "5,NaN", "5,Infinity",
    "inventory=475,price=28", "475,",
]

for raw, expected in valid_cases.items():
    actual = calculate_max_revenue.invoke(raw)
    assert actual == expected, (raw, actual, expected)

for raw in invalid_cases:
    actual = calculate_max_revenue.invoke(raw)
    assert actual.startswith("Lỗi:"), (raw, actual)

print("15 ca kiểm thử đạt.")
```

Dòng thông báo cuối chỉ xuất hiện nếu toàn bộ `assert` đều thành công khi người học chạy chương trình. Đây là kết quả mong đợi, không phải log thực thi agent đã được ghi nhận.

### 7.3. So sánh giá trị giữa các SKU

Giả sử có ba SKU. SKU-02 giữ nguyên dữ kiện của bài, còn SKU-01 và SKU-03 là số liệu giả định bổ sung.

| SKU | Tồn kho | Giá bán đơn vị | Giá trị tiềm năng |
|---|---:|---:|---:|
| SKU-01 | 100 | 45 | 4.500 |
| SKU-02 | 475 | 28 | 13.300 |
| SKU-03 | 200 | 60 | 12.000 |

```mermaid
xychart-beta
    title "So sánh giá trị tiềm năng giữa các SKU"
    x-axis ["SKU-01", "SKU-02", "SKU-03"]
    y-axis "Giá trị (đơn vị tiền)" 0 --> 15000
    bar [4500, 13300, 12000]
```

*Đồ thị 2. SKU-02 có giá trị tiềm năng cao nhất trong ba SKU minh họa dù giá bán mỗi đơn vị thấp nhất. Điều quan trọng là tích của số lượng và giá, không chỉ một trong hai đại lượng.*

### 7.4. Tích hợp với SQL toolkit

SQL toolkit giúp agent xem thông tin bảng, kiểm tra câu truy vấn và truy xuất dữ liệu. Agent dùng công cụ này để lấy `inventory` cùng `unit_price`, sau đó chuyển chúng thành tham số của custom tool.

![Các kệ cao chứa nhiều kiện hàng trong kho](https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Warehouse_interior_showcasing_organized_shelving_and_packages.jpg/960px-Warehouse_interior_showcasing_organized_shelving_and_packages.jpg "Hình 2 — Nhiều vị trí lưu trữ cần được liên kết đúng với mã hàng")

*Hình 2. Ảnh Shixart1985, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warehouse_interior_showcasing_organized_shelving_and_packages.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Không chỉnh sửa nội dung ảnh. Ảnh minh họa việc phải đối chiếu đúng mã hàng.*

Ví dụ truy vấn sau giả định bảng `products` có các cột `sku`, `inventory` và `unit_price`. Tên bảng, cột và điều kiện khóa cần thay theo schema thực tế của dự án.

```sql
SELECT sku, inventory, unit_price
FROM products
WHERE sku = 'SKU-02';
```

Kết quả minh họa:

| sku | inventory | unit_price |
|---|---:|---:|
| SKU-02 | 475 | 28 |

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant A as SQL agent
    participant S as SQL toolkit
    participant D as Database
    participant T as Custom tool
    U->>A: Giá trị tồn kho SKU-02?
    A->>S: Truy vấn SKU-02
    S->>D: SELECT inventory, unit_price
    D-->>S: SKU-02, 475, 28
    S-->>A: Kết quả truy vấn
    alt Có đúng một bản ghi phù hợp và đủ dữ liệu
        A->>T: calculate_max_revenue với 475,28
        T-->>A: 13300.00 hoặc thông báo lỗi
        A-->>U: Diễn giải kết quả hoặc báo lỗi
    else Thiếu dữ liệu hoặc SKU không rõ
        A-->>U: Báo thiếu hoặc cần xác minh dữ liệu
    end
```

*Sơ đồ 4. Trình tự mong muốn: tìm đúng SKU, lấy hai trường, gọi công cụ, rồi trả lời. Không tìm thấy SKU không đồng nghĩa với tồn kho bằng 0.*

Nếu dự án đang sử dụng `create_sql_agent`, có thể đăng ký công cụ bổ sung bằng `extra_tools`. Đây là ví dụ tích hợp, không phải một ứng dụng độc lập đã cấu hình sẵn model và database.

```python
from langchain_community.agent_toolkits import SQLDatabaseToolkit
from langchain_community.agent_toolkits import create_sql_agent
from custom_tools import calculate_max_revenue

# db: đối tượng SQLDatabase đã cấu hình
# llm: chat model hỗ trợ tool calling đã cấu hình

toolkit = SQLDatabaseToolkit(db=db, llm=llm)

agent = create_sql_agent(
    llm=llm,
    toolkit=toolkit,
    agent_type="tool-calling",
    extra_tools=[calculate_max_revenue],
    verbose=True,
)

result = agent.invoke({
    "input": (
        "Tính giá trị tồn kho theo giá bán của SKU-02. "
        "Truy vấn đúng SKU, lấy inventory và unit_price trước. "
        "Nếu đủ dữ liệu và xác định được đúng bản ghi, hãy gọi "
        "calculate_max_revenue với chuỗi quantity,unit_price. "
        "Nếu thiếu dữ liệu hoặc tool báo lỗi, không tự tạo số liệu. "
        "Không gọi kết quả là doanh thu đã thực hiện."
    )
})

print(result["output"])
```

Nếu dự án xây dựng agent bằng một API khác, nguyên tắc vẫn là đăng ký custom tool cùng các tool SQL; `toolkit.get_tools()` trả danh sách tool của toolkit. Tham khảo API [create_sql_agent](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/base/create_sql_agent) để đối chiếu với dependency dự án.

> [!WARNING] Đăng ký tool không đồng nghĩa với bắt buộc gọi tool
> Prompt chỉ hướng dẫn model; model vẫn có thể chọn sai hoặc bỏ qua công cụ. Nếu luồng bắt buộc phải tuân thủ thứ tự SQL → validation → phép tính, hãy thực thi trình tự bằng code hoặc workflow xác định thay vì chỉ dựa vào prompt. Cấp quyền database chỉ đọc khi triển khai agent truy vấn.

### 7.5. Kiểm thử tích hợp và câu trả lời cuối

Với dữ liệu SKU-02 hợp lệ, câu trả lời mong muốn là: “SKU-02 hiện còn 475 sản phẩm, giá bán mỗi sản phẩm là 28 đơn vị tiền. Giá trị tiềm năng theo giá bán là 13.300 đơn vị tiền; đây chưa phải doanh thu đã thực hiện.”

| Tình huống | Hành vi mong đợi |
|---|---|
| SKU tồn tại, số liệu hợp lệ | Gọi tool sau khi truy vấn đúng SKU |
| SKU không tồn tại | Báo không tìm thấy, không suy ra tồn kho 0 |
| Tồn kho bằng 0, giá có dữ liệu | Gọi tool và trả `0.00` |
| Giá là `NULL` | Báo thiếu dữ liệu, không tự thay bằng 0 |
| Nhiều hàng cùng mã SKU | Xác minh cách tổng hợp hoặc định danh bản ghi trước khi tính |
| Tool báo lỗi | Không diễn giải lỗi thành số tiền |

Quan sát trace hoặc log của agent để kiểm tra số liệu truyền vào custom tool. Kết quả phép nhân đúng chưa đủ; phải xác minh nguồn dữ liệu, mã hàng và ý nghĩa câu trả lời.

## 8. Thực hành

### 8.1. Bài tập cơ bản — Kiểm thử tool

- [ ] Tạo `custom_tools.py` bằng đoạn code mục 6.3.
- [ ] Viết `assert` kiểm tra `1,15.5`, `0,28` và `475,28,50`.
- [ ] Thử thêm `5,NaN` và giải thích tại sao phải từ chối.
- [ ] Tự tạo một đầu vào hợp lệ có phần thập phân và tính tay trước khi chạy.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

```python
from custom_tools import calculate_max_revenue

assert calculate_max_revenue.invoke("1,15.5") == "15.50"
assert calculate_max_revenue.invoke("0,28") == "0.00"
assert calculate_max_revenue.invoke("475,28,50").startswith("Lỗi:")
assert calculate_max_revenue.invoke("5,NaN").startswith("Lỗi:")
assert calculate_max_revenue.invoke("12,3.25") == "39.00"
```

`NaN` không phải số hữu hạn; còn số lượng 0 là giá trị hợp lệ. Trường hợp cuối có $12 \times 3.25 = 39$.

</details>

### 8.2. Bài tập nâng cao — Tạo tool tính khoảng thiếu so với ngưỡng đặt hàng

Xây dựng `calculate_reorder_gap` nhận chuỗi `inventory,reorder_point` gồm hai số nguyên không âm. Kết quả là số lượng tối thiểu còn thiếu để tồn kho chạm ngưỡng đã cho, không phải lượng đặt hàng tối ưu.

$$
G = \max(0, R - Q)
$$

Trong đó $R$ là điểm đặt hàng lại và $Q$ là tồn kho hiện tại.

| Đầu vào | Kết quả mong đợi |
|---|---:|
| `30,50` | 20 |
| `50,50` | 0 |
| `80,50` | 0 |
| `-1,50` | Lỗi |

- [ ] Viết docstring mô tả input và ý nghĩa kết quả.
- [ ] Tái sử dụng quy tắc kiểm tra đúng hai trường và không âm.
- [ ] Kiểm thử bốn trường hợp trên.
- [ ] Giải thích vì sao kết quả không phải khuyến nghị số lượng đặt hàng tối ưu.

<details>
<summary>Xem gợi ý triển khai</summary>

Sau khi chuyển hai trường thành `int` và kiểm tra không âm, áp dụng `max(0, reorder_point - inventory)`. Nếu tồn kho đúng ngưỡng, kết quả thiếu hụt bằng 0; điều đó không loại trừ khả năng chính sách đặt hàng kích hoạt tại ngưỡng. Một hệ thống đặt hàng thực còn cần tốc độ tiêu thụ, thời gian giao hàng, hàng đang về và tồn kho an toàn.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Nguyên nhân | Cách sửa |
|---|---|---|
| Truyền `inventory=475,price=28` | Nhầm chuỗi dữ liệu với biểu thức có nhãn | Truyền `475,28` |
| Truyền `475,28,50` | Dùng dấu phẩy cho phần thập phân | Dùng `475,28.50` |
| Truyền `2.5,28` | Số lượng của bài phải là số nguyên | Không làm tròn âm thầm; xác minh đơn vị lưu kho |
| `NaN` hoặc `Infinity` được tiếp nhận | Chưa kiểm tra miền giá trị của `Decimal` | Gọi `is_finite()` trước khi so sánh |
| Coi `0,28` là lỗi | Nhầm giá trị 0 với dữ liệu thiếu | Chỉ từ chối số âm và dữ liệu không hợp lệ |
| Giá bị `NULL` nhưng tự đổi thành 0 | Làm mất ý nghĩa dữ liệu thiếu | Báo thiếu dữ liệu |
| Agent lấy giá SKU khác | Ghép bản ghi sai | Kiểm tra mã SKU và trace gọi tool |
| Gọi tool trước khi lấy SQL | Agent điều phối sai | Kiểm thử tích hợp; nếu bắt buộc, điều phối bằng code |
| Coi `13300.00` là doanh thu thực | Nhầm chỉ tiêu | Nêu rõ đây là giá trị tiềm năng theo giá bán |
| Dùng `float` tùy tiện cho tiền | Sai số biểu diễn nhị phân | Dùng `Decimal` từ chuỗi và thống nhất làm tròn |

## 10. Giải thích bằng lời của bạn

Không nhìn lại code, hãy viết một đoạn ngắn trả lời:

- SQL toolkit, agent và custom tool khác nhau như thế nào?
- Tại sao `quantity,unit_price` được coi là hợp đồng đầu vào?
- Tại sao giá trị tồn kho bằng 0 khác với việc không tìm thấy SKU?
- Khi nào phép nhân đúng nhưng câu trả lời nghiệp vụ vẫn sai?

Nếu chưa trả lời được một câu, hãy quay lại mục tương ứng, rồi tự giải thích lần nữa mà không nhìn tài liệu.

## 11. Câu hỏi ôn tập

### Câu 1

Một SQL agent nhận yêu cầu tính giá trị tiềm năng của SKU-02. Tại sao phải truy vấn đúng SKU trước khi gọi `calculate_max_revenue`?

A. Vì tool cần nhận số lượng và giá có căn cứ từ bản ghi tương ứng.  
B. Vì tool tự tạo giá bán khi không có dữ liệu.  
C. Vì SQLite không thể thực hiện phép nhân.  
D. Vì decorator tự kết nối tới database.  

**Đáp án:** A. **Giải thích:** Tool chỉ tính từ hai giá trị được cung cấp. B, C và D sai vì tool không tự tạo dữ liệu hay kết nối DB, và SQL có hỗ trợ phép nhân.

### Câu 2

Decorator `@tool` trong đoạn code có vai trò gì?

A. Tự xác nhận mọi dữ liệu đầu vào đều đúng nghiệp vụ.  
B. Chuyển hàm Python thành công cụ có tên, mô tả và schema để agent gọi.  
C. Tự chạy toàn bộ bộ kiểm thử.  
D. Tự tạo bảng `products`.  

**Đáp án:** B. **Giải thích:** Decorator tạo đối tượng tool; việc xác minh nghiệp vụ, kiểm thử và tạo bảng là trách nhiệm riêng của ứng dụng.

### Câu 3

Một SKU còn 475 sản phẩm, giá đơn vị là 28. Tool trả chuỗi nào?

A. `503.00`  
B. `447.00`  
C. `13300.00`  
D. `13300`  

**Đáp án:** C. **Giải thích:** $475 \times 28 = 13300$; định dạng `.2f` giữ hai chữ số thập phân. D đúng về giá trị số nhưng không đúng hợp đồng đầu ra.

### Câu 4

Tại sao đoạn code dùng `Decimal(parts[1].strip())` thay cho `float(...)`?

A. Vì Decimal tự loại bỏ mọi lỗi nghiệp vụ.  
B. Vì Decimal tự truy vấn giá bán từ SQL.  
C. Vì float không thể thực hiện phép nhân.  
D. Vì Decimal từ chuỗi giữ biểu diễn thập phân phù hợp hơn với dữ liệu giá.  

**Đáp án:** D. **Giải thích:** `Decimal` tránh sai số biểu diễn nhị phân khi chuyển trực tiếp từ chuỗi thập phân. Nó không tự xác minh giá hay loại bỏ mọi vấn đề về làm tròn.

### Câu 5

Đầu vào nào phù hợp với hợp đồng `quantity,unit_price`?

A. `475,28.50`  
B. `475,28,50`  
C. `inventory=475,price=28`  
D. `2.5,28`  

**Đáp án:** A. **Giải thích:** A có đúng hai trường và số lượng nguyên. B thừa trường, C có nhãn, D dùng số lượng không nguyên.

### Câu 6

Kết quả của `calculate_max_revenue.invoke("0,28")` là gì?

A. Lỗi do không có sản phẩm nào.  
B. `0.00`  
C. `28.00`  
D. Không thể xác định giá trị.  

**Đáp án:** B. **Giải thích:** Số lượng bằng 0 là hợp lệ; $0 \times 28 = 0$. Không được nhầm bản ghi có tồn kho 0 với bản ghi không tồn tại.

### Câu 7

Vì sao nên kiểm tra `price.is_finite()` trước khi đánh giá `price < 0`?

A. Để kiểm tra giá có phải số nguyên không.  
B. Để tự động làm tròn giá về 0.  
C. Để loại bỏ `NaN` và `Infinity` trước các phép so sánh nghiệp vụ.  
D. Để bảo đảm giá luôn lớn hơn 0.  

**Đáp án:** C. **Giải thích:** So sánh thứ tự với `NaN` có thể phát sinh `InvalidOperation`. `is_finite()` loại các giá trị đặc biệt trước; giá bằng 0 vẫn hợp lệ.

### Câu 8

Database trả SKU-02 có `inventory = 475`, nhưng `unit_price = NULL`. Agent nên làm gì?

A. Tự giả định giá là 28.  
B. Coi NULL là 0 và trả `0.00`.  
C. Dùng giá của SKU gần nhất.  
D. Báo thiếu giá bán và không tạo kết quả tiền không có căn cứ.  

**Đáp án:** D. **Giải thích:** Giá thiếu khác giá bằng 0. Ba phương án còn lại tự bổ sung dữ liệu không có căn cứ.

### Câu 9

Phát biểu sau đúng hay sai: “Nếu SQL agent đã có SQL toolkit thì SQL không thể thực hiện phép nhân `inventory * unit_price`.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** SQL có thể tính phép nhân. Custom tool được dùng ở đây để đóng gói quy tắc, kiểm tra đầu vào và kiểm thử độc lập.

### Câu 10

Phát biểu sau đúng hay sai: “Giá trị 13.300 từ 475 sản phẩm có giá 28 chứng minh doanh nghiệp đã thu được 13.300 đơn vị tiền.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kết quả mới là giá trị lý thuyết của hàng tồn theo giá bán; không chứng minh giao dịch đã xảy ra.

### Câu 11

Phát biểu sau đúng hay sai: “Nếu giữ nguyên giá bán, tăng gấp đôi số lượng tồn kho sẽ tăng gấp đôi giá trị tiềm năng.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với $V=QP$ và $P$ không đổi, $V(2Q)=2QP=2V(Q)$.

### Câu 12

Phát biểu sau đúng hay sai: “Thêm `calculate_max_revenue` vào `extra_tools` bảo đảm agent luôn gọi tool sau khi truy vấn SQL.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đăng ký chỉ cung cấp công cụ cho agent. Muốn bắt buộc thứ tự, cần điều phối xác định hoặc kiểm soát workflow phù hợp.

### Câu 13

Phát biểu sau đúng hay sai: “Không tìm thấy SKU và tìm thấy SKU với tồn kho bằng 0 là hai tình huống khác nhau.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Một bên thiếu bản ghi, bên kia có dữ liệu xác nhận số lượng 0. Chỉ trường hợp thứ hai có thể đưa vào phép tính nếu giá hợp lệ.

### Câu 14

Phát biểu sau đúng hay sai: “Với `calculate_reorder_gap`, tồn kho 30 và điểm đặt hàng lại 50 thì khoảng thiếu là 20, nhưng chưa đủ căn cứ khẳng định nên đặt mua đúng 20 sản phẩm.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** $\max(0,50-30)=20$. Lượng đặt tối ưu còn phụ thuộc nhiều biến nghiệp vụ khác.

## 12. Luyện thêm

Khối quiz sau sử dụng định dạng YAML nhúng trong Markdown để CourseFlow nhận diện các dạng luyện tập nâng cao. Không cần file `.quiz.json` riêng.

```quiz
title: Luyện tập nâng cao — Custom tool tồn kho
questions:
  - type: fill_blank
    prompt: "Với số lượng 120 và giá 12.50, kết quả chuỗi của calculate_max_revenue là ___."
    blanks: [["1500.00"]]
    explanation: "120 × 12.50 = 1500; hợp đồng đầu ra có hai chữ số thập phân."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp luồng xử lý của SQL agent cho một SKU hợp lệ."
    items: ["Xác định SKU", "Truy vấn số lượng và giá", "Xác minh dữ liệu", "Gọi custom tool", "Diễn giải kết quả"]
  - type: matching
    prompt: "Ghép thành phần với trách nhiệm tương ứng."
    pairs:
      - { left: "SQL toolkit", right: "Truy xuất dữ liệu từ database" }
      - { left: "Custom tool", right: "Thực thi công thức nghiệp vụ" }
      - { left: "Agent", right: "Điều phối công cụ và trả lời" }
      - { left: "Decimal", right: "Biểu diễn số thập phân" }
  - type: single
    prompt: "Với tool đã triển khai, đoạn code trả về chuỗi nào?"
    code: 'calculate_max_revenue.invoke("12,3.25")'
    codeLanguage: python
    options:
      - { id: A, text: "15.25" }
      - { id: B, text: "39" }
      - { id: C, text: "39.00" }
      - { id: D, text: "Lỗi định dạng" }
    answer: C
    explanation: "12 × 3.25 = 39 và .2f định dạng thành 39.00."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

```mermaid
flowchart TD
    C[Custom tool tính giá trị tồn kho]
    C --> D[Đầu vào từ SQL]
    C --> V[Kiểm tra dữ liệu]
    C --> F[Phép tính bằng Decimal]
    C --> R[Đầu ra có ý nghĩa nghiệp vụ]
    D --> D1[Đúng SKU và đủ hai trường]
    V --> V1[Đúng định dạng, nguyên, hữu hạn, không âm]
    F --> F1[Quantity nhân Unit price]
    R --> R1[Chuỗi 2 chữ số thập phân hoặc lỗi]
    R --> R2[Không phải doanh thu đã thực hiện]
    classDef core fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef branch fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef leaf fill:#F1F5F9,stroke:#64748B,color:#1E293B
    class C core
    class D,V,F,R branch
    class D1,V1,F1,R1,R2 leaf
```

*Sơ đồ 5. Bốn thành phần cần nhớ: nguồn dữ liệu, kiểm tra đầu vào, phép tính và diễn giải đầu ra.*

- SQL toolkit tìm dữ liệu; custom tool thực thi quy tắc tính toán; agent điều phối hai thành phần.
- `@tool`, type hint và docstring giúp mô tả công cụ để agent có thể gọi.
- `Decimal` từ chuỗi phù hợp với dữ liệu giá, nhưng vẫn cần chính sách độ chính xác và làm tròn.
- Công thức $V=QP$ cho giá trị tiềm năng theo giá bán, không phải doanh thu thực hiện hay lợi nhuận.
- Kiểm thử riêng tool trước khi kiểm thử toàn bộ SQL agent.
- Một kết quả đáng tin cần cả phép tính đúng, dữ liệu đúng và cách diễn giải đúng.

## 14. Tài liệu tham khảo

| Tài liệu | Nội dung nên đọc |
|---|---|
| [LangChain — Tools](https://docs.langchain.com/oss/python/langchain/tools) | Định nghĩa công cụ, decorator và mô tả tham số |
| [LangChain Core — tool](https://reference.langchain.com/python/langchain-core/tools/convert/tool) | API chuyển hàm thành tool |
| [LangChain — SQLDatabaseToolkit](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/toolkit/SQLDatabaseToolkit) | Tạo toolkit truy vấn cơ sở dữ liệu |
| [LangChain — create_sql_agent](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/base/create_sql_agent) | Tham số `extra_tools` và tích hợp công cụ bổ sung |
| [Python — decimal](https://docs.python.org/3/library/decimal.html) | Tạo Decimal từ chuỗi, `is_finite`, ngoại lệ và ngữ cảnh tính toán |
| [Mermaid — Flowchart](https://mermaid.js.org/syntax/flowchart.html) | Sơ đồ luồng và định dạng node |
| [Mermaid — Sequence diagram](https://mermaid.js.org/syntax/sequenceDiagram.html) | Sơ đồ tương tác giữa người dùng, agent và tool |
| [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html) | Biểu đồ đường và cột |
| [Mermaid Live Editor](https://mermaid.live/) | Dán và kiểm tra trực tiếp mã Mermaid |

> [!NOTE] Hiển thị học liệu
> Sơ đồ và đồ thị dùng khối `mermaid` nguyên bản, không cần script Python để vẽ. Đồ thị `xychart-beta` cần phiên bản Mermaid hỗ trợ cú pháp này; bảng dữ liệu bên cạnh giúp đọc bài nếu renderer chưa hỗ trợ. Hai ảnh được nhúng bằng URL HTTPS trực tiếp và có liên kết nguồn, giấy phép; chúng cần kết nối mạng và renderer cho phép ảnh ngoài. Không có file tài nguyên tách riêng.
