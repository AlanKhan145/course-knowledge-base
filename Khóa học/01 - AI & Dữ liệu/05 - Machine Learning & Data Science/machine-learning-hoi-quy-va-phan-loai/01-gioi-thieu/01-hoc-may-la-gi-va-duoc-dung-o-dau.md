---
id: "ml-sml--01"
title: "Học máy là gì và được dùng ở đâu"
description: "Giải thích học máy, nhận diện các ứng dụng quen thuộc và phân biệt bài toán phù hợp với lập trình quy tắc."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "tri-tue-nhan-tao", "ung-dung", "du-lieu"]
objectives:
  - "Giải thích học máy bằng lời của mình và đặt nó trong lĩnh vực trí tuệ nhân tạo."
  - "Liệt kê các ứng dụng phổ biến của học máy trong đời sống và công việc."
  - "So sánh tác vụ có thể giải bằng quy tắc rõ ràng với tác vụ thường cần học từ dữ liệu."
  - "Nêu mục tiêu của trí tuệ nhân tạo tổng quát và giới hạn của cách tiếp cận này."
prerequisites:
  - "Khuyến nghị biết Python cơ bản và đại số phổ thông"
assessment: true
---

# Học máy là gì và được dùng ở đâu

> [!SUMMARY] Tóm tắt nhanh
> Học máy giúp máy tính tìm ra cách xử lý một nhiệm vụ từ dữ liệu thay vì phải viết sẵn mọi quy tắc. Bài này giới thiệu khái niệm, những nơi thường gặp học máy và lý do cách tiếp cận đó hữu ích.

## 1. Tổng quan

Máy tính làm tốt những việc có thể mô tả thành quy tắc rõ ràng, chẳng hạn tìm đường ngắn nhất giữa hai địa điểm. Nhưng nhiều nhiệm vụ đời thực có quá nhiều biến thể để con người liệt kê từng quy tắc, như nhận ra lời nói hay phân biệt thư rác. Học máy cung cấp cách để máy tính rút ra mẫu từ dữ liệu và dùng mẫu đó cho những trường hợp mới. Đây là bài mở đầu của khóa, trước khi ta phân biệt các kiểu học và đi sâu vào hồi quy, phân loại.

## 2. Mục tiêu học tập

- [ ] Giải thích học máy bằng lời của mình và đặt nó trong lĩnh vực trí tuệ nhân tạo.
- [ ] Liệt kê các ứng dụng phổ biến của học máy trong đời sống và công việc.
- [ ] So sánh tác vụ có thể giải bằng quy tắc rõ ràng với tác vụ thường cần học từ dữ liệu.
- [ ] Nêu mục tiêu của trí tuệ nhân tạo tổng quát và giới hạn của cách tiếp cận này.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết Python cơ bản và đại số phổ thông, nhưng bài giải thích đủ để học độc lập. Hai ý cần nhớ: máy tính thực hiện chỉ dẫn do con người hoặc chương trình cung cấp; dữ liệu là các ví dụ hay quan sát mà ta có thể dùng để mô tả một nhiệm vụ.

## 4. Thử đoán trước

1. Vì sao tìm đường ngắn nhất thường dễ viết quy tắc hơn nhận diện lời nói?
2. Khi hộp thư tự đánh dấu thư rác, hệ thống có thể dựa vào những dấu hiệu nào?
3. Học máy và trí tuệ nhân tạo có phải là hai tên gọi cho cùng một lĩnh vực không?

## 5. Kiến thức cốt lõi

### 5.1. Học máy là gì?

**Machine learning** (học máy) là lĩnh vực nghiên cứu cách giúp máy tính học từ dữ liệu để thực hiện nhiệm vụ mà không cần con người lập trình tường minh mọi quy tắc cho từng trường hợp. “Học” ở đây không có nghĩa máy có ý thức. Máy điều chỉnh một mô hình dựa trên ví dụ, rồi dùng mô hình đó để đưa ra dự đoán hoặc quyết định.

Ví dụ minh họa: thay vì viết danh sách mọi từ, địa chỉ gửi và cách viết có thể xuất hiện trong thư rác, ta cung cấp cho hệ thống nhiều thư đã được gắn nhãn “rác” hoặc “không rác”. Hệ thống tìm những dấu hiệu có ích trong các ví dụ đó. Sau này, khi gặp một thư mới, nó ước lượng thư thuộc nhóm nào.

