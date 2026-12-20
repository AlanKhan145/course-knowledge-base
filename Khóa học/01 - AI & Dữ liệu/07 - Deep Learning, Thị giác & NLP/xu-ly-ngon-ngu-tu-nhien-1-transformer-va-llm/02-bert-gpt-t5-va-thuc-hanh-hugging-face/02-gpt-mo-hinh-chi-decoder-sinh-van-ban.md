---
id: "nlp-1--08"
title: "GPT: mô hình chỉ decoder dự đoán từ kế tiếp"
description: "Giải thích cách GPT dùng mặt nạ nhân quả và dự đoán token kế tiếp để sinh văn bản, đồng thời phân biệt GPT với BERT."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "gpt", "sinh-van-ban"]
objectives:
  - "Giải thích kiến trúc decoder-only và mặt nạ nhân quả của GPT."
  - "Mô tả tiền huấn luyện bằng dự đoán token kế tiếp và cách sinh văn bản tuần tự."
  - "Tóm tắt các mốc GPT được nêu và kể tên biến thể cùng ứng dụng."
  - "So sánh GPT với BERT theo hướng nhìn ngữ cảnh, mục tiêu và cách dùng."
prerequisites:
  - "BERT: mô hình chỉ encoder đọc văn bản hai chiều"
assessment: true
---

# GPT: mô hình chỉ decoder dự đoán từ kế tiếp
> [!SUMMARY] Tóm tắt nhanh
> GPT chỉ nhìn ngữ cảnh bên trái để dự đoán token kế tiếp. Cách học này vừa tạo mục tiêu tiền huấn luyện đơn giản, vừa cho phép sinh văn bản từng token.

## 1. Tổng quan
GPT là viết tắt của **Generative Pre-trained Transformer** (Transformer sinh đã tiền huấn luyện), được OpenAI phát triển và tập trung vào tạo văn bản. Khác với BERT đọc ngữ cảnh hai chiều, GPT dùng kiến trúc **decoder-only** (chỉ bộ giải mã) và xử lý theo chiều trái sang phải. Bài này nối tiếp phần BERT để làm rõ cơ chế sinh, lịch sử các phiên bản được nêu trong khóa và những giới hạn thực tế. T5 và bảng đối chiếu rộng hơn sẽ được trình bày trong bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích kiến trúc decoder-only và mặt nạ nhân quả của GPT.
- [ ] Mô tả tiền huấn luyện bằng dự đoán token kế tiếp và cách sinh văn bản tuần tự.
- [ ] Tóm tắt các mốc GPT được nêu và kể tên biến thể cùng ứng dụng.
- [ ] So sánh GPT với BERT theo hướng nhìn ngữ cảnh, mục tiêu và cách dùng.

## 3. Kiến thức cần chuẩn bị
Đọc [BERT: mô hình chỉ encoder đọc văn bản hai chiều](./01-bert-mo-hinh-chi-encoder.md). Cần nhớ token là đơn vị văn bản mà tokenizer đưa vào mô hình; một token có thể là từ, phần của từ hoặc dấu câu. Mô hình ngôn ngữ gán xác suất cho token tiếp theo dựa trên ngữ cảnh đã có.

## 4. Thử đoán trước
1. Khi GPT đang xử lý từ thứ ba trong câu, nó có được nhìn từ thứ tư chưa?
2. Nếu mỗi lần mô hình chỉ dự đoán một token, bằng cách nào nó viết được cả đoạn?
3. Mục tiêu dự đoán token kế tiếp phù hợp với GPT hay BERT hơn? Vì sao?

## 5. Kiến thức cốt lõi

### 5.1. Decoder-only và mặt nạ nhân quả
**Causal Language Modeling (CLM)** (mô hình hóa ngôn ngữ nhân quả) huấn luyện mô hình dự đoán token tiếp theo từ các token đứng trước. Với chuỗi “Trời hôm nay”, mô hình học phân bố cho token có thể theo sau, rồi tiếp tục dự đoán dựa trên phần câu đã có.

Để đảm bảo không nhìn thấy tương lai, **causal mask** (mặt nạ nhân quả) chặn mỗi vị trí truy cập các token ở bên phải. Đây là dạng masked self-attention trong decoder của kiến trúc Transformer: token ở vị trí hiện tại chỉ dùng thông tin từ chính nó và phần trước. Nhờ vậy, cách tính lúc huấn luyện phù hợp với tình huống sinh từng bước.

