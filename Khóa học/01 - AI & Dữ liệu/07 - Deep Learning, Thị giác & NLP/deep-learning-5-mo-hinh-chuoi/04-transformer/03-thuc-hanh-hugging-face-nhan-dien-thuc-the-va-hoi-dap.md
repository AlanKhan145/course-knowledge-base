---
id: "dl5--17"
title: "Thực hành Hugging Face: nhận diện thực thể và hỏi đáp"
description: "Sau bài này bạn chạy được mô hình Transformer có sẵn cho nhận diện thực thể và hỏi đáp, căn chỉnh nhãn với token, huấn luyện ngắn bằng Trainer và đánh giá kết quả."
order: 3
duration: 40
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "transformer", "hugging-face", "named-entity-recognition", "question-answering"]
objectives:
  - "Vận dụng pipeline, AutoTokenizer và các lớp AutoModel để chạy nhận diện thực thể và hỏi đáp"
  - "Căn chỉnh nhãn theo từ thành nhãn theo token bằng word_ids và giá trị -100"
  - "Thực hiện một lượt huấn luyện ngắn cho phân loại token bằng Trainer"
  - "Tính và giải thích precision, recall, F1 cho thực thể và exact match cho hỏi đáp"
prerequisites:
  - "Bài trước: Multi-head attention và kiến trúc Transformer"
assessment: true
---

# Thực hành Hugging Face: nhận diện thực thể và hỏi đáp

> [!SUMMARY] Tóm tắt nhanh
> Bài này đưa Transformer từ sơ đồ vào mã chạy được cho hai tác vụ: gắn nhãn thực thể và trích câu trả lời từ đoạn văn. Phần dễ sai nhất là khớp nhãn của con người với token của mô hình.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Bạn đã biết self-attention và kiến trúc Transformer gồm bộ mã hóa và bộ giải mã. Trong thực tế, ít người tự huấn luyện một Transformer từ đầu; cách phổ biến là lấy mô hình đã huấn luyện trước rồi tinh chỉnh cho việc của mình. Thư viện **Transformers** của **Hugging Face** cung cấp mô hình, bộ tách token và công cụ huấn luyện cho cách làm này. Bài dùng hai tác vụ: **named entity recognition** (NER, nhận diện thực thể) và **question answering** (hỏi đáp). Cả hai đều đặt một "đầu" phân loại nhỏ lên trên bộ mã hóa kiểu **BERT**.

## 2. Mục tiêu học tập

- [ ] Vận dụng pipeline, AutoTokenizer và các lớp AutoModel để chạy nhận diện thực thể và hỏi đáp
- [ ] Căn chỉnh nhãn theo từ thành nhãn theo token bằng word_ids và giá trị -100
- [ ] Thực hiện một lượt huấn luyện ngắn cho phân loại token bằng Trainer
- [ ] Tính và giải thích precision, recall, F1 cho thực thể và exact match cho hỏi đáp

## 3. Kiến thức cần chuẩn bị

Bài trước: [Multi-head attention và kiến trúc Transformer](./02-multi-head-attention-va-kien-truc-transformer.md).

Hai ý cần nhớ:

- Bộ mã hóa trả về cho **mỗi token** một vector đã mang ngữ cảnh của cả câu.
- BERT đọc ngữ cảnh hai chiều, hợp với việc hiểu văn bản. **DistilBERT** là bản nhỏ và nhanh hơn của BERT. GPT chỉ nhìn ngữ cảnh từ trái sang, chủ yếu dùng để sinh văn bản.

Môi trường cho mã trong bài (các thư viện được cài bằng pip):

```bash
pip install "transformers[torch]>=4.46,<5" seqeval
```

## 4. Thử đoán trước

1. Câu có 4 từ, mỗi từ một nhãn, nhưng mô hình tách thành 8 token. Bạn sẽ gán nhãn cho 4 token dôi ra thế nào?
2. Để trả lời câu hỏi bằng cách trích từ đoạn văn, mô hình cần dự đoán tối thiểu những gì?
3. Mô hình đoán đúng nhãn cho phần lớn token nhưng hầu như không tìm ra tên người. Tỷ lệ token đúng có phản ánh được điều đó không?

