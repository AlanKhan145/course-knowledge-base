---
id: "gai-ess--14"
title: "Bảy chức năng của LLM: tạo, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề"
description: "Nhận biết và vận dụng bảy chức năng của LLM bằng lời nhắc rõ ràng, đồng thời kiểm tra kết quả trước khi dùng."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "viet-prompt", "llm"]
objectives:
  - "Liệt kê và phân biệt bảy chức năng phổ biến của LLM trong công việc."
  - "Chọn động từ và thông tin đầu vào phù hợp với từng chức năng."
  - "Soạn lời nhắc để tạo, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa hoặc giải quyết vấn đề."
  - "Nêu được giới hạn và cách kiểm tra kết quả trước khi sử dụng."
prerequisites:
  - "Nguyên tắc cốt lõi để viết prompt hiệu quả"
assessment: true
---

# Bảy chức năng của LLM: tạo, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề

> [!SUMMARY] Tóm tắt nhanh
> LLM có thể hỗ trợ bảy nhóm việc thường gặp: tạo nội dung, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề. Gọi đúng nhiệm vụ, nêu rõ đầu vào và tiêu chí đầu ra sẽ giúp bạn nhận được kết quả hữu ích hơn; vẫn cần kiểm tra trước khi dùng thật.

## 1. Tổng quan

Trong công việc, một mô hình ngôn ngữ lớn (LLM) có thể giúp xử lý nhiều loại nhiệm vụ bằng ngôn ngữ tự nhiên. Thay vì chỉ nghĩ đến việc nhờ AI “viết hộ”, bạn có thể xác định chính xác mình cần tạo nội dung mới, rút gọn văn bản, gắn nhãn dữ liệu hay tìm thông tin cụ thể. Bài này nằm sau “Nguyên tắc cốt lõi để viết prompt hiệu quả” và áp dụng những nguyên tắc đó vào bảy chức năng. Nhận diện đúng chức năng giúp lời nhắc dễ hiểu và giúp bạn đánh giá câu trả lời theo tiêu chí phù hợp.

## 2. Mục tiêu học tập

- [ ] Liệt kê và phân biệt bảy chức năng phổ biến của LLM trong công việc.
- [ ] Chọn động từ và thông tin đầu vào phù hợp với từng chức năng.
- [ ] Soạn lời nhắc cho một nhiệm vụ cụ thể trong bảy nhóm.
- [ ] Nêu giới hạn và cách kiểm tra kết quả trước khi sử dụng.

## 3. Kiến thức cần chuẩn bị

Bạn đã học các nguyên tắc nền tảng trong [Nguyên tắc cốt lõi để viết prompt hiệu quả](./02-nguyen-tac-cot-loi-viet-prompt-hieu-qua.md). Hãy nhớ hai điểm: nói rõ nhiệm vụ và cung cấp bối cảnh cần thiết; mô tả định dạng hoặc độ dài đầu ra nếu điều đó quan trọng. Một lời nhắc thường có thể bắt đầu bằng động từ thể hiện hành động mong muốn.

## 4. Thử đoán trước

1. Nếu cần lấy tên thành phố và doanh thu từ một đoạn báo cáo dài, bạn đang cần chức năng nào?
2. Khi nhờ mô hình tóm tắt, vì sao nên nói rõ độ dài mong muốn?
3. Một bản dịch nghe trôi chảy có đồng nghĩa với việc phù hợp ngữ cảnh không?

## 5. Kiến thức cốt lõi

### 5.1. Bảy chức năng, bảy kiểu đầu ra

**Chức năng của LLM** là loại công việc bạn giao cho mô hình. Ranh giới đôi khi chồng lấn: một quy trình có thể bắt đầu bằng giải quyết vấn đề rồi chuyển sang tạo email. Tuy nhiên, mỗi bước nên nêu rõ mục tiêu riêng.

