---
id: "agent-fw--03"
title: "Lập trình prompt và quản lý bộ nhớ cho agent"
description: "Giải thích cách gửi prompt bằng chương trình và chọn thông tin cần giữ để agent tiếp tục nhiệm vụ qua nhiều vòng gọi mô hình."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "prompt-engineering", "memory-management"]
objectives:
  - "Giải thích cách gửi prompt tự động đến mô hình ngôn ngữ lớn qua danh sách messages."
  - "Phân biệt vai trò system, user và assistant trong một cuộc hội thoại."
  - "Mô tả cách lưu và đưa ngữ cảnh cần thiết vào các vòng gọi tiếp theo của agent."
  - "Vận dụng nguyên tắc chọn lọc bộ nhớ để tránh mất ngữ cảnh hoặc làm prompt quá dài."
prerequisites:
  - "Vòng lặp agent"
assessment: true
---

# Lập trình prompt và quản lý bộ nhớ cho agent

> [!SUMMARY] Tóm tắt nhanh
> Agent có thể gửi prompt đến mô hình tự động bằng một cấu trúc messages, rồi đưa thông tin cần thiết từ các bước trước vào lần gọi tiếp theo. Quản lý tốt nội dung được giữ lại giúp agent tiếp tục công việc đúng mạch mà không phải gửi toàn bộ lịch sử mãi mãi.

## 1. Tổng quan

Ở [Vòng lặp agent](./02-vong-lap-agent.md), ta đã thấy agent lặp lại việc nhận chỉ dẫn, gọi mô hình, thực hiện hành động và xem kết quả. Để vòng lặp ấy chạy được, phần mềm cần gửi prompt theo cấu trúc mà mô hình hiểu, thay vì chờ con người nhập từng lượt. Mỗi lần gọi mô hình chỉ có thể dựa vào thông tin được gửi trong lần gọi đó; vì vậy agent còn cần cách giữ lại kết quả và ngữ cảnh phù hợp. Bài này tập trung vào hai năng lực nền tảng ấy: gửi prompt bằng chương trình và quản lý bộ nhớ cho các lượt tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích cách gửi prompt tự động đến mô hình ngôn ngữ lớn qua danh sách messages.
- [ ] Phân biệt vai trò system, user và assistant trong một cuộc hội thoại.
- [ ] Mô tả cách lưu và đưa ngữ cảnh cần thiết vào các vòng gọi tiếp theo của agent.
- [ ] Vận dụng nguyên tắc chọn lọc bộ nhớ để tránh mất ngữ cảnh hoặc làm prompt quá dài.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm ý chính của [Vòng lặp agent](./02-vong-lap-agent.md): agent gọi mô hình, nhận phản hồi, rồi có thể hành động và gọi tiếp. Hai khái niệm cần nhớ:

- **Prompt** (chỉ dẫn đầu vào) là nội dung được gửi để mô hình tạo phản hồi. Nó có thể gồm chỉ dẫn chung, yêu cầu cụ thể và ngữ cảnh.
- **Agent loop** (vòng lặp agent) là chuỗi các bước gọi mô hình và xử lý kết quả. Mỗi vòng gọi cần được cung cấp đủ thông tin để quyết định bước sau.

## 4. Thử đoán trước

1. Nếu một lần gọi mô hình nhận được kết quả API, lần gọi kế tiếp có tự biết kết quả đó không?
2. Vì sao một chương trình cần lưu phản hồi của assistant vào danh sách messages?
3. Nếu giữ mọi tin nhắn từ đầu đến cuối, vấn đề gì có thể xuất hiện?

## 5. Kiến thức cốt lõi

### 5.1. Gửi prompt bằng chương trình

**Programmatic prompting** (gửi prompt bằng chương trình) là việc ứng dụng tạo cấu trúc đầu vào và gửi nó đến mô hình tự động. Thay vì một người nhập câu hỏi trong giao diện chat, mã chương trình tạo danh sách tin nhắn, gọi một hàm của thư viện, rồi lấy phản hồi trả về. Đây là nền tảng để tự động hóa chuỗi prompt → response (phản hồi), một mắt xích của agent loop: gửi prompt, nhận phản hồi, rồi xử lý hoặc hành động.

