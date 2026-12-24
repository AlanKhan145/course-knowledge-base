---
id: "rag-flow--06"
title: "FAISS, chuỗi hỏi đáp và ứng dụng của RAG"
description: "Giải thích cách embeddings và FAISS hỗ trợ truy xuất ngữ nghĩa, đồng thời mô tả cách ghép retriever với mô hình ngôn ngữ thành chuỗi hỏi đáp."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "faiss", "retrieval-qa"]
objectives:
  - "Giải thích cách chuyển đoạn văn bản và câu hỏi thành vector để tìm kiếm ngữ nghĩa."
  - "Mô tả vai trò của FAISS, vector store, retriever và mô hình ngôn ngữ trong chuỗi hỏi đáp."
  - "So sánh truy xuất Top-1 với truy xuất nhiều đoạn và nêu giới hạn của từng lựa chọn."
  - "Vận dụng pipeline RAG để phân tích một tình huống ứng dụng cụ thể."
prerequisites:
  - "Kiến trúc pipeline: retriever và generator"
assessment: true
---

# FAISS, chuỗi hỏi đáp và ứng dụng của RAG

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối biểu diễn văn bản bằng vector với retriever và mô hình ngôn ngữ để tạo câu trả lời có căn cứ. Hiểu từng bước giúp chọn số đoạn truy xuất phù hợp và nhận ra giới hạn của tìm kiếm ngữ nghĩa.

## 1. Tổng quan

Ở bài trước, ta phân biệt retriever với generator: một bên tìm ngữ cảnh, bên kia tạo câu trả lời. Bài này đi sâu vào cách biểu diễn đoạn văn và câu hỏi thành vector, lưu các vector bằng FAISS, rồi kết nối chúng thành chuỗi hỏi đáp. Bạn sẽ thấy vì sao tìm kiếm theo ý nghĩa có thể tìm được đoạn hữu ích dù cách dùng từ khác nhau. Cuối cùng, ta áp dụng góc nhìn này vào nội dung và hỗ trợ kỹ thuật.

## 2. Mục tiêu học tập

- [ ] Giải thích cách chuyển đoạn văn bản và câu hỏi thành vector để tìm kiếm ngữ nghĩa.
- [ ] Mô tả vai trò của FAISS, vector store, retriever và mô hình ngôn ngữ trong chuỗi hỏi đáp.
- [ ] So sánh truy xuất Top-1 với truy xuất nhiều đoạn và nêu giới hạn của từng lựa chọn.
- [ ] Vận dụng pipeline RAG để phân tích một tình huống ứng dụng cụ thể.

## 3. Kiến thức cần chuẩn bị

Bài này tiếp nối [Kiến trúc pipeline: retriever và generator](./01-kien-truc-pipeline-retriever-va-generator.md). Cần nhớ retriever chịu trách nhiệm lấy nội dung liên quan, còn generator dùng ngữ cảnh để trả lời. Một **embedding** (vector biểu diễn) là dãy số mã hóa đặc trưng ngữ nghĩa của văn bản; các vector gần nhau theo phép đo đã chọn thường biểu thị nội dung tương đồng.

## 4. Thử đoán trước

1. Nếu người hỏi dùng từ “hoàn tiền” nhưng tài liệu viết “trả lại khoản đã thanh toán”, tìm theo vector có thể giúp gì?
2. Nếu chỉ đưa một đoạn cho mô hình, câu trả lời có thể thiếu điều gì?
3. Vì sao một vector store cần cùng cách embedding cho tài liệu và câu hỏi?

## 5. Kiến thức cốt lõi

### 5.1. Từ tài liệu đến vector

Quy trình bắt đầu bằng việc chia tài liệu thành các đoạn nhỏ. Đoạn vừa đủ gọn giúp hệ thống truy xuất đúng phần cần dùng, thay vì đưa cả tài liệu dài vào một lần. Mỗi đoạn được một mô hình embeddings chuyển thành vector số, chẳng hạn minh họa dạng `[0.21, -0.44, 0.87, ...]`. Đây chỉ là ví dụ hình thức; các con số thực tế phụ thuộc mô hình.

