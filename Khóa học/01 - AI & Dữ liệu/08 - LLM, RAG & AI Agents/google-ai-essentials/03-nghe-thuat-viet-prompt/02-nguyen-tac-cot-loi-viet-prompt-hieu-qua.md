---
id: "gai-ess--13"
title: "Nguyên tắc cốt lõi để viết prompt hiệu quả"
description: "Vận dụng năm bước viết lời nhắc rõ ràng, có ngữ cảnh và biết đánh giá để nhận kết quả hữu ích hơn."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "viet-prompt", "nang-suat-cong-viec"]
objectives:
  - "Giải thích mối liên hệ giữa chất lượng lời nhắc và mức độ hữu ích của đầu ra."
  - "Phân biệt lời nhắc chung chung với lời nhắc có nhiệm vụ và ngữ cảnh rõ."
  - "Liệt kê và vận dụng năm bước xây dựng, đánh giá, cải thiện lời nhắc."
  - "Tự kiểm tra kết quả theo độ chính xác, phù hợp và nhất quán."
prerequisites:
  - "Mô hình ngôn ngữ lớn và kỹ thuật tạo lời nhắc"
assessment: true
---

# Nguyên tắc cốt lõi để viết prompt hiệu quả

> [!SUMMARY] Tóm tắt nhanh
> Lời nhắc rõ nhiệm vụ, đủ ngữ cảnh và có tiêu chí đầu ra giúp AI tạo phản hồi sát nhu cầu hơn. Bài này trình bày năm bước để soạn, đánh giá và cải thiện lời nhắc trong công việc.

## 1. Tổng quan

Ở bài [Mô hình ngôn ngữ lớn và kỹ thuật tạo lời nhắc](./01-llm-va-ky-thuat-tao-loi-nhac.md), bạn đã làm quen với việc giao nhiệm vụ cho mô hình ngôn ngữ lớn bằng lời nhắc. Bài này tập trung vào cách làm cho yêu cầu dễ hiểu và có ích trong một tình huống cụ thể. Một lời nhắc thiếu thông tin có thể khiến phản hồi lệch mục tiêu, dù câu chữ trôi chảy. Bạn sẽ học cách xác định nhiệm vụ, thêm bối cảnh, đưa tham chiếu, kiểm tra kết quả rồi điều chỉnh.

## 2. Mục tiêu học tập

- [ ] Giải thích mối liên hệ giữa chất lượng lời nhắc và mức độ hữu ích của đầu ra.
- [ ] Phân biệt lời nhắc chung chung với lời nhắc có nhiệm vụ và ngữ cảnh rõ.
- [ ] Liệt kê và vận dụng năm bước xây dựng, đánh giá, cải thiện lời nhắc.
- [ ] Tự kiểm tra kết quả theo độ chính xác, phù hợp và nhất quán.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Mô hình ngôn ngữ lớn và kỹ thuật tạo lời nhắc](./01-llm-va-ky-thuat-tao-loi-nhac.md). Hãy nhớ rằng **prompt** (lời nhắc) là yêu cầu hoặc chỉ dẫn bạn cung cấp cho AI; **đầu ra** là nội dung AI phản hồi. Mô hình không tự biết mọi điều về mục tiêu, đối tượng hay sở thích riêng của bạn nếu bạn không nói rõ.

## 4. Thử đoán trước

1. Vì sao cùng một yêu cầu ngắn có thể tạo ra câu trả lời hữu ích cho người này nhưng không phù hợp với người khác?
2. Nếu cần bài đăng ngắn cho một sự kiện, thông tin nào nên được nêu trước?
3. Khi câu trả lời chưa đúng mục tiêu, bạn nên làm gì ngoài việc gửi lại nguyên văn yêu cầu?

## 5. Kiến thức cốt lõi

### 5.1. Chất lượng đầu vào ảnh hưởng đến đầu ra

