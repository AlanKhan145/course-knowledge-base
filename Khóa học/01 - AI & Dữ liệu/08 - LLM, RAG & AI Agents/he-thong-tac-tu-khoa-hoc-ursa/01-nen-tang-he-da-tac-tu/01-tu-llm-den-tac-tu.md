---
id: "ursa--01"
title: "Từ LLM đến tác tử"
description: "Phân biệt mô hình ngôn ngữ, chatbot, tác tử và hệ đa tác tử, đồng thời giải thích vai trò của mục tiêu, trạng thái, công cụ và bộ nhớ trong vòng lặp tác tử."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "agent-basics"]
objectives:
  - "Giải thích sự khác nhau giữa mô hình ngôn ngữ, chatbot, tác tử và hệ đa tác tử."
  - "Mô tả vòng lặp quan sát, quyết định và hành động của một tác tử."
  - "Phân biệt vai trò của mục tiêu, trạng thái, công cụ và bộ nhớ."
  - "Vận dụng các khái niệm để phác thảo một tác tử hỗ trợ nghiên cứu khoa học."
prerequisites:
  - "Khuyến nghị biết Python cơ bản, hiểu khái niệm LLM và dữ liệu dạng bảng"
assessment: true
---

# Từ LLM đến tác tử

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt mô hình ngôn ngữ với chatbot, tác tử và hệ đa tác tử, rồi trình bày cách một tác tử dùng mục tiêu, trạng thái, công cụ và bộ nhớ để hành động qua nhiều bước.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Mô hình ngôn ngữ lớn có thể tạo văn bản hữu ích, nhưng chỉ riêng khả năng sinh văn bản chưa làm nó thành một tác tử. Khi được đặt trong một quy trình có mục tiêu, thông tin về tình trạng hiện tại và khả năng thực hiện hành động, mô hình có thể tham gia điều khiển công việc nhiều bước. Khi nhiều tác tử phối hợp, ta có một hệ đa tác tử với các vai trò và cách trao đổi được xác định. Đây là nền tảng để đọc các bài tiếp theo về phối hợp, đánh giá và kiến trúc URSA.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa mô hình ngôn ngữ, chatbot, tác tử và hệ đa tác tử.
- [ ] Mô tả vòng lặp quan sát, quyết định và hành động của một tác tử.
- [ ] Phân biệt vai trò của mục tiêu, trạng thái, công cụ và bộ nhớ.
- [ ] Vận dụng các khái niệm để phác thảo một tác tử hỗ trợ nghiên cứu khoa học.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết Python cơ bản, hiểu khái niệm mô hình ngôn ngữ lớn (LLM) và dữ liệu dạng bảng; bài vẫn giải thích các khái niệm cần thiết để bạn học độc lập. Một mô hình nhận đầu vào và tạo đầu ra; một quy trình nghiên cứu thường có nhiều bước, dữ liệu cần theo dõi và tiêu chí để biết khi nào công việc đã đạt yêu cầu.

## 4. Thử đoán trước

1. Nếu một mô hình chỉ trả lời một câu hỏi rồi dừng, điều gì còn thiếu để gọi toàn bộ hệ thống là tác tử?
2. Vì sao một tác tử cần giữ thông tin về việc mình đã làm?
3. Hai tác tử có thể cùng dùng LLM nhưng khác nhau ở điểm nào?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình ngôn ngữ tạo đầu ra

**Language model** (mô hình ngôn ngữ) là mô hình học các mẫu trong ngôn ngữ và dự đoán, tạo chuỗi token tiếp theo dựa trên ngữ cảnh. LLM là mô hình ngôn ngữ lớn. Nó có thể tóm tắt một đoạn phương pháp nghiên cứu hoặc đề xuất truy vấn tìm kiếm, nhưng bản thân mô hình không nhất thiết biết kết quả của một hành động bên ngoài, không tự kiểm tra trạng thái workspace và không tự duy trì mục tiêu qua nhiều lượt.

Một LLM là thành phần tính toán. Nó có thể được gọi nhiều lần và được bao quanh bởi phần mềm điều khiển. Vì vậy, nói “LLM đã tìm bài báo” có thể không chính xác: có thể LLM chỉ tạo truy vấn, còn một công cụ tìm kiếm thực hiện việc truy xuất.

### 5.2. Chatbot tổ chức tương tác

