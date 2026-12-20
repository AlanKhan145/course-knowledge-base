---
id: "nlp-1--10"
title: "Khối xây dựng và tokenizer của BERT trong Hugging Face"
description: "Bạn sẽ giải thích các khối chính của BERT, mã hóa văn bản bằng tokenizer và đọc đúng các tensor đầu vào."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bert", "tokenizer"]
objectives:
  - "Giải thích vai trò của embedding, attention và mô hình đã huấn luyện trong một hệ Transformer."
  - "Phân biệt token, token ID và các token đặc biệt của BERT."
  - "Vận dụng AutoTokenizer để mã hóa, giải mã và tạo batch có padding."
  - "Đọc input_ids, token_type_ids và attention_mask, đồng thời kiểm tra giới hạn độ dài."
prerequisites:
  - "T5: khung text-to-text và bảng so sánh BERT, GPT, T5"
assessment: true
---

# Khối xây dựng và tokenizer của BERT trong Hugging Face
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối kiến trúc BERT với thao tác mã hóa thực tế: từ câu thành token, ID và tensor mà mô hình nhận được. Hiểu tokenizer tương thích, padding và mask giúp tránh đầu vào sai hình dạng hoặc sai ý nghĩa.

## 1. Tổng quan

Các hệ thống NLP đã đi từ luật viết tay, qua phương pháp thống kê, đến học sâu và Transformer. Dù cách tiếp cận thay đổi, máy vẫn cần chuyển văn bản thành số để xử lý. Trong Transformer, embedding biểu diễn các đơn vị văn bản thành vector, attention kết hợp thông tin giữa các vị trí, còn mô hình đã huấn luyện cung cấp các tham số có thể dùng trực tiếp hoặc tinh chỉnh. Bài này tập trung vào cách tokenizer BERT chuẩn bị đầu vào; bài tiếp theo sẽ đọc các vector đầu ra của mô hình.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của embedding, attention và mô hình đã huấn luyện trong một hệ Transformer.
- [ ] Phân biệt token, token ID và các token đặc biệt của BERT.
- [ ] Vận dụng AutoTokenizer để mã hóa, giải mã và tạo batch có padding.
- [ ] Đọc input_ids, token_type_ids và attention_mask, đồng thời kiểm tra giới hạn độ dài.

## 3. Kiến thức cần chuẩn bị

Đọc trước [T5: khung text-to-text và bảng so sánh BERT, GPT, T5](./03-t5-text-to-text-va-so-sanh-bert-gpt-t5.md). Cần nhớ Transformer xử lý một chuỗi biểu diễn số, không thao tác trực tiếp trên chữ. Tokenization chia văn bản thành đơn vị mà mô hình nhận diện; embedding biến ID thành vector có thể đưa vào các lớp mô hình.

## 4. Thử đoán trước

1. Vì sao dùng tokenizer của một mô hình khác có thể khiến đầu vào sai dù vẫn tạo ra số nguyên?
2. Khi ghép câu ngắn và câu dài vào cùng một batch, token đệm cần được đánh dấu thế nào?
3. [CLS] và [SEP] có phải là từ thông thường trong câu không?

## 5. Kiến thức cốt lõi

### 5.1. Các khối xây dựng của Transformer

Một mô hình Transformer cần các **embedding** (vector nhúng) để biểu diễn văn bản bằng số, **attention** (cơ chế chú ý) để kết hợp thông tin giữa các vị trí, và các tham số đã được huấn luyện trước để thực hiện phép biến đổi đã học. Embedding là cầu nối giữa văn bản và mô hình học máy. Các thành phần này đưa ngữ cảnh vào biểu diễn, thay vì chỉ gán cho câu một nhãn rời rạc.

Trong lịch sử NLP, hệ luật xử lý bằng quy tắc do con người viết; phương pháp thống kê khai thác mẫu trong dữ liệu; học sâu và Transformer học biểu diễn phức tạp hơn. Mục tiêu chung vẫn là mã hóa ngôn ngữ thành số có thể xử lý.

### 5.2. Token, token ID và từ vựng

