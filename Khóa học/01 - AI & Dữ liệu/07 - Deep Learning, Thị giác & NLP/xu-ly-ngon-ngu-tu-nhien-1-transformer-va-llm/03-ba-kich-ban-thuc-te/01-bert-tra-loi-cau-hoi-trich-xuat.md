---
id: "nlp-1--15"
title: "BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài"
description: "Giải thích cách BERT trích xuất câu trả lời, đánh giá điểm dự đoán và xử lý văn bản dài bằng cửa sổ trượt."
order: 1
duration: 28
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bert", "hoi-dap"]
objectives:
  - "Giải thích cách BERT biểu diễn câu hỏi và ngữ cảnh để dự đoán đoạn trả lời."
  - "Diễn giải chỉ số bắt đầu, kết thúc và điểm tin cậy của câu trả lời."
  - "So sánh cắt cụt với cửa sổ trượt khi ngữ cảnh vượt giới hạn."
  - "Vận dụng quy trình chọn câu trả lời và nhận diện trường hợp không có đáp án."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách BERT tìm một đoạn văn bản làm câu trả lời và cách xử lý ngữ cảnh dài hơn giới hạn đầu vào. Điểm dự đoán giúp so sánh các đoạn, nhưng không tự nó chứng minh câu trả lời đúng.

## 1. Tổng quan

Trong hệ thống hỏi đáp trích xuất, người dùng cung cấp câu hỏi cùng một đoạn văn bản; mô hình phải tìm câu trả lời ngay trong đoạn đó. Đây là một ứng dụng phù hợp với BERT đã tinh chỉnh cho hỏi đáp. Bài này chuyển từ các khái niệm và công cụ trong "Ôn tập Module 2: thuật ngữ và đề kiểm tra" sang một quy trình thực tế, từ mã hóa đến chọn đoạn trả lời. Cuối cùng, ta xử lý ngữ cảnh dài bằng cửa sổ trượt và xem xét những trường hợp đoạn văn không chứa câu trả lời.

## 2. Mục tiêu học tập

- [ ] Giải thích cách BERT biểu diễn câu hỏi và ngữ cảnh để dự đoán đoạn trả lời.
- [ ] Diễn giải chỉ số bắt đầu, kết thúc và điểm tin cậy của câu trả lời.
- [ ] So sánh cắt cụt với cửa sổ trượt khi ngữ cảnh vượt giới hạn.
- [ ] Vận dụng quy trình chọn câu trả lời và nhận diện trường hợp không có đáp án.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-bert-gpt-t5-va-thuc-hanh-hugging-face/08-on-tap-module-2.md). Đã học nội dung nền tảng về BERT và Hugging Face. BERT là mô hình chỉ encoder, đọc các token trong quan hệ hai chiều; tokenizer biến văn bản thành các token và ID. Trong tác vụ hỏi đáp, đầu ra không phải văn bản tự do như mô hình sinh, mà là vị trí của một đoạn trong ngữ cảnh.

## 4. Thử đoán trước

1. Vì sao mô hình cần nhận cả câu hỏi lẫn ngữ cảnh?
2. Nếu câu trả lời nằm gần cuối văn bản dài, việc cắt phần cuối có thể gây ra điều gì?
3. Điểm tin cậy cao nhất trong nhiều đoạn có đảm bảo đoạn đó đúng không?

## 5. Kiến thức cốt lõi

### 5.1. Hỏi đáp trích xuất là gì?

**Extractive question answering** (hỏi đáp trích xuất) nhận một ngữ cảnh và một câu hỏi làm đầu vào, rồi chọn câu trả lời từ chính đoạn văn bản trong ngữ cảnh. Mô hình không cần sáng tác câu trả lời mới. Chẳng hạn, nếu đoạn văn nói có tám loài hươu cao cổ và câu hỏi là “Có bao nhiêu loài hươu cao cổ?”, đáp án mong đợi là “tám loài”.

### 5.2. Chọn mô hình đã tinh chỉnh