| Chức năng | Động từ gợi ý | Ví dụ công việc | Lưu ý |
|---|---|---|---|
| Tạo nội dung | create / tạo | Lập dàn ý bài viết chuyên môn | Nêu đối tượng và chủ đề |
| Tóm tắt | summarize / tóm tắt | Rút một đoạn chiến lược thành một câu | Chỉ định độ dài; kiểm tra ý chính |
| Phân loại | classify / phân loại | Gắn nhãn cảm xúc đánh giá | Xác định nhãn được phép dùng |
| Trích xuất | extract / trích xuất | Lấy thành phố và doanh thu thành bảng | Không nhập thông tin bảo mật |
| Dịch | translate / dịch | Dịch tiêu đề Anh sang Tây Ban Nha | Kiểm tra sắc thái và ngữ cảnh |
| Chỉnh sửa | edit / chỉnh sửa | Đơn giản hóa phân tích kỹ thuật | Mô tả rõ thay đổi cần thiết |
| Giải quyết vấn đề | suggest / đề xuất | Đề xuất các bước hoặc chiến lược | Đánh giá tính khả thi của đề xuất |

```mermaid
flowchart TD
    A["Nhiệm vụ với LLM"] --> B["Tạo nội dung"]
    A --> C["Tóm tắt"]
    A --> D["Phân loại"]
    A --> E["Trích xuất"]
    A --> F["Dịch"]
    A --> G["Chỉnh sửa"]
    A --> H["Giải quyết vấn đề"]
```

### 5.2. Tạo nội dung

**Content creation** (tạo nội dung) là yêu cầu LLM soạn một sản phẩm mới như email, kế hoạch công việc, ý tưởng sáng tạo hoặc bài viết chuyên môn. Ví dụ, bạn có thể yêu cầu tạo dàn ý về các phương pháp trực quan hóa dữ liệu tốt nhất dành cho nhà phân tích kinh doanh mới vào nghề. Động từ “create” hoặc “tạo” báo hiệu rõ nhiệm vụ.

Lời nhắc mẫu:
```text
Create an outline for an article about best practices in data visualization for new business analysts. Organize it into a title, an introduction, and five main sections.
```
Bản dịch: Tạo dàn ý cho bài viết về các thực hành tốt trong trực quan hóa dữ liệu dành cho nhà phân tích kinh doanh mới vào nghề. Sắp xếp thành tiêu đề, phần mở đầu và năm mục chính.

Lưu ý: dàn ý là điểm khởi đầu. Hãy kiểm tra tính phù hợp với độc giả, bổ sung kiến thức chuyên môn và xác minh các khẳng định trước khi xuất bản.

### 5.3. Tóm tắt

**Summarization** (tóm tắt) là chắt lọc điểm chính và cô đọng nội dung. Bạn có thể nhờ Gemini tóm tắt một đoạn văn về chiến lược quản lý dự án thành một câu. Dùng “summarize” hoặc “tóm tắt”, rồi chỉ định độ dài để đầu ra đáp ứng nhu cầu.

Lời nhắc mẫu:
```text
Summarize the paragraph below about project management strategy in one sentence. Preserve its main recommendation.
[Paste the paragraph here]
```
Bản dịch: Tóm tắt đoạn văn dưới đây về chiến lược quản lý dự án trong một câu. Giữ lại khuyến nghị chính.

Lưu ý: tóm tắt ngắn có thể lược mất điều kiện, ngoại lệ hoặc ý phụ quan trọng. Đối chiếu với văn bản gốc, nhất là khi đưa ra quyết định.

### 5.4. Phân loại

**Classification** (phân loại) là xếp thông tin vào các nhãn đã xác định, chẳng hạn cảm xúc khách hàng là tích cực, tiêu cực hoặc trung lập, hay phân loại nội dung theo danh mục. Ví dụ, có thể nhờ Gemini phân loại cảm xúc trong các đánh giá về một thiết kế trang web mới. Dùng “classify” hoặc “phân loại” và nêu rõ các nhãn hợp lệ.

Lời nhắc mẫu:
```text
Classify the sentiment of each customer review about the new website design as Positive, Negative, or Neutral. Return the review and one label in a table.
Reviews:
1. The new layout is easy to use.
2. I cannot find the information I need.
```
Bản dịch: Phân loại cảm xúc của từng đánh giá khách hàng về thiết kế trang web mới là Tích cực, Tiêu cực hoặc Trung lập. Trả về đánh giá và một nhãn trong bảng. Đánh giá: 1. Bố cục mới dễ sử dụng. 2. Tôi không tìm thấy thông tin cần thiết.

Lưu ý: câu châm biếm hoặc pha trộn cảm xúc có thể không khớp gọn với một nhãn. Kiểm tra các trường hợp mơ hồ và quy định cách xử lý chúng.

### 5.5. Trích xuất

