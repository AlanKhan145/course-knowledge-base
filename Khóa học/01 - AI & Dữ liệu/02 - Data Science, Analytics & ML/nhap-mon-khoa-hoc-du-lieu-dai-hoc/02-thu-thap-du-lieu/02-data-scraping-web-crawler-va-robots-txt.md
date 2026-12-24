---
id: "nmkhdl--06"
title: "Data scraping, web crawler và robots.txt"
description: "Phân biệt các cách cào dữ liệu, mô tả quy trình crawler và vận dụng robots.txt cùng chính sách lịch thiệp để thu thập web có trách nhiệm."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "thu-thap-du-lieu", "web-scraping", "crawler", "robots-txt"]
objectives:
  - "Giải thích data scraping, web scraping, screen mining và report mining."
  - "Mô tả quy trình web crawler và phân biệt bốn chính sách vận hành."
  - "So sánh exploitation với exploration và nhận diện thách thức của cào web."
  - "Đọc ví dụ robots.txt và đề xuất cách thu thập lịch thiệp."
prerequisites:
  - "Chu trình khai thác dữ liệu, nguồn, API và log"
assessment: true
---

# Data scraping, web crawler và robots.txt
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích khi nào cần cào dữ liệu, crawler tìm và lấy trang ra sao, và cách tôn trọng quy tắc website. Hiểu các giới hạn kỹ thuật lẫn chính sách giúp bạn thu thập dữ liệu hữu ích mà không gây tải hoặc xâm phạm quyền của chủ sở hữu.

## 1. Tổng quan
Ở bài [Chu trình khai thác dữ liệu, nguồn, API và log](./01-chu-trinh-khai-thac-du-lieu-nguon-api-va-log.md), ta đã thấy dữ liệu có thể đến từ nhiều nguồn và API. Khi hệ thống có dữ liệu nhưng không cung cấp giao diện hay API để truy cập trực tiếp, cào dữ liệu có thể là một lựa chọn. Bài này phân biệt các kiểu cào, mô tả crawler và những chính sách điều khiển việc thu thập. Sau đó ta xem robots.txt và cách cân bằng hiệu quả với lịch thiệp.

## 2. Mục tiêu học tập
- [ ] Giải thích data scraping, web scraping, screen mining và report mining.
- [ ] Mô tả quy trình web crawler và phân biệt bốn chính sách vận hành.
- [ ] So sánh exploitation với exploration và nhận diện thách thức của cào web.
- [ ] Đọc ví dụ robots.txt và đề xuất cách thu thập lịch thiệp.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ API là giao diện được thiết kế để chương trình truy cập dữ liệu; khi không có API, cần tìm cách tiếp cận khác phù hợp. Bạn cũng nên phân biệt dữ liệu thô với dữ liệu đã được tổ chức để phân tích. Bài trước trình bày chu trình khai thác dữ liệu, nguồn, API và log.

## 4. Thử đoán trước
1. Nếu một website có dữ liệu nhưng không có API công khai, bạn sẽ cân nhắc điều gì trước khi cào?
2. Crawler lấy trang đầu tiên từ đâu, và làm sao tìm trang tiếp theo?
3. robots.txt có tự động ngăn mọi chương trình truy cập một trang không?

## 5. Kiến thức cốt lõi

### 5.1. Data scraping và các dạng trích xuất
**Data scraping** (cào dữ liệu) là kỹ thuật trích xuất dữ liệu từ nguồn công khai rồi định dạng thành cấu trúc có thể xử lý. Nó thường áp dụng cho website, nhưng cũng có thể áp dụng cho nội dung hiển thị trên màn hình hoặc các giao diện khác. Nên xem đây là giải pháp cuối cùng khi không có phương án truy cập phù hợp hơn.

**Web scraping** (cào web) thu thập dữ liệu từ trang web, thường nhận nội dung ở dạng ngôn ngữ đánh dấu như HTML hoặc XHTML. Các định dạng này được thiết kế để trình duyệt hiển thị cho con người, không nhất thiết thuận tiện cho xử lý tự động. Website có thể giới hạn lượt truy cập theo địa chỉ IP hoặc dùng CAPTCHA để kiểm tra, ngăn bot.