## 5. Kiến thức cốt lõi

### 5.1. Ba mảnh ghép: tokenizer, mô hình, pipeline

**Tokenizer** (bộ tách token) biến văn bản thành dãy số. **Model** (mô hình) biến dãy số thành điểm số, gọi là **logits**. **Pipeline** gói cả ba bước tiền xử lý, chạy mô hình và hậu xử lý vào một lời gọi.

```mermaid
flowchart LR
    A["Văn bản"] --> B["Tokenizer"]
    B --> C["input_ids và attention_mask"]
    C --> D["Bộ mã hóa Transformer"]
    D --> E["Đầu phân loại token"]
    D --> F["Đầu hỏi đáp"]
    E --> G["Nhãn cho từng token"]
    F --> H["Vị trí đầu và cuối câu trả lời"]
```

Các lớp `Auto...` đọc cấu hình của checkpoint (bộ trọng số đã lưu) rồi tự chọn đúng kiến trúc.

| Lớp | Đầu ra cho mỗi câu đầu vào | Dùng cho |
|---|---|---|
| `AutoTokenizer` | token, chỉ số, mặt nạ | mọi tác vụ |
| `AutoModelForTokenClassification` | một logit cho mỗi cặp token và nhãn | NER |
| `AutoModelForQuestionAnswering` | logit vị trí bắt đầu và logit vị trí kết thúc | hỏi đáp trích xuất |

### 5.2. Chạy nhanh bằng pipeline

```python
from transformers import pipeline

ner = pipeline(
    "token-classification",
    model="dslim/bert-base-NER",
    aggregation_strategy="simple",
)
for ent in ner("Jane visited Kenya with Peter in September."):
    print(ent["entity_group"], ent["word"], ent["start"], ent["end"])

qa = pipeline(
    "question-answering",
    model="distilbert-base-cased-distilled-squad",
)
result = qa(
    question="Where did Jane go?",
    context="Jane visited Kenya in September with her brother.",
)
print(result["answer"], result["score"])
```

`aggregation_strategy="simple"` gộp các token liền nhau cùng loại thành một thực thể. Hai checkpoint trên được huấn luyện cho tiếng Anh. Với tiếng Việt, bạn cần checkpoint có hỗ trợ tiếng Việt và đã được tinh chỉnh cho đúng tác vụ.

### 5.3. Nhãn BIO và token con

NER thường dùng lược đồ **BIO**: `B-PER` là token mở đầu tên người, `I-PER` là phần tiếp theo của tên đó, `O` là không thuộc thực thể nào.

Tokenizer của BERT tách theo **subword** (token con): một từ hiếm có thể thành nhiều mảnh. Nó còn thêm token đặc biệt như `[CLS]` và `[SEP]`. Vì vậy dãy nhãn theo từ không còn khớp độ dài với dãy token.

Phương thức `word_ids()` của tokenizer loại "fast" cho biết mỗi token thuộc từ thứ mấy. Token đặc biệt nhận `None`. Cách căn chỉnh thông dụng:

- Token đầu tiên của một từ nhận nhãn của từ đó.
- Các token con còn lại và token đặc biệt nhận `-100`.

Giá trị `-100` là chỉ số mà hàm mất mát cross-entropy của PyTorch mặc định bỏ qua.

### 5.4. Hỏi đáp trích xuất: chọn một đoạn

**Extractive question answering** (hỏi đáp trích xuất) không viết câu trả lời mới. Câu hỏi và đoạn văn được ghép thành một dãy. Với mỗi token $i$, mô hình cho điểm bắt đầu $s_i$ và điểm kết thúc $e_i$. Câu trả lời là đoạn từ $i$ đến $j$ có tổng điểm lớn nhất:

$$\max_{i \le j} \; (s_i + e_j)$$

Cặp được chọn phải nằm trong đoạn văn, có $i \le j$ và không quá dài.

