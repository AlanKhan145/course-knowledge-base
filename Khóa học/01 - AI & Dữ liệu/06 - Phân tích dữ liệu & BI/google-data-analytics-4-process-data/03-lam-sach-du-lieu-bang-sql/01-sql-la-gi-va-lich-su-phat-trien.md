---
id: "gda-process--18"
title: "SQL là gì, vì sao phân tích viên cần SQL và lịch sử phát triển"
description: "Giải thích SQL, vai trò của SQL trong phân tích dữ liệu và các mốc chính trong lịch sử phát triển của ngôn ngữ này."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "co-so-du-lieu"]
objectives:
  - "Giải thích SQL là gì và cách cơ sở dữ liệu quan hệ tổ chức dữ liệu."
  - "Mô tả vì sao kỹ năng SQL hữu ích cho nhà phân tích dữ liệu."
  - "Liệt kê các mốc chính trong lịch sử phát triển của SQL."
  - "Vận dụng SQL để chọn công cụ phù hợp khi cần phân tích dữ liệu lớn."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# SQL là gì, vì sao phân tích viên cần SQL và lịch sử phát triển
> [!SUMMARY] Tóm tắt nhanh
> SQL là ngôn ngữ dùng để truy vấn và làm việc với dữ liệu trong cơ sở dữ liệu quan hệ. Bài học giải thích vì sao kỹ năng này giúp phân tích viên làm việc hiệu quả với dữ liệu lớn, đồng thời giới thiệu những mốc quan trọng trong lịch sử SQL.

## 1. Tổng quan
Dữ liệu của một tổ chức có thể nằm trong nhiều bảng và tăng lên rất nhanh. Khi cần trả lời câu hỏi về hàng triệu dòng dữ liệu, thao tác thủ công trong bảng tính dễ tốn thời gian và khó lặp lại. SQL cung cấp cách yêu cầu cơ sở dữ liệu tìm, kết hợp và xử lý dữ liệu theo tiêu chí cụ thể. Đây là bài mở đầu Module 3, nối kiến thức làm sạch dữ liệu trong bảng tính với các thao tác SQL sẽ được học tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích SQL là gì và cách cơ sở dữ liệu quan hệ tổ chức dữ liệu.
- [ ] Mô tả vì sao kỹ năng SQL hữu ích cho nhà phân tích dữ liệu.
- [ ] Liệt kê các mốc chính trong lịch sử phát triển của SQL.
- [ ] Vận dụng SQL để chọn công cụ phù hợp khi cần phân tích dữ liệu lớn.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-lam-sach-du-lieu-trong-bang-tinh/08-on-tap-module-2.md). Những ý cần nhớ là dữ liệu thường được tổ chức thành hàng và cột; làm sạch dữ liệu cần có mục tiêu rõ ràng và cần kiểm tra kết quả sau khi thao tác. Bài này giải thích khái niệm SQL từ đầu nên vẫn có thể học độc lập.

## 4. Thử đoán trước
1. Nếu cần lọc dữ liệu của hàng triệu giao dịch theo tháng, bạn muốn thao tác từng dòng hay gửi một yêu cầu cho cơ sở dữ liệu? Vì sao?
2. SQL là tên của một phần mềm, một cơ sở dữ liệu hay một ngôn ngữ?
3. Vì sao dữ liệu lại được lưu trong nhiều bảng có liên hệ với nhau?

## 5. Kiến thức cốt lõi

### 5.1. SQL và cơ sở dữ liệu quan hệ
**SQL** là viết tắt của **Structured Query Language** (ngôn ngữ truy vấn có cấu trúc). Đây là ngôn ngữ để giao tiếp với cơ sở dữ liệu, chẳng hạn yêu cầu lấy ra các dòng đáp ứng điều kiện hoặc tổng hợp dữ liệu. SQL không phải tên của một cơ sở dữ liệu cụ thể.

Trong **relational database** (cơ sở dữ liệu quan hệ), dữ liệu được lưu ở nhiều bảng. Mỗi bảng thường mô tả một loại đối tượng, chẳng hạn khách hàng hoặc đơn hàng. Các bảng có thể được liên kết bằng những trường chung, nhờ đó người dùng có thể xem các dữ liệu liên quan cùng nhau.

### 5.2. SQL giúp công việc phân tích ra sao?
Nhà phân tích dữ liệu giúp tổ chức hiểu và tận dụng dữ liệu. Nhu cầu này xuất hiện trong nhiều lĩnh vực, gồm chăm sóc sức khỏe, quảng cáo, thương mại điện tử và giải trí. SQL là kỹ năng cơ bản vì nó cho phép đặt yêu cầu trực tiếp lên cơ sở dữ liệu thay vì đọc và xử lý từng dòng bằng tay.

