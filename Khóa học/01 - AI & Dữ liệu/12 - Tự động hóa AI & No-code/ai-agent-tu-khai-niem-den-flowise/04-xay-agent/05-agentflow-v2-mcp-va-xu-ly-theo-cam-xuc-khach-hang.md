---
id: "agent-fw--19"
title: "Agentflow V2, MCP và xử lý theo cảm xúc khách hàng"
description: "Bạn sẽ thiết kế được flow Agentflow V2 có công cụ MCP và phân nhánh hỗ trợ khách hàng theo phản hồi."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "agentflow-v2", "mcp", "customer-support"]
objectives:
  - "Giải thích được các cải tiến và nhóm node chính trong Agentflow V2."
  - "Mô tả được cách agent sử dụng công cụ qua MCP và nêu giới hạn cần kiểm tra."
  - "Thiết kế được flow hỗ trợ khách hàng có nhánh phản hồi tích cực và chưa hài lòng."
  - "Kiểm thử flow bằng các tình huống đầu vào và đánh giá phản hồi phù hợp."
prerequisites:
  - "Agent tính toán với Python interpreter và lưu tệp"
assessment: true
---

# Agentflow V2, MCP và xử lý theo cảm xúc khách hàng
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn cách tổ chức flow trong Agentflow V2, kết nối công cụ qua MCP và rẽ nhánh hỗ trợ theo phản hồi khách hàng. Ba việc này giúp agent vừa làm được tác vụ, vừa phản hồi phù hợp với tình huống.

## 1. Tổng quan
Agentflow V2 mở rộng cách xây dựng agent bằng các node điều phối, công cụ, trạng thái và bước duyệt của con người. Thay vì nối một mô hình với một công cụ duy nhất, ta có thể mô tả luồng công việc thành các bước có điều kiện rõ ràng. **Model Context Protocol (MCP)** cung cấp cách để ứng dụng khám phá và gọi các hành động của công cụ mà không phải tự viết từng yêu cầu REST. Bài này nằm ở phần thực hành Flowise: sau khi đã xây agent tính toán và lưu tệp, bạn sẽ kết hợp công cụ với luồng hỗ trợ khách hàng có nhánh.

## 2. Mục tiêu học tập
- [ ] Giải thích được các cải tiến và nhóm node chính trong Agentflow V2.
- [ ] Mô tả được cách agent sử dụng công cụ qua MCP và nêu giới hạn cần kiểm tra.
- [ ] Thiết kế được flow hỗ trợ khách hàng có nhánh phản hồi tích cực và chưa hài lòng.
- [ ] Kiểm thử flow bằng các tình huống đầu vào và đánh giá phản hồi phù hợp.

## 3. Kiến thức cần chuẩn bị
Nên học [Agent tính toán với Python interpreter và lưu tệp](./04-agent-tinh-toan-voi-python-interpreter-va-luu-tep.md) trước. Hãy nhớ rằng mô hình ngôn ngữ có thể chọn gọi công cụ, nhưng kết quả công cụ mới là dữ liệu dùng để trả lời. **API key** là thông tin xác thực nhạy cảm; hãy lưu trong mục Credentials hoặc biến môi trường, không chèn khóa thật vào prompt hay flow được chia sẻ.

## 4. Thử đoán trước
1. Nếu flow có node Calculator, khi nào agent cần gọi node đó thay vì tự nhẩm?
2. Vì sao câu trả lời “Not happy” nên dẫn tới một câu hỏi thu thập vấn đề?
3. MCP giúp giảm phần cấu hình nào khi tích hợp một công cụ?

## 5. Kiến thức cốt lõi

### 5.1. Agentflow V2 là flow có điều phối
Flowise duy trì Agent V1 và Agent V2 song song theo ghi chú khóa học; nâng cấp không đồng nghĩa với việc phải xóa flow cũ. Giao diện V2 được mô tả có phong cách mới, gọi là “Nanastyle”. Tên và vị trí nút có thể thay đổi theo phiên bản, nên hãy kiểm tra phiên bản Flowise đang chạy trước khi làm theo hướng dẫn.

