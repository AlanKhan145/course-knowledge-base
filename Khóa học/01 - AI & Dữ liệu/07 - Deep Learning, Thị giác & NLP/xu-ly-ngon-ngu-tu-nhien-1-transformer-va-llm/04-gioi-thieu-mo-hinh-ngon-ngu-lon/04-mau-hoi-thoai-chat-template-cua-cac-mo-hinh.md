---
id: "nlp-1--22"
title: "Mẫu hội thoại (chat template) của Blenderbot, Mistral, Gemma và LLaMA 3"
description: "Phân biệt cách bốn mô hình biểu diễn hội thoại và tạo lời nhắc đúng mẫu để mô hình tiếp tục bằng phản hồi của trợ lý."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "chat-template", "llm"]
objectives:
  - "Giải thích vai trò và nội dung trong một chuỗi hội thoại nhiều tin nhắn."
  - "So sánh cách Blenderbot, Mistral, Gemma và LLaMA 3 đánh dấu tin nhắn."
  - "Giải thích generation prompt và tác dụng của add_generation_prompt=True."
  - "Vận dụng tokenizer.apply_chat_template để tạo đầu vào phù hợp với mô hình."
prerequisites:
  - "Đầu vào và đầu ra của LLM: định dạng chuỗi hội thoại"
assessment: true
---

# Mẫu hội thoại (chat template) của Blenderbot, Mistral, Gemma và LLaMA 3

> [!SUMMARY] Tóm tắt nhanh
> Chat template biến các tin nhắn có vai trò thành chuỗi mà một mô hình cụ thể có thể diễn giải. Dùng đúng mẫu giúp mô hình biết ai đang nói, lượt nào đã kết thúc và khi nào nó cần trả lời.

## 1. Tổng quan

Các ứng dụng trò chuyện thường trao đổi qua nhiều tin nhắn riêng biệt thay vì một đoạn văn bản liên tục. Mỗi tin có người nói và nội dung, nhưng mô hình cần được cung cấp cách biểu diễn nhất quán để nhận ra cấu trúc ấy. **Chat template** (mẫu hội thoại) là quy tắc chuyển các tin nhắn thành chuỗi đầu vào, thường dùng những token đặc biệt. Bài này nằm sau phần giới thiệu định dạng chuỗi hội thoại và tập trung vào khác biệt giữa Blenderbot, Mistral, Gemma và LLaMA 3.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò và nội dung trong một chuỗi hội thoại nhiều tin nhắn.
- [ ] So sánh cách Blenderbot, Mistral, Gemma và LLaMA 3 đánh dấu tin nhắn.
- [ ] Giải thích generation prompt và tác dụng của `add_generation_prompt=True`.
- [ ] Vận dụng `tokenizer.apply_chat_template` để tạo đầu vào phù hợp với mô hình.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Đầu vào và đầu ra của LLM: định dạng chuỗi hội thoại](./03-dau-vao-dau-ra-va-dinh-dang-chuoi-hoi-thoai.md). Hai khái niệm cần nhớ: **role** (vai trò) cho biết ai đang nói, còn **content** (nội dung) là phần văn bản của tin nhắn. Một cuộc trò chuyện được tạo từ nhiều tin theo thứ tự; khi đưa vào mô hình, cách phân cách chúng phải phù hợp với mô hình đó.

## 4. Thử đoán trước

1. Nếu chuỗi chỉ nối nội dung của người dùng và trợ lý mà không đánh dấu vai, mô hình sẽ thiếu manh mối nào?
2. Vì sao chuỗi kết thúc bằng phần mở đầu của trợ lý có thể hữu ích khi muốn sinh câu trả lời?
3. Một mẫu hội thoại dùng được với mọi mô hình hay cần khớp với tokenizer cụ thể?

## 5. Kiến thức cốt lõi

### 5.1. Từ tin nhắn đến chuỗi mô hình

Trong giao diện trò chuyện, ta nhìn thấy bong bóng tin nhắn. Mô hình nhận một chuỗi token. Chat template nối các thành phần theo quy tắc nhất định: đánh dấu vai, nội dung và điểm kết thúc tin hoặc lượt. Các dấu này có thể là token đặc biệt được tokenizer nhận diện, chứ không nhất thiết là từ thông thường.

