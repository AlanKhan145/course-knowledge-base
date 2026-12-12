---
id: stock-beginners-s03-l018
title: "Lệnh thị trường và lệnh giới hạn (Market Order & Limit Order)"
description: "So sánh lệnh market và limit, đọc sổ lệnh, tính giá khớp bình quân và nhận diện rủi ro về giá, khối lượng và thời gian."
order: 3
duration: 4
difficulty: beginner
language: vi
tags: [market-order, limit-order, thuc-thi-lenh, truot-gia]
objectives:
  - Phân biệt mục tiêu khớp lệnh và giới hạn giá của market order, limit order.
  - Chọn loại lệnh phù hợp với một tình huống giả định.
  - Tính giá khớp bình quân và giải thích trượt giá, rủi ro không khớp.
  - Kiểm tra thời hạn và điều kiện lệnh trước khi gửi.
prerequisites:
  - "Bài trước: Giá Bid và Offer"
assessment: true
source: "Udemy 696616 — Market Order & Limit Order"
---

# Lệnh thị trường và lệnh giới hạn (Market Order & Limit Order)

> [!SUMMARY] Một câu tóm tắt
> Market order ưu tiên khả năng khớp nhanh nhưng không khóa giá; limit order giới hạn mức giá chấp nhận nhưng không bảo đảm khớp. Muốn hiểu lệnh sẽ khớp thế nào, cần xem cả giá và khối lượng đang chờ trong sổ lệnh.

## 1. Tổng quan

Giả sử một cổ phiếu đang được chào bán ở mức 100 USD. Bạn muốn mua 200 cổ phiếu. Liệu cứ nhấn nút mua thì bạn sẽ sở hữu đủ 200 cổ phiếu với giá 100 USD mỗi cổ phiếu?

Không nhất thiết. Có thể chỉ còn 50 cổ phiếu được chào bán ở mức đó, phần còn lại phải mua với giá cao hơn. Hoặc giá đã thay đổi trong lúc lệnh được gửi đi.

Hai loại lệnh cơ bản giải quyết hai nhu cầu khác nhau: **muốn giao dịch nhanh** và **muốn kiểm soát giá giao dịch**. Sự khác biệt này là nền tảng để học các lệnh dừng lỗ và lệnh kết hợp.

Bài sử dụng thị trường khớp lệnh liên tục đơn giản hóa, với dữ liệu USD giả định, không bao gồm phí và thuế. Các quy tắc cụ thể phụ thuộc broker và nơi thực thi lệnh. Thời lượng metadata là 4 phút của bài gốc, chưa tính thời gian luyện tập bổ sung.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Phân biệt Market Buy, Market Sell, Limit Buy và Limit Sell.
- [ ] Đọc giá Bid, Ask và khối lượng tương ứng trong sổ lệnh.
- [ ] Mô phỏng một lệnh được khớp qua nhiều mức giá.
- [ ] Tính giá khớp bình quân và mức trượt giá so với giá tham chiếu.
- [ ] Giải thích vì sao lệnh limit có thể chưa khớp hoặc chỉ khớp một phần.
- [ ] Kiểm tra loại lệnh, giá, khối lượng và thời hạn trước khi xác nhận.

## 3. Kiến thức cần chuẩn bị

- Bài trước: [Giá Bid và Offer](./02-bid-price-offer-price.md).
- **Bid:** mức giá người mua đang đặt mua; Best Bid là giá mua cao nhất hiện có.
- **Ask / Offer:** mức giá người bán đang chào bán; Best Ask là giá bán thấp nhất hiện có.
- **Spread:** chênh lệch giữa Best Ask và Best Bid.
- **Last Price:** giá của giao dịch gần nhất, không nhất thiết là giá có thể giao dịch tiếp theo.
- **Thanh khoản (Liquidity):** khả năng giao dịch với khối lượng cần thiết mà không gây biến động giá quá lớn.

$$
\text{Spread}=\text{Best Ask}-\text{Best Bid}
$$

![Sổ lệnh Level 2 với giá và khối lượng Bid, Ask cùng biểu đồ độ sâu thị trường](https://upload.wikimedia.org/wikipedia/commons/c/c2/Level_2_order_book_and_market_depth_chart.png "Hình 1. Sổ lệnh và độ sâu thị trường của cổ phiếu giả định ACME")

*Hình 1 — Bên trái là giá và khối lượng đang chờ; bên phải là khối lượng tích lũy theo mức giá. Minh họa cổ phiếu giả định, không phải báo giá trực tiếp. Nguồn: [Markm131, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Level_2_order_book_and_market_depth_chart.png), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).*

## 4. Thử đoán trước

Trả lời trong đầu trước khi đọc phần kiến thức:

1. Nếu muốn mua cổ phiếu nhưng không trả quá 100 USD, bạn cần nhập giới hạn gì?
2. Nếu Best Ask là 100 USD nhưng chỉ có 50 cổ phiếu đang bán tại đó, lệnh mua thị trường 200 cổ phiếu có chắc khớp tất cả ở 100 USD không?
3. Nếu một lệnh bán giới hạn ở 100 USD, giao dịch ở 101 USD có được phép không?
4. Nếu giá giao dịch gần nhất chạm mức limit của bạn, lệnh của bạn có chắc chắn đã khớp không?

## 5. Kiến thức cốt lõi

### 5.1. Market Order — Lệnh thị trường

**Market Order** là yêu cầu mua hoặc bán theo các mức giá tốt nhất còn khả dụng khi lệnh được thực thi. Người đặt lệnh chọn chiều mua/bán và số lượng nhưng không đặt một mức giá giới hạn cho lệnh market thông thường.

- **Market Buy:** khớp với các lệnh bán, bắt đầu từ Ask thấp nhất khả dụng, sau đó đến các mức Ask cao hơn nếu cần.
- **Market Sell:** khớp với các lệnh mua, bắt đầu từ Bid cao nhất khả dụng, sau đó đến các mức Bid thấp hơn nếu cần.

```mermaid
flowchart TD
    A["Market Order"] --> B{"Chiều giao dịch?"}
    B -->|Mua| C["Best Ask: giá bán thấp nhất"]
    B -->|Bán| D["Best Bid: giá mua cao nhất"]
    C --> E{"Đủ khối lượng?"}
    D --> F{"Đủ khối lượng?"}
    E -->|Có| G["Hoàn tất khớp lệnh"]
    F -->|Có| G
    E -->|Không| H["Xét Ask cao hơn"]
    F -->|Không| I["Xét Bid thấp hơn"]
    H --> E
    I --> F
    H -. Hết thanh khoản hoặc gặp giới hạn .-> J["Xử lý phần còn lại theo quy tắc thị trường"]
    I -. Hết thanh khoản hoặc gặp giới hạn .-> J
    classDef primary fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef buy fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef sell fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef neutral fill:#fef3c7,stroke:#d97706,color:#78350f
    class A,G primary
    class C,H buy
    class D,I sell
    class E,F,J neutral
```

*Sơ đồ 1 — Market Buy lấy thanh khoản phía bán, Market Sell lấy thanh khoản phía mua. Sơ đồ giả định lệnh được chấp nhận trong phiên khớp liên tục.*

**Ưu điểm:** thường thực thi nhanh khi thanh khoản đủ và thị trường hoạt động bình thường.

**Nhược điểm:** giá thực tế có thể khác giá hiển thị; một lệnh có thể khớp ở nhiều mức giá. Lệnh cũng có thể không hoàn tất nếu giao dịch bị tạm ngừng, thanh khoản không đủ hoặc có cơ chế bảo vệ giá.

> [!WARNING] Market không đồng nghĩa với khớp ở giá đang nhìn thấy
> Giá giao dịch gần nhất chỉ mô tả một giao dịch đã xảy ra. Giá và khối lượng có thể thay đổi trước khi lệnh tới nơi thực thi.

### 5.2. Limit Order — Lệnh giới hạn

**Limit Order** là lệnh mua hoặc bán chỉ được phép thực hiện tại mức giá giới hạn hoặc mức giá có lợi hơn cho người đặt lệnh. Ngoài khối lượng, người giao dịch cần xác định một mức giá limit.

| Loại lệnh | Điều kiện giá | Mức giá có lợi hơn |
|---|---|---|
| Limit Buy | Giá khớp không cao hơn limit | Giá thấp hơn |
| Limit Sell | Giá khớp không thấp hơn limit | Giá cao hơn |

Gọi $L$ là giá giới hạn, $P$ là giá khớp thực tế:

$$
\begin{aligned}
\text{Limit Buy: } & P \le L \\
\text{Limit Sell: } & P \ge L
\end{aligned}
$$

```mermaid
flowchart TD
    A["Limit Order: giá L và khối lượng Q"] --> B{"Mua hay bán?"}
    B -->|Mua| C{"Ask khả dụng ≤ L?"}
    B -->|Bán| D{"Bid khả dụng ≥ L?"}
    C -->|Có| E["Xét khớp theo giá và ưu tiên"]
    D -->|Có| E
    C -->|Không| F["Chưa đủ điều kiện giá"]
    D -->|Không| F
    E --> G{"Đã khớp đủ Q?"}
    G -->|Có| H["Khớp toàn bộ"]
    G -->|Không| I["Phần còn lại chưa khớp"]
    F --> J{"Điều kiện lệnh cho phép chờ?"}
    I --> J
    J -->|Có| K["Chờ theo thời hạn và quy tắc ưu tiên"]
    J -->|Không| M["Hủy hoặc hết hiệu lực theo quy tắc"]
    classDef primary fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef good fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef wait fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef cancel fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class A,E primary
    class H good
    class F,I,K wait
    class M cancel
```

*Sơ đồ 2 — Điều kiện giá là cần thiết nhưng chưa đủ để bảo đảm khớp lệnh. Khối lượng, thứ tự ưu tiên và điều kiện hiệu lực cũng quyết định kết quả.*

