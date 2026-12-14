---
id: "gai-ess--23"
title: "Sai lệch (drift), giới hạn kiến thức và cách giảm thiểu rủi ro"
description: "Phân biệt sai lệch theo thời gian với các giới hạn khác của AI và chọn cách kiểm tra, cập nhật phù hợp."
order: 5
duration: 22
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "sai-lech-ai", "kiem-chung"]
objectives:
  - "Giải thích sai lệch (drift) và giới hạn kiến thức của AI."
  - "So sánh thiên kiến, sai lệch, giới hạn kiến thức và ảo giác qua nguyên nhân, biểu hiện, cách ứng phó."
  - "Liệt kê và vận dụng các cách giám sát, cập nhật, kiểm tra đầu ra để giảm rủi ro."
  - "Đề xuất vai trò con người trong việc đánh giá và cải thiện hệ thống AI."
prerequisites:
  - "Quyền riêng tư và bảo mật khi dùng AI"
assessment: true
---

# Sai lệch (drift), giới hạn kiến thức và cách giảm thiểu rủi ro

> [!SUMMARY] Tóm tắt nhanh
> Kết quả AI có thể kém phù hợp khi dữ liệu và hành vi thực tế đổi khác, hoặc thiếu thông tin về sự kiện mới. Bài này giúp bạn nhận diện nguyên nhân và chọn cách giám sát, kiểm chứng, cập nhật có con người tham gia.

## 1. Tổng quan

Một mô hình AI được huấn luyện trong những điều kiện nhất định, nhưng công việc và thế giới bên ngoài vẫn tiếp tục thay đổi. Khi dữ liệu đầu vào đổi mà hệ thống không được cập nhật, độ chính xác có thể giảm dần theo thời gian; hiện tượng này gọi là sai lệch hay trôi dạt. Ngoài ra, mô hình có giới hạn về thời điểm kiến thức được huấn luyện, và đôi khi tạo thông tin nghe hợp lý nhưng không đúng. Trong mạch học về trách nhiệm, bài này tập trung vào cách phát hiện và giảm rủi ro thay vì mặc định đầu ra đáng tin.

## 2. Mục tiêu học tập

- [ ] Giải thích sai lệch (drift) và giới hạn kiến thức của AI.
- [ ] So sánh thiên kiến, sai lệch, giới hạn kiến thức và ảo giác qua nguyên nhân, biểu hiện, cách ứng phó.
- [ ] Liệt kê và vận dụng các cách giám sát, cập nhật, kiểm tra đầu ra để giảm rủi ro.
- [ ] Đề xuất vai trò con người trong việc đánh giá và cải thiện hệ thống AI.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Quyền riêng tư và bảo mật khi dùng AI](./04-quyen-rieng-tu-va-bao-mat.md). Bạn đã gặp nguyên tắc rằng người dùng cần cân nhắc đầu ra AI và giữ con người tham gia vào quyết định có ảnh hưởng. Hãy nhớ rằng mô hình học từ dữ liệu, còn dữ liệu thực tế có thể thay đổi sau quá trình huấn luyện.

## 4. Thử đoán trước

1. Một hệ thống dự báo vẫn dùng dữ liệu cũ trong khi thói quen khách hàng đổi khác. Bạn nghi ngờ vấn đề gì?
2. AI được hỏi về một sự kiện xảy ra sau thời điểm dữ liệu huấn luyện. Vì sao cần xác minh câu trả lời?
3. Nếu mô hình hoạt động kém hơn với một nhóm người ngay từ đầu, điều đó có nhất thiết là drift không?

## 5. Kiến thức cốt lõi

### 5.1. Sai lệch theo thời gian

**Drift** (sai lệch hoặc trôi dạt theo thời gian) xảy ra khi độ chính xác của AI giảm dần vì dữ liệu đầu vào thay đổi nhưng hệ thống không được cập nhật. Nó không chỉ là một câu trả lời sai riêng lẻ; dấu hiệu quan trọng là hiệu suất giảm khi so sánh qua thời gian.

