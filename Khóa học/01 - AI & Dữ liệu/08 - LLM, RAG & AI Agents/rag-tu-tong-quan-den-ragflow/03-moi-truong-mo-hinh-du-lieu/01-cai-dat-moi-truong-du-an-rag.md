---
id: "rag-flow--08"
title: "Cài đặt môi trường dự án RAG"
description: "Thiết lập môi trường Python riêng, cài thư viện dự án và cấu hình biến môi trường để sẵn sàng xây dựng ứng dụng RAG."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["rag", "python", "langchain", "faiss"]
objectives:
  - "Giải thích vai trò của môi trường ảo và cách cô lập dependencies cho dự án RAG."
  - "Thực hiện tạo, kích hoạt và kiểm tra môi trường ảo trên hệ điều hành đang dùng."
  - "Phân biệt vai trò của LangChain, FAISS và python-dotenv trong pipeline RAG."
  - "Vận dụng requirements.txt và file .env để cài thư viện, cấu hình khóa API an toàn."
prerequisites:
  - "Ôn tập: Pipeline RAG với FAISS"
assessment: true
---

# Cài đặt môi trường dự án RAG
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chuẩn bị một dự án Python RAG có môi trường riêng, thư viện cần thiết và cấu hình khóa API. Thiết lập rõ ràng giúp dự án dễ chạy lại, chia sẻ và phát triển mà không làm rối các dự án Python khác.

## 1. Tổng quan
Một ứng dụng RAG không chỉ gồm retriever và mô hình sinh câu trả lời; nó còn cần một môi trường phát triển ổn định để các thành phần phối hợp được. Nếu cài thư viện tùy tiện vào Python toàn hệ thống, một dự án nâng phiên bản có thể làm dự án khác lỗi. Bài này đặt nền móng cho Module 3: chuẩn bị Python, dependencies và biến cấu hình trước khi khởi tạo mô hình, nạp dữ liệu và thiết kế prompt. Ta cũng phân biệt vai trò của LangChain, FAISS và python-dotenv, nhưng chưa đi sâu vào cách gọi từng nhà cung cấp mô hình.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của môi trường ảo và cách cô lập dependencies cho dự án RAG.
- [ ] Thực hiện tạo, kích hoạt và kiểm tra môi trường ảo trên hệ điều hành đang dùng.
- [ ] Phân biệt vai trò của LangChain, FAISS và python-dotenv trong pipeline RAG.
- [ ] Vận dụng requirements.txt và file .env để cài thư viện, cấu hình khóa API an toàn.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Ôn tập: Pipeline RAG với FAISS](../02-pipeline-faiss/03-on-tap-pipeline-rag-voi-faiss.md). Hãy nhớ rằng tài liệu được chuyển thành embedding, retriever dùng biểu diễn đó để tìm đoạn phù hợp, rồi mô hình ngôn ngữ dùng ngữ cảnh để tạo câu trả lời. Trong bài này, “thư viện” là mã Python bên ngoài được cài vào dự án; “API key” là thông tin xác thực để ứng dụng được phép gọi dịch vụ mô hình.

## 4. Thử đoán trước
1. Nếu hai dự án cần hai phiên bản khác nhau của cùng một thư viện, điều gì có thể xảy ra khi cả hai dùng chung Python toàn hệ thống?
2. Trong pipeline RAG, thành phần nào tìm kiếm vector và thành phần nào điều phối luồng giữa retriever với mô hình?
3. Vì sao nên đọc khóa API từ cấu hình môi trường thay vì viết thẳng vào mã nguồn?

## 5. Kiến thức cốt lõi

### 5.1. Môi trường ảo cô lập dự án
**Virtual environment** (môi trường ảo) là một môi trường Python độc lập nằm trong dự án. Thư viện được cài khi môi trường này kích hoạt sẽ thuộc về môi trường đó, giúp tránh xung đột phiên bản, quản lý dependencies dễ hơn, hạn chế tác động tới Python toàn hệ thống và hỗ trợ tái tạo môi trường khi chia sẻ dự án. Đây là thực hành tiêu chuẩn trong dự án Python chuyên nghiệp.

Trong thư mục dự án, tạo môi trường bằng lệnh:

```bash
python -m venv venv
```

