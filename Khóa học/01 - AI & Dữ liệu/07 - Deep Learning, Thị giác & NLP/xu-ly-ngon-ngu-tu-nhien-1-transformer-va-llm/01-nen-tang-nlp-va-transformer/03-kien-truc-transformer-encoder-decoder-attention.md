---
id: "nlp-1--03"
title: "Kiến trúc Transformer: encoder, decoder và cơ chế attention"
description: "Giải thích cách encoder, decoder và attention phối hợp để biểu diễn ngữ cảnh và tạo chuỗi đầu ra."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "attention", "encoder-decoder"]
objectives:
  - "Giải thích vai trò của encoder, decoder và attention trong Transformer."
  - "Mô tả các bước của scaled dot-product attention và tính trọng số bằng tay."
  - "So sánh self-attention, multi-head attention và masked self-attention."
  - "Liệt kê chức năng của positional encoding, FFN và layer normalization."
prerequisites:
  - "Bốn kỷ nguyên của NLP: luật, thống kê, học máy và embedding"
assessment: true
---

# Kiến trúc Transformer: encoder, decoder và cơ chế attention

> [!SUMMARY] Tóm tắt nhanh
> Transformer dùng attention để kết nối thông tin giữa các vị trí trong chuỗi, rồi tổ chức các lớp thành encoder, decoder hoặc cả hai. Hiểu cấu trúc này giúp phân biệt cách mô hình đọc đầu vào với cách nó tạo đầu ra.

## 1. Tổng quan

RNN và LSTM xử lý chuỗi theo thứ tự, nên khó song song hóa và có thể khó giữ phụ thuộc dài hạn. Năm 2017, bài báo “Attention is All You Need” giới thiệu Transformer, kiến trúc đặt cơ chế chú ý vào trung tâm. Transformer cho phép các vị trí trong chuỗi trao đổi thông tin trực tiếp hơn và tính toán song song hiệu quả hơn. Bài này nối tiếp nền tảng lịch sử NLP, trước khi khóa đi sâu vào các họ mô hình và cách huấn luyện chúng.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của encoder, decoder và attention trong Transformer.
- [ ] Mô tả các bước của scaled dot-product attention và tính trọng số bằng tay.
- [ ] So sánh self-attention, multi-head attention và masked self-attention.
- [ ] Liệt kê chức năng của positional encoding, FFN và layer normalization.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Bốn kỷ nguyên của NLP: luật, thống kê, học máy và embedding](./02-bon-ky-nguyen-cua-nlp.md). Cần nhớ rằng một mô hình biến đầu vào thành biểu diễn số để xử lý, và rằng chuỗi có thứ tự: đổi vị trí từ có thể đổi nghĩa câu. Trong bài này, “vị trí” là nơi một token xuất hiện trong chuỗi.

## 4. Thử đoán trước

1. Nếu một mô hình nhìn thấy toàn câu cùng lúc, nó biết từ nào đứng trước từ nào bằng cách nào?
2. Khi dịch một câu, phần nào đọc câu gốc và phần nào sinh câu dịch?
3. Vì sao bộ giải mã không được nhìn thấy các từ tương lai khi đang tạo từ hiện tại?

## 5. Kiến thức cốt lõi

### 5.1. Từ xử lý tuần tự đến Transformer

Trong RNN hoặc LSTM, trạng thái của bước sau phụ thuộc vào bước trước. Cách này tự nhiên cho chuỗi, nhưng các bước phải lần lượt được tính; quan hệ xa cũng cần truyền qua nhiều bước. Transformer dùng **self-attention** (tự chú ý) để mỗi vị trí tính mức liên quan với các vị trí khác. Nhờ vậy, nhiều phép tính trên chuỗi có thể được thực hiện song song. Đây là một thay đổi quan trọng cho NLP; tự nó không chứng minh rằng AI tổng quát đã đạt được hay chắc chắn sẽ xuất hiện.

### 5.2. Encoder và decoder

