---
id: ai-agent-long-term-memory--bai-03
title: "Bài 03. Thiết kế dữ liệu ký ức và thao tác CRUD"
description: "Thiết kế bản ghi ký ức có cấu trúc, lựa chọn thao tác CRUD và xử lý cập nhật, mâu thuẫn, dữ liệu trùng lặp trong AI Agent."
order: 3
difficulty: intermediate
language: vi
tags: [ai-agent, long-term-memory, memory-manager, crud, json, database]
objectives:
  - Phân loại ký ức thành like, dislike, allergy và attribute.
  - Thiết kế bản ghi có định danh người dùng, chủ thể, thuộc tính, giá trị và nguồn gốc.
  - Phân biệt Create, Read, Update, Delete và trường hợp không cần thay đổi dữ liệu.
  - Chuyển một thông điệp thành nhiều thao tác ký ức có cấu trúc.
  - Xử lý mâu thuẫn, chống ghi trùng và bảo vệ dữ liệu giữa các người dùng.
assessment: true
---

# Bài 03. Thiết kế dữ liệu ký ức và thao tác CRUD

> [!SUMMARY] Tóm tắt
> Trợ lý AI chỉ có thể sử dụng bộ nhớ dài hạn một cách đáng tin cậy khi biết dữ kiện nói về **ai**, nói về **điều gì**, còn đúng hay không và cần làm gì với bản ghi hiện có. Bài học xây dựng mô hình ký ức cho ứng dụng tư vấn món ăn, từ phân loại thông tin đến các thao tác CRUD, cập nhật hàng loạt và xử lý dữ kiện mâu thuẫn.

## 1. Tổng quan

Hãy tưởng tượng một AI Agent chuyên tư vấn bữa ăn cho gia đình. Trong một lần trò chuyện, người dùng nói:

> Nhà tôi có sáu người, vợ tôi không ăn thịt và con gái út bị dị ứng sữa.

Ở một phiên khác, người dùng đính chính rằng người dị ứng sữa thực ra là con trai. Nếu trợ lý chỉ lưu tất cả câu nói dưới dạng văn bản, lần truy hồi tiếp theo có thể đưa cả hai thông tin mâu thuẫn vào prompt. Nếu ghi đè cả hồ sơ gia đình, trợ lý lại có thể làm mất dữ kiện về số người và thói quen ăn uống.

Giải pháp là tách nội dung hội thoại thành các **ký ức nguyên tử (atomic memories)**: mỗi bản ghi thể hiện một dữ kiện có thể xác định, truy hồi và thay đổi độc lập.

| Cách lưu | Ví dụ | Hệ quả |
|---|---|---|
| Nhật ký hội thoại | Lưu nguyên câu nói về ba thành viên/thuộc tính | Dễ giữ nguyên lời nói nhưng khó sửa từng dữ kiện |
| Ký ức có cấu trúc | Ba bản ghi riêng với chủ thể, loại và giá trị | Dễ lọc, kiểm tra, cập nhật chính xác từng bản ghi |
| Mô hình kết hợp | Bản ghi có cấu trúc kèm đoạn phát ngôn làm căn cứ | Có dữ kiện phục vụ truy vấn và thông tin để đối chiếu |

Memory Agent chịu trách nhiệm phát hiện dữ kiện đáng nhớ và đề xuất thay đổi. Memory Manager là lớp thực thi các thao tác với kho ký ức sau khi kiểm tra hợp lệ và quyền truy cập. Conversation Agent đọc các ký ức liên quan để tạo phản hồi.

```mermaid
flowchart TD
    U["Thông điệp của người dùng"] --> E["Memory Agent<br/>Trích xuất các dữ kiện"]
    E --> N["Chuẩn hóa chủ thể, loại, thuộc tính"]
    N --> M["Memory Manager<br/>Đối chiếu ký ức hiện có"]
    M --> O["Xác thực kế hoạch CRUD"]
    O --> DB[("Kho ký ức có cấu trúc")]
    DB --> R["Truy hồi ký ức liên quan"]
    R --> C["Conversation Agent"]
    classDef input fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef process fill:#e0f2fe,stroke:#0284c7,color:#082f49
    classDef data fill:#dcfce7,stroke:#16a34a,color:#14532d
    class U input
    class E,N,M,O,R,C process
    class DB data
```

**Cách đọc sơ đồ:** Memory Agent phân tích ngôn ngữ, nhưng không có quyền mặc định để ghi bất kỳ dữ liệu nào. Memory Manager kiểm soát quá trình đọc, kiểm tra và ghi trước khi ký ức được cấp cho Conversation Agent.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Phân biệt bốn nhóm ký ức: sở thích, điều không thích/không ăn, dị ứng và thuộc tính gia đình.
- [ ] Giải thích vai trò của `memory_id`, `user_id`, `subject`, `category`, `key`, `value` và `source_text`.
- [ ] Lựa chọn đúng thao tác Create, Read, Update hoặc Delete.
- [ ] Chuyển một câu nói phức tạp thành nhiều thao tác JSON độc lập.
- [ ] Phân biệt dữ kiện xác nhận, dữ kiện mơ hồ, dữ kiện lặp và dữ kiện mâu thuẫn.
- [ ] Thiết kế quy tắc tối thiểu để tránh sửa nhầm bản ghi, ghi trùng hoặc truy cập dữ liệu của người dùng khác.

## 3. Kiến thức cần chuẩn bị

- **Bộ nhớ dài hạn (long-term memory):** dữ kiện tồn tại qua nhiều phiên hội thoại, không đồng nhất với toàn bộ lịch sử chat.
- **Conversation Agent:** thành phần tạo phản hồi cho người dùng.
- **Memory Agent:** thành phần nhận biết thông tin đáng lưu và lập kế hoạch thay đổi bộ nhớ.
- **Memory Manager:** lớp quản lý truy hồi, lưu trữ, xác thực và sửa/xóa bản ghi.
- **JSON:** định dạng biểu diễn dữ liệu dưới dạng đối tượng, mảng, chuỗi, số, boolean và null.

Bạn chỉ cần hiểu các khái niệm trên; các ví dụ SQL trong bài là phần minh họa bổ sung, không yêu cầu cài đặt cơ sở dữ liệu để đọc hiểu.

## 4. Thử đoán trước

Trước khi đọc tiếp, hãy thử trả lời:

1. Người dùng nói “Con tôi không uống sữa”. Agent có đủ căn cứ để ghi `allergy` không?
2. “Tôi thích taco” và “Vợ tôi không thích taco” có phải là hai ký ức mâu thuẫn không?
3. Tại sao khi đã lưu gia đình có sáu người, câu “Nhà tôi giờ có bảy người” nên sửa một bản ghi thay vì lưu thêm bản ghi thứ hai?
4. Nếu một lượt chat chứa ba dữ kiện, hệ thống cần tạo bao nhiêu thao tác?