`python` chạy trình thông dịch Python; `-m venv` yêu cầu chạy module tạo môi trường ảo; `venv` cuối lệnh là tên thư mục sẽ chứa môi trường. Một cấu trúc đơn giản có thể là `project/`, bên trong có `venv/`, `requirements.txt` và `main.py`. Trên Linux hoặc macOS, môi trường thường chứa `bin/` và `lib/`; cấu trúc cụ thể thay đổi theo nền tảng.

### 5.2. Kích hoạt, kiểm tra và cài thư viện
Tạo môi trường chưa có nghĩa là terminal đang dùng nó. Kích hoạt trước khi cài thư viện:

```bash
**Linux hoặc macOS**
source venv/bin/activate

**Windows PowerShell**
.\venv\Scripts\Activate.ps1
```

Tài liệu khóa học ghi lệnh Windows dạng `venv\Scripts\activate`, thường dùng trong Command Prompt. Với PowerShell, `Activate.ps1` là script kích hoạt tương ứng. Khi thành công, terminal thường hiện tiền tố `(venv)` ở đầu dòng. Dấu hiệu này cho biết Python và pip trong phiên terminal trỏ tới môi trường dự án. Khi không còn cần môi trường, lệnh `deactivate` kết thúc trạng thái kích hoạt.

**dependencies** (các phụ thuộc) là những thư viện dự án cần để chạy. Danh sách thường được lưu trong `requirements.txt`; cài toàn bộ bằng:

```bash
pip install -r requirements.txt
```

Lệnh này yêu cầu pip đọc các gói đã khai báo trong tệp rồi cài vào môi trường Python đang hoạt động. Vì vậy, hãy kiểm tra `(venv)` trước khi chạy lệnh. Nếu dự án chưa có tệp requirements, có thể cài các gói theo hướng dẫn của dự án; bài này không áp đặt một danh sách phiên bản chung vì nhu cầu và tính tương thích thay đổi theo dự án.

### 5.3. Ba thư viện, ba vai trò
**LangChain** là framework mã nguồn mở để xây dựng ứng dụng dùng LLM. Trong RAG, nó có thể điều phối kết nối mô hình, retriever, prompt template, API hoặc công cụ bên ngoài và luồng xử lý. Nó không tự thay thế mọi thành phần: một vector store hoặc dịch vụ mô hình vẫn có thể là thư viện hay dịch vụ riêng.

**FAISS** (Facebook AI Similarity Search) là thư viện tìm kiếm tương đồng vector do Facebook AI Research phát triển. Nó lưu trữ embedding và hỗ trợ tìm các vector gần với vector truy vấn; trong pipeline, kết quả tìm kiếm được dùng để lấy các đoạn tài liệu liên quan. FAISS là công cụ tìm kiếm vector, không phải mô hình sinh văn bản.

**python-dotenv** đọc biến cấu hình từ tệp `.env` và đưa chúng vào môi trường mà Python có thể truy cập. Nó giúp tách thông tin như API key, token hoặc thông tin xác thực cơ sở dữ liệu khỏi mã nguồn. Tệp `.env` vẫn là dữ liệu nhạy cảm: không nên đưa khóa thật lên kho mã công khai hay chia sẻ tệp này tùy tiện.

| Thành phần | Vai trò trong ứng dụng RAG | Việc không nên nhầm |
|---|---|---|
| LangChain | Điều phối kết nối và luồng xử lý | Không phải bản thân LLM hay vector database |
| FAISS | Lưu và tìm kiếm embedding | Không tạo câu trả lời bằng ngôn ngữ tự nhiên |
| python-dotenv | Nạp cấu hình từ `.env` | Không cấp phát hoặc xác thực khóa API thay nhà cung cấp |

### 5.4. Luồng chuẩn bị dự án
Sơ đồ sau nối việc chuẩn bị môi trường với các thành phần của pipeline đã học:

```mermaid
flowchart TD
    A["Tạo môi trường ảo"] --> B["Kích hoạt môi trường"]
    B --> C["Cài dependencies"]
    C --> D["Nạp cấu hình .env"]
    D --> E["LangChain điều phối"]
    E --> F["FAISS truy xuất vector"]
    F --> G["LLM tạo câu trả lời"]
```

Đây là luồng khái quát, không có nghĩa mọi ứng dụng đều buộc dùng LangChain hoặc FAISS. Các thành phần có thể được thay bằng lựa chọn khác.