**Encoder** (bộ mã hóa) đọc đầu vào và tạo các biểu diễn ẩn giàu ngữ cảnh. **Decoder** (bộ giải mã) tạo chuỗi đầu ra dựa trên biểu diễn đó. Trong dịch máy, encoder có thể mã hóa câu tiếng Anh, còn decoder lần lượt tạo câu tương ứng bằng tiếng Việt.

```mermaid
flowchart LR
A["Câu đầu vào"] --> B["Encoder: biểu diễn ngữ cảnh"]
B --> C["Decoder: tạo đầu ra"]
C --> D["Câu được sinh"]
```

### 5.3. Attention tính như thế nào?

**Attention** (cơ chế chú ý) giúp mô hình kết hợp thông tin từ các vị trí theo mức liên quan. Với **scaled dot-product attention** (chú ý tích vô hướng có chia tỷ lệ), mô hình lấy tích vô hướng giữa truy vấn và khóa để đo tương thích, chia điểm cho căn bậc hai của kích thước khóa, rồi dùng **softmax** để đổi điểm thành trọng số có tổng bằng 1. Các trọng số này trộn các vector giá trị thành thông tin được chú ý.

Ví dụ tính tay: giả sử điểm thô với ba vị trí là [4, 2, 0], kích thước khóa d_k = 4. Căn bậc hai của 4 bằng 2, nên điểm sau chia tỷ lệ là [2, 1, 0]. Theo tài liệu khóa học, e^2 = 7,389; e^1 = 2,718; e^0 = 1; tổng là 11,107. Softmax xấp xỉ [0,665; 0,245; 0,090]. Đây là trọng số để trộn ba vector giá trị; phép tính cho thấy vị trí đầu có ảnh hưởng lớn nhất trong ví dụ này.

### 5.4. Nhiều đầu chú ý và thứ tự

**Multi-head attention** (chú ý đa đầu) chạy nhiều phép self-attention song song rồi kết hợp kết quả. Các đầu có thể học những kiểu quan hệ khác nhau, chẳng hạn quan hệ cú pháp hoặc ngữ nghĩa; không nên hiểu rằng mỗi đầu luôn có một vai trò cố định do con người gán.

Bản thân self-attention không cung cấp thứ tự từ. **Positional encoding** (mã hóa vị trí) bổ sung thông tin vị trí bằng cách cộng vector vị trí vào biểu diễn đầu vào. Có thể xây dựng vector vị trí theo ý tưởng sin/cos, nhưng điều cốt yếu ở đây là mô hình được báo vị trí của token. RNN/LSTM nhận thứ tự qua quá trình xử lý tuần tự; Transformer cần tín hiệu vị trí riêng.

### 5.5. FFN và chuẩn hóa

Sau attention, **feed-forward network (FFN)** (mạng truyền thẳng) biến đổi biểu diễn ở từng vị trí. Nó hoạt động độc lập tại mỗi vị trí trong lớp đó, nên vẫn có thể tính song song. **Layer normalization** (chuẩn hóa lớp) chuẩn hóa biểu diễn để quá trình huấn luyện ổn định hơn. Đây là kỹ thuật chuẩn hóa cũng được dùng trong các kiến trúc như CNN và RNN; không nên xem nó như bảo đảm tuyệt đối rằng gradient không bao giờ biến mất hay bùng nổ.

| Thành phần | Chức năng | Nằm ở đâu | Vì sao cần |
|---|---|---|---|
| Multi-head attention | Kết hợp thông tin theo nhiều quan hệ | Encoder và decoder | Biểu diễn ngữ cảnh phong phú |
| Positional encoding | Bổ sung tín hiệu thứ tự | Cộng vào biểu diễn đầu vào | Self-attention không tự biết thứ tự |
| FFN | Biến đổi biểu diễn từng vị trí | Sau attention trong lớp | Học phép biến đổi phi tuyến sâu hơn |
| Layer normalization | Chuẩn hóa biểu diễn | Quanh các khối trong lớp | Hỗ trợ ổn định huấn luyện |
| Encoder–decoder attention | Truy cập biểu diễn đầu vào | Decoder | Giúp đầu ra dựa vào nội dung nguồn |

