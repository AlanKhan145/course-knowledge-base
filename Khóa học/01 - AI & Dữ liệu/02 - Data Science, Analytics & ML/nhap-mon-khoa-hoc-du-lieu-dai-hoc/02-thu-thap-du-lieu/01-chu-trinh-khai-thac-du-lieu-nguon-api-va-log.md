---
id: "nmkhdl--05"
title: "Chu trình khai thác dữ liệu, nguồn, API và log"
description: "Giải thích chu trình khai thác dữ liệu và cách chọn, truy cập dữ liệu từ nguồn nội bộ, API và log."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "thu-thap-du-lieu", "api", "log"]
objectives:
  - "Giải thích các giai đoạn của chu trình khai thác dữ liệu và vai trò của thu thập dữ liệu."
  - "So sánh nguồn dữ liệu nội bộ, bên ngoài, API và dữ liệu không gian."
  - "Mô tả cấu trúc log và các thành phần chính của Syslog, ELK."
  - "Lập kế hoạch thu thập dữ liệu phù hợp với mục tiêu phân tích."
prerequisites:
  - "Ôn tập: Tổng quan khoa học dữ liệu"
assessment: true
---

# Chu trình khai thác dữ liệu, nguồn, API và log
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn theo dõi dữ liệu từ lúc được thu thập đến khi hỗ trợ quyết định. Chọn đúng nguồn và hiểu API, log giúp phân tích có căn cứ và giảm công việc xử lý sai lệch.

## 1. Tổng quan
Dự án khoa học dữ liệu bắt đầu bằng một câu hỏi thực tế, nhưng để trả lời câu hỏi đó cần có dữ liệu phù hợp. Dữ liệu có thể nằm trong hệ thống nội bộ, tệp tải về, dịch vụ trực tuyến hoặc nhật ký hoạt động. Sau thu thập, dữ liệu thường cần được làm sạch, tiền xử lý, tích hợp, khám phá và phân tích. Bài này đặt việc thu thập vào chu trình rộng hơn và giới thiệu API cùng log, hai cách tiếp cận dữ liệu thường gặp.

## 2. Mục tiêu học tập
- [ ] Giải thích các giai đoạn của chu trình khai thác dữ liệu và vai trò của thu thập dữ liệu.
- [ ] So sánh nguồn dữ liệu nội bộ, bên ngoài, API và dữ liệu không gian.
- [ ] Mô tả cấu trúc log và các thành phần chính của Syslog, ELK.
- [ ] Lập kế hoạch thu thập dữ liệu phù hợp với mục tiêu phân tích.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Ôn tập: Tổng quan khoa học dữ liệu](../01-tong-quan/04-on-tap-tong-quan-khoa-hoc-du-lieu.md). Hai ý cần nhớ: phân tích phải phục vụ một mục tiêu rõ ràng; dữ liệu thu thập được cần được kiểm tra trước khi dùng để kết luận.

## 4. Thử đoán trước
1. Vì sao tải được nhiều dữ liệu chưa chắc đã thu thập đúng dữ liệu?
2. API và tệp log khác nhau ở mục đích ghi nhận nào?
3. Nếu hai nguồn dùng mã khách hàng khác nhau, bước nào giúp kết hợp chúng?

## 5. Kiến thức cốt lõi

### 5.1. Chu trình khai thác dữ liệu
**Data mining cycle** (chu trình khai thác dữ liệu) mô tả các công việc nối tiếp nhau để biến dữ liệu thành hiểu biết và hành động. Một cách nhìn tổng quát gồm thu thập, làm sạch, tiền xử lý, tích hợp, khám phá và trực quan hóa, phân tích và kiểm tra giả thuyết, áp dụng học máy, rồi rút ra hiểu biết để hỗ trợ quyết định chính sách. Trong thực tế, các bước có thể lặp lại: phát hiện dữ liệu thiếu có thể khiến nhóm quay lại điều chỉnh cách thu thập.

