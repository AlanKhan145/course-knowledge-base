---
id: "gda-prepare--01"
title: "Chuẩn bị dữ liệu là gì và các công đoạn chuẩn bị"
description: "Giải thích mục đích chuẩn bị dữ liệu và vận dụng các bước đầu để chọn, tổ chức, đánh giá và bảo vệ dữ liệu."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "chuan-bi-du-lieu", "chat-luong-du-lieu"]
objectives:
  - "Giải thích khái niệm và mục đích của chuẩn bị dữ liệu."
  - "Liệt kê các công đoạn chuẩn bị dữ liệu và mô tả kết quả cần đạt ở mỗi công đoạn."
  - "Phân biệt vai trò của cơ sở dữ liệu, bảng tính và các biện pháp bảo vệ dữ liệu."
  - "Vận dụng quy trình chuẩn bị để đánh giá một bộ dữ liệu đơn giản."
prerequisites:
  - "Khuyến nghị đã học Khóa 1 và Khóa 2 hoặc biết sáu bước Ask–Act, đặt câu hỏi"
assessment: true
---

# Chuẩn bị dữ liệu là gì và các công đoạn chuẩn bị

> [!SUMMARY] Tóm tắt nhanh
> Chuẩn bị dữ liệu giúp biến dữ liệu từ nhiều nguồn thành tài nguyên phù hợp, dễ truy cập và an toàn trước khi phân tích. Làm tốt bước này giúp kết quả phân tích có cơ sở hơn và hỗ trợ quyết định tốt hơn.

## 1. Tổng quan

Trong phân tích dữ liệu, ta không thể bắt đầu chỉ bằng việc mở một bảng và tính toán. Trước tiên cần biết dữ liệu đến từ đâu, có dạng gì, có phù hợp với câu hỏi cần trả lời không và có thể tin cậy đến mức nào. Công việc thu thập, xử lý và tổ chức dữ liệu trước khi phân tích hoặc mô hình hóa được gọi là chuẩn bị dữ liệu. Đây là bài mở đầu của Module 1, đặt nền tảng cho các bài sau về nguồn dữ liệu, định dạng, cấu trúc và cách thu thập.

## 2. Mục tiêu học tập

- [ ] Giải thích khái niệm và mục đích của chuẩn bị dữ liệu.
- [ ] Liệt kê các công đoạn chuẩn bị dữ liệu và mô tả kết quả cần đạt ở mỗi công đoạn.
- [ ] Phân biệt vai trò của cơ sở dữ liệu, bảng tính và các biện pháp bảo vệ dữ liệu.
- [ ] Vận dụng quy trình chuẩn bị để đánh giá một bộ dữ liệu đơn giản.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu khóa nên không có bài trước để liên kết. Nên có kiến thức từ Khóa 1 và Khóa 2 của chứng chỉ, đặc biệt là sáu bước Ask–Act và cách đặt câu hỏi phân tích. Tuy vậy, bài này nhắc lại đủ ý để bạn có thể học độc lập. Hãy nhớ rằng câu hỏi kinh doanh xác định loại thông tin cần có; dữ liệu chỉ hữu ích khi liên quan đến câu hỏi đó.

## 4. Thử đoán trước

1. Vì sao không nên phân tích ngay dữ liệu vừa tải về?
2. Nếu bảng dữ liệu có nhiều hàng nhưng không biết chúng được thu thập thế nào, ta cần tìm hiểu điều gì?
3. Tổ chức và bảo vệ dữ liệu có ảnh hưởng gì đến khả năng sử dụng dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Khái niệm và mục đích

**data preparation** (chuẩn bị dữ liệu) là quá trình thu thập, xử lý và tổ chức dữ liệu trước khi dùng cho phân tích hoặc mô hình hóa. Mục đích là bảo đảm dữ liệu có chất lượng cao, phù hợp với nhu cầu và sẵn sàng cho ứng dụng phân tích. “Sẵn sàng” không có nghĩa là dữ liệu hoàn hảo; nghĩa là những vấn đề và giới hạn quan trọng đã được nhận diện, dữ liệu có thể được sử dụng có trách nhiệm.

### 5.2. Các công đoạn chính

Quy trình thường gồm việc tìm hiểu nguồn, định dạng và cấu trúc; chọn phần dữ liệu phù hợp; đánh giá độ tin cậy; rồi khám phá và làm sạch dữ liệu. Các bước có thể quay lại nhiều lần: phát hiện thiếu dữ liệu có thể khiến ta phải hỏi lại đơn vị cung cấp hoặc chọn nguồn khác.

