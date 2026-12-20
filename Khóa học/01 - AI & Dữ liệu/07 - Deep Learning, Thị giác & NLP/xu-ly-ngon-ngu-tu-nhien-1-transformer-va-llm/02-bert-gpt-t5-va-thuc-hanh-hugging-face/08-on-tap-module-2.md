---
id: "nlp-1--14"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa BERT, GPT, T5 và quy trình Hugging Face để bạn chọn mô hình, đọc biểu diễn và giải thích các phép tính cơ bản."
order: 8
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bert", "hugging-face"]
objectives:
  - "So sánh kiến trúc, mục tiêu huấn luyện và tác vụ phù hợp của BERT, GPT và T5."
  - "Giải thích vai trò của tokenizer, token ID, mặt nạ chú ý và các biểu diễn đầu ra."
  - "Tính softmax, cosine similarity và chọn kết quả top-k trong ví dụ nhỏ."
  - "Vận dụng Sentence Transformer để mô tả quy trình tìm kiếm ngữ nghĩa."
prerequisites:
  - "Xây dựng chỉ mục tìm kiếm ngữ nghĩa bằng Sentence Transformer"
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối kiến trúc BERT, GPT và T5 với cách mã hóa văn bản, đọc embedding, dự đoán token và truy xuất ngữ nghĩa.
> Nắm được các khác biệt đó giúp bạn chọn đúng công cụ và tìm lỗi khi một pipeline NLP cho kết quả không phù hợp.

## 1. Tổng quan

Module này đi từ ba họ mô hình phổ biến đến thao tác với tokenizer và đầu ra của mô hình. BERT đọc ngữ cảnh hai chiều để biểu diễn văn bản; GPT dự đoán token tiếp theo để sinh chuỗi; T5 đưa nhiều tác vụ về dạng văn bản vào và văn bản ra.

Các bài thực hành nối lý thuyết với quy trình: tokenizer đổi văn bản thành ID, mô hình tạo biểu diễn hoặc điểm dự đoán, rồi ta dùng các biểu diễn để phân loại, điền từ hay tìm kiếm. Bài ôn tập này gom thuật ngữ, chỉ ra cặp dễ nhầm và kiểm tra khả năng áp dụng bằng câu hỏi độc lập.

## 2. Mục tiêu học tập

- [ ] So sánh BERT, GPT và T5 theo kiến trúc, hướng xử lý và mục tiêu.
- [ ] Mô tả đường đi từ văn bản qua tokenizer đến tensor và đầu ra.
- [ ] Tính các phép softmax, cosine similarity và xếp hạng top-k trong ví dụ nhỏ.
- [ ] Chọn cách tiếp cận phù hợp cho phân loại, sinh văn bản hoặc tìm kiếm ngữ nghĩa.

## 3. Kiến thức cần chuẩn bị

