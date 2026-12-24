---
id: "ursa--02"
title: "Mô hình hóa phối hợp nhiều tác tử"
description: "Giải thích và vận dụng cách phân công, bàn giao, giao tiếp và điều khiển quy trình giữa các tác tử nghiên cứu."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "workflow", "coordination"]
objectives:
  - "Giải thích vai trò của tác tử chuyên biệt và thông điệp trong phối hợp."
  - "So sánh quy trình tuần tự, vòng lặp và đồ thị điều khiển."
  - "Vận dụng tiêu chí để chọn hệ nhiều tác tử hoặc một tác tử."
  - "Thiết kế luồng phân công và bàn giao cho một nhiệm vụ nghiên cứu."
prerequisites:
  - "Từ LLM đến tác tử"
assessment: true
---

# Mô hình hóa phối hợp nhiều tác tử

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn mô hình hóa cách các tác tử chuyên biệt chia việc, gửi kết quả và quyết định bước kế tiếp. Mô hình rõ ràng giúp tránh bàn giao thiếu dữ kiện, vòng lặp vô ích và việc dùng nhiều tác tử khi một tác tử đã đủ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một tác tử có thể lập kế hoạch, tìm tài liệu, chạy công cụ hoặc kiểm tra kết quả. Khi nhiệm vụ nghiên cứu gồm nhiều loại công việc khác nhau, ta cần xác định ai làm phần nào và kết quả được chuyển đi ra sao. Đó là vấn đề phối hợp, không chỉ là tạo thêm nhiều cuộc trò chuyện với mô hình. Bài này tiếp nối [Từ LLM đến tác tử](./01-tu-llm-den-tac-tu.md), đặt nền tảng để sau đó đánh giá hệ đa tác tử và tìm hiểu các thành phần cụ thể của URSA.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tác tử chuyên biệt và thông điệp trong phối hợp.
- [ ] So sánh quy trình tuần tự, vòng lặp và đồ thị điều khiển.
- [ ] Vận dụng tiêu chí để chọn hệ nhiều tác tử hoặc một tác tử.
- [ ] Thiết kế luồng phân công và bàn giao cho một nhiệm vụ nghiên cứu.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Từ LLM đến tác tử](./01-tu-llm-den-tac-tu.md), nơi giới thiệu tác tử là thành phần nhận mục tiêu, lựa chọn hành động và có thể sử dụng công cụ. Hai ý cần nhớ: mô hình ngôn ngữ tạo ra nội dung dựa trên ngữ cảnh; còn tác tử là một phần của hệ thống có vai trò, trạng thái và quy tắc hành động. Một tác tử không tự động trở nên đáng tin chỉ vì nó được gọi là “nhà nghiên cứu” hay “phản biện”.

## 4. Thử đoán trước

1. Nếu hai tác tử cùng tìm tài liệu nhưng không trao đổi danh sách đã tìm, điều gì có thể xảy ra?
2. Khi nào một bước nên chờ kết quả của bước trước?
3. Có phải thêm tác tử luôn làm hệ thống tốt hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Tác tử chuyên biệt

**Specialized agent** (tác tử chuyên biệt) là tác tử được giao một phạm vi công việc tương đối rõ, chẳng hạn tìm tài liệu, trích xuất phương pháp, kiểm tra lập luận hoặc thực thi mã. Sự chuyên biệt nằm ở nhiệm vụ, hướng dẫn, công cụ và định dạng đầu ra; không nhất thiết cần một mô hình khác nhau cho mỗi vai trò.

Phân vai có ích khi các công việc cần kỹ năng hoặc tiêu chí kiểm tra khác nhau. Tác tử tìm kiếm có thể ưu tiên độ bao phủ và thông tin thư mục. Tác tử trích xuất cần ghi lại phương pháp, dữ liệu và giới hạn. Tác tử tổng hợp cần kết nối bằng chứng, đồng thời chỉ rõ điểm còn bất định. Nếu mọi vai trò đều nhận cùng chỉ dẫn chung chung, nhãn vai trò không tạo ra phối hợp thực chất.

### 5.2. Phân công, bàn giao và thông điệp

**Task allocation** (phân công nhiệm vụ) là quyết định tác tử nào nhận việc nào, theo điều kiện gì. **Handoff** (bàn giao) là chuyển quyền xử lý hoặc chuyển kết quả sang thành phần tiếp theo. Một **message** (thông điệp) là gói thông tin được gửi giữa tác tử, có thể chứa yêu cầu, kết quả, trạng thái, bằng chứng và cảnh báo.

