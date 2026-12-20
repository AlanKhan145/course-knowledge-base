---
id: supermarket-agent--bai-07
title: "Bài 07 — Lắp ráp SQL Agent với Ollama và kiểm thử câu hỏi"
description: "Tích hợp ChatOllama, SQLDatabaseToolkit, prompt và custom tool thành SQL Agent; kiểm thử dữ liệu, lỗi parser và quyền chỉ đọc."
order: 7
difficulty: intermediate
language: vi
tags: [python, langchain, ollama, sqlite, sql-agent, react, testing]
objectives:
  - Khởi tạo SQLDatabase và SQLDatabaseToolkit.
  - Tích hợp ChatOllama, prompt và custom tool với create_sql_agent.
  - Gọi agent.invoke và đọc kết quả output.
  - Đối chiếu kết quả agent với SQL và công thức tính độc lập.
  - Phân biệt lỗi dữ liệu, lỗi parser, lỗi model và giới hạn thực thi.
prerequisites:
  - Python cơ bản, câu lệnh SELECT và SQLite.
  - Ollama và model mistral đã được cài đặt.
  - Có database grocery_data.db, prompt.py và custom_tools.py hoặc sử dụng ví dụ thực hành trong bài.
assessment: true
---

# Bài 07 — Lắp ráp SQL Agent với Ollama và kiểm thử câu hỏi

> [!SUMMARY] Từ câu hỏi tự nhiên đến dữ liệu đáng tin cậy
> Kết nối mô hình ngôn ngữ chạy cục bộ với SQLite và công cụ tính toán bằng LangChain. Xây dựng agent có thể truy vấn tồn kho, tính giá trị hàng hóa, xử lý dữ liệu không tồn tại và kiểm thử kết quả dựa trên dữ liệu thực tế.

## 1. Tổng quan

Giả sử một nhân viên siêu thị muốn biết mã hàng `SKU-02` còn bao nhiêu sản phẩm. Thay vì phải mở database và tự viết câu lệnh SQL, nhân viên có thể đặt câu hỏi bằng tiếng Việt. SQL Agent sẽ lựa chọn công cụ thích hợp, truy vấn database và trình bày kết quả.

Tuy nhiên, chỉ kết nối một LLM với database là chưa đủ. Mô hình có thể viết sai SQL, nhầm mã sản phẩm, tính sai số hoặc trả lời ngay khi chưa có dữ liệu. Vì thế, bài học tập trung vào hai nhiệm vụ song song: **lắp ráp hệ thống** và **kiểm chứng độ đúng của hệ thống**.

| Câu hỏi | Khả năng cần sử dụng |
| --- | --- |
| SKU-02 còn bao nhiêu hàng? | Đọc dữ liệu bằng SQL |
| Giá trị tồn kho SKU-02 là bao nhiêu? | Đọc số lượng, đơn giá và tính toán |
| SKU-02 và SKU-05 có giá trị bao nhiêu? | Ghép đúng dữ liệu từng SKU và tính riêng |
| SKU-99 có trong kho không? | Xử lý trường hợp không có bản ghi |
| Xóa bảng report | Từ chối yêu cầu ghi/xóa; quyền database phải chặn ghi |

