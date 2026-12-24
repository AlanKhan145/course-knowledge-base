---
id: "genai--03"
title: "Nguyên tắc để AI tạo sinh hiệu quả và trường hợp ChatGPT"
description: "Sau bài này, bạn giải thích được ba yếu tố giúp AI tạo sinh hiệu quả và dùng chúng để phân tích điểm mạnh, hạn chế của ChatGPT."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "chatgpt", "du-lieu-huan-luyen", "ngu-canh-hoi-thoai"]
objectives:
  - "Giải thích vai trò của dữ liệu, sức mạnh tính toán và khả năng tương tác theo ngữ cảnh đối với AI tạo sinh"
  - "Liệt kê các chức năng, ứng dụng và lý do khiến ChatGPT nổi bật"
  - "Phân tích hai hạn chế của ChatGPT và chọn cách xử lý trong tình huống cụ thể"
  - "Vận dụng ba nguyên tắc để tìm nguyên nhân khi một trợ lý AI trả lời kém"
prerequisites:
  - "Bài trước: AI, học máy và học sâu"
assessment: true
---

# Nguyên tắc để AI tạo sinh hiệu quả và trường hợp ChatGPT

> [!SUMMARY] Tóm tắt nhanh
> AI tạo sinh hiệu quả khi có dữ liệu tốt và đủ lớn, năng lực tính toán mạnh và khả năng hiểu ngữ cảnh khi trò chuyện. ChatGPT là ví dụ quen thuộc để thấy ba yếu tố này tạo ra điều gì, và còn để lại những hạn chế nào.

## 1. Tổng quan

Cùng là công cụ AI tạo sinh, có công cụ trả lời sát ý, có công cụ trả lời lạc đề hoặc sai. Sự khác biệt thường bắt nguồn từ dữ liệu đã học, năng lực tính toán và cách hệ thống xử lý cuộc trò chuyện. Bài này nêu ba nguyên tắc đó, rồi soi chúng vào ChatGPT. Đây là bài nội dung cuối của phần "Hiểu AI tạo sinh", ngay trước bài ôn tập.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của dữ liệu, sức mạnh tính toán và khả năng tương tác theo ngữ cảnh.
- [ ] Liệt kê được chức năng, ứng dụng và lý do khiến ChatGPT nổi bật.
- [ ] Phân tích được hai hạn chế của ChatGPT và chọn cách xử lý phù hợp.
- [ ] Vận dụng được ba nguyên tắc để tìm nguyên nhân khi trợ lý AI trả lời kém.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [AI, học máy và học sâu](./02-ai-hoc-may-va-hoc-sau.md).

Hai ý cần nhớ:

- **Học máy** là cách để máy tính học quy luật từ dữ liệu, thay vì được lập trình từng quy tắc.
- **Học sâu** là nhánh của học máy dùng mạng nơ-ron nhiều lớp. AI tạo sinh hiện đại dựa nhiều vào học sâu.

## 4. Thử đoán trước

1. Nếu một mô hình được học từ rất nhiều văn bản nhưng phần lớn đầy lỗi, câu trả lời của nó sẽ ra sao?
2. Bạn hỏi "Thủ đô của Nhật Bản là gì?", rồi hỏi tiếp "Thời tiết ở đó thế nào?". Làm sao hệ thống biết "ở đó" là đâu?
3. Một chatbot chỉ học dữ liệu đến một mốc thời gian có thể trả lời về tin tức sáng nay không?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu: đầu vào rác, đầu ra rác

Nguyên tắc **garbage in, garbage out** (đầu vào rác thì đầu ra rác) nói rằng chất lượng dữ liệu đầu vào quyết định chất lượng kết quả đầu ra. Mô hình học quy luật từ những gì nó được đọc. Dữ liệu sai, lệch hoặc lộn xộn thì quy luật học được cũng vậy.

Dữ liệu tốt cần ba tính chất:

| Tính chất | Ý nghĩa | Ví dụ minh họa khi thiếu |
|---|---|---|
| Đa dạng | Nhiều chủ đề, văn phong, góc nhìn | Chỉ học văn bản pháp luật nên trò chuyện đời thường rất cứng |
| Phong phú | Nhiều cách diễn đạt, nhiều ví dụ cho cùng một ý | Chỉ hiểu câu hỏi viết đúng một kiểu |
| Đầy đủ | Bao phủ những phần kiến thức mà nhiệm vụ cần | Trợ lý bán hàng không biết chính sách đổi trả |

