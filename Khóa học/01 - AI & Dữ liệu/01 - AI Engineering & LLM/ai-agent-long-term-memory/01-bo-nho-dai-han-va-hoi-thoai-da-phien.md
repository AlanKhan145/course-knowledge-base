---
id: ai-agent-memory--bai-01
title: "Bộ nhớ dài hạn và bài toán hội thoại đa phiên"
description: "Phân biệt context window, bộ nhớ ngắn hạn và dài hạn; chọn lọc, lưu và truy hồi ký ức qua nhiều phiên hội thoại."
order: 1
difficulty: beginner
language: vi
tags: [ai-agent, llm, memory, long-term-memory, multi-session, sqlite]
objectives:
  - Phân biệt context window, short-term memory và long-term memory.
  - Xác định dữ kiện đáng ghi nhớ, thông tin tạm thời và dữ kiện cần xác minh.
  - Giải thích quy trình chọn lọc, lưu trữ, truy hồi và sử dụng ký ức.
  - Thiết kế bản ghi ký ức đúng chủ thể và phạm vi thời gian.
  - Minh họa khả năng ghi nhớ đa phiên bằng Python và SQLite.
prerequisites:
  - Biết khái niệm LLM và AI Agent ở mức cơ bản.
  - Biết Python và SQL cơ bản nếu muốn chạy ví dụ thực hành.
assessment: true
---

# Bài 01. Bộ nhớ dài hạn và bài toán hội thoại đa phiên

> [!SUMMARY] Tóm tắt
> Một AI Agent hữu ích không chỉ hiểu câu hỏi hiện tại mà còn biết sử dụng thông tin phù hợp từ những cuộc hội thoại trước. Bộ nhớ dài hạn giúp hệ thống chọn lọc, lưu trữ và truy hồi các dữ kiện quan trọng, thay vì phải gửi lại toàn bộ lịch sử trò chuyện vào LLM.

## 1. Tổng quan: Vì sao AI Agent cần bộ nhớ dài hạn?

Hãy tưởng tượng bạn xây dựng một AI Agent tư vấn bữa ăn cho gia đình. Trong lần trò chuyện đầu tiên, người dùng cung cấp thông tin về dị ứng, thói quen ăn uống và số thành viên. Một tuần sau, họ mở cuộc hội thoại mới và chỉ hỏi: “Gợi ý bữa tối cho cả nhà.”

Nếu hệ thống không có cơ chế ghi nhớ xuyên phiên, trợ lý có thể đưa ra một thực đơn không phù hợp với những ràng buộc đã được cung cấp. Vấn đề không nằm ở việc LLM không hiểu câu hỏi, mà ở việc các thông tin cần thiết không được đưa vào ngữ cảnh khi model tạo câu trả lời.

Bộ nhớ dài hạn giải quyết bài toán này bằng cách tách những dữ kiện cần tái sử dụng khỏi lịch sử hội thoại thông thường. Hệ thống có thể đọc lại những dữ kiện liên quan ngay cả khi phiên trò chuyện ban đầu đã kết thúc.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Giải thích sự khác nhau giữa **context window**, **short-term memory** và **long-term memory**.
- [ ] Mô tả nguyên nhân AI Agent mất mạch thông tin giữa hai phiên độc lập.
- [ ] Phân loại được dữ kiện dài hạn, thông tin ngắn hạn và dữ kiện cần hỏi rõ.
- [ ] Thiết kế bản ghi nhớ chứa đúng chủ thể, loại dữ kiện và phạm vi hiệu lực.
- [ ] Mô tả pipeline ghi và truy hồi ký ức.
- [ ] Dùng Python và SQLite để lưu dữ kiện ở phiên 1 và truy hồi ở phiên 2.

## 3. Kiến thức cần chuẩn bị

| Khái niệm | Ý nghĩa |
| --- | --- |
| **LLM (Large Language Model)** | Mô hình ngôn ngữ xử lý thông tin trong ngữ cảnh đầu vào để tạo đầu ra. |
| **AI Agent** | Hệ thống sử dụng mô hình, dữ liệu và có thể dùng công cụ để thực hiện nhiệm vụ. |
| **Prompt** | Thông tin và chỉ dẫn được cung cấp để mô hình thực hiện một yêu cầu. |
| **Session / Thread** | Một phiên hoặc luồng hội thoại, thường được ứng dụng quản lý bằng ID. |
| **Database** | Nơi lưu trữ dữ liệu có tổ chức để đọc, ghi và cập nhật khi cần. |
| **Token** | Đơn vị văn bản mà mô hình xử lý; không nhất thiết tương đương một từ. |

Đối với phần thực hành, Python có sẵn module `sqlite3` trên các bản phân phối Python thông dụng. SQLite có thể lưu database vào một file trên ổ đĩa mà không cần máy chủ database riêng.

## 4. Thử đoán trước

1. Nếu người dùng đã nói về dị ứng trong một phiên cũ, liệu chỉ gửi câu hỏi mới vào LLM có đủ để hệ thống nhớ thông tin đó không?
2. Khi người dùng nói “Cuối tuần này không ăn taco”, hệ thống có nên ghi thành “Người dùng không thích taco” vĩnh viễn không?
3. Nếu lưu toàn bộ lịch sử hội thoại vào database, LLM có tự động đọc được toàn bộ dữ liệu đó không?

Hãy tự đưa ra câu trả lời trước khi đọc phần kiến thức cốt lõi.

## 5. Kiến thức cốt lõi

### 5.1. Bài toán hội thoại đa phiên

Xét hai phiên của cùng một tài khoản người dùng.

**Phiên 1 — ghi nhận thông tin gia đình**

| Người dùng nói | Dữ kiện có thể ghi nhận |
| --- | --- |
| “Con gái út của tôi dị ứng sữa.” | Con gái út có dị ứng sữa theo lời người dùng. |
| “Vợ chồng tôi không ăn thịt.” | Hai vợ chồng có chế độ ăn không thịt. |
| “Gia đình tôi có sáu người.” | Quy mô gia đình hiện tại là sáu người. |

**Phiên 2 — sử dụng thông tin đã ghi nhớ**

> Người dùng: “Gợi ý bữa tối cho cả nhà.”

Nếu chỉ đưa câu hỏi trên vào mô hình, hệ thống không biết gia đình có sáu người, ai bị dị ứng sữa và ai không ăn thịt. Nếu các dữ kiện liên quan được lưu và truy hồi chính xác, Agent có thể đưa ra gợi ý cá nhân hóa, đồng thời xác nhận lại những ràng buộc quan trọng.

