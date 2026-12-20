---
id: ai-agent-memory--bai-04
title: "Bài 04. Memory Sentinel và Memory Manager"
description: "Thiết kế pipeline hai tầng để phát hiện, trích xuất, cập nhật và xóa ký ức có cấu trúc, đồng thời kiểm soát chất lượng và chi phí."
order: 4
difficulty: intermediate
language: vi
tags: [ai-agent, long-term-memory, memory-sentinel, memory-manager, tool-calling, crud]
objectives:
  - "Phân biệt vai trò của Memory Sentinel, Memory Manager và Memory Tool."
  - "Thiết kế prompt, dữ liệu đầu vào và đầu ra cho hai thành phần."
  - "Xác định thao tác create, update, delete, no-op và yêu cầu xác minh."
  - "Kiểm thử khả năng lọc, chống ghi trùng và xử lý lỗi khi lưu ký ức."
  - "Tính precision, recall và ước lượng chi phí của pipeline."
prerequisites:
  - "Khái niệm bộ nhớ dài hạn của AI Agent."
  - "JSON và các thao tác CRUD cơ bản."
  - "Python cơ bản để đọc ví dụ triển khai."
assessment: true
---

# Bài 04. Memory Sentinel và Memory Manager

> [!SUMMARY] Tóm tắt
> Thay vì dùng một mô hình lớn để phân tích ký ức sau mọi lượt hội thoại, ta chia hệ thống thành hai lớp: **Memory Sentinel** phát hiện thông điệp cần xem xét; **Memory Manager** đối chiếu ký ức cũ và quyết định thay đổi. **Memory Tool** chịu trách nhiệm xác thực và thực thi những thay đổi hợp lệ. Cách tổ chức này giúp tối ưu chi phí, kiểm soát chất lượng dữ liệu và tránh ghi nhớ sai.

## 1. Tổng quan

Hãy tưởng tượng bạn xây dựng một AI Agent hỗ trợ lập thực đơn cho gia đình. Trong hàng trăm lượt hội thoại, chỉ một số ít lời nói chứa thông tin cần ghi nhớ lâu dài, chẳng hạn sở thích ăn uống, số thành viên trong nhà hoặc dị ứng được người dùng xác nhận.

Nếu sau mọi tin nhắn, hệ thống đều gọi một LLM có năng lực suy luận cao để phân tích toàn bộ ký ức, phần lớn công việc sẽ không đem lại thay đổi nào trong cơ sở dữ liệu. Ngược lại, nếu được thiết kế quá tiết kiệm và loại bỏ thông tin quan trọng, trợ lý sẽ mất khả năng cá nhân hóa hoặc bỏ qua những ràng buộc cần được chú ý.

Bài học xây dựng một pipeline hai tầng nhằm giải quyết sự đánh đổi đó. Sentinel và Manager ở đây là **tên vai trò trong kiến trúc ứng dụng**; chúng không phải hai API bắt buộc hay hai thuật toán chuẩn hóa duy nhất.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Giải thích sự khác biệt giữa phát hiện ký ức, quyết định ghi ký ức và thực thi thao tác.
- [ ] Phân loại tin nhắn thành cần chuyển tiếp hoặc không cần chuyển tiếp.
- [ ] Viết prompt cho Sentinel và Manager với đầu ra có cấu trúc.
- [ ] Xây dựng quy tắc chống ghi trùng, phân biệt đúng chủ thể và xử lý dữ kiện mâu thuẫn.
- [ ] Thiết kế lớp validation cho các thao tác CRUD.
- [ ] Tính precision, recall, tỷ lệ chuyển tiếp và chi phí ước tính.
- [ ] Xây dựng bộ kiểm thử cho thông tin mới, sửa, xóa, trùng lặp và mơ hồ.

## 3. Kiến thức cần chuẩn bị

Một **ký ức dài hạn** là dữ kiện có thể được truy xuất và sử dụng trong những phiên hội thoại khác. Ký ức không đồng nghĩa với toàn bộ lịch sử chat.

Trong ví dụ trợ lý thực đơn, mỗi ký ức thường có các thuộc tính sau:

| Thuộc tính | Ý nghĩa | Ví dụ |
| --- | --- | --- |
| `memory_id` | Định danh duy nhất của bản ghi | `mem_001` |
| `subject` | Chủ thể mà ký ức nói tới | `daughter` |
| `category` | Nhóm thông tin | `allergy` |
| `value` | Dữ kiện đã được chuẩn hóa | `sữa` |

Bốn nhóm ký ức sử dụng xuyên suốt bài học:

| Nhóm | Nội dung | Ví dụ |
| --- | --- | --- |
| `like` | Sở thích ăn uống | Người dùng thích taco vào bữa sáng |
| `dislike` | Món không thích hoặc lựa chọn không ăn mang tính lâu dài | Vợ không ăn thịt |
| `allergy` | Dị ứng thực phẩm được phát biểu rõ | Con gái dị ứng sữa |
| `attribute` | Thuộc tính gia đình có ích cho việc lên thực đơn | Gia đình có 7 người |

Ba thao tác thay đổi dữ liệu là `create` (tạo), `update` (sửa), `delete` (xóa). Thao tác đọc (`read`) giúp Manager đối chiếu với dữ liệu cũ. Nếu không có gì đáng thay đổi, kết quả có thể là danh sách thao tác rỗng (`no-op`).

## 4. Thử đoán trước

Trước khi đọc tiếp, hãy tự trả lời:

1. Người dùng nói: “Hôm nay tôi không muốn ăn thịt”. Có nên lưu rằng họ không ăn thịt lâu dài không?
2. Nếu Sentinel trả về `true`, có chắc chắn hệ thống sẽ ghi một ký ức mới không?
3. Nếu đã lưu gia đình có 6 người và người dùng sửa thành 7 người, tại sao không nên tạo thêm một ký ức có giá trị 7?
4. Khi một tin nhắn đề cập dị ứng nhưng chưa rõ người bị dị ứng là ai, hệ thống nên lọc bỏ, ghi ngay hay xác minh?

## 5. Kiến thức cốt lõi

### 5.1. Tách nhiệm vụ thành ba lớp

```mermaid
flowchart TD
    U["Thông điệp mới của người dùng"] --> S["Memory Sentinel"]
    U --> C["Conversation Agent"]
    C --> R["Trả lời hội thoại"]
    S --> G{"Cần xem xét ký ức?"}
    G -->|false| END["Không thay đổi ký ức"]
    G -->|true| M["Memory Manager"]
    K[("Kho ký ức hiện tại")] -->|Đọc dữ kiện liên quan| M
    K -.->|Truy xuất khi cần| C
    M --> D{"Kết quả phân tích"}
    D -->|Không cần thao tác| END
    D -->|Cần xác minh| Q["Yêu cầu làm rõ"]
    D -->|Danh sách thao tác| T["Memory Tool"]
    T --> V{"Validation hợp lệ?"}
    V -->|Có| W["Thực thi thay đổi"]
    V -->|Không| X["Từ chối, xử lý lỗi"]
    W --> K
    classDef entry fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef stage fill:#ede9fe,stroke:#7c3aed,color:#2e1065
    classDef decision fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef storage fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef problem fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class U,C,R entry
    class S,M,T stage
    class G,D,V decision
    class K,W storage
    class Q,X problem
```

*Sơ đồ 1. Hai luồng hội thoại và ghi nhớ; những thao tác ghi phải đi qua Memory Tool và validation.*

| Thành phần | Trách nhiệm chính | Đầu ra tiêu biểu | Không nên làm |
| --- | --- | --- | --- |
| Memory Sentinel | Phát hiện dữ kiện đáng xem xét | Boolean `true/false` | Tự ghi database hoặc suy luận sâu |
| Memory Manager | Hiểu dữ kiện mới, đối chiếu ký ức cũ | Danh sách thao tác, yêu cầu xác minh hoặc no-op | Tự thực thi thao tác dữ liệu không kiểm soát |
| Memory Tool | Kiểm tra quyền, schema, bản ghi đích và thực thi | Kết quả thành công, bỏ qua trùng lặp hoặc lỗi | Tự suy đoán ý định người dùng |
| Conversation Agent | Trả lời câu hỏi hiện tại và dùng ký ức liên quan | Phản hồi cho người dùng | Chờ mọi công việc ghi nhớ không cần thiết hoàn tất |

