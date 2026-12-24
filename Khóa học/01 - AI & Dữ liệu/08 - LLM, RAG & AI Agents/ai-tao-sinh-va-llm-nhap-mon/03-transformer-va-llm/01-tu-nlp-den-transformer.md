---
id: "genai--08"
title: "Từ NLP đến Transformer"
description: "Sau bài này bạn giải thích được NLP đã phát triển tới Transformer ra sao, Attention làm gì và khi nào nên nghĩ tới BERT, GPT hay T5."
order: 1
duration: 35
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "nlp", "transformer", "attention"]
objectives:
  - "Liệt kê bốn giai đoạn phát triển của NLP và hạn chế chính thúc đẩy bước chuyển sang giai đoạn sau"
  - "Giải thích cơ chế Attention và vai trò của Encoder, Decoder bằng ví dụ cụ thể"
  - "So sánh BERT, GPT và T5 về kiến trúc, cách học và loại việc phù hợp"
  - "Vận dụng tokenization, embedding và tìm kiếm ngữ nghĩa vào một tình huống nhỏ"
prerequisites:
  - "Bài trước: Ôn tập: Thuật ngữ cốt lõi"
assessment: true
---

# Từ NLP đến Transformer

> [!SUMMARY] Tóm tắt nhanh
> Bài này trả lời câu hỏi: máy tính đã học cách xử lý ngôn ngữ như thế nào, và vì sao Transformer tạo ra bước ngoặt. Đây là nền để hiểu BERT, GPT, T5 và các mô hình ngôn ngữ lớn hiện nay.

## 1. Tổng quan

Ngôn ngữ con người rất khó với máy tính: một từ có nhiều nghĩa, một ý có nhiều cách nói, và nghĩa còn phụ thuộc vào ngữ cảnh. Lĩnh vực giải quyết việc này đã đi từ những luật viết tay đến các mô hình tự học từ lượng dữ liệu rất lớn. Bài này mở đầu phần Transformer và LLM, đi theo đúng con đường đó. Sau đó bạn sẽ xem bên trong Transformer ở mức trực giác và làm quen với ba dòng mô hình tiêu biểu.

## 2. Mục tiêu học tập

- [ ] Liệt kê bốn giai đoạn phát triển của NLP và hạn chế chính thúc đẩy bước chuyển sang giai đoạn sau.
- [ ] Giải thích cơ chế Attention và vai trò của Encoder, Decoder bằng ví dụ cụ thể.
- [ ] So sánh BERT, GPT và T5 về kiến trúc, cách học và loại việc phù hợp.
- [ ] Vận dụng tokenization, embedding và tìm kiếm ngữ nghĩa vào một tình huống nhỏ.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong [Ôn tập: Thuật ngữ cốt lõi](../02-thuat-ngu/03-on-tap-thuat-ngu-cot-loi.md). Hai khái niệm cần nhớ:

- **Embedding**: biểu diễn một từ hoặc đoạn văn thành vector (một dãy số), sao cho các nội dung gần nghĩa thì vector gần nhau.
- **Fine-tuning**: huấn luyện tiếp một mô hình đã học sẵn trên dữ liệu riêng để nó làm tốt một nhiệm vụ cụ thể.

## 4. Thử đoán trước

1. Nếu dịch máy chỉ thay từng từ tiếng Anh bằng một từ tiếng Việt, câu dịch có thể sai ở đâu?
2. Trong câu "Con mèo không trèo lên được cái tủ vì nó quá cao", từ "nó" chỉ cái gì, và bạn dựa vào đâu để biết?
3. Một công cụ tìm kiếm làm sao biết "cách nướng pizza tại nhà" và "công thức làm bánh pizza" đang hỏi gần như cùng một việc?

## 5. Kiến thức cốt lõi

### 5.1. NLP là gì và được dùng ở đâu