Hãy hình dung bạn đang nấu ăn. Nguyên liệu tươi ngon thường giúp món ăn ngon hơn; thiếu nguyên liệu hoặc dùng nguyên liệu kém có thể khiến món ăn không đạt yêu cầu. Lời nhắc cũng tương tự: yêu cầu càng rõ và cụ thể thì đầu ra càng có cơ hội chính xác, liên quan và hữu ích. Nếu thiếu thông tin, AI có thể tạo phản hồi không phù hợp với điều bạn thực sự cần.

Đây là một nguyên tắc định hướng, không phải lời bảo đảm. Lời nhắc tốt giúp giảm sự mơ hồ, nhưng bạn vẫn cần xem xét nội dung AI tạo ra.

### 5.2. AI không tự biết ngữ cảnh cá nhân

Giả sử một người ăn chay hỏi bạn bè: “Tôi nên đi ăn ở nhà hàng nào tại San Francisco?” Người quen biết người hỏi có thể nhớ rằng họ ăn chay và ưu tiên món chay. Một công cụ AI không nhất thiết có thông tin cá nhân đó. Nếu chỉ hỏi “Nhà hàng nào ở San Francisco?”, phản hồi có thể liệt kê nơi không phù hợp.

Có thể làm rõ yêu cầu bằng câu: “Nhà hàng nào ở San Francisco có món ăn chay ngon?” Thông tin ăn chay ở đây là ngữ cảnh thiết yếu, không phải chi tiết trang trí. Quy tắc thực tế là hãy nêu những điều người hỗ trợ cần biết để chọn phương án phù hợp.

### 5.3. Năm bước xây dựng lời nhắc

**Context** (ngữ cảnh) là thông tin nền giúp AI hiểu mục tiêu, người đọc và các giới hạn. **Reference** (tham chiếu) là mẫu hoặc ví dụ để định hình phong cách. Năm bước dưới đây tạo thành một vòng làm việc: bạn có thể quay lại bất kỳ bước nào nếu phát hiện thiếu sót.

| Bước | Việc cần làm | Ví dụ với bài đăng lễ hội |
|---|---|---|
| Xác định nhiệm vụ | Nêu việc cần làm, vai trò mong muốn và định dạng đầu ra | Viết bài đăng mạng xã hội về lễ hội nhạc rock, tối đa 125 ký tự, có 5 hashtag |
| Cung cấp ngữ cảnh | Thêm mục tiêu, đối tượng và quy tắc liên quan | Đối tượng 21–35 tuổi, yêu indie rock; sự kiện có 12 ban nhạc trong 2 ngày |
| Tham chiếu và ví dụ | Cung cấp mẫu giúp AI hiểu phong cách mong muốn | “Lễ hội Indie Rock sắp diễn ra! Âm nhạc, ẩm thực, cắm trại! #IndieRocks” |
| Đánh giá kết quả | Kiểm tra độ chính xác, phù hợp và nhất quán | Xem nội dung có đúng sự kiện, đúng đối tượng và đúng giới hạn không |
| Lặp lại và cải thiện | Điều chỉnh điểm chưa ổn rồi gửi lại | Nếu giọng văn quá trang trọng, yêu cầu thân thiện hơn mà vẫn ngắn |

Quy trình có thể hình dung như sau:

```mermaid
flowchart LR
A["Xác định nhiệm vụ"] --> B["Cung cấp ngữ cảnh"]
B --> C["Thêm tham chiếu"]
C --> D["Đánh giá kết quả"]
D --> E["Điều chỉnh và lặp lại"]
```

### 5.4. Nhiệm vụ cụ thể hơn tạo đầu ra sát hơn

Giả sử ban tổ chức cần chủ đề cho một hội nghị công ty. Lời nhắc “Hãy tạo danh sách 5 chủ đề cho sự kiện” nêu số lượng nhưng chưa nói sự kiện thuộc loại nào, dành cho ai hay bàn về nội dung gì. AI có thể đề xuất chủ đề thiên về giải trí thay vì phù hợp với một hội nghị chuyên nghiệp.

