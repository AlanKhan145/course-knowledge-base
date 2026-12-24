---
id: "nmkhdl--07"
title: "Bóc tách dữ liệu, công cụ và Scrapy"
description: "Giải thích cách chọn XPath hoặc CSS Selector, nhận diện giới hạn bóc tách và mô tả luồng thu thập dữ liệu bằng Scrapy."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "thu-thap-du-lieu", "web-scraping", "scrapy"]
objectives:
  - "Giải thích cách XPath và CSS Selector chọn phần tử trong HTML."
  - "So sánh các giới hạn kỹ thuật và cân nhắc đạo đức, pháp lý khi thu thập dữ liệu web."
  - "Liệt kê các nhóm công cụ thu thập dữ liệu và đặc điểm chính của Scrapy."
  - "Mô tả vai trò của các thành phần trong luồng xử lý Scrapy."
prerequisites:
  - "Data scraping, web crawler và robots.txt"
assessment: true
---

# Bóc tách dữ liệu, công cụ và Scrapy
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối việc tìm trang web với bước chọn đúng phần tử và tổ chức quá trình thu thập. Hiểu giới hạn của cấu trúc trang và luồng Scrapy giúp bạn thu thập có kiểm soát, dễ bảo trì và tôn trọng chủ sở hữu dữ liệu.

## 1. Tổng quan
Sau khi biết scraping và crawler hoạt động ra sao, bước tiếp theo là xác định chính xác dữ liệu nằm ở đâu trong trang. Một trang HTML có cấu trúc cây, nhưng cấu trúc thực tế có thể khác nhau giữa các trang và thay đổi theo thời gian. XPath và CSS Selector là hai cách phổ biến để chọn phần tử. Khi cần đi qua nhiều trang, Scrapy cung cấp một khung làm việc để điều phối yêu cầu, tải trang, bóc tách, xử lý và lưu dữ liệu.

## 2. Mục tiêu học tập
- [ ] Giải thích cách XPath và CSS Selector chọn phần tử trong HTML.
- [ ] So sánh các giới hạn kỹ thuật và cân nhắc đạo đức, pháp lý khi thu thập dữ liệu web.
- [ ] Liệt kê các nhóm công cụ thu thập dữ liệu và đặc điểm chính của Scrapy.
- [ ] Mô tả vai trò của các thành phần trong luồng xử lý Scrapy.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Data scraping, web crawler và robots.txt](./02-data-scraping-web-crawler-va-robots-txt.md). Cần nhớ rằng scraper trích xuất thông tin từ trang, còn crawler lần theo các liên kết và tìm trang để xử lý. HTML được trình duyệt biểu diễn thành cây **Document Object Model** (DOM, mô hình đối tượng tài liệu); các bộ chọn sẽ dựa vào cấu trúc này.

## 4. Thử đoán trước
1. Nếu tiêu đề bài viết nằm trong thẻ `h2` có lớp `title`, bạn có thể mô tả hai cách chọn nó như thế nào?
2. Vì sao cùng một bộ chọn có thể đúng hôm nay nhưng sai sau khi trang web cập nhật?
3. Thành phần nào trong Scrapy chịu trách nhiệm lưu hoặc kiểm tra dữ liệu sau khi spider bóc tách?

## 5. Kiến thức cốt lõi

### 5.1. Cây HTML và DOM
**HTML** (ngôn ngữ đánh dấu siêu văn bản) tổ chức nội dung thành các phần tử lồng nhau. Mô tả HTML và DOM theo hướng cây giúp hình dung quan hệ cha, con, anh em giữa các phần tử. **W3C** (World Wide Web Consortium, tổ chức xây dựng và quản lý các chuẩn web) xây dựng nhiều chuẩn web, trong đó XPath là chuẩn truy vấn cây tài liệu. HTML có quy tắc riêng và không phải tài liệu XML thuần túy; dù vậy, trình duyệt tạo DOM dạng cây để mã có thể truy cập nội dung.

Giả sử trang có tiêu đề, rồi một vùng nội dung chứa đoạn văn và liên kết. DOM cho phép ta đi từ vùng nội dung xuống đoạn văn hoặc truy cập thuộc tính như `href` của liên kết. DOM không nhất thiết giống nhau trên mọi trang, thậm chí giữa hai trang cùng dạng: nội dung động, quảng cáo hay thành phần được chèn có thể làm cây biến đổi.