```mermaid
flowchart LR
 A["Xác định nguồn"] --> B["Khám phá định dạng và cấu trúc"]
 B --> C["Chọn dữ liệu phù hợp"]
 C --> D["Đánh giá độ tin cậy"]
 D --> E["Khám phá và làm sạch"]
 E --> F["Tổ chức, bảo vệ và sử dụng"]
```

### 5.3. Nguồn, định dạng và cấu trúc

Khi xác định nguồn dữ liệu, hãy nghiên cứu nguồn và quy trình thu thập, đồng thời đánh giá phương pháp và công cụ đã dùng để truy xuất dữ liệu. Việc thu thập có thể đến từ nhiều nguồn; công cụ và kỹ thuật phù hợp giúp truy xuất hiệu quả. Tiếp đó, nhận diện định dạng như CSV, JSON hoặc XML và loại nội dung như số, văn bản hay hình ảnh. Hiểu cấu trúc giúp biết dữ liệu được sắp xếp ra sao và cách tiếp cận nó.

### 5.4. Chọn và đánh giá dữ liệu

Chọn dữ liệu dựa trên nhu cầu và mục tiêu kinh doanh. Dữ liệu phù hợp phải hỗ trợ quyết định mà nhóm cần đưa ra. Sau đó, kiểm tra độ tin cậy bằng các phương pháp thích hợp, có thể gồm phương pháp thống kê, và nhận diện thiên lệch có thể làm kết quả lệch khỏi thực tế. Nhiều dữ liệu không tự động đồng nghĩa với nhiều bằng chứng tốt.

### 5.5. Làm sạch và sử dụng dữ liệu

**data cleaning** (làm sạch dữ liệu) là các thao tác phát hiện và xử lý vấn đề như lỗi, thiếu sót hoặc giá trị không nhất quán trước khi phân tích. Sau khi chuẩn bị, dữ liệu được phân tích và diễn giải để hỗ trợ quyết định, đồng thời có thể được tích hợp vào quy trình và hệ thống hiện có. Phân tích và diễn giải cần đi cùng hiểu biết về cách dữ liệu được tạo ra.

### 5.6. Tổ chức, cơ sở dữ liệu và bảo vệ

**database** (cơ sở dữ liệu) là hệ thống lưu trữ và quản lý dữ liệu. Cơ sở dữ liệu cung cấp khả năng truy xuất, cập nhật và quản lý hiệu quả. Bảng tính cũng là một cách quản lý dữ liệu cho nhiều công việc; lựa chọn công cụ phụ thuộc quy mô, cấu trúc và cách sử dụng. Dữ liệu hoạt động tốt hơn khi được tổ chức: cấu trúc rõ giúp truy cập và phân tích thuận tiện, còn hệ thống phân cấp hoặc phân loại có thể cải thiện hiệu suất.

| Công đoạn | Câu hỏi cần trả lời | Kết quả mong muốn |
|---|---|---|
| Xác định nguồn | Ai hoặc hệ thống nào tạo và thu thập dữ liệu? | Biết xuất xứ, quy trình và cách truy xuất |
| Khám phá | Dữ liệu có định dạng, cấu trúc và loại nội dung nào? | Biết cách đọc và xử lý |
| Chọn dữ liệu | Dữ liệu có gắn với nhu cầu và mục tiêu không? | Tập dữ liệu liên quan đến quyết định |
| Đánh giá | Dữ liệu có đáng tin và có thiên lệch không? | Hiểu mức độ tin cậy và giới hạn |
| Làm sạch | Có lỗi, thiếu sót hoặc không nhất quán không? | Dữ liệu sẵn sàng hơn cho phân tích |
| Tổ chức, bảo vệ | Có thể truy cập đúng người và giảm rủi ro không? | Dữ liệu dễ quản lý và an toàn hơn |

## 6. Giải thích chi tiết

Chuẩn bị dữ liệu kết nối câu hỏi phân tích với dữ liệu thực tế. Nếu mục tiêu là cải thiện thời gian giao hàng, dữ liệu doanh thu tổng hợp theo tháng có thể không đủ; cần dữ liệu có thông tin về đơn hàng và thời điểm giao. Nếu không hiểu quy trình thu thập, một con số trống có thể bị hiểu nhầm là không phát sinh, trong khi thực tế là chưa ghi nhận.

