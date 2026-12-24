---
id: "rag-flow--12"
title: "Ôn tập: Môi trường, mô hình, dữ liệu và prompt"
description: "Hệ thống hóa cách chuẩn bị môi trường, chọn mô hình, nạp tài liệu và ghép context với câu hỏi để xây dựng prompt RAG có cấu trúc."
order: 5
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "prompt-template", "python"]
objectives:
  - "Giải thích vai trò của môi trường ảo, dependencies và biến môi trường trong dự án RAG."
  - "So sánh cách kết nối OpenAI, OpenRouter và Ollama cùng các tham số mô hình cơ bản."
  - "Mô tả cách WebBaseLoader tạo Document và chuẩn bị tài liệu cho pipeline RAG."
  - "Vận dụng prompt template để kết hợp câu hỏi với context được truy xuất."
prerequisites:
  - "Prompt template cho hệ thống RAG"
assessment: true
---

# Ôn tập: Môi trường, mô hình, dữ liệu và prompt
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối bốn phần việc trước khi một pipeline RAG có thể trả lời dựa trên tài liệu: chuẩn bị môi trường Python, kết nối mô hình, nạp dữ liệu và tạo prompt. Nắm được luồng này giúp bạn tìm lỗi đúng chỗ và tránh nhầm rằng chỉ cần gọi LLM là đã có RAG.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module 3 đi từ nền móng chạy dự án đến đầu vào của mô hình. Trước hết, bạn tạo môi trường ảo riêng, cài thư viện từ `requirements.txt` và đưa thông tin nhạy cảm như API key vào biến môi trường. Tiếp đó, bạn khởi tạo mô hình qua OpenAI, OpenRouter hoặc Ollama.

Sau khi có mô hình, hệ thống cần dữ liệu. LangChain cung cấp loader để lấy nội dung website thành các đối tượng Document, rồi dữ liệu có thể tiếp tục qua các bước xử lý và truy xuất đã học trong những module trước. Cuối cùng, prompt template ghép hướng dẫn cố định với các biến thay đổi như câu hỏi và context để mô hình có chỉ dẫn rõ ràng.

