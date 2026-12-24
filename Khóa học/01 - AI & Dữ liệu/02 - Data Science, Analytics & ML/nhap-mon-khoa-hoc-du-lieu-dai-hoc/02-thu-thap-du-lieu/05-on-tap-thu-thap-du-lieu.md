---
id: "nmkhdl--09"
title: "Ôn tập: Thu thập dữ liệu"
description: "Hệ thống hóa cách tìm, thu thập và bóc tách dữ liệu, đồng thời vận dụng kiến thức để đánh giá crawler và PageRank."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "thu-thap-du-lieu", "web-scraping", "pagerank"]
objectives:
  - "Giải thích được chu trình khai thác dữ liệu và vai trò của khâu thu thập."
  - "So sánh được các nguồn dữ liệu, API, log và kỹ thuật scraping."
  - "Mô tả được crawler, chính sách cào web và cách bóc tách HTML."
  - "Giải thích được ý tưởng backlinks và PageRank ở mức cơ bản."
prerequisites:
  - "PageRank và xếp hạng trang web"
assessment: true
---

# Ôn tập: Thu thập dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khâu từ xác định nguồn, thu thập và bóc tách đến hiểu cấu trúc liên kết web. Nắm đúng giới hạn và chính sách thu thập giúp dữ liệu hữu ích mà không gây tải hoặc rủi ro không cần thiết.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module đi từ chu trình khai thác dữ liệu đến các nguồn, công cụ và kỹ thuật thu thập. Trọng tâm là chọn đúng cách lấy dữ liệu: dùng API nếu có, đọc log khi cần điều tra hoạt động hệ thống, hoặc scraping khi nội dung được trình bày mà không có lối truy cập phù hợp khác. Sau đó, crawler theo liên kết và bóc tách nội dung bằng cấu trúc HTML.

Thu thập không kết thúc ở lúc tải được trang. Cần xác định mục tiêu, giới hạn phạm vi, tôn trọng chỉ dẫn của website và kiểm tra dữ liệu có đủ, đúng loại hay không. Cuối module, PageRank cho thấy liên kết giữa các trang cũng là dữ liệu: một trang có thể nhận trọng số từ những trang trỏ đến nó.

## 2. Mục tiêu học tập — danh sách `- [ ]` (3–4 mục).

- [ ] Giải thích vị trí của thu thập, làm sạch, tiền xử lý và tích hợp trong chu trình khai thác dữ liệu.
- [ ] Chọn nguồn hoặc công cụ phù hợp cho một tình huống thu thập cụ thể.
- [ ] Mô tả crawler, các chính sách cào web và cách chọn phần tử HTML.
- [ ] Giải thích ý nghĩa của backlinks trong PageRank và nhận diện giới hạn của cách tính đơn giản.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Chu trình khai thác dữ liệu, nguồn, API và log](./01-chu-trinh-khai-thac-du-lieu-nguon-api-va-log.md): nguồn nội bộ, nguồn bên ngoài, API và log.
- [Data scraping, web crawler và robots.txt](./02-data-scraping-web-crawler-va-robots-txt.md): phạm vi scraping và chính sách crawler.
- [Bóc tách dữ liệu, công cụ và Scrapy](./03-boc-tach-du-lieu-cong-cu-va-scrapy.md): HTML, bộ chọn và thành phần Scrapy.
- [PageRank và xếp hạng trang web](./04-pagerank-va-xep-hang-trang-web.md): đồ thị web và xếp hạng liên kết.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Mục tiêu và nguồn"] --> B["Thu thập: API, log, scraping"]
 B --> C["Crawler và chính sách"]
 C --> D["Bóc tách HTML: XPath, CSS"]
 D --> E["Làm sạch và tiền xử lý"]
 E --> F["Tích hợp dữ liệu"]
 F --> G["Khám phá, phân tích, học máy"]
 C --> H["Liên kết web"]
 H --> I["PageRank"]
