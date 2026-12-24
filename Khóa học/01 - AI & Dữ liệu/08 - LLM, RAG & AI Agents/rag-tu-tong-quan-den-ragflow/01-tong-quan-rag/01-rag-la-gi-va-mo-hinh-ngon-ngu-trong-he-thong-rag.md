---
id: "rag-flow--01"
title: "RAG là gì và mô hình ngôn ngữ trong hệ thống RAG"
description: "Giải thích được RAG, vai trò của mô hình ngôn ngữ và truy xuất, cùng cách hai thành phần phối hợp trong một hệ thống hỏi đáp."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "llm", "retrieval", "langchain"]
objectives:
  - "Giải thích RAG và các mục tiêu chính của kỹ thuật này."
  - "So sánh vai trò của mô hình ngôn ngữ và hệ thống truy xuất dữ liệu."
  - "Mô tả luồng phối hợp giữa truy xuất, ngữ cảnh và tạo câu trả lời."
  - "Nhận diện giới hạn của RAG và nêu các bước tích hợp mô hình vào pipeline."
prerequisites:
  - "Khuyến nghị biết Python cơ bản, biết dùng dòng lệnh và khái niệm API"
assessment: true
---

# RAG là gì và mô hình ngôn ngữ trong hệ thống RAG
> [!SUMMARY] Tóm tắt nhanh
> RAG kết hợp truy xuất tài liệu bên ngoài với khả năng tạo sinh của mô hình ngôn ngữ. Nhờ vậy, câu trả lời có thể dựa trên thông tin phù hợp và cập nhật hơn, dù chất lượng vẫn phụ thuộc vào dữ liệu và cách truy xuất.

## 1. Tổng quan
Trí tuệ nhân tạo (**Artificial Intelligence**, AI) và xử lý ngôn ngữ tự nhiên (**Natural Language Processing**, NLP) giúp máy tính xử lý và tạo văn bản. Mô hình ngôn ngữ lớn (**Large Language Model**, LLM) có thể trả lời câu hỏi, tóm tắt, dịch thuật và hỗ trợ ra quyết định dựa trên dữ liệu. Tuy nhiên, kiến thức của mô hình chủ yếu hình thành từ dữ liệu huấn luyện trước đó, nên mô hình có thể thiếu thông tin mới hoặc trả lời sai. Bài mở đầu này giới thiệu RAG, hai thành phần cốt lõi và vị trí của mô hình ngôn ngữ trong pipeline; các bài tiếp theo sẽ đi sâu vào chia văn bản, embeddings, truy xuất và triển khai.

## 2. Mục tiêu học tập
- [ ] Giải thích RAG và các mục tiêu chính của kỹ thuật này.
- [ ] So sánh vai trò của mô hình ngôn ngữ và hệ thống truy xuất dữ liệu.
- [ ] Mô tả luồng phối hợp giữa truy xuất, ngữ cảnh và tạo câu trả lời.
- [ ] Nhận diện giới hạn của RAG và nêu các bước tích hợp mô hình vào pipeline.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết Python cơ bản, biết dùng dòng lệnh và hiểu khái niệm API; tuy vậy, bài giải thích đủ để bạn học độc lập. Có hai ý cần nhớ: mô hình ngôn ngữ tạo văn bản từ đầu vào; dữ liệu bên ngoài là tài liệu hoặc cơ sở dữ liệu mà hệ thống có thể tìm kiếm khi nhận câu hỏi.

## 4. Thử đoán trước
1. Vì sao một mô hình trả lời trôi chảy vẫn có thể đưa thông tin lỗi thời?
2. Trong RAG, thành phần nào tìm tài liệu và thành phần nào viết câu trả lời?
3. Nếu truy xuất nhầm tài liệu, mô hình có thể tự sửa hoàn toàn lỗi đó không?

## 5. Kiến thức cốt lõi

