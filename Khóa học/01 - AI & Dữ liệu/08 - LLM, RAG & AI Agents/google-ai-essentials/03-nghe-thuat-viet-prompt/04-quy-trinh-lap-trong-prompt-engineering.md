---
id: "gai-ess--15"
title: "Quy trình lặp trong prompt engineering"
description: "Vận dụng quy trình lặp để đánh giá và cải thiện lời nhắc cho đến khi phản hồi phù hợp mục tiêu."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "prompt-engineering", "quy-trinh-lap"]
objectives:
  - "Giải thích quy trình lặp và năm bước áp dụng trong prompt engineering."
  - "Phân tích những điểm chưa phù hợp trong phản hồi của AI."
  - "Vận dụng ngữ cảnh, cách diễn đạt và tiêu chí đánh giá để cải thiện prompt."
  - "Nhận diện ảnh hưởng của mô hình và hội thoại trước đó đến kết quả."
prerequisites:
  - "Bảy chức năng của LLM: tạo, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề"
assessment: true
---

# Quy trình lặp trong prompt engineering
> [!SUMMARY] Tóm tắt nhanh
> Prompt hiếm khi đạt kết quả mong muốn ngay lần đầu. Bằng cách kiểm tra phản hồi, xác định điểm cần sửa và thử lại có mục tiêu, bạn cải thiện được cả lời nhắc lẫn chất lượng công việc.

## 1. Tổng quan
Một lời nhắc là điểm khởi đầu để trao đổi với mô hình ngôn ngữ lớn, nhưng không đảm bảo rằng kết quả đầu tiên đã đúng định dạng, đầy đủ hay phù hợp với mục tiêu. Quy trình lặp giúp bạn biến một yêu cầu ban đầu thành kết quả hữu ích qua các vòng đánh giá và điều chỉnh. Cách làm này quen thuộc trong thiết kế sản phẩm và soạn thảo tài liệu, đồng thời rất phù hợp với prompt engineering. Bài này nối tiếp phần về các chức năng của LLM, tập trung vào cách cải thiện tương tác thay vì giới thiệu thêm một chức năng mới.

## 2. Mục tiêu học tập
- [ ] Giải thích quy trình lặp và năm bước áp dụng trong prompt engineering.
- [ ] Phân tích những điểm chưa phù hợp trong phản hồi của AI.
- [ ] Vận dụng ngữ cảnh, cách diễn đạt và tiêu chí đánh giá để cải thiện prompt.
- [ ] Nhận diện ảnh hưởng của mô hình và hội thoại trước đó đến kết quả.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ lại [Bảy chức năng của LLM: tạo, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề](./03-bay-chuc-nang-cua-llm.md). LLM là mô hình tạo hoặc xử lý ngôn ngữ; prompt là lời nhắc, tức yêu cầu và thông tin bạn cung cấp để định hướng phản hồi. Kết quả cần được xem xét theo mục tiêu công việc, không chỉ theo việc câu chữ nghe có vẻ trôi chảy.

## 4. Thử đoán trước
1. Nếu phản hồi đúng chủ đề nhưng khó tra cứu, bạn nên sửa điều gì trong prompt?
2. Vì sao cùng một prompt có thể cho kết quả khác khi dùng với hai mô hình khác nhau?
3. Khi nào bắt đầu cuộc trò chuyện mới có thể hữu ích?

## 5. Kiến thức cốt lõi

### 5.1. Quy trình lặp là gì?
**Iterative process** (quy trình lặp) là phương pháp cải tiến liên tục một sản phẩm hoặc nhiệm vụ qua nhiều phiên bản. Bạn tạo bản đầu, đánh giá, điều chỉnh rồi lặp lại cho đến khi đạt kết quả mong muốn. “Đạt” không có nghĩa là hoàn hảo trong mọi hoàn cảnh; đó là mức đáp ứng đủ các tiêu chí công việc đã đặt ra.

Quy trình này được dùng trong thiết kế và phát triển sản phẩm như trang web, ứng dụng, bài thuyết trình; trong soạn thảo báo cáo, đề xuất, nghiên cứu; và trong prompt engineering để tối ưu hóa lời nhắc cho AI.

