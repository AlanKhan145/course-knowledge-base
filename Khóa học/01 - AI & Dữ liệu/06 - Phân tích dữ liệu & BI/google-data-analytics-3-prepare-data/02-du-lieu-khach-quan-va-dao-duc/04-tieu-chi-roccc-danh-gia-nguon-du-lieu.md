---
id: "gda-prepare--13"
title: "Tiêu chí ROCCC: đánh giá nguồn dữ liệu tốt và xấu"
description: "Sau bài này, bạn có thể dùng năm tiêu chí ROCCC để đánh giá mức độ phù hợp và độ tin cậy của một nguồn dữ liệu."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "chat-luong-du-lieu", "roccc"]
objectives:
  - "Giải thích năm tiêu chí ROCCC và ý nghĩa của từng tiêu chí."
  - "So sánh nguồn dữ liệu tốt và kém chất lượng dựa trên ROCCC."
  - "Nhận diện rủi ro về dữ liệu thứ cấp, dữ liệu cũ và thiếu thông tin trích dẫn."
  - "Vận dụng ROCCC để đánh giá một nguồn dữ liệu theo nhu cầu dự án."
prerequisites:
  - "Bốn loại thiên kiến dữ liệu: lấy mẫu, quan sát, diễn giải, xác nhận"
assessment: true
---

# Tiêu chí ROCCC: đánh giá nguồn dữ liệu tốt và xấu

> [!SUMMARY] Tóm tắt nhanh
> ROCCC là khung năm tiêu chí giúp đánh giá dữ liệu có đáng tin và phù hợp với câu hỏi phân tích hay không. Dùng khung này trước khi phân tích giúp giảm nguy cơ đưa ra quyết định từ dữ liệu sai, thiếu, cũ hoặc không rõ xuất xứ.

## 1. Tổng quan

Dữ liệu chất lượng giúp người phân tích đưa ra quyết định có căn cứ và tự tin hơn; dữ liệu càng chính xác thì quyết định càng có thể được tin cậy. Nhưng một tệp trông có vẻ đầy đủ chưa chắc phù hợp để dùng. Bài này giới thiệu ROCCC, công cụ để xem xét chất lượng và xuất xứ của nguồn dữ liệu. Bài nằm sau nội dung về thiên kiến và trước bài về đạo đức dữ liệu, nên trọng tâm ở đây là đánh giá nguồn trước khi sử dụng.

## 2. Mục tiêu học tập

- [ ] Giải thích năm tiêu chí ROCCC và ý nghĩa của từng tiêu chí.
- [ ] So sánh nguồn dữ liệu tốt và kém chất lượng dựa trên ROCCC.
- [ ] Nhận diện rủi ro về dữ liệu thứ cấp, dữ liệu cũ và thiếu thông tin trích dẫn.
- [ ] Vận dụng ROCCC để đánh giá một nguồn dữ liệu theo nhu cầu dự án.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc lại [Bốn loại thiên kiến dữ liệu: lấy mẫu, quan sát, diễn giải, xác nhận](./03-bon-loai-thien-kien-du-lieu.md). Hãy nhớ rằng dữ liệu có thể phản ánh thiên lệch do cách chọn mẫu, thu thập hoặc diễn giải. Một nguồn đáng tin vẫn cần được đối chiếu với câu hỏi cụ thể của dự án: dữ liệu tốt nói chung không đồng nghĩa với dữ liệu phù hợp cho mọi mục đích.

## 4. Thử đoán trước

1. Nếu một bộ dữ liệu chính xác nhưng đã quá cũ để trả lời câu hỏi hiện tại, tiêu chí nào đang có vấn đề?
2. Một bài đăng mạng xã hội dẫn lại số liệu nhưng không dẫn nguồn ban đầu có đủ để xác minh xuất xứ không?
3. Nếu chỉ có một đánh giá về một công ty, ta có thể kết luận toàn diện về nơi làm việc không?

## 5. Kiến thức cốt lõi

### 5.1. ROCCC là gì?

**ROCCC** là chữ viết tắt của năm tiêu chí đánh giá nguồn dữ liệu: **Reliable** (đáng tin cậy), **Original** (nguyên bản), **Comprehensive** (toàn diện), **Current** (cập nhật) và **Cited** (được trích dẫn). Mỗi tiêu chí soi một khía cạnh khác nhau. Đây là công cụ nhận diện nguồn tốt và kém, không phải một điểm số tự động thay thế phán đoán của nhà phân tích.