Vector không phải bản tóm tắt dễ đọc của đoạn. Nó là biểu diễn toán học giúp hệ thống so sánh mức tương đồng. Khi có câu hỏi, hệ thống cũng chuyển câu hỏi thành vector, tìm các vector gần nhất trong kho, rồi lấy các đoạn gốc tương ứng làm **context** (ngữ cảnh) cho mô hình trả lời.

### 5.2. FAISS và vector store

**FAISS** là thư viện hỗ trợ tìm kiếm và so sánh vector hiệu quả. Trong ứng dụng LangChain, một vector store kết hợp văn bản tài liệu với embeddings và cấu trúc chỉ mục tìm kiếm. Ví dụ, embeddings có thể được tạo bằng `OpenAIEmbeddings`, sau đó các tài liệu và vector được đưa vào vector store dùng FAISS. Kết quả là khả năng **semantic search** (tìm kiếm ngữ nghĩa): hệ thống tìm nội dung gần về ý nghĩa thay vì chỉ dò từ khóa trùng khớp.

| Thành phần | Vai trò | Ví dụ dễ hình dung |
|---|---|---|
| Documents | Đoạn nội dung gốc được lưu | Hướng dẫn đổi trả |
| Embeddings | Vector đại diện cho đoạn và câu hỏi | Dãy số cho đoạn hướng dẫn |
| FAISS | Tìm vector phù hợp trong chỉ mục | Xác định các đoạn gần câu hỏi |
| Retriever | Giao diện nhận truy vấn và trả đoạn | Chọn các đoạn liên quan |
| Language model | Tạo câu trả lời từ câu hỏi và context | Diễn đạt chính sách thành câu trả lời |

### 5.3. Chuỗi hỏi đáp kết hợp retriever và generator

**Retrieval QA chain** (chuỗi hỏi đáp có truy xuất) nối bước truy xuất và bước sinh câu trả lời. Retriever lấy một hoặc nhiều đoạn từ vector store. Language model nhận câu hỏi cùng ngữ cảnh đó để tạo câu trả lời. **Prompt template** (mẫu lời nhắc) quy định cách trình bày đầu vào và hướng dẫn mô hình sử dụng context.

Trong LangChain, `vectorstore.as_retriever()` tạo retriever từ vector store. Tham số `search_kwargs={"k": 1}` yêu cầu lấy một kết quả gần nhất, tức **Top-1**. Một cách khởi tạo chuỗi từng được dùng là `RetrievalQA.from_chain_type()`. Đây là API đời cũ trong các ví dụ LangChain; ý tưởng cốt lõi vẫn là ghép retriever với mô hình ngôn ngữ. Với dự án mới, cần kiểm tra API hiện hành của phiên bản đang dùng.

### 5.4. Dòng xử lý tổng thể

```mermaid
flowchart LR
A["Tài liệu"] --> B["Chia đoạn"]
B --> C["Embeddings"]
C --> D["Vector store FAISS"]
E["Câu hỏi"] --> F["Embedding câu hỏi"]
F --> G["Retriever"]
D --> G
G --> H["Context"]
H --> I["Language model"]
I --> J["Câu trả lời"]
```

### 5.5. Ứng dụng

RAG có thể hỗ trợ tạo nội dung như bài blog, nội dung marketing và tài liệu truyền thông. Khi mô hình cần dựa vào thông tin chuyên biệt, retriever có thể lấy tài liệu liên quan trước khi mô hình viết bản nháp.

Trong hỗ trợ kỹ thuật, các ứng dụng gồm chatbot chăm sóc khách hàng, hỏi đáp tài liệu kỹ thuật và trợ lý tri thức nội bộ doanh nghiệp. Ở các trường hợp này, chất lượng câu trả lời chịu ảnh hưởng trực tiếp bởi chất lượng tài liệu, cách chia đoạn, embeddings, truy xuất và prompt.

## 6. Giải thích chi tiết

### Vì sao cần embedding cho câu hỏi?