## 6. Giải thích chi tiết

### 6.1. Vì sao tinh chỉnh thay vì huấn luyện từ đầu

Checkpoint huấn luyện trước đã học được nhiều quy luật ngôn ngữ từ lượng văn bản lớn. Khi nạp `distilbert-base-cased` vào `AutoModelForTokenClassification`, phần thân có sẵn trọng số, còn đầu phân loại được khởi tạo ngẫu nhiên. Thư viện sẽ cảnh báo điều này. Đó là tín hiệu bình thường: mô hình cần được huấn luyện trước khi dùng.

> [!WARNING] Đúng cặp checkpoint
> Luôn nạp tokenizer và mô hình từ cùng một checkpoint. Tokenizer khác có bảng từ vựng khác, nên cùng một chỉ số lại chỉ token khác. Mã có thể vẫn chạy mà kết quả vô nghĩa.

### 6.2. Hỏi đáp: lấy logits và chọn đoạn bằng tay

Đoạn mã sau làm lại phần việc mà pipeline che đi.

```python
import torch
from transformers import AutoModelForQuestionAnswering, AutoTokenizer

name = "distilbert-base-cased-distilled-squad"
qa_tok = AutoTokenizer.from_pretrained(name)
qa_model = AutoModelForQuestionAnswering.from_pretrained(name)
qa_model.eval()

question = "Where did Jane go?"
context = "Jane visited Kenya in September with her brother."
inputs = qa_tok(question, context, return_tensors="pt",
                truncation="only_second", max_length=384)
with torch.no_grad():
    out = qa_model(**inputs)

s, e = out.start_logits[0], out.end_logits[0]
ctx = [i for i, sid in enumerate(inputs.sequence_ids(0)) if sid == 1]
_, i, j = max(
    ((s[i] + e[j]).item(), i, j)
    for i in ctx for j in ctx if i <= j < i + 30
)
print(qa_tok.decode(inputs["input_ids"][0][i:j + 1]))
```

`sequence_ids` cho biết token thuộc câu hỏi (0), đoạn văn (1) hay là token đặc biệt (`None`).

Khi tinh chỉnh mô hình hỏi đáp, nhãn là hai số `start_positions` và `end_positions` tính theo token. Dữ liệu thường ghi vị trí câu trả lời theo ký tự, nên phải đổi bằng **offset mapping** (khoảng ký tự của từng token):

```python
def answer_positions(question, context, answer, char_start):
    enc = qa_tok(question, context, truncation="only_second",
                 max_length=384, return_offsets_mapping=True)
    char_end = char_start + len(answer)
    start = end = None
    for i, (a, b) in enumerate(enc.pop("offset_mapping")):
        if enc.sequence_ids(0)[i] != 1:
            continue
        if a <= char_start < b:
            start = i
        if a < char_end <= b:
            end = i
    if start is None or end is None:
        start = end = 0
    enc["start_positions"], enc["end_positions"] = start, end
    return enc
```

Nếu câu trả lời bị cắt mất do đoạn văn quá dài, hàm trỏ cả hai vị trí về token đầu. Với văn bản dài, người ta chia đoạn thành các cửa sổ chồng lấn bằng `return_overflowing_tokens=True` và `stride`; khi đó mỗi cửa sổ cần được gán nhãn riêng.

### 6.3. Đánh giá thế nào cho đúng

Trong NER, phần lớn token mang nhãn `O`. Mô hình đoán toàn `O` vẫn có tỷ lệ token đúng cao mà vô dụng. Vì vậy người ta đánh giá theo **thực thể**: một dự đoán chỉ đúng khi trùng cả ranh giới lẫn loại.

$$P = \frac{\text{số thực thể đúng}}{\text{số thực thể mô hình đưa ra}}, \quad R = \frac{\text{số thực thể đúng}}{\text{số thực thể thật}}, \quad F_1 = \frac{2PR}{P + R}$$

**Precision** ($P$) trả lời "những gì mô hình báo ra đúng bao nhiêu phần". **Recall** ($R$) trả lời "mô hình tìm được bao nhiêu phần cái cần tìm". Thư viện `seqeval` tính ba số này từ dãy nhãn BIO.

