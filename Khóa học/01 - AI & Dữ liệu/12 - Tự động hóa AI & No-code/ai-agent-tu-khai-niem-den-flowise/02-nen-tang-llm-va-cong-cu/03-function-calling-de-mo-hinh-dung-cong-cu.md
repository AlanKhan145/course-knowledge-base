---
id: "agent-fw--07"
title: "Function calling: để mô hình dùng công cụ"
description: "Giải thích cách LLM yêu cầu công cụ thực hiện tác vụ, đánh giá giới hạn và thiết kế luồng gọi công cụ an toàn cho agent."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "function-calling", "tools"]
objectives:
  - "Giải thích function calling và phân biệt yêu cầu gọi công cụ với việc công cụ thực thi."
  - "Mô tả các bước từ câu hỏi đến kết quả công cụ và câu trả lời của LLM."
  - "So sánh các loại công cụ và vai trò của nhiều LLM trong hệ thống agent."
  - "Vận dụng tiêu chí chọn công cụ, kiểm tra kết quả và giới hạn quyền trong một tình huống."
prerequisites:
  - "LLM, token và giới hạn ngữ cảnh"
assessment: true
---

# Function calling: để mô hình dùng công cụ

> [!SUMMARY] Tóm tắt nhanh
> Function calling cho phép LLM yêu cầu một công cụ chuyên biệt xử lý việc mà mô hình không làm tốt hoặc không thể tự thực hiện. Hiểu rõ luồng yêu cầu, thực thi và kiểm tra kết quả giúp bạn xây agent hữu ích mà vẫn kiểm soát được hành động.

## 1. Tổng quan

LLM giỏi xử lý và sinh văn bản, nhưng một mô hình chỉ sinh văn bản không tự động có phép tính chính xác, dữ liệu mới trên internet hay khả năng tạo ảnh. Function calling là cách nối mô hình với chương trình bên ngoài để xử lý một tác vụ cụ thể. Ý tưởng này tiếp nối kiến thức về LLM, token và giới hạn ngữ cảnh, đồng thời chuẩn bị cho phần embedding, RAG và cách kết nối API. Trong Flowise, bạn sẽ gặp các nút mô hình và công cụ được nối thành luồng; tên gọi và giao diện có thể thay đổi theo phiên bản.

## 2. Mục tiêu học tập

- [ ] Giải thích function calling và phân biệt yêu cầu gọi công cụ với việc công cụ thực thi.
- [ ] Mô tả các bước từ câu hỏi đến kết quả công cụ và câu trả lời của LLM.
- [ ] So sánh các loại công cụ và vai trò của nhiều LLM trong hệ thống agent.
- [ ] Vận dụng tiêu chí chọn công cụ, kiểm tra kết quả và giới hạn quyền trong một tình huống.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [LLM, token và giới hạn ngữ cảnh](./02-llm-token-va-gioi-han-ngu-canh.md). Hãy nhớ LLM tạo phản hồi từ ngữ cảnh được cung cấp, và năng lực của nó không đồng nghĩa với quyền truy cập vào mọi dữ liệu hay chương trình. Một công cụ là thành phần bên ngoài có đầu vào, cách thực thi và kết quả riêng.

## 4. Thử đoán trước

1. Khi được hỏi một phép tính, vì sao LLM có thể cần máy tính thay vì tự đoán kết quả?
2. Khi mô hình đề nghị gọi công cụ, thành phần nào thực sự chạy phép tính hoặc truy cập dữ liệu?
3. Nếu công cụ trả về dữ liệu lỗi thời hoặc không liên quan, agent nên làm gì trước khi trả lời?

## 5. Kiến thức cốt lõi

### 5.1. Function calling là gì?

**Function calling** (gọi hàm) là cơ chế để LLM tạo ra một yêu cầu có cấu trúc nhằm gọi một chương trình hoặc dịch vụ bên ngoài. Ví dụ, mô hình có thể yêu cầu calculator tính biểu thức, browser tìm thông tin trực tuyến, Python xử lý dữ liệu, hoặc công cụ đọc tài liệu trích xuất nội dung PDF, Word và Excel.

