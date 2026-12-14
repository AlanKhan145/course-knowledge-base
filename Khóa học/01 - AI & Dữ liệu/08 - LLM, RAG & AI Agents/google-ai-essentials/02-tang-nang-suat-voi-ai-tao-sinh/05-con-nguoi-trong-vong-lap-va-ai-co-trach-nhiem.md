---
id: "gai-ess--09"
title: "Con người trong vòng lặp, giới hạn kiến thức và ảo giác AI"
description: "Giải thích cách con người giám sát, kiểm chứng và cải thiện kết quả AI khi làm việc."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "human-in-the-loop", "kiem-chung-ai"]
objectives:
  - "Giải thích vì sao AI cần sự giám sát của con người."
  - "Mô tả các bước con người tham gia vào vòng lặp AI."
  - "Phân biệt giới hạn kiến thức với ảo giác AI."
  - "Vận dụng checklist để kiểm tra và chỉnh sửa đầu ra AI."
prerequisites:
  - "Prompt đầu tiên và ứng dụng AI tạo sinh trong công việc và đời sống"
assessment: true
---

# Con người trong vòng lặp, giới hạn kiến thức và ảo giác AI
> [!SUMMARY] Tóm tắt nhanh
> AI có thể giúp soạn thảo và đề xuất ý tưởng, nhưng vẫn cần người kiểm tra vì kinh nghiệm thực tế, kiến thức cập nhật và trách nhiệm thuộc về con người. Bài học này giúp bạn nhận diện thông tin lỗi thời hoặc bịa sai và dùng một quy trình có phản hồi để cải thiện kết quả.

## 1. Tổng quan
AI hữu ích khi cần xử lý thông tin, tạo bản nháp hoặc khơi gợi ý tưởng. Tuy vậy, kết quả trôi chảy không đồng nghĩa với kết quả chính xác, mới nhất hay phù hợp với hoàn cảnh cụ thể. Con người cần tham gia từ lúc thiết kế, sử dụng đến kiểm tra và cải thiện hệ thống. Bài học nối tiếp việc viết prompt và ứng dụng AI trong công việc, đồng thời chuẩn bị cho bài về việc lựa chọn khi nào nên hoặc không nên dùng AI tạo sinh.

## 2. Mục tiêu học tập
- [ ] Giải thích vì sao AI cần sự giám sát của con người.
- [ ] Mô tả các bước con người tham gia vào vòng lặp AI.
- [ ] Phân biệt giới hạn kiến thức với ảo giác AI.
- [ ] Vận dụng checklist để kiểm tra và chỉnh sửa đầu ra AI.

## 3. Kiến thức cần chuẩn bị
Bạn đã đọc [Prompt đầu tiên và ứng dụng AI tạo sinh trong công việc và đời sống](./04-prompt-dau-tien-va-ung-dung-trong-cong-viec.md). Hãy nhớ rằng prompt là yêu cầu hoặc chỉ dẫn bạn đưa cho AI; đầu ra AI là nội dung hệ thống tạo ra để bạn đánh giá, không phải kết luận mặc nhiên đúng.

## 4. Thử đoán trước
1. Vì sao một email có câu chữ tự nhiên vẫn cần người xem lại trước khi gửi?
2. AI có thể biết chính xác một sự kiện diễn ra sau thời điểm dữ liệu dùng để huấn luyện không?
3. Nếu AI đưa ra một thông tin sai nhưng viết rất tự tin, bạn nên làm gì?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần con người giám sát
AI có thể hỗ trợ con người làm việc, nhưng không thể thay thế kinh nghiệm, kiến thức thực tế và kỹ năng tương tác của con người. Một nhân viên hiểu lịch sử trao đổi với khách hàng, quy định nội bộ và sắc thái của tình huống có thể nhận ra điều mà một bản nháp dựa trên từ khóa bỏ qua. Người dùng duy trì quyền kiểm soát để tăng độ chính xác và hiệu quả, cũng như quyết định nội dung nào thực sự phù hợp để sử dụng.