Bài ôn này giúp bạn kiểm tra mối liên hệ giữa các phần, không chỉ nhớ tên thư viện. Khi hệ thống lỗi hoặc trả lời thiếu căn cứ, ta có thể lần theo chuỗi: môi trường và cấu hình → mô hình → tài liệu → retrieval → prompt → phản hồi.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vì sao dự án Python dùng môi trường ảo và file cấu hình dependencies.
- [ ] So sánh OpenAI, OpenRouter và Ollama theo cách kết nối và điều kiện sử dụng.
- [ ] Mô tả vai trò của Document, metadata và WebBaseLoader khi nạp dữ liệu.
- [ ] Phân tích cách instructions, `question` và `context` tạo thành prompt động cho RAG.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn nên nhớ các thao tác môi trường và cách các thành phần liên kết trong dự án từ [Cài đặt môi trường dự án RAG](./01-cai-dat-moi-truong-du-an-rag.md), cách cấu hình các lựa chọn mô hình từ [Khởi tạo mô hình: OpenAI, OpenRouter và Ollama](./02-khoi-tao-mo-hinh-openai-openrouter-va-ollama.md), và cách loader chuyển trang web thành tài liệu từ [Nạp tài liệu từ website bằng LangChain](./03-nap-tai-lieu-tu-website-bang-langchain.md). Phần prompt được ôn trực tiếp từ [Prompt template cho hệ thống RAG](./04-prompt-template-cho-he-thong-rag.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Môi trường ảo"] --> B["Dependencies và cấu hình"]
 B --> C["Mô hình LLM"]
 D["Website"] --> E["Document và metadata"]
 E --> F["Embedding và truy xuất"]
 C --> G["Prompt template"]
 F --> G
 H["Question"] --> G
 G --> I["Câu trả lời"]
```

Môi trường ảo giữ thư viện của dự án tách khỏi Python chung trên máy. Dependencies mô tả những gói cần có; biến môi trường giúp chương trình đọc cấu hình nhạy cảm mà không nhúng khóa vào mã nguồn. Mô hình nhận yêu cầu sinh câu trả lời, còn loader biến nội dung ngoài thành tài liệu có thể xử lý. Trong RAG, retriever cung cấp context liên quan và prompt đặt context cùng câu hỏi vào cấu trúc rõ ràng trước khi gửi đến mô hình.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Virtual Environment** (môi trường ảo) | Môi trường Python độc lập để cài thư viện riêng cho dự án, tránh ảnh hưởng Python toàn hệ thống và giảm xung đột phiên bản. | Tạo bằng `python -m venv venv`, sau đó kích hoạt trước khi cài gói. |
| **dependencies** (thư viện phụ thuộc) | Các thư viện mà dự án cần để hoạt động; thường được liệt kê trong `requirements.txt`. | `pip install -r requirements.txt` cài các gói được khai báo. |
| **environment variables** (biến môi trường) | Giá trị cấu hình được cung cấp cho tiến trình, chẳng hạn khóa API; có thể nạp từ `.env` bằng python-dotenv. | Đọc `OPENAI_API_KEY` qua `os.getenv`. |
| **LangChain** | Framework mã nguồn mở giúp kết nối LLM với retriever, prompt, API và công cụ, đồng thời điều phối luồng xử lý. | Dùng các thành phần LangChain để nạp tài liệu và xây dựng pipeline. |
| **FAISS** (thư viện tìm kiếm tương đồng vector) | Thư viện lưu trữ và tìm kiếm embedding theo độ tương đồng vector, có thể dùng làm vector store trong RAG. | Tìm các đoạn có embedding gần câu hỏi đã biến đổi thành vector. |
| **LLM** (mô hình ngôn ngữ lớn) | Mô hình nhận đầu vào ngôn ngữ và tạo phản hồi; trong RAG thường nhận prompt gồm câu hỏi cùng ngữ cảnh truy xuất. | ChatOpenAI hoặc ChatOllama tạo đối tượng mô hình để gọi. |
| **temperature** (tham số nhiệt độ) | Tham số ảnh hưởng mức độ đa dạng của đầu ra; mức thấp thường ổn định hơn, mức cao thường đa dạng hơn. | Chọn mức thấp cho câu trả lời cần ổn định. |
| **max tokens** (giới hạn token đầu ra) | Giới hạn lượng token phản hồi được tạo; giúp kiểm soát độ dài và có thể kiểm soát chi phí API. | `max_tokens=500` đặt giới hạn đầu ra trong ví dụ cấu hình. |
| **Document** (đối tượng tài liệu) | Cấu trúc thường có `page_content` là nội dung và `metadata` là thông tin bổ sung như nguồn hoặc tiêu đề. | Một Document có nội dung trang và metadata nguồn. |
| **WebBaseLoader** (bộ nạp nội dung web) | Loader của LangChain truy cập nội dung trang, trích xuất văn bản HTML và trả về danh sách Document. | `loader.load()` nạp trang được cấu hình. |
| **metadata** (siêu dữ liệu) | Thông tin mô tả hoặc nguồn đi kèm nội dung tài liệu, hỗ trợ nhận diện và theo dõi tài liệu. | `metadata` có thể chứa nguồn URL hoặc tiêu đề trang. |
| **PromptTemplate** (mẫu prompt) | Cấu trúc chuẩn hóa prompt, tách hướng dẫn cố định khỏi các biến đầu vào và cho phép tái sử dụng. | Mẫu nhận `question` và `context`. |
| **instructions** (hướng dẫn) | Phần chỉ dẫn cố định về vai trò, phong cách hoặc phạm vi kiến thức mà mô hình cần tuân theo. | Yêu cầu trả lời dựa trên context được cung cấp. |
| **input variables** (biến đầu vào) | Các phần thay đổi theo truy vấn và được điền vào mẫu prompt khi chạy. | `question` là câu người dùng hỏi; `context` là đoạn được truy xuất. |
| **dynamic prompt** (prompt động) | Prompt hoàn chỉnh được tạo từ mẫu cố định cộng các giá trị đầu vào cụ thể của từng lượt. | Hai câu hỏi khác nhau điền giá trị `question` khác nhau. |
| **retrieval** (truy xuất) | Bước tìm tài liệu hoặc đoạn văn liên quan đến câu hỏi để cung cấp làm context cho mô hình. | Retriever lấy các đoạn liên quan trước khi tạo prompt. |
| **hallucination** (ảo giác của mô hình) | Hiện tượng mô hình tạo thông tin sai hoặc không được căn cứ; tài liệu liên quan có thể giúp giảm rủi ro nhưng không bảo đảm loại bỏ hoàn toàn. | Prompt yêu cầu chỉ dựa vào context và nêu khi thiếu căn cứ. |
| **OpenRouter** | Cổng trung gian cho phép truy cập nhiều mô hình; thường có thể dùng giao diện tương thích OpenAI và cấu hình `base_url`. | ChatOpenAI được cấu hình với endpoint OpenRouter và khóa tương ứng. |
| **Ollama** | Công cụ chạy mô hình trên máy cục bộ; không cần khóa API của dịch vụ bên ngoài và có thể dùng khi offline sau khi model sẵn có. | Chạy model cục bộ rồi kết nối qua ChatOllama. |

Trong ví dụ cấu hình, tên model, temperature và giới hạn đầu ra là các quyết định riêng: model chọn mô hình, temperature điều chỉnh tính đa dạng, còn giới hạn token kiểm soát độ dài phản hồi. Các giá trị temperature 0.0, 0.5 và 1.0 trong tài liệu khóa học lần lượt minh họa xu hướng ổn định, cân bằng và đa dạng; hành vi thực tế còn tùy mô hình và nhà cung cấp.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 4** kiểm tra sự khác nhau giữa loader, Document và retrieval. WebBaseLoader chỉ giúp lấy và chuyển nội dung trang thành Document; nó không tự đảm bảo rằng các đoạn đã được chia, embedding hóa và tìm đúng theo câu hỏi. Vì thế phương án nói “loader tự tạo câu trả lời” sai: sinh câu trả lời thuộc bước mô hình, còn truy xuất là bước tìm context.

**Câu 7** hỏi về cách giảm nhầm lẫn giữa prompt cố định và prompt động. Instructions không đổi theo từng câu hỏi, trong khi `question` và `context` là biến đầu vào. Phương án coi context là hướng dẫn cố định sai vì nội dung context thay đổi theo kết quả retrieval; phương án bỏ question cũng sai vì mô hình cần biết yêu cầu người dùng.

**Câu 10** yêu cầu chọn nhiều cách dùng khóa an toàn và phân biệt môi trường local. Khóa API được lưu trong `.env` và nạp qua python-dotenv là cách phù hợp hơn việc ghi thẳng vào mã. Ollama chạy local không cần API key của nhà cung cấp bên ngoài, nhưng điều đó không có nghĩa ứng dụng không cần cấu hình hay tài nguyên máy; do đó không chọn phương án đánh đồng hai ý này.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Môi trường ảo và file dependencies:** môi trường ảo là nơi cài các gói; `requirements.txt` là danh sách mô tả gói cần cài. Tạo môi trường không đồng nghĩa đã cài đủ thư viện.
- **API key và tên model:** khóa xác thực quyền truy cập dịch vụ; tên model chỉ định mô hình muốn gọi. Ollama local thường không cần khóa dịch vụ bên ngoài.
- **Loader và retriever:** loader lấy dữ liệu ban đầu và biến nó thành Document; retriever tìm các nội dung liên quan cho một câu hỏi. Hai bước có liên hệ nhưng không thay thế nhau.
- **`page_content` và `metadata`:** một bên là nội dung văn bản; bên kia là thông tin mô tả như nguồn. Metadata hữu ích để truy vết nhưng không mặc nhiên là phần nội dung được đưa vào prompt.
- **Instructions và input variables:** instructions quy định hành vi; biến đầu vào cung cấp dữ liệu của lượt hỏi. Trộn hai phần làm prompt khó tái sử dụng và kiểm tra.
- **Prompt template và câu trả lời:** template định hình yêu cầu gửi đến mô hình; nó không tự tìm tài liệu và không tự sinh câu trả lời.
- **Có context và có căn cứ:** đưa context vào prompt giúp grounding nhưng không bảo đảm tuyệt đối. Nếu context thiếu hoặc không liên quan, cần thiết kế hướng dẫn và đánh giá để xử lý.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Vì sao nên tạo môi trường ảo riêng cho một dự án Python dùng RAG?

A. Để tách thư viện dự án, giảm xung đột phiên bản và dễ tái tạo môi trường  
B. Để tự động cung cấp API key cho mọi nhà cung cấp mô hình  
C. Để chuyển mọi tài liệu văn bản thành embedding khi kích hoạt  
D. Để thay thế hoàn toàn file khai báo dependencies của dự án  

**Đáp án:** A. **Giải thích:** Môi trường ảo cô lập nơi cài thư viện. Nó không tự cấp khóa, tạo embedding hay thay thế danh sách dependencies.

### Câu 2

Lệnh nào cài các dependencies được liệt kê trong `requirements.txt` sau khi môi trường đã được kích hoạt?

A. `python -m venv requirements.txt`  
B. `pip install -r requirements.txt`  
C. `load_dotenv("requirements.txt")`  
D. `ollama run requirements.txt`  

**Đáp án:** B. **Giải thích:** pip đọc danh sách gói từ file qua `-r`. Các lệnh khác lần lượt không phải lệnh cài dependencies đó.

### Câu 3

Đúng hay sai: Dùng `python-dotenv` để nạp biến từ `.env` có thể giúp tránh ghi trực tiếp API key vào mã nguồn, nhưng bản thân việc dùng thư viện không tự bảo đảm file `.env` được bảo vệ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** python-dotenv giúp đọc biến cấu hình. Việc bảo vệ file và tránh đưa khóa lên nơi chia sẻ vẫn cần được thực hiện đúng.

### Câu 4

Một ứng dụng dùng WebBaseLoader để tải nội dung website. Mô tả nào đúng nhất về kết quả trực tiếp của bước này?

A. Loader tự chọn mô hình và tạo câu trả lời cuối cùng cho người dùng  
B. Loader lưu vector vào FAISS và xếp hạng theo câu hỏi dù chưa có truy vấn  
C. Loader trích xuất nội dung trang thành một danh sách Document có thể kèm metadata  
D. Loader chuyển mọi trang web thành một prompt hoàn chỉnh có instructions  

**Đáp án:** C. **Giải thích:** WebBaseLoader lấy văn bản từ trang và tạo Document. Embedding, truy xuất, tạo prompt và sinh câu trả lời là các bước khác.

### Câu 5

Trong một Document của LangChain, cặp trường nào thường biểu diễn nội dung và thông tin bổ sung?

A. `model` chứa văn bản, `temperature` chứa nguồn  
B. `question` chứa trang, `context` chứa tiêu đề  
C. `embedding` chứa HTML, `retriever` chứa thời gian  
D. `page_content` chứa nội dung, `metadata` chứa thông tin như nguồn hoặc tiêu đề  

**Đáp án:** D. **Giải thích:** Document thường có `page_content` và `metadata`. Các cặp còn lại dùng nhầm tên tham số hoặc thành phần pipeline.

### Câu 6

Nhóm kỹ thuật muốn chọn mô hình qua một cổng có thể truy cập nhiều model và cấu hình bằng giao diện tương thích OpenAI. Lựa chọn nào phù hợp?

A. OpenRouter, với endpoint và khóa OpenRouter được cấu hình cho client  
B. WebBaseLoader, vì loader cung cấp danh mục model để chat  
C. FAISS, vì vector store chuyển tiếp yêu cầu đến nhà cung cấp  
D. python-dotenv, vì thư viện này tự sinh phản hồi ngôn ngữ  

**Đáp án:** A. **Giải thích:** OpenRouter là cổng trung gian cho nhiều mô hình. Loader, FAISS và python-dotenv lần lượt xử lý dữ liệu, vector và biến môi trường.

### Câu 7

Trong prompt template RAG, cách phân loại nào chính xác?

A. `question` là instructions cố định; `context` là tên model  
B. Instructions là chỉ dẫn ổn định; `question` và `context` thường là biến đầu vào  
C. Instructions là kết quả retrieval; `context` là khóa API  
D. `question` và `context` là metadata của môi trường  

**Đáp án:** B. **Giải thích:** Template tách chỉ dẫn khỏi dữ liệu thay đổi theo lượt. Question đến từ người dùng, context đến từ nội dung truy xuất.

### Câu 8

Một nhóm muốn giảm việc các dự án Python cài thư viện xung đột nhau và giúp thành viên tái tạo thiết lập. Cặp giải pháp nào phù hợp nhất?

A. Lưu cả khóa API lẫn câu hỏi trong một biến toàn cục  
B. Chạy mọi lệnh bằng Python hệ thống và bỏ file requirements  
C. Dùng Virtual Environment riêng và khai báo dependencies trong `requirements.txt`  
D. Chỉ đặt temperature thấp để khóa phiên bản thư viện  

**Đáp án:** C. **Giải thích:** Môi trường ảo cô lập thư viện; file requirements mô tả gói để cài lại. Temperature không liên quan đến môi trường Python.

### Câu 9

Đúng hay sai: Trong pipeline RAG, FAISS có thể lưu embedding và tìm vector tương tự, còn việc tạo câu trả lời bằng ngôn ngữ tự nhiên thường do LLM thực hiện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** FAISS hỗ trợ tìm kiếm vector; LLM sinh phản hồi dựa trên prompt và context được cung cấp.

### Câu 10

Chọn tất cả nhận định đúng về lưu khóa và mô hình chạy cục bộ (chọn nhiều).

A. Khóa API có thể được lưu trong `.env` rồi nạp bằng python-dotenv  
B. Ghi khóa thật thẳng vào mã nguồn là cách nên ưu tiên khi chia sẻ dự án  
C. Ollama có thể chạy model cục bộ mà không cần API key của dịch vụ bên ngoài  
D. Dùng Ollama đồng nghĩa mọi cấu hình mô hình và prompt đều không cần thiết  

**Đáp án:** A, C. **Giải thích:** `.env` và python-dotenv hỗ trợ quản lý cấu hình khóa; Ollama chạy cục bộ không cần khóa dịch vụ bên ngoài. Không nên ghi khóa vào mã chia sẻ, và Ollama không loại bỏ cấu hình model hoặc prompt.

### Câu 11

Giả sử một nhóm đang thử nghiệm chatbot offline trên máy của họ, đã có một model tương thích được tải về. Nhận định nào phù hợp nhất?

A. Bắt buộc gửi prompt qua OpenRouter vì không có mạng  
B. Có thể dùng Ollama kết nối qua ChatOllama, đồng thời chọn model và tham số phù hợp  
C. WebBaseLoader sẽ thay Ollama tải model và trả lời câu hỏi  
D. FAISS có thể tự thực thi model chat mà không cần thành phần sinh  

**Đáp án:** B. **Giải thích:** Ollama hỗ trợ chạy model local và LangChain có ChatOllama. Các lựa chọn khác nhầm chức năng của gateway, loader hoặc vector store.

### Câu 12

Đúng hay sai: Nếu prompt có context được truy xuất thì câu trả lời luôn chính xác và hallucination chắc chắn biến mất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Context có thể tăng căn cứ và giảm nguy cơ bịa, nhưng tài liệu có thể thiếu, không liên quan hoặc bị mô hình diễn giải sai. Cần kiểm thử và đánh giá.

### Câu 13

Hãy nêu ba thành phần thường có trong prompt template của RAG và nguồn gốc của hai biến đầu vào chính.

**Đáp án:** Template có instructions, `question` và `context`. Question do người dùng cung cấp; context là thông tin liên quan được retriever lấy từ tài liệu.

### Câu 14

Nêu một giới hạn có thể khiến WebBaseLoader không lấy đủ nội dung của website.

**Đáp án:** Trang có thể yêu cầu đăng nhập, chặn bot hoặc phụ thuộc JavaScript phức tạp nên loader không lấy đủ văn bản.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Môi trường ảo giúp cô lập thư viện; `requirements.txt` hỗ trợ cài lại dependencies của dự án.
- Dùng `.env` cùng python-dotenv để đưa cấu hình như API key vào biến môi trường, và bảo vệ file cấu hình phù hợp.
- OpenAI và OpenRouter được truy cập qua API; OpenRouter làm cổng đến nhiều model, còn Ollama hỗ trợ chạy model local.
- Model, temperature và giới hạn token điều khiển lựa chọn mô hình, tính đa dạng và độ dài phản hồi.
- WebBaseLoader nạp trang thành Document; `page_content` là nội dung, `metadata` lưu thông tin bổ sung.
- LangChain điều phối thành phần; FAISS hỗ trợ lưu và tìm embedding tương tự, còn retriever đưa đoạn liên quan vào context.
- PromptTemplate ghép instructions với `question` và `context`; context giúp grounding nhưng không bảo đảm câu trả lời luôn đúng.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là đánh giá và cải tiến hệ thống RAG trên dữ liệu thật của bạn (hybrid search, reranking)).

Tiếp theo, bạn sẽ học [RAGFlow: tổng quan và cài đặt bằng Docker](../04-ragflow/01-ragflow-tong-quan-va-cai-dat-bang-docker.md), nơi các ý tưởng về dữ liệu, truy xuất và chatbot được đặt vào một nền tảng có giao diện quản lý.
