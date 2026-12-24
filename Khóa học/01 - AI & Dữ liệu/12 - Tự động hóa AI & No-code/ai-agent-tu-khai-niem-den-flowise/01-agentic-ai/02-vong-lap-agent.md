---
id: "agent-fw--02"
title: "Vòng lặp agent"
description: "Giải thích và vận dụng sáu bước vòng lặp agent để biến yêu cầu ngôn ngữ tự nhiên thành hành động có kiểm tra."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "agent-loop", "automation"]
objectives:
  - "Giải thích vai trò của vòng lặp agent trong việc biến yêu cầu thành hành động."
  - "Liệt kê và mô tả đúng sáu bước của vòng lặp agent."
  - "So sánh cách agent giao tiếp với người và với hệ thống."
  - "Vận dụng vòng lặp để phân tích một nhiệm vụ cập nhật bảng tính."
prerequisites:
  - "Agentic AI và mô hình tương tác đảo ngược"
assessment: true
---

# Vòng lặp agent

> [!SUMMARY] Tóm tắt nhanh
> Vòng lặp agent giúp mô hình lập kế hoạch, gọi công cụ, đọc kết quả rồi điều chỉnh hành động cho đến khi đạt mục tiêu. Hiểu từng bước giúp bạn biết agent đang làm gì và kiểm tra được những chỗ có thể sai.

## 1. Tổng quan

Một cuộc hội thoại thông thường thường dừng sau khi mô hình trả lời. Khi cần thực hiện công việc qua bảng tính, API hay cơ sở dữ liệu, chỉ trả lời bằng chữ là chưa đủ. Agentic AI bổ sung khả năng quyết định và hành động theo mục tiêu, sau đó quan sát kết quả để chọn bước tiếp theo. Bài này nằm sau phần giới thiệu về tương tác đảo ngược và trước phần prompt cùng bộ nhớ; trọng tâm là nhịp vận hành bên trong agent.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của vòng lặp agent trong việc biến yêu cầu thành hành động.
- [ ] Liệt kê và mô tả đúng sáu bước của vòng lặp agent.
- [ ] So sánh cách agent giao tiếp với người và với hệ thống.
- [ ] Vận dụng vòng lặp để phân tích một nhiệm vụ cập nhật bảng tính.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Agentic AI và mô hình tương tác đảo ngược](./01-agentic-ai-va-mo-hinh-tuong-tac-dao-nguoc.md). Hai ý cần nhớ là: người dùng đưa mục tiêu, còn agent có thể chủ động chọn bước trung gian; và mô hình ngôn ngữ tạo ra phản hồi dựa trên prompt cùng ngữ cảnh được cung cấp. **LLM** (mô hình ngôn ngữ lớn) không tự nhìn thấy mọi hệ thống bên ngoài; agent cần công cụ được kết nối để truy vấn hoặc thao tác dữ liệu.

## 4. Thử đoán trước

1. Nếu agent yêu cầu thêm thông tin từ bảng tính, điều gì cần xảy ra trước khi nó quyết định ghi dòng mới?
2. Kết quả của một hành động có thể làm agent thay đổi kế hoạch ra sao?
3. Một câu trả lời nghe hợp lý có đảm bảo thao tác trong hệ thống đã thành công không?

## 5. Kiến thức cốt lõi

### 5.1. Agent loop là gì?

**Agent loop** (vòng lặp agent) là cấu trúc gồm các lượt suy xét và hành động. Agent nhận mục tiêu, chọn việc cần làm, gửi hành động đến công cụ, rồi dùng kết quả thu được để quyết định tiếp. Vì vậy, nó khác một lần hỏi đáp đơn giản: phản hồi không nhất thiết là điểm kết thúc.

Vòng lặp có thể tiếp diễn khi cần thêm dữ liệu hoặc cần sửa bước vừa làm. Nó dừng khi mục tiêu đã đạt, khi không còn bước hợp lệ, hoặc khi cần người dùng quyết định. “Tự động” không có nghĩa là agent được phép làm mọi thứ; quyền truy cập và điều kiện dừng vẫn phải được thiết kế.