### 5.1. RAG giải quyết vấn đề gì?
**Retrieval-Augmented Generation** (RAG, tạo sinh có tăng cường truy xuất) là cách cải thiện việc tạo văn bản bằng cách kết hợp mô hình ngôn ngữ với hệ thống tìm kiếm thông tin. Trước khi trả lời, hệ thống tìm những tài liệu liên quan từ nguồn bên ngoài, rồi đưa chúng vào ngữ cảnh cho mô hình. Như vậy, mô hình có cơ sở cụ thể hơn thay vì chỉ dựa vào những gì đã học trong quá trình huấn luyện.

Mục tiêu chính là nâng cao độ chính xác của câu trả lời, cho phép truy cập dữ liệu bên ngoài, và giúp tri thức của hệ thống dễ cập nhật hoặc mở rộng. RAG không tự làm cho mọi câu trả lời đúng: tài liệu có thể thiếu, cũ, hoặc không liên quan; mô hình cũng có thể diễn giải sai.

### 5.2. Hai thành phần chính
**Generative Language Model** (mô hình ngôn ngữ sinh) nhận câu hỏi cùng ngữ cảnh và tạo câu trả lời. **Data Retrieval System** (hệ thống truy xuất dữ liệu) tìm tài liệu liên quan từ nguồn bên ngoài và cung cấp kết quả cho mô hình. Một bên tổng hợp câu chữ; bên kia tìm bằng chứng.

| Thành phần | Việc chính | Đầu vào thường gặp | Kết quả |
|---|---|---|---|
| Mô hình ngôn ngữ sinh | Tạo câu trả lời hoặc nội dung | Câu hỏi và ngữ cảnh | Văn bản được tạo |
| Hệ thống truy xuất dữ liệu | Tìm thông tin liên quan | Câu hỏi hoặc truy vấn | Tài liệu, đoạn trích phù hợp |

Luồng khái quát:

```mermaid
flowchart LR
    A["Câu hỏi người dùng"] --> B["Hệ thống truy xuất"]
    B --> C["Tài liệu liên quan"]
    C --> D["Mô hình ngôn ngữ"]
    A --> D
    D --> E["Câu trả lời"]
```

### 5.3. Mô hình ngôn ngữ trong hệ thống RAG
Mô hình ngôn ngữ vẫn là trung tâm của bước tạo sinh, nhưng trong RAG nó nhận thêm thông tin đã truy xuất. Nó có thể diễn đạt câu trả lời, nối các ý trong tài liệu và phản hồi theo yêu cầu. Khả năng này hữu ích cho hỏi đáp, tóm tắt, dịch thuật hoặc hỗ trợ quyết định dựa trên dữ liệu được cung cấp.

Để tích hợp mô hình, hệ thống cần một **interface** (giao diện kết nối) để gửi đầu vào và nhận đầu ra. Sau đó, các **components** (khối chức năng) như truy xuất và tạo sinh được liên kết thành một **pipeline** (chuỗi xử lý). Một pipeline hoàn chỉnh phối hợp các khối để giải quyết một nhiệm vụ thực tế, thay vì để mô hình hoạt động tách rời.

### 5.4. Phạm vi khóa học
Khóa học đi từ kiến trúc tổng thể và thành phần pipeline đến hệ thống RAG cơ bản, rồi hướng dẫn triển khai bằng LangChain. Các phần tiếp theo sẽ làm rõ chia văn bản, embeddings, vector store, chuỗi hỏi đáp, FAISS, môi trường, nạp dữ liệu website, prompt, RAGFlow và đánh giá. Ở bài này, chỉ cần nắm ý tưởng chung: tìm thông tin trước, rồi tạo câu trả lời dựa trên thông tin đó.

## 6. Giải thích chi tiết
Một mô hình truyền thống ghi nhận các mẫu ngôn ngữ và kiến thức từ dữ liệu huấn luyện. Khi nhận câu hỏi, nó tạo câu trả lời theo những gì đã học. Nếu người dùng hỏi quy định nội bộ mới ban hành hoặc nội dung trong một tài liệu riêng, thông tin ấy có thể chưa nằm trong kiến thức của mô hình. RAG bổ sung một bước tìm kiếm để đưa dữ liệu liên quan vào lần trả lời hiện tại.

