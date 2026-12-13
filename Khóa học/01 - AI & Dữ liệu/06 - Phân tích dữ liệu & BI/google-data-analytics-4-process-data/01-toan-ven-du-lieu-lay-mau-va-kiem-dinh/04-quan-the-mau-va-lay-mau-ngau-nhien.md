---
id: "gda-process--04"
title: "Quần thể, mẫu và lấy mẫu ngẫu nhiên"
description: "Phân biệt quần thể với mẫu, chọn mẫu ngẫu nhiên và đánh giá nguy cơ thiên lệch để đưa ra kết luận phù hợp."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lay-mau", "thien-lech-mau"]
objectives:
  - "Giải thích được quần thể và mẫu trong một câu hỏi phân tích."
  - "So sánh lợi ích và giới hạn của việc dùng mẫu thay cho toàn bộ quần thể."
  - "Mô tả cách lấy mẫu ngẫu nhiên giúp giảm thiên lệch mẫu."
  - "Vận dụng tiêu chí đại diện để đánh giá một mẫu khảo sát."
prerequisites:
  - "Dữ liệu không đủ: nhận biết và cách xử lý"
assessment: true
---

# Quần thể, mẫu và lấy mẫu ngẫu nhiên
> [!SUMMARY] Tóm tắt nhanh
> Quần thể là nhóm đầy đủ mà câu hỏi phân tích muốn tìm hiểu; mẫu là một phần được chọn từ nhóm đó. Chọn mẫu phù hợp giúp tiết kiệm thời gian và chi phí, nhưng mẫu thiên lệch có thể dẫn đến kết luận sai.

## 1. Tổng quan
Một câu hỏi phân tích thường hướng đến một nhóm người, sự vật hoặc giá trị rộng hơn những gì nhà phân tích có thể kiểm tra trực tiếp. Nhóm đầy đủ đó gọi là quần thể; dữ liệu thu thập từ một phần của nhóm tạo thành mẫu. Bài này thuộc Module 1, sau nội dung về dữ liệu không đủ và trước các khái niệm định lượng độ bất định của kết quả. Trọng tâm là xác định đúng nhóm cần hiểu và chọn mẫu sao cho có cơ hội phản ánh nhóm ấy.

## 2. Mục tiêu học tập
- [ ] Giải thích được quần thể và mẫu trong một câu hỏi phân tích.
- [ ] So sánh lợi ích và giới hạn của việc dùng mẫu thay cho toàn bộ quần thể.
- [ ] Mô tả cách lấy mẫu ngẫu nhiên giúp giảm thiên lệch mẫu.
- [ ] Vận dụng tiêu chí đại diện để đánh giá một mẫu khảo sát.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ bài [Dữ liệu không đủ: nhận biết và cách xử lý](./03-du-lieu-khong-du-va-cach-xu-ly.md): dữ liệu có thể thiếu hoặc không bao phủ hết đối tượng cần nghiên cứu. Hai câu hỏi hữu ích trước khi lấy mẫu là: “Ta muốn kết luận về ai hoặc điều gì?” và “Dữ liệu hiện có bao phủ nhóm đó đến đâu?”.

## 4. Thử đoán trước
1. Nếu muốn tìm hiểu cách mọi chủ mèo ở Canada chọn đồ chơi, khảo sát một vài cửa hàng có đủ để đại diện cho họ không? Vì sao?
2. Vì sao khảo sát chỉ bằng ứng dụng điện thoại có thể bỏ sót một số người?
3. Chọn ngẫu nhiên có nghĩa là mọi người trong quần thể chắc chắn được chọn không?

## 5. Kiến thức cốt lõi

### 5.1. Quần thể là nhóm cần tìm hiểu
**Population** (quần thể) là toàn bộ nhóm đối tượng liên quan đến câu hỏi phân tích. Trong một số ngữ cảnh, có thể dùng từ “tổng thể”; ở đây thống nhất gọi là quần thể. Một quần thể không nhất thiết là dân số theo nghĩa nhân khẩu học: nó có thể là tất cả đơn hàng trong một khoảng thời gian, tất cả sản phẩm của một dây chuyền, hoặc tất cả học sinh thuộc một cấp học tại một thành phố.