**Extraction** (trích xuất) là lấy thông tin quan trọng từ tài liệu hoặc chuyển văn bản phi cấu trúc thành dữ liệu có tổ chức. Chẳng hạn, bạn có thể yêu cầu lấy tên thành phố và doanh thu được nêu trong báo cáo rồi trình bày thành bảng.

Lời nhắc mẫu:
```text
Extract every city name and its associated revenue from the report below. Put the results in a table with columns City and Revenue. If a value is missing, write Not stated.
[Paste a non-sensitive report excerpt here]
```
Bản dịch: Trích xuất mọi tên thành phố và doanh thu tương ứng từ báo cáo dưới đây. Đưa kết quả vào bảng có cột Thành phố và Doanh thu. Nếu thiếu giá trị, ghi Không nêu.

Lưu ý: không nhập thông tin bảo mật vào LLM. Kiểm tra bảng với báo cáo gốc để chắc rằng không bỏ sót, ghép nhầm hoặc tự suy diễn giá trị.

### 5.6. Dịch

**Translation** (dịch thuật) là chuyển văn bản giữa các ngôn ngữ. Ví dụ, bạn có thể yêu cầu dịch tiêu đề một buổi đào tạo từ tiếng Anh sang tiếng Tây Ban Nha. Ngoài bản dịch, LLM có thể giải thích các lựa chọn dịch để bạn cân nhắc phương án phù hợp.

Lời nhắc mẫu:
```text
Translate the training session title below from English into Spanish. Offer two wording options and briefly explain the difference in tone.
Title: Building Better Project Plans
```
Bản dịch: Dịch tiêu đề buổi đào tạo dưới đây từ tiếng Anh sang tiếng Tây Ban Nha. Đưa ra hai cách diễn đạt và giải thích ngắn sự khác nhau về sắc thái. Tiêu đề: Xây dựng kế hoạch dự án tốt hơn.

Lưu ý: độ chính xác còn tùy thuật ngữ, đối tượng và ngữ cảnh. Kiểm tra tên riêng, cách diễn đạt chuyên ngành và sắc thái trước khi dùng.

### 5.7. Chỉnh sửa văn bản

**Editing** (chỉnh sửa văn bản) có thể gồm kiểm tra ngữ pháp, đơn giản hóa văn bản kỹ thuật hoặc đổi giọng điệu, chẳng hạn từ trang trọng sang thân thiện hay từ chuyên môn sang phổ thông. Ví dụ, có thể yêu cầu Gemini chỉnh một bài phân tích về xe điện để người không chuyên về kỹ thuật dễ hiểu hơn. Dùng “edit” hoặc “chỉnh sửa” và mô tả cụ thể việc cần làm.

Lời nhắc mẫu:
```text
Edit the passage below for nontechnical readers. Explain specialized terms in plain language, keep the original meaning, and do not add new claims.
[Paste the passage here]
```
Bản dịch: Chỉnh sửa đoạn dưới đây cho độc giả không chuyên. Giải thích thuật ngữ chuyên môn bằng ngôn ngữ phổ thông, giữ nguyên ý nghĩa và không thêm khẳng định mới.

Lưu ý: đối chiếu bản sửa với bản gốc để phát hiện thay đổi vô tình về ý, mức độ chắc chắn hoặc giọng điệu.

### 5.8. Giải quyết vấn đề

**Problem-solving** (giải quyết vấn đề) là dùng LLM để đề xuất giải pháp, chiến lược hoặc danh sách các bước. Tình huống có thể là lập thực đơn cho sự kiện có khách với các hạn chế ăn uống, đề xuất chiến lược kinh doanh cho một startup mới, hoặc chia một vấn đề thành các bước xử lý. Ví dụ, bạn có thể nhờ Gemini đề xuất chiến lược tăng số lượng khách hàng cho một dịch vụ chỉnh sửa nội dung mới.

Lời nhắc mẫu:
```text
Suggest several practical strategies to attract customers to a new content-editing service. For each, describe the first step and a possible constraint to consider.
```
Bản dịch: Đề xuất một số chiến lược thực tế để thu hút khách hàng cho dịch vụ chỉnh sửa nội dung mới. Với mỗi chiến lược, mô tả bước đầu tiên và một hạn chế có thể cần cân nhắc.

