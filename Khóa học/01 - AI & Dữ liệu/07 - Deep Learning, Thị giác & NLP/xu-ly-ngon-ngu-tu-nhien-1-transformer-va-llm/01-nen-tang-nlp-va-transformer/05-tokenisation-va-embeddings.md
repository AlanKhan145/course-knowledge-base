---
id: "nlp-1--05"
title: "Tokenisation và embeddings: từ văn bản đến vector"
description: "Giải thích cách Transformer chuyển văn bản thành token, ID và vector, đồng thời phân biệt embedding ban đầu với biểu diễn theo ngữ cảnh."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "tokenisation", "embeddings"]
objectives:
  - "Giải thích vai trò của tokenisation trong quy trình xử lý văn bản của Transformer."
  - "So sánh mã hóa cấp từ, cấp ký tự và cấp từ phụ theo ưu điểm và giới hạn."
  - "Phân biệt vector tra cứu ban đầu với biểu diễn token theo ngữ cảnh."
  - "Vận dụng phép cosine đơn giản để diễn giải độ tương đồng giữa hai vector."
prerequisites:
  - "Pre-training và fine-tuning: hai giai đoạn huấn luyện Transformer"
assessment: true
---

# Tokenisation và embeddings: từ văn bản đến vector

> [!SUMMARY] Tóm tắt nhanh
> Bài này theo dấu hành trình từ câu chữ qua token và ID đến vector mà Transformer xử lý. Hiểu từng bước giúp bạn đọc đầu vào mô hình, lý giải từ lạ và hiểu vì sao cùng một từ có thể mang biểu diễn khác nhau theo ngữ cảnh.

## 1. Tổng quan

Transformer không nhận trực tiếp câu chữ như con người đọc; văn bản phải được chuyển thành các đơn vị và số trước khi đi vào mạng nơ-ron. Bài trước, [Pre-training và fine-tuning: hai giai đoạn huấn luyện Transformer](./04-pre-training-va-fine-tuning.md), giới thiệu cách huấn luyện mô hình; bài này tập trung vào biểu diễn đầu vào. Ta sẽ phân biệt cách chia từ, ký tự và từ phụ, rồi theo dõi ID được tra thành vector như thế nào. Điểm cần nhớ là vector tra cứu ban đầu không tự thay đổi theo câu, nhưng các lớp Transformer tạo ra biểu diễn chịu ảnh hưởng của ngữ cảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tokenisation trong quy trình xử lý văn bản của Transformer.
- [ ] So sánh mã hóa cấp từ, cấp ký tự và cấp từ phụ theo ưu điểm và giới hạn.
- [ ] Phân biệt vector tra cứu ban đầu với biểu diễn token theo ngữ cảnh.
- [ ] Vận dụng phép cosine đơn giản để diễn giải độ tương đồng giữa hai vector.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ mô hình Transformer được huấn luyện trên dữ liệu và có các lớp biến đổi. Mỗi mô hình có một từ vựng gồm các đơn vị mà tokenizer có thể ánh xạ thành ID. **Token** (mã thông báo) là một đơn vị trong chuỗi sau khi chia; nó có thể là cả từ, một phần từ, ký tự hoặc dấu câu.

## 4. Thử đoán trước

1. Nếu tokenizer chỉ biết các từ đã có trong từ vựng, chuyện gì xảy ra với một từ mới?
2. Hai lần xuất hiện của cùng một từ có nhất thiết có vector cuối giống hệt nhau không?
3. Vì sao biểu diễn từng ký tự có thể xử lý từ mới nhưng làm chuỗi dài hơn?

## 5. Kiến thức cốt lõi

### 5.1. Tokenisation biến văn bản thành đầu vào có cấu trúc

**Tokenisation** (mã hóa thành token) là bước chuẩn bị văn bản thô thành dạng mà mô hình có thể xử lý. Nó chia câu thành token, rồi gán cho mỗi token một **ID token** (chỉ số token) trong từ vựng. Quá trình này nối văn bản đầu vào với các lớp biến đổi của mô hình, giúp mô hình phân tích cấu trúc và diễn giải các mẫu ngôn ngữ bằng phép tính.

