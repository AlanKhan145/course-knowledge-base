---
id: stock-beginners-s03-l017
title: "Giá Bid và Offer (Bid Price & Offer Price)"
description: "Đọc được giá bid, offer, chênh lệch giá và hiểu vì sao lệnh có thể khớp ở mức khác giá kỳ vọng."
order: 2
duration: 4
difficulty: beginner
language: vi
tags: [bid, offer, spread, thanh-khoan, so-lenh]
objectives:
  - Định nghĩa giá bid và giá offer theo góc nhìn người tham gia thị trường.
  - Tính chênh lệch bid–ask từ một báo giá.
  - Giải thích ảnh hưởng của thanh khoản và độ sâu sổ lệnh đến giá khớp.
prerequisites:
  - "Bài trước: [Bắt đầu giao dịch trên thị trường chứng khoán](01-how-can-i-start-trading-in-the-stock-market.md)"
assessment: true
source: "Udemy 696616 — Bid Price & Offer Price"
---

# Giá Bid và Offer (Bid Price & Offer Price)

> [!SUMMARY] Một câu tóm tắt
> **Bid** là mức giá mua cao nhất đang chờ; **Offer (Ask)** là mức giá bán thấp nhất đang chờ. Người mua muốn khớp ngay thường mua ở phía Ask, người bán muốn khớp ngay thường bán ở phía Bid. Giá thực tế còn phụ thuộc vào số lượng cổ phiếu có sẵn tại từng mức giá.

## 1. Tổng quan

Giả sử bạn mở phần mềm giao dịch và thấy một cổ phiếu có giá mua 179,25 GBP, giá bán 179,30 GBP. Nếu muốn mua ngay, bạn phải nhìn vào mức giá nào? Nếu vừa mua xong rồi bán ngay, liệu bạn có nhận lại đúng số tiền vừa bỏ ra không?

Một cổ phiếu không chỉ có một mức giá duy nhất. Tại cùng một thời điểm, nhiều người mua và người bán có thể đặt lệnh ở những mức giá và khối lượng khác nhau. Các lệnh chưa khớp được tập hợp trong **sổ lệnh (Order Book)**. Phần mềm của broker thường cung cấp báo giá tốt nhất và có thể hiển thị nhiều mức giá ở mỗi phía.

Bài học này giải thích cách đọc báo giá, đo khoảng cách mua–bán và mô phỏng quá trình khớp lệnh khi khối lượng giao dịch vượt quá lượng cổ phiếu đang chờ ở mức giá tốt nhất.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Phân biệt Bid, Offer/Ask, Last Price và khối lượng chờ.
- [ ] Xác định đúng phía sổ lệnh mà một lệnh mua hoặc bán cần khớp ngay sẽ tương tác.
- [ ] Tính spread tuyệt đối và spread theo phần trăm.
- [ ] Đọc năm mức giá mua và năm mức giá bán trong một sổ lệnh giả định.
- [ ] Tính tổng tiền và giá khớp bình quân khi một lệnh đi qua nhiều mức giá.
- [ ] Giải thích tại sao spread hẹp chưa đủ để kết luận một cổ phiếu có thanh khoản tốt cho mọi khối lượng giao dịch.

## 3. Kiến thức cần chuẩn bị

- Bài trước: [Bắt đầu giao dịch trên thị trường chứng khoán](01-how-can-i-start-trading-in-the-stock-market.md) — ôn vai trò của broker và cách gửi lệnh.
- **Cổ phiếu:** một loại chứng khoán thể hiện quyền sở hữu một phần doanh nghiệp.
- **Lệnh giao dịch:** yêu cầu mua hoặc bán chứng khoán, trong đó có thông tin về mã chứng khoán, chiều giao dịch, số lượng và điều kiện về giá nếu loại lệnh yêu cầu.
- **Broker:** công ty môi giới tiếp nhận và chuyển hoặc xử lý lệnh theo cơ chế thực thi của mình.

## 4. Thử đoán trước

Hãy thử trả lời trước khi đọc tiếp:

1. Nếu Bid = 179,25 và Ask = 179,30, người muốn mua ngay thường phải trả bao nhiêu cho một cổ phiếu?
2. Nếu chỉ có 50 cổ phiếu được chào bán ở 179,35, liệu một người mua 800 cổ phiếu có chắc chắn mua được cả 800 cổ phiếu ở giá đó không?
3. Hai cổ phiếu có cùng spread nhưng một cổ phiếu có 10 cổ phiếu đang chờ bán, cổ phiếu còn lại có 10.000 cổ phiếu đang chờ bán. Chúng có giống nhau về khả năng đáp ứng lệnh mua lớn không?

## 5. Kiến thức cốt lõi

### 5.1. Bid và Offer là gì?

**Bid price (giá mua chào)** là giá mà người mua đưa ra để mua chứng khoán. Có thể có nhiều giá Bid; **Best Bid** là mức cao nhất trong các lệnh mua đang được hiển thị.

**Offer price**, còn gọi là **Ask price (giá bán chào)**, là giá mà người bán đưa ra để bán chứng khoán. **Best Offer / Best Ask** là mức thấp nhất trong các lệnh bán đang được hiển thị.

| Thuật ngữ | Tiếng Việt | Ý nghĩa trong sổ lệnh |
|---|---|---|
| Bid | Giá mua chào | Người mua đang chờ mua |
| Best Bid | Giá mua tốt nhất | Mức giá mua cao nhất |
| Offer / Ask | Giá bán chào | Người bán đang chờ bán |
| Best Offer / Best Ask | Giá bán tốt nhất | Mức giá bán thấp nhất |
| Bid Size | Khối lượng mua chờ | Số cổ phiếu đang chờ mua ở mức giá tương ứng |
| Ask Size | Khối lượng bán chờ | Số cổ phiếu đang chờ bán ở mức giá tương ứng |
| Last Price | Giá khớp gần nhất | Giá của giao dịch đã xảy ra gần nhất |

