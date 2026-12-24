---
id: "rag-flow--14"
title: "Dataset, chia chunk, kiểm thử truy xuất và chatbot"
description: "Bạn sẽ tạo dataset, tổ chức và chỉnh chunk, kiểm tra truy xuất, rồi cấu hình chatbot dùng tài liệu."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["rag", "ragflow", "chunking", "retrieval-testing"]
objectives:
  - "Giải thích vai trò của dataset và các bước xử lý tài liệu trong RAGFlow."
  - "Phân loại định dạng tài liệu được hỗ trợ và mô tả quy trình tải lên."
  - "Vận dụng cách rà soát, chỉnh chunk và kiểm thử truy xuất bằng câu hỏi."
  - "Liệt kê các tham số chính khi tạo chatbot dựa trên dataset."
prerequisites:
  - "RAGFlow: tổng quan và cài đặt bằng Docker"
assessment: true
---

# Dataset, chia chunk, kiểm thử truy xuất và chatbot

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn đi từ tập tài liệu đến chatbot có thể trả lời dựa trên chúng. Chia chunk và kiểm thử truy xuất giúp phát hiện sớm tài liệu bị phân đoạn sai hoặc không được tìm thấy.

## 1. Tổng quan

Sau khi cài đặt RAGFlow, bước tiếp theo là đưa tri thức vào hệ thống theo một cấu trúc có thể tìm kiếm. Ta gom tài liệu thành dataset, tải tệp lên, phân tích và chia nội dung thành các chunk, rồi tạo chỉ mục để truy xuất. Tiếp đó, Retrieval Testing cho phép thử câu hỏi và xem chunk nào được tìm thấy, thường kèm trích dẫn về nội dung gốc. Khi kết quả phù hợp, ta cấu hình chatbot dùng dataset, mô hình ngôn ngữ và chỉ dẫn hệ thống.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của dataset và các bước xử lý tài liệu trong RAGFlow.
- [ ] Phân loại định dạng tài liệu được hỗ trợ và mô tả quy trình tải lên.
- [ ] Vận dụng cách rà soát, chỉnh chunk và kiểm thử truy xuất bằng câu hỏi.
- [ ] Liệt kê các tham số chính khi tạo chatbot dựa trên dataset.

## 3. Kiến thức cần chuẩn bị

Đọc [RAGFlow: tổng quan và cài đặt bằng Docker](./01-ragflow-tong-quan-va-cai-dat-bang-docker.md) trước để quen với giao diện và mục đích của RAGFlow. Hai ý cần nhớ: hệ thống hỏi đáp cần dữ liệu có thể truy xuất; câu trả lời có căn cứ phụ thuộc vào việc tìm đúng đoạn văn bản liên quan.

## 4. Thử đoán trước

1. Vì sao một tài liệu dài thường được chia thành nhiều chunk trước khi tạo chỉ mục?
2. Nếu chatbot trả lời sai, làm sao phân biệt lỗi truy xuất với lỗi diễn đạt của mô hình?
3. Việc thêm từ khóa vào chunk có thể giúp ích trong tình huống nào?

## 5. Kiến thức cốt lõi

### 5.1. Dataset là nơi quản lý tài liệu

**Dataset** (tập dữ liệu) trong RAGFlow là tập hợp tài liệu được dùng làm tri thức cho hệ thống hỏi đáp. Nói dataset là “dùng để huấn luyện” dễ khiến ta tưởng rằng mô hình LLM được huấn luyện lại. Trong quy trình RAG, tài liệu thường được phân tích, lập chỉ mục và truy xuất khi hỏi; dataset không đồng nghĩa với việc cập nhật trọng số mô hình.

Tạo một dataset trong giao diện: mở tab Dataset, nhấn Create Dataset, nhập tên. Ví dụ tên `AI_Research_Papers` mô tả bộ tài liệu nghiên cứu AI. Tên rõ ràng giúp phân biệt các bộ nội dung khi có nhiều mục đích sử dụng.

### 5.2. Tải tệp và phân tích tài liệu

RAGFlow hỗ trợ các nhóm định dạng sau trong tài liệu khóa học:

| Loại | Định dạng |
|---|---|
| Document | PDF, DOC, DOCX, TXT, MD |
| Table | CSV, XLSX, XLS |
| Image | JPG, PNG, GIF |
| Slide | PPT, PPTX |

