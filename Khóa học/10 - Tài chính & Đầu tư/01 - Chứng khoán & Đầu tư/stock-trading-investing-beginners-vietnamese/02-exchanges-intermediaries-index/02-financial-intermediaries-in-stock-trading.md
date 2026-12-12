---
id: stock-beginners-s02-l013
title: "Trung gian tài chính trong giao dịch cổ phiếu (Financial Intermediaries in Stock Trading)"
description: "Theo dõi vai trò của broker, tổ chức bù trừ, lưu ký và ngân hàng trong vòng đời giao dịch."
order: 2
duration: 8
difficulty: beginner
language: vi
tags: [broker, bu-tru, thanh-toan, luu-ky]
objectives:
  - Mô tả đường đi của lệnh từ nhà đầu tư tới sở giao dịch.
  - Phân biệt trading, clearing và settlement.
  - Nêu vai trò của tổ chức bù trừ, depository và ngân hàng thanh toán.
  - Đánh giá broker theo nhiều tiêu chí ngoài phí.
prerequisites:
  - "[Sở giao dịch chứng khoán](01-stock-exchanges.md)"
assessment: true
source: "Udemy 696616 — Financial Intermediaries in Stock Trading"
---

# Trung gian tài chính trong giao dịch cổ phiếu (Financial Intermediaries in Stock Trading)

> [!SUMMARY] Một câu tóm tắt
> Khi bạn bấm **Mua** trên ứng dụng chứng khoán, broker tiếp nhận và chuyển lệnh đến nơi thực hiện giao dịch. Sau khi khớp, hệ thống bù trừ xác định nghĩa vụ, hệ thống lưu ký xử lý phần chứng khoán và ngân hàng thanh toán xử lý phần tiền. **Đã khớp lệnh** chưa có nghĩa là **đã thanh toán xong**.

## 1. Tổng quan

Giả sử Lan đặt mua 100 cổ phiếu qua điện thoại và lập tức nhận thông báo **"Lệnh đã khớp"**. Cổ phiếu đã xuất hiện trong phần lịch sử giao dịch, nhưng điều đó có đồng nghĩa với việc toàn bộ tiền và chứng khoán đã hoàn tất chuyển giao?

Câu trả lời là **không nhất thiết**. Một lệnh mua bán cổ phiếu trên thị trường thứ cấp đi qua nhiều khâu: tiếp nhận lệnh, khớp lệnh, xác định nghĩa vụ và chuyển giao tài sản. Mỗi khâu cần một hoặc nhiều tổ chức chuyên trách, gọi chung là **trung gian tài chính và hạ tầng thị trường** (*financial intermediaries and market infrastructures*).

