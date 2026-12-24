---
id: "rag-flow--10"
title: "Nạp tài liệu từ website bằng LangChain"
description: "Bạn sẽ biết cách dùng WebBaseLoader để biến nội dung website thành Document và kiểm tra dữ liệu trước khi đưa vào pipeline RAG."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "web-loader", "document-loading"]
objectives:
  - "Giải thích cấu trúc Document và vai trò của metadata trong pipeline RAG."
  - "Vận dụng WebBaseLoader để tải nội dung một trang web thành danh sách Document."
  - "Kiểm tra nội dung và metadata sau khi tải, đồng thời nhận diện giới hạn của việc lấy dữ liệu từ website."
  - "Phân biệt bước nạp tài liệu với các bước chia nhỏ, embedding và truy xuất."
prerequisites:
  - "Khởi tạo mô hình: OpenAI, OpenRouter và Ollama"
assessment: true
---

# Nạp tài liệu từ website bằng LangChain
> [!SUMMARY] Tóm tắt nhanh
> Bài học hướng dẫn chuyển nội dung website thành các đối tượng Document bằng LangChain. Kiểm tra dữ liệu sau khi tải giúp bạn phát hiện trang bị chặn, thiếu nội dung hoặc metadata không như mong đợi trước khi tiếp tục xây dựng RAG.

## 1. Tổng quan
Sau khi chọn và khởi tạo mô hình ngôn ngữ, hệ thống RAG cần có kiến thức bên ngoài để truy xuất khi trả lời. Bài này tập trung vào bước lấy nội dung từ website và biểu diễn nội dung đó theo định dạng mà LangChain có thể xử lý. Đây là bước nạp dữ liệu, đứng trước các công việc chia văn bản, tạo embedding và lưu vào vector store đã được giới thiệu trong phần tổng quan RAG. Dữ liệu được nạp tốt giúp hệ thống có cơ sở trả lời thực tế hơn, nhưng tự nó không bảo đảm mô hình luôn đúng hoặc không hallucinate.

## 2. Mục tiêu học tập
- [ ] Giải thích cấu trúc Document và vai trò của metadata trong pipeline RAG.
- [ ] Vận dụng WebBaseLoader để tải nội dung một trang web thành danh sách Document.
- [ ] Kiểm tra nội dung và metadata sau khi tải, đồng thời nhận diện giới hạn của việc lấy dữ liệu từ website.
- [ ] Phân biệt bước nạp tài liệu với các bước chia nhỏ, embedding và truy xuất.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Khởi tạo mô hình: OpenAI, OpenRouter và Ollama](./02-khoi-tao-mo-hinh-openai-openrouter-va-ollama.md), đặc biệt là vai trò của mô hình trong hệ thống RAG. Hai khái niệm cần nhớ: dữ liệu bên ngoài cung cấp ngữ cảnh để mô hình sử dụng; dữ liệu thường cần được chia thành đoạn phù hợp trước khi tạo embedding và tìm kiếm.

## 4. Thử đoán trước
1. Nếu loader lấy được văn bản nhưng không giữ thông tin trang xuất xứ, việc kiểm chứng câu trả lời sẽ gặp khó khăn gì?
2. Vì sao một trang mở được trên trình duyệt vẫn có thể không được loader tải đầy đủ?
3. Sau khi nhận được Document, hệ thống đã có thể truy xuất theo ngữ nghĩa ngay chưa?

## 5. Kiến thức cốt lõi

### 5.1. Document là đơn vị dữ liệu trong LangChain
**Document** (đối tượng tài liệu) là cấu trúc LangChain dùng để mang nội dung văn bản cùng thông tin mô tả. Hai phần chính là `page_content`, chứa văn bản, và `metadata`, chứa thông tin bổ sung như nguồn, tiêu đề hoặc thời gian. Metadata không phải phần nội dung chính để mô hình đọc; nó giúp quản lý, lọc và truy nguyên dữ liệu.

Ví dụ minh họa: một trang hướng dẫn có thể được biểu diễn như sau:

```python
from langchain_core.documents import Document

doc = Document(
    page_content="LangChain hỗ trợ xây dựng ứng dụng dùng mô hình ngôn ngữ.",
    metadata={"source": "trang-tai-lieu", "title": "Tổng quan"},
)
```

Các nguồn như website, PDF, tệp văn bản và cơ sở dữ liệu có thể được chuyển thành Document. Khi đó, các bước phía sau có thể xử lý dữ liệu theo một giao diện thống nhất.