SQL có thể giúp truy vấn tập dữ liệu lớn nhanh chóng, nhưng tốc độ thực tế phụ thuộc vào hệ thống, cách dữ liệu được tổ chức và truy vấn được viết. Khi dữ liệu tăng và công nghệ xử lý mạnh hơn, khả năng tìm thông tin chính xác và kịp thời càng quan trọng đối với tổ chức và người làm phân tích.

### 5.3. Công ty quảng cáo và nhu cầu báo cáo
Giả sử một công ty quảng cáo nhận tiền từ khách hàng để quảng bá thương hiệu của họ trên các nền tảng quảng cáo, trong đó có những nền tảng sử dụng sản phẩm của Google. Công ty hỗ trợ khách hàng cách dùng nền tảng hiệu quả, tư vấn chiến lược và lập báo cáo định kỳ.

Việc chuẩn bị báo cáo cho từng khách hàng có thể tốn thời gian. Một nhà phân tích hoặc thành viên hỗ trợ sản phẩm có thể giúp đội ngũ tạo báo cáo dễ dàng hơn bằng cách truy vấn dữ liệu cần thiết. SQL giúp lấy đúng phần dữ liệu để trả lời câu hỏi của khách hàng; con người vẫn cần hiểu câu hỏi, xác định chỉ số phù hợp và giải thích kết quả.

### 5.4. Các mốc lịch sử chính
Năm 1970, Edgar F. Codd phát triển lý thuyết về cơ sở dữ liệu quan hệ. Từ ý tưởng này, dữ liệu được tổ chức thành các bảng có thể liên kết, thay vì xem mỗi tập dữ liệu như một danh sách rời rạc.

IBM sử dụng hệ thống quản lý cơ sở dữ liệu quan hệ System R. Các nhà khoa học máy tính của IBM phát triển ngôn ngữ truy vấn cho System R; khi gặp khó khăn với cách tiếp cận ban đầu, họ chuyển sang SQL. Năm 1979, SQL được phát hành công khai và được phát âm là “S-Q-L”. Năm 1986, SQL trở thành ngôn ngữ chuẩn để giao tiếp với cơ sở dữ liệu quan hệ. SQL vẫn là chuẩn được sử dụng rộng rãi hiện nay.

| Mốc | Ý nghĩa |
|---|---|
| 1970 | Edgar F. Codd phát triển lý thuyết cơ sở dữ liệu quan hệ. |
| System R | IBM sử dụng hệ thống quản lý cơ sở dữ liệu quan hệ; nhóm phát triển chuyển sang SQL. |
| 1979 | SQL được phát hành công khai; cách phát âm được nêu là “S-Q-L”. |
| 1986 | SQL trở thành ngôn ngữ chuẩn để giao tiếp với cơ sở dữ liệu quan hệ. |

### 5.5. SQL và bảng tính khi dữ liệu lớn
Bảng tính thuận tiện để xem, nhập và phân tích những tập dữ liệu vừa phải. Với lượng dữ liệu rất lớn, việc xử lý trực tiếp trong bảng tính có thể chậm hoặc khó quản lý. SQL cho phép gửi yêu cầu đến hệ thống lưu trữ để xử lý dữ liệu, nên thường phù hợp hơn khi cần làm việc với quy mô lớn.

Tài liệu khóa học đưa ví dụ một tập dữ liệu có tên của 8 tỷ người trên thế giới: SQL có thể xử lý tập dữ liệu này nhanh chóng, trong khi một người đọc từng tên sẽ mất tới 101 năm. Đây là phép so sánh minh họa trong tài liệu khóa học, không phải cam kết rằng mọi truy vấn SQL đều chạy tức thì.

## 6. Giải thích chi tiết

Kỹ năng SQL đem lại lợi thế nghề nghiệp vì nhiều tổ chức cần người có thể truy xuất và hiểu dữ liệu. Trước đây, biết SQL có thể giúp ứng viên nổi bật do ít người sở hữu kỹ năng này. Hiện nay SQL phổ biến hơn, nhưng nhà tuyển dụng vẫn ưu tiên kỹ năng này ở các vị trí phân tích dữ liệu. Biết SQL không tự động bảo đảm có việc làm; giá trị của nó nằm ở khả năng dùng dữ liệu để giải quyết câu hỏi thực tế.

SQL cũng hỗ trợ khả năng tái lập công việc. Thay vì lặp lại nhiều thao tác thủ công, người phân tích có thể lưu một truy vấn và chạy lại khi dữ liệu mới được cập nhật. Tuy nhiên, truy vấn nhanh mà sai điều kiện vẫn tạo ra kết quả sai. Cần hiểu bảng, trường dữ liệu, phạm vi thời gian và ý nghĩa của chỉ số trước khi kết luận.

