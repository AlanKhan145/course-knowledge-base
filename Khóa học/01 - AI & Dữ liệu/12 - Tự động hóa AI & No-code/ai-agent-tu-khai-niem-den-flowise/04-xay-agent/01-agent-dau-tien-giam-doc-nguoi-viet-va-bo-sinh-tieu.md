---
id: "agent-fw--15"
title: "Agent đầu tiên: giám đốc, người viết và bộ sinh tiêu đề"
description: "Thiết kế, cấu hình và kiểm thử một agent Flowise gồm Supervisor, Storyteller và TitleGenerator."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "supervisor-worker", "prompt-engineering"]
objectives:
  - "Giải thích được cách Supervisor điều phối các Worker theo chuỗi công việc."
  - "So sánh agent chỉ liên kết nhiều LLM với agent dùng function calling."
  - "Định nghĩa prompt riêng cho Storyteller và TitleGenerator."
  - "Tạo, cấu hình Credentials, lưu và chạy thử một Agent Flow trên Flowise."
prerequisites:
  - "Ôn tập: Flowise: giới thiệu, cài đặt, giao diện"
assessment: true
---

# Agent đầu tiên: giám đốc, người viết và bộ sinh tiêu đề
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn bạn ráp một agent nhiều LLM trong Flowise: một Supervisor giao việc cho người viết truyện, rồi chuyển truyện cho bộ sinh tiêu đề. Bạn sẽ thấy cách chia nhiệm vụ, viết prompt và kiểm tra luồng đầu ra.

## 1. Tổng quan
Trong các bài trước, bạn đã tìm hiểu agent, mô hình ngôn ngữ lớn và giao diện Flowise. Bây giờ ta áp dụng những ý đó vào một quy trình nội dung nhỏ, dễ quan sát. Agent sẽ nhận một chủ đề như “rabbit”, viết truyện phù hợp trẻ em, sau đó đề xuất tiêu đề cho truyện. Thiết kế này dùng nhiều LLM được điều phối, chưa cần công cụ ngoài như máy tính hay API tra cứu.

## 2. Mục tiêu học tập
- [ ] Giải thích được cách Supervisor điều phối các Worker theo chuỗi công việc.
- [ ] So sánh agent chỉ liên kết nhiều LLM với agent dùng function calling.
- [ ] Định nghĩa prompt riêng cho Storyteller và TitleGenerator.
- [ ] Tạo, cấu hình Credentials, lưu và chạy thử một Agent Flow trên Flowise.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Ôn tập: Flowise: giới thiệu, cài đặt, giao diện](../03-flowise-co-ban/04-on-tap-flowise-gioi-thieu-cai-dat-giao-dien.md), nhất là cách tạo Agent Flow, thêm node và nối cổng. Hai khái niệm cần nhớ: node là một khối có nhiệm vụ trong sơ đồ; prompt là chỉ dẫn đưa cho mô hình để định hình nhiệm vụ và đầu ra. Khóa API là thông tin bí mật để xác thực với nhà cung cấp mô hình, cần lưu trong Credentials.

## 4. Thử đoán trước
1. Vì sao không giao cả viết truyện lẫn đặt tiêu đề cho một worker duy nhất?
2. Supervisor có trực tiếp viết câu chuyện trong thiết kế này không?
3. Khi TitleGenerator tạo tiêu đề không bám truyện, bạn nên kiểm tra phần nào trước?

## 5. Kiến thức cốt lõi

### 5.1. Chia việc theo mô hình Supervisor – Worker
**Supervisor** (bộ điều phối, có thể hình dung như giám đốc) quyết định công việc nào cần giao và luân chuyển kết quả. **Worker** (tác nhân thực hiện) tập trung vào một nhiệm vụ cụ thể. Trong ví dụ, Storyteller viết truyện; TitleGenerator đọc truyện và tạo 10 tiêu đề hấp dẫn. Supervisor nhận chủ đề từ người dùng, gọi Storyteller, rồi chuyển phần truyện sang TitleGenerator.

```mermaid
flowchart LR
U["Chủ đề người dùng"] --> S["Supervisor"]
S --> W1["Storyteller"]
W1 --> S
S --> W2["TitleGenerator"]
W2 --> S
S --> O["Kết quả trả về"]
```

Luồng trở về Supervisor giúp nó có thể điều phối bước tiếp theo và tổng hợp phản hồi. Worker không phải một người hay chương trình độc lập; trong cấu hình này, mỗi worker là một vai trò được mô hình ngôn ngữ đảm nhiệm theo prompt riêng.

