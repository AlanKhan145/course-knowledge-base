---
id: "gda-prepare--10"
title: "Thiên lệch, độ tin cậy, dữ liệu tốt và xấu: nền tảng của dữ liệu khách quan"
description: "Giải thích thiên lệch, độ tin cậy và chất lượng dữ liệu, đồng thời vận dụng nguyên tắc đạo đức để đánh giá cách dữ liệu được sử dụng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "thien-lech-du-lieu", "dao-duc-du-lieu"]
objectives:
  - "Giải thích thiên lệch và nêu các nguyên nhân, hệ quả thường gặp."
  - "Phân biệt độ tin cậy với tính chính xác và đánh giá dữ liệu tốt, dữ liệu xấu."
  - "Liệt kê các nguyên tắc đạo đức, quyền riêng tư và quyền truy cập dữ liệu."
  - "Vận dụng các khái niệm để nhận diện rủi ro trong một tình huống phân tích."
prerequisites:
  - "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
assessment: true
---

# Thiên lệch, độ tin cậy, dữ liệu tốt và xấu: nền tảng của dữ liệu khách quan

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu có thể dẫn đến kết luận sai hoặc thiếu công bằng nếu bị thiên lệch, thiếu tin cậy hay được sử dụng thiếu trách nhiệm. Bài này giúp bạn đánh giá chất lượng dữ liệu cùng cách thu thập, quản lý và sử dụng dữ liệu.

## 1. Tổng quan

Trong phân tích, một bảng số liệu trông gọn gàng chưa chắc phản ánh đúng thực tế. Cách chọn người tham gia, quy trình ghi nhận, lỗi kỹ thuật và giả định của người thiết kế mô hình đều có thể làm kết quả lệch đi. Module này mở đầu bằng những nền tảng để suy nghĩ khách quan: nhận diện thiên lệch, xem xét độ tin cậy, phân biệt dữ liệu tốt và xấu, và cân nhắc trách nhiệm với con người. Các chủ đề chuyên sâu hơn về thiên lệch, ROCCC, quyền riêng tư và dữ liệu mở sẽ được học ở những bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích thiên lệch và nêu các nguyên nhân, hệ quả thường gặp.
- [ ] Phân biệt độ tin cậy với tính chính xác và đánh giá dữ liệu tốt, dữ liệu xấu.
- [ ] Liệt kê các nguyên tắc đạo đức, quyền riêng tư và quyền truy cập dữ liệu.
- [ ] Vận dụng các khái niệm để nhận diện rủi ro trong một tình huống phân tích.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 1: thuật ngữ và đề kiểm tra](../01-kham-pha-va-thu-thap-du-lieu/09-on-tap-module-1.md). Hai điều cần nhớ: dữ liệu là thông tin được thu thập để trả lời câu hỏi; và cách dữ liệu được tạo ra, định dạng, tổ chức có ảnh hưởng đến cách ta phân tích nó. Bạn vẫn có thể học độc lập nếu chưa xem lại bài trước.

## 4. Thử đoán trước

1. Nếu một báo cáo luôn cho cùng một kết quả, điều đó có đủ chứng minh kết quả đúng không?
2. Một bộ dữ liệu có rất nhiều dòng nhưng thiếu người thuộc một nhóm dân cư thì có thể gây vấn đề gì?
3. Vì sao dữ liệu có thể dùng được về mặt kỹ thuật nhưng vẫn không nên công khai?

## 5. Kiến thức cốt lõi

### 5.1. Thiên lệch làm kết quả nghiêng về một phía

**Bias** (thiên lệch) là xu hướng khiến dữ liệu, cách xử lý hoặc mô hình phản ánh sai lệch thực tế hay đối xử không công bằng. Thiên lệch có thể nảy sinh khi dữ liệu không đầy đủ, khi con người sơ suất hoặc mang định kiến trong thu thập và xử lý, hoặc khi thuật toán được thiết kế với các giả định thiên lệch từ người tạo ra nó.

Hệ quả gồm phân tích không chính xác và quyết định thiếu công bằng. Một kết quả như vậy có thể tác động đến quyết định kinh doanh, xã hội hoặc cá nhân. Bài sau sẽ tập trung riêng vào thiên vị và thiên lệch lấy mẫu; bài này đặt nền tảng về cách thiên lệch làm giảm tính khách quan.

