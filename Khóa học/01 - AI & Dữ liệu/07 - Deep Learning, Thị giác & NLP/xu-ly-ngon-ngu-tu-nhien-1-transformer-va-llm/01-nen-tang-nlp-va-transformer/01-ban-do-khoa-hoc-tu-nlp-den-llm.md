---
id: "nlp-1--01"
title: "Bản đồ khóa học: từ NLP cổ điển đến mô hình ngôn ngữ lớn"
description: "Mô tả được lộ trình từ nền tảng NLP đến Transformer, LLM và các hướng huấn luyện thực hành."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "huan-luyen-mo-hinh"]
objectives:
  - "Liệt kê tám chặng học từ nền tảng NLP đến mở rộng huấn luyện LLM."
  - "So sánh vai trò khái quát của BERT, GPT và T5 trong lộ trình."
  - "Giải thích mối liên hệ giữa tokenization, embedding, pre-training và fine-tuning."
  - "Vận dụng bản đồ khóa học để chọn các chặng ưu tiên cho một mục tiêu thực tế."
prerequisites:
  - "Khuyến nghị biết Python cơ bản và khái niệm học máy sơ lược (mô hình, huấn luyện, hàm mất mát)"
assessment: true
---

# Bản đồ khóa học: từ NLP cổ điển đến mô hình ngôn ngữ lớn

> [!SUMMARY] Tóm tắt nhanh
> Khóa học đi từ cách máy xử lý ngôn ngữ đến cách xây dựng, sử dụng và huấn luyện mô hình Transformer cùng mô hình ngôn ngữ lớn. Bản đồ này giúp bạn biết mỗi chặng trả lời câu hỏi gì và liên kết ra sao.

## 1. Tổng quan

Xử lý ngôn ngữ tự nhiên (NLP) giúp máy tính làm việc với văn bản và ngôn ngữ con người. Khóa học tập trung vào kiến thức thực tế để hiểu NLP và ứng dụng Transformer trong dự án hoặc công việc. Hành trình bắt đầu từ các ý niệm nền tảng, chuyển sang kiến trúc mô hình, rồi đến LLM và cách huấn luyện chúng trong điều kiện tài nguyên hữu hạn hoặc phân tán. Bài này là bản đồ; từng chặng sẽ được giải thích kỹ ở các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Liệt kê tám chặng học từ nền tảng NLP đến mở rộng huấn luyện LLM.
- [ ] So sánh vai trò khái quát của BERT, GPT và T5 trong lộ trình.
- [ ] Giải thích mối liên hệ giữa tokenization, embedding, pre-training và fine-tuning.
- [ ] Vận dụng bản đồ khóa học để chọn các chặng ưu tiên cho một mục tiêu thực tế.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết Python cơ bản và một ít về học máy, chẳng hạn mô hình nhận đầu vào, được huấn luyện bằng dữ liệu và tối ưu hàm mất mát. Bài vẫn giải thích đủ để bạn học độc lập.

Hai điều cần nhớ: văn bản có thể được biểu diễn thành các đơn vị số để máy xử lý; huấn luyện là quá trình điều chỉnh tham số mô hình dựa trên dữ liệu và mục tiêu học.

## 4. Thử đoán trước

1. Vì sao một hệ thống cần chuyển văn bản thành số trước khi xử lý?
2. BERT, GPT và T5 có thể khác nhau ở cách tổ chức thành phần nào?
3. Nếu chỉ muốn tìm tài liệu theo ý nghĩa câu hỏi, chặng thực hành nào có vẻ liên quan nhất?

## 5. Kiến thức cốt lõi

### 5.1. Tám chặng tạo thành một hành trình

Khóa có hai phần lớn: nền tảng **Transformer** (kiến trúc mô hình xử lý chuỗi) và **LLM** (mô hình ngôn ngữ lớn). Phần đầu xây nền để hiểu cách mô hình biểu diễn và xử lý ngôn ngữ. Phần sau mở rộng sang sử dụng và huấn luyện mô hình lớn.

```mermaid
flowchart TD
A["Các kỷ nguyên NLP"] --> B["Transformer và attention"]
B --> C["Pre-training và fine-tuning"]
C --> D["Tokenization và embedding"]
D --> E["BERT GPT T5 và ứng dụng"]
E --> F["Nguyên lý LLM và cách sử dụng"]
F --> G["Chuẩn bị dữ liệu và huấn luyện hiệu quả"]
G --> H["Kỹ thuật chuyên biệt và mở rộng quy mô"]
```

