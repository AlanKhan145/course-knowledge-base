---
id: "pyai--17"
title: "Dự án dữ liệu tự sinh 1: bán hàng và khách hàng"
description: "Tạo dữ liệu bán hàng tái lập, lưu thành tệp, kiểm tra chất lượng và viết hàm tổng hợp doanh thu cùng phân khúc khách hàng."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "dữ-liệu-bán-hàng", "khách-hàng"]
objectives:
  - "Giải thích cách dùng seed để tái lập dữ liệu bán hàng tự sinh."
  - "Vận dụng random, csv và json để tạo và lưu dữ liệu đơn hàng."
  - "Viết hàm kiểm tra dữ liệu và tổng hợp doanh thu theo khách hàng."
  - "Trình bày phân khúc khách hàng dựa trên quy tắc rõ ràng."
prerequisites:
  - "Môi trường Python và quản lý thư viện"
assessment: true
---

# Dự án dữ liệu tự sinh 1: bán hàng và khách hàng

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn dựng một bộ dữ liệu đơn hàng nhỏ để luyện quy trình từ sinh dữ liệu, lưu tệp, kiểm tra đến tổng hợp. Dữ liệu có thể tái lập giúp bạn kiểm tra chương trình và chia sẻ cùng một ví dụ cho người khác.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một cửa hàng có thể lưu mỗi giao dịch thành một dòng gồm mã đơn, ngày, khách hàng, sản phẩm, số lượng và giá. Khi chưa có dữ liệu thật phù hợp cho bài tập, ta có thể tự sinh dữ liệu giả lập bằng Python. Dữ liệu giả lập hữu ích để luyện thao tác, nhưng không đại diện cho hành vi mua sắm ngoài đời. Bài này kết nối hàm và xử lý tệp với một dự án nhỏ trước khi khóa học chuyển sang toán, Pandas và phân tích dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích cách dùng seed để tái lập dữ liệu bán hàng tự sinh.
- [ ] Vận dụng random, csv và json để tạo và lưu dữ liệu đơn hàng.
- [ ] Viết hàm kiểm tra dữ liệu và tổng hợp doanh thu theo khách hàng.
- [ ] Trình bày phân khúc khách hàng dựa trên quy tắc rõ ràng.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Môi trường Python và quản lý thư viện](./04-moi-truong-python-va-quan-ly-thu-vien.md). Bạn cũng cần nhớ cách gọi hàm, dùng danh sách và từ điển, cùng cách mở tệp bằng `with`. Chương trình dưới đây chỉ dùng thư viện chuẩn Python, nên không cần cài thêm gói.

## 4. Thử đoán trước

1. Vì sao đặt cùng một seed lại có ích khi sinh dữ liệu ngẫu nhiên?
2. Nếu số lượng của một đơn hàng bằng không, có nên cộng doanh thu của đơn đó không?
3. Có thể kết luận khách hàng sẽ rời bỏ chỉ vì họ mua ít trong dữ liệu giả lập không?

## 5. Kiến thức cốt lõi

### 5.1. Thiết kế một dòng đơn hàng

**Schema** (lược đồ dữ liệu) mô tả tên cột và kiểu giá trị mong đợi. Với dự án này, mỗi đơn hàng dùng `order_id`, `date`, `customer_id`, `product`, `quantity` và `unit_price`. Doanh thu dòng đơn hàng được tính bằng số lượng nhân đơn giá.

| Trường | Ý nghĩa | Ví dụ minh họa |
|---|---|---|
| `order_id` | Mã đơn duy nhất | `O001` |
| `date` | Ngày giao dịch dạng ISO | `2026-05-03` |
| `customer_id` | Mã khách hàng | `C02` |
| `product` | Tên sản phẩm | `Sổ tay` |
| `quantity` | Số lượng nguyên dương | `2` |
| `unit_price` | Đơn giá không âm | `5.5` |