### 5.2. Vòng lặp trong prompt engineering
**Prompt engineering** (kỹ thuật thiết kế lời nhắc) thường là quá trình thử và cải thiện, vì prompt đầu tiên không phải lúc nào cũng cho kết quả tốt. Năm bước chính là viết prompt ban đầu, đánh giá phản hồi, phân tích điểm chưa phù hợp, điều chỉnh prompt và tiếp tục thử nghiệm.

```mermaid
flowchart TD
    A["Viết prompt ban đầu"] --> B["Đánh giá phản hồi"]
    B --> C["Phân tích điểm chưa phù hợp"]
    C --> D["Điều chỉnh prompt"]
    D --> E["Đạt mục tiêu chưa?"]
    E -->|"Chưa"| B
    E -->|"Đạt"| F["Dùng kết quả sau khi kiểm tra"]
```

Trước khi thử lại, xác định cụ thể điều gì chưa ổn. Nếu đầu ra thiếu cột, hãy yêu cầu cột đó; nếu nội dung lạc đề, hãy làm rõ nhiệm vụ hoặc phạm vi. Một thay đổi có mục đích giúp bạn hiểu yếu tố nào cải thiện kết quả.

### 5.3. Điều gì ảnh hưởng đến phản hồi?
Các mô hình LLM có thể được huấn luyện trên những tập dữ liệu khác nhau. Vì thế, cùng một prompt có thể tạo ra câu trả lời khác nhau giữa các mô hình; prompt phù hợp với mô hình này chưa chắc đã cho kết quả tương tự ở mô hình khác. Hãy thử nghiệm và tối ưu lời nhắc cho mô hình cụ thể bạn đang dùng.

Đầu ra cũng có những hạn chế cần tính đến. Nó có thể không chính xác, thiên vị, không đầy đủ, không liên quan hoặc không nhất quán. Dùng cùng một prompt nhiều lần vẫn có thể nhận phản hồi khác nhau, nên hãy kiểm tra kết quả trước khi sử dụng.

### 5.4. Chẩn đoán vấn đề để sửa đúng chỗ
| Vấn đề của đầu ra | Dấu hiệu | Cách sửa lời nhắc |
|---|---|---|
| Không chính xác | Có chi tiết cần xác minh hoặc mâu thuẫn | Kiểm tra thông tin bằng nguồn đáng tin cậy; yêu cầu nêu rõ phần chưa chắc chắn nếu thích hợp |
| Thiên vị | Mô tả hoặc đề xuất nghiêng về một nhóm hay góc nhìn | Đánh giá tiêu chí và cách diễn đạt; yêu cầu xem xét nhiều góc nhìn liên quan |
| Không đầy đủ | Thiếu trường thông tin hoặc nội dung cần cho quyết định | Bổ sung chi tiết nền và liệt kê những phần cần có |
| Không liên quan | Phản hồi đi chệch câu hỏi hoặc mục tiêu | Nêu rõ nhiệm vụ, đối tượng, phạm vi và điều cần tránh |
| Không nhất quán | Cùng yêu cầu nhưng phản hồi thay đổi đáng kể | Kiểm tra nhiều lần, làm rõ tiêu chí và xác minh trước khi dùng |

### 5.5. Ba cách cải thiện
Thứ nhất, bổ sung ngữ cảnh nếu AI thiếu thông tin nền. Thứ hai, thử cách diễn đạt khác vì từ ngữ và cấu trúc câu có thể ảnh hưởng đến phản hồi. Thứ ba, kiểm tra đầu ra và điều chỉnh dựa trên ba câu hỏi: nội dung có chính xác không, có đủ thông tin không, và có phù hợp mục tiêu ban đầu không? Nếu chưa, hãy tiếp tục vòng lặp.

## 6. Giải thích chi tiết
Đánh giá tốt bắt đầu từ tiêu chí rõ ràng. Trước khi gửi prompt, hãy tự xác định bạn cần thông tin gì, dùng cho ai, trình bày ra sao và thiếu sót nào sẽ khiến kết quả khó dùng. Khi xem phản hồi, so sánh với từng tiêu chí này thay vì chỉ hỏi “có vẻ ổn không?”.