### 5.2. Ba cách chia phổ biến

| Cách mã hóa | Đơn vị được mã hóa | Ưu điểm | Giới hạn |
|---|---|---|---|
| Cấp từ (**word-level**, cấp từ) | Mỗi từ là một đơn vị riêng | Đơn giản, chuỗi thường gọn | Từ hiếm hoặc chưa có trong từ vựng khó biểu diễn |
| Cấp ký tự (**character-level**, cấp ký tự) | Từng ký tự, gồm dấu cách và dấu câu | Có thể ghép từ mới từ ký tự đã biết | Chuỗi dài, tính toán tốn kém hơn |
| Cấp từ phụ (**subword-level**, cấp từ phụ) | Các mảnh nhỏ hơn từ | Cân bằng độ chi tiết và khả năng xử lý từ mới | Cách tách cụ thể phụ thuộc tokenizer và từ vựng |

Mã hóa từ phụ phổ biến trong các mô hình như BERT và GPT. Nó giúp xử lý từ hiếm, từ mới và cụm từ linh hoạt hơn cách cấp từ thuần túy, trong khi tránh chuỗi ký tự quá dài. **Ví dụ minh họa:** giả sử từ lạ “mâyhóa” được tách thành “mây” và “hóa”. Đây chỉ là ví dụ tưởng tượng, không khẳng định tokenizer thực tế nào sẽ tách như vậy.

### 5.3. Từ token đến vector rồi thành đầu ra

**Embedding** (nhúng) là biểu diễn số của token dưới dạng vector nhiều chiều. Một bảng tra cứu nhúng lưu vector ban đầu ứng với mỗi ID. Transformer nhận các vector này, biến đổi chúng qua mạng nơ-ron để tạo biểu diễn giàu thông tin hơn, rồi sinh đầu ra. Khi cần văn bản, bộ giải mã ánh xạ đầu ra về token và ghép lại thành chuỗi.

```mermaid
flowchart LR
A["Văn bản"] --> B["Token"]
B --> C["ID trong từ vựng"]
C --> D["Vector embedding ban đầu"]
D --> E["Các lớp Transformer"]
E --> F["Đầu ra và giải mã"]
```

### 5.4. Embedding hỗ trợ biểu diễn ngữ nghĩa

Trong huấn luyện, mô hình học vector cho các ID trong bảng tra cứu. Vector nhiều chiều có thể mã hóa các mẫu cú pháp và ngữ nghĩa; các chiều không nhất thiết tương ứng trực tiếp với nhãn dễ gọi tên. Sau các lớp Transformer, biểu diễn mỗi token còn được cập nhật dựa trên những token xung quanh. Nhờ đó, một biểu diễn có thể phản ánh nghĩa phù hợp với câu cụ thể.

Biểu diễn vector là thứ có thể tính toán: ta có thể đo độ tương đồng giữa các vector. Ý tưởng này được dùng trong **vector database** (cơ sở dữ liệu vector), **semantic search** (tìm kiếm ngữ nghĩa) và **semantic cache** (bộ nhớ đệm ngữ nghĩa), nơi hệ thống so khớp nội dung theo gần gũi về nghĩa thay vì chỉ trùng nguyên văn.

## 6. Giải thích chi tiết

### 6.1. ID tĩnh, biểu diễn theo ngữ cảnh

ID token là nhãn tra cứu ổn định trong từ vựng của tokenizer. Với cùng một ID, bảng embedding đầu vào trả về cùng vector ban đầu ở mọi câu. Sau đó, các lớp Transformer kết hợp thông tin quanh token để tạo **biểu diễn theo ngữ cảnh**. Vì vậy cần phân biệt vector đầu vào của bảng tra cứu với vector ở tầng sâu hơn: cái đầu giống nhau theo ID, cái sau có thể khác theo câu.