**Tokenizer** (bộ tách và mã hóa token) chuyển văn bản thành một chuỗi **token** (đơn vị văn bản mà mô hình xử lý). Token có thể là từ, dấu câu hoặc mảnh từ. Mỗi token ánh xạ sang một **token ID** (số nguyên đại diện token). ID chỉ có nghĩa trong bảng từ vựng tương ứng, không phải một con số tự diễn tả ý nghĩa từ.

BERT dùng tách từ phụ (**subword tokenization**): từ phổ biến có thể có token riêng, còn từ hiếm hoặc từ ghép có thể được chia thành nhiều mảnh. Với cách viết của BERT, mảnh tiếp nối có thể có tiền tố `##`. Không nên đoán trước một từ thật sẽ bị tách thành những mảnh cụ thể nào; hãy để tokenizer đang dùng quyết định.

Tokenizer là thuật toán cùng bộ từ vựng đã được xác định, không phải mô hình học máy tiếp tục học mỗi lần ta mã hóa câu. Theo tài liệu khóa học, BERT có khoảng 30.000 token; từ vựng của mô hình đa ngôn ngữ có thể tới 200.000 token. Các con số này là quy mô từ vựng được nêu trong tài liệu, không phải số lượng từ trong một ngôn ngữ.

### 5.3. Token đặc biệt và cặp tokenizer–mô hình

BERT thêm token đặc biệt để cấu trúc đầu vào. `[CLS]` đứng đầu chuỗi, có ID 101 trong cấu hình BERT được nêu; `[SEP]` kết thúc hoặc phân tách câu, có ID 102; `[PAD]` dùng để đệm chuỗi ngắn. Câu đơn thường có dạng bắt đầu bằng `[CLS]` và kết thúc bằng `[SEP]`. Với cặp câu, `[SEP]` có thể phân tách các phần.

Phải dùng tokenizer tương thích với mô hình. Ví dụ sau dùng cặp BERT uncased trong Hugging Face Transformers. `AutoModel` tải phần thân mô hình tổng quát; có thể tải BERT trực tiếp bằng `BertModel`. Khi chạy lần đầu cần cài thư viện Transformers và tải mô hình về. Mã dưới đây không in token đầu ra giả định.

```python
from transformers import AutoTokenizer, AutoModel

tok = AutoTokenizer.from_pretrained("bert-base-uncased")
model = AutoModel.from_pretrained("bert-base-uncased")

enc = tok("I love lemon tea", return_tensors="pt")
pieces = tok.convert_ids_to_tokens(enc["input_ids"][0])
decoded = tok.decode(enc["input_ids"][0], skip_special_tokens=True)

batch = tok(
    ["hi", "a much longer sentence"],
    padding=True,
    truncation=True,
    max_length=512,
    return_tensors="pt",
)
```

Trong ví dụ, `pieces` là danh sách token tương ứng với ID, còn `decoded` là văn bản khôi phục và bỏ token đặc biệt. Hai biến này được tạo để người học có thể xem trong môi trường Python. `return_tensors="pt"` yêu cầu đầu ra tensor PyTorch. Với batch, padding làm cho chuỗi có cùng chiều dài; truncation giới hạn chuỗi tối đa 512 token.

### 5.4. Mã hóa và giải mã

Quy trình mã hóa có thể hình dung như sau:

```mermaid
flowchart LR
A["Văn bản"] --> B["Token"]
B --> C["Token ID"]
C --> D["Thêm token đặc biệt"]
D --> E["Tensor đầu vào"]
```

Một token được ánh xạ nhất quán sang cùng ID trong cùng từ vựng: ví dụ từ `lemon` có một ID xác định trong tokenizer đó. Khi giải mã, `tokenizer.decode()` chuyển ID về chuỗi đọc được. Tùy chọn `skip_special_tokens=True` bỏ các token cấu trúc như `[CLS]` và `[SEP]`. Việc giải mã không nhất thiết tái tạo nguyên xi cách viết ban đầu, vì chuẩn hóa và quy tắc tách token có thể làm thay đổi khoảng trắng hoặc dạng chữ.

### 5.5. Ba trường đầu ra

