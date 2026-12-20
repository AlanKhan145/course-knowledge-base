---
id: "nlp-1--07"
title: "BERT: mô hình chỉ encoder đọc văn bản hai chiều"
description: "Giải thích cách BERT dùng ngữ cảnh hai chiều và các mục tiêu tiền huấn luyện để biểu diễn văn bản cho tác vụ hiểu ngôn ngữ."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bert", "phan-loai-van-ban"]
objectives:
  - "Giải thích đặc điểm encoder-only và cách BERT dùng ngữ cảnh hai chiều."
  - "Mô tả MLM và NSP bằng ví dụ câu cụ thể."
  - "Liệt kê các tác vụ phù hợp với BERT và giới hạn của mô hình."
  - "So sánh BERT-base, BERT-large, RoBERTa và DistilBERT."
prerequisites:
  - "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
assessment: true
---

# BERT: mô hình chỉ encoder đọc văn bản hai chiều

> [!SUMMARY] Tóm tắt nhanh
> BERT học cách biểu diễn từ và câu bằng cách đọc ngữ cảnh ở cả hai phía. Bài này giúp bạn nhận ra vì sao thiết kế ấy phù hợp với phân loại, trích xuất thực thể và trả lời câu hỏi, nhưng không phải lựa chọn trực tiếp để sinh văn bản.

## 1. Tổng quan

BERT là một mô hình **encoder-only** (chỉ dùng bộ mã hóa) dựa trên Transformer, ra mắt năm 2018 bởi Google. Điểm nổi bật là mỗi từ có thể được diễn giải dựa trên cả phần đứng trước lẫn phần đứng sau nó. Trong khóa học, bài này mở đầu phần so sánh các họ mô hình; GPT sẽ được học tiếp như mô hình chỉ decoder hướng tới dự đoán từ kế tiếp. Trọng tâm ở đây là hiểu và biểu diễn văn bản, không phải tạo một đoạn văn mới.

## 2. Mục tiêu học tập

- [ ] Giải thích đặc điểm encoder-only và cách BERT dùng ngữ cảnh hai chiều.
- [ ] Mô tả MLM và NSP bằng ví dụ câu cụ thể.
- [ ] Liệt kê các tác vụ phù hợp với BERT và giới hạn của mô hình.
- [ ] So sánh BERT-base, BERT-large, RoBERTa và DistilBERT.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập Module 1: thuật ngữ và đề kiểm tra](../01-nen-tang-nlp-va-transformer/06-on-tap-module-1.md). Hai ý nên nhớ: encoder biến chuỗi token thành các biểu diễn có ngữ cảnh; tiền huấn luyện giúp mô hình học cấu trúc ngôn ngữ trước khi được tinh chỉnh cho tác vụ cụ thể.

## 4. Thử đoán trước

1. Vì sao từ “bank” có thể cần nhìn phần sau của câu mới đoán đúng nghĩa?
2. Một mô hình được thiết kế để hiểu văn bản có tự động phù hợp để viết truyện không?
3. Nếu che một từ giữa câu, những từ nào có thể giúp mô hình khôi phục nó?

## 5. Kiến thức cốt lõi

### 5.1. Tên gọi và thiết kế

Tên BERT viết tắt của **Bidirectional Encoder Representations from Transformers** (các biểu diễn hai chiều từ bộ mã hóa Transformer): B là **Bidirectional** (hai chiều), E là **Encoder** (bộ mã hóa), R là **Representations** (các biểu diễn), T là **Transformers** (kiến trúc Transformer). Tên gọi nhấn mạnh cả cách đọc hai phía lẫn mục tiêu tạo biểu diễn ngữ nghĩa.

Trong self-attention của BERT, một vị trí có thể kết hợp thông tin từ các token bên trái và bên phải. Vì vậy, biểu diễn của một từ thay đổi theo câu, thay vì luôn mang cùng một vector như một mục từ điển. BERT chỉ có encoder, nên đầu ra chính của nó là biểu diễn các vị trí trong văn bản.

### 5.2. Hai mục tiêu tiền huấn luyện

**Masked Language Modeling (MLM, mô hình ngôn ngữ che giấu)** huấn luyện BERT dự đoán token đã bị che. Việc che một số vị trí buộc mô hình kết hợp các manh mối xung quanh để đoán từ, qua đó học quan hệ từ và ngữ cảnh.

**Next Sentence Prediction (NSP, dự đoán câu tiếp theo)** yêu cầu mô hình xác định câu thứ hai có thực sự theo sau câu thứ nhất hay không. Mục tiêu này hướng tới việc học quan hệ giữa hai câu.