**Natural Language Processing** (NLP, xử lý ngôn ngữ tự nhiên) là một lĩnh vực của trí tuệ nhân tạo, giúp máy tính hiểu, phân tích và tạo ra ngôn ngữ con người. NLP có mặt trong chatbot, tìm kiếm thông minh, dịch máy, tổng hợp và tóm tắt văn bản.

| Ví dụ thực tế | Máy phải làm gì |
|---|---|
| Google Dịch | Chuyển văn bản từ ngôn ngữ này sang ngôn ngữ khác |
| Siri, Google Assistant | Hiểu câu lệnh của người dùng và phản hồi tự nhiên |
| Chatbot hỗ trợ khách hàng | Tự động trả lời câu hỏi của khách |

### 5.2. Bốn giai đoạn phát triển của NLP

```mermaid
flowchart LR
    A["Dựa trên quy tắc"] --> B["Thống kê"]
    B --> C["Học máy"]
    C --> D["Học sâu và Transformer"]
```

| Giai đoạn | Cách làm | Ví dụ | Hạn chế chính |
|---|---|---|---|
| Dựa trên quy tắc | Người viết tay luật ngữ pháp để phân tích câu | Hệ dịch máy đời đầu dịch từng từ một, hay sai ngữ cảnh | Cứng nhắc, khó mở rộng vì quá nhiều quy tắc và ngoại lệ |
| Thống kê | Dùng xác suất tính từ dữ liệu thực tế | "apple" hay đi gần "iPhone" thì nhiều khả năng là công ty công nghệ, không phải quả táo | Chủ yếu đếm các từ ở gần nhau, khó nắm quan hệ xa |
| Học máy (**Machine Learning**) | Mô hình tự học từ dữ liệu thay vì theo luật cố định | Naive Bayes và SVM phân loại văn bản | Thường cần con người chọn đặc trưng đầu vào |
| Học sâu và Transformer | Mạng nơ-ron nhiều lớp tự học cách biểu diễn ngôn ngữ | LSTM đọc chuỗi theo thứ tự, Transformer (2017) dùng Attention | Cần nhiều dữ liệu và tài nguyên tính toán |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học xếp LSTM cùng nhóm thuật toán học máy với Naive Bayes và SVM. Chính xác hơn, LSTM là một kiến trúc mạng nơ-ron hồi quy, thuộc học sâu. Nó ra đời và được dùng rộng rãi trước Transformer, nên ranh giới giữa các giai đoạn chỉ mang tính tương đối.

### 5.3. Transformer thay đổi điều gì

**Transformer** là một kiến trúc mô hình AI giúp xử lý chuỗi dữ liệu, như văn bản hay giọng nói, rất hiệu quả. Nó ra đời năm 2017 và dần thay thế các mô hình tuần tự như **RNN** (mạng nơ-ron hồi quy) và **LSTM** (một dạng RNN có khả năng nhớ lâu hơn).

| Tiêu chí | RNN, LSTM | Transformer |
|---|---|---|
| Cách đọc đầu vào | Lần lượt từng từ theo thứ tự | Xét các từ của cả câu cùng lúc |
| Liên hệ giữa hai từ xa nhau | Phải truyền qua mọi bước ở giữa, dễ phai dần | Attention nối trực tiếp hai từ |
| Tính toán song song khi huấn luyện | Khó, vì bước sau chờ bước trước | Thuận lợi hơn nhiều |

Vì không đọc lần lượt, Transformer phải được cho biết từ nào đứng trước, từ nào đứng sau. Thông tin vị trí này được cộng vào biểu diễn của mỗi từ, gọi là **positional encoding** (mã hóa vị trí). Nhờ đó "chó cắn người" và "người cắn chó" không bị coi là giống nhau.

### 5.4. Attention: biết nên chú ý vào đâu

**Attention** (cơ chế chú ý) giúp mô hình tập trung vào những phần quan trọng của đầu vào. Khi xử lý một từ, mô hình chấm điểm mức liên quan của các từ trong câu, rồi trộn thông tin của chúng theo điểm đó.

