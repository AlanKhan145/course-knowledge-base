---
id: "ursa--06"
title: "Kiến trúc URSA và tác tử lập kế hoạch có phản biện, chuẩn hóa đầu ra"
description: "Giải thích kiến trúc tác tử chuyên biệt của URSA và vận dụng quy trình lập kế hoạch, phản biện, chuẩn hóa JSON cho một nhiệm vụ nghiên cứu."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "planning", "json"]
objectives:
  - "Giải thích cách các tác tử chuyên biệt kết hợp trong workflow URSA."
  - "Mô tả vai trò và tiêu chí của ba nút trong tác tử lập kế hoạch."
  - "Phân biệt phản biện kế hoạch với chuẩn hóa đầu ra JSON."
  - "Vận dụng cấu trúc bước và quy trình kiểm tra JSON cho một nhiệm vụ nghiên cứu."
prerequisites:
  - "Bối cảnh khoa học, động lực và các hướng nghiên cứu liên quan"
assessment: true
---

# Kiến trúc URSA và tác tử lập kế hoạch có phản biện, chuẩn hóa đầu ra

> [!SUMMARY] Tóm tắt nhanh
> URSA ghép các tác tử chuyên biệt thành một workflow để xử lý nhiệm vụ nghiên cứu phức tạp. Bài này tập trung vào cách tác tử lập kế hoạch tạo, phản biện và chuyển kế hoạch thành dữ liệu có cấu trúc để các bước sau sử dụng.

## 1. Tổng quan

Một nhiệm vụ nghiên cứu thường cần nhiều loại công việc: hình thành giả thuyết, tìm và xử lý thông tin web, lập kế hoạch dự án, rồi gọi công cụ để thực hiện. URSA tổ chức các năng lực ấy thành những tác tử chuyên biệt có thể kết hợp, thay vì giao mọi việc cho một lời nhắc duy nhất. Mỗi tác tử được định nghĩa bởi sự kết hợp giữa chỉ dẫn mã tường minh và lời nhắc, còn mô hình ngôn ngữ lớn (LLM) đảm nhiệm phần suy luận. Bài này giải thích kiến trúc chung và đi sâu vào tác tử lập kế hoạch; các tác tử thực thi công cụ và nghiên cứu web được học ở những bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích cách các tác tử chuyên biệt kết hợp trong workflow URSA.
- [ ] Mô tả vai trò và tiêu chí của ba nút trong tác tử lập kế hoạch.
- [ ] Phân biệt phản biện kế hoạch với chuẩn hóa đầu ra JSON.
- [ ] Vận dụng cấu trúc bước và quy trình kiểm tra JSON cho một nhiệm vụ nghiên cứu.

## 3. Kiến thức cần chuẩn bị

Nên đọc [Bối cảnh khoa học, động lực và các hướng nghiên cứu liên quan](./01-boi-canh-khoa-hoc-dong-luc-va-cac-huong-nghien-cuu.md) để hiểu vấn đề mà URSA hướng tới. Hai ý cần nhớ: tác tử là thành phần dùng LLM để thực hiện một chức năng trong quy trình; phối hợp nhiều tác tử giúp chia nhiệm vụ lớn thành phần việc phù hợp hơn với từng năng lực. Nếu chưa nắm rõ, phần dưới giải thích lại bằng ví dụ cụ thể.

## 4. Thử đoán trước

1. Vì sao kế hoạch do LLM viết bằng văn xuôi có thể chưa đủ để tác tử khác thi hành?
2. Nếu kế hoạch bỏ qua bước kiểm tra dữ liệu, tiêu chí nào của người phản biện có thể phát hiện vấn đề?
3. Khi JSON sai cú pháp, nên sửa kế hoạch nghiên cứu hay yêu cầu chuẩn hóa lại đầu ra?

## 5. Kiến thức cốt lõi

### 5.1. URSA là workflow gồm các tác tử chuyên biệt

