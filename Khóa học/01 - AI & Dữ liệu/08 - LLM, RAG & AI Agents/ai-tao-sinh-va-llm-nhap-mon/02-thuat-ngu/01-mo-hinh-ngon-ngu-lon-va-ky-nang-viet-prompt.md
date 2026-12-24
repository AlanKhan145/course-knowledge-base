---
id: "genai--05"
title: "Mô hình ngôn ngữ lớn và kỹ năng viết prompt"
description: "Sau bài này, bạn giải thích được LLM là gì, được tạo ra thế nào và viết được prompt rõ ràng, rồi cải thiện nó qua từng lần thử."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "prompt-engineering", "transformer", "fine-tuning"]
objectives:
  - "Giải thích được LLM là gì, hoạt động ra sao và vai trò của dữ liệu, tham số, tinh chỉnh"
  - "Liệt kê được các ứng dụng chính và một số họ LLM nổi bật"
  - "Vận dụng bốn nguyên tắc để viết và cải thiện một prompt"
  - "So sánh được prompt mơ hồ với prompt cụ thể và dự đoán khác biệt ở kết quả"
prerequisites:
  - "Bài trước: Ôn tập: Hiểu AI tạo sinh"
assessment: true
---

# Mô hình ngôn ngữ lớn và kỹ năng viết prompt

> [!SUMMARY] Tóm tắt nhanh
> Mô hình ngôn ngữ lớn là loại AI chuyên xử lý và tạo văn bản, còn prompt là cách bạn giao việc cho nó. Hiểu cả hai giúp bạn biết vì sao cùng một mô hình lúc trả lời rất trúng, lúc lại lan man.

## 1. Tổng quan

Khi bạn nhờ một chatbot soạn email hay tóm tắt báo cáo, phía sau thường là một mô hình ngôn ngữ lớn. Chất lượng câu trả lời phụ thuộc vào khả năng của mô hình và cả cách bạn đặt yêu cầu. Bài này mở đầu phần thuật ngữ cốt lõi với hai khái niệm: mô hình ngôn ngữ lớn và prompt. Kiến trúc Transformer bên trong sẽ được học kỹ hơn ở phần sau của khóa.

## 2. Mục tiêu học tập

- [ ] Giải thích được LLM là gì, hoạt động ra sao và vai trò của dữ liệu, tham số, tinh chỉnh.
- [ ] Liệt kê được các ứng dụng chính và một số họ LLM nổi bật.
- [ ] Vận dụng được bốn nguyên tắc để viết và cải thiện một prompt.
- [ ] So sánh được prompt mơ hồ với prompt cụ thể và dự đoán khác biệt ở kết quả.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong [Ôn tập: Hiểu AI tạo sinh](../01-ai-tao-sinh/04-on-tap-hieu-ai-tao-sinh.md). Hai điều cần nhớ:

- **AI tạo sinh** tạo ra nội dung mới, chẳng hạn văn bản hay hình ảnh, dựa trên quy luật học được từ dữ liệu.
- **Học sâu** dùng mạng nơ-ron nhiều lớp. Mạng học bằng cách điều chỉnh dần các con số bên trong nó.

## 4. Thử đoán trước

1. Theo bạn, một mô hình viết văn bản bằng cách tra câu có sẵn hay ghép dần từng phần?
2. Mô hình càng nhiều tham số thì có luôn trả lời đúng hơn không?
3. "Viết về sức khỏe" và một yêu cầu dài ba dòng, nêu rõ người đọc, sẽ cho kết quả khác nhau ở đâu?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình ngôn ngữ lớn là gì

**Large Language Model** (LLM, mô hình ngôn ngữ lớn) là một loại mô hình AI chuyên xử lý và tạo văn bản. "Mô hình ngôn ngữ" nghĩa là nó học quy luật của ngôn ngữ. "Lớn" nói đến lượng dữ liệu huấn luyện và số tham số rất lớn.

### 5.2. LLM hoạt động như thế nào