## 6. Giải thích chi tiết
Tính tái tạo đến từ việc biết dự án cần những thư viện nào và cài chúng trong phạm vi riêng. Nếu nhóm chỉ trao đổi mã nguồn mà không ghi dependencies, mỗi người có thể cài một tập hợp khác nhau. `requirements.txt` tạo danh sách cài đặt chung; môi trường ảo giúp danh sách ấy không làm thay đổi cài đặt Python của dự án khác. Với dự án cần tái tạo chặt chẽ hơn, nhóm có thể ghim phiên bản phù hợp trong tệp dependencies sau khi kiểm tra tương thích.

Việc kích hoạt là theo từng phiên terminal. Mở terminal mới có thể cần kích hoạt lại. Dấu `(venv)` chỉ là chỉ báo hữu ích, không phải bằng chứng duy nhất: khi có nghi ngờ, kiểm tra đường dẫn Python và pip đang được gọi. Nếu cài gói khi chưa kích hoạt, pip có thể cài vào Python khác, khiến chương trình báo thiếu thư viện dù lệnh cài trước đó thành công.

> [!TIP] Kiểm tra nhanh
> Trước khi cài hoặc chạy ứng dụng, nhìn tiền tố `(venv)` và đảm bảo terminal đang ở thư mục dự án. Thói quen này phát hiện sớm hai lỗi phổ biến: quên kích hoạt và thao tác nhầm thư mục.

Khóa API trong `.env` giảm nguy cơ vô tình ghi bí mật vào mã nguồn, nhưng không tự bảo vệ tệp khỏi mọi người có quyền đọc máy tính. Tệp này nên được loại khỏi kho mã bằng quy tắc ignore phù hợp; trong môi trường triển khai thật, dùng cơ chế quản lý secrets của nền tảng. Không dùng chuỗi mẫu như `your_api_key_here` để gọi dịch vụ, và không ghi khóa thật vào ví dụ, ảnh chụp màn hình hoặc nhật ký.

> [!WARNING] Bảo vệ khóa API
> Không commit `.env` chứa khóa thật. Nếu khóa bị lộ, hãy thu hồi hoặc thay khóa qua nhà cung cấp; xóa khóa khỏi tệp về sau không làm mất bản sao đã được đưa lên lịch sử kho mã.

Ví dụ đọc cấu hình trong Python:

```python
import os
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise RuntimeError("Thiếu OPENAI_API_KEY trong môi trường")
```

Tệp `.env` có thể chứa các dòng như `OPENAI_API_KEY=your_api_key_here` và `OPENROUTER_API_KEY=your_key_here`. Đây chỉ là chỗ giữ cấu hình; cách khởi tạo từng nhà cung cấp và chọn mô hình thuộc bài tiếp theo. `load_dotenv()` nạp các biến từ `.env`; `os.getenv()` đọc biến theo tên và có thể trả về `None` nếu chưa được cấu hình.

## 7. Ví dụ minh họa
Giả sử nhóm đang làm ứng dụng hỏi đáp quy định nội bộ. Một thành viên đã có dự án Python khác dùng phiên bản thư viện riêng, nên nhóm muốn thiết lập dự án RAG độc lập.

1. Tạo thư mục dự án và mở terminal tại đó. Chạy `python -m venv venv`. Lý do: tạo vùng Python dành riêng cho dự án.
2. Kích hoạt bằng `source venv/bin/activate` trên Linux/macOS, hoặc ` .\venv\Scripts\Activate.ps1` trong PowerShell (bỏ khoảng trắng đầu lệnh khi gõ). Kiểm tra tiền tố `(venv)`. Lý do: chắc chắn lệnh cài tiếp theo dùng đúng môi trường.
3. Đặt danh sách thư viện đã thống nhất vào `requirements.txt`, rồi chạy `pip install -r requirements.txt`. Lý do: các thành viên cài từ cùng một danh sách thay vì nhớ từng gói.
4. Tạo `.env` cục bộ với các tên biến như `OPENAI_API_KEY` và `OPENROUTER_API_KEY`, không điền khóa thật vào mã nguồn. Dùng `load_dotenv()` rồi `os.getenv()` để ứng dụng đọc cấu hình.
5. Khi xây pipeline, dùng LangChain để nối prompt, retriever và mô hình; FAISS để lưu/tìm embedding. Lý do: mỗi thư viện giải quyết một phần khác nhau.