Không cần huấn luyện BERT từ đầu nếu đã có mô hình phù hợp. Có thể tìm mô hình trên **Hugging Face Model Hub** (kho mô hình Hugging Face); một lựa chọn là BERT đã tinh chỉnh trên **SQuAD** (Stanford Question Answering Dataset), tập dữ liệu cho hỏi đáp. Ví dụ tên mô hình dùng trong mã là `bert-large-uncased-whole-word-masking-finetuned-squad`. Đây chỉ là một ví dụ mô hình đã tinh chỉnh cho SQuAD; mô hình cụ thể cần khớp ngôn ngữ và cách dùng của dữ liệu thực tế.

### 5.3. Ghép câu hỏi với ngữ cảnh

**Tokenizer** mã hóa câu hỏi và ngữ cảnh thành một chuỗi token duy nhất. Các token đặc biệt như `[CLS]` đánh dấu đầu chuỗi và `[SEP]` phân cách các phần. Mô hình được huấn luyện để nhận biết đâu là câu hỏi, đâu là ngữ cảnh từ cấu trúc này.

```text
[CLS] câu hỏi [SEP] ngữ cảnh [SEP]
```

### 5.4. Dự đoán hai đầu mút

Đầu phân loại của **AutoModelForQuestionAnswering** tạo ra các **logits** (điểm chưa chuẩn hóa) cho vị trí bắt đầu và kết thúc. Áp dụng **softmax** chuyển logits thành phân phối điểm xác suất trên các vị trí token. Vị trí có xác suất cao nhất cho điểm bắt đầu và điểm kết thúc tạo thành đoạn dự đoán.

```mermaid
flowchart LR
A["Câu hỏi và ngữ cảnh"] --> B["Token hóa với dấu phân cách"]
B --> C["BERT dự đoán điểm đầu và cuối"]
C --> D["Chọn đoạn token"]
D --> E["Giải mã thành câu trả lời"]
```

### 5.5. Từ vị trí token thành câu trả lời

Từ điển của tokenizer ánh xạ ID sang token; tokenizer giải mã dãy token được chọn thành văn bản đọc được. Câu trả lời một token có thể là `eight`. Nếu câu trả lời gồm nhiều token, ta giải mã cả dải từ vị trí bắt đầu đến hết vị trí kết thúc để ghép thành chuỗi hoàn chỉnh.

Một hàm `predict_answer(context, question)` có thể trả về câu trả lời, hai chỉ số đầu mút và **confidence score** (điểm tin cậy). Cách tính đơn giản là trung bình xác suất tại hai đầu mút: `(p_start + p_end) / 2`. Đây là điểm tương đối để xếp hạng dự đoán, không phải xác suất chắc chắn đáp án đúng.

### 5.6. Cắt cụt hay cửa sổ trượt?

Đầu vào BERT thường bị giới hạn 512 token. Theo tài liệu khóa học, con số đó được ước lượng khoảng 300 từ; số từ thực tế thay đổi theo tokenizer và văn bản. Cắt cụt để vừa giới hạn có thể bỏ mất đoạn chứa đáp án. **Sliding window** (cửa sổ trượt) chia văn bản thành các đoạn chồng lặp để tăng cơ hội bao phủ.

| Cách xử lý | Ưu điểm | Hạn chế |
|---|---|---|
| Cắt cụt | Đơn giản, chỉ chạy một đoạn | Có thể loại phần chứa đáp án |
| Cửa sổ trượt | Bao phủ văn bản qua nhiều đoạn chồng lặp | Tốn nhiều lượt chạy và cần chọn giữa các dự đoán |

## 6. Giải thích chi tiết

Với một câu hỏi, BERT dự đoán hai vị trí trong chuỗi đầu vào. Khi giải mã, cần đảm bảo đoạn trả lời thuộc phần ngữ cảnh, không phải câu hỏi hay token phân cách. Trong mã minh họa bên dưới, đầu ra được giải mã từ hai vị trí dự đoán; đối với ứng dụng vững chắc hơn, nên kiểm tra rằng chỉ số nằm trong phần ngữ cảnh và điểm bắt đầu không đứng sau điểm kết thúc.

