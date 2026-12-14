---
id: "gai-ess--03"
title: "AI tạo sinh: cách hoạt động, hạn chế và vai trò giám sát của con người"
description: "Giải thích cách AI tạo sinh biến đầu vào thành nội dung, nhận diện giới hạn và vận dụng cách giám sát kết quả trong công việc."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "ai-tao-sinh", "giam-sat-ai"]
objectives:
  - "Giải thích ba bước hoạt động của công cụ AI tạo sinh và các dạng đầu vào, đầu ra."
  - "Liệt kê ứng dụng, lợi ích và lĩnh vực có thể dùng AI tạo sinh."
  - "Nhận diện ảo giác và giới hạn của AI trong tình huống công việc."
  - "Vận dụng quy trình kiểm tra và giám sát có con người."
prerequisites:
  - "Công cụ AI, học máy và dữ liệu huấn luyện"
assessment: true
---

# AI tạo sinh: cách hoạt động, hạn chế và vai trò giám sát của con người
> [!SUMMARY] Tóm tắt nhanh
> AI tạo sinh nhận dữ liệu đầu vào, xử lý rồi tạo nội dung mới như văn bản, hình ảnh, âm thanh hoặc video. Công cụ này có thể tăng năng suất, nhưng kết quả cần được con người kiểm tra, nhất là khi ảnh hưởng đến quyết định nhạy cảm.

## 1. Tổng quan
Ở hai chủ đề trước, bạn đã làm quen với AI, công cụ AI, học máy và dữ liệu huấn luyện. Bài này tập trung vào cách một công cụ AI tạo sinh biến yêu cầu thành nội dung và những điểm cần lưu ý khi dùng kết quả. Bạn không cần biết lập trình hay cách chế tạo AI để sử dụng nó có mục đích. Điều quan trọng là hiểu công cụ có thể hỗ trợ việc gì, nhận ra khi nào kết quả chưa đáng tin và biết lúc nào cần người chịu trách nhiệm xem xét.

## 2. Mục tiêu học tập
- [ ] Giải thích ba bước hoạt động của công cụ AI tạo sinh và các dạng đầu vào, đầu ra.
- [ ] Liệt kê ứng dụng, lợi ích và lĩnh vực có thể dùng AI tạo sinh.
- [ ] Nhận diện ảo giác và giới hạn của AI trong tình huống công việc.
- [ ] Vận dụng quy trình kiểm tra và giám sát có con người.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Công cụ AI, học máy và dữ liệu huấn luyện](./02-cong-cu-ai-hoc-may-va-du-lieu-huan-luyen.md). Hai ý cần nhớ: công cụ AI là phương tiện giúp thực hiện một nhiệm vụ; dữ liệu huấn luyện ảnh hưởng đến những gì mô hình học được. Kết quả AI tạo ra không tự động trở thành sự thật đã được kiểm chứng.

## 4. Thử đoán trước
1. Một công cụ có thể nhận những loại đầu vào nào và tạo những loại đầu ra nào?
2. Nếu bản phân tích doanh thu bỏ qua yếu tố mùa vụ, bạn sẽ làm gì trước khi dùng nó?
3. Vì sao nhiệm vụ nhạy cảm cần con người tham gia?

## 5. Kiến thức cốt lõi

### 5.1. Ba bước từ yêu cầu đến nội dung
**Generative AI** (AI tạo sinh) là loại AI có thể tạo nội dung dựa trên dữ liệu đầu vào và yêu cầu. Đầu vào có thể là văn bản, lời nói, hình ảnh hoặc video. Công cụ xử lý thông tin đó, rồi tạo đầu ra như văn bản, hình ảnh, âm thanh hoặc video.

```mermaid
flowchart LR
A["Đầu vào: văn bản, lời nói, hình ảnh hoặc video"] --> B["AI xử lý dữ liệu đầu vào"] --> C["Đầu ra: văn bản, hình ảnh, âm thanh hoặc video"]
```