```mermaid
flowchart LR
A["Messages có role và content"] --> B["Chat template của mô hình"]
B --> C["Chuỗi văn bản có dấu cấu trúc"]
C --> D["Tokenizer chuyển thành token"]
D --> E["Mô hình tiếp tục sinh"]
```

Mô hình hội thoại khác mô hình chỉ sinh văn bản nối tiếp ở chỗ đầu vào phải thể hiện ranh giới giữa các lượt. Nếu ranh giới mơ hồ, mô hình phải suy ra vai trò từ ngữ cảnh và dễ hiểu sai cấu trúc cuộc trao đổi.

### 5.2. Bốn cách biểu diễn

Các đoạn sau là **dạng minh họa rút gọn**. Định dạng chính xác nằm trong `tokenizer.chat_template` của từng mô hình và có thể khác theo phiên bản. Không nên xem các ký tự hiển thị như bản sao đầy đủ của định dạng nội bộ.

```text
Mistral — dạng minh họa rút gọn:
[INST] Xin chào [/INST] Chào bạn

Gemma — dạng minh họa rút gọn:
<start_of_turn>user
Xin chào<end_of_turn>
<start_of_turn>model
Chào bạn<end_of_turn>

LLaMA 3 — dạng minh họa rút gọn:
<|start_header_id|>user<|end_header_id|>
Xin chào<|eot_id|>
<|start_header_id|>assistant<|end_header_id|>
Chào bạn<|eot_id|>
```

| Mô hình | Vai được đánh dấu thế nào | Token đặc biệt trong dạng minh họa | Mức độ cấu trúc |
|---|---|---|---|
| Blenderbot | Các tin được nối; không có mã vai rõ ràng trong mô tả này | Không có dấu phân vai rõ ràng | Thấp, phải dựa nhiều vào ngữ cảnh |
| Mistral | Dấu lệnh bao quanh phần tin người dùng; phần tiếp theo là phản hồi | `[INST]`, `[/INST]` | Có ranh giới dễ nhận ra giữa lệnh và phản hồi |
| Gemma | Mỗi lượt mở đầu bằng hàng nêu vai và có dấu kết thúc lượt | `<start_of_turn>`, `<end_of_turn>` | Tách vai và lượt rõ ràng |
| LLaMA 3 | Tiêu đề riêng nêu vai; tin có dấu mở đầu và kết thúc | `start_header_id`, `end_header_id`, `eot_id` (mỗi tên được bao bằng cặp ký hiệu đặc biệt riêng của LLaMA 3) | Tách vai và ranh giới tin rõ ràng |

Blenderbot (Facebook, 2020) là một trong những mô hình hội thoại đời đầu. Theo cách mô tả ở đây, tin nhắn chỉ được nối vào nhau mà không có mã định danh rõ ràng giữa các vai; mô hình phải đoán ai đang nói từ ngữ cảnh. Mistral dùng token đặc biệt để đánh dấu tin người dùng, qua đó giúp phân biệt phần yêu cầu với phần phản hồi.

Gemma (Google) tổ chức hội thoại thành các lượt. Mỗi lượt có token bắt đầu, token kết thúc và hàng mở đầu xác định vai người nói. Cấu trúc cung cấp thêm manh mối để tạo phản hồi phù hợp. LLaMA 3 dùng tiêu đề riêng cho mỗi vai, cùng token mở đầu và kết thúc tin nhắn; tokenizer của mô hình tích hợp nhiều token đặc biệt, hỗ trợ theo dõi hướng dẫn.

### 5.3. Mở đầu lượt trả lời

Khi muốn mô hình viết tiếp, đầu vào thường kết thúc bằng một tiền tố chưa hoàn chỉnh: phần tiêu đề trợ lý đã bắt đầu nhưng chưa có nội dung phản hồi. **Generation prompt** (tiền tố gợi sinh) là phần mở đầu báo rằng mô hình nên tiếp tục tạo văn bản. Với Gemma, có thể kết thúc bằng tiêu đề lượt của `model`; với các họ mô hình khác, mẫu tương ứng cũng có cách báo hiệu riêng.