| Tiêu chí | Câu hỏi kiểm tra | Dấu hiệu cần chú ý |
|---|---|---|
| Reliable — đáng tin cậy | Dữ liệu chính xác, đầy đủ, không thiên lệch và đã được kiểm chứng chưa? | Sai số, thiếu dữ liệu hoặc mẫu lệch |
| Original — nguyên bản | Đây có phải dữ liệu từ nguồn ban đầu không? | Nhiều tầng dẫn lại, thiếu khả năng đối chiếu |
| Comprehensive — toàn diện | Có đủ thông tin cần cho câu hỏi không? | Thiếu khía cạnh quan trọng hoặc có lỗi nhập liệu |
| Current — cập nhật | Dữ liệu còn mới và liên quan tới công việc hiện tại không? | Thông tin lỗi thời |
| Cited — được trích dẫn | Có biết ai tạo, tổ chức nào cung cấp, cập nhật khi nào không? | Không rõ xuất xứ hoặc thời điểm |

### 5.2. Đáng tin cậy và nguyên bản

Một nguồn **đáng tin cậy** có dữ liệu chính xác, đầy đủ, không thiên lệch, đã qua kiểm chứng và phù hợp để sử dụng. Ví dụ, bộ dữ liệu được kiểm tra trước khi công bố thường đáng tin hơn bảng số liệu không rõ cách thu thập. Tuy nhiên, “đáng tin” không có nghĩa là hoàn hảo; vẫn cần kiểm tra xem dữ liệu có phù hợp với dự án hay không.

**Nguyên bản** nghĩa là dữ liệu được kiểm tra với nguồn gốc ban đầu. Khi dữ liệu đến từ nguồn thứ hai hoặc thứ ba, nhà phân tích nên xác thực lại nếu có thể. Bản dẫn lại có thể thiếu ngữ cảnh, bị sao chép sai hoặc không đầy đủ. Đôi khi không thể tiếp cận dữ liệu ban đầu; khi đó vẫn có thể phải dùng nguồn thứ cấp, nhưng cần thận trọng hơn trong việc hiểu xuất xứ và giới hạn của nó.

### 5.3. Toàn diện, cập nhật và được trích dẫn

Nguồn **toàn diện** cung cấp đủ thông tin cần thiết để trả lời câu hỏi hoặc tìm giải pháp. Chỉ một đánh giá không đủ để quyết định có nên làm việc cho một công ty hay không, vì trải nghiệm của một người không đại diện cho mọi khía cạnh. Toàn diện còn đòi hỏi để ý lỗi do con người gây ra, chẳng hạn trường bị bỏ trống hoặc nhập nhầm.

Dữ liệu **cập nhật** còn mới và phù hợp với công việc hiện tại. Dữ liệu thường mất giá trị theo thời gian. **Được trích dẫn** nghĩa là có thông tin về xuất xứ, chẳng hạn ai tạo dữ liệu, tổ chức nào cung cấp và lần cuối dữ liệu được cập nhật khi nào. Trích dẫn giúp người dùng kiểm tra nguồn và đánh giá độ tin cậy.

### 5.4. Nơi thường tìm thấy dữ liệu chất lượng

Một số nơi thường cung cấp dữ liệu có chất lượng gồm bộ dữ liệu công khai đã được kiểm chứng, bài báo học thuật, dữ liệu tài chính và dữ liệu từ cơ quan chính phủ. Đây là những điểm khởi đầu hữu ích, nhưng tên loại nguồn không tự bảo đảm chất lượng. Vẫn cần xem phương pháp, phạm vi, thời điểm và thông tin trích dẫn của bộ dữ liệu cụ thể.

### 5.5. Dữ liệu kém chất lượng

Dữ liệu kém chất lượng không đáp ứng một hoặc nhiều tiêu chí ROCCC: không đáng tin cậy, không nguyên bản, không toàn diện, không cập nhật hoặc không được trích dẫn. Dữ liệu không đáng tin cậy có thể sai, thiếu hoặc thiên lệch; mẫu không phản ánh đúng tổng thể là một ví dụ về rủi ro thiên lệch. Dữ liệu không toàn diện có thể thiếu thông tin quan trọng để trả lời câu hỏi và có thể chứa lỗi do con người. Dữ liệu không cập nhật đã lỗi thời, không còn liên quan. Nếu không có thông tin trích dẫn, không nên sử dụng dữ liệu như thể xuất xứ đã được xác minh; hãy tìm cách xác minh hoặc chọn nguồn khác.

