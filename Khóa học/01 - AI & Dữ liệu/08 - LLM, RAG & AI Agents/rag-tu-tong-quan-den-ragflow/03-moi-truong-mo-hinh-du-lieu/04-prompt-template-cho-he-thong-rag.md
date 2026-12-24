---
id: "rag-flow--11"
title: "Prompt template cho hệ thống RAG"
description: "Thiết kế prompt có cấu trúc để kết hợp câu hỏi và ngữ cảnh truy xuất, giúp mô hình trả lời nhất quán trong hệ thống RAG."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "prompt-template", "retrieval-qa"]
objectives:
  - "Giải thích vai trò của PromptTemplate trong pipeline RAG."
  - "Phân biệt instructions với input variables và nêu chức năng của question, context."
  - "Mô tả cách câu hỏi và ngữ cảnh truy xuất được ghép thành prompt gửi tới mô hình."
  - "Vận dụng nguyên tắc thiết kế prompt để giới hạn phạm vi và định dạng câu trả lời."
prerequisites:
  - "Nạp tài liệu từ website bằng LangChain"
assessment: true
---

# Prompt template cho hệ thống RAG
> [!SUMMARY] Tóm tắt nhanh
> Prompt template biến hướng dẫn, câu hỏi và ngữ cảnh truy xuất thành đầu vào có cấu trúc cho mô hình. Bài này giúp bạn thiết kế lớp hướng dẫn để câu trả lời bám đúng tài liệu, nhất quán và dễ bảo trì.

## 1. Tổng quan
Ở các bài trước, bạn đã thấy một hệ thống RAG truy xuất các đoạn tài liệu liên quan rồi đưa chúng cùng câu hỏi vào mô hình ngôn ngữ. Nếu phần hướng dẫn gửi kèm không rõ ràng, mô hình có thể trả lời lệch mục tiêu, dùng kiến thức ngoài tài liệu hoặc trình bày mỗi lần một kiểu. **Prompt template** (mẫu lời nhắc) giải quyết việc đó bằng cách tách phần chỉ dẫn cố định khỏi các dữ liệu thay đổi theo truy vấn. Đây là bước kết nối dữ liệu đã nạp và truy xuất với mô hình đã khởi tạo, trước khi chuyển sang tìm hiểu nền tảng RAGFlow.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của PromptTemplate trong pipeline RAG.
- [ ] Phân biệt instructions với input variables và nêu chức năng của question, context.
- [ ] Mô tả cách câu hỏi và ngữ cảnh truy xuất được ghép thành prompt gửi tới mô hình.
- [ ] Vận dụng nguyên tắc thiết kế prompt để giới hạn phạm vi và định dạng câu trả lời.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Nạp tài liệu từ website bằng LangChain](./03-nap-tai-lieu-tu-website-bang-langchain.md), đặc biệt là ý tưởng tài liệu được nạp, chia nhỏ và cung cấp cho thành phần truy xuất. Hai điều cần nhớ: retriever tìm các đoạn có liên quan đến câu hỏi; mô hình ngôn ngữ tạo câu trả lời từ đầu vào dạng văn bản. Prompt template không tự tìm tài liệu và cũng không thay thế mô hình.

## 4. Thử đoán trước
1. Nếu cùng một hệ thống cần trả lời nhiều câu hỏi, phần nào trong prompt nên thay đổi theo từng truy vấn?
2. Vì sao chỉ gửi câu hỏi mà không gửi ngữ cảnh truy xuất có thể khiến câu trả lời thiếu căn cứ?
3. Nếu không có đoạn tài liệu nào hữu ích, prompt nên hướng mô hình xử lý thế nào?

## 5. Kiến thức cốt lõi

### 5.1. PromptTemplate là gì?
**Large language model** (mô hình ngôn ngữ lớn, LLM) nhận văn bản đầu vào và tạo văn bản đầu ra. Một **instruction** (chỉ dẫn) là phần nói rõ mô hình cần làm gì, trả lời ra sao và dựa trên phạm vi thông tin nào. **PromptTemplate** là lớp do LangChain cung cấp để chuẩn hóa, quản lý cấu trúc prompt khi ứng dụng gửi yêu cầu đến mô hình.

