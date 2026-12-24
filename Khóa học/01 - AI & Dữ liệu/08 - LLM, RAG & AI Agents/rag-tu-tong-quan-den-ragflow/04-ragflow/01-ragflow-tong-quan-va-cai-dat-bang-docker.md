---
id: "rag-flow--13"
title: "RAGFlow: tổng quan và cài đặt bằng Docker"
description: "Giải thích vai trò, pipeline và cách khởi chạy RAGFlow bằng Docker để chuẩn bị xây dựng chatbot hỏi đáp tài liệu."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["rag", "ragflow", "docker", "llm"]
objectives:
  - "Giải thích RAGFlow là gì và phân biệt engine RAG với mô hình ngôn ngữ."
  - "Mô tả các bước xử lý tài liệu trong pipeline của RAGFlow."
  - "Liệt kê các bước cài đặt, khởi động và kiểm tra RAGFlow bằng Docker Compose."
  - "Phân biệt chat model, embedding model và image-to-text model khi cấu hình nhà cung cấp."
prerequisites:
  - "Ôn tập: Môi trường, mô hình, dữ liệu và prompt"
assessment: true
---

# RAGFlow: tổng quan và cài đặt bằng Docker
> [!SUMMARY] Tóm tắt nhanh
> Bài này giới thiệu RAGFlow như một engine tích hợp các bước xử lý tài liệu và hỏi đáp RAG, rồi hướng dẫn khởi động nền tảng bằng Docker. Nắm được ranh giới giữa RAGFlow, mô hình ngôn ngữ và các model phụ trợ giúp bạn cấu hình đúng trước khi tạo dataset và chatbot.

## 1. Tổng quan
Các mô hình ngôn ngữ lớn (LLM) như GPT-4 hay Claude có thể tạo văn bản tự nhiên, nhưng đôi khi vẫn tạo thông tin không chính xác hoặc không có căn cứ; hiện tượng đó gọi là **hallucination** (ảo giác mô hình). **Retrieval-Augmented Generation**, viết tắt **RAG** (sinh nội dung có tăng cường truy xuất), bổ sung bước tìm thông tin trong dữ liệu bên ngoài trước khi mô hình soạn câu trả lời. RAGFlow là một nền tảng mã nguồn mở gom nhiều khâu của quy trình này vào một ứng dụng, từ xử lý tài liệu đến giao diện chatbot. Đây là bước chuyển từ các pipeline tự ghép với LangChain và FAISS đã học sang làm quen với một engine tích hợp; bài sau sẽ đi vào dataset và thử nghiệm truy xuất.

## 2. Mục tiêu học tập
- [ ] Giải thích RAGFlow là gì và phân biệt engine RAG với mô hình ngôn ngữ.
- [ ] Mô tả các bước xử lý tài liệu trong pipeline của RAGFlow.
- [ ] Liệt kê các bước cài đặt, khởi động và kiểm tra RAGFlow bằng Docker Compose.
- [ ] Phân biệt chat model, embedding model và image-to-text model khi cấu hình nhà cung cấp.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Ôn tập: Môi trường, mô hình, dữ liệu và prompt](../03-moi-truong-mo-hinh-du-lieu/05-on-tap-moi-truong-mo-hinh-du-lieu-va-prompt.md). Hai ý cần nhớ: embedding là biểu diễn số giúp so sánh ý nghĩa tương đối giữa văn bản; retriever tìm các đoạn liên quan, còn generator dùng ngữ cảnh để soạn câu trả lời. RAGFlow tích hợp các vai trò này nhưng vẫn cần các model phù hợp được kết nối.

## 4. Thử đoán trước
1. RAGFlow có tự nó là một LLM không?
2. Vì sao cần phân tích và chia tài liệu trước khi tìm đoạn liên quan?
3. Dòng log nào trong hướng dẫn cho biết máy chủ đã khởi động?

## 5. Kiến thức cốt lõi

### 5.1. RAGFlow là engine, không phải mô hình
**RAG engine** (bộ máy RAG) điều phối các thành phần để tạo ứng dụng truy xuất rồi sinh câu trả lời. RAGFlow mã nguồn mở hỗ trợ xây dựng hệ thống hỏi đáp dựa trên tài liệu. Nó có thể phân tích tài liệu, chia nhỏ văn bản, tạo embedding, tìm nội dung phù hợp và gọi LLM để trả lời. LLM bên ngoài thực hiện phần sinh ngôn ngữ; RAGFlow tổ chức quy trình và giao diện. Câu trả lời có thể kèm **citation** (trích dẫn nguồn) để người đọc lần về dữ liệu gốc.

