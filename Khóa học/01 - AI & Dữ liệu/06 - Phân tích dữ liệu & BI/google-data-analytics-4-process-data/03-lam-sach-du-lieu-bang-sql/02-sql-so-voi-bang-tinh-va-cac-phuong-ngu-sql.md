---
id: "gda-process--19"
title: "SQL so với bảng tính và các phương ngữ SQL"
description: "So sánh khi nào nên dùng bảng tính hay SQL, và giải thích cách SQL chuẩn giúp thích nghi với các phương ngữ cơ sở dữ liệu."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sql", "bang-tinh"]
objectives:
  - "So sánh điểm chung và khác biệt giữa bảng tính với SQL."
  - "Giải thích vì sao SQL phù hợp với dữ liệu lớn và làm việc nhóm."
  - "Mô tả phương ngữ SQL và vai trò của SQL chuẩn."
  - "Chọn cách tiếp cận phù hợp cho một tình huống phân tích dữ liệu."
prerequisites:
  - "SQL là gì, vì sao phân tích viên cần SQL và lịch sử phát triển"
assessment: true
---

# SQL so với bảng tính và các phương ngữ SQL
> [!SUMMARY] Tóm tắt nhanh
> Bảng tính và SQL có thể thực hiện nhiều thao tác tương tự, nhưng phù hợp với quy mô và cách tổ chức dữ liệu khác nhau. Nắm được điểm mạnh của từng cách và sự khác biệt giữa các phương ngữ SQL giúp bạn chọn công cụ hợp lý, đồng thời dễ chuyển sang hệ quản trị cơ sở dữ liệu mới.

## 1. Tổng quan
Trong công việc phân tích, dữ liệu có thể chỉ là một bảng nhỏ hoặc trải trên nhiều bảng trong cơ sở dữ liệu lớn. Bảng tính thuận tiện cho dữ liệu nhỏ, thao tác trực quan và làm việc cá nhân; SQL cho phép truy vấn dữ liệu trong cơ sở dữ liệu, kể cả khi dữ liệu rất lớn và phân tán. Hai cách làm có nhiều điểm chung như tính toán, công thức và kết hợp dữ liệu, nhưng không có nghĩa là thay thế cho nhau trong mọi tình huống. Bài này nối phần giới thiệu về SQL với bài kế tiếp về các câu lệnh SQL cơ bản.

## 2. Mục tiêu học tập
- [ ] So sánh điểm chung và khác biệt giữa bảng tính với SQL.
- [ ] Giải thích vì sao SQL phù hợp với dữ liệu lớn và làm việc nhóm.
- [ ] Mô tả phương ngữ SQL và vai trò của SQL chuẩn.
- [ ] Chọn cách tiếp cận phù hợp cho một tình huống phân tích dữ liệu.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [SQL là gì, vì sao phân tích viên cần SQL và lịch sử phát triển](./01-sql-la-gi-va-lich-su-phat-trien.md). Hãy nhớ rằng SQL là ngôn ngữ dùng để giao tiếp với cơ sở dữ liệu; còn bảng tính là môi trường làm việc có ô, hàng, cột và các chức năng tích hợp. Cả hai đều có thể giúp biến đổi dữ liệu, nhưng cách chúng lưu trữ và truy cập dữ liệu khác nhau.

## 4. Thử đoán trước
1. Nếu cần đếm số bệnh nhân theo một chẩn đoán trong hàng triệu lượt khám, cách nào có thể truy vấn dữ liệu trực tiếp từ nhiều bảng?
2. SQL là một phần mềm cơ sở dữ liệu hay là ngôn ngữ để làm việc với phần mềm đó?
3. Nếu chuyển từ một hệ quản trị cơ sở dữ liệu sang hệ khác, kiến thức SQL nào giúp bạn thích nghi nhanh hơn?

## 5. Kiến thức cốt lõi

### 5.1. Điểm chung giữa bảng tính và SQL
Bảng tính và SQL có thể tạo ra kết quả tương tự trong nhiều tác vụ. Chẳng hạn, bạn có thể thực hiện phép toán, dùng công thức hoặc kết nối dữ liệu. Một số mục tiêu làm sạch đã thực hiện trong bảng tính cũng có thể giải quyết bằng truy vấn SQL. Khác nhau chủ yếu ở cách thức thao tác và nơi dữ liệu được lưu.

