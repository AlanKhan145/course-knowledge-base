---
id: "ursa--04"
title: "Ôn tập: Nền tảng hệ đa tác tử"
description: "Hệ thống hóa nền tảng tác tử LLM, phối hợp đa tác tử và cách đánh giá để người học phân tích, thiết kế workflow nghiên cứu có kiểm soát."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "evaluation", "research-workflows"]
objectives:
  - "Giải thích sự khác nhau giữa mô hình ngôn ngữ, chatbot, tác tử và hệ đa tác tử."
  - "Mô tả vòng lặp quan sát, quyết định, hành động cùng vai trò của trạng thái, công cụ, bộ nhớ và mục tiêu."
  - "So sánh cách phối hợp tác tử bằng phân công, bàn giao, thông điệp và đồ thị điều khiển."
  - "Vận dụng các tiêu chí đánh giá và cơ chế giới hạn, duyệt của con người để phân tích một workflow."
prerequisites:
  - "Đánh giá hệ đa tác tử"
assessment: true
---

# Ôn tập: Nền tảng hệ đa tác tử
> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các khái niệm về tác tử LLM, phối hợp nhiều tác tử và đánh giá thành một bản đồ ôn tập có thể dùng để phân tích workflow nghiên cứu. Nắm được các khái niệm này giúp chọn kiến trúc vừa đủ, phát hiện lỗi phối hợp và kiểm soát chi phí, độ trễ cùng chất lượng.

## 1. Tổng quan

Module nền tảng đi từ câu hỏi “LLM trở thành tác tử như thế nào?” đến “nhiều tác tử phối hợp ra sao?” và “làm sao biết hệ thống hoạt động tốt?”. Mô hình ngôn ngữ tạo nội dung dựa trên đầu vào; chatbot tổ chức tương tác hội thoại; tác tử có mục tiêu và có thể chọn hành động; hệ đa tác tử kết hợp nhiều tác tử để xử lý các phần việc khác nhau.

Một tác tử thường lặp lại chu trình nhận thông tin, quyết định bước tiếp theo và hành động. Nó có thể dùng công cụ, duy trì trạng thái và bộ nhớ để tiếp tục công việc qua nhiều bước. Trong hệ nhiều tác tử, các vai trò được chuyên biệt hóa, nhiệm vụ được phân công hoặc bàn giao, và thông điệp giúp các thành phần trao đổi kết quả. Đồ thị điều khiển quy định đường đi của quy trình, có thể là tuần tự hoặc có vòng lặp.

Ôn tập này giúp phân biệt những khái niệm dễ bị gọi lẫn, đọc được luồng phối hợp và chọn tiêu chí đánh giá phù hợp. Không phải cứ thêm tác tử là hệ thống tốt hơn: lợi ích của chuyên môn hóa cần được cân với lỗi bàn giao, độ trễ và chi phí.

## 2. Mục tiêu học tập

- [ ] Giải thích được khác biệt giữa mô hình ngôn ngữ, chatbot, tác tử và hệ đa tác tử.
- [ ] Liệt kê được các thành phần và bước trong vòng lặp tác tử.
- [ ] Phân tích được phân công, bàn giao và luồng điều khiển trong một workflow nhỏ.
- [ ] Chọn được tiêu chí đánh giá và cơ chế kiểm soát thích hợp cho tình huống nêu ra.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Từ LLM đến tác tử](./01-tu-llm-den-tac-tu.md) để ôn sự khác biệt giữa mô hình, chatbot và tác tử, cùng vòng lặp quan sát–quyết định–hành động. [Mô hình hóa phối hợp nhiều tác tử](./02-mo-hinh-hoa-phoi-hop-nhieu-tac-tu.md) trình bày chuyên môn hóa, phân công, thông điệp và đồ thị điều khiển. [Đánh giá hệ đa tác tử](./03-danh-gia-he-da-tac-tu.md) là bài trước, tập trung vào chất lượng, tỷ lệ hoàn thành, độ ổn định, độ trễ, chi phí và khả năng truy vết.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["LLM và chatbot"] --> B["Tác tử có mục tiêu"]
  B --> C["Quan sát quyết định hành động"]
  C --> D["Trạng thái bộ nhớ công cụ"]
  D --> E["Tác tử chuyên biệt"]
  E --> F["Phân công và bàn giao"]
  F --> G["Thông điệp và đồ thị điều khiển"]
  G --> H["Đánh giá hệ thống"]
  H --> I["Giới hạn và duyệt con người"]
