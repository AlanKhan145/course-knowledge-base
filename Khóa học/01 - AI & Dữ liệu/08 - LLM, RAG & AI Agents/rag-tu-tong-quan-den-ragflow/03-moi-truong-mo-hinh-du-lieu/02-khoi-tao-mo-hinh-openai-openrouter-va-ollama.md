---
id: "rag-flow--09"
title: "Khởi tạo mô hình: OpenAI, OpenRouter và Ollama"
description: "Sau bài này, bạn có thể cấu hình khóa API an toàn, khởi tạo và lựa chọn mô hình OpenAI, OpenRouter hoặc Ollama cho thử nghiệm RAG."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "langchain", "llm", "ollama"]
objectives:
  - "Giải thích cách nạp biến môi trường và bảo vệ khóa API."
  - "So sánh cách kết nối OpenAI, OpenRouter và Ollama."
  - "Mô tả tác động của model, temperature và giới hạn token."
  - "Vận dụng cấu hình phù hợp để gọi mô hình qua LangChain."
prerequisites:
  - "Cài đặt môi trường dự án RAG"
assessment: true
---

# Khởi tạo mô hình: OpenAI, OpenRouter và Ollama
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn nối ứng dụng Python với mô hình ngôn ngữ qua ba lựa chọn: OpenAI, OpenRouter và Ollama. Chọn đúng cách kết nối giúp bạn thử nghiệm và kiểm soát dữ liệu, chi phí, cấu hình trong pipeline RAG.

## 1. Tổng quan
Một pipeline RAG cần mô hình ngôn ngữ để tạo câu trả lời từ câu hỏi và ngữ cảnh được truy xuất. LangChain cung cấp lớp giao tiếp thống nhất để chương trình gửi yêu cầu và nhận phản hồi từ nhiều nhà cung cấp. Với dịch vụ API như OpenAI và OpenRouter, chương trình cần khóa truy cập; Ollama chạy mô hình trên máy cá nhân và không cần khóa API của dịch vụ đó. Bài này tập trung vào khởi tạo và gọi mô hình; việc nạp tài liệu và thiết kế prompt sẽ được học ở các bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích cách nạp biến môi trường và bảo vệ khóa API.
- [ ] So sánh cách kết nối OpenAI, OpenRouter và Ollama.
- [ ] Mô tả tác động của model, temperature và giới hạn token.
- [ ] Vận dụng cấu hình phù hợp để gọi mô hình qua LangChain.

## 3. Kiến thức cần chuẩn bị
Bạn nên hoàn thành [Cài đặt môi trường dự án RAG](./01-cai-dat-moi-truong-du-an-rag.md), vì bài đó thiết lập Python và các thư viện cho dự án. Cần nhớ rằng một khóa API là thông tin xác thực để ứng dụng được phép gọi dịch vụ; đối tượng mô hình trong LangChain là giao diện Python giúp gửi yêu cầu và nhận phản hồi.

## 4. Thử đoán trước
1. Vì sao không nên ghi khóa API trực tiếp vào mã Python?
2. Nếu cần thử một mô hình chạy trên máy cá nhân mà không gửi yêu cầu tới dịch vụ bên ngoài, bạn chọn hướng nào?
3. Temperature bằng 0 có đảm bảo câu trả lời luôn đúng không?

## 5. Kiến thức cốt lõi

### 5.1. Nạp biến môi trường
**Environment variable** (biến môi trường) lưu cấu hình bên ngoài mã nguồn. Tệp `.env` thường chứa các giá trị như `OPENAI_API_KEY` và `OPENROUTER_API_KEY`. `python-dotenv` đọc tệp này vào môi trường của tiến trình; `os.getenv` lấy giá trị theo tên.

```python
from dotenv import load_dotenv
import os

load_dotenv()
openai_key = os.getenv("OPENAI_API_KEY")
```

Dùng biến môi trường giúp cùng một mã chạy ở các máy hoặc môi trường triển khai khác nhau mà không chép khóa vào mã. Tệp `.env` không nên được đưa lên kho mã công khai. Cần thêm nó vào danh sách loại trừ của Git và chỉ chia sẻ tên biến, không chia sẻ giá trị. Nếu `os.getenv` trả về `None`, hãy kiểm tra vị trí `.env`, chính tả biến và môi trường đang chạy.

