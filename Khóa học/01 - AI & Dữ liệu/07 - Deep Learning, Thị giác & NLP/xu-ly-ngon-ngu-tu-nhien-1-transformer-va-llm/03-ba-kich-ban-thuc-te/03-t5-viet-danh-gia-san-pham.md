---
id: "nlp-1--17"
title: "T5 viết đánh giá sản phẩm: huấn luyện text-to-text"
description: "Giải thích cách chuẩn bị dữ liệu, tinh chỉnh T5 và kiểm soát việc sinh đánh giá từ tên sản phẩm cùng số sao."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "t5", "text-to-text"]
objectives:
  - "Giải thích cách encoder–decoder của T5 phù hợp với tác vụ text-to-text."
  - "Mô tả cách lọc, cân bằng và mã hóa dữ liệu thành input_ids và labels."
  - "Vận dụng quy trình tinh chỉnh T5-base và lựa chọn tham số sinh văn bản."
  - "Nhận diện giới hạn của đánh giá sinh tự động và đề xuất cách mở rộng dữ liệu."
prerequisites:
  - "GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn"
assessment: true
---

# T5 viết đánh giá sản phẩm: huấn luyện text-to-text

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách biến tên sản phẩm và số sao thành đầu vào để T5 sinh một bản đánh giá. Bạn sẽ theo dõi từ chọn dữ liệu, huấn luyện đến đọc kết quả và nhận diện giới hạn.

## 1. Tổng quan

Trong kịch bản này, hệ thống nhận tên sản phẩm cùng xếp hạng sao rồi tạo tiêu đề và nội dung đánh giá. Đây là tác vụ chuyển văn bản này thành văn bản khác, phù hợp với cách T5 thống nhất nhiều nhiệm vụ dưới dạng text-to-text. Bài học nối tiếp bài GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn và khép lại ba kịch bản thực tế của module. Trọng tâm là thiết kế ví dụ huấn luyện sao cho mô hình học được mối liên hệ giữa đầu vào ngắn và đầu ra dài hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích cách encoder–decoder của T5 phù hợp với tác vụ text-to-text.
- [ ] Mô tả cách lọc, cân bằng và mã hóa dữ liệu thành input_ids và labels.
- [ ] Vận dụng quy trình tinh chỉnh T5-base và lựa chọn tham số sinh văn bản.
- [ ] Nhận diện giới hạn của đánh giá sinh tự động và đề xuất cách mở rộng dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bài trước là [GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn](./02-gpt-lam-theo-huong-dan.md). Hãy nhớ rằng dữ liệu huấn luyện gồm các ví dụ đầu vào–đầu ra, và tinh chỉnh cập nhật mô hình đã được huấn luyện trước để phù hợp hơn với tác vụ cụ thể. T5 dùng một chuỗi đầu vào được mã hóa và một chuỗi đích là văn bản cần sinh.

## 4. Thử đoán trước

1. Vì sao tập dữ liệu có quá nhiều đánh giá 5 sao có thể khiến mô hình viết tích cực quá nhiều?
2. Nếu cả đầu vào lẫn đầu ra bị giới hạn độ dài, phần nào của đánh giá dài có thể bị mất?
3. Việc sinh một đánh giá trôi chảy có đảm bảo đó là ý kiến thật của người mua không?

## 5. Kiến thức cốt lõi

### 5.1. T5 biến tác vụ thành text-to-text

**Encoder–decoder** (bộ mã hóa–giải mã) của T5 kết hợp hai vai trò: encoder đọc và biểu diễn ngữ cảnh đầu vào; decoder tạo chuỗi đầu ra từng token. Có thể hình dung encoder giúp mô hình hiểu ngữ cảnh như BERT, còn decoder giúp mô hình sinh văn bản như GPT. Đầu vào và đầu ra đều là văn bản, nên cùng một khung có thể xử lý nhiều tác vụ chuyển đổi văn bản.

Ở đây đầu vào là tên sản phẩm và số sao; đầu ra là bài đánh giá hoàn chỉnh. Tiền tố review: báo cho mô hình biết loại tác vụ cần thực hiện.

### 5.2. Dữ liệu cần đại diện cho nhiều mức sao