**Screen mining** (trích xuất từ màn hình) lấy văn bản từ màn hình thiết bị. Cách thường gặp là chụp màn hình rồi dùng **OCR** (nhận dạng ký tự quang học) để biến chữ trong ảnh thành văn bản. Một số trường hợp còn điều khiển giao diện bằng chương trình giả lập thao tác người dùng; có thể tự động chụp lần lượt toàn bộ màn hình.

**Report mining** (trích xuất từ báo cáo) bóc tách nội dung từ báo cáo hoặc văn bản ngôn ngữ tự nhiên, chẳng hạn PDF hay tệp văn bản. Cách này không cần API. Ví dụ, Tabula có thể trích bảng trong báo cáo, hoặc Tableau có thể nhập và xử lý dữ liệu từ báo cáo.

| Cách | Đầu vào thường gặp | Cách tiếp cận |
|---|---|---|
| Web scraping | Trang HTML/XHTML | Lấy nội dung trang web |
| Screen mining | Nội dung hiển thị trên màn hình | Chụp ảnh, OCR, đôi khi điều khiển UI |
| Report mining | PDF, văn bản, báo cáo | Bóc tách nội dung và bảng |

### 5.2. Web crawler làm việc thế nào?
**Web crawler** (trình thu thập dữ liệu web) còn được gọi là **crawler**, **spider** (nhện), **robot** hoặc **web agent**. Nó đi theo liên kết trên các trang, thu thập thông tin và lưu vào cơ sở dữ liệu. Một crawler bắt đầu từ các URL **seed** (URL khởi đầu) đã biết, rồi mở rộng dần qua liên kết.

```mermaid
flowchart TD
 A["URL seed"] --> B["Lấy và phân tích trang"]
 B --> C["Trích xuất liên kết"]
 C --> D["Đưa URL vào hàng đợi"]
 D --> E["Lấy URL tiếp theo"]
 E --> B
 B --> F["Lưu thông tin vào cơ sở dữ liệu"]
```

Hàng đợi giúp crawler quản lý URL chưa xử lý. Khi một trang được lấy và phân tích, crawler trích các liên kết, đưa URL phù hợp vào hàng đợi, rồi tiếp tục. Hệ thống thực tế cần tránh xử lý lặp cùng URL, lọc trang ngoài phạm vi và theo dõi lỗi.

### 5.3. Chính sách và hành vi crawler
**Chính sách cào dữ liệu** là các quy định và phương pháp mà crawler tuân theo. Hành vi của crawler là sự kết hợp của nhiều chính sách:

| Chính sách | Câu hỏi cần trả lời | Ví dụ quyết định |
|---|---|---|
| **Selection policy** (chính sách lựa chọn) | Tải trang nào? | Ưu tiên trang sản phẩm thuộc danh mục cần nghiên cứu |
| **Re-visit policy** (chính sách truy cập lại) | Khi nào kiểm tra trang cũ? | Quay lại trang có nội dung thường thay đổi |
| **Politeness policy** (chính sách lịch thiệp) | Làm sao tránh quá tải máy chủ? | Giảm tần suất và giới hạn yêu cầu đồng thời |
| **Parallelization policy** (chính sách song song hóa) | Các crawler phân tán phối hợp ra sao? | Chia phạm vi URL để tránh làm trùng việc |

### 5.4. Khám phá, khai thác và robots.txt
**Exploitation** (khai thác) là tập trung vào trang có xác suất cao chứa dữ liệu cần thiết. **Exploration** (khám phá) là tìm trang hoặc nguồn mới có tiềm năng bổ sung dữ liệu. Crawler cần cân bằng hai hướng: chỉ khai thác thì có thể bỏ lỡ nguồn mới; chỉ khám phá thì tốn công vào nhiều trang ít liên quan.

