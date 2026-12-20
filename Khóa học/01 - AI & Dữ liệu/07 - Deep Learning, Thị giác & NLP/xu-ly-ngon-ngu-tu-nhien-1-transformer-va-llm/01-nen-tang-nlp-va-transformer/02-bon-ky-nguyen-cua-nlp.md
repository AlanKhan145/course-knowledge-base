---
id: "nlp-1--02"
title: "Bốn kỷ nguyên của NLP: luật, thống kê, học máy và embedding"
description: "Giải thích và so sánh bốn cách tiếp cận phát triển NLP, từ luật viết tay đến biểu diễn vector."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "hoc-may", "embeddings"]
objectives:
  - "Giải thích mục tiêu của NLP và đặc điểm bốn kỷ nguyên."
  - "So sánh kỹ thuật, ưu điểm và hạn chế của từng kỷ nguyên."
  - "Tính xác suất bigram từ một kho câu nhỏ và nhận diện độ thưa dữ liệu."
  - "Nêu vai trò của embedding trong các mô hình NLP hiện đại."
prerequisites:
  - "Bản đồ khóa học: từ NLP cổ điển đến mô hình ngôn ngữ lớn"
assessment: true
---

# Bốn kỷ nguyên của NLP: luật, thống kê, học máy và embedding
> [!SUMMARY] Tóm tắt nhanh
> Bài này lần theo bốn cách máy tính xử lý ngôn ngữ: áp dụng luật, học xác suất từ dữ liệu, học đặc trưng bằng mô hình, rồi biểu diễn từ thành vector. Hiểu tiến trình này giúp ta thấy vì sao Transformer có nền tảng từ những ý tưởng trước đó.

## 1. Tổng quan
**Natural Language Processing (NLP, xử lý ngôn ngữ tự nhiên)** nghiên cứu cách giúp máy tính phân tích, hiểu, sinh và phản hồi bằng ngôn ngữ con người. Ngôn ngữ vốn linh hoạt: một từ có thể mang nhiều nghĩa, còn cùng một ý có thể được diễn đạt theo nhiều cách. Các hệ thống NLP vì thế phát triển qua những cách tiếp cận khác nhau, mỗi cách giải quyết một phần hạn chế của cách trước. Bài này đặt bốn kỷ nguyên vào một bức tranh chung, trước khi khóa đi sâu vào kiến trúc Transformer.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu của NLP và đặc điểm bốn kỷ nguyên.
- [ ] So sánh kỹ thuật, ưu điểm và hạn chế của từng kỷ nguyên.
- [ ] Tính xác suất bigram từ một kho câu nhỏ và nhận diện độ thưa dữ liệu.
- [ ] Nêu vai trò của embedding trong NLP hiện đại.

## 3. Kiến thức cần chuẩn bị
Đọc [Bản đồ khóa học: từ NLP cổ điển đến mô hình ngôn ngữ lớn](./01-ban-do-khoa-hoc-tu-nlp-den-llm.md) để biết lộ trình chung. Hai ý cần nhớ: dữ liệu là ví dụ ngôn ngữ dùng để xây dựng hoặc huấn luyện hệ thống; mô hình là cách biểu diễn quy tắc hay mẫu mà máy dùng để đưa ra dự đoán.

## 4. Thử đoán trước
1. Vì sao một bộ luật đúng cho câu này có thể sai khi gặp câu khác chứa cùng một từ?
2. Nếu một cặp từ chưa xuất hiện trong dữ liệu, mô hình đếm tần suất có thể gặp vấn đề gì?
3. Vector từ có thể giúp máy nhận ra điều gì mà danh sách từ đơn thuần khó thể hiện?

## 5. Kiến thức cốt lõi

### 5.1. Bốn cách tiếp cận
**Rule-Based Systems (hệ thống dựa trên luật)** dùng quy tắc do con người viết. **Statistical methods (phương pháp thống kê)** ước lượng mẫu và xác suất từ dữ liệu. Kỷ nguyên **Machine Learning (học máy)** dùng thuật toán để học cách phân loại hoặc dự đoán; mạng nơ-ron dần học biểu diễn trực tiếp từ văn bản. **Embeddings (biểu diễn nhúng)** ánh xạ từ thành vector số trong không gian nhiều chiều.

```mermaid
flowchart LR
 A["Luật viết tay"] --> B["Thống kê từ dữ liệu"]
 B --> C["Học máy và mạng nơ-ron"]
 C --> D["Embedding dạng vector"]
 D --> E["Nền tảng cho NLP hiện đại"]
```