### 5.2. Con người trong vòng lặp
**Human-in-the-loop** (con người trong vòng lặp) là cách kết hợp trí tuệ con người với AI xuyên suốt quá trình. Con người có thể tham gia để huấn luyện mô hình AI, sử dụng AI hiệu quả, xác minh và kiểm tra kết quả, rồi tinh chỉnh hệ thống theo thời gian. Phản hồi từ người dùng giúp nhóm phát triển nhận biết đầu ra nào cần cải thiện; người trực tiếp làm việc cũng điều chỉnh bản nháp cho đúng mục đích trước khi dùng.

```mermaid
flowchart LR
A["AI tạo bản nháp"] --> B["Người kiểm tra và chỉnh sửa"]
B --> C["Phản hồi"]
C --> D["Cải thiện mô hình hoặc lời nhắc"]
D --> A
```

Vòng lặp không có nghĩa là con người phải tự làm toàn bộ việc AI có thể hỗ trợ. Nó nghĩa là con người đặt mục tiêu, xem xét kết quả, can thiệp khi cần và chịu trách nhiệm cho quyết định sử dụng.

### 5.3. AI có trách nhiệm
**Responsible AI** (AI có trách nhiệm) là nguyên tắc phát triển và sử dụng AI theo hướng đạo đức, có lợi cho con người và xã hội. Trách nhiệm không chỉ thuộc nhóm phát triển: doanh nghiệp, khách hàng và nhân viên đều cần dùng AI hợp lý và có kiểm soát. Trong công việc thường ngày, điều đó bao gồm kiểm tra nội dung, cân nhắc tác động đến người nhận và không coi một gợi ý tự động là quyết định cuối cùng.

### 5.4. Giới hạn kiến thức và ảo giác
Mô hình AI dựa trên dữ liệu mà nó được huấn luyện. Vì vậy, nó không tự biết các sự kiện mới xảy ra sau thời điểm dữ liệu được cập nhật, trừ khi được cung cấp thông tin mới qua một cách thức phù hợp. **AI hallucination** (ảo giác AI) là hiện tượng AI tạo ra thông tin sai lệch khi không có dữ liệu chính xác để hỗ trợ. Thông tin có thể nghe hợp lý nhưng gây hiểu lầm hoặc lan truyền sai sự thật nếu người dùng chuyển tiếp mà không kiểm tra.

| Rủi ro | Biểu hiện | Người chịu trách nhiệm kiểm tra |
|---|---|---|
| Giới hạn kiến thức | Nội dung bỏ sót sự kiện mới hoặc phản ánh thông tin cũ | Người dùng đối chiếu với nguồn đáng tin cậy, cập nhật |
| Ảo giác AI | Chi tiết sai được trình bày như thể có căn cứ | Người dùng xác minh dữ kiện, yêu cầu sửa hoặc bỏ nội dung |
| Thiếu phù hợp với tình huống | Câu trả lời chung chung, không xét ngữ cảnh hay người nhận | Nhân viên hoặc người hiểu mục tiêu điều chỉnh trước khi dùng |

## 6. Giải thích chi tiết

### Kiểm tra là một phần của công việc
AI tạo nội dung dựa trên những mẫu đã học và thông tin có trong yêu cầu. Nó không có trải nghiệm trực tiếp về khách hàng, nơi làm việc hay hậu quả của quyết định. Vì vậy, một bản nháp nên được xem như điểm khởi đầu. Người kiểm tra cần tự hỏi: nội dung có đúng sự việc không, có thiếu điều kiện quan trọng không, có phù hợp với người nhận không, và có điều gì cần xác nhận trước khi hành động không?