### 5.2. XPath và CSS Selector
**XPath** (ngôn ngữ truy vấn đường dẫn XML) tìm nút trong cây XML hoặc HTML dựa trên vị trí, quan hệ và thuộc tính. **CSS Selector** (bộ chọn CSS) xác định phần tử theo tên thẻ, lớp, ID hoặc thuộc tính, vốn cũng là các dấu hiệu được dùng để trình bày và tạo kiểu trang.

| Tiêu chí | XPath | CSS Selector |
|---|---|---|
| Cách hình dung | Đi qua các nút và quan hệ trong cây | Chọn phần tử theo thẻ, lớp, ID, thuộc tính |
| Điểm mạnh | Có thể truy cập sâu, lọc theo thuộc tính và quan hệ | Cú pháp gọn, thường dễ đọc cho lựa chọn phổ biến |
| Lưu ý | Đường dẫn phụ thuộc cấu trúc; đường dẫn tuyệt đối dễ vỡ | Bộ chọn vẫn phụ thuộc tên lớp, ID và cấu trúc trang |
| Ví dụ | `//h2[@class='title']` | `h2.title` |

Ví dụ minh họa: biểu thức `//a[@class='next']/@href` tìm thuộc tính `href` của liên kết có lớp `next`. CSS Selector `a.next` chọn chính phần tử liên kết; sau đó công cụ bóc tách đọc thuộc tính `href`. Bộ chọn nhanh và đơn giản không đồng nghĩa với bền vững: đổi lớp CSS có thể khiến cả hai cách không còn khớp.

### 5.3. Các giới hạn khi bóc tách
Bố cục HTML có thể thiếu nhất quán dù trang biểu diễn cùng loại thông tin. Website cũng được cập nhật, chỉnh sửa, khiến quy tắc cũ mất hiệu lực. Nội dung chỉ dành cho người dùng đã xác thực cần tài khoản; tự động hóa xác thực có thể khả thi nhưng không loại bỏ yêu cầu được phép truy cập.

Một số trang dùng công nghệ web khiến nội dung xuất hiện sau khi người dùng tương tác, thay vì tải hết trong một request. Công cụ có khả năng giả lập tương tác hoặc trình duyệt có thể giúp, nhưng quy trình sẽ phức tạp hơn. Chủ sở hữu có thể chặn IP, tự động chặn khi một IP gửi quá nhiều request, giới hạn băng thông hoặc yêu cầu CAPTCHA để xác thực người truy cập. Gửi quá nhiều yêu cầu có thể gây tải hệ thống; DoS là một dạng tấn công mạng, không nên xem việc cố vượt cơ chế giới hạn là cách thu thập bình thường.

### 5.4. Cân nhắc đạo đức và pháp lý
Quy định về thu thập thông tin không giống nhau giữa các quốc gia và cách áp dụng có thể không rõ ràng. GDPR là quy định của Liên minh châu Âu về bảo vệ dữ liệu; không thể suy ra rằng một hành động được phép ở mọi nơi chỉ vì nó được thực hiện trên web công khai.

Đăng lại dữ liệu và ghi nguồn có hợp lý không? Đây là câu hỏi khó. Một mặt, cần tôn trọng quyền sở hữu trí tuệ. Mặt khác, việc sao chép có thể làm nguồn ban đầu mất lượt truy cập và doanh thu quảng cáo, đồng thời làm chủ sở hữu mất kiểm soát dữ liệu. Nên liên hệ chủ website để trình bày mục đích sử dụng. Việc này có thể giúp xin phép, tránh vướng mắc pháp lý, được cấp API, hoặc thống nhất yêu cầu dẫn liên kết về trang gốc. Liên kết đó có thể hỗ trợ thứ hạng tìm kiếm của trang, tạo lợi ích cho cả hai bên.

### 5.5. Công cụ và Scrapy
Công cụ thu thập có nhiều dạng. Nhóm thư viện lập trình gồm Scrapy, BeautifulSoup cho Python và PhantomJS. Nhóm dịch vụ đám mây gồm ScrapingHub và Dexi.io. Phần mềm gồm ParseHub và OctoParse. Tiện ích trình duyệt gồm Data Scraper - Easy Web Scraping, Instant Data Scraper và Web Scraper. Tên gọi là các ví dụ trong tài liệu khóa học; khả năng và tình trạng hỗ trợ của từng sản phẩm có thể thay đổi theo phiên bản.

