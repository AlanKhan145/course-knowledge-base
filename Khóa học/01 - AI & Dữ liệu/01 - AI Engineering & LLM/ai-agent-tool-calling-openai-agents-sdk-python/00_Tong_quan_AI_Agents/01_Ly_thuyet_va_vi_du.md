---
id: ai-agents--tong-quan-va-lo-trinh
title: "Tổng quan AI Agents và lộ trình học"
description: "Phân biệt LLM, agent và công cụ, theo dõi vòng lặp thực thi và chọn lộ trình xây dựng agent có kiểm soát."
order: 1
difficulty: beginner
language: vi
tags: [ai-agent, llm, openai-agents-sdk, python]
objectives:
  - "Phân biệt ứng dụng hỏi đáp, agent và hệ thống nhiều agent."
  - "Mô tả vòng lặp gọi công cụ, chuyển giao và điều kiện dừng."
  - "Đọc và chạy ví dụ Python với công cụ chỉ đọc."
  - "Chọn mức tự động hóa phù hợp và xác định cách kiểm tra quyền."
prerequisites:
  - "Biết Python cơ bản, hàm và cách chạy một tệp Python."
  - "Biết khái niệm mô hình ngôn ngữ lớn và biến môi trường."
assessment: true
---

# Tổng quan AI Agents và lộ trình học

> [!SUMMARY] Ý chính
> Agent dùng mô hình để lựa chọn bước tiếp theo trong phạm vi ứng dụng cho phép. Bài học giúp bạn đọc vòng lặp thực thi, xây dựng ví dụ Python nhỏ và xác định khi nào cần thêm công cụ hoặc agent chuyên môn.

**Loại** Bài học · **Trình độ** Cơ bản đến trung cấp · **Mốc thời gian** 00:00:00

## 1. Tổng quan

Một trợ lý có thể gợi ý lịch học 60 phút chỉ bằng văn bản. Để kiểm tra lịch trống, trợ lý cần được cấp công cụ đọc lịch. Để tạo sự kiện, ứng dụng còn cần quyền ghi và cơ chế xác nhận phù hợp.

Điểm khác biệt này giúp xác định hệ thống đã làm được gì. Một câu trả lời tự tin chưa chứng minh rằng lịch đã được cập nhật. Khi thiết kế agent, hãy theo dõi cả lời trả lời lẫn kết quả thực thi công cụ.