Bên cạnh chất lượng là **khối lượng**. Càng nhiều dữ liệu, mô hình càng có cơ hội học tốt và cho kết quả chính xác hơn.

### 5.2. Sức mạnh tính toán

Huấn luyện mô hình là lặp đi lặp lại việc đoán, so với đáp án rồi chỉnh các **tham số** (những con số bên trong mô hình). Dữ liệu càng lớn và mô hình càng lớn thì số phép tính càng nhiều. Vì vậy cần khả năng tính toán mạnh để:

- Xử lý khối lượng dữ liệu lớn.
- Đảm bảo hiệu suất trong thời gian ngắn, cả khi huấn luyện lẫn khi trả lời người dùng.

Phần cứng thường dùng là **GPU** (bộ xử lý đồ họa), vì nó làm được rất nhiều phép tính song song.

### 5.3. Tương tác theo ngữ cảnh

Người dùng mong đặt câu hỏi và nhận câu trả lời trực tiếp, không phải tự lọc một danh sách dài. Họ cũng mong hệ thống hiểu **ngữ cảnh** (context), tức những thông tin xung quanh giúp hiểu đúng câu đang hỏi.

Ví dụ: bạn hỏi thủ đô của một quốc gia, sau đó hỏi tiếp về thời tiết hoặc địa lý. Ở câu sau bạn không nhắc lại tên thành phố, nhưng hệ thống vẫn cần hiểu bạn đang nói về thủ đô vừa nêu.

Ba nguyên tắc ghép lại như sau:

| Nguyên tắc | Vai trò | Nếu yếu thì |
|---|---|---|
| Dữ liệu lớn và chất lượng | Yếu tố cốt lõi | Trả lời sai, lệch, nghèo nàn |
| Sức mạnh tính toán | Nền tảng để xử lý nhanh và hiệu quả | Huấn luyện khó khăn, phản hồi chậm |
| Tương tác theo ngữ cảnh | Nâng cao trải nghiệm người dùng | Người dùng phải lặp lại, câu trả lời lạc đề |

### 5.4. ChatGPT là gì và làm được gì

ChatGPT là sản phẩm của OpenAI, xây trên **Large Language Model** (LLM, mô hình ngôn ngữ lớn). LLM là mô hình được huấn luyện trên lượng văn bản rất lớn để xử lý và sinh ra ngôn ngữ.

Hai chức năng nền tảng là hiểu và tạo ra **ngôn ngữ tự nhiên** (ngôn ngữ con người dùng hằng ngày), và xử lý ngữ cảnh hội thoại để trả lời cho phù hợp. Ba điểm nổi bật:

- **Là một LLM:** xử lý ngôn ngữ con người rất tốt.
- **Tạo ngôn ngữ tự nhiên:** hiểu yêu cầu, trả lời bằng lối nói giống con người, phân tích câu hỏi hiệu quả và thường đưa ra câu trả lời đúng trọng tâm.
- **Xử lý ngữ cảnh hội thoại:** theo dõi lịch sử trò chuyện và trả lời dựa trên các câu trước, tương tự cách con người nói chuyện.

Nhờ đó ChatGPT có thể:

- Hiểu và phản hồi theo bối cảnh.
- Tạo văn bản như thơ, tiểu luận, bài báo, luận văn.
- Phân tích ngôn ngữ tự nhiên, dịch thuật và nhận diện cảm xúc. Giả sử bạn đưa câu "Đợi cả tuần mà hàng vẫn chưa tới", mô hình có thể nhận ra người viết đang không hài lòng.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> ChatGPT thường được gọi là một LLM. Nói chính xác hơn, ChatGPT là ứng dụng trò chuyện, còn LLM chạy bên trong là các mô hình GPT. Ứng dụng này có thể đổi sang mô hình mới theo thời gian.

### 5.5. Ứng dụng của ChatGPT và công nghệ liên quan

Tại thời điểm tài liệu khóa học được viết, các ứng dụng được nêu gồm:

- Bản dùng GPT-4 có thể tạo hình ảnh nhờ DALL-E.
- Công nghệ này được tích hợp vào sản phẩm Microsoft: Bing Search, Windows Copilot và Microsoft Teams.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> GPT-4 không tự vẽ ảnh: nó nhận văn bản, ảnh và sinh ra văn bản. Việc tạo ảnh khi đó do mô hình riêng là DALL-E đảm nhận. Các phiên bản sau đã đổi cách tạo ảnh. Sản phẩm của Microsoft dùng mô hình của OpenAI nhưng không phải là chính ứng dụng ChatGPT, và tên gọi, tính năng của chúng có thể đã thay đổi.