**Scrapy** là một thư viện lập trình mã nguồn mở viết bằng Python. Nó hỗ trợ nhiều việc thường gặp: **throttling** (điều chỉnh tốc độ thu thập), **concurrency** (xử lý đồng thời), đọc **XML sitemap** (sơ đồ trang XML), lọc URL trùng lặp và thử lại khi có lỗi. Các chức năng này giúp điều phối quy trình; chúng không tự bảo đảm dữ liệu đúng, quyền truy cập hợp lệ hay trang không thay đổi.

### 5.6. Các thành phần trong Scrapy

```mermaid
flowchart LR
A["Spider tạo request"] --> B["Engine điều phối"]
B --> C["Scheduler xếp hàng"]
C --> B
B --> D["Downloader tải trang"]
D --> B
B --> E["Spider bóc tách"]
E --> B
B --> F["Item pipeline xử lý dữ liệu"]
```

**Scrapy Engine** điều khiển luồng giữa các thành phần. **Scheduler** nhận request từ engine và đưa vào hàng đợi để xử lý tuần tự theo cơ chế điều phối. **Downloader** tải nội dung trang và gửi response về engine. **Spiders** phân tích response, bóc dữ liệu thành item và có thể tạo request mới cho các đường dẫn tiếp theo. **Item pipeline** xử lý, kiểm tra hoặc lưu dữ liệu mà spider đã bóc.

**Downloader middleware** nằm trên đường request từ engine tới downloader và response đi ngược lại; nó có thể điều chỉnh hoặc xử lý hai chiều đó. **Spider middleware** nằm giữa engine và spider, xử lý responses, items và requests trong quá trình thu thập. Hai middleware khác pipeline: middleware can thiệp vào luồng trao đổi, còn pipeline làm việc với dữ liệu đầu ra đã bóc.

## 6. Giải thích chi tiết
Muốn chọn XPath hay CSS Selector, hãy kiểm tra phần tử đích và chọn bộ chọn đủ cụ thể nhưng không gắn chặt vào vị trí mong manh. Chẳng hạn, chọn theo lớp có ý nghĩa thường dễ bảo trì hơn việc dựa vào chuỗi vị trí như phần tử thứ ba trong một vùng. Nếu trang lặp lại nhiều thẻ cùng lớp, cần thêm quan hệ cha hoặc điều kiện thuộc tính. Luôn thử trên nhiều trang cùng loại, không chỉ một ví dụ.

> [!TIP] Mẹo
> Lưu lại một vài trang mẫu và kiểm tra số trường được bóc sau mỗi lần thay đổi selector. Nếu số trường đột ngột rỗng hoặc tăng bất thường, hãy xem lại DOM trước khi tin dữ liệu.

Khi nội dung được tạo sau tương tác, việc tải HTML ban đầu có thể không chứa dữ liệu cần lấy. Khi đó phải xác định nội dung đến từ đâu và công cụ có thể xử lý tương tác như thế nào. Không nên tăng tốc độ request để “bù” cho selector sai hoặc trang tải chậm. Scrapy có throttling và retry, nhưng retry vô hạn hoặc gửi dồn dập vẫn có thể làm tăng tải và kích hoạt chặn.

> [!WARNING] Cảnh báo
> CAPTCHA, xác thực và giới hạn truy cập là tín hiệu cần dừng để xem lại quyền và cách truy cập. Không coi việc vượt qua biện pháp bảo vệ là bước mặc định của một dự án thu thập.

Quy mô web cũng tạo áp lực tìm kiếm. Theo tài liệu khóa học, ghi chú nêu 150 triệu website vào năm 1998 và 1000 tỷ vào năm 2008. Đây là các con số được ghi trong tài liệu khóa học, không nên dùng như số liệu hiện hành nếu chưa kiểm chứng định nghĩa “website” và phương pháp đếm. Ngoài số lượng rất lớn, nội dung còn đa dạng về chủ đề lẫn chất lượng; tìm thấy trang không có nghĩa thông tin đáng tin hoặc phù hợp.