Ví dụ, Limit Buy 100 USD có thể mua ở 99 USD hoặc 100 USD, nhưng không thể khớp ở 101 USD. Limit Sell 100 USD có thể bán ở 100 USD hoặc 101 USD, nhưng không thể khớp ở 99 USD.

Một limit order **không nhất thiết phải chờ**: nếu giá đối ứng đã thỏa điều kiện ngay lúc gửi lệnh, nó có thể khớp ngay, toàn bộ hoặc một phần.

### 5.3. So sánh bốn loại lệnh

| Tiêu chí | Market Buy | Market Sell | Limit Buy | Limit Sell |
|---|---|---|---|---|
| Mục đích | Mua nhanh | Bán nhanh | Giới hạn giá mua | Giới hạn giá bán |
| Phía đối ứng | Ask | Bid | Ask | Bid |
| Giới hạn giá của lệnh | Không | Không | Tối đa | Tối thiểu |
| Có thể khớp nhiều mức giá | Có | Có | Có, không vượt limit | Có, không thấp hơn limit |
| Có thể khớp một phần | Có | Có | Có | Có |
| Bảo đảm khớp toàn bộ | Không | Không | Không | Không |
| Rủi ro đặc trưng | Mua đắt hơn dự kiến | Bán rẻ hơn dự kiến | Không mua được | Không bán được |

> [!NOTE]
> Limit kiểm soát giá khớp trên mỗi cổ phiếu, không bảo đảm tổng chi phí gồm phí và thuế, cũng không loại bỏ nguy cơ giá biến động sau khi giao dịch.

## 6. Giải thích chi tiết

### 6.1. Khớp lệnh qua sổ lệnh (Order Book)

Xét sổ lệnh giả định của cổ phiếu Y. Mỗi dòng cho biết tổng số cổ phiếu còn chờ tại một mức giá.

| Phía lệnh | Giá (USD/CP) | Khối lượng (CP) |
|---|---:|---:|
| Ask 3 | 50,20 | 250 |
| Ask 2 | 50,10 | 150 |
| **Best Ask** | **50,00** | **100** |
| **Best Bid** | **49,90** | **120** |
| Bid 2 | 49,80 | 200 |
| Bid 3 | 49,70 | 300 |

```mermaid
xychart-beta
    title "Khối lượng tại từng mức giá của cổ phiếu Y"
    x-axis ["49.70 Bid", "49.80 Bid", "49.90 Bid", "50.00 Ask", "50.10 Ask", "50.20 Ask"]
    y-axis "Khối lượng (CP)" 0 --> 350
    bar [300, 200, 120, 100, 150, 250]
```

*Biểu đồ 1 — Khối lượng riêng tại từng mức giá (không phải khối lượng tích lũy). Ba cột bên trái là Bid, ba cột bên phải là Ask.*

Spread của cổ phiếu Y bằng $50{,}00-49{,}90=0{,}10$ USD/CP. Nếu muốn mua ngay, mức giá đầu tiên cần xem là 50,00; nếu muốn bán ngay, mức giá đầu tiên cần xem là 49,90.

### 6.2. Slippage — Trượt giá

**Slippage** là chênh lệch giữa giá thực tế khớp và một giá tham chiếu đã xác định trước, chẳng hạn Best Ask lúc gửi lệnh mua hoặc Best Bid lúc gửi lệnh bán. Có thể trượt giá bất lợi hoặc có lợi.

Giá khớp bình quân được tính theo khối lượng thực tế đã khớp:

$$
\bar P=\frac{\sum_{i=1}^{n}P_iQ_i}{\sum_{i=1}^{n}Q_i}
$$

Trong đó $P_i$ là giá của lần khớp thứ $i$, $Q_i$ là khối lượng của lần khớp đó. Nếu chưa khớp cổ phiếu nào, giá khớp bình quân chưa được xác định.

Quy ước trong bài: trượt giá dương là bất lợi cho người giao dịch.

$$
\begin{aligned}
S_{buy}&=\bar P-P_{ref}\\
S_{sell}&=P_{ref}-\bar P\\
S_{\%}&=\frac{S}{P_{ref}}\times100\%
\end{aligned}
$$

$P_{ref}$ là giá tham chiếu dương; $S$ có đơn vị USD/CP.

Trượt giá bất lợi dễ xảy ra khi sổ lệnh mỏng, giá biến động nhanh, khối lượng đặt lớn hoặc báo giá đã thay đổi trước khi lệnh được thực thi. Lệnh limit ngăn khớp vượt qua ranh giới giá limit, nhưng không bảo đảm giá bằng đúng báo giá ban đầu.

### 6.3. Rủi ro chờ lệnh và cơ hội bị bỏ lỡ

Giả sử đặt Limit Buy ở 100 USD. Sau khi gửi, giá Ask thấp nhất tăng dần và không quay lại mức 100 USD trong khoảng thời gian đang xét.

