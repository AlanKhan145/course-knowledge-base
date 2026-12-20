---
id: memory-agent--bai-07
title: "Bài 07. Lưu trữ bền vững và tối ưu chi phí bộ nhớ"
description: "Thiết kế persistence, xử lý bộ nhớ theo lô, truy hồi có chọn lọc và đánh giá chi phí mà không đánh đổi độ chính xác hoặc quyền riêng tư."
order: 7
difficulty: intermediate
language: vi
tags: [ai-agent, langgraph, memory-agent, persistence, postgresql, vector-search, batching]
objectives:
  - Phân biệt lịch sử hội thoại, checkpoint và ký ức dài hạn.
  - So sánh xử lý từng tin nhắn, theo lô, cuối phiên và khi rút gọn lịch sử.
  - Thiết kế kho ký ức bền vững và cơ chế ghi phục hồi được khi lỗi.
  - Xây dựng quy trình truy hồi an toàn và có chọn lọc.
  - Tính chi phí giả định và đánh giá chất lượng của Memory Agent.
prerequisites:
  - Biết vai trò của Conversation Agent, Memory Sentinel và Memory Manager.
  - Hiểu CRUD, database, định danh người dùng và kiến thức Python cơ bản.
assessment: true
---

# Bài 07. Lưu trữ bền vững và tối ưu chi phí bộ nhớ

> [!SUMMARY] Tóm tắt
> Một Memory Agent đáng tin cậy không chỉ cần ghi nhớ đúng, mà còn phải giữ được dữ liệu sau khi phiên kết thúc, tìm đúng ký ức cho yêu cầu mới và kiểm soát chi phí. Kiến trúc Sentinel–Manager có thể mở rộng bằng database, checkpoint, hàng đợi sự kiện, xử lý theo lô và truy hồi kết hợp các điều kiện lọc với tìm kiếm ngữ nghĩa.

## 1. Tổng quan

Giả sử bạn xây dựng trợ lý AI tư vấn thực đơn cho nhiều gia đình. Trong phiên đầu, người dùng nói rằng con gái mình bị dị ứng sữa. Một tuần sau, họ yêu cầu lên thực đơn sáng. Trợ lý cần truy hồi đúng ràng buộc của gia đình, ngay cả khi server đã khởi động lại, cuộc trò chuyện cũ đã đóng hoặc người dùng đang mở một phiên mới.

Ở mức prototype, việc giữ mọi thứ trong RAM và phân tích từng tin nhắn có thể đủ để thử nghiệm ý tưởng. Khi triển khai cho nhiều người dùng, cách đó tạo ra ba vấn đề:

| Vấn đề | Hậu quả nếu không giải quyết |
|---|---|
| Chi phí gọi mô hình | Mỗi tin nhắn đều được phân tích bằng model mạnh, kể cả lời chào. |
| Dữ liệu không bền vững | Khởi động lại tiến trình có thể làm mất trạng thái hoặc ký ức trong RAM. |
| Truy hồi thiếu chọn lọc | Prompt dài, tăng chi phí token và có thể đưa thông tin không liên quan vào câu trả lời. |

Mục tiêu là xây dựng một hệ thống ghi **đúng lúc**, lưu **đúng dữ kiện**, truy hồi **đúng phạm vi** và có thể kiểm tra chất lượng bằng số liệu.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Giải thích sự khác nhau giữa message store, checkpointer và long-term memory store.
- [ ] So sánh ưu, nhược điểm của bốn thời điểm trích xuất ký ức.
- [ ] Thiết kế luồng lưu sự kiện bền vững, retry và chống xử lý trùng.
- [ ] Truy hồi ký ức theo người dùng, chủ thể, loại dữ kiện và trạng thái hiệu lực.
- [ ] Phân biệt truy vấn có cấu trúc với tìm kiếm vector.
- [ ] Tính chi phí theo số lời gọi và quy mô lô xử lý.
- [ ] Đề xuất bộ chỉ số đánh giá độ chính xác, độ trễ, chi phí và quyền kiểm soát dữ liệu.

## 3. Kiến thức cần chuẩn bị

| Khái niệm | Vai trò |
|---|---|
| Conversation Agent | Nhận yêu cầu, lấy ngữ cảnh phù hợp và sinh câu trả lời. |
| Memory Sentinel | Phát hiện tin nhắn hoặc nhóm tin nhắn có khả năng chứa dữ kiện đáng nhớ. |
| Memory Manager | Trích xuất, xác minh, tạo, sửa, xóa hoặc bỏ qua ký ức. |
| CRUD | Các thao tác tạo, đọc, cập nhật và xóa bản ghi. |
| Persistence | Khả năng duy trì dữ liệu qua vòng đời của tiến trình hoặc phiên, tùy backend và cấu hình lưu trữ. |
| Retrieval | Tìm và chọn dữ liệu đưa vào ngữ cảnh cho tác vụ hiện tại. |
| Batch processing | Gom nhiều công việc để xử lý cùng một lượt, trong giới hạn kích thước và thời gian chờ. |

Trong ví dụ trợ lý nấu ăn, ký ức có thể gồm `attribute` (thông tin gia đình), `preference` (sở thích), `dietary_restriction` (ràng buộc chế độ ăn) và `allergy` (dị ứng). Đây là các nhãn minh họa; schema thực tế có thể chọn cách đặt tên khác nhưng cần nhất quán.

## 4. Thử đoán trước

1. Nếu lưu toàn bộ tin nhắn vào PostgreSQL, agent đã tự động có bộ nhớ dài hạn chưa?
2. Nếu người dùng nói có thành viên dị ứng với sữa và ngay lập tức yêu cầu thực đơn, điều gì xảy ra khi Memory Manager chỉ chạy cuối phiên?
3. Nếu một ký ức có độ tương đồng vector rất cao nhưng thuộc tài khoản khác, agent có được đọc ký ức đó không?
4. Nếu worker nhận cùng một sự kiện hai lần do retry, làm sao tránh tạo hai bản ghi?

Hãy thử trả lời trước khi đọc các phần tiếp theo.

## 5. Kiến thức cốt lõi

### 5.1. Ba lớp lưu trữ cần phân biệt

Một ứng dụng có bộ nhớ không nhất thiết phải dùng ba database khác nhau. Một PostgreSQL database có thể chứa cả ba lớp, nhưng vai trò logic phải tách biệt.

| Lớp | Dữ liệu được lưu | Phạm vi | Mục đích |
|---|---|---|---|
| **Message store** | Các tin nhắn nguyên bản kèm ID, người gửi, thời điểm và thứ tự | Thread hoặc cuộc trò chuyện | Xem lại lịch sử, phục hồi phiên, kiểm tra nguồn dữ kiện |
| **Checkpoint store** | Ảnh chụp trạng thái thực thi của graph qua từng super-step, tùy cấu hình | Thread | Tiếp tục workflow, phục hồi trạng thái và hỗ trợ debug |
| **Long-term memory store** | Các dữ kiện có cấu trúc đã được chọn lọc, xác minh và quản lý hiệu lực | Tài khoản, chủ thể hoặc namespace phù hợp | Dùng lại kiến thức qua nhiều thread |

```mermaid
flowchart TB
    U["Tin nhắn người dùng"] --> LOG[("Message store<br/>Lịch sử nguyên bản")]
    U --> S["Memory Sentinel"]
    S -->|Có dữ kiện| M["Memory Manager"]
    S -->|Không đáng nhớ| SKIP["Không ghi ký ức"]
    M --> MEM[("Long-term memory store<br/>Dữ kiện đã chọn lọc")]
    N["Yêu cầu mới"] --> R["Retrieval"]
    LOG -->|Lịch sử gần đây nếu cần| R
    MEM -->|Ký ức liên quan| R
    R --> CA["Conversation Agent"]
    CA <-->|Lưu và khôi phục state| CP[("Checkpoint store")]
    CA --> A["Câu trả lời"]
    classDef input fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef process fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef store fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef neutral fill:#f1f5f9,stroke:#64748b,color:#334155
    class U,N,A input
    class S,M,R,CA process
    class LOG,MEM,CP store
    class SKIP neutral
```