Theo tài liệu khóa học, dữ liệu tiền huấn luyện gồm Wikipedia và khoảng 10.000 cuốn sách, tổng cộng khoảng 3 tỷ từ. Đây là quy mô được nêu trong tài liệu khóa học; không nên xem các con số ấy là cam kết rằng mọi biến thể hoặc lần huấn luyện BERT đều dùng đúng cùng một tập dữ liệu.

### 5.3. Nhiệm vụ phù hợp

BERT thường được dùng làm nền cho các tác vụ cần đọc, phân loại hoặc tìm thông tin trong văn bản:

- **Sentiment Analysis** (phân tích cảm xúc) và phát hiện thư rác: phân loại văn bản.
- **Named Entity Recognition, NER** (nhận dạng thực thể có tên): tìm tên người, địa điểm hoặc tổ chức.
- **Extractive Question Answering, QA trích xuất**: xác định vị trí bắt đầu và kết thúc của câu trả lời nằm trong đoạn văn cho trước.
- **Semantic Similarity** (độ tương đồng ngữ nghĩa): so sánh hai câu có nghĩa gần nhau đến mức nào.

### 5.4. Các biến thể tiêu biểu

| Biến thể | Số tham số theo tài liệu khóa học | Đặc điểm |
|---|---:|---|
| BERT-base | 110 triệu | Cấu hình nền tảng của họ BERT |
| BERT-large | 340 triệu | Quy mô tham số lớn hơn BERT-base |
| RoBERTa | Không nêu | Bỏ NSP và huấn luyện lâu hơn |
| DistilBERT | 66 triệu | Nhẹ hơn, nhanh và tiết kiệm tài nguyên hơn |

Các con số tham số trên là số được nêu trong tài liệu khóa học. Số tham số cho biết quy mô mô hình, nhưng tự nó không quyết định chất lượng cho mọi tác vụ. Kết quả chạy, bộ nhớ và tốc độ còn phụ thuộc mô hình cụ thể, phiên bản thư viện và phần cứng.

### 5.5. Từ văn bản bị che đến dự đoán

Sơ đồ sau tóm tắt một lượt MLM. Encoder xử lý toàn chuỗi với ngữ cảnh hai chiều, rồi dự đoán token ở vị trí bị che.

```mermaid
flowchart LR
    A["Văn bản có token MASK"] --> B["Encoder hai chiều"]
    B --> C["Dự đoán từ bị che"]
```

## 6. Giải thích chi tiết

### Vì sao đọc hai chiều hữu ích?

Giả sử câu là “Chúng tôi ngồi bên bờ river để ngắm thuyền”, và câu khác là “Cô ấy gửi tiền vào bank sau giờ làm”. Trong ví dụ minh họa tiếng Anh, từ “bank” có thể chỉ bờ sông hoặc ngân hàng. Nếu chỉ nhìn những từ đứng trước, mô hình có thể chưa đủ căn cứ. Từ “river” xuất hiện phía sau trong câu “bank of the river” là manh mối mạnh cho nghĩa bờ sông; ngữ cảnh hai phía giúp BERT kết hợp cả dấu hiệu trước và sau. Đây là lợi thế khi cần hiểu một văn bản đã có đầy đủ, chẳng hạn phân loại hoặc trích xuất câu trả lời.

### MLM và NSP giải quyết hai loại tín hiệu

MLM tập trung vào quan hệ giữa token: từ bị che có thể được suy ra từ cụm từ và câu bao quanh. NSP tập trung vào quan hệ giữa câu: câu sau có tiếp nối hợp lý về mặt thứ tự với câu trước hay không. Hai bài toán huấn luyện tạo tín hiệu để encoder học biểu diễn hữu ích; chúng không có nghĩa là người dùng phải cung cấp văn bản có chỗ trống hoặc cặp câu trong mọi tác vụ thực tế.

> [!TIP] Mẹo
> Khi đọc về BERT, hãy nhớ “điền chỗ trống trong một văn bản đã có”. Cách hình dung này giúp phân biệt mục tiêu học biểu diễn với việc sinh tiếp một câu mới.

RoBERTa là biến thể cải tiến được mô tả trong tài liệu khóa học: bỏ NSP và huấn luyện lâu hơn. Tài liệu cũng ghi nhận NSP đã bị bỏ vì không giúp nhiều. Điều đó không có nghĩa mọi bài toán quan hệ câu đều vô ích; chỉ nên hiểu rằng mục tiêu NSP không được giữ trong cách huấn luyện RoBERTa được mô tả ở đây.