Với hỏi đáp, hai thước đo quen thuộc là **exact match** (câu trả lời khớp hoàn toàn đáp án sau khi chuẩn hóa chữ hoa, dấu câu) và **F1 theo từ** (cho điểm một phần khi hai chuỗi trùng một số từ).

> [!TIP] Kiểm tra trước khi huấn luyện
> In vài mẫu dưới dạng cặp token và nhãn bằng `convert_ids_to_tokens`. Lỗi căn chỉnh thường không làm chương trình dừng, nên nhìn bằng mắt là cách phát hiện nhanh.

> [!NOTE] Giới hạn cần biết
> Mô hình hỏi đáp trích xuất như ở đoạn mã trên luôn chọn ra một đoạn, kể cả khi văn bản không chứa câu trả lời. Muốn nó biết nói "không có", cần dữ liệu huấn luyện có câu hỏi không trả lời được và một ngưỡng quyết định. Điểm số cao cũng không bảo đảm câu trả lời đúng.

## 7. Ví dụ minh họa

Tình huống: Giả sử bạn cần dạy mô hình nhận ra tên người và địa điểm trong các câu tiếng Anh ngắn.

**Bước 1: xem việc căn chỉnh.** Ví dụ minh họa: giả sử tokenizer tách câu "Lan visited Hanoi" như bảng dưới (cách tách thật tùy checkpoint).

| Token | `[CLS]` | Lan | visited | Han | ##oi | `[SEP]` |
|---|---|---|---|---|---|---|
| word_ids | None | 0 | 1 | 2 | 2 | None |
| Nhãn | -100 | B-PER | O | B-LOC | -100 | -100 |

Mảnh `##oi` không bị tính vào mất mát, nên một từ dài không được đếm nhiều lần.

**Bước 2: mã hóa dữ liệu.** Dữ liệu dưới đây cố ý rất nhỏ để thấy đủ quy trình.

```python
from transformers import AutoTokenizer

label_list = ["O", "B-PER", "I-PER", "B-LOC", "I-LOC"]
label2id = {name: i for i, name in enumerate(label_list)}
id2label = {i: name for name, i in label2id.items()}
tokenizer = AutoTokenizer.from_pretrained("distilbert-base-cased")

def encode(words, tags):
    enc = tokenizer(words, is_split_into_words=True, truncation=True)
    labels, previous = [], None
    for word_id in enc.word_ids():
        if word_id is None or word_id == previous:
            labels.append(-100)
        else:
            labels.append(label2id[tags[word_id]])
        previous = word_id
    enc["labels"] = labels
    return dict(enc)

train_ds = [
    encode(["Lan", "visited", "Hanoi"], ["B-PER", "O", "B-LOC"]),
    encode(["Peter", "Smith", "lives", "in", "New", "York"],
           ["B-PER", "I-PER", "O", "O", "B-LOC", "I-LOC"]),
]
eval_ds = [encode(["Mary", "left", "London"], ["B-PER", "O", "B-LOC"])]
```

**Bước 3: viết hàm đánh giá.** Phải bỏ mọi vị trí `-100` trước khi tính.

```python
import numpy as np
from seqeval.metrics import f1_score, precision_score, recall_score

def compute_metrics(eval_pred):
    logits, labels = eval_pred
    preds = np.argmax(logits, axis=-1)
    true_tags, pred_tags = [], []
    for p_row, l_row in zip(preds, labels):
        keep = [(p, l) for p, l in zip(p_row, l_row) if l != -100]
        pred_tags.append([id2label[int(p)] for p, _ in keep])
        true_tags.append([id2label[int(l)] for _, l in keep])
    return {
        "precision": precision_score(true_tags, pred_tags),
        "recall": recall_score(true_tags, pred_tags),
        "f1": f1_score(true_tags, pred_tags),
    }
```