### 5.2. Chọn công cụ theo quy mô và cách làm việc
**Bảng tính** (spreadsheet) là tài liệu dạng lưới được tạo bằng chương trình như Excel hoặc Google Sheets. Nó có các chức năng tích hợp sẵn để xử lý dữ liệu, trong đó có những tiện ích như kiểm tra chính tả. Nếu dữ liệu nằm trong một bảng tính nhỏ, bạn có thể làm sạch và phân tích trực tiếp. Bảng tính thường tiện khi làm việc độc lập và với dữ liệu cục bộ mà bạn đã nhập vào.

**SQL** (Structured Query Language, ngôn ngữ truy vấn có cấu trúc) là ngôn ngữ dùng để tương tác với cơ sở dữ liệu như Oracle, MySQL hoặc Microsoft SQL Server. SQL không phải bản thân một công cụ hay sản phẩm cơ sở dữ liệu. Bạn viết truy vấn để hệ thống cơ sở dữ liệu lấy hoặc xử lý dữ liệu.

Theo tài liệu khóa học của Google, SQL thuận tiện hơn với dữ liệu lớn, từ hơn một triệu dòng đến hàng triệu hoặc hàng tỉ dòng, và với nhiều tệp hoặc bảng liên quan. Đây là mô tả định hướng chứ không phải ngưỡng cứng: hiệu năng thực tế còn tùy cấu hình, thiết kế dữ liệu và thao tác cần làm. SQL được công nhận rộng rãi trong cộng đồng phân tích dữ liệu và có thể làm việc với nhiều chương trình cơ sở dữ liệu.

| Tiêu chí | Bảng tính | SQL |
|---|---|---|
| Nơi làm việc | Tài liệu dạng lưới, thường là dữ liệu cục bộ đã nhập | Truy vấn dữ liệu trong cơ sở dữ liệu |
| Quy mô phù hợp | Bảng nhỏ, thao tác trực quan | Dữ liệu lớn, nhiều bảng hoặc nguồn liên quan |
| Làm việc nhóm | Chia sẻ tệp và phối hợp trên tài liệu | Nhiều nhà phân tích có thể truy vấn cơ sở dữ liệu chung |
| Điểm tiện lợi | Chức năng tích hợp sẵn, ví dụ kiểm tra chính tả | Truy cập dữ liệu từ các bảng, nguồn phân tán trong cơ sở dữ liệu |
| Theo dõi thao tác | Thường dựa vào tệp và cách nhóm quản lý | Truy vấn có thể được lưu để theo dõi và quản lý thay đổi |

### 5.3. Vì sao SQL được ưa chuộng
SQL được công nhận rộng rãi, có thể dùng trên nhiều hệ quản trị cơ sở dữ liệu và xử lý dữ liệu lớn hiệu quả. Thay vì nhập thủ công nhiều bảng vào một tệp, người phân tích có thể truy xuất dữ liệu trực tiếp từ cơ sở dữ liệu. Truy vấn đã lưu cũng giúp nhóm biết những thao tác nào đã được thực hiện, xem lại và điều chỉnh khi cần.

### 5.4. Phương ngữ SQL và SQL chuẩn
**Phương ngữ SQL** (SQL dialect) là biến thể cú pháp hoặc khả năng SQL gắn với một sản phẩm hay hệ quản trị cơ sở dữ liệu cụ thể. Oracle, MySQL và Microsoft SQL Server có thể có những cách viết riêng. Vì thế, khi tổ chức đổi sản phẩm cơ sở dữ liệu, một số truy vấn có thể cần sửa.

**SQL chuẩn** (standard SQL) là tập hợp cú pháp chung được chuẩn hóa để có thể dùng trên nhiều hệ quản trị cơ sở dữ liệu. Đây là nền tảng mà nhiều người phân tích bắt đầu học. Khi chuyển sang phương ngữ khác, thường có thể giữ kiến thức và cấu trúc cốt lõi, rồi điều chỉnh một số cú pháp nhỏ. Mức độ tương thích tùy hệ thống và tính năng; không nên mặc định mọi truy vấn đều chạy nguyên trạng ở mọi nơi.

### 5.5. Quy trình chọn cách tiếp cận
```mermaid
flowchart TD
    A["Xác định quy mô và nơi lưu dữ liệu"] --> B["Bảng nhỏ, cục bộ"]
    A --> C["Nhiều bảng hoặc dữ liệu lớn"]
    B --> D["Cân nhắc bảng tính"]
    C --> E["Truy vấn bằng SQL"]
    E --> F["Kiểm tra phương ngữ hệ thống"]
    F --> G["Điều chỉnh cú pháp nếu cần"]
```

## 6. Giải thích chi tiết

