---
id: stock-bracket-order
title: "Lệnh Bracket Order, OCO và Trailing Stop Loss"
description: "Giải thích cơ chế vào lệnh, chốt lời, dừng lỗ và dời mức stop qua ví dụ giao dịch mô phỏng."
difficulty: beginner
language: vi
tags: [bracket-order, oco, trailing-stop, day-trading]
objectives:
  - Phân biệt lệnh vào vị thế, chốt lời và dừng lỗ.
  - Tính mức giá và lãi lỗ dự kiến cho vị thế mua.
  - Giải thích cách liên kết OCO xử lý hai lệnh thoát.
  - Mô phỏng trailing stop và nhận diện rủi ro khi khớp lệnh.
assessment: true
---

# Lệnh Bracket Order, OCO và Trailing Stop Loss

> [!SUMMARY] Một câu tóm tắt
> Bracket Order liên kết lệnh mở vị thế với các lệnh chốt lời và dừng lỗ, OCO giúp phối hợp hai nhánh thoát, còn Trailing Stop Loss có thể dời mức stop khi giá đi theo hướng có lợi.

## 1. Tổng quan

Khi mua cổ phiếu, nhà giao dịch có thể xác định trước mức giá mong muốn chốt lời và mức giá để kích hoạt lệnh thoát khi thị trường đi bất lợi. Bracket Order giúp gắn các lệnh thoát với lệnh vào vị thế. Nếu một nhánh thoát đã đóng vị thế, nhánh còn lại cần được hủy theo cơ chế liên kết của nền tảng.

Bài học dùng vị thế mua cổ phiếu với giá giả định tính bằng rupee Ấn Độ (INR). Các phép tính bỏ qua phí nếu không nêu khác và không phải khuyến nghị giao dịch.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể

- [ ] Giải thích vai trò của Entry, Take Profit và Stop Loss.
- [ ] Chuyển khoảng cách chốt lời và dừng lỗ thành mức giá cho vị thế mua.
- [ ] Mô tả OCO khi một lệnh thoát khớp toàn bộ.
- [ ] Tính lãi/lỗ theo giá khớp thực tế và mô phỏng Trailing Stop Loss.
- [ ] Nhận diện rủi ro trượt giá, khớp một phần và đóng vị thế cuối phiên.

## 3. Kiến thức cần chuẩn bị

| Thuật ngữ | Ý nghĩa |
|---|---|
| Long Position | Vị thế mua, có lãi trước phí khi bán cao hơn giá mua. |
| Limit Order | Lệnh giới hạn, mua ở giá giới hạn hoặc thấp hơn, bán ở giá giới hạn hoặc cao hơn. Lệnh có thể không khớp. |
| Stop Order | Lệnh có mức kích hoạt. Với stop-market, khi đủ điều kiện, lệnh trở thành lệnh thị trường. |
| Intraday | Giao dịch trong ngày. Việc đóng vị thế bắt buộc và thời điểm đóng phụ thuộc quy định áp dụng và chính sách broker. |

## 4. Thử đoán trước

1. Mua tại 465 INR và muốn chốt lời tại 470 INR. Nếu ô nhập yêu cầu khoảng cách giá, bạn cần điền bao nhiêu?
2. Sau khi bán hết ở nhánh chốt lời, vì sao lệnh dừng lỗ cần được hủy?
3. Giá tăng từ 465 lên 467 rồi giảm về 466. Với trailing stop bán đã dời lên 462, mức stop có giảm theo không?

## 5. Kiến thức cốt lõi

### 5.1. Ba thành phần của Bracket Order

Trong ví dụ vị thế mua, lệnh cha (Entry) mua 100 cổ phiếu ở 465 INR. Hai lệnh con là lệnh bán giới hạn chốt lời (Take Profit) tại 470 INR và lệnh bán dừng lỗ (Stop Loss) có mức kích hoạt 460 INR. Khi lệnh cha khớp, các lệnh con được kích hoạt theo quy tắc của broker và số lượng đã khớp.

