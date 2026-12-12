---
id: stock-beginners-s02-l012
title: "Sở giao dịch chứng khoán (Stock Exchanges)"
description: "Tìm hiểu vai trò của sở giao dịch, cách khớp lệnh mua và bán, thanh khoản và quá trình hoàn tất giao dịch."
order: 1
duration: 5
difficulty: beginner
language: vi
tags: [so-giao-dich, khop-lenh, thanh-khoan]
objectives:
  - Mô tả chức năng chính của sở giao dịch chứng khoán.
  - Phân biệt sở giao dịch, broker, thành viên bù trừ và cơ quan quản lý.
  - Giải thích nguyên lý khớp lệnh thông qua sổ lệnh mua và bán.
  - Phân tích giá chào mua, giá chào bán, chênh lệch giá và thanh khoản.
  - Nhận diện rủi ro khớp lệnh, rủi ro thanh toán và giới hạn của thị trường tập trung.
prerequisites:
  - "[Bài tập: Thị trường chứng khoán](../01-stocks-stock-market-basics/13-exercise-stock-market-basics-exercise.md)"
assessment: true
source: "Udemy 696616 — Stock Exchanges"
---

# Sở giao dịch chứng khoán (Stock Exchanges)

> [!SUMMARY] Một câu tóm tắt
> **Sở giao dịch chứng khoán** tổ chức thị trường có quy tắc để các lệnh mua và bán có thể gặp nhau, qua đó hỗ trợ hình thành giá, tạo điều kiện giao dịch và giám sát việc tuân thủ. **Khớp lệnh thành công không đồng nghĩa với việc tiền và chứng khoán đã được thanh toán xong.**

## 1. Tổng quan

Giả sử bạn muốn mua 100 cổ phiếu của một công ty, nhưng không quen bất kỳ cổ đông nào đang muốn bán. Làm thế nào để tìm được người bán? Ai xác định hai bên có chấp nhận cùng một mức giá hay không? Và điều gì xảy ra sau khi hệ thống thông báo lệnh đã khớp?

**Sở giao dịch chứng khoán** (*stock exchange*) giúp giải quyết phần cốt lõi của bài toán này: tạo ra một thị trường được tổ chức theo quy tắc công khai, nơi những lệnh đủ điều kiện có thể được tiếp nhận và so khớp. Nhà đầu tư cá nhân thường tham gia thông qua công ty chứng khoán, thay vì tự kết nối trực tiếp với hệ thống giao dịch của sở.

