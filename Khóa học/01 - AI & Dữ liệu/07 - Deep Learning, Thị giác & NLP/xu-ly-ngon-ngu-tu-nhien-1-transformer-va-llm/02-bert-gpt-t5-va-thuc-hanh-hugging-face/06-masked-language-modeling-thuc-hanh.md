---
id: "nlp-1--12"
title: "Masked language modeling: BERT điền từ bị che"
description: "Giải thích mục tiêu masked language modeling và thực hành đọc logits, đổi thành xác suất rồi xem các token BERT dự đoán."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bert", "hugging-face"]
objectives:
  - "Giải thích cách masked language modeling tạo tín hiệu huấn luyện tự giám sát cho BERT."
  - "Mô tả luồng từ câu có [MASK] đến logits, xác suất và các token dự đoán."
  - "Vận dụng BertForMaskedLM và tokenizer để tìm dự đoán tại vị trí bị che."
  - "Tính softmax đơn giản và giải thích ảnh hưởng của nhiệt độ lên phân bố xác suất."
prerequisites:
  - "Word embeddings: last_hidden_state, pooler_output và cosine"
assessment: true
---

# Masked language modeling: BERT điền từ bị che

> [!SUMMARY] Tóm tắt nhanh
> Masked language modeling huấn luyện BERT dự đoán token bị che dựa vào ngữ cảnh hai phía. Bài này lần theo quy trình từ [MASK] đến logits, xác suất và các token đứng đầu.

## 1. Tổng quan

BERT là mô hình chỉ encoder, được tiền huấn luyện để đọc ngữ cảnh hai chiều. Một mục tiêu huấn luyện chính của BERT là **masked language modeling** (MLM, mô hình ngôn ngữ có mặt nạ): che một phần token trong câu rồi yêu cầu mô hình dự đoán nội dung bị ẩn. Cách học này giúp mô hình nắm cấu trúc và ngữ nghĩa từ văn bản mà không cần con người gắn nhãn từng ví dụ. Trong bài này, ta biến một câu có [MASK] thành tensor, lấy điểm dự đoán tại đúng vị trí ấy và hiểu các điểm đó có nghĩa gì.

## 2. Mục tiêu học tập

- [ ] Giải thích cách MLM tạo tín hiệu tự giám sát cho BERT.
- [ ] Mô tả luồng từ câu có [MASK] đến logits, xác suất và token dự đoán.
- [ ] Dùng BertForMaskedLM cùng tokenizer để tìm dự đoán tại vị trí bị che.
- [ ] Tính softmax đơn giản và giải thích tác động của nhiệt độ.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Word embeddings: last_hidden_state, pooler_output và cosine](./05-word-embeddings-last-hidden-state-va-pooler-output.md). Hãy nhớ tokenizer biến văn bản thành token ID; mô hình nhận các ID đó và trả về biểu diễn số. BERT dùng ngữ cảnh bên trái lẫn bên phải để tính biểu diễn cho mỗi vị trí. MLM bổ sung một đầu dự đoán token vào các biểu diễn này.

## 4. Thử đoán trước

1. Khi một token bị che ở giữa câu, vì sao những từ đứng sau nó vẫn có thể giúp dự đoán?
2. Mô hình trả về điểm cho toàn bộ từ vựng ở mọi vị trí hay chỉ trả về một từ?
3. Nếu hai token có điểm bằng nhau, softmax sẽ phân biệt chúng thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Che token để tạo mục tiêu học

Trong lúc tạo ví dụ MLM, một phần nhỏ token được chọn để làm mục tiêu dự đoán. Các vị trí này được thay đổi hoặc che theo quy tắc của tác vụ; ký hiệu [MASK] là token đặc biệt có trong từ vựng tokenizer của BERT. Mục tiêu là đoán token gốc. Việc chọn chỉ một phần token giúp mô hình học từ tín hiệu dự đoán trong khi vẫn quan sát phần lớn câu.