Trong Hugging Face Transformers, `tokenizer.apply_chat_template` nhận danh sách tin nhắn dạng từ điển, áp dụng mẫu gắn với tokenizer và có thể thêm tiền tố sinh. Gọi `tokenize=False` để xem chuỗi văn bản trước khi token hóa:

```python
messages = [
    {"role": "user", "content": "Xin chào"},
    {"role": "assistant", "content": "Chào bạn"},
    {"role": "user", "content": "Gợi ý một bộ phim"},
]
text = tok.apply_chat_template(
    messages, tokenize=False, add_generation_prompt=True
)
print(text)
```

Trong ví dụ, `tok` là tokenizer đã tải cho đúng mô hình. Khi `add_generation_prompt=True`, template thêm phần mở đầu để báo “đến lượt trợ lý”. Mô hình có điểm bắt đầu phù hợp để tiếp tục thay vì coi tin người dùng cuối cùng là điểm kết thúc toàn bộ chuỗi.

### 5.4. Mẫu là cấu trúc được học

Các dấu phân cách là token đặc biệt. Trong quá trình tinh chỉnh, mô hình học cách dùng chúng để nhận biết luồng hội thoại và tạo phản hồi. Chúng được chèn giữa các tin để chỉ vai, ngữ cảnh và thứ tự đối thoại. Bản thân chuỗi ký hiệu không tự hiểu cuộc trò chuyện; ý nghĩa có được nhờ cách tokenizer ánh xạ token và cách mô hình được huấn luyện trên cấu trúc đó.

## 6. Giải thích chi tiết

### Vì sao không dùng một mẫu chung?

Mỗi mô hình được huấn luyện với một quy ước biểu diễn. Nếu một tokenizer mong đợi tiêu đề vai riêng mà ta cung cấp dấu của mẫu khác, chuỗi vẫn có thể là văn bản hợp lệ với con người, nhưng cấu trúc mà mô hình nhận ra sẽ khác kỳ vọng. Khi đó mô hình có thể xử lý sai ranh giới, hiểu nhầm ai đang nói hoặc tiếp tục ở vị trí không phù hợp.

> [!WARNING] Khớp đúng mẫu
> Dùng sai mẫu, chẳng hạn dùng mẫu Gemma cho LLaMA, có thể làm chất lượng sinh giảm mạnh. Hãy dùng `apply_chat_template` của tokenizer đi kèm chính mô hình đang chạy.

### Parser làm gì?

**Parser** (bộ phân tích cú pháp) trong quy trình này là công cụ chuyển danh sách role-content thành chuỗi theo quy ước. Nó không tự quyết định nội dung câu trả lời. Nó chuẩn bị cấu trúc đầu vào và có thể gắn generation prompt ở cuối, để mô hình biết tin của người dùng đã kết thúc và trợ lý được kỳ vọng tiếp tục.

> [!TIP] Kiểm tra tiền tố
> Khi gỡ lỗi, hãy xem phần cuối chuỗi được tạo. Nếu định sinh câu trả lời, phần cuối thường phải mở lượt trợ lý theo template của mô hình.

Cách nhìn “role, content, dấu kết thúc” giúp tách hai vấn đề: nội dung hội thoại nói gì và cách mô hình nhận ra cấu trúc ấy. Việc đổi template không làm nội dung ngữ nghĩa tự thay đổi, nhưng có thể khiến mô hình đọc nội dung khác đi vì các ranh giới đã đổi.

## 7. Ví dụ minh họa

Giả sử một trợ lý tư vấn phim nhận cuộc trao đổi: người dùng nói “Xin chào”, trợ lý đáp “Chào bạn”, sau đó người dùng hỏi “Gợi ý một bộ phim”. Ta muốn mô hình sinh lượt tiếp theo.

1. Tạo danh sách ba tin theo thứ tự. Mỗi phần tử có `role` và `content`; vai trợ lý dùng `assistant`, người dùng dùng `user`.
2. Nạp tokenizer tương ứng với mô hình định dùng. Không tự chọn template theo cảm tính, vì mỗi họ mô hình có quy tắc riêng.
3. Gọi `apply_chat_template` với danh sách và `add_generation_prompt=True`. Lúc này template giữ lại lịch sử hai lượt trước và thêm dấu mở đầu lượt trợ lý.
4. Đưa chuỗi đã định dạng vào bước token hóa và sinh. Mô hình dự đoán phần tiếp nối sau tiền tố trợ lý, chẳng hạn nội dung gợi ý phim.

