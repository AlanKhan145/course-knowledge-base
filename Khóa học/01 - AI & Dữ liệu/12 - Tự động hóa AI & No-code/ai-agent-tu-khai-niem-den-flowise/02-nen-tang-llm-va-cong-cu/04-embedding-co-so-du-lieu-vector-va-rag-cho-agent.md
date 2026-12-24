---
id: "agent-fw--08"
title: "Embedding, cơ sở dữ liệu vector và RAG cho agent"
description: "Giải thích cách biến tài liệu thành vector, tìm đoạn liên quan và đưa tri thức riêng vào câu trả lời của agent bằng RAG."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "embedding", "rag"]
objectives:
  - "Giải thích in-context learning, embedding, cơ sở dữ liệu vector và RAG."
  - "So sánh cách đưa tri thức vào prompt với truy xuất từ kho vector."
  - "Liệt kê các bước tạo luồng RAG từ tài liệu đến câu trả lời."
  - "Vận dụng RAG vào một quy trình agent và nhận diện giới hạn của nó."
prerequisites:
  - "Function calling: để mô hình dùng công cụ"
assessment: true
---

# Embedding, cơ sở dữ liệu vector và RAG cho agent

> [!SUMMARY] Tóm tắt nhanh
> Bài học giải thích cách agent tìm tri thức trong tài liệu riêng mà không phải huấn luyện lại mô hình. Bạn sẽ theo dõi dữ liệu từ lúc được mã hóa thành vector đến khi đoạn phù hợp được đưa vào prompt để tạo câu trả lời.

## 1. Tổng quan

LLM có thể trả lời dựa trên kiến thức đã học, nhưng thường không biết tài liệu nội bộ mới nhất của một cá nhân hay công ty. Ta có thể chèn thông tin vào prompt, hoặc tìm thông tin liên quan từ kho bên ngoài khi có câu hỏi. Cách thứ hai là nền tảng của RAG, thường kết hợp với cơ sở dữ liệu vector. Bài này nối tiếp nội dung về function calling, tập trung vào cách agent tiếp cận tri thức chuyên biệt.

## 2. Mục tiêu học tập

- [ ] Giải thích in-context learning, embedding, cơ sở dữ liệu vector và RAG.
- [ ] So sánh cách đưa tri thức vào prompt với truy xuất từ kho vector.
- [ ] Liệt kê các bước tạo luồng RAG từ tài liệu đến câu trả lời.
- [ ] Vận dụng RAG vào một quy trình agent và nhận diện giới hạn của nó.

## 3. Kiến thức cần chuẩn bị

Đọc [Function calling: để mô hình dùng công cụ](./03-function-calling-de-mo-hinh-dung-cong-cu.md). Hãy nhớ rằng mô hình có thể chọn gọi một công cụ, nhưng nội dung được lấy về vẫn cần được đưa vào ngữ cảnh để mô hình sử dụng. **Context window** (cửa sổ ngữ cảnh) là lượng nội dung mô hình xử lý được trong một lần; **token limit** là giới hạn số token liên quan.

## 4. Thử đoán trước

1. Nếu dán toàn bộ một thư viện tài liệu vào prompt, vấn đề nào có thể xuất hiện?
2. Embedding có lưu nguyên văn tài liệu hay biểu diễn nó theo cách khác?
3. Vì sao agent cần lấy đúng đoạn liên quan thay vì gửi mọi tài liệu cho LLM?

## 5. Kiến thức cốt lõi

### 5.1. Hai cách bổ sung tri thức

**In-context learning** (học trong ngữ cảnh) ở đây là đưa dữ liệu trực tiếp vào prompt để LLM dùng trong lượt hiện tại. Cách này dễ hiểu, phù hợp với ít thông tin: ví dụ người dùng dán một đoạn quy định ngắn rồi hỏi về đoạn đó. Nhưng nội dung chiếm chỗ trong context window và token limit. Nhiều PDF, CSV hay DOCX lớn không phù hợp để gửi nguyên khối mỗi lần.

**Direct retrieval** (truy xuất trực tiếp), thường được triển khai theo cách **Retrieval-Augmented Generation, RAG** (tạo sinh có tăng cường truy xuất), tìm đoạn liên quan trong kho tri thức bên ngoài rồi thêm đoạn đó vào prompt. RAG không làm cho nội dung truy xuất biến mất khỏi giới hạn ngữ cảnh: phần được chọn vẫn chiếm token. Điểm lợi là không cần đưa toàn bộ kho tài liệu vào prompt; hệ thống chỉ đưa một phần phù hợp cho từng câu hỏi.

