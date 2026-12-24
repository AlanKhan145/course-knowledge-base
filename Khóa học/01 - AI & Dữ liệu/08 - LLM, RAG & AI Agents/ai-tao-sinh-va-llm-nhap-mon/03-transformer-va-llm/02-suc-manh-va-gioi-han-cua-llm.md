---
id: "genai--09"
title: "Sức mạnh và giới hạn của LLM"
description: "Sau bài này bạn đánh giá được một công việc có nên giao cho LLM hay không, và cần kiểm tra gì trước khi tin vào kết quả."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "ao-giac", "han-che-cua-llm", "trien-khai-llm"]
objectives:
  - "Liệt kê các nhiệm vụ chính và những điểm mạnh của mô hình ngôn ngữ lớn"
  - "Phân biệt lượng kiến thức rộng của LLM với khả năng tư duy, hiểu sâu và AGI"
  - "Giải thích vì sao LLM có thể tạo thông tin sai, ảo giác hoặc thất bại"
  - "Vận dụng một quy trình kiểm tra để quyết định cách dùng LLM cho một công việc cụ thể"
prerequisites:
  - "Bài trước: Từ NLP đến Transformer"
assessment: true
---

# Sức mạnh và giới hạn của LLM

> [!SUMMARY] Tóm tắt nhanh
> LLM làm được rất nhiều việc với ngôn ngữ, nhưng có thể trả lời sai bằng giọng rất tự tin. Biết rõ cả hai mặt giúp bạn giao đúng việc và kiểm tra đúng chỗ.

## 1. Tổng quan

Một trợ lý AI có thể tóm tắt báo cáo dài, rồi ngay sau đó bịa ra tên một cuốn sách không tồn tại. Cả hai hành vi đều đến từ cùng một cơ chế. Bài này trả lời LLM mạnh ở đâu, yếu ở đâu, và vì sao đưa nó vào công việc thật không dễ. Bạn đã biết Transformer là nền tảng của LLM; giờ là lúc đánh giá sản phẩm xây trên nền tảng đó, trước khi sang phần ứng dụng.

## 2. Mục tiêu học tập

- [ ] Liệt kê các nhiệm vụ chính và những điểm mạnh của mô hình ngôn ngữ lớn.
- [ ] Phân biệt lượng kiến thức rộng của LLM với khả năng tư duy, hiểu sâu và AGI.
- [ ] Giải thích vì sao LLM có thể tạo thông tin sai, ảo giác hoặc thất bại.
- [ ] Vận dụng một quy trình kiểm tra để quyết định cách dùng LLM cho một công việc cụ thể.

## 3. Kiến thức cần chuẩn bị

Nên đọc trước [Từ NLP đến Transformer](./01-tu-nlp-den-transformer.md). Hai khái niệm cần nhớ:

- **Token** (đơn vị văn bản): một từ, một phần của từ hoặc một dấu câu mà mô hình xử lý.
- **Parameter** (tham số): các con số bên trong mô hình, được điều chỉnh trong quá trình huấn luyện.

## 4. Thử đoán trước

1. Một câu trả lời trôi chảy, chi tiết thì có chắc là đúng không?
2. Nếu hỏi LLM về cuộc họp sáng nay của công ty bạn, nó sẽ làm gì?
3. Chỉ cần mua quyền dùng một mô hình thật mạnh là doanh nghiệp ứng dụng thành công?

## 5. Kiến thức cốt lõi

### 5.1. LLM là gì và làm được gì

**Large Language Model** (**LLM**, mô hình ngôn ngữ lớn) là mô hình trí tuệ nhân tạo được huấn luyện trên lượng dữ liệu khổng lồ để xử lý và tạo ra văn bản tự nhiên.

