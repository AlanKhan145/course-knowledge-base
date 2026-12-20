---
id: "nlp-1--11"
title: "Word embeddings: last_hidden_state, pooler_output và cosine"
description: "Phân biệt biểu diễn theo token và theo câu của BERT, rồi trích xuất và so sánh embedding bằng cosine distance."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bert", "word-embeddings"]
objectives:
  - "Giải thích được hình dạng và ý nghĩa của last_hidden_state và pooler_output."
  - "Trích xuất vector của một token trong ngữ cảnh bằng BERT và tokenizer."
  - "Tính và diễn giải cosine similarity, cosine distance."
  - "Chọn được biểu diễn phù hợp cho phân tích token hoặc phân loại câu."
prerequisites:
  - "Khối xây dựng và tokenizer của BERT trong Hugging Face"
assessment: true
---

# Word embeddings: last_hidden_state, pooler_output và cosine
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ cách đọc hai đầu ra thường dùng của BERT: vector theo từng token và vector gộp cho cả câu. Hiểu hình dạng tensor và cosine distance giúp bạn trích xuất biểu diễn đúng mục tiêu, đồng thời tránh coi mọi vector là một embedding câu có chất lượng như nhau.

## 1. Tổng quan
Trong bài trước, ta đã dùng tokenizer để biến câu thành các token và đưa chúng vào BERT. Bước tiếp theo là hiểu mô hình trả lại những gì: mỗi token có một biểu diễn đã được ngữ cảnh hóa, còn một đầu ra khác gộp thông tin ở cấp câu. Hai loại biểu diễn này hữu ích cho các câu hỏi khác nhau, từ xem một từ được hiểu thế nào đến phân loại cảm xúc. Bài này đặt nền cho bài thực hành điền từ bị che và bài xây dựng tìm kiếm ngữ nghĩa bằng Sentence Transformer.

## 2. Mục tiêu học tập
- [ ] Giải thích được hình dạng và ý nghĩa của `last_hidden_state` và `pooler_output`.
- [ ] Trích xuất vector của một token trong ngữ cảnh bằng BERT và tokenizer.
- [ ] Tính và diễn giải cosine similarity, cosine distance.
- [ ] Chọn được biểu diễn phù hợp cho phân tích token hoặc phân loại câu.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Khối xây dựng và tokenizer của BERT trong Hugging Face](./04-khoi-xay-dung-va-tokenizer-cua-bert.md). Tokenizer chuyển câu thành các ID token, thường bổ sung token đặc biệt và tạo mặt nạ chú ý. Tensor là cấu trúc số nhiều chiều; chẳng hạn tensor có hình dạng `[1, số_token, 768]` chứa một câu, các vị trí token và 768 đặc trưng cho mỗi token.

## 4. Thử đoán trước
1. Nếu câu có nhiều token, đầu ra nào giữ lại một vector cho mỗi token?
2. Vì sao cùng một từ có thể có vector khác nhau trong hai câu?
3. Nếu cosine distance bằng 0, điều đó gợi ý gì về hai vector?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn bị đầu vào cho BERT
Dùng lại BERT-Base và tokenizer tương ứng từ bài trước. Với câu mới, tokenizer tạo các tensor mà mô hình PyTorch nhận được bằng `return_tensors="pt"`. Khi chạy lần đầu, bạn cần cài thư viện cần thiết và tải mô hình về. Ví dụ dưới đây minh họa luồng xử lý; đầu ra thực tế là tensor, không thể suy ra các giá trị số cụ thể nếu chưa chạy mô hình.

```python
import torch
from transformers import AutoTokenizer, AutoModel

name = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(name)
model = AutoModel.from_pretrained(name)
text = "A fly landed near the window."
enc = tokenizer(text, return_tensors="pt")
with torch.no_grad():
    out = model(**enc)
print(out.last_hidden_state.shape)
print(out.pooler_output.shape)
```

### 5.2. Trạng thái ẩn cuối cùng theo từng token
**Last hidden state** (trạng thái ẩn cuối cùng) là đầu ra ở lớp Transformer cuối. Nó có một vector cho từng vị trí token, mỗi vector 768 chiều với BERT-Base. Nếu đầu vào có một câu và `N` token sau khi token hóa, hình dạng thường là `[1, N, 768]`. Vector tại một vị trí không chỉ mã hóa chính token đó mà còn chịu ảnh hưởng của ngữ cảnh câu.

Có thể hình dung mô hình như dây chuyền lắp ráp: mỗi lớp xử lý và cập nhật thông tin; ở cuối dây chuyền, sản phẩm tại mỗi vị trí đã mang dấu vết của ngữ cảnh. Vì vậy, vector của từ “fly” khi nói về côn trùng có thể khác vector của “fly” trong câu nói về hành động bay.