![Tòa nhà Sở Giao dịch Chứng khoán Thành phố Hồ Chí Minh (HOSE)](https://upload.wikimedia.org/wikipedia/commons/a/a1/Ho_Chi_Minh_stock_exchange.jpg "Hình 1. Trụ sở HOSE, một địa điểm gắn với hoạt động giao dịch chứng khoán tại Việt Nam")

*Hình 1. Sở Giao dịch Chứng khoán Thành phố Hồ Chí Minh (HOSE). Ảnh: [Syced, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_stock_exchange.jpg), giấy phép [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).*

Ở Việt Nam, **Sở Giao dịch Chứng khoán Việt Nam (VNX)** và các sở thành viên **HOSE, HNX** tham gia tổ chức, vận hành và giám sát thị trường theo phạm vi nhiệm vụ được pháp luật quy định. Trên thế giới, những sở quen thuộc khác là **NYSE**, **Nasdaq** (Hoa Kỳ), **NSE** và **BSE** (Ấn Độ). Mỗi thị trường có quy chế, sản phẩm và cơ chế giao dịch riêng; không nên áp dụng máy móc một quy tắc cho mọi sở.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Trình bày ít nhất ba chức năng của sở giao dịch chứng khoán.
- [ ] Phân biệt vai trò của nhà đầu tư, broker, sở giao dịch, tổ chức bù trừ và cơ quan quản lý.
- [ ] Đọc bảng sổ lệnh và xác định **bid**, **ask**, **spread**.
- [ ] Dự đoán một lệnh có thể khớp toàn bộ, khớp một phần hay tiếp tục chờ.
- [ ] Giải thích vì sao thanh khoản, giá khớp gần nhất và việc thanh toán không phải là những bảo đảm tuyệt đối.

## 3. Kiến thức cần chuẩn bị

- Bài liên quan: [Bài tập: Thị trường chứng khoán](../01-stocks-stock-market-basics/13-exercise-stock-market-basics-exercise.md).
- **Cổ phiếu (stock/share):** chứng khoán thể hiện quyền sở hữu một phần trong doanh nghiệp.
- **Thị trường sơ cấp:** nơi chứng khoán được phát hành để huy động vốn.
- **Thị trường thứ cấp:** nơi nhà đầu tư giao dịch chứng khoán đã phát hành với nhau. Đây là phạm vi chính của bài học.
- **Lệnh mua / bán:** chỉ dẫn giao dịch kèm số lượng, giá hoặc điều kiện thực hiện.

## 4. Thử đoán trước

Chưa cần tra cứu, hãy thử trả lời:

1. Nếu người mua chỉ chấp nhận **49.900 đồng**, còn người bán chỉ đồng ý bán từ **50.000 đồng**, hệ thống có tự động khớp giao dịch không?
2. Nếu một ứng dụng hiển thị giá khớp gần nhất là **50.000 đồng**, bạn có chắc mua được **10.000 cổ phiếu** tại đúng mức giá đó không?
3. Tại sao sau khi lệnh đã khớp, thị trường vẫn cần thêm hoạt động bù trừ và thanh toán?

## 5. Kiến thức cốt lõi

### 5.1. Sở giao dịch là gì và làm những việc gì?

Sở giao dịch là **hạ tầng tổ chức giao dịch chứng khoán theo các quy tắc chung**. Đây không phải công ty phát hành cổ phiếu, không phải tài khoản đầu tư của bạn và cũng không tự quyết định giá trị nội tại của mỗi doanh nghiệp.

Những chức năng quan trọng thường gồm:

1. **Tổ chức giao dịch:** duy trì hệ thống tiếp nhận, quản lý và so khớp lệnh theo cơ chế được công bố.
2. **Hỗ trợ hình thành giá:** tập hợp các lệnh và thông tin giao dịch để mức giá phản ánh tương tác giữa bên mua và bên bán.
3. **Cung cấp thông tin thị trường:** công bố các dữ liệu giá, khối lượng, kết quả giao dịch và thông tin liên quan theo quy định.
4. **Quản lý niêm yết và giám sát:** đặt ra hoặc triển khai yêu cầu đối với doanh nghiệp niêm yết, thành viên giao dịch và việc công bố thông tin trong phạm vi thẩm quyền.
5. **Phối hợp quản lý rủi ro:** kết nối với các thành viên và hạ tầng sau giao dịch nhằm hỗ trợ hoạt động thị trường có trật tự.

> [!NOTE] Phạm vi sản phẩm
> Tùy thị trường và từng sở, hệ thống có thể tổ chức giao dịch **cổ phiếu, trái phiếu, chứng chỉ quỹ giao dịch trên sàn (ETF), hợp đồng tương lai, quyền chọn** hoặc những sản phẩm được phép khác. Không phải mọi quỹ tương hỗ hay giao dịch ngoại hối đều diễn ra trên sở giao dịch cổ phiếu; nhiều sản phẩm giao dịch qua kênh khác.

![Sàn giao dịch bên trong New York Stock Exchange với các trạm giao dịch và màn hình điện tử](https://upload.wikimedia.org/wikipedia/commons/3/3e/NYSE127.jpg "Hình 2. Bên trong sàn NYSE; giao dịch hiện đại kết hợp con người và hạ tầng điện tử")

*Hình 2. Quang cảnh bên trong NYSE. Ảnh: [Ryan Lawler, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NYSE127.jpg), phạm vi công cộng (public domain). Hình ảnh sàn giao dịch không có nghĩa mọi lệnh đều được khớp trực tiếp bởi con người đứng tại đây.*

### 5.2. Những chủ thể tham gia thị trường

Nhà đầu tư, môi giới, sở giao dịch và cơ quan quản lý có thể xuất hiện trong cùng một giao dịch, nhưng **không thực hiện cùng một nhiệm vụ**.

| Chủ thể | Vai trò chính | Cách ghi nhớ |
|---|---|---|
| **Nhà đầu tư (investor)** | Quyết định mua, bán và mức giá chấp nhận | Người đưa ra nhu cầu |
| **Broker / công ty chứng khoán** | Mở tài khoản, tiếp nhận và xử lý hoặc chuyển lệnh theo quy định; cung cấp công cụ giao dịch | Cửa ngõ tiếp cận thị trường |
| **Sở giao dịch (exchange)** | Vận hành hạ tầng và quy tắc giao dịch | Nơi tổ chức thị trường |
| **Thành viên giao dịch (trading member)** | Chủ thể đáp ứng điều kiện để tham gia giao dịch tại sở; có thể là công ty chứng khoán | Đầu mối đủ điều kiện kết nối hệ thống |
| **Thành viên bù trừ (clearing member)** | Tham gia thực hiện nghĩa vụ bù trừ và quản lý nghĩa vụ thanh toán theo mô hình áp dụng | Hỗ trợ hoàn tất nghĩa vụ sau giao dịch |
| **Tổ chức bù trừ / lưu ký / thanh toán** | Xử lý kết quả giao dịch, nghĩa vụ chứng khoán và tiền theo cơ chế tương ứng | Hạ tầng sau khớp lệnh |
| **Cơ quan quản lý nhà nước** | Quản lý và giám sát việc tuân thủ pháp luật chứng khoán | Cơ quan giám sát pháp lý |

Một tổ chức có thể đảm nhiệm nhiều vai trò nếu được phép và đáp ứng yêu cầu. Tuy nhiên, **thành viên giao dịch** không tự động đồng nghĩa với **thành viên bù trừ**.

```mermaid
flowchart LR
    NDT["Nhà đầu tư"] -->|"Đặt lệnh"| BROKER["Broker / công ty chứng khoán"]
    BROKER -->|"Chuyển lệnh hợp lệ"| EX["Sở giao dịch / hệ thống khớp lệnh"]
    EX -->|"Kết quả khớp"| POST["Hạ tầng bù trừ và thanh toán"]
    POST -->|"Hoàn tất nghĩa vụ"| NDT
    REG["Cơ quan quản lý"] -.->|"Giám sát khuôn khổ pháp lý"| EX
    REG -.->|"Giám sát, quản lý"| BROKER
    classDef investor fill:#e8f1ff,stroke:#3269ad,color:#17355a,stroke-width:1.5px;
    classDef infrastructure fill:#e5f6ed,stroke:#27865d,color:#154b34,stroke-width:1.5px;
    classDef supervision fill:#fff3de,stroke:#ae751f,color:#603f0a,stroke-width:1.5px;
    class NDT,BROKER investor;
    class EX,POST infrastructure;
    class REG supervision;
```

*Sơ đồ 1. Luồng giao dịch ở mức khái quát. Đường nét đứt thể hiện giám sát, không phải tuyến chuyển lệnh. Quy trình chi tiết phụ thuộc thị trường và loại sản phẩm.*

### 5.3. Thành viên giao dịch, điều kiện tham gia và KYC

Sở giao dịch không cho mọi cá nhân tự ý kết nối hạ tầng giao dịch. **Thành viên giao dịch** cần đáp ứng các tiêu chuẩn được áp dụng, chẳng hạn yêu cầu về năng lực tài chính, nhân sự chuyên môn, hệ thống kỹ thuật, kiểm soát nội bộ và tuân thủ.

Đối với nhà đầu tư, broker thường thực hiện các bước nhận biết khách hàng (**KYC — Know Your Customer**) theo yêu cầu pháp luật: xác minh danh tính, thu thập thông tin cần thiết và triển khai các biện pháp tuân thủ liên quan. Tùy quốc gia, loại tài khoản và sản phẩm, thủ tục cụ thể có thể khác nhau.

Broker còn có thể cung cấp bảng giá, tin tức, báo cáo nghiên cứu và công cụ phân tích. Tuy nhiên, **việc có báo cáo phân tích không bảo đảm một giao dịch sinh lời**.

### 5.4. Vì sao giao dịch qua thị trường có tổ chức?

Thay vì phải tự tìm người mua và người bán, nhà đầu tư có thể tiếp cận một cơ chế giao dịch có quy tắc và có dữ liệu thị trường. Các lợi ích thường thấy là:

- **Khả năng tiếp cận đối ứng:** nhiều người tham gia có thể giúp tìm lệnh phù hợp thuận tiện hơn.
- **Tính minh bạch tương đối:** người tham gia có thể theo dõi giá chào mua, giá chào bán, giao dịch và thông tin được công bố.
- **Quy trình thống nhất:** các lệnh được xử lý theo quy tắc thay vì phụ thuộc hoàn toàn vào thương lượng riêng lẻ.
- **Cơ chế giám sát và quản lý rủi ro:** có quy định về thành viên, niêm yết và phối hợp sau giao dịch.

Những lợi ích này **không** đồng nghĩa với việc sàn bảo đảm giá tốt nhất trên tất cả các địa điểm giao dịch, bảo đảm luôn có đủ thanh khoản hoặc loại bỏ mọi rủi ro.

## 6. Cơ chế hoạt động: từ sổ lệnh đến thanh toán

### 6.1. Sổ lệnh, bid, ask và spread

**Sổ lệnh (order book)** thể hiện các lệnh mua và bán đang chờ theo những mức giá khác nhau.

- **Bid:** mức giá mà người mua sẵn sàng trả. *Best bid* là giá mua cao nhất đang chờ.
- **Ask / offer:** mức giá mà người bán sẵn sàng nhận. *Best ask* là giá bán thấp nhất đang chờ.
- **Bid–ask spread:** khoảng chênh lệch giữa hai mức giá tốt nhất.

**Ví dụ giả định** (cổ phiếu ABC; các con số chỉ để học cách đọc sổ lệnh):

| Bên mua: Khối lượng | Giá mua (đồng) | Giá bán (đồng) | Bên bán: Khối lượng |
|---:|---:|---:|---:|
| — | — | **50.000** | **100** |
| — | — | 50.100 | 150 |
| — | — | 50.200 | 300 |
| **100** | **49.900** | — | — |
| 200 | 49.800 | — | — |

Sổ lệnh đang có **best bid = 49.900 đồng** và **best ask = 50.000 đồng**. Vì người mua cao nhất vẫn trả thấp hơn mức người bán thấp nhất chấp nhận, **chưa có điều kiện giá để hai lệnh này khớp với nhau**.

$$
\text{Spread} = \text{Best ask} - \text{Best bid}
= 50.000 - 49.900 = 100\ \text{đồng}
$$

Biểu đồ dưới đây biểu diễn riêng **khối lượng bán đang chờ** tại ba mức giá bán trong bảng. Đây là **dữ liệu minh họa**, không phải dữ liệu thị trường trực tiếp.

```mermaid
xychart-beta
    title "Độ sâu bên bán của cổ phiếu ABC (giả định)"
    x-axis "Giá bán (đồng)" ["50.000", "50.100", "50.200"]
    y-axis "Số cổ phiếu chờ bán" 0 --> 350
    bar [100, 150, 300]
```

*Đồ thị 1. Càng muốn mua nhiều cổ phiếu ngay, lệnh mua càng có khả năng phải khớp qua nhiều mức giá bán. Đồ thị được vẽ trực tiếp bằng Mermaid trong Markdown, không sử dụng ảnh xuất từ Python.*

> [!TIP] Cách đọc nhanh bảng giá
> Bắt đầu từ **giá mua cao nhất** và **giá bán thấp nhất**. Sau đó kiểm tra **khối lượng còn chờ tại mỗi giá**. Đừng chỉ nhìn giá khớp gần nhất khi muốn mua hoặc bán một lượng lớn.

### 6.2. Khi nào lệnh được khớp?

Với **lệnh giới hạn mua (buy limit)**, mức giá đặt lệnh là **giá tối đa** người mua chấp nhận. Với **lệnh giới hạn bán (sell limit)**, mức giá đặt lệnh là **giá tối thiểu** người bán chấp nhận.

Một lệnh mua có thể khớp khi mức giá giới hạn mua đủ cao để gặp một lệnh bán phù hợp, đồng thời thỏa mãn các điều kiện giao dịch khác. Trong mô hình khớp lệnh liên tục phổ biến, **ưu tiên giá rồi đến thời gian** giúp xác định thứ tự xét lệnh; từng sở có thể có loại lệnh và nguyên tắc đặc thù.

```mermaid
flowchart TD
    START["Nhận lệnh mua giới hạn"] --> CHECK{"Giá mua tối đa >= giá bán thấp nhất?"}
    CHECK -->|"Không"| WAIT["Lệnh chưa khớp: chờ / sửa / hủy theo quy định"]
    CHECK -->|"Có"| FILL["Khớp khối lượng khả dụng theo ưu tiên"]
    FILL --> LEFT{"Còn khối lượng mua chưa khớp?"}
    LEFT -->|"Không"| DONE["Hoàn tất khớp lệnh"]
    LEFT -->|"Có, còn giá bán phù hợp"| FILL
    LEFT -->|"Có, hết đối ứng phù hợp"| WAIT
    classDef start fill:#e8f1ff,stroke:#3c70b1,color:#1c3e68;
    classDef decision fill:#fff1d6,stroke:#b88422,color:#6b4711;
    classDef success fill:#e4f5e9,stroke:#27885b,color:#174b32;
    classDef waiting fill:#fbe9e9,stroke:#c45f5f,color:#742e2e;
    class START start;
    class CHECK,LEFT decision;
    class FILL,DONE success;
    class WAIT waiting;
```

*Sơ đồ 2. Logic đơn giản hóa cho lệnh mua giới hạn trong phiên khớp lệnh liên tục. Lệnh thị trường, phiên định kỳ, điều kiện lệnh hoặc quy tắc từng thị trường có thể khác.*

Một **lệnh thị trường (market order)** thường ưu tiên khả năng thực hiện so với việc cố định mức giá. Vì thế nó **không bảo đảm giá khớp**. Lệnh giới hạn kiểm soát mức giá nhưng **không bảo đảm sẽ được khớp**.

### 6.3. Thanh khoản và giới hạn của giá niêm yết

**Thanh khoản (liquidity)** nói về khả năng mua hoặc bán tương đối nhanh với khối lượng mong muốn mà không gây tác động quá lớn lên giá. Một thị trường có thanh khoản tốt thường có nhiều lệnh đối ứng ở các mức giá gần nhau, nhưng thanh khoản **thay đổi theo thời điểm**.

Để đánh giá một giao dịch, hãy phân biệt:

| Khái niệm | Trả lời câu hỏi gì? | Điều cần nhớ |
|---|---|---|
| **Giá khớp gần nhất (last traded price)** | Giao dịch gần đây xảy ra ở giá nào? | Không phải lời chào mua/bán còn hiệu lực |
| **Best bid / best ask** | Mức mua cao nhất và bán thấp nhất đang chờ là bao nhiêu? | Có thể thay đổi ngay khi có lệnh mới |
| **Độ sâu sổ lệnh (market depth)** | Có bao nhiêu cổ phiếu chờ mua/bán ở các mức giá? | Khối lượng lớn có thể khớp qua nhiều mức giá |
| **Spread** | Khoảng cách giữa best ask và best bid? | Spread thấp có thể hữu ích nhưng không tự nó bảo đảm thanh khoản tốt |

> [!WARNING] Hai giới hạn quan trọng
> **(1)** Giá gần nhất không phải giá bảo đảm giao dịch được cho mọi khối lượng. **(2)** Thanh khoản cao không bảo đảm tránh lỗ, không bảo đảm khớp ngay khi thị trường biến động và không loại bỏ khả năng trượt giá.

### 6.4. Khớp lệnh khác với bù trừ và thanh toán

Hệ thống thông báo một lệnh đã **khớp (execution)** tức là bên mua và bên bán đã có giao dịch được ghi nhận. Nhưng việc thực hiện nghĩa vụ liên quan đến tiền và chứng khoán là **giai đoạn sau giao dịch**.

- **Bù trừ (clearing):** xác định, đối chiếu và quản lý các nghĩa vụ phát sinh từ giao dịch theo mô hình thị trường.
- **Thanh toán (settlement):** hoàn tất việc chuyển giao tiền và chứng khoán theo quy tắc áp dụng.
- **Rủi ro thanh toán (settlement risk):** rủi ro một bên không thực hiện đầy đủ nghĩa vụ giao tiền hoặc giao chứng khoán khi đến hạn.

Tại Việt Nam, **VSDC — Tổng công ty Lưu ký và Bù trừ chứng khoán Việt Nam** là hạ tầng quan trọng trong hoạt động đăng ký, lưu ký, bù trừ và thanh toán chứng khoán. Tại các thị trường khác, cơ cấu tổ chức và cơ chế xử lý có thể khác.

```mermaid
sequenceDiagram
    autonumber
    participant I as Nhà đầu tư
    participant B as Broker
    participant E as Sở / hệ thống giao dịch
    participant C as Hạ tầng bù trừ, thanh toán
    I->>B: Gửi lệnh mua / bán
    B->>B: Kiểm tra điều kiện lệnh và tài khoản
    B->>E: Chuyển lệnh hợp lệ
    E->>E: So khớp theo quy tắc
    E-->>B: Báo kết quả giao dịch
    B-->>I: Thông báo khớp lệnh
    E->>C: Chuyển dữ liệu giao dịch
    C->>C: Xử lý nghĩa vụ bù trừ, thanh toán
    C-->>B: Trạng thái hoàn tất theo quy trình
    B-->>I: Cập nhật trạng thái và tài sản
```

*Sơ đồ 3. Vòng đời giao dịch điển hình, minh họa ở mức khái quát. Không suy ra một thời hạn thanh toán cố định từ sơ đồ này.*

Các sở giao dịch còn phối hợp công bố hoặc chuyển tiếp thông tin về **sự kiện doanh nghiệp (corporate actions)**, chẳng hạn chia cổ tức, quyền mua hoặc thay đổi thông tin niêm yết. Tuy nhiên, **sở giao dịch không nhất thiết là đơn vị trực tiếp trả cổ tức** cho từng nhà đầu tư; quá trình đó có thể có doanh nghiệp phát hành, tổ chức lưu ký và các thành viên liên quan.

## 7. Ví dụ minh họa có lời giải

### 7.1. Khớp đủ khối lượng ở một mức giá

Giả sử sổ lệnh của ABC có **100 cổ phiếu chờ bán tại 50.000 đồng**; giá mua cao nhất đang chờ là **49.900 đồng**.

**Bài toán:** Một nhà đầu tư gửi lệnh **mua giới hạn 100 cổ phiếu tại 50.000 đồng**.

1. **Kiểm tra giá:** 50.000 đồng (giá tối đa người mua chấp nhận) bằng giá bán thấp nhất 50.000 đồng. Điều kiện giá được đáp ứng.
2. **Kiểm tra khối lượng:** Lệnh bán có 100 cổ phiếu, đủ đáp ứng toàn bộ lệnh mua mới.
3. **Kết quả:** Giả định không có lệnh cạnh tranh hoặc điều kiện khác cản trở, **100 cổ phiếu có thể khớp tại 50.000 đồng/cổ phiếu**.

Tổng giá trị giao dịch trước phí, thuế (nếu có):

$$
100 \times 50.000 = 5.000.000\ \text{đồng}
$$

Nếu nhà đầu tư chỉ đặt giá mua giới hạn **49.900 đồng**, trong tình huống chưa có lệnh bán nào ở mức này, lệnh mua **không khớp ngay** và có thể tiếp tục chờ theo hiệu lực lệnh.

### 7.2. Khớp nhiều mức giá và tính giá bình quân

Xét sổ lệnh bán minh họa ở Mục 6.1:

| Giá bán (đồng) | Khối lượng chờ bán |
|---:|---:|
| 50.000 | 100 |
| 50.100 | 150 |
| 50.200 | 300 |

**Bài toán:** Nhà đầu tư đặt **lệnh mua giới hạn 200 cổ phiếu ở 50.100 đồng**.

- **Bước 1:** Khớp 100 cổ phiếu ở 50.000 đồng — đây là mức bán thấp nhất.
- **Bước 2:** Cần thêm 100 cổ phiếu, nên tiếp tục khớp 100 cổ phiếu ở 50.100 đồng.
- **Bước 3:** Lệnh mua đủ 200 cổ phiếu. Tại mức bán 50.100 đồng còn **50 cổ phiếu** đang chờ, nếu không có giao dịch khác.

Tổng giá trị và giá mua bình quân theo khối lượng (**VWAP** của riêng giao dịch giả định):

$$
\begin{aligned}
\text{Giá trị} &= 100\times50.000 + 100\times50.100 \\
&= 10.010.000\ \text{đồng}\\
\text{Giá bình quân} &= \frac{10.010.000}{200} = 50.050\ \text{đồng/cổ phiếu}
\end{aligned}
$$

**Điểm quan trọng:** Đặt lệnh mua giới hạn **50.100 đồng** không có nghĩa toàn bộ lệnh phải khớp ở đúng 50.100 đồng. Nó chỉ đặt trần giá mua; một phần có thể khớp ở **giá tốt hơn** khi có lệnh bán phù hợp.

## 8. Thực hành

**Bài tự làm — Sổ lệnh của cổ phiếu XYZ (giả định):**

- Giá mua cao nhất đang chờ: **24.500 đồng**, khối lượng **200 cổ phiếu**.
- Giá bán thấp nhất đang chờ: **24.600 đồng**, khối lượng **150 cổ phiếu**.
- Một nhà đầu tư gửi lệnh **mua giới hạn 100 cổ phiếu tại 24.600 đồng**.

Hãy tự trả lời:

- [ ] Lệnh mới có thể khớp ngay không? Vì sao?
- [ ] Số lượng tối đa có thể khớp theo dữ kiện là bao nhiêu?
- [ ] Sau khi khớp, lệnh bán còn lại bao nhiêu cổ phiếu?
- [ ] Nếu nhà đầu tư muốn mua **160 cổ phiếu** nhưng không có lệnh bán khác ở mức 24.600 đồng trở xuống, phần chưa khớp là bao nhiêu?

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1:** Có thể khớp vì giá mua tối đa 24.600 đồng bằng giá bán thấp nhất 24.600 đồng, giả định đáp ứng các điều kiện giao dịch khác.

**Câu 2:** Có thể khớp 100 cổ phiếu; lệnh mua mới chỉ cần 100 và bên bán có đủ 150.

**Câu 3:** Bên bán còn **150 − 100 = 50 cổ phiếu** ở mức 24.600 đồng.

**Câu 4:** Nếu lệnh mới mua 160 cổ phiếu, tối đa **150 cổ phiếu** khớp với lệnh bán đã biết; **10 cổ phiếu** còn lại chưa có đối ứng phù hợp và có thể chờ theo điều kiện lệnh. Không được tự suy diễn rằng 10 cổ phiếu cũng khớp khi đề bài không cung cấp bên bán tiếp theo.

</details>

## 9. Những lỗi thường gặp

| Nhầm lẫn | Cách hiểu đúng |
|---|---|
| **Sở giao dịch chính là broker.** | Broker là trung gian tiếp nhận, xử lý hoặc chuyển lệnh; sở tổ chức cơ chế giao dịch. |
| **Sàn tự chọn giá cổ phiếu.** | Sàn thiết lập quy tắc; lệnh, giao dịch và điều kiện cung cầu đóng vai trò hình thành giá. |
| **Giá khớp gần nhất là giá mua được ngay.** | Cần xem best ask, số lượng sẵn có và điều kiện thị trường hiện tại. |
| **Lệnh giới hạn luôn được khớp đúng giá đặt.** | Giá giới hạn là ngưỡng chấp nhận; lệnh có thể khớp giá tốt hơn, một phần hoặc không khớp. |
| **Thanh khoản cao nghĩa là không có rủi ro.** | Thanh khoản giúp giao dịch thuận tiện hơn, không bảo đảm giá hoặc lợi nhuận. |
| **Khớp lệnh xong tức là đã thanh toán xong.** | Sau khớp còn các bước bù trừ, thanh toán và cập nhật quyền sở hữu. |
| **Mọi chứng khoán đều giao dịch trên cùng một sở.** | Từng thị trường có nhiều địa điểm, cơ chế và loại sản phẩm khác nhau. |

## 10. Giải thích bằng lời của bạn

Không nhìn lên phần lý thuyết, hãy hoàn thành bốn câu sau:

1. **Định nghĩa:** Sở giao dịch chứng khoán giúp giải quyết vấn đề gì cho người mua và người bán?
2. **Cơ chế:** Tại sao best bid thấp hơn best ask thường đồng nghĩa với việc chưa có khớp lệnh giữa hai mức chào đó?
3. **Ví dụ của tôi:** Hãy tự tạo bảng có hai giá mua và hai giá bán, sau đó mô tả một lệnh có thể khớp.
4. **Chỗ dễ nhầm:** Vì sao thông báo khớp lệnh không đủ để kết luận toàn bộ tiền và chứng khoán đã được chuyển giao?

## 11. Câu hỏi ôn tập

**Hướng dẫn:** Làm các câu trước khi nhìn đáp án. Câu 1–8 là trắc nghiệm kiến thức và tình huống; câu 9–13 kiểm tra **Đúng / Sai**. Với câu ghi **“Chọn nhiều”**, chọn tất cả phương án đúng.

### Câu 1

Một nhà đầu tư muốn mua cổ phiếu nhưng không biết ai đang muốn bán. Vai trò phù hợp nhất của sở giao dịch là gì?

A. Tổ chức hệ thống và quy tắc để các lệnh đủ điều kiện có thể gặp nhau.  
B. Bảo đảm người mua luôn tìm được cổ phiếu rẻ hơn giá thị trường.  
C. Cấp tiền cho mọi người mua cổ phiếu.  
D. Tự định giá nội tại doanh nghiệp và buộc mọi người giao dịch ở mức đó.

**Đáp án:** A. **Giải thích:** Sở giao dịch tạo hạ tầng và cơ chế so khớp. Nó không bảo đảm giá rẻ, cấp vốn mặc định hoặc quyết định giá trị nội tại thay thị trường.

### Câu 2

Vai trò nào mô tả đúng nhất **broker / công ty chứng khoán** trong giao dịch cổ phiếu thông thường?

A. Luôn là bên bán đối ứng với mọi nhà đầu tư.  
B. Là cơ quan ban hành luật chứng khoán.  
C. Tiếp nhận, xử lý hoặc chuyển lệnh của khách hàng theo quy định.  
D. Tự thực hiện toàn bộ chức năng của sở và hạ tầng thanh toán.

**Đáp án:** C. **Giải thích:** Broker là kênh tiếp cận và xử lý lệnh cho khách hàng, không đồng nhất với cơ quan quản lý hoặc toàn bộ hạ tầng thị trường.

### Câu 3

Sổ lệnh có **best bid = 32.000 đồng** và **best ask = 32.100 đồng**. Một lệnh mua giới hạn mới ở **32.000 đồng** xuất hiện. Điều gì đúng nhất nếu không có lệnh bán khác?

A. Lệnh chắc chắn khớp ở 32.100 đồng.  
B. Lệnh chưa đạt mức giá chào bán thấp nhất nên có thể tiếp tục chờ.  
C. Người bán bắt buộc phải giảm giá xuống 32.000 đồng.  
D. Sở giao dịch phải tự bán cổ phiếu cho người mua.

**Đáp án:** B. **Giải thích:** Giá mua tối đa 32.000 đồng thấp hơn giá bán thấp nhất 32.100 đồng, nên chưa đáp ứng điều kiện giá để khớp với lệnh bán đã biết.

### Câu 4

Một lệnh mua giới hạn **200 cổ phiếu tại 50.100 đồng** gặp sổ lệnh bán có **100 cổ phiếu tại 50.000 đồng** và **150 cổ phiếu tại 50.100 đồng**. Giả định không có lệnh cạnh tranh, giá bình quân khớp là bao nhiêu?

A. 50.000 đồng/cổ phiếu.  
B. 50.100 đồng/cổ phiếu.  
C. 50.150 đồng/cổ phiếu.  
D. 50.050 đồng/cổ phiếu.

**Đáp án:** D. **Giải thích:** Khớp 100 × 50.000 và 100 × 50.100; lấy tổng 10.010.000 đồng chia 200 cổ phiếu được 50.050 đồng/cổ phiếu.

### Câu 5

Những phát biểu nào mô tả **đúng về thanh khoản**? (**Chọn nhiều**)

A. Liên quan đến khả năng giao dịch với tác động giá không quá lớn.  
B. Bảo đảm cổ phiếu không thể giảm giá.  
C. Độ sâu sổ lệnh tốt có thể giúp hấp thụ lệnh lớn ở những mức giá gần nhau.  
D. Mọi cổ phiếu niêm yết luôn có mức thanh khoản bằng nhau.

**Đáp án:** A, C. **Giải thích:** Thanh khoản phản ánh sự thuận tiện và tác động giá khi giao dịch; nó không loại bỏ thua lỗ hoặc làm mọi mã chứng khoán giống nhau.

### Câu 6

Một lệnh mua được hệ thống báo **“đã khớp”**. Kết luận nào chính xác nhất?

A. Người mua chắc chắn đã có thể rút toàn bộ chứng khoán ngay lập tức.  
B. Không còn bất cứ rủi ro nào phát sinh.  
C. Giao dịch được ghi nhận nhưng còn các bước bù trừ, thanh toán theo quy trình.  
D. Sở giao dịch đã thay doanh nghiệp trả cổ tức cho nhà đầu tư.

**Đáp án:** C. **Giải thích:** Khớp lệnh thuộc giai đoạn thực hiện giao dịch; bù trừ và thanh toán là các giai đoạn tiếp theo.

### Câu 7

Sổ lệnh bán có **150 cổ phiếu tại 24.600 đồng**, không có lệnh bán nào khác ở mức giá đó hoặc thấp hơn. Lệnh mua giới hạn **160 cổ phiếu tại 24.600 đồng** có thể đạt kết quả nào?

A. Khớp 150 cổ phiếu, còn 10 cổ phiếu chưa khớp.  
B. Khớp đủ 160 cổ phiếu vì giá mua bằng giá bán.  
C. Không khớp cổ phiếu nào vì số lượng mua lớn hơn số lượng bán.  
D. Sở tự tạo thêm 10 cổ phiếu cho người mua.

**Đáp án:** A. **Giải thích:** 150 cổ phiếu đáp ứng điều kiện giá và khối lượng đã biết; phần thiếu 10 cổ phiếu không có đối ứng phù hợp.

### Câu 8

Vì sao công ty chứng khoán và thành viên giao dịch thường phải đáp ứng các điều kiện tham gia thị trường?

A. Để bảo đảm mọi khuyến nghị đầu tư đều đúng.  
B. Để hỗ trợ năng lực vận hành, tuân thủ và quản lý rủi ro cho hệ thống giao dịch.  
C. Để được tự ý thay đổi mọi mức giá trên sổ lệnh.  
D. Để không cần thực hiện nhận biết khách hàng theo quy định.

**Đáp án:** B. **Giải thích:** Những điều kiện về tài chính, chuyên môn, kỹ thuật và tuân thủ nhằm hỗ trợ sự an toàn, trật tự của thị trường, không nhằm bảo đảm lợi nhuận.

### Câu 9

**Đúng hay Sai:** “Best ask là mức giá bán thấp nhất hiện đang được chào bán trong sổ lệnh được xét.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Best ask chính là giá bán thấp nhất đang chờ; đó không nhất thiết là giá của giao dịch gần nhất.

### Câu 10

**Đúng hay Sai:** “Lệnh mua giới hạn đặt ở 50.100 đồng luôn phải khớp ở đúng 50.100 đồng, không được thấp hơn.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** 50.100 đồng là giá **mua tối đa**; lệnh có thể khớp ở 50.000 đồng nếu có lệnh bán phù hợp và quy tắc thực hiện cho phép.

### Câu 11

**Đúng hay Sai:** “Một tổ chức có thể vừa là thành viên giao dịch vừa là thành viên bù trừ nếu đáp ứng các điều kiện của thị trường.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Hai vai trò có nhiệm vụ khác nhau nhưng có thể cùng được thực hiện bởi một tổ chức đủ điều kiện.

### Câu 12

**Đúng hay Sai:** “Khi cổ phiếu có thanh khoản cao, nhà đầu tư không còn nguy cơ bị thua lỗ do biến động giá.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Thanh khoản không loại bỏ rủi ro giảm giá; nó chủ yếu liên quan khả năng mua bán và tác động của giao dịch lên giá.

### Câu 13

**Đúng hay Sai:** “Rủi ro thanh toán bao gồm khả năng một bên không giao tiền hoặc chứng khoán đúng nghĩa vụ khi đến hạn.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Đây chính là một dạng rủi ro thanh toán; vì vậy thị trường cần các quy trình và hạ tầng xử lý nghĩa vụ sau giao dịch.

## 12. Tóm tắt kiến thức

- **Sở giao dịch** cung cấp hạ tầng, nguyên tắc tổ chức và giám sát hoạt động giao dịch trong phạm vi thẩm quyền.
- **Broker** giúp nhà đầu tư tiếp cận thị trường; **thành viên giao dịch**, **thành viên bù trừ**, **cơ quan quản lý** có các chức năng riêng.
- **Best bid** là mức chào mua cao nhất; **best ask** là mức chào bán thấp nhất; **spread** là chênh lệch giữa hai mức đó.
- **Lệnh giới hạn** xác định mức giá chấp nhận tối đa/tối thiểu nhưng không bảo đảm khớp; một lệnh có thể khớp **toàn bộ, một phần hoặc không khớp**.
- **Thanh khoản** liên quan khả năng giao dịch với tác động giá tương đối nhỏ, không phải bảo đảm lợi nhuận.
- **Khớp lệnh** và **bù trừ – thanh toán** là các bước khác nhau; quá trình hoàn tất giao dịch giúp quản lý rủi ro chuyển giao tiền và chứng khoán.

**Kiểm tra nhanh 30 giây:** Nếu một người chỉ chấp nhận mua ở **49.900 đồng** còn người kia chỉ chấp nhận bán từ **50.000 đồng**, hai lệnh đó **chưa khớp**. Nếu xuất hiện lệnh mua giới hạn **50.000 đồng** với khối lượng đủ, lệnh mới **có thể khớp** với bên bán ở mức 50.000 đồng khi thỏa mãn các điều kiện khác.

## 13. Tài liệu tham khảo và nguồn ảnh

**Tài liệu đọc thêm:**

1. [Investor.gov — Market Participants](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/market-participants) — các chủ thể tham gia thị trường chứng khoán.
2. [Investor.gov — Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14) — lệnh thị trường, lệnh giới hạn và giới hạn về giá khớp.
3. [Investor.gov — Bid Price / Ask Price](https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price) — khái niệm chào mua và chào bán.
4. [Investor.gov — Liquidity](https://www.investor.gov/introduction-investing/investing-basics/glossary/liquidity-or-marketability) — khái niệm thanh khoản.
5. [Investor.gov — Executing an Order](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order) — đường đi và nơi thực hiện lệnh.
6. [VNX — Chức năng, nhiệm vụ](https://vnx.vn/vi/chuc-nang-nhiem-vu) — vai trò của VNX, HOSE và HNX.
7. [VSDC — Tổng công ty Lưu ký và Bù trừ chứng khoán Việt Nam](https://www.vsd.vn/) — thông tin về đăng ký, lưu ký, bù trừ và thanh toán chứng khoán.
8. **Udemy 696616 — Stock Exchanges** — nội dung bài giảng về vai trò sở giao dịch, thành viên thị trường, thanh khoản và rủi ro thanh toán.

**Nguồn ảnh và quyền sử dụng:**

- **Hình 1 (HOSE):** [Syced, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_stock_exchange.jpg), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
- **Hình 2 (NYSE):** [Ryan Lawler, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NYSE127.jpg), public domain.
- **Sơ đồ 1–3 và Đồ thị 1:** mã Mermaid nằm trực tiếp trong file Markdown, sử dụng **dữ liệu giả định** nhằm giải thích nguyên lý, không phải tín hiệu đầu tư hoặc dữ liệu giá thời gian thực.

## 14. Bài học tiếp theo

[Trung gian tài chính trong giao dịch cổ phiếu (Financial Intermediaries in Stock Trading)](02-financial-intermediaries-in-stock-trading.md) — tìm hiểu sâu hơn cách broker, thành viên thị trường và các đơn vị sau giao dịch phối hợp để thực hiện trọn vẹn một giao dịch chứng khoán.