### 5.2. Độ tin cậy không đồng nghĩa với luôn đúng

**Reliability** (độ tin cậy) là mức độ nhất quán của dữ liệu hoặc mô hình khi được sử dụng, đặc biệt khi lặp lại trong điều kiện tương tự. **Reproducibility** (tính tái tạo) là khả năng lặp lại quy trình và thu được kết quả ổn định. Cách thu thập dữ liệu và quy trình thử nghiệm, bao gồm tiêu chuẩn quản lý dữ liệu, đều ảnh hưởng đến độ tin cậy.

Tính nhất quán khác với tính chính xác. Một chiếc cân luôn cộng thêm cùng một mức có thể cho kết quả lặp lại ổn định nhưng vẫn không chính xác. Vì vậy, cần hỏi cả hai điều: kết quả có lặp lại được không, và nó có đo đúng điều cần đo không?

### 5.3. Dữ liệu tốt và dữ liệu xấu

Dữ liệu tốt phục vụ được câu hỏi phân tích: đầy đủ thông tin cần thiết, chính xác, đến từ nguồn đáng tin cậy có quy trình kiểm soát chất lượng và tạo cơ sở phù hợp cho phân tích, dự đoán. Dữ liệu xấu có thể thiếu sót, chứa lỗi hoặc nhiễu; nguyên nhân có thể là lỗi thu thập, trục trặc kỹ thuật hoặc thiên lệch. Khi đó, độ chính xác và giá trị của phân tích hay mô hình đều suy giảm.

| Khía cạnh | Dữ liệu tốt | Dữ liệu xấu |
|---|---|---|
| Mức độ đầy đủ | Có thông tin cần thiết cho câu hỏi | Thiếu nhóm, trường hoặc thời điểm quan trọng |
| Chất lượng ghi nhận | Chính xác, có kiểm soát chất lượng | Có lỗi, nhiễu hoặc sai lệch |
| Nguồn và quy trình | Có thể đánh giá nguồn, cách thu thập | Nguồn hoặc quy trình không rõ, thiếu kiểm tra |
| Tác động | Tạo cơ sở phù hợp cho phân tích | Làm giảm độ chính xác và giá trị kết luận |

### 5.4. Đạo đức bao quát toàn bộ vòng đời sử dụng dữ liệu

**Data ethics** (đạo đức dữ liệu) là tập hợp quy tắc và chuẩn mực điều chỉnh việc thu thập, quản lý và sử dụng dữ liệu. Các nguyên tắc chính gồm minh bạch về cách thu thập và sử dụng; công bằng, hạn chế thiên lệch; tôn trọng quyền riêng tư; và bảo vệ lợi ích của đối tượng dữ liệu để việc dùng dữ liệu không gây hại cho cá nhân hay cộng đồng.

Đạo đức dữ liệu quan trọng vì giúp sử dụng dữ liệu hợp lý, có trách nhiệm, bảo vệ quyền lợi cộng đồng và duy trì lòng tin của công chúng. Trong công việc phân tích, nó còn giúp hạn chế thiên lệch và hỗ trợ tuân thủ pháp luật cùng các chuẩn mực đạo đức liên quan.

### 5.5. Quyền riêng tư và quyền truy cập

**Privacy** (quyền riêng tư) là quyền của cá nhân kiểm soát thông tin cá nhân và được bảo vệ khỏi việc lạm dụng thông tin đó. Các quy định pháp luật, chẳng hạn GDPR ở châu Âu, đặt ra yêu cầu về bảo vệ dữ liệu cá nhân. Người làm phân tích cần tuân thủ quy định áp dụng và bảo đảm biện pháp bảo mật phù hợp.

**Access** (quyền truy cập) là quyền xem hoặc sử dụng dữ liệu theo những điều kiện xác định. Mức truy cập có thể là công khai, hạn chế, hoặc chỉ dành cho người có thẩm quyền. Chính sách truy cập cần bảo vệ dữ liệu nhạy cảm và duy trì an toàn. Có quyền truy cập không có nghĩa là được dùng dữ liệu tùy ý: mục đích sử dụng và quyền riêng tư vẫn cần được tôn trọng.