**Chatbot** (ứng dụng hội thoại) là hệ thống giao tiếp với người dùng qua lượt trao đổi. Chatbot có thể gọi LLM để soạn câu trả lời, quản lý lịch sử hội thoại hoặc áp dụng quy tắc. Một chatbot hỏi đáp đơn giản thường nhận câu hỏi, tạo lời đáp rồi chờ lượt tiếp theo. Nó không nhất thiết tự lập kế hoạch, gọi công cụ hay theo dõi tiến độ đến một mục tiêu.

Ranh giới không nằm ở giao diện chat. Một ứng dụng có khung chat vẫn có thể chứa tác tử nếu nó tự chọn hành động, nhận kết quả và tiếp tục quy trình. Ngược lại, một câu trả lời dài, trôi chảy không tự biến chatbot thành tác tử.

### 5.3. Tác tử là quy trình hướng mục tiêu

**Agent** (tác tử) là thành phần nhận thông tin về tình huống, chọn hành động theo mục tiêu và có thể dùng kết quả hành động để tiếp tục. Trong hệ dựa trên LLM, LLM thường hỗ trợ diễn giải, lập kế hoạch hoặc chọn hành động; mã điều khiển và các thành phần khác quyết định cách hành động được thực hiện.

**Goal** (mục tiêu) mô tả trạng thái mong muốn hoặc tiêu chí hoàn thành. “Tìm và tóm tắt các phương pháp đánh giá mô hình thay thế trong nhóm tài liệu được cung cấp” cụ thể hơn “nghiên cứu chủ đề này”. Mục tiêu đủ rõ giúp hệ thống lựa chọn hành động và xác định khi nào nên dừng hoặc yêu cầu con người xem xét.

### 5.4. Vòng lặp quan sát, quyết định, hành động

**Observation** (quan sát) là thông tin mà tác tử nhận được về môi trường, ví dụ kết quả tìm kiếm hoặc trạng thái tệp. **Action** (hành động) là việc tác tử yêu cầu hệ thống thực hiện, chẳng hạn gửi truy vấn hoặc đọc một tệp. Quy trình thường lặp lại ba pha:

```mermaid
flowchart LR
A["Quan sát môi trường"] --> B["Cập nhật trạng thái"]
B --> C["Quyết định theo mục tiêu"]
C --> D["Thực hiện hành động"]
D --> A
```

Kết quả hành động trở thành quan sát mới. Tác tử có thể nhận ra truy vấn quá rộng, sửa truy vấn rồi thử lại. Vòng lặp này tạo khả năng làm việc nhiều bước, nhưng không bảo đảm hành động đúng: hệ thống có thể diễn giải sai kết quả hoặc lặp lại một bước không hữu ích.

### 5.5. Trạng thái, công cụ và bộ nhớ

**State** (trạng thái) là phần tóm tắt tình hình hiện tại liên quan đến công việc: mục tiêu, bước đã xong, dữ liệu đã thu được, bước kế tiếp và các ràng buộc. Trạng thái giúp quyết định dựa trên tiến độ thay vì chỉ nhìn câu mới nhất. Nó có thể được lưu trong cấu trúc dữ liệu của chương trình.

**Tool** (công cụ) là giao diện cho phép tác tử yêu cầu một hành động bên ngoài, như tìm kiếm, đọc tệp hoặc chạy một phép tính. LLM có thể đề xuất gọi công cụ, còn chương trình kiểm tra lời gọi, thực thi và đưa kết quả trở lại. Công cụ tạo năng lực hành động nhưng cũng cần giới hạn đầu vào, quyền truy cập và cách xử lý lỗi.

**Memory** (bộ nhớ) là thông tin được giữ lại để dùng ngoài ngữ cảnh tức thời của một lượt. Bộ nhớ có thể chứa ghi chú nghiên cứu, quyết định trước đó hoặc kết quả truy xuất. Trạng thái thường nhấn mạnh tình hình và tiến độ hiện tại; bộ nhớ có thể rộng hơn, gồm tri thức được lưu để truy cập lại. Hai khái niệm có thể chồng lấn trong cách triển khai, nhưng không nên xem chúng là cùng một thứ.

### 5.6. Hệ đa tác tử

**Multi-agent system** (hệ đa tác tử) gồm từ hai tác tử trở lên tương tác trong một môi trường hoặc quy trình. Chúng có thể chia vai trò, trao đổi kết quả, kiểm tra lẫn nhau hoặc cùng theo đuổi mục tiêu chung. Chỉ tạo nhiều lời nhắc cho cùng một LLM chưa đủ để có phối hợp hữu ích; cần xác định mỗi tác tử nhận gì, tạo ra gì và kết quả được chuyển tiếp ra sao. Việc mô hình hóa sự phối hợp sẽ được học trong [Mô hình hóa phối hợp nhiều tác tử](./02-mo-hinh-hoa-phoi-hop-nhieu-tac-tu.md).