Hai câu minh họa trong tài liệu khóa học là “She rose from the garden.” và “The sun rose in the morning.” Từ “rose” có cùng ID token trong tokenizer dùng chung, nhưng biểu diễn của nó sau các lớp Transformer có thể khác vì ngữ cảnh câu khác nhau. Trong câu đầu, từ này có thể được hiểu như một danh từ chỉ hoa; câu sau gợi cách dùng liên quan đến mặt trời mọc. Vector embedding thường có hàng trăm chiều, cho phép biểu diễn các quan hệ phức tạp hơn một con số đơn lẻ.

> [!NOTE] Phân biệt hai tầng
> Cùng ID luôn tra được cùng vector ban đầu trong một bảng embedding cố định. Tính phụ thuộc ngữ cảnh xuất hiện ở biểu diễn sau khi token đi qua các lớp Transformer.

### 6.2. Độ tương đồng bằng cosine

Một cách so sánh vector là **cosine similarity** (độ tương đồng cosine): tích vô hướng của hai vector chia cho tích độ dài của chúng. Kết quả gần 1 thường biểu thị hai hướng gần nhau; giá trị thấp hơn biểu thị hướng khác biệt hơn. Với vector (1, 2) và (2, 1), tích vô hướng là 4, độ dài mỗi vector là căn 5, nên cosine = 4/5 = 0,8. Khoảng cách cosine tương ứng là 1 − 0,8 = 0,2. Đây là ví dụ tính toán, không phải điểm đo của một mô hình ngôn ngữ.

Với vector (1, 0) và (1, 1), cosine = 1/căn 2 ≈ 0,707. Vector cùng hướng có cosine cao; nhưng khi dùng embedding thực tế, độ tương đồng còn phụ thuộc cách mô hình được huấn luyện và cách tạo vector câu. Không nên coi cosine là phán quyết tuyệt đối về nghĩa.

> [!TIP] Đọc phép đo
> Hãy hình dung cosine đo góc giữa hai mũi tên. Độ dài riêng của vector ít chi phối phép đo hơn hướng của chúng, nên cosine hữu ích khi muốn so sánh hướng biểu diễn.

> [!WARNING] Đừng đồng nhất
> Hai từ giống chữ không luôn có cùng nghĩa trong mọi câu; ngược lại, hai cách diễn đạt khác chữ có thể gần nghĩa. So khớp chuỗi và so khớp vector trả lời hai câu hỏi khác nhau.

### 6.3. Quy trình đầy đủ

Có thể tóm tắt thành ba chặng: câu được chia thành token rồi chuyển thành ID tĩnh; ID được tra thành vector ban đầu và qua mô hình để thành biểu diễn theo ngữ cảnh; mô hình tạo đầu ra và bộ giải mã chuyển đầu ra thành văn bản có nghĩa. Tokenisation giúp đầu vào số hóa, còn embedding tạo cầu nối giữa đơn vị rời rạc và phép tính liên tục. Cả hai hỗ trợ mô hình làm việc với từ hiếm, từ mới, cụm từ và nhiều miền dữ liệu, trong giới hạn của từ vựng và cách huấn luyện.

## 7. Ví dụ minh họa

Giả sử bạn đưa vào mô hình câu “She rose from the garden.” và muốn hiểu từng bước.

1. Tokenizer chia câu thành các token. Ranh giới chính xác tùy tokenizer; có thể gồm từ và dấu câu.
2. Mỗi token ánh xạ sang một ID trong từ vựng. ID là mã số, chưa phải ý nghĩa tự thân.
3. Mỗi ID tra một vector ban đầu trong bảng nhúng. Nếu token “rose” lặp lại ở câu khác với cùng tokenizer và mô hình, ID của nó tra cùng vector ban đầu.
4. Các lớp Transformer kết hợp vector “rose” với các token lân cận. Biểu diễn sau lớp có thể nắm bắt cách dùng trong câu nói về khu vườn.
5. Mô hình tạo đầu ra; bước giải mã chuyển các ID đầu ra thành token rồi thành văn bản.