### 5.2. WebBaseLoader lấy nội dung website
**WebBaseLoader** (bộ nạp trang web) là lớp trong gói cộng đồng của LangChain, thường dùng để truy cập trang web, phân tích HTML thành văn bản và tạo danh sách Document. Lớp này không phải công cụ tìm kiếm toàn bộ Internet: bạn cung cấp trang cần tải, rồi loader xử lý nội dung mà nó truy cập được.

### 5.3. Luồng nạp dữ liệu

```mermaid
flowchart LR
    A["Địa chỉ trang web"] --> B["WebBaseLoader"]
    B --> C["Tải và phân tích HTML"]
    C --> D["Danh sách Document"]
    D --> E["Kiểm tra nội dung và metadata"]
    E --> F["Chia đoạn và xử lý tiếp"]
```

Trong ví dụ cơ bản, `load()` trả về một danh sách. Mỗi phần tử là một Document, thường tương ứng với nội dung trang mà loader xử lý. Không nên giả định một website lớn sẽ luôn tạo đúng một Document hoặc loader tự thu thập mọi trang liên kết.

### 5.4. Nạp khác với chuẩn bị truy xuất
Bảng sau phân biệt các giai đoạn thường đi liền nhau:

| Giai đoạn | Đầu vào | Kết quả | Câu hỏi kiểm tra |
|---|---|---|---|
| Nạp | Trang web truy cập được | Document | Có lấy đúng nội dung không? |
| Chia đoạn | Văn bản trong Document | Các đoạn nhỏ hơn | Đoạn có đủ ngữ cảnh không? |
| Embedding và lập chỉ mục | Các đoạn văn bản | Vector và cấu trúc tìm kiếm | Dữ liệu đã được biểu diễn để truy xuất chưa? |
| Truy xuất | Câu hỏi | Các đoạn liên quan | Có lấy được bằng chứng phù hợp không? |

## 6. Giải thích chi tiết
Để dùng loader, cài đặt các gói LangChain phù hợp với môi trường dự án; lớp trong ví dụ được import từ `langchain_community.document_loaders`. Sau đó khởi tạo loader bằng địa chỉ trang và gọi `load()`. Cần kiểm tra hướng dẫn phiên bản thư viện đang dùng vì cách cài đặt, phụ thuộc và hành vi có thể thay đổi theo phiên bản.

```python
from langchain_community.document_loaders import WebBaseLoader

url = "trang tài liệu Python chính thức của LangChain"
loader = WebBaseLoader(url)
documents = loader.load()

print(len(documents))
if documents:
    print(documents[0].page_content[:500])
    print(documents[0].metadata)
```

Ví dụ dùng trang tài liệu LangChain cho Python để minh họa. Nội dung kỹ thuật có cấu trúc và hữu ích cho bài tập RAG. Trong thực tế, chỉ nên nạp trang mà bạn có quyền truy cập và sử dụng; trang có đăng nhập hoặc cơ chế chặn bot có thể không tải được. Việc trang thường được dùng trong ví dụ không chứng minh rằng nội dung sẽ luôn truy cập được hay luôn phù hợp với mọi ứng dụng.

Sau khi gọi `load()`, hãy kiểm tra số Document, một đoạn `page_content` và `metadata` của một vài phần tử. Theo tài liệu khóa học, metadata có thể bao gồm URL nguồn, tiêu đề trang hoặc thông tin trích từ HTML. Trường cụ thể phụ thuộc vào loader, phiên bản và trang được tải; vì vậy hãy quan sát dữ liệu thực tế thay vì dựa vào một cấu trúc metadata cố định.

> [!TIP] Kiểm tra sớm
> In một phần ngắn của nội dung thay vì toàn bộ trang. Cách này giúp xác nhận loader lấy đúng văn bản và tránh làm terminal tràn bởi trang dài.

> [!WARNING] Nội dung có thể thiếu
> Trang yêu cầu đăng nhập, chặn bot hoặc dựng nội dung bằng JavaScript phức tạp có thể chỉ trả về một phần, hoặc không có văn bản mong muốn. HTML được phân tích thành văn bản không đồng nghĩa mọi thành phần quan trọng đều được giữ lại.

Một trang website thường chứa điều hướng, chân trang, thông báo cookie và các phần lặp. Loader có thể loại bỏ thẻ HTML và giữ văn bản, nhưng “làm sạch” không đồng nghĩa với hiểu nội dung hoặc chỉ giữ chính xác phần kiến thức cần thiết. Sau khi tải, vẫn cần rà soát nhiễu, tiêu đề, thứ tự đoạn và metadata.