Ghi chú khóa học diễn đạt quần thể là tất cả giá trị dữ liệu có thể có trong một tập dữ liệu. Hiểu rộng theo câu hỏi, đó là toàn bộ các đối tượng hoặc giá trị mà ta muốn mô tả. Cần nêu ranh giới rõ: ai, ở đâu, thuộc thời gian nào và theo tiêu chí nào. Nếu ranh giới mơ hồ, mẫu tốt đến đâu cũng khó trả lời đúng câu hỏi.

### 5.2. Mẫu giúp suy luận về nhóm rộng hơn
**Sample** (mẫu) là một phần nhỏ được lấy từ quần thể để thu thập thông tin. Mục tiêu là dùng thông tin từ nhóm nhỏ này để đưa ra kết luận có cơ sở về toàn bộ quần thể. Ví dụ, để ước tính mức độ hài lòng của khách hàng trong một giai đoạn, tổ chức có thể hỏi một phần khách hàng thay vì tất cả.

| Khái niệm | Phạm vi | Câu hỏi cần đặt |
|---|---|---|
| Quần thể | Toàn bộ nhóm muốn hiểu | Ta muốn kết luận về ai hoặc điều gì? |
| Mẫu | Một phần được quan sát | Ai đã được chọn và ai có thể bị bỏ sót? |

### 5.3. Vì sao không phải lúc nào cũng thu thập toàn bộ?
Thu thập dữ liệu từ 100% quần thể có thể tốn nhiều thời gian và chi phí. Có khi không thể liên hệ mọi đối tượng, hoặc việc đo đạc từng trường hợp làm chậm quyết định. Một mẫu được chọn đúng cách có thể cho kết quả hữu ích tương đương với việc xem xét cả quần thể đối với mục tiêu thực tế, đồng thời giảm nguồn lực cần dùng.

Giả sử một tổ chức muốn biết loại đồ chơi nào được chủ mèo ở Canada ưa chuộng. Có hàng triệu chủ mèo ở Canada, nên khảo sát từng người sẽ khó thực hiện. Một mẫu được thiết kế tốt có thể giúp tổ chức tìm hiểu sở thích nhanh và ít tốn kém hơn.

### 5.4. Lấy mẫu ngẫu nhiên và thiên lệch
**Random sampling** (lấy mẫu ngẫu nhiên) là cách chọn sao cho mỗi thành viên trong quần thể có cơ hội như nhau được chọn. Chẳng hạn, chủ mèo sống trong căn hộ ở Ontario và chủ mèo sống ở nhà riêng tại Alberta đều có cơ hội tham gia như nhau, nếu cả hai nhóm đều nằm trong phạm vi nghiên cứu.

**Sampling bias** (thiên lệch mẫu) xảy ra khi cách chọn làm một số thành viên bị đại diện quá mức hoặc thiếu đại diện. Khảo sát chỉ những người có điện thoại thông minh có thể loại trừ người không có điện thoại thông minh. Kết quả khi đó có thể phản ánh người dùng điện thoại thông minh hơn là toàn bộ nhóm cần tìm hiểu. Lấy mẫu ngẫu nhiên nhằm giảm nguy cơ này, chứ không bảo đảm mọi sai lệch biến mất.

### 5.5. Quy trình chọn mẫu
Trước khi phân tích, xác định kích thước mẫu cần thu thập. Sau đó kiểm tra mẫu có phản ánh quần thể cần nghiên cứu và có phù hợp mục tiêu kinh doanh hay không. Kích thước mẫu và cách tính toán sẽ được tìm hiểu sâu hơn ở các bài tiếp theo.

```mermaid
flowchart LR
    A["Xác định quần thể"] --> B["Chọn mẫu phù hợp"]
    B --> C["Thu thập dữ liệu"]
    C --> D["Kiểm tra mức đại diện"]
    D --> E["Đưa ra kết luận có giới hạn"]
```

