---
id: "genai--07"
title: "Ôn tập: Thuật ngữ cốt lõi"
description: "Sau bài này, bạn giải thích và phân biệt được LLM, prompt, embedding, fine-tuning và chọn đúng cách dùng chúng trong tình huống cụ thể."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "prompt-engineering", "embedding", "fine-tuning"]
objectives:
  - "Giải thích được LLM, prompt, token, embedding và fine-tuning bằng lời của mình"
  - "So sánh được ba cách fine-tuning: tự giám sát, có giám sát và học tăng cường"
  - "Vận dụng được các nguyên tắc viết prompt để sửa một prompt mơ hồ"
  - "Phân biệt được khi nào nên sửa prompt và khi nào nên fine-tuning"
prerequisites:
  - "Bài trước: Embedding và fine-tuning"
assessment: true
---

# Ôn tập: Thuật ngữ cốt lõi

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các thuật ngữ về LLM, prompt, embedding và fine-tuning vào một bức tranh chung, rồi kiểm tra bằng câu hỏi. Nắm chắc chúng, bạn sẽ đọc các phần về Transformer và ứng dụng dễ hơn nhiều.

## 1. Tổng quan

Module này trả lời bốn câu hỏi. Mô hình ngôn ngữ lớn là gì? Làm sao ra yêu cầu để nó trả lời đúng ý? Máy tính biểu diễn văn bản bằng con số ra sao? Làm sao điều chỉnh một mô hình có sẵn cho việc riêng của mình?

Bài ôn tập giúp bạn làm ba việc:

- Tra lại định nghĩa trong một bảng duy nhất.
- Thấy các khái niệm nối với nhau thế nào.
- Tự kiểm tra bằng câu hỏi chọn đáp án, đúng/sai, tính tay, tình huống và tự luận ngắn.

Hãy thử trả lời từng câu trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Giải thích được LLM, prompt, token, embedding và fine-tuning bằng lời của mình.
- [ ] So sánh được ba cách fine-tuning.
- [ ] Sửa được một prompt mơ hồ thành prompt rõ ràng.
- [ ] Chọn được giữa sửa prompt và fine-tuning trong một tình huống.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong các bài sau của module:

- [Mô hình ngôn ngữ lớn và kỹ năng viết prompt](./01-mo-hinh-ngon-ngu-lon-va-ky-nang-viet-prompt.md)
- [Embedding và fine-tuning](./02-embedding-va-fine-tuning.md), cũng là bài ngay trước bài ôn này.

Bạn không cần biết lập trình để làm phần câu hỏi. Câu tính tay chỉ cần phép nhân, phép cộng và căn bậc hai.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Dữ liệu văn bản lớn"] --> B["Huấn luyện trước"]
    B --> C["LLM nền tảng dùng Transformer"]
    D["Prompt của người dùng"] --> E["Chia thành token"]
    E --> F["Embedding dạng vector số"]
    F --> C
    C --> G["Dự đoán từng token tiếp theo"]
    H["Dữ liệu của miền riêng"] --> I["Fine-tuning"]
    I --> C