Thay vì ghép chuỗi rời rạc ở nhiều nơi, ta đặt hướng dẫn và các vị trí sẽ được điền dữ liệu trong một mẫu. Cách này làm cấu trúc prompt nhất quán trong pipeline, phân tách rõ chỉ dẫn với biến đầu vào, dễ đọc và dễ quản lý hơn. Một mẫu cũng có thể được tái sử dụng trong nhiều pipeline nếu các biến và mục tiêu tương thích.

### 5.2. Instructions và biến đầu vào
**Input variable** (biến đầu vào) là chỗ trống có tên trong mẫu, được thay bằng giá trị thực khi chạy. Tham số `input_variables` khai báo những biến mà mẫu cần. Trong hỏi đáp RAG, hai biến thường dùng là `question` và `context`:

- `question`: câu hỏi do người dùng gửi.
- `context`: đoạn thông tin liên quan được retriever lấy từ tài liệu.

Phần chỉ dẫn thường giữ ổn định, còn hai giá trị này thay đổi theo từng lượt hỏi. Vì vậy prompt đã điền là **dynamic prompt** (prompt động): nó được tạo riêng theo truy vấn và dữ liệu truy xuất.

### 5.3. Prompt trong pipeline RAG
**Retrieval-augmented generation** (tạo sinh có tăng cường truy xuất, RAG) kết hợp câu hỏi của người dùng với ngữ cảnh ngoài lấy từ tài liệu. Prompt hoàn chỉnh chứa hướng dẫn, `question` và `context`, sau đó được gửi cho mô hình ngôn ngữ để tạo câu trả lời. Nhờ vậy, mô hình có thêm thông tin ngoài dữ liệu đã học ban đầu; câu trả lời có thể đầy đủ và cập nhật hơn nếu tài liệu cung cấp đúng thông tin cần thiết.

```mermaid
flowchart LR
A["Câu hỏi người dùng"] --> B["Retriever tìm đoạn liên quan"]
B --> C["Context"]
A --> D["PromptTemplate"]
C --> D
D --> E["Mô hình ngôn ngữ"]
E --> F["Câu trả lời"]
```

Sơ đồ cho thấy prompt template là điểm ghép, không phải nơi thực hiện truy xuất. Trong ứng dụng hỏi đáp, trợ lý tri thức hoặc tìm kiếm thông minh, vai trò của prompt là quy định cách mô hình sử dụng đầu vào đã ghép.

### 5.4. Ba quyết định khi viết hướng dẫn
Mẫu có thể quy định ba khía cạnh. **Role** (vai trò) nói mô hình đang đảm nhiệm công việc nào, chẳng hạn chuyên gia phát triển phần mềm. **Response style** (phong cách phản hồi) nêu cách diễn đạt, như rõ ràng, ngắn gọn, giải thích thuật ngữ. **Knowledge scope** (phạm vi kiến thức) xác định căn cứ được dùng, chẳng hạn chỉ dựa trên context được cung cấp.

| Thành phần | Thay đổi theo truy vấn? | Ví dụ nội dung | Tác dụng |
|---|---|---|---|
| Instructions | Thường không | Trả lời rõ ràng, chỉ dựa trên context | Điều khiển cách làm và giới hạn phạm vi |
| `question` | Có | “Cách đổi mật khẩu là gì?” | Nêu việc người dùng muốn biết |
| `context` | Có | Các đoạn hướng dẫn đổi mật khẩu | Cung cấp căn cứ bên ngoài |

**Retrieval Question Answering** (hỏi đáp có truy xuất, Retrieval QA) là kiểu pipeline dùng bước truy xuất để đưa tài liệu liên quan vào quá trình hỏi đáp. Template định hướng mô hình khi viết câu trả lời; bản thân nó không bảo đảm tài liệu truy xuất chính xác.

## 6. Giải thích chi tiết