Tổ chức dữ liệu không chỉ là đặt tên tệp. Cấu trúc thống nhất giúp người khác tìm, truy xuất và cập nhật đúng phần dữ liệu. Hệ thống phân cấp hoặc phân loại giúp quản lý tập dữ liệu có trật tự hơn. Cơ sở dữ liệu thường cung cấp chức năng truy vấn, cập nhật và quản trị tập trung; bảng tính có thể thuận tiện cho việc xem và thao tác trực tiếp. Cả hai đều cần được tổ chức hợp lý.

> [!TIP] Mẹo
> Trước khi mở công cụ phân tích, viết một câu hỏi: “Quyết định nào cần được hỗ trợ, và dữ liệu nào có thể trả lời câu hỏi đó?” Câu hỏi này giúp tránh thu thập dữ liệu chỉ vì dữ liệu đang sẵn có.

Độ tin cậy cần được xem xét cùng thiên lệch. Một phép kiểm tra thống kê có thể giúp phát hiện phân bố bất thường hoặc giá trị không hợp lý, nhưng không thể tự chứng minh rằng cách lấy dữ liệu công bằng hay đầy đủ. Cần hiểu cả phương pháp thu thập lẫn những nhóm hoặc trường hợp có thể bị bỏ sót.

> [!WARNING] Cảnh báo
> “Sạch” không đồng nghĩa với “đúng”. Một bảng không có ô trống vẫn có thể chứa thông tin sai, được thu thập từ nhóm không phù hợp hoặc không đại diện cho câu hỏi cần trả lời.

Bảo vệ dữ liệu là phần của chuẩn bị, nhất là với dữ liệu nhạy cảm. Cần giữ an ninh, bảo mật, áp dụng chính sách phù hợp, hạn chế nguy cơ từ bên ngoài, và cân nhắc mã hóa cùng sao lưu. Mã hóa giúp bảo vệ dữ liệu khi bị truy cập trái phép; sao lưu giúp có bản dự phòng nếu dữ liệu bị mất hoặc hỏng. Biện pháp cụ thể phải phù hợp với mức nhạy cảm và hệ thống sử dụng.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn hiểu vì sao đơn hàng thường giao trễ để quyết định có nên đổi quy trình giao nhận.

1. **Xác định nguồn:** Nhóm tìm dữ liệu từ hệ thống đơn hàng và đơn vị giao nhận. Họ hỏi cách ghi thời điểm đặt, xuất kho và giao thành công. Lý do: cần hiểu các mốc thời gian được tạo ra thế nào.
2. **Khám phá định dạng, cấu trúc:** Họ nhận thấy một tệp CSV có mã đơn, ngày đặt, ngày giao và khu vực; một bảng mô tả khu vực có dạng bảng tính. Lý do: biết mỗi tệp chứa trường gì và có thể ghép nối bằng thông tin nào.
3. **Chọn dữ liệu phù hợp:** Họ chọn các trường ngày đặt, ngày giao, khu vực và mã đơn, vì liên quan trực tiếp tới thời gian giao. Lý do: tránh đưa thông tin không giúp trả lời câu hỏi vào phân tích.
4. **Đánh giá độ tin cậy:** Nhóm kiểm tra liệu ngày giao có được ghi đầy đủ và khu vực nào không được theo dõi. Họ dùng thống kê mô tả để tìm giá trị bất thường, đồng thời hỏi về quy trình thu thập. Lý do: kiểm tra con số và bối cảnh của nó.
5. **Làm sạch:** Họ rà soát ngày bị thiếu, định dạng ngày không thống nhất và mã đơn trùng. Lý do: các lỗi này có thể làm sai thời gian giao hoặc đếm đơn.
6. **Tổ chức và bảo vệ:** Họ lưu dữ liệu trong cấu trúc thư mục dễ tìm, giới hạn quyền truy cập và tạo bản sao lưu theo chính sách. Lý do: dữ liệu cần sẵn dùng cho nhóm nhưng không bị lộ hay mất.
7. **Sử dụng:** Sau khi chuẩn bị, họ phân tích và diễn giải thời gian giao theo khu vực để hỗ trợ quyết định. Kết quả có thể được tích hợp vào quy trình theo dõi vận hành.

## 8. Thực hành

