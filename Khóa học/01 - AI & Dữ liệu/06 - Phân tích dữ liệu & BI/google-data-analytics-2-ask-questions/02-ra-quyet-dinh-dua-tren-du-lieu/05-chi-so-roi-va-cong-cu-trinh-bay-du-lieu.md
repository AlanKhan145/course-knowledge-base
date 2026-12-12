---
id: "gda-ask--11"
title: "Chỉ số, ROI và công cụ trình bày dữ liệu: bảng tính, Tableau, dựng dashboard"
description: "Phân biệt dữ liệu với chỉ số, tính ROI cơ bản và chọn công cụ, biểu đồ phù hợp để thiết kế dashboard hữu ích."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "chi-so", "dashboard"]
objectives:
  - "Giải thích sự khác biệt giữa dữ liệu thô và chỉ số, đồng thời nêu vai trò của chỉ số trong phân tích."
  - "Tính ROI theo công thức lợi nhuận ròng chia cho chi phí đầu tư và diễn giải kết quả."
  - "So sánh khả năng cơ bản của bảng tính và Tableau trong trình bày dữ liệu."
  - "Lập các bước thiết kế dashboard theo đối tượng, mục tiêu, biểu đồ và bộ lọc."
prerequisites:
  - "Báo cáo và bảng điều khiển: ưu điểm, nhược điểm và bảng tổng hợp"
assessment: true
---

# Chỉ số, ROI và công cụ trình bày dữ liệu: bảng tính, Tableau, dựng dashboard
> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn biến các sự kiện rời rạc thành chỉ số có ý nghĩa, hiểu ROI và chọn cách trình bày phù hợp. Dashboard hiệu quả bắt đầu từ nhu cầu của người xem, sau đó mới đến biểu đồ và công cụ.

## 1. Tổng quan
Dữ liệu chỉ hỗ trợ quyết định khi được tổ chức thành thông tin có thể hiểu và sử dụng. Một chỉ số giúp đo lường một yếu tố cụ thể, còn ROI giúp xem xét hiệu quả của một khoản đầu tư theo lợi nhuận ròng so với chi phí. Bảng tính phù hợp với nhiều thao tác và biểu đồ cơ bản; Tableau hỗ trợ trực quan hóa tương tác và phân tích sâu hơn. Bài này nối tiếp nội dung về báo cáo và dashboard bằng cách tập trung vào chỉ số, lựa chọn công cụ và quy trình thiết kế.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác biệt giữa dữ liệu thô và chỉ số, đồng thời nêu vai trò của chỉ số trong phân tích.
- [ ] Tính ROI theo công thức lợi nhuận ròng chia cho chi phí đầu tư và diễn giải kết quả.
- [ ] So sánh khả năng cơ bản của bảng tính và Tableau trong trình bày dữ liệu.
- [ ] Lập các bước thiết kế dashboard theo đối tượng, mục tiêu, biểu đồ và bộ lọc.

## 3. Kiến thức cần chuẩn bị
Đọc [Báo cáo và bảng điều khiển: ưu điểm, nhược điểm và bảng tổng hợp](./04-bao-cao-va-bang-dieu-khien.md). Hãy nhớ rằng báo cáo thường trình bày thông tin đã chuẩn bị để đọc, còn dashboard hỗ trợ theo dõi và khám phá dữ liệu. Cả hai cần được thiết kế theo câu hỏi mà người dùng cần trả lời.

## 4. Thử đoán trước
1. Một bảng ghi từng giao dịch bán hàng là dữ liệu thô hay chỉ số?
2. Nếu biết lợi nhuận ròng và chi phí đầu tư, phép tính nào giúp đánh giá khoản đầu tư?
3. Trước khi chọn biểu đồ cho dashboard, bạn nên xác định điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Từ dữ liệu thô đến chỉ số
**Data** (dữ liệu) là tập hợp các sự kiện thô, chưa được tổ chức hoặc định lượng theo cách giúp trả lời một câu hỏi. Một dòng ghi thời điểm, sản phẩm và số tiền của một giao dịch là dữ liệu. Tập hợp nhiều dòng như vậy có thể chứa rất nhiều thông tin tiềm năng, nhưng tự nó chưa nhất thiết cho thấy xu hướng hay kết luận.