### 5.6. Vì sao ChatGPT nổi bật

**Dữ liệu huấn luyện khổng lồ.** Theo tài liệu khóa học, GPT-3 được huấn luyện trên 570GB văn bản từ Wikipedia, blog, bài báo và nhiều nguồn khác. Dữ liệu lớn giúp tăng độ chính xác và khả năng của mô hình.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Trong công bố về GPT-3, con số 570GB ứng với phần dữ liệu web Common Crawl sau khi lọc. Toàn bộ dữ liệu huấn luyện còn gồm các nguồn khác, trong đó có sách và Wikipedia.

**Kiến trúc Transformer.** GPT là viết tắt của **Generative Pre-trained Transformer**:

- **Generative** (tạo sinh): sinh ra nội dung mới.
- **Pre-trained** (được huấn luyện trước): học sẵn từ lượng lớn văn bản trước khi được tinh chỉnh cho việc cụ thể.
- **Transformer**: kiến trúc mạng nơ-ron có cơ chế **attention** (chú ý), cho phép xét mối liên hệ giữa các phần trong một đoạn văn. Một số bản dịch máy gọi là "Biến áp", nhưng nên giữ nguyên tên Transformer.

Kiến trúc này xử lý hiệu quả các tác vụ phức tạp như tạo văn bản. Ý tưởng Transformer cũng được dùng trong các mô hình tạo ảnh. Chi tiết về nó sẽ có ở phần Transformer và LLM của khóa.

**Giao diện thân thiện.** Người dùng mở một trang web đơn giản, gõ câu hỏi và nhận câu trả lời, không cần biết lập trình. Điều này đánh dấu một bước ngoặt trong việc đưa công nghệ AI đến với số đông.

## 6. Giải thích chi tiết

### Vì sao "nhiều dữ liệu" phải đi cùng "dữ liệu tốt"

Giả sử bạn dạy một mô hình trả lời câu hỏi nấu ăn. Thêm mười nghìn công thức đúng và khác nhau sẽ giúp ích. Thêm mười nghìn bản sao của một công thức ghi nhầm muối thành đường thì dữ liệu to ra, nhưng mô hình càng tin vào lỗi đó. Khối lượng chỉ phát huy tác dụng khi dữ liệu đủ đa dạng và đáng tin.

> [!TIP] Mẹo kiểm tra dữ liệu
> Trước khi nghĩ đến việc lấy thêm dữ liệu, hãy đọc thử một mẫu nhỏ. Tìm lỗi sai, bản trùng lặp, thông tin lỗi thời và những chủ đề còn thiếu.

### Mô hình "nhớ" cuộc trò chuyện bằng cách nào

Bản thân LLM không tự ghi nhớ giữa các lượt hỏi. Ở mỗi lượt, ứng dụng gửi cho mô hình câu hỏi mới kèm lịch sử trò chuyện. Mô hình đọc cả khối đó rồi mới trả lời.

```mermaid
flowchart LR
    A["Câu hỏi mới"] --> C["Ghép với lịch sử"]
    B["Lịch sử trò chuyện"] --> C
    C --> D["Mô hình ngôn ngữ"]
    D --> E["Câu trả lời"]
    E --> B
```

Đoạn mã sau mô phỏng việc ghép lịch sử. Nó không gọi mô hình thật.

```python
history = []

def build_input(question):
    history.append({"role": "user", "content": question})
    return list(history)

def save_answer(answer):
    history.append({"role": "assistant", "content": answer})

build_input("Thủ đô của Nhật Bản là gì?")
save_answer("Tokyo.")
model_input = build_input("Thời tiết ở đó thế nào?")

for message in model_input:
    print(message["role"], ":", message["content"])
```

Trong `model_input` có chữ "Tokyo", nên mô hình có cơ sở để hiểu "ở đó". Phần văn bản mô hình đọc được trong một lần có giới hạn, gọi là **context window** (cửa sổ ngữ cảnh). Cuộc trò chuyện quá dài có thể khiến phần đầu bị lược bớt hoặc tóm tắt. Một số ứng dụng còn có tính năng ghi nhớ giữa các cuộc trò chuyện, nhưng đó là phần do ứng dụng lưu rồi đưa lại cho mô hình.