Lấy câu "Tôi thích ăn táo, nhưng hôm nay tôi mua chuối". "Táo" và "chuối" đều là trái cây nhưng là hai đối tượng khác nhau. Mô hình cần gắn "thích ăn" với "táo", còn "hôm nay" và "mua" với "chuối". Nếu gộp chung, nó có thể trả lời sai rằng hôm nay người nói mua táo.

Ví dụ minh họa tính tay: khi xử lý từ "nó", giả sử mô hình chấm ba từ ứng viên các điểm 2, 1 và 0. Hàm **softmax** đổi điểm thành trọng số dương có tổng bằng 1:

$$w_i = \frac{e^{s_i}}{\sum_j e^{s_j}}$$

Ta có $e^2 \approx 7{,}39$, $e^1 \approx 2{,}72$, $e^0 = 1$, tổng khoảng 11,11. Ba trọng số xấp xỉ 0,67; 0,24 và 0,09. Từ đầu tiên đóng góp nhiều nhất vào cách mô hình hiểu "nó", hai từ còn lại vẫn góp một phần.

### 5.5. Encoder và Decoder

Transformer ban đầu gồm hai khối:

- **Encoder** (bộ mã hóa): đọc đầu vào và tạo ra biểu diễn chứa ngữ cảnh.
- **Decoder** (bộ giải mã): dựa trên ngữ cảnh đó để sinh đầu ra, từng phần một.

```mermaid
flowchart LR
    A["Câu tiếng Anh I love you"] --> B["Encoder hiểu ngữ cảnh"]
    B --> C["Biểu diễn ngữ cảnh"]
    C --> D["Decoder sinh từng từ"]
    D --> E["Câu tiếng Việt Anh yêu em"]
```

Trong ví dụ dịch Anh - Việt, Encoder đọc "I love you", Decoder viết ra "Anh yêu em". Lưu ý rằng tiếng Anh không cho biết ai nói với ai. "Em yêu anh" hay "Mình yêu bạn" cũng có thể đúng, tùy ngữ cảnh đi kèm.

### 5.6. Tiền huấn luyện và tinh chỉnh

- **Pre-training** (tiền huấn luyện): mô hình học từ lượng dữ liệu khổng lồ trước khi được dùng cho tác vụ cụ thể.
- **Fine-tuning** (tinh chỉnh): huấn luyện tiếp trên dữ liệu riêng để làm tốt một nhiệm vụ nhất định.

Có thể hình dung pre-training như nhiều năm học đọc, học viết. Fine-tuning giống khóa đào tạo ngắn khi nhận một công việc mới. Nhờ vậy, bạn không phải dạy mô hình tiếng Việt từ đầu chỉ để phân loại email khiếu nại.

### 5.7. Ba mô hình Transformer phổ biến

| Mô hình | Kiến trúc | Điểm nổi bật | Ứng dụng | Ví dụ |
|---|---|---|---|---|
| **BERT** (Bidirectional Encoder Representations from Transformers) | Chỉ Encoder | Hiểu ngữ cảnh hai chiều, cả bên trái lẫn bên phải | Phân loại văn bản, hiểu truy vấn tìm kiếm Google, chatbot hỗ trợ khách hàng | Nắm ý của truy vấn "địa điểm du lịch ở..." |
| **GPT** (Generative Pre-trained Transformer) | Chỉ Decoder | Chuyên sinh văn bản tự nhiên | Viết nội dung, chatbot như ChatGPT, trợ lý ảo | Viết bài blog, trả lời câu hỏi, tạo kịch bản hội thoại |
| **T5** (Text-to-Text Transfer Transformer) | Encoder và Decoder | Đưa mọi bài toán NLP về dạng nhận văn bản, sinh văn bản | Dịch máy, tóm tắt, sinh câu hỏi | Từ "Nước Mỹ có bao nhiêu bang?" sinh ra "Hoa Kỳ có 50 bang." |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học mô tả BERT đề xuất "Hà Nội, Đà Nẵng, TP.HCM" cho câu tìm kiếm còn thiếu chữ. Google dùng BERT chủ yếu để hiểu ý nghĩa của truy vấn và xếp hạng kết quả phù hợp hơn. Danh sách gợi ý khi đang gõ là một chức năng khác, không nên coi là việc của riêng BERT.

