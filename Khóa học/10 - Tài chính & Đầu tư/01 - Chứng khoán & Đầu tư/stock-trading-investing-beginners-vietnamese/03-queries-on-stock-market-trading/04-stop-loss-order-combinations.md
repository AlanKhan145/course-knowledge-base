---
id: stock-beginners-s03-l019
title: "Lệnh dừng lỗ và cách kết hợp (Stop Loss Order Combinations)"
description: "Giải thích cơ chế kích hoạt stop order, phân biệt stop-market và stop-limit, tính khoản lỗ dự kiến và phân tích rủi ro khi giá biến động mạnh."
order: 4
duration: 4
difficulty: beginner
language: vi
tags: [stop-loss, stop-order, stop-market, stop-limit, quan-tri-rui-ro]
objectives:
  - Mô tả vai trò của mức kích hoạt stop.
  - Phân biệt stop-market và stop-limit.
  - Đọc ví dụ lệnh bảo vệ vị thế và tính mức lỗ dự kiến trước chi phí.
  - Nêu giới hạn của lệnh dừng trong thị trường biến động hoặc gap giá.
prerequisites:
  - "Bài trước: Lệnh thị trường và lệnh giới hạn"
assessment: true
source: "Udemy 696616 — Stop Loss Order Combinations"
---

# Lệnh dừng lỗ và cách kết hợp (Stop Loss Order Combinations)

> [!SUMMARY] Một câu tóm tắt
> Stop-loss giúp tự động kích hoạt lệnh thoát vị thế khi giá đạt một ngưỡng định trước. Stop-market ưu tiên khả năng khớp lệnh; stop-limit kiểm soát giá chấp nhận nhưng có thể không khớp. Không loại nào bảo đảm khoản lỗ tối đa.

## 1. Tổng quan

Giả sử bạn mua 100 cổ phiếu ở mức 20 USD/cổ phiếu. Bạn không muốn tiếp tục giữ vị thế nếu giá giảm xuống 18 USD, nhưng cũng không thể theo dõi thị trường liên tục. Làm thế nào để hệ thống tự gửi lệnh bán khi điều kiện đó xảy ra?

**Lệnh dừng lỗ (Stop-loss order)** là một công cụ giúp thực hiện kế hoạch thoát vị thế đã đặt ra. Thay vì bán ngay, bạn xác định trước một mức giá kích hoạt. Khi thị trường đáp ứng điều kiện, lệnh sẽ chuyển sang một loại lệnh thực thi.

Điều quan trọng là hiểu sự khác biệt giữa **kích hoạt lệnh** và **khớp lệnh**. Giá có thể chạm hoặc vượt qua mức dừng mà giao dịch vẫn chưa hoàn tất, hoặc hoàn tất ở một mức giá khác xa dự kiến.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Phân biệt stop price, limit price và execution price.
- [ ] Mô tả quá trình từ khi đặt stop đến khi lệnh được kích hoạt và thực hiện.
- [ ] So sánh stop-market và stop-limit trong thị trường bình thường và khi gap giá.
- [ ] Tính khoản lỗ danh nghĩa, tỷ lệ lỗ và phần lỗ tăng thêm do trượt giá.
- [ ] Giải thích vì sao lệnh dừng không bảo đảm khoản lỗ tối đa.

## 3. Kiến thức cần chuẩn bị

- Bài trước: [Lệnh thị trường và lệnh giới hạn](./03-market-order-limit-order.md).
- **Market order:** lệnh mua/bán theo giá tốt nhất có thể thực hiện tại thời điểm đó; không ấn định giá khớp.
- **Limit order:** lệnh chỉ được thực hiện tại giá giới hạn hoặc tốt hơn; có thể không khớp.
- **Long position (vị thế mua):** nắm giữ cổ phiếu với kỳ vọng giá tăng; khi giá giảm, giá trị vị thế giảm.

## 4. Thử đoán trước

1. Mua cổ phiếu ở 20 USD và đặt stop bán ở 18 USD. Nếu giá nhảy thẳng xuống 17,80 USD, có chắc bán được ở 18 USD không?
2. Nếu không chấp nhận bán dưới 17,90 USD, loại lệnh nào đáp ứng điều kiện về giá?
3. Nếu lệnh chưa khớp, khoản lỗ của vị thế có thể tiếp tục tăng không?

Hãy giữ câu trả lời của bạn và đối chiếu với các tình huống dưới đây.

## 5. Kiến thức cốt lõi

### 5.1. Lệnh dừng lỗ hoạt động như thế nào?

**Stop price (giá kích hoạt)** là ngưỡng dùng để xác định khi nào lệnh dừng được kích hoạt. Đối với một lệnh bán bảo vệ vị thế mua, mức stop thường nằm dưới giá thị trường hiện tại. Trong ví dụ đơn giản lấy giá giao dịch gần nhất làm tiêu chí, điều kiện kích hoạt là giá giao dịch nhỏ hơn hoặc bằng stop price.

