---
id: "gda-process--27"
title: "Báo cáo và lập tài liệu quy trình làm sạch dữ liệu"
description: "Giải thích cách báo cáo và ghi lại các thay đổi khi làm sạch dữ liệu để hỗ trợ minh bạch, cộng tác và đánh giá chất lượng."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bao-cao-du-lieu", "lam-sach-du-lieu"]
objectives:
  - "Giải thích vai trò của báo cáo và lập tài liệu trong quy trình làm sạch dữ liệu."
  - "Phân biệt báo cáo kết quả, tài liệu quy trình và nhật ký thay đổi."
  - "Liệt kê thông tin cần ghi lại để hỗ trợ khôi phục, cộng tác và đánh giá chất lượng."
  - "Vận dụng các cách theo dõi thay đổi trong bảng tính và SQL."
prerequisites:
  - "Xử lý lỗi lặp lại: bảng tổng hợp, CASE và danh sách kiểm tra làm sạch"
assessment: true
---

# Báo cáo và lập tài liệu quy trình làm sạch dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Báo cáo và tài liệu hóa biến các thao tác làm sạch thành thông tin có thể kiểm tra, hiểu và tiếp tục bởi người khác. Chúng giúp nhóm biết điều gì đã thay đổi, vì sao thay đổi và kết quả còn giới hạn nào.

## 1. Tổng quan
Làm sạch dữ liệu không kết thúc khi lỗi đã được sửa. Nhóm còn cần trình bày kết quả và lưu lại cách xử lý để người khác có thể đánh giá. Bài này nằm sau phần nhận diện lỗi lặp lại và trước phần nhật ký thay đổi, kiểm soát phiên bản. Ta sẽ phân biệt báo cáo với tài liệu quy trình, rồi xem cách lưu dấu vết trong bảng tính và SQL. Mục tiêu là để quyết định làm sạch minh bạch, có thể xem lại và hữu ích cho các phân tích sau.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của báo cáo và lập tài liệu trong quy trình làm sạch dữ liệu.
- [ ] Phân biệt báo cáo kết quả, tài liệu quy trình và nhật ký thay đổi.
- [ ] Liệt kê thông tin cần ghi lại để hỗ trợ khôi phục, cộng tác và đánh giá chất lượng.
- [ ] Vận dụng các cách theo dõi thay đổi trong bảng tính và SQL.

## 3. Kiến thức cần chuẩn bị
Bạn nên đã học [Xử lý lỗi lặp lại: bảng tổng hợp, CASE và danh sách kiểm tra làm sạch](./03-loi-lap-lai-bang-tong-hop-case-va-danh-sach-kiem-tra.md). Hãy nhớ rằng xác minh là kiểm tra dữ liệu sau xử lý để xem dữ liệu có đáp ứng yêu cầu hay không. Cũng cần phân biệt dữ liệu gốc với bản dữ liệu đã làm sạch; giữ riêng chúng giúp có thể đối chiếu và khôi phục.

## 4. Thử đoán trước
1. Nếu một đồng nghiệp cần tiếp tục công việc khi bạn vắng mặt, họ cần biết những thông tin gì?
2. Báo cáo kết quả khác gì với danh sách ghi lại từng bước xử lý?
3. Vì sao không nên ghi đè lên bảng dữ liệu gốc?

## 5. Kiến thức cốt lõi

### 5.1. Báo cáo truyền đạt kết quả làm sạch
**Reporting** (báo cáo) không chỉ là ghi chép thao tác. Đó là quá trình truyền đạt thông tin về việc làm sạch và xác minh dữ liệu: điều gì đã được xử lý, kết quả ra sao, và nhóm đã kiểm tra những gì. Báo cáo giúp các bên liên quan hiểu kết quả phân tích hình thành như thế nào.

Báo cáo tốt củng cố **transparency** (tính minh bạch): các bước và quyết định được trình bày rõ. Từ đó, người đọc có cơ sở xây dựng **trust** (lòng tin) vào kết quả, thay vì phải chấp nhận kết luận mà không biết dữ liệu đã được xử lý ra sao. Báo cáo cũng giúp đánh giá lại hoặc điều chỉnh công việc nếu xuất hiện vấn đề.

### 5.2. Tài liệu hóa quy trình làm sạch
**Documentation** (lập tài liệu) là việc theo dõi những thay đổi, bổ sung, xóa bỏ và lỗi phát sinh trong quá trình làm sạch. Tài liệu quy trình tập trung vào cách làm: các bước đã thực hiện, công cụ đã dùng, quy tắc xử lý lỗi và lý do cho các quyết định quan trọng.

