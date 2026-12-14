---
id: "gai-ess--12"
title: "Mô hình ngôn ngữ lớn và kỹ thuật tạo lời nhắc"
description: "Giải thích cách mô hình ngôn ngữ lớn tạo phản hồi và vận dụng các nguyên tắc nền tảng để viết, cải thiện lời nhắc trong công việc."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "llm", "prompt-engineering"]
objectives:
  - "Giải thích prompt và kỹ thuật tạo lời nhắc cùng vai trò của chúng trong công việc."
  - "Mô tả cách mô hình ngôn ngữ lớn tạo phản hồi và nêu các giới hạn cần lưu ý."
  - "So sánh ba nguyên tắc viết lời nhắc hiệu quả và nhận biết khi áp dụng từng nguyên tắc."
  - "Vận dụng cách viết, lặp lại và kiểm tra lời nhắc trong một tình huống công việc."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# Mô hình ngôn ngữ lớn và kỹ thuật tạo lời nhắc
> [!SUMMARY] Tóm tắt nhanh
> Mô hình ngôn ngữ lớn tạo phản hồi dựa trên các mẫu học được từ lượng văn bản lớn, nhưng kết quả vẫn cần người kiểm tra. Viết lời nhắc rõ ràng, có ví dụ phù hợp và cải thiện qua từng lượt giúp AI hiểu nhiệm vụ tốt hơn, tiết kiệm công sức trong công việc.

## 1. Tổng quan
Trong giao tiếp, cách bạn diễn đạt ảnh hưởng đến cách người khác hiểu ý và phản hồi. Khi làm việc với AI tạo sinh cũng vậy: lời nhắc (prompt) là chỉ dẫn đầu vào, và cách viết có thể ảnh hưởng trực tiếp đến chất lượng kết quả. Bài này giới thiệu mô hình ngôn ngữ lớn, cách mô hình tạo phản hồi và ba nguyên tắc nền tảng để viết lời nhắc. Các chủ đề này mở đầu Module 3; những bài tiếp theo sẽ đi sâu hơn vào từng kỹ thuật và cách kết hợp chúng.

## 2. Mục tiêu học tập
- [ ] Giải thích prompt và kỹ thuật tạo lời nhắc cùng vai trò của chúng trong công việc.
- [ ] Mô tả cách mô hình ngôn ngữ lớn tạo phản hồi và nêu các giới hạn cần lưu ý.
- [ ] So sánh ba nguyên tắc viết lời nhắc hiệu quả và nhận biết khi áp dụng từng nguyên tắc.
- [ ] Vận dụng cách viết, lặp lại và kiểm tra lời nhắc trong một tình huống công việc.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-tang-nang-suat-voi-ai-tao-sinh/07-on-tap-module-2.md). Hai ý hữu ích là AI tạo sinh có thể tạo nội dung theo yêu cầu, và con người cần đánh giá kết quả trước khi sử dụng. Không cần kiến thức lập trình hay toán để áp dụng các kỹ thuật trong bài này.

## 4. Thử đoán trước
1. Nếu hai người yêu cầu cùng một việc nhưng dùng cách diễn đạt khác nhau, kết quả AI có thể khác không? Vì sao?
2. Một lời nhắc chỉ viết “Viết mô tả sản phẩm” còn thiếu những loại thông tin nào?
3. Vì sao cần xem lại một câu trả lời nghe có vẻ trôi chảy trước khi chia sẻ?

## 5. Kiến thức cốt lõi

### 5.1. Prompt và kỹ thuật tạo lời nhắc
**Prompt** (lời nhắc) là đoạn văn bản đầu vào hướng dẫn AI tạo ra kết quả mong muốn. **Prompt engineering** (kỹ thuật tạo lời nhắc) là việc thiết kế và điều chỉnh lời nhắc để giúp AI tạo kết quả phù hợp với nhu cầu. Đây không phải là cách bảo đảm AI luôn trả lời đúng; đó là cách làm rõ nhiệm vụ để tăng khả năng nhận được đầu ra hữu ích.