> [!NOTE] Ghi chú
> Số tham số, gồm BERT-base 110 triệu, BERT-large 340 triệu và DistilBERT 66 triệu, là số theo tài liệu khóa học. Số đo thời gian và bộ nhớ phụ thuộc mô hình, phiên bản thư viện và phần cứng.

### Giới hạn của thiết kế

Encoder hai chiều rất thuận lợi khi toàn bộ văn bản đầu vào đã có sẵn. Nhưng đầu ra biểu diễn không tự động là một câu trả lời sinh ra hay một câu chuyện hoàn chỉnh. QA trích xuất, chẳng hạn, chọn đoạn văn bản chứa câu trả lời; nó không nhất thiết sáng tác câu trả lời ngoài đoạn ấy. Nếu mục tiêu là sinh văn bản tuần tự, cần xét mô hình được thiết kế cho mục tiêu đó.

> [!WARNING] Cảnh báo
> Đừng suy ra rằng “hiểu tốt” đồng nghĩa với “sinh tốt”. Chọn mô hình theo đầu ra cần có: nhãn phân loại, vị trí thực thể, vị trí câu trả lời hay chuỗi văn bản mới.

## 7. Ví dụ minh họa

Giả sử ta muốn minh họa hai mục tiêu tiền huấn luyện bằng các câu về một thư viện.

**Bước 1 — Tạo ví dụ MLM.** Câu ban đầu: “Mai mượn sách ở thư viện”. Ta thay “sách” bằng dấu che: “Mai mượn [MASK] ở thư viện”. BERT dùng cả “mượn” phía trước và “ở thư viện” phía sau để dự đoán từ phù hợp. Đây là ví dụ minh họa, không phải kết quả chạy mô hình.

**Bước 2 — Tạo cặp NSP có quan hệ nối tiếp.** Câu thứ nhất: “Mai bước vào thư viện”. Câu thứ hai: “Bạn ấy tìm một cuốn sách”. Hai câu tạo thành một diễn tiến tự nhiên, nên nhãn trong bài toán NSP là “có”.

**Bước 3 — Tạo cặp NSP không liên quan.** Giữ câu thứ nhất, nhưng dùng câu thứ hai: “Ngoài khơi có một cơn bão”. Câu thứ hai không tiếp nối nội dung câu đầu, nên nhãn minh họa là “không”.

**Bước 4 — Phân biệt điều được học.** Ví dụ MLM hỏi từ nào hợp ở vị trí bị che; NSP hỏi quan hệ tiếp nối giữa hai câu. Hai câu hỏi huấn luyện khác nhau, dù cùng đóng góp vào việc học biểu diễn văn bản.

## 8. Thực hành

Giả sử một nhóm cần chọn nền tảng mô hình cho bốn tác vụ: (1) sinh truyện mới, (2) phân loại thư rác, (3) tìm tên người trong văn bản, (4) tìm vị trí câu trả lời trong đoạn văn. Tác vụ nào phù hợp trực tiếp với BERT? Hãy tự phân loại trước rồi xem lời giải.

- [ ] Chọn tác vụ phù hợp với mục tiêu encoder của BERT.
- [ ] Phân biệt tác vụ cần nhãn hoặc trích xuất với tác vụ cần sinh văn bản.
- [ ] Nêu lý do cho từng lựa chọn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

BERT phù hợp trực tiếp với (2) phân loại thư rác, (3) nhận dạng tên người, và (4) QA trích xuất. Các tác vụ này phân loại văn bản, phát hiện thực thể hoặc tìm vị trí câu trả lời trong đoạn đã cho. Tác vụ (1) sinh truyện cần tạo chuỗi văn bản mới; đó không phải mục tiêu chính của BERT encoder-only.

</details>

## 9. Những lỗi thường gặp

- **Nhầm BERT với mô hình sinh văn bản** — BERT tạo biểu diễn hai chiều để hiểu văn bản; sinh truyện không phải mục tiêu trực tiếp của nó.
- **Nhầm MLM với NSP** — MLM đoán token bị che; NSP xét câu thứ hai có theo sau câu thứ nhất không.
- **Nhầm QA trích xuất với trả lời tự do** — QA trích xuất chọn vị trí câu trả lời trong đoạn, thay vì mặc định viết câu mới.
- **Nhầm nhiều tham số hơn với luôn tốt hơn** — quy mô không tự quyết định mức phù hợp; cần xét tác vụ và tài nguyên.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích “hai chiều” bằng một ví dụ trong đó từ phía sau làm rõ nghĩa của từ phía trước.
2. Hãy mô tả MLM mà không dùng định nghĩa học thuộc lòng.
3. Hãy so sánh câu hỏi mà MLM và NSP lần lượt đặt ra.
4. Hãy nêu vì sao BERT hợp với nhận dạng thực thể nhưng không phải lựa chọn trực tiếp để sinh truyện.