Bàn giao tốt phải đủ ngữ cảnh để người nhận tiếp tục mà không phải đoán: câu hỏi nghiên cứu, tài liệu đã dùng, kết luận tạm thời, căn cứ, giới hạn và việc cần làm tiếp. Có thể dùng cấu trúc cố định như JSON hoặc bảng để giảm mơ hồ. Thông điệp càng dài không đồng nghĩa càng hữu ích; thông tin không liên quan làm tăng chi phí và có thể che mất điều quan trọng.

### 5.3. Đồ thị điều khiển

**Control-flow graph** (đồ thị điều khiển) biểu diễn các bước và quan hệ chuyển tiếp giữa chúng. Nút là bước hoặc tác tử; mũi tên là luồng điều khiển. Đồ thị có thể có nhánh, điểm hội tụ và vòng lặp, thay vì chỉ là một danh sách cố định.

```mermaid
flowchart TD
A["Điều phối nhận câu hỏi"] --> B["Tác tử tìm tài liệu"]
B --> C["Tác tử trích xuất bằng chứng"]
C --> D["Tác tử kiểm tra"]
D --> E["Tổng hợp kết quả"]
D --> F["Yêu cầu bổ sung"]
F --> B
```

Trong sơ đồ, bước kiểm tra có thể chuyển thẳng sang tổng hợp hoặc yêu cầu tìm thêm tài liệu. Điều kiện nhánh cần được nói rõ, ví dụ thiếu bằng chứng cho một tuyên bố quan trọng thì quay lại tìm kiếm. Nếu không có điều kiện dừng, vòng lặp có thể kéo dài mà không cải thiện kết quả.

### 5.4. Quy trình tuần tự và vòng lặp

**Sequential workflow** (quy trình tuần tự) thực hiện các bước theo thứ tự: bước sau nhận đầu ra của bước trước. Nó phù hợp khi phụ thuộc rõ ràng, như tìm tài liệu rồi mới trích xuất kết quả từ tài liệu.

**Iterative workflow** (quy trình lặp) quay lại một bước trước sau khi kiểm tra hoặc nhận phản hồi. Ví dụ, người tổng hợp phát hiện thiếu đối chứng, gửi yêu cầu bổ sung cho tác tử tìm kiếm, rồi nhận kết quả mới. Vòng lặp hữu ích khi chất lượng được cải thiện bằng phản hồi, nhưng cần giới hạn số lần, điều kiện kết thúc hoặc tiêu chí “đủ”.

| Kiểu phối hợp | Cách chạy | Phù hợp khi | Rủi ro chính |
|---|---|---|---|
| Tuần tự | Bước sau chờ bước trước | Có phụ thuộc theo thứ tự | Lỗi đầu vào truyền xuống các bước sau |
| Song song rồi hội tụ | Nhiều nhánh làm việc độc lập, sau đó gộp | Có thể chia tập tài liệu hoặc góc nhìn | Trùng lặp, mâu thuẫn, khó hòa giải |
| Vòng lặp | Kiểm tra rồi quay lại bước cần bổ sung | Có tiêu chí phản hồi cụ thể | Lặp vô hạn hoặc sửa lan man |

### 5.5. Nhiều tác tử hay một tác tử?

Dùng nhiều tác tử khi nhiệm vụ có các phần tương đối độc lập, cần công cụ hoặc tiêu chí khác nhau, có thể kiểm tra chéo, và lợi ích của việc tách vai trò lớn hơn chi phí điều phối. Dùng một tác tử khi công việc nhỏ, ít bước, cùng một ngữ cảnh và cùng một tiêu chí; khi đó phân tách có thể chỉ làm tăng lời nhắc, truyền dữ liệu và nguy cơ bất nhất.

Một cách cân nhắc là hỏi: “Nếu tách vai trò, mỗi tác tử có đầu vào, đầu ra và trách nhiệm riêng đủ rõ không?” Nếu không, hãy bắt đầu bằng một tác tử có quy trình nội bộ được mô tả rõ. Nhiều tác tử không bảo đảm độc lập tư duy: chúng có thể dùng chung mô hình, cùng dựa vào một nguồn sai hoặc lặp lại cùng thiên kiến.

