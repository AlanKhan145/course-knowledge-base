---
id: "genai--04"
title: "Ôn tập: Hiểu AI tạo sinh"
description: "Sau bài này, người học hệ thống lại được các khái niệm nền tảng về AI tạo sinh và vận dụng chúng để trả lời câu hỏi, xử lý tình huống thường gặp."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "on-tap", "hoc-may", "chatgpt"]
objectives:
  - "Giải thích được AI tạo sinh là gì và khác với AI dự đoán, phân loại ở điểm nào"
  - "So sánh được trí tuệ nhân tạo, học máy và học sâu"
  - "Liệt kê được các yếu tố giúp AI tạo sinh hiệu quả cùng các rủi ro khi sử dụng"
  - "Vận dụng kiến thức của module để phân tích tình huống dùng ChatGPT"
prerequisites:
  - "Bài trước: Nguyên tắc để AI tạo sinh hiệu quả và trường hợp ChatGPT"
assessment: true
---

# Ôn tập: Hiểu AI tạo sinh

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các khái niệm của module thành một bức tranh thống nhất, rồi kiểm tra bằng câu hỏi và tình huống. Nắm chắc phần nền này, bạn sẽ học các thuật ngữ về mô hình ngôn ngữ lớn dễ hơn nhiều.

## 1. Tổng quan

Module này trả lời bốn câu hỏi. AI tạo sinh là gì và tác động đến công việc ra sao? Nó nằm ở đâu trong quan hệ giữa trí tuệ nhân tạo, học máy và học sâu? Cần gì để nó hoạt động hiệu quả? Và ChatGPT minh họa những điều đó như thế nào, kể cả về hạn chế?

Bài ôn tập giúp bạn làm ba việc:

- Nhớ lại thuật ngữ qua một bảng gọn.
- Phân biệt các cặp khái niệm hay bị lẫn.
- Tự kiểm tra bằng đề gồm câu chọn đáp án, đúng/sai, tính toán, tình huống và tự luận ngắn.

Bạn nên tự trả lời trước khi đọc dòng đáp án. Câu nào sai thì quay lại đúng bài liên quan.

## 2. Mục tiêu học tập

- [ ] Giải thích được AI tạo sinh bằng lời của mình và nêu ví dụ cho từng loại nội dung.
- [ ] So sánh được trí tuệ nhân tạo, học máy và học sâu.
- [ ] Liệt kê được các yếu tố giúp AI tạo sinh hiệu quả và các rủi ro cần kiểm soát.
- [ ] Phân tích được một tình huống dùng ChatGPT và chỉ ra chỗ cần kiểm chứng.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc xong các bài sau của module:

- [AI tạo sinh là gì và tác động của nó](./01-ai-tao-sinh-la-gi-va-tac-dong-cua-no.md)
- [AI, học máy và học sâu](./02-ai-hoc-may-va-hoc-sau.md)
- [Nguyên tắc để AI tạo sinh hiệu quả và trường hợp ChatGPT](./03-nguyen-tac-de-ai-tao-sinh-hieu-qua-va-truong-hop.md) (bài liền trước)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Trí tuệ nhân tạo"] --> B["Học máy"]
    B --> C["Học sâu"]
    C --> D["AI tạo sinh"]
    D --> E["Mô hình ngôn ngữ lớn"]
    E --> F["Ứng dụng ChatGPT"]
    G["Dữ liệu và tính toán"] --> D
    H["Ngữ cảnh và prompt"] --> F
    F --> I["Hạn chế và trách nhiệm"]