```

LLM nền tảng được tạo ra bằng cách huấn luyện trên lượng văn bản rất lớn. Khi bạn gửi prompt, văn bản được chia thành token, mỗi token được đổi thành một vector số gọi là embedding. Mô hình xử lý các vector này theo ngữ cảnh rồi sinh câu trả lời từng token một. Fine-tuning dùng thêm dữ liệu của một miền hay một nhiệm vụ để điều chỉnh chính mô hình đó. Prompt thì chỉ thay đổi đầu vào, không thay đổi mô hình.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Large Language Model, LLM** (mô hình ngôn ngữ lớn) | Loại mô hình AI chuyên xử lý và tạo văn bản | Tóm tắt một báo cáo dài |
| **neural network** (mạng nơ-ron) | Mô hình gồm nhiều lớp phép tính, học bằng cách chỉnh các trọng số theo dữ liệu | Nền tảng của LLM |
| **Transformer** (mạng bộ chuyển đổi) | Kiến trúc mạng nơ-ron mà LLM dựa vào, xét quan hệ giữa các token trong ngữ cảnh | Liên hệ từ "nó" với danh từ đứng trước |
| **parameter** (tham số) | Con số bên trong mô hình được điều chỉnh khi huấn luyện | GPT-3 có 175 tỷ tham số |
| **training** (huấn luyện) | Cho mô hình học từ lượng dữ liệu lớn để nắm ngôn ngữ, ngữ cảnh và ý nghĩa | Học đoán từ tiếp theo trong câu |
| **foundation model** (mô hình nền tảng) | Mô hình đã huấn luyện trước, dùng làm điểm xuất phát cho nhiều nhiệm vụ | Một LLM đa dụng trước khi tinh chỉnh |
| **GPT, Llama, PaLM** | Các họ LLM nổi bật; PaLM là tên tại thời điểm tài liệu khóa học | GPT đứng sau ChatGPT |
| **prompt** (lời nhắc) | Câu hỏi hoặc đầu vào bạn đưa cho hệ thống AI để nhận phản hồi mong muốn | "Giải thích trí tuệ nhân tạo, kèm ví dụ trong y tế" |
| **prompt engineering** (kỹ năng viết prompt) | Cách viết yêu cầu rõ, cụ thể, rồi thử và chỉnh để có phản hồi chính xác, phù hợp | Thêm đối tượng đọc và độ dài mong muốn |
| **context** (ngữ cảnh) | Thông tin xung quanh giúp xác định nghĩa và hướng câu trả lời | "Đường" trong nấu ăn khác "đường" trong giao thông |
| **token** (đơn vị văn bản) | Mảnh văn bản mà mô hình xử lý: một từ, một phần từ hoặc dấu câu | Câu "Tôi ăn kem." được cắt thành nhiều mảnh |
| **embedding** (biểu diễn số) | Dạng đại diện bằng số của văn bản, mang thông tin về nghĩa và quan hệ | "Mèo" và "chó" có vector gần nhau hơn "mèo" và "hóa đơn" |
| **fine-tuning** (tinh chỉnh) | Điều chỉnh một mô hình đã huấn luyện để làm tốt nhiệm vụ cụ thể hơn | Tinh chỉnh để tóm tắt hồ sơ y tế |
| **self-supervised fine-tuning** (tinh chỉnh tự giám sát) | Đưa nhiều dữ liệu của miền; mô hình học bằng cách đoán phần bị thiếu | Cho đọc kho văn bản pháp lý |
| **supervised fine-tuning** (tinh chỉnh có giám sát) | Học từ dữ liệu có nhãn, gồm cặp đầu vào và đầu ra mong muốn | Cặp "email khách" và "câu trả lời chuẩn" |
| **reinforcement learning** (học tăng cường) | Học từ phản hồi: đầu ra tốt được điểm cao, đầu ra kém được điểm thấp | Người đánh giá chấm câu trả lời |

LLM thường được dùng để tạo nội dung cho marketing và quảng cáo, làm bot trò chuyện hỗ trợ khách hàng, dịch ngôn ngữ, tóm tắt văn bản và hỏi đáp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tách token không phải là dịch: câu "Tôi ăn kem" không biến thành các từ tiếng Anh "I, eat, ice, cream". Token là các mảnh của chính câu tiếng Việt, và cách cắt tùy vào từng mô hình.
> LLM không chỉ tìm embedding gần nhất để chọn từ kế tiếp. Nó tính xác suất cho các token có thể đứng tiếp theo, rồi chọn một token theo xác suất đó.
> Fine-tuning thường cần thử nhiều lần với dữ liệu và thiết lập huấn luyện, nhưng không bắt buộc đổi kiến trúc mô hình.
> Nhiều tham số hơn có thể tăng năng lực, nhưng không bảo đảm mô hình tốt hơn. Dữ liệu và cách huấn luyện cũng quyết định.
> Google đã chuyển từ PaLM sang dòng mô hình Gemini.

## 6. Ví dụ minh họa

### Làm mẫu câu 6: tính độ tương đồng cosine

Đề cho hai vector $a = (3, 4)$ và $b = (4, 3)$. Độ tương đồng cosine đo mức cùng hướng của hai vector:

$$\cos(a, b) = \frac{a \cdot b}{\lVert a \rVert \, \lVert b \rVert}$$

1. Tích vô hướng: $3 \times 4 + 4 \times 3 = 24$.
2. Độ dài của $a$: $\sqrt{9 + 16} = 5$. Độ dài của $b$: $\sqrt{16 + 9} = 5$.
3. Chia: $24 / (5 \times 5) = 0{,}96$.

Loại phương án sai: 24 là tích vô hướng chưa chia cho độ dài. 0,24 không tương ứng với phép chia cho 25. 1,00 chỉ đúng khi hai vector cùng hướng, mà $(3, 4)$ và $(4, 3)$ lệch hướng nhau.

Bạn có thể kiểm tra lại bằng vài dòng Python:

```python
from math import sqrt