Ví dụ câu: “I want to [MASK] some pizza tonight.” Token bị che có thể là một động từ. Để điền hợp lý, mô hình cần kết hợp “want to”, “some pizza” và “tonight”, thay vì chỉ nhìn riêng dấu [MASK]. Đây là **tự giám sát**: văn bản tự cung cấp mục tiêu, vì token gốc trước khi bị che đã có sẵn, không cần nhãn thủ công do con người tạo.

### 5.2. Từ văn bản tới logits

Ta dùng **BertForMaskedLM** (BERT có đầu dự đoán cho MLM). Tokenizer mã hóa câu thành tensor, thường gồm `input_ids` và một số trường đầu vào liên quan. Khi truyền tensor vào mô hình, đầu ra `logits` là các điểm số chưa chuẩn hóa. Ở mỗi vị trí, mô hình có một vector điểm với một phần tử cho mỗi token trong vốn từ vựng; trong ví dụ BERT cơ sở, kích thước vốn từ vựng xấp xỉ 30.000.

Nếu câu có số token là L và vốn từ vựng có V token thì logits có dạng [1, L, V] cho một câu. Con số V gần 30.000 là giá trị xấp xỉ nêu trong tài liệu khóa học; vốn từ vựng thực tế tùy tokenizer. Mỗi hàng điểm ứng với một vị trí trong câu, nên ta phải lấy hàng tại vị trí [MASK] thay vì đọc nhầm điểm ở một từ khác.

### 5.3. Từ logits đến xác suất và top-k

**Softmax** biến các điểm số tại một vị trí thành phân bố xác suất. Xác suất của các token cộng lại bằng 1. Sau đó **top-k** (k token có xác suất cao nhất) cho biết những lựa chọn mô hình ưu tiên. Với câu pizza, top 5 theo thí nghiệm trong khóa là “have”, “get”, “eat”, “make”, “order”. Đây là các dự đoán minh họa đã được ghi nhận trong tài liệu khóa học; kết quả chạy thực tế phụ thuộc mô hình, phiên bản thư viện và phần cứng.

```mermaid
flowchart LR
A["Logits tại vị trí của token MASK"] --> B["Softmax thành xác suất"]
B --> C["Xếp hạng token"]
C --> D["Top-k dự đoán"]
```

### 5.4. Quy trình Hugging Face

Cài thư viện cần thiết và tải mô hình về ở lần chạy đầu. Mẫu dưới đây dùng API quen thuộc của Hugging Face Transformers và PyTorch. Nó lấy logits, xác định chỉ số [MASK], áp dụng softmax và chọn năm token đứng đầu:

```python
import torch
from transformers import AutoTokenizer, BertForMaskedLM

tok = AutoTokenizer.from_pretrained('bert-base-uncased')
model = BertForMaskedLM.from_pretrained('bert-base-uncased')
enc = tok('I want to [MASK] some pizza tonight.', return_tensors='pt')
with torch.no_grad():
    logits = model(**enc).logits
mask_idx = (enc['input_ids'][0] == tok.mask_token_id).nonzero(as_tuple=True)[0]
probs = torch.softmax(logits[0, mask_idx], dim=-1)
top = torch.topk(probs, 5, dim=-1)
print(tok.convert_ids_to_tokens(top.indices[0]))
```

## 6. Giải thích chi tiết

### 6.1. Vì sao mô hình cần ngữ cảnh hai phía?

Trong câu “I want to [MASK] some pizza tonight”, “want to” gợi ý một hành động, còn “some pizza tonight” gợi ý hành động liên quan đến thức ăn. Các từ ở cả hai phía cùng giới hạn cách điền. MLM vì vậy khác với việc chỉ đoán từ tiếp theo: mục tiêu đang nằm ở giữa câu, và BERT có thể dùng nội dung trước lẫn sau vị trí đó.

Mô hình không nhất thiết khôi phục chính xác từ ban đầu trong mọi ngữ cảnh. Nhiều cách điền có thể hợp lý. Các dự đoán “have”, “get”, “eat”, “make”, “order” đều có thể tạo câu tự nhiên, dù sắc thái nghĩa khác nhau. Xem top-k giúp nhận biết sự mơ hồ thay vì giả định chỉ có một đáp án duy nhất.

### 6.2. Đọc kích thước tensor và chọn đúng hàng