### 5.2. Vòng lặp sinh văn bản
Mô hình tạo phân bố xác suất cho token kế tiếp. Một token được chọn, nối vào chuỗi, rồi mô hình chạy tiếp với chuỗi mới. Cách chọn token cụ thể có thể thay đổi; các tham số sinh như temperature và top_p sẽ được học ở phần LLM sau.

```mermaid
flowchart LR
A["Câu hiện có"] --> B["Dự đoán token kế"]
B --> C["Nối token vào câu"]
C --> D["Lặp với câu mới"]
D --> B
```

### 5.3. Xác suất của cả câu
Quy tắc chuỗi phân rã xác suất câu thành tích xác suất từng token khi biết phần đứng trước: P(tôi thích mèo) = P(tôi) × P(thích | tôi) × P(mèo | tôi thích). Giả sử các xác suất do ta đặt lần lượt là 0,5; 0,4; 0,3. Tính tay: 0,5 × 0,4 = 0,2; 0,2 × 0,3 = 0,06. Vậy xác suất câu trong ví dụ là 0,06. Đây là phép minh họa, không phải kết quả đo của một mô hình thật.

### 5.4. Các mốc phát triển được nêu
| Phiên bản | Năm | Quy mô tham số theo tài liệu khóa học |
|---|---:|---:|
| GPT-1 | 2018 | Khoảng 120 triệu |
| GPT-2 | 2019 | 1,5 tỷ |
| GPT-3 | 2020 | 175 tỷ |
| GPT-3.5 | 2022 | Không nêu trong tài liệu khóa học |
| GPT-4 | 2023 | Không nêu trong tài liệu khóa học |

GPT-2 được ghi nhận sinh văn bản mạch lạc; GPT-3 là bước nhảy lớn về quy mô. GPT-3.5 và GPT-4 được mô tả là LLM thương mại dùng qua API. Không nên suy diễn quy mô tham số của hai phiên bản này từ bảng.

### 5.5. Dữ liệu và ứng dụng
Tiền huấn luyện dùng dữ liệu văn bản như web, sách và bài báo, với quy mô được ghi là hàng tỷ từ. Qua nhiều ví dụ, mô hình học các tiếp nối có xác suất cao trong dữ liệu. Các ứng dụng được nêu gồm sinh văn bản sáng tạo như viết truyện hoặc gợi ý viết, dịch máy, tóm tắt văn bản và hỗ trợ lập trình.

| Khía cạnh | GPT | BERT |
|---|---|---|
| Hướng ngữ cảnh | Trái sang phải | Hai chiều khi mã hóa |
| Mục tiêu tiêu biểu | Dự đoán token kế tiếp | Dự đoán token bị che trong tiền huấn luyện |
| Kiến trúc | Decoder-only | Encoder-only |
| Điểm mạnh điển hình | Sinh tiếp văn bản | Biểu diễn và hiểu ngữ cảnh đầu vào |
| Ví dụ tác vụ | Viết tiếp, tóm tắt, hỗ trợ lập trình | Phân loại, tìm biểu diễn, điền từ bị che |

## 6. Giải thích chi tiết
Mặt nạ nhân quả tạo ra giới hạn thông tin có chủ đích. Nếu vị trí hiện tại được nhìn thấy đáp án tương lai lúc huấn luyện, mô hình có thể “gian lận” thay vì học dự đoán. Khi mặt nạ chặn phía phải, mỗi vị trí phải dựa vào tiền tố giống như lúc sinh thật.

Đặc điểm “suy nghĩ tuần tự” trong tài liệu khóa học nên hiểu là mô hình tạo chuỗi từng bước: token sau phụ thuộc vào chuỗi trước. Điều đó không tự chứng minh mô hình có suy luận đáng tin cậy như con người. Mô hình có thể tạo lời giải trông hợp lý nhưng vẫn sai; cần kiểm tra đầu ra, nhất là trong tác vụ đòi hỏi độ chính xác.

> [!TIP] Nhớ chiều nhìn
> Hãy tưởng tượng che toàn bộ phần bên phải con trỏ. GPT chỉ được dùng phần câu còn nhìn thấy để đoán token kế tiếp.

> [!WARNING] Chi phí tài nguyên
> Mô hình lớn có thể tốn tài nguyên tính toán và bộ nhớ. Quy mô lớn không đảm bảo câu trả lời đúng, và thời gian chạy phụ thuộc mô hình, phần mềm cùng phần cứng.

> [!NOTE] Biến thể
> DistilGPT là biến thể nhẹ hơn được nêu trong tài liệu khóa học; Codex được gắn với việc tạo mã. Tên biến thể không thay đổi nguyên tắc cốt lõi: dự đoán token tiếp theo trong ngữ cảnh trước đó.

