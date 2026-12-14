---
id: "gai-ess--11"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa các cách AI tạo sinh hỗ trợ công việc và giúp bạn tự đánh giá, kiểm chứng lựa chọn sử dụng AI."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "nang-suat", "on-tap"]
objectives:
  - "Giải thích và phân biệt các thuật ngữ chính của Module 2."
  - "Mô tả sáu bước phát triển và huấn luyện một mô hình AI."
  - "Vận dụng ba câu hỏi để đánh giá một nhiệm vụ có phù hợp với AI tạo sinh hay không."
  - "Nhận diện vai trò giám sát của con người và cách kiểm chứng kết quả AI."
prerequisites:
  - "Khi nào nên và không nên dùng AI tạo sinh"
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này chỉ ra cách AI tạo sinh có thể hỗ trợ hoặc tự động hóa công việc, cùng những giới hạn cần quản lý.
> Bài ôn giúp bạn chọn đúng cách dùng AI, hiểu các khái niệm nền tảng và giữ con người tham gia kiểm tra kết quả.

## 1. Tổng quan

Module 2 đi từ câu hỏi AI có thể cải thiện quy trình làm việc ra sao đến cách chọn công cụ, hiểu mô hình, viết lời nhắc và giám sát đầu ra. AI có thể giúp soạn email, tổng hợp thông tin, tạo ý tưởng, phân tích dữ liệu hoặc xử lý việc lặp lại. Mức độ phù hợp tùy nhiệm vụ; AI không thay thế kinh nghiệm, phán đoán và tương tác của con người.

Bài ôn này gom các ý thành một bản đồ, bảng thuật ngữ và đề kiểm tra. Khi làm câu hỏi, hãy tự giải thích vì sao phương án đúng phù hợp và vì sao phương án khác không phù hợp. Mục tiêu không phải ghi nhớ tên gọi riêng lẻ, mà là vận dụng chúng khi chọn một quy trình làm việc.

## 2. Mục tiêu học tập

- [ ] Giải thích và phân biệt AI tăng cường, AI tự động hóa, công cụ AI và mô hình AI.
- [ ] Liệt kê sáu bước phát triển mô hình và nêu vai trò của tập huấn luyện, tập kiểm tra.
- [ ] Áp dụng ba câu hỏi sàng lọc để đánh giá nhiệm vụ có phù hợp với AI tạo sinh.
- [ ] Mô tả cách con người giám sát, kiểm chứng và cải thiện kết quả AI.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại các bài nền tảng trong module:

- [AI tăng cường và AI tự động hóa trong quy trình làm việc](./01-ai-tang-cuong-va-ai-tu-dong-hoa.md)
- [Khám phá AI tạo sinh: bốn loại trình tạo và ba cách tiếp cận AI](./02-bon-loai-trinh-tao-va-ba-cach-tiep-can-ai.md)
- [Công cụ AI và mô hình AI: quy trình huấn luyện một mô hình](./03-cong-cu-ai-mo-hinh-ai-va-huan-luyen-mo-hinh.md)
- [Con người trong vòng lặp, giới hạn kiến thức và ảo giác AI](./05-con-nguoi-trong-vong-lap-va-ai-co-trach-nhiem.md)
- Bài trước: [Khi nào nên và không nên dùng AI tạo sinh](./06-khi-nao-nen-dung-ai-tao-sinh.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nhiệm vụ công việc"] --> B["Tăng cường hoặc tự động hóa"]
B --> C["Chọn cách tiếp cận AI"]
C --> D["Mô hình được huấn luyện"]
D --> E["Viết prompt và nhận đầu ra"]
E --> F["Con người kiểm tra"]
F --> G["Dùng, chỉnh sửa hoặc phản hồi"]
```

Bắt đầu bằng việc xác định nhiệm vụ và chọn AI hỗ trợ con người hay tự xử lý phần việc lặp lại. Công cụ có thể độc lập, tích hợp trong phần mềm quen thuộc hoặc được thiết kế riêng cho một vấn đề. Dù giao diện khác nhau, năng lực cốt lõi đến từ mô hình AI bên trong.

Mô hình được xây dựng qua các bước xác định vấn đề, thu thập và chuẩn bị dữ liệu, huấn luyện, đánh giá rồi triển khai. Khi dùng AI tạo sinh, prompt hướng dẫn đầu ra nhưng không bảo đảm đầu ra chính xác. Vì vậy, con người cần xem xét kết quả, kiểm tra thông tin và quyết định cách sử dụng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **augmentation** (AI tăng cường) | Dùng AI để cải thiện sản phẩm hoặc năng lực làm việc của con người; người dùng vẫn tham gia thực hiện và quyết định. | AI gợi ý ý tưởng, nhân viên chọn và hoàn thiện. |
| **automation** (AI tự động hóa) | Dùng AI thực hiện nhiệm vụ với ít hoặc không cần can thiệp của con người trong từng bước; thường giảm thao tác lặp lại. | Hệ thống tự phân loại thư hỗ trợ theo mức ưu tiên. |
| **stand-alone AI tool** (công cụ AI độc lập) | Phần mềm AI hoạt động riêng, có thể dùng trực tuyến hoặc cài trên thiết bị. | Một ứng dụng riêng phân tích giọng nói và gợi ý cải thiện. |
| **integrated AI feature** (tính năng AI tích hợp) | Chức năng AI có sẵn bên trong phần mềm quen thuộc. | Công cụ chỉnh sửa ảnh có chức năng làm mờ hậu cảnh. |
| **custom AI solution** (giải pháp AI tùy chỉnh) | Ứng dụng AI được thiết kế cho một vấn đề cụ thể của tổ chức hoặc lĩnh vực. | Hệ thống chuyên biệt hỗ trợ phát hiện sớm nguy cơ y tế. |
| **AI model** (mô hình AI) | Chương trình máy tính được huấn luyện trên dữ liệu để nhận diện mẫu và thực hiện một nhiệm vụ. Mô hình giống động cơ; công cụ là phương tiện người dùng thao tác. | Mô hình phân tích hình ảnh nằm bên trong phần mềm chỉnh sửa. |
| **training set** (tập huấn luyện) | Phần dữ liệu dùng để giúp mô hình học cách nhận diện mẫu. | Dữ liệu thời tiết đã chuẩn bị để mô hình học mối liên hệ giữa độ ẩm và mưa. |
| **test set** (tập kiểm tra) | Phần dữ liệu tách riêng để đánh giá mô hình sau huấn luyện. | Dữ liệu chưa dùng để dạy mô hình, dùng kiểm tra dự báo. |
| **prompt** (lời nhắc) | Nội dung người dùng nhập để giao nhiệm vụ và hướng dẫn AI tạo đầu ra; có thể chỉnh sửa nhiều lần. | Yêu cầu tóm tắt phản hồi khách hàng thành các chủ đề. |
| **human-in-the-loop** (con người trong vòng lặp) | Cách làm có con người tham gia huấn luyện, đánh giá, xác minh hoặc tinh chỉnh hệ thống và kết quả AI. | Nhân viên sửa bản nháp AI trước khi gửi khách hàng. |
| **responsible AI** (AI có trách nhiệm) | Nguyên tắc phát triển và sử dụng AI theo cách có đạo đức, có lợi cho con người và xã hội, đồng thời có kiểm soát. | Kiểm tra nội dung và sự phù hợp trước khi áp dụng vào công việc. |
| **knowledge limit** (giới hạn kiến thức) | AI có thể thiếu thông tin về sự kiện diễn ra sau thời điểm hoặc phạm vi dữ liệu mà nó được huấn luyện. | Không mặc định câu trả lời về quy định mới nhất là cập nhật. |
| **AI hallucination** (ảo giác AI) | Đầu ra AI trình bày thông tin sai hoặc không có căn cứ như thể đó là sự thật. | AI tạo ra một chi tiết không được tài liệu cung cấp. |

## 6. Ví dụ minh họa

### Câu 4: Chọn cách tiếp cận AI

Khi một câu hỏi yêu cầu phân biệt công cụ AI độc lập với tính năng AI tích hợp, hãy nhìn vào nơi người dùng truy cập chức năng. Ứng dụng riêng để luyện nói thuộc loại độc lập; chức năng AI nằm ngay trong phần mềm chỉnh sửa ảnh là tích hợp. Một giải pháp được thiết kế riêng cho vấn đề cụ thể của tổ chức thuộc nhóm tùy chỉnh. Vì thế, đừng phân loại chỉ dựa vào việc công cụ có dùng AI hay không.

### Câu 7: Phân biệt tập huấn luyện và tập kiểm tra

Tập huấn luyện giúp mô hình học mẫu; tập kiểm tra giúp đánh giá mô hình trên dữ liệu tách riêng. Nếu dùng cùng một dữ liệu để dạy và chấm, phép đánh giá không cho biết tốt mô hình xử lý dữ liệu chưa gặp đến đâu. Do đó phương án đúng phải giữ vai trò hai tập tách biệt.

### Câu 10: Đánh giá nhiệm vụ có hợp AI tạo sinh

Đề hỏi đủ ba câu sàng lọc: nhiệm vụ có sáng tạo không, có thể lặp lại để cải thiện không, và có nguồn lực giám sát không. Một câu trả lời “có” cho cả ba cho thấy AI có thể hữu ích, nhưng vẫn phải kiểm tra đầu ra. Nếu thiếu một điều kiện, hãy cân nhắc cách khác hoặc chỉ dùng AI cho phần việc phù hợp. Không nên hiểu bộ câu hỏi này như bảo đảm rằng mọi kết quả AI đều đúng.

## 7. Những lỗi thường gặp

- **Tăng cường và tự động hóa:** tăng cường hỗ trợ con người làm tốt hơn; tự động hóa để hệ thống thực hiện phần việc mà không cần người can thiệp ở từng bước. Một quy trình có thể kết hợp cả hai.
- **Công cụ và mô hình:** công cụ là phần mềm người dùng tương tác; mô hình là chương trình tạo năng lực AI bên trong. Ví von như xe và động cơ giúp nhớ sự khác nhau.
- **Tập huấn luyện và tập kiểm tra:** một tập dùng để học, tập kia dùng để đánh giá. Đánh giá cần dữ liệu dành riêng cho việc kiểm tra.
- **Đầu ra trôi chảy và đầu ra đáng tin:** cách diễn đạt tự tin không chứng minh nội dung chính xác. Ảo giác AI và giới hạn kiến thức khiến việc kiểm tra vẫn cần thiết.
- **Tạo bản nháp và quyết định cuối:** AI có thể gợi ý hoặc soạn thảo; con người cần đảm bảo thông tin đúng, phù hợp và có trách nhiệm trước khi dùng.

## 8. Câu hỏi ôn tập

### Câu 1

AI tăng cường trong quy trình làm việc được hiểu như thế nào?

A. Dùng AI để cải thiện công việc, trong khi con người vẫn tham gia.  
B. Chuyển toàn bộ trách nhiệm và quyết định cho AI.  
C. Dùng AI chỉ để lưu trữ dữ liệu.  
D. Loại bỏ mọi bước kiểm tra của con người.  

**Đáp án:** A. **Giải thích:** AI tăng cường hỗ trợ nâng cao sản phẩm hoặc năng lực con người. B và D nhầm hỗ trợ với thay thế; C không mô tả việc cải thiện công việc.

### Câu 2

Đâu là ví dụ phù hợp nhất về AI tự động hóa?

A. Nhân viên nhờ AI gợi ý chủ đề cho buổi động não.  
B. Hệ thống tự phân loại thư đến theo mức ưu tiên để nhân viên xử lý.  
C. Quản lý tự đọc từng thư và ghi chú thủ công.  
D. Nhân viên yêu cầu AI giải thích một khái niệm.  

**Đáp án:** B. **Giải thích:** Hệ thống tự xử lý bước phân loại lặp lại. A và D là hỗ trợ con người; C không dùng AI.

### Câu 3

Một nhóm đang chọn công cụ cho một nhiệm vụ. Phát biểu nào mô tả đúng ba cách tiếp cận AI?

A. Công cụ độc lập luôn cần tổ chức xây mô hình mới.  
B. Tính năng tích hợp là một ứng dụng riêng biệt bên ngoài phần mềm.  
C. Giải pháp tùy chỉnh được thiết kế để giải quyết một vấn đề cụ thể.  
D. Cả ba cách tiếp cận đều chỉ là tên khác nhau của mô hình AI.  

**Đáp án:** C. **Giải thích:** Giải pháp tùy chỉnh nhắm tới vấn đề cụ thể. A mô tả sai công cụ độc lập; B đảo nghĩa tính năng tích hợp; D nhầm cách tiếp cận sản phẩm với mô hình vận hành bên trong.

### Câu 4

Giả sử một nhân viên mở chức năng AI ngay trong phần mềm chỉnh sửa ảnh để làm mờ hậu cảnh. Đây là cách tiếp cận nào?

A. Công cụ AI độc lập  
B. Tập kiểm tra  
C. Giải pháp AI tùy chỉnh  
D. Tính năng AI tích hợp  

**Đáp án:** D. **Giải thích:** Chức năng nằm sẵn trong phần mềm quen thuộc nên là tính năng tích hợp. A là phần mềm riêng; B là dữ liệu đánh giá mô hình; C là ứng dụng thiết kế riêng cho vấn đề cụ thể.

### Câu 5

Phát biểu nào phân biệt đúng mô hình AI và công cụ AI?

A. Mô hình là giao diện; công cụ là dữ liệu huấn luyện.  
B. Công cụ là phần mềm người dùng thao tác; mô hình cung cấp năng lực AI bên trong.  
C. Mô hình chỉ dùng cho hình ảnh; công cụ chỉ dùng cho văn bản.  
D. Công cụ và mô hình luôn là cùng một thành phần.  

**Đáp án:** B. **Giải thích:** Công cụ giúp người dùng thực hiện nhiệm vụ; mô hình xử lý đầu vào theo năng lực đã được huấn luyện. A, C và D đều gán sai hoặc giới hạn sai vai trò.

### Câu 6

Thứ tự nào mô tả đúng sáu bước phát triển và huấn luyện mô hình AI?

A. Thu thập dữ liệu, triển khai, xác định vấn đề, huấn luyện, chuẩn bị dữ liệu, đánh giá.  
B. Xác định vấn đề, huấn luyện, thu thập dữ liệu, triển khai, đánh giá, chuẩn bị dữ liệu.  
C. Xác định vấn đề, thu thập dữ liệu, chuẩn bị dữ liệu, huấn luyện, đánh giá, triển khai.  
D. Chuẩn bị dữ liệu, xác định vấn đề, đánh giá, thu thập dữ liệu, triển khai, huấn luyện.  

**Đáp án:** C. **Giải thích:** Trước hết xác định vấn đề, rồi thu thập và chuẩn bị dữ liệu. Tiếp theo huấn luyện, đánh giá và khi đạt yêu cầu mới triển khai. Các phương án khác đặt huấn luyện hoặc triển khai trước các bước cần thiết.

### Câu 7

Tập huấn luyện và tập kiểm tra có vai trò nào?

A. Cả hai đều chỉ dùng để trình bày kết quả cho người dùng.  
B. Tập kiểm tra dạy mô hình; tập huấn luyện dùng để chấm mô hình.  
C. Tập huấn luyện dùng để dạy mô hình; tập kiểm tra dùng để đánh giá.  
D. Hai tập phải luôn chứa chính xác cùng các ví dụ và cùng mục đích.  

**Đáp án:** C. **Giải thích:** Tập huấn luyện giúp mô hình học; tập kiểm tra đánh giá hiệu suất trên dữ liệu dành riêng cho kiểm tra. B đảo ngược chức năng; A và D không đúng mục đích tách tập.

### Câu 8

Prompt có vai trò gì khi sử dụng AI tạo sinh?

A. Hướng dẫn AI về nhiệm vụ hoặc nội dung cần tạo.  
B. Bảo đảm mô hình không thể mắc lỗi.  
C. Thay thế việc kiểm tra thông tin đầu ra.  
D. Cập nhật tự động mọi kiến thức của mô hình.  

**Đáp án:** A. **Giải thích:** Prompt là lời nhắc để giao nhiệm vụ và định hướng đầu ra; có thể tinh chỉnh nhiều lần. Nó không bảo đảm tính đúng (B), không thay việc kiểm tra (C), và không tự cập nhật kiến thức (D).

### Câu 9

Đúng hay sai: Nếu AI viết câu trả lời trôi chảy và tự tin thì nội dung đó chắc chắn chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đầu ra trôi chảy vẫn có thể chứa ảo giác hoặc thông tin ngoài giới hạn kiến thức. Cần kiểm chứng trước khi sử dụng.

### Câu 10

Trước khi dùng AI tạo sinh cho một nhiệm vụ, cần tự hỏi những điều nào sau đây (chọn nhiều)?

A. Nhiệm vụ có mang tính sáng tạo không?  
B. Có thể lặp lại nhiệm vụ để cải thiện kết quả không?  
C. Có đủ nguồn lực để con người giám sát không?  
D. AI có thể thay thế hoàn toàn trách nhiệm của người dùng không?  

**Đáp án:** A, B, C. **Giải thích:** Ba câu hỏi sàng lọc là mức độ sáng tạo, khả năng lặp lại để cải thiện và nguồn lực giám sát. D đi ngược nguyên tắc con người vẫn chịu trách nhiệm.

### Câu 11

Giả sử một nhóm tiếp thị cần khởi động ý tưởng cho chiến dịch, có thể xem xét nhiều bản nháp và nhân viên có thời gian kiểm tra. Cách dùng AI nào phù hợp nhất?

A. Để AI tự phát hành nội dung mà không ai xem lại.  
B. Dùng AI gợi ý ý tưởng, rồi nhóm chọn, chỉnh sửa và kiểm chứng nội dung.  
C. Không cho phép nhóm xem đầu ra AI.  
D. Dùng AI làm căn cứ duy nhất cho mọi quyết định kinh doanh.  

**Đáp án:** B. **Giải thích:** Nhiệm vụ sáng tạo, có thể lặp lại và có người giám sát; AI phù hợp để hỗ trợ động não. A bỏ khâu kiểm tra; C vô hiệu hóa vai trò hợp tác; D giao quyết định quá mức cho AI.

### Câu 12

Giả sử một nhân viên phải thương lượng giá và điều khoản với nhà cung cấp, trong đó quan hệ và giao tiếp trực tiếp là trọng tâm. Nhận định nào phù hợp nhất?

A. AI nên tự thương lượng và chốt mọi điều khoản.  
B. Đây luôn là nhiệm vụ lặp lại nên không cần con người.  
C. Có thể cân nhắc dùng AI cho việc phụ trợ, nhưng không nên xem AI tạo sinh là bên thay thế năng lực quan hệ và thương lượng của con người.  
D. AI tạo sinh phù hợp vì mọi nhiệm vụ công việc đều có tính sáng tạo.  

**Đáp án:** C. **Giải thích:** Thương lượng cần giao tiếp và xây dựng quan hệ, nên con người đảm nhiệm tốt hơn. AI có thể hỗ trợ phần chuẩn bị nếu phù hợp, nhưng A và B loại bỏ vai trò con người; D khái quát sai.

### Câu 13

Đúng hay sai: Con người trong vòng lặp có thể xem xét, chỉnh sửa đầu ra AI và đưa phản hồi để cải thiện cách hệ thống được sử dụng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Con người có thể tham gia kiểm tra, xác minh, tinh chỉnh đầu ra và cung cấp phản hồi. Cách làm này giúp giảm rủi ro sai lệch và giữ trách nhiệm ở con người.

### Câu 14

Mô tả ngắn sáu bước phát triển một mô hình AI và nêu một lý do cần đánh giá trước khi triển khai.

**Đáp án:** Xác định vấn đề, thu thập dữ liệu, chuẩn bị dữ liệu, huấn luyện mô hình, đánh giá mô hình rồi triển khai. Đánh giá giúp phát hiện vấn đề như dữ liệu chưa đủ hoặc thiên lệch trước khi đưa mô hình vào sử dụng.

## 9. Tóm tắt kiến thức

- AI tăng cường giúp con người cải thiện công việc; AI tự động hóa xử lý phần việc lặp lại với ít can thiệp hơn.
- Công cụ AI có thể độc lập, tích hợp sẵn hoặc tùy chỉnh; mô hình là thành phần cung cấp năng lực bên trong công cụ.
- Mô hình phát triển qua sáu bước: xác định vấn đề, thu thập dữ liệu, chuẩn bị dữ liệu, huấn luyện, đánh giá và triển khai.
- Tập huấn luyện dùng để dạy; tập kiểm tra dùng để đánh giá mô hình.
- Prompt hướng dẫn AI tạo đầu ra nhưng không loại bỏ giới hạn kiến thức hay nguy cơ ảo giác.
- Con người cần kiểm tra, chỉnh sửa và quyết định cách dùng đầu ra theo nguyên tắc AI có trách nhiệm.
- Trước khi dùng AI tạo sinh, cân nhắc tính sáng tạo, khả năng lặp lại để cải thiện và nguồn lực giám sát.

## 10. Bài học tiếp theo

Tiếp tục với [Mô hình ngôn ngữ lớn và kỹ thuật tạo lời nhắc](../03-nghe-thuat-viet-prompt/01-llm-va-ky-thuat-tao-loi-nhac.md) để tìm hiểu cách các mô hình ngôn ngữ lớn xử lý lời nhắc và cách hướng dẫn chúng hiệu quả hơn.