Nếu biểu diễn câu thành vector và so với một câu khác, cosine có thể hỗ trợ tìm câu gần nghĩa. Chẳng hạn, tính tay với (1, 2) và (2, 1) cho cosine 0,8, khoảng cách cosine 0,2. Đây chỉ minh họa phép toán; vector thực tế do mô hình tạo có nhiều chiều.

## 8. Thực hành

Tính độ tương đồng cosine giữa hai vector (3, 4) và (4, 3), rồi giải thích kết quả gợi ý gì nếu đây là hai embedding câu.

- [ ] Tính tích vô hướng.
- [ ] Tính độ dài từng vector.
- [ ] Tính cosine và diễn giải gần nghĩa trong giới hạn của phép đo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tích vô hướng là 3×4 + 4×3 = 24. Độ dài mỗi vector là căn(3² + 4²) = 5, nên cosine = 24/(5×5) = 24/25 = 0,96. Hai vector có hướng khá gần nhau; nếu là embedding câu được tạo phù hợp, điều đó có thể gợi ý nội dung gần nghĩa. Cosine cao không tự chứng minh hai câu đồng nghĩa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm token với từ** — một token có thể là từ, mảnh từ, ký tự hoặc dấu câu.
- **Nhầm ID với embedding** — ID là chỉ số rời rạc; embedding là vector được tra từ ID.
- **Nhầm vector tra cứu với biểu diễn ngữ cảnh** — cùng ID cho cùng vector ban đầu, còn các lớp Transformer cập nhật biểu diễn theo câu.
- **Nhầm cosine cao với đồng nghĩa chắc chắn** — cosine đo độ gần theo không gian vector, không thay thế việc kiểm tra ngữ cảnh.

## 10. Giải thích bằng lời của bạn

1. Vì sao tokenisation là cầu nối giữa văn bản và các lớp Transformer?
2. Cách cấp từ phụ cân bằng điều gì so với cấp từ và cấp ký tự?
3. Vì sao cùng ID “rose” có thể có biểu diễn sau Transformer khác nhau?
4. Một cosine cao cho biết điều gì, và không tự khẳng định điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Tokenisation có vai trò nào trong quy trình xử lý của Transformer?

A. Chuyển văn bản thành token và ID để mô hình nhận đầu vào số  
B. Dùng cosine để xếp hạng câu sau khi mô hình sinh xong mọi kết quả  
C. Thay thế toàn bộ các lớp biến đổi bằng một bảng tra cứu nghĩa cố định cho từng câu  
D. Tự quyết định nội dung đầu ra mà không cần mô hình xử lý các vector  

**Đáp án:** A. **Giải thích:** Tokenisation chia văn bản và ánh xạ đơn vị sang ID. Các lựa chọn khác gán cho nó chức năng của bước so sánh, hoặc phóng đại vai trò của bảng tra cứu.

### Câu 2

Đặc điểm nào đúng với mã hóa cấp ký tự?

A. Mỗi từ nguyên vẹn là một đơn vị và từ mới luôn có ID riêng  
B. Có thể biểu diễn từ mới từ các ký tự đã biết, nhưng chuỗi có thể dài  
C. Luôn rút gọn câu thành ít token hơn mã hóa cấp từ  
D. Chia mọi từ theo cùng một ranh giới từ phụ được xác định sẵn  

**Đáp án:** B. **Giải thích:** Cấp ký tự có khả năng ghép từ mới nhưng thường làm chuỗi dài hơn. Các phương án còn lại mô tả sai đơn vị hoặc đưa ra khẳng định tuyệt đối.

### Câu 3

Điều gì xảy ra khi hai lần xuất hiện của cùng một ID đi vào cùng bảng embedding đầu vào?

A. Chúng luôn nhận hai vector ban đầu khác nhau vì ở hai câu khác nhau  
B. Tokenizer thay ID bằng nghĩa của câu trước đó  
C. Chúng tra cùng vector ban đầu, còn biểu diễn sau Transformer có thể khác theo ngữ cảnh  
D. Cả hai bị loại khỏi đầu vào nếu câu có từ lặp lại  