Có ba nguyên nhân thường gặp. Thứ nhất, dữ liệu lỗi thời khiến AI dự đoán xu hướng mới bằng những mẫu cũ. Thứ hai, hành vi người dùng đổi nhưng mô hình không kịp thích nghi. Thứ ba, sự kiện lớn làm thay đổi dữ liệu, chẳng hạn đại dịch COVID-19, khiến các mẫu trước đó không còn đại diện tốt cho thực tế.

### 5.2. Giới hạn kiến thức

**Knowledge cutoff** (giới hạn thời điểm kiến thức) là giới hạn do AI chỉ được huấn luyện với dữ liệu đến một thời điểm nhất định. Vì vậy, mô hình có thể không biết các sự kiện xảy ra sau đó. Đây là giới hạn về thông tin được học, không tự động có nghĩa là mọi câu trả lời trước thời điểm đó đều chính xác. Cần kiểm tra chéo với nguồn đáng tin cậy và đưa con người vào quy trình đánh giá.

### 5.3. Phân biệt bốn khái niệm dễ nhầm

**Bias** (thiên kiến) là khuynh hướng lệch có tính hệ thống; **hallucination** (ảo giác) là khi AI đưa ra nội dung sai hoặc không có căn cứ nhưng trình bày như thể hợp lý. Ảo giác đã được giới thiệu trong bài *Con người trong vòng lặp, giới hạn kiến thức và ảo giác AI*. Bảng dưới đây giúp phân biệt nguyên nhân và cách ứng phó.

| Khái niệm | Nguyên nhân thường gặp | Biểu hiện | Cách ứng phó |
|---|---|---|---|
| Thiên kiến (bias) | Dữ liệu hoặc lựa chọn thiết kế phản ánh thiếu cân bằng hay khuynh hướng lệch | Một số nhóm thường nhận kết quả kém công bằng hơn | Kiểm tra kết quả giữa các nhóm; dùng dữ liệu đa dạng hơn; tinh chỉnh |
| Sai lệch (drift) | Dữ liệu hoặc hành vi thực tế đổi theo thời gian, mô hình không được cập nhật | Hiệu suất giảm dần so với trước | Theo dõi thường xuyên; cập nhật dữ liệu và đánh giá lại |
| Giới hạn kiến thức (knowledge cutoff) | Dữ liệu huấn luyện dừng ở một thời điểm | Thiếu hoặc không biết sự kiện xảy ra sau thời điểm đó | Đối chiếu nguồn cập nhật; nhờ người đánh giá |
| Ảo giác (hallucination) | Mô hình tạo câu trả lời không có căn cứ đủ vững | Chi tiết nghe trôi chảy nhưng sai hoặc bịa | Kiểm chứng từng thông tin; yêu cầu nguồn và xác nhận độc lập |

### 5.4. Quy trình giảm thiểu

Không có một thao tác đơn lẻ nào bảo đảm loại bỏ mọi rủi ro. Có thể hình dung vòng cải thiện như sau:

```mermaid
flowchart LR
A["Theo dõi hiệu suất"] --> B["Phát hiện thay đổi"]
B --> C["Cập nhật dữ liệu"]
C --> D["Đánh giá đầu ra"]
D --> E["Con người kiểm tra"]
E --> A
```

Các bước hỗ trợ lẫn nhau: giám sát giúp phát hiện suy giảm; dữ liệu mới giúp phản ánh xu hướng hiện tại; kiểm tra chéo và đánh giá đầu ra giúp tránh dùng AI một cách mù quáng; con người quyết định có cần cập nhật, tinh chỉnh hay không.

## 6. Giải thích chi tiết

Sai lệch là lời nhắc rằng chất lượng của một hệ thống không cố định. Một mô hình từng hữu ích có thể trở nên kém phù hợp khi điều kiện thay đổi. Ví dụ, nếu khách hàng đổi cách mua sắm, dữ liệu cũ có thể không còn mô tả đúng nhu cầu hiện tại. Theo dõi thường xuyên nghĩa là xem kết quả trên các nhiệm vụ thực tế và tìm dấu hiệu thay đổi, thay vì chỉ đánh giá hệ thống vào lúc bắt đầu.