**Metric** (chỉ số) là một loại dữ liệu đơn lẻ có thể định lượng, được dùng để đo lường một yếu tố cụ thể. Vai trò của chỉ số là tổ chức các sự kiện thô thành những giá trị cụ thể có ý nghĩa. Ví dụ, số giao dịch trong tuần đo khối lượng hoạt động; tổng doanh thu đo giá trị bán hàng trong một phạm vi đã xác định. Chỉ số có thể được kết hợp trong công thức để xử lý dữ liệu số.

| Khía cạnh | Dữ liệu thô | Chỉ số |
|---|---|---|
| Dạng | Các sự kiện hoặc dòng dữ liệu | Giá trị đo lường cụ thể |
| Mức tổ chức | Có thể chưa được tổng hợp | Được xác định cách tính và phạm vi |
| Công dụng | Cung cấp nguyên liệu để phân tích | Theo dõi hoặc so sánh một yếu tố |
| Ví dụ | Từng đơn hàng với ngày và số tiền | Tổng doanh thu theo tháng |

Một giá trị chỉ hữu ích khi biết nó đo cái gì, đơn vị là gì, khoảng thời gian nào và được tính từ những dòng dữ liệu nào. Nếu thiếu các định nghĩa này, hai nhóm có thể gọi cùng tên cho những cách đo khác nhau.

### 5.2. ROI và hiệu quả đầu tư
**Return on Investment (ROI)** (tỷ suất hoàn vốn) được sử dụng để đo lường hiệu quả của một khoản đầu tư. Công thức trong tài liệu khóa học là:

`ROI = Lợi nhuận ròng / Chi phí đầu tư`

Lợi nhuận ròng là phần lợi nhuận sau khi đã tính các chi phí liên quan theo cách tổ chức quy định. ROI là tỷ số; muốn biểu thị dưới dạng phần trăm thì nhân kết quả với 100%. Cần dùng cùng một kỳ đo và xác định rõ chi phí nào thuộc khoản đầu tư. Chỉ số dương gợi ý lợi nhuận ròng dương so với chi phí, còn kết quả âm cho biết lợi nhuận ròng âm trong cách tính đó.

### 5.3. Bảng tính và Tableau
**Spreadsheet** (bảng tính) được cung cấp trong Google Workspace và Microsoft Office Suite. Google Sheets tương tự Microsoft Excel. Cả hai đều hỗ trợ tổ chức dữ liệu, tạo biểu đồ và đồ thị cơ bản để trực quan hóa dữ liệu; chúng cũng dễ tiếp cận và liên kết với ứng dụng khác, chẳng hạn Google Docs, Slides hoặc Microsoft Word, PowerPoint.

**Tableau** là công cụ mạnh để tạo trực quan hóa dữ liệu tương tác. Giao diện kéo thả giúp tạo biểu đồ, đồ thị và dashboard. Tableau hỗ trợ nhiều nguồn dữ liệu, phân tích chuyên sâu và đặc biệt hữu ích khi làm việc với tập dữ liệu lớn. Việc công cụ có nhiều tính năng không tự đảm bảo kết quả tốt: người phân tích vẫn phải xác định câu hỏi, kiểm tra dữ liệu và chọn cách trình bày phù hợp.

### 5.4. Quy trình hình thành dashboard
**Dashboard** (bảng điều khiển) là nơi tập hợp các trực quan hóa để giúp một nhóm người theo dõi hoặc khám phá thông tin. Quy trình dưới đây đi từ nhu cầu đến cách thể hiện:

```mermaid
flowchart TD
    A["Xác định người xem"] --> B["Làm rõ cách họ dùng dữ liệu"]
    B --> C["Phác thảo dashboard"]
    C --> D["Chọn biểu đồ phù hợp"]
    D --> E["Thêm bộ lọc khi cần"]
    E --> F["Kiểm tra độ rõ ràng"]
```

Hãy xác định ai cần xem dữ liệu và họ sẽ dùng nó như thế nào. Thiết kế bằng tiêu đề rõ, mô tả ngắn cho từng biểu đồ và đặt thông tin quan trọng ở đầu trang. Có thể tạo **mockup** (bản mô phỏng) đơn giản để lên kế hoạch trước khi dựng dashboard thật. Chọn biểu đồ theo câu hỏi: đường hoặc cột có thể cho thấy thay đổi theo thời gian; biểu đồ tròn có thể thể hiện tỷ lệ phần trăm của tổng thể. Thêm **filter** (bộ lọc) khi người xem cần hiển thị một phần dữ liệu và ẩn phần còn lại để nhận diện mẫu.