| Khái niệm | Vai trò chính | Ví dụ trong nghiên cứu |
|---|---|---|
| Mô hình ngôn ngữ | Tạo hoặc phân tích văn bản theo ngữ cảnh | Đề xuất từ khóa tìm kiếm |
| Chatbot | Quản lý tương tác hội thoại | Trả lời câu hỏi của người nghiên cứu |
| Tác tử | Theo đuổi mục tiêu qua quan sát và hành động | Tìm tài liệu, kiểm tra kết quả, cập nhật tiến độ |
| Hệ đa tác tử | Phối hợp nhiều tác tử | Một tác tử tìm, một tác tử rà soát, một tác tử tổng hợp |

## 6. Giải thích chi tiết

Mục tiêu, trạng thái, công cụ và bộ nhớ trả lời các câu hỏi khác nhau. Mục tiêu nói “cần đạt gì”; trạng thái nói “đang ở đâu”; công cụ nói “có thể làm gì”; bộ nhớ nói “có thông tin nào cần giữ lại”. Nếu thiếu mục tiêu, tác tử khó phân biệt việc cần làm với việc chỉ có thể làm. Nếu thiếu trạng thái, nó có thể lặp lại thao tác hoặc quên bước đã hoàn tất. Nếu thiếu công cụ, nó chỉ có thể suy luận trên thông tin đã được cung cấp. Nếu thiếu bộ nhớ phù hợp, những kết quả hữu ích có thể thất lạc giữa các bước.

> [!TIP] Chốt đầu ra
> Viết tiêu chí hoàn thành dưới dạng có thể kiểm tra, chẳng hạn “mỗi tài liệu có tiêu đề, phương pháp và giới hạn được ghi vào bảng”. Điều này giúp tác tử biết cần bổ sung dữ liệu nào.

Tác tử không đồng nghĩa với tự chủ hoàn toàn. Con người có thể đặt mục tiêu, cấp quyền công cụ, duyệt hành động nhạy cảm và đánh giá sản phẩm cuối. Trong nghiên cứu khoa học, vai trò con người đặc biệt quan trọng khi nguồn mâu thuẫn, phương pháp chưa rõ hoặc kết luận có thể ảnh hưởng đến quyết định tiếp theo.

> [!WARNING] Kiểm tra kết quả
> Kết quả công cụ là dữ liệu cần được diễn giải và xác minh. Một tác tử có thể tìm nhầm tài liệu, đọc thiếu ngữ cảnh hoặc tạo tóm tắt nghe hợp lý nhưng sai.

Một thiết kế tốt cũng phân biệt “đã gọi công cụ” với “đã đạt mục tiêu”. Lời gọi thành công chỉ cho biết thao tác đã chạy; nó không chứng minh dữ liệu phù hợp hay tổng hợp chính xác. Cần có bước kiểm tra đầu ra, xử lý lỗi và điều kiện dừng. Nhiều tác tử có thể tăng khả năng chia việc, nhưng cũng tạo thêm chi phí phối hợp, sai lệch truyền đạt và bất đồng cần giải quyết.

## 7. Ví dụ minh họa

Giả sử một nhóm nghiên cứu muốn lập bảng tóm tắt các tài liệu họ đã tải về về mô hình thay thế. Hệ thống cần ghi lại phương pháp, dữ liệu đầu vào và giới hạn được nêu trong từng tài liệu.

1. **Đặt mục tiêu:** yêu cầu là tạo bảng có ba trường cho mỗi tài liệu, đồng thời đánh dấu trường nào không tìm thấy. Lý do: mục tiêu chỉ rõ đầu ra và tránh buộc tác tử tự bịa phần thiếu.
2. **Quan sát:** tác tử nhận danh sách tệp và trạng thái đọc của từng tệp. Lý do: danh sách cho biết phạm vi công việc ban đầu.
3. **Cập nhật trạng thái:** lưu danh sách tệp đã đọc, tệp còn lại và các trường đã trích. Lý do: tác tử có thể tiếp tục từ tiến độ hiện tại.
4. **Quyết định và hành động:** chọn một tệp chưa đọc, dùng công cụ đọc tệp, rồi trích thông tin theo cấu trúc. Lý do: công cụ cung cấp nội dung mà lời nhắc đơn thuần chưa có.
5. **Kiểm tra:** đối chiếu từng trường với đoạn văn liên quan; nếu thiếu bằng chứng, ghi “không tìm thấy trong tài liệu”. Lý do: phân biệt điều tài liệu nói với điều mô hình suy đoán.
6. **Dừng hoặc chuyển tiếp:** khi mọi tệp trong danh sách đã được xử lý và bảng qua kiểm tra, xuất bảng để người nghiên cứu duyệt. Lý do: hoàn tất được xác định bằng tiêu chí, không phải cảm giác câu trả lời đã đủ dài.