Ví dụ trong bảng chỉ minh họa cấu trúc, không phải số liệu khảo sát. Dữ liệu sinh ra trong chương trình cũng chỉ là dữ liệu thử nghiệm.

### 5.2. Sinh dữ liệu có thể tái lập

**Randomness** (tính ngẫu nhiên) giúp chọn một phần tử hoặc số trong một khoảng. **Seed** (giá trị khởi tạo bộ sinh ngẫu nhiên) cố định trạng thái ban đầu. Với cùng phiên bản Python và cùng chuỗi lời gọi, cùng seed thường tạo cùng chuỗi lựa chọn. Thay seed sẽ tạo chuỗi khác; seed không làm dữ liệu trở nên thật hơn.

```python
import random

rng = random.Random(17)
products = ["Sổ tay", "Bút", "Bình nước"]
product = rng.choice(products)
quantity = rng.randint(1, 5)
```

Tạo đối tượng `Random` riêng giúp luồng ngẫu nhiên của dự án không phụ thuộc vào nơi khác gọi bộ sinh toàn cục. Ngày có thể được chọn từ một danh sách ngày đã xác định, hoặc tạo từ ngày bắt đầu cộng số ngày ngẫu nhiên. Cả hai cách đều nên có giới hạn được nói rõ.

### 5.3. Lưu CSV và JSON

**CSV** (tệp giá trị phân tách bằng dấu phẩy) phù hợp với bảng phẳng, mỗi hàng là một đơn hàng. **JSON** (định dạng trao đổi dữ liệu JavaScript Object Notation) biểu diễn danh sách đối tượng linh hoạt hơn và thường giữ được cấu trúc lồng nhau. CSV đọc thuận tiện trong bảng tính; JSON hữu ích khi cần trao đổi cấu trúc giữa chương trình.

```python
import csv
import json

with open("orders.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=orders[0].keys())
    writer.writeheader()
    writer.writerows(orders)

with open("orders.json", "w", encoding="utf-8") as file:
    json.dump(orders, file, ensure_ascii=False, indent=2)
```

Đoạn mã giả định danh sách `orders` có ít nhất một đơn hàng và mỗi phần tử có cùng các khóa. Khi đọc CSV, các giá trị thường được đọc thành chuỗi; cần chuyển `quantity` và `unit_price` về số sau đó.

### 5.4. Quy trình dự án

```mermaid
flowchart LR
    A["Chọn seed"] --> B["Sinh đơn hàng"]
    B --> C["Lưu CSV hoặc JSON"]
    C --> D["Đọc và kiểm tra"]
    D --> E["Tổng hợp doanh thu"]
    E --> F["Phân khúc và trình bày"]
```

Các bước kiểm tra trước khi tổng hợp giảm nguy cơ tính toán trên dòng sai định dạng hoặc thiếu trường. Phân khúc là quy tắc mô tả dữ liệu đã có, không phải kết luận về nguyên nhân hay dự báo tương lai.

## 6. Giải thích chi tiết

### 6.1. Tạo ngày và đơn hàng

Có thể sinh ngày bằng cách chọn một số ngày lệch từ mốc bắt đầu. Ví dụ minh họa: lấy ngày bắt đầu là `2026-01-01`, chọn độ lệch từ 0 đến 30 ngày rồi cộng với mốc đó. Dùng `datetime.date` giúp phép cộng ngày xử lý đúng ranh giới tháng; không nên ghép chuỗi ngày tùy tiện. Nếu dữ liệu có nhiều đơn trùng ngày thì đó là bình thường.

Mỗi bản ghi nên là một từ điển. Danh sách từ điển dễ ghi bằng `DictWriter`, dễ chuyển thành JSON và dễ duyệt để tính tổng. Mã đơn cần duy nhất trong phạm vi bộ dữ liệu; nếu dùng số thứ tự tạo mã thì không cần chọn ngẫu nhiên mã đơn.

### 6.2. Kiểm tra trước khi tính

