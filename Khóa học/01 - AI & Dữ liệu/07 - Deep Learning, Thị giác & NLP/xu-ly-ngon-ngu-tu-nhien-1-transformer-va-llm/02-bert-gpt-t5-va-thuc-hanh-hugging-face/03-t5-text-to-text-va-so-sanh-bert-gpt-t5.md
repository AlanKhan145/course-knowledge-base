---
id: "nlp-1--09"
title: "T5: khung text-to-text và bảng so sánh BERT, GPT, T5"
description: "Giải thích cách T5 biến nhiều tác vụ NLP thành văn bản vào và văn bản ra, rồi so sánh cách chọn T5, BERT hoặc GPT."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "t5", "text-to-text"]
objectives:
  - "Giải thích khung text-to-text, kiến trúc encoder–decoder và tiền tố tác vụ của T5."
  - "Mô tả span corruption và vai trò của C4 trong tiền huấn luyện T5."
  - "So sánh BERT, GPT và T5 theo kiến trúc, chiều xử lý, mục tiêu, huấn luyện và ứng dụng."
  - "Chọn họ mô hình hợp lý cho một số yêu cầu xử lý văn bản."
prerequisites:
  - "GPT: mô hình chỉ decoder dự đoán từ kế tiếp"
assessment: true
---

# T5: khung text-to-text và bảng so sánh BERT, GPT, T5
> [!SUMMARY] Tóm tắt nhanh
> T5 biểu diễn nhiều tác vụ NLP theo cùng một khuôn: nhận văn bản, tạo văn bản. Nắm được khuôn này và điểm khác nhau giữa BERT, GPT, T5 giúp bạn chọn mô hình phù hợp với đầu ra cần tạo.

## 1. Tổng quan
BERT, GPT và T5 đều dựa trên Transformer nhưng tổ chức luồng thông tin và mục tiêu huấn luyện khác nhau. T5 do Google giới thiệu năm 2019, đưa các tác vụ về dạng văn bản vào và văn bản ra. Ý tưởng này dùng encoder để đọc ngữ cảnh đầu vào và decoder để sinh đầu ra, gần với sự kết hợp giữa khả năng đọc của BERT và khả năng sinh của GPT. Bài này nối tiếp phần GPT, rồi đặt ba họ mô hình cạnh nhau trước khi chuyển sang thực hành Hugging Face.

## 2. Mục tiêu học tập
- [ ] Giải thích khung text-to-text, encoder–decoder và tiền tố tác vụ của T5.
- [ ] Mô tả span corruption và dữ liệu C4 ở mức khái quát.
- [ ] So sánh BERT, GPT và T5 qua kiến trúc, chiều xử lý, mục tiêu, cách huấn luyện và ứng dụng.
- [ ] Chọn một họ mô hình phù hợp cho từng yêu cầu xử lý văn bản và nêu lý do.

## 3. Kiến thức cần chuẩn bị
Đọc trước [GPT: mô hình chỉ decoder dự đoán từ kế tiếp](./02-gpt-mo-hinh-chi-decoder-sinh-van-ban.md). Hai ý cần nhớ: encoder tạo biểu diễn từ ngữ cảnh đầu vào; decoder sinh token tiếp theo dựa trên những gì nó đã đọc và đã sinh. BERT chủ yếu tạo biểu diễn để hiểu văn bản, còn GPT thường được dùng để tiếp tục hoặc tạo văn bản.

## 4. Thử đoán trước
1. Nếu cùng một mô hình cần dịch và tóm tắt, điều gì giúp phân biệt hai yêu cầu?
2. Vì sao T5 cần cả encoder lẫn decoder?
3. Mô hình nào trong ba họ hợp với tác vụ phân loại câu hơn cả khi đầu ra chỉ là một nhãn?

## 5. Kiến thức cốt lõi

### 5.1. Từ nhiều tác vụ về một khuôn
**Text-to-text** (văn bản sang văn bản) là cách định dạng tác vụ sao cho đầu vào và đầu ra đều là chuỗi văn bản. Dịch máy nhận câu nguồn và tạo câu đích; tóm tắt nhận văn bản dài và tạo đoạn tóm tắt; hỏi đáp nhận ngữ cảnh cùng câu hỏi và tạo câu trả lời. Với T5, cùng một mô hình có thể học nhiều yêu cầu, thường nhờ một **task prefix** (tiền tố tác vụ) ở đầu văn bản.

Ví dụ tiền tố `translate English to French: Hello` diễn tả yêu cầu dịch từ tiếng Anh sang tiếng Pháp. Đầu ra mong muốn là `Bonjour`. Tiền tố cho mô hình biết cần thực hiện loại biến đổi nào; nó không tự đảm bảo bản dịch đúng nếu dữ liệu và mô hình không đủ tốt.

