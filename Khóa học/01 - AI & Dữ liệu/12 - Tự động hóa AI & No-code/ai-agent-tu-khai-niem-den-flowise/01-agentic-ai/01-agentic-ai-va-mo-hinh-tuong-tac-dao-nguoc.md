---
id: "agent-fw--01"
title: "Agentic AI và mô hình tương tác đảo ngược"
description: "Giải thích được cách Agentic AI chủ động phối hợp với con người để tiến tới mục tiêu và biết thiết kế một cuộc hỏi đáp có định hướng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "agentic-ai", "tuong-tac"]
objectives:
  - "Giải thích các đặc điểm cốt lõi của Agentic AI bằng ví dụ cụ thể."
  - "So sánh tương tác hỏi đáp một lượt với tương tác hướng tới mục tiêu qua nhiều bước."
  - "Mô tả mô hình tương tác đảo ngược và vai trò của câu hỏi tiếp nối."
  - "Vận dụng mô hình này để lập một chuỗi hỏi đáp có điều kiện và điểm kiểm tra."
prerequisites:
  - "Khuyến nghị biết dùng máy tính thành thạo, biết sơ về Python và khái niệm API"
assessment: true
---

# Agentic AI và mô hình tương tác đảo ngược

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt AI trả lời một lần với Agentic AI biết phối hợp nhiều bước để đạt mục tiêu. Bạn sẽ học cách AI chủ động hỏi, cập nhật quyết định theo phản hồi và giữ con người tham gia ở những điểm quan trọng.

## 1. Tổng quan

Nhiều công cụ AI bắt đầu bằng một câu hỏi và kết thúc bằng một câu trả lời. Nhưng các việc thật thường cần nhiều quyết định: làm rõ yêu cầu, chọn bước tiếp theo, xem kết quả rồi điều chỉnh. **Agentic AI** (AI có tính tác nhân) mô tả cách hệ thống hướng hành động về một mục tiêu thay vì chỉ tạo một phản hồi riêng lẻ. Mô hình tương tác đảo ngược là một cách tổ chức cuộc trao đổi trong đó AI chủ động đặt câu hỏi và dẫn dắt các bước tiếp theo. Đây là bài mở đầu cho khóa học; các bài kế tiếp sẽ đi sâu vào vòng lặp agent, prompt và bộ nhớ trước khi chuyển sang công cụ và Flowise.

## 2. Mục tiêu học tập

- [ ] Giải thích các đặc điểm cốt lõi của Agentic AI bằng ví dụ cụ thể.
- [ ] So sánh tương tác hỏi đáp một lượt với tương tác hướng tới mục tiêu qua nhiều bước.
- [ ] Mô tả mô hình tương tác đảo ngược và vai trò của câu hỏi tiếp nối.
- [ ] Vận dụng mô hình này để lập một chuỗi hỏi đáp có điều kiện và điểm kiểm tra.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Bạn nên biết sử dụng máy tính thành thạo, biết sơ về Python và hiểu khái niệm API, nhưng phần này giải thích đủ để học độc lập. Một API là cách một chương trình yêu cầu chương trình khác cung cấp dữ liệu hoặc thực hiện chức năng.

Hai ý cần nhớ: mục tiêu là kết quả cần đạt, còn phản hồi là thông tin mới giúp chọn bước kế tiếp. Agent có thể tương tác với con người hoặc hệ thống khác; việc có nhiều lượt trao đổi tự nó chưa chứng minh hệ thống đang hành động tốt.

## 4. Thử đoán trước

1. Nếu người dùng nói “thịt bị cháy” khi đang nấu, trợ lý nên tiếp tục theo công thức cũ hay cập nhật kế hoạch? Vì sao?
2. Khi chọn nhà hàng, thông tin nào nên hỏi trước khi đưa ra gợi ý?
3. AI có “ý chí riêng” giống con người không?

## 5. Kiến thức cốt lõi

### 5.1. Agentic AI hướng hành động tới mục tiêu

Agentic AI là cách gọi một hệ thống AI có khả năng lập hướng hành động, chọn bước tiếp theo và điều chỉnh khi bối cảnh thay đổi. Có thể hình dung hệ thống như một trợ lý có nhiệm vụ: nó nhận mục tiêu, suy xét thông tin hiện có, thực hiện hoặc đề xuất một hành động, rồi dùng kết quả để tiếp tục.