Tên “gọi hàm” dễ khiến ta nghĩ LLM trực tiếp chạy chương trình. Thực tế, trong một hệ thống thông thường, mô hình chọn công cụ và cung cấp tham số; bộ điều phối kiểm tra yêu cầu rồi gọi công cụ. Công cụ thực thi và trả kết quả. Sau đó LLM có thể diễn giải kết quả bằng ngôn ngữ tự nhiên. Vì vậy, gọi công cụ không làm mô hình tự nhiên có internet, máy tính hay quyền đọc tệp; các quyền đó đến từ môi trường tích hợp.

Có thể hình dung LLM như một hệ điều hành thông minh điều phối các khả năng, còn công cụ như những thành phần chuyên trách. Đây là phép so sánh trực giác, không phải mô tả kỹ thuật chính xác: LLM không phải hệ điều hành máy tính và không trực tiếp quản lý phần cứng.

### 5.2. Luồng hoạt động

Một lượt gọi thường có các bước: nhận yêu cầu; mô hình xác định cần công cụ nào; phát yêu cầu kèm tham số; bộ điều phối gọi công cụ; nhận đầu ra; đưa đầu ra trở lại ngữ cảnh; mô hình trả lời hoặc gọi tiếp công cụ khác.

```mermaid
flowchart LR
U["Câu hỏi"] --> M["LLM chọn công cụ và tham số"]
M --> O["Bộ điều phối kiểm tra yêu cầu"]
O --> T["Công cụ thực thi"]
T --> R["Kết quả công cụ"]
R --> M
M --> A["Câu trả lời cho người dùng"]
```

Ví dụ phép tính: câu hỏi “88 × 88 / 2 là bao nhiêu?” có thể được gửi đến calculator. Tính tay: $88 \times 88 = 7744$, rồi $7744 / 2 = 3872$. Công cụ trả về `3872`; LLM trình bày “Kết quả là 3872”. Công cụ cho kết quả số, còn LLM biến nó thành câu trả lời phù hợp ngữ cảnh.

### 5.3. Các nhóm công cụ

| Nhóm công cụ | Việc phù hợp | Điểm cần kiểm tra |
|---|---|---|
| Calculator | Giải toán, thống kê, phương trình | Biểu thức và đơn vị đầu vào |
| Browser | Tra cứu thời sự, dữ liệu trực tuyến, giá thị trường | Độ mới, nguồn và mức liên quan |
| Diffusion models | Tạo hình ảnh; một số hệ thống tạo video hoặc âm thanh | Mô tả, quyền sử dụng và đầu ra thực tế |
| Python interpreter | Vẽ biểu đồ, xử lý chuỗi, tính toán nâng cao | Mã, dữ liệu, quyền truy cập và lỗi chạy |
| Document parser | Đọc, trích xuất nội dung PDF, Word, Excel | Tệp được cấp quyền, cấu trúc và phần trích xuất |

**Diffusion model** (mô hình khuếch tán) là một họ mô hình thường dùng để tạo nội dung như ảnh; khả năng video hay âm thanh phụ thuộc hệ thống cụ thể, không phải mọi mô hình đều làm được. **Python interpreter** (trình thông dịch Python) chạy mã Python trong môi trường được cấu hình. **Document parser** (bộ phân tích tài liệu) đọc hoặc trích xuất nội dung tệp; nó không đảm bảo mọi bảng, hình hay bố cục đều được hiểu hoàn hảo.

### 5.4. Nhiều mô hình và bộ điều phối

Một hệ thống có thể dùng LLM chính để điều phối, cùng các LLM phụ đảm nhiệm vai trò như CTO, CFO, nhà khoa học, kỹ sư hoặc an ninh trong phép ví von kiểu công ty. Các mô hình có thể trao đổi kết quả và dùng công cụ riêng nếu hệ thống được thiết kế như vậy. Chia vai trò có thể hữu ích khi nhiệm vụ có các phần khác nhau, nhưng làm tăng yêu cầu điều phối và kiểm tra; nhiều mô hình không mặc nhiên đồng nghĩa với câu trả lời tốt hơn.

**Framework** (khung phần mềm) như LangChain, LangGraph hoặc LLM Studio có thể hỗ trợ kết nối mô hình và công cụ qua API hoặc máy chủ nội bộ. Vai trò cụ thể khác nhau giữa các sản phẩm và phiên bản. Framework tổ chức luồng; nó không tự đảm bảo công cụ đúng, an toàn hay dữ liệu đáng tin.

### 5.5. Công cụ, tri thức và bộ nhớ ngoài

