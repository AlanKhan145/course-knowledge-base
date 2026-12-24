---
id: "genai--10"
title: "Ôn tập: Transformer và LLM"
description: "Sau bài này, bạn hệ thống lại được hành trình từ NLP đến Transformer, chọn đúng loại mô hình cho từng tác vụ và nhận diện các giới hạn của LLM."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "transformer", "nlp", "on-tap"]
objectives:
  - "Liệt kê đúng thứ tự bốn giai đoạn phát triển của NLP"
  - "Giải thích vai trò của attention, encoder, decoder, pre-training và fine-tuning"
  - "So sánh BERT, GPT, T5 và chọn mô hình phù hợp cho một tác vụ"
  - "Vận dụng hiểu biết về giới hạn của LLM để xử lý tình huống thực tế"
prerequisites:
  - "Bài trước: Sức mạnh và giới hạn của LLM"
assessment: true
---

# Ôn tập: Transformer và LLM

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các khái niệm của module thành một bức tranh chung: máy xử lý ngôn ngữ ra sao, Transformer thay đổi điều gì, LLM làm được và chưa làm được gì. Nắm chắc phần này giúp bạn chọn công cụ đúng và không tin AI quá mức khi đưa nó vào ứng dụng.

## 1. Tổng quan

Module này đi theo một mạch gồm ba chặng.

- **Chặng 1:** NLP phát triển từ các luật viết tay, qua thống kê và học máy, đến học sâu với Transformer.
- **Chặng 2:** Transformer dùng cơ chế attention, có hai khối là encoder và decoder, và là nền tảng của các mô hình như BERT, GPT, T5.
- **Chặng 3:** Các mô hình ngôn ngữ lớn (LLM) rất mạnh, nhưng vẫn có thể sai, bịa thông tin và tốn kém khi triển khai.

Bài ôn tập giúp bạn tự kiểm tra cả ba chặng. Hãy thử trả lời từng câu hỏi trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Kể lại được bốn giai đoạn của NLP và hạn chế khiến người ta chuyển sang cách làm mới.
- [ ] Giải thích được attention, encoder, decoder bằng một ví dụ của riêng bạn.
- [ ] Chọn được BERT, GPT hoặc T5 cho một tác vụ cụ thể và nêu lý do.
- [ ] Nhận ra lỗi ảo giác, thiên lệch và đề xuất cách kiểm tra đầu ra của LLM.

## 3. Kiến thức cần chuẩn bị

Trước khi làm đề, bạn nên đọc xong hai bài của module:

- [Từ NLP đến Transformer](./01-tu-nlp-den-transformer.md)
- [Sức mạnh và giới hạn của LLM](./02-suc-manh-va-gioi-han-cua-llm.md)

Bài liền trước là [Sức mạnh và giới hạn của LLM](./02-suc-manh-va-gioi-han-cua-llm.md). Nếu còn mơ hồ về embedding hoặc fine-tuning, hãy xem lại phần thuật ngữ cốt lõi trước khi tiếp tục.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["NLP xử lý ngôn ngữ"] --> B["Luật, thống kê, học máy"]
    B --> C["Transformer và attention"]
    C --> D["BERT dùng encoder"]
    C --> E["GPT dùng decoder"]
    C --> F["T5 dùng cả hai"]
    D --> G["Mô hình ngôn ngữ lớn"]
    E --> G
    F --> G
    G --> H["Sức mạnh"]
    G --> I["Giới hạn"]