Hãy sửa phần có liên quan trực tiếp đến vấn đề. Thiếu bối cảnh thì thêm bối cảnh; nội dung quá rộng thì thu hẹp phạm vi; khó đọc thì chỉ định định dạng. Nếu thay đổi đồng thời nhiều yếu tố, bạn khó biết điều gì đã giúp ích. Sau mỗi vòng, đọc lại đầu ra và kiểm tra xem yêu cầu mới có được đáp ứng không.

> [!TIP] Sửa có mục tiêu
> Ghi lại một điểm chưa phù hợp rồi sửa đúng điểm đó. Ví dụ, nếu danh sách khó tra cứu, trước tiên hãy yêu cầu định dạng bảng thay vì viết lại toàn bộ yêu cầu.

> [!WARNING] Xác minh thông tin
> Một bảng đẹp hoặc câu trả lời tự tin không chứng minh nội dung chính xác. Đối với sự kiện, tên riêng và thông tin dùng để ra quyết định, hãy kiểm tra bằng nguồn đáng tin cậy.

> [!NOTE] Ngữ cảnh hội thoại
> Các prompt trước trong cùng cuộc trò chuyện có thể ảnh hưởng đến cách AI hiểu prompt mới. Nếu ngữ cảnh cũ làm trao đổi trở nên rối hoặc kéo phản hồi theo hướng không mong muốn, hãy cân nhắc bắt đầu cuộc trò chuyện mới và cung cấp lại thông tin cần thiết.

Không phải lúc nào cũng cần tiếp tục chỉnh prompt. Nếu kết quả đáp ứng tiêu chí và đã được kiểm tra phù hợp với mức rủi ro của công việc, bạn có thể dừng. Với nội dung quan trọng, việc xác minh độc lập vẫn cần thiết dù prompt đã được tinh chỉnh nhiều vòng.

## 7. Ví dụ minh họa
Theo tài liệu khóa học của Google, tình huống là một điều phối viên nhân sự tại công ty sản xuất video cần tìm các trường đại học ở bang Pennsylvania có chương trình đào tạo hoạt hình để xây dựng chương trình thực tập. Các bước dưới đây minh họa cách đầu ra được cải thiện về cấu trúc; không xác nhận tên trường hay thông tin AI có thể cung cấp.

**Bước 1: Viết prompt ban đầu.**

Lời nhắc mẫu:
```text
Help me find colleges with animation programs in Pennsylvania.
```
Bản dịch: Hãy giúp tôi tìm các trường đại học có chương trình đào tạo về hoạt hình ở Pennsylvania.

**Lý do:** Prompt nêu nhiệm vụ và địa điểm, tạo điểm xuất phát cho việc tìm kiếm. Phản hồi có thể là một danh sách, nhưng cách trình bày chưa chắc dễ tra cứu.

**Bước 2: Đánh giá phản hồi.** Trong ví dụ của khóa học, danh sách ban đầu chưa có định dạng rõ ràng. Vấn đề được xác định là cách trình bày, không phải cứ thế kết luận về độ chính xác của danh sách.

**Bước 3: Yêu cầu định dạng dễ xem.**

Lời nhắc mẫu:
```text
Show these options as a table.
```
Bản dịch: Hãy hiển thị các tùy chọn này dưới dạng bảng.

**Lý do:** Bảng có thể giúp so sánh các mục theo hàng và cột. Sau đó cần đánh giá xem bảng còn thiếu thông tin nào.

**Bước 4: Thêm trường cần thiết.** Trong tình huống này, bảng vẫn thiếu phân loại trường công lập hay tư thục.

Lời nhắc mẫu:
```text
Can you add a column showing whether they're public or private?
```
Bản dịch: Bạn có thể thêm một cột cho biết trường là công lập hay tư thục không?

**Lý do:** Yêu cầu chỉ rõ thay đổi về cấu trúc. AI có thể cập nhật bảng, nhưng bạn vẫn cần kiểm tra nội dung từng dòng trước khi chia sẻ hoặc sử dụng.