Nếu tìm bằng từ khóa, “hoàn tiền” có thể không khớp trực tiếp với câu “khách hàng được trả lại khoản đã thanh toán”. Embedding giúp mô tả ngữ nghĩa để hệ thống có cơ hội tìm đoạn phù hợp dù từ ngữ khác nhau. Tuy nhiên, tìm kiếm vector không hiểu chắc chắn mọi sắc thái: câu hỏi mơ hồ, tài liệu thiếu hoặc từ viết tắt hiếm vẫn có thể làm kết quả kém.

### Top-1 có phải luôn tốt nhất?

Top-1 giảm lượng context đưa vào mô hình và có thể phù hợp khi mỗi câu hỏi thường được trả lời đầy đủ trong một đoạn. Nhưng nếu câu trả lời cần nối điều kiện ở nhiều đoạn, chỉ lấy một đoạn có thể bỏ sót thông tin. Tăng k có thể bổ sung ngữ cảnh, đồng thời cũng đưa thêm đoạn nhiễu hoặc trùng lặp. Vì vậy, k là lựa chọn thiết kế cần đánh giá trên câu hỏi và tài liệu thực tế.

> [!TIP] Chọn k hợp lý
> Bắt đầu bằng việc xác định câu trả lời thường nằm trong một đoạn hay cần tổng hợp nhiều phần. Sau đó kiểm tra các đoạn được truy xuất với một tập câu hỏi đại diện, thay vì mặc định Top-1 luôn đủ.

### Context không tự bảo đảm câu trả lời đúng

Retriever chỉ cung cấp đoạn có vẻ liên quan theo chỉ mục và cách đo tương đồng. Generator vẫn có thể hiểu sai, kết hợp sai hoặc thêm điều không có trong context. Prompt nên yêu cầu dựa vào tài liệu và nói rõ khi không tìm thấy căn cứ; hệ thống cũng nên giữ khả năng truy ngược câu trả lời về đoạn đã lấy.

> [!WARNING] Đừng nhầm tương đồng
> Vector gần nhau không đồng nghĩa hai đoạn có cùng sự thật hoặc cùng điều kiện áp dụng. Với chính sách, số liệu hay hướng dẫn quan trọng, cần kiểm tra nội dung đoạn và cách mô hình diễn giải.

### Dữ liệu và mô hình embedding phải nhất quán

Tài liệu được lập chỉ mục bằng một mô hình embedding, còn câu hỏi truy vấn cần được biểu diễn trong không gian tương thích. Thay mô hình có thể làm thay đổi ý nghĩa hình học của vector; khi đó cần tạo lại embeddings và chỉ mục phù hợp. Vector store cũng cần giữ liên kết tới văn bản gốc để có thể trả context, không chỉ trả dãy số.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có tài liệu gồm hai đoạn: đoạn A nói “Khách có thể trả lại sản phẩm trong thời hạn quy định nếu còn hóa đơn”; đoạn B mô tả cách vệ sinh sản phẩm. Người dùng hỏi: “Làm sao để được hoàn tiền khi mua hàng?”

1. **Chia đoạn:** Hai phần chính sách và chăm sóc được tách thành các đoạn riêng để tìm kiếm.
2. **Tạo embeddings:** Mô hình biến từng đoạn thành vector. Từ “hoàn tiền” trong câu hỏi có thể gần về ngữ nghĩa với “trả lại sản phẩm”, dù không trùng nguyên cụm từ.
3. **Truy xuất:** FAISS tìm vector đoạn gần vector câu hỏi. Nếu cấu hình Top-1, retriever chỉ trả đoạn A khi đoạn đó là kết quả gần nhất.
4. **Tạo câu trả lời:** Prompt hướng dẫn mô hình dựa trên đoạn A. Mô hình có thể nêu điều kiện còn hóa đơn và thời hạn quy định, nhưng không nên tự bịa số ngày cụ thể vì tài liệu không nêu số đó.