## 6. Giải thích chi tiết

Chỉ số không phải một con số đứng riêng. Muốn so sánh được, cần xác định định nghĩa, đơn vị, thời gian và đối tượng được tính. Chẳng hạn, “doanh thu” có thể tính theo ngày tạo đơn hoặc ngày thanh toán; hai cách có thể cho kết quả khác nhau. Chỉ số tốt gắn với yếu tố cần theo dõi, nhưng không nhất thiết giải thích nguyên nhân. Nếu tỷ lệ giảm, dữ liệu bổ sung hoặc trao đổi định tính có thể giúp hiểu điều gì đã xảy ra.

ROI giúp đặt lợi nhuận ròng trong tương quan với chi phí đầu tư. Nó không thay thế mọi tiêu chí quyết định: thời gian thu hồi vốn, rủi ro, mục tiêu dài hạn và cách phân bổ chi phí cũng có thể quan trọng. Trước khi so sánh hai ROI, xác nhận chúng dùng cùng định nghĩa lợi nhuận, cùng kỳ và cùng phạm vi chi phí. Công thức nêu ở đây không tự cho biết yếu tố nào gây ra lợi nhuận.

> [!TIP] Chọn biểu đồ
> Hỏi trước: người xem cần so sánh danh mục, nhìn xu hướng theo thời gian hay thấy tỷ trọng? Chọn dạng biểu đồ làm nhiệm vụ đó rõ nhất và thêm nhãn để tránh buộc người đọc phải đoán.

Bảng tính thuận tiện cho công việc có cấu trúc rõ, tính toán và biểu đồ cơ bản. Tableau phù hợp khi cần kết nối nhiều nguồn, tương tác và đào sâu trên dữ liệu lớn. Việc lựa chọn còn tùy kỹ năng nhóm, quy trình sẵn có và nhu cầu chia sẻ. Không cần chuyển sang công cụ phức tạp nếu bảng tính đã trả lời câu hỏi một cách đáng tin cậy.

> [!WARNING] Đọc tỷ trọng
> Biểu đồ tròn thích hợp khi các phần là tỷ lệ của cùng một tổng thể. Nếu danh mục chồng lấn, tổng không rõ hoặc cần so sánh nhiều kỳ, cách trình bày khác có thể dễ đọc hơn.

Bộ lọc giúp tập trung vào một lát cắt, nhưng cũng có thể khiến người xem bỏ lỡ bối cảnh. Hãy thể hiện trạng thái bộ lọc và tránh để lựa chọn ẩn làm người đọc hiểu một phần dữ liệu là toàn bộ. Mockup cho phép thử thứ tự, tiêu đề và mức ưu tiên trước khi đầu tư thời gian dựng dashboard hoàn chỉnh.

## 7. Ví dụ minh họa
Giả sử một cửa hàng thử chiến dịch quảng bá. Chi phí đầu tư chiến dịch là 2.000.000 đồng; lợi nhuận ròng được xác định cho cùng kỳ là 500.000 đồng. Người quản lý muốn biết chỉ số này có nghĩa gì và muốn xem kết quả theo tuần.

1. **Làm rõ dữ liệu và chỉ số.** Từng dòng dữ liệu đơn hàng là dữ liệu thô. Tổng lợi nhuận ròng trong kỳ là một giá trị đo lường; ROI là chỉ số tính từ lợi nhuận ròng và chi phí đầu tư.
2. **Tính toán.** `ROI = 500.000 / 2.000.000 = 0,25`, tương đương 25% nếu trình bày dạng phần trăm.
3. **Diễn giải đúng phạm vi.** Kết quả cho biết lợi nhuận ròng bằng một phần tư chi phí đầu tư theo định nghĩa và kỳ đã chọn. Nó chưa chứng minh chiến dịch là nguyên nhân duy nhất tạo ra lợi nhuận.
4. **Chọn công cụ.** Nếu chỉ cần tổng hợp số liệu và một biểu đồ cơ bản, bảng tính có thể đủ. Nếu nhóm cần tương tác theo nhiều nguồn dữ liệu và lát cắt, Tableau là lựa chọn có thể cân nhắc.
5. **Thiết kế dashboard.** Xác định người xem là quản lý cửa hàng và mục đích là theo dõi kết quả theo tuần. Phác thảo tiêu đề, đặt ROI và lợi nhuận ở vùng dễ thấy, dùng biểu đồ đường hoặc cột để thể hiện thay đổi theo thời gian. Thêm bộ lọc tuần hoặc chiến dịch nếu người xem thực sự cần xem từng phần; ghi rõ kỳ và trạng thái lọc.