Khi đã nhận thấy vấn đề, tổ chức có thể cập nhật dữ liệu mới để phản ánh xu hướng hiện tại. Việc huấn luyện lại bằng tập dữ liệu đa dạng hơn và tinh chỉnh liên tục có thể giúp giảm thiên kiến hoặc sai sót. Tuy vậy, thêm dữ liệu không tự động làm mô hình công bằng hay chính xác: dữ liệu cần phù hợp, đủ đa dạng và được đánh giá. Con người cũng cần xem xét những rủi ro vô tình do việc áp dụng AI gây ra.

Giới hạn kiến thức cần cách xử lý khác với drift. Nếu câu hỏi liên quan đến sự kiện mới, hãy kiểm tra chéo bằng nguồn khác, kể cả khi câu trả lời nghe chắc chắn. **Human-in-the-loop** (con người tham gia trong vòng lặp đánh giá) nghĩa là người có trách nhiệm xem xét kết quả trước khi nó được dùng cho quyết định hoặc chia sẻ rộng. Đây không chỉ là bước cuối; con người có thể phát hiện câu hỏi thiếu bối cảnh, dữ liệu không phù hợp hoặc tác động ngoài dự kiến.

> [!TIP] Kiểm tra theo thời gian
> Lưu lại những loại nhiệm vụ AI hỗ trợ và quan sát xem kết quả có còn phù hợp với tình hình hiện tại không. Khi phát hiện mẫu lỗi lặp lại, tìm nguyên nhân trước khi chỉ sửa từng câu trả lời.

> [!WARNING] Xác minh trước khi dùng
> Một câu trả lời trôi chảy không chứng minh rằng AI biết sự kiện mới hoặc đã dùng dữ liệu cập nhật. Với thông tin quan trọng, đối chiếu nguồn độc lập và để người có trách nhiệm đánh giá.

> [!NOTE] Cải thiện có chủ đích
> AI không tự động trở nên hoàn hảo. Con người cần chủ động cập nhật dữ liệu, huấn luyện lại bằng dữ liệu đa dạng hơn và tinh chỉnh liên tục, rồi xem lại cả hiệu quả lẫn rủi ro có thể phát sinh.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến dùng AI để dự đoán nhóm sản phẩm khách hàng có thể quan tâm. Gần đây, hành vi mua sắm thay đổi, nhưng mô hình vẫn dựa trên dữ liệu cũ.

1. **Nhận ra dấu hiệu:** Nhóm phụ trách nhận thấy gợi ý ngày càng ít phù hợp khi xem lại các trường hợp thực tế. Đây có thể là drift vì hiệu suất giảm theo thời gian, không phải chỉ một dự đoán nhầm.
2. **Tìm nguyên nhân:** Họ xem xét liệu hành vi người dùng đã đổi hay có sự kiện lớn tác động đến dữ liệu. Họ cũng kiểm tra xem dữ liệu đầu vào có lỗi thời không.
3. **Cập nhật và đánh giá:** Nhóm cân nhắc bổ sung dữ liệu mới, bảo đảm dữ liệu phản ánh nhiều kiểu khách hàng, rồi đánh giá lại kết quả. Không nên giả định cập nhật sẽ tự động giải quyết mọi vấn đề.
4. **Giữ người trong vòng lặp:** Nhân viên xem các gợi ý trước khi chúng được dùng trong quyết định quan trọng. Họ kiểm tra chéo thông tin cần thiết và ghi nhận những kiểu sai sót lặp lại để tiếp tục tinh chỉnh.

Cùng cửa hàng đó hỏi AI về một thay đổi chính sách mới ban hành sau thời điểm huấn luyện. Nếu AI không có thông tin đó thì đây là giới hạn kiến thức; nếu AI tự nêu chi tiết không có căn cứ thì có thể là ảo giác. Nếu gợi ý liên tục bất lợi cho một nhóm khách hàng do mẫu dữ liệu lệch, cần xem xét thiên kiến. Các khái niệm có thể cùng xuất hiện, nên cần kiểm tra bằng chứng thay vì gán nhãn vội vàng.

## 8. Thực hành