### Tại sao phải tách phần cố định và phần thay đổi?
Hãy tưởng tượng mỗi lần hỏi, người xây dựng tự nối một đoạn hướng dẫn, câu hỏi và các đoạn tài liệu bằng những cách khác nhau. Một lần có thể quên nhắc phạm vi căn cứ, lần khác lại thiếu câu hỏi hoặc trình bày sai định dạng. Khi dùng mẫu, instructions được viết tập trung; các biến được điền đúng chỗ. Điều này giảm sự không nhất quán và giúp sửa hành vi ở một nơi.

Việc tái sử dụng không có nghĩa một mẫu phù hợp với mọi nhiệm vụ. Mẫu dùng cho câu hỏi có căn cứ tài liệu có thể không phù hợp với yêu cầu sáng tác hoặc tóm tắt tự do. Tên biến trong mẫu cũng phải khớp với dữ liệu truyền vào. Nếu template cần `context` nhưng ứng dụng lại truyền một trường tên khác, prompt không thể được điền đúng như dự kiến.

### Vì sao context có thể cải thiện câu trả lời?
Mô hình có kiến thức từ quá trình huấn luyện, nhưng kiến thức đó có thể không chứa tài liệu nội bộ hoặc nội dung mới của hệ thống. Context bổ sung các đoạn liên quan ở thời điểm truy vấn. Mô hình khi ấy có thể dùng nguồn dữ liệu bên ngoài thay vì chỉ dựa vào kiến thức ban đầu. Đây là cơ chế giúp RAG hỗ trợ chatbot hỏi đáp, trợ lý tri thức và tìm kiếm thông minh.

Tuy nhiên, prompt không thể biến đoạn sai thành bằng chứng đúng. Nếu retriever bỏ sót đoạn quan trọng, trả về đoạn không liên quan hoặc context mâu thuẫn, câu trả lời vẫn có thể sai. Chất lượng kết quả còn phụ thuộc chất lượng tài liệu, cách chia đoạn, truy xuất và khả năng tuân theo hướng dẫn của mô hình. Vì thế, nên yêu cầu mô hình nói rõ khi context không đủ căn cứ, thay vì buộc nó đoán.

> [!TIP] Mẹo
> Hãy viết mục tiêu đầu ra bằng động từ cụ thể: “trả lời”, “nêu bước”, “tóm tắt”. Sau đó nói rõ phạm vi căn cứ và cách xử lý khi thiếu thông tin.

> [!WARNING] Cảnh báo
> Câu “hãy trả lời chính xác” không chỉ ra chính xác phải dựa vào đâu. Nếu muốn câu trả lời bám tài liệu, hãy nói rõ context là căn cứ và yêu cầu thừa nhận khi context chưa đủ.

Một mẫu minh họa có thể được diễn đạt như sau: “Bạn là trợ lý kỹ thuật. Trả lời câu hỏi dựa trên context. Nếu context không cung cấp câu trả lời, hãy nói rằng chưa đủ thông tin. Trình bày ngắn gọn, theo từng bước nếu câu hỏi yêu cầu quy trình.” Vai trò tạo kỳ vọng, phong cách định hình cách viết, còn phạm vi kiến thức giới hạn căn cứ. Đây là hướng dẫn, không phải cam kết rằng mô hình luôn làm đúng.

> [!NOTE] Ghi chú
> `context` là dữ liệu truy xuất được chèn vào prompt, không đồng nghĩa với toàn bộ kho tài liệu. Prompt thường nhận một tập đoạn đã được chọn cho truy vấn hiện tại.

## 7. Ví dụ minh họa
Giả sử một nhóm xây trợ lý hỏi đáp cho quy trình hỗ trợ khách hàng. Người dùng hỏi: “Tôi cần làm gì khi không đăng nhập được?” Retriever tìm được đoạn quy định người dùng cần kiểm tra email tài khoản, đặt lại mật khẩu và liên hệ hỗ trợ nếu vẫn lỗi. Ta thiết kế mẫu theo từng bước:

1. **Viết instructions cố định.** Chọn vai trò trợ lý hỗ trợ, yêu cầu hướng dẫn dễ làm theo và giới hạn câu trả lời vào context. Lý do: mô hình biết mục đích, phong cách và phạm vi sử dụng thông tin.
2. **Khai báo biến.** Đặt `question` cho câu hỏi người dùng và `context` cho đoạn quy định truy xuất. Lý do: mỗi truy vấn sẽ có câu hỏi và tài liệu khác nhau, còn cấu trúc vẫn giữ nguyên.
3. **Điền mẫu.** Thay `question` bằng câu hỏi đăng nhập, thay `context` bằng đoạn quy định vừa tìm được. Lúc này prompt động chứa đủ yêu cầu và căn cứ.
4. **Gửi đến mô hình.** Mô hình đọc toàn bộ prompt và tạo hướng dẫn tương ứng. Nếu context không nói cách xử lý một lỗi cụ thể, chỉ dẫn nên khiến trợ lý báo thiếu thông tin thay vì bịa thêm quy trình.

Kết quả tốt phụ thuộc cả truy xuất lẫn hướng dẫn: tìm đúng đoạn nhưng không nói rõ phạm vi có thể khiến mô hình thêm kiến thức ngoài; hướng dẫn chặt nhưng context không liên quan cũng không tạo được câu trả lời có căn cứ.

## 8. Thực hành
Tự thiết kế một prompt template cho trợ lý trả lời câu hỏi từ sổ tay sử dụng thiết bị. Chọn một câu hỏi, một context ngắn tự viết và xác định rõ vai trò, phong cách, phạm vi. Sau đó kiểm tra:

- [ ] Có nêu rõ mô hình cần làm gì không?
- [ ] Có biến `question` cho câu hỏi và `context` cho đoạn truy xuất không?
- [ ] Có hướng dẫn xử lý khi context thiếu câu trả lời không?
- [ ] Có xác định phong cách hoặc định dạng đầu ra phù hợp không?

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án: “Bạn là trợ lý hướng dẫn sử dụng thiết bị. Dựa trên context để trả lời question bằng tiếng Việt, trình bày các bước ngắn nếu cần. Nếu context không đủ thông tin để kết luận, hãy nói rõ điều còn thiếu và không tự thêm quy trình.” Mẫu đặt câu hỏi và context ở hai vị trí riêng. Hướng dẫn có vai trò, phong cách, phạm vi căn cứ và cách ứng xử khi thiếu dữ liệu.

</details>

## 9. Những lỗi thường gặp
- **Nhầm PromptTemplate với retriever** — template sắp xếp chỉ dẫn và dữ liệu; retriever mới tìm đoạn tài liệu liên quan.
- **Nhầm `context` với `question`** — context là thông tin được truy xuất, còn question là điều người dùng muốn biết.
- **Nhầm prompt động với chỉ dẫn thay đổi hoàn toàn** — cấu trúc và instructions có thể giữ ổn định, giá trị biến thay theo mỗi lượt hỏi.
- **Nhầm có context là câu trả lời chắc chắn đúng** — context có thể thiếu hoặc sai; prompt cũng không bảo đảm mô hình luôn tuân thủ.

## 10. Giải thích bằng lời của bạn
1. PromptTemplate giúp pipeline RAG dễ quản lý hơn bằng cách nào?
2. Bạn sẽ giải thích khác nhau giữa instructions và input variables ra sao?
3. `question` và `context` được dùng ở đâu trong một lượt hỏi đáp?
4. Vì sao cần hướng dẫn mô hình thừa nhận khi context không đủ?

## 11. Câu hỏi ôn tập

### Câu 1
Trong LangChain, PromptTemplate chủ yếu đảm nhiệm việc gì?

A. Tạo embedding cho từng đoạn tài liệu  
B. Chuẩn hóa cấu trúc prompt và quản lý các biến đầu vào  
C. Lưu vector trong FAISS để tìm kiếm gần nhất  
D. Tải nội dung website thành tài liệu  

**Đáp án:** B. **Giải thích:** PromptTemplate quản lý cấu trúc prompt và biến. Các lựa chọn còn lại thuộc xử lý embedding, vector store hoặc nạp tài liệu.

### Câu 2
Trong prompt RAG, biến `context` thường chứa nội dung nào?