### 5.8. Bốn kỹ thuật bạn sẽ gặp khi dùng Transformer

**Tokenization** (tách token) là tách văn bản thành các đơn vị nhỏ để mô hình xử lý. Ví dụ đơn giản: "I love NLP" thành ["I", "love", "NLP"]. Trong thực tế, bộ tách token thường cắt từ hiếm thành nhiều mảnh nhỏ hơn, nên một token không nhất thiết là một từ. Cách cắt phụ thuộc từng mô hình.

**Embedding** chuyển token thành vector số để máy tính toán được với ý nghĩa. Ví dụ quen thuộc là "king" − "man" + "woman" ≈ "queen". Tính tay với vector đồ chơi hai chiều, chiều thứ nhất là mức "hoàng gia", chiều thứ hai là mức "nam tính":

$$[0{,}9;\ 0{,}9] - [0{,}1;\ 0{,}9] + [0{,}1;\ 0{,}1] = [0{,}9;\ 0{,}1]$$

Kết quả trùng với vector ta đặt cho "queen". Vector thật có rất nhiều chiều, các chiều không có tên rõ ràng, và phép tính chỉ đúng gần đúng.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi "king" + "woman" ≈ "queen". Phép loại suy đúng phải trừ đi "man": "king" − "man" + "woman" ≈ "queen". Phép này vốn nổi tiếng từ các embedding từ kiểu word2vec; trong Transformer, vector của một từ còn thay đổi theo câu chứa nó.

**Masked Language Modeling** (MLM) là che một số token rồi bắt mô hình đoán lại. Với câu "Tôi thích [MASK] vào mùa đông.", một đáp án hợp lý là "trà nóng". Muốn đoán đúng, mô hình phải nhìn cả phần trước và phần sau chỗ trống. Đây là cách BERT được tiền huấn luyện. Trong cài đặt thật, mỗi [MASK] ứng với một token, nên cụm "trà nóng" có thể cần nhiều hơn một chỗ che.

**Semantic search** (tìm kiếm ngữ nghĩa) tìm theo ý nghĩa, không chỉ theo từ khóa. Khi bạn hỏi "Cách làm bánh pizza?", hệ thống trả về bài hướng dẫn làm pizza, kể cả khi bài đó không chứa đúng cụm "bánh pizza". Nó cũng không ưu tiên một bài chỉ nhắc cụm từ này mà chẳng hướng dẫn gì.

## 6. Giải thích chi tiết

### Attention tính trọng số bằng gì

Mỗi token được biến thành ba vector. **Query** (truy vấn) thể hiện token đang tìm thông tin gì. **Key** (khóa) thể hiện mỗi token có thể được tìm thấy theo đặc điểm nào. **Value** (giá trị) là thông tin mà token đó đóng góp. Công thức chuẩn là:

$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$

Đọc từ trong ra ngoài: so Query với từng Key để lấy điểm, chia cho $\sqrt{d_k}$ (với $d_k$ là số chiều của Key) để điểm không quá lớn, đổi thành trọng số bằng softmax, rồi lấy trung bình có trọng số của các Value. Khi các token trong cùng một chuỗi chú ý lẫn nhau, ta gọi là **self-attention**. Mô hình thường chạy nhiều bộ Attention song song (**multi-head attention**) để mỗi bộ có thể bắt một kiểu quan hệ.

Đoạn mã sau làm đúng phép trộn với ba điểm ở ví dụ từ "nó":