**robots.txt** là tệp theo quy ước loại trừ crawler, được giới thiệu từ năm 1994. Chủ website đặt tệp tại đường dẫn `/robots.txt` để chỉ rõ một số phần nào crawler được yêu cầu không thu thập. Ví dụ:

```text
User-agent: *
Disallow: /yoursite/temp/
User-agent: searchengine
Disallow:
```

Trong ví dụ, `User-agent: *` áp dụng quy tắc cho mọi crawler; đường dẫn `/yoursite/temp/` bị loại trừ. Nhóm `searchengine` có `Disallow:` rỗng, tức không có đường dẫn nào bị cấm bởi dòng này. robots.txt là chỉ dẫn cho crawler tuân thủ, không phải cơ chế xác thực hay hàng rào bảo mật: nội dung vẫn có thể được truy cập nếu máy chủ không chặn bằng cơ chế khác.

## 6. Giải thích chi tiết
Cào dữ liệu có ích khi dữ liệu tồn tại nhưng chủ hệ thống không cung cấp giao diện người dùng hoặc API để truy cập trực tiếp. Tuy nhiên, chủ sở hữu có thể không ưa việc cào. Tải trang quá thường xuyên có thể làm giảm hiệu suất website. Nếu dữ liệu bị lấy mà quảng cáo trên trang không được hiển thị, chủ website có thể mất doanh thu quảng cáo. Việc sao chép cũng có thể làm chủ sở hữu mất kiểm soát dữ liệu và có khả năng vi phạm bản quyền. Vì vậy, trước tiên hãy tìm phương án truy cập được cung cấp và xem xét quyền sử dụng dữ liệu.

> [!WARNING] Tôn trọng giới hạn
> robots.txt không phải giấy phép sử dụng dữ liệu và không bảo đảm nội dung được phép sao chép. Hãy kiểm tra điều khoản, quyền và mục đích sử dụng; không cố vượt CAPTCHA hoặc giới hạn truy cập.

Lịch thiệp có hai mặt. **Explicit politeness** (lịch thiệp tường minh) là tuân theo điều chủ website chỉ định, chẳng hạn các đường dẫn trong robots.txt. **Implicit politeness** (lịch thiệp ngầm định) là chủ động tránh tạo tải quá lớn, kể cả khi tệp không ghi cụ thể tốc độ. Có thể giảm tần suất, giới hạn số yêu cầu đồng thời, dừng khi máy chủ báo lỗi và lên lịch thu thập hợp lý.

> [!TIP] Bắt đầu hẹp
> Chọn một phạm vi URL nhỏ, đọc robots.txt, kiểm tra phản hồi máy chủ và ghi log. Chỉ mở rộng khi cách thu thập đang ổn định và phù hợp.

Cào web còn đối mặt với quy mô Internet rất lớn. Googlebot là một crawler phân tán, minh họa cho nhu cầu phối hợp trên quy mô rộng. Crawler phải phân biệt trang quan tâm với trang không quan tâm, tránh trang độc hại với bot và trang spam. **Spider trap** (bẫy crawler) là cấu trúc liên kết có thể kéo crawler vào vòng lặp hoặc tạo vô hạn URL. Nội dung thay đổi nên cần chính sách **content freshness** (độ mới nội dung) để lấy thông tin cập nhật. Các trang hoặc website nhân bản còn tạo dữ liệu trùng lặp.

Selection policy và cân bằng exploration/exploitation quyết định crawler tìm gì; re-visit policy quyết định lúc nào quay lại; politeness policy bảo vệ máy chủ; parallelization policy xử lý phối hợp phân tán. Những lựa chọn này liên quan nhau: quét lại quá dày không chỉ tốn tài nguyên mà còn ảnh hưởng máy chủ, còn quá thưa có thể làm dữ liệu lỗi thời.

## 7. Ví dụ minh họa
Giả sử nhóm sinh viên muốn lập danh mục tiêu đề và ngày đăng của các thông báo công khai trên một website trường, nhưng không thấy API.