```

Mục tiêu phân tích quyết định cần thu thập loại dữ liệu nào và từ nguồn nào. API thường là lối truy cập có cấu trúc; scraping đọc nội dung được trình bày, còn log ghi lại sự kiện hệ thống. Crawler mở rộng phạm vi bằng cách đi theo liên kết nhưng phải cân bằng giữa tìm trang mới và hạn chế tải máy chủ. Dữ liệu thu được còn cần làm sạch, tiền xử lý và tích hợp trước khi phân tích. PageRank dùng cấu trúc liên kết như một tín hiệu về tầm quan trọng của trang.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Data collection** (thu thập dữ liệu) | Lấy dữ liệu từ nhiều nguồn, thủ công hoặc tự động, để phục vụ phân tích. | Lấy bản ghi giao dịch từ hệ thống nội bộ. |
| **Data cleaning** (làm sạch dữ liệu) | Chọn thông tin cần thiết và loại bỏ dữ liệu thừa hoặc không liên quan theo chiến lược rõ ràng. | Bỏ trường ghi chú không dùng trong phân tích. |
| **Data preprocessing** (tiền xử lý dữ liệu) | Xử lý nhiễu, giá trị sai hoặc không hợp lệ và định dạng dữ liệu để sẵn sàng phân tích. | Chuẩn hóa cách biểu diễn ngày tháng. |
| **Data integrating** (tích hợp dữ liệu) | Kết hợp các tập dữ liệu liên quan thành nguồn thông tin thống nhất. | Ghép danh mục sản phẩm với giao dịch theo mã sản phẩm. |
| **API** (giao diện lập trình ứng dụng) | Cách để ứng dụng và dịch vụ giao tiếp, thường qua mạng; dữ liệu trả về có cấu trúc nhưng cần mô tả để hiểu đúng. | Dịch vụ trả danh sách chỗ đỗ xe trống. |
| **Log file** (tệp nhật ký) | Chuỗi sự kiện và hoạt động hệ thống, thường kèm thời điểm để theo dõi theo trình tự. | Bản ghi một yêu cầu API thất bại. |
| **Syslog** (định dạng nhật ký hệ thống) | Định dạng chuẩn hóa nhật ký, có thể chứa ngày phát sinh, thiết bị, tiến trình, mức ưu tiên, nội dung, loại và mức nghiêm trọng. | Sự kiện lỗi từ một thiết bị mạng. |
| **ELK** | Bộ công cụ gồm Elasticsearch để tìm kiếm và phân tích, Logstash để thu thập và xử lý log, Kibana để trực quan hóa. | Dùng Kibana xem xu hướng lỗi từ log đã xử lý. |
| **Data scraping** (cào dữ liệu) | Trích xuất dữ liệu từ nguồn công khai hoặc nội dung hiển thị rồi chuyển thành dạng có cấu trúc; thường dùng với website. | Bóc tên và giá sản phẩm từ trang danh mục. |
| **Screen mining** (bóc tách màn hình) | Trích văn bản hiển thị bằng ảnh chụp màn hình và OCR; đôi khi mô phỏng thao tác giao diện. | OCR đọc số liệu trên màn hình ứng dụng cũ. |
| **Report mining** (bóc tách báo cáo) | Trích nội dung từ báo cáo hoặc văn bản như PDF và tệp văn bản mà không nhất thiết cần API. | Dùng công cụ trích bảng trong báo cáo. |
| **Web scraping** (cào web) | Thu thập dữ liệu trang web, thường từ HTML hoặc XHTML vốn được thiết kế để trình bày cho con người. | Phân tích HTML để lấy tiêu đề trang. |
| **Web crawler** (trình thu thập web) | Chương trình đi theo liên kết, lấy và lưu thông tin từ các trang. Còn gọi là crawler, spider, robot hoặc web agent. | Bắt đầu ở URL seed rồi đưa liên kết tìm được vào hàng đợi. |
| **Selection policy** (chính sách chọn) | Quy định crawler sẽ tải trang nào. | Ưu tiên trang danh mục liên quan. |
| **Re-visit policy** (chính sách truy cập lại) | Quy định khi nào kiểm tra lại trang đã thu thập để phát hiện thay đổi. | Lên lịch kiểm tra lại trang có nội dung biến động. |
| **Politeness policy** (chính sách lịch thiệp) | Hạn chế gây tải máy chủ, bằng chỉ dẫn rõ ràng và tần suất hợp lý. | Giãn cách các lần gửi yêu cầu. |
| **Parallelization policy** (chính sách song song hóa) | Quy định cách phối hợp các crawler phân tán. | Chia phạm vi để nhiều crawler tránh tải trùng. |
| **robots.txt** | Tệp tại đường dẫn gốc website, nêu chỉ dẫn cho crawler về phần có thể hoặc không nên thu thập. | Khai báo một thư mục không cho crawler truy cập. |
| **XPath** | Ngôn ngữ truy vấn tìm nút hoặc thuộc tính trong cây XML/HTML; XPath là chuẩn do W3C phát triển. | Chọn nút tiêu đề theo quan hệ cha con. |
| **CSS Selector** (bộ chọn CSS) | Cách chọn phần tử HTML theo tên thẻ, lớp, ID hoặc thuộc tính. | Chọn phần tử có lớp `product-name`. |
| **DOM** (mô hình đối tượng tài liệu) | Cách biểu diễn cấu trúc tài liệu HTML thành cây nút để trình duyệt và công cụ xử lý. | Nút tiêu đề nằm bên trong nút nội dung. |
| **Scrapy** | Khung lập trình mã nguồn mở bằng Python hỗ trợ thu thập web, điều chỉnh tốc độ, xử lý song song, lọc URL trùng và thử lại khi lỗi. | Spider lấy dữ liệu, item pipeline xử lý và lưu. |
| **Backlink** (liên kết trỏ vào) | Liên kết từ một trang khác trỏ tới trang đang xét. | Trang A đặt liên kết đến trang B; đó là backlink của B. |
| **Forward link** (liên kết trỏ ra) | Liên kết từ trang đang xét trỏ đến trang khác. | Trang B trỏ đến trang C. |
| **PageRank** | Phương pháp xếp hạng toàn cục dựa trên cấu trúc đồ thị web và trọng số liên kết trỏ vào. | Liên kết từ trang có thứ hạng cao có thể truyền trọng số lớn hơn. |
| **Dangling link** (liên kết cụt) | Trong ngữ cảnh PageRank, thường chỉ trang không có liên kết đi ra, khiến việc phân phối trọng số cần được xử lý. | Một trang không dẫn đến trang nào khác. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Cách chọn nguồn:** Giả sử nhóm cần phân tích lỗi của một dịch vụ và hệ thống đã ghi sự kiện theo thời gian. Bước đầu hợp lý là phân tích log, vì log phản ánh hoạt động và lỗi đã xảy ra. Scraping website không thay thế được bản ghi nội bộ; API chỉ phù hợp nếu dịch vụ cung cấp endpoint cho dữ liệu cần tìm.

**Cách đọc PageRank đơn giản:** Giả sử trang X nhận liên kết từ A và B. Công thức đơn giản cộng phần đóng góp của từng trang trỏ vào, mỗi phần là thứ hạng trang đó chia cho số liên kết đi ra của nó, rồi nhân hệ số chuẩn hóa: $R(X)=c\sum_{v\in B_X}R(v)/N_v$. Vì vậy, chỉ đếm backlinks là chưa đủ; cần xét cả thứ hạng của trang trỏ đến và số liên kết đi ra. Trang không có liên kết đi ra là trường hợp đặc biệt, không thể phân phối trọng số theo phép chia thông thường.

**Cách vận hành crawler:** Giả sử crawler bắt đầu từ một URL đã biết. Nó lấy trang, phân tích nội dung, trích URL liên kết và đưa URL mới vào hàng đợi; scheduler quản lý các yêu cầu, downloader tải trang, spider bóc tách nội dung, rồi item pipeline xử lý dữ liệu. Không nên xem robots.txt là công cụ xác thực hay biện pháp bảo mật; đây là chỉ dẫn crawler, còn tính lịch thiệp còn đòi hỏi điều chỉnh tần suất.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Làm sạch** và **tiền xử lý** có phần giao nhau nhưng không đồng nghĩa. Làm sạch tập trung vào tính liên quan và lỗi; tiền xử lý còn có thể đổi định dạng để dữ liệu dùng được ở bước sau.
- **API** và **scraping** đều có thể lấy nội dung web. API là giao diện được thiết kế để ứng dụng trao đổi dữ liệu; scraping bóc tách nội dung hiển thị hoặc cấu trúc trang khi không có lối truy cập phù hợp.
- **Crawler** đi tìm và tải trang theo liên kết; **spider** trong Scrapy phân tích phản hồi và tạo yêu cầu tiếp theo. Trong cách dùng phổ thông, crawler và spider đôi khi được gọi thay nhau.
- **robots.txt** nêu chỉ dẫn cho bot, không tự cấp quyền truy cập và không thay thế thỏa thuận, điều khoản hay quy định áp dụng. Cào quá dày vẫn có thể gây tải máy chủ.
- **XPath** dựa trên quan hệ trong cây tài liệu; **CSS Selector** thường chọn theo thẻ, lớp, ID và thuộc tính. Cả hai đều phụ thuộc cấu trúc trang, vốn có thể thay đổi.
- **Backlink** là cạnh đi vào trang; **forward link** là cạnh đi ra. Trong PageRank, một liên kết từ trang có trọng số cao có thể đóng góp khác với liên kết từ trang có trọng số thấp.
- **Data lake** lưu dữ liệu đa dạng, kể cả dữ liệu thô; **HDFS** là hệ thống tệp phân tán có thể dùng để lưu trữ dữ liệu trên nhiều máy. Hai khái niệm liên quan nhưng không đồng nghĩa.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Mục tiêu chính của thu thập dữ liệu trong một dự án khoa học dữ liệu là gì?

A. Lấy đủ thông tin cần thiết cho các bước phân tích tiếp theo  
B. Tạo biểu đồ trước khi xác định câu hỏi phân tích  
C. Thay thế mọi bước làm sạch bằng tự động hóa  
D. Lưu mọi dữ liệu tìm thấy mà không cần xét mục tiêu  

**Đáp án:** A. **Giải thích:** Thu thập cần đáp ứng nhu cầu phân tích; B đảo thứ tự công việc, C nhầm tự động hóa với làm sạch, D bỏ qua tính phù hợp.

### Câu 2

Một nhóm đã có bản ghi về hoạt động và lỗi của ứng dụng. Nguồn nào nên được xem xét trước để tìm thời điểm xảy ra lỗi?

A. Trang quảng bá của ứng dụng  
B. Tệp log của hệ thống  
C. Một trang bất kỳ được tìm thấy qua crawler  
D. Ảnh chụp giao diện không liên quan  

**Đáp án:** B. **Giải thích:** Log lưu chuỗi sự kiện, thường có nhãn thời gian; các lựa chọn còn lại không đảm bảo chứa lịch sử hoạt động của ứng dụng.

### Câu 3

(chọn nhiều) Những phát biểu nào mô tả đúng về API?

A. API chỉ dùng được khi dữ liệu được hiển thị dưới dạng bảng HTML.  
B. API cho phép ứng dụng hoặc dịch vụ giao tiếp qua mạng.  
C. API luôn trả về JSON, không thể có định dạng khác.  
D. Dữ liệu API có cấu trúc nhưng có thể khó hiểu nếu thiếu mô tả.  

**Đáp án:** B, D. **Giải thích:** API hỗ trợ giao tiếp và dữ liệu cần tài liệu mô tả. A sai vì API không phụ thuộc HTML; C sai vì định dạng phụ thuộc API, chẳng hạn SOAP thường dùng XML và REST không bắt buộc JSON.

### Câu 4

Đúng hay sai: Scraping là lựa chọn phù hợp để cân nhắc khi nguồn có dữ liệu nhưng không cung cấp giao diện người dùng hoặc API truy cập trực tiếp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là một tình huống thường cân nhắc scraping; vẫn cần xem xét quyền truy cập, chính sách và tác động lên máy chủ.

### Câu 5

Trong quy trình crawler, URL vừa được trích ra từ một trang thường được đưa vào thành phần nào để chờ xử lý?

A. Item pipeline  
B. Downloader middleware  
C. Scheduler  
D. Kibana  

**Đáp án:** C. **Giải thích:** Scheduler đưa yêu cầu vào hàng đợi. Item pipeline xử lý dữ liệu đã bóc; downloader middleware can thiệp luồng yêu cầu/phản hồi; Kibana trực quan hóa log.

### Câu 6

(chọn nhiều) Những chính sách nào thuộc hành vi của web crawler?

A. Selection policy quyết định trang nào sẽ tải.  
B. Re-visit policy quyết định khi nào kiểm tra lại trang.  
C. Politeness policy nhằm hạn chế gây quá tải cho máy chủ.  
D. Ranking policy bắt buộc mọi trang được tải theo thứ hạng PageRank.  

**Đáp án:** A, B, C. **Giải thích:** Ba chính sách đầu lần lượt liên quan đến chọn trang, truy cập lại và lịch thiệp. Ranking policy trong D không phải một trong các chính sách crawler được nêu.

### Câu 7

Đúng hay sai: Tuân thủ robots.txt tự nó chứng minh rằng mọi hoạt động thu thập dữ liệu đều được cho phép.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** robots.txt là chỉ dẫn dành cho crawler, không phải giấy phép toàn diện hay cơ chế kiểm soát truy cập. Cần xem xét các điều kiện và quy định liên quan khác.

### Câu 8

Một trang HTML đổi tên lớp CSS nhưng giữ nội dung. Điều gì có khả năng bị ảnh hưởng trực tiếp nhất trong scraper?

A. Hệ số chuẩn hóa PageRank  
B. Chính sách truy cập lại  
C. Dữ liệu log của máy chủ  
D. Bộ chọn đang dựa vào lớp CSS cũ  

**Đáp án:** D. **Giải thích:** Bộ chọn cũ có thể không tìm thấy phần tử sau khi cấu trúc đổi. Ba lựa chọn còn lại không phải cơ chế chọn phần tử HTML.

### Câu 9

(chọn nhiều) Những mô tả nào về Scrapy là đúng?

A. Downloader tải trang và gửi phản hồi về engine.  
B. Scheduler nhận yêu cầu từ engine và đưa vào hàng đợi.  
C. Spider chỉ lưu dữ liệu cuối cùng, không tạo yêu cầu mới.  
D. Item pipeline có thể xử lý dữ liệu spider đã bóc tách.  

**Đáp án:** A, B, D. **Giải thích:** Downloader, scheduler và item pipeline có vai trò như mô tả. Spider vừa phân tích phản hồi vừa có thể tạo yêu cầu mới nên C sai.

### Câu 10

Giả sử trang A trỏ đến trang B, còn trang B trỏ đến trang C. Đối với trang B, phát biểu nào đúng?

A. A là forward link của B, còn C là backlink của B.  
B. A và C đều là backlink của B.  
C. A là backlink của B, còn C là forward link của B.  
D. B không thể có backlink và forward link cùng lúc.  

**Đáp án:** C. **Giải thích:** A trỏ vào B nên là backlink của B; B trỏ ra C nên là forward link. Hai loại liên kết có thể cùng tồn tại ở một trang.

### Câu 11

Trong PageRank đơn giản, đóng góp của một trang v trỏ đến u phụ thuộc trực tiếp vào đại lượng nào?

A. Thứ hạng của v chia cho số liên kết đi ra từ v  
B. Số từ trong tiêu đề của u  
C. Tên miền của v được viết hoa hay viết thường  
D. Số lần người dùng mở trang u  

**Đáp án:** A. **Giải thích:** Công thức dùng $R(v)/N_v$ cho mỗi trang v trỏ vào u, sau đó nhân hệ số chuẩn hóa và cộng các đóng góp. Các lựa chọn khác không thuộc công thức đơn giản.

### Câu 12

Đúng hay sai: Trong mô hình duyệt ngẫu nhiên có chỉnh sửa, người duyệt đôi khi nhảy đến một trang theo phân phối E thay vì chỉ tiếp tục theo liên kết.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bước nhảy theo phân phối E giúp tránh việc mô hình chỉ đi theo liên kết mãi trong một phần đồ thị.

### Câu 13

Nêu hai khác biệt giữa làm sạch dữ liệu và tích hợp dữ liệu.

**Đáp án:** Làm sạch chọn dữ liệu liên quan, xử lý thông tin thừa hoặc lỗi. Tích hợp kết hợp các tập dữ liệu liên quan thành nguồn thống nhất.

### Câu 14

Vì sao crawler cần cân bằng exploitation và exploration?

**Đáp án:** Exploitation tập trung vào trang có khả năng chứa dữ liệu cần thiết; exploration tìm nguồn mới. Chỉ làm một phía có thể bỏ lỡ nguồn hữu ích hoặc lãng phí công sức vào trang ít liên quan.

### Câu 15

Nêu một vấn đề của PageRank đơn giản và cách mô hình duyệt có chỉnh sửa giải quyết một phần vấn đề đó.

**Đáp án:** PageRank đơn giản có thể gặp vòng lặp phân phối trọng số và không tự xử lý việc người duyệt mắc kẹt. Mô hình có chỉnh sửa thêm bước nhảy ngẫu nhiên đến trang theo phân phối E.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Thu thập lấy đủ dữ liệu phù hợp mục tiêu; dữ liệu có thể đến từ hệ thống nội bộ hoặc nguồn bên ngoài.
- API, log và scraping phục vụ cách truy cập khác nhau; nên chọn lối truy cập phù hợp và có mô tả rõ.
- Crawler dùng URL seed, tải trang, trích liên kết, xếp URL vào hàng đợi rồi lặp lại.
- Chính sách chọn trang, truy cập lại, lịch thiệp và song song hóa chi phối hành vi crawler.
- XPath và CSS Selector tìm phần tử theo cấu trúc; thay đổi DOM có thể làm bộ chọn hỏng.
- Scrapy phối hợp engine, scheduler, downloader, spider, middleware và item pipeline.
- PageRank dùng liên kết vào để đánh giá tầm quan trọng; mô hình có chỉnh sửa thêm bước nhảy theo phân phối E.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là thực hành một dự án dữ liệu đầu cuối và học sâu hơn về học máy).

Tiếp theo, tìm hiểu [Tích hợp dữ liệu: kho dữ liệu, OLTP, OLAP và ETL](../03-tich-hop-va-lam-sach/01-tich-hop-du-lieu-kho-du-lieu-oltp-olap-va-etl.md) để xem dữ liệu từ nhiều nguồn được tổ chức và đưa vào quy trình phân tích như thế nào.