Nếu chuyển cùng danh sách sang template Mistral và Gemma, ký hiệu hiển thị sẽ khác: Mistral dùng dấu `[INST]` để đóng khung lệnh; Gemma dùng dấu mở lượt theo vai và dấu kết thúc lượt. Nội dung hội thoại giữ nguyên, còn cách mã hóa vai và ranh giới đổi theo mô hình. `add_generation_prompt=True` là tín hiệu “đến lượt trợ lý”, không phải phần câu trả lời được viết sẵn.

## 8. Thực hành

Hãy chuyển hội thoại hai tin sau sang hai dạng minh họa rút gọn: Mistral và Gemma. Sau đó nêu một khác biệt về cách chúng biểu diễn vai hoặc ranh giới lượt.

- Người dùng: “Bạn khỏe không?”
- Trợ lý: “Mình khỏe, cảm ơn bạn.”

- [ ] Ghi đúng thứ tự tin nhắn.
- [ ] Dùng dấu Mistral để tách phần lệnh và phần trả lời.
- [ ] Dùng dấu bắt đầu lượt, vai và kết thúc lượt của Gemma.
- [ ] Viết một câu so sánh; nhắc rằng đây chỉ là minh họa rút gọn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dạng minh họa rút gọn:

```text
Mistral:
[INST] Bạn khỏe không? [/INST] Mình khỏe, cảm ơn bạn.

Gemma:
<start_of_turn>user
Bạn khỏe không?<end_of_turn>
<start_of_turn>model
Mình khỏe, cảm ơn bạn.<end_of_turn>
```

Mistral đánh dấu phần lệnh bằng `[INST]` và `[/INST]`; Gemma nêu vai ở đầu mỗi lượt và đóng từng lượt bằng `<end_of_turn>`. Template thật cần lấy từ tokenizer của mô hình.

</details>

## 9. Những lỗi thường gặp

- **Nhầm role với content** — role là nhãn người nói; content là văn bản họ gửi.
- **Nhầm token hiển thị với từ ngữ thông thường** — các dấu như `<end_of_turn>` biểu diễn cấu trúc, không phải nội dung người dùng muốn đọc.
- **Nhầm generation prompt với câu trả lời** — tiền tố chỉ báo vị trí trợ lý bắt đầu, mô hình vẫn cần sinh nội dung.
- **Nhầm template giữa các mô hình** — Mistral, Gemma và LLaMA 3 có quy ước khác nhau; lấy template từ tokenizer tương ứng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích role và content bằng một ví dụ hội thoại tự chọn.
2. Vì sao Blenderbot được mô tả là phải dựa vào ngữ cảnh để đoán người nói?
3. Mistral và Gemma khác nhau thế nào trong cách đánh dấu lượt?
4. `add_generation_prompt=True` thay đổi điểm kết thúc chuỗi ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong cấu trúc tin nhắn hội thoại, `role` cho biết điều gì?

A. Ai đang nói trong tin nhắn  
B. Nội dung đã được tokenizer chia thành bao nhiêu phần  
C. Độ dài tối đa của phản hồi mô hình  
D. Nội dung văn bản, còn người nói được suy ra từ vị trí tin trong chuỗi  

**Đáp án:** A. **Giải thích:** Role nêu người nói; content mới là nội dung. Các lựa chọn khác mô tả token hóa, giới hạn sinh hoặc nhầm vai với nội dung.

### Câu 2

Đặc điểm nào phù hợp với cách Blenderbot được mô tả trong bài?

A. Mỗi vai có một tiêu đề riêng và mọi lượt đều có dấu kết thúc  
B. Tin nhắn được nối với nhau, không có mã định danh vai rõ ràng  
C. Mỗi tin người dùng được đóng trong cặp dấu `[INST]` và `[/INST]`  
D. Vai và điểm kết thúc lượt được đánh dấu rõ bằng token bắt đầu và kết thúc  