### 6.1. Tình huống dữ liệu bệnh viện
Giả sử một bệnh viện cần phân tích tên, ngày sinh, địa chỉ bệnh nhân, thông tin bảo hiểm và lịch sử thăm khám. Các dữ liệu này có thể nằm ở nhiều nơi, trong hàng trăm bảng liên quan và chứa hàng triệu dòng. Nhập từng phần thủ công vào bảng tính vừa tốn công vừa dễ phát sinh lỗi. SQL có thể truy xuất thông tin cần thiết trực tiếp từ các nguồn trong cơ sở dữ liệu.

Nếu câu hỏi là “Trong ngày này có bao nhiêu lượt khám ghi nhận một chẩn đoán cụ thể?”, bảng tính có thể dùng hàm `COUNTIF` trên dữ liệu đã đưa vào tệp. Trong SQL, có thể dùng `COUNT` cùng với `WHERE` để đếm số dòng khớp điều kiện ngay trong cơ sở dữ liệu. Lợi thế của SQL ở đây là xử lý tập dữ liệu lớn và phức tạp mà không cần gom mọi thứ bằng tay vào một bảng tính.

> [!TIP] Chọn theo công việc
> Hãy xét nơi dữ liệu đang nằm, quy mô, số bảng liên quan và số người cần phối hợp. Bảng nhỏ, tự quản lý thường thuận tiện trong bảng tính; dữ liệu lớn hoặc cần truy vấn từ cơ sở dữ liệu chung thường phù hợp với SQL.

### 6.2. Cộng tác và khả năng tái sử dụng
Khi nhiều nhà phân tích làm việc với một cơ sở dữ liệu chung, mỗi người có thể truy vấn cùng dữ liệu thay vì giữ các bản sao cục bộ riêng. Truy vấn có thể được lưu và xem lại, giúp nhóm theo dõi thay đổi trong logic xử lý. Điều này thuận tiện hơn cho việc phối hợp và tái sử dụng quy trình. Tuy vậy, câu truy vấn chỉ giúp theo dõi khi nhóm có cách lưu trữ, đặt tên và quản lý phiên bản rõ ràng.

SQL cũng giúp lấy dữ liệu từ các nguồn phân tán trong cơ sở dữ liệu. Bảng tính chủ yếu làm việc với nội dung đã có trong tệp, nên cần nhập hoặc kết nối dữ liệu trước. Khả năng lấy từ nhiều bảng là lợi thế lớn, nhưng người phân tích vẫn phải hiểu ý nghĩa của các trường và quan hệ giữa các bảng để tránh kết quả sai.

> [!WARNING] Không có ngưỡng tuyệt đối
> “Hơn một triệu dòng” là dấu mốc tham khảo trong tài liệu khóa học của Google, không phải quy luật rằng bảng tính luôn thất bại từ mốc đó. Kích thước, cấu hình máy, cấu trúc tệp và độ phức tạp của phép xử lý đều ảnh hưởng đến lựa chọn.

### 6.3. Khác biệt giữa các phương ngữ
Các phương ngữ tồn tại vì sản phẩm cơ sở dữ liệu cần đáp ứng thiết kế và tính năng riêng. Cùng một ý định truy vấn có thể có cú pháp hoặc hàm khác nhau giữa các hệ thống. Do đó, phương ngữ một nhóm sử dụng có thể đổi khi công ty chuyển sang hệ quản trị khác. Học SQL chuẩn trước giúp bạn nhận ra phần nào là khái niệm cốt lõi và phần nào cần tra cứu, điều chỉnh cho hệ thống cụ thể.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích cần đếm số bệnh nhân có chẩn đoán “cúm” vào một ngày nhất định. Dữ liệu lượt khám nằm trong bảng của cơ sở dữ liệu, còn bảng tính chỉ chứa bản xuất một phần.

1. **Xác định câu hỏi:** cần đếm các dòng lượt khám đáp ứng đồng thời điều kiện chẩn đoán và ngày. Nêu rõ “bệnh nhân” nghĩa là người duy nhất hay lượt khám, vì hai cách đếm có thể cho kết quả khác nhau.
2. **Xem nơi chứa dữ liệu:** nếu bảng tính có đủ dữ liệu và quy mô nhỏ, `COUNTIF` có thể đáp ứng. Nếu dữ liệu lớn, nhiều bảng hoặc cần dữ liệu mới nhất trong cơ sở dữ liệu, truy vấn SQL phù hợp hơn.
3. **Lọc và đếm:** SQL có thể dùng `WHERE` để giữ các dòng thỏa điều kiện, rồi `COUNT` để đếm. Trước khi chạy, cần xác định đúng cột ngày, cột chẩn đoán và cách mã hóa chẩn đoán.
4. **Kiểm tra khả năng tương thích:** viết theo SQL chuẩn khi có thể, rồi chỉnh cú pháp nếu hệ quản trị đang dùng yêu cầu phương ngữ riêng. Lưu truy vấn để nhóm có thể xem và tái sử dụng.

