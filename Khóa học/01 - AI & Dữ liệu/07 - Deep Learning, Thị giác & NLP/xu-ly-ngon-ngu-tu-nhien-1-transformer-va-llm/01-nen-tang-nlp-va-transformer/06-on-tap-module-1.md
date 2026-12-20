---
id: "nlp-1--06"
title: "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa nền tảng NLP, Transformer, huấn luyện, tokenisation và embedding để bạn giải thích, phân biệt và vận dụng các khái niệm cốt lõi."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "tokenisation", "embeddings"]
objectives:
  - "Giải thích sự chuyển dịch qua các giai đoạn chính của NLP."
  - "So sánh encoder, decoder và các thành phần attention của Transformer."
  - "Phân biệt pre-training, fine-tuning, tokenisation và embedding."
  - "Vận dụng kiến thức để giải bài tập tính tay và chọn cách tiếp cận phù hợp."
prerequisites:
  - "Tokenisation và embeddings: từ văn bản đến vector"
assessment: true
---

# Ôn tập Module 1: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khái niệm từ lịch sử NLP đến kiến trúc Transformer và cách văn bản đi vào mô hình. Nắm được các mối nối ấy giúp bạn đọc hiểu những mô hình chuyên biệt ở phần tiếp theo.

## 1. Tổng quan

Module này đi từ các hệ thống viết luật, phương pháp thống kê, học máy đến biểu diễn nhúng và Transformer. Bạn đã gặp các mô hình như n-gram, HMM, Naive Bayes, SVM, RNN, LSTM, Word2Vec và GloVe; mỗi nhóm giải quyết một phần bài toán ngôn ngữ với cách biểu diễn và giới hạn riêng.

