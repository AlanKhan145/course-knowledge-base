---
id: "ursa--12"
title: "Ôn tập: Kiến trúc và các tác tử URSA"
description: "Hệ thống hóa kiến trúc URSA và vận dụng đúng vai trò của từng tác tử trong workflow nghiên cứu có phản hồi."
order: 8
duration: 30
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "scientific-research", "ursa"]
objectives:
  - "Giải thích động lực và các thành phần kiến trúc URSA."
  - "So sánh vai trò, đầu vào và đầu ra của các tác tử URSA."
  - "Phân tích các vòng phản hồi, chuẩn hóa đầu ra và giới hạn kiểm tra an toàn."
  - "Vận dụng kiến thức để chọn tác tử phù hợp cho một workflow nghiên cứu."
prerequisites:
  - "Thực hành thiết kế workflow nghiên cứu"
assessment: true
---

# Ôn tập: Kiến trúc và các tác tử URSA

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các tác tử lập kế hoạch, thực thi, nghiên cứu web, hình thành giả thuyết và tìm bài báo thành một workflow nghiên cứu có thể phối hợp. Nắm rõ đầu vào, đầu ra và điểm kiểm soát của mỗi tác tử giúp thiết kế quy trình hữu ích mà vẫn cần chuyên gia giám sát.

## 1. Tổng quan

Module này đưa URSA từ động lực khoa học đến kiến trúc và thực hành thiết kế workflow. Bối cảnh là các nghiên cứu dùng mô phỏng vật lý có thể bị chậm bởi những lần chạy tốn kém nhưng không giúp tiến gần hiểu biết mới. Trong các lĩnh vực như giam giữ quán tính bằng laser và mô hình vật liệu, mô phỏng độ trung thực cao đôi khi mất hàng giờ hoặc hàng ngày trên siêu máy tính; các lần chạy không hiệu quả có thể làm tiến độ khám phá chậm thêm nhiều tháng. Vì vậy, giá trị của AI không chỉ là chạy tự động, mà còn là giúp xác định nên khảo sát điều gì và điều chỉnh giả thuyết ra sao.

URSA là workflow tác tử mô-đun do Los Alamos National Laboratory phát triển cho cộng đồng khoa học. Các tác tử lập kế hoạch, nghiên cứu, hình thành giả thuyết và thực thi tác vụ tính toán có thể được ghép lại theo bài toán. Một số workflow có thể kết nối mô phỏng khoa học chuyên sâu, chẳng hạn mô hình radiation-hydrodynamics đã được tin cậy trong mô phỏng ICF. URSA bổ sung năng lực cho chuyên gia miền; nó không tự biến kết quả mô phỏng thành chân lý khoa học.

Điểm cốt yếu của module là phân biệt công việc của từng tác tử và các vòng phản hồi giữa chúng. Một quy trình có thể quay lại sửa kế hoạch sau phản biện, thay vì buộc mọi bước đi theo một đường thẳng. Bài ôn tập giúp bạn kiểm tra khả năng chọn tác tử, đọc cấu trúc đầu ra và nhận ra nơi cần con người rà soát.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao workflow nghiên cứu cần phối hợp tác tử và phản hồi.
- [ ] So sánh chức năng của năm nhóm tác tử URSA.
- [ ] Nhận diện vai trò của tiêu chí thành công, JSON, workspace và kiểm tra lệnh.
- [ ] Chọn cách tổ chức workflow phù hợp với một tình huống nghiên cứu.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Bối cảnh khoa học, động lực và các hướng nghiên cứu liên quan](./01-boi-canh-khoa-hoc-dong-luc-va-cac-huong-nghien-cuu.md), [Kiến trúc URSA và tác tử lập kế hoạch có phản biện, chuẩn hóa đầu ra](./02-kien-truc-ursa-va-tac-tu-lap-ke-hoach-co-phan-bien.md), [Tác tử thực thi công cụ, workspace, kiểm tra lệnh và tổng kết kết quả](./03-tac-tu-thuc-thi-cong-cu-workspace-kiem-tra-lenh-va.md), [Tác tử nghiên cứu web với thu thập, rà soát và tổng hợp](./04-tac-tu-nghien-cuu-web-voi-thu-thap-ra-soat-va-tong.md), [Tác tử hình thành giả thuyết qua phản biện và đối trọng](./05-tac-tu-hinh-thanh-gia-thuyet-qua-phan-bien-va-doi.md), và [Tác tử arXiv tìm kiếm, đọc nội dung và tổng hợp tài liệu khoa học](./06-tac-tu-arxiv-tim-kiem-doc-noi-dung-va-tong-hop-tai.md). Bài liền trước là [Thực hành thiết kế workflow nghiên cứu](./07-thuc-hanh-thiet-ke-workflow-nghien-cuu.md).