Nút **Generate** (tạo flow tự động) nhận mô tả bằng ngôn ngữ tự nhiên, chẳng hạn “Generate response to user queries and send it to Slack”, rồi dựng sẵn start node, node LLM, công cụ và các kết nối. Đây là bản nháp để bắt đầu; người xây flow vẫn cần kiểm tra quyền, đầu vào và đường đi của dữ liệu.

### 5.2. Node mô hình, cấu hình và trạng thái
Node **Agent** (tác tử) dùng LLM để diễn giải yêu cầu và quyết định bước tiếp theo. Danh sách lựa chọn được ghi nhận gồm OpenAI như GPT-4 và GPT-4 mini, OpenRouter, Claude Sonnet 4, Gemini và Ollama. Tên model sẵn có thay đổi theo phiên bản và cấu hình nhà cung cấp. API key được tạo ở nhà cung cấp tương ứng rồi đặt trong Credentials của Flowise.

Một node có thể hỗ trợ streaming (trả nội dung dần), `max_tokens` (giới hạn token đầu ra), `top_p` (điều chỉnh tập token được lấy mẫu) và `frequency_penalty` (giảm xu hướng lặp từ). Chỉ nên đổi tham số khi có mục tiêu kiểm thử cụ thể. Prompt builder có thể nhận mô tả ở “Describe what this should do”, tạo prompt bằng “Generate” và chèn bằng “Apply”. Prompt sinh tự động vẫn cần được rà soát.

**Memory** (bộ nhớ hội thoại) có thể lưu toàn bộ tin nhắn, dùng cửa sổ trượt để giữ phần gần nhất, hoặc tóm tắt hội thoại. **Output parser** (bộ phân tích đầu ra) có thể yêu cầu cấu trúc như JSON hoặc YAML. **Flow state** (trạng thái flow) cho phép đọc/ghi dữ liệu trong lần chạy; persistent state (trạng thái lưu bền) giữ dữ liệu qua nhiều lần chạy nếu được cấu hình. Không nên lưu dữ liệu nhạy cảm nếu chưa có chính sách bảo vệ phù hợp.

### 5.3. Công cụ, MCP và các node điều phối
Flowise có thể kết nối công cụ như Slack, Calculator, Brave Search API, Gmail, Google Calendar và Google Docs. **MCP** chuẩn hóa cách máy chủ công cụ công bố hành động và cách ứng dụng gọi chúng. Ví dụ Brave Search có thể cung cấp các action `localSearch` và `webSearch`; Flowise có thể tải danh sách hành động rồi định tuyến lời gọi, tránh phải tự cấu hình từng REST request. MCP không tự đảm bảo kết quả đúng, an toàn hay mới nhất; quyền truy cập và phản hồi công cụ vẫn phải được kiểm tra.

Các node thường dùng gồm Condition để rẽ nhánh theo chuỗi, số hoặc boolean; ConditionAgent để LLM đánh giá điều kiện phức tạp; Custom Function để chạy JavaScript tùy ý; Execute Flow để gọi flow khác hoặc HTTP API với GET, POST, PUT, DELETE, PATCH; Human in the Loop để tạm dừng chờ người duyệt; Loop để lặp qua mảng; Retriever để nối vector database hoặc text database; và Sticky note để ghi chú ngay trên sơ đồ.

| Thành phần | Dùng khi | Điểm cần kiểm tra |
|---|---|---|
| Condition | Điều kiện rõ, như Happy/Not happy | Giá trị đầu vào, chính tả và kiểu dữ liệu |
| ConditionAgent | Điều kiện cần hiểu ngôn ngữ tự nhiên | LLM có thể phân loại sai; cần nhánh dự phòng |
| MCP tool | Gọi hành động được công cụ công bố | Credentials, quyền và action được tải |
| Human in the Loop | Thao tác cần người duyệt | Ai duyệt và flow tiếp tục ra sao |

### 5.4. Rẽ nhánh theo phản hồi khách hàng
Một form có tiêu đề “Are you happy with our service?” và kiểu Options có hai lựa chọn “Happy” và “Not happy”. Condition đọc `{{inputs.person}}`: bằng `Happy` thì đi nhánh `happy`; bằng `Not happy` thì đi nhánh `not_happy`. Nhánh tích cực trả lời trực tiếp lời cảm ơn. Nhánh chưa hài lòng dùng LLM hỏi chính xác vấn đề khách gặp phải. Sau khi nhận chi tiết, một node LLM thứ ba có thể ghi nhận phản hồi và nêu cách liên hệ hỗ trợ hoặc hoàn tiền theo chính sách thật của đơn vị.