### 5.2. Nhiều LLM không đồng nghĩa với dùng công cụ
**LLM** (mô hình ngôn ngữ lớn) có thể sinh văn bản theo ngữ cảnh. Flow này nối các node mô hình để xử lý hai bước nội dung. Nó không gọi calculator, webhook hay Python interpreter. **Function calling** (gọi hàm) là cơ chế để mô hình yêu cầu một công cụ thực hiện thao tác có cấu trúc; đây là hướng mở rộng, không phải điều bắt buộc cho agent đầu tiên.

| Thiết kế | Việc mô hình làm | Ví dụ trong khóa |
|---|---|---|
| Nhiều LLM/worker | Sinh và chuyển tiếp nội dung giữa các vai trò | Viết truyện rồi đặt tiêu đề |
| Có function calling | Chọn hoặc yêu cầu công cụ thực hiện thao tác | Gọi calculator hoặc webhook |

### 5.3. Prompt rõ vai trò, đầu vào và đầu ra
Prompt Storyteller nêu vai trò nhà văn sáng tạo, chủ đề, độ dài 300–500 từ và đối tượng trẻ 8–12 tuổi. Prompt TitleGenerator nêu rõ phải dựa trên câu chuyện Storyteller cung cấp và tạo 10 tiêu đề. Những ràng buộc này giảm sự mơ hồ. Supervisor cũng cần biết trình tự: giao chủ đề cho người viết, đợi kết quả, rồi chuyển nguyên câu chuyện sang worker đặt tiêu đề.

### 5.4. Credentials, model và tham số sinh
**Credentials** (thông tin xác thực) là nơi Flowise lưu thông tin kết nối nhà cung cấp. Ghi chú cấu hình của khóa dùng tên ví dụ OpenAI_API, model gpt-4o-mini hoặc gpt-4o, và temperature 0.9. Temperature điều chỉnh mức biến thiên khi sinh: giá trị cao thường tạo nhiều lựa chọn đa dạng hơn, nhưng cũng có thể làm kết quả kém ổn định. Tên model, node và vị trí thiết lập có thể thay đổi theo phiên bản Flowise; hãy đối chiếu giao diện đang dùng.

## 6. Giải thích chi tiết
Chuyên môn hóa worker giúp từng prompt tập trung vào một tiêu chí. Người viết có thể ưu tiên mạch truyện, độ tuổi và độ dài; worker tiêu đề chỉ cần đọc nội dung và tạo lựa chọn. Khi một bước hỏng, ta dễ khoanh vùng: truyện không phù hợp thì xem prompt hoặc đầu ra Storyteller; tiêu đề lạc đề thì kiểm tra dữ liệu truyện có được chuyển tiếp hay không và chỉ dẫn TitleGenerator có nói “dựa trên câu chuyện” không.

Cấu trúc cũng dễ mở rộng. Bạn có thể thêm worker kiểm tra độ tuổi, biên tập câu chữ hoặc gợi ý mô tả. Tuy nhiên, thêm worker tạo thêm bước, chi phí gọi mô hình và khả năng truyền sai ngữ cảnh. Một sơ đồ nhiều node không tự động tốt hơn sơ đồ đơn giản.

> [!TIP] Mẹo
> Khi viết prompt cho worker, nêu vai trò, nhiệm vụ, dữ liệu cần dùng và định dạng đầu ra. Nếu cần đúng 10 tiêu đề, nói rõ số lượng và yêu cầu đánh số để dễ kiểm tra.

> [!WARNING] Cảnh báo
> Không dán khóa API thật vào prompt, câu chat hoặc tệp chia sẻ. Lưu khóa trong mục Credentials của Flowise; tên và vị trí nút có thể khác giữa các phiên bản.

Một giới hạn quan trọng là mô hình có thể không tuân thủ chính xác độ dài, độ tuổi hoặc số lượng. Kết quả vẫn cần người đọc kiểm tra. Đồng thời, nếu Supervisor không chuyển đầu ra đầy đủ sang worker sau, TitleGenerator có thể bịa tiêu đề chung chung. Kiểm thử từng mắt xích giúp nhận ra lỗi truyền dữ liệu thay vì chỉ nhìn câu trả lời cuối.

## 7. Ví dụ minh họa
Giả sử một phụ huynh nhập chủ đề “rabbit” để tạo truyện vui cho trẻ 8–12 tuổi.

