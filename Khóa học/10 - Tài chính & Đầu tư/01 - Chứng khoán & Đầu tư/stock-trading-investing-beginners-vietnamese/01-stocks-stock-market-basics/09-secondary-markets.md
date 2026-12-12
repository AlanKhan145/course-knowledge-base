---
id: stock-beginners-s01-l009
title: "Thị trường thứ cấp (Secondary Markets)"
description: "Phân biệt giao dịch thứ cấp với phát hành mới; hiểu thanh khoản, khám phá giá, sổ lệnh, bid–ask spread và điều kiện khớp lệnh."
order: 9
duration: 4
difficulty: beginner
language: vi
tags: [thi-truong-thu-cap, thanh-khoan, so-lenh, co-phieu]
objectives:
  - Phân biệt thị trường thứ cấp với thị trường sơ cấp theo dòng tiền.
  - Giải thích chức năng thanh khoản và khám phá giá.
  - Đọc bid, ask và tính bid–ask spread trong một ví dụ.
  - Mô tả điều kiện cơ bản để lệnh mua và bán khớp nhau.
prerequisites:
  - "Bài trước: [Tìm hiểu IPO và FPO](./08-understanding-ipo-fpo.md)"
assessment: true
source: "Udemy 696616 — Secondary Markets"
---

# Thị trường thứ cấp (Secondary Markets)

> [!SUMMARY] Một câu tóm tắt
> **Thị trường thứ cấp** là nơi các chứng khoán đã phát hành được mua bán, chuyển nhượng giữa những người tham gia thị trường. Hoạt động này không tự đưa thêm vốn vào doanh nghiệp phát hành, nhưng tạo cơ hội chuyển đổi tài sản thành tiền và góp phần hình thành giá thông qua cung, cầu và cơ chế khớp lệnh.

## 1. Tổng quan

Hãy hình dung một người mua 100 cổ phiếu trong đợt chào bán lần đầu (IPO). Sau sáu tháng, họ cần tiền và muốn bán số cổ phiếu đó. Doanh nghiệp không nhất thiết phải mua lại cổ phiếu, cũng không cần tổ chức thêm một đợt phát hành. Thay vào đó, người sở hữu tìm một người mua khác trên **thị trường thứ cấp** (*secondary market*).

Một hệ thống giao dịch cho phép người mua và người bán gặp nhau tạo ra hai lợi ích quan trọng: **thanh khoản** (*liquidity*) và **khám phá giá** (*price discovery*). Tuy vậy, tìm được người mua không đồng nghĩa với việc luôn bán được ngay, bán được toàn bộ hay bán ở mức giá mong muốn. Để hiểu giới hạn đó, cần biết cách đọc **sổ lệnh**, **giá mua tốt nhất (bid)**, **giá bán tốt nhất (ask)** và **chênh lệch bid–ask**.

Bên cạnh hai chức năng chính, giá giao dịch và dữ liệu thị trường còn có thể hỗ trợ doanh nghiệp trong các đợt huy động vốn về sau, là đầu vào để xây dựng chỉ số chứng khoán và tạo ra một kênh ảnh hưởng tới quản trị công ty.