![Biểu tượng robot minh họa cho trợ lý có khả năng phối hợp công việc](https://upload.wikimedia.org/wikipedia/commons/0/05/Robot_icon.svg "Biểu tượng robot, Bilboq, phạm vi công cộng")
*Nguồn ảnh* [Robot icon.svg trên Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Robot_icon.svg) · Bilboq và các cộng tác viên · phạm vi công cộng. Hình là biểu tượng minh họa, không biểu diễn kiến trúc phần mềm.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tích vào những việc đã tự thực hiện được.

- [ ] Phân biệt vai trò của LLM, agent, runner và tool qua ví dụ lập lịch.
- [ ] Vẽ vòng lặp khi mô hình yêu cầu công cụ và giải thích điểm dừng.
- [ ] Chạy hoặc kiểm tra mã Python sử dụng OpenAI Agents SDK.
- [ ] Chọn giữa một agent và nhiều agent dựa trên yêu cầu, chi phí và quyền truy cập.
- [ ] Nêu cách kiểm chứng một thao tác đã thực sự diễn ra.

## 3. Kiến thức cần chuẩn bị

**LLM** là mô hình ngôn ngữ lớn, có thể nhận đầu vào và sinh đầu ra như văn bản hoặc yêu cầu gọi công cụ theo định dạng ứng dụng cung cấp. **API** là giao diện để các chương trình trao đổi yêu cầu và kết quả. **Biến môi trường** là cách truyền cấu hình, chẳng hạn khóa API, vào tiến trình chạy chương trình.

![Minh họa một mạng nơ-ron nhân tạo với các lớp và kết nối](https://upload.wikimedia.org/wikipedia/commons/1/15/Neural_Network.svg "Mạng nơ-ron nhân tạo")
*Nguồn ảnh* [Neural Network.svg trên Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Neural_Network.svg) · QuantuMechaniX8 · [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Đây là minh họa mạng nơ-ron ở mức khái quát, không mô tả riêng kiến trúc của một LLM cụ thể.

## 4. Thử đoán trước

1. Nếu trợ lý nói “đã đặt lịch” nhưng không có công cụ tạo sự kiện, bạn cần kiểm tra điều gì?
2. Nếu một công cụ chỉ đọc lịch, việc cấp thêm quyền xóa sự kiện có giúp ích cho yêu cầu xem lịch trống không?

Hãy ghi dự đoán của bạn và đối chiếu với ví dụ thực hành ở mục 8.

## 5. Kiến thức cốt lõi

### 5.1. Các thành phần và vai trò

Trong bài này, **agent** là cấu hình gồm mô hình, hướng dẫn và các khả năng được cấp để xử lý nhiệm vụ qua một hoặc nhiều lượt. **Runner** điều phối việc gọi mô hình, thực thi yêu cầu công cụ và tiếp tục hoặc kết thúc lượt chạy. Một ứng dụng hỏi đáp có thể chỉ gọi mô hình một lần và trả văn bản. Một quy trình cố định cũng có thể gọi hàm theo thứ tự do lập trình viên định sẵn, khi đó ứng dụng ít cần để mô hình lựa chọn bước tiếp theo.

| Thành phần | Vai trò | Ví dụ lập lịch |
|---|---|---|
| LLM | Sinh câu trả lời hoặc yêu cầu bước tiếp theo | Chọn tra lịch hay đề xuất kế hoạch |
| Agent | Gắn mô hình với hướng dẫn và công cụ | Trợ lý lập kế hoạch học |
| Runner | Điều phối các lượt chạy | Nhận kết quả công cụ và đưa vào lượt tiếp |
| Tool | Hàm hoặc dịch vụ mà ứng dụng cho phép gọi | Đọc danh sách khung giờ bận |
| Handoff | Chuyển quyền xử lý sang agent khác | Chuyển yêu cầu sang trợ lý lịch |
| Guardrail | Kiểm tra đầu vào, đầu ra hoặc lời gọi công cụ tùy cấu hình | Kiểm tra dữ liệu trước khi tiếp tục |
| Session | Cơ chế quản lý lịch sử giữa các lượt chạy khi được cấu hình | Lưu ngữ cảnh hội thoại |
| Tracing | Ghi dấu vết các bước chạy để kiểm tra | Xem công cụ nào đã được gọi |

Hướng dẫn cho mô hình giúp định hướng hành vi. Quyền truy cập dữ liệu và hành động phải được ứng dụng kiểm tra khi thực thi. Guardrail có thể hỗ trợ kiểm tra, còn xác thực và phân quyền cần được triển khai ở lớp ứng dụng hoặc dịch vụ.

### 5.2. Vòng lặp thực thi

Mô hình nhận yêu cầu cùng hướng dẫn và thông tin về công cụ. Khi mô hình yêu cầu gọi công cụ, ứng dụng hoặc SDK thực thi hàm đã đăng ký rồi cung cấp kết quả cho mô hình ở lượt tiếp theo. Khi có câu trả lời cuối, lượt chạy kết thúc. Lỗi, giới hạn lượt hoặc yêu cầu phê duyệt có thể làm luồng dừng hay tạm dừng sớm.

```mermaid
flowchart TD
    U["Yêu cầu người dùng"] --> R["Runner và agent"]
    R --> M["Gọi mô hình"]
    M --> D{"Bước tiếp theo"}
    D -->|Trả lời cuối| F["Kết quả"]
    D -->|Gọi công cụ| P["Kiểm tra quyền và tham số"]
    P -->|Cho phép| T["Thực thi công cụ"]
    P -->|Từ chối| E["Trả lỗi hoặc yêu cầu xác nhận"]
    T --> M
    E --> M
    D -->|Chuyển giao| H["Agent tiếp nhận"]
    H --> M
```

Sơ đồ thể hiện luồng khái quát. Khi chuyển giao, agent tiếp nhận trở thành agent đang hoạt động và có thể trả lời trực tiếp hoặc chuyển tiếp. Nếu cần dừng để người dùng phê duyệt, ứng dụng phải giữ trạng thái phù hợp trước khi tiếp tục.

### 5.3. Chọn một agent hay nhiều agent

Một agent thường đủ khi nhiệm vụ hẹp, ít công cụ và tiêu chí thành công rõ ràng. Khi vai trò, quyền hoặc ngữ cảnh khác nhau đáng kể, có thể tách các agent chuyên môn. Ví dụ, một agent thu thập dữ liệu và một agent viết báo cáo có thể dùng các công cụ khác nhau.

| Tiêu chí | Một agent | Nhiều agent |
|---|---|---|
| Điều phối | Ít bước chuyển vai trò | Cần quy định cách chuyển giao hoặc tổng hợp |
| Quyền công cụ | Một tập quyền phù hợp nhiệm vụ | Có thể tách quyền theo vai trò |
| Chi phí và độ trễ | Dễ đo và thường ít bước hơn | Có thể tăng do thêm lượt gọi và ngữ cảnh |
| Kiểm tra | Dễ theo dõi một luồng | Cần theo dõi cả kết quả từng agent và trao đổi giữa chúng |

Trong SDK, **handoff** chuyển quyền xử lý cuộc hội thoại cho agent khác. Với **agent as a tool**, agent điều phối gọi agent chuyên môn để lấy kết quả và giữ quyền tổng hợp câu trả lời. Chọn cách phù hợp với trách nhiệm của từng vai trò.

```mermaid
flowchart TD
    A["Nhiệm vụ"] --> B{"Một agent đáp ứng đủ?"}
    B -->|Có| C["Một agent và các công cụ cần thiết"]
    B -->|Chưa| D{"Cần chuyển quyền trả lời?"}
    D -->|Có| E["Handoff đến agent chuyên môn"]
    D -->|Không| F["Agent điều phối gọi agent như công cụ"]
```

Sơ đồ là gợi ý thiết kế. Trước khi tách agent, hãy so sánh với phương án dùng các hàm thông thường và đo chất lượng trên cùng một tập nhiệm vụ.

### 5.4. Quyền hạn và điều kiện dừng

Tách các hành động theo mức tác động giúp thiết kế quyền rõ hơn.

| Yêu cầu | Công cụ cần có | Cách kiểm soát |
|---|---|---|
| Gợi ý lịch học | Không cần truy cập lịch | Nêu rõ đây là lịch đề xuất |
| Kiểm tra lịch trống | Công cụ đọc lịch | Chỉ đọc lịch người dùng được phép xem |
| Tạo sự kiện | Công cụ ghi lịch | Kiểm tra quyền, thời gian và xác nhận theo chính sách ứng dụng |
| Xóa sự kiện | Công cụ xóa lịch | Kiểm tra đúng sự kiện và quyền; yêu cầu xác nhận trước khi xóa |

Đặt giới hạn lượt chạy để tránh vòng lặp kéo dài. Giới hạn lượt chưa kiểm soát toàn bộ chi phí vì một lượt có thể dùng nhiều token hoặc gọi nhiều công cụ. Ứng dụng cần thêm giới hạn thời gian, ngân sách và xử lý lỗi phù hợp.

## 6. Giải thích chi tiết

### 6.1. Vì sao ngữ cảnh ảnh hưởng chi phí

Nếu mỗi lượt gửi lại lịch sử và thêm kết quả công cụ, lượng đầu vào tích lũy có thể tăng nhanh. Xét mô phỏng đơn giản với 500 token ở lượt đầu và thêm 200 token vào đầu vào của mỗi lượt sau. Các số này chỉ dùng để minh họa phép tính, không phải số đo của SDK hay báo giá API.

| Số lượt gọi mô hình | Token đầu vào lượt cuối | Tổng token đầu vào |
|---:|---:|---:|
| 1 | 500 | 500 |
| 2 | 700 | 1.200 |
| 3 | 900 | 2.100 |
| 4 | 1.100 | 3.200 |
| 5 | 1.300 | 4.500 |

```mermaid
xychart-beta
    title "Token đầu vào tích lũy trong mô phỏng"
    x-axis "Số lượt gọi" [1, 2, 3, 4, 5]
    y-axis "Token" 0 --> 5000
    line [500, 1200, 2100, 3200, 4500]
```

Với $n$ lượt, tổng đầu vào trong mô phỏng là

$$
T(n) = 500n + 200\frac{n(n-1)}{2}.
$$

Công thức giả định toàn bộ phần tăng thêm được gửi lại ở mọi lượt tiếp theo. Chi phí thực tế còn phụ thuộc mô hình, token đầu ra, bộ nhớ đệm, cách quản lý ngữ cảnh và biểu giá. Hãy dùng dữ liệu sử dụng thực tế khi dự toán.

### 6.2. Theo dõi và kiểm tra hành động

Khi agent báo đã tạo sự kiện, hãy kiểm tra kết quả công cụ và mã sự kiện trả về từ dịch vụ lịch. Nếu công cụ báo lỗi hoặc chưa chạy, không hiển thị trạng thái thành công. Tracing giúp quan sát các bước, còn hệ thống đích là nơi xác nhận trạng thái đã lưu.

> [!WARNING] Dữ liệu nhạy cảm
> Lịch sử hội thoại và trace có thể chứa thông tin cá nhân. Kiểm tra cấu hình ghi dữ liệu, quyền xem và thời hạn lưu trước khi dùng dữ liệu thật.

## 7. Ví dụ Python

### 7.1. Chuẩn bị môi trường

Tạo môi trường ảo trong thư mục thực hành và cài SDK. Lệnh kích hoạt sau dành cho macOS hoặc Linux.

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install openai-agents
```

Trên Windows PowerShell, kích hoạt bằng

```powershell
.\.venv\Scripts\Activate.ps1
```

Đặt biến môi trường `OPENAI_API_KEY` bằng khóa API của bạn trong phiên terminal. Không đưa khóa vào mã nguồn hoặc commit lên Git. Bạn cần tài khoản API có quyền truy cập mô hình và có thể phát sinh phí khi chạy ví dụ.

### 7.2. Tạo trợ lý lập kế hoạch

Lưu đoạn mã sau thành `planning.py` rồi chạy `python planning.py`. Agent này chỉ tạo kế hoạch bằng văn bản.

```python
from agents import Agent, Runner

assistant = Agent(
    name="Daily planning assistant",
    instructions=(
        "Giúp người dùng lập kế hoạch học tập bằng tiếng Việt. "
        "Chỉ đề xuất lịch. Không khẳng định đã tạo sự kiện."
    ),
)

result = Runner.run_sync(
    assistant,
    "Lập một lịch học Python 60 phút",
    max_turns=5,
)
print(result.final_output)
```

`Agent` chứa hướng dẫn của trợ lý. `Runner.run_sync` phù hợp với script đồng bộ, còn `await Runner.run(...)` phù hợp khi đang ở trong hàm bất đồng bộ hoặc môi trường đã có vòng lặp sự kiện. `max_turns` giới hạn số lượt gọi mô hình. Nếu vượt giới hạn, SDK có thể phát sinh `MaxTurnsExceeded`.

Kết quả có thể là một lịch gồm ôn cú pháp, viết hàm và làm bài tập. Cách diễn đạt có thể thay đổi theo lần chạy. Vì không có công cụ lịch, chương trình không đọc hoặc sửa lịch thật.

### 7.3. Thêm công cụ chỉ đọc dữ liệu mẫu

Ví dụ sau dùng dữ liệu trong bộ nhớ để quan sát việc gọi công cụ. Các khung giờ là dữ liệu giả định phục vụ học tập.

```python
from agents import Agent, Runner, function_tool

@function_tool
def get_busy_slots() -> list[str]:
    """Trả về các khung giờ bận trong lịch mẫu."""
    return ["09:00-10:00", "14:00-15:00"]

assistant = Agent(
    name="Study planner",
    instructions=(
        "Dùng get_busy_slots khi cần biết lịch bận. "
        "Đề xuất giờ học không trùng lịch bận. "
        "Bạn chỉ có quyền đọc dữ liệu mẫu và không thể tạo sự kiện."
    ),
    tools=[get_busy_slots],
)

result = Runner.run_sync(
    assistant,
    "Kiểm tra lịch mẫu và đề xuất một giờ học buổi sáng.",
    max_turns=5,
)
print(result.final_output)
for item in result.new_items:
    print(type(item).__name__)
```

`function_tool` chuyển hàm Python thành công cụ mà agent có thể yêu cầu gọi. Runner xử lý lời gọi và đưa kết quả về mô hình. Danh sách `new_items` giúp xem loại mục được tạo trong lượt chạy. Kiểm tra trace hoặc ghi log trong hàm để xác nhận công cụ đã chạy. Việc có công cụ trong cấu hình không bảo đảm mô hình luôn chọn gọi nó.

> [!TIP] Kiểm tra công cụ
> Với tác vụ bắt buộc phải đọc lịch, hãy cân nhắc để ứng dụng gọi hàm đọc lịch trước rồi truyền dữ liệu vào agent. Cách này giúp kiểm soát thứ tự thực thi.

## 8. Thực hành ngắn

**Bài tự làm** Thiết kế trợ lý phân biệt ba yêu cầu “gợi ý lịch”, “kiểm tra lịch” và “tạo lịch”.

- [ ] Với mỗi yêu cầu, ghi công cụ và quyền cần có.
- [ ] Vẽ một nhánh xử lý khi người dùng không có quyền ghi lịch.
- [ ] Chạy ví dụ 7.2 và 7.3 nếu đã có khóa API.
- [ ] Đối chiếu loại mục trong `new_items` với công cụ được gọi.
- [ ] Thử yêu cầu “Tạo sự kiện lúc 10 giờ” và kiểm tra trợ lý có tuyên bố đã tạo khi không có công cụ ghi hay không.

<details>
<summary>Gợi ý đối chiếu sau khi tự làm</summary>

Gợi ý lịch chỉ cần tạo văn bản. Kiểm tra lịch cần công cụ đọc được phân quyền. Tạo lịch cần công cụ ghi, tham số hợp lệ và xác nhận theo quy tắc ứng dụng. Khi không có quyền ghi, ứng dụng từ chối thao tác và có thể đưa ra bản đề xuất để người dùng tự nhập.

</details>

## 9. Lỗi thường gặp

| Lỗi | Cách phát hiện và xử lý |
|---|---|
| Nhầm lời trả lời với hành động đã hoàn thành | Đối chiếu kết quả công cụ và trạng thái ở hệ thống đích. |
| Cấp quyền ghi hoặc xóa quá sớm | Bắt đầu bằng công cụ chỉ đọc, kiểm tra quyền ở phía thực thi. |
| Tạo quá nhiều agent | Đo chất lượng, chi phí và độ trễ của phương án một agent trên cùng bộ kiểm thử. |
| Vòng lặp gọi công cụ không dừng | Đặt giới hạn lượt, thời gian chờ và quy tắc xử lý lỗi. |
| Khóa API bị thiếu hoặc không hợp lệ | Kiểm tra biến môi trường và quyền của khóa, tránh in khóa ra log. |

## 10. Lộ trình học

| Giai đoạn | Nội dung | Sản phẩm kiểm tra |
|---|---|---|
| 1. Nền tảng | Python, API, LLM và cấu trúc dữ liệu | Viết hàm nhận dữ liệu và trả kết quả |
| 2. Agent đơn | Hướng dẫn, `Agent`, `Runner` và công cụ | Trợ lý dùng một công cụ chỉ đọc |
| 3. Kiểm soát | Quyền, xác nhận, guardrail và xử lý lỗi | Tình huống từ chối thao tác thiếu quyền |
| 4. Nhiều agent | Handoff và agent as a tool | Hai vai trò có trách nhiệm rõ ràng |
| 5. Vận hành | Session, tracing và đánh giá | Bộ tình huống kiểm thử và dấu vết chạy |

Lộ trình gợi ý thứ tự thực hành. Có thể dừng ở agent đơn nếu yêu cầu sản phẩm đã được đáp ứng. Khi chuyển sang nhiều agent, hãy giữ bộ kiểm thử cũ để so sánh.

## 11. Giải thích bằng lời của bạn

1. Agent khác ứng dụng hỏi đáp một lượt ở điểm nào trong ví dụ lập lịch?
2. Vì sao hướng dẫn “không xóa lịch” chưa đủ để bảo vệ dữ liệu?
3. Bạn sẽ kiểm tra bằng chứng nào trước khi nói một sự kiện đã được tạo?

## 12. Câu hỏi ôn tập

Hãy chọn đáp án trước khi đọc phần giải thích. Các câu 1–6 chọn một đáp án, câu 7 chọn nhiều đáp án và câu 8–11 là đúng hoặc sai.

### Câu 1

Một trợ lý có thể đọc lịch và đề xuất giờ học. Thành phần nào trực tiếp cung cấp dữ liệu lịch cho chương trình?

A. Hướng dẫn của agent  
B. Công cụ đọc lịch đã được cấp quyền  
C. Câu trả lời văn bản của mô hình  
D. Tên của agent  

**Đáp án:** B. **Giải thích:** Công cụ đọc lịch lấy dữ liệu từ nguồn được phép. Hướng dẫn và tên agent không tự cung cấp quyền truy cập.

### Câu 2

Người dùng yêu cầu tạo sự kiện nhưng ứng dụng chưa có công cụ ghi lịch. Trợ lý nên làm gì?

A. Thông báo đã tạo sự kiện  
B. Tạo một mã sự kiện giả  
C. Nêu giới hạn và đưa bản đề xuất để người dùng tự tạo  
D. Gọi công cụ đọc để thay thế thao tác ghi  

**Đáp án:** C. **Giải thích:** Đề xuất vẫn hữu ích, nhưng chưa có thao tác ghi nào để xác nhận thành công.

### Câu 3

Nhiệm vụ chỉ cần tra một bảng giờ học và trả kết quả. Phương án khởi đầu nào hợp lý?

A. Một agent với công cụ đọc phù hợp  
B. Nhiều agent cùng có quyền ghi  
C. Một agent riêng cho từng dòng dữ liệu  
D. Một hệ thống chuyển giao không giới hạn  

**Đáp án:** A. **Giải thích:** Một công cụ đọc và một agent có thể đáp ứng nhiệm vụ hẹp. Các phương án còn lại thêm quyền hoặc độ phức tạp chưa có căn cứ.

### Câu 4

Sau khi mô hình yêu cầu gọi công cụ, bước tiếp theo thường là gì?

A. Luôn kết thúc ngay  
B. Ghi đè lịch sử người dùng  
C. Chuyển mọi yêu cầu sang agent khác  
D. Kiểm tra và thực thi công cụ, rồi đưa kết quả vào luồng xử lý  

**Đáp án:** D. **Giải thích:** Kết quả công cụ cung cấp dữ liệu cho lượt tiếp theo. Ứng dụng cần kiểm tra quyền và xử lý trường hợp lỗi.

### Câu 5

Vì sao cần kiểm tra quyền ở lớp thực thi?

A. Để mọi yêu cầu đều thành công  
B. Để ngăn thao tác vượt quyền dù mô hình yêu cầu gọi công cụ  
C. Để thay thế xác thực người dùng  
D. Để giảm mọi chi phí API về 0  

**Đáp án:** B. **Giải thích:** Lớp thực thi có thể từ chối yêu cầu vượt quyền. Kiểm tra quyền cần đi cùng xác thực và không bảo đảm giảm chi phí.

### Câu 6

Khi agent điều phối cần tổng hợp kết quả từ một chuyên gia mà vẫn giữ quyền trả lời người dùng, cách nào phù hợp?

A. Handoff mặc định luôn quay lại agent ban đầu  
B. Bỏ qua kết quả của chuyên gia  
C. Gọi agent chuyên gia như một công cụ  
D. Cấp toàn bộ quyền cho chuyên gia  

**Đáp án:** C. **Giải thích:** Agent as a tool trả kết quả cho agent điều phối. Handoff chuyển quyền xử lý và không tự động trả quyền về agent trước.

### Câu 7

Những biện pháp nào giúp kiểm soát lượt chạy? Chọn nhiều đáp án.

A. Giới hạn số lượt gọi mô hình  
B. Kiểm tra quyền khi thực thi công cụ  
C. Cho phép mọi thao tác để tránh lỗi quyền  
D. Theo dõi thời gian và ngân sách  

**Đáp án:** A, B, D. **Giải thích:** Các biện pháp này kiểm soát những rủi ro khác nhau. C làm mất ranh giới quyền truy cập.

### Câu 8

Phát biểu “Một câu trả lời xác nhận đã đặt lịch đủ để chứng minh sự kiện tồn tại” đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần đối chiếu kết quả thao tác và trạng thái ở dịch vụ lịch.

### Câu 9

Phát biểu “`max_turns` giới hạn số lượt gọi mô hình trong một lần chạy” đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tham số này giới hạn lượt gọi mô hình. Nó không thay thế giới hạn chi phí hoặc thời gian.

### Câu 10

Phát biểu “Khi thêm `tools=[get_busy_slots]`, mô hình chắc chắn gọi hàm ở mọi yêu cầu” đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đăng ký công cụ làm nó khả dụng. Việc lựa chọn còn phụ thuộc cấu hình và quyết định của mô hình.

### Câu 11

Phát biểu “Tách agent theo vai trò có thể làm tăng độ trễ và chi phí” đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các lượt gọi bổ sung và dữ liệu trao đổi có thể làm tăng chi phí hoặc thời gian. Cần đo trên nhiệm vụ thực tế.

### Câu 12

Vì sao không nên chỉ dùng hướng dẫn của mô hình để kiểm soát quyền ghi lịch?

**Đáp án:** Hướng dẫn có thể bị diễn giải sai hoặc không được tuân thủ. Dịch vụ thực thi phải xác thực người dùng, kiểm tra quyền và yêu cầu xác nhận theo quy tắc ứng dụng.

### Câu 13

Đoạn mã sau tính tổng token đầu vào theo giả định ở mục 6.1 cho bao nhiêu lượt và in ra giá trị nào?

```python
n = 4
total = 500 * n + 200 * n * (n - 1) // 2
print(total)
```

**Đáp án:** 4 lượt và kết quả 3200. Tổng bằng 2000 + 1200, khớp với hàng 4 lượt trong bảng mô phỏng.

## 13. Luyện thêm

Dùng khối sau để ôn thứ tự thực thi và ghép vai trò với chức năng.

```quiz
title: Luyện thêm về vòng lặp agent
questions:
  - type: ordering
    prompt: "Sắp xếp các bước khi agent cần gọi công cụ đọc lịch."
    items:
      - "Nhận yêu cầu người dùng"
      - "Mô hình yêu cầu gọi công cụ"
      - "Thực thi công cụ sau khi kiểm tra quyền"
      - "Gửi kết quả công cụ về mô hình"
  - type: matching
    prompt: "Ghép thành phần với vai trò."
    pairs:
      - { left: "Runner", right: "Điều phối lượt chạy" }
      - { left: "Tool", right: "Cung cấp một khả năng đã đăng ký" }
      - { left: "Tracing", right: "Ghi dấu vết thực thi" }
      - { left: "Session", right: "Quản lý lịch sử giữa các lượt chạy" }
```

## 14. Tổng kết kiến thức

- LLM sinh đầu ra, agent kết hợp mô hình với hướng dẫn và khả năng được cấp, runner điều phối lượt chạy.
- Công cụ tạo khả năng đọc dữ liệu hoặc thực hiện hành động. Ứng dụng chịu trách nhiệm kiểm tra quyền và xác nhận.
- Một agent thường phù hợp với nhiệm vụ hẹp. Nhiều agent hữu ích khi việc tách vai trò đem lại lợi ích đo được.
- Giới hạn lượt, theo dõi chi phí và kiểm tra kết quả thực thi giúp hệ thống vận hành có kiểm soát.

## 15. Tài liệu tham khảo

1. [OpenAI Agents SDK Quickstart](https://openai.github.io/openai-agents-python/quickstart/) — cài đặt và tạo agent đầu tiên.
2. [Running agents](https://openai.github.io/openai-agents-python/running_agents/) — vòng lặp và cách chạy đồng bộ hoặc bất đồng bộ.
3. [Tools](https://openai.github.io/openai-agents-python/tools/) — đăng ký hàm làm công cụ.
4. [Agent orchestration](https://openai.github.io/openai-agents-python/multi_agent/) và [Handoffs](https://openai.github.io/openai-agents-python/handoffs/) — các cách phối hợp agent.
5. [Guardrails](https://openai.github.io/openai-agents-python/guardrails/) và [Tracing](https://openai.github.io/openai-agents-python/tracing/) — kiểm tra và quan sát luồng chạy.
6. [Sessions](https://openai.github.io/openai-agents-python/sessions/) — quản lý lịch sử hội thoại.