Với một câu, `logits` có dạng [1, số_token, ~30.000]. Trục đầu là batch, trục giữa là vị trí token, trục cuối là điểm của các token trong từ vựng. `logits[0, mask_idx]` có hình dạng [1, ~30.000], vì ta lấy câu đầu trong batch và hàng điểm ứng với vị trí mặt nạ. Dấu `~` nhắc rằng kích thước từ vựng xấp xỉ, không phải một hằng số phổ quát.

`mask_idx` được tìm bằng cách so sánh `input_ids` với ID đặc biệt của [MASK]. Cách này an toàn hơn việc đoán chỉ số dựa trên số từ trong câu, vì tokenizer có thể chia câu thành nhiều token con hoặc chèn token đặc biệt.

> [!TIP] Chọn đúng vị trí
> Hãy tìm vị trí bằng `tok.mask_token_id`. Đừng đếm từ theo dấu cách: token hóa có thể không tương ứng một-một với từ nhìn thấy.

### 6.3. Tính tay softmax và nhiệt độ

**Logit** là điểm chưa chuẩn hóa, chưa phải xác suất. Với bộ từ vựng đồ chơi gồm [have, get, eat] và điểm [2, 1, 0], ta lấy hàm mũ cho từng điểm: e² = 7,389; e¹ = 2,718; e⁰ = 1. Tổng là 11,107. Chia từng giá trị cho tổng cho ra xác suất [0,665; 0,245; 0,090], tổng cộng 1,000. Đây là số minh họa để tính tay, không phải đầu ra thật của BERT.

Nhiệt độ T điều chỉnh độ nhọn của phân bố bằng cách chia logits cho T trước softmax. Với T = 0,5, điểm [2, 1, 0] thành [4, 2, 0], xác suất là [0,867; 0,117; 0,016]. Token điểm cao càng chiếm ưu thế. Với T = 2, điểm thành [1; 0,5; 0], xác suất là [0,506; 0,307; 0,186], phân bố cân bằng hơn. Các giá trị này đã làm tròn; chúng minh họa phép tính, không phải kết quả đo trên mô hình. Khi chỉ xem top-k của mô hình điền từ, ta thường áp dụng softmax trên logits tại vị trí cần dự đoán.

> [!WARNING] Điểm chưa phải xác suất
> So sánh trực tiếp logits giữa các vị trí hoặc các mô hình có thể gây hiểu nhầm. Hãy chuẩn hóa điểm của đúng vị trí cần dự đoán rồi diễn giải như phân bố trên vốn từ vựng.

### 6.4. MLM là mục tiêu huấn luyện, không phải mọi ứng dụng đều là điền từ

MLM là cách huấn luyện nền tảng để BERT học biểu diễn ngôn ngữ. Các biểu diễn đã học có thể làm nền cho phân loại văn bản, trả lời câu hỏi, sinh văn bản và tìm kiếm ngữ nghĩa sau khi ghép với cách dùng hoặc tinh chỉnh phù hợp. Điều đó không có nghĩa đầu MLM tự động giải quyết mọi tác vụ: phân loại thường cần đầu phân loại, trả lời câu hỏi cần dự đoán vị trí đáp án, còn tìm kiếm ngữ nghĩa thường cần biểu diễn câu thích hợp.

> [!NOTE] Phạm vi dự đoán
> MLM dự đoán token trong ngữ cảnh có phần bị che. Nó không phải quy trình sinh tự hồi quy từng token của GPT, dù cả hai đều học từ văn bản.

## 7. Ví dụ minh họa

Giả sử bạn muốn hiểu một câu tiếng Anh về kế hoạch ăn tối: “I want to [MASK] some pizza tonight.”

