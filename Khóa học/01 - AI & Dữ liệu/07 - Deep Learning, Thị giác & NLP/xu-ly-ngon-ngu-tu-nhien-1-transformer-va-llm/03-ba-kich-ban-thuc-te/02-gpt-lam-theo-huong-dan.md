---
id: "nlp-1--16"
title: "GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn"
description: "Giải thích cách chuẩn bị dữ liệu hướng dẫn và tinh chỉnh GPT để mô hình tạo phản hồi theo yêu cầu."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "gpt", "tinh-chinh"]
objectives:
  - "Giải thích cách GPT học phản hồi từ chuỗi hướng dẫn và câu trả lời."
  - "Mô tả các bước chuẩn bị dữ liệu, token hóa và thiết lập huấn luyện."
  - "Phân biệt huấn luyện GPT từ đầu với tinh chỉnh mô hình hội thoại."
  - "Đánh giá thận trọng kết quả thử nghiệm bằng prompt."
prerequisites:
  - "BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài"
assessment: true
---

# GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn
> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách biến các cặp hướng dẫn–phản hồi thành dữ liệu để tinh chỉnh GPT, một mô hình chỉ có decoder.
> Bạn sẽ thấy cấu hình huấn luyện cỡ nhỏ và cách kiểm tra đầu ra mà không nhầm văn bản trôi chảy với thông tin đã được xác minh.

## 1. Tổng quan

Trong BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài, mô hình đọc ngữ cảnh để tìm câu trả lời trong văn bản. Ở đây ta chuyển sang GPT: mô hình sinh tiếp phần văn bản sau một lời nhắc. Muốn GPT làm theo chỉ dẫn tốt hơn, ta cần ví dụ đầu vào và phản hồi mong muốn, rồi tinh chỉnh một mô hình đã được huấn luyện trước. Đây là kịch bản thực tế thứ hai trong Module 3, nằm giữa tác vụ hỏi đáp trích xuất và bài toán sinh văn bản text-to-text của T5.

## 2. Mục tiêu học tập

- [ ] Giải thích cách GPT học phản hồi từ chuỗi hướng dẫn và câu trả lời.
- [ ] Mô tả các bước chuẩn bị dữ liệu, token hóa và thiết lập huấn luyện.
- [ ] Phân biệt huấn luyện GPT từ đầu với tinh chỉnh mô hình hội thoại.
- [ ] Đánh giá thận trọng kết quả thử nghiệm bằng prompt.

## 3. Kiến thức cần chuẩn bị

Đọc [BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài](./01-bert-tra-loi-cau-hoi-trich-xuat.md) để nhớ rằng BERT thường mã hóa toàn bộ ngữ cảnh nhằm hiểu hai chiều. GPT dùng cách sinh tự hồi quy: mỗi token mới dựa trên các token đứng trước. Một **epoch** là một lượt mô hình đi qua toàn bộ dữ liệu huấn luyện; **batch size** là số mẫu được xử lý trong một nhóm trước khi cập nhật tham số.

## 4. Thử đoán trước

1. Nếu nối câu trả lời ngay sau hướng dẫn, phần nào là điều mô hình cần học để sinh?
2. Vì sao có thể tinh chỉnh một mô hình hội thoại thay vì huấn luyện GPT-2 từ đầu?
3. Một câu trả lời trôi chảy về đường đi có đủ chứng minh nó đúng không?

## 5. Kiến thức cốt lõi

### 5.1. Học từ cặp hướng dẫn và phản hồi

**Open Instruction Dataset** (bộ dữ liệu hướng dẫn mở) chứa các cặp hướng dẫn và phản hồi. Ví dụ, hướng dẫn là “Mô tả một ngày làm việc của nhân viên pha chế.” Phản hồi mẫu có thể là “Tôi bắt đầu bằng việc vệ sinh máy pha...” Mục tiêu là dạy GPT nhận hướng dẫn rồi sinh phản hồi phù hợp.

Trong huấn luyện, hướng dẫn và phản hồi được ghép thành một chuỗi liên tục. Khi tính **causal language modeling** (mô hình hóa ngôn ngữ nhân quả), mô hình học dự đoán token tiếp theo. Nhờ vậy, khi đã thấy phần hướng dẫn, nó học cách tiếp tục bằng phần phản hồi. Trong thiết lập thực tế, nhãn mất mát có thể được giới hạn vào phần cần dự đoán; ví dụ mã bên dưới dùng collator cho dự đoán từ kế tiếp trên chuỗi.