Mục tiêu làm sạch là loại bỏ thông tin sai hoặc lỗi thời để tạo ra nội dung có chất lượng cao. Ghi lại cách đạt mục tiêu ấy giúp mọi người được cập nhật và bảo vệ chất lượng dữ liệu cho các phân tích về sau. Tài liệu cũng giúp xác nhận các bước làm sạch đã hoàn tất.

### 5.3. Báo cáo, tài liệu và nhật ký thay đổi
Ba hình thức này liên quan nhưng phục vụ các câu hỏi khác nhau. **Changelog** (nhật ký thay đổi) là danh sách các thay đổi của dự án, thường sắp xếp theo thời gian. Nó ghi phiên bản, ngày tháng, lý do, cùng tính năng hoặc nội dung được thêm, cải thiện hay loại bỏ. Nhật ký giúp theo dõi tiến trình và thông tin những thay đổi quan trọng cho nhóm và bên liên quan.

| Hình thức | Câu hỏi chính | Nội dung thường có |
|---|---|---|
| Báo cáo làm sạch | Kết quả và trạng thái ra sao? | Thay đổi tổng hợp, kết quả xác minh, vấn đề còn lại |
| Tài liệu quy trình | Đã xử lý như thế nào? | Các bước, công cụ, quy tắc và cách xử lý lỗi |
| Nhật ký thay đổi | Thay đổi nào diễn ra khi nào và vì sao? | Phiên bản, ngày, lý do, nội dung thêm, sửa hoặc bỏ |

### 5.4. Vì sao cần lưu lại thay đổi
Tài liệu giúp tìm lại những gì đã làm nếu xuất hiện lỗi, thay vì phải cố nhớ sau một thời gian dài. Nên tạo một bảng dữ liệu sạch riêng, không ghi đè lên bảng gốc. Nhờ vậy, nhóm có thể so sánh, kiểm tra lại và khôi phục dữ liệu ban đầu khi cần.

Tài liệu còn giúp người khác tiếp nhận công việc khi bạn vắng mặt. Với kỹ sư dữ liệu, thông tin về lỗi giúp họ tìm nguyên nhân và khắc phục vấn đề ở hệ thống tạo dữ liệu. Nếu lỗi quá nghiêm trọng, nhóm có thể cảnh báo rằng nên tránh dùng tập dữ liệu đó. Thông tin này nâng cao khả năng đánh giá chất lượng phân tích.

### 5.5. Theo dõi bằng bảng tính và SQL
Trong Google Sheets, có thể xem lịch sử phiên bản qua **File > Version history**. Lịch sử cho biết các thay đổi, người chỉnh sửa và hỗ trợ khôi phục phiên bản trước. Chọn “Back” để quay lại phiên bản hiện tại sau khi xem bản cũ. Với một ô cụ thể, nhấp chuột phải rồi chọn **Show Edit History** để xem lịch sử chỉnh sửa ô. Có thể cấp quyền cho người khác xem lịch sử phiên bản.

Trong SQL, cách theo dõi tùy phần mềm. Một số công ty dùng phần mềm riêng để quản lý thay đổi và truy vấn. Khi **commit** (ghi nhận) truy vấn, hãy ghi rõ những thay đổi đã thực hiện; có thể thêm nhận xét trực tiếp vào truy vấn để giải thích bước làm sạch. Tab **Query history** (lịch sử truy vấn) thường liệt kê truy vấn đã chạy theo ngày giờ, cho phép xem lại hoặc khôi phục truy vấn cũ.

### 5.6. Chu trình giao tiếp và cải thiện

```mermaid
flowchart LR
A["Làm sạch dữ liệu"] --> B["Ghi lại quyết định"]
B --> C["Xác minh kết quả"]
C --> D["Báo cáo cho nhóm"]
D --> E["Đánh giá và cải thiện"]
E --> A
```

Khi quy trình được báo cáo và lưu dấu, nhóm giảm khả năng lặp lại sai lầm, tiết kiệm thời gian và phối hợp hiệu quả hơn. Báo cáo giúp xác định kết quả có chính xác, đáng tin cậy và phù hợp mục tiêu ban đầu hay không. Tài liệu còn hỗ trợ bảo toàn **data integrity** (tính toàn vẹn dữ liệu), tức tránh mất mát hoặc sai lệch thông tin quan trọng. Về lâu dài, các ghi chép cung cấp thông tin để tối ưu dự án tiếp theo và giảm xung đột giữa các nhóm.

## 6. Giải thích chi tiết

