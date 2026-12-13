---
id: "gda-analyze--38"
title: "Connected Sheets: phân tích dữ liệu BigQuery ngay trong bảng tính"
description: "Giải thích cách Connected Sheets kết nối Google Sheets với BigQuery, lợi ích, trường hợp sử dụng và các giới hạn cần kiểm tra trước khi phân tích dữ liệu lớn."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bigquery", "connected-sheets"]
objectives:
  - "Giải thích Connected Sheets kết nối Google Sheets với BigQuery như thế nào."
  - "Liệt kê lợi ích, ngành và trường hợp sử dụng phù hợp của Connected Sheets."
  - "So sánh phân tích dữ liệu trực tiếp với việc xuất dữ liệu thành tệp CSV."
  - "Vận dụng quy trình đơn giản để phân tích dữ liệu BigQuery trong bảng tính và nhận diện giới hạn cần kiểm tra."
prerequisites:
  - "Các cách tạo bảng tạm: WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE"
assessment: true
---

# Connected Sheets: phân tích dữ liệu BigQuery ngay trong bảng tính

> [!SUMMARY] Tóm tắt nhanh
> Connected Sheets giúp dùng Google Sheets để phân tích dữ liệu đang lưu trong BigQuery, kể cả tập dữ liệu lớn, bằng các công cụ bảng tính quen thuộc. Bài này trình bày cách kết nối, lợi ích và tình huống sử dụng, đồng thời nhắc cách kiểm tra quyền truy cập, chi phí và giới hạn dịch vụ.

## 1. Tổng quan

Google Sheets thuận tiện để cộng tác, tạo bảng xoay và biểu đồ, nhưng một tệp bảng tính thông thường không phải nơi lý tưởng để chứa mọi tập dữ liệu lớn. BigQuery là nơi lưu trữ và xử lý dữ liệu trên đám mây; Connected Sheets nối hai công cụ để người dùng làm việc với dữ liệu BigQuery từ giao diện Sheets. Nhờ vậy, người phân tích có thể tìm hiểu dữ liệu mà không nhất thiết phải tự viết SQL, trong khi việc xử lý chính vẫn diễn ra trên BigQuery. Đây là bài áp dụng tư duy làm việc với dữ liệu của Module 5 vào một công cụ kết nối giữa cơ sở dữ liệu và bảng tính.

## 2. Mục tiêu học tập

- [ ] Giải thích Connected Sheets kết nối Google Sheets với BigQuery như thế nào.
- [ ] Liệt kê lợi ích, ngành và trường hợp sử dụng phù hợp của Connected Sheets.
- [ ] So sánh phân tích dữ liệu trực tiếp với việc xuất dữ liệu thành tệp CSV.
- [ ] Vận dụng quy trình đơn giản để phân tích dữ liệu BigQuery trong bảng tính và nhận diện giới hạn cần kiểm tra.

## 3. Kiến thức cần chuẩn bị

Trước bài này, bạn nên đọc [Các cách tạo bảng tạm: WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE](./06-ba-cach-tao-bang-tam-with-select-into-create-table.md). Hai ý cần nhớ:

- Truy vấn SQL có thể chọn, biến đổi và tổng hợp dữ liệu trước khi người dùng xem kết quả.
- Bảng tính hữu ích để sắp xếp, tổng hợp, trình bày và chia sẻ kết quả; cần chọn công cụ phù hợp với quy mô dữ liệu.

## 4. Thử đoán trước

1. Nếu dữ liệu bán hàng rất lớn, vì sao phân tích trực tiếp từ BigQuery có thể tiện hơn tải toàn bộ dữ liệu về một tệp bảng tính?
2. Một nhóm cần xem cùng một chỉ số doanh thu. Điều gì có thể xảy ra nếu mỗi người tự tải một bản CSV vào thời điểm khác nhau?
3. Connected Sheets có nghĩa là người dùng không cần quyền truy cập BigQuery hay không?

## 5. Kiến thức cốt lõi

### 5.1. Connected Sheets là gì?

**Connected Sheets** (Sheets được kết nối) là cách tích hợp **BigQuery** với **Google Sheets**. Người dùng mở dữ liệu BigQuery trong Sheets để khám phá, tổng hợp và trình bày dữ liệu bằng các công cụ quen thuộc như bảng xoay và biểu đồ. Dữ liệu gốc vẫn được quản lý trong BigQuery; bảng tính đóng vai trò giao diện phân tích và cộng tác.