Dữ liệu lấy từ Amazon Electronics Reviews Dataset. Quy trình trong khóa lọc các đánh giá đã xác minh và có nội dung đủ dài, rồi dùng 100.000 mẫu để huấn luyện nhanh. **Stratified sampling** (lấy mẫu phân tầng) giúp giữ tỷ lệ các nhãn sao từ 1 đến 5 cân bằng, để mô hình không bị chi phối bởi nhóm đông, chẳng hạn quá nhiều đánh giá 5 sao.

Nếu chia đều 100.000 mẫu cho năm mức sao, phép tính minh họa là 100.000 / 5 = 20.000 mẫu mỗi mức. Đây chỉ là một cách chia để minh họa; tài liệu khóa học nêu việc giữ tỷ lệ cân bằng, không khẳng định mỗi mức luôn có đúng số mẫu này. Cân bằng giúp mô hình có cơ hội học cả giọng điệu tiêu cực, trung lập và tích cực.

### 5.3. Ghép đầu vào và đầu ra

| Thành phần | Ví dụ | Vai trò |
|---|---|---|
| Input | review: Bluetooth Speaker, 4 stars | Nêu tác vụ, sản phẩm và mức sao |
| Output | Tiêu đề và nội dung đánh giá | Văn bản đích mô hình cần học cách sinh |

Tokenizer chuyển chuỗi thành token và mã số. Trường input_ids chứa mã token đầu vào; labels chứa mã token đầu ra mà mô hình cần dự đoán. Cấu hình giới hạn cả hai phía ở 128 token để giới hạn độ dài xử lý và hỗ trợ tốc độ. Khi vượt ngưỡng, phần sau chuỗi bị cắt, nên việc chọn giới hạn ảnh hưởng lượng nội dung được giữ lại.

### 5.4. Luồng huấn luyện

Bắt đầu từ T5-base đã pretrained (tiền huấn luyện), sau đó tinh chỉnh bằng các cặp đầu vào–đầu ra. **Data collator** (bộ gom dữ liệu) ghép mẫu thành batch và chuẩn bị tensor theo định dạng phù hợp. **Trainer** nhận mô hình, tokenizer, dataset đã xử lý và **TrainingArguments** (các tham số huấn luyện), trong đó có số epoch, batch size và thư mục lưu mô hình cùng checkpoint.

```mermaid
flowchart LR
 A["Đánh giá đã lọc"] --> B["Ghép input và output"]
 B --> C["Tokenizer tạo input_ids và labels"]
 C --> D["Data collator tạo batch"]
 D --> E["Trainer tinh chỉnh T5-base"]
 E --> F["Sinh đánh giá thử"]
```

Cấu hình trong kịch bản dùng 3 epoch (một lượt mô hình đi qua tập huấn luyện). Có thể thử nhiều epoch hơn, nhưng không mặc định rằng cứ tăng số lượt là tốt hơn. Batch size đặt lớn nhất trong mức GPU có thể xử lý ổn định. Cấu hình cũng chỉ định nơi lưu mô hình và checkpoint để dùng lại hoặc tiếp tục huấn luyện.

### 5.5. Các tham số khi sinh

Sau huấn luyện, hàm dự đoán thêm tiền tố review: vào thông tin sản phẩm, mã hóa đầu vào, gọi mô hình sinh rồi giải mã token thành văn bản. max_new_tokens giới hạn số token mới tạo ra. num_beams điều khiển **beam search** (tìm kiếm chùm): duy trì nhiều chuỗi ứng viên ở mỗi bước rồi chọn chuỗi có điểm phù hợp nhất theo thuật toán. no_repeat_ngram_size=3 cấm lặp cùng cụm gồm ba token. early_stopping cho phép kết thúc tìm kiếm khi các chùm đã hoàn tất theo điều kiện dừng.

## 6. Giải thích chi tiết

Mỗi ví dụ huấn luyện dạy mô hình một ánh xạ: với sản phẩm và mức sao này, kiểu văn bản đích trông ra sao? Số sao định hướng giọng điệu nhưng không cung cấp chi tiết trải nghiệm. Nếu đầu vào chỉ nêu Bluetooth Speaker và 4 sao, mô hình không biết người mua thích pin, âm lượng hay thiết kế. Vì vậy, nó có thể viết giọng điệu hợp lý nhưng nội dung chung chung.