### 5.6. Cấu trúc encoder và decoder

Encoder thường xếp chồng nhiều lớp tương tự nhau. Mỗi lớp gồm multi-head attention, FFN và layer normalization; đầu ra là biểu diễn liên tục có ngữ cảnh.

Trong decoder của Transformer encoder–decoder, **masked self-attention** (tự chú ý có mặt nạ) chặn vị trí tương lai, để dự đoán hiện tại chỉ dựa vào phần đã có. **Encoder–decoder attention** (chú ý encoder–decoder) cho decoder truy cập biểu diễn do encoder tạo. Sau đó, FFN và layer normalization tiếp tục xử lý. Mặt nạ là thiết yếu khi sinh lần lượt: nếu nhìn thấy đáp án tương lai trong lúc huấn luyện, mô hình có thể dựa vào thông tin mà lúc suy luận không có.

## 6. Giải thích chi tiết

Attention thường được mô tả qua ba loại vector: query (truy vấn) nêu thông tin vị trí hiện tại đang cần; key (khóa) giúp đánh giá vị trí khác có phù hợp; value (giá trị) là thông tin được trộn. Tích vô hướng query–key cho điểm tương thích. Chia tỷ lệ giúp điểm không phình quá lớn khi kích thước vector tăng. Nếu điểm quá lớn, softmax dễ dồn gần như toàn bộ xác suất vào một lựa chọn, làm các lựa chọn còn lại ít tác động.

> [!TIP] Đọc trọng số
> Trọng số attention cho biết mức đóng góp tương đối trong phép trộn ở bước đó. Trọng số cao không đồng nghĩa từ ấy luôn quan trọng nhất trong mọi câu hay là lời giải thích đầy đủ cho quyết định của mô hình.

Self-attention tính quan hệ giữa các token trong cùng chuỗi. Với câu “con mèo đuổi con chuột”, mô hình có thể liên hệ “đuổi” với cả “mèo” và “chuột”; token nào nhận trọng số cao còn tùy ngữ cảnh và những gì mô hình đã học. Không có một từ “trung tâm” cố định trong mọi lần tính.

> [!WARNING] Đừng bỏ thứ tự
> Nếu bỏ tín hiệu vị trí, hai chuỗi có cùng tập token nhưng trật tự khác nhau có thể khó được phân biệt đúng. Vì thế, positional encoding là phần bổ sung quan trọng cho kiến trúc dùng attention.

Các mô hình không nhất thiết đều gồm cả encoder lẫn decoder. Kiến trúc encoder phù hợp với việc tạo biểu diễn đầu vào; decoder tự hồi quy dùng mặt nạ để dự đoán token tiếp theo; encoder–decoder thuận tiện cho tác vụ biến đổi một chuỗi thành chuỗi khác. Những biến thể này sẽ được học cụ thể qua BERT, GPT và T5 ở module sau.

## 7. Ví dụ minh họa

Giả sử ta dịch câu “The cat chased the mouse” sang tiếng Việt.

1. Tokenizer chuyển câu đầu vào thành các token; từng token được biểu diễn bằng vector. Bài sau sẽ giải thích tokenizer và embedding chi tiết.
2. Encoder thêm thông tin vị trí, rồi các lớp attention để mỗi token kết hợp thông tin liên quan từ toàn câu. “Chased” có thể liên hệ với tác nhân và đối tượng của hành động.
3. Decoder bắt đầu tạo câu đích. Ở mỗi bước, masked self-attention chỉ nhìn các token tiếng Việt đã sinh; encoder–decoder attention lấy thông tin cần thiết từ câu nguồn.
4. Decoder tiếp tục sinh cho đến khi hoàn thành câu dịch. Cơ chế này cho phép đầu ra dựa vào cả ngữ cảnh trước đó trong câu đích và nội dung câu nguồn.