Ví dụ tính tay để hình dung tìm kiếm: nếu embedding câu hỏi là vector $q=(1,0)$ và hai đoạn có vector $d_1=(0.9,0.1)$, $d_2=(0,1)$, thì $d_1$ hướng gần với $q$ hơn theo trực giác hình học. FAISS có thể tìm vector gần; cách tính độ gần cụ thể phụ thuộc cấu hình chỉ mục và metric, nên ví dụ này không khẳng định kết quả của một cấu hình thực tế.

## 8. Thực hành
Tạo một thư mục thử nghiệm mới tên `rag-lab` và chuẩn bị môi trường, không cần gọi API thật. Hoàn thành checklist:

- [ ] Tạo môi trường ảo tên `venv` trong thư mục dự án.
- [ ] Kích hoạt đúng lệnh cho hệ điều hành và xác nhận terminal có dấu hiệu môi trường đang hoạt động.
- [ ] Tạo `requirements.txt` với một dòng `python-dotenv` rồi cài bằng `pip install -r requirements.txt`.
- [ ] Tạo `.env` với giá trị mẫu `OPENAI_API_KEY=your_api_key_here`.
- [ ] Viết đoạn Python nạp `.env`, đọc `OPENAI_API_KEY` và báo thiếu nếu chưa có biến.
- [ ] Giải thích bằng một câu vai trò khác nhau của LangChain và FAISS.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tạo môi trường bằng `python -m venv venv`, sau đó kích hoạt theo hệ điều hành. Tệp `requirements.txt` có thể chứa `python-dotenv`; chạy `pip install -r requirements.txt` khi `(venv)` đang hiện. Trong mã, gọi `load_dotenv()` rồi lấy khóa bằng `os.getenv("OPENAI_API_KEY")`, kiểm tra giá trị rỗng hoặc `None` trước khi dùng. LangChain điều phối các thành phần của luồng RAG; FAISS lưu và tìm kiếm embedding. Giá trị mẫu không phải khóa dùng được.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tạo với kích hoạt** — tạo `venv` chỉ tạo thư mục; phải kích hoạt trong terminal trước khi cài thư viện.
- **Nhầm pip của dự án với pip toàn hệ thống** — kiểm tra `(venv)` và đường dẫn Python/pip khi cần; cài nhầm nơi làm ứng dụng không tìm thấy gói.
- **Nhầm LangChain với FAISS** — LangChain điều phối luồng, FAISS xử lý tìm kiếm vector; chúng có thể phối hợp nhưng không thay vai trò cho nhau.
- **Nhầm `.env` với kho bí mật an toàn tuyệt đối** — `.env` tách cấu hình khỏi mã, nhưng tệp vẫn cần được bảo vệ và loại khỏi kho mã.

## 10. Giải thích bằng lời của bạn
Viết vào ghi chú cá nhân bằng lời của bạn:
1. Vì sao một dự án RAG nên dùng môi trường ảo riêng?
2. Dấu hiệu nào cho biết terminal có thể đang dùng môi trường ảo?
3. LangChain, FAISS và python-dotenv khác nhau ở điểm nào?
4. Bạn sẽ làm gì để tránh lộ khóa API khi chia sẻ mã nguồn?

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của `python -m venv venv` là gì?

A. Tạo môi trường Python riêng có tên `venv` trong dự án  
B. Kết nối dự án với máy chủ mô hình ngôn ngữ  
C. Tải tài liệu và chuyển chúng thành embedding  
D. Tạo chỉ mục FAISS từ mọi tệp trong thư mục  

**Đáp án:** A. **Giải thích:** `-m venv` chạy module tạo môi trường ảo; lệnh không gọi mô hình, nạp tài liệu hay tạo chỉ mục.

### Câu 2
Sau khi tạo môi trường ảo, người học nên làm gì trước khi chạy `pip install -r requirements.txt`?

A. Đổi tên `requirements.txt` thành `.env` để pip nhận cấu hình  
B. Kích hoạt môi trường trong terminal rồi kiểm tra dấu hiệu hoạt động  
C. Chạy truy vấn FAISS để tự sinh danh sách thư viện cần cài  
D. Đưa khóa API vào `main.py` để pip xác thực tài khoản  

