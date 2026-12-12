---
id: stock-beginners-s03-l016
title: "Bắt đầu giao dịch trên thị trường chứng khoán (How can I start trading in the stock market)"
description: "Mở tài khoản, chuẩn bị lệnh và giải thích toàn bộ vòng đời giao dịch từ đặt lệnh, kiểm soát rủi ro, khớp lệnh đến bù trừ và thanh toán."
order: 1
difficulty: beginner
language: vi
tags: [bat-dau-giao-dich, tai-khoan, broker, trade-lifecycle, order-routing, clearing, settlement, quan-tri-rui-ro]
objectives:
  - Liệt kê các bước mở tài khoản và chuẩn bị giao dịch.
  - Phân biệt lệnh thị trường và lệnh giới hạn.
  - Giải thích bốn giai đoạn của vòng đời giao dịch chứng khoán.
  - Tính số tiền cần dành cho một lệnh mua và xác định khối lượng chưa khớp.
  - Phân biệt khớp lệnh, bù trừ và thanh toán.
prerequisites:
  - Hiểu vai trò của sở giao dịch và trung gian chứng khoán.
assessment: true
source: "Udemy 696616 — How can I start trading in the stock market"
---

# Bắt đầu giao dịch trên thị trường chứng khoán (How can I start trading in the stock market)

> [!SUMMARY] Một câu tóm tắt
> Để bắt đầu giao dịch, nhà đầu tư cần mở tài khoản tại công ty chứng khoán, chuyển tiền vào tài khoản và hiểu cách một lệnh được kiểm tra, chuyển tới thị trường, khớp, bù trừ và thanh toán.

## 1. Tổng quan

Khi nhấn nút **Mua** trên ứng dụng chứng khoán, bạn chưa lập tức hoàn tất việc nhận cổ phiếu. Phía sau thao tác này là một chuỗi hoạt động kết nối nhà đầu tư, công ty chứng khoán, nơi thực thi lệnh và hệ thống hậu giao dịch. Mỗi thành phần đảm nhận một nhiệm vụ riêng để lệnh được thực hiện và nghĩa vụ giao nhận tài sản được hoàn tất.

Bài học tập trung vào **Trade Life Cycle (vòng đời giao dịch)** đối với giao dịch cổ phiếu thông thường bằng tiền có sẵn, không sử dụng ký quỹ hay bán khống. Đây là mô hình nhập môn; quy trình chi tiết thay đổi theo thị trường, loại tài khoản và quy định áp dụng. Nội dung phục vụ học tập, không phải khuyến nghị đầu tư.

