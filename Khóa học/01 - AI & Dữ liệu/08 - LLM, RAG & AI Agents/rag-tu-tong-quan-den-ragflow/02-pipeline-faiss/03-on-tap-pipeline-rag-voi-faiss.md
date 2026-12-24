---
id: "rag-flow--07"
title: "Ôn tập: Pipeline RAG với FAISS"
description: "Hệ thống hóa pipeline RAG dùng FAISS và tự kiểm tra khả năng giải thích, lựa chọn thành phần, truy xuất ngữ nghĩa."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "faiss", "retrieval"]
objectives:
  - "Giải thích luồng dữ liệu từ câu hỏi đến câu trả lời trong pipeline RAG."
  - "Phân biệt retriever, generator, embedding và vector store."
  - "Mô tả vai trò của FAISS và cấu hình Top-1 trong truy xuất."
  - "Vận dụng kiến thức để phân tích tình huống hỏi đáp bằng tài liệu."
prerequisites:
  - "FAISS, chuỗi hỏi đáp và ứng dụng của RAG"
assessment: true
---

# Ôn tập: Pipeline RAG với FAISS

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối lại các bước từ chia tài liệu, tạo embedding, tìm đoạn liên quan đến sinh câu trả lời. Bạn sẽ dùng sơ đồ, thuật ngữ và câu hỏi để kiểm tra mình đã phân biệt đúng từng thành phần hay chưa.

## 1. Tổng quan

Module này xây dựng một pipeline RAG từ hai vai trò chính: retriever tìm thông tin phù hợp, generator dùng thông tin đó để trả lời. Dữ liệu văn bản được chia thành các đoạn, chuyển thành vector embedding và đưa vào FAISS để tìm kiếm theo mức độ tương đồng.

Khi có câu hỏi mới, hệ thống cũng chuyển câu hỏi thành vector, tìm các đoạn gần nghĩa trong vector store, rồi gửi câu hỏi cùng context cho mô hình ngôn ngữ. Cách làm này giúp câu trả lời dựa vào tài liệu bên ngoài, thay vì chỉ dựa trên kiến thức có trong quá trình huấn luyện mô hình.

Bài ôn tập giúp bạn nhìn toàn bộ luồng như một chuỗi nguyên nhân và kết quả. Nếu retriever lấy sai đoạn, generator có thể trả lời sai dù mô hình diễn đạt trôi chảy. Nếu hiểu đúng vai trò của mỗi khâu, bạn sẽ dễ đọc cấu hình, phát hiện lỗi và chuẩn bị cho phần thiết lập môi trường ở module sau.

## 2. Mục tiêu học tập

- [ ] Giải thích luồng từ tài liệu và câu hỏi đến câu trả lời.
- [ ] Phân biệt tìm kiếm tương đồng với tìm kiếm chỉ dựa trên từ khóa.
- [ ] Nêu được vai trò của FAISS, embedding, retriever và generator.
- [ ] Phân tích được ảnh hưởng của tham số Top-k trong ví dụ cấu hình.

## 3. Kiến thức cần chuẩn bị

Để ôn lại nền tảng của pipeline, hãy xem [Kiến trúc pipeline: retriever và generator](./01-kien-truc-pipeline-retriever-va-generator.md). Bài này giải thích hai thành phần và cách chúng phối hợp.