Lưu ý: đề xuất là phương án để xem xét, không phải quyết định đã được kiểm chứng. Sau khi chọn ý tưởng phù hợp, bạn có thể yêu cầu LLM viết email chia sẻ ý tưởng đó với đồng nghiệp hoặc khách hàng.

## 6. Giải thích chi tiết

Bảy chức năng giúp bạn diễn đạt mục tiêu theo loại kết quả cần có. Tạo nội dung bắt đầu từ ý tưởng và cần sản phẩm mới; tóm tắt rút gọn nội dung đã có; phân loại gán nhãn; trích xuất lấy trường dữ liệu cụ thể; dịch đổi ngôn ngữ; chỉnh sửa cải thiện văn bản đã viết; giải quyết vấn đề đề xuất cách hành động. Đôi khi nhiệm vụ kết hợp nhiều chức năng, nhưng chia nhỏ thành các yêu cầu rõ ràng giúp dễ đánh giá từng kết quả.

Một lời nhắc tốt thường xác định động từ, đầu vào, đối tượng đọc, định dạng và ràng buộc. Không phải mục nào cũng cần thiết. Ví dụ, yêu cầu phân loại cần danh sách nhãn; yêu cầu tóm tắt cần độ dài; yêu cầu chỉnh sửa cần nói rõ điều gì được phép thay đổi. Khi muốn trích xuất, chỉ định cột và cách biểu thị thông tin không có sẽ giảm nguy cơ mô hình đoán.

> [!TIP] Chọn động từ
> Hãy bắt đầu bằng hành động chính như “create”, “summarize”, “classify”, “extract”, “translate”, “edit” hoặc “suggest”. Sau đó thêm điều kiện đầu ra cần thiết.

Kết quả có thể trôi chảy nhưng vẫn thiếu, sai hoặc lệch mục tiêu. Tóm tắt có thể làm mất sắc thái; bản dịch có thể chưa hợp văn hóa; phân loại có thể xử lý không nhất quán các đánh giá mơ hồ; chiến lược có thể không khả thi trong hoàn cảnh của bạn. Dùng đầu ra như bản nháp hoặc gợi ý, rồi đối chiếu với tài liệu, dữ kiện và yêu cầu thực tế.

> [!WARNING] Kiểm tra trước
> Nội dung do LLM tạo, tóm tắt hoặc dịch đều cần được kiểm tra trước khi dùng thật. Với thông tin trích xuất, hãy kiểm tra từng giá trị với văn bản gốc; với đề xuất, cân nhắc nguồn lực và giới hạn thực tế.

Khi làm việc với tài liệu, chỉ đưa vào thông tin phù hợp để chia sẻ với công cụ. Đặc biệt, không nhập thông tin bảo mật khi yêu cầu trích xuất. Nếu dữ liệu nhạy cảm là cần thiết cho công việc, hãy tuân theo quy định và quy trình được tổ chức của bạn cho phép.

## 7. Ví dụ minh họa

Giả sử một nhóm nhỏ chuẩn bị giới thiệu dịch vụ chỉnh sửa nội dung. Nhóm có một đoạn mô tả dịch vụ, một số nhận xét khách hàng không chứa thông tin cá nhân và cần gửi email cho cộng sự. Có thể dùng các chức năng theo từng bước:

1. **Giải quyết vấn đề:** yêu cầu đề xuất vài cách tiếp cận để thu hút khách hàng, kèm bước khởi đầu và hạn chế cần cân nhắc. Lý do: trước tiên nhóm cần các phương án.
2. **Phân loại:** yêu cầu gắn nhãn nhận xét là tích cực, tiêu cực hoặc trung lập. Lý do: nhãn giúp nhóm nhìn ra các loại phản hồi; cần rà lại nhận xét pha trộn.
3. **Trích xuất:** yêu cầu lấy các chủ đề được nhắc đến nhiều trong đoạn phản hồi và trình bày theo bảng. Lý do: bảng giúp xem thông tin có cấu trúc; phải kiểm tra với nội dung gốc.
4. **Tạo nội dung:** sau khi chọn một hướng đi, yêu cầu soạn email chia sẻ ý tưởng với cộng sự. Nêu giọng điệu, mục đích và các điểm cần có.
5. **Chỉnh sửa:** yêu cầu sửa email cho rõ ràng, thân thiện và giữ nguyên ý chính. Đối chiếu bản sửa với dự định ban đầu.