```mermaid
flowchart TD
    E["Entry: mua 100 tại 465"] --> F{"Lệnh cha đã khớp?"}
    F -->|Chưa| W["Chờ hoặc hết hiệu lực"]
    F -->|Có| B["Kích hoạt các lệnh thoát"]
    B --> T["TP: bán giới hạn tại 470"]
    B --> S["SL: kích hoạt bán tại 460"]
    T -.->|Liên kết OCO| S
    classDef entry fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef profit fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef loss fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class E,B entry
    class T profit
    class S loss
```

Sơ đồ giả định lệnh mua khớp toàn bộ. Khi khớp một phần, số lượng lệnh con và cách xử lý phần còn lại phụ thuộc thiết lập của nền tảng.

| Thành phần | Mức giá minh họa | Vai trò |
|---|---:|---|
| Entry | 465 INR | Mở vị thế mua |
| Take Profit (TP) | 470 INR | Bán giới hạn để chốt lời |
| Stop Loss (SL) | 460 INR | Kích hoạt lệnh thoát khi giá giảm đến mức stop |

### 5.2. OCO phối hợp hai lệnh thoát

**OCO** là viết tắt của *One Cancels the Other*. Trong mô hình đơn giản, khi một lệnh thoát khớp toàn bộ, hệ thống gửi yêu cầu hủy lệnh còn lại. OCO cũng có thể được dùng cho các cặp lệnh khác ngoài một bracket.

```mermaid
flowchart TD
    A["Đang nắm 100 cổ phiếu"] --> B{"Nhánh thoát nào khớp toàn bộ?"}
    B -->|Chốt lời| C["TP bán 100"]
    B -->|Dừng lỗ| D["SL bán 100"]
    C --> E["Hủy SL"]
    D --> F["Hủy TP"]
    E --> G["Vị thế đã đóng"]
    F --> G
    classDef profit fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef loss fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class C profit
    class D loss
```

Nếu lệnh bán chốt lời đã bán hết 100 cổ phiếu mà lệnh dừng lỗ vẫn hoạt động, việc bán tiếp có thể tạo vị thế bán ngoài dự kiến hoặc bị nền tảng từ chối. Với lệnh khớp một phần, broker có thể giảm số lượng nhánh còn lại hoặc áp dụng quy tắc khác. Việc hủy và sửa lệnh có độ trễ, nên cần kiểm tra trạng thái thực tế.

### 5.3. Giá tuyệt đối và khoảng cách giá

Một số giao diện yêu cầu nhập giá TP và SL, trong khi giao diện khác cho phép nhập khoảng cách so với giá vào. Với vị thế mua, gọi $E$ là giá vào, $d_T$ là khoảng cách chốt lời và $d_S$ là khoảng cách dừng lỗ.

$$
TP = E + d_T,\qquad SL = E - d_S
$$

Với $E=465$, $d_T=5$ và $d_S=5$, ta có $TP=470$ và $SL=460$. Nếu giá khớp lệnh cha khác giá dự kiến, hãy kiểm tra nền tảng tính các mức từ giá đặt hay giá khớp.

| Trường trên giao diện | Ví dụ | Cần kiểm tra |
|---|---|---|
| Exchange | Sở giao dịch phù hợp | Đúng thị trường và sản phẩm |
| Symbol | Mã cổ phiếu cần giao dịch | Đúng mã niêm yết |
| Quantity | 100 | Số cổ phiếu |
| Entry price | 465 | Giá giới hạn mua trong ví dụ |
| Take Profit | 470 hoặc khoảng cách 5 | Đơn vị mà giao diện yêu cầu |
| Stop Loss | 460 hoặc khoảng cách 5 | Giá kích hoạt hoặc khoảng cách |
| Trailing | 1 INR mỗi cổ phiếu trong mô hình dưới đây | Kiểm tra đây là khoảng cách hay bước cập nhật |

> [!WARNING] Kiểm tra đơn vị trước khi gửi
> Nhập 5 vào ô giá tuyệt đối có thể tạo lệnh sai mức. Tên trường và cách tính khác nhau giữa các nền tảng. Hãy xem bản xem trước của lệnh nếu có.