Cách này hỗ trợ phân tích dữ liệu lớn mà không yêu cầu người dùng phải biết SQL để thực hiện mọi thao tác. Nó cũng giúp tránh phải đưa toàn bộ tập dữ liệu lớn vào một bảng tính thông thường, vốn có thể chậm hoặc khó quản lý. Khi cần phân tích sâu, người có kỹ năng vẫn có thể dùng truy vấn SQL trong BigQuery.

### 5.2. Dòng công việc cơ bản

```mermaid
flowchart LR
A["Dữ liệu trong BigQuery"] --> B["Kết nối từ Google Sheets"]
B --> C["Chọn và tổng hợp dữ liệu"]
C --> D["Tạo bảng xoay hoặc biểu đồ"]
D --> E["Chia sẻ báo cáo với nhóm"]
```

Quy trình bắt đầu từ dữ liệu được lưu trên BigQuery. Người dùng kết nối bảng tính, chọn dữ liệu cần phân tích rồi tạo bảng xoay hoặc biểu đồ. Kết quả có thể được chia sẻ trong Google Workspace theo quyền đã thiết lập. Tùy thiết lập và cách sử dụng, dữ liệu trong Sheets có thể được làm mới để phản ánh dữ liệu mới hơn; người xem vẫn cần hiểu thời điểm làm mới và phạm vi dữ liệu của báo cáo.

### 5.3. Vì sao nhóm phân tích sử dụng Connected Sheets?

| Nhu cầu | Connected Sheets hỗ trợ như thế nào |
|---|---|
| Cộng tác với bên liên quan | Người dùng có thể làm việc với kết quả qua giao diện bảng tính quen thuộc. |
| Giảm bản sao rời rạc | Nhóm có thể làm việc từ dữ liệu BigQuery thay vì mỗi người xuất một tệp CSV độc lập. |
| Dùng định nghĩa chung | Nhóm có thể thống nhất biến, trường tính toán hoặc quy ước dùng trong phân tích. |
| Chia sẻ an toàn | Có thể chia sẻ báo cáo trong môi trường Google Workspace, với quyền truy cập được quản lý. |
| Cải thiện báo cáo | Bảng xoay và biểu đồ giúp trình bày kết quả và xây dựng bảng điều khiển. |

Dùng một nguồn dữ liệu chung giúp giảm nguy cơ các bản CSV cũ hoặc được lọc khác nhau tạo ra kết quả không nhất quán. Tuy nhiên, kết nối không tự động bảo đảm mọi người diễn giải số liệu giống nhau: định nghĩa chỉ số, bộ lọc và thời điểm cập nhật vẫn cần được thống nhất.

### 5.4. Ngành và trường hợp sử dụng

Connected Sheets có thể hữu ích trong tài chính, marketing và vận hành. Ví dụ về các công việc:

- **Lập kế hoạch:** phân tích doanh số và xác định sản phẩm bán chạy để hỗ trợ quyết định kế hoạch.
- **Dịch vụ khách hàng:** tìm cửa hàng có nhiều khiếu nại để ưu tiên điều tra hoặc hỗ trợ.
- **Bán hàng:** lập và chia sẻ báo cáo tài chính với người cần theo dõi kết quả.
- **Hậu cần:** quản lý hàng tồn kho và phân tích thông tin phục vụ hoạt động logistics.

### 5.5. Lợi ích và những điều kiện cần có

Các lợi ích chính gồm cộng tác dễ dàng trong Google Workspace, làm việc với BigQuery trực tiếp từ Sheets, hình dung dữ liệu bằng bảng xoay và biểu đồ, làm mới dữ liệu để báo cáo cập nhật hơn, và lưu trữ dữ liệu trên đám mây với cơ chế bảo mật của dịch vụ. Những lợi ích này hỗ trợ tính nhất quán và giảm nguy cơ mất một bản dữ liệu cục bộ do thiết bị hỏng.

Để sử dụng, người dùng cần được cấp quyền phù hợp với dự án, tập dữ liệu và thao tác cần thực hiện trong BigQuery. Quyền chia sẻ bảng tính cũng phải được quản lý cẩn thận. Kết nối thuận tiện không đồng nghĩa mọi người nhận liên kết đều được phép xem dữ liệu nền.

## 6. Giải thích chi tiết

### 6.1. Dữ liệu chung thay cho các bản CSV rời

Khi nhiều người tải dữ liệu thành CSV, mỗi bản là một ảnh chụp tại một thời điểm. Sau đó, dữ liệu BigQuery có thể được cập nhật nhưng các tệp đã tải không tự đổi theo. Người này có thể đang dùng bản tháng trước, người khác đã lọc bỏ một số hàng, và hai báo cáo vì thế không khớp. Kết nối với BigQuery giúp nhóm làm việc dựa trên cùng một nguồn dữ liệu và có cơ hội làm mới kết quả.