LLM dựa trên **neural network** (mạng nơ-ron), cụ thể là kiến trúc **Transformer**. Nhờ học từ lượng dữ liệu lớn, mô hình nắm được ngôn ngữ, ngữ cảnh và ý nghĩa. Ví dụ, từ "đường" trong "pha thêm đường" khác với "đường" trong "kẹt đường", và mô hình dựa vào các từ xung quanh để phân biệt.

Khi trả lời, LLM sinh văn bản từng **token** (mảnh văn bản, có thể là một từ hoặc một phần của từ). Ở mỗi bước, nó ước lượng token nào có khả năng đi tiếp, chọn một token, rồi lặp lại.

Ví dụ minh họa: với đoạn "Buổi sáng tôi thường uống một ly", mô hình có thể ước lượng như sau. Các con số là giả định để dễ hình dung.

| Từ tiếp theo | Xác suất giả định |
|---|---|
| cà phê | 0,55 |
| sữa | 0,25 |
| nước | 0,18 |
| các lựa chọn khác | 0,02 |

Nếu đoạn trước đó nói người viết bị mất ngủ và kiêng caffeine, xác suất của "cà phê" sẽ giảm. Ngữ cảnh làm thay đổi dự đoán, và đó cũng là lý do prompt có tác dụng.

### 5.3. Kích thước, dữ liệu và tham số

**Parameter** (tham số) là những con số bên trong mạng, được điều chỉnh trong lúc huấn luyện. Theo tài liệu khóa học, GPT-3 có 175 tỷ tham số và được huấn luyện trên khối lượng dữ liệu khổng lồ. Tăng số tham số giúp mô hình có thêm sức chứa để hiểu và tạo văn bản tốt hơn.

Để thấy con số này lớn cỡ nào, giả sử mỗi tham số được lưu bằng 2 byte. Tính tay: $175 \times 10^9 \times 2 = 350 \times 10^9$ byte, tức khoảng 350 GB chỉ để chứa tham số.

### 5.4. Huấn luyện và tinh chỉnh

```mermaid
flowchart LR
    A["Lượng văn bản lớn"] --> B["Huấn luyện ban đầu"]
    B --> C["LLM nền tảng"]
    D["Dữ liệu theo nhiệm vụ"] --> E["Tinh chỉnh"]
    C --> E
    E --> F["LLM cho công việc cụ thể"]
```

Giai đoạn đầu, mô hình được huấn luyện trên dữ liệu lớn để có năng lực ngôn ngữ chung. Sau đó có thể **fine-tuning** (tinh chỉnh), tức huấn luyện thêm trên dữ liệu chuyên biệt cho một nhiệm vụ, chẳng hạn hỗ trợ lĩnh vực chăm sóc sức khỏe hoặc tóm tắt văn bản.

### 5.5. Ứng dụng và một số mô hình nổi bật

| Ứng dụng | LLM làm gì | Ví dụ minh họa |
|---|---|---|
| Tạo nội dung | Soạn bài marketing, quảng cáo | Ba phương án khẩu hiệu cho quán trà |
| Chatbot | Hỗ trợ khách hàng, tự động trả lời | Trả lời câu hỏi về chính sách đổi hàng |
| Dịch ngôn ngữ | Mở rộng khả năng dịch tự động | Dịch mô tả sản phẩm sang tiếng Anh |
| Tóm tắt văn bản | Rút gọn tài liệu dài | Gói biên bản họp thành năm ý |
| Hỏi và đáp | Trả lời nhanh câu hỏi cụ thể | Giải thích một thuật ngữ trong hợp đồng |

Ba họ mô hình nổi bật là **GPT** (của OpenAI), **Llama** (của Meta) và **PaLM** (của Google).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tên đúng là Llama và PaLM, không phải "Lama" và "Palm". PaLM là thông tin tại thời điểm tài liệu; Google sau đó đã chuyển sang dòng mô hình Gemini.

### 5.6. Prompt và kỹ năng viết prompt

**Prompt** là câu hỏi hoặc đầu vào cụ thể bạn đưa cho hệ thống AI để nhận phản hồi mong muốn. Hai ví dụ:

- "Thời tiết hôm nay ở New York là gì?"
- "Giải thích về trí tuệ nhân tạo bao gồm các ví dụ liên quan đến y tế."

Câu đầu hỏi một thông tin. Câu sau nêu cả chủ đề lẫn loại ví dụ cần có.

**Prompt engineering** (kỹ năng viết prompt) là tạo ra câu hỏi, yêu cầu rõ ràng và cụ thể để nhận phản hồi tốt, chính xác, phù hợp. Kỹ năng này đem lại ba lợi ích: đầu ra cụ thể và đúng ý bạn hơn, ít thông tin mơ hồ hoặc lạc đề hơn, và dùng AI hiệu quả hơn.

### 5.7. Bốn nguyên tắc viết prompt

| Nguyên tắc | Cần làm | Prompt yếu | Prompt tốt hơn |
|---|---|---|---|
| Nói rõ phản hồi mong muốn | Nêu yêu cầu cụ thể | Viết về cà phê | Viết 3 câu giới thiệu cà phê rang xay cho trang bán hàng |
| Cung cấp ngữ cảnh | Cho biết nền tảng, người đọc, hoàn cảnh | Sửa lỗi máy in | Máy in văn phòng báo kẹt giấy dù đã lấy giấy ra, tôi nên kiểm tra gì |
| Cân bằng đơn giản và phức tạp | Đủ thông tin, không rối | Một câu dài gộp năm việc | Chia thành các gạch đầu dòng ngắn |
| Thử và tinh chỉnh lặp lại | Đọc kết quả rồi sửa prompt | Dùng ngay bản đầu | Thêm "bỏ thuật ngữ khó" rồi chạy lại |

## 6. Giải thích chi tiết

### Vì sao ngữ cảnh và sự cụ thể lại quan trọng

Mô hình chỉ dựa vào những gì nó đã học và những gì có trong đầu vào. Nó không biết bạn là ai hay người đọc là trẻ em hay kỹ sư, nếu bạn không nói. Khi thiếu thông tin, nó thường chọn cách trả lời phổ biến nhất, nên kết quả chung chung.

Cụ thể không có nghĩa là càng dài càng tốt. Một prompt nhồi nhiều yêu cầu chồng chéo, như "thật ngắn nhưng đầy đủ mọi chi tiết", khiến mô hình phải tự đoán ý nào quan trọng hơn.

### Nhiều tham số hơn chưa chắc tốt hơn

Số tham số chỉ là một yếu tố. Chất lượng dữ liệu, cách huấn luyện và việc tinh chỉnh cũng quyết định kết quả. Mô hình lớn hơn còn tốn bộ nhớ và chi phí vận hành hơn. Với một việc hẹp, một mô hình nhỏ được chuẩn bị tốt có thể là lựa chọn hợp lý.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ý "tăng số tham số để cải thiện khả năng hiểu và tạo văn bản" nên được hiểu là một xu hướng khi có đủ dữ liệu và huấn luyện phù hợp, không phải quy tắc luôn đúng.

### Khi nào dùng prompt, khi nào tinh chỉnh

Viết prompt chỉ thay đổi đầu vào, không thay đổi tham số của mô hình. Bạn không cần biết lập trình, viết bằng tiếng Anh hay một ngôn ngữ thông dụng khác đều được, và có thể cải thiện kết quả ngay. Vì vậy đây thường là cách nên thử trước. Tinh chỉnh cần dữ liệu chuẩn bị kỹ và công sức kỹ thuật, phù hợp khi một nhiệm vụ lặp lại mà prompt tốt vẫn chưa đạt yêu cầu.

> [!TIP] Khung viết nhanh
> Trước khi gửi, tự hỏi: tôi cần làm việc gì, cho ai đọc, có thông tin nền nào, và muốn kết quả dạng gì. Bốn câu trả lời ghép lại đã là một prompt khá rõ.

### Giới hạn cần nhớ

