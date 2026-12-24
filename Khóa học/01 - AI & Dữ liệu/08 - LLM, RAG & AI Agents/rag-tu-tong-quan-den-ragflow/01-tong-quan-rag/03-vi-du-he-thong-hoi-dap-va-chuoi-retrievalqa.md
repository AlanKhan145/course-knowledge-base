---
id: "rag-flow--03"
title: "Ví dụ hệ thống hỏi đáp và chuỗi RetrievalQA"
description: "Mô tả được luồng hỏi đáp RAG và vận dụng các thành phần truy xuất, ngữ cảnh cùng mô hình tạo câu trả lời."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "retrievalqa", "hoi-dap"]
objectives:
  - "Giải thích được các bước của hệ thống hỏi đáp dựa trên truy xuất."
  - "Phân biệt được vai trò của retriever, vector database và mô hình ngôn ngữ."
  - "Mô tả được cách kết nối truy xuất với tạo sinh trong Retrieval QA Chain."
  - "Vận dụng quy trình để xác định đầu vào, ngữ cảnh và câu trả lời trong một tình huống cụ thể."
prerequisites:
  - "Chia văn bản, embeddings và vector store"
assessment: true
---

# Ví dụ hệ thống hỏi đáp và chuỗi RetrievalQA

> [!SUMMARY] Tóm tắt nhanh
> Bài này theo dõi một câu hỏi từ lúc người dùng gửi đến lúc hệ thống tìm tài liệu và tạo câu trả lời dựa trên chúng. Hiểu rõ từng bước giúp bạn biết lỗi nằm ở dữ liệu, truy xuất hay cách mô hình tổng hợp.

## 1. Tổng quan

Một hệ thống hỏi đáp thường cần trả lời dựa trên tài liệu mà mô hình ngôn ngữ chưa được huấn luyện cùng hoặc không thể tự nhớ chính xác. RAG kết hợp tìm kiếm tài liệu với khả năng tạo văn bản để đưa thông tin liên quan vào ngữ cảnh trước khi trả lời. Bài này nối kiến thức về chia văn bản, embeddings và vector store với một quy trình hỏi đáp hoàn chỉnh. Đây là bước chuẩn bị cho các bài tiếp theo về pipeline dùng FAISS và cách cài đặt từng thành phần.

## 2. Mục tiêu học tập

- [ ] Giải thích được các bước của hệ thống hỏi đáp dựa trên truy xuất.
- [ ] Phân biệt được vai trò của retriever, vector database và mô hình ngôn ngữ.
- [ ] Mô tả được cách kết nối truy xuất với tạo sinh trong Retrieval QA Chain.
- [ ] Vận dụng quy trình để xác định đầu vào, ngữ cảnh và câu trả lời trong một tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Chia văn bản, embeddings và vector store](./02-chia-van-ban-embeddings-va-vector-store.md). Cần nhớ rằng embedding biểu diễn nội dung dưới dạng vector để so sánh ý nghĩa, còn vector store lưu vector cùng thông tin tài liệu để tìm kiếm. Kết quả truy xuất là tài liệu được chọn làm ngữ cảnh, chứ chưa phải câu trả lời cuối cùng.

## 4. Thử đoán trước

1. Nếu hệ thống tìm nhầm đoạn tài liệu, mô hình có thể tự sửa lỗi đó không?
2. Vì sao cần truy xuất dữ liệu trước khi gọi mô hình tạo câu trả lời?
3. Khi câu trả lời sai, bạn sẽ kiểm tra thành phần nào đầu tiên?

## 5. Kiến thức cốt lõi

### 5.1. Hệ thống Retrieval Q&A

**Retrieval Question Answering** (hỏi đáp dựa trên truy xuất) là cách tổ chức hệ thống để tìm thông tin liên quan đến câu hỏi rồi dùng thông tin đó hỗ trợ việc trả lời. Với RAG, mô hình ngôn ngữ lớn (Large Language Model, LLM) nhận thêm ngữ cảnh từ dữ liệu bên ngoài trước khi tạo câu trả lời. Điều này giúp câu trả lời gắn với nội dung tài liệu và có thể dựa vào dữ liệu được cập nhật riêng, thay vì chỉ dựa vào kiến thức đã học trong quá trình huấn luyện.