| Chặng | Câu hỏi chính | Bạn sẽ làm được gì |
|---|---|---|
| Các kỷ nguyên NLP | Cách tiếp cận NLP đã thay đổi thế nào? | Nhận ra khác biệt giữa luật, thống kê, học máy và học sâu với embedding. |
| Transformer và attention | Mô hình kết hợp thông tin trong chuỗi ra sao? | Diễn giải khái quát vai trò attention và encoder, decoder. |
| Pre-training và fine-tuning | Mô hình học kiến thức chung rồi chuyên biệt thế nào? | Phân biệt hai giai đoạn và mục đích của chúng. |
| Tokenization và embedding | Văn bản trở thành đầu vào số như thế nào? | Theo dõi đường đi từ token đến vector. |
| BERT, GPT, T5 và ứng dụng | Chọn kiểu mô hình nào cho tác vụ? | Nhận diện mô hình đọc, sinh hoặc biến đổi văn bản. |
| Nguyên lý LLM và cách sử dụng | LLM nhận yêu cầu và tạo phản hồi thế nào? | Tổ chức đầu vào, hội thoại và tiêu chí chọn mô hình. |
| Chuẩn bị dữ liệu và huấn luyện hiệu quả | Dữ liệu, độ dài và bộ nhớ ảnh hưởng ra sao? | Nhận biết các quyết định cơ bản khi huấn luyện. |
| Kỹ thuật chuyên biệt và mở rộng quy mô | Làm sao huấn luyện với ít tài nguyên hoặc nhiều GPU? | Nhận diện PEFT, LoRA, QLoRA và các hướng song song hóa. |

Bốn dự án thực hành kết nối các chặng với bài toán cụ thể: xây chỉ mục tìm kiếm ngữ nghĩa; trả lời câu hỏi từ tài liệu dài; tạo mô hình GPT làm việc tương tự chatbot; và tạo đánh giá sản phẩm bằng mô hình encoder-decoder. Đây là những đích ứng dụng của khóa, không phải một lời hứa rằng một mô hình duy nhất phù hợp mọi trường hợp.

### 5.2. Từ quy tắc đến biểu diễn học được

Lịch sử NLP có thể nhìn như một chuỗi cách tiếp cận. **Rule-based** (dựa trên luật) dùng quy tắc ngữ pháp và từ vựng do con người viết; cách này khó mở rộng và kém linh hoạt. **Statistical NLP** (NLP thống kê) dùng xác suất và tần suất từ hoặc cụm từ. **Machine learning** (học máy) học mẫu từ dữ liệu bằng thuật toán như HMM, CRF và SVM. **Deep learning** (học sâu) dùng mạng neuron nhiều tầng, thường đi cùng **embedding** (nhúng), tức biểu diễn từ hay token thành vector số để mô hình xử lý quan hệ và ngữ cảnh.

Các kỷ nguyên không có nghĩa phương pháp cũ biến mất hoàn toàn. Chúng là những lăng kính để hiểu hệ thống giải quyết bài toán ngôn ngữ bằng nguồn tri thức nào: luật viết tay, thống kê quan sát, đặc trưng học từ dữ liệu hay biểu diễn học sâu.

### 5.3. Transformer và ba họ mô hình tiêu biểu

**Transformer** là kiến trúc xử lý chuỗi bằng các lớp có thể tính toán song song trên các vị trí, khác với cách cập nhật tuần tự của RNN hoặc LSTM. **Attention** (cơ chế chú ý) cho phép mỗi vị trí kết hợp thông tin từ những vị trí liên quan trong ngữ cảnh. Chi tiết phép tính sẽ được học riêng; ở đây chỉ cần thấy attention là cơ chế giúp mô hình cân nhắc phần nào của chuỗi có ích.

**Encoder** (bộ mã hóa) tạo biểu diễn từ chuỗi đầu vào; **decoder** (bộ giải mã) tạo chuỗi đầu ra. BERT dùng encoder, GPT dùng decoder, còn T5 kết hợp cả hai. Đây là khác biệt kiến trúc khái quát, không phải bảng xếp hạng mô hình.

### 5.4. Dữ liệu đi qua mô hình và các giai đoạn học

**Tokenization** (tách/mã hóa token) chia văn bản thành token, thường có thể là phần từ, rồi gán mỗi token một số nguyên. **Embedding** biến mã số đó thành vector nhiều chiều. Có biểu diễn tĩnh như Word2Vec và GloVe, trong đó từ thường có một vector cố định; mô hình ngữ cảnh như BERT và GPT tạo biểu diễn phụ thuộc câu đang đọc.