| Nhiệm vụ | Ví dụ minh họa | Điều cần kiểm tra |
|---|---|---|
| Dịch thuật | Chuyển email tiếng Anh sang tiếng Việt | Thuật ngữ chuyên ngành, sắc thái |
| Tóm tắt văn bản | Rút biên bản họp thành vài ý chính | Ý bị bỏ sót hoặc bị thêm vào |
| Viết sáng tạo nội dung | Soạn nháp lời giới thiệu sản phẩm | Tính đúng của thông tin, giọng văn |
| Hỗ trợ lập trình | Viết hàm, giải thích lỗi | Chạy thử và kiểm thử |
| Phân tích dữ liệu | Gợi ý cách đọc một bảng doanh thu | Phép tính và kết luận |

### 5.2. Sức mạnh: nhanh, tự nhiên, mở rộng được

LLM là công cụ mạnh vì xử lý được lượng lớn dữ liệu trong thời gian ngắn và tạo ra văn bản có độ tự nhiên cao.

Theo tài liệu khóa học, đây là lần đầu tiên con người tạo ra một dạng trí tuệ **có thể mở rộng** (scalable): tăng dữ liệu huấn luyện và tài nguyên tính toán thì năng lực của mô hình có thể được nâng lên. Một người không thể đọc nhanh gấp mười lần chỉ vì được cấp thêm thiết bị.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu viết rằng LLM không bị giới hạn bởi trí nhớ hay khả năng học như con người. Thực ra LLM có giới hạn riêng. Mỗi lần xử lý, nó chỉ nhìn được một lượng token nhất định, gọi là **context window** (cửa sổ ngữ cảnh). Trò chuyện thông thường cũng không làm tham số tự cập nhật. Thêm dữ liệu và máy tính không bảo đảm mọi năng lực đều tăng tương ứng.

### 5.3. Chưa phải AGI, nhưng đã rất hữu ích

**AGI** (Artificial General Intelligence, trí tuệ nhân tạo tổng quát) chỉ một hệ thống có năng lực trí tuệ rộng, học và giải quyết được nhiều loại vấn đề ở mức ít nhất ngang con người. Định nghĩa chính xác còn được tranh luận. Theo tài liệu khóa học, LLM chưa đạt đến AGI, nhưng vẫn đáng chú ý ở ba điểm:

- **Giải quyết vấn đề tốt:** phân tích thông tin nhanh và đề xuất giải pháp cho nhiều vấn đề phức tạp.
- **Hữu ích trong nhiều lĩnh vực:** y tế, giáo dục, tài chính, công nghệ, nghiên cứu khoa học.
- **Triển khai được trên quy mô lớn:** chatbot, trợ lý ảo, tự động hóa doanh nghiệp.

"Đề xuất giải pháp" không có nghĩa là giải pháp đã đúng. Ở y tế hay tài chính, người có chuyên môn vẫn phải duyệt.

### 5.4. Biết rộng khác với thông minh hơn

Tài liệu khóa học nêu hai nhận định tưởng như trái nhau:

| Khía cạnh | Nhận định | Lý do |
|---|---|---|
| Trí thông minh | Chưa vượt qua mức trung bình của con người | Còn hạn chế về tư duy sáng tạo và nhận thức sâu sắc |
| Kiến thức | Đã vượt xa mức trung bình của con người | Được huấn luyện trên lượng dữ liệu khổng lồ, đưa ra thông tin nhanh hơn bất kỳ cá nhân nào |

Giống một người thuộc rất nhiều sách nhưng đôi khi lúng túng trước tình huống lạ: nhớ nhiều chưa phải là hiểu sâu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> "Trí thông minh trung bình" không có một thước đo chung cho người và máy. LLM có thể làm tốt hơn nhiều người ở một số việc và kém ở việc khác, nên hãy đánh giá theo từng nhiệm vụ. Ngoài ra, LLM tự nó không tra cứu thông tin: nó trả lời từ những gì đã mã hóa trong tham số và nội dung được đưa vào ngữ cảnh. Muốn lấy thông tin mới, hệ thống phải nối nó với công cụ tìm kiếm hoặc kho tài liệu.

### 5.5. Ba kiểu hạn chế