Transformer dùng attention để kết nối thông tin giữa các vị trí trong chuỗi và cho phép tính toán song song hiệu quả. Pre-training tạo nền tảng ngôn ngữ từ dữ liệu lớn; fine-tuning điều chỉnh mô hình cho nhiệm vụ cụ thể. Tokenisation chuyển văn bản thành token và ID, còn embedding biểu diễn các ID bằng vector để mạng xử lý. Phần ôn tập này giúp bạn tự kiểm tra khả năng nối những ý tưởng đó thành một quy trình.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác biệt giữa bốn giai đoạn phát triển NLP và nêu hạn chế tiêu biểu.
- [ ] Mô tả luồng encoder/decoder và vai trò của attention, positional encoding, FFN, layer normalization.
- [ ] Phân biệt pre-training với fine-tuning, tokenisation với embedding.
- [ ] Tính xác suất bigram, softmax đơn giản và cosine similarity bằng tay.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Bản đồ khóa học: từ NLP cổ điển đến mô hình ngôn ngữ lớn](./01-ban-do-khoa-hoc-tu-nlp-den-llm.md), [Bốn kỷ nguyên của NLP: luật, thống kê, học máy và embedding](./02-bon-ky-nguyen-cua-nlp.md), [Kiến trúc Transformer: encoder, decoder và cơ chế attention](./03-kien-truc-transformer-encoder-decoder-attention.md), [Pre-training và fine-tuning: hai giai đoạn huấn luyện Transformer](./04-pre-training-va-fine-tuning.md), và [Tokenisation và embeddings: từ văn bản đến vector](./05-tokenisation-va-embeddings.md). Bài trước tập trung vào đường đi từ chuỗi văn bản qua token và vector.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["NLP và các kỷ nguyên"] --> B["Luật và thống kê"]
B --> C["Học máy và RNN LSTM"]
C --> D["Embedding"]
D --> E["Transformer"]
E --> F["Attention và vị trí"]
E --> G["Pre-training"]
G --> H["Fine-tuning"]
D --> I["Token và ID"]
I --> J["Vector embedding"]
```

Các kỷ nguyên mô tả cách biểu diễn và học quy luật ngôn ngữ thay đổi theo thời gian. Embedding biến đơn vị ngôn ngữ thành vector, tạo cầu nối với mạng nơ-ron. Transformer dùng self-attention để tổng hợp thông tin giữa các vị trí, trong khi mã hóa vị trí cung cấp thứ tự. Quy trình huấn luyện thường bắt đầu bằng pre-training rồi có thể fine-tune cho một nhiệm vụ. Đầu vào văn bản cần được tokenise và ánh xạ thành ID trước khi tra cứu vector.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **NLP** (xử lý ngôn ngữ tự nhiên) | Lĩnh vực giúp máy tính phân tích, hiểu, sinh và phản hồi ngôn ngữ con người. | Phân loại đánh giá sản phẩm. |
| **Rule-based** (dựa trên luật) | Hệ thống vận hành theo quy tắc ngôn ngữ được viết thủ công; dễ kiểm soát ở bài toán rõ ràng nhưng khó mở rộng. | Luật gán danh từ theo mẫu cố định. |
| **n-gram** (chuỗi n từ) | Mô hình dùng tần suất các chuỗi từ liên tiếp để ước lượng từ tiếp theo. | Bigram dùng một từ trước đó. |
| **HMM** (mô hình Markov ẩn) | Mô hình chuỗi với trạng thái ẩn, dùng cho các tác vụ như gán từ loại và nhận diện thực thể. | Nhãn từ loại là trạng thái cần suy ra. |
| **Naive Bayes** (Bayes ngây thơ) | Bộ phân loại xác suất thường dùng cho phân loại văn bản, dựa trên giả định độc lập có điều kiện giữa đặc trưng. | Nhận diện thư rác. |
| **SVM** (máy vector hỗ trợ) | Thuật toán phân loại tìm ranh giới phân tách các lớp; được dùng trong phân loại văn bản và nhận diện thực thể. | Phân loại chủ đề. |
| **RNN** (mạng nơ-ron hồi quy) | Mạng xử lý chuỗi tuần tự và truyền trạng thái ngữ cảnh qua các bước; có thể khó giữ thông tin xa. | Đọc câu từ trái sang phải. |
| **LSTM** (bộ nhớ dài-ngắn hạn) | Biến thể RNN có cổng và ô nhớ để duy trì thông tin dài hạn tốt hơn. | Dự đoán từ tiếp theo trong câu dài. |
| **Embedding** (biểu diễn nhúng) | Vector liên tục biểu diễn token hoặc từ; biểu diễn trong Transformer có thể được cập nhật theo ngữ cảnh. | Hai lần xuất hiện của một từ có vector ngữ cảnh khác nhau. |
| **Word2Vec** (mô hình vector từ) | Kỹ thuật học embedding từ văn bản lớn. | Tạo vector cho từ dựa trên ngữ cảnh học được. |
| **GloVe** (vector từ toàn cục) | Kỹ thuật tạo vector từ kết hợp thông tin tần suất toàn cục và cục bộ. | Vector học từ thống kê đồng xuất hiện. |
| **Transformer** (kiến trúc biến đổi) | Kiến trúc dùng attention để xử lý quan hệ giữa các vị trí và hỗ trợ tính toán song song. | Dùng cho dịch máy hoặc tóm tắt. |
| **Encoder** (bộ mã hóa) | Thành phần biến đầu vào thành biểu diễn ẩn giàu ngữ cảnh. | Mã hóa câu nguồn trong dịch máy. |
| **Decoder** (bộ giải mã) | Thành phần tạo chuỗi đầu ra; trong Transformer encoder-decoder, nó dùng thông tin từ encoder. | Sinh câu đích. |
| **Self-attention** (tự chú ý) | Mỗi vị trí tính mức liên quan với các vị trí khác để tổng hợp ngữ cảnh. | Đại từ chú ý đến danh từ nó thay thế. |
| **Scaled dot-product attention** (chú ý tích vô hướng có chia tỷ lệ) | Tính tích vô hướng giữa biểu diễn truy vấn và khóa, chia tỷ lệ, rồi dùng softmax tạo trọng số. | Điểm chú ý cho các token. |
| **Multi-head attention** (chú ý đa đầu) | Chạy nhiều phép chú ý song song rồi kết hợp kết quả để học các loại quan hệ khác nhau. | Các đầu có thể tập trung vào quan hệ cú pháp hoặc ngữ nghĩa. |
| **Positional encoding** (mã hóa vị trí) | Thông tin vị trí được đưa vào biểu diễn để mô hình nhận biết thứ tự chuỗi. | Phân biệt “mèo đuổi chuột” và thứ tự đảo lại. |
| **FFN** (mạng truyền thẳng) | Mạng áp dụng độc lập tại từng vị trí sau attention để biến đổi biểu diễn. | Xử lý vector của từng token. |
| **Layer normalization** (chuẩn hóa lớp) | Chuẩn hóa biểu diễn trong một lớp để hỗ trợ quá trình huấn luyện ổn định. | Dùng quanh các khối attention và FFN. |
| **Pre-training** (đào tạo trước) | Học mẫu ngôn ngữ chung từ lượng dữ liệu lớn chưa gán nhãn. | Học cú pháp và quan hệ từ. |
| **Fine-tuning** (tinh chỉnh) | Tiếp tục điều chỉnh mô hình đã pre-train cho nhiệm vụ cụ thể, thường dùng dữ liệu có nhãn. | Tinh chỉnh cho phân loại cảm xúc. |
| **Transfer learning** (học chuyển giao) | Tận dụng kiến thức đã học ở một giai đoạn hoặc nhiệm vụ cho nhiệm vụ khác. | Dùng mô hình pre-trained rồi fine-tune. |
| **Tokenisation** (mã hóa thành token) | Chia văn bản thành đơn vị và ánh xạ đơn vị đó thành ID trong từ vựng mô hình. | Câu → token → ID. |
| **Word-level** (cấp từ) | Mỗi từ là một đơn vị; đơn giản nhưng từ ngoài từ vựng gây khó khăn. | Từ mới không có ID riêng. |
| **Character-level** (cấp ký tự) | Mỗi ký tự, kể cả dấu cách và dấu câu, là một đơn vị; xử lý từ mới nhưng chuỗi dài. | Tách từng ký tự trong từ. |
| **Subword-level** (cấp từ phụ) | Chia từ thành các mảnh nhỏ hơn, cân bằng giữa độ chi tiết và khả năng xử lý từ hiếm. | Ghép các mảnh để biểu diễn từ mới. |

## 6. Ví dụ minh họa

**Câu tính xác suất bigram.** Giả sử trong tập câu có bốn lần xuất hiện ngữ cảnh “thích”, và ba trong số đó tiếp theo là “mèo”. Tính tay: xác suất có điều kiện theo bigram là số lần cặp xuất hiện chia số lần từ trước xuất hiện, nên P(mèo|thích) = 3/4. Không lấy mẫu số là tổng số từ của cả tập, vì ở đây ta đang điều kiện hóa trên “thích”.

**Câu chọn giữa fine-tuning và pre-training.** Giả sử một nhóm đã có mô hình Transformer pre-trained và bộ câu hỏi tiếng Việt chuyên ngành được gán nhãn. Chọn fine-tuning để điều chỉnh mô hình cho tác vụ ấy. Pre-training phù hợp khi cần học nền tảng ngôn ngữ từ dữ liệu lớn; làm lại giai đoạn này không phải lựa chọn trực tiếp khi đã có mô hình nền và dữ liệu nhiệm vụ.

**Câu về tính song song.** RNN truyền trạng thái từ bước trước sang bước sau nên các bước phụ thuộc tuần tự. Transformer có thể tính self-attention trên nhiều vị trí song song trong một lớp, dù các lớp vẫn được xếp nối tiếp. Vì vậy câu “Transformer hoàn toàn không có thứ tự tính toán” là sai; thông tin thứ tự được đưa vào bằng positional encoding.

## 7. Những lỗi thường gặp

- **Pre-training** và **fine-tuning** không cùng mục tiêu: trước là học nền tảng rộng, sau là thích ứng với tác vụ.
- Token ID là chỉ số rời rạc trong từ vựng; embedding là vector số lấy từ bảng nhúng và được mạng biến đổi tiếp.
- Self-attention mô tả quan hệ giữa các vị trí; positional encoding bổ sung dấu hiệu thứ tự vì attention tự thân không biết thứ tự.
- Encoder thường tạo biểu diễn đầu vào; decoder sinh đầu ra. Decoder trong kiến trúc encoder-decoder có masked self-attention và attention lên biểu diễn encoder.
- RNN/LSTM xử lý theo chuỗi; Transformer tận dụng song song trong mỗi lớp nhưng vẫn cần biểu diễn vị trí.
- Word-level dễ gặp từ ngoài từ vựng; character-level làm chuỗi dài; subword cân bằng hai yêu cầu.
- Từ “embedding” có thể chỉ vector tra cứu ban đầu hoặc biểu diễn ngữ cảnh sau các lớp; cần nhìn ngữ cảnh đang nói đến.

## 8. Câu hỏi ôn tập

### Câu 1

Mục tiêu chung của NLP là gì?

A. Giúp máy tính phân tích, hiểu và sinh ngôn ngữ con người  
B. Thay mọi dữ liệu bằng ảnh  
C. Lưu trữ câu mà không xử lý  
D. Chỉ dịch văn bản sang mã nhị phân  

**Đáp án:** A. **Giải thích:** NLP hướng tới xử lý ngôn ngữ tự nhiên. B, C và D không mô tả mục tiêu của lĩnh vực này.

### Câu 2

Hệ thống rule-based thường gặp hạn chế nào khi xử lý ngôn ngữ đa nghĩa và dữ liệu lớn?

A. Không thể dùng bất kỳ quy tắc nào  
B. Luật viết thủ công tốn công và khó bao quát ngữ cảnh phức tạp  
C. Chỉ chạy được trên câu có dấu câu  
D. Luôn cần nhãn cho mọi từ trước khi chạy  

**Đáp án:** B. **Giải thích:** Quy tắc thủ công khó mở rộng và khó xử lý mơ hồ. Các phương án còn lại khẳng định những giới hạn không phải đặc trưng của cách tiếp cận này.

### Câu 3

Một bigram có P(mèo|thích) = 3/4. Nếu từ “thích” xuất hiện bốn lần trong các ngữ cảnh được đếm, có bao nhiêu lần “mèo” đứng sau nó?

A. 1  
B. 4  
C. 3  
D. 7  

**Đáp án:** C. **Giải thích:** Nhân xác suất 3/4 với bốn ngữ cảnh cho ba lần. 1 là phần còn lại; 4 là tổng ngữ cảnh; 7 không suy ra từ tỷ lệ.

### Câu 4

HMM phù hợp nhất với mô tả nào?

A. Một bộ mã hóa ảnh không có chuỗi  
B. Một bảng luật viết tay cho mọi câu có thể có  
C. Một mô hình chỉ lưu vector từ tĩnh  
D. Mô hình chuỗi có trạng thái ẩn, chẳng hạn dùng cho gán từ loại  

**Đáp án:** D. **Giải thích:** HMM mô hình hóa trạng thái ẩn trong chuỗi. A, B, C lần lượt mô tả việc khác hoặc không đầy đủ.

### Câu 5

Naive Bayes và SVM có thể được dùng cho nhiệm vụ nào? (chọn nhiều)

A. Phân loại văn bản  
B. Tạo mã hóa vị trí trong mọi Transformer  
C. Nhận diện thư rác với Naive Bayes  
D. Nhận diện thực thể với SVM  

**Đáp án:** A, C, D. **Giải thích:** Cả phân loại văn bản, phát hiện thư rác bằng Naive Bayes và nhận diện thực thể bằng SVM đều được nêu như ứng dụng. B là thành phần kiến trúc khác.

### Câu 6

Đúng hay sai: RNN và LSTM xử lý chuỗi tuần tự, còn LSTM dùng cổng và ô nhớ để giữ thông tin dài hạn tốt hơn RNN cơ bản.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** LSTM là biến thể RNN có cơ chế cổng và ô nhớ giúp duy trì thông tin lâu hơn; điều đó không có nghĩa mọi phụ thuộc đều được xử lý hoàn hảo.

### Câu 7

Giả sử một nhóm cần chia từ mới thành các mảnh có thể kết hợp, đồng thời muốn tránh chuỗi ký tự quá dài. Nên chọn cách tokenisation nào?

A. Cấp câu, vì mỗi câu trở thành một ID  
B. Cấp từ, vì mọi từ mới đã có sẵn trong từ vựng  
C. Cấp từ phụ, vì nó cân bằng độ chi tiết và tính linh hoạt  
D. Cấp ký tự, vì số token luôn ít hơn cấp từ  

**Đáp án:** C. **Giải thích:** Subword có thể biểu diễn từ hiếm bằng các mảnh. Word-level có vấn đề với từ ngoài từ vựng, còn character-level thường tạo chuỗi dài.

### Câu 8

Trong Transformer, vì sao cần positional encoding?

A. Để thay thế toàn bộ embedding token  
B. Để cung cấp thông tin thứ tự mà self-attention tự thân không biểu diễn  
C. Để biến decoder thành encoder  
D. Để loại bỏ nhu cầu tính attention  

**Đáp án:** B. **Giải thích:** Self-attention kết hợp thông tin giữa vị trí nhưng không tự biết thứ tự ban đầu. Các phương án khác gán cho mã hóa vị trí vai trò không đúng.

### Câu 9

Với các giá trị đầu vào softmax [2, 1, 0], bộ xác suất gần đúng nào đúng theo thứ tự?

A. [0,333; 0,333; 0,333]  
B. [0,245; 0,665; 0,090]  
C. [0,090; 0,245; 0,665]  
D. [0,665; 0,245; 0,090]  

**Đáp án:** D. **Giải thích:** Theo phép tính tay, softmax xấp xỉ [0,665; 0,245; 0,090]. Giá trị đầu vào lớn nhất nhận xác suất lớn nhất; B đảo hai phần tử đầu.

### Câu 10

Đúng hay sai: Multi-head attention chạy nhiều phép chú ý song song và kết hợp chúng để biểu diễn nhiều loại quan hệ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là ý nghĩa của nhiều đầu chú ý. Nó không phải nhiều mô hình ngôn ngữ độc lập được huấn luyện riêng.

### Câu 11

Giả sử một sản phẩm cần dịch câu dài. Vì sao Transformer có thể huấn luyện hiệu quả hơn RNN về xử lý song song?

A. RNN không bao giờ đọc được từ đầu câu  
B. Transformer bỏ qua hoàn toàn quan hệ giữa các từ  
C. RNN phụ thuộc trạng thái tuần tự, còn Transformer có thể tính attention trên nhiều vị trí cùng lúc trong một lớp  
D. Transformer không cần biểu diễn đầu vào  

**Đáp án:** C. **Giải thích:** Tính tuần tự của RNN hạn chế song song theo chiều thời gian. Transformer tính nhiều vị trí song song, nhưng vẫn dùng attention để liên kết ngữ cảnh và cần đầu vào phù hợp.

### Câu 12

Cosine similarity của hai vector (1, 2) và (2, 1) bằng bao nhiêu?

A. 0,8  
B. 1  
C. 0  
D. 0,5  

**Đáp án:** A. **Giải thích:** Tích vô hướng là 1×2 + 2×1 = 4. Mỗi chuẩn vector là √5, nên cosine bằng 4/(√5×√5) = 4/5 = 0,8. Đây là phép tính tay.

### Câu 13

Trong Transformer encoder-decoder, thành phần nào tạo chuỗi đích dựa trên biểu diễn encoder?

A. Tokenizer  
B. Decoder  
C. Bảng tần suất n-gram  
D. Positional encoding  

**Đáp án:** B. **Giải thích:** Decoder tạo đầu ra và có thể chú ý đến biểu diễn encoder. Tokenizer chuẩn bị chuỗi, n-gram là mô hình thống kê, positional encoding thêm thông tin vị trí.

### Câu 14

Nêu ngắn gọn sự khác nhau giữa pre-training và fine-tuning.

**Đáp án:** Pre-training học mẫu ngôn ngữ chung từ dữ liệu lớn, thường chưa gán nhãn. Fine-tuning điều chỉnh mô hình đã học cho một tác vụ cụ thể bằng dữ liệu nhiệm vụ, thường có nhãn.

### Câu 15

Mô tả đường đi từ câu văn đến đầu vào số của Transformer.

**Đáp án:** Tokenizer chia câu thành token rồi ánh xạ token thành ID. Các ID được dùng để lấy embedding; biểu diễn này được đưa qua các lớp của mô hình để tạo đầu ra.

### Câu 16

Nêu vai trò của FFN và layer normalization trong một lớp Transformer.

**Đáp án:** FFN biến đổi biểu diễn độc lập tại từng vị trí sau attention. Layer normalization giúp ổn định biểu diễn và hỗ trợ huấn luyện ổn định.

## 9. Tóm tắt kiến thức

- NLP chuyển từ luật thủ công và thống kê sang học máy, mạng nơ-ron và biểu diễn vector.
- n-gram dựa vào tần suất chuỗi; HMM mô hình hóa trạng thái ẩn; Naive Bayes và SVM dùng cho phân loại.
- RNN xử lý tuần tự; LSTM có cơ chế cổng và ô nhớ để giữ thông tin dài hạn tốt hơn.
- Transformer kết hợp self-attention, mã hóa vị trí, FFN và chuẩn hóa lớp; encoder biểu diễn đầu vào, decoder tạo đầu ra.
- Pre-training học nền tảng ngôn ngữ, fine-tuning thích ứng cho tác vụ và thể hiện học chuyển giao.
- Tokenisation tạo token và ID; embedding ánh xạ ID thành vector để xử lý số học và ngữ cảnh.
- Word-level, character-level và subword-level có các đánh đổi khác nhau về từ hiếm, độ dài chuỗi và tính linh hoạt.

## 10. Bài học tiếp theo

Tiếp theo là [BERT: mô hình chỉ encoder đọc văn bản hai chiều](../02-bert-gpt-t5-va-thuc-hanh-hugging-face/01-bert-mo-hinh-chi-encoder.md), nơi bạn sẽ xem một kiến trúc chỉ encoder dùng biểu diễn ngữ cảnh để xử lý văn bản.