### 5.2. Sáu bước trong một lượt làm việc

| Bước | Hành động | Câu hỏi kiểm tra |
|---|---|---|
| 1 | Tạo prompt, tức hướng dẫn và dữ liệu đầu vào cho LLM | Mục tiêu và thông tin cần thiết đã rõ chưa? |
| 2 | Gửi prompt đến mô hình ngôn ngữ | Mô hình nhận đúng ngữ cảnh cần dùng không? |
| 3 | Phân tích phản hồi (**parse response**, tức phân tích phản hồi) | Đây là câu trả lời, yêu cầu công cụ hay yêu cầu làm rõ? |
| 4 | Chuyển thành hành động cụ thể như gọi **API** (giao diện lập trình ứng dụng), truy vấn dữ liệu hoặc thao tác tệp | Công cụ có đúng quyền và đúng dữ liệu đích không? |
| 5 | Lấy kết quả và đánh giá phản hồi | Hành động thành công, thất bại hay trả về dữ liệu chưa đủ? |
| 6 | Cập nhật prompt dựa trên phản hồi rồi lặp lại | Bước tiếp theo nào giúp tiến gần mục tiêu? |

Sơ đồ sau cho thấy kết quả có thể quay lại làm đầu vào mới. Luồng không bắt buộc phải chạy đủ nhiều lượt nếu công việc đã hoàn tất sau một hành động.

```mermaid
flowchart TD
A["Tạo prompt"] --> B["Gửi đến mô hình"]
B --> C["Phân tích phản hồi"]
C --> D["Thực hiện hành động"]
D --> E["Nhận và đánh giá kết quả"]
E --> F["Cập nhật prompt"]
F --> B
E --> G["Hoàn tất hoặc hỏi người dùng"]
```

### 5.3. Agent nói chuyện với hai phía

Agent có thể là giao diện thông minh giữa con người và hệ thống. Với con người, nó tiếp nhận yêu cầu và trình bày kết quả bằng ngôn ngữ tự nhiên. Với hệ thống, nó phải dùng định dạng và giao thức mà công cụ hỗ trợ, chẳng hạn API hoặc SQL (ngôn ngữ truy vấn cơ sở dữ liệu). Người dùng có thể nói “thêm chi phí đi công tác”, nhưng hệ thống thường cần các trường cụ thể như ngày, nội dung, số tiền và vị trí dòng.

Hình ảnh “robot giao tiếp” trong phim như Star Wars gợi ra một giao diện biết đối thoại. Đây là phép ví von về cách tương tác, không phải mô tả chính xác về năng lực hay độ tin cậy của agent. Agent chỉ làm được việc mà mô hình, công cụ, dữ liệu và quyền hạn cho phép.

### 5.4. Từ phản hồi đến thích nghi

**Phản hồi** ở đây là kết quả agent nhận lại sau hành động, chẳng hạn danh sách dòng trong bảng hoặc thông báo lỗi. **Thích nghi** là dùng kết quả đó để cập nhật bước kế tiếp. Vòng lặp này nối ba nguyên tắc của Agentic AI: tương tác đảo ngược, phản hồi và thích nghi, cùng vòng lặp hành động. Mục tiêu là tiến tới kết quả thay vì chỉ tạo một câu trả lời có vẻ hoàn chỉnh.

## 6. Giải thích chi tiết

Ở bước đầu, prompt cần mô tả mục tiêu và dữ liệu sẵn có. Một yêu cầu mơ hồ có thể khiến agent chọn sai công cụ hoặc tự suy đoán thông tin. Ví dụ, “thêm chi phí đi công tác” chưa nêu ngày, số tiền hay bảng tính đích. Agent nên truy vấn dữ liệu liên quan hoặc hỏi lại, thay vì điền bừa.