## 6. Giải thích chi tiết

Tính khách quan không tự xuất hiện chỉ vì phân tích dùng công thức hoặc phần mềm. Nếu một nhóm người bị thiếu trong dữ liệu đầu vào, phép tính có thể hoàn toàn chính xác về mặt số học nhưng kết luận vẫn không đại diện. Nếu người thu thập ghi nhận không nhất quán, kết quả khó tái tạo. Nếu thuật toán dựa trên giả định thiên lệch, tự động hóa có thể lặp lại hoặc khuếch đại vấn đề đó.

Đánh giá dữ liệu nên xét cả nguồn, cách thu thập, quy trình thử nghiệm, mức độ đầy đủ, lỗi và nhiễu. “Đầy đủ” không có nghĩa là thu thập càng nhiều càng tốt; phải có đủ thông tin liên quan đến câu hỏi. “Nguồn đáng tin cậy” cũng cần được kiểm tra theo mục đích sử dụng, chứ danh tiếng đơn thuần không đảm bảo mọi trường dữ liệu đều phù hợp.

> [!TIP] Kiểm tra hai lần
> Hãy hỏi riêng: kết quả có nhất quán khi lặp lại không, và dữ liệu có đo đúng đối tượng cần đo không? Hai câu hỏi này giúp tách độ tin cậy khỏi tính chính xác.

Đạo đức là một phần của chất lượng công việc, không chỉ là bước rà soát cuối. Một phân tích có thể hữu ích cho tổ chức nhưng gây tổn hại nếu tiết lộ thông tin riêng tư, loại bỏ quyền lợi của một cộng đồng hoặc được sử dụng sai mục đích. Minh bạch giúp người liên quan hiểu dữ liệu được thu thập và dùng ra sao; công bằng đòi hỏi xem xét ai có thể bị bỏ sót hoặc chịu ảnh hưởng; bảo vệ quyền riêng tư và lợi ích giúp giảm nguy cơ gây hại.

> [!WARNING] Đừng đồng nhất
> Kết quả lặp lại ổn định chưa chắc chính xác hay công bằng. Hãy kiểm tra cả chất lượng đo lường, tính đại diện và hệ quả của quyết định dựa trên dữ liệu.

Các khái niệm này có giới hạn và liên hệ với nhau. Một bộ dữ liệu có thể chính xác ở một số trường nhưng thiếu dữ liệu ở trường khác; có thể đáng tin cậy cho mục đích này nhưng không phù hợp cho mục đích khác. Vì vậy, cần đánh giá theo câu hỏi phân tích và cân nhắc rủi ro đối với những người mà dữ liệu mô tả.

## 7. Ví dụ minh họa

Giả sử một trung tâm muốn dùng dữ liệu đăng ký trực tuyến để dự đoán nhu cầu các lớp học cộng đồng.

1. **Xác định dữ liệu cần gì:** trung tâm cần biết nhu cầu theo loại lớp và khu vực. Nếu biểu mẫu chỉ ghi nhận người đăng ký trực tuyến, một số người ít dùng Internet có thể không xuất hiện. Bộ dữ liệu vì thế có thể chưa đầy đủ và thiếu đại diện.
2. **Kiểm tra quy trình:** nhân viên ở các địa điểm ghi nhận đăng ký theo cách khác nhau. Đây là rủi ro về độ nhất quán; cần chuẩn hóa cách ghi và thử lại quy trình để kết quả có thể tái tạo.
3. **Kiểm tra chất lượng:** lỗi nhập liệu hoặc sự cố biểu mẫu có thể tạo dòng dữ liệu thiếu hay sai. Trung tâm cần kiểm tra nguồn, các trường thiết yếu và quy trình kiểm soát chất lượng trước khi phân tích.
4. **Xem xét mô hình:** nếu mô hình dự báo chỉ dựa trên các dòng dữ liệu trực tuyến, nó có thể tiếp tục đánh giá thấp nhu cầu của nhóm ít dùng Internet. Kết quả ổn định vẫn có thể thiên lệch.
5. **Áp dụng đạo đức:** giải thích rõ dữ liệu được thu thập và dùng cho mục đích nào; chỉ cho người có nhiệm vụ truy cập dữ liệu phù hợp; bảo vệ thông tin cá nhân và cân nhắc liệu quyết định phân bổ lớp có gây bất lợi cho cộng đồng nào không.