1. Tạo Agent Flow mới và đặt tên “Story & Title Agent”. Đây là tên giúp bạn nhận diện flow khi mở danh sách.
2. Thêm node Supervisor, rồi hai node Worker tên Storyteller và TitleGenerator. Tên node phản ánh nhiệm vụ và giúp đọc sơ đồ nhanh.
3. Nối Supervisor tới cổng Supervisor trên từng Worker. Storyteller hoàn thành trước; sau đó Supervisor chuyển kết quả cho TitleGenerator.
4. Tạo Credentials, chẳng hạn đặt tên OpenAI_API, rồi nhập khóa bí mật tại trường Credentials. Không ghi khóa vào prompt.
5. Thêm ToolCalling Chat Model rồi chọn OpenAI Chat theo các bước được nêu trong tài liệu khóa học. Gắn model với cả ba node; chọn Credentials OpenAI_API, model gpt-4o-mini hoặc gpt-4o, temperature 0.9. Nhãn node và cách nối có thể đổi theo phiên bản Flowise.
6. Đặt prompt cho Storyteller: “Bạn là nhà văn sáng tạo. Viết một câu chuyện hài hước về {INPUT} dài 300–500 từ, phù hợp trẻ 8–12 tuổi.” `{INPUT}` đại diện chủ đề người dùng nhập.
7. Đặt prompt TitleGenerator: “Bạn là bộ tạo tiêu đề. Dựa trên câu chuyện do Storyteller cung cấp, hãy tạo 10 tiêu đề hấp dẫn.”
8. Giữ prompt Supervisor mặc định hoặc thêm chỉ dẫn yêu cầu giao `{INPUT}` cho Storyteller, rồi chuyển kết quả của Storyteller sang TitleGenerator sau khi hoàn tất. Lưu flow với tên “Story & Title Agent”.
9. Mở biểu tượng Chat cạnh flow và nhập `rabbit`. Kiểm tra có truyện được tạo và 10 tiêu đề bám các chi tiết trong truyện hay không. “The Search for the Golden Carrot” là một ví dụ tiêu đề minh họa được nêu trong khóa học; kết quả chạy thực tế có thể khác.

Lý do thử bằng một chủ đề ngắn là nó làm rõ dữ liệu đi qua các bước nào. Nếu chỉ thấy tiêu đề mà không thấy truyện, kiểm tra thiết lập trả kết quả hoặc cách Supervisor truyền đầu ra; nếu số tiêu đề sai, siết prompt và kiểm tra đầu ra worker.

## 8. Thực hành
Tạo một bản flow với chủ đề “mèo tìm lại chiếc chuông”. Giữ cấu trúc Supervisor → Storyteller → TitleGenerator. Thực hiện checklist:

- [ ] Đặt tên các node theo nhiệm vụ.
- [ ] Viết prompt truyện nêu rõ đối tượng, độ dài và sắc thái hài hước.
- [ ] Viết prompt tiêu đề yêu cầu dựa vào truyện và tạo 10 lựa chọn.
- [ ] Lưu khóa trong Credentials, không đưa khóa vào prompt.
- [ ] Chạy thử và kiểm tra truyện, số lượng tiêu đề, mức độ liên quan.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý có Supervisor điều phối Storyteller trước, rồi gửi toàn bộ truyện sang TitleGenerator. Prompt Storyteller có thể yêu cầu truyện hài hước cho trẻ 8–12 tuổi, dài 300–500 từ, dựa trên chủ đề mèo tìm lại chiếc chuông. Prompt TitleGenerator yêu cầu 10 tiêu đề ngắn, hấp dẫn, mỗi tiêu đề phản ánh một chi tiết hoặc tình huống trong truyện. Sau khi chạy, đọc lại để xác nhận truyện phù hợp trẻ em và tiêu đề thực sự gắn với nội dung; nếu không, sửa prompt hoặc đường truyền dữ liệu rồi chạy lại.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Supervisor với worker viết nội dung** — Supervisor sắp xếp và chuyển việc; Storyteller mới chịu trách nhiệm viết truyện.
- **Nhầm nối node là đủ để có luồng đúng** — cần cấu hình model và prompt, đồng thời kiểm tra kết quả truyền giữa các bước.
- **Nhầm nhiều worker với function calling** — worker có thể chỉ là các vai trò LLM; function calling hướng tới việc mô hình yêu cầu công cụ thực hiện thao tác.
- **Nhầm temperature cao bảo đảm chất lượng** — nó có thể tăng độ đa dạng nhưng không bảo đảm nội dung chính xác hay phù hợp.

## 10. Giải thích bằng lời của bạn
Hãy tự viết ngắn gọn vào ghi chú cá nhân:

1. Supervisor nhận đầu vào và điều phối hai worker theo trình tự nào?
2. Vì sao nên tách viết truyện khỏi tạo tiêu đề?
3. Prompt của mỗi worker cần nêu những thông tin gì?
4. Credentials bảo vệ khóa API như thế nào trong quy trình thiết lập?

## 11. Câu hỏi ôn tập

### Câu 1
Trong flow tạo truyện và tiêu đề, nhiệm vụ chính của Supervisor là gì?