| Kỷ nguyên | Ý tưởng | Kỹ thuật tiêu biểu | Ưu điểm | Hạn chế |
|---|---|---|---|---|
| Luật | Chuyên gia viết quy tắc | Parsing, POS tagging | Rõ ràng với bài toán có cấu trúc | Khó xử lý mơ hồ, tốn công mở rộng |
| Thống kê | Ước lượng mẫu từ dữ liệu | N-gram, mô hình ngôn ngữ xác suất, HMM | Dùng ngữ cảnh thống kê để phân biệt | Dữ liệu thưa, ngữ nghĩa hạn chế |
| Học máy | Thuật toán học từ ví dụ | Naive Bayes, SVM, RNN, LSTM | Thích nghi với dữ liệu; mạng nơ-ron giảm đặc trưng thủ công | Mô hình chuỗi cổ điển khó nắm phụ thuộc dài |
| Embedding | Từ là vector liên tục | Word2Vec, GloVe | Thể hiện gần gũi ngữ nghĩa/ngữ cảnh | Vector từ cơ bản chưa tự giải quyết mọi ngữ cảnh |

### 5.2. Luật: minh bạch nhưng cứng
Quy tắc ngôn ngữ được chuyên gia viết thủ công, hợp với bài toán đơn giản và cấu trúc rõ. **Parsing (phân tích cú pháp)** xác định cấu trúc ngữ pháp và quan hệ giữa từ hoặc cụm từ. **Part-of-speech tagging (gắn thẻ từ loại, POS tagging)** gán nhãn như danh từ, động từ, tính từ cho từng từ.

Giả sử bộ luật gán nghĩa “đường” là con đường mỗi khi thấy từ này. Trong “đường trước nhà đang sửa”, cách hiểu có thể hợp lý; trong “tôi giảm đường trong cà phê”, luật ấy trượt vì “đường” chỉ chất tạo ngọt. Từ đa nghĩa như “bank” trong tiếng Anh cũng cần ngữ cảnh để phân biệt bờ sông với tổ chức tài chính. Liệt kê ngày càng nhiều ngoại lệ làm hệ thống tốn công và kém linh hoạt khi dữ liệu lớn.

### 5.3. Thống kê: học mẫu từ văn bản
Thay vì viết mọi quy tắc, phương pháp thống kê rút mẫu từ ngôn ngữ thực tế. Khi từ có nhiều nghĩa, ngữ cảnh xuất hiện xung quanh có thể làm một cách dùng có xác suất cao hơn cách khác. Dữ liệu mới cũng có thể giúp cập nhật mô hình.

**N-gram** là chuỗi gồm n đơn vị liên tiếp; bigram xét từng cặp từ. Mô hình ngôn ngữ xác suất ước lượng khả năng một từ xuất hiện tiếp theo trong câu. **Hidden Markov Model (HMM, mô hình Markov ẩn)** mô hình hóa trạng thái không quan sát trực tiếp cùng chuỗi quan sát; có thể dùng cho gắn thẻ từ loại (POS) hoặc nhận diện thực thể có tên (NER).

Ví dụ tính tay với kho mini gồm bốn câu: “tôi thích mèo”, “tôi thích chó”, “tôi thích mèo con”, “bạn thích mèo”. Từ “thích” xuất hiện bốn lần. Đếm lần lượt: câu một theo sau là “mèo”, câu hai là “chó”, câu ba là “mèo”, câu bốn là “mèo”. Do đó P(mèo | thích) = 3/4 và P(chó | thích) = 1/4. Nếu cặp “thích chim” chưa xuất hiện, ước lượng đếm trực tiếp cho xác suất bằng 0; đây là vấn đề **data sparsity (độ thưa dữ liệu)**. Mô hình chỉ nhìn tần suất cũng chưa nắm được ý nghĩa sâu như con người.

### 5.4. Học máy và mạng nơ-ron
Các thuật toán học máy mô hình hóa mẫu từ dữ liệu thay vì chỉ dựa vào luật viết tay hay bảng đếm đơn giản. **Naive Bayes** thường dùng phân loại văn bản, lọc thư rác và phân tích cảm xúc. **Support Vector Machine (SVM, máy vector hỗ trợ)** có thể phân loại văn bản và nhận diện thực thể.

