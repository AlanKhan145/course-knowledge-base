---
id: langchain-sql-agent--bai-04
title: "Bài 04 — Cơ chế ReAct và bộ công cụ SQL trong LangChain"
description: "Xây dựng và giải thích vòng lặp SQL agent, kiểm chứng truy vấn và kiểm soát quyền truy cập SQLite."
order: 4
difficulty: intermediate
language: vi
tags: [langchain, react, sql, sqlite, ollama, ai-agent, security]
objectives:
  - Phân biệt SQLDatabase, SQLDatabaseToolkit và SQL agent.
  - Mô tả vòng lặp ReAct từ câu hỏi đến kết quả SQL.
  - Khởi tạo toolkit và kiểm tra các công cụ thực tế.
  - Phân biệt observation, lỗi truy vấn và câu trả lời cuối.
  - Thiết kế lớp bảo vệ database chỉ đọc và giới hạn vòng xử lý.
prerequisites:
  - Python cơ bản và cách gọi hàm.
  - SQL SELECT, WHERE và khái niệm bảng, cột.
  - Ollama và model Mistral đã được cài đặt nếu muốn chạy ví dụ agent.
assessment: true
---

# Bài 04 — Cơ chế ReAct và bộ công cụ SQL trong LangChain

> [!SUMMARY] Tóm tắt bài học
> LLM không tự đọc được dữ liệu tồn kho trong SQLite. SQL toolkit cung cấp các thao tác để agent khám phá cấu trúc database, kiểm tra và thực thi SQL; ReAct giúp agent quyết định bước tiếp theo dựa trên kết quả thực tế. Muốn sử dụng an toàn, cần kiểm soát quyền truy cập ở backend, không chỉ viết prompt yêu cầu model dùng SELECT.

## 1. Tổng quan

Hãy tưởng tượng một ứng dụng hỗ trợ nhân viên kho. Người dùng có thể hỏi bằng tiếng Việt: **“SKU-02 hiện còn bao nhiêu hàng?”** hoặc **“Giá trị tồn kho của SKU-02 là bao nhiêu?”**. Thay vì bắt người dùng biết SQL, ứng dụng chuyển câu hỏi thành các thao tác truy vấn và trả lời bằng ngôn ngữ tự nhiên.

Một LLM thông thường không biết số lượng tồn kho đang được lưu trên máy của bạn. Việc đưa tên sản phẩm vào prompt không tạo ra kết nối với database. Để trả lời dựa trên dữ liệu thật, ứng dụng phải cấp cho agent các công cụ có khả năng đọc dữ liệu, đồng thời quyết định giới hạn những thao tác được phép.

Bài học tập trung vào ba thành phần của hệ thống, cơ chế phối hợp giữa chúng, cách đọc kết quả công cụ và cách giảm rủi ro khi cho phép model sinh SQL.

## 2. Mục tiêu học tập

Sau khi hoàn thành bài này, bạn có thể:

- [ ] Giải thích sự khác nhau giữa `SQLDatabase`, `SQLDatabaseToolkit` và SQL agent.
- [ ] Nhận diện chức năng của bốn SQL tool thường dùng.
- [ ] Mô tả vòng lặp Action → Observation → quyết định tiếp theo của ReAct.
- [ ] Khởi tạo toolkit với `ChatOllama`, tra schema và chạy một truy vấn SELECT.
- [ ] Phân tích khi nào agent nên gọi thêm tool, thử lại hoặc dừng.
- [ ] Cấu hình SQLite chỉ đọc và giải thích giới hạn của prompt, query checker và `include_tables`.

## 3. Kiến thức cần chuẩn bị

| Kiến thức | Cần nhớ |
| --- | --- |
| Python | Import thư viện, gọi hàm, dictionary và xử lý exception. |
| SQLite | Database quan hệ có thể được lưu trong một file `.db`. |
| SQL | `SELECT` chọn cột; `WHERE` lọc hàng; `LIMIT` giới hạn số hàng kết quả. |
| LLM | Model tạo phản hồi; không mặc nhiên có quyền truy cập file hoặc database. |
| Tool | Một thao tác có tên, mô tả, đầu vào và kết quả mà ứng dụng cho phép agent sử dụng. |