```

LLM là năng lực tạo và xử lý ngôn ngữ, còn tác tử đặt năng lực đó vào một chu trình hướng mục tiêu. Trạng thái và bộ nhớ giúp hệ thống giữ thông tin cần cho bước tiếp theo; công cụ cho phép thực hiện thao tác bên ngoài cuộc hội thoại. Khi công việc được chia cho nhiều vai trò, thông điệp và đồ thị điều khiển mô tả cách kết quả đi qua hệ thống. Cuối cùng, đánh giá cần nhìn đồng thời vào đầu ra, tiến độ, độ ổn định, nguồn lực và khả năng kiểm tra lại.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **large language model (LLM)** (mô hình ngôn ngữ lớn) | Mô hình học các mẫu trong ngôn ngữ và tạo hoặc biến đổi văn bản theo đầu vào; tự thân nó không nhất thiết có mục tiêu hay quyền hành động. | Tóm tắt một đoạn mô tả phương pháp. |
| **chatbot** (chương trình hội thoại) | Giao diện hoặc hệ thống tương tác với người qua lượt hỏi đáp; có thể chỉ trả lời, cũng có thể kết nối với tác tử. | Trợ lý trả lời câu hỏi trong khung chat. |
| **agent** (tác tử) | Thành phần nhận quan sát, chọn hành động hướng tới mục tiêu và cập nhật trạng thái qua quá trình thực hiện. | Tác tử tìm bài liên quan rồi báo cáo kết quả. |
| **multi-agent system** (hệ đa tác tử) | Hệ gồm nhiều tác tử có thể có vai trò riêng và phối hợp để hoàn thành công việc chung. | Một tác tử tìm tài liệu, một tác tử rà soát luận cứ. |
| **observation–decision–action loop** (vòng lặp quan sát–quyết định–hành động) | Chu trình trong đó tác tử nhận thông tin, chọn bước tiếp theo, thực hiện bước đó rồi dùng kết quả làm căn cứ cho quyết định kế tiếp. | Đọc thông báo lỗi, quyết định sửa lệnh, chạy lại trong giới hạn. |
| **state** (trạng thái) | Thông tin về tình hình hiện tại của tác vụ, như bước đang làm, kết quả đã có hoặc việc còn thiếu. | Đánh dấu rằng đã thu thập tài liệu nhưng chưa tổng hợp. |
| **tool** (công cụ) | Khả năng hoặc dịch vụ mà tác tử gọi để thực hiện thao tác cụ thể ngoài việc sinh văn bản. | Tìm kiếm, chạy mã hoặc đọc tệp. |
| **memory** (bộ nhớ) | Thông tin được giữ lại để sử dụng ở các bước sau, có thể gồm ngữ cảnh, ghi chú hay kết quả trước đó. | Lưu tiêu chí lọc để áp dụng nhất quán. |
| **goal** (mục tiêu) | Kết quả cần đạt, dùng để định hướng lựa chọn hành động và xác định khi nào công việc hoàn tất. | Tạo bảng so sánh có dẫn chứng cho các phương pháp. |
| **specialized agent** (tác tử chuyên biệt) | Tác tử được giao một vai trò hoặc loại nhiệm vụ hẹp hơn để xử lý phần việc đó. | Tác tử chỉ kiểm tra tính nhất quán của trích dẫn. |
| **task assignment** (phân công nhiệm vụ) | Quyết định giao phần việc cho tác tử hoặc thành phần phù hợp. | Giao tìm kiếm và tổng hợp cho hai vai trò khác nhau. |
| **handoff** (bàn giao) | Chuyển quyền xử lý hoặc kết quả từ tác tử này sang tác tử khác, thường kèm thông tin cần thiết để tiếp tục. | Tác tử tìm kiếm chuyển danh sách tài liệu và ghi chú cho tác tử tổng hợp. |
| **message** (thông điệp) | Đơn vị thông tin được gửi giữa các tác tử để truyền yêu cầu, kết quả hoặc trạng thái. | Gửi kết quả tìm kiếm cùng truy vấn đã dùng. |
| **control graph** (đồ thị điều khiển) | Biểu diễn các bước hoặc tác tử và quan hệ chuyển tiếp giữa chúng, cho biết luồng thực thi. | Nút rà soát dẫn tới tổng hợp; nếu thiếu dữ liệu thì quay lại tìm kiếm. |
| **sequential workflow** (quy trình tuần tự) | Quy trình trong đó các bước chạy theo thứ tự, thường bước sau nhận đầu ra của bước trước. | Lập kế hoạch, thu thập dữ liệu, rồi tổng hợp. |
| **loop** (vòng lặp) | Đường quay lại một bước trước để bổ sung hoặc sửa kết quả dựa trên phản hồi hay điều kiện. | Rà soát phát hiện thiếu bằng chứng nên quay lại tìm. |
| **output quality** (chất lượng đầu ra) | Mức độ đúng, phù hợp, đầy đủ và hữu ích của kết quả đối với yêu cầu. | Báo cáo trả lời đúng câu hỏi nghiên cứu và phân biệt dữ kiện với suy luận. |
| **completion rate** (tỷ lệ hoàn thành) | Tỷ lệ nhiệm vụ đạt điều kiện hoàn tất trong tập nhiệm vụ được đánh giá. | Đếm số workflow đáp ứng tiêu chí hoàn tất chia cho tổng số workflow. |
| **stability** (độ ổn định) | Mức độ kết quả và hành vi của hệ thống nhất quán khi điều kiện tương tự được lặp lại. | Kiểm tra xem các lần chạy có thường xuyên bỏ qua bước rà soát không. |
| **latency** (độ trễ) | Thời gian từ lúc bắt đầu yêu cầu đến khi nhận được kết quả hoặc một mốc phản hồi xác định. | Theo dõi thời gian chờ của workflow đầu-cuối. |
| **cost** (chi phí) | Tài nguyên tiêu hao khi vận hành, chẳng hạn lượt gọi mô hình, công cụ hoặc hạ tầng. | So sánh mức sử dụng tài nguyên của hai thiết kế. |
| **traceability** (khả năng truy vết) | Khả năng lần theo đầu vào, quyết định, lời gọi công cụ và đầu ra để hiểu hệ thống đã làm gì. | Nhật ký cho biết tác tử nào tạo ra kết luận và dựa trên dữ liệu nào. |
| **coordination failure** (lỗi phối hợp) | Trục trặc do các tác tử phân công, trao đổi hoặc bàn giao không đúng, khiến công việc trùng lặp, thiếu hoặc mâu thuẫn. | Hai tác tử cùng làm một phần trong khi phần khác bị bỏ sót. |
| **unbounded loop** (vòng lặp không giới hạn) | Tình trạng quy trình tiếp tục lặp mà không có điều kiện dừng hữu hiệu. | Tác tử cứ yêu cầu tìm thêm dữ liệu dù không đặt ngưỡng kết thúc. |
| **human review gate** (điểm duyệt của con người) | Bước yêu cầu người kiểm tra hoặc phê duyệt trước khi tiếp tục một hành động hay chấp nhận kết quả. | Người nghiên cứu duyệt bản tổng hợp trước khi dùng làm cơ sở kết luận. |

## 6. Ví dụ minh họa

**Câu 2** hỏi khác biệt cốt lõi giữa LLM và tác tử. Hãy tìm ý nói về mục tiêu và hành động. Một LLM có thể tạo văn bản, nhưng điều đó chưa đủ để gọi nó là tác tử. Tác tử dùng năng lực mô hình trong chu trình nhận thông tin, quyết định và hành động hướng tới mục tiêu. Vì thế phương án chỉ nói “tác tử là LLM lớn hơn” sai; kích thước không định nghĩa vai trò.

**Câu 5** mô tả một workflow có bước rà soát đưa công việc quay lại tìm kiếm khi thiếu bằng chứng. Đây là vòng lặp trong đồ thị điều khiển. Phương án nói “tuần tự thuần túy” không khớp vì luồng quay lại bước trước; phương án “phân công” cũng không đủ vì câu hỏi hỏi cấu trúc chuyển tiếp, không hỏi ai nhận việc. Cần nhớ đặt điều kiện dừng để vòng phản hồi không kéo dài vô hạn.

**Câu 9** nêu tình huống cần biết tác tử nào đã gọi công cụ và dữ liệu nào làm căn cứ cho kết luận. Đây là khả năng truy vết. Chất lượng đầu ra đánh giá bản thân kết quả, còn độ ổn định xem hành vi có nhất quán qua lần chạy hay không. Nhật ký chi tiết hỗ trợ truy vết nhưng không tự bảo đảm kết quả đúng.

## 7. Những lỗi thường gặp

- **LLM và tác tử:** Sinh được câu trả lời không đồng nghĩa với việc có mục tiêu, trạng thái và lựa chọn hành động.
- **Chatbot và tác tử:** Chatbot mô tả cách người dùng tương tác; tác tử mô tả cơ chế thực hiện công việc. Một chatbot có thể làm giao diện cho một hoặc nhiều tác tử.
- **Trạng thái và bộ nhớ:** Trạng thái mô tả tình hình hiện tại của tác vụ; bộ nhớ là nơi lưu thông tin có thể dùng lại. Chúng liên quan nhưng không phải lúc nào cũng trùng nhau.
- **Phân công và bàn giao:** Phân công quyết định ai làm phần việc nào; bàn giao chuyển kết quả hoặc quyền xử lý để bước khác tiếp tục.
- **Thông điệp và đồ thị điều khiển:** Thông điệp mang nội dung trao đổi; đồ thị điều khiển quy định bước nào có thể chạy sau bước nào.
- **Quy trình tuần tự và vòng lặp:** Tuần tự đi theo thứ tự; vòng lặp quay lại bước trước theo điều kiện. Một workflow có thể kết hợp cả hai.
- **Chất lượng và tỷ lệ hoàn thành:** Kết quả có thể hoàn thành đúng quy trình nhưng chất lượng thấp; cũng có thể có một đầu ra tốt trong khi nhiều lần chạy không hoàn tất.
- **Độ ổn định và khả năng truy vết:** Ổn định nói về tính nhất quán; truy vết nói về khả năng dựng lại tiến trình và căn cứ.
- **Thêm tác tử và cải thiện hệ thống:** Thêm vai trò có thể tăng chuyên môn hóa nhưng cũng tạo thêm bàn giao, chi phí, độ trễ và điểm lỗi. Chỉ nên chia nhỏ khi lợi ích phối hợp đáng với phần phức tạp tăng thêm.

## 8. Câu hỏi ôn tập

### Câu 1

Khác biệt phù hợp nhất giữa mô hình ngôn ngữ và tác tử là gì?

A. Mô hình ngôn ngữ chỉ đọc dữ liệu bảng, còn tác tử chỉ đọc văn bản.  
B. Tác tử nhất thiết dùng nhiều mô hình ngôn ngữ cùng lúc.  
C. Tác tử tổ chức năng lực mô hình quanh mục tiêu, quan sát và lựa chọn hành động.  
D. Mô hình ngôn ngữ luôn có bộ nhớ dài hạn còn tác tử thì không.  

**Đáp án:** C. **Giải thích:** Tác tử được xác định bởi cách nó nhận thông tin và hành động hướng mục tiêu; các phương án khác gán giới hạn hoặc thuộc tính không bắt buộc.

### Câu 2

Điều gì khiến một thành phần phù hợp hơn với khái niệm tác tử thay vì chỉ là LLM tạo văn bản?

A. Nó nhận thông tin, chọn hành động theo mục tiêu và cập nhật tiến trình.  
B. Nó trả lời bằng câu dài và có nhiều thuật ngữ chuyên môn.  
C. Nó luôn chạy trên máy chủ riêng thay vì trong chatbot.  
D. Nó có thể tạo cùng một câu trả lời ở nhiều định dạng.  

**Đáp án:** A. **Giải thích:** Mục tiêu và chu trình hành động là dấu hiệu của tác tử; độ dài, nơi chạy hay định dạng đầu ra không quyết định điều đó.

### Câu 3

Trong vòng lặp tác tử, thứ tự khái quát nào hợp lý nhất?

A. Hành động, mục tiêu, xóa trạng thái, quan sát.  
B. Quan sát, quyết định, hành động, cập nhật thông tin cho bước sau.  
C. Bộ nhớ, đầu ra, kết thúc, rồi mới nhận yêu cầu.  
D. Công cụ, chatbot, thông điệp, không cần quyết định.  

**Đáp án:** B. **Giải thích:** Tác tử dùng quan sát để quyết định, hành động rồi tiếp nhận kết quả cho vòng tiếp theo; các thứ tự khác bỏ hoặc đảo lộn chức năng cốt lõi.

### Câu 4

Giả sử một workflow nghiên cứu có tác tử tìm tài liệu, tác tử kiểm tra luận cứ và tác tử tổng hợp. Cách tổ chức này thể hiện điều gì rõ nhất?

A. Một chatbot đơn giản không có phân chia vai trò.  
B. Một mô hình ngôn ngữ duy nhất chỉ sinh một đoạn văn.  
C. Một quy trình không có trạng thái vì có nhiều vai trò.  
D. Các tác tử chuyên biệt phối hợp để xử lý những phần việc khác nhau.  

**Đáp án:** D. **Giải thích:** Mỗi vai trò tập trung vào một phần việc và cần phối hợp để đạt mục tiêu chung; việc có nhiều vai trò không loại bỏ trạng thái.

### Câu 5

Một workflow chạy lập kế hoạch, tìm kiếm, rồi tổng hợp; nếu khâu rà soát thấy thiếu bằng chứng thì quay lại tìm kiếm. Mô tả nào phù hợp nhất?

A. Quy trình tuần tự có nhánh vòng lặp theo điều kiện.  
B. Quy trình chỉ có một bước không phụ thuộc kết quả.  
C. Bàn giao một chiều không có khả năng quay lại.  
D. Bộ nhớ dài hạn thay thế hoàn toàn đồ thị điều khiển.  

**Đáp án:** A. **Giải thích:** Các bước chính đi theo thứ tự, nhưng điều kiện thiếu bằng chứng tạo đường quay lại; bàn giao một chiều không mô tả vòng này.

### Câu 6

Phát biểu nào đúng về thông điệp và đồ thị điều khiển? (chọn nhiều)

A. Thông điệp có thể mang yêu cầu, kết quả hoặc trạng thái giữa các tác tử.  
B. Đồ thị điều khiển chỉ là bản ghi văn bản đầy đủ của mọi lời gọi mô hình.  
C. Đồ thị điều khiển mô tả các bước và quan hệ chuyển tiếp trong workflow.  
D. Thông điệp và đồ thị điều khiển luôn là cùng một dữ liệu.  

**Đáp án:** A, C. **Giải thích:** Thông điệp truyền nội dung trao đổi; đồ thị biểu diễn luồng thực thi. Chúng có thể liên quan nhưng không đồng nhất.

### Câu 7

Đúng hay sai: Nhận định sau đúng hay sai: “Nếu một chatbot trả lời được câu hỏi, chắc chắn bên trong nó có một tác tử tự chọn và thực hiện công cụ.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chatbot có thể chỉ trả lời hội thoại; việc dùng tác tử hay công cụ là khả năng bổ sung, không bắt buộc.

### Câu 8

Giả sử hai tác tử cùng tìm một nhóm tài liệu, nhưng không tác tử nào kiểm tra phần dữ liệu còn thiếu. Đây chủ yếu là vấn đề gì?

A. Độ trễ đầu-cuối.  
B. Lỗi phối hợp trong phân công và bao phủ nhiệm vụ.  
C. Chất lượng của một câu trả lời riêng lẻ.  
D. Khả năng truy vết của nhật ký.  

**Đáp án:** B. **Giải thích:** Công việc bị trùng ở một phần và bỏ trống ở phần khác, cho thấy phân công hoặc kiểm soát bao phủ chưa tốt; các tiêu chí còn lại không mô tả nguyên nhân chính.

### Câu 9

Một nhóm cần lần theo tác tử nào đã gọi công cụ, dùng đầu vào nào và kết quả nào dẫn tới kết luận. Tiêu chí nào cần ưu tiên?

A. Độ ổn định.  
B. Độ trễ.  
C. Khả năng truy vết.  
D. Tỷ lệ hoàn thành.  

**Đáp án:** C. **Giải thích:** Truy vết cho phép kiểm tra tiến trình và căn cứ. Độ ổn định liên quan tính nhất quán, độ trễ là thời gian phản hồi, còn tỷ lệ hoàn thành là mức nhiệm vụ đạt điều kiện kết thúc.

### Câu 10

Khi đánh giá một hệ đa tác tử, bộ tiêu chí nào bao quát nhất?

A. Chỉ xem câu trả lời có trôi chảy hay không.  
B. Chỉ đếm số tác tử trong kiến trúc.  
C. Chỉ đo độ trễ của tác tử cuối cùng.  
D. Xem chất lượng, hoàn thành, ổn định, độ trễ, chi phí và khả năng truy vết.  

**Đáp án:** D. **Giải thích:** Đánh giá nhiều chiều phản ánh cả kết quả, vận hành và khả năng kiểm tra; một chỉ số đơn lẻ không cho bức tranh đầy đủ.

### Câu 11

Đúng hay sai: Nhận định sau đúng hay sai: “Đầu ra có chất lượng cao trong một lần chạy chứng minh hệ thống ổn định.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một lần chạy không cho biết hành vi có nhất quán trong các lần chạy tương tự hay không; chất lượng và ổn định là hai khía cạnh khác nhau.

### Câu 12

Giả sử tác tử cứ yêu cầu tìm thêm tài liệu sau mỗi lần rà soát và workflow không đặt điều kiện kết thúc. Rủi ro trực tiếp nhất là gì?

A. Vòng lặp không giới hạn làm công việc kéo dài và tiêu hao tài nguyên.  
B. Tỷ lệ hoàn thành tự tăng vì có nhiều lượt tìm kiếm.  
C. Khả năng truy vết biến mất dù không ghi nhật ký.  
D. Chất lượng đầu ra được bảo đảm bởi số vòng lặp.  

**Đáp án:** A. **Giải thích:** Không có điều kiện dừng khiến chu trình có thể tiếp tục mãi; số lượt chạy không tự bảo đảm hoàn thành hay chất lượng.

### Câu 13

Nêu hai lý do có thể khiến một nhóm chọn nhiều tác tử thay vì một tác tử cho workflow nghiên cứu.

**Đáp án:** Có thể chia công việc thành vai trò chuyên biệt và cho phép xử lý hoặc rà soát từng phần rõ ràng hơn. Lựa chọn này phù hợp khi lợi ích đó đáng với chi phí phối hợp phát sinh.

### Câu 14

Nêu hai cách kiểm soát một workflow có bước lặp và giải thích ngắn gọn tác dụng của mỗi cách.

**Đáp án:** Đặt điều kiện dừng hoặc giới hạn số vòng để tránh lặp vô hạn; thêm điểm duyệt của con người để kiểm tra kết quả hoặc cho phép tiếp tục trước bước quan trọng.

## 9. Tóm tắt kiến thức

- LLM tạo và biến đổi ngôn ngữ; chatbot tổ chức tương tác; tác tử dùng năng lực mô hình để hành động theo mục tiêu.
- Vòng lặp tác tử gồm quan sát, quyết định và hành động; trạng thái, bộ nhớ và công cụ hỗ trợ tiến trình.
- Hệ đa tác tử chia vai trò, phân công nhiệm vụ và bàn giao thông tin bằng thông điệp.
- Đồ thị điều khiển mô tả luồng bước; workflow có thể tuần tự, có vòng lặp hoặc kết hợp cả hai.
- Đánh giá cần xét chất lượng, tỷ lệ hoàn thành, độ ổn định, độ trễ, chi phí và khả năng truy vết.
- Lỗi phối hợp và vòng lặp không giới hạn có thể làm thiếu việc, trùng việc hoặc tiêu hao tài nguyên.
- Giới hạn thực thi và điểm duyệt con người giúp workflow có điểm dừng, điểm kiểm tra rõ ràng.

## 10. Bài học tiếp theo

Tiếp tục với [Bối cảnh khoa học, động lực và các hướng nghiên cứu liên quan](../02-kien-truc-ursa/01-boi-canh-khoa-hoc-dong-luc-va-cac-huong-nghien-cuu.md) để chuyển từ nền tảng hệ đa tác tử sang bối cảnh và động lực hình thành URSA.