1. **Mã hóa:** tokenizer đổi câu thành `input_ids` và biểu diễn tensor. Token [MASK] được nhận diện nhờ ID đặc biệt.
2. **Chạy BERT:** `BertForMaskedLM` tính biểu diễn cho mọi vị trí rồi tạo logits. Với một câu, kích thước tổng thể là [1, số_token, ~30.000].
3. **Lấy vị trí cần xem:** so `input_ids` với `tok.mask_token_id`, rồi chọn hàng logits tương ứng. Kết quả có dạng [1, ~30.000].
4. **Chuẩn hóa:** softmax đổi các điểm của hàng đó thành xác suất. Nếu chỉ minh họa bằng ba lựa chọn [have, get, eat] có logits [2, 1, 0], ta tính được [0,665; 0,245; 0,090].
5. **Xếp hạng:** lấy top-k. Theo thí nghiệm trong khóa, năm gợi ý là “have”, “get”, “eat”, “make”, “order”. Ngữ cảnh cho phép nhiều câu trả lời hợp lý; đây là dự đoán có điểm cao, không phải lời khẳng định mô hình hiểu như con người.

## 8. Thực hành

**Đề:** Tự tính softmax cho logits [1, 1, 1]. Sau đó thiết kế ba câu ngắn có [MASK], sao cho mỗi câu cần dựa vào ngữ cảnh để chọn từ phù hợp. Chưa cần chạy mô hình; mục đích là phân biệt điểm số, xác suất và vai trò của câu.

- [ ] Tính hàm mũ của ba logits bằng nhau và tổng của chúng.
- [ ] Chia từng giá trị cho tổng, làm tròn ba chữ số thập phân.
- [ ] Viết ba câu có [MASK] với ngữ cảnh đủ để người đọc đoán được loại từ hoặc ý phù hợp.
- [ ] Nêu vì sao ba xác suất bằng nhau không thể hiện ưu tiên cho một token nào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Vì logits đều bằng 1, các hàm mũ cũng bằng nhau: e¹, e¹, e¹. Mỗi xác suất là e¹/(3e¹) = 1/3 ≈ 0,333. Mô hình không có ưu tiên giữa ba lựa chọn trong bộ từ vựng đồ chơi này; phân bố đều không chỉ ra token nào có khả năng cao hơn.

Ví dụ ba câu tự tạo:

- “She cut the bread with a [MASK].” Ngữ cảnh gợi ý một vật dụng.
- “The kettle is boiling, so the water is [MASK].” Ngữ cảnh gợi ý một trạng thái.
- “He put the book on the [MASK].” Ngữ cảnh gợi ý một vị trí hoặc bề mặt.

Các đáp án khả dĩ tùy từ vựng và câu cụ thể. Khi thử với tokenizer BERT, dùng chính token mặt nạ mà tokenizer nhận diện; không tự thay bằng một từ viết tắt khác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm logit với xác suất** — logit là điểm thô; softmax mới chuẩn hóa thành phân bố có tổng bằng 1.
- **Nhầm dự đoán tại mọi vị trí với dự đoán tại [MASK]** — đầu ra có vector cho mỗi vị trí; cần lấy đúng hàng mặt nạ.
- **Nhầm token với từ viết cách tự nhiên** — tokenizer có thể chia một từ thành nhiều token; hãy dùng ID đặc biệt để định vị.
- **Nhầm top-k với đáp án chắc chắn duy nhất** — các token đứng đầu là lựa chọn được ưu tiên theo điểm, nhưng ngữ cảnh có thể chấp nhận nhiều cách điền.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả MLM bằng một câu có ví dụ [MASK].
2. Hãy giải thích vì sao BERT có thể dùng từ ở bên phải vị trí bị che.
3. Hãy viết lại luồng từ logits đến top-k mà không dùng công thức.
4. Hãy nêu một giới hạn khi diễn giải danh sách dự đoán.

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu chính của MLM trong BERT là gì?

A. Dự đoán token bị che từ ngữ cảnh còn lại  
B. Sắp xếp các câu theo độ dài  
C. Chuyển mọi câu thành một nhãn phân loại cố định  
D. Sinh văn bản chỉ bằng cách nhìn token đứng trước  

**Đáp án:** A. **Giải thích:** MLM dùng phần ngữ cảnh còn thấy để dự đoán token ẩn; các lựa chọn khác mô tả tác vụ riêng hoặc không phải mục tiêu MLM.

### Câu 2

Đầu ra logits của BertForMaskedLM có ý nghĩa nào?