Một nhóm thư viện muốn tìm hiểu vì sao số lượt mượn sách giảm. Họ có tệp CSV về lượt mượn, bảng tính về thể loại sách và một biểu mẫu khảo sát bạn đọc. Hãy lập kế hoạch chuẩn bị dữ liệu trước khi phân tích.

- [ ] Viết câu hỏi cần trả lời và nêu dữ liệu nào có liên quan.
- [ ] Liệt kê thông tin cần tìm hiểu về nguồn và quy trình thu thập.
- [ ] Ghi lại định dạng, cấu trúc và loại dữ liệu trong từng tệp.
- [ ] Nêu ít nhất hai kiểm tra về chất lượng, độ tin cậy hoặc thiên lệch.
- [ ] Mô tả cách tổ chức, bảo vệ và sử dụng dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Đáp án gợi ý:** Câu hỏi có thể là “Lượt mượn giảm ở thể loại hoặc nhóm bạn đọc nào, và giảm từ khi nào?” Tệp lượt mượn và bảng thể loại có thể hỗ trợ phân tích xu hướng; khảo sát có thể bổ sung lý do do bạn đọc tự báo cáo. Cần tìm hiểu ai ghi nhận lượt mượn, khảo sát được gửi cho ai và thời điểm thu thập. Ghi định dạng CSV, bảng tính và cấu trúc cột/hàng; khảo sát có thể chứa văn bản và lựa chọn phân loại. Kiểm tra ngày thiếu, hàng trùng, cách mã hóa thể loại, tỷ lệ phản hồi khảo sát và nhóm bạn đọc không trả lời. Tổ chức tệp có tên, thư mục và cấu trúc dễ truy cập; giới hạn quyền xem thông tin cá nhân, sao lưu và chỉ tích hợp trường cần thiết vào phân tích. Các kết luận từ khảo sát cần được diễn giải thận trọng vì người trả lời có thể khác người không trả lời.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thu thập với chuẩn bị:** Thu thập lấy dữ liệu về; chuẩn bị còn bao gồm xử lý, tổ chức, đánh giá và bảo vệ dữ liệu.
- **Nhầm dữ liệu nhiều với dữ liệu phù hợp:** Tập dữ liệu lớn vẫn có thể không liên quan đến mục tiêu; đối chiếu từng trường với câu hỏi cần trả lời.
- **Nhầm làm sạch với xác minh sự thật:** Làm sạch xử lý lỗi và thiếu sót nhìn thấy được; độ đúng còn phụ thuộc nguồn và quy trình thu thập.
- **Nhầm lưu trữ với tổ chức và bảo vệ:** Có chỗ lưu chưa đủ; cần cấu trúc dễ truy cập, quyền phù hợp và biện pháp như mã hóa, sao lưu.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả chuẩn bị dữ liệu bằng một câu và giải thích mục đích của nó.
2. Hãy kể lại các công đoạn từ xác định nguồn đến làm sạch bằng ví dụ của riêng bạn.
3. Hãy giải thích vì sao dữ liệu sạch vẫn có thể không đáng tin.
4. Hãy nêu cách tổ chức và bảo vệ dữ liệu giúp nhóm phân tích làm việc tốt hơn.

## 11. Câu hỏi ôn tập

### Câu 1

Chuẩn bị dữ liệu là quá trình nào?

A. Chỉ lưu tệp vào một thư mục chung  
B. Thu thập, xử lý và tổ chức dữ liệu trước khi phân tích hoặc mô hình hóa  
C. Chỉ trình bày kết quả phân tích bằng biểu đồ  
D. Chỉ tạo mô hình dự đoán từ dữ liệu có sẵn  

**Đáp án:** B. **Giải thích:** Chuẩn bị gồm thu thập, xử lý và tổ chức dữ liệu trước khi sử dụng. A chỉ là một phần nhỏ của lưu trữ; C và D là các hoạt động khác, không bao quát khâu chuẩn bị.

### Câu 2

Một nhà phân tích cần biết vì sao lượt giao hàng trễ tăng. Hành động nào phù hợp nhất khi bắt đầu chuẩn bị dữ liệu?

A. Chọn ngay bảng nào có nhiều hàng nhất  
B. Xóa mọi hàng có ô trống mà không tìm hiểu  
C. Xác định câu hỏi, nguồn và cách ghi nhận thời gian giao  
D. Tạo biểu đồ trước khi kiểm tra các trường dữ liệu  