**Agentic workflow** (quy trình làm việc dựa trên tác tử) là cách tổ chức nhiều thành phần có chức năng riêng, được nối thành luồng xử lý một nhiệm vụ. Trong URSA, các tác tử có thể cùng giải quyết vấn đề phức tạp: một tác tử có thể đề xuất giả thuyết; tác tử khác tìm kiếm và thu thập thông tin trên web; tác tử lập kế hoạch chia công việc; tác tử gọi công cụ thực hiện hành động.

Các tác tử có tính **composable** (có thể ghép nối): ta chọn và kết nối chúng theo nhu cầu, để đầu ra của phần này trở thành đầu vào hữu ích cho phần sau. Mỗi tác tử là sự kết hợp giữa chỉ dẫn mã tường minh và lời nhắc mô tả chức năng. URSA được xây dựng bằng LangGraph, một khung tổ chức luồng tác tử thành đồ thị; LLM là công nghệ nền phía sau các nút. Tên khung không thay thế thiết kế quy trình: người xây dựng vẫn phải xác định nút nào làm việc gì và dữ liệu đi qua chúng ra sao.

### 5.2. Tác tử lập kế hoạch biến yêu cầu thành các bước

**Planning agent** (tác tử lập kế hoạch) nhận một lời nhắc mô tả vấn đề rồi phân rã nó thành chuỗi bước để thành phần phía sau xử lý. Mỗi bước, gọi là một truy vấn công việc, cần có tên, mục tiêu, đầu ra dự kiến, tiêu chí thành công, và dấu hiệu cho biết có cần viết rồi chạy mã hay không.

Những trường này khiến bước công việc có thể kiểm tra được. “Tìm hiểu dữ liệu” quá mơ hồ; một bước tốt hơn sẽ nêu rõ cần xác định nguồn dữ liệu, đầu ra là bảng mô tả biến, và tiêu chí là các biến cần thiết được nhận diện. Trường `requires_code` giúp các tác tử sau biết bước đó có cần viết và thực thi chương trình không. Nó không tự cấp quyền chạy mã và cũng không thay thế việc kiểm tra lệnh, vốn thuộc phạm vi bài về tác tử thực thi.

### 5.3. Ba nút trong đồ thị lập kế hoạch

Tác tử lập kế hoạch có ba nút, mỗi nút dùng LLM ở phía sau:

1. **Plan generator** (bộ tạo kế hoạch) nhận yêu cầu và đề xuất kế hoạch từng bước.
2. **Reviewer** (bộ phản biện) đánh giá kế hoạch, rồi chấp thuận hoặc trả lại để cải thiện.
3. **Formalizer** (bộ chuẩn hóa) chuyển kế hoạch đã qua bước phản biện thành danh sách từ điển JSON có cấu trúc.

```mermaid
flowchart TD
A["Yêu cầu nghiên cứu"] --> B["Bộ tạo kế hoạch"]
B --> C["Bộ phản biện"]
C -->|"Cần sửa"| B
C -->|"APPROVED hoặc đạt giới hạn vòng"| D["Bộ chuẩn hóa"]
D --> E["Kiểm tra JSON"]
E -->|"Sai định dạng, thử lại tối đa fmax"| D
E -->|"Hợp lệ"| F["Các tác vụ phía sau"]
```

### 5.4. Phản biện kế hoạch có tiêu chí và giới hạn

Reviewer kiểm tra bốn phương diện. **Clarity** (độ rõ) hỏi mô tả có dễ hiểu và đủ cụ thể không. **Completeness** (tính đầy đủ) hỏi có thiếu bước cần thiết không. **Relevance and efficiency** (tính liên quan và hiệu quả) tìm bước thừa, trùng lặp hoặc không phục vụ mục tiêu. **Feasibility** (tính khả thi) kiểm tra liệu các bước có thể thực hiện được với thông tin và năng lực hiện có không.