**Embedding model** (mô hình nhúng) mã hóa văn bản thành vector số để hỗ trợ tìm kiếm theo mức tương đồng. **Vector database** (cơ sở dữ liệu vector) lưu và truy xuất các vector cùng thông tin liên quan; nó có thể hỗ trợ trí nhớ dài hạn của ứng dụng, nhưng không phải là bộ nhớ nằm bên trong trọng số LLM.

**Retrieval-Augmented Generation, RAG** (tạo sinh tăng cường truy xuất) kết hợp truy xuất tài liệu liên quan từ kho dữ liệu với việc LLM tạo câu trả lời dựa trên phần được truy xuất. RAG thường được triển khai qua một luồng truy xuất và tạo sinh; không nên xem nó là một loại function calling duy nhất. Tài liệu khóa học dùng cụm “Direct Technology” để chỉ cơ chế nối vector DB, embedding và LLM; đây không phải tên chuẩn phổ biến cho kiến trúc này. Những thành phần này sẽ được học kỹ hơn trong bài kế tiếp.

## 6. Giải thích chi tiết

Function calling hữu ích khi nhiệm vụ cần năng lực nằm ngoài sinh văn bản đơn thuần. Máy tính phù hợp với biểu thức xác định; browser phù hợp với thông tin thay đổi; Python hữu ích cho xử lý dữ liệu có nhiều bước; parser giúp lấy nội dung từ tài liệu được cấp quyền. Chọn công cụ theo việc cần làm, không theo tên công cụ nghe có vẻ mạnh.

Có ba lớp cần phân biệt. LLM quyết định hoặc đề xuất thao tác dựa trên prompt và ngữ cảnh. Bộ điều phối xác định công cụ có sẵn, kiểm tra cấu trúc tham số và thực thi theo chính sách. Công cụ xử lý đầu vào và trả đầu ra. Sau đó LLM diễn giải đầu ra. Lỗi ở bất kỳ lớp nào đều ảnh hưởng câu trả lời: mô hình chọn sai, tham số sai, công cụ lỗi, hoặc mô hình hiểu nhầm kết quả.

> [!TIP] Chọn công cụ
> Trước khi nối công cụ, viết rõ đầu vào cần có, đầu ra mong muốn và cách nhận biết đầu ra hợp lệ. Việc này giúp phát hiện sớm trường hợp công cụ không phù hợp.

Kết quả công cụ không tự động là sự thật. Browser có thể tìm trang cũ; parser có thể bỏ sót nội dung; mã Python có thể xử lý sai cột dữ liệu. Agent nên kiểm tra nguồn, phạm vi, đơn vị và lỗi trước khi tóm tắt. Với hành động có tác động như gửi email, xóa dữ liệu hay mua hàng, cần giới hạn quyền và đặt bước xác nhận phù hợp.

> [!WARNING] Giới hạn quyền
> Chỉ cấp cho công cụ quyền cần thiết để hoàn thành nhiệm vụ. Không đưa khóa API vào prompt hay mã công khai; lưu khóa trong biến môi trường hoặc mục Credentials của nền tảng.

Phép ví von LLM như RAM và công cụ ngoài như thiết bị kết nối giúp nhớ rằng mô hình xử lý thông tin trong lượt hiện tại, còn công cụ bổ sung khả năng. Trong hình dung của Andrew Karpathy được ghi lại trong tài liệu khóa học, browser tương tự Ethernet, diffusion models như thiết bị ngoại vi, còn Python và Terminal như máy tính con. Đây là phép so sánh, không phải kiến trúc phần cứng đúng nghĩa. Function calling giống cơ chế mở rộng dạng plugin cho hệ thống điều phối.

> [!NOTE] Phép ví von
> Hãy dùng so sánh “LLM như hệ điều hành” để hình dung vai trò điều phối. LLM không phải hệ điều hành thật, và nó chỉ dùng được công cụ mà ứng dụng đã tích hợp, cấp quyền.

## 7. Ví dụ minh họa

Giả sử một nhân viên hỏi agent: “Tổng chi phí trong bảng tính này là bao nhiêu, và xu hướng theo tháng ra sao?” Agent được nối với document parser và Python trong môi trường chỉ đọc.