![Bên trong sàn giao dịch chứng khoán New York với các màn hình và trạm giao dịch](https://upload.wikimedia.org/wikipedia/commons/3/3e/NYSE127.jpg "Sàn giao dịch NYSE, năm 2008")

*Hình 1. Sàn giao dịch NYSE, ảnh của Ryan Lawler (2008), phạm vi công cộng. [Trang ảnh và thông tin quyền sử dụng](https://commons.wikimedia.org/wiki/File:NYSE127.jpg). Ảnh mang tính minh họa lịch sử, không có nghĩa mọi lệnh hiện nay đều được xử lý trên sàn vật lý.*

## 2. Mục tiêu học tập

- [ ] Mô tả các bước chuẩn bị trước lệnh đầu tiên.
- [ ] Phân biệt mục tiêu giao dịch với mục tiêu tài chính dài hạn.
- [ ] Xác định thông tin cần nhập khi tạo lệnh.
- [ ] Giải thích vì sao broker cần kiểm tra và giữ tiền hoặc chứng khoán.
- [ ] Phân biệt lệnh được tiếp nhận, khớp một phần và khớp toàn bộ.
- [ ] Phân biệt Trade Execution, Clearing và Settlement.
- [ ] Tính được giá trị lệnh, tiền giao dịch và lượng cổ phiếu còn chờ khớp trong ví dụ đơn giản.

## 3. Kiến thức cần chuẩn bị

**Broker** là nhà môi giới chứng khoán, thường là công ty chứng khoán cung cấp tài khoản và dịch vụ nhận, chuyển hoặc tổ chức thực thi lệnh của khách hàng. **Exchange** là sở giao dịch, nơi tổ chức thị trường theo các quy tắc xác định. **Clearing** và **Settlement** là các hoạt động hậu giao dịch để xác định nghĩa vụ và hoàn tất việc giao nhận tiền, chứng khoán.

Bạn không cần biết phân tích kỹ thuật hay định giá cổ phiếu để học quy trình này. Nếu đang theo dõi chuỗi bài, có thể ôn lại [Quiz về sở giao dịch chứng khoán](../02-exchanges-intermediaries-index/05-quiz-stock-exchange-quiz.md).

## 4. Thử đoán trước

1. Bạn có 5 triệu đồng nhưng đặt hai lệnh mua, mỗi lệnh trị giá 4 triệu đồng. Vì sao hệ thống không nên cho phép dùng cùng một khoản tiền hai lần?
2. Nếu bạn đặt mua 100 cổ phiếu nhưng hiện chỉ có 60 cổ phiếu được chào bán ở mức giá phù hợp, chuyện gì có thể xảy ra?
3. Khi nhận được thông báo khớp lệnh, có chắc chắn quá trình thanh toán đã hoàn tất không?

## 5. Kiến thức cốt lõi — Các module và bài học

| Module | Bài học | Kết quả cần đạt |
|---|---|---|
| 1. Chuẩn bị giao dịch | [5.1. Mở tài khoản](#51-module-1--chuẩn-bị-giao-dịch) | Biết các bước trước khi đặt lệnh |
| 2. Khởi tạo lệnh | [5.2. Trade Order Initiation](#52-module-2--khởi-tạo-lệnh) | Biết nhập mã, chiều, lượng và loại lệnh |
| 3. Kiểm soát rủi ro | [5.3. Risk Management & Order Routing](#53-module-3--kiểm-soát-rủi-ro-và-chuyển-lệnh) | Hiểu kiểm tra, giữ tài sản và chuyển lệnh |
| 4. Thực thi giao dịch | [5.4. Order Matching & Trade Execution](#54-module-4--khớp-lệnh-và-thực-thi) | Hiểu khớp toàn bộ, một phần, chưa khớp |
| 5. Hậu giao dịch | [5.5. Clearing & Settlement](#55-module-5--bù-trừ-và-thanh-toán) | Phân biệt nghĩa vụ và giao nhận tài sản |

### 5.1. Module 1 — Chuẩn bị giao dịch

#### 5.1.1. Bài học 1 — Mở tài khoản giao dịch

Nhà đầu tư cá nhân thường không tự gửi lệnh trực tiếp tới sở giao dịch. Thay vào đó, họ mở tài khoản tại broker được phép cung cấp dịch vụ ở thị trường mình tham gia. Broker hướng dẫn các thủ tục xác minh danh tính, ký hợp đồng và thiết lập tài khoản theo quy định.

```mermaid
flowchart TD
    A["Xác định mục tiêu và thị trường"] --> B["Kiểm tra broker và biểu phí"]
    B --> C["Hoàn tất hồ sơ mở tài khoản"]
    C --> D["Tài khoản được kích hoạt"]
    D --> E["Chuyển tiền và kiểm tra sức mua"]
    E --> F["Sẵn sàng tạo lệnh"]
    classDef prep fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef done fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B,C,D,E prep
    class F done
```

*Hình 2. Quy trình chuẩn bị tài khoản. Kích hoạt tài khoản không đồng nghĩa tài khoản đã có đủ sức mua.*

Khi lựa chọn broker, cần phân biệt chất lượng dịch vụ với lời quảng cáo về lợi nhuận.

| Tiêu chí | Nội dung cần kiểm tra |
|---|---|
| Pháp lý | Giấy phép, phạm vi hoạt động, thông tin cơ quan quản lý |
| Chi phí | Phí giao dịch, phí dịch vụ và các khoản phát sinh nếu có |
| Thực thi | Cách xử lý lệnh, thông báo khớp lệnh và gián đoạn |
| Bảo mật | Xác thực tài khoản, quy trình xử lý sự cố |
| Tài sản | Cơ chế quản lý tiền, chứng khoán và điều kiện rút/chuyển |

Tìm hiểu thêm tại [hướng dẫn mở tài khoản của Investor.gov](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-43) (bối cảnh Hoa Kỳ) và [Ủy ban Chứng khoán Nhà nước Việt Nam](https://ssc.gov.vn/).

#### 5.1.2. Bài học 2 — Nạp tiền và hiểu sức mua

Sau khi tài khoản được thiết lập, nhà đầu tư chuyển tiền theo hướng dẫn chính thức của broker. **Sức mua (Buying Power)** là khả năng đặt lệnh mua theo điều kiện của tài khoản; không nhất thiết bằng tổng giá trị tài sản đang hiển thị.

Ví dụ: tài khoản tiền mặt có 10 triệu đồng, trong đó 4 triệu đồng đang được dành cho một lệnh chờ, thì tiền chưa dành cho lệnh còn 6 triệu đồng, giả sử không có khoản hạn chế khác và chưa tính phí.

Mục tiêu học thao tác khác với mục tiêu kiếm lợi nhuận. Một tài khoản mô phỏng có thể giúp làm quen giao diện, nhưng không tái hiện hoàn toàn thanh khoản và trượt giá thực tế.

> [!WARNING] Cảnh báo
> Giao dịch cổ phiếu có thể gây thua lỗ. Tiền dành cho sinh hoạt và quỹ khẩn cấp không phù hợp để đem thử nghiệm giao dịch. Tài khoản ký quỹ có cơ chế sức mua và rủi ro khác với ví dụ tiền mặt trong bài.

### 5.2. Module 2 — Khởi tạo lệnh

#### 5.2.1. Bài học 3 — Trade Order Initiation

**Trade Order Initiation** là bước nhà đầu tư tạo và gửi yêu cầu giao dịch cho broker. Một lệnh thông thường cần xác định mã chứng khoán, chiều mua/bán, số lượng và loại lệnh. Nếu dùng lệnh giới hạn, nhà đầu tư còn chỉ định mức giá giới hạn.

| Trường | Ví dụ giả định | Ý nghĩa |
|---|---|---|
| Symbol | XYZ | Mã cổ phiếu |
| Side | Buy | Chiều giao dịch: mua |
| Quantity | 100 | Số cổ phiếu |
| Order type | Limit | Lệnh giới hạn |
| Limit price | 50.000 đồng | Giá mua tối đa cho mỗi cổ phiếu |

Với lệnh mua giới hạn, giá trị tối đa trước phí được tính bằng:

$$
V_{\max}=Q\times P_{\text{limit}}
$$

Trong đó $Q$ là số cổ phiếu và $P_{\text{limit}}$ là mức giá giới hạn trên mỗi cổ phiếu. Khoản cần dành cho lệnh có thể gồm cả phí ước tính và các khoản khác theo quy định của broker.

#### 5.2.2. Bài học 4 — Market Order và Limit Order

**Market Order (lệnh thị trường)** ưu tiên thực thi theo giá đang có trên thị trường, nhưng không bảo đảm một mức giá cụ thể. **Limit Order (lệnh giới hạn)** chỉ cho phép thực thi tại giá giới hạn hoặc mức tốt hơn: mua không cao hơn giá giới hạn, bán không thấp hơn giá giới hạn. Lệnh giới hạn không bảo đảm được khớp.

| Tiêu chí | Market Order | Limit Order |
|---|---|---|
| Mục tiêu chính | Ưu tiên thực thi | Kiểm soát giới hạn giá |
| Giá thực hiện | Phụ thuộc thanh khoản và báo giá khi thực thi | Giá giới hạn hoặc tốt hơn |
| Có thể chưa khớp? | Có, tùy điều kiện và quy tắc thị trường | Có, nếu thiếu mức giá phù hợp hoặc thanh khoản |
| Ví dụ | Mua theo giá bán đang có | Mua tối đa 50.000 đồng/cổ phiếu |

```mermaid
flowchart TD
    A["Tạo lệnh mua"] --> B{"Chọn loại lệnh"}
    B -->|Market| C["Ưu tiên thực thi theo giá có sẵn"]
    B -->|Limit| D["Xác định giá mua tối đa"]
    C --> E["Giá thực hiện có thể thay đổi"]
    D --> F["Có thể chờ hoặc chỉ khớp một phần"]
    classDef market fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef limit fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    class C,E market
    class D,F limit
```

*Hình 3. Sự đánh đổi giữa ưu tiên thực thi và kiểm soát giá. Chi tiết các loại lệnh phụ thuộc từng sở giao dịch.*

Đọc thêm: [Understanding Order Types — Investor.gov](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14).

### 5.3. Module 3 — Kiểm soát rủi ro và chuyển lệnh

#### 5.3.1. Bài học 5 — Risk Management

Sau khi nhận lệnh, broker kiểm tra điều kiện thực hiện. Mục đích là giảm nguy cơ khách hàng không hoàn thành nghĩa vụ giao dịch (**default**).

Trong mô hình tiền mặt và bán cổ phiếu sở hữu sẵn:

- **Lệnh mua:** kiểm tra tiền khả dụng có đủ theo cách tính của broker hay không.
- **Lệnh bán:** kiểm tra số chứng khoán khả dụng có đủ để bán hay không.
- Nếu hợp lệ, broker dành riêng tiền hoặc chứng khoán tương ứng để tránh sử dụng lại cho một lệnh khác.
- Nếu không hợp lệ, lệnh có thể bị từ chối hoặc yêu cầu điều chỉnh.

```mermaid
flowchart TD
    A["Broker nhận lệnh"] --> B{"Mua hay bán?"}
    B -->|Mua| C{"Đủ tiền khả dụng?"}
    B -->|Bán| D{"Đủ cổ phiếu khả dụng?"}
    C -->|Có| E["Dành tiền cho lệnh"]
    D -->|Có| F["Dành cổ phiếu cho lệnh"]
    C -->|Không| G["Từ chối hoặc điều chỉnh lệnh"]
    D -->|Không| G
    E --> H["Chuyển lệnh tới nơi thực thi"]
    F --> H
    classDef ok fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef reject fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class E,F,H ok
    class G reject
```

*Hình 4. Kiểm soát trước giao dịch. Việc dành tài sản cho lệnh chưa phải là thanh toán.*

#### 5.3.2. Bài học 6 — Order Routing và tiền bị giữ

**Order Routing** là quá trình broker chuyển lệnh hợp lệ tới nơi thực thi. Trong mô hình sở giao dịch tập trung của bài, lệnh được gửi tới sở giao dịch. Ở một số thị trường, broker có thể sử dụng các địa điểm thực thi khác được phép; nhà đầu tư không cần trực tiếp liên hệ từng địa điểm này.

Xét tài khoản có 10 triệu đồng, đặt lệnh mua 100 cổ phiếu giá giới hạn 50.000 đồng. Bỏ qua phí và giả sử không có khoản hạn chế khác:

$$
\begin{aligned}
V_{\text{dành}}&=100\times 50.000=5.000.000\text{ đồng}\\
V_{\text{khả dụng}}&=10.000.000-5.000.000=5.000.000\text{ đồng}
\end{aligned}
$$

```mermaid
pie showData
    title Phân bổ tiền sau khi dành cho lệnh (triệu đồng)
    "Tiền dành cho lệnh mua" : 5
    "Tiền còn khả dụng" : 5
```

*Hình 5. Biểu đồ tiền đang dành cho lệnh và tiền khả dụng. Đây là số liệu giả định, không phải dữ liệu thị trường thực tế.*

Nếu lệnh chưa khớp được hủy thành công, phần tiền dành cho khối lượng chưa khớp có thể được giải phóng theo cơ chế của broker. Nếu lệnh đã khớp một phần, nghĩa vụ đối với phần đã khớp vẫn tồn tại.

Đọc thêm: [Executing an Order — Investor.gov](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order).

### 5.4. Module 4 — Khớp lệnh và thực thi

#### 5.4.1. Bài học 7 — Order Matching

**Order Matching** là việc hệ thống tìm lệnh mua và lệnh bán có điều kiện tương thích. Sở giao dịch sử dụng quy tắc khớp lệnh của mình; không phải mọi lệnh gửi vào đều lập tức tìm được đối tác.

Trong ví dụ đơn giản, giả sử thị trường khớp liên tục, ưu tiên giá, không có lệnh mua ưu tiên khác, và sổ lệnh bán của XYZ đang như sau:

| Mức giá bán (đồng/cổ phiếu) | Khối lượng chào bán |
|---:|---:|
| 49.800 | 60 |
| 50.000 | 30 |
| 50.200 | 100 |

```mermaid
xychart-beta
    title "Khối lượng chào bán theo mức giá"
    x-axis ["49.800", "50.000", "50.200"]
    y-axis "Số cổ phiếu" 0 --> 100
    bar [60, 30, 100]
```

*Hình 6. Biểu đồ cột của sổ lệnh giả định. Trục ngang biểu diễn giá bán (đồng/cổ phiếu), trục dọc biểu diễn số cổ phiếu. Dữ liệu tương ứng chính xác với bảng trên.*

Một lệnh mua giới hạn 100 cổ phiếu ở 50.000 đồng có thể khớp 60 cổ phiếu ở 49.800 và 30 cổ phiếu ở 50.000. Mức 50.200 vượt giới hạn giá nên không được sử dụng cho lệnh này. Còn 10 cổ phiếu chưa khớp.

#### 5.4.2. Bài học 8 — Trade Execution và trạng thái lệnh

Khi tìm được cặp lệnh tương thích, giao dịch được thực thi (**Trade Execution**). Nơi thực thi gửi kết quả về broker; broker cập nhật trạng thái và thông báo cho nhà đầu tư.

| Trạng thái minh họa | Ý nghĩa |
|---|---|
| Submitted | Đã gửi yêu cầu, chưa đồng nghĩa đã khớp |
| Open / Pending | Đang chờ thực thi hoặc xử lý |
| Partially Filled | Đã khớp một phần số lượng |
| Filled | Đã khớp đủ số lượng |
| Cancelled | Phần lệnh còn lại đã được hủy thành công |
| Rejected | Lệnh không được chấp nhận |

```mermaid
stateDiagram-v2
    state "Đã gửi" as Submitted
    state "Đang chờ" as Open
    state "Khớp một phần" as Partial
    state "Khớp toàn bộ" as Filled
    state "Đã hủy phần còn lại" as Cancelled
    state "Bị từ chối" as Rejected
    [*] --> Submitted
    Submitted --> Rejected: Không hợp lệ
    Submitted --> Open: Được chấp nhận
    Open --> Partial: Khớp một phần
    Open --> Filled: Khớp đủ
    Open --> Cancelled: Hủy thành công
    Partial --> Filled: Khớp phần còn lại
    Partial --> Cancelled: Hủy phần chưa khớp
    Filled --> [*]
    Cancelled --> [*]
    Rejected --> [*]
```

*Hình 7. Các trạng thái lệnh phổ biến trong mô hình đơn giản, không bao gồm mọi trạng thái kỹ thuật của từng broker. Hủy phần chưa khớp không đảo ngược giao dịch đã thực thi.*

### 5.5. Module 5 — Bù trừ và thanh toán

#### 5.5.1. Bài học 9 — Clearing

**Clearing (bù trừ)** là giai đoạn xử lý sau khớp lệnh để xác định các nghĩa vụ giao nhận tiền và chứng khoán giữa những thành viên liên quan. Tùy cấu trúc thị trường, hệ thống có thể đối chiếu giao dịch, bù trừ nhiều nghĩa vụ và quản lý rủi ro trước thanh toán.

Ví dụ, Lan mua 100 cổ phiếu với giá 50.000 đồng/cổ phiếu. Bỏ qua phí và các giao dịch khác, nghĩa vụ tương ứng là trả 5 triệu đồng và nhận 100 cổ phiếu. Bên bán có nghĩa vụ giao cổ phiếu và nhận tiền. Trong hệ thống thật, các nghĩa vụ giữa thành viên có thể được tính gộp thay vì xử lý riêng từng cặp nhà đầu tư.

#### 5.5.2. Bài học 10 — Settlement

**Settlement (thanh toán giao dịch)** là giai đoạn hoàn tất nghĩa vụ giao nhận đã được xác định. Theo mô hình thanh toán thông thường, bên mua nhận chứng khoán và bên bán nhận tiền, thông qua các thành viên và hạ tầng thanh toán liên quan.

```mermaid
flowchart LR
    A["Giao dịch đã khớp"] --> B["Clearing: xác định nghĩa vụ"]
    B --> C["Settlement: hoàn tất giao nhận"]
    C --> D["Bên mua nhận chứng khoán"]
    C --> E["Bên bán nhận tiền"]
    classDef post fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    classDef result fill:#dcfce7,stroke:#16a34a,color:#14532d
    class B,C post
    class D,E result
```

*Hình 8. Phân biệt bù trừ với thanh toán. Đây là sơ đồ nghĩa vụ kinh tế, không phải đường đi vật lý của tiền giữa hai nhà đầu tư.*

| Khái niệm | Câu hỏi được giải quyết |
|---|---|
| Execution | Giao dịch đã khớp bao nhiêu, ở giá nào? |
| Clearing | Ai có nghĩa vụ giao gì, nhận gì? |
| Settlement | Nghĩa vụ giao nhận đã hoàn tất chưa? |

Ngày giao dịch thường được ký hiệu là $T$. Ký hiệu $T+n$ biểu thị ngày thanh toán sau $n$ ngày làm việc theo lịch áp dụng. Ví dụ, thị trường Hoa Kỳ áp dụng T+1 cho phần lớn giao dịch chứng khoán thuộc phạm vi quy định kể từ 28/05/2024. Không áp dụng ví dụ này mặc định cho Việt Nam hoặc mọi sản phẩm.

Đọc thêm: [DTCC — Clearing & Settlement Services](https://www.dtcc.com/products-and-services/clearing-settlement-services) và [Investor.gov — T+1 Settlement Cycle](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin).

## 6. Giải thích chi tiết — Toàn bộ Trade Life Cycle

```mermaid
flowchart TD
    P["Điều kiện: tài khoản hoạt động và có tài sản khả dụng"] --> A["1. Trade Order Initiation: tạo lệnh"]
    A --> B["2. Risk Management & Order Routing: kiểm tra, dành tài sản, chuyển lệnh"]
    B --> C["3. Order Matching & Trade Execution: khớp lệnh"]
    C --> D["4. Clearing & Settlement: bù trừ và thanh toán"]
    C -. "Thông báo khớp qua broker" .-> E["Nhà đầu tư"]
    D --> F["Hoàn tất nghĩa vụ giao nhận"]
    classDef pre fill:#f1f5f9,stroke:#64748b,color:#334155
    classDef order fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef risk fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef exec fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef post fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    class P,E pre
    class A order
    class B risk
    class C,F exec
    class D post
```

*Hình 9. Bốn giai đoạn của vòng đời giao dịch. Mở tài khoản và nạp tiền là điều kiện chuẩn bị, không phải một trong bốn giai đoạn xử lý lệnh.*

```mermaid
sequenceDiagram
    autonumber
    actor I as Nhà đầu tư
    participant B as Broker
    participant X as Nơi thực thi
    participant C as Hệ thống bù trừ
    participant S as Hệ thống thanh toán
    I->>B: Gửi lệnh mua hoặc bán
    B->>B: Kiểm tra và dành tài sản
    alt Lệnh hợp lệ
        B->>X: Chuyển lệnh
        X->>X: Tìm lệnh tương thích
        alt Có khớp lệnh
            X-->>B: Kết quả thực thi
            B-->>I: Thông báo khớp
            X->>C: Chuyển dữ liệu giao dịch
            C->>C: Xác định nghĩa vụ
            C->>S: Nghĩa vụ thanh toán
            S-->>B: Kết quả qua thành viên liên quan
            B-->>I: Cập nhật tài khoản
        else Chưa khớp
            X-->>B: Trạng thái lệnh
            B-->>I: Chờ hoặc xử lý theo loại lệnh
        end
    else Lệnh không hợp lệ
        B-->>I: Từ chối lệnh
    end
```

*Hình 10. Sơ đồ tuần tự trao đổi thông tin trong mô hình tập trung. Broker là đầu mối liên hệ thông thường của nhà đầu tư cá nhân; đường truyền giữa các hạ tầng có thể đi qua thành viên trung gian khác.*

> [!NOTE]
> Thông báo lệnh được tiếp nhận, thông báo khớp lệnh và xác nhận hoàn tất thanh toán là các sự kiện khác nhau. Chỉ phần đã thực thi mới phát sinh nghĩa vụ hậu giao dịch trong mô hình này.

## 7. Ví dụ minh họa — Theo dõi một lệnh từ đầu đến cuối

Lan có 10.000.000 đồng tiền khả dụng, đặt mua giới hạn 100 cổ phiếu XYZ ở 50.000 đồng/cổ phiếu. Giả sử không có phí, broker dành đúng giá trị tối đa của lệnh; điều kiện khớp giống bảng tại mục 5.4.1.

**Bước 1 — Khởi tạo:** Lan gửi lệnh Buy, mã XYZ, khối lượng 100, loại Limit, giá 50.000.

**Bước 2 — Kiểm tra:** Broker dành 5.000.000 đồng cho lệnh và chuyển lệnh tới thị trường.

**Bước 3 — Khớp lệnh:** 60 cổ phiếu được mua ở 49.800 đồng và 30 cổ phiếu ở 50.000 đồng. Còn 10 cổ phiếu chưa khớp.

$$
\begin{aligned}
V_{\text{khớp}}&=60\times49.800+30\times50.000\\
&=4.488.000\text{ đồng}\\
P_{\text{bình quân}}&=\frac{4.488.000}{90}\\
&\approx49.866{,}67\text{ đồng/cổ phiếu}
\end{aligned}
$$

**Bước 4 — Bù trừ và thanh toán:** Phần 90 cổ phiếu đã khớp phát sinh nghĩa vụ thanh toán 4.488.000 đồng và giao nhận 90 cổ phiếu. Phần 10 cổ phiếu còn lại chưa phát sinh giao dịch.

Nếu broker điều chỉnh ngay số tiền dành cho lệnh theo giá thực tế và lượng chờ, khoản dành cho 10 cổ phiếu còn lại là 500.000 đồng; tiền tự do là 5.012.000 đồng. Đây là giả định kế toán của ví dụ, không phải quy tắc hiển thị số dư của mọi nền tảng.

| Phân bổ 10 triệu đồng | Trước đặt lệnh | Sau khi khớp 90 cổ phiếu | Sau khi hủy thành công 10 cổ phiếu còn lại |
|---|---:|---:|---:|
| Tiền tự do | 10.000.000 | 5.012.000 | 5.512.000 |
| Tiền dành cho phần chưa khớp | 0 | 500.000 | 0 |
| Giá trị đã khớp (nghĩa vụ tiền) | 0 | 4.488.000 | 4.488.000 |
| Tổng phân bổ | 10.000.000 | 10.000.000 | 10.000.000 |

```mermaid
xychart-beta
    title "Tiền tự do qua các bước (triệu đồng)"
    x-axis ["Trước lệnh", "Vừa đặt", "Khớp 90", "Hủy phần còn lại"]
    y-axis "Triệu đồng" 0 --> 10
    bar [10, 5, 5.012, 5.512]
```

*Hình 11. Tiền tự do thay đổi khi đặt lệnh, khớp một phần và hủy phần còn lại. Các giá trị là số liệu minh họa, không phải lợi nhuận hoặc biến động giá cổ phiếu.*

> [!TIP] Kiểm tra kết quả
> Giá bình quân của 90 cổ phiếu nằm giữa 49.800 và 50.000 đồng; tổng tiền được phân bổ luôn bằng 10 triệu đồng trong giả định đã nêu. Lệnh hủy không làm mất nghĩa vụ của 90 cổ phiếu đã khớp.

## 8. Thực hành

**Bài tự làm:** Minh có 8.000.000 đồng khả dụng. Minh đặt mua giới hạn 120 cổ phiếu ABC ở 40.000 đồng/cổ phiếu. Giả sử broker dành đủ giá trị lệnh, không tính phí. Lệnh khớp 80 cổ phiếu ở 39.500 đồng; 40 cổ phiếu còn lại chưa khớp. Broker điều chỉnh tiền dành cho lệnh ngay theo giá thực tế.

- [ ] Tính khoản tiền dành cho lệnh ban đầu và tiền còn khả dụng.
- [ ] Tính giá trị đã khớp và khoản tiền dành cho phần chưa khớp.
- [ ] Tính tiền tự do sau khi khớp một phần.
- [ ] Tính tiền tự do nếu hủy thành công phần chưa khớp.
- [ ] Xác định nghĩa vụ giao nhận đối với phần đã khớp.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

1. Tiền dành ban đầu: $120\times40.000=4.800.000$ đồng; tiền tự do: $8.000.000-4.800.000=3.200.000$ đồng.
2. Giá trị đã khớp: $80\times39.500=3.160.000$ đồng. Tiền dành cho 40 cổ phiếu chưa khớp: $40\times40.000=1.600.000$ đồng.
3. Tiền tự do sau khi khớp: $8.000.000-3.160.000-1.600.000=3.240.000$ đồng.
4. Sau khi hủy thành công phần chưa khớp: $8.000.000-3.160.000=4.840.000$ đồng.
5. Nghĩa vụ của phần đã khớp: trả 3.160.000 đồng và nhận 80 cổ phiếu theo cơ chế thanh toán áp dụng. Hủy 40 cổ phiếu chưa khớp không thay đổi nghĩa vụ này.

</details>

## 9. Những lỗi thường gặp

| Sai lầm | Cách hiểu đúng |
|---|---|
| Mở tài khoản là đã có sức mua | Cần tài sản khả dụng và đáp ứng điều kiện đặt lệnh |
| Lệnh thị trường bảo đảm giá đang nhìn thấy | Giá có thể thay đổi trước khi thực thi |
| Lệnh giới hạn luôn khớp đúng giá đã nhập | Có thể khớp giá tốt hơn, khớp một phần hoặc không khớp |
| Tiền bị giữ là tiền đã thanh toán | Tiền có thể đang được dành cho lệnh chưa khớp |
| Đã gửi lệnh nghĩa là đã mua cổ phiếu | Phải xem kết quả thực thi |
| Hủy lệnh sẽ hủy cả phần đã khớp | Hủy thông thường chỉ ảnh hưởng phần chưa khớp |
| Clearing và Settlement là cùng một bước | Một bước xác định nghĩa vụ, bước kia hoàn tất giao nhận |
| Mọi thị trường có cùng chu kỳ thanh toán | Cần kiểm tra quy định của thị trường và sản phẩm |

## 10. Giải thích bằng lời của bạn

Không nhìn lại sơ đồ, hãy tự mô tả: từ khi nhấn nút mua đến khi nhận chứng khoán, lệnh trải qua bốn giai đoạn nào? Tại sao tiền phải được dành riêng trước khi khớp? Nếu chỉ khớp 60% lệnh, phần còn lại được xử lý ra sao? Sau đó đối chiếu với mục 6 và ghi lại điểm bạn còn nhầm.

## 11. Câu hỏi ôn tập

**Hướng dẫn:** Làm lần đầu không xem tài liệu. Các câu chọn nhiều được đánh dấu rõ. Mỗi câu đúng tính một điểm khi tự chấm (câu chọn nhiều cần chọn đủ và không chọn sai). Mục tiêu ôn tập đề xuất: đạt ít nhất 12/15 câu.

### Câu 1

Bước chuẩn bị nào phù hợp trước khi gửi lệnh giao dịch cổ phiếu bằng tài khoản tiền mặt?

A. Mở tài khoản tại broker phù hợp và kiểm tra tiền khả dụng  
B. Gửi lệnh trực tiếp tới hệ thống thanh toán  
C. Nhận cổ phiếu rồi mới chọn broker  
D. Bắt buộc bật vay ký quỹ

**Đáp án:** A. **Giải thích:** Tài khoản và tiền khả dụng là điều kiện chuẩn bị. B, C đảo lộn quy trình; D không bắt buộc và nằm ngoài mô hình tiền mặt.

### Câu 2

Trình tự bốn giai đoạn xử lý giao dịch nào đúng trong mô hình bài học?

A. Khởi tạo → thanh toán → kiểm tra → khớp  
B. Khởi tạo → kiểm soát rủi ro và chuyển lệnh → khớp và thực thi → bù trừ và thanh toán  
C. Bù trừ → khởi tạo → khớp → kiểm tra  
D. Kiểm tra → thanh toán → khởi tạo → khớp

**Đáp án:** B. **Giải thích:** Lệnh được tạo, kiểm tra, chuyển đi và thực thi trước khi xử lý nghĩa vụ hậu giao dịch. Các phương án còn lại đặt hậu giao dịch quá sớm.

### Câu 3

Lệnh mua giới hạn 100 cổ phiếu ở 50.000 đồng có ý nghĩa gì?

A. Phải khớp đủ ngay ở giá 50.000 đồng  
B. Có thể khớp ở giá 51.000 đồng nếu thiếu thanh khoản  
C. Chỉ được mua ở 50.000 đồng hoặc thấp hơn, có thể không khớp đủ  
D. Đã thanh toán 100 cổ phiếu ngay khi gửi

**Đáp án:** C. **Giải thích:** Giá giới hạn mua là giá tối đa. A nhầm với bảo đảm khớp, B vượt giá giới hạn, D nhầm gửi lệnh với thanh toán.

### Câu 4

Trong tài khoản tiền mặt, có 6 triệu đồng khả dụng và đặt mua 100 cổ phiếu giá giới hạn 40.000 đồng. Không tính phí, broker dành đúng giá trị tối đa. Tiền còn khả dụng là bao nhiêu?

A. 6 triệu đồng  
B. 4 triệu đồng  
C. 0 đồng  
D. 2 triệu đồng

**Đáp án:** D. **Giải thích:** Lệnh cần dành 4 triệu đồng, còn 2 triệu đồng. A bỏ qua khoản dành, B là giá trị lệnh, C giả định sai rằng toàn bộ tiền bị giữ.

### Câu 5

Vì sao broker kiểm tra và dành riêng tiền trước khi chuyển lệnh mua?

A. Để giảm nguy cơ dùng trùng tiền và không hoàn thành nghĩa vụ  
B. Để bảo đảm giá cổ phiếu tăng  
C. Để bỏ qua khâu khớp lệnh  
D. Để tự động hoàn tất thanh toán

**Đáp án:** A. **Giải thích:** Kiểm tra trước giao dịch giảm nguy cơ thiếu tài sản. Nó không bảo đảm lợi nhuận (B), không thay thế khớp (C) hoặc thanh toán (D).

### Câu 6

Một lệnh mua 100 cổ phiếu khớp 60 cổ phiếu. Trạng thái phù hợp nhất là gì?

A. Filled  
B. Partially Filled  
C. Rejected  
D. Settled

**Đáp án:** B. **Giải thích:** Lệnh khớp 60/100 nên là khớp một phần. A đòi hỏi đủ số lượng, C là bị từ chối, D nói về thanh toán chứ không phải lượng khớp.

### Câu 7

Phát biểu nào mô tả chính xác Clearing?

A. Nhà đầu tư nhập mã cổ phiếu  
B. Broker nạp tiền thay khách hàng  
C. Hệ thống hậu giao dịch xác định và xử lý nghĩa vụ giao nhận  
D. Sở giao dịch hiển thị biểu đồ giá

**Đáp án:** C. **Giải thích:** Bù trừ xử lý nghĩa vụ sau thực thi; A là khởi tạo, B không phải định nghĩa bù trừ, D là hiển thị dữ liệu.

### Câu 8

Settlement khác Clearing ở điểm nào?

A. Settlement luôn xảy ra trước khớp lệnh  
B. Settlement chỉ dùng để nhập số lượng  
C. Settlement bảo đảm giao dịch có lợi nhuận  
D. Settlement hoàn tất việc giao nhận tiền và chứng khoán theo nghĩa vụ

**Đáp án:** D. **Giải thích:** Thanh toán hoàn tất giao nhận; A sai trình tự, B thuộc nhập lệnh, C không liên quan tới nghĩa vụ thanh toán.

### Câu 9

Những thông tin nào cần xem xét khi chọn broker? (chọn nhiều)

A. Giấy phép hoạt động  
B. Lời hứa lợi nhuận chắc chắn thay cho kiểm tra pháp lý  
C. Biểu phí và chất lượng thực thi lệnh  
D. Bảo mật và quy trình quản lý tài sản

**Đáp án:** A, C, D. **Giải thích:** Các tiêu chí này liên quan đến tính hợp pháp, chi phí và vận hành. B là cách đánh giá thiếu căn cứ.

### Câu 10

Những phát biểu nào đúng về lệnh giới hạn? (chọn nhiều)

A. Lệnh mua có mức giá tối đa  
B. Lệnh bán có mức giá tối thiểu  
C. Lệnh luôn khớp toàn bộ ngay khi gửi  
D. Lệnh có thể khớp ở giá tốt hơn giá giới hạn

**Đáp án:** A, B, D. **Giải thích:** Lệnh giới hạn kiểm soát giá theo chiều mua/bán và có thể khớp giá tốt hơn. C sai vì còn phụ thuộc thanh khoản và thứ tự ưu tiên.

### Câu 11

Phát biểu sau đúng hay sai: Lệnh được broker tiếp nhận chắc chắn đã khớp toàn bộ.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Tiếp nhận lệnh khác thực thi. Lệnh có thể còn chờ, khớp một phần hoặc bị từ chối sau kiểm tra.

### Câu 12

Phát biểu sau đúng hay sai: Lệnh thị trường không bảo đảm một mức giá thực thi cụ thể.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Lệnh phụ thuộc báo giá và thanh khoản khi thực thi, nên giá có thể khác giá nhìn thấy lúc gửi.

### Câu 13

Phát biểu sau đúng hay sai: Hủy thành công phần chưa khớp của một lệnh sẽ tự động đảo ngược phần đã khớp.

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Hủy thông thường chỉ tác động phần còn mở. Phần đã khớp vẫn phát sinh nghĩa vụ thanh toán.

### Câu 14

Phát biểu sau đúng hay sai: Trong mô hình giao dịch thông thường của bài, broker là đầu mối để nhà đầu tư nhận thông tin về lệnh và tài khoản.

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Broker nhận và cập nhật thông tin giao dịch cho khách hàng; nhà đầu tư không phải liên hệ riêng từng hệ thống hậu giao dịch.

### Câu 15

Một lệnh mua giới hạn 100 cổ phiếu ở 50.000 đồng khớp 60 cổ phiếu ở 49.800 đồng và 30 cổ phiếu ở 50.000 đồng. Không tính phí, nghĩa vụ tiền của phần đã khớp là bao nhiêu?

A. 5.000.000 đồng  
B. 4.500.000 đồng  
C. 4.488.000 đồng  
D. 500.000 đồng

**Đáp án:** C. **Giải thích:** $60\times49.800+30\times50.000=4.488.000$ đồng. A là giá trị giới hạn ban đầu, B bỏ qua mức giá tốt hơn, D là khoản dành giả định cho 10 cổ phiếu còn chờ.

## 12. Luyện thêm

Các dạng sau giúp luyện khả năng nhớ lại và sắp xếp quy trình thay vì chỉ nhận diện đáp án.

```quiz
title: Luyện thêm — Trade Life Cycle
questions:
  - type: ordering
    prompt: "Sắp xếp bốn giai đoạn xử lý giao dịch theo thứ tự."
    items: ["Trade Order Initiation", "Risk Management & Order Routing", "Order Matching & Trade Execution", "Clearing & Settlement"]
  - type: matching
    prompt: "Ghép thuật ngữ với nhiệm vụ tương ứng."
    pairs:
      - { left: "Order Initiation", right: "Tạo và gửi yêu cầu giao dịch" }
      - { left: "Risk Management", right: "Kiểm tra điều kiện tài sản" }
      - { left: "Order Routing", right: "Chuyển lệnh tới nơi thực thi" }
      - { left: "Order Matching", right: "Tìm lệnh mua bán tương thích" }
      - { left: "Clearing", right: "Xác định nghĩa vụ giao nhận" }
      - { left: "Settlement", right: "Hoàn tất giao nhận tài sản" }
  - type: fill_blank
    prompt: "Đặt mua giới hạn 100 cổ phiếu ở 30.000 đồng. Không tính phí, giá trị tối đa của lệnh tính bằng đồng là ___."
    blanks: [["3000000", "3.000.000", "3,000,000", "3000000 đồng"]]
    explanation: "100 × 30.000 = 3.000.000 đồng."
    difficulty: easy
  - type: fill_blank
    prompt: "Lệnh mua 200 cổ phiếu đã khớp 150 cổ phiếu. Khối lượng chưa khớp là ___ cổ phiếu."
    blanks: [["50"]]
    explanation: "200 - 150 = 50 cổ phiếu."
    difficulty: easy
  - type: single
    prompt: "Mua giới hạn 50 cổ phiếu ở 20.000 đồng, khớp toàn bộ ở 19.500 đồng. Giá trị giao dịch trước phí là bao nhiêu?"
    options:
      - { id: A, text: "1.000.000 đồng" }
      - { id: B, text: "975.000 đồng" }
      - { id: C, text: "25.000 đồng" }
      - { id: D, text: "19.500 đồng" }
    answer: B
    explanation: "50 × 19.500 = 975.000 đồng; A là giá trị giới hạn ban đầu."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

| Giai đoạn | Hành động chính | Kết quả |
|---|---|---|
| Chuẩn bị | Mở tài khoản, chuyển tiền | Sẵn sàng đặt lệnh nếu đủ điều kiện |
| 1. Initiation | Nhập mã, chiều, khối lượng, loại lệnh | Yêu cầu giao dịch |
| 2. Risk & Routing | Kiểm tra, dành tài sản, chuyển lệnh | Lệnh hợp lệ tới nơi thực thi |
| 3. Matching & Execution | Tìm lệnh tương thích, thực thi | Giá và khối lượng khớp |
| 4. Clearing & Settlement | Xác định nghĩa vụ, hoàn tất giao nhận | Giao nhận tiền và chứng khoán theo quy định |

Điều quan trọng nhất là phân biệt **đặt lệnh**, **khớp lệnh** và **hoàn tất thanh toán**. Ba sự kiện này không đồng nghĩa với nhau.

**Lịch ôn tập gợi ý:** Sau khi hoàn thành bài, tự vẽ lại bốn giai đoạn; ngày hôm sau làm lại các câu sai; sau một tuần làm bài tính ở mục 8 mà không xem lời giải.

## 14. Tài liệu tham khảo

**Học liệu chính:** Udemy 696616 — *How can I start trading in the stock market* (bài giảng về bốn giai đoạn vòng đời giao dịch). Các ví dụ số, bảng so sánh, diễn giải lệnh khớp một phần và sơ đồ trong bài là minh họa bổ sung.

1. [Investor.gov — How to Open a Brokerage Account](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-43): mở tài khoản, loại tài khoản và chi phí.
2. [Investor.gov — Executing an Order](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order): cách broker chuyển lệnh và các nơi thực thi.
3. [Investor.gov — Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14): market order và limit order.
4. [DTCC — Equities Clearing Services](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing): bù trừ, quản lý nghĩa vụ và rủi ro.
5. [DTCC — Equities Settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-settlement): hoạt động thanh toán chứng khoán.
6. [Investor.gov — New T+1 Settlement Cycle](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin): ví dụ chu kỳ thanh toán Hoa Kỳ.
7. [Ủy ban Chứng khoán Nhà nước Việt Nam](https://ssc.gov.vn/): nơi tra cứu thông tin quản lý và cấp phép tại Việt Nam.
8. [Wikimedia Commons — NYSE127.jpg](https://commons.wikimedia.org/wiki/File:NYSE127.jpg): ảnh minh họa sàn giao dịch, tác giả Ryan Lawler, 2008, public domain.
9. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html): cú pháp đồ thị cột trong Markdown; cần renderer hỗ trợ `xychart-beta`. Các bảng số liệu tương ứng vẫn đọc được nếu renderer chưa hỗ trợ.

## 15. Bài học tiếp theo

[Giá Bid và Offer (Bid Price & Offer Price)](02-bid-price-offer-price.md) — tìm hiểu giá mua và giá bán đang được chào trên thị trường, từ đó giải thích rõ hơn cách lệnh tương tác với sổ lệnh.