Luồng tải lên là Add File → Local Files. Sau khi tải, cần chạy Parse File để hệ thống phân tích nội dung. Tệp tải lên chưa tự động trở thành câu trả lời hữu ích: hệ thống phải trích xuất văn bản hoặc cấu trúc có thể xử lý, sau đó mới tạo các đơn vị phục vụ tìm kiếm.

### 5.3. Từ tài liệu đến chỉ mục vector

**Chunking** (chia văn bản thành đoạn) tách nội dung dài thành những phần nhỏ hơn. Mỗi chunk có thể được biểu diễn thành **embedding** (vector biểu diễn ngữ nghĩa) và đưa vào **vector index** (chỉ mục vector) để tìm các đoạn gần với câu hỏi.

Luồng khái quát:

```mermaid
flowchart TD
  A["Tài liệu"] --> B["Parse File"]
  B --> C["Chunking"]
  C --> D["Embedding"]
  D --> E["Vector Index"]
  E --> F["Truy xuất chunk"]
```

Theo tài liệu khóa học, ví dụ một PDF 100 trang có thể tạo khoảng 800 chunk. Đây là ví dụ minh họa, không phải quy tắc cố định: số chunk thay đổi theo độ dài, bố cục, cách phân tích và cấu hình chia đoạn. Chunk quá lớn có thể chứa nhiều chủ đề khiến kết quả kém tập trung; chunk quá nhỏ có thể mất ngữ cảnh, chẳng hạn câu trả lời nằm ở đoạn sau mà không còn phần nêu chủ thể.

### 5.4. Rà soát và chỉnh chunk

Một chunk tốt thường giữ được ý trọn vẹn, đủ ngữ cảnh để hiểu độc lập và không trộn quá nhiều chủ đề. RAGFlow cho phép người dùng chỉnh nội dung chunk, thêm từ khóa và thêm câu hỏi liên quan. Chẳng hạn, chunk có câu “Transformer architecture was introduced in 2017...” có thể được gắn các từ khóa `transformer`, `attention`, `bert`, `gpt`.

Từ khóa bổ sung có thể hỗ trợ tìm kiếm khi cách người hỏi diễn đạt khác với từ ngữ trong đoạn. Câu hỏi liên quan có thể giúp hệ thống kết nối các cách hỏi thường gặp với nội dung tương ứng. Tuy nhiên, metadata không sửa được nội dung sai hoặc chunk bị cắt mất ý. Cần kiểm tra văn bản thực tế và giữ từ khóa đúng chủ đề.

### 5.5. Kiểm tra truy xuất trước khi tạo chatbot

**Retrieval Testing** (kiểm thử truy xuất) dùng câu hỏi để xem hệ thống có tìm đúng thông tin trong dataset hay không. Ví dụ câu hỏi “What is transformer?” có thể khớp chunk nói rằng Transformer là một kiến trúc mạng nơ-ron được giới thiệu vào năm 2017. Giao diện đồng thời hiển thị trích dẫn từ chunk gốc để người dùng kiểm tra căn cứ.

Kết quả cần xem không chỉ là câu trả lời. Hãy kiểm tra chunk được tìm thấy có đúng chủ đề không, nội dung có đủ để trả lời không, và trích dẫn có dẫn về phần liên quan không. Nếu chunk đúng mà câu trả lời vẫn lạc đề, vấn đề có thể nằm ở hướng dẫn hoặc cách mô hình tổng hợp. Nếu chunk sai hoặc không có, hãy xem lại parse, cách chia đoạn và từ khóa.

### 5.6. Cấu hình chatbot

**Chatbot** (trợ lý hội thoại) dựa trên dataset có thể được tạo tại tab Chat bằng nút Create Chat. Các thiết lập chính gồm:

| Thiết lập | Vai trò |
|---|---|
| Assistant Name | Tên chatbot để nhận diện |
| Datasets | Dataset được phép dùng làm tri thức |
| Chat Model | Mô hình LLM tạo câu trả lời |
| System Prompt | Chỉ dẫn về cách chatbot phản hồi |