1. LLM nhận diện hai việc: trích xuất dữ liệu bảng và tính toán/vẽ xu hướng. Nó không nên tự đoán con số từ tên tệp.
2. LLM yêu cầu parser đọc các cột tháng và chi phí. Bộ điều phối kiểm tra rằng tệp được phép truy cập và chỉ gửi dữ liệu cần thiết.
3. Parser trả dữ liệu có cấu trúc. Agent kiểm tra tên cột, ô trống và đơn vị. Nếu thiếu cột hoặc đọc sai định dạng, cần báo vấn đề thay vì tiếp tục như thể dữ liệu hoàn chỉnh.
4. Python tính tổng và tạo biểu đồ từ dữ liệu đã kiểm tra. Đây là việc phù hợp với xử lý có thể lặp lại; không cần LLM ước lượng bằng văn bản.
5. LLM nhận kết quả, tóm tắt xu hướng và nêu phạm vi dữ liệu. Người dùng có thể đối chiếu biểu đồ với bảng gốc.

Cách chia việc này làm rõ trách nhiệm: parser lấy dữ liệu, Python tính, LLM giải thích, còn bộ điều phối áp dụng quyền và kiểm tra luồng. Nếu cần tra giá thị trường hiện tại, browser có thể bổ sung dữ liệu trực tuyến; nếu cần tạo ảnh minh họa, hệ thống có thể gọi công cụ dùng diffusion model. Mỗi công cụ chỉ nên được thêm khi nhiệm vụ thực sự cần.

## 8. Thực hành

Tình huống: Giả sử bạn thiết kế agent trả lời câu hỏi về doanh số tháng trước từ một tệp Excel. Agent có parser, calculator, browser và Python. Hãy lập luồng gồm tối đa ba công cụ và ghi một kiểm tra cho từng đầu ra.

- [ ] Chỉ ra dữ liệu đầu vào cần lấy từ tệp.
- [ ] Chọn công cụ phù hợp và giải thích lý do.
- [ ] Nêu bước kiểm tra dữ liệu và kết quả tính.
- [ ] Viết một câu trả lời mẫu có nhắc phạm vi dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Parser trích xuất cột tháng và doanh số từ đúng tệp được cấp quyền. Kiểm tra tên cột, đơn vị và các ô trống. Python hoặc calculator có thể tính tổng; nếu cần nhóm nhiều dòng theo tháng, Python thuận tiện hơn. Kiểm tra phép tính trên một mẫu hoặc đối chiếu với tổng trong bảng. Agent trả lời rằng kết quả chỉ dựa trên các dòng đã đọc từ tệp và nêu tháng được yêu cầu. Browser không cần thiết vì dữ liệu nằm trong tệp, còn diffusion model không giúp tính doanh số.

</details>

## 9. Những lỗi thường gặp

- **Nhầm yêu cầu gọi công cụ với việc công cụ đã chạy** — LLM có thể chỉ phát yêu cầu; bộ điều phối mới thực thi công cụ.
- **Nhầm khả năng của LLM với quyền truy cập** — Mô hình không có internet hoặc quyền đọc tệp nếu ứng dụng chưa tích hợp và cấp quyền.
- **Nhầm RAG với một công cụ đơn lẻ** — RAG là cách phối hợp truy xuất tri thức và tạo sinh, thường gồm nhiều thành phần.
- **Nhầm nhiều LLM với độ tin cậy cao hơn** — Thêm mô hình có thể tăng khả năng chia việc, đồng thời tăng độ phức tạp và điểm cần kiểm tra.

## 10. Giải thích bằng lời của bạn

1. Function calling khác gì với việc LLM tự viết một câu trả lời?
2. Hãy mô tả đường đi của một yêu cầu từ người dùng đến công cụ và quay lại.
3. Một tình huống nào phù hợp với browser, Python hoặc document parser? Vì sao?
4. Vì sao cần kiểm tra đầu ra công cụ và giới hạn quyền của nó?

## 11. Câu hỏi ôn tập

### Câu 1

Function calling thường cho phép LLM làm gì?

A. Yêu cầu một công cụ bên ngoài xử lý tác vụ với tham số phù hợp  
B. Tự biến trọng số thành cơ sở dữ liệu luôn cập nhật  
C. Chạy mọi chương trình trên máy người dùng không cần quyền  
D. Bỏ qua bộ điều phối và luôn thực thi trực tiếp  

**Đáp án:** A. **Giải thích:** LLM có thể tạo yêu cầu gọi công cụ; hệ thống tích hợp kiểm tra và thực thi. Các lựa chọn còn lại nhầm khả năng mô hình với quyền hoặc hạ tầng.