Mục tiêu là giảm nguy cơ hallucination, neo câu trả lời vào tài liệu thực tế, giúp kiểm chứng bằng trích dẫn và tiếp nhận định dạng phức tạp như PDF, bảng dữ liệu hoặc hình ảnh. Những mục tiêu này không phải bảo đảm tuyệt đối: nếu tài liệu thiếu, phân tích sai, truy xuất trượt hoặc model diễn giải sai, câu trả lời vẫn có thể kém tin cậy.

### 5.2. Pipeline từ tài liệu đến câu trả lời
**Pipeline** (chuỗi xử lý) có hai thời điểm chính: chuẩn bị kho tri thức và trả lời câu hỏi. Khi nạp dữ liệu, hệ thống phân tích cấu trúc rồi chia nội dung thành các đoạn nhỏ (**chunk**). Tiếp đó, **embedding** (vector biểu diễn ngữ nghĩa) biến văn bản thành dãy số để tìm kiếm tương đồng. Khi có câu hỏi, hệ thống tìm các đoạn liên quan và chuyển chúng làm ngữ cảnh cho LLM tổng hợp câu trả lời.

```mermaid
flowchart TD
  A["Tài liệu nhiều định dạng"] --> B["Phân tích cấu trúc"]
  B --> C["Chia thành chunk"]
  C --> D["Tạo embedding"]
  D --> E["Truy xuất đoạn liên quan"]
  E --> F["LLM tổng hợp câu trả lời"]
  F --> G["Trả lời kèm citation"]
```

RAGFlow gói các công đoạn thành nền tảng, còn pipeline LangChain/FAISS trong các bài trước giúp bạn thấy rõ cách nối retriever và generator. Nền tảng tích hợp thuận tiện cho việc vận hành ứng dụng; pipeline tự ghép thường làm lộ rõ từng thành phần và cho phép tự kiểm soát cách nối chúng.

### 5.3. Ba loại model có vai trò khác nhau
| Loại model | Ví dụ trong tài liệu khóa học | Vai trò |
|---|---|---|
| Chat model | GPT-4, Claude, Qwen | Đọc câu hỏi và ngữ cảnh, tạo câu trả lời |
| Embedding model | OpenAI Embedding | Mã hóa văn bản để phục vụ tìm kiếm tương đồng |
| Image-to-text | Qwen-VL | Diễn giải nội dung hình ảnh thành thông tin dùng được |

Tên model khả dụng phụ thuộc nhà cung cấp và cấu hình hiện tại. “GPT-4 / Qwen” là ví dụ cho chat model, còn `text-embedding` là tên ví dụ trong hướng dẫn, không phải cam kết rằng mọi tài khoản hay phiên bản đều có đúng lựa chọn đó. Muốn chatbot trả lời tốt, cần chọn model phù hợp với từng vai trò thay vì xem mọi model là thay thế được cho nhau.

### 5.4. Cài đặt bằng Docker
**Docker** đóng gói ứng dụng và dịch vụ phụ thuộc vào các container để môi trường chạy dễ quản lý hơn. Hướng dẫn khóa học khuyến nghị Docker cho RAGFlow. Các lệnh được cung cấp lần lượt tải mã nguồn, chuyển vào thư mục Docker, chọn phiên bản ổn định `v0.24.0` và khởi động dịch vụ:

```bash
git clone <địa chỉ kho mã nguồn RAGFlow>
cd ragflow/docker
git checkout -f v0.24.0
docker compose -f docker-compose.yml up -d
```

Theo bảng trong tài liệu khóa học, image `v0.24.0` có kích thước khoảng 2 GB và trạng thái Stable; image `nightly` cũng khoảng 2 GB nhưng trạng thái Unstable. Sau khi chạy, image được giải nén và chiếm khoảng 7 GB dung lượng đĩa. Đây là số liệu tham khảo trong tài liệu khóa học; mức dùng thực tế có thể thay đổi theo phiên bản và môi trường.