```python
import math

scores = [2.0, 1.0, 0.0]
values = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]]

exps = [math.exp(s) for s in scores]
weights = [e / sum(exps) for e in exps]

context = [
    sum(w * v[i] for w, v in zip(weights, values))
    for i in range(2)
]

print([round(w, 2) for w in weights])
print([round(c, 2) for c in context])
```

### Vì sao hướng đọc quan trọng

Encoder cho mỗi token nhìn cả hai phía, rất hợp để hiểu một câu đã có đủ. Decoder sinh văn bản từ trái sang phải, nên khi dự đoán một token, nó chỉ được nhìn các token đứng trước. Cơ chế che phần phía sau gọi là **masked self-attention**. Vì thế GPT học bằng cách đoán token kế tiếp, còn BERT học bằng cách đoán token bị che ở giữa câu.

> [!TIP] Cách chọn nhanh
> Cần gán nhãn hoặc hiểu một văn bản có sẵn thì nghĩ tới họ Encoder như BERT. Cần viết tiếp, trò chuyện thì nghĩ tới họ Decoder như GPT. Cần biến văn bản này thành văn bản khác thì kiến trúc Encoder và Decoder như T5 là lựa chọn tự nhiên. Đây là điểm xuất phát, không phải luật cứng: LLM kiểu GPT ngày nay cũng dịch, tóm tắt và phân loại được.

### Giới hạn cần biết

Attention so từng cặp token, nên chi phí tăng nhanh khi văn bản dài: độ dài gấp đôi thì số cặp gấp khoảng bốn. Mỗi mô hình cũng chỉ nhận một độ dài đầu vào tối đa. Ngoài ra, mô hình học từ dữ liệu nên có thể mang theo sai sót và định kiến có trong dữ liệu đó.

> [!WARNING] Đừng tin ngay
> Câu văn trôi chảy không bảo đảm là đúng. Mô hình T5 hay GPT có thể sinh ra "Hoa Kỳ có 50 bang", nhưng cũng có thể sinh một con số sai với giọng tự tin y như vậy. Thông tin quan trọng phải được đối chiếu với nguồn đáng tin.

> [!NOTE] Dùng với tiếng Việt
> Không phải mọi phiên bản BERT, GPT hay T5 đều xử lý tốt tiếng Việt. Các bản gốc của BERT và T5 được huấn luyện chủ yếu trên tiếng Anh. Khi làm sản phẩm, hãy chọn bản đa ngôn ngữ hoặc bản huấn luyện cho tiếng Việt và thử trên dữ liệu của chính bạn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng đồ bếp muốn làm trợ lý trả lời khách. Một khách nhắn: "Mình muốn tự làm pizza ở nhà thì làm sao?". Kho bài viết có hai bài: bài A hướng dẫn nhào bột và nướng pizza, bài B là chính sách đổi trả lò nướng.

**Bước 1. Tách token.** Câu hỏi được cắt thành các token bằng đúng bộ tách đi kèm mô hình. Lý do: mô hình chỉ hiểu những đơn vị mà nó đã học.

**Bước 2. Nhận diện ý định.** Một mô hình kiểu BERT đã fine-tuning gán nhãn câu này là "hỏi cách làm", không phải "khiếu nại". Lý do: đây là việc hiểu và phân loại một câu đã có đủ.

**Bước 3. Tìm bài phù hợp.** Một mô hình embedding đổi câu hỏi và hai bài viết thành vector. Để dễ tính, giả sử câu hỏi là $q = [3, 4]$, bài A là $[4, 3]$, bài B là $[4, -3]$. Ta đo độ gần bằng **cosine similarity** (độ tương đồng cosin):

$$\cos(q, d) = \frac{q \cdot d}{\lVert q \rVert \, \lVert d \rVert}$$

Cả ba vector đều có độ dài 5. Tính tay: bài A được $(12 + 12) / 25 = 0{,}96$, bài B được $(12 - 12) / 25 = 0$. Chọn bài A. Lý do: hướng của vector câu hỏi gần với bài A hơn hẳn, dù khách không dùng đúng từ ngữ trong tiêu đề bài.