Các con số trong tình huống này chỉ nhằm minh họa phép tính, không phải số liệu thống kê.

## 8. Thực hành
Một nhóm tổ chức sự kiện muốn theo dõi số người tham dự theo tuần và đánh giá một khoản đầu tư. Giả sử chi phí đầu tư là 800.000 đồng, lợi nhuận ròng đã xác định là 200.000 đồng. Hãy viết ra ROI dạng tỷ số và phần trăm, chọn công cụ phù hợp cho nhu cầu ban đầu, rồi mô tả dashboard gồm đối tượng, tiêu đề, biểu đồ và một bộ lọc hợp lý.

- [ ] Phân biệt dòng dữ liệu người tham dự với chỉ số số người tham dự.
- [ ] Tính ROI và nêu rõ cách đổi sang phần trăm.
- [ ] Nêu lý do chọn bảng tính hoặc Tableau theo nhu cầu.
- [ ] Đề xuất biểu đồ và bộ lọc phù hợp với câu hỏi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Số người tham dự trong từng dòng dữ liệu là dữ liệu; tổng số người theo tuần là chỉ số. `ROI = 200.000 / 800.000 = 0,25`, tức 25%. Nếu nhóm chỉ cần tổng hợp ban đầu và biểu đồ cơ bản, bảng tính là lựa chọn hợp lý; nếu cần tương tác với nhiều nguồn hoặc phân tích sâu, có thể cân nhắc Tableau. Người xem có thể là nhóm tổ chức; tiêu đề nên nêu rõ số người tham dự theo tuần. Biểu đồ đường hoặc cột thể hiện diễn biến theo tuần, còn bộ lọc theo loại sự kiện hữu ích nếu nhóm cần so sánh các loại khác nhau.

</details>

## 9. Những lỗi thường gặp
- **Nhầm dữ liệu với chỉ số** — dữ liệu là tập hợp sự kiện thô; chỉ số là phép đo cụ thể được xác định để theo dõi một yếu tố.
- **Nhầm ROI với lợi nhuận tuyệt đối** — ROI đặt lợi nhuận ròng trong tương quan với chi phí đầu tư; lợi nhuận tuyệt đối không thể hiện tỷ lệ đó.
- **Nhầm có nhiều tính năng với phù hợp hơn** — công cụ phải đáp ứng câu hỏi, quy mô và cách dùng của nhóm; bảng tính có thể đã đủ.
- **Nhầm bộ lọc là cách làm rõ mọi thứ** — bộ lọc chỉ hữu ích khi có nhu cầu xem lát cắt và trạng thái của nó được người xem nhận biết.

## 10. Giải thích bằng lời của bạn
1. Dữ liệu thô khác chỉ số như thế nào? Hãy tự đặt một ví dụ.
2. ROI đo lường điều gì và công thức gồm những thành phần nào?
3. Khi nào bảng tính có thể đáp ứng nhu cầu, và khi nào Tableau đáng cân nhắc?
4. Vì sao cần xác định người xem trước khi chọn biểu đồ cho dashboard?

## 11. Câu hỏi ôn tập

### Câu 1

Một chỉ số thường có đặc điểm nào?

A. Là một phép đo định lượng cho yếu tố cụ thể  
B. Là mọi dòng dữ liệu chưa xử lý trong tập dữ liệu  
C. Là một công cụ dùng để lưu tệp  
D. Là kết luận về nguyên nhân của một xu hướng  

**Đáp án:** A. **Giải thích:** A đúng vì chỉ số đo lường yếu tố cụ thể. B mô tả dữ liệu thô; C là công cụ; D là suy luận nhân quả mà chỉ số tự nó không chứng minh.

### Câu 2

Công thức ROI được trình bày trong tài liệu khóa học là gì?

A. Chi phí đầu tư / lợi nhuận ròng  
B. Lợi nhuận ròng / chi phí đầu tư  
C. Lợi nhuận gộp / tổng số khách hàng  
D. Doanh thu / số giao dịch  

**Đáp án:** B. **Giải thích:** B là công thức ROI nêu trong tài liệu khóa học. A đảo vị trí tử số và mẫu số; C và D là các tỷ số khác, không phải công thức này.