![Nhà môi giới chứng khoán làm việc với nhiều màn hình dữ liệu thị trường](https://upload.wikimedia.org/wikipedia/commons/6/67/Stockbroker.jpg "Hình 1. Một khu vực làm việc của nhà môi giới chứng khoán")

*Nguồn ảnh: [Andy Hill / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stockbroker.jpg), tác giả đưa ảnh vào phạm vi công cộng (public domain). Ảnh minh họa hoạt động của người môi giới, không phải sơ đồ hạ tầng hiện đại.*

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Mô tả được hành trình một lệnh mua hoặc bán từ nhà đầu tư đến hệ thống khớp lệnh.
- [ ] Phân biệt chính xác **trading**, **clearing** và **settlement** theo đầu vào và kết quả của từng giai đoạn.
- [ ] Giải thích được vai trò của **broker**, **clearing institution**, **central securities depository**, **settlement bank** và **custodian**.
- [ ] Tính được giá trị giao dịch và nghĩa vụ tiền ròng trong một ví dụ đơn giản.
- [ ] Lập được danh sách tiêu chí đánh giá broker thay vì chỉ so sánh phí giao dịch.

## 3. Kiến thức cần chuẩn bị

- [Sở giao dịch chứng khoán](01-stock-exchanges.md): nơi tổ chức hoạt động giao dịch, bao gồm cơ chế tiếp nhận và so khớp lệnh.
- **Lệnh mua (buy order)** cho biết số lượng cổ phiếu muốn mua và điều kiện về giá; **lệnh bán (sell order)** cho biết số lượng muốn bán và điều kiện về giá.
- **Thị trường thứ cấp (secondary market)** là nơi nhà đầu tư mua bán chứng khoán đã phát hành với nhau. Trong giao dịch cổ phiếu thông thường trên thị trường thứ cấp, **bên bán nhận tiền**, không phải công ty phát hành cổ phiếu.

## 4. Thử đoán trước

Hãy tự trả lời trước khi xem phần giải thích:

1. Nếu hệ thống báo đã khớp 100 cổ phiếu, liệu việc chuyển 100 cổ phiếu từ phía bán sang phía mua đã hoàn tất chưa?
2. Một công ty chứng khoán vừa mua vừa bán nhiều cổ phiếu trong ngày có nhất thiết phải chuyển riêng toàn bộ tiền của từng giao dịch không?
3. Nếu broker nhận lệnh, vì sao thị trường vẫn cần tổ chức bù trừ và ngân hàng thanh toán?

## 5. Kiến thức cốt lõi

### 5.1. Broker: cầu nối giữa nhà đầu tư và thị trường

**Broker** là nhà môi giới hoặc công ty chứng khoán cung cấp dịch vụ để khách hàng thực hiện giao dịch. Trong thực tế, nhà đầu tư cá nhân thường tương tác với ứng dụng, website hoặc nhân viên của công ty chứng khoán, chứ không trực tiếp kết nối vào hệ thống lõi của sở giao dịch.

Quy trình khái quát:

1. **Nhà đầu tư nhập lệnh:** ví dụ mua 100 cổ phiếu XYZ với giá giới hạn 20.000 đồng/cổ phiếu.
2. **Broker tiếp nhận và kiểm tra lệnh:** các điều kiện tài khoản, số dư hoặc sức mua, số lượng, giá và những yêu cầu quản lý rủi ro phù hợp với quy định áp dụng.
3. **Broker chuyển lệnh:** tới sở giao dịch hoặc địa điểm thực hiện lệnh được phép theo cấu trúc thị trường. Tại Việt Nam, lệnh cổ phiếu niêm yết được chuyển qua hệ thống công ty chứng khoán thành viên tới sở giao dịch tương ứng.
4. **Hệ thống giao dịch xử lý:** lệnh được khớp khi có lệnh đối ứng phù hợp theo nguyên tắc giao dịch; nếu chưa khớp, lệnh có thể chờ, khớp một phần, hết hiệu lực hoặc được xử lý theo quy tắc của thị trường.
5. **Broker thông báo kết quả:** số lượng thực sự khớp, giá khớp và các trạng thái liên quan.

> [!NOTE] Phân biệt hai khái niệm
> **Broker** phục vụ khách hàng và chuyển lệnh; **stock exchange** (sở giao dịch) vận hành hệ thống và các quy tắc giao dịch. Broker không thể tự bảo đảm rằng mọi lệnh sẽ có bên đối ứng. Tại một số thị trường như Mỹ, lệnh còn có thể được chuyển tới các địa điểm thực hiện khác thay vì luôn đến đúng sở niêm yết. [Tìm hiểu thêm về định tuyến lệnh — Investor.gov](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order).

### 5.2. Ba giai đoạn: Trading, Clearing, Settlement

| Giai đoạn | Câu hỏi được giải quyết | Hoạt động chính | Kết quả |
|---|---|---|---|
| **Trading** — Giao dịch | Có bên mua và bên bán thỏa mãn điều kiện giao dịch không? | Tiếp nhận, so khớp và xác lập giao dịch | Giao dịch được thực hiện với số lượng, giá cụ thể |
| **Clearing** — Bù trừ | Sau các giao dịch, từng thành viên phải giao gì và nhận gì? | Xác nhận dữ liệu, tính nghĩa vụ tiền/chứng khoán; có thể bù trừ ròng và quản lý rủi ro | Danh sách nghĩa vụ để thanh toán |
| **Settlement** — Thanh toán | Tiền và chứng khoán đã thực sự được chuyển giao theo nghĩa vụ chưa? | Chuyển tiền, chuyển chứng khoán, ghi nhận kết quả tại các hệ thống liên quan | Giao dịch hoàn tất thanh toán |

**Mẹo ghi nhớ:** *Trading chốt giao dịch → Clearing tính nghĩa vụ → Settlement thực hiện nghĩa vụ.*

### 5.3. Sơ đồ toàn bộ vòng đời giao dịch

```mermaid
flowchart TB
    I["Nhà đầu tư<br/>Đặt lệnh mua hoặc bán"]
    B["Broker / Công ty chứng khoán<br/>Kiểm tra và chuyển lệnh"]
    X["Sở giao dịch / Nơi thực hiện lệnh<br/>So khớp lệnh"]
    C["Tổ chức bù trừ<br/>Xác định nghĩa vụ"]
    D["Hệ thống lưu ký chứng khoán<br/>Xử lý chuyển giao chứng khoán"]
    M["Ngân hàng thanh toán<br/>Xử lý chuyển giao tiền"]
    S["Hoàn tất thanh toán<br/>Cập nhật trạng thái tài khoản"]

    I -->|"1. Gửi lệnh"| B
    B -->|"2. Chuyển lệnh"| X
    X -->|"3. Kết quả giao dịch"| C
    X -.->|"Thông báo khớp lệnh"| B
    B -.-> I
    C -->|"4a. Nghĩa vụ chứng khoán"| D
    C -->|"4b. Nghĩa vụ tiền"| M
    D --> S
    M --> S

    classDef participant fill:#edf4ff,stroke:#3267b1,color:#17365f,stroke-width:1.5px
    classDef trade fill:#fff0d7,stroke:#bb791b,color:#633b04,stroke-width:1.5px
    classDef post fill:#e5f5ee,stroke:#31836e,color:#164f3e,stroke-width:1.5px
    class I,B participant
    class X trade
    class C,D,M,S post
```

**Cách đọc sơ đồ:** Mũi tên liền thể hiện các khâu chính cần xử lý; mũi tên nét đứt cho thấy kết quả khớp lệnh được thông báo lại cho broker và nhà đầu tư. Hai nhánh **tiền** và **chứng khoán** phải được xử lý phù hợp với cơ chế thanh toán; sơ đồ không có nghĩa là tiền và chứng khoán luôn đi qua cùng một tổ chức. Các hệ thống cụ thể có thể kết hợp một số chức năng.

### 5.4. Những tổ chức đứng sau một lệnh khớp

| Thành phần | Tên tiếng Anh | Vai trò dễ nhớ | Không nên nhầm với |
|---|---|---|---|
| **Công ty chứng khoán / nhà môi giới** | Broker / Trading member | Nhận, quản lý và chuyển lệnh khách hàng | Sở giao dịch |
| **Tổ chức bù trừ** | Clearing institution / Clearing house | Tính nghĩa vụ giao, nhận tiền và chứng khoán | Ngân hàng thanh toán |
| **Đối tác bù trừ trung tâm** (nếu áp dụng) | Central counterparty — CCP | Đứng giữa các bên theo cơ chế pháp lý của hệ thống; quản lý rủi ro đối tác | Mọi tổ chức bù trừ đều là CCP |
| **Trung tâm lưu ký chứng khoán** | Central Securities Depository — CSD | Quản lý hệ thống ghi sổ chứng khoán và hỗ trợ chuyển giao | Nơi lưu tiền gửi ngân hàng |
| **Thành viên lưu ký / tổ chức lưu ký tài sản** | Depository participant / Custodian | Cung cấp dịch vụ lưu ký, quản trị tài sản và giao diện với hệ thống lưu ký cho khách hàng | CSD hoặc broker trong mọi trường hợp |
| **Ngân hàng thanh toán** | Settlement bank | Thực hiện phần thanh toán tiền theo quy trình | Đơn vị so khớp lệnh |

> [!WARNING] Chức năng không luôn tương ứng một-một với pháp nhân
> Một công ty có thể đảm nhiệm nhiều vai trò nếu được cấp phép; ngược lại, một chức năng có thể được phân chia giữa nhiều đơn vị. **Clearing house không mặc nhiên là CCP** ở mọi thị trường. Tên gọi, tư cách thành viên và cơ chế bảo đảm thanh toán phụ thuộc thị trường cụ thể.

![Trụ sở Sở Giao dịch Chứng khoán Thành phố Hồ Chí Minh](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Ho_Chi_Minh_stock_exchange.jpg/960px-Ho_Chi_Minh_stock_exchange.jpg "Hình 2. Sở Giao dịch Chứng khoán Thành phố Hồ Chí Minh (HOSE)")

*Nguồn ảnh: [Syced / Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_stock_exchange.jpg), CC0 1.0. HOSE là hạ tầng tổ chức giao dịch, không phải đơn vị trực tiếp giữ tiền hoặc chứng khoán của từng nhà đầu tư.*

## 6. Giải thích chi tiết

### 6.1. Vì sao cần clearing khi giao dịch đã khớp?

Hãy hình dung một công ty chứng khoán trong cùng ngày có hàng nghìn giao dịch mua và bán của khách hàng. Nếu mọi nghĩa vụ phải được xử lý hoàn toàn độc lập, hệ thống sẽ có rất nhiều khoản phải giao và phải nhận. **Clearing** giúp xác định chính xác nghĩa vụ, và trong phạm vi các giao dịch đủ điều kiện có thể **bù trừ ròng (netting)** để giảm lượng tiền hoặc chứng khoán phải chuyển thực tế.

Ví dụ đơn giản chỉ xét **nghĩa vụ tiền** giữa ba thành viên, cùng một nhóm giao dịch được phép bù trừ:

| Thành viên | Tiền phải trả từ giao dịch mua | Tiền được nhận từ giao dịch bán | Nghĩa vụ ròng |
|---|---:|---:|---:|
| A | 120 triệu | 80 triệu | **Trả 40 triệu** |
| B | 60 triệu | 90 triệu | **Nhận 30 triệu** |
| C | 20 triệu | 30 triệu | **Nhận 10 triệu** |
| **Tổng** | **200 triệu** | **200 triệu** | **40 triệu trả = 40 triệu nhận** |

Công thức quy ước trong ví dụ:

$$
\text{Nghĩa vụ tiền ròng} = \text{Tổng tiền phải trả} - \text{Tổng tiền được nhận}
$$

Với A: $120-80=40$ triệu đồng phải trả. Với B: $60-90=-30$ triệu đồng, tức được nhận 30 triệu đồng. Trong ví dụ này, **200 triệu đồng nghĩa vụ trả gộp** được chuyển thành **40 triệu đồng nghĩa vụ trả ròng** — giảm 80% phần giá trị phải trả giữa các thành viên sau bù trừ.

```mermaid
xychart-beta
    title "Ví dụ bù trừ nghĩa vụ tiền (triệu đồng)"
    x-axis ["Trước bù trừ", "Sau bù trừ"]
    y-axis "Triệu đồng" 0 --> 220
    bar [200, 40]
```

**Đọc đồ thị:** Cột đầu là tổng nghĩa vụ **phải trả** trước bù trừ; cột sau là tổng nghĩa vụ **phải trả ròng**. Đây là **dữ liệu giả định dùng để học**, không phải thống kê thực tế. Việc bù trừ chứng khoán còn phụ thuộc mã chứng khoán, thành viên, loại tài khoản, ngày thanh toán và các quy định liên quan; không thể tự ý gộp mọi giao dịch với nhau.

### 6.2. Settlement và nguyên tắc giao chứng khoán đối ứng với thanh toán tiền

Khi clearing xác định xong nghĩa vụ, settlement thực hiện các việc cần thiết để chứng khoán đến đúng phía mua và tiền đến đúng phía bán. Một nguyên tắc giảm rủi ro phổ biến là **Delivery versus Payment (DvP)** — chuyển giao chứng khoán gắn với việc thanh toán tiền theo cơ chế của hệ thống.

```mermaid
flowchart TB
    C["Đã xác định nghĩa vụ thanh toán"] --> Q{"Đủ điều kiện<br/>thanh toán?"}
    Q -->|"Có"| P["Thực hiện thanh toán tiền"]
    Q -->|"Có"| V["Thực hiện chuyển giao chứng khoán"]
    P --> F["Hoàn tất theo cơ chế DvP"]
    V --> F
    Q -->|"Chưa đủ"| R["Xử lý thiếu tiền / chứng khoán<br/>theo quy tắc thị trường"]
    classDef green fill:#e0f4e9,stroke:#2d8865,color:#14543a
    classDef amber fill:#fff1d8,stroke:#c38b2c,color:#6c4909
    class F green
    class R amber
```

**Điểm quan trọng:** DvP không có nghĩa bạn chỉ cần chuyển tiền cho một cá nhân xa lạ và chờ họ tự gửi cổ phiếu. Nó nói đến **cơ chế phối hợp hai vế thanh toán trong hạ tầng thị trường**, nhằm giảm nguy cơ một bên đã giao tài sản nhưng không nhận được đối ứng. Khi thiếu tiền hoặc chứng khoán, hệ thống phải xử lý theo quy định; giao dịch không vì thế mà luôn thành công tuyệt đối.

### 6.3. Depository và custodian khác nhau thế nào?

**Central Securities Depository (CSD)** là hệ thống lưu ký tập trung, hỗ trợ ghi sổ và chuyển giao chứng khoán, thường ở dạng điện tử hoặc phi vật chất hóa (*dematerialized securities*). Thay vì trao tay những tờ chứng chỉ cổ phiếu giấy, sự thay đổi được phản ánh qua các tài khoản và sổ ghi nhận theo quy trình.

**Custodian** là tổ chức cung cấp dịch vụ bảo quản, quản lý và hỗ trợ thực hiện quyền đối với tài sản của khách hàng. Các quỹ đầu tư, doanh nghiệp bảo hiểm và tổ chức lớn thường sử dụng dịch vụ này. **Depository participant** là thành viên kết nối với CSD; trên thực tế, custodian có thể đồng thời là thành viên lưu ký nếu đáp ứng điều kiện.

Cần nhớ rằng CSD không phải lúc nào cũng ghi nhận trực tiếp từng nhà đầu tư cuối cùng ở cùng một cấp tài khoản. Quyền và số dư có thể được ghi nhận theo các tầng tài khoản: CSD, thành viên lưu ký, tổ chức trung gian và khách hàng cuối cùng, tùy mô hình từng quốc gia.

### 6.4. Lịch thanh toán: T, T+1, T+2 là gì?

- **T (Trade date):** ngày giao dịch được thực hiện.
- **T+1:** hoàn tất thanh toán vào **ngày làm việc tiếp theo** sau ngày T.
- **T+2:** hoàn tất thanh toán vào **ngày làm việc thứ hai** sau ngày T.

**Ví dụ nếu ngày T là thứ Hai và không có ngày nghỉ:**

```mermaid
flowchart LR
    M["Thứ Hai<br/>T: khớp lệnh"] --> TU["Thứ Ba<br/>T+1"] --> W["Thứ Tư<br/>T+2"]
    classDef start fill:#e8f0fe,stroke:#4879b9,color:#244c80
    classDef done fill:#e4f5ed,stroke:#39876b,color:#17523d
    class M start
    class W done
```

Ở **Việt Nam**, tài liệu hướng dẫn của HOSE và VSDC mô tả giao dịch **cổ phiếu** thanh toán theo chu kỳ **T+2**; nhà đầu tư nhận tiền hoặc chứng khoán theo lịch và quy trình được công bố. Ở **Mỹ**, phần lớn giao dịch cổ phiếu thuộc phạm vi quy định đã chuyển sang **T+1 từ ngày 28/05/2024**. Đây là **hai ví dụ theo thị trường**, không phải quy tắc chung cho mọi sản phẩm hay mọi quốc gia. [Nguồn HOSE](https://staticfile.hsx.vn/Uploads/UploadDocuments/2453338/HTGD_Quy%20dinh%20can%20biet%20khi%20GDCK%20tren%20HOSE_T2.2026.pdf) · [Nguồn VSDC](https://vsdc.vn/vi/sd/XAz40d2Q-9j569TvBgLQaQ) · [Nguồn Investor.gov](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin).

> [!WARNING] Không nhầm "ngày làm việc" với "ngày lịch"
> Ngày nghỉ cuối tuần và ngày nghỉ lễ có thể khiến mốc T+1 hoặc T+2 rơi vào ngày lịch muộn hơn. Thời điểm tiền/chứng khoán khả dụng trên ứng dụng còn tùy quy định và cách hiển thị của công ty chứng khoán; cần xem thông báo chính thức của đơn vị đang sử dụng.

## 7. Ví dụ minh họa: theo chân một giao dịch cổ phiếu

**Tình huống:** Lan mua 100 cổ phiếu XYZ trên thị trường thứ cấp, giá khớp 20.000 đồng/cổ phiếu. Giả sử lệnh khớp toàn bộ tại mức giá đó; bỏ qua phí và thuế để tập trung vào quy trình.

**Bước 1 — Gửi lệnh.** Lan đăng nhập ứng dụng, đặt lệnh mua. Broker kiểm tra điều kiện và chuyển lệnh tới hệ thống giao dịch phù hợp.

**Bước 2 — Trading.** Có lệnh bán tương ứng; hệ thống ghi nhận giao dịch 100 cổ phiếu tại mức giá 20.000 đồng. Giá trị giao dịch trước phí là:

$$
V = Q \times P = 100 \times 20.000 = 2.000.000\ \text{đồng}
$$

**Bước 3 — Clearing.** Hạ tầng bù trừ xác định nghĩa vụ liên quan: phía mua phải thanh toán giá trị giao dịch, phía bán phải giao chứng khoán; nghĩa vụ ở cấp thành viên có thể được bù trừ theo quy tắc.

**Bước 4 — Settlement.** Khi các điều kiện được đáp ứng, hệ thống thực hiện phần chuyển tiền và chuyển giao chứng khoán. Thành viên lưu ký/broker cập nhật các trạng thái tương ứng để Lan theo dõi.

**Bước 5 — Đối chiếu.** Lan kiểm tra ba thông tin khác nhau: **đã khớp bao nhiêu cổ phiếu**, **nghĩa vụ tiền bao nhiêu** và **trạng thái thanh toán/khả dụng của chứng khoán**. Cùng một giao dịch nhưng các trạng thái này có thể thay đổi ở những thời điểm khác nhau.

> [!TIP] Câu hỏi kiểm tra nhanh
> Nếu Lan thấy "đã khớp 100/100" nhưng hệ thống vẫn báo cổ phiếu **chờ về**, điều đó không tự động là lỗi. Có thể giao dịch đã vượt qua **trading** nhưng vẫn đang trong quy trình **clearing/settlement**.

## 8. Thực hành

**Bài 1 — Phân loại hoạt động.** Minh bán 50 cổ phiếu QRS ở giá khớp 30.000 đồng/cổ phiếu. Hãy:

- [ ] Tính giá trị giao dịch trước phí, thuế.
- [ ] Phân loại: (a) sở giao dịch ghi nhận khớp lệnh; (b) hệ thống xác định tiền phải trả và chứng khoán phải giao; (c) chuyển giao tiền và chứng khoán.
- [ ] Nêu hệ thống/chủ thể thường tham gia ghi sổ và xử lý chuyển giao chứng khoán.

**Bài 2 — Tính nghĩa vụ ròng.** Một thành viên có tổng giao dịch mua phải trả 75 triệu đồng và tổng giao dịch bán được nhận 110 triệu đồng trong nhóm nghĩa vụ đủ điều kiện bù trừ. Thành viên phải **trả ròng** hay **nhận ròng** bao nhiêu?

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

**Bài 1:** Giá trị giao dịch trước phí, thuế: $50 \times 30.000 = 1.500.000$ đồng. (a) **Trading**; (b) **Clearing**; (c) **Settlement**. Hệ thống lưu ký tập trung (**CSD**) và các thành viên lưu ký liên quan tham gia khâu chứng khoán theo mô hình thị trường.

**Bài 2:** $75-110=-35$ triệu đồng. Dấu âm theo công thức đã quy ước nghĩa là thành viên **được nhận ròng 35 triệu đồng**.

</details>

## 9. Đánh giá broker và những lỗi thường gặp

### 9.1. Chọn broker: không chỉ nhìn vào mức phí

Trước khi mở tài khoản, có thể tự đánh giá từng broker theo các nhóm tiêu chí:

| Tiêu chí | Câu hỏi nên đặt ra |
|---|---|
| **Pháp lý và uy tín** | Đơn vị có được cấp phép và có tư cách thành viên cần thiết cho dịch vụ cung cấp không? |
| **Chi phí tổng thể** | Ngoài phí giao dịch còn phí lưu ký, dịch vụ, lãi vay ký quỹ hay điều kiện phát sinh nào? |
| **Chất lượng thực hiện lệnh** | Ứng dụng có ổn định vào giờ cao điểm? Lệnh lỗi, lệnh chờ được thông báo rõ không? |
| **Bảo mật** | Có cơ chế xác thực mạnh, cảnh báo đăng nhập, bảo vệ tài khoản và quy trình xử lý sự cố? |
| **Quản lý tài sản** | Tiền, chứng khoán của khách hàng được quản lý/lưu ký theo cơ chế nào? |
| **Dịch vụ và hỗ trợ** | Có sao kê minh bạch, hỗ trợ khiếu nại và giải thích trạng thái giao dịch đầy đủ? |
| **Sản phẩm phù hợp** | Có cung cấp các sản phẩm và công cụ cần thiết mà không khiến người mới phải dùng đòn bẩy ngoài nhu cầu? |

Không có tiêu chí nào đơn lẻ chứng minh một broker là tốt nhất. **Phí thấp không bù đắp được một hệ thống kém ổn định hoặc quy trình bảo mật yếu.**

### 9.2. Sáu nhầm lẫn cần tránh

1. **"Broker chính là sở giao dịch"** — Sai: broker là bên trung gian phục vụ khách hàng; sở giao dịch tổ chức hoạt động giao dịch.
2. **"Khớp lệnh xong tức là nhận cổ phiếu ngay"** — Sai: cần phân biệt *trading* với *settlement*.
3. **"Clearing là chuyển tiền"** — Chưa đúng: clearing chủ yếu xác định nghĩa vụ; phần chuyển giao thực tế thuộc settlement.
4. **"Depository là ngân hàng giữ toàn bộ tiền mặt"** — Sai: CSD tập trung vào chứng khoán và hệ thống ghi sổ; dòng tiền có cơ chế ngân hàng thanh toán.
5. **"Mọi clearing house đều đứng giữa làm đối tác của mọi giao dịch"** — Sai: vai trò **CCP** chỉ xuất hiện khi cơ chế thị trường quy định như vậy.
6. **"Bán cổ phiếu trên sàn thì doanh nghiệp phát hành nhận tiền"** — Sai trong giao dịch thứ cấp thông thường: **người bán** là bên nhận tiền theo giao dịch.

## 10. Giải thích bằng lời của bạn

Không nhìn lại bài, hãy viết 2–3 câu cho mỗi ý:

- **Khái niệm:** Sự khác nhau giữa trading, clearing và settlement là gì?
- **Nguyên nhân:** Vì sao hàng nghìn lệnh khớp vẫn cần hạ tầng bù trừ?
- **Sơ đồ của tôi:** Vẽ lại bằng tay đường đi từ nhà đầu tư đến broker, sở giao dịch, hạ tầng bù trừ và hai nhánh tiền/chứng khoán.
- **Ứng dụng:** Nếu vừa khớp lệnh bán, bạn kiểm tra trạng thái nào trước khi kỳ vọng rút được tiền?

## 11. Câu hỏi ôn tập

### Câu 1

Một nhà đầu tư cá nhân nhập lệnh mua cổ phiếu trên ứng dụng. Tổ chức nào thường trực tiếp tiếp nhận lệnh của họ?

A. Trung tâm lưu ký chứng khoán.  
B. Ngân hàng thanh toán.  
C. Công ty chứng khoán (broker).  
D. Cơ quan quản lý chứng khoán.

**Đáp án:** C. **Giải thích:** Broker là đầu mối tiếp nhận và xử lý lệnh của khách hàng; CSD và ngân hàng thanh toán tập trung vào các chức năng hậu giao dịch, còn cơ quan quản lý giám sát thị trường.

### Câu 2

Lệnh mua 100 cổ phiếu đã khớp đủ, nhưng chứng khoán chưa hoàn tất chuyển giao. Giai đoạn nào chắc chắn đã xảy ra?

A. Trading.  
B. Settlement.  
C. Cả clearing và settlement đã hoàn tất.  
D. Chuyển khoản tiền cho công ty phát hành.

**Đáp án:** A. **Giải thích:** Khớp lệnh thuộc trading. Dữ kiện không đủ để khẳng định settlement hoàn tất; trong giao dịch thứ cấp thông thường tiền chuyển tới bên bán chứ không phải doanh nghiệp phát hành.

### Câu 3

Chức năng cốt lõi nào mô tả đúng nhất về clearing?

A. Quyết định công ty nào được niêm yết.  
B. Cập nhật giá tham chiếu mọi cổ phiếu.  
C. Giao chứng khoán tận tay từng nhà đầu tư.  
D. Xác định nghĩa vụ phải giao và phải nhận sau giao dịch.

**Đáp án:** D. **Giải thích:** Clearing xác nhận/tính nghĩa vụ tiền và chứng khoán, có thể bù trừ ròng. Việc chuyển giao là trọng tâm của settlement.

### Câu 4

Một thành viên có nghĩa vụ phải trả 90 triệu đồng và được nhận 65 triệu đồng, đủ điều kiện bù trừ tiền. Nghĩa vụ ròng là gì?

A. Nhận 25 triệu đồng.  
B. Trả 25 triệu đồng.  
C. Trả 155 triệu đồng.  
D. Không còn nghĩa vụ.

**Đáp án:** B. **Giải thích:** $90-65=25$ triệu đồng dương, tức phải trả ròng 25 triệu đồng.

### Câu 5

Trong cơ chế Delivery versus Payment (DvP), điều quan trọng nhất là gì?

A. Lệnh mua và lệnh bán luôn khớp ngay lập tức.  
B. Broker không cần kiểm tra điều kiện tài khoản.  
C. Việc giao chứng khoán được gắn với việc thanh toán tiền theo cơ chế hệ thống.  
D. Tất cả giao dịch đều miễn phí.

**Đáp án:** C. **Giải thích:** DvP nhằm giảm rủi ro một vế tài sản được giao nhưng vế thanh toán tương ứng không được thực hiện; nó không bảo đảm khớp lệnh tức thời hoặc xóa mọi chi phí.

### Câu 6

Nhận định nào phân biệt đúng **CSD** và **custodian**?

A. CSD là hạ tầng lưu ký tập trung; custodian cung cấp dịch vụ lưu ký/quản trị tài sản cho khách hàng.  
B. CSD luôn quyết định giá khớp; custodian luôn là sở giao dịch.  
C. CSD chỉ làm việc với tiền gửi tiết kiệm; custodian chỉ khớp lệnh.  
D. Hai thuật ngữ luôn là một pháp nhân và một chức năng.

**Đáp án:** A. **Giải thích:** Đây là hai vai trò phân biệt về cấp độ hệ thống và dịch vụ khách hàng, dù một tổ chức có thể đảm nhiệm nhiều chức năng khi đáp ứng điều kiện.

### Câu 7

Tại Việt Nam, theo hướng dẫn của HOSE và VSDC được dẫn trong bài, chu kỳ thanh toán thông thường đối với cổ phiếu là:

A. T+0.  
B. T+1.  
C. T+3.  
D. T+2.

**Đáp án:** D. **Giải thích:** T+2 là ngày làm việc thứ hai sau ngày khớp lệnh. Lịch của thị trường Mỹ (phần lớn giao dịch là T+1) không thể áp dụng nguyên xi cho Việt Nam.

### Câu 8

Khi đánh giá hai broker có phí tương đương, yếu tố nào cần xem xét thêm?

A. Chỉ màu giao diện ứng dụng.  
B. Pháp lý, độ ổn định hệ thống, bảo mật, dịch vụ và cách quản lý tài sản khách hàng.  
C. Chỉ số lượng quảng cáo của broker.  
D. Số cổ phiếu broker cam kết chắc chắn tăng giá.

**Đáp án:** B. **Giải thích:** Chất lượng môi giới có nhiều chiều; một broker không thể bảo đảm mọi lệnh có bên đối ứng hoặc mọi cổ phiếu tăng giá.

### Câu 9 — Đúng/Sai

**"Settlement là bước tính toán nghĩa vụ tiền và chứng khoán, còn clearing là bước chuyển giao tài sản."**

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Phát biểu đã đảo hai khái niệm: **clearing tính nghĩa vụ**, **settlement thực hiện chuyển giao**.

### Câu 10 — Đúng/Sai

**"Một tổ chức bù trừ có thể quản lý rủi ro thanh toán, nhưng không phải tổ chức bù trừ nào cũng mặc nhiên là CCP."**

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** CCP là cơ chế có chức năng và quy tắc pháp lý riêng; không được đồng nhất mọi tổ chức bù trừ với CCP.

### Câu 11 — Đúng/Sai

**"Trong giao dịch mua bán cổ phiếu thông thường trên thị trường thứ cấp, doanh nghiệp phát hành là bên trực tiếp nhận tiền mua cổ phiếu của nhà đầu tư."**

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Trong giao dịch thứ cấp thông thường, **người bán cổ phiếu** nhận tiền. Doanh nghiệp huy động vốn từ việc phát hành trên thị trường sơ cấp theo cơ chế tương ứng.

### Câu 12 — Đúng/Sai

**"Một giao dịch đã khớp có thể được thông báo cho nhà đầu tư trước khi quy trình thanh toán hoàn tất."**

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** Trading và settlement là hai mốc khác nhau; ứng dụng có thể hiển thị giao dịch khớp khi chứng khoán còn ở trạng thái chờ thanh toán.

## 12. Luyện thêm: bài tập tình huống

**Tình huống A — Sắp xếp quy trình.** Hãy đặt bốn việc sau theo thứ tự hợp lý: (1) ghi nhận tiền và chứng khoán đã chuyển giao; (2) chuyển lệnh tới hệ thống thực hiện giao dịch; (3) xác định nghĩa vụ bù trừ; (4) khớp lệnh.

**Tình huống B — Phân biệt đối tượng.** Một quỹ đầu tư thuê ngân hàng quản lý và theo dõi chứng khoán của mình, bao gồm hỗ trợ các nghiệp vụ về tài sản. Vai trò phù hợp nhất của ngân hàng trong mô tả này là **custodian**, **sở giao dịch**, hay **đơn vị quyết định giá khớp**?

<details>
<summary>Đối chiếu đáp án tình huống</summary>

- **A:** (2) → (4) → (3) → (1), tương ứng chuyển lệnh → trading → clearing → settlement.
- **B:** **Custodian**, vì ngân hàng cung cấp dịch vụ lưu ký/quản trị tài sản cho quỹ, không phải nơi tự quyết định giá khớp.

</details>

## 13. Tóm tắt kiến thức

| Câu hỏi | Câu trả lời ngắn |
|---|---|
| **Ai nhận lệnh từ nhà đầu tư?** | Broker/công ty chứng khoán. |
| **Ai tổ chức khớp lệnh?** | Sở giao dịch hoặc địa điểm thực hiện lệnh phù hợp theo cấu trúc thị trường. |
| **Trading tạo ra điều gì?** | Giao dịch đã khớp với giá và số lượng xác định. |
| **Clearing tạo ra điều gì?** | Nghĩa vụ tiền và chứng khoán để thanh toán. |
| **Settlement làm gì?** | Thực hiện chuyển giao theo nghĩa vụ đã xác định. |
| **CSD hỗ trợ điều gì?** | Hệ thống ghi sổ và chuyển giao chứng khoán. |
| **Ngân hàng thanh toán hỗ trợ điều gì?** | Dòng tiền trong quá trình thanh toán giao dịch. |
| **Chọn broker dựa vào đâu?** | Pháp lý, vận hành, bảo mật, lưu ký, chi phí và hỗ trợ khách hàng. |

**Câu cần nhớ:** *Một lần bấm lệnh là thao tác của nhà đầu tư; một giao dịch hoàn tất là kết quả phối hợp của nhiều lớp hạ tầng tài chính.*

## 14. Tài liệu tham khảo và hình ảnh

### 14.1. Nguồn kiến thức chính thức

1. [HOSE — Các quy định cần biết khi giao dịch chứng khoán tại HOSE (PDF, 2026)](https://staticfile.hsx.vn/Uploads/UploadDocuments/2453338/HTGD_Quy%20dinh%20can%20biet%20khi%20GDCK%20tren%20HOSE_T2.2026.pdf) — tham khảo **sơ đồ hướng dẫn đặt lệnh** ở trang cuối và mô tả **T+2**.
2. [VSDC — Bù trừ và Thanh toán](https://vsdc.vn/vi/sd/XAz40d2Q-9j569TvBgLQaQ) — tìm hiểu cách xác định nghĩa vụ và chu kỳ thanh toán trên thị trường chứng khoán Việt Nam.
3. [Investor.gov (SEC) — Executing an Order](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order) — tìm hiểu quá trình broker định tuyến lệnh tại Mỹ; **không áp dụng mọi chi tiết định tuyến này cho Việt Nam**.
4. [DTCC — Clearing & Settlement Services](https://www.dtcc.com/products-and-services/clearing-settlement-services) — tìm hiểu việc netting, clearing và settlement trong hạ tầng của Mỹ.
5. [Investor.gov (SEC) — New T+1 Settlement Cycle](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin) — giải thích phạm vi và thời điểm chuyển đổi sang T+1 tại Mỹ.

### 14.2. Nguồn ảnh đã sử dụng

- **Hình 1:** [Stockbroker.jpg](https://commons.wikimedia.org/wiki/File:Stockbroker.jpg) — Andy Hill, public domain. [Mở ảnh trực tiếp](https://upload.wikimedia.org/wikipedia/commons/6/67/Stockbroker.jpg).
- **Hình 2:** [Ho Chi Minh stock exchange.jpg](https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_stock_exchange.jpg) — Syced, CC0 1.0. [Mở ảnh trực tiếp](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Ho_Chi_Minh_stock_exchange.jpg/960px-Ho_Chi_Minh_stock_exchange.jpg).
- **Ảnh tham khảo mở rộng:** [Sàn giao dịch NYSE năm 1908](https://commons.wikimedia.org/wiki/File:Stockexchange.jpg) — Helen D. Van Eaton, public domain; có thể dùng để đối chiếu giao dịch sàn truyền thống với quy trình điện tử hiện đại.

*Các sơ đồ và đồ thị trong bài viết trực tiếp bằng **Mermaid trong Markdown**; không cần chạy Python hay tạo file ảnh riêng. Đồ thị bù trừ thể hiện số liệu ví dụ, không phải dữ liệu thị trường.*

## 15. Bài học tiếp theo

[Chứng khoán (Securities)](03-securities.md) — sau khi hiểu **giao dịch được xử lý ra sao**, bạn sẽ tìm hiểu **những loại chứng khoán nào có thể được phát hành, sở hữu và giao dịch**.