| Cách | Tri thức được đưa vào đâu | Điểm mạnh | Giới hạn |
|---|---|---|---|
| In-context learning | Prompt của lượt hiện tại | Đơn giản với lượng thông tin nhỏ | Tốn ngữ cảnh, khó mở rộng cho nhiều tài liệu |
| RAG | Kho ngoài; đoạn liên quan được thêm vào prompt | Có thể tìm trong nhiều tệp và cập nhật kho | Chất lượng phụ thuộc dữ liệu, truy xuất và ngữ cảnh còn lại |

### 5.2. Embedding biểu diễn ý nghĩa

**Embedding model** (mô hình nhúng) biến văn bản thành một dãy số gọi là **vector**. Theo tài liệu khóa học, vector thường có 384–1536 chiều; con số cụ thể phụ thuộc mô hình. Mục đích là để văn bản có ý nghĩa gần nhau thường nằm gần nhau trong không gian vector. Đây là biểu diễn ngữ nghĩa, không phải phép thay từng từ bằng một mã cố định đơn giản.

Có thể hình dung “Apple” và “Banana” gần nhau vì đều có thể chỉ trái cây; “Wolf”, “Dog” và “Cat” có thể nằm trong vùng liên quan đến động vật. Quan hệ này phụ thuộc ngữ cảnh và mô hình: “Apple” cũng có thể chỉ công ty. Vì vậy không nên hiểu vector là bản đồ hoàn hảo mà mọi từ gần nghĩa luôn đứng cạnh nhau.

Embedding hữu ích cho tìm kiếm ngữ nghĩa, đề xuất nội dung tương tự và truy xuất tri thức. Ví dụ, câu hỏi “nghỉ phép được duyệt thế nào?” vẫn có thể tìm ra đoạn tài liệu dùng cụm “quy trình phê duyệt ngày nghỉ”, dù hai bên không trùng chính xác từng từ.

### 5.3. Kho vector và phép đo tương đồng

**Vector database** (cơ sở dữ liệu vector) lưu và tổ chức embedding, thường kèm đoạn văn gốc cùng thông tin mô tả như tên tệp hoặc trang. Khi có câu hỏi, hệ thống cũng tạo embedding cho câu hỏi rồi tìm các vector gần nó. Các cách so sánh phổ biến gồm **cosine similarity** (độ tương đồng cosine), **Euclidean distance** (khoảng cách Euclid) và **dot product** (tích vô hướng). Cách xếp hạng và ý nghĩa “gần” phụ thuộc cấu hình, mô hình và cách chuẩn hóa vector.

Một hình dung: bữa tiệc có khu quầy bar gắn với nội dung “uống bia”, sàn nhảy gắn với “giải trí”, và góc trao đổi kỹ thuật gắn với “AI”. Câu hỏi về mô hình AI có xu hướng tìm nội dung ở khu kỹ thuật. Đây chỉ là ẩn dụ về các cụm trong không gian nhiều chiều; cơ sở dữ liệu thực không lưu các phòng tiệc.

Trong ví dụ tính tay đơn giản, giả sử vector câu hỏi là (1, 0) và hai đoạn là A=(0,9; 0,1), B=(0; 1). Với cosine, vector A gần hướng của câu hỏi hơn B; đây là minh họa hình học tính tay, không phải kết quả của một mô hình thực tế.

### 5.4. Vòng đời RAG

RAG có hai giai đoạn: chuẩn bị kho trước câu hỏi và truy xuất khi hỏi. Tài liệu thường được chia thành các đoạn nhỏ, giữ thông tin nguồn để tìm lại được vị trí. Embedding model mã hóa từng đoạn; vector database lưu vector và dữ liệu gắn kèm. Khi người dùng hỏi, hệ thống mã hóa câu hỏi, tìm các đoạn gần, rồi ghép chúng vào prompt. LLM tạo câu trả lời dựa trên câu hỏi cùng phần được truy xuất.