## 5. Kiến thức cốt lõi

### 5.1. Bốn nhóm ký ức trong ứng dụng nấu ăn

| Nhóm | Nhãn kỹ thuật | Ví dụ lời nói | Cách sử dụng |
|---|---|---|---|
| Món ưa thích | `like` | “Tôi thích taco cho bữa sáng.” | Ưu tiên gợi ý phù hợp |
| Món không thích/không ăn | `dislike` | “Vợ tôi không ăn thịt.” | Tránh món không phù hợp; làm rõ lý do và mức độ bắt buộc |
| Dị ứng thực phẩm | `allergy` | “Con gái út dị ứng sữa.” | Ràng buộc an toàn của hệ thống khi lên thực đơn cho chủ thể đó |
| Thuộc tính gia đình | `attribute` | “Gia đình tôi có sáu người.” | Xác định khẩu phần và ngữ cảnh |

```mermaid
flowchart TD
    F["Dữ kiện ăn uống hoặc gia đình"] --> L["like<br/>Taco cho bữa sáng"]
    F --> D["dislike<br/>Vợ không ăn thịt"]
    F --> A["allergy<br/>Con gái út dị ứng sữa"]
    F --> T["attribute<br/>Gia đình có 6 người"]
    L --> P["Cá nhân hóa gợi ý"]
    D --> R["Hạn chế món được đề xuất"]
    A --> S["Kiểm tra ràng buộc an toàn"]
    T --> Q["Điều chỉnh ngữ cảnh, khẩu phần"]
    classDef root fill:#e2e8f0,stroke:#475569,color:#0f172a
    classDef pref fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef restriction fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef safety fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef context fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    class F root
    class L,P pref
    class D,R restriction
    class A,S safety
    class T,Q context
```

Không được phân loại chỉ bằng từ khóa. Chẳng hạn, “không ăn thịt” mô tả một hạn chế nhưng chưa cho biết người đó ghét thịt, ăn chay, kiêng vì lý do sức khỏe hay vì lý do tôn giáo. Trong mô hình tối giản, có thể lưu vào nhóm `dislike` với nguyên văn hạn chế, nhưng không tự suy diễn nguyên nhân. Trong sản phẩm thực tế, có thể tách nhóm hạn chế ăn uống khỏi nhóm sở thích hoặc thêm thuộc tính mô tả loại hạn chế.

> [!WARNING]
> “Không uống sữa” không đồng nghĩa với “dị ứng sữa”. Khi câu nói không xác định rõ dị ứng, Agent cần hỏi lại nếu việc phân biệt ảnh hưởng đến lựa chọn món ăn, thay vì tự gắn nhãn dị ứng.

### 5.2. Chủ tài khoản, chủ thể và định danh ký ức

Ba khái niệm phải tách biệt:

- `user_id`: tài khoản sở hữu dữ liệu và phạm vi truy cập.
- `subject`: người hoặc đối tượng mà dữ kiện đang nói tới.
- `memory_id`: định danh ổn định của một bản ghi cụ thể.

Ví dụ người dùng `user_123` kể về con gái út. Tài khoản sở hữu dữ kiện là `user_123`, nhưng người có dị ứng là `youngest_daughter`, không phải người dùng.

Các tên `family`, `wife`, `youngest_daughter` trong bài là định danh minh họa thuộc phạm vi một tài khoản; sản phẩm nên dùng ID chủ thể ổn định, tránh nhầm khi quan hệ gia đình hoặc cách gọi thay đổi.

```mermaid
erDiagram
    USER ||--o{ SUBJECT : "quan ly"
    SUBJECT ||--o{ MEMORY : "co ky uc"
    USER ||--o{ MEMORY : "so huu"
    USER {
        string user_id PK
    }
    SUBJECT {
        string subject_id PK
        string user_id FK
        string display_name
    }
    MEMORY {
        string memory_id PK
        string user_id FK
        string subject_id FK
        string category
        string memory_key
        json value
        string source_text
        string status
        int version
    }
```

Sơ đồ thể hiện một tài khoản có thể quản lý nhiều chủ thể; mỗi chủ thể có thể có nhiều ký ức. Lớp dữ liệu phải bảo đảm `subject_id` của ký ức thuộc đúng `user_id`; các quan hệ trong ERD không tự thực thi ràng buộc này. Ở mô hình tối giản của bài, chủ thể được lưu trực tiếp thay vì tạo bảng riêng.

