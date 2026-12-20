---
id: stock-beginners-s03-l020
title: "Hiểu các lựa chọn thực thi giao dịch của broker (Understanding practical trade execution options provided by brokers)"
description: "Thực hành đọc giao diện đặt lệnh, phân biệt Regular Order và Cover Order, kiểm soát giá khớp và rủi ro thực thi."
order: 6
difficulty: beginner
language: vi
tags: [thuc-thi-lenh, broker, zerodha, market-order, limit-order, cover-order, stop-loss, truot-gia]
objectives:
  - Phân biệt Regular Order và Cover Order.
  - Nhập đúng các tham số của lệnh mua và bán.
  - Xác định chiều và mức kích hoạt stop-loss của vị thế long và short.
  - Tính giá khớp bình quân và mức lỗ dự kiến.
  - Giải thích giới hạn của lệnh stop-loss và cách kiểm tra trạng thái lệnh.
prerequisites:
  - Bài trước: "Quiz: Kiểm tra giao dịch chứng khoán 1"
  - Kiến thức cơ bản về market, limit và stop order.
assessment: true
source: "Udemy 696616 — Understanding practical trade execution options provided by brokers"
---

# Hiểu các lựa chọn thực thi giao dịch của broker (Understanding practical trade execution options provided by brokers)

> [!SUMMARY] Một câu tóm tắt
> Regular Order cho phép gửi lệnh mua hoặc bán thông thường; Cover Order kết hợp lệnh mở vị thế với một lệnh stop-loss bắt buộc. Chọn đúng loại lệnh và hiểu điều kiện khớp giúp kiểm soát cách giao dịch được thực thi, nhưng không loại bỏ rủi ro thị trường.

## 1. Tổng quan

Biết muốn mua hay bán một cổ phiếu chưa đủ để thực hiện giao dịch. Bạn còn phải xác định mua ở mức giá nào, số lượng bao nhiêu, chờ trong bao lâu và xử lý thế nào khi thị trường đi ngược kỳ vọng. Những quyết định này được chuyển thành các tham số trên giao diện của broker (công ty môi giới).

Bài học sử dụng nền tảng **Kite của Zerodha** tại Ấn Độ để minh họa hai cách đặt lệnh: **Regular Order** (lệnh thông thường) và **Cover Order – CO** (lệnh mở vị thế kết hợp dừng lỗ). Tên gọi, sản phẩm, thị trường hỗ trợ và quy trình đặt lệnh có thể khác ở broker khác.

