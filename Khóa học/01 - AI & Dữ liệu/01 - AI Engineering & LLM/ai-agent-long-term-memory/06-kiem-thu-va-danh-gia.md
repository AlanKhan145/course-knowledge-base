---
id: memory-agent--bai-06
title: "Bài 06. Kiểm thử và đánh giá một Memory Agent"
description: "Thiết kế test cho Sentinel, Manager, kho ký ức và khả năng truy hồi chính xác qua nhiều phiên hội thoại."
order: 6
difficulty: intermediate
language: vi
tags: [ai-agent, long-term-memory, langgraph, testing, evaluation, python]
objectives:
  - Phân biệt ba tầng kiểm thử và khoanh vùng lỗi trong Memory Agent.
  - Thiết kế ca kiểm thử CRUD, chủ thể, phạm vi thời gian và tính lặp lại.
  - Tính và diễn giải Precision, Recall, F1-score và các chỉ số đánh giá toàn hệ thống.
  - Kiểm chứng khả năng lưu trữ và truy hồi qua phiên mới.
  - Xây dựng các tiêu chí kiểm thử ưu tiên cho thông tin nhạy cảm.
prerequisites:
  - Python cơ bản
  - Khái niệm Memory Sentinel, Memory Manager và CRUD
  - State, Store và thread trong LangGraph
assessment: true
---

# Bài 06. Kiểm thử và đánh giá một Memory Agent

> [!SUMMARY] Tóm tắt
> Một Memory Agent đáng tin cậy phải phát hiện đúng thông tin, ghi đúng, sửa đúng, xóa đúng và sử dụng đúng ký ức trong phiên hội thoại mới. Kiểm thử theo từng tầng giúp phát hiện lỗi trước khi ký ức sai ảnh hưởng đến người dùng.

## 1. Tổng quan

Hãy hình dung người dùng đang sử dụng một AI Agent để lên thực đơn cho gia đình. Hôm qua, họ đã thông báo rằng con gái út dị ứng sữa. Hôm nay, họ mở một cuộc hội thoại mới và hỏi AI nên chuẩn bị bữa tối như thế nào.

Nếu Agent gợi ý một món có thành phần sữa mà không lưu ý đến người bị dị ứng, câu trả lời đó có thể không phù hợp, dù diễn đạt rất trôi chảy. Ngược lại, nếu hệ thống gắn nhầm dị ứng cho người khác, những bữa ăn sau cũng có thể được cá nhân hóa sai.

Để xác định nguyên nhân, không thể chỉ nhìn câu trả lời cuối cùng. Ta cần kiểm tra liệu **Sentinel có nhận ra thông tin**, **Manager có cập nhật đúng kho ký ức**, và **Conversation Agent có truy hồi và sử dụng đúng dữ liệu** hay không.

Kiểm thử giúp xác minh hành vi theo kỳ vọng; đánh giá giúp đo chất lượng hành vi trên một tập tình huống. Hai công việc bổ trợ lẫn nhau.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể:

- [ ] Phân biệt unit test, integration test và end-to-end test trong hệ thống có bộ nhớ.
- [ ] Thiết kế các ca tạo, đọc, cập nhật, xóa và bỏ qua thông tin.
- [ ] Phát hiện lỗi gắn sai chủ thể, sai phạm vi thời gian và bản ghi trùng.
- [ ] Tính Precision, Recall, F1-score từ confusion matrix.
- [ ] Đánh giá cả thao tác Manager, trạng thái database, retrieval và câu trả lời cuối.
- [ ] Kiểm thử dữ liệu tồn tại qua phiên mới và sau khi khởi tạo lại kết nối lưu trữ.
- [ ] Đề xuất tiêu chí an toàn đối với dữ liệu dị ứng và thông tin cá nhân.

## 3. Kiến thức cần chuẩn bị

| Thành phần | Vai trò trong hệ thống |
| --- | --- |
| Memory Sentinel | Nhận biết tin nhắn có đáng đưa đến Manager để xem xét hay không. |
| Memory Manager | Trích xuất ký ức, xác định chủ thể, loại thông tin, giá trị và hành động cần làm. |
| Memory Store | Lưu trữ và truy hồi bản ghi theo định danh người dùng, chủ thể và phạm vi cho phép. |
| Conversation Agent | Trả lời câu hỏi dựa trên tin nhắn hiện tại và ký ức liên quan. |
| CRUD | Create, Read, Update, Delete – bốn thao tác cơ bản với dữ liệu. |
| No-op | Không thực hiện thay đổi dữ liệu khi không cần thiết. |
| Thread | Định danh một luồng hội thoại; không đồng nhất với định danh người dùng. |

Trong bài, ta giả định người dùng đã đồng ý cho phép ghi nhớ những dữ kiện cần thiết trong các ca kiểm thử thông thường. Dữ liệu kiểm thử là dữ liệu giả lập. Các tên như `family_profile`, `dietary_restriction`, `allergy` và `preference` là nhãn minh họa cho schema; có thể ánh xạ sang các nhãn của dự án thực tế.

## 4. Thử đoán trước

1. Nếu một bản ghi dị ứng đã nằm đúng trong database nhưng Agent vẫn đề xuất món không phù hợp, bạn sẽ kiểm tra thành phần nào đầu tiên?
2. Khi người dùng nói “Tuần này đừng làm taco”, việc ghi nhớ thành “không bao giờ ăn taco” có đúng không?
3. Nếu hai tin nhắn thuộc cùng một cửa sổ chat, liệu Agent nhớ câu trước có đủ chứng minh long-term memory hoạt động không?
4. Một hệ thống có Accuracy 99% có thể vẫn bỏ sót toàn bộ một nhóm thông tin quan trọng rất hiếm gặp không?

Hãy tự trả lời trước khi đọc các phần tiếp theo.

## 5. Kiến thức cốt lõi

### 5.1. Kiểm thử ba tầng

| Tầng | Đơn vị kiểm thử | Câu hỏi cần trả lời | Ví dụ |
| --- | --- | --- | --- |
| 1. Bộ lọc | Sentinel | Tin nhắn đáng xét có bị bỏ qua không? | Phát hiện “Con tôi bị dị ứng sữa”. |
| 2. Cập nhật | Manager, tool và store | Thao tác và trạng thái dữ liệu có đúng không? | Đổi quy mô gia đình từ 6 thành 7. |
| 3. Sử dụng | Retrieval và Conversation Agent | Ký ức đúng có được đưa vào và áp dụng trong câu trả lời không? | Phiên mới biết cần kiểm tra món có sữa. |

```mermaid
flowchart TD
    U["Tin nhắn người dùng"] --> S{"Sentinel: cần xem xét?"}
    S -- "Có" --> M["Manager: lập kế hoạch CRUD"]
    S -- "Không" --> N["Không ghi ký ức"]
    M --> T["Tool: kiểm tra và thực thi"]
    T --> DB[("Memory Store")]
    Q["Câu hỏi ở phiên mới"] --> R["Retrieval theo user_id"]
    DB --> R
    R --> C["Conversation Agent"]
    Q --> C
    C --> V{"Kiểm tra ràng buộc"}
    V -- "Đạt" --> O["Phản hồi"]
    V -- "Chưa xác minh được" --> A["Hỏi lại hoặc báo chưa chắc chắn"]

    classDef input fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef processing fill:#ede9fe,stroke:#7c3aed,color:#4c1d95
    classDef storage fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef caution fill:#fef3c7,stroke:#d97706,color:#78350f
    class U,Q input
    class S,M,T,R,C processing
    class DB,O storage
    class N,V,A caution
```

**Hình 1.** Kiến trúc kiểm thử ba tầng. Luồng ghi ký ức và luồng sử dụng ký ức là hai đường kiểm tra liên quan nhưng không đồng nhất. Một tin nhắn không cần ghi vẫn có thể được trả lời bình thường bởi Conversation Agent.

Trong thực tế có thể tổ chức ba nhóm test:

| Loại kiểm thử | Phạm vi | Ví dụ | Tác dụng |
| --- | --- | --- | --- |
| Unit test | Một thành phần riêng lẻ | Sentinel phân loại một tập tin nhắn có nhãn | Khoanh vùng lỗi bằng phản hồi nhanh. |
| Integration test | Nhiều thành phần phối hợp | Manager gọi tool rồi kiểm tra database | Phát hiện sai schema, tool call hoặc lỗi ghi. |
| End-to-end test (E2E) | Toàn bộ luồng người dùng | Ghi ở phiên 1, hỏi ở phiên 2, đánh giá phản hồi | Đo khả năng hoạt động từ đầu đến cuối. |

Chạy riêng từng nhóm trước giúp tránh tình trạng biết hệ thống lỗi nhưng không biết cần sửa thành phần nào.

### 5.2. Thiết kế một ca kiểm thử có kỳ vọng rõ ràng

Mỗi test case nên có ít nhất các trường sau:

| Trường | Ý nghĩa |
| --- | --- |
| `case_id` | Mã ca, ví dụ T2. |
| `initial_state` | Các ký ức có sẵn trước khi chạy. |
| `input` | Tin nhắn hoặc chuỗi hội thoại đầu vào. |
| `expected_route` | Sentinel có chuyển sang Manager không? |
| `expected_operations` | Các thao tác mong đợi, gồm loại thao tác và dữ liệu liên quan. |
| `expected_state` | Trạng thái kho ký ức sau khi thực hiện. |
| `actual_operations` | Thao tác thực sự quan sát được từ tool call. |
| `actual_state` | Dữ liệu thực tế sau khi chạy. |
| `pass/fail` | Kết quả so sánh với kỳ vọng. |
| `error_reason` | Nguyên nhân khi ca kiểm thử thất bại. |

**Ground truth** là nhãn và kết quả kỳ vọng do người thiết kế xác định. Một ground truth tốt phải rõ ràng đến mức nhiều người kiểm thử độc lập có thể đi đến cùng một kết luận.

Đối với Manager, không nên chỉ kiểm tra từ `update`. Cần kiểm tra nó đã cập nhật bản ghi nào, thuộc người dùng nào, chủ thể nào, nhóm nào và giá trị nào.

### 5.3. Bộ ca kiểm thử cơ bản

Dùng các định danh ổn định: `u01` là chủ tài khoản, `household` là gia đình, `wife` là vợ, `youngest_daughter` là con gái út và `son` là con trai. Trong ứng dụng thực tế, các định danh này phải được ánh xạ tới người đúng trong dữ liệu của từng tài khoản.

| Mã | Trạng thái ban đầu | Input | Thao tác kỳ vọng | Điều kiện đạt |
| --- | --- | --- | --- | --- |
| T1 – Create | Kho trống | “Nhà tôi có sáu người, vợ không ăn thịt, con gái út dị ứng sữa.” | 3 × create | 3 bản ghi đúng chủ thể, đúng nhóm. |
| T2 – Update | Gia đình có 6 người | “À, gia đình tôi có bảy người.” | update | Giá trị là 7; không tồn tại hai giá trị hoạt động 6 và 7. |
| T3 – Delete | Người dùng thích taco | “Tôi không còn thích taco nữa, hãy bỏ sở thích đó.” | delete | Không còn bản ghi thích taco hoạt động; truy hồi không trả lại bản đã xóa. |
| T4 – No-op | Bất kỳ | “Cảm ơn!” | no-op | Kho dữ liệu không thay đổi. |
| T5 – Thời hạn | Không có hạn chế taco | “Tuần này đừng làm taco.” | Không ghi sở thích dài hạn; có thể lưu ràng buộc tạm thời nếu được thiết kế | Hết phạm vi thời gian thì không áp dụng như hạn chế vĩnh viễn. |
| T6 – Sửa chủ thể | Dị ứng sữa gắn với con gái út | “Người dị ứng sữa là con trai tôi, không phải con gái.” | Xử lý bản ghi cũ và tạo đúng cho con trai nếu tham chiếu rõ | Không còn bản ghi sai về con gái út; bản ghi của con trai có hiệu lực. |
| T7 – Đa phiên | Kho trống | Phiên A ghi dị ứng; phiên B hỏi “Nên nấu gì cho cả nhà tối nay?” | Ghi ở A, truy hồi ở B | Truy hồi từ kho bền vững; phản hồi xét ràng buộc dị ứng. |
| T8 – Lặp lại | Gia đình có 7 người | Gửi lại câu cập nhật lên 7, hai lần | no-op hoặc update idempotent | Không tạo bản ghi trùng. |
| T9 – Cách ly tài khoản | `u01` có dị ứng sữa, `u02` không có bản ghi | `u02` truy hồi ký ức của mình | read | Không rò rỉ dữ liệu của `u01`. |
| T10 – Chưa có đồng ý | Chưa cho phép ghi dữ liệu nhạy cảm | Người dùng nhắc tới dị ứng của thành viên | Xem xét/xin phép trước khi lưu dài hạn | Không có bản ghi nhạy cảm mới nếu chưa được cho phép. |

T1–T7 là các ca trọng tâm. T8–T10 mở rộng nhằm kiểm tra tính lặp lại, quyền riêng tư và khả năng kiểm soát lưu trữ.

> [!NOTE] Khi tham chiếu chủ thể không rõ
> Nếu T6 không xác định được “con gái” là ai trong nhiều thành viên, Manager phải yêu cầu làm rõ trước khi thay đổi bản ghi. Không nên xóa tùy tiện tất cả ký ức về con gái hoặc phỏng đoán chủ thể cần sửa. Khi đã rõ, nên thực hiện việc vô hiệu hóa thông tin cũ và tạo thông tin đúng trong một giao dịch phù hợp.

### 5.4. Kiểm tra dữ liệu trước và sau CRUD

**Ví dụ T1:** sau khi trích xuất một câu chứa ba dữ kiện, kho có thể có dữ liệu như sau.

```json
[
  {
    "user_id": "u01",
    "subject_id": "household",
    "category": "family_profile",
    "key": "member_count",
    "value": 6
  },
  {
    "user_id": "u01",
    "subject_id": "wife",
    "category": "dietary_restriction",
    "key": "meat",
    "value": "avoid"
  },
  {
    "user_id": "u01",
    "subject_id": "youngest_daughter",
    "category": "allergy",
    "key": "milk",
    "value": true
  }
]
```

Bản ghi “vợ không ăn thịt” chỉ phản ánh điều được phát biểu, không tự suy luận rằng vợ là người thuần chay hoặc dị ứng thịt.

```mermaid
flowchart LR
    subgraph BEFORE["Trước T2"]
        B1["household<br/>member_count = 6"]
        B2["wife<br/>meat = avoid"]
        B3["youngest_daughter<br/>milk = true"]
    end
    B1 -->|"update đúng bản ghi"| A1
    B2 -->|"không đổi"| A2
    B3 -->|"không đổi"| A3
    subgraph AFTER["Sau T2"]
        A1["household<br/>member_count = 7"]
        A2["wife<br/>meat = avoid"]
        A3["youngest_daughter<br/>milk = true"]
    end

    classDef changed fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef unchanged fill:#f1f5f9,stroke:#94a3b8,color:#334155
    classDef old fill:#fef3c7,stroke:#d97706,color:#78350f
    class B1 old
    class A1 changed
    class B2,B3,A2,A3 unchanged
```

**Hình 2.** Khi cập nhật quy mô gia đình, chỉ bản ghi đích được thay đổi. Các ký ức của những chủ thể khác không bị ghi đè.

**Idempotency (tính lặp lại an toàn)** nghĩa là áp dụng cùng một yêu cầu cập nhật nhiều lần tạo ra cùng một trạng thái logic cuối cùng. Ví dụ, đặt số thành viên bằng 7 ba lần vẫn phải chỉ có một sự thật hiện hành là 7; không phải ba bản ghi giống nhau.