**Pre-training** (tiền huấn luyện) học từ lượng văn bản lớn thường không cần nhãn tác vụ cụ thể, qua mục tiêu như dự đoán token bị che hoặc dự đoán phần tiếp theo. **Fine-tuning** (tinh chỉnh) tiếp tục huấn luyện trên dữ liệu chuyên biệt để phù hợp một tác vụ như hỏi đáp, phân loại hay dịch. Với BERT, **masked language modeling** (mô hình ngôn ngữ che từ, MLM) là cách học dự đoán token bị che dựa trên ngữ cảnh.

## 6. Giải thích chi tiết

### 6.1. Phần LLM biến nền tảng thành kỹ năng sử dụng

LLM xử lý và sinh ngôn ngữ bằng cách dự đoán token tiếp theo dựa trên đầu vào và các token đã có. Nền tảng Transformer giúp hiểu cách mô hình biểu diễn chuỗi; để dùng LLM hiệu quả còn cần định dạng prompt, quản lý chuỗi dài và kiểm soát độ dài đầu ra.

Một mẫu hội thoại gắn vai trò cho các đoạn, chẳng hạn phân biệt yêu cầu của người dùng với phản hồi của mô hình. **RLHF** (học tăng cường từ phản hồi con người) là hướng điều chỉnh hành vi phản hồi để gần hơn với kỳ vọng về tính hữu ích và tự nhiên. Việc chọn mô hình cần cân nhắc hiệu suất cần thiết, chi phí, quy mô và lựa chọn nguồn mở hay thương mại. GPT-4, Claude và LLaMA 3 là ví dụ về các tên có thể gặp khi cân nhắc, không nên suy ra chất lượng chỉ từ tên.

> [!TIP] Mẹo
> Khi gặp một thuật ngữ, hãy hỏi nó thuộc đầu vào, kiến trúc, mục tiêu huấn luyện hay cách triển khai. Việc đặt đúng ngăn giúp nối các chủ đề mà không phải học thuộc danh sách rời rạc.

### 6.2. Huấn luyện là bài toán chất lượng và tài nguyên

Độ dài chuỗi ảnh hưởng lượng ngữ cảnh mô hình có thể tiếp nhận, nhưng chuỗi dài làm tăng chi phí tính toán và bộ nhớ. Dữ liệu huấn luyện thường cần quy mô rất lớn, có thể ở mức hàng tỷ token; quy mô dữ liệu tác động đến khả năng học ngôn ngữ nhưng không tự đảm bảo dữ liệu tốt hay kết quả đúng.

Độ chính xác số học là cách biểu diễn số trong máy. Float32, Float16 và bfloat16 là các lựa chọn thường gặp; Float16 dùng ít bộ nhớ hơn Float32 nhưng có thể kém ổn định về độ chính xác trong một số phép tính. Các thiết lập khác như learning rate, scheduler, khởi tạo trọng số, batch size và số epoch cũng ảnh hưởng quá trình học.

> [!WARNING] Cảnh báo
> Không có thiết lập huấn luyện tối ưu cho mọi mô hình và dữ liệu. Chuỗi dài hơn, batch lớn hơn hay nhiều epoch hơn đều có thể tăng chi phí và không mặc nhiên cải thiện kết quả.

### 6.3. Từ tinh chỉnh tiết kiệm đến huấn luyện phân tán

Khi GPU giới hạn bộ nhớ, **PEFT** (tinh chỉnh hiệu quả tham số) đóng băng phần lớn mô hình và chỉ cập nhật một phần nhỏ hoặc các adapter. **LoRA** (thích nghi hạng thấp) thêm các ma trận nhỏ để mô hình thích nghi mà không phải cập nhật toàn bộ tham số. Tích lũy gradient cộng dồn thông tin gradient qua nhiều lượt trước khi cập nhật; checkpointing lưu các điểm trung gian để tiếp tục hoặc giảm nhu cầu giữ mọi trạng thái trong bộ nhớ. Adapter sau đó có thể được hợp nhất với mô hình gốc và đánh giá bằng benchmark hoặc kiểm tra thủ công.