Lý do chọn SQL trong tình huống này không chỉ là số dòng. Dữ liệu ở nhiều bảng, cần truy xuất trực tiếp và có thể được cả nhóm sử dụng. Với một tệp nhỏ, cục bộ, bảng tính vẫn có thể là cách nhanh, dễ kiểm tra bằng mắt.

## 8. Thực hành
Một nhóm cửa hàng có tệp bảng tính nhỏ gồm mã cửa hàng, ngày bán và doanh thu. Họ cũng có cơ sở dữ liệu chứa hàng triệu giao dịch chia thành nhiều bảng và ba nhà phân tích cần cùng truy vấn. Hãy chọn cách tiếp cận cho từng trường hợp, nêu lý do, rồi giải thích vai trò của SQL chuẩn nếu nhóm chuyển hệ quản trị.

- [ ] Nêu trường hợp phù hợp với bảng tính.
- [ ] Nêu trường hợp phù hợp với SQL.
- [ ] Đưa ra ít nhất hai lý do dựa trên quy mô, nơi lưu dữ liệu hoặc cộng tác.
- [ ] Giải thích phần nào có thể cần điều chỉnh khi đổi hệ quản trị.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tệp nhỏ, cục bộ có thể được xử lý trong bảng tính vì người dùng thao tác trực tiếp và dữ liệu không phức tạp. Cơ sở dữ liệu nhiều bảng, hàng triệu giao dịch và nhiều nhà phân tích cùng làm việc phù hợp hơn với SQL: mọi người có thể truy vấn dữ liệu chung và lưu truy vấn để theo dõi, tái sử dụng. SQL chuẩn cung cấp kiến thức nền tảng; khi đổi hệ quản trị, nhóm kiểm tra và sửa những cú pháp đặc thù của phương ngữ mới.

</details>

## 9. Những lỗi thường gặp
- **Nhầm SQL với một chương trình cơ sở dữ liệu** — SQL là ngôn ngữ; Oracle, MySQL và Microsoft SQL Server là các sản phẩm/hệ quản trị có thể giao tiếp bằng SQL.
- **Nhầm bảng tính và SQL là hai cách hoàn toàn khác nhau** — cả hai có thể tính toán, dùng công thức hoặc kết hợp dữ liệu; điểm khác là cách truy cập, quy mô và môi trường làm việc.
- **Nhầm “hơn một triệu dòng” là ranh giới cứng** — đó là dấu mốc tham khảo; hãy xét cấu hình và độ phức tạp thực tế.
- **Nhầm SQL chuẩn bảo đảm mọi truy vấn chạy ở mọi hệ thống** — nền tảng chung giúp chuyển đổi dễ hơn, nhưng cú pháp và tính năng đặc thù vẫn có thể cần sửa.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích SQL là gì và khác với một hệ quản trị cơ sở dữ liệu như thế nào.
2. Nêu một tình huống bạn sẽ chọn bảng tính và một tình huống bạn sẽ chọn SQL.
3. Vì sao SQL hữu ích khi nhiều người cùng phân tích dữ liệu từ cơ sở dữ liệu chung?
4. Phương ngữ SQL là gì, và SQL chuẩn giúp gì khi chuyển hệ thống?

## 11. Câu hỏi ôn tập

### Câu 1

SQL là gì trong mối quan hệ với Oracle, MySQL hoặc Microsoft SQL Server?

A. Một ngôn ngữ để tương tác với cơ sở dữ liệu  
B. Một định dạng tệp bảng tính  
C. Một loại biểu đồ phân tích  
D. Một hệ điều hành dành cho máy chủ  

**Đáp án:** A. **Giải thích:** SQL là ngôn ngữ dùng để truy vấn và xử lý dữ liệu trong cơ sở dữ liệu. Oracle, MySQL và Microsoft SQL Server là các sản phẩm/hệ quản trị; chúng không phải định dạng bảng tính, biểu đồ hay hệ điều hành.

### Câu 2

Nhóm nào mô tả đúng các điểm chung của bảng tính và SQL?

A. Cả hai chỉ làm việc với dữ liệu cục bộ đã nhập bằng tay  
B. Cả hai có thể hỗ trợ tính toán, công thức và kết nối dữ liệu  
C. Cả hai đều là tên của hệ quản trị cơ sở dữ liệu  
D. Cả hai đều có cùng giao diện dạng lưới ô  