### 5.2. Encoder đọc, decoder tạo
**Encoder–decoder** (mã hóa–giải mã) của T5 là kiến trúc Transformer đầy đủ gồm hai phần. Encoder đọc đầu vào trong ngữ cảnh hai chiều để tạo biểu diễn. Decoder dùng biểu diễn đó để sinh đầu ra tự hồi quy, tức tạo lần lượt token kế tiếp. Nhờ vậy, mô hình vừa tiếp nhận một chuỗi có thể dài vừa tạo một chuỗi mới theo yêu cầu.

```mermaid
flowchart LR
A["Văn bản"] --> B["BERT encoder"] --> C["Biểu diễn"]
D["Ngữ cảnh"] --> E["GPT decoder"] --> F["Token kế"]
G["Văn bản có tiền tố"] --> H["T5 encoder"] --> I["T5 decoder"] --> J["Văn bản"]
```

### 5.3. Tiền huấn luyện bằng span corruption
**Span corruption** (làm hỏng một đoạn văn bản có chủ đích) là mục tiêu tiền huấn luyện của T5: che một hay nhiều đoạn gồm các từ liên tiếp, rồi yêu cầu mô hình sinh lại phần bị thiếu. Cách này tập cho mô hình dùng ngữ cảnh để khôi phục đoạn văn, thay vì chỉ đoán một token bị che riêng lẻ.

Ví dụ minh họa: câu “Mèo nằm yên bên cửa sổ buổi sáng.” có thể được trình bày thành “Mèo nằm [đoạn bị che] cửa sổ buổi sáng.” và mục tiêu cần sinh là “yên bên”. Ký hiệu trong ngoặc vuông chỉ là minh họa, không phải định dạng token thật của T5. Tài liệu khóa học nêu dữ liệu tiền huấn luyện C4 (Colossal Cleaned Crawled Corpus), gồm hàng tỷ từ.

### 5.4. Bảng so sánh ba họ

| Đặc điểm | BERT | GPT | T5 |
|---|---|---|---|
| Kiến trúc | Chỉ encoder | Chỉ decoder | Encoder–decoder |
| Chiều xử lý | Hai chiều | Một chiều, trái sang phải | Encoder đọc hai chiều; decoder sinh tự hồi quy |
| Mục tiêu chính | Hiểu văn bản | Sinh văn bản | Văn bản sang văn bản, nhiều tác vụ |
| Nhiệm vụ huấn luyện | MLM + NSP | Causal LM | Span corruption theo khuôn text-to-text |
| Ứng dụng điển hình | Phân loại, QA | Viết truyện, dịch, tóm tắt | Dịch, QA, tóm tắt, sinh từ khóa |
| Khi nào chọn | Cần biểu diễn/nhãn hoặc trích xuất từ đầu vào | Cần sinh tiếp văn bản tự hồi quy | Cần chuyển đầu vào thành đầu ra văn bản theo tác vụ |

Trong bảng, MLM là dự đoán token bị che; NSP là dự đoán quan hệ câu kế tiếp; Causal LM dự đoán token tiếp theo theo thứ tự. Đây là các mô tả khái quát về mục tiêu đã nêu trong khóa.

## 6. Giải thích chi tiết
Khung text-to-text làm cho nhiều tác vụ dùng chung một dạng mục tiêu: mô hình nhận chuỗi và học tạo chuỗi đích. Khi chuyển sang tác vụ mới, ta có thể nêu nhiệm vụ bằng tiền tố và tinh chỉnh mô hình trên các cặp đầu vào–đầu ra tương ứng. Điều này tạo một khung thống nhất, thuận tiện khi một mô hình cần xử lý nhiều loại biến đổi văn bản.

> [!TIP] Nhìn vào đầu ra
> Hãy bắt đầu bằng câu hỏi “đầu ra cần là gì?”. Một nhãn ngắn có thể phù hợp với mô hình hiểu văn bản như BERT; một đoạn văn bản mới thường hợp với GPT hoặc T5; yêu cầu vừa đọc đầu vào vừa biến đổi thành chuỗi đích là trường hợp tự nhiên của T5.

T5 kết hợp encoder đọc ngữ cảnh và decoder sinh văn bản. Điều đó không có nghĩa mọi tác vụ đều cần T5 hoặc T5 luôn tốt hơn hai họ kia. Lựa chọn còn phụ thuộc dữ liệu huấn luyện, định dạng đầu ra và mục tiêu đánh giá. GPT cũng có thể dịch hoặc tóm tắt khi được hướng dẫn; BERT có thể làm QA trích xuất hoặc phân loại. Bảng so sánh nêu xu hướng điển hình, không phải ranh giới tuyệt đối.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Cụm “T5 kết hợp hai chiều + tự hồi quy” cần hiểu theo từng phần: encoder đọc đầu vào hai chiều, còn decoder sinh đầu ra tự hồi quy từng bước.