Điều đó không có nghĩa CSV luôn sai. CSV phù hợp để chuyển một tập kết quả nhỏ, lưu trữ hoặc trao đổi khi cần. Cần cân nhắc xuất dữ liệu khi có lý do rõ ràng, đồng thời ghi nhận thời điểm trích xuất và các bộ lọc để người nhận hiểu giới hạn của bản sao.

> [!TIP] Chốt định nghĩa
> Trước khi chia sẻ báo cáo, thống nhất cách tính chỉ số, bộ lọc, khoảng thời gian và thời điểm làm mới. Một nguồn dữ liệu chung chỉ hữu ích khi mọi người cũng hiểu cùng một định nghĩa.

### 6.2. Làm mới và độ chính xác

Khả năng cập nhật giúp bảng tính phản ánh dữ liệu mới hơn, nhưng cần phân biệt làm mới với cập nhật tức thời. Kết quả phụ thuộc vào lịch hoặc thao tác làm mới, truy vấn và quyền truy cập. Khi trình bày một con số quan trọng, nên kiểm tra dữ liệu đã được làm mới khi nào, bộ lọc nào đang hoạt động, và liệu phép tổng hợp có bao phủ toàn bộ phạm vi cần thiết hay không.

> [!WARNING] Kiểm tra quyền
> Connected Sheets cần quyền truy cập BigQuery. Hãy xác確認 người dùng được phép xem dữ liệu và chỉ chia sẻ bảng tính với đúng đối tượng. Không đưa dữ liệu nhạy cảm vào báo cáo chỉ vì giao diện Sheets dễ chia sẻ.

### 6.3. Chi phí và giới hạn cần xác minh

Tài liệu khóa học nêu mức 1 TB dữ liệu mỗi tháng trong giới hạn miễn phí, và cảnh báo truy vấn lớn có thể thất bại khi có quá nhiều dòng, khoảng 30.000–50.000. Đây là thông tin theo tài liệu khóa học, không nên xem là cam kết hiện hành áp dụng cho mọi tài khoản hoặc cấu hình. Mức sử dụng miễn phí, cách tính dữ liệu được xử lý, giới hạn kết quả và tính năng có thể thay đổi theo dịch vụ, khu vực, loại tài khoản hoặc thiết lập.

Trước khi dựa vào các con số này, hãy kiểm tra tài liệu hiện hành của Google Cloud và Google Sheets, cũng như hạn mức của dự án đang dùng. Nếu truy vấn lớn, hãy giảm phạm vi bằng cách lọc đúng thời gian, chỉ chọn các cột cần thiết, tổng hợp ở BigQuery trước rồi đưa kết quả phù hợp vào Sheets. Cách này vừa giúp bảng tính gọn hơn, vừa tránh xử lý dữ liệu thừa.

> [!NOTE] Giới hạn thay đổi
> Mức 1 TB/tháng và khoảng 30.000–50.000 dòng là các con số được tài liệu khóa học nêu. Hãy xác minh quy định và giới hạn hiện hành trước khi lập kế hoạch chi phí hoặc thiết kế báo cáo dựa trên chúng.

### 6.4. Khi nào nên chọn công cụ này?

Connected Sheets phù hợp khi dữ liệu nằm trong BigQuery, người dùng cần phân tích hoặc chia sẻ kết quả bằng bảng tính, và quy mô kết quả có thể trình bày hiệu quả trong Sheets. Nếu phép phân tích cần biến đổi phức tạp, xử lý toàn bộ dữ liệu lớn hoặc tạo quy trình có thể lặp lại, SQL trong BigQuery thường là bước xử lý phù hợp hơn; Connected Sheets có thể tiếp tục dùng để xem kết quả đã tổng hợp.

## 7. Ví dụ minh họa

Giả sử một nhóm vận hành muốn xác định cửa hàng nào nhận nhiều khiếu nại nhất trong quý để ưu tiên hỗ trợ. Bảng dữ liệu khiếu nại được lưu trong BigQuery và có các trường mã cửa hàng, ngày tiếp nhận và mã khiếu nại.