## 6. Giải thích chi tiết
Dùng mẫu là một sự đánh đổi. Ta thu thập ít dữ liệu hơn, nhờ vậy thường tiết kiệm thời gian và chi phí. Đổi lại, mẫu chỉ là một phần của quần thể nên kết quả luôn có mức không chắc chắn: nếu chọn một nhóm khác, kết quả có thể khác. Mẫu nhỏ thường khó bao quát các khác biệt trong quần thể, nhưng chỉ tăng số người tham gia cũng không tự khắc sửa được cách chọn sai.

Đại diện không đồng nghĩa với việc mẫu giống quần thể ở mọi đặc điểm. Trước hết, mẫu cần phù hợp câu hỏi. Nếu câu hỏi là sở thích đồ chơi của chủ mèo ở Canada, một khảo sát chỉ tại một cửa hàng ở Toronto không đủ cơ sở để đại diện cho mọi vùng hoặc mọi kiểu nơi ở. Nếu khảo sát trực tuyến, cần xem ai không truy cập được hoặc không có cơ hội nhìn thấy lời mời.

> [!TIP] Kiểm tra phạm vi
> Viết một câu mô tả quần thể trước khi mở khảo sát. Ghi rõ đối tượng, địa điểm và thời gian. Sau đó đối chiếu danh sách hoặc kênh tuyển người tham gia với mô tả đó.

Lấy mẫu ngẫu nhiên tạo cơ hội chọn công bằng giữa các thành viên trong quần thể đã xác định. Điều này giúp giảm khả năng nhà phân tích vô tình chỉ chọn những người dễ tiếp cận hoặc có quan điểm giống nhau. Tuy nhiên, nếu danh sách ban đầu đã bỏ sót một nhóm, tính ngẫu nhiên trong danh sách ấy không thể đưa nhóm bị thiếu trở lại. Vì vậy, cần xem cả cách lập khung chọn mẫu lẫn cách rút mẫu.

> [!WARNING] Đừng phóng đại kết quả
> Kết luận từ mẫu áp dụng cho quần thể mà mẫu được thiết kế để đại diện. Không tự động mở rộng kết luận sang mọi người ở một quốc gia, mọi khách hàng hoặc mọi thời điểm.

Mục tiêu kinh doanh cũng quan trọng. Mẫu có thể đại diện cho một quần thể rộng nhưng vẫn không trả lời đúng quyết định cần đưa ra. Chẳng hạn, doanh nghiệp chỉ cần hiểu trải nghiệm của khách hàng mới, trong khi mẫu chủ yếu gồm khách hàng lâu năm. Cần thống nhất câu hỏi, quần thể và cách chọn mẫu trước khi phân tích.

## 7. Ví dụ minh họa
Một nhóm nghiên cứu muốn biết bao nhiêu học sinh trung học cơ sở ở Helsinki sở hữu máy tính xách tay. Họ không thể khảo sát tất cả học sinh trong thành phố.

1. **Xác định câu hỏi:** cần ước tính tỷ lệ sở hữu máy tính xách tay.
2. **Xác định quần thể:** tất cả học sinh trung học cơ sở thuộc phạm vi Helsinki trong thời gian khảo sát.
3. **Chọn cách tiếp cận:** khảo sát một mẫu thay vì toàn bộ học sinh. Đây là sử dụng mẫu vì nhóm nhỏ được dùng để suy luận về nhóm đầy đủ.
4. **Kiểm tra khả năng đại diện:** nếu chỉ hỏi học sinh ở một trường, kết quả có thể không phản ánh những trường khác. Cần có cơ hội chọn học sinh từ các nhóm phù hợp trong quần thể.
5. **Giới hạn kết luận:** kết quả mô tả ước tính dựa trên mẫu, không phải phép đếm chắc chắn từng học sinh trong toàn thành phố.

Lý do dùng mẫu là không thể khảo sát toàn bộ đối tượng; lợi ích là tiết kiệm nguồn lực. Nhưng người phân tích cần kiểm tra cách chọn để tránh một số nhóm bị thiếu đại diện.