### 5.2. GPT tiếp tục lời nhắc

GPT là mô hình **decoder-only** (chỉ có bộ giải mã), không có encoder như BERT. Nó tiếp tục nói sau một lời nhắc thay vì mã hóa văn bản bằng một nhánh encoder riêng. Đầu vào thường có phần hướng dẫn, đôi khi thêm dữ kiện đầu vào, rồi phần phản hồi dùng làm mục tiêu huấn luyện.

| Trường dữ liệu | Ý nghĩa | Ví dụ |
|---|---|---|
| instruction | Việc cần thực hiện | Mô tả ngày làm việc của nhân viên pha chế |
| input (nếu có) | Dữ kiện bổ sung cho yêu cầu | Ca làm bắt đầu vào buổi sáng |
| response | Phản hồi mong muốn | Tôi bắt đầu bằng việc vệ sinh máy pha... |

### 5.3. Chuẩn bị dữ liệu và chọn mô hình

Ta viết hàm chuyển mỗi hàng dữ liệu thành chuỗi đầu vào có dấu phân tách dễ nhận biết, sau đó tạo tập **train/test** (huấn luyện/kiểm tra). Tập train dùng để cập nhật mô hình; tập test giúp xem mô hình xử lý các ví dụ chưa dùng để cập nhật ra sao. Thí nghiệm minh họa chỉ dùng 100.000 mẫu để rút ngắn thời gian; theo thí nghiệm trong khóa, đây là quy mô phục vụ minh họa, không phải cam kết đủ cho mọi ứng dụng.

Không huấn luyện GPT-2 từ đầu vì việc đó không thực tế trong phạm vi bài học. Thay vào đó, chọn **DialoGPT** (mô hình GPT-2 đã tinh chỉnh trên dữ liệu hội thoại). Mô hình này đã có khả năng đối thoại nhưng chưa nhất thiết làm theo chỉ dẫn tốt, nên tinh chỉnh nhằm cải thiện hành vi ấy.

### 5.4. Mã hóa token và giới hạn độ dài

**Tokenizer** (bộ mã hóa token) của GPT-2 chuyển chuỗi thành các token mà mô hình xử lý được. Theo thí nghiệm trong khóa, chuỗi được cắt tối đa 120 token để giảm độ dài tính toán; kết quả và mức dùng bộ nhớ phụ thuộc phiên bản mô hình, thư viện và phần cứng. Cắt ngắn giúp tiết kiệm tài nguyên nhưng có thể bỏ mất phần cuối phản hồi.

GPT-2 không có **pad token** mặc định dùng sẵn. Một cách phổ biến là gán **EOS** (ký hiệu kết thúc chuỗi) làm pad token. Khi dùng cách này, cần để ý mặt nạ attention để vị trí đệm không bị hiểu nhầm là nội dung thật.

### 5.5. Cấu hình huấn luyện

Thiết lập minh họa dùng 1 epoch và batch size 8 để vừa với GPU giới hạn. **Trainer** của Hugging Face quản lý batch, tính mất mát, ghi log và lưu checkpoint. Với tác vụ causal language modeling, `mlm=False` yêu cầu collator không che token kiểu MLM mà giữ mục tiêu dự đoán token tiếp theo. Nếu 100.000 mẫu đều dùng huấn luyện, phép tính tay cho số batch là 100.000 / 8 = 12.500 bước trong một epoch; thực tế số mẫu train thấp hơn khi để riêng tập kiểm tra.

### 5.6. Quy trình từ dữ liệu đến kiểm tra

```mermaid
flowchart LR
 A["Cặp hướng dẫn và phản hồi"] --> B["Ghép thành chuỗi"]
 B --> C["Token hóa và cắt độ dài"]
 C --> D["Chia train và test"]
 D --> E["Tinh chỉnh với Trainer"]
 E --> F["Nạp mô hình và sinh phản hồi"]
```

Sau huấn luyện, nạp mô hình đã tinh chỉnh và chuyển sang GPU để suy luận nhanh hơn khi GPU khả dụng. Khi kiểm tra, đưa prompt là hướng dẫn, giới hạn số token đầu ra để tránh sinh quá dài, rồi giải mã token thành văn bản đọc được.

## 6. Giải thích chi tiết