1. **Kiểm tra phương án:** tìm tài liệu API hoặc cách tải dữ liệu do website cung cấp. Nếu không có phương án trực tiếp, đánh giá quyền và điều khoản trước khi cào; đây không phải lựa chọn mặc định.
2. **Đọc chỉ dẫn:** xem `/robots.txt`. Nếu thư mục thông báo bị loại trừ cho crawler tương ứng, không đưa các URL đó vào hàng đợi.
3. **Chọn seed:** bắt đầu từ trang danh mục được phép thu thập. Crawler lấy trang, trích liên kết thông báo và đưa URL phù hợp vào hàng đợi.
4. **Giới hạn tải:** chỉ xử lý từng nhóm nhỏ, điều chỉnh tần suất hợp lý và dừng nếu máy chủ phản hồi lỗi hoặc có dấu hiệu quá tải.
5. **Làm mới và khử trùng lặp:** lưu URL đã thấy; chọn lịch truy cập lại phù hợp vì thông báo mới có thể xuất hiện. So sánh URL và nội dung để nhận diện trang trùng lặp.
6. **Mở rộng có chủ đích:** ưu tiên trang có khả năng chứa thông báo (exploitation), đồng thời thỉnh thoảng xem các liên kết danh mục mới (exploration).

Lý do của quy trình này là dữ liệu cần hữu ích và cập nhật, nhưng việc lấy dữ liệu phải nằm trong phạm vi được phép và không gây tải bất hợp lý.

## 8. Thực hành
Giả sử bạn cần thu thập tên và mô tả của các khóa học công khai từ một trang danh mục. Chưa biết trang có API hay không. Hãy viết kế hoạch ngắn gồm nguồn cần kiểm tra, cách chọn URL, xử lý liên kết và cách giới hạn tác động đến máy chủ.

- [ ] Nêu cách kiểm tra API hoặc phương án truy cập chính thức trước khi cào.
- [ ] Mô tả seed, hàng đợi URL và cách tránh lặp trang.
- [ ] Giải thích exploitation và exploration trong tình huống này.
- [ ] Nêu cách dùng robots.txt và một biện pháp lịch thiệp ngầm định.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trước tiên kiểm tra tài liệu API và phương án tải do website cung cấp; nếu không có, xem điều khoản và `/robots.txt`. Chọn trang danh mục được phép làm seed, lấy trang rồi đưa liên kết khóa học phù hợp vào hàng đợi; lưu URL đã xử lý để tránh lặp. Ưu tiên danh mục có khóa học mục tiêu là exploitation, đồng thời tìm danh mục mới liên quan là exploration. Giới hạn tần suất và số yêu cầu đồng thời, theo dõi lỗi máy chủ, và không tiếp tục khi có dấu hiệu gây tải.
</details>

## 9. Những lỗi thường gặp
- **Nhầm data scraping với web scraping** — data scraping là khái niệm rộng; web scraping chỉ tập trung vào trang web.
- **Nhầm crawler với bộ bóc tách nội dung** — crawler tìm và tải trang theo liên kết; việc trích trường dữ liệu là một công đoạn xử lý nội dung.
- **Nhầm robots.txt với xác thực** — tệp này đưa ra chỉ dẫn cho crawler, không khóa dữ liệu hay cấp quyền sử dụng.
- **Nhầm lịch thiệp với chỉ đọc robots.txt** — lịch thiệp còn đòi hỏi điều chỉnh tần suất để không gây quá tải.

## 10. Giải thích bằng lời của bạn
1. Data scraping là gì, và khi nào bạn cân nhắc dùng nó?
2. Crawler đi từ URL seed tới các URL tiếp theo như thế nào?
3. Khác nhau giữa exploitation và exploration là gì?
4. robots.txt và lịch thiệp ngầm định hỗ trợ thu thập có trách nhiệm ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Khi nào data scraping thường được cân nhắc?

A. Khi hệ thống có API ổn định và phù hợp  
B. Khi dữ liệu có nhưng thiếu giao diện hoặc API truy cập trực tiếp  
C. Khi dữ liệu đã nằm trong bảng tính của nhóm  
D. Khi website chỉ cần được hiển thị trên trình duyệt  