**Bước 5: Chia sẻ để nhóm theo dõi.** Khi đã rà soát dữ liệu, điều phối viên có thể xuất kết quả ra Google Sheets để nhóm cùng theo dõi và phân tích. Việc chuyển sang bảng tính hỗ trợ cộng tác; nó không thay thế việc xác minh thông tin.

## 8. Thực hành
Giả sử bạn phụ trách tuyển dụng cho một nhóm thiết kế. Bạn cần dùng AI để lập danh sách các loại tài liệu ứng viên nên gửi, nhưng phản hồi đầu tiên là một đoạn văn dài, thiếu tiêu chí sắp xếp và có một số gợi ý không liên quan đến mục tiêu. Hãy tự viết prompt ban đầu và ít nhất hai prompt điều chỉnh. Nêu cách bạn kiểm tra kết quả trước khi chia sẻ.

- [ ] Prompt ban đầu nêu rõ nhiệm vụ và người đọc dự kiến.
- [ ] Tôi xác định được ít nhất hai điểm chưa phù hợp trong phản hồi.
- [ ] Mỗi prompt điều chỉnh gắn với một vấn đề cụ thể.
- [ ] Tôi nêu cách kiểm tra độ chính xác, tính đầy đủ và độ phù hợp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một hướng làm hợp lý là bắt đầu bằng yêu cầu lập danh sách tài liệu ứng viên cần gửi, kèm mục đích của danh sách. Nếu kết quả là đoạn văn dài, hãy yêu cầu trình bày thành bảng với cột “Tài liệu” và “Mục đích”. Nếu xuất hiện gợi ý ngoài phạm vi, hãy làm rõ chỉ tập trung vào tài liệu phục vụ ứng tuyển cho nhóm thiết kế. Cuối cùng, kiểm tra các mục có phù hợp quy trình tuyển dụng thực tế của tổ chức không, bổ sung phần thiếu và loại bỏ gợi ý không liên quan trước khi chia sẻ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm lặp lại với gửi đi gửi lại cùng prompt** — mỗi vòng nên có đánh giá và điều chỉnh dựa trên điểm chưa phù hợp.
- **Nhầm trình bày rõ với thông tin chính xác** — bảng giúp dễ đọc, nhưng từng dữ kiện vẫn cần xác minh.
- **Nhầm thêm thật nhiều chi tiết với thêm đúng ngữ cảnh** — chỉ bổ sung thông tin giúp mô hình hiểu mục tiêu hoặc tiêu chí.
- **Nhầm khác biệt giữa các phản hồi là prompt luôn sai** — mô hình khác nhau và lần chạy khác nhau có thể cho kết quả khác; hãy kiểm tra và tối ưu cho tình huống đang dùng.

## 10. Giải thích bằng lời của bạn
1. Quy trình lặp là gì, và khi nào bạn nên dừng?
2. Hãy nêu năm bước của quy trình lặp trong prompt engineering.
3. Chọn một vấn đề trong đầu ra và giải thích cách bạn sẽ điều chỉnh prompt.
4. Vì sao prompt trước đó và mô hình đang dùng có thể ảnh hưởng đến phản hồi?

## 11. Câu hỏi ôn tập

### Câu 1

Quy trình lặp được hiểu đúng nhất là gì?

A. Hoàn thành nhiệm vụ trong một lần thử duy nhất  
B. Cải tiến liên tục qua các phiên bản bằng cách đánh giá và điều chỉnh  
C. Chỉ thay đổi định dạng sau khi đã hoàn tất nội dung  
D. Gửi cùng một prompt nhiều lần mà không xem phản hồi  

**Đáp án:** B. **Giải thích:** Quy trình lặp gồm tạo phiên bản, đánh giá và cải thiện; A bỏ qua các vòng sửa, C chỉ nêu một loại thay đổi, D không có phân tích hay điều chỉnh.

### Câu 2

Sau khi nhận phản hồi từ AI, bước nào giúp xác định cần sửa phần nào của prompt?

A. Chia sẻ ngay kết quả với nhóm  
B. Mở một công cụ khác  
C. Phân tích điểm chưa phù hợp so với mục tiêu  
D. Lặp lại nguyên prompt mà không đánh giá  