Nếu kế hoạch đạt yêu cầu, reviewer biểu thị chấp thuận bằng chuỗi `[APPROVED]`. Nếu chưa đạt, kế hoạch quay về bộ tạo để cải thiện. Hai bước tạo và phản biện lặp lại cho đến khi được duyệt hoặc chạm số vòng lặp tối đa do người dùng đặt. Giới hạn này giúp quy trình dừng thay vì lặp vô hạn; nó không đảm bảo kế hoạch hoàn hảo khi đã hết vòng.

### 5.5. Formalizer tạo cấu trúc JSON cho bước sau

Sau khi kết thúc khâu phản biện, cuộc hội thoại cùng kế hoạch được chuyển tới formalizer. Đầu ra là danh sách các từ điển JSON, mỗi từ điển mô tả một bước. Sáu khóa cần có là `id`, `name`, `description`, `requires_code`, `expected_outputs`, và `success_criteria`.

JSON làm cho đầu ra nhất quán để phần mềm hoặc tác tử tiếp theo có thể đọc trường cụ thể thay vì phải đoán ý trong văn xuôi. Đây là kiểm tra định dạng và cấu trúc; nó không chứng minh nội dung khoa học là đúng. Nếu phản hồi không tuân theo đặc tả JSON, phản hồi lỗi được nối vào lời nhắc và đưa lại cho LLM chuẩn hóa. Việc thử này lặp tối đa `fmax` lần rồi dừng với lỗi nếu vẫn không hợp lệ. `fmax` là số lần thử tối đa của khâu chuẩn hóa, khác với giới hạn vòng phản biện kế hoạch do người dùng chỉ định.

## 6. Giải thích chi tiết

Ba nút giải quyết ba câu hỏi khác nhau: “cần làm gì?”, “kế hoạch có ổn không?” và “làm sao biểu diễn để máy đọc được?”. Tách chúng ra tạo điểm kiểm tra rõ ràng. Nếu trộn cả ba vào một lời nhắc, một đầu ra trôi chảy có thể che khuất bước thiếu hoặc sai cấu trúc.

| Khâu | Câu hỏi chính | Đầu ra hoặc quyết định | Giới hạn |
|---|---|---|---|
| Tạo kế hoạch | Cần chia vấn đề thành việc gì? | Các bước có mục tiêu, đầu ra, tiêu chí | Có thể bỏ sót hoặc tạo bước mơ hồ |
| Phản biện | Kế hoạch rõ, đủ, liên quan, khả thi không? | `[APPROVED]` hoặc yêu cầu cải thiện | Có số vòng tối đa do người dùng đặt |
| Chuẩn hóa | Làm sao mã hóa kế hoạch đồng nhất? | Danh sách từ điển JSON | Thử `fmax` lần, sau đó báo lỗi |

> [!TIP] Viết tiêu chí kiểm tra được
> Mỗi tiêu chí nên nói rõ cần quan sát điều gì để kết luận bước hoàn thành. “Nghiên cứu tốt” không thể kiểm tra; “bảng có tên biến, kiểu dữ liệu và số dòng thiếu” cụ thể hơn.

> [!WARNING] Duyệt không đồng nghĩa đúng
> `[APPROVED]` cho biết reviewer chấp thuận theo tiêu chí được đưa ra. Nó không xác nhận sự thật khoa học, chất lượng nguồn dữ liệu, hay an toàn của lệnh mà tác tử khác có thể chạy.

> [!NOTE] Hai vòng lặp khác nhau
> Vòng tạo–phản biện cải thiện nội dung kế hoạch. Vòng formalizer sửa lỗi biểu diễn JSON. Hai quy trình có giới hạn riêng và không nên gộp thành một con số duy nhất.

