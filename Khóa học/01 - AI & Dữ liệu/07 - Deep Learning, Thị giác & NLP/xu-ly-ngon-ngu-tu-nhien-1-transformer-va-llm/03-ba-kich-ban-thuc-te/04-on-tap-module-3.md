---
id: "nlp-1--18"
title: "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa và vận dụng cách BERT trích xuất câu trả lời, GPT làm theo hướng dẫn và T5 sinh văn bản."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bert", "gpt", "t5"]
objectives:
  - "Giải thích cách BERT xác định câu trả lời và xử lý ngữ cảnh dài."
  - "So sánh cách GPT được tinh chỉnh để làm theo hướng dẫn với cách T5 sinh văn bản."
  - "Vận dụng các thuật ngữ về dữ liệu, token và huấn luyện trong ba kịch bản."
  - "Giải các câu hỏi ôn tập và nhận diện giới hạn của từng phương pháp."
prerequisites:
  - "T5 viết đánh giá sản phẩm: huấn luyện text-to-text"
assessment: true
---

# Ôn tập Module 3: thuật ngữ và đề kiểm tra
> [!SUMMARY] Tóm tắt nhanh
> Module này đặt BERT, GPT và T5 vào ba bài toán thực tế khác nhau. Ôn lại cách chuẩn bị đầu vào, huấn luyện, diễn giải đầu ra và xử lý giới hạn giúp bạn chọn đúng cách tiếp cận thay vì dùng một mô hình cho mọi việc.

## 1. Tổng quan

Module 3 chuyển các kiến trúc Transformer thành quy trình giải quyết nhiệm vụ cụ thể. Với câu hỏi có đáp án nằm trong văn bản, BERT tìm đoạn chứa đáp án. Với yêu cầu cần phản hồi bằng văn bản, GPT học cách tiếp tục chuỗi từ hướng dẫn sang câu trả lời. Với chuyển đổi văn bản đầu vào thành văn bản đầu ra có cấu trúc, T5 xử lý bài toán theo dạng text-to-text, chẳng hạn tạo đánh giá sản phẩm từ tên và số sao.

Bài ôn này giúp bạn nối từng mô hình với mục tiêu, kiểu dữ liệu và giới hạn tương ứng. Điểm quan trọng là đọc đầu vào và đầu ra của nhiệm vụ trước: trích xuất một đoạn có sẵn khác với sinh câu mới, còn tạo văn bản theo tiền tố tác vụ có cách đóng khung riêng.

## 2. Mục tiêu học tập

- [ ] Giải thích quy trình BERT tìm câu trả lời trích xuất, biểu diễn điểm số và xử lý câu hỏi không có đáp án.
- [ ] Tính kết quả của ví dụ cửa sổ trượt và điểm tin cậy từ các con số đã cho.
- [ ] Phân biệt dữ liệu, cách mã hóa và mục tiêu huấn luyện của GPT với T5.
- [ ] Chọn hướng xử lý phù hợp khi gặp ngữ cảnh dài, thiếu pad token hoặc dữ liệu đánh giá tiêu cực còn hạn chế.

## 3. Kiến thức cần chuẩn bị

Đọc lại [BERT trả lời câu hỏi trích xuất và xử lý ngữ cảnh dài](./01-bert-tra-loi-cau-hoi-trich-xuat.md) để ôn cách ghép câu hỏi với ngữ cảnh, dự đoán vị trí bắt đầu và kết thúc, cùng phương pháp chia khối. [GPT làm theo hướng dẫn: tinh chỉnh với bộ dữ liệu hướng dẫn](./02-gpt-lam-theo-huong-dan.md) trình bày chuỗi hướng dẫn–phản hồi và mục tiêu dự đoán tiếp theo. [T5 viết đánh giá sản phẩm: huấn luyện text-to-text](./03-t5-viet-danh-gia-san-pham.md) là bài trước, tập trung vào tiền tố tác vụ, dữ liệu đánh giá và sinh đầu ra.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    A["BERT: câu hỏi và ngữ cảnh"] --> B["Vị trí bắt đầu và kết thúc"]
    B --> C["Trích xuất hoặc không có đáp án"]
    A --> D["Chia khối trượt khi ngữ cảnh dài"]
    E["GPT: hướng dẫn và phản hồi"] --> F["Dự đoán chuỗi tiếp theo"]
    G["T5: tiền tố và đầu vào"] --> H["Sinh văn bản đầu ra"]
    I["Dữ liệu và huấn luyện"] --> E
    I --> G