Ngôn ngữ có vai trò trong giao tiếp giữa người với người: ta dùng lời nói để xây dựng mối quan hệ, bày tỏ quan điểm, giải thích ý tưởng và khuyến khích người khác phản hồi theo cách phù hợp. Khi viết cho AI, ta cũng diễn đạt bằng ngôn ngữ, nhưng trọng tâm thường là đặt câu hỏi hoặc nêu yêu cầu để AI cung cấp thông tin, cách trình bày hay nội dung sát với mục đích hơn.

### 5.2. LLM tạo phản hồi như thế nào
**Large language model (LLM)** (mô hình ngôn ngữ lớn) là mô hình AI được huấn luyện trên lượng văn bản rất lớn. Trong quá trình đó, mô hình học các mẫu ngôn ngữ và vốn từ vựng. Dữ liệu huấn luyện có thể gồm sách, báo, trang web và các loại văn bản khác. Khi nhận prompt, LLM dựa vào những mẫu đã học để tạo phản hồi phù hợp với ngữ cảnh đầu vào.

Chất lượng dữ liệu huấn luyện có ảnh hưởng đến hiệu suất của mô hình: dữ liệu chất lượng cao có thể hỗ trợ kết quả tốt hơn. Tuy nhiên, điều đó không khiến mọi câu trả lời đều chính xác, khách quan hay phù hợp với hoàn cảnh cụ thể. Mô hình có thể phản ánh thiên kiến trong dữ liệu và tạo thông tin sai lệch, đôi khi được gọi là “ảo giác” AI.

### 5.3. Ba nguyên tắc nền tảng
| Nguyên tắc | Ý nghĩa | Ví dụ ngắn |
|---|---|---|
| Rõ ràng và cụ thể | Nêu nhiệm vụ, bối cảnh, chi tiết liên quan và định dạng mong muốn. | Yêu cầu tóm tắt phản hồi khách hàng thành ba chủ đề, dành cho nhóm chăm sóc khách hàng. |
| Lặp lại và cải thiện | Xem kết quả, tìm điểm cần sửa, chỉnh lời nhắc rồi thử lại. | Thêm yêu cầu dùng giọng điệu trung tính nếu bản nháp quá quảng bá. |
| Few-shot prompting | Cung cấp một vài ví dụ để mô hình nhận biết kiểu đầu ra hoặc cách làm mong muốn. | Đưa hai mô tả sản phẩm mẫu rồi yêu cầu viết mô tả thứ ba theo phong cách tương tự. |
</table>

Các nguyên tắc này bổ trợ nhau. Bối cảnh và định dạng giúp xác định đích đến; ví dụ minh họa làm rõ mẫu mong muốn; việc lặp lại giúp điều chỉnh khi kết quả đầu tiên chưa đạt. Các bài tiếp theo trong module sẽ phát triển những chủ đề này thành kỹ năng riêng.

### 5.4. Vì sao lời nhắc tốt có ích trong công việc
Lời nhắc mơ hồ dễ dẫn đến kết quả không phù hợp vì AI chưa biết bạn cần nội dung cho ai, dùng vào việc gì hoặc trình bày theo dạng nào. Lời nhắc có đủ thông tin giúp mô hình hiểu đúng nhu cầu hơn. Nhờ giảm số lượt chỉnh sửa và phần việc phải làm thủ công, cách viết rõ ràng có thể tiết kiệm thời gian.

Trong doanh nghiệp, lời nhắc được chuẩn bị tốt có thể cải thiện chất lượng phản hồi, hỗ trợ quá trình ra quyết định và khơi gợi ý tưởng cho nội dung. Đây là hỗ trợ cho công việc của con người: người dùng vẫn cần kiểm tra thông tin và chịu trách nhiệm với quyết định hoặc nội dung được đưa vào sử dụng.

### 5.5. Từ dữ liệu đến kết quả cần kiểm tra