## 6. Giải thích chi tiết

ROCCC hữu ích khi bạn mới nhận một bảng tính, tệp CSV hay báo cáo và cần quyết định có nên đưa nó vào phân tích. Hãy bắt đầu từ câu hỏi của dự án. “Cập nhật” phụ thuộc vào mục đích: dữ liệu lịch sử có thể hoàn toàn thích hợp để nghiên cứu xu hướng dài hạn, nhưng danh sách khách hàng từ mười năm trước thường không phù hợp để tổ chức một sự kiện hiện tại. Tuổi dữ liệu chỉ là vấn đề khi nó làm thông tin mất liên quan tới quyết định đang cần đưa ra.

Các tiêu chí cũng không thay thế nhau. Một nguồn có trích dẫn rõ vẫn có thể không toàn diện; một bộ dữ liệu mới có thể được thu thập theo cách thiên lệch; dữ liệu nguyên bản vẫn có thể có lỗi. Vì vậy, hãy đánh giá từng khía cạnh riêng và ghi lại giới hạn có thể ảnh hưởng kết luận.

> [!TIP] Mẹo
> Trước khi phân tích, ghi một câu hỏi ngắn cho mỗi chữ ROCCC. Nếu chưa thể trả lời, đánh dấu phần cần xác minh thay vì mặc định rằng nguồn đạt tiêu chí.

Khi không có dữ liệu ban đầu, nguồn thứ cấp hoặc thứ ba có thể là lựa chọn khả dụng. Hãy lần theo chuỗi dẫn nguồn, tìm tài liệu mô tả cách dữ liệu được tạo và so sánh số liệu với nguồn khác nếu có. Nếu không thể xác minh, hãy nêu rõ điều đó trong cách diễn giải và tránh khẳng định mạnh hơn mức dữ liệu cho phép.

> [!WARNING] Cảnh báo
> Không có trích dẫn thì khó biết ai tạo dữ liệu, dữ liệu nói về nhóm nào và được cập nhật lúc nào. Thiếu xuất xứ làm suy yếu khả năng kiểm chứng; đừng xem số liệu vô danh là sự thật đã được xác nhận.

Một nguồn có vẻ uy tín không tự động đáp ứng ROCCC. Cơ quan chính phủ có thể công bố dữ liệu có phạm vi hẹp; bài báo học thuật có thể nghiên cứu một nhóm cụ thể; dữ liệu tài chính có thể không phản ánh mọi khía cạnh của doanh nghiệp. Đánh giá nguồn trong bối cảnh câu hỏi, tổng thể cần nghiên cứu và quyết định sẽ dựa vào kết quả.

## 7. Ví dụ minh họa

Giả sử nhóm nhân sự cần mời khách hàng hiện tại tham dự một sự kiện và nhận được một danh sách liên hệ được lập từ sáu năm trước. Nhóm lần lượt dùng ROCCC:

1. **Reliable:** kiểm tra xem danh sách có đầy đủ và chính xác không. Email lỗi thời hoặc thiếu thông tin liên hệ làm giảm độ tin cậy khi dùng cho mục đích gửi lời mời.
2. **Original:** hỏi danh sách do nhóm trực tiếp lập hay được chép lại từ một tệp khác. Nếu là bản dẫn lại, cần tìm cách đối chiếu với nơi tạo danh sách.
3. **Comprehensive:** xác định danh sách có các trường cần thiết để liên hệ và có bao quát nhóm khách hàng dự kiến không. Một danh sách chỉ có tên mà không có cách liên hệ thì chưa đủ.
4. **Current:** sáu năm là khoảng thời gian đáng xem xét; nếu khách hàng đã thay đổi thông tin hoặc không còn phù hợp với sự kiện, danh sách không còn đáp ứng nhu cầu hiện tại.
5. **Cited:** tìm người tạo danh sách, đơn vị lưu giữ và thời điểm cập nhật cuối cùng. Nếu không rõ, nhóm khó xác minh dữ liệu.