### Câu 2

Câu hỏi “88 × 88 / 2 là bao nhiêu?” được chuyển cho calculator. Kết quả là gì?

A. 3.872  
B. 3.872,5  
C. 7.744  
D. 1.936  

**Đáp án:** A. **Giải thích:** Tính tay: $88 \times 88 = 7744$, chia $2$ được $3872$. Các lựa chọn khác không phải kết quả của biểu thức.

### Câu 3

Công cụ nào phù hợp nhất để trích xuất bảng từ tệp Word hoặc Excel?

A. Diffusion model  
B. Browser  
C. Document parser  
D. Calculator  

**Đáp án:** C. **Giải thích:** Document parser hỗ trợ đọc và trích xuất tài liệu. Browser tra cứu trực tuyến, calculator tính toán, còn diffusion model thường tạo nội dung.

### Câu 4

Những nhận định nào đúng về function calling và công cụ? (chọn nhiều)

A. Công cụ có thể trả kết quả để LLM diễn giải tiếp.  
B. Mọi yêu cầu gọi công cụ đều chắc chắn thành công.  
C. Browser có thể giúp tra dữ liệu trực tuyến thay đổi theo thời gian.  
D. LLM có thể dùng mọi công cụ mà không cần tích hợp hay cấp quyền.  

**Đáp án:** A, C. **Giải thích:** Công cụ có thể trả kết quả cho LLM, và browser thường dùng để tìm dữ liệu trực tuyến. Gọi công cụ có thể lỗi; quyền phụ thuộc tích hợp và cấu hình.

### Câu 5

Đúng hay sai: Cơ sở dữ liệu vector lưu thông tin đã embedding và có thể hỗ trợ truy xuất tri thức cho ứng dụng LLM.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Vector database lưu và truy xuất vector cùng dữ liệu liên quan. Nó hỗ trợ truy xuất, không tự đảm bảo câu trả lời chính xác.

### Câu 6

Trong phép ví von kiểu công ty, vai trò nào được gán cho LLM chính điều phối các mô hình phụ?

A. Nhân viên lưu trữ hồ sơ  
B. CEO  
C. Nhà cung cấp mạng  
D. Kỹ sư kiểm thử duy nhất  

**Đáp án:** B. **Giải thích:** LLM chính được ví như CEO, còn các LLM phụ có thể đảm nhiệm vai trò như CTO, CFO, nhà khoa học, kỹ sư hoặc an ninh.

### Câu 7

Vì sao agent nên kiểm tra kết quả từ parser hoặc browser trước khi trả lời?

**Đáp án:** Công cụ có thể trả dữ liệu thiếu, cũ, lỗi định dạng hoặc không liên quan. Kiểm tra phạm vi, nguồn và tính hợp lệ giúp LLM tránh trình bày kết quả sai như một sự thật chắc chắn.

## 12. Tóm tắt kiến thức

- Function calling giúp LLM yêu cầu công cụ bên ngoài xử lý phép tính, tra cứu, tạo nội dung, chạy mã hoặc đọc tài liệu.
- Luồng thường gồm LLM tạo yêu cầu, bộ điều phối kiểm tra và gọi công cụ, rồi LLM dùng kết quả để phản hồi.
- Các công cụ khác nhau về năng lực; cần chọn theo nhiệm vụ và xác minh đầu ra.
- Nhiều LLM có thể chia vai trò và chia sẻ kết quả, nhưng cần framework hoặc cơ chế kết nối và điều phối.
- Embedding, vector database và RAG hỗ trợ truy xuất tri thức; chúng có thể kết hợp với agent nhưng không đồng nghĩa với function calling.
- Giới hạn quyền và bảo vệ thông tin xác thực là phần thiết yếu khi tích hợp công cụ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- Function Calling
- Tool Use in Large Language Models
- Embedding Models, Vector Databases và Retrieval-Augmented Generation
- LangChain, LangGraph và LLM Studio

## 14. Bài học tiếp theo

Tiếp tục với [Embedding, cơ sở dữ liệu vector và RAG cho agent](./04-embedding-co-so-du-lieu-vector-va-rag-cho-agent.md) để hiểu cách agent truy xuất tri thức từ kho tài liệu và đưa ngữ cảnh liên quan vào câu trả lời.