Lời nhắc được cải thiện là: “Hãy tạo danh sách 5 chủ đề tiềm năng cho một hội nghị chuyên nghiệp về trải nghiệm khách hàng trong ngành khách sạn.” Câu này nêu rõ số lượng, tính chất chuyên nghiệp, trọng tâm và ngành. Nhờ đó, danh sách có khả năng liên quan hơn; người dùng vẫn cần xem xét từng đề xuất.

### 5.5. Hướng dẫn rõ, thêm ngữ cảnh, biết giới hạn

Một hướng dẫn rõ như “Hãy tạo danh sách 5 chủ đề hội nghị chuyên nghiệp về trải nghiệm khách hàng” dễ thực hiện hơn câu “Hãy đề xuất một số chủ đề sự kiện”. Tương tự, “Hội nghị chuyên nghiệp về ngành khách sạn” cung cấp phạm vi cụ thể hơn “Hội nghị về khách hàng”.

Cũng cần biết giới hạn về dữ liệu thời gian thực. Nếu AI không được nối với nguồn cập nhật, nó không thể tự truy cập dữ liệu mới nhất. Khi câu hỏi phụ thuộc vào thông tin hiện thời, cần dùng nguồn cập nhật phù hợp và kiểm tra lại.

## 6. Giải thích chi tiết

### Tách yêu cầu thành thành phần

Một lời nhắc có thể nêu nhiệm vụ chính, vai trò, ngữ cảnh và định dạng đầu ra. Không phải việc nào cũng cần đủ mọi chi tiết với độ dài như nhau. Với yêu cầu nhỏ, một câu ngắn có thể đủ; với nội dung hướng đến một nhóm cụ thể, thông tin về đối tượng và mục tiêu thường quan trọng hơn.

Chẳng hạn, “Viết bài đăng về lễ hội” thiếu giới hạn và người đọc. Thêm “dành cho người yêu nhạc indie rock, tối đa 125 ký tự, gồm 5 hashtag” làm rõ cả đối tượng lẫn dạng kết quả. Con số 125 ký tự và 5 hashtag ở đây là yêu cầu của ví dụ trong tài liệu khóa học, không phải quy tắc chung cho mọi bài đăng.

### Vai trò và định dạng

Vai trò giúp diễn đạt góc nhìn mong muốn, chẳng hạn yêu cầu AI hỗ trợ như một biên tập viên hoặc người lên ý tưởng. Định dạng giúp đầu ra dễ dùng: danh sách, đoạn văn, bảng hoặc số lượng mục cụ thể. Vai trò không biến AI thành chuyên gia có trải nghiệm thật; hãy xem đó là chỉ dẫn về cách tổ chức câu trả lời.

> [!TIP] Mẹo
> Trước khi gửi, hãy tự hỏi: “Người chưa biết dự án này có hiểu tôi cần gì không?” Nếu chưa, bổ sung mục tiêu, người nhận hoặc tiêu chí thành công.

### Đánh giá không chỉ là đọc cho trôi chảy

Phản hồi có thể nghe hợp lý nhưng vẫn sai chi tiết, bỏ sót yêu cầu hoặc không nhất quán. Hãy kiểm tra xem nó có trả lời đúng nhiệm vụ, phù hợp đối tượng và tuân thủ giới hạn đã nêu không. Với dữ kiện quan trọng, đối chiếu với tài liệu đáng tin cậy thay vì dựa vào giọng văn tự tin.

> [!WARNING] Dữ liệu mới
> Khi câu hỏi cần thông tin thời gian thực, đừng mặc định AI đã có dữ liệu cập nhật. Hãy nêu rõ dữ liệu cần dùng, kết nối công cụ hoặc nguồn phù hợp nếu có, rồi xác minh kết quả.

### Lặp lại là một phần của quy trình

Prompt engineering (kỹ thuật thiết kế lời nhắc) thường là quá trình thử, xem phản hồi và điều chỉnh. Nếu kết quả quá dài, bổ sung giới hạn độ dài. Nếu giọng điệu chưa phù hợp, mô tả phong cách mong muốn. Nếu AI hiểu nhầm đối tượng, thêm ngữ cảnh. Mỗi lần điều chỉnh nên nhắm vào một điểm cụ thể để bạn thấy thay đổi nào giúp cải thiện kết quả.