Lý do của từng bước là kết quả phân tích chỉ có giá trị khi dữ liệu phù hợp, quy trình đáng tin cậy và cách sử dụng tôn trọng quyền lợi người liên quan.

## 8. Thực hành

Một nhóm phân tích dùng dữ liệu khảo sát để đề xuất nơi mở điểm tư vấn. Khảo sát được thu thập qua biểu mẫu trực tuyến; có một số câu trả lời thiếu, nhiều câu trùng lặp, và chỉ quản lý nhóm được quyền xem tệp gốc. Hãy tự lập ghi chú ngắn trả lời các mục sau:

- [ ] Nêu hai rủi ro về chất lượng hoặc tính đại diện của dữ liệu.
- [ ] Đề xuất một cách kiểm tra độ tin cậy hoặc tính tái tạo của quy trình.
- [ ] Nêu hai nguyên tắc đạo đức cần áp dụng trước khi chia sẻ kết quả.
- [ ] Giải thích vì sao quyền truy cập hạn chế có thể phù hợp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Biểu mẫu trực tuyến có thể bỏ sót người ít tiếp cận Internet; câu trả lời thiếu và trùng lặp làm giảm chất lượng dữ liệu. Nhóm có thể thống nhất hướng dẫn thu thập, thử lại quy trình trong điều kiện tương tự và kiểm tra xem kết quả có ổn định không. Cần minh bạch về mục đích sử dụng, bảo vệ quyền riêng tư và cân nhắc tác động công bằng đến các khu vực. Giới hạn quyền xem tệp gốc giúp bảo vệ thông tin nhạy cảm; chỉ người có thẩm quyền và nhu cầu công việc mới nên truy cập.

</details>

## 9. Những lỗi thường gặp

- **Nhầm độ tin cậy với tính chính xác** — độ tin cậy nói về sự nhất quán; tính chính xác nói dữ liệu có phản ánh đúng điều cần đo không.
- **Nhầm nhiều dữ liệu với dữ liệu tốt** — số lượng lớn không bù được thiếu đại diện, lỗi hoặc không phù hợp với câu hỏi.
- **Nhầm kết quả lặp lại với kết quả khách quan** — một quy trình có thể lặp lại ổn định nhưng vẫn mang thiên lệch.
- **Nhầm quyền truy cập với quyền sử dụng không giới hạn** — quyền truy cập luôn phụ thuộc điều kiện, mục đích và trách nhiệm bảo vệ dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Thiên lệch là gì, và nó có thể đi vào dữ liệu hoặc mô hình bằng những con đường nào?
2. Vì sao một kết quả nhất quán vẫn có thể không chính xác?
3. Bạn sẽ dựa vào dấu hiệu nào để phân biệt dữ liệu tốt với dữ liệu có vấn đề?
4. Minh bạch, công bằng, quyền riêng tư và giới hạn truy cập bảo vệ con người ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Điều nào mô tả đúng nhất thiên lệch trong phân tích dữ liệu?

A. Xu hướng làm dữ liệu hoặc mô hình lệch khỏi thực tế hay công bằng  
B. Việc dữ liệu được lưu trong nhiều bảng có cấu trúc  
C. Mức độ một kết quả được lặp lại ổn định  
D. Quyền xem dữ liệu theo chính sách tổ chức  

**Đáp án:** A. **Giải thích:** Thiên lệch làm dữ liệu, xử lý hoặc mô hình nghiêng khỏi thực tế hay công bằng. B nói về tổ chức dữ liệu, C là độ tin cậy, D là quyền truy cập.

### Câu 2

Đặc điểm nào trực tiếp thể hiện độ tin cậy của một quy trình?

A. Dữ liệu được công khai cho mọi người  
B. Kết quả ổn định khi quy trình được lặp lại trong điều kiện tương tự  
C. Mô hình luôn cho kết quả có lợi cho tổ chức  
D. Dữ liệu chứa càng nhiều trường càng tốt  