## 11. Câu hỏi ôn tập

### Câu 1

BERT ra mắt năm nào và do tổ chức nào giới thiệu?

A. Năm 2018, Google  
B. Năm 2018, một nhóm nghiên cứu độc lập  
C. Năm 2020, Google  
D. Năm 2017, một trường đại học  

**Đáp án:** A. **Giải thích:** Tài liệu khóa học nêu BERT ra mắt năm 2018 bởi Google. Các phương án còn lại thay đổi năm hoặc tổ chức.

### Câu 2

MLM huấn luyện BERT làm gì?

A. Sắp xếp toàn bộ văn bản theo độ dài câu  
B. Đoán token đã bị che dựa trên ngữ cảnh xung quanh  
C. Viết tiếp một đoạn văn từ đầu câu  
D. Dịch mọi câu đầu vào sang ngôn ngữ khác bằng dữ liệu song song  

**Đáp án:** B. **Giải thích:** MLM che một số token rồi yêu cầu mô hình dự đoán chúng. Các lựa chọn kia mô tả tác vụ khác.

### Câu 3

Trong NSP, mô hình cần xác định điều gì?

A. Token nào có tần suất cao nhất trong kho dữ liệu  
B. Câu thứ nhất có chứa tên tổ chức hay không  
C. Câu thứ hai có theo sau câu thứ nhất hay không  
D. Từ nào trong câu cần được dịch  

**Đáp án:** C. **Giải thích:** NSP xét quan hệ tiếp nối giữa hai câu. Các đáp án khác không phải mục tiêu NSP.

### Câu 4

Đặc điểm nào mô tả đúng BERT? (chọn nhiều)

A. Dùng encoder và biểu diễn ngữ cảnh hai chiều  
B. Được thiết kế chủ yếu để sinh truyện từng token  
C. Có thể dùng làm nền cho phân loại văn bản  
D. Có thể hỗ trợ QA trích xuất bằng cách xác định vị trí câu trả lời  

**Đáp án:** A, C, D. **Giải thích:** BERT là encoder hai chiều và phù hợp với phân loại cũng như trích xuất câu trả lời. Sinh truyện không phải mục tiêu chính của thiết kế này.

### Câu 5

Đúng hay sai: Trong QA trích xuất, BERT xác định vị trí bắt đầu và kết thúc của câu trả lời trong văn bản.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** QA trích xuất chọn đoạn vị trí câu trả lời trong văn bản đầu vào. Nó khác với việc sinh một câu trả lời tự do.

### Câu 6

Biến thể nào bỏ NSP và được mô tả là huấn luyện lâu hơn?

A. DistilBERT  
B. BERT-base  
C. BERT-large  
D. RoBERTa  

**Đáp án:** D. **Giải thích:** RoBERTa được mô tả là bỏ NSP và huấn luyện lâu hơn. Các biến thể còn lại không được gắn đặc điểm đó ở đây.

### Câu 7

Vì sao ngữ cảnh hai chiều giúp diễn giải từ “bank” trong cụm “bank of the river”?

**Đáp án:** Từ “river” ở phía sau gợi nghĩa bờ sông, còn các từ ở phía trước cũng cung cấp manh mối. BERT có thể kết hợp cả hai phía để tạo biểu diễn phù hợp với câu.

## 12. Tóm tắt kiến thức

- BERT ra mắt năm 2018 bởi Google; tên gọi mô tả biểu diễn hai chiều từ encoder Transformer.
- BERT dùng encoder-only, đọc ngữ cảnh hai phía để hiểu và biểu diễn văn bản.
- MLM đoán token bị che; NSP dự đoán câu thứ hai có theo sau câu thứ nhất hay không.
- Các ứng dụng gồm phân loại, NER, QA trích xuất và so sánh độ tương đồng ngữ nghĩa.
- BERT-base, BERT-large, RoBERTa và DistilBERT khác nhau về quy mô hoặc cách huấn luyện; chọn theo tác vụ và tài nguyên.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- BERT
- Masked Language Modeling
- Next Sentence Prediction
- RoBERTa
- DistilBERT

## 14. Bài học tiếp theo

Tiếp tục với [GPT: mô hình chỉ decoder dự đoán từ kế tiếp](./02-gpt-mo-hinh-chi-decoder-sinh-van-ban.md) để xem một thiết kế Transformer hướng tới việc sinh chuỗi văn bản mới.