Đầu ra có thể là một bản nháp, gợi ý hoặc sản phẩm sáng tạo. Chẳng hạn, người dùng yêu cầu tạo áp phích hoặc bài viết theo một chủ đề. Công cụ có thể tạo nội dung phù hợp với yêu cầu, nhưng mức phù hợp và chính xác vẫn cần được đánh giá.

### 5.2. Công cụ hỗ trợ nhiều kiểu công việc
Công cụ AI hiện nay có thể hỗ trợ tạo nội dung, chẳng hạn video quảng cáo hoặc bài viết; phân tích thông tin, chẳng hạn tóm tắt email; và trả lời câu hỏi. Công cụ AI hội thoại xử lý văn bản và tạo phản hồi. Google Gemini là ví dụ về công cụ AI hội thoại được nêu trong tài liệu khóa học của Google.

Những khả năng này có thể giúp trả lời email, động não ý tưởng và cải thiện quy trình. AI tạo sinh được ứng dụng trong nhiều ngành như y tế, giáo dục, tài chính và bán lẻ. Cách dùng cụ thể phụ thuộc vào nhiệm vụ, dữ liệu sẵn có và yêu cầu kiểm soát của từng tổ chức.

### 5.3. Khả năng không đồng nghĩa với độ tin cậy
**Hallucination** (ảo giác của AI) là khi hệ thống tạo ra kết quả sai sự thật hoặc không có căn cứ, dù cách trình bày nghe có vẻ hợp lý. Ví dụ, công cụ phân tích doanh thu có thể bỏ qua yếu tố theo mùa và đưa ra nhận xét khiến người đọc hiểu sai xu hướng. Đây là giới hạn cần nhận diện, không phải lý do để mặc định mọi kết quả đều vô ích.

| Giới hạn | Biểu hiện | Cách ứng phó |
|---|---|---|
| Thiếu hoặc dữ liệu huấn luyện chưa cập nhật | Kết quả có thể thiếu thông tin mới hoặc không phản ánh bối cảnh hiện tại | Kiểm tra thời điểm và đối chiếu nguồn dữ liệu phù hợp |
| Ảo giác | Câu trả lời có vẻ mạch lạc nhưng chứa thông tin sai | Xác minh dữ kiện và phép tính trước khi sử dụng |
| Nhiệm vụ nhạy cảm | Kết quả có thể tác động đến con người hoặc quyền lợi của họ | Để người có chuyên môn xem xét và chịu trách nhiệm |
| Thiếu hiểu biết về quy trình | Gợi ý có thể bỏ sót điều kiện vận hành thực tế | Kết hợp người làm kỹ thuật và người hiểu nghiệp vụ |

### 5.4. Giám sát là một phần của quy trình
Con người cần giám sát kết quả để xem xét tính chính xác và đạo đức. Việc quản lý AI không chỉ dành cho nhóm kỹ thuật: người làm nghiệp vụ hiểu mục tiêu, bối cảnh và hậu quả; người làm kỹ thuật hiểu cách triển khai và vận hành. Sự phối hợp giúp phát hiện vấn đề mà một phía có thể bỏ qua.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Cách diễn đạt rằng DeepMind “giúp gập protein để giải quyết bệnh di truyền” nói quá mức tác động. Học máy của DeepMind được dùng để dự đoán cấu trúc ba chiều của protein, qua đó hỗ trợ nghiên cứu sinh học và y học; việc này không tự giải quyết bệnh di truyền.

### 5.5. Dùng công cụ không đòi hỏi trở thành chuyên gia
Bạn có thể hình dung việc sử dụng AI như dùng một chiếc búa: không cần là thợ mộc mới dùng được búa cho một việc phù hợp. Tương tự, không cần là chuyên gia AI mới dùng công cụ hiệu quả. Tuy vậy, hiểu mục tiêu, kiểm tra sản phẩm và biết giới hạn của công cụ vẫn là trách nhiệm của người sử dụng.