Có thể chia việc cho nhiều tác tử, nhưng phải định nghĩa giao diện chuyển giao: tác tử đọc tài liệu gửi trích đoạn và định danh tệp; tác tử rà soát kiểm tra trường; tác tử tổng hợp chỉ nhận các mục đã được rà soát. Đây là ví dụ thiết kế, không phải kết quả thực nghiệm.

## 8. Thực hành

Thiết kế trên giấy một tác tử giúp rà soát các hàng trong bảng dữ liệu nghiên cứu. Nêu mục tiêu, quan sát, trạng thái, một công cụ, thông tin cần nhớ, hành động tiếp theo và điều kiện dừng.

- [ ] Viết một mục tiêu có đầu ra kiểm tra được.
- [ ] Nêu ít nhất hai thông tin thuộc trạng thái hiện tại.
- [ ] Chọn một công cụ và mô tả kết quả nó trả về.
- [ ] Mô tả một vòng quan sát, quyết định, hành động.
- [ ] Nêu một điều kiện cần chuyển cho con người duyệt.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ: mục tiêu là gắn nhãn hàng thiếu giá trị ở các cột đã chỉ định và xuất danh sách hàng cần xem xét. Quan sát gồm tên cột cùng các giá trị của một hàng. Trạng thái lưu chỉ số hàng hiện tại, số hàng đã rà và các hàng cần duyệt. Công cụ đọc bảng trả về một hàng; tác tử quyết định cột nào thiếu giá trị rồi ghi kết quả vào danh sách. Bộ nhớ giữ quy tắc nhãn và các hàng đã kiểm tra. Dừng khi hết hàng; chuyển cho con người duyệt nếu cấu trúc cột không khớp quy tắc. Đây là một phương án, miễn là mục tiêu và điều kiện dừng được nêu rõ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm LLM với tác tử** — LLM tạo đầu ra; tác tử còn cần mục tiêu, trạng thái và cơ chế chọn hoặc thực hiện hành động.
- **Nhầm chatbot với hệ đa tác tử** — giao diện hội thoại không nói lên số tác tử; hệ đa tác tử có nhiều tác tử tương tác theo một quy trình.
- **Nhầm trạng thái với bộ nhớ** — trạng thái tập trung vào tình hình hiện tại; bộ nhớ giữ thông tin có thể cần truy cập lại.
- **Nhầm gọi công cụ với hoàn thành** — công cụ có thể chạy thành công nhưng dữ liệu thu được vẫn sai hoặc không đủ cho mục tiêu.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng ví dụ riêng vì sao một LLM chưa chắc là tác tử.
2. Hãy mô tả vòng quan sát, quyết định, hành động trong một công việc nghiên cứu quen thuộc.
3. Hãy phân biệt mục tiêu, trạng thái, công cụ và bộ nhớ bằng bốn câu ngắn.
4. Hãy nêu một trường hợp nên chia việc thành nhiều tác tử và một rủi ro phối hợp cần kiểm soát.

## 11. Câu hỏi ôn tập

### Câu 1

Điểm nào phân biệt rõ nhất một tác tử với một LLM chỉ tạo câu trả lời một lượt?

A. Tác tử luôn dùng nhiều mô hình khác nhau  
B. Tác tử theo đuổi mục tiêu qua quan sát và hành động  
C. Tác tử phải giao tiếp bằng giao diện hội thoại  
D. Tác tử không cần thông tin từ môi trường  

**Đáp án:** B. **Giải thích:** Tác tử được đặt trong quy trình hướng mục tiêu và có thể dùng kết quả hành động ở bước sau. Nhiều mô hình, giao diện chat hay việc không nhận thông tin môi trường không phải tiêu chí định nghĩa.

### Câu 2

Thành phần nào mô tả điều tác tử cần đạt được?