**Data validation** (kiểm tra tính hợp lệ dữ liệu) là đối chiếu mỗi giá trị với quy tắc. Một đơn hợp lệ có đủ trường, ngày parse được, số lượng là số nguyên dương và đơn giá là số không âm. Mã đơn không trùng giúp việc đếm đơn đáng tin cậy. Có thể bỏ qua hoặc báo lỗi dòng không đạt, nhưng cần chọn chính sách nhất quán và nêu số dòng bị loại trong báo cáo.

> [!TIP] Chia nhỏ hàm
> Viết hàm riêng để kiểm tra một đơn, tính doanh thu một đơn và tổng hợp danh sách. Mỗi hàm có đầu vào, đầu ra rõ nên dễ kiểm tra bằng vài trường hợp nhỏ.

Để tránh sai số tiền do số thực nhị phân, ứng dụng kế toán thực tế nên dùng `decimal.Decimal` hoặc lưu số tiền theo đơn vị nhỏ nhất dạng số nguyên. Trong bài nhập môn, có thể dùng số nguyên đơn giá nếu muốn phép tính đơn giản; nếu dùng số thực thì chỉ trình bày với độ chính xác phù hợp, không coi sai số làm tròn là doanh thu bổ sung.

### 6.3. Tổng hợp và phân khúc

**Revenue** (doanh thu) ở đây là tổng `quantity × unit_price` của các đơn hợp lệ. Đây là doanh thu đơn giản trước giảm giá, hoàn tiền, thuế và chi phí. Tổng theo khách hàng cho biết mức mua tích lũy trong bộ dữ liệu. Một quy tắc minh họa có thể gắn nhãn “mức mua cao” nếu tổng vượt ngưỡng do người viết tự chọn; ngưỡng đó chỉ là quy ước của bài tập, không phải chuẩn ngành.

> [!WARNING] Không suy diễn
> Dữ liệu tự sinh không chứng minh khách hàng thật sẽ mua như vậy hoặc rời bỏ. Phân khúc ở đây chỉ giúp luyện nhóm dữ liệu theo quy tắc đã nêu.

Khi trình bày, ghi rõ số đơn hợp lệ, cách tính tổng và quy tắc phân khúc. Có thể in bảng ngắn gồm mã khách hàng, tổng doanh thu và nhãn. Tránh chỉ đưa một con số mà không nói nó được cộng từ trường nào.

## 7. Ví dụ minh họa

Giả sử cửa hàng tạo ba đơn giả lập. Đơn A của khách C01 có 2 sản phẩm giá 10 mỗi sản phẩm; đơn B của C02 có 1 sản phẩm giá 8; đơn C của C01 có 1 sản phẩm giá 5. Các con số này chỉ dùng minh họa và phép tính là tính tay.

1. Tính doanh thu từng dòng: A là $2 \times 10 = 20$, B là $1 \times 8 = 8$, C là $1 \times 5 = 5$.
2. Gom theo khách: C01 có $20 + 5 = 25$; C02 có 8.
3. Đặt quy tắc minh họa: khách có tổng từ 20 trở lên thuộc nhóm “mua nhiều trong tập giả lập”; khách còn lại thuộc nhóm “mức còn lại”.
4. Trình bày hai mã khách, tổng tương ứng và quy tắc. Không gọi đây là dự báo churn hay kết luận về khách hàng ngoài đời.

Lý do làm theo thứ tự này là kiểm tra từng dòng trước, sau đó mới cộng theo khách. Nếu một dòng có số lượng âm, phải loại hoặc sửa theo dữ liệu đầu vào trước khi tổng hợp.

## 8. Thực hành

Tự viết chương trình tạo 12 đơn giả lập cho một danh sách khách hàng và sản phẩm do bạn khai báo. Dùng seed cố định, tạo ngày trong một khoảng bạn chọn, lưu đồng thời CSV và JSON, rồi đọc lại CSV để kiểm tra và tổng hợp. Các con số này là quy mô bài tập, không phải thống kê thị trường.