## 6. Giải thích chi tiết

### 6.1. Vì sao cần retrieval trước generation?
Nếu chỉ gửi câu hỏi cho LLM, mô hình chủ yếu dựa trên những gì đã học và nội dung hội thoại. Nó có thể không biết quy định nội bộ mới hoặc nhầm khi câu hỏi yêu cầu chi tiết trong một tài liệu cụ thể. RAG bổ sung đoạn tài liệu được tìm thấy vào ngữ cảnh, nhờ đó câu trả lời có cơ sở kiểm tra. Retrieval không tự chứng minh câu trả lời đúng: hệ thống phải tìm đúng đoạn, đoạn phải rõ nghĩa, và LLM phải sử dụng nó cẩn thận.

Citation giúp người dùng kiểm tra đoạn được viện dẫn. Một trích dẫn sai hoặc đoạn truy xuất không liên quan vẫn cần được phát hiện; vì vậy citation là công cụ kiểm chứng, không phải con dấu bảo đảm chính xác.

> [!TIP] Mẹo
> Khi kiểm tra câu trả lời, hãy lần ngược từ kết luận đến đoạn nguồn: đoạn đó có thực sự chứa dữ kiện cần thiết không, hay chỉ có từ khóa giống câu hỏi?

### 6.2. RAGFlow kết nối model bên ngoài
RAGFlow không tự thay thế model ngôn ngữ. Trong giao diện, theo hướng dẫn, mở avatar ở góc phải, chọn **Model Providers** (nhà cung cấp mô hình), nhập API Key do nhà cung cấp cấp và thiết lập model mặc định. Cần cấu hình vai trò chat, embedding và, khi xử lý ảnh, image-to-text. Không đưa API Key vào tài liệu công khai hoặc mã nguồn chia sẻ.

API Key cho phép ứng dụng gọi dịch vụ của nhà cung cấp. Khóa sai hoặc quyền truy cập chưa phù hợp có thể khiến lời gọi thất bại. Model được chọn cũng phải hỗ trợ đúng tác vụ: model chat không mặc nhiên tạo embedding, và model embedding không soạn hội thoại.

> [!WARNING] Cảnh báo
> Không nhầm “đã khởi động giao diện” với “đã cấu hình đủ model”. Server có thể chạy nhưng chức năng hỏi đáp vẫn chưa dùng được nếu nhà cung cấp hoặc model mặc định chưa được thiết lập.

### 6.3. Khởi động và kiểm tra
Sau lệnh Compose, hướng dẫn kiểm tra log bằng `docker logs -f docker-ragflow-cpu-1`. Nếu log có dòng `Running on all addresses (0.0.0.0)`, đó là dấu hiệu server đã khởi động thành công theo tài liệu khóa học. Sau đó mở trình duyệt tại địa chỉ máy chủ của bạn; nếu chạy trên máy cục bộ, dùng địa chỉ loopback cục bộ. Với máy chủ từ xa, dùng địa chỉ mạng phù hợp với cấu hình triển khai. Tên container và hành vi khởi động có thể phụ thuộc cấu hình Compose đang dùng.

> [!NOTE] Ghi chú
> Hướng dẫn cũng nhắc đến script cài đặt tự động tại `/home/khanhta/code/RAGFlow/install_ragflow.sh`. Đây là đường dẫn cục bộ trong môi trường tác giả, không phải đường dẫn chung trên máy của bạn. Bài này dùng các lệnh Docker Compose đã nêu để quy trình có thể đọc và đối chiếu rõ ràng.

## 7. Ví dụ minh họa
Giả sử một nhóm vận hành muốn hỏi chatbot về quy trình hoàn tiền trong bộ PDF nội bộ.

1. Nhóm khởi động RAGFlow bằng Docker Compose và xem log. Khi thấy `Running on all addresses (0.0.0.0)`, họ biết server đã chạy theo dấu hiệu trong hướng dẫn.
2. Họ truy cập giao diện tại máy cục bộ và mở Model Providers. Họ nhập API Key của nhà cung cấp rồi chọn chat model và embedding model. Lý do tách hai lựa chọn là một model soạn câu trả lời, model kia biến văn bản thành vector phục vụ truy xuất.
3. Họ nạp tài liệu PDF. RAGFlow phân tích nội dung, chia thành chunk và tạo embedding. Khi người dùng hỏi điều kiện hoàn tiền, retriever tìm đoạn phù hợp trong các chunk.
4. LLM nhận câu hỏi cùng đoạn đã tìm được, sau đó tổng hợp câu trả lời và citation. Nhân viên kiểm tra citation để xác nhận nó dẫn tới đúng phần quy trình.