Mạng nơ-ron làm giảm nhu cầu thiết kế thủ công những đặc trưng đầu vào; chúng học trực tiếp từ văn bản đã được mã hóa thành dữ liệu. **Recurrent Neural Network (RNN, mạng nơ-ron hồi quy)** xử lý chuỗi theo thứ tự và truyền thông tin từ bước trước sang bước sau. Với chuỗi dài, thông tin cũ có thể yếu dần, khiến mô hình “quên” ngữ cảnh xa.

**Long Short-Term Memory (LSTM, bộ nhớ dài-ngắn hạn)** là một dạng mạng chuỗi có các cổng điều tiết thông tin và ô nhớ giúp duy trì thông tin lâu hơn. LSTM được dùng cho mô hình ngôn ngữ dự đoán từ tiếp theo, sinh câu mạch lạc theo ngữ cảnh và dịch máy, kể cả khi câu dài hơn. Các kỹ thuật này là bước tiến, nhưng cách xử lý tuần tự vẫn có giới hạn riêng; bài về Transformer sẽ trình bày kiến trúc tiếp theo.

### 5.5. Embedding: đưa từ vào không gian vector
Mỗi từ được biểu diễn bằng một vector số liên tục có nhiều chiều. Nếu hai từ thường xuất hiện trong ngữ cảnh giống nhau, vector của chúng có thể nằm gần nhau. Khoảng cách không có nghĩa là hai từ luôn đồng nghĩa, mà cung cấp một tín hiệu hữu ích về quan hệ ngữ cảnh.

**Word2Vec** học vector từ văn bản lớn. **GloVe** kết hợp thông tin tần suất toàn cục và cục bộ để tạo vector từ. Embedding hỗ trợ vector hóa đầu vào cho phân loại văn bản, giúp hệ thống hỏi đáp tận dụng tín hiệu ngữ nghĩa, và góp phần cải thiện biểu diễn trong dịch máy.

Embedding là nền tảng quan trọng của mô hình ngôn ngữ lớn (LLM) và đặt nền móng cho sự ra đời, thành công của Transformer. Ở các hệ thống hiện đại, biểu diễn có thể phụ thuộc ngữ cảnh chứ không chỉ là một vector cố định cho mỗi từ. Bài riêng về tokenisation và embeddings sẽ trình bày cách chuyển văn bản thành token và vector chi tiết hơn.

## 6. Giải thích chi tiết
Bốn kỷ nguyên không phải bốn chiếc hộp hoàn toàn tách biệt. Một hệ thống thực tế có thể dùng quy tắc tiền xử lý, đặc trưng thống kê và mô hình học máy cùng lúc. “Kỷ nguyên” ở đây giúp nhận ra trọng tâm tư duy đã dịch chuyển: từ con người quy định rõ mọi trường hợp sang máy rút mẫu từ dữ liệu và biểu diễn chúng bằng số.

Luật có lợi khi phạm vi hẹp, điều kiện rõ và cần biết vì sao một nhãn được gán. Nhưng ngôn ngữ tự nhiên hiếm khi tuân theo một dấu hiệu đơn lẻ. Thống kê dùng ngữ cảnh để xếp hạng cách diễn giải, song dữ liệu hữu hạn khiến nhiều tổ hợp không được thấy. Dữ liệu thưa không chỉ là thiếu ví dụ; nó khiến ước lượng cho tổ hợp hiếm thiếu ổn định.

> [!TIP] Đọc xác suất
> P(mèo | thích) đọc là xác suất thấy “mèo” sau “thích” trong cách tính đã chọn. Tử số đếm cặp “thích mèo”, mẫu số đếm mọi lần “thích” trong kho.

Mạng nơ-ron giảm việc con người phải tự chọn danh sách đặc trưng, nhưng vẫn cần dữ liệu và cách huấn luyện phù hợp. RNN đọc chuỗi từng bước nên thông tin xa có thể khó giữ. LSTM thêm cổng để điều tiết việc ghi, giữ hoặc quên thông tin; điều này giúp duy trì ngữ cảnh dài tốt hơn, không đồng nghĩa mọi chuỗi dài đều được giải quyết hoàn hảo.

> [!WARNING] Không đồng nhất nghĩa
> Hai vector gần nhau thường gợi ý ngữ cảnh tương tự, không chứng minh hai từ có thể thay thế nhau trong mọi câu. Nghĩa phụ thuộc cách dùng và ngữ cảnh.

Vector hóa là cầu nối giúp thuật toán số học làm việc với ngôn ngữ. Tuy nhiên, embedding đơn giản không tự hiểu câu như con người; nó mã hóa các quan hệ đã học từ dữ liệu. Vì vậy, khi gặp một từ nhiều nghĩa, cần phân biệt biểu diễn tĩnh theo từ với biểu diễn có khả năng đổi theo câu.