Ví dụ minh họa: nhân viên hỏi “Chính sách nghỉ phép hiện tại quy định thế nào?”. Hệ thống truy xuất tìm đoạn chính sách đang lưu, chuyển đoạn đó cùng câu hỏi cho mô hình. Mô hình diễn đạt nội dung thành câu trả lời dễ đọc. Nếu chính sách vừa được cập nhật trong kho dữ liệu và hệ thống truy xuất lấy đúng bản mới, câu trả lời có cơ hội phản ánh thông tin mới mà không cần huấn luyện lại mô hình chỉ để ghi nhớ đoạn đó.

> [!TIP] Mẹo
> Hãy phân vai bằng hai động từ: retriever tìm, generator viết. Khi phân tích lỗi, kiểm tra riêng việc tìm tài liệu và việc diễn giải tài liệu.

RAG có thể tăng độ chính xác và giảm sai lệch bằng cách cung cấp tài liệu liên quan. Tuy nhiên, đây là khả năng chứ không phải bảo đảm. Nếu tài liệu truy xuất không hỗ trợ câu trả lời, mô hình vẫn có thể suy diễn quá mức. Nếu nguồn dữ liệu chưa cập nhật, hệ thống cũng không thể biết nội dung mới chỉ nhờ có RAG.

> [!WARNING] Giới hạn
> Truy xuất đúng tài liệu không đồng nghĩa câu trả lời chắc chắn đúng. Cần xem cả mức phù hợp của tài liệu, cách đưa ngữ cảnh vào prompt và cách mô hình tổng hợp.

Việc tích hợp vì thế cần ba việc liên tiếp: thiết lập giao diện kết nối với mô hình; kết nối mô hình với các thành phần còn lại; liên kết các khối thành pipeline. API là một cách phổ biến để một chương trình gửi yêu cầu đến dịch vụ mô hình, nhưng cũng có thể dùng mô hình chạy trong môi trường riêng. Các lựa chọn cụ thể về nhà cung cấp và công cụ sẽ xuất hiện ở phần sau của khóa.

## 7. Ví dụ minh họa
Giả sử một nhóm hỗ trợ có bộ hướng dẫn xử lý yêu cầu khách hàng. Một nhân viên hỏi: “Khách cần đổi địa chỉ giao hàng sau khi đơn đã gửi thì làm gì?”

1. Hệ thống nhận câu hỏi. Đây là truy vấn cần dùng để tìm nội dung liên quan.
2. Hệ thống truy xuất tìm các đoạn trong hướng dẫn có nội dung về thay đổi địa chỉ và trạng thái đơn hàng.
3. Các đoạn tìm được được ghép vào ngữ cảnh gửi cho mô hình cùng câu hỏi. Lý do là mô hình cần biết căn cứ cụ thể để trả lời.
4. Mô hình tạo câu trả lời bằng ngôn ngữ tự nhiên, chẳng hạn tóm tắt các bước có trong hướng dẫn.
5. Người dùng hoặc hệ thống có thể đối chiếu câu trả lời với tài liệu. Nếu đoạn tìm được nói về đơn chưa gửi, câu trả lời cho đơn đã gửi có thể không phù hợp; khi đó cần cải thiện truy xuất hoặc yêu cầu mô hình nêu rõ giới hạn.

RAG hỗ trợ nối câu hỏi với tri thức ngoài mô hình. Chất lượng của câu trả lời phụ thuộc vào cả tài liệu, bước tìm kiếm và bước tạo sinh.