Lý do quy trình có ích là câu hỏi được nối với điều khoản liên quan trước khi sinh câu trả lời. Nếu chính sách có nhiều điều kiện nằm ở đoạn khác, cần tăng số đoạn hoặc cải thiện cách chia và truy xuất, sau đó đánh giá lại.

## 8. Thực hành

Thiết kế bằng lời một chuỗi hỏi đáp cho bộ tài liệu hướng dẫn sử dụng thiết bị. Nêu câu hỏi ví dụ, đoạn tài liệu có thể trả lời, vai trò của FAISS, retriever và mô hình ngôn ngữ. Chọn Top-1 hoặc nhiều đoạn và giải thích lựa chọn.

- [ ] Mô tả cách chia tài liệu thành đoạn có thể truy xuất.
- [ ] Nêu rõ tài liệu và câu hỏi đều được chuyển thành embeddings.
- [ ] Chỉ ra context nào được đưa cho mô hình.
- [ ] Nêu một rủi ro nếu chỉ lấy một đoạn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể chia hướng dẫn thành các đoạn theo chủ đề như khởi động, vệ sinh và xử lý lỗi. Tạo embeddings cho từng đoạn và lưu văn bản cùng vector trong vector store dùng FAISS. Khi người dùng hỏi cách xử lý lỗi, câu hỏi được embedding rồi retriever lấy các đoạn gần nhất. Nếu hướng dẫn lỗi thường tập trung trong một đoạn, Top-1 là điểm bắt đầu hợp lý; nếu phần nguyên nhân và các bước khắc phục tách nhau, nên lấy nhiều đoạn và kiểm tra nhiễu. Mô hình ngôn ngữ tạo câu trả lời dựa trên các đoạn được đưa vào context, còn prompt hướng dẫn cách trả lời và cách nêu thiếu căn cứ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm embedding với văn bản tóm tắt** — embedding là vector số để so sánh, còn văn bản gốc vẫn cần lưu để làm context.
- **Nhầm FAISS với mô hình ngôn ngữ** — FAISS hỗ trợ tìm vector; mô hình ngôn ngữ diễn đạt câu trả lời.
- **Nhầm Top-1 với câu trả lời chắc chắn nhất** — Top-1 chỉ là một kết quả truy xuất theo tiêu chí tìm kiếm, không bảo đảm đúng hoặc đủ.
- **Nhầm semantic search với tìm từ khóa** — semantic search so sánh biểu diễn ngữ nghĩa, nhưng vẫn có thể bỏ sót khi tài liệu hoặc embeddings không phù hợp.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả bằng lời cách một đoạn tài liệu trở thành context cho câu trả lời.
2. Vì sao câu hỏi cũng cần chuyển thành vector trước khi tìm kiếm?
3. Khi nào bạn sẽ cân nhắc lấy nhiều hơn một đoạn?
4. Hãy nêu một ứng dụng RAG và giải thích dữ liệu nào cần truy xuất để hỗ trợ nó.

## 11. Câu hỏi ôn tập

### Câu 1

Trong chuỗi RAG, embeddings của đoạn văn bản chủ yếu giúp hệ thống làm gì?

A. So sánh mức tương đồng giữa đoạn và truy vấn trong không gian vector  
B. Chuyển đoạn thành câu trả lời cuối cùng để hiển thị  
C. Thay thế hoàn toàn việc lưu nội dung văn bản gốc  
D. Bảo đảm mô hình không thể tạo thông tin ngoài tài liệu  

**Đáp án:** A. **Giải thích:** Embeddings biểu diễn văn bản bằng vector để so sánh ngữ nghĩa. Chúng không sinh câu trả lời, không thay văn bản gốc và không bảo đảm tuyệt đối hành vi của mô hình.

### Câu 2

Thành phần nào trong ví dụ LangChain đóng vai trò tìm đoạn từ vector store?

A. Prompt template  
B. Retriever được tạo từ `vectorstore.as_retriever()`  
C. Language model  
D. Bộ chia đoạn  