Sau khi mô hình tạo phản hồi, bộ điều phối phải phân biệt nội dung để trả lời với chỉ thị hành động. Phân tích phản hồi chuyển đầu ra mô hình thành loại thao tác mà hệ thống nhận diện được. Nếu cấu trúc không hợp lệ, bước gọi công cụ cần dừng hoặc yêu cầu mô hình sửa; không nên coi mọi đoạn văn là lệnh an toàn để chạy.

Khi công cụ trả kết quả, agent cần đánh giá nó. Một yêu cầu API có thể thất bại, trả về dữ liệu rỗng hoặc thành công nhưng không đúng mục tiêu. Kết quả công cụ vì thế là bằng chứng để quyết định tiếp, chứ không phải bằng chứng tuyệt đối rằng mọi việc đã đúng. Với thao tác quan trọng, cần kiểm tra dữ liệu sau khi ghi và có thể yêu cầu người dùng duyệt trước khi xác nhận.

> [!TIP] Mẹo kiểm tra
> Sau mỗi hành động, hỏi: “Mình nhận lại kết quả gì, và kết quả đó chứng minh được điều gì?” Cách hỏi này giúp tách việc agent đã gửi lệnh khỏi việc hệ thống thật sự hoàn thành việc.

Agent loop là một mô hình khái niệm. Các sản phẩm có thể gộp, tách hoặc lặp lại các bước theo cách khác nhau. Một lần gọi công cụ cũng có thể tự thực hiện nhiều xử lý nội bộ. Khi dùng nền tảng như Flowise, tên nút và giao diện có thể đổi theo phiên bản; hãy đối chiếu cách luồng dữ liệu thực sự đi qua các thành phần.

> [!WARNING] Giới hạn quyền
> Công cụ có thể đọc hoặc sửa dữ liệu thật. Chỉ cấp quyền cần thiết cho nhiệm vụ, giới hạn phạm vi dữ liệu, và thêm bước xác nhận của con người cho thao tác khó hoàn tác. Vòng lặp lặp sai có thể khuếch đại lỗi ban đầu.

## 7. Ví dụ minh họa

Giả sử Linh yêu cầu agent “thêm chi phí đi công tác” vào bảng chi phí. Bảng có các cột ngày, nội dung và số tiền, nhưng yêu cầu ban đầu chưa nói số tiền. Ta lần theo sáu bước:

1. **Tạo prompt:** Agent ghi nhận mục tiêu là thêm một khoản chi, đồng thời nêu rằng cần xác định thông tin còn thiếu và tránh tạo dòng trùng.
2. **Gửi prompt:** Prompt cùng phần ngữ cảnh liên quan được đưa đến mô hình ngôn ngữ.
3. **Phân tích phản hồi:** Mô hình chọn truy vấn các dòng hiện có trước. Agent nhận diện đây là yêu cầu đọc dữ liệu, không phải lệnh ghi.
4. **Thực hiện hành động:** Công cụ bảng tính trả về các dòng liên quan. Người hoặc hệ thống thực hiện hành động được mô tả và gửi kết quả lại cho agent.
5. **Đánh giá:** Agent xem dữ liệu để kiểm tra xem khoản chi đã có chưa. Vì số tiền chưa được nêu, nó không thể tạo bản ghi đầy đủ một cách đáng tin cậy.
6. **Cập nhật prompt và lặp:** Agent hỏi Linh ngày và số tiền. Sau khi nhận câu trả lời, nó tạo yêu cầu thêm một dòng mới. Công cụ thực hiện việc ghi; agent đọc kết quả để xác nhận dòng xuất hiện đúng, rồi báo lại.

Điểm chính là agent không nhảy thẳng từ câu lệnh ban đầu sang thao tác ghi. Việc liệt kê dữ liệu hiện có giúp nó đánh giá tình trạng trước, còn câu hỏi bổ sung tránh tự bịa giá trị. Nếu kết quả truy vấn cho thấy dòng tương ứng đã tồn tại, bước hợp lý tiếp theo có thể là hỏi Linh có muốn cập nhật dòng cũ thay vì thêm dòng mới không.