**Đáp án:** C. **Giải thích:** C giúp xác định dữ liệu liên quan và bối cảnh thu thập. A đánh đồng số lượng với sự phù hợp; B có thể làm mất thông tin; D bỏ qua việc hiểu và kiểm tra dữ liệu.

### Câu 3

Đâu là mô tả đúng về cơ sở dữ liệu?

A. Hệ thống lưu trữ và quản lý dữ liệu, hỗ trợ truy xuất và cập nhật  
B. Một loại biểu đồ để so sánh các giá trị  
C. Một quy tắc thống kê để phát hiện thiên lệch  
D. Một định dạng chỉ dành cho hình ảnh  

**Đáp án:** A. **Giải thích:** Cơ sở dữ liệu là hệ thống lưu trữ và quản lý, với chức năng truy xuất, cập nhật và quản lý hiệu quả. Các lựa chọn còn lại mô tả biểu đồ, phương pháp kiểm tra hoặc định dạng không đúng.

### Câu 4

Những việc nào thuộc công đoạn chuẩn bị dữ liệu? (chọn nhiều)

A. Tìm hiểu quy trình thu thập dữ liệu  
B. Chọn dữ liệu theo nhu cầu và mục tiêu kinh doanh  
C. Nhận diện thiên lệch có thể ảnh hưởng kết quả  
D. Bỏ qua việc bảo vệ vì dữ liệu đã được lưu  

**Đáp án:** A, B, C. **Giải thích:** Tìm hiểu quy trình, chọn dữ liệu phù hợp và nhận diện thiên lệch đều thuộc chuẩn bị. D sai vì dữ liệu cần được bảo vệ trong quá trình tổ chức và sử dụng.

### Câu 5

Một tập dữ liệu không có ô trống thì chắc chắn đáng tin và phù hợp với mọi câu hỏi phân tích.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không có ô trống không chứng minh dữ liệu đúng, đáng tin hay phù hợp. Cần xem xét nguồn, phương pháp thu thập, thiên lệch và mục tiêu phân tích.

### Câu 6

Vì sao cần khám phá định dạng và cấu trúc trước khi phân tích dữ liệu?

A. Để biết dữ liệu gồm gì, được tổ chức ra sao và cách đọc phù hợp  
B. Để bảo đảm mọi tệp đều chuyển thành hình ảnh  
C. Để loại bỏ nhu cầu tìm hiểu nguồn  
D. Để làm cho dữ liệu tự động đại diện cho toàn bộ đối tượng  

**Đáp án:** A. **Giải thích:** Nhận diện định dạng như CSV, JSON, XML và loại nội dung như số, văn bản, hình ảnh giúp hiểu cách truy cập và xử lý. Điều đó không thay thế việc đánh giá nguồn, cũng không tự bảo đảm tính đại diện.

### Câu 7

Nêu hai biện pháp bảo vệ dữ liệu và giải thích ngắn gọn vai trò của chúng.

**Đáp án:** Mã hóa giúp bảo vệ dữ liệu trước truy cập trái phép; sao lưu tạo bản dự phòng khi dữ liệu bị mất hoặc hỏng. Nhóm cũng cần áp dụng chính sách bảo mật và quyền truy cập phù hợp.

## 12. Tóm tắt kiến thức

- Chuẩn bị dữ liệu là thu thập, xử lý và tổ chức dữ liệu trước khi phân tích hoặc mô hình hóa.
- Mục tiêu là có dữ liệu chất lượng, phù hợp và sẵn sàng cho ứng dụng phân tích.
- Cần tìm hiểu nguồn và quy trình thu thập, định dạng, cấu trúc, nhu cầu, độ tin cậy và thiên lệch.
- Làm sạch giúp xử lý lỗi và thiếu sót nhưng không tự chứng minh dữ liệu là đúng.
- Tổ chức tốt hỗ trợ truy cập và quản lý; bảo mật, mã hóa và sao lưu giúp bảo vệ dữ liệu.
- Dữ liệu đã chuẩn bị được phân tích, diễn giải và có thể tích hợp vào quy trình, hệ thống hiện tại.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[Dữ liệu được tạo ra thế nào và các phương pháp thu thập dữ liệu](./02-du-lieu-duoc-tao-ra-va-cach-thu-thap.md) sẽ giúp bạn hiểu dữ liệu hình thành ra sao và chọn cách thu thập phù hợp.
