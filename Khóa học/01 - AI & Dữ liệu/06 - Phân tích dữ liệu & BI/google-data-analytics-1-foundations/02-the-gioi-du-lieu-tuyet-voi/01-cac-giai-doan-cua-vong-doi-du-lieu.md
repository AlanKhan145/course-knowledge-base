---
id: "gda-foundations--13"
title: "Các giai đoạn của vòng đời dữ liệu"
description: "Giải thích sáu giai đoạn của vòng đời dữ liệu và cách chúng định hướng việc thu thập, quản lý, sử dụng và kết thúc dữ liệu."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "vong-doi-du-lieu", "quan-ly-du-lieu"]
objectives:
  - "Liệt kê và giải thích sáu giai đoạn của vòng đời dữ liệu."
  - "Phân biệt vòng đời dữ liệu với quy trình phân tích dữ liệu."
  - "Mô tả vai trò của cơ sở dữ liệu và công cụ phân tích trong việc khai thác dữ liệu."
  - "Vận dụng các giai đoạn để lập kế hoạch cho một tình huống dữ liệu đơn giản."
prerequisites:
  - "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
assessment: true
---

# Các giai đoạn của vòng đời dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu cần được lập kế hoạch, quản lý và xử lý phù hợp từ lúc tạo ra đến khi lưu trữ hoặc hủy bỏ. Hiểu vòng đời này giúp tổ chức khai thác giá trị của dữ liệu mà vẫn chăm sóc dữ liệu có trách nhiệm.

## 1. Tổng quan

Một dự án phân tích không chỉ bắt đầu khi nhà phân tích mở bảng tính. Dữ liệu đã có một hành trình riêng: được dự tính, thu thập, lưu giữ, sử dụng, rồi có thể được lưu trữ dài hạn hoặc hủy bỏ. Hành trình đó gọi là **data life cycle** (vòng đời dữ liệu). Bài này thuộc Module 2, tập trung vào cách quản lý dữ liệu qua các giai đoạn; quy trình đặt câu hỏi và phân tích sẽ được học riêng trong bài sau.

## 2. Mục tiêu học tập

- [ ] Liệt kê và giải thích sáu giai đoạn của vòng đời dữ liệu.
- [ ] Phân biệt vòng đời dữ liệu với quy trình phân tích dữ liệu.
- [ ] Mô tả vai trò của cơ sở dữ liệu và công cụ phân tích trong việc khai thác dữ liệu.
- [ ] Vận dụng các giai đoạn để lập kế hoạch cho một tình huống dữ liệu đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 1: thuật ngữ và đề kiểm tra](../01-gioi-thieu-phan-tich-du-lieu-va-tu-duy-phan-tich/12-on-tap-module-1.md). Hãy nhớ rằng dữ liệu là những quan sát hoặc sự kiện; phân tích giúp biến dữ liệu thành thông tin hữu ích. Dữ liệu không tự “sống” hay tự tạo ra giá trị: giá trị xuất hiện khi dữ liệu được quản lý, xử lý và sử dụng đúng mục đích.

## 4. Thử đoán trước

1. Một tổ chức cần quyết định loại dữ liệu nào sẽ thu thập và ai chịu trách nhiệm trước khi bắt đầu dự án. Việc đó thuộc giai đoạn nào?
2. Khi dữ liệu không còn dùng thường xuyên nhưng cần giữ để tra cứu, nên hủy hay lưu trữ?
3. Vòng đời dữ liệu và quy trình phân tích dữ liệu có phải là cùng một chuỗi công việc không?

## 5. Kiến thức cốt lõi

### 5.1. Vòng đời dữ liệu khác với quy trình phân tích

Vòng đời dữ liệu mô tả các bước dữ liệu trải qua từ khi được tạo ra đến khi bị loại bỏ hoặc lưu trữ lâu dài. Các hoạt động có thể gồm thu thập, lưu trữ và quản lý, xử lý và phân tích, sử dụng để ra quyết định, rồi xác định cách kết thúc phù hợp.

Quy trình phân tích dữ liệu mô tả cách giải quyết một vấn đề bằng dữ liệu. Các giai đoạn thường được gọi là **Ask** (hỏi), **Prepare** (chuẩn bị), **Process** (xử lý), **Analyze** (phân tích), **Share** (chia sẻ) và **Act** (hành động). Hỏi xác định câu hỏi hoặc vấn đề và mục tiêu; chuẩn bị thu thập dữ liệu cần thiết, làm sạch để phù hợp và chính xác; xử lý biến đổi, tổ chức dữ liệu và loại bỏ phần trùng lặp hoặc không cần; phân tích tìm thông tin hữu ích, có thể xây dựng mô hình thống kê hoặc dự đoán; chia sẻ trình bày kết quả qua báo cáo hoặc biểu đồ, diễn đạt dễ hiểu; hành động đưa ra quyết định hay đề xuất và thực hiện bước tiếp theo để cải thiện tình hình.