Khi điều kiện chưa xảy ra, lệnh dừng ở trạng thái chờ. Khi điều kiện xảy ra, hệ thống chuyển lệnh thành market order hoặc limit order tùy loại đã chọn. Sau đó lệnh mới có thể được thực hiện theo quy tắc khớp lệnh.

```mermaid
flowchart TD
    A["Đang nắm giữ cổ phiếu"] --> B["Đặt lệnh bán dừng và stop price"]
    B --> C{"Đạt điều kiện kích hoạt?"}
    C -->|"Chưa"| D["Tiếp tục chờ khi lệnh còn hiệu lực"]
    D --> C
    C -->|"Đạt"| E["Kích hoạt lệnh"]
    E --> F["Stop-market: gửi market order"]
    E --> G["Stop-limit: gửi limit order"]
    F --> H["Tìm thanh khoản để bán"]
    G --> I["Chỉ bán tại limit hoặc cao hơn"]
    H --> J["Có thể khớp toàn bộ, một phần hoặc chưa khớp"]
    I --> K["Có thể khớp toàn bộ, một phần hoặc chưa khớp"]
    classDef neutral fill:#E8F0FE,stroke:#4067AD,color:#16345D;
    classDef trigger fill:#FFF1D6,stroke:#B7791F,color:#704400;
    classDef market fill:#E4F6EC,stroke:#26855B,color:#145336;
    classDef limit fill:#F2EAFE,stroke:#8055B4,color:#482579;
    class A,B,D neutral;
    class C,E trigger;
    class F,H,J market;
    class G,I,K limit;
```

*Sơ đồ 1 — Vòng đời của lệnh dừng. Hai loại lệnh có cùng bước kích hoạt nhưng khác nhau ở cách thực thi.*

| Thuật ngữ | Ý nghĩa | Ví dụ |
|---|---|---|
| Entry price | Giá mua ban đầu | 20 USD |
| Stop price | Giá dùng để kích hoạt lệnh | 18 USD |
| Limit price | Giá bán tối thiểu chấp nhận đối với sell stop-limit | 17,90 USD |
| Execution price / Fill price | Giá giao dịch thực tế khi lệnh được khớp | 17,80 USD với stop-market, giả định |
| Slippage | Chênh lệch giữa giá thực hiện và mức giá tham chiếu kỳ vọng | Khớp thấp hơn stop 0,20 USD |

### 5.2. Stop-market: kết hợp stop và market order

**Stop-market** là lệnh có điều kiện kích hoạt, sau đó chuyển thành lệnh thị trường. Với vị thế mua, khi điều kiện bán dừng được đáp ứng, hệ thống gửi market order bán số cổ phiếu đã chỉ định.

Loại lệnh này không đặt giá bán tối thiểu. Nếu bên mua có đủ thanh khoản gần mức stop, giá thực hiện có thể gần mức đó. Nếu thị trường giảm mạnh, giá khớp có thể thấp hơn đáng kể.

```mermaid
sequenceDiagram
    autonumber
    participant U as Nhà đầu tư
    participant B as Broker / hệ thống
    participant M as Thị trường
    U->>B: Sell stop-market, 100 CP, stop 18 USD
    M-->>B: Giá giao dịch đạt 18 USD hoặc thấp hơn
    B->>M: Gửi market order bán 100 CP
    M-->>B: Ví dụ khớp đủ tại 17,80 USD
    B-->>U: Báo giao dịch đã khớp
    Note over B,M: Giá khớp không bị cố định tại 18 USD
```

*Sơ đồ 2 — Stop-market trong một tình huống giả định khớp đủ 100 cổ phiếu.*

### 5.3. Stop-limit: kết hợp stop và limit order

**Stop-limit** sử dụng hai tham số: stop price xác định thời điểm kích hoạt và limit price xác định điều kiện giá thực hiện. Với lệnh bán dừng giới hạn, giá limit thường bằng hoặc thấp hơn giá stop, tùy quy tắc của broker.

Ví dụ: stop 18 USD, limit 17,90 USD. Khi điều kiện kích hoạt xảy ra, lệnh trở thành lệnh bán giới hạn tại 17,90 USD. Nếu có khớp, giá bán không được thấp hơn 17,90 USD. Nếu giá mua khả dụng chỉ còn 17,80 USD, lệnh không thể bán ở mức đó.

```mermaid
flowchart TD
    A["Sell stop-limit: stop 18; limit 17,90 USD"] --> B{"Giá kích hoạt ≤ 18 USD?"}
    B -->|"Không"| C["Chờ kích hoạt"]
    B -->|"Có"| D["Gửi sell limit tại 17,90 USD"]
    D --> E{"Có bên mua từ 17,90 USD trở lên và đến lượt khớp?"}
    E -->|"Có"| F["Khớp phần có thanh khoản tại 17,90 USD hoặc cao hơn"]
    E -->|"Không"| G["Chưa khớp: vị thế còn mở"]
    G --> H["Chờ cơ hội khớp nếu lệnh còn hiệu lực"]
    H --> E
    classDef pending fill:#FFF1D6,stroke:#B7791F,color:#704400;
    classDef success fill:#E4F6EC,stroke:#26855B,color:#145336;
    classDef risk fill:#FDE9E7,stroke:#C34B45,color:#872923;
    class B,C,E,H pending;
    class F success;
    class G risk;
```