Lượng tử hóa weights xuống 8-bit hoặc 4-bit giảm bộ nhớ. **QLoRA** kết hợp lượng tử hóa với LoRA để tinh chỉnh tiết kiệm bộ nhớ, nhưng không có nghĩa chất lượng luôn giữ nguyên trong mọi tình huống. **Flash Attention** là hướng tối ưu tính toán attention. Ở quy mô lớn, DeepSpeed ZeRO phân chia trạng thái huấn luyện để giảm phần bị lặp; data parallelism chia dữ liệu giữa các thiết bị, model parallelism chia mô hình, còn **FSDP** (song song dữ liệu phân mảnh đầy đủ) phân mảnh trạng thái mô hình trong huấn luyện phân tán. Các hệ thống này còn cần đồng bộ gradient, giao tiếp GPU, giám sát và xử lý sự cố.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn khách hỏi “áo khoác nhẹ dùng khi đi mưa” và tìm được sản phẩm dù mô tả không lặp nguyên cụm từ đó. Ta lần theo bản đồ:

1. Bài toán cần tìm theo ý nghĩa, vì vậy dự án chỉ mục tìm kiếm ngữ nghĩa là đích phù hợp.
2. Văn bản truy vấn và mô tả được tokenization thành các đơn vị số; embedding chuyển chúng thành vector để biểu diễn.
3. Mô hình Transformer dùng ngữ cảnh để tạo biểu diễn; attention giúp kết hợp các phần có liên quan trong câu.
4. Chỉ mục so khớp biểu diễn truy vấn với biểu diễn sản phẩm. Kết quả là danh sách ứng viên gần nghĩa, cần được đánh giá trên dữ liệu phù hợp.
5. Nếu sau này cần mô hình trả lời câu hỏi từ tài liệu dài, đó là dự án khác: ngoài biểu diễn văn bản còn phải tổ chức ngữ cảnh và cơ chế trả lời.

Ví dụ cho thấy bản đồ giúp chọn chặng và phân biệt bài toán, chứ chưa thay thế việc học cách cài đặt từng hệ thống.

## 8. Thực hành

Giả sử bạn phụ trách một nhóm nhỏ muốn làm trợ lý hỏi đáp nội bộ. Hãy vẽ lộ trình học cá nhân gồm ba chặng ưu tiên trong tám chặng ở mục 5.1. Ghi lý do chọn từng chặng và nêu một chặng có thể để học sau.

- [ ] Viết mục tiêu dự án trong một câu.
- [ ] Chọn ba chặng theo thứ tự.
- [ ] Nêu vì sao mỗi chặng cần thiết cho mục tiêu.
- [ ] Chỉ ra một chặng có thể hoãn và lý do.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lộ trình hợp lý là: Transformer và attention để hiểu cách biểu diễn ngữ cảnh; BERT, GPT, T5 và ứng dụng để nhận diện các kiểu mô hình phù hợp; nguyên lý LLM và cách sử dụng để thiết kế đầu vào, mẫu hội thoại và chọn mô hình. Có thể để chặng mở rộng quy mô học sau nếu nhóm mới đang thử nghiệm trên quy mô nhỏ. Đây chỉ là một thứ tự tham khảo; nếu dự án cần huấn luyện mô hình riêng ngay từ đầu, chuẩn bị dữ liệu và huấn luyện hiệu quả có thể được đưa lên sớm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm token với từ** — một token có thể là cả từ hoặc chỉ là một phần từ; ranh giới phụ thuộc tokenizer.
- **Nhầm embedding với tokenization** — tokenization tạo mã số cho đơn vị văn bản, embedding ánh xạ mã đó thành vector.
- **Nhầm pre-training với fine-tuning** — giai đoạn đầu học mẫu tổng quát từ dữ liệu lớn; giai đoạn sau thích nghi với dữ liệu hoặc mục tiêu cụ thể.
- **Nhầm kiến trúc với ứng dụng** — encoder hay decoder mô tả cấu trúc mô hình; hỏi đáp, phân loại và sinh văn bản là các loại tác vụ.

## 10. Giải thích bằng lời của bạn

1. Vì sao NLP chuyển từ luật viết tay sang các cách học từ dữ liệu?
2. Attention có vai trò trực giác gì khi mô hình xử lý câu?
3. Tokenization và embedding khác nhau ở bước nào?
4. Một mục tiêu cá nhân khiến bạn ưu tiên ba chặng nào, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Hệ thống dựa trên luật có đặc điểm nào?

A. Dựa vào quy tắc ngữ pháp và từ vựng do con người viết.  
B. Luôn học biểu diễn ngữ cảnh từ mạng neuron nhiều tầng.  
C. Sinh văn bản bằng cách dự đoán token tiếp theo.  
D. Chia trạng thái huấn luyện giữa nhiều GPU.  