```mermaid
flowchart TD
A["Form: Happy hoặc Not happy"] --> B["Condition kiểm tra inputs.person"]
B --> C["Nhánh happy: cảm ơn"]
B --> D["Nhánh not_happy: hỏi vấn đề"]
D --> E["Ghi nhận và hướng dẫn hỗ trợ"]
```

## 6. Giải thích chi tiết
Điểm mạnh của flow có điều kiện là quyết định quan trọng được thể hiện rõ. Một người khác có thể nhìn sơ đồ để biết đầu vào nào dẫn tới phản hồi nào. Nếu điều kiện chỉ so khớp chính xác hai lựa chọn do form tạo ra, Condition thường dễ dự đoán hơn việc nhờ LLM phân loại. ConditionAgent hữu ích khi khách tự viết câu như “dịch vụ giao trễ và tôi rất thất vọng”, nhưng đầu ra của mô hình cần được kiểm tra và có nhánh khi không chắc chắn.

MCP giải quyết sự nhất quán trong cách ứng dụng khám phá và gọi công cụ. Nó không thay thế credential, không cấp quyền thay người dùng và cũng không biến một kết quả tìm kiếm thành sự thật đã xác minh. Với câu hỏi “giá Bitcoin ngay lúc này”, agent nên gọi công cụ tìm kiếm, xem dấu thời gian và nguồn kết quả, rồi nói rõ nếu chưa thể xác nhận. Dữ liệu thời gian thực có thể thay đổi; không nên tự bịa giá.

> [!TIP] Mẹo
> Đặt tên node theo hành động và nhánh, chẳng hạn “Hỏi vấn đề khách gặp”. Khi kiểm thử, tên rõ giúp lần theo đường đi nhanh hơn.

> [!WARNING] Cảnh báo
> Không dán API key trực tiếp vào prompt, nội dung node hay tệp flow công khai. Dùng Credentials hoặc biến môi trường và chỉ cấp quyền cần thiết cho công cụ.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> MCP là tên chuẩn của Model Context Protocol; cách viết “MCB” trong một số gạch đầu dòng được hiểu là lỗi đánh máy. Tên “Lymph node” được chuẩn hóa thành LLM node. Hạn mức 1.000 lượt gọi mỗi tháng cho Brave Search là con số được ghi trong tài liệu khóa học, có thể thay đổi theo gói và thời điểm; cần xác minh trong tài khoản hiện tại trước khi dùng.

Khi tự cài Flowise, ghi chú khóa học nêu lệnh `npm update` hoặc `yarn upgrade` cho môi trường local; với bản hosted, pull fork mới từ GitHub rồi redeploy server. Những thao tác này phụ thuộc cách cài và cách quản lý dự án. Hãy sao lưu flow, xem hướng dẫn của phiên bản cụ thể và thử ở môi trường phù hợp trước khi nâng cấp hệ thống đang dùng.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn hỏi khách sau khi hỗ trợ: “Are you happy with our service?” Người thiết kế tạo form Options gồm `Happy` và `Not happy`, rồi nối vào Condition với hai phép so khớp chính xác trên `{{inputs.person}}`.

1. Với `Happy`, Condition đi tới Direct Reply: “Thank you for your feedback!” Lời cảm ơn ngắn phù hợp vì khách đã chọn hài lòng và không cần thêm bước xử lý.
2. Với `Not happy`, Condition đi tới LM node dùng GPT-4 mini. System prompt yêu cầu: “The user is not happy. Please ask exactly what problem they experienced with our service.” LLM cần hỏi đúng vấn đề để thu thập thông tin, thay vì vội đoán nguyên nhân hoặc hứa hoàn tiền.
3. Sau khi khách mô tả, node thứ ba có thể ghi nhận phản hồi và hướng dẫn liên hệ bộ phận hỗ trợ. Mẫu trong khóa học là: “We’ve noted your feedback and will improve. For further support or refunds, contact support@example.com.” Trong triển khai thật, thay địa chỉ mẫu bằng kênh hỗ trợ đã được xác nhận và chỉ hứa điều nằm trong chính sách.
4. Kiểm thử cả hai lựa chọn. Chọn `Happy` phải trả lời cảm ơn; chọn `Not happy` phải hỏi câu tiếp theo để thu thập chi tiết. Nếu nhánh không chạy, kiểm tra tên trường đầu vào, chữ hoa/thường và kết nối node.