```mermaid
flowchart LR
A["Thu thập"] --> B["Làm sạch"]
B --> C["Tiền xử lý"]
C --> D["Tích hợp"]
D --> E["Khám phá và trực quan hóa"]
E --> F["Phân tích, giả thuyết, học máy"]
F --> G["Hiểu biết và quyết định"]
```

**Data collection** (thu thập dữ liệu) là quá trình lấy dữ liệu từ một hay nhiều nguồn để phục vụ phân tích và xử lý; có thể làm thủ công hoặc tự động. Đây là bước đầu tiên trong chuỗi công việc dữ liệu. Mục tiêu không phải gom mọi thứ có thể lấy, mà là có đủ thông tin cần thiết cho các bước sau.

### 5.2. Chọn nguồn và phương thức
Nguồn nội bộ có thể là cơ sở dữ liệu, kho dữ liệu, tệp Excel, tệp log, văn bản tự nhiên, báo cáo hoặc tài liệu. Nguồn bên ngoài gồm API của dịch vụ, tệp công khai tải từ Internet và nội dung trang web dạng HTML. Việc chọn nguồn phụ thuộc câu hỏi phân tích, quyền truy cập, định dạng, độ mới và mức độ đầy đủ.

| Nguồn | Ví dụ | Điểm cần xem xét |
|---|---|---|
| Nội bộ có cấu trúc | Cơ sở dữ liệu, kho dữ liệu, Excel, log | Quyền truy cập, tên cột, mã định danh |
| Nội bộ phi cấu trúc | Văn bản tự nhiên, báo cáo | Cần trích xuất ý nghĩa và cấu trúc |
| Bên ngoài qua API | Dịch vụ trực tuyến | Định dạng, mô tả, giới hạn truy cập |
| Bên ngoài qua tệp hoặc web | Tệp tải về, HTML | Tính cập nhật, cấu trúc thay đổi |

Dữ liệu **spatial data** (dữ liệu không gian) biểu diễn vị trí hoặc quan hệ địa lý của đối tượng, chẳng hạn tọa độ GPS và bản đồ. Nó hữu ích khi câu hỏi liên quan đến nơi chốn, khoảng cách hoặc phân bố địa lý.

### 5.3. API và định dạng trao đổi
**API** (giao diện lập trình ứng dụng) cho phép ứng dụng và dịch vụ giao tiếp qua mạng. Nhiều dịch vụ cung cấp điểm truy cập qua HTTP để ứng dụng gửi yêu cầu và nhận dữ liệu. Dữ liệu trả về thường có cấu trúc, thuận tiện cho máy xử lý, nhưng vẫn có thể khó hiểu nếu thiếu mô tả trường, kiểu dữ liệu và ý nghĩa.

**SOAP** là một giao thức trao đổi thông điệp thường dùng XML. **REST** là phong cách thiết kế dịch vụ web, thường dùng HTTP và hay trao đổi JSON; REST không đồng nghĩa với JSON. Ví dụ về dữ liệu qua API là thông tin số chỗ đỗ xe còn trống ở La Rochelle. Trước khi dùng, cần hiểu trường nào biểu diễn số chỗ, thời điểm cập nhật và đơn vị hoặc phạm vi địa điểm.

### 5.4. Log và nền tảng xử lý
**Log file** (tệp nhật ký) lưu chuỗi sự kiện và hoạt động trong hệ thống. Nội dung có thể ghi API hoạt động, sự kiện mạng hoặc sự kiện hệ thống. Dấu thời gian cho biết khi nào sự kiện xảy ra; thứ tự thời gian giúp lần theo diễn biến, chẳng hạn yêu cầu nào xuất hiện trước lỗi.

**Syslog** là chuẩn phổ biến để truyền hoặc ghi thông điệp nhật ký. Một bản ghi có thể gồm ngày phát sinh, tên thiết bị, tiến trình gây ra thông điệp, mức ưu tiên, nội dung, loại thông điệp và mức độ nghiêm trọng. Cách biểu diễn cụ thể phụ thuộc phiên bản và cấu hình.