Hai chuỗi liên quan nhưng không đồng nhất. Một dự án phân tích diễn ra bên trong bối cảnh dữ liệu được quản lý suốt vòng đời. Dữ liệu có thể tiếp tục được giữ sau khi một dự án kết thúc.

### 5.2. Sáu giai đoạn của vòng đời dữ liệu

Tên tiếng Anh của sáu giai đoạn là **Plan** (lập kế hoạch), **Capture** (thu thập), **Manage** (quản lý), **Analyze** (phân tích), **Archive** (lưu trữ) và **Destroy** (hủy bỏ).

~~~mermaid
flowchart LR
A["Lập kế hoạch"] --> B["Thu thập"]
B --> C["Quản lý"]
C --> D["Phân tích"]
D --> E["Lưu trữ"]
E --> F["Hủy bỏ"]
~~~

Sơ đồ cho thấy trình tự thường dùng để suy nghĩ về dữ liệu, nhưng thực tế có thể có vòng lặp. Chẳng hạn, dữ liệu đã quản lý có thể tiếp tục được bổ sung, phân tích nhiều lần, hoặc được lưu trữ trong thời gian dài trước khi hủy theo quy định.

### 5.3. Mỗi giai đoạn trả lời một nhóm câu hỏi

| Giai đoạn | Câu hỏi trọng tâm | Việc thường làm |
|---|---|---|
| Plan | Cần dữ liệu nào, để làm gì, ai phụ trách? | Xác định dữ liệu, cách quản lý, trách nhiệm và kết quả mong muốn |
| Capture | Dữ liệu đến từ đâu và được đưa vào tổ chức ra sao? | Thu thập từ nguồn bên ngoài hoặc hồ sơ nội bộ |
| Manage | Lưu ở đâu và bảo vệ, duy trì thế nào? | Lưu trữ, kiểm soát truy cập, bảo mật và làm sạch |
| Analyze | Dữ liệu giúp giải quyết vấn đề nào? | Khám phá thông tin, hỗ trợ mục tiêu và quyết định |
| Archive | Cần giữ dữ liệu ít dùng ở đâu? | Lưu để còn khả dụng nhưng không nhất thiết dùng ngay |
| Destroy | Khi nào và làm sao kết thúc việc lưu giữ? | Hủy an toàn khi không còn lý do hợp lệ để giữ |

**Database** (cơ sở dữ liệu) là tập hợp dữ liệu được lưu trong hệ thống máy tính. Một cơ sở dữ liệu được thiết kế và quản lý tốt hỗ trợ tính toàn vẹn, độ tin cậy và quyền riêng tư của dữ liệu. Cơ sở dữ liệu là nơi lưu giữ, còn **SQL** (ngôn ngữ truy vấn có cấu trúc) là công cụ để truy vấn và thao tác với dữ liệu trong đó.

### 5.4. Công cụ giúp khai thác giá trị dữ liệu

Bảng tính như Excel và Google Sheets phù hợp để quản lý và phân tích các tập dữ liệu đơn giản. Các hệ quản trị cơ sở dữ liệu như MySQL và PostgreSQL hỗ trợ lưu trữ, truy vấn dữ liệu lớn. Phần mềm trực quan hóa như Tableau và Power BI biểu diễn dữ liệu bằng đồ họa để người xem hiểu kết quả và cân nhắc quyết định. Công cụ phù hợp giúp dữ liệu trở nên hữu ích, nhưng bản thân công cụ không thay thế việc đặt câu hỏi đúng hay kiểm tra chất lượng dữ liệu.

### 5.5. Hình ảnh vòng đời trong tự nhiên

Vòng đời của con bướm thường được mô tả qua bốn chặng: trứng, sâu bướm, nhộng và bướm trưởng thành. So sánh này giúp hình dung một chuỗi giai đoạn có điểm bắt đầu và trạng thái tiếp theo. Tuy vậy, dữ liệu không phải sinh vật: nó không tự lớn lên hay có sự sống. Con người và hệ thống tạo ra giá trị khi chăm sóc, phân tích và sử dụng dữ liệu; dữ liệu có thể kết thúc bằng việc lưu lâu dài hoặc hủy bỏ.