Điểm dễ nhầm nhất là tên Bid và Ask mô tả **phía đang chào giá**, không phải phía của người sắp giao dịch. Người mua mới muốn khớp ngay phải tìm người đang bán; người bán mới muốn khớp ngay phải tìm người đang mua.

```mermaid
flowchart LR
    B["Người mua muốn khớp ngay"] --> A["ASK 179,30 GBP<br/>Người bán đang chờ"]
    S["Người bán muốn khớp ngay"] --> D["BID 179,25 GBP<br/>Người mua đang chờ"]
    A --> X["Giao dịch mua"]
    D --> Y["Giao dịch bán"]
    classDef buy fill:#DCFCE7,stroke:#15803D,color:#14532D,stroke-width:2px;
    classDef sell fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D,stroke-width:2px;
    classDef result fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A;
    class B,D buy;
    class S,A sell;
    class X,Y result;
```

Sơ đồ cho thấy lệnh mua cần khớp ngay lấy thanh khoản từ Ask; lệnh bán cần khớp ngay lấy thanh khoản từ Bid. Giá ghi trong sơ đồ chỉ có thể được thực hiện nếu vẫn còn lệnh đối ứng phù hợp khi lệnh đến thị trường.

### 5.2. Bid–Ask Spread: chênh lệch mua–bán

Trong một sổ lệnh liên tục thông thường, Best Bid thấp hơn Best Ask. Khoảng cách giữa hai mức giá này là **Bid–Ask Spread**.

$$
\text{Spread}=P_{ask}-P_{bid}
$$

Với Best Bid = 179,25 GBP và Best Ask = 179,30 GBP:

$$
\text{Spread}=179{,}30-179{,}25=0{,}05\ \text{GBP/cổ phiếu}
$$

```mermaid
flowchart LR
    B["BEST BID<br/>179,25 GBP"] --- M["MID PRICE<br/>179,275 GBP"] --- A["BEST ASK<br/>179,30 GBP"]
    B ---|"Spread = 0,05 GBP"| A
    classDef bid fill:#DCFCE7,stroke:#15803D,color:#14532D,stroke-width:2px;
    classDef ask fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D,stroke-width:2px;
    classDef mid fill:#F1F5F9,stroke:#64748B,color:#1E293B;
    class B bid;
    class A ask;
    class M mid;
```

Giá giữa (Mid Price) là trung điểm của Best Bid và Best Ask. Đây là giá tham chiếu tính toán, không nhất thiết là mức giá có thể giao dịch.

$$
P_{mid}=\frac{P_{bid}+P_{ask}}{2}
$$

Để so sánh spread giữa các cổ phiếu có giá khác nhau, có thể chuẩn hóa spread theo Mid Price:

$$
\begin{aligned}
\text{Spread (\%)}&=\frac{P_{ask}-P_{bid}}{P_{mid}}\times100\%\\
&=\frac{0{,}05}{179{,}275}\times100\%\\
&\approx0{,}0279\%
\end{aligned}
$$

> [!NOTE]
> Công thức phần trăm trong bài sử dụng Mid Price làm mẫu số. Một số nền tảng có thể dùng quy ước khác; hãy kiểm tra trước khi so sánh số liệu.

### 5.3. Sổ lệnh và độ sâu thị trường

**Order Book (sổ lệnh)** là tập hợp các lệnh mua và bán đang chờ. Một báo giá có thể chỉ hiển thị giá tốt nhất (Level 1) hoặc cung cấp thêm các mức giá và khối lượng (Market Depth / Level 2), tùy thị trường và gói dữ liệu.

Bảng dưới đây là một sổ lệnh **giả định**, độc lập với báo giá 179,25/179,30 ở trên. Giá được tính bằng GBP/cổ phiếu, khối lượng tính theo cổ phiếu. Năm mức mỗi phía chỉ là ví dụ về cách broker có thể trình bày dữ liệu.

| Mức | Bid Size (CP) | Bid (GBP) | Ask (GBP) | Ask Size (CP) |
|:---:|---:|---:|---:|---:|
| 1 — Tốt nhất | **500** | **179,00** | **179,35** | **50** |
| 2 | 700 | 178,95 | 179,40 | 750 |
| 3 | 1.000 | 178,90 | 179,45 | 400 |
| 4 | 800 | 178,85 | 179,50 | 600 |
| 5 | 1.200 | 178,80 | 179,55 | 900 |

Cách đọc:

- Phía Bid được sắp từ cao xuống thấp: 179,00 là giá mua tốt nhất vì người bán có thể nhận được nhiều tiền nhất tại mức đó, nếu còn đủ khối lượng.
- Phía Ask được sắp từ thấp lên cao: 179,35 là giá bán tốt nhất vì người mua phải trả ít tiền nhất tại mức đó, nếu còn đủ khối lượng.
- Spread của sổ lệnh này là 179,35 − 179,00 = **0,35 GBP/cổ phiếu**.
- Chỉ có 50 cổ phiếu được chào ở mức Ask tốt nhất, dù tổng lượng bán hiển thị ở năm mức là 2.700 cổ phiếu.

![Ví dụ sổ lệnh Level 2 của cổ phiếu giả định ACME và đồ thị độ sâu tích lũy](https://upload.wikimedia.org/wikipedia/commons/c/c2/Level_2_order_book_and_market_depth_chart.png "Hình 1. Sổ lệnh Level 2 và Market Depth của ACME")

*Hình 1. Minh họa bổ sung với bộ dữ liệu ACME giả định, không phải bảng giá GBP ở trên. Bên trái là Bid/Ask và khối lượng từng mức; bên phải là đồ thị khối lượng tích lũy. Ảnh: [Markm131, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Level_2_order_book_and_market_depth_chart.png), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), không chỉnh sửa.*

Trong hình, Best Bid là 87,42 USD và Best Ask là 87,43 USD; do đó spread tuyệt đối là 0,01 USD. Bạn có thể đối chiếu trực tiếp hai con số trong sổ lệnh với khoảng cách giữa hai phía đồ thị độ sâu.