### 5.2. OpenAI và OpenRouter
**ChatOpenAI** là lớp LangChain dùng để gọi mô hình chat tương thích với giao diện OpenAI. Khi gọi OpenAI, lớp có thể đọc `OPENAI_API_KEY` từ môi trường. Bạn chọn tên mô hình, rồi có thể điều chỉnh các tham số sinh.

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-4o-mini",
    temperature=0.7,
    max_tokens=500,
)
response = llm.invoke("Giải thích RAG bằng một ví dụ ngắn")
print(response.content)
```

`invoke` gửi đầu vào và trả về một thông điệp; phần văn bản thường đọc qua thuộc tính `content`. Đối tượng `llm` cũng có thể được nối vào pipeline LangChain để bước tạo câu trả lời nhận ngữ cảnh truy xuất.

**OpenRouter** là cổng trung gian cho nhiều mô hình. Với mô hình API tương thích, có thể dùng cùng `ChatOpenAI`, đổi địa chỉ API, khóa và mã mô hình. Điều này giúp thử nhiều mô hình mà ít thay đổi phần còn lại của ứng dụng.

```python
llm = ChatOpenAI(
    base_url="địa chỉ API tương thích OpenAI do OpenRouter cung cấp",
    api_key=os.getenv("OPENROUTER_API_KEY"),
    model="mistralai/mistral-7b-instruct",
)
response = llm.invoke("Explain what RAG is")
print(response.content)
```

Cần cài gói `langchain_openai` trong môi trường dự án. Tên mô hình và khả năng cụ thể phụ thuộc danh mục hiện hành của dịch vụ; mã trong ví dụ là cấu hình minh họa từ tài liệu khóa học.

### 5.3. Ollama chạy trên máy cá nhân
**Ollama** là công cụ chạy mô hình trên máy cá nhân. Ví dụ các họ mô hình có thể gặp là Llama, Mistral, Phi và Gemma. Sau khi thiết lập Ollama và có mô hình phù hợp, lệnh `ollama run llama3` khởi chạy tương tác với mô hình `llama3`. Thiết bị phải đủ tài nguyên cho mô hình đã chọn.

LangChain có lớp `ChatOllama` trong `langchain_community`:

```python
from langchain_community.chat_models import ChatOllama

llm = ChatOllama(model="llama3", temperature=0.7)
response = llm.invoke("Giải thích khái niệm RAG")
print(response.content)
```

Ollama không cần khóa API cho dịch vụ đám mây và có thể làm việc ngoại tuyến sau khi mô hình đã sẵn sàng trên máy. Điều này hữu ích khi thử nghiệm cục bộ hoặc cần giữ dữ liệu trong môi trường máy cá nhân. Chất lượng, tốc độ và khả năng phụ thuộc mô hình, cấu hình máy và tác vụ; “chạy local” không tự động có nghĩa là phù hợp cho mọi ứng dụng.

### 5.4. So sánh lựa chọn
| Tiêu chí | OpenAI | OpenRouter | Ollama |
|---|---|---|---|
| Cách truy cập | API của OpenAI | Cổng trung gian tới nhiều mô hình | Mô hình chạy trên máy cá nhân |
| Khóa dịch vụ | Cần khóa OpenAI | Cần khóa OpenRouter | Không cần khóa API của dịch vụ |
| Chọn mô hình | Mô hình do dịch vụ cung cấp | Nhiều mô hình qua một cổng | Mô hình đã chuẩn bị trên máy |
| Phù hợp khi | Cần gọi trực tiếp dịch vụ | Muốn thử nhiều mô hình với ít thay đổi | Muốn thử nghiệm cục bộ hoặc ngoại tuyến |

Sơ đồ dưới đây mô tả luồng chung. Trong RAG, bước truy xuất tài liệu cung cấp ngữ cảnh cho mô hình; chi tiết retriever đã được trình bày ở phần pipeline.

```mermaid
flowchart LR
    A["Ứng dụng Python"] --> B["LangChain"]
    B --> C["OpenAI"]
    B --> D["OpenRouter"]
    B --> E["Ollama trên máy"]
    C --> F["Phản hồi mô hình"]
    D --> F
    E --> F
