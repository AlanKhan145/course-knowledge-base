---
id: ai-agent-memory--bai-02
title: "Bài 02. Kiến trúc Conversation Agent và Memory Agent"
description: "Thiết kế hệ thống trợ lý AI có hai luồng đọc và ghi bộ nhớ dài hạn, với truy hồi, trích xuất sự kiện và cập nhật có kiểm soát."
order: 2
difficulty: intermediate
language: vi
tags: [ai-agent, langgraph, langchain, long-term-memory, memory-agent, conversation-agent, architecture]
objectives:
  - Phân biệt trách nhiệm của Conversation Agent, Memory Sentinel và Memory Manager.
  - Thiết kế luồng đọc và ghi bộ nhớ dài hạn xuyên phiên.
  - Tổ chức sự kiện theo chủ thể, loại thông tin và giá trị.
  - Lựa chọn thao tác create, update, delete hoặc không thay đổi.
  - Phân tích chi phí prompt, lỗi đồng bộ, lỗi truy hồi và lỗi lưu trữ.
prerequisites:
  - Kiến thức cơ bản về LLM, prompt và lịch sử hội thoại.
  - Khái niệm bộ nhớ ngắn hạn, bộ nhớ dài hạn và truy hồi.
assessment: true
---

# Bài 02. Kiến trúc Conversation Agent và Memory Agent

> [!SUMMARY] Tóm tắt
> Một trợ lý AI có khả năng ghi nhớ lâu dài cần thực hiện hai nhiệm vụ riêng biệt: **Conversation Agent** trả lời người dùng bằng thông tin phù hợp, còn **Memory Agent** phát hiện, trích xuất và cập nhật những dữ kiện đáng lưu lại. Hai luồng dùng chung một kho ký ức nhưng có đầu vào, đầu ra và tiêu chí chất lượng khác nhau.

## 1. Tổng quan

Giả sử bạn đang xây dựng một trợ lý lập thực đơn cho gia đình. Trong cuộc trò chuyện đầu tiên, người dùng nói:

> Gia đình tôi có sáu người. Vợ tôi không ăn thịt, còn con gái út bị dị ứng sữa.

Ở một cuộc trò chuyện mới, người dùng chỉ hỏi: “Hãy lên thực đơn bữa tối cho cả nhà.”

Nếu hệ thống chỉ dựa vào tin nhắn hiện tại, nó không biết số lượng thành viên, chế độ ăn hay thông tin cần tránh. Nếu đưa toàn bộ lịch sử trò chuyện vào prompt, hệ thống lại phải xử lý nhiều thông tin không liên quan và tốn thêm token.

Bài toán cần giải quyết không chỉ là **lưu được ký ức**, mà còn là quyết định **nhớ điều gì, khi nào cập nhật và lấy ra thông tin nào để trả lời**.

| Nhiệm vụ | Ví dụ |
|---|---|
| Ghi nhớ | Nhận ra con gái út dị ứng sữa và lưu một dữ kiện có cấu trúc. |
| Truy hồi | Tìm các thông tin phù hợp khi người dùng yêu cầu lập thực đơn. |
| Sử dụng | Tạo phản hồi có xét đến sáu thành viên và những ràng buộc đã biết. |
| Cập nhật | Sửa thông tin số thành viên khi người dùng nói gia đình hiện có bảy người. |

Thông tin dị ứng trong bài là dữ liệu giả định dùng để minh họa kiến trúc; trong ứng dụng thật, dữ liệu được ghi nhớ không thay thế việc xác nhận các ràng buộc an toàn khi cần thiết.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Phân biệt chức năng của Conversation Agent và Memory Agent.
- [ ] Mô tả bốn thành phần đầu vào của Conversation Agent.
- [ ] Giải thích vai trò của Memory Sentinel, Memory Manager và Memory Tool.
- [ ] Tách một tin nhắn thành nhiều sự kiện độc lập có chủ thể rõ ràng.
- [ ] Xác định khi nào dùng `create`, `update`, `delete` hoặc không ghi.
- [ ] Vẽ sơ đồ luồng đọc, luồng ghi và quy trình xử lý nhiều phiên.
- [ ] Phân tích cách lựa chọn thời điểm lưu ký ức và kiểm thử lỗi hệ thống.

## 3. Kiến thức cần chuẩn bị

- **LLM (Large Language Model):** mô hình tạo câu trả lời dựa trên dữ liệu đầu vào được cung cấp.
- **Prompt:** tập hợp chỉ dẫn và thông tin đưa vào mô hình trong một lần xử lý.
- **Thread/session:** phạm vi của một cuộc trò chuyện.
- **Short-term memory:** trạng thái hội thoại phục vụ các lượt trao đổi trong một thread.
- **Long-term memory:** dữ liệu có thể được tái sử dụng qua các thread khác nhau của cùng người dùng, nếu được lưu và truy hồi đúng cách.
- **CRUD:** bốn nhóm thao tác Create (tạo), Read (đọc), Update (sửa) và Delete (xóa).

![Sơ đồ LangGraph phân biệt short-term memory theo thread với long-term memory xuyên thread](https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/69cbaf45765e3cf29f5ff10a_Long-term-memory-blog-post--3-.png "Short-term và long-term memory trong LangGraph")

*Hình 1. Bộ nhớ ngắn hạn gắn với hội thoại; bộ nhớ dài hạn lưu các bản ghi có thể dùng lại giữa những hội thoại khác nhau.*