LLM có thể viết rất trôi chảy những điều sai. Prompt tốt làm giảm lạc đề nhưng không bảo đảm đúng sự thật. Một LLM đứng riêng cũng không có dữ liệu thời gian thực. Câu hỏi về thời tiết New York hôm nay chỉ trả lời được khi ứng dụng kết nối mô hình với công cụ tìm kiếm hoặc dịch vụ thời tiết.

> [!WARNING] Lĩnh vực rủi ro cao
> Kỹ năng viết prompt hữu ích cho các lĩnh vực phức tạp như y tế, báo chí, học thuật. Ở đó, hãy kiểm chứng thông tin với tài liệu đáng tin cậy hoặc người có chuyên môn, và không đưa dữ liệu riêng tư vào công cụ chưa được phép dùng.

## 7. Ví dụ minh họa

Giả sử chị Hà phụ trách một phòng khám nhỏ và cần tờ hướng dẫn rửa tay cho bệnh nhân.

**Bước 1. Prompt đầu tiên:** "Viết về rửa tay."

Kết quả có thể là một bài dài về lịch sử và khoa học của việc rửa tay. Lý do: prompt không nêu mục đích, người đọc hay độ dài.

**Bước 2. Nói rõ phản hồi mong muốn:** "Viết hướng dẫn rửa tay bằng xà phòng, dạng các bước đánh số."

Đầu ra đã đúng dạng, nhưng giọng văn có thể vẫn quá chuyên môn.

**Bước 3. Thêm ngữ cảnh:** "Viết hướng dẫn rửa tay bằng xà phòng, dán tại bồn rửa của phòng khám. Người đọc là bệnh nhân, nhiều người lớn tuổi. Dùng các bước đánh số."

Mô hình có cơ sở để chọn từ dễ hiểu và câu ngắn.

**Bước 4. Giữ độ phức tạp vừa phải:** thêm "Tối đa 6 bước, mỗi bước một câu". Hai ràng buộc này dễ làm theo và dễ kiểm tra.

**Bước 5. Kiểm tra và lặp lại:** chị Hà đếm số bước, đọc thử xem có từ khó không, rồi đối chiếu nội dung với hướng dẫn chuyên môn của phòng khám. Nếu còn từ "khử khuẩn" gây khó hiểu, chị yêu cầu thay bằng cách nói đời thường.

Mỗi vòng sửa đúng một điểm yếu nhìn thấy được, nên chị biết thay đổi nào tạo ra cải thiện.

## 8. Thực hành

**Đề bài:** Giả sử bạn hỗ trợ một cửa hàng bán đồ gốm trực tuyến. Chủ cửa hàng gõ vào chatbot: "Trả lời khách đi." Tình huống thật là một khách nhận chiếc bình bị nứt và muốn đổi. Cửa hàng cho đổi trong 7 ngày nếu có ảnh chụp sản phẩm. Hãy viết lại prompt, rồi nêu một cách tinh chỉnh tiếp sau khi đọc kết quả.

- [ ] Nêu rõ việc cần làm và dạng kết quả.
- [ ] Cung cấp đủ ngữ cảnh: sự cố và chính sách đổi hàng.
- [ ] Quy định giọng văn và độ dài vừa phải.
- [ ] Ngăn mô hình tự hứa điều cửa hàng không có.
- [ ] Đề xuất một lần sửa prompt tiếp theo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một prompt đạt yêu cầu:

"Soạn tin nhắn trả lời một khách hàng nhận chiếc bình gốm bị nứt và muốn đổi. Cửa hàng cho đổi trong 7 ngày nếu khách gửi ảnh sản phẩm. Mở đầu bằng việc nhận lỗi về sự cố, sau đó nói điều kiện đổi và đề nghị khách gửi ảnh. Giọng lịch sự, thân thiện, tối đa 5 câu. Không hứa hoàn tiền hay tặng quà."

Vì sao: prompt nêu việc cần làm, hoàn cảnh, chính sách, thứ tự ý, giọng văn, độ dài và giới hạn. Nếu tin nhắn đọc còn cứng, lần sau thêm "viết như nhân viên đang nhắn trực tiếp, tránh từ hành chính". Trước khi gửi, vẫn cần kiểm tra mô hình có nêu đúng mốc 7 ngày không.

