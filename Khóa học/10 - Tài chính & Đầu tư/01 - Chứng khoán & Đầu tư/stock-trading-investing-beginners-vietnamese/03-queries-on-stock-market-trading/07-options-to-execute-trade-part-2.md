---
id: stock-bracket-order
title: "Lệnh Bracket Order, OCO và Trailing Stop Loss"
description: "Giải thích cơ chế tự động chốt lời, cắt lỗ và dời mức dừng lỗ trong giao dịch."
difficulty: beginner
language: vi
tags: [bracket-order, oco, trailing-stop, day-trading]
objectives:
  - Phân biệt ba thành phần của Bracket Order.
  - Tính lợi nhuận và khoản lỗ dự kiến.
  - Giải thích cơ chế OCO và Trailing Stop Loss.
assessment: true
---

# Lệnh Bracket Order, OCO và Trailing Stop Loss

> [!SUMMARY] Một câu tóm tắt
> Bracket Order liên kết lệnh vào vị thế với hai lệnh thoát: chốt lời và cắt lỗ; OCO giúp hủy nhánh còn lại khi một nhánh thoát được thực hiện.

## 1. Tổng quan

Trong giao dịch, quyết định mua chỉ là bước đầu. Nhà giao dịch còn cần xác định khi nào thoát vị thế nếu giá tăng hoặc giảm. Bracket Order giúp thiết lập trước cả ba quyết định, thay vì phải liên tục gửi lệnh thủ công. Các ví dụ trong bài là mô phỏng, không phải dữ liệu giá hiện tại hay khuyến nghị mua bán cổ phiếu.

## 2. Mục tiêu học tập

- [ ] Giải thích Entry, Take Profit và Stop Loss.
- [ ] Chuyển khoảng cách giá thành mức giá tuyệt đối.
- [ ] Mô tả quan hệ OCO.
- [ ] Tính lãi/lỗ trước chi phí.
- [ ] Mô phỏng Trailing Stop Loss và nhận diện giới hạn thực thi.

## 3. Kiến thức cần chuẩn bị

- Limit Order: lệnh giới hạn giá, không bảo đảm khớp.
- Stop Order: lệnh được kích hoạt khi đạt điều kiện giá.
- Long Position: vị thế mua, có lợi khi giá tăng.
- Intraday: giao dịch trong ngày; quy tắc đóng vị thế phụ thuộc broker.

## 4. Thử đoán trước

1. Mua tại 465, muốn chốt lời tại 470: cần nhập 470 hay 5 vào ô khoảng cách mục tiêu?
2. Khi lệnh chốt lời khớp toàn bộ, vì sao cần hủy lệnh cắt lỗ?
3. Nếu giá tăng rồi giảm, mức trailing stop có giảm theo không?

## 5. Kiến thức cốt lõi

### 5.1. Cấu trúc Bracket Order

Bracket Order gồm lệnh cha (parent order) mở vị thế và hai lệnh con (child orders) đóng vị thế. Với vị thế mua, hai lệnh con đều là lệnh bán: một lệnh giới hạn chốt lời phía trên giá vào, một lệnh stop phía dưới giá vào.

```mermaid
flowchart TD
    E["Entry: Mua 100 cổ phiếu tại 465"] --> F{"Lệnh mua khớp?"}
    F -- Chưa --> W["Chờ hoặc hết hiệu lực"]
    F -- Có --> T["Take Profit: Bán tại 470"]
    F -- Có --> S["Stop Loss: Kích hoạt tại 460"]
    T -. "Liên kết OCO" .- S
    classDef entry fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef profit fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef loss fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class E entry
    class T profit
    class S loss
```

Hai nhánh thoát được kích hoạt theo quy tắc của broker sau khi lệnh cha khớp. Sơ đồ giả định lệnh cha khớp toàn bộ.

| Thành phần | Giá (INR/cổ phiếu) | Vai trò |
|---|---:|---|
| Entry | 465 | Mở vị thế mua |
| Take Profit (TP) | 470 | Chốt lời |
| Stop Loss (SL) | 460 | Kích hoạt thoát khi giá giảm |

### 5.2. OCO — One Cancels the Other

OCO là cơ chế liên kết hai lệnh để khi một lệnh được thực hiện theo điều kiện của hệ thống, lệnh còn lại bị hủy hoặc điều chỉnh. Bracket Order thường sử dụng OCO cho hai lệnh thoát, nhưng OCO không nhất thiết có lệnh vào vị thế đi kèm.