**Bước 4. Viết câu trả lời.** Đưa câu hỏi và nội dung bài A cho một mô hình sinh văn bản kiểu GPT, yêu cầu trả lời ngắn gọn dựa trên bài đó. Lý do: khâu này cần sinh câu tự nhiên, còn tài liệu giúp hạn chế việc mô hình tự bịa.

**Bước 5. Kiểm tra.** Thử với nhiều cách hỏi khác nhau, gồm cả câu viết tắt và câu không dấu, rồi xem bài được chọn và câu trả lời có đúng không. Lý do: một ví dụ chạy tốt chưa nói lên chất lượng của cả hệ thống.

## 8. Thực hành

**Đề bài.** Giả sử bạn tư vấn cho một trung tâm ngoại ngữ.

1. Chọn họ mô hình (BERT, GPT hay T5) làm điểm xuất phát cho ba việc và nêu lý do: (a) phân loại phản hồi học viên thành khen, chê, hỏi; (b) soạn bản nháp thư giới thiệu khóa học mới; (c) rút một biên bản họp dài thành đoạn tóm tắt theo mô hình kiểu văn bản vào, văn bản ra.
2. Tính tay Attention: ba token có giá trị $e^{s}$ lần lượt là 6, 3, 1. Ba vector Value là $[1, 0]$, $[0, 1]$, $[1, 1]$. Tìm trọng số và vector ngữ cảnh.
3. Viết một câu hỏi của học viên mà tìm theo từ khóa dễ bỏ sót, còn tìm theo ngữ nghĩa có thể bắt được.

- [ ] Mỗi lựa chọn mô hình có lý do gắn với đầu vào và đầu ra của công việc.
- [ ] Ba trọng số có tổng bằng 1.
- [ ] Vector ngữ cảnh được tính đủ cả hai chiều.
- [ ] Câu hỏi và tài liệu cần tìm cùng ý nhưng khác từ ngữ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. (a) BERT: cần hiểu câu có sẵn rồi gán nhãn, nên fine-tuning thêm trên phản hồi đã gán nhãn. (b) GPT: cần sinh văn bản tự nhiên từ vài ý gợi ý; người phụ trách vẫn phải duyệt bản nháp. (c) T5: đầu vào là văn bản, đầu ra là văn bản ngắn hơn. Cần chọn bản hỗ trợ tiếng Việt và chú ý giới hạn độ dài đầu vào.
2. Tổng là $6 + 3 + 1 = 10$, nên trọng số là 0,6; 0,3; 0,1. Vector ngữ cảnh là $0{,}6[1, 0] + 0{,}3[0, 1] + 0{,}1[1, 1] = [0{,}7;\ 0{,}4]$.
3. Ví dụ minh họa: học viên hỏi "Em bận đi làm, có lớp nào học buổi tối không?", trong khi tài liệu ghi "Lịch khai giảng ca 18 giờ 30 cho người đi làm". Hai câu dùng từ khác nhau nhưng cùng ý.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Transformer với GPT** — Transformer là kiến trúc; GPT là một họ mô hình xây trên kiến trúc đó, cũng như BERT và T5.
- **Nhầm token với từ** — một từ có thể bị cắt thành nhiều token. Hãy kiểm tra bằng bộ tách token của đúng mô hình đang dùng.
- **Nhầm pre-training với fine-tuning** — pre-training học nền tảng rộng từ dữ liệu rất lớn; fine-tuning điều chỉnh cho một nhiệm vụ bằng dữ liệu riêng.
- **Nhầm tìm kiếm ngữ nghĩa với tìm từ khóa** — tìm từ khóa so chữ trùng nhau; tìm ngữ nghĩa so độ gần của vector biểu diễn ý.

## 10. Giải thích bằng lời của bạn