```

### 5.5. Model, temperature và max tokens
**Model** (mô hình) xác định hệ thống nào nhận yêu cầu, chẳng hạn `gpt-4o-mini`, `llama3` hoặc `mistral-7b`. Tên khả dụng tùy dịch vụ và phiên bản.

**Temperature** (nhiệt độ sinh) điều chỉnh mức độ biến thiên trong cách chọn đầu ra. Theo bảng trong tài liệu khóa học, giá trị 0.0 hướng tới câu trả lời ổn định hơn, 0.5 cân bằng, còn 1.0 đa dạng và sáng tạo hơn. Đây là xu hướng, không phải thước đo độ đúng: temperature thấp không đảm bảo mô hình đúng sự thật.

**Max tokens** (giới hạn token đầu ra) đặt trần cho độ dài phần trả lời được sinh. Ví dụ `max_tokens=500` giới hạn đầu ra theo cấu hình lớp đang dùng. Nó giúp kiểm soát độ dài và có thể hạn chế lượng đầu ra tính phí với API, đồng thời tránh phản hồi quá dài; mức tính phí và cách tham số được hỗ trợ phụ thuộc nhà cung cấp.

## 6. Giải thích chi tiết
Lớp LangChain giúp giữ tương đối ổn định cách gọi: tạo đối tượng, gọi `invoke`, đọc nội dung phản hồi. Tuy nhiên, cấu hình vẫn phụ thuộc nhà cung cấp. OpenAI dùng thông tin xác thực OpenAI; OpenRouter dùng khóa riêng và địa chỉ API; Ollama cần dịch vụ cục bộ cùng mô hình có sẵn. Vì thế, chuyển nhà cung cấp thường không chỉ là đổi một từ trong tên mô hình: cần kiểm tra gói tích hợp, tham số, quyền truy cập và định dạng phản hồi.

> [!TIP] Bắt đầu an toàn
> Nạp khóa từ `.env`, kiểm tra biến có tồn tại mà không in giá trị ra màn hình, và giữ tệp này ngoài kho mã. Nếu khóa từng bị lộ, hãy thu hồi hoặc thay khóa ở dịch vụ tương ứng.

> [!WARNING] Giới hạn đầu ra
> `max_tokens` khống chế độ dài đầu ra, không phải tổng số token của toàn bộ ứng dụng RAG. Prompt và ngữ cảnh truy xuất cũng tiêu thụ token theo giới hạn của mô hình. Nếu đặt trần quá thấp, câu trả lời có thể bị cắt giữa chừng.

> [!NOTE] Temperature không phải độ đúng
> Chọn mức thấp khi ưu tiên đầu ra nhất quán, nhưng vẫn cần cung cấp ngữ cảnh tốt và đánh giá câu trả lời. Mô hình có thể trả lời sai ở mọi mức temperature.

Với RAG, nhà cung cấp mô hình là một lựa chọn trong pipeline, không phải cơ chế truy xuất. Mô hình không tự biết nội dung tài liệu riêng của bạn chỉ vì đã được khởi tạo; ứng dụng phải đưa ngữ cảnh phù hợp vào yêu cầu. OpenRouter có thể thuận tiện khi so sánh mô hình, nhưng vẫn cần xem xét chính sách dữ liệu, độ tin cậy, giới hạn và chi phí của dịch vụ. Ollama giảm phụ thuộc vào API bên ngoài, nhưng phần cứng và việc quản lý mô hình thuộc về môi trường của bạn.

## 7. Ví dụ minh họa
Giả sử nhóm nhỏ làm trợ lý hỏi đáp quy định nội bộ, trước mắt chỉ thử nghiệm trên một máy cá nhân.

1. Nhóm tạo `.env` với biến `OPENAI_API_KEY` và `OPENROUTER_API_KEY` nếu dự định thử hai dịch vụ. Giá trị khóa thật chỉ lưu trong tệp cục bộ, không dán vào mã.
2. Trong Python, gọi `load_dotenv()` rồi đọc biến cần dùng bằng `os.getenv`. Nếu biến không tồn tại, dừng để kiểm tra cấu hình thay vì gọi API với khóa rỗng.
3. Chọn Ollama để thử cục bộ và gọi `ChatOllama(model="llama3", temperature=0.2)`. Mức thấp được chọn để câu trả lời ít biến thiên khi thử cùng câu hỏi; nó không chứng minh câu trả lời chính xác.
4. Gọi `invoke` với câu hỏi và đọc `response.content`. Ở bước RAG, ứng dụng sẽ ghép câu hỏi với đoạn tài liệu truy xuất trước khi chuyển đầu vào cho mô hình.
5. Nếu nhóm muốn thử mô hình khác qua OpenRouter, đổi lớp cấu hình sang `ChatOpenAI` với `base_url`, khóa OpenRouter và tên mô hình được dịch vụ hỗ trợ. Sau đó so sánh bằng cùng câu hỏi và cùng ngữ cảnh, đồng thời kiểm tra chính sách dữ liệu và chi phí trước khi dùng thật.

Lý do chọn local ở bước đầu là thử nghiệm không cần khóa API của nhà cung cấp. Khi cần chuyển sang API, cách gọi LangChain vẫn quen thuộc nhưng đường truyền, thông tin xác thực và các điều kiện dịch vụ đã thay đổi.

## 8. Thực hành
Tạo một đoạn Python khởi tạo mô hình theo một trong hai phương án: OpenAI hoặc Ollama. Dùng câu hỏi “Nêu vai trò của mô hình sinh trong RAG”, đặt temperature ở mức phù hợp cho câu trả lời nhất quán và đặt giới hạn đầu ra. Không ghi khóa thật vào mã. Hoàn thành checklist:

- [ ] Chọn OpenAI hoặc Ollama và nêu lý do.
- [ ] Với OpenAI, đọc khóa bằng `os.getenv`; với Ollama, không tạo khóa API giả.
- [ ] Tạo đối tượng LangChain và gọi `invoke`.
- [ ] Đọc phần văn bản trong phản hồi bằng `.content`.
- [ ] Ghi lại một giới hạn của lựa chọn đã dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cấu hình Ollama tối thiểu có thể viết như sau:

```python
from langchain_community.chat_models import ChatOllama