Trong ví dụ dưới đây, LiteLLM cung cấp hàm `completion` để gửi danh sách `messages`. Mỗi phần tử là một từ điển có `role` (vai trò) và `content` (nội dung). Tên model trong ví dụ là `openai/gpt-4o`; tên này xác định provider (nhà cung cấp) và model được yêu cầu.

```python
from litellm import completion
from typing import Dict, List

def generate_response(messages: List[Dict]) -> str:
    """Gọi LLM và trả về nội dung phản hồi."""
    response = completion(
        model="openai/gpt-4o",
        messages=messages,
        max_tokens=1024,
    )
    return response.choices[0].message.content

messages = [
    {"role": "system", "content": "Bạn là kỹ sư phần mềm chuyên về functional programming."},
    {"role": "user", "content": "Viết hàm hoán đổi key và value trong dict."},
]
response = generate_response(messages)
print(response)
```

`completion` thực hiện lời gọi; `messages` chứa hội thoại; `choices[0].message.content` là nội dung văn bản của lựa chọn phản hồi đầu tiên. Tham số `max_tokens=1024` đặt giới hạn token đầu ra trong ví dụ, không phải cam kết rằng phản hồi sẽ dài đúng mức đó. Mã này minh họa cách gọi; model và tham số khả dụng có thể phụ thuộc phiên bản thư viện, provider và cấu hình.

### 5.2. Ba vai trò thường gặp

**ChatML** (định dạng trao đổi hội thoại theo vai trò) trong ví dụ được thể hiện bằng danh sách message có `role` và `content`. Các vai trò giúp mô hình hiểu ai đang nói:

| Vai trò | Ý nghĩa | Ví dụ sử dụng |
|---|---|---|
| `system` | Chỉ dẫn nền và nguyên tắc hoạt động | “Trả lời bằng tiếng Việt, nêu giả định khi thiếu dữ kiện.” |
| `user` | Yêu cầu hoặc dữ liệu do người dùng cung cấp | “Viết hàm hoán đổi key và value trong dict.” |
| `assistant` | Phản hồi trước đó của mô hình, có thể được đưa lại làm ngữ cảnh | Mã hàm mà mô hình vừa tạo |

Vai trò `assistant` là tùy chọn trong một lần gọi đơn giản, nhưng hữu ích khi muốn gửi lại phản hồi cũ trong hội thoại nhiều lượt. Tên “ChatML” không có nghĩa là mọi provider đều nhận một API hay cú pháp nội bộ giống hệt nhau; ứng dụng có thể dùng thư viện làm lớp trung gian.

### 5.3. System message định hướng hành vi

**System message** (tin nhắn hệ thống) chứa nguyên tắc chung mà ứng dụng muốn mô hình tuân theo. Trong ví dụ lập trình, nó giao vai trò kỹ sư phần mềm chuyên về functional programming. Vì vậy cùng một câu hỏi của người dùng có thể được xử lý theo định hướng đó.

System message thường được ưu tiên hơn chỉ dẫn thông thường của user trong cách ứng dụng tổ chức hội thoại. Tuy nhiên, đó không phải cơ chế bảo đảm tuyệt đối: mô hình có thể hiểu sai, chỉ dẫn có thể xung đột, và một số hệ thống còn có tầng chính sách riêng. Ví dụ CS dưới đây đặt chỉ dẫn rằng dù khách hỏi gì cũng luôn bảo họ tắt/mở lại máy tính hoặc modem. Khi user hỏi cách kết nối Internet trở lại, mô hình được định hướng lặp lại một bước khắc phục cố định. Đây là ví dụ về việc system ảnh hưởng hành vi; trong sản phẩm thật, lời khuyên hỗ trợ nên phù hợp tình huống thay vì buộc một giải pháp cho mọi yêu cầu.

### 5.4. Bộ nhớ là thông tin được đưa lại