**Đáp án:** B. **Giải thích:** Độ tin cậy gắn với tính nhất quán và khả năng tái tạo. A liên quan đến quyền truy cập, còn C và D không chứng minh độ tin cậy.

### Câu 3

Yếu tố nào có thể làm giảm chất lượng dữ liệu? (chọn nhiều)

A. Quy trình kiểm soát chất lượng rõ ràng  
B. Các mục dữ liệu thiếu hoặc nhiễu  
C. Sự cố kỹ thuật trong thu thập  
D. Thiên kiến trong cách chọn hoặc xử lý dữ liệu  

**Đáp án:** B, C, D. **Giải thích:** Thiếu sót, nhiễu, sự cố kỹ thuật và thiên kiến đều có thể làm dữ liệu xấu đi. A giúp phát hiện và hạn chế lỗi.

### Câu 4

Một mô hình đưa ra cùng một dự đoán mỗi lần chạy, vậy đã đủ chứng minh dự đoán chính xác chưa? (đúng/sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kết quả lặp lại cho thấy tính nhất quán, nhưng mô hình vẫn có thể đo sai hoặc mang thiên lệch.

### Câu 5

Nguyên tắc nào yêu cầu thông tin rõ ràng về cách dữ liệu được thu thập và sử dụng?

A. Tính tái tạo  
B. Quyền truy cập  
C. Tính minh bạch  
D. Nhiễu dữ liệu  

**Đáp án:** C. **Giải thích:** Minh bạch yêu cầu giải thích cách thu thập và sử dụng dữ liệu. Tái tạo nói về lặp lại quy trình; quyền truy cập nói về quyền xem và sử dụng; nhiễu là vấn đề chất lượng.

### Câu 6

Một tệp chứa thông tin cá nhân chỉ cho người có nhiệm vụ được xem. Khái niệm nào được áp dụng trực tiếp?

A. Dữ liệu mở  
B. Quyền truy cập có giới hạn  
C. Tính chính xác  
D. Tính tái tạo  

**Đáp án:** B. **Giải thích:** Quyền truy cập có thể bị giới hạn theo vai trò hoặc thẩm quyền để bảo vệ dữ liệu nhạy cảm. Các lựa chọn khác không mô tả chính sách xem dữ liệu.

### Câu 7

Nêu ngắn gọn hai việc nhà phân tích nên làm để giảm nguy cơ kết luận thiếu công bằng và bảo vệ người có dữ liệu được sử dụng.

**Đáp án:** Kiểm tra độ đầy đủ, cách thu thập và khả năng có thiên lệch; đồng thời minh bạch mục đích sử dụng, bảo vệ quyền riêng tư và giới hạn truy cập phù hợp. Câu trả lời khác tương đương về ý cũng được chấp nhận.

## 12. Tóm tắt kiến thức

- Thiên lệch có thể đến từ dữ liệu thiếu, lỗi hoặc định kiến của con người, và thiết kế thuật toán; nó dẫn đến phân tích sai và quyết định thiếu công bằng.
- Độ tin cậy thể hiện tính nhất quán; tính tái tạo là khả năng lặp lại quy trình trong điều kiện tương tự. Cả hai không tự bảo đảm tính chính xác.
- Dữ liệu tốt cần đầy đủ, chính xác, có nguồn và quy trình kiểm soát phù hợp; dữ liệu thiếu, nhiễu, lỗi hoặc thiên lệch làm giảm giá trị phân tích.
- Đạo đức dữ liệu gồm minh bạch, công bằng, tôn trọng quyền riêng tư và bảo vệ lợi ích cá nhân, cộng đồng.
- Quyền riêng tư bảo vệ khả năng kiểm soát thông tin cá nhân; quyền truy cập quy định ai được xem, dùng dữ liệu và trong điều kiện nào.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[Thiên vị trong dữ liệu và thiên lệch lấy mẫu](./02-thien-vi-trong-du-lieu-va-thien-lech-lay-mau.md) sẽ giúp bạn nhận diện cụ thể hơn cách lựa chọn dữ liệu khiến một số nhóm bị bỏ sót hoặc đại diện sai.