Ví dụ cấu hình trong tài liệu khóa học là Assistant: Research Assistant, Dataset: AI_Papers, Model: GPT-4. Tên dataset trong ví dụ tạo dataset trước đó là `AI_Research_Papers`; khi cấu hình thực tế, hãy chọn đúng dataset đang tồn tại thay vì coi hai tên là tự động đồng nhất. System Prompt nên mô tả phạm vi và cách trả lời, chẳng hạn yêu cầu dựa vào nội dung được truy xuất và nêu rõ khi không tìm thấy căn cứ.

## 6. Giải thích chi tiết

### Vì sao phải xem chunk?

Truy xuất không làm việc trực tiếp với “ý định” của cả cuốn PDF. Nó tìm trên những đơn vị đã được phân tích và lập chỉ mục. Nếu tiêu đề nằm ở một chunk còn phần giải thích nằm ở chunk khác, câu hỏi về tiêu đề có thể chỉ tìm thấy một mảnh rời. Rà soát chunk giúp phát hiện ranh giới cắt bất hợp lý, phần trùng lặp hoặc văn bản bị lỗi do parse.

Một chiến lược thực tế là thử câu hỏi đại diện cho các cách người dùng sẽ hỏi: gọi đúng tên thuật ngữ, mô tả bằng từ đồng nghĩa, hoặc hỏi về quan hệ giữa hai khái niệm. Ghi nhận chunk được trả về và lý do nó đủ hoặc chưa đủ để trả lời. Đây là kiểm tra chất lượng dữ liệu và truy xuất, chưa phải đánh giá toàn diện chất lượng hệ thống; đánh giá hệ thống được học ở phần sau của khóa.

> [!TIP] Sửa đúng chỗ
> Nếu câu hỏi không tìm thấy đoạn liên quan, kiểm tra trạng thái parse, nội dung chunk, từ khóa và dataset được chọn. Nếu đoạn đúng đã xuất hiện nhưng câu trả lời thiếu chính xác, xem tiếp System Prompt và cấu hình mô hình.

### Từ chỉnh sửa đến chatbot

Chỉnh chunk thủ công hữu ích khi tài liệu có bảng, tiêu đề hoặc thuật ngữ mà bộ phân tích không giữ được quan hệ. Khi sửa, ưu tiên làm rõ nội dung gốc thay vì thêm lời khẳng định mới. Từ khóa nên là biến thể chính tả, tên chủ đề hoặc thuật ngữ liên quan thực sự. Câu hỏi liên quan nên mô tả câu hỏi mà chunk có thể trả lời, không mở rộng quá phạm vi.

Sau khi kiểm thử riêng truy xuất, tạo chatbot và liên kết đúng dataset. Một chatbot có tên hợp lý nhưng chọn nhầm dataset sẽ trả lời trên tập tri thức sai. Tương tự, chọn Chat Model chỉ định mô hình tạo văn bản, không bảo đảm rằng chunk tìm được chính xác. System Prompt điều khiển cách dùng ngữ cảnh và cách trình bày; nó không thể bổ sung dữ kiện chưa có trong tài liệu.

> [!WARNING] Đừng bỏ qua căn cứ
> Câu trả lời nghe trôi chảy chưa chứng minh truy xuất tốt. Hãy mở trích dẫn và đối chiếu nội dung chunk với câu hỏi, nhất là khi câu trả lời chứa con số, tên riêng hoặc kết luận quan trọng.

## 7. Ví dụ minh họa

Giả sử một nhóm nghiên cứu muốn hỏi đáp trên các bài báo về kiến trúc Transformer.

1. **Tạo dataset:** nhóm mở Dataset, chọn Create Dataset và đặt tên `AI_Research_Papers`. Tên thể hiện rõ chủ đề, nên dễ quản lý khi sau này có bộ dữ liệu khác.
2. **Tải tài liệu:** nhóm dùng Add File → Local Files để nạp các PDF và DOCX. Các định dạng này thuộc nhóm Document được hỗ trợ.
3. **Parse và chia chunk:** nhóm chạy Parse File. Một PDF 100 trang trong ví dụ của tài liệu khóa học có thể được chia khoảng 800 chunk; con số thực tế tùy tài liệu và cấu hình. Nhóm xem một số đoạn quanh phần mô tả Transformer để xác nhận câu và tiêu đề không bị tách làm mất nghĩa.
4. **Bổ sung metadata:** ở chunk nói về kiến trúc Transformer, nhóm thêm `transformer`, `attention`, `bert`, `gpt` nếu các khái niệm này thực sự xuất hiện hoặc có liên quan trong ngữ cảnh. Nhóm không gắn từ khóa chỉ để tăng khả năng khớp.
5. **Kiểm thử:** nhóm thử câu “What is transformer?” rồi mở trích dẫn. Nếu chunk nói về kiến trúc mạng nơ-ron và mốc giới thiệu 2017, kết quả có căn cứ để trả lời câu hỏi. Nếu chỉ có một đoạn nhắc đến GPT mà không định nghĩa Transformer, nhóm chỉnh lại dữ liệu hoặc metadata trước.
6. **Tạo chatbot:** trong Chat, nhóm chọn Create Chat, đặt Assistant Name là Research Assistant, chọn dataset thực tế đang dùng, chọn Chat Model và viết System Prompt yêu cầu trả lời dựa trên ngữ cảnh truy xuất. Sau đó nhóm thử lại câu hỏi trong giao diện chatbot để kiểm tra toàn luồng.

