---
id: stock-beginners-s01-l010
title: "Ai quyết định giá trên thị trường chứng khoán? (Who sets the price in the stock market)"
description: "Giải thích vì sao giá thị trường hình thành từ tương tác giữa các lệnh mua bán, kỳ vọng và cung cầu."
order: 10
duration: 2
difficulty: beginner
language: vi
tags: [hinh-thanh-gia, cung-cau, so-lenh, ky-vong]
objectives:
  - Nêu được vì sao không một cá nhân duy nhất đặt giá cho toàn thị trường.
  - Giải thích mối liên hệ giữa thông tin, kỳ vọng, lệnh và giá giao dịch.
  - Mô tả tác động của lệnh mua chủ động lên các mức ask trong ví dụ.
prerequisites:
  - "Bài trước: [Thị trường thứ cấp](./09-secondary-markets.md)"
assessment: true
source: "Udemy 696616 — Who sets the price in the stock market"
---

# Ai quyết định giá trên thị trường chứng khoán? (Who sets the price in the stock market)

> [!SUMMARY] Một câu tóm tắt
> Giá cổ phiếu trên thị trường thứ cấp không do một cá nhân hay công ty tự ý ấn định cho mọi giao dịch: mức giá được ghi nhận khi các lệnh mua và bán tương thích khớp nhau, trong bối cảnh nhiều người cùng đưa ra đánh giá và kỳ vọng khác nhau.

## 1. Tổng quan

Hãy tưởng tượng một cổ phiếu vừa giao dịch ở mức **30,00 USD**, nhưng chỉ vài giây sau màn hình hiển thị giá gần nhất **30,10 USD**. Ai đã quyết định tăng giá? Giám đốc công ty, sở giao dịch, người môi giới hay chính người mua vừa đặt lệnh?

Câu trả lời nằm ở **cách nhiều lệnh mua và bán tương tác**. Trên thị trường thứ cấp, nhà đầu tư liên tục cân nhắc doanh nghiệp, đặt mức giá chấp nhận giao dịch và thay đổi quyết định khi có thông tin mới. Giao dịch chỉ xuất hiện khi có người mua và người bán gặp nhau theo quy tắc khớp lệnh của thị trường. Hiểu cơ chế này giúp bạn đọc bảng giá đúng hơn, thay vì nghĩ giá cổ phiếu là một con số được ai đó tùy ý công bố.

