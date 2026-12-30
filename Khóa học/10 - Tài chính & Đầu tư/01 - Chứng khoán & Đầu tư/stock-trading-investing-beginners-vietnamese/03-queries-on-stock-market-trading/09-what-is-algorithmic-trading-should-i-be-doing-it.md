---
id: stock-beginners-s03-l023
title: "Giao dịch thuật toán là gì và có nên sử dụng không? (What is Algorithmic Trading & Should I be doing it.)"
description: "Phân biệt giao dịch thuật toán với giao dịch thủ công, hiểu kiểm thử lịch sử và đánh giá rủi ro trước khi tự động hóa lệnh."
order: 9
duration: 5
difficulty: beginner
language: vi
tags: [giao-dich-thuat-toan, tu-dong-hoa, quan-tri-rui-ro, co-phieu, backtesting]
objectives:
  - Giải thích được giao dịch thuật toán và các khâu có thể tự động hóa.
  - Phân biệt thuật toán thực thi lệnh với chiến lược tạo tín hiệu.
  - Nhận diện được rủi ro dữ liệu, lỗi mã và kiểm thử quá khớp.
  - Lập danh sách kiểm tra trước khi chạy thử quy tắc tự động.
prerequisites:
  - "Bài trước: [Cách chọn nhà môi giới chứng khoán](./08-how-do-i-select-a-stock-broker.md)"
assessment: true
source: "Udemy 696616 — What is Algorithmic Trading & Should I be doing it."
---

# Giao dịch thuật toán là gì và có nên sử dụng không? (What is Algorithmic Trading & Should I be doing it.)

> [!SUMMARY] Một câu tóm tắt
> Giao dịch thuật toán sử dụng quy tắc được mã hóa để tạo tín hiệu, quản lý vị thế hoặc thực thi lệnh. Máy tính giúp thực hiện quy trình nhất quán, nhưng không biến một chiến lược kém thành một chiến lược sinh lời.

## 1. Tổng quan

Hãy tưởng tượng bạn theo dõi hàng chục cổ phiếu mỗi ngày. Thay vì tự mở từng biểu đồ, một chương trình có thể tính chỉ báo, phát hiện điều kiện và gửi thông báo cho bạn. Ở cấp độ phức tạp hơn, chương trình còn có thể kiểm tra giới hạn rủi ro, gửi lệnh tới nhà môi giới và giám sát quá trình khớp lệnh.

Đó là ý tưởng của **Algorithmic Trading (giao dịch thuật toán)**. Khái niệm này kết hợp kiến thức tài chính, toán học, thống kê và lập trình để chuyển một quy trình giao dịch thành các quy tắc có thể thực hiện bằng máy tính.

![Màn hình phần mềm Qtstalker hiển thị biểu đồ nến từ dữ liệu lịch sử chỉ số NIFTY](https://upload.wikimedia.org/wikipedia/commons/8/80/Qtstalker_candlestick_chart.png "Hình 1. Ví dụ dữ liệu thị trường được hiển thị trên phần mềm phân tích")

*Hình 1. Biểu đồ thị trường trong phần mềm Qtstalker. Đây là ví dụ giao diện phân tích dữ liệu, không phải bằng chứng về hiệu quả của bot. Nguồn: [Yndesai — Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Qtstalker_candlestick_chart.png), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).*

**Câu hỏi quan trọng:** Nếu máy tính có thể giao dịch nhanh và không hoảng sợ như con người, tại sao một hệ thống tự động vẫn có thể thua lỗ?