## 6. Giải thích chi tiết

Phối hợp bắt đầu từ việc mô tả công việc, không phải từ việc đặt tên các vai. Mỗi tác tử cần một hợp đồng nhiệm vụ: mục tiêu, đầu vào, đầu ra, công cụ được phép dùng và điều kiện báo lỗi. Chẳng hạn, tác tử trích xuất không nên tự biến một kết quả chưa rõ thành kết luận chắc chắn; nó cần gắn kết quả với đoạn bằng chứng và đánh dấu phần không tìm thấy.

Quyết định tuần tự hay song song phụ thuộc vào quan hệ dữ liệu. Hai nhánh tìm các nhóm tài liệu khác nhau có thể chạy song song, nhưng việc tổng hợp phải đợi cả hai. Trái lại, đọc một bài báo để rút phương pháp phụ thuộc vào việc có văn bản bài báo. Mô hình hóa đúng phụ thuộc giúp tránh chạy bước quá sớm hoặc chờ không cần thiết.

> [!TIP] Thiết kế đầu ra
> Hãy quy định trường đầu ra trước khi viết lời nhắc cho tác tử. Ví dụ: `claim`, `evidence`, `source_id`, `uncertainty`, `next_action`. Tác tử nhận việc sẽ biết chính xác phần nào cần đọc.

> [!WARNING] Vòng lặp không giới hạn
> Một bước “kiểm tra và cải thiện đến khi tốt” không đủ làm điều kiện dừng. Hãy định nghĩa lỗi nào cần quay lại, ai có quyền dừng và khi nào chuyển vấn đề cho con người.

Chi phí phối hợp gồm gọi mô hình, truyền ngữ cảnh, chờ các nhánh và xử lý kết quả xung đột. Một hệ nhiều tác tử cũng có thêm điểm hỏng: thông điệp bị thiếu, định dạng sai, nhánh bị bỏ quên hoặc tác tử sau hiểu sai kết quả trước. Vì vậy, nên so sánh với phương án một tác tử theo cùng nhiệm vụ và tiêu chí, thay vì giả định kiến trúc phức tạp hơn sẽ tốt hơn.

> [!NOTE] Kiểm tra độc lập
> Giao cho hai tác tử cùng một việc chỉ tạo được giá trị kiểm tra chéo nếu cách đánh giá có cơ hội phát hiện bất đồng và xử lý chúng. Hai câu trả lời giống nhau không chứng minh kết luận đúng.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn tổng hợp bằng chứng về việc một phương pháp học máy có cải thiện dự báo nhu cầu điện hay không. Họ cần tìm nghiên cứu, ghi nhận thiết kế đánh giá và phân biệt kết quả trong các điều kiện dữ liệu khác nhau.

1. **Phân rã việc:** điều phối viên chia thành tìm bài báo, trích xuất thiết kế và kết quả, rồi kiểm tra xem kết luận có vượt quá bằng chứng không. Lý do: mỗi phần có đầu ra và tiêu chí khác nhau.
2. **Phân công:** hai nhánh tìm tài liệu theo hai nhóm từ khóa hoặc phạm vi dữ liệu đã định. Lý do: tìm kiếm có thể chia tương đối độc lập; điều phối viên ghi rõ phạm vi để giảm trùng lặp.
3. **Bàn giao:** mỗi nhánh gửi mã tài liệu, câu hỏi được trả lời, mô tả dữ liệu, phương pháp, kết quả được báo cáo và giới hạn. Lý do: người trích xuất cần biết bằng chứng đến từ đâu và còn thiếu gì.
4. **Trích xuất:** tác tử đọc từng tài liệu và điền các trường thống nhất. Nếu không thấy thông tin, ghi “không được báo cáo” thay vì tự suy diễn. Lý do: phân biệt sự vắng mặt của bằng chứng với bằng chứng phủ định.
5. **Kiểm tra và lặp:** tác tử kiểm tra phát hiện một kết luận đang gộp các điều kiện dữ liệu khác nhau. Nó gửi yêu cầu bổ sung có mục tiêu; nhánh tìm kiếm hoặc trích xuất cập nhật bảng. Lý do: vòng lặp chỉ quay lại nơi thiếu dữ kiện.
6. **Tổng hợp:** khi các trường bắt buộc đã có hoặc được đánh dấu thiếu, tác tử tổng hợp nêu kết luận có điều kiện và bất định. Lý do: đầu ra cần phản ánh giới hạn của dữ liệu.