**Memory management** (quản lý bộ nhớ) trong agent là quyết định thông tin nào được giữ và cung cấp lại giữa các lần gọi. Một LLM (mô hình ngôn ngữ lớn) không tự nhớ ngữ cảnh cũ chỉ vì trước đó đã được gọi. Nó dựa trên messages hoặc dữ liệu khác mà ứng dụng đưa vào lần hiện tại.

```mermaid
flowchart LR
    A["messages hiện tại"] --> B["Gọi mô hình"]
    B --> C["Phản hồi hoặc kết quả công cụ"]
    C --> D["Chọn thông tin cần giữ"]
    D --> A
```

Ví dụ, lần gọi đầu tạo hàm `swap_keys_values`. Nếu lần gọi thứ hai chỉ gửi yêu cầu “Hãy thêm docstring cho hàm” mà không đưa hàm cũ vào, mô hình không có căn cứ để biết chính xác hàm nào cần sửa. Ứng dụng có thể thêm phản hồi trước với `role="assistant"`, sau đó thêm yêu cầu mới với `role="user"`. Khi ấy mô hình nhận được ngữ cảnh liên tục.

### 5.5. Giữ đủ ngữ cảnh, không giữ mọi thứ

Trong tác vụ nhiều bước, bộ nhớ có thể bao gồm kết quả API, hành động đã thực hiện, dữ liệu người dùng đã xác nhận, hoặc phản hồi trước của assistant. Mục tiêu là để agent biết nó đã làm gì và kết quả ra sao, nhằm ra quyết định tiếp theo. Ứng dụng có thể giữ một số message, loại bỏ phần không còn cần thiết, hoặc “tẩy” bộ nhớ khi bắt đầu một nhiệm vụ mới.

| Cách xử lý | Lợi ích | Giới hạn |
|---|---|---|
| Gửi lại toàn bộ hội thoại | Giữ nhiều chi tiết và mạch trao đổi | Prompt dài hơn, có thể vượt giới hạn ngữ cảnh hoặc chứa thông tin thừa |
| Chỉ gửi thông tin liên quan | Gọn và tập trung vào bước hiện tại | Có thể bỏ sót chi tiết mà bước sau cần |
| Xóa ngữ cảnh cũ khi đổi nhiệm vụ | Giảm nhầm lẫn giữa hai nhiệm vụ | Cần lưu riêng dữ liệu nào phải tồn tại lâu hơn |

## 6. Giải thích chi tiết

### Vì sao mô hình không tự nhớ?

Mỗi lần gọi mô hình là một yêu cầu mới được tạo từ dữ liệu mà ứng dụng gửi. Nếu ứng dụng không đính kèm lịch sử hoặc bản tóm tắt, mô hình không có cách đáng tin cậy để biết câu trả lời trước đó. Điều này khác với một người đang ngồi trong cùng cuộc trò chuyện và nhìn thấy các lượt trước. “Bộ nhớ” của agent vì thế là thiết kế ở phía ứng dụng: lưu dữ liệu, chọn phần cần thiết, rồi đưa trở lại prompt.

### Vì sao assistant message hữu ích?

Giả sử lần đầu mô hình tạo hàm đổi key và value. Ứng dụng lưu phản hồi ấy thành message có vai trò `assistant`; khi người dùng yêu cầu thêm docstring, lịch sử cung cấp nội dung hàm làm điểm tham chiếu. Mô hình có thể chỉnh đúng đối tượng hơn thay vì tự đoán một hàm khác. Nếu phản hồi cũ sai, việc đưa nó lại cũng có thể khiến lỗi tiếp tục lan truyền, nên memory không thay thế kiểm tra chất lượng.

> [!TIP] Mẹo
> Trước mỗi lần gọi, hỏi: “Bước tiếp theo cần biết điều gì?” Giữ đúng phần trả lời câu hỏi đó, chẳng hạn kết quả API và trạng thái hành động, thay vì mặc định gửi mọi tin nhắn.

### Khi nào nên cắt bớt lịch sử?