## 7. Ví dụ minh họa
Giả sử một nhóm nghiên cứu muốn thu thập tiêu đề và đường dẫn bài viết từ một trang danh mục công khai.

1. Nhóm mở trang mẫu và xác định mỗi tiêu đề nằm trong `h2` có lớp `title`, còn liên kết của bài nằm ở thẻ `a` bên trong. Lý do: hiểu cấu trúc trước khi viết selector giúp tránh lấy nhầm tiêu đề quảng cáo.
2. Nhóm thử XPath `//h2[@class='title']/a` hoặc CSS `h2.title a`, sau đó đọc văn bản tiêu đề và thuộc tính `href`. Cả hai dựa vào cấu trúc DOM, nhưng XPath cũng biểu đạt được quan hệ và điều kiện thuộc tính.
3. Nhóm kiểm tra vài trang danh mục khác. Nếu có trang dùng lớp khác hoặc nội dung chỉ xuất hiện sau tương tác, họ ghi nhận biến thể thay vì giả định mọi trang giống nhau.
4. Khi tổ chức bằng Scrapy, spider phát request cho trang danh mục, engine điều phối qua scheduler và downloader, rồi spider xử lý response. Spider có thể phát request tiếp theo cho liên kết trang kế. Item pipeline kiểm tra trường thiếu, chuẩn hóa dữ liệu hoặc lưu kết quả.
5. Trước khi chạy rộng, nhóm xem quy định truy cập và liên hệ chủ sở hữu để hỏi quyền sử dụng. Nếu được cấp API thì ưu tiên cách truy cập đã thỏa thuận. Nhóm cũng đặt tốc độ phù hợp, tránh request dồn dập.

## 8. Thực hành
Một trang danh sách sách có nhiều thẻ `article.book`. Mỗi thẻ chứa tiêu đề trong `h2` và liên kết chi tiết trong `a`. Hãy viết selector CSS và XPath để chọn liên kết của tiêu đề; sau đó nêu ba bước cần làm trước khi thu thập toàn bộ danh sách.

- [ ] Viết CSS Selector chọn liên kết bên trong tiêu đề của mỗi sách.
- [ ] Viết XPath tương ứng và cho biết trường dữ liệu cần đọc.
- [ ] Nêu cách kiểm tra biến thể DOM, tốc độ truy cập và quyền sử dụng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cặp selector phù hợp là `article.book h2 a` và `//article[@class='book']//h2/a`. Trường cần đọc gồm văn bản liên kết làm tiêu đề và thuộc tính `href` làm đường dẫn. Trước khi chạy rộng, hãy thử trên nhiều trang mẫu, kiểm tra xem nội dung có được tải động hay không và rà soát quyền truy cập cùng giới hạn request; nên liên hệ chủ sở hữu nếu mục đích hoặc quyền sử dụng chưa rõ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm XPath với CSS Selector** — cả hai đều chọn phần tử, nhưng XPath biểu diễn đường đi và quan hệ trong cây; CSS Selector dùng cú pháp chọn thẻ, lớp, ID và thuộc tính.
- **Nhầm HTML với XML** — HTML được biểu diễn thành DOM dạng cây, nhưng có quy tắc riêng và không phải tài liệu XML thuần túy.
- **Nhầm spider middleware với item pipeline** — middleware xử lý trao đổi responses, items và requests giữa engine với spider; pipeline xử lý dữ liệu spider đã bóc.
- **Nhầm retry với quyền được truy cập** — Scrapy có thể thử lại lỗi, nhưng điều đó không cấp quyền và cũng không làm hợp lý việc gửi request quá mức.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bằng một ví dụ quan hệ giữa HTML và DOM.
2. Khi nào bạn chọn XPath, khi nào CSS Selector là đủ?
3. Vì sao một scraper cần kiểm tra lại selector khi website đổi giao diện?
4. Mô tả đường đi của một request và dữ liệu qua các thành phần Scrapy.

## 11. Câu hỏi ôn tập

### Câu 1
XPath chủ yếu dùng để làm gì khi bóc tách trang HTML?

A. Tìm nút trong cây tài liệu dựa trên đường đi và điều kiện  
B. Tạo kiểu màu sắc cho phần tử trước khi trình duyệt hiển thị  
C. Lưu toàn bộ kết quả vào cơ sở dữ liệu mà không cần xử lý  
D. Xác thực người dùng bằng cách thay CAPTCHA  