**Bước 4: huấn luyện ngắn bằng Trainer.** `Trainer` lo vòng lặp huấn luyện; `DataCollatorForTokenClassification` đệm (padding) cả token lẫn nhãn cho bằng độ dài trong mỗi batch.

```python
from transformers import (AutoModelForTokenClassification,
                          DataCollatorForTokenClassification,
                          Trainer, TrainingArguments)

model = AutoModelForTokenClassification.from_pretrained(
    "distilbert-base-cased", num_labels=len(label_list),
    id2label=id2label, label2id=label2id)

args = TrainingArguments(
    output_dir="ner-demo", num_train_epochs=3,
    per_device_train_batch_size=2, learning_rate=5e-5,
    eval_strategy="epoch", report_to="none")

trainer = Trainer(
    model=model, args=args,
    train_dataset=train_ds, eval_dataset=eval_ds,
    data_collator=DataCollatorForTokenClassification(tokenizer),
    processing_class=tokenizer, compute_metrics=compute_metrics)
trainer.train()
print(trainer.evaluate())
```

Vài câu chỉ đủ để kiểm tra mã chạy thông, không đủ để kết luận gì về chất lượng. Muốn đánh giá thật, cần tập dữ liệu gắn nhãn đủ lớn, chia riêng tập huấn luyện, tập phát triển và tập kiểm tra. Kết quả còn phụ thuộc phiên bản thư viện, dữ liệu và phần cứng.

**Bước 5: đọc số đo (tính tay).** Giả sử tập kiểm tra có 4 thực thể thật, mô hình đưa ra 5 thực thể và đúng 3. Khi đó $P = 3/5 = 0.6$, $R = 3/4 = 0.75$, $F_1 = 0.9/1.35 \approx 0.67$. Mô hình tìm được khá đủ nhưng còn báo nhầm.

## 8. Thực hành

**Đề bài.**

1. Câu "Mai works in Haiphong" có nhãn theo từ là `B-PER`, `O`, `O`, `B-LOC`. Giả sử tokenizer tách thành `[CLS]`, `Mai`, `works`, `in`, `Hai`, `##ph`, `##ong`, `[SEP]`. Với chỉ số O = 0, B-PER = 1, I-PER = 2, B-LOC = 3, I-LOC = 4, hãy viết `word_ids` và dãy `labels`.
2. Đoạn văn có 3 token, điểm bắt đầu là $s = (1, 2, 6)$, điểm kết thúc là $e = (5, 3, 2)$. Chọn đoạn trả lời hợp lệ có tổng điểm lớn nhất.
3. Chạy mã ở phần ví dụ, thêm vài câu do bạn tự gắn nhãn vào tập huấn luyện và tập đánh giá.

Checklist:

- [ ] Token đặc biệt và token con đều mang -100
- [ ] Đoạn được chọn có vị trí đầu không lớn hơn vị trí cuối
- [ ] Đã in cặp token và nhãn để kiểm tra bằng mắt
- [ ] Câu dùng để đánh giá không trùng câu huấn luyện

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** `word_ids` là `[None, 0, 1, 2, 3, 3, 3, None]`. Dãy `labels` là `[-100, 1, 0, 0, 3, -100, -100, -100]`.

**Câu 2.** Lấy riêng vị trí có $s$ lớn nhất (3) và $e$ lớn nhất (1) sẽ cho đoạn bắt đầu sau khi kết thúc, không hợp lệ. Xét mọi cặp $i \le j$: (1,1) = 6, (1,2) = 4, (1,3) = 3, (2,2) = 5, (2,3) = 4, (3,3) = 8. Chọn đoạn chỉ gồm token thứ 3.

**Câu 3.** Để kiểm tra một mẫu, chạy đoạn sau sau khi đã tạo `train_ds`:

```python
sample = train_ds[0]
tokens = tokenizer.convert_ids_to_tokens(sample["input_ids"])
for token, label in zip(tokens, sample["labels"]):
    print(token, id2label.get(label, "bỏ qua"))
```