## 6. Giải thích chi tiết
Công cụ tạo sinh phản hồi dựa trên đầu vào và những mẫu mà nó đã học. Vì vậy, đầu vào mơ hồ, thiếu bối cảnh hoặc dữ liệu không phù hợp có thể dẫn đến nội dung không đáp ứng nhu cầu. Hãy xem đầu ra là vật liệu để đánh giá: kiểm tra xem nó có trả lời đúng câu hỏi, có bỏ sót điều kiện quan trọng và có căn cứ để dùng hay không.

Trong công việc ít rủi ro, AI có thể giúp khởi đầu nhanh hơn. Bạn có thể dùng một bản nháp email để biên tập, hoặc dùng danh sách ý tưởng làm điểm xuất phát cho buổi thảo luận. Với quyết định nhạy cảm, chẳng hạn ảnh hưởng đến sức khỏe, tài chính hay quyền lợi của người khác, cần có người đủ thẩm quyền xem xét. Người đó cần hiểu bối cảnh và chịu trách nhiệm cho quyết định cuối cùng.

> [!TIP] Kiểm tra theo mục tiêu
> Trước khi dùng đầu ra, đối chiếu nó với mục tiêu ban đầu: nội dung có đúng nhiệm vụ, đủ bối cảnh, rõ căn cứ và phù hợp người nhận không? Nếu chưa, hãy sửa yêu cầu, bổ sung bối cảnh hoặc tự hoàn thiện nội dung.

> [!WARNING] Cẩn trọng với kết luận
> Một câu trả lời trôi chảy không chứng minh rằng nó đúng. Khi có số liệu, nhận định quan trọng hoặc tác động đến người khác, hãy kiểm tra lại bằng dữ liệu và nguồn đáng tin cậy.

Nhu cầu cập nhật dữ liệu cũng là giới hạn cần lưu ý. Một công cụ được huấn luyện với dữ liệu không bao quát thông tin mới có thể không biết thay đổi gần đây. Do đó, với thông tin biến động, hãy xác minh ngày tháng và tra cứu nguồn hiện hành thay vì dựa vào câu trả lời đơn lẻ.

Tác động lâu dài của AI có thể là mở rộng khả năng nghiên cứu và sáng tạo trong nhiều lĩnh vực. Việc so sánh tiềm năng đổi mới của AI với sự ra đời của web toàn cầu chỉ là phép so sánh để hình dung quy mô thay đổi, không phải bảo đảm về một kết quả cụ thể. Bài này giới thiệu ảo giác và giám sát; các chủ đề về giới hạn kiến thức, trách nhiệm và rủi ro sẽ được học sâu hơn trong module Dùng AI có trách nhiệm.

## 7. Ví dụ minh họa
Giả sử nhóm kinh doanh của công ty An Bình nhờ một công cụ AI tóm tắt doanh thu theo tháng và giải thích xu hướng. Bản tóm tắt cho rằng một dòng sản phẩm đang tăng trưởng ổn định, nhưng bảng dữ liệu mà nhóm cung cấp không có thông tin về mùa vụ.

1. **Xác định đầu vào và đầu ra:** Đầu vào là bảng doanh thu cùng yêu cầu phân tích; đầu ra là bản tóm tắt và nhận định. Công cụ đã xử lý dữ liệu được cung cấp, không nhất thiết biết các yếu tố nằm ngoài bảng.
2. **Nhận diện điểm mù:** Nếu doanh thu thường thay đổi theo mùa, kết luận “tăng ổn định” có thể gây hiểu lầm. Đây có thể là sai sót do bối cảnh thiếu, không nên coi nhận định là sự thật đã xác minh.
3. **Bổ sung bối cảnh và kiểm tra:** Người phụ trách bổ sung thông tin mùa vụ nếu có, đối chiếu dữ liệu qua các giai đoạn phù hợp và yêu cầu phân biệt quan sát với giả thuyết.
4. **Quyết định có giám sát:** Nhóm kinh doanh xem kết quả cùng người hiểu dữ liệu và quy trình. Chỉ sử dụng kết luận sau khi xác minh, hoặc ghi rõ phần chưa chắc chắn.