**Đáp án:** A. **Giải thích:** XPath truy vấn nút và thuộc tính trong cây; các phương án còn lại mô tả tạo kiểu, lưu trữ hoặc xác thực.

### Câu 2
Một selector `h2.title` chọn phần tử dựa trên dấu hiệu nào?

A. Vị trí thứ hai của mọi phần tử trong trang  
B. Thẻ `h2` có lớp `title`  
C. Mọi liên kết dẫn ra ngoài website  
D. Một thuộc tính chỉ có trong XML sitemap  

**Đáp án:** B. **Giải thích:** Trong CSS Selector, `h2.title` ghép tên thẻ với lớp `title`.

### Câu 3
Thành phần Scrapy nào nhận request từ engine và đưa chúng vào hàng đợi?

A. Downloader  
B. Item pipeline  
C. Scheduler  
D. Spider middleware  

**Đáp án:** C. **Giải thích:** Scheduler quản lý hàng đợi request; downloader tải trang, pipeline xử lý item, còn spider middleware nằm giữa engine và spider.

### Câu 4
Một nhóm đang dùng Scrapy và nhận nhiều response có lỗi tạm thời. Những khả năng nào có thể hỗ trợ quy trình thu thập? (chọn nhiều)

A. Thử lại khi có lỗi  
B. Tự động chứng minh quyền sở hữu trí tuệ  
C. Lọc URL trùng lặp  
D. Điều chỉnh tốc độ thu thập  

**Đáp án:** A, C, D. **Giải thích:** Scrapy hỗ trợ retry, lọc URL trùng và throttling; các chức năng kỹ thuật không xác nhận quyền sở hữu trí tuệ.

### Câu 5
Đúng hay sai: Nếu một trang công khai trên web, mọi cách đăng lại dữ liệu từ trang đó đều hợp pháp miễn là có ghi nguồn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quy định khác nhau theo quốc gia; ghi nguồn không tự động giải quyết quyền sở hữu trí tuệ, quyền riêng tư hay thiệt hại tới chủ sở hữu.

### Câu 6
Trong Scrapy, item pipeline thường làm gì sau khi spider bóc tách dữ liệu?

A. Tìm website mới bằng cách lập chỉ mục toàn web  
B. Đổi cấu trúc DOM của website gốc  
C. Đưa request vào hàng đợi scheduler  
D. Kiểm tra, xử lý hoặc lưu item  

**Đáp án:** D. **Giải thích:** Pipeline xử lý và lưu dữ liệu đầu ra của spider; scheduler quản lý request và spider tạo item từ response.

### Câu 7
Vì sao một selector đang chạy đúng có thể thất bại sau này, và người thu thập nên làm gì?

**Đáp án:** Website có thể thay đổi cấu trúc HTML hoặc nội dung được chèn động, khiến selector không còn khớp. Người thu thập nên kiểm tra DOM trên nhiều trang mẫu, theo dõi trường bị thiếu và cập nhật selector có căn cứ.

## 12. Tóm tắt kiến thức
- XPath truy vấn nút và thuộc tính theo cây; CSS Selector chọn phần tử theo thẻ, lớp, ID và thuộc tính.
- DOM thay đổi giữa trang và theo thời gian; nội dung động, bố cục không nhất quán và giới hạn truy cập làm scraper khó bền vững.
- Cần cân nhắc quyền sở hữu trí tuệ, lượt truy cập, doanh thu, quy định địa phương và trao đổi với chủ website.
- Công cụ có thể là thư viện, dịch vụ đám mây, phần mềm hoặc tiện ích trình duyệt.
- Scrapy điều phối request, tải trang, bóc tách, middleware và pipeline; các tính năng kỹ thuật không thay thế việc kiểm tra dữ liệu và quyền truy cập.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- XPath, CSS Selectors, Document Object Model, Scrapy Architecture, GDPR

## 14. Bài học tiếp theo
Tiếp tục với [PageRank và xếp hạng trang web](./04-pagerank-va-xep-hang-trang-web.md) để xem cách liên kết giữa các trang có thể được dùng trong xếp hạng kết quả tìm kiếm.