**Đáp án:** B. **Giải thích:** Cào thường là giải pháp cuối cùng khi không có phương án truy cập trực tiếp phù hợp.

### Câu 2
Cách nào thường dùng để trích văn bản từ màn hình hiển thị?

A. Đưa URL vào hàng đợi rồi theo liên kết  
B. Đọc robots.txt để lấy nội dung ảnh  
C. Chụp màn hình kết hợp OCR  
D. Dùng API cơ sở dữ liệu để xuất bảng  

**Đáp án:** C. **Giải thích:** Screen mining thường kết hợp ảnh chụp màn hình với OCR để nhận diện ký tự.

### Câu 3
Chính sách nào quyết định khi nào crawler quay lại trang đã thu thập?

A. Re-visit policy  
B. Selection policy  
C. Politeness policy  
D. Parallelization policy  

**Đáp án:** A. **Giải thích:** Re-visit policy đặt thời điểm kiểm tra lại trang để phát hiện thay đổi.

### Câu 4
Những phát biểu nào đúng về crawler và cào web? (chọn nhiều)

A. URL seed là các URL khởi đầu đã biết  
B. Spider trap có thể kéo crawler vào vòng lặp URL  
C. Googlebot là ví dụ về crawler phân tán  
D. Crawler chỉ xử lý trang không có liên kết  

**Đáp án:** A, B, C. **Giải thích:** Crawler bắt đầu từ seed, có thể gặp bẫy liên kết, và Googlebot là crawler phân tán; crawler thường theo liên kết chứ không giới hạn ở trang không có liên kết.

### Câu 5
Đúng hay sai: robots.txt là cơ chế xác thực bắt buộc máy chủ ngăn mọi người truy cập các đường dẫn bị Disallow.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** robots.txt là chỉ dẫn loại trừ crawler, không phải cơ chế xác thực hay hàng rào bảo mật.

### Câu 6
Trong robots.txt, `User-agent: *` tiếp theo là `Disallow: /yoursite/temp/`. Ý nghĩa phù hợp nhất là gì?

A. Chỉ crawler tên searchengine bị cấm khỏi mọi trang  
B. Mọi crawler được yêu cầu không thu thập đường dẫn đó  
C. Máy chủ đã mã hóa thư mục đó  
D. Mọi crawler chỉ được phép thu thập thư mục đó  

**Đáp án:** B. **Giải thích:** Dấu `*` áp dụng cho mọi crawler, còn Disallow chỉ đường dẫn cần loại trừ theo quy tắc.

### Câu 7
Vì sao cần cân bằng exploitation và exploration khi xây crawler?

**Đáp án:** Exploitation tập trung vào trang có khả năng chứa dữ liệu cần thiết, còn exploration tìm nguồn mới có tiềm năng. Cân bằng hai hướng giúp vừa thu thập hiệu quả vừa không bỏ lỡ nguồn liên quan mới.

## 12. Tóm tắt kiến thức
- Data scraping trích dữ liệu từ nguồn công khai; web, màn hình và báo cáo là các loại đầu vào khác nhau.
- Crawler bắt đầu bằng URL seed, lấy trang, trích liên kết và lặp qua hàng đợi.
- Selection, re-visit, politeness và parallelization là các chính sách điều khiển hành vi crawler.
- Crawler cần cân bằng khai thác trang phù hợp với khám phá nguồn mới, đồng thời xử lý spam, bẫy, nội dung cũ và trùng lặp.
- robots.txt nêu chỉ dẫn loại trừ; lịch thiệp còn bao gồm giới hạn tần suất để tránh quá tải.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Data scraping
- Web crawler
- Robots Exclusion Protocol
- Optical Character Recognition

## 14. Bài học tiếp theo
Tiếp tục với [Bóc tách dữ liệu, công cụ và Scrapy](./03-boc-tach-du-lieu-cong-cu-va-scrapy.md) để tìm hiểu cách trích các trường cần thiết từ trang đã được crawler thu thập.