## 8. Thực hành

**Đề bài:** Giả sử bạn thiết kế agent cho yêu cầu “thêm chi phí đi công tác” vào bảng tính. Chưa có ngày và số tiền. Hãy viết sáu dòng, mỗi dòng ghi hành động agent cần làm ở một bước của vòng lặp. Sau đó nêu điều kiện để agent dừng.

- [ ] Ghi rõ prompt cần mục tiêu và dữ liệu nào.
- [ ] Phân biệt phản hồi của mô hình với hành động gọi công cụ.
- [ ] Nêu cách nhận và đánh giá kết quả truy vấn.
- [ ] Nêu cách xử lý dữ liệu còn thiếu trước khi ghi.
- [ ] Nêu cách kiểm tra sau khi ghi và điều kiện kết thúc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Tạo prompt nêu mục tiêu thêm khoản chi, các trường cần có và yêu cầu kiểm tra trùng.
2. Gửi prompt cùng ngữ cảnh bảng tính cho mô hình.
3. Phân tích phản hồi để nhận ra cần đọc các dòng liên quan trước.
4. Gọi công cụ đọc bảng, không ghi dữ liệu khi ngày và số tiền còn thiếu.
5. Đánh giá kết quả đọc; nếu chưa có khoản tương ứng, hỏi người dùng ngày và số tiền.
6. Khi đủ dữ liệu, cập nhật prompt, gọi công cụ thêm dòng, đọc lại để xác nhận. Dừng sau khi kết quả đã được kiểm tra hoặc chuyển cho người dùng nếu có lỗi hay điểm chưa rõ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phản hồi với hành động** — câu “tôi đã thêm dòng” chưa chứng minh bảng đã được sửa; cần kết quả từ công cụ và kiểm tra dữ liệu.
- **Nhầm gọi công cụ với hoàn tất mục tiêu** — lời gọi có thể thất bại hoặc tác động nhầm; đọc kết quả rồi mới kết luận.
- **Nhầm lặp lại với tự thích nghi** — gửi cùng một prompt nhiều lần không phải thích nghi; prompt mới cần dùng thông tin từ phản hồi.
- **Nhầm giao diện thông minh với quyền vô hạn** — agent chỉ truy cập được hệ thống đã kết nối và quyền đã cấp; cần giới hạn công cụ theo nhiệm vụ.

## 10. Giải thích bằng lời của bạn

1. Vòng lặp agent giải quyết vấn đề gì mà một câu trả lời đơn lẻ chưa giải quyết được?
2. Hãy viết tên và ý nghĩa của sáu bước theo thứ tự.
3. Một kết quả công cụ có thể làm prompt tiếp theo thay đổi thế nào?
4. Vì sao agent cần nói được với cả người lẫn hệ thống, và cần giới hạn quyền ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của vòng lặp agent là gì?

A. Tạo phản hồi một lần rồi kết thúc mọi nhiệm vụ  
B. Nối quyết định, hành động, đánh giá kết quả và điều chỉnh bước tiếp theo  
C. Thay thế hoàn toàn các API bằng câu trả lời tự nhiên  
D. Lưu mọi dữ liệu người dùng vào bộ nhớ vĩnh viễn  

**Đáp án:** B. **Giải thích:** Vòng lặp dùng kết quả hành động để quyết định tiếp; A bỏ qua lặp, C và D không phải vai trò của vòng lặp.

### Câu 2

Ngay sau khi mô hình trả phản hồi, bước nào giúp xác định đó là câu trả lời hay yêu cầu hành động?

A. Phân tích phản hồi  
B. Cập nhật bảng tính  
C. Xóa prompt cũ  
D. Cấp thêm quyền truy cập  