### 5.2. Luồng xử lý từ dữ liệu đến câu trả lời

Quy trình có hai thời điểm. Trước khi có câu hỏi, hệ thống thu thập dữ liệu từ nguồn thông tin, chuyển văn bản thành embeddings rồi lưu embeddings trong **vector database** (cơ sở dữ liệu vector). Khi người dùng hỏi, hệ thống truy xuất tài liệu liên quan, đưa chúng vào lời nhắc và gọi mô hình ngôn ngữ để tạo câu trả lời dựa trên tài liệu đó.

```mermaid
flowchart TD
A["Nguồn thông tin"] --> B["Văn bản và embeddings"]
B --> C["Vector database"]
D["Câu hỏi người dùng"] --> E["Truy xuất tài liệu liên quan"]
C --> E
E --> F["Ngữ cảnh cho mô hình"]
F --> G["Mô hình ngôn ngữ"]
G --> H["Câu trả lời"]
```

Hai việc ở đầu luồng là chuẩn bị kho dữ liệu; các bước sau diễn ra cho từng câu hỏi. Nếu nội dung thay đổi, kho cần được cập nhật phù hợp. Khi hỏi, hệ thống thường biến câu hỏi thành biểu diễn có thể so sánh với vector tài liệu và chọn những đoạn gần về ngữ nghĩa.

### 5.3. Các thành phần có trách nhiệm khác nhau

**Retriever** (bộ truy xuất) nhận câu hỏi và trả về các đoạn phù hợp từ kho. Vector database lưu và hỗ trợ tìm kiếm các vector; nó không tự viết câu trả lời. Mô hình ngôn ngữ đọc câu hỏi cùng ngữ cảnh được chọn để tổng hợp câu trả lời. Việc nối những thành phần này thành một luồng xử lý thường được gọi là **Retrieval QA Chain** (chuỗi hỏi đáp có truy xuất).

| Thành phần | Nhận vào | Trả ra hoặc thực hiện | Câu hỏi kiểm tra khi lỗi |
|---|---|---|---|
| Kho dữ liệu và vector database | Tài liệu đã biểu diễn thành vector | Lưu dữ liệu để tìm kiếm | Tài liệu cần thiết đã được đưa vào kho chưa? |
| Retriever | Câu hỏi | Các đoạn được chọn làm ngữ cảnh | Đoạn tìm được có liên quan không? |
| Mô hình ngôn ngữ | Câu hỏi và ngữ cảnh | Câu trả lời bằng ngôn ngữ tự nhiên | Câu trả lời có được hỗ trợ bởi ngữ cảnh không? |

### 5.4. RetrievalQA là tên một kiểu chuỗi

Trong tài liệu LangChain cũ, `RetrievalQA` thường chỉ chuỗi kết hợp retriever với mô hình trả lời. Tên này hữu ích để hiểu ý tưởng: lấy dữ liệu trước, hỏi mô hình sau. API cụ thể đã thay đổi qua các phiên bản; khi xây dựng dự án, cần xem tài liệu phù hợp với phiên bản đang dùng. Dù dùng API nào, trách nhiệm cốt lõi vẫn là nối truy xuất với bước tạo sinh.

### 5.5. RAG không đảm bảo câu trả lời đúng

Truy xuất tốt làm tăng cơ hội mô hình nhận đúng căn cứ, nhưng không bảo đảm tuyệt đối rằng câu trả lời chính xác. Dữ liệu có thể thiếu hoặc cũ; truy vấn có thể tìm sai đoạn; mô hình có thể hiểu sai hoặc suy diễn quá nội dung. Vì vậy, cần kiểm tra chất lượng truy xuất và chất lượng câu trả lời như hai việc liên quan nhưng riêng biệt.

## 6. Giải thích chi tiết