**Đáp án:** C. **Giải thích:** Bảng tra cứu gắn một vector ban đầu với ID. Các lớp Transformer mới tạo khác biệt theo ngữ cảnh; những lựa chọn khác nhầm hai giai đoạn.

### Câu 4

Mã hóa cấp từ phụ (chọn nhiều): lựa chọn nào mô tả đúng?

A. Chia từ thành các đơn vị nhỏ hơn từ  
B. Có thể cân bằng độ chi tiết với tính linh hoạt khi gặp từ hiếm  
C. Mỗi ký tự, kể cả dấu cách, luôn là một token riêng  
D. Được dùng trong các mô hình như BERT và GPT  

**Đáp án:** A, B, D. **Giải thích:** Từ phụ chia từ thành mảnh nhỏ, thường cân bằng khả năng biểu diễn và linh hoạt; BERT và GPT dùng kiểu tiếp cận này. C mô tả cấp ký tự.

### Câu 5

Đúng hay sai: Cùng một từ “rose” luôn có embedding ban đầu khác nhau mỗi khi xuất hiện trong câu khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cùng ID trong cùng bảng tra cứu cho cùng vector ban đầu. Biểu diễn sau các lớp Transformer mới có thể khác theo ngữ cảnh.

### Câu 6

Cosine similarity giữa hai vector (1, 2) và (2, 1) là bao nhiêu?

A. 0,2  
B. 1  
C. 0,5  
D. 0,8  

**Đáp án:** D. **Giải thích:** Tích vô hướng là 4, mỗi độ dài là căn 5, nên cosine bằng 4/5 = 0,8. Giá trị 0,2 là khoảng cách cosine; các giá trị còn lại không theo phép tính này.

### Câu 7

Một hệ thống muốn tìm đoạn văn gần nghĩa với truy vấn dù không trùng nguyên văn. Ứng dụng nào phù hợp với biểu diễn vector?

A. Semantic search, vì có thể so độ gần giữa các vector  
B. Mã hóa cấp ký tự, vì nó tự xếp hạng nghĩa của mọi câu  
C. Giải mã văn bản, vì nó đảm bảo các câu đồng nghĩa  
D. Bảng ID, vì ID lớn hơn luôn biểu thị câu có nghĩa gần hơn  

**Đáp án:** A. **Giải thích:** Semantic search dùng biểu diễn vector để tìm nội dung gần nghĩa. Các lựa chọn khác gán chức năng tìm kiếm cho bước mã hóa, giải mã hoặc giá trị ID.

### Câu 8

Giải thích ngắn gọn vì sao cùng một ID token có thể có cùng vector embedding ban đầu nhưng biểu diễn khác nhau sau khi đi qua Transformer.

**Đáp án:** Cùng ID được tra thành cùng vector ban đầu trong bảng embedding. Sau đó, các lớp Transformer kết hợp thông tin từ những token xung quanh, nên biểu diễn cuối của token có thể khác giữa các ngữ cảnh.
## 12. Tóm tắt kiến thức

- Tokenisation chia văn bản thành token và ánh xạ token sang ID trong từ vựng.
- Cấp từ đơn giản nhưng khó với từ hiếm; cấp ký tự linh hoạt nhưng tạo chuỗi dài; cấp từ phụ cân bằng hai mặt.
- ID tra được vector embedding ban đầu trong bảng nhúng.
- Cùng ID cho cùng vector đầu vào, nhưng biểu diễn sau Transformer thay đổi theo ngữ cảnh.
- Vector hỗ trợ tính độ tương đồng và các ứng dụng như cơ sở dữ liệu vector, tìm kiếm ngữ nghĩa, bộ nhớ đệm ngữ nghĩa.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên thư viện hoặc khái niệm nên tự tra cứu thêm: Hugging Face Transformers, Sentence Transformers, cosine similarity, subword tokenisation.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./06-on-tap-module-1.md) để củng cố thuật ngữ và kiểm tra khả năng phân biệt các bước biểu diễn đầu vào.