```mermaid
flowchart LR
A["Dữ liệu huấn luyện"] --> B["LLM"]
B --> C["Phản hồi"]
C --> D["Người kiểm tra"]
```

Sơ đồ khái quát việc mô hình dựa trên dữ liệu đã học để tạo phản hồi, sau đó người dùng đánh giá đầu ra. Người kiểm tra cần xem xét tính chính xác, khách quan và phù hợp với mục tiêu cũng như đối tượng sử dụng.

## 6. Giải thích chi tiết

### Diễn đạt là một phần của nhiệm vụ
Hãy hình dung bạn nhờ đồng nghiệp “chuẩn bị nội dung”. Người đó có thể cần biết nội dung để làm gì, gửi cho ai, dài bao nhiêu và cần hoàn thành khi nào. Với AI, bối cảnh cũng giúp thu hẹp những cách hiểu khác nhau. Nếu cần một bản tóm tắt cho quản lý, hãy nói rõ đây là bản tóm tắt, đối tượng đọc là ai, cần giữ lại thông tin gì và muốn nhận kết quả theo định dạng nào.

Việc thêm chi tiết không có nghĩa là phải viết thật dài. Hãy chọn những thông tin tác động đến đầu ra. Yêu cầu không liên quan có thể gây nhiễu; thông tin thiết yếu bị bỏ qua thì khiến AI phải suy đoán. Cách diễn đạt có ảnh hưởng lớn đến kết quả, nhưng bản thân prompt không thay thế việc kiểm chứng.

> [!TIP] Mẹo
> Trước khi gửi lời nhắc, thử tự trả lời: AI cần làm việc gì, dựa trên bối cảnh nào, tạo đầu ra cho ai và trình bày ra sao? Nếu một phần quan trọng chưa rõ, hãy bổ sung phần đó.

### Lặp lại là một quy trình có mục tiêu
Lượt phản hồi đầu tiên có thể hữu ích nhưng chưa đúng trọng tâm. Thay vì chỉ yêu cầu “làm tốt hơn”, hãy xác định điều gì đang thiếu: có thể đầu ra quá dài, thiếu một nhóm đối tượng, dùng giọng điệu chưa phù hợp hoặc chưa theo định dạng mong muốn. Sau đó sửa lời nhắc tập trung vào vấn đề ấy và xem kết quả mới có cải thiện không.

Quy trình này gồm bốn bước: xem phản hồi, xác định điểm cần cải thiện, chỉnh lời nhắc và thử lại. Mỗi lượt sửa nên giúp bạn hiểu rõ hơn mối quan hệ giữa chỉ dẫn và kết quả. Nếu thông tin thực tế là trọng tâm, việc viết lại prompt không tự xác minh được thông tin; cần kiểm tra bằng tài liệu đáng tin cậy hoặc người có chuyên môn phù hợp.

### Ví dụ cung cấp mẫu
**Few-shot prompting** (tạo lời nhắc bằng một vài ví dụ) là cách đưa mẫu đầu vào để LLM nhận ra dạng kết quả mong muốn. Cách này có ích khi bạn muốn đầu ra giữ một phong cách, cấu trúc hoặc cách phân loại nhất quán. Ví dụ cần liên quan đến nhiệm vụ và thể hiện đúng đặc điểm bạn muốn mô hình lặp lại.

Giả sử nhóm bán hàng cần mô tả ngắn các sản phẩm theo cùng một phong cách. Bạn đưa hai mô tả mẫu đã có, rồi yêu cầu mô tả cho sản phẩm thứ ba. Các ví dụ cho AI thấy độ dài, giọng văn và loại thông tin cần nêu. Nhưng nếu mẫu sai, thiếu nhất quán hoặc không phù hợp với sản phẩm mới, kết quả bắt chước cũng có thể không phù hợp. Hãy kiểm tra cả mẫu lẫn đầu ra.