RAG giải quyết tình huống thông tin cần dùng nằm trong tài liệu riêng, tài liệu nội bộ hoặc nội dung thay đổi sau khi mô hình được huấn luyện. Thay vì nhét toàn bộ kho vào mỗi lời nhắc, hệ thống tìm một số đoạn có liên quan cho câu hỏi hiện tại. Mô hình sau đó dùng phần ngữ cảnh được chọn để tạo câu trả lời. Truy xuất vì thế quyết định một phần quan trọng: nếu đoạn đúng không xuất hiện trong ngữ cảnh, mô hình khó dựa vào nó.

Một chuỗi hỏi đáp có thể được xem như đường đi của dữ liệu: câu hỏi đến retriever; retriever trả về các đoạn; các đoạn được ghép với câu hỏi thành đầu vào cho mô hình; mô hình sinh câu trả lời. Các tích hợp nâng cao có thể thêm lớp xử lý trước hoặc sau truy xuất, chẳng hạn biến đổi truy vấn, lọc tài liệu hoặc sắp xếp lại kết quả. Những lớp bổ sung này có thể cải thiện hiệu suất, độ chính xác truy xuất và mức phù hợp với truy vấn, nhưng cũng làm pipeline phức tạp hơn và cần được đánh giá.

> [!TIP] Mẹo
> Khi dò lỗi, lưu hoặc quan sát danh sách đoạn mà retriever trả về trước. Nếu đoạn không phù hợp, hãy xem dữ liệu, cách chia đoạn và truy xuất; nếu đoạn đúng nhưng câu trả lời lệch, hãy xem cách tạo prompt và cách mô hình dùng ngữ cảnh.

> [!WARNING] Cảnh báo
> Không nên xem câu trả lời trôi chảy là bằng chứng rằng hệ thống đã tìm đúng tài liệu. Hãy kiểm tra xem nội dung trả lời có căn cứ trong các đoạn được truy xuất hay không.

> [!NOTE] API cũ
> `RetrievalQA` là tên API quen thuộc trong các ví dụ LangChain trước đây. Ý tưởng chuỗi vẫn có giá trị, nhưng không nên giả định đoạn mã dùng tên này chạy được với mọi phiên bản hiện tại.

Xây dựng chuỗi truy xuất hỏi đáp là một phần trong hành trình học RAG: mục tiêu dài hơn là triển khai pipeline hoàn chỉnh, kết nối từ truy xuất đến tạo câu trả lời, rồi áp dụng với thư viện LangChain trong ứng dụng thực tế. Các phần tiếp theo của khóa học sẽ đi vào pipeline, FAISS, tích hợp nâng cao và tối ưu hóa.

## 7. Ví dụ minh họa

Giả sử một nhóm hỗ trợ có tài liệu hướng dẫn đổi mật khẩu. Người dùng hỏi: “Tôi cần làm gì nếu quên mật khẩu?”

1. Nhóm đưa tài liệu hướng dẫn vào kho. Văn bản được chia thành các đoạn phù hợp, chuyển thành embeddings và lưu trong vector database. Lý do: truy xuất cần một biểu diễn có thể tìm kiếm, không chỉ một tập văn bản rời rạc.
2. Người dùng gửi câu hỏi. Retriever tìm đoạn nói về quy trình đặt lại mật khẩu. Lý do: câu hỏi được so sánh theo ý nghĩa, nên đoạn có cách diễn đạt khác vẫn có thể liên quan.
3. Hệ thống đưa câu hỏi và đoạn tìm được vào ngữ cảnh cho mô hình. Lý do: mô hình cần căn cứ cụ thể để trả lời theo tài liệu.
4. Mô hình diễn đạt lại các bước có trong đoạn. Nếu đoạn chỉ nói “liên hệ bộ phận hỗ trợ” thì câu trả lời không nên tự bịa thêm một địa chỉ hay quy trình khác.
5. Người vận hành xem lại đoạn đã truy xuất nếu câu trả lời sai. Nếu đoạn sai, điều tra truy xuất; nếu đoạn đúng nhưng câu sai, điều tra bước tạo sinh.