A. Tên mô hình ngôn ngữ đang chạy  
B. Chỉ dẫn cố định về văn phong  
C. Câu hỏi nguyên văn do người dùng gửi  
D. Các đoạn liên quan được retriever lấy từ tài liệu  

**Đáp án:** D. **Giải thích:** `context` mang thông tin truy xuất được; câu hỏi nằm trong `question`, còn chỉ dẫn là phần cố định của mẫu.

### Câu 3
Prompt động trong hệ thống hỏi đáp RAG thay đổi chủ yếu do yếu tố nào?

A. Giá trị câu hỏi và context thay đổi theo truy vấn  
B. Mọi instructions đều phải viết lại sau mỗi câu hỏi  
C. Retriever tự thay đổi vai trò thành mô hình ngôn ngữ  
D. Kho tài liệu được chuyển thành một prompt duy nhất  

**Đáp án:** A. **Giải thích:** Mẫu giữ cấu trúc, còn giá trị `question` và `context` được điền theo truy vấn. Vai trò retriever và mô hình không bị hoán đổi.

### Câu 4
Những lợi ích nào có thể đến từ việc dùng PromptTemplate? (chọn nhiều)

A. Cấu trúc prompt nhất quán và dễ bảo trì  
B. Bảo đảm retriever luôn tìm đúng mọi đoạn cần thiết  
C. Phân biệt hướng dẫn cố định với dữ liệu đầu vào  
D. Tái sử dụng cấu trúc trong các pipeline tương thích  

**Đáp án:** A, C, D. **Giải thích:** Template hỗ trợ nhất quán, tách instructions khỏi biến và tái sử dụng. Nó không bảo đảm chất lượng truy xuất.

### Câu 5
Đúng hay sai: Khi context được truy xuất có nội dung thiếu hoặc sai, PromptTemplate vẫn bảo đảm mô hình tạo câu trả lời đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Template chỉ định hướng cách dùng đầu vào; nó không sửa được tài liệu sai hoặc bù được context bị thiếu.

### Câu 6
Vai trò, phong cách phản hồi và phạm vi kiến thức trong mẫu prompt giúp định hướng những khía cạnh nào?

A. Vai trò mô tả nhiệm vụ, phong cách điều khiển cách trình bày, phạm vi xác định căn cứ  
B. Vai trò chọn vector, phong cách chia chunk, phạm vi tải tài liệu  
C. Vai trò chỉ đặt tên biến, phong cách tìm kiếm, phạm vi tạo embedding  
D. Vai trò chọn dữ liệu huấn luyện, phong cách đổi mô hình, phạm vi lưu vector  

**Đáp án:** A. **Giải thích:** Ba yếu tố lần lượt định hướng nhiệm vụ, cách trả lời và loại thông tin nên sử dụng. Chúng không thay thế các bước xử lý dữ liệu hay truy xuất.

### Câu 7
Nêu ngắn gọn vì sao một prompt RAG nên có cả câu hỏi và context, và cách xử lý phù hợp khi context không đủ thông tin.

**Đáp án:** Câu hỏi cho biết người dùng muốn biết điều gì, còn context cung cấp căn cứ liên quan từ tài liệu để mô hình trả lời. Nếu context không đủ, prompt nên yêu cầu mô hình nói rõ chưa đủ thông tin thay vì tự đoán.

## 12. Tóm tắt kiến thức
- PromptTemplate của LangChain chuẩn hóa và quản lý cấu trúc prompt.
- Instructions thường cố định; `question` và `context` là biến thay đổi theo truy vấn.
- RAG ghép câu hỏi với context được truy xuất rồi gửi prompt đến mô hình ngôn ngữ.
- Vai trò, phong cách và phạm vi kiến thức giúp câu trả lời phù hợp mục tiêu hơn.
- Prompt có thể hướng dẫn mô hình nhưng không bảo đảm context đúng hoặc truy xuất đầy đủ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow.
- PromptTemplate trong LangChain

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Môi trường, mô hình, dữ liệu và prompt](./05-on-tap-moi-truong-mo-hinh-du-lieu-va-prompt.md) để củng cố cách các thành phần đã học kết nối trong một dự án RAG.