Việc dùng LLM ở mỗi nút cũng có giới hạn. Một mô hình có thể đánh giá thiếu nhất quán hoặc tạo cấu trúc sai; do đó, thiết kế cần tiêu chí tường minh và kiểm tra cú pháp ở phần mềm. Một JSON hợp lệ vẫn có thể chứa bước vô ích. Ngược lại, kế hoạch tốt bằng nội dung vẫn có thể bị chặn nếu không chuyển được thành JSON đúng chuẩn. Vì thế cần theo dõi cả chất lượng nội dung lẫn tính hợp lệ hình thức.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn khảo sát liệu cách trình bày biểu đồ có ảnh hưởng đến khả năng đọc kết quả thí nghiệm của người mới học hay không. URSA cần tạo kế hoạch để các tác tử sau hỗ trợ.

**Bước 1 — Tạo kế hoạch.** Bộ tạo có thể đề xuất: xác định câu hỏi và biến cần đo; tìm tài liệu liên quan; thiết kế cách thu thập đánh giá; phân tích dữ liệu; tổng hợp kết quả. Mỗi bước nên nêu đầu ra và tiêu chí, thay vì chỉ liệt kê tên.

**Bước 2 — Phản biện.** Reviewer nhận ra kế hoạch chưa nói cách bảo đảm người tham gia nhìn cùng dữ liệu, nên kết quả có thể khó so sánh. Đây là vấn đề về tính đầy đủ. Reviewer cũng kiểm tra bước tìm tài liệu có phục vụ câu hỏi và việc phân tích có khả thi với dữ liệu dự kiến hay không.

**Bước 3 — Cải thiện.** Bộ tạo bổ sung bước xác định dữ liệu và điều kiện trình bày thống nhất trước khi thu thập đánh giá. Nếu mô tả vẫn không rõ, vòng phản biện tiếp tục; nếu đạt, reviewer trả `[APPROVED]`. Nếu chạm giới hạn vòng do người dùng chọn, quy trình vẫn chuyển tiếp nhưng cần hiểu rằng giới hạn không phải bảo chứng chất lượng.

**Bước 4 — Chuẩn hóa.** Formalizer tạo một đối tượng cho từng bước, có đủ sáu khóa. Chẳng hạn bước “Tổng hợp dữ liệu” có `requires_code` là `true` nếu dự kiến dùng chương trình để tính toán. Các bước khác vẫn phải có đầu ra và tiêu chí thành công riêng.

**Bước 5 — Kiểm tra.** Trình kiểm tra xác nhận JSON phân tích được và các khóa đúng đặc tả. Nếu sai dấu ngoặc hoặc thiếu khóa, thông báo lỗi cùng phản hồi được gửi lại formalizer, tối đa `fmax` lần. Khi hết lượt mà vẫn lỗi, quy trình dừng báo lỗi để hệ thống xử lý, không giả vờ rằng kế hoạch đã sẵn sàng.

Lý do của trình tự này là kế hoạch phải được xem xét về ý nghĩa trước khi đóng gói thành cấu trúc máy đọc được. Việc kiểm tra JSON chỉ xác minh hình thức; một người nghiên cứu vẫn cần xem xét thiết kế và giả định khoa học.

## 8. Thực hành

**Đề bài:** Giả sử nhóm của bạn muốn so sánh hai cách tiền xử lý dữ liệu bảng trước khi huấn luyện mô hình dự đoán. Hãy viết ba bước kế hoạch. Mỗi bước có tên, mục tiêu, đầu ra dự kiến, tiêu chí thành công và cờ `requires_code`. Sau đó nêu một câu hỏi phản biện có thể phát hiện thiếu sót, cùng một lỗi JSON có thể cần formalizer sửa.