## 7. Ví dụ minh họa
Giả sử một nhóm xây bộ phân loại câu phản hồi khách hàng.

1. Với cách dựa trên luật, nhóm đặt quy tắc: nếu câu chứa “tệ” thì gán cảm xúc tiêu cực. Quy tắc dễ kiểm tra, nhưng câu “không tệ” cho thấy dấu hiệu đơn lẻ có thể gây nhầm.
2. Với cách thống kê, nhóm đếm từ/cặp từ trong các câu đã thấy. Ngữ cảnh “không tệ” có thể trở thành mẫu riêng, nhưng tổ hợp hiếm chưa từng gặp vẫn gây độ thưa.
3. Với học máy, Naive Bayes hoặc SVM học cách kết hợp tín hiệu từ dữ liệu gán nhãn để dự đoán lớp. Mạng nơ-ron có thể học biểu diễn thay vì yêu cầu người làm tự liệt kê toàn bộ đặc trưng.
4. Với embedding, những từ xuất hiện trong ngữ cảnh gần nhau được ánh xạ thành vector có quan hệ hình học. Bộ phân loại có thể tận dụng tín hiệu đó khi gặp cách diễn đạt tương tự.

Mỗi bước mở rộng khả năng khái quát hóa, nhưng chất lượng vẫn phụ thuộc dữ liệu, nhiệm vụ và cách biểu diễn. Không có bước nào biến mọi câu thành nghĩa rõ ràng một cách tự động.

## 8. Thực hành
Cho kho ba câu: “mình thích trà”, “mình thích cà phê”, “bạn thích trà”. Hãy tính xác suất bigram của “trà” và “cà phê” sau “thích”, rồi nêu một cặp sau “thích” có xác suất đếm trực tiếp bằng 0.

- [ ] Đếm số lần “thích” xuất hiện.
- [ ] Đếm số lần mỗi từ theo sau “thích”.
- [ ] Chia từng số đếm cho tổng số lần “thích”.
- [ ] Nêu cặp chưa xuất hiện và giải thích kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

“Thích” xuất hiện ba lần. “Trà” theo sau hai lần, nên P(trà | thích) = 2/3. “Cà phê” theo sau một lần, nên P(cà phê | thích) = 1/3. Cặp “thích nước” chưa xuất hiện, do đó xác suất đếm trực tiếp là 0. Đây là giới hạn của ước lượng trên kho nhỏ, không phải kết luận rằng cụm từ ấy bất khả thi trong ngôn ngữ.
</details>

## 9. Những lỗi thường gặp
- **Nhầm parsing với POS tagging** — parsing tìm cấu trúc và quan hệ trong câu; POS tagging gán loại ngữ pháp cho từng từ.
- **Nhầm thống kê với hiểu ngữ nghĩa** — thống kê dùng mẫu đồng xuất hiện và xác suất; nó không tự có hiểu biết sâu như con người.
- **Nhầm RNN với LSTM** — RNN truyền trạng thái theo chuỗi; LSTM bổ sung cổng và ô nhớ để giữ thông tin lâu hơn.
- **Nhầm vector gần nhau với từ đồng nghĩa** — khoảng cách thường phản ánh ngữ cảnh tương tự, không đảm bảo thay thế được trong mọi câu.

## 10. Giải thích bằng lời của bạn
1. NLP giúp máy tính làm được những việc nào với ngôn ngữ?
2. Vì sao luật viết tay khó mở rộng khi gặp từ đa nghĩa và dữ liệu lớn?
3. Hãy giải thích bằng lời của bạn cách tính P(mèo | thích) trong ví dụ bigram.
4. Word2Vec hoặc GloVe đóng vai trò gì trong tiến trình dẫn tới NLP hiện đại?

## 11. Câu hỏi ôn tập
### Câu 1
Mục tiêu khái quát của NLP là gì?

A. Lưu mọi câu thành tệp mà không phân tích nội dung  
B. Giúp máy phân tích, hiểu, sinh và phản hồi ngôn ngữ con người  
C. Chỉ chuyển mọi văn bản thành chữ thường  
D. Thay thế hoàn toàn mọi ngôn ngữ lập trình  

**Đáp án:** B. **Giải thích:** NLP hướng tới xử lý ngôn ngữ; A và C chỉ là thao tác hẹp, D không phải mục tiêu.