> [!NOTE] Phạm vi học tập
> Thời lượng 5 phút là metadata của bài giảng; phần thực hành bổ trợ cần thêm thời gian. Đây là tài liệu giáo dục, không phải khuyến nghị mua bán chứng khoán. Tôi không phải là cố vấn tài chính (I'm not a financial advisor). Dữ liệu và giới hạn tiền trong các bài tập chỉ là giả định; mã không kết nối tài khoản thật.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Phân biệt giao dịch thủ công, hỗ trợ tự động, tự động thực thi và tự động đầu-cuối.
- [ ] Mô tả luồng dữ liệu, tín hiệu, kiểm soát rủi ro, lệnh và phản hồi khớp lệnh.
- [ ] Giải thích Backtesting, Out-of-sample, Overfitting và Paper Trading.
- [ ] Tính lợi nhuận giả định sau chi phí.
- [ ] Nhận diện rủi ro kỹ thuật, thị trường và tuân thủ.
- [ ] Lập checklist kiểm thử trước khi cân nhắc tự động hóa.

## 3. Kiến thức cần chuẩn bị

- [Cách chọn nhà môi giới chứng khoán](./08-how-do-i-select-a-stock-broker.md): nhà môi giới (broker) là bên cung cấp dịch vụ giao dịch và có thể cung cấp giao diện lập trình API, tùy dịch vụ.
- **Lệnh giao dịch:** yêu cầu mua hoặc bán; lệnh được chấp nhận không đồng nghĩa với đã khớp toàn bộ.
- **Thanh khoản:** khả năng mua hoặc bán một tài sản với mức ảnh hưởng giá nhất định.
- **Trượt giá (slippage):** chênh lệch giữa giá dự kiến và giá thực thi; có thể thuận lợi hoặc bất lợi, nhưng cần mô hình hóa chi phí bất lợi.
- Kiến thức Python cơ bản là hữu ích khi thực hành nhưng không bắt buộc để hiểu lý thuyết.

## 4. Thử đoán trước

1. Một bot khớp lệnh nhanh gấp nhiều lần con người có chắc chắn sinh lời không?
2. Nếu đã tìm được quy tắc có lợi nhuận cao trên dữ liệu quá khứ, có thể xem đó là lợi nhuận tương lai không?
3. Khi hệ thống gửi lệnh nhưng bị mất kết nối trước khi nhận phản hồi, có nên ngay lập tức gửi lại lệnh giống hệt không?

## 5. Kiến thức cốt lõi

### 5.1. Algorithmic Trading là gì?

Giao dịch thuật toán là việc sử dụng chương trình máy tính để thực hiện các quyết định hoặc thao tác giao dịch dựa trên quy tắc xác định. Quy tắc có thể đơn giản như một ngưỡng giá hoặc phức tạp như mô hình thống kê.

Ví dụ: chương trình theo dõi giá đóng cửa và phát cảnh báo khi giá vượt đường trung bình 20 phiên. Quy tắc này xác định được bằng toán học, có thể lập trình và kiểm tra lại. Tuy nhiên, phát cảnh báo chưa đồng nghĩa với mở vị thế.

| Mức tự động hóa | Con người làm gì? | Chương trình làm gì? |
| --- | --- | --- |
| Thủ công | Phân tích, quyết định, đặt lệnh | Hiển thị dữ liệu |
| Hỗ trợ quyết định | Xem xét tín hiệu và quyết định | Lọc cổ phiếu, tính chỉ báo, cảnh báo |
| Tự động thực thi | Quyết định mục tiêu giao dịch | Chia, gửi và quản lý lệnh theo tham số |
| Tự động đầu-cuối | Thiết kế quy tắc, hạn mức, giám sát | Tạo tín hiệu, kiểm soát và thực thi theo quy tắc |

### 5.2. Hai mục đích chính của giao dịch thuật toán

| Tiêu chí | Thuật toán thực thi lệnh (execution algorithm) | Thuật toán tạo tín hiệu (signal/strategy algorithm) |
| --- | --- | --- |
| Câu hỏi trung tâm | Thực hiện lệnh đã quyết định như thế nào? | Khi nào, tài sản nào, có nên giao dịch? |
| Đầu vào | Mã cổ phiếu, hướng mua/bán, khối lượng mục tiêu | Giá, khối lượng, dữ liệu và quy tắc |
| Đầu ra | Các lệnh con, thời điểm hoặc cách gửi | Tín hiệu, vị thế mục tiêu hoặc không có tín hiệu |
| Mục tiêu | Quản lý chất lượng thực thi và tác động thị trường | Tìm lợi thế giao dịch có thể kiểm chứng |
| Ví dụ | TWAP, VWAP | Quy tắc giao cắt đường trung bình |

**TWAP (Time-Weighted Average Price)** thường phân bổ thực thi theo thời gian; **VWAP (Volume-Weighted Average Price)** liên quan đến mục tiêu hoặc lịch thực thi dựa trên khối lượng. Cả hai không tự quyết định một cổ phiếu có đáng mua hay không.

Một hệ thống Automated Trading có thể phối hợp cả thuật toán tạo tín hiệu, kiểm soát rủi ro và thuật toán thực thi. Cách dùng thuật ngữ có thể khác giữa các tổ chức; tự động thực thi là một phần của giao dịch thuật toán, không phải hai lĩnh vực hoàn toàn tách biệt.

```mermaid
flowchart TB
    A["Dữ liệu thị trường"] --> B["Thuật toán tạo tín hiệu"]
    B --> C["Vị thế mục tiêu"]
    M["Quyết định giao dịch của con người"] --> C
    C --> R{"Kiểm tra rủi ro và dữ liệu"}
    R -- "Không đạt" --> X["Từ chối / cảnh báo"]
    R -- "Đạt" --> D["Thuật toán thực thi"]
    D --> E["Broker / thị trường"]
    E --> F["Trạng thái lệnh và khớp lệnh"]
    F --> G["Đối soát vị thế, nhật ký"]
    G --> R
    classDef data fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef risk fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef exec fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef stop fill:#fee2e2,stroke:#dc2626,color:#991b1b
    class A,B,M,C data
    class R risk
    class D,E,F,G exec
    class X stop
```

*Sơ đồ 1. Cả tín hiệu tự động lẫn quyết định thủ công đều có thể đi vào cùng luồng kiểm soát và thực thi.*

### 5.3. Các thành phần của hệ thống

| Thành phần | Trách nhiệm | Ví dụ kiểm tra |
| --- | --- | --- |
| Market Data | Thu thập giá, khối lượng, thời gian | Dữ liệu có thiếu hoặc trễ không? |
| Strategy Engine | Tính chỉ báo và điều kiện vào/thoát | Có sử dụng thông tin tương lai không? |
| Risk Engine | Kiểm tra vị thế, giá trị và số lệnh | Có vượt hạn mức không? |
| Order Management | Quản lý vòng đời lệnh | Lệnh đang chờ, khớp một phần hay bị hủy? |
| Broker API | Giao tiếp với dịch vụ môi giới được phép | Kết nối và quyền API có phù hợp không? |
| Monitoring & Logging | Ghi nhận hoạt động, lỗi, cảnh báo | Có phát hiện và đối soát được lệnh bất thường không? |

Ví dụ, thuật toán phát tín hiệu mua không có nghĩa hệ thống được phép mua ngay. Bộ kiểm soát rủi ro có thể từ chối tín hiệu, và nhà môi giới có thể từ chối hoặc chỉ khớp một phần lệnh.

### 5.4. Nền tảng kiến thức cần có

| Nhóm kỹ năng | Vai trò |
| --- | --- |
| Tài chính và vi cấu trúc thị trường | Hiểu loại lệnh, thanh khoản, chênh lệch giá mua/bán, quy định thị trường |
| Toán học và thống kê | Tính lợi nhuận, biến động, đánh giá kết quả và kiểm định giả thuyết |
| Lập trình | Xử lý dữ liệu, viết quy tắc, kiểm thử và quản lý lỗi |
| Quản trị rủi ro | Xác định giới hạn, tình huống dừng và kế hoạch ứng phó |
| Vận hành và tuân thủ | Giám sát, bảo mật, đối soát, kiểm tra điều kiện sử dụng dịch vụ |

Trong tổ chức chuyên nghiệp, các vai trò nghiên cứu định lượng, phát triển phần mềm và kiểm soát rủi ro có thể do những người khác nhau đảm nhiệm. Một cá nhân vẫn có thể học và mô phỏng hệ thống đơn giản; không phải mọi hình thức giao dịch thuật toán đều cần cơ sở hạ tầng tốc độ cao hoặc một đội ngũ lớn.

### 5.5. Lợi ích và giới hạn

| Lợi ích tiềm năng | Giới hạn tương ứng |
| --- | --- |
| Áp dụng quy tắc nhất quán | Quy tắc sai sẽ được lặp lại một cách nhất quán |
| Xử lý nhiều dữ liệu nhanh | Dữ liệu sai hoặc trễ có thể lan sang nhiều quyết định |
| Giảm quyết định bốc đồng tại thời điểm đặt lệnh | Thiên kiến vẫn có thể nằm trong lựa chọn dữ liệu và thiết kế quy tắc |
| Có thể kiểm thử lại | Backtest phụ thuộc vào cách mô phỏng và giai đoạn dữ liệu |
| Dễ ghi nhật ký hơn nếu thiết kế tốt | Vẫn cần giám sát, bảo trì và xử lý sự cố |

Tốc độ thực thi không phải là lợi thế dự báo. Một chiến lược không có lợi thế kinh tế sau chi phí không trở nên có lợi chỉ vì được chạy nhanh hơn.

## 6. Giải thích chi tiết

### 6.1. Vòng đời phát triển: từ ý tưởng đến kiểm thử

**Backtesting** là thử một quy tắc trên dữ liệu lịch sử theo các giả định thực thi được xác định trước. Đó là kết quả mô phỏng, không phải giao dịch đã diễn ra.

**In-sample** là dữ liệu dùng để phát triển hoặc lựa chọn tham số. **Out-of-sample** là dữ liệu chưa dùng trong quá trình đó, dùng để đánh giá khả năng tổng quát hóa. Với chuỗi thời gian, nên tách theo thứ tự thời gian, tránh ngẫu nhiên trộn quá khứ và tương lai.

```mermaid
flowchart TD
    A["Đặt giả thuyết và quy tắc vào / thoát"] --> B["Chuẩn hóa dữ liệu theo thời gian"]
    B --> C["Phát triển và thử nghiệm trong mẫu"]
    C --> D["Cố định quy tắc và chi phí giả định"]
    D --> E["Kiểm tra trên dữ liệu ngoài mẫu"]
    E --> F{"Đạt tiêu chí kiểm thử đã định?"}
    F -- "Không" --> G["Xem lại giả thuyết"]
    G --> H["Chuẩn bị giai đoạn kiểm tra mới độc lập"]
    H --> C
    F -- "Có" --> I["Paper trading và kiểm thử lỗi"]
    I --> J["Đánh giá độc lập, quyền và giới hạn"]
    J --> K["Cân nhắc triển khai có giám sát nếu phù hợp"]
    classDef test fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef check fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef safe fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B,C,D,E,G,H test
    class F,J check
    class I,K safe
```

*Sơ đồ 2. Nếu sửa chiến lược dựa trên kết quả ngoài mẫu, tập dữ liệu đó không còn độc lập để đánh giá phiên bản mới. Cần một giai đoạn chưa sử dụng khác.*

Một số câu hỏi cần đặt ra khi đọc kết quả:

- Chiến lược có được thử qua thị trường tăng, giảm và đi ngang không?
- Phí, chênh lệch giá mua/bán, trượt giá, thuế áp dụng và thanh khoản đã được xét chưa?
- Điều kiện vào và thoát vị thế có xác định rõ không?
- So sánh với chuẩn tham chiếu hợp lý trên cùng giai đoạn chưa?
- Kết quả có phụ thuộc vào vài giao dịch đặc biệt tốt không?

### 6.2. Overfitting và các sai lệch dữ liệu

**Overfitting (quá khớp)** xảy ra khi quy tắc được tinh chỉnh quá sát dữ liệu đã quan sát, kể cả những biến động ngẫu nhiên. Thành tích trong mẫu đẹp nhưng kết quả trên dữ liệu mới có thể kém.

| Sai lệch | Ví dụ | Cách kiểm tra |
| --- | --- | --- |
| Overfitting | Thử hàng trăm cấu hình rồi chỉ báo cáo cấu hình đẹp nhất | Tách tập kiểm tra, giới hạn độ phức tạp, ghi lại các thử nghiệm |
| Look-ahead bias | Dùng giá đóng cửa hôm nay để giả định đã khớp ở giá mở cửa hôm nay | Kiểm tra thời điểm thông tin thực sự có sẵn |
| Survivorship bias | Chỉ kiểm thử cổ phiếu còn niêm yết hiện nay | Dùng danh sách chứng khoán theo từng thời điểm nếu có |
| Chi phí bị bỏ sót | Giả định mọi lệnh khớp miễn phí tại giá lý tưởng | Mô hình hóa phí, trượt giá và giới hạn khớp |

![Biểu đồ nến giá và đường trung bình SMA 50 trong một ví dụ phân tích](https://upload.wikimedia.org/wikipedia/commons/9/95/Price_Candlestick_Charts_%28US%24%29_and_SMA%2850%29.png "Hình 2. Giá và SMA là đầu vào có thể dùng để xây quy tắc")

*Hình 2. Minh họa biểu đồ giá và SMA(50), không phải kết quả của chiến lược trong bài. Nguồn: [Nikolay Zvezdin — Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Price_Candlestick_Charts_(US%24)_and_SMA(50).png), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), ảnh nguyên bản.*

Có thể quan sát đường trung bình làm mượt biến động giá, nhưng nó có độ trễ và không dự đoán chắc chắn diễn biến tiếp theo.

### 6.3. Rủi ro vận hành không thể bỏ qua

| Rủi ro | Hậu quả có thể xảy ra | Kiểm soát minh họa |
| --- | --- | --- |
| Dữ liệu trễ hoặc sai đơn vị | Tạo tín hiệu không phù hợp | Kiểm tra timestamp, đơn vị, dữ liệu thiếu |
| Lỗi logic hoặc cấu hình | Sai khối lượng, lặp lệnh | Unit test, review mã, hạn mức |
| Mất kết nối | Không biết lệnh đã được nhận chưa | Đối soát trạng thái trước khi thử lại; dùng mã lệnh duy nhất nếu broker hỗ trợ |
| Khớp lệnh một phần | Vị thế thực khác vị thế mục tiêu | Theo dõi số lượng thực khớp |
| Giá biến động mạnh, ít thanh khoản | Trượt giá hoặc không thể thoát vị thế như dự kiến | Giới hạn giao dịch và mô phỏng điều kiện bất lợi |
| API bị lộ hoặc cấp quyền quá rộng | Thao tác ngoài dự kiến hoặc trái phép | Quyền tối thiểu, bảo vệ thông tin xác thực, thu hồi quyền khi cần |
| Hệ thống không được giám sát | Lỗi kéo dài, thiệt hại tích lũy | Nhật ký, cảnh báo, cơ chế ngắt lệnh mới |

**Kill switch** là công tắc ngắt hoạt động của hệ thống trong tình huống bất thường. Chặn gửi lệnh mới không tự động hủy lệnh đang chờ hoặc đóng các vị thế hiện có. Cần xác định riêng các bước đối soát và xử lý chúng theo điều kiện thực tế.

```mermaid
flowchart TD
    A["Chuẩn bị yêu cầu lệnh"] --> B{"Dữ liệu hợp lệ và trong hạn mức?"}
    B -- "Không" --> X["Chặn lệnh và ghi lý do"]
    B -- "Có" --> C{"Công tắc dừng đang bật?"}
    C -- "Có" --> X
    C -- "Không" --> D["Gửi yêu cầu lệnh"]
    D --> E{"Đã nhận trạng thái xác định?"}
    E -- "Chưa biết" --> F["Tạm ngừng gửi lại và đối soát với broker"]
    F --> E
    E -- "Có" --> G["Cập nhật trạng thái và vị thế thực khớp"]
    G --> H["Ghi nhật ký và giám sát"]
    classDef check fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef stop fill:#fee2e2,stroke:#dc2626,color:#991b1b
    classDef ok fill:#dcfce7,stroke:#16a34a,color:#14532d
    class B,C,E check
    class X,F stop
    class A,D,G,H ok
```

*Sơ đồ 3. Không nên xem mất phản hồi là bằng chứng lệnh thất bại: yêu cầu có thể đã đến broker.*

### 6.4. Chi phí và quy định

Những hệ thống quy mô lớn có thể tốn chi phí dữ liệu, hạ tầng, phát triển, kiểm thử và nhân sự. Một số tổ chức hoặc hình thức truy cập thị trường phải đáp ứng các yêu cầu về kiểm soát, vốn hoặc hệ thống. Quy định và chế tài phụ thuộc vào thị trường, loại thành viên, hình thức truy cập và phạm vi pháp lý; không thể mặc định rằng mọi nhà đầu tư cá nhân đều chịu cùng yêu cầu như công ty giao dịch chuyên nghiệp.

Tại Hoa Kỳ, FINRA có hướng dẫn cho các công ty thành viên về kiểm soát và giám sát chiến lược thuật toán [Regulatory Notice 15-09](https://www.finra.org/sites/default/files/notice_doc_file_ref/Notice_Regulatory_15-09.pdf). Tài liệu này hữu ích để hiểu nguyên tắc vận hành, không thay thế quy định tại Việt Nam. Khi tìm hiểu dịch vụ thực tế, cần đối chiếu với điều khoản broker, [Ủy ban Chứng khoán Nhà nước](https://www.ssc.gov.vn/) và quy định thị trường liên quan.

### 6.5. Người mới có nên dùng giao dịch thuật toán?

| Nhu cầu / năng lực | Mức độ học tập phù hợp để xem xét |
| --- | --- |
| Chưa nắm cách lệnh và thị trường hoạt động | Tìm hiểu giao dịch thủ công và cơ chế khớp lệnh |
| Muốn theo dõi nhiều cổ phiếu | Công cụ lọc dữ liệu và cảnh báo, không đặt lệnh |
| Biết Python và muốn kiểm nghiệm một giả thuyết | Backtest có kiểm soát, dữ liệu tách theo thời gian |
| Muốn kiểm tra quy trình tự động | Paper trading, kiểm thử lỗi và giám sát |
| Đang đánh giá triển khai phức tạp | Phân tích nguồn lực, rủi ro, điều kiện pháp lý và hỗ trợ chuyên môn |

Không bắt buộc phải tự xây một bot để đầu tư. Người mới không nên xem tự động hóa đầu-cuối bằng tiền thật là bước khởi đầu mặc định. Môi trường học tập có người hướng dẫn hoặc nhóm có năng lực bổ sung giúp phát hiện sai sót mà một cá nhân có thể bỏ qua.

> [!WARNING] Cảnh báo
> Không xem lời quảng cáo bot “cam kết lợi nhuận” hoặc một biểu đồ backtest đẹp là bằng chứng đủ để giao tiền hay quyền API. Paper trading kiểm tra một phần quy trình, nhưng không tái hiện hoàn hảo giá khớp, thanh khoản hay độ trễ thật.

## 7. Ví dụ minh họa

### 7.1. Ví dụ 1 — Chia một lệnh có sẵn

Giả sử tổ chức đã quyết định thực hiện lệnh mua 1.000 cổ phiếu. Một cách minh họa thực thi theo lịch đều là chia số lượng mục tiêu thành 5 lệnh con, mỗi lệnh 200 cổ phiếu.

| Lần gửi dự kiến | Số cổ phiếu | Tổng số đã yêu cầu đến thời điểm đó |
| --- | ---: | ---: |
| 1 | 200 | 200 |
| 2 | 200 | 400 |
| 3 | 200 | 600 |
| 4 | 200 | 800 |
| 5 | 200 | 1.000 |

Đây chỉ là kế hoạch gửi lệnh, chưa phải số lượng đã khớp. Nếu lần đầu chỉ khớp 120 cổ phiếu, chương trình phải theo dõi 80 cổ phiếu còn chờ và trạng thái thực tế trước khi điều chỉnh. Việc chia lệnh có thể giúp quản lý tác động thị trường nhưng không đảm bảo giá tốt hơn.

### 7.2. Ví dụ 2 — Cảnh báo giao cắt SMA20 bằng Python

Đường trung bình động đơn giản (Simple Moving Average — SMA) của 20 giá đóng cửa gần nhất:

$$
SMA_{20,t} = \frac{1}{20}\sum_{i=0}^{19}P_{t-i}
$$

Trong đó $P_t$ là giá đóng cửa của phiên $t$. Một cảnh báo giao cắt lên xuất hiện nếu:

- Phiên trước: giá đóng cửa nhỏ hơn hoặc bằng SMA20.
- Phiên hiện tại: giá đóng cửa lớn hơn SMA20.

Chỉ sử dụng cảnh báo sau khi dữ liệu đóng cửa phiên hiện tại đã có. Mã dưới đây không gửi lệnh, không tính hiệu suất đầu tư và không dùng dữ liệu chứng khoán thật.

Cài đặt nếu cần: `pip install numpy pandas matplotlib`.

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# Dữ liệu giả lập, cố định để có thể chạy lại cùng kết quả.
rng = np.random.default_rng(42)
day = np.arange(1, 81)
price = 100 + 0.06 * day + 3 * np.sin(day / 4) + rng.normal(0, 0.45, len(day))

df = pd.DataFrame({"day": day, "close": price})
df["sma20"] = df["close"].rolling(20, min_periods=20).mean()

# Chỉ phát hiện giao cắt bằng dữ liệu đến hết phiên hiện tại.
above_now = df["close"] > df["sma20"]
below_or_equal_before = df["close"].shift(1) <= df["sma20"].shift(1)
df["alert"] = above_now & below_or_equal_before

alerts = df[df["alert"]]
print(alerts[["day", "close", "sma20"]].round(2).to_string(index=False))

# Đồ thị tự vẽ bằng dữ liệu giả lập.
plt.style.use("seaborn-v0_8-whitegrid")
fig, ax = plt.subplots(figsize=(11, 5.5), layout="constrained")
ax.plot(df["day"], df["close"], color="#164e63", lw=1.8, label="Giá đóng cửa")
ax.plot(df["day"], df["sma20"], color="#ea580c", lw=2.2, label="SMA 20 phiên")
ax.scatter(alerts["day"], alerts["close"], color="#16a34a",
           marker="^", s=100, edgecolor="white", zorder=5, label="Cảnh báo giao cắt lên")
ax.set(title="Cảnh báo giao cắt SMA20 — dữ liệu giả lập",
       xlabel="Phiên giao dịch giả lập", ylabel="Giá giả định (đơn vị tiền)")
ax.legend(loc="upper left", frameon=True)
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

**Cách đọc đồ thị:** đường màu xanh đậm biểu diễn giá; đường màu cam là SMA20; tam giác màu xanh lá đánh dấu thời điểm phát hiện giao cắt từ dưới lên. 19 phiên đầu chưa đủ dữ liệu SMA20, vì vậy không được tạo cảnh báo từ các phép so sánh thiếu dữ liệu.

Thay cảnh báo bằng lệnh mua tùy tiện sẽ bỏ qua quy tắc thoát, vốn, chi phí và cơ chế khớp lệnh. Vì thế đây chỉ là một phần của hệ thống, chưa phải chiến lược hoàn chỉnh.

### 7.3. Ví dụ 3 — Kết quả trước và sau chi phí

Giả sử một kiểm thử lịch sử (minh họa, không phải kết quả từ đoạn mã SMA20) có vốn ban đầu 100 triệu đồng:

| Khoản mục | Giá trị giả định |
| --- | ---: |
| Lợi nhuận gộp trước chi phí | 8.000.000 đồng |
| Phí và thuế giao dịch giả định | 1.000.000 đồng |
| Tổn thất do trượt giá giả định | 2.000.000 đồng |
| Lợi nhuận ròng | 5.000.000 đồng |

$$
R_{net}=\frac{\text{Lợi nhuận gộp}-\text{Tổng chi phí}}{\text{Vốn ban đầu}}\times100\%
$$

$$
R_{net}=\frac{8.000.000-1.000.000-2.000.000}{100.000.000}\times100\%=5\%
$$

Chênh lệch 3 điểm phần trăm giữa lợi nhuận gộp và ròng cho thấy vì sao không thể bỏ qua chi phí. Ví dụ này giả sử không có dòng tiền nộp/rút trong kỳ, các khoản chi phí không bị tính trùng và không dùng đòn bẩy.

```python
import matplotlib.pyplot as plt

# Tất cả các giá trị đều là giả định, đơn vị triệu đồng.
gross, fees, slippage = 8, 1, 2
after_fees = gross - fees
net = after_fees - slippage

labels = ["Lợi nhuận\ngộp", "Phí + thuế", "Trượt giá", "Lợi nhuận\nròng"]
bottom = [0, after_fees, net, 0]
heights = [gross, fees, slippage, net]
colors = ["#0f766e", "#f59e0b", "#ea580c", "#2563eb"]
values = [gross, -fees, -slippage, net]

plt.style.use("seaborn-v0_8-whitegrid")
fig, ax = plt.subplots(figsize=(9, 5), layout="constrained")
bars = ax.bar(labels, heights, bottom=bottom, color=colors, width=0.62)
for i, level in enumerate([gross, after_fees, net]):
    ax.plot([i + .31, i + .69], [level, level],
            color="#64748b", linestyle="--", linewidth=1)
for bar, value in zip(bars, values):
    ax.text(bar.get_x() + bar.get_width()/2,
            bar.get_y() + bar.get_height()/2,
            f"{value:+g}" if value < 0 else f"{value:g}",
            ha="center", va="center", weight="bold", color="white")
ax.set(title="Từ lợi nhuận gộp 8% đến lợi nhuận ròng 5%",
       ylabel="Triệu đồng (vốn ban đầu 100 triệu đồng)")
ax.set_ylim(0, 9)
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

Đồ thị waterfall thể hiện số tiền giảm ở từng khoản, không phải hiệu suất thực tế của người học.

### 7.4. Ví dụ 4 — Nhận diện quá khớp qua dữ liệu ngoài mẫu

Xét hai bộ quy tắc A và B có kết quả giả định sau chi phí tại hai giai đoạn khác nhau:

| Quy tắc | Trong mẫu | Ngoài mẫu |
| --- | ---: | ---: |
| A — nhiều tham số được tinh chỉnh | +18% | -4% |
| B — ít tham số hơn | +8% | +3% |

```python
import numpy as np
import matplotlib.pyplot as plt

labels = ["Quy tắc A", "Quy tắc B"]
x = np.arange(len(labels))
width = 0.32
inside = [18, 8]
outside = [-4, 3]

plt.style.use("seaborn-v0_8-whitegrid")
fig, ax = plt.subplots(figsize=(8, 5), layout="constrained")
b1 = ax.bar(x - width/2, inside, width, label="Trong mẫu", color="#0e7490")
b2 = ax.bar(x + width/2, outside, width, label="Ngoài mẫu", color="#f59e0b")
ax.bar_label(b1, fmt="%+g%%", padding=4)
ax.bar_label(b2, fmt="%+g%%", padding=4)
ax.axhline(0, color="#475569", linewidth=1)
ax.set_xticks(x, labels)
ax.set_ylim(-7, 23)
ax.set(title="Hiệu suất trong mẫu và ngoài mẫu — ví dụ giả định",
       ylabel="Lợi nhuận ròng từng giai đoạn (%)")
ax.legend()
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

Sự suy giảm mạnh của A là dấu hiệu cần điều tra quá khớp hoặc sự thay đổi điều kiện thị trường; chỉ hai kết quả này không đủ kết luận nguyên nhân, cũng không chứng minh B tốt trong tương lai.

## 8. Thực hành

**Bài tự làm:** Thiết kế một chương trình chỉ cảnh báo khi giá một cổ phiếu giảm ít nhất 3% so với giá đóng cửa phiên trước. Không kết nối broker.

Dữ liệu giả định: giá tham chiếu đóng cửa phiên trước là 100.000 đồng, giá mới quan sát là 96.500 đồng. Dữ liệu đến muộn 45 giây, trong khi giới hạn độ trễ giả định của bài tập là 10 giây.

- [ ] Tính tỷ lệ thay đổi giá.
- [ ] Xác định điều kiện giảm ít nhất 3% có thỏa mãn không.
- [ ] Xác định liệu có được phát cảnh báo giao dịch từ dữ liệu này không.
- [ ] Nêu thêm ba rủi ro và biện pháp tương ứng nếu sau này chuyển sang tự động đặt lệnh.
- [ ] Giải thích làm thế nào để ngừng hoạt động khi có sự cố.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

**Bước 1:** Tỷ lệ biến động:

$$
\frac{96.500-100.000}{100.000}\times100\%=-3,5\%
$$

Điều kiện ngưỡng giá đã thỏa mãn vì -3,5% nhỏ hơn hoặc bằng -3%.

**Bước 2:** Dữ liệu đến muộn 45 giây, vượt giới hạn 10 giây của bài tập. Hệ thống từ chối phát tín hiệu giao dịch dựa vào dữ liệu này và ghi cảnh báo dữ liệu trễ.

**Bước 3:** Có thể mô phỏng bằng Python thuần:

```python
def evaluate_alert(previous_close, current_price, age_seconds):
    if previous_close <= 0 or current_price <= 0 or age_seconds < 0:
        return "DATA_ERROR"
    if age_seconds > 10:
        return "STALE_DATA"
    change = (current_price - previous_close) / previous_close
    return "ALERT" if change <= -0.03 else "NO_ALERT"

assert evaluate_alert(100_000, 96_500, 45) == "STALE_DATA"
assert evaluate_alert(100_000, 96_500, 5) == "ALERT"
assert evaluate_alert(100_000, 98_000, 5) == "NO_ALERT"
assert evaluate_alert(0, 96_500, 5) == "DATA_ERROR"
print("4 kiểm thử minh họa đều đạt")
```

Mã chỉ minh họa điều kiện logic đơn giản trên các đầu vào kiểu số hợp lệ; hệ thống thật cần kiểm tra kiểu, dữ liệu thiếu, số không hữu hạn, timestamp và tình trạng thị trường đầy đủ hơn.

**Bước 4:** Ví dụ rủi ro khác: lặp lệnh khi mất kết nối, trượt giá, vượt giới hạn vị thế. Các biện pháp tương ứng gồm đối soát lệnh trước khi gửi lại, giới hạn giá trị giao dịch và kiểm soát trạng thái khớp.

**Bước 5:** Công tắc dừng phải chặn yêu cầu mới nếu phát hiện bất thường, đồng thời người vận hành đối soát lệnh chờ và vị thế hiện có.

</details>

**Checklist đánh giá thử nghiệm tự động hóa:**

- [ ] Quy tắc vào/thoát và hành vi khi thiếu dữ liệu được định nghĩa rõ.
- [ ] Dữ liệu có thời gian, đơn vị và điều chỉnh phù hợp.
- [ ] Không có rò rỉ thông tin từ tương lai.
- [ ] Backtest gồm các chi phí và giả định khớp lệnh.
- [ ] Có kết quả ngoài mẫu và các kịch bản bất lợi.
- [ ] Chạy trong môi trường mô phỏng, không sử dụng thông tin đăng nhập thật.
- [ ] Có giới hạn giá trị lệnh, vị thế và tần suất gửi.
- [ ] Có kiểm thử mất kết nối, khớp một phần, gửi lặp và dừng khẩn cấp.
- [ ] Có nhật ký, đối soát, quy trình giám sát và kiểm tra điều kiện sử dụng broker.

## 9. Những lỗi thường gặp

| Lỗi | Nhầm lẫn | Cách ghi nhớ |
| --- | --- | --- |
| Đồng nhất thực thi với tạo tín hiệu | Chia lệnh nghĩa là biết nên mua | Thực thi trả lời “như thế nào”, chiến lược trả lời “khi nào” |
| Quá tin vào backtest | Lợi nhuận lịch sử mô phỏng là cam kết | Kết quả mô phỏng chỉ đúng trong giả định được xét |
| Bỏ qua rủi ro dữ liệu | Dữ liệu có sẵn luôn là dữ liệu đúng lúc | Kiểm tra nguồn, timestamp, tính đầy đủ |
| Nhầm lệnh gửi với lệnh khớp | Gửi mua 200 nghĩa là có 200 cổ phiếu | Theo dõi phản hồi khớp lệnh |
| Gửi lại lệnh ngay khi timeout | Không phản hồi đồng nghĩa với thất bại | Trạng thái có thể chưa biết; đối soát trước |
| Coi bot như một công cụ tự kiếm tiền | Máy tính loại bỏ mọi thiên kiến và rủi ro | Máy tính thực hiện cả ưu điểm lẫn sai sót của quy tắc |

## 10. Giải thích bằng lời của bạn

Không nhìn lại bài, hãy thử trả lời:

- **Khái niệm:** Giao dịch thuật toán là gì? Những bước nào có thể tự động hóa?
- **So sánh:** Thuật toán tạo tín hiệu khác thực thi lệnh như thế nào?
- **Vì sao:** Tại sao một hệ thống có hiệu suất backtest tốt vẫn có thể hoạt động kém?
- **Ví dụ:** Một cảnh báo tự động đơn giản, có thể kiểm thử, mà tôi hiểu rõ là gì?
- **Giới hạn:** Hệ thống có thể gặp sự cố nào và phải dừng như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Một hệ thống chia lệnh mua đã được quyết định thành nhiều lệnh con đang thực hiện nhiệm vụ nào?

A. Phân tích báo cáo tài chính  
B. Thực thi lệnh theo thuật toán  
C. Dự báo chắc chắn giá tăng  
D. Tạo lợi nhuận không phụ thuộc chi phí  

**Đáp án:** B. **Giải thích:** Mục tiêu giao dịch đã tồn tại; hệ thống chọn cách thực hiện lệnh. A, C và D không mô tả chức năng này.

### Câu 2

Việc sử dụng máy tính giúp giảm ảnh hưởng cảm xúc theo nghĩa nào?

A. Loại bỏ mọi thiên kiến của người thiết kế  
B. Đảm bảo luôn mua được giá thấp nhất  
C. Không cần theo dõi thị trường nữa  
D. Áp dụng quy tắc đã định một cách nhất quán  

**Đáp án:** D. **Giải thích:** Tự động hóa giảm quyết định bốc đồng ở thời điểm thực thi nhưng thiên kiến vẫn có thể nằm trong dữ liệu và quy tắc.

### Câu 3

Khi xây chiến lược từ dữ liệu lịch sử, mục đích chính của out-of-sample là gì?

A. Đánh giá quy tắc cố định trên dữ liệu chưa dùng để phát triển  
B. Tiếp tục tối ưu đến khi tập kiểm tra cho kết quả đẹp nhất  
C. Loại bỏ các giai đoạn thua lỗ  
D. Đảm bảo hiệu suất tương lai bằng hiệu suất lịch sử  

**Đáp án:** A. **Giải thích:** Dữ liệu chưa dùng giúp kiểm tra khả năng tổng quát hóa. B làm mất tính độc lập, C gây sai lệch, D không thể đảm bảo.

### Câu 4

Giả sử vốn ban đầu là 100 triệu đồng, lợi nhuận gộp là 8 triệu đồng và tổng chi phí là 3 triệu đồng. Lợi nhuận ròng trên vốn ban đầu là bao nhiêu?

A. 3%  
B. 8%  
C. 5%  
D. 11%  

**Đáp án:** C. **Giải thích:** Lợi nhuận ròng bằng 8 - 3 = 5 triệu đồng; chia cho 100 triệu đồng được 5%.

### Câu 5

Bot gửi yêu cầu đặt lệnh nhưng không nhận được phản hồi vì hết thời gian chờ. Cách xử lý phù hợp nhất là gì?

A. Gửi lại liên tục đến khi nhận phản hồi  
B. Coi lệnh chưa được gửi và tăng khối lượng  
C. Tắt nhật ký để ứng dụng chạy nhanh hơn  
D. Tạm ngừng gửi lại và đối soát trạng thái lệnh với broker  

**Đáp án:** D. **Giải thích:** Broker có thể đã nhận lệnh dù phản hồi bị mất. Đối soát giúp tránh trùng lệnh trước khi quyết định bước tiếp theo.

### Câu 6

Tại sao chương trình SMA20 không thể tính đủ SMA20 ngay ở phiên thứ 10 với dữ liệu bắt đầu từ phiên thứ nhất?

A. Chưa có đủ 20 giá đóng cửa quan sát  
B. Thiếu quyền gửi lệnh qua API  
C. SMA không thể dùng cho giá  
D. Phải dự đoán giá của 10 phiên tới rồi thay vào  

**Đáp án:** A. **Giải thích:** SMA20 cần 20 giá đóng cửa đã có; dùng giá tương lai tạo look-ahead bias.

### Câu 7

Kết quả trong mẫu của quy tắc A là +18%, ngoài mẫu là -4%. Điều gì có thể là kết luận hợp lý?

A. Quy tắc chắc chắn bị lỗi cú pháp  
B. Quy tắc cần được kiểm tra về quá khớp và sự thay đổi điều kiện thị trường  
C. Nên xóa giai đoạn ngoài mẫu  
D. Quy tắc chắc chắn sinh lời ở lần giao dịch tiếp theo  

**Đáp án:** B. **Giải thích:** Chênh lệch hiệu suất là tín hiệu cần điều tra nhưng chưa đủ chứng minh một nguyên nhân duy nhất.

### Câu 8

Một công cụ chỉ tạo cảnh báo điều kiện giá, không gửi lệnh, thuộc mức tự động hóa nào?

A. Tự động đầu-cuối hoàn chỉnh  
B. Không sử dụng bất kỳ thuật toán nào  
C. Hỗ trợ quyết định bằng tín hiệu tự động  
D. Khớp lệnh tốc độ cao  

**Đáp án:** C. **Giải thích:** Hệ thống hỗ trợ phát hiện điều kiện; người dùng vẫn quyết định giao dịch và thực hiện lệnh.

### Câu 9

Phát biểu sau đúng hay sai: “Kết quả backtest dương bảo đảm hệ thống sẽ lãi khi chạy thật.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Backtest là mô phỏng trên dữ liệu và giả định đã chọn, khác với hiệu suất tương lai.

### Câu 10

Phát biểu sau đúng hay sai: “Dữ liệu đóng cửa phiên hiện tại không được dùng để giả định đã mua ở giá mở cửa của chính phiên đó.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Giá đóng cửa chưa được biết ở thời điểm mở cửa. Sử dụng như vậy là rò rỉ dữ liệu tương lai.

### Câu 11

Phát biểu sau đúng hay sai: “Paper trading giúp kiểm thử quy trình nhưng không bảo đảm mọi lệnh sẽ khớp như trong thị trường thật.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mô phỏng không tái hiện hoàn toàn thanh khoản, trượt giá, độ trễ và trạng thái khớp thật.

### Câu 12

Phát biểu sau đúng hay sai: “Kích hoạt kill switch chặn lệnh mới đồng nghĩa mọi lệnh đang chờ đã bị hủy và mọi vị thế đã được đóng.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chặn lệnh mới, hủy lệnh đang chờ và xử lý vị thế là các thao tác khác nhau; phải xác nhận trạng thái thực tế.

## 12. Luyện thêm

```quiz
title: Luyện tập ứng dụng
questions:
  - type: fill_blank
    prompt: "Kiểm thử quy tắc giao dịch bằng dữ liệu lịch sử được gọi là ___."
    blanks: [["Backtesting", "backtesting", "backtest"]]
    explanation: "Backtesting mô phỏng quy tắc trên dữ liệu lịch sử, không đảm bảo hiệu suất tương lai."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp các bước đánh giá một chiến lược theo thứ tự hợp lý."
    items: ["Định nghĩa quy tắc", "Phát triển trên dữ liệu trong mẫu", "Cố định quy tắc", "Kiểm tra ngoài mẫu", "Paper trading và kiểm thử sự cố"]
  - type: matching
    prompt: "Ghép thuật ngữ với chức năng chính."
    pairs:
      - { left: "Signal engine", right: "Tạo tín hiệu theo quy tắc" }
      - { left: "Risk engine", right: "Kiểm tra giới hạn trước giao dịch" }
      - { left: "Execution algorithm", right: "Quản lý cách thực hiện lệnh" }
      - { left: "Monitoring", right: "Theo dõi và cảnh báo sự cố" }
  - type: single
    prompt: "Đoạn mã kiểm tra cảnh báo dưới đây trả về gì?"
    code: "change = -0.035\nage_seconds = 45\nif age_seconds > 10:\n    print('STALE_DATA')\nelif change <= -0.03:\n    print('ALERT')\nelse:\n    print('NO_ALERT')"
    codeLanguage: python
    options:
      - { id: A, text: "ALERT" }
      - { id: B, text: "NO_ALERT" }
      - { id: C, text: "STALE_DATA" }
      - { id: D, text: "DATA_ERROR" }
    answer: C
    explanation: "Điều kiện độ trễ được kiểm tra trước; 45 giây vượt giới hạn 10 giây."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

- Giao dịch thuật toán là quá trình áp dụng các quy tắc có thể lập trình vào một hoặc nhiều khâu giao dịch.
- Thuật toán thực thi quản lý cách đặt lệnh; thuật toán chiến lược tạo tín hiệu hoặc vị thế mục tiêu.
- Tự động hóa giúp nhất quán và nhanh hơn nhưng không tự tạo lợi thế thị trường.
- Phí, trượt giá, thanh khoản, quá khớp và dữ liệu tương lai có thể làm sai lệch kết quả.
- Các bước kiểm thử lịch sử, dữ liệu ngoài mẫu, paper trading, quản lý rủi ro và giám sát có mục đích khác nhau.
- Với hệ thống chuyên nghiệp, kiến thức đa ngành, kiểm tra độc lập và tuân thủ quy định là những yếu tố quan trọng.

> [!SUMMARY] Ghi nhớ
> Một hệ thống tự động hóa đáng tin cậy cần có quy tắc có thể giải thích, kiểm thử có thể tái lập và cơ chế kiểm soát sai sót. Tốc độ không thay thế được chất lượng chiến lược.

## 14. Tài liệu tham khảo

1. [SEC — Staff Report on Algorithmic Trading in U.S. Capital Markets (2020)](https://www.sec.gov/about/reports-publications/algo_trading_report_2020) — bối cảnh và vai trò của giao dịch thuật toán trên thị trường Hoa Kỳ.
2. [FINRA — Regulatory Notice 15-09: Supervision and Control Practices for Algorithmic Trading Strategies](https://www.finra.org/sites/default/files/notice_doc_file_ref/Notice_Regulatory_15-09.pdf) — kiểm soát phát triển mã, kiểm thử, vận hành và tuân thủ đối với công ty thành viên.
3. [Investor.gov — Investor Bulletin: Performance Claims](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-47) — phân biệt kết quả giả định và hiệu suất thực tế.
4. [Ủy ban Chứng khoán Nhà nước Việt Nam](https://www.ssc.gov.vn/) — nơi tra cứu thông tin quản lý thị trường trong nước.
5. Hình minh họa: [Qtstalker candlestick chart — CC0](https://commons.wikimedia.org/wiki/File:Qtstalker_candlestick_chart.png); [Price Candlestick Charts and SMA(50) — CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Price_Candlestick_Charts_(US%24)_and_SMA(50).png). Hai hình dùng URL ảnh trực tiếp; nếu ứng dụng chặn ảnh từ xa, mở trang nguồn để xem.

## 15. Bài học tiếp theo

[Đầu tư bao nhiêu tiền vào thị trường chứng khoán](./10-how-much-money-should-you-invest-in-the-stock-market.md) — tìm hiểu mối quan hệ giữa quy mô vốn, mục tiêu, thời hạn và khả năng chịu rủi ro.