Bạn cũng có thể lưu lời nhắc đã cho kết quả phù hợp để dùng lại. Khi dùng lại, hãy kiểm tra xem mục tiêu, đối tượng và dữ kiện của nhiệm vụ mới có khác trước không; một mẫu tốt vẫn cần điều chỉnh theo hoàn cảnh.

## 7. Ví dụ minh họa

Dưới đây là ví dụ chạy qua đủ năm bước cho bài đăng về lễ hội nhạc rock. Đây là tình huống minh họa dựa trên các yêu cầu trong tài liệu khóa học.

**Bước 1 — Xác định nhiệm vụ.** Cần một bài đăng mạng xã hội giới thiệu lễ hội. Giới hạn là tối đa 125 ký tự và có 5 hashtag. Các yêu cầu này cho biết sản phẩm đầu ra và ranh giới cần tuân thủ.

**Bước 2 — Cung cấp ngữ cảnh.** Đối tượng là người 21–35 tuổi yêu thích indie rock. Sự kiện có 12 ban nhạc và diễn ra trong 2 ngày. Thông tin này giúp định hướng nội dung và người đọc.

**Bước 3 — Đưa tham chiếu.** Mẫu phong cách: “Lễ hội Indie Rock sắp diễn ra! Âm nhạc, ẩm thực, cắm trại! #IndieRocks”. Mẫu gợi không khí gần gũi, tập trung vào trải nghiệm; không bắt buộc phải sao chép nguyên văn.

**Bước 4 — Đánh giá.** Kiểm tra số ký tự, số hashtag, việc nhắc đúng tính chất sự kiện và giọng văn phù hợp. Nếu có thông tin thực tế như địa điểm hoặc lịch diễn, cần cung cấp và xác minh riêng; ví dụ không tự suy đoán những dữ kiện này.

**Bước 5 — Lặp lại.** Nếu bài viết quá quảng cáo, yêu cầu giọng văn tự nhiên hơn. Nếu bỏ sót số ngày diễn ra, nhắc AI đưa chi tiết đó vào. Sau mỗi lần sửa, kiểm tra lại toàn bộ yêu cầu chứ không chỉ phần vừa điều chỉnh.

Lời nhắc mẫu:

```text
Viết một bài đăng mạng xã hội giới thiệu lễ hội nhạc rock, tối đa 125 ký tự và có 5 hashtag. Đối tượng là người 21–35 tuổi yêu thích indie rock. Sự kiện có 12 ban nhạc trong 2 ngày. Dùng giọng văn gần gũi, gợi không khí âm nhạc, ẩm thực và cắm trại như mẫu: “Lễ hội Indie Rock sắp diễn ra! Âm nhạc, ẩm thực, cắm trại! #IndieRocks”. Sau khi tạo, tự kiểm tra giới hạn và số hashtag.
```

Đây là một yêu cầu có đủ nhiệm vụ, ngữ cảnh, tham chiếu và định dạng. Phần đánh giá vẫn là việc người dùng thực hiện khi xem đầu ra.

## 8. Thực hành

Chọn một việc thật bạn thường làm, chẳng hạn viết email cập nhật tiến độ, tóm tắt cuộc họp hoặc chuẩn bị thông báo nội bộ. Tự viết lời nhắc, sau đó tự chấm bằng checklist:

- [ ] Tôi nêu rõ nhiệm vụ chính cần AI hỗ trợ.
- [ ] Tôi nêu vai trò hoặc góc nhìn mong muốn nếu việc đó hữu ích.
- [ ] Tôi cung cấp mục tiêu, người đọc và ngữ cảnh cần thiết.
- [ ] Tôi mô tả định dạng, độ dài hoặc quy tắc đầu ra.
- [ ] Tôi đưa ví dụ tham chiếu nếu cần một phong cách cụ thể.
- [ ] Tôi biết mình sẽ kiểm tra độ chính xác, phù hợp và nhất quán ra sao.
- [ ] Tôi xác định được điều cần sửa nếu kết quả chưa đạt.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời nhắc mẫu cho email cập nhật tiến độ:

Lời nhắc mẫu:

```text
Soạn email cập nhật tiến độ dự án cho nhóm nội bộ. Mục tiêu là nêu việc đã hoàn thành, việc đang chờ và bước tiếp theo. Người đọc là đồng nghiệp không theo sát từng ngày. Dùng giọng văn rõ ràng, lịch sự; chia thành ba mục ngắn và không tự thêm số liệu hoặc ngày tháng chưa được cung cấp. Dựa trên thông tin tôi gửi sau đây: [dán thông tin dự án].
```

Lời nhắc này xác định nhiệm vụ, người đọc, mục tiêu, giọng văn và định dạng. Khi nhận kết quả, hãy kiểm tra xem nội dung có tự thêm thông tin không và có phân biệt rõ việc đã xong với việc còn chờ không. Thay phần trong ngoặc bằng thông tin phù hợp trước khi sử dụng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm có nêu số lượng với đã mô tả đủ nhiệm vụ** — “5 chủ đề” chỉ cho biết số mục; cần nói chủ đề về việc gì và dành cho bối cảnh nào.
- **Nhầm AI tự biết người dùng với AI có ngữ cảnh** — thông tin ăn chay, đối tượng đọc hay mục tiêu cần được nêu nếu ảnh hưởng đến câu trả lời.
- **Nhầm lời nhắc dài với lời nhắc rõ** — chỉ thêm chi tiết liên quan; nội dung rườm rà hoặc mâu thuẫn cũng làm yêu cầu khó hiểu.
- **Nhầm câu trả lời trôi chảy với câu trả lời đã được kiểm chứng** — cần rà độ chính xác, phù hợp và nhất quán, nhất là dữ kiện quan trọng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vài câu vào ghi chú cá nhân để củng cố cách hiểu:

1. Vì sao chất lượng đầu vào ảnh hưởng đến chất lượng đầu ra? Hãy giải thích bằng một tình huống.
2. Trong công việc bạn thường làm, ngữ cảnh nào AI khó tự biết?
3. Hãy kể lại năm bước viết và cải thiện lời nhắc theo thứ tự.
4. Bạn sẽ kiểm tra điều gì trước khi dùng phản hồi AI?

## 11. Câu hỏi ôn tập

### Câu 1

Nguyên tắc “chất lượng đầu vào quyết định chất lượng đầu ra” gợi ý điều gì khi viết lời nhắc?

A. Lời nhắc càng rõ và cụ thể thì đầu ra càng có cơ hội phù hợp  
B. Lời nhắc dài luôn tạo ra câu trả lời chính xác  
C. AI có thể tự suy ra mọi thông tin cá nhân còn thiếu  
D. Chỉ cần nêu định dạng, không cần nêu nhiệm vụ  

**Đáp án:** A. **Giải thích:** Yêu cầu rõ giúp giảm mơ hồ. Độ dài tự nó không bảo đảm chất lượng; AI cũng không tự biết mọi ngữ cảnh cá nhân, và định dạng không thay thế nhiệm vụ.

### Câu 2

Giả sử một người ăn chay muốn tìm nơi ăn ở San Francisco. Câu nào cung cấp thông tin quan trọng để gợi ý phù hợp hơn?

A. “Có địa điểm nào nổi tiếng không?”  
B. “Nhà hàng nào ở San Francisco có món ăn chay ngon?”  
C. “Hãy kể về lịch sử San Francisco.”  
D. “Nêu tên một nhà hàng bất kỳ.”  

**Đáp án:** B. **Giải thích:** Câu B nêu cả địa điểm lẫn nhu cầu ăn chay. Các lựa chọn khác không làm rõ tiêu chí món ăn phù hợp.

### Câu 3