### 5.3. Đầu ra gộp cho câu
**Pooled output** (đầu ra gộp), có tên thuộc tính `pooler_output`, thường là vector `[1, 768]` cho một câu. Trong BERT, nó được tạo từ biểu diễn token `[CLS]` qua một lớp tuyến tính và hàm tanh. Đầu ra này thường được dùng làm đầu vào cho bộ phân loại câu, chẳng hạn phân loại đánh giá phim tích cực hay tiêu cực. Nó có thể được xem như một tóm tắt tiện dụng ở cấp câu, nhưng không nên mặc định rằng nó là biểu diễn câu tốt nhất cho mọi ứng dụng.

### 5.4. Hai đầu ra khác nhau ở đâu?

| Đầu ra | Hình dạng với một câu | Đơn vị biểu diễn | Ví dụ mục đích |
|---|---|---|---|
| `last_hidden_state` | `[1, N, 768]` | Mỗi vị trí token | Phân tích từ trong ngữ cảnh, trích vector token |
| `pooler_output` | `[1, 768]` | Một vector gộp | Đưa câu vào bộ phân loại |

Nếu câu gồm 7 token nội dung và tokenizer thêm hai token đặc biệt, ta có 9 vị trí. Hình dạng `last_hidden_state` là `[1, 9, 768]`; `pooler_output` vẫn là `[1, 768]`.

### 5.5. Không gian vector và độ tương đồng
**Embedding** (biểu diễn nhúng) là một vector số. Trực giác thường dùng là các biểu diễn gần nhau trong không gian có thể có nghĩa gần nhau. Tuy nhiên, khoảng cách hình học của vector không tự động đảm bảo quan hệ ngữ nghĩa cho mọi mô hình và tác vụ; cần dùng biểu diễn phù hợp và kiểm tra cách nó được huấn luyện.

**Cosine similarity** (độ tương đồng cosine) so sánh hướng của hai vector qua cosin góc giữa chúng. **Cosine distance** (khoảng cách cosine) thường được định nghĩa là `1 - cosine similarity`. Theo định nghĩa này, khoảng cách 0 nghĩa là hai vector cùng hướng; khoảng cách gần 1 thể hiện khác biệt lớn trong nhiều trường hợp. Thang lý thuyết có thể từ 0 đến 2, dù người học thường gặp giá trị 0–1 khi so sánh vector cùng hướng hoặc gần như vậy.

### 5.6. Sơ đồ xử lý
```mermaid
flowchart LR
A["Câu mới"] --> B["Tokenizer tạo tensor"]
B --> C["BERT-Base"]
C --> D["last_hidden_state theo token"]
C --> E["pooler_output cho câu"]
D --> F["Phân tích token hoặc cosine"]
E --> G["Bộ phân loại câu"]
```

## 6. Giải thích chi tiết
Khi mục tiêu là xem một từ được biểu diễn ra sao trong câu, cần biết vị trí token của nó rồi lấy vector tương ứng từ `last_hidden_state`. Tìm kiếm chuỗi token bằng mắt có thể sai vì tokenizer có thể chia từ thành nhiều mảnh hoặc thêm dấu câu. Trong thí nghiệm dưới đây, từ tiếng Anh “fly” xuất hiện như một token riêng, nên có thể tìm vị trí bằng cách chuyển các ID về dạng token rồi tra chỉ số.

Trong hai câu “A fly landed on the wall” và “Birds fly across the sky”, từ “fly” lần lượt là danh từ chỉ côn trùng và động từ chỉ hành động bay. Ta lấy vector tại vị trí của “fly” trong từng câu, rồi so sánh hướng của chúng. Theo thí nghiệm trong khóa, cosine distance xấp xỉ 0,4; con số này gợi ý cùng mặt chữ nhưng khác nghĩa trong ngữ cảnh. Kết quả số đo phụ thuộc mô hình, phiên bản thư viện và phần cứng.

> [!NOTE] Hiệu chỉnh thuật ngữ
> “Pooler output” là đầu ra gộp, không phải “đầu ra phân cực”. Với BERT, đó là vector `[CLS]` sau một lớp tuyến tính và tanh.

> [!NOTE] Đọc khoảng cách
> Cosine distance thường là 1 trừ cosine similarity, nên thang lý thuyết là 0–2. Giá trị khoảng 0,4 trong thí nghiệm khóa biểu thị hai vector có khác biệt đáng kể, không phải xác suất hay phần trăm khác nghĩa.

> [!TIP] Kiểm tra vị trí
> Trước khi lấy vector, hãy in danh sách token và kiểm tra rằng chỉ số được tìm đúng. Một từ bị tách thành nhiều token cần quy tắc gộp phù hợp; không thể luôn chọn một vị trí duy nhất.