> [!TIP] Đọc đầu ra
> Tách việc đánh giá thành hai câu hỏi: văn bản có đúng mức sao không, và nội dung có căn cứ trong thông tin đầu vào không? Một câu tích cực đúng giọng vẫn có thể bịa chi tiết trải nghiệm.

> [!WARNING] Ý kiến sinh tự động
> Đánh giá do mô hình viết là văn bản sinh ra, không phải lời chứng thực hay ý kiến thật của khách hàng. Nếu đem đăng hoặc trình bày như nội dung đánh giá, cần ghi rõ đó là văn bản do mô hình tạo.

> [!NOTE] Mất dữ liệu khi cắt
> Giới hạn 128 token áp dụng cho cả đầu vào lẫn đầu ra. Đánh giá dài có thể bị cắt mất phần kết luận hoặc chi tiết quan trọng; cần kiểm tra văn bản sau tiền xử lý.

Cân bằng số sao giảm nguy cơ mô hình học lệch theo lớp chiếm ưu thế nhưng không tự sửa mọi vấn đề. Nếu đánh giá tiêu cực ít đa dạng hoặc lặp lại, mô hình vẫn có thể gặp khó. Các mẫu quá chung cũng khiến đầu ra giống nhau giữa nhiều sản phẩm. Có thể mở rộng bằng cách đưa thêm danh mục sản phẩm, thêm mẫu và thử nhiều epoch hơn, đồng thời đánh giá thủ công.

Đoạn mã dưới đây minh họa các bước chính của Transformers. Lần chạy đầu cần cài thư viện phù hợp và tải tokenizer cùng mô hình. Mã minh họa mã hóa và sinh; khi huấn luyện đầy đủ, đưa hàm này vào dataset cùng Trainer, DataCollatorForSeq2Seq và TrainingArguments.

```python
from transformers import AutoTokenizer, T5ForConditionalGeneration

tok = AutoTokenizer.from_pretrained("t5-base")
model = T5ForConditionalGeneration.from_pretrained("t5-base")

def encode(row):
    inputs = tok(
        f'review: {row["product"]}, {row["stars"]} stars',
        truncation=True,
        max_length=128,
    )
    labels = tok(
        text_target=row["review"],
        truncation=True,
        max_length=128,
    )
    inputs["labels"] = labels["input_ids"]
    return inputs

ids = tok("review: Bluetooth Speaker, 4 stars", return_tensors="pt")
out = model.generate(
    **ids, max_new_tokens=64, no_repeat_ngram_size=3,
    num_beams=4, early_stopping=True,
)
text = tok.decode(out[0], skip_special_tokens=True)
```

Trong encode, truncation=True cho phép cắt chuỗi dài hơn giới hạn, max_length=128 đặt ngưỡng mã hóa, còn text_target chỉ chuỗi đích. Khi sinh, max_new_tokens=64 giới hạn độ dài mới; đây là giá trị minh họa trong mã, không phải kết quả đo. num_beams=4 yêu cầu giữ bốn ứng viên tìm kiếm. no_repeat_ngram_size=3 ngăn lặp cụm ba token. Cụm được xét theo token hóa, không nhất thiết trùng ranh giới từ mà người đọc nhìn thấy.

## 7. Ví dụ minh họa

Theo thí nghiệm trong khóa, các kết quả mẫu cho thấy đầu ra khác nhau theo sản phẩm và số sao. Thời gian, bộ nhớ và chất lượng phụ thuộc mô hình, phiên bản thư viện và phần cứng; bảng ghi nhận xét định tính của thí nghiệm.

| Sản phẩm | Sao | Quan sát đầu ra trong thí nghiệm |
|---|---:|---|
| HDMI Cable | 3 | Đánh giá trung lập, khá chuẩn |
| DVD Shelf | 5 | Tích cực nhưng khá chung |
| Arm Stand | 5 | “Giá đỡ tay tuyệt vời với mức giá phải chăng.” |
| Headphones | 2 | Mô hình gặp khó, đánh giá mơ hồ |
| Cable Extender | 1 | Tiêu cực nhưng bị cắt ngắn |
| Portable Radio | 5 | Hợp lý và đúng yêu cầu |