Đó là một Retrieval QA Chain ở mức khái niệm: kết nối khâu tìm tài liệu và khâu tạo câu trả lời, không đồng nghĩa với một API hoặc một cơ sở dữ liệu cụ thể.

## 8. Thực hành

Tình huống: một thư viện có tài liệu quy định mượn sách. Người dùng hỏi “Tôi có thể gia hạn sách bằng cách nào?” Hãy viết ra các thành phần và dữ liệu đi qua từng bước, rồi ghi một cách kiểm tra nếu câu trả lời không đúng.

- [ ] Nêu dữ liệu cần chuẩn bị trước khi có câu hỏi.
- [ ] Nêu việc retriever làm khi nhận câu hỏi.
- [ ] Nêu thông tin nào được gửi cho mô hình.
- [ ] Phân biệt cách điều tra khi truy xuất sai và khi mô hình trả lời sai dù đoạn truy xuất đúng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tài liệu quy định được chuyển thành embeddings và lưu trong vector database. Khi nhận câu hỏi, retriever tìm đoạn nói về gia hạn. Hệ thống gửi câu hỏi cùng đoạn đó cho mô hình để tạo câu trả lời. Nếu đoạn không nói về gia hạn, kiểm tra kho, cách chia đoạn và truy xuất; nếu đoạn đúng mà câu trả lời sai, kiểm tra prompt và cách mô hình diễn giải ngữ cảnh.

</details>

## 9. Những lỗi thường gặp

- **Nhầm vector database với mô hình trả lời** — cơ sở dữ liệu lưu và hỗ trợ tìm kiếm vector; mô hình ngôn ngữ tạo câu trả lời.
- **Nhầm truy xuất với tạo sinh** — retriever chọn đoạn liên quan; mô hình diễn đạt câu trả lời từ câu hỏi và ngữ cảnh.
- **Nhầm có tài liệu với có căn cứ** — tài liệu phải được truy xuất và đưa vào ngữ cảnh thì mới hỗ trợ câu trả lời hiện tại.
- **Nhầm RetrievalQA là tên gọi bất biến** — đây là tên API quen thuộc trong tài liệu cũ; kiểm tra phiên bản LangChain trước khi dùng mã.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao hệ thống cần truy xuất trước khi tạo câu trả lời.
2. Hãy mô tả công việc khác nhau của retriever và mô hình ngôn ngữ.
3. Hãy nêu các bước chuẩn bị dữ liệu trước khi có câu hỏi.
4. Hãy giải thích bạn sẽ phân biệt lỗi truy xuất và lỗi tạo sinh như thế nào.

## 11. Câu hỏi ôn tập

### Câu 1

Trong hệ thống Retrieval Q&A, việc nào diễn ra khi người dùng đã gửi câu hỏi?

A. Thu thập toàn bộ dữ liệu internet và huấn luyện lại mô hình.  
B. Truy xuất các đoạn liên quan rồi đưa chúng vào ngữ cảnh cho mô hình.  
C. Xóa các embeddings cũ trước khi tạo câu trả lời.  
D. Chỉ gửi câu hỏi cho vector database để cơ sở dữ liệu viết câu trả lời.  

**Đáp án:** B. **Giải thích:** Retriever tìm đoạn liên quan và đưa kết quả làm ngữ cảnh; các lựa chọn còn lại nhầm vai trò hoặc mô tả việc không thuộc luồng hỏi đáp thông thường.

### Câu 2

Thành phần nào có nhiệm vụ tạo câu trả lời bằng ngôn ngữ tự nhiên từ câu hỏi và ngữ cảnh?

A. Bộ chia văn bản.  
B. Vector database.  
C. Retriever.  
D. Mô hình ngôn ngữ.  

**Đáp án:** D. **Giải thích:** Mô hình ngôn ngữ tạo câu trả lời; các thành phần khác chuẩn bị, lưu hoặc tìm tài liệu.