Nếu PDF là bản scan có sơ đồ hoặc hình ảnh quan trọng, kết quả còn phụ thuộc khả năng phân tích tài liệu và model image-to-text. Cài xong nền tảng mới là bước chuẩn bị; chất lượng câu trả lời còn phụ thuộc cách tổ chức dataset và kiểm thử truy xuất.

## 8. Thực hành
**Đề bài:** Từ một máy đã cài Git và Docker, hãy viết lại kế hoạch cài RAGFlow theo tài liệu khóa học, nêu cách xác nhận server chạy và phân loại model cần cấu hình cho chatbot hỏi PDF có hình minh họa.

- [ ] Ghi đúng thứ tự clone, chuyển thư mục, checkout phiên bản, chạy Compose.
- [ ] Nêu lệnh xem log và dòng xác nhận khởi động.
- [ ] Ghi địa chỉ truy cập ví dụ cho máy cục bộ.
- [ ] Phân biệt chat model, embedding model và image-to-text.
- [ ] Nêu hai mục tiêu RAGFlow hỗ trợ và một giới hạn cần kiểm chứng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Clone repo, chạy `cd ragflow/docker`, checkout `v0.24.0`, rồi chạy `docker compose -f docker-compose.yml up -d`. Dùng `docker logs -f docker-ragflow-cpu-1`; dòng `Running on all addresses (0.0.0.0)` là dấu hiệu khởi động thành công trong tài liệu khóa học. Truy cập địa chỉ loopback cục bộ nếu chạy trên cùng máy. Cấu hình chat model để sinh câu trả lời, embedding model để tìm đoạn liên quan và image-to-text nếu hình ảnh cần được diễn giải. RAGFlow hướng tới giảm hallucination và cung cấp citation, nhưng vẫn cần kiểm tra đoạn truy xuất vì tìm sai nguồn có thể dẫn đến câu trả lời không phù hợp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm RAGFlow với LLM** — RAGFlow điều phối quy trình; LLM bên ngoài tạo câu trả lời.
- **Nhầm embedding với sinh văn bản** — embedding mã hóa nội dung để tìm kiếm; chat model tạo câu trả lời bằng ngôn ngữ.
- **Nhầm citation với bằng chứng chắc chắn** — citation chỉ đường tới nguồn; người dùng vẫn phải kiểm tra nguồn có hỗ trợ kết luận hay không.
- **Nhầm chạy Docker xong với chatbot đã sẵn sàng** — cần cấu hình Model Providers và model mặc định sau khi server chạy.

## 10. Giải thích bằng lời của bạn
Hãy tự viết 4 câu trả lời vào ghi chú cá nhân:
1. RAGFlow giải quyết phần việc nào trong một ứng dụng RAG?
2. Tại sao tài liệu cần được phân tích, chia chunk và tạo embedding?
3. Chat model, embedding model và image-to-text có nhiệm vụ khác nhau ra sao?
4. Bạn sẽ dùng dấu hiệu nào để xác nhận server đã khởi động, và vì sao vẫn cần kiểm tra citation?

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào trực tiếp tạo câu trả lời bằng ngôn ngữ tự nhiên trong hệ thống RAGFlow?

A. Chat model được kết nối  
B. Docker Compose tạo câu trả lời từ container  
C. Embedding model diễn giải các vector thành đoạn văn  
D. Model Providers tự viết câu trả lời thay cho LLM  

**Đáp án:** A. **Giải thích:** Chat model sinh câu trả lời dựa trên câu hỏi và ngữ cảnh. Docker Compose quản lý dịch vụ, embedding phục vụ biểu diễn và tìm kiếm, còn Model Providers là khu vực cấu hình nhà cung cấp.

### Câu 2
Trong pipeline RAG, embedding được dùng chủ yếu để làm gì?

A. Quản lý vòng đời container của ứng dụng  
B. Biểu diễn văn bản dưới dạng vector để hỗ trợ tìm đoạn tương đồng  
C. Tạo giao diện web cho người dùng cuối  
D. Bảo đảm nội dung được trích dẫn luôn chính xác  