Có thể xem các xác suất bằng **Plotly** dưới dạng đồ thị: trục ngang là vị trí token, màu xanh biểu thị điểm bắt đầu và màu đỏ biểu thị điểm kết thúc. Đồ thị giúp người học thấy mô hình tập trung ở đâu. Nó không thay thế việc kiểm tra nội dung văn bản.

> [!NOTE] Hiệu chỉnh
> `[CLS]` chỉ có thể được diễn giải là “không có câu trả lời” khi mô hình được huấn luyện cho thiết lập cho phép câu không trả lời được, như SQuAD phiên bản 2. Mô hình chỉ huấn luyện theo thiết lập SQuAD phiên bản 1 thường vẫn chọn một đoạn, kể cả khi ngữ cảnh không có đáp án.

> [!WARNING] Điểm tin cậy
> Trung bình xác suất của hai đầu mút là một phép đo tiện lợi, không phải xác suất hiệu chuẩn rằng đáp án đúng. Khi chọn giữa nhiều cửa sổ, điểm cao nhất chỉ cho biết mô hình ưu tiên đoạn nào trong các đoạn đã xét.

Với văn bản dài, chia thành câu rồi tạo nhóm chồng lặp. Ví dụ, nhóm ba câu và bước nhảy một câu tạo các khối câu 1–3, 2–4, 3–5, v.v. Chồng lặp giúp câu trả lời gần ranh giới khối vẫn xuất hiện trọn vẹn trong ít nhất một khối. Chạy mô hình trên từng khối với từng câu hỏi, sau đó xếp hạng câu trả lời theo điểm tin cậy. Theo thí nghiệm trong khóa, câu hỏi đơn giản được trả lời đúng và câu hỏi dài từng thất bại khi cắt ngữ cảnh có thể được trả lời đúng sau khi dùng khối trượt; kết quả phụ thuộc mô hình, phiên bản thư viện và phần cứng.

> [!TIP] Chọn khối
> Nếu hai khối đưa ra cùng một câu trả lời, hãy giữ lại điểm và vị trí khối để kiểm tra. Nếu chúng trả lời khác nhau, đọc lại các đoạn văn bản thay vì chỉ dựa vào một con số.

## 7. Ví dụ minh họa

Giả sử một đoạn văn có bảy câu, và câu trả lời xuất hiện ở câu thứ năm. Ta dùng nhóm ba câu, bước nhảy một câu. Cách tính tay số khối là `7 − 3 + 1 = 5`: câu 1–3, 2–4, 3–5, 4–6 và 5–7. Câu thứ năm xuất hiện trong ba khối liên tiếp, nên có nhiều cơ hội được xét trong ngữ cảnh lân cận.

Giả sử cửa sổ thứ ba dự đoán điểm bắt đầu `0,90` và điểm kết thúc `0,70`. Điểm trung bình tính tay là `(0,90 + 0,70) / 2 = 0,80`. Ta chạy cùng câu hỏi trên cả năm khối, rồi lấy đáp án từ khối có điểm cao nhất. Nếu nhiều khối có điểm gần nhau hoặc đưa ra đáp án mâu thuẫn, cần kiểm tra thủ công câu văn chứa đáp án. Điểm `0,80` không có nghĩa là xác suất đúng 80%.

Mã dưới đây minh họa cách tải mô hình hỏi đáp, mã hóa và chọn đoạn. Chạy lần đầu cần cài thư viện Transformers và PyTorch, đồng thời tải mô hình về. Tải mô hình lớn cần tài nguyên phù hợp.

```python
from transformers import AutoTokenizer, AutoModelForQuestionAnswering
import torch

name = "bert-large-uncased-whole-word-masking-finetuned-squad"
tok = AutoTokenizer.from_pretrained(name)
model = AutoModelForQuestionAnswering.from_pretrained(name)

def predict_answer(context, question):
    enc = tok(question, context, return_tensors="pt",
              truncation="only_second", max_length=512)
    with torch.no_grad():
        out = model(**enc)
    start_p = torch.softmax(out.start_logits, dim=-1)[0]
    end_p = torch.softmax(out.end_logits, dim=-1)[0]
    s, e = int(start_p.argmax()), int(end_p.argmax())
    conf = float((start_p[s] + end_p[e]) / 2)
    answer = None if s == 0 else tok.decode(enc["input_ids"][0][s:e + 1])
    return answer, (s, e), conf
```