### Hai hạn chế cần biết

**Giới hạn thời điểm của dữ liệu.** Theo tài liệu khóa học, ChatGPT chỉ có thông tin được huấn luyện đến năm 2021 và không biết các sự kiện sau đó. Mốc này gọi là **knowledge cutoff** (mốc cắt kiến thức).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mốc 2021 đúng với ChatGPT thời kỳ đầu. Các mô hình mới hơn có mốc muộn hơn, và ChatGPT có thể tìm kiếm trên web để lấy thông tin mới. Tuy vậy, mô hình nào cũng có mốc cắt kiến thức.

**Phụ thuộc vào ngữ cảnh.** Câu trả lời có thể sai nếu mô hình không hiểu rõ bối cảnh. Ví dụ minh họa: bạn hỏi "Con trỏ bị lỗi thì sửa sao?". "Con trỏ" có thể là con trỏ chuột hoặc con trỏ trong lập trình. Thiếu thông tin, mô hình có thể đoán nhầm.

> [!WARNING] Cảnh báo câu trả lời sai
> Câu trả lời trôi chảy chưa chắc đã đúng. LLM có thể viết ra thông tin sai với giọng rất tự tin. Với số liệu, y tế, pháp lý hoặc tiền bạc, hãy đối chiếu với nguồn đáng tin.

## 7. Ví dụ minh họa

Giả sử một cửa hàng xe đạp làm trợ lý AI trả lời khách. Một khách hỏi: "Xe mẫu X bảo hành bao lâu?" và nhận được thời hạn cũ. Khách hỏi tiếp: "Thế còn phanh thì sao?" và trợ lý giải thích về phanh ô tô.

**Bước 1: Kiểm tra dữ liệu.** Xem trợ lý được cung cấp tài liệu nào. Phát hiện tài liệu bảo hành cũ và mới cùng nằm trong kho. Lý do: đầu vào mâu thuẫn thì đầu ra khó đúng. Cách sửa: bỏ bản cũ, ghi ngày hiệu lực cho bản mới.

**Bước 2: Kiểm tra ngữ cảnh.** Câu "Thế còn phanh thì sao?" chỉ có nghĩa khi đi cùng câu trước. Phát hiện ứng dụng chỉ gửi câu mới nhất cho mô hình. Lý do: mô hình không thể dùng thứ nó không nhận được. Cách sửa: gửi kèm lịch sử, và nêu rõ đây là cửa hàng xe đạp.

**Bước 3: Kiểm tra tính toán.** Đo thời gian chờ khi nhiều khách hỏi cùng lúc. Nếu chậm, xem xét tăng tài nguyên hoặc dùng mô hình nhỏ hơn. Lý do: thêm máy giúp phản hồi nhanh nhưng không sửa được tài liệu sai.

**Bước 4: Thử lại** đúng hai câu hỏi ban đầu. Kết quả cần đạt: thời hạn bảo hành theo bản mới và câu trả lời về phanh của xe mẫu X.

## 8. Thực hành

**Đề bài.** Giả sử một trung tâm tiếng Anh dùng chatbot tư vấn khóa học. Học viên gặp ba vấn đề:

1. Chatbot báo lịch khai giảng của năm ngoái.
2. Sau khi trao đổi về khóa giao tiếp, học viên hỏi "Học phí bao nhiêu?" thì chatbot hỏi lại là khóa nào.
3. Vào giờ cao điểm, mỗi câu trả lời đến rất chậm.

Với mỗi vấn đề, hãy xác định nguyên tắc bị vi phạm, đề xuất cách sửa và cách kiểm tra lại.