**Đáp án:** B. **Giải thích:** Embedding mã hóa văn bản thành vector để truy xuất tương đồng. Nó không quản lý container, dựng giao diện hay bảo đảm độ đúng của citation.

### Câu 3
Dòng log nào là dấu hiệu khởi động thành công được nêu trong hướng dẫn?

A. `docker compose -f docker-compose.yml up -d`  
B. `Running on all addresses (0.0.0.0)`  
C. `git checkout -f v0.24.0`  
D. `Model Providers`  

**Đáp án:** B. **Giải thích:** Đây là dòng cần tìm trong log. Các lựa chọn còn lại lần lượt là lệnh khởi động, lệnh chọn phiên bản và tên mục cấu hình model.

### Câu 4
Những phát biểu nào mô tả đúng pipeline RAGFlow? (chọn nhiều)

A. Tài liệu có thể được phân tích và chia thành các đoạn nhỏ.  
B. Chat model tạo embedding thay cho mọi model khác.  
C. Các đoạn liên quan được truy xuất theo câu hỏi.  
D. LLM có thể tổng hợp câu trả lời từ ngữ cảnh được tìm thấy.  

**Đáp án:** A, C, D. **Giải thích:** Pipeline gồm phân tích/chia đoạn, truy xuất và sinh câu trả lời có ngữ cảnh. Chat model và embedding model đảm nhiệm vai trò khác nhau.

### Câu 5
Đúng hay sai: Nếu citation xuất hiện trong câu trả lời, nội dung câu trả lời chắc chắn chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Citation hỗ trợ kiểm tra nguồn, nhưng nguồn có thể không liên quan hoặc không đủ chứng minh kết luận.

### Câu 6
Theo bảng trong tài liệu khóa học, cặp phiên bản và trạng thái nào được ghi đúng?

A. `v0.24.0` khoảng 2 GB, Stable; `nightly` khoảng 2 GB, Unstable  
B. `v0.24.0` khoảng 7 GB, Unstable; `nightly` khoảng 2 GB, Stable  
C. `v0.24.0` khoảng 2 GB, Unstable; `nightly` khoảng 7 GB, Stable  
D. `v0.24.0` khoảng 7 GB, Stable; `nightly` khoảng 7 GB, Unstable  

**Đáp án:** A. **Giải thích:** Bảng ghi hai image khoảng 2 GB; trạng thái của `v0.24.0` là Stable và `nightly` là Unstable. Tài liệu còn nêu image sau giải nén chiếm khoảng 7 GB dung lượng đĩa.

### Câu 7
Vì sao RAGFlow cần kết nối với model bên ngoài, và người triển khai cần cấu hình những vai trò nào?

**Đáp án:** RAGFlow là engine RAG chứ không phải LLM. Người triển khai cấu hình chat model để sinh câu trả lời và embedding model để biểu diễn văn bản phục vụ truy xuất; có thể cấu hình image-to-text khi cần diễn giải hình ảnh.

## 12. Tóm tắt kiến thức
- RAG kết hợp retrieval từ dữ liệu bên ngoài với generation của LLM để tạo câu trả lời có căn cứ hơn.
- RAGFlow là engine mã nguồn mở tích hợp phân tích tài liệu, chunking, embedding, truy xuất và sinh câu trả lời.
- Chat, embedding và image-to-text là các vai trò model riêng; RAGFlow cần kết nối nhà cung cấp bên ngoài.
- Hướng dẫn dùng Docker Compose, chọn `v0.24.0`, xem log và truy cập giao diện sau khi server chạy.
- Citation hỗ trợ kiểm chứng nhưng không tự bảo đảm câu trả lời chính xác.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow.
- Khái niệm nên đọc thêm: Retrieval-Augmented Generation, Docker Compose, vector embedding, citation trong hệ thống hỏi đáp.

## 14. Bài học tiếp theo
Tiếp tục với [Dataset, chia chunk, kiểm thử truy xuất và chatbot](./02-dataset-chia-chunk-kiem-thu-truy-xuat-va-chatbot.md) để thực hành đưa dữ liệu vào RAGFlow và đánh giá các đoạn được tìm thấy.