**Đáp án:** B. **Giải thích:** Kích hoạt giúp pip cài vào môi trường dự án; các thao tác còn lại không thiết lập môi trường Python.

### Câu 3
Vai trò phù hợp nhất của FAISS trong pipeline RAG là gì?

A. Đọc biến môi trường từ `.env` và xác thực khóa  
B. Quản lý prompt template và điều phối mọi API  
C. Lưu và tìm kiếm các vector embedding để hỗ trợ truy xuất  
D. Sinh câu trả lời tự nhiên thay cho mô hình ngôn ngữ  

**Đáp án:** C. **Giải thích:** FAISS là thư viện tìm kiếm tương đồng vector; nó không nạp `.env`, điều phối prompt hay đóng vai trò LLM sinh văn bản.

### Câu 4
Nhận định sau đúng hay sai: gọi `load_dotenv()` khiến khóa API trong `.env` được bảo vệ tuyệt đối khỏi mọi người có quyền đọc tệp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `load_dotenv()` nạp biến cấu hình vào môi trường cho Python đọc; nó không mã hóa hay kiểm soát quyền truy cập tệp.

### Câu 5
Những việc nào mô tả đúng cách quản lý môi trường và cấu hình cho dự án (chọn nhiều)?

A. Dùng môi trường ảo để cô lập thư viện của dự án  
B. Ghi khóa API thật trực tiếp trong mã nguồn để mọi thành viên dùng chung  
C. Khai báo dependencies trong `requirements.txt` để cài bằng pip  
D. Đưa `.env` có khóa thật lên kho công khai để tiện tái tạo  

**Đáp án:** A, C. **Giải thích:** Môi trường ảo cô lập thư viện và requirements hỗ trợ cài đặt nhất quán; ghi khóa vào mã hoặc công khai `.env` làm tăng nguy cơ lộ bí mật.

### Câu 6
`python-dotenv` và `os.getenv()` phối hợp thế nào trong ví dụ đọc khóa API?

A. `os.getenv()` cài thư viện; `python-dotenv` tạo môi trường ảo  
B. `python-dotenv` tìm kiếm vector; `os.getenv()` sinh câu trả lời  
C. `os.getenv()` tải `.env`; `python-dotenv` tạo khóa mới  
D. `load_dotenv()` nạp cấu hình; `os.getenv()` đọc biến theo tên  

**Đáp án:** D. **Giải thích:** `load_dotenv()` đưa biến trong `.env` vào môi trường; `os.getenv()` truy xuất giá trị biến đó.

### Câu 7
Nêu ngắn gọn vì sao nên kết hợp môi trường ảo, `requirements.txt` và `.env` trong một dự án RAG.

**Đáp án:** Môi trường ảo cô lập thư viện dự án, còn `requirements.txt` ghi danh sách dependencies để cài lại nhất quán. Tệp `.env` tách cấu hình nhạy cảm khỏi mã nguồn, nhưng vẫn phải được bảo vệ và không đưa khóa thật lên kho mã.

## 12. Tóm tắt kiến thức
- Môi trường ảo cô lập thư viện của dự án và hạn chế xung đột với Python toàn hệ thống.
- Tạo bằng `python -m venv venv`, kích hoạt theo hệ điều hành, rồi kiểm tra terminal trước khi cài gói.
- `pip install -r requirements.txt` cài dependencies được liệt kê trong tệp vào môi trường đang hoạt động.
- LangChain điều phối ứng dụng, FAISS tìm kiếm vector, python-dotenv nạp cấu hình từ `.env`.
- Không ghi khóa thật trong mã nguồn hoặc đưa tệp `.env` chứa bí mật lên kho công khai.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: RAG: từ tổng quan, pipeline FAISS đến nền tảng RAGFlow
- Python `venv`
- pip và `requirements.txt`
- LangChain
- FAISS
- python-dotenv
- Biến môi trường trong Python

## 14. Bài học tiếp theo
Tiếp tục với [Khởi tạo mô hình: OpenAI, OpenRouter và Ollama](./02-khoi-tao-mo-hinh-openai-openrouter-va-ollama.md) để kết nối môi trường vừa chuẩn bị với các nhà cung cấp mô hình.