Xét đầu vào review: Bluetooth Speaker, 4 stars. Trước hết tokenizer biến chuỗi thành mã token. Mô hình nhận các token đó và bắt đầu sinh chuỗi đích. Tiếp theo beam search giữ nhiều khả năng thay vì chỉ mở rộng một chuỗi. Cấu hình giới hạn số token mới, chặn lặp cụm ba token và cho phép dừng sớm. Cuối cùng tokenizer giải mã token thành văn bản. Khi đọc kết quả, kiểm tra giọng điệu có hợp với bốn sao không, văn bản có bị cắt hoặc lặp không, và nội dung có nêu trải nghiệm mà đầu vào không cung cấp không. Văn bản nghe tự nhiên không chứng minh đó là trải nghiệm thực của khách hàng.

## 8. Thực hành

Thiết kế đầu vào mở rộng có thêm danh mục sản phẩm. Viết hai ví dụ với tên, danh mục và số sao; không cần tạo đánh giá thật. Giữ tiền tố review: để phân biệt tác vụ.

- [ ] Chọn cách ghi danh mục nhất quán, chẳng hạn category:.
- [ ] Viết hai chuỗi đầu vào với tên sản phẩm, danh mục và số sao.
- [ ] Kiểm tra mỗi chuỗi vẫn nêu rõ yêu cầu viết đánh giá.
- [ ] Nêu một lý do danh mục có thể giúp mô hình hiểu loại sản phẩm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- review: category: audio, product: Bluetooth Speaker, 4 stars
- review: category: storage, product: DVD Shelf, 5 stars

Hai ví dụ giữ tiền tố tác vụ và đặt danh mục, tên sản phẩm, số sao ở vị trí rõ ràng. Danh mục có thể giúp phân biệt loại sản phẩm, nhưng không đảm bảo nội dung cụ thể đúng nếu dữ liệu huấn luyện thiếu ví dụ tương ứng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số sao với mô tả trải nghiệm** — số sao định hướng mức độ tích cực hay tiêu cực nhưng không kể người dùng đã gặp điều gì.
- **Nhầm cân bằng dữ liệu với dữ liệu đa dạng** — tỷ lệ sao có thể cân bằng mà nội dung vẫn lặp hoặc thiếu tình huống.
- **Nhầm beam search với bảo đảm đúng sự thật** — tìm nhiều ứng viên giúp chọn chuỗi theo tiêu chí mô hình, không xác minh thông tin sản phẩm.
- **Nhầm 128 token với 128 từ** — token là đơn vị của tokenizer; số token và số từ không tương đương cố định.

## 10. Giải thích bằng lời của bạn

1. Vì sao T5 phù hợp với tác vụ nhận văn bản và tạo văn bản?
2. input_ids và labels lần lượt đại diện cho phần nào của ví dụ?
3. Stratified sampling giúp giảm kiểu lệch nào, và vì sao vẫn chưa đủ?
4. Vì sao đánh giá sinh tự động cần được gắn nhãn rõ nếu dùng công khai?

## 11. Câu hỏi ôn tập

### Câu 1

T5 phù hợp với tác vụ viết đánh giá sản phẩm chủ yếu vì lý do nào?

A. Encoder đọc đầu vào còn decoder sinh văn bản đầu ra  
B. Mô hình chỉ lưu số sao rồi tra một câu cố định  
C. Tác vụ text-to-text không cần dữ liệu huấn luyện  
D. Mô hình chỉ phân loại đánh giá thành năm nhãn  

**Đáp án:** A. **Giải thích:** Encoder–decoder xử lý đầu vào và sinh chuỗi đích. B và D mô tả cách làm khác, còn C sai vì tinh chỉnh cần các cặp ví dụ.

### Câu 2

Trong một bản ghi huấn luyện T5, labels chứa gì?

A. Tên thư mục lưu checkpoint của mô hình  
B. Các mã token của văn bản đích mà mô hình cần học cách sinh  
C. Số lượng mẫu được lấy từ mỗi mức sao  
D. Các mã token đầu vào sau khi đã giải mã thành văn bản  

**Đáp án:** B. **Giải thích:** labels biểu diễn chuỗi đích đã mã hóa. A và C là thông tin cấu hình hoặc thống kê; D nhầm đầu vào với nhãn đích.

### Câu 3

Giả sử tập dữ liệu có quá nhiều đánh giá 5 sao. Lựa chọn nào giúp giữ tỷ lệ các mức sao cân bằng khi chọn mẫu?