Học máy phát triển như một nhánh của **artificial intelligence** (trí tuệ nhân tạo, AI). AI là lĩnh vực rộng hướng tới xây dựng hệ thống có thể thực hiện những nhiệm vụ thường đòi hỏi năng lực trí tuệ. Học máy là một cách tiếp cận trong AI: thay vì mô tả toàn bộ hành vi bằng quy tắc viết tay, ta để hệ thống học một phần hành vi từ dữ liệu.

### 5.2. Vì sao cần học từ dữ liệu?

Một số bài toán có quy tắc gọn và chính xác. Với bản đồ đường đi, hệ thống có thể biểu diễn giao lộ và tuyến đường, rồi tìm đường ngắn nhất từ A đến B bằng thuật toán. Kết quả được suy ra từ cấu trúc đã biết.

Nhiều nhiệm vụ khác khó mô tả bằng một tập quy tắc hữu hạn. Ảnh khuôn mặt thay đổi theo góc chụp, ánh sáng, biểu cảm và vật che. Giọng nói thay đổi theo người nói, giọng địa phương và tiếng ồn. Một câu tìm kiếm có thể diễn đạt cùng nhu cầu bằng nhiều cách. Trong những trường hợp ấy, quy tắc viết tay dễ bỏ sót biến thể. Học máy tận dụng các ví dụ để tìm mẫu chung, dù vẫn cần dữ liệu phù hợp và đánh giá cẩn thận.

| Đặc điểm | Quy tắc lập trình trực tiếp | Học máy |
|---|---|---|
| Cách tạo lời giải | Con người viết rõ các bước hoặc điều kiện | Mô hình được điều chỉnh từ dữ liệu |
| Hợp với | Quy trình ổn định, luật rõ | Mẫu khó mô tả hết, có nhiều ví dụ |
| Ví dụ | Tìm đường ngắn nhất trên bản đồ | Nhận diện lời nói trong nhiều giọng |
| Điểm cần chú ý | Quy tắc phải cập nhật khi tình huống đổi | Dữ liệu và dự đoán có thể sai |

### 5.3. Học máy xuất hiện ở đâu?

Các ứng dụng quen thuộc thường hỗ trợ một phần trong quy trình, thay vì tự giải quyết trọn vẹn mọi vấn đề:

- **Xếp hạng trang web:** khi tìm kiếm trên Google, Bing hoặc Baidu, hệ thống sắp xếp trang để đưa kết quả có vẻ phù hợp lên trước. Xếp hạng cần kết hợp nhiều tín hiệu; học máy có thể giúp ước lượng mức liên quan.
- **Nhận diện hình ảnh và gán nhãn:** dịch vụ ảnh có thể nhận diện khuôn mặt và gợi ý gắn thẻ khi bạn tải ảnh lên Instagram hoặc Snapchat. Gợi ý vẫn cần được kiểm tra; nhận diện không đồng nghĩa hệ thống biết chắc danh tính.
- **Gợi ý phim:** sau khi xem phim, dịch vụ có thể đề xuất phim tương tự dựa trên sở thích thể hiện qua hoạt động xem và lựa chọn. “Tương tự” có thể là cùng chủ đề hoặc phù hợp với mẫu sở thích, không nhất thiết giống hệt.
- **Chuyển giọng nói thành văn bản:** điện thoại nhận tín hiệu âm thanh và tạo văn bản, giúp nhập liệu nhanh. Kết quả có thể sai khi lời nói không rõ hoặc môi trường ồn.
- **Đánh dấu thư rác:** hệ thống phân loại thư email để tự động đưa thư đáng ngờ vào mục thư rác.
- **Y tế:** mô hình có thể hỗ trợ bác sĩ xem hình ảnh y tế, chẳng hạn ảnh X-quang, để tìm dấu hiệu cần chú ý. Đây là công cụ hỗ trợ quyết định chuyên môn, không tự thay thế bác sĩ.
- **Thị giác máy tính:** lĩnh vực giúp máy tính xử lý và hiểu hình ảnh hoặc video; ứng dụng có thể gồm an ninh, giám sát và nhận diện khuôn mặt.

### 5.4. Từ nhiệm vụ hẹp tới AGI

**Artificial general intelligence** (trí tuệ nhân tạo tổng quát, AGI) là mục tiêu xây dựng máy móc có khả năng thực hiện mọi nhiệm vụ trí tuệ mà con người có thể làm. Đây là mục tiêu rộng hơn nhiều so với một mô hình chỉ nhận diện thư rác hoặc gợi ý phim.