```mermaid
xychart-beta
    title "Giá Ask tăng và rời xa giới hạn mua"
    x-axis ["T0", "T1", "T2", "T3", "T4", "T5"]
    y-axis "Giá (USD/CP)" 98 --> 108
    line [101, 102, 104, 103, 105, 107]
    line [100, 100, 100, 100, 100, 100]
```

*Biểu đồ 2 — Đường biến động là Best Ask giả định; đường ngang ở 100 USD là giá Limit Buy. Các mốc T0–T5 là thời điểm quan sát, không phải dữ liệu lịch sử.*

Trong kịch bản này, giả sử Ask không có mức đủ điều kiện ở cả khoảng giữa các mốc, lệnh không thể khớp. Nếu sau đó Ask giảm xuống 100 USD hoặc thấp hơn, lệnh mới có khả năng khớp, nếu còn hiệu lực và có đủ thanh khoản theo thứ tự ưu tiên.

### 6.4. Vì sao giá chạm limit mà lệnh vẫn chưa khớp?

Trong cơ chế ưu tiên giá–thời gian thường gặp, các lệnh có giá tốt hơn được ưu tiên; ở cùng giá, lệnh đến trước thường được xử lý trước. Không phải mọi thị trường đều sử dụng cùng quy tắc phân bổ.

Ví dụ, ở mức mua 100 USD có 300 cổ phiếu của người khác đứng trước và bạn đặt thêm 200 cổ phiếu. Giả sử không có lệnh ưu tiên hơn hoặc thay đổi hàng chờ, khi một lệnh bán 400 cổ phiếu tới:

- 300 cổ phiếu khớp với các lệnh đứng trước.
- 100 cổ phiếu khớp với lệnh của bạn.
- 100 cổ phiếu của bạn còn chờ nếu điều kiện hiệu lực cho phép.

```mermaid
flowchart LR
    A["Lệnh bán tới: 400 CP"] --> B["Hàng trước: khớp 300 CP"]
    B --> C["Lệnh của bạn: khớp 100 CP"]
    C --> D["Còn chờ: 100 CP"]
    classDef done fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef wait fill:#fef3c7,stroke:#d97706,color:#78350f
    class B,C done
    class D wait
```

*Sơ đồ 3 — Cùng một mức giá không có nghĩa mọi lệnh đều được thực hiện đồng thời.*

### 6.5. Thời hạn và điều kiện thực hiện lệnh

| Điều kiện | Ý nghĩa thông thường |
|---|---|
| DAY | Có hiệu lực trong phiên/ngày giao dịch được quy định; phần chưa khớp hết hạn sau đó. |
| GTC (Good-Til-Canceled) | Có hiệu lực đến khi khớp hết, bị hủy hoặc đến giới hạn thời gian do broker quy định. |
| IOC (Immediate-Or-Cancel) | Khớp ngay phần khả dụng; hủy phần còn lại. |
| FOK (Fill-Or-Kill) | Phải khớp ngay toàn bộ; nếu không, hủy toàn bộ. |
| AON (All-Or-None) | Chỉ khớp khi thực hiện được toàn bộ; có thể chờ theo điều kiện hiệu lực. |

Các điều kiện trên là phần mở rộng từ [Investor.gov — Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14), không nhất thiết được mọi broker hỗ trợ. Lệnh ngoài giờ và lệnh trong phiên định kỳ có thể có quy tắc khác.

### 6.6. Chọn loại lệnh theo mục tiêu

```mermaid
flowchart TD
    A["Mục tiêu giao dịch giả định"] --> B{"Có mức giá bắt buộc không được vượt qua?"}
    B -->|Có| C["Xét Limit Order"]
    B -->|Không| D{"Ưu tiên khớp nhanh và chấp nhận giá biến động?"}
    D -->|Có| E["Xét Market Order"]
    D -->|Không| F["Xác định lại giá và mức độ cấp thiết"]
    C --> G["Kiểm tra giá giới hạn, thanh khoản và thời hạn"]
    E --> H["Kiểm tra spread, độ sâu và biến động"]
    G --> I["Đọc lại thông tin trước khi gửi"]
    H --> I
    classDef market fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef limit fill:#dcfce7,stroke:#16a34a,color:#14532d
    class C,G limit
    class E,H market
```

*Sơ đồ 4 — Khung phân tích phục vụ bài tập, không phải khuyến nghị đặt lệnh thật. Không có loại lệnh nào vừa bảo đảm giá vừa bảo đảm khớp toàn bộ trong mọi điều kiện.*

> [!TIP] Kiểm tra sáu thông tin
> Mã cổ phiếu → chiều mua/bán → khối lượng → loại lệnh → giá limit (nếu có) → thời hạn. Kiểm tra thêm tài khoản, sức mua, phí và phiên giao dịch nếu thực hiện giao dịch thật.

## 7. Ví dụ minh họa

### 7.1. Ví dụ 1 — Market Buy 150 cổ phiếu Y