> [!TIP] Chọn công cụ
> Dùng bảng tính khi cần kiểm tra nhanh một tập nhỏ, chia sẻ bảng đơn giản hoặc nhập liệu. Cân nhắc SQL khi dữ liệu lớn, nằm trong cơ sở dữ liệu, hoặc cần lặp lại các bước lọc và tổng hợp.

> [!WARNING] Đừng tuyệt đối hóa tốc độ
> SQL có thể xử lý lượng dữ liệu lớn rất hiệu quả, nhưng kết quả phụ thuộc vào cơ sở dữ liệu, tài nguyên hệ thống, thiết kế dữ liệu và truy vấn. Hãy kiểm tra kết quả và thời gian thực tế thay vì mặc định mọi truy vấn đều tức thì.

> [!NOTE] Mốc lịch sử
> Năm 1979 là mốc SQL được phát hành công khai trong phần lịch sử đang học; năm 1986 là mốc trở thành ngôn ngữ chuẩn cho giao tiếp với cơ sở dữ liệu quan hệ.

## 7. Ví dụ minh họa
Giả sử công ty quảng cáo cần báo cáo định kỳ cho một khách hàng. Dữ liệu chiến dịch, ngày chạy và kết quả quảng cáo được lưu trong các bảng khác nhau.

1. **Xác định câu hỏi:** Khách hàng muốn biết hiệu quả chiến dịch trong kỳ báo cáo. Câu hỏi rõ giúp tránh lấy dữ liệu không liên quan.
2. **Xác định dữ liệu:** Nhóm tìm bảng có thông tin chiến dịch và bảng có kết quả theo thời gian. Đây là bước hiểu cách các bảng quan hệ với nhau.
3. **Chọn cách xử lý:** Nếu dữ liệu nằm trong cơ sở dữ liệu và có nhiều dòng, dùng SQL để yêu cầu hệ thống lấy dữ liệu đúng kỳ. Nếu chỉ có một bảng nhỏ đã xuất ra, bảng tính có thể đủ.
4. **Kiểm tra kết quả:** Đối chiếu thời gian, chiến dịch và số dòng với phạm vi yêu cầu. Tốc độ truy vấn không thay thế bước kiểm tra tính đúng đắn.
5. **Tạo báo cáo:** Đưa kết quả đã kiểm tra vào báo cáo khách hàng. Nhà phân tích giải thích ý nghĩa và giới hạn của số liệu.

## 8. Thực hành
Một tổ chức chăm sóc sức khỏe có dữ liệu lịch hẹn lưu trong cơ sở dữ liệu. Nhóm cần lập báo cáo định kỳ, và dữ liệu có thể tăng theo thời gian. Hãy tự trả lời: SQL là gì, vì sao SQL có thể phù hợp, và cần kiểm tra điều gì trước khi báo cáo kết quả?

- [ ] Nêu SQL là ngôn ngữ gì.
- [ ] So sánh ngắn việc dùng SQL với thao tác bảng tính trong tình huống dữ liệu lớn.
- [ ] Nêu ít nhất hai điều cần kiểm tra để tránh báo cáo sai.
- [ ] Nhắc lại một mốc lịch sử của SQL.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

SQL là ngôn ngữ truy vấn có cấu trúc dùng để giao tiếp với cơ sở dữ liệu. Khi dữ liệu lịch hẹn lớn và nằm trong cơ sở dữ liệu, SQL có thể lọc và lấy dữ liệu phù hợp hiệu quả hơn thao tác thủ công trong bảng tính. Trước khi báo cáo, cần kiểm tra kỳ thời gian, trường dữ liệu và việc dữ liệu được lấy đủ, đúng phạm vi. Một mốc lịch sử là năm 1986, khi SQL trở thành ngôn ngữ chuẩn để giao tiếp với cơ sở dữ liệu quan hệ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm SQL với cơ sở dữ liệu** — SQL là ngôn ngữ dùng để gửi yêu cầu; cơ sở dữ liệu là nơi tổ chức và lưu dữ liệu.
- **Nhầm tốc độ với độ chính xác** — truy vấn chạy nhanh vẫn có thể sai nếu chọn nhầm bảng, điều kiện hoặc khoảng thời gian.
- **Nhầm SQL thay thế hoàn toàn bảng tính** — bảng tính vẫn hữu ích cho dữ liệu nhỏ và thao tác trực quan; công cụ phù hợp tùy quy mô và nhiệm vụ.
- **Nhầm biết SQL là đủ để phân tích** — cần thêm khả năng đặt câu hỏi, hiểu dữ liệu, kiểm tra kết quả và giải thích phát hiện.