**Đáp án:** A. **Giải thích:** Phân tích phản hồi diễn giải đầu ra trước khi chuyển thành hành động; các lựa chọn còn lại không phải bước xác định loại phản hồi.

### Câu 3

Trong vòng lặp agent, bước 5 làm gì?

A. Gửi prompt lần đầu đến mô hình  
B. Chọn tên cho agent  
C. Lấy kết quả hành động và đánh giá nó  
D. Chuyển yêu cầu tự nhiên thành prompt ban đầu  

**Đáp án:** C. **Giải thích:** Bước 5 kiểm tra kết quả hành động; A là bước 2 và D thuộc bước 1.

### Câu 4

Giả sử agent đọc bảng chi phí và nhận kết quả rằng ngày cùng số tiền còn thiếu. (chọn nhiều) Việc nào phù hợp trước khi ghi dòng mới?

A. Tự đặt số tiền phổ biến nhất rồi ghi ngay  
B. Hỏi người dùng ngày và số tiền cần bổ sung  
C. Dùng kết quả đọc để cập nhật prompt tiếp theo  
D. Bỏ qua dữ liệu và tuyên bố đã hoàn thành  

**Đáp án:** B, C. **Giải thích:** Hỏi thông tin còn thiếu và đưa kết quả truy vấn vào prompt tiếp theo giúp hành động có căn cứ; A tự bịa dữ liệu, D bỏ qua nhiệm vụ.

### Câu 5

Đúng hay sai: Agent có thể dùng ngôn ngữ tự nhiên với người và API hoặc SQL để tương tác với hệ thống.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Agent có thể làm giao diện giữa người và hệ thống, miễn là đã có công cụ cùng quyền truy cập phù hợp.

### Câu 6

Giả sử công cụ bảng tính trả thông báo lỗi sau khi agent yêu cầu thêm một dòng. Agent nên làm gì tiếp theo?

A. Báo đã thành công để kết thúc nhanh  
B. Gửi lại cùng lệnh liên tục mà không đọc lỗi  
C. Coi lỗi là dữ liệu đầu vào, đánh giá nguyên nhân rồi sửa bước hoặc hỏi người dùng  
D. Xóa toàn bộ bảng để tránh lỗi lặp lại  

**Đáp án:** C. **Giải thích:** Kết quả lỗi cần được đánh giá và dùng để chọn bước tiếp theo; các cách còn lại không kiểm soát được tác động và có thể làm hỏng dữ liệu.

### Câu 7

Vì sao agent nên kiểm tra kết quả sau một thao tác ghi dữ liệu?

**Đáp án:** Vì việc gửi lệnh không chứng minh hệ thống đã ghi đúng. Đọc lại kết quả giúp xác nhận mục tiêu đã đạt hoặc phát hiện lỗi để hỏi người dùng hay điều chỉnh bước tiếp theo.

## 12. Tóm tắt kiến thức

- Vòng lặp agent nối quyết định, hành động, phản hồi và điều chỉnh để tiến tới mục tiêu.
- Sáu bước gồm tạo prompt, gửi đến mô hình, phân tích phản hồi, thực hiện hành động, đánh giá kết quả và cập nhật prompt.
- Agent giao tiếp với con người bằng ngôn ngữ tự nhiên và với hệ thống qua công cụ như API hoặc SQL.
- Kết quả công cụ là căn cứ cho bước tiếp theo; cần kiểm tra trước khi kết luận hoàn tất.
- Tự động hóa cần giới hạn quyền và có điều kiện dừng, nhất là khi thao tác có thể sửa dữ liệu thật.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”
- Agent loop
- Function calling
- Prompt engineering

## 14. Bài học tiếp theo

Tiếp tục với [Lập trình prompt và quản lý bộ nhớ cho agent](./03-lap-trinh-prompt-va-quan-ly-bo-nho-cho-agent.md) để tìm hiểu cách định hình đầu vào và giữ ngữ cảnh hữu ích qua các lượt làm việc.