> [!WARNING] Đừng đánh đồng đầu ra
> `pooler_output` tiện cho một số bộ phân loại, nhưng không mặc nhiên tối ưu cho so sánh độ tương đồng câu. Tìm kiếm ngữ nghĩa thường dùng mô hình được huấn luyện riêng cho embedding câu, như nội dung ở bài Sentence Transformer.

## 7. Ví dụ minh họa
Giả sử ta muốn so sánh nghĩa của “bank” trong “She sat by the bank of the river” và “He deposited cash at the bank”. Ta cần phân biệt bờ sông với tổ chức tài chính.

1. Token hóa mỗi câu bằng tokenizer của cùng BERT-Base. Nhờ cùng tokenizer, vị trí token được xác định nhất quán.
2. Chuyển ID token thành danh sách chuỗi và tìm vị trí của “bank”. Nếu từ bị chia mảnh, kiểm tra các mảnh trước khi chọn hoặc gộp biểu diễn.
3. Đưa từng đầu vào qua mô hình trong `torch.no_grad()` để không lưu gradient khi chỉ suy luận.
4. Lấy vector tại vị trí tương ứng từ `last_hidden_state` cho mỗi câu. Lý do: câu hỏi nhắm vào nghĩa của một từ cụ thể, không phải toàn câu.
5. Tính cosine similarity rồi lấy `1 - similarity` để có cosine distance. Khoảng cách nhỏ hơn cho thấy hai vector gần hướng hơn; kết quả vẫn cần diễn giải theo mô hình và ngữ cảnh.

Tính tay để hiểu phép đo: với vector `(1, 2)` và `(2, 1)`, tích vô hướng là `1×2 + 2×1 = 4`. Mỗi độ dài là căn bậc hai của `1²+2²`, tức căn 5, nên cosine similarity bằng `4/5 = 0,8`; cosine distance bằng `1 - 0,8 = 0,2`. Phép tính này chỉ minh họa công thức, không phải kết quả chạy BERT.

Trong tình huống khác, giả sử bộ dữ liệu có các câu đánh giá phim và nhãn tích cực/tiêu cực. Có thể đưa `pooler_output` qua bộ phân loại: câu → vector gộp → bộ phân loại → dự đoán cảm xúc. Bộ phân loại cần được huấn luyện hoặc tinh chỉnh phù hợp với nhãn; vector không tự tạo ra nhãn.

## 8. Thực hành
Tự mô tả quy trình so sánh “bank” trong hai câu ở ví dụ, rồi chọn biểu diễn cho hai mục tiêu: phân biệt nghĩa của từ và phân loại cảm xúc cả câu.

- [ ] Ghi cách token hóa và tìm vị trí từ trong từng câu.
- [ ] Nêu tensor nào chứa vector của từng token.
- [ ] Nêu tensor nào có thể đưa vào bộ phân loại câu.
- [ ] Tính cosine distance từ similarity 0,8.
- [ ] Ghi một giới hạn khi diễn giải khoảng cách.

| Đầu ra | Hình dạng khi có 7 token nội dung và 2 token đặc biệt | Dùng khi |
|---|---|---|
| `last_hidden_state` | `[1, 9, 768]` | Cần biểu diễn theo vị trí token |
| `pooler_output` | `[1, 768]` | Cần vector gộp cho câu |

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Token hóa hai câu bằng cùng tokenizer, kiểm tra danh sách token rồi tìm vị trí “bank” trong mỗi câu. Lấy vector vị trí đó từ `last_hidden_state` để so sánh nghĩa theo ngữ cảnh; dùng cosine distance bằng một trừ cosine similarity. Với câu có 7 token nội dung và 2 token đặc biệt, hình dạng đầu ra token là `[1, 9, 768]`; đầu ra gộp là `[1, 768]`. Dùng `pooler_output` làm đầu vào bộ phân loại toàn câu nếu thiết kế huấn luyện phù hợp. Khoảng cách là một phép đo hình học, không phải xác suất nghĩa đúng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm `last_hidden_state` với một vector câu** — nó giữ một vector cho từng vị trí token; đầu ra thường có ba chiều.
- **Nhầm `pooler_output` với vector của mọi từ** — nó là một vector gộp cho câu, có thể dùng trong phân loại cấp câu.
- **Nhầm cosine similarity với cosine distance** — distance thường bằng một trừ similarity; similarity càng lớn thì distance càng nhỏ.
- **Nhầm khoảng cách 0,4 với xác suất 40%** — đây là độ đo hình học theo cosine, không phải phần trăm hay xác suất.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích `last_hidden_state` bằng một ví dụ có hai token.
2. Hãy mô tả `pooler_output` được dùng thế nào trong phân loại cảm xúc.
3. Hãy giải thích vì sao “fly” có thể có vector khác nhau ở hai câu.
4. Hãy tự nêu cách diễn giải cosine distance và một giới hạn của phép đo.