```mermaid
flowchart TB
    S1["Phiên 1<br/>Cung cấp dữ kiện gia đình"]
    S2["Phiên 2<br/>Gợi ý bữa tối"]
    S1 --> A["Agent tiếp nhận thông tin"]
    A --> W["Chọn lọc dữ kiện cần lưu"]
    W --> M[("Long-term memory")]
    S2 --> R["Truy hồi dữ kiện phù hợp"]
    M --> R
    R --> L["LLM nhận câu hỏi + ký ức"]
    L --> O["Gợi ý có xét ràng buộc"]

    classDef input fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    classDef process fill:#F1F5F9,stroke:#64748B,color:#0F172A
    classDef memory fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef output fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class S1,S2 input
    class A,W,R,L process
    class M memory
    class O output
```

*Sơ đồ 1. Kho nhớ là cầu nối giữa hai phiên độc lập.*

Dữ kiện từ phiên 1 không tự xuất hiện ở phiên 2. Chính ứng dụng chịu trách nhiệm xác định, lưu và cung cấp lại chúng cho mô hình.

### 5.2. Ba lớp thông tin cần phân biệt

| Tiêu chí | Ngữ cảnh hiện tại | Short-term memory | Long-term memory |
| --- | --- | --- | --- |
| **Mục đích** | Giải quyết lượt suy luận hiện tại | Duy trì mạch hội thoại hoặc trạng thái của một thread | Tái sử dụng thông tin qua nhiều thread / phiên |
| **Ví dụ** | Câu hỏi mới, chỉ dẫn hệ thống, kết quả truy hồi | Các tin nhắn gần đây, trạng thái công việc | Sở thích ổn định, dị ứng được thông báo, thông tin hồ sơ |
| **Phạm vi** | Một lần gọi mô hình | Một thread hoặc phạm vi ngắn hạn do app quy định | Thường theo người dùng hoặc phạm vi chia sẻ được phép |
| **Nơi tồn tại** | Đầu vào đang được xử lý | RAM hoặc kho trạng thái có lưu bền vững | Kho nhớ do ứng dụng quản lý |
| **Giới hạn** | Bị giới hạn bởi context window | Có thể phải rút gọn khi nạp vào model | Phụ thuộc chính sách lưu, truy hồi và quyền truy cập |