A. Tăng max_new_tokens để mô hình viết dài hơn  
B. Tăng no_repeat_ngram_size để loại đánh giá trùng  
C. Dùng stratified sampling theo mức sao  
D. Chỉ giữ đánh giá có tiêu đề ngắn  

**Đáp án:** C. **Giải thích:** Lấy mẫu phân tầng theo nhãn sao giúp giữ tỷ lệ giữa các lớp. Các lựa chọn khác không cân bằng phân bố nhãn.

### Câu 4

Trong cấu hình sinh, no_repeat_ngram_size=3 có tác dụng nào?

A. Buộc đầu ra có đúng ba câu hoàn chỉnh  
B. Chỉ cho phép ba mức sao xuất hiện trong đầu vào  
C. Giới hạn toàn bộ đầu ra tối đa ba token mới  
D. Cấm lặp lại cùng một cụm ba token trong chuỗi đang sinh  

**Đáp án:** D. **Giải thích:** Tham số ngăn lặp n-gram kích thước ba token. Nó không giới hạn số câu, mức sao hay tổng độ dài.

### Câu 5

Đúng hay sai: Cân bằng số mẫu ở các mức sao đảm bảo mọi đánh giá sinh ra đều cụ thể, chính xác và không lặp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cân bằng giúp giảm lệch tần suất lớp nhưng không bảo đảm nội dung cụ thể hay đúng sự thật.

### Câu 6

Giả sử một nhóm chia đều 100.000 mẫu cho năm mức sao để minh họa phân tầng. Mỗi mức có bao nhiêu mẫu trong cách chia này?

A. 5.000 mẫu  
B. 10.000 mẫu  
C. 20.000 mẫu  
D. 50.000 mẫu  

**Đáp án:** C. **Giải thích:** Tính tay: 100.000 chia cho 5 bằng 20.000 mẫu mỗi mức. Đây là phép chia minh họa, không khẳng định phân bố thực tế.

### Câu 7

Vì sao đánh giá nghe tự nhiên do T5 sinh ra không thể được xem ngay là lời chứng thực thật của người mua?

**Đáp án:** Mô hình tạo văn bản dựa trên mẫu đã học và thông tin đầu vào, vốn có thể chỉ gồm tên sản phẩm cùng số sao. Văn bản trôi chảy không chứng minh người mua thật đã viết hoặc trải nghiệm điều được mô tả.

### Câu 8

Trong quy trình tinh chỉnh T5 để viết đánh giá sản phẩm, những việc nào thuộc bước chuẩn bị dữ liệu hoặc huấn luyện (chọn nhiều)?

A. Lọc các đánh giá đã xác minh và có nội dung đủ dài  
B. Dùng stratified sampling để giữ tỷ lệ các mức sao cân bằng  
C. Đặt no_repeat_ngram_size=3 để cấm lặp cụm ba token khi sinh  
D. Mã hóa đầu vào thành input_ids và văn bản đích thành labels  

**Đáp án:** A, B, D. **Giải thích:** Lọc dữ liệu, cân bằng phân bố nhãn và mã hóa cặp đầu vào–đích là các bước chuẩn bị dữ liệu. C là tham số kiểm soát lúc sinh văn bản sau huấn luyện.

## 12. Tóm tắt kiến thức

- T5 dùng encoder–decoder và biểu diễn tác vụ như chuyển đổi văn bản sang văn bản.
- Dữ liệu ghép tiền tố, tên sản phẩm và số sao với tiêu đề cùng nội dung đánh giá.
- Lọc đánh giá đã xác minh, đủ dài và lấy mẫu phân tầng giúp tập dữ liệu cân bằng hơn.
- Tokenizer tạo input_ids và labels; giới hạn 128 token áp dụng cho cả hai phía.
- T5-base được tinh chỉnh qua Trainer; tham số sinh kiểm soát độ dài, lặp và tìm kiếm ứng viên.
- Đầu ra có thể chung chung, mơ hồ hoặc bị cắt, và không phải ý kiến thật của khách hàng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Transformers, T5, encoder–decoder, text-to-text, stratified sampling, beam search.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./04-on-tap-module-3.md) để củng cố ba kịch bản BERT, GPT và T5 trước khi chuyển sang phần giới thiệu mô hình ngôn ngữ lớn.