**Đáp án:** B. **Giải thích:** Mô tả Blenderbot nói tin được nối và mô hình phải dựa vào ngữ cảnh để đoán người nói. A gần với LLaMA 3, C với Mistral, D với Gemma.

### Câu 3

Điều nào đúng về `add_generation_prompt=True` khi áp dụng chat template?

A. Nó tự viết nội dung câu trả lời thay cho mô hình  
B. Nó xóa các tin trước để chỉ giữ câu hỏi cuối  
C. Nó thêm phần mở đầu báo rằng lượt tiếp theo là của trợ lý  
D. Nó chuyển mọi template thành cùng một định dạng chung  

**Đáp án:** C. **Giải thích:** Tùy template, tham số này thêm tiền tố mở lượt trợ lý. Nó không sinh sẵn câu trả lời, xóa lịch sử hay chuẩn hóa các mô hình về một mẫu.

### Câu 4

Khi dùng tokenizer.apply_chat_template, nên làm gì để tránh dùng nhầm cấu trúc?

A. Dùng một chuỗi dấu phân cách tự đặt cho mọi mô hình  
B. Chọn template nào ngắn nhất để tiết kiệm token  
C. Chuyển mọi role thành content rồi nối thành đoạn văn  
D. Dùng template gắn với tokenizer đi kèm mô hình cần chạy  

**Đáp án:** D. **Giải thích:** Tokenizer tương ứng chứa quy tắc phù hợp với mô hình. Tự thay mẫu có thể làm mô hình hiểu sai ranh giới và vai.

### Câu 5

Phát biểu nào đúng về dấu cấu trúc và cách mô hình hiểu chúng? (chọn nhiều)

A. Token đặc biệt có thể đánh dấu ranh giới tin hoặc lượt  
B. Chỉ cần nhìn ký hiệu là mô hình tự hiểu, không cần được huấn luyện  
C. Mô hình học cách dùng các token cấu trúc trong quá trình tinh chỉnh  
D. Các dấu được chèn giữa tin để hỗ trợ biểu diễn vai, ngữ cảnh và thứ tự  

**Đáp án:** A, C, D. **Giải thích:** Các token tạo cấu trúc và mô hình học cách diễn giải chúng qua huấn luyện. Chúng không tự mang ý nghĩa nếu tách khỏi tokenizer và quá trình học.

### Câu 6

Đúng hay sai: Mẫu hội thoại Gemma có thể dùng nguyên trạng cho LLaMA 3 mà không cần quan tâm tokenizer.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mỗi mô hình có quy ước riêng. Nên dùng template của tokenizer đi cùng mô hình để giữ ranh giới và vai đúng định dạng.

### Câu 7

Hãy giải thích ngắn gọn vì sao một cuộc trò chuyện có nhiều tin nhắn cần được định dạng trước khi đưa vào mô hình.

**Đáp án:** Định dạng làm rõ ai đang nói, nội dung thuộc tin nào và lượt nào đã kết thúc. Nhờ vậy mô hình có thể dùng đúng ngữ cảnh và tiếp tục ở lượt trợ lý theo quy ước đã học.

## 12. Tóm tắt kiến thức

- Một tin nhắn có role xác định người nói và content chứa nội dung; hội thoại gồm nhiều tin theo thứ tự.
- Blenderbot được mô tả là nối tin mà không có mã vai rõ; Mistral, Gemma và LLaMA 3 dùng dấu cấu trúc cụ thể hơn.
- Gemma đánh dấu lượt bằng token bắt đầu, vai và token kết thúc; LLaMA 3 dùng tiêu đề vai cùng dấu mở đầu và kết thúc tin.
- Generation prompt mở vị trí để trợ lý trả lời; `add_generation_prompt=True` báo rằng đã đến lượt trợ lý.
- Dùng `apply_chat_template` của tokenizer tương ứng để tạo chuỗi hợp quy ước mô hình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt)
- Hugging Face Transformers; `tokenizer.apply_chat_template`; chat template; token đặc biệt; generation prompt

## 14. Bài học tiếp theo

Tiếp tục với [Khung ra quyết định để chọn LLM](./05-khung-ra-quyet-dinh-chon-llm.md) để cân nhắc mô hình phù hợp với mục tiêu và cách sử dụng.