> [!WARNING] Cảnh báo
> LLM có thể tạo câu trả lời nghe hợp lý nhưng chứa thông tin sai lệch hoặc thiên kiến từ dữ liệu huấn luyện. Đừng coi sự trôi chảy là bằng chứng về độ chính xác; hãy kiểm tra tính chính xác, khách quan và phù hợp trước khi sử dụng.

### Vai trò của người dùng
LLM là công cụ cần sự hướng dẫn của con người. Người dùng xác định mục tiêu, cung cấp bối cảnh, chọn ví dụ, đánh giá phản hồi và quyết định cách sử dụng. Trong việc có tác động đến khách hàng, đồng nghiệp hoặc quyết định kinh doanh, hãy kiểm tra thông tin và xem đầu ra có phù hợp với người nhận hay không.

> [!NOTE] Ghi chú
> Prompt giúp diễn đạt yêu cầu, không thể loại bỏ mọi thiên kiến hoặc bảo đảm sự thật. Kết quả cần được đánh giá trong hoàn cảnh cụ thể.

## 7. Ví dụ minh họa
Giả sử một cửa hàng giả định muốn soạn mô tả cho một sản phẩm mới theo phong cách ngắn gọn, thân thiện. Nhân viên thử lời nhắc “Viết mô tả sản phẩm”, nhưng phản hồi có thể quá chung chung vì thiếu đối tượng, chi tiết sản phẩm và định dạng. Có thể làm rõ theo các bước sau:

1. **Xác định đầu ra.** Nhân viên cần một đoạn mô tả ngắn để giới thiệu sản phẩm cho khách hàng. Việc xác định đầu ra giúp lời nhắc hướng tới một công việc cụ thể.
2. **Bổ sung bối cảnh và chi tiết.** Nhân viên nêu tên sản phẩm, đặc điểm đã được xác nhận, đối tượng khách hàng và giọng điệu thân thiện. Thông tin thực tế chỉ nên dùng khi đã có căn cứ.
3. **Nêu định dạng.** Yêu cầu một đoạn văn ngắn, ưu tiên lợi ích có căn cứ và không tự thêm thông số chưa cung cấp. Định dạng giúp nhân viên dễ xem xét và chỉnh sửa.
4. **Cân nhắc mẫu.** Nếu cần đồng nhất với các mô tả hiện có, nhân viên đưa hai mẫu phù hợp và yêu cầu viết mô tả thứ ba theo cách trình bày tương tự. Đây là few-shot prompting; các mẫu định hình phong cách nhưng không xác minh dữ kiện mới.
5. **Đánh giá và lặp lại.** Nhân viên xem phản hồi. Nếu nội dung dài hoặc quá quảng bá, họ yêu cầu rút gọn và dùng giọng trung tính hơn. Họ thử lại rồi kiểm tra mọi tuyên bố trước khi đăng.

Lời nhắc mẫu:
```text
Viết một đoạn mô tả ngắn cho khách hàng về sản phẩm [tên sản phẩm]. Chỉ sử dụng các đặc điểm đã xác nhận: [danh sách đặc điểm]. Dùng giọng thân thiện, nêu lợi ích có căn cứ và không tự thêm thông số. Trình bày thành một đoạn văn.
```

Lý do: prompt nêu nhiệm vụ, người đọc, dữ kiện được phép dùng, giọng điệu và định dạng. Nếu có mẫu đúng phong cách, nhân viên có thể thêm chúng; sau đó vẫn cần đánh giá phản hồi và kiểm tra tính chính xác, khách quan, phù hợp.

## 8. Thực hành
**Đề bài:** Giả sử một nhóm hỗ trợ khách hàng muốn AI gom các ý chính từ phản hồi của khách thành bản tóm tắt nội bộ. Hãy viết lời nhắc giúp nhóm nhận được đầu ra hữu ích. Không dùng dữ liệu khách hàng thật; có thể mô tả dữ liệu đầu vào bằng chỗ giữ chỗ trong lời nhắc.