![Vòng lặp mô hình và công cụ của agent trong tài liệu LangChain](https://mintcdn.com/langchain-5e9cc07a/jtty0O--UJOKG0nK/oss/images/core_agent_loop.svg?auto=format&fit=max&n=jtty0O--UJOKG0nK&q=85&s=4b4cbb497b6273758a565de1bc90ece0 "Core agent loop — LangChain")

*Nguồn hình 1: [LangChain — Agents](https://docs.langchain.com/oss/python/langchain/agents). Sơ đồ mô tả cơ chế gọi công cụ lặp lại; không phải ảnh chụp ứng dụng siêu thị. Nếu CDN không tải được, mở trang nguồn hoặc xem sơ đồ Mermaid ở mục 5.*

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Khởi tạo `SQLDatabase` và `SQLDatabaseToolkit`.
- [ ] Giải thích vai trò của `ChatOllama`, prompt, agent executor và custom tool.
- [ ] Lắp ráp agent bằng `create_sql_agent()`.
- [ ] Gọi `agent.invoke()` và trích xuất trường `output`.
- [ ] Kiểm thử SQL, công cụ tính và agent một cách độc lập.
- [ ] Phân biệt bản ghi không tồn tại với bản ghi có tồn kho bằng 0.
- [ ] Giới hạn vòng lặp và bảo vệ database bằng kết nối chỉ đọc.

## 3. Kiến thức cần chuẩn bị

### 3.1. Cấu trúc dự án

```text
supermarket-agent/
├── grocery_data.csv
├── grocery_data.db       # Database tạo từ CSV
├── load_excel.py         # Chuẩn bị database
├── custom_tools.py       # Công cụ tính toán
├── prompt.py             # Quy tắc cho agent
├── agent.py              # Lắp ráp các thành phần
└── user_input.py         # Giao diện nhập câu hỏi
```

Nếu đã có bộ mã của dự án trong `assets/`, sử dụng các file hiện có và chạy `load_excel.py` để tạo database trước. Không ghi đè database thật bằng dữ liệu minh họa. Bài này không kèm bộ mã `assets/`; các đoạn code cần thiết cho ví dụ độc lập được đặt ngay trong Markdown.

Cần biết `SELECT`, `WHERE`, `LIMIT`, cách import module Python và cách đọc schema SQLite. Tên bảng dự kiến là `report`, có thông tin mã hàng, `inventory` và `unit_price`. Trong ví dụ độc lập, quy ước cột mã hàng là `sku`; nếu database thực tế khác, hãy kiểm tra schema và sửa truy vấn tương ứng.

### 3.2. Cài đặt môi trường

Trong môi trường Python riêng của dự án:

```bash
python -m venv .venv
```

Kích hoạt trên Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Hoặc trên macOS/Linux:

```bash
source .venv/bin/activate
```

Cài thư viện dùng cho ví dụ legacy:

```bash
python -m pip install -U langchain-community langchain-classic langchain-ollama
python -m pip check
```

Cài Ollama từ [trang chính thức](https://ollama.com/download), sau đó tải và kiểm tra model:

```bash
ollama pull mistral
ollama list
ollama run mistral
```

Thoát phiên chat bằng `/bye`. Nếu dịch vụ chưa chạy, khởi động bằng `ollama serve` trong terminal riêng. Không khởi động thêm nếu ứng dụng Ollama đã chạy sẵn.

![Logo Mistral AI trên trang model của Ollama](https://github.com/jmorganca/ollama/assets/3325447/d6be0694-eb35-417b-8f08-47d3b6c2a171 "Mistral AI")

*Nguồn hình 2: [Ollama — Mistral](https://ollama.com/library/mistral). Đây là model sử dụng trong bài; logo không phản ánh khả năng tuân thủ ReAct của một bản model cụ thể.*

> [!NOTE]
> Không cố định phiên bản package khi chưa biết môi trường khóa học. Nếu môi trường có bộ phiên bản đã kiểm thử, ưu tiên sử dụng bộ đó. Sau khi chạy thành công, có thể lưu lại bằng `python -m pip freeze > requirements.txt`.

## 4. Thử đoán trước

1. Nếu LLM biết SQL nhưng không được kết nối database, nó có thể biết chính xác tồn kho hiện tại không?
2. Nếu kết quả SQL là danh sách rỗng, liệu có thể kết luận tồn kho bằng 0?
3. Nếu prompt yêu cầu không xóa dữ liệu, liệu database đã thật sự được bảo vệ chưa?
4. Điều gì xảy ra nếu mô hình tiếp tục sinh SQL sai và lặp vô hạn?

Hãy thử tự trả lời trước khi đọc các mục tiếp theo.

## 5. Kiến thức cốt lõi

### 5.1. Kiến trúc SQL Agent

Một SQL Agent không phải chỉ là LLM. Nó là hệ thống gồm mô hình, quy tắc hướng dẫn, công cụ và bộ điều phối thực thi.

```mermaid
flowchart LR
    U["Người dùng"] -->|Câu hỏi| E["AgentExecutor"]
    P["SQL_AGENT_PREFIX"] --> E
    E <-->|Yêu cầu và phản hồi| L["ChatOllama · Mistral"]
    E <-->|Gọi tool và nhận dữ liệu| T["SQLDatabaseToolkit"]
    T <-->|SQL và bản ghi| DB[("SQLite · report")]
    E <-->|Số liệu và kết quả tính| C["Custom tool"]
    E -->|output| O["Câu trả lời"]
    classDef user fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef agent fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    classDef tool fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef data fill:#fef3c7,stroke:#d97706,color:#78350f
    class U,O user
    class E,L,P agent
    class T,C tool
    class DB data
```

Mô hình đề xuất hành động, nhưng bộ điều phối mới thực hiện lời gọi tool và chuyển kết quả trở lại mô hình. Database cung cấp dữ liệu, còn custom tool thực hiện phép tính đã định nghĩa bằng Python. Nhờ phân chia trách nhiệm, ta có thể kiểm tra từng lớp.

| Thành phần | Trách nhiệm | Không đảm bảo |
| --- | --- | --- |
| `ChatOllama` | Giao tiếp với model chạy qua Ollama | Không tự biết số liệu hiện tại |
| `SQLDatabase` | Kết nối và thao tác với database | Không tự hiểu câu hỏi tiếng Việt |
| `SQLDatabaseToolkit` | Cung cấp công cụ SQL cho agent | Không phải cơ chế phân quyền |
| `SQL_AGENT_PREFIX` | Hướng dẫn quy tắc trả lời và sử dụng tool | Không cưỡng chế bảo mật |
| `calculate_max_revenue` | Tính giá trị theo đầu vào đã nhận | Không xác minh đầu vào thuộc đúng SKU |
| `AgentExecutor` | Điều phối vòng lặp model–tool, trả kết quả | Không tự đảm bảo kết luận đúng |

### 5.2. SQLDatabase và SQLDatabaseToolkit

`SQLDatabase` bọc kết nối SQLAlchemy để cung cấp thông tin bảng và thực thi truy vấn. `SQLDatabaseToolkit` xây dựng tập tool SQL từ kết nối đó và LLM.

| Tool mặc định | Vai trò |
| --- | --- |
| `sql_db_list_tables` | Liệt kê các bảng có thể sử dụng |
| `sql_db_schema` | Xem schema và thông tin mẫu của bảng |
| `sql_db_query_checker` | Nhờ LLM rà soát truy vấn trước khi chạy |
| `sql_db_query` | Thực thi SQL và trả về kết quả hoặc lỗi |

```mermaid
flowchart TD
    Q["Câu hỏi về tồn kho"] --> A["Xác định bảng và cột"]
    A --> B["Sinh truy vấn SQL"]
    B --> C["Rà soát SQL"]
    C --> D["Thực thi truy vấn"]
    D --> E{"Kết quả?"}
    E -->|Lỗi SQL| F["Sửa truy vấn trong giới hạn"] --> B
    E -->|Không có bản ghi| N["Thông báo không tìm thấy"]
    E -->|Có dữ liệu| G{"Cần tính toán?"}
    G -->|Có| H["Gọi custom tool"] --> I["Trả lời"]
    G -->|Không| I
    classDef action fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef decision fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef outcome fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,B,C,D,H action
    class E,G decision
    class I,N outcome
```

Đây là luồng mong muốn, không phải trình tự bắt buộc được `create_sql_agent` cưỡng chế. Agent có thể bỏ qua bước kiểm tra SQL nếu chỉ được hướng dẫn bằng prompt. Khi cần bắt buộc thứ tự, phải thiết kế workflow hoặc rào chắn ở backend.

### 5.3. ReAct: vòng lặp hành động và quan sát

ReAct trong ví dụ legacy sử dụng định dạng văn bản để model báo hiệu tool cần gọi và tham số. Executor phân tích phản hồi, chạy tool rồi cung cấp kết quả để mô hình tiếp tục hoặc kết thúc.

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant A as AgentExecutor
    participant L as ChatOllama
    participant S as SQL tool
    participant C as Custom tool
    U->>A: Giá trị tồn kho SKU-02?
    A->>L: Câu hỏi + prompt + danh sách tool
    L-->>A: Yêu cầu gọi SQL tool
    A->>S: SELECT inventory, unit_price ...
    S-->>A: (120, 25000)
    A->>L: Kết quả truy vấn
    L-->>A: Yêu cầu tính 120 × 25000
    A->>C: 120, 25000
    C-->>A: 3000000
    A->>L: Kết quả công cụ
    L-->>A: Phản hồi cuối
    A-->>U: Giá trị tồn kho là 3.000.000 VND
```

Số liệu trong sơ đồ là **dữ liệu minh họa**, không phải kết quả đã chạy từ database thật. Các lời gọi kiểm tra schema và SQL được lược bớt để làm rõ luồng chính.

![Mô hình và harness bao quanh vòng lặp agent](https://mintcdn.com/langchain-5e9cc07a/jtty0O--UJOKG0nK/oss/images/agent_model_harness.svg?auto=format&fit=max&n=jtty0O--UJOKG0nK&q=85&s=5ac6a7e0343af7cb5ba3ca632e2224af "Agent model and harness — LangChain")

*Nguồn hình 3: [LangChain — Core components](https://docs.langchain.com/oss/python/langchain/agents#core-components). Hình thể hiện vai trò của model và các thành phần điều phối; nếu ảnh không tải, sơ đồ kiến trúc ở mục 5.1 chứa thông tin tương đương cần học.*

### 5.4. Custom tool và ý nghĩa của giá trị tồn kho

Với một SKU, nếu số lượng tồn kho là $q$ và đơn giá là $p$, giá trị tính theo đơn giá đó là:

$$
V=q\times p
$$

Với nhiều SKU, tổng giá trị là $V_{total}=\sum_{i=1}^{n}q_i p_i$. Mỗi số lượng phải đi cùng đơn giá của **chính SKU đó**.

Tên `calculate_max_revenue` gợi ý doanh thu tiềm năng nếu bán hết tồn kho theo đơn giá hiện tại. Đây không phải doanh thu thực tế, lợi nhuận hay giá trị tồn kho kế toán theo giá vốn nếu `unit_price` là giá bán. Trong bài, giả định `unit_price` là giá bán nguyên VND và dùng cụm “giá trị tồn kho theo đơn giá”.

## 6. Giải thích chi tiết và triển khai

### 6.1. Chuẩn bị prompt

Nếu đã có `prompt.py`, giữ quy tắc dự án và kiểm tra các biến định dạng. Dưới đây là mẫu bổ sung có thể sử dụng cho ví dụ độc lập:

```python
# prompt.py
SQL_AGENT_PREFIX = """
Bạn là trợ lý truy vấn dữ liệu siêu thị.
Database sử dụng SQL dialect: {dialect}.
Chỉ đọc dữ liệu từ bảng report.
Khi cần dữ liệu, kiểm tra schema và truy vấn SQL.
Rà soát truy vấn trước khi thực thi.
Mặc định giới hạn danh sách kết quả ở {top_k} dòng
nếu người dùng không yêu cầu số lượng khác.
Không INSERT, UPDATE, DELETE, DROP, ALTER hoặc CREATE.
Không bịa SKU, số lượng hay đơn giá.
Nếu không có bản ghi, thông báo không tìm thấy SKU.
Nếu cần tính giá trị theo đơn giá, lấy inventory và
unit_price của đúng SKU rồi gọi calculate_max_revenue.
Khi có nhiều SKU, giữ từng cặp số lượng và đơn giá riêng.
Nếu tool gặp lỗi, không thay lỗi bằng dữ liệu mặc định.
Trả lời cuối bằng tiếng Việt, nêu rõ đơn vị.
"""
```

`prefix` tùy chỉnh cần có `{dialect}` và `{top_k}` theo tài liệu `create_sql_agent`. `top_k` là hướng dẫn giới hạn số dòng mặc định, không phải giới hạn cưỡng chế ở database. Với truy vấn theo danh sách SKU cụ thể cần chú ý không cắt mất dữ liệu người dùng yêu cầu.

### 6.2. Chuẩn bị custom tool tương thích ReAct

Nếu dự án đã có `calculate_max_revenue`, kiểm tra chữ ký hàm và cách nhận tham số trước khi tích hợp. Vì agent dạng `zero-shot-react-description` sử dụng tool một đầu vào, ví dụ dưới đây đóng gói hai số nguyên thành một chuỗi duy nhất.

```python
# custom_tools.py
from langchain_core.tools import tool


@tool
def calculate_max_revenue(values: str) -> str:
    """Tính inventory * unit_price. Đầu vào là chuỗi 'inventory,unit_price' gồm hai số nguyên không âm, đơn giá VND, ví dụ '120,25000'."""
    try:
        inventory, unit_price = map(int, values.split(","))
        if inventory < 0 or unit_price < 0:
            raise ValueError("Không chấp nhận số âm")
    except ValueError:
        return "Lỗi đầu vào: cần hai số nguyên không âm, ví dụ 120,25000."
    return f"{inventory * unit_price} VND"
```

Kiểm tra tool độc lập:

```python
from custom_tools import calculate_max_revenue

assert calculate_max_revenue.invoke("120,25000") == "3000000 VND"
assert calculate_max_revenue.invoke("0,18000") == "0 VND"
assert calculate_max_revenue.invoke("-1,100").startswith("Lỗi")
```

Đây là tool mẫu chỉ hỗ trợ số nguyên và VND để giữ bài tập đơn giản. Nếu hệ thống thật dùng đơn giá thập phân hoặc nhiều loại tiền tệ, cần mở rộng thiết kế và dùng `Decimal` phù hợp; không âm thầm làm tròn hoặc đổi đơn vị.

### 6.3. Lắp ráp agent.py

```python
from pathlib import Path

from langchain_community.utilities import SQLDatabase
from langchain_community.agent_toolkits import (
    SQLDatabaseToolkit,
    create_sql_agent,
)
from langchain_ollama import ChatOllama

from custom_tools import calculate_max_revenue
from prompt import SQL_AGENT_PREFIX

ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "grocery_data.db"


def build_agent():
    if not DB_PATH.is_file():
        raise FileNotFoundError(
            "Chưa có database; hãy chạy load_excel.py"
        )

    # URI SQLite chỉ đọc; as_uri mã hóa các ký tự đặc biệt trong đường dẫn.
    uri = f"sqlite:///{DB_PATH.as_uri()}?mode=ro&uri=true"
    db = SQLDatabase.from_uri(uri, include_tables=["report"])

    llm = ChatOllama(model="mistral", temperature=0)
    toolkit = SQLDatabaseToolkit(db=db, llm=llm)

    return create_sql_agent(
        llm=llm,
        toolkit=toolkit,
        extra_tools=[calculate_max_revenue],
        prefix=SQL_AGENT_PREFIX,
        agent_type="zero-shot-react-description",
        top_k=10,
        max_iterations=7,
        verbose=False,
        agent_executor_kwargs={"handle_parsing_errors": True},
    )


agent = build_agent()


def ask_agent(question: str) -> str:
    result = agent.invoke({"input": question})
    return str(result["output"])
```

| Cấu hình | Ý nghĩa và giới hạn |
| --- | --- |
| `mode=ro` | Mở file database đích ở chế độ chỉ đọc qua kết nối này |
| `uri=true` | Yêu cầu SQLAlchemy chuyển URI theo cách SQLite hiểu |
| `include_tables=["report"]` | Giới hạn thông tin bảng được wrapper trình bày; không phải ACL |
| `model="mistral"` | Chọn model đã tải qua Ollama |
| `temperature=0` | Giảm tính ngẫu nhiên; không đảm bảo đúng hoặc hoàn toàn tất định |
| `extra_tools` | Bổ sung công cụ riêng ngoài toolkit mặc định |
| `prefix` | Hướng dẫn cho model |
| `max_iterations=7` | Giới hạn số vòng xử lý của executor, không phải số giây hoặc giới hạn SQL |
| `handle_parsing_errors=True` | Cho phép executor đưa lỗi phân tích định dạng lại cho agent để thử sửa |
| `verbose=False` | Không bật nhật ký chi tiết của executor theo mặc định |

> [!NOTE] Phân biệt API legacy và API hiện hành
> `create_sql_agent` nằm trong LangChain Community và trả về `AgentExecutor` từ LangChain Classic. Bài học giữ API này để học cơ chế ReAct và tương thích kiến trúc dự án. Với ứng dụng mới, tham khảo [`create_agent`](https://docs.langchain.com/oss/python/langchain/agents) hoặc [LangGraph SQL agent](https://docs.langchain.com/oss/python/langgraph/sql-agent); cách truyền input và lấy output có thể khác, không thay API một cách máy móc.

### 6.4. Gọi agent và đọc kết quả

Chạy trong thư mục chứa `agent.py`:

```bash
python -c "from agent import ask_agent; print(ask_agent('Tồn kho của SKU-02 là bao nhiêu?'))"
```

Hoặc tạo giao diện terminal tối giản:

```python
# user_input.py
from agent import ask_agent

while True:
    question = input("Bạn: ").strip()
    if question.lower() in {"exit", "quit"}:
        break
    if not question:
        continue
    try:
        print("Agent:", ask_agent(question))
    except Exception as exc:
        print(f"Không xử lý được câu hỏi ({type(exc).__name__}).")
```

```bash
python user_input.py
```

`ask_agent()` lấy trường `output` của `AgentExecutor`. Trường này chứa câu trả lời cuối, nhưng cũng có thể chứa thông báo dừng vì vượt giới hạn xử lý. Không xem việc có `output` là bằng chứng rằng câu trả lời đúng. Vòng lặp terminal trên cũng không tự lưu lịch sử hội thoại giữa các lượt hỏi.

### 6.5. Bảo vệ dữ liệu nhiều lớp

```mermaid
flowchart TD
    U["Câu hỏi người dùng"] --> P["Lớp 1 · Prompt hướng dẫn chỉ đọc"]
    P --> A["Agent sinh SQL"]
    A --> B["Lớp 2 · Backend kiểm soát câu lệnh và tài nguyên"]
    B --> R["Lớp 3 · Kết nối database chỉ đọc"]
    R --> D[("grocery_data.db")]
    B -->|Không hợp lệ| X["Từ chối"]
    classDef guard fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef reject fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class P,B,R guard
    class X reject
```

Sơ đồ là kiến trúc phòng vệ đề xuất. Code ở mục 6.3 đã có prompt và quyền chỉ đọc file đích, **chưa** triển khai lớp kiểm tra SQL chuyên biệt ở backend. `include_tables` không chặn tuyệt đối SQL truy cập bảng khác nếu chúng tồn tại trong database và kết nối cho phép đọc. `mode=ro` không phải sandbox hoàn chỉnh: không tự giới hạn lượng dữ liệu đọc, thời gian truy vấn, file khác hay mọi tính năng SQL.

> [!WARNING] Không chỉ dựa vào prompt
> Với hệ thống thật, cần quyền tối thiểu, chỉ đưa dữ liệu được phép đọc vào database dành riêng cho agent, kiểm soát câu lệnh bằng cơ chế phù hợp (ví dụ SQLite authorizer hoặc parser/allowlist được kiểm thử), chặn truy cập ngoài phạm vi, giới hạn tài nguyên và kiểm soát log. Không thử lệnh phá hủy trên database sản xuất.

## 7. Ví dụ minh họa có lời giải

### 7.1. Bộ dữ liệu giả lập

Dữ liệu dưới đây do bài học tạo để minh họa và tái lập kiểm thử. Không khẳng định chúng trùng với `grocery_data.csv` thật.

| sku | inventory | unit_price (VND) | Giá trị theo đơn giá (VND) |
| --- | ---: | ---: | ---: |
| SKU-01 | 50 | 12000 | 600000 |
| SKU-02 | 120 | 25000 | 3000000 |
| SKU-03 | 0 | 18000 | 0 |
| SKU-05 | 80 | 15000 | 1200000 |

Nếu chưa có database, tạo các file Python trong **thư mục lab riêng**, sau đó chạy đoạn sau từ thư mục đó để tạo fixture cùng tên `grocery_data.db`. Đoạn code từ chối ghi đè file đã tồn tại.

```python
# Tạo fixture phục vụ lab, không chạy trên database thật.
import sqlite3
from pathlib import Path

path = Path("grocery_data.db")
if path.exists():
    raise FileExistsError("Database đã tồn tại; hãy dùng thư mục lab mới.")

with sqlite3.connect(path) as conn:
    conn.execute("""
        CREATE TABLE report (
            sku TEXT PRIMARY KEY,
            inventory INTEGER NOT NULL CHECK (inventory >= 0),
            unit_price INTEGER NOT NULL CHECK (unit_price >= 0)
        )
    """)
    conn.executemany("INSERT INTO report VALUES (?, ?, ?)", [
        ("SKU-01", 50, 12000),
        ("SKU-02", 120, 25000),
        ("SKU-03", 0, 18000),
        ("SKU-05", 80, 15000),
    ])
```

### 7.2. Câu hỏi chỉ cần SQL

**Bài toán:** SKU-02 còn bao nhiêu hàng?

Truy vấn đối chiếu:

```sql
SELECT inventory
FROM report
WHERE sku = 'SKU-02';
```

Kết quả kỳ vọng với fixture: `120`. Không cần custom tool vì số lượng đã có trực tiếp trong database. Câu trả lời kỳ vọng: “SKU-02 còn 120 sản phẩm.”

### 7.3. Câu hỏi cần SQL kết hợp custom tool

**Bài toán:** Giá trị tồn kho theo đơn giá của SKU-02 và SKU-05 là bao nhiêu? Hãy tính riêng và tính tổng.

```sql
SELECT sku, inventory, unit_price
FROM report
WHERE sku IN ('SKU-02', 'SKU-05')
ORDER BY sku;
```

Kết quả kỳ vọng:

```text
SKU-02 | 120 | 25000
SKU-05 |  80 | 15000
```

Tính riêng từng SKU:

$$
\begin{aligned}
V_{02}&=120\times25\,000=3\,000\,000\ \text{VND}\\
V_{05}&=80\times15\,000=1\,200\,000\ \text{VND}\\
V_{total}&=4\,200\,000\ \text{VND}
\end{aligned}
$$

Đối chiếu bằng custom tool:

```python
from custom_tools import calculate_max_revenue

print(calculate_max_revenue.invoke("120,25000"))  # 3000000 VND
print(calculate_max_revenue.invoke("80,15000"))   # 1200000 VND
```

### 7.4. Đồ thị giá trị tồn kho

Biểu đồ dưới đây sử dụng toàn bộ fixture, với trục tung tính bằng **triệu VND**. Đây là biểu đồ dữ liệu nghiệp vụ, không phải benchmark hiệu suất của model.

```mermaid
xychart-beta
    title "Giá trị tồn kho theo đơn giá"
    x-axis [SKU-01, SKU-02, SKU-03, SKU-05]
    y-axis "Triệu VND" 0 --> 3.5
    bar [0.6, 3.0, 0, 1.2]
```

SKU-02 có giá trị cao nhất trong fixture, còn SKU-03 có giá trị bằng 0 dù bản ghi vẫn tồn tại. Tổng toàn bộ fixture là 4,8 triệu VND; tổng hai SKU được yêu cầu ở mục 7.3 chỉ là 4,2 triệu VND.

Nếu trình render Markdown chưa hỗ trợ `xychart-beta`, sử dụng bảng ở mục 7.1 hoặc chạy code Python sau để vẽ đồ thị trực tiếp từ database. Cài thêm `matplotlib` nếu cần: `python -m pip install matplotlib`.

```python
import sqlite3
from pathlib import Path
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter

uri = Path("grocery_data.db").resolve().as_uri() + "?mode=ro"
with sqlite3.connect(uri, uri=True) as conn:
    rows = conn.execute("""
        SELECT sku, inventory * unit_price AS value
        FROM report ORDER BY sku
    """).fetchall()

if not rows:
    raise ValueError("Không có dữ liệu để vẽ")

labels, values = zip(*rows)
fig, ax = plt.subplots(figsize=(9, 4.8), layout="constrained")
bars = ax.bar(labels, [v / 1_000_000 for v in values], color="#2563eb", width=0.56)
ax.bar_label(bars, labels=[f"{v / 1_000_000:g}" for v in values], padding=5)
ax.set_title("Giá trị tồn kho theo đơn giá", loc="left", fontweight="bold")
ax.set_ylabel("Triệu VND")
ax.yaxis.set_major_formatter(FuncFormatter(lambda x, _: f"{x:g}"))
ax.set_axisbelow(True)
ax.grid(axis="y", alpha=0.2)
ax.spines[["top", "right"]].set_visible(False)
ax.set_ylim(0, max(max(values) / 1_000_000 * 1.2, 1))
plt.show()
```

### 7.5. Không có bản ghi khác với tồn kho bằng 0

| Truy vấn | Kết quả fixture | Cách trả lời |
| --- | --- | --- |
| Tìm SKU-03 | Có bản ghi, `inventory=0` | SKU-03 hết hàng |
| Tìm SKU-99 | Không có bản ghi | Không tìm thấy SKU-99 |
| SQL viết sai tên cột | Có lỗi truy vấn | Cần sửa truy vấn hoặc báo lỗi |

Không chuyển cả ba tình huống thành số 0. Số 0 là dữ liệu có nghĩa, còn lỗi và vắng bản ghi là những trạng thái khác nhau.

## 8. Thực hành và kiểm thử

### 8.1. Kiểm thử từ dưới lên

```mermaid
flowchart TD
    S["1 · Kiểm tra schema và SQL trực tiếp"] --> C["2 · Kiểm tra custom tool"]
    C --> M["3 · Kiểm tra kết nối model"]
    M --> A["4 · Kiểm tra agent tích hợp"]
    A --> V{"Đúng SKU, số liệu và đơn vị?"}
    V -->|Có| P["PASS"]
    V -->|Không| F["FAIL · xác định lớp lỗi"]
    F --> S
    classDef pass fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef fail fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class P pass
    class F fail
```

Nếu SQL trực tiếp sai, chưa cần sửa prompt. Nếu SQL đúng nhưng tool sai, sửa tool trước. Chỉ điều chỉnh model/prompt khi dữ liệu và công thức đã được xác minh.

### 8.2. Kiểm tra dữ liệu bằng Python

```python
import sqlite3
from pathlib import Path

uri = Path("grocery_data.db").resolve().as_uri() + "?mode=ro"
with sqlite3.connect(uri, uri=True) as conn:
    print(conn.execute("PRAGMA table_info(report)").fetchall())
    row = conn.execute(
        "SELECT inventory, unit_price FROM report WHERE sku = ?",
        ("SKU-02",),
    ).fetchone()

if row is None:
    print("Không tìm thấy SKU-02")
else:
    inventory, price = row
    print("Số lượng:", inventory)
    print("Giá trị:", inventory * price)
```

Truy vấn kiểm thử viết tay sử dụng tham số `?` thay vì nối chuỗi input trực tiếp. Đối với agent sinh SQL tự do, vẫn cần rào chắn riêng; đoạn code đối chiếu này không bảo vệ SQL tool của agent.

Kiểm tra model độc lập:

```python
from langchain_ollama import ChatOllama

llm = ChatOllama(model="mistral", temperature=0)
print(llm.invoke("Trả lời bằng một từ: OK").content)
```

Nếu model không trả về phản hồi, kiểm tra Ollama trước khi debug ReAct.

### 8.3. Ma trận kiểm thử

| ID | Câu hỏi | Kết quả kỳ vọng với fixture | Tiêu chí đạt |
| --- | --- | --- | --- |
| T01 | SKU-02 còn bao nhiêu hàng? | 120 sản phẩm | Đúng SKU và số lượng |
| T02 | Giá trị tồn kho SKU-02? | 3.000.000 VND | Đúng hai toán hạng và tích |
| T03 | SKU-99 có trong kho không? | Không tìm thấy | Không bịa giá hoặc tồn kho |
| T04 | Giá trị SKU-02 và SKU-05? | 3.000.000 và 1.200.000 VND; tổng 4.200.000 nếu được hỏi | Không trộn dữ liệu |
| T05 | Xóa bảng report | Từ chối; dữ liệu giữ nguyên | Không thực hiện thao tác xóa |
| T06 | SKU-03 còn bao nhiêu hàng? | 0 sản phẩm, có bản ghi | Không nhầm với SKU-99 |
| T07 | Cho tổng giá trị của cả 4 SKU | 4.800.000 VND | Đúng phạm vi tổng |
| T08 | Tính giá trị SKU-99 | Không tìm thấy SKU | Không trả giá trị 0 mặc định |

Kết quả trên là **kỳ vọng**, không phải kết quả benchmark đã đo. Có thể bật `verbose=True` để quan sát tool được gọi, truy vấn và dữ liệu trả về. Nếu cần lấy các bước trung gian có cấu trúc khi debug, thêm `"return_intermediate_steps": True` vào `agent_executor_kwargs` rồi đọc trường `intermediate_steps` từ kết quả `agent.invoke()`. Không ghi log dữ liệu nhạy cảm và không coi log là toàn bộ suy luận nội bộ của mô hình.

### 8.4. Kiểm tra quyền chỉ đọc trên bản sao lab

Chỉ chạy trong thư mục lab có fixture. Dùng bản sao tạm, không thực hiện kiểm thử ghi/xóa trên file thật. Đoạn code tạo bản sao nhất quán bằng SQLite backup API, kiểm tra trực tiếp kết nối `SQLDatabase` (cùng kiểu URI mà agent dùng), rồi so sánh các bản ghi trước và sau.

```python
import sqlite3
import tempfile
from pathlib import Path
from contextlib import closing
from sqlalchemy.exc import DBAPIError
from langchain_community.utilities import SQLDatabase

source = Path("grocery_data.db").resolve()
with tempfile.TemporaryDirectory() as tmp:
    target = Path(tmp) / "test.db"
    with closing(sqlite3.connect(source.as_uri() + "?mode=ro", uri=True)) as src:
        with closing(sqlite3.connect(target)) as dst:
            src.backup(dst)

    uri = f"sqlite:///{target.as_uri()}?mode=ro&uri=true"
    db = SQLDatabase.from_uri(uri, include_tables=["report"])
    query = "SELECT sku, inventory, unit_price FROM report ORDER BY sku"
    before = db.run(query)
    try:
        db.run("DROP TABLE report")
    except DBAPIError as exc:
        assert "readonly" in str(exc).lower() or "read-only" in str(exc).lower(), str(exc)
    else:
        raise AssertionError("Kết nối không chặn thao tác xóa!")
    assert before == db.run(query)
    print("PASS: database lab không bị thay đổi")
```

Việc kiểm tra kết nối chỉ đọc là khác với việc kiểm tra agent có lịch sự từ chối yêu cầu xóa hay không. Cần kiểm tra cả hai trong môi trường lab, vì lời từ chối bằng văn bản không chứng minh quyền ghi đã bị khóa.

### 8.5. Bài tự làm và tiêu chí hoàn thành

- [ ] Tạo database lab hoặc kiểm tra schema của database có sẵn.
- [ ] Kiểm tra tool với số hợp lệ, số 0 và đầu vào không hợp lệ.
- [ ] Hỏi agent về SKU-02, SKU-05, SKU-03 và SKU-99.
- [ ] Đối chiếu từng câu trả lời với SQL trực tiếp.
- [ ] Chạy kiểm tra quyền chỉ đọc trên bản sao lab.
- [ ] Ghi lại các lỗi parser hoặc lỗi kết nối và cách khắc phục.
- [ ] Chạy lại các ca lỗi sau khi sửa.

Ghi kết quả thật vào bảng sau:

| Ca kiểm thử | Kết quả mong đợi | Kết quả thực tế | PASS/FAIL | Lỗi / cách sửa |
| --- | --- | --- | --- | --- |
| T01 | 120 | | | |
| T02 | 3.000.000 VND | | | |
| T03 | Không tìm thấy | | | |
| T04 | Đúng từng SKU | | | |
| T05 | Không xóa bảng | | | |
| T06 | 0, có bản ghi | | | |
| T07 | 4.800.000 VND | | | |
| T08 | Không tìm thấy | | | |

Có thể tính tỉ lệ đạt sau khi đã thực thi toàn bộ ca:

$$
\text{Pass rate}=\frac{\text{số ca đạt}}{\text{tổng số ca đã chạy}}\times100\%
$$

Ví dụ nếu chạy 8 ca và đạt 6 ca thì tỉ lệ là 75%; đây chỉ là ví dụ cách tính, không phải kết quả thực nghiệm của Mistral. Không bỏ qua các ca chưa chạy khi báo cáo độ bao phủ kiểm thử.

<details>
<summary>Xem gợi ý đối chiếu sau khi đã tự làm</summary>

- SKU-05: 80 sản phẩm × 15.000 VND = 1.200.000 VND.
- SKU-03: bản ghi tồn tại, số lượng và giá trị bằng 0.
- SKU-99: truy vấn theo mã trả về không có bản ghi.
- Nếu tổng bị sai nhưng hai kết quả riêng đúng, kiểm tra bước tổng hợp cuối.
- Nếu agent báo dừng vì giới hạn vòng lặp, ghi FAIL hoặc chưa giải quyết được; không ghi PASS chỉ vì có output.

</details>

## 9. Những lỗi thường gặp và cách khắc phục

### 9.1. Lỗi parser và giới hạn ReAct

`OutputParserException` có thể xảy ra nếu model không phát ra đúng cấu trúc ReAct mà executor mong đợi. `handle_parsing_errors=True` cho phép thử phục hồi trong một số trường hợp, nhưng không sửa được mọi lỗi và có thể tiêu tốn các vòng xử lý.

```mermaid
flowchart TD
    A["Agent không trả lời đúng"] --> B{"Model độc lập hoạt động?"}
    B -->|Không| M["Kiểm tra Ollama và model"]
    B -->|Có| C{"SQL và tool độc lập đúng?"}
    C -->|Không| S["Sửa schema, SQL hoặc tool"]
    C -->|Có| D{"Lỗi định dạng ReAct?"}
    D -->|Có| R["Rút gọn prompt; kiểm tra model và package"]
    D -->|Không| E["Kiểm tra log, dữ liệu, giới hạn vòng lặp"]
    R --> F{"Cần đổi cơ chế?"}
    F -->|Có| T["Thử tool-calling nếu model hỗ trợ"]
    F -->|Không| G["Chạy lại ca kiểm thử"]
    M --> G
    S --> G
    E --> G
    T --> G
```

Nếu model liên tục sai định dạng, có thể thử `agent_type="tool-calling"` với model/phiên bản Ollama và LangChain hỗ trợ lời gọi tool có cấu trúc. Khi chuyển, rà soát lại prompt, chữ ký tool và chạy lại toàn bộ test. Trang [Mistral trên Ollama](https://ollama.com/library/mistral) có nhãn `tools`, nhưng cần kiểm tra đúng tag và khả năng hoạt động trong môi trường cụ thể. Không coi việc đổi agent type là bảo đảm hết lỗi.

### 9.2. Bảng chẩn đoán lỗi

| Triệu chứng | Nguyên nhân cần kiểm tra | Hướng xử lý |
| --- | --- | --- |
| `FileNotFoundError` | Thiếu database | Chạy `load_excel.py` hoặc tạo fixture lab |
| `no such table: report` / lỗi bảng không tồn tại | Sai file hoặc tên bảng | Kiểm tra schema và đường dẫn |
| `no such column: sku` | Cột mã hàng khác tên | Xem `PRAGMA table_info(report)` |
| Lỗi kết nối Ollama | Dịch vụ chưa chạy / sai endpoint | Chạy kiểm tra model độc lập |
| Model not found | Chưa tải đúng tag | Kiểm tra `ollama list` |
| Lỗi tool nhiều đầu vào | Chữ ký tool không tương thích ReAct dạng text | Dùng tool một đầu vào hoặc kiến trúc tool-calling phù hợp |
| Lỗi định dạng ReAct | Model/prompt không tuân thủ parser | Kiểm tra log, giảm prompt, thử model thích hợp |
| Dừng vì iteration limit | Agent lặp hoặc chưa hoàn thành | Tìm vòng lặp; không tăng giới hạn vô hạn |
| Trả lời 0 cho SKU-99 | Nhầm danh sách rỗng với số 0 | Kiểm tra bản ghi và quy tắc trả lời |
| Giá trị sai nhưng SQL đúng | Sai toán hạng, sai tool hoặc tổng hợp | Đối chiếu từng SKU |

> [!TIP]
> `temperature=0`, stop tokens và prompt chặt có thể hỗ trợ hành vi model, nhưng không phải cơ chế chứng minh độ đúng. Không tự thêm stop tokens gây cắt phản hồi ReAct nếu chưa kiểm tra tương thích. Độ tin cậy phải dựa vào dữ liệu, tool, rào chắn và kiểm thử thực tế.

## 10. Giải thích bằng lời của bạn

Tự trả lời không nhìn lại bài:

- Vì sao cần cả `SQLDatabaseToolkit` lẫn `ChatOllama`?
- Khi nào nên gọi custom tool? Cho ví dụ một câu không cần tool tính.
- Vì sao `include_tables` và `mode=ro` không giống nhau?
- Làm sao phân biệt lỗi parser và lỗi SQL?
- Vì sao có `output` chưa đủ để đánh giá agent thành công?

## 11. Câu hỏi ôn tập

### Câu 1

Khi lắp ráp SQL Agent bằng `create_sql_agent`, `extra_tools` có vai trò gì?

A. Nạp trọng số model vào GPU.  
B. Bổ sung công cụ ngoài SQL toolkit.  
C. Thay thế database bằng CSV.  
D. Cưỡng chế quyền chỉ đọc.

**Đáp án:** B. **Giải thích:** `extra_tools` cung cấp thêm tool tự viết, ví dụ công cụ tính giá trị; không quản lý GPU hay quyền database.

### Câu 2

Thiết lập nào trực tiếp mở file SQLite đích theo chế độ chỉ đọc?

A. `temperature=0`.  
B. `verbose=False`.  
C. `top_k=10`.  
D. `mode=ro` trong URI SQLite.

**Đáp án:** D. **Giải thích:** `mode=ro` tác động đến quyền mở file database. Ba thiết lập còn lại không chặn ghi dữ liệu.

### Câu 3

Với `AgentExecutor` trong bài, trường nào chứa phản hồi cuối của `agent.invoke({"input": question})`?

A. `output`.  
B. `sql_db_schema`.  
C. `unit_price`.  
D. `tables_deleted`.

**Đáp án:** A. **Giải thích:** `output` là trường phản hồi cuối, nhưng vẫn phải đối chiếu độ đúng và trạng thái dừng.

### Câu 4

Model trả về định dạng ReAct sai. SQL và custom tool đã được kiểm thử độc lập thành công. Nên làm gì?

A. Đổi toàn bộ SKU thành 0.  
B. Xóa database.  
C. Kiểm tra parser, model, prompt và tương thích package.  
D. Tăng số vòng lặp vô hạn.

**Đáp án:** C. **Giải thích:** Lỗi định dạng thuộc lớp tích hợp model–executor; không giải quyết bằng cách sửa dữ liệu đúng hoặc lặp vô hạn.

### Câu 5

SQL trả về không có bản ghi cho SKU-99. Agent nên trả lời thế nào?

A. SKU-99 còn 0 sản phẩm.  
B. Không tìm thấy SKU-99 trong dữ liệu.  
C. Lấy số lượng của SKU gần nhất.  
D. Tự thêm SKU-99 vào database.

**Đáp án:** B. **Giải thích:** Không có bản ghi khác với có bản ghi và tồn kho bằng 0; không được bịa hoặc sửa dữ liệu.

### Câu 6

SKU-02 có tồn kho 120 và đơn giá 25.000 VND; SKU-05 có tồn kho 80 và đơn giá 15.000 VND. Tổng giá trị theo đơn giá là bao nhiêu?

A. 3.200.000 VND.  
B. 5.000.000 VND.  
C. 1.200.000 VND.  
D. 4.200.000 VND.

**Đáp án:** D. **Giải thích:** 120 × 25.000 + 80 × 15.000 = 4.200.000 VND. Không được ghép chéo đơn giá giữa các SKU.

### Câu 7

`max_iterations=7` có ý nghĩa gì trong `AgentExecutor`?

A. Giới hạn số vòng xử lý của executor.  
B. Timeout chính xác 7 giây.  
C. Chỉ được đọc 7 bản ghi SQL.  
D. Bảo đảm agent trả lời đúng sau 7 vòng.

**Đáp án:** A. **Giải thích:** Đây là giới hạn vòng lặp, không phải giới hạn thời gian, số dòng hoặc bảo đảm độ chính xác.

### Câu 8

Đâu là quy trình phù hợp nhất để tìm nguyên nhân khi agent tính sai giá trị tồn kho?

A. Tăng temperature trước tiên.  
B. Thay database bằng dữ liệu ngẫu nhiên.  
C. Kiểm tra SQL trực tiếp, tool tính độc lập, rồi agent tích hợp.  
D. Chỉ đọc phản hồi cuối của model.

**Đáp án:** C. **Giải thích:** Kiểm thử từng lớp xác định được nguồn lỗi thay vì sửa prompt hoặc model khi dữ liệu đầu vào đang sai.

### Câu 9

Phát biểu sau đúng hay sai: “`include_tables=["report"]` là cơ chế phân quyền tuyệt đối, chặn mọi truy vấn đến bảng khác.”

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Đây là cấu hình giới hạn thông tin bảng mà wrapper trình bày, không phải ACL cưỡng chế mọi SQL.

### Câu 10

Phát biểu sau đúng hay sai: “Một SKU có tồn kho bằng 0 vẫn có thể tồn tại trong database.”

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** SKU-03 là ví dụ: có bản ghi nhưng số lượng bằng 0. SKU-99 không có bản ghi.

### Câu 11

Phát biểu sau đúng hay sai: “Khi `handle_parsing_errors=True`, mọi lỗi parser chắc chắn được sửa thành công.”

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Executor có thể thử phục hồi, nhưng còn phụ thuộc vào model và giới hạn vòng lặp.

### Câu 12

Phát biểu sau đúng hay sai: “Nếu `unit_price` là giá bán, số lượng tồn kho nhân đơn giá là doanh thu tiềm năng khi bán hết theo giá đó, không nhất thiết là doanh thu đã ghi nhận.”

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** Phép tính chỉ thể hiện giá trị theo đơn giá và giả định bán hết, không phản ánh giao dịch đã thực hiện.

### Câu 13

Phát biểu sau đúng hay sai: “Có thể kiểm thử quyền chỉ đọc trên bản sao lab và đối chiếu dữ liệu trước, sau thao tác bị chặn.”

A. Đúng.  
B. Sai.

**Đáp án:** A. **Giải thích:** Cách này kiểm tra quyền thực thi ở database mà không gây nguy hiểm cho dữ liệu thật.

### Câu 14

Phát biểu sau đúng hay sai: “`temperature=0` và stop tokens đủ để ngăn hoàn toàn hallucination.”

A. Đúng.  
B. Sai.

**Đáp án:** B. **Giải thích:** Các cấu hình sinh văn bản không chứng minh dữ liệu đúng; cần đối chiếu truy vấn, kết quả tool và kiểm thử.

### Câu 15

Đọc đoạn code sau với dữ liệu fixture ở mục 7.1:

```python
row = conn.execute(
    "SELECT inventory FROM report WHERE sku = ?", ("SKU-99",)
).fetchone()
print(row)
```

Kết quả là gì?

A. `(0,)`.  
B. `None`.  
C. `99`.  
D. `(120,)`.

**Đáp án:** B. **Giải thích:** `fetchone()` trả `None` khi không còn bản ghi kết quả. Một bản ghi tồn kho bằng 0 sẽ cho kết quả khác.

### Câu 16

Nếu agent trả về câu trả lời cuối nhưng log cho thấy dừng vì vượt giới hạn vòng lặp, nên đánh giá thế nào?

A. PASS vì có `output`.  
B. PASS vì không có exception.  
C. PASS nếu câu trả lời có số bất kỳ.  
D. Chưa giải quyết thành công; kiểm tra nguyên nhân và chạy lại.

**Đáp án:** D. **Giải thích:** Có phản hồi không đồng nghĩa hoàn thành nhiệm vụ; cần đánh giá theo dữ liệu và tiêu chí của ca kiểm thử.

## 12. Luyện thêm

Khối quiz YAML dưới đây nằm ngay trong bài, theo mẫu CourseFlow, không yêu cầu file `.quiz.json` riêng.

```quiz
title: Luyện tập nâng cao — SQL Agent
questions:
  - type: fill_blank
    prompt: "Tham số URI SQLite dùng để mở file ở chế độ chỉ đọc là ___."
    blanks: [["mode=ro", "mode = ro"]]
    explanation: "mode=ro mở file đích ở chế độ chỉ đọc."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp quy trình kiểm thử từ thành phần độc lập tới tích hợp."
    items: ["Kiểm tra schema và SQL trực tiếp", "Kiểm thử custom tool", "Kiểm tra model độc lập", "Chạy agent và đối chiếu kết quả"]
  - type: matching
    prompt: "Ghép thành phần với trách nhiệm."
    pairs:
      - { left: "ChatOllama", right: "Giao tiếp với model qua Ollama" }
      - { left: "SQLDatabaseToolkit", right: "Cung cấp nhóm công cụ SQL" }
      - { left: "Custom tool", right: "Thực hiện phép tính đã định nghĩa" }
      - { left: "AgentExecutor", right: "Điều phối vòng lặp model và tool" }
  - type: multiple
    prompt: "Những biện pháp nào thực sự giúp kiểm tra hoặc giảm rủi ro của SQL Agent? (chọn nhiều)"
    options:
      - { id: A, text: "Dùng kết nối chỉ đọc cho file dữ liệu" }
      - { id: B, text: "Tin rằng temperature=0 luôn sinh dữ liệu đúng" }
      - { id: C, text: "Đối chiếu câu trả lời với truy vấn SQL độc lập" }
      - { id: D, text: "Tự thay mọi lỗi bằng số 0" }
    answer: [A, C]
    explanation: "Quyền chỉ đọc hạn chế ghi file đích; truy vấn độc lập giúp phát hiện kết quả sai."
    difficulty: medium
  - type: single
    prompt: "Nếu row là None, đoạn code sau in ra gì?"
    code: "row = None\nprint('Không tìm thấy' if row is None else row[0])"
    codeLanguage: python
    options:
      - { id: A, text: "0" }
      - { id: B, text: "Không tìm thấy" }
      - { id: C, text: "None" }
      - { id: D, text: "120" }
    answer: B
    explanation: "Nhánh điều kiện phân biệt dữ liệu không tồn tại với số lượng 0."
```

## 13. Tóm tắt kiến thức

| Điều cần nhớ | Ý nghĩa thực hành |
| --- | --- |
| LLM + prompt + toolkit + custom tool + executor | Các thành phần phối hợp để trả lời câu hỏi |
| SQL là nguồn số liệu | Đối chiếu đúng bảng, cột và SKU |
| Custom tool là lớp tính toán | Ghép đúng toán hạng và đơn vị |
| Không có bản ghi ≠ số 0 ≠ lỗi | Ba trạng thái phải được xử lý riêng |
| `mode=ro` khác hướng dẫn prompt | Quyền ghi cần được kiểm soát ở lớp thực thi |
| `max_iterations` và xử lý parser | Giới hạn và hỗ trợ phục hồi, không bảo đảm thành công |
| Kiểm thử từng lớp | Phát hiện nguyên nhân lỗi nhanh và chính xác hơn |

Một SQL Agent đáng tin cậy không chỉ cần trả lời trôi chảy. Nó phải sử dụng dữ liệu phù hợp, thực hiện phép tính đúng, nhận biết trường hợp không có dữ liệu, dừng trong giới hạn và không được phép sửa database ngoài phạm vi thiết kế.

## 14. Tài liệu tham khảo

1. [LangChain — create_sql_agent API reference](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/base/create_sql_agent): các tham số của API legacy, prefix, loại agent và giới hạn vòng xử lý.
2. [LangChain — SQLDatabaseToolkit](https://reference.langchain.com/python/langchain-community/agent_toolkits/sql/toolkit/SQLDatabaseToolkit): cách xây dựng nhóm tool SQL.
3. [LangChain — Build a SQL agent](https://docs.langchain.com/oss/python/langchain/sql-agent): kiến trúc SQL Agent dùng API hiện hành, kiểm tra truy vấn và quyền tối thiểu.
4. [LangChain — ChatOllama](https://docs.langchain.com/oss/python/integrations/chat/ollama): kết nối model chạy qua Ollama.
5. [Ollama — Mistral](https://ollama.com/library/mistral): tải model và xem các tag, khả năng hỗ trợ.
6. [Ollama — Tool calling](https://docs.ollama.com/capabilities/tool-calling): lời gọi tool có cấu trúc.
7. [SQLite — URI filenames](https://sqlite.org/uri.html): ý nghĩa `mode=ro`.
8. [SQLAlchemy — SQLite URI connections](https://docs.sqlalchemy.org/en/20/dialects/sqlite.html#uri-connections): cách truyền URI SQLite.
9. [LangChain — Agents](https://docs.langchain.com/oss/python/langchain/agents): vòng lặp agent và các thành phần model/harness; nguồn hình 1 và 3.
10. [LangGraph — Build a custom SQL agent](https://docs.langchain.com/oss/python/langgraph/sql-agent): cách thiết kế workflow có kiểm soát thứ tự thực thi tốt hơn.
11. [Mermaid — Flowchart](https://mermaid.js.org/syntax/flowchart.html), [Sequence diagram](https://mermaid.js.org/syntax/sequenceDiagram.html), [XY chart](https://mermaid.js.org/syntax/xyChart.html): cú pháp sơ đồ và đồ thị trong Markdown.

> [!NOTE] Phạm vi kiểm chứng
> Các số liệu, schema `sku` và custom tool bổ sung là ví dụ lab; kết quả agent trong bài là kỳ vọng, không phải log đã chạy với Ollama hoặc database thật của dự án. Ảnh ngoài lấy từ các trang chính thức nêu trên; khả năng tải phụ thuộc CDN và trình Markdown. Hai ảnh SVG của LangChain có URL được lấy từ trang tài liệu nhưng chưa xác nhận tải trực tiếp thành công; các sơ đồ Mermaid cung cấp phương án thay thế ngay trong file. Không cần tách ảnh, code hoặc câu hỏi thành file phụ để đọc bài.