- **Thông tin sai:** dữ liệu huấn luyện có thể chứa lỗi hoặc **bias** (thiên lệch), và mô hình học theo cả những thứ đó.
- **Hallucination** (ảo giác): mô hình tự suy diễn, đưa ra nội dung không có căn cứ, đôi khi là văn bản vô nghĩa.
- **Thất bại hoàn toàn:** xảy ra khi vấn đề nằm ngoài phạm vi dữ liệu huấn luyện, ví dụ quy định nội bộ chưa từng công bố hoặc sự kiện xảy ra sau thời điểm thu thập dữ liệu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ảo giác không chỉ là văn bản vô nghĩa. Dạng nguy hiểm hơn là câu trả lời mạch lạc, nghe hợp lý nhưng sai, vì người đọc khó nhận ra.

### 5.6. Vì sao khó khắc phục và khó ứng dụng

Theo tài liệu khóa học, có bốn nhóm nguyên nhân:

| Nhóm | Nội dung | Hệ quả |
|---|---|---|
| Hệ thống quá phức tạp | Mô hình có hàng tỷ tham số | Khó kiểm soát và khó giải thích một câu trả lời |
| Chi phí phát triển cao | Huấn luyện một LLM tốn hàng triệu USD | Ít tổ chức tự làm được, sửa bằng huấn luyện lại rất đắt |
| Khó triển khai đúng cách | Cần chiến lược rõ ràng và hạ tầng mạnh | Bản thử chạy tốt chưa chắc dùng được trong thực tế |
| Thiếu nguồn lực và kiến thức | Không phải tổ chức nào cũng có đủ | Nhiều công ty không ứng dụng được hiệu quả |

## 6. Giải thích chi tiết

### Vì sao ảo giác xảy ra

LLM sinh văn bản bằng cách lặp lại một việc: dựa vào phần đã có, ước lượng xác suất của token tiếp theo rồi chọn một token. Quá trình huấn luyện làm cho văn bản sinh ra giống văn bản thật. Bản thân bước sinh chữ không có khâu đối chiếu với sự thật.

```mermaid
flowchart TD
    A["Câu hỏi của người dùng"] --> B["Ước lượng xác suất token tiếp theo"]
    B --> C["Chọn một token và nối vào câu"]
    C --> D{"Câu trả lời đã xong?"}
    D -->|"Chưa"| B
    D -->|"Rồi"| E["Văn bản trôi chảy"]
    E --> F["Người hoặc công cụ kiểm chứng"]
```

Ví dụ minh họa: bạn hỏi năm thành lập của một câu lạc bộ rất nhỏ. Mô hình đã thấy vô số câu dạng "được thành lập năm...", nên dễ dàng viết tiếp một con số trông hợp lý dù không có dữ liệu về câu lạc bộ đó. Mô hình có thể được huấn luyện để nói "tôi không biết", nhưng không phải lúc nào cũng làm vậy.

### Khi nào rủi ro cao

Rủi ro tăng khi câu hỏi cần chi tiết chính xác (con số, tên, trích dẫn), khi chủ đề hiếm hoặc mới, và khi cần nhiều bước suy luận nối tiếp. Giả sử mỗi bước đúng với xác suất 0,9 và các bước độc lập, thì cả năm bước đều đúng với xác suất $0{,}9^5 \approx 0{,}59$ (tính tay). Đây là giả định để minh họa, không phải số đo của mô hình nào, nhưng cho thấy lỗi nhỏ có thể cộng dồn.

> [!WARNING] Cảnh báo
> Giọng văn tự tin không phải bằng chứng. Với thuốc, pháp lý, tiền bạc hay mã chạy trên hệ thống thật, hãy kiểm chứng bằng tài liệu gốc, kiểm thử hoặc người có chuyên môn.

### Vì sao chi phí và độ phức tạp đáng quan tâm

Hàng tỷ tham số không phải là hàng tỷ quy tắc mà con người đọc được. Bạn không thể mở mô hình, tìm đúng một dòng gây lỗi rồi xóa đi. Vì vậy người ta thường kiểm soát từ nhiều phía: đánh giá trên bộ câu hỏi thử, cung cấp tài liệu làm căn cứ, lọc đầu ra và giữ người duyệt.