Tiếp đó, xem [FAISS, chuỗi hỏi đáp và ứng dụng của RAG](./02-faiss-chuoi-hoi-dap-va-ung-dung-cua-rag.md) để nối vector store với chuỗi hỏi đáp. Bài ôn tập kế thừa trực tiếp các khái niệm đó.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Tài liệu"] --> B["Chia thành chunks"]
B --> C["Embedding tài liệu"]
C --> D["FAISS vector store"]
E["Câu hỏi"] --> F["Embedding câu hỏi"]
F --> G["Retriever tìm tương đồng"]
D --> G
G --> H["Context liên quan"]
E --> I["Generator"]
H --> I
I --> J["Câu trả lời"]
```

Tài liệu đi qua bước chia đoạn để có thể truy xuất theo phần phù hợp, thay vì phải đưa nguyên tài liệu vào mọi lượt hỏi. Mỗi đoạn được biểu diễn bằng embedding và lưu trong FAISS.

Khi người dùng hỏi, câu hỏi cũng được biểu diễn thành vector. Retriever so sánh vector câu hỏi với các vector đã lưu để lấy những đoạn gần nhất về ngữ nghĩa.

Generator nhận câu hỏi cùng context được truy xuất rồi tạo câu trả lời. Vì vậy, retrieval và generation là hai trách nhiệm khác nhau, dù chúng cùng nằm trong một ứng dụng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Retrieval-Augmented Generation (RAG)** (tạo sinh có tăng cường truy xuất) | Kiến trúc kết hợp truy xuất đoạn tài liệu liên quan với việc dùng mô hình ngôn ngữ tạo câu trả lời dựa trên các đoạn đó. | Hỏi chính sách nghỉ phép, hệ thống tìm quy định rồi tóm tắt. |
| **Retrieval** (truy xuất) | Tìm các đoạn dữ liệu phù hợp với truy vấn của người dùng. | Chọn đoạn nói về điều kiện hoàn tiền. |
| **Generation** (tạo sinh) | Tạo văn bản đầu ra bằng mô hình ngôn ngữ. | Diễn đạt câu trả lời dựa trên câu hỏi và context. |
| **Retriever** (bộ truy xuất) | Thành phần tìm kiếm các đoạn tài liệu liên quan, thường dùng tìm kiếm tương đồng vector. | Lấy đoạn mô tả thời hạn bảo hành. |
| **Generator** (bộ tạo câu trả lời) | Thành phần dùng câu hỏi và context truy xuất được để tạo câu trả lời cuối cùng. | Tổng hợp điều kiện bảo hành thành lời đáp. |
| **Vector Similarity Search** (tìm kiếm tương đồng vector) | So sánh vector câu hỏi với vector tài liệu để tìm các biểu diễn gần nhau. | Câu hỏi “đổi hàng” có thể tìm đoạn nói “hoàn trả sản phẩm”. |
| **Embedding** (vector biểu diễn) | Biểu diễn số học của văn bản dưới dạng vector trong không gian nhiều chiều. | Một đoạn văn được biểu diễn như `[0.21, -0.44, 0.87, ...]`. |
| **Text chunk** (đoạn văn bản) | Phần nhỏ được tách ra từ tài liệu để xử lý và truy xuất. | Một mục hướng dẫn trong tài liệu dài. |
| **Vector store** (kho vector) | Nơi lưu vector embedding cùng dữ liệu cần thiết để truy xuất các đoạn tương ứng. | FAISS lưu vector của các đoạn tài liệu. |
| **FAISS (Facebook AI Similarity Search)** | Thư viện hỗ trợ lưu trữ và tìm kiếm tương đồng trên vector; trong pipeline, nó làm nền cho vector store. | Truy vấn vector câu hỏi để tìm đoạn gần nhất. |
| **Semantic search** (tìm kiếm ngữ nghĩa) | Tìm theo mức độ gần nhau về ý nghĩa, không chỉ theo sự trùng khớp từ khóa. | “phí giao hàng” có thể liên quan đến đoạn viết “chi phí vận chuyển”. |
| **OpenAIEmbeddings** | Thành phần tạo embedding cho văn bản trong ví dụ pipeline. | Dùng cùng một cách biểu diễn cho đoạn tài liệu và câu hỏi. |
| **RetrievalQA chain** (chuỗi hỏi đáp có truy xuất) | Chuỗi phối hợp mô hình ngôn ngữ với retriever để đưa context vào quá trình trả lời. | Tạo chuỗi bằng `RetrievalQA.from_chain_type()`. |
| **Language model** (mô hình ngôn ngữ) | Thành phần sinh câu trả lời dựa trên đầu vào và context được cung cấp. | Trả lời câu hỏi về tài liệu nội bộ. |
| **Prompt Template** (mẫu chỉ dẫn) | Cấu trúc chỉ dẫn quy định cách mô hình sử dụng câu hỏi và context để tạo câu trả lời. | Yêu cầu chỉ trả lời dựa trên các đoạn được cung cấp. |
| **Top-k** | Số lượng kết quả truy xuất được yêu cầu lấy về. | `search_kwargs = {"k": 1}` yêu cầu lấy một kết quả. |

Trong ví dụ cấu hình, `vectorstore.as_retriever()` chuyển vector store thành retriever để dùng trong chuỗi. `search_kwargs = {"k": 1}` đặt số kết quả cần lấy là một, tức Top-1. Đây chỉ là cấu hình của ví dụ; số đoạn phù hợp trong ứng dụng thực tế phụ thuộc câu hỏi, dữ liệu và mục tiêu.

Tên `RetrievalQA.from_chain_type()` thuộc API cũ của LangChain. Điều quan trọng khi ôn tập là hiểu trách nhiệm của chuỗi: gọi retriever, ghép context với câu hỏi và chuyển đầu vào cho mô hình ngôn ngữ. Cách viết API cụ thể có thể thay đổi theo phiên bản thư viện.

## 6. Ví dụ minh họa

**Câu khó về vai trò của FAISS:** Nếu FAISS tìm được các đoạn có vector gần với câu hỏi, điều đó chưa có nghĩa FAISS tự viết câu trả lời. FAISS phục vụ việc lưu và tìm vector; generator mới dùng câu hỏi cùng context để sinh văn bản. Do đó, phương án gán việc diễn đạt câu trả lời cho FAISS là nhầm nơi lưu/truy xuất với nơi tạo sinh.

**Câu khó về Top-1:** Với `search_kwargs = {"k": 1}`, retriever được cấu hình lấy một kết quả. Không nên suy ra rằng kết quả đó chắc chắn đúng hoặc đầy đủ; k chỉ giới hạn số lượng kết quả được yêu cầu. Chất lượng còn phụ thuộc vào cách chia đoạn, embedding, nội dung kho và truy vấn.

**Câu khó về tìm kiếm ngữ nghĩa:** Giả sử tài liệu dùng cụm “chi phí vận chuyển”, còn người dùng hỏi “phí giao hàng”. Tìm kiếm theo từ khóa có thể bỏ lỡ đoạn nếu cụm từ không trùng nhau. Tìm kiếm ngữ nghĩa có thể nhận ra hai cụm gần nghĩa qua embedding, nhưng việc truy xuất vẫn phụ thuộc chất lượng biểu diễn và dữ liệu.

## 7. Những lỗi thường gặp

- **Retriever và generator:** Retriever tìm context; generator tạo câu trả lời. Đổi vai hai thành phần sẽ khiến ta hiểu sai nơi cần kiểm tra khi kết quả lỗi.
- **Embedding và văn bản gốc:** Embedding là biểu diễn vector, không phải bản thay thế dễ đọc của tài liệu. Hệ thống cần liên hệ vector với đoạn văn để trả context về.
- **Vector store và mô hình ngôn ngữ:** FAISS hỗ trợ lưu/tìm kiếm vector; mô hình ngôn ngữ sinh câu trả lời.
- **Tìm kiếm từ khóa và tìm kiếm ngữ nghĩa:** Tìm kiếm từ khóa chú trọng từ xuất hiện; tìm kiếm ngữ nghĩa so sánh biểu diễn ý nghĩa. Hai cách có thể bổ sung nhau, nhưng module này tập trung vào tìm kiếm tương đồng vector.
- **Top-1 và độ chắc chắn:** Lấy một kết quả không bảo đảm đó là đáp án đúng nhất theo nghĩa con người, cũng không bảo đảm context đã đủ.
- **Context và kiến thức mô hình:** RAG cung cấp dữ liệu ngoài vào context, nhưng mô hình vẫn là thành phần tạo văn bản. Cần phân biệt thông tin được truy xuất với cách mô hình diễn đạt nó.
- **Chunk và toàn bộ tài liệu:** Chia nhỏ hỗ trợ truy xuất đoạn phù hợp; một chunk rời rạc có thể thiếu ngữ cảnh, nên cách chia cần được cân nhắc.

## 8. Câu hỏi ôn tập

### Câu 1

Trong một pipeline RAG, nhiệm vụ chính của retriever là gì?

A. Chọn các đoạn tài liệu liên quan đến truy vấn.  
B. Viết câu trả lời hoàn chỉnh bằng mô hình ngôn ngữ.  
C. Chuyển câu trả lời cuối cùng thành tài liệu gốc.  
D. Tạo giao diện để người dùng nhập câu hỏi.  

**Đáp án:** A. **Giải thích:** Retriever tìm đoạn phù hợp; sinh câu trả lời thuộc generator, còn giao diện không phải nhiệm vụ cốt lõi của retriever.

### Câu 2

Embedding của một đoạn văn được hiểu đúng nhất là gì?

A. Một bản tóm tắt ngắn do mô hình ngôn ngữ viết.  
B. Một biểu diễn số học dạng vector trong không gian nhiều chiều.  
C. Tập hợp từ khóa được sắp theo thứ tự xuất hiện.  
D. Một bản sao nguyên văn được lưu trong bộ nhớ.  

**Đáp án:** B. **Giải thích:** Embedding biểu diễn văn bản bằng vector số để so sánh ngữ nghĩa, không phải bản tóm tắt hay bản sao văn bản.

### Câu 3

Đâu là thứ tự hợp lý cho phần chuẩn bị tài liệu trước khi truy xuất?

A. Lưu câu trả lời, chia câu hỏi, rồi tạo prompt.  
B. Tạo câu trả lời, chuyển thành chunk, rồi lưu mô hình.  
C. Chia tài liệu thành chunks, tạo embeddings, rồi lưu vào vector store.  
D. Gửi toàn bộ dữ liệu vào generator trước khi phân đoạn.  

**Đáp án:** C. **Giải thích:** Các đoạn tài liệu được tạo embedding rồi lưu để retriever có thể tìm kiếm; các bước còn lại đảo lộn vai trò.

### Câu 4

FAISS có vai trò nào trong pipeline được ôn tập?

A. Soạn prompt cuối cùng cho mô hình.  
B. Tạo nội dung marketing từ câu hỏi.  
C. Đánh giá độ đúng của câu trả lời bằng con người.  
D. Lưu trữ và hỗ trợ tìm kiếm tương đồng trên vector.  

**Đáp án:** D. **Giải thích:** FAISS là nền tảng hỗ trợ lưu và tìm kiếm vector, không đảm nhiệm viết prompt hoặc sinh câu trả lời.

### Câu 5

Đúng hay sai: generator nhận câu hỏi và context truy xuất được để tạo câu trả lời cuối cùng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là trách nhiệm của generator trong pipeline RAG.

### Câu 6

Trong cấu hình `search_kwargs = {"k": 1}`, ý nghĩa trực tiếp của giá trị `k` là gì?

A. Số mô hình ngôn ngữ được khởi chạy đồng thời.  
B. Số chunk được phép tạo từ mỗi tài liệu.  
C. Số kết quả retriever được yêu cầu lấy về.  
D. Số lần generator được yêu cầu viết lại câu trả lời.  

**Đáp án:** C. **Giải thích:** k quy định số kết quả truy xuất. Với k bằng 1, cấu hình yêu cầu một kết quả, thường gọi là Top-1.

### Câu 7

Giả sử người dùng hỏi “phí giao hàng”, còn tài liệu ghi “chi phí vận chuyển”. Vì sao tìm kiếm ngữ nghĩa có thể giúp tìm đoạn phù hợp?

A. Nó tự thêm một đoạn mới vào tài liệu trước khi truy xuất.  
B. Nó so sánh biểu diễn vector để nhận ra các nội dung gần nghĩa.  
C. Nó bắt buộc hai cụm từ phải giống hệt từng ký tự.  
D. Nó giao cho generator đọc toàn bộ kho thay cho retriever.  

**Đáp án:** B. **Giải thích:** Tìm kiếm ngữ nghĩa dựa trên độ gần của biểu diễn, nên có thể nối các cách diễn đạt khác nhau nhưng gần nghĩa.

### Câu 8

Một nhóm muốn tạo vector store từ tài liệu bằng thành phần tạo embedding trong ví dụ. Tổ hợp nào phù hợp?

A. Dùng OpenAIEmbeddings tạo vector rồi kết hợp documents và embeddings để xây vector store.  
B. Dùng Prompt Template làm vector rồi đặt generator vào FAISS.  
C. Dùng câu trả lời của generator làm embedding cho mọi chunk.  
D. Dùng retriever thay cho tài liệu và không cần vector.  

**Đáp án:** A. **Giải thích:** Embedding được tạo cho các đoạn văn; documents cùng embeddings được dùng để xây kho có thể truy xuất.

### Câu 9

Trong chuỗi hỏi đáp được nêu, phương thức nào tạo RetrievalQA chain?

A. `vectorstore.as_retriever()`  
B. `OpenAIEmbeddings.from_prompt()`  
C. `PromptTemplate.search()`  
D. `RetrievalQA.from_chain_type()`  

**Đáp án:** D. **Giải thích:** `RetrievalQA.from_chain_type()` là phương thức tạo chain trong ví dụ; `as_retriever()` chuyển vector store thành retriever.

### Câu 10

Đúng hay sai: nếu retriever chỉ lấy Top-1 thì đoạn được trả về chắc chắn đầy đủ và đúng cho mọi câu hỏi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Top-1 chỉ nói rằng cấu hình yêu cầu một kết quả. Nó không bảo đảm tính đầy đủ hoặc độ đúng của kết quả.

### Câu 11

Trong ứng dụng hỏi đáp tài liệu kỹ thuật, mô tả nào đúng về luồng xử lý một câu hỏi?

A. Generator tìm vector, FAISS viết câu trả lời, retriever hiển thị giao diện.  
B. Câu hỏi được embedding, retriever tìm đoạn tương đồng, generator dùng đoạn đó để trả lời.  
C. Prompt Template lưu mọi tài liệu, còn embedding chỉ dùng sau khi trả lời.  
D. Mô hình trả lời trước, sau đó vector store tìm đoạn để hợp thức hóa câu trả lời.  

**Đáp án:** B. **Giải thích:** Câu hỏi được biểu diễn để truy xuất context trước; generator sau đó dùng context cùng câu hỏi. Các mô tả khác đảo lộn trình tự và nhiệm vụ.

### Câu 12

Nêu ngắn gọn hai ứng dụng thực tế của RAG được học trong module.

**Đáp án:** RAG có thể hỗ trợ tạo nội dung như bài blog hoặc nội dung marketing; nó cũng có thể dùng trong chatbot hỗ trợ khách hàng, hỏi đáp tài liệu kỹ thuật hoặc trợ lý tri thức nội bộ.

### Câu 13

Đúng hay sai: Prompt Template có thể quy định cách mô hình sử dụng câu hỏi và context để tạo câu trả lời.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Prompt Template định hình chỉ dẫn cho mô hình; nó không thay thế retriever hoặc vector store.

### Câu 14

Nêu ngắn gọn vì sao RAG có thể dùng dữ liệu bên ngoài kiến thức huấn luyện ban đầu của mô hình.

**Đáp án:** Hệ thống truy xuất các đoạn tài liệu liên quan rồi cung cấp chúng làm context cho mô hình. Mô hình dùng context đó cùng câu hỏi để tạo câu trả lời.

## 9. Tóm tắt kiến thức

- RAG kết hợp retrieval với generation để câu trả lời có thể dựa trên tài liệu được truy xuất.
- Tài liệu được chia thành chunks, chuyển thành embeddings và lưu trong vector store.
- FAISS hỗ trợ lưu trữ và tìm kiếm tương đồng trên vector.
- Retriever tìm đoạn liên quan; generator dùng câu hỏi và context để sinh câu trả lời.
- Tìm kiếm ngữ nghĩa dựa trên độ gần của biểu diễn, không chỉ đòi hỏi từ khóa trùng khớp.
- `k` trong cấu hình retriever là số kết quả được yêu cầu; Top-1 không bảo đảm kết quả đầy đủ.
- Prompt Template định hướng cách mô hình trả lời dựa trên context.

## 10. Bài học tiếp theo

Tiếp tục với [Cài đặt môi trường dự án RAG](../03-moi-truong-mo-hinh-du-lieu/01-cai-dat-moi-truong-du-an-rag.md) để chuẩn bị môi trường cho các phần thực hành với mô hình, dữ liệu và prompt.