llm = ChatOllama(model="llama3", temperature=0.2)
response = llm.invoke("Nêu vai trò của mô hình sinh trong RAG")
print(response.content)
```

Cấu hình này phù hợp để thử cục bộ khi Ollama và mô hình đã sẵn sàng trên máy. Nếu dùng OpenAI, cần thay bằng `ChatOpenAI` và đảm bảo khóa được nạp an toàn từ môi trường. Kết quả văn bản thực tế do mô hình sinh ra nên không thể xác định trước chỉ từ cấu hình.

</details>

## 9. Những lỗi thường gặp
- **Nhầm khóa API với tên mô hình** — khóa xác thực quyền gọi dịch vụ; tên mô hình chọn hệ thống sinh phản hồi.
- **Nhầm OpenRouter với một mô hình** — OpenRouter là cổng truy cập nhiều mô hình; mã mô hình chỉ định lựa chọn cụ thể qua cổng.
- **Nhầm Ollama với API đám mây** — Ollama chạy mô hình trên máy cá nhân; cần chuẩn bị mô hình và tài nguyên máy.
- **Nhầm temperature thấp với câu trả lời đúng** — nhiệt độ ảnh hưởng độ biến thiên, không xác minh sự thật.

## 10. Giải thích bằng lời của bạn
1. `.env` và `os.getenv` phối hợp thế nào để chương trình đọc khóa?
2. OpenAI, OpenRouter và Ollama khác nhau ở đường kết nối nào?
3. Model, temperature và max tokens lần lượt điều khiển điều gì?
4. Trong một pipeline RAG, vì sao khởi tạo mô hình chưa đủ để trả lời dựa trên tài liệu riêng?

## 11. Câu hỏi ôn tập

### Câu 1
Một ứng dụng Python cần dùng khóa API. Cách nào phù hợp nhất để tránh ghi khóa trực tiếp trong mã?

A. Lưu khóa trong tệp `.env` cục bộ và đọc bằng biến môi trường  
B. Đặt khóa trong chuỗi prompt để mô hình ghi nhớ  
C. Đặt khóa làm giá trị mặc định trong mã nguồn  
D. In khóa ra terminal trước khi khởi tạo mô hình  

**Đáp án:** A. **Giải thích:** Tệp cấu hình cục bộ giúp tách bí mật khỏi mã và cần được loại khỏi kho mã. Các cách còn lại làm lộ hoặc đưa khóa vào nội dung không phù hợp.

### Câu 2
Vai trò phù hợp nhất của OpenRouter trong cấu hình được mô tả là gì?

A. Công cụ chia tài liệu thành các chunk trước khi embedding  
B. Cổng trung gian cho phép truy cập nhiều mô hình AI  
C. Phần mềm chỉ chạy mô hình trên máy không có mạng  
D. Kho lưu trữ vector thay thế FAISS trong mọi pipeline  

**Đáp án:** B. **Giải thích:** OpenRouter cung cấp cổng truy cập nhiều mô hình. Chia chunk, chạy local và lưu vector là các vai trò khác.

### Câu 3
Nhận định sau đúng hay sai: đặt temperature bằng 0 bảo đảm mô hình không thể trả lời sai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Temperature thấp hướng tới đầu ra ổn định hơn, không xác minh tính đúng đắn của nội dung.

### Câu 4
Những thông tin nào được cấu hình khi khởi tạo mô hình? (chọn nhiều)

A. Tên model cần gọi  
B. Số lượng tài liệu trong kho tri thức, tự động suy ra  
C. Temperature điều chỉnh mức biến thiên  
D. Giới hạn độ dài đầu ra bằng max tokens  

**Đáp án:** A, C, D. **Giải thích:** Model chọn mô hình, temperature điều chỉnh tính biến thiên và max tokens giới hạn đầu ra. Số tài liệu không được suy ra từ các tham số này.

### Câu 5
Cách nào khởi tạo Ollama trong ví dụ LangChain?

A. `ChatOpenAI(model="llama3")` mà không đổi cấu hình  
B. `ChatOllama(model="llama3", temperature=0.7)`  
C. `ChatOpenAI(base_url="ollama", api_key=None)`  
D. `OpenRouter(model="llama3")`  

**Đáp án:** B. **Giải thích:** Ví dụ dùng `ChatOllama` từ `langchain_community.chat_models`. Các lựa chọn còn lại không phải cấu hình Ollama đã nêu.

### Câu 6
Trong đoạn mã dùng `ChatOpenAI`, lệnh `response.content` thường được dùng để làm gì?

A. Lấy văn bản trong thông điệp phản hồi  
B. Đọc khóa API đã được tải từ `.env`  
C. Thay đổi tên model sau khi gọi  
D. Đo số token còn lại trong prompt  

**Đáp án:** A. **Giải thích:** `invoke` trả về thông điệp; thuộc tính `content` chứa phần nội dung văn bản. Nó không đọc khóa, đổi model hay đo token.

### Câu 7
Vì sao max tokens hữu ích khi gọi mô hình qua API?

**Đáp án:** Max tokens giới hạn độ dài phần đầu ra, giúp kiểm soát câu trả lời và có thể hạn chế chi phí phát sinh từ đầu ra quá dài. Nếu giới hạn thấp, phản hồi có thể bị cắt.

## 12. Tóm tắt kiến thức
- Nạp khóa dịch vụ qua biến môi trường; không ghi khóa thật vào mã hoặc kho công khai.
- `ChatOpenAI` gọi OpenAI hoặc API tương thích như OpenRouter khi cấu hình đúng.
- `ChatOllama` kết nối mô hình chạy trên máy, không cần khóa API dịch vụ bên ngoài.
- Model chọn mô hình, temperature ảnh hưởng biến thiên, max tokens giới hạn đầu ra.
- Khởi tạo mô hình chỉ là bước kết nối; RAG còn cần truy xuất ngữ cảnh và đưa ngữ cảnh vào yêu cầu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow
- LangChain Chat Models
- Python dotenv và biến môi trường
- Temperature và giới hạn token trong mô hình ngôn ngữ
- Ollama và mô hình chạy cục bộ

## 14. Bài học tiếp theo
Tiếp tục với [Nạp tài liệu từ website bằng LangChain](./03-nap-tai-lieu-tu-website-bang-langchain.md) để đưa dữ liệu từ trang web vào quy trình RAG.