**ELK** là tên gọi bộ công cụ gồm Elasticsearch, Logstash và Kibana. Elasticsearch hỗ trợ tìm kiếm, lưu trữ và phân tích; Logstash thu thập, biến đổi và chuyển tiếp log; Kibana giúp khám phá và trực quan hóa. Nhờ đó, nhóm có thể tìm sự kiện và nhìn xu hướng thay vì đọc thủ công từng dòng.

### 5.5. Công cụ thu thập web
Scrapy là framework Python để xây dựng crawler và thu thập web. BeautifulSoup phân tích cú pháp HTML/XML để trích xuất nội dung. Selenium điều khiển trình duyệt, hữu ích khi trang cần tương tác hoặc nội dung tải động. Puppeteer điều khiển Chrome/Chromium cho tác vụ tự động hóa web. Đây là các công cụ có vai trò khác nhau; scraping và crawler sẽ được học kỹ ở bài tiếp theo.

Dữ liệu lớn, phi cấu trúc có thể được lưu trong **data lake** (hồ dữ liệu), nơi giữ dữ liệu thô và dữ liệu đã có cấu trúc. Hệ thống lưu trữ phân tán như **HDFS** (Hadoop Distributed File System) phân chia dữ liệu trên nhiều máy chủ để lưu trữ và xử lý quy mô lớn.

## 6. Giải thích chi tiết
Thu thập tốt bắt đầu từ mục tiêu. Nếu muốn tìm nguyên nhân yêu cầu API thất bại, log sự kiện và thời điểm có thể phù hợp hơn một bảng tổng hợp doanh thu. Nếu muốn phân tích hành vi mua hàng, dữ liệu giao dịch nội bộ có thể cần kết hợp với thông tin sản phẩm. Tự động hóa giúp giảm thao tác lặp và thời gian, nhưng không tự bảo đảm rằng dữ liệu đúng loại hoặc chính xác.

Sau khi lấy dữ liệu, **data cleaning** (làm sạch dữ liệu) chọn giữ thông tin cần thiết và loại bỏ dữ liệu không liên quan hoặc nhiễu theo chiến lược đã định. **Data preprocessing** (tiền xử lý dữ liệu) xử lý giá trị sai, không hợp lệ và định dạng để dữ liệu sẵn sàng cho phân tích. Hai việc liên quan nhưng không hoàn toàn trùng nhau: làm sạch tập trung vào chất lượng và tính liên quan; tiền xử lý chuẩn bị biểu diễn dữ liệu. Tiếp đó, **data integration** (tích hợp dữ liệu) kết hợp các tập liên quan thành nguồn thống nhất, chẳng hạn nối giao dịch với danh mục sản phẩm bằng mã sản phẩm.

Khám phá dữ liệu giúp hiểu cấu trúc và ý nghĩa; trực quan hóa dùng biểu đồ để làm mẫu hình dễ quan sát. Phân tích, kiểm tra giả thuyết và mô hình học máy tạo kết quả hoặc dự đoán. Cuối cùng, hiểu biết từ dữ liệu có thể hỗ trợ quyết định chính sách hay chiến lược, nhưng quyết định vẫn cần xét bối cảnh và giới hạn dữ liệu.

> [!TIP] Chọn đúng dữ liệu
> Viết ra câu hỏi cần trả lời, đơn vị quan sát và các trường cần có trước khi chọn nguồn. Cách này giúp tránh thu thập nhiều cột nhưng thiếu trường quyết định.

> [!WARNING] Dữ liệu không tự đúng
> API trả JSON có cấu trúc không có nghĩa dữ liệu hợp lệ. Cần kiểm tra trường thiếu, kiểu dữ liệu, thời điểm và ý nghĩa trước khi phân tích.

> [!NOTE] Mở rộng lưu trữ
> Data lake và HDFS giải quyết nhu cầu lưu trữ quy mô lớn. Chúng không thay thế việc mô tả dữ liệu, quản lý quyền truy cập hay kiểm soát chất lượng.