```mermaid
flowchart TD
A["Tài liệu PDF DOCX CSV"] --> B["Chia đoạn và tạo embedding"]
B --> C["Lưu vector và dữ liệu nguồn"]
D["Câu hỏi người dùng"] --> E["Tạo embedding câu hỏi"]
E --> F["Tìm đoạn phù hợp trong kho"]
C --> F
F --> G["Ghép đoạn vào prompt"]
G --> H["LLM tạo câu trả lời"]
```

Các kho ví dụ gồm FAISS, Pinecone và Weaviate. Chúng có cách triển khai và vận hành khác nhau; tên công cụ không bảo đảm rằng nội dung tìm được là đúng. Tài liệu có thể đến từ PDF, DOCX, CSV và loại tệp khác nếu hệ thống nạp và trích xuất được nội dung.

## 6. Giải thích chi tiết

RAG giải quyết vấn đề “LLM không biết dữ liệu riêng” bằng cách cho mô hình một cơ chế tìm kiếm. Nó không cần fine-tune (tinh chỉnh mô hình) chỉ để thêm một bộ tài liệu: khi tri thức đổi, có thể nạp hoặc cập nhật tài liệu rồi tạo lại embedding liên quan. Cách này hỗ trợ tích hợp nhiều LLM như GPT, Claude hoặc LLaMA, nếu hệ thống kết nối tương thích.

Tuy vậy, RAG không phải kho vô hạn nằm trong prompt. Toàn bộ kho có thể lớn, nhưng mỗi lượt chỉ lấy một số đoạn; các đoạn đó vẫn tiêu thụ context window. Nếu chia đoạn không hợp lý, câu trả lời có thể mất phần điều kiện quan trọng. Nếu tài liệu cũ, sai hoặc không được trích xuất đầy đủ, truy xuất cũng có thể kém. LLM vẫn có thể diễn giải sai hoặc thêm điều không có trong đoạn được cung cấp.

> [!WARNING] Giới hạn ngữ cảnh
> RAG giảm nhu cầu đưa toàn bộ tài liệu vào prompt, nhưng không xóa giới hạn token. Hãy kiểm soát số đoạn và độ dài đoạn được đưa vào mỗi lượt.

Khi dùng trong agent, RAG có thể là một công cụ truy xuất tri thức chuyên biệt. Mô hình điều phối chính nhận yêu cầu rồi giao phần việc cho các worker. Worker có thể dùng kho tri thức riêng, nhưng cần trả lại đoạn hoặc kết luận kèm nguồn để bước sau kiểm tra. Việc gọi worker hay công cụ là điều phối; RAG là cách tìm tri thức.

> [!TIP] Giữ dấu nguồn
> Lưu tên tệp, trang hoặc mã mục cùng mỗi đoạn. Khi trả lời, agent có thể nêu căn cứ và người dùng dễ đối chiếu nội dung gốc.

Một số mô tả phổ thông gọi vector database là “trí nhớ dài hạn” của agent. Cách nói này hữu ích như ẩn dụ: kho có thể tồn tại qua nhiều lượt. Nhưng nó khác bộ nhớ hội thoại. Kho vector chủ yếu lưu nội dung đã lập chỉ mục để truy xuất; nó không tự ghi nhớ mọi điều agent đã trải qua và cũng không tự quyết định thông tin nào nên được giữ.

> [!NOTE] Từ ngữ về độ chính xác
> RAG có thể giúp câu trả lời bám sát kiến thức riêng khi truy xuất đúng đoạn. Điều đó không bảo đảm luôn chính xác; cần đánh giá nguồn, độ đầy đủ và câu trả lời trước khi dùng trong lĩnh vực nhạy cảm như luật hoặc y tế.

## 7. Ví dụ minh họa

Giả sử công ty có bộ tài liệu đào tạo Sales và nhân viên hỏi: “Những nguyên lý cốt lõi trong tài liệu đào tạo Sales của công ty là gì?”

1. Người quản trị nạp các tệp PDF hoặc DOCX. Hệ thống trích xuất chữ và chia thành các đoạn có thể truy xuất. Chia đoạn giúp một câu hỏi lấy phần liên quan thay vì cả tệp.
2. Embedding model mã hóa từng đoạn thành vector. Vector database lưu vector cùng nội dung gốc, tên tài liệu và thông tin vị trí.
3. Khi nhận câu hỏi, hệ thống tạo embedding cho câu hỏi và tìm các đoạn gần theo phép đo đã cấu hình. Nó không cần khớp nguyên văn câu hỏi với tài liệu.
4. Hệ thống đưa những đoạn thích hợp vào prompt cùng yêu cầu trả lời. LLM tổng hợp nguyên lý từ các đoạn, thay vì giả định rằng nó đã biết quy định nội bộ.
5. Agent trình bày câu trả lời kèm tên tài liệu hoặc vị trí đoạn nếu có. Nhân viên có thể kiểm tra căn cứ; nếu truy xuất thiếu, agent nên nói chưa đủ thông tin hoặc tìm tiếp.