## 6. Giải thích chi tiết

**Plan** diễn ra trước khi dự án bắt đầu. Nhóm xác định cần dữ liệu loại nào, cách quản lý xuyên suốt vòng đời, người chịu trách nhiệm và kết quả tối ưu mong muốn. Lập kế hoạch sớm giúp tránh thu thập thông tin không cần thiết hoặc không biết ai phải bảo vệ dữ liệu.

**Capture** là lúc dữ liệu từ nhiều nguồn được đưa vào tổ chức. Nguồn bên ngoài có thể phổ biến; nguồn nội bộ gồm tài liệu, hồ sơ công ty hoặc dữ liệu vốn được lưu trong cơ sở dữ liệu. Nguồn và cách thu thập cần phù hợp với mục tiêu đã lập.

**Manage** bao gồm quyết định nơi lưu, cách bảo mật và các hành động duy trì dữ liệu đúng cách. Làm sạch dữ liệu thường gắn với quản lý: sửa định dạng, nhận biết các hàng dữ liệu trùng lặp hoặc xử lý giá trị thiếu theo quy tắc phù hợp. Quản lý tốt hỗ trợ tính toàn vẹn, độ tin cậy và quyền riêng tư, nhưng không đảm bảo dữ liệu hoàn toàn chính xác nếu khâu thu thập ban đầu có sai sót.

**Analyze** sử dụng dữ liệu để giải quyết vấn đề, hỗ trợ quyết định và mục tiêu kinh doanh. Ví dụ, công ty điện lực có thể phân tích mức tiêu thụ để tìm cách giúp khách hàng tiết kiệm năng lượng. Kết quả phân tích chỉ hữu ích khi diễn giải trong bối cảnh phù hợp.

**Archive** dành cho dữ liệu không còn hữu ích hoặc liên quan trực tiếp đến công việc hiện tại nhưng vẫn cần có sẵn. Dữ liệu được lưu ở nơi có thể tra cứu về sau, thay vì được sử dụng thường xuyên. Lưu trữ vẫn cần biện pháp bảo vệ và quy tắc truy cập.

**Destroy** là hủy dữ liệu an toàn khi không còn cần giữ. Cần chọn cách hủy phù hợp với loại dữ liệu và hệ thống, đồng thời không gây hại và tránh để lại bản sao có thể truy cập. Phần mềm xóa an toàn có thể là một biện pháp; quy trình thực tế cũng cần xem xét bản sao lưu và thiết bị lưu trữ liên quan.

> [!TIP] Mẹo
> Khi gặp một tập dữ liệu, lần lượt hỏi: Vì sao cần nó? Lấy từ đâu? Ai quản lý? Nó sẽ được dùng ra sao? Bao lâu cần giữ? Khi nào và bằng cách nào hủy?

> [!WARNING] Cảnh báo
> “Không dùng ngay” không đồng nghĩa với “có thể xóa”. Nếu dữ liệu còn cần cho tra cứu, nghĩa vụ lưu giữ hoặc mục tiêu đã xác định, cần cân nhắc lưu trữ và kiểm soát truy cập.

> [!NOTE] Ghi chú
> Dữ liệu có giá trị khi được xử lý và phân tích thành thông tin hữu ích. Điều đó không có nghĩa là mọi dữ liệu đều nên được giữ mãi; thời hạn lưu giữ và việc hủy cần được dự tính từ đầu.

## 7. Ví dụ minh họa

Giả sử một nhà cung cấp điện muốn tìm cách giúp khách hàng tiết kiệm năng lượng. Có thể đi qua vòng đời dữ liệu như sau:

1. **Lập kế hoạch:** Công ty xác định cần lượng điện tiêu thụ hằng năm, loại tòa nhà và thiết bị sử dụng điện. Công ty cũng phân công người thu thập, lưu trữ và chia sẻ dữ liệu. Những quyết định này xác lập mục tiêu và trách nhiệm trước khi dự án khởi động.
2. **Thu thập:** Nhóm đưa dữ liệu cần thiết vào tổ chức. Dữ liệu có thể đến từ nguồn bên ngoài hoặc hồ sơ nội bộ, chẳng hạn hồ sơ vốn đã lưu trong cơ sở dữ liệu.
3. **Quản lý:** Nhóm chọn nơi lưu và công cụ bảo mật. Họ duy trì dữ liệu, làm sạch và kiểm tra hàng dữ liệu trùng lặp để các phân tích dựa trên dữ liệu có cấu trúc và đáng tin cậy hơn.
4. **Phân tích:** Nhóm xem xét cách mức tiêu thụ liên quan đến loại tòa nhà và thiết bị. Mục tiêu là tìm thông tin có thể hỗ trợ khách hàng tiết kiệm năng lượng, không chỉ tạo một bảng kết quả.
5. **Lưu trữ:** Khi dự án không còn dùng dữ liệu trực tiếp, công ty lưu dữ liệu cần thiết ở nơi vẫn có thể tra cứu.
6. **Hủy bỏ:** Khi dữ liệu hết thời hạn cần giữ và không còn mục đích sử dụng, công ty hủy an toàn theo quy trình đã định.

