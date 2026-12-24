---
id: "agent-fw--04"
title: "Ôn tập: Agentic AI và bộ nhớ"
description: "Ôn và vận dụng các khái niệm Agentic AI, vòng lặp agent, prompt và bộ nhớ để phân tích cách một tác nhân hoàn thành nhiệm vụ."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "agentic-ai", "bo-nho"]
objectives:
  - "Giải thích đặc điểm của Agentic AI và mô hình tương tác đảo ngược."
  - "Mô tả sáu bước của vòng lặp agent và vai trò của phản hồi."
  - "Phân biệt system, user và assistant message trong ngữ cảnh prompt."
  - "Vận dụng cách quản lý messages để duy trì ngữ cảnh giữa các lần gọi mô hình."
prerequisites:
  - "Lập trình prompt và quản lý bộ nhớ cho agent"
assessment: true
---

# Ôn tập: Agentic AI và bộ nhớ
> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại cách agent lập kế hoạch hành động, nhận phản hồi và giữ ngữ cảnh qua nhiều lượt. Nắm chắc các ý này giúp bạn phân biệt một câu trả lời đơn lẻ với quy trình agent có thể tiếp tục xử lý nhiệm vụ.

## 1. Tổng quan
Module này đi từ khái niệm Agentic AI đến tương tác đảo ngược, vòng lặp agent, thiết kế prompt và quản lý bộ nhớ. Tác nhân có thể hỏi thêm, chọn bước tiếp theo, gọi hệ thống bên ngoài rồi dùng kết quả để điều chỉnh. Điều đó không có nghĩa mô hình có ý chí hay trí nhớ tự phát.