C4 là dữ liệu dùng trong tiền huấn luyện T5, không phải tên của một kiến trúc. Span corruption cũng không đồng nghĩa với việc mô hình chỉ điền một từ. Mục tiêu có thể là khôi phục đoạn gồm nhiều từ liên tiếp. Các ứng dụng được nêu gồm dịch máy, tóm tắt, trả lời câu hỏi (QA), sinh từ khóa và chuyển đổi định dạng văn bản.

> [!WARNING] Đừng đồng nhất
> Cùng có thể tạo câu trả lời không có nghĩa các họ có cùng luồng xử lý. BERT thường tạo biểu diễn để dự đoán nhãn hoặc vị trí; GPT tạo tiếp token; T5 mã hóa đầu vào rồi giải mã một chuỗi đầu ra.

## 7. Ví dụ minh họa
Giả sử một hệ thống nhận yêu cầu “Tóm tắt phản hồi khách hàng trong một câu”. Ta có thể triển khai ý tưởng T5 theo các bước:

1. Đặt tiền tố nêu tác vụ tóm tắt trước phần văn bản cần xử lý. Lý do: mô hình cần biết loại biến đổi được yêu cầu.
2. Đưa toàn bộ văn bản phản hồi vào encoder. Encoder đọc các chi tiết trong ngữ cảnh, chẳng hạn lời khen và vấn đề được nhắc đến.
3. Cho decoder sinh bản tóm tắt theo thứ tự token. Đầu ra là văn bản mới, nên đây là bài toán text-to-text.
4. Đọc lại bản tóm tắt để kiểm tra xem có giữ ý chính không. T5 có thể tạo câu trôi chảy nhưng vẫn cần đánh giá chất lượng nội dung.

Nếu nhiệm vụ chỉ là gán nhãn “tích cực” hay “tiêu cực”, BERT là lựa chọn tự nhiên hơn khi có đầu phân loại phù hợp. Nếu yêu cầu là viết một đoạn truyện tiếp nối lời nhắc, GPT là lựa chọn tự nhiên theo mục tiêu sinh tự hồi quy.

## 8. Thực hành
Với mỗi yêu cầu dưới đây, chọn họ mô hình hợp lý nhất trong BERT, GPT, T5 và ghi một lý do. Có thể có nhiều lựa chọn chấp nhận được nếu giải thích được định dạng đầu ra và cách mô hình được tinh chỉnh.

- [ ] Tóm tắt một phản hồi dài thành hai câu.
- [ ] Phân loại cảm xúc của một nhận xét thành nhãn tích cực hoặc tiêu cực.
- [ ] Viết tiếp một truyện từ đoạn mở đầu.
- [ ] Trả lời câu hỏi bằng cách trích một đoạn có sẵn trong văn bản.
- [ ] Chuyển một câu hỏi ngôn ngữ tự nhiên thành câu lệnh SQL.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Tóm tắt: T5 phù hợp vì biến văn bản đầu vào thành bản tóm tắt dạng văn bản; GPT cũng có thể làm được khi được hướng dẫn.
- Phân loại cảm xúc: BERT phù hợp vì đầu ra là nhãn và tác vụ cần hiểu câu; T5 cũng có thể sinh tên nhãn.
- Viết truyện: GPT phù hợp vì cần sinh tiếp văn bản tự hồi quy; T5 cũng có thể tạo văn bản nếu được tinh chỉnh.
- QA trích xuất: BERT phù hợp khi cần xác định đoạn trả lời trong ngữ cảnh; T5 phù hợp nếu đầu ra là câu trả lời được sinh.
- Chuyển câu hỏi thành SQL: T5 là lựa chọn tự nhiên vì đầu vào và đầu ra đều là chuỗi; GPT cũng có thể được tinh chỉnh để sinh câu lệnh.

</details>

## 9. Những lỗi thường gặp
- **Nhầm kiến trúc với mục tiêu** — encoder–decoder mô tả cấu trúc; text-to-text mô tả khuôn đầu vào và đầu ra.
- **Nhầm “hai chiều” của T5 với toàn bộ mô hình** — encoder đọc hai chiều, decoder vẫn sinh tự hồi quy.
- **Nhầm span corruption với che một từ** — mục tiêu có thể khôi phục cả đoạn gồm nhiều từ liên tiếp.
- **Nhầm ứng dụng điển hình với giới hạn cứng** — BERT, GPT và T5 có vùng phù hợp khác nhau nhưng có thể được tinh chỉnh cho các tác vụ chồng lấn.