Giả sử một nhóm nhân sự dùng AI hỗ trợ phân loại yêu cầu nội bộ. Gần đây, kết quả có vẻ kém phù hợp hơn với cách nhân viên gửi yêu cầu mới. Hãy ghi ra nguyên nhân cần kiểm tra và kế hoạch xử lý.

- [ ] Nêu hiện tượng nào có khả năng xảy ra và dấu hiệu nào ủng hộ nhận định đó.
- [ ] Liệt kê ít nhất hai nguyên nhân có thể kiểm tra.
- [ ] Đề xuất cách giám sát và cập nhật phù hợp.
- [ ] Nêu cách con người kiểm tra đầu ra và rủi ro vô tình cần để ý.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đây là drift nếu hiệu suất giảm dần vì cách gửi yêu cầu đã thay đổi trong khi dữ liệu hoặc mô hình chưa được cập nhật. Nhóm nên theo dõi các trường hợp thực tế, kiểm tra dữ liệu lỗi thời và xác định kiểu yêu cầu mới. Sau đó có thể bổ sung dữ liệu mới, bảo đảm tập dữ liệu đa dạng, đánh giá lại và tinh chỉnh. Nhân sự cần kiểm tra các phân loại trước khi dùng chúng cho quyết định quan trọng, đồng thời lưu ý nhóm yêu cầu nào có thể bị xử lý kém hơn. Nếu chỉ có một lỗi riêng lẻ thì chưa đủ để kết luận drift.

</details>

## 9. Những lỗi thường gặp

- **Nhầm drift với một lỗi đơn lẻ** — drift là sự giảm hiệu suất theo thời gian; hãy theo dõi nhiều kết quả và bối cảnh.
- **Nhầm giới hạn kiến thức với thiên kiến** — cutoff liên quan đến thời điểm dữ liệu huấn luyện; thiên kiến là khuynh hướng lệch có thể ảnh hưởng có hệ thống đến kết quả.
- **Nhầm câu trả lời tự tin với thông tin đã kiểm chứng** — độ trôi chảy không xác nhận sự thật; hãy kiểm tra chéo.
- **Cho rằng cập nhật dữ liệu tự giải quyết mọi vấn đề** — dữ liệu mới cần được đánh giá về tính phù hợp và đa dạng, rồi kiểm tra đầu ra.

## 10. Giải thích bằng lời của bạn

1. Bạn sẽ giải thích drift bằng một tình huống công việc nào?
2. Điều gì khiến giới hạn kiến thức khác với ảo giác?
3. Bạn sẽ theo dõi những dấu hiệu nào để phát hiện hiệu suất AI giảm?
4. Con người nên tham gia ở bước nào để giảm tác động ngoài dự kiến?

## 11. Câu hỏi ôn tập

### Câu 1

Sai lệch (drift) trong AI được mô tả chính xác nhất như thế nào?

A. Độ chính xác giảm theo thời gian khi dữ liệu thực tế đổi mà AI không được cập nhật  
B. AI đưa ra một câu trả lời sai trong một lần sử dụng  
C. AI không thể xử lý bất kỳ dữ liệu mới nào  
D. Người dùng thay đổi cách đặt câu hỏi  

**Đáp án:** A. **Giải thích:** Drift là suy giảm hiệu suất theo thời gian do thay đổi trong dữ liệu hoặc bối cảnh mà hệ thống chưa thích nghi; một lỗi riêng lẻ chưa đủ kết luận.

### Câu 2

Giới hạn kiến thức (knowledge cutoff) chủ yếu có nghĩa gì?

A. Mô hình luôn thiên vị một nhóm người  
B. Mô hình chỉ được huấn luyện đến một thời điểm và có thể thiếu sự kiện xảy ra sau đó  
C. Mô hình giảm độ chính xác mỗi ngày  
D. Mô hình luôn tạo thông tin sai  

**Đáp án:** B. **Giải thích:** Cutoff là giới hạn thời điểm dữ liệu huấn luyện. Nó không đồng nghĩa với thiên kiến, drift hay việc mọi đầu ra đều sai.

### Câu 3