![Danh sách theo dõi và giao diện thị trường Kite 3.0](https://zerodha.com/z-connect/wp-content/uploads/2017/12/MarketwatchSettings-1024x730.png "Hình 1. Market Watch trên Kite 3.0")

*Hình 1. Giao diện minh họa của Zerodha năm 2017; không phải báo giá hiện tại. [Xem bài giới thiệu giao diện chính thức](https://zerodha.com/z-connect/kite/kite-3-0-everything-just-got-better).*

> [!NOTE] Phạm vi
> Các số liệu dưới đây là ví dụ học tập, không phải khuyến nghị giao dịch. ₹ là rupee Ấn Độ. Ví dụ mua ở 520 và dừng lỗ cách 5 điểm được chuẩn hóa thành 515. Giả định có quyền thực hiện sản phẩm tương ứng; không mặc định bán khống hoặc Cover Order có sẵn ở mọi thị trường, kể cả Việt Nam.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Đọc các trường Exchange, Symbol, Product, Type, Quantity, Price và Trigger Price.
- [ ] Phân biệt Regular Order với Cover Order, Market với Limit.
- [ ] Mô tả cách đặt một lệnh mua giới hạn và một lệnh bán thị trường.
- [ ] Xác định đúng hướng stop-loss cho vị thế mua (long) và bán khống (short).
- [ ] Tính giá khớp bình quân và khoản lỗ dự kiến trước phí.
- [ ] Giải thích tại sao stop-loss không bảo đảm giới hạn lỗ tuyệt đối.

## 3. Kiến thức cần chuẩn bị

- Bài trước: [Quiz: Kiểm tra giao dịch chứng khoán 1](./05-quiz-stock-market-trading-quiz-1.md).
- **Bid:** giá mua chờ cao nhất; **Ask/Offer:** giá bán chờ thấp nhất; **Spread:** chênh lệch ask và bid.
- **Market Order:** ưu tiên thực thi tại giá đối ứng khả dụng, không ấn định giá khớp.
- **Limit Order:** mua không cao hơn giá giới hạn hoặc bán không thấp hơn giá giới hạn; có thể không khớp.
- **Stop-loss:** lệnh thoát vị thế được kích hoạt khi điều kiện giá thỏa mãn; giá kích hoạt không nhất thiết là giá khớp.
- **Long:** mở vị thế mua, hưởng lợi khi giá tăng. **Short:** mở vị thế bán khống, hưởng lợi khi giá giảm, nếu sản phẩm và thị trường cho phép.

## 4. Thử đoán trước

1. Nếu đặt mua 100 cổ phiếu ở ₹520 bằng Limit Order, broker có được mua ở ₹521 không?
2. Khi mua ở ₹520, nếu muốn đặt stop-loss cách 5 điểm, mức kích hoạt nằm phía trên hay phía dưới 520?
3. Nếu đã đặt Cover Order, giá tăng có khiến hệ thống tự động chốt lời không?
4. Nếu giá giảm từ 517 xuống 512 mà không giao dịch tại 515, khoản lỗ có nhất thiết chỉ là 5 điểm không?

## 5. Kiến thức cốt lõi

### 5.1. Từ Market Watch đến cửa sổ đặt lệnh

**Market Watch** là danh sách các chứng khoán đang theo dõi. Từ đây, người dùng mở biểu mẫu Buy hoặc Sell, nhập điều kiện giao dịch rồi gửi lệnh. Market Watch giúp quan sát; Order Book giúp kiểm tra trạng thái lệnh; Trade Book ghi nhận các giao dịch thực tế đã khớp.

![Cửa sổ đặt lệnh trên giao diện Kite 3.0](https://zerodha.com/z-connect/wp-content/uploads/2017/12/RepostionOrder-2-1024x618.png "Hình 2. Cửa sổ đặt lệnh Kite")

*Hình 2. Giao diện Kite 3.0 minh họa vị trí biểu mẫu đặt lệnh. [Hướng dẫn đặt lệnh trên Kite web và app](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/order/articles/placing-orders-on-kite).*

| Trường trên giao diện | Ý nghĩa | Điều cần kiểm tra |
|---|---|---|
| Exchange | Sở giao dịch, ví dụ NSE | Đúng thị trường và mã chứng khoán |
| Symbol / Instrument | Mã và công cụ giao dịch | Không nhầm cổ phiếu với hợp đồng phái sinh |
| Buy / Sell | Chiều lệnh | Mở hay đóng vị thế, có được phép bán không |
| Product | Chế độ giao dịch, ví dụ MIS (trong ngày), CNC (giao nhận cổ phiếu) | Điều kiện nắm giữ, ký quỹ, đóng vị thế |
| Variety | Cách tổ chức lệnh, ví dụ Regular / Cover | Có lệnh bảo vệ đi kèm không |
| Type | Market, Limit, SL, SL-M | Cơ chế thực thi và kích hoạt |
| Quantity | Số lượng | Lô giao dịch, số dư và quy mô vị thế |
| Price | Giá giới hạn nếu cần | Đúng đơn vị, bước giá |
| Trigger Price | Giá kích hoạt lệnh điều kiện | Đúng hướng và khoảng giá hợp lệ |
| Validity | Hiệu lực lệnh | Khi nào phần chưa khớp hết hiệu lực |

> [!TIP] Phân biệt hai tầng lựa chọn
> Regular/Cover mô tả cấu trúc lệnh. Market/Limit mô tả cách thực thi lệnh. Vì thế một Cover Order vẫn có thể sử dụng Market hoặc Limit cho lệnh mở vị thế, nếu broker hỗ trợ.

```mermaid
flowchart TD
    A["Market Watch<br/>Chọn chứng khoán"] --> B["Buy hoặc Sell"]
    B --> C{"Cấu trúc lệnh"}
    C -->|Regular| D["Lệnh thông thường"]
    C -->|Cover| E["Lệnh mở vị thế + stop-loss bắt buộc"]
    D --> F["Chọn Market / Limit / Stop nếu hỗ trợ"]
    E --> G["Chọn Market / Limit và Trigger Price"]
    F --> H["Kiểm tra thông số, sức mua, hiệu lực"]
    G --> H
    H --> I["Gửi lệnh"] --> J["Order Book và Trade Book"]
    classDef action fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e;
    classDef cover fill:#fef3c7,stroke:#d97706,color:#78350f;
    classDef result fill:#dcfce7,stroke:#16a34a,color:#14532d;
    class A,B,D,F,H,I action;
    class E,G cover;
    class J result;
```

Sơ đồ cho thấy việc chọn loại lệnh diễn ra trước khi gửi; gửi lệnh thành công không đồng nghĩa đã khớp toàn bộ.

### 5.2. Regular Order — lệnh thông thường

Regular Order không tự mặc định gắn một lệnh stop-loss bảo vệ vị thế mới. Trong phạm vi bài này, ta xét hai trường hợp thông dụng: mua bằng Limit và bán bằng Market.

**Ví dụ A: Mua 100 cổ phiếu của một công ty dược phẩm ở ₹520.**

| Trường | Giá trị minh họa |
|---|---|
| Side | Buy |
| Variety | Regular |
| Type | Limit |
| Quantity | 100 |
| Limit Price | ₹520 |
| Giá trị nếu khớp đủ tại 520 | ₹52.000 trước phí |

Lệnh chỉ có thể khớp tại 520 hoặc thấp hơn. Nếu ask tốt nhất là 522, lệnh chưa có giá đối ứng phù hợp. Nếu ask là 520 nhưng chỉ có 40 cổ phiếu đủ điều kiện khớp với lệnh của bạn, lệnh có thể khớp 40 và còn 60 chờ theo hiệu lực.

**Ví dụ B: Bán 100 cổ phiếu đang sở hữu bằng Market Order.**

| Trường | Giá trị minh họa |
|---|---|
| Side | Sell |
| Variety | Regular |
| Type | Market |
| Quantity | 100 |
| Limit Price | Không nhập |

Lệnh bán sẽ tìm phía bid đang khả dụng. Không nhập giá giới hạn không có nghĩa là broker bảo đảm mức giá cuối cùng vừa hiển thị.

| Tiêu chí | Market | Limit |
|---|---|---|
| Ưu tiên | Khả năng thực thi | Kiểm soát ranh giới giá |
| Giá nhập | Không cần giá giới hạn | Bắt buộc giá giới hạn |
| Giá khớp | Có thể qua nhiều mức giá | Mức giới hạn hoặc tốt hơn |
| Rủi ro chính | Trượt giá, thiếu thanh khoản | Chờ lâu, khớp một phần hoặc không khớp |

### 5.3. Cover Order — lệnh mở vị thế có dừng lỗ

Cover Order là cách kết hợp hai thành phần liên quan: lệnh mở vị thế và lệnh stop-loss theo chiều ngược lại. Khi vị thế được mở, lệnh bảo vệ có nhiệm vụ yêu cầu thoát vị thế nếu giá đi theo hướng bất lợi. Trong cơ chế CO được minh họa, không có sẵn lệnh mục tiêu chốt lời đi kèm; người dùng chủ động đóng vị thế nếu muốn chốt lời.

![Cover Order với giá mở vị thế dạng Limit trên Kite 3.0](https://zerodha.com/z-connect/wp-content/uploads/2017/12/LimitCO.png "Hình 3. Cover Order có Limit Price và Stoploss")

*Hình 3. Mẫu giao diện lịch sử của Zerodha. [Hướng dẫn CO hiện hành và giới hạn sản phẩm](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/order/articles/what-are-cover-orders-and-how-to-use-them).*

| Thành phần | Buy Cover Order (long) | Sell Cover Order (short) |
|---|---|---|
| Lệnh mở | Buy | Sell |
| Giá mở giả định | ₹520 | ₹520 |
| Giá đi bất lợi | Giảm | Tăng |
| Stop-loss trigger | ₹515 | ₹525 |
| Lệnh bảo vệ | Sell | Buy |
| Hướng có lãi trước phí | Giá tăng | Giá giảm |

```mermaid
flowchart TD
    A["Gửi Cover Order"] --> B{"Lệnh mở đã khớp?"}
    B -->|Chưa| C["Theo dõi hoặc xử lý lệnh chờ"]
    B -->|Đã khớp| D["Vị thế mở và lệnh bảo vệ liên quan"]
    D --> E{"Diễn biến / hành động"}
    E -->|Chạm điều kiện stop| F["Kích hoạt lệnh thoát"]
    E -->|Chủ động chốt lời hoặc thoát| G["Yêu cầu đóng CO theo quy trình broker"]
    E -->|Chưa thoát| D
    F --> H{"Đã khớp đủ lệnh thoát?"}
    G --> H
    H -->|Có| I["Vị thế đóng; đối chiếu lệnh bảo vệ"]
    H -->|Chưa| J["Theo dõi phần vị thế còn lại và trạng thái lệnh"]
    classDef pending fill:#fef3c7,stroke:#d97706,color:#78350f;
    classDef risk fill:#fee2e2,stroke:#dc2626,color:#7f1d1d;
    classDef done fill:#dcfce7,stroke:#16a34a,color:#14532d;
    class C,D,J pending;
    class F risk;
    class I done;
```

Sơ đồ mô tả logic kinh tế của CO, không phải chi tiết kỹ thuật thời điểm gửi từng chân lệnh của mọi broker. Khi đóng CO, cần dùng chức năng thoát vị thế liên kết và kiểm tra lệnh bảo vệ, tránh vô tình tạo vị thế ngược chiều.

### 5.4. Đồ thị giá: stop-loss của vị thế long và short

Các đường dưới đây là chuỗi giá giả định, không phải dữ liệu lịch sử. Trục ngang là thời điểm quan sát, trục dọc là giá ₹. Trong mỗi đồ thị, đường đầu tiên là giá, đường thứ hai là giá mở vị thế, đường thứ ba là ngưỡng stop-loss.

**Long:** mua tại 520, giá giảm tới 515 thì điều kiện dừng lỗ được kích hoạt (giả sử nguồn giá kích hoạt phù hợp).

```mermaid
xychart-beta
    title "Buy Cover Order - giá giảm bất lợi"
    x-axis [T0, T1, T2, T3, T4, T5]
    y-axis "Giá (INR)" 510 --> 530
    line [520, 524, 522, 518, 515, 512]
    line [520, 520, 520, 520, 520, 520]
    line [515, 515, 515, 515, 515, 515]
```

T0 mở vị thế tại 520; T4 chạm 515. T5 minh họa thị trường vẫn có thể giảm tiếp; nếu lệnh thoát đã khớp đủ thì không còn vị thế này.

**Short:** bán khống tại 520, giá tăng tới 525 thì điều kiện dừng lỗ được kích hoạt.

```mermaid
xychart-beta
    title "Sell Cover Order - giá tăng bất lợi"
    x-axis [T0, T1, T2, T3, T4, T5]
    y-axis "Giá (INR)" 510 --> 530
    line [520, 517, 519, 523, 525, 528]
    line [520, 520, 520, 520, 520, 520]
    line [525, 525, 525, 525, 525, 525]
```

T0 mở vị thế short; T4 chạm 525. Lệnh mua để đóng short được kích hoạt. Giá khớp thực tế có thể khác 525.

### 5.5. Stop-loss không đồng nghĩa với bảo đảm mức lỗ

Stop-loss có hai cơ chế thường gặp: Stop Market (SL-M) chuyển thành lệnh thị trường sau khi kích hoạt; Stop Limit (SL) chuyển thành lệnh giới hạn sau khi kích hoạt. Cơ chế thực sự của chân bảo vệ CO phụ thuộc broker và sản phẩm.

| Sau khi kích hoạt | Stop Market | Stop Limit |
|---|---|---|
| Lệnh thực thi | Market | Limit |
| Ưu tiên | Khả năng thoát | Ranh giới giá |
| Rủi ro | Giá khớp xấu hơn dự kiến | Có thể không khớp khi giá vượt khỏi giới hạn |

Ví dụ, long tại 520, stop trigger 515. Nếu giá nhảy xuống 512, một lệnh stop market có thể khớp ở 512 thay vì 515; một lệnh stop limit bán với limit 515 có thể chưa khớp nếu chỉ có người mua dưới 515.

> [!WARNING] Stop-loss là điều kiện kích hoạt, không phải bảo hiểm giá. Khoảng trống giá, thiếu thanh khoản, gián đoạn hệ thống hoặc lệnh bị từ chối có thể khiến khoản lỗ thực tế lớn hơn dự kiến.

## 6. Giải thích chi tiết

### 6.1. Công thức tính rủi ro dự kiến

Gọi $P_e$ là giá mở thực tế, $P_s$ là mức stop dự kiến, $P_x$ là giá đóng thực tế và $Q$ là số cổ phiếu. Khoản lỗ kế hoạch trước phí, nếu thoát đúng mức stop và khớp đủ, là:

$$
R_{\text{dự kiến}}=Q\times |P_e-P_s|
$$

Lãi/lỗ thực tế trước phí:

$$
\begin{aligned}
\text{P/L}_{\text{long}} &= Q(P_x-P_e) \\
\text{P/L}_{\text{short}} &= Q(P_e-P_x)
\end{aligned}
$$

Tỷ lệ khoảng dừng lỗ trên giá mở:

$$
r=\frac{|P_e-P_s|}{P_e}\times100\%
$$

Các công thức giả định đã mở và đóng toàn bộ cùng số lượng. Phí, thuế và các chi phí liên quan chưa được tính.

### 6.2. Thanh khoản và trượt giá

Khi một Market Order lớn hơn lượng đối ứng ở mức tốt nhất, phần còn lại có thể khớp qua các mức giá tiếp theo. Giá bình quân gia quyền là:

$$
\bar P=\frac{\sum_{i=1}^{n} q_i p_i}{\sum_{i=1}^{n}q_i}
$$

Với lệnh mua, trượt giá bất lợi so với giá tham chiếu $P_{ref}$ là $\bar P-P_{ref}$; với lệnh bán là $P_{ref}-\bar P$. Giá tham chiếu cần được xác định rõ, ví dụ ask tốt nhất tại thời điểm gửi lệnh.

### 6.3. Đặc thù Zerodha và các broker khác

Theo [trang hỗ trợ Cover Order của Zerodha](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/order/articles/what-are-cover-orders-and-how-to-use-them), CO được dùng cho giao dịch trong ngày; mức trigger phải nằm trong khoảng được broker chấp nhận. Tài liệu nêu giới hạn không hỗ trợ BSE và F&O, không cho hủy riêng stop-loss sau khi đặt, và đóng CO từ Order Book. Các chính sách có thể thay đổi; cần kiểm tra lại trước khi thao tác.

Bracket Order (BO) là khái niệm kết hợp lệnh mở, dừng lỗ và mục tiêu chốt lời; đó là hướng phát triển tiếp theo của bài học, không phải tính năng mặc định của CO và không mặc định Zerodha đang cung cấp BO. Các hình giao diện cũ chỉ phục vụ học cơ chế.

### 6.4. Kiểm tra trước và sau khi gửi lệnh

Trước khi xác nhận: kiểm tra mã, chiều, sản phẩm, số lượng, giá giới hạn, trigger, hiệu lực, chi phí và sức mua. Sau khi gửi: đối chiếu Order Book, Trade Book, khối lượng đã khớp, giá bình quân và trạng thái chân bảo vệ nếu dùng CO.

```mermaid
flowchart LR
    A["Gửi lệnh"] --> B{"Broker / thị trường chấp nhận?"}
    B -->|Không| C["Rejected: kiểm tra lý do"]
    B -->|Có| D{"Khối lượng khớp"}
    D -->|0| E["Open / Trigger pending"]
    D -->|Một phần| F["Partially filled"]
    D -->|Đủ| G["Complete"]
    E -->|Hết hiệu lực hoặc hủy| H["Cancelled / Expired"]
    F -->|Phần còn lại khớp| G
    F -->|Phần còn lại bị hủy| I["Giữ số lượng đã khớp"]
    classDef fail fill:#fee2e2,stroke:#dc2626,color:#7f1d1d;
    classDef wait fill:#fef3c7,stroke:#d97706,color:#78350f;
    classDef done fill:#dcfce7,stroke:#16a34a,color:#14532d;
    class C fail;
    class E,F wait;
    class G done;
```

Tên trạng thái thay đổi theo nền tảng. Đặc biệt, việc hủy phần chưa khớp không đảo ngược giao dịch đã khớp.

## 7. Ví dụ minh họa

### 7.1. Buy Cover Order: mua 100 cổ phiếu tại 520

Giả sử lệnh mở khớp đủ tại ₹520 và trigger là ₹515.

1. Khoảng dừng lỗ: $520-515=5$ rupee/cổ phiếu.
2. Khoản lỗ dự kiến: $100\times5=500$ rupee.
3. Tỷ lệ khoảng dừng lỗ: $5/520\times100\%\approx0{,}96\%$.

| Giá thoát thực tế | Lãi/lỗ trước phí | Ý nghĩa |
|---:|---:|---|
| 530 | +₹1.000 | Chủ động thoát tại giá thuận lợi |
| 520 | ₹0 | Hòa vốn trước phí |
| 515 | -₹500 | Khớp đúng mức stop giả định |
| 512 | -₹800 | Thoát thấp hơn dự kiến 3 điểm |

### 7.2. Sell Cover Order: bán khống 100 cổ phiếu tại 520

Giả sử thị trường cho phép mở short, lệnh mở khớp đủ và stop trigger đặt tại ₹525.

1. Lệnh mở là Sell; lệnh bảo vệ là Buy.
2. Khoản lỗ dự kiến nếu thoát ở 525: $100\times(525-520)=500$ rupee.
3. Nếu chủ động mua đóng tại 510, lãi trước phí là $100\times(520-510)=1.000$ rupee.
4. Nếu thực tế phải mua đóng ở 528, lỗ trước phí là ₹800.

```mermaid
xychart-beta
    title "So sánh P/L long và short - 100 cổ phiếu"
    x-axis "Giá thoát (INR)" [510, 515, 520, 525, 530]
    y-axis "P/L trước phí (INR)" -1000 --> 1000
    line [-1000, -500, 0, 500, 1000]
    line [1000, 500, 0, -500, -1000]
```

Đường tăng từ trái sang phải là P/L long; đường giảm là P/L short. Đây là đồ thị theo **giá thoát giả định**, không phải dự báo đường đi của giá. Hai vị thế có P/L đối dấu trước chi phí khi cùng giá mở và số lượng.

### 7.3. Market Order khớp qua hai mức giá

Sổ lệnh giả định có 300 cổ phiếu chào bán ở 100,00 và 500 cổ phiếu ở 100,20. Một Market Buy 500 cổ phiếu được khớp trong giả định không có thay đổi sổ lệnh và các lượng trên sẵn sàng khớp.

| Mức ask | Khối lượng khả dụng | Khối lượng khớp | Giá trị khớp |
|---:|---:|---:|---:|
| 100,00 | 300 | 300 | 30.000 |
| 100,20 | 500 | 200 | 20.040 |
| Tổng | 800 | 500 | 50.040 |

```mermaid
xychart-beta
    title "Khối lượng thực tế khớp theo mức giá"
    x-axis ["100.00", "100.20"]
    y-axis "Số cổ phiếu" 0 --> 400
    bar [300, 200]
```

$$
\bar P=\frac{300\times100+200\times100{,}20}{500}=100{,}08
$$

Giá bình quân cao hơn ask tốt nhất ban đầu 0,08 mỗi cổ phiếu, tức tổng chênh lệch 40 trước phí. Nếu dùng Limit Buy 100,00, phần 200 còn lại không thể khớp ở 100,20.

## 8. Thực hành

### 8.1. Thiết lập lệnh trên giấy

Giả sử một cổ phiếu có giá 250. Bạn cần mô phỏng long 80 cổ phiếu với stop cách 4 điểm và short 80 cổ phiếu với cùng khoảng stop, độc lập với nhau.

- [ ] Điền Side, Quantity, Type, Limit Price và Trigger Price cho mỗi CO, giả định mở bằng Limit.
- [ ] Xác định chiều của lệnh bảo vệ.
- [ ] Tính khoản lỗ kế hoạch trước phí.
- [ ] Tính lỗ nếu long thoát tại 244 và short thoát tại 256.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

| Trường | Long | Short |
|---|---|---|
| Side | Buy | Sell |
| Quantity | 80 | 80 |
| Type | Limit | Limit |
| Limit Price | 250 | 250 |
| Trigger Price | 246 | 254 |
| Lệnh bảo vệ | Sell | Buy |
| Lỗ nếu mở ở 250, thoát đúng stop | 320 | 320 |
| Lỗ nếu thoát ở 244 / 256 | 480 | 480 |

Cả hai trường hợp đều lỗ thêm 160 so với kế hoạch nếu khớp toàn bộ ở giá thoát bất lợi đã cho. Đây là mô phỏng, không cần gửi lệnh thật.

</details>

### 8.2. Tính giá khớp bằng Python

Offer tốt nhất là 25,00 cho 100 cổ phiếu; mức kế tiếp 25,10 có đủ lượng bán. Tính giá bình quân khi mua market 150 cổ phiếu trong giả định thanh khoản không đổi.

<details>
<summary>Xem code và lời giải</summary>

```python
from decimal import Decimal

fills = [(100, Decimal("25.00")), (50, Decimal("25.10"))]
quantity = sum(q for q, price in fills)
notional = sum(q * price for q, price in fills)
avg_price = notional / quantity
print(f"Tổng giá trị: {notional:.2f}")
print(f"Giá bình quân: {avg_price:.4f}")
```

Kết quả: tổng giá trị 3755,00; giá bình quân 25,0333. Dùng `Decimal` để biểu diễn chính xác các giá thập phân đầu vào. Mô hình này chỉ tính từ các giao dịch giả định đã khớp, không mô phỏng hàng đợi thực tế.

</details>

## 9. Những lỗi thường gặp

| Hiểu nhầm | Cách hiểu đúng |
|---|---|
| Market Order chắc chắn khớp đúng LTP | LTP là giá giao dịch gần nhất, không phải cam kết giá khớp |
| Limit chạm giá thì chắc chắn khớp đủ | Còn phụ thuộc lượng đối ứng, thứ tự ưu tiên, hiệu lực |
| CO và Limit là hai lựa chọn loại trừ nhau | CO có thể dùng Limit cho chân mở vị thế |
| Long đặt stop trên giá mở để hạn chế lỗ | Stop bảo vệ long khi giá giảm thường nằm dưới giá mở |
| Short đặt stop dưới giá mở để hạn chế lỗ | Stop bảo vệ short khi giá tăng thường nằm trên giá mở |
| Stop ở 515 chắc chắn bán ở 515 | 515 là trigger; kết quả phụ thuộc cơ chế thực thi |
| CO tự động chốt lời khi giá thuận lợi | CO minh họa không có target đi kèm |
| Gửi thêm lệnh ngược chiều luôn đóng CO đúng cách | Có thể tạo vị thế khác; dùng chức năng exit liên kết theo broker |
| Đã gửi nghĩa là đã khớp | Phải kiểm tra Order Book và Trade Book |

## 10. Giải thích bằng lời của bạn

Không nhìn lại bài, hãy giải thích: Regular và Cover khác nhau ở đâu? Vì sao stop của long thấp hơn còn stop của short cao hơn giá mở? Vì sao stop-loss không bảo đảm khoản lỗ tối đa? Hãy tự đặt một ví dụ có đủ số lượng, giá mở, trigger và hai giá thoát khác nhau.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn đặt Regular Limit Buy 100 cổ phiếu tại 520. Ask tốt nhất hiện là 522. Điều gì xảy ra nếu không có người bán ở 520 hoặc thấp hơn?

A. Lệnh khớp ngay ở 522.  
B. Lệnh chờ hoặc hết hiệu lực mà không khớp.  
C. Broker tự chuyển thành Market Order.  
D. Broker tự đặt stop-loss ở 515.

**Đáp án:** B. **Giải thích:** Limit Buy không cho phép mua cao hơn giá giới hạn. Lệnh không tự chuyển thành market hoặc tự gắn stop-loss.

### Câu 2

Một người muốn bán cổ phiếu đang sở hữu bằng Regular Market Order. Trường nào không cần nhập dưới dạng giá giới hạn?

A. Symbol.  
B. Quantity.  
C. Side.  
D. Limit Price.

**Đáp án:** D. **Giải thích:** Market Order không yêu cầu giá giới hạn; mã, chiều và số lượng vẫn cần xác định.

### Câu 3

Một Buy Cover Order mở 100 cổ phiếu tại 520 với khoảng stop-loss 5 điểm. Cấu hình nào đúng?

A. Sell stop tại 515.  
B. Buy stop tại 515.  
C. Sell stop tại 525.  
D. Buy stop tại 525.

**Đáp án:** A. **Giải thích:** Vị thế long chịu lỗ khi giá giảm; phải bán để đóng vị thế, với trigger bảo vệ ban đầu là 520 - 5 = 515.

### Câu 4

Một Sell Cover Order mở short tại 520. Người giao dịch muốn dừng lỗ khi giá tăng 5 điểm. Lệnh bảo vệ phù hợp là gì?

A. Sell stop tại 515.  
B. Sell stop tại 525.  
C. Buy stop tại 525.  
D. Buy stop tại 515.

**Đáp án:** C. **Giải thích:** Short chịu lỗ khi giá tăng, cần mua để đóng vị thế. Trigger 525 nằm phía bất lợi của giá mở 520.

### Câu 5

Một vị thế long 100 cổ phiếu mở tại 520 có stop trigger tại 515 nhưng thực tế thoát toàn bộ tại 512. Khoản lỗ trước phí là bao nhiêu?

A. 300.  
B. 800.  
C. 500.  
D. 1.200.

**Đáp án:** B. **Giải thích:** Khoản lỗ là (520 - 512) × 100 = 800. Mức 500 chỉ là lỗ kế hoạch nếu thoát đúng 515; 300 là phần lỗ vượt kế hoạch.

### Câu 6

Market Buy 500 cổ phiếu khớp 300 tại 100,00 và 200 tại 100,20. Giá bình quân là bao nhiêu?

A. 100,00.  
B. 100,10.  
C. 100,20.  
D. 100,08.

**Đáp án:** D. **Giải thích:** Giá bình quân gia quyền bằng (300 × 100 + 200 × 100,20) / 500 = 100,08; không phải trung bình cộng đơn giản của hai mức giá.

### Câu 7

Khi một lệnh Stop Limit bán có trigger 515 và limit 515 được kích hoạt nhưng chỉ có người mua ở 512, điều gì có thể xảy ra?

A. Lệnh vẫn chưa khớp vì không chấp nhận bán dưới 515.  
B. Lệnh chắc chắn khớp ở 512.  
C. Broker phải mua lại ở 515.  
D. Lệnh tự biến thành Market Order trong mọi trường hợp.

**Đáp án:** A. **Giải thích:** Stop Limit kiểm soát giá thực thi ngay cả sau kích hoạt, nên có thể không thoát được vị thế. Các phương án còn lại giả định cơ chế không có trong lệnh này.

### Câu 8

Sau khi gửi Cover Order, lệnh mở đã khớp nhưng bạn chưa chắc chân stop-loss đang hoạt động. Nơi nào cần kiểm tra trước tiên?

A. Chỉ đồ thị nến.  
B. Chỉ danh sách cổ phiếu yêu thích.  
C. Order Book, Trade Book và trạng thái lệnh bảo vệ liên quan.  
D. Chỉ giá đóng cửa hôm trước.

**Đáp án:** C. **Giải thích:** Các trang lệnh và giao dịch cho biết trạng thái thực tế. Đồ thị và Market Watch không xác nhận chân bảo vệ đã được chấp nhận.

### Câu 9

Những phát biểu nào mô tả đúng Cover Order trong bài học? (Chọn nhiều.)

A. Có lệnh mở vị thế và stop-loss bắt buộc.  
B. Tự bảo đảm chốt lời khi giá tăng.  
C. Lệnh mở có thể dùng Market hoặc Limit nếu broker hỗ trợ.  
D. Có thể dùng trên mọi thị trường và mọi sản phẩm.

**Đáp án:** A, C. **Giải thích:** CO kết hợp chân mở và chân bảo vệ. CO minh họa không tự gắn target và chỉ hỗ trợ những sản phẩm broker cho phép.

### Câu 10

Những yếu tố nào có thể khiến kết quả thực thi khác dự kiến? (Chọn nhiều.)

A. Thanh khoản thấp.  
B. Giá thay đổi nhanh.  
C. Lệnh lớn so với độ sâu sổ lệnh.  
D. Giá khớp và trigger được hiển thị bằng cùng một đơn vị tiền tệ.

**Đáp án:** A, B, C. **Giải thích:** Ba yếu tố đầu có thể làm lệnh khớp qua nhiều mức, chậm khớp hoặc không khớp. D không phải nguyên nhân tự thân của trượt giá.

### Câu 11

Phát biểu sau đúng hay sai: “Regular Order và Cover Order mô tả cấu trúc lệnh, trong khi Market và Limit mô tả cách thực thi.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Hai nhóm lựa chọn ở hai tầng khác nhau; một CO có thể chứa chân mở dạng Limit hoặc Market.

### Câu 12

Phát biểu sau đúng hay sai: “Khi giá chạm 520, mọi Limit Buy đặt ở 520 chắc chắn khớp đủ.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Cần có đủ lượng đối ứng phù hợp và còn phụ thuộc hàng đợi, hiệu lực và điều kiện thực thi.

### Câu 13

Phát biểu sau đúng hay sai: “Nếu Cover Order có stop-loss cách giá mở 5 điểm thì khoản lỗ thực tế không thể vượt quá 5 điểm mỗi cổ phiếu.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Giá kích hoạt không bảo đảm giá khớp. Gap, trượt giá hoặc thiếu thanh khoản có thể dẫn đến khoản lỗ lớn hơn.

### Câu 14

Phát biểu sau đúng hay sai: “Hủy phần chưa khớp của một Regular Order không tự động đảo ngược phần đã khớp.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Giao dịch đã thực thi vẫn tồn tại; hủy lệnh chỉ xử lý lượng còn chờ.

### Câu 15

Phát biểu sau đúng hay sai: “Trong CO minh họa, cần chủ động thoát khi muốn chốt lời nếu không có cơ chế chốt lời riêng.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** CO không tích hợp sẵn target trong cơ chế đang học. Việc thoát phải theo quy trình của broker và cần kiểm tra trạng thái chân bảo vệ.

### Câu 16

Phát biểu sau đúng hay sai: “Có thể áp dụng nguyên trạng quy trình bán khống cổ phiếu của Zerodha vào mọi tài khoản chứng khoán Việt Nam.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Quyền bán khống, loại lệnh, quy định và sản phẩm được cung cấp khác nhau giữa các thị trường và broker.

## 12. Luyện thêm

```quiz
title: Luyện thêm - Thực thi giao dịch
questions:
  - type: matching
    prompt: "Ghép thuật ngữ với chức năng phù hợp."
    pairs:
      - { left: "Market Order", right: "Ưu tiên thực thi tại giá đối ứng khả dụng" }
      - { left: "Limit Order", right: "Ràng buộc giá thực thi" }
      - { left: "Cover Order", right: "Lệnh mở kèm stop-loss bắt buộc" }
      - { left: "Trade Book", right: "Ghi nhận giao dịch thực tế đã khớp" }
  - type: ordering
    prompt: "Sắp xếp các bước mô phỏng đặt Cover Order."
    items: ["Chọn mã và chiều lệnh", "Chọn Cover và kiểu lệnh mở", "Nhập số lượng, giá và trigger phù hợp", "Rà soát và gửi lệnh", "Kiểm tra trạng thái lệnh và chân bảo vệ"]
  - type: fill_blank
    prompt: "Long mở 100 cổ phiếu ở 520, thoát đủ ở 513. Khoản lỗ trước phí là ___ rupee."
    blanks: [["700", "700.00", "700,00"]]
    explanation: "(520 - 513) × 100 = 700."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

| Điều cần nhớ | Nội dung |
|---|---|
| Regular Order | Đặt lệnh thông thường, không mặc định gắn stop-loss |
| Cover Order | Lệnh mở + stop-loss bắt buộc; không có target sẵn trong mô hình minh họa |
| Long tại 520 | Stop 515 nếu khoảng dừng lỗ là 5 điểm |
| Short tại 520 | Stop 525 nếu khoảng dừng lỗ là 5 điểm |
| Market | Ưu tiên thực thi, không bảo đảm giá |
| Limit | Kiểm soát giá, không bảo đảm khớp |
| Stop-loss | Trigger không phải giá thực thi được bảo đảm |
| Sau khi đặt lệnh | Kiểm tra lượng khớp, giá bình quân và trạng thái chân bảo vệ |

## 14. Tài liệu tham khảo

Các hướng dẫn chính thức sau đây bổ sung phần giải thích về cơ chế khớp, giới hạn sản phẩm và giao diện. Ảnh trong bài lấy từ bài giới thiệu Kite 3.0 năm 2017, không phải ảnh chụp phiên giao dịch hiện tại. Nếu ảnh nhúng không tải được, mở bài gốc tại liên kết đi kèm; URL ảnh trực tiếp được lấy từ liên kết trên trang chính thức nhưng chưa xác minh được khả năng tải ảnh độc lập trong môi trường biên soạn.

1. [Zerodha Support — What are cover orders and how to use them?](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/order/articles/what-are-cover-orders-and-how-to-use-them) — cơ chế CO và phạm vi hỗ trợ.
2. [Zerodha Support — Placing orders on Kite](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/order/articles/placing-orders-on-kite) — các trường đặt lệnh trên web và app.
3. [Zerodha Varsity — The trading terminal](https://zerodha.com/varsity/chapter/the-trading-terminal/) — Market Watch, Order Book, Trade Book và Market Depth.
4. [Zerodha Z-Connect — Kite 3.0](https://zerodha.com/z-connect/kite/kite-3-0-everything-just-got-better) — nguồn ba hình minh họa giao diện trong bài.
5. [Investor.gov — Types of Orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders) — market, limit và stop-loss.
6. [SEC / Investor.gov — Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14) — giá khớp và giới hạn thực thi.
7. [SEC / Investor.gov — Stop, Stop-Limit, and Trailing Stop Orders](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15) — sự khác biệt giữa trigger, stop market và stop limit.
8. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html) — cú pháp đồ thị; cần phiên bản Mermaid hỗ trợ `xychart-beta` để hiển thị. Dữ liệu và công thức vẫn đọc được nếu renderer chưa hỗ trợ.

## 15. Bài học tiếp theo

[Options to execute trade Part 2](./07-options-to-execute-trade-part-2.md) — tìm hiểu thêm cách kết hợp điều kiện vào lệnh, đặc biệt là cơ chế đặt mục tiêu chốt lời bên cạnh stop-loss.