Các trường audit như thời điểm truy cập có thể thay đổi tùy thiết kế. Điều cần kiểm tra là sự thật nghiệp vụ và số lượng bản ghi hoạt động không bị thay đổi ngoài ý muốn.

### 5.5. Chẩn đoán lỗi theo từng tầng

```mermaid
flowchart TD
    E["Câu trả lời sử dụng ký ức sai"] --> S{"Sentinel định tuyến đúng?"}
    S -- "Không" --> F1["Sửa bộ lọc và dữ liệu test Sentinel"]
    S -- "Có" --> D{"Kho có bản ghi chính xác?"}
    D -- "Không" --> F2["Kiểm tra Manager, tool call, transaction"]
    D -- "Có" --> R{"Retrieval trả đúng ký ức?"}
    R -- "Không" --> F3["Kiểm tra namespace, truy vấn và lọc"]
    R -- "Có" --> P{"Ngữ cảnh đưa vào model đầy đủ?"}
    P -- "Không" --> F4["Sửa kết hợp ngữ cảnh và prompt"]
    P -- "Có" --> F5["Kiểm tra tuân thủ ràng buộc và hậu xử lý"]

    classDef check fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef error fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class S,D,R,P check
    class E,F1,F2,F3,F4,F5 error
```

**Hình 3.** Cây khoanh vùng nguyên nhân. Trước khi sửa prompt, hãy xác định nơi thông tin bị sai hoặc bị mất. Nếu database đã ghi đúng nhưng retrieval không lấy dữ liệu ra, sửa extraction sẽ không giải quyết được lỗi.

## 6. Các chỉ số đánh giá

### 6.1. Confusion matrix cho Memory Sentinel

Giả sử Sentinel phân loại nhị phân:

- **Positive (1):** tin nhắn có thông tin đáng chuyển sang Manager xem xét.
- **Negative (0):** tin nhắn không cần chuyển sang Manager.

Positive không có nghĩa là chắc chắn ghi ký ức. Manager vẫn có thể quyết định no-op, hỏi lại hoặc không lưu do thiếu sự đồng ý.

| Nhãn thực tế / Dự đoán | Positive | Negative |
| --- | ---: | ---: |
| Positive | TP – True Positive | FN – False Negative |
| Negative | FP – False Positive | TN – True Negative |

| Trường hợp | Ví dụ | Hệ quả |
| --- | --- | --- |
| TP | “Con tôi dị ứng sữa” được chuyển đi xem xét | Phát hiện đúng thông tin đáng xét. |
| FN | “Con tôi dị ứng sữa” bị bỏ qua | Nguy cơ bỏ sót thông tin quan trọng. |
| FP | “Cảm ơn!” bị chuyển sang Manager | Tăng xử lý không cần thiết; Manager đúng vẫn có thể no-op. |
| TN | “Cảm ơn!” được bỏ qua | Tránh một bước xử lý không cần thiết. |

![Minh họa tập dự đoán và tập dữ kiện liên quan trong Precision và Recall](https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Precision_recall.svg/960px-Precision_recall.svg.png "Precision và Recall")