Dùng sổ lệnh ở mục 6.1, giả sử sổ lệnh không thay đổi trong quá trình khớp.

| Lần khớp | Giá (USD/CP) | Số CP khớp | Thành tiền (USD) | Số CP còn lại |
|---|---:|---:|---:|---:|
| 1 | 50,00 | 100 | 5.000 | 50 |
| 2 | 50,10 | 50 | 2.505 | 0 |
| **Tổng** | — | **150** | **7.505** | **0** |

```mermaid
flowchart LR
    A["Market Buy<br/>150 CP"] --> B["100 CP × 50,00"]
    B --> C["Còn 50 CP"]
    C --> D["50 CP × 50,10"]
    D --> E["Khớp đủ 150 CP<br/>Tổng: 7.505 USD"]
    classDef fill fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef remain fill:#fef3c7,stroke:#d97706,color:#78350f
    class B,D,E fill
    class C remain
```

Giá khớp bình quân:

$$
\bar P=\frac{100\times50+50\times50{,}10}{150}
=50{,}0333\ldots
$$

Nếu lấy Best Ask ban đầu 50,00 làm giá tham chiếu:

$$
\begin{aligned}
S_{buy}&=50{,}0333\ldots-50=0{,}0333\ldots\\
S_{\%}&\approx0{,}0667\%\\
\text{Chi phí tăng thêm}&=7.505-150\times50=5\text{ USD}
\end{aligned}
$$

**Kết luận:** lệnh khớp đủ, nhưng không phải toàn bộ đều ở 50,00 USD.

### 7.2. Ví dụ 2 — Limit Buy 150 cổ phiếu ở 50,00 USD

Xét lại cùng sổ lệnh ban đầu (không phải sổ lệnh sau ví dụ 1), giả sử lệnh được ưu tiên khớp và điều kiện cho phép chờ.

| Mức Ask | Khối lượng sẵn có | Đủ điều kiện giá? | Kết quả |
|---|---:|---|---|
| 50,00 | 100 | Có | Khớp 100 CP |
| 50,10 | 150 | Không | Không khớp tại giá này |
| 50,20 | 250 | Không | Không khớp tại giá này |

Lệnh khớp 100 CP với chi phí 5.000 USD, còn 50 CP chờ. Không thể lấy thanh khoản ở 50,10 vì vượt quá giới hạn.

```mermaid
xychart-beta
    title "So sánh khối lượng khớp ngay: Market Buy và Limit Buy"
    x-axis ["Market Buy", "Limit Buy 50.00"]
    y-axis "Cổ phiếu khớp ngay" 0 --> 150
    bar [150, 100]
```

*Biểu đồ 3 — Cùng đặt mua 150 CP trong hai kịch bản độc lập. Market khớp 150 CP, Limit khớp 100 CP và còn 50 CP chờ; đây không phải xác suất khớp trong thị trường thật.*

### 7.3. Ví dụ 3 — Market Sell và Limit Sell

Tiếp tục xét sổ lệnh ban đầu với Best Bid 49,90 (120 CP) và Bid tiếp theo 49,80 (200 CP). Nhà giao dịch muốn bán 150 CP.

**Kịch bản A — Market Sell:**

$$
\begin{aligned}
\text{Tiền bán}&=120\times49{,}90+30\times49{,}80\\
&=7.482\text{ USD}\\
\bar P&=7.482/150=49{,}88\text{ USD/CP}
\end{aligned}
$$

Trượt giá bất lợi so với Best Bid là $49{,}90-49{,}88=0{,}02$ USD/CP, tương ứng 3 USD cho 150 CP.

**Kịch bản B — Limit Sell 49,90:** chỉ khớp 120 CP ở 49,90 và 30 CP còn lại chờ (giả sử được phép chờ). Không bán ở 49,80 vì thấp hơn giới hạn.

### 7.4. Ví dụ 4 — Giá thay đổi trong khi gửi lệnh

Giả sử Best Ask ban đầu là 118,70 USD. Khi lệnh mua thị trường 100 CP tới nơi thực thi, Best Ask đã tăng lên 119,00 USD và đủ khối lượng.

| Chỉ tiêu | Giá trị |
|---|---:|
| Chi phí dự kiến | 11.870 USD |
| Chi phí thực tế | 11.900 USD |
| Trượt giá bất lợi mỗi CP | 0,30 USD |
| Tổng chi phí tăng thêm | 30 USD |

Nếu dùng Limit Buy 118,70 trong một kịch bản độc lập, lệnh không thể mua ở 119,00; nó có thể chờ cho đến khi có giá phù hợp hoặc hết hiệu lực. Đây là ví dụ giả định về độ trễ và biến động giá.

## 8. Thực hành

### 8.1. Bài tập 1 — Chọn lệnh theo ràng buộc giá

Cổ phiếu Z có Best Bid 72,00 và Best Ask 72,30. Bạn muốn mua 200 CP nhưng không trả quá 72,10 USD/CP.