- [ ] Ba bước tạo thành trình tự hợp lý, không lặp việc.
- [ ] Mỗi bước có đủ năm nội dung được yêu cầu.
- [ ] Câu phản biện nhắm tới độ rõ, tính đầy đủ, liên quan/hiệu quả hoặc tính khả thi.
- [ ] Lỗi JSON thuộc hình thức hoặc khóa, không nhầm với lỗi khoa học.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một đáp án phù hợp: (1) xác định biến và cách chia dữ liệu, đầu ra là bảng mô tả biến và quy tắc chia, tiêu chí là không dùng dữ liệu kiểm tra để lựa chọn tiền xử lý, `requires_code: false`; (2) cài đặt hai cách tiền xử lý trên cùng tập huấn luyện, đầu ra là hai bộ dữ liệu đã xử lý và mã chạy, tiêu chí là cả hai chạy được theo cùng quy tắc, `requires_code: true`; (3) huấn luyện và so sánh theo tiêu chí đã định, đầu ra là bảng kết quả, tiêu chí là báo cáo dùng cùng cách chia và thước đo, `requires_code: true`. Reviewer có thể hỏi liệu thước đo và quy tắc chia dữ liệu đã được định trước chưa. Lỗi hình thức có thể là thiếu dấu phẩy giữa hai cặp khóa–giá trị; JSON không thể phân tích được nên formalizer cần thử sửa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phản biện với chuẩn hóa** — phản biện xét chất lượng và khả thi của nội dung; chuẩn hóa tạo biểu diễn JSON có cấu trúc.
- **Nhầm `[APPROVED]` với bằng chứng khoa học** — đây là tín hiệu chấp thuận trong workflow, không phải xác minh sự thật.
- **Nhầm `fmax` với giới hạn vòng phản biện** — `fmax` giới hạn thử chuẩn hóa JSON; giới hạn phản biện do người dùng chỉ định.
- **Nhầm `requires_code` với lệnh chạy** — cờ báo nhu cầu viết và thực thi mã, không phải lệnh, quyền hay kết quả kiểm tra an toàn.

## 10. Giải thích bằng lời của bạn

1. Vì sao URSA chia nhiệm vụ nghiên cứu thành các tác tử có chức năng riêng?
2. Ba nút của tác tử lập kế hoạch chuyển giao công việc cho nhau như thế nào?
3. Bốn tiêu chí nào giúp reviewer phát hiện kế hoạch chưa tốt?
4. JSON hợp lệ giúp ích gì, và điều gì vẫn cần được kiểm tra độc lập?

## 11. Câu hỏi ôn tập

### Câu 1

Tác tử lập kế hoạch URSA nhận đầu vào chính nào?

A. Lời nhắc mô tả vấn đề cần giải quyết  
B. Kết quả JSON đã được tác tử thực thi xác nhận  
C. Chỉ một tập dữ liệu đã làm sạch hoàn toàn  
D. Lệnh hệ điều hành đã được cấp quyền chạy  

**Đáp án:** A. **Giải thích:** Bộ lập kế hoạch nhận mô tả vấn đề rồi chia thành các bước; dữ liệu hay lệnh đã thực thi không phải điều kiện đầu vào chính được định nghĩa cho nút này.

### Câu 2

Mỗi bước trong kế hoạch cần thể hiện nhóm thông tin nào?

A. Tên tác giả, năm công bố, DOI và kết luận  
B. Tên, mục tiêu, đầu ra dự kiến, tiêu chí thành công và yêu cầu mã  
C. Tên mô hình, nhiệt độ, ngân sách và thời gian chạy  
D. Tên tệp, quyền truy cập, nhật ký và trạng thái triển khai  

**Đáp án:** B. **Giải thích:** Kế hoạch mô tả tên, mục tiêu, đầu ra kỳ vọng, tiêu chí thành công và có cần viết/chạy mã hay không.

### Câu 3

Reviewer đánh giá kế hoạch theo nhóm tiêu chí nào?

A. Độ mới, chi phí, tốc độ và mức phổ biến  
B. Độ chính xác, độ nhạy, độ đặc hiệu và điểm tổng  
C. Độ rõ, đầy đủ, liên quan/hiệu quả và khả thi  
D. Tính thẩm mỹ, độ dài, văn phong và định dạng  

**Đáp án:** C. **Giải thích:** Bốn phương diện là rõ ràng, không thiếu bước, không thừa hoặc trùng lặp và có thể thực hiện.