1. Vì sao hệ thống viết luật bằng tay khó theo kịp ngôn ngữ thật? Hãy lấy một ví dụ tiếng Việt.
2. Giải thích Attention cho một người chưa học lập trình, dùng một câu có đại từ "nó".
3. Encoder và Decoder khác nhau ở điểm nào? BERT, GPT, T5 dùng phần nào?
4. Trong công việc hoặc việc học của bạn, chỗ nào tìm kiếm ngữ nghĩa sẽ giúp ích hơn tìm theo từ khóa?

## 11. Câu hỏi ôn tập

### Câu 1

Hạn chế chính của các hệ thống NLP dựa trên quy tắc là gì?

A. Chúng cần lượng dữ liệu khổng lồ để tự rút ra quy luật ngữ pháp  
B. Chúng khó mở rộng vì ngôn ngữ có quá nhiều quy tắc và ngoại lệ  
C. Chúng chỉ xử lý được giọng nói và không xử lý được văn bản viết  
D. Chúng luôn đọc cả câu cùng lúc nên không phân biệt được thứ tự từ  

**Đáp án:** B. **Giải thích:** Luật viết tay cứng nhắc, mỗi ngoại lệ lại cần thêm luật nên khó mở rộng. A mô tả hướng học từ dữ liệu. C sai vì hệ dựa trên quy tắc đã được dùng cho văn bản. D không phải đặc điểm của cách làm này.

### Câu 2

Khi một mô hình Transformer xử lý từ "nó" trong một câu, cơ chế Attention làm gì?

A. Thay từ "nó" bằng danh từ đứng gần nhất rồi bỏ các từ còn lại  
B. Tra từ "nó" trong bộ luật ngữ pháp viết tay để tìm danh từ tương ứng  
C. Đọc lại câu từ đầu theo từng từ và chỉ giữ thông tin của bước cuối  
D. Chấm mức liên quan của các từ rồi trộn thông tin theo trọng số  

**Đáp án:** D. **Giải thích:** Attention tính trọng số cho các từ và lấy trung bình có trọng số thông tin của chúng. A sai vì không có việc thay thế cứng hay xóa từ. B là cách của hệ dựa trên quy tắc. C gần với cách xử lý tuần tự, không phải Attention.

### Câu 3

Cách ghép mô hình với kiến trúc nào sau đây là đúng?

A. BERT dùng Encoder, GPT dùng Decoder, T5 dùng cả hai  
B. BERT dùng Decoder, GPT dùng Encoder, T5 dùng cả hai khối  
C. BERT dùng cả hai khối, GPT dùng Decoder, T5 dùng Encoder  
D. BERT dùng Encoder, GPT dùng cả hai khối, T5 dùng Decoder  

**Đáp án:** A. **Giải thích:** BERT chỉ có Encoder để hiểu ngữ cảnh hai chiều, GPT chỉ có Decoder để sinh văn bản, T5 có cả hai. B đảo vai trò của BERT và GPT. C và D gán sai số khối cho từng mô hình.

### Câu 4

Những phát biểu nào đúng về Transformer so với RNN và LSTM? (chọn nhiều)

A. Attention cho phép liên hệ trực tiếp hai từ ở cách xa nhau trong câu  
B. Transformer phải đọc xong từ trước thì mới bắt đầu tính được cho từ sau khi huấn luyện  
C. Transformer cần thêm thông tin vị trí để phân biệt thứ tự của các từ  
D. Transformer bảo đảm mọi câu trả lời sinh ra đều đúng với sự thật  

**Đáp án:** A, C. **Giải thích:** Attention nối trực tiếp các vị trí, và mã hóa vị trí cung cấp thông tin thứ tự. B mô tả hạn chế của mô hình tuần tự. D sai vì mô hình vẫn có thể sinh thông tin sai.

### Câu 5