Giới hạn kiến thức và ảo giác liên quan nhưng không giống nhau. Giới hạn kiến thức nói về việc mô hình không có thông tin cập nhật sau thời điểm huấn luyện. Ảo giác nói về việc mô hình có thể tạo chi tiết không chính xác. Khi hỏi về một sự kiện mới, câu trả lời có thể thiếu cập nhật; khi hỏi một chi tiết không có căn cứ, AI có thể tự tạo câu trả lời nghe có vẻ hợp lý. Cả hai trường hợp đều cần kiểm chứng.

> [!TIP] Kiểm tra theo rủi ro
> Càng ảnh hưởng nhiều đến khách hàng, đồng nghiệp hoặc quyết định công việc thì càng cần xác minh cẩn thận. Hãy kiểm tra dữ kiện, cam kết và giọng điệu trước khi gửi hoặc áp dụng.

Việc kiểm tra và chỉnh sửa giúp giảm tác động tiêu cực của ảo giác AI, tăng độ chính xác, đạo đức và tính phù hợp của kết quả. Nếu phát hiện lỗi lặp lại, phản hồi đó có thể giúp cải thiện prompt hoặc được chuyển đến nhóm phát triển để xem xét cập nhật mô hình. Việc gửi phản hồi không đồng nghĩa mô hình thay đổi ngay tức thì; đó là một phần của quá trình cải thiện theo thời gian.

> [!WARNING] Đừng nhầm sự tự tin
> Câu trả lời trôi chảy, có cấu trúc hoặc dứt khoát vẫn có thể sai. Hãy kiểm tra nội dung bằng hiểu biết của bạn hoặc nguồn đáng tin cậy trước khi sử dụng.

## 7. Ví dụ minh họa
Theo tài liệu khóa học của Google, một công ty bảo hiểm sử dụng AI để hỗ trợ trả lời câu hỏi khách hàng. AI soạn email phản hồi dựa trên từ khóa trong tin nhắn. Nhân viên chăm sóc khách hàng xem xét và chỉnh sửa email trước khi gửi; nhóm phát triển dùng phản hồi của nhân viên để cập nhật mô hình.

Quy trình có thể hiểu theo từng bước:
1. Khách hàng gửi câu hỏi; AI tạo bản nháp dựa trên từ khóa. Bản nháp giúp tiết kiệm công soạn ban đầu.
2. Nhân viên so sánh nội dung với câu hỏi thật và hoàn cảnh cụ thể. Họ kiểm tra xem lời đáp có đúng vấn đề, đủ thông tin và không hứa điều chưa được xác nhận không.
3. Nhân viên sửa câu chữ hoặc dữ kiện cần thiết rồi mới gửi. Việc này tận dụng kỹ năng tương tác và hiểu biết thực tế của người phụ trách.
4. Nhân viên ghi nhận vấn đề lặp lại để nhóm phát triển có thể xem xét. Phản hồi tạo cơ hội tinh chỉnh hệ thống theo thời gian.

Theo tài liệu khóa học của Google, một chủ doanh nghiệp cũng có thể nhờ AI tạo danh sách khẩu hiệu từ các từ khóa. Chủ doanh nghiệp chọn một phương án phù hợp rồi tinh chỉnh để có khẩu hiệu cuối cùng. AI hỗ trợ tạo lựa chọn; người hiểu thương hiệu quyết định sắc thái và hoàn thiện nội dung.

Giả sử một cửa hàng muốn gửi thông báo thay đổi lịch hẹn cho khách. AI tạo bản nháp, nhưng người phụ trách cần xác nhận ngày giờ, kiểm tra giọng điệu và bảo đảm thông báo không gây hiểu nhầm. Sau đó người này có thể chỉnh prompt nếu nhiều bản nháp liên tiếp bỏ sót thông tin cần thiết.

## 8. Thực hành
Giả sử nhóm của bạn dùng AI soạn thư trả lời khách hàng về một yêu cầu đổi lịch. Hãy viết ra cách bạn kiểm tra bản nháp trước khi gửi và điều bạn sẽ phản hồi nếu AI thường xuyên bỏ sót một chi tiết quan trọng.