![Ví dụ sơ đồ thực thể và quan hệ trong cơ sở dữ liệu](https://upload.wikimedia.org/wikipedia/commons/1/16/Entity_Relationship_Diagram.jpg "Entity Relationship Diagram – U.S. Department of Transportation")

*Hình 1. Một ví dụ ERD tổng quát của U.S. Department of Transportation. Hình giúp hình dung việc biểu diễn thực thể và quan hệ; sơ đồ Mermaid phía trên mới là mô hình ký ức của bài học. [Trang ảnh gốc và thông tin quyền sử dụng (Public Domain)](https://commons.wikimedia.org/wiki/File:Entity_Relationship_Diagram.jpg).*

### 5.3. Cấu trúc JSON của một ký ức

Ví dụ một bản ghi tối thiểu có bổ sung khóa thuộc tính:

```json
{
  "memory_id": "m_001",
  "user_id": "user_123",
  "subject": "youngest_daughter",
  "category": "allergy",
  "key": "food:milk",
  "value": "sữa",
  "source_text": "Con gái út của tôi dị ứng sữa",
  "status": "active"
}
```

| Trường | Ý nghĩa | Ví dụ hoặc lưu ý |
|---|---|---|
| `memory_id` | Định danh duy nhất của bản ghi | `m_001`; dùng khi sửa/xóa |
| `user_id` | Phạm vi sở hữu | Lấy từ phiên xác thực ở backend |
| `subject` | Chủ thể thực sự của dữ kiện | `youngest_daughter` |
| `category` | Nhóm ký ức | `allergy` |
| `key` | Khóa chuẩn hóa của một thuộc tính hay đối tượng cụ thể | `food:milk`, `member_count` |
| `value` | Giá trị được xác nhận | Chuỗi, số hoặc dữ liệu JSON phù hợp schema |
| `source_text` | Đoạn phát ngôn làm căn cứ (nếu được phép lưu) | Dùng để đối chiếu, không phải khóa định danh |
| `status` | Dữ kiện còn hiệu lực hay đã bị rút lại | `active`, `retracted` |

Có thể bổ sung `created_at`, `updated_at`, `valid_from`, `valid_until`, `version`, ID lượt chat và trạng thái xác nhận khi cần. Không nên lưu nguyên văn hội thoại nhạy cảm nhiều hơn mức cần thiết.

**Vì sao không dùng riêng category để xác định ký ức?** Một người có thể thích cả taco và cà phê, hoặc có nhiều hạn chế khác nhau trong cùng một nhóm. Dùng khóa logic gồm `user_id + subject + category + key` giúp phân biệt các dữ kiện độc lập. Ví dụ `food:taco:breakfast` và `food:coffee` có thể cùng tồn tại.

Với thuộc tính đơn trị như số thành viên gia đình, `member_count` là khóa ổn định, còn giá trị có thể đổi từ số 6 sang số 7. Với thuộc tính đa trị như danh sách dị ứng, mỗi thực phẩm có khóa riêng để chỉnh sửa độc lập.

### 5.4. Bốn thao tác CRUD

**CRUD** là bốn thao tác cơ bản trên dữ liệu lưu trữ: Create, Read, Update và Delete. Memory Agent chủ yếu đề xuất ba thao tác ghi `create/update/delete`; còn `read` cần thiết để đối chiếu ký ức cũ trước khi ghi và cấp ngữ cảnh cho Conversation Agent.

![Minh họa bốn thao tác Create, Read, Update và Delete](https://cdn.solicy.net/blog/images/2024/12/What-Is-CRUD-Used-For-.webp "CRUD Operations")

*Hình 2. Bốn thao tác CRUD. [Nguồn hình minh họa: Solicy – What is CRUD and How It Relates to RESTful API](https://solicy.net/insights/what-is-crud).*

| Thao tác | Ý nghĩa | Khi nào sử dụng? | SQL tương ứng |
|---|---|---|---|
| Create | Tạo bản ghi | Dữ kiện rõ ràng, chưa có bản ghi cùng khóa logic | `INSERT` |
| Read | Đọc bản ghi | Cần truy hồi, so sánh, kiểm tra ràng buộc | `SELECT` |
| Update | Sửa bản ghi | Cùng thuộc tính, có giá trị mới được xác nhận | `UPDATE` |
| Delete | Xóa hoặc vô hiệu hóa bản ghi | Dữ kiện sai, bị rút lại hoặc người dùng yêu cầu quên | `DELETE` hoặc `UPDATE` trạng thái |
| No-op | Không ghi | Dữ kiện lặp và không có thay đổi | Không chạy lệnh ghi |

```mermaid
flowchart LR
    C["Create<br/>Tạo"] --> DB[("Memory Store")]
    DB --> R["Read<br/>Truy hồi"]
    U["Update<br/>Sửa"] --> DB
    D["Delete<br/>Xóa / vô hiệu hóa"] --> DB
    classDef create fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef read fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef update fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef del fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef store fill:#f1f5f9,stroke:#475569,color:#0f172a
    class C create
    class R read
    class U update
    class D del
    class DB store
```

Read không làm thay đổi nội dung bản ghi. No-op không phải một chữ cái trong CRUD mà là quyết định nghiệp vụ để tránh thao tác ghi vô ích.

## 6. Giải thích chi tiết

### 6.1. Hợp đồng thao tác của Memory Manager

Memory Agent xuất **kế hoạch thao tác**, chưa phải dữ liệu chắc chắn đã được ghi. Dưới đây là quy ước JSON minh họa, do ứng dụng định nghĩa; không phải API có sẵn của một framework. Backend tự gắn `user_id` từ phiên xác thực, tạo ID mới khi cần và kiểm tra mọi giá trị trước khi chạy công cụ.

**Create — thêm sở thích taco:**

```json
{
  "action": "create",
  "subject": "user",
  "category": "like",
  "key": "food:taco:breakfast",
  "new_value": "taco",
  "source_text": "Tôi thích taco cho bữa sáng"
}
```

Sau khi xác thực, hệ thống tạo `memory_id` mới và lưu bản ghi với `status: active`. Nếu khóa logic đã tồn tại thì cần đối chiếu, không tạo bản sao một cách mù quáng.

**Read — đọc dữ kiện về một chủ thể:**

```json
{
  "action": "read",
  "subject": "youngest_daughter",
  "category": "allergy",
  "status": "active"
}
```

Memory Manager lọc theo người dùng đã xác thực, chủ thể, nhóm ký ức và trạng thái. Đối với ràng buộc quan trọng, cần đọc dữ liệu có cấu trúc liên quan thay vì chỉ tin vào kết quả tìm kiếm tương đồng văn bản.

**Update — thay đổi số thành viên từ 6 thành 7:**

```json
{
  "action": "update",
  "memory_id": "m_002",
  "subject": "family",
  "category": "attribute",
  "key": "member_count",
  "old_value": 6,
  "new_value": 7,
  "source_text": "Nhà tôi giờ có bảy người"
}
```

Ở đây `memory_id` phải được lấy từ kết quả truy hồi thực tế. Trong bản ghi hiện hành, giữ nguyên định danh và thay đổi `value` từ 6 sang 7. `old_value` là thông tin đối chiếu bổ sung, không thay thế ID hoặc cơ chế kiểm tra phiên bản khi có ghi đồng thời.

**Delete — rút lại sở thích taco:**

```json
{
  "action": "delete",
  "memory_id": "m_005",
  "subject": "user",
  "category": "like",
  "key": "food:taco:breakfast",
  "old_value": "taco",
  "reason": "retracted",
  "source_text": "Tôi không còn thích taco cho bữa sáng nữa"
}
```

Một dữ kiện bị rút lại không tự suy ra sở ghét mới. Chỉ khi người dùng thực sự nói ghét hoặc muốn tránh taco mới cần xem xét ký ức `dislike`.

| Cơ chế | Cách thực hiện | Phạm vi |
|---|---|---|
| Soft delete / retraction | Đặt `status = retracted`; loại khỏi truy hồi thông thường | Dữ kiện cũ không còn đúng, có thể cần đối chiếu lịch sử nếu được phép |
| Hard delete / erasure | Xóa dữ liệu, đồng thời xử lý bản sao và chỉ mục liên quan theo chính sách | Yêu cầu quên/xóa dữ liệu |

> [!NOTE]
> Trạng thái `retracted` là cơ chế vô hiệu hóa, không đồng nghĩa với đã xóa dữ liệu khỏi mọi nơi. Không báo cho người dùng rằng ký ức đã bị xóa hoàn toàn nếu hệ thống mới chỉ đổi trạng thái.

### 6.2. Quy tắc lựa chọn thao tác

```mermaid
flowchart TD
    N["Dữ kiện hoặc yêu cầu mới"] --> D{"Yêu cầu quên / rút lại rõ ràng?"}
    D -->|Có| T{"Đúng chủ thể và bản ghi?"}
    T -->|Có| X["Delete / vô hiệu hóa"]
    T -->|Chưa rõ| Q["Hỏi làm rõ"]
    D -->|Không| A{"Dữ kiện đủ rõ và đáng lưu?"}
    A -->|Không| B["Không ghi / hỏi thêm nếu cần"]
    A -->|Có| R["Read: tìm khóa logic và dữ kiện liên quan"]
    R --> M{"Có bản ghi cùng khóa đang hiệu lực?"}
    M -->|Không| J{"Dữ kiện liên quan bị đính chính?"}
    J -->|Không| C["Create"]
    J -->|Có, xác nhận rõ| H["Rút lại cũ và tạo mới"]
    J -->|Chưa rõ| Q
    M -->|Có| V{"Giá trị mới giống giá trị cũ?"}
    V -->|Có| K["No-op"]
    V -->|Không| Z{"Xác nhận thay đổi rõ ràng?"}
    Z -->|Có| U["Update hoặc thay thế đúng bản ghi"]
    Z -->|Không| Q
    C --> P["Kiểm tra quyền và ghi thành công"]
    U --> P
    X --> P
    H --> P
    classDef decision fill:#f1f5f9,stroke:#64748b,color:#0f172a
    classDef create fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef update fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef deletion fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    classDef wait fill:#e0e7ff,stroke:#6366f1,color:#312e81
    class D,T,A,M,J,V,Z decision
    class C,P create
    class U,H update
    class X deletion
    class Q,B,K wait
```

Sơ đồ ưu tiên nhận diện yêu cầu xóa trước khi quyết định tạo mới. Nếu có mâu thuẫn nhưng không đủ căn cứ xác định bản ghi cần sửa, hệ thống không ghi đè.

| Ký ức cũ | Phát ngôn mới | Quyết định |
|---|---|---|
| Chưa có sở thích cà phê | “Tôi thích cà phê” | Create |
| Gia đình có 6 người | “Nhà tôi giờ có 7 người” | Update |
| Tôi thích cà phê | “Tôi thích cà phê” | No-op |
| Tôi thích taco | “Vợ tôi không thích taco” | Create cho vợ; không mâu thuẫn với ký ức của tôi |
| Con gái út dị ứng sữa | “Có lẽ con trai cũng bị” | Hỏi làm rõ; không tạo dị ứng đã xác nhận |
| Tôi thích taco | “Hãy quên sở thích taco của tôi” | Xác định bản ghi và thực hiện yêu cầu xóa |
| Tôi thích taco | “Hôm nay tôi muốn ăn phở” | Không kết luận sở thích taco thay đổi; nhu cầu có thể chỉ thuộc bữa ăn này |

Lưu ý: khóa logic chỉ phát hiện sự lặp hoặc thay đổi trong cùng nhóm. Khi lời nói thể hiện sự thay đổi loại ký ức (chẳng hạn từ `like` sang `dislike`), hoặc đính chính chủ thể, Memory Manager cần Read thêm các bản ghi liên quan đến cùng đối tượng và phạm vi được nhắc tới, kể cả khác category hoặc subject. Nếu xác nhận một dữ kiện cũ không còn đúng, có thể cần rút lại bản ghi cũ và tạo bản ghi mới đúng khóa logic, thay vì chỉ thay đổi giá trị. Không tự xóa dữ kiện của người khác chỉ vì cùng thực phẩm.

### 6.3. Định vị bản ghi cũ: văn bản đầy đủ và ID

Ở prototype, công cụ sửa/xóa có thể nhận nguyên văn ký ức cũ để tìm bản ghi. Tuy nhiên, một câu nói có thể trùng nhau, thay đổi cách viết hoặc xuất hiện trong nhiều tài khoản.

| Tiêu chí | Tìm theo chuỗi cũ | Tìm theo ID ổn định |
|---|---|---|
| Định vị | So sánh nội dung chữ | Truy vấn khóa duy nhất |
| Nguy cơ | Trùng chuỗi, khác dấu, sai chủ thể | Vẫn cần kiểm tra quyền và trạng thái |
| Khi nội dung thay đổi | Chuỗi cũ có thể không còn dùng được | ID thường vẫn giữ nguyên |
| Phù hợp | Prototype nhỏ | Hệ thống sản phẩm |

Cách làm tốt là truy hồi danh sách ứng viên theo chủ thể, category và key, rồi để Memory Manager xác nhận ID chính xác trước khi thay đổi. Không cho Agent tự bịa `memory_id` hoặc quyền sở hữu.

### 6.4. Ánh xạ sang cơ sở dữ liệu và bảo đảm nhất quán

Ví dụ lược đồ PostgreSQL tối giản dưới đây tương ứng với cấu trúc JSON. `memory_key` trong SQL chính là trường `key` trong JSON. Định danh chủ thể được lưu trực tiếp dưới dạng chuỗi đã chuẩn hóa; `memory_id` do backend sinh.

```sql
CREATE TABLE memories (
    memory_id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    subject TEXT NOT NULL,
    category TEXT NOT NULL
        CHECK (category IN ('like', 'dislike', 'allergy', 'attribute')),
    memory_key TEXT NOT NULL,
    value JSONB NOT NULL,
    source_text TEXT,
    status TEXT NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'retracted')),
    version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX uq_active_memory
ON memories (user_id, subject, category, memory_key)
WHERE status = 'active';
```

Khóa chính ngăn hai bản ghi có cùng ID. Chỉ mục duy nhất có điều kiện ngăn hai bản ghi *đang hiệu lực* có cùng khóa logic, nhưng vẫn cho phép các bản ghi đã rút lại tồn tại nếu chính sách lưu trữ cho phép. Backend vẫn phải kiểm tra kiểu dữ liệu theo category/key, ví dụ `member_count` phải là số nguyên phù hợp.

Các câu lệnh sau dùng tham số vị trí `$1`, `$2`… được driver/backend truyền vào; không nối chuỗi trực tiếp từ lời nói của người dùng.

```sql
-- CREATE: tạo một bản ghi mới
INSERT INTO memories (
    memory_id, user_id, subject, category, memory_key, value, source_text
)
VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7);

-- READ: truy hồi dị ứng đang có hiệu lực của một chủ thể
SELECT memory_id, memory_key, value, source_text, version
FROM memories
WHERE user_id = $1
  AND subject = $2
  AND category = 'allergy'
  AND status = 'active';

-- UPDATE: cập nhật đúng bản ghi và đúng phiên bản đã đọc
UPDATE memories
SET value = $3::jsonb,
    source_text = $4,
    version = version + 1,
    updated_at = CURRENT_TIMESTAMP
WHERE user_id = $1
  AND memory_id = $2
  AND version = $5
  AND status = 'active'
RETURNING memory_id, version;

-- DELETE (soft): vô hiệu hóa dữ kiện không còn đúng
UPDATE memories
SET status = 'retracted',
    version = version + 1,
    updated_at = CURRENT_TIMESTAMP
WHERE user_id = $1
  AND memory_id = $2
  AND version = $3
  AND status = 'active'
RETURNING memory_id;
```

Nếu `UPDATE` trả về không có bản ghi, backend phải kiểm tra lại quyền truy cập, trạng thái hoặc phiên bản đã thay đổi; không được tự báo thành công. Với yêu cầu xóa thật, quy trình xóa phải bao gồm xử lý dữ liệu liên quan theo chính sách, không chỉ chạy câu lệnh soft delete ở trên.

> [!TIP]
> Kết hợp định danh ổn định, ràng buộc cơ sở dữ liệu, kiểm tra quyền từ phiên xác thực và kiểm tra phiên bản. `user_id` ghi trong JSON không tự bảo vệ dữ liệu; có thể triển khai thêm Row-Level Security (RLS) tại cơ sở dữ liệu với chính sách thích hợp.

## 7. Ví dụ minh họa

### 7.1. Một thông điệp sinh ba thao tác

**Thông điệp:** “Nhà tôi có sáu người, vợ tôi không ăn thịt và con gái út bị dị ứng sữa.”

Giả sử kho của người dùng chưa có ba dữ kiện tương ứng. Memory Agent tách câu thành ba dữ kiện rồi xây dựng một mảng thao tác:

```json
[
  {
    "action": "create",
    "subject": "family",
    "category": "attribute",
    "key": "member_count",
    "new_value": 6,
    "source_text": "Nhà tôi có sáu người"
  },
  {
    "action": "create",
    "subject": "wife",
    "category": "dislike",
    "key": "food:meat",
    "new_value": "thịt",
    "source_text": "Vợ tôi không ăn thịt"
  },
  {
    "action": "create",
    "subject": "youngest_daughter",
    "category": "allergy",
    "key": "food:milk",
    "new_value": "sữa",
    "source_text": "Con gái út bị dị ứng sữa"
  }
]
```

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant A as Memory Agent
    participant M as Memory Manager
    participant DB as Memory Store
    U->>A: Một câu chứa ba dữ kiện
    A->>M: 3 dữ kiện ứng viên
    M->>DB: Read theo tài khoản và các khóa logic
    DB-->>M: Chưa có bản ghi tương ứng
    M->>M: Xác thực, lập 3 thao tác Create
    M->>DB: Ghi batch trong transaction
    alt Tất cả thao tác hợp lệ
        DB-->>M: Commit và trả các ID
        M-->>A: 3 thay đổi thành công
    else Có lỗi ghi
        DB-->>M: Rollback, không ghi một phần
        M-->>A: Báo lỗi hoặc yêu cầu xử lý lại
    end
```

Memory Manager có thể nhận một mảng thao tác trong một tool call hoặc nhiều tool call riêng. Mảng giúp xử lý một nhóm thay đổi mà không bắt buộc mỗi tin nhắn chỉ có một bản ghi.

**Kho ký ức sau khi ghi thành công** (các ID là ví dụ minh họa; mọi hàng cùng thuộc `user_123`):

| memory_id | subject | category | key | value | status |
|---|---|---|---|---|---|
| m_002 | family | attribute | member_count | 6 | active |
| m_003 | wife | dislike | food:meat | thịt | active |
| m_001 | youngest_daughter | allergy | food:milk | sữa | active |

### 7.2. Cập nhật thông tin trong một phiên khác

Người dùng nói: “Nhà tôi giờ có bảy người.”

**Bước 1:** Nhận diện chủ thể `family`, loại `attribute`, khóa `member_count` và giá trị mới 7.

**Bước 2:** Read tìm bản ghi `m_002` có giá trị 6.

**Bước 3:** Vì người dùng đã xác nhận rõ sự thay đổi qua từ “giờ”, thực hiện Update với ID `m_002`.

**Bước 4:** Kiểm tra kết quả. Chỉ bản ghi số lượng thành viên thay đổi, không động đến hạn chế ăn uống.

| memory_id | Trước | Sau | Kết quả |
|---|---:|---:|---|
| m_002 | 6 thành viên | 7 thành viên | Update |
| m_003 | Vợ không ăn thịt | Vợ không ăn thịt | Giữ nguyên |
| m_001 | Con gái út dị ứng sữa | Con gái út dị ứng sữa | Giữ nguyên |

### 7.3. Khắc phục lỗi ghi một phần và ghi trùng

Khi hai thao tác phụ thuộc lẫn nhau, chẳng hạn vô hiệu hóa dị ứng gán nhầm người rồi tạo ký ức cho đúng người, nên thực hiện trong cùng transaction. Nếu thao tác thứ hai thất bại, thao tác đầu cũng phải hủy để tránh trạng thái dữ liệu sửa dở dang.

Với những dữ kiện độc lập, ứng dụng có thể thiết kế chính sách từng phần thay cho cả nhóm, nhưng cần trả kết quả rõ ràng theo từng thao tác. Ví dụ trong bài chọn chính sách tất cả thành công hoặc không thay đổi.

Ngoài ra, cùng một tin nhắn có thể được gửi lại hoặc một tool call có thể được thử lại sau lỗi kết nối. Memory Manager nên so sánh khóa logic và giá trị trước khi tạo, dùng ràng buộc duy nhất ở cơ sở dữ liệu và có thể dùng mã yêu cầu ổn định để xử lý lặp (idempotency).

Không dùng thời điểm tin nhắn đến sau làm căn cứ duy nhất để thay thế dữ kiện: người dùng có thể đang kể chuyện quá khứ hoặc trích lời người khác.

## 8. Thực hành

**Đề bài:** Giả sử kho hiện có bản ghi `m_001` cho `allergy(youngest_daughter, sữa)`, chưa chứa sở thích cà phê và chưa có bản ghi dị ứng sữa cho con trai. Người dùng nói:

> Tôi thích cà phê. À, thực ra người dị ứng sữa là con trai tôi, không phải con gái.

Hãy hoàn thành các nhiệm vụ:

- [ ] Xác định ba thay đổi cần thực hiện và các bản ghi không liên quan phải giữ nguyên.
- [ ] Viết mảng JSON operations đúng chủ thể, category và key.
- [ ] Nêu điều kiện để tìm đúng bản ghi dị ứng bị gán nhầm.
- [ ] Giải thích tại sao cần bảo đảm hai thao tác sửa sai dị ứng nhất quán.
- [ ] Nếu câu đính chính chỉ là “Hình như là con trai bị dị ứng sữa”, đề xuất cách xử lý khác.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Giả sử cụm “con gái” trong lời đính chính đã đối chiếu chính xác với `youngest_daughter`, và `son` là ID chủ thể đã xác định của con trai. Câu nói xác nhận sự gán nhầm nên thực hiện Create cho sở thích cà phê, vô hiệu hóa bản ghi sai, rồi Create cho bản ghi đúng:

```json
[
  {
    "action": "create",
    "subject": "user",
    "category": "like",
    "key": "food:coffee",
    "new_value": "cà phê",
    "source_text": "Tôi thích cà phê"
  },
  {
    "action": "delete",
    "memory_id": "m_001",
    "subject": "youngest_daughter",
    "category": "allergy",
    "key": "food:milk",
    "old_value": "sữa",
    "reason": "retracted",
    "source_text": "Người dị ứng sữa là con trai tôi, không phải con gái"
  },
  {
    "action": "create",
    "subject": "son",
    "category": "allergy",
    "key": "food:milk",
    "new_value": "sữa",
    "source_text": "Người dị ứng sữa là con trai tôi"
  }
]
```

Hai thao tác sửa sai dị ứng nên được thực thi cùng nhau trong một transaction. Không sửa trực tiếp `subject` khi chưa biết chắc “con gái” đang chỉ đến ai. Nếu có nhiều con trai hoặc con gái, phải nhận diện đúng chủ thể trước khi ghi.

Nếu lời nói chỉ là “Hình như là con trai bị dị ứng sữa”, có thể lưu sở thích cà phê đã rõ nếu xuất hiện trong cùng tin nhắn, nhưng chưa đủ cơ sở để vô hiệu hóa ký ức cũ hoặc xác nhận dị ứng mới. Hãy hỏi để làm rõ.

**Kết quả mong đợi:** Hai bản ghi mới được tạo, một bản ghi cũ bị rút lại; không tạo bản ghi trùng. Các ký ức về số thành viên và vợ không ăn thịt không thay đổi. Khi người dùng chưa xác nhận đính chính, không gỡ bỏ ràng buộc an toàn đang áp dụng chỉ dựa trên suy đoán.

</details>

**Minh họa cơ cấu thao tác**

```mermaid
pie showData
    title Ba thao tác ghi trong lời giải minh họa
    "Create" : 2
    "Delete (vô hiệu hóa)" : 1
```

Biểu đồ trên đếm chính xác ba thao tác trong lời giải: hai Create (cà phê và dị ứng của con trai), một Delete (vô hiệu hóa bản ghi của con gái út). Tỉ lệ là 2/3 và 1/3; đây là số liệu từ ví dụ học tập, không phải thống kê thực tế về hành vi người dùng. Read được sử dụng để đối chiếu nhưng không nằm trong nhóm thao tác ghi của biểu đồ.

## 9. Những lỗi thường gặp

| Lỗi | Tác hại | Cách xử lý |
|---|---|---|
| Nhầm `user_id` với `subject` | Gán dữ kiện của con cho người dùng | Tách chủ thể và tài khoản ngay khi trích xuất |
| Coi `category` là khóa duy nhất | Chỉ lưu được một sở thích/dị ứng cho mỗi người | Dùng khóa thuộc tính hoặc đối tượng chuẩn hóa |
| Suy từ “không uống sữa” ra dị ứng | Tạo thông tin an toàn không có căn cứ | Hỏi rõ và chỉ xác nhận khi đủ căn cứ |
| Lưu tất cả thông điệp | Dữ liệu trùng, nhiễu, khó truy hồi | Chọn dữ kiện đáng nhớ; no-op với dữ kiện lặp |
| Ghi thêm thuộc tính đơn trị đã thay đổi | Có hai giá trị hiện hành mâu thuẫn | Read rồi Update |
| Chỉ tìm ký ức cũ bằng chuỗi | Có thể sửa nhầm đối tượng | Dùng ID đã được xác nhận |
| Ghi theo `user_id` do model tự cung cấp | Nguy cơ truy cập chéo tài khoản | Backend xác thực và áp dụng phạm vi sở hữu |
| Ghi từng phần khi hai thay đổi phụ thuộc lẫn nhau | Dữ liệu ở trạng thái sửa dở dang | Dùng transaction; chỉ báo thành công sau commit |
| Không truy hồi ràng buộc trước khi tạo món ăn | Bỏ sót ký ức quan trọng | Truy hồi có cấu trúc và kiểm tra ở bước đề xuất |
| Xem soft delete là xóa hoàn toàn | Dữ liệu vẫn tồn tại hoặc còn trong bản sao | Phân biệt rút lại dữ kiện với yêu cầu xóa dữ liệu |

> [!WARNING] Giới hạn an toàn và quyền riêng tư
> Ký ức dị ứng đã được người dùng xác nhận phải được dùng như một ràng buộc quan trọng trong thiết kế hệ thống. Tuy nhiên, gắn nhãn và truy hồi đúng không tự bảo đảm một món ăn an toàn: ứng dụng vẫn cần kiểm tra thành phần, thông tin chưa chắc chắn và quy trình gợi ý. Thông tin dị ứng và thông tin về thành viên gia đình có tính nhạy cảm; chỉ thu thập và lưu những dữ kiện cần thiết theo lựa chọn của người dùng.

## 10. Giải thích bằng lời của bạn

Hãy viết câu trả lời bằng lời của mình mà không nhìn lại lý thuyết:

- Ký ức nguyên tử là gì? Cho một ví dụ về bản ghi chỉ có một dữ kiện.
- Tại sao một bản ghi cần cả chủ tài khoản, chủ thể và ID riêng?
- Sự khác biệt giữa Create, Update, Delete và no-op nằm ở đâu?
- Tại sao cùng một câu nói có thể sinh nhiều thao tác ghi?
- Nếu Agent trích xuất một dị ứng chưa được xác nhận, bạn sẽ làm gì?

## 11. Câu hỏi ôn tập

### Câu 1

Người dùng nói “Con gái út của tôi dị ứng sữa”. Trường nào giúp phân biệt người có dị ứng với người sở hữu tài khoản?

A. subject  
B. user_id  
C. status  
D. version  

**Đáp án:** A. **Giải thích:** `subject` chỉ người thực sự được nhắc tới. `user_id` chỉ tài khoản sở hữu dữ liệu; trạng thái và phiên bản không biểu diễn chủ thể.

### Câu 2

Một tài khoản đang có ký ức `attribute(family, member_count, 6)`. Người dùng nói rõ “Nhà tôi giờ có bảy người”. Nên thực hiện thao tác nào?

A. Create thêm một bản ghi có giá trị 7 và giữ cả hai hoạt động  
B. Update bản ghi số thành viên hiện có  
C. Delete toàn bộ ký ức của gia đình  
D. No-op vì vẫn là cùng một chủ thể  

**Đáp án:** B. **Giải thích:** Thuộc tính đơn trị `member_count` giữ nguyên khóa nhưng đã thay đổi giá trị; Update bảo đảm chỉ có một giá trị hiện hành.

### Câu 3

Thông tin nào cần được kiểm tra như ràng buộc an toàn khi chọn các món cho thành viên liên quan?

A. Món người dùng từng thích  
B. Tên gọi của phiên trò chuyện  
C. Dị ứng thực phẩm đã được xác nhận  
D. Số lượt sử dụng Agent  

**Đáp án:** C. **Giải thích:** Dị ứng được xác nhận thuộc nhóm ràng buộc an toàn, khác với ưu tiên cá nhân hóa. Bộ nhớ đúng vẫn phải đi cùng kiểm tra món và nguyên liệu.

### Câu 4

Tại sao công cụ Update/Delete không nên chỉ dựa vào nguyên văn `source_text`?

A. Vì chuỗi văn bản không thể được lưu trong cơ sở dữ liệu  
B. Vì mọi ký ức phải có giá trị kiểu số  
C. Vì chỉ có thể cập nhật dữ liệu vector  
D. Vì nhiều bản ghi có thể giống nhau về nội dung hoặc lời nói thay đổi  

**Đáp án:** D. **Giải thích:** Chỉ so sánh văn bản dễ gây nhầm lẫn. ID ổn định, phạm vi người dùng và kiểm tra bản ghi giúp thực thi đúng đối tượng.

### Câu 5

Người dùng nói “Con tôi không uống sữa”, nhưng không nêu nguyên nhân. Cách xử lý tốt nhất nếu lý do này ảnh hưởng đến gợi ý món là gì?

A. Hỏi làm rõ, không tự xác nhận đây là dị ứng  
B. Tự tạo ký ức allergy cho cả gia đình  
C. Ghi ký ức rằng người dùng ghét mọi chế phẩm từ sữa  
D. Xóa mọi ký ức về ăn uống  

**Đáp án:** A. **Giải thích:** Câu nói chưa đủ căn cứ để phân loại thành allergy. B và C suy diễn quá mức; D không liên quan.

### Câu 6

Giả sử người dùng thích taco và cà phê. Điều gì giúp lưu riêng hai sở thích trong cùng nhóm `like`?

A. Chỉ dùng cùng category làm khóa duy nhất  
B. Chỉ lưu giá trị đầu tiên và bỏ lần nói sau  
C. Sử dụng khóa đối tượng phù hợp như `food:taco` và `food:coffee`  
D. Gán ngẫu nhiên một sở thích vào nhóm allergy  

**Đáp án:** C. **Giải thích:** Khóa logic phân biệt các đối tượng sở thích độc lập. Category phân loại chứ không đủ để định danh riêng mọi dữ kiện.

### Câu 7

Sau khi một thao tác Update có điều kiện theo `memory_id`, `user_id` và `version` trả về 0 bản ghi, backend nên làm gì?

A. Tự tạo một bản ghi mới cho cùng thuộc tính  
B. Kiểm tra lại quyền, bản ghi, trạng thái và phiên bản trước khi thử lại  
C. Báo với người dùng rằng cập nhật đã chắc chắn thành công  
D. Bỏ điều kiện `user_id` rồi cập nhật mọi hàng cùng ID  

**Đáp án:** B. **Giải thích:** Không có bản ghi được cập nhật có thể do thiếu quyền, sai ID, trạng thái không phù hợp hoặc xung đột phiên bản. C và D đặc biệt nguy hiểm.

### Câu 8

Một yêu cầu sửa sai dị ứng bao gồm vô hiệu hóa ký ức của con gái và tạo dị ứng cho con trai. Cách nào giúp tránh sửa dở dang dữ liệu nếu thao tác thứ hai thất bại?

A. Bỏ qua lỗi thao tác thứ hai  
B. Chỉ cập nhật văn bản hội thoại  
C. Để model tự khẳng định cả hai thành công  
D. Gộp hai thay đổi phụ thuộc nhau vào một transaction  

**Đáp án:** D. **Giải thích:** Transaction cho phép hoàn tất toàn bộ các thay đổi hoặc rollback khi thất bại. Không nên báo thành công khi database chưa commit.

### Câu 9

Kho ký ức đã có `like(user, food:coffee, cà phê)`. Người dùng lại nói “Tôi thích cà phê” và không thêm thông tin nào khác. Quyết định nào phù hợp?

A. No-op sau khi đối chiếu dữ kiện  
B. Delete ký ức cà phê  
C. Thêm một bản ghi giống hệt  
D. Chuyển category sang allergy  

**Đáp án:** A. **Giải thích:** Đây là dữ kiện lặp, không phải thay đổi. No-op hạn chế ghi dư thừa và giúp các lượt thử lại không sinh bản sao.

### Câu 10

Trong thiết kế có kiểm soát quyền, thành phần nào phải xác định phạm vi `user_id` được phép thao tác?

A. Người dùng viết bất kỳ ID nào vào lời chat  
B. Memory Agent tự sinh ID theo văn bản  
C. Backend lấy từ phiên xác thực và áp dụng kiểm tra quyền  
D. Cơ sở dữ liệu tự đoán từ category  

**Đáp án:** C. **Giải thích:** Agent không phải nguồn xác thực quyền truy cập. Backend phải kiểm soát phạm vi dữ liệu ở mọi thao tác đọc, ghi, sửa và xóa.

### Câu 11

Phát biểu sau đúng hay sai: “Tôi thích taco” và “Vợ tôi không thích taco” bắt buộc mâu thuẫn nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai dữ kiện thuộc hai chủ thể khác nhau, vì vậy có thể đồng thời tồn tại.

### Câu 12

Phát biểu sau đúng hay sai: Thao tác Read giúp Memory Manager đối chiếu ký ức hiện có mà không sửa giá trị của bản ghi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Read là thao tác đọc dữ liệu; các thay đổi nội dung thuộc Create, Update hoặc Delete.

### Câu 13

Phát biểu sau đúng hay sai: Một thông điệp chứa ba dữ kiện độc lập có thể sinh ba thao tác Create nếu chưa có các bản ghi tương ứng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Số thao tác phụ thuộc số dữ kiện và trạng thái kho, không phải số tin nhắn.

### Câu 14

Phát biểu sau đúng hay sai: Khi đặt `status = retracted`, hệ thống có thể khẳng định dữ liệu đã biến mất hoàn toàn khỏi cơ sở dữ liệu, bộ nhớ đệm và bản sao lưu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Soft delete chỉ vô hiệu hóa dữ kiện trong cơ chế truy hồi thích hợp. Yêu cầu xóa hoàn toàn cần quy trình riêng.

### Câu 15

Phát biểu sau đúng hay sai: Chỉ cần tìm kiếm theo độ tương đồng văn bản là đủ để xác định chính xác mọi ký ức dị ứng liên quan đến một bữa ăn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tìm kiếm tương đồng có thể bỏ sót hoặc nhầm chủ thể. Cần lọc/truy hồi có cấu trúc các ràng buộc đã xác nhận, đồng thời kiểm tra nguyên liệu và giới hạn dữ liệu.

### Câu 16

Phát biểu sau đúng hay sai: Khóa logic `user_id + subject + category + key` cho phép cùng một người có nhiều ký ức `like` khi các key khác nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi đối tượng sở thích có một key riêng; chỉ mục duy nhất không ngăn những bản ghi khác khóa logic.

## 12. Luyện thêm

```quiz
title: Luyện tập thiết kế Memory Manager
questions:
  - type: fill_blank
    prompt: "Để xác định người thực sự được nhắc trong ký ức, cần dùng trường ___."
    blanks: [["subject", "subject_id"]]
    explanation: "Subject là chủ thể của dữ kiện, khác với tài khoản sở hữu."
    difficulty: easy
  - type: matching
    prompt: "Ghép tình huống với quyết định thích hợp."
    pairs:
      - { left: "Dữ kiện mới, chưa có bản ghi", right: "Create" }
      - { left: "Cần đối chiếu dữ kiện cũ", right: "Read" }
      - { left: "Giá trị cùng thuộc tính thay đổi", right: "Update" }
      - { left: "Dữ kiện bị người dùng rút lại", right: "Delete hoặc vô hiệu hóa" }
      - { left: "Dữ kiện lặp không đổi", right: "No-op" }
  - type: ordering
    prompt: "Sắp xếp luồng xử lý một thay đổi đã xác nhận."
    items:
      - "Trích xuất và nhận diện chủ thể, category, key"
      - "Read để tìm ký ức hiện có"
      - "Lập kế hoạch thao tác"
      - "Kiểm tra quyền và điều kiện ghi"
      - "Thực thi và xác nhận kết quả"
  - type: single
    prompt: "Điều gì xảy ra khi truy vấn UPDATE không tìm thấy bản ghi thỏa mãn điều kiện user_id? Giả sử những điều kiện khác đều đúng."
    code: "UPDATE memories SET value = '7'::jsonb WHERE user_id = 'user_123' AND memory_id = 'm_002';"
    codeLanguage: sql
    options:
      - { id: A, text: "Tự động cập nhật bản ghi thuộc tài khoản khác" }
      - { id: B, text: "Không có bản ghi nào được cập nhật" }
      - { id: C, text: "Tự động tạo bản ghi mới" }
      - { id: D, text: "Xóa bảng memories" }
    answer: B
    explanation: "Điều kiện WHERE phải khớp tất cả yêu cầu; không khớp sẽ không sửa hàng nào."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

- Memory Agent chuyển lời nói thành những dữ kiện có cấu trúc; Memory Manager chịu trách nhiệm kiểm tra và thực thi.
- Bốn nhóm ký ức của mô hình tối giản là `like`, `dislike`, `allergy` và `attribute`. Không tự suy đoán nguyên nhân của hạn chế ăn uống.
- Một ký ức cần phân biệt **tài khoản sở hữu, chủ thể, loại, khóa thuộc tính, giá trị, định danh bản ghi và hiệu lực**.
- CRUD gồm Create, Read, Update, Delete. No-op thích hợp cho dữ kiện lặp không thay đổi.
- Một thông điệp có thể tạo nhiều thao tác; khi các thay đổi phụ thuộc lẫn nhau, transaction giúp tránh ghi một phần.
- Mâu thuẫn chỉ được đánh giá sau khi kiểm tra chủ thể và thuộc tính. Trường hợp mơ hồ cần hỏi làm rõ.
- Dùng ID ổn định, ràng buộc chống trùng, quyền truy cập phía backend và kiểm tra phiên bản để bảo vệ tính nhất quán.
- Khả năng gắn nhãn dị ứng không thay thế các bước kiểm tra an toàn của ứng dụng.

## 14. Tài liệu tham khảo

1. [MDN – CRUD](https://developer.mozilla.org/en-US/docs/Glossary/CRUD) — định nghĩa bốn thao tác dữ liệu và khái niệm soft delete.
2. [Microsoft Learn – Build agent memory with Azure Managed Redis](https://learn.microsoft.com/en-us/azure/redis/tutorial-agent-memory) — cách phân biệt và triển khai bộ nhớ phiên với ký ức dài hạn.
3. [PostgreSQL – Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — khóa chính, khóa duy nhất và các ràng buộc dữ liệu.
4. [PostgreSQL – Transactions](https://www.postgresql.org/docs/18/tutorial-transactions.html) — cơ chế BEGIN, COMMIT và ROLLBACK.
5. [PostgreSQL – Row Security Policies](https://www.postgresql.org/docs/18/ddl-rowsecurity.html) — cơ chế kiểm soát truy cập cấp hàng.
6. [Mermaid – Flowcharts](https://mermaid.js.org/syntax/flowchart.html), [Entity Relationship Diagrams](https://mermaid.js.org/syntax/entityRelationshipDiagram.html), [Pie Charts](https://mermaid.js.org/syntax/pie.html) — cú pháp vẽ và chỉnh sửa sơ đồ.
7. [Mermaid Live Editor](https://mermaid.live/) — công cụ xem và chỉnh mã sơ đồ khi trình đọc Markdown không hỗ trợ Mermaid.
8. Hình minh họa: [U.S. Department of Transportation – Entity Relationship Diagram](https://commons.wikimedia.org/wiki/File:Entity_Relationship_Diagram.jpg) (Public Domain) và [Solicy – What is CRUD](https://solicy.net/insights/what-is-crud).

> [!NOTE]
> Hai ảnh minh họa được nhúng bằng URL trực tiếp để tài liệu chỉ gồm một file Markdown. Nếu hệ thống chặn ảnh từ xa hoặc URL thay đổi, mở liên kết nguồn dưới ảnh; các sơ đồ có mã Mermaid nằm trực tiếp trong bài và không phụ thuộc vào ảnh bên ngoài.