GPT linh hoạt vì cùng một cơ chế sinh có thể tiếp tục nhiều dạng văn bản. Tuy nhiên, tác vụ như dịch hay tóm tắt cần được định hướng bằng đầu vào và chỉ dẫn phù hợp. Khả năng sinh nội dung mới đi kèm rủi ro tạo thông tin sai hoặc lệch yêu cầu.

## 7. Ví dụ minh họa
Giả sử người học muốn mô hình tiếp tục câu “Lan mở cuốn sách và”.

1. Tokenizer chia tiền tố thành token; ở đây ta không cần giả định chính xác ranh giới token.
2. Decoder xử lý token từ trái sang phải. Mặt nạ ngăn vị trí cuối nhìn thấy bất kỳ token tương lai nào.
3. Mô hình tính phân bố cho token tiếp theo, chẳng hạn một động từ hoặc cụm từ phù hợp. Đây chỉ là mô tả kiểu đầu ra, không phải kết quả chạy GPT thật.
4. Token được chọn nối vào tiền tố. Mô hình lại tính token kế tiếp từ câu đã mở rộng.
5. Lặp lại cho đến khi đạt điều kiện dừng. Vì mỗi bước phụ thuộc chuỗi trước, một lựa chọn ban đầu có thể ảnh hưởng phần viết tiếp.

Cơ chế này tương tự phép tính xác suất câu ở mục 5.3: xác suất của mỗi phần được điều kiện hóa trên phần đã sinh. Đổi lại, sinh tự hồi quy thường cần thực hiện nhiều bước nối tiếp để tạo chuỗi dài.

## 8. Thực hành
Tự điền bảng so sánh BERT với GPT theo năm tiêu chí dưới đây. Sau đó đối chiếu lời giải.

| Tiêu chí | BERT | GPT |
|---|---|---|
| Kiến trúc |  |  |
| Hướng nhìn ngữ cảnh |  |  |
| Mục tiêu tiền huấn luyện |  |  |
| Đầu ra phù hợp |  |  |
| Giới hạn cần nhớ |  |  |

Checklist:
- [ ] Nêu encoder-only hay decoder-only.
- [ ] Nói rõ hai chiều hay trái sang phải.
- [ ] Phân biệt điền token bị che với dự đoán token kế tiếp.
- [ ] Gắn mỗi mô hình với một kiểu đầu ra phù hợp.
- [ ] Ghi một giới hạn mà không khẳng định mô hình luôn đúng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

| Tiêu chí | BERT | GPT |
|---|---|---|
| Kiến trúc | Encoder-only | Decoder-only |
| Hướng nhìn ngữ cảnh | Hai chiều khi mã hóa | Trái sang phải |
| Mục tiêu tiền huấn luyện | Dự đoán token bị che | Dự đoán token kế tiếp |
| Đầu ra phù hợp | Biểu diễn đầu vào, phân loại hoặc điền từ | Sinh tiếp văn bản |
| Giới hạn cần nhớ | Không sinh tự hồi quy theo mục tiêu nền tảng | Tốn tài nguyên khi lớn và có thể sinh nội dung sai |

</details>

## 9. Những lỗi thường gặp
- **Nhầm decoder-only với “không có attention”** — GPT vẫn dùng self-attention; mặt nạ chỉ giới hạn vị trí được nhìn thấy.
- **Nhầm dự đoán token kế tiếp với dự đoán cả câu một lần** — mô hình lặp qua các bước, mỗi lần mở rộng chuỗi.
- **Nhầm “từng bước” với suy luận luôn đúng** — đó là cách sinh tuần tự, không phải bảo đảm tính đúng đắn.
- **Nhầm số tham số đã biết của mọi phiên bản** — tài liệu khóa học không nêu quy mô GPT-3.5 và GPT-4.

## 10. Giải thích bằng lời của bạn
1. Vì sao GPT cần mặt nạ nhân quả khi huấn luyện?
2. Hãy giải thích vòng lặp sinh token bằng một câu của bạn.
3. Vì sao xác suất câu được tính từ xác suất có điều kiện của từng token?
4. Nêu một điểm khác nhau cốt lõi giữa BERT và GPT.

## 11. Câu hỏi ôn tập

### Câu 1
GPT được phát triển bởi tổ chức nào và tập trung chủ yếu vào việc gì?