Bài ôn tập nối kiến thức thành chu trình từ mục tiêu đến hành động, đánh giá và cập nhật ngữ cảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích cách Agentic AI khác một lần hỏi đáp thông thường.
- [ ] Mô tả được sáu bước cơ bản trong vòng lặp agent.
- [ ] Nhận diện vai trò của system, user và assistant message.
- [ ] Chọn thông tin cần giữ hoặc loại khỏi messages để agent tiếp tục đúng nhiệm vụ.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Agentic AI và mô hình tương tác đảo ngược](./01-agentic-ai-va-mo-hinh-tuong-tac-dao-nguoc.md), [Vòng lặp agent](./02-vong-lap-agent.md), và [Lập trình prompt và quản lý bộ nhớ cho agent](./03-lap-trinh-prompt-va-quan-ly-bo-nho-cho-agent.md). Bài trước trực tiếp cung cấp nền tảng về cách gửi prompt theo chương trình và duy trì lịch sử hội thoại.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Mục tiêu"] --> B["Tương tác đảo ngược"]
B --> C["Prompt"]
C --> D["LLM"]
D --> E["Phân tích phản hồi"]
E --> F["Hành động"]
F --> G["Kết quả"]
G --> H["Bộ nhớ messages"]
H --> C
```

Agentic AI hướng đến mục tiêu qua nhiều bước. Tương tác đảo ngược giúp agent hỏi thêm dữ kiện. Prompt đưa chỉ dẫn và ngữ cảnh đến LLM; sau phản hồi, agent chọn trả lời, gọi công cụ hoặc hỏi tiếp. Kết quả hành động quay lại làm căn cứ cho vòng sau.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Agentic AI** (AI có tính tác nhân) | AI có thể chủ động chọn và thực hiện chuỗi hành động hướng tới mục tiêu, điều chỉnh theo bối cảnh và phối hợp với người hoặc hệ thống. | Trợ lý hỏi thêm khẩu vị rồi mới đề xuất món. |
| **Flipped Interaction Pattern** (mô hình tương tác đảo ngược) | AI chủ động hỏi hoặc điều phối bước tiếp theo, nhận phản hồi rồi cập nhật hướng xử lý. | AI hỏi loại ẩm thực, yêu cầu ăn kiêng và khu vực trước khi gợi ý nhà hàng. |
| **Agent Loop** (vòng lặp agent) | Chu trình tạo prompt, gọi LLM, phân tích phản hồi, hành động, đánh giá và cập nhật prompt. | Agent xem bảng tính, thêm dòng chi phí rồi kiểm tra kết quả. |
| **programmatic prompting** (gửi prompt bằng chương trình) | Tạo và gửi các messages qua mã hoặc ứng dụng thay vì người dùng tự nhập từng lời nhắc trong giao diện chat. | Hàm nhận danh sách messages và gọi mô hình. |
| **memory management** (quản lý bộ nhớ) | Chọn thông tin giữ lại giữa các lượt gọi để mô hình có ngữ cảnh cần thiết mà prompt không quá dài. | Thêm kết quả API vào ngữ cảnh trước khi hỏi bước kế. |
| **context** (ngữ cảnh) | Thông tin hiện có trong lần gọi mô hình, thường nằm trong các messages được gửi kèm. | Chỉ dẫn, yêu cầu và phản hồi trước đó. |
| **prompt** (lời nhắc/đầu vào chỉ dẫn) | Nội dung đầu vào định hướng mô hình tạo phản hồi hoặc quyết định bước tiếp theo. | Yêu cầu viết hàm kèm chỉ dẫn về phong cách. |
| **LLM** (mô hình ngôn ngữ lớn) | Mô hình xử lý và tạo nội dung ngôn ngữ dựa trên đầu vào được cung cấp. | Nhận messages và trả về văn bản. |
| **message** (thông điệp) | Một mục trong lịch sử hội thoại, thường có vai trò và nội dung. | `{"role": "user", "content": "Xin chào"}` |
| **system message** (thông điệp hệ thống) | Chỉ dẫn nền định hướng cách mô hình hành xử. | “Bạn là trợ lý hỗ trợ khách hàng.” |
| **user message** (thông điệp người dùng) | Yêu cầu hoặc thông tin do người dùng cung cấp. | “Hãy thêm docstring cho hàm.” |
| **assistant message** (thông điệp trợ lý) | Phản hồi trước đó được lưu để lượt sau tham chiếu. | Lưu phần mã đã tạo trước khi yêu cầu sửa mã. |
| **ChatML** (định dạng hội thoại theo vai trò) | Cách biểu diễn hội thoại thành các message có vai trò như system, user và assistant cùng nội dung tương ứng. | Danh sách các từ điển `{role, content}`. |
| **parse response** (phân tích phản hồi) | Đọc và diễn giải phản hồi của mô hình để xác định nội dung hoặc hành động cần thực hiện. | Nhận ra mô hình yêu cầu truy vấn dữ liệu. |
| **API** (giao diện lập trình ứng dụng) | Cách để phần mềm yêu cầu chức năng hoặc dữ liệu từ hệ thống khác. | Agent gọi dịch vụ để đọc thông tin. |
| **SQL** (ngôn ngữ truy vấn có cấu trúc) | Ngôn ngữ thường dùng để truy vấn hoặc thao tác dữ liệu trong cơ sở dữ liệu quan hệ. | Truy vấn các dòng chi phí đã lưu. |
| **LiteLLM completion** (hàm completion của LiteLLM) | Cách gọi hàm `completion` của LiteLLM với model và messages để nhận phản hồi; tên provider và model phụ thuộc cấu hình. | Đọc nội dung phản hồi từ `choices[0].message.content`. |
| **max_tokens** (giới hạn token đầu ra) | Tham số giới hạn lượng token mô hình có thể tạo trong phản hồi của một lần gọi; không phải giới hạn tổng bộ nhớ lâu dài. | Đặt `max_tokens=1024` trong ví dụ gọi mô hình của tài liệu khóa học. |

## 6. Ví dụ minh họa

**Câu 5** kiểm tra chu trình agent. Khi agent cần thêm chi phí vào bảng tính, câu trả lời ngôn ngữ của mô hình chưa tự làm thay đổi bảng. Agent cần phân tích phản hồi để quyết định hành động cụ thể, chẳng hạn liệt kê các dòng hiện có hoặc thêm dòng mới. Sau đó, kết quả thao tác phải quay lại để đánh giá. Vì vậy lựa chọn nhấn mạnh việc dùng kết quả và tiếp tục vòng lặp đúng hơn lựa chọn chỉ dừng ở việc tạo văn bản.

**Câu 8** phân biệt bộ nhớ với năng lực nội tại của LLM. Nếu lần gọi sau chỉ nhận yêu cầu mới mà không nhận lịch sử liên quan, mô hình không tự biết phản hồi trước. Thêm assistant message chứa phản hồi cũ giúp mô hình có nội dung để tham chiếu. Không cần thêm một user message giả làm ký ức, vì như vậy sẽ gán sai vai trò và làm lịch sử khó hiểu.

**Câu 10** yêu cầu chọn nhiều vai trò cần thiết. Một message có vai trò và nội dung; system định hướng, user nêu yêu cầu, assistant lưu phản hồi. Không phải mọi lần gọi đều bắt buộc phải có đủ cả ba, nhưng khi cần giữ mạch hội thoại, các message phù hợp cần được gửi lại. Phương án nói mô hình tự nhớ mọi thứ giữa các lần gọi bỏ qua giới hạn ngữ cảnh của mỗi lần gọi.

## 7. Những lỗi thường gặp

- **Agentic AI** và chatbot trả lời một lượt: chatbot có thể chỉ phản hồi câu hỏi; agent thường theo đuổi mục tiêu qua nhiều bước, hành động và cập nhật theo kết quả.
- **Tương tác đảo ngược** và hỏi đáp thông thường: ở tương tác đảo ngược, AI có thể chủ động hỏi để lấp dữ kiện thiếu hoặc điều phối tiến trình.
- **Phản hồi mô hình** và hành động hệ thống: văn bản “hãy thêm dòng” không tự ghi dữ liệu. Cần thành phần thực thi hành động, rồi trả kết quả lại cho agent.
- **Ngữ cảnh được gửi** và bộ nhớ tự có: LLM chỉ dựa vào đầu vào của lần gọi hiện tại; ứng dụng quyết định lịch sử nào được gửi.
- **System message** và **user message**: một bên đặt định hướng nền, một bên nêu yêu cầu cụ thể. Đừng dùng chúng thay thế lẫn nhau.
- **Assistant message** và kết quả công cụ: assistant message là nội dung phản hồi của trợ lý. Kết quả API hoặc thao tác file cũng có thể cần lưu, nhưng nên ghi rõ đó là kết quả nào để tránh nhập nhằng.
- **Giữ toàn bộ lịch sử** và quản lý bộ nhớ: lưu quá nhiều làm prompt dài và có thể chứa thông tin không còn liên quan. Chỉ giữ phần cần cho bước tiếp theo.

> [!TIP] Mẹo
> Mỗi bước hãy xác định điều agent đã biết, hành động cần làm và kết quả cần lưu.

## 8. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào phân biệt rõ nhất Agentic AI với một lần hỏi đáp thông thường?

A. Agent chỉ tạo văn bản dài hơn cho mọi yêu cầu.  
B. Agent theo đuổi mục tiêu qua nhiều bước và có thể điều chỉnh theo phản hồi.  
C. Agent không cần nhận dữ liệu đầu vào từ người dùng.  
D. Agent luôn tự thực hiện mọi hành động mà không cần hệ thống khác.  

**Đáp án:** B. **Giải thích:** Agent có thể duy trì tiến trình nhiều bước và thích nghi. Văn bản dài, không cần đầu vào hay tự làm mọi việc không phải đặc điểm bắt buộc.

### Câu 2

Mô hình tương tác đảo ngược mô tả cách làm nào?

A. Người dùng trả lời một câu hỏi, AI im lặng đến phiên sau.  
B. AI chỉ phát lệnh cuối cùng sau khi hoàn tất toàn bộ nhiệm vụ.  
C. Người dùng nhập toàn bộ câu trả lời dự kiến trước khi AI bắt đầu.  
D. AI chủ động hỏi hoặc điều phối, nhận phản hồi rồi điều chỉnh bước tiếp theo.  

**Đáp án:** D. **Giải thích:** AI chủ động thu thập dữ kiện và dẫn dắt tiến trình. Các lựa chọn khác không có vòng trao đổi linh hoạt.

### Câu 3

Agent đang gợi ý nhà hàng phù hợp. Người dùng chỉ nói “tôi muốn ăn tối ở Nashville”. Bước nào phù hợp nhất tiếp theo trong tương tác đảo ngược?

A. Hỏi thêm về loại ẩm thực hoặc yêu cầu ăn kiêng.  
B. Chốt một nhà hàng bất kỳ mà không hỏi thêm.  
C. Xóa yêu cầu hiện tại rồi bắt đầu từ đầu.  
D. Gửi lệnh thêm một dòng vào bảng tính.  

**Đáp án:** A. **Giải thích:** Loại ẩm thực và chế độ ăn có thể giúp thu hẹp lựa chọn. Các phương án còn lại không bổ sung dữ kiện liên quan hoặc không ăn khớp nhiệm vụ.

### Câu 4

Thứ tự nào mô tả đúng vòng lặp agent cơ bản?

A. Hành động, tạo prompt, bỏ kết quả, kết thúc.  
B. Gửi prompt, hành động, tạo prompt, bỏ qua phản hồi.  
C. Tạo prompt, gửi LLM, phân tích phản hồi, thực thi hành động, đánh giá kết quả, cập nhật prompt.  
D. Đánh giá kết quả, gửi prompt, dừng trước khi có phản hồi.  

**Đáp án:** C. **Giải thích:** Vòng lặp đi từ đầu vào đến phản hồi, hành động, đánh giá rồi cập nhật để tiếp tục. Các chuỗi khác bỏ mất hoặc đảo lộn bước cốt lõi.

### Câu 5

Giả sử một agent được yêu cầu thêm chi phí đi công tác vào bảng tính. Hệ thống đã trả danh sách các dòng hiện có. Agent nên làm gì để tiếp tục vòng lặp hợp lý?

A. Giả định bảng tính đã được cập nhật và báo hoàn tất.  
B. Chuyển kết quả vào ngữ cảnh, xác định dòng cần thêm rồi thực hiện và đánh giá kết quả.  
C. Bỏ phản hồi hệ thống vì mô hình đã từng thấy bảng tính.  
D. Gửi lại cùng một prompt vô hạn cho đến khi nội dung đổi.  

**Đáp án:** B. **Giải thích:** Kết quả hệ thống là căn cứ cho hành động tiếp theo; sau thao tác cần xem hành động có thành công không. Các lựa chọn khác giả định, bỏ dữ liệu hoặc lặp vô ích.

### Câu 6

Đúng hay sai: Một lần gọi LLM mới tự biết mọi nội dung của lần gọi trước, dù ứng dụng không gửi lại lịch sử.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** LLM dựa trên messages được gửi trong lần gọi hiện tại. Muốn dùng ngữ cảnh cũ, ứng dụng phải cung cấp thông tin thích hợp.

### Câu 7

Trong một message, `role` chủ yếu cho biết điều gì?

A. Số token tối đa của phản hồi.  
B. Tên tệp mà mô hình cần đọc.  
C. Vai trò của người gửi như system, user hoặc assistant.  
D. Kết quả cuối cùng của mọi API.  

**Đáp án:** C. **Giải thích:** Role phân biệt loại người nói trong lịch sử hội thoại. Những nội dung còn lại không phải ý nghĩa của trường này.

### Câu 8

Giả sử mô hình đã tạo một hàm ở lượt trước, nhưng lượt mới chỉ nhận yêu cầu “thêm docstring” mà không có lịch sử. Cách nào giúp mô hình tham chiếu đúng hàm cũ?

A. Thêm phản hồi trước đó vào messages với vai trò assistant rồi gửi yêu cầu tiếp theo.  
B. Chỉ đổi tên biến `response` trong chương trình gọi.  
C. Giữ nguyên yêu cầu mới nhưng không gửi mã cũ.  
D. Đặt phản hồi cũ thành system message dù đó là nội dung do assistant tạo.  

**Đáp án:** A. **Giải thích:** Assistant message chứa phản hồi cũ giúp cung cấp nội dung cần sửa. Đổi tên biến không khôi phục ngữ cảnh; gán sai role làm lịch sử thiếu chính xác.

### Câu 9

System message có vai trò nào trong ví dụ agent chăm sóc khách hàng?

A. Ghi lại kết quả gọi API ở lượt trước.  
B. Chứa yêu cầu cụ thể của khách hàng trong mọi tình huống.  
C. Thay thế hoàn toàn phản hồi của mô hình.  
D. Đặt định hướng hành vi chung cho mô hình.  

**Đáp án:** D. **Giải thích:** System message cung cấp chỉ dẫn nền cho cách mô hình phản hồi. Yêu cầu của khách thuộc user message, còn kết quả API là dữ liệu khác.

### Câu 10

Trong lịch sử hội thoại kiểu ChatML, những vai trò nào có thể xuất hiện để mô tả chỉ dẫn, yêu cầu và phản hồi (chọn nhiều)?

A. `system`  
B. `user`  
C. `assistant`  
D. `spreadsheet`  

**Đáp án:** A, B, C. **Giải thích:** Ba role này lần lượt biểu diễn chỉ dẫn hệ thống, nội dung người dùng và phản hồi trợ lý. `spreadsheet` có thể là nguồn dữ liệu hoặc công cụ, không phải một trong các role cơ bản được nêu.

### Câu 11

Đúng hay sai: Quản lý bộ nhớ tốt có thể bao gồm việc bỏ thông tin cũ không còn cần thiết để tránh prompt quá dài.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ứng dụng có thể chọn giữ hoặc loại thông tin tùy nhiệm vụ. Mục tiêu là giữ đủ ngữ cảnh hữu ích, không lưu mọi thứ vô điều kiện.

### Câu 12

Giả sử agent nhận thông báo “thịt bị cháy” khi đang hướng dẫn nấu món kết hợp Ethiopia và Uzbekistan theo chế độ Keto. Tính chất nào đang được thể hiện rõ nhất?

A. Khả năng thích nghi với phản hồi và thay đổi tình huống.  
B. Khả năng ghi nhớ tự phát mà không cần dữ liệu.  
C. Khả năng thay thế mọi quyết định của người dùng.  
D. Khả năng biến một phản hồi thành truy vấn SQL.  

**Đáp án:** A. **Giải thích:** Agent cần điều chỉnh hướng dẫn hoặc đề xuất cách xử lý khi tình huống thay đổi. Điều đó không chứng minh trí nhớ tự phát hay các khả năng không liên quan.

### Câu 13

Nêu hai lý do bộ nhớ hữu ích khi agent thực hiện nhiệm vụ nhiều bước.

**Đáp án:** Bộ nhớ giúp agent biết những hành động đã làm và kết quả nhận được. Nhờ đó, agent có thể chọn bước tiếp theo phù hợp thay vì hỏi lại hoặc suy đoán thiếu căn cứ.

### Câu 14

Phân biệt ngắn gọn prompt với hành động trong vòng lặp agent.

**Đáp án:** Prompt là đầu vào chỉ dẫn được gửi đến LLM. Hành động là thao tác cụ thể như gọi API, truy vấn dữ liệu hoặc thao tác tệp, thường được thực hiện sau khi phân tích phản hồi.

## 9. Tóm tắt kiến thức

- Agentic AI theo đuổi mục tiêu qua các bước, có thể thích nghi và phối hợp với người hoặc hệ thống.
- Tương tác đảo ngược cho phép AI hỏi thêm, điều phối và cập nhật theo phản hồi.
- Vòng lặp agent gồm tạo prompt, gọi LLM, phân tích, hành động, đánh giá và cập nhật.
- LLM không tự giữ lịch sử giữa các lần gọi nếu ứng dụng không gửi lại ngữ cảnh.
- System, user và assistant message có vai trò khác nhau trong lịch sử hội thoại.
- Quản lý bộ nhớ cần giữ đủ thông tin hữu ích và loại phần không còn cần thiết.

## 10. Bài học tiếp theo

Tiếp tục với [Tác nhân AI và mô hình điều phối với công nhân](../02-nen-tang-llm-va-cong-cu/01-tac-nhan-ai-va-mo-hinh-dieu-phoi-voi-cong-nhan.md) để tìm hiểu cách phân vai và điều phối công việc giữa các tác nhân.