Một hướng tiếp cận được nêu trong tài liệu khóa học là dùng thuật toán học tập lấy cảm hứng từ cách hoạt động của não bộ con người. Ý tưởng này có sức hấp dẫn vì não có thể học từ trải nghiệm. Tuy vậy, lấy cảm hứng từ não không có nghĩa mô hình máy tính hoạt động giống hệt não, và riêng ý tưởng đó chưa chứng minh rằng AGI đã đạt được hay chắc chắn sẽ đạt được.

## 6. Giải thích chi tiết

### Dữ liệu, mô hình và dự đoán

Trong cách nhìn đơn giản, ta có các ví dụ đầu vào, một mục tiêu cần thực hiện và một mô hình. Mô hình là cấu trúc tính toán được điều chỉnh để nối đầu vào với đầu ra hữu ích. Với thư rác, đầu vào có thể là nội dung và đặc điểm của thư; đầu ra là nhãn dự đoán. Với gợi ý phim, đầu ra có thể là thứ tự ưu tiên các phim để giới thiệu.

```mermaid
flowchart LR
A["Ví dụ dữ liệu"] --> B["Học mẫu"]
B --> C["Mô hình"]
D["Trường hợp mới"] --> C
C --> E["Dự đoán hoặc gợi ý"]
```

Mô hình không “nhớ” mọi tình huống theo cách con người hiểu. Nó sử dụng những quan hệ đã rút ra trong quá trình học. Vì thế, nếu ví dụ không đại diện cho trường hợp mới, dự đoán có thể kém. Ta cần xem xét nguồn dữ liệu, chất lượng nhãn và cách dùng kết quả.

> [!TIP] Mẹo
> Khi gặp một ứng dụng, hãy hỏi: hệ thống nhận đầu vào gì, tạo đầu ra gì, và ví dụ nào có thể giúp nó học? Ba câu hỏi này làm rõ vai trò thực tế của học máy.

### Khi nào quy tắc trực tiếp có thể tốt hơn?

Không phải bài toán nào cũng cần học máy. Nếu quy tắc rõ, ổn định và có thể kiểm tra đầy đủ, lập trình trực tiếp thường dễ giải thích và kiểm soát. Ví dụ, nếu một quy trình yêu cầu đổi đơn vị theo công thức cố định, ta không cần thu thập hàng nghìn ví dụ để mô hình tự tìm ra phép đổi.

Học máy hữu ích khi quy tắc khó liệt kê, có nhiều biến thể và ta có dữ liệu đại diện. Tuy nhiên, học máy không tự biến dữ liệu thiếu thành hiểu biết đáng tin cậy. Dữ liệu thiên lệch, sai nhãn hoặc khác với tình huống triển khai có thể dẫn tới kết quả sai. Một hệ thống hữu ích còn cần được kiểm tra, giám sát và dùng đúng phạm vi.

> [!WARNING] Cảnh báo
> “Máy tự học” không có nghĩa là con người không cần làm gì. Con người vẫn chọn nhiệm vụ, thu thập và chuẩn bị dữ liệu, quyết định cách đánh giá, rồi chịu trách nhiệm về cách dùng dự đoán.

### Học máy không đồng nghĩa với trí thông minh toàn diện

Một hệ thống có thể làm rất tốt một nhiệm vụ hẹp mà không hiểu thế giới như con người. Bộ lọc thư rác không vì thế mà biết trò chuyện, lái xe hay chẩn đoán mọi bệnh. Tương tự, việc một hệ thống xử lý ảnh X-quang không chứng minh nó có năng lực trí tuệ tổng quát.

Mục tiêu AGI đặt ra câu hỏi rộng về năng lực trên nhiều nhiệm vụ trí tuệ. Học máy là một nền tảng quan trọng của nhiều hệ thống AI hiện đại, nhưng không phải mọi ứng dụng học máy đều tiến gần trực tiếp tới AGI. Học sâu và mạng nơ-ron là một nhóm phương pháp thường được lấy cảm hứng phần nào từ não; các bài sau của khóa tập trung vào hồi quy và phân loại, chưa xây dựng một hệ thống AGI.

## 7. Ví dụ minh họa

Giả sử một dịch vụ email muốn giảm số thư quảng cáo không mong muốn xuất hiện trong hộp thư chính.

