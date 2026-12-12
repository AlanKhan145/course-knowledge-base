---
id: "gda-prepare--18"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ về thiên lệch, ROCCC, đạo đức và quyền riêng tư để đánh giá dữ liệu và chọn cách xử lý phù hợp."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "dao-duc-du-lieu", "thien-lech"]
objectives:
  - "Giải thích các thuật ngữ cốt lõi về thiên lệch, nguồn dữ liệu và đạo đức dữ liệu."
  - "Phân biệt bốn loại thiên kiến và vận dụng ROCCC để đánh giá nguồn."
  - "Nhận diện tình huống liên quan đến đồng ý, quyền riêng tư, dữ liệu mở và ẩn danh hóa."
  - "Chọn cách xử lý phù hợp trong các tình huống thực tế về dữ liệu."
prerequisites:
  - "Dữ liệu mở, dữ liệu bên thứ ba, PII và các nguồn dữ liệu mở"
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các khái niệm về thiên lệch, chất lượng nguồn dữ liệu, đạo đức và quyền riêng tư. Nắm chắc chúng giúp bạn đánh giá dữ liệu trước khi phân tích và hạn chế gây hại cho những người được dữ liệu đại diện.

## 1. Tổng quan

Trong module này, bạn đã học cách nhận ra dữ liệu bị lệch, đánh giá nguồn bằng ROCCC, cân nhắc trách nhiệm đạo đức khi thu thập và sử dụng dữ liệu, cũng như bảo vệ thông tin riêng tư. Các chủ đề này liên quan chặt chẽ: nguồn thiếu đại diện có thể tạo kết quả sai; dữ liệu nhạy cảm bị dùng không đúng mục đích có thể gây hại dù phép tính chính xác.

Bài ôn tập giúp bạn hệ thống lại từ vựng, phân biệt các khái niệm gần nhau và tự kiểm tra qua các tình huống. Khi làm câu hỏi, hãy xác định chi tiết quyết định trong tình huống trước, rồi mới chọn thuật ngữ.

## 2. Mục tiêu học tập