Nếu chỉ cần tóm tắt một bài báo duy nhất, một tác tử đọc, trích xuất và tự kiểm tra theo danh sách có thể đủ. Trong ví dụ tổng hợp nhiều nhóm tài liệu, chia việc có ích hơn, miễn là đầu ra thống nhất và có bước hòa giải.

## 8. Thực hành

Thiết kế quy trình cho nhiệm vụ: “Tìm và tổng hợp các nghiên cứu so sánh hai phương pháp phân loại văn bản trong một lĩnh vực ứng dụng mà bạn chọn.” Viết câu trả lời ngắn, không cần gọi mô hình.

- [ ] Nêu ít nhất ba tác tử hoặc giải thích vì sao chọn một tác tử.
- [ ] Ghi đầu vào và đầu ra của từng vai trò.
- [ ] Vẽ hoặc mô tả thứ tự, nhánh và điểm bàn giao.
- [ ] Nêu một điều kiện quay lại tìm thêm và một điều kiện dừng.
- [ ] Chỉ ra một rủi ro phối hợp và cách giảm rủi ro đó.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án là dùng tác tử tìm kiếm, tác tử trích xuất và tác tử kiểm tra/tổng hợp. Tác tử tìm kiếm nhận câu hỏi, phạm vi lĩnh vực và tiêu chí chọn; đầu ra là danh sách tài liệu cùng thông tin nhận diện. Tác tử trích xuất nhận danh sách và ghi phương pháp, tập dữ liệu, cách đánh giá, kết quả được báo cáo và giới hạn. Tác tử kiểm tra so khớp kết luận với bằng chứng, yêu cầu bổ sung nếu thiếu trường bắt buộc, rồi tổng hợp khi đủ hoặc đánh dấu phần thiếu. Điều kiện dừng là mọi tài liệu được chọn đã có trạng thái trích xuất, và các yêu cầu bổ sung được giải quyết hoặc ghi rõ chưa thể giải quyết. Rủi ro là hai nhánh tìm kiếm trả về tài liệu trùng; giảm rủi ro bằng mã định danh và khử trùng trước khi trích xuất.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tác tử chuyên biệt với mô hình riêng** — vai trò có thể được thực hiện bởi cùng một mô hình; điểm cốt yếu là nhiệm vụ, công cụ và đầu ra khác nhau.
- **Nhầm bàn giao với chuyển văn bản** — bàn giao cần ngữ cảnh, trạng thái và việc tiếp theo, không chỉ dán nguyên câu trả lời.
- **Nhầm vòng lặp với kiểm tra chất lượng** — vòng lặp chỉ có ích khi có điều kiện quay lại và điều kiện dừng.
- **Nhầm nhiều tác tử với độ tin cậy cao** — cần bằng chứng, kiểm tra và xử lý bất đồng; số lượng tác tử tự nó không xác nhận kết quả.

## 10. Giải thích bằng lời của bạn

1. Một tác tử chuyên biệt khác một tác tử chung ở những điểm nào?
2. Thông điệp bàn giao của bạn cần có những trường nào để người nhận hành động được?
3. Nêu một trường hợp phù hợp với quy trình tuần tự và một trường hợp phù hợp với vòng lặp.
4. Theo tiêu chí nào bạn quyết định dùng một hay nhiều tác tử?

## 11. Câu hỏi ôn tập

### Câu 1

Trong một hệ nghiên cứu, tác tử chuyên biệt được hiểu đúng nhất là gì?

A. Tác tử có nhiệm vụ, công cụ hoặc tiêu chí đầu ra được xác định rõ  
B. Tác tử luôn được huấn luyện bằng một mô hình hoàn toàn khác  
C. Tác tử chỉ được phép hoạt động độc lập và không nhận thông điệp  
D. Tác tử có quyền đưa ra kết luận cuối cùng mà không cần bằng chứng  

**Đáp án:** A. **Giải thích:** Vai trò được xác định bởi phạm vi công việc và hợp đồng đầu vào/đầu ra; các lựa chọn khác áp đặt điều kiện không cần thiết hoặc loại bỏ kiểm chứng.

### Câu 2

Khi nào quy trình tuần tự là lựa chọn tự nhiên?