**Đáp án:** A. **Giải thích:** Hệ thống luật dùng quy tắc viết tay; các phương án còn lại lần lượt mô tả học sâu, cách sinh thường gặp ở LLM và huấn luyện phân tán.

### Câu 2

Trong ba mô hình BERT, GPT và T5, mô hình nào kết hợp encoder và decoder?

A. BERT, vì chỉ có encoder.  
B. T5, vì kết hợp encoder và decoder.  
C. GPT, vì chỉ có decoder.  
D. Cả ba đều chỉ có encoder.  

**Đáp án:** B. **Giải thích:** T5 dùng cả hai thành phần; BERT chỉ encoder còn GPT chỉ decoder.

### Câu 3

Bước nào ánh xạ mã token thành vector nhiều chiều?

A. Fine-tuning.  
B. Tokenization.  
C. Embedding.  
D. RLHF.  

**Đáp án:** C. **Giải thích:** Tokenization chia và mã hóa đơn vị văn bản; embedding biến mã token thành vector. Fine-tuning và RLHF là các hướng huấn luyện/điều chỉnh.

### Câu 4

Đúng hay sai: PEFT nhằm giảm lượng tham số phải cập nhật khi tinh chỉnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** PEFT đóng băng phần lớn mô hình và chỉ cập nhật một phần nhỏ hoặc adapter.

### Câu 5

(chọn nhiều) Những kỹ thuật nào thuộc nhóm giảm bộ nhớ hoặc tinh chỉnh tiết kiệm tài nguyên?

A. LoRA thêm các ma trận hạng thấp để thích nghi mô hình.  
B. QLoRA kết hợp lượng tử hóa với LoRA.  
C. Tokenization gán số nguyên cho token trong văn bản.  
D. 8-bit hoặc 4-bit biểu diễn weights với độ chính xác thấp hơn.  

**Đáp án:** A, B, D. **Giải thích:** LoRA, QLoRA và lượng tử hóa 8-bit/4-bit là các kỹ thuật tiết kiệm tài nguyên; tokenization là bước xử lý văn bản thành token.

### Câu 6

Giả sử nhóm muốn tạo chỉ mục để tìm tài liệu theo ý nghĩa truy vấn. Dự án thực hành nào gần mục tiêu nhất?

A. Huấn luyện mô hình encoder-decoder tạo đánh giá sản phẩm.  
B. Xây dựng mô hình trả lời câu hỏi từ tài liệu dài.  
C. Xây dựng chỉ mục tìm kiếm ngữ nghĩa.  
D. Tạo mô hình GPT sinh văn bản hội thoại.  

**Đáp án:** C. **Giải thích:** Chỉ mục tìm kiếm ngữ nghĩa truy xuất theo ý nghĩa; các lựa chọn khác tập trung vào sinh đánh giá, trả lời câu hỏi hoặc hội thoại.

### Câu 7

Vì sao chuỗi đầu vào dài hơn cần được cân nhắc khi huấn luyện?

**Đáp án:** Chuỗi dài cho phép mô hình tiếp nhận nhiều ngữ cảnh hơn nhưng làm tăng chi phí tính toán và bộ nhớ, nên cần chọn độ dài phù hợp với tác vụ và tài nguyên.

## 12. Tóm tắt kiến thức

- Khóa đi từ bốn kỷ nguyên NLP đến Transformer, LLM và huấn luyện ở quy mô lớn.
- Transformer dùng attention; BERT chỉ encoder, GPT chỉ decoder, T5 kết hợp cả hai.
- Tokenization tạo mã token, embedding tạo vector; pre-training học nền tảng, fine-tuning thích nghi tác vụ.
- Phần LLM gồm dự đoán token, RLHF, định dạng đầu vào/đầu ra, mẫu hội thoại và lựa chọn mô hình.
- PEFT, LoRA, QLoRA, tích lũy gradient, checkpointing và lượng tử hóa hỗ trợ huấn luyện tiết kiệm hơn.
- DeepSpeed ZeRO, data/model parallelism và FSDP giúp tổ chức huấn luyện phân tán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Thuật ngữ nên tự tra cứu thêm: HMM, CRF, SVM, attention, masked language modeling, PEFT, LoRA, QLoRA, DeepSpeed ZeRO, FSDP.

## 14. Bài học tiếp theo

Tiếp theo là [Bốn kỷ nguyên của NLP: luật, thống kê, học máy và embedding](./02-bon-ky-nguyen-cua-nlp.md), để hiểu vì sao cách máy xử lý ngôn ngữ đã chuyển từ luật viết tay sang các biểu diễn học được.