- [ ] Giải thích các thuật ngữ chính về thiên lệch, ROCCC và đạo đức dữ liệu.
- [ ] So sánh thiên kiến lấy mẫu, quan sát, diễn giải và xác nhận.
- [ ] Vận dụng nguyên tắc đồng ý, minh bạch giao dịch và quyền riêng tư vào tình huống.
- [ ] Nhận diện dữ liệu mở và thông tin cần ẩn danh hóa.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Thiên lệch, độ tin cậy, dữ liệu tốt và xấu: nền tảng của dữ liệu khách quan](./01-thien-lech-do-tin-cay-va-du-lieu-tot-xau.md), [Bốn loại thiên kiến dữ liệu: lấy mẫu, quan sát, diễn giải, xác nhận](./03-bon-loai-thien-kien-du-lieu.md), [Tiêu chí ROCCC: đánh giá nguồn dữ liệu tốt và xấu](./04-tieu-chi-roccc-danh-gia-nguon-du-lieu.md), [Đạo đức dữ liệu: các khía cạnh và trách nhiệm với con người trong dữ liệu](./05-dao-duc-du-lieu.md), [Quyền riêng tư dữ liệu và ẩn danh hóa dữ liệu](./06-quyen-rieng-tu-du-lieu-va-an-danh-hoa.md), [Dữ liệu mở: khái niệm, tiêu chuẩn, lợi ích và thách thức](./07-du-lieu-mo-khai-niem-tieu-chuan-va-thach-thuc.md) và bài trước [Dữ liệu mở, dữ liệu bên thứ ba, PII và các nguồn dữ liệu mở](./08-du-lieu-mo-quyen-rieng-tu-va-nguon-du-lieu-mo.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Thiên vị và thiên lệch"] --> B["Mẫu đại diện"]
 A --> C["Phân tích công bằng"]
 D["ROCCC"] --> E["Nguồn dữ liệu tốt"]
 F["Đạo đức dữ liệu"] --> G["Đồng ý và minh bạch"]
 F --> H["Quyền riêng tư"]
 H --> I["Ẩn danh hóa"]
 J["Dữ liệu mở"] --> K["Truy cập và tái sử dụng"]
```

Thiên vị có thể xuất hiện khi chọn mẫu, quan sát hoặc diễn giải dữ liệu; thiên kiến xác nhận khiến người phân tích ưu tiên thông tin hợp với niềm tin sẵn có. ROCCC là phép kiểm tra năm chiều của nguồn: đáng tin cậy, nguyên bản, toàn diện, cập nhật và được trích dẫn. Đạo đức dữ liệu nhắc ta xem xét quyền và lợi ích của con người ở mỗi bước. Dữ liệu mở có thể được truy cập và tái sử dụng, nhưng tính mở không xóa bỏ nghĩa vụ bảo vệ thông tin nhạy cảm. Ẩn danh hóa làm giảm khả năng nhận diện cá nhân.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Bad data source** (nguồn dữ liệu kém) | *"A data source that is not reliable, original, comprehensive, current, and cited (ROCCC)"* — nguồn không đáp ứng một hay nhiều tiêu chí ROCCC. | Danh sách cũ không rõ ai tạo. |
| **Bias** (thiên vị) | *"A conscious or subconscious preference in favor of or against a person, group of people, or thing"* — sự ưu ái hoặc bất lợi có ý thức hay vô thức. | Chỉ tin phản hồi tích cực về sản phẩm mình thích. |
| **Confirmation bias** (thiên kiến xác nhận) | *"The tendency to search for or interpret information in a way that confirms pre-existing beliefs"* — xu hướng tìm hoặc diễn giải thông tin để củng cố niềm tin sẵn có. | Chỉ tìm đánh giá ủng hộ lựa chọn ban đầu. |
| **Consent** (sự đồng ý) | *"The aspect of data ethics that presumes an individual’s right to know how and why their personal data will be used before agreeing to provide it"* — cá nhân có quyền biết dữ liệu được dùng thế nào và vì sao trước khi đồng ý cung cấp. | Người tham gia được báo mục đích khảo sát. |
| **Cookie** (cookie) | *"A small file stored on a computer that contains information about its users"* — tệp nhỏ lưu trên máy tính, chứa thông tin về người dùng. | Trang web lưu tùy chọn phiên truy cập. |
| **Currency** (giá trị trao đổi) | *"The aspect of data ethics that presumes individuals should be aware of financial transactions resulting from the use of their personal data and the scale of those transactions"* — cá nhân nên biết các giao dịch tài chính phát sinh từ dữ liệu của mình và quy mô giao dịch. | Tổ chức thông báo dữ liệu được dùng trong hoạt động tạo doanh thu. |
| **Data anonymization** (ẩn danh hóa dữ liệu) | *"The process of protecting people's private or sensitive data by eliminating identifying information"* — bảo vệ dữ liệu riêng tư hoặc nhạy cảm bằng cách loại bỏ thông tin nhận diện. | Che số tài khoản trước khi chia sẻ bản phân tích. |
| **Data bias** (thiên lệch dữ liệu) | *"When a preference in favor of or against a person, group of people, or thing systematically skews data analysis results in a certain direction"* — thiên vị làm kết quả phân tích lệch có hệ thống theo một hướng. | Mẫu chỉ có người dùng một loại thiết bị. |
| **Data ethics** (đạo đức dữ liệu) | *"Well-founded standards of right and wrong that dictate how data is collected, shared, and used"* — các chuẩn mực đúng sai định hướng việc thu thập, chia sẻ và sử dụng dữ liệu. | Chỉ thu thập dữ liệu cần thiết, có thông báo. |
| **Data interoperability** (khả năng tương tác dữ liệu) | *"A key factor leading to the successful use of open data among companies and governments"* — yếu tố then chốt giúp doanh nghiệp và chính phủ sử dụng dữ liệu mở thành công; các hệ thống có thể kết nối, chia sẻ dữ liệu. | Hai hệ thống đọc được cùng định dạng dữ liệu. |
| **Data privacy** (quyền riêng tư dữ liệu) | *"Preserving a data subject’s information any time a data transaction occurs"* — bảo vệ thông tin của chủ thể dữ liệu mỗi khi diễn ra giao dịch dữ liệu. | Giới hạn người được xem hồ sơ khách hàng. |
| **Ethics** (đạo đức) | *"Well-founded standards of right and wrong that prescribe what humans ought to do, usually in terms of rights, obligations, benefits to society, fairness, or specific virtues"* — chuẩn mực đúng sai chỉ dẫn điều con người nên làm, xét đến quyền, nghĩa vụ, lợi ích xã hội, công bằng hoặc phẩm chất. | Cân nhắc tác động của quyết định lên người khác. |
| **Experimenter bias** (thiên kiến thí nghiệm) | *"The tendency for different people to observe things differently (also called observer bias)"* — xu hướng người khác nhau quan sát cùng sự việc khác nhau; còn gọi là thiên kiến quan sát. | Hai người ghi nhận kết quả đo khác nhau. |
| **Fairness** (tính công bằng) | *"A quality of data analysis that does not create or reinforce bias"* — đặc tính của phân tích không tạo ra hoặc củng cố thiên lệch. | Kiểm tra xem nhóm nào bị thiếu đại diện. |
| **First-party data** (dữ liệu bên thứ nhất) | *"Data collected by an individual or group using their own resources"* — dữ liệu do cá nhân hoặc nhóm tự thu thập bằng nguồn lực của mình. | Cửa hàng tự ghi nhận lượt ghé trang web. |
| **General Data Protection Regulation of the European Union (GDPR)** (Quy định bảo vệ dữ liệu chung của Liên minh châu Âu) | *"Policy-making body in the European Union created to help protect people and their data"* — trong tài liệu khóa học được mô tả là cơ quan hoạch định chính sách của EU nhằm giúp bảo vệ con người và dữ liệu của họ. | Quy định bảo vệ dữ liệu cá nhân tại EU. |
| **Good data source** (nguồn dữ liệu tốt) | *"A data source that is reliable, original, comprehensive, current, and cited (ROCCC)"* — nguồn đáng tin cậy, nguyên bản, toàn diện, cập nhật và có trích dẫn. | Bộ dữ liệu có tác giả, phương pháp và ngày cập nhật rõ. |
| **Interpretation bias** (thiên kiến diễn giải) | *"The tendency to interpret ambiguous situations in a positive or negative way"* — xu hướng diễn giải tình huống mơ hồ theo hướng tích cực hoặc tiêu cực. | Quản lý xem mọi nhận xét mơ hồ là lời khen. |
| **Observer bias** (thiên kiến quan sát) | *"The tendency for different people to observe things differently (also called experimenter bias)"* — xu hướng người khác nhau quan sát sự việc khác nhau; còn gọi là thiên kiến thí nghiệm. | Người đo làm tròn số theo cách khác nhau. |
| **Open data** (dữ liệu mở) | *"Data that is available to the public"* — dữ liệu được cung cấp cho công chúng; việc sử dụng còn cần tuân theo điều khoản và bảo vệ quyền riêng tư. | Dữ liệu chất lượng không khí cho phép tải và tái sử dụng. |
| **Openness** (tính cởi mở) | *"The aspect of data ethics that promotes the free access, usage, and sharing of data"* — khía cạnh đạo đức thúc đẩy truy cập, sử dụng và chia sẻ dữ liệu tự do. | Công bố dữ liệu với điều khoản mở rõ ràng. |
| **Sampling bias** (thiên kiến lấy mẫu) | *"Overrepresenting or underrepresenting certain members of a population as a result of working with a sample that is not representative of the population as a whole"* — một số thành viên bị đại diện quá mức hoặc thiếu mức do mẫu không đại diện cho toàn bộ quần thể. | Khảo sát trải nghiệm công viên chỉ qua mạng bỏ sót người không có internet. |
| **Transaction transparency** (minh bạch giao dịch) | *"The aspect of data ethics that presumes all data-processing activities and algorithms should be explainable and understood by the individual who provides the data"* — hoạt động xử lý và thuật toán cần được giải thích để người cung cấp dữ liệu hiểu. | Nêu rõ hệ thống dùng dữ liệu thế nào để đưa ra kết quả. |
| **Unbiased sampling** (lấy mẫu không thiên lệch) | *"When the sample of the population being measured is representative of the population as a whole"* — mẫu được đo đại diện cho toàn bộ quần thể. | Mời ngẫu nhiên người thuộc các nhóm trong quần thể. |

> [!NOTE] Hiệu chỉnh thuật ngữ
> GDPR là một quy định của Liên minh châu Âu về bảo vệ dữ liệu, không phải một cơ quan hoạch định chính sách. Cách diễn đạt trong bảng đã được chỉnh cho chính xác.

## 6. Ví dụ minh họa

**Tình huống 1: người quản lý diễn giải phản hồi.** Người quản lý chọn sản phẩm mình thích, rồi hiểu mọi nhận xét không rõ ràng là tích cực. Chi tiết then chốt là cách họ diễn giải thông tin mơ hồ theo hướng có lợi cho niềm tin sẵn có. Đáp án phù hợp nhất là thiên kiến diễn giải. Thiên kiến xác nhận cũng liên quan đến niềm tin sẵn có, nhưng tập trung vào việc tìm kiếm hoặc diễn giải thông tin để xác nhận niềm tin đó; đề không nói người quản lý chủ động tìm thông tin xác nhận. Lấy mẫu và quan sát không mô tả hành vi này.

**Tình huống 2: khảo sát chỉ dành cho người có internet.** Quần thể cần khảo sát là người trải nghiệm công viên trong thành phố, nhưng cách tiếp cận loại những người không có internet. Vì một nhóm của quần thể ít có cơ hội tham gia, đây là thiên kiến lấy mẫu. Không phải thiên kiến quan sát vì vấn đề không nằm ở việc người khảo sát nhìn nhận khác nhau; cũng không có dấu hiệu người phân tích chỉ tìm xác nhận hay diễn giải mơ hồ.

**Tình huống 3: dữ liệu khách truy cập không có thông báo.** Công ty thu thập dữ liệu nhưng không cho khách biết lý do thu thập và cách sử dụng. Vấn đề chính là thiếu sự đồng ý có hiểu biết: cá nhân cần được biết mục đích và cách dùng trước khi đồng ý cung cấp. Minh bạch giao dịch quan tâm việc giải thích các hoạt động xử lý và thuật toán; ở tình huống này, câu hỏi nhấn vào lý do thu thập và cách dùng trước khi cung cấp, nên chọn đồng ý. Tính hiện tại nói về độ cập nhật, còn quyền riêng tư rộng hơn và không phải lựa chọn cụ thể nhất.

## 7. Những lỗi thường gặp

- **Thiên kiến diễn giải** và **thiên kiến xác nhận** đều có thể gắn với niềm tin. Hãy phân biệt: diễn giải tập trung vào cách hiểu tình huống mơ hồ; xác nhận tập trung vào xu hướng tìm hoặc hiểu thông tin để củng cố niềm tin sẵn có.
- **Thiên kiến quan sát** còn gọi là **thiên kiến thí nghiệm**. Nó xuất phát từ khác biệt trong quan sát giữa người này và người khác, không phải do mẫu thiếu đại diện.
- **Đồng ý** và **minh bạch giao dịch** liên quan nhau nhưng khác trọng tâm. Đồng ý yêu cầu người biết mục đích/cách dùng trước khi cung cấp dữ liệu; minh bạch yêu cầu hoạt động xử lý và thuật toán có thể giải thích, hiểu được.
- **Cập nhật** không đồng nghĩa với **nguyên bản**. Dữ liệu có thể do nguồn gốc đáng tin tạo ra nhưng đã quá cũ; ngược lại, dữ liệu mới vẫn có thể là bản sao chưa xác thực.
- **Dữ liệu mở** không có nghĩa mọi dữ liệu cá nhân đều nên công khai. Cần cân bằng khả năng truy cập và tái sử dụng với quyền riêng tư, sự đồng ý và điều khoản sử dụng.
- **Ẩn danh hóa** không phải sao chép dữ liệu. Băm, che giấu và làm trống có thể giúp giảm khả năng nhận diện; sao chép nguyên trạng không bảo vệ thông tin.

## 8. Câu hỏi ôn tập

### Câu 1

Một cá nhân đã từ chối cấp quyền cho công ty sử dụng dữ liệu cá nhân của mình, nhưng công ty vẫn sử dụng dữ liệu đó. Quyền nào bị vi phạm trực tiếp nhất?

A. Quyền kiểm tra, cập nhật hoặc sửa đổi dữ liệu của chính họ  
B. Tự do khỏi việc sử dụng không phù hợp dữ liệu của họ  
C. Bảo vệ khỏi việc truy cập trái phép vào dữ liệu riêng tư của họ  
D. Khả năng đồng ý hoặc từ chối cấp quyền sử dụng dữ liệu của họ  

**Đáp án:** D. **Giải thích:** Tình huống nhấn rõ người đó đã từ chối cấp quyền, nên quyền đưa ra hoặc từ chối sự đồng ý bị xâm phạm trực tiếp. B có thể liên quan đến việc sử dụng sai, nhưng câu hỏi được làm rõ để kiểm tra quyền cấp phép; A và C nói về quyền khác.

### Câu 2

Một nhà phân tích xác nhận tập dữ liệu do một trường đại học được công nhận tạo ra, nhưng phát hiện dữ liệu được thu thập từ 15 năm trước. Khía cạnh nào của ROCCC cần xem xét thêm?

A. Tính cập nhật  
B. Tính nguyên bản  
C. Độ tin cậy  
D. Việc trích dẫn  

**Đáp án:** A. **Giải thích:** Dữ liệu đã 15 năm tuổi có thể không còn phù hợp với nhu cầu hiện tại, nên cần đánh giá tính cập nhật. Việc xác nhận trường tạo dữ liệu đã hỗ trợ đánh giá độ tin cậy và nguồn gốc; tuổi dữ liệu không tự trả lời liệu nó có được trích dẫn hay không.

### Câu 3

Một bên cho vay muốn bảo vệ số an sinh xã hội và số tài khoản của khách hàng bằng cách ẩn danh hóa dữ liệu. Những kỹ thuật nào có thể hỗ trợ mục tiêu đó? (chọn nhiều)

A. Băm (hashing)  
B. Che giấu (masking)  
C. Sao chép (copying)  
D. Làm trống (blanking)  

**Đáp án:** A, B, D. **Giải thích:** Băm, che giấu và làm trống có thể loại bỏ hoặc che thông tin nhận diện theo cách phù hợp với mục đích xử lý. Sao chép nguyên trạng chỉ tạo thêm bản dữ liệu, không ẩn thông tin.

### Câu 4

Một quản lý cửa hàng chỉ chọn sản phẩm mình yêu thích. Khi khách hàng đưa ra phản hồi mơ hồ về sản phẩm, quản lý luôn hiểu đó là phản hồi tích cực. Đây là loại thiên kiến nào?

A. Thiên kiến diễn giải  
B. Thiên kiến xác nhận  
C. Thiên kiến lấy mẫu  
D. Thiên kiến quan sát  

**Đáp án:** A. **Giải thích:** Quản lý diễn giải tình huống mơ hồ theo hướng tích cực. Thiên kiến xác nhận thường thể hiện ở việc tìm hoặc diễn giải thông tin để xác nhận niềm tin có sẵn, nhưng điểm được hỏi ở đây là cách hiểu phản hồi mơ hồ. Lấy mẫu liên quan tính đại diện; quan sát liên quan khác biệt giữa người quan sát.

### Câu 5

Trước khi hoàn thành khảo sát, người tham gia tìm hiểu mục đích thu thập dữ liệu và thời gian lưu trữ. Khái niệm đạo đức dữ liệu nào được mô tả?

A. Tính riêng tư  
B. Sự đồng ý  
C. Ẩn danh hóa  
D. Độ tin cậy  

**Đáp án:** B. **Giải thích:** Sự đồng ý đòi hỏi cá nhân biết dữ liệu được thu thập vì sao và sử dụng thế nào trước khi cung cấp. Quyền riêng tư là khái niệm rộng hơn; ẩn danh hóa là kỹ thuật xử lý; độ tin cậy nói về chất lượng hoặc tính nhất quán.

### Câu 6

Một phòng giải trí khảo sát trải nghiệm công viên thành phố, nhưng khảo sát chỉ truy cập được với người có internet. Loại thiên kiến nào có khả năng xuất hiện?

A. Thiên kiến lấy mẫu  
B. Thiên kiến quan sát  
C. Thiên kiến xác nhận  
D. Thiên kiến diễn giải  

**Đáp án:** A. **Giải thích:** Người không có internet bị loại khỏi cơ hội tham gia, khiến mẫu có thể không đại diện cho toàn bộ người trải nghiệm công viên. Các lựa chọn khác không mô tả vấn đề về cơ hội được chọn vào mẫu.

### Câu 7

Điền vào chỗ trống: Nguyên tắc đạo đức dữ liệu _____ cho rằng cá nhân cần có khả năng hiểu các hoạt động và thuật toán xử lý dữ liệu của họ.

A. Tính cập nhật (currency)  
B. Quyền sở hữu (ownership)  
C. Sự đồng ý (consent)  
D. Minh bạch giao dịch (transaction transparency)  

**Đáp án:** D. **Giải thích:** Minh bạch giao dịch yêu cầu hoạt động xử lý và thuật toán có thể được giải thích, hiểu được. Tính cập nhật nói về dữ liệu còn phù hợp; quyền sở hữu nói về quyền kiểm soát; đồng ý nói về việc biết mục đích và cách dùng trước khi cung cấp.

### Câu 8

Một thành phố cung cấp cơ sở dữ liệu chất lượng không khí để doanh nghiệp, tổ chức phi lợi nhuận và công dân truy cập, tái sử dụng hoặc phân phối lại. Đây là loại dữ liệu nào?

A. Dữ liệu mở  
B. Dữ liệu miễn phí  
C. Dữ liệu được phép  
D. Dữ liệu đóng  

**Đáp án:** A. **Giải thích:** Tình huống mô tả quyền truy cập, tái sử dụng và phân phối lại, những đặc điểm của dữ liệu mở. Miễn phí chỉ nói đến giá, chưa đủ khẳng định quyền tái sử dụng; dữ liệu đóng bị hạn chế truy cập.

### Câu 9

Một công ty thu thập dữ liệu khách truy cập trang web nhưng không cho họ biết vì sao thu thập hoặc dữ liệu sẽ được sử dụng thế nào. Khía cạnh đạo đức nào bị vi phạm rõ nhất?

A. Sự đồng ý  
B. Minh bạch giao dịch  
C. Tính riêng tư  
D. Tính cập nhật  

**Đáp án:** A. **Giải thích:** Người dùng chưa được biết lý do thu thập và cách sử dụng để đưa ra lựa chọn có hiểu biết. Minh bạch giao dịch liên quan khả năng hiểu hoạt động xử lý và thuật toán; dữ kiện trong câu tập trung vào thông tin cần có trước khi cung cấp dữ liệu.

### Câu 10

Thông tin nào sau đây đặc biệt cần được ẩn danh hóa trước khi phân tích?

A. Màu tóc và tuổi của người tham gia  
B. Lịch sử mua hàng được gộp theo nhóm sản phẩm  
C. Dữ liệu trang web không có tên người dùng  
D. Số an sinh xã hội và hồ sơ y tế  

**Đáp án:** D. **Giải thích:** Số an sinh xã hội và hồ sơ y tế là thông tin nhạy cảm, có thể nhận diện hoặc gây rủi ro cho cá nhân. Các lựa chọn khác không trực tiếp nêu định danh nhạy cảm, dù vẫn cần đánh giá khả năng tái nhận diện khi kết hợp dữ liệu.

### Câu 11

Đúng hay sai: Hai nhà nghiên cứu có thể quan sát cùng một hiện tượng nhưng ghi nhận khác nhau; tình huống này có thể là thiên kiến quan sát.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thiên kiến quan sát, còn gọi là thiên kiến thí nghiệm, mô tả việc những người khác nhau quan sát sự việc theo cách khác nhau.

### Câu 12

Một tổ chức muốn công bố dữ liệu để cộng đồng tái sử dụng. Nêu hai điều cần cân nhắc để tính mở không xâm phạm quyền của cá nhân.

**Đáp án:** Tổ chức cần loại bỏ hoặc bảo vệ thông tin nhận diện, nhạy cảm và xem xét sự đồng ý cùng mục đích sử dụng. Cũng cần công bố điều khoản truy cập, tái sử dụng và phân phối lại một cách rõ ràng.

## 9. Tóm tắt kiến thức

- Thiên lệch làm kết quả lệch theo hướng có hệ thống; mẫu đại diện giúp hạn chế thiên kiến lấy mẫu.
- Thiên kiến quan sát là khác biệt trong cách quan sát; thiên kiến diễn giải là cách hiểu tình huống mơ hồ; thiên kiến xác nhận củng cố niềm tin sẵn có.
- ROCCC đánh giá nguồn theo năm tiêu chí: đáng tin cậy, nguyên bản, toàn diện, cập nhật và được trích dẫn.
- Đạo đức dữ liệu định hướng cách thu thập, chia sẻ và sử dụng dữ liệu; đồng ý và minh bạch giao dịch là hai khía cạnh khác nhau.
- Quyền riêng tư bảo vệ thông tin chủ thể dữ liệu; ẩn danh hóa loại bỏ hoặc che thông tin nhận diện.
- Dữ liệu mở cho phép công chúng truy cập, sử dụng và chia sẻ theo điều khoản mở, đồng thời vẫn phải tôn trọng quyền riêng tư.

## 10. Bài học tiếp theo

Tiếp tục với [Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại](../03-co-so-du-lieu-va-sieu-du-lieu/01-co-so-du-lieu-quan-he-khoa-chinh-va-khoa-ngoai.md) để tìm hiểu cách tổ chức dữ liệu thành các bảng có liên kết.