- [ ] Mỗi dòng có đủ sáu trường và mã đơn không trùng.
- [ ] Ngày có định dạng ISO; số lượng dương và đơn giá không âm.
- [ ] Viết hàm trả về doanh thu của một đơn và hàm tổng hợp theo khách hàng.
- [ ] Nêu quy tắc phân khúc, rồi in bảng gồm mã khách, tổng và nhãn.
- [ ] Chạy lại với cùng seed và tự quan sát dữ liệu sinh ra có tái lập trong môi trường của bạn không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể viết bộ khung như sau; hãy thay khoảng ngày, danh sách và quy tắc phân khúc theo lựa chọn của bạn.

```python
import csv
import random
from datetime import date, timedelta

rng = random.Random(17)
customers = ["C01", "C02", "C03"]
products = ["Sổ tay", "Bút", "Bình nước"]
start = date(2026, 1, 1)
orders = []
for number in range(1, 13):
    orders.append({
        "order_id": f"O{number:03d}",
        "date": (start + timedelta(days=rng.randint(0, 30))).isoformat(),
        "customer_id": rng.choice(customers),
        "product": rng.choice(products),
        "quantity": rng.randint(1, 5),
        "unit_price": rng.randint(2, 20),
    })

def revenue(order):
    return order["quantity"] * order["unit_price"]

by_customer = {}
for order in orders:
    by_customer[order["customer_id"]] = (
        by_customer.get(order["customer_id"], 0) + revenue(order)
    )

with open("orders.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.DictWriter(file, fieldnames=orders[0].keys())
    writer.writeheader()
    writer.writerows(orders)
```

Để hoàn thiện, thêm hàm kiểm tra, đọc `orders.csv` bằng `csv.DictReader`, chuyển cột số từ chuỗi trước khi tính và tạo nhãn theo một ngưỡng bạn công bố. Nếu ghi JSON, dùng `json.dump` như phần 5.3.

</details>

## 9. Những lỗi thường gặp

- **Nhầm seed với dữ liệu cố định** — seed cố định chuỗi lựa chọn khi thứ tự gọi và môi trường phù hợp; đổi số lần gọi hoặc thứ tự gọi có thể đổi kết quả.
- **Nhầm CSV với JSON** — CSV là bảng phẳng theo hàng và cột; JSON có thể biểu diễn danh sách đối tượng hoặc cấu trúc lồng nhau.
- **Nhầm giá với doanh thu** — đơn giá là giá mỗi sản phẩm; doanh thu dòng cần nhân với số lượng.
- **Nhầm phân khúc với dự đoán churn** — phân khúc gom theo quy tắc hiện tại; dự đoán churn cần định nghĩa nhãn, dữ liệu và phương pháp đánh giá riêng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích seed có tác dụng gì khi bạn muốn người khác tái tạo dữ liệu thử nghiệm.
2. Hãy mô tả các kiểm tra cần làm trước khi cộng doanh thu.
3. Hãy so sánh lúc nào bạn chọn CSV và lúc nào chọn JSON.
4. Hãy nêu giới hạn của một phân khúc được tạo từ dữ liệu giả lập.

## 11. Câu hỏi ôn tập

### Câu 1

Seed trong bộ sinh ngẫu nhiên có vai trò nào?

A. Chọn trạng thái khởi đầu để chuỗi lựa chọn có thể tái lập khi cách gọi giữ nguyên.  
B. Đảm bảo mọi giá trị sinh ra đều phản ánh dữ liệu bán hàng thật.  
C. Tự động loại các đơn hàng có số lượng bằng không.  
D. Mã hóa danh sách đơn hàng thành định dạng CSV.  

**Đáp án:** A. **Giải thích:** Seed hỗ trợ tái lập chuỗi ngẫu nhiên; nó không xác thực dữ liệu, lọc đơn hay lưu tệp.

### Câu 2