Lời nhắc nào phù hợp nhất khi tìm chủ đề cho hội nghị chuyên nghiệp về ngành khách sạn?

A. “Gợi ý vài ý tưởng vui.”  
B. “Hãy tạo danh sách chủ đề.”  
C. “Hãy tạo danh sách 5 chủ đề tiềm năng cho một hội nghị chuyên nghiệp về trải nghiệm khách hàng trong ngành khách sạn.”  
D. “Viết về một sự kiện bất kỳ.”  

**Đáp án:** C. **Giải thích:** Câu C xác định số lượng, tính chất hội nghị, trọng tâm và ngành. Các câu còn lại thiếu phạm vi hoặc mục tiêu cụ thể.

### Câu 4

Khi viết bài đăng lễ hội cho một nhóm người đọc cụ thể (chọn nhiều), những thông tin nào có thể giúp AI định hướng nội dung?

A. Đối tượng dự kiến  
B. Mục tiêu bài đăng  
C. Quy tắc về độ dài hoặc định dạng  
D. Một dữ kiện cá nhân không liên quan đến bài đăng  

**Đáp án:** A, B, C. **Giải thích:** Đối tượng, mục tiêu và quy tắc đầu ra đều có thể tác động đến cách viết. Thông tin không liên quan không giúp làm rõ nhiệm vụ.

### Câu 5

Đúng hay sai: Nếu AI chưa được nối với nguồn cập nhật, có thể mặc định rằng nó truy cập được dữ liệu thời gian thực.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không nên mặc định AI có dữ liệu thời gian thực khi chưa được nối với nguồn cập nhật. Thông tin hiện thời cần được lấy và kiểm tra từ nguồn thích hợp.

### Câu 6

Trong năm bước xây dựng lời nhắc, bước nào dùng ví dụ mẫu để AI hiểu phong cách mong muốn?

A. Đánh giá kết quả  
B. Cung cấp ngữ cảnh  
C. Lặp lại và cải thiện  
D. Tham chiếu và ví dụ  

**Đáp án:** D. **Giải thích:** Tham chiếu giúp định hướng phong cách. Ngữ cảnh cung cấp thông tin nền; đánh giá và lặp lại diễn ra sau khi có phản hồi.

### Câu 7

Bạn sẽ đánh giá một phản hồi AI theo những tiêu chí nào, và xử lý ra sao nếu nó chưa đạt?

**Đáp án:** Tôi kiểm tra phản hồi có chính xác, phù hợp với mục tiêu và nhất quán với yêu cầu hay không. Nếu chưa đạt, tôi xác định điểm thiếu, bổ sung ngữ cảnh hoặc điều chỉnh chỉ dẫn rồi đánh giá lại kết quả mới.

## 12. Tóm tắt kiến thức

- Chất lượng lời nhắc ảnh hưởng đến mức độ chính xác và hữu ích của đầu ra; thiếu thông tin có thể dẫn đến phản hồi không phù hợp.
- Hãy nêu nhiệm vụ cụ thể, ngữ cảnh cần thiết, người đọc và định dạng mong muốn.
- Năm bước gồm xác định nhiệm vụ, cung cấp ngữ cảnh, tham chiếu và ví dụ, đánh giá kết quả, lặp lại và cải thiện.
- Đánh giá đầu ra về độ chính xác, phù hợp và nhất quán; kiểm tra dữ kiện quan trọng bằng nguồn đáng tin cậy.
- Lưu lời nhắc hiệu quả để tái sử dụng, nhưng điều chỉnh theo nhiệm vụ mới.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google AI Essentials.
- Khái niệm nên tự tra cứu thêm: prompt engineering, context, reference, đánh giá đầu ra AI.

## 14. Bài học tiếp theo

Tiếp tục với [Bảy chức năng của LLM: tạo, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề](./03-bay-chuc-nang-cua-llm.md) để nhận diện các loại nhiệm vụ khác nhau mà lời nhắc có thể giao cho mô hình ngôn ngữ lớn.