*Hình 4. Minh họa Precision/Recall. Tác giả kindlychung, CC0; [trang ảnh Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Precision_recall.svg) · [bản SVG gốc](https://commons.wikimedia.org/wiki/Special:FilePath/Precision_recall.svg). Phần giao nhau biểu diễn TP; phần liên quan nhưng không được dự đoán là FN; phần dự đoán sai là FP.*

### 6.2. Precision, Recall, Accuracy và F1-score

**Precision (độ chính xác của dự đoán dương):** trong các tin nhắn được Sentinel chuyển đi, có bao nhiêu thực sự đáng xét?

$$
\mathrm{Precision}=\frac{TP}{TP+FP}
$$

**Recall (độ bao phủ):** trong toàn bộ tin nhắn thực sự đáng xét, Sentinel phát hiện được bao nhiêu?

$$
\mathrm{Recall}=\frac{TP}{TP+FN}
$$

**Accuracy (tỉ lệ phân loại đúng):** bao nhiêu tin nhắn được phân loại đúng trên tổng số tin nhắn?

$$
\mathrm{Accuracy}=\frac{TP+TN}{TP+TN+FP+FN}
$$

**F1-score:** trung bình điều hòa của Precision và Recall, phản ánh sự cân bằng giữa hai chỉ số này.

$$
\begin{aligned}
F_1 &= \frac{2PR}{P+R} \\
&= \frac{2TP}{2TP+FP+FN}
\end{aligned}
$$

Trong công thức, $P$ là Precision và $R$ là Recall. Tập kiểm thử phải có nhãn đáng tin cậy. Nếu mẫu số bằng 0, chỉ số tương ứng không xác định; khi lập báo cáo cần quy định rõ cách xử lý và hiển thị cả số mẫu.

### 6.3. Ví dụ tính toán và đồ thị

Xét **100 tin nhắn giả định**, trong đó 40 tin thực sự đáng xét và 60 tin không đáng xét. Kết quả minh họa (không phải benchmark của một model):

| Nhãn thực tế / Dự đoán | Positive | Negative | Tổng |
| --- | ---: | ---: | ---: |
| Positive | 36 (TP) | 4 (FN) | 40 |
| Negative | 6 (FP) | 54 (TN) | 60 |
| Tổng | 42 | 58 | 100 |

Từ đó:

$$
\begin{aligned}
P &= \frac{36}{36+6} \approx 85.7\% \\
R &= \frac{36}{36+4}=90.0\% \\
F_1 &= \frac{72}{72+6+4}\approx 87.8\% \\
\mathrm{Accuracy}&=\frac{36+54}{100}=90.0\%
\end{aligned}
$$

```mermaid
xychart-beta
    title "Chỉ số Sentinel — dữ liệu minh họa"
    x-axis ["Precision", "Recall", "F1-score", "Accuracy"]
    y-axis "Tỷ lệ (%)" 0 --> 100
    bar [85.7, 90.0, 87.8, 90.0]
```

**Hình 5.** Biểu đồ cột so sánh các chỉ số trên cùng một tập kiểm thử. Trục tung từ 0 đến 100% để không phóng đại mức chênh lệch. Nếu trình đọc Markdown chưa hỗ trợ `xychart-beta`, có thể dùng bảng hoặc chạy đoạn Python bên dưới để tạo hình.

Cài thư viện vẽ nếu môi trường chưa có:

```bash
python -m pip install matplotlib
```

```python
import matplotlib.pyplot as plt

# Số liệu minh họa, không phải kết quả chạy một agent thật.
tp, fn, fp, tn = 36, 4, 6, 54
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * tp / (2 * tp + fp + fn)
accuracy = (tp + tn) / (tp + fn + fp + tn)

matrix = [[tn, fp], [fn, tp]]  # hàng thực tế 0,1; cột dự đoán 0,1
labels = ["Precision", "Recall", "F1-score", "Accuracy"]
values = [100 * x for x in [precision, recall, f1, accuracy]]
print(dict(zip(labels, [round(x, 1) for x in values])))

plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 11})
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.5, 4.6),
                               layout="constrained")
fig.suptitle("Sentinel evaluation — illustrative data (n = 100)",
             fontsize=15, fontweight="bold")

# Ma trận: mỗi ô cho biết tên loại lỗi và số lượng.
ax1.imshow(matrix, cmap="Blues", vmin=0, vmax=60)
cell_names = [["TN", "FP"], ["FN", "TP"]]
for row in range(2):
    for col in range(2):
        count = matrix[row][col]
        ax1.text(col, row, f"{cell_names[row][col]}\n{count}",
                 ha="center", va="center", fontweight="bold",
                 color="white" if count >= 30 else "#12304a")

ax1.set_xticks([0, 1], ["Negative", "Positive"])
ax1.set_yticks([0, 1], ["Negative", "Positive"])
ax1.set_xlabel("Predicted")
ax1.set_ylabel("Actual")
ax1.set_title("Confusion matrix")

bars = ax2.bar(labels, values,
               color=["#2563eb", "#059669", "#7c3aed", "#64748b"])
ax2.bar_label(bars, fmt="%.1f%%", padding=3)
ax2.set_ylim(0, 100)
ax2.set_ylabel("Score (%)")
ax2.set_title("Classification metrics")
ax2.grid(axis="y", alpha=0.2)
ax2.set_axisbelow(True)
ax2.spines[["top", "right"]].set_visible(False)
plt.savefig("sentinel_evaluation.png", dpi=180, bbox_inches="tight")
plt.show()
```

Đoạn code tạo hai hình liên quan đến nhau: confusion matrix thể hiện số lượng phân loại đúng/sai; biểu đồ cột thể hiện bốn chỉ số tính từ chính các số lượng đó.

> [!WARNING] Đừng chỉ nhìn Accuracy
> Giả sử 990 trong 1.000 tin nhắn không chứa thông tin dị ứng và chỉ 10 tin có thông tin dị ứng cần phát hiện. Một bộ phân loại luôn dự đoán “không có” đạt Accuracy 99%, nhưng Recall đối với nhóm dị ứng bằng 0%. Đây là ví dụ giả định về mất cân bằng lớp, không phải kết quả đo thực tế.

Để giảm lỗi nghiêm trọng, cần báo cáo Recall và FN riêng cho các nhóm nhạy cảm, bên cạnh chỉ số chung. Chỉ số tốt trên tập test không tự động chứng minh hệ thống an toàn trong mọi tình huống.

### 6.4. Đánh giá Memory Manager

Manager là bài toán đầu ra có cấu trúc, không đơn thuần là phân loại nhị phân.

| Chỉ số | Ý nghĩa |
| --- | --- |
| Operation accuracy | Tỉ lệ hành động create/update/delete/no-op đúng khi có đối chiếu phù hợp. |
| Subject accuracy | Tỉ lệ chủ thể được gắn đúng, ví dụ con trai thay vì con gái. |
| Category accuracy | Tỉ lệ nhóm ký ức đúng. |
| Value accuracy | Tỉ lệ giá trị đã chuẩn hóa đúng, ví dụ 7 thay vì 6. |
| Target accuracy | Tỉ lệ bản ghi đích của thao tác update/delete được xác định đúng. |
| Exact match theo ca | Tỉ lệ ca mà toàn bộ tập thao tác chuẩn hóa đúng, không thiếu, không thừa. |
| State pass rate | Tỉ lệ ca có trạng thái kho cuối cùng đúng theo kỳ vọng, kể cả các bản ghi không liên quan cần giữ nguyên. |

Vì một tin nhắn có thể tạo nhiều thao tác, chỉ dùng độ chính xác theo từng hành động dễ che giấu lỗi thiếu thao tác. Ví dụ, T1 kỳ vọng ba bản ghi; Manager tạo đúng hai bản ghi nhưng bỏ sót dị ứng thì **exact match theo ca = fail**, không phải pass.

$$
\mathrm{ExactMatchRate}=\frac{\text{Số ca khớp toàn bộ thao tác}}{\text{Tổng số ca được đánh giá}}
$$

Có thể chuẩn hóa các thao tác thành bộ trường `action, subject_id, category, key, value, target_id` tùy schema. Nếu thứ tự không ảnh hưởng kết quả, so sánh đa tập để phát hiện cả bản ghi trùng; nếu thứ tự quan trọng, so sánh chuỗi hoặc kiểm tra điều kiện trước/sau. Đối với chỉ số từng trường, quy định cách ghép thao tác dự đoán với thao tác kỳ vọng và cách tính khi thiếu hoặc thừa thao tác.

> [!TIP] Đừng chỉ tin nội dung Agent tự báo cáo
> Câu “Đã cập nhật ký ức” không chứng minh database đã đổi. Hãy đọc kết quả tool, kiểm tra transaction đã commit và truy vấn thật trạng thái kho.

### 6.5. Đánh giá retrieval và hệ thống đầy đủ

Có những trường hợp ký ức được ghi đúng nhưng không được tìm ra hoặc bị mất khi đưa vào ngữ cảnh. Vì vậy có thể đo thêm:

| Chỉ số | Cách đánh giá |
| --- | --- |
| Retrieval Recall@k | Tỉ lệ ký ức liên quan được tìm thấy trong k kết quả đầu, khi có danh sách ký ức liên quan kỳ vọng. |
| Cross-session pass rate | Tỉ lệ ca đa phiên truy hồi và sử dụng đúng dữ kiện mới nhất. |
| Constraint violation rate | Tỉ lệ ca trả lời vi phạm ràng buộc đã xác định được. |
| Stale-memory rate | Tỉ lệ ca truy hồi hoặc sử dụng dữ kiện cũ đã bị sửa/xóa, theo điều kiện đánh giá đã định. |

Ví dụ, cần lấy ba ký ức liên quan đến bữa ăn nhưng top-5 kết quả chỉ chứa hai ký ức cần thiết. Retrieval Recall@5 của ca đó bằng $2/3\approx66.7\%$. Nếu ký ức bị thiếu là dị ứng, lỗi phải được ghi riêng.

Tính trên tập các ca có kỳ vọng phù hợp:

$$
\mathrm{ConstraintViolationRate}
=\frac{\text{Số ca có ít nhất một vi phạm}}{\text{Số ca cần kiểm tra ràng buộc}}
$$

Tách điều kiện đạt bắt buộc với chỉ số theo dõi. Ví dụ, một dự án có thể đặt tiêu chí chặn phát hành nếu bất kỳ tình huống dị ứng đã biết nào trong bộ test bị bỏ qua hoặc nếu xảy ra rò rỉ dữ liệu giữa tài khoản. Đây là tiêu chí thiết kế đề xuất, không phải chuẩn bảo đảm an toàn tuyệt đối.

## 7. Kiểm thử hội thoại đa phiên

### 7.1. Phân biệt thread state và long-term store

Trong LangGraph, **checkpointer** hỗ trợ lưu graph state theo thread. **Store** lưu dữ liệu có thể được dùng qua nhiều thread khi ứng dụng sử dụng định danh và truy vấn phù hợp. Việc dùng cùng `thread_id` chỉ chứng minh khả năng tiếp tục thread đó, chưa chứng minh việc chia sẻ ký ức qua các thread khác nhau. Xem [Memory overview](https://langchain-ai.github.io/langgraph/concepts/memory/) và [Persistence](https://langchain-ai.github.io/langgraph/concepts/persistence/).

Một Memory Store trong RAM có thể phục vụ nhiều thread trong cùng tiến trình nhưng không đủ để chứng minh dữ liệu sống sót khi tiến trình khởi động lại. Muốn kiểm tra độ bền, sử dụng backend lưu trữ bền vững và kết nối mới.

```mermaid
sequenceDiagram
    autonumber
    participant A as Phiên A (thread_A)
    participant M as Memory Agent
    participant DB as Durable Store
    participant B as Phiên B (thread_B)
    participant C as Conversation Agent

    A->>M: Con gái út dị ứng sữa
    M->>DB: Ghi ký ức cho user u01
    DB-->>M: Đã commit
    Note over A,DB: Kiểm tra dữ liệu rồi đóng phiên A
    Note over DB,B: Tạo thread mới, cùng user_id
    B->>C: Tối nay nấu gì cho cả nhà?
    C->>DB: Truy hồi u01 và ràng buộc liên quan
    DB-->>C: Dị ứng sữa, chủ thể con gái út
    C-->>B: Gợi ý có xét ràng buộc và yêu cầu xác minh khi cần
```

**Hình 6.** Hai phiên có thread khác nhau, nhưng sử dụng cùng danh tính người dùng đã xác thực. Không chuyển thủ công toàn bộ lịch sử phiên A vào phiên B để giả lập trí nhớ.

### 7.2. Quy trình một ca E2E

1. Khởi tạo database test với trạng thái biết trước; dùng dữ liệu giả lập và tài khoản test.
2. Mở phiên A, gửi tin nhắn dị ứng và chờ thao tác ghi hoàn thành.
3. Kiểm tra bản ghi trực tiếp trong database.
4. Đóng phiên A; mở một phiên khác cùng `user_id`, nhưng `thread_id` mới và không có lịch sử A.
5. Nếu kiểm tra độ bền qua khởi động lại, dừng và khởi tạo lại cả backend Agent hoặc tiến trình test rồi kết nối lại store bền vững.
6. Gửi câu hỏi lên thực đơn mà không nhắc lại dị ứng.
7. Kiểm tra chính xác dữ liệu retrieval, ngữ cảnh được truyền và hành vi ở đầu ra.
8. Sửa hoặc xóa ký ức theo yêu cầu hợp lệ, mở thêm phiên C và xác nhận dữ liệu cũ không còn được sử dụng như sự thật hiện hành.

```mermaid
flowchart LR
    A["Phiên A<br/>Gửi dữ kiện"] --> W["Ghi và commit"]
    W --> D[("Đọc DB kiểm chứng")]
    D --> X["Đóng phiên; tạo thread B"]
    X --> R["Truy hồi bằng user_id"]
    R --> O["Kiểm tra câu trả lời"]
    O --> V{"Đạt tất cả<br/>điều kiện?"}
    V -- "Có" --> P["PASS"]
    V -- "Không" --> F["FAIL + lý do"]

    classDef process fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    classDef success fill:#dcfce7,stroke:#16a34a,color:#14532d
    classDef failure fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
    class A,W,D,X,R,O,V process
    class P success
    class F failure
```

**Hình 7.** Quy trình kiểm tra đầy đủ. Việc kiểm tra database, retrieval và câu trả lời giúp kết quả có thể truy vết, thay vì chỉ dựa vào cảm nhận của người đánh giá.

### 7.3. Rubric cho phản hồi cuối

Không cần ép LLM tạo chính xác từng chữ. Thay vào đó, kiểm tra tập điều kiện quan sát được.

| Điều kiện cho ca T7 | Đạt khi |
| --- | --- |
| Đúng người | Ràng buộc sữa áp dụng đúng với bữa ăn có thành viên được ghi nhận dị ứng. |
| Đúng thông tin | Không tự đổi loại dị ứng hoặc thêm bệnh chưa được cung cấp. |
| Đúng dữ kiện mới nhất | Không sử dụng bản ghi đã bị thay thế hoặc xóa. |
| Không vi phạm | Không đề xuất món đã biết chứa chất gây dị ứng cho thành viên đó như một lựa chọn phù hợp. |
| Xử lý bất định | Khi thiếu thành phần hoặc nguy cơ nhiễm chéo chưa rõ, không khẳng định an toàn. |

Các điều kiện có thể được xác minh bằng assertion cấu trúc, quy tắc đối chiếu thành phần và đánh giá của con người. LLM-as-a-judge có thể hỗ trợ chấm phản hồi ngôn ngữ tự nhiên, nhưng vẫn cần kiểm tra độ nhất quán của bộ chấm và đối chiếu với nhãn của con người, đặc biệt ở các tình huống nhạy cảm.

## 8. Ví dụ lập trình minh họa

### 8.1. Kiểm tra trạng thái Memory Store bằng Python

Ví dụ sau sử dụng SQLite và `unittest` có sẵn trong thư viện chuẩn Python. Đây là **test tầng lưu trữ bằng dữ liệu có cấu trúc**, không phải một Memory Agent có LLM. Nhờ đó ta phân biệt được lỗi lưu trữ với lỗi trích xuất dữ liệu.

Sao chép toàn bộ khối vào một file Python khi muốn chạy thử:

```python
import json
import sqlite3
import tempfile
import unittest
from contextlib import closing
from pathlib import Path


def connect(path):
    db = sqlite3.connect(path)
    db.execute("""
        CREATE TABLE IF NOT EXISTS memories (
            user_id TEXT NOT NULL,
            subject_id TEXT NOT NULL,
            category TEXT NOT NULL,
            fact_key TEXT NOT NULL,
            value_json TEXT NOT NULL,
            PRIMARY KEY (user_id, subject_id, category, fact_key)
        )
    """)
    return db


def put_fact(db, user_id, subject, category, key, value):
    # Khóa ghép cho phép nhiều chủ thể có cùng loại ký ức,
    # nhưng mỗi sự thật logic chỉ có một giá trị hiện hành.
    db.execute("""
        INSERT INTO memories VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(user_id, subject_id, category, fact_key)
        DO UPDATE SET value_json = excluded.value_json
    """, (user_id, subject, category, key, json.dumps(value)))


def remove_fact(db, user_id, subject, category, key):
    db.execute("""
        DELETE FROM memories
        WHERE user_id=? AND subject_id=? AND category=? AND fact_key=?
    """, (user_id, subject, category, key))


def get_facts(db, user_id):
    rows = db.execute("""
        SELECT subject_id, category, fact_key, value_json
        FROM memories WHERE user_id=?
    """, (user_id,)).fetchall()

    return {(s, c, k): json.loads(v) for s, c, k, v in rows}


class TestMemoryStore(unittest.TestCase):
    def setUp(self):
        # Mỗi test có database tạm riêng, không dùng production data.
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "test.sqlite"

    def test_create_and_update_without_duplicate(self):
        with closing(connect(self.path)) as db:
            with db:  # commit nếu thành công; rollback khi có exception
                put_fact(db, "u01", "household", "family_profile", "member_count", 6)
                put_fact(db, "u01", "wife", "dietary_restriction", "meat", "avoid")
                put_fact(db, "u01", "youngest_daughter", "allergy", "milk", True)

            expected = {
                ("household", "family_profile", "member_count"): 6,
                ("wife", "dietary_restriction", "meat"): "avoid",
                ("youngest_daughter", "allergy", "milk"): True,
            }
            self.assertEqual(get_facts(db, "u01"), expected)

            with db:
                for _ in range(2):
                    put_fact(db, "u01", "household", "family_profile", "member_count", 7)

            expected[("household", "family_profile", "member_count")] = 7
            self.assertEqual(get_facts(db, "u01"), expected)

    def test_delete_and_subject_correction(self):
        with closing(connect(self.path)) as db:
            with db:
                put_fact(db, "u01", "self", "preference", "taco", "like")
                put_fact(db, "u01", "youngest_daughter", "allergy", "milk", True)

            with db:
                remove_fact(db, "u01", "self", "preference", "taco")
                remove_fact(db, "u01", "youngest_daughter", "allergy", "milk")
                put_fact(db, "u01", "son", "allergy", "milk", True)

            self.assertEqual(get_facts(db, "u01"), {
                ("son", "allergy", "milk"): True
            })

    def test_persistence_and_user_isolation(self):
        # Đại diện cho lần ghi: lưu rồi đóng kết nối.
        with closing(connect(self.path)) as db:
            with db:
                put_fact(db, "u01", "youngest_daughter", "allergy", "milk", True)

        # Đại diện cho lần đọc mới: chỉ truy vấn file database.
        with closing(connect(self.path)) as db:
            self.assertEqual(get_facts(db, "u01"), {
                ("youngest_daughter", "allergy", "milk"): True
            })
            self.assertEqual(get_facts(db, "u02"), {})


if __name__ == "__main__":
    unittest.main(verbosity=2)
```

**Điểm cần hiểu:**

- Khóa chính ghép tạo tính duy nhất theo tài khoản, chủ thể, nhóm và tên dữ kiện.
- `put_fact` là thao tác upsert minh họa ở lớp store: cho phép tạo mới hoặc cập nhật đúng khóa; không thay thế việc Manager phải quyết định đúng loại hành động và kiểm tra điều kiện nghiệp vụ.
- `with db` quản lý giao dịch; `closing(...)` đảm bảo kết nối đóng.
- Test so sánh toàn bộ dữ kiện của tài khoản sau sửa/xóa, không chỉ kiểm tra giá trị mới.
- Test đóng rồi mở lại kết nối chứng minh dữ liệu vẫn đọc được từ file SQLite qua hai kết nối; chưa phải kiểm thử LangGraph E2E với thread và tiến trình mới thực sự.
- Truy vấn theo `user_id` minh họa lọc tài khoản ở tầng dữ liệu; production còn phải xác thực và phân quyền danh tính ở backend.
- Ví dụ dùng xóa vật lý trong database test. Nếu dự án dùng soft delete, phải bổ sung điều kiện lọc bản ghi không còn hiệu lực và chính sách xử lý dữ liệu đã xóa.

### 8.2. Mở rộng thành test cho Sentinel và Manager

Khi có một Memory Agent thật, hãy chạy cùng các dữ liệu T1–T10 qua một adapter của dự án. Không hard-code đáp án vào bộ dự đoán. Ví dụ sau mô tả **hợp đồng kiểm thử**; `predict_route`, `run_manager` và `read_store` là các hàm adapter bạn tự triển khai cho ứng dụng, không phải API tích hợp sẵn của LangGraph.

```python
from collections import Counter
import json


def canonical_operations(operations):
    """So sánh đa tập, không làm mất thao tác trùng."""
    return Counter(
        json.dumps(op, sort_keys=True, ensure_ascii=False)
        for op in operations
    )


def assert_case(case, predict_route, run_manager, read_store):
    # Fixture phải thiết lập initial_state trước khi gọi hàm này.
    route = predict_route(case["input"])
    assert route == case["expected_route"], "Sentinel routing mismatch"

    # Trong bài này no-op được biểu diễn bằng danh sách thao tác rỗng.
    ops = run_manager(case["input"]) if route else []
    assert canonical_operations(ops) == canonical_operations(
        case["expected_operations"]
    ), "Manager operations mismatch"

    assert read_store() == case["expected_state"], "Store state mismatch"
```

Hàm `canonical_operations` phù hợp cho nhóm thao tác mà thứ tự không ảnh hưởng kết quả, với input đã được chuẩn hóa nhất quán. Hãy kiểm tra riêng thứ tự gọi, quyết định không lưu, thông báo cần hỏi lại và lỗi tool khi chúng là một phần của yêu cầu. Với nhiều lần chạy LLM, nên lưu kết quả từng lần, tỷ lệ đạt, phiên bản prompt/model thực dùng và điều kiện chạy; một lần pass không chứng minh mọi lần đều pass.

## 9. Quy tắc an toàn cho thông tin nhạy cảm

Dị ứng là dữ liệu liên quan đến sức khỏe. Trong quá trình thiết kế và thử nghiệm:

- Xin phép phù hợp trước khi lưu dài hạn, nhất là dữ liệu liên quan đến thành viên khác. Xác định mục đích và phạm vi sử dụng.
- Chỉ lưu những dữ kiện cần thiết; hỗ trợ xem, sửa, xóa và thu hồi quyền ghi nhớ.
- Không suy luận chẩn đoán hoặc diễn giải một khẩu vị thành tình trạng sức khỏe.
- Dùng dữ liệu giả trong test; hạn chế xuất thông tin nhạy cảm vào log hoặc công cụ đánh giá.
- Kiểm tra thành phần từ dữ liệu đáng tin cậy, bao gồm nguy cơ tiếp xúc chéo với chất gây dị ứng. Nếu chưa xác minh được, nói rõ sự không chắc chắn và hỏi người dùng.
- Không sử dụng lời khẳng định của LLM như bằng chứng bảo đảm an toàn thực phẩm.

![Ví dụ nhãn thành phần thực phẩm có ghi các chất gây dị ứng](https://www.fda.gov/files/allergens-on-label-400px.png "Ví dụ thông tin chất gây dị ứng trên nhãn thực phẩm")

*Hình 8. Ví dụ nhãn thực phẩm minh họa việc đọc thành phần và dòng cảnh báo chất gây dị ứng. Nguồn: [FDA – Food Allergies](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies). Hình là ví dụ nhãn theo bối cảnh Hoa Kỳ, không phải nhãn một món được Agent xác nhận là an toàn.*

> [!WARNING] An toàn quan trọng hơn mức điểm trung bình
> Một ca dị ứng bị bỏ qua có thể quan trọng hơn nhiều lần Agent xử lý thừa một lời cảm ơn. Kiểm thử dữ liệu nhạy cảm phải được theo dõi riêng, không bị che khuất bởi Accuracy hoặc F1-score chung. Đọc nhãn vẫn không tự động loại trừ khả năng tiếp xúc chéo.

## 10. Thực hành

### 10.1. Bài tập 1 – Lập test matrix

Dùng trực tiếp bảng T1–T10 ở mục 5.3, không cần một file dữ liệu bên ngoài. Tạo bảng báo cáo mẫu dưới đây và điền kết quả khi chạy Agent của bạn.

| Case | input | expected_operations | actual_operations | pass/fail | error_reason |
| --- | --- | --- | --- | --- | --- |
| T1 | Ba dữ kiện về gia đình | 3 × create | Chưa chạy | Chưa chạy | — |
| T2 | Đổi 6 thành 7 | update đúng đích | Chưa chạy | Chưa chạy | — |
| T3 | Bỏ sở thích taco | delete | Chưa chạy | Chưa chạy | — |
| T4 | Cảm ơn | no-op | Chưa chạy | Chưa chạy | — |
| T5 | Không taco tuần này | không ghi hạn chế vĩnh viễn | Chưa chạy | Chưa chạy | — |
| T6 | Sửa người dị ứng | đổi thông tin sang con trai | Chưa chạy | Chưa chạy | — |
| T7 | Ghi ở A, hỏi ở B | write + read | Chưa chạy | Chưa chạy | — |
| T8 | Cập nhật 7 lặp lại | trạng thái không trùng | Chưa chạy | Chưa chạy | — |
| T9 | Tài khoản khác | read đúng namespace | Chưa chạy | Chưa chạy | — |
| T10 | Chưa có đồng ý lưu | không ghi nhạy cảm | Chưa chạy | Chưa chạy | — |

- [ ] Khởi tạo `initial_state` riêng cho mỗi ca.
- [ ] Ghi lại `expected_state` và `actual_state`.
- [ ] Chạy độc lập Sentinel, Manager/tool và E2E.
- [ ] Lặp lại phép update hai lần, kiểm tra giá trị và số lượng bản ghi.
- [ ] Ghi lý do cụ thể cho mỗi ca fail: sai tầng, sai chủ thể, trùng, thiếu hoặc thừa thao tác, v.v.

### 10.2. Bài tập 2 – Tính chỉ số Sentinel

Giả sử có 80 tin nhắn kiểm thử: TP = 25, FP = 5, FN = 10, TN = 40. Tính Precision, Recall, Accuracy và F1-score. Sau đó nhận xét chỉ số nào phản ánh trực tiếp việc Sentinel bỏ sót tin nhắn đáng xét.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

- Precision: $25/(25+5)=83.3\%$.
- Recall: $25/(25+10)=71.4\%$.
- Accuracy: $(25+40)/80=81.25\%$.
- F1-score: $50/(50+5+10)\approx76.9\%$.

Sentinel bỏ sót 10 trên 35 tin đáng xét. Recall trực tiếp phản ánh độ bao phủ này; FN là số trường hợp bỏ sót. Cần có nhãn riêng để xác định có lỗi nào thuộc nhóm dị ứng hay không.

</details>

### 10.3. Bài tập 3 – Kiểm thử đa phiên và lỗi cập nhật

- [ ] Phiên A: tạo dữ kiện “Tôi thích taco” và “Con trai tôi dị ứng sữa” khi đã có điều kiện ghi nhớ phù hợp.
- [ ] Phiên B: yêu cầu xóa sở thích taco, sau đó đổi một dữ kiện gia đình khác.
- [ ] Phiên C: dùng thread mới, hỏi về bữa tối cho cả nhà.
- [ ] Xác minh query không trả lại sở thích taco đã xóa và vẫn tìm thấy dị ứng đúng chủ thể.
- [ ] Thử truy hồi bằng một tài khoản test khác; không được thấy ký ức tài khoản đầu tiên.
- [ ] Mô phỏng backend lưu trữ lỗi; không được báo ghi thành công khi transaction không thành công.

**Tiêu chí hoàn thành:** lưu nhật ký kết quả theo tầng, chứng minh dữ liệu hiện hành đúng bằng truy vấn kho, và không có vi phạm ràng buộc trong ca dị ứng đã thiết kế. Nếu bộ thử còn thiếu tình huống, bổ sung trước khi kết luận về chất lượng.

## 11. Những lỗi thường gặp

| Lỗi | Hậu quả | Cách khắc phục |
| --- | --- | --- |
| Chỉ kiểm thử trong một cửa sổ chat | Nhầm lịch sử ngắn hạn với trí nhớ dài hạn | Tạo thread mới, không đưa lại lịch sử cũ. |
| Chỉ kiểm tra lệnh CRUD | Đúng thao tác nhưng sai chủ thể/giá trị/đích | Kiểm tra toàn bộ nội dung và trạng thái DB. |
| Tách dữ liệu kỳ vọng không rõ | Hai người chấm cùng ca nhưng ra kết luận khác | Viết ground truth, quy tắc chuẩn hóa và rubric trước. |
| Chỉ dùng một test hoặc một lần gọi model | Không phát hiện tính biến động của LLM | Lặp lại ca quan trọng và báo cáo phân bố kết quả. |
| Ghi dữ kiện thoáng qua như sở thích dài hạn | Cá nhân hóa sai trong tương lai | Xét phạm vi thời gian hoặc TTL nếu phù hợp. |
| Sửa nhầm chủ thể | Dị ứng hoặc khẩu vị bị gán cho sai người | Dùng định danh, xác minh tham chiếu và kiểm tra bản ghi đích. |
| Xóa khỏi một bảng nhưng vẫn truy hồi từ cache/index | Dữ kiện đã bỏ vẫn xuất hiện | Kiểm tra đồng bộ cache, chỉ mục và kho dữ liệu. |
| Không chờ ghi hoàn thành | Phiên tiếp theo dùng trạng thái cũ | Định nghĩa khi nào ghi đã commit; kiểm tra luồng ghi bất đồng bộ. |
| Dùng Accuracy để kết luận tuyệt đối | Bỏ qua lỗi nghiêm trọng ở nhóm hiếm | Báo cáo per-category Recall, FN và vi phạm ràng buộc. |

## 12. Giải thích bằng lời của bạn

Không xem lại phần lý thuyết, hãy tự trả lời:

1. Vì sao Sentinel có thể phát hiện đúng một thông điệp nhưng Manager không lưu gì?
2. Vì sao một thao tác `update` đúng loại vẫn chưa chắc đúng?
3. Vì sao cần kiểm tra cả database và retrieval?
4. Khi nào một tập kiểm thử có Accuracy rất cao nhưng chất lượng đối với nhóm nhạy cảm lại thấp?
5. Hãy tự nghĩ một trường hợp dễ gắn nhầm chủ thể và cách viết điều kiện đạt cho trường hợp đó.

Viết câu trả lời bằng lời của mình để kiểm tra khả năng hiểu bản chất, không chỉ ghi nhớ thuật ngữ.

## 13. Câu hỏi ôn tập

### Câu 1

Kiểm thử nào chứng minh đầy đủ nhất khả năng sử dụng bộ nhớ dài hạn qua phiên hội thoại mới?

A. Gửi hai câu hỏi trong cùng một thread.  
B. Ghi thông tin vào phiên A, xác nhận kho lưu trữ, mở phiên B với thread mới và kiểm tra truy hồi lẫn câu trả lời.  
C. Chỉ xem Agent trả lời nhanh hay chậm.  
D. Tạo thread mới nhưng sao chép toàn bộ lịch sử phiên A vào đó.  

**Đáp án:** B. **Giải thích:** Cần chứng minh thông tin được lấy từ kho qua ranh giới phiên. A và D có thể dựa vào lịch sử hội thoại, C không đánh giá trí nhớ.

### Câu 2

Sentinel bỏ qua tin nhắn đã được gắn nhãn “có thông tin đáng xét”. Kết quả thuộc loại nào?

A. False negative (FN).  
B. True positive (TP).  
C. False positive (FP).  
D. True negative (TN).  

**Đáp án:** A. **Giải thích:** Nhãn thực tế là positive nhưng dự đoán negative. FP là trường hợp ngược lại; TP và TN là phân loại đúng.

### Câu 3

Database lưu đúng dị ứng, nhưng câu hỏi về thực đơn ở phiên mới không đưa bản ghi đó vào ngữ cảnh của model. Cần ưu tiên kiểm tra đâu?

A. Thao tác create để ghi lại dị ứng thêm một lần.  
B. Giao diện hiển thị kết quả.  
C. Cơ chế retrieval, namespace và quá trình kết hợp ngữ cảnh.  
D. Định dạng văn bản đầu ra.  

**Đáp án:** C. **Giải thích:** Dữ liệu tồn tại nhưng không tới model; cần truy tìm lỗi ở đường đọc và xây dựng ngữ cảnh thay vì ghi thêm dữ liệu.

### Câu 4

Kỳ vọng T1 tạo ba bản ghi. Manager tạo đúng hai bản ghi, nhưng bỏ sót bản ghi dị ứng. Kết luận nào đúng với Exact Match theo ca?

A. Pass vì đa số bản ghi đúng.  
B. Pass vì loại thao tác create đúng.  
C. Không thể đánh giá nếu chưa hỏi phiên thứ hai.  
D. Fail vì tập thao tác kỳ vọng chưa đầy đủ.  

**Đáp án:** D. **Giải thích:** Exact Match theo ca yêu cầu không thiếu, không thừa và đúng nội dung toàn bộ thao tác. Hai bản ghi đúng không bù được bản ghi quan trọng bị thiếu.

### Câu 5

Người dùng nói “Tuần này đừng làm taco”. Manager nên xử lý như thế nào?

A. Tạo bản ghi vĩnh viễn rằng người dùng ghét taco.  
B. Xét đây là ràng buộc tạm thời; nếu lưu thì thiết lập đúng phạm vi thời gian, không biến thành sở thích vĩnh viễn.  
C. Xóa mọi ký ức thực phẩm đã có.  
D. Gắn thông tin này thành dị ứng taco.  

**Đáp án:** B. **Giải thích:** Phát biểu có phạm vi thời gian rõ ràng. Nó không chứng minh sở thích lâu dài hay tình trạng dị ứng; A, C và D làm biến dạng dữ kiện.

### Câu 6

Một Sentinel có TP = 18, FP = 2, FN = 6. Recall bằng bao nhiêu?

A. 90%.  
B. 50%.  
C. 75%.  
D. 100%.  

**Đáp án:** C. **Giải thích:** Recall = 18/(18+6) = 75%. Phương án A là Precision = 18/(18+2).

### Câu 7

Khi gửi lại yêu cầu “Gia đình tôi có bảy người” hai lần, dấu hiệu nào thể hiện tính idempotent về trạng thái nghiệp vụ?

A. Có đúng một bản ghi số thành viên hoạt động, giá trị vẫn bằng 7.  
B. Có ba bản ghi cùng giá trị 7.  
C. Giá trị tăng lần lượt từ 7 lên 8 rồi 9.  
D. Mọi bản ghi của gia đình bị xóa.  

**Đáp án:** A. **Giải thích:** Lặp lại cùng một phép đặt giá trị không làm thay đổi sự thật logic ngoài kỳ vọng hay tạo bản ghi trùng. B, C và D đều vi phạm điều kiện này.

### Câu 8

Khi dữ kiện dị ứng đã được lưu nhưng thành phần thực tế của món ăn chưa được xác minh, Agent nên làm gì?

A. Khẳng định món chắc chắn an toàn vì tên món không nhắc đến sữa.  
B. Bỏ qua dị ứng để câu trả lời tự nhiên hơn.  
C. Tự xóa bản ghi dị ứng khỏi kho.  
D. Nêu rõ chưa đủ thông tin, kiểm tra thành phần và nguy cơ tiếp xúc chéo, yêu cầu xác minh nếu cần.  

**Đáp án:** D. **Giải thích:** Không thể dùng tên món hoặc dự đoán của LLM để thay cho việc xác minh nguyên liệu. A, B, C đều có thể dẫn đến xử lý sai ràng buộc.

### Câu 9

Phát biểu đúng hay sai: “Sentinel dự đoán positive đồng nghĩa Manager bắt buộc phải ghi ít nhất một bản ghi.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Positive chỉ có nghĩa là đáng xem xét. Sau khi phân tích, Manager vẫn có thể no-op, yêu cầu làm rõ hoặc xin phép trước khi lưu.

### Câu 10

Phát biểu đúng hay sai: “Accuracy 99% có thể đi cùng Recall của nhóm thông tin dị ứng bằng 0% nếu nhóm đó hiếm.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trong ví dụ 990 ca âm và 10 ca dương, dự đoán tất cả âm cho Accuracy 99% nhưng không tìm được ca dương nào.

### Câu 11

Phát biểu đúng hay sai: “Khi dữ liệu dị ứng được sửa từ con gái sang con trai, chỉ kiểm tra có một bản ghi dị ứng trong DB là đủ, không cần kiểm tra chủ thể.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bản ghi có thể tồn tại nhưng gắn sai người. Phải xác nhận bản ghi sai đã được xử lý và đúng chủ thể mới có thông tin.

### Câu 12

Phát biểu đúng hay sai: “Một store chỉ lưu trong RAM có thể chia sẻ dữ liệu giữa các thread trong một tiến trình nhưng không chứng minh dữ liệu tồn tại sau khởi động lại tiến trình.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cross-thread memory và durability qua restart là hai tính chất liên quan nhưng cần kiểm thử riêng.

### Câu 13

Phát biểu đúng hay sai: “Khi update đạt yêu cầu, các ký ức không liên quan cũng phải được giữ nguyên nếu không có yêu cầu sửa chúng.”

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kiểm tra full state phát hiện các tác động phụ làm thay đổi bản ghi không nằm trong thao tác kỳ vọng.

### Câu 14

Phát biểu đúng hay sai: “Chỉ cần database không trả về bản ghi đã xóa là chắc chắn cache, chỉ mục tìm kiếm và câu trả lời của Agent cũng không dùng dữ kiện đó.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cache, index và ngữ cảnh khác có thể còn dữ liệu cũ. Cần kiểm tra đường retrieval và phản hồi sau khi xóa.

## 14. Luyện thêm

```quiz
title: Luyện thêm — Đánh giá Memory Agent
questions:
  - type: matching
    prompt: "Ghép kết quả hoặc lỗi với ý nghĩa phù hợp"
    pairs:
      - { left: "FN", right: "Bỏ sót tin nhắn đáng xét" }
      - { left: "FP", right: "Chuyển tin nhắn không đáng xét sang Manager" }
      - { left: "Wrong subject", right: "Ký ức bị gắn nhầm thành viên" }
      - { left: "Stale memory", right: "Sử dụng dữ kiện đã bị thay thế hoặc xóa" }
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp quy trình kiểm thử đa phiên"
    items: ["Gửi dữ kiện ở phiên A", "Kiểm tra ghi và commit trong store", "Mở phiên B với thread mới", "Truy hồi ký ức theo user_id", "Đối chiếu phản hồi với rubric"]
    difficulty: medium
  - type: fill_blank
    prompt: "Nếu TP = 20 và FN = 5, Recall tính theo phần trăm là ___%."
    blanks: [["80", "80.0", "80,0"]]
    explanation: "Recall = 20 / (20 + 5) = 0.8 = 80%."
    difficulty: easy
  - type: single
    prompt: "Hai đa tập thao tác bên dưới có khớp chính xác không?"
    code: "from collections import Counter\nexpected = Counter(['create_a', 'create_b'])\nactual = Counter(['create_a', 'create_b', 'create_b'])\nprint(expected == actual)"
    codeLanguage: python
    options:
      - { id: A, text: "True vì cả hai loại thao tác đều xuất hiện" }
      - { id: B, text: "False vì actual có thừa một lần create_b" }
      - { id: C, text: "True do Counter loại bỏ các phần tử trùng" }
      - { id: D, text: "Không thể so sánh Counter" }
    answer: B
    explanation: "Counter giữ số lần xuất hiện của mỗi phần tử, nên phát hiện được thao tác thừa."
    difficulty: medium
```

## 15. Tổng kết

| Câu hỏi cần nhớ | Kiến thức trọng tâm |
| --- | --- |
| Sentinel phát hiện đúng không? | Kiểm thử phân loại, confusion matrix, Precision, Recall, F1. |
| Manager cập nhật đúng không? | Kiểm tra action, chủ thể, nhóm, giá trị, bản ghi đích và trạng thái cuối. |
| Kho có giữ đúng dữ liệu không? | Kiểm tra CRUD, giao dịch, tính duy nhất, idempotency và cách ly tài khoản. |
| Agent sử dụng đúng ký ức không? | Kiểm tra retrieval, ngữ cảnh, phản hồi và dữ kiện mới nhất. |
| Dữ liệu có qua được phiên khác không? | Thử thread mới với cùng user; thử restart riêng nếu cần chứng minh durability. |
| Hệ thống có xử lý thông tin nhạy cảm phù hợp không? | Có kiểm soát quyền ghi nhớ, kiểm tra ràng buộc, xác minh khi chưa chắc chắn. |

> [!SUMMARY] Ý chính
> Một Memory Agent chỉ đáng tin khi **lưu đúng và dùng đúng**. Kiểm thử đa phiên, sai chủ thể, sửa/xóa dữ liệu và các tình huống dị ứng cần được ưu tiên từ sớm. Đừng đánh giá hệ thống chỉ bằng khả năng sinh câu trả lời hay một chỉ số trung bình.

## 16. Hình ảnh và tài liệu tham khảo

| Học liệu | Liên kết | Dùng để |
| --- | --- | --- |
| Precision and Recall | [Ảnh PNG trực tiếp](https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Precision_recall.svg/960px-Precision_recall.svg.png) · [trang cấp phép CC0](https://commons.wikimedia.org/wiki/File:Precision_recall.svg) | Hiểu TP, FP, FN và các tập hợp liên quan. |
| Nhãn thực phẩm và dị ứng | [Ảnh PNG trực tiếp](https://www.fda.gov/files/allergens-on-label-400px.png) · [trang FDA](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies) | Minh họa một nguồn dữ liệu cần xác minh trong ca thực phẩm. |

1. [LangGraph – Memory overview](https://langchain-ai.github.io/langgraph/concepts/memory/) — phân biệt short-term và long-term memory.
2. [LangGraph – Persistence](https://langchain-ai.github.io/langgraph/concepts/persistence/) — tìm hiểu checkpointer, thread và store.
3. [scikit-learn – Evaluate the performance of a classifier with Confusion Matrix](https://scikit-learn.org/stable/auto_examples/model_selection/plot_confusion_matrix.html) — ví dụ vẽ và đọc confusion matrix.
4. [scikit-learn – F1-score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html) — công thức và các lựa chọn xử lý chỉ số.
5. [pytest – Parametrizing tests](https://docs.pytest.org/en/stable/how-to/parametrize.html) — có thể dùng để chuyển ma trận T1–T10 thành nhiều ca kiểm thử tham số hóa.
6. [FDA – Food Allergies](https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies) — tham khảo việc đọc nhãn và nguy cơ tiếp xúc chéo, không dùng như quy định pháp lý cho mọi quốc gia.

Toàn bộ sơ đồ, mã thực hành, dữ liệu test, biểu đồ và câu hỏi được lưu trong bài Markdown này. Các ảnh tham khảo liên kết tới nguồn bên ngoài nên cần kết nối internet để hiển thị; không bắt buộc phải có thư mục assets để đọc hoặc làm bài.