### Câu 4

JSON không hợp lệ được xử lý như thế nào trong khâu formalizer?

A. Bỏ qua lỗi nếu văn xuôi vẫn dễ hiểu  
B. Chuyển ngay về bộ tạo kế hoạch để đổi câu hỏi nghiên cứu  
C. Tự xóa bước lỗi mà không thử định dạng lại  
D. Gửi lại phản hồi kèm thông báo lỗi cho LLM, thử tối đa `fmax` lần  

**Đáp án:** D. **Giải thích:** Lỗi và phản hồi được đưa lại vào lời nhắc để formalizer sửa; sau số lần thử tối đa `fmax`, quy trình dừng với lỗi.

### Câu 5

Những phát biểu nào đúng về vòng đời của tác tử lập kế hoạch? (chọn nhiều)

A. Bộ tạo đề xuất kế hoạch từng bước từ lời nhắc vấn đề.  
B. Reviewer có thể trả kế hoạch về bộ tạo để cải thiện.  
C. Formalizer chỉ chạy trước khi kế hoạch được phản biện.  
D. Kế hoạch chuyển tới formalizer sau khi khâu phản biện kết thúc.  

**Đáp án:** A, B, D. **Giải thích:** Bộ tạo đề xuất, reviewer có thể yêu cầu sửa, và formalizer xử lý kế hoạch sau khâu phản biện; formalizer không đứng trước bước phản biện.

### Câu 6

Đúng hay sai: `[APPROVED]` chứng minh kế hoạch khoa học là đúng và mọi công cụ trong đó an toàn để chạy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đây là tín hiệu reviewer chấp thuận kế hoạch theo tiêu chí đã đặt, không xác nhận tính đúng khoa học hay an toàn khi thực thi công cụ.

### Câu 7

Đúng hay sai: `requires_code` là một trong sáu khóa của mỗi từ điển JSON mô tả bước.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sáu khóa gồm `id`, `name`, `description`, `requires_code`, `expected_outputs` và `success_criteria`.

### Câu 8

Vì sao cần cả phản biện kế hoạch lẫn kiểm tra JSON trong một workflow nghiên cứu?

**Đáp án:** Phản biện xem kế hoạch có rõ, đầy đủ, liên quan và khả thi hay không. Kiểm tra JSON bảo đảm đầu ra tuân thủ cấu trúc để tác tử phía sau đọc được, nhưng không thay thế việc đánh giá nội dung khoa học.

## 12. Tóm tắt kiến thức

- URSA ghép các tác tử chuyên biệt, được định nghĩa bằng chỉ dẫn mã và lời nhắc, trong workflow xây dựng với LangGraph và LLM.
- Tác tử lập kế hoạch có ba nút: tạo kế hoạch, phản biện và chuẩn hóa.
- Mỗi bước cần tên, mục tiêu, đầu ra dự kiến, tiêu chí thành công và dấu hiệu yêu cầu mã.
- Reviewer xét độ rõ, đầy đủ, liên quan/hiệu quả và khả thi; có thể trả kế hoạch để sửa hoặc chấp thuận bằng `[APPROVED]`.
- Formalizer tạo danh sách từ điển JSON với sáu khóa; lỗi định dạng được thử lại tối đa `fmax` lần rồi dừng báo lỗi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Hệ tác tử nghiên cứu khoa học với URSA.
- LangGraph
- JSON Data Interchange Syntax
- Lập kế hoạch và phản biện trong hệ đa tác tử dựa trên LLM

## 14. Bài học tiếp theo

[Tác tử thực thi công cụ, workspace, kiểm tra lệnh và tổng kết kết quả](./03-tac-tu-thuc-thi-cong-cu-workspace-kiem-tra-lenh-va.md) sẽ cho thấy các bước kế hoạch được chuyển thành hành động có công cụ và cách kiểm tra kết quả thực thi.