Chuỗi huấn luyện mô phỏng đúng hành vi lúc dùng: mô hình nhìn thấy tiền tố và phải tiếp tục. Chẳng hạn, nó thấy `Instruction: ... Response:` rồi học xác suất của token tiếp theo. Nếu dữ liệu phản hồi không nhất quán hoặc ít bao phủ tình huống, mô hình có thể học cách diễn đạt nhưng không biết xử lý tốt yêu cầu mới.

**DataCollatorForLanguageModeling** với `mlm=False` chuẩn bị nhãn cho dự đoán token tiếp theo. GPT-2 vốn đã là decoder; không cần biến nó thành decoder bằng một cờ cấu hình tùy tiện. Chia train/test trước khi tinh chỉnh giúp giữ lại phần kiểm tra độc lập, dù một tập nhỏ vẫn có thể không đại diện đủ cho cách dùng thật.

Mã dưới đây phác họa các bước cốt lõi. Cần cài thư viện phù hợp và tải mô hình lần đầu; mã giả định `model`, `train_ds` đã được tạo hoặc nạp trước đó, và mỗi hàng có hai trường `instruction`, `response`.

```python
from transformers import AutoTokenizer, DataCollatorForLanguageModeling
from transformers import Trainer, TrainingArguments

tok = AutoTokenizer.from_pretrained("microsoft/DialoGPT-small")
tok.pad_token = tok.eos_token

def build_text(row):
    return f"Instruction: {row['instruction']}\nResponse: {row['response']}{tok.eos_token}"

text = build_text({"instruction": "Mô tả ca làm", "response": "Tôi chuẩn bị quầy."})
encoded = tok(text, truncation=True, max_length=120)
collator = DataCollatorForLanguageModeling(tokenizer=tok, mlm=False)
args = TrainingArguments(output_dir="out", num_train_epochs=1,
                         per_device_train_batch_size=8)
trainer = Trainer(model=model, args=args, train_dataset=train_ds,
                  data_collator=collator)
```

> [!TIP] Kiểm tra tiền xử lý
> In thử một chuỗi đã ghép trước khi token hóa. Xác nhận nhãn hướng dẫn và phản hồi không bị đảo, có dấu kết thúc, và việc cắt ngắn không làm mất phần quan trọng.

> [!WARNING] Đầu ra chưa xác minh
> Thử vài prompt chỉ cho cảm nhận ban đầu, không phải đánh giá nghiêm túc. Câu trả lời về đầu tư hay đường đi có thể sai sự thật dù nghe hợp lý; văn bản trôi chảy không đảm bảo tính đúng đắn.

Theo các ví dụ kiểm thử trong khóa, mô hình trả lời được câu hỏi nấu ức gà nhưng còn chung chung; đưa ra lập luận thỏa đáng khi hỏi quan điểm đầu tư; gợi ý San Diego cho kỳ nghỉ hè; và trả lời chính xác câu “Đường nhanh nhất từ NYC đến Boston?”. Các nhận xét này là mô tả kết quả trong thí nghiệm, không thay thế bộ đánh giá có tiêu chí và kiểm chứng độc lập.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> “Diablo GPT” là cách viết nhầm của DialoGPT, mô hình GPT-2 đã tinh chỉnh trên dữ liệu hội thoại. Với GPT-2 có sẵn, mô hình vốn là decoder; điểm cần bảo đảm ở collator là `mlm=False` để dùng mục tiêu dự đoán token tiếp theo.

## 7. Ví dụ minh họa

Giả sử một cửa hàng cà phê muốn GPT trả lời câu hỏi về quy trình mở quầy. Một hàng dữ liệu có hướng dẫn “Liệt kê việc cần làm trước khi mở cửa” và phản hồi “Kiểm tra quầy, vệ sinh máy pha, chuẩn bị nguyên liệu.” Ta xử lý từng bước:

1. Ghép thành `Instruction: Liệt kê việc cần làm trước khi mở cửa` rồi xuống dòng `Response: Kiểm tra quầy, vệ sinh máy pha, chuẩn bị nguyên liệu.` Mô hình nhìn thấy ngữ cảnh liên tục.
2. Tokenizer GPT-2 biến chuỗi thành token; giới hạn 120 token theo cấu hình minh họa. Nếu chuỗi vượt giới hạn, phần cuối bị cắt, nên phải xem phản hồi còn nguyên không.
3. Collator dùng `mlm=False`, để mục tiêu là dự đoán token tiếp theo. Trainer chạy một epoch với batch size 8 theo thiết lập bài học.
4. Khi suy luận, nhập lại hướng dẫn và giới hạn lượng token mới. Giải mã đầu ra để đọc; sau đó đối chiếu từng bước với quy trình cửa hàng thay vì mặc định rằng câu trả lời đúng.