## 8. Thực hành

Tạo kế hoạch dataset cho bộ tài liệu nội bộ giả định gồm một PDF hướng dẫn và một bảng CSV danh mục thuật ngữ. Chưa cần chạy hệ thống; hãy viết ra cách bạn sẽ chuẩn bị và kiểm tra.

- [ ] Chọn tên dataset và nêu lý do.
- [ ] Ghi đúng luồng tải tệp và bước cần chạy sau khi upload.
- [ ] Nêu các dạng chunk có thể gây khó truy xuất và cách bạn sẽ rà soát.
- [ ] Viết hai câu hỏi kiểm thử: một câu dùng thuật ngữ trong tài liệu, một câu diễn đạt lại.
- [ ] Liệt kê bốn thiết lập chatbot và mô tả mục đích mỗi thiết lập.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ, đặt tên `HuongDanNoiBo`. Tải PDF và CSV qua Add File → Local Files, sau đó chạy Parse File để hệ thống phân tích và chia nội dung. Rà soát chunk bị cắt giữa định nghĩa và giải thích hoặc bảng CSV bị mất quan hệ giữa tên thuật ngữ với mô tả. Có thể hỏi “Thuật ngữ X nghĩa là gì?” và “Tài liệu giải thích X theo cách nào?” rồi kiểm tra chunk cùng trích dẫn được trả về. Khi tạo chatbot, đặt Assistant Name để nhận diện, chọn Datasets là `HuongDanNoiBo`, chọn Chat Model phù hợp với môi trường, và viết System Prompt quy định cách dùng nội dung truy xuất, cách nêu căn cứ và cách báo khi thiếu thông tin.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dataset với huấn luyện mô hình** — dataset cung cấp tài liệu để truy xuất; nó không mặc nhiên cập nhật trọng số LLM.
- **Nhầm upload xong với sẵn sàng truy xuất** — sau upload còn cần Parse File, chunking, embedding và tạo chỉ mục.
- **Nhầm nhiều chunk với truy xuất tốt** — số lượng không cho biết chunk có giữ đúng ngữ cảnh hay không.
- **Nhầm câu trả lời trôi chảy với kết quả có căn cứ** — mở trích dẫn và xác nhận chunk thật sự hỗ trợ câu trả lời.

## 10. Giải thích bằng lời của bạn

1. Dataset khác gì với một mô hình đã được huấn luyện?
2. Hãy mô tả đường đi từ một tệp tải lên đến một chunk có thể được truy xuất.
3. Bạn sẽ xem những gì trong Retrieval Testing để quyết định cần sửa dữ liệu hay cấu hình chatbot?
4. Giải thích vai trò của Assistant Name, Datasets, Chat Model và System Prompt.

## 11. Câu hỏi ôn tập

### Câu 1

Trong RAGFlow, dataset chủ yếu đóng vai trò gì?

A. Tập hợp tài liệu được dùng làm tri thức để truy xuất khi hỏi đáp.  
B. Bộ trọng số mới thay thế mô hình LLM đã chọn.  
C. Danh sách người dùng được phép mở giao diện quản trị.  
D. Tệp cấu hình chỉ lưu tên và màu giao diện chatbot.  

**Đáp án:** A. **Giải thích:** Dataset tập hợp tài liệu phục vụ truy xuất; nó không tự huấn luyện lại mô hình, quản lý người dùng hay chỉ lưu giao diện.

### Câu 2