Giả sử một đơn vị nhận thấy dự báo AI kém phù hợp dần vì hành vi khách hàng đã đổi. Hành động nào phù hợp nhất?

A. Tiếp tục dùng nguyên kết quả vì mô hình từng hoạt động tốt  
B. Chỉ sửa câu trả lời mới nhất  
C. Theo dõi hiệu suất, xem xét dữ liệu mới và đánh giá lại kết quả  
D. Kết luận mô hình bị ảo giác  

**Đáp án:** C. **Giải thích:** Cách xử lý phù hợp là giám sát, tìm thay đổi trong dữ liệu và cập nhật, đánh giá lại khi cần. Một lần dự báo sai không tự chứng minh ảo giác.

### Câu 4

Những biện pháp nào góp phần giảm sai lệch hoặc thiên vị trong AI? (chọn nhiều)

A. Giám sát độ chính xác thường xuyên theo thời gian  
B. Dùng đầu ra mà không cần đánh giá  
C. Kiểm tra chéo kết quả với nguồn khác  
D. Bảo đảm dữ liệu đa dạng và tinh chỉnh khi cần  

**Đáp án:** A, C, D. **Giải thích:** Theo dõi, kiểm tra chéo, dữ liệu đa dạng và tinh chỉnh đều hỗ trợ giảm rủi ro. Dùng đầu ra mà không đánh giá là cách tiếp cận mù quáng.

### Câu 5

Đúng hay sai: Nếu AI trả lời trôi chảy về một sự kiện mới, điều đó đủ chứng minh mô hình có kiến thức cập nhật về sự kiện ấy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Câu trả lời trôi chảy không chứng minh thông tin đã được cập nhật hoặc có căn cứ; cần kiểm tra chéo với nguồn đáng tin cậy.

### Câu 6

Giả sử bộ phận tuyển dụng nhận thấy hệ thống thường đánh giá thấp hồ sơ của một nhóm ứng viên, kể cả khi đã xem xét nhiều đợt tuyển khác nhau. Khái niệm nào cần được kiểm tra trước tiên?

A. Giới hạn kiến thức  
B. Drift  
C. Ảo giác  
D. Thiên kiến  

**Đáp án:** D. **Giải thích:** Kết quả bất lợi có tính hệ thống với một nhóm gợi ý cần kiểm tra thiên kiến và dữ liệu hoặc lựa chọn thiết kế. Cần điều tra thêm trước khi kết luận nguyên nhân.

### Câu 7

Nêu ngắn gọn hai cách xử lý khi AI được hỏi về thông tin có thể xuất hiện sau thời điểm huấn luyện.

**Đáp án:** Hãy kiểm tra chéo câu trả lời với nguồn cập nhật, đáng tin cậy và để con người đánh giá trước khi sử dụng thông tin cho quyết định quan trọng.

## 12. Tóm tắt kiến thức

- Drift là suy giảm độ chính xác theo thời gian khi dữ liệu, hành vi hoặc bối cảnh đổi mà AI chưa được cập nhật.
- Knowledge cutoff giới hạn thông tin AI có thể biết về các sự kiện sau thời điểm huấn luyện.
- Bias, drift, cutoff và hallucination có nguyên nhân, biểu hiện khác nhau; xác định đúng giúp chọn cách ứng phó.
- Giám sát, cập nhật dữ liệu mới, kiểm tra chéo và đánh giá đầu ra là các biện pháp giảm rủi ro.
- Con người cần tham gia đánh giá, xem xét dữ liệu đa dạng, huấn luyện lại hoặc tinh chỉnh khi phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google AI Essentials (Coursera).
- Khái niệm nên tự tra cứu thêm: drift, knowledge cutoff, bias, hallucination, human-in-the-loop, giám sát mô hình.

## 14. Bài học tiếp theo

Học tiếp [AI vì lợi ích xã hội: danh sách kiểm tra khi dùng AI](./06-ai-vi-loi-ich-xa-hoi-danh-sach-kiem-tra.md) để áp dụng các nguyên tắc đánh giá rủi ro vào một danh sách kiểm tra thực tế.