Ví dụ hỏi đáp: giả sử câu hỏi là “Sarah có thích thời tiết lạnh không?” và ngữ cảnh là “Mùa đông Sarah ở nhà đọc sách.” Encoder mã hóa câu hỏi cùng ngữ cảnh; decoder có thể tạo câu trả lời thận trọng: “Sarah có vẻ không thích lạnh.” Đây là suy luận từ dấu hiệu trong ngữ cảnh, không phải khẳng định trực tiếp về sở thích của Sarah.

## 8. Thực hành

Tự tính softmax cho điểm [3, 1, 0], rồi giải thích vì sao scaled dot-product attention chia điểm cho căn bậc hai của d_k.

- [ ] Tính tổng các số mũ.
- [ ] Chia từng số mũ cho tổng để được xác suất.
- [ ] Nêu tác dụng của phép chia tỷ lệ trước softmax.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Theo các giá trị đã cho: e^3 = 20,086; e^1 = 2,718; e^0 = 1; tổng = 23,804. Chia lần lượt cho tổng được [0,844; 0,114; 0,042] (làm tròn ba chữ số). Chia điểm cho căn bậc hai của d_k giúp điểm không quá lớn khi kích thước vector tăng; nếu không, softmax có thể gần one-hot, khiến một vị trí lấn át các vị trí khác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm attention với việc chọn một từ trung tâm** — attention tạo trọng số giữa nhiều cặp vị trí; mức liên quan thay đổi theo ngữ cảnh.
- **Nhầm self-attention với encoder–decoder attention** — loại đầu tiên liên hệ token trong cùng chuỗi; loại sau cho decoder truy cập biểu diễn của encoder.
- **Nhầm song song hóa với sinh đầu ra đồng thời** — nhiều vị trí đầu vào có thể được xử lý song song, nhưng sinh tự hồi quy vẫn cần các bước đầu ra trước đó.
- **Nhầm layer normalization là cách chữa chắc chắn mọi vấn đề gradient** — nó hỗ trợ ổn định huấn luyện, không bảo đảm loại bỏ mọi vấn đề.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích encoder và decoder bằng ví dụ dịch một câu.
2. Hãy mô tả ba bước từ điểm tương thích đến trọng số attention.
3. Hãy nêu lý do Transformer cần thông tin vị trí.
4. Hãy giải thích masked self-attention ngăn việc nhìn trước như thế nào.

## 11. Câu hỏi ôn tập

### Câu 1

Điểm đổi mới chính của Transformer so với cách xử lý tuần tự kiểu RNN/LSTM là gì?

A. Dùng self-attention để kết nối vị trí và hỗ trợ tính toán song song.  
B. Loại bỏ hoàn toàn biểu diễn số của từ trong mô hình.  
C. Bắt buộc xử lý mỗi câu qua nhiều mạng CNN.  
D. Chỉ lưu từ cuối cùng của chuỗi làm ngữ cảnh.  

**Đáp án:** A. **Giải thích:** Self-attention cho phép các vị trí trao đổi thông tin trực tiếp hơn và hỗ trợ tính song song; các lựa chọn khác mô tả sai kiến trúc.

### Câu 2

Trong một hệ dịch máy dùng encoder–decoder, vai trò nào được ghép đúng?

A. Encoder sinh câu đích, decoder chỉ lưu token đầu vào.  
B. Encoder biểu diễn câu nguồn, decoder tạo câu đích dựa trên biểu diễn đó.  
C. Cả hai chỉ chuẩn hóa vị trí mà không xử lý nội dung.  
D. Decoder chỉ đọc câu nguồn theo thứ tự ngược.  

**Đáp án:** B. **Giải thích:** Encoder mã hóa đầu vào; decoder tạo đầu ra và có thể truy cập biểu diễn encoder.

### Câu 3

Với scaled dot-product attention, thứ tự thao tác nào đúng?