## 8. Thực hành

Thiết kế quy trình chọn dự đoán tốt nhất từ các cửa sổ. Dùng câu hỏi “Thành phố nào là thủ đô?” và ba khối văn bản giả định. Mỗi dự đoán có câu trả lời, cặp chỉ số, điểm tin cậy và cờ cho biết mô hình chọn `[CLS]`. Hãy viết quy tắc lựa chọn và hai điều kiện để kết luận “không tìm thấy đáp án”.

- [ ] Bỏ qua cửa sổ có dự đoán `[CLS]` nếu mô hình hỗ trợ câu không trả lời được.
- [ ] Chỉ xét dự đoán có điểm vượt ngưỡng do ứng dụng đặt ra.
- [ ] Chọn dự đoán hợp lệ có điểm cao nhất; nêu cách xử lý khi không còn dự đoán hợp lệ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Duyệt các cửa sổ và loại dự đoán `[CLS]`. Tiếp tục loại những dự đoán dưới ngưỡng đã chọn trên tập kiểm định phù hợp. Trong các dự đoán còn lại, chọn điểm cao nhất và trả về đáp án cùng cửa sổ nguồn. Nếu không có dự đoán nào qua được hai điều kiện, trả “không tìm thấy đáp án”. Ngưỡng cần được hiệu chỉnh trên dữ liệu của ứng dụng; không nên chọn tùy tiện rồi xem điểm như xác suất đúng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm điểm tin cậy với xác suất đúng** — điểm trung bình hai đầu mút chỉ hỗ trợ xếp hạng; nó không đảm bảo độ chính xác.
- **Nhầm `[CLS]` luôn có nghĩa là không có đáp án** — diễn giải đó chỉ phù hợp với mô hình được huấn luyện cho câu không trả lời được.
- **Nhầm cắt cụt với cửa sổ trượt** — cắt cụt loại phần vượt giới hạn; cửa sổ trượt chạy trên nhiều khối chồng lặp.
- **Nhầm token với từ** — giới hạn 512 áp dụng cho token; một từ có thể được tách thành nhiều token.

## 10. Giải thích bằng lời của bạn

1. Hỏi đáp trích xuất khác với sinh câu trả lời ở điểm nào?
2. `[CLS]` và `[SEP]` giúp tổ chức đầu vào ra sao?
3. Vì sao cửa sổ trượt hữu ích khi văn bản dài?
4. Điểm tin cậy cần được diễn giải thận trọng như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Hỏi đáp trích xuất với BERT nhận đầu vào nào và tìm câu trả lời ở đâu?

A. Câu hỏi cùng ngữ cảnh, rồi chọn đoạn trong ngữ cảnh  
B. Chỉ câu hỏi, rồi tạo một đoạn mới không cần văn bản tham chiếu  
C. Chỉ ngữ cảnh, rồi đoán câu hỏi mà người dùng có thể đặt  
D. Câu hỏi cùng nhãn chủ đề, rồi truy xuất một đoạn từ dữ liệu huấn luyện  

**Đáp án:** A. **Giải thích:** Mô hình nhận câu hỏi và ngữ cảnh, rồi trích đoạn từ chính ngữ cảnh; các lựa chọn khác bỏ thiếu đầu vào hoặc mô tả tác vụ sinh.

### Câu 2

Trong đầu vào hỏi đáp, vai trò phù hợp của `[CLS]` và `[SEP]` là gì?

A. Cả hai thay thế toàn bộ từ vựng bằng một nhãn phân loại duy nhất  
B. `[CLS]` đánh dấu đầu chuỗi, còn `[SEP]` phân cách các phần của đầu vào  
C. `[SEP]` là câu trả lời mặc định, còn `[CLS]` đánh dấu kết thúc ngữ cảnh  
D. Hai token này được chèn sau khi mô hình đã chọn xong đoạn trả lời  

**Đáp án:** B. **Giải thích:** Các token đặc biệt giúp cấu trúc chuỗi câu hỏi và ngữ cảnh trước khi đưa vào mô hình.

### Câu 3