- [ ] Chọn loại lệnh và mức giá thích hợp.
- [ ] Nêu điều kiện để có khả năng khớp.
- [ ] Giải thích vì sao lệnh có thể chưa khớp.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Limit Buy 200 CP ở 72,10 đáp ứng ràng buộc. Ask khả dụng phải bằng hoặc thấp hơn 72,10; lệnh còn cần đủ thanh khoản và được xử lý theo thứ tự ưu tiên. Hiện Ask là 72,30 nên chưa đủ điều kiện giá.

</details>

### 8.2. Bài tập 2 — Tính giá bình quân và trượt giá

Sổ lệnh bán cổ phiếu X:

| Ask (USD/CP) | Khối lượng (CP) |
|---:|---:|
| 100,00 | 80 |
| 100,20 | 120 |
| 100,50 | 200 |

Giả sử không có thay đổi sổ lệnh, không có lệnh nào cạnh tranh thanh khoản và lệnh được phép khớp một phần.

- [ ] Tính tổng tiền và giá bình quân của Market Buy 250 CP.
- [ ] Tính trượt giá so với Best Ask ban đầu.
- [ ] Nếu thay bằng Limit Buy 250 CP ở 100,20 trong kịch bản độc lập, tính khối lượng khớp và còn chờ (giả sử DAY cho phép chờ).

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Market Buy khớp 80 CP ở 100,00; 120 CP ở 100,20; 50 CP ở 100,50.

$$
\begin{aligned}
C&=80\times100+120\times100{,}20+50\times100{,}50\\
&=25.049\text{ USD}\\
\bar P&=25.049/250=100{,}196\\
S_{buy}&=100{,}196-100=0{,}196\text{ USD/CP}
\end{aligned}
$$

Trượt giá tương đối là 0,196%; tổng chi phí tăng thêm là 49 USD. Limit Buy 100,20 chỉ khớp 200 CP với tổng tiền 20.024 USD, còn 50 CP chờ.

</details>

## 9. Những lỗi thường gặp

| Hiểu sai | Cách hiểu đúng |
|---|---|
| Market Buy lấy giá Bid | Market Buy lấy giá Ask khả dụng. |
| Market Sell lấy giá Ask | Market Sell lấy giá Bid khả dụng. |
| Market luôn khớp đúng Last Price | Last Price là giá của giao dịch trước đó. |
| Limit Buy 100 chỉ mua ở đúng 100 | Có thể khớp thấp hơn 100. |
| Limit Sell 100 có thể bán ở 99 | Không được khớp dưới 100. |
| Limit bắt buộc phải chờ | Có thể khớp ngay nếu giá đối ứng phù hợp. |
| Giá chạm limit thì chắc chắn khớp | Phải xét khối lượng và thứ tự ưu tiên. |
| GTC tồn tại vĩnh viễn | Broker có thể giới hạn thời hạn của GTC. |
| Limit loại bỏ mọi rủi ro | Chỉ giới hạn giá thực thi, vẫn còn rủi ro không khớp và biến động sau giao dịch. |

## 10. Giải thích bằng lời của bạn

Ghi lại câu trả lời trong ô ghi chú cá nhân, không nhìn lại phần lý thuyết:

- Vì sao lệnh mua thị trường thường khớp với Ask thay vì Bid?
- Vì sao giá khớp bình quân có thể khác giá của lần khớp đầu tiên?
- Tự nghĩ một tình huống Limit Buy khớp ngay và một tình huống không khớp.
- Khi nào lệnh có thể khớp một phần? Tôi còn chưa chắc điều gì về thời hạn lệnh?

## 11. Câu hỏi ôn tập

Trả lời trước khi xem đáp án. Các câu dùng dữ liệu giả định độc lập và không tính phí, thuế. Khi câu hỏi yêu cầu tính kết quả từ sổ lệnh, giả sử thanh khoản nêu trong đề vẫn khả dụng.

### Câu 1

Cổ phiếu đang chào bán ở 103 USD. Một người muốn mua nhưng không trả quá 100 USD/CP. Lệnh nào thể hiện đúng ràng buộc?

A. Market Buy.  
B. Limit Buy 100 USD.  
C. Limit Sell 100 USD.  
D. Limit Buy 103 USD.

**Đáp án:** B. **Giải thích:** B giới hạn giá mua tối đa 100. A không khóa giá; C là lệnh bán; D cho phép mua tới 103.

### Câu 2

Best Bid là 49,90 và Best Ask là 50,00. Nếu Market Sell khối lượng nhỏ được thực thi ngay, thanh khoản ở Best Bid vẫn đủ, giá khớp là bao nhiêu?

A. 50,00.  
B. 49,95.  
C. 50,10.  
D. 49,90.

**Đáp án:** D. **Giải thích:** Lệnh bán market khớp với phía mua ở Best Bid. A là Ask; B là giá giữa hai báo giá, không nhất thiết có lệnh; C không phải giá mua đối ứng khả dụng.

### Câu 3