| Trường | Vai trò | Cách đọc |
|---|---|---|
| `input_ids` | Các ID của token sau khi thêm cấu trúc cần thiết | Mỗi vị trí chứa một số nguyên |
| `token_type_ids` | Đánh dấu loại/đoạn câu trong đầu vào cặp | Hữu ích với BERT cho thiết lập Next Sentence Prediction |
| `attention_mask` | Đánh dấu vị trí thật và vị trí đệm | 1 cho token thật, 0 cho token đệm |

Không phải mọi mô hình hay mọi cấu hình đều cần cùng các trường. Hãy kiểm tra những khóa thực sự có trong kết quả tokenizer và dùng đúng đầu vào mà mô hình tương ứng yêu cầu.

### 5.6. Padding, mask và giới hạn độ dài

Khi xử lý nhiều câu cùng lúc, câu ngắn được thêm `[PAD]` để bằng độ dài câu dài nhất trong batch. **Attention mask** (mặt nạ chú ý) phân biệt dữ liệu thật với phần đệm: giá trị 1 cho token thật, 0 cho vị trí đệm. Nhờ đó mô hình biết không xem phần đệm như nội dung cần chú ý. Padding không làm câu ngắn dài thêm về mặt ngữ nghĩa.

| Vị trí | Token thật 1 | Token thật 2 | Token thật 3 | Token thật 4 | Đệm | Đệm |
|---|---:|---:|---:|---:|---:|---:|
| `attention_mask` | 1 | 1 | 1 | 1 | 0 | 0 |

BERT có giới hạn đầu vào tối đa 512 token theo tài liệu khóa học. Tổng này tính cả token văn bản, token đặc biệt và token đệm; vì vậy chuỗi nội dung dài hơn mức còn lại sau khi dành chỗ cho `[CLS]` và `[SEP]` cần được cắt hoặc xử lý theo cách khác. Mỗi token được biểu diễn bằng vector 768 chiều trong BERT được mô tả ở đây. Vì vậy đầu ra lớp cuối thường có chiều dạng [batch, số_token, 768], còn đầu vào ID có chiều [batch, số_token].

## 6. Giải thích chi tiết

Tại sao cần đúng cặp tokenizer và mô hình? Hai tokenizer có thể dùng từ vựng, cách chuẩn hóa và quy tắc tách khác nhau. Một dãy ID hợp lệ về mặt số học nhưng có thể trỏ đến token khác trong từ vựng mà mô hình đã học. Khi ấy mô hình nhận tín hiệu sai mà không nhất thiết báo lỗi rõ ràng. Dùng cùng tên mô hình cho `AutoTokenizer.from_pretrained()` và `AutoModel.from_pretrained()` giúp tránh lệch cặp.

> [!TIP] Kiểm tra cặp
> Tải tokenizer và mô hình từ cùng định danh mô hình. Trước khi đưa batch vào mô hình, kiểm tra kích thước `input_ids` và xác nhận số cột không vượt giới hạn.

Token type IDs thường hữu ích khi BERT nhận hai đoạn câu; chúng đánh dấu các đoạn theo quy ước đầu vào. Chúng không thay thế token ID: `input_ids` nói token nào xuất hiện, còn `token_type_ids` cho biết token thuộc đoạn nào. Với câu đơn, giá trị token type thường không tạo khác biệt đáng kể và một số cấu hình có thể không trả trường này.

> [!WARNING] Đừng nhầm mask
> `attention_mask` dùng để phân biệt token thật và padding, không phải nhãn cho từ bị che trong bài toán masked language modeling. Mask của padding cũng không tự rút ngắn tensor; nó chỉ đánh dấu vị trí cần bỏ qua.

Một “viên ngọc ẩn” của mô hình đã huấn luyện là biểu diễn embedding giàu thông tin ngữ cảnh. Tuy nhiên, tokenizer chỉ tạo ID, chưa tự tạo vector ngữ nghĩa. Mô hình tra cứu embedding và biến đổi chúng qua các lớp attention. Bài kế tiếp sẽ phân biệt các biểu diễn đầu ra như `last_hidden_state` và `pooler_output`; ở đây chỉ cần nhớ ID là đầu vào rời rạc, còn vector là biểu diễn số liên tục.