## 8. Thực hành
Một tổ chức muốn tìm hiểu loại đồ chơi được chủ mèo ở Canada ưa chuộng. Nhóm dự định đăng khảo sát trên một ứng dụng chỉ dành cho điện thoại thông minh. Hãy xác định quần thể, mẫu dự kiến, nguy cơ thiên lệch và một điều chỉnh có thể giúp mẫu phù hợp hơn.

- [ ] Viết rõ quần thể theo đối tượng và địa điểm.
- [ ] Nêu nhóm nào có cơ hội được trả lời khảo sát.
- [ ] Xác định ai có thể bị bỏ sót.
- [ ] Đề xuất cách tăng cơ hội đại diện của mẫu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Quần thể là chủ mèo ở Canada trong phạm vi câu hỏi. Mẫu dự kiến gồm những chủ mèo nhìn thấy và trả lời khảo sát qua ứng dụng điện thoại. Người không có điện thoại thông minh hoặc không dùng ứng dụng có thể bị loại trừ, tạo thiên lệch mẫu. Có thể bổ sung kênh khảo sát khác và chọn người tham gia từ nhiều khu vực, kiểu nơi ở và nhóm chủ mèo, đồng thời xác định trước kích thước mẫu cần thu thập.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm quần thể với mẫu** — quần thể là toàn bộ nhóm cần hiểu; mẫu là phần thực sự được quan sát.
- **Nhầm lấy mẫu ngẫu nhiên với khảo sát tự nguyện** — khảo sát tự nguyện chỉ nhận người chủ động phản hồi; không bảo đảm mọi thành viên có cơ hội như nhau.
- **Nhầm mẫu lớn với mẫu đại diện** — số người nhiều không sửa được việc một nhóm bị loại khỏi cách tuyển mẫu.
- **Nhầm kết quả mẫu với sự thật chắc chắn của quần thể** — mẫu hỗ trợ ước tính, nhưng vẫn có độ không chắc chắn và giới hạn phạm vi.

## 10. Giải thích bằng lời của bạn
Hãy viết câu trả lời ngắn vào ghi chú cá nhân:
1. Quần thể là gì trong một câu hỏi phân tích bạn quan tâm?
2. Vì sao tổ chức có thể chọn mẫu thay vì thu thập dữ liệu từ 100% quần thể?
3. Lấy mẫu ngẫu nhiên giúp giảm thiên lệch bằng cách nào?
4. Nêu một tình huống mà mẫu khảo sát có thể bỏ sót một nhóm người.

## 11. Câu hỏi ôn tập

### Câu 1
Một nhà phân tích cần biết có bao nhiêu học sinh trung học cơ sở ở Helsinki sở hữu máy tính xách tay. Vì không thể hỏi tất cả, họ khảo sát đủ học sinh để đưa ra kết luận về toàn thành phố. Khái niệm nào được mô tả?

A. Sử dụng mẫu  
B. Ý nghĩa thống kê  
C. Biên độ sai số  
D. Mức độ tin cậy  

**Đáp án:** A. **Giải thích:** Họ thu thập thông tin từ một phần học sinh để suy luận về nhóm đầy đủ, tức sử dụng mẫu. Các lựa chọn còn lại liên quan đến diễn giải kết quả thống kê, không mô tả việc chọn một phần quần thể.

### Câu 2
Điền vào chỗ trống: Lấy mẫu _____ xảy ra khi một số thành viên trong quần thể bị đại diện quá mức hoặc thiếu đại diện.

A. Ngẫu nhiên  
B. Trùng lặp  
C. Thiên lệch  
D. Toàn diện  

**Đáp án:** C. **Giải thích:** Thiên lệch mẫu là tình trạng một số thành viên hoặc nhóm bị đại diện không tương xứng. Lấy mẫu ngẫu nhiên nhằm giảm nguy cơ này; trùng lặp và toàn diện không phải tên của hiện tượng được mô tả.

### Câu 3
Một quần thể trong phân tích dữ liệu là gì?

A. Một vài đối tượng thuận tiện để phỏng vấn  
B. Toàn bộ nhóm liên quan đến câu hỏi phân tích  
C. Một bảng đã được làm sạch  
D. Chỉ các đối tượng đã trả lời khảo sát  