## 10. Giải thích bằng lời của bạn
1. SQL là gì? Hãy giải thích mà không dùng định nghĩa thuộc lòng.
2. Cơ sở dữ liệu quan hệ tổ chức dữ liệu như thế nào?
3. Vì sao công ty quảng cáo có thể dùng SQL để hỗ trợ báo cáo khách hàng?
4. Mốc lịch sử nào giúp bạn hiểu SQL đã phát triển thành chuẩn ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

SQL là viết tắt của cụm từ nào?

A. Structured Query Language  
B. System Question Logic  
C. Standard Quantity Listing  
D. Software Query Link  

**Đáp án:** A. **Giải thích:** SQL là viết tắt của Structured Query Language. Các lựa chọn còn lại không phải tên đầy đủ của SQL.

### Câu 2

Vai trò chính của SQL trong làm việc với cơ sở dữ liệu là gì?

A. Thiết kế hình ảnh cho báo cáo  
B. Gửi yêu cầu truy vấn và xử lý dữ liệu  
C. Thay thế mọi hệ thống lưu trữ dữ liệu  
D. Tự quyết định câu hỏi kinh doanh cần trả lời  

**Đáp án:** B. **Giải thích:** SQL là ngôn ngữ để giao tiếp với cơ sở dữ liệu và truy vấn dữ liệu. Nó không tự thay thế hệ thống lưu trữ hay quyết định mục tiêu phân tích.

### Câu 3

Mốc nào gắn với việc SQL trở thành ngôn ngữ chuẩn để giao tiếp với cơ sở dữ liệu quan hệ?

A. 1970  
B. 1979  
C. 1986  
D. 1996  

**Đáp án:** C. **Giải thích:** Năm 1986 là mốc SQL trở thành ngôn ngữ chuẩn. Năm 1970 gắn với lý thuyết cơ sở dữ liệu quan hệ của Edgar F. Codd, còn năm 1979 là lúc SQL được phát hành công khai.

### Câu 4

Trong bối cảnh báo cáo quảng cáo, vì sao SQL có thể giúp tiết kiệm thời gian? (chọn nhiều)

A. Có thể truy vấn trực tiếp dữ liệu trong cơ sở dữ liệu.  
B. Tự động bảo đảm mọi số liệu báo cáo đều đúng.  
C. Có thể lọc dữ liệu theo yêu cầu thay vì đọc từng dòng bằng tay.  
D. Loại bỏ nhu cầu hiểu câu hỏi của khách hàng.  

**Đáp án:** A, C. **Giải thích:** SQL giúp lấy dữ liệu theo yêu cầu và tránh xử lý thủ công từng dòng. B sai vì truy vấn vẫn cần kiểm tra; D sai vì phải hiểu câu hỏi để chọn dữ liệu phù hợp.

### Câu 5

Trong cơ sở dữ liệu quan hệ, dữ liệu thường được tổ chức thành nhiều bảng có thể liên kết với nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các bảng có thể mô tả các loại đối tượng khác nhau và liên hệ qua trường chung. Vì vậy phát biểu là đúng.

### Câu 6

Theo ví dụ trong tài liệu khóa học, người đọc tuần tự tên của 8 tỷ người sẽ mất khoảng bao lâu?

A. 8 ngày  
B. 8 năm  
C. 80 năm  
D. 101 năm  

**Đáp án:** D. **Giải thích:** Ví dụ nêu thời gian 101 năm để một người đọc tập dữ liệu có tên của 8 tỷ người. Đây là phép so sánh minh họa, không phải thời gian đo cho mọi tác vụ.

### Câu 7

Nêu hai lý do một nhà phân tích dữ liệu nên học SQL.

**Đáp án:** SQL giúp truy vấn và xử lý dữ liệu lớn hiệu quả, đồng thời là kỹ năng được nhà tuyển dụng ưu tiên trong nhiều vị trí phân tích. Người làm phân tích vẫn cần kiểm tra dữ liệu và diễn giải kết quả.

## 12. Tóm tắt kiến thức
- SQL là ngôn ngữ truy vấn có cấu trúc để giao tiếp với cơ sở dữ liệu.
- Cơ sở dữ liệu quan hệ tổ chức dữ liệu thành các bảng có thể liên kết.
- SQL hỗ trợ phân tích dữ liệu lớn và giúp quy trình truy vấn có thể lặp lại.
- Kỹ năng SQL hữu ích trong nhiều ngành và vẫn được nhà tuyển dụng ưu tiên.
- Các mốc chính gồm lý thuyết của Edgar F. Codd năm 1970, SQL công khai năm 1979 và chuẩn hóa năm 1986.
- Tốc độ xử lý không thay cho việc kiểm tra tính đúng đắn và ý nghĩa của kết quả.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [SQL so với bảng tính và các phương ngữ SQL](./02-sql-so-voi-bang-tinh-va-cac-phuong-ngu-sql.md) để so sánh cách chọn công cụ và nhận biết các biến thể SQL.