</details>

## 9. Những lỗi thường gặp

- **Nhầm LLM với công cụ tìm kiếm** — công cụ tìm kiếm trả về tài liệu có sẵn, còn LLM sinh ra văn bản mới và có thể sai.
- **Nhầm viết prompt với tinh chỉnh** — prompt chỉ đổi đầu vào, tinh chỉnh huấn luyện thêm và làm thay đổi tham số.
- **Nhầm prompt dài với prompt rõ** — hãy xét từng chi tiết có giúp mô hình làm đúng việc không, thay vì đếm số chữ.
- **Nhầm văn trôi chảy với thông tin đúng** — cách diễn đạt tự tin không phải bằng chứng, số liệu và sự kiện vẫn cần kiểm chứng.

## 10. Giải thích bằng lời của bạn

1. Nếu giải thích LLM cho một người thân không học công nghệ, bạn sẽ dùng hình ảnh nào?
2. Vì sao thêm ngữ cảnh vào prompt lại làm câu trả lời thay đổi?
3. Hãy kể một việc hằng ngày của bạn mà LLM giúp được, và phần nào bạn vẫn phải tự kiểm tra.
4. Với công việc đó, khi nào chỉ cần sửa prompt, khi nào bạn nghĩ đến tinh chỉnh?

## 11. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về mô hình ngôn ngữ lớn (LLM)?

A. Một cơ sở dữ liệu lưu sẵn câu trả lời cho từng câu hỏi  
B. Một bộ quy tắc ngữ pháp do lập trình viên viết tay  
C. Một mô hình AI chuyên xử lý và tạo văn bản  
D. Một phần mềm chỉ dùng để dịch giữa hai ngôn ngữ  

**Đáp án:** C. **Giải thích:** LLM là mô hình AI chuyên về văn bản. Nó không tra câu trả lời lưu sẵn, không chạy bằng quy tắc viết tay, và dịch chỉ là một trong nhiều ứng dụng.

### Câu 2

LLM hiện đại dựa trên kiến trúc nào?

A. Mạng nơ-ron Transformer  
B. Cây quyết định nhiều nhánh  
C. Bảng tra cứu từ đồng nghĩa  
D. Hệ chuyên gia dựa trên luật  

**Đáp án:** A. **Giải thích:** LLM dựa trên mạng nơ-ron, cụ thể là Transformer. Cây quyết định, bảng tra cứu và hệ luật không phải nền tảng của LLM.

### Câu 3

Những việc nào là ứng dụng tiêu biểu của LLM? (chọn nhiều)

A. Tóm tắt một báo cáo dài thành vài ý chính  
B. Đo trực tiếp nhiệt độ trong phòng máy chủ  
C. Soạn nội dung quảng cáo cho sản phẩm mới  
D. Cấp nguồn điện dự phòng cho trung tâm dữ liệu  

**Đáp án:** A, C. **Giải thích:** Tóm tắt và tạo nội dung đều là việc xử lý, sinh văn bản. Đo nhiệt độ cần cảm biến, còn cấp điện là việc của thiết bị phần cứng.

### Câu 4

Đúng hay sai: Viết một prompt chi tiết hơn sẽ làm thay đổi các tham số bên trong LLM.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Prompt chỉ là đầu vào và ảnh hưởng đến câu trả lời hiện tại. Tham số thay đổi khi mô hình được huấn luyện hoặc tinh chỉnh.

### Câu 5

Giả sử bạn cần LLM giải thích lạm phát cho học sinh lớp 8. Prompt nào tốt nhất?

A. Hãy nói cho tôi mọi thứ về lạm phát, càng nhiều chi tiết và thuật ngữ chuyên ngành càng tốt  
B. Lạm phát là một chủ đề kinh tế quan trọng, bạn nghĩ sao về nó và những vấn đề liên quan  
C. Viết thật ngắn về kinh tế nhưng phải đầy đủ tất cả khái niệm, lịch sử và công thức  
D. Giải thích lạm phát cho học sinh lớp 8 trong 5 câu, có một ví dụ về giá ổ bánh mì  