## 8. Thực hành
**Đề bài:** Chọn một bộ tài liệu mà bạn có thể hình dung, chẳng hạn quy định của câu lạc bộ hoặc hướng dẫn sử dụng thiết bị. Viết một câu hỏi người dùng có thể đặt, rồi mô tả cách một hệ thống RAG tìm thông tin và tạo câu trả lời.

- [ ] Nêu rõ câu hỏi.
- [ ] Xác định tài liệu bên ngoài có thể trả lời câu hỏi.
- [ ] Ghi riêng việc của hệ thống truy xuất và việc của mô hình ngôn ngữ.
- [ ] Nêu một trường hợp có thể làm câu trả lời sai hoặc thiếu căn cứ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giả sử tài liệu là nội quy câu lạc bộ và câu hỏi là “Thành viên có thể mượn phòng vào cuối tuần không?”. Hệ thống truy xuất tìm đoạn quy định về thời gian sử dụng phòng. Mô hình đọc câu hỏi cùng đoạn đó rồi diễn đạt câu trả lời. Nếu tài liệu chỉ nói giờ mở cửa ngày thường, hệ thống chưa có căn cứ về cuối tuần; câu trả lời nên nêu rằng tài liệu tìm được chưa đủ thông tin, thay vì khẳng định.

</details>

## 9. Những lỗi thường gặp
- **Nhầm RAG với huấn luyện lại mô hình** — RAG tìm tài liệu khi trả lời; huấn luyện lại thay đổi tham số mô hình bằng dữ liệu huấn luyện.
- **Nhầm truy xuất với tạo sinh** — truy xuất chọn thông tin liên quan; tạo sinh dùng đầu vào để viết văn bản.
- **Nhầm có tài liệu là chắc chắn đúng** — tài liệu có thể lỗi thời hoặc không khớp câu hỏi, và mô hình có thể diễn giải sai.
- **Nhầm cập nhật tri thức với cập nhật trọng số** — thay đổi kho dữ liệu có thể giúp RAG dùng thông tin mới; điều đó không có nghĩa mô hình đã được huấn luyện lại.

## 10. Giải thích bằng lời của bạn
1. RAG là gì, diễn đạt trong một hoặc hai câu?
2. Vì sao mô hình ngôn ngữ có thể thiếu thông tin mới?
3. Hệ thống truy xuất và mô hình ngôn ngữ đóng góp gì khác nhau?
4. Nêu một lý do khiến hệ thống RAG vẫn có thể trả lời sai.

## 11. Câu hỏi ôn tập

### Câu 1
RAG kết hợp những khả năng nào để tạo câu trả lời?

A. Nén tệp và huấn luyện lại mô hình mỗi khi có câu hỏi  
B. Truy xuất thông tin bên ngoài và tạo sinh bằng mô hình ngôn ngữ  
C. Dịch câu hỏi sang nhiều ngôn ngữ rồi chọn câu dài nhất  
D. Lưu mọi câu trả lời vào bộ nhớ của mô hình trước khi phản hồi  

**Đáp án:** B. **Giải thích:** RAG tìm thông tin liên quan rồi dùng mô hình ngôn ngữ tạo câu trả lời; các lựa chọn còn lại không mô tả sự kết hợp cốt lõi này.

### Câu 2
Vai trò chính của hệ thống truy xuất dữ liệu trong RAG là gì?

A. Tạo văn bản tự nhiên từ câu hỏi mà không cần tài liệu  
B. Huấn luyện mô hình để ghi nhớ toàn bộ kho dữ liệu  
C. Đánh giá ngữ pháp của câu trả lời sau khi tạo  
D. Tìm và cung cấp tài liệu liên quan từ nguồn bên ngoài  

**Đáp án:** D. **Giải thích:** Truy xuất tìm tài liệu phù hợp; tạo văn bản là vai trò chính của mô hình ngôn ngữ.

### Câu 3
Điều nào mô tả đúng nhất giới hạn kiến thức của mô hình ngôn ngữ truyền thống?