## 11. Câu hỏi ôn tập

### Câu 1
Với một câu có `N` token, đầu ra nào thường giữ vector riêng cho từng vị trí?

A. `pooler_output` có một vector cho cả câu.  
B. `last_hidden_state` có hình dạng `[1, N, 768]` với BERT-Base.  
C. Tokenizer chỉ trả về một vector gộp và nhãn cảm xúc.  
D. Bộ phân loại biến câu thành các vector 768 chiều ở mọi lớp.  

**Đáp án:** B. **Giải thích:** `last_hidden_state` chứa biểu diễn theo token. A mô tả đầu ra gộp, còn C và D nhầm vai trò của tokenizer và bộ phân loại.

### Câu 2
Đầu ra nào thường có thể dùng làm đầu vào cho bộ phân loại cảm xúc cấp câu?

A. Danh sách token thô trước khi đưa vào mô hình.  
B. Vector tại vị trí dấu câu cuối, vì nó luôn tóm tắt toàn bộ câu chính xác hơn các vị trí khác.  
C. `pooler_output`, nếu bộ phân loại được huấn luyện phù hợp với tác vụ.  
D. Cosine distance của câu với chính nó, vì đó là nhãn phân loại.  

**Đáp án:** C. **Giải thích:** `pooler_output` là vector gộp tiện cho phân loại câu. A chưa qua mô hình; B khẳng định sai; D là độ đo, không phải nhãn.

### Câu 3
Hai vector `(1, 2)` và `(2, 1)` có cosine similarity 0,8. Cosine distance theo công thức `1 - similarity` là bao nhiêu?

A. 0,2  
B. 0,8  
C. 1,0  
D. 1,8  

**Đáp án:** A. **Giải thích:** Tính tay: `1 - 0,8 = 0,2`. Đây là khoảng cách theo định nghĩa đã nêu.

### Câu 4
Vì sao có thể so sánh vector của từ “fly” trong hai câu khác nhau? (chọn nhiều)

A. Vì `last_hidden_state` cung cấp vector ở từng vị trí token.  
B. Vì “fly” luôn có cùng một nghĩa và cùng một vector trong mọi ngữ cảnh.  
C. Vì tìm đúng vị trí của token cho phép trích vector tương ứng trong mỗi câu.  
D. Vì `pooler_output` luôn giữ riêng vector của mọi từ trong câu.  

**Đáp án:** A, C. **Giải thích:** Đầu ra theo token cho phép lấy biểu diễn ở vị trí đã tìm. Cần xác minh token hóa; B và D không đúng.

### Câu 5
Đúng hay sai: cosine distance thường được tính bằng một trừ cosine similarity, nên distance bằng 0 tương ứng hai vector cùng hướng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Theo định nghĩa thông dụng này, similarity bằng 1 cho hai vector cùng hướng và distance bằng 0.

### Câu 6
Trong BERT-Base, câu có 7 token nội dung và tokenizer thêm 2 token đặc biệt. Hình dạng `last_hidden_state` là gì?

A. `[1, 7, 768]`  
B. `[1, 9, 1]`  
C. `[1, 768]`  
D. `[1, 9, 768]`  

**Đáp án:** D. **Giải thích:** Có tổng cộng 9 vị trí token; mỗi vị trí có vector 768 chiều, cùng một câu trong batch.

### Câu 7
Vì sao không nên xem cosine distance khoảng 0,4 là xác suất hai từ khác nghĩa?

**Đáp án:** Cosine distance là độ đo hình học dựa trên góc giữa hai vector, không được định nghĩa như xác suất. Giá trị khoảng 0,4 trong thí nghiệm “fly” gợi ý hai biểu diễn khác nhau theo ngữ cảnh, nhưng cách diễn giải còn phụ thuộc mô hình và phép đo.

## 12. Tóm tắt kiến thức
- `last_hidden_state` là đầu ra lớp cuối, chứa vector 768 chiều cho từng vị trí token trong BERT-Base.
- `pooler_output` là vector gộp của câu, thường lấy từ `[CLS]` qua lớp tuyến tính và tanh.
- Dùng biểu diễn theo token để khảo sát nghĩa của từ trong ngữ cảnh; dùng vector câu cho bộ phân loại cấp câu khi phù hợp.
- Cosine similarity so sánh hướng vector; cosine distance thường bằng `1 - similarity`.
- Cùng một mặt chữ như “fly” có thể có embedding khác nhau theo ngữ cảnh; số đo không phải xác suất.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Hugging Face Transformers, BERT, PyTorch, cosine similarity, cosine distance.

## 14. Bài học tiếp theo
Tiếp tục với [Masked language modeling: BERT điền từ bị che](./06-masked-language-modeling-thuc-hanh.md) để xem BERT dùng ngữ cảnh hai chiều dự đoán token bị ẩn như thế nào.