Số đo trên vài câu dao động mạnh: đổi một dự đoán có thể làm F1 thay đổi nhiều.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số từ với số token** — luôn căn nhãn qua `word_ids()`, không ghép nhãn theo thứ tự token.
- **Nhầm nhãn `O` với giá trị `-100`** — `O` là một lớp thật mà mô hình phải học; `-100` là vị trí không tính mất mát.
- **Nhầm tỷ lệ token đúng với F1 theo thực thể** — tỷ lệ token đúng bị nhãn `O` kéo lên; F1 theo thực thể đòi đúng cả ranh giới và loại.
- **Nhầm hỏi đáp trích xuất với sinh văn bản** — mô hình trích xuất chỉ chọn một đoạn có sẵn, không tự diễn đạt câu trả lời mới.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân:

1. Pipeline đã làm hộ bạn những bước nào giữa văn bản thô và kết quả cuối cùng?
2. Vì sao cần `-100`, và điều gì xảy ra nếu gán nhãn `O` cho token đặc biệt?
3. Đầu phân loại token và đầu hỏi đáp khác nhau ở đầu ra ra sao?
4. Trong một bài toán bạn quan tâm, bỏ sót và báo nhầm thì cái nào tốn kém hơn?

## 11. Câu hỏi ôn tập

### Câu 1

Trong thư viện Transformers, lớp nào phù hợp nhất để gắn nhãn thực thể cho từng token?

A. `AutoModelForQuestionAnswering`, vì lớp này chấm điểm vị trí đầu và cuối  
B. `AutoModelForTokenClassification`  
C. `AutoTokenizer`, vì lớp này tách văn bản thành token và đánh chỉ số  
D. `AutoModelForSequenceClassification`, vì lớp này gán một nhãn cho cả câu  

**Đáp án:** B. **Giải thích:** Phân loại token cho ra logit theo từng token và từng nhãn. A dùng cho trích câu trả lời, C không dự đoán nhãn, D chỉ cho một kết quả trên mỗi dãy.

### Câu 2

Khi căn chỉnh nhãn NER, vì sao token `[CLS]` và `[SEP]` thường được gán nhãn -100?

A. Để mô hình xếp chúng vào lớp O với trọng số thấp hơn các từ thường  
B. Để tokenizer loại hai token này khỏi dãy đầu vào trước khi chạy mô hình  
C. Để attention không cho các token khác nhìn vào hai vị trí này  
D. Để hàm mất mát bỏ qua các vị trí đó  

**Đáp án:** D. **Giải thích:** Cross-entropy của PyTorch mặc định bỏ qua chỉ số -100. Giá trị này không tạo ra lớp O (A), không xóa token khỏi đầu vào (B) và không thay đổi mặt nạ attention (C).

### Câu 3

Một mô hình hỏi đáp trích xuất chọn câu trả lời bằng cách nào?

A. Chọn đoạn hợp lệ có tổng điểm bắt đầu và kết thúc cao nhất  
B. Sinh lần lượt từng từ mới cho đến khi gặp token kết thúc câu  
C. Gán cho mỗi token một nhãn BIO rồi ghép mọi token khác O thành câu trả lời  
D. Lấy riêng điểm đầu lớn nhất và điểm cuối lớn nhất, không cần xét thứ tự  

**Đáp án:** A. **Giải thích:** Mô hình chấm $s_i$ và $e_j$, rồi chọn cặp có $i \le j$ với tổng lớn nhất trong đoạn văn. B là cách của mô hình sinh, C là cách của NER, D có thể cho đoạn kết thúc trước khi bắt đầu.

### Câu 4

Giả sử một hệ thống NER được kiểm tra trên văn bản có 10 thực thể thật. Hệ thống đưa ra 8 thực thể, trong đó 6 thực thể đúng. Precision và recall là bao nhiêu?

A. Precision 0.60 và recall 0.75  
B. Precision 0.80 và recall 0.60  
C. Precision 0.75 và recall 0.60  
D. Precision 0.75 và recall 0.80  

**Đáp án:** C. **Giải thích:** Precision bằng $6/8 = 0.75$, recall bằng $6/10 = 0.60$. A đảo hai số; B và D dùng tỷ số $8/10$, vốn chỉ so số lượng dự đoán với số thực thể thật.