Nếu một website có nhiều nội dung, cần xác định phạm vi từng trang và cách thu thập. WebBaseLoader với một địa chỉ không nên được hiểu là tự động duyệt toàn bộ website. Những Document tạo ra cần được xử lý tiếp ở bước chia văn bản; sau đó mới có thể tạo embedding và đưa vào vector store. Lấy được Document chưa phải là hoàn thành pipeline RAG.

> [!NOTE] Metadata có ích
> Trường `source` giúp lần từ đoạn được truy xuất về trang ban đầu. Nếu metadata bị thiếu hoặc không nhất quán, việc hiển thị nguồn và điều tra câu trả lời sai sẽ khó hơn.

## 7. Ví dụ minh họa
Giả sử nhóm bạn xây dựng trợ lý trả lời câu hỏi từ tài liệu công khai về một thư viện Python. Nhóm chọn một trang tài liệu làm dữ liệu thử nghiệm.

1. **Chọn trang có phạm vi rõ.** Bắt đầu với trang hướng dẫn cụ thể thay vì giả định một URL sẽ bao phủ cả website. Lý do: mỗi trang có thể mang chủ đề và cấu trúc riêng.
2. **Khởi tạo loader.** Truyền địa chỉ trang vào `WebBaseLoader`. Lý do: loader cần biết nội dung nào cần truy cập.
3. **Gọi `load()`.** Nhận danh sách Document. Lý do: các bước phía sau của LangChain có thể xử lý danh sách tài liệu thay vì HTML thô.
4. **Kiểm tra số lượng và nội dung đầu.** Xem `len(documents)` và một phần `page_content`. Lý do: danh sách rỗng hoặc văn bản điều hướng thay vì nội dung chính báo hiệu vấn đề cần xử lý.
5. **Xem metadata của vài Document.** Ghi nhận nguồn và tiêu đề nếu có. Lý do: metadata hỗ trợ quản lý dữ liệu và truy nguyên kết quả.
6. **Chỉ sau khi nội dung đạt yêu cầu mới tiếp tục.** Chia văn bản thành đoạn, rồi tạo embedding và lập chỉ mục theo thiết kế hệ thống. Lý do: nếu đầu vào sai, các bước sau không thể tự sửa nội dung website đã thiếu.

## 8. Thực hành
**Đề bài:** viết chương trình tải một trang tài liệu được phép truy cập, in số Document, in tối đa 500 ký tự đầu tiên của Document đầu nếu có, và in metadata của hai Document đầu.

- [ ] Import `WebBaseLoader` từ `langchain_community.document_loaders`.
- [ ] Khởi tạo loader bằng một địa chỉ trang phù hợp.
- [ ] Gọi `load()` để tạo danh sách Document.
- [ ] Kiểm tra danh sách trước khi truy cập phần tử đầu tiên.
- [ ] In nội dung ngắn và metadata để đánh giá kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
from langchain_community.document_loaders import WebBaseLoader

url = "trang tài liệu Python chính thức của LangChain"
loader = WebBaseLoader(url)
documents = loader.load()

print("Số Document:", len(documents))
if documents:
    print(documents[0].page_content[:500])
    for doc in documents[:2]:
        print(doc.metadata)