Thứ tự này cho thấy lập kế hoạch có ý nghĩa thực tế: ngay từ đầu công ty đã nghĩ đến trách nhiệm, cách bảo vệ và điểm kết thúc của dữ liệu, chứ không chỉ tập trung vào phân tích.

## 8. Thực hành

Một thư viện muốn tìm hiểu cách cải thiện việc mượn sách. Họ dự định xem ngày mượn, thể loại sách và hình thức thành viên. Hãy tự xếp các quyết định và hoạt động dưới đây vào sáu giai đoạn:

- [ ] Xác định ai được phép xem dữ liệu thành viên và nơi lưu dữ liệu.
- [ ] Đưa hồ sơ mượn sách cần thiết vào hệ thống.
- [ ] Phân tích thể loại nào được mượn nhiều để hỗ trợ quyết định bổ sung sách.
- [ ] Quyết định cần trường dữ liệu nào và ai chịu trách nhiệm.
- [ ] Giữ hồ sơ cũ ít dùng nhưng cần tra cứu.
- [ ] Hủy an toàn dữ liệu đã hết nhu cầu lưu giữ.
- [ ] Viết một câu phân biệt vòng đời dữ liệu với quy trình phân tích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trình tự có thể là: lập kế hoạch (chọn trường dữ liệu và người phụ trách), thu thập (đưa hồ sơ cần thiết vào hệ thống), quản lý (chọn nơi lưu và phân quyền), phân tích (xem thể loại được mượn để hỗ trợ quyết định), lưu trữ (giữ hồ sơ cũ cần tra cứu), rồi hủy bỏ (hủy an toàn dữ liệu đã hết nhu cầu lưu giữ). Vòng đời dữ liệu bao quát việc quản lý dữ liệu từ khi hình thành đến khi kết thúc; quy trình phân tích tập trung vào các bước giải quyết một vấn đề bằng dữ liệu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm vòng đời dữ liệu với quy trình phân tích dữ liệu** — vòng đời theo dõi dữ liệu từ tạo lập đến lưu trữ hoặc hủy; quy trình phân tích đi từ câu hỏi đến quyết định và hành động.
- **Nhầm lưu trữ với hủy bỏ** — lưu trữ giữ dữ liệu để còn tra cứu; hủy bỏ kết thúc việc lưu giữ bằng cách xóa an toàn.
- **Nhầm cơ sở dữ liệu với SQL** — cơ sở dữ liệu là tập hợp dữ liệu được lưu trong hệ thống; SQL là ngôn ngữ truy vấn và thao tác trên dữ liệu đó.
- **Nhầm công cụ với giá trị phân tích** — bảng tính, cơ sở dữ liệu hay phần mềm trực quan hóa hỗ trợ công việc; cần câu hỏi phù hợp và dữ liệu được quản lý tốt để có kết quả hữu ích.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vài câu trả lời cho các gợi ý sau vào ghi chú cá nhân:

1. Vì sao vòng đời dữ liệu bắt đầu bằng lập kế hoạch?
2. Sáu giai đoạn của vòng đời dữ liệu liên hệ với nhau thế nào?
3. Cơ sở dữ liệu, SQL và phần mềm trực quan hóa giúp ích ở những khâu nào?
4. Làm sao phân biệt lưu trữ dữ liệu với hủy dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1

Giai đoạn nào xác định dữ liệu cần thiết, cách quản lý và người chịu trách nhiệm?

A. Plan  
B. Capture  
C. Archive  
D. Destroy  

**Đáp án:** A. **Giải thích:** Plan xác định nhu cầu, trách nhiệm và cách quản lý từ trước. Capture thu thập; Archive lưu dữ liệu ít dùng; Destroy hủy dữ liệu.

### Câu 2