```mermaid
flowchart TD
    A["Đang nắm 100 cổ phiếu"] --> B{"Nhánh nào thực hiện trước?"}
    B --> C["TP khớp toàn bộ"]
    B --> D["SL kích hoạt và khớp toàn bộ"]
    C --> E["Hủy SL"]
    D --> F["Hủy TP"]
    E --> G["Vị thế đã đóng"]
    F --> G
```

Nếu đã bán hết cổ phiếu ở nhánh TP mà SL vẫn tồn tại, lệnh SL có thể tạo giao dịch bán ngoài dự kiến. Cần kiểm tra cách broker xử lý khớp một phần và thời điểm hủy nhánh còn lại.

### 5.3. Thiết lập lệnh trên giao diện broker

| Trường | Giá trị minh họa | Ý nghĩa |
|---|---|---|
| Exchange | Sở giao dịch phù hợp | Nơi thực thi |
| Security type | Equity | Cổ phiếu |
| Symbol | Sun Pharma | Mã chứng khoán cần chọn |
| Quantity | 100 | Số lượng cổ phiếu |
| Entry price | 465 | Giá mua giới hạn giả định |
| Square off sell | 5 | Khoảng cách chốt lời |
| Stop loss sell | 5 | Khoảng cách cắt lỗ |
| Trailing stop loss | 1 (tùy chọn) | Bước dời stop trong ví dụ |

Với giao diện sử dụng khoảng cách tính từ giá vào $E$, khoảng cách mục tiêu $d_T$ và khoảng cách dừng lỗ $d_S$:

$$
TP=E+d_T,\qquad SL=E-d_S
$$

Thay số: $TP=465+5=470$ và $SL=465-5=460$.

> [!WARNING] Không nhầm giá tuyệt đối với khoảng cách
> Một số nền tảng yêu cầu nhập trực tiếp 470 và 460, thay vì 5 và 5. Cần đọc nhãn và đơn vị của từng trường. Giá chạm 465 cũng không bảo đảm lệnh mua giới hạn khớp toàn bộ.