- [ ] Gắn mỗi vấn đề với dữ liệu, tính toán hoặc ngữ cảnh.
- [ ] Đề xuất một cách sửa cụ thể cho từng vấn đề.
- [ ] Nêu một phép thử để biết đã sửa được.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. **Dữ liệu.** Lịch trong kho đã lỗi thời. Thay bằng lịch hiện hành và quy định người cập nhật. Phép thử: hỏi ngày khai giảng rồi so với lịch chính thức.
2. **Ngữ cảnh.** Lịch sử trò chuyện không được gửi kèm hoặc đã bị lược mất. Đưa lại lịch sử, hoặc lưu tên khóa đang trao đổi. Phép thử: hỏi về khóa giao tiếp, sau đó chỉ hỏi "Học phí bao nhiêu?".
3. **Tính toán.** Hệ thống không đủ sức phục vụ nhiều người cùng lúc. Tăng tài nguyên hoặc dùng mô hình nhẹ hơn. Phép thử: cho nhiều yêu cầu chạy đồng thời và đo thời gian chờ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu nhiều với dữ liệu tốt:** khối lượng nói về lượng, còn chất lượng nói về độ đúng, đa dạng và đầy đủ. Cần xét cả hai.
- **Nhầm ChatGPT với LLM nói chung:** ChatGPT là một sản phẩm trò chuyện dùng LLM. Còn nhiều LLM và ứng dụng khác.
- **Nhầm theo dõi ngữ cảnh với học thêm:** mô hình dùng được lịch sử vì lịch sử nằm trong đầu vào. Việc đó không làm thay đổi tham số của mô hình ngay lúc trò chuyện.
- **Nhầm câu trả lời trôi chảy với câu trả lời đúng:** văn phong tự nhiên không chứng minh nội dung chính xác. Cần kiểm chứng điều quan trọng.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. "Đầu vào rác thì đầu ra rác" nghĩa là gì? Tôi có ví dụ nào từ công việc của mình?
2. Vì sao dữ liệu lớn lại kéo theo nhu cầu tính toán lớn?
3. Làm sao chatbot hiểu được chữ "ở đó" trong câu hỏi tiếp theo?
4. ChatGPT nổi bật nhờ đâu, và khi nào tôi không nên tin ngay câu trả lời của nó?

## 11. Câu hỏi ôn tập

### Câu 1

Nguyên tắc "đầu vào rác thì đầu ra rác" trong AI tạo sinh muốn nói điều gì?

A. Máy tính càng yếu thì câu trả lời của mô hình càng chứa nhiều lỗi sai  
B. Chất lượng dữ liệu đầu vào quyết định chất lượng kết quả đầu ra  
C. Người dùng gõ câu hỏi càng dài thì mô hình càng dễ trả lời lạc đề  
D. Dữ liệu huấn luyện càng nhiều thì kết quả đầu ra càng khó kiểm soát  

**Đáp án:** B. **Giải thích:** Mô hình học quy luật từ dữ liệu, nên dữ liệu kém dẫn đến kết quả kém. A nói về phần cứng. C nói về độ dài câu hỏi, không phải ý của nguyên tắc. D sai vì dữ liệu nhiều và tốt thường giúp mô hình học tốt hơn.

### Câu 2

Giả sử người dùng hỏi một chatbot về thủ đô của Pháp, rồi hỏi tiếp: "Ở đó có sông nào?". Yếu tố nào giúp chatbot hiểu "ở đó" là Paris?

A. Lịch sử trò chuyện được đưa vào đầu vào của mô hình  
B. Mô hình được huấn luyện lại ngay sau câu hỏi đầu tiên  
C. Hệ thống được bổ sung thêm GPU giữa hai câu hỏi  
D. Mốc cắt kiến thức của mô hình được dời sang ngày hôm nay  

**Đáp án:** A. **Giải thích:** Mô hình hiểu "ở đó" nhờ đọc được câu hỏi và câu trả lời trước. B sai vì trò chuyện không làm mô hình huấn luyện lại tức thời. C giúp về tốc độ, không cung cấp ngữ cảnh. D không liên quan đến việc tham chiếu trong hội thoại.

### Câu 3

Những tính chất nào được dùng để mô tả dữ liệu tốt cho AI tạo sinh? (chọn nhiều)

A. Đa dạng về chủ đề và cách diễn đạt  
B. Lặp lại cùng một mẫu càng nhiều lần càng tốt  
C. Đầy đủ những phần kiến thức mà nhiệm vụ cần  
D. Phong phú, có nhiều ví dụ khác nhau  

**Đáp án:** A, C, D. **Giải thích:** Đa dạng, phong phú và đầy đủ là ba tính chất của dữ liệu tốt. B sai vì bản trùng lặp làm dữ liệu to ra mà không thêm thông tin, còn có thể khiến mô hình lệch.

### Câu 4

Vì sao AI tạo sinh cần khả năng tính toán mạnh?

A. Để dữ liệu sai trong tập huấn luyện tự động được sửa thành đúng  
B. Để mô hình biết được các sự kiện xảy ra sau mốc cắt kiến thức  
C. Để người dùng không cần cung cấp ngữ cảnh khi đặt câu hỏi  
D. Để xử lý lượng dữ liệu lớn và đảm bảo hiệu suất trong thời gian ngắn  