### Câu 3

Nhu cầu nào phù hợp nhất với Tableau?

A. Chỉ lưu một danh sách ngắn, không cần phân tích  
B. Gửi một đoạn văn bản thuần túy  
C. Tạo trực quan hóa tương tác, kết nối nhiều nguồn và phân tích sâu  
D. Thay thế việc xác định câu hỏi phân tích  

**Đáp án:** C. **Giải thích:** C phù hợp với khả năng Tableau. A có thể không cần công cụ chuyên biệt; B không phải nhu cầu trực quan hóa; D sai vì công cụ không thay thế tư duy phân tích.

### Câu 4

Khi cần cho thấy sự thay đổi theo thời gian, lựa chọn nào được khuyến nghị làm ví dụ?

A. Biểu đồ tròn  
B. Sơ đồ tổ chức  
C. Bảng màu  
D. Biểu đồ đường hoặc cột  

**Đáp án:** D. **Giải thích:** D là lựa chọn phù hợp để thể hiện thay đổi theo thời gian. Biểu đồ tròn thường thể hiện tỷ trọng; các lựa chọn khác không mô tả xu hướng thời gian.

### Câu 5

(chọn nhiều) Những hoạt động nào thuộc quy trình thiết kế dashboard tốt?

A. Xác định ai sẽ xem và họ dùng dữ liệu ra sao  
B. Đặt thông tin quan trọng ở đầu trang  
C. Thêm mọi bộ lọc có thể nghĩ ra  
D. Dùng tiêu đề rõ và mô tả ngắn cho biểu đồ  

**Đáp án:** A, B, D. **Giải thích:** A, B và D giúp dashboard phục vụ người xem và dễ đọc. C không đúng vì chỉ nên thêm bộ lọc khi có nhu cầu cụ thể.

### Câu 6

Bản mô phỏng đơn giản của một trực quan hóa có thể giúp lập kế hoạch dashboard. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đúng. Mockup là bản thảo đơn giản giúp lên kế hoạch bố cục và nội dung trước khi dựng dashboard.

### Câu 7

Một nhóm thêm bộ lọc theo khu vực để người xem chỉ xem một phần dữ liệu. Vai trò chính của bộ lọc là gì?

A. Tự sửa mọi lỗi trong dữ liệu  
B. Tạo ra lợi nhuận ròng  
C. Hiển thị một phần dữ liệu và ẩn phần còn lại để dễ nhận diện mẫu  
D. Chứng minh nguyên nhân của một kết quả  

**Đáp án:** C. **Giải thích:** C mô tả chức năng bộ lọc. Bộ lọc không tự làm sạch dữ liệu, tạo lợi nhuận hay chứng minh quan hệ nhân quả.

### Câu 8

Giải thích ngắn vì sao phải nêu rõ kỳ đo và phạm vi chi phí khi so sánh ROI của hai khoản đầu tư.

**Đáp án:** Hai ROI chỉ so sánh có ý nghĩa khi cách tính lợi nhuận ròng, kỳ đo và phạm vi chi phí tương thích. Nếu khác định nghĩa, khác biệt kết quả có thể đến từ cách tính chứ không phải hiệu quả đầu tư.

## 12. Tóm tắt kiến thức
- Dữ liệu thô là các sự kiện chưa được tổ chức; chỉ số là phép đo định lượng cụ thể, giúp biến dữ liệu thành thông tin hữu ích.
- Chỉ số có thể được kết hợp trong công thức; ROI bằng lợi nhuận ròng chia cho chi phí đầu tư.
- Google Sheets và Microsoft Excel hỗ trợ biểu đồ cơ bản và liên kết với ứng dụng trong hệ sinh thái tương ứng.
- Tableau hỗ trợ trực quan hóa tương tác, nhiều nguồn dữ liệu và phân tích sâu, đặc biệt hữu ích với tập dữ liệu lớn.
- Dựng dashboard bằng cách xác định người xem và cách dùng, thiết kế rõ ràng, phác thảo nếu cần, chọn biểu đồ và thêm bộ lọc phù hợp.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 2: Ask Questions to Make Data-Driven Decisions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Tư duy toán học, dữ liệu nhỏ, dữ liệu lớn và bốn chữ V](./06-tu-duy-toan-hoc-du-lieu-nho-va-du-lieu-lon.md) để xây nền tảng về cách suy nghĩ với dữ liệu và những đặc trưng của dữ liệu lớn.