a = (3, 4)
b = (4, 3)
dot = sum(x * y for x, y in zip(a, b))
len_a = sqrt(sum(x * x for x in a))
len_b = sqrt(sum(y * y for y in b))
print(dot / (len_a * len_b))
```

### Làm mẫu câu 7: nhận ra kiểu fine-tuning

Đề mô tả một công ty có sẵn các cặp gồm câu hỏi của khách và câu trả lời đúng chuẩn. Hãy tìm dấu hiệu trong dữ liệu:

1. Có đầu vào và đầu ra mong muốn đi thành cặp: đây là dữ liệu có nhãn.
2. Tự giám sát không có đầu ra do người soạn; mô hình tự đoán phần bị che trong văn bản.
3. Học tăng cường cần điểm số cho đầu ra mà mô hình sinh ra, đề không nhắc tới.
4. Huấn luyện từ đầu không phải fine-tuning.

Kết luận: tinh chỉnh có giám sát.

### Làm mẫu câu 12: sửa prompt hay fine-tuning

Câu trả lời quá chung chung, trong khi prompt chỉ có vài chữ. Nguyên nhân dễ thấy nhất là mô hình thiếu ngữ cảnh. Bổ sung ngữ cảnh và yêu cầu đầu ra tốn ít công, thử được ngay. Fine-tuning cần dữ liệu và nhiều vòng thử, nên để sau khi prompt tốt vẫn không đạt. Tăng số tham số hay huấn luyện từ đầu đều không phải việc một người dùng cần làm cho tình huống này.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Prompt engineering và fine-tuning | Prompt đổi đầu vào, mô hình giữ nguyên. Fine-tuning cập nhật tham số của mô hình. |
| Token và từ | Một từ có thể gồm một hoặc nhiều token. Dấu câu cũng có thể là token. |
| Token và embedding | Token là mảnh văn bản. Embedding là vector số đại diện cho nó. |
| Huấn luyện ban đầu và fine-tuning | Huấn luyện ban đầu tạo mô hình nền tảng. Fine-tuning bắt đầu từ mô hình đã có. |
| Tự giám sát và có giám sát | Tự giám sát lấy đáp án từ chính văn bản. Có giám sát cần cặp đầu vào, đầu ra được chuẩn bị sẵn. |
| Trả lời trôi chảy và trả lời đúng | LLM có thể viết rất mạch lạc nhưng sai sự thật, nên cần kiểm chứng. |

> [!WARNING] Cảnh báo
> Fine-tuning không tạo ra mô hình từ con số không, và vẫn cần dữ liệu. Cách làm hiệu quả cho một nhiệm vụ chưa chắc hợp với nhiệm vụ hay tập dữ liệu khác.

## 8. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về mô hình ngôn ngữ lớn (LLM)?

A. Một cơ sở dữ liệu lưu sẵn mọi câu trả lời và tra theo từ khóa  
B. Một mô hình AI chuyên xử lý và tạo văn bản  
C. Một bộ quy tắc ngữ pháp do con người viết tay cho từng ngôn ngữ  
D. Một phần mềm chỉ dịch văn bản giữa hai ngôn ngữ cố định  

**Đáp án:** B. **Giải thích:** LLM học từ dữ liệu lớn để xử lý và sinh văn bản. A sai vì mô hình không tra một kho câu trả lời có sẵn. C sai vì nó học từ dữ liệu chứ không chạy theo luật viết tay. D sai vì dịch chỉ là một trong nhiều ứng dụng.

### Câu 2

Giả sử chị Hà cần một đoạn giới thiệu sản phẩm trà thảo mộc để đăng trang bán hàng. Prompt nào phù hợp nhất?

A. "Viết cho tôi một bài thật hay về trà."  
B. "Trà thảo mộc là gì? Hãy trả lời càng nhiều càng tốt, về mọi khía cạnh bạn biết."  
C. "Viết đoạn giới thiệu khoảng 80 từ cho trà hoa cúc, khách là dân văn phòng, giọng nhẹ nhàng."  
D. "Quảng cáo trà."  

**Đáp án:** C. **Giải thích:** C nêu rõ nhiệm vụ, sản phẩm, độ dài, người đọc và giọng văn. A và D quá mơ hồ. B hỏi kiến thức chung, lại mở rộng không giới hạn, không đúng nhu cầu viết đoạn giới thiệu.

### Câu 3

Những việc nào là nguyên tắc tốt khi viết prompt? (chọn nhiều)

A. Nói rõ dạng phản hồi mong muốn  
B. Nhồi thật nhiều yêu cầu phức tạp vào một câu để tiết kiệm lượt hỏi  
C. Cung cấp ngữ cảnh hoặc thông tin nền liên quan  
D. Thử, đọc kết quả rồi chỉnh prompt nhiều lần  

**Đáp án:** A, C, D. **Giải thích:** Yêu cầu rõ, có ngữ cảnh và được tinh chỉnh lặp lại cho kết quả sát hơn. B sai vì cần cân bằng giữa đơn giản và phức tạp; một câu nhồi quá nhiều ý khiến mô hình dễ bỏ sót hoặc hiểu nhầm.

### Câu 4

Đúng hay sai: LLM hiểu văn bản trực tiếp bằng chữ, giống hệt cách con người hiểu nghĩa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình xử lý con số. Văn bản được chia thành token và đổi thành vector. Các con số này phản ánh được nhiều quan hệ về nghĩa, nhưng đó không phải là sự hiểu giống con người.

### Câu 5

Trình tự nào mô tả đúng cách văn bản đi vào một LLM?

A. Văn bản, điểm số của người dùng, token, embedding  
B. Văn bản, embedding, token, mạng Transformer  
C. Văn bản, mạng Transformer, token, embedding đầu vào  
D. Văn bản, token, embedding, mạng Transformer  

**Đáp án:** D. **Giải thích:** Văn bản được cắt thành token, mỗi token được đổi thành embedding, rồi mạng Transformer xử lý theo ngữ cảnh. A chèn điểm số vốn chỉ liên quan đến việc huấn luyện theo phản hồi. B và C đảo thứ tự các bước.

### Câu 6

Cho hai vector embedding đơn giản hóa $a = (3, 4)$ và $b = (4, 3)$. Độ tương đồng cosine của chúng bằng bao nhiêu?

A. 0,96  
B. 0,24  
C. 24,00  
D. 1,00  

**Đáp án:** A. **Giải thích:** Tích vô hướng là 24, mỗi vector dài 5, nên kết quả tính tay là $24 / 25 = 0{,}96$. B chia sai, C quên chia cho độ dài, D chỉ đúng khi hai vector cùng hướng.

### Câu 7

Giả sử một công ty có nhiều cặp gồm câu hỏi của khách và câu trả lời đã được nhân viên duyệt. Họ muốn mô hình học trả lời theo đúng mẫu đó. Cách nào khớp nhất với dữ liệu này?

A. Tinh chỉnh tự giám sát trên văn bản không có nhãn  
B. Huấn luyện một mô hình mới hoàn toàn từ đầu  
C. Tinh chỉnh có giám sát  
D. Chỉ tăng số tham số của mô hình đang dùng  

**Đáp án:** C. **Giải thích:** Dữ liệu gồm đầu vào và đầu ra mong muốn, đúng với tinh chỉnh có giám sát. A dùng cho dữ liệu không có nhãn. B tốn kém và bỏ phí mô hình nền. D không giúp mô hình học từ các cặp đã duyệt.

### Câu 8

Trong tinh chỉnh tự giám sát, mô hình học chủ yếu bằng cách nào?

A. Nhận điểm cao hoặc thấp từ người chấm cho từng câu trả lời  
B. Học từ các cặp đầu vào và đầu ra do chuyên gia soạn sẵn  
C. Đọc prompt có kèm ví dụ mà không cập nhật tham số nào  
D. Dự đoán các phần dữ liệu bị thiếu trong văn bản của miền  

**Đáp án:** D. **Giải thích:** Đáp án để học nằm ngay trong văn bản: che hoặc giấu một phần rồi đoán. A là học tăng cường. B là tinh chỉnh có giám sát. C là cách dùng prompt, không phải fine-tuning.

### Câu 9

Đúng hay sai: Fine-tuning là tạo ra một mô hình từ con số không nên không cần dữ liệu có sẵn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Fine-tuning điều chỉnh một mô hình đã được huấn luyện trước và cần dữ liệu phù hợp với nhiệm vụ.

### Câu 10

Phát biểu nào đúng về tinh chỉnh dựa trên học tăng cường? (chọn nhiều)

A. Mô hình chỉ học từ văn bản bị che và không nhận đánh giá nào  
B. Mô hình tạo ra đầu ra rồi được chấm điểm  
C. Mô hình được giữ nguyên tham số, chỉ có prompt thay đổi  
D. Đầu ra tốt được điểm cao để khuyến khích hành vi tương tự  

**Đáp án:** B, D. **Giải thích:** Học tăng cường dựa trên phản hồi: sinh đầu ra, chấm điểm, rồi điều chỉnh mô hình theo hướng đạt điểm cao hơn. A mô tả cách học tự giám sát. C mô tả việc sửa prompt, không phải huấn luyện.

### Câu 11

Hai câu "Con ngựa đá con ngựa đá" và "Bức tượng làm bằng đá" đều có chữ "đá". Vì sao một LLM có thể phân biệt các nghĩa của chữ này?

A. Biểu diễn của từ được điều chỉnh theo ngữ cảnh xung quanh  
B. Mỗi chữ viết giống nhau luôn mang đúng một vector cố định qua mọi lớp của mô hình  
C. Mô hình tra từ điển giấy được người dùng gửi kèm trong mỗi câu hỏi  
D. Mô hình bỏ qua chữ bị trùng và chỉ đọc các chữ còn lại trong câu  

**Đáp án:** A. **Giải thích:** Mạng Transformer xét các token xung quanh, nên biểu diễn của "đá" trong câu nói về hành động khác với trong câu nói về vật liệu. B sai vì biểu diễn thay đổi theo ngữ cảnh. C và D không phải cách mô hình hoạt động.

### Câu 12

Giả sử anh Minh hỏi chatbot "Tư vấn marketing" và nhận được câu trả lời rất chung chung. Bước đầu tiên nên làm là gì?

A. Fine-tuning ngay một mô hình trên toàn bộ tài liệu của công ty  
B. Viết lại prompt, nêu sản phẩm, khách hàng, mục tiêu và dạng đầu ra  
C. Huấn luyện một LLM riêng từ đầu cho phòng marketing  
D. Gửi lại đúng câu hỏi cũ nhiều lần cho đến khi hài lòng  

**Đáp án:** B. **Giải thích:** Prompt đang thiếu ngữ cảnh, nên bổ sung thông tin là bước rẻ và nhanh nhất. A và C tốn công khi chưa thử cách đơn giản. D không cung cấp thêm thông tin gì cho mô hình.

### Câu 13

Đúng hay sai: Người không biết lập trình vẫn có thể viết prompt bằng ngôn ngữ thông thường để dùng AI trong công việc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Prompt được viết bằng ngôn ngữ tự nhiên, nên không cần mã hóa. Điều quan trọng là diễn đạt rõ, có ngữ cảnh và kiểm tra lại kết quả, nhất là ở lĩnh vực như y tế hay báo chí.

### Câu 14

Trả lời ngắn: LLM tạo ra một câu trả lời dài bằng cách nào?

**Đáp án:** Mô hình dựa vào ngữ cảnh hiện có để tính xác suất cho token tiếp theo và chọn một token. Token đó được thêm vào ngữ cảnh, rồi quá trình lặp lại cho đến khi câu trả lời kết thúc.

### Câu 15

Trả lời ngắn: Prompt engineering và fine-tuning khác nhau ở điểm cốt lõi nào?

**Đáp án:** Prompt engineering cải thiện đầu vào và giữ nguyên mô hình. Fine-tuning dùng dữ liệu để cập nhật tham số của một mô hình đã huấn luyện cho nhiệm vụ cụ thể hơn.

## 9. Tóm tắt kiến thức

- LLM là mô hình AI xử lý và tạo văn bản, dựa trên mạng nơ-ron kiểu Transformer và được huấn luyện trên dữ liệu lớn.
- Số tham số phản ánh quy mô mô hình, ví dụ GPT-3 có 175 tỷ tham số, nhưng lớn hơn không tự động là tốt hơn.
- Prompt tốt thì rõ, cụ thể, đủ ngữ cảnh, vừa sức và được chỉnh qua nhiều lần thử.
- Văn bản được cắt thành token rồi đổi thành embedding để mô hình tính toán.
- LLM sinh văn bản từng token một dựa trên ngữ cảnh.
- Fine-tuning điều chỉnh mô hình có sẵn bằng ba cách: tự giám sát, có giám sát và học tăng cường.
- Hãy thử cải thiện prompt trước khi tính đến fine-tuning.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ xem cách xử lý ngôn ngữ tự nhiên đi đến kiến trúc Transformer mà các LLM đang dựa vào: [Từ NLP đến Transformer](../03-transformer-va-llm/01-tu-nlp-den-transformer.md).