### Câu 3

Vì sao dữ liệu được chuyển thành embeddings và lưu trong vector database trước khi người dùng đặt câu hỏi?

A. Để hệ thống có thể tìm tài liệu theo mức độ liên quan về ngữ nghĩa khi truy vấn đến.  
B. Để thay thế hoàn toàn bước tạo sinh của mô hình.  
C. Để biến mọi đoạn văn thành câu trả lời hoàn chỉnh ngay khi nạp.  
D. Để không cần giữ nội dung văn bản làm ngữ cảnh.  

**Đáp án:** A. **Giải thích:** Embeddings giúp biểu diễn nội dung phục vụ tìm kiếm; vector database không tạo câu trả lời và mô hình vẫn cần ngữ cảnh văn bản phù hợp.

### Câu 4

Một người dùng hỏi về gia hạn sách. Retriever trả về đúng đoạn quy định, nhưng mô hình lại nói sai điều kiện gia hạn. Nên kiểm tra điều gì trước?

A. Chỉ số lượng tài liệu trên internet.  
B. Việc vector database có tự sinh câu trả lời hay không.  
C. Prompt và cách mô hình sử dụng ngữ cảnh đã truy xuất.  
D. Việc embeddings có phải là văn bản thuần hay không.  

**Đáp án:** C. **Giải thích:** Khi đoạn truy xuất đúng mà câu trả lời sai, cần xem bước tạo sinh và cách cung cấp ngữ cảnh; lỗi tìm kiếm không phải nghi vấn đầu tiên.

### Câu 5

Retrieval QA Chain kết hợp những công việc nào? (chọn nhiều)

A. Tự động huấn luyện lại LLM mỗi lần có câu hỏi.  
B. Truy xuất tài liệu liên quan từ kho dữ liệu.  
C. Tạo câu trả lời dựa trên câu hỏi và tài liệu được chọn.  
D. Đảm bảo mọi câu trả lời luôn chính xác mà không cần kiểm tra.  

**Đáp án:** B, C. **Giải thích:** Chuỗi kết nối truy xuất với tạo sinh; nó không mặc định huấn luyện lại mô hình và không bảo đảm tuyệt đối độ chính xác.

### Câu 6

Đúng hay sai: Nếu một đoạn tài liệu đã có trong vector database thì mô hình chắc chắn đã dùng đoạn đó để trả lời mọi câu hỏi liên quan.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tài liệu phải được retriever chọn và đưa vào ngữ cảnh của câu hỏi cụ thể; chỉ lưu trong kho không đồng nghĩa đã được mô hình sử dụng.

### Câu 7

API `RetrievalQA` trong tài liệu LangChain cũ nên được hiểu như thế nào khi đọc một ví dụ hiện nay?

**Đáp án:** Đây là tên của một kiểu chuỗi kết hợp truy xuất với bước hỏi mô hình trong API cũ. Ý tưởng pipeline vẫn hữu ích, nhưng cần kiểm tra API của phiên bản LangChain đang sử dụng trước khi áp dụng mã.

## 12. Tóm tắt kiến thức

- Hệ thống hỏi đáp RAG chuẩn bị dữ liệu bằng cách chuyển văn bản thành embeddings và lưu trong vector database.
- Khi có câu hỏi, retriever chọn các đoạn liên quan để làm ngữ cảnh.
- Mô hình ngôn ngữ dùng câu hỏi và ngữ cảnh để tạo câu trả lời; nó không thay thế kho dữ liệu hay retriever.
- Retrieval QA Chain nối truy xuất với tạo sinh; tên `RetrievalQA` thuộc các ví dụ/API LangChain cũ.
- Cần kiểm tra cả độ phù hợp của đoạn truy xuất lẫn mức độ câu trả lời bám theo đoạn đó.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow
- Retrieval-Augmented Generation; LangChain Retrieval; FAISS

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Tổng quan RAG](./04-on-tap-tong-quan-rag.md) để củng cố các khái niệm trước khi chuyển sang pipeline RAG với FAISS.