A. OpenAI; tạo văn bản  
B. OpenAI; chỉ lưu trữ vector từ  
C. Hugging Face; dịch mọi ngôn ngữ  
D. PyTorch; phân loại hình ảnh  

**Đáp án:** A. **Giải thích:** GPT do OpenAI phát triển và tập trung tạo văn bản; các phương án còn lại gán sai tổ chức hoặc mục tiêu.

### Câu 2
Causal mask trong GPT có tác dụng nào?

A. Cho token hiện tại xem trước toàn bộ câu để tăng ngữ cảnh  
B. Chặn vị trí hiện tại nhìn các token tương lai  
C. Xóa token trước khi đưa câu vào mô hình  
D. Đổi decoder thành encoder hai chiều  

**Đáp án:** B. **Giải thích:** Mặt nạ chặn phía phải để dự đoán chỉ dựa trên tiền tố; các lựa chọn khác mô tả việc không xảy ra.

### Câu 3
Theo các mốc được nêu, phiên bản nào có quy mô 175 tỷ tham số?

A. GPT-1  
B. GPT-2  
C. GPT-3  
D. GPT-4  

**Đáp án:** C. **Giải thích:** GPT-3 (2020) được ghi là 175 tỷ tham số; GPT-1 và GPT-2 có quy mô khác, còn quy mô GPT-4 không được nêu.

### Câu 4
Ứng dụng nào sau đây được nêu cho GPT?

A. Chỉ lập chỉ mục ảnh y tế  
B. Chỉ dự báo thời tiết bằng cảm biến  
C. Chỉ chuẩn hóa dữ liệu bảng tính  
D. Dịch máy, tóm tắt và hỗ trợ lập trình  

**Đáp án:** D. **Giải thích:** Dịch, tóm tắt và hỗ trợ lập trình đều nằm trong nhóm ứng dụng được nêu; các lựa chọn khác không phải trọng tâm ở đây.

### Câu 5
Mục tiêu dự đoán token kế tiếp dựa trên phần trước được gọi là gì? (chọn nhiều)

A. Causal Language Modeling  
B. Mô hình hóa ngôn ngữ nhân quả  
C. Masked language modeling  
D. Dự đoán token tương lai từ tiền tố  

**Đáp án:** A, B, D. **Giải thích:** A và B là tên tiếng Anh và nghĩa tiếng Việt; D diễn đạt đúng nguyên tắc dự đoán. C là mục tiêu khác thường gắn với BERT.

### Câu 6
Đúng hay sai: GPT sinh văn bản bằng cách dự đoán token kế tiếp từ ngữ cảnh bên trái rồi nối token đó vào chuỗi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là vòng lặp sinh tự hồi quy; mô hình mở rộng chuỗi rồi tiếp tục dự đoán.

### Câu 7
Giả sử xác suất ba token lần lượt là P(tôi) = 0,5; P(thích | tôi) = 0,4; P(mèo | tôi thích) = 0,3. Tính xác suất cả chuỗi theo quy tắc chuỗi.

**Đáp án:** 0,06. Nhân các xác suất có điều kiện: 0,5 × 0,4 × 0,3 = 0,06.

### Câu 8
Nêu ngắn gọn hai điểm khác nhau giữa BERT và GPT về hướng nhìn ngữ cảnh và mục tiêu tiền huấn luyện.

**Đáp án:** BERT mã hóa ngữ cảnh hai chiều và thường học dự đoán token bị che. GPT dùng mặt nạ nhân quả để nhìn trái sang phải và học dự đoán token kế tiếp.

## 12. Tóm tắt kiến thức
- GPT là mô hình Transformer decoder-only tập trung tạo văn bản, được OpenAI phát triển.
- Causal mask giới hạn mỗi vị trí ở token hiện tại và phần trước; mục tiêu CLM là dự đoán token kế tiếp.
- Sinh văn bản là vòng lặp dự đoán, nối token rồi tiếp tục.
- Các ứng dụng được nêu gồm sáng tác, dịch, tóm tắt và hỗ trợ lập trình; DistilGPT nhẹ hơn, Codex gắn với tạo mã.
- GPT có thể linh hoạt nhưng tốn tài nguyên; sinh tuần tự không bảo đảm nội dung đúng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Causal Language Modeling; masked self-attention; quy tắc chuỗi xác suất.

## 14. Bài học tiếp theo
Tiếp tục với [T5: khung text-to-text và bảng so sánh BERT, GPT, T5](./03-t5-text-to-text-va-so-sanh-bert-gpt-t5.md) để thấy một khung thống nhất cho nhiều tác vụ và đối chiếu ba họ mô hình.