Market Buy 150 CP gặp 100 CP ở Ask 50 USD và 100 CP ở Ask 50,30 USD. Giá khớp bình quân là bao nhiêu?

A. 50,10 USD.  
B. 50,15 USD.  
C. 50,30 USD.  
D. 50,00 USD.

**Đáp án:** A. **Giải thích:** (100 × 50 + 50 × 50,30)/150 = 50,10. B lấy trung bình đơn giản hai mức giá; C và D bỏ qua một phần khối lượng khớp.

### Câu 4

Một Limit Sell có giá giới hạn 80 USD. Best Bid đang là 82 USD và đủ thanh khoản. Kết quả nào có thể xảy ra?

A. Chỉ được bán đúng 80 USD.  
B. Bắt buộc chờ Bid giảm về 80 USD.  
C. Khớp ở 82 USD.  
D. Bán ở 79 USD.

**Đáp án:** C. **Giải thích:** 82 cao hơn mức bán tối thiểu 80 nên có thể khớp. A và B hiểu nhầm limit là giá chính xác bắt buộc; D vi phạm giới hạn bán.

### Câu 5

Một lệnh Limit Buy có 300 CP của người khác đứng trước ở cùng mức giá. Lệnh của bạn là 200 CP. Nếu chỉ có 350 CP bán đến, giả sử ưu tiên giá–thời gian và hàng chờ giữ nguyên, bạn khớp được bao nhiêu?

A. 0 CP.  
B. 50 CP.  
C. 150 CP.  
D. 200 CP.

**Đáp án:** B. **Giải thích:** Sau khi khớp 300 CP của người đứng trước, còn 50 CP khớp với bạn. Các phương án khác không phù hợp với lượng thanh khoản còn lại.

### Câu 6

Market Buy có giá tham chiếu 100 USD, giá khớp bình quân 100,40 USD. Theo quy ước trượt giá bất lợi dương, tỷ lệ trượt giá bằng bao nhiêu?

A. 4%.  
B. −0,4%.  
C. 0,04%.  
D. 0,4%.

**Đáp án:** D. **Giải thích:** (100,40 − 100)/100 × 100% = 0,4%. A và C sai hệ số; B sai dấu theo quy ước đã nêu.

### Câu 7

Một lệnh 200 CP chỉ có thể khớp ngay 120 CP. Điều kiện nào cho phép khớp 120 CP và hủy ngay 80 CP còn lại?

A. IOC.  
B. FOK.  
C. GTC.  
D. AON.

**Đáp án:** A. **Giải thích:** IOC cho phép khớp ngay một phần và hủy phần dư. FOK yêu cầu khớp ngay toàn bộ; GTC có thể tiếp tục chờ; AON không cho phép khớp một phần.

### Câu 8

Những phát biểu nào đúng về lệnh limit? (chọn nhiều)

A. Limit Buy đặt giá mua tối đa.  
B. Limit Sell đặt giá bán tối thiểu.  
C. Limit luôn khớp đủ khi Last Price chạm giá giới hạn.  
D. Limit có thể khớp ở mức giá có lợi hơn giá giới hạn.

**Đáp án:** A, B, D. **Giải thích:** A và B mô tả ranh giới giá; D mô tả cải thiện giá. C sai vì Last Price không bảo đảm thanh khoản hoặc thứ tự ưu tiên.

### Câu 9

Phát biểu sau đúng hay sai: Market Order luôn được thực hiện tại giá giao dịch gần nhất đang hiển thị trên màn hình.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Giá giao dịch gần nhất có thể khác báo giá hiện tại; thanh khoản và giá còn thay đổi trong lúc lệnh được gửi.

### Câu 10

Phát biểu sau đúng hay sai: Limit Buy ở 100 USD có thể khớp ở 99 USD nếu có thanh khoản phù hợp và lệnh được ưu tiên thực hiện.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** 99 thấp hơn mức tối đa 100, nên đáp ứng điều kiện giá mua.

### Câu 11

Phát biểu sau đúng hay sai: Giá thị trường chạm mức Limit Buy của bạn đồng nghĩa với việc toàn bộ lệnh chắc chắn đã khớp.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Lệnh có thể đứng sau các lệnh khác hoặc thanh khoản đối ứng không đủ.

### Câu 12

Phát biểu sau đúng hay sai: Một Market Sell có thể khớp một phần tại Best Bid và phần còn lại ở mức Bid thấp hơn nếu không đủ khối lượng tại mức đầu tiên.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Market Sell lấy thanh khoản phía Bid từ giá cao xuống thấp, trong phạm vi quy tắc thực thi.

## 12. Luyện thêm