1. **Xác định nhiệm vụ:** với mỗi thư đến, hệ thống cần gợi ý nhãn “thư rác” hoặc “không phải thư rác”. Đây là phân loại hai nhóm.
2. **Chọn đầu vào:** có thể xem xét tiêu đề, nội dung, thông tin người gửi và các dấu hiệu khác. Ta không cần đặt quy tắc kiểu “nếu có từ X thì luôn là rác”, vì từ đó cũng có thể xuất hiện trong thư bình thường.
3. **Dùng ví dụ:** người dùng hoặc quy trình kiểm duyệt đã gắn nhãn cho các thư trước đó. Mô hình dùng các ví dụ này để học những tổ hợp dấu hiệu thường đi cùng mỗi nhãn.
4. **Xử lý thư mới:** mô hình nhận thư chưa thấy và dự đoán nhãn. Nếu dự đoán là thư rác, hệ thống có thể chuyển thư sang thư mục tương ứng.
5. **Kiểm tra và điều chỉnh:** thư quan trọng vẫn có thể bị phân loại sai. Ta cần xem các lỗi và cập nhật cách xây dựng, dữ liệu hoặc quy trình kiểm tra.

Lý do chọn học máy là thư có nhiều cách viết và người gửi mới liên tục xuất hiện. Quy tắc thủ công có thể hữu ích như một phần của hệ thống, nhưng khó bao quát mọi biến thể. Mô hình tạo gợi ý; người dùng vẫn có thể báo thư bị phân loại nhầm để hệ thống được cải thiện.

## 8. Thực hành

**Đề bài:** Chọn một ứng dụng trong danh sách sau: xếp hạng kết quả tìm kiếm, gợi ý phim, chuyển giọng nói thành văn bản, hỗ trợ xem ảnh y tế. Viết 3–5 câu trả lời: đầu vào là gì, đầu ra là gì, vì sao quy tắc viết tay có thể khó bao quát, và một lỗi cần kiểm tra.

- [ ] Tôi đã nêu rõ đầu vào.
- [ ] Tôi đã mô tả đầu ra hoặc nhiệm vụ.
- [ ] Tôi đã giải thích vì sao dữ liệu có thể hữu ích.
- [ ] Tôi đã nêu ít nhất một giới hạn hoặc lỗi có thể gặp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ với chuyển giọng nói thành văn bản: đầu vào là tín hiệu âm thanh từ người nói; đầu ra là chuỗi chữ. Một từ có thể được phát âm khác nhau theo người nói, giọng địa phương và tiếng ồn, nên liệt kê mọi quy tắc phát âm có thể gặp sẽ khó. Dữ liệu âm thanh kèm văn bản giúp mô hình học các mẫu liên hệ. Hệ thống vẫn có thể nghe nhầm tên riêng hoặc từ trong môi trường ồn, vì vậy người dùng nên xem lại văn bản trước khi gửi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm học máy với AI** — AI là lĩnh vực rộng về hệ thống thực hiện nhiệm vụ trí tuệ; học máy là một cách xây dựng hệ thống AI bằng cách học mẫu từ dữ liệu.
- **Nhầm học với hiểu như con người** — mô hình điều chỉnh tính toán từ ví dụ; không nên suy ra rằng nó có ý thức hay hiểu mọi ngữ cảnh.
- **Nhầm dự đoán với sự thật chắc chắn** — đầu ra của hệ thống có thể sai, nên cần xét độ phù hợp với nhiệm vụ và kiểm tra khi hậu quả quan trọng.
- **Nhầm mọi bài toán đều cần học máy** — quy trình có quy tắc cố định thường có thể được lập trình trực tiếp và dễ kiểm soát hơn.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân bốn câu sau:

1. Học máy là gì, nếu chỉ được giải thích trong một câu?
2. Nêu một khác biệt giữa học máy và việc lập trình sẵn từng quy tắc.
3. Chọn một ứng dụng quen thuộc và mô tả đầu vào cùng đầu ra của nó.
4. AGI hướng tới năng lực nào, và vì sao một ứng dụng hẹp chưa phải AGI?

## 11. Câu hỏi ôn tập

### Câu 1

Học máy được mô tả phù hợp nhất như thế nào?

A. Một cách giúp máy tính học mẫu từ dữ liệu thay vì viết tường minh mọi quy tắc  
B. Một bộ quy tắc cố định luôn tạo kết quả đúng cho mọi nhiệm vụ  
C. Một loại phần cứng dùng riêng để lưu trữ hình ảnh và âm thanh  
D. Khả năng máy tính có ý thức và suy nghĩ giống con người  

**Đáp án:** A. **Giải thích:** Học máy điều chỉnh mô hình dựa trên dữ liệu. B bỏ qua việc học từ ví dụ, C nói về phần cứng, còn D gán cho máy tính năng lực không nằm trong định nghĩa.

### Câu 2

Học máy phát triển như một nhánh của lĩnh vực nào?