**Đáp án:** D. **Giải thích:** D nêu rõ người đọc, độ dài và loại ví dụ. A không phù hợp trình độ, B không nói rõ cần gì, C chứa yêu cầu mâu thuẫn và quá rộng.

### Câu 6

Giả sử bản tóm tắt đầu tiên mà LLM trả về quá dài và nhiều từ khó. Bước tiếp theo hợp lý nhất là gì?

A. Gửi lại nguyên prompt nhiều lần cho đến khi tình cờ có bản vừa ý  
B. Sửa prompt, nêu giới hạn độ dài và trình độ người đọc rồi thử lại  
C. Tinh chỉnh ngay một mô hình riêng trước khi thử bất kỳ cách nào khác  
D. Kết luận rằng LLM không làm được việc tóm tắt và ngừng sử dụng nó  

**Đáp án:** B. **Giải thích:** Viết prompt là quá trình lặp: đọc kết quả, tìm điểm yếu và bổ sung yêu cầu. Gửi lại y nguyên không giải quyết nguyên nhân, tinh chỉnh ngay là quá tốn công, còn bỏ cuộc là quá sớm.

### Câu 7

Giả sử một công ty muốn LLM làm tốt một nhiệm vụ chuyên biệt, lặp lại hằng ngày, và prompt đã cải thiện nhiều lần vẫn chưa đạt. Nên cân nhắc cách nào?

A. Tinh chỉnh mô hình bằng dữ liệu của nhiệm vụ đó  
B. Viết toàn bộ prompt bằng chữ in hoa để nhấn mạnh  
C. Bỏ hết ngữ cảnh để mô hình tự do suy đoán nhiệm vụ  
D. Gộp thêm nhiều nhiệm vụ không liên quan vào một prompt  

**Đáp án:** A. **Giải thích:** Tinh chỉnh huấn luyện thêm mô hình cho một nhiệm vụ cụ thể. Chữ in hoa không bổ sung dữ liệu học, còn bỏ ngữ cảnh hoặc gộp việc không liên quan dễ làm kết quả kém đi.

### Câu 8

Vì sao một prompt rõ ràng vẫn không bảo đảm câu trả lời của LLM là đúng? Trả lời ngắn.

**Đáp án:** Prompt rõ ràng giúp mô hình hiểu đúng yêu cầu, nhưng mô hình sinh văn bản dựa trên quy luật đã học nên vẫn có thể viết ra thông tin sai một cách trôi chảy. Vì vậy người dùng cần kiểm chứng những nội dung quan trọng.

## 12. Tóm tắt kiến thức

- LLM là mô hình AI chuyên xử lý và tạo văn bản, dựa trên mạng nơ-ron Transformer và học từ dữ liệu lớn.
- GPT-3 có 175 tỷ tham số theo tài liệu khóa học; nhiều tham số tăng sức chứa nhưng không tự bảo đảm chất lượng.
- Tinh chỉnh là huấn luyện thêm cho nhiệm vụ cụ thể như chăm sóc sức khỏe hoặc tóm tắt.
- Ứng dụng chính gồm tạo nội dung, chatbot, dịch, tóm tắt và hỏi đáp; các họ nổi bật có GPT, Llama, PaLM.
- Prompt tốt nói rõ yêu cầu, có ngữ cảnh, phức tạp vừa đủ và được thử, sửa nhiều lần.
- Viết prompt không cần lập trình, nhưng kết quả vẫn phải được kiểm chứng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Nên tự đọc thêm: bài báo "Attention Is All You Need"; bài báo "Language Models are Few-Shot Learners"; các khái niệm token, zero-shot và few-shot prompting.

## 14. Bài học tiếp theo

Tiếp tục với [Embedding và fine-tuning](./02-embedding-va-fine-tuning.md). Bạn sẽ thấy máy biểu diễn ý nghĩa của văn bản bằng con số ra sao và hiểu kỹ hơn việc tinh chỉnh mô hình.