Nguồn ảnh: [LangChain — Launching Long-Term Memory Support in LangGraph](https://www.langchain.com/blog/launching-long-term-memory-support-in-langgraph) · [Mở ảnh gốc](https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/69cbaf45765e3cf29f5ff10a_Long-term-memory-blog-post--3-.png).

> [!NOTE]
> Short-term memory không nhất thiết mất khi ứng dụng đóng nếu được checkpoint vào cơ sở dữ liệu. Tuy nhiên, dữ liệu đó vẫn có phạm vi thread; để sử dụng thông tin một cách chủ động giữa nhiều thread, cần cơ chế bộ nhớ dài hạn phù hợp.

## 4. Thử đoán trước

Hãy trả lời nhanh trước khi đọc phần kiến thức:

1. Khi người dùng nói “Cảm ơn!”, hệ thống có cần tạo thêm một ký ức cá nhân không?
2. Một câu chứa thông tin về ba người có nên được lưu thành một bản ghi duy nhất?
3. Nếu trợ lý đã lưu đúng sở thích nhưng vẫn trả lời không phù hợp, lỗi có nhất thiết nằm ở Memory Agent không?
4. Nếu người dùng sửa số thành viên trong gia đình, điều gì xảy ra nếu thao tác ghi chưa hoàn thành nhưng người dùng đã mở thread mới?

## 5. Kiến thức cốt lõi

### 5.1. Kiến trúc hai luồng chức năng

**Conversation Agent** chịu trách nhiệm giao tiếp với người dùng. Nó đọc tin nhắn, nhận ngữ cảnh cần thiết và sinh câu trả lời.

**Memory Agent** chịu trách nhiệm quản lý tri thức dài hạn của người dùng. Trong kiến trúc này, Memory Agent được chia thành hai thành phần:

- **Memory Sentinel:** xác định tin nhắn có dữ kiện đáng xem xét để ghi nhớ hoặc yêu cầu sửa/xóa hay không.
- **Memory Manager:** trích xuất dữ kiện, đối chiếu ký ức hiện tại và đề xuất thao tác phù hợp.

Một **Memory Tool** xác thực đề xuất của Memory Manager và thực hiện thao tác trên kho bộ nhớ.

```mermaid
flowchart TB
    U(["Tin nhắn người dùng"])

    subgraph READ["LUỒNG ĐỌC — CONVERSATION"]
        direction TB
        R["Memory Retriever"]
        H["Recent messages"]
        P["System prompt"]
        C["Conversation Agent"]
        O(["Câu trả lời"])
        R -->|Ký ức liên quan| C
        H --> C
        P --> C
        C --> O
    end

    subgraph WRITE["LUỒNG GHI — MEMORY"]
        direction TB
        S{"Memory Sentinel<br/>Có dữ kiện cần xem xét?"}
        M["Memory Manager"]
        N(["Không ghi"])
        V["Memory Tool<br/>Xác thực và thực thi"]
        S -->|Có| M
        S -->|Không| N
        M -->|Không đổi| N
        M -->|create / update / delete| V
    end

    U --> C
    U --> R
    U --> S
    DB[("Long-term Memory Store")]
    DB -->|Đọc và truy hồi| R
    DB -->|Ký ức hiện có| M
    V -->|Ghi dữ liệu| DB

    classDef user fill:#E0E7FF,stroke:#6366F1,color:#1E1B4B,stroke-width:2px
    classDef read fill:#DBEAFE,stroke:#2563EB,color:#172554
    classDef write fill:#D1FAE5,stroke:#059669,color:#064E3B
    classDef store fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:2px
    classDef endNode fill:#F1F5F9,stroke:#64748B,color:#334155
    class U user
    class R,H,P,C,O read
    class S,M,V write
    class DB store
    class N endNode
```

*Hình 2. Luồng màu xanh dương chuyên đọc và trả lời; luồng màu xanh lá chuyên đánh giá và ghi; kho màu vàng được chia sẻ giữa hai luồng.*

Sơ đồ biểu diễn sự phân tách trách nhiệm, không khẳng định hai luồng luôn chạy đồng thời. Bộ điều phối có thể chạy chúng tuần tự, song song hoặc theo cơ chế tác vụ nền.

| Thành phần | Đầu vào chính | Đầu ra | Trách nhiệm |
|---|---|---|---|
| Conversation Agent | Prompt, lịch sử, ký ức, yêu cầu mới | Câu trả lời | Giải quyết yêu cầu hiện tại |
| Memory Retriever | Truy vấn và phạm vi người dùng | Ký ức phù hợp | Đọc dữ liệu liên quan |
| Memory Sentinel | Tin nhắn và ngữ cảnh cần thiết | Có/không cần xử lý | Lọc lượt có khả năng cần ghi |
| Memory Manager | Tin nhắn và ký ức cũ | Danh sách thao tác | Trích xuất, đối chiếu, quyết định |
| Memory Tool | Thao tác có cấu trúc | Trạng thái thành công/thất bại | Kiểm tra, thực thi và báo kết quả |
| Memory Store | Yêu cầu đọc/ghi hợp lệ | Bản ghi dữ liệu | Lưu trữ và phục vụ truy vấn |

Các tên Conversation Agent, Memory Sentinel và Memory Manager là cách đặt tên vai trò trong thiết kế này, không phải các class bắt buộc của LangChain hay LangGraph.

### 5.2. Conversation Agent — trả lời với ngữ cảnh cá nhân

Để phản hồi một câu như “Hãy lên thực đơn bữa tối”, Conversation Agent phối hợp bốn nhóm dữ liệu:

| Thành phần | Mục đích | Ví dụ |
|---|---|---|
| **System prompt** | Quy định vai trò, cách hành xử và ràng buộc | Bạn là trợ lý lập thực đơn; phải lưu ý các hạn chế ăn uống. |
| **Recent messages** | Giữ mạch trao đổi của thread hiện tại | Hôm nay muốn ăn món nhẹ. |
| **Long-term memories** | Cung cấp dữ kiện phù hợp từ các phiên khác | Gia đình sáu người; vợ không ăn thịt; con gái út dị ứng sữa. |
| **Latest user message** | Xác định nhiệm vụ ngay lúc này | Lên thực đơn bữa tối cho cả nhà. |

```mermaid
flowchart LR
    S["System prompt<br/>Vai trò và nguyên tắc"] --> A["Lắp ráp ngữ cảnh"]
    H["Recent messages<br/>Lịch sử gần đây"] --> A
    M["Relevant memories<br/>Ký ức đã truy hồi"] --> A
    U["Latest user message<br/>Yêu cầu hiện tại"] --> A
    A --> L["LLM — Conversation Agent"]
    L --> O(["Phản hồi cá nhân hóa"])
    classDef input fill:#EFF6FF,stroke:#60A5FA,color:#1E3A8A
    classDef process fill:#DBEAFE,stroke:#2563EB,color:#172554,stroke-width:2px
    classDef output fill:#D1FAE5,stroke:#059669,color:#064E3B
    class S,H,M,U input
    class A,L process
    class O output
```

*Hình 3. Bốn nhóm dữ liệu cùng đi vào quá trình tạo phản hồi.*

Để tránh nhầm lần nói trước với ý định hiện tại, hệ thống phải phân biệt rõ **dữ kiện cá nhân** và **yêu cầu trực tiếp**. Tin nhắn mới nhất có thể sửa dữ kiện cũ; khi có mâu thuẫn hoặc thông tin an toàn chưa rõ, trợ lý nên hỏi lại.

Ví dụ payload minh họa:

```json
{
  "system_prompt": "Bạn là trợ lý lập thực đơn gia đình.",
  "recent_messages": [
    {"role": "user", "content": "Hôm nay muốn ăn món nhẹ."}
  ],
  "relevant_memories": [
    {"subject": "family", "category": "member_count", "value": 6},
    {"subject": "wife", "category": "dietary_restriction", "value": "không ăn thịt"},
    {"subject": "youngest_daughter", "category": "allergy", "value": "sữa"}
  ],
  "user_message": "Gợi ý bữa tối cho cả nhà."
}
```

Đây là schema minh họa do ứng dụng tự định nghĩa. Nó không phải định dạng gọi API bắt buộc của LangChain.

Nếu biết một thành viên không ăn thịt, agent không được suy ra rằng tất cả thành viên đều không ăn thịt, hoặc tự động coi “không ăn thịt” đồng nghĩa với chế độ thuần chay. Nếu cả hai vợ chồng đều không ăn thịt, có thể ghi chủ thể là nhóm vợ chồng hoặc tách thành hai bản ghi cho từng người tùy mô hình dữ liệu.

### 5.3. Memory Agent — phát hiện và tổ chức sự kiện

Memory Agent không phải chatbot thứ hai cùng tranh nhau trả lời người dùng. Nó làm công việc chuyên biệt: chuyển thông tin hữu ích lâu dài từ câu nói tự nhiên thành các sự kiện có cấu trúc.

Ví dụ:

> Nhà tôi có sáu người, vợ tôi không ăn thịt và con gái út dị ứng sữa.

| ID minh họa | subject (chủ thể) | category (loại) | value (giá trị) |
|---|---|---|---|
| m1 | family | member_count | 6 |
| m2 | wife | dietary_restriction | không ăn thịt |
| m3 | youngest_daughter | allergy | sữa |

Việc tách dữ kiện thành ba ký ức độc lập giúp ứng dụng:

- Truy hồi đúng người và đúng loại thông tin.
- Sửa riêng số thành viên mà không thay đổi thông tin dị ứng.
- Xóa một dữ kiện khi có yêu cầu mà không xóa các dữ kiện còn lại.
- Nhận diện dữ kiện trùng lặp và mâu thuẫn dễ dàng hơn.

Không phải câu nào cũng hữu ích lâu dài:

| Tin nhắn | Sentinel nên làm gì? | Lý do |
|---|---|---|
| “Tôi thích cà phê.” | Đưa sang Memory Manager | Có khả năng là sở thích lâu dài. |
| “Hôm nay tôi uống cà phê.” | Có thể bỏ qua | Chỉ mô tả một sự kiện trong ngày; chưa chứng minh sở thích. |
| “Cảm ơn bạn!” | Bỏ qua | Không có dữ kiện mới cần lưu. |
| “Nhà tôi giờ có bảy người.” | Đưa sang Memory Manager | Có khả năng thay đổi dữ kiện cũ. |
| “Hãy quên thông tin về sở thích cà phê của tôi.” | Đưa sang Memory Manager | Yêu cầu xóa rõ ràng. |

> [!TIP]
> Sentinel là lớp sàng lọc, có thể triển khai bằng rule, một classifier nhẹ hoặc LLM. Nó không nhất thiết là một mô hình riêng; nó cũng không thay thế bước xác thực của Memory Tool.

### 5.4. CRUD, nhận diện trùng lặp và thao tác không thay đổi

Khi nhận được một sự kiện ứng viên, Memory Manager đối chiếu với ký ức hiện có, trong phạm vi đúng người dùng.

| Thao tác | Khi nào dùng? | Ví dụ |
|---|---|---|
| `create` | Chưa có dữ kiện tương ứng, được phép lưu | Thêm sở thích cà phê của người dùng. |
| `read` | Cần truy hồi hoặc đối chiếu dữ kiện | Tìm ràng buộc ăn uống của vợ. |
| `update` | Có dữ kiện tương ứng nhưng giá trị đã thay đổi | Số thành viên từ 6 thành 7. |
| `delete` | Bản ghi không còn phù hợp hoặc người dùng yêu cầu xóa | Xóa sở thích cà phê theo yêu cầu. |
| `no_op` | Không có gì mới hoặc không đủ điều kiện thay đổi | Giá trị đã trùng; không ghi lại. |

Trong thiết kế này, `read` thường thuộc Retriever và bước đối chiếu của Manager; ba thao tác ghi là `create`, `update`, `delete`. `no_op` là quyết định không thực hiện ghi, không phải thao tác CRUD.

```mermaid
flowchart TD
    A(["Tin nhắn đã qua Sentinel"]) --> B["Trích xuất dữ kiện ứng viên"]
    B --> C{"Yêu cầu xóa rõ ràng?"}
    C -->|Có| D{"Tìm được đúng bản ghi?"}
    D -->|Có| DL["delete"]
    D -->|Không| NO["no_op"]
    C -->|Không| E{"Dữ kiện đủ rõ và được phép lưu?"}
    E -->|Không| NO
    E -->|Có| F{"Ký ức tương ứng đã tồn tại?"}
    F -->|Không| CR["create"]
    F -->|Có| G{"Giá trị đã giống nhau?"}
    G -->|Có| NO
    G -->|Không| UP["update hoặc xác nhận khi mâu thuẫn"]
    CR --> T["Memory Tool kiểm tra và thực thi"]
    UP --> T
    DL --> T
    T --> Z(["Kết quả ghi"])
    NO --> X(["Kết thúc không ghi"])
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef action fill:#D1FAE5,stroke:#059669,color:#064E3B
    classDef neutral fill:#F1F5F9,stroke:#64748B,color:#334155
    class C,D,E,F,G decision
    class CR,UP,DL,T action
    class NO,X neutral
```

*Hình 4. Cây quyết định quản lý ký ức; dữ kiện không rõ hoặc trùng không tự động tạo bản ghi mới.*

Ví dụ Memory Manager tạo lệnh có cấu trúc để sửa số thành viên:

```json
{
  "operation": "update",
  "memory_id": "m1",
  "subject": "family",
  "category": "member_count",
  "value": 7
}
```

Memory Tool phải kiểm tra ID, quyền sở hữu, schema, kiểu dữ liệu, chính sách lưu trữ trước khi cập nhật. Một phản hồi JSON của LLM chưa phải là bằng chứng rằng cơ sở dữ liệu đã ghi thành công.

### 5.5. So sánh hai agent

| Tiêu chí | Conversation Agent | Memory Agent |
|---|---|---|
| Mục tiêu chính | Trả lời đúng và hữu ích | Duy trì ký ức đúng, ít nhiễu |
| Đầu ra | Văn bản/phản hồi cho người dùng | Dữ kiện và đề xuất thao tác có cấu trúc |
| Phạm vi dữ liệu | Yêu cầu hiện tại, lịch sử và ký ức liên quan | Tin nhắn mới, dữ kiện cũ cần đối chiếu |
| Cách dùng kho | Chủ yếu đọc | Đọc để đối chiếu, ghi qua tool |
| Khi hoạt động | Khi cần trả lời | Khi có thông tin đáng xử lý hoặc yêu cầu sửa/xóa |
| Lỗi điển hình | Truy hồi đúng nhưng dùng sai thông tin | Lưu nhầm chủ thể hoặc tạo bản ghi trùng |
| Tiêu chí kiểm thử | Mức độ phù hợp của phản hồi | Độ chính xác và tính nhất quán của bản ghi |

Sự phân tách này giúp mỗi luồng có prompt, schema, quy tắc và kiểm thử riêng. Cả hai vẫn có thể dùng cùng một LLM; không bắt buộc phải triển khai hai mô hình hoặc hai dịch vụ độc lập.

## 6. Giải thích chi tiết

### 6.1. Ghi theo luồng chính hay ghi nền?

**Hot path (luồng chính):** xử lý cập nhật trong lượt yêu cầu, chẳng hạn ghi trước khi trả lời. Khi cần xác nhận đã ghi nhớ, hệ thống có thể đợi kết quả thành công.

**Background processing (xử lý nền):** cho phép phản hồi sớm và xử lý ký ức qua tác vụ riêng. Cách này giúp giảm độ trễ phản hồi khi việc ghi tốn thời gian, nhưng ký ức mới có thể chưa sẵn sàng ngay.

![So sánh cập nhật ký ức trên hot path với cập nhật bằng background process](https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/69698e24d45bb3259ba97d5f_In-The-Hot-Path.png "Hot path và background memory updates")

*Hình 5. Hai lựa chọn về thời điểm cập nhật ký ức. Khoảng chờ trong hình là ví dụ của một hệ thống cụ thể, không phải quy định chung.*

Nguồn ảnh: [LangChain — How we built Agent Builder's memory system](https://www.langchain.com/blog/how-we-built-agent-builders-memory) · [Mở ảnh gốc](https://cdn.prod.website-files.com/65b8cd72835ceeacd4449a53/69698e24d45bb3259ba97d5f_In-The-Hot-Path.png).

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant A as Conversation Agent
    participant M as Memory Agent
    participant D as Memory Store

    rect rgb(224, 242, 254)
        Note over U,D: Phiên A — ghi đồng bộ
        U->>A: Nhà tôi có sáu người
        A->>M: Chuyển dữ kiện cần ghi
        M->>D: Đọc và tạo/sửa bản ghi
        D-->>M: Ghi thành công
        M-->>A: Xác nhận
        A-->>U: Đã ghi nhớ
    end
    rect rgb(220, 252, 231)
        Note over U,D: Phiên B — truy hồi xuyên phiên
        U->>A: Lên thực đơn cho cả nhà
        A->>D: Truy hồi theo user_id và yêu cầu
        D-->>A: family.member_count = 6
        A-->>U: Phản hồi có xét tới sáu người
    end
```

*Hình 6. Ví dụ lưu thành công ở phiên A rồi đọc lại ở phiên B. Hai thread khác nhau sử dụng cùng phạm vi bộ nhớ của người dùng.*

| Yếu tố | Ghi đồng bộ trước phản hồi | Ghi nền |
|---|---|---|
| Độ trễ phản hồi | Có thể tăng do phải đợi xử lý ghi | Có thể thấp hơn vì không cần đợi ghi |
| Dữ liệu mới | Có thể truy hồi sau khi ghi thành công, tùy tính nhất quán của kho | Có thể chưa được cập nhật |
| Khi ghi lỗi | Có thể báo lỗi ngay | Cần retry hoặc xử lý lỗi nền |
| Trường hợp thích hợp | Yêu cầu nhớ/quên hoặc thay đổi cần có hiệu lực ngay | Trích xuất dữ kiện thông thường, không cấp thiết |

Không nên báo “đã lưu” trước khi xác nhận thao tác ghi thực sự thành công. Trong thiết kế ghi nền, có thể dùng hàng đợi, mã sự kiện duy nhất và thứ tự phiên bản để xử lý việc ghi lại khi lỗi hoặc tránh một sự kiện cũ ghi đè bản mới. Nếu cần đọc dữ kiện vừa cập nhật ngay, có thể đợi commit, dùng trạng thái mới nhất đã xác thực hoặc truy vấn lại kho.

### 6.2. Tại sao không nhúng toàn bộ ký ức vào prompt?

Không phải mọi ký ức đều liên quan đến mọi yêu cầu. Khi hỏi về lập thực đơn, dữ kiện dinh dưỡng và thành viên gia đình liên quan hơn sở thích phim hoặc ngôn ngữ lập trình.

Giả sử có $N$ ký ức, mỗi ký ức trung bình $t$ token. Nếu đưa toàn bộ vào prompt, số token phục vụ phần ký ức xấp xỉ:

$$
T_{all}=N\times t
$$

Nếu chỉ truy hồi $k$ ký ức phù hợp:

$$
T_{retrieved}=k\times t
$$

Trong ví dụ giả định, $N=40$, $k=5$, $t=20$ token.

| Phương án | Số ký ức | Token phần ký ức |
|---|---:|---:|
| Chèn toàn bộ kho | 40 | 800 |
| Truy hồi có chọn lọc | 5 | 100 |

```mermaid
xychart-beta
    title "Token dùng cho phần ký ức (ví dụ giả định)"
    x-axis ["Toàn bộ kho", "Truy hồi chọn lọc"]
    y-axis "Token" 0 --> 800
    bar [800, 100]
```

*Hình 7. So sánh số token của riêng phần ký ức. Nếu trình đọc không hỗ trợ Mermaid XY Chart, các giá trị tương ứng được trình bày ngay trong bảng trên.*

Mức giảm trong phần ký ức là:

$$
\frac{800-100}{800}\times100\%=87.5\%
$$

Đây chỉ là mô hình toán học minh họa, không phải benchmark thực nghiệm hay mức tiết kiệm tổng chi phí API. Chi phí thực tế còn phụ thuộc vào prompt hệ thống, lịch sử, đầu ra, truy hồi, embedding và các lượt gọi mô hình phục vụ việc ghi.

Truy hồi ít không đồng nghĩa với truy hồi tốt. Với dữ kiện quan trọng, nên có bộ lọc theo chủ thể, loại thông tin và cơ chế bảo đảm các bản ghi cần thiết không bị bỏ sót.

### 6.3. Phân vùng dữ liệu, quyền ghi và tính bền vững

Một hệ thống nhiều người dùng phải phân biệt:

- `thread_id`: xác định cuộc trò chuyện.
- `user_id`: xác định phạm vi ký ức cá nhân, được xác thực bởi ứng dụng.
- `memory_id`: định danh một bản ghi cụ thể.

Ví dụ phạm vi lưu:

| user_id | namespace minh họa | thread_id có thể sử dụng |
|---|---|---|
| u01 | (u01, memories) | thread_A, thread_B |
| u02 | (u02, memories) | thread_C, thread_D |

Hai thread thuộc u01 có thể truy hồi ký ức của u01. Người dùng u02 không được truy hồi dữ kiện riêng của u01.

> [!WARNING]
> Không lấy `user_id` để cấp quyền từ văn bản tự do do mô hình sinh ra. Hãy lấy định danh người dùng từ phiên đăng nhập đã xác thực và áp dụng kiểm tra quyền ở tầng lưu trữ/tool. Hạn chế lưu thông tin nhạy cảm không cần thiết, cho phép người dùng chỉnh sửa hoặc yêu cầu quên.

Trong LangGraph, có thể dùng checkpointer để lưu trạng thái theo thread và store để chia sẻ dữ liệu xuyên thread. Cần chọn triển khai store bền vững nếu muốn giữ ký ức sau khi tiến trình khởi động lại; `InMemoryStore` chỉ phù hợp với mô phỏng hoặc thử nghiệm trong tiến trình. Không nhất thiết phải dùng hai máy chủ cơ sở dữ liệu vật lý: điều quan trọng là tách phạm vi, trách nhiệm và chính sách truy cập.

Đọc thêm: [Memory overview](https://docs.langchain.com/oss/python/concepts/memory) và [Memory — LangGraph](https://docs.langchain.com/oss/python/langgraph/add-memory).

## 7. Ví dụ minh họa

**Bài toán:** xây dựng trợ lý nhớ số thành viên trong gia đình và sử dụng thông tin đó ở các phiên khác nhau. Mô phỏng Memory Manager sau khi các sự kiện đã được trích xuất và xác thực.

### 7.1. Từ câu nói đến phản hồi

| Bước | Tác vụ | Kết quả |
|---|---|---|
| 1 | Người dùng kể về gia đình | Sentinel chuyển tin nhắn có dữ kiện lâu dài. |
| 2 | Manager tách dữ kiện | Ba bản ghi có chủ thể khác nhau. |
| 3 | Manager đối chiếu dữ liệu cũ | Chưa tồn tại: đề xuất ba thao tác create. |
| 4 | Tool xác thực và ghi | Ba bản ghi được lưu. |
| 5 | Người dùng mở phiên mới hỏi thực đơn | Retriever lấy những bản ghi có liên quan. |
| 6 | Conversation Agent tạo phản hồi | Biết số thành viên và các ràng buộc cần xét. |
| 7 | Người dùng sửa số thành viên thành 7 | Manager đề xuất update bản ghi số thành viên. |

Điểm quan trọng: bước 7 chỉ thay đổi bản ghi về số người, không đụng tới sở thích và thông tin dị ứng của từng thành viên.

### 7.2. Mô phỏng CRUD bằng Python

Ví dụ dưới dùng dictionary để làm rõ cách đối chiếu và truy hồi sự kiện, không cần cài thư viện ngoài. Hai phiên trao đổi được mô phỏng trong cùng một tiến trình.

```python
store = {}

# user_id được cung cấp từ tầng xác thực; không do LLM tự đặt.
def remember(user_id, subject, category, value):
    key = (user_id, subject, category)

    if key not in store:
        store[key] = value
        return "create"

    if store[key] == value:
        return "no_op"

    store[key] = value
    return "update"


def forget(user_id, subject, category):
    key = (user_id, subject, category)
    if key in store:
        del store[key]
        return "delete"
    return "no_op"


def retrieve(user_id, categories):
    return [
        {"subject": subject, "category": category, "value": value}
        for (owner, subject, category), value in store.items()
        if owner == user_id and category in categories
    ]


# Phiên A: các sự kiện đã được trích xuất và kiểm tra trước khi ghi.
print(remember("u01", "family", "member_count", 6))
print(remember("u01", "wife", "dietary_restriction", "không ăn thịt"))
print(remember("u01", "youngest_daughter", "allergy", "sữa"))

# Phiên B: người dùng cung cấp dữ kiện đã có, rồi sửa số thành viên.
print(remember("u01", "family", "member_count", 6))
print(remember("u01", "family", "member_count", 7))

# Truy hồi các dữ kiện phục vụ lập thực đơn.
memories = retrieve("u01", {
    "member_count", "dietary_restriction", "allergy"
})
print(memories)

# Yêu cầu quên dữ kiện đã được xác nhận trong ví dụ.
print(forget("u01", "wife", "dietary_restriction"))

# Kiểm tra cập nhật và phân vùng người dùng.
assert store[("u01", "family", "member_count")] == 7
assert retrieve("u02", {"member_count"}) == []
assert ("u01", "wife", "dietary_restriction") not in store
```

Kết quả:

```text
create
create
create
no_op
update
[{'subject': 'family', 'category': 'member_count', 'value': 7}, {'subject': 'wife', 'category': 'dietary_restriction', 'value': 'không ăn thịt'}, {'subject': 'youngest_daughter', 'category': 'allergy', 'value': 'sữa'}]
delete
```

Giải thích:

- Tuple `(user_id, subject, category)` đóng vai trò khóa minh họa cho dữ kiện đơn trị.
- Hàm `remember()` chỉ tạo khi chưa tồn tại, cập nhật khi giá trị thay đổi và trả `no_op` khi trùng.
- Hàm `retrieve()` chỉ lấy thông tin thuộc đúng người dùng và loại dữ kiện cần tìm.
- Hàm `forget()` xóa đúng khóa được xác nhận.

> [!NOTE] Giới hạn của ví dụ
> Dictionary không phải kho bền vững, nên mất dữ liệu khi tiến trình kết thúc. Code không triển khai LLM, Sentinel, xác thực, truy hồi ngữ nghĩa, khóa giao dịch hoặc kiểm tra xung đột; giả định dữ kiện đầu vào đã hợp lệ. Khóa đơn trị cũng không phù hợp cho loại dữ kiện có nhiều giá trị đồng thời (ví dụ nhiều chất dị ứng); hệ thống thực cần ID chi tiết hơn hoặc cấu trúc danh sách và cập nhật có kiểm soát.

## 8. Thực hành

**Bài tự làm:** Người dùng nói: “Tôi thích cà phê nhưng vợ tôi không uống cà phê.” Sang phiên mới, người dùng hỏi: “Gợi ý đồ uống cho hai vợ chồng.”

- [ ] Tách câu đầu thành hai sự kiện, xác định rõ chủ thể.
- [ ] Thiết kế hai bản ghi JSON với `subject`, `category` và `value`.
- [ ] Xác định thao tác nếu cả hai bản ghi chưa tồn tại.
- [ ] Vẽ luồng đọc và ghi bằng Mermaid hoặc dựa vào sơ đồ kiến trúc.
- [ ] Mô tả phản hồi có sử dụng hai ký ức.
- [ ] Nếu người dùng yêu cầu quên sở thích của mình, xác định bản ghi phải xóa và bản ghi cần giữ.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

**Bước 1.** Có hai sự kiện độc lập, về người dùng và vợ của người dùng. Không suy diễn “không uống” thành “dị ứng” hoặc “không thích”.

```json
[
  {"subject": "user", "category": "preference", "value": "cà phê"},
  {"subject": "wife", "category": "drink_restriction", "value": "không uống cà phê"}
]
```

**Bước 2.** Memory Sentinel nhận thấy hai dữ kiện có khả năng hữu ích lâu dài. Memory Manager đối chiếu, đề xuất hai thao tác `create` nếu chúng chưa tồn tại và đáp ứng chính sách ghi.

```mermaid
flowchart LR
    A(["Câu nói về cà phê"]) --> S["Sentinel"]
    S --> M["Manager tách hai sự kiện"]
    M --> T["Memory Tool"]
    T --> D[("Kho ký ức")]
    B(["Phiên mới hỏi đồ uống"]) --> R["Retriever"]
    D --> R
    R --> C["Conversation Agent"]
    B --> C
    C --> O(["Gợi ý riêng cho từng người"])
    classDef read fill:#DBEAFE,stroke:#2563EB,color:#172554
    classDef write fill:#D1FAE5,stroke:#059669,color:#064E3B
    classDef store fill:#FEF3C7,stroke:#D97706,color:#78350F
    class S,M,T write
    class R,C,O read
    class D store
```

**Bước 3.** Ở phiên mới, Retriever trả về hai dữ kiện. Conversation Agent có thể gợi ý cà phê cho người dùng và một thức uống không phải cà phê cho vợ, đồng thời hỏi sở thích của vợ nếu chưa biết.

**Bước 4.** Nếu người dùng yêu cầu quên sở thích cà phê của bản thân, Memory Manager chỉ đề xuất `delete` bản ghi gắn với `subject: user`. Bản ghi về vợ vẫn được giữ nguyên.

</details>

## 9. Những lỗi thường gặp

| Triệu chứng | Nguyên nhân có thể | Hướng xử lý |
|---|---|---|
| Sang thread mới, trợ lý không nhớ | Dữ kiện chỉ nằm trong trạng thái thread hoặc store không phù hợp | Lưu dữ kiện vào store xuyên thread; kiểm tra phạm vi user. |
| Khởi động lại server thì mất ký ức | Dùng bộ nhớ trong tiến trình thay cho lưu trữ bền vững | Chọn persistent store và kiểm thử khởi động lại. |
| Ký ức tăng sau mọi lời chào | Sentinel lọc quá rộng | Chỉ chuyển các dữ kiện hữu ích lâu dài hoặc yêu cầu sửa/xóa. |
| Một dữ kiện xuất hiện nhiều lần | Không đối chiếu trước khi create | Nhận diện bản ghi tương ứng và xử lý no_op. |
| Trợ lý dùng dữ kiện về vợ cho cả nhà | Trích xuất sai chủ thể hoặc phản hồi dùng sai phạm vi | Kiểm tra schema và cách dùng dữ kiện trong prompt. |
| Đã lưu nhưng câu trả lời không xét ký ức | Truy hồi sai hoặc Conversation Agent dùng sai ngữ cảnh | Kiểm tra riêng store, kết quả retrieve và prompt thực tế. |
| Dữ kiện cũ xuất hiện sau khi sửa | Ghi nền chưa xong hoặc sự kiện sai thứ tự | Chờ commit khi cần, quản lý thứ tự và phiên bản. |
| LLM sửa dữ liệu bằng văn bản tự do | Thiếu Memory Tool có schema và xác thực | Chỉ thực thi thao tác có cấu trúc đã được kiểm tra. |
| Người A thấy ký ức người B | Namespace hoặc phân quyền sai | Xác thực user_id ở tầng ứng dụng và store. |

Khi debug, nên kiểm tra theo thứ tự: **Sentinel → Manager → Tool → Store → Retriever → Conversation Agent**. Cách này giúp tìm đúng điểm phát sinh lỗi thay vì đổ lỗi chung cho mô hình.

## 10. Giải thích bằng lời của bạn

Hãy tự trả lời bằng 1–3 câu cho mỗi câu hỏi, không nhìn lại nội dung:

- Conversation Agent và Memory Agent khác nhau thế nào?
- Memory Sentinel giúp giảm việc ghi dữ liệu không cần thiết ra sao?
- Vì sao một tin nhắn chứa nhiều sự kiện có thể tạo nhiều bản ghi?
- Điều gì xảy ra nếu dữ liệu đã ghi đúng nhưng truy hồi không đúng?
- Lấy một ví dụ ngoài lập thực đơn mà hai luồng agent có ích, chẳng hạn trợ lý học tập, chăm sóc khách hàng hoặc lập kế hoạch cá nhân.

## 11. Câu hỏi ôn tập

Tự trả lời trước khi xem đáp án. Câu 1–8 là trắc nghiệm chọn một; câu 9–14 là đúng/sai; câu 15 là tự luận ngắn.

### Câu 1

Trong hệ thống có cả Conversation Agent và Memory Agent, thành phần nào tạo phản hồi cuối cùng cho câu “Hôm nay ăn gì?”?

A. Memory Store  
B. Memory Manager  
C. Conversation Agent  
D. Memory Sentinel  

**Đáp án:** C. **Giải thích:** Conversation Agent tổng hợp yêu cầu, lịch sử và ký ức để trả lời. Store cung cấp dữ liệu; Manager quản lý ký ức; Sentinel sàng lọc tin nhắn.

### Câu 2

Một tin nhắn chứa ba dữ kiện độc lập, mới và đủ điều kiện ghi. Nếu chưa có bản ghi tương ứng, Memory Manager có thể đề xuất phương án nào?

A. Ba thao tác create  
B. Một thao tác delete  
C. Ba thao tác update các bản ghi không tồn tại  
D. Bắt buộc gộp tất cả vào một đoạn văn  

**Đáp án:** A. **Giải thích:** Mỗi sự kiện có thể được lưu riêng để truy hồi, cập nhật và xóa có chọn lọc. Không có bản ghi cũ để update hoặc delete; gộp bắt buộc làm mất tính độc lập.

### Câu 3

Thành phần nào cung cấp dữ kiện từ các thread khác nhau cho Conversation Agent khi người dùng mở thread mới?

A. Chỉ system prompt cố định  
B. Chỉ tin nhắn cuối cùng của thread mới  
C. Chỉ checkpoint của thread mới  
D. Memory Retriever truy vấn kho ký ức dài hạn  

**Đáp án:** D. **Giải thích:** Retriever tìm ký ức liên quan trong phạm vi người dùng; các thành phần của thread mới tự chúng không chứa các dữ kiện cá nhân từ thread khác.

### Câu 4

Đã có bản ghi số thành viên là 6. Người dùng xác nhận gia đình hiện có 7 người. Thao tác phù hợp nhất là gì?

A. Create một bản ghi trùng loại mà không đối chiếu  
B. Update bản ghi số thành viên  
C. Delete toàn bộ dữ kiện gia đình  
D. No_op vì từng nghe chủ đề gia đình  

**Đáp án:** B. **Giải thích:** Dữ kiện đơn trị đã có nhưng giá trị đổi. Update giữ bản ghi nhất quán; tạo trùng hoặc xóa cả gia đình đều không phù hợp; no_op sẽ giữ giá trị lỗi thời.

### Câu 5

Kết quả kiểm thử cho thấy kho lưu đúng dị ứng của con gái út nhưng kết quả truy hồi trước khi trả lời không chứa dữ kiện đó. Ưu tiên kiểm tra thành phần nào?

A. Memory Retriever và điều kiện truy vấn  
B. CSS của giao diện  
C. Memory Sentinel vì mọi lỗi đều do Sentinel  
D. Bộ đếm token đầu ra  

**Đáp án:** A. **Giải thích:** Kho đã lưu đúng và lỗi xuất hiện tại bước đọc; cần kiểm tra namespace, bộ lọc và cơ chế tìm kiếm trước khi sửa nhánh ghi.

### Câu 6

Lý do trực tiếp của việc đặt Memory Sentinel trước Memory Manager là gì?

A. Bắt buộc gọi thêm một LLM mạnh với mọi lời chào  
B. Cấm hệ thống lưu bất kỳ dữ kiện nào  
C. Lọc lượt không có thông tin đáng xử lý để giảm ghi nhiễu và gọi xử lý không cần thiết  
D. Thay thế hoàn toàn Memory Tool  

**Đáp án:** C. **Giải thích:** Sentinel sàng lọc trước khâu trích xuất và đối chiếu. Nó không cần là LLM riêng và không thay thế kiểm tra quyền hay thực thi của tool.

### Câu 7

Một bộ nhớ có 40 bản ghi, mỗi bản ghi trung bình 20 token. Retriever chọn 5 bản ghi. Số token của riêng phần ký ức giảm bao nhiêu phần trăm theo mô hình đơn giản?

A. 12,5%  
B. 20%  
C. 80%  
D. 87,5%  

**Đáp án:** D. **Giải thích:** Toàn bộ kho cần 800 token; truy hồi 5 bản ghi cần 100 token. Mức giảm là (800 − 100)/800 = 0,875, tức 87,5%. Không phải mức giảm tổng chi phí hệ thống.

### Câu 8

Người dùng yêu cầu quên sở thích cà phê của chính mình; cơ sở dữ liệu còn có bản ghi vợ không uống cà phê. Nên xử lý thế nào?

A. Xóa mọi bản ghi có từ cà phê  
B. Xóa đúng bản ghi sở thích cà phê của người dùng theo yêu cầu  
C. Đổi sở thích của vợ thành thích cà phê  
D. Giữ mọi dữ kiện và báo đã xóa  

**Đáp án:** B. **Giải thích:** Thao tác phải đúng chủ thể, bản ghi và phạm vi được yêu cầu. Xóa theo từ khóa có thể làm mất dữ kiện không liên quan; không được báo thành công khi chưa thực hiện.

### Câu 9

Phát biểu sau đúng hay sai: “Conversation Agent và Memory Agent bắt buộc phải sử dụng hai mô hình LLM khác nhau.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đây là phân tách trách nhiệm; có thể dùng chung LLM với prompt, công cụ và đầu ra riêng.

### Câu 10

Phát biểu sau đúng hay sai: “Một ký ức có chủ thể là người vợ không đương nhiên áp dụng cho tất cả thành viên gia đình.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phạm vi chủ thể phải được giữ nguyên khi trích xuất, truy hồi và tạo phản hồi.

### Câu 11

Phát biểu sau đúng hay sai: “Nếu một sở thích đã có trong kho với cùng giá trị, hệ thống nên luôn create thêm bản ghi để tăng khả năng ghi nhớ.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dữ kiện trùng có thể được xử lý bằng no_op để tránh tăng nhiễu và tạo nhiều bản ghi mâu thuẫn về sau.

### Câu 12

Phát biểu sau đúng hay sai: “Xử lý ghi nền có thể khiến một lượt truy hồi diễn ra trước khi ký ức vừa cập nhật được ghi thành công.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ghi nền không nhất thiết hoàn thành trước phản hồi. Để đọc ngay dữ kiện mới, hệ thống phải xử lý nhất quán và thứ tự sự kiện.

### Câu 13

Phát biểu sau đúng hay sai: “Một dictionary trong Python luôn giữ được ký ức khi tiến trình server kết thúc và khởi động lại.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dictionary nằm trong RAM. Muốn tồn tại sau khởi động lại, cần backend bền vững hoặc cơ chế lưu và khôi phục riêng.

### Câu 14

Phát biểu sau đúng hay sai: “Memory Tool nên kiểm tra schema và quyền sở hữu trước khi thực hiện đề xuất update hoặc delete do LLM tạo.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đầu ra LLM có thể sai; các kiểm tra tại tầng ứng dụng/tool góp phần ngăn sửa/xóa nhầm và truy cập chéo người dùng.

### Câu 15

Trong phiên B, trợ lý vẫn trả lời theo số thành viên cũ ngay sau khi người dùng sửa dữ kiện ở phiên A. Nêu hai vị trí có thể gây lỗi và hướng kiểm tra.

**Đáp án:** Kiểm tra nhánh ghi xem thao tác update đã thực thi thành công chưa, có bị tác vụ nền hoặc sự kiện cũ ghi đè không. Sau đó kiểm tra Retriever có dùng đúng namespace và lấy bản ghi mới hay không; nếu kết quả truy hồi đúng, kiểm tra Conversation Agent có thực sự sử dụng dữ kiện mới trong prompt và phản hồi không.

## 12. Luyện thêm

```quiz
title: Luyện thêm — Kiến trúc bộ nhớ agent
questions:
  - type: matching
    prompt: "Ghép thành phần với trách nhiệm chính."
    pairs:
      - { left: "Conversation Agent", right: "Tạo phản hồi cho người dùng" }
      - { left: "Memory Sentinel", right: "Sàng lọc tin nhắn cần xem xét để ghi" }
      - { left: "Memory Manager", right: "Trích xuất và đề xuất thao tác" }
      - { left: "Memory Tool", right: "Kiểm tra và thực thi thao tác" }
      - { left: "Memory Retriever", right: "Tìm ký ức phù hợp" }
  - type: ordering
    prompt: "Sắp xếp các bước của một luồng ghi ký ức mới thành công sau Sentinel."
    items: ["Trích xuất sự kiện", "Đọc bản ghi tương ứng", "Chọn create", "Xác thực quyền và schema", "Ghi vào store", "Nhận xác nhận thành công"]
  - type: fill_blank
    prompt: "Khi dữ kiện hiện có và dữ kiện mới giống nhau, Memory Manager có thể chọn ___."
    blanks: [["no_op", "no-op", "không ghi", "không thay đổi"]]
    explanation: "Không cần tạo hoặc cập nhật nếu giá trị đã giống nhau."
    difficulty: easy
```

## 13. Tóm tắt kiến thức

- **Conversation Agent** trả lời; **Memory Agent** duy trì ký ức dài hạn.
- Conversation Agent dùng bốn nhóm dữ liệu: system prompt, recent messages, relevant memories và latest user message.
- Memory Sentinel sàng lọc, Memory Manager trích xuất và đối chiếu, Memory Tool xác thực và thực thi.
- Mỗi sự kiện nên có chủ thể, loại thông tin và giá trị; không suy diễn thêm những điều chưa được xác nhận.
- Các thao tác thay đổi là create, update, delete; dữ kiện trùng hoặc không đủ điều kiện có thể no_op.
- Truy hồi có chọn lọc giúp giới hạn prompt, nhưng cần bảo đảm không mất dữ kiện quan trọng.
- Ghi nền và ghi đồng bộ có đánh đổi về tốc độ và tính nhất quán.
- Bộ nhớ xuyên phiên cần phạm vi người dùng, lưu trữ phù hợp và kiểm soát quyền truy cập.

> [!SUMMARY] Ghi nhớ cốt lõi
> Người dùng nói → Conversation Agent giải quyết yêu cầu hiện tại. Cùng lúc hoặc theo thứ tự được điều phối, Memory Agent quyết định điều gì đáng nhớ, kiểm tra dữ kiện cũ và cập nhật kho dùng chung. Khi người dùng quay lại, Conversation Agent truy hồi dữ kiện phù hợp thay vì đọc lại toàn bộ lịch sử.

## 14. Tài liệu tham khảo

1. [LangChain — Memory overview](https://docs.langchain.com/oss/python/concepts/memory) — phân biệt short-term, long-term memory và thời điểm cập nhật.
2. [LangGraph — Memory](https://docs.langchain.com/oss/python/langgraph/add-memory) — hướng dẫn bổ sung checkpointer và long-term store, lựa chọn lưu trữ bền vững.
3. [LangChain — Tools](https://docs.langchain.com/oss/python/langchain/tools) — tìm hiểu cách tool truy cập runtime và store.
4. [LangChain — Launching Long-Term Memory Support in LangGraph](https://www.langchain.com/blog/launching-long-term-memory-support-in-langgraph) — hình minh họa phạm vi thread và cross-thread.
5. [LangChain — How we built Agent Builder's memory system](https://www.langchain.com/blog/how-we-built-agent-builders-memory) — đánh đổi giữa cập nhật ký ức trong luồng chính và tác vụ nền.
6. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html) — cách hiển thị biểu đồ cột từ code Mermaid.