Công thức nào phù hợp để tính doanh thu một dòng đơn hàng trong dự án này?

A. Cộng mã khách hàng với tên sản phẩm.  
B. Lấy số lượng nhân đơn giá.  
C. Chia đơn giá cho mã đơn.  
D. Chỉ cộng số lượng của mọi đơn.  

**Đáp án:** B. **Giải thích:** Doanh thu dòng được định nghĩa là số lượng nhân đơn giá; các phép còn lại không dùng đúng trường hoặc không tính tiền.

### Câu 3

Khi nào CSV thường là lựa chọn phù hợp?

A. Khi cần lưu đồ thị đối tượng Python tùy ý mà không có cấu trúc hàng cột.  
B. Khi cần giữ nguyên kiểu dữ liệu Python mà không cần chuyển đổi.  
C. Khi dữ liệu có cấu trúc bảng phẳng và cần trao đổi theo hàng, cột.  
D. Khi cần tự động xác định khách hàng nào sẽ rời bỏ.  

**Đáp án:** C. **Giải thích:** CSV phù hợp với dữ liệu dạng bảng; nó không bảo toàn mọi kiểu Python và không thực hiện dự báo.

### Câu 4

Những điều nào là kiểm tra hợp lệ hợp lý cho đơn hàng (chọn nhiều)?

A. Mã đơn duy nhất trong tập dữ liệu.  
B. Tên sản phẩm phải ngẫu nhiên ở mỗi lần đọc tệp.  
C. Số lượng là số nguyên dương.  
D. Đơn giá là số không âm.  

**Đáp án:** A, C, D. **Giải thích:** Mã duy nhất, số lượng dương và đơn giá không âm là quy tắc hợp lý; tên sản phẩm cần thuộc miền giá trị cho phép, không cần đổi mỗi lần đọc.

### Câu 5

Đúng hay sai: Dữ liệu tự sinh có seed cố định có thể dùng để kết luận chắc chắn hành vi mua hàng của khách hàng thật.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Seed chỉ làm dữ liệu giả lập có thể tái lập; nó không biến dữ liệu đó thành quan sát thực tế.

### Câu 6

Giả sử một khách có hai đơn hợp lệ, lần lượt gồm 2 sản phẩm giá 7 và 3 sản phẩm giá 4. Tổng doanh thu của khách là bao nhiêu?

A. 18  
B. 26  
C. 28  
D. 14  

**Đáp án:** B. **Giải thích:** Tổng là $2 \times 7 + 3 \times 4 = 14 + 12 = 26$.

### Câu 7

Vì sao nên chuyển các trường số đọc từ CSV về kiểu số trước khi tổng hợp doanh thu?

**Đáp án:** CSV thường được đọc thành chuỗi, nên chuyển số lượng và đơn giá sang kiểu số giúp thực hiện phép nhân và cộng đúng, đồng thời làm lộ dữ liệu sai định dạng để xử lý.

## 12. Tóm tắt kiến thức

- Seed giúp tái lập dữ liệu giả lập khi giữ cách gọi bộ sinh ngẫu nhiên nhất quán.
- Một dòng đơn hàng cần schema rõ ràng, trường đủ và quy tắc hợp lệ cụ thể.
- CSV phù hợp với bảng phẳng; JSON phù hợp khi cần cấu trúc linh hoạt hơn.
- Kiểm tra dữ liệu trước khi tính tổng doanh thu theo đơn hoặc khách hàng.
- Phân khúc theo ngưỡng là quy ước mô tả dữ liệu, không phải bằng chứng hay dự báo.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- Python Tutorial: Classes
- Python Standard Library: random, csv, json, datetime
- Python Data Model

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Lập trình có cấu trúc và dự án ứng dụng](./06-on-tap-lap-trinh-co-cau-truc-va-du-an-ung-dung.md) để hệ thống hóa cách tổ chức chương trình và nối các khái niệm vừa dùng vào dự án.