### Báo cáo cần có điều gì?
Một báo cáo hữu ích cần đủ thông tin để người đọc hiểu tình trạng dữ liệu mà không phải tự đoán. Có thể nêu các nhóm thay đổi đã thực hiện, kết quả xác minh, những vấn đề còn tồn tại và tác động tới phân tích. Tùy dự án, kết quả có thể được trình bày cùng biểu đồ hoặc **dashboard** (bảng điều khiển trực quan) trong hệ thống phân tích. Hình ảnh trực quan hỗ trợ đọc nhanh, nhưng không thay cho giải thích về quyết định và giới hạn dữ liệu.

Báo cáo cần hướng đến mục tiêu phân tích ban đầu. Một thao tác có vẻ hợp lý về mặt kỹ thuật vẫn có thể làm mất thông tin cần thiết cho câu hỏi kinh doanh. Vì thế, hãy trình bày kết quả theo cách giúp người đọc đánh giá mức độ phù hợp, thay vì chỉ liệt kê thao tác.

### Tài liệu giúp cộng tác như thế nào?
Khi các bước và quyết định được ghi rõ, các thành viên có cùng thông tin để thực hiện phần việc tiếp theo. Người nhận việc có thể hiểu dữ liệu đã biến đổi ra sao; người quản lý có thể đánh giá tiến độ; kỹ sư có thể tìm lỗi ở nguồn phát sinh. Tài liệu là cầu nối giữa người làm sạch, người phân tích và các bên liên quan.

> [!TIP] Ghi rõ lý do
> Khi ghi một thay đổi, hãy nêu cả điều đã làm lẫn lý do. Chẳng hạn, ghi “chuẩn hóa khoảng trắng đầu cuối theo quy tắc tên khách hàng” sẽ hữu ích hơn ghi “sửa cột tên”.

### Giới hạn của lịch sử phiên bản
Lịch sử phiên bản hoặc lịch sử truy vấn giúp tìm lại trạng thái và thao tác, nhưng tự nó không giải thích ý định hay tiêu chí chất lượng. Người xem có thể thấy ô hoặc truy vấn đã đổi mà vẫn không biết vì sao. Vì vậy, cần bổ sung ghi chú dễ hiểu, quy tắc xử lý và kết quả xác minh.

> [!WARNING] Không ghi đè bản gốc
> Nếu thay đổi dữ liệu gốc mà không có bản sao hoặc cách khôi phục đáng tin cậy, việc điều tra lỗi sẽ khó hơn. Hãy giữ dữ liệu gốc riêng và làm việc trên bản phù hợp để xử lý.

Việc ghi chép cũng cần có chọn lọc. Không cần đưa mọi chi tiết vụn vặt vào phần báo cáo cho lãnh đạo, nhưng các thao tác có ảnh hưởng đến dữ liệu phải có dấu vết đủ để xem lại. Tách báo cáo kết quả khỏi tài liệu thao tác giúp mỗi người nhận đúng mức chi tiết họ cần.

### Phép so sánh để nhớ
Có thể hình dung dữ liệu lỗi như một vụ việc cần điều tra. Làm sạch giống như thu thập và sắp xếp bằng chứng. Lập tài liệu giống như ghi chép chi tiết để đồng nghiệp có thể xem xét hoặc trình bày lại. Phép so sánh này nhấn mạnh rằng sửa lỗi và ghi lại cách sửa là hai việc khác nhau; ghi chép giúp người khác đánh giá kết luận.

## 7. Ví dụ minh họa
Giả sử một nhóm phân tích bảng đăng ký dịch vụ. Họ phát hiện tên khách hàng có khoảng trắng thừa, một số ngày tháng bị nhập sai định dạng và có hàng trùng. Nhóm cần làm sạch dữ liệu, xác minh kết quả rồi bàn giao cho người lập báo cáo.

1. **Bảo toàn đầu vào.** Nhóm giữ nguyên bảng gốc và tạo bản làm việc riêng. Cách này cho phép so sánh và khôi phục nếu quy tắc xử lý gây lỗi.
2. **Làm sạch và ghi quy trình.** Nhóm ghi các bước: loại bỏ khoảng trắng thừa, chuẩn hóa ngày tháng theo định dạng thống nhất, kiểm tra hàng trùng theo khóa phù hợp. Ghi công cụ dùng và quy tắc quyết định hàng nào được giữ.
3. **Xác minh.** Nhóm đối chiếu dữ liệu sau xử lý với dữ liệu gốc, kiểm tra lại các trường đã sửa và xác nhận hàng trùng được xử lý theo quy tắc. Nếu còn ngày tháng không thể xác định, họ ghi rõ trường hợp chưa giải quyết thay vì tự suy đoán.
4. **Cập nhật nhật ký.** Nhóm ghi ngày, phiên bản, nội dung thay đổi và lý do. Trong Sheets có thể dùng lịch sử phiên bản và lịch sử chỉnh sửa ô; nếu xử lý bằng SQL, họ lưu chú thích trong truy vấn và tra Query history khi cần xem lại.
5. **Báo cáo kết quả.** Nhóm tổng hợp thay đổi, tình trạng xác minh và hạn chế còn lại. Nếu phù hợp, họ tích hợp biểu đồ hoặc dashboard để người nhận nắm nhanh trạng thái.