A. Mục tiêu  
B. Trạng thái  
C. Công cụ  
D. Bộ nhớ  

**Đáp án:** A. **Giải thích:** Mục tiêu mô tả kết quả mong muốn hoặc tiêu chí hoàn thành. Trạng thái mô tả tình hình hiện tại, công cụ cung cấp khả năng hành động, còn bộ nhớ giữ thông tin để dùng lại.

### Câu 3

Một tác tử vừa đọc được một tệp và còn ba tệp chưa xử lý. Thông tin này phù hợp nhất với thành phần nào?

A. Công cụ  
B. Mục tiêu  
C. Trạng thái  
D. Mô hình ngôn ngữ  

**Đáp án:** C. **Giải thích:** Tiến độ hiện tại thuộc trạng thái. Công cụ đọc tệp thực hiện thao tác; mục tiêu quy định đích đến; mô hình ngôn ngữ có thể hỗ trợ diễn giải nội dung.

### Câu 4

Trong vòng lặp tác tử, một hành động có thể làm gì tiếp theo?

A. Thay thế mục tiêu bằng bộ nhớ  
B. Bảo đảm kết luận cuối luôn đúng  
C. Loại bỏ nhu cầu kiểm tra kết quả  
D. Tạo ra quan sát mới để tác tử cập nhật trạng thái  

**Đáp án:** D. **Giải thích:** Kết quả hành động có thể trở thành quan sát mới trong vòng lặp. Điều đó không bảo đảm kết luận đúng và không loại bỏ việc kiểm tra; mục tiêu và bộ nhớ vẫn giữ vai trò riêng.

### Câu 5

Chọn các nhận định đúng về hệ đa tác tử (chọn nhiều).

A. Các tác tử có thể chia vai trò trong một quy trình chung  
B. Nhiều lời nhắc cho cùng một mô hình tự động bảo đảm phối hợp tốt  
C. Cần xác định cách kết quả được chuyển từ tác tử này sang tác tử khác  
D. Mỗi tác tử phải dùng một mô hình ngôn ngữ khác nhau  

**Đáp án:** A, C. **Giải thích:** Hệ đa tác tử có thể chia vai trò và cần cách trao đổi kết quả rõ ràng. Dùng nhiều lời nhắc không tự bảo đảm phối hợp, và các tác tử không bắt buộc phải dùng mô hình khác nhau.

### Câu 6

Đúng hay sai: Gọi một công cụ thành công chứng minh rằng tác tử đã đạt mục tiêu nghiên cứu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Gọi công cụ thành công chỉ cho biết thao tác đã chạy; kết quả vẫn có thể không phù hợp, sai hoặc chưa đủ để hoàn thành mục tiêu.

### Câu 7

Vì sao cần phân biệt trạng thái với bộ nhớ khi thiết kế một tác tử nghiên cứu?

**Đáp án:** Trạng thái cho biết tình hình và tiến độ hiện tại để chọn bước tiếp theo, còn bộ nhớ giữ những thông tin cần truy cập lại qua các bước. Chúng có thể chồng lấn trong triển khai, nhưng trả lời hai nhu cầu thiết kế khác nhau.

## 12. Tóm tắt kiến thức

- LLM tạo hoặc phân tích văn bản; chatbot tổ chức tương tác; tác tử theo đuổi mục tiêu bằng quan sát và hành động.
- Hệ đa tác tử có nhiều tác tử tương tác, cần vai trò và cách chuyển giao kết quả rõ ràng.
- Vòng lặp quan sát, quyết định, hành động cho phép tác tử tiếp tục dựa trên phản hồi từ môi trường.
- Mục tiêu quy định đích đến, trạng thái mô tả tình hình hiện tại, công cụ cho phép hành động và bộ nhớ giữ thông tin cần dùng lại.
- Hành động thành công không tự chứng minh kết quả đúng; cần kiểm tra và xác định điều kiện dừng.

## 13. Tài liệu tham khảo

- Hệ tác tử nghiên cứu khoa học với URSA.
- *The Universal Research and Scientific Agent (URSA)*.
- *Artificial Intelligence: A Modern Approach*.
- Mô hình tác tử và hệ đa tác tử.

## 14. Bài học tiếp theo

Tiếp tục với [Mô hình hóa phối hợp nhiều tác tử](./02-mo-hinh-hoa-phoi-hop-nhieu-tac-tu.md) để học cách mô tả vai trò, trao đổi và phối hợp giữa nhiều tác tử.