A. Một xác suất duy nhất cho toàn bộ câu  
B. Điểm chưa chuẩn hóa cho các token ở mỗi vị trí  
C. Chỉ số của token được tokenizer chọn  
D. Nhãn đúng do con người gán cho câu  

**Đáp án:** B. **Giải thích:** Mỗi vị trí có một vector điểm trên vốn từ vựng; logits chưa phải xác suất và không phải nhãn thủ công.

### Câu 3

Sau khi có logits tại vị trí [MASK], bước nào tạo phân bố xác suất trên từ vựng?

A. Cộng số token của câu  
B. Chuyển logits thành chuỗi ký tự  
C. Áp dụng softmax cho vector điểm  
D. Lấy trung bình các input_ids  

**Đáp án:** C. **Giải thích:** Softmax chuẩn hóa các điểm thành xác suất cộng lại bằng 1; những thao tác còn lại không thực hiện chuẩn hóa này.

### Câu 4

Khi xem đầu ra cho một câu có một [MASK], cần làm gì để lấy dự đoán đúng vị trí?

A. Lấy vector ở vị trí đầu tiên bất kể câu  
B. Chọn vector có giá trị nhỏ nhất trên toàn câu  
C. Dùng trung bình logits của mọi vị trí  
D. Tìm vị trí có `mask_token_id` rồi lấy vector logits tại đó  

**Đáp án:** D. **Giải thích:** Phải định vị token mặt nạ trong `input_ids` và lấy hàng điểm tương ứng; các vị trí khác ứng với token khác.

### Câu 5

Đúng hay sai: MLM có thể dùng văn bản sẵn có làm tín hiệu dự đoán mà không cần nhãn thủ công cho từng ví dụ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Token gốc trong văn bản làm mục tiêu sau khi một phần được che, nên đây là học tự giám sát.

### Câu 6

Những nhận định nào đúng về MLM? (chọn nhiều)

A. BERT có thể dùng ngữ cảnh hai phía để dự đoán vị trí bị che.  
B. Softmax chỉ trả về một token và bỏ mọi lựa chọn khác.  
C. MLM có thể làm nền cho phân loại văn bản và trả lời câu hỏi sau khi dùng phù hợp.  
D. Mỗi vị trí logits luôn có đúng ba phần tử.  

**Đáp án:** A, C. **Giải thích:** MLM tận dụng ngữ cảnh hai phía và biểu diễn học được có thể phục vụ tác vụ khác; softmax tạo phân bố trên các lựa chọn, còn kích thước vector theo vốn từ vựng chứ không cố định bằng ba.

### Câu 7

Giải thích ngắn gọn sự khác nhau giữa logits và xác suất trong bài toán điền token bị che.

**Đáp án:** Logits là điểm số thô mà mô hình gán cho các token trong vốn từ vựng tại vị trí bị che. Softmax biến chúng thành xác suất có tổng bằng 1, rồi ta có thể xếp hạng để lấy top-k dự đoán.

## 12. Tóm tắt kiến thức

- MLM là mục tiêu huấn luyện chính của BERT: che một phần token và dự đoán token đó bằng ngữ cảnh.
- [MASK] là token đặc biệt trong tokenizer; BertForMaskedLM tạo logits cho từng vị trí.
- Một vector logits có kích thước bằng vốn từ vựng, xấp xỉ 30.000 trong mô tả ví dụ khóa học; cần lấy vector đúng vị trí mặt nạ.
- Softmax biến logits thành xác suất; top-k liệt kê các token được ưu tiên.
- Học tự giám sát từ văn bản không cần nhãn thủ công và có thể làm nền cho nhiều tác vụ NLP, nhưng mỗi tác vụ vẫn cần cách sử dụng phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- BertForMaskedLM, AutoTokenizer, Hugging Face Transformers, PyTorch, masked language modeling, softmax.

## 14. Bài học tiếp theo

Học tiếp [Xây dựng chỉ mục tìm kiếm ngữ nghĩa bằng Sentence Transformer](./07-xay-dung-chi-muc-tim-kiem-ngu-nghia.md) để chuyển từ dự đoán token trong câu sang biểu diễn và truy hồi ý nghĩa giữa các câu.