- [ ] Nêu rõ việc AI cần làm và đối tượng đọc bản tóm tắt.
- [ ] Bổ sung bối cảnh hoặc phạm vi phản hồi cần phân tích.
- [ ] Chỉ định định dạng mong muốn, chẳng hạn các chủ đề kèm ý kiến minh họa.
- [ ] Yêu cầu không suy diễn thông tin chưa có trong nội dung đầu vào.
- [ ] Nêu cách bạn sẽ đánh giá và cải thiện kết quả sau lượt đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Một lời nhắc khả dĩ:</p>
<pre><code>Đọc các phản hồi khách hàng sau: [dán nội dung đã được phép sử dụng]. Tóm tắt các chủ đề chính cho nhóm hỗ trợ khách hàng. Trình bày dưới dạng danh sách gồm tên chủ đề và một ý kiến minh họa lấy từ nội dung. Không suy đoán lý do hoặc thêm thông tin không có trong phản hồi. Giữ giọng trung tính.</code></pre>
<p>Lời nhắc nêu nhiệm vụ, người đọc, định dạng và giới hạn suy diễn. Sau khi xem kết quả, nhóm có thể yêu cầu gộp chủ đề trùng lặp hoặc làm rõ cách trình bày nếu cần, rồi kiểm tra xem tóm tắt có phản ánh đúng nội dung đầu vào không.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm prompt với câu trả lời** — prompt là đầu vào chỉ dẫn; phản hồi là nội dung mô hình tạo ra từ chỉ dẫn đó và những mẫu đã học.
- **Nhầm LLM với kho dữ kiện được bảo đảm chính xác** — mô hình học mẫu ngôn ngữ từ dữ liệu lớn, nhưng có thể tạo sai lệch; kiểm tra bằng căn cứ phù hợp.
- **Nhầm lời nhắc dài với lời nhắc rõ** — chỉ thêm thông tin liên quan đến nhiệm vụ, bối cảnh, chi tiết và định dạng.
- **Nhầm few-shot với việc đưa bất kỳ ví dụ nào** — ví dụ cần liên quan, nhất quán và thể hiện đúng kiểu kết quả cần có.

## 10. Giải thích bằng lời của bạn
1. Prompt là gì, và kỹ thuật tạo lời nhắc giúp ích thế nào?
2. LLM dựa vào đâu để tạo phản hồi, và vì sao phản hồi vẫn cần được kiểm tra?
3. Hãy nêu ba nguyên tắc viết lời nhắc hiệu quả bằng lời của bạn.
4. Bạn sẽ xem xét những điều gì trước khi dùng một phản hồi AI trong công việc?

## 11. Câu hỏi ôn tập

### Câu 1
Prompt là gì?

A. Đoạn văn bản đầu vào hướng dẫn AI tạo kết quả mong muốn.  
B. Bản kiểm tra cuối cùng do người dùng thực hiện.  
C. Toàn bộ dữ liệu dùng để huấn luyện mô hình.  
D. Một bảo đảm rằng AI sẽ trả lời chính xác.  

**Đáp án:** A. **Giải thích:** Prompt là chỉ dẫn đầu vào; kiểm tra là việc người dùng làm sau đó, dữ liệu huấn luyện là thứ mô hình học từ, và prompt không bảo đảm câu trả lời đúng.

### Câu 2
Điều gì mô tả đúng nhất về LLM?

A. Một công cụ chỉ lưu trữ nguyên văn mọi trang web đã đọc.  
B. Mô hình AI được huấn luyện trên lượng văn bản lớn để nhận ra mẫu ngôn ngữ và vốn từ.  
C. Một quy trình bảo đảm mọi phản hồi khách quan.  
D. Một người đánh giá thay cho người dùng.  

**Đáp án:** B. **Giải thích:** LLM học mẫu ngôn ngữ từ lượng văn bản lớn; điều đó không có nghĩa mô hình chỉ sao chép nguyên văn hoặc luôn khách quan, và mô hình không thay người dùng đánh giá.