1. **Xác định câu hỏi.** Nhóm cần số khiếu nại theo cửa hàng trong quý. Điều này xác định khoảng thời gian và mức tổng hợp cần dùng.
2. **Kết nối dữ liệu.** Một người có quyền truy cập BigQuery mở dữ liệu cần thiết trong Connected Sheets. Không tải toàn bộ dữ liệu thành CSV nếu không cần.
3. **Giới hạn phạm vi.** Chọn quý cần phân tích và các trường liên quan. Nếu bảng rất lớn, lọc hoặc tổng hợp dữ liệu trong BigQuery để chỉ đưa kết quả cần thiết sang Sheets.
4. **Tổng hợp.** Tạo bảng xoay với cửa hàng ở hàng và số mã khiếu nại ở giá trị. Sắp xếp giảm dần để thấy cửa hàng có nhiều khiếu nại nhất.
5. **Kiểm tra kết quả.** Xác nhận khoảng ngày, cách đếm và bộ lọc; kiểm tra thời điểm làm mới. Nếu kết quả bất thường, đối chiếu với truy vấn hoặc định nghĩa dữ liệu trước khi kết luận.
6. **Chia sẻ.** Chia sẻ bảng tính với nhóm dịch vụ khách hàng theo quyền phù hợp. Người nhận có thể xem báo cáo, nhưng cần có quyền dữ liệu tương ứng để truy cập dữ liệu nền hoặc làm mới theo cấu hình.

Lý do chọn Connected Sheets là nhóm có thể dùng công cụ quen thuộc để cộng tác trong khi dữ liệu vẫn ở BigQuery. Bảng xoay giúp trả lời câu hỏi nhanh; lọc và tổng hợp trước giúp tránh yêu cầu bảng tính xử lý lượng chi tiết không cần thiết.

## 8. Thực hành

Một nhóm bán hàng cần báo cáo doanh số theo sản phẩm từ dữ liệu lớn đang lưu trong BigQuery. Hãy phác thảo cách dùng Connected Sheets để xác định sản phẩm bán chạy và chia sẻ báo cáo. Ghi rõ các bước kiểm tra trước khi kết luận.

- [ ] Nêu câu hỏi phân tích và khoảng thời gian cần xem.
- [ ] Chỉ ra vì sao nhóm có thể chọn Connected Sheets thay vì gửi nhiều bản CSV.
- [ ] Mô tả cách tổng hợp theo sản phẩm và trình bày bằng bảng xoay hoặc biểu đồ.
- [ ] Nêu ít nhất hai việc cần kiểm tra về quyền, làm mới, định nghĩa hoặc giới hạn dịch vụ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trước hết xác định khoảng thời gian và định nghĩa doanh số, chẳng hạn trường doanh thu nào được dùng và có tính đơn hủy hay không. Người được cấp quyền kết nối dữ liệu BigQuery, giới hạn phạm vi vào kỳ cần xem, rồi tổng hợp doanh số theo sản phẩm trong bảng xoay. Có thể sắp xếp giảm dần và tạo biểu đồ để chia sẻ trong Google Workspace. Trước khi kết luận, kiểm tra bộ lọc và thời điểm làm mới; xác nhận người xem có quyền phù hợp. Nếu truy vấn quá lớn, hãy tổng hợp ở BigQuery và kiểm tra hạn mức hiện hành thay vì giả định các con số trong tài liệu khóa học vẫn áp dụng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Connected Sheets với việc lưu toàn bộ dữ liệu trong tệp Sheets** — dữ liệu nguồn được quản lý trong BigQuery; Sheets cung cấp giao diện phân tích và báo cáo.
- **Nhầm kết nối dữ liệu với quyền truy cập tự động** — người dùng vẫn cần quyền BigQuery phù hợp, ngoài quyền mở bảng tính.
- **Nhầm làm mới với cập nhật tức thời** — cần xác nhận kết quả được làm mới khi nào và cấu hình ra sao.
- **Nhầm số liệu giới hạn trong tài liệu khóa học với quy định cố định hiện nay** — kiểm tra hướng dẫn hiện hành và hạn mức của dự án trước khi dựa vào chúng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:

1. Connected Sheets kết nối những công cụ nào, và vai trò của từng công cụ là gì?
2. Vì sao dữ liệu chung có thể giúp nhóm giảm sự khác biệt giữa các báo cáo?
3. Kể hai ngành hoặc trường hợp công việc có thể dùng Connected Sheets.
4. Trước khi đưa ra kết luận từ báo cáo, bạn sẽ kiểm tra những gì?

## 11. Câu hỏi ôn tập

### Câu 1

Connected Sheets tích hợp công cụ nào để người dùng phân tích dữ liệu BigQuery bằng giao diện bảng tính?

A. Google Sheets  
B. Google Slides  
C. Google Docs  
D. Google Forms  

**Đáp án:** A. **Giải thích:** Connected Sheets nối BigQuery với Google Sheets. Các công cụ còn lại không phải bảng tính dùng trong tích hợp được mô tả.

### Câu 2

Vì sao làm việc từ một nguồn dữ liệu BigQuery chung có thể giúp nhóm giảm sai khác giữa các báo cáo?