A. Khoa học địa chất  
B. Trí tuệ nhân tạo  
C. Thiết kế đồ họa  
D. Kế toán tài chính  

**Đáp án:** B. **Giải thích:** Học máy là một lĩnh vực con trong AI. Các lựa chọn khác không phải lĩnh vực bao quát của học máy.

### Câu 3

Ứng dụng nào dưới đây có thể dùng học máy để hỗ trợ người dùng?

A. Chỉ đổi màu nền điện thoại theo nút bấm  
B. Chỉ cộng hai số theo quy tắc số học  
C. Gợi ý phim dựa trên sở thích thể hiện qua hoạt động xem  
D. Chỉ hiển thị một dòng chữ được cài sẵn  

**Đáp án:** C. **Giải thích:** Gợi ý phim có thể tìm mẫu từ lựa chọn và hoạt động của người xem. Các việc còn lại có quy tắc trực tiếp, đơn giản và không cần học từ dữ liệu.

### Câu 4

Những tác vụ nào là ví dụ về ứng dụng học máy được nêu trong bài? (chọn nhiều)

A. Xếp hạng trang web trong tìm kiếm  
B. Chuyển giọng nói thành văn bản  
C. Tìm đường ngắn nhất bằng thuật toán trên bản đồ  
D. Hỗ trợ nhận diện dấu hiệu trong ảnh y tế  

**Đáp án:** A, B, D. **Giải thích:** C là ví dụ về tác vụ có thể giải bằng thuật toán và quy tắc trên bản đồ. Ba lựa chọn còn lại là các ứng dụng học máy được trình bày.

### Câu 5

Đúng hay sai: Nếu một hệ thống nhận diện khuôn mặt tốt, điều đó chứng minh hệ thống có thể thực hiện mọi nhiệm vụ trí tuệ của con người.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhận diện khuôn mặt là nhiệm vụ hẹp. Năng lực ở một nhiệm vụ không chứng minh năng lực tổng quát trên mọi nhiệm vụ trí tuệ.

### Câu 6

Điều nào mô tả đúng mục tiêu của trí tuệ nhân tạo tổng quát?

A. Chỉ lọc thư rác nhanh hơn  
B. Chỉ nhận diện khuôn mặt trong ảnh  
C. Chỉ xếp hạng trang web theo từ khóa  
D. Thực hiện được mọi nhiệm vụ trí tuệ mà con người có thể làm  

**Đáp án:** D. **Giải thích:** AGI hướng tới năng lực tổng quát trên mọi nhiệm vụ trí tuệ con người có thể thực hiện. A, B và C chỉ mô tả những nhiệm vụ hẹp.

### Câu 7

Vì sao học máy được dùng cho các nhiệm vụ như nhận diện lời nói?

**Đáp án:** Lời nói biến đổi theo người nói, giọng địa phương và điều kiện âm thanh, nên khó liệt kê đầy đủ bằng quy tắc viết tay. Dữ liệu ví dụ có thể giúp mô hình học những mẫu hữu ích, dù kết quả vẫn cần được kiểm tra.

## 12. Tóm tắt kiến thức

- Học máy giúp hệ thống tìm mẫu từ dữ liệu để tạo dự đoán hoặc hỗ trợ quyết định, thay vì lập trình tường minh mọi quy tắc.
- Học máy là một nhánh của AI; một ứng dụng chuyên biệt không đồng nghĩa với trí tuệ tổng quát.
- Ứng dụng gồm xếp hạng tìm kiếm, gợi ý phim, nhận diện hình ảnh, chuyển lời nói thành chữ, lọc thư rác và hỗ trợ công việc y tế, công nghiệp.
- Quy tắc trực tiếp phù hợp với nhiệm vụ ổn định, rõ ràng; học máy hữu ích khi có nhiều biến thể và dữ liệu đại diện.
- AGI là mục tiêu rộng về năng lực trí tuệ tổng quát; thuật toán lấy cảm hứng từ não là một hướng tiếp cận, không phải bằng chứng đã đạt mục tiêu.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa *Supervised Machine Learning: Regression and Classification* (DeepLearning.AI, Stanford Online, Coursera).
2. Các khái niệm nên tự đọc thêm: trí tuệ nhân tạo, học máy, thị giác máy tính, trí tuệ nhân tạo tổng quát.

## 14. Bài học tiếp theo

Tiếp tục với [Học có giám sát và học không giám sát](./02-hoc-co-giam-sat-va-hoc-khong-giam-sat.md) để phân biệt hai cách tổ chức bài toán học từ dữ liệu.