[Ảnh giao diện và sơ đồ Bracket Order của Interactive Brokers](https://www.interactivebrokers.com/campus/?p=224128) — giao diện tham khảo của broker khác, không phải ảnh giao diện gốc của bài giảng.

### 5.4. Trailing Stop Loss — dừng lỗ động

Trailing Stop Loss tự điều chỉnh mức dừng lỗ theo hướng có lợi cho vị thế. Trong ví dụ này, khoảng cách dừng lỗ ban đầu là 5 INR, còn bước dời là 1 INR. Mỗi khi giá đạt thêm một mức cao mới cách mốc cập nhật trước đó 1 INR, stop tăng thêm 1 INR. Khi giá giảm, stop giữ nguyên.

| Diễn biến | Giá | Stop hiện tại |
|---|---:|---:|
| Mở vị thế | 465 | 460 |
| Tăng 1 điểm | 466 | 461 |
| Tăng thêm 1 điểm | 467 | 462 |
| Giảm nhẹ | 466 | 462 |
| Giảm đến stop | 462 | 462 (kích hoạt) |

Với mô hình bước dời $s=1$, giá cao nhất kể từ lúc vào lệnh $H_t$, stop ban đầu $SL_0$:

$$
SL_t=SL_0+s\left\lfloor\frac{H_t-E}{s}\right\rfloor
$$

Công thức giả định giá cao nhất bao gồm giá vào lệnh và stop tăng đúng theo bước đã mô tả. Các broker có thể sử dụng khoảng cách trailing, tỷ lệ phần trăm hoặc quy tắc cập nhật khác.

```mermaid
xychart-beta
    title "Trailing Stop Loss — giá và mức dừng lỗ"
    x-axis [T0, T1, T2, T3, T4]
    y-axis "INR/cổ phiếu" 459 --> 471
    line [465, 466, 467, 466, 462]
    line [460, 461, 462, 462, 462]
    line [470, 470, 470, 470, 470]
```

Đường thứ nhất là giá thị trường, đường thứ hai là trailing stop, đường thứ ba là mục tiêu TP. Stop không hạ xuống khi giá giảm. Tại T4, điều kiện stop xảy ra.

## 6. Giải thích chi tiết

### 6.1. Nếu không chạm TP hoặc SL trước cuối phiên

Trong ví dụ giao dịch intraday, broker có thể tự đóng vị thế trước giờ đóng cửa khoảng 10–15 phút. Nếu giá thoát thực tế là 467, vị thế mua tại 465 sẽ có lãi 2 INR mỗi cổ phiếu. Đây là chính sách của broker trong ví dụ, không phải quy tắc chung của Bracket Order. Một số lệnh có thể tồn tại qua nhiều phiên; thời hạn và cơ chế auto square-off cần được xác minh.

### 6.2. Stop cố định và trailing stop

| Tiêu chí | Stop cố định | Trailing stop |
|---|---|---|
| Mức stop | Không tự thay đổi | Dời theo hướng có lợi |
| Khi giá đảo chiều | Giữ mức ban đầu | Giữ mức đã dời |
| Ưu điểm | Cho giá nhiều không gian dao động | Có thể giảm phần lợi nhuận bị trả lại |
| Hạn chế | Có thể mất lợi nhuận chưa thực hiện | Có thể thoát sớm khi giá nhiễu |

Trailing stop không luôn tốt hơn stop cố định. Nếu thị trường dao động mạnh, mức stop đã dời có thể bị kích hoạt trước khi giá tiếp tục đi đúng hướng. Đây là đánh đổi về cơ chế, không phải khuyến nghị lựa chọn chiến lược.

> [!WARNING] Tự động hóa không đồng nghĩa bảo đảm an toàn
> Stop-market có thể trượt giá; stop-limit có thể không khớp. Khớp một phần, mất kết nối, thanh khoản thấp và quy tắc hủy lệnh có thể khiến kết quả khác mô phỏng. Việc chạm TP cũng không bảo đảm khớp toàn bộ.

## 7. Ví dụ minh họa

### 7.1. Tính lãi/lỗ với 100 cổ phiếu Sun Pharma

Vốn danh nghĩa: $100\times465=46.500$ INR.

Với số lượng $Q$, giá vào $E$, giá thoát thực tế $X$ và tổng chi phí $C$:

$$
PnL_{gross}=Q(X-E)
$$

$$
PnL_{net}=Q(X-E)-C
$$

| Kịch bản | Giá thoát giả định | Lãi/lỗ trước phí |
|---|---:|---:|
| TP khớp | 470 | +500 INR |
| SL khớp | 460 | -500 INR |
| Auto square-off | 467 | +200 INR |
| Trailing stop khớp | 462 | -300 INR |
| Stop bị trượt giá | 458 | -700 INR |

Tỷ lệ lợi nhuận/rủi ro dự kiến là $(470-465)/(465-460)=1$, tức 1:1 trước chi phí. Đây không phải tỷ lệ thắng hay mức lỗ tối đa được bảo đảm.

```mermaid
xychart-beta
    title "Lãi/lỗ trước phí theo giá thoát"
    x-axis [458, 460, 462, 465, 467, 470]
    y-axis "PnL (INR)" -800 --> 600
    bar [-700, -500, -300, 0, 200, 500]
```

### 7.2. Vẽ đồ thị giá bằng Python

Đoạn code dưới đây tạo ba kịch bản giả định, không sử dụng dữ liệu thị trường thật. Cần cài matplotlib (`pip install matplotlib`).

```python
import matplotlib.pyplot as plt

scenarios = {
    "Take profit": [465, 466, 468, 467, 470],
    "Stop loss": [465, 464, 466, 463, 460],
    "Trailing stop": [465, 466, 467, 466, 462],
}
fig, ax = plt.subplots(figsize=(10, 5), layout="constrained")
for name, prices in scenarios.items():
    ax.plot(range(len(prices)), prices, marker="o", label=name)
ax.step(range(5), [460, 461, 462, 462, 462], where="post",
        linestyle="--", label="Trailing SL")
for level, label in [(470, "TP"), (465, "Entry"), (460, "Fixed SL")]:
    ax.axhline(level, linestyle=":", color="gray")
    ax.text(4.05, level, label, va="center")
ax.set(xlabel="Time step", ylabel="Price (INR)",
       title="Bracket order: three simulated paths", xlim=(-0.2, 4.7))
ax.grid(alpha=0.2)
ax.legend(loc="upper left", bbox_to_anchor=(1.02, 1))
plt.show()
```

## 8. Thực hành

Mua giả định 200 cổ phiếu tại 120 INR, mục tiêu cách giá vào 8 INR, stop cách 4 INR, bước trailing là 1 INR. Giá lần lượt đạt 121, 123 rồi giảm về 119.

- [ ] Tính TP và SL ban đầu.
- [ ] Tính lãi/lỗ dự kiến tại TP và SL ban đầu.
- [ ] Tính trailing stop khi giá đạt 123.
- [ ] Xác định kết quả nếu stop khớp tại 119.

<details>
<summary>Xem lời giải sau khi tự làm</summary>

TP = 128; SL = 116. Lãi dự kiến = 200 × 8 = 1.600 INR; lỗ dự kiến = 200 × 4 = 800 INR. Khi giá đạt 123, trailing stop tăng lên 119. Nếu khớp tại 119, lỗ trước phí là 200 × (119 − 120) = −200 INR. Nhánh TP được hủy theo cơ chế OCO giả định.

</details>

## 9. Những lỗi thường gặp

- **Nhập sai đơn vị:** nhầm khoảng cách 5 với mức giá 470.
- **Coi stop là giá khớp chắc chắn:** stop chỉ là điều kiện kích hoạt.
- **Cho rằng trailing stop luôn tạo lợi nhuận:** stop đã dời vẫn có thể nằm dưới giá vào.
- **Cho rằng mọi bracket đều tự đóng cuối phiên:** phụ thuộc loại sản phẩm và broker.
- **Bỏ qua phí và khớp một phần:** kết quả thực tế có thể khác phép tính lý tưởng.

## 10. Giải thích bằng lời của bạn

- Bracket Order giải quyết vấn đề gì?
- Vì sao hai lệnh thoát cần liên kết OCO?
- Vì sao trailing stop không giảm khi giá giảm trong vị thế mua?
- Tạo một ví dụ mà stop được kích hoạt nhưng giá khớp thấp hơn dự kiến.

## 11. Câu hỏi ôn tập

### Câu 1

Bracket Order cho vị thế mua thường gồm những thành phần nào?

A. Entry buy, take-profit sell và stop-loss sell
B. Ba lệnh mua độc lập
C. Hai lệnh market buy
D. Chỉ một lệnh stop

**Đáp án:** A. **Giải thích:** Một lệnh mở vị thế và hai nhánh bán để thoát vị thế; các lựa chọn khác thiếu hoặc sai chức năng.

### Câu 2

Mua tại 465, nhập khoảng cách TP bằng 5. Mục tiêu là bao nhiêu?

A. 460
B. 465
C. 470
D. 5

**Đáp án:** C. **Giải thích:** Vị thế mua có mục tiêu phía trên giá vào: 465 + 5 = 470.

### Câu 3

Khi TP đã khớp toàn bộ, nhánh SL trong OCO thông thường được xử lý thế nào?

A. Tăng gấp đôi số lượng
B. Hủy
C. Chuyển thành lệnh mua
D. Giữ nguyên vô thời hạn

**Đáp án:** B. **Giải thích:** Hủy nhánh còn lại giúp tránh bán vượt vị thế đã đóng.

### Câu 4

Mua 100 cổ phiếu tại 465, bán tại 467. Lãi trước phí là bao nhiêu?

A. 500 INR
B. 467 INR
C. 2 INR
D. 200 INR

**Đáp án:** D. **Giải thích:** 100 × (467 − 465) = 200 INR; 2 INR chỉ là lãi mỗi cổ phiếu.

### Câu 5

Stop ban đầu 460, giá vào 465, bước trailing 1. Giá đạt 467 rồi giảm về 466. Stop là bao nhiêu?

A. 462
B. 461
C. 460
D. 466

**Đáp án:** A. **Giải thích:** Stop tăng hai điểm khi giá đạt đỉnh 467 và không giảm khi giá quay về 466.

### Câu 6

Điều gì có thể xảy ra nếu stop-market ở 460 gặp khoảng trống giá xuống 458?

A. Luôn khớp 460
B. Không bao giờ kích hoạt
C. Có thể khớp gần 458 hoặc giá thanh khoản khác
D. Tự chuyển thành TP

**Đáp án:** C. **Giải thích:** Giá stop là điều kiện kích hoạt, không bảo đảm giá thực hiện.

### Câu 7

Vì sao trailing stop có thể khiến nhà giao dịch thoát sớm?

A. Vì stop luôn giảm theo giá
B. Vì dao động ngắn hạn có thể chạm stop đã dời lên
C. Vì TP luôn bị hủy ngay khi mở vị thế
D. Vì trailing stop không có điều kiện giá

**Đáp án:** B. **Giải thích:** Một nhịp điều chỉnh có thể kích hoạt stop trước khi xu hướng tăng tiếp tục.

### Câu 8

Mua tại 100, TP 110, SL 95. Tỷ lệ lợi nhuận/rủi ro dự kiến trước phí là bao nhiêu?

A. 1:1
B. 1:2
C. 10:1
D. 2:1

**Đáp án:** D. **Giải thích:** Khoảng lợi nhuận là 10, khoảng rủi ro là 5, nên tỷ lệ bằng 2:1.

### Câu 9

Phát biểu sau đúng hay sai: “Bracket Order luôn tự đóng vị thế trước giờ đóng cửa 15 phút ở mọi broker.”

A. Đúng
B. Sai

**Đáp án:** B. **Giải thích:** Auto square-off phụ thuộc chính sách broker, sản phẩm và thời hạn lệnh.

### Câu 10

Phát biểu sau đúng hay sai: “Trailing stop của vị thế mua giữ nguyên khi giá giảm nhưng chưa chạm stop.”

A. Đúng
B. Sai

**Đáp án:** A. **Giải thích:** Theo mô hình trailing trong bài, stop chỉ dời theo hướng có lợi.

### Câu 11

Phát biểu sau đúng hay sai: “Nếu trailing stop đã tăng từ 460 lên 462, vị thế mua tại 465 chắc chắn có lãi.”

A. Đúng
B. Sai

**Đáp án:** B. **Giải thích:** Nếu khớp tại 462, vẫn lỗ 3 INR mỗi cổ phiếu trước phí.

### Câu 12

Phát biểu sau đúng hay sai: “Lệnh mua giới hạn tại 465 có thể chưa khớp toàn bộ dù giá thị trường chạm 465.”

A. Đúng
B. Sai

**Đáp án:** A. **Giải thích:** Khối lượng đối ứng và thứ tự ưu tiên lệnh ảnh hưởng khả năng khớp.

## 12. Luyện thêm

```quiz
title: Luyện tập Bracket Order
questions:
  - type: fill_blank
    prompt: "Mua tại 465, bán tại 470 với 100 cổ phiếu: lãi trước phí là ___ INR."
    blanks: [["500"]]
    explanation: "100 × (470 − 465) = 500."
  - type: ordering
    prompt: "Sắp xếp quy trình lý tưởng khi TP khớp toàn bộ"
    items: ["Gửi lệnh bracket", "Lệnh cha khớp", "Hai nhánh thoát hoạt động", "TP khớp toàn bộ", "SL bị hủy"]
  - type: matching
    prompt: "Ghép thuật ngữ với chức năng"
    pairs:
      - { left: "Entry", right: "Mở vị thế" }
      - { left: "Take Profit", right: "Chốt lời" }
      - { left: "Stop Loss", right: "Kích hoạt thoát khi giá bất lợi" }
      - { left: "OCO", right: "Liên kết hủy nhánh còn lại" }
```

## 13. Tóm tắt kiến thức

Bracket Order kết hợp điểm vào và hai điểm thoát; OCO liên kết hai nhánh thoát. Trailing stop dời mức dừng lỗ theo hướng có lợi nhưng có thể khiến vị thế đóng sớm. Với ví dụ Sun Pharma, TP là 470, SL là 460 và lãi/lỗ lý tưởng là ±500 INR trước phí. Giá thực thi, thời hạn và auto square-off không được bảo đảm giống nhau ở mọi broker.

## 14. Tài liệu tham khảo

1. [Interactive Brokers — Bracket Order](https://brokerage.ibkr.com/en/trading/ordertypes.php?m=bracketModal): cấu trúc lệnh cha và hai lệnh con.
2. [Interactive Brokers — Exit Strategy Tool](https://www.interactivebrokers.com/campus/?p=224128): ảnh giao diện thiết lập TP/SL.
3. [Interactive Brokers — Order Types and Algos](https://www.interactivebrokers.com/en/trading/ordertypes.php): tra cứu các kiểu lệnh stop và trailing.

> [!NOTE] Các đồ thị là dữ liệu mô phỏng. Mermaid xychart-beta cần phiên bản renderer hỗ trợ; nếu không, có thể chạy đoạn Python để xem đồ thị. Không có ảnh giao diện gốc nên sử dụng liên kết minh họa của broker khác. Không gán số thứ tự bài hay liên kết bài tiếp theo khi chưa biết vị trí chính xác trong khóa học.