Cụm “giống như có ý chí riêng” chỉ là phép ví von cho sự chủ động trong hành vi. Mô hình không có ý thức hay mong muốn cá nhân như con người. Nó tạo quyết định dựa trên đầu vào, hướng dẫn, khả năng của mô hình và các công cụ được cấp.

Các khả năng thường được nhắc tới gồm giải quyết vấn đề, tự chọn bước xử lý, phản ứng linh hoạt với tình huống thay đổi và cộng tác với con người hoặc hệ thống khác. Người dùng ChatGPT có thể đã gặp kiểu tương tác nhiều lượt này mà chưa gọi tên là Agentic AI.

### 5.2. Khác với trả lời một lần

AI thông thường theo kiểu hỏi đáp đơn giản thường nhận câu hỏi rồi tạo một phản hồi. Agentic AI có thể duy trì hướng tới mục tiêu qua một chuỗi hành động: hỏi thêm, đề xuất, nhận phản hồi và điều chỉnh. Ví dụ nấu ăn: người dùng nêu món muốn nấu, AI hướng dẫn từng bước; nếu người dùng nói nguyên liệu đã hết hoặc món đang gặp sự cố, AI sửa hướng dẫn.

| Khía cạnh | Hỏi đáp một lượt | Tương tác hướng mục tiêu |
|---|---|---|
| Điểm bắt đầu | Một câu hỏi cụ thể | Một mục tiêu có thể còn thiếu thông tin |
| Vai trò AI | Trả lời yêu cầu hiện tại | Chọn hoặc đề xuất bước tiếp theo |
| Phản hồi mới | Có thể không được xử lý tiếp | Có thể làm thay đổi kế hoạch |
| Kết thúc | Sau câu trả lời | Khi đạt mục tiêu, cần người xác nhận hoặc không thể tiến thêm |

Một chatbot nhiều lượt không đương nhiên là agent tốt. Nếu nó hỏi lan man, quên ràng buộc hoặc không biết khi nào cần dừng, số lượt tăng nhưng kết quả không tốt hơn.

### 5.3. Mô hình tương tác đảo ngược

**Flipped interaction pattern** (mô hình tương tác đảo ngược) đảo vai trò khởi xướng trong cuộc hội thoại. Thay vì chỉ có người dùng hỏi rồi AI trả lời, AI chủ động hỏi người dùng, đề nghị hành động hoặc bước cần làm; người dùng phản hồi; AI dùng thông tin đó để chọn bước tiếp theo.

Ví dụ lời yêu cầu: “Hãy hỏi tôi từng câu một để bạn có đủ thông tin gợi ý nhà hàng phù hợp ở Nashville tối nay. Bắt đầu hỏi đi.” AI có thể hỏi loại ẩm thực, sau đó hỏi yêu cầu ăn kiêng. Người dùng trả lời “Tex-Mex” và “Không có yêu cầu ăn kiêng”. AI tiếp tục làm rõ những yếu tố có liên quan, chẳng hạn khu vực, khoảng cách hoặc điều kiện thời tiết nếu chúng ảnh hưởng đến lựa chọn, rồi đưa ra gợi ý và điều chỉnh khi có thông tin mới.

Sơ đồ dưới đây cho thấy luồng trao đổi. Đây là mô hình khái quát, không phải mọi hệ thống đều có cùng các bước.

```mermaid
flowchart LR
    A["Mục tiêu"] --> B["AI hỏi thông tin"]
    B --> C["Người dùng phản hồi"]
    C --> D["AI chọn bước tiếp"]
    D --> E["Gợi ý hoặc hành động"]
    E --> F["Phản hồi mới"]
    F --> D
```

Điểm đảo ngược không có nghĩa AI luôn ra lệnh. AI có thể hỏi một câu ngắn, đề nghị người dùng kiểm tra điều gì đó hoặc xin xác nhận trước khi thực hiện hành động có tác động. Người dùng vẫn cung cấp thông tin và có thể sửa mục tiêu.

### 5.4. Điều gì làm cho tương tác hữu ích?

Một câu hỏi tiếp nối tốt phải giúp quyết định bước tiếp theo. Nếu đang chọn nhà hàng, loại ẩm thực có thể phân biệt rõ các lựa chọn; hỏi màu áo người dùng đang mặc thường không liên quan. Hệ thống cần đọc bối cảnh, chọn câu hỏi phù hợp và cập nhật quyết định dựa trên câu trả lời thay vì lặp lại kịch bản máy móc.