A. Kiến thức chủ yếu dựa trên dữ liệu huấn luyện trước đó nên có thể thiếu thông tin mới  
B. Mô hình luôn truy cập được mọi tài liệu riêng của người dùng  
C. Mô hình chỉ xử lý được câu hỏi viết bằng một ngôn ngữ  
D. Mô hình không thể tóm tắt hoặc dịch văn bản  

**Đáp án:** A. **Giải thích:** Kiến thức mô hình chủ yếu đến từ dữ liệu huấn luyện, nên không mặc nhiên biết dữ liệu mới hoặc dữ liệu riêng.

### Câu 4
Trong một pipeline RAG, những nội dung nào đúng? (chọn nhiều)

A. Mô hình ngôn ngữ có thể nhận câu hỏi và ngữ cảnh được truy xuất  
B. Hệ thống truy xuất chịu trách nhiệm diễn đạt câu trả lời cuối cùng  
C. Các khối chức năng cần được kết nối để phối hợp xử lý  
D. Tài liệu bên ngoài có thể giúp hệ thống dùng thông tin cập nhật hơn  

**Đáp án:** A, C, D. **Giải thích:** Mô hình nhận ngữ cảnh để tạo câu trả lời, các khối cần kết nối và dữ liệu ngoài có thể cập nhật; truy xuất không phải thành phần diễn đạt đầu ra.

### Câu 5
Đúng hay sai: Khi RAG truy xuất được một tài liệu liên quan, câu trả lời tạo ra luôn chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tài liệu có thể không đủ hoặc bị diễn giải sai; truy xuất liên quan không bảo đảm câu trả lời đúng.

### Câu 6
Giả sử một tổ chức cập nhật tài liệu hướng dẫn trong kho mà hệ thống RAG tìm kiếm. Vì sao điều này có thể giúp câu trả lời phản ánh thông tin mới?

A. Vì mọi bản cập nhật tài liệu tự động thay đổi trọng số của mô hình  
B. Vì hệ thống có thể truy xuất tài liệu mới và đưa nội dung đó vào ngữ cảnh  
C. Vì câu trả lời cũ sẽ được thay bằng văn bản dài hơn  
D. Vì mô hình không cần đọc câu hỏi khi có tài liệu mới  

**Đáp án:** B. **Giải thích:** RAG có thể tìm bản tài liệu mới từ kho dữ liệu rồi cung cấp cho mô hình; việc này không đồng nghĩa cập nhật trọng số.

### Câu 7
Nêu ngắn gọn luồng phối hợp giữa hệ thống truy xuất và mô hình ngôn ngữ trong RAG.

**Đáp án:** Hệ thống truy xuất dùng câu hỏi để tìm tài liệu liên quan từ nguồn bên ngoài. Mô hình ngôn ngữ nhận câu hỏi cùng tài liệu đó, rồi tạo câu trả lời dựa trên ngữ cảnh được cung cấp.

## 12. Tóm tắt kiến thức
- RAG kết hợp truy xuất dữ liệu bên ngoài với khả năng tạo sinh của mô hình ngôn ngữ.
- Truy xuất tìm tài liệu; mô hình ngôn ngữ tạo câu trả lời từ câu hỏi và ngữ cảnh.
- RAG hướng đến câu trả lời chính xác hơn, truy cập dữ liệu ngoài và mở rộng khả năng cập nhật tri thức.
- Chất lượng RAG phụ thuộc vào độ phù hợp của tài liệu và cách mô hình sử dụng ngữ cảnh.
- Tích hợp hệ thống cần giao diện kết nối và các khối chức năng được liên kết thành pipeline.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa “RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow”.
- Retrieval-Augmented Generation
- Large Language Models
- Natural Language Processing

## 14. Bài học tiếp theo
Tiếp theo, học [Chia văn bản, embeddings và vector store](./02-chia-van-ban-embeddings-va-vector-store.md) để hiểu tài liệu được chuẩn bị và lưu trữ thế nào trước khi hệ thống truy xuất.