Prompt quá dài làm tốn ngữ cảnh và khiến thông tin quan trọng bị chìm giữa nội dung không liên quan. Có thể loại bỏ lượt trao đổi đã hoàn tất, tóm tắt phần nền cần thiết, hoặc bắt đầu danh sách mới khi người dùng chuyển sang việc khác. Nếu kết quả API quyết định bước tiếp theo, cần giữ chính kết quả hoặc một bản tóm tắt chính xác của nó. Cắt gọn không đồng nghĩa với xóa dữ liệu cần thiết.

> [!WARNING] Cảnh báo
> Đừng đưa dữ liệu nhạy cảm vào bộ nhớ hội thoại nếu nhiệm vụ không cần nó. Cũng đừng xem lịch sử assistant là sự thật đã được xác minh: phản hồi có thể chứa lỗi, còn kết quả công cụ cần được diễn giải và kiểm tra.

### Vòng đời dữ liệu trong agent

**Data life cycle** (vòng đời dữ liệu) ở đây có thể hiểu là đường đi của thông tin: được tạo ra, lưu tạm, dùng trong bước kế tiếp, rồi giữ lại hoặc loại bỏ. Ví dụ, agent gọi API lấy trạng thái đơn hàng; ứng dụng nhận kết quả, chọn mã trạng thái và thời điểm cập nhật cần dùng; sau đó đưa hai dữ kiện ấy vào lần gọi tiếp theo. Agent không nhất thiết phải giữ toàn bộ nội dung phản hồi API nếu phần lớn không liên quan. Cách làm này giúp agent biết hành động đã làm và kết quả ra sao trong nhiệm vụ nhiều bước.

## 7. Ví dụ minh họa

Giả sử một agent hỗ trợ lập trình cần tạo hàm đổi key/value trong dictionary Python rồi bổ sung docstring ở lượt sau.

1. **Thiết lập định hướng.** Ứng dụng đặt system message: mô hình đang hỗ trợ lập trình và ưu tiên cách viết rõ ràng. Lý do: đây là nguyên tắc chung cho các yêu cầu trong phiên.
2. **Gửi yêu cầu đầu.** Ứng dụng thêm user message yêu cầu viết hàm. Hàm `generate_response` chuyển `messages` cho `completion`, chỉ định model và nhận văn bản từ `choices[0].message.content`.
3. **Lưu phản hồi.** Sau khi nhận mã, ứng dụng thêm message `assistant` với nội dung đúng bằng phản hồi. Lý do: đó là đối tượng cần chỉnh ở bước sau.
4. **Gửi yêu cầu tiếp theo.** Ứng dụng thêm user message “Hãy thêm docstring cho hàm.” rồi gọi lại mô hình với toàn bộ phần ngữ cảnh cần thiết. Mô hình thấy cả hàm trước và yêu cầu chỉnh sửa.
5. **Kiểm tra đầu ra.** Agent hoặc người dùng xem docstring có mô tả đúng hành vi của hàm không. Bộ nhớ duy trì mạch làm việc, nhưng không chứng minh mã chạy đúng.

Nếu ở bước bốn chỉ gửi câu yêu cầu mới, mô hình có thể hỏi lại hoặc đưa ra một hàm khác vì không được cung cấp hàm cũ. Nếu hội thoại đã dài qua nhiều nhiệm vụ, ứng dụng có thể giữ system message cùng phần mã và trao đổi liên quan, đồng thời bỏ những đoạn không còn cần thiết.

## 8. Thực hành

**Đề bài:** Thiết kế danh sách messages cho một agent lập trình. Lượt đầu người dùng yêu cầu viết hàm `swap_keys_values`; lượt tiếp theo yêu cầu thêm docstring. Chưa cần chạy mã. Hãy xác định vai trò của từng message và chọn dữ liệu cần giữ qua lượt hai.