*Sơ đồ 3 — Điều kiện kích hoạt và điều kiện khớp của stop-limit là hai bước độc lập. Phần chưa khớp có thể tiếp tục chờ, hết hạn hoặc bị hủy theo quy tắc áp dụng.*

### 5.4. So sánh hai loại lệnh

| Tiêu chí | Stop-market | Stop-limit |
|---|---|---|
| Tham số giá | Stop price | Stop price và limit price |
| Sau kích hoạt | Market order | Limit order |
| Ưu tiên | Khả năng thực hiện | Điều kiện giá thực hiện |
| Giá bán tối thiểu | Không ấn định bằng limit | Có, nếu lệnh được khớp |
| Khi giá giảm nhanh | Có thể bán thấp hơn stop | Có thể chưa khớp |
| Rủi ro nổi bật | Trượt giá | Vị thế không được đóng hoặc chỉ đóng một phần |
| Bảo đảm khoản lỗ tối đa? | Không | Không |

> [!TIP] Cách ghi nhớ
> Stop là điều kiện **khi nào** gửi lệnh; market hoặc limit là cách **thực hiện** lệnh sau khi được kích hoạt.

### 5.5. Nhận diện stop trên biểu đồ giao dịch

![Biểu đồ thinkorswim minh họa sell stop nằm dưới giá thị trường và buy stop nằm trên giá thị trường](https://educationcontent.schwab.com/sites/g/files/eyrktu1071/files/3%20Order%20Types2b.png?imwidth=3840 "Vị trí buy stop và sell stop trên biểu đồ giá")

*Hình 1 — Biểu đồ minh họa của Charles Schwab/thinkorswim. [Xem bài viết chứa hình gốc](https://www.schwab.com/learn/story/3-order-types-market-limit-and-stop-orders).* 

Khi đang nắm giữ cổ phiếu, hãy tập trung vào đường sell stop nằm dưới giá hiện tại. Đường này biểu diễn ngưỡng kích hoạt, không phải một giao dịch đã hoàn tất. Buy stop nằm phía trên giá hiện tại trong cách sử dụng thông thường; bài này tập trung vào sell stop bảo vệ vị thế mua.

## 6. Giải thích chi tiết

### 6.1. Tình huống giá giảm bình thường

Giả sử giá lần lượt đi từ 20 xuống 19,40; 18,70; 18; 17,95 rồi 18,10 USD. Stop đặt ở 18 USD; limit (nếu dùng stop-limit) ở 17,90 USD.

```mermaid
xychart-beta
    title "Giá giảm từ từ và chạm stop"
    x-axis ["T1", "T2", "T3", "T4", "T5", "T6"]
    y-axis "USD/cổ phiếu" 17.5 --> 20.5
    line [20, 19.4, 18.7, 18, 17.95, 18.1]
    line [18, 18, 18, 18, 18, 18]
    line [17.9, 17.9, 17.9, 17.9, 17.9, 17.9]
```

*Đồ thị 1 — Dữ liệu giả định: chuỗi giá biến động; đường ngang trên là stop 18; đường ngang dưới là limit 17,90. T4 là thời điểm giá chạm stop.*

| Thời điểm | Giá (USD) | Diễn giải |
|---|---:|---|
| T1 | 20,00 | Mở vị thế |
| T2 | 19,40 | Chưa kích hoạt |
| T3 | 18,70 | Chưa kích hoạt |
| T4 | 18,00 | Kích hoạt |
| T5 | 17,95 | Mức giá có thể đáp ứng điều kiện limit nếu có bên mua |
| T6 | 18,10 | Giá hồi nhẹ |

Trong kịch bản này cả hai loại lệnh đều có khả năng khớp. Dù vậy, các mức giá trên đồ thị không tự chứng minh có đủ thanh khoản hoặc lệnh đã đến lượt khớp.

### 6.2. Gap giá: thị trường nhảy qua ngưỡng dừng

**Gap giá (price gap)** là khoảng giá bị bỏ qua khi thị trường chuyển từ một mức giao dịch sang mức khác mà không có giao dịch tại các mức ở giữa. Ví dụ: sau khi phiên đóng cửa ở 18,40 USD, một thông tin bất lợi xuất hiện và phiên sau mở cửa tại 17,80 USD.

```mermaid
xychart-beta
    title "Gap down qua cả stop và limit"
    x-axis ["T1", "T2", "Đóng cửa", "Mở cửa", "T5", "T6"]
    y-axis "USD/cổ phiếu" 17 --> 20.5
    line [20, 19.1, 18.4, 17.8, 17.5, 17.3]
    line [18, 18, 18, 18, 18, 18]
    line [17.9, 17.9, 17.9, 17.9, 17.9, 17.9]
```

*Đồ thị 2 — Dữ liệu giả định. Đường giá nhảy từ 18,40 xuống 17,80; hai đường ngang lần lượt là stop 18 và limit 17,90. Đoạn nối giữa hai phiên chỉ nối các điểm dữ liệu, không hàm ý có giao dịch ở các giá trung gian.*

```mermaid
flowchart LR
    A["Đóng cửa: 18,40 USD"] --> B["Ngoài giờ: không có giao dịch trong ví dụ"]
    B --> C["Mở cửa: 17,80 USD"]
    C --> D["Đã vượt qua cả stop 18 và limit 17,90"]
    D --> E["Stop-market: giả định khớp 17,80"]
    D --> F["Stop-limit: không bán tại 17,80"]
    classDef risk fill:#FDE9E7,stroke:#C34B45,color:#872923;
    classDef market fill:#E4F6EC,stroke:#26855B,color:#145336;
    class C,D,F risk;
    class E market;
```

![Biểu đồ thinkorswim cho thấy cổ phiếu gap xuống từ trên 34 USD tới khoảng 32 USD, vượt qua mức stop](https://educationcontent.schwab.com/sites/g/files/eyrktu1071/files/3%20Order%20Types3.png?imwidth=3840 "Ví dụ gap down và giá thực hiện thấp hơn stop")

*Hình 2 — Charles Schwab/thinkorswim: một tình huống giá giảm qua mức dừng. [Xem hình trong bài viết gốc](https://www.schwab.com/learn/story/3-order-types-market-limit-and-stop-orders).* 

Đối với stop-market, khi hệ thống kích hoạt lệnh trong phiên được hỗ trợ, giá khớp có thể là 17,80 USD hoặc một mức khác. Đối với stop-limit, nếu không có bên mua ở 17,90 USD trở lên, lệnh vẫn không khớp. Nếu giá không hồi, vị thế có thể tiếp tục mất giá.

### 6.3. Giá hồi phục sau khi stop-limit được kích hoạt

```mermaid
xychart-beta
    title "Giá hồi lại vùng có thể khớp stop-limit"
    x-axis ["T1", "T2", "T3", "T4", "T5", "T6"]
    y-axis "USD/cổ phiếu" 17 --> 19.5
    line [19.2, 18.4, 17.8, 17.4, 17.9, 18.2]
    line [18, 18, 18, 18, 18, 18]
    line [17.9, 17.9, 17.9, 17.9, 17.9, 17.9]
```

*Đồ thị 3 — Giá giảm dưới limit tại T3–T4 và quay lại limit tại T5. Đường ngang trên: stop; đường ngang dưới: limit.*

Nếu lệnh vẫn còn hiệu lực, việc giá hồi lên 17,90 USD hoặc cao hơn có thể tạo cơ hội khớp lệnh giới hạn đã kích hoạt. Không cần kích hoạt lại stop. Tuy nhiên, cơ hội khớp không đồng nghĩa với chắc chắn khớp đủ: còn phụ thuộc bên mua, khối lượng và thứ tự ưu tiên.

### 6.4. Thanh khoản, trượt giá và khớp một phần

Giả sử sau khi stop-market được kích hoạt, sổ lệnh có các mức mua sau (đơn giản hóa):

| Giá mua (Bid) | Khối lượng có thể mua |
|---:|---:|
| 17,95 USD | 40 CP |
| 17,85 USD | 35 CP |
| 17,75 USD | 25 CP |

Nếu lệnh bán 100 CP lần lượt khớp hết tại ba mức này, giá bán bình quân là:

$$
\bar P = \frac{40\times17.95+35\times17.85+25\times17.75}{100}=17.865\text{ USD}
$$

Mức lỗ trước chi phí khi mua tại 20 USD là 213,50 USD. Nếu thay bằng stop-limit với limit 17,90 USD, chỉ 40 CP tại mức 17,95 USD đủ điều kiện trong sổ lệnh giả định này; 60 CP còn lại có thể phải chờ. Sổ lệnh thật có thể thay đổi trước khi lệnh đến nơi.

### 6.5. Những giới hạn cần biết

- **Tiêu chí kích hoạt:** tùy broker, có thể căn cứ vào giao dịch gần nhất hoặc báo giá; không nên mặc định chỉ dựa vào một cây nến trên biểu đồ.
- **Thời hạn và phiên giao dịch:** kiểm tra lệnh có hiệu lực đến khi nào, có hỗ trợ kích hoạt ngoài giờ không và xử lý ra sao khi thị trường ngừng giao dịch.
- **Biến động ngắn hạn:** stop có thể bị kích hoạt trong một nhịp giảm thoáng qua rồi giá phục hồi.
- **Phí và thuế:** khoản lỗ ròng có thể khác khoản lỗ chỉ tính từ chênh lệch giá.

> [!WARNING] Stop-loss không phải bảo hiểm cho khoản lỗ
> Không dùng stop price như một cam kết về giá khớp hay khoản lỗ tối đa. Stop-market có thể trượt giá hoặc chậm thực hiện; stop-limit có thể không khớp hoặc chỉ khớp một phần.

Các quy tắc trên được minh họa theo mô hình lệnh cổ phiếu phổ biến trong tài liệu [SEC/Investor.gov](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15) và [FINRA](https://syndication.finra.org/content/understanding-order-types-can-save-time-and-money). Tên lệnh và khả năng hỗ trợ ở từng công ty chứng khoán, kể cả tại Việt Nam, cần kiểm tra riêng.

## 7. Ví dụ minh họa

### 7.1. Công thức tính lỗ cho vị thế mua

Ký hiệu:

| Ký hiệu | Ý nghĩa |
|---|---|
| $Q$ | Số cổ phiếu |
| $P_e$ | Giá mua ban đầu |
| $P_s$ | Stop price |
| $P_f$ | Giá khớp bán thực tế (hoặc giá bán bình quân nếu khớp đủ) |

Khoản lỗ danh nghĩa dự kiến nếu bán đúng stop, giả sử $P_s<P_e$:

$$
L_{\text{dự kiến}}=Q(P_e-P_s)
$$

Khoản lỗ giá thực tế khi đã bán hết với $P_f<P_e$:

$$
L_{\text{thực tế}}=Q(P_e-P_f)
$$

Tỷ lệ lỗ dự kiến trên vốn mua ban đầu:

$$
r=\frac{P_e-P_s}{P_e}\times100\%
$$

Phần lỗ tăng thêm khi giá bán thực tế thấp hơn stop:

$$
\Delta L=Q(P_s-P_f)
$$

Các phép tính chưa bao gồm phí, thuế và chi phí khác. Nếu chưa bán hết, cần phân biệt lỗ đã thực hiện của phần đã bán và lỗ chưa thực hiện của phần còn giữ.

### 7.2. Ví dụ chính: 100 cổ phiếu mua ở 20 USD

| Thông số | Giá trị |
|---|---:|
| Số cổ phiếu | 100 |
| Giá mua | 20 USD |
| Tổng vốn mua | 2.000 USD |
| Stop price | 18 USD |
| Limit price (nếu dùng stop-limit) | 17,90 USD |

**Bước 1 — Tính khoản lỗ dự kiến nếu bán đúng stop:**

$$
L=100(20-18)=200\text{ USD}
$$

$$
r=\frac{20-18}{20}\times100\%=10\%
$$

**Bước 2 — Giả sử stop-market khớp toàn bộ ở 17,80 USD:**

$$
L=100(20-17.8)=220\text{ USD}
$$

Khoản lỗ lớn hơn dự kiến 20 USD, tương ứng tỷ lệ lỗ 11% vốn mua ban đầu.

**Bước 3 — Giả sử dùng stop-limit 18/17,90 USD:**

Nếu giá mua khả dụng xuống 17,80 USD và không có bên mua đáp ứng limit, lệnh chưa khớp. Khoản lỗ theo giá thị trường lúc đó là 220 USD nhưng chưa được thực hiện, giả sử chưa bán cổ phiếu nào.

Nếu giá sau đó hồi phục và toàn bộ lệnh được khớp tại 17,90 USD, khoản lỗ giá thực hiện là 210 USD. Đây là kết quả có điều kiện, không phải mức lỗ được bảo đảm.

```mermaid
xychart-beta
    title "Khoản lỗ trong các kịch bản khớp đủ 100 CP"
    x-axis ["Bán tại stop", "Stop-limit tại limit", "Stop-market trượt giá"]
    y-axis "Khoản lỗ (USD)" 0 --> 250
    bar [200, 210, 220]
```

*Đồ thị 4 — Ba kịch bản bán hết giả định, lần lượt tại 18; 17,90; 17,80 USD. Cột stop-limit chỉ áp dụng nếu lệnh đã khớp toàn bộ tại limit.*

### 7.3. Ví dụ bằng VND

Mua 100 cổ phiếu giá 50.000 đồng/CP, stop 47.000 đồng/CP, limit 46.800 đồng/CP (nếu dùng stop-limit).

| Kịch bản | Khoản lỗ trước chi phí | Trạng thái giả định |
|---|---:|---|
| Bán đủ tại 47.000 | 300.000 đồng | Đã đóng vị thế |
| Stop-market bán đủ tại 46.500 | 350.000 đồng | Đã đóng vị thế |
| Stop-limit bán đủ tại 46.800 | 320.000 đồng | Đã đóng vị thế nếu có khớp |
| Stop-limit chưa khớp, thị giá 46.500 | 350.000 đồng chưa thực hiện | Vẫn giữ 100 CP |

Tỷ lệ lỗ dự kiến tại stop là 6%. Khi stop-market thực tế khớp ở 46.500 đồng, tỷ lệ lỗ là 7%. Số liệu chỉ phục vụ học cách tính, không phải thiết lập giao dịch đề xuất cho thị trường Việt Nam.

## 8. Thực hành

**Bài tự làm 1 — Tính khoản lỗ.** Mua 80 CP ở 120 đơn vị tiền/CP. Stop bán 114, limit 113. Giả sử giá giảm đến 112 và stop-market khớp đủ tại 112.

- [ ] Tính tổng vốn mua và khoản lỗ danh nghĩa tại stop.
- [ ] Tính tỷ lệ lỗ dự kiến.
- [ ] Tính khoản lỗ thực tế của stop-market và phần lỗ tăng thêm.
- [ ] Giải thích trạng thái stop-limit nếu không có giá mua từ 113 trở lên.

<details>
<summary>Xem lời giải bài 1 sau khi đã tự làm</summary>

- Vốn mua: $80\times120=9.600$ đơn vị tiền.
- Lỗ dự kiến: $80(120-114)=480$, tức 5% vốn mua.
- Lỗ thực tế nếu khớp đủ ở 112: $80(120-112)=640$.
- Lỗ tăng thêm: $640-480=160$.
- Stop-limit đã kích hoạt nhưng chưa khớp; nếu chưa bán được cổ phiếu nào, vị thế 80 CP vẫn mở.

</details>

**Bài tự làm 2 — Đọc trạng thái lệnh.** Sell stop-limit có stop 18 USD, limit 17,90 USD. Giá giao dịch lần lượt: 19 → 18,20 → 17,80 → 17,50 → 18,10 USD. Giả sử tiêu chí kích hoạt là giá giao dịch gần nhất và lệnh không hết hạn trong thời gian quan sát.

- [ ] Tìm điểm đầu tiên làm lệnh kích hoạt.
- [ ] Xác định hai điểm giá dưới limit sau khi kích hoạt.
- [ ] Nêu điều kiện để lệnh có thể khớp ở điểm cuối.

<details>
<summary>Xem lời giải bài 2</summary>

Lệnh kích hoạt ở 17,80 USD, vì giá đã thấp hơn 18 USD. Mức 17,80 và 17,50 đều thấp hơn limit. Khi giá giao dịch lên 18,10 USD, lệnh có thể khớp nếu có bên mua tại 17,90 USD trở lên, có thanh khoản và đến lượt khớp; không chắc chắn chỉ vì giá giao dịch cuối đã hồi.

</details>

## 9. Những lỗi thường gặp

| Lỗi nhận thức | Vì sao sai? | Cách phân biệt |
|---|---|---|
| Stop 18 nghĩa là chắc chắn bán ở 18 | Stop là ngưỡng kích hoạt | Đọc riêng trường stop và fill |
| Stop-market bảo đảm thoát ngay | Thị trường có thể thiếu thanh khoản hoặc ngừng giao dịch | Ưu tiên khả năng thực hiện không phải bảo đảm tuyệt đối |
| Stop-limit 17,90 bảo đảm lỗ tối đa 210 USD | Chỉ bảo vệ giá của phần đã khớp | Theo dõi khối lượng còn giữ |
| Giá chạm limit nghĩa là đã khớp đủ | Có thể thiếu khối lượng hoặc chưa đến lượt | Kiểm tra trạng thái lệnh và khối lượng khớp |
| Chỉ cần giá chạm đúng stop | Giá có thể nhảy qua ngưỡng | Kiểm tra điều kiện kích hoạt theo broker |
| Bỏ qua phí và thuế | Lỗ ròng có thể khác lỗ giá | Tách chi phí giao dịch khỏi chênh lệch giá |

## 10. Giải thích bằng lời của bạn

Không nhìn lại bài, hãy ghi câu trả lời vào phần ghi chú cá nhân:

- Stop price là gì? Tại sao nó không phải execution price?
- Stop-market và stop-limit mỗi loại chấp nhận đánh đổi điều gì?
- Tự đặt một ví dụ gồm số cổ phiếu, giá mua, giá stop và tính khoản lỗ dự kiến.
- Nếu giá gap xuống dưới limit, trạng thái vị thế có thể ra sao?
- Bạn còn cần kiểm tra những thông tin nào trong tài liệu của broker?

## 11. Câu hỏi ôn tập

### Câu 1

Sell stop-market chuyển thành loại lệnh nào khi điều kiện kích hoạt xảy ra?

A. Market order bán  
B. Limit order bán đúng stop  
C. Lệnh mua thị trường  
D. Lệnh tự hủy

**Đáp án:** A. **Giải thích:** Stop-market gửi market order cùng chiều giao dịch. B là nhầm với stop-limit; C sai chiều; D không phải cơ chế kích hoạt thông thường.

### Câu 2

Sell stop-limit có stop 18 USD, limit 17,90 USD. Giá nào sau đây không được phép dùng để khớp lệnh bán đã kích hoạt?

A. 18,10 USD  
B. 17,80 USD  
C. 17,90 USD  
D. 18,00 USD

**Đáp án:** B. **Giải thích:** 17,80 thấp hơn giá bán tối thiểu 17,90. A, C và D đều đáp ứng điều kiện giá nhưng vẫn cần thanh khoản để khớp.

### Câu 3

Mua 100 CP ở 20 USD và đặt stop 18 USD. Khoản lỗ dự kiến nếu bán hết đúng stop, chưa tính phí, là bao nhiêu?

A. 20 USD  
B. 180 USD  
C. 200 USD  
D. 2.000 USD

**Đáp án:** C. **Giải thích:** Lỗ bằng 100 × (20 − 18) = 200 USD. A và B tính sai chênh lệch/khối lượng; D là vốn mua ban đầu.

### Câu 4

Giá đóng cửa là 18,40 USD, phiên sau mở ở 17,80 USD. Stop-market bán với stop 18 USD được kích hoạt, giả sử khớp đủ tại 17,80 USD. Với 100 CP mua ở 20 USD, lỗ tăng thêm so với dự kiến tại stop là bao nhiêu?

A. 200 USD  
B. 220 USD  
C. 10 USD  
D. 20 USD

**Đáp án:** D. **Giải thích:** Phần lỗ tăng thêm bằng 100 × (18 − 17,80) = 20 USD. A là lỗ dự kiến, B là lỗ thực tế, C không đúng chênh lệch.

### Câu 5

Sell stop-limit 18/17,90 USD đã kích hoạt. Không có bên mua từ 17,90 USD trở lên. Điều gì xảy ra với phần lệnh chưa khớp?

A. Tự động chuyển thành market order  
B. Được bảo đảm bán ở 17,90 USD  
C. Chưa khớp, có thể tiếp tục chờ nếu còn hiệu lực  
D. Không còn rủi ro giá vì stop đã kích hoạt

**Đáp án:** C. **Giải thích:** Limit không cho phép bán dưới ngưỡng; không tự chuyển thành market theo cơ chế thông thường. A, B, D bỏ qua điều kiện giá và rủi ro của vị thế chưa đóng.

### Câu 6

Những yếu tố nào có thể khiến khoản lỗ ròng của giao dịch lớn hơn ước tính đơn giản tại stop? (chọn nhiều)

A. Gap xuống dưới stop  
B. Thanh khoản mỏng làm giá khớp thấp hơn dự kiến  
C. Phí và thuế giao dịch  
D. Stop price luôn cố định giá khớp

**Đáp án:** A, B, C. **Giải thích:** Gap và thanh khoản ảnh hưởng giá thực hiện; phí, thuế ảnh hưởng kết quả ròng. D sai vì stop không ấn định giá khớp.

### Câu 7

Phát biểu sau đúng hay sai: “Sell stop-market có thể được kích hoạt dù giá nhảy từ trên xuống dưới stop mà không giao dịch đúng tại mức stop, nếu quy tắc kích hoạt của broker cho phép.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Với tiêu chí giá giao dịch bằng hoặc thấp hơn stop, giá có thể vượt qua ngưỡng mà không cần chạm đúng mức đó.

### Câu 8

Phát biểu sau đúng hay sai: “Stop-limit bảo đảm đóng toàn bộ vị thế ngay khi giá chạm stop.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Kích hoạt mới chuyển lệnh thành limit order; lệnh có thể chưa khớp hoặc chỉ khớp một phần.

### Câu 9

Phát biểu sau đúng hay sai: “Nếu sell stop-limit có giá giới hạn 17,90 USD và lệnh được khớp, phần đã khớp không được bán dưới 17,90 USD.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Limit là giá bán tối thiểu cho mỗi phần thực hiện của lệnh. Điều này không bảo đảm khớp hết hoặc giới hạn lỗ của phần chưa bán.

### Câu 10

Phát biểu sau đúng hay sai: “Mọi broker đều sử dụng giá giao dịch gần nhất để kích hoạt stop.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Tiêu chí kích hoạt có thể khác nhau, ví dụ giá giao dịch hoặc báo giá theo chính sách áp dụng.

### Câu 11

Một lệnh bán 100 CP đã kích hoạt, chỉ có 40 CP khớp ở 17,95 USD, 60 CP chưa bán. Nhà đầu tư còn chịu rủi ro biến động giá của bao nhiêu cổ phiếu trong vị thế đó?

A. 0 CP  
B. 40 CP  
C. 60 CP  
D. 100 CP

**Đáp án:** C. **Giải thích:** 100 − 40 = 60 CP chưa bán, vẫn chịu biến động giá. A, B, D đều không phản ánh khối lượng còn lại.

### Câu 12

Một sell stop-limit đã kích hoạt với limit 17,90 USD. Giá giao dịch hồi từ 17,50 lên 18,10 USD. Có thể kết luận gì?

A. Lệnh có cơ hội khớp nếu còn hiệu lực và có đủ điều kiện khớp  
B. Lệnh chắc chắn đã bán hết  
C. Lệnh phải kích hoạt stop lại mới được khớp  
D. Lệnh bắt buộc khớp ở 17,50 USD

**Đáp án:** A. **Giải thích:** Limit order đã kích hoạt có thể khớp tại limit hoặc tốt hơn. B không xét thanh khoản; C nhầm trạng thái; D vi phạm giá limit.

## 12. Luyện thêm

Các bài dưới đây sử dụng cú pháp quiz YAML nội tuyến của CourseFlow, không cần tạo file quiz riêng.

```quiz
title: Luyện tập nâng cao — Stop-loss
questions:
  - type: fill_blank
    prompt: "Mua 200 cổ phiếu ở 15 USD, bán đủ tại stop 14 USD. Khoản lỗ trước phí là ___ USD."
    blanks: [["200", "200 USD"]]
    explanation: "200 × (15 − 14) = 200 USD."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp các bước của một sell stop-market đã khớp thành công."
    items: ["Đặt stop price", "Giá đáp ứng điều kiện stop", "Gửi market order bán", "Khớp lệnh và nhận giá thực hiện"]
  - type: matching
    prompt: "Ghép thuật ngữ với ý nghĩa tương ứng."
    pairs:
      - { left: "Stop price", right: "Ngưỡng kích hoạt" }
      - { left: "Sell limit price", right: "Giá bán tối thiểu chấp nhận" }
      - { left: "Execution price", right: "Giá khớp thực tế" }
      - { left: "Gap down", right: "Giá nhảy xuống và bỏ qua các mức trung gian" }
      - { left: "Slippage", right: "Chênh lệch giữa giá thực hiện và giá tham chiếu kỳ vọng" }
```

## 13. Tóm tắt kiến thức

```mermaid
flowchart TD
    A["STOP-LOSS ORDER"] --> B["Stop price: ngưỡng kích hoạt"]
    A --> C["Hai cách thực hiện"]
    C --> D["Stop-market"]
    C --> E["Stop-limit"]
    D --> F["Ưu tiên khớp; rủi ro trượt giá"]
    E --> G["Giới hạn giá; rủi ro không khớp"]
    A --> H["Rủi ro còn lại"]
    H --> I["Gap giá, thanh khoản, biến động, chi phí"]
    classDef root fill:#DCEBFD,stroke:#4067AD,color:#16345D;
    classDef market fill:#E4F6EC,stroke:#26855B,color:#145336;
    classDef limit fill:#F2EAFE,stroke:#8055B4,color:#482579;
    classDef risk fill:#FDE9E7,stroke:#C34B45,color:#872923;
    class A,B,C root;
    class D,F market;
    class E,G limit;
    class H,I risk;
```

*Sơ đồ 5 — Hệ thống hóa các khái niệm và rủi ro cần nhớ.*

- Stop price xác định điều kiện kích hoạt, không phải giá khớp được bảo đảm.
- Stop-market chuyển sang market order; stop-limit chuyển sang limit order.
- Lỗ dự kiến của vị thế mua nếu bán đúng stop: $Q(P_e-P_s)$.
- Stop-limit chỉ bảo vệ mức giá thực hiện của phần khớp, không bảo đảm thoát vị thế.
- Kiểm tra tiêu chí kích hoạt, phiên giao dịch, thời hạn lệnh, thanh khoản và chi phí trước khi diễn giải kết quả.

## 14. Tài liệu tham khảo

1. Udemy 696616 — Stop Loss Order Combinations: nội dung bài học và tình huống 100 cổ phiếu giá 20 USD, stop 18 USD.
2. SEC / Investor.gov — [Stop, Stop-Limit, and Trailing Stop Orders](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15): cơ chế kích hoạt, tiêu chí giá và giới hạn thực hiện.
3. SEC / Investor.gov — [Types of Orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders): phân biệt market, limit và stop.
4. FINRA — [Understanding Order Types Can Save Time and Money](https://syndication.finra.org/content/understanding-order-types-can-save-time-and-money): biến động, rủi ro khớp lệnh.
5. Charles Schwab — [3 Order Types: Market, Limit, and Stop Orders](https://www.schwab.com/learn/story/3-order-types-market-limit-and-stop-orders): hình minh họa thinkorswim và gap giá; Hình 1–2 trong bài dẫn trực tiếp đến ảnh tại trang này.
6. Charles Schwab — [Help Protect Your Position Using Stop Orders](https://www.schwab.com/learn/story/help-protect-your-position-using-stop-orders): điều kiện thực hiện của sell stop-limit.
7. Mermaid — [XY Chart](https://mermaid.js.org/syntax/xyChart.html): cú pháp đồ thị nội tuyến dùng trong bài.

> [!NOTE] Ghi chú hiển thị
> Các sơ đồ và đồ thị sử dụng Mermaid; đồ thị cần renderer hỗ trợ `xychart-beta`. Bảng và mô tả đi kèm giúp đọc số liệu nếu renderer chưa hỗ trợ. Hình 1–2 là ảnh bên ngoài được dẫn từ trang nguồn, cần kết nối mạng và có thể không hiển thị nếu máy chủ ảnh chặn nhúng hoặc thay đổi URL; khi đó mở bài viết chứa hình gốc. Các giá và đồ thị tự dựng trong bài là dữ liệu giả định, không phải lịch sử giá hay khuyến nghị giao dịch.

## 15. Bài học tiếp theo

[Quiz giao dịch chứng khoán 1](./05-quiz-stock-market-trading-quiz-1.md) — tự kiểm tra bid–offer, market order, limit order và cơ chế lệnh dừng trước khi học thao tác trên nền tảng giao dịch.