Thích nghi cũng có giới hạn. AI có thể hiểu sai phản hồi, thiếu dữ liệu cập nhật hoặc đề xuất hành động không phù hợp. Vì vậy, với thông tin quan trọng hay hành động có hậu quả, nên để con người kiểm tra và quyết định. Trong các bài tiếp theo, vòng lặp agent sẽ giúp mô tả rõ hơn cách nhận quan sát, chọn hành động và xem kết quả.

## 6. Giải thích chi tiết

Hãy phân biệt ba việc: mục tiêu, hành động và phản hồi. “Tìm nhà hàng phù hợp” là mục tiêu. “Hỏi về khẩu vị” là hành động. “Tôi thích Tex-Mex” là phản hồi làm thay đổi tập lựa chọn. AI cần suy ra câu hỏi tiếp theo từ những gì đã biết và điều còn thiếu. Nếu người dùng sau đó nói rằng muốn đi bộ được từ khách sạn, tiêu chí khoảng cách trở nên cụ thể hơn và có thể đổi đề xuất.

Trong ví dụ nấu món Fusion, yêu cầu gồm sự kết hợp hương vị Ethiopia và Uzbekistan, giới hạn dưới 1000 calo và phù hợp chế độ Keto. AI có thể đưa kế hoạch chuẩn bị theo ràng buộc đã nêu. Nếu người dùng báo thịt bị cháy, hệ thống cần xử lý tình trạng hiện tại, không chỉ nhắc lại bước nấu cũ. Nếu hết rau và chỉ còn sầu riêng, nó cần xem xét việc thay thế có còn phù hợp với món ăn và chế độ yêu cầu hay không; nếu không đủ cơ sở, nên giải thích giới hạn hoặc hỏi thêm thay vì khẳng định thay thế chắc chắn phù hợp.

> [!TIP] Hỏi có mục đích
> Mỗi câu hỏi nên loại bỏ một bất định ảnh hưởng đến quyết định. Có thể tự hỏi: “Nếu câu trả lời là A thay vì B, kế hoạch có thay đổi không?” Nếu không, câu hỏi có thể chưa cần thiết.

> [!WARNING] Kiểm tra ràng buộc
> AI có thể đưa ra kế hoạch nghe hợp lý nhưng bỏ sót điều kiện như giới hạn calo, chế độ ăn hoặc địa điểm. Hãy nhắc lại các ràng buộc quan trọng trước khi chấp nhận gợi ý.

Tương tác chủ động có lợi khi yêu cầu ban đầu chưa đủ rõ, có nhiều lựa chọn hoặc kết quả phụ thuộc vào phản hồi trong quá trình làm. Nó kém cần thiết với việc đơn giản, chẳng hạn yêu cầu định nghĩa một thuật ngữ. Câu hỏi quá nhiều làm người dùng mệt; câu hỏi quá ít khiến AI phải đoán. Hệ thống nên ưu tiên thông tin có ảnh hưởng lớn, tóm tắt hiểu biết hiện tại khi cần, rồi hỏi tiếp hoặc đề xuất có điều kiện.

> [!NOTE] Chủ động có giới hạn
> “Tự ra quyết định” ở đây là chọn bước xử lý trong phạm vi nhiệm vụ và quyền được cấp. Nó không trao cho AI ý thức, quyền tự ý làm mọi việc hay bảo đảm câu trả lời đúng.

## 7. Ví dụ minh họa

Giả sử Linh nhờ trợ lý gợi ý bữa tối phù hợp ở Nashville tối nay. Linh muốn ăn Tex-Mex nhưng chưa nêu khu vực hoặc yêu cầu ăn kiêng.

1. **Xác định mục tiêu:** tìm một vài lựa chọn phù hợp cho tối nay, không phải viết bài chung về ẩm thực.
2. **Hỏi thông tin có ích:** trợ lý hỏi loại món; Linh trả lời Tex-Mex. Câu trả lời thu hẹp nhóm lựa chọn.
3. **Kiểm tra ràng buộc:** trợ lý hỏi có yêu cầu ăn kiêng không; Linh trả lời không. Trợ lý không cần tiếp tục hỏi về chế độ ăn nếu không có lý do mới.
4. **Làm rõ phạm vi:** trợ lý hỏi khu vực hoặc khoảng cách Linh sẵn sàng đi. Đây là thông tin có thể đổi thứ tự gợi ý.
5. **Đưa ra kết quả có điều kiện:** trợ lý nêu lựa chọn phù hợp với thông tin hiện có và nói rõ tiêu chí đã dùng. Nếu Linh bổ sung rằng trời mưa hoặc muốn ở gần, trợ lý điều chỉnh.