```quiz
title: "Luyện thêm — Market Order và Limit Order"
questions:
  - type: fill_blank
    prompt: "Best Bid là 49,90 USD và Best Ask là 50,00 USD. Spread bằng ___ USD/CP."
    blanks: [["0,10", "0.10", "0,1", "0.1"]]
    explanation: "Spread = 50,00 − 49,90 = 0,10 USD/CP."
    difficulty: easy
  - type: matching
    prompt: "Ghép loại lệnh với mục tiêu và phía đối ứng"
    pairs:
      - { left: "Market Buy", right: "Mua theo Ask khả dụng, không đặt giới hạn giá" }
      - { left: "Market Sell", right: "Bán theo Bid khả dụng, không đặt giới hạn giá" }
      - { left: "Limit Buy", right: "Chỉ mua ở giá giới hạn hoặc thấp hơn" }
      - { left: "Limit Sell", right: "Chỉ bán ở giá giới hạn hoặc cao hơn" }
  - type: ordering
    prompt: "Sắp xếp quy trình tính giá khớp bình quân của Market Buy khi sổ lệnh không đổi"
    items: ["Đọc các mức Ask và khối lượng", "Phân bổ khối lượng từ Ask thấp nhất lên cao hơn", "Tính tổng giá trị của các phần đã khớp", "Chia tổng giá trị cho tổng khối lượng đã khớp"]
  - type: fill_blank
    prompt: "Limit Buy 200 CP ở 100 USD gặp 120 CP ở Ask 100 USD; Ask tiếp theo là 101 USD. Giả sử lệnh được phép chờ, khối lượng còn lại chưa khớp là ___ CP."
    blanks: [["80", "80 CP"]]
    explanation: "Chỉ 120 CP đủ điều kiện giá; 200 − 120 = 80 CP còn lại."
    difficulty: medium
```

Để ôn tập hiệu quả, làm lại những câu sai mà không đọc lý thuyết trước. Nếu nhầm hướng Bid/Ask hoặc giới hạn mua/bán, quay lại mục 5. Nếu sai phép tính giá bình quân, làm lại mục 7.1 và 8.2.

## 13. Tóm tắt kiến thức

| Ghi nhớ | Nội dung |
|---|---|
| Market | Ưu tiên thực hiện nhanh, giá không được khóa. |
| Limit | Khóa ranh giới giá chấp nhận, không bảo đảm khớp. |
| Mua | Lấy thanh khoản phía Ask. |
| Bán | Lấy thanh khoản phía Bid. |
| Limit Buy | Giá khớp ≤ giá giới hạn. |
| Limit Sell | Giá khớp ≥ giá giới hạn. |
| Giá bình quân | Tổng giá trị khớp chia tổng số cổ phiếu đã khớp. |
| Rủi ro cần kiểm tra | Spread, độ sâu, trượt giá, hàng chờ, thời hạn. |

> [!SUMMARY] Câu nhớ nhanh
> Market ưu tiên khớp; Limit ưu tiên kiểm soát giá. Mua không vượt trần, bán không dưới sàn. Chạm giá chưa chắc đến lượt.

## 14. Tài liệu tham khảo

**Nội dung khóa học:** Udemy 696616 — Market Order & Limit Order.

**Tài liệu đối chiếu và đọc thêm:**

1. [Investor.gov — Types of Orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders): định nghĩa market, limit và stop.
2. [SEC / Investor.gov — Investor Bulletin: Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14): nhiều mức giá khớp, thời hạn và điều kiện lệnh.
3. [FINRA — Understanding Order Types Can Save Time and Money](https://syndication.finra.org/content/understanding-order-types-can-save-time-and-money): sự đánh đổi giữa giá và khả năng thực hiện.
4. [Investor.gov — Executing an Order](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order): cách broker chuyển lệnh đến nơi thực thi.
5. [Wikimedia Commons — Level 2 order book and market depth chart](https://commons.wikimedia.org/wiki/File:Level_2_order_book_and_market_depth_chart.png): ảnh minh họa sổ lệnh (Markm131, CC0).
6. [Wikimedia Commons — Order book depth chart GIF](https://commons.wikimedia.org/wiki/File:Order_book_depth_chart.gif): ảnh động tham khảo về độ sâu sổ lệnh ETH/BTC, không phải cổ phiếu (Kjerish, CC BY-SA 4.0).
7. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html): tài liệu cú pháp biểu đồ Mermaid.

> [!NOTE] Phạm vi và hiển thị
> Các bảng, phép tính, sơ đồ và biểu đồ số liệu trong bài là mô hình giáo dục, không phải dự báo hay dữ liệu giao dịch thực. Biểu đồ `xychart-beta` cần renderer Mermaid hỗ trợ cú pháp này; các bảng và phần mô tả vẫn cung cấp dữ liệu đầy đủ nếu biểu đồ không hiển thị. Ảnh từ Wikimedia cần kết nối Internet. Các ví dụ áp dụng cơ chế chung, không khẳng định mọi loại lệnh đều có sẵn trên mọi sở giao dịch.

## 15. Bài học tiếp theo

[Lệnh dừng lỗ và cách kết hợp (Stop Loss Order Combinations)](./04-stop-loss-order-combinations.md) — tìm hiểu cách một mức giá kích hoạt có thể chuyển thành lệnh market hoặc limit, và tại sao giá kích hoạt không nhất thiết là giá khớp.