Nhờ báo cáo, người nhận hiểu dữ liệu hiện tại có thể dùng cho mục tiêu nào. Nhờ tài liệu và nhật ký, đồng nghiệp có thể tiếp tục công việc, kỹ sư có thể xử lý lỗi nguồn và nhóm có thể xem lại quyết định nếu phát hiện vấn đề.

## 8. Thực hành
Bạn được bàn giao một bảng đăng ký có tên bị thừa khoảng trắng, ngày tháng không thống nhất và một số hàng trùng. Hãy phác thảo cách báo cáo và lập tài liệu trước khi bàn giao cho người phân tích tiếp theo.

- [ ] Ghi cách giữ riêng dữ liệu gốc và tạo bản làm việc.
- [ ] Nêu các bước làm sạch, công cụ và quy tắc xử lý lỗi.
- [ ] Mô tả cách xác minh sau xử lý và điều gì cần ghi nếu còn trường hợp chưa rõ.
- [ ] Viết một mục changelog gồm phiên bản, ngày, lý do và thay đổi.
- [ ] Nêu nội dung sẽ đưa vào báo cáo và cách người nhận xem lại lịch sử.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giữ bảng gốc nguyên trạng, tạo bản làm việc riêng. Ghi quy tắc loại bỏ khoảng trắng, chuẩn hóa ngày tháng và xác định hàng trùng; lưu công cụ cùng lý do của từng quy tắc. Sau đó kiểm tra lại các trường đã sửa và đối chiếu với bản gốc. Ghi mục nhật ký có phiên bản, ngày, lý do và mô tả các thay đổi. Báo cáo nên nêu thay đổi đã làm, kết quả xác minh, vấn đề còn lại và ảnh hưởng đến phân tích. Người nhận có thể dùng lịch sử phiên bản hoặc lịch sử truy vấn để xem lại thao tác, đồng thời đọc phần giải thích đã ghi.

</details>

## 9. Những lỗi thường gặp
- **Nhầm báo cáo với tài liệu quy trình** — báo cáo truyền đạt trạng thái và kết quả; tài liệu mô tả cách thực hiện và quy tắc xử lý.
- **Nhầm lịch sử phiên bản với lời giải thích** — lịch sử cho biết thay đổi hoặc người sửa; ghi chú nêu lý do và tiêu chí.
- **Nhầm sửa dữ liệu với xác minh dữ liệu** — sửa là biến đổi; xác minh là kiểm tra biến đổi có đúng yêu cầu và không gây sai lệch.
- **Nhầm chia sẻ kết quả với cộng tác đầy đủ** — gửi kết quả thôi chưa đủ; thành viên cần thông tin và quyền truy cập thích hợp để tiếp nhận công việc, xem lịch sử.

## 10. Giải thích bằng lời của bạn
1. Vì sao báo cáo làm sạch không chỉ là danh sách thao tác?
2. Hãy giải thích khác biệt giữa báo cáo, tài liệu quy trình và changelog.
3. Việc giữ bảng gốc riêng hỗ trợ khôi phục lỗi ra sao?
4. Nếu một lỗi dữ liệu quá nghiêm trọng, thông tin nào cần được báo cho người dùng dữ liệu và kỹ sư?

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của báo cáo làm sạch dữ liệu là gì?

A. Truyền đạt các thay đổi, kết quả xác minh và tình trạng dữ liệu  
B. Thay thế mọi bước kiểm tra chất lượng  
C. Giữ kín cách dữ liệu được xử lý  
D. Chỉ lưu bản dữ liệu mới nhất  

**Đáp án:** A. **Giải thích:** Báo cáo truyền đạt thay đổi và kết quả để người khác hiểu, đánh giá. B sai vì báo cáo không thay thế kiểm tra. C ngược với minh bạch. D chỉ mô tả lưu trữ, không phải chức năng báo cáo.

### Câu 2
Changelog thường ghi nhóm thông tin nào?