```

BERT trả về vị trí token trong phần ngữ cảnh, nên bước giải mã cần đổi các vị trí ấy thành văn bản. Khi đoạn văn dài vượt giới hạn đầu vào, các cửa sổ chồng lặp tăng khả năng giữ lại thông tin ở ranh giới giữa các khối.

GPT học tiếp tục chuỗi đã ghép: hướng dẫn đứng trước phần phản hồi mục tiêu. T5 cũng nhận và sinh văn bản, nhưng tiền tố như `review:` báo nhiệm vụ cụ thể; dữ liệu được chuẩn bị thành cặp đầu vào và nhãn đầu ra.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **extractive question answering** (QA trích xuất) | Nhiệm vụ nhận câu hỏi và ngữ cảnh, rồi chọn câu trả lời từ chính văn bản ngữ cảnh. | Hỏi số loài hươu cao cổ và lấy cụm trả lời từ đoạn văn. |
| **SQuAD** (bộ dữ liệu hỏi đáp Stanford) | Bộ dữ liệu hỏi đáp dùng để huấn luyện hoặc tinh chỉnh mô hình cho QA trích xuất. | Chọn BERT đã tinh chỉnh trên SQuAD cho câu hỏi dựa vào đoạn văn. |
| **start/end logits** (logit bắt đầu/kết thúc) | Điểm chưa chuẩn hóa mà mô hình dự đoán cho vị trí bắt đầu và kết thúc câu trả lời; softmax có thể đổi điểm thành phân phối xác suất. | Hai phân phối giúp chọn hai đầu mút của đoạn đáp án. |
| **confidence score** (điểm tin cậy) | Trong cách tính của bài, trung bình xác suất của token bắt đầu và token kết thúc được chọn. | Nếu hai xác suất 0,90 và 0,70 thì trung bình là 0,80. |
| **sliding window** (cửa sổ trượt) | Cách chia văn bản dài thành các khối có phần chồng lặp để mô hình lần lượt xử lý. | Cửa sổ ba câu, bước một câu, giữ lại nhiều câu ở khối kế tiếp. |
| **instruction tuning** (tinh chỉnh theo hướng dẫn) | Tinh chỉnh mô hình trên ví dụ gồm hướng dẫn và phản hồi để cải thiện khả năng làm theo yêu cầu. | Đưa yêu cầu mô tả công việc pha chế và phản hồi mẫu vào dữ liệu. |
| **Open Instruction Dataset** (bộ dữ liệu hướng dẫn mở) | Bộ dữ liệu gồm các cặp hướng dẫn và phản hồi dùng trong kịch bản GPT của module. | Hướng dẫn nấu ăn đi cùng một phản hồi mẫu. |
| **pad token** (token đệm) | Token dùng để đệm các chuỗi về độ dài phù hợp khi tạo batch; GPT-2 không có pad token mặc định trong thiết lập được nêu. | Có thể dùng token kết thúc chuỗi làm token đệm. |
| **EOS** (end of sequence, token kết thúc chuỗi) | Token đánh dấu kết thúc chuỗi; trong thiết lập GPT của module, EOS được dùng làm pad token. | Cùng một mã token làm dấu kết thúc và đệm theo cấu hình. |
| **Trainer** (bộ điều phối huấn luyện) | Lớp của Hugging Face hỗ trợ các bước huấn luyện như tạo batch, tính loss, ghi log và lưu checkpoint theo cấu hình. | Nhận mô hình, dữ liệu và tham số huấn luyện. |
| **causal language modeling** (mô hình hóa ngôn ngữ nhân quả) | Mục tiêu dự đoán token kế tiếp dựa trên các token đứng trước, không nhìn trước token mục tiêu. | GPT tiếp tục sinh phản hồi sau phần hướng dẫn. |
| **data collator** (bộ gom dữ liệu) | Thành phần gom các ví dụ thành batch và chuẩn bị định dạng dữ liệu cần cho mô hình. | Với T5, bộ gom dữ liệu chuẩn bị đầu vào và nhãn theo batch. |
| **T5-base** (T5 bản base) | Một biến thể T5 đã được tiền huấn luyện, dùng làm điểm xuất phát để tinh chỉnh text-to-text. | Nhận tiền tố, tên sản phẩm và số sao rồi sinh đánh giá. |
| **task prefix** (tiền tố tác vụ) | Chuỗi đặt trước đầu vào để chỉ rõ loại nhiệm vụ T5 cần thực hiện. | `review:` đứng trước tên sản phẩm và số sao. |
| **stratified sampling** (lấy mẫu phân tầng) | Lấy mẫu có xét các nhóm để giữ tỷ lệ nhóm mong muốn trong tập dữ liệu. | Giữ phân bố các mức sao 1–5 cân bằng hơn. |
| **beam search** (tìm kiếm chùm) | Cách giải mã giữ nhiều chuỗi ứng viên trong lúc sinh, rồi chọn ứng viên theo điểm giải mã. | Sinh nhiều ứng viên đánh giá trước khi chọn đầu ra. |
| **no_repeat_ngram_size** (độ dài n-gram cấm lặp) | Tham số ngăn mô hình lặp lại một n-gram đã xuất hiện trong chuỗi đang sinh. | Giá trị 3 cấm lặp lại cùng một cụm ba token. |

## 6. Ví dụ minh họa

### Tính số khối của cửa sổ trượt

Giả sử có 7 câu, mỗi khối gồm 3 câu và bước nhảy là 1 câu. Khối đầu tiên phủ câu 1–3; khối kế tiếp phủ 2–4, rồi tiếp tục lần lượt đến khối 5–7. Các điểm bắt đầu hợp lệ là câu 1, 2, 3, 4 và 5, nên có 5 khối. Mỗi khối chia sẻ hai câu với khối kế tiếp, giúp không mất mạch ở ranh giới. Không lấy 7 chia 3 vì phép chia đó bỏ qua phần chồng lặp.

### Tính điểm tin cậy

Giả sử xác suất của token bắt đầu là 0,90 và token kết thúc là 0,70. Theo định nghĩa trong bài, cộng hai giá trị rồi chia đôi: (0,90 + 0,70) / 2 = 1,60 / 2 = 0,80. Đây là phép tính tay trên xác suất đã cho, không phải cam kết về độ chính xác thực tế của mô hình.

### Chọn họ mô hình theo đầu ra cần thiết

Nếu câu trả lời phải là một đoạn có sẵn trong văn bản, chọn BERT QA vì mô hình dự đoán hai vị trí trong ngữ cảnh. Nếu cần sinh phản hồi sau một chỉ dẫn, GPT phù hợp với mục tiêu dự đoán chuỗi tiếp theo. Nếu đầu vào là tên sản phẩm cùng số sao và đầu ra là bài đánh giá, T5 biểu diễn tác vụ thành cặp văn bản đầu vào–đầu ra. Những phương án chọn mô hình chỉ dựa vào việc “đều là Transformer” chưa đủ: kiểu đầu ra mới là yếu tố phân biệt.

## 7. Những lỗi thường gặp

- **Trích xuất và sinh văn bản:** BERT QA chỉ định vị văn bản có trong ngữ cảnh. GPT và T5 có thể sinh chuỗi mới; không nên diễn giải đầu ra của BERT như một đoạn văn tự do.
- **Logit và xác suất:** Logit là điểm thô, còn xác suất thu được sau softmax. Không gọi logit là độ tin cậy trực tiếp.
- **Không có đáp án và đáp án điểm thấp:** Với thiết lập QA nêu trong module, dự đoán `[CLS]` biểu thị không tìm thấy câu trả lời. Điểm thấp có thể là dấu hiệu cần xem xét, nhưng không tự động đồng nghĩa với `[CLS]`.
- **Cắt cụt và cửa sổ trượt:** Cắt ngữ cảnh có thể bỏ mất đáp án. Chia thành các cửa sổ chồng lặp cho phép chạy mô hình trên nhiều phần rồi chọn câu trả lời có điểm cao nhất.
- **Hướng dẫn và nhãn GPT:** Dữ liệu huấn luyện ghép hướng dẫn với phản hồi thành chuỗi liên tục; mục tiêu là học dự đoán phần tiếp theo. Đây vẫn là causal language modeling.
- **EOS và pad token:** EOS vốn đánh dấu kết thúc chuỗi; dùng nó làm pad token là cấu hình được nêu cho GPT-2, không có nghĩa mọi mô hình đều mặc định như vậy.
- **Lấy mẫu phân tầng và lấy mẫu ngẫu nhiên không xét nhóm:** Nếu đánh giá 5 sao lấn át dữ liệu, stratified sampling giúp giữ tỷ lệ nhóm sao cân bằng hơn trong mẫu.
- **Đầu ra hợp lý và đầu ra có căn cứ:** T5 có thể viết đánh giá chung hoặc mơ hồ, nhất là khi ví dụ tiêu cực ít. Văn bản trôi chảy không bảo đảm phản ánh trải nghiệm thật của sản phẩm.

## 8. Câu hỏi ôn tập

### Câu 1

QA trích xuất bằng BERT yêu cầu mô hình làm gì?

A. Chọn đoạn trả lời từ ngữ cảnh đã cho  
B. Tạo một văn bản mới không cần dựa vào ngữ cảnh  
C. Chuyển câu hỏi thành nhãn sao cho sản phẩm  
D. Tạo vector câu để xếp hạng tài liệu  

**Đáp án:** A. **Giải thích:** QA trích xuất tìm câu trả lời trong chính ngữ cảnh. B mô tả sinh tự do; C là tác vụ khác; D nói về biểu diễn và tìm kiếm.

### Câu 2

Trong đầu vào QA của BERT, câu hỏi và ngữ cảnh được chuẩn bị như thế nào?

A. Chạy riêng từng phần rồi cộng các token đầu ra  
B. Ghép vào chuỗi token với token đặc biệt như `[CLS]` và `[SEP]` phân tách các phần  
C. Chỉ giữ câu hỏi, vì ngữ cảnh được truy xuất sau dự đoán  
D. Đưa nguyên văn bản vào bộ giải mã GPT  

**Đáp án:** B. **Giải thích:** Đầu vào được mã hóa chung và token đặc biệt giúp phân ranh câu hỏi với ngữ cảnh. A, C và D không mô tả cách chuẩn bị đã học.

### Câu 3

Mô hình QA dự đoán start/end logits cho mục đích nào?

A. Xác định số lượng câu trong ngữ cảnh  
B. Chọn tokenizer phù hợp với ngôn ngữ  
C. Ước lượng vị trí bắt đầu và kết thúc của câu trả lời  
D. Tính số epoch cần huấn luyện  

**Đáp án:** C. **Giải thích:** Hai đầu ra định vị hai đầu mút của đoạn đáp án trong chuỗi đầu vào. Các lựa chọn còn lại là thông tin khác, không được suy ra từ hai vị trí này.

### Câu 4

Một hàm QA lấy trung bình xác suất bắt đầu 0,90 và kết thúc 0,70 làm điểm tin cậy. Điểm theo cách tính này là bao nhiêu?

A. 0,10  
B. 0,70  
C. 1,60  
D. 0,80  

**Đáp án:** D. **Giải thích:** Tính tay: (0,90 + 0,70) / 2 = 1,60 / 2 = 0,80. 0,10 là hiệu hai xác suất; 0,70 là một đầu mút; 1,60 là tổng chưa chia.

### Câu 5

Có 7 câu được chia thành các khối 3 câu, bước nhảy 1 câu. Có bao nhiêu cửa sổ trượt?

A. 3  
B. 5  
C. 7  
D. 4  

**Đáp án:** B. **Giải thích:** Tính tay các điểm bắt đầu: câu 1, 2, 3, 4, 5. Tương đương, số khối là 7 − 3 + 1 = 5. Ba khối không phủ hết; bảy khối sẽ vượt quá các vị trí hợp lệ.

### Câu 6

Đúng hay sai: Nếu câu hỏi không liên quan đến ngữ cảnh, thiết lập QA trong module có thể biểu thị “không có câu trả lời” bằng dự đoán token `[CLS]`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trong thiết lập đã học, dự đoán `[CLS]` được xem là dấu hiệu không có câu trả lời; hàm dự đoán có thể trả `None` và vẫn giữ điểm để phân tích.

### Câu 7

Giả sử một công ty hỏi về chó nhưng chỉ cung cấp đoạn văn về hươu cao cổ. Đoạn văn dài còn vượt giới hạn đầu vào BERT. Cách xử lý nào phù hợp nhất?

A. Cắt bỏ phần cuối và mặc định mọi câu trả lời của BERT đều đúng  
B. Dùng GPT để trích vị trí token trong đoạn văn mà không cần chuẩn bị dữ liệu  
C. Chia ngữ cảnh thành các cửa sổ chồng lặp, chạy QA trên từng khối và xem xét khả năng không có đáp án  
D. Tăng điểm tin cậy bằng cách cộng start và end logits  

**Đáp án:** C. **Giải thích:** Cửa sổ chồng lặp giúp xử lý văn bản dài; câu hỏi không liên quan cần được nhận diện là không có đáp án. A có thể làm mất thông tin và không kiểm tra đáp án; B đổi sai tác vụ; D nhầm logit với cách tính điểm tin cậy nêu trong bài.

### Câu 8

Đúng hay sai: GPT trong kịch bản làm theo hướng dẫn là mô hình chỉ có decoder và học dự đoán token tiếp theo trong chuỗi đã ghép.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** GPT tiếp tục chuỗi từ phần hướng dẫn sang phản hồi mục tiêu, phù hợp với causal language modeling. BERT có encoder; T5 có encoder–decoder.

### Câu 9

Giả sử GPT-2 được huấn luyện theo batch nhưng thiết lập chưa có pad token. Theo cấu hình đã học, nên làm gì?

A. Xóa mọi ví dụ ngắn khỏi tập dữ liệu  
B. Thay toàn bộ phản hồi bằng token bắt đầu câu hỏi  
C. Để các chuỗi có độ dài khác nhau mà không cần xử lý  
D. Định nghĩa pad token, có thể dùng EOS làm token đệm  

**Đáp án:** D. **Giải thích:** EOS được dùng làm pad token trong cấu hình phổ biến nêu trong module. A, B và C không giải quyết việc gom chuỗi vào batch đúng định dạng.

### Câu 10

Trong thí nghiệm GPT, tập dữ liệu có 100.000 mẫu và batch size là 8. Nếu mỗi batch xử lý 8 mẫu, cần bao nhiêu batch để đi qua toàn bộ mẫu trong một lượt khi chia hết?

A. 12.500  
B. 8.000  
C. 100.000  
D. 12.000  

**Đáp án:** A. **Giải thích:** Tính tay: 100.000 / 8 = 12.500 batch. Đây là số batch lý tưởng cho một lượt qua dữ liệu, không phải số epoch hay số bước cập nhật trong mọi cấu hình huấn luyện.

### Câu 11

Đúng hay sai: Dùng EOS làm pad token trong cấu hình GPT-2 có nghĩa mọi mô hình ngôn ngữ đều có sẵn pad token mặc định.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** GPT-2 không có pad token mặc định theo thiết lập nêu trong module. Gán EOS làm pad token là một cách cấu hình, không phải quy tắc cho tất cả mô hình.

### Câu 12

Kịch bản nào phù hợp nhất với T5-base đã tiền huấn luyện và tinh chỉnh text-to-text?

A. Chọn vị trí bắt đầu và kết thúc trong đoạn văn để trích đáp án có sẵn  
B. Nhận tiền tố `review:`, tên sản phẩm và số sao rồi sinh tiêu đề cùng nội dung đánh giá  
C. Tạo phân phối sao mà không nhận văn bản đầu vào  
D. Xếp hạng câu truy vấn với tài liệu bằng cosine  

**Đáp án:** B. **Giải thích:** T5 nhận văn bản đầu vào có tiền tố tác vụ và sinh văn bản đầu ra. A là QA trích xuất; C bỏ mất đầu vào mô tả nhiệm vụ; D là kịch bản biểu diễn và so khớp vector.

### Câu 13

Giả sử một cửa hàng thấy tập đánh giá có nhiều mẫu 5 sao hơn các mức còn lại. Cách tiền xử lý nào trong module nhằm giữ tỷ lệ các mức sao cân bằng khi lấy mẫu?

A. Dùng no_repeat_ngram_size để bỏ đánh giá 5 sao  
B. Dùng beam search để tăng số ví dụ ít gặp  
C. Dùng stratified sampling theo các nhóm sao 1–5  
D. Cắt mọi đánh giá về cùng một tiêu đề  

**Đáp án:** C. **Giải thích:** Lấy mẫu phân tầng xét các nhóm sao để giữ tỷ lệ mong muốn. Beam search và no_repeat_ngram_size là chiến lược sinh, không phải lấy mẫu dữ liệu.

### Câu 14

Vì sao T5 có thể gặp khó khi sinh đánh giá tiêu cực trong tập dữ liệu của module?

A. Mô hình chỉ có encoder nên không thể sinh văn bản  
B. Dữ liệu đánh giá tiêu cực ít hơn, nên mô hình có ít ví dụ để học kiểu đầu ra đó  
C. Token `review:` buộc đầu ra phải tích cực  
D. Stratified sampling luôn loại bỏ hoàn toàn các đánh giá tiêu cực  

**Đáp án:** B. **Giải thích:** Hạn chế được nêu là mô hình gặp khó với đánh giá tiêu cực do dữ liệu ít. T5 có khả năng sinh; tiền tố không quy định cảm xúc; lấy mẫu phân tầng nhằm cân bằng chứ không loại nhóm.

### Câu 15

Tham số `no_repeat_ngram_size = 3` có tác dụng gì khi T5 sinh đánh giá?

A. Hạn chế lặp lại một chuỗi ba token đã xuất hiện  
B. Buộc mô hình tạo đúng ba câu  
C. Giới hạn đầu vào còn ba token  
D. Chọn đúng ba ứng viên từ mọi batch huấn luyện  

**Đáp án:** A. **Giải thích:** Tham số ngăn lặp n-gram có độ dài ba trong đầu ra. Nó không đặt số câu, độ dài đầu vào hay kích thước batch.

### Câu 16

Nêu ngắn gọn hai khác biệt giữa QA trích xuất bằng BERT và sinh đánh giá sản phẩm bằng T5.

**Đáp án:** BERT dự đoán vị trí bắt đầu và kết thúc để lấy câu trả lời có sẵn trong ngữ cảnh; T5 nhận đầu vào có tiền tố tác vụ và sinh văn bản đánh giá làm đầu ra. Hai mô hình khác nhau về kiểu đầu ra và cách đóng khung nhiệm vụ.

### Câu 17

Khi chạy BERT QA trên từng khối của một ngữ cảnh dài, quy tắc lựa chọn câu trả lời được dùng trong module là gì?

**Đáp án:** Với mỗi câu hỏi, so sánh điểm tin cậy của các kết quả từ từng khối và chọn câu trả lời có điểm cao nhất; đồng thời cần giữ khả năng nhận diện trường hợp không có câu trả lời.

### Câu 18

Nêu vai trò của `Trainer` và `data collator` trong quy trình huấn luyện được học.

**Đáp án:** `Trainer` điều phối huấn luyện theo cấu hình, gồm batch, loss, log và checkpoint. `Data collator` gom ví dụ thành batch và chuẩn bị định dạng dữ liệu phù hợp với mô hình.

## 9. Tóm tắt kiến thức

- BERT QA nhận câu hỏi cùng ngữ cảnh và trích đoạn trả lời bằng vị trí bắt đầu, kết thúc.
- Softmax biến logits thành phân phối xác suất; điểm tin cậy minh họa lấy trung bình hai xác suất đầu mút.
- Cửa sổ trượt chồng lặp giúp xử lý ngữ cảnh dài; chọn kết quả có điểm cao nhất trong các khối.
- GPT học theo chuỗi hướng dẫn–phản hồi và dự đoán token tiếp theo; EOS có thể được cấu hình làm pad token.
- T5 dùng dạng text-to-text; tiền tố tác vụ và cặp input–output làm rõ nhiệm vụ sinh đánh giá.
- Stratified sampling, data collator, beam search và giới hạn lặp giải quyết các khía cạnh khác nhau của dữ liệu và sinh văn bản.

## 10. Bài học tiếp theo

Tiếp tục với [Mô hình ngôn ngữ lớn là gì: lợi ích, thách thức và phân loại](../04-gioi-thieu-mo-hinh-ngon-ngu-lon/01-llm-la-gi-loi-ich-va-thach-thuc.md) để mở rộng từ ba kịch bản Transformer sang bức tranh chung về mô hình ngôn ngữ lớn.