Con số hàng triệu USD nói về việc huấn luyện một LLM. Dùng một mô hình có sẵn qua dịch vụ, hoặc fine-tuning một mô hình nhỏ, thường rẻ hơn nhiều. Tuy vậy vẫn còn chi phí vận hành, bảo mật và đánh giá chất lượng.

> [!TIP] Mẹo
> Trước khi triển khai, hãy trả lời ba câu: việc cụ thể nào cần cải thiện, đo kết quả bằng cách nào, và ai chịu trách nhiệm khi câu trả lời sai. Chưa trả lời được thì chưa nên đầu tư hạ tầng.

## 7. Ví dụ minh họa

Giả sử một trung tâm ngoại ngữ muốn có chatbot trả lời học viên về lịch khai giảng, học phí và cách luyện phát âm.

**Bước 1. Tách loại câu hỏi.** Lịch và học phí là thông tin riêng của trung tâm, thay đổi theo đợt. Cách luyện phát âm là kiến thức phổ biến. *Lý do:* hai loại có rủi ro khác nhau.

**Bước 2. Xác định mô hình thiếu gì.** LLM không có sẵn bảng học phí mới nhất. Nếu chỉ hỏi trực tiếp, nó có thể đoán ra một con số. *Lý do:* đây là vấn đề nằm ngoài dữ liệu huấn luyện.

**Bước 3. Cấp căn cứ.** Đưa lịch và bảng học phí hiện hành vào ngữ cảnh, yêu cầu chỉ trả lời theo đó, thiếu thông tin thì chuyển cho nhân viên. *Lý do:* giảm khoảng trống để mô hình suy diễn, dù không loại bỏ hết lỗi.

**Bước 4. Thử trước khi mở.** Soạn các câu hỏi thật, gồm cả câu về khóa học không tồn tại, rồi so câu trả lời với tài liệu. *Lý do:* câu bẫy cho thấy mô hình có bịa hay không.

**Bước 5. Theo dõi sau khi mở.** Ghi lại câu trả lời sai, cập nhật tài liệu khi học phí đổi, phân công người phụ trách. *Lý do:* triển khai là công việc liên tục, không phải cài một lần.

## 8. Thực hành

**Đề bài.** Giả sử một phòng khám muốn dùng LLM cho ba việc: (a) soạn nháp tin nhắn nhắc lịch hẹn, (b) tự kê đơn thuốc cho bệnh nhân nhắn tin, (c) tóm tắt ghi chép khám để bác sĩ đọc nhanh. Hãy xếp mức rủi ro của từng việc và đề xuất cách kiểm soát.

- [ ] Nêu lợi ích của LLM trong từng việc.
- [ ] Chỉ ra lỗi nào có thể xảy ra và hậu quả.
- [ ] Quyết định: dùng, dùng có người duyệt, hay không giao.
- [ ] Nêu ít nhất một cách thử trước khi đưa vào sử dụng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

| Việc | Lợi ích | Lỗi và hậu quả | Quyết định |
|---|---|---|---|
| Tin nhắn nhắc lịch | Viết nhanh, lịch sự | Sai giờ hoặc ngày làm bệnh nhân lỡ hẹn | Dùng được, giờ và ngày lấy thẳng từ hệ thống lịch |
| Tự kê đơn | Trả lời ngay | Ảo giác về thuốc hoặc liều có thể gây hại sức khỏe | Không giao cho LLM tự quyết |
| Tóm tắt ghi chép | Bác sĩ đỡ tốn thời gian | Bỏ sót dị ứng hoặc thêm triệu chứng không có | Dùng có bác sĩ đối chiếu bản gốc |