Kết luận: chỉ vì danh sách có tên khách hàng không có nghĩa là có thể dùng ngay. Nhóm nên xác minh và cập nhật thông tin trước; nếu không thể, cần tìm nguồn phù hợp hơn. Lý do chính là tiêu chí Current, đồng thời các tiêu chí Reliable, Comprehensive và Cited cũng cần được kiểm tra.

## 8. Thực hành

Bạn nhận một bảng tổng hợp đánh giá nơi làm việc từ một trang mạng xã hội. Bảng có một đánh giá duy nhất, không ghi người lập, không nêu ngày cập nhật và không dẫn số liệu gốc. Hãy dùng ROCCC để quyết định có nên dựa vào bảng này để kết luận về công ty hay không.

- [ ] Ghi nhận dấu hiệu liên quan tới từng tiêu chí ROCCC.
- [ ] Nêu ít nhất hai điều cần xác minh thêm.
- [ ] Đưa ra kết luận có điều kiện và đề xuất một hướng tìm dữ liệu bổ sung.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bảng này chưa đủ cơ sở để kết luận. Một đánh giá duy nhất không toàn diện; không rõ ai lập và không có nguồn dẫn nên chưa đáp ứng Cited; cũng chưa biết dữ liệu có được kiểm chứng hay là bản dẫn lại, vì vậy Reliable và Original chưa được xác nhận. Không có ngày cập nhật thì chưa rõ Current. Cần tìm thêm nhiều góc nhìn, xác minh thời điểm và xuất xứ, rồi đối chiếu với nguồn có phương pháp rõ ràng như dữ liệu công khai đã được kiểm chứng hoặc tài liệu nghiên cứu phù hợp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đáng tin cậy với nguyên bản** — đáng tin cậy nói về độ chính xác, đầy đủ, thiên lệch và kiểm chứng; nguyên bản nói về việc có thể lần về nguồn ban đầu.
- **Nhầm cập nhật với toàn diện** — dữ liệu mới vẫn có thể thiếu khía cạnh cần thiết; dữ liệu cũ có thể vẫn phù hợp cho một câu hỏi lịch sử.
- **Nhầm trích dẫn với bảo đảm chất lượng** — trích dẫn cho phép kiểm tra xuất xứ, nhưng không chứng minh dữ liệu không có lỗi.
- **Nhầm loại nguồn với chất lượng của mọi dữ liệu trong nguồn đó** — dữ liệu từ cơ quan chính phủ hay bài báo học thuật vẫn cần đánh giá theo ROCCC và mục đích sử dụng.

## 10. Giải thích bằng lời của bạn

1. Hãy diễn đạt ROCCC bằng lời của bạn và nêu tên đủ năm tiêu chí.
2. Vì sao dữ liệu chính xác vẫn có thể không phù hợp với một dự án?
3. Nếu chỉ tìm được dữ liệu thứ cấp, bạn sẽ làm gì để tăng mức độ tin cậy?
4. Hãy nêu một dấu hiệu cho thấy dữ liệu chưa toàn diện và một dấu hiệu cho thấy dữ liệu chưa được trích dẫn.

## 11. Câu hỏi ôn tập

### Câu 1

Điền vào chỗ trống: Dữ liệu được coi là _____ khi chính xác, đầy đủ, không thiên lệch, đã được kiểm chứng và phù hợp để sử dụng.

A. Cập nhật  
B. Toàn diện  
C. Đáng tin cậy  
D. Nguyên bản  

**Đáp án:** C. **Giải thích:** Đáng tin cậy bao gồm các đặc tính nêu trong câu hỏi. Cập nhật nói về tính mới và liên quan; toàn diện nói về độ bao quát; nguyên bản nói về nguồn gốc ban đầu.

### Câu 2

Nguồn nào sau đây thường là nơi tìm dữ liệu chất lượng? (Chọn nhiều.)

A. Bài đăng mạng xã hội không dẫn nguồn  
B. Bộ dữ liệu công khai đã được kiểm chứng  
C. Dữ liệu từ cơ quan chính phủ  
D. Bài báo học thuật  

**Đáp án:** B, C, D. **Giải thích:** Đây là những loại nguồn thường có dữ liệu chất lượng để xem xét. Bài đăng mạng xã hội không dẫn nguồn không tự chứng minh được độ tin cậy; mọi nguồn vẫn cần được đánh giá cụ thể.