Cách làm này không có nghĩa các nhận xét tự động đại diện cho toàn bộ khách hàng hoặc đề xuất chắc chắn hiệu quả. Nhóm cần dùng hiểu biết thực tế để chọn hướng đi và kiểm tra mọi nội dung trước khi gửi.

## 8. Thực hành

Giả sử một nhóm tổ chức buổi đào tạo cho khách hàng. Nhóm có một đoạn giới thiệu dài về buổi học bằng tiếng Anh, cần bản tiếng Tây Ban Nha, muốn phân loại các phản hồi thử nghiệm theo cảm xúc, và cần email ngắn gửi đồng nghiệp để đề xuất bước tiếp theo. Soạn lời nhắc riêng cho từng nhiệm vụ, xác định đầu vào, đầu ra và một cách kiểm tra.

- [ ] Dùng động từ phù hợp cho từng nhiệm vụ.
- [ ] Nêu độ dài cho bản tóm tắt và các nhãn cho phân loại.
- [ ] Nêu ngôn ngữ đích và yêu cầu giải thích lựa chọn dịch.
- [ ] Nêu giọng điệu, người nhận và mục đích cho email.
- [ ] Viết một cách kiểm tra kết quả cho mỗi nhiệm vụ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải có thể yêu cầu tóm tắt đoạn giới thiệu trong hai câu và giữ thông tin chính; dịch tiêu đề từ tiếng Anh sang tiếng Tây Ban Nha với hai lựa chọn và giải thích sắc thái; phân loại từng phản hồi là Tích cực, Tiêu cực hoặc Trung lập trong bảng; rồi tạo email thân thiện, ngắn gọn cho đồng nghiệp, nêu đề xuất bước tiếp theo. Kiểm tra tóm tắt với đoạn gốc, nhờ người biết ngôn ngữ rà bản dịch, kiểm tra nhãn với từng phản hồi và đọc lại email để bảo đảm đúng mục đích.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tạo nội dung với chỉnh sửa** — tạo nội dung sinh sản phẩm mới; chỉnh sửa làm thay đổi văn bản đã có theo yêu cầu.
- **Nhầm tóm tắt với trích xuất** — tóm tắt nêu ý chính cô đọng; trích xuất lấy trường thông tin xác định, thường giữ dạng bảng.
- **Nhầm phân loại với giải quyết vấn đề** — phân loại gắn nhãn theo tiêu chí; giải quyết vấn đề đề xuất phương án hoặc bước hành động.
- **Nhầm dịch trôi chảy với dịch phù hợp** — câu tự nhiên chưa chắc đúng thuật ngữ, đối tượng hoặc sắc thái; cần kiểm tra theo ngữ cảnh.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích sự khác nhau giữa tóm tắt và trích xuất bằng một ví dụ công việc.
2. Viết lại một lời nhắc phân loại sao cho nêu rõ các nhãn được phép.
3. Nêu hai điều bạn sẽ kiểm tra trước khi dùng một bản dịch do LLM đề xuất.
4. Mô tả cách kết hợp giải quyết vấn đề với tạo nội dung trong một nhiệm vụ thực tế.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn cần một dàn ý về trực quan hóa dữ liệu dành cho nhà phân tích kinh doanh mới vào nghề. Chức năng nào phù hợp nhất?

A. Trích xuất  
B. Tạo nội dung  
C. Dịch  
D. Phân loại  

**Đáp án:** B. **Giải thích:** Tạo nội dung phù hợp để soạn dàn ý mới; các lựa chọn còn lại xử lý thông tin theo mục tiêu khác.

### Câu 2

Bạn muốn một đoạn về chiến lược quản lý dự án được cô đọng thành một câu. Lời nhắc nào nêu rõ nhiệm vụ và độ dài?

A. “Classify the paragraph.”  
B. “Edit the paragraph.”  
C. “Translate the paragraph.”  
D. “Summarize the paragraph in one sentence.”  

**Đáp án:** D. **Giải thích:** Summarize yêu cầu tóm tắt và “in one sentence” nêu độ dài; các phương án khác không yêu cầu rút gọn.

### Câu 3

Giả sử một nhóm muốn xếp đánh giá về thiết kế trang web vào ba nhãn Tích cực, Tiêu cực hoặc Trung lập. Nên chọn yêu cầu nào?