A. Viết toàn bộ câu chuyện thay Storyteller  
B. Điều phối công việc và chuyển kết quả giữa các worker  
C. Cất khóa API trong prompt của người dùng  
D. Tự động xác minh mọi tiêu đề là chính xác  

**Đáp án:** B. **Giải thích:** Supervisor điều phối và luân chuyển dữ liệu; A là nhiệm vụ Storyteller, C không an toàn, D không được đảm bảo bởi cấu hình.

### Câu 2
Worker nào chịu trách nhiệm tạo 10 tiêu đề từ câu chuyện đã viết?

A. Supervisor  
B. OpenAI Credentials  
C. TitleGenerator  
D. Storyteller  

**Đáp án:** C. **Giải thích:** TitleGenerator nhận câu chuyện để tạo tiêu đề; Supervisor điều phối, Storyteller viết truyện, Credentials lưu thông tin xác thực.

### Câu 3
Prompt nào mô tả đúng nhiệm vụ của Storyteller trong flow?

A. Viết truyện hài hước về đầu vào, dài 300–500 từ, phù hợp trẻ 8–12 tuổi  
B. Tạo 10 tiêu đề chỉ dựa vào chủ đề, không cần đọc truyện  
C. Tìm dữ liệu trên web rồi gửi email cho phụ huynh  
D. Tính độ dài truyện bằng Python trước khi tạo tiêu đề  

**Đáp án:** A. **Giải thích:** Prompt Storyteller nêu chủ đề, sắc thái, độ dài và độ tuổi; B thuộc bước tiêu đề nhưng bỏ qua truyện, C và D không thuộc flow này.

### Câu 4
Một người học muốn thêm công cụ calculator để mô hình yêu cầu tính phép toán có cấu trúc. Khái niệm nào liên quan trực tiếp nhất? (chọn nhiều)

A. Credentials  
B. Function calling  
C. Temperature  
D. Công cụ được kết nối với agent  

**Đáp án:** B, D. **Giải thích:** Function calling cho phép mô hình yêu cầu công cụ; calculator là công cụ được nối vào agent. Credentials xác thực kết nối, còn temperature điều chỉnh mức biến thiên khi sinh.

### Câu 5
Đúng hay sai: Flow gồm nhiều LLM chuyên biệt đã mặc nhiên dùng function calling.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có thể chỉ nối các vai trò LLM để sinh và chuyển nội dung; function calling là cơ chế yêu cầu công cụ thực hiện thao tác.

### Câu 6
Điều nào nên làm khi cấu hình khóa API cho Agent Flow?

A. Ghi khóa vào prompt Supervisor để dễ nhớ  
B. Đưa khóa vào câu chat kiểm thử để xác nhận kết nối  
C. Lưu khóa trong mục Credentials và tham chiếu credential phù hợp  
D. Đặt khóa làm tên của worker tiêu đề  

**Đáp án:** C. **Giải thích:** Credentials là nơi lưu thông tin xác thực; đưa khóa vào prompt hay câu chat làm lộ bí mật, còn tên worker không phải nơi cấu hình khóa.

### Câu 7
Vì sao cần kiểm tra đầu ra Storyteller trước khi kết luận TitleGenerator hoạt động kém?

**Đáp án:** Nếu truyện chưa được tạo đúng hoặc không được chuyển tiếp đầy đủ, TitleGenerator không có ngữ cảnh tốt để đặt tiêu đề. Kiểm tra từng bước giúp xác định lỗi nằm ở prompt, đầu ra hay đường truyền dữ liệu.

## 12. Tóm tắt kiến thức
- Supervisor điều phối, còn mỗi Worker đảm nhận một nhiệm vụ hẹp.
- Flow mẫu nhận chủ đề, viết truyện rồi tạo 10 tiêu đề dựa trên truyện.
- Prompt cần nói rõ vai trò, đầu vào, ràng buộc và đầu ra mong muốn.
- Nhiều LLM không tự động đồng nghĩa với function calling.
- Credentials lưu khóa API; model và giao diện Flowise có thể khác theo phiên bản.
- Cần kiểm tra kết quả từng bước và chỉnh prompt hoặc luồng khi đầu ra lệch yêu cầu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- Mô hình Supervisor – Worker.
- Prompt engineering.
- Function calling.
- Credentials và temperature trong ứng dụng LLM.

## 14. Bài học tiếp theo
Tiếp tục với [Agent chiến lược mạng xã hội và prompt engineering](./02-agent-chien-luoc-mang-xa-hoi-va-prompt-engineering.md) để vận dụng cách chia vai trò và nâng chất lượng chỉ dẫn cho một quy trình nội dung gần thực tế hơn.