Cùng mô hình có thể dùng trong luồng agent về fitness: CEO là LLM chính điều phối yêu cầu viết blog. Worker 1 truy xuất kiến thức từ PDF “Fitness Guide” qua vector database và chuyển phần liên quan. Worker 2 viết blog dựa trên tri thức đó. Worker 3 tạo tweet từ blog và lưu các đầu ra vào máy. Kết quả là tri thức chuyên biệt được truy xuất, nội dung được tạo theo nhiệm vụ, rồi phân phối linh hoạt. Cần kiểm tra nội dung sức khỏe và quyền lưu tệp trước khi xuất bản hoặc ghi dữ liệu.

## 8. Thực hành

Đề bài: Hãy thiết kế trên giấy một luồng RAG cho sổ tay chính sách nghỉ phép của một nhóm. Mô tả nguồn tài liệu, cách lưu đoạn, cách hệ thống xử lý câu hỏi “Tôi cần xin nghỉ hai ngày thì phải làm gì?”, và một điều kiện để agent trả lời rằng chưa đủ căn cứ.

- [ ] Chọn loại tài liệu và nêu thông tin nguồn cần giữ.
- [ ] Mô tả bước tạo embedding và lưu vào vector database.
- [ ] Mô tả cách truy xuất đoạn khi có câu hỏi.
- [ ] Viết một quy tắc kiểm tra trước khi LLM trả lời.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm: nạp sổ tay PDF hoặc DOCX, trích xuất nội dung rồi chia theo mục như điều kiện, thời hạn và người phê duyệt. Tạo embedding cho từng đoạn, lưu cùng tên tệp, mục hoặc trang. Với câu hỏi về nghỉ hai ngày, mã hóa câu hỏi, tìm các đoạn về thời lượng nghỉ và quy trình xin phép, rồi đưa các đoạn đó vào prompt. Yêu cầu agent chỉ kết luận khi đoạn có căn cứ về thời hạn và người duyệt; nếu thiếu một trong hai, agent nêu phần còn thiếu và đề nghị người dùng kiểm tra sổ tay hoặc hỏi bộ phận phụ trách.

</details>

## 9. Những lỗi thường gặp

- **Nhầm embedding với lưu nguyên văn** — embedding là biểu diễn số; cần giữ đoạn văn gốc để LLM đọc và trả lời.
- **Nhầm vector database với LLM** — kho vector tìm và trả lại nội dung; LLM dùng nội dung đó để sinh câu trả lời.
- **Nhầm RAG với fine-tuning** — RAG truy xuất dữ liệu lúc cần; fine-tuning thay đổi cách mô hình được huấn luyện.
- **Nhầm RAG là không giới hạn ngữ cảnh** — kho có thể lớn, nhưng số đoạn đưa vào mỗi prompt vẫn bị giới hạn.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích in-context learning bằng ví dụ một prompt có tài liệu ngắn.
2. Hãy mô tả embedding và vì sao câu gần nghĩa có thể được tìm dù không trùng từ.
3. Hãy nói rõ vector database lưu gì và tìm kiếm bằng cách nào.
4. Hãy mô tả một lượt RAG từ lúc người dùng hỏi đến khi agent trả lời.

## 11. Câu hỏi ôn tập

### Câu 1

In-context learning đưa tri thức vào đâu để LLM sử dụng trong lượt hiện tại?

A. Vào prompt cùng yêu cầu của người dùng  
B. Vào trọng số mô hình bằng cách huấn luyện lại  
C. Vào danh sách công cụ mà không có nội dung  
D. Vào vector database nhưng không truy xuất  

**Đáp án:** A. **Giải thích:** Thông tin được chèn vào prompt; cách này phù hợp với ngữ cảnh nhỏ. Các phương án còn lại mô tả huấn luyện hoặc cơ chế khác.

### Câu 2

Embedding model chủ yếu làm gì?