Sau khi tải tệp vào dataset, thao tác nào cần thiết để hệ thống phân tích nội dung?

A. Chọn Chat Model và bắt đầu hội thoại ngay.  
B. Chạy Parse File để xử lý tài liệu.  
C. Đổi tên tệp thành tên chatbot.  
D. Xóa metadata rồi tạo lại dataset.  

**Đáp án:** B. **Giải thích:** Parse File phân tích tài liệu để các bước tiếp theo có thể chia chunk và lập chỉ mục.

### Câu 3

Tài liệu khóa học nêu ví dụ nào về số chunk?

A. PDF 100 trang tạo chính xác 800 chunk trong mọi cấu hình.  
B. PDF 800 trang tạo khoảng 100 chunk sau khi parse.  
C. PDF 100 trang có thể tạo khoảng 800 chunk.  
D. Mọi tệp PDF đều tạo số chunk bằng số trang.  

**Đáp án:** C. **Giải thích:** Ví dụ được nêu là PDF 100 trang tạo khoảng 800 chunk; đây không phải cam kết cố định cho mọi tài liệu.

### Câu 4

(Giả sử) Retrieval Testing trả về một chunk đúng chủ đề và có trích dẫn phù hợp, nhưng chatbot vẫn tổng hợp lạc đề. Nên kiểm tra phần nào tiếp theo?

A. Tên tệp PDF trong thư mục máy tính.  
B. Số trang của tài liệu trước khi upload.  
C. Tên dataset có chứa dấu gạch dưới hay không.  
D. System Prompt và cách mô hình dùng ngữ cảnh truy xuất.  

**Đáp án:** D. **Giải thích:** Khi chunk tìm được đã phù hợp, cần xem chỉ dẫn và cách mô hình tổng hợp; đổi tên tệp không giải quyết lỗi diễn đạt.

### Câu 5

Những thao tác nào RAGFlow cho phép làm thủ công với chunk? (chọn nhiều)

A. Chỉnh sửa nội dung chunk.  
B. Thêm từ khóa cho chunk.  
C. Thêm câu hỏi liên quan.  
D. Tự động thay đổi trọng số của Chat Model.  

**Đáp án:** A, B, C. **Giải thích:** Có thể sửa nội dung, bổ sung từ khóa và câu hỏi liên quan; các thao tác này không đồng nghĩa với huấn luyện mô hình.

### Câu 6

Đúng hay sai: Nếu chatbot tạo câu trả lời trôi chảy, điều đó đủ chứng minh chunk được truy xuất có căn cứ và chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần kiểm tra chunk và trích dẫn; độ trôi chảy không xác nhận nội dung được truy xuất có hỗ trợ câu trả lời.

### Câu 7

Nêu bốn thiết lập chính khi tạo chatbot dựa trên dataset và chức năng của chúng.  
**Đáp án:** Assistant Name đặt tên chatbot; Datasets chọn tập tài liệu làm tri thức; Chat Model chọn mô hình tạo câu trả lời; System Prompt hướng dẫn chatbot phản hồi và sử dụng ngữ cảnh.

## 12. Tóm tắt kiến thức

- Dataset gom tài liệu làm tri thức truy xuất, không đồng nghĩa với việc huấn luyện lại LLM.
- Luồng xử lý là upload, Parse File, chunking, embedding và tạo vector index.
- Số chunk phụ thuộc tài liệu và cấu hình; cần xem chất lượng và ngữ cảnh của từng đoạn.
- Có thể chỉnh nội dung chunk, thêm từ khóa và câu hỏi liên quan để hỗ trợ truy xuất.
- Retrieval Testing giúp kiểm tra câu hỏi, chunk tìm được và trích dẫn trước khi cấu hình chatbot.
- Chatbot cần tên, dataset, mô hình LLM và System Prompt được thiết lập phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow.
- Khái niệm RAG và truy xuất ngữ nghĩa.
- Chunking văn bản, embedding và chỉ mục vector.
- Thiết kế kiểm thử truy xuất cho hệ thống hỏi đáp.

## 14. Bài học tiếp theo

Đọc [Empty response, API, so sánh và ứng dụng](./03-empty-response-api-so-sanh-va-ung-dung.md) để tìm hiểu cách xử lý phản hồi rỗng, gọi API và đặt RAGFlow cạnh các lựa chọn khác.