**Đáp án:** B. **Giải thích:** Retriever lấy các đoạn phù hợp từ vector store. Prompt định dạng hướng dẫn, language model tạo câu trả lời, còn bộ chia đoạn chuẩn bị tài liệu trước lập chỉ mục.

### Câu 3

Cấu hình `search_kwargs={"k": 1}` có nghĩa gì?

A. Tạo một vector cho toàn bộ tài liệu  
B. Gọi mô hình ngôn ngữ đúng một lần  
C. Yêu cầu retriever lấy một kết quả gần nhất  
D. Giới hạn câu trả lời ở một từ  

**Đáp án:** C. **Giải thích:** k bằng 1 yêu cầu lấy một kết quả truy xuất, còn gọi là Top-1. Nó không quy định số vector của tài liệu, số lần gọi mô hình hay độ dài câu trả lời.

### Câu 4

FAISS trong pipeline RAG thường đảm nhiệm nhiệm vụ nào?

A. Soạn prompt dựa trên vai trò người dùng  
B. Viết câu trả lời tự nhiên từ tài liệu  
C. Chia văn bản thành các đoạn có độ dài phù hợp  
D. Hỗ trợ tìm kiếm và so sánh vector trong chỉ mục  

**Đáp án:** D. **Giải thích:** FAISS hỗ trợ tìm kiếm vector. Prompt, sinh câu trả lời và chia đoạn là các bước hoặc thành phần khác của pipeline.

### Câu 5

Chọn các nhận định đúng về chuỗi hỏi đáp RAG (chọn nhiều).

A. Retriever có thể lấy context từ vector store trước khi mô hình tạo câu trả lời.  
B. Prompt template có thể hướng dẫn mô hình sử dụng context như thế nào.  
C. Mọi cấu hình Top-1 đều bảo đảm đủ dữ kiện cho mọi câu hỏi.  
D. Vector store chỉ cần vector, không cần giữ liên kết tới nội dung gốc.  

**Đáp án:** A, B. **Giải thích:** Retriever đưa context vào luồng xử lý và prompt hướng dẫn cách sử dụng context. Top-1 có thể bỏ sót thông tin; để tạo câu trả lời có căn cứ, hệ thống cần truy xuất được văn bản gốc tương ứng.

### Câu 6

Đúng hay sai: Tìm kiếm ngữ nghĩa có thể trả về đoạn phù hợp dù câu hỏi và đoạn tài liệu không dùng đúng cùng một từ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Embeddings biểu diễn ngữ nghĩa nên có thể kết nối cách diễn đạt khác nhau. Khả năng này không bảo đảm mọi truy vấn đều tìm đúng.

### Câu 7

Giả sử chính sách đổi trả có điều kiện thời hạn ở một đoạn và điều kiện hóa đơn ở đoạn khác. Vì sao cấu hình Top-1 có thể không đủ?

**Đáp án:** Top-1 chỉ đưa một đoạn vào context, nên có thể lấy được thời hạn nhưng bỏ sót điều kiện hóa đơn hoặc ngược lại. Có thể thử truy xuất nhiều đoạn rồi kiểm tra xem chúng có đủ căn cứ và có bị nhiễu hay không.

## 12. Tóm tắt kiến thức

- Tài liệu được chia đoạn, chuyển thành embeddings và lưu cùng nội dung trong vector store.
- Câu hỏi cũng được embedding để tìm các đoạn gần về ngữ nghĩa.
- FAISS hỗ trợ tìm vector; retriever lấy các đoạn và language model tạo câu trả lời dựa trên context.
- Top-1 gọn nhưng có thể thiếu dữ kiện; lấy nhiều đoạn hơn cần cân bằng độ đủ và nhiễu.
- RAG có thể hỗ trợ tạo nội dung, chatbot khách hàng, hỏi đáp kỹ thuật và trợ lý tri thức nội bộ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow
- Embeddings, FAISS, vector store, Retrieval QA và prompt template

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Pipeline RAG với FAISS](./03-on-tap-pipeline-rag-voi-faiss.md) để củng cố cách các thành phần phối hợp và tự kiểm tra những lựa chọn thiết kế trong pipeline.