Checklist kiểm tra đầu ra AI:
- [ ] Đối chiếu tên, ngày giờ và các dữ kiện trong thư với thông tin đã xác nhận.
- [ ] Kiểm tra xem thư có trả lời đúng yêu cầu của khách hàng không.
- [ ] Tìm lời hứa, chính sách hoặc thông tin chưa có căn cứ.
- [ ] Đọc lại giọng điệu để bảo đảm lịch sự, rõ ràng và phù hợp.
- [ ] Chỉnh sửa phần sai hoặc thiếu trước khi gửi.
- [ ] Ghi nhận lỗi lặp lại để cải thiện prompt hoặc chuyển phản hồi cho nhóm phát triển.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Trước hết, đối chiếu dữ kiện về lịch với thông tin đã xác nhận và kiểm tra thư có giải quyết đúng yêu cầu không. Loại bỏ lời hứa chưa được xác nhận, chỉnh giọng điệu và đọc lại toàn bộ trước khi gửi. Nếu AI liên tục bỏ sót cùng một chi tiết, ghi nhận ví dụ cụ thể và bổ sung chi tiết đó vào prompt; đồng thời chuyển phản hồi cho nhóm phát triển nếu quy trình cho phép.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm bản nháp với câu trả lời đã xác minh** — bản nháp cần người kiểm tra dữ kiện và ngữ cảnh trước khi gửi.
- **Nhầm giới hạn kiến thức với ảo giác AI** — giới hạn là thiếu thông tin mới; ảo giác là tạo chi tiết sai hoặc không có căn cứ.
- **Nhầm câu chữ tự tin với độ chính xác** — giọng điệu dứt khoát không chứng minh nội dung đúng.
- **Nhầm phản hồi với việc mô hình đổi ngay** — phản hồi hỗ trợ cải thiện theo thời gian, không bảo đảm cập nhật tức thì.

## 10. Giải thích bằng lời của bạn
1. Vì sao AI cần sự giám sát của con người trong công việc?
2. Bạn hiểu “con người trong vòng lặp” là gì?
3. Giới hạn kiến thức khác ảo giác AI ở điểm nào?
4. Bạn sẽ kiểm tra một đầu ra AI trước khi sử dụng bằng cách nào?

## 11. Câu hỏi ôn tập

### Câu 1
Vì sao cần có người xem lại email do AI soạn trước khi gửi khách hàng?

A. Vì AI không thể tạo văn bản có cấu trúc  
B. Vì người phụ trách có thể kiểm tra tính chính xác và phù hợp với tình huống  
C. Vì mọi email AI tạo ra đều sai  
D. Vì chỉ nhóm phát triển mới được đọc email  

**Đáp án:** B. **Giải thích:** Người phụ trách hiểu bối cảnh và cần kiểm tra nội dung trước khi gửi. AI vẫn có thể tạo bản nháp hữu ích; không phải mọi kết quả đều sai, và việc xem lại không chỉ dành cho nhóm phát triển.

### Câu 2
Human-in-the-loop mô tả cách làm nào?

A. Để AI tự chọn mục tiêu và tự gửi mọi kết quả  
B. Chỉ dùng con người để nhập dữ liệu ban đầu  
C. Kết hợp AI với việc con người sử dụng, xác minh, phản hồi và tinh chỉnh  
D. Ngừng dùng AI khi có một kết quả chưa phù hợp  

**Đáp án:** C. **Giải thích:** Con người tham gia nhiều giai đoạn, từ sử dụng đến kiểm tra và cải thiện. Các lựa chọn còn lại loại bỏ vai trò giám sát hoặc phản hồi.

### Câu 3
Khái niệm nào chỉ việc AI tạo thông tin sai lệch khi không có dữ liệu chính xác hỗ trợ?

A. Ảo giác AI  
B. Phản hồi của người dùng  
C. Huấn luyện mô hình  
D. Giám sát con người  