A. “Classify each review as Positive, Negative, or Neutral.”  
B. “Translate each review into Spanish.”  
C. “Create a new website article.”  
D. “Extract every sentence into a paragraph.”  

**Đáp án:** A. **Giải thích:** Đây là nhiệm vụ phân loại và đã nêu ba nhãn; các lựa chọn khác không gắn nhãn cảm xúc.

### Câu 4

Giả sử báo cáo không bảo mật có nhắc nhiều thành phố và doanh thu. Bạn cần đưa hai loại thông tin đó vào bảng. Chức năng nào phù hợp nhất?

A. Chỉnh sửa  
B. Dịch  
C. Trích xuất  
D. Giải quyết vấn đề  

**Đáp án:** C. **Giải thích:** Trích xuất lấy trường dữ liệu cụ thể từ văn bản và có thể trình bày thành bảng.

### Câu 5

Đúng hay sai: Nếu LLM tạo ra một bản dịch trôi chảy, bạn không cần kiểm tra sắc thái hoặc thuật ngữ trước khi sử dụng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bản dịch trôi chảy vẫn có thể sai thuật ngữ hoặc không hợp ngữ cảnh, nên cần kiểm tra.

### Câu 6

Giả sử bạn muốn biến một bài phân tích về xe điện thành văn bản dễ hiểu với người không chuyên. Hãy nêu hai điều cần ghi rõ trong lời nhắc.

**Đáp án:** Có thể yêu cầu giải thích thuật ngữ kỹ thuật bằng ngôn ngữ phổ thông và giữ nguyên ý chính của bài. Sau đó cần đối chiếu bản sửa với bản gốc để phát hiện thay đổi ngoài ý muốn.

### Câu 7

Bạn cần đề xuất cách thu hút khách hàng cho một dịch vụ chỉnh sửa nội dung mới. Sau khi chọn một ý tưởng, bạn muốn gửi cho cộng sự. Trình tự chức năng nào hợp lý?

A. Dịch, rồi phân loại  
B. Trích xuất, rồi tóm tắt  
C. Chỉnh sửa, rồi dịch  
D. Giải quyết vấn đề, rồi tạo nội dung email  

**Đáp án:** D. **Giải thích:** Trước hết yêu cầu đề xuất chiến lược; sau khi chọn ý tưởng, dùng chức năng tạo nội dung để soạn email chia sẻ.

### Câu 8

Bạn đang soạn lời nhắc cho LLM để thực hiện các nhiệm vụ thường gặp trong công việc. Những hướng dẫn nào giúp làm rõ yêu cầu hoặc hỗ trợ kiểm tra kết quả? (chọn nhiều)

A. Khi tóm tắt, nêu độ dài mong muốn.  
B. Khi phân loại, chỉ định các nhãn được phép.  
C. Khi dịch, bỏ qua ngữ cảnh vì câu trôi chảy luôn phù hợp.  
D. Khi trích xuất, đối chiếu thông tin trong bảng với văn bản gốc.  

**Đáp án:** A, B, D. **Giải thích:** Độ dài làm rõ yêu cầu tóm tắt, nhãn xác định tiêu chí phân loại, và đối chiếu giúp kiểm tra trích xuất. C sai vì bản dịch trôi chảy vẫn có thể không phù hợp ngữ cảnh.

## 12. Tóm tắt kiến thức

- Bảy chức năng gồm tạo nội dung, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề.
- Động từ mở đầu giúp mô hình nhận diện việc cần làm; thêm độ dài, nhãn, ngôn ngữ hoặc giọng điệu khi cần.
- Tóm tắt rút ý chính, còn trích xuất lấy thông tin xác định từ văn bản.
- Có thể kết hợp nhiều chức năng theo từng bước, như đề xuất ý tưởng rồi soạn email.
- Luôn kiểm tra kết quả trước khi sử dụng; không đưa thông tin bảo mật vào LLM.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google AI Essentials (Coursera).
- Khái niệm nên tra cứu thêm: content creation, summarization, classification, information extraction, translation, editing, problem-solving.

## 14. Bài học tiếp theo

Tiếp tục với [Quy trình lặp trong prompt engineering](./04-quy-trinh-lap-trong-prompt-engineering.md) để học cách đánh giá kết quả, điều chỉnh lời nhắc và cải thiện đầu ra qua nhiều lượt.