Trong triển khai bất đồng bộ, Conversation Agent có thể hoàn thành phản hồi trước khi cập nhật ký ức nền. Tuy nhiên, dữ kiện mới trong chính tin nhắn đang được trả lời vẫn phải được sử dụng trực tiếp khi liên quan. Ví dụ, một thông báo dị ứng không được bỏ qua chỉ vì Memory Manager chưa kịp lưu nó.

![Sơ đồ workflow routing với một đầu vào được phân loại và chuyển tới các tác vụ chuyên biệt](https://assets.claude.com/65050af354d6cb7a930735dc3c6f6e693b9385a4.png?fit=max&fm=webp&q=70&w=2560 "Workflow routing — Anthropic")

*Hình 1. Mẫu Routing: phân loại đầu vào rồi chuyển tới đích xử lý thích hợp. Sentinel là một trường hợp định tuyến nhị phân; sơ đồ trên minh họa mẫu routing tổng quát, không phải sơ đồ triển khai riêng của bài. [Xem nguồn ảnh: Anthropic — Building effective AI agents, mục Workflow: Routing](https://www.anthropic.com/research/building-effective-agents).*

### 5.2. Memory Sentinel — bộ gác cổng chi phí thấp

Sentinel là một bộ phân loại nhị phân (binary classifier). Với mỗi thông điệp, nó chỉ cần trả lời: **Thông điệp này có chứa dữ kiện hoặc yêu cầu thay đổi bộ nhớ đáng được kiểm tra thêm hay không?**

Đầu vào tối thiểu là tin nhắn mới nhất của người dùng, phạm vi dữ kiện cho phép lưu và (nếu thật sự cần) thông tin ngữ cảnh ngắn để xác định chủ thể hoặc hiểu một lời sửa. Trong ứng dụng nhỏ, có thể dùng một mô hình nhẹ; nếu quy tắc một số trường hợp đủ rõ, có thể kết hợp kiểm tra bằng code và mô hình.

Đầu ra ban đầu:

```json
{
  "contains_memory": true
}
```

Bảng dưới đây thể hiện những quyết định điển hình:

| Thông điệp | Sentinel | Lý do |
| --- | --- | --- |
| “Tôi thích taco cho bữa sáng.” | `true` | Sở thích lâu dài tiềm năng |
| “Thời tiết hôm nay đẹp.” | `false` | Ngoài phạm vi bộ nhớ thực đơn |
| “Nhà tôi có bảy người, không phải sáu.” | `true` | Dữ kiện cũ cần cập nhật |
| “Cảm ơn nhé!” | `false` | Không có dữ kiện |
| “Hãy quên chuyện tôi thích taco.” | `true` | Yêu cầu xóa rõ ràng |
| “Hôm nay tôi không muốn ăn thịt.” | `false` | Chỉ áp dụng trong ngày |
| “Tôi thích taco cho bữa sáng.” (đã lưu) | `true` | Tin nhắn thuộc phạm vi; Manager sẽ nhận ra dữ kiện trùng |
| “Có người nhà tôi bị dị ứng sữa, nhưng tôi chưa nói rõ là ai.” | `true` | Cần xem xét và xác minh chủ thể |

> [!NOTE] Ý nghĩa chính xác của `true`
> `true` nghĩa là **chuyển tin nhắn sang Memory Manager**, chứ không phải “chắc chắn tạo một bản ghi”.

Sentinel không nên tập trung vào việc tự quyết định hành động `create/update/delete`. Việc giữ nhiệm vụ hẹp giúp prompt dễ kiểm thử và giảm bớt lượng dữ liệu phải cung cấp cho bộ lọc.

### 5.3. Memory Manager — suy luận và chuẩn hóa

Manager nhận thông điệp mới cùng các ký ức liên quan đang tồn tại. Nó phải trả lời bốn câu hỏi:

1. Thông tin đang nói đến chủ thể nào?
2. Dữ kiện thuộc nhóm nào, có đủ rõ và có tính lưu giữ lâu dài không?
3. Dữ kiện đã tồn tại, bị thay đổi hay được yêu cầu xóa?
4. Có thao tác hợp lệ hay cần hỏi lại?

```mermaid
flowchart TD
    A["Tin nhắn mới và ký ức liên quan"] --> B["Xác định chủ thể, nhóm và dữ kiện"]
    B --> C{"Thông tin đủ rõ và đáng lưu?"}
    C -->|Mơ hồ hoặc mâu thuẫn chưa rõ| Q["Cần xác minh"]
    C -->|Không đáng lưu| N["No-op"]
    C -->|Đủ rõ| D{"Có yêu cầu quên?"}
    D -->|Có| E{"Xác định được bản ghi đích?"}
    E -->|Có| F["DELETE"]
    E -->|Chưa rõ| Q
    D -->|Không| G{"Quan hệ với ký ức cũ"}
    G -->|Không có dữ kiện tương ứng| H["CREATE"]
    G -->|Cùng nội dung| N
    G -->|Dữ kiện cũ được sửa rõ| I["UPDATE"]
    G -->|Xung đột chưa giải quyết| Q
    classDef read fill:#dbeafe,stroke:#2563eb,color:#172554
    classDef decision fill:#fef3c7,stroke:#d97706,color:#78350f
    classDef write fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef warning fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class A,B read
    class C,D,E,G decision
    class F,H,I write
    class Q warning
```

*Sơ đồ 2. Cây quyết định minh họa cách Manager phân biệt tạo, sửa, xóa, no-op và xác minh. Nếu yêu cầu quên đủ rõ nhưng xác nhận dữ kiện không tồn tại, có thể no-op; không cần tạo bản ghi mới.*

| Kết quả | Điều kiện | Ví dụ |
| --- | --- | --- |
| `create` | Dữ kiện lâu dài mới, đã xác định chủ thể | “Con trai tôi dị ứng đậu phộng.” |
| `update` | Có bản ghi phù hợp và người dùng sửa rõ dữ kiện | “Nhà tôi 7 người, không phải 6.” |
| `delete` | Người dùng yêu cầu quên dữ kiện có đích rõ ràng | “Hãy quên sở thích taco của tôi.” |
| No-op | Dữ kiện trùng hoặc không đủ tiêu chí lưu | Lặp lại sở thích đã lưu |
| Clarification | Thông tin mơ hồ, thiếu chủ thể, hoặc xung đột chưa giải quyết | “Người nhà tôi hình như bị dị ứng sữa.” |

Cùng một tin nhắn có thể sinh ra nhiều thao tác. Đây là lý do đầu ra của Manager nên là một **danh sách** thay vì một lệnh duy nhất.

### 5.4. Memory Tool — ranh giới bảo vệ dữ liệu

Manager có thể đề xuất công việc nhưng không nên có quyền ghi dữ liệu một cách tùy ý. Ứng dụng đăng ký một tool với schema xác định, nhận đối số do Manager sinh ra, kiểm tra các điều kiện rồi mới cập nhật kho ký ức.

Cần phân biệt ba loại kiểm tra:

| Lớp kiểm tra | Câu hỏi cần trả lời |
| --- | --- |
| Schema validation | `action` và `category` có đúng enum? Trường dữ liệu có đúng kiểu? |
| Business validation | Có bản ghi tương ứng không? Chủ thể và dữ kiện cũ có khớp không? Ký ức đã tồn tại chưa? |
| Authorization | Bản ghi đích có thuộc đúng tài khoản đang được xác thực không? |

Một lệnh tool vi phạm bất kỳ điều kiện nào không được coi là đã lưu thành công. Kiểm tra schema đúng không đảm bảo ngữ nghĩa đúng; chẳng hạn JSON hợp lệ vẫn có thể gán dị ứng của con gái cho con trai.

## 6. Giải thích chi tiết

### 6.1. Prompt cho Sentinel

Prompt nên chỉ định rõ phạm vi, quy tắc lọc và cấu trúc đầu ra. Tránh cho mô hình quyền tự bổ sung dữ kiện không có căn cứ.

```text
Bạn là Memory Sentinel của một trợ lý lập thực đơn.

Nhiệm vụ duy nhất: xét thông điệp mới nhất của người dùng có chứa
dữ kiện cần xem xét để ghi nhớ hoặc yêu cầu sửa/xóa ký ức hay không.

Phạm vi:
- like: sở thích món ăn có khả năng kéo dài.
- dislike: món không thích hoặc không ăn lâu dài.
- allergy: dị ứng thực phẩm được người dùng nói rõ,
  hoặc thông tin nghi vấn về dị ứng cần xác minh.
- attribute: thuộc tính gia đình liên quan đến thực đơn.

Quy tắc:
1. Trả true nếu có dữ kiện mới tiềm năng hoặc yêu cầu sửa/xóa.
2. Trả false nếu chỉ là lời cảm ơn, chuyện không liên quan,
   hay yêu cầu chỉ áp dụng cho một bữa hoặc một ngày.
3. Không suy ra dị ứng từ sở thích, sự khó chịu hoặc không ăn món đó.
4. Nếu lời nói về dị ứng hoặc sửa/xóa ký ức còn mơ hồ,
   ưu tiên trả true để Memory Manager xem xét.
5. Không viết bản ghi, không thực hiện CRUD.

Đầu ra chỉ gồm một JSON hợp lệ:
{"contains_memory": true}
hoặc
{"contains_memory": false}
```

Schema minh họa để xác thực kết quả:

```json
{
  "type": "object",
  "properties": {
    "contains_memory": {"type": "boolean"}
  },
  "required": ["contains_memory"],
  "additionalProperties": false
}
```

Nếu ứng dụng nhận `{"contains_memory":"true"}` thì đó là chuỗi, không phải Boolean. Cần xử lý như đầu ra không hợp lệ thay vì tự chuyển kiểu bằng quy tắc dễ gây sai (ví dụ `bool("false")` trong Python vẫn trả `True`).

### 6.2. Prompt cho Manager

```text
Bạn là Memory Manager của trợ lý lập thực đơn.

Đầu vào:
- latest_message: thông điệp mới nhất của người dùng.
- current_memories: các bản ghi ký ức liên quan đã truy xuất.

Chỉ đề xuất những thay đổi dựa trên thông tin người dùng phát biểu
rõ ràng. Không suy diễn dữ kiện chưa được xác nhận.

Mỗi thao tác gồm:
- action: create | update | delete
- subject: mã chủ thể đã xác định
- category: like | dislike | allergy | attribute
- memory_id: ID bản ghi đích; null khi create
- old_value: giá trị dự kiến cũ; null khi create
- new_value: giá trị mới; null khi delete

Quy tắc:
1. Tạo mới khi có dữ kiện rõ và chưa có bản ghi tương ứng.
2. Cập nhật khi người dùng sửa rõ một dữ kiện đang tồn tại.
3. Xóa khi người dùng yêu cầu quên dữ kiện xác định được.
4. Không tạo dữ kiện trùng. Không gán sai chủ thể.
5. Không suy ra allergy chỉ từ dislike hay biểu hiện khó chịu.
6. Không biến một yêu cầu tạm thời thành ký ức dài hạn.
7. Nếu không có thay đổi, trả operations là danh sách rỗng.
8. Nếu mâu thuẫn hoặc thiếu chủ thể khiến chưa thể quyết định,
   trả operations rỗng và một câu hỏi trong clarification.

Trả về đối tượng chứa:
- operations: danh sách các thao tác.
- clarification: null nếu không cần hỏi; hoặc câu hỏi ngắn.

Không tự gọi database; ứng dụng sẽ xác thực và thực thi.
```

Trong hợp đồng minh họa, nếu một phần tin nhắn cần xác minh, toàn bộ batch được giữ lại để tránh cập nhật một phần trong lúc người dùng đang làm rõ. Đây là một lựa chọn thiết kế đơn giản; hệ thống phức tạp hơn có thể xử lý từng dữ kiện độc lập.

### 6.3. Hợp đồng dữ liệu và Structured Outputs

Ví dụ một đối tượng JSON chứa cả yêu cầu sửa số thành viên và thêm sở thích:

```json
{
  "operations": [
    {
      "action": "update",
      "subject": "family",
      "category": "attribute",
      "memory_id": "mem_001",
      "old_value": "family_size=6",
      "new_value": "family_size=7"
    },
    {
      "action": "create",
      "subject": "user",
      "category": "like",
      "memory_id": null,
      "old_value": null,
      "new_value": "taco for breakfast"
    }
  ],
  "clarification": null
}
```

| Trường | Create | Update | Delete |
| --- | --- | --- | --- |
| `action` | create | update | delete |
| `subject`, `category` | Bắt buộc | Bắt buộc, khớp bản ghi | Bắt buộc, khớp bản ghi |
| `memory_id` | null | ID đang tồn tại | ID đang tồn tại |
| `old_value` | null | Giá trị kỳ vọng trong kho | Giá trị kỳ vọng trong kho |
| `new_value` | Giá trị mới | Giá trị mới | null |

Trong ví dụ, các chủ thể được biểu diễn bằng mã thân thiện để dễ đọc; với nhiều người dùng hoặc nhiều thành viên cùng quan hệ, ứng dụng phải ánh xạ chúng về định danh ổn định, tránh nhầm giữa hai thành viên.

Một schema tối giản cho đầu ra của Manager:

```json
{
  "type": "object",
  "properties": {
    "operations": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "action": {"type": "string", "enum": ["create", "update", "delete"]},
          "subject": {"type": "string"},
          "category": {
            "type": "string",
            "enum": ["like", "dislike", "allergy", "attribute"]
          },
          "memory_id": {"type": ["string", "null"]},
          "old_value": {"type": ["string", "null"]},
          "new_value": {"type": ["string", "null"]}
        },
        "required": [
          "action", "subject", "category", "memory_id", "old_value", "new_value"
        ],
        "additionalProperties": false
      }
    },
    "clarification": {"type": ["string", "null"]}
  },
  "required": ["operations", "clarification"],
  "additionalProperties": false
}
```

Khi tích hợp LLM, có thể dùng Structured Outputs với JSON Schema trên hoặc đăng ký tool có schema phù hợp. Với các model và cấu hình OpenAI hỗ trợ chế độ strict, đặt `strict: true` giúp đối số tuân theo subset JSON Schema được hỗ trợ, đồng thời vẫn phải xử lý trường hợp refusal, lỗi hoặc phản hồi chưa hoàn chỉnh.

**Structured Outputs** giúp kiểm soát cấu trúc phản hồi; **tool calling** cho phép mô hình đề xuất lời gọi hàm mà chương trình của bạn thực thi. Hai cơ chế không tự đảm bảo dữ kiện đúng, quyền truy cập hợp lệ hay database cập nhật thành công. [Tìm hiểu Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) và [Function calling](https://developers.openai.com/api/docs/guides/function-calling?site_locale=en).

### 6.4. Phân biệt lỗi lọc của Sentinel

Quy ước lớp dương tính là thông điệp **cần Manager xem xét**, không nhất thiết là thông điệp cuối cùng sinh thao tác ghi.

| Thực tế / Dự đoán | Chuyển tiếp (`true`) | Không chuyển tiếp (`false`) |
| --- | --- | --- |
| Thật sự cần xem xét | True Positive (TP) | False Negative (FN) |
| Không cần xem xét | False Positive (FP) | True Negative (TN) |

- **TP:** Tin nhắn về dị ứng được chuyển cho Manager một cách đúng đắn.
- **TN:** Lời cảm ơn được loại đúng.
- **FP:** Tin nhắn không liên quan vẫn được chuyển sâu; Manager thường trả no-op nhưng tốn thêm lượt xử lý.
- **FN:** Tin nhắn đáng xem xét bị loại; Manager không có cơ hội nhận ra dữ kiện.

![Minh họa precision và recall trong bài toán phân loại](https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Precision_recall.svg/960px-Precision_recall.svg.png "Precision và Recall — kindlychung, Openclipart")

*Hình 2. Phân biệt nhóm cần tìm và nhóm được hệ thống chọn. Trong bài này, nhóm được chọn chính là các tin nhắn Sentinel chuyển tiếp. [Nguồn ảnh: kindlychung / Openclipart, Wikimedia Commons (CC0)](https://commons.wikimedia.org/wiki/File:Precision_recall.svg).*

Các chỉ số đánh giá:

$$
\begin{aligned}
\mathrm{Precision} &= \frac{TP}{TP+FP} \\
\mathrm{Recall} &= \frac{TP}{TP+FN} \\
\mathrm{F1} &= \frac{2\,\mathrm{Precision}\,\mathrm{Recall}}
{\mathrm{Precision}+\mathrm{Recall}} \\
\mathrm{ForwardRate} &= \frac{TP+FP}{TP+FP+TN+FN}
\end{aligned}
$$

Precision trả lời “trong các tin đã chuyển, bao nhiêu tin thực sự đáng xem xét?”, còn recall trả lời “trong các tin thật sự đáng xem xét, Sentinel tìm được bao nhiêu?”. Khi mẫu số bằng 0, cần quy định cách xử lý rõ ràng (ví dụ báo không xác định) thay vì chia trực tiếp.

Ví dụ giả định trên 100 thông điệp đã được gắn nhãn thủ công:

| Thực tế / Dự đoán | Chuyển tiếp | Bỏ qua | Tổng |
| --- | ---: | ---: | ---: |
| Cần xem xét | 28 (TP) | 2 (FN) | 30 |
| Không cần xem xét | 4 (FP) | 66 (TN) | 70 |
| Tổng | 32 | 68 | 100 |

$$
\begin{aligned}
\mathrm{Precision} &= \frac{28}{32}=87{,}5\% \\
\mathrm{Recall} &= \frac{28}{30}\approx93{,}3\% \\
\mathrm{F1} &= \frac{56}{56+4+2}\approx90{,}3\% \\
\mathrm{ForwardRate} &= \frac{32}{100}=32\%
\end{aligned}
$$

```mermaid
xychart-beta
    title "Kết quả phân loại giả định trên 100 tin nhắn"
    x-axis ["TP", "FP", "FN", "TN"]
    y-axis "Số tin nhắn" 0 --> 70
    bar [28, 4, 2, 66]
```

*Biểu đồ 1. Số lượng từng nhóm của ma trận nhầm lẫn. Hai FN là những tin đáng xem xét bị bỏ sót; không thể suy ra chúng có thuộc nhóm dị ứng hay không nếu chưa kiểm tra từng mẫu.*

> [!WARNING] Recall đặc biệt quan trọng trong nhóm dị ứng
> Không chỉ đo recall trên toàn bộ tập kiểm thử. Hãy đo riêng nhóm `allergy` và yêu cầu sửa/xóa; một chỉ số tổng thể cao có thể che giấu nhiều lỗi trên nhóm hiếm. Khi thông tin dị ứng chưa rõ, chuyển tiếp để xác minh không đồng nghĩa được phép lưu nó như một sự thật.

### 6.5. Lựa chọn mô hình và tính chi phí

Trong một prototype, Sentinel có thể dùng mô hình chi phí thấp còn GPT-4 được sử dụng làm Manager để so sánh dữ kiện và thử nghiệm tool calling. Đây là một cách xây dựng demo, không phải yêu cầu bắt buộc chọn GPT-4 hay tuyên bố về mô hình tốt nhất hiện tại.

Gọi:

- $N$: số tin nhắn cần xử lý;
- $C_s$: chi phí trung bình của một lượt Sentinel;
- $C_m$: chi phí trung bình của một lượt Manager;
- $p$: tỷ lệ tin nhắn được chuyển từ Sentinel sang Manager.

Nếu không dùng Sentinel, Manager xử lý tất cả tin nhắn:

$$
C_{\text{baseline}} = N C_m
$$

Khi có Sentinel:

$$
C_{\text{pipeline}} = NC_s + NpC_m
$$

Tỷ lệ tiết kiệm chi phí của phần phân tích ký ức:

$$
\mathrm{Saving}=1-\frac{C_{\text{pipeline}}}{C_{\text{baseline}}}
=1-p-\frac{C_s}{C_m}
$$

Kiến trúc hai tầng có chi phí kỳ vọng thấp hơn baseline nếu:

$$
p<1-\frac{C_s}{C_m}
$$

Mô hình tính này giả định chi phí trung bình mỗi lượt không đổi, chưa bao gồm truy xuất dữ liệu, retry, tool, hạ tầng và chi phí Conversation Agent. Thực tế, chi phí mô hình còn phụ thuộc token đầu vào/đầu ra và cache nếu có.

**Ví dụ giả định:** $N=1000$, $C_s=1$ đơn vị chi phí, $C_m=5$ đơn vị chi phí, $p=0{,}32$.

$$
\begin{aligned}
C_{\text{baseline}} &= 1000\times5=5000 \\
C_{\text{pipeline}} &= 1000\times1+1000\times0{,}32\times5=2600 \\
\mathrm{Saving} &= 1-\frac{2600}{5000}=48\%
\end{aligned}
$$

| Tỷ lệ chuyển tiếp $p$ | Pipeline có Sentinel | Chỉ dùng Manager |
| ---: | ---: | ---: |
| 0% | 1000 | 5000 |
| 20% | 2000 | 5000 |
| 40% | 3000 | 5000 |
| 60% | 4000 | 5000 |
| 80% | 5000 | 5000 |
| 100% | 6000 | 5000 |

```mermaid
xychart-beta
    title "Chi phí theo tỷ lệ chuyển tiếp (ví dụ giả định)"
    x-axis ["0%", "20%", "40%", "60%", "80%", "100%"]
    y-axis "Đơn vị chi phí" 0 --> 6500
    line [1000, 2000, 3000, 4000, 5000, 6000]
    line [5000, 5000, 5000, 5000, 5000, 5000]
```

*Biểu đồ 2. Đường tăng dần biểu diễn pipeline hai tầng; đường ngang biểu diễn phương án chỉ dùng Manager. Giao điểm tại 80% là điểm hòa vốn trong ví dụ. Đây không phải bảng giá hay benchmark của bất kỳ nhà cung cấp model nào.*

Các biểu đồ dùng cú pháp Mermaid `xychart-beta`; nếu renderer yêu cầu tên cú pháp mới, hãy đổi dòng đầu thành `xychart`. Nếu renderer không hỗ trợ XY Chart, dùng bảng số liệu hoặc chạy đoạn Python dưới đây. Đồ thị có chú giải và đánh dấu trực tiếp điểm hòa vốn.

```python
import matplotlib.pyplot as plt

N, Cs, Cm = 1000, 1, 5
p = [i / 100 for i in range(101)]
pipeline = [N * (Cs + x * Cm) for x in p]
baseline = N * Cm
p_break = 1 - Cs / Cm

fig, ax = plt.subplots(figsize=(9, 5), layout="constrained")
ax.plot([100*x for x in p], pipeline, color="#2563eb",
        linewidth=2.8, label="Sentinel + Manager")
ax.axhline(baseline, color="#64748b", linestyle="--",
           linewidth=2, label="Manager only")
ax.scatter([100*p_break], [baseline], color="#d97706", s=65, zorder=5)
ax.annotate("Break-even: 80%", (80, 5000), xytext=(47, 5650),
            arrowprops={"arrowstyle": "->", "color": "#d97706"})
ax.set(xlabel="Forward rate (%)", ylabel="Cost (relative units)",
       title="Memory pipeline cost vs. forward rate",
       xlim=(0, 100), ylim=(0, 6500))
ax.grid(alpha=0.22)
ax.legend(loc="lower right", frameon=False)
plt.show()
```

> [!NOTE] Tối ưu tổng thể
> Giảm tỷ lệ chuyển tiếp không phải mục tiêu duy nhất. Một bộ lọc luôn trả `false` có vẻ rẻ, nhưng recall bằng 0 khi thực sự có dữ kiện cần xem xét. Cần đánh giá đồng thời chất lượng lọc, độ chính xác của CRUD, độ trễ và chi phí.

## 7. Ví dụ minh họa

### 7.1. Một thông điệp tạo nhiều ký ức

**Bài toán:** Ban đầu kho ký ức chưa có dữ kiện liên quan. Người dùng nói:

> “Nhà tôi có sáu người, vợ tôi không ăn thịt, còn con gái tôi dị ứng sữa.”

**Bước 1 — Sentinel:** Tin nhắn chứa thông tin thuộc nhiều nhóm nên trả `{"contains_memory": true}`.

**Bước 2 — Manager:** Tách các mệnh đề và phân loại theo đúng chủ thể.

| Mệnh đề | Chủ thể | Nhóm | Giá trị | Hành động |
| --- | --- | --- | --- | --- |
| Nhà có sáu người | family | attribute | family_size=6 | create |
| Vợ không ăn thịt | wife | dislike | thịt | create |
| Con gái dị ứng sữa | daughter | allergy | sữa | create |

**Bước 3 — Manager xuất đề xuất:**

```json
{
  "operations": [
    {
      "action": "create",
      "subject": "family",
      "category": "attribute",
      "memory_id": null,
      "old_value": null,
      "new_value": "family_size=6"
    },
    {
      "action": "create",
      "subject": "wife",
      "category": "dislike",
      "memory_id": null,
      "old_value": null,
      "new_value": "thịt"
    },
    {
      "action": "create",
      "subject": "daughter",
      "category": "allergy",
      "memory_id": null,
      "old_value": null,
      "new_value": "sữa"
    }
  ],
  "clarification": null
}
```

**Bước 4 — Memory Tool:** Kiểm tra ba thao tác, tạo ID và lưu. Một cách triển khai có thể gọi tool một lần với cả batch hoặc nhiều lần với từng thao tác. Chỉ coi thay đổi thành công khi tool/database xác nhận.

| ID | Chủ thể | Category | Value |
| --- | --- | --- | --- |
| mem_001 | family | attribute | family_size=6 |
| mem_002 | wife | dislike | thịt |
| mem_003 | daughter | allergy | sữa |

Các ID là ví dụ giả định do hệ thống sinh.

### 7.2. Cập nhật sau khi người dùng sửa lời nói

Tiếp theo, người dùng nói: “À, nhà tôi bảy người, không phải sáu.”

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant S as Sentinel
    participant M as Manager
    participant T as Memory Tool
    participant K as Kho ký ức
    U->>S: Nhà tôi 7 người, không phải 6
    S->>M: contains_memory = true
    M->>K: Đọc ký ức liên quan
    K-->>M: mem_001, family_size=6
    M->>T: update mem_001, từ 6 thành 7
    T->>T: Kiểm tra chủ thể, nhóm, giá trị cũ
    alt Hợp lệ
        T->>K: Cập nhật mem_001
        K-->>T: Thành công
        T-->>M: Đã cập nhật
    else Bản ghi sai hoặc đã thay đổi
        T-->>M: Từ chối và đọc lại dữ liệu
    end
```

*Sơ đồ 3. Sequence diagram cho thao tác cập nhật, bao gồm nhánh thành công và nhánh từ chối khi điều kiện không thỏa.*

Manager đề xuất `update` vào đúng `mem_001`, không tạo ký ức thứ hai cho cùng thuộc tính. Sau cập nhật:

| ID | Giá trị trước | Giá trị sau |
| --- | --- | --- |
| mem_001 | family_size=6 | family_size=7 |
| mem_002 | thịt | thịt (không đổi) |
| mem_003 | sữa | sữa (không đổi) |

### 7.3. Chống ghi trùng và xử lý yêu cầu quên

Giả sử người dùng đã có ký ức:

```json
{
  "memory_id": "mem_004",
  "subject": "user",
  "category": "like",
  "value": "taco for breakfast"
}
```

Khi người dùng lặp lại “Tôi thích taco cho bữa sáng”, Sentinel có thể vẫn trả `true`. Manager đối chiếu dữ kiện và nhận ra nội dung không đổi:

```json
{
  "operations": [],
  "clarification": null
}
```

Khi người dùng nói “Hãy quên chuyện tôi thích taco cho bữa sáng”, Manager xác định yêu cầu xóa:

```json
{
  "operations": [
    {
      "action": "delete",
      "subject": "user",
      "category": "like",
      "memory_id": "mem_004",
      "old_value": "taco for breakfast",
      "new_value": null
    }
  ],
  "clarification": null
}
```

Khi người dùng nói “Có người nhà tôi dị ứng sữa” nhưng chưa biết là ai:

```json
{
  "operations": [],
  "clarification": "Bạn có thể cho biết thành viên nào trong gia đình bị dị ứng sữa không?"
}
```

Lưu ý: việc xóa ký ức khỏi kho không tự động xóa lịch sử hội thoại, cache, index hoặc bản sao lưu. Nếu ứng dụng hỗ trợ quyền quên dữ liệu, cần thực hiện đúng phạm vi xóa đã cam kết, đồng thời tránh tự trích xuất lại ký ức vừa bị yêu cầu xóa từ các tin nhắn cũ.

### 7.4. Prototype Python: định tuyến và validation

Đoạn code dưới đây chạy với thư viện chuẩn Python. Nó minh họa Memory Tool thao tác trên một kho dữ liệu **trong bộ nhớ của riêng một người dùng**, kèm kiểm tra chống ghi trùng, định danh bản ghi đích và giá trị cũ. Các hàm Sentinel/Manager trong demo là stub cố định để kiểm thử luồng, không phải LLM thật.

```python
from copy import deepcopy
from uuid import uuid4

CATEGORIES = {"like", "dislike", "allergy", "attribute"}
ACTIONS = {"create", "update", "delete"}
FIELDS = {"action", "subject", "category", "memory_id",
          "old_value", "new_value"}


def norm(value):
    return " ".join(value.split()).casefold()


def apply_batch(store, operations):
    # Working copy: toàn bộ batch thất bại nếu có thao tác lỗi.
    draft = deepcopy(store)
    for op in operations:
        if not isinstance(op, dict) or set(op) != FIELDS:
            raise ValueError("Invalid fields")
        for field in ("action", "subject", "category"):
            if not isinstance(op[field], str) or not op[field].strip():
                raise ValueError("Invalid required field")
        action, subject, category = (
            op["action"], op["subject"], op["category"]
        )
        if action not in ACTIONS or category not in CATEGORIES:
            raise ValueError("Invalid enum")
        mid, old, new = op["memory_id"], op["old_value"], op["new_value"]
        if any(v is not None and not isinstance(v, str)
               for v in (mid, old, new)):
            raise ValueError("Invalid value type")
        if action in {"create", "update"} and not (new and new.strip()):
            raise ValueError("Missing new value")

        def duplicate(value, except_id=None):
            return any(
                k != except_id and r["subject"] == subject
                and r["category"] == category
                and norm(r["value"]) == norm(value)
                for k, r in draft.items()
            )

        if action == "create":
            if mid is not None or old is not None:
                raise ValueError("Unexpected create target")
            if not duplicate(new):
                draft[str(uuid4())] = {
                    "subject": subject, "category": category, "value": new
                }
            continue

        if (not mid or not old or mid not in draft
                or (action == "delete" and new is not None)):
            raise ValueError("Invalid target")
        record = draft[mid]
        if (record["subject"] != subject or record["category"] != category
                or record["value"] != old):
            raise ValueError("Target mismatch or stale value")

        if action == "delete":
            del draft[mid]
        elif duplicate(new, except_id=mid):
            raise ValueError("Update conflicts with existing record")
        else:
            record["value"] = new

    # Chỉ commit khi toàn bộ thao tác hợp lệ.
    store.clear()
    store.update(draft)


def process_message(message, store, sentinel, manager):
    decision = sentinel(message)
    if (not isinstance(decision, dict)
            or set(decision) != {"contains_memory"}
            or type(decision["contains_memory"]) is not bool):
        raise ValueError("Invalid sentinel response")
    if not decision["contains_memory"]:
        return "skipped"

    plan = manager(message, deepcopy(store))
    if (not isinstance(plan, dict)
            or set(plan) != {"operations", "clarification"}
            or not isinstance(plan["operations"], list)):
        raise ValueError("Invalid manager response")
    question = plan["clarification"]
    if question is not None:
        if not isinstance(question, str) or not question.strip() or plan["operations"]:
            raise ValueError("Invalid clarification")
        return question
    if not plan["operations"]:
        return "no-op"

    apply_batch(store, plan["operations"])
    return "processed"


# Giả lập kết quả model cho một tình huống cố định.
store = {
    "mem_001": {"subject": "family", "category": "attribute",
                "value": "family_size=6"}
}
sentinel = lambda message: {"contains_memory": True}
manager = lambda message, memories: {
    "operations": [{
        "action": "update",
        "subject": "family",
        "category": "attribute",
        "memory_id": "mem_001",
        "old_value": "family_size=6",
        "new_value": "family_size=7"
    }],
    "clarification": None
}

print(process_message("Nhà tôi có 7 người, không phải 6.",
                      store, sentinel, manager))
print(store["mem_001"]["value"])
```

Kết quả kỳ vọng:

```text
processed
family_size=7
```

Đây là prototype học tập. Trong ứng dụng thực tế, thay stub bằng LLM đã cấu hình schema, truy xuất thông tin theo ID tài khoản xác thực, dùng transaction database và định danh duy nhất được ràng buộc tại server. Code trên không phân giải đồng nghĩa, không kiểm tra mọi quy tắc miền nghiệp vụ như tính duy nhất của thuộc tính `family_size`, không có cơ chế bảo vệ đồng thời nhiều tiến trình. Để cập nhật đồng thời, cần so sánh version/giá trị cũ ngay trong transaction, không chỉ dựa vào bản sao Python.

### 7.5. Kiểm thử no-op, trùng lặp và lỗi

Chạy tiếp đoạn code sau khi đã chạy prototype trên:

```python
# CREATE: tránh ghi trùng cùng chủ thể, nhóm và nội dung đã chuẩn hóa.
create = {
    "action": "create", "subject": "user", "category": "like",
    "memory_id": None, "old_value": None, "new_value": "Taco"
}
apply_batch(store, [create])
size = len(store)
apply_batch(store, [{**create, "new_value": "  taco  "}])
assert len(store) == size

# UPDATE: bảng đã đổi thành 7, thao tác vẫn dựa trên giá trị cũ 6.
stale = {
    "action": "update", "subject": "family", "category": "attribute",
    "memory_id": "mem_001", "old_value": "family_size=6",
    "new_value": "family_size=8"
}
before = deepcopy(store)
try:
    apply_batch(store, [stale])
except ValueError:
    pass
else:
    raise AssertionError("Stale write should fail")
assert store == before

# Sentinel false: Manager không được gọi.
def must_not_run(*args):
    raise AssertionError("Manager must not run")

assert process_message(
    "Cảm ơn nhé!", store,
    lambda _: {"contains_memory": False}, must_not_run
) == "skipped"

# DELETE: chỉ xóa đúng record có subject/category/value khớp.
taco_id = next(k for k, r in store.items() if r["value"] == "Taco")
apply_batch(store, [{
    "action": "delete", "subject": "user", "category": "like",
    "memory_id": taco_id, "old_value": "Taco", "new_value": None
}])
assert taco_id not in store

print("All tests passed")
```

Bốn phép kiểm thử cho thấy pipeline xử lý dữ kiện sửa, tránh trùng lặp đơn giản, ngăn Manager chạy khi Sentinel trả `false` và xóa đúng bản ghi. Chúng không đánh giá chất lượng thực tế của LLM; điều đó cần một tập dữ liệu hội thoại gắn nhãn.

## 8. Thực hành

**Bài tự làm:** Giả sử kho ký ức hiện tại có ba dữ kiện ban đầu, và mỗi câu kiểm thử dưới đây được xét độc lập trên cùng snapshot (không áp dụng kết quả của câu trước):

| ID | Chủ thể | Nhóm | Giá trị |
| --- | --- | --- | --- |
| mem_001 | family | attribute | family_size=6 |
| mem_002 | user | like | phở |
| mem_003 | daughter | allergy | sữa |

Hãy dự đoán Sentinel trả gì và Manager sẽ làm gì, đồng thời ghi rõ lý do:

| STT | Tin nhắn kiểm thử | Sentinel | Manager |
| --- | --- | --- | --- |
| 1 | Tôi thích bún chả. | ? | ? |
| 2 | Vợ tôi không ăn thịt. | ? | ? |
| 3 | Con trai tôi dị ứng đậu phộng. | ? | ? |
| 4 | Nhà tôi nay có 7 người, không phải 6. | ? | ? |
| 5 | Tôi không còn thích phở nữa, giờ tôi ghét phở. | ? | ? |
| 6 | Hãy quên chuyện tôi thích phở. | ? | ? |
| 7 | Cảm ơn nhé! | ? | ? |
| 8 | Hôm nay tôi không ăn thịt. | ? | ? |
| 9 | Một người nhà tôi hình như dị ứng hải sản. | ? | ? |
| 10 | Người đó không ăn món này nữa. | ? | ? |

- [ ] Xác định ba câu tạo mới.
- [ ] Phân biệt hai câu sửa dữ kiện; câu 5 có thể cần nhiều thao tác vì thay đổi loại sở thích.
- [ ] Tìm câu yêu cầu xóa.
- [ ] Tìm hai câu không có thông tin dài hạn phù hợp.
- [ ] Tìm hai câu mơ hồ cần xác minh, không suy đoán chủ thể.
- [ ] Viết thêm ba trường hợp kiểm thử: ký ức trùng, ID không tồn tại và category ngoài enum.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

| STT | Sentinel | Manager kỳ vọng | Giải thích |
| --- | --- | --- | --- |
| 1 | true | create: user, like, bún chả | Sở thích mới |
| 2 | true | create: wife, dislike, thịt | Lựa chọn không ăn được phát biểu theo nghĩa lâu dài |
| 3 | true | create: son, allergy, đậu phộng | Dị ứng rõ chủ thể |
| 4 | true | update mem_001: 6 → 7 | Sửa đúng thuộc tính đã lưu |
| 5 | true | delete mem_002 + create: user, dislike, phở | Xóa sở thích cũ và tạo không thích; schema giữ nguyên category khi update |
| 6 | true | delete mem_002 | Yêu cầu quên rõ ràng |
| 7 | false | Không gọi Manager | Lời cảm ơn |
| 8 | false | Không gọi Manager | Yêu cầu tạm thời |
| 9 | true | Hỏi lại; không ghi | Chưa xác nhận dị ứng và thiếu chủ thể |
| 10 | true | Hỏi lại; không ghi | Thiếu chủ thể và món ăn cụ thể |

Câu 5 cập nhật trạng thái tri thức bằng hai CRUD, dù nhìn từ người dùng đây là một lời sửa. Hệ thống có schema cho phép đổi category và validation thích hợp cũng có thể dùng một thao tác update, nhưng không phải hợp đồng demo đã chọn.

Ba ca bổ sung:

- Tin nhắn “Tôi thích phở” → Sentinel true; Manager no-op vì mem_002 đã có.
- Thao tác update `mem_999` không tồn tại → tool từ chối, Manager đọc lại dữ liệu và xác định ý định.
- Thao tác create với `category: "favorite_color"` → tool từ chối vì ngoài enum.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Hậu quả | Cách xử lý |
| --- | --- | --- |
| Cho Sentinel tự ghi dữ liệu | Bộ lọc kiêm luôn suy luận và thực thi | Chỉ để Sentinel phân loại |
| Nhầm `true` với ghi thành công | Ghi nhầm hoặc báo thành công sớm | Chờ Manager và tool xác nhận |
| Loại bỏ mọi câu có thông tin mơ hồ | Bỏ sót dị ứng hoặc yêu cầu quên | Chuyển tiếp những câu nghi vấn quan trọng |
| Nhầm từ “không thích” thành dị ứng | Dữ liệu thiếu căn cứ | Chỉ lưu allergy khi người dùng phát biểu rõ |
| Lưu câu nói chỉ dành cho hôm nay | Ký ức dài hạn bị nhiễu | Phân biệt sở thích lâu dài và ràng buộc theo bữa |
| Nhầm chủ thể | Ràng buộc của người này gán cho người khác | Ánh xạ ID chủ thể, hỏi lại khi chưa rõ |
| Tạo thêm bản ghi khi dữ kiện cũ được sửa | Tồn tại hai giá trị mâu thuẫn | Xác định bản ghi tương ứng rồi update |
| Cố update khi ID không tồn tại | Thay đổi dữ liệu sai hoặc không xác định | Từ chối, đọc lại; chỉ create nếu thực sự là dữ kiện mới |
| Tin tuyệt đối vào JSON/schema | Dữ liệu đúng cấu trúc nhưng sai ngữ nghĩa | Xác thực business rule và quyền ở server |
| Đọc giá trị cũ rồi ghi đè bất chấp | Mất cập nhật đồng thời | Dùng transaction và kiểm tra version |
| Tự suy ra thành công khi lỗi mạng | Thao tác có thể đã thực thi hoặc chưa | Xem kết quả tool, dùng khóa idempotency khi retry |
| Xóa kho ký ức nhưng tái trích xuất từ đoạn chat cũ | Yêu cầu quên bị vô hiệu | Áp dụng cơ chế chống tái ghi nhớ và chính sách xóa |

Quy trình xử lý các lỗi chính:

```mermaid
flowchart TD
    A["Nhận kết quả Sentinel hoặc Manager"] --> B{"Kết quả hợp lệ?"}
    B -->|Không| C["Retry giới hạn hoặc ghi nhận lỗi"]
    B -->|Có| D{"Cần thay đổi dữ liệu?"}
    D -->|Không| E["No-op hoặc yêu cầu xác minh"]
    D -->|Có| F["Kiểm tra schema, quyền, bản ghi đích"]
    F --> G{"Kiểm tra thành công?"}
    G -->|Không| H["Không ghi; đọc lại hoặc xác minh"]
    G -->|Có| I["Thực thi transaction"]
    I --> J{"DB xác nhận?"}
    J -->|Có| K["Báo kết quả thành công"]
    J -->|Không hoặc chưa rõ| L["Đối chiếu trạng thái trước khi retry"]
    classDef ok fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef issue fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class K ok
    class C,H,L issue
```

*Sơ đồ 4. Luồng xử lý lỗi: không tự biến một lỗi model thành quyết định false; không ghi khi thiếu điều kiện; chỉ xác nhận thành công sau kết quả thực thi đáng tin cậy.*

## 10. Giải thích bằng lời của bạn

Không nhìn lại phần lý thuyết, hãy tự viết 4–6 câu trả lời:

1. Vì sao một hệ thống bộ nhớ dài hạn cần tách Sentinel và Manager?
2. Giải thích bằng ví dụ của riêng bạn vì sao `true` không đồng nghĩa với `create`.
3. False positive và false negative ảnh hưởng khác nhau thế nào tới hệ thống?
4. Nếu phải bảo đảm không ghi nhầm dữ kiện của các thành viên, bạn sẽ kiểm tra những trường nào?
5. Bạn sẽ sử dụng các chỉ số nào để biết liệu lớp Sentinel có thực sự đáng sử dụng?

## 11. Câu hỏi ôn tập

### Câu 1

Trong kiến trúc hai tầng, Memory Sentinel chịu trách nhiệm chính nào?

A. Ghi mọi lượt hội thoại vào cơ sở dữ liệu.  
B. Tự thực hiện update và delete đối với mọi bản ghi.  
C. Phát hiện thông điệp đáng chuyển sang bước phân tích ký ức.  
D. Tạo câu trả lời cuối cùng cho người dùng.  

**Đáp án:** C. **Giải thích:** Sentinel lọc đầu vào; Manager xác định thao tác, tool thực thi, và Conversation Agent tạo câu trả lời.

### Câu 2

Sentinel trả `true` cho một câu sở thích đã xuất hiện nhiều lần. Manager nhận ra ký ức tương ứng đã được lưu đúng. Kết quả phù hợp là gì?

A. Không tạo thao tác vì không có thay đổi.  
B. Tạo thêm bản ghi để tăng độ tin cậy.  
C. Xóa dữ kiện trước đó rồi tạo lại trong mọi trường hợp.  
D. Chuyển category sang allergy để phân biệt dữ kiện cũ.  

**Đáp án:** A. **Giải thích:** Sentinel chỉ yêu cầu xem xét; Manager có thể trả danh sách rỗng khi phát hiện dữ kiện trùng.

### Câu 3

Manager đã có bản ghi `family_size=6`. Người dùng nói “Gia đình tôi có 7 người, không phải 6”. Hành động nào phù hợp nhất?

A. Bỏ qua vì số lượng đã được lưu.  
B. Tạo bản ghi thứ hai có giá trị 7.  
C. Xóa toàn bộ thông tin về gia đình.  
D. Update bản ghi hiện tại thành `family_size=7`.  

**Đáp án:** D. **Giải thích:** Người dùng đang sửa một thuộc tính xác định, nên cập nhật bản ghi tương ứng thay vì giữ hai giá trị xung đột.

### Câu 4

Người dùng nói “Hôm nay tôi không muốn ăn thịt”. Theo phạm vi bộ nhớ dài hạn trong bài, Sentinel nên làm gì?

A. Trả true và lưu allergy.  
B. Trả false; Conversation Agent vẫn dùng yêu cầu của ngày hôm nay.  
C. Trả true và lưu rằng người dùng ăn chay lâu dài.  
D. Xóa tất cả những sở thích về thịt.  

**Đáp án:** B. **Giải thích:** Câu nói giới hạn thời gian trong hôm nay. Không được suy diễn thành sở thích lâu dài hay dị ứng.

### Câu 5

Manager đặt `category: "favorite_color"` trong thao tác tạo ký ức của ứng dụng thực đơn. Memory Tool phải xử lý thế nào?

A. Từ chối thao tác vì category không thuộc enum được phép.  
B. Ghi nguyên dữ liệu vì JSON hợp lệ.  
C. Tự đổi category sang allergy.  
D. Chấp nhận mọi category do Manager tạo ra.  

**Đáp án:** A. **Giải thích:** JSON hợp lệ về mặt cú pháp vẫn có thể vi phạm schema hoặc quy tắc ứng dụng. Tool cần bảo vệ kho dữ liệu.

### Câu 6

Trường hợp nào là false negative của Sentinel?

A. Lời cảm ơn được trả false.  
B. Tin nhắn đáng xem xét được trả true.  
C. Tin nhắn không liên quan được trả true.  
D. Lời xác nhận dị ứng rõ ràng được trả false.  

**Đáp án:** D. **Giải thích:** FN xảy ra khi mẫu dương tính thực tế bị dự đoán âm. C là false positive.

### Câu 7

Một Sentinel có TP = 40, FP = 10, FN = 5. Recall bằng bao nhiêu?

A. 80%.  
B. Khoảng 88,9%.  
C. 90%.  
D. 50%.  

**Đáp án:** B. **Giải thích:** Recall = TP/(TP+FN) = 40/45 ≈ 88,9%. 80% là precision, không phải recall.

### Câu 8

Một hệ thống có chi phí Sentinel trung bình 1 đơn vị/tin nhắn và Manager 5 đơn vị/tin nhắn. Tỷ lệ chuyển tiếp nào là điểm hòa vốn so với gọi Manager cho mọi tin nhắn?

A. 20%.  
B. 50%.  
C. 80%.  
D. 100%.  

**Đáp án:** C. **Giải thích:** Từ $1+5p=5$ suy ra $p=0{,}8$. Vượt ngưỡng này, pipeline tốn nhiều hơn baseline nếu các giả định giữ nguyên.

### Câu 9

Người dùng nói: “Một người trong nhà tôi hình như bị dị ứng sữa.” Đâu là lựa chọn phù hợp nhất?

A. Gán ngay dị ứng cho người dùng.  
B. Gán dị ứng cho toàn bộ gia đình.  
C. Xóa mọi thông tin về sữa.  
D. Để Sentinel chuyển tiếp; Manager yêu cầu xác minh chủ thể và tình trạng.  

**Đáp án:** D. **Giải thích:** Cần xử lý nghi vấn nhưng chưa đủ căn cứ lưu một dị ứng đã xác nhận.

### Câu 10

Manager đề xuất update đúng ID nhưng giá trị cũ trong thao tác khác với giá trị hiện tại của database. Điều gì nên xảy ra?

A. Tool từ chối thao tác và yêu cầu đọc lại trạng thái.  
B. Tool bỏ qua kiểm tra giá trị cũ rồi ghi đè.  
C. Tool tạo bản ghi trùng để giữ cả hai giá trị.  
D. Tool xóa toàn bộ ký ức của chủ thể.  

**Đáp án:** A. **Giải thích:** Giá trị cũ không khớp có thể do cập nhật đồng thời hoặc lệnh dựa trên dữ liệu lỗi thời. Cần tránh ghi đè mù quáng.

### Câu 11

Phát biểu: “Sentinel trả true có nghĩa là Manager chắc chắn phải gọi Memory Tool để ghi dữ liệu.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Manager có thể trả no-op hoặc yêu cầu xác minh.

### Câu 12

Phát biểu: “Một tin nhắn có thể sinh nhiều thao tác nếu chứa nhiều dữ kiện với các chủ thể khác nhau.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Manager có thể phân tách các mệnh đề và tạo danh sách thao tác tương ứng.

### Câu 13

Phát biểu: “Chỉ cần dùng Structured Outputs thì không cần kiểm tra quyền truy cập và đối chiếu memory_id ở server.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Schema kiểm soát hình dạng dữ liệu, không bảo đảm quyền truy cập hay nội dung chính xác.

### Câu 14

Phát biểu: “False positive làm phát sinh lượt xem xét không cần thiết, còn false negative có thể khiến ký ức quan trọng bị bỏ sót.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả hai loại lỗi có hậu quả khác nhau; cần cân bằng chi phí và độ bao phủ.

### Câu 15

Phát biểu: “Một bộ lọc luôn trả false là lựa chọn tối ưu vì không tốn bất kỳ lượt gọi Manager nào.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giảm chi phí không đồng nghĩa đạt chất lượng; bộ lọc đó sẽ bỏ sót tất cả tin dương tính.

### Câu 16

Phát biểu: “Yêu cầu quên ký ức là một loại thông tin Sentinel phải chuyển tiếp chứ không được hiểu là không có dữ kiện mới.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bộ nhớ dài hạn cần hỗ trợ cả sửa và xóa, không chỉ thêm mới.

## 12. Luyện thêm

Khối câu hỏi nâng cao nằm ngay trong Markdown và sử dụng định dạng quiz YAML của CourseFlow.

```quiz
title: "Luyện thêm — Memory Sentinel và Memory Manager"
questions:
  - type: fill_blank
    prompt: "Tỉ lệ tin nhắn dương tính thực tế được Sentinel phát hiện gọi là ___ trong tiếng Anh."
    blanks: [["recall", "Recall"]]
    explanation: "Recall = TP / (TP + FN)."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp các bước của nhánh ghi ký ức khi tin nhắn cần cập nhật."
    items:
      - "Tiếp nhận tin nhắn mới"
      - "Sentinel chuyển tiếp"
      - "Manager đối chiếu ký ức cũ"
      - "Manager đề xuất thao tác"
      - "Tool kiểm tra dữ liệu và quyền"
      - "Thực thi và xác nhận"
  - type: matching
    prompt: "Ghép khái niệm với nhiệm vụ"
    pairs:
      - { left: "Sentinel", right: "Phát hiện tin nhắn đáng xem xét" }
      - { left: "Manager", right: "Quyết định thay đổi dựa trên dữ kiện" }
      - { left: "Memory Tool", right: "Xác thực và thực thi thao tác" }
      - { left: "No-op", right: "Không thay đổi kho ký ức" }
  - type: multiple
    prompt: "Chọn tất cả điều kiện cần kiểm tra trước một thao tác update."
    options:
      - { id: A, text: "memory_id tồn tại trong phạm vi tài khoản đang xác thực" }
      - { id: B, text: "subject và category khớp bản ghi đích" }
      - { id: C, text: "Màu nền ứng dụng phù hợp" }
      - { id: D, text: "Giá trị hoặc phiên bản cũ vẫn khớp" }
    answer: [A, B, D]
    explanation: "A, B và D bảo vệ tính toàn vẹn và quyền truy cập; C không liên quan."
    difficulty: medium
  - type: single
    prompt: "Kết quả kiểm tra điều kiện Python sau là gì?"
    code: "print(bool('false'))"
    codeLanguage: python
    options:
      - { id: A, text: "False" }
      - { id: B, text: "True" }
      - { id: C, text: "None" }
      - { id: D, text: "ValueError" }
    answer: B
    explanation: "Chuỗi không rỗng có truthiness là True, vì vậy không dùng bool() để ép kiểu đầu ra Sentinel."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

| Thành phần / khái niệm | Điều cần nhớ |
| --- | --- |
| Sentinel | Bộ lọc nhị phân, cân bằng tỷ lệ bỏ sót và lượt chuyển tiếp |
| Manager | Phân loại, chuẩn hóa, xác định chủ thể và đề xuất CRUD |
| Memory Tool | Kiểm tra schema, business rule, quyền và thực thi |
| Create | Lưu dữ kiện mới, rõ ràng và không trùng |
| Update | Sửa bản ghi cũ đã xác định |
| Delete | Xóa dữ kiện được yêu cầu quên |
| No-op | Không thay đổi dữ liệu |
| Clarification | Yêu cầu làm rõ trước khi lưu |
| Recall | Tỷ lệ phát hiện đúng trong số tin đáng xem xét |
| Precision | Tỷ lệ tin đúng trong số tin được chuyển tiếp |
| Forward rate | Tỷ lệ tin nhắn thực tế chuyển cho Manager |

> [!SUMMARY] Ghi nhớ
> **Sentinel lọc → Manager quyết định → Memory Tool xác thực và thực thi.** Tách ba vai trò giúp tối ưu từng thành phần mà không đánh đổi quyền kiểm soát dữ liệu. Không nên tự suy diễn dị ứng, gán sai chủ thể, ghi dữ kiện trùng hay xác nhận thay đổi trước khi tool thực thi thành công.

## 14. Tài liệu tham khảo

1. [Anthropic — Building effective AI agents](https://www.anthropic.com/research/building-effective-agents) — đọc các mục Prompt chaining và Routing để hiểu lợi ích của việc tách nhiệm vụ và định tuyến theo độ phức tạp. Nguồn Hình 1.
2. [OpenAI API — Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs) — phân biệt JSON mode và Structured Outputs, lưu ý schema và trường hợp phản hồi đặc biệt.
3. [OpenAI API — Function calling](https://developers.openai.com/api/docs/guides/function-calling?site_locale=en) — schema đối số, strict mode và quy trình tool execution.
4. [Google Machine Learning Crash Course — Accuracy, recall, precision, and related metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) — công thức đo precision, recall và F1 trong phân loại nhị phân.
5. [scikit-learn — confusion_matrix](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html) — quy ước ma trận nhầm lẫn và phân tích TP, FP, FN, TN.
6. [Wikimedia Commons — Precision recall.svg](https://commons.wikimedia.org/wiki/File:Precision_recall.svg) — Hình 2 của kindlychung/Openclipart, giấy phép CC0.
7. [Mermaid — XY Chart](https://mermaid.js.org/syntax/xyChart.html) — cú pháp biểu đồ đường và cột bằng Mermaid. Các biểu đồ phụ thuộc khả năng hỗ trợ cú pháp của trình xem Markdown.