Giới hạn 512 token cần tính sau khi thêm các token đặc biệt. Nếu văn bản ban đầu dài 512 token, thêm `[CLS]` và `[SEP]` sẽ vượt giới hạn. Với `truncation=True, max_length=512`, tokenizer cắt phần vượt; điều đó có thể làm mất thông tin ở cuối câu. Chọn giới hạn phải cân bằng giữa nội dung cần giữ và khả năng xử lý của mô hình.

## 7. Ví dụ minh họa

Giả sử cần đưa hai câu có lần lượt 3 và 5 token thật vào BERT cùng một batch. Ta tính độ dài trước khi mã hóa:

1. Câu thứ nhất có 3 token thật. Thêm `[CLS]` và `[SEP]`, tổng là 3 + 2 = 5 token.
2. Câu thứ hai có 5 token thật. Thêm hai token đặc biệt, tổng là 5 + 2 = 7 token.
3. Batch cần chiều dài 7, nên câu thứ nhất được thêm 2 vị trí `[PAD]`.
4. Năm vị trí đầu câu ngắn là token thật, hai vị trí cuối là đệm. Vì thế mask là `[1,1,1,1,1,0,0]`.

Kiểm tra lại: mask có 7 phần tử, đúng bằng chiều dài batch; có 5 số 1 và 2 số 0, khớp 5 token sau khi thêm token đặc biệt và 2 vị trí đệm. Đây là phép tính tay, không phải kết quả chạy mô hình.

## 8. Thực hành

Tự xác định độ dài và mask cho hai câu có 4 và 6 token thật, khi mỗi câu được thêm `[CLS]` và `[SEP]`. Sau đó nhìn đoạn mã mẫu và kiểm tra cách tokenizer tạo batch.

- [ ] Tính độ dài sau khi thêm hai token đặc biệt cho từng câu.
- [ ] Tìm chiều dài chung và số vị trí đệm của câu ngắn.
- [ ] Viết attention mask cho câu ngắn.
- [ ] Giải thích vì sao mask không chứa 1 tại vị trí `[PAD]`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Câu thứ nhất dài 4 + 2 = 6 token; câu thứ hai dài 6 + 2 = 8 token. Batch dài 8, nên câu ngắn có 2 vị trí đệm. Mask của câu ngắn là `[1,1,1,1,1,1,0,0]`: sáu số 1 ứng với bốn token thật và hai token đặc biệt; hai số 0 ứng với hai token đệm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm token với token ID** — token là mảnh văn bản; ID là số nguyên ánh xạ token theo từ vựng.
- **Nhầm tokenizer với mô hình** — tokenizer phân đoạn và mã hóa bằng thuật toán/từ vựng cố định; mô hình học các phép biến đổi trên biểu diễn.
- **Nhầm padding với nội dung** — `[PAD]` chỉ giúp các chuỗi cùng chiều dài, và mask đánh dấu các vị trí ấy bằng 0.
- **Nhầm token type IDs với attention mask** — trường đầu tiên phân biệt đoạn câu; trường thứ hai phân biệt vị trí thật với vị trí đệm.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi từ câu văn đến tensor đầu vào BERT.
2. Vì sao một token ID chỉ có ý nghĩa khi biết tokenizer và từ vựng tương ứng?
3. Hãy giải thích vai trò riêng của `input_ids`, `token_type_ids` và `attention_mask`.
4. Khi nào giới hạn 512 token có thể khiến một phần thông tin bị mất?

## 11. Câu hỏi ôn tập

### Câu 1

Tokenizer có nhiệm vụ chính nào khi chuẩn bị văn bản cho BERT?

A. Chia văn bản thành token và ánh xạ chúng thành ID  
B. Huấn luyện lại trọng số attention cho mỗi câu mới  
C. Tạo nhãn phân loại đúng cho văn bản đầu vào  
D. Chọn GPU phù hợp dựa trên số token của câu  

**Đáp án:** A. **Giải thích:** Tokenizer tạo token và ID. B mô tả việc huấn luyện mô hình, C là nhãn tác vụ, D không phải chức năng tokenizer.

### Câu 2

Một nhà phát triển tải BERT bằng `AutoModel`. Cách nào phù hợp để mã hóa đầu vào?