Lý do của chuỗi này là mỗi câu hỏi bổ sung đều phục vụ mục tiêu và có thể ảnh hưởng đến gợi ý. AI chưa cần giả vờ biết thời tiết hay khoảng cách nếu chưa có dữ liệu phù hợp; nó có thể hỏi Linh hoặc xác minh bằng công cụ khi được cấp quyền. Người dùng có thể dừng, sửa tiêu chí hoặc không chấp nhận đề xuất.

## 8. Thực hành

**Đề bài:** Thiết kế cuộc hội thoại để một trợ lý giúp chọn món ăn cho buổi tối. Người dùng ban đầu chỉ nói “Giúp tôi chọn món”. Viết mục tiêu, ba câu hỏi theo thứ tự, một phản hồi bất ngờ và cách trợ lý điều chỉnh. Không cần chọn nhà hàng thật hay khẳng định thông tin dinh dưỡng.

- [ ] Nêu rõ kết quả cần đạt.
- [ ] Chọn câu hỏi có thể làm thay đổi đề xuất.
- [ ] Dùng câu trả lời trước để quyết định câu hỏi sau.
- [ ] Khi gặp phản hồi bất ngờ, kiểm tra lại ràng buộc thay vì bám cứng kế hoạch.
- [ ] Nêu điểm người dùng có thể xác nhận hoặc sửa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ: mục tiêu là đề xuất một món phù hợp cho bữa tối. Trợ lý hỏi người dùng muốn món chay hay có thịt; tiếp theo hỏi có nguyên liệu nào cần dùng hoặc cần tránh; rồi hỏi người dùng muốn nấu nhanh hay sẵn sàng chuẩn bị lâu hơn. Nếu người dùng nói nguyên liệu chính vừa hết, trợ lý cập nhật lựa chọn dựa trên nguyên liệu còn lại và hỏi xác nhận trước khi chốt. Cách này làm rõ ràng buộc theo thứ tự, đồng thời để người dùng kiểm tra kết quả.

</details>

## 9. Những lỗi thường gặp

- **Nhầm AI chủ động với AI có ý thức** — tính chủ động là hành vi chọn bước xử lý theo mục tiêu; không chứng minh hệ thống có cảm xúc hay ý chí như người.
- **Nhầm nhiều lượt với thích nghi** — hội thoại dài vẫn có thể lặp khuôn; thích nghi nghĩa là phản hồi mới làm thay đổi bước tiếp theo khi cần.
- **Nhầm câu hỏi nhiều là tốt** — chỉ hỏi điều có thể cải thiện quyết định, nếu không người dùng phải cung cấp thông tin không cần thiết.
- **Nhầm gợi ý với hành động đã hoàn tất** — AI có thể đề xuất việc làm nhưng vẫn cần người kiểm tra, nhất là khi thiếu dữ liệu hoặc có hậu quả.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Agentic AI khác cách hỏi đáp một lượt ở điểm nào?
2. Vì sao mô hình tương tác đảo ngược có thể hữu ích khi yêu cầu còn thiếu thông tin?
3. Một câu hỏi tiếp nối tốt cần có đặc điểm gì?
4. Trong ví dụ nấu ăn hoặc chọn nhà hàng, con người cần kiểm tra điều gì trước khi làm theo gợi ý?

## 11. Câu hỏi ôn tập

### Câu 1

Điểm nào mô tả đúng nhất Agentic AI?

A. Hệ thống hướng hành động tới mục tiêu và có thể điều chỉnh theo phản hồi.  
B. Hệ thống chỉ trả lời bằng văn bản đã được viết sẵn từ trước.  
C. Hệ thống luôn có ý thức và mong muốn cá nhân như con người.  
D. Hệ thống chỉ hoạt động khi người dùng nhập mã Python.  

**Đáp án:** A. **Giải thích:** Agentic AI được mô tả qua khả năng chọn bước và thích nghi để tiến tới mục tiêu; các lựa chọn còn lại gán giới hạn hoặc thuộc tính không đúng.

### Câu 2

Mô hình tương tác đảo ngược thay đổi điều gì trong cuộc hội thoại?

A. Người dùng không còn được quyền sửa yêu cầu ban đầu.  
B. AI có thể chủ động hỏi hoặc đề nghị bước tiếp theo dựa trên mục tiêu.  
C. AI phải kết thúc sau câu trả lời đầu tiên.  
D. Mọi quyết định đều chuyển thành hành động tự động không cần kiểm tra.  