## 8. Thực hành
Tự thiết kế flow chatbot có Calculator, Current Date & Time và Brave Search qua MCP. Ghi chú khóa học nêu thao tác Add New → Chat Input, thêm Agent, chọn model như GPT-4 mini, đặt credentials, bật Calculator và Current Date & Time trong Tools rồi Save. Với Brave Search MCP, thêm công cụ, cung cấp API key qua Credentials, dùng “List Actions” để tải `localSearch` và `webSearch`, lưu flow và thử hỏi “What is the Bitcoin price right now?”. Tên nút có thể khác theo phiên bản.

- [ ] Vẽ đường đi từ Chat Input qua Agent và các công cụ.
- [ ] Ghi rõ dữ liệu nào cần Credentials; không ghi khóa thật.
- [ ] Kiểm thử câu “What is 99 × 9?” và xác nhận agent gọi Calculator.
- [ ] Kiểm thử “What date is today?” và xác nhận agent gọi Current Date & Time.
- [ ] Kiểm thử câu hỏi về giá Bitcoin và kiểm tra dấu thời gian, kết quả Brave Search.
- [ ] Mô tả điều gì xảy ra khi công cụ không trả kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Flow hợp lý nối Chat Input tới Agent, rồi Agent có thể chọn Calculator, Current Date & Time hoặc Brave Search MCP theo yêu cầu. Câu “What is 99 × 9?” cần Calculator; tính tay, $99 × 9 = 891$. Câu hỏi ngày hiện tại cần công cụ thời gian, không nên hard-code ngày. Câu hỏi giá Bitcoin cần Brave Search với action phù hợp; phản hồi nên dựa trên kết quả và dấu thời gian, không tự thêm giá. Nếu action không tải được, kiểm tra Credentials và cấu hình MCP; nếu công cụ lỗi, nói rõ chưa lấy được dữ liệu.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Generate với flow hoàn chỉnh** — Generate chỉ dựng bản nháp; rà prompt, kết nối, quyền và nhánh trước khi dùng.
- **Nhầm Condition với ConditionAgent** — Condition so giá trị có cấu trúc; ConditionAgent dùng LLM để đánh giá diễn đạt phức tạp và có thể sai.
- **Nhầm MCP với quyền truy cập tự động** — MCP giúp khám phá/gọi action; credentials và quyền vẫn phải được cấp đúng.
- **Nhầm phản hồi cảm thông với xử lý khiếu nại** — khách chưa hài lòng cần được hỏi vấn đề, ghi nhận và hướng dẫn bước hỗ trợ thích hợp.

## 10. Giải thích bằng lời của bạn
1. Agentflow V2 giúp biểu diễn các bước của agent như thế nào?
2. MCP hỗ trợ kết nối công cụ ở điểm nào, và điều gì vẫn cần người cấu hình?
3. Khi nào bạn chọn Condition thay vì ConditionAgent?
4. Vì sao nhánh khách chưa hài lòng nên hỏi vấn đề trước khi đưa ra hướng xử lý?

## 11. Câu hỏi ôn tập

### Câu 1
Trong flow hỗ trợ khách hàng, form chỉ cho chọn đúng `Happy` hoặc `Not happy`. Node nào phù hợp để rẽ nhánh theo hai giá trị này?

A. Condition so sánh giá trị đầu vào  
B. Loop lặp qua danh sách khách hàng  
C. Retriever tìm đoạn văn bản tương tự  
D. Sticky note ghi chú trên sơ đồ  

**Đáp án:** A. **Giải thích:** Condition phù hợp với điều kiện rõ ràng theo chuỗi. Các node còn lại không dùng để so khớp lựa chọn form.