**Đáp án:** B. **Giải thích:** Quần thể là nhóm đầy đủ mà nhà phân tích muốn tìm hiểu. A và D mô tả một phần đối tượng; C mô tả trạng thái của dữ liệu, không phải phạm vi nhóm.

### Câu 4
Vì sao một tổ chức có thể sử dụng mẫu thay vì khảo sát 100% quần thể?

A. Mẫu luôn loại bỏ mọi sai số  
B. Mẫu bảo đảm mọi người đều trả lời  
C. Thu thập toàn bộ thường tốn thời gian và chi phí  
D. Mẫu khiến kết quả chắc chắn đúng hơn  

**Đáp án:** C. **Giải thích:** Thu thập dữ liệu từ toàn bộ quần thể có thể tốn thời gian và chi phí. Mẫu không xóa mọi sai số, không bảo đảm phản hồi đầy đủ và cũng không khiến kết quả chắc chắn đúng hơn.

### Câu 5
Chọn nhiều: Tổ chức muốn khảo sát chủ mèo ở Canada bằng một ứng dụng điện thoại thông minh. Những nhận định nào đúng?

A. Người không có điện thoại thông minh có thể bị bỏ sót  
B. Kênh khảo sát đó chắc chắn đại diện cho mọi chủ mèo  
C. Việc chỉ khảo sát qua ứng dụng có thể gây thiên lệch mẫu  
D. Cần xem mẫu có phù hợp với quần thể và mục tiêu hay không  

**Đáp án:** A, C, D. **Giải thích:** Kênh chỉ dùng ứng dụng có thể loại trừ người không có thiết bị hoặc không sử dụng ứng dụng, gây thiên lệch. Cần kiểm tra mức đại diện và mục tiêu. B sai vì không thể khẳng định chắc chắn đại diện.

### Câu 6
Lấy mẫu ngẫu nhiên nhằm giảm thiên lệch mẫu bằng cách tạo cơ hội chọn như nhau cho mỗi thành viên trong quần thể đã xác định.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là mục đích của lấy mẫu ngẫu nhiên. Cách này giảm nguy cơ thiên lệch nhưng không sửa được quần thể hoặc danh sách chọn mẫu đã bỏ sót thành viên.

### Câu 7
Một nhóm muốn khảo sát chủ mèo sống ở Ontario và Alberta. Nêu hai điều cần kiểm tra trước khi dùng kết quả mẫu để kết luận về quần thể.

**Đáp án:** Cần xác định rõ quần thể mục tiêu và kiểm tra cả chủ mèo ở hai tỉnh đều có cơ hội được chọn phù hợp. Cũng cần xem kênh tuyển người có loại trừ một nhóm nào không.

### Câu 8
Giải thích ngắn vì sao khảo sát một mẫu có thể tiết kiệm nguồn lực nhưng vẫn có giới hạn.

**Đáp án:** Mẫu đòi hỏi thu thập dữ liệu từ ít đối tượng hơn nên thường tiết kiệm thời gian và chi phí. Vì mẫu chỉ là một phần quần thể, kết quả có thể không đại diện hoàn toàn và luôn có độ không chắc chắn.

## 12. Tóm tắt kiến thức
- Quần thể là toàn bộ nhóm cần tìm hiểu; mẫu là một phần được quan sát.
- Mẫu giúp giảm thời gian và chi phí so với thu thập dữ liệu từ 100% quần thể.
- Mẫu chỉ hữu ích cho suy luận khi phù hợp với quần thể và mục tiêu phân tích.
- Lấy mẫu ngẫu nhiên tạo cơ hội chọn như nhau cho các thành viên trong quần thể đã xác định và giúp giảm thiên lệch.
- Mẫu nhỏ có thể làm tăng độ không chắc chắn; mẫu lớn vẫn có thể thiên lệch nếu một số nhóm bị bỏ sót.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate (Coursera), Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Biên độ sai số, mức tin cậy, khoảng tin cậy và ý nghĩa thống kê](./05-sai-so-muc-tin-cay-va-y-nghia-thong-ke.md) để tìm hiểu cách mô tả độ không chắc chắn khi dùng kết quả từ mẫu.