A. Chỉ tên người dùng cuối  
B. Phiên bản, ngày tháng, lý do và thay đổi  
C. Chỉ các biểu đồ của phân tích  
D. Chỉ lỗi còn tồn tại, không ghi sửa đổi  

**Đáp án:** B. **Giải thích:** Nhật ký thay đổi giúp theo dõi thay đổi theo thời gian, gồm phiên bản, ngày, lý do và nội dung thêm, sửa hoặc bỏ. A, C và D đều thiếu phần theo dõi thay đổi.

### Câu 3
Trong Google Sheets, cách nào dùng để xem các thay đổi, người chỉnh sửa và khôi phục phiên bản trước?

A. Show Edit History của một ô  
B. Bộ lọc dữ liệu  
C. File > Version history  
D. Định dạng có điều kiện  

**Đáp án:** C. **Giải thích:** Version history cho xem các phiên bản, người chỉnh sửa và hỗ trợ khôi phục bản trước. Show Edit History tập trung vào một ô; bộ lọc và định dạng có điều kiện không phục vụ mục đích này.

### Câu 4
Chọn nhiều: Những lợi ích nào đến từ việc ghi lại quy trình và thay đổi dữ liệu?

A. Giúp người khác tiếp nhận công việc  
B. Đảm bảo mọi lỗi đều biến mất mà không cần xác minh  
C. Hỗ trợ khôi phục hoặc điều tra thao tác sai  
D. Cung cấp thông tin cho kỹ sư khắc phục lỗi  

**Đáp án:** A, C, D. **Giải thích:** Tài liệu giúp bàn giao, xem lại thao tác và hỗ trợ kỹ sư tìm lỗi. B sai vì ghi chép không tự sửa lỗi và không thay thế xác minh.

### Câu 5
Đúng/Sai: Lịch sử truy vấn hoặc phiên bản tự nó luôn giải thích đầy đủ vì sao một thay đổi được thực hiện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lịch sử thường cho biết thao tác hoặc trạng thái, nhưng lý do và tiêu chí cần được ghi rõ trong chú thích hoặc tài liệu.

### Câu 6
Một nhóm ghi đè bảng gốc khi chuẩn hóa dữ liệu, sau đó phát hiện quy tắc làm mất một phần thông tin. Vì sao tài liệu và bản gốc riêng quan trọng trong tình huống này?

**Đáp án:** Bản gốc riêng cho phép đối chiếu và phục hồi dữ liệu; tài liệu giúp tìm ra quy tắc và bước đã gây mất thông tin. Nhóm có thể sửa quy trình thay vì phải phỏng đoán từ đầu.

### Câu 7
Một báo cáo ghi “đã làm sạch xong” nhưng không nêu kiểm tra nào được thực hiện hoặc hạn chế còn lại. Người tiếp nhận nên yêu cầu bổ sung điều gì?

A. Chỉ cần thêm tên công cụ  
B. Kết quả xác minh, thay đổi đã làm và vấn đề còn tồn tại  
C. Xóa lịch sử phiên bản để tránh nhầm lẫn  
D. Chỉ gửi bảng dữ liệu cuối cùng  

**Đáp án:** B. **Giải thích:** Người nhận cần hiểu thay đổi, bằng chứng xác minh và giới hạn để đánh giá khả năng sử dụng. Tên công cụ hoặc bảng cuối không đủ; xóa lịch sử làm giảm khả năng kiểm tra lại.

## 12. Tóm tắt kiến thức
- Báo cáo truyền đạt thay đổi, xác minh và tình trạng dữ liệu; nó hỗ trợ minh bạch và lòng tin.
- Tài liệu quy trình lưu các bước, công cụ, quy tắc và cách xử lý lỗi.
- Changelog theo dõi thay đổi theo thời gian, gồm phiên bản, ngày, lý do và nội dung thay đổi.
- Giữ dữ liệu gốc riêng giúp khôi phục, đối chiếu và điều tra lỗi.
- Lịch sử phiên bản, lịch sử chỉnh sửa ô và Query history giúp xem lại thao tác; cần ghi thêm lý do và tiêu chí.
- Báo cáo và tài liệu hỗ trợ cộng tác, đánh giá chất lượng, bảo toàn tính toàn vẹn và cải thiện dự án sau.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp theo là [Nhật ký thay đổi và hệ thống kiểm soát phiên bản](./05-nhat-ky-thay-doi-va-kiem-soat-phien-ban.md), để tìm hiểu sâu hơn cách tổ chức lịch sử thay đổi và quản lý các phiên bản của dự án.