A. Softmax, lấy tích vô hướng, rồi cộng vector vị trí.  
B. Chia vector giá trị, áp dụng FFN, rồi lấy softmax.  
C. Lấy tích vô hướng query–key, chia tỷ lệ, rồi softmax thành trọng số.  
D. Chuẩn hóa lớp, đảo chuỗi, rồi chọn token đầu.  

**Đáp án:** C. **Giải thích:** Điểm tương thích query–key được chia cho căn bậc hai của d_k trước softmax.

### Câu 4

Vì sao Transformer cần positional encoding?

A. Để thay thế hoàn toàn self-attention bằng xử lý tuần tự.  
B. Để đảm bảo decoder luôn dự đoán chính xác token kế tiếp.  
C. Để giảm số token trong văn bản đầu vào.  
D. Để cung cấp thông tin thứ tự mà self-attention không tự thể hiện.  

**Đáp án:** D. **Giải thích:** Positional encoding bổ sung tín hiệu vị trí vào biểu diễn đầu vào.

### Câu 5

Những nhận định nào đúng về các khối trong Transformer? (chọn nhiều)

A. FFN biến đổi biểu diễn độc lập tại từng vị trí.  
B. Masked self-attention chặn decoder nhìn các token tương lai.  
C. Encoder–decoder attention cho decoder dùng biểu diễn encoder.  
D. Layer normalization đảm bảo gradient không bao giờ biến mất.  

**Đáp án:** A, B, C. **Giải thích:** A, B và C mô tả đúng chức năng; layer normalization hỗ trợ ổn định nhưng không bảo đảm loại bỏ mọi vấn đề gradient.

### Câu 6

Đúng hay sai: Self-attention luôn coi một từ cụ thể là trung tâm của mọi câu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trọng số phụ thuộc câu, ngữ cảnh và những gì mô hình đã học; không có từ trung tâm cố định.

### Câu 7

Giả sử một lớp attention có điểm thô [4, 2, 0] và d_k = 4. Sau khi chia tỷ lệ, điểm là [2, 1, 0], với softmax xấp xỉ [0,665; 0,245; 0,090]. Các xác suất này được dùng làm gì?

**Đáp án:** Chúng là trọng số để trộn ba vector giá trị; vị trí đầu đóng góp nhiều nhất trong phép trộn này.

### Câu 8

Nêu ngắn gọn vì sao decoder cần masked self-attention khi sinh chuỗi từng token.

**Đáp án:** Mặt nạ ngăn decoder dùng token tương lai chưa được sinh. Nhờ đó, dự đoán tại mỗi bước chỉ dựa trên phần đầu ra đã có và phù hợp với quá trình sinh thực tế.

## 12. Tóm tắt kiến thức

- Transformer được giới thiệu năm 2017 trong bài báo “Attention is All You Need”; self-attention giúp xử lý quan hệ giữa các vị trí và hỗ trợ song song.
- Encoder tạo biểu diễn ngữ cảnh; decoder tạo đầu ra, có thể dựa vào biểu diễn encoder.
- Scaled dot-product attention lấy tích vô hướng, chia tỷ lệ rồi áp dụng softmax để tạo trọng số trộn value.
- Multi-head attention kết hợp nhiều phép chú ý; positional encoding bổ sung thứ tự.
- FFN biến đổi từng vị trí; layer normalization hỗ trợ ổn định huấn luyện.
- Decoder encoder–decoder dùng masked self-attention và encoder–decoder attention; Transformer ứng dụng trong dịch máy, tóm tắt, hỏi đáp và sinh văn bản.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Attention is All You Need; self-attention; scaled dot-product attention; positional encoding; layer normalization.

## 14. Bài học tiếp theo

Tiếp tục với [Pre-training và fine-tuning: hai giai đoạn huấn luyện Transformer](./04-pre-training-va-fine-tuning.md) để tìm hiểu cách các mô hình có được năng lực ban đầu rồi thích nghi với tác vụ cụ thể.