Message store giữ lời nói; Memory Manager chuyển một phần lời nói thành dữ kiện; checkpoint lưu trạng thái graph. Khôi phục được lịch sử không có nghĩa là agent đã biết chọn và áp dụng những ký ức liên quan.

![Kiến trúc checkpoint của LangGraph: các snapshot trạng thái được lưu theo từng bước thực thi của graph](https://d2908q01vomqb2.cloudfront.net/887309d048beef83ad3eabf2a79a64a389ab1c9f/2026/01/08/lhnng-image-1.png "LangGraph checkpointing architecture — AWS Database Blog")

*Hình 1. Checkpoint theo luồng thực thi. Xem [bài viết gốc của AWS về persistent agent](https://aws.amazon.com/blogs/database/build-durable-ai-agents-with-langgraph-and-amazon-dynamodb/). Hình tập trung vào khôi phục graph; việc tổ chức ký ức dài hạn là lớp logic bổ sung.*

### 5.2. Ghi nhớ ngay hay trì hoãn?

**Thời điểm trích xuất** là lúc chạy Sentinel–Manager; **thời điểm lưu bền vững** là lúc dữ liệu hoặc sự kiện được ghi thành công vào backend. Hai thời điểm này có thể khác nhau. Ví dụ: tin nhắn được lưu ngay, trong khi việc trích xuất sở thích chạy nền sau đó.

| Chiến lược | Lợi ích | Hạn chế | Phù hợp khi |
|---|---|---|---|
| Sau mỗi tin nhắn | Xét dữ kiện sớm, chóng có ký ức mới | Nhiều lời gọi; có thể tăng độ trễ nếu xử lý đồng bộ | Prototype hoặc thông tin cần áp dụng ngay |
| Theo lô | Chia sẻ prompt hướng dẫn, thêm ngữ cảnh để giải quyết tham chiếu | Có thời gian chờ; cần kiểm soát thứ tự, kích thước lô, retry | Sở thích và thông tin không cần cập nhật tức thời |
| Cuối phiên | Tổng hợp nhiều lượt cùng lúc | Phiên có thể không có tín hiệu kết thúc rõ ràng; ký ức chưa được trích xuất | Tổng kết bổ sung khi có lưu sự kiện và cơ chế phục hồi |
| Khi rút gọn lịch sử | Xét nội dung sắp rời cửa sổ ngữ cảnh | Phụ thuộc chính sách trimming; có thể bỏ sót dữ kiện mới chưa vào lượt rút gọn | Hội thoại dài, cần kiểm soát context window |

```mermaid
sequenceDiagram
    autonumber
    participant U as Người dùng
    participant API as Chat API
    participant S as Sentinel
    participant M as Manager
    participant D as Memory store
    U->>API: Tin nhắn có dữ kiện mới
    API->>S: Phân tích ngay
    S->>M: Ứng viên ký ức
    M->>D: Validate và ghi
    D-->>API: Commit thành công
    API-->>U: Trả lời sử dụng dữ kiện mới
```

Trong xử lý trực tiếp, API có thể đưa ký ức vừa ghi vào bước trả lời. Cách này minh họa tính nhất quán của thông tin mới, nhưng sẽ làm tăng thời gian chờ nếu phải đợi nhiều bước gọi model.

Một thiết kế theo lô điều phối khác:

```mermaid
flowchart LR
    A["Tin nhắn"] --> E["Lưu sự kiện bền vững"]
    E --> Q[("Hàng đợi")]
    Q --> B{"Đủ k tin hoặc<br/>quá thời gian chờ?"}
    B -->|Chưa| Q
    B -->|Rồi| S["Sentinel theo lô"]
    S --> M["Manager"]
    M --> D[("Memory store")]
    classDef queue fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef work fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef db fill:#dcfce7,stroke:#16a34a,color:#14532d
    class Q,B queue
    class A,E,S,M work
    class D db
```

Luồng theo lô nên có cả ngưỡng số tin nhắn $k$ và thời gian chờ tối đa $T$. Người dùng gửi ít tin nhắn vẫn được xử lý khi hết thời gian chờ. Sự kiện tồn đọng cần được khôi phục nếu worker hoặc server gặp lỗi. Không ghép nhầm tin nhắn nhiều tài khoản vào cùng ngữ cảnh trích xuất.

### 5.3. Kiến trúc kết hợp xử lý đồng bộ và bất đồng bộ

Các dữ kiện không có cùng độ khẩn cấp. Một sở thích món ăn có thể cập nhật chậm hơn một chút, nhưng thông báo mới về dị ứng phải được đưa vào kiểm tra ngay khi trả lời câu hỏi thực đơn. Không phụ thuộc duy nhất vào một Sentinel có thể bỏ sót thông tin an toàn.

```mermaid
flowchart TB
    A["Tin nhắn mới"] --> L["Xác thực tài khoản<br/>Lưu message và sự kiện"]
    L --> R{"Cần áp dụng ngay?<br/>Dị ứng, ràng buộc, yêu cầu xóa"}
    R -->|Có hoặc chưa rõ| V["Xác minh / hỏi lại nếu cần"]
    V --> W["Ghi đồng bộ hoặc áp dụng<br/>ràng buộc tạm thời an toàn"]
    W --> C["Conversation Agent"]
    R -->|Không khẩn cấp| Q[("Queue bền vững")]
    R -->|Không khẩn cấp| C
    Q --> S["Sentinel theo lô"]
    S --> M["Memory Manager"]
    M --> D[("Memory store")]
    W -->|Cập nhật khi phù hợp| D
    D --> RET["Lấy ký ức còn hiệu lực"]
    RET --> C
    C --> O["Câu trả lời"]
    classDef urgent fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef process fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef store fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef queue fill:#fef3c7,stroke:#d97706,color:#78350f
    class R,V,W urgent
    class A,L,S,M,RET,C,O process
    class D store
    class Q queue
```

Đối với ràng buộc quan trọng, ưu tiên áp dụng thông tin của lượt chat hiện tại trong khi cập nhật kho dữ liệu. Với thông tin mơ hồ, không tự biến suy đoán thành sự thật đã xác nhận; hỏi làm rõ và tránh đưa ra thực đơn khi chưa giải quyết được rủi ro. Yêu cầu xóa cần vô hiệu hóa dữ kiện trước khi cho phép truy hồi tiếp, ngay cả khi việc dọn các bản sao cần xử lý nền.

> [!WARNING] Thông tin an toàn
> Không được hy sinh khả năng nhận diện dị ứng để giảm chi phí gọi Manager. Cũng không mặc định mọi người trong một gia đình có cùng ràng buộc. Nếu chưa biết ai sẽ ăn món đó hoặc dữ kiện mâu thuẫn, cần làm rõ trước khi đưa ra gợi ý liên quan.

### 5.4. Từ in-memory sang persistence trong LangGraph

`InMemorySaver` và `InMemoryStore` hữu ích để phát triển hoặc thử nghiệm, nhưng lưu trong tiến trình. Khi cần khôi phục dữ liệu sau restart, phải chọn backend bền vững. LangGraph hỗ trợ hai khái niệm bổ sung nhau: checkpointer cho graph state theo `thread_id` và store cho dữ liệu ứng dụng có thể dùng giữa các thread.

Cài các thành phần PostgreSQL cho LangGraph:

```bash
pip install langgraph langgraph-checkpoint-postgres "psycopg[binary,pool]"
```

Ví dụ cách kết nối với graph builder đã được xây dựng:

```python
import os
from langgraph.checkpoint.postgres import PostgresSaver
from langgraph.store.postgres import PostgresStore

def run_agent(builder, state, thread_id: str):
    db_uri = os.environ["DATABASE_URL"]
    with (
        PostgresSaver.from_conn_string(db_uri) as checkpointer,
        PostgresStore.from_conn_string(db_uri) as store,
    ):
        # Khởi tạo schema lần đầu; production nên quản lý qua migration.
        checkpointer.setup()
        store.setup()

        graph = builder.compile(
            checkpointer=checkpointer,
            store=store,
        )
        return graph.invoke(
            state,
            {"configurable": {"thread_id": thread_id}},
        )
```

Đoạn code tập trung vào cấu hình persistence, chưa phải agent chạy độc lập: `builder` là graph đã định nghĩa node/edge, `state` là input tương thích, và `DATABASE_URL` phải trỏ tới PostgreSQL đã được cấu hình. Ứng dụng cần kiểm tra quyền sở hữu thread từ phía server trước khi gọi hàm; `thread_id` không phải bằng chứng xác thực. Trong triển khai thật, quản lý vòng đời kết nối và graph ở cấp ứng dụng thay vì khởi tạo schema mỗi lượt gọi.

![So sánh memory trong một thread với dữ liệu dài hạn được quản lý ngoài thread](https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/69cbaf45765e3cf29f5ff10a_Long-term-memory-blog-post--3-.png "LangGraph long-term memory — LangChain")

*Hình 2. Bộ nhớ ngắn hạn và dài hạn trong kiến trúc LangGraph. Nguồn: [Launching Long-Term Memory Support in LangGraph](https://www.langchain.com/blog/launching-long-term-memory-support-in-langgraph).*

Tham khảo trực tiếp [Persistence](https://docs.langchain.com/oss/python/langgraph/persistence) và [Memory](https://docs.langchain.com/oss/python/langgraph/add-memory) để biết cách tích hợp với graph cụ thể.

### 5.5. Thiết kế dữ liệu và truy hồi chọn lọc

Một bản ghi cần quản lý nhiều hơn nội dung văn bản.

| Trường | Ví dụ | Ý nghĩa |
|---|---|---|
| `memory_id` | `m_031` | ID ổn định của bản ghi |
| `user_id` | `u_001` | Tài khoản sở hữu |
| `subject_id` | `daughter_01` | Thành viên cụ thể trong gia đình |
| `category` | `allergy` | Nhóm dữ kiện |
| `fact_key` | `milk` | Khóa dữ kiện đã chuẩn hóa |
| `value` | `{"reported_allergy": true}` | Nội dung có cấu trúc |
| `status` | `active` | Đang hiệu lực, đã thay thế hoặc bị xóa |
| `confirmation_status` | `confirmed_by_user` | Mức độ xác nhận của người dùng, không đồng nghĩa chẩn đoán y khoa |
| `version` | `3` | Phiên bản phục vụ cập nhật nhất quán |
| `source_message_id` | `msg_528` | Tham chiếu nguồn của dữ kiện |
| `updated_at` | Thời điểm cập nhật | Phục vụ kiểm tra dữ liệu mới nhất |

```mermaid
erDiagram
    ACCOUNT ||--o{ THREAD : "so huu"
    ACCOUNT ||--o{ SUBJECT : "quan ly"
    THREAD ||--o{ MESSAGE : "chua"
    THREAD ||--o{ CHECKPOINT : "luu state"
    MESSAGE ||--o{ MEMORY_EVENT : "phat sinh"
    ACCOUNT ||--o{ MEMORY : "so huu"
    SUBJECT ||--o{ MEMORY : "co du kien"
    MESSAGE |o--o{ MEMORY : "dan chung"
    MEMORY ||--o| MEMORY_EMBEDDING : "lap chi muc"
```

Mô hình trên là thiết kế khái niệm: checkpoint và bản ghi ứng dụng có thể dùng chung backend, embedding là dữ liệu dẫn xuất tùy chọn. Mọi quan hệ thực tế phải ràng buộc đúng tài khoản; quan hệ nguồn có thể bỏ hoặc ẩn danh theo chính sách xóa.

Khi kho mới có ít dữ kiện, truy vấn SQL theo các trường có cấu trúc thường đủ. Khi kho lớn, bổ sung embedding để chọn ký ức mềm theo nghĩa — chẳng hạn một yêu cầu về bữa sáng có thể khớp ký ức về món ưa thích dù từ ngữ không giống nhau.

| Phương pháp | Câu hỏi trả lời tốt | Giới hạn |
|---|---|---|
| Lọc metadata | Bản ghi có thuộc đúng user, đúng subject, đúng category và còn hiệu lực không? | Không tự hiểu các cách diễn đạt gần nghĩa. |
| Tìm kiếm từ khóa | Ký ức nào chứa thuật ngữ được tìm? | Có thể bỏ lỡ từ đồng nghĩa. |
| Vector search | Ký ức nào có biểu diễn ngữ nghĩa tương tự yêu cầu? | Có thể trả về kết quả gần nghĩa nhưng sai nhiệm vụ hoặc bỏ sót nếu tìm xấp xỉ. |
| Hybrid retrieval | Kết hợp điều kiện cứng với xếp hạng ngữ nghĩa hoặc từ khóa | Cần thiết kế luồng, đo recall và kiểm tra quyền truy cập. |

Một cách đánh giá độ gần giữa hai embedding là cosine similarity:

$$
\operatorname{cos\_sim}(\mathbf q,\mathbf v)
=\frac{\mathbf q\cdot\mathbf v}{\|\mathbf q\|\|\mathbf v\|}
$$

Trong đó $\mathbf q$ là vector truy vấn, $\mathbf v$ là vector ký ức; cả hai phải khác vector không. Điểm càng cao thường thể hiện hướng của hai vector càng giống nhau, nhưng không chứng minh dữ kiện đúng, mới nhất hay thuộc người dùng hiện tại.

```mermaid
flowchart TB
    A["Yêu cầu mới"] --> U["Xác thực và xác định người sẽ ăn"]
    U --> B["Scope: user_id + subject_id<br/>+ status active"]
    B --> C["Truy vấn bắt buộc<br/>Dị ứng và ràng buộc"]
    B --> D["Truy vấn ứng viên mềm<br/>Sở thích, thói quen"]
    D --> V["Xếp hạng theo mức liên quan<br/>Metadata + vector hoặc từ khóa"]
    V --> T["Chọn top-k theo ngân sách token"]
    C --> J["Hợp nhất, kiểm tra mâu thuẫn"]
    T --> J
    J --> X{"Đủ dữ kiện an toàn?"}
    X -->|Có| P["Context cho Conversation Agent"]
    X -->|Chưa| Q["Hỏi lại hoặc tránh gợi ý rủi ro"]
    classDef hard fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef soft fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef done fill:#dcfce7,stroke:#16a34a,color:#14532d
    class C,J,X,Q hard
    class A,U,B,D,V,T soft
    class P done
```

**Ràng buộc cứng** phải được truy vấn đầy đủ theo phạm vi cần thiết, không phải chỉ những bản ghi đứng trong top-k. Với ký ức mềm, top-k giúp giảm token và nhiễu. Khi người dùng hỏi số người trong nhà, ưu tiên `attribute`; khi hỏi món ăn, truy vấn mọi ràng buộc phù hợp rồi mới thêm sở thích.

Với PostgreSQL, có thể dùng [pgvector](https://github.com/pgvector/pgvector) để triển khai vector search. pgvector hỗ trợ truy vấn láng giềng chính xác và chỉ mục xấp xỉ như HNSW, IVFFlat. Tìm kiếm xấp xỉ thường có đánh đổi giữa tốc độ và recall; không dùng nó làm con đường duy nhất để lấy dữ kiện an toàn.

Ví dụ giả sử bảng `memories` có các trường ở trên và ứng dụng đã xác minh danh sách người ăn. Truy vấn ràng buộc bắt buộc bằng tham số PostgreSQL:

```sql
SELECT memory_id, subject_id, category, fact_key, value,
       confirmation_status, version
FROM memories
WHERE user_id = $1
  AND subject_id = ANY($2::text[])
  AND status = 'active'
  AND category IN ('allergy', 'dietary_restriction');
```

`$1` là user ID lấy từ phiên xác thực, `$2` là mảng subject ID được xác minh và dùng kiểu phù hợp với schema. Không nội suy giá trị trực tiếp vào SQL. Truy vấn trả cả dữ kiện còn chờ xác nhận để bước kiểm tra rủi ro có thể hỏi lại, thay vì âm thầm bỏ qua.

Nếu có bảng hoặc cột embedding phù hợp, có thể chọn các sở thích liên quan bằng khoảng cách cosine của pgvector:

```sql
SELECT memory_id, subject_id, fact_key, value
FROM memories
WHERE user_id = $1
  AND subject_id = ANY($2::text[])
  AND status = 'active'
  AND category = 'preference'
  AND embedding IS NOT NULL
ORDER BY embedding <=> $3::vector
LIMIT 5;
```

Ví dụ yêu cầu PostgreSQL đã cài extension pgvector và có cột embedding đúng kích thước với model sinh vector. Toán tử `<=>` biểu diễn khoảng cách cosine (giá trị nhỏ hơn thường gần hơn). Các điều kiện scope phải được kiểm tra tại backend và trong cơ chế phân quyền; có thể bổ sung [Row-Level Security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) làm lớp bảo vệ ở database. Chỉ lọc metadata không thay thế xác thực và phân quyền.

> [!TIP] Bắt đầu đơn giản
> Dùng dữ liệu cấu trúc và index theo user/category/status trước. Chỉ bổ sung vector index khi thực nghiệm cho thấy tìm kiếm ngữ nghĩa thực sự giúp chất lượng hoặc tốc độ.

## 6. Giải thích chi tiết: Độ bền, độ chính xác và quyền riêng tư

### 6.1. Lưu sự kiện bền vững và xử lý retry

Nếu API ghi lịch sử thành công nhưng dừng trước khi gửi sự kiện sang queue, Memory Agent có thể không bao giờ xử lý tin nhắn đó. Nếu gửi queue trước khi database commit, worker có thể đọc một sự kiện mà dữ liệu liên quan chưa thực sự tồn tại.

**Transactional outbox** giải quyết khoảng hở giữa ghi database và phát sự kiện bằng cách ghi cả message và bản ghi outbox trong cùng một transaction. Một relay đọc các bản ghi đã commit để chuyển sự kiện sang hàng đợi.

```mermaid
sequenceDiagram
    autonumber
    participant A as Chat API
    participant D as PostgreSQL
    participant R as Outbox relay
    participant Q as Queue
    participant W as Memory worker
    A->>D: BEGIN
    A->>D: INSERT message và outbox event
    A->>D: COMMIT
    D-->>A: Ghi thành công
    R->>D: Đọc sự kiện đã commit
    R->>Q: Publish event_id
    Q-->>R: Xác nhận đã nhận
    R->>D: Đánh dấu đã gửi
    Q->>W: Giao sự kiện
    W->>D: Ghi thay đổi ký ức và processed_event cùng transaction
    D-->>W: Commit
    W-->>Q: ACK sau commit
```

Nếu relay hoặc worker gặp lỗi ở khoảng giữa các bước, sự kiện có thể được gửi lại. Vì vậy cần **idempotency**: dùng `event_id` ổn định, kiểm tra đã xử lý và bảo đảm cập nhật ký ức cùng dấu xử lý trong một transaction phù hợp. Retry hữu hạn với backoff và khu vực sự kiện lỗi (dead-letter queue) giúp tránh lặp vô hạn. Event đến sai thứ tự phải được phát hiện bằng version hoặc thứ tự nguồn; không để sự kiện cũ ghi đè giá trị mới.

![Kiến trúc Transactional Outbox sử dụng database, tiến trình đọc sự kiện và message queue](https://docs.aws.amazon.com/images/prescriptive-guidance/latest/cloud-design-patterns/images/guide-img/48f618e4-d8ad-490f-982b-7b304dbf76c9/images/506e16e3-b26d-4067-b13e-d800bfaca7e0.png "Transactional outbox — AWS Prescriptive Guidance")

*Hình 3. Outbox tách sự kiện đã commit khỏi bước gửi queue. Ví dụ AWS dùng dịch vụ đặt chuyến bay và thanh toán; cùng nguyên lý có thể áp dụng cho Chat API và Memory Worker. Nguồn: [Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html).*

Độ bền cũng phụ thuộc vào cấu hình database, ổ đĩa, backup và khả năng restore. Có database không đồng nghĩa mọi kịch bản mất dữ liệu đã được giải quyết. Cần thử restart tiến trình, lỗi mạng, retry, sự kiện trùng và khôi phục backup.

### 6.2. Đánh giá chất lượng và độ trễ

Một Sentinel rẻ có thể giảm lời gọi Manager nhưng cũng có thể tăng số dữ kiện bị bỏ sót. Để đánh giá, sử dụng tập test có nhãn ở từng nhóm ký ức và hội thoại nhiều phiên.

| Chỉ số | Cách tính hoặc đo | Ý nghĩa |
|---|---|---|
| Sentinel recall | $TP/(TP+FN)$ | Tỷ lệ tin nhắn thực sự đáng nhớ được chuyển tiếp |
| Sentinel precision | $TP/(TP+FP)$ | Tỷ lệ tin nhắn chuyển tiếp thực sự đáng nhớ |
| Recall dị ứng | Số dữ kiện dị ứng cần lưu được xử lý đúng / tổng số dữ kiện dị ứng cần lưu | Đo riêng khả năng ghi nhận dữ kiện quan trọng |
| Retrieval Recall@k | Số ký ức liên quan có trong top-k / tổng số ký ức liên quan | Khả năng truy hồi ký ức mềm |
| Chi phí mỗi lượt | Tổng chi phí memory / số lượt chat được đo | So sánh với ngân sách sản phẩm |
| Độ trễ p95 trả lời | Phân vị 95 của thời gian từ yêu cầu đến phản hồi | Trải nghiệm của nhóm yêu cầu chậm |
| Độ trễ p95 ghi nhớ | Phân vị 95 từ lúc nhận sự kiện đến khi ký ức sẵn sàng | Đo độ mới dữ liệu, đặc biệt khi xử lý nền |
| Tỷ lệ trùng | Số bản ghi trùng ngữ nghĩa không mong muốn / tổng bản ghi được kiểm tra | Phát hiện retry lỗi hoặc deduplication kém |
| Vi phạm scope | Số lần đọc/ghi sai tài khoản hoặc subject không được phép | Chỉ số an toàn, mục tiêu không có vi phạm |

$TP$ là tin nhắn đáng nhớ được phát hiện đúng, $FP$ là tin nhắn bị chuyển tiếp nhầm, $FN$ là tin nhắn đáng nhớ bị bỏ sót. Tính riêng theo nhóm giúp tránh tình trạng recall tổng cao nhưng recall của nhóm quan trọng thấp. Nếu mẫu số bằng 0, báo không áp dụng thay vì tự gán kết quả.

Không đánh giá truy hồi chỉ bằng số lượng kết quả trả về: cần kiểm tra recall của ràng buộc bắt buộc và câu trả lời cuối. Kiểm thử thực đơn khi vừa có dị ứng mới, khi đổi sở thích và khi một ký ức bị xóa.

### 6.3. Quyền riêng tư và vòng đời của ký ức

Dữ liệu gia đình, thông tin sức khỏe tự khai và chế độ ăn cần được bảo vệ. Thiết kế nên có chính sách mục đích lưu trữ, sự đồng ý phù hợp, kiểm soát truy cập, giới hạn thời gian lưu và chức năng để người dùng xem, điều chỉnh hoặc xóa ký ức.

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Active: Xac minh va chap nhan luu
    Pending --> Rejected: Khong du dieu kien
    Active --> Superseded: Thay bang phien ban moi
    Active --> DeletionPending: Yeu cau quen
    Superseded --> DeletionPending: Don ban sao cu
    DeletionPending --> Purged: Hoan tat xu ly theo chinh sach
    Rejected --> [*]
    Purged --> [*]
```

`Pending` không phải một khẳng định chắc chắn; `Active` là bản đang hiệu lực; `Superseded` là phiên bản cũ; `DeletionPending` phải bị loại khỏi truy hồi ngay cả khi quy trình dọn dữ liệu chưa hoàn tất.

Khi người dùng yêu cầu quên một dữ kiện:

1. Xác thực người yêu cầu và phạm vi được xóa.
2. Vô hiệu hóa hoặc xóa bản ghi đang hiệu lực để không thể truy hồi tiếp.
3. Xử lý các phần dữ liệu dẫn xuất như embedding, search index, cache, bản tóm tắt, checkpoint hoặc log có chứa dữ kiện theo chính sách lưu giữ.
4. Ngăn worker retry, sự kiện chậm hoặc replay lịch sử tạo lại dữ kiện đã được yêu cầu quên, chẳng hạn dùng dấu xóa/version phù hợp với chính sách.
5. Theo dõi xử lý bản sao lưu theo chính sách và bảo đảm quy trình restore không làm dữ kiện đã xóa xuất hiện trở lại. Không tuyên bố đã xóa mọi bản sao khi chưa kiểm chứng.

> [!NOTE]
> Các trạng thái và biện pháp này là đề xuất kiến trúc. Chúng không khẳng định prototype Sentinel–Manager đã triển khai đầy đủ persistence, vector search, phân quyền hay quy trình xóa.

## 7. Ví dụ minh họa: Tính chi phí của ba kiến trúc

### 7.1. Dữ kiện giả định

Một trợ lý nhận $N=10\,000$ tin nhắn/ngày, trong đó giả sử 10% được Sentinel chuyển cho Manager. Dùng **đơn vị chi phí quy ước (ĐVCP)**, không phải USD, VNĐ hay bảng giá API thực tế.

| Tham số | Ký hiệu | Giá trị |
|---|---|---:|
| Tổng tin nhắn/ngày | $N$ | 10.000 |
| Tỷ lệ chuyển tiếp | $p$ | 0,10 |
| Chi phí cố định của một lần gọi Sentinel | $a$ | 0,12 ĐVCP |
| Chi phí biến đổi theo mỗi tin nhắn khi lọc | $b$ | 0,08 ĐVCP |
| Chi phí trung bình một lần gọi Manager | $c_M$ | 5 ĐVCP |
| Kích thước lô giả định | $k$ | 5 |

Các chi phí được chọn để minh họa phép tính. Giả sử các lô đều đầy, số ứng viên và độ chính xác không đổi, mỗi ứng viên cần một lần gọi Manager; chưa tính truy hồi, embedding, queue, database, retry, các luồng an toàn đồng bộ và chi phí Conversation Agent.

### 7.2. Phương án A: Gọi Manager cho mọi tin nhắn

$$
C_A=Nc_M=10\,000\times5=50\,000
\quad\text{ĐVCP/ngày}
$$

Cách này không cần Sentinel nhưng xử lý sâu cả các tin nhắn không có dữ kiện dài hạn.

### 7.3. Phương án B: Sentinel lọc từng tin nhắn

Số lần gọi Sentinel là $N$; số lần gọi Manager là $Np=1\,000$.

$$
\begin{aligned}
C_B&=N(a+b)+Npc_M\\
&=10\,000(0{,}12+0{,}08)+1\,000\times5\\
&=7\,000\quad\text{ĐVCP/ngày}
\end{aligned}
$$

Tỷ lệ giảm so với phương án A:

$$
\frac{50\,000-7\,000}{50\,000}\times100\%=86\%
$$

### 7.4. Phương án C: Sentinel lọc theo lô 5 tin nhắn

Chi phí cố định $a$ trả một lần cho mỗi lô, còn chi phí biến đổi $b$ vẫn tính trên số tin nhắn thực sự đưa vào model.

$$
\begin{aligned}
C_C&=\left\lceil\frac{N}{k}\right\rceil a+Nb+Npc_M\\
&=2\,000\times0{,}12+10\,000\times0{,}08+1\,000\times5\\
&=6\,040\quad\text{ĐVCP/ngày}
\end{aligned}
$$

Giảm 87,92% so với A và khoảng 13,71% so với B. Không được diễn giải rằng gom 5 tin nhắn sẽ làm tổng chi phí giảm 5 lần: phần token của tin nhắn và bước Manager vẫn cần trả.

### 7.5. Biểu đồ so sánh

| Kiến trúc | Lần gọi Sentinel | Lần gọi Manager | Tổng ĐVCP/ngày | Giảm so với A |
|---|---:|---:|---:|---:|
| A — Manager cho tất cả | 0 | 10.000 | 50.000 | 0% |
| B — Sentinel từng tin | 10.000 | 1.000 | 7.000 | 86,00% |
| C — Sentinel theo lô 5 | 2.000 | 1.000 | 6.040 | 87,92% |

```mermaid
xychart-beta
    title "Chi phí Memory Agent mỗi ngày (giả định)"
    x-axis ["A: Manager", "B: Từng tin", "C: Lô 5"]
    y-axis "ĐVCP/ngày" 0 --> 50000
    bar [50000, 7000, 6040]
```

Biểu đồ cột có gốc 0 để so sánh tổng chi phí. Lợi ích lớn nhất đến từ việc giảm lần gọi Manager, còn gom lô mang lại phần tiết kiệm bổ sung.

| Kích thước lô $k$ | 1 | 2 | 5 | 10 | 20 |
|---|---:|---:|---:|---:|---:|
| Tổng ĐVCP/ngày | 7.000 | 6.400 | 6.040 | 5.920 | 5.860 |

```mermaid
xychart-beta
    title "Chi phí theo các kích thước lô giả định"
    x-axis ["1", "2", "5", "10", "20"]
    y-axis "ĐVCP/ngày" 0 --> 8000
    bar [7000, 6400, 6040, 5920, 5860]
```

Các cột cho thấy lợi ích biên giảm dần khi tăng kích thước lô. Nhưng lô lớn có thể phải chờ lâu, tạo ngữ cảnh quá dài hoặc làm thay đổi recall. Kích thước lô thực tế phải được chọn dựa trên dữ liệu đo, không chỉ biểu đồ giả định. Nếu các lô được flush sớm theo timeout, số lần gọi có thể cao hơn $\lceil N/k\rceil$.

> [!NOTE]
> Hai biểu đồ dùng cú pháp Mermaid `xychart-beta`. Nếu trình đọc Markdown không hỗ trợ loại biểu đồ này, có thể đọc trực tiếp bảng số liệu hoặc chạy code Python bên dưới.

### 7.6. Tự kiểm tra bằng Python

```python
from math import ceil

N = 10_000
p = 0.10
fixed = 0.12
per_message = 0.08
manager = 5.0

def memory_cost(batch_size: int) -> float:
    if batch_size < 1:
        raise ValueError("batch_size phải >= 1")
    sentinel = ceil(N / batch_size) * fixed + N * per_message
    return sentinel + N * p * manager

baseline = N * manager
for k in (1, 2, 5, 10, 20):
    cost = memory_cost(k)
    saving = 100 * (1 - cost / baseline)
    print(f"k={k:2d}: {cost:,.0f} ĐVCP, giảm {saving:.2f}%")
```

Kết quả:

```text
k= 1: 7,000 ĐVCP, giảm 86.00%
k= 2: 6,400 ĐVCP, giảm 87.20%
k= 5: 6,040 ĐVCP, giảm 87.92%
k=10: 5,920 ĐVCP, giảm 88.16%
k=20: 5,860 ĐVCP, giảm 88.28%
```

Code vẽ biểu đồ bằng Matplotlib (chạy sau khối Python trên, cài `matplotlib` nếu chưa có). Biểu đồ được tạo khi người học chạy code, không cần file ảnh riêng trong bài:

```python
import matplotlib.pyplot as plt

labels = ["Manager only", "Sentinel per message", "Batch size = 5"]
values = [baseline, memory_cost(1), memory_cost(5)]

fig, ax = plt.subplots(figsize=(9, 4.8), layout="constrained")
bars = ax.bar(labels, values, color=["#64748b", "#2563eb", "#16a34a"])
ax.bar_label(bars, labels=[f"{v:,.0f}" for v in values], padding=5)
ax.set_title("Illustrative daily memory cost")
ax.set_ylabel("Cost units / day")
ax.set_ylim(0, 57_000)
ax.grid(axis="y", linestyle="--", alpha=0.3)
ax.set_axisbelow(True)
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

### 7.7. Khi tiết kiệm chi phí làm giảm chất lượng

Giả sử tập test có 100 tin nhắn đáng nhớ, trong đó 20 tin chứa dị ứng cần xử lý. Sentinel A tìm đúng 95 tin, gồm cả 20 tin dị ứng; Sentinel B cũng tìm đúng 95 tin nhưng chỉ tìm được 15 tin dị ứng.

| Chỉ số | Sentinel A | Sentinel B |
|---|---:|---:|
| Recall tổng | 95% | 95% |
| Recall nhóm dị ứng | 100% | 75% |
| Tin dị ứng bị bỏ sót | 0/20 | 5/20 |

Đây là ví dụ giả định để thấy tại sao recall tổng giống nhau không đồng nghĩa hai model đáng tin cậy như nhau. Kết quả 100% trên tập test nhỏ cũng không phải bảo đảm không bao giờ có lỗi trong production.

## 8. Thực hành

**Bài tự làm:** Thiết kế cơ chế ghi nhớ cho trợ lý nấu ăn nhận 20.000 tin nhắn/ngày. Giả sử 8% được chuyển cho Manager, một lần gọi Manager tốn 4 ĐVCP, chi phí cố định Sentinel là 0,10 ĐVCP/lần gọi, chi phí biến đổi là 0,05 ĐVCP/tin nhắn. So sánh:

- A: Sentinel lọc từng tin nhắn, Manager xử lý ứng viên ngay.
- B: Ghi sự kiện vào hàng đợi và Sentinel lọc theo lô 10 tin nhắn, Manager xử lý từng ứng viên.

Giả sử lô đầy, cùng số ứng viên và độ chính xác; không tính hạ tầng và luồng xử lý khẩn cấp.

### 8.1. Yêu cầu thực hiện

- [ ] Tính số lần gọi Sentinel và Manager cho từng phương án.
- [ ] Tính tổng chi phí và tỷ lệ giảm khi chuyển từ A sang B.
- [ ] Vẽ sơ đồ Mermaid cho hai luồng.
- [ ] Chỉ ra điểm có thể mất dữ kiện, cách retry và bảo vệ thứ tự cập nhật.
- [ ] Nêu cách bảo đảm dị ứng mới được áp dụng cho thực đơn ngay trong lượt chat.
- [ ] Đề xuất ít nhất một chỉ số chi phí, một chỉ số chất lượng và một chỉ số độ trễ.
- [ ] Viết bốn kịch bản kiểm thử: restart, duplicate event, cross-user retrieval và xóa ký ức.

### 8.2. Gợi ý kiểm tra kết quả

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Số ứng viên là $20\,000\times0{,}08=1\,600$.

$$
C_A=20\,000(0{,}10+0{,}05)+1\,600\times4=9\,400
$$

$$
C_B=2\,000\times0{,}10+20\,000\times0{,}05+1\,600\times4=7\,600
$$

Phương án B tiết kiệm $1\,800$ ĐVCP/ngày, tương ứng khoảng 19,15% so với A.

| Tiêu chí | A — Từng tin | B — Theo lô |
|---|---|---|
| Sentinel | 20.000 lần | 2.000 lần |
| Manager | 1.600 lần | 1.600 lần |
| Nguy cơ dữ kiện chưa được trích xuất | Thấp hơn nếu ghi ngay, nhưng vẫn phải xử lý lỗi gọi model/DB | Tồn tại trong thời gian chờ lô; giảm nguy cơ mất bằng lưu sự kiện bền vững |
| Độ trễ truy hồi | Ký ức có thể sẵn sàng sau lượt xử lý | Có thể trễ cho tới khi worker xử lý xong |
| Vận hành | Ít thành phần hơn | Cần outbox hoặc cơ chế tương đương, worker, retry, kiểm tra backlog |
| Thông tin an toàn | Áp dụng nội dung mới và xác minh trước trả lời | Tách đường xử lý khẩn cấp khỏi batch thường |

Kiểm thử nên dùng dữ kiện có nhãn để so sánh recall theo nhóm, đo chi phí thật và p95 thời gian ghi nhớ bên cạnh p95 thời gian trả lời. Không lựa chọn B chỉ dựa vào con số tiết kiệm.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Hậu quả | Cách tránh |
|---|---|---|
| Dùng RAM cho toàn bộ ký ức thực tế | Restart làm mất dữ liệu | Backend bền vững và kiểm thử restore |
| Đồng nhất transcript với ký ức dài hạn | Agent nạp lịch sử dài và khó xác định dữ kiện còn đúng | Tách message store, checkpoint và structured memory |
| Chỉ lưu cuối phiên | Phiên chưa đóng hoặc lỗi làm trễ trích xuất | Ghi sự kiện sớm, xử lý theo lô có timeout |
| Cho rằng retry bảo đảm xử lý đúng một lần | Ghi trùng hoặc ghi đè dữ kiện mới | Idempotency, transaction và kiểm tra version |
| Dùng một top-k vector cho mọi dữ kiện | Có thể thiếu ràng buộc an toàn | Truy vấn ràng buộc đầy đủ bằng điều kiện cứng |
| Dùng ID user do client hoặc model tự cung cấp để phân quyền | Truy hồi sai tài khoản | Xác thực từ server và kiểm tra scope trên mọi thao tác |
| Tin rằng xóa ở UI là đã quên | Cache hoặc worker có thể tái tạo ký ức | Vô hiệu hóa, dọn bản sao và kiểm tra replay |
| Chỉ tối ưu số lần gọi model | Recall nhóm quan trọng có thể giảm | Theo dõi chi phí cùng chất lượng và độ trễ |
| Cho rằng mọi lô đều đầy | Dự toán chi phí quá lạc quan | Đo phân bố kích thước lô và số lần flush thực tế |

## 10. Giải thích bằng lời của bạn

Không nhìn lại bài, hãy trả lời:

- Vì sao một agent có lịch sử hội thoại vẫn có thể không có bộ nhớ dài hạn hữu ích?
- Một dữ kiện có thể được ghi bền vững dưới dạng sự kiện trước khi được trích xuất thành ký ức như thế nào?
- Khi nào top-k vector có ích, và khi nào không được dùng top-k để loại bớt dữ kiện?
- Vì sao hai hệ thống có cùng recall tổng lại có thể khác nhau về an toàn?
- Bạn sẽ chứng minh thế nào rằng một ký ức đã bị xóa không xuất hiện trở lại?

## 11. Câu hỏi ôn tập

*Phần này gồm 10 câu trắc nghiệm và 8 câu đúng/sai, tiếp theo là 2 câu tự luận ngắn. Mỗi câu trắc nghiệm có một đáp án tốt nhất. Tự trả lời trước khi xem giải thích.*

### Câu 1

Người dùng có thể mở lại cuộc trò chuyện cũ, nhưng khi tạo thread mới thì agent không nhớ sở thích. Điều nào mô tả đúng tình trạng này?

A. Lưu lịch sử đồng nghĩa đã truy hồi được mọi ký ức dài hạn.  
B. Hệ thống có thể đã lưu lịch sử nhưng chưa xây dựng hoặc chưa truy hồi kho ký ức dùng qua thread.  
C. Checkpoint tự biến mọi tin nhắn thành dữ kiện đã xác nhận.  
D. Phải bỏ database để agent có thể nhớ được sở thích.

**Đáp án:** B. **Giải thích:** Lưu tin nhắn chỉ hỗ trợ xem lại dữ liệu; ký ức dài hạn cần logic trích xuất, lưu trữ và truy hồi. A và C đánh đồng các lớp, D không giải quyết vấn đề.

### Câu 2

Lợi ích trực tiếp của việc xét ký ức sau mỗi tin nhắn là gì?

A. Không cần xử lý retry.  
B. Không cần xác thực tài khoản.  
C. Mọi dữ kiện đều tự động đúng.  
D. Dữ kiện có thể được xem xét sớm, thay vì chờ phiên kết thúc.

**Đáp án:** D. **Giải thích:** Xét sớm rút ngắn thời gian dữ kiện chưa được trích xuất. A, B, C không phải bảo đảm của chiến lược này.

### Câu 3

Khi dùng vector store cho ký ức dài hạn, cách thiết kế phù hợp nhất là gì?

A. Lọc phạm vi tài khoản và trạng thái, truy vấn đầy đủ ràng buộc cứng, sau đó xếp hạng các ký ức mềm.  
B. Lấy năm kết quả gần nghĩa nhất trong mọi tài khoản.  
C. Tìm vector có điểm cao nhất rồi mặc định ký ức đúng.  
D. Thay mọi dữ liệu có cấu trúc bằng embedding.

**Đáp án:** A. **Giải thích:** Vector hữu ích để tìm thông tin gần nghĩa, còn scope, hiệu lực và ràng buộc bắt buộc phải được kiểm soát độc lập. B lộ dữ liệu, C và D bỏ qua các kiểm tra cần thiết.

### Câu 4

Trong cơ chế chỉ xử lý cuối phiên mà không lưu sự kiện để phục hồi, nguy cơ lớn là gì?

A. Worker luôn nhận hai bản ghi.  
B. Mọi prompt trở nên ngắn hơn.  
C. Phiên kết thúc bất thường có thể làm dữ kiện chưa được lưu vào kho ký ức.  
D. Database bắt buộc có vector index.

**Đáp án:** C. **Giải thích:** Trì hoãn xử lý tạo khoảng thời gian dễ mất dữ kiện nếu không có cơ chế phục hồi. A, B, D không phải hậu quả tất yếu.

### Câu 5

Đâu là bộ chỉ số phù hợp để đánh giá Memory Agent khi tối ưu chi phí?

A. Chỉ số lượng lời gọi Sentinel.  
B. Chi phí, recall theo nhóm, độ trễ và tỷ lệ ký ức trùng.  
C. Số dòng prompt và kích thước font.  
D. Chỉ số vector được tạo mỗi ngày.

**Đáp án:** B. **Giải thích:** Tối ưu toàn hệ thống phải kiểm tra chất lượng và độ trễ cùng chi phí. Các phương án còn lại chỉ phản ánh một phần hoặc không đo được chất lượng.

### Câu 6

Giả sử 10.000 tin nhắn, 10% được chuyển Manager, chi phí Sentinel cho mỗi tin là 0,2 ĐVCP và Manager là 5 ĐVCP. Tổng chi phí là bao nhiêu?

A. 2.000 ĐVCP.  
B. 5.000 ĐVCP.  
C. 50.000 ĐVCP.  
D. 7.000 ĐVCP.

**Đáp án:** D. **Giải thích:** Sentinel tốn 10.000 × 0,2 = 2.000; Manager tốn 1.000 × 5 = 5.000. A và B chỉ tính một thành phần, C là gọi Manager cho tất cả.

### Câu 7

Transactional outbox giúp giải quyết vấn đề nào?

A. Embedding không có đủ số chiều.  
B. Model không biết cách sinh câu trả lời.  
C. Database ghi thành công nhưng việc phát sự kiện sang queue có thể thất bại.  
D. Người dùng không biết viết SQL.

**Đáp án:** C. **Giải thích:** Outbox lưu sự kiện cùng transaction với dữ liệu nghiệp vụ để relay có thể phát sau commit. Các phương án khác không liên quan tới lỗi dual write.

### Câu 8

Một worker gặp lỗi sau khi đã commit ký ức nhưng trước khi ACK queue. Khi sự kiện được giao lại, nên xử lý thế nào?

A. Kiểm tra event_id đã xử lý và tránh lặp lại thay đổi đã commit.  
B. Tạo ký ức mới bất kể trạng thái.  
C. Xóa toàn bộ lịch sử của người dùng.  
D. Bỏ qua mọi sự kiện mới từ tài khoản đó.

**Đáp án:** A. **Giải thích:** Idempotency cho phép retry mà không lặp tác dụng phụ; B gây trùng, C và D phá hủy dữ liệu hoặc bỏ sót sự kiện không liên quan.

### Câu 9

Khi một người dùng vừa báo con gái dị ứng sữa và ngay lập tức yêu cầu món ăn cho con, chọn thiết kế nào?

A. Đợi đủ một lô lớn rồi mới xem xét câu nói về dị ứng.  
B. Chỉ áp dụng sở thích có điểm vector cao nhất.  
C. Luôn ưu tiên thông tin từ phiên cũ nếu có mâu thuẫn.  
D. Xem xét thông tin hiện tại ngay, kiểm tra các ràng buộc và hỏi làm rõ khi cần trước khi gợi ý.

**Đáp án:** D. **Giải thích:** Thay đổi liên quan đến an toàn không nên bị trì hoãn theo batch thông thường. A, B, C đều có thể bỏ sót thông tin quan trọng hoặc dùng dữ liệu cũ.

### Câu 10

Trong ví dụ 20 tin dị ứng cần lưu, Sentinel phát hiện đúng 15 tin. Recall của nhóm dị ứng là bao nhiêu?

A. 20%.  
B. 75%.  
C. 95%.  
D. 100%.

**Đáp án:** B. **Giải thích:** Recall bằng 15/20 = 75%. A không phải tỷ lệ phát hiện đúng, C có thể là recall tổng trong ví dụ khác, D đòi hỏi tìm đủ 20 tin.

### Câu 11

Đúng hay sai: “Dùng checkpointer lưu state theo thread và dùng store lưu dữ kiện qua nhiều thread là hai chức năng bổ sung nhau.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Checkpointer lưu trạng thái thực thi, còn long-term store quản lý dữ liệu ứng dụng vượt qua phạm vi một thread.

### Câu 12

Đúng hay sai: “Khi dùng batch 5, tổng chi phí phải giảm đúng 5 lần.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Chỉ một số chi phí cố định theo lời gọi được chia sẻ. Token, Manager và hạ tầng vẫn phát sinh chi phí.

### Câu 13

Đúng hay sai: “Một hàng đợi bền vững nên có cơ chế xử lý khi đủ kích thước lô hoặc hết thời gian chờ.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Ngưỡng kích thước tiết kiệm lời gọi; timeout bảo đảm tin nhắn của người dùng ít hoạt động không bị chờ mãi.

### Câu 14

Đúng hay sai: “Ký ức bị xóa ở giao diện vẫn có thể được truy hồi từ cache vì người dùng không nhìn thấy bản ghi đó nữa.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Hệ thống phải loại ký ức khỏi truy hồi và xử lý cache, index cùng các bản sao liên quan theo chính sách. Không nhìn thấy trên UI không có nghĩa đã quên.

### Câu 15

Đúng hay sai: “Nếu ràng buộc dị ứng có điểm tương đồng vector thấp, có thể bỏ qua khi chuẩn bị thực đơn cho người có dị ứng đã xác nhận.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Dị ứng là ràng buộc bắt buộc theo người ăn, không phụ thuộc thứ hạng ngữ nghĩa của nó.

### Câu 16

Đúng hay sai: “Một transaction ghi đồng thời message và outbox event giúp tránh việc chỉ một trong hai bản ghi được commit.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Đặc tính nguyên tử của transaction giúp các thay đổi được commit cùng nhau hoặc rollback cùng nhau. Việc publish queue sau đó vẫn cần retry và idempotency.

### Câu 17

Đúng hay sai: “Chỉ cần recall tổng đạt 95% thì không cần đánh giá riêng dữ kiện dị ứng.”

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Recall tổng có thể che giấu tỷ lệ bỏ sót cao ở nhóm ít xuất hiện nhưng quan trọng.

### Câu 18

Đúng hay sai: “Dữ liệu thuộc người dùng khác không được phép đưa vào prompt dù semantic score rất cao.”

A. Đúng  
B. Sai

**Đáp án:** A. **Giải thích:** Phạm vi người dùng và quyền truy cập là điều kiện cứng; điểm ngữ nghĩa không cấp quyền sử dụng dữ liệu.

### Câu 19

Vì sao việc lưu sự kiện ngay nhưng xử lý ký ức theo lô có thể giảm nguy cơ mất dữ kiện hơn việc chỉ chạy cuối phiên?

**Đáp án:** Sự kiện được lưu bền vững ngay khi nhận nên worker có thể tiếp tục từ dữ liệu tồn đọng sau lỗi hoặc restart. Batch trì hoãn trích xuất chứ không nhất thiết trì hoãn lưu thông tin đầu vào; cần retry và idempotency để thực hiện đầy đủ.

### Câu 20

Hãy mô tả quy trình truy hồi phù hợp khi người dùng yêu cầu lập thực đơn mới cho gia đình.

**Đáp án:** Xác thực tài khoản, xác định những người ăn, truy vấn đầy đủ dị ứng và ràng buộc còn hiệu lực theo phạm vi đó, tìm các sở thích có liên quan và chọn số lượng phù hợp ngân sách token, kiểm tra mâu thuẫn và hỏi lại nếu chưa đủ thông tin an toàn. Không dùng dữ liệu đã xóa hoặc thuộc tài khoản khác.

## 12. Luyện thêm

```quiz
title: Luyện thêm — Persistence và chi phí bộ nhớ
questions:
  - type: fill_blank
    prompt: "Với 100 dữ kiện cần lưu và phát hiện đúng 90, recall bằng ___%."
    blanks: [["90"]]
    explanation: "Recall = 90/100 × 100% = 90%."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp quy trình ghi sự kiện và xử lý retry theo thiết kế outbox."
    items: ["Ghi message và outbox cùng transaction", "Commit database", "Relay gửi event sang queue", "Worker kiểm tra event_id và cập nhật ký ức", "ACK sau khi ghi thành công"]
  - type: matching
    prompt: "Ghép thành phần kiến trúc với nhiệm vụ."
    pairs:
      - { left: "Message store", right: "Lưu lời thoại nguyên bản" }
      - { left: "Checkpointer", right: "Lưu snapshot state theo thread" }
      - { left: "Memory Manager", right: "Trích xuất và quản lý dữ kiện" }
      - { left: "Vector search", right: "Xếp hạng ứng viên gần nghĩa" }
      - { left: "Idempotency", right: "Xử lý lại không gây lặp tác dụng phụ" }
  - type: single
    prompt: "Chi phí lọc theo lô trong đoạn code là bao nhiêu?"
    code: "from math import ceil\nN, k = 100, 5\nprint(round(ceil(N / k) * 0.12 + N * 0.08, 2))"
    codeLanguage: python
    options:
      - { id: A, text: "10.4" }
      - { id: B, text: "20.0" }
      - { id: C, text: "2.4" }
      - { id: D, text: "8.0" }
    answer: A
    explanation: "20 lời gọi × 0,12 + 100 tin × 0,08 = 10,4 ĐVCP."
    difficulty: medium
  - type: multiple
    prompt: "Những hành động nào giúp giảm nguy cơ tái xuất hiện ký ức đã xóa? Chọn tất cả phương án đúng."
    options:
      - { id: A, text: "Vô hiệu hóa bản ghi để retrieval không lấy được" }
      - { id: B, text: "Chỉ ẩn bản ghi khỏi giao diện" }
      - { id: C, text: "Dọn các embedding và cache tương ứng theo chính sách" }
      - { id: D, text: "Ngăn sự kiện cũ hoặc replay tạo lại dữ kiện đã quên" }
    answer: [A, C, D]
    explanation: "Xóa có hiệu lực phải tác động cả nguồn dữ liệu, dữ liệu dẫn xuất và luồng tái xử lý."
    difficulty: medium
```

## 13. Tổng kết

- **Persistence:** lưu lịch sử, state và ký ức bằng các lớp chức năng phù hợp; sử dụng backend bền vững và kiểm thử phục hồi.
- **Sentinel–Manager:** dùng tầng lọc nhẹ để giảm xử lý sâu không cần thiết, nhưng đo tỷ lệ bỏ sót ở từng nhóm.
- **Batching:** chia sẻ chi phí cố định và thêm ngữ cảnh, đổi lại thời gian chờ và độ phức tạp vận hành.
- **Hybrid processing:** ưu tiên dữ kiện an toàn cần dùng ngay; xử lý nền phù hợp với thông tin ít khẩn cấp hơn.
- **Retrieval:** giới hạn đúng tài khoản và trạng thái, áp dụng ràng buộc cứng đầy đủ trước khi chọn top-k ký ức mềm.
- **Reliability:** lưu sự kiện bền vững, thiết kế outbox, retry, idempotency, phát hiện sự kiện cũ và đo độ mới dữ liệu.
- **Privacy:** người dùng cần có quyền kiểm soát việc lưu, sửa và xóa; xử lý cả index, cache, bản sao và nguy cơ replay.

> [!SUMMARY] Điều cần nhớ
> Một hệ thống bộ nhớ tốt không phải hệ thống lưu nhiều ký ức nhất hoặc rẻ nhất, mà là hệ thống biết ghi đúng, giữ được dữ kiện khi gặp lỗi, truy hồi đúng đối tượng và áp dụng đúng thông tin vào thời điểm cần thiết.

## 14. Tài liệu tham khảo

1. [LangGraph — Persistence](https://docs.langchain.com/oss/python/langgraph/persistence): checkpointer, store và phạm vi của thread.
2. [LangGraph — Memory](https://docs.langchain.com/oss/python/langgraph/add-memory): thêm bộ nhớ ngắn và dài hạn, dùng PostgreSQL backend.
3. [LangChain — Launching Long-Term Memory Support in LangGraph](https://www.langchain.com/blog/launching-long-term-memory-support-in-langgraph): kiến trúc bộ nhớ qua nhiều cuộc hội thoại và hình 2.
4. [AWS Database Blog — Build durable AI agents with LangGraph and Amazon DynamoDB](https://aws.amazon.com/blogs/database/build-durable-ai-agents-with-langgraph-and-amazon-dynamodb/): cơ chế checkpoint, ví dụ backend bền vững và hình 1.
5. [AWS Prescriptive Guidance — Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html): xử lý dual write, sự kiện trùng và hình 3.
6. [pgvector](https://github.com/pgvector/pgvector): cosine distance, truy vấn có điều kiện, HNSW và IVFFlat.
7. [PostgreSQL — Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html): kiểm soát truy cập hàng dữ liệu ở database.
8. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html): cú pháp biểu đồ từ mã Markdown.

Các hình minh họa được nhúng từ website của nhà cung cấp và có đường dẫn bài viết đi kèm. Hình cần kết nối mạng khi hiển thị; nếu URL ngoài không còn khả dụng, các sơ đồ Mermaid và phần giải thích trong bài vẫn đầy đủ để học độc lập.