- [ ] Viết một system message nêu định hướng lập trình ngắn gọn.
- [ ] Thêm yêu cầu viết hàm dưới vai trò `user`.
- [ ] Nêu điều gì cần lưu sau phản hồi đầu tiên.
- [ ] Thêm yêu cầu docstring dưới vai trò `user` và giải thích vì sao hàm cũ phải có trong ngữ cảnh.
- [ ] Chỉ ra một loại nội dung có thể loại bỏ nếu không còn liên quan.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đặt system message là “Bạn là trợ lý lập trình Python; giải thích ngắn gọn khi cần.” User message đầu yêu cầu viết hàm `swap_keys_values`. Sau khi nhận kết quả, lưu phản hồi thành message `assistant`, rồi thêm user message yêu cầu bổ sung docstring. Khi gọi lượt hai, giữ nội dung hàm cũ để mô hình biết phải sửa đoạn nào. Có thể loại bỏ trao đổi về một nhiệm vụ khác đã hoàn tất nếu nó không cung cấp dữ kiện cần thiết cho yêu cầu hiện tại.

</details>

## 9. Những lỗi thường gặp

- **Nhầm “LLM đã gọi trước đó” với “LLM sẽ nhớ”** — mô hình chỉ có ngữ cảnh trong yêu cầu hiện tại; ứng dụng phải đưa lại thông tin cần thiết.
- **Nhầm assistant message với kết quả đã xác minh** — đó là phản hồi trước của mô hình, có thể hữu ích làm ngữ cảnh nhưng vẫn có thể sai.
- **Nhầm system message với bảo đảm tuân thủ tuyệt đối** — system định hướng hành vi và thường được ưu tiên hơn chỉ dẫn user, nhưng không loại bỏ lỗi hiểu hoặc xung đột.
- **Nhầm quản lý bộ nhớ với lưu tất cả** — chọn lọc giúp prompt gọn; cần giữ dữ kiện liên quan và bỏ nội dung không còn hữu ích.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Programmatic prompting giúp biến cuộc trò chuyện với mô hình thành một bước tự động trong phần mềm như thế nào?
2. System, user và assistant khác nhau ra sao trong danh sách messages?
3. Vì sao mô hình không tự biết kết quả API hoặc phản hồi cũ nếu ứng dụng không gửi lại?
4. Bạn sẽ dựa vào tiêu chí nào để quyết định giữ hay loại bỏ một message khỏi bộ nhớ agent?

## 11. Câu hỏi ôn tập

### Câu 1

Trong ví dụ LiteLLM, thành phần nào chứa các tin nhắn được gửi đến mô hình?

A. `messages`, gồm các từ điển có `role` và `content`  
B. `choices[0].message.content`, phần văn bản nhận về sau lời gọi  
C. `max_tokens`, giới hạn số token đầu ra của phản hồi  
D. `generate_response`, hàm bọc lời gọi và trả về nội dung  

**Đáp án:** A. **Giải thích:** `messages` là danh sách đầu vào. `choices[0].message.content` là nội dung phản hồi; `max_tokens` là tham số giới hạn đầu ra; `generate_response` là hàm trong ví dụ.

### Câu 2

Trong một message, `role="user"` thường biểu thị điều gì?

A. Nguyên tắc hoạt động chung do ứng dụng đặt ra  
B. Yêu cầu hoặc dữ liệu do người dùng cung cấp  
C. Phản hồi cũ của mô hình được lưu để dùng lại  
D. Kết quả thô do một API bên ngoài trả về  

**Đáp án:** B. **Giải thích:** `user` biểu thị đầu vào của người dùng. Nguyên tắc chung thường nằm ở `system`, phản hồi mô hình ở `assistant`; kết quả API cần được ứng dụng đưa vào nội dung thích hợp.

### Câu 3

Một lần gọi mô hình vừa nhận kết quả API nhưng ứng dụng không lưu hoặc gửi lại kết quả ấy. Lần gọi tiếp theo sẽ ra sao?

A. Mô hình luôn khôi phục được kết quả từ lời gọi trước  
B. Mô hình tự truy vấn lại API dù không được cấu hình công cụ  
C. Mô hình chỉ có thể dựa vào thông tin được cung cấp ở lần gọi hiện tại  
D. System message tự bổ sung toàn bộ lịch sử còn thiếu  