A. Vì nó xóa mọi bộ lọc của người dùng.  
B. Vì nó ngăn dữ liệu BigQuery được cập nhật.  
C. Vì nhóm ít phụ thuộc hơn vào các tệp CSV cũ, rời rạc.  
D. Vì mọi người tự động dùng cùng một cách định nghĩa chỉ số.  

**Đáp án:** C. **Giải thích:** Một nguồn chung giảm nguy cơ mỗi người dùng một bản xuất khác thời điểm. Nó không tự xóa bộ lọc, ngăn cập nhật hay bảo đảm mọi người đã thống nhất định nghĩa chỉ số.

### Câu 3

Ngành nào sau đây được nêu là có thể sử dụng Connected Sheets?

A. Khảo cổ, thiên văn và hàng không vũ trụ.  
B. Tài chính, marketing và vận hành.  
C. Âm nhạc, sân khấu và xuất bản.  
D. Y tế, giáo dục và nông nghiệp.  

**Đáp án:** B. **Giải thích:** Tài chính, marketing và vận hành là các ngành được nêu. Những ngành ở phương án khác có thể phân tích dữ liệu nói chung, nhưng không thuộc danh sách được trình bày ở đây.

### Câu 4

Chọn nhiều: Trường hợp nào phù hợp với Connected Sheets?

A. Phân tích bán hàng để xác định sản phẩm bán chạy.  
B. Phát hiện cửa hàng có nhiều khiếu nại.  
C. Quản lý hàng tồn kho và phân tích logistics.  
D. Cấp quyền BigQuery tự động cho mọi người nhận liên kết.  

**Đáp án:** A, B, C. **Giải thích:** Lập kế hoạch bán hàng, dịch vụ khách hàng và hậu cần là các trường hợp sử dụng phù hợp. Chia sẻ bảng tính không tự cấp quyền BigQuery cho người nhận.

### Câu 5

Đúng hay sai: Khi một bảng tính được làm mới, có thể mặc định rằng dữ liệu luôn cập nhật tức thời và mọi bộ lọc đều đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần kiểm tra thời điểm và cấu hình làm mới, phạm vi dữ liệu cùng các bộ lọc. Làm mới không thay thế việc xác thực báo cáo.

### Câu 6

Theo tài liệu khóa học, những giới hạn nào được nêu cần xác minh trước khi dựa vào chúng? (Chọn nhiều.)

A. 1 TB dữ liệu miễn phí mỗi tháng.  
B. Cần quyền truy cập BigQuery.  
C. Truy vấn lớn có thể thất bại khi có quá nhiều dòng, khoảng 30.000–50.000.  
D. Google Sheets không thể tạo biểu đồ.  

**Đáp án:** A, B, C. **Giải thích:** Tài liệu khóa học nêu mức 1 TB/tháng, yêu cầu quyền BigQuery và cảnh báo khoảng 30.000–50.000 dòng với truy vấn lớn. Các thông tin này cần được kiểm tra theo tài liệu dịch vụ hiện hành; Sheets có thể dùng biểu đồ.

### Câu 7

Nêu hai việc cần kiểm tra trước khi chia sẻ báo cáo Connected Sheets để nhóm dùng trong quyết định vận hành.

**Đáp án:** Kiểm tra dữ liệu và bộ lọc đã được làm mới đúng thời điểm, đồng thời xác nhận cách tính chỉ số và khoảng thời gian phân tích. Cũng cần xác nhận người nhận có quyền phù hợp với dữ liệu.

## 12. Tóm tắt kiến thức

- Connected Sheets nối BigQuery với Google Sheets để người dùng phân tích dữ liệu bằng công cụ bảng tính quen thuộc.
- Làm việc từ nguồn chung hỗ trợ cộng tác, giảm các bản CSV rời và tạo báo cáo bằng bảng xoay hoặc biểu đồ.
- Các ứng dụng gồm lập kế hoạch bán hàng, phát hiện khiếu nại, báo cáo tài chính và quản lý hậu cần.
- Quyền BigQuery, quyền chia sẻ Sheets, bộ lọc và thời điểm làm mới đều cần được kiểm tra.
- Các con số 1 TB/tháng và 30.000–50.000 dòng là thông tin trong tài liệu khóa học; cần xác minh hạn mức hiện hành.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate (Coursera), Module 5.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Ôn tập Module 5 và tổng kết khóa](./08-on-tap-module-5-va-tong-ket-khoa.md) để củng cố kiến thức về SQL, xác thực dữ liệu, bảng tạm và công cụ phân tích trong khóa.