Cách thử: chuẩn bị các hồ sơ giả có chi tiết dễ sót, so bản tóm tắt với bản gốc và đếm lỗi theo từng loại. Cả ba việc đều cần bảo vệ dữ liệu bệnh nhân.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trôi chảy với chính xác** — văn hay cho biết mô hình viết tốt, còn đúng hay sai phải đối chiếu với căn cứ bên ngoài.
- **Nhầm biết rộng với hiểu sâu** — trả lời được nhiều chủ đề không bảo đảm xử lý tốt một tình huống lạ.
- **Nhầm LLM với công cụ tìm kiếm** — LLM sinh ra văn bản; chỉ khi được nối với công cụ tìm kiếm nó mới lấy được tài liệu bên ngoài, và bạn vẫn nên mở tài liệu đó ra xem.
- **Nhầm bản chạy thử với triển khai thành công** — vài câu thử đẹp chưa nói lên chất lượng, chi phí và độ ổn định khi nhiều người dùng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Giải thích cho một người bạn vì sao LLM có thể bịa ra thông tin.
2. Kể một việc bạn muốn giao cho LLM và cách bạn kiểm tra kết quả.
3. "Biết nhiều" khác "thông minh" ở đâu? Lấy ví dụ của riêng bạn.
4. Một công ty nên chuẩn bị những gì trước khi dùng LLM?

## 11. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về mô hình ngôn ngữ lớn?

A. Cơ sở dữ liệu lưu sẵn câu trả lời và tìm đúng câu khớp với câu hỏi  
B. Mô hình được huấn luyện trên rất nhiều dữ liệu để xử lý và tạo văn bản  
C. Bộ quy tắc ngữ pháp do chuyên gia viết tay để phân tích từng câu  
D. Chương trình chỉ dịch được giữa các cặp ngôn ngữ đã lập trình trước  

**Đáp án:** B. **Giải thích:** LLM học từ lượng dữ liệu lớn và làm được nhiều nhiệm vụ ngôn ngữ. A sai vì câu trả lời được sinh ra chứ không lấy sẵn. C mô tả hệ thống dựa trên luật. D thu hẹp LLM vào một việc duy nhất.

### Câu 2

Điều nào giải thích đúng ý "trí tuệ có thể mở rộng" khi nói về LLM?

A. Mô hình tự cập nhật tham số sau mỗi cuộc trò chuyện với người dùng  
B. Mô hình nhớ được lượng văn bản không giới hạn trong một lần xử lý  
C. Mô hình chắc chắn trở thành AGI khi được cấp đủ máy tính để chạy  
D. Năng lực có thể được nâng lên khi tăng dữ liệu và tài nguyên tính toán  

**Đáp án:** D. **Giải thích:** Mở rộng nghĩa là có thể nâng năng lực bằng thêm dữ liệu huấn luyện và tính toán. A sai vì trò chuyện thông thường không tự đổi tham số. B sai vì cửa sổ ngữ cảnh có giới hạn. C sai vì không có gì bảo đảm điều đó.

### Câu 3

Những nguyên nhân nào có thể khiến LLM đưa ra câu trả lời sai? (chọn nhiều)

A. Dữ liệu huấn luyện chứa lỗi hoặc thiên lệch  
B. Câu hỏi được viết bằng câu đầy đủ, rõ ràng và có đủ ngữ cảnh  
C. Mô hình tự suy diễn thông tin không có căn cứ  
D. Vấn đề được hỏi nằm ngoài phạm vi dữ liệu đã học  

**Đáp án:** A, C, D. **Giải thích:** Lỗi trong dữ liệu, ảo giác và thiếu kiến thức đều dẫn đến câu trả lời sai. B không phải nguyên nhân; câu hỏi rõ ràng và đủ ngữ cảnh thường giúp kết quả tốt hơn.

### Câu 4

Đúng hay sai: Một câu trả lời của LLM được viết mạch lạc và tự tin thì có thể coi là đã được kiểm chứng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** LLM có thể viết rất trôi chảy những nội dung không có căn cứ. Kiểm chứng phải dựa vào tài liệu gốc, kiểm thử hoặc người có chuyên môn.

### Câu 5

Nhận định nào phản ánh hợp lý quan hệ giữa kiến thức và trí thông minh của LLM?