**Đáp án:** A. **Giải thích:** Ảo giác AI là đầu ra sai lệch có thể nghe hợp lý. Các phương án khác là hoạt động hoặc khái niệm liên quan đến quy trình AI, không phải hiện tượng đó.

### Câu 4
Giả sử một nhân viên yêu cầu AI tóm tắt sự kiện vừa diễn ra sau thời điểm dữ liệu mô hình được huấn luyện. Họ nên làm gì? (chọn nhiều)

A. Đối chiếu thông tin với nguồn đáng tin cậy, cập nhật  
B. Coi câu trả lời là đúng nếu văn phong tự tin  
C. Cung cấp tài liệu mới phù hợp để AI làm việc trên đó, rồi kiểm tra kết quả  
D. Chuyển nội dung cho khách hàng ngay mà không cần xem lại  

**Đáp án:** A, C. **Giải thích:** Mô hình có thể không biết sự kiện mới, nên cần nguồn cập nhật hoặc tài liệu được cung cấp và phải kiểm tra đầu ra. Sự tự tin và việc chuyển tiếp ngay không thay thế xác minh.

### Câu 5
Đúng hay sai: Nếu AI trả lời trôi chảy và dứt khoát thì thông tin chắc chắn chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Văn phong không bảo đảm độ chính xác. Người dùng cần kiểm tra dữ kiện và căn cứ trước khi sử dụng.

### Câu 6
Giả sử AI đề xuất nhiều khẩu hiệu từ khóa do chủ doanh nghiệp cung cấp. Vai trò phù hợp của chủ doanh nghiệp là gì?

A. Chọn phương án phù hợp và tinh chỉnh trước khi dùng  
B. Chấp nhận phương án đầu tiên để tiết kiệm thời gian  
C. Yêu cầu AI quyết định thay cho người hiểu thương hiệu  
D. Bỏ toàn bộ đề xuất vì AI không thể tạo ý tưởng  

**Đáp án:** A. **Giải thích:** AI có thể cung cấp các lựa chọn; chủ doanh nghiệp đánh giá mức phù hợp và hoàn thiện khẩu hiệu. Các phương án khác hoặc giao toàn bộ quyết định cho AI, hoặc bỏ qua khả năng hỗ trợ của nó.

### Câu 7
Nêu ngắn gọn hai việc bạn nên làm khi phát hiện AI thường xuyên tạo một chi tiết sai trong bản nháp công việc.

**Đáp án:** Kiểm tra và sửa chi tiết sai trước khi dùng đầu ra. Ghi nhận lỗi cụ thể để điều chỉnh prompt hoặc gửi phản hồi cho nhóm phát triển xem xét cải thiện mô hình.

## 12. Tóm tắt kiến thức
- AI hữu ích nhưng không thay thế kinh nghiệm, kiến thức thực tế và kỹ năng tương tác của con người.
- Con người trong vòng lặp kết hợp AI với huấn luyện, sử dụng, xác minh, phản hồi và tinh chỉnh theo thời gian.
- AI có trách nhiệm hướng đến cách phát triển và sử dụng đạo đức, có lợi cho con người và xã hội.
- Giới hạn kiến thức liên quan thông tin sau thời điểm huấn luyện; ảo giác là thông tin sai lệch không có dữ liệu chính xác hỗ trợ.
- Kiểm tra, chỉnh sửa và đối chiếu giúp giảm tác động của lỗi, đồng thời bảo đảm kết quả chính xác, đạo đức và phù hợp hơn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google AI Essentials (Coursera)
- Human-in-the-loop
- Responsible AI
- AI hallucination
- Kiểm chứng thông tin

## 14. Bài học tiếp theo
Học tiếp [Khi nào nên và không nên dùng AI tạo sinh](./06-khi-nao-nen-dung-ai-tao-sinh.md) để lựa chọn nhiệm vụ phù hợp và nhận biết lúc cần giữ AI ngoài quy trình.