## 7. Ví dụ minh họa
Giả sử một đơn vị vận hành bãi đỗ xe muốn biết khi nào khu vực thường gần hết chỗ.

1. Xác định câu hỏi: cần số chỗ trống theo địa điểm và thời điểm. Vì vậy dữ liệu API về chỗ đỗ ở La Rochelle là một nguồn phù hợp nếu có các trường này.
2. Kiểm tra mô tả API: xác định tên trường, kiểu dữ liệu, thời điểm cập nhật và mã địa điểm. Không suy đoán ý nghĩa chỉ từ tên trường.
3. Thu thập theo lịch phù hợp với mục tiêu. Lưu thời điểm lấy dữ liệu để phân biệt thời điểm quan sát với thời điểm hệ thống cập nhật.
4. Làm sạch và tiền xử lý: kiểm tra giá trị thiếu, số chỗ âm hoặc kiểu dữ liệu không phù hợp; chuẩn hóa mã địa điểm.
5. Tích hợp với danh mục khu vực nội bộ nếu cần tên dễ đọc. Sau đó khám phá theo thời gian và trực quan hóa để tìm giai đoạn thường ít chỗ.
6. Nếu API gặp lỗi, dùng log để xem thời điểm yêu cầu, phản hồi và tiến trình liên quan. Kết quả phân tích có thể hỗ trợ điều chỉnh thông tin hoặc vận hành, nhưng cần nêu giới hạn độ mới của dữ liệu.

## 8. Thực hành
**Đề bài:** Giả sử một thư viện muốn tìm hiểu sự cố khi hệ thống mượn sách trực tuyến chậm. Hãy đề xuất nguồn dữ liệu, các trường cần thu thập và cách dùng chu trình để phân tích.

- [ ] Nêu ít nhất một nguồn nội bộ và một nguồn bên ngoài hoặc dịch vụ.
- [ ] Chọn các trường cần thiết, gồm thông tin thời gian.
- [ ] Mô tả cách làm sạch, tiền xử lý và tích hợp.
- [ ] Nêu cách log có thể giúp xác định sự cố.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng log máy chủ nội bộ gồm thời điểm, dịch vụ, mã yêu cầu, trạng thái và thông báo lỗi; nếu có API của dịch vụ phụ trợ, lưu thời điểm gọi và phản hồi liên quan. Làm sạch bản ghi trùng hoặc sai định dạng, chuẩn hóa múi giờ và mã dịch vụ, rồi nối sự kiện bằng mã yêu cầu. Khám phá số lỗi theo thời gian và loại dịch vụ, trực quan hóa diễn biến, sau đó kiểm tra giả thuyết về điểm nghẽn. Chỉ kết luận trong phạm vi log ghi nhận được.

</details>

## 9. Những lỗi thường gặp
- **Nhầm thu thập tự động với thu thập đúng** — tự động giảm thao tác lặp, còn độ phù hợp phải được kiểm tra theo mục tiêu.
- **Nhầm làm sạch với tiền xử lý** — làm sạch xử lý tính liên quan và chất lượng; tiền xử lý chuẩn bị dữ liệu cho phân tích.
- **Nhầm REST với JSON** — REST là phong cách thiết kế dịch vụ; JSON là một định dạng trao đổi thường gặp.
- **Nhầm log chỉ ghi lỗi** — log có thể ghi nhiều sự kiện hệ thống, mạng và API, kể cả hoạt động bình thường.

## 10. Giải thích bằng lời của bạn
1. Vì sao thu thập là bước đầu nhưng không phải bước duy nhất của dự án dữ liệu?
2. Hãy giải thích khác biệt giữa nguồn nội bộ và nguồn bên ngoài bằng ví dụ.
3. API giúp hai ứng dụng trao đổi dữ liệu như thế nào, và vì sao cần mô tả trường?
4. Log có thể giúp điều tra sự cố ra sao, và ELK hỗ trợ công việc đó thế nào?

## 11. Câu hỏi ôn tập

### Câu 1
Mục tiêu trực tiếp của thu thập dữ liệu là gì?