### Câu 3

Để xác định một bộ dữ liệu có được trích dẫn hay không, cần hỏi những câu nào? (Chọn nhiều.)

A. Ai là người tạo ra bộ dữ liệu này?  
B. Bộ dữ liệu này có đến từ một tổ chức đáng tin cậy không?  
C. Bộ dữ liệu đã được làm sạch đúng cách chưa?  
D. Dữ liệu được làm mới lần cuối khi nào?  

**Đáp án:** A, B, D. **Giải thích:** Người tạo, tổ chức cung cấp và thời điểm cập nhật giúp xác định xuất xứ. Việc làm sạch là câu hỏi về xử lý dữ liệu, không trực tiếp cho biết dữ liệu có được trích dẫn hay không.

### Câu 4

Một nhà phân tích phát hiện bộ dữ liệu đã sáu năm tuổi và thông tin trong đó không còn phù hợp với dự án hiện tại. Tiêu chí ROCCC nào nêu bật vấn đề này?

A. Nguyên bản  
B. Toàn diện  
C. Đáng tin cậy  
D. Cập nhật  

**Đáp án:** D. **Giải thích:** Current, tức cập nhật, xét dữ liệu còn mới và phù hợp với công việc hiện tại hay không. Tuổi dữ liệu trở thành vấn đề khi thông tin mất liên quan; các lựa chọn còn lại nói về nguồn gốc, độ bao quát và độ tin cậy.

### Câu 5

Một bộ dữ liệu có nguồn dẫn rõ ràng và được cập nhật gần đây. Có thể kết luận ngay rằng dữ liệu toàn diện và không thiên lệch không?

A. Có, vì nguồn dẫn xác nhận toàn bộ chất lượng  
B. Có, nếu dữ liệu đến từ cơ quan chính phủ  
C. Không, vì cần đánh giá riêng độ bao quát và thiên lệch  
D. Không, vì dữ liệu mới không thể đáng tin cậy  

**Đáp án:** C. **Giải thích:** Các tiêu chí ROCCC kiểm tra khía cạnh khác nhau. Trích dẫn và thời điểm cập nhật không chứng minh dữ liệu bao quát hay không thiên lệch; A và B suy diễn quá mức, còn D khẳng định sai rằng dữ liệu mới không thể đáng tin.

### Câu 6

Dữ liệu thứ cấp không bao giờ được sử dụng nếu không có dữ liệu nguyên bản.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi không có dữ liệu nguyên bản, đôi khi vẫn phải dùng nguồn thứ cấp hoặc thứ ba. Cần xác thực nếu có thể và thận trọng hơn khi đánh giá xuất xứ, mức chính xác và giới hạn.

### Câu 7

Nêu ngắn gọn hai điều cần kiểm tra khi một bộ dữ liệu không có thông tin trích dẫn.

**Đáp án:** Cần tìm ai đã tạo dữ liệu và tổ chức nào cung cấp; đồng thời xác minh lần cập nhật cuối và xác minh xuất xứ. Nếu không thể kiểm tra xuất xứ, không nên dùng dữ liệu như một sự thật đã được xác nhận.

## 12. Tóm tắt kiến thức

- ROCCC gồm Reliable, Original, Comprehensive, Current và Cited.
- Nguồn đáng tin cậy cần chính xác, đầy đủ, không thiên lệch, được kiểm chứng và phù hợp.
- Dữ liệu thứ cấp có thể cần dùng khi không có nguồn ban đầu, nhưng phải xác thực và xem xét thận trọng.
- Tính toàn diện phụ thuộc câu hỏi; một đánh giá riêng lẻ thường không đủ đại diện cho mọi khía cạnh.
- Dữ liệu cũ có thể mất liên quan; trích dẫn giúp kiểm tra người tạo, tổ chức và thời điểm cập nhật.
- Nguồn thường cung cấp dữ liệu chất lượng gồm bộ dữ liệu công khai đã kiểm chứng, bài báo học thuật, dữ liệu tài chính và dữ liệu cơ quan chính phủ; vẫn cần đánh giá từng bộ dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Đạo đức dữ liệu: các khía cạnh và trách nhiệm với con người trong dữ liệu](./05-dao-duc-du-lieu.md) để tìm hiểu trách nhiệm khi thu thập và sử dụng dữ liệu về con người.