A. Nén mọi tài liệu thành một tệp PDF nhỏ hơn  
B. Biến văn bản thành vector số để biểu diễn ý nghĩa  
C. Tạo câu trả lời cuối cùng thay cho LLM  
D. Lưu khóa API của cơ sở dữ liệu  

**Đáp án:** B. **Giải thích:** Embedding là biểu diễn số của nội dung; nó hỗ trợ so sánh và tìm kiếm, không thay thế kho dữ liệu hay LLM.

### Câu 3

Một câu hỏi vừa được gửi đến hệ thống RAG. Việc nào thường diễn ra trước khi LLM sinh câu trả lời?

A. Huấn luyện lại toàn bộ mô hình với mọi tệp  
B. Gửi nguyên kho tài liệu vào prompt  
C. Tạo embedding truy vấn và tìm các đoạn liên quan  
D. Xóa dữ liệu nguồn để giảm token  

**Đáp án:** C. **Giải thích:** Hệ thống biểu diễn câu hỏi, truy xuất đoạn phù hợp rồi thêm chúng vào prompt.

### Câu 4

(chọn nhiều) Những nhận định nào đúng về RAG?

A. Có thể tìm trong tài liệu bên ngoài và thêm đoạn phù hợp vào prompt  
B. Mọi nội dung trong kho đều được gửi vào LLM ở mỗi lượt  
C. Có thể cập nhật tri thức bằng cách nạp tài liệu và lập chỉ mục phù hợp  
D. Khi dùng RAG, câu trả lời luôn chính xác và không cần kiểm tra  

**Đáp án:** A, C. **Giải thích:** RAG truy xuất một phần liên quan và kho có thể được cập nhật. Nó không gửi toàn bộ kho mỗi lượt và không bảo đảm câu trả lời luôn đúng.

### Câu 5

Đúng hay sai: Khi dùng RAG, các đoạn được truy xuất đưa vào prompt vẫn tiêu thụ context window.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** RAG giảm lượng tài liệu cần đưa vào prompt bằng truy xuất chọn lọc, nhưng phần được chọn vẫn chiếm ngữ cảnh.

### Câu 6

Trong một kiến trúc agent, quan hệ nào mô tả đúng vai trò của CEO, worker và RAG?

A. RAG là CEO, còn vector database viết blog và gửi tweet  
B. CEO điều phối; worker có thể truy xuất tri thức rồi tạo hoặc phân phối đầu ra  
C. Worker chỉ là tên khác của embedding model  
D. Vector database quyết định chiến lược nội dung và không cần LLM  

**Đáp án:** B. **Giải thích:** LLM chính có thể điều phối worker; worker dùng RAG để lấy tri thức chuyên biệt rồi xử lý nhiệm vụ. Kho vector chủ yếu lưu và tìm vector cùng dữ liệu liên quan.

### Câu 7

Nêu ngắn gọn các bước chính của RAG từ tài liệu đến câu trả lời. **Đáp án:** Tài liệu được trích xuất và chia đoạn, mỗi đoạn được embedding rồi lưu cùng dữ liệu nguồn trong vector database. Khi có câu hỏi, hệ thống embedding câu hỏi, truy xuất đoạn phù hợp, ghép chúng vào prompt và để LLM tạo câu trả lời dựa trên ngữ cảnh đó.

## 12. Tóm tắt kiến thức

- In-context learning chèn tri thức vào prompt; lượng thông tin bị giới hạn bởi context window và token limit.
- Embedding model biến văn bản thành vector; nội dung gần nghĩa thường có biểu diễn gần nhau.
- Vector database lưu vector cùng đoạn và thông tin nguồn, hỗ trợ tìm kiếm bằng cosine, Euclidean hoặc dot product.
- RAG truy xuất đoạn phù hợp từ kho ngoài rồi thêm vào prompt; cập nhật tri thức không đòi hỏi fine-tune mô hình.
- Agent có thể dùng RAG để làm việc với tri thức chuyên ngành như bất động sản, marketing, luật hoặc y tế, nhưng cần kiểm tra nguồn và giới hạn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- In-context learning
- Embedding models
- Vector databases
- Retrieval-Augmented Generation

## 14. Bài học tiếp theo

Học [API và cách nối API vào agent](./05-api-va-cach-noi-api-vao-agent.md) để hiểu cách agent kết nối dịch vụ bên ngoài và trao đổi dữ liệu qua API.