A. Khi mọi nhánh có thể chạy độc lập và không cần kết quả của nhau  
B. Khi bước sau cần đầu ra của bước trước để thực hiện đúng  
C. Khi muốn lặp lại một bước nhưng chưa có tiêu chí kiểm tra  
D. Khi các tác tử cần đưa ra kết luận trái ngược nhau  

**Đáp án:** B. **Giải thích:** Tuần tự phù hợp với phụ thuộc dữ liệu theo thứ tự; các phương án khác không mô tả quan hệ phụ thuộc cần thiết.

### Câu 3

Một thông điệp bàn giao nên làm gì? (chọn nhiều)

A. Nêu trạng thái và việc người nhận cần làm tiếp  
B. Bỏ nguồn bằng chứng để người nhận tự viết lại từ đầu  
C. Đính kèm căn cứ và giới hạn liên quan đến kết quả  
D. Chỉ gửi một kết luận ngắn, không cần ngữ cảnh  

**Đáp án:** A, C. **Giải thích:** Trạng thái, hành động tiếp theo, căn cứ và giới hạn giúp người nhận tiếp tục có trách nhiệm; các phương án B và D làm mất thông tin cần thiết.

### Câu 4

Đúng hay sai: Hai tác tử cho kết luận giống nhau thì kết luận đó chắc chắn đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai tác tử có thể cùng dựa vào nguồn sai hoặc cùng mắc một thiên kiến; sự đồng thuận cần được kiểm tra bằng bằng chứng.

### Câu 5

Trong đồ thị điều khiển, một nhánh từ bước kiểm tra quay lại bước tìm kiếm thường có ý nghĩa gì?

A. Xóa toàn bộ trạng thái và khởi động lại mọi nhánh  
B. Chuyển thẳng đến kết luận dù dữ liệu còn thiếu  
C. Yêu cầu bổ sung khi điều kiện kiểm tra chưa đạt  
D. Chứng minh kết quả tìm kiếm ban đầu là sai  

**Đáp án:** C. **Giải thích:** Nhánh quay lại thể hiện hành động bổ sung theo điều kiện; nó không tự xóa trạng thái, bỏ qua thiếu hụt hay khẳng định kết quả trước sai.

### Câu 6

Một nhiệm vụ chỉ yêu cầu tóm tắt một tài liệu ngắn theo cùng một tiêu chí. Lựa chọn nào thường hợp lý nhất?

A. Tạo nhiều vai trò độc lập dù không có phần việc tách biệt  
B. Bắt đầu với một tác tử và quy trình kiểm tra rõ  
C. Tạo vòng lặp không có giới hạn để tăng độ sâu  
D. Chạy song song các tác tử nhưng không so sánh đầu ra  

**Đáp án:** B. **Giải thích:** Công việc đơn giản, cùng ngữ cảnh và tiêu chí thường không cần chi phí điều phối nhiều tác tử; vẫn nên có quy trình kiểm tra phù hợp.

### Câu 7

Vì sao một vòng lặp phối hợp cần điều kiện dừng?

**Đáp án:** Điều kiện dừng ngăn hệ thống lặp vô hạn hoặc tiếp tục sửa khi không còn mục tiêu cải thiện rõ ràng. Nó cũng giúp biết khi nào kết quả đủ để tổng hợp hoặc cần chuyển cho con người.

## 12. Tóm tắt kiến thức

- Tác tử chuyên biệt có phạm vi việc, đầu vào và đầu ra rõ ràng.
- Phân công quyết định ai làm gì; bàn giao chuyển kết quả cùng trạng thái và ngữ cảnh cần thiết.
- Đồ thị điều khiển mô tả thứ tự, nhánh và vòng lặp giữa các bước.
- Quy trình tuần tự hợp với phụ thuộc theo thứ tự; vòng lặp cần phản hồi có mục tiêu và điều kiện dừng.
- Chỉ dùng nhiều tác tử khi lợi ích phân tách, song song hoặc kiểm tra chéo đáng với chi phí phối hợp.

## 13. Tài liệu tham khảo

- Hệ tác tử nghiên cứu khoa học với URSA
- Multi-Agent Systems
- Distributed Artificial Intelligence
- Workflow Patterns

## 14. Bài học tiếp theo

Tiếp tục với [Đánh giá hệ đa tác tử](./03-danh-gia-he-da-tac-tu.md) để xác định cách kiểm tra liệu phối hợp có thực sự cải thiện chất lượng và độ tin cậy.