BERT dự đoán vị trí bắt đầu và kết thúc của câu trả lời để làm gì?

A. Ước lượng số câu trong ngữ cảnh và bỏ mọi câu còn lại  
B. Chọn hai token bất kỳ rồi yêu cầu mô hình viết lại toàn bộ văn bản  
C. Xác định dải token trong đầu vào có thể giải mã thành đoạn trả lời  
D. Tìm một câu hỏi mới phù hợp với chủ đề của đoạn văn  

**Đáp án:** C. **Giải thích:** Hai đầu mút xác định dải token cần giải mã; chúng không biểu thị số câu hay tác vụ viết lại.

### Câu 4

Cách xử lý nào phù hợp hơn khi câu trả lời có thể nằm ở phần cuối ngữ cảnh dài hơn giới hạn đầu vào?

A. Chỉ giữ câu hỏi và bỏ ngữ cảnh để mô hình tự suy luận  
B. Chạy một lần trên phần đầu, vì mọi câu trả lời đều xuất hiện ở đó  
C. Tăng số từ bằng cách bỏ token phân cách mà không chia văn bản  
D. Chia văn bản thành các cửa sổ chồng lặp, chạy từng khối rồi so sánh dự đoán  

**Đáp án:** D. **Giải thích:** Cửa sổ trượt tăng độ bao phủ, còn cắt phần cuối có thể loại mất câu trả lời.

### Câu 5

Câu nào đúng về điểm tin cậy tính bằng trung bình xác suất đầu và cuối? (chọn nhiều)

A. Luôn bằng xác suất hiệu chuẩn rằng toàn bộ câu trả lời đúng  
B. Có thể dùng để xếp hạng dự đoán giữa các cửa sổ  
C. Có thể giúp phân tích vị trí mô hình ưu tiên  
D. Chứng minh mô hình đã đọc đúng mọi câu trong ngữ cảnh  

**Đáp án:** B, C. **Giải thích:** Điểm này hữu ích để so sánh và phân tích nhưng không phải xác suất đúng được bảo đảm, cũng không chứng minh mô hình hiểu toàn bộ văn bản.

### Câu 6

Đúng hay sai: Với mọi mô hình BERT hỏi đáp, dự đoán `[CLS]` luôn có nghĩa chắc chắn là ngữ cảnh không chứa đáp án.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cách diễn giải `[CLS]` là không có đáp án cần mô hình được huấn luyện cho thiết lập có câu không trả lời được.

### Câu 7

Một ứng dụng chia văn bản thành các cửa sổ rồi chọn kết quả. Nêu một quy trình ngắn để trả lời hoặc kết luận không tìm thấy đáp án.

**Đáp án:** Chạy mô hình trên từng cửa sổ và ghi câu trả lời, điểm cùng cờ `[CLS]`. Loại các cửa sổ không hợp lệ hoặc dưới ngưỡng đã hiệu chỉnh, chọn điểm cao nhất trong phần còn lại; nếu không còn cửa sổ nào, trả “không tìm thấy đáp án”.

## 12. Tóm tắt kiến thức

- Hỏi đáp trích xuất chọn đoạn trả lời trực tiếp từ ngữ cảnh được đưa vào cùng câu hỏi.
- BERT hỏi đáp dự đoán điểm bắt đầu và kết thúc; giải mã dải token thành văn bản.
- Điểm trung bình xác suất hai đầu mút hữu ích để xếp hạng, không phải bảo đảm đáp án đúng.
- Giới hạn 512 token có thể làm mất thông tin nếu cắt cụt; cửa sổ chồng lặp giúp bao phủ ngữ cảnh dài.
- Chỉ coi `[CLS]` là dấu hiệu không có câu trả lời khi mô hình hỗ trợ thiết lập đó; kiểm tra thủ công vẫn cần thiết.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên nên tự tra cứu thêm: BERT, SQuAD, Hugging Face Transformers, Plotly, sliding window.

## 14. Bài học tiếp theo

[GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn](./02-gpt-lam-theo-huong-dan.md) giúp bạn chuyển từ trích xuất đoạn có sẵn sang tinh chỉnh mô hình để làm theo chỉ dẫn.