**Đáp án:** C. **Giải thích:** Phân tích khoảng cách giữa phản hồi và mục tiêu cho biết cần sửa gì; các phương án khác không chẩn đoán vấn đề.

### Câu 3

Cùng một prompt có thể cho câu trả lời khác nhau giữa các mô hình LLM vì lý do nào?

A. Các mô hình có thể được huấn luyện trên những tập dữ liệu khác nhau  
B. Prompt tự đổi ngôn ngữ sau mỗi lần gửi  
C. Mọi mô hình đều dùng chung một tập dữ liệu  
D. Định dạng câu trả lời luôn do người dùng chọn sẵn  

**Đáp án:** A. **Giải thích:** Khác biệt về dữ liệu huấn luyện là một yếu tố ảnh hưởng; B, C và D không phản ánh lý do này.

### Câu 4

Giả sử một nhân sự nhận danh sách thông tin hữu ích nhưng thiếu cột phân loại công lập hay tư thục. Cách xử lý nào phù hợp nhất? (chọn nhiều)

A. Yêu cầu thêm cột phân loại cần thiết  
B. Cho rằng toàn bộ danh sách chắc chắn sai  
C. Kiểm tra thông tin sau khi bảng được cập nhật  
D. Chia sẻ ngay mà không xem lại  

**Đáp án:** A, C. **Giải thích:** A sửa đúng thiếu sót về cấu trúc, còn C vẫn cần thiết để xác minh; B kết luận quá mức, D bỏ qua bước kiểm tra.

### Câu 5

Đúng hay sai: Nếu phản hồi được trình bày thành bảng, thông tin trong đó đã được xác minh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Định dạng bảng chỉ làm thông tin dễ xem hơn, không chứng minh tính chính xác; vẫn cần đối chiếu dữ kiện.

### Câu 6

Giả sử một nhân viên dùng cùng prompt nhiều lần và nhận kết quả không nhất quán. Nên làm gì?

A. Chọn ngẫu nhiên một kết quả và dùng ngay  
B. Giả định kết quả nào dài hơn thì đúng hơn  
C. Bỏ qua mục tiêu ban đầu  
D. Kiểm tra các phản hồi, làm rõ tiêu chí và xác minh thông tin cần dùng  

**Đáp án:** D. **Giải thích:** Khi đầu ra không nhất quán, cần đánh giá phản hồi, làm rõ yêu cầu và xác minh; độ dài hoặc lựa chọn ngẫu nhiên không đảm bảo đúng.

### Câu 7

Nêu ba câu hỏi giúp đánh giá phản hồi AI trước khi điều chỉnh prompt.

**Đáp án:** Hãy hỏi nội dung có chính xác không, có đầy đủ thông tin không và có phù hợp với mục tiêu ban đầu không. Nếu có câu trả lời “không”, hãy xác định điểm thiếu rồi điều chỉnh prompt tương ứng.

## 12. Tóm tắt kiến thức
- Quy trình lặp cải tiến nhiệm vụ qua nhiều phiên bản: tạo, đánh giá, điều chỉnh và lặp lại đến khi đạt tiêu chí.
- Prompt engineering thường cần nhiều vòng vì kết quả đầu tiên có thể chưa phù hợp.
- Mô hình khác nhau, hạn chế của LLM và ngữ cảnh hội thoại đều có thể ảnh hưởng đến đầu ra.
- Bổ sung ngữ cảnh, thử cách diễn đạt khác và kiểm tra độ chính xác, đầy đủ, phù hợp là các cách cải thiện.
- Định dạng dễ đọc không thay thế việc xác minh thông tin trước khi sử dụng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google AI Essentials (Coursera).
- Khái niệm nên tra cứu thêm: iterative process, prompt engineering, LLM, xác minh thông tin.

## 14. Bài học tiếp theo
Học tiếp [Zero-shot, one-shot và few-shot prompting](./05-zero-shot-one-shot-few-shot.md) để tìm hiểu cách ví dụ trong prompt có thể định hướng phản hồi của mô hình.