**Đáp án:** B. **Giải thích:** AI chủ động điều phối một phần cuộc trao đổi nhưng người dùng vẫn phản hồi, sửa yêu cầu và xác nhận khi cần.

### Câu 3

Vì sao trợ lý chọn nhà hàng nên hỏi về khu vực hoặc khoảng cách?

A. Vì câu hỏi đó làm cuộc hội thoại nghe thân thiện hơn dù không liên quan.  
B. Vì câu trả lời có thể ảnh hưởng lựa chọn phù hợp với người dùng.  
C. Vì trợ lý cần hỏi đủ một số câu cố định trước khi gợi ý.  
D. Vì người dùng không thể tự nêu tiêu chí nếu AI không hỏi.  

**Đáp án:** B. **Giải thích:** Vị trí và khoảng cách có thể làm thay đổi thứ tự hoặc tính phù hợp của gợi ý; các lý do khác không gắn với mục tiêu.

### Câu 4

Phát biểu nào đúng về khả năng thích nghi của agent?

A. Agent luôn phải giữ nguyên kế hoạch ban đầu để nhất quán.  
B. Agent cần thay đổi mọi đề xuất mỗi khi nhận bất kỳ phản hồi nào.  
C. Agent có thể cập nhật kế hoạch khi thông tin mới ảnh hưởng đến mục tiêu.  
D. Agent chỉ thích nghi được nếu có quyền tự thực hiện mọi hành động.  

**Đáp án:** C. **Giải thích:** Phản hồi liên quan có thể làm đổi bước tiếp theo; thay đổi máy móc hoặc giữ nguyên bất kể tình huống đều không phù hợp.

### Câu 5

(chọn nhiều) Những khả năng nào có thể thuộc về Agentic AI?

A. Giải quyết vấn đề bằng các bước hướng tới mục tiêu.  
B. Thích nghi khi người dùng báo tình huống thay đổi.  
C. Cộng tác với con người hoặc hệ thống khác.  
D. Bảo đảm mọi đề xuất đều chính xác mà không cần kiểm tra.  

**Đáp án:** A, B, C. **Giải thích:** Ba khả năng đầu là đặc điểm được nêu; agent không bảo đảm mọi đề xuất đúng.

### Câu 6

Đúng hay sai: Nếu AI chủ động đặt câu hỏi, điều đó chứng minh AI có ý thức và ý chí riêng như con người.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chủ động đặt câu hỏi là một kiểu hành vi được thiết kế dựa trên mục tiêu và đầu vào, không chứng minh AI có ý thức.

### Câu 7

Giả sử người dùng đang nấu món ăn và báo rằng thịt đã bị cháy. Trợ lý nên làm gì để thể hiện cách tương tác hướng mục tiêu?

**Đáp án:** Trợ lý nên xử lý thông tin mới, hỏi thêm nếu cần để hiểu tình trạng món ăn, rồi đề xuất bước tiếp theo phù hợp thay vì lặp lại hướng dẫn cũ. Người dùng cần kiểm tra đề xuất trước khi làm theo.

## 12. Tóm tắt kiến thức

- Agentic AI hướng hành động về mục tiêu, có thể giải quyết vấn đề, chọn bước tiếp theo và thích nghi.
- “Ý chí riêng” là phép ví von, không có nghĩa AI có ý thức như con người.
- Mô hình tương tác đảo ngược cho phép AI chủ động hỏi hoặc đề nghị hành động, rồi cập nhật theo phản hồi.
- Câu hỏi tiếp nối cần liên quan đến quyết định; hỏi quá nhiều gây mệt, hỏi quá ít dễ dẫn tới đoán mò.
- Con người vẫn giữ vai trò sửa mục tiêu, cung cấp bối cảnh và kiểm tra đề xuất.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: AI Agent từ khái niệm đến Flowise (không cần lập trình nặng).
- Khái niệm nên tự đọc thêm: tác nhân trong trí tuệ nhân tạo; hệ thống tương tác người-máy; vòng lặp phản hồi.

## 14. Bài học tiếp theo

Tiếp tục với [Vòng lặp agent](./02-vong-lap-agent.md) để tìm hiểu cách agent quan sát kết quả, chọn hành động và lặp lại cho đến khi đạt mục tiêu hoặc cần dừng.