```

Địa chỉ trên là địa chỉ minh họa trong tài liệu khóa học. Kết quả cụ thể phụ thuộc khả năng truy cập website, nội dung hiện tại và phiên bản thư viện; hãy đánh giá dữ liệu thực tế thay vì mong đợi một số lượng cố định.
</details>

## 9. Những lỗi thường gặp
- **Nhầm Document với tệp:** Document là cấu trúc dữ liệu gồm nội dung và metadata; nó có thể được tạo từ web, PDF, văn bản hoặc cơ sở dữ liệu.
- **Nhầm tải trang với lập chỉ mục:** `load()` tạo Document; nó chưa tạo embedding, vector store hay bộ truy xuất.
- **Nhầm một URL với toàn website:** một địa chỉ được truyền vào không bảo đảm mọi trang liên kết đều được thu thập.
- **Nhầm văn bản đã làm sạch với văn bản đã kiểm chứng:** bỏ thẻ HTML không loại được mọi nội dung thừa và cũng không xác nhận thông tin là đúng.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả `page_content` và `metadata` bằng một ví dụ Document do bạn tự nghĩ.
2. Hãy giải thích `WebBaseLoader` làm gì khi nhận một địa chỉ trang.
3. Hãy viết lại thứ tự từ tải trang đến truy xuất, chỉ rõ bước nào chưa được thực hiện sau `load()`.
4. Hãy nêu hai lý do khiến nội dung lấy từ website có thể thiếu hoặc khó dùng.

## 11. Câu hỏi ôn tập

### Câu 1
Trong một Document của LangChain, trường nào chủ yếu chứa văn bản được nạp từ trang?

A. `page_content`  
B. `metadata`  
C. `loader`  
D. `embedding`  

**Đáp án:** A. **Giải thích:** `page_content` chứa văn bản; metadata giữ thông tin mô tả, còn loader là thành phần nạp dữ liệu và embedding thuộc bước xử lý khác.

### Câu 2
Trong ví dụ LangChain, lớp nào được dùng để tải nội dung website?

A. `FAISS`  
B. `WebBaseLoader`  
C. `ChatOpenAI`  
D. `RecursiveCharacterTextSplitter`  

**Đáp án:** B. **Giải thích:** `WebBaseLoader` dùng để truy cập và chuyển nội dung web thành Document; các lựa chọn khác phục vụ lưu vector, gọi mô hình hoặc chia văn bản.

### Câu 3
Sau khi gọi `loader.load()`, kết quả dự kiến là gì?

A. Một câu trả lời đã được mô hình tạo  
B. Một vector store đã lập chỉ mục  
C. Một danh sách Document  
D. Một prompt template hoàn chỉnh  

**Đáp án:** C. **Giải thích:** `load()` trả về danh sách Document; tạo câu trả lời, lập chỉ mục và xây prompt là các công việc khác.

### Câu 4
Đúng hay sai: nếu trang mở được trên trình duyệt thì WebBaseLoader chắc chắn tải đủ nội dung, kể cả nội dung dựng bằng JavaScript phức tạp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trang có thể chặn bot, yêu cầu đăng nhập hoặc dựng nội dung theo cách loader không thu thập đầy đủ.

### Câu 5
Metadata của Document có thể hữu ích cho những việc nào? (chọn nhiều)

A. Lưu thông tin nguồn để lần về trang gốc  
B. Ghi tiêu đề hoặc thông tin mô tả nếu loader cung cấp  
C. Thay thế hoàn toàn nội dung `page_content`  
D. Hỗ trợ quản lý và kiểm tra dữ liệu đã tải  

**Đáp án:** A, B, D. **Giải thích:** Metadata mang thông tin bổ sung như nguồn và tiêu đề, hỗ trợ truy nguyên và quản lý; nó không thay thế nội dung chính.

### Câu 6
Giả sử loader trả về danh sách Document nhưng phần đầu chỉ có menu điều hướng và chân trang. Việc nào hợp lý nhất trước khi tạo embedding?

A. Tiếp tục lập chỉ mục vì danh sách không rỗng  
B. Kiểm tra nội dung và điều chỉnh cách chọn hoặc xử lý trang  
C. Xóa metadata để văn bản ngắn hơn  
D. Kết luận website không thể dùng cho RAG  

**Đáp án:** B. **Giải thích:** Cần kiểm tra chất lượng văn bản sau khi tải; một danh sách không rỗng chưa chứng minh đã lấy đúng nội dung chính.

### Câu 7
Vì sao cần xem `metadata` của các Document sau khi tải? Trả lời ngắn gọn.

**Đáp án:** Metadata giúp kiểm tra thông tin như nguồn URL hoặc tiêu đề có được giữ lại hay không, từ đó hỗ trợ quản lý dữ liệu và truy nguyên đoạn văn bản khi cần.

## 12. Tóm tắt kiến thức
- Document gồm `page_content` và `metadata`, giúp biểu diễn thống nhất dữ liệu từ nhiều nguồn.
- WebBaseLoader có thể lấy nội dung trang web, phân tích HTML và trả về danh sách Document.
- `load()` chưa chia đoạn, tạo embedding hay lập chỉ mục; đó là các bước tiếp theo trong pipeline.
- Luôn kiểm tra nội dung lẫn metadata vì trang bị chặn, đăng nhập hoặc dùng JavaScript có thể khiến dữ liệu thiếu.
- Metadata như nguồn và tiêu đề hỗ trợ quản lý và truy nguyên, nhưng nội dung thực tế tùy trang và loader.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow
- LangChain Document
- LangChain WebBaseLoader
- Retrieval-augmented generation

## 14. Bài học tiếp theo
Tiếp tục với [Prompt template cho hệ thống RAG](./04-prompt-template-cho-he-thong-rag.md) để tìm hiểu cách đưa câu hỏi và ngữ cảnh đã truy xuất vào yêu cầu dành cho mô hình.