Đúng hay sai: Khi tiền huấn luyện bằng Masked Language Modeling, mô hình chỉ được dùng các từ đứng trước chỗ bị che để đoán.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trong MLM, mô hình dùng ngữ cảnh ở cả bên trái lẫn bên phải chỗ bị che. Chỉ nhìn phía trước là đặc điểm của việc dự đoán token kế tiếp ở mô hình kiểu GPT.

### Câu 6

Giả sử một thư viện muốn độc giả gõ "sách dạy trẻ tiết kiệm tiền" vẫn tìm được cuốn có mô tả "giúp con hiểu cách quản lý chi tiêu". Cách làm nào phù hợp nhất?

A. Lọc các sách có mô tả chứa nguyên văn toàn bộ cụm từ độc giả đã gõ  
B. Sắp xếp sách theo bảng chữ cái rồi trả về những cuốn đứng đầu danh sách  
C. So độ gần giữa embedding của câu hỏi và của từng mô tả sách  
D. Che ngẫu nhiên một từ trong câu hỏi rồi tìm sách có chứa từ bị che  

**Đáp án:** C. **Giải thích:** Embedding cho phép so theo ý nghĩa dù hai câu dùng từ khác nhau. A bỏ sót vì không trùng nguyên văn. B không liên quan đến nội dung câu hỏi. D nhầm kỹ thuật huấn luyện MLM với tìm kiếm.

### Câu 7

Ba token có trọng số Attention lần lượt là 0,5; 0,3 và 0,2. Vector Value tương ứng là [2, 0], [0, 10] và [5, 5]. Vector ngữ cảnh bằng bao nhiêu?

A. [7, 15]  
B. [2, 4]  
C. [1, 3]  
D. [4, 2]  

**Đáp án:** B. **Giải thích:** Chiều thứ nhất là $0{,}5 \times 2 + 0{,}3 \times 0 + 0{,}2 \times 5 = 2$, chiều thứ hai là $0{,}5 \times 0 + 0{,}3 \times 10 + 0{,}2 \times 5 = 4$. A là tổng không nhân trọng số, C thiếu phần đóng góp của token thứ ba, D đảo hai chiều.

### Câu 8

Phân biệt pre-training và fine-tuning, kèm một ví dụ.

**Đáp án:** Pre-training cho mô hình học kiến thức ngôn ngữ chung từ lượng dữ liệu rất lớn, còn fine-tuning huấn luyện tiếp trên dữ liệu riêng để làm tốt một nhiệm vụ, ví dụ tinh chỉnh một mô hình đã tiền huấn luyện bằng các email đã gán nhãn để nhận ra email khiếu nại.

## 12. Tóm tắt kiến thức

- NLP giúp máy tính hiểu, phân tích và tạo ra ngôn ngữ, đã đi qua các giai đoạn quy tắc, thống kê, học máy, rồi học sâu và Transformer.
- Transformer (2017) dùng Attention để xét các từ trong ngữ cảnh chung, thay cho cách đọc tuần tự của RNN và LSTM.
- Encoder hiểu đầu vào, Decoder sinh đầu ra; BERT dùng Encoder, GPT dùng Decoder, T5 dùng cả hai.
- Pre-training tạo nền tảng rộng, fine-tuning chuyên môn hóa cho một nhiệm vụ.
- Tokenization, embedding, MLM và tìm kiếm ngữ nghĩa là các kỹ thuật nền khi làm việc với Transformer.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
2. Nên tự đọc thêm: bài báo "Attention Is All You Need"; bài báo giới thiệu BERT; bài báo giới thiệu T5; các khái niệm self-attention, positional encoding, subword tokenization.

## 14. Bài học tiếp theo

Tiếp theo là [Sức mạnh và giới hạn của LLM](./02-suc-manh-va-gioi-han-cua-llm.md). Khi đã biết Transformer hoạt động ra sao, bạn sẽ dễ hiểu hơn vì sao mô hình ngôn ngữ lớn làm tốt nhiều việc nhưng vẫn mắc lỗi.