A. Lấy đủ thông tin cần thiết cho phân tích tiếp theo  
B. Thu thập mọi dữ liệu có thể truy cập  
C. Tạo ngay quyết định chính sách cuối cùng  
D. Thay thế toàn bộ bước kiểm tra chất lượng  

**Đáp án:** A. **Giải thích:** Thu thập cần phục vụ mục tiêu phân tích; nhiều dữ liệu không liên quan không làm kết quả tốt hơn.

### Câu 2
Nhận định nào mô tả đúng REST và JSON?

A. REST là định dạng dữ liệu, JSON là giao thức vận chuyển  
B. REST là phong cách thiết kế dịch vụ, JSON là định dạng thường dùng  
C. REST chỉ dùng được với XML, JSON chỉ dùng với SOAP  
D. REST và JSON là hai tên gọi của cùng một chuẩn  

**Đáp án:** B. **Giải thích:** REST mô tả cách thiết kế dịch vụ web; JSON là một định dạng trao đổi phổ biến.

### Câu 3
Thành phần nào của ELK chủ yếu dùng để trực quan hóa log?

A. HDFS  
B. Logstash  
C. Kibana  
D. Elasticsearch  

**Đáp án:** C. **Giải thích:** Kibana cung cấp khả năng khám phá và trực quan hóa; Logstash xử lý luồng log, Elasticsearch tìm kiếm và phân tích.

### Câu 4
Cặp nào sau đây là ví dụ về dữ liệu không gian? (chọn nhiều)

A. Tọa độ GPS của xe  
B. Nội dung văn bản báo cáo  
C. Bản đồ thể hiện vị trí điểm dịch vụ  
D. Mật khẩu người dùng  

**Đáp án:** A, C. **Giải thích:** Tọa độ và bản đồ biểu diễn vị trí địa lý; văn bản và mật khẩu không tự thân là dữ liệu không gian.

### Câu 5
Đúng hay sai: Log chỉ ghi lỗi, không ghi các hoạt động bình thường của API hoặc mạng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Log có thể ghi nhiều loại sự kiện và hoạt động, không chỉ lỗi.

### Câu 6
Một tổ chức cần kết hợp dữ liệu giao dịch với danh mục sản phẩm. Bước nào có vai trò trực tiếp nhất?

A. Trực quan hóa  
B. Thu thập  
C. Kiểm tra giả thuyết  
D. Tích hợp dữ liệu  

**Đáp án:** D. **Giải thích:** Tích hợp kết hợp các tập dữ liệu liên quan thành nguồn thống nhất, thường dựa trên khóa chung.

### Câu 7
Vì sao phân tích log hữu ích khi điều tra sự cố hệ thống?**Đáp án:** Log ghi sự kiện kèm thời gian và thông tin tiến trình hoặc thiết bị, giúp lần theo diễn biến và nhận diện lỗi hay hoạt động bất thường.

## 12. Tóm tắt kiến thức
- Chu trình đi từ thu thập, làm sạch, tiền xử lý, tích hợp, khám phá đến phân tích và hỗ trợ quyết định; các bước có thể lặp.
- Thu thập có thể tự động hoặc thủ công, nhưng phải đúng loại và đủ thông tin cho mục tiêu.
- Nguồn gồm dữ liệu nội bộ, tệp, web và API; dữ liệu không gian mô tả vị trí địa lý.
- API giúp ứng dụng giao tiếp; SOAP thường dùng XML, còn REST thường trao đổi JSON nhưng không đồng nhất với JSON.
- Log ghi chuỗi sự kiện có thời gian; Syslog chuẩn hóa thông điệp, ELK hỗ trợ thu thập, tìm kiếm và trực quan hóa.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Khái niệm REST, SOAP, JSON và XML.
- Syslog, Elasticsearch, Logstash và Kibana.

## 14. Bài học tiếp theo
Đọc [Data scraping, web crawler và robots.txt](./02-data-scraping-web-crawler-va-robots-txt.md) để tìm hiểu cách thu thập nội dung web có trách nhiệm và có hệ thống.