Một tổ chức đưa hồ sơ nội bộ vào hệ thống để phục vụ dự án. Đây chủ yếu là giai đoạn nào?

A. Analyze  
B. Capture  
C. Archive  
D. Destroy  

**Đáp án:** B. **Giải thích:** Capture là thu thập dữ liệu từ nguồn và đưa vào tổ chức. Analyze sử dụng dữ liệu để tìm hiểu vấn đề; Archive và Destroy diễn ra khi xử lý việc giữ hoặc kết thúc dữ liệu.

### Câu 3

Phát biểu nào mô tả đúng giai đoạn Archive?

A. Biến đổi dữ liệu để trả lời câu hỏi phân tích.  
B. Thu thập dữ liệu từ nguồn bên ngoài.  
C. Giữ dữ liệu ít dùng nhưng vẫn cần khả dụng.  
D. Xóa dữ liệu an toàn khi hết nhu cầu.  

**Đáp án:** C. **Giải thích:** Archive giữ dữ liệu có thể cần tra cứu nhưng không dùng thường xuyên. A thuộc phân tích hoặc xử lý; B thuộc thu thập; D thuộc hủy bỏ.

### Câu 4

Cơ sở dữ liệu là gì? (chọn nhiều)

A. Tập hợp dữ liệu được lưu trong hệ thống máy tính.  
B. Có thể được quản lý để hỗ trợ tính toàn vẹn và độ tin cậy của dữ liệu.  
C. Phần mềm chỉ dùng để tạo biểu đồ.  
D. Cách phân tích luôn đảm bảo mọi dữ liệu chính xác.  

**Đáp án:** A, B. **Giải thích:** A nêu định nghĩa cơ sở dữ liệu; B mô tả vai trò quản lý có thể hỗ trợ tính toàn vẹn và độ tin cậy. C là mô tả công cụ trực quan hóa; D sai vì lưu trữ không thể tự đảm bảo dữ liệu đầu vào chính xác.

### Câu 5

Đúng hay sai: Vòng đời dữ liệu và quy trình phân tích dữ liệu là hai tên gọi cho cùng một chuỗi công việc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Vòng đời dữ liệu theo dõi dữ liệu từ tạo lập đến lưu trữ hoặc hủy; quy trình phân tích mô tả cách dùng dữ liệu để giải quyết vấn đề. Hai chuỗi có liên quan nhưng khác phạm vi.

### Câu 6

Công cụ nào thường dùng để truy vấn và thao tác với dữ liệu trong cơ sở dữ liệu?

A. Tableau  
B. Excel  
C. Power BI  
D. SQL  

**Đáp án:** D. **Giải thích:** SQL là ngôn ngữ truy vấn và thao tác dữ liệu. Tableau và Power BI hỗ trợ trực quan hóa; Excel là bảng tính.

### Câu 7

Một công ty điện lực muốn giúp khách hàng tiết kiệm năng lượng. Hãy nêu hai loại dữ liệu có thể được chọn trong giai đoạn lập kế hoạch và giải thích ngắn gọn.

**Đáp án:** Có thể chọn lượng điện tiêu thụ hằng năm và loại tòa nhà; cũng có thể chọn thiết bị sử dụng điện. Các trường này giúp nhóm xem xét mức tiêu thụ trong bối cảnh sử dụng năng lượng.

## 12. Tóm tắt kiến thức

- Vòng đời dữ liệu đi từ lập kế hoạch, thu thập, quản lý, phân tích, lưu trữ đến hủy bỏ.
- Vòng đời bao quát hành trình của dữ liệu; quy trình phân tích tập trung vào cách giải quyết vấn đề bằng dữ liệu.
- Lập kế hoạch xác định dữ liệu, trách nhiệm và cách quản lý; quản lý duy trì dữ liệu và hỗ trợ tính toàn vẹn, độ tin cậy, quyền riêng tư.
- Cơ sở dữ liệu lưu dữ liệu; SQL truy vấn và thao tác; bảng tính và công cụ trực quan hóa hỗ trợ phân tích, truyền đạt kết quả.
- Lưu trữ giữ dữ liệu ít dùng nhưng cần khả dụng; hủy bỏ kết thúc việc giữ dữ liệu một cách an toàn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Vòng đời dữ liệu trong thực tế và nguyên tắc quản lý dữ liệu](./02-vong-doi-du-lieu-trong-thuc-te-va-nguyen-tac-quan-ly.md) để xem các giai đoạn này vận hành trong bối cảnh thực tế và gắn với những nguyên tắc quản lý dữ liệu nào.