A. Chọn tokenizer bất kỳ vì mọi ID đều là số nguyên  
B. Dùng tokenizer tương thích, thường tải từ cùng định danh mô hình  
C. Tự sắp xếp token theo thứ tự bảng chữ cái rồi đánh số  
D. Xóa mọi token đặc biệt trước khi gọi mô hình để đơn giản hóa chuỗi  

**Đáp án:** B. **Giải thích:** Từ vựng và quy tắc tokenizer phải khớp mô hình. A và C có thể tạo ID lệch nghĩa; D bỏ cấu trúc mà mô hình có thể cần.

### Câu 3

Giá trị nào trong `attention_mask` thường đánh dấu vị trí padding?

A. 1, vì mô hình cần chú ý thêm vào đệm  
B. ID 101, vì padding luôn trùng với `[CLS]`  
C. 0, để phân biệt vị trí đệm với token thật  
D. Giá trị thay đổi theo độ dài từ trong câu  

**Đáp án:** C. **Giải thích:** Mask thường là 1 cho token thật và 0 cho đệm. A đảo quy ước, B nhầm ID đặc biệt, D không liên quan.

### Câu 4

Với BERT được mô tả trong bài, vector biểu diễn mỗi token có chiều nào?

A. 512 chiều, bằng giới hạn độ dài đầu vào  
B. 30.000 chiều, bằng quy mô từ vựng gần đúng  
C. 200.000 chiều, bằng quy mô có thể có của mô hình đa ngôn ngữ  
D. 768 chiều, còn 512 là giới hạn tổng số token đầu vào  

**Đáp án:** D. **Giải thích:** BERT được mô tả có vector 768 chiều và giới hạn độ dài 512 token. Các con số về từ vựng không phải chiều vector.

### Câu 5

Trường nào đánh dấu loại đoạn câu trong thiết lập BERT cho hai câu, và trường nào phân biệt token thật với padding? (chọn nhiều)

A. `token_type_ids` đánh dấu đoạn câu  
B. `input_ids` đánh dấu padding bằng số 0 ở mọi cấu hình  
C. `attention_mask` đánh dấu token thật và padding  
D. `[SEP]` là tensor mask cho toàn bộ batch  

**Đáp án:** A, C. **Giải thích:** Token type IDs biểu thị đoạn; attention mask phân biệt nội dung với đệm. Input IDs mã hóa token, còn `[SEP]` là token đặc biệt chứ không phải tensor mask.

### Câu 6

Đúng hay sai: Tokenizer BERT là thuật toán dùng từ vựng đã xác định và không tiếp tục học lại sau mỗi lần mã hóa câu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tokenizer dùng quy tắc và bảng từ vựng cố định khi mã hóa; các lần gọi không tự huấn luyện lại nó.

### Câu 7

Một câu có 3 token thật và được thêm `[CLS]`, `[SEP]`. Khi ghép với câu dài hơn khiến batch dài 7 vị trí, mask của câu ngắn là gì?

**Đáp án:** `[1,1,1,1,1,0,0]`. Ba token thật và hai token đặc biệt tạo năm vị trí thật; hai vị trí còn lại là padding nên nhận 0.

## 12. Tóm tắt kiến thức

- Transformer biểu diễn văn bản thành số qua embedding, rồi dùng attention kết hợp thông tin theo ngữ cảnh.
- Tokenizer tách văn bản thành token và ánh xạ token sang ID; BERT có thể chia từ hiếm thành mảnh từ phụ.
- Luôn ghép tokenizer tương thích với mô hình; `[CLS]`, `[SEP]` cấu trúc đầu vào, còn `[PAD]` đệm chuỗi.
- `input_ids`, `token_type_ids` và `attention_mask` có vai trò khác nhau; mask thường ghi 1 cho token thật, 0 cho padding.
- BERT được mô tả có giới hạn 512 token và vector 768 chiều cho mỗi token.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Tên thư viện hoặc khái niệm nên tự tra cứu thêm: Hugging Face Transformers, AutoTokenizer, AutoModel, BertModel, subword tokenization, attention mask.

## 14. Bài học tiếp theo

Tiếp tục với [Word embeddings: last_hidden_state, pooler_output và cosine](./05-word-embeddings-last-hidden-state-va-pooler-output.md) để tìm hiểu cách đọc và so sánh các vector mà BERT trả về.