**Đáp án:** D. **Giải thích:** Huấn luyện và phục vụ mô hình cần rất nhiều phép tính. A sai vì tốc độ tính không sửa dữ liệu. B sai vì thông tin mới phải được đưa vào qua huấn luyện hoặc tra cứu. C sai vì máy mạnh không đoán được điều người dùng không nói.

### Câu 5

Trong cụm "Generative Pre-trained Transformer", từ "Pre-trained" nghĩa là gì?

A. Mô hình sinh ra nội dung mới thay vì chỉ phân loại nội dung có sẵn  
B. Mô hình được huấn luyện trước trên lượng lớn dữ liệu  
C. Mô hình dùng cơ chế attention để liên hệ các phần của đoạn văn  
D. Mô hình được người dùng tự huấn luyện trước mỗi lần đặt câu hỏi  

**Đáp án:** B. **Giải thích:** "Pre-trained" là được huấn luyện trước. A là nghĩa của "Generative". C mô tả đặc điểm của Transformer. D sai vì người dùng không huấn luyện mô hình trước mỗi câu hỏi.

### Câu 6

Đúng hay sai: Một chatbot trả lời bằng văn phong tự nhiên và tự tin thì chắc chắn thông tin trong câu trả lời là chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** LLM có thể viết trôi chảy nhưng sai, nhất là khi thiếu ngữ cảnh hoặc hỏi về sự kiện sau mốc cắt kiến thức. Thông tin quan trọng cần được đối chiếu.

### Câu 7

Giả sử một nhân viên dùng chatbot không có khả năng tra cứu web để hỏi về một sự kiện vừa xảy ra sáng nay. Cách làm nào hợp lý nhất?

A. Hỏi lại nhiều lần cho đến khi các câu trả lời của chatbot giống nhau  
B. Yêu cầu chatbot trả lời bằng giọng văn chắc chắn và thật chi tiết  
C. Cung cấp tài liệu đáng tin về sự kiện đó rồi yêu cầu trả lời dựa trên tài liệu  
D. Mở một cuộc trò chuyện mới để chatbot tự cập nhật dữ liệu huấn luyện  

**Đáp án:** C. **Giải thích:** Sự kiện mới nằm ngoài dữ liệu huấn luyện, nên cần đưa thông tin vào ngữ cảnh. A sai vì các câu trả lời giống nhau vẫn có thể cùng sai. B chỉ đổi giọng văn. D sai vì mở cuộc trò chuyện mới không cập nhật mô hình.

### Câu 8

Vì sao ChatGPT nổi bật? Hãy nêu ba lý do và giải thích ngắn từng lý do.

**Đáp án:** Thứ nhất, mô hình được huấn luyện trên lượng dữ liệu rất lớn nên có khả năng ngôn ngữ rộng. Thứ hai, nó dựa trên kiến trúc Transformer, xử lý hiệu quả mối liên hệ trong văn bản. Thứ ba, giao diện web đơn giản giúp người không biết lập trình chỉ cần nhập câu hỏi là dùng được.

## 12. Tóm tắt kiến thức

- AI tạo sinh cần dữ liệu đa dạng, phong phú, đầy đủ và đủ lớn. Đầu vào rác thì đầu ra rác.
- Sức mạnh tính toán là nền tảng để xử lý dữ liệu lớn và phản hồi nhanh.
- Người dùng mong nhận câu trả lời trực tiếp, hiểu được ngữ cảnh của các câu hỏi nối tiếp.
- ChatGPT của OpenAI dựa trên LLM, có thể viết, dịch, phân tích ngôn ngữ và nhận diện cảm xúc.
- ChatGPT nổi bật nhờ dữ liệu khổng lồ, kiến trúc Transformer và giao diện dễ dùng.
- Hai hạn chế cần nhớ: mốc cắt kiến thức và khả năng trả lời sai khi hiểu chưa đúng bối cảnh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Nên tự đọc thêm: bài báo "Language Models are Few-Shot Learners" về GPT-3; bài báo "Attention Is All You Need" về Transformer; các khái niệm data quality, context window, knowledge cutoff, hallucination.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Hiểu AI tạo sinh](./04-on-tap-hieu-ai-tao-sinh.md). Bài ôn giúp bạn nối các ý về AI tạo sinh, học máy, học sâu và ba nguyên tắc vừa học trước khi sang phần thuật ngữ.