```

Trí tuệ nhân tạo là phạm vi rộng nhất. Học máy là một cách làm AI, còn học sâu là một nhánh của học máy. Các hệ AI tạo sinh hiện đại chủ yếu dựa trên học sâu, và mô hình ngôn ngữ lớn là loại chuyên về ngôn ngữ. Dữ liệu và sức tính toán là đầu vào để xây mô hình, còn ngữ cảnh và prompt quyết định bạn khai thác nó tốt đến đâu. Mọi ứng dụng đều đi kèm hạn chế và trách nhiệm của người dùng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Artificial Intelligence, AI** (trí tuệ nhân tạo) | Phát triển máy móc làm được việc đòi hỏi trí thông minh của con người | Chẩn đoán bệnh từ ảnh X-quang |
| **Machine Learning, ML** (học máy) | Dạy máy học từ dữ liệu để dự đoán, quyết định mà không cần lập trình sẵn từng quy tắc | Dự đoán giá bất động sản |
| **Deep Learning, DL** (học sâu) | Học máy dùng mạng nơ-ron nhiều lớp, lấy ý tưởng từ tế bào thần kinh trong não | Nhận diện quả táo trong ảnh |
| **Neural network** (mạng nơ-ron) | Các lớp đơn vị tính toán nối với nhau, lớp trước truyền kết quả cho lớp sau | Ảnh đi qua nhiều lớp rồi ra nhãn |
| **Generative AI** (AI tạo sinh) | AI tạo ra nội dung mới như văn bản, hình ảnh, âm thanh, video, mã nguồn | Viết một email mời họp |
| **Training data** (dữ liệu huấn luyện) | Dữ liệu dùng để mô hình học ra các quy luật | Bài báo, trang web, ảnh có chú thích |
| **Computing power** (sức mạnh tính toán) | Năng lực phần cứng để xử lý dữ liệu lớn và trả kết quả đủ nhanh | Cụm máy chủ huấn luyện mô hình |
| **Garbage in, garbage out** (đầu vào rác, đầu ra rác) | Chất lượng đầu vào quyết định chất lượng đầu ra | Dữ liệu giá cũ dẫn đến báo giá sai |
| **Context** (ngữ cảnh) | Thông tin đi kèm và các lượt trao đổi trước mà mô hình dựa vào để trả lời | Hỏi thủ đô, rồi hỏi "thời tiết ở đó" |
| **Large Language Model, LLM** (mô hình ngôn ngữ lớn) | Mô hình học từ lượng văn bản rất lớn để hiểu và tạo ngôn ngữ tự nhiên | Các mô hình GPT |
| **ChatGPT** | Ứng dụng trò chuyện của OpenAI, chạy trên mô hình ngôn ngữ lớn | Tóm tắt, dịch, viết nháp |
| **GPT, Generative Pre-trained Transformer** | Mô hình Transformer tạo sinh đã được huấn luyện trước | GPT-3, GPT-4 |
| **Transformer** | Kiến trúc mạng nơ-ron xét quan hệ giữa các phần trong chuỗi dữ liệu | Liên hệ đại từ với danh từ đứng trước |
| **Prompt** (câu lệnh đầu vào) | Nội dung bạn gửi cho mô hình để yêu cầu nó làm việc | "Viết lại đoạn này cho lịch sự" |
| **Prompt Engineering** (kỹ thuật viết prompt) | Cách xây dựng prompt để đạt kết quả mong muốn | Nêu rõ vai trò, mục tiêu, định dạng |
| **Bias** (thiên lệch) | Kết quả nghiêng lệch có hệ thống, thường do dữ liệu huấn luyện | Luôn mặc định kỹ sư là nam |
| **Hallucination** (ảo giác) | Mô hình tạo thông tin sai nhưng nghe rất thuyết phục | Bịa ra một cuốn sách không tồn tại |
| **Deepfake** (giả mạo bằng học sâu) | Ảnh, âm thanh, video giả giống thật do AI tạo ra hoặc chỉnh sửa | Giả giọng người quen để lừa tiền |
| **DALL-E** | Mô hình của OpenAI tạo hình ảnh từ mô tả bằng chữ | Vẽ một chú mèo dễ thương |
| **GitHub Copilot** | Công cụ AI hỗ trợ viết mã | Gợi ý thân hàm từ tên hàm |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> ChatGPT được gọi là một mô hình ngôn ngữ lớn. Chính xác hơn, đó là ứng dụng trò chuyện chạy trên các mô hình ngôn ngữ lớn.
> Ý "nội dung được tạo mới, không lấy từ tài liệu có sẵn" cũng cần hiểu có giới hạn. Mô hình học từ dữ liệu có sẵn, và đôi khi lặp lại gần nguyên văn một phần dữ liệu đó.

Một số thông tin về ChatGPT phản ánh thời điểm tài liệu khóa học được viết:

- GPT-3 được huấn luyện trên 570 GB văn bản.
- Kiến thức chỉ đến năm 2021.
- GPT-4 đi kèm khả năng tạo ảnh qua DALL-E.
- ChatGPT, hay công nghệ đứng sau nó, gắn với các sản phẩm Microsoft như Bing Search, Windows Copilot và Microsoft Teams.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Con số 570 GB là phần dữ liệu web Common Crawl sau khi lọc, không phải toàn bộ dữ liệu của GPT-3 (còn có sách, Wikipedia và nguồn khác).
> Mốc 2021 đã cũ: các phiên bản sau có dữ liệu mới hơn và có thể được nối với tìm kiếm web.
> Việc vẽ ảnh khi đó do DALL-E đảm nhận, được tích hợp vào ChatGPT, chứ không phải bản thân GPT-4 vẽ.

## 6. Ví dụ minh họa

Ba câu dưới đây lấy từ đề ở mục 8. Bạn có thể tự làm trước rồi đối chiếu.

### Làm mẫu câu 4: chọn nhiều

Đề hỏi những yếu tố nào giúp AI tạo sinh hiệu quả.

1. Nhớ lại ba trụ cột: dữ liệu, tính toán, tương tác theo ngữ cảnh.
2. Xét từng phương án một cách độc lập, vì câu này có thể có nhiều đáp án đúng.
3. "Dữ liệu đa dạng, chất lượng" (A), "sức tính toán đủ mạnh" (C) và "hiểu ngữ cảnh" (D) khớp đúng ba trụ cột.
4. Loại B: chỉ tăng khối lượng mà giữ cả dữ liệu sai, trùng lặp thì mô hình cũng học luôn cái sai.

### Làm mẫu câu 5: tình huống dữ liệu cũ

Chatbot của một cửa hàng báo giá sai vì được cấp bảng giá đã hết hạn.

1. Tìm nguyên nhân gốc: câu trả lời sai đúng theo dữ liệu được cấp. Vậy lỗi nằm ở đầu vào.
2. Loại A: thêm máy mạnh chỉ giúp trả lời nhanh hơn, giá vẫn cũ.
3. Loại B: viết prompt lịch sự hơn chỉ đổi giọng văn.
4. Loại D: cho chatbot nhớ hội thoại dài hơn không tạo ra bảng giá mới.
5. Còn lại C: cập nhật dữ liệu đầu vào.

### Làm mẫu câu 9: tính toán

Kho có 1.200 tài liệu, gồm 300 bản trùng lặp và 180 bản lỗi thời, hai nhóm không chồng nhau.

1. Số tài liệu bị loại (tính tay): $300 + 180 = 480$.
2. Số còn lại: $1200 - 480 = 720$.
3. Tỉ lệ còn lại:

$$\frac{720}{1200} = 60\%$$

Lưu ý đề hỏi phần còn lại, không phải phần bị loại. Phương án 40% là cái bẫy cho người đọc vội.

## 7. Những lỗi thường gặp

| Dễ nhầm | Cách phân biệt |
|---|---|
| AI, học máy, học sâu là một | Ba phạm vi lồng nhau: AI rộng nhất, học sâu hẹp nhất |
| AI tạo sinh và AI dự đoán | Một bên tạo nội dung mới, một bên gán nhãn hoặc ước lượng giá trị |
| ChatGPT và LLM | LLM là mô hình, ChatGPT là ứng dụng dùng mô hình |
| GPT và Transformer | Transformer là kiến trúc, GPT là một dòng mô hình dùng kiến trúc đó |
| Trả lời trôi chảy và trả lời đúng | Văn hay không bảo đảm sự thật, cần kiểm chứng |
| Nhiều dữ liệu và dữ liệu tốt | Cần cả lượng lẫn chất; dữ liệu rác nhiều thêm vẫn là rác |
| Nhớ hội thoại và học thêm kiến thức | Mô hình dùng lại các lượt trước làm ngữ cảnh, không tự huấn luyện lại sau mỗi câu |
| Bias và hallucination | Bias là nghiêng lệch có hệ thống, hallucination là bịa thông tin |

> [!WARNING] Cảnh báo
> Ngữ cảnh hội thoại có giới hạn. Cuộc trò chuyện quá dài có thể khiến mô hình bỏ sót chi tiết ở đầu. Với yêu cầu quan trọng, hãy nhắc lại thông tin then chốt.

## 8. Câu hỏi ôn tập

### Câu 1

Công việc nào dưới đây là ví dụ rõ nhất của AI tạo sinh?

A. Gắn nhãn một giao dịch thẻ là gian lận hoặc hợp lệ  
B. Soạn bản nháp email cảm ơn khách hàng từ vài ý chính  
C. Ước lượng giá một căn hộ từ diện tích và vị trí của nó  
D. Tìm và mở lại đúng tệp hợp đồng đã lưu trong máy tính  

**Đáp án:** B. **Giải thích:** Soạn email là tạo ra nội dung mới. A là phân loại, C là dự đoán một giá trị, D là truy xuất thứ đã có sẵn.

### Câu 2

Cách mô tả nào đúng về quan hệ giữa trí tuệ nhân tạo (AI), học máy (ML) và học sâu (DL)?

A. Học máy bao gồm trí tuệ nhân tạo, trí tuệ nhân tạo bao gồm học sâu  
B. Học sâu là phạm vi rộng nhất, chứa cả học máy lẫn trí tuệ nhân tạo  
C. Ba lĩnh vực tách biệt, mỗi lĩnh vực dùng một loại dữ liệu riêng  
D. Học sâu thuộc học máy, học máy thuộc trí tuệ nhân tạo  

**Đáp án:** D. **Giải thích:** Đây là ba phạm vi lồng nhau từ hẹp đến rộng. A và B đảo ngược thứ tự bao hàm. C sai vì ba khái niệm không tách rời nhau.

### Câu 3

Đúng hay sai: Mọi hệ thống trí tuệ nhân tạo đều bắt buộc phải dùng học sâu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Học sâu chỉ là một nhánh của học máy, và học máy chỉ là một cách làm AI. Một hệ thống chạy theo các luật do con người viết sẵn vẫn có thể được xếp vào AI.

### Câu 4

Những yếu tố nào giúp một hệ AI tạo sinh hoạt động hiệu quả? (chọn nhiều)

A. Dữ liệu huấn luyện đa dạng, đầy đủ và có chất lượng  
B. Gom càng nhiều dữ liệu càng tốt, giữ cả phần sai và trùng lặp  
C. Sức mạnh tính toán đủ để xử lý dữ liệu lớn  
D. Khả năng hiểu ngữ cảnh khi người dùng hỏi tiếp  

**Đáp án:** A, C, D. **Giải thích:** A, C, D ứng với ba trụ cột dữ liệu, tính toán và tương tác theo ngữ cảnh. B sai vì khối lượng lớn không bù được chất lượng kém.

### Câu 5

Giả sử chatbot của cửa hàng An Phát liên tục báo giá sai vì được cung cấp bảng giá đã hết hạn. Nên làm gì trước tiên?

A. Nâng cấp máy chủ để chatbot xử lý mỗi câu hỏi của khách nhanh hơn  
B. Sửa prompt để chatbot dùng giọng văn lịch sự và trả lời chi tiết hơn  
C. Cập nhật bảng giá mà chatbot đang dùng  
D. Cho chatbot ghi nhớ nhiều lượt hội thoại hơn với từng khách hàng  

**Đáp án:** C. **Giải thích:** Đầu vào sai thì đầu ra sai, nên phải sửa dữ liệu. A chỉ tăng tốc độ, B chỉ đổi cách diễn đạt, D không bổ sung giá mới.

### Câu 6

So với cách một đứa trẻ học nhận ra quả táo, việc máy học nhận diện quả táo thường có đặc điểm gì?

A. Máy thường cần rất nhiều ví dụ và nhiều sức tính toán hơn  
B. Máy chỉ cần xem một quả táo là nhận ra mọi quả táo trong mọi điều kiện  
C. Máy không cần dữ liệu vì lập trình viên đã mô tả sẵn mọi loại quả táo  
D. Máy tự nếm và cầm quả táo để rút ra đặc điểm giống như con người  

**Đáp án:** A. **Giải thích:** Máy dựa vào thuật toán để tìm mẫu từ lượng dữ liệu lớn. B phóng đại khả năng khái quát. C mô tả lập trình theo luật, không phải học máy. D sai vì máy chỉ học từ dữ liệu được cung cấp.

### Câu 7

Đúng hay sai: Một mô hình ngôn ngữ lớn có thể đưa ra thông tin sai bằng lời văn rất tự tin và thuyết phục.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là hiện tượng ảo giác (hallucination). Mô hình tạo chuỗi chữ hợp lý theo những gì đã học, nên văn trôi chảy không bảo đảm đúng sự thật.

### Câu 8

Ba chữ cái trong tên GPT là viết tắt của cụm nào?

A. General Purpose Technology  
B. Generative Processing Tool  
C. Global Pre-trained Translator  
D. Generative Pre-trained Transformer  

**Đáp án:** D. **Giải thích:** GPT là mô hình Transformer tạo sinh được huấn luyện trước. A là một thuật ngữ kinh tế học về công nghệ đa dụng. B và C là tên ghép không đúng.

### Câu 9

Một nhóm có 1.200 tài liệu để làm dữ liệu cho hệ thống AI. Trong đó 300 tài liệu là bản trùng lặp cần bỏ và 180 tài liệu khác đã lỗi thời. Hai nhóm này không chồng nhau. Sau khi loại cả hai, còn lại bao nhiêu phần trăm số tài liệu ban đầu?

A. 40%  
B. 75%  
C. 60%  
D. 85%  

**Đáp án:** C. **Giải thích:** Còn lại $1200 - 300 - 180 = 720$ tài liệu, tức $720 / 1200 = 60\%$. A là tỉ lệ bị loại, B chỉ trừ bản trùng lặp, D chỉ trừ bản lỗi thời.

### Câu 10

Những vấn đề nào cần cân nhắc khi đưa AI tạo sinh vào công việc? (chọn nhiều)

A. Thiên lệch trong kết quả do dữ liệu huấn luyện  
B. Quyền riêng tư, bảo mật và bản quyền của nội dung  
C. Nguy cơ nội dung giả mạo như deepfake  
D. Việc mô hình luôn từ chối tạo ra bất kỳ nội dung nào chưa từng có  

**Đáp án:** A, B, C. **Giải thích:** Đây là các rủi ro về đạo đức và trách nhiệm sử dụng. D sai vì tạo nội dung mới chính là chức năng của AI tạo sinh.

### Câu 11

Giả sử bạn Minh hỏi chatbot: "Thủ đô của Nhật Bản là gì?", nhận câu trả lời, rồi hỏi tiếp: "Ở đó có món gì nổi tiếng?". Chatbot hiểu "ở đó" là Tokyo. Khả năng nào đang được thể hiện?

A. Tự huấn luyện lại mô hình ngay sau câu hỏi đầu tiên của Minh  
B. Tạo hình ảnh minh họa từ mô tả bằng chữ của người dùng  
C. Dùng ngữ cảnh hội thoại để hiểu câu hỏi tiếp theo  
D. Tra cứu vị trí hiện tại của Minh để đoán nơi bạn ấy nhắc tới  

**Đáp án:** C. **Giải thích:** Lượt hỏi trước được đưa vào ngữ cảnh nên "ở đó" có nghĩa rõ ràng. A sai vì mô hình không huấn luyện lại sau mỗi câu. B không liên quan. D không cần thiết vì thông tin đã có trong hội thoại.

### Câu 12

Giả sử chị Lan hỏi một mô hình ngôn ngữ, không được kết nối công cụ tìm kiếm, về một sự kiện xảy ra sau khi dữ liệu huấn luyện của nó kết thúc. Chị nên hiểu thế nào?

A. Mô hình sẽ tự cập nhật tin mới ngay khi chị đặt câu hỏi  
B. Mô hình có thể không biết hoặc trả lời sai, cần kiểm tra nguồn mới  
C. Câu trả lời chắc chắn đúng nếu được viết dài và có nhiều chi tiết cụ thể  
D. Chỉ cần hỏi lại vài lần thì mô hình sẽ nhớ ra sự kiện đó chính xác  

**Đáp án:** B. **Giải thích:** Mô hình không có công cụ tra cứu chỉ biết những gì có trong dữ liệu huấn luyện và trong ngữ cảnh được cung cấp. A và D sai vì việc hỏi không thêm kiến thức. C nhầm độ dài với độ chính xác.

### Câu 13

Tự luận ngắn: Phân biệt học máy và học sâu trong tối đa ba câu.

**Đáp án:** Học máy là cách dạy máy học quy luật từ dữ liệu để dự đoán hoặc quyết định mà không lập trình sẵn từng quy tắc. Học sâu là một dạng học máy dùng mạng nơ-ron nhiều lớp, mỗi lớp xử lý rồi truyền thông tin cho lớp sau. Học sâu đặc biệt mạnh với dữ liệu phức tạp, nhưng thường cần nhiều dữ liệu và sức tính toán.

### Câu 14

Tự luận ngắn: Giả sử một trường học muốn dùng AI tạo sinh để soạn tài liệu học tập. Hãy nêu một lợi ích, một rủi ro và một biện pháp kiểm soát rủi ro đó.

**Đáp án:** Lợi ích: giáo viên soạn nháp bài đọc và câu hỏi nhanh hơn. Rủi ro: tài liệu có thể chứa thông tin sai do ảo giác. Biện pháp: giáo viên đối chiếu với sách và nguồn tin cậy, duyệt lại trước khi phát cho học sinh.

## 9. Tóm tắt kiến thức

- AI tạo sinh tạo ra nội dung mới: văn bản, hình ảnh, âm thanh, video, mã nguồn.
- Học sâu nằm trong học máy, học máy nằm trong trí tuệ nhân tạo.
- Lợi ích chính là tăng năng suất, giảm việc lặp lại, tiết kiệm chi phí và hỗ trợ nhiều ngành.
- Hiệu quả phụ thuộc vào dữ liệu lớn và chất lượng, sức tính toán và khả năng hiểu ngữ cảnh.
- ChatGPT nổi bật nhờ dữ liệu huấn luyện khổng lồ, kiến trúc Transformer và giao diện dễ dùng.
- Kiến thức có giới hạn thời điểm và câu trả lời có thể sai khi thiếu ngữ cảnh, nên cần kiểm chứng.
- Người dùng chịu trách nhiệm về thiên lệch, quyền riêng tư, bảo mật, bản quyền và nội dung giả mạo.

## 10. Bài học tiếp theo

Tiếp theo là [Mô hình ngôn ngữ lớn và kỹ năng viết prompt](../02-thuat-ngu/01-mo-hinh-ngon-ngu-lon-va-ky-nang-viet-prompt.md). Bạn sẽ đi sâu vào mô hình đứng sau các ứng dụng trò chuyện và cách đặt yêu cầu để nhận kết quả tốt hơn.