![Sơ đồ so sánh bộ nhớ ngắn hạn theo thread với bộ nhớ dài hạn xuyên thread](https://mintcdn.com/langchain-5e9cc07a/dL5Sn6Cmy9pwtY0V/oss/images/short-vs-long.png?auto=format&fit=max&n=dL5Sn6Cmy9pwtY0V&q=85&s=62665893848db800383dffda7367438a "Short-term memory và long-term memory")

*Hình 1. Hai phạm vi ghi nhớ trong kiến trúc Agent. Nguồn: [LangChain — Memory overview](https://docs.langchain.com/oss/python/concepts/memory). Nếu ảnh CDN không hiển thị, mở trang nguồn để xem hình gốc.*

Điều quan trọng là **phạm vi sử dụng** không đồng nhất với **phương thức lưu trữ**. Short-term memory cũng có thể được lưu trong database để khôi phục một thread sau khi ứng dụng khởi động lại. Ngược lại, một kho nhớ dài hạn chỉ đặt trong RAM có thể hỗ trợ nhiều thread khi chương trình còn chạy, nhưng sẽ mất dữ liệu khi tiến trình kết thúc. Để đáp ứng yêu cầu ghi nhớ qua những lần khởi động, hệ thống cần phương tiện lưu bền vững.

### 5.3. Context window không phải database

**Context window** là giới hạn lượng ngữ cảnh mà mô hình có thể xử lý trong một lần gọi. Cách tính chính xác phụ thuộc mô hình và API; cần dành ngân sách thích hợp cho đầu vào, đầu ra và các phần dữ liệu liên quan.

Hãy hình dung đầu vào được xây dựng từ các thành phần:

```mermaid
flowchart LR
    A["System instructions"]
    B["Lịch sử gần đây"]
    C["Ký ức liên quan"]
    D["Câu hỏi hiện tại"]
    A --> P["Context builder"]
    B --> P
    C --> P
    D --> P
    P --> L["LLM"]
    L --> O["Câu trả lời"]

    classDef blue fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    classDef yellow fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef green fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A,B,D blue
    class C,P yellow
    class L,O green
```

*Sơ đồ 2. Context builder chọn dữ kiện thích hợp để đưa vào một lần suy luận.*

Một mô hình toán đơn giản về ngân sách có thể viết:

$$
T_{\text{input}} = T_{\text{system}} + T_{\text{history}} + T_{\text{memory}} + T_{\text{query}} + T_{\text{other}}
$$

Nếu hệ thống đặt ngân sách tổng chung là $B$, ứng dụng cần kiểm soát:

$$
T_{\text{input}} + T_{\text{output reserved}} \leq B
$$

Công thức trên là cách minh họa để thiết kế ngân sách, không phải thông số bắt buộc chung cho mọi API.

Database có thể chứa nhiều thông tin hơn cửa sổ ngữ cảnh. Tuy nhiên, việc dữ kiện tồn tại trong database **không đồng nghĩa** với việc LLM nhìn thấy dữ kiện đó. Ứng dụng phải đọc, lọc và đưa dữ kiện phù hợp vào đầu vào.

### 5.4. Nạp toàn bộ lịch sử hay truy hồi có chọn lọc?

Giả sử một Agent có lịch sử ngày càng dài. Nếu nạp nguyên toàn bộ cuộc trò chuyện, lượng token đầu vào có thể tăng theo số phiên. Nếu chỉ đưa vào phần lịch sử gần đây và các ký ức phù hợp, chi phí ngữ cảnh có thể được kiểm soát tốt hơn.

| Sau phiên | Nạp nguyên lịch sử (token) | Lịch sử rút gọn + ký ức truy hồi (token) |
| ---: | ---: | ---: |
| 1 | 2.000 | 800 |
| 2 | 4.000 | 900 |
| 3 | 6.000 | 1.000 |
| 4 | 8.000 | 1.100 |

> [!NOTE]
> Các số liệu trong bảng và đồ thị là **giả định minh họa**, không phải benchmark thực tế của một LLM, framework hay hệ thống cụ thể. Chúng chỉ xét thành phần lịch sử và ký ức, không tính chỉ dẫn hệ thống, câu hỏi mới và đầu ra.

```mermaid
xychart-beta
    title "Ngân sách token lịch sử và ký ức (giả định)"
    x-axis "Số phiên" [1, 2, 3, 4]
    y-axis "Token" 0 --> 8000
    bar [2000, 4000, 6000, 8000]
    line [800, 900, 1000, 1100]
```

*Đồ thị 1. Cột: nạp nguyên lịch sử. Đường: lịch sử rút gọn kết hợp ký ức được truy hồi. Bảng phía trên cung cấp giá trị chính xác nếu trình hiển thị Mermaid chưa hỗ trợ `xychart-beta`.*

Trong thực tế, truy hồi cũng có chi phí và có thể bỏ sót dữ kiện quan trọng. Không được vì muốn tiết kiệm token mà loại bỏ các ràng buộc an toàn cần thiết.

**Code tái tạo đồ thị bằng Python** (không bắt buộc khi học lý thuyết):

```python
import matplotlib.pyplot as plt

sessions = [1, 2, 3, 4]
full_history = [2000, 4000, 6000, 8000]
selected_context = [800, 900, 1000, 1100]

fig, ax = plt.subplots(figsize=(9, 4.8), layout="constrained")
ax.bar(sessions, full_history, width=0.52, color="#5B8DB8",
       label="Full history", alpha=0.9)
ax.plot(sessions, selected_context, marker="o", linewidth=2.5,
        color="#D97706", label="Trimmed history + memory")
ax.set(title="Illustrative context budget",
       xlabel="Number of sessions", ylabel="Tokens",
       xticks=sessions, ylim=(0, 9000))
for x, y in zip(sessions, full_history):
    ax.text(x, y + 140, f"{y:,}", ha="center", fontsize=9)
for x, y in zip(sessions, selected_context):
    ax.annotate(f"{y:,}", (x, y), xytext=(0, 10),
                textcoords="offset points", ha="center", color="#92400E")
ax.grid(axis="y", alpha=0.2)
ax.set_axisbelow(True)
ax.spines[["top", "right"]].set_visible(False)
ax.legend(loc="upper left", frameon=False)
plt.show()
```

Cài thư viện khi cần: `python -m pip install matplotlib`. Code dùng nhãn tiếng Anh để tránh vấn đề font khi chạy trên các hệ điều hành khác nhau. Có thể thay nhãn bằng tiếng Việt nếu đã cài font Unicode phù hợp.

### 5.5. Thế nào là một ký ức đáng lưu?

Một ký ức có ích không nhất thiết là một câu hoàn chỉnh lấy nguyên từ hội thoại. Nó có thể là dữ kiện được chuẩn hóa để hệ thống truy vấn và dùng lại chính xác.

| Phát biểu | Phân loại đề xuất | Lý do |
| --- | --- | --- |
| “Tôi thường thích taco cho bữa sáng.” | Ghi nhớ: sở thích | Có dấu hiệu ổn định và hữu ích cho việc gợi ý món. |
| “Tuần này tôi đã ăn quá nhiều taco.” | Ngắn hạn | Chỉ mô tả lượng ăn trong một giai đoạn. |
| “Tối nay tôi không muốn taco.” | Ngắn hạn | Ràng buộc có phạm vi tối nay. |
| “Con gái út của tôi dị ứng sữa.” | Ghi nhớ có kiểm soát: dị ứng được báo cáo | Là dữ kiện quan trọng, gắn với thành viên cụ thể. |
| “Vợ chồng tôi không ăn thịt.” | Ghi nhớ: chế độ ăn | Có khả năng ổn định nhưng chỉ áp dụng cho hai vợ chồng. |
| “Gia đình tôi có sáu người.” | Ghi nhớ: dữ kiện gia đình | Hữu ích khi lập thực đơn; có thể thay đổi theo thời gian. |
| “Đứa nhỏ nhà tôi không ăn được hải sản.” | Cần hỏi rõ | Chưa rõ trẻ nào, dị ứng, không thích hay nguyên nhân khác. |

Một chính sách ghi nhớ nên dựa trên bốn câu hỏi:

- **Tính ổn định:** Dữ kiện có giá trị vượt quá một lượt hoặc một phiên không?
- **Tính hữu ích:** Dữ kiện có thể giúp thực hiện các nhiệm vụ tương lai không?
- **Độ rõ ràng:** Chủ thể, ý nghĩa và thời hạn có đủ rõ không?
- **Quyền riêng tư:** Hệ thống có được phép lưu thông tin đó không? Có cần xin phép hoặc giới hạn thời gian lưu không?

Không phải thông tin ổn định nào cũng nên lưu. Dữ liệu nhạy cảm cần được tối thiểu hóa, giới hạn truy cập và quản lý theo quyền của người dùng.

## 6. Cơ chế ghi nhớ và truy hồi

### 6.1. Pipeline ghi ký ức (write path)

```mermaid
flowchart TB
    A["Tin nhắn người dùng"] --> B["Nhận diện dữ kiện ứng viên"]
    B --> C{"Rõ nghĩa và được phép lưu?"}
    C -- "Chưa rõ" --> D["Hỏi rõ nếu cần"]
    C -- "Không được phép" --> E["Không lưu dài hạn"]
    C -- "Có" --> F{"Hữu ích lâu dài?"}
    F -- "Không" --> G["Giữ ngắn hạn nếu cần"]
    F -- "Có" --> H["Chuẩn hóa chủ thể, loại, giá trị"]
    H --> I{"Trùng hoặc mâu thuẫn?"}
    I -- "Mâu thuẫn" --> J["Xác minh / cập nhật có kiểm soát"]
    I -- "Không mâu thuẫn" --> K["Thêm mới hoặc hợp nhất"]
    J --> L[("Kho ký ức")]
    K --> L

    classDef question fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef secondary fill:#F1F5F9,stroke:#94A3B8,color:#334155
    classDef store fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class C,F,I question
    class D,E,G secondary
    class L store
```

*Sơ đồ 3. Quyết định lưu dựa trên độ rõ ràng, quyền lưu, tính hữu ích và sự nhất quán.*

Ví dụ: câu “Tuần này tôi đã ăn quá nhiều taco” có thể được sử dụng để tư vấn thực đơn trong tuần, nhưng không đủ căn cứ để ghi thành sở thích dài hạn “không thích taco”. Nếu sau đó người dùng nói rõ “Tôi vẫn thích taco”, ký ức về sở thích không cần bị xóa vì lời nói tạm thời trước đó.

### 6.2. Bản ghi ký ức có cấu trúc

Để tránh làm sai ý nghĩa của thông tin, một bản ghi nhớ tối thiểu cần xác định được **ai**, **thuộc loại gì**, **giá trị gì**, **đến từ đâu** và **phạm vi thời gian**.

```json
{
  "user_id": "family_001",
  "subject": "youngest_daughter",
  "category": "allergy",
  "key": "milk",
  "value": "reported_allergy",
  "scope": "until_reviewed",
  "source_type": "user_reported",
  "review_required": true
}
```

| Trường | Vai trò |
| --- | --- |
| `user_id` | Phân vùng dữ liệu theo tài khoản đã được xác thực. |
| `subject` | Người hoặc đối tượng mà dữ kiện đề cập. |
| `category` | Loại ký ức, ví dụ dị ứng, sở thích, chế độ ăn, hồ sơ. |
| `key`, `value` | Thuộc tính và giá trị để truy vấn. |
| `scope` | Phạm vi áp dụng; không đồng nghĩa dữ kiện đúng vĩnh viễn. |
| `source_type` | Phân biệt thông tin do người dùng báo cáo với dữ liệu được xác minh từ nguồn khác. |
| `review_required` | Cho biết có cần kiểm tra thêm khi dữ kiện được dùng trong quyết định quan trọng hay không. |

Đây là thiết kế minh họa, không phải schema bắt buộc của mọi framework. Hệ thống thực tế có thể thêm thời điểm tạo, cập nhật, ngày hết hạn, chính sách truy cập và lịch sử thay đổi nếu cần.

### 6.3. Pipeline truy hồi (read path)

Khi có câu hỏi mới, Agent cần lấy đúng ký ức từ đúng phạm vi người dùng, sau đó lựa chọn những dữ kiện liên quan đến yêu cầu.

```mermaid
flowchart LR
    Q["Câu hỏi mới"] --> A["Xác định mục đích"]
    A --> R["Truy vấn theo user_id và loại dữ kiện"]
    M[("Memory store")] --> R
    R --> F["Lọc liên quan, hiệu lực và quyền"]
    F --> P["Xây dựng ngữ cảnh"]
    Q --> P
    P --> L["LLM"]
    L --> V["Kiểm tra ràng buộc quan trọng"]
    V --> O["Phản hồi người dùng"]

    classDef source fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    classDef memory fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef out fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class Q,A source
    class M memory
    class V,O out
```

*Sơ đồ 4. Truy hồi ký ức theo nhiệm vụ, không phải đọc lại mọi thông tin đã từng được lưu.*

Với Agent lập thực đơn, những nhóm dữ kiện như dị ứng và chế độ ăn có thể được truy vấn có cấu trúc trực tiếp. Khi có nhiều ký ức văn bản, hệ thống có thể bổ sung tìm kiếm ngữ nghĩa (semantic search) để phát hiện các ký ức liên quan về ý nghĩa, nhưng không nên chỉ phụ thuộc vào độ tương đồng để phát hiện ràng buộc an toàn.

![Kiến trúc tìm kiếm và truy hồi ký ức ngữ nghĩa của LangGraph](https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/69cbae373fe3e9a95a53b028_image-3.png "Semantic search cho kho ký ức")

*Hình 2. Một cách dùng kho nhớ để truy hồi dữ kiện liên quan. Nguồn: [LangChain — Semantic Search for LangGraph Memory](https://www.langchain.com/blog/semantic-search-for-langgraph-memory). Không bắt buộc phải dùng vector database cho các thuộc tính có cấu trúc.*

### 6.4. Trình tự hoạt động qua hai phiên

```mermaid
sequenceDiagram
    autonumber
    actor U as Người dùng
    participant A as AI Agent
    participant M as Memory store
    participant L as LLM
    rect rgb(224, 242, 254)
        Note over U,L: Phiên 1 — thu thập và ghi ký ức
        U->>A: Con gái út dị ứng sữa
        U->>A: Vợ chồng tôi không ăn thịt
        U->>A: Gia đình có sáu người
        A->>A: Chọn lọc và chuẩn hóa dữ kiện
        A->>M: Lưu các bản ghi theo user_id
        M-->>A: Xác nhận đã lưu
    end
    Note over U,L: Đóng phiên 1 — kho bền vững vẫn chứa bản ghi
    rect rgb(220, 252, 231)
        Note over U,L: Phiên 2 — truy hồi và sử dụng
        U->>A: Gợi ý bữa tối cho cả nhà
        A->>M: Truy hồi dữ kiện lập thực đơn
        M-->>A: Dị ứng sữa; không ăn thịt; sáu người
        A->>L: Câu hỏi và ràng buộc liên quan
        L-->>A: Gợi ý dựa trên dữ kiện
        A->>A: Kiểm tra ràng buộc, hỏi lại nếu cần
        A-->>U: Phản hồi phù hợp
    end
```

*Sơ đồ 5. Giai đoạn ghi và giai đoạn đọc được thực hiện ở hai phiên riêng biệt.*

Ghi nhớ dài hạn có thể tồn tại mà không cần thay đổi trọng số của LLM. Mô hình sử dụng dữ kiện được truy hồi ở thời điểm suy luận; ứng dụng quản lý thông tin bên ngoài mô hình.

## 7. Ví dụ minh họa: Bộ nhớ dài hạn với Python và SQLite

### 7.1. Bài toán và thiết kế

Xây dựng một phiên bản tối giản của kho nhớ có thể:

1. Ghi ba dữ kiện về gia đình trong phiên thứ nhất.
2. Kết thúc chương trình, sau đó khởi động lại.
3. Đọc đúng dữ kiện của tài khoản ở phiên thứ hai.
4. Tạo ngữ cảnh sẵn sàng đưa vào bước gọi LLM.

Trong ví dụ này, các dữ kiện được nhập thủ công như kết quả của bước chọn lọc. Không gọi API LLM, không tự trích xuất ký ức từ văn bản tự nhiên, và không xây dựng một Agent lập thực đơn hoàn chỉnh. Mục tiêu là kiểm chứng cơ chế persistence và retrieval.

```mermaid
erDiagram
    USER ||--o{ MEMORY : owns
    USER {
        string user_id PK
    }
    MEMORY {
        string user_id PK
        string subject PK
        string category PK
        string memory_key PK
        string value
    }
```

*Sơ đồ 6. Mô hình dữ liệu logic: một tài khoản có nhiều ký ức. Ví dụ SQLite dưới đây chỉ tạo bảng `memory`; việc xác thực và quản lý bảng người dùng thuộc tầng ứng dụng thực tế.*

### 7.2. Mã nguồn minh họa

Sao chép đoạn code dưới đây vào file cục bộ `memory_demo.py` để thực hành.

```python
import argparse
import sqlite3
from contextlib import closing

DB_PATH = "memory_demo.db"

CREATE_TABLE = """
CREATE TABLE IF NOT EXISTS memory (
    user_id TEXT NOT NULL,
    subject TEXT NOT NULL,
    category TEXT NOT NULL,
    memory_key TEXT NOT NULL,
    value TEXT NOT NULL,
    PRIMARY KEY (user_id, subject, category, memory_key)
);
"""

UPSERT = """
INSERT INTO memory (user_id, subject, category, memory_key, value)
VALUES (?, ?, ?, ?, ?)
ON CONFLICT(user_id, subject, category, memory_key)
DO UPDATE SET value = excluded.value;
"""

def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.execute(CREATE_TABLE)
    conn.commit()
    return conn

def save_memory(conn, user_id, subject, category, key, value):
    conn.execute(UPSERT, (user_id, subject, category, key, value))
    conn.commit()

def retrieve_for_dinner(conn, user_id):
    # Lọc theo tài khoản và loại dữ kiện cần cho lập thực đơn.
    return conn.execute("""
        SELECT subject, category, memory_key, value
        FROM memory
        WHERE user_id = ?
          AND category IN ('allergy', 'diet', 'profile')
        ORDER BY CASE category
            WHEN 'allergy' THEN 1
            WHEN 'diet' THEN 2
            ELSE 3
        END, subject, memory_key
    """, (user_id,)).fetchall()

def build_context(question, memories):
    facts = "\n".join(
        f"- [{category}] {subject} / {key}: {value}"
        for subject, category, key, value in memories
    )
    return (
        "Dữ kiện do người dùng cung cấp, chưa xác minh độc lập:\n"
        + (facts or "- Chưa có dữ kiện liên quan.") + "\n\n"
        + "Câu hỏi hiện tại: " + question
    )

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["write", "read"])
    args = parser.parse_args()
    user_id = "family_001"  # ID giả lập cho bài thực hành.

    with closing(connect()) as conn:
        if args.mode == "write":
            records = [
                ("con_gai_ut", "allergy", "sua", "dị ứng được báo cáo"),
                ("vo_chong", "diet", "thit", "không ăn"),
                ("gia_dinh", "profile", "so_nguoi", "6"),
            ]
            for subject, category, key, value in records:
                save_memory(conn, user_id, subject, category, key, value)
            print("Đã lưu 3 dữ kiện vào database.")
        else:
            memories = retrieve_for_dinner(conn, user_id)
            print(build_context("Gợi ý bữa tối cho cả nhà.", memories))

if __name__ == "__main__":
    main()
```

**Giải thích các phần quan trọng:**

- `sqlite3.connect(DB_PATH)` mở hoặc tạo database trên đĩa. Sau khi giao dịch được commit, dữ liệu có thể đọc lại ở tiến trình mới nếu file vẫn tồn tại.
- Khóa chính gồm `user_id`, `subject`, `category` và `memory_key` để phân biệt các thuộc tính theo đúng đối tượng. Hai thành viên cùng có một thuộc tính không được ghi đè lên nhau.
- `save_memory()` thực hiện upsert để không tạo bản ghi trùng khóa. Trong hệ thống thực tế, chỉ cập nhật dữ kiện nhạy cảm sau bước kiểm tra mâu thuẫn phù hợp.
- `retrieve_for_dinner()` lấy những nhóm ký ức phục vụ nhiệm vụ và đặt dị ứng lên đầu. Lọc theo `user_id` giúp phân vùng nhưng không tự thay thế cơ chế xác thực, phân quyền.
- `build_context()` ghép dữ kiện với câu hỏi mới. Nó tạo văn bản đầu vào minh họa, chưa gửi tới một LLM.

### 7.3. Chạy và kiểm tra hai phiên riêng biệt

**Phiên 1 — ghi ký ức:**

```bash
python memory_demo.py write
```

Kết quả:

```text
Đã lưu 3 dữ kiện vào database.
```

Tiến trình đóng lại. File `memory_demo.db` vẫn tồn tại trong thư mục đang chạy.

**Phiên 2 — truy hồi:**

```bash
python memory_demo.py read
```

Kết quả:

```text
Dữ kiện do người dùng cung cấp, chưa xác minh độc lập:
- [allergy] con_gai_ut / sua: dị ứng được báo cáo
- [diet] vo_chong / thit: không ăn
- [profile] gia_dinh / so_nguoi: 6

Câu hỏi hiện tại: Gợi ý bữa tối cho cả nhà.
```

Agent hoàn chỉnh sẽ sử dụng ngữ cảnh này cùng các chỉ dẫn hệ thống để tạo câu trả lời, ví dụ nhắc lại các ràng buộc đã biết, đề xuất kế hoạch cho sáu người và hỏi thêm thông tin cần thiết trước khi tư vấn cụ thể. Với dị ứng, cần kiểm tra nguyên liệu và nguy cơ tiếp xúc chéo; dữ kiện đã lưu không phải bằng chứng rằng món ăn cụ thể an toàn.

> [!WARNING] Giới hạn của ví dụ
> Đây là prototype học tập với dữ liệu giả định. Code chưa có xác thực, mã hóa, quyền xóa, thời hạn lưu, nhật ký cập nhật hay cơ chế xác minh dữ kiện mâu thuẫn. Không dùng database minh họa để lưu hồ sơ nhạy cảm thật. Trong hệ thống triển khai, ký ức truy hồi phải được coi là dữ liệu, không được cho phép nó vượt quyền chỉ dẫn an toàn hoặc quyền truy cập.

## 8. Thực hành

### 8.1. Bài tập phân loại ký ức

Chọn một trong ba nhãn: `ghi nhớ`, `chỉ giữ ngắn hạn`, `cần hỏi rõ`.

| STT | Phát biểu | Nhãn của bạn |
| ---: | --- | --- |
| 1 | “Tôi thường thích đồ ăn có cà phê.” | … |
| 2 | “Hôm qua tôi ăn mì.” | … |
| 3 | “Đứa nhỏ nhà tôi không ăn được hải sản.” | … |
| 4 | “Cuối tuần này không làm món nướng nhé.” | … |
| 5 | “Gia đình tôi hiện có sáu người.” | … |
| 6 | “Hôm nay thay vì taco, tôi muốn ăn mì.” | … |

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

| STT | Nhãn gợi ý | Giải thích |
| ---: | --- | --- |
| 1 | Ghi nhớ | Từ “thường” gợi ý sở thích tương đối ổn định, nếu được phép lưu. |
| 2 | Chỉ giữ ngắn hạn | Đây là một sự kiện trong quá khứ gần, chưa chứng minh sở thích. |
| 3 | Cần hỏi rõ | Chưa rõ trẻ nào và lý do không ăn được hải sản. |
| 4 | Chỉ giữ ngắn hạn | Ràng buộc được giới hạn trong cuối tuần này. |
| 5 | Ghi nhớ | Dữ kiện hồ sơ hữu ích nhưng có thể cần cập nhật. |
| 6 | Chỉ giữ ngắn hạn | Lựa chọn của hôm nay không chứng minh thay đổi sở thích dài hạn. |

</details>

### 8.2. Bài tập lập trình kiểm tra khả năng ghi nhớ

Dùng chương trình ở mục 7 để thực hiện các nhiệm vụ:

- [ ] Chạy `write`, sau đó `read` ở hai lần khởi động chương trình.
- [ ] Ghi thêm một sở thích dài hạn phù hợp cho tài khoản.
- [ ] Kiểm tra thông tin ngắn hạn không bị đưa vào kho ký ức dài hạn.
- [ ] Chạy truy hồi với một `user_id` khác và đảm bảo không trả về dữ kiện của gia đình đầu tiên.
- [ ] Cập nhật số thành viên (giả sử người dùng đã xác nhận là bảy người) rồi kiểm tra lại.

<details>
<summary>Gợi ý và checkpoint</summary>

Thay đổi đoạn `records` hoặc gọi hàm `save_memory()` với khóa đã tồn tại. Ví dụ, để cập nhật dữ kiện số thành viên sau khi người dùng xác nhận, dùng:

```python
with closing(connect()) as conn:
    save_memory(conn, "family_001", "gia_dinh",
                "profile", "so_nguoi", "7")
    assert ("gia_dinh", "profile", "so_nguoi", "7") in (
        retrieve_for_dinner(conn, "family_001")
    )
    assert retrieve_for_dinner(conn, "family_002") == []
```

Khi thêm ký ức loại `preference`, cần bổ sung loại đó vào điều kiện `category IN (...)` nếu sở thích liên quan đến lập thực đơn. Chỉ ghi các phát biểu ổn định; thông tin “hôm nay” hoặc “cuối tuần này” cần được quản lý ở lớp ngắn hạn hoặc có hạn dùng. Tiêu chí đạt: dữ liệu tồn tại qua khởi động, cập nhật đúng khóa và không truy hồi sang tài khoản khác.

</details>

## 9. Những lỗi thường gặp

| Lỗi | Hậu quả | Cách tránh |
| --- | --- | --- |
| Nhầm context window với database | Ký ức cũ biến mất khỏi ngữ cảnh khi không được nạp lại. | Tách kho lưu trữ khỏi bước xây dựng ngữ cảnh. |
| Lưu mọi tin nhắn | **Memory pollution**: nhiều bản ghi nhiễu hoặc tạm thời làm việc truy hồi thiếu chính xác. | Kiểm tra tính ổn định, độ rõ ràng và ích lợi trước khi ghi. |
| Suy diễn từ một lần ăn uống | “Hôm nay không ăn taco” bị biến thành “không thích taco”. | Giữ đúng ý nghĩa và thời hạn của phát biểu. |
| Gán sai đối tượng | Dị ứng của con gái bị gán cho người bố hoặc toàn gia đình. | Lưu trường `subject` cùng giá trị. |
| Đánh đồng dị ứng và sở thích | Ràng buộc liên quan đến an toàn bị xử lý quá linh hoạt. | Phân loại riêng, kiểm tra lại thông tin quan trọng. |
| Dùng RAM cho kho cần tồn tại sau restart | Dữ liệu mất khi tiến trình kết thúc. | Dùng kho lưu trữ bền vững phù hợp. |
| Chỉ lưu mà quên truy hồi | Agent vẫn trả lời như chưa từng biết dữ kiện cũ. | Bổ sung read path trước bước gọi LLM. |
| Tin tuyệt đối vào ký ức cũ | Dữ kiện hết hạn hay mâu thuẫn vẫn ảnh hưởng câu trả lời. | Xác minh, cập nhật, cho phép sửa và xóa ký ức. |
| Không cô lập người dùng | Tiết lộ thông tin của tài khoản khác. | Xác thực và phân quyền ở tầng ứng dụng; lọc đúng phạm vi. |

> [!TIP]
> Một kho nhớ tốt không nhất thiết có nhiều bản ghi. Nó cần lưu những dữ kiện đúng, hữu ích, được phép lưu, có thể cập nhật và có thể truy hồi đúng lúc.

## 10. Giải thích bằng lời của bạn

Không nhìn lại nội dung trên, hãy viết câu trả lời cho các câu hỏi sau:

- Tại sao AI Agent cần bộ nhớ dài hạn nếu LLM đã có context window?
- Vì sao câu “Hôm nay tôi không muốn taco” không nên trở thành một sở thích cố định?
- Short-term memory lưu trên ổ đĩa khác long-term memory như thế nào?
- Nếu có ký ức nhưng Agent vẫn đưa ra câu trả lời không phù hợp, bạn sẽ kiểm tra những bước nào?

**Thử thách chuyển giao:** Hãy nêu một ví dụ ngoài lĩnh vực ăn uống, chẳng hạn Agent hỗ trợ học ngoại ngữ hoặc Agent hỗ trợ lập trình, trong đó thông tin từ phiên trước hữu ích cho phiên sau.

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao chỉ gửi câu hỏi mới nhất vào LLM không đủ để cá nhân hóa hội thoại đa phiên?

A. Vì LLM không thể xử lý câu hỏi ngắn.  
B. Vì dữ kiện từ phiên cũ có thể không được đưa vào ngữ cảnh hiện tại.  
C. Vì database chỉ lưu được số.  
D. Vì mọi câu trả lời cá nhân hóa đều phải dài hơn.  

**Đáp án:** B. **Giải thích:** LLM cần thông tin liên quan trong lần suy luận hiện tại. Độ dài câu hỏi không phải nguyên nhân; database lưu được nhiều kiểu dữ liệu và độ dài câu trả lời không đảm bảo cá nhân hóa.

### Câu 2

Câu “Hôm nay tôi không muốn taco” nên được biểu diễn thế nào?

A. Dị ứng taco.  
B. Sở thích dài hạn là không ăn taco.  
C. Ràng buộc có thể chỉ có hiệu lực hôm nay.  
D. Thông tin về số thành viên gia đình.  

**Đáp án:** C. **Giải thích:** “Hôm nay” xác định phạm vi thời gian. Không có căn cứ kết luận người dùng dị ứng hoặc không thích taco lâu dài.

### Câu 3

Thành phần nào phù hợp để giữ dữ kiện qua nhiều phiên và sau khi tiến trình ứng dụng khởi động lại?

A. Kho ký ức bền vững lưu trên đĩa hoặc database.  
B. Output token vừa được sinh ra.  
C. Một biến danh sách chỉ tồn tại trong RAM.  
D. Chỉ tin nhắn cuối của phiên mới.  

**Đáp án:** A. **Giải thích:** Kho bền vững cho phép mở lại dữ liệu. Token, tin nhắn mới hoặc biến RAM không tự đảm bảo khả năng giữ dữ kiện cũ sau restart.

### Câu 4

Thông tin “Con gái út dị ứng sữa” cần được ghi nhận như thế nào?

A. Sở thích của người bố.  
B. Món không thích của toàn gia đình.  
C. Điều kiện có hiệu lực một ngày.  
D. Dị ứng được người dùng báo cáo, gắn với con gái út.  

**Đáp án:** D. **Giải thích:** Cần bảo toàn chủ thể và loại dữ kiện. Không có căn cứ mở rộng sang cả nhà hoặc giới hạn trong một ngày, cũng không được coi dị ứng như sở thích thông thường.

### Câu 5

Tại sao lưu nguyên mọi câu chat vào kho ký ức dài hạn có thể gây vấn đề?

A. Vì nó luôn làm dữ liệu chính xác hơn.  
B. Vì thông tin tạm thời hoặc không liên quan có thể lấn át ký ức hữu ích.  
C. Vì database lập tức xóa tất cả dữ liệu.  
D. Vì mọi câu chat đều không có giá trị.  

**Đáp án:** B. **Giải thích:** Đây là một dạng memory pollution. Một số câu hội thoại rất hữu ích, nhưng lưu không chọn lọc làm tăng nhiễu và khó truy hồi.

### Câu 6

Nếu người dùng nói “Vợ chồng tôi không ăn thịt”, phạm vi dữ kiện nào là phù hợp nhất?

A. Tất cả thành viên trong gia đình đều ăn chay.  
B. Người dùng không thích mọi món từ động vật.  
C. Hai vợ chồng không ăn thịt theo lời người dùng.  
D. Con gái út bị dị ứng thịt.  

**Đáp án:** C. **Giải thích:** Phát biểu chỉ đề cập hai vợ chồng và không ăn thịt. Không đủ thông tin để kết luận toàn gia đình ăn chay, loại bỏ mọi sản phẩm động vật hay có dị ứng.

### Câu 7

Ứng dụng đã lưu ký ức đúng vào SQLite nhưng ở phiên sau LLM vẫn không sử dụng ký ức. Đâu là bước cần kiểm tra trước?

A. Bước truy hồi và xây dựng ngữ cảnh đầu vào.  
B. Thay đổi màu giao diện.  
C. Tăng độ dài câu trả lời.  
D. Xóa toàn bộ database và yêu cầu người dùng nhập lại.  

**Đáp án:** A. **Giải thích:** Ký ức phải được truy hồi và đưa vào lần gọi model. Thay đổi giao diện hoặc độ dài câu trả lời không giải quyết vấn đề; xóa dữ liệu có thể làm mất thông tin hữu ích.

### Câu 8

Vì sao khóa chính của bản ghi trong ví dụ chứa cả `user_id` và `subject`?

A. Để tất cả dữ kiện tự động trở thành sở thích.  
B. Để không cần xác thực trong ứng dụng thực tế.  
C. Để LLM tự thay đổi trọng số.  
D. Để phân biệt dữ kiện của các tài khoản và các đối tượng khác nhau.  

**Đáp án:** D. **Giải thích:** Khóa gồm tài khoản và chủ thể ngăn các bản ghi có cùng loại với đối tượng khác nhau ghi đè lẫn nhau. Điều này không thay thế xác thực và không làm thay đổi trọng số mô hình.

### Câu 9

Những phát biểu nào mô tả đúng về bộ nhớ Agent? (chọn nhiều)

A. Short-term memory có thể được lưu bền vững theo thread.  
B. Long-term memory bắt buộc phải là toàn bộ transcript.  
C. Long-term memory có thể chứa dữ kiện chọn lọc xuyên phiên.  
D. Mọi dữ liệu đã tồn tại trong database đều tự động xuất hiện trong prompt.  

**Đáp án:** A, C. **Giải thích:** Phạm vi sử dụng và cách lưu là hai đặc tính khác nhau. Bộ nhớ dài hạn không cần lưu nguyên hội thoại; dữ liệu chỉ xuất hiện trong đầu vào nếu hệ thống cung cấp nó.

### Câu 10

Những bước nào cần có khi Agent xử lý ký ức nhạy cảm? (chọn nhiều)

A. Bảo toàn đúng chủ thể của dữ kiện.  
B. Cho phép dữ liệu truy hồi tự ghi đè mọi chỉ dẫn của hệ thống.  
C. Kiểm tra quyền lưu và quyền truy cập thích hợp.  
D. Xác minh hoặc hỏi rõ khi dữ kiện quan trọng mâu thuẫn hoặc không đủ rõ.  

**Đáp án:** A, C, D. **Giải thích:** Đây là các biện pháp tăng độ chính xác và bảo vệ thông tin người dùng. Nội dung ký ức chỉ là dữ liệu đầu vào, không được nâng quyền thành chỉ dẫn hệ thống.

### Câu 11

Phát biểu sau đúng hay sai: “Lưu short-term memory trong database có thể giúp khôi phục một thread, nhưng không tự động biến nó thành ký ức xuyên thread.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cơ chế lưu bền vững và phạm vi ghi nhớ là hai đặc tính độc lập; dữ liệu theo thread vẫn cần được quản lý riêng.

### Câu 12

Phát biểu sau đúng hay sai: “Nếu kho ký ức lưu trên RAM, dữ kiện chắc chắn còn nguyên sau khi tiến trình bị khởi động lại.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** RAM của tiến trình không bảo đảm dữ liệu tồn tại sau restart. Cần lưu bền vững nếu ứng dụng có yêu cầu đó.

### Câu 13

Phát biểu sau đúng hay sai: “Câu nói 'Tuần này tôi đã ăn quá nhiều taco' đủ để kết luận người dùng không thích taco lâu dài.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phát biểu chỉ phản ánh tình huống trong tuần; chưa có bằng chứng rằng sở thích lâu dài đã thay đổi.

### Câu 14

Phát biểu sau đúng hay sai: “Một dữ kiện được truy hồi cần được đưa vào ngữ cảnh phù hợp nếu muốn LLM sử dụng trong lần sinh câu trả lời.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nếu ký ức nằm ngoài mô hình nhưng không được cung cấp lại qua input hay cơ chế công cụ phù hợp, LLM không thể dựa vào dữ kiện đó một cách đáng tin cậy.

### Câu 15

Phát biểu sau đúng hay sai: “Độ tương đồng ngữ nghĩa cao là đủ để khẳng định một dữ kiện nhạy cảm đúng và còn hiệu lực.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm tương đồng chỉ phản ánh mức độ liên quan, không xác minh tính chính xác, chủ thể hay thời hạn của dữ liệu.

### Câu 16

Phát biểu sau đúng hay sai: “Ký ức được người dùng cung cấp nên có thể sửa hoặc xóa khi cần, thay vì mặc định đúng vĩnh viễn.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thông tin có thể thay đổi hoặc được đính chính; ứng dụng cần có chính sách quản lý vòng đời ký ức phù hợp.

### Câu 17

Hãy mô tả bốn bước cơ bản để một Agent ghi nhớ thông tin từ phiên cũ và sử dụng ở phiên mới.

**Đáp án:** Chọn lọc dữ kiện hữu ích và được phép lưu → lưu vào kho nhớ phù hợp → truy hồi theo người dùng và nhiệm vụ → đưa ký ức liên quan vào đầu vào, kiểm tra và sử dụng khi phản hồi.

### Câu 18

Một Agent tư vấn bữa ăn truy hồi dữ kiện “con gái út dị ứng sữa” và “gia đình có sáu người”. Hãy giải thích vì sao dữ kiện thứ nhất không thể xử lý giống một sở thích thông thường.

**Đáp án:** Dị ứng là ràng buộc liên quan đến an toàn, phải gắn đúng chủ thể và được xem xét khi lập kế hoạch. Cần xác nhận thông tin khi cần, không tự coi món ăn là an toàn chỉ vì ký ức đã được lưu; khác với sở thích thông thường vốn có thể linh hoạt hơn.

## 12. Luyện thêm

```quiz
title: Luyện thêm — Bộ nhớ dài hạn
questions:
  - type: fill_blank
    prompt: "Giới hạn ngữ cảnh mà mô hình có thể xử lý trong một lần gọi được gọi là ___."
    blanks: [["context window", "Context window", "cửa sổ ngữ cảnh"]]
    explanation: "Context window là giới hạn ngữ cảnh, không phải một kho dữ liệu bền vững."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp các bước ghi và truy hồi ký ức qua hai phiên."
    items: ["Chọn lọc dữ kiện", "Lưu vào kho nhớ", "Truy hồi theo yêu cầu mới", "Xây dựng ngữ cảnh và phản hồi"]
  - type: matching
    prompt: "Ghép khái niệm với mô tả phù hợp."
    pairs:
      - { left: "Context window", right: "Giới hạn ngữ cảnh trong một lần gọi mô hình" }
      - { left: "Short-term memory", right: "Trạng thái và lịch sử theo thread" }
      - { left: "Long-term memory", right: "Thông tin có thể dùng lại xuyên phiên" }
      - { left: "Memory pollution", right: "Kho nhớ chứa dữ kiện nhiễu, suy diễn hoặc không cần thiết" }
  - type: single
    prompt: "Giả sử family_001 có một dữ kiện, family_002 chưa từng được ghi. Câu kiểm tra chỉ ra điều gì?"
    code: "assert retrieve_for_dinner(conn, 'family_002') == []"
    codeLanguage: python
    options:
      - { id: A, text: "Đã chứng minh toàn bộ hệ thống an toàn." }
      - { id: B, text: "Với bộ dữ liệu thử này, hàm không trả về ký ức của family_001 cho family_002." }
      - { id: C, text: "Đã xóa toàn bộ bản ghi của family_001." }
    answer: B
    explanation: "Kết quả rỗng kiểm tra một tình huống lọc đúng user_id, không chứng minh toàn hệ thống đã có xác thực và phân quyền."
    difficulty: medium
```

## 13. Tóm tắt kiến thức

| Câu hỏi cần nhớ | Câu trả lời ngắn |
| --- | --- |
| Vì sao cần bộ nhớ dài hạn? | Để dữ kiện từ các phiên khác có thể được sử dụng khi cần. |
| Context window là gì? | Giới hạn ngữ cảnh mô hình xử lý trong một lần suy luận. |
| Short-term memory dùng khi nào? | Duy trì trạng thái và mạch hội thoại trong một thread. |
| Long-term memory dùng khi nào? | Duy trì thông tin có giá trị tái sử dụng xuyên phiên. |
| Nên lưu thông tin nào? | Dữ kiện ổn định, hữu ích, rõ ràng và được phép lưu. |
| Rủi ro khi lưu mọi câu chat? | Memory pollution, dữ kiện lỗi thời hoặc suy diễn sai. |
| Vì sao cần truy hồi? | Database không tự cung cấp dữ liệu cho LLM. |

```mermaid
flowchart LR
    A["Chọn lọc"] --> B["Lưu trữ"]
    B --> C["Truy hồi"]
    C --> D["Sử dụng"]
    D -. "Phản hồi / đính chính" .-> A

    classDef stage fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E
    class A,B,C,D stage
```

*Sơ đồ ghi nhớ tổng quát của bài học.*

Thông điệp cốt lõi: **Bộ nhớ dài hạn là một cơ chế của hệ thống, không phải khả năng nhớ vô hạn của LLM.** Chất lượng ghi nhớ phụ thuộc vào dữ kiện được chọn, cách lưu trữ và khả năng truy hồi đúng lúc.

## 14. Tài liệu tham khảo

1. [LangChain — Memory overview](https://docs.langchain.com/oss/python/concepts/memory): phân biệt phạm vi short-term và long-term memory, cách quản lý lịch sử; nguồn Hình 1.
2. [LangGraph — Persistence](https://docs.langchain.com/oss/python/langgraph/persistence): tìm hiểu checkpointer, store và sự khác biệt giữa lưu theo thread với kho dùng xuyên thread.
3. [LangChain — Semantic Search for LangGraph Memory](https://www.langchain.com/blog/semantic-search-for-langgraph-memory): tìm hiểu truy hồi dựa trên ý nghĩa; nguồn Hình 2.
4. [Python — sqlite3](https://docs.python.org/3/library/sqlite3.html): hướng dẫn thao tác với SQLite, giao dịch và truy vấn có tham số.
5. [Mermaid — Syntax reference](https://mermaid.js.org/intro/syntax-reference.html): cú pháp sơ đồ flowchart, sequence diagram, ER diagram và đồ thị. [XY Chart](https://mermaid.js.org/syntax/xyChart.html).
6. [Matplotlib — Quick start guide](https://matplotlib.org/stable/users/explain/quick_start.html): tham khảo cách dựng biểu đồ bằng Python.

> Các sơ đồ Mermaid, biểu đồ số liệu giả định, ví dụ Python và câu hỏi ôn tập được biên soạn riêng cho bài học. Hai ảnh minh họa được dẫn trực tiếp từ trang xuất bản; chúng có thể phụ thuộc vào khả năng truy cập mạng và chính sách CDN của nguồn.