### Câu 5

Những việc nào sau đây là cần thiết hoặc hợp lý khi tinh chỉnh mô hình NER (chọn nhiều)?

A. Nạp tokenizer từ cùng checkpoint với mô hình  
B. Bỏ các vị trí -100 trước khi tính precision và recall  
C. Đệm dãy nhãn cho cùng độ dài với dãy token trong batch  
D. Đánh giá trên đúng các câu đã huấn luyện để số đo ổn định hơn  

**Đáp án:** A, B, C. **Giải thích:** A giữ đúng bảng từ vựng, B tránh tính vị trí không có nhãn, C giúp ghép batch mà nhãn vẫn khớp token. D sai vì số đo trên dữ liệu đã học không cho biết khả năng tổng quát hóa.

### Câu 6

Đúng hay sai: Nạp một checkpoint huấn luyện trước tổng quát vào `AutoModelForTokenClassification` là đã có ngay mô hình NER dùng được mà không cần huấn luyện thêm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Với checkpoint tổng quát, đầu phân loại được khởi tạo ngẫu nhiên nên cần tinh chỉnh trên dữ liệu có nhãn. Chỉ checkpoint đã được tinh chỉnh cho NER mới dùng ngay được.

### Câu 7

Giả sử dữ liệu hỏi đáp ghi vị trí câu trả lời theo ký tự. Công cụ nào giúp đổi vị trí đó thành vị trí token?

A. `attention_mask`, cho biết vị trí nào là token thật và vị trí nào là đệm  
B. `offset_mapping`  
C. `id2label`, ánh xạ mỗi chỉ số lớp về tên nhãn tương ứng  
D. `learning_rate`, quyết định độ lớn của mỗi bước cập nhật trọng số  

**Đáp án:** B. **Giải thích:** `offset_mapping` cho khoảng ký tự của từng token, nên tìm được token chứa điểm đầu và điểm cuối câu trả lời. A, C, D không mang thông tin vị trí ký tự.

### Câu 8

Vì sao tỷ lệ token được gán đúng có thể gây hiểu lầm khi đánh giá NER? Nên dùng thước đo nào?

**Đáp án:** Phần lớn token mang nhãn O, nên mô hình bỏ sót gần hết thực thể vẫn có thể đạt tỷ lệ token đúng cao. Nên dùng precision, recall và F1 theo thực thể, trong đó dự đoán phải đúng cả ranh giới lẫn loại.

## 12. Tóm tắt kiến thức

- Pipeline gói tokenizer, mô hình và hậu xử lý; các lớp `Auto...` cho phép can thiệp từng bước.
- NER là phân loại từng token; hỏi đáp trích xuất là chọn vị trí đầu và cuối của một đoạn.
- Token con làm lệch nhãn theo từ: dùng `word_ids()` và đặt `-100` ở vị trí không tính mất mát.
- Với hỏi đáp, `offset_mapping` đổi vị trí ký tự thành vị trí token.
- `Trainer` lo vòng lặp huấn luyện; bạn cung cấp dữ liệu, data collator và hàm đánh giá.
- Đánh giá NER theo thực thể, đánh giá hỏi đáp bằng exact match và F1 theo từ, trên dữ liệu chưa dùng để huấn luyện.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Deep Learning 5: Mô hình chuỗi.
- Nên đọc thêm: tài liệu chính thức của thư viện Hugging Face Transformers về token classification và question answering; bài báo "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding"; bài báo về DistilBERT; lược đồ gắn nhãn BIO; bộ dữ liệu CoNLL-2003 và SQuAD.

## 14. Bài học tiếp theo

Tiếp theo: [Tổng kết chuỗi Deep Learning và lộ trình tiếp theo](./04-tong-ket-chuoi-deep-learning-va-lo-trinh-tiep-theo.md). Bài đó giúp bạn đặt phần thực hành này vào bức tranh chung của cả chuỗi và chọn hướng học tiếp.