![Giao diện Level II của NinjaTrader với các vùng Quotes, Summary và Details](https://ninjatrader.com/support/helpguides/nt8/levelii_window.png "Hình 2. Giao diện đọc sổ lệnh trên NinjaTrader")

*Hình 2. Ảnh giao diện minh họa từ [hướng dẫn chính thức của NinjaTrader](https://ninjatrader.com/support/helpguides/nt8/levelii_usingtheleveliiwindow.htm). Đây là ảnh tài liệu sản phẩm, không phải báo giá hiện tại. Ảnh được nhúng qua đường dẫn của nhà cung cấp; chưa xác nhận quyền tái phân phối ngoài phạm vi liên kết.*

Trong Hình 2, vùng ① hiển thị Bid, Ask và Last; vùng ② tổng hợp các mức giá và khối lượng; vùng ③ trình bày chi tiết các bên báo giá. Best Bid là 586,80 và Best Ask là 586,97, nên spread là 0,17 theo đơn vị giá hiển thị. Cột Depth trên giao diện này đếm số bên tham gia tại mức giá, còn cột Size biểu diễn khối lượng — tên cột có thể khác giữa các nền tảng.

### 5.4. Đọc đồ thị độ sâu sổ lệnh

Độ sâu (Depth) cho biết lượng cổ phiếu đang chờ tại một hoặc nhiều mức giá. Dựa trên bảng GBP ở mục 5.3, đồ thị sau biểu diễn lượng bán tại từng mức Ask, không phải số cổ phiếu đã giao dịch.

```mermaid
xychart-beta
    title "Khối lượng chờ bán tại từng mức Ask"
    x-axis "Giá Ask (GBP/cổ phiếu)" ["179,35", "179,40", "179,45", "179,50", "179,55"]
    y-axis "Khối lượng (cổ phiếu)" 0 --> 1000
    bar [50, 750, 400, 600, 900]
```

Mức 179,35 có cột thấp nhất: chỉ 50 cổ phiếu. Mức 179,40 có thêm 750 cổ phiếu. Nếu muốn mua 800 cổ phiếu trong mô hình sổ lệnh đứng yên này, lệnh sẽ cần cả hai mức.

| Ask tối đa (GBP) | Khối lượng tại mức | Khối lượng bán tích lũy đến mức đó |
|---:|---:|---:|
| 179,35 | 50 | 50 |
| 179,40 | 750 | 800 |
| 179,45 | 400 | 1.200 |
| 179,50 | 600 | 1.800 |
| 179,55 | 900 | 2.700 |

```mermaid
xychart-beta
    title "Độ sâu bán tích lũy theo giá Ask"
    x-axis "Giá Ask tối đa (GBP/cổ phiếu)" ["179,35", "179,40", "179,45", "179,50", "179,55"]
    y-axis "Khối lượng tích lũy (cổ phiếu)" 0 --> 3000
    line [50, 800, 1200, 1800, 2700]
```

Đồ thị đường nối các điểm quan sát rời rạc để dễ đọc; không hàm ý có lệnh ở các mức giá nằm giữa các điểm. Sổ lệnh thực tế thường được thể hiện bằng đồ thị bậc thang như Hình 1.

> [!TIP] Cách đọc nhanh
> Muốn biết cần đi đến mức Ask nào để mua một khối lượng nhất định, hãy cộng lần lượt từ Ask thấp nhất lên đến khi tổng khối lượng đủ. Khi bán, làm tương tự từ Bid cao nhất xuống thấp.

## 6. Giải thích chi tiết

### 6.1. Từ lúc gửi lệnh đến khi khớp

Khi người giao dịch gửi một lệnh, broker tiếp nhận và chuyển hoặc xử lý lệnh theo cơ chế thực thi. Trong mô hình một sổ lệnh khớp liên tục đơn giản, một lệnh mua cần thực hiện ngay sẽ tương tác với mức Ask thấp nhất trước. Lệnh bán cần thực hiện ngay sẽ tương tác với mức Bid cao nhất trước. Nếu lượng đối ứng ở mức đó không đủ, lệnh có thể tiếp tục sang mức giá kém thuận lợi hơn, miễn là loại lệnh và quy tắc thị trường cho phép.

```mermaid
flowchart TD
    A["Gửi lệnh mua hoặc bán"] --> B["Broker tiếp nhận và xử lý lệnh"]
    B --> C{"Chiều giao dịch?"}
    C -->|"Mua"| D["Xét Ask thấp nhất còn phù hợp"]
    C -->|"Bán"| E["Xét Bid cao nhất còn phù hợp"]
    D --> F{"Còn thanh khoản đối ứng phù hợp?"}
    E --> F
    F -->|"Có"| G["Khớp lượng nhỏ hơn giữa<br/>lượng còn lại và lượng đối ứng"]
    G --> H{"Đã đủ khối lượng yêu cầu?"}
    H -->|"Có"| I["Hoàn tất lệnh"]
    H -->|"Chưa"| C
    F -->|"Không"| J["Phần còn lại xử lý theo<br/>loại lệnh và quy tắc thị trường"]
    classDef process fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F;
    classDef done fill:#DCFCE7,stroke:#15803D,color:#14532D;
    classDef warn fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D;
    class A,B,D,E,G process;
    class C,F,H decision;
    class I done;
    class J warn;
```

Đây là mô hình khớp lệnh giáo dục trên một sổ lệnh, không mô tả đầy đủ cách định tuyến lệnh qua nhiều sàn, đấu giá định kỳ hoặc các quy tắc đặc thù. Giá và khối lượng có thể thay đổi trong thời gian lệnh được truyền đi.

### 6.2. Market Order và Limit Order: phân biệt sơ bộ

**Market Order (lệnh thị trường)** ưu tiên thực hiện giao dịch tại giá tốt nhất đang có, nhưng không ấn định một mức giá khớp cụ thể. **Limit Order (lệnh giới hạn)** đặt điều kiện giá: lệnh mua không được khớp cao hơn giá giới hạn; lệnh bán không được khớp thấp hơn giá giới hạn.

| Tiêu chí | Market Order | Limit Order |
|---|---|---|
| Thông tin giá | Không đặt giá giới hạn theo nghĩa thông thường | Có giá giới hạn |
| Mục đích cơ chế | Ưu tiên thực hiện | Kiểm soát điều kiện giá |
| Giá khớp | Có thể thay đổi hoặc trải qua nhiều mức | Giá giới hạn hoặc tốt hơn |
| Khả năng khớp | Thường nhanh nếu có thanh khoản và thị trường hoạt động | Có thể chỉ khớp một phần hoặc không khớp |

> [!WARNING] Đừng nhầm giá tham chiếu với giá giới hạn
> Cụm “lệnh thị trường bán 50 cổ phiếu ở 170” không có nghĩa là lệnh Market bảo đảm bán đúng 170. Nếu 170 là mức tối thiểu chấp nhận được thì đó là điều kiện của lệnh Sell Limit. Giá khớp tốt hơn 170 vẫn có thể xảy ra.

### 6.3. Tại sao spread thay đổi?

Spread và độ sâu là hai khía cạnh khác nhau của thanh khoản. Spread phản ánh khoảng cách giữa hai giá tốt nhất; độ sâu phản ánh lượng lệnh có thể tiếp cận ở các mức giá. Cạnh tranh giữa các lệnh thường giúp spread thu hẹp, còn bất định, biến động nhanh, thiếu người đối ứng hoặc phiên giao dịch ít sôi động có thể làm spread rộng hơn.

| Tình huống giả định | Best Bid | Best Ask | Spread |
|---|---:|---:|---:|
| Nhiều lệnh cạnh tranh | 179,25 | 179,30 | 0,05 |
| Ít lệnh gần giá tốt nhất | 179,20 | 179,35 | 0,15 |
| Khoảng trống giá lớn | 179,00 | 179,55 | 0,55 |

```mermaid
xychart-beta
    title "So sánh spread trong ba tình huống giả định"
    x-axis ["Cạnh tranh cao", "Ít lệnh", "Khoảng trống lớn"]
    y-axis "Spread (GBP/cổ phiếu)" 0 --> 0.6
    bar [0.05, 0.15, 0.55]
```

Ba cột dùng dữ liệu minh họa, không phải số liệu lịch sử hay dự báo. Spread nhỏ không chứng minh khối lượng tại giá tốt nhất đủ lớn; spread rộng cũng không tự nó dự báo chiều biến động tiếp theo.

### 6.4. Trượt giá và chi phí giao dịch

**Slippage (trượt giá)** là chênh lệch giữa giá kỳ vọng hoặc giá tham chiếu đã chọn và giá thực thi thực tế. Với một lệnh mua, giá thực thi cao hơn giá tham chiếu là trượt giá bất lợi; với lệnh bán, giá thực thi thấp hơn giá tham chiếu là bất lợi. Trượt giá cũng có thể thuận lợi nếu thị trường thay đổi theo chiều có lợi.

Nếu một lệnh khớp tại nhiều mức, giá bình quân theo khối lượng của riêng lệnh đó là:

$$
\overline P=\frac{\sum_{i=1}^{n}p_iq_i}{\sum_{i=1}^{n}q_i}
$$

Trong đó $p_i$ là giá của phần khớp thứ $i$, còn $q_i$ là lượng cổ phiếu khớp ở giá đó.

> [!NOTE]
> Spread không phải khoản phí cố định broker thu trên mọi giao dịch. Ví dụ mua ngay ở Ask rồi bán ngay ở Bid trong điều kiện sổ lệnh không đổi và đủ khối lượng sẽ chịu khoảng cách bằng spread. Phí môi giới, thuế và trượt giá có thể tạo thêm chi phí. Không cộng trùng spread và trượt giá nếu cả hai đã được phản ánh trong cùng một giá tham chiếu.

## 7. Ví dụ minh họa

Các ví dụ sau sử dụng sổ lệnh giả định ở mục 5.3, xét độc lập với nhau, giả định không có lệnh khác chen vào, không hủy lệnh, không có phí hoặc thuế và cơ chế khớp liên tục cho phép thực hiện.

### 7.1. Bán 50 cổ phiếu khi Best Bid là 179,00

Một nhà giao dịch muốn bán 50 cổ phiếu. Best Bid hiện là 179,00 GBP với 500 cổ phiếu đang chờ mua.

- Với lệnh Market Sell, nếu lệnh đối ứng còn nguyên, 50 cổ phiếu có thể khớp tại 179,00.
- Nếu đặt Sell Limit 170,00 GBP, mức 179,00 cũng thỏa mãn điều kiện bán từ 170,00 trở lên.

$$
\text{Tiền bán}=50\times179{,}00=8.950{,}00\ \text{GBP}
$$

Giá 170,00 trong trường hợp Limit là giá tối thiểu, không phải giá bắt buộc thực hiện. Trong trường hợp Market, không có cam kết mức giá 170,00 hay 179,00.

### 7.2. Mua 50 cổ phiếu ở Best Ask

Best Ask là 179,35 GBP với 50 cổ phiếu chờ bán. Một lệnh Market Buy 50 cổ phiếu đến khi sổ lệnh chưa thay đổi có thể khớp toàn bộ ở mức 179,35.

$$
\text{Tiền mua}=50\times179{,}35=8.967{,}50\ \text{GBP}
$$

Lệnh mua này sử dụng hết khối lượng bán tại mức tốt nhất. Nếu không có lệnh mới xuất hiện, mức Ask tiếp theo trở thành 179,40.

### 7.3. Mua 800 cổ phiếu: khớp qua hai mức giá

Một lệnh Market Buy 800 cổ phiếu đến cùng sổ lệnh ban đầu. Mức Ask 179,35 chỉ có 50 cổ phiếu; mức Ask 179,40 có 750 cổ phiếu. Lệnh cần đi qua cả hai mức.

```mermaid
flowchart TD
    A["Market Buy<br/>800 cổ phiếu"] --> B["Khớp 50 CP × 179,35 GBP"]
    B --> C["Còn lại 750 CP"]
    C --> D["Khớp 750 CP × 179,40 GBP"]
    D --> E["Còn lại 0 CP<br/>Đã khớp đủ 800 CP"]
    E --> F["Tổng tiền: 143.517,50 GBP<br/>Giá bình quân: 179,396875 GBP"]
    classDef start fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A;
    classDef match fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D;
    classDef remain fill:#FEF3C7,stroke:#D97706,color:#78350F;
    classDef done fill:#DCFCE7,stroke:#15803D,color:#14532D,stroke-width:2px;
    class A start;
    class B,D match;
    class C remain;
    class E,F done;
```

| Lần khớp | Giá (GBP) | Số lượng (CP) | Giá trị (GBP) | Còn lại (CP) |
|:---:|---:|---:|---:|---:|
| 1 | 179,35 | 50 | 8.967,50 | 750 |
| 2 | 179,40 | 750 | 134.550,00 | 0 |
| **Tổng** | — | **800** | **143.517,50** | **0** |

```mermaid
pie showData
    title Phân bổ 800 cổ phiếu theo mức giá khớp
    "179,35 GBP - 50 CP (6,25%)" : 50
    "179,40 GBP - 750 CP (93,75%)" : 750
```

Chỉ 6,25% lệnh khớp ở mức Ask tốt nhất; 93,75% khớp ở mức giá kế tiếp.

**Bước 1 — Tính tổng tiền thực tế:**

$$
C=50\times179{,}35+750\times179{,}40=143.517{,}50\ \text{GBP}
$$

**Bước 2 — Tính giá bình quân theo khối lượng:**

$$
\overline P=\frac{143.517{,}50}{800}=179{,}396875\ \text{GBP/cổ phiếu}
$$

**Bước 3 — Tính phần chi phí tăng thêm so với kỳ vọng mua cả 800 cổ phiếu ở Best Ask ban đầu:**

$$
\begin{aligned}
C_{expected}&=800\times179{,}35=143.480{,}00\\
\Delta C&=143.517{,}50-143.480{,}00\\
&=37{,}50\ \text{GBP}
\end{aligned}
$$

Giá bình quân cao hơn Ask ban đầu 0,046875 GBP/cổ phiếu. Đây là chi phí tăng thêm do phải sử dụng mức giá kế tiếp trong ví dụ, chưa tính phí và thuế.

### 7.4. Mua rồi bán ngay: tác động của spread

Quay lại báo giá ở mục 5.2: Bid 179,25 GBP, Ask 179,30 GBP. Giả định có ít nhất 100 cổ phiếu chờ tại mỗi phía và cả hai giá vẫn không đổi khi thực hiện hai lệnh.

| Giao dịch | Số lượng | Giá (GBP) | Dòng tiền (GBP) |
|---|---:|---:|---:|
| Mua ngay | 100 | 179,30 | −17.930,00 |
| Bán ngay | 100 | 179,25 | +17.925,00 |
| **Chênh lệch** | | | **−5,00** |

$$
\text{Chi phí do spread}=100\times0{,}05=5{,}00\ \text{GBP}
$$

Mặc dù báo giá không thay đổi, việc mua ở Ask và bán ở Bid khiến số tiền thu lại thấp hơn số tiền đã trả. Trong thực tế, kết quả còn có thể thay đổi do giá biến động, độ sâu và phí giao dịch.

## 8. Thực hành

### 8.1. Bài tập 1 — Đọc báo giá và tính giá mua

Một cổ phiếu giả định có Best Bid là 48,20 GBP (1.000 cổ phiếu). Phía Ask như sau:

| Ask (GBP) | Khối lượng (CP) |
|---:|---:|
| 48,50 | 600 |
| 48,55 | 500 |
| 48,60 | 900 |

Giả định sổ lệnh không đổi khi Market Buy 800 cổ phiếu được thực hiện.

- [ ] Xác định Best Ask và spread tuyệt đối.
- [ ] Tính Mid Price và spread theo phần trăm.
- [ ] Xác định số cổ phiếu khớp ở từng mức giá.
- [ ] Tính tổng số tiền, giá bình quân và chênh lệch chi phí so với Best Ask ban đầu.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Best Ask = 48,50; spread = 48,50 − 48,20 = 0,30 GBP/cổ phiếu. Mid Price = (48,20 + 48,50)/2 = 48,35 GBP. Spread tương đối = 0,30/48,35 × 100% ≈ 0,6205%.

Lệnh khớp 600 cổ phiếu ở 48,50 và 200 cổ phiếu ở 48,55.

$$
\begin{aligned}
C&=600\times48{,}50+200\times48{,}55=38.810\\
\overline P&=38.810/800=48{,}5125\\
\Delta C&=38.810-800\times48{,}50=10
\end{aligned}
$$

Tổng tiền là 38.810 GBP, giá bình quân 48,5125 GBP/cổ phiếu và chi phí tăng thêm là 10 GBP.

</details>

### 8.2. Bài tập 2 — Phân tích lệnh bán

Phía Bid của một cổ phiếu giả định có 100 cổ phiếu ở 25,10 GBP, 200 cổ phiếu ở 25,05 GBP và 400 cổ phiếu ở 25,00 GBP. Xét một lệnh Market Sell 250 cổ phiếu, giả định sổ lệnh không đổi.

- [ ] Xác định hai mức giá khớp.
- [ ] Tính tổng tiền thu được và giá bán bình quân.
- [ ] Tính mức hụt so với kỳ vọng bán toàn bộ ở Best Bid ban đầu.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Khớp 100 cổ phiếu ở 25,10 và 150 cổ phiếu ở 25,05.

$$
\begin{aligned}
C&=100\times25{,}10+150\times25{,}05=6.267{,}50\\
\overline P&=6.267{,}50/250=25{,}07\\
\text{Mức hụt}&=250\times25{,}10-6.267{,}50=7{,}50
\end{aligned}
$$

Người bán thu 6.267,50 GBP trước phí và thuế; thấp hơn 7,50 GBP so với kỳ vọng ở Best Bid ban đầu.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Vì sao sai | Cách phân biệt |
|---|---|---|
| Mua ngay ở Bid | Bid thuộc phía người mua chờ | Mua ngay tương tác phía Ask |
| Bán ngay ở Ask | Ask thuộc phía người bán chờ | Bán ngay tương tác phía Bid |
| Lấy Bid trừ Ask để tính spread | Đảo thứ tự trong báo giá thông thường | Spread = Ask − Bid |
| Xem Last Price là giá hiện có | Đó là giá giao dịch đã xảy ra | Đọc thêm Best Bid và Best Ask |
| Chỉ nhìn giá mà bỏ qua Size | Giá tốt nhất có thể không đủ lượng | Đọc khối lượng và các mức tiếp theo |
| Tính bình quân hai giá bằng cách cộng rồi chia 2 | Hai phần khớp có thể khác khối lượng | Dùng bình quân theo khối lượng |
| Cho rằng spread hẹp luôn đồng nghĩa độ sâu lớn | Spread không đo toàn bộ lượng đối ứng | Kiểm tra cả hai chỉ số |
| Cho rằng báo giá hiển thị là lời cam kết khớp | Báo giá có thể thay đổi, bị hủy hoặc đến trễ | Phân biệt dữ liệu hiển thị và báo cáo khớp thực tế |

## 10. Giải thích bằng lời của bạn

Không nhìn lại bài giảng, hãy viết 3–5 câu trong ô ghi chú cá nhân:

- **Khái niệm:** Bid và Ask khác nhau như thế nào?
- **Cơ chế:** Vì sao lệnh Market Buy có thể khớp ở nhiều giá tăng dần trong một sổ lệnh đứng yên?
- **Ví dụ của tôi:** Tự dựng một sổ lệnh với hai mức giá bán, rồi tính giá bình quân cho một lệnh mua lớn.
- **Chỗ tôi chưa chắc:** Nền tảng của tôi đang hiển thị dữ liệu thời gian thực hay dữ liệu trễ? Các mức giá hiển thị thuộc một sàn hay nhiều nguồn?

## 11. Câu hỏi ôn tập

Hãy trả lời trước khi xem giải thích. Các tình huống tính toán giả định sổ lệnh không đổi và không tính phí, thuế.

### Câu 1

Best Bid trong một sổ lệnh thông thường là gì?

A. Giá bán thấp nhất đang chờ  
B. Giá mua cao nhất đang chờ  
C. Giá khớp gần nhất  
D. Giá trung bình của các giao dịch trong phiên  

**Đáp án:** B. **Giải thích:** Best Bid là mức mua tốt nhất hiện có. A là Best Ask; C là Last Price; D là một thống kê giá giao dịch.

### Câu 2

Best Bid là 99,80 GBP và Best Ask là 100,00 GBP. Spread tuyệt đối bằng bao nhiêu?

A. 199,80 GBP  
B. 99,90 GBP  
C. −0,20 GBP  
D. 0,20 GBP  

**Đáp án:** D. **Giải thích:** Spread = 100,00 − 99,80 = 0,20 GBP/cổ phiếu. A là tổng, B là Mid Price, C đảo thứ tự phép trừ.

### Câu 3

Người mua muốn khớp ngay thường tương tác với phía nào của sổ lệnh?

A. Phía Ask, vì ở đó có các lệnh bán đang chờ  
B. Phía Bid, vì đó là tên của giá mua  
C. Last Price, vì đó là giá đã giao dịch  
D. Mid Price, vì đó luôn là giá có thể khớp  

**Đáp án:** A. **Giải thích:** Mua cần người bán đối ứng. Bid là các lệnh mua đang chờ; Last Price và Mid Price không bảo đảm có lệnh bán ở mức đó.

### Câu 4

Best Ask là 20,00 GBP với 100 cổ phiếu; mức Ask kế tiếp là 20,10 GBP với 400 cổ phiếu. Market Buy 300 cổ phiếu sẽ khớp thế nào nếu sổ lệnh không đổi?

A. 300 cổ phiếu ở 20,00  
B. 300 cổ phiếu ở 20,10  
C. 100 cổ phiếu ở 20,00 và 200 cổ phiếu ở 20,10  
D. 200 cổ phiếu ở 20,00 và 100 cổ phiếu ở 20,10  

**Đáp án:** C. **Giải thích:** Mức tốt nhất chỉ có 100 cổ phiếu, nên 200 cổ phiếu còn lại phải lấy ở mức kế tiếp. A và D vượt lượng có sẵn; B bỏ qua mức Ask tốt hơn.

### Câu 5

Một lệnh mua khớp 100 cổ phiếu ở 20,00 GBP và 300 cổ phiếu ở 20,20 GBP. Giá khớp bình quân bằng bao nhiêu?

A. 20,10 GBP  
B. 20,15 GBP  
C. 20,20 GBP  
D. 20,05 GBP  

**Đáp án:** B. **Giải thích:** (100 × 20,00 + 300 × 20,20) / 400 = 20,15. A là trung bình không trọng số; C là mức giá cao nhất; D tương ứng với cách phân bổ trọng số bị đảo.

### Câu 6

Best Bid là 49,90 GBP và Best Ask là 50,10 GBP. Spread theo phần trăm với Mid Price làm mẫu số bằng bao nhiêu?

A. 0,20%  
B. 4,00%  
C. 0,04%  
D. 0,40%  

**Đáp án:** D. **Giải thích:** Mid Price = 50,00; spread = 0,20; 0,20 / 50,00 × 100% = 0,40%. Các phương án khác sai về chuẩn hóa hoặc hệ số phần trăm.

### Câu 7

Một lệnh Sell Limit có giá giới hạn 170 GBP. Nếu Best Bid đang là 179 GBP và đủ lượng đối ứng khi lệnh tới, mức giá nào có thể được thực hiện theo mô hình sổ lệnh trong bài?

A. 179 GBP, vì đây là giá tốt hơn giới hạn bán  
B. Chỉ 170 GBP, vì giá giới hạn là giá khớp bắt buộc  
C. 169 GBP, vì Sell Limit chỉ giới hạn giá tối đa  
D. Không thể khớp vì Best Bid khác 170 GBP  

**Đáp án:** A. **Giải thích:** Sell Limit cho phép bán ở giá giới hạn hoặc cao hơn. B và D nhầm giá giới hạn với giá bắt buộc; C vi phạm mức giá tối thiểu.

### Câu 8

Best Bid là 99,00 GBP có 100 cổ phiếu; mức Bid kế tiếp là 98,90 GBP có 500 cổ phiếu. Một lệnh Market Sell 200 cổ phiếu thu được bao nhiêu?

A. 19.800 GBP  
B. 19.780 GBP  
C. 19.790 GBP  
D. 19.700 GBP  

**Đáp án:** C. **Giải thích:** Bán 100 × 99,00 + 100 × 98,90 = 19.790 GBP. A giả định toàn bộ khớp ở Best Bid; B giả định toàn bộ ở mức sau; D không đúng tổng giá trị khớp.

### Câu 9

Những yếu tố nào có thể làm spread nới rộng? (chọn nhiều)

A. Thanh khoản mỏng  
B. Bất định hoặc biến động tăng mạnh  
C. Cạnh tranh mua bán tăng luôn bắt buộc spread rộng hơn  
D. Thiếu lệnh đối ứng gần giá tốt nhất  

**Đáp án:** A, B, D. **Giải thích:** Thiếu thanh khoản hoặc gia tăng bất định có thể khiến báo giá mua và bán cách xa nhau. C sai vì cạnh tranh thường có xu hướng thu hẹp spread, dù không bảo đảm.

### Câu 10

Khi đọc sổ lệnh Level 2, những thông tin nào hữu ích để ước lượng giá khớp của một lệnh mua lớn? (chọn nhiều)

A. Best Ask  
B. Chỉ giá đóng cửa phiên trước, không cần dữ liệu khác  
C. Khối lượng tại Best Ask  
D. Các mức Ask và khối lượng tiếp theo  

**Đáp án:** A, C, D. **Giải thích:** Giá tốt nhất xác định mức đầu tiên, khối lượng và các mức tiếp theo cho biết khả năng đáp ứng lệnh. Giá đóng cửa cũ không đủ để xác định thanh khoản hiện tại.

### Câu 11

Phát biểu sau đúng hay sai: “Market Order bảo đảm toàn bộ lệnh khớp đúng giá tốt nhất đang hiển thị.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giá và khối lượng có thể thay đổi; một lệnh lớn có thể khớp nhiều mức giá hoặc phần còn lại được xử lý theo quy tắc thị trường. A sai vì biến báo giá thành cam kết giá.

### Câu 12

Phát biểu sau đúng hay sai: “Nếu mua ở Ask 100,10 và bán ở Bid 100,00 ngay sau đó, với 100 cổ phiếu, giá không đổi và đủ lượng đối ứng, chênh lệch dòng tiền trước phí là −10.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chênh lệch bằng 100 × (100,00 − 100,10) = −10 đơn vị tiền tệ. B phủ nhận kết quả đúng dưới các giả định đã cho.

### Câu 13

Phát biểu sau đúng hay sai: “Hai cổ phiếu có cùng spread chắc chắn có cùng độ sâu sổ lệnh.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Spread chỉ đo khoảng cách giữa Best Bid và Best Ask. Khối lượng tại mỗi mức có thể rất khác nhau, nên A không đúng.

### Câu 14

Phát biểu sau đúng hay sai: “Một mức Ask có 500 cổ phiếu đang chờ ở thời điểm quan sát không bảo đảm 500 cổ phiếu đó vẫn còn khi lệnh của bạn tới.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lệnh chờ có thể bị hủy, sửa hoặc được nhà giao dịch khác khớp trước. B bỏ qua tính động của sổ lệnh.

## 12. Luyện thêm

```quiz
title: Luyện thêm — Đọc sổ lệnh và tính giá khớp
questions:
  - type: fill_blank
    prompt: "Best Bid = 48,20 và Best Ask = 48,50. Spread tuyệt đối bằng ___ GBP/cổ phiếu."
    blanks: [["0,30", "0.30", "0,3", "0.3"]]
    explanation: "Lấy Best Ask trừ Best Bid: 48,50 − 48,20 = 0,30."
    difficulty: easy
  - type: matching
    prompt: "Ghép thuật ngữ với ý nghĩa tương ứng."
    pairs:
      - { left: "Best Bid", right: "Giá mua cao nhất đang chờ" }
      - { left: "Best Ask", right: "Giá bán thấp nhất đang chờ" }
      - { left: "Last Price", right: "Giá của giao dịch gần nhất" }
      - { left: "Spread", right: "Best Ask trừ Best Bid" }
      - { left: "Depth", right: "Khối lượng đối ứng tại các mức giá" }
    explanation: "Bid và Ask là báo giá đang chờ; Last Price là giao dịch đã xảy ra. Spread đo khoảng cách giá, Depth đo lượng lệnh."
  - type: ordering
    prompt: "Sắp xếp các bước mô phỏng Market Buy lớn trên một sổ lệnh đứng yên, khi có đủ thanh khoản."
    items: ["Xác định Best Ask", "Khớp lượng có sẵn ở mức giá đầu tiên", "Tính lượng chưa khớp", "Tiếp tục khớp ở mức Ask phù hợp tiếp theo", "Tính giá khớp bình quân"]
    explanation: "Lệnh mua đi từ Ask thấp nhất lên mức cao hơn khi lượng đối ứng ở mức đầu không đủ."
    difficulty: medium
  - type: fill_blank
    prompt: "Market Buy khớp 50 cổ phiếu ở 179,35 và 750 cổ phiếu ở 179,40. Chi phí tăng thêm so với mua cả 800 ở 179,35 là ___ GBP."
    blanks: [["37,50", "37.50", "37,5", "37.5"]]
    explanation: "Chỉ 750 cổ phiếu chịu chênh lệch 0,05 GBP: 750 × 0,05 = 37,50."
    difficulty: medium
```

> [!TIP] Ôn tập chủ động
> Sau khi hoàn thành, hãy làm lại các câu 4, 5, 8 và 12 mà không xem công thức. Ngày hôm sau, tự tạo một sổ lệnh mới và tính cả chiều mua lẫn chiều bán.

## 13. Tóm tắt kiến thức

```mermaid
flowchart TD
    A["SỔ LỆNH"] --> B["Best Bid<br/>Mua cao nhất"]
    A --> C["Best Ask<br/>Bán thấp nhất"]
    A --> D["Market Depth<br/>Lượng chờ từng mức"]
    B --> E["Spread = Ask - Bid"]
    C --> E
    B --> F["Lệnh bán ngay"]
    C --> G["Lệnh mua ngay"]
    D --> H["Khả năng khớp một hoặc nhiều mức"]
    F --> H
    G --> H
    H --> I["Giá khớp bình quân<br/>và trượt giá"]
    classDef bid fill:#DCFCE7,stroke:#15803D,color:#14532D;
    classDef ask fill:#FEE2E2,stroke:#B91C1C,color:#7F1D1D;
    classDef base fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A;
    classDef spread fill:#FEF3C7,stroke:#D97706,color:#78350F;
    class B bid;
    class C ask;
    class A,D,F,G,H,I base;
    class E spread;
```

Sơ đồ hệ thống hóa mối quan hệ giữa giá chào, thanh khoản và thực thi lệnh. Hãy ghi nhớ: Spread đo khoảng cách giá, Depth đo lượng chờ, còn giá khớp phản ánh giao dịch thực sự xảy ra.

| Công thức | Ý nghĩa |
|---|---|
| $S=P_{ask}-P_{bid}$ | Spread tuyệt đối |
| $M=(P_{ask}+P_{bid})/2$ | Mid Price |
| $S_{\%}=S/M\times100\%$ | Spread tương đối |
| $C=\sum p_iq_i$ | Tổng giá trị các phần đã khớp, chưa tính phí |
| $\overline P=C/\sum q_i$ | Giá khớp bình quân theo khối lượng |

## 14. Tài liệu tham khảo

1. [Investor.gov — Bid Price/Ask Price](https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price): kiểm tra định nghĩa Bid, Ask và Spread.
2. [Investor.gov — Types of Orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders): đọc phần Market Order và Limit Order.
3. [SEC / Investor.gov — Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14): ví dụ một lệnh lớn khớp ở nhiều mức giá và giới hạn giá thực thi.
4. [Investor.gov — Executing an Order](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order): tìm hiểu việc định tuyến lệnh, tốc độ và giá thực thi.
5. [Interactive Brokers — Level 2 Market Data](https://www.interactivebrokers.com/campus/glossary-terms/level-2-market-data/): phân biệt Level 1 với dữ liệu độ sâu Level 2.
6. [Wikimedia Commons — Level 2 order book and market depth chart](https://commons.wikimedia.org/wiki/File:Level_2_order_book_and_market_depth_chart.png): ảnh minh họa sổ lệnh ACME giả định, tác giả Markm131, CC0 1.0. [Ảnh trực tiếp](https://upload.wikimedia.org/wikipedia/commons/c/c2/Level_2_order_book_and_market_depth_chart.png).
7. [NinjaTrader — Using the Level II Window](https://ninjatrader.com/support/helpguides/nt8/levelii_usingtheleveliiwindow.htm): hướng dẫn nhận diện các vùng báo giá và sổ lệnh trên phần mềm. [Ảnh trực tiếp](https://ninjatrader.com/support/helpguides/nt8/levelii_window.png).
8. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html): tài liệu cú pháp đồ thị Mermaid dùng trong bài.

> [!NOTE] Phạm vi và quy ước biên soạn
> Các ví dụ GBP dùng dữ liệu mô phỏng, không phải báo giá hiện hành. Các con số 179,25/179,30 và tình huống 50/800 cổ phiếu được giữ lại; báo giá 179,00/179,35 được tách thành tình huống độc lập vì các mức giá đầu vào không đồng nhất. Khối lượng 750 cổ phiếu ở 179,40 và các mức sâu hơn được giả định để minh họa tính giá bình quân, không phải số liệu đã xác minh từ bài giảng. Nội dung Mid Price, spread phần trăm, Slippage và công thức bình quân là phần bổ trợ. Thời lượng 4 phút được giữ theo metadata ban đầu, chưa bao gồm thời gian làm toàn bộ bài tập. Các biểu đồ dùng Mermaid `xychart-beta`; nếu trình xem Markdown chưa hỗ trợ cú pháp này, dùng bảng số liệu kèm theo. Ảnh ngoài cần kết nối Internet; nếu phát hành lại tài liệu, hãy kiểm tra quyền sử dụng ảnh NinjaTrader hoặc chỉ giữ liên kết đến trang hướng dẫn. Hai đường dẫn bài liền kề được giữ nguyên theo cấu trúc khóa học cung cấp, chưa kiểm tra trên hệ thống CourseFlow thực tế.

## 15. Bài học tiếp theo

[Market Order và Limit Order](03-market-order-limit-order.md) — phân biệt chi tiết lệnh ưu tiên thực hiện và lệnh có điều kiện giá, cũng như khả năng khớp trong từng tình huống.