### 5.4. Minh họa giao diện đặt lệnh

[![Màn hình IBKR hiển thị lệnh chính và các lệnh gắn kèm](https://www.interactivebrokers.com/campus/wp-content/uploads/sites/2/2021/06/advanced-order-types-1100x804.png "IBKR Campus – Advanced Order Types")](https://www.interactivebrokers.com/campus/glossary-terms/order-types-and-algos/)

*Hình 1. Giao diện Trader Workstation của Interactive Brokers. Hãy tìm lệnh chính và các lệnh chốt lời, dừng lỗ trong phần lệnh nâng cao. Số liệu trên hình khác ví dụ mô phỏng trong bài.*

[![Màn hình IBKR Mobile với lựa chọn Bracket trong phần Attached Orders](https://www.interactivebrokers.co.in/en/software/mobileandroid/resources/images/andbracket.png "IBKR Mobile – Attached Orders")](https://www.interactivebrokers.co.in/en/software/mobileandroid/trade/attached%20orders.htm)

*Hình 2. Ví dụ thiết lập Bracket trên ứng dụng di động. Các trường và bố cục có thể thay đổi theo phiên bản.*

Để tìm hiểu cách thiết lập trên một nền tảng cụ thể, xem [hướng dẫn Bracket Orders của IBKR Desktop](https://www.interactivebrokers.com/campus/trading-lessons/bracket-orders-for-ibkr-desktop/). Các hình chỉ minh họa giao diện IBKR, không phải giao diện gốc của ví dụ Sun Pharma.

### 5.5. Trailing Stop Loss

Trailing Stop Loss là lệnh dừng có mức kích hoạt được điều chỉnh khi giá đi theo hướng có lợi. Với vị thế mua và trailing stop bán theo khoảng cách cố định, khi giá lập đỉnh mới, mức stop có thể tăng. Khi giá giảm, mức stop giữ ở mức đã dời cho đến khi bị kích hoạt hoặc lệnh hết hiệu lực.

Giả sử giá vào là 465 INR, stop ban đầu là 460 INR và khoảng cách trailing là 5 INR. Trong ví dụ giá thay đổi từng điểm nguyên, mỗi đỉnh mới cao hơn 1 INR làm stop tăng 1 INR.

| Thời điểm | Giá thị trường | Stop | Diễn giải |
|---|---:|---:|---|
| T0 | 465 | 460 | Mở vị thế |
| T1 | 466 | 461 | Giá lập đỉnh mới |
| T2 | 467 | 462 | Giá tiếp tục lập đỉnh |
| T3 | 466 | 462 | Giá giảm, stop giữ nguyên |
| T4 | 462 | 462 | Điều kiện kích hoạt stop xảy ra |

Mô hình khoảng cách cố định đơn giản dùng đỉnh giá quan sát được $H_t$ kể từ lúc bắt đầu và khoảng cách $d$.

$$
H_t = \max(E,P_0,\ldots,P_t),\qquad SL_t = H_t-d
$$

Công thức giả định stop ban đầu bằng $E-d$ và được cập nhật liên tục theo đỉnh giá. Một số nền tảng dùng phần trăm, bước cập nhật hoặc điều kiện kích hoạt khác.

```mermaid
xychart-beta
    title "Giá và trailing stop trong ví dụ"
    x-axis [T0, T1, T2, T3, T4]
    y-axis "INR mỗi cổ phiếu" 459 --> 471
    line [465, 466, 467, 466, 462]
    line [460, 461, 462, 462, 462]
    line [470, 470, 470, 470, 470]
```

Ba đường lần lượt biểu diễn giá thị trường, mức trailing stop và mục tiêu 470 INR. Ở T4, giá chạm mức stop theo giả định của mô hình. Đồ thị không thể hiện giá khớp thực tế.

## 6. Giải thích chi tiết

### 6.1. Nếu giá chưa chạm TP hoặc SL

Nếu chưa có nhánh nào khớp, vị thế có thể tiếp tục mở. Với một số sản phẩm giao dịch trong ngày, broker có thể tự đóng vị thế trước giờ kết thúc phiên. Khoảng 10–15 phút là tình huống minh họa, không phải thời hạn áp dụng chung.

Giả sử vị thế mua tại 465 INR được đóng tại giá khớp 467 INR. Khi đó lãi trước phí là 2 INR mỗi cổ phiếu. Sau khi đóng, cần kiểm tra các lệnh thoát còn mở và quy tắc hủy của broker. Lệnh hết hiệu lực cũng có thể để lại vị thế đang mở.

### 6.2. Stop cố định và trailing stop

| Tiêu chí | Stop cố định | Trailing stop bán cho vị thế mua |
|---|---|---|
| Khi giá tăng | Giữ mức ban đầu | Có thể dời lên theo quy tắc trailing |
| Khi giá giảm | Giữ mức ban đầu | Giữ mức đã dời trong mô hình này |
| Điểm mạnh | Dễ xác định mức kích hoạt ban đầu | Có thể giảm phần lợi nhuận chưa thực hiện bị trả lại |
| Hạn chế | Có thể trả lại phần lớn lãi chưa thực hiện | Dao động ngắn có thể kích hoạt thoát sớm |

Trailing stop có thể vẫn nằm dưới giá mua. Ví dụ, stop dời từ 460 lên 462 nhưng vị thế mua tại 465 vẫn lỗ nếu bán tại 462.

### 6.3. Giá kích hoạt và giá khớp

Stop-market chuyển thành lệnh thị trường khi đạt điều kiện kích hoạt. Nếu thị trường giảm nhanh từ 461 xuống 458, lệnh có stop 460 có thể khớp ở mức thấp hơn 460. Stop-limit sau khi kích hoạt trở thành lệnh giới hạn, vì vậy có thể không khớp nếu giá không đáp ứng giới hạn.

> [!WARNING] Tự động hóa không bảo đảm mức lỗ tối đa
> Giá stop không phải giá bán được bảo đảm. Thanh khoản, khoảng trống giá, phí, khớp một phần và độ trễ hủy lệnh đều có thể làm kết quả khác dự kiến. Hãy kiểm tra quy tắc kích hoạt và thời hạn lệnh của broker.

## 7. Ví dụ minh họa

### 7.1. Tính lãi/lỗ với 100 cổ phiếu

Giả sử mua đủ 100 cổ phiếu tại 465 INR mỗi cổ phiếu. Giá trị mua danh nghĩa là $100\times465=46\,500$ INR.

Với $Q$ là số cổ phiếu, $E$ là giá mua bình quân, $X$ là giá bán bình quân và $C$ là tổng chi phí giao dịch, lãi/lỗ của vị thế mua đã đóng toàn bộ là

$$
\begin{aligned}
PnL_{\text{trước phí}} &= Q(X-E)\\
PnL_{\text{sau phí}} &= Q(X-E)-C
\end{aligned}
$$

| Kịch bản | Giá bán giả định | Lãi/lỗ trước phí |
|---|---:|---:|
| Chốt lời tại TP | 470 | +500 INR |
| Dừng lỗ tại SL | 460 | −500 INR |
| Đóng cuối phiên | 467 | +200 INR |
| Trailing stop khớp tại 462 | 462 | −300 INR |
| Stop-market trượt giá | 458 | −700 INR |

Tỷ lệ lợi nhuận/rủi ro dự kiến theo các mức đặt là $(470-465)/(465-460)=1$, tức 1:1 trước phí. Đây là tỷ lệ khoảng giá dự kiến, không phải xác suất thắng hay giới hạn lỗ được bảo đảm.

```mermaid
xychart-beta
    title "Lãi/lỗ trước phí theo giá bán giả định"
    x-axis [458, 460, 462, 465, 467, 470]
    y-axis "PnL (INR)" -800 --> 600
    bar [-700, -500, -300, 0, 200, 500]
```

### 7.2. Vẽ đồ thị bằng Python

Đoạn mã tạo hai đồ thị từ dữ liệu mô phỏng. Đồ thị đầu minh họa giá và trailing stop theo thời gian, đồ thị sau so sánh lãi/lỗ theo giá bán. Cài Matplotlib bằng lệnh pip install matplotlib nếu môi trường chưa có thư viện.

```python
import matplotlib.pyplot as plt

prices = [465, 466, 467, 466, 462]
stops = [460, 461, 462, 462, 462]
exit_prices = [458, 460, 462, 465, 467, 470]
pnl = [100 * (price - 465) for price in exit_prices]

fig, (ax_price, ax_pnl) = plt.subplots(
    1, 2, figsize=(12, 4.5), layout="constrained"
)
steps = range(len(prices))
ax_price.plot(steps, prices, "o-", color="#2563eb", label="Market price")
ax_price.step(steps, stops, where="post", linestyle="--",
              color="#dc2626", label="Trailing stop")
ax_price.axhline(470, color="#16a34a", linestyle=":", label="Take profit")
ax_price.set(xticks=list(steps), xticklabels=[f"T{i}" for i in steps],
             ylabel="INR per share", title="Price and trailing stop",
             ylim=(458, 472))
ax_price.grid(alpha=0.2)
ax_price.legend()

colors = ["#dc2626" if value < 0 else "#16a34a" for value in pnl]
bars = ax_pnl.bar([str(p) for p in exit_prices], pnl, color=colors)
ax_pnl.bar_label(bars, padding=3)
ax_pnl.axhline(0, color="#64748b", linewidth=1)
ax_pnl.set(xlabel="Exit price (INR)", ylabel="PnL (INR)",
           title="Gross PnL for 100 shares", ylim=(-850, 650))
ax_pnl.grid(axis="y", alpha=0.2)
ax_pnl.set_axisbelow(True)
plt.show()
```

Đường stop chỉ tăng trong chuỗi ví dụ. Cột lãi/lỗ được tính từ giá bán giả định, chưa trừ chi phí. Đồ thị không dự báo diễn biến giá.

## 8. Thực hành

Giả sử mua 200 cổ phiếu tại 120 INR, khoảng cách TP là 8 INR, khoảng cách SL là 4 INR và khoảng cách trailing là 4 INR. Giá lần lượt đạt 121, 123 rồi giảm về 119.

- [ ] Tính TP và SL ban đầu.
- [ ] Tính lãi tại TP và lỗ tại SL nếu khớp đúng mức giá đặt.
- [ ] Tính trailing stop khi giá đạt 123.
- [ ] Tính lãi/lỗ nếu lệnh thoát khớp toàn bộ tại 119.
- [ ] Nêu cách xử lý nhánh TP theo mô hình OCO khi nhánh stop đã khớp toàn bộ.

<details>
<summary>Xem lời giải sau khi tự làm</summary>

1. $TP=120+8=128$ INR và $SL=120-4=116$ INR.
2. Lãi dự kiến $200\times8=1\,600$ INR. Lỗ dự kiến $200\times4=800$ INR.
3. Đỉnh mới là 123, nên trailing stop bằng $123-4=119$ INR.
4. Nếu bán đủ 200 cổ phiếu tại 119, lãi/lỗ trước phí bằng $200\times(119-120)=-200$ INR.
5. Khi nhánh stop đã khớp toàn bộ, hệ thống hủy nhánh TP theo mô hình OCO giả định.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khoảng cách với giá tuyệt đối.** Đọc nhãn và đơn vị của trường nhập trước khi gửi.
- **Cho rằng giá chạm là chắc chắn khớp.** Lệnh giới hạn còn phụ thuộc thanh khoản và thứ tự ưu tiên.
- **Xem stop là giá bán được bảo đảm.** Phân biệt điều kiện kích hoạt với giá thực hiện.
- **Cho rằng trailing stop luôn chốt lời.** So sánh mức stop đã dời với giá mua và chi phí.
- **Mặc định mọi broker đều đóng vị thế cuối phiên.** Kiểm tra loại sản phẩm, thời hạn và chính sách đóng vị thế.
- **Bỏ qua khớp một phần.** Theo dõi số lượng còn lại và trạng thái hai nhánh thoát.

## 10. Giải thích bằng lời của bạn

- Bracket Order giúp phối hợp các lệnh như thế nào?
- Vì sao một lệnh stop có thể khớp ở giá thấp hơn mức kích hoạt?
- Hãy tự tạo một ví dụ giá tăng rồi giảm, ghi lại đỉnh và mức trailing stop ở từng thời điểm.

## 11. Câu hỏi ôn tập

### Câu 1

Bracket Order cho vị thế mua trong ví dụ gồm những lệnh nào?

A. Một lệnh mua và hai lệnh bán thoát vị thế  
B. Ba lệnh mua độc lập  
C. Một lệnh bán và hai lệnh mua để mở vị thế  
D. Chỉ một lệnh dừng lỗ

**Đáp án:** A. **Giải thích:** Lệnh mua mở vị thế, hai lệnh bán lần lượt phục vụ chốt lời và dừng lỗ.

### Câu 2

Mua tại 465 INR, khoảng cách TP là 5 INR. Mức TP là bao nhiêu?

A. 460  
B. 465  
C. 470  
D. 5

**Đáp án:** C. **Giải thích:** Với vị thế mua, $TP=465+5=470$. Số 5 là khoảng cách.

### Câu 3

TP đã bán hết 100 cổ phiếu trong bracket. Theo mô hình OCO đơn giản, SL được xử lý thế nào?

A. Tăng gấp đôi số lượng  
B. Gửi yêu cầu hủy  
C. Chuyển thành lệnh mua  
D. Giữ nguyên để bán thêm 100 cổ phiếu

**Đáp án:** B. **Giải thích:** Vị thế đã đóng nên cần hủy nhánh bán còn lại để tránh giao dịch ngoài dự kiến.

### Câu 4

Mua 100 cổ phiếu tại 465 INR và bán tại 467 INR. Lãi trước phí là bao nhiêu?

A. 500 INR  
B. 467 INR  
C. 2 INR  
D. 200 INR

**Đáp án:** D. **Giải thích:** $100\times(467-465)=200$ INR. Mức 2 INR là lãi mỗi cổ phiếu.

### Câu 5

Giá vào 465, stop ban đầu 460 và khoảng cách trailing 5. Giá đạt 467 rồi giảm về 466. Stop là bao nhiêu?

A. 462  
B. 461  
C. 460  
D. 466

**Đáp án:** A. **Giải thích:** Đỉnh là 467 nên stop bằng $467-5=462$ và giữ nguyên khi giá giảm.

### Câu 6

Stop-market bán có mức kích hoạt 460, thị trường nhảy xuống 458. Điều gì có thể xảy ra?

A. Luôn bán đúng 460  
B. Lệnh chắc chắn không kích hoạt  
C. Có thể bán gần 458 hoặc một giá thanh khoản khác  
D. Lệnh tự trở thành lệnh chốt lời

**Đáp án:** C. **Giải thích:** Giá khớp phụ thuộc thanh khoản khi lệnh thị trường được thực hiện.

### Câu 7

Vì sao trailing stop có thể khiến vị thế đóng sớm?

A. Stop luôn giảm khi giá giảm  
B. Dao động ngắn có thể chạm stop đã dời  
C. TP luôn bị hủy ngay khi mở vị thế  
D. Trailing stop không có điều kiện kích hoạt

**Đáp án:** B. **Giải thích:** Một nhịp điều chỉnh có thể chạm stop trước khi giá tăng trở lại.

### Câu 8

Mua tại 100, TP 110 và SL 95. Tỷ lệ lợi nhuận/rủi ro dự kiến trước phí là bao nhiêu?

A. 1:1  
B. 1:2  
C. 10:1  
D. 2:1

**Đáp án:** D. **Giải thích:** Khoảng lời là 10 và khoảng lỗ là 5, nên tỷ lệ bằng $10/5=2$.

### Câu 9

Bracket Order luôn tự đóng vị thế trước giờ đóng cửa 15 phút ở mọi broker. Đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Việc tự đóng và thời điểm đóng phụ thuộc sản phẩm, quy định và chính sách broker.

### Câu 10

Trong mô hình trailing stop bán của bài, stop giữ nguyên khi giá giảm mà chưa chạm stop. Đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Mức stop bám theo đỉnh giá và không hạ xuống trong mô hình này.

### Câu 11

Mua tại 465 và trailing stop đã tăng lên 462 thì vị thế chắc chắn có lãi. Đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Nếu bán tại 462, vị thế vẫn lỗ 3 INR mỗi cổ phiếu trước phí.

### Câu 12

Lệnh mua giới hạn tại 465 có thể chưa khớp toàn bộ dù có giao dịch ở 465. Đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Khối lượng đối ứng và thứ tự ưu tiên có thể khiến lệnh chỉ khớp một phần hoặc chưa khớp.

## 12. Luyện thêm

```quiz
title: Luyện tập Bracket Order
questions:
  - type: fill_blank
    prompt: "Mua 100 cổ phiếu tại 465 và bán tại 470. Lãi trước phí là ___ INR."
    blanks: [["500"]]
    explanation: "100 × (470 − 465) = 500."
  - type: ordering
    prompt: "Sắp xếp quy trình giả định khi TP khớp toàn bộ."
    items: ["Gửi lệnh bracket", "Lệnh cha khớp", "Các nhánh thoát hoạt động", "TP khớp toàn bộ", "SL bị hủy"]
  - type: matching
    prompt: "Ghép thuật ngữ với chức năng."
    pairs:
      - { left: "Entry", right: "Mở vị thế" }
      - { left: "Take Profit", right: "Chốt lời" }
      - { left: "Stop Loss", right: "Kích hoạt thoát khi giá bất lợi" }
      - { left: "OCO", right: "Phối hợp hủy nhánh còn lại" }
```

## 13. Tóm tắt kiến thức

Bracket Order liên kết lệnh vào với hai nhánh thoát. OCO phối hợp các nhánh để giảm nguy cơ thoát vượt vị thế khi một nhánh đã khớp. Trailing stop dời mức kích hoạt theo hướng có lợi theo quy tắc đã thiết lập.

Trong ví dụ 465–470–460, lãi/lỗ dự kiến khi khớp đúng các mức là ±500 INR cho 100 cổ phiếu trước phí. Kết quả thực tế phụ thuộc giá khớp, chi phí và quy tắc thực thi của nền tảng.

## 14. Tài liệu tham khảo

1. [Interactive Brokers — Bracket Order](https://www.interactivebrokers.com/en/trading/ordertypes.php?menu=B) — cấu trúc lệnh cha và hai lệnh con.
2. [IBKR Campus — Bracket Orders for IBKR Desktop](https://www.interactivebrokers.com/campus/trading-lessons/bracket-orders-for-ibkr-desktop/) — hướng dẫn thiết lập trên Desktop.
3. [Interactive Brokers — Partial Fill for a Bracket Order](https://www.interactivebrokers.com/support/faq/content/partial-fill-bracket-order-handled-75318290) — cách xử lý khớp một phần trên TWS.
4. [Investor.gov — Stop, Stop-Limit, and Trailing Stop Orders](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15) — cơ chế kích hoạt và rủi ro giá khớp.
5. [Interactive Brokers — Order Types and Algos](https://www.interactivebrokers.com/en/trading/ordertypes.php) — tra cứu thêm các loại lệnh, gồm trailing và OCA.

> [!NOTE] Đọc đồ thị
> Các đồ thị dùng dữ liệu mô phỏng. Nếu trình đọc chưa hỗ trợ Mermaid xychart-beta, bạn có thể dùng đoạn Python ở mục 7.2 để xem đồ thị.