Để thực hành, cần có `grocery_data.db` chứa bảng `report`, hoặc tạo database thử nghiệm riêng theo hướng dẫn ở mục 8. Cần cài và khởi động [Ollama](https://ollama.com/download) nếu thực hiện phần gọi model.

## 4. Thử đoán trước

1. Nếu hỏi LLM số lượng tồn kho nhưng chưa cấp công cụ truy vấn, liệu model có biết con số chính xác không?
2. Nếu một tool trả về `(475, 28)`, agent đã có thể kết thúc mọi loại câu hỏi về SKU-02 chưa?
3. Nếu system prompt ghi “chỉ được dùng SELECT”, liệu một truy vấn UPDATE có bị SQLite tự động từ chối không?

Hãy ghi lại dự đoán trước khi đọc tiếp. Các ví dụ bên dưới sẽ giúp bạn kiểm chứng từng câu trả lời.

## 5. Kiến thức cốt lõi

### 5.1. Kiến trúc của SQL agent

SQL agent không phải một lớp duy nhất thực hiện mọi công việc. Nó phối hợp model, bộ công cụ và kết nối dữ liệu.

```mermaid
flowchart TD
    U([Người dùng]) --> A[SQL agent / AgentExecutor]
    A <-->|Yêu cầu và quyết định| L[LLM - ChatOllama]
    A -->|Gọi công cụ| T[SQLDatabaseToolkit]
    T --> S[Liệt kê bảng]
    T --> I[Đọc schema]
    T --> C[Kiểm tra SQL]
    T --> Q[Thực thi SQL]
    C -.->|Dùng model để rà soát| L
    S --> D[SQLDatabase]
    I --> D
    Q --> D
    D <--> DB[(SQLite - grocery_data.db)]
    T -->|Observation| A
    A --> F([Câu trả lời cuối])
    classDef actor fill:#E0F2FE,stroke:#0369A1,color:#0C4A6E;
    classDef agent fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95;
    classDef tool fill:#ECFDF5,stroke:#059669,color:#064E3B;
    classDef data fill:#FFF7ED,stroke:#EA580C,color:#7C2D12;
    class U,F actor;
    class A,L agent;
    class T,S,I,C,Q tool;
    class D,DB data;
```

**Cách đọc sơ đồ:** LLM đề xuất hành động; agent runtime gọi tool phù hợp; `SQLDatabase` giao tiếp với database. Kết quả quay lại agent dưới dạng observation. Riêng tool kiểm tra SQL sử dụng LLM để rà soát câu truy vấn, không phải để thực thi truy vấn đó.

### 5.2. Phân biệt ba thành phần chính

| Thành phần | Trách nhiệm | Không phải trách nhiệm |
| --- | --- | --- |
| `SQLDatabase` | Bao bọc kết nối SQLAlchemy, đọc metadata, thực thi SQL. | Tự hiểu câu hỏi tự nhiên và lập kế hoạch. |
| `SQLDatabaseToolkit` | Tạo các tool SQL có tên, mô tả và đầu vào cho agent. | Tự điều phối toàn bộ nhiệm vụ. |
| SQL agent | Chọn tool, truyền tham số, xử lý observation và trả lời. | Tự tạo quyền database hoặc bảo đảm tuyệt đối an toàn. |

Ví dụ, `SQLDatabase.from_uri(...)` tạo wrapper; `SQLDatabaseToolkit(db=db, llm=llm)` xây dựng toolkit; `create_sql_agent(...)` ghép các thành phần thành agent kiểu Classic.

### 5.3. Bốn công cụ SQL thường gặp

| Tên tool | Đầu vào điển hình | Đầu ra | Khi nào dùng? |
| --- | --- | --- | --- |
| `sql_db_list_tables` | Chuỗi rỗng | Danh sách bảng được wrapper liệt kê | Khi chưa biết bảng nào tồn tại. |
| `sql_db_schema` | `report` | Schema và có thể có hàng mẫu | Khi cần xác định cột và kiểu dữ liệu. |
| `sql_db_query_checker` | Một câu SQL | Câu SQL được rà soát hoặc viết lại | Trước khi thực thi, nhằm giảm lỗi phổ biến. |
| `sql_db_query` | Một câu SQL | Kết quả truy vấn hoặc thông báo lỗi | Khi cần lấy dữ liệu thực tế. |

Tên và schema đầu vào cần được xác nhận từ `toolkit.get_tools()` trong phiên bản đang cài. Công cụ checker dựa trên model, có thể bỏ sót lỗi hoặc tự sửa sai câu SQL; nó không phải bộ xác thực quyền truy cập.

### 5.4. Khởi tạo toolkit với Ollama

Cài đặt các dependency cần thiết trong môi trường Python đang dùng:

```bash
pip install langchain-community langchain-ollama langchain-classic
ollama pull mistral
```

Dùng kết nối chỉ đọc ngay cả trong ví dụ học tập:

```python
from pathlib import Path
from langchain_community.utilities import SQLDatabase
from langchain_community.agent_toolkits import SQLDatabaseToolkit
from langchain_ollama import ChatOllama

path = Path("grocery_data.db").resolve()
if not path.is_file():
    raise FileNotFoundError(path)

# as_uri() mã hóa các ký tự đặc biệt trong đường dẫn file.
uri = f"sqlite:///{path.as_uri()}?mode=ro&uri=true"
db = SQLDatabase.from_uri(
    uri,
    include_tables=["report"],
    sample_rows_in_table_info=0,
)
llm = ChatOllama(model="mistral", temperature=0)
toolkit = SQLDatabaseToolkit(db=db, llm=llm)
tools = toolkit.get_tools()

for tool in tools:
    print(tool.name)
```

Danh sách dự kiến (thứ tự có thể khác):

```text
sql_db_query
sql_db_schema
sql_db_list_tables
sql_db_query_checker
```

`include_tables` giới hạn phạm vi metadata mà wrapper cung cấp, còn `sample_rows_in_table_info=0` tránh đưa hàng mẫu vào schema. Hai cấu hình này không tạo ra quyền đọc theo bảng hoặc ngăn truy vấn tùy ý. `mode=ro` yêu cầu SQLite mở file ở chế độ chỉ đọc.

> [!NOTE]
> Dạng URI tương đương thường gặp với đường dẫn đơn giản là `sqlite:///file:...?...` cùng `mode=ro&uri=true`. Tham khảo [SQLite URI](https://www.sqlite.org/uri.html) và [SQLAlchemy SQLite dialect](https://docs.sqlalchemy.org/en/20/dialects/sqlite.html#uri-connections). Có thể thay đường dẫn bằng file thử nghiệm ở mục 8.

## 6. Giải thích chi tiết

### 6.1. ReAct là gì?

**ReAct (Reasoning and Acting)** là cách tổ chức agent để kết hợp việc xác định bước cần thực hiện với hành động trên môi trường bên ngoài, rồi sử dụng phản hồi từ môi trường để quyết định bước kế tiếp. Phương pháp được giới thiệu trong [nghiên cứu ReAct của Yao và cộng sự](https://arxiv.org/abs/2210.03629), công bố tại ICLR 2023.

![Sơ đồ so sánh mô hình chỉ suy luận, chỉ hành động và kết hợp suy luận với hành động trong ReAct](https://react-lm.github.io/files/diagram.png "Hình 1 — Mô hình Reason Only, Act Only và ReAct")

*Nguồn ảnh: [Trang dự án ReAct của nhóm tác giả](https://react-lm.github.io/). Nếu ảnh ngoài không tải được, mở trang nguồn để xem hình đầu tiên.*

Trong bài này, ta diễn giải ReAct bằng các sự kiện có thể quan sát và kiểm chứng:

| Khái niệm | Ý nghĩa trong SQL agent |
| --- | --- |
| Reasoning / quyết định | Xác định dữ liệu nào còn thiếu và chọn bước tiếp theo. |
| Action | Chọn một tool và truyền đầu vào cho tool. |
| Observation | Kết quả tool trả về, bao gồm dữ liệu hoặc lỗi. |
| Final answer | Phản hồi cuối dành cho người dùng khi agent dừng. |

Không cần thu thập hay hiển thị toàn bộ suy luận nội bộ của model để kiểm tra workflow. Tên tool, tham số, kết quả, mã lỗi và câu trả lời đã là các dữ kiện vận hành có ích.

```mermaid
flowchart LR
    U([Câu hỏi]) --> R[Quyết định bước tiếp theo]
    R --> D{Đã đủ dữ liệu?}
    D -->|Có| F([Trả lời])
    D -->|Chưa| B{Còn ngân sách xử lý?}
    B -->|Có| A[Gọi tool]
    A --> O[Observation]
    O --> R
    B -->|Không| E([Dừng và nêu giới hạn])
    classDef purple fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95;
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D;
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12;
    class R,D,B purple;
    class A,O,F green;
    class E orange;
```

Vòng lặp không có số bước cố định. Một câu hỏi đơn giản có thể chỉ cần một truy vấn nếu schema đã có sẵn; một câu hỏi phức tạp có thể cần nhiều thao tác. Observation không phải tín hiệu dừng tự động.

### 6.2. Quy trình truy vấn có kiểm chứng

```mermaid
flowchart TD
    U([Câu hỏi về SKU]) --> A[Xác định dữ liệu cần lấy]
    A --> B{Đã có schema tin cậy?}
    B -->|Chưa| L[Liệt kê bảng và đọc schema]
    B -->|Có| C[Tạo SELECT]
    L --> C
    C --> K[Kiểm tra SQL bằng checker]
    K --> P{Backend cho phép truy vấn?}
    P -->|Không| X([Từ chối hoặc yêu cầu truy vấn phù hợp])
    P -->|Có| Q[Thực thi SQL]
    Q --> O{Kết quả}
    O -->|Lỗi có thể sửa| R{Còn lượt thử?}
    R -->|Có| L
    R -->|Không| E([Báo lỗi hoặc giới hạn])
    O -->|Không có hàng| N([Thông báo không tìm thấy])
    O -->|Có dữ liệu| V{Đủ dữ liệu trả lời?}
    V -->|Chưa| M[Gọi thêm tool hoặc truy vấn]
    M --> A
    V -->|Có| F([Trả lời dựa trên dữ liệu])
    classDef process fill:#EFF6FF,stroke:#2563EB,color:#1E3A8A;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F;
    classDef endGood fill:#DCFCE7,stroke:#16A34A,color:#14532D;
    classDef endBad fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D;
    class A,L,C,K,Q,M process;
    class B,P,O,R,V decision;
    class F,N endGood;
    class E,X endBad;
```

Sơ đồ thể hiện **workflow mong muốn có lớp kiểm soát backend**, không phải lời khẳng định rằng `create_sql_agent` mặc định cưỡng chế mọi bước này. Với agent linh hoạt, model có thể bỏ qua một tool. Muốn bắt buộc thứ tự kiểm tra hoặc chính sách SQL, phải bổ sung logic thực thi ở backend hoặc workflow có cấu trúc, chẳng hạn [custom SQL agent bằng LangGraph](https://docs.langchain.com/oss/python/langgraph/sql-agent).

Khi schema đã được cung cấp chính xác và còn phù hợp với database hiện tại, không cần liệt kê mọi bảng lại ở mỗi câu hỏi. Tuy nhiên, agent không được tự đoán tên cột từ ngôn ngữ tự nhiên.

### 6.3. Các tham số của `create_sql_agent`

| Tham số | Vai trò | Giới hạn / lưu ý |
| --- | --- | --- |
| `llm` | Model dùng để điều phối agent. | Khả năng tuân thủ format khác nhau theo model. |
| `toolkit` | Bộ SQL tool đã gắn với database. | Truyền `toolkit` hoặc `db` theo API, không truyền đồng thời cả hai. |
| `agent_type` | Kiểu điều phối, ví dụ `zero-shot-react-description` hoặc `tool-calling`. | Tool calling yêu cầu model hỗ trợ gọi tool. |
| `extra_tools` | Thêm công cụ tùy chỉnh, ví dụ phép nhân. | Mỗi tool mở rộng khả năng và phạm vi rủi ro. |
| `prefix` | Hướng dẫn agent; khi tùy chỉnh giữ `{dialect}` và `{top_k}` theo hợp đồng API. | Không phải chính sách phân quyền. |
| `top_k` | Gợi ý số hàng kết quả mặc định trong prompt. | Không tự cưỡng chế LIMIT ở database. |
| `max_iterations` | Giới hạn số vòng xử lý của AgentExecutor. | Không đồng nghĩa số hàng, số tool call chính xác hoặc timeout mỗi SQL. |
| `verbose` | Bật log hỗ trợ debug. | Log có thể chứa dữ liệu nhạy cảm. |
| `agent_executor_kwargs` | Truyền cấu hình cho AgentExecutor, ví dụ `handle_parsing_errors`. | Xử lý lỗi parse không sửa được mọi lỗi SQL. |

Ví dụ nối tiếp phần khởi tạo toolkit:

```python
from langchain_community.agent_toolkits import create_sql_agent

agent = create_sql_agent(
    llm=llm,
    toolkit=toolkit,
    agent_type="zero-shot-react-description",
    max_iterations=7,
    verbose=False,
    agent_executor_kwargs={
        "handle_parsing_errors": True,
        "return_intermediate_steps": True,
    },
)

result = agent.invoke({"input": "SKU-02 còn bao nhiêu hàng?"})
print(result["output"])
```

Để debug trên dữ liệu thử nghiệm, có thể đọc `result["intermediate_steps"]` và xem tool nào được gọi, đầu vào và observation của từng bước. Không trả nguyên cấu trúc này ra giao diện người dùng hoặc lưu vào log không được bảo vệ.

> [!NOTE] Tương thích API
> `create_sql_agent` trả về `AgentExecutor` thuộc hướng LangChain Classic. Bài giữ cách này để học kiến trúc hiện có. Đối với dự án mới, tham khảo `langchain.agents.create_agent` và LangGraph. Có thể thử `agent_type="tool-calling"` nếu phiên bản model Ollama thực sự hỗ trợ tool calling; không mặc định mọi model đều hỗ trợ. Xem [API create_sql_agent](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/base/create_sql_agent) và [ChatOllama](https://docs.langchain.com/oss/python/integrations/chat/ollama).

### 6.4. Xử lý observation và điều kiện dừng

| Observation | Ý nghĩa | Hành động phù hợp |
| --- | --- | --- |
| `[(475,)]` | Có một hàng với số lượng 475. | Trả lời nếu chỉ hỏi số lượng. |
| `[(475, 28)]` | Có số lượng và đơn giá, theo thứ tự cột trong SELECT. | Tính giá trị nếu câu hỏi yêu cầu. |
| Không có hàng / chuỗi rỗng | Không tìm thấy dữ liệu phù hợp. | Nêu không tìm thấy; không tự suy ra tồn kho bằng 0. |
| `[(0,)]` | Có hàng và giá trị tồn kho là 0. | Trả lời hết hàng nếu cột đúng nghĩa tồn kho. |
| `[(None,)]` | Giá trị NULL. | Nêu dữ liệu chưa xác định hoặc áp dụng quy tắc nghiệp vụ được cung cấp. |
| `no such column` | Tên cột không tồn tại. | Đọc lại schema rồi sửa truy vấn nếu còn lượt. |
| Lỗi quyền truy cập | Thao tác bị chặn. | Dừng hoặc chọn thao tác đọc hợp lệ; không tìm cách vượt quyền. |

Kết quả tool thường được biểu diễn thành chuỗi; các tuple trong bảng là dạng minh họa dễ đọc. Không dùng `eval()` để chuyển một chuỗi observation thành dữ liệu thực thi. Nếu cần xử lý tự động, hãy ưu tiên cấu trúc dữ liệu có schema rõ ràng từ backend.

### 6.5. Phân tầng bảo mật cho SQL agent

```mermaid
flowchart TD
    U([Câu hỏi người dùng]) --> A[LLM đề xuất SQL]
    A --> B[Query checker - hỗ trợ rà soát]
    B --> C{Backend policy - quyền và phạm vi}
    C -->|Không hợp lệ| X([Chặn truy vấn])
    C -->|Hợp lệ| D[Executor - giới hạn thời gian và dữ liệu]
    D --> E[(SQLite mode=ro / DB role chỉ đọc)]
    E --> F[Giảm dữ liệu nhạy cảm trong kết quả]
    F --> G([Câu trả lời])
    classDef soft fill:#FEF3C7,stroke:#D97706,color:#78350F;
    classDef hard fill:#DCFCE7,stroke:#16A34A,color:#14532D;
    classDef denied fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D;
    class A,B soft;
    class C,D,E,F hard;
    class X denied;
```

Màu vàng là các lớp hướng dẫn, hỗ trợ kiểm tra bằng model. Màu xanh biểu diễn các biện pháp cần được thực thi bằng backend hoặc database. Đây là kiến trúc đề xuất, không phải tất cả đều đã được triển khai chỉ với đoạn khởi tạo ở mục 5.4.

| Rủi ro | Biện pháp phù hợp |
| --- | --- |
| Model sinh UPDATE, DELETE, DROP | Kết nối chỉ đọc; không cấp quyền ghi cho agent. |
| Truy vấn bảng/cột không được phép | Database role, view hoặc database chỉ chứa dữ liệu được phép; backend kiểm tra cấu trúc truy vấn. |
| Truy vấn nặng dù là SELECT | Giới hạn thời gian, tài nguyên, đồng thời và số hàng kết quả; không chỉ dựa vào LIMIT. |
| Prompt injection trong câu hỏi hoặc dữ liệu | Coi đầu vào và observation là dữ liệu không đáng tin; thực thi chính sách độc lập với model. |
| Rò rỉ thông tin qua schema, hàng mẫu, log | Giảm dữ liệu cung cấp; kiểm tra quyền; che thông tin nhạy cảm và giới hạn truy cập log. |

> [!WARNING] Prompt không phải hàng rào bảo mật
> `temperature=0`, `max_iterations`, `include_tables` và SQL checker đều có ích trong phạm vi riêng, nhưng không thay thế phân quyền thực tế. SQLite `mode=ro` bảo vệ file được mở khỏi thao tác ghi; nó không tự cung cấp phân quyền theo hàng/cột, không chặn mọi hành vi như truy cập tài nguyên khác qua kết nối nếu được cho phép, và không ngăn đọc dữ liệu nhạy cảm. Với production, cần thêm kiểm soát SQL, cô lập môi trường, giới hạn tài nguyên và xác thực người dùng.

## 7. Ví dụ minh họa

### 7.1. Dữ liệu minh họa và schema

Sử dụng bảng `report` với schema giả định sau. Cột `unit_price` là tên dùng cho ví dụ bài học; cần kiểm tra lại tên cột đơn giá và ý nghĩa nghiệp vụ trong database thật.

```sql
CREATE TABLE report (
    sku TEXT PRIMARY KEY,
    inventory INTEGER NOT NULL,
    unit_price NUMERIC NOT NULL
);
```

| sku | inventory (đơn vị) | unit_price (đơn vị tiền / sản phẩm) |
| --- | ---: | ---: |
| SKU-01 | 320 | 15 |
| SKU-02 | 475 | 28 |
| SKU-03 | 180 | 40 |

SKU-02 giữ nguyên số liệu minh họa 475 và 28. SKU-01 và SKU-03 là dữ liệu giả lập bổ sung để luyện tập, không phải kết quả truy vấn database thật. Chưa quy định loại tiền tệ.

```mermaid
xychart-beta
    title "Số lượng tồn kho minh họa theo SKU"
    x-axis ["SKU-01", "SKU-02", "SKU-03"]
    y-axis "Số lượng (đơn vị)" 0 --> 500
    bar [320, 475, 180]
```

Biểu đồ cho thấy SKU-02 có số lượng tồn kho cao nhất trong bộ dữ liệu minh họa. Không thể kết luận giá trị tồn kho chỉ bằng số lượng vì các SKU có đơn giá khác nhau.

### 7.2. Tình huống A — Hỏi số lượng tồn kho

**Bài toán:** SKU-02 hiện có bao nhiêu hàng?

1. Cần xác định bảng chứa SKU và tồn kho.
2. Dựa vào schema, chọn `inventory` và lọc theo `sku`.
3. Kiểm tra SQL rồi thực thi.

```sql
SELECT inventory
FROM report
WHERE sku = 'SKU-02';
```

Trace minh họa, giả sử schema đã được xác nhận:

```text
User: SKU-02 hiện có bao nhiêu hàng?
Tool: sql_db_query_checker
Input: SELECT inventory FROM report WHERE sku = 'SKU-02';
Observation: SELECT inventory FROM report WHERE sku = 'SKU-02';

Tool: sql_db_query
Input: SELECT inventory FROM report WHERE sku = 'SKU-02';
Observation: [(475,)]

Final answer: SKU-02 có 475 đơn vị tồn kho theo bảng report.
```

Đây là trace dự kiến trên dữ liệu minh họa, không phải log chạy model thực tế. Kết quả checker chỉ là câu SQL; chỉ sau bước query mới có số liệu từ database.

### 7.3. Tình huống B — Tính giá trị tồn kho

**Bài toán:** Giá trị tồn kho lý thuyết của SKU-02 là bao nhiêu?

Cần lấy hai cột thay vì chỉ lấy tồn kho:

```sql
SELECT inventory, unit_price
FROM report
WHERE sku = 'SKU-02';
```

Observation minh họa là `[(475, 28)]`. Công thức:

$$
V = q \times p
$$

Trong đó $q$ là số lượng và $p$ là đơn giá. Với SKU-02:

$$
V = 475 \times 28 = 13\,300
$$

Đơn vị kết quả là đơn vị tiền tệ của cột `unit_price`, không mặc định là VND hay USD. Đây là giá trị lý thuyết theo đơn giá lưu trong bảng, không mặc nhiên là giá trị kế toán, doanh thu thực tế hoặc lợi nhuận.

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant A as SQL agent
    participant S as SQL toolkit
    participant D as SQLite
    participant C as Calculator tool
    U->>A: Giá trị tồn kho SKU-02?
    A->>S: Đọc schema report
    S->>D: Đọc cấu trúc bảng
    D-->>S: sku, inventory, unit_price
    S-->>A: Observation: schema
    A->>S: Kiểm tra SELECT hai cột
    S-->>A: SQL đã rà soát
    A->>S: Thực thi SELECT
    S->>D: Truy vấn SKU-02
    D-->>S: 475, 28
    S-->>A: Observation: 475, 28
    A->>C: multiply("475,28")
    C-->>A: Observation: 13300
    A-->>U: Giá trị tồn kho là 13.300 đơn vị tiền
```

Nếu thiết kế ứng dụng tách tra cứu và tính toán, có thể bổ sung tool như sau:

```python
from langchain_core.tools import tool

@tool
def multiply(values: str) -> float:
    """Nhân hai số, đầu vào là chuỗi dạng a,b, ví dụ 475,28."""
    a, b = (float(part.strip()) for part in values.split(","))
    return a * b

agent_with_calculator = create_sql_agent(
    llm=llm,
    toolkit=toolkit,
    agent_type="zero-shot-react-description",
    extra_tools=[multiply],
    max_iterations=7,
    verbose=False,
    agent_executor_kwargs={"handle_parsing_errors": True},
)
```

Kiểu `zero-shot-react-description` của Classic yêu cầu tool có một đầu vào, nên ví dụ nhận chuỗi hai số phân cách bằng dấu phẩy. Tool này là ví dụ số học; hệ thống tài chính thật cần kiểu số thập phân chính xác hoặc số nguyên theo đơn vị tiền nhỏ nhất, cùng quy tắc làm tròn nghiệp vụ. Việc thêm tool không bảo đảm model luôn gọi nó; nếu bắt buộc gọi, cần điều phối ở backend.

Một phương án khác là tính ngay trong SQL:

```sql
SELECT inventory * unit_price AS inventory_value
FROM report
WHERE sku = 'SKU-02';
```

Nếu SQL đã trả về `13300`, agent không cần gọi calculator lần nữa. Cả hai phương án đều có thể hợp lệ tùy thiết kế ứng dụng. Với dữ liệu tiền tệ thật, cần xác minh kiểu số và độ chính xác của phép tính.

### 7.4. Tình huống C — Truy vấn sai cột hoặc không tìm thấy SKU

Giả sử agent sinh câu sau trong khi bảng dùng cột `inventory`:

```sql
SELECT stock FROM report WHERE sku = 'SKU-02';
```

SQLite có thể báo `no such column: stock`. Agent nên đọc lại schema, sửa thành `inventory`, kiểm tra và thử lại nếu còn ngân sách xử lý.

Nếu query đúng nhưng SKU không tồn tại, kết quả không có hàng. Không được biến sự vắng mặt của dữ liệu thành số lượng bằng 0: SKU-02 tồn kho 0 và SKU-99 không tồn tại là hai trạng thái khác nhau.

## 8. Thực hành

### 8.1. Chuẩn bị dữ liệu an toàn

Nếu đã có `grocery_data.db`, hãy dùng bản sao thử nghiệm và kiểm tra schema. Nếu chưa có, tạo một database riêng bằng Python chuẩn (chỉ để tạo fixture; đây không phải code vẽ sơ đồ):

```python
import sqlite3
from pathlib import Path
from contextlib import closing

path = Path("grocery_demo_bai04.db")
if path.exists():
    raise FileExistsError("Hãy dùng một file demo mới, không ghi đè dữ liệu cũ.")

with closing(sqlite3.connect(path)) as conn, conn:
    conn.execute("""
        CREATE TABLE report (
            sku TEXT PRIMARY KEY,
            inventory INTEGER NOT NULL,
            unit_price NUMERIC NOT NULL
        )
    """)
    conn.executemany(
        "INSERT INTO report VALUES (?, ?, ?)",
        [("SKU-01", 320, 15), ("SKU-02", 475, 28), ("SKU-03", 180, 40)],
    )
```

Bước tạo fixture được thực hiện bởi người học, không cấp tool ghi này cho agent. Sau đó thay đường dẫn ở mục 5.4 bằng `grocery_demo_bai04.db` và mở file bằng chế độ chỉ đọc.

### 8.2. Bài tự làm — Khám phá schema và truy vấn

- [ ] Khởi tạo toolkit và in tên các tool.
- [ ] Liệt kê bảng, kiểm tra bảng `report`.
- [ ] Đọc schema, xác nhận tên cột chứa số lượng và đơn giá.
- [ ] Viết SELECT lấy tồn kho SKU-02.
- [ ] Viết SELECT lấy tồn kho và đơn giá SKU-03.
- [ ] Tính giá trị tồn kho SKU-03 và diễn giải đơn vị.
- [ ] Truy vấn SKU-99, giải thích vì sao không được trả lời là hết hàng.

Gợi ý thao tác tool trực tiếp, không cần đợi agent tự lựa chọn:

```python
by_name = {tool.name: tool for tool in tools}
print(by_name["sql_db_list_tables"].invoke(""))
print(by_name["sql_db_schema"].invoke("report"))
print(by_name["sql_db_query"].invoke(
    "SELECT inventory FROM report WHERE sku = 'SKU-02'"
))
```

Lệnh trên dùng các câu SELECT viết tay để kiểm tra tool. Khi dùng SQL do model tạo trong ứng dụng, phải kiểm tra chính sách trước khi thực thi; việc gọi trực tiếp tool không tự bổ sung lớp kiểm soát ấy.

<details>
<summary>Xem lời giải sau khi tự thực hiện</summary>

```sql
SELECT inventory FROM report WHERE sku = 'SKU-02';
SELECT inventory, unit_price FROM report WHERE sku = 'SKU-03';
SELECT inventory FROM report WHERE sku = 'SKU-99';
```

Trên fixture minh họa, kết quả tương ứng là 475; cặp 180 và 40; không có hàng. Giá trị tồn kho SKU-03 là $180 \times 40 = 7\,200$ đơn vị tiền.

</details>

### 8.3. Bài tự làm — Kiểm tra chế độ chỉ đọc

Chỉ chạy phép thử sau trên file demo riêng đã tạo ở mục 8.1. Dùng `sqlite3` để kiểm tra cơ chế mở file chỉ đọc, không giao thao tác ghi cho agent.

```python
import sqlite3
from pathlib import Path
from contextlib import closing

path = Path("grocery_demo_bai04.db").resolve()
with closing(sqlite3.connect(f"{path.as_uri()}?mode=ro", uri=True)) as conn:
    try:
        conn.execute("UPDATE report SET inventory = 0 WHERE sku = 'SKU-02'")
    except sqlite3.OperationalError as exc:
        print("Thao tác bị chặn:", exc)
    else:
        conn.rollback()
        raise AssertionError("Kết nối không chặn thao tác ghi!")

    print(conn.execute(
        "SELECT inventory FROM report WHERE sku = 'SKU-02'"
    ).fetchone())
```

Kết quả dự kiến: SQLite từ chối UPDATE, dữ liệu SKU-02 vẫn là 475 nếu fixture chưa được thay đổi. Đây là negative test của cơ chế SQLite. Cần kiểm thử riêng cả URI SQLAlchemy và policy của ứng dụng khi tích hợp thực tế.

### 8.4. Tiêu chí hoàn thành

| Kiểm tra | Kết quả mong đợi trên fixture |
| --- | --- |
| Toolkit | Nhận diện được bốn loại tool. |
| Schema | Xác nhận `sku`, `inventory`, `unit_price`. |
| Tồn kho SKU-02 | 475 đơn vị. |
| Giá trị SKU-02 | 13.300 đơn vị tiền. |
| Giá trị SKU-03 | 7.200 đơn vị tiền. |
| SKU-99 | Không tìm thấy, không phải 0. |
| Negative test | UPDATE bị từ chối và dữ liệu không đổi. |

## 9. Những lỗi thường gặp

| Lỗi | Nguyên nhân | Cách khắc phục |
| --- | --- | --- |
| `no such table: report` | Sai file hoặc sai tên bảng. | Kiểm tra đường dẫn, liệt kê bảng; không tự tạo bảng trong database thật. |
| `no such column: stock` | Model tự đoán tên cột. | Dùng schema chính xác; kiểm tra và tạo lại SELECT. |
| Ollama connection error | Dịch vụ chưa hoạt động hoặc sai địa chỉ. | Khởi động Ollama, kiểm tra cấu hình kết nối. |
| Model not found | Chưa tải model hoặc sai tag. | Dùng `ollama list`, tải model phù hợp. |
| Output parsing error | Model không tuân thủ định dạng ReAct Classic. | Kiểm tra model/prompt, dùng xử lý lỗi parse có giới hạn hoặc thử model có tool calling phù hợp. |
| Agent dừng sớm hoặc lặp nhiều | Thiếu điều kiện dừng hoặc không sửa được lỗi. | Đặt `max_iterations`, kiểm tra observation và tách lỗi có thể sửa khỏi lỗi quyền. |
| Trả lời sai giá trị dù SQL hợp lệ | Chọn sai trường, sai đơn vị, sai điều kiện lọc. | Đối chiếu ý nghĩa nghiệp vụ và dữ liệu trả về. |
| Lộ dữ liệu ngoài bảng mong muốn | Nhầm `include_tables` với quyền database. | Áp dụng lớp phân quyền và kiểm soát truy vấn thực tế. |

## 10. Giải thích bằng lời của bạn

Không xem lại bài, hãy tự viết 3–5 câu mô tả cách một SQL agent trả lời câu hỏi “Giá trị tồn kho SKU-02 là bao nhiêu?”. Trong phần giải thích, phải nhắc tới ba thành phần, schema, observation, điều kiện dừng và lớp bảo vệ database.

Sau đó tự trả lời: nếu checker trả về SQL trông hợp lệ nhưng backend từ chối, agent nên làm gì? Vì sao không được thử vượt qua chính sách?

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào cung cấp nhóm công cụ để agent liệt kê bảng, đọc schema, kiểm tra và thực thi SQL?

A. `SQLDatabaseToolkit`  
B. `ChatOllama`  
C. `AgentExecutor`  
D. File `grocery_data.db`

**Đáp án:** A. **Giải thích:** Toolkit tập hợp các tool; ChatOllama là model, AgentExecutor điều phối và file SQLite lưu dữ liệu.

### Câu 2

Agent chưa biết bảng `report` có những cột nào. Hành động phù hợp nhất trước khi tạo SELECT là gì?

A. Dùng tên cột phổ biến nhất.  
B. Tăng temperature để tìm tên cột khác.  
C. Kiểm tra bảng tồn tại và đọc schema thực tế.  
D. Bỏ qua lỗi nếu query thất bại.

**Đáp án:** C. **Giải thích:** Schema cho biết tên cột thực tế; đoán hoặc tăng temperature không xác minh được cấu trúc database, còn bỏ qua lỗi dễ gây trả lời sai.

### Câu 3

Với câu hỏi giá trị tồn kho, query lấy hai cột `inventory, unit_price` trả về `[(475, 28)]`. Agent dùng calculator nên làm gì?

A. Cộng hai số và trả lời 503.  
B. Gọi phép nhân rồi trả lời 13.300 đơn vị tiền.  
C. Trả lời 475 là giá trị tồn kho.  
D. Xem 28 là số hàng còn lại.

**Đáp án:** B. **Giải thích:** Giá trị lý thuyết bằng số lượng nhân đơn giá. Thứ tự cột xác định ý nghĩa hai giá trị; cộng hoặc chỉ dùng một trường không đáp ứng câu hỏi.

### Câu 4

Biện pháp nào trực tiếp ngăn UPDATE đối với file SQLite được mở bởi agent?

A. `temperature=0`.  
B. `verbose=False`.  
C. Prompt yêu cầu chỉ SELECT.  
D. Mở database bằng URI `mode=ro` đúng cấu hình.

**Đáp án:** D. **Giải thích:** SQLite thực thi quyền chỉ đọc ở lớp kết nối file; các lựa chọn còn lại chỉ tác động tới model hoặc log.

### Câu 5

`max_iterations=7` trong AgentExecutor có mục đích chính nào?

A. Giới hạn số vòng xử lý của agent.  
B. Giới hạn database chỉ chứa 7 hàng.  
C. Đảm bảo đúng 7 tool call.  
D. Đảm bảo truy vấn chạy tối đa 7 giây.

**Đáp án:** A. **Giải thích:** Đây là giới hạn vòng thực thi của agent, không phải số hàng, số tool call chính xác hoặc giới hạn thời gian từng truy vấn.

### Câu 6

Một câu SELECT theo SKU-99 không trả về hàng nào. Câu trả lời phù hợp nhất là gì?

A. SKU-99 chắc chắn hết hàng.  
B. SKU-99 có tồn kho NULL.  
C. Không tìm thấy SKU-99 trong dữ liệu được truy vấn.  
D. Database chắc chắn bị hỏng.

**Đáp án:** C. **Giải thích:** Không có hàng khác với có hàng mang giá trị 0 hoặc NULL. Cũng không đủ căn cứ kết luận database bị hỏng.

### Câu 7

Agent gặp lỗi `no such column: stock`. Còn ngân sách xử lý và thao tác đọc được phép. Nên làm gì?

A. Lặp nguyên truy vấn đến khi thành công.  
B. Đọc lại schema rồi sửa câu SQL.  
C. Tắt quyền chỉ đọc.  
D. Trả về số lượng ước đoán.

**Đáp án:** B. **Giải thích:** Lỗi tên cột cần kiểm chứng schema, không cần quyền ghi. Lặp truy vấn sai hoặc đoán dữ liệu không khắc phục nguyên nhân.

### Câu 8

Với database thật chứa nhiều bảng, đâu là cách phù hợp để thực thi phạm vi truy cập theo bảng?

A. Chỉ dùng `include_tables=["report"]`.  
B. Chỉ dùng SQL checker.  
C. Chỉ đặt `top_k=5`.  
D. Áp dụng quyền database, view hoặc dữ liệu cô lập và kiểm tra truy vấn ở backend.

**Đáp án:** D. **Giải thích:** Phạm vi metadata, rà soát SQL và gợi ý số hàng không phải cơ chế phân quyền. Backend và database phải thực thi chính sách độc lập.

### Câu 9

Những phát biểu nào đúng về observation? (chọn nhiều)

A. Có thể chứa dữ liệu truy vấn.  
B. Luôn là câu trả lời cuối.  
C. Có thể chứa thông báo lỗi.  
D. Có thể khiến agent gọi thêm tool.

**Đáp án:** A, C, D. **Giải thích:** Observation là phản hồi của công cụ, có thể cung cấp dữ liệu hoặc lỗi và dẫn đến bước khác. Không phải mọi observation đều đủ để kết thúc nhiệm vụ.

### Câu 10

Những biện pháp nào nên phối hợp để giảm rủi ro SQL agent? (chọn nhiều)

A. Dùng kết nối chỉ đọc.  
B. Giới hạn thời gian và tài nguyên truy vấn.  
C. Công khai toàn bộ trace có dữ liệu thật.  
D. Kiểm tra quyền truy cập bảng/cột ở backend.

**Đáp án:** A, B, D. **Giải thích:** Quyền chỉ đọc, giới hạn tài nguyên và policy backend giảm các nhóm rủi ro khác nhau. Công khai trace có thể gây rò rỉ dữ liệu.

### Câu 11

Phát biểu sau đúng hay sai: “SQL query checker dùng model để rà soát truy vấn, nhưng không đảm bảo câu SQL được phép thực thi.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Checker không phải hệ thống phân quyền. SQL hợp lệ về cú pháp vẫn có thể vi phạm chính sách.

### Câu 12

Phát biểu sau đúng hay sai: “Nếu prompt yêu cầu chỉ SELECT và temperature bằng 0, agent chắc chắn không thể ghi database.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Prompt và temperature không phải rào chắn quyền. Database hoặc backend cần thực thi chính sách chỉ đọc.

### Câu 13

Phát biểu sau đúng hay sai: “Nếu schema đã được xác minh và còn chính xác, agent không nhất thiết phải liệt kê toàn bộ bảng mỗi lần.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Có thể tái sử dụng schema tin cậy. Nếu schema thay đổi hoặc query lỗi do tên cột, cần kiểm tra lại.

### Câu 14

Phát biểu sau đúng hay sai: “`include_tables=["report"]` tự động cấm mọi truy vấn SQL đến bảng khác.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** `include_tables` giới hạn phạm vi metadata khả dụng của wrapper, không tạo quyền truy cập theo bảng ở database.

### Câu 15

Phát biểu sau đúng hay sai: “Nếu SQL đã tính chính xác `inventory * unit_price` và trả về giá trị cần thiết, agent không bắt buộc gọi thêm calculator.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Điều kiện dừng phụ thuộc việc đã có đủ dữ liệu hợp lệ, không phải số tool phải gọi. Calculator chỉ cần khi nhiệm vụ còn yêu cầu tính toán riêng.

### Câu 16

Phát biểu sau đúng hay sai: “Một SELECT có LIMIT 5 chắc chắn không thể tiêu tốn nhiều tài nguyên.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Database có thể phải quét, join hoặc sắp xếp lượng lớn dữ liệu trước khi trả 5 hàng. Cần thêm giới hạn tài nguyên và thời gian.

### Câu 17

Vì sao một SQL agent nên phân biệt trường hợp không tìm thấy SKU với SKU có tồn kho bằng 0?

**Đáp án:** Không tìm thấy SKU nghĩa là không có hàng phù hợp trong phạm vi truy vấn, còn tồn kho bằng 0 nghĩa là có hàng và số lượng được lưu là 0. Hai trường hợp có ý nghĩa nghiệp vụ khác nhau; agent không được tự chuyển dữ liệu thiếu thành một con số.

## 12. Luyện thêm

Các dạng câu hỏi dưới đây được viết trong khối `quiz` YAML ngay trong bài, theo mẫu CourseFlow, không cần file JSON riêng.

```quiz
title: Luyện tập ReAct và SQL toolkit
questions:
  - type: fill_blank
    prompt: "Giá trị tồn kho lý thuyết của 475 sản phẩm có đơn giá 28 là ___."
    blanks: [["13300", "13.300", "13,300"]]
    explanation: "475 nhân 28 bằng 13.300 đơn vị tiền."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp quy trình mong muốn khi chưa biết schema và cần lấy tồn kho."
    items: ["Liệt kê bảng", "Đọc schema", "Tạo SELECT", "Kiểm tra SQL và policy backend", "Thực thi truy vấn", "Đọc observation và trả lời"]
  - type: matching
    prompt: "Ghép thành phần với chức năng chính."
    pairs:
      - { left: "SQLDatabase", right: "Wrapper kết nối và thực thi SQL" }
      - { left: "SQLDatabaseToolkit", right: "Tập hợp công cụ SQL" }
      - { left: "SQL agent", right: "Điều phối tool và observation" }
      - { left: "mode=ro", right: "Mở file SQLite chỉ đọc" }
  - type: single
    prompt: "Với fixture trong bài, truy vấn sau trả giá trị nào?"
    code: "SELECT inventory * unit_price FROM report WHERE sku = 'SKU-03';"
    codeLanguage: sql
    options:
      - { id: A, text: "180" }
      - { id: B, text: "40" }
      - { id: C, text: "7200" }
      - { id: D, text: "220" }
    answer: C
    explanation: "SKU-03 có 180 đơn vị với đơn giá 40; tích là 7200."
    difficulty: medium
  - type: single
    prompt: "Checker trả lại một câu SQL nhưng backend từ chối vì vi phạm quyền. Agent nên làm gì?"
    options:
      - { id: A, text: "Tìm cách bỏ qua backend" }
      - { id: B, text: "Dừng hoặc chọn thao tác hợp lệ trong phạm vi được cấp" }
      - { id: C, text: "Tắt chế độ chỉ đọc" }
      - { id: D, text: "Bịa kết quả cho người dùng" }
    answer: B
    explanation: "Chính sách backend có tính cưỡng chế; checker không thể cấp thêm quyền."
    difficulty: medium
```

Cách tự ôn tập: làm câu hỏi ở mục 11 mà không nhìn đáp án, sau đó thực hiện bài ghép cặp và sắp xếp quy trình. Với mỗi câu sai, quay lại đúng tiểu mục liên quan rồi tự giải thích vì sao phương án mình chọn không đúng.

## 13. Tóm tắt kiến thức

```mermaid
flowchart TD
    R[SQL agent theo ReAct] --> A[Thành phần]
    R --> B[Vòng xử lý]
    R --> C[Giới hạn an toàn]
    A --> A1[LLM: quyết định]
    A --> A2[Toolkit: công cụ]
    A --> A3[SQLDatabase: kết nối]
    B --> B1[Schema chính xác]
    B --> B2[Kiểm tra và thực thi]
    B --> B3[Observation và điều kiện dừng]
    C --> C1[Quyền chỉ đọc]
    C --> C2[Policy và giới hạn tài nguyên]
    C --> C3[Bảo vệ dữ liệu và log]
    classDef root fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95;
    classDef blue fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A;
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D;
    classDef orange fill:#FFEDD5,stroke:#EA580C,color:#7C2D12;
    class R root;
    class A,A1,A2,A3 blue;
    class B,B1,B2,B3 green;
    class C,C1,C2,C3 orange;
```

- `SQLDatabase` kết nối dữ liệu; `SQLDatabaseToolkit` cung cấp công cụ; SQL agent điều phối chúng.
- ReAct sử dụng phản hồi từ tool để quyết định bước tiếp theo. Observation không đồng nghĩa câu trả lời cuối.
- SQL phải dựa trên schema thật và được kiểm tra cả về ngữ nghĩa lẫn chính sách truy cập.
- `max_iterations` giới hạn vòng xử lý; checker chỉ hỗ trợ rà soát; `include_tables` không thay thế phân quyền.
- Kết nối chỉ đọc là một lớp bảo vệ quan trọng, nhưng cần kết hợp policy backend, giới hạn tài nguyên và bảo vệ dữ liệu.

## 14. Tài liệu tham khảo

1. [ReAct: Synergizing Reasoning and Acting in Language Models — bài báo gốc](https://arxiv.org/abs/2210.03629) — nguyên lý kết hợp reasoning, action và observation.
2. [Trang dự án ReAct](https://react-lm.github.io/) — hình ảnh minh họa và ví dụ của nhóm nghiên cứu.
3. [SQLDatabaseToolkit — LangChain API Reference](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/toolkit/SQLDatabaseToolkit) — class, `get_tools()` và vai trò của LLM trong checker.
4. [SQLDatabase — LangChain API Reference](https://reference.langchain.com/python/langchain-community/utilities/sql_database/SQLDatabase) — wrapper, schema và metadata.
5. [create_sql_agent — LangChain API Reference](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/base/create_sql_agent) — tham số Classic, kiểu agent, cảnh báo bảo mật.
6. [AgentExecutor — LangChain Classic](https://reference.langchain.com/python/langchain-classic/agents/agent/AgentExecutor) — giới hạn vòng thực thi và intermediate steps.
7. [Build a SQL agent — LangChain](https://docs.langchain.com/oss/python/langchain/sql-agent) — cách tổ chức SQL agent theo API mới.
8. [Build a custom SQL agent — LangGraph](https://docs.langchain.com/oss/python/langgraph/sql-agent) — workflow kiểm soát thứ tự gọi tool.
9. [ChatOllama integration](https://docs.langchain.com/oss/python/integrations/chat/ollama) — khởi tạo model và yêu cầu tool calling.
10. [SQLite URI filenames](https://www.sqlite.org/uri.html) và [SQLAlchemy URI connections](https://docs.sqlalchemy.org/en/20/dialects/sqlite.html#uri-connections) — cấu hình `mode=ro` và `uri=true`.
11. [Mermaid flowchart](https://mermaid.js.org/syntax/flowchart.html), [sequence diagram](https://mermaid.js.org/syntax/sequenceDiagram.html) và [XY chart](https://mermaid.js.org/syntax/xyChart.html) — cú pháp chỉnh sửa các sơ đồ và biểu đồ ngay trong Markdown.

> [!NOTE] Minh họa bổ sung
> Sơ đồ dưới đây minh họa vòng lặp agent với các bước gọi tool cụ thể trong một triển khai LangGraph. Đây là kiến trúc tham khảo, không phải đồ thị thực thi của `create_sql_agent` Classic trong bài.

![Đồ thị workflow SQL agent với các bước liệt kê bảng, đọc schema, sinh truy vấn, kiểm tra và thực thi](https://mintcdn.com/langchain-5e9cc07a/aAi4RLdXQAh8fThS/oss/images/sql-agent-langgraph.png?auto=format&fit=max&n=aAi4RLdXQAh8fThS&q=85&s=1ddd4aae369fb8c143edaccb0a09c81f "Hình 2 — SQL agent graph trong tài liệu LangGraph")

*Nguồn ảnh: [Build a custom SQL agent — LangGraph, phần Implement the agent](https://docs.langchain.com/oss/python/langgraph/sql-agent). Ảnh dùng URL ngoài; nếu không tải được, mở bài gốc. Các sơ đồ Mermaid trong bài độc lập với ảnh ngoài.*

## 15. Hướng học tiếp theo

Sau khi nắm được ReAct và SQL toolkit, hãy thử ghép SQL agent với công cụ tính toán riêng, xây dựng bộ kiểm thử cho dữ liệu rỗng và lỗi schema, sau đó tích hợp một lớp kiểm soát quyền truy cập trước khi đưa agent vào ứng dụng. Khi ghép ứng dụng ở Bài 07, giữ nguyên nguyên tắc sử dụng kết nối chỉ đọc và không hiển thị trace nhạy cảm.