Nền tảng module một vẫn hữu ích: tác tử LLM kết hợp mô hình, trạng thái hoặc bộ nhớ, công cụ và quy tắc điều phối. Khi đánh giá workflow, hãy nhìn cả chất lượng kết quả lẫn cách hệ thống phối hợp, xử lý lỗi và cho phép kiểm tra.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Bài toán khoa học"] --> B["Lập kế hoạch"]
B --> C["Nghiên cứu web và arXiv"]
C --> D["Giả thuyết và phản biện"]
D --> E["Thực thi công cụ"]
E --> F["Kết quả và đánh giá"]
F --> B
D --> C
```

Bản đồ biểu diễn một vòng khả dĩ, không phải trình tự cứng cho mọi bài toán. Lập kế hoạch phân rã mục tiêu thành bước có đầu ra và tiêu chí thành công. Nghiên cứu web và arXiv bổ sung thông tin từ các loại tài liệu khác nhau. Tác tử giả thuyết dùng phản biện và đối trọng để cải thiện cách giải thích; thực thi công cụ tạo kết quả tính toán có thể được dùng để cập nhật kế hoạch. Chuyên gia miền vẫn cần xem xét giả định, chất lượng bằng chứng và tính phù hợp của mô phỏng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Composable agents** (tác tử có thể ghép nối) | Các tác tử chuyên biệt có giao diện đầu vào và đầu ra để kết hợp thành workflow giải bài toán phức tạp. | Đưa bản tổng hợp tài liệu cho tác tử lập kế hoạch. |
| **Feedback loop** (vòng phản hồi) | Cơ chế dùng đánh giá hoặc kết quả ở bước sau để quay lại điều chỉnh bước trước. | Reviewer yêu cầu bổ sung bước kiểm chứng rồi planner sửa kế hoạch. |
| **Planning agent** (tác tử lập kế hoạch) | Tạo kế hoạch theo bước, rà soát kế hoạch và chuyển kế hoạch đã duyệt sang dạng có cấu trúc. | Mỗi bước nêu mục tiêu, đầu ra, tiêu chí thành công và có cần mã hay không. |
| **Reviewer** (tác tử rà soát) | Thành phần đánh giá độ rõ, đầy đủ, liên quan, hiệu quả và khả thi của một phương án. | Trả trạng thái chấp thuận hoặc phản hồi để lập kế hoạch lại. |
| **Formalizer** (tác tử chuẩn hóa) | Chuyển kế hoạch đã qua rà soát thành dữ liệu có cấu trúc mà tác tử sau xử lý được. | Trả danh sách các từ điển JSON có trường tên bước và tiêu chí thành công. |
| **Execution agent** (tác tử thực thi) | Gọi công cụ để viết tệp, chạy lệnh hoặc thực hiện bước tính toán; sau đó tổng kết đầu ra. | Ghi mã vào workspace rồi yêu cầu chạy lệnh Python. |
| **Workspace** (không gian làm việc) | Thư mục được chuẩn bị để lưu tệp và hỗ trợ thực thi trong một tác vụ. | Tệp mã của bước phân tích được tạo trong thư mục tác vụ. |
| **Safety check** (kiểm tra an toàn) | Bước rà soát lệnh trước khi chạy nhằm giảm nguy cơ thao tác không mong muốn. | Lệnh được chuyển qua bước đánh giá; kiểm tra này chỉ bảo vệ ở mức tối thiểu. |
| **Research agent** (tác tử nghiên cứu web) | Tìm kiếm web, thu thập nội dung trang, tổng hợp theo ngữ cảnh và rà soát câu trả lời. | Tìm trang, trích nội dung liên quan rồi tóm tắt để giảm lượng văn bản chuyển tiếp. |
| **Hypothesizer agent** (tác tử hình thành giả thuyết) | Dùng thông tin tìm kiếm và tranh luận nội bộ giữa bộ tạo giả thuyết, critic và competitor để đề xuất lời giải. | Critic nêu điểm yếu, competitor đề xuất đối trọng, bộ tạo cập nhật giả thuyết. |
| **ArXiv agent** (tác tử arXiv) | Tìm bài qua API, lấy văn bản và metadata, tóm tắt nội dung cùng mô tả hình để tổng hợp tài liệu. | Từng bài được xử lý riêng rồi các bản tóm tắt được gộp theo câu hỏi. |
| **Vision-language model** (mô hình thị giác-ngôn ngữ) | Mô hình xử lý thông tin hình ảnh cùng ngôn ngữ để tạo mô tả có thể đưa vào tổng hợp văn bản. | Mô tả ngắn một đồ thị trong bài báo để đưa vào bản tóm tắt. |
| **Success criteria** (tiêu chí thành công) | Điều kiện quan sát được dùng để quyết định một bước đã đạt mục tiêu hay chưa. | Quy định đầu ra cần có bảng kết quả với các trường đã nêu. |

## 6. Ví dụ minh họa

**Câu 5** dễ nhầm vì cùng nhắc đến phản biện nhưng hỏi thứ tự và vai trò của các thành phần trong tác tử giả thuyết. Hãy xác định ai tạo giả thuyết ban đầu, ai tìm điểm yếu, ai tạo phương án đối trọng; sau đó xem phản hồi quay về đâu. Phương án đúng là chuỗi generator → critic → competitor → generator. Phương án đặt competitor trước critic bỏ qua việc đối trọng cần biết phê bình ban đầu; phương án đưa researcher vào vị trí critic lẫn lộn tác tử nghiên cứu với tiểu tác tử tranh luận.

**Câu 8** kiểm tra sự khác nhau giữa bản tóm tắt web và xử lý arXiv. Research agent có thể dùng parser để lấy nội dung trang cụ thể rồi tóm tắt theo ngữ cảnh. ArXiv agent tìm bài qua API, lấy văn bản PDF cùng metadata, mô tả hình bằng mô hình thị giác-ngôn ngữ, rồi tóm tắt từng bài và gộp kết quả. Chỉ nói “cả hai đều tìm kiếm” là chưa mô tả được sự khác nhau trong vật liệu đầu vào.

**Câu 10** hỏi về độ tin cậy của kiểm tra lệnh. Có bước LLM xem xét lệnh giúp giảm rủi ro, nhưng ngữ cảnh module xác định bảo vệ hiện tại chỉ ở mức tối thiểu. Vì thế không thể kết luận lệnh đã được bảo đảm an toàn. Hãy chọn nhận định giữ được cả hai ý: có giảm rủi ro và vẫn cần kiểm soát bổ sung.

## 7. Những lỗi thường gặp

- **Lập kế hoạch** không đồng nghĩa **thực thi**: kế hoạch mô tả bước và điều kiện đạt; execution agent gọi công cụ để làm.
- **Reviewer** không phải **formalizer**: reviewer phản biện chất lượng; formalizer biến kết quả đã đạt yêu cầu thành cấu trúc JSON.
- **Research agent** không phải **hypothesizer agent**: một bên thu thập và tổng hợp thông tin; bên kia tổ chức tranh luận để hình thành lời giải.
- **Research web** không giống **ArXiv search**: web agent thu thập trang theo ngữ cảnh; ArXiv agent tải tập bài liên quan, đọc PDF, metadata và mô tả hình.
- **Kiểm tra lệnh** không phải bảo đảm an toàn tuyệt đối: đây là lớp giảm rủi ro hạn chế.
- **Workflow tuyến tính** không phải yêu cầu bắt buộc: URSA hỗ trợ vòng lặp và cơ chế phản hồi.
- **Mô phỏng** không tự xác nhận giả thuyết: cần xem giả định, độ tin cậy của mô hình và cách diễn giải kết quả.

## 8. Câu hỏi ôn tập

### Câu 1

Động lực khoa học nào phù hợp nhất với việc dùng URSA trong các workflow mô phỏng tốn kém?

A. Tăng số lần chạy bằng cách bỏ qua bước chọn bài toán.  
B. Giúp nhận diện mô phỏng đáng chạy và tránh những lần chạy không tạo thêm hiểu biết.  
C. Thay mọi mô hình vật lý bằng văn bản do LLM tạo ra.  
D. Chuyển toàn bộ việc diễn giải kết quả khỏi chuyên gia miền.  

**Đáp án:** B. **Giải thích:** Mục tiêu là giảm nút thắt do mô phỏng kém hữu ích và hỗ trợ nghiên cứu; các phương án khác gán cho URSA vai trò không có.

### Câu 2

Tác tử lập kế hoạch URSA gồm những thành phần chức năng nào?

A. Bộ tạo kế hoạch, reviewer và formalizer.  
B. Bộ tìm kiếm, parser và mô hình thị giác-ngôn ngữ.  
C. Bộ ghi tệp, bộ chạy lệnh và bộ tải PDF.  
D. Generator, critic và competitor.  

**Đáp án:** A. **Giải thích:** Ba thành phần của planning agent là tạo kế hoạch, rà soát và chuẩn hóa; các lựa chọn khác thuộc nhóm tác tử khác.

### Câu 3

Trong một bước kế hoạch URSA, thông tin nào là phù hợp để giúp tác tử sau thực hiện và đánh giá bước đó?

A. Chỉ tên bước và một câu khuyến khích chung.  
B. Tên tác giả, danh sách URL và số trang dự kiến.  
C. Tên, mục tiêu, đầu ra mong đợi, tiêu chí thành công và chỉ dấu có cần viết/chạy mã.  
D. Mã nguồn hoàn chỉnh, kết quả cuối và kết luận khoa học đã xác nhận.  

**Đáp án:** C. **Giải thích:** Kế hoạch cần đủ mục tiêu, đầu ra và tiêu chí; nó cũng chỉ rõ nhu cầu mã. Các chi tiết khác không thay thế được các trường này.

### Câu 4

Đúng hay sai: formalizer chuyển kế hoạch thành cấu trúc JSON để các bước downstream xử lý nhất quán hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Formalizer tạo danh sách từ điển JSON với các trường cho từng bước; reviewer đảm nhiệm việc đánh giá nội dung.

### Câu 5

Tác tử hình thành giả thuyết URSA nhận phản hồi theo trình tự nào?

A. Critic tạo giả thuyết, generator viết phản biện, competitor tóm tắt web.  
B. Competitor tạo bản cuối, critic chuẩn hóa JSON, generator chạy mô phỏng.  
C. Research agent phản biện, planner tạo đối trọng, executor duyệt giả thuyết.  
D. Generator đề xuất, critic tìm điểm yếu, competitor nêu đối trọng, generator cập nhật.  

**Đáp án:** D. **Giải thích:** Đây là vòng tranh luận nội bộ: giả thuyết ban đầu được phê bình, đối trọng được đề xuất, rồi generator dùng phản hồi để sửa.

### Câu 6

Giả sử nhóm nghiên cứu cần viết mã phân tích, lưu tệp trong thư mục tác vụ, chạy lệnh và nhận bản tổng kết stdout cùng stderr. Tác tử nào phù hợp nhất?

A. ArXiv agent, vì nó tải PDF và metadata bài báo.  
B. Execution agent, vì nó dùng công cụ workspace và chạy lệnh.  
C. Hypothesizer agent, vì nó có critic và competitor.  
D. Research agent, vì nó tổng hợp nội dung trang web.  

**Đáp án:** B. **Giải thích:** Execution agent xử lý viết tệp và chạy lệnh qua công cụ, rồi tổng kết đầu ra. Những tác tử còn lại tập trung vào tài liệu hoặc giả thuyết.

### Câu 7

Khi reviewer thấy kế hoạch thiếu bước kiểm chứng, hành vi nào phù hợp với thiết kế planning agent?

A. Bỏ phản hồi và gửi kế hoạch thiếu bước sang executor.  
B. Chuyển nguyên nhận xét thành bản tổng kết arXiv.  
C. Dùng phản hồi để planner cải thiện kế hoạch, lặp trong giới hạn cấu hình.  
D. Chạy lệnh bất kỳ để xem kế hoạch có khả thi không.  

**Đáp án:** C. **Giải thích:** Reviewer có thể trả kế hoạch để cải thiện; vòng lặp dừng khi được duyệt hoặc chạm giới hạn. Chạy lệnh không phải cách thay thế bước lập kế hoạch.

### Câu 8

Chọn nhiều mô tả đúng về khác biệt giữa research agent và ArXiv agent.

A. Research agent có thể dùng web parser để thu thập nội dung trang theo ngữ cảnh.  
B. ArXiv agent chỉ tìm tiêu đề, không xử lý văn bản PDF.  
C. ArXiv agent có thể dùng mô hình thị giác-ngôn ngữ để mô tả hình trong bài.  
D. Research agent và ArXiv agent đều chỉ tạo kế hoạch JSON.  

**Đáp án:** A, C. **Giải thích:** Research agent tìm và trích nội dung web rồi tóm tắt; ArXiv agent xử lý PDF, metadata và mô tả hình. B và D mô tả sai chức năng.

### Câu 9

Đúng hay sai: nếu một lệnh vượt qua bước kiểm tra an toàn bằng LLM thì có thể xem là chắc chắn an toàn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kiểm tra này giảm rủi ro nhưng chỉ cung cấp mức bảo vệ tối thiểu, không phải bảo đảm tuyệt đối.

### Câu 10

Giả sử một workflow nghiên cứu cần điều chỉnh giả thuyết sau khi kết quả tính toán không phù hợp với dự đoán. Thiết kế nào thể hiện đúng tính composable và có phản hồi?

A. Kết thúc ngay sau khi executor chạy xong, không chuyển kết quả cho bước nào khác.  
B. Tạo kế hoạch một lần, cấm mọi tác tử phản biện để giữ nguyên trình tự.  
C. Chuyển đầu ra thực thi và phản biện về bước thích hợp để cập nhật giả thuyết hoặc kế hoạch.  
D. Gửi mọi tệp cho ArXiv agent để thay thế toàn bộ quy trình.  

**Đáp án:** C. **Giải thích:** Workflow có thể nối tác tử và tạo vòng quay lại dựa trên kết quả. Các lựa chọn khác loại bỏ phản hồi hoặc dùng sai tác tử.

### Câu 11

ArXiv agent tạo tổng quan tài liệu theo chuỗi xử lý nào?

A. Tìm qua API, tải số bài do người dùng chọn từ nhóm đầu, trích văn bản và metadata, mô tả hình, tóm tắt từng bài rồi gộp.  
B. Tạo giả thuyết, yêu cầu competitor sửa, rồi ghi lệnh chạy vào workspace.  
C. Duyệt mọi trang web, bỏ qua PDF và chỉ giữ tiêu đề bài.  
D. Chuyển kế hoạch thành JSON, sau đó xóa metadata để tổng hợp.  

**Đáp án:** A. **Giải thích:** Chuỗi này phản ánh các bước fetch, trích xuất văn bản/metadata, mô tả hình, tóm tắt độc lập và tổng hợp.

### Câu 12

Nêu hai lý do khiến đầu ra có cấu trúc và tiêu chí thành công hữu ích trong workflow nhiều tác tử.

**Đáp án:** Đầu ra có cấu trúc giúp tác tử downstream đọc và xử lý thông tin nhất quán. Tiêu chí thành công làm rõ điều kiện cần kiểm tra để biết một bước đã đạt mục tiêu chưa.

### Câu 13

Đúng hay sai: URSA chỉ hỗ trợ quy trình tuyến tính, nên không thể đưa phản hồi của reviewer về bước lập kế hoạch.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kiến trúc hướng tới workflow có thể ghép nối, hỗ trợ vòng lặp và cơ chế phản hồi thay cho quy trình tuyến tính bắt buộc.

### Câu 14

Nêu một lý do chuyên gia miền vẫn cần tham gia khi URSA kết nối với mô phỏng khoa học.

**Đáp án:** Chuyên gia cần đánh giá giả định, mức phù hợp của mô hình và ý nghĩa khoa học của kết quả. Tự động hóa hỗ trợ công việc nghiên cứu nhưng không tự bảo đảm diễn giải đúng.

## 9. Tóm tắt kiến thức

- URSA ghép các tác tử chuyên biệt để hỗ trợ nghiên cứu khoa học và tính toán.
- Workflow có thể có vòng phản hồi, không nhất thiết chỉ đi theo chuỗi tuyến tính.
- Planning agent tạo, rà soát và chuẩn hóa kế hoạch; đầu ra có cấu trúc hỗ trợ xử lý downstream.
- Execution agent dùng workspace và công cụ viết tệp, chạy lệnh, rồi tổng kết kết quả; kiểm tra an toàn hiện chỉ giảm rủi ro.
- Research agent thu thập và tổng hợp web; hypothesizer tổ chức generator, critic và competitor để cải thiện giả thuyết.
- ArXiv agent xử lý bài báo, văn bản, metadata và mô tả hình trước khi tổng hợp tài liệu.
- Chuyên gia miền vẫn cần kiểm tra bằng chứng, mô hình và diễn giải trong ứng dụng khoa học có hệ quả cao.

## 10. Bài học tiếp theo

Tiếp tục với [Thực nghiệm tối ưu hàm và xây dựng mô hình thay thế](../03-thuc-nghiem-va-danh-gia/01-thuc-nghiem-toi-uu-ham-va-xay-dung-mo-hinh-thay-the.md), nơi kiến trúc và tác tử được đặt trong một bài toán thực nghiệm cụ thể.