### Câu 2
Trong phân tích cú pháp, hệ thống chủ yếu làm gì?

A. Xác định cấu trúc ngữ pháp và quan hệ giữa từ, cụm từ  
B. Đếm riêng số ký tự trong từng từ rồi bỏ qua cấu trúc của câu  
C. Gán một vector cố định cho mỗi dấu câu mà không xét câu  
D. Chọn nhãn cảm xúc chỉ từ một từ xuất hiện bất kỳ  

**Đáp án:** A. **Giải thích:** Parsing phân tích cấu trúc câu; các lựa chọn còn lại mô tả tác vụ khác hoặc không đủ.

### Câu 3
Giả sử một bộ luật luôn hiểu “đường” là con đường. Khi gặp “giảm đường trong cà phê”, hạn chế nào bộc lộ rõ nhất?

A. Hệ thống không thể lưu văn bản tiếng Việt  
B. Tần suất bigram luôn bằng một  
C. Luật cứng khó xử lý từ đa nghĩa theo ngữ cảnh  
D. Mọi vector đều mất thông tin vị trí  

**Đáp án:** C. **Giải thích:** Cùng một từ đổi nghĩa theo ngữ cảnh; luật đơn giản khó bao quát. Các lựa chọn khác không liên quan.

### Câu 4
Với kho “tôi thích mèo”, “tôi thích chó”, “tôi thích mèo con”, “bạn thích mèo”, xác suất bigram đếm trực tiếp nào đúng?

A. P(mèo | thích) = 1/4 và P(chó | thích) = 3/4  
B. P(mèo | thích) = 3/3 và P(chó | thích) = 1/3  
C. P(mèo | thích) = 2/4 và P(chó | thích) = 2/4  
D. P(mèo | thích) = 3/4 và P(chó | thích) = 1/4  

**Đáp án:** D. **Giải thích:** “Thích” xuất hiện bốn lần; sau đó là mèo ba lần, chó một lần. A đảo số đếm, B sai mẫu số, C chia đều không đúng.

### Câu 5
Phát biểu nào đúng về các ứng dụng LSTM được nêu trong NLP? (chọn nhiều)

A. Dự đoán từ kế tiếp trong mô hình ngôn ngữ  
B. Sinh câu mạch lạc theo ngữ cảnh  
C. Dịch máy, kể cả với câu dài  
D. Chỉ dùng để phân tích cú pháp bằng luật viết tay  

**Đáp án:** A, B, C. **Giải thích:** Cả ba đều là ứng dụng được nêu; D mô tả luật, không phải ứng dụng đặc trưng của LSTM.

### Câu 6
Đúng hay sai: HMM có thể mô hình hóa trạng thái ẩn trong chuỗi ngôn ngữ và được dùng cho POS hoặc NER.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** HMM mô hình hóa trạng thái ẩn và có ứng dụng chuỗi như gắn nhãn từ loại, nhận diện thực thể.

### Câu 7
Vì sao embedding hữu ích cho NLP hiện đại?

**Đáp án:** Embedding biểu diễn từ bằng vector liên tục để mô hình số có thể tận dụng quan hệ ngữ cảnh và ngữ nghĩa gần đúng. Word2Vec và GloVe là các kỹ thuật tiêu biểu; embedding góp phần làm nền cho LLM và Transformer.

## 12. Tóm tắt kiến thức
- NLP giúp máy phân tích, hiểu, sinh và phản hồi ngôn ngữ tự nhiên.
- Luật dễ kiểm tra nhưng cứng; parsing và POS tagging giải quyết các mục tiêu khác nhau.
- N-gram, mô hình xác suất và HMM tận dụng mẫu dữ liệu, nhưng chịu độ thưa và giới hạn ngữ nghĩa.
- Naive Bayes, SVM, RNN và LSTM thể hiện các hướng học máy; LSTM dùng cổng và ô nhớ để giữ ngữ cảnh lâu hơn.
- Word2Vec, GloVe biểu diễn từ bằng vector; embedding là nền tảng quan trọng của LLM và Transformer.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tự tra cứu thêm: Parsing, POS tagging, n-gram, Hidden Markov Model, Naive Bayes, Support Vector Machine, RNN, LSTM, Word2Vec, GloVe.

## 14. Bài học tiếp theo
Tiếp tục với [Kiến trúc Transformer: encoder, decoder và cơ chế attention](./03-kien-truc-transformer-encoder-decoder-attention.md) để xem mô hình hiện đại tổ chức việc đọc và kết hợp thông tin trong câu như thế nào.