Cách làm này giữ được lợi ích tiết kiệm thời gian của bản tóm tắt, đồng thời không để một thiếu sót dữ liệu quyết định hành động của nhóm.

## 8. Thực hành
**Đề bài:** Giả sử bạn cần dùng AI để soạn email tóm tắt một thay đổi quy trình nội bộ. Tự nêu cách chuẩn bị đầu vào, kiểm tra đầu ra và xác định ai cần duyệt trước khi gửi.

- [ ] Nêu rõ thông tin đầu vào cần có và mục đích của email.
- [ ] Đánh dấu thông tin cần kiểm chứng, như ngày áp dụng hoặc đối tượng bị ảnh hưởng.
- [ ] Kiểm tra email có bỏ sót điều kiện, dùng sai giọng điệu hoặc thêm thông tin không có căn cứ không.
- [ ] Xác định người có trách nhiệm duyệt nội dung trước khi gửi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Chuẩn bị nội dung thay đổi đã được xác nhận, đối tượng nhận và mục tiêu email. Dùng AI để tạo bản nháp, rồi so sánh từng chi tiết với thông tin nội bộ đã duyệt. Kiểm tra ngày áp dụng, phạm vi ảnh hưởng và giọng điệu; không giữ lại chi tiết do AI tự thêm nếu chưa xác minh. Người phụ trách quy trình hoặc quản lý có thẩm quyền duyệt bản cuối trước khi gửi.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm nội dung trôi chảy với nội dung đúng** — cách phân biệt: cách diễn đạt chỉ cho thấy câu trả lời dễ đọc; độ đúng cần được kiểm chứng.
- **Nhầm AI tạo sinh với công cụ chỉ tìm lại nội dung** — cách phân biệt: AI tạo sinh có thể tạo sản phẩm mới dựa trên yêu cầu và đầu vào.
- **Nhầm hỗ trợ với tự chịu trách nhiệm** — cách phân biệt: AI có thể gợi ý hoặc soạn nháp, còn con người đánh giá và quyết định việc sử dụng.
- **Nhầm thiếu dữ liệu với lỗi trình bày** — cách phân biệt: một kết quả có thể được trình bày rõ ràng nhưng vẫn bỏ qua bối cảnh quan trọng như yếu tố mùa vụ.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả ba bước từ khi công cụ nhận đầu vào đến khi tạo đầu ra.
2. Hãy nêu hai việc trong công việc mà AI tạo sinh có thể hỗ trợ và cách bạn kiểm tra kết quả.
3. Hãy giải thích ảo giác của AI bằng một ví dụ dễ hiểu.
4. Hãy viết khi nào cần con người giám sát và ai nên tham gia.

## 11. Câu hỏi ôn tập

### Câu 1

Một công cụ AI tạo sinh thường hoạt động theo trình tự nào?

A. Tạo đầu ra, nhận dữ liệu, rồi xử lý  
B. Nhận dữ liệu đầu vào, xử lý, rồi tạo đầu ra  
C. Chỉ nhận văn bản, rồi chuyển thành dữ liệu huấn luyện  
D. Xử lý đầu ra do người dùng tạo, rồi dừng lại  

**Đáp án:** B. **Giải thích:** Công cụ nhận đầu vào, xử lý dữ liệu rồi tạo đầu ra. A đảo thứ tự; C giới hạn sai loại đầu vào và mô tả sai quy trình; D không nêu bước tạo nội dung.

### Câu 2

Loại đầu vào nào có thể được dùng trong quy trình AI tạo sinh được mô tả ở bài này?

A. Chỉ văn bản và bảng tính  
B. Chỉ hình ảnh và video  
C. Văn bản, lời nói, hình ảnh hoặc video  
D. Chỉ lời nói đã chuyển thành văn bản  

**Đáp án:** C. **Giải thích:** Các dạng đầu vào có thể gồm văn bản, lời nói, hình ảnh và video; các phương án còn lại loại bỏ một số dạng.

### Câu 3

Giả sử nhân viên cần khởi đầu nhanh một email phản hồi khách hàng. Cách dùng AI nào phù hợp nhất?