### Câu 3
Một nhân viên muốn lời nhắc giúp AI tạo đầu ra theo một định dạng ổn định, có bối cảnh rõ. Nguyên tắc nào phù hợp nhất?

A. Chỉ yêu cầu AI trả lời nhanh.  
B. Bỏ bối cảnh để mô hình tự quyết định.  
C. Nêu rõ nhiệm vụ, bối cảnh, chi tiết và định dạng mong muốn.  
D. Dùng kết quả đầu tiên mà không xem lại.  

**Đáp án:** C. **Giải thích:** Lời nhắc rõ ràng và cụ thể giúp thể hiện nhu cầu. Các lựa chọn khác bỏ qua thông tin hoặc việc đánh giá cần thiết.

### Câu 4
Few-shot prompting là gì?

A. Yêu cầu AI trả lời nhiều lần mà không đổi lời nhắc.  
B. Đưa ví dụ liên quan để mô hình nhận biết kiểu đầu ra mong muốn.  
C. Bỏ hết bối cảnh khỏi prompt.  
D. Chỉ kiểm tra lỗi chính tả trong phản hồi.  

**Đáp án:** B. **Giải thích:** Few-shot prompting cung cấp một vài ví dụ để làm rõ mẫu cần có; các lựa chọn còn lại mô tả hoạt động khác.

### Câu 5
Những hành động nào phù hợp khi lặp lại và cải thiện lời nhắc? (chọn nhiều)

A. Xem phản hồi và xác định điểm cần cải thiện.  
B. Chỉnh lời nhắc theo điểm cần cải thiện.  
C. Thử lại và đánh giá phản hồi mới.  
D. Coi lượt đầu là đúng mà không cần xem xét.  

**Đáp án:** A, B, C. **Giải thích:** Quy trình gồm xem kết quả, xác định thiếu sót, chỉnh lời nhắc và thử lại; không mặc định lượt đầu luôn đúng.

### Câu 6
Đúng hay sai: Nếu dữ liệu huấn luyện có chất lượng cao, mọi phản hồi của LLM đều chính xác và không thiên kiến.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dữ liệu chất lượng cao có thể hỗ trợ hiệu suất tốt hơn, nhưng không loại bỏ khả năng thiên kiến hoặc thông tin sai lệch.

### Câu 7
Giả sử một nhóm nhận được bản tóm tắt AI trôi chảy nhưng có một nhận định quan trọng chưa rõ căn cứ. Nhóm nên làm gì trước khi dùng bản tóm tắt?

**Đáp án:** Nhóm cần kiểm tra nhận định đó với nội dung đầu vào hoặc căn cứ đáng tin cậy, đồng thời đánh giá bản tóm tắt có khách quan và phù hợp với mục đích sử dụng không.

## 12. Tóm tắt kiến thức
- Prompt là đầu vào hướng dẫn AI; kỹ thuật tạo lời nhắc là thiết kế và điều chỉnh prompt để hướng tới kết quả mong muốn.
- LLM học mẫu ngôn ngữ và vốn từ từ lượng văn bản lớn, rồi dựa vào những gì đã học để tạo phản hồi.
- Lời nhắc rõ, có bối cảnh, chi tiết và định dạng giúp AI hiểu nhu cầu tốt hơn.
- Lặp lại bằng cách xem kết quả, xác định điểm cần sửa, chỉnh lời nhắc và thử lại; ví dụ phù hợp giúp làm rõ kiểu đầu ra.
- Thiên kiến và ảo giác có thể xuất hiện; người dùng cần kiểm tra tính chính xác, khách quan và phù hợp.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google AI Essentials.
- Khái niệm nên tự tra cứu thêm: Large language model, prompt engineering, few-shot prompting, ảo giác AI.

## 14. Bài học tiếp theo
Học tiếp [Nguyên tắc cốt lõi để viết prompt hiệu quả](./02-nguyen-tac-cot-loi-viet-prompt-hieu-qua.md) để thực hành cách biến nhu cầu công việc thành lời nhắc rõ ràng và hữu ích hơn.