![Không gian giao dịch tại Sở giao dịch chứng khoán New York năm 2022](https://upload.wikimedia.org/wikipedia/commons/2/26/Gaming-Wall-Street_BTS_Prodigium-266.jpg "Sàn giao dịch NYSE: thị trường ngày nay sử dụng nhiều hệ thống điện tử để tiếp nhận và khớp lệnh")

*Ảnh: Tobias Deml, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Trang ảnh và thông tin cấp phép](https://commons.wikimedia.org/wiki/File:Gaming-Wall-Street_BTS_Prodigium-266.jpg). Ảnh minh họa địa điểm giao dịch, không phải bảng giá hay dữ liệu dùng trong ví dụ của bài.*

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Giải thích tại sao giá giao dịch trên thị trường thứ cấp không do một người duy nhất quyết định.
- [ ] Liên kết được **thông tin → kỳ vọng → quyết định đặt lệnh → khớp lệnh → giá giao dịch**.
- [ ] Phân biệt **giá khớp gần nhất**, **best bid**, **best ask** và **giá trị nội tại ước tính**.
- [ ] Dự đoán được số cổ phiếu và các mức giá có thể khớp khi một lệnh mua chủ động đi qua nhiều mức ask.
- [ ] Nêu được vì sao tin tốt không nhất thiết làm giá tăng ngay.

## 3. Kiến thức cần chuẩn bị

- Bài trước: [Thị trường thứ cấp (Secondary Markets)](./09-secondary-markets.md) — ôn khái niệm giao dịch giữa nhà đầu tư, sổ lệnh, bid, ask và spread.
- **Best bid:** mức giá mua cao nhất trong các lệnh mua đang chờ, xét trên phạm vi sổ lệnh đang quan sát.
- **Best ask:** mức giá bán thấp nhất trong các lệnh bán đang chờ, xét trên cùng phạm vi.
- **Giá khớp gần nhất (*last traded price*):** giá của giao dịch vừa được ghi nhận gần nhất; không nhất thiết bằng best bid hoặc best ask tại thời điểm bạn nhìn màn hình.

> [!NOTE] Phạm vi bài học
> Các sơ đồ và phép tính sử dụng **sổ lệnh giới hạn (*limit order book*)** với quy tắc ưu tiên giá để giải thích nguyên lý. Trên thực tế, thị trường có thể có nhiều địa điểm giao dịch, phương thức khớp lệnh và quy định khác nhau.

## 4. Thử đoán trước

Hãy suy nghĩ trước khi xem phần giải thích:

1. Nếu rất nhiều người muốn mua cổ phiếu ở **29 USD** nhưng người bán thấp nhất chỉ chấp nhận **30 USD**, liệu một giao dịch chắc chắn xảy ra?
2. Một nhà đầu tư mua hết số cổ phiếu đang chào bán ở **30,00 USD**. Vì sao giao dịch tiếp theo có thể xuất hiện ở **30,10 USD**?
3. Công ty báo lãi tăng nhưng cổ phiếu vẫn giảm giá: điều này có nhất thiết mâu thuẫn không?

## 5. Kiến thức cốt lõi

### 5.1. Giá thị trường hình thành từ nhiều quyết định riêng lẻ

Những người tham gia thị trường không có cùng mục tiêu. Một người tiết kiệm dài hạn có thể mua vì tin doanh nghiệp sẽ tăng trưởng trong nhiều năm. Một quỹ đầu tư có thể bán để điều chỉnh danh mục. Một nhà giao dịch ngắn hạn có thể chỉ quan tâm đến biến động giá trong ngày. Nhà tạo lập thị trường (*market maker*) có thể liên tục đưa ra giá mua và bán để hỗ trợ hoạt động giao dịch.

Mỗi người đưa ra quyết định **có mua hay bán không, mua hoặc bán bao nhiêu và ở giá nào**. Những quyết định đó tạo ra các lệnh. Giá giao dịch được hình thành khi lệnh có thể khớp với nhau; kết quả không đòi hỏi tất cả người tham gia phải đồng ý rằng cổ phiếu có một mức giá trị duy nhất.

```mermaid
flowchart LR
    I["Thông tin mới và thông tin sẵn có"] --> E["Đánh giá và kỳ vọng của nhà đầu tư"]
    G["Mục tiêu, thời hạn và nhu cầu vốn"] --> E
    E --> O["Đặt, sửa hoặc hủy lệnh"]
    O --> B["Lệnh mua: giá và khối lượng"]
    O --> A["Lệnh bán: giá và khối lượng"]
    B --> M{"Lệnh tương thích?"}
    A --> M
    M -->|"Có"| T["Giao dịch khớp: giá và số lượng"]
    M -->|"Chưa"| W["Tiếp tục chờ hoặc thay đổi lệnh"]
    T --> P["Cập nhật giá khớp gần nhất"]
    W --> O
    classDef info fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef order fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    classDef result fill:#dcfce7,stroke:#16a34a,color:#14532d
    class I,G,E info
    class O,B,A,M,W order
    class T,P result
```

**Cách đọc sơ đồ:** Thông tin không trực tiếp tự biến thành một mức giá. Nó ảnh hưởng đến cách nhà đầu tư định giá và ra quyết định; các quyết định tác động đến lệnh và thanh khoản. Khi lệnh tương thích được thực hiện, hệ thống mới ghi nhận một giá khớp. Quá trình này lặp đi lặp lại trong phiên giao dịch.

Ví dụ, với cùng một công ty:

| Người tham gia | Cách đánh giá giả định | Hành động có thể lựa chọn |
|---|---|---|
| Nhà đầu tư dài hạn | Cho rằng triển vọng ba năm tới tốt | Đặt lệnh mua giới hạn ở mức họ chấp nhận |
| Nhà giao dịch ngắn hạn | Muốn chốt lời sau khi giá tăng | Đặt lệnh bán ở giá hiện tại hoặc cao hơn |
| Quỹ đầu tư | Cần giảm tỷ trọng một cổ phiếu | Bán một khối lượng theo kế hoạch |
| Nhà tạo lập thị trường | Quản lý rủi ro hàng tồn kho và giao dịch | Báo giá mua và giá bán theo chiến lược của mình |

**Không ai trong bảng bắt buộc phải dự đoán đúng tương lai.** Tuy nhiên, khi các quyết định của họ tạo ra giao dịch, thị trường ghi nhận giá thực hiện của giao dịch đó.

### 5.2. Cung và cầu phải đi kèm giá *và* khối lượng

Nói “có nhiều người muốn mua” vẫn chưa đủ để kết luận cổ phiếu sẽ tăng giá. Nếu tất cả đều đặt giá mua thấp hơn mức bán thấp nhất, giao dịch có thể chưa xảy ra. Ngược lại, chỉ cần một lệnh mua đủ lớn **chấp nhận các mức ask đang chờ** cũng có thể làm giá khớp gần nhất tăng qua nhiều mức.

Trong một sổ lệnh giả định:

| Bên mua (*bid*) | Khối lượng mua | Bên bán (*ask*) | Khối lượng bán |
|---:|---:|---:|---:|
| 29,95 USD | 150 | **30,00 USD** | **100** |
| 29,90 USD | 250 | 30,10 USD | 200 |
| 29,80 USD | 400 | 30,20 USD | 300 |

- **Best bid = 29,95 USD:** mức người mua cao nhất đang trả.
- **Best ask = 30,00 USD:** mức người bán thấp nhất đang chào.
- **Spread = 30,00 − 29,95 = 0,05 USD/cổ phiếu.**

Nếu người mua đặt giới hạn 29,95 USD, họ không tự động khớp với ask 30,00 USD. Nếu người mua gửi lệnh có thể thực hiện ngay ở các mức ask, lượng cổ phiếu chào bán có thể bị hấp thụ từ giá thấp đến giá cao hơn, tùy khối lượng và điều kiện lệnh.

![Minh họa một sổ lệnh cấp 2 với các mức bid, ask và biểu đồ độ sâu](https://upload.wikimedia.org/wikipedia/commons/2/2c/Level_2_order_book_depth_char.png "Sổ lệnh và độ sâu thị trường của cổ phiếu giả định NEXUS Technologies")

*Ảnh minh họa: Markm131, Wikimedia Commons, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [Trang ảnh](https://commons.wikimedia.org/wiki/File:Level_2_order_book_depth_char.png). Số liệu trên ảnh là ví dụ độc lập, **không phải** số liệu của bảng tính trong bài.*

### 5.3. Giá khớp gần nhất không giống giá đang chào

Ba con số trên màn hình dễ bị nhầm lẫn:

| Thuật ngữ | Cho bạn biết điều gì? | Có phải giá chắc chắn cho lệnh tiếp theo? |
|---|---|---|
| **Last traded price** | Giá của giao dịch đã khớp gần nhất | Không |
| **Best bid** | Giá mua cao nhất đang được chào trong phạm vi quan sát | Không; khối lượng và lệnh có thể thay đổi |
| **Best ask** | Giá bán thấp nhất đang được chào trong phạm vi quan sát | Không; khối lượng và lệnh có thể thay đổi |
| **Intrinsic value** | Giá trị ước tính dựa trên mô hình và giả định định giá | Không phải báo giá hoặc giá khớp |

Vì vậy, nếu giá khớp gần nhất là **30,10 USD** thì không có nghĩa mọi người hiện đều mua hoặc bán được ở **30,10 USD**. Giá tiếp theo phụ thuộc lệnh còn tồn tại, khối lượng khả dụng và cơ chế thực hiện giao dịch.

### 5.4. Thị trường thứ cấp khác với định giá phát hành IPO

Cần phân biệt **giá chào bán trong một đợt IPO** với **giá liên tục hình thành trên thị trường thứ cấp**:

```mermaid
flowchart TB
    Q["Cổ phiếu được đưa ra thị trường"] --> K{"Đang ở giai đoạn nào?"}
    K -->|"Chào bán lần đầu"| IPO["IPO: tổ chức phát hành và các bên tham gia xác định giá chào bán theo cơ chế áp dụng"]
    K -->|"Đã bắt đầu giao dịch thứ cấp"| SEC["Thị trường thứ cấp: giá khớp từ các lệnh tương thích"]
    IPO --> D["Phân phối cổ phần cho nhà đầu tư"]
    D --> X["Giao dịch thứ cấp khi đáp ứng điều kiện"]
    X --> SEC
    classDef main fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef side fill:#fef3c7,stroke:#d97706,color:#78350f
    class Q,K main
    class IPO,D,X,SEC side
```

Giá IPO có thể được xác định bằng cơ chế giá cố định hoặc dựng sổ lệnh (*book-building*) theo quy định của đợt chào bán. Khi cổ phiếu bắt đầu giao dịch thứ cấp, giá khớp hình thành qua hoạt động mua bán. Giá mở cửa không nhất thiết trùng với giá IPO; hai giai đoạn sử dụng cơ chế hình thành giá khác nhau.

## 6. Giải thích chi tiết

### 6.1. Vì sao một lệnh mua có thể khiến giá khớp tăng?

Một cách hình dung trực quan là **bậc thang lệnh bán**. Ở mỗi mức giá có một số lượng cổ phiếu đang chờ được mua. Nếu người mua chủ động muốn lấy nhiều cổ phiếu hơn lượng chào ở bậc thấp nhất, họ phải chấp nhận khối lượng ở bậc cao hơn nếu muốn tiếp tục khớp ngay.

```mermaid
flowchart TD
    B["Lệnh mua chủ động: 250 cổ phiếu"] --> A1["Mức ask 30,00 USD: có 100 cổ phiếu"]
    A1 -->|"Khớp 100; còn mua 150"| A2["Mức ask 30,10 USD: có 200 cổ phiếu"]
    A2 -->|"Khớp 150; còn mua 0"| D["Hoàn tất 250 cổ phiếu"]
    A2 --> R["Tại 30,10 USD vẫn còn 50 cổ phiếu chào bán"]
    classDef buy fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef ask fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    classDef done fill:#dcfce7,stroke:#16a34a,color:#14532d
    class B buy
    class A1,A2 ask
    class D,R done
```

**Giải thích:** Trong ví dụ này, người mua không gửi thông báo “hãy nâng giá lên 30,10 USD”. Họ chỉ gửi lệnh muốn mua 250 cổ phiếu ngay. Vì lượng bán ở 30,00 USD chỉ có 100 cổ phiếu, phần còn lại khớp ở 30,10 USD. Giao dịch cuối cùng ở 30,10 USD làm giá khớp gần nhất có thể cập nhật lên mức đó.

Biểu đồ cột dưới đây mô tả lượng chào bán tại từng mức ask trong cùng ví dụ. Đây là **dữ liệu giả định**, không phải giá hoặc khối lượng của một cổ phiếu thực tế.

```mermaid
xychart-beta
    title "Khối lượng chào bán theo từng mức ask (giả định)"
    x-axis "Giá ask (USD)" ["30.00", "30.10", "30.20"]
    y-axis "Số cổ phiếu" 0 --> 350
    bar [100, 200, 300]
```

Nhìn vào đồ thị, để mua 250 cổ phiếu ngay, người mua cần tiếp cận **hai mức ask đầu tiên**; không cần mua đến mức 30,20 USD. Biểu đồ này mô tả độ sâu ở **phía bán**, không phải biểu đồ dự báo xu hướng giá.

> [!TIP] Mẹo đọc sổ lệnh
> Đừng chỉ nhìn mức ask tốt nhất. Hãy kiểm tra **bao nhiêu cổ phiếu** đang chào bán ở mức đó. Với lệnh lớn, giá thực hiện bình quân có thể khác giá ask đầu tiên.

### 6.2. Thông tin ảnh hưởng đến giá thông qua kỳ vọng và hành động

Giả sử doanh nghiệp công bố lợi nhuận tăng 15%. Giá cổ phiếu có thể tăng, đi ngang hoặc giảm tùy cách thị trường đánh giá thông tin này.

- **Tình huống A — vượt kỳ vọng:** phần lớn nhà đầu tư dự tính lợi nhuận chỉ tăng 5%. Kết quả 15% có thể khiến một số người sẵn sàng mua ở giá cao hơn.
- **Tình huống B — đã được kỳ vọng:** nhiều người đã dự đoán tăng 15% và hành động từ trước. Khi công bố, nhu cầu mua mới có thể không tăng đáng kể.
- **Tình huống C — thấp hơn kỳ vọng:** thị trường từng trông đợi mức tăng 25%. Dù lợi nhuận thực tế vẫn tăng 15%, một số người có thể giảm kỳ vọng và đặt lệnh bán.

Sơ đồ dưới đây cho thấy **cùng một dữ kiện** có thể tạo phản ứng khác nhau khi kỳ vọng ban đầu khác nhau:

```mermaid
flowchart LR
    N["Công bố: lợi nhuận tăng 15%"] --> E1["Kỳ vọng trước đó: +5%"]
    N --> E2["Kỳ vọng trước đó: +15%"]
    N --> E3["Kỳ vọng trước đó: +25%"]
    E1 --> R1["Bất ngờ tích cực"]
    E2 --> R2["Gần kỳ vọng"]
    E3 --> R3["Bất ngờ tiêu cực"]
    R1 --> C["Nhà đầu tư điều chỉnh lệnh mua và bán"]
    R2 --> C
    R3 --> C
    C --> P["Kết quả giá còn phụ thuộc thanh khoản và toàn bộ lệnh khác"]
    classDef neutral fill:#eff6ff,stroke:#2563eb,color:#1e40af
    classDef positive fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef negative fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class N,E1,E2,E3,C,P neutral
    class R1 positive
    class R3 negative
    class R2 neutral
```

**Kết luận:** Tin tức quan trọng, nhưng **mức chênh giữa kết quả và kỳ vọng**, cùng với các lệnh thực tế, mới giúp giải thích phản ứng thị trường. Không có quy tắc “tin tốt = giá chắc chắn tăng”.

### 6.3. “Trí tuệ tập thể” là cách diễn giải, không phải cam kết giá luôn đúng

Giá thị trường thường được gọi là kết quả của **đánh giá tập thể (*collective assessment*)**: vô số người mua và bán đưa quan điểm của mình vào quyết định giao dịch. Khái niệm này gần với ý tưởng **khám phá giá (*price discovery*)**.

Tuy nhiên, không thể suy ra rằng:

- Mọi thông tin, kể cả thông tin chưa công bố, **đều** được phản ánh đầy đủ và ngay lập tức vào giá.
- Mọi người tham gia đều có dữ liệu chính xác hoặc hành xử hoàn toàn lý trí.
- Giá giao dịch hiện tại chắc chắn bằng giá trị nội tại dài hạn của doanh nghiệp.

**Giả thuyết thị trường hiệu quả (*Efficient Market Hypothesis — EMH*)** bàn về mức độ thông tin được phản ánh vào giá. Đây là một lý thuyết có những dạng và giới hạn khác nhau; đặc biệt, dạng mạnh cho rằng giá phản ánh cả thông tin riêng tư **không được bằng chứng thực nghiệm ủng hộ như một quy luật phổ quát**. [CFA Institute — Market Efficiency](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-efficiency).

> [!WARNING] Phân biệt thông tin và giao dịch nội gián
> Việc có người sở hữu thông tin chưa công bố **không có nghĩa** mọi người được phép giao dịch dựa trên thông tin đó. Giao dịch dựa trên thông tin nội bộ trọng yếu chưa công khai có thể vi phạm pháp luật chứng khoán. Không được dùng giả định “giá phản ánh mọi thông tin” để hợp thức hóa hành vi này.

## 7. Ví dụ minh họa

**Bài toán giả định:** Sổ lệnh cổ phiếu ABC có các mức bán sau:

| Giá ask | Khối lượng chào bán |
|---:|---:|
| 30,00 USD | 100 cổ phiếu |
| 30,10 USD | 200 cổ phiếu |
| 30,20 USD | 300 cổ phiếu |

Nhà đầu tư đặt **lệnh mua thị trường 250 cổ phiếu**. Giả sử toàn bộ lệnh bán vẫn còn, lệnh được phép thực hiện ở các mức giá đó, không có lệnh chen vào và bỏ qua phí giao dịch.

**Bước 1 — Khớp ở mức bán thấp nhất.**

- 100 cổ phiếu khớp ở **30,00 USD**.
- Tiền mua phần này: $100 \times 30{,}00 = 3.000$ USD.
- Còn phải mua: $250 - 100 = 150$ cổ phiếu.

**Bước 2 — Chuyển sang mức ask tiếp theo.**

- 150 cổ phiếu khớp ở **30,10 USD**.
- Tiền mua phần này: $150 \times 30{,}10 = 4.515$ USD.
- Ở 30,10 USD còn lại **50 cổ phiếu** đang chào bán (nếu sổ lệnh không đổi theo cách khác).

**Bước 3 — Tính tổng chi phí và giá bình quân.**

$$
\begin{aligned}
\text{Tổng tiền} &= 100 \times 30{,}00 + 150 \times 30{,}10 \\
&= 7.515\ \text{USD} \\
\text{Giá mua bình quân} &= \frac{7.515}{250} \\
&= 30{,}06\ \text{USD/cổ phiếu}
\end{aligned}
$$

**Bước 4 — Diễn giải giá hiển thị.** Nếu giao dịch cuối trong chuỗi khớp ở **30,10 USD**, giá khớp gần nhất có thể hiển thị là **30,10 USD**, dù giá mua bình quân của toàn lệnh chỉ là **30,06 USD**. Hai con số trả lời hai câu hỏi khác nhau:

- **30,10 USD:** Giá ở giao dịch cuối cùng được ghi nhận trong chuỗi vừa xét.
- **30,06 USD:** Bình quân gia quyền của tất cả 250 cổ phiếu mua được.

> [!NOTE] Giới hạn ví dụ
> Trong thực tế, lệnh có thể được chia qua nhiều địa điểm giao dịch; sổ lệnh thay đổi rất nhanh, và kết quả khớp phụ thuộc loại lệnh, thứ tự ưu tiên cùng quy định của thị trường. Bài toán cố định những yếu tố này để tập trung vào nguyên lý hình thành giá.

## 8. Thực hành

**Bài tự làm:** Một cổ phiếu có 50 cổ phiếu chào bán ở **12,00 USD** và 100 cổ phiếu ở **12,05 USD**. Một nhà đầu tư muốn mua **80 cổ phiếu ngay**, bằng lệnh cho phép khớp qua cả hai mức giá. Giả sử không có lệnh nào thay đổi.

- [ ] Xác định số cổ phiếu khớp ở 12,00 USD.
- [ ] Xác định số cổ phiếu phải mua ở 12,05 USD.
- [ ] Tính tổng tiền mua và giá mua bình quân, bỏ qua phí.
- [ ] Giải thích vì sao giá khớp gần nhất có thể là 12,05 USD nhưng giá mua bình quân không bằng 12,05 USD.
- [ ] Dự đoán kết quả nếu thay bằng lệnh giới hạn mua tối đa **12,00 USD**.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

1. Khớp **50 cổ phiếu × 12,00 USD = 600 USD**.
2. Còn thiếu **30 cổ phiếu**, khớp **30 × 12,05 USD = 361,50 USD**.
3. Tổng tiền là **961,50 USD**; giá bình quân là **961,50 / 80 = 12,01875 USD/cổ phiếu**.
4. Giao dịch cuối ở 12,05 USD nhưng chỉ 30 trong 80 cổ phiếu mua tại mức này; 50 cổ phiếu đầu có giá thấp hơn.
5. Nếu chỉ chấp nhận giá tối đa **12,00 USD**, trong điều kiện sổ lệnh đã cho, lệnh có thể khớp **50 cổ phiếu**, còn **30 cổ phiếu không thể khớp với ask 12,05 USD**. Phần chưa khớp sẽ xử lý theo điều kiện hiệu lực của lệnh.

</details>

**Câu hỏi mở rộng:** Nếu 100 nhà đầu tư cùng đặt mua ở giá **11,90 USD**, trong khi ask thấp nhất là **12,00 USD**, điều gì còn thiếu để một giao dịch mới có thể hình thành ở các mức giá đang quan sát?

## 9. Những lỗi thường gặp

| Nhầm lẫn | Vì sao chưa đúng? | Cách suy nghĩ chính xác hơn |
|---|---|---|
| **“Sở giao dịch đặt giá cổ phiếu.”** | Sở giao dịch tổ chức cơ chế nhận và khớp lệnh; không thường xuyên đơn phương chọn giá của từng giao dịch thứ cấp | Giá khớp là kết quả của lệnh tương thích theo quy tắc thị trường |
| **“Có nhiều người mua hơn người bán thì giá chắc chắn tăng.”** | Số người không thể hiện đầy đủ giá và khối lượng họ chấp nhận | Quan sát lệnh mua, lệnh bán và độ sâu ở từng mức giá |
| **“Giá khớp gần nhất chính là giá mua chắc chắn hiện nay.”** | Lệnh chào có thể đã thay đổi hoặc hết khối lượng | Kiểm tra bid, ask và thanh khoản hiện tại |
| **“Tin tốt thì giá nhất định tăng.”** | Tin tốt có thể đã được kỳ vọng hoặc vẫn thấp hơn dự đoán | Đánh giá chênh lệch giữa thực tế và kỳ vọng trước đó |
| **“Giá thị trường phản ánh mọi thông tin và luôn đúng.”** | Độ hiệu quả thông tin không hoàn hảo; kỳ vọng và hành vi có thể sai lệch | Xem giá là tín hiệu giao dịch, không phải chân lý về giá trị |
| **“Người mua chủ động tự ý nâng giá cổ phiếu.”** | Họ chỉ chấp nhận các mức giá bán đã có hoặc đang được chào | Phân tích quá trình lệnh hấp thụ lượng ask từng bậc |

## 10. Giải thích bằng lời của bạn

Viết 2–3 câu cho mỗi câu hỏi, không nhìn lại bài:

1. **Khái niệm:** Giá cổ phiếu hình thành từ các nhà đầu tư như thế nào?
2. **Cơ chế:** Vì sao một lệnh mua 250 cổ phiếu có thể khớp ở hai mức giá?
3. **Phân biệt:** Giá khớp gần nhất và giá mua bình quân khác nhau ở đâu?
4. **Phản biện:** Vì sao tin doanh nghiệp tăng trưởng tốt chưa đủ để kết luận giá cổ phiếu sẽ tăng ngay?
5. **Ví dụ của tôi:** Tự tạo một sổ lệnh ba mức ask và giải thích điều gì xảy ra khi mua vượt lượng bán ở mức tốt nhất.

## 11. Câu hỏi ôn tập

*Hãy chọn đáp án trước khi xem phần giải thích. Các câu nhiều đáp án có ghi rõ “Chọn nhiều”; câu đúng/sai có hai lựa chọn.*

### Câu 1

Một cổ phiếu vừa khớp giao dịch ở giá **42 USD**. Cách diễn giải chính xác nhất là gì?

A. Công ty phát hành đã xác nhận giá trị nội tại đúng bằng 42 USD.  
B. Cơ quan quản lý chứng khoán quyết định mọi người phải giao dịch ở mức đó.  
C. Một giao dịch đã được thực hiện giữa các lệnh tương thích ở mức 42 USD.  
D. Mọi người tham gia thị trường đều định giá cổ phiếu ở mức 42 USD.

**Đáp án:** C. **Giải thích:** 42 USD là giá của một giao dịch đã khớp. Không có nghĩa công ty, cơ quan quản lý hay tất cả nhà đầu tư cùng ấn định giá trị ở mức đó.

### Câu 2

Best ask của cổ phiếu ABC là 30,00 USD với 100 cổ phiếu chào bán. Một người muốn mua 250 cổ phiếu ngay. Điều nào phù hợp nhất?

A. Nếu lệnh cho phép, một phần có thể khớp ở 30,00 USD và phần còn lại ở các mức ask cao hơn.  
B. Toàn bộ 250 cổ phiếu chắc chắn khớp ở 30,00 USD.  
C. Sở giao dịch phải phát hành thêm 150 cổ phiếu cho đủ.  
D. Không giao dịch nào có thể diễn ra.

**Đáp án:** A. **Giải thích:** Ở mức 30,00 USD chỉ có 100 cổ phiếu. Muốn hoàn thành phần còn lại ngay, lệnh phải tiếp cận các mức bán tiếp theo nếu có sẵn và điều kiện lệnh cho phép.

### Câu 3

Công ty công bố lợi nhuận tăng 15%, nhưng thị trường đã kỳ vọng tăng 25%. Phát biểu nào chính xác nhất?

A. Giá chắc chắn tăng vì lợi nhuận vẫn tăng.  
B. Giá chắc chắn bằng đúng giá trị sổ sách.  
C. Mọi lệnh bán tự động bị hủy.  
D. Kết quả có thể gây thất vọng so với kỳ vọng và khiến một số người điều chỉnh lệnh bán hoặc mua.

**Đáp án:** D. **Giải thích:** Thị trường phản ứng với thông tin trong tương quan với kỳ vọng và điều kiện giao dịch. Lợi nhuận tăng không bảo đảm cổ phiếu tăng giá.

### Câu 4

Điểm khác biệt cơ bản giữa giá IPO và giá khớp trên thị trường thứ cấp là gì?

A. Giá IPO luôn bằng giá khớp đầu tiên trên thị trường thứ cấp.  
B. Giá IPO được xác định theo cơ chế chào bán; giá thứ cấp phát sinh qua giao dịch mua bán sau khi cổ phiếu được đưa vào giao dịch.  
C. Giá thứ cấp chỉ do công ty phát hành tự quyết định.  
D. IPO không bao giờ có sự tham gia của nhà đầu tư.

**Đáp án:** B. **Giải thích:** Hai giai đoạn có cơ chế xác định giá khác nhau; giá IPO không bảo đảm trùng với giá giao dịch khi cổ phiếu lên thị trường thứ cấp.

### Câu 5

Một nhà đầu tư đặt lệnh mua giới hạn tối đa **20,00 USD**, trong khi best ask là **20,10 USD**. Với sổ lệnh không đổi và không có bên bán mới, điều gì xảy ra?

A. Lệnh mua chưa thể khớp với ask 20,10 USD.  
B. Lệnh chắc chắn khớp ở 20,10 USD.  
C. Hệ thống bắt buộc giảm giá ask về 20,00 USD.  
D. Công ty phát hành phải mua lại lệnh đó.

**Đáp án:** A. **Giải thích:** Lệnh giới hạn mua không được thực hiện cao hơn giá giới hạn của người mua. Nó có thể tiếp tục chờ theo điều kiện hiệu lực.

### Câu 6

Một lệnh mua khớp 100 cổ phiếu ở 30,00 USD và 150 cổ phiếu ở 30,10 USD. Giá mua bình quân, chưa tính phí, là bao nhiêu?

A. 30,00 USD  
B. 30,10 USD  
C. 30,06 USD  
D. 30,20 USD

**Đáp án:** C. **Giải thích:** Tổng chi phí là $100 \times 30{,}00 + 150 \times 30{,}10 = 7.515$ USD. Chia cho 250 cổ phiếu được **30,06 USD/cổ phiếu**.

### Câu 7

Vì sao giá khớp gần nhất có thể khác best ask ngay tại thời điểm quan sát?

A. Vì best ask luôn phải thấp hơn giá IPO.  
B. Vì giá gần nhất thuộc giao dịch đã xảy ra, còn best ask là mức chào bán đang tồn tại; sổ lệnh có thể thay đổi.  
C. Vì best ask là giá trị nội tại đã kiểm toán.  
D. Vì giao dịch mới không được phép làm thay đổi giá gần nhất.

**Đáp án:** B. **Giải thích:** Giá khớp gần nhất và giá chào bán là hai loại dữ liệu khác nhau, được cập nhật khi có giao dịch hoặc khi lệnh thay đổi.

### Câu 8

Nhận định nào phù hợp nhất với khái niệm “giá phản ánh đánh giá tập thể”?

A. Giá luôn chính xác bằng giá trị nội tại.  
B. Mọi người đều biết tất cả thông tin riêng tư của doanh nghiệp.  
C. Chỉ nhà tạo lập thị trường mới có quyền tạo ra giá khớp.  
D. Giá xuất hiện từ tương tác nhiều quyết định mua bán, nhưng không bảo đảm phản ánh thông tin hoàn hảo.

**Đáp án:** D. **Giải thích:** Giá mang thông tin về quyết định giao dịch của nhiều người, nhưng hiệu quả thông tin và tính đúng đắn của giá có giới hạn.

### Câu 9 — Chọn nhiều đáp án

Những yếu tố nào có thể làm thay đổi cách nhà đầu tư đặt lệnh?

A. Kỳ vọng về lợi nhuận tương lai của doanh nghiệp.  
B. Một quy tắc cho rằng mọi người buộc phải trả cùng mức giá ở mọi thời điểm.  
C. Nhu cầu thanh khoản và thời hạn nắm giữ của nhà đầu tư.  
D. Khẳng định rằng giá luôn tăng sau tin tốt.

**Đáp án:** A, C. **Giải thích:** Kỳ vọng, nhu cầu tiền và thời hạn đầu tư ảnh hưởng quyết định mua bán. B và D là những khẳng định không đúng về cơ chế thị trường.

### Câu 10 — Chọn nhiều đáp án

Một sổ lệnh giả định có ask 10,00 USD (40 cổ phiếu) và 10,05 USD (100 cổ phiếu). Người mua muốn mua 70 cổ phiếu ngay, chấp nhận cả hai mức. Phát biểu nào đúng nếu các lệnh không thay đổi?

A. Cả 70 cổ phiếu đều khớp ở 10,00 USD.  
B. 40 cổ phiếu có thể khớp ở 10,00 USD.  
C. Người mua không thể thực hiện giao dịch nào.  
D. 30 cổ phiếu còn lại có thể khớp ở 10,05 USD.

**Đáp án:** B, D. **Giải thích:** Lệnh hấp thụ 40 cổ phiếu ở ask thấp nhất rồi 30 cổ phiếu ở mức giá tiếp theo, đủ tổng 70 cổ phiếu.

### Câu 11 — Đúng hay sai

“Nếu giá cổ phiếu giảm thì thị trường chắc chắn hoàn toàn không còn người mua.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Người mua vẫn có thể tồn tại, nhưng chỉ sẵn sàng mua ở mức thấp hơn. Giá giảm có thể xuất hiện khi người bán chấp nhận những mức bid thấp hơn.

### Câu 12 — Đúng hay sai

“Giá khớp gần nhất có thể là 30,10 USD trong khi giá mua bình quân của một lệnh gồm nhiều giao dịch là 30,06 USD.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Giá gần nhất chỉ phản ánh giao dịch cuối; bình quân của cả lệnh tính theo tổng tiền và tổng khối lượng đã khớp.

### Câu 13 — Đúng hay sai

“Giả thuyết thị trường hiệu quả chứng minh rằng mọi thông tin nội bộ chưa công bố đều lập tức và hoàn toàn phản ánh vào giá cổ phiếu.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Mức phản ánh thông tin phụ thuộc dạng giả thuyết và điều kiện thực tế; dạng mạnh bao gồm thông tin riêng tư không được xem là quy luật đã được chứng minh.

### Câu 14 — Đúng hay sai

“Khi một lệnh mua chủ động hấp thụ hết khối lượng bán tại best ask, giao dịch tiếp theo có thể khớp ở mức ask cao hơn, nếu còn lệnh phù hợp và cơ chế cho phép.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Khi lượng chào bán tại mức thấp nhất đã hết, lệnh mua còn lại có thể tiếp tục khớp ở mức giá bán cao hơn. Đây là nguyên lý của việc lệnh lớn đi qua nhiều mức giá.

## 12. Tóm tắt kiến thức

- **Không có người duy nhất quyết định mọi mức giá giao dịch** trên thị trường thứ cấp; giá khớp phát sinh khi các lệnh mua và bán tương thích được thực hiện.
- Người tham gia có **thông tin, đánh giá, thời hạn, nhu cầu vốn và khẩu vị rủi ro khác nhau**, tạo ra các mức bid, ask và khối lượng khác nhau.
- **Cung cầu phải được hiểu theo giá và khối lượng**, không chỉ đếm số người muốn mua hoặc bán.
- **Lệnh mua chủ động** có thể khớp qua nhiều mức ask; **giá khớp gần nhất** và **giá mua bình quân** là hai số khác nhau.
- Tin tức tác động đến giá qua **chênh lệch so với kỳ vọng** và qua những lệnh thực tế, không có công thức bảo đảm giá tăng hay giảm.
- **Giá thị trường không tự động bằng giá trị nội tại**, và “đánh giá tập thể” không có nghĩa mọi thông tin được phản ánh hoàn hảo.
- **Định giá phát hành IPO** và **hình thành giá trên thị trường thứ cấp** là hai quá trình cần phân biệt.

## 13. Tài liệu tham khảo

1. [Investor.gov — Types of Orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders) — phân biệt lệnh thị trường và lệnh giới hạn, giới hạn của giá thực hiện.
2. [Investor.gov — Stock Quotes](https://www.investor.gov/introduction-investing/investing-basics/glossary/stock-quotes) — cách đọc bid, ask, giá giao dịch và khối lượng.
3. [Investor.gov — Executing an Order](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order) — vai trò thực hiện và định tuyến lệnh.
4. [U.S. SEC — Visible Prices, Accessible Markets, Order Interaction](https://www.sec.gov/newsroom/speeches-statements/spch355-visible-prices-accessible-markets-order-interaction) — ý nghĩa của lệnh giới hạn trong việc bộc lộ giá và khối lượng sẵn sàng giao dịch.
5. [CFA Institute — Market Efficiency (2026)](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-efficiency) — phân biệt giá thị trường, giá trị nội tại và các dạng hiệu quả thông tin.
6. [Wikimedia Commons — New York Stock Exchange trading floor](https://commons.wikimedia.org/wiki/File:Gaming-Wall-Street_BTS_Prodigium-266.jpg) — ảnh Tobias Deml, CC BY-SA 4.0.
7. [Wikimedia Commons — Level 2 order book and market depth chart](https://commons.wikimedia.org/wiki/File:Level_2_order_book_depth_char.png) — ảnh Markm131, CC0 1.0.

## 14. Bài học tiếp theo

[Cách xác định giá trong IPO (How an IPO is priced)](./11-how-an-ipo-is-priced.md) — tìm hiểu vì sao giá chào bán lần đầu có cơ chế hình thành khác với giá khớp trên thị trường thứ cấp.