**Đáp án:** C. **Giải thích:** Mô hình dựa trên dữ liệu hiện tại được gửi cho nó. Nó không tự khôi phục kết quả API hay lịch sử cũ nếu ứng dụng không cung cấp.

### Câu 4

(chọn nhiều) Cách nào giúp agent tiếp tục nhiệm vụ qua nhiều lần gọi mà vẫn quản lý được ngữ cảnh?

A. Lưu phản hồi cũ dưới vai trò `assistant` khi bước sau cần nội dung đó  
B. Giả định system message sẽ làm mô hình nhớ mọi cuộc gọi trước  
C. Giữ kết quả API cần cho quyết định tiếp theo trong dữ liệu gửi vào  
D. Luôn gửi lại mọi nội dung từ mọi nhiệm vụ, kể cả phần không liên quan  

**Đáp án:** A, C. **Giải thích:** Phản hồi assistant và kết quả API liên quan có thể được đưa lại để duy trì mạch nhiệm vụ. System không tự tạo bộ nhớ; gửi mọi thứ có thể làm prompt dài và lẫn thông tin thừa.

### Câu 5

Đúng hay sai: Chỉ cần thêm một message `assistant` vào danh sách thì phản hồi trước đó được xác minh là chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Message assistant chỉ lưu nội dung mô hình đã trả lời. Nó có thể duy trì ngữ cảnh, nhưng cần kiểm tra riêng độ đúng của phản hồi.

### Câu 6

Trong ví dụ chăm sóc khách hàng, system message yêu cầu luôn bảo khách tắt/mở lại máy tính hoặc modem. Ví dụ này minh họa điều gì?

A. Mọi sự cố Internet đều được giải quyết bằng một thao tác duy nhất  
B. System message định hướng phản hồi theo chỉ dẫn chung đã đặt  
C. User message có thể xóa mọi ngữ cảnh trước đó tự động  
D. Assistant message là nơi khai báo model và provider  

**Đáp án:** B. **Giải thích:** System message định hướng cách mô hình phản hồi, nên nó tạo ra chỉ dẫn cố định trong ví dụ. Điều đó không chứng minh thao tác ấy phù hợp cho mọi sự cố; các vai trò còn lại không có chức năng như mô tả ở phương án.

### Câu 7

Vì sao ứng dụng có thể loại bỏ một số message cũ khi lịch sử hội thoại dài?

**Đáp án:** Ứng dụng có thể bỏ nội dung đã hoàn tất hoặc không liên quan để prompt gọn hơn và giảm nguy cơ vượt giới hạn ngữ cảnh. Ứng dụng vẫn cần giữ những dữ kiện mà bước tiếp theo dựa vào, chẳng hạn kết quả API hoặc đoạn mã cần chỉnh.

## 12. Tóm tắt kiến thức

- Programmatic prompting tự động tạo và gửi messages đến LLM, rồi lấy nội dung phản hồi qua kết quả của lời gọi.
- `system` định hướng chung, `user` mang yêu cầu, còn `assistant` có thể lưu phản hồi trước làm ngữ cảnh.
- LLM không tự nhớ các lần gọi trước; ứng dụng phải cung cấp lịch sử hoặc dữ kiện cần thiết ở lần hiện tại.
- Bộ nhớ agent có thể giữ phản hồi, kết quả API và trạng thái hành động để hỗ trợ quyết định kế tiếp.
- Chọn lọc hoặc xóa ngữ cảnh giúp tránh prompt quá dài và nhầm lẫn giữa các nhiệm vụ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- LiteLLM `completion` và cấu trúc message theo vai trò.
- Prompt engineering.
- Quản lý ngữ cảnh và bộ nhớ hội thoại cho agent.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Agentic AI và bộ nhớ](./04-on-tap-agentic-ai-va-bo-nho.md) để củng cố cách agent vận hành qua vòng lặp, prompt và thông tin được giữ lại.