```

NLP là bài toán gốc: giúp máy làm việc với ngôn ngữ con người. Mỗi giai đoạn sau ra đời để gỡ bớt điểm yếu của giai đoạn trước. Transformer dùng attention để liên hệ các phần của câu với nhau. BERT, GPT và T5 là ba cách lắp ghép encoder và decoder khác nhau. Khi được huấn luyện ở quy mô lớn, các kiến trúc này cho ra những mô hình ngôn ngữ mạnh, đi kèm những giới hạn cần kiểm soát.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **NLP** (xử lý ngôn ngữ tự nhiên) | Lĩnh vực của AI giúp máy hiểu, phân tích và tạo ra ngôn ngữ con người | Dịch máy, chatbot, tìm kiếm, tóm tắt |
| **Rule-based system** (hệ thống dựa trên quy tắc) | Xử lý ngôn ngữ bằng luật ngữ pháp viết tay, khó mở rộng | Dịch từng từ một, dễ sai ngữ cảnh |
| **Statistical NLP** (NLP thống kê) | Dùng xác suất rút ra từ dữ liệu thực tế | "apple" hay đi gần "iPhone" thì nhiều khả năng là tên công ty |
| **Machine learning** (học máy) | Mô hình tự học từ dữ liệu thay vì theo luật cố định | Naive Bayes, SVM phân loại thư rác |
| **RNN, LSTM** (mạng hồi quy) | Mạng nơ-ron đọc chuỗi lần lượt từng bước; LSTM giữ thông tin xa tốt hơn RNN thường | Đọc câu từ trái sang phải |
| **Transformer** | Kiến trúc mạng nơ-ron ra đời năm 2017, xử lý chuỗi dựa trên attention, thay cho RNN và LSTM ở nhiều tác vụ | Nền tảng của BERT, GPT, T5 |
| **Attention** (cơ chế chú ý) | Cho phép mô hình tập trung vào phần quan trọng của đầu vào khi xử lý mỗi vị trí | Phân biệt "táo" đang thích và "chuối" vừa mua |
| **Encoder** (bộ mã hóa) | Khối đọc đầu vào và biểu diễn ngữ cảnh của nó | Đọc câu "I love you" |
| **Decoder** (bộ giải mã) | Khối sinh đầu ra dựa trên ngữ cảnh đã có | Viết ra "Anh yêu em" |
| **Pre-training** (tiền huấn luyện) | Học trước từ lượng dữ liệu rất lớn, chưa gắn với một tác vụ hẹp | Học ngôn ngữ từ kho văn bản lớn |
| **Fine-tuning** (tinh chỉnh) | Huấn luyện thêm trên dữ liệu riêng để làm tốt một nhiệm vụ | Tinh chỉnh để phân loại phản hồi khách hàng |
| **BERT** (Bidirectional Encoder Representations from Transformers) | Mô hình chỉ dùng encoder, đọc ngữ cảnh cả bên trái lẫn bên phải | Phân loại văn bản, hiểu truy vấn tìm kiếm |
| **GPT** (Generative Pre-trained Transformer) | Mô hình chỉ dùng decoder, chuyên sinh văn bản | Viết bài, trò chuyện như ChatGPT |
| **T5** (Text-to-Text Transfer Transformer) | Mô hình dùng cả encoder và decoder, đưa mọi tác vụ NLP về dạng văn bản vào, văn bản ra | Dịch, tóm tắt, sinh câu hỏi |
| **Tokenization** (tách token) | Chia văn bản thành các đơn vị nhỏ để mô hình xử lý | "I love NLP" thành "I", "love", "NLP" |
| **Embedding** (vector nhúng) | Biểu diễn từ hoặc văn bản bằng vector số mang thông tin ngữ nghĩa | "vua" và "hoàng hậu" có vector liên quan nhau |
| **Masked Language Modeling** (MLM, mô hình ngôn ngữ che từ) | Cách huấn luyện: che một số token rồi cho mô hình đoán lại | "Tôi thích [MASK] vào mùa đông" |
| **Semantic search** (tìm kiếm ngữ nghĩa) | Tìm theo ý nghĩa, không chỉ khớp từ khóa | Hỏi cách làm pizza, ra bài hướng dẫn nướng bánh |
| **LLM** (mô hình ngôn ngữ lớn) | Mô hình được huấn luyện trên dữ liệu khổng lồ để xử lý và tạo văn bản | Dịch, tóm tắt, viết, hỗ trợ lập trình, phân tích dữ liệu |
| **Parameter** (tham số) | Con số bên trong mô hình được điều chỉnh khi huấn luyện | LLM có hàng tỷ tham số |
| **Hallucination** (ảo giác) | Mô hình sinh nội dung sai hoặc vô căn cứ nhưng nghe có vẻ hợp lý | Bịa ra tên một cuốn sách |
| **Bias** (thiên lệch) | Sự lệch có hệ thống, thường đến từ dữ liệu huấn luyện | Gợi ý nghề nghiệp theo định kiến giới |
| **AGI** (trí tuệ nhân tạo tổng quát) | Trí tuệ làm tốt được phần lớn nhiệm vụ trí óc như con người; LLM chưa được công nhận là đạt tới | Là mục tiêu còn đang tranh luận |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Phép loại suy quen thuộc trong không gian vector là "king" trừ "man" cộng "woman" gần với "queen", không phải "king" cộng "woman". Đây cũng chỉ là quan hệ xấp xỉ, thấy rõ ở một số bộ embedding từ.
>
> LSTM là mạng nơ-ron thuộc nhóm học sâu, dù thường được kể chung với giai đoạn học máy trước Transformer.
>
> MLM là mục tiêu huấn luyện (tiêu biểu ở BERT), không phải một ứng dụng cho người dùng cuối.

> [!NOTE] Lưu ý về BERT
> Việc ô tìm kiếm gợi ý nốt câu "địa điểm du lịch ở" không nên xem là ví dụ của BERT. Vai trò hợp lý của BERT trong tìm kiếm là hiểu ý của truy vấn để xếp hạng kết quả phù hợp hơn.

## 6. Ví dụ minh họa

Ba câu dưới đây thuộc loại dễ nhầm nhất trong đề. Bạn có thể tự làm trước rồi đối chiếu.

### Giải mẫu câu 6: chọn mô hình

Đề yêu cầu gán nhãn "khen" hoặc "chê" cho đánh giá sản phẩm, dùng mô hình chỉ có encoder.

1. Xác định đầu ra: một nhãn, không phải đoạn văn mới. Cần hiểu cả câu hơn là viết.
2. Đối chiếu ràng buộc "chỉ có encoder". GPT chỉ có decoder nên bị loại. T5 có cả hai khối nên cũng bị loại.
3. RNN không phải Transformer và không có đặc điểm đề nêu.
4. Còn lại BERT. Nó đọc ngữ cảnh hai chiều, hợp với câu như "không hề tệ", nơi từ đứng trước làm đổi nghĩa từ đứng sau.

### Giải mẫu câu 9: tính vector

Cho $\text{king} = (5, 9)$, $\text{man} = (5, 1)$, $\text{woman} = (1, 1)$.

1. Trừ từng thành phần: $\text{king} - \text{man} = (0, 8)$.
2. Cộng thêm woman: $(0, 8) + (1, 1) = (1, 9)$.
3. So với các phương án, kết quả là $(1, 9)$. Phương án $(11, 11)$ là do cộng cả ba vector. Phương án $(1, -7)$ là do tính man trừ king rồi cộng woman.

Các số này được đặt ra để tính tay. Embedding thật có rất nhiều chiều và kết quả chỉ gần đúng.

### Giải mẫu câu 13: phân biệt giới hạn và ưu điểm

Đây là câu chọn nhiều, nên xét từng phương án một.

1. "Luôn trả lời đúng vì dữ liệu lớn": sai, dữ liệu lớn vẫn chứa lỗi.
2. "Có thể mang theo thiên lệch": đúng, mô hình học cả cái lệch trong dữ liệu.
3. "Số tham số càng lớn càng dễ kiểm soát": ngược lại, hệ thống càng phức tạp càng khó kiểm soát.
4. "Có thể sinh thông tin vô căn cứ": đúng, đó là ảo giác.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Pre-training và fine-tuning | Pre-training học nền tảng trên dữ liệu rất lớn; fine-tuning học thêm cho một nhiệm vụ cụ thể, diễn ra sau |
| Encoder và decoder | Encoder lo biểu diễn đầu vào; decoder lo sinh đầu ra |
| BERT và GPT | BERT dùng encoder, nhìn hai phía; GPT dùng decoder, chỉ nhìn phần đứng trước khi sinh token tiếp theo |
| Tokenization và embedding | Tokenization cắt văn bản thành mảnh; embedding biến mỗi mảnh thành vector |
| Tìm theo từ khóa và tìm ngữ nghĩa | Từ khóa khớp chữ; ngữ nghĩa so độ gần về ý |
| LLM và AGI | LLM giỏi nhiều tác vụ ngôn ngữ, nhưng chưa phải trí tuệ tổng quát |

> [!WARNING] Token không phải lúc nào cũng là từ
> Ví dụ tách "I love NLP" thành ba từ là cách minh họa đơn giản. Nhiều LLM tách theo mảnh nhỏ hơn từ (subword), nên một từ có thể thành vài token.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> LLM không tự "truy cập thông tin". Nếu không được nối với công cụ tìm kiếm hay kho tài liệu, nó chỉ dựa vào những gì học được khi huấn luyện và nội dung bạn đưa vào, nên có thể thiếu thông tin mới.
>
> Khả năng mở rộng của LLM cũng có giới hạn: thêm dữ liệu và tài nguyên tính toán thường giúp mô hình tốt hơn, nhưng tốn kém và không bảo đảm hết lỗi. Mỗi mô hình còn bị chặn bởi độ dài ngữ cảnh nó xử lý được.
>
> Chi phí cao và khó triển khai là thách thức khi xây dựng, áp dụng LLM. Chúng không phải nguyên nhân trực tiếp của ảo giác. Ảo giác chủ yếu đến từ việc mô hình sinh chuỗi có xác suất hợp lý mà không tự kiểm chứng sự thật.

## 8. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về xử lý ngôn ngữ tự nhiên (NLP)?

A. Lĩnh vực thiết kế phần cứng giúp máy tính lưu trữ được nhiều văn bản hơn  
B. Lĩnh vực của AI giúp máy tính hiểu, phân tích và tạo ra ngôn ngữ con người  
C. Một ngôn ngữ lập trình có cú pháp gần giống tiếng Anh để con người dễ học  
D. Một cơ sở dữ liệu chứa toàn bộ quy tắc ngữ pháp của các ngôn ngữ phổ biến  

**Đáp án:** B. **Giải thích:** NLP là một nhánh của AI xử lý ngôn ngữ con người. A nói về phần cứng lưu trữ, C nói về ngôn ngữ lập trình, D chỉ giống một phần của cách làm dựa trên quy tắc.

### Câu 2

Thứ tự nào phản ánh đúng các giai đoạn phát triển của NLP?

A. Thống kê, dựa trên quy tắc, học máy, học sâu và Transformer  
B. Dựa trên quy tắc, học máy, thống kê, học sâu và Transformer  
C. Dựa trên quy tắc, thống kê, học máy, học sâu và Transformer  
D. Học máy, dựa trên quy tắc, thống kê, học sâu và Transformer  

**Đáp án:** C. **Giải thích:** NLP bắt đầu với luật viết tay, chuyển sang xác suất thống kê, rồi học máy, sau đó là học sâu và Transformer. A, B và D đảo sai thứ tự của ba giai đoạn đầu.

### Câu 3

Giả sử một hệ thống thấy từ "apple" thường xuất hiện gần "iPhone" trong dữ liệu, nên khi gặp ngữ cảnh đó nó hiểu "apple" là công ty công nghệ. Cách làm này tiêu biểu cho hướng nào?

A. Thống kê trên dữ liệu thực tế để ước lượng nghĩa theo ngữ cảnh  
B. Viết tay một luật ngữ pháp cố định cho riêng từng danh từ tiếng Anh  
C. Dịch lần lượt từng từ một mà không xét đến các từ đứng xung quanh  
D. Yêu cầu người dùng tự chọn nghĩa của từ trước khi hệ thống xử lý câu  

**Đáp án:** A. **Giải thích:** Hệ thống dựa vào tần suất các từ đi cùng nhau, đúng tinh thần thống kê. B là cách dựa trên quy tắc, C bỏ qua ngữ cảnh, D không để máy tự suy ra nghĩa.

### Câu 4

Cơ chế attention giúp Transformer làm điều gì?

A. Xóa các từ ít gặp khỏi câu để giảm lượng văn bản phải xử lý  
B. Bắt buộc mô hình đọc đúng từng từ một theo thứ tự như RNN truyền thống  
C. Thay thế hoàn toàn nhu cầu huấn luyện mô hình trên dữ liệu văn bản  
D. Tập trung vào những phần liên quan của đầu vào để nắm ngữ cảnh  

**Đáp án:** D. **Giải thích:** Attention gán mức chú ý khác nhau cho các phần của đầu vào. A không phải chức năng của nó, B là cách xử lý tuần tự mà Transformer tránh, C sai vì mô hình vẫn phải được huấn luyện.

### Câu 5

Trong một mô hình dịch Anh–Việt theo kiến trúc encoder–decoder, câu "I love you" được xử lý thế nào?

A. Encoder viết ra câu tiếng Việt, sau đó decoder đọc lại câu tiếng Anh  
B. Encoder biểu diễn ngữ cảnh câu tiếng Anh, decoder sinh câu tiếng Việt  
C. Decoder tách câu thành chữ cái, encoder ghép chữ cái thành tiếng Việt  
D. Encoder và decoder cùng tra từng từ trong một từ điển được soạn sẵn  

**Đáp án:** B. **Giải thích:** Encoder lo hiểu đầu vào, decoder lo sinh đầu ra. A đảo vai trò, C và D mô tả cách làm không thuộc kiến trúc này.

### Câu 6

Giả sử một cửa hàng trực tuyến muốn gán nhãn "khen" hoặc "chê" cho đánh giá sản phẩm, bằng một mô hình Transformer chỉ gồm encoder và đọc ngữ cảnh hai chiều. Họ nên chọn loại nào?

A. GPT, rồi để mô hình viết tiếp đoạn đánh giá của khách  
B. T5, vì mô hình này chuyển mọi tác vụ về dạng văn bản  
C. BERT, rồi tinh chỉnh trên các đánh giá đã gán nhãn  
D. RNN, vì mô hình này đọc đánh giá lần lượt từng từ  

**Đáp án:** C. **Giải thích:** BERT chỉ dùng encoder, đọc hai chiều và hợp với phân loại văn bản. GPT chỉ dùng decoder. T5 dùng cả encoder lẫn decoder. RNN không phải Transformer.

### Câu 7

Đặc điểm nào phân biệt T5 với BERT và GPT?

A. T5 dùng cả encoder và decoder, coi mọi tác vụ là văn bản vào, văn bản ra  
B. T5 chỉ dùng encoder và luôn trả về một nhãn phân loại cho mỗi câu đầu vào  
C. T5 chỉ dùng decoder và chỉ phục vụ việc trò chuyện nhiều lượt với người dùng  
D. T5 không dùng attention mà đọc chuỗi tuần tự giống như một mạng LSTM  

**Đáp án:** A. **Giải thích:** T5 đưa dịch, tóm tắt, sinh câu hỏi về cùng dạng sinh văn bản. B gần với cách dùng BERT để phân loại, C gần với GPT, D sai vì T5 là một Transformer.

### Câu 8

Những nhận định nào sau đây đúng? (chọn nhiều)

A. Tokenization chia văn bản thành các đơn vị nhỏ hơn để mô hình xử lý  
B. Embedding là thao tác xóa dấu câu trước khi đưa văn bản vào mô hình  
C. Masked Language Modeling che bớt token rồi cho mô hình đoán lại  
D. Tìm kiếm ngữ nghĩa chỉ trả về tài liệu chứa đúng nguyên văn câu hỏi  

**Đáp án:** A, C. **Giải thích:** A và C mô tả đúng hai kỹ thuật. B sai vì embedding biến từ hoặc văn bản thành vector số. D là khớp từ khóa nguyên văn, trái với tìm theo ý nghĩa.

### Câu 9

Cho các vector giả định hai chiều: king = (5, 9), man = (5, 1), woman = (1, 1). Kết quả của phép tính king − man + woman là gì?

A. (11, 11)  
B. (1, −7)  
C. (9, 9)  
D. (1, 9)  

**Đáp án:** D. **Giải thích:** king − man = (0, 8), cộng woman được (1, 9). A là cộng cả ba vector, B là tính man − king + woman, C là tính king + man − woman.

### Câu 10

Đúng hay sai: Khi biểu diễn một từ trong câu, BERT chỉ dùng được các từ đứng bên trái của từ đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** BERT đọc ngữ cảnh hai chiều, dùng cả các từ bên trái và bên phải.

### Câu 11

Đúng hay sai: Khi sinh văn bản, GPT dự đoán token tiếp theo dựa trên các token đứng trước nó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** GPT dùng decoder, sinh lần lượt từng token. Attention của nó được che để không nhìn vào phần chưa sinh ra.

### Câu 12

Giả sử trợ lý AI của một thư viện giới thiệu một cuốn sách kèm tên tác giả rất thuyết phục, nhưng cuốn sách đó không tồn tại. Cách xử lý phù hợp nhất là gì?

A. Tin câu trả lời vì mô hình viết trôi chảy và nêu chi tiết rất cụ thể  
B. Xem đây là ảo giác và đối chiếu với danh mục thật trước khi giới thiệu  
C. Hỏi lại cùng một câu nhiều lần, thấy giống nhau thì coi là đã xác minh  
D. Thêm vào prompt yêu cầu "không được sai" rồi bỏ bước kiểm tra thủ công  

**Đáp án:** B. **Giải thích:** Mô hình đã sinh thông tin vô căn cứ, nên phải kiểm chứng bằng nguồn đáng tin. A nhầm độ trôi chảy với độ đúng. C không đủ vì mô hình có thể lặp lại cùng một lỗi. D có thể không ngăn được ảo giác.

### Câu 13

Những nhận định nào về giới hạn của LLM là đúng? (chọn nhiều)

A. LLM luôn trả lời đúng vì được huấn luyện trên lượng dữ liệu khổng lồ  
B. LLM có thể mang theo lỗi và thiên lệch từ dữ liệu huấn luyện  
C. LLM càng có nhiều tham số thì con người càng dễ kiểm soát từng hành vi  
D. LLM có thể sinh ra thông tin không có căn cứ nhưng nghe hợp lý  

**Đáp án:** B, D. **Giải thích:** Thiên lệch dữ liệu và ảo giác là hai giới hạn chính. A sai vì dữ liệu lớn không bảo đảm đúng. C sai vì hàng tỷ tham số khiến việc kiểm soát khó hơn.

### Câu 14

Giả sử người dùng hỏi "Cách làm bánh pizza?" và hệ thống trả về bài "Hướng dẫn nướng pizza tại nhà", dù bài không chứa cụm "bánh pizza". Kỹ thuật nào giải thích đúng nhất?

A. So khớp từng ký tự giữa câu hỏi và tiêu đề của mọi bài viết  
B. Che ngẫu nhiên một từ trong câu hỏi rồi trả về bài viết dài nhất  
C. Tìm kiếm ngữ nghĩa bằng cách so độ gần giữa các embedding  
D. Tinh chỉnh lại toàn bộ mô hình mỗi khi có một câu hỏi mới gửi đến  

**Đáp án:** C. **Giải thích:** Câu hỏi và bài viết gần nhau về ý nên vector của chúng gần nhau. A sẽ khó tìm ra bài không trùng chữ, B không liên quan đến độ phù hợp, D tốn kém và không cần thiết cho việc tra cứu.

### Câu 15

Phân biệt pre-training và fine-tuning. Cho một ví dụ về fine-tuning.

**Đáp án:** Pre-training là giai đoạn mô hình học kiến thức ngôn ngữ chung từ lượng dữ liệu rất lớn. Fine-tuning huấn luyện tiếp mô hình đó trên dữ liệu chuyên biệt, ví dụ tinh chỉnh để phân loại phiếu hỗ trợ của một công ty theo phòng ban.

### Câu 16

Vì sao nói LLM rất hữu ích nhưng chưa phải AGI?

**Đáp án:** LLM phân tích thông tin nhanh, đề xuất được giải pháp cho nhiều vấn đề và triển khai được ở quy mô lớn. Tuy vậy nó còn hạn chế về sáng tạo và nhận thức sâu, có thể ảo giác và có thể thất bại với vấn đề nằm ngoài những gì đã học.

## 9. Tóm tắt kiến thức

- NLP đi từ luật viết tay, qua thống kê và học máy, đến học sâu và Transformer (ra đời năm 2017).
- Attention giúp mô hình liên hệ các phần liên quan trong chuỗi; encoder hiểu đầu vào, decoder sinh đầu ra.
- BERT dùng encoder, GPT dùng decoder, T5 dùng cả hai.
- Pre-training tạo nền tảng chung, fine-tuning chuyên môn hóa cho một nhiệm vụ.
- Tokenization, embedding, MLM và tìm kiếm ngữ nghĩa là các kỹ thuật bạn sẽ gặp lại khi làm ứng dụng.
- LLM mạnh ở nhiều tác vụ ngôn ngữ nhưng có thể sai, ảo giác, thiên lệch; luôn kiểm chứng đầu ra quan trọng.
- Theo tài liệu khóa học, LLM có hàng tỷ tham số và việc huấn luyện tốn hàng triệu USD, nên tổ chức cần chiến lược và hạ tầng rõ ràng khi triển khai.

## 10. Bài học tiếp theo

Bạn đã có nền tảng về mô hình. Bước tiếp theo là xem chúng được dùng thế nào trong công việc làm phần mềm: [AI tạo sinh trong phát triển phần mềm](../04-ung-dung/01-ai-tao-sinh-trong-phat-trien-phan-mem.md).