![Sàn giao dịch chứng khoán New York năm 1908, khi các nhà môi giới thực hiện giao dịch trực tiếp](https://upload.wikimedia.org/wikipedia/commons/a/a6/Stockexchange.jpg "Sàn NYSE năm 1908 — minh họa hình thức giao dịch truyền thống")

*Ảnh: Helen D. Van Eaton, sàn NYSE năm 1908, thuộc phạm vi công cộng tại Hoa Kỳ. [Xem nguồn và điều kiện sử dụng](https://commons.wikimedia.org/wiki/File:Stockexchange.jpg). Ngày nay, nhiều giao dịch được xử lý bằng hệ thống điện tử; hình ảnh này chủ yếu giúp hình dung vai trò kết nối người mua và người bán.*

## 2. Mục tiêu học tập

Sau khi hoàn thành bài học, bạn có thể:

- [ ] Phân biệt thị trường sơ cấp và thứ cấp bằng cách xác định **ai bán chứng khoán, ai nhận tiền**.
- [ ] Giải thích vì sao thị trường thứ cấp hỗ trợ **thanh khoản** và **khám phá giá**, đồng thời nêu được giới hạn của hai chức năng.
- [ ] Xác định **best bid**, **best ask**, tính spread theo giá trị tuyệt đối và tỷ lệ phần trăm.
- [ ] Dự đoán kết quả cơ bản của **lệnh thị trường** và **lệnh giới hạn** khi khối lượng tại mức giá tốt nhất không đủ.
- [ ] Giải thích ở mức nhập môn mối liên hệ giữa giá trên thị trường, chỉ số chứng khoán và khả năng huy động vốn trong tương lai.

## 3. Kiến thức cần chuẩn bị

- Bài trước: [Tìm hiểu IPO và FPO](./08-understanding-ipo-fpo.md) — phân biệt **cổ phần mới được phát hành** với **cổ phần hiện hữu được bán**.
- **Cổ phiếu:** chứng khoán thể hiện một phần quyền sở hữu trong công ty cổ phần.
- **Nhà đầu tư:** người mua hoặc nắm giữ chứng khoán; khi bán lại cổ phiếu, họ có thể trở thành bên bán trong giao dịch thứ cấp.
- **Giá và khối lượng:** mỗi lệnh thường thể hiện mức giá và số lượng cổ phiếu mà người tham gia muốn mua hoặc bán, tùy loại lệnh.

> [!NOTE] Phạm vi
> Bài học giải thích cơ chế phổ biến của thị trường **khớp lệnh liên tục**. Thực tế còn có giao dịch thỏa thuận, phiên đấu giá định kỳ, nhà tạo lập thị trường và các hệ thống ngoài sở giao dịch. Quy tắc bước giá, biên độ giá, loại lệnh, ưu tiên khớp và thời gian thanh toán phụ thuộc từng thị trường.

## 4. Thử đoán trước

1. Bạn đặt mua một cổ phiếu đã niêm yết trên sàn. Vì sao số tiền mua thường không đi thẳng vào tài khoản của công ty phát hành?
2. Có người sẵn sàng bán ở 50,05 USD nhưng người mua chỉ muốn trả 49,95 USD. Giao dịch có tự xảy ra không?
3. Một cổ phiếu có hàng nghìn người theo dõi nhưng tại giá bán thấp nhất chỉ có 40 cổ phiếu. Liệu có thể mua ngay 100 cổ phiếu **đúng mức giá đó**?

Hãy giữ lại dự đoán và kiểm tra ở phần ví dụ.

## 5. Kiến thức cốt lõi

### 5.1. Thị trường thứ cấp là gì và tiền đi về đâu?

**Thị trường sơ cấp** (*primary market*) liên quan đến việc phát hành và phân phối chứng khoán. Khi công ty **phát hành cổ phần mới**, tiền mua cổ phần thường thuộc về công ty sau khi trừ các chi phí liên quan. Nhưng nếu một cổ đông bán **cổ phần hiện hữu** trong đợt chào bán, tiền bán thuộc về cổ đông đó.

**Thị trường thứ cấp** (*secondary market*) chủ yếu thực hiện việc **chuyển nhượng chứng khoán đã tồn tại**. Trong giao dịch giữa hai nhà đầu tư thông thường, bên mua trả tiền và bên bán chuyển chứng khoán; công ty không tạo ra thêm cổ phiếu chỉ vì giao dịch ấy.

```mermaid
flowchart TB
    subgraph P["SƠ CẤP — Phát hành cổ phần mới"]
        P1["Nhà đầu tư"] -->|"Tiền mua cổ phần mới"| P2["Doanh nghiệp phát hành"]
        P2 -->|"Cổ phần mới"| P1
    end
    subgraph S["THỨ CẤP — Chuyển nhượng cổ phần đã có"]
        S1["Người mua"] -->|"Tiền thanh toán"| S2["Người bán hiện hữu"]
        S2 -->|"Cổ phiếu đã phát hành"| S1
    end
    classDef investor fill:#e8f2ff,stroke:#3063a0,color:#17365d
    classDef issuer fill:#e9f8ed,stroke:#24834b,color:#155a34
    class P1,S1,S2 investor
    class P2 issuer
```

**Cách đọc sơ đồ:** ở phát hành mới, doanh nghiệp là bên nhận vốn; ở giao dịch thứ cấp thông thường, tiền đi về phía người đang sở hữu và bán cổ phiếu. Trong thực tế, lệnh và khoản thanh toán có thể qua công ty chứng khoán, tổ chức bù trừ và ngân hàng thanh toán — sơ đồ lược bỏ các khâu trung gian để nhấn mạnh **bên hưởng tiền từ giao dịch**.

| Tiêu chí | Thị trường sơ cấp | Thị trường thứ cấp |
|---|---|---|
| Hoạt động điển hình | Phát hành hoặc phân phối chứng khoán trong đợt chào bán | Mua bán chứng khoán đã phát hành |
| Người bán | Công ty phát hành hoặc cổ đông bán trong đợt chào bán | Nhà đầu tư, tổ chức hoặc bên nắm giữ chứng khoán |
| Ai nhận tiền? | Công ty đối với **cổ phần mới**; cổ đông bán đối với **cổ phần hiện hữu** | Người bán chứng khoán trong giao dịch thông thường |
| Số cổ phần đang lưu hành | Có thể tăng nếu phát hành mới | Không tự tăng vì cổ phiếu chuyển chủ |
| Chức năng nổi bật | Huy động, phân phối vốn | Thanh khoản và khám phá giá |
| Ví dụ | Doanh nghiệp phát hành thêm 1 triệu cổ phần | An bán 100 cổ phiếu cho Bình trên sàn |

> [!TIP] Quy tắc phân biệt nhanh
> Đừng chỉ nhìn tên "IPO", "FPO" hay "giao dịch trên sàn". Hãy hỏi: **Có cổ phần mới được tạo ra không? Ai là người bán? Ai nhận tiền?** Ba câu hỏi này giúp nhận diện bản chất dòng tiền.

### 5.2. Thanh khoản: dễ chuyển cổ phiếu thành tiền đến mức nào?

**Thanh khoản** là mức độ dễ dàng mua hoặc bán một tài sản **trong thời gian hợp lý mà không khiến giá bị bất lợi quá lớn**. Một thị trường có thanh khoản tốt thường giúp nhà đầu tư tìm bên đối ứng dễ hơn, thực hiện lệnh với chi phí thấp hơn và giảm tác động lên giá khi giao dịch.

Có thể nhìn thanh khoản qua nhiều chiều:

| Khía cạnh | Câu hỏi cần đặt ra | Quan sát thường dùng |
|---|---|---|
| **Tốc độ** (*immediacy*) | Có thể giao dịch nhanh không? | Có lệnh đối ứng tại mức giá phù hợp hay không |
| **Độ chặt** (*tightness*) | Giá mua và bán gần nhau đến đâu? | Bid–ask spread |
| **Độ sâu** (*depth*) | Có đủ khối lượng ở các mức giá gần nhất không? | Khối lượng trong sổ lệnh |
| **Khả năng phục hồi** (*resiliency*) | Sau lệnh lớn, thị trường có sớm xuất hiện lệnh mới không? | Diễn biến sổ lệnh và giá sau giao dịch |

Giả sử cổ phiếu A luôn có nhiều lệnh chào mua, chào bán gần nhau; người muốn bán 100 cổ phiếu có thể tìm được đối tác nhanh hơn so với cổ phiếu B chỉ có vài lệnh cách xa nhau. Dù vậy, mức thanh khoản có thể thay đổi nhanh khi tin tức bất ngờ xuất hiện hoặc nhiều người đồng thời muốn bán.

**Điểm đáng chú ý:** thanh khoản của thị trường thứ cấp có thể làm nhà đầu tư sẵn lòng tham gia một đợt phát hành mới hơn, vì họ biết có cơ chế tìm người mua lại về sau. Đây là cách thị trường thứ cấp **gián tiếp hỗ trợ thị trường sơ cấp**, dù bản thân giao dịch thứ cấp không đưa vốn mới vào doanh nghiệp.

### 5.3. Khám phá giá: giá giao dịch được hình thành như thế nào?

**Khám phá giá** (*price discovery*) là quá trình các lệnh, giao dịch và thông tin giúp hình thành mức giá mà người mua và người bán chấp nhận tại một thời điểm.

Mỗi nhà đầu tư có cách đánh giá khác nhau về kết quả kinh doanh, triển vọng, lãi suất, rủi ro hoặc nhu cầu tiền mặt. Họ chuyển đánh giá đó thành quyết định đặt lệnh mua, đặt lệnh bán hoặc tạm thời chưa giao dịch.

```mermaid
flowchart LR
    A["Thông tin mới, kết quả kinh doanh"] --> C["Đánh giá và kỳ vọng"]
    B["Nhu cầu tiền và mức chấp nhận rủi ro"] --> C
    C --> D["Lệnh mua: giá và khối lượng"]
    C --> E["Lệnh bán: giá và khối lượng"]
    D --> F["Cơ chế xác định giá, khớp lệnh"]
    E --> F
    F --> G["Giá và khối lượng giao dịch"]
    G -. "Thông tin tham chiếu mới" .-> C
    classDef info fill:#edf2ff,stroke:#5664ad,color:#1d2869
    classDef action fill:#e7f5ee,stroke:#347c58,color:#164d34
    class A,B,C info
    class D,E,F,G action
```

**Giải thích:** giá được hình thành liên tục từ quá trình đánh giá và hành động của nhiều người. Giá giao dịch quan sát được là **kết quả thị trường tại thời điểm đó**, không phải phép đo chắc chắn về **giá trị nội tại** của doanh nghiệp. Tin tức sai lệch, tâm lý đám đông hoặc thanh khoản thấp đều có thể khiến giá biến động mạnh.

### 5.4. Sổ lệnh, bid, ask và bid–ask spread

**Sổ lệnh** (*order book*) là danh sách các lệnh mua và bán đang chờ khớp trên một hệ thống giao dịch. Mỗi mức giá đi cùng một khối lượng; các lệnh tại cùng mức giá có thể được xếp hàng theo quy tắc ưu tiên của hệ thống.

- **Bid:** giá mà một bên sẵn sàng **mua**.
- **Best bid:** **giá mua cao nhất** đang được chào trong sổ lệnh đang xét.
- **Ask / offer:** giá mà một bên sẵn sàng **bán**.
- **Best ask:** **giá bán thấp nhất** đang được chào trong sổ lệnh đang xét.
- **Last traded price:** giá của **giao dịch gần nhất đã thực hiện**; không nhất thiết trùng best bid hoặc best ask hiện tại.

**Sổ lệnh giả định của cổ phiếu XYZ, đơn vị USD/cổ phiếu:**

| Khối lượng mua | Giá mua (bid) | Giá bán (ask) | Khối lượng bán |
|---:|---:|---:|---:|
| **120** | **49,95** | **50,05** | **40** |
| 200 | 49,90 | 50,10 | 80 |
| 400 | 49,85 | 50,20 | 150 |

Ở hàng đầu tiên, người mua sẵn sàng trả cao nhất là **49,95 USD**; người bán chấp nhận bán thấp nhất là **50,05 USD**. Hai mức giá chưa gặp nhau nên chỉ xét riêng các lệnh đang chờ ở bảng này thì **chưa có lệnh khớp mới**.

**Chênh lệch giá mua–bán** (*bid–ask spread*) được tính bằng:

$$
\text{Spread} = \text{Best Ask} - \text{Best Bid}
$$

$$
\text{Spread} = 50{,}05 - 49{,}95 = 0{,}10\ \text{USD/cổ phiếu}
$$

Để so sánh giữa các cổ phiếu có mức giá khác nhau, đôi khi sử dụng **spread tương đối** với giá trung điểm (*midquote*):

$$
\begin{aligned}
\text{Midquote} &= \frac{\text{Best Bid}+\text{Best Ask}}{2}\\
\text{Spread tương đối} &= \frac{\text{Best Ask}-\text{Best Bid}}{\text{Midquote}}\times100\%
\end{aligned}
$$

Trong ví dụ, midquote = 50,00 USD nên spread tương đối là **0,20%**.

> [!WARNING] Spread không phải toàn bộ chi phí giao dịch
> Nhà đầu tư còn có thể chịu phí, thuế, tác động giá khi lệnh lớn và chênh lệch giữa giá kỳ vọng với giá thực hiện (*slippage*). Spread hẹp cũng không đủ để khẳng định thị trường có thanh khoản sâu nếu số lượng cổ phiếu chào bán quá ít.

### 5.5. Lệnh mua và lệnh bán khớp nhau khi nào?

Ở cơ chế khớp lệnh liên tục đơn giản, một **lệnh mua giới hạn** có thể giao dịch với lệnh bán nếu giá mua giới hạn **lớn hơn hoặc bằng** giá bán đang có thể khớp. Ngược lại, một lệnh bán giới hạn có thể giao dịch nếu giá bán giới hạn **nhỏ hơn hoặc bằng** giá mua đang có thể khớp. Điều kiện giá chưa đủ: còn cần khối lượng đối ứng, lệnh hợp lệ và quy tắc của sàn.

$$
\text{Lệnh mua giới hạn có thể khớp nếu } P_{\text{mua}}\geq P_{\text{bán có thể khớp}}
$$

Hai loại lệnh nền tảng là:

| Loại lệnh | Người đặt lệnh quyết định điều gì? | Điều cần nhớ |
|---|---|---|
| **Market order** (lệnh thị trường) | Ưu tiên giao dịch theo mức giá đối ứng sẵn có, không tự đặt giới hạn giá cố định | Có thể khớp ở nhiều mức giá, hoặc không được thực hiện đầy đủ tùy quy tắc và thanh khoản |
| **Limit order** (lệnh giới hạn) | Chỉ mua ở **giá giới hạn hoặc thấp hơn**; chỉ bán ở **giá giới hạn hoặc cao hơn** | Kiểm soát mức giá nhưng **không bảo đảm được khớp** |

```mermaid
flowchart TD
    A["Nhận lệnh mua hợp lệ"] --> B{"Có lệnh bán ở giá phù hợp?"}
    B -- "Không" --> C["Chờ trong sổ lệnh hoặc xử lý theo điều kiện lệnh"]
    B -- "Có" --> D["Khớp với khối lượng sẵn có"]
    D --> E{"Đã đủ khối lượng mua?"}
    E -- "Rồi" --> F["Hoàn tất phần khớp"]
    E -- "Chưa" --> G{"Còn mức giá phù hợp?"}
    G -- "Có" --> D
    G -- "Không" --> H["Phần còn lại chờ hoặc bị hủy theo điều kiện lệnh"]
    classDef check fill:#fff1da,stroke:#c18126,color:#714b14
    classDef done fill:#e5f5eb,stroke:#358257,color:#1c5636
    class B,E,G check
    class F done
```

**Cách đọc sơ đồ:** lệnh có thể **khớp toàn bộ**, **khớp một phần** hoặc **không khớp**. Số lượng đang chào ở giá tốt nhất không nhất thiết đủ cho cả lệnh; nếu phải đi sang mức giá tiếp theo, giá thực hiện trung bình có thể bất lợi hơn.

**Ví dụ quy tắc giá:** nếu ask tốt nhất đang là 50,05 USD, lệnh giới hạn mua 49,95 USD sẽ chưa tự khớp với ask đó. Lệnh mua giới hạn **50,10 USD** có thể khớp với các lệnh bán ở 50,05 và 50,10 USD (nếu vẫn còn), nhưng **không được trả cao hơn 50,10 USD**.

### 5.6. Sở giao dịch không phải cách duy nhất để giao dịch thứ cấp

Hình ảnh quen thuộc của thị trường thứ cấp là bảng điện trên một **sở giao dịch chứng khoán** (*stock exchange*). Trên thực tế, một lệnh có thể được đưa qua **công ty chứng khoán**, rồi được chuyển tới sở giao dịch, hệ thống giao dịch điện tử, hoặc đối tác phù hợp theo cấu trúc và luật áp dụng. Một số chứng khoán cũng được giao dịch trên thị trường phi tập trung (*over-the-counter*, OTC).

Điều quan trọng không phải mọi giao dịch có diễn ra ở cùng một tòa nhà, mà là có một **cơ chế chuyển quyền sở hữu chứng khoán đã phát hành**, định giá, thực hiện lệnh và thanh toán.

![Bảng điện chứng khoán tại Yaesu, Tokyo năm 2007, thể hiện các mức giá được cập nhật trên thị trường](https://upload.wikimedia.org/wikipedia/commons/9/91/Electronic_stock_board_in_Yaesu%2C_Tokyo_2007.jpg "Bảng điện tại Tokyo — ví dụ về thông tin thị trường hiển thị công khai")

*Ảnh: nappa, Tokyo (2007), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). [Trang nguồn Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Electronic_stock_board_in_Yaesu,_Tokyo_2007.jpg). Bảng giá có thể hiển thị giao dịch và giá tham chiếu; không nên nhầm ảnh bảng giá với toàn bộ sổ lệnh chiều sâu.*

## 6. Vai trò mở rộng của thị trường thứ cấp

### 6.1. Hỗ trợ việc huy động vốn trong tương lai

Giả sử một công ty đã niêm yết muốn phát hành thêm cổ phiếu. Giá và khối lượng giao dịch trước đó cung cấp **tín hiệu tham chiếu** về mức thị trường đang sẵn sàng trao đổi cổ phiếu hiện hữu. Sự tồn tại của thị trường thứ cấp cũng có thể giúp đợt chào bán hấp dẫn hơn vì người mua quan tâm tới khả năng chuyển nhượng sau này.

Tuy nhiên, **giá trên thị trường thứ cấp không tự động là giá phát hành mới**. Giá chào bán còn phụ thuộc cấu trúc đợt phát hành, điều kiện thị trường, quy định, chiết khấu và mức cầu thực tế. Công ty cũng không nhận được tiền từ mọi giao dịch thứ cấp chỉ vì giá cổ phiếu tăng.

```mermaid
flowchart LR
    A["Giao dịch cổ phiếu hiện hữu"] --> B["Giá tham chiếu và thông tin thanh khoản"]
    B --> C["Nhà đầu tư đánh giá khả năng mua, bán"]
    B --> D["Doanh nghiệp tham khảo khi lập kế hoạch chào bán mới"]
    C --> E["Nhu cầu với đợt phát hành tương lai"]
    D --> E
    E -. "Tùy điều kiện pháp lý và thị trường" .-> F["Đợt huy động vốn mới có thể thực hiện"]
    classDef stage fill:#edf5ff,stroke:#446fa6,color:#20446e
    classDef final fill:#e8f5ed,stroke:#3a8057,color:#235a3b
    class A,B,C,D,E stage
    class F final
```

**Ý chính:** thị trường thứ cấp có thể hỗ trợ thị trường sơ cấp **gián tiếp qua giá và thanh khoản**; nó không đồng nghĩa với một dòng tiền mới vào công ty ở mỗi lần mua bán.

### 6.2. Cung cấp dữ liệu để xây dựng chỉ số chứng khoán

**Chỉ số chứng khoán** (*stock market index*) tổng hợp diễn biến của một rổ cổ phiếu theo phương pháp nhất định. Các chỉ số giúp theo dõi một phần thị trường, so sánh hiệu suất và làm chỉ số tham chiếu (*benchmark*).

| Khu vực | Ví dụ chỉ số | Lưu ý |
|---|---|---|
| Hoa Kỳ | S&P 500; Nasdaq Composite | **Nasdaq** còn là tên của một sở giao dịch; chỉ số Nasdaq Composite là khái niệm khác |
| Đức | DAX | Theo dõi rổ cổ phiếu theo tiêu chí của bộ chỉ số |
| Ấn Độ | BSE SENSEX; NIFTY 50 | Hai rổ cổ phiếu có quy tắc lựa chọn và tính toán riêng |
| Việt Nam | VN-Index | Phản ánh nhóm cổ phiếu theo phương pháp của chỉ số, không đại diện mọi hoạt động kinh tế |

Giá các cổ phiếu thành phần được tổng hợp theo công thức và trọng số của từng chỉ số. Vì thế, **chỉ số tăng không có nghĩa tất cả cổ phiếu đều tăng**. Tương tự, thị trường cổ phiếu có thể phản ánh kỳ vọng về tương lai nhưng không phải là bản sao chính xác của toàn bộ nền kinh tế: doanh nghiệp chưa niêm yết, lao động, tiêu dùng và nhiều hoạt động khác không trực tiếp được đo bằng một chỉ số cổ phiếu.

### 6.3. Một kênh tạo áp lực đối với quản trị doanh nghiệp

Thị trường thứ cấp đôi khi còn được liên hệ với **thị trường kiểm soát doanh nghiệp** (*market for corporate control*). Khi kết quả hoạt động kém, giá cổ phiếu có thể giảm; trong một số điều kiện, điều này khiến doanh nghiệp trở thành mục tiêu thâu tóm hấp dẫn hơn. Nếu bên mua giành được quyền kiểm soát, họ có thể thay đổi chiến lược hoặc đội ngũ quản trị.

Nhưng đây **không phải quan hệ tất yếu**. Giá thấp chưa đủ để có thương vụ thâu tóm, còn việc thay ban lãnh đạo phụ thuộc tỷ lệ nắm giữ, quyền biểu quyết, cơ cấu cổ đông, nguồn tài chính, luật cạnh tranh, quy định chào mua và nhiều yếu tố khác. Giá giảm cũng không chứng minh rằng ban lãnh đạo yếu kém: đôi khi nguyên nhân là khó khăn chung của ngành hoặc thị trường.

## 7. Ví dụ minh họa: một lệnh đi qua nhiều mức giá

**Tình huống giả định:** sổ lệnh cổ phiếu XYZ tại một thời điểm có:

| Bên mua chờ khớp | Giá mua (USD) | Giá bán (USD) | Bên bán chờ khớp |
|---:|---:|---:|---:|
| 120 | 49,95 | **50,05** | **40** |
| 200 | 49,90 | **50,10** | **80** |
| 400 | 49,85 | 50,20 | 150 |

Một nhà đầu tư muốn **mua ngay 100 cổ phiếu** theo cơ chế ưu tiên mức bán thấp nhất, giả sử lệnh hợp lệ và không có lệnh nào thay đổi trong khi xử lý.

**Bước 1 — Xác định mức giá đầu tiên.** Mức bán thấp nhất là 50,05 USD, nhưng chỉ có **40 cổ phiếu**, nên lệnh mua 100 cổ phiếu không thể khớp toàn bộ tại giá này.

**Bước 2 — Khớp 40 cổ phiếu đầu tiên.** Giá trị phần này:

$$
40\times50{,}05=2.002\ \text{USD}
$$

**Bước 3 — Chuyển đến mức bán tiếp theo.** Còn 60 cổ phiếu cần mua; mức bán 50,10 USD có 80 cổ phiếu nên có thể khớp tiếp 60 cổ phiếu:

$$
60\times50{,}10=3.006\ \text{USD}
$$

**Bước 4 — Tính tổng tiền và giá thực hiện bình quân:**

$$
\begin{aligned}
\text{Tổng tiền} &= 2.002+3.006=5.008\ \text{USD}\\
\text{Giá mua bình quân} &= \frac{5.008}{100}=50{,}08\ \text{USD/cổ phiếu}
\end{aligned}
$$

Lệnh mua 100 cổ phiếu có giá bình quân **50,08 USD**, cao hơn **best ask ban đầu là 50,05 USD**. Đây là ví dụ về việc **ăn sâu vào sổ lệnh** khi khối lượng tại mức giá tốt nhất không đủ. Nếu đặt lệnh giới hạn mua ở 50,05 USD, người mua có thể chỉ khớp **40 cổ phiếu**, còn 60 cổ phiếu không được mua ở 50,10 USD vì vượt quá giới hạn đã chọn.

```mermaid
sequenceDiagram
    autonumber
    participant B as Người mua 100 CP
    participant M as Hệ thống khớp lệnh
    participant S1 as Bên bán: 40 CP @ 50,05
    participant S2 as Bên bán: 80 CP @ 50,10
    B->>M: Gửi lệnh mua đủ điều kiện giao dịch ngay
    M->>S1: Khớp 40 cổ phiếu
    S1-->>M: 40 CP x 50,05 USD
    M->>S2: Khớp tiếp 60 cổ phiếu
    S2-->>M: 60 CP x 50,10 USD
    M-->>B: Đủ 100 CP, tổng 5.008 USD
```

**Giải thích:** sơ đồ mô phỏng thứ tự xử lý về mặt kinh tế, không mô tả trực tiếp các thông điệp kỹ thuật thực tế giữa hệ thống và từng nhà đầu tư. Thanh toán, lưu ký và chuyển quyền sở hữu diễn ra theo hạ tầng áp dụng.

### 7.1. Biểu đồ: spread tương đối của ba cổ phiếu giả định

Cả ba cổ phiếu dưới đây được giả sử có giá trung điểm là **50 USD**, nhưng có spread lần lượt là 0,05; 0,20 và 0,60 USD. Khi dùng cùng giá trung điểm, spread tương đối tương ứng là 0,10%; 0,40%; 1,20%.

```mermaid
xychart-beta
    title "So sánh spread tương đối (dữ liệu giả định)"
    x-axis ["A", "B", "C"]
    y-axis "Spread (%)" 0 --> 1.5
    bar [0.10, 0.40, 1.20]
```

**Cách diễn giải:** chỉ nhìn spread, A có khoảng mua–bán hẹp nhất. Nhưng để kết luận A dễ giao dịch khối lượng lớn hơn B hay C, còn phải xem **chiều sâu sổ lệnh** và điều kiện giao dịch. Biểu đồ không dùng dữ liệu giá chứng khoán thực và không dự báo biến động tương lai.

## 8. Thực hành

**Bài tự làm:** Một cổ phiếu giả định có sổ lệnh:

| Khối lượng mua | Bid (USD) | Ask (USD) | Khối lượng bán |
|---:|---:|---:|---:|
| 150 | 24,80 | 25,00 | 40 |
| 200 | 24,75 | 25,10 | 90 |
| 300 | 24,70 | 25,20 | 100 |

Một người đặt **lệnh giới hạn mua 100 cổ phiếu với giá tối đa 25,10 USD**.

- [ ] **Nhiệm vụ 1:** Xác định best bid, best ask và spread tuyệt đối.
- [ ] **Nhiệm vụ 2:** Tính midquote và spread tương đối.
- [ ] **Nhiệm vụ 3:** Giả định sổ lệnh không thay đổi, tìm khối lượng khớp ở từng mức giá và tính tổng tiền, giá bình quân (bỏ qua phí).
- [ ] **Nhiệm vụ 4:** Nếu thay bằng lệnh giới hạn mua 100 cổ phiếu ở **25,00 USD**, lệnh có thể khớp toàn bộ ngay không? Vì sao?
- [ ] **Nhiệm vụ 5:** Giải thích trong giao dịch này ai là người nhận tiền bán cổ phiếu.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

1. **Best bid = 24,80 USD**; **best ask = 25,00 USD**. Spread = 25,00 − 24,80 = **0,20 USD**.
2. Midquote = (24,80 + 25,00) / 2 = **24,90 USD**. Spread tương đối = (0,20 / 24,90) × 100% ≈ **0,80%**.
3. Khớp **40 cổ phiếu tại 25,00 USD** và **60 cổ phiếu tại 25,10 USD**. Tổng = 40 × 25,00 + 60 × 25,10 = **2.506 USD**. Giá bình quân = **25,06 USD/cổ phiếu**.
4. Lệnh giới hạn mua 25,00 USD chỉ có thể khớp **40 cổ phiếu** tại mức chào bán tương thích được nêu. Phần còn lại có thể chờ hoặc xử lý theo điều kiện lệnh; không được khớp ở 25,10 USD.
5. Tiền giao dịch thuộc về **những người đang bán cổ phiếu hiện hữu**, không tự động đi vào doanh nghiệp phát hành.

</details>

**Tự kiểm tra thêm:** Nếu doanh nghiệp phát hành mới 100.000 cổ phiếu cùng ngày và đồng thời có 100.000 cổ phiếu cũ được giao dịch trên sàn, hai nhóm giao dịch này có làm tăng tổng số cổ phần lưu hành như nhau không? Hãy giải thích bằng cách xác định **chứng khoán mới tạo ra**.

## 9. Những lỗi thường gặp

| Ngộ nhận | Vì sao chưa đúng? | Cách kiểm tra |
|---|---|---|
| Mỗi lần mua cổ phiếu là đang góp tiền cho công ty | Trong giao dịch thứ cấp thông thường, người bán hiện hữu nhận tiền | Hỏi ai bán, có phát hành mới không |
| Giá giao dịch gần nhất chính là giá có thể mua ngay | Lệnh chào hiện tại có thể đã thay đổi | Xem best ask, best bid và khối lượng gần nhất |
| Spread nhỏ nghĩa là luôn mua bán được khối lượng lớn | Giá tốt nhất có thể chỉ có ít cổ phiếu | Xem độ sâu và khối lượng ở các mức giá tiếp theo |
| Đặt lệnh thị trường là chắc chắn có một giá cố định | Lệnh có thể khớp qua nhiều mức hoặc chịu trượt giá | Xem cấu trúc sổ lệnh và điều kiện lệnh |
| Thanh khoản cao nghĩa là không thể lỗ | Thanh khoản nói về khả năng giao dịch, không loại bỏ rủi ro giá | Tách câu hỏi "có bán được?" và "bán được giá bao nhiêu?" |
| Chỉ số chứng khoán tăng là cả nền kinh tế đang tăng trưởng | Chỉ số đo rổ cổ phiếu cụ thể, không đo toàn bộ sản lượng hay việc làm | Kiểm tra thành phần và phương pháp tính chỉ số |
| Giá cổ phiếu giảm là chắc chắn doanh nghiệp bị thâu tóm | Thâu tóm chịu nhiều ràng buộc về quyền kiểm soát và tài chính | Xem cơ cấu sở hữu, điều kiện pháp lý, động cơ bên mua |

> [!WARNING] Khi giao dịch thực tế
> Giá hiển thị không bảo đảm khối lượng còn tồn tại khi lệnh đến nơi. Những ví dụ trong bài đã cố ý giữ sổ lệnh **không đổi** để người mới học nhìn rõ nguyên lý; kết quả thực tế có thể khác vì lệnh đến liên tục, quy tắc khớp, phí và sự thay đổi giá.

## 10. Giải thích bằng lời của bạn

Không nhìn lại bài, hãy thử tự viết một đoạn ngắn trả lời:

1. Vì sao một giao dịch thứ cấp có thể thay đổi chủ sở hữu cổ phiếu mà **không làm công ty nhận thêm vốn**?
2. Thanh khoản khác với khả năng **kiếm lợi nhuận** như thế nào?
3. Cùng một cổ phiếu, best bid, best ask và giá giao dịch gần nhất khác nhau ra sao?
4. Vì sao người đặt mua 100 cổ phiếu có thể phải trả giá bình quân cao hơn best ask ban đầu?
5. Thị trường thứ cấp ảnh hưởng đến đợt phát hành mới trong tương lai theo con đường nào?

## 11. Câu hỏi ôn tập

### Câu 1

An mua 200 cổ phiếu từ Bình trong một giao dịch thứ cấp thông thường. Ai thường nhận tiền bán cổ phiếu?

A. Cơ quan quản lý thị trường.  
B. Bình, người đang bán cổ phiếu.  
C. Công ty phát hành toàn bộ 200 cổ phiếu mới.  
D. Sở giao dịch với tư cách chủ sở hữu cổ phiếu.

**Đáp án:** B. **Giải thích:** Đây là chuyển nhượng cổ phiếu đã có: Bình bán nên nhận tiền. Công ty không tự tạo thêm cổ phần và không trực tiếp nhận tiền bán trong giao dịch này.

### Câu 2

Trong sổ lệnh có các giá mua 18,20; 18,35; 18,40 USD và giá bán 18,55; 18,60; 18,75 USD. **Best bid** là giá nào?

A. 18,20 USD.  
B. 18,55 USD.  
C. 18,40 USD.  
D. 18,75 USD.

**Đáp án:** C. **Giải thích:** Best bid là giá mua **cao nhất**, tức 18,40 USD; 18,55 USD là giá bán thấp nhất (best ask).

### Câu 3

Best bid là 49,90 USD và best ask là 50,05 USD. Spread tuyệt đối bằng bao nhiêu?

A. 0,15 USD/cổ phiếu.  
B. 0,05 USD/cổ phiếu.  
C. 49,90 USD/cổ phiếu.  
D. 99,95 USD/cổ phiếu.

**Đáp án:** A. **Giải thích:** Spread = 50,05 − 49,90 = **0,15 USD/cổ phiếu**, không phải tổng hoặc trung bình của hai giá.

### Câu 4

Một lệnh giới hạn mua ở 30,00 USD gặp best ask 30,10 USD, không có lệnh bán nào khác ở giá 30,00 USD hoặc thấp hơn. Kết quả đúng nhất trong cơ chế khớp lệnh liên tục đang xét là gì?

A. Lệnh luôn khớp toàn bộ ở 30,10 USD.  
B. Lệnh buộc người bán phải giảm giá về 30,00 USD.  
C. Công ty phải phát hành thêm cổ phiếu.  
D. Lệnh chưa thể khớp với các giá bán đang có vì vượt giới hạn mua.

**Đáp án:** D. **Giải thích:** Lệnh mua giới hạn không được trả cao hơn 30,00 USD; ask 30,10 USD chưa tương thích. Lệnh có thể chờ hoặc được xử lý theo điều kiện của nó.

### Câu 5

Vì sao một thị trường thứ cấp có thanh khoản tốt có thể giúp doanh nghiệp huy động vốn ở một đợt phát hành tương lai?

A. Vì mỗi giao dịch thứ cấp tự tạo cổ phiếu mới.  
B. Vì sở giao dịch luôn bảo đảm giá phát hành.  
C. Vì khả năng bán lại chứng khoán và giá tham chiếu có thể giúp nhà đầu tư đánh giá đợt chào bán.  
D. Vì công ty nhận toàn bộ tiền của các giao dịch cũ.

**Đáp án:** C. **Giải thích:** Thanh khoản và mức giá đang giao dịch là thông tin hữu ích, nhưng ảnh hưởng chỉ **gián tiếp**, không biến tiền chuyển nhượng cũ thành vốn phát hành mới.

### Câu 6

Lệnh mua 100 cổ phiếu muốn giao dịch ngay. Ở best ask chỉ có 40 cổ phiếu, mức ask tiếp theo có đủ 60 cổ phiếu. Điều nào có thể xảy ra?

A. Toàn bộ 100 cổ phiếu chắc chắn khớp ở best ask đầu tiên.  
B. 40 cổ phiếu khớp ở ask đầu, 60 cổ phiếu khớp ở ask tiếp theo nếu lệnh cho phép và sổ lệnh không đổi.  
C. Công ty bắt buộc bổ sung 60 cổ phiếu mới.  
D. Không thể có giao dịch nào nếu không đủ 100 cổ phiếu tại một giá.

**Đáp án:** B. **Giải thích:** Một lệnh có thể khớp qua nhiều mức giá nếu loại lệnh và điều kiện giá cho phép. Đây là lý do giá bình quân có thể khác giá chào tốt nhất ban đầu.

### Câu 7

Một chỉ số chứng khoán tăng 2% trong ngày. Kết luận nào phù hợp nhất?

A. Mọi cổ phiếu đều tăng đúng 2%.  
B. GDP chắc chắn tăng 2%.  
C. Mọi doanh nghiệp niêm yết đều có lãi.  
D. Rổ chứng khoán được chỉ số theo dõi đã biến động theo phương pháp tính của chỉ số; không thể suy ra tình trạng của toàn nền kinh tế chỉ từ đó.

**Đáp án:** D. **Giải thích:** Mỗi chỉ số có thành phần, trọng số và phương pháp riêng. Chỉ số thị trường không thay thế thước đo toàn bộ nền kinh tế.

### Câu 8

Phát biểu nào giải thích hợp lý nhất mối quan hệ giữa giá cổ phiếu giảm và khả năng doanh nghiệp bị thâu tóm?

A. Giá thấp có thể làm một doanh nghiệp hấp dẫn hơn với bên mua trong một số điều kiện, nhưng không tự bảo đảm có thương vụ thâu tóm.  
B. Giá thấp luôn khiến quyền kiểm soát tự động chuyển cho nhà đầu tư mới.  
C. Giá thấp là bằng chứng chắc chắn ban lãnh đạo vi phạm pháp luật.  
D. Sở giao dịch phải thay toàn bộ ban điều hành ngay khi cổ phiếu giảm giá.

**Đáp án:** A. **Giải thích:** Thâu tóm phụ thuộc quyền biểu quyết, quy định, cơ cấu sở hữu, nguồn vốn và nhiều điều kiện khác. Giá giảm chỉ có thể là một yếu tố.

### Câu 9

Những phát biểu nào đúng về **thanh khoản**? (Chọn nhiều.)

A. Spread là một trong những dấu hiệu có thể dùng để đánh giá thanh khoản.  
B. Thanh khoản bảo đảm người nắm giữ cổ phiếu không bao giờ bị lỗ.  
C. Khối lượng tại các mức giá gần nhất giúp đánh giá độ sâu của thị trường.  
D. Nếu giao dịch hôm qua nhiều, hôm nay mọi lệnh đều chắc chắn khớp.

**Đáp án:** A, C. **Giải thích:** A đề cập độ chặt của giá và C đề cập độ sâu. B nhầm thanh khoản với lợi nhuận; D bỏ qua sự thay đổi thanh khoản theo thời gian.

### Câu 10

Những phát biểu nào đúng về **khám phá giá và khớp lệnh**? (Chọn nhiều.)

A. Giá giao dịch gần nhất luôn bằng best ask tại mọi thời điểm.  
B. Thông tin và kỳ vọng của người tham gia có thể ảnh hưởng đến quyết định đặt lệnh.  
C. Best bid là mức giá bán thấp nhất đang được chào.  
D. Lệnh giới hạn kiểm soát mức giá chấp nhận nhưng không bảo đảm sẽ khớp.

**Đáp án:** B, D. **Giải thích:** B mô tả nguồn gốc quyết định mua bán, D mô tả đặc điểm của lệnh giới hạn. A nhầm giá quá khứ với mức chào hiện tại; C nhầm best bid với best ask.

### Câu 11

**Đúng hay sai:** "Giao dịch thông thường giữa hai nhà đầu tư trên thị trường thứ cấp tự làm tăng số cổ phần đang lưu hành của doanh nghiệp."

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Giao dịch chuyển quyền sở hữu cổ phiếu đã tồn tại, không phát hành thêm cổ phần mới.

### Câu 12

**Đúng hay sai:** "Nếu best bid là 24,80 USD và best ask là 25,00 USD, spread bằng 0,20 USD/cổ phiếu."

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** Spread được tính bằng best ask trừ best bid: 25,00 − 24,80 = 0,20 USD.

### Câu 13

**Đúng hay sai:** "Một lệnh giới hạn mua có thể khớp ở mức giá cao hơn giá giới hạn chỉ vì thị trường biến động nhanh."

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Nguyên tắc của lệnh giới hạn mua là chỉ khớp ở giá giới hạn **hoặc thấp hơn**. Thị trường biến động có thể khiến lệnh không khớp, chứ không tự bỏ giới hạn giá.

### Câu 14

**Đúng hay sai:** "Giá cổ phiếu trên thị trường thứ cấp có thể cung cấp thông tin tham chiếu cho doanh nghiệp khi cân nhắc một đợt phát hành mới, nhưng không tự quyết định giá chào bán."

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** Giá thị trường và thanh khoản giúp đánh giá nhu cầu nhưng giá phát hành phụ thuộc thêm điều kiện và cơ chế chào bán cụ thể.

## 12. Tóm tắt kiến thức

- **Thị trường sơ cấp** là khâu phát hành và phân phối chứng khoán; **thị trường thứ cấp** là nơi chuyển nhượng chứng khoán đã tồn tại.
- Trong giao dịch thứ cấp thông thường, **người bán** nhận tiền, còn công ty phát hành **không tự động nhận vốn mới**.
- **Thanh khoản** phản ánh khả năng mua bán thuận lợi, phụ thuộc giá, thời gian và khối lượng; **khám phá giá** phản ánh quá trình nhà đầu tư thể hiện đánh giá thông qua lệnh và giao dịch.
- **Best bid** là giá mua cao nhất; **best ask** là giá bán thấp nhất; **spread = best ask − best bid**.
- Lệnh có thể **khớp toàn bộ, một phần hoặc không khớp**; khối lượng ở best ask/bid có thể không đủ cho lệnh lớn.
- Thị trường thứ cấp gián tiếp hỗ trợ huy động vốn, cung cấp dữ liệu cho chỉ số và có thể tạo áp lực lên quản trị doanh nghiệp, nhưng **không có chức năng nào bảo đảm lợi nhuận hoặc giá trị nội tại**.

## 13. Tài liệu tham khảo và nguồn ảnh

### Tài liệu đọc thêm

1. [Investor.gov — Types of Orders](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders) — so sánh lệnh thị trường, lệnh giới hạn và ý nghĩa giá thực hiện.
2. [Investor.gov — Executing an Order](https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order) — đường đi của lệnh, nhà môi giới và địa điểm thực hiện.
3. [Investor.gov — Understanding Order Types](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14) — minh họa rủi ro khi lệnh giao dịch ở nhiều mức giá.
4. [SEC — Trading Basics (PDF)](https://www.sec.gov/files/trading101basics.pdf) — kiến thức nhập môn về cơ chế giao dịch và các loại lệnh.
5. [S&P Dow Jones Indices — What Is an Index?](https://www.spglobal.com/spdji/en/research-insights/index-literacy/what-is-an-index/) — mục đích và cách hiểu các chỉ số chứng khoán.
6. [Nasdaq — The Stock Market Is Not the Economy](https://www.nasdaq.com/articles/the-stock-market-is-not-the-economy) — giới hạn khi dùng diễn biến cổ phiếu để đánh giá nền kinh tế.
7. [CFA Institute — Standard II(B): Market Manipulation](https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-ii-b) — lý do giá và khối lượng giao dịch có thể bị bóp méo do thao túng thị trường.

### Nguồn và giấy phép hình ảnh

- [Sàn NYSE năm 1908](https://commons.wikimedia.org/wiki/File:Stockexchange.jpg) — Helen D. Van Eaton, Wikimedia Commons; ghi nhận **public domain tại Hoa Kỳ**. Khi tái sử dụng ở quốc gia khác, cần kiểm tra quy định sở tại.
- [Bảng điện chứng khoán Tokyo năm 2007](https://commons.wikimedia.org/wiki/File:Electronic_stock_board_in_Yaesu,_Tokyo_2007.jpg) — nappa, Wikimedia Commons; **CC BY 2.0**, yêu cầu ghi công và liên kết giấy phép.

*Các bảng giá, khối lượng, spread và biểu đồ tính toán trong bài đều là **ví dụ giả định để học tập**, không phải dữ liệu giao dịch thực tế hay dự báo giá.*

## 14. Bài học tiếp theo

[Ai quyết định giá cổ phiếu trên thị trường? (Who Sets the Price in the Stock Market?)](./10-who-sets-the-price-in-the-stock-market.md) — phân tích sâu hơn việc lệnh mua, lệnh bán, cung cầu và kỳ vọng tương tác để hình thành giá thị trường.