## 8. Thực hành

Giả sử cửa hàng cà phê nhỏ cần ba ví dụ để mô hình học cách trả lời câu hỏi thường gặp. Tự viết ba cặp hướng dẫn–phản hồi khác nhau, ghép từng cặp theo mẫu `Instruction: ...` và `Response: ...`, rồi ước lượng giới hạn token. Biết chuỗi sau token hóa dài 90–140 token; hãy quyết định đặt `max_length` bao nhiêu nếu muốn không cắt chuỗi dài nhất.

- [ ] Viết ba cặp rõ ràng, mỗi phản hồi trả lời đúng yêu cầu.
- [ ] Ghép mỗi cặp thành một chuỗi liên tục có nhãn Instruction và Response.
- [ ] Chọn giới hạn đủ chứa chuỗi dài nhất và giải thích tác động nếu vẫn đặt 120.
- [ ] Nêu vì sao cần đánh giá trên dữ liệu không dùng để huấn luyện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ: “Nêu giờ mở cửa” → “Quán mở cửa từ buổi sáng”; “Gợi ý đồ uống không cà phê” → “Có thể chọn trà hoặc cacao”; “Cách giữ quầy sạch” → “Lau bề mặt và rửa dụng cụ sau khi dùng.” Mỗi cặp được ghép thành chuỗi với nhãn Instruction và Response. Vì chuỗi dài nhất là 140 token, đặt `max_length=140` để chứa cả dải 90–140 token. Đặt 120 sẽ cắt các chuỗi dài hơn 120 token, có thể làm mất phần cuối phản hồi. Tập test giúp xem mô hình phản hồi trên ví dụ không dùng để cập nhật tham số.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tinh chỉnh với huấn luyện từ đầu** — tinh chỉnh bắt đầu từ trọng số đã học; bài này không huấn luyện GPT-2 từ đầu.
- **Nhầm EOS với nội dung phản hồi** — EOS đánh dấu kết thúc chuỗi; khi dùng làm padding cần xử lý mặt nạ phù hợp.
- **Nhầm cắt token với rút gọn văn bản có chọn lọc** — `max_length` cắt theo vị trí token, không tự biết câu nào quan trọng.
- **Nhầm câu trả lời hợp lý với câu trả lời đúng** — cần kiểm tra dữ kiện, nhất là với đầu tư và chỉ đường.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao ghép hướng dẫn và phản hồi phù hợp với cách GPT sinh văn bản.
2. Hãy mô tả vai trò của tokenizer, EOS và giới hạn 120 token.
3. Hãy nói sự khác nhau giữa dữ liệu train và test trong quy trình này.
4. Hãy nêu cách kiểm tra một câu trả lời nghe trôi chảy nhưng có thể sai.

## 11. Câu hỏi ôn tập

### Câu 1

Open Instruction Dataset trong quy trình này chứa loại dữ liệu nào?

A. Các cặp hướng dẫn và phản hồi  
B. Chỉ danh sách token chưa có văn bản  
C. Ảnh chụp các hội thoại không có nội dung chữ  
D. Tham số mô hình đã huấn luyện nhưng không có mẫu  

**Đáp án:** A. **Giải thích:** Dữ liệu gồm cặp yêu cầu và phản hồi; các lựa chọn khác không mô tả bộ dữ liệu hướng dẫn.

### Câu 2

Điều gì mô tả đúng mục tiêu khi ghép hướng dẫn và phản hồi thành một chuỗi cho GPT?

A. Che ngẫu nhiên token để mô hình điền từ như BERT  
B. Để mô hình dự đoán phần tiếp theo sau lời nhắc  
C. Dùng phản hồi làm đầu vào rồi yêu cầu mô hình xóa hướng dẫn  
D. Đưa hai chuỗi riêng rẽ và bỏ qua thứ tự token  

**Đáp án:** B. **Giải thích:** GPT học tiếp tục chuỗi, nên phần phản hồi xuất hiện sau hướng dẫn là phần cần sinh.

### Câu 3

Theo cấu hình minh họa, vì sao đặt giới hạn độ dài 120 token?

A. Để buộc mọi phản hồi dài đúng 120 token  
B. Để biến GPT thành mô hình encoder–decoder  
C. Để giảm độ dài đầu vào và thời gian huấn luyện  
D. Để loại bỏ nhu cầu tokenizer và padding  