A. Dùng bản nháp làm điểm xuất phát rồi kiểm tra nội dung trước khi gửi  
B. Gửi nguyên văn phản hồi vì câu trả lời trôi chảy thường đã chính xác  
C. Nhờ AI quyết định thay người phụ trách mọi trường hợp nhạy cảm  
D. Chỉ dùng AI nếu người viết hiểu cách chế tạo mô hình  

**Đáp án:** A. **Giải thích:** AI có thể hỗ trợ soạn nháp, còn người gửi cần kiểm tra nội dung và ngữ cảnh. B đánh đồng độ trôi chảy với độ đúng; C bỏ qua giám sát; D đặt ra yêu cầu không cần thiết.

### Câu 4

Đâu là các ứng dụng hoặc lợi ích được nêu cho AI tạo sinh? (chọn nhiều)

A. Hỗ trợ trả lời email và động não ý tưởng  
B. Tạo áp phích hoặc bài viết theo yêu cầu  
C. Có thể ứng dụng trong y tế, giáo dục, tài chính và bán lẻ  
D. Bảo đảm mọi quyết định trong các ngành đó đều chính xác  

**Đáp án:** A, B, C. **Giải thích:** AI có thể hỗ trợ năng suất, tạo nội dung và được ứng dụng ở nhiều ngành. D là khẳng định tuyệt đối, không phải lợi ích được bảo đảm.

### Câu 5

Đúng hay sai: Một kết quả được trình bày mạch lạc có thể vẫn chứa thông tin sai sự thật.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ảo giác là kết quả sai hoặc không có căn cứ nhưng có thể nghe hợp lý. Vì vậy, sự mạch lạc không thay thế việc xác minh.

### Câu 6

Giả sử một bản phân tích doanh thu bỏ qua yếu tố mùa vụ. Bước nào giúp giảm nguy cơ hiểu sai kết luận?

A. Chấp nhận kết luận nếu bản phân tích có nhiều chi tiết  
B. Xóa dữ liệu gốc để tránh ảnh hưởng đến nhận định  
C. Bổ sung bối cảnh mùa vụ và đối chiếu lại dữ liệu trước khi quyết định  
D. Yêu cầu AI khẳng định chắc chắn hơn  

**Đáp án:** C. **Giải thích:** Cần bổ sung bối cảnh bị thiếu và kiểm tra lại kết quả. A dựa vào vẻ chi tiết; B làm mất căn cứ đối chiếu; D không xác minh được kết luận.

### Câu 7

Vì sao quản lý AI cần phối hợp giữa người làm kỹ thuật và người không làm kỹ thuật?

**Đáp án:** Người làm kỹ thuật hiểu triển khai và vận hành, còn người làm nghiệp vụ hiểu mục tiêu, bối cảnh và hậu quả. Phối hợp giúp đánh giá kết quả sát thực tế, chính xác và có trách nhiệm hơn.

## 12. Tóm tắt kiến thức
- AI tạo sinh nhận đầu vào, xử lý dữ liệu rồi tạo văn bản, hình ảnh, âm thanh hoặc video.
- Công cụ có thể hỗ trợ tạo nội dung, phân tích thông tin và trả lời câu hỏi trong nhiều ngành.
- Ảo giác là kết quả sai sự thật hoặc thiếu căn cứ; thông tin trôi chảy vẫn cần kiểm tra.
- Nhiệm vụ nhạy cảm cần con người tham gia; quản lý hiệu quả cần cả chuyên môn kỹ thuật lẫn nghiệp vụ.
- Không cần biết chế tạo AI để sử dụng nó; cần hiểu mục tiêu và chịu trách nhiệm đánh giá đầu ra.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google AI Essentials (Coursera).
- AI tạo sinh; ảo giác của AI; giám sát của con người; cấu trúc ba chiều của protein.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./04-on-tap-module-1.md) để củng cố các khái niệm về AI, học máy, dữ liệu huấn luyện và AI tạo sinh.