### Câu 2
MCP giúp ích gì khi kết nối Brave Search vào Agentflow?

A. Tạo API key và tự thanh toán thay người dùng  
B. Khám phá action như `localSearch` và `webSearch` để flow có thể gọi  
C. Đảm bảo mọi kết quả tìm kiếm luôn đúng và mới nhất  
D. Thay thế hoàn toàn bước kiểm tra quyền của công cụ  

**Đáp án:** B. **Giải thích:** MCP hỗ trợ công bố, khám phá và gọi action. Nó không tạo credential, đảm bảo tính đúng hoặc bỏ qua quyền truy cập.

### Câu 3
Bạn muốn dùng MCP cho Brave Search. Việc nào cần làm trong Flowise theo quy trình thực hành?

A. Dán API key vào câu hỏi của người dùng  
B. Tắt mọi công cụ khác trước khi tạo flow  
C. Cấu hình credentials, tải danh sách action rồi lưu và kiểm thử  
D. Đưa kết quả tìm kiếm giả vào system prompt  

**Đáp án:** C. **Giải thích:** Credentials phải được đặt an toàn, action cần được tải để flow biết khả năng công cụ, sau đó cần lưu và kiểm thử. Các lựa chọn khác không cấu hình kết nối an toàn hoặc tạo dữ liệu sai.

### Câu 4
Agentflow V2 có thể gồm những cải tiến hoặc node nào? (chọn nhiều)

A. Output parser để yêu cầu JSON hoặc YAML  
B. Human in the Loop để chờ người duyệt  
C. Condition node chỉ nhận điều kiện bằng hình ảnh  
D. Loop node để lặp qua mảng  

**Đáp án:** A, B, D. **Giải thích:** Output parser, Human in the Loop và Loop đều là khả năng được nêu. Condition có thể rẽ nhánh theo chuỗi, số hoặc boolean, không phải chỉ bằng hình ảnh.

### Câu 5
Đúng hay sai: Nếu flow gọi được MCP tool thì không cần credentials hoặc kiểm tra quyền của công cụ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** MCP không tự cấp quyền. Công cụ vẫn cần credentials hợp lệ và quyền phù hợp.

### Câu 6
Trong thiết kế form phản hồi, khách chọn `Not happy`. Hành động nào phù hợp nhất để bắt đầu nhánh này?

A. Trả lời lời cảm ơn như khách hài lòng  
B. Gửi ngay email quảng cáo sản phẩm khác  
C. Hỏi chính xác vấn đề khách đã gặp  
D. Đóng hội thoại trước khi nhận thêm thông tin  

**Đáp án:** C. **Giải thích:** Câu hỏi tiếp theo giúp thu thập vấn đề thay vì suy đoán. Các lựa chọn còn lại bỏ qua nhu cầu hỗ trợ.

### Câu 7
Giả sử khách chọn `Happy`, flow nên trả lời gì theo thiết kế mẫu?

**Đáp án:** Flow đi tới Direct Reply và trả lời “Thank you for your feedback!” Đây là phản hồi trực tiếp phù hợp với lựa chọn hài lòng.

## 12. Tóm tắt kiến thức
- Agentflow V2 kết hợp node LLM, công cụ, trạng thái và điều kiện; Generate tạo bản nháp cần được kiểm tra.
- MCP hỗ trợ khám phá và gọi action của công cụ, nhưng không thay thế credentials, quyền truy cập hay xác minh kết quả.
- Condition phù hợp với giá trị rõ như Happy/Not happy; ConditionAgent đánh giá điều kiện phức tạp bằng LLM.
- Nhánh tích cực có thể cảm ơn trực tiếp; nhánh chưa hài lòng nên hỏi vấn đề, ghi nhận và hướng dẫn hỗ trợ.
- Luôn kiểm tra phiên bản Flowise, bảo vệ API key và thử cả nhánh thành công lẫn lỗi công cụ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”
- Model Context Protocol
- Flowise Agentflow V2
- Function calling và quản lý credentials

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Xây agent thực tế trên Flowise](./06-on-tap-xay-agent-thuc-te-tren-flowise.md) để hệ thống hóa cách kết hợp các node và kiểm thử agent.