A. Biết nhiều chủ đề nên tư duy sáng tạo và nhận thức sâu cũng vượt mọi người  
B. Kiến thức còn hẹp hơn một người bình thường nhưng suy luận thì vượt trội  
C. Kiến thức rất rộng, nhưng tư duy sáng tạo và hiểu sâu vẫn còn hạn chế  
D. Đã đạt AGI vì đề xuất được giải pháp cho nhiều vấn đề trong nhiều ngành  

**Đáp án:** C. **Giải thích:** Lượng kiến thức rộng không đồng nghĩa với hiểu sâu. A đồng nhất biết nhiều với thông minh hơn. B đảo ngược điểm mạnh và yếu. D sai vì hữu ích ở nhiều ngành chưa đủ để gọi là AGI.

### Câu 6

Vì sao mô hình có hàng tỷ tham số lại khó kiểm soát?

A. Hành vi đến từ rất nhiều con số kết hợp, khó truy lỗi về một chỗ cụ thể  
B. Mỗi tham số là một câu văn nên phải đọc lại toàn bộ trước khi sửa lỗi  
C. Các tham số bị xóa sau khi huấn luyện nên không còn gì để phân tích  
D. Số tham số lớn khiến mô hình không thể chạy thử để đánh giá đầu ra  

**Đáp án:** A. **Giải thích:** Tham số là các con số phối hợp với nhau, không phải quy tắc dễ đọc. B sai về bản chất tham số. C sai vì tham số chính là phần được lưu lại để sử dụng. D sai vì vẫn đánh giá được mô hình bằng cách chạy thử.

### Câu 7

Giả sử công ty An Phát muốn chatbot trả lời về chính sách nghỉ phép nội bộ vừa sửa đổi. Cách làm nào phù hợp nhất?

A. Hỏi thẳng một LLM phổ thông vì nó đã đọc rất nhiều chính sách của công ty khác  
B. Yêu cầu mô hình luôn trả lời dứt khoát để nhân viên không phải hỏi lại lần nữa  
C. Tự huấn luyện một LLM mới từ đầu mỗi khi một điều khoản trong chính sách đổi  
D. Đưa chính sách hiện hành làm căn cứ, kiểm thử và chuyển ca khó cho nhân sự  

**Đáp án:** D. **Giải thích:** Mô hình cần tài liệu hiện hành làm căn cứ và cần người xử lý khi thiếu thông tin. A dễ lấy nhầm quy định phổ biến. B khuyến khích mô hình đoán. C quá tốn kém và không cần thiết cho một thay đổi nhỏ.

### Câu 8

Câu tự luận ngắn: Vì sao dùng một LLM mạnh chưa bảo đảm doanh nghiệp ứng dụng thành công?

**Đáp án:** Doanh nghiệp còn cần chiến lược rõ ràng, hạ tầng đủ mạnh, nguồn lực và người hiểu cách dùng. Ngoài ra phải đo chất lượng và kiểm soát lỗi, vì mô hình mạnh vẫn có thể tạo thông tin sai.

## 12. Tóm tắt kiến thức

- LLM được huấn luyện trên dữ liệu khổng lồ, dùng cho dịch, tóm tắt, viết, lập trình và phân tích dữ liệu.
- Điểm mạnh là xử lý nhanh, văn bản tự nhiên, mở rộng được bằng dữ liệu và tính toán, triển khai được trên quy mô lớn.
- LLM biết rất rộng nhưng còn hạn chế về sáng tạo, hiểu sâu và chưa được xem là AGI theo tài liệu khóa học.
- Lỗi dữ liệu, ảo giác và vấn đề ngoài phạm vi huấn luyện có thể làm câu trả lời sai.
- Độ phức tạp, chi phí, hạ tầng và thiếu kiến thức khiến việc kiểm soát và ứng dụng không dễ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Khái niệm nên tự đọc thêm: hallucination trong mô hình ngôn ngữ, context window, đánh giá LLM (LLM evaluation), Retrieval-Augmented Generation.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Transformer và LLM](./03-on-tap-transformer-va-llm.md). Bài ôn giúp bạn nối cơ chế của Transformer với những điểm mạnh và giới hạn vừa học.