**Đáp án:** C. **Giải thích:** Cắt đầu vào tối đa 120 token giúp giảm lượng xử lý; nó không đảm bảo chuỗi nào cũng dài đúng 120.

### Câu 4

Thiết lập nào phù hợp với causal language modeling trong ví dụ dùng DataCollatorForLanguageModeling?

A. `mlm=True`, vì mô hình cần che token ở giữa câu  
B. Bỏ tokenizer và dùng văn bản thô làm tensor  
C. Huấn luyện GPT-2 từ đầu với mọi mẫu  
D. `mlm=False`, để dùng mục tiêu dự đoán token tiếp theo  

**Đáp án:** D. **Giải thích:** Với tác vụ nhân quả, collator không áp dụng masked language modeling; các lựa chọn khác không đúng cấu hình.

### Câu 5

Giả sử một nhóm có 100.000 mẫu, giữ lại một phần làm test và đặt batch size 8. Nhận định nào đúng về số bước của một epoch?

A. Số bước train ít hơn phép tính 100.000 / 8, vì tập train không còn đủ 100.000 mẫu  
B. Luôn đúng 100.000 bước vì mỗi mẫu tạo một lần cập nhật riêng  
C. Bằng 8 bước vì batch size là số epoch  
D. Không thể ước lượng ngay cả khi biết số mẫu train và batch size  

**Đáp án:** A. **Giải thích:** Nếu toàn bộ 100.000 mẫu dùng train thì phép tính là 12.500 batch; để riêng test làm số mẫu train thấp hơn, nên số batch cũng thấp hơn.

### Câu 6

Chọn các nhận định đúng về thiết lập và kiểm tra mô hình (chọn nhiều).

A. Có thể dùng EOS làm pad token khi tokenizer thiếu pad token mặc định  
B. Một vài prompt thử nghiệm chứng minh mô hình luôn đúng sự thật  
C. Trainer có thể quản lý batch, mất mát, log và checkpoint  
D. Chuyển mô hình lên GPU sau khi nạp lại có thể giúp suy luận nhanh hơn  

**Đáp án:** A, C, D. **Giải thích:** EOS thường được gán làm pad token, Trainer hỗ trợ các công việc nêu trên và GPU có thể tăng tốc suy luận; vài ví dụ không chứng minh độ đúng phổ quát.

### Câu 7

Đúng hay sai: DialoGPT là mô hình GPT-2 đã tinh chỉnh trên dữ liệu hội thoại, và việc nó trả lời trôi chảy tự nó không xác minh câu trả lời là đúng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả mô tả mô hình và lưu ý về việc cần kiểm chứng nội dung đều đúng.

### Câu 8

Vì sao bài học chọn tinh chỉnh DialoGPT thay vì huấn luyện GPT-2 từ đầu, và cần thận trọng thế nào khi đọc các ví dụ về đầu tư hoặc đường đi?

**Đáp án:** Huấn luyện GPT-2 từ đầu không thực tế trong phạm vi bài học, còn DialoGPT đã được tinh chỉnh trên hội thoại và có thể tiếp tục cải thiện bằng dữ liệu hướng dẫn. Ví dụ kiểm thử chỉ cho cảm nhận ban đầu; thông tin đầu tư hay đường đi cần được xác minh độc lập.

## 12. Tóm tắt kiến thức

- GPT chỉ có decoder và học sinh phản hồi bằng cách tiếp tục chuỗi sau hướng dẫn.
- Dữ liệu hướng dẫn gồm cặp instruction–response, được ghép thành một chuỗi và chia train/test.
- Thí nghiệm trong khóa dùng 100.000 mẫu, cắt ở 120 token, 1 epoch và batch size 8.
- DialoGPT là mô hình GPT-2 hội thoại được tinh chỉnh tiếp; không cần huấn luyện GPT-2 từ đầu.
- `mlm=False` đặt mục tiêu causal; đầu ra cần được đánh giá, vì trôi chảy không đồng nghĩa chính xác.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Hugging Face Transformers, DialoGPT, causal language modeling, tokenizer GPT-2.

## 14. Bài học tiếp theo

Tiếp tục với [T5 viết đánh giá sản phẩm: huấn luyện text-to-text](./03-t5-viet-danh-gia-san-pham.md) để so sánh một quy trình sinh văn bản dùng khung text-to-text.