Nên đọc [BERT: mô hình chỉ encoder đọc văn bản hai chiều](./01-bert-mo-hinh-chi-encoder.md), [GPT: mô hình chỉ decoder dự đoán từ kế tiếp](./02-gpt-mo-hinh-chi-decoder-sinh-van-ban.md), và [T5: khung text-to-text và bảng so sánh BERT, GPT, T5](./03-t5-text-to-text-va-so-sanh-bert-gpt-t5.md). Phần thực hành tokenizer, embedding, MLM và tìm kiếm nằm trong các bài [Khối xây dựng và tokenizer của BERT trong Hugging Face](./04-khoi-xay-dung-va-tokenizer-cua-bert.md), [Word embeddings: last_hidden_state, pooler_output và cosine](./05-word-embeddings-last-hidden-state-va-pooler-output.md), [Masked language modeling: BERT điền từ bị che](./06-masked-language-modeling-thuc-hanh.md), và bài trước [Xây dựng chỉ mục tìm kiếm ngữ nghĩa bằng Sentence Transformer](./07-xay-dung-chi-muc-tim-kiem-ngu-nghia.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["BERT encoder hai chiều"] --> B["MLM và biểu diễn"]
C["GPT decoder trái sang phải"] --> D["Dự đoán token kế"]
E["T5 encoder decoder"] --> F["Text vào và text ra"]
G["Tokenizer"] --> H["ID và tensor"]
H --> B
H --> D
H --> F
B --> I["Embedding và phân loại"]
I --> J["Sentence Transformer và tìm kiếm"]
```

BERT, GPT và T5 khác nhau trước hết ở luồng thông tin và mục tiêu huấn luyện. Tokenizer là bước chung đưa chuỗi ký tự về đơn vị mà mô hình nhận được. Đầu ra theo token có thể dùng để xét ngữ cảnh từng vị trí, còn biểu diễn gộp câu có thể làm đầu vào cho phân loại. Sentence Transformer tạo một vector câu phù hợp để so sánh truy vấn với tài liệu bằng độ tương đồng cosine.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **BERT** (biểu diễn bộ mã hóa Transformer hai chiều) | Mô hình chỉ encoder, dùng ngữ cảnh hai phía để hiểu và biểu diễn văn bản. | Phân loại cảm xúc hoặc nhận dạng thực thể. |
| **MLM** (mô hình ngôn ngữ che giấu) | Mục tiêu tự giám sát: che token và dự đoán token bị che từ ngữ cảnh. | Đoán từ trong “I want to [MASK] pizza”. |
| **NSP** (dự đoán câu tiếp theo) | Mục tiêu phân loại xem câu thứ hai có tiếp nối câu thứ nhất hay không. | Xét quan hệ giữa hai câu. |
| **RoBERTa** (BERT được tối ưu hóa robustly) | Biến thể BERT bỏ NSP và được huấn luyện lâu hơn. | Dùng cho tác vụ hiểu văn bản. |
| **DistilBERT** (BERT chưng cất) | Bản nhẹ hơn, có 66M tham số theo tài liệu khóa học. | Khi cần mô hình gọn hơn. |
| **GPT** (Transformer tiền huấn luyện sinh) | Mô hình decoder-only, đọc trái sang phải và dự đoán token kế tiếp. | Tiếp tục viết một đoạn văn. |
| **causal language modeling** (mô hình ngôn ngữ nhân quả) | Huấn luyện dự đoán token tiếp theo dựa trên các token đứng trước. | Dự đoán từ sau trong chuỗi. |
| **T5** (Transformer chuyển đổi văn bản thành văn bản) | Mô hình encoder-decoder quy về đầu vào văn bản và đầu ra văn bản. | Nhận yêu cầu dịch và sinh bản dịch. |
| **text-to-text** (văn bản thành văn bản) | Cách biểu diễn tác vụ NLP bằng chuỗi đầu vào và chuỗi đầu ra. | Câu hỏi vào, câu trả lời ra. |
| **span corruption** (làm hỏng một đoạn liên tiếp) | Che nhiều token liền nhau để mô hình tái tạo đoạn thiếu. | T5 sinh lại phần bị khuyết. |
| **C4** (kho văn bản web đã làm sạch) | Tập dữ liệu tiền huấn luyện của T5, gồm hàng tỷ từ theo tài liệu khóa học. | Văn bản web được dùng để học. |
| **tokenizer** (bộ tách/mã hóa token) | Thuật toán chia văn bản thành token và ánh xạ token sang ID; phải tương thích với mô hình. | Mã hóa câu trước khi gọi BERT. |
| **token ID** (mã số token) | Số nguyên đại diện cho một token trong từ vựng cố định. | Token “lemon” được ánh xạ thành một ID. |
| **subword** (từ phụ) | Mảnh nhỏ hơn từ, giúp biểu diễn từ hiếm hoặc từ ghép. | Một từ ít gặp có thể tách thành vài mảnh. |
| **vocabulary** (từ vựng token) | Tập token mà tokenizer biết; BERT có khoảng 30.000 token và mô hình đa ngôn ngữ có thể tới 200.000 theo tài liệu khóa học. | Token phổ biến có mục riêng. |
| **[CLS]** (token phân loại) | Token đặc biệt thường đặt đầu chuỗi BERT. | Đánh dấu vị trí đầu vào. |
| **[SEP]** (token phân tách) | Token đặc biệt kết thúc hoặc ngăn cách các đoạn câu. | Phân cách hai câu. |
| **[PAD]** (token đệm) | Token thêm vào để các chuỗi trong một batch bằng chiều dài. | Đệm câu ngắn. |
| **input_ids** (dãy ID đầu vào) | Các số nguyên tokenizer tạo ra để mô hình xử lý. | Tensor chứa ID của câu. |
| **token_type_ids** (ID loại đoạn) | Nhãn đoạn/câu trong một số đầu vào BERT, chẳng hạn phân biệt hai câu. | Đoạn 0 và đoạn 1. |
| **attention_mask** (mặt nạ chú ý) | Đánh dấu token thật bằng 1 và token đệm bằng 0. | Mô hình bỏ qua vị trí đệm. |
| **last_hidden_state** (trạng thái ẩn cuối) | Vector ngữ cảnh của từng token ở lớp cuối; BERT-base có chiều 768. | Lấy vector tại vị trí một từ. |
| **pooler_output** (đầu ra gộp câu) | Biểu diễn gộp liên quan token [CLS], thường dùng làm đặc trưng cấp câu. | Đưa vào bộ phân loại cảm xúc. |
| **cosine similarity** (độ tương đồng cosine) | Đo độ giống hướng giữa hai vector; giá trị cao hơn biểu thị hướng gần nhau hơn. | So sánh embedding truy vấn với tài liệu. |
| **logits** (điểm chưa chuẩn hóa) | Điểm số thô mô hình tạo cho các token có thể có tại mỗi vị trí. | Chọn vector điểm ở vị trí [MASK]. |
| **softmax** (hàm chuẩn hóa xác suất) | Chuyển một dãy logits thành các xác suất có tổng bằng 1. | Phân phối trên vốn từ. |
| **Sentence Transformer** (Transformer nhúng câu) | Mô hình tạo một vector cho câu, được huấn luyện để so sánh độ giống nhau giữa các câu. | Nhúng truy vấn và tiêu đề bài báo. |
| **semantic search** (tìm kiếm ngữ nghĩa) | Tìm tài liệu gần nghĩa với truy vấn bằng vector, thay vì chỉ khớp từ khóa. | Truy vấn “thiên tai” tìm bài về thảm họa. |

Số lượng tham số, kích thước từ vựng và chiều vector ở trên là các mốc được nêu trong tài liệu khóa học; kết quả thực tế phụ thuộc mô hình, phiên bản thư viện và phần cứng.

## 6. Ví dụ minh họa

**Tình huống chọn kiến trúc:** Giả sử nhóm cần phân loại phản hồi khách hàng thành tích cực hoặc tiêu cực. BERT phù hợp vì encoder hai chiều tạo biểu diễn dựa trên cả phần trước lẫn phần sau của từ. GPT có thể sinh tiếp văn bản nhưng đó không phải mục tiêu trực tiếp của bài toán phân loại. T5 cũng có thể biểu diễn phân loại thành văn bản vào/ra, nhưng nếu câu hỏi nhắm đến biểu diễn để phân loại thì BERT là lựa chọn thẳng hơn.

**Tình huống tính cosine:** Với vector (1, 2) và (2, 1), tích vô hướng là 4. Mỗi vector có độ dài căn 5, nên cosine similarity = 4/5 = 0,8 (tính tay). Giá trị này cho biết hai hướng khá gần nhau. Không gọi 0,8 là khoảng cách cosine; nếu dùng cosine distance theo định nghĩa 1 trừ similarity thì kết quả là 0,2.

**Tình huống softmax:** Với logits [2, 1, 0], softmax xấp xỉ [0,665; 0,245; 0,090]. Cách tính là lấy e mũ từng điểm rồi chia cho tổng: e²/(e²+e+1), e/(e²+e+1), 1/(e²+e+1). Đây là ví dụ tính tay; giá trị đã làm tròn.

## 7. Những lỗi thường gặp

- **Encoder và decoder:** BERT mã hóa ngữ cảnh hai chiều; GPT dùng mặt nạ nhân quả để chỉ dựa vào bên trái khi dự đoán token kế tiếp.
- **MLM và causal LM:** MLM dự đoán vị trí bị che; causal LM dự đoán bước tiếp theo trong chuỗi.
- **T5 và BERT/GPT:** T5 là encoder-decoder đầy đủ, không chỉ là “BERT cộng GPT”; tác vụ được trình bày theo dạng text-to-text.
- **Token và token ID:** Token là đơn vị ký hiệu; ID là số đại diện cho token đó. Đưa văn bản thô trực tiếp vào mô hình thường không đúng định dạng.
- **Padding và mặt nạ:** [PAD] tạo độ dài đồng nhất; attention_mask báo cho mô hình vị trí nào là đệm.
- **last_hidden_state và pooler_output:** Một bên có vector theo từng token; bên kia là biểu diễn gộp cấp câu.
- **Logits và xác suất:** Logits chưa được chuẩn hóa. Softmax biến chúng thành xác suất, nhưng không làm điểm dự đoán thành bảo đảm tuyệt đối.
- **Cosine similarity và cosine distance:** Similarity càng cao thường càng giống; distance càng thấp thường càng gần.
- **Tìm kiếm từ khóa và ngữ nghĩa:** Tìm kiếm ngữ nghĩa so sánh vector nên có thể khớp cách diễn đạt khác từ khóa, nhưng chất lượng phụ thuộc mô hình và dữ liệu.
- **Tokenizer và mô hình:** Ghép tokenizer không tương thích có thể gây lỗi hoặc mã hóa sai, vì ID phải có cùng ý nghĩa từ vựng mà mô hình đã học.

## 8. Câu hỏi ôn tập

### Câu 1

Kiến trúc nào đọc ngữ cảnh hai chiều và thường dùng cho tác vụ hiểu văn bản?

A. BERT dùng encoder-only để biểu diễn văn bản  
B. GPT dùng decoder-only để dự đoán token kế tiếp  
C. T5 dùng encoder-decoder để sinh chuỗi đầu ra  
D. Sentence Transformer tạo vector cho cả câu  

**Đáp án:** A. **Giải thích:** BERT đọc ngữ cảnh hai phía và phù hợp tác vụ hiểu. GPT hướng tới dự đoán tiếp diễn; T5 sinh đầu ra theo text-to-text; Sentence Transformer tập trung embedding câu.

### Câu 2

GPT dùng causal language modeling để làm gì?

A. Che một token ngẫu nhiên và khôi phục từ hai phía  
B. Dự đoán token tiếp theo dựa trên các token đứng trước  
C. Phân loại câu thứ hai có nối tiếp câu thứ nhất không  
D. Tạo một vector cố định cho truy vấn và mọi tài liệu  

**Đáp án:** B. **Giải thích:** Đây là mục tiêu nhân quả, theo thứ tự trái sang phải. A gần với MLM; C mô tả NSP; D là kiểu biểu diễn câu dùng trong Sentence Transformer.

### Câu 3

Chọn tất cả phát biểu đúng về T5 (chọn nhiều).

A. Dùng kiến trúc encoder-decoder đầy đủ  
B. Chỉ dùng decoder và không mã hóa đầu vào  
C. Biểu diễn nhiều tác vụ dưới dạng văn bản vào, văn bản ra  
D. Tiền huấn luyện bằng cách che các đoạn liên tiếp rồi sinh phần thiếu  

**Đáp án:** A, C, D. **Giải thích:** T5 mã hóa đầu vào rồi giải mã đầu ra, dùng định dạng text-to-text và span corruption. B mô tả sai kiến trúc.

### Câu 4

Đúng hay sai: Với BERT, tokenizer tương thích cần thiết vì token ID được ánh xạ theo từ vựng mà mô hình đã học.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** ID phải trỏ đến đúng token theo từ vựng của mô hình. Tokenizer không tương thích có thể gây lỗi hoặc đưa vào các ID mang ý nghĩa khác.

### Câu 5

Một đầu vào có 7 token thật và thêm hai token đặc biệt. Nếu đầu ra BERT-base giữ biểu diễn 768 chiều cho mỗi token, hình dạng phần biểu diễn token là gì?

A. [1, 768, 9]  
B. [9, 1, 768]  
C. [1, 9, 768]  
D. [1, 9, 512]  

**Đáp án:** C. **Giải thích:** Có 9 vị trí token, một chuỗi trong batch và 768 chiều ẩn, nên hình dạng là [1, 9, 768]. Các phương án khác đảo trục hoặc dùng chiều không khớp dữ kiện.

### Câu 6

Một batch đã padding có mặt nạ chú ý [1, 1, 1, 1, 0, 0]. Ý nghĩa đúng là gì?

A. Bốn vị trí đầu là token thật, hai vị trí cuối là đệm  
B. Hai vị trí đầu là đệm, bốn vị trí cuối là token thật  
C. Mỗi số 1 là một token [MASK] cần điền  
D. Mặt nạ mã hóa loại câu thứ nhất và loại câu thứ hai  

**Đáp án:** A. **Giải thích:** attention_mask gán 1 cho token thật và 0 cho padding. [MASK] là token đặc biệt khác; token_type_ids mới dùng để phân biệt đoạn trong một số đầu vào BERT.

### Câu 7

Cosine similarity của hai vector (1, 2) và (2, 1) bằng bao nhiêu theo ví dụ tính tay?

A. 0,2  
B. 0,5  
C. 1,0  
D. 0,8  

**Đáp án:** D. **Giải thích:** Tích vô hướng là 4; độ dài mỗi vector là căn 5, nên cosine là 4/(căn 5 × căn 5) = 4/5 = 0,8. 0,2 là cosine distance theo quy ước 1 trừ similarity.

### Câu 8

Áp dụng softmax cho logits [2, 1, 0] cho kết quả xấp xỉ nào?

A. [0,333; 0,333; 0,333]  
B. [0,665; 0,245; 0,090]  
C. [0,090; 0,245; 0,665]  
D. [2; 1; 0]  

**Đáp án:** B. **Giải thích:** Softmax lấy hàm mũ từng logits rồi chia cho tổng. Các điểm lớn hơn nhận xác suất lớn hơn và tổng xác suất xấp xỉ 1; D chỉ là logits ban đầu.

### Câu 9

**Giả sử** một nhóm có 2.000 bản tóm tắt và muốn truy vấn bằng câu tự nhiên, sau đó lấy ba tài liệu gần nghĩa nhất. Quy trình nào phù hợp?

A. Dùng tokenizer để xếp tài liệu theo thứ tự bảng chữ cái  
B. Dùng NSP để kiểm tra từng tài liệu là câu tiếp theo của truy vấn  
C. Nhúng truy vấn và tài liệu, tính cosine similarity rồi lấy top-k  
D. Che một từ trong truy vấn và chọn tài liệu có token dự đoán cao nhất  

**Đáp án:** C. **Giải thích:** Semantic search biểu diễn truy vấn và tài liệu thành vector, so sánh cosine rồi xếp hạng top-k. Các lựa chọn khác không thực hiện truy xuất gần nghĩa.

### Câu 10

**Giả sử** hệ thống tìm kiếm dùng Sentence Transformer tiếng Anh và người dùng nhập truy vấn tiếng Việt. Nhận định nào phù hợp nhất?

A. Mọi mô hình Sentence Transformer đều hiểu mọi ngôn ngữ như nhau  
B. Có thể thử truy vấn, nhưng phải kiểm tra hỗ trợ ngôn ngữ và chất lượng embedding  
C. Cosine similarity tự dịch truy vấn sang ngôn ngữ của tài liệu  
D. Chỉ cần tăng top-k thì mô hình sẽ hiểu đúng tiếng Việt  

**Đáp án:** B. **Giải thích:** Khả năng đa ngôn ngữ tùy mô hình đã chọn. Cosine chỉ so sánh vector, không dịch; top-k lớn hơn không sửa được biểu diễn kém.

### Câu 11

Đầu ra nào biểu diễn từng token ở lớp cuối của BERT?

A. pooler_output  
B. attention_mask  
C. logits  
D. last_hidden_state  

**Đáp án:** D. **Giải thích:** last_hidden_state có một vector theo mỗi vị trí token. pooler_output là biểu diễn gộp cấp câu; attention_mask đánh dấu vị trí; logits là điểm dự đoán của đầu ra tác vụ.

### Câu 12

Đúng hay sai: Với BERT-base, câu có tổng cộng 9 token sau khi thêm token đặc biệt có thể có last_hidden_state hình dạng [1, 9, 768].

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trục lần lượt biểu thị batch 1, 9 vị trí token và chiều ẩn 768 trong ví dụ. Padding, nếu có, cũng chiếm vị trí trong chiều token.

### Câu 13

**Giả sử** một nhóm ghép tokenizer của một mô hình với trọng số của mô hình khác và gặp kết quả vô nghĩa. Nguyên nhân có khả năng nhất là gì?

A. Tokenizer luôn thay đổi ID mỗi lần chạy  
B. attention_mask biến mọi token thành padding  
C. Ánh xạ token sang ID không còn khớp từ vựng mô hình đã học  
D. softmax chỉ hoạt động với Sentence Transformer  

**Đáp án:** C. **Giải thích:** Mô hình học trên quy ước ID cụ thể của tokenizer tương ứng. Dùng sai tokenizer có thể mã hóa đầu vào thành các ID sai nghĩa.

### Câu 14

Trong BERT, hai mục tiêu MLM và NSP lần lượt kiểm tra điều gì?

A. Dự đoán token bị che; xét câu thứ hai có tiếp sau câu thứ nhất không  
B. Sinh đoạn văn mới; đo khoảng cách giữa hai embedding  
C. Tạo token ID; phân loại cảm xúc của câu  
D. Dự đoán token tiếp theo; tái tạo đoạn văn bản đầu vào  

**Đáp án:** A. **Giải thích:** MLM học khôi phục token bị che, NSP học quan hệ tiếp nối giữa cặp câu. B, C và D ghép các mục tiêu không đúng.

### Câu 15

Nêu ngắn gọn sự khác nhau giữa last_hidden_state và pooler_output.

**Đáp án:** last_hidden_state chứa biểu diễn theo từng token ở lớp cuối. pooler_output là biểu diễn gộp cấp câu, có thể dùng làm đặc trưng cho bộ phân loại.

### Câu 16

Mô tả ba bước cốt lõi để tìm kiếm ngữ nghĩa trên một tập tài liệu đã có embedding.

**Đáp án:** Dùng cùng mô hình để nhúng truy vấn thành vector, tính cosine similarity với vector tài liệu, rồi sắp xếp điểm và trả về top-k tài liệu tương ứng.

### Câu 17

Vì sao một từ có thể được tách thành subword, và token ID dùng để làm gì?

**Đáp án:** Từ hiếm hoặc từ ghép có thể được chia thành các mảnh mà vocabulary đã biết. Token ID là số nguyên đại diện từng token để mô hình nhận đầu vào dạng số.

## 9. Tóm tắt kiến thức

- BERT là encoder hai chiều thiên về hiểu; GPT là decoder trái sang phải thiên về sinh; T5 là encoder-decoder theo dạng text-to-text.
- MLM che token để dự đoán, NSP xét quan hệ hai câu, còn causal LM dự đoán token kế tiếp.
- Tokenizer tạo token, token ID và các mặt nạ/nhãn đoạn; tokenizer phải khớp với mô hình.
- last_hidden_state biểu diễn từng token; pooler_output gộp thông tin ở cấp câu.
- MLM tạo logits, còn softmax chuẩn hóa chúng thành phân phối xác suất.
- Sentence Transformer nhúng câu; cosine similarity hỗ trợ xếp hạng tài liệu cho semantic search.
- Các phép tính nhỏ giúp kiểm tra trực giác, nhưng chất lượng hệ thống vẫn phụ thuộc mô hình và dữ liệu.

## 10. Bài học tiếp theo

Tiếp tục với [BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài](../03-ba-kich-ban-thuc-te/01-bert-tra-loi-cau-hoi-trich-xuat.md), nơi biểu diễn BERT được dùng để tìm vị trí câu trả lời trong đoạn văn.