## 10. Giải thích bằng lời của bạn
1. Tự giải thích text-to-text bằng một ví dụ đầu vào và đầu ra.
2. Nêu vai trò riêng của encoder và decoder trong T5.
3. Mô tả span corruption khác việc che một token đơn lẻ ra sao.
4. Chọn một yêu cầu thực tế và giải thích vì sao chọn BERT, GPT hoặc T5.

## 11. Câu hỏi ôn tập

### Câu 1
T5 được Google giới thiệu năm nào?

A. 2019  
B. 2017  
C. 2021  
D. 2015  

**Đáp án:** A. **Giải thích:** T5 được giới thiệu năm 2019. Các năm còn lại không khớp thông tin của khóa.

### Câu 2
Đặc điểm nào mô tả đúng kiến trúc T5?

A. Chỉ encoder, chỉ đọc biểu diễn đầu vào hai chiều.  
B. Chỉ decoder, sinh token kế tiếp từ trái sang phải.  
C. Encoder đọc đầu vào rồi decoder sinh đầu ra tự hồi quy.  
D. Hai bộ phân loại độc lập, mỗi bộ xử lý một nửa câu.  

**Đáp án:** C. **Giải thích:** T5 dùng kiến trúc encoder–decoder. A mô tả gần với BERT, B gần với GPT, còn D không phải kiến trúc T5.

### Câu 3
Dữ liệu nào được nêu cho tiền huấn luyện T5?

A. C4, một kho câu hỏi và câu trả lời ngắn.  
B. C4, Colossal Cleaned Crawled Corpus gồm hàng tỷ từ.  
C. C4, một bộ nhãn cảm xúc cân bằng.  
D. C4, tập câu dịch Anh–Pháp do người học tự tạo.  

**Đáp án:** B. **Giải thích:** C4 là Colossal Cleaned Crawled Corpus; tài liệu khóa học mô tả quy mô là hàng tỷ từ. Những mô tả khác không đúng với dữ liệu được nêu.

### Câu 4
Mục tiêu span corruption trong tiền huấn luyện T5 là gì?

A. Xóa toàn bộ đầu vào rồi yêu cầu mô hình phân loại chủ đề.  
B. Đảo thứ tự câu và chỉ dự đoán nhãn của đoạn văn.  
C. Che một đoạn nhiều từ rồi sinh lại phần bị thiếu.  
D. Thay mọi từ bằng nhãn từ loại để mô hình dịch ngược.  

**Đáp án:** C. **Giải thích:** T5 học sinh lại các đoạn bị che, có thể gồm nhiều từ liên tiếp. Các lựa chọn khác mô tả mục tiêu khác.

### Câu 5
(chọn nhiều) Những ứng dụng nào được nêu là phù hợp với khung T5?

A. Dịch máy.  
B. Tóm tắt văn bản.  
C. Trả lời câu hỏi.  
D. Sinh từ khóa hoặc chuyển đổi định dạng văn bản.  

**Đáp án:** A, B, C, D. **Giải thích:** Cả bốn ứng dụng đều nằm trong nhóm tác vụ được nêu cho T5.

### Câu 6
Đúng hay sai: Trong T5, encoder đọc đầu vào hai chiều còn decoder sinh đầu ra tự hồi quy.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là cách diễn giải chính xác luồng xử lý của hai phần trong T5.

### Câu 7
Vì sao tiền tố tác vụ hữu ích trong khung text-to-text của T5?

**Đáp án:** Tiền tố cho mô hình biết cần thực hiện loại biến đổi nào, chẳng hạn dịch từ tiếng Anh sang tiếng Pháp. Nhờ đó, cùng một khuôn văn bản vào và văn bản ra có thể biểu diễn nhiều tác vụ.

## 12. Tóm tắt kiến thức
- T5 được Google giới thiệu năm 2019 và biểu diễn tác vụ NLP dưới dạng văn bản vào, văn bản ra.
- Encoder đọc ngữ cảnh đầu vào; decoder sinh chuỗi đầu ra tự hồi quy.
- Tiền tố tác vụ mô tả yêu cầu như dịch; ví dụ tiếng Anh sang tiếng Pháp cho đầu ra “Bonjour”.
- T5 tiền huấn luyện trên C4, dữ liệu được mô tả là hàng tỷ từ, với mục tiêu span corruption khôi phục đoạn bị che.
- BERT thiên về hiểu văn bản, GPT thiên về sinh tự hồi quy, T5 thống nhất nhiều tác vụ chuyển đổi văn bản.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên nên tự tra cứu thêm: T5, C4, span corruption, encoder–decoder, Hugging Face Transformers.

## 14. Bài học tiếp theo
Tiếp tục với [Khối xây dựng và tokenizer của BERT trong Hugging Face](./04-khoi-xay-dung-va-tokenizer-cua-bert.md) để thấy cách một họ mô hình được biểu diễn và sử dụng qua thư viện thực hành.