**Đáp án:** B. **Giải thích:** Bảng tính và SQL có thể đạt kết quả tương tự qua phép toán, công thức và kết nối dữ liệu. SQL không bắt buộc dữ liệu cục bộ hay giao diện lưới; bảng tính không phải hệ quản trị cơ sở dữ liệu.

### Câu 3

Một bảng dữ liệu nhỏ nằm trong tệp mà một người đang phân tích độc lập. Lựa chọn nào thường thuận tiện?

A. Chuyển toàn bộ dữ liệu sang hệ thống bệnh viện  
B. Tạo thêm hàng trăm bảng liên quan  
C. Dùng bảng tính với chức năng tích hợp sẵn  
D. Thay đổi hệ quản trị cơ sở dữ liệu của tổ chức  

**Đáp án:** C. **Giải thích:** Bảng tính phù hợp với bảng nhỏ, cục bộ và thao tác độc lập. Các lựa chọn khác không giải quyết nhu cầu đã nêu và thêm độ phức tạp không cần thiết.

### Câu 4

Vì sao SQL thường hữu ích khi nhóm cần phân tích dữ liệu rất lớn ở nhiều bảng? (chọn nhiều)

A. Có thể truy xuất dữ liệu trực tiếp từ các nguồn trong cơ sở dữ liệu  
B. Luôn loại bỏ mọi lỗi dữ liệu mà không cần kiểm tra  
C. Nhiều nhà phân tích có thể làm việc với cơ sở dữ liệu chung  
D. Truy vấn có thể được lưu để theo dõi và tái sử dụng  

**Đáp án:** A, C, D. **Giải thích:** SQL hỗ trợ truy vấn trực tiếp, cộng tác trên dữ liệu chung và lưu các thay đổi trong truy vấn để quản lý. SQL không tự bảo đảm dữ liệu sạch hoặc loại bỏ mọi lỗi.

### Câu 5

Theo tài liệu khóa học của Google, “hơn một triệu dòng” là ngưỡng tuyệt đối mà bảng tính không thể xử lý.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mốc hơn một triệu dòng được nêu như hướng dẫn về lúc SQL dễ dàng, nhanh chóng và tái sử dụng hơn; đó không phải ranh giới cứng áp dụng cho mọi máy, tệp và tác vụ.

### Câu 6

Một công ty đổi hệ quản trị cơ sở dữ liệu. SQL chuẩn giúp ích thế nào?

A. Tự chuyển tất cả dữ liệu sang định dạng bảng tính  
B. Giữ nguyên mọi câu truy vấn, không cần kiểm tra  
C. Xóa nhu cầu hiểu các bảng và trường dữ liệu  
D. Cung cấp nền tảng chung để chỉ cần điều chỉnh một số cú pháp khi cần  

**Đáp án:** D. **Giải thích:** SQL chuẩn là nền tảng chung giúp thích nghi với phương ngữ khác và thường chỉ cần điều chỉnh một số cú pháp. Việc chuyển hệ thống vẫn có thể đòi hỏi kiểm tra; SQL chuẩn không tự di chuyển dữ liệu hay thay thế hiểu biết về cấu trúc dữ liệu.

### Câu 7

Giải thích ngắn gọn sự khác nhau giữa phương ngữ SQL và SQL chuẩn.

**Đáp án:** Phương ngữ SQL là biến thể gắn với một sản phẩm hoặc hệ quản trị cụ thể. SQL chuẩn là nền tảng cú pháp chung cho nhiều hệ thống, giúp người học thích nghi và điều chỉnh một số cú pháp khi chuyển đổi.

## 12. Tóm tắt kiến thức
- Bảng tính và SQL đều có thể hỗ trợ tính toán, công thức, kết nối và làm sạch dữ liệu.
- Bảng tính thuận tiện cho bảng nhỏ, dữ liệu cục bộ và thao tác độc lập; SQL phù hợp với dữ liệu lớn, nhiều bảng và cơ sở dữ liệu dùng chung.
- SQL là ngôn ngữ tương tác với cơ sở dữ liệu, không phải tên của một sản phẩm cơ sở dữ liệu.
- SQL cho phép truy vấn từ nhiều nguồn trong cơ sở dữ liệu; truy vấn lưu lại hỗ trợ theo dõi và cộng tác.
- Phương ngữ có thể khác theo sản phẩm và thay đổi khi tổ chức chuyển hệ thống; SQL chuẩn là nền tảng để thích nghi.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Truy vấn SQL cơ bản: SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE](./03-truy-van-sql-co-ban.md) để bắt đầu đọc và viết các câu lệnh dùng để xem, thêm, cập nhật và quản lý dữ liệu.
