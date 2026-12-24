---
id: "agent-fw--11"
title: "Flowise, LangGraph và lộ trình xây agent"
description: "Giải thích vai trò của LangChain, LangGraph và Flowise, đồng thời chọn lộ trình phù hợp để xây agent thực tế."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "langgraph", "lo-trinh-xay-agent"]
objectives:
  - "Giải thích vai trò của LangChain, LangGraph và Flowise trong một hệ thống agent."
  - "So sánh cách xây dựng bằng code với cách kéo thả và nêu giới hạn của từng cách."
  - "Liệt kê các nhóm agent sẽ thực hành trong khóa và năng lực cần kiểm tra khi nối công cụ."
  - "Lập lộ trình từ cài đặt Flowise đến thử nghiệm một agent có kiểm soát."
prerequisites:
  - "Ôn tập: LLM, công cụ và tri thức"
assessment: true
---

# Flowise, LangGraph và lộ trình xây agent

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt vai trò của LangChain, LangGraph và Flowise để bạn hiểu mình đang lắp ghép gì khi tạo agent. Nắm được lộ trình cũng giúp bạn biết khi nào cần kéo thả, khi nào cần code, và cần kiểm tra gì trước khi cho agent thực hiện hành động.

## 1. Tổng quan

Bạn đã gặp mô hình ngôn ngữ, công cụ và tri thức; bước tiếp theo là ghép chúng thành một hệ thống có thể nhận yêu cầu và thực hiện nhiều bước. Có thể xây hệ thống đó bằng mã nguồn, hoặc dùng giao diện trực quan để nối các thành phần. LangChain, LangGraph và Flowise thường xuất hiện cùng nhau nhưng không phải là ba tên gọi cho cùng một thứ. Bài này đặt nền cho Module 3: trước tiên hiểu công cụ và lộ trình, sau đó cài môi trường, làm quen giao diện rồi mới xây agent thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của LangChain, LangGraph và Flowise trong một hệ thống agent.
- [ ] So sánh cách xây dựng bằng code với cách kéo thả và nêu giới hạn của từng cách.
- [ ] Liệt kê các nhóm agent sẽ thực hành trong khóa và năng lực cần kiểm tra khi nối công cụ.
- [ ] Lập lộ trình từ cài đặt Flowise đến thử nghiệm một agent có kiểm soát.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: LLM, công cụ và tri thức](../02-nen-tang-llm-va-cong-cu/06-on-tap-llm-cong-cu-va-tri-thuc.md). Hai ý cần nhớ: mô hình ngôn ngữ tạo hoặc phân tích nội dung dựa trên ngữ cảnh; công cụ cho phép hệ thống thực hiện việc bên ngoài khả năng sinh văn bản, như gọi API hoặc chạy hàm. Agent là cách tổ chức để mô hình lựa chọn hoặc phối hợp các bước nhằm đạt mục tiêu, chứ không phải chỉ là một prompt dài.

## 4. Thử đoán trước

1. Nếu một luồng cần rẽ nhánh theo kết quả kiểm tra, phần nào trong bộ ba LangChain, LangGraph, Flowise giúp biểu diễn luồng đó?
2. Giao diện kéo thả có khiến việc gọi API và lưu tệp tự động an toàn không?
3. Trước khi cho agent gửi email hoặc đăng bài, bạn muốn kiểm tra điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Ba lớp công cụ, ba vai trò

**LangChain** (thư viện xây ứng dụng dùng mô hình ngôn ngữ) cung cấp các thành phần để kết nối mô hình, prompt, dữ liệu và công cụ. Có thể hình dung đây là bộ linh kiện và cách ghép linh kiện bằng code.

**LangGraph** (thư viện mô hình hóa luồng điều khiển dạng đồ thị) giúp biểu diễn các bước, trạng thái, nhánh rẽ và vòng lặp trong ứng dụng agent. Một nút có thể gọi mô hình, nút khác kiểm tra kết quả hoặc gọi công cụ; các cạnh cho biết bước tiếp theo.

**Flowise** (công cụ low-code/no-code để dựng ứng dụng AI bằng giao diện) cho phép kéo thả và cấu hình các thành phần. Ghi chú khóa học mô tả Flowise là công cụ chạy trên LangGraph; quan hệ tích hợp cụ thể có thể phụ thuộc phiên bản và loại luồng. Không nên hiểu rằng mọi sơ đồ Flowise đều là LangGraph hiển thị nguyên xi.

```mermaid
flowchart LR
A["Thành phần mô hình và công cụ"] --> B["LangChain kết nối thành phần"]
B --> C["LangGraph tổ chức luồng"]
C --> D["Flowise cấu hình bằng giao diện"]
```

Sơ đồ là cách hình dung khái quát. Trong thực tế, Flowise có thể tích hợp nhiều thành phần và cách tổ chức luồng khác nhau. Cần kiểm tra tài liệu của phiên bản đang sử dụng.

### 5.2. Kéo thả và code

| Cách làm | Hợp khi | Cần lưu ý |
|---|---|---|
| Giao diện kéo thả | Muốn thử ý tưởng, nối thành phần phổ biến và quan sát luồng | Cấu hình vẫn cần hiểu dữ liệu vào/ra, credentials và quyền công cụ |
| Viết code | Cần tùy biến sâu, kiểm soát logic hoặc tích hợp đặc thù | Cần kỹ năng lập trình, kiểm thử và quản lý lỗi |
| Kết hợp | Muốn dựng khung nhanh rồi viết hàm riêng cho phần thiếu | Phải theo dõi ranh giới giữa cấu hình giao diện và mã tùy chỉnh |

**Low-code** (ít mã) không có nghĩa là không cần hiểu logic. Một số phần như function calling hoặc xử lý dữ liệu có thể cần JavaScript; những luồng tính toán hoặc trực quan hóa có thể gọi Python. Ngôn ngữ cần dùng tùy thành phần, không phải mọi agent đều bắt buộc phải viết cả hai.

### 5.3. Những agent sẽ xây trong lộ trình

Khóa học hướng tới bốn nhóm sản phẩm. **Story Agent** tạo truyện ngắn và tiêu đề tự động. **Social Media Agent** chuyển một bài blog gốc thành nội dung mới, viết kịch bản YouTube, tạo tiêu đề video và có thể đăng bài lên X (trước đây thường được gọi là Twitter) để tiếp cận người đọc.

**FunctionCalling Agent** tìm thông tin về một người trên Internet, soạn mô tả từ kết quả và tạo email như thư xin việc hoặc thư chào bán sản phẩm để lưu trên máy tính. Việc tìm kiếm và lưu tệp phải được nối với công cụ phù hợp; mô hình không tự có quyền truy cập Internet hay máy tính nếu hệ thống không cấp quyền đó.

**Personal Finance Agent** nhận thông tin danh mục đầu tư, gọi hàm Python để trực quan hóa dữ liệu như biểu đồ, rồi lưu kết quả trên máy tính để dùng lại. Đây là ví dụ cho thấy agent có thể phối hợp mô hình với hàm chuyên biệt, nhưng kết quả tài chính vẫn cần được kiểm tra và không nên xem là lời khuyên đầu tư.

### 5.4. Lộ trình từ ý tưởng đến agent

Đi theo các bước: hiểu mục tiêu và dữ liệu; chọn mô hình, công cụ, luồng; cài môi trường; cấu hình thành phần; thử từng bước; sau đó mới cho chạy trên dữ liệu phù hợp. Mỗi bước tương ứng với một câu hỏi: agent cần làm gì, được dùng những gì, đầu ra nào được chấp nhận, và khi lỗi thì dừng ở đâu?

## 6. Giải thích chi tiết

Flowise hữu ích vì giảm lượng code phải viết để nối các thành phần. Người mới có thể tập trung vào luồng: đầu vào nào đến trước, mô hình xử lý gì, công cụ nào được gọi, và câu trả lời cuối được tạo ra thế nào. Cách làm này đặc biệt phù hợp với các nguyên mẫu và quy trình có sẵn thành phần hỗ trợ.

Tuy vậy, giao diện không loại bỏ các quyết định kỹ thuật. Bạn vẫn cần chọn mô hình, quản lý khóa truy cập, hiểu định dạng dữ liệu, xử lý lỗi và xác định quyền. Chẳng hạn, một node gửi email có thể hoạt động đúng về mặt kỹ thuật nhưng vẫn gửi nội dung sai nếu đầu vào chưa được duyệt. Tương tự, việc lưu tệp cần đường dẫn và quyền truy cập phù hợp.

> [!TIP] Mẹo kiểm tra
> Khi một luồng chưa chạy như mong muốn, thử lần lượt từng đoạn: đầu vào, phản hồi mô hình, dữ liệu truyền sang công cụ và kết quả công cụ. Cách này giúp tìm nơi dữ liệu đổi dạng hoặc bị thiếu.

Các framework như CrewAI, AutoGen, Agency và Swarm là những lựa chọn khác để tổ chức ứng dụng có nhiều tác nhân hoặc công cụ. Không thể kết luận Flowise/LangGraph luôn tương đương hoặc vượt trội trong mọi trường hợp. Khả năng phù hợp phụ thuộc vào yêu cầu, phiên bản, tích hợp, khả năng quan sát và kỹ năng của nhóm.

Ghi chú khóa học nhấn mạnh cách cài đặt và chạy local, tức chạy trên máy cá nhân. Local có thể giúp bạn thử nghiệm mà không phụ thuộc vào một dịch vụ lưu trữ ứng dụng bên ngoài, nhưng không đồng nghĩa toàn bộ hệ thống hoạt động ngoại tuyến. Nếu gọi mô hình hoặc API trên Internet, dữ liệu vẫn rời máy theo cách dịch vụ đó quy định. Hãy kiểm tra nơi lưu dữ liệu và khóa truy cập.

> [!WARNING] Kiểm soát quyền
> Không đưa khóa API vào prompt, sơ đồ chia sẻ công khai hoặc mã nguồn. Đặt khóa trong biến môi trường hay mục Credentials của công cụ. Với thao tác có hậu quả như đăng bài, gửi email hoặc ghi đè tệp, nên xem trước đầu ra và yêu cầu con người xác nhận.

Ghi chú khóa học nói các hướng dẫn sẽ đi từng bước và nhấn mạnh kiểm tra function calling bằng JavaScript và Python. Hãy xem đây là trọng tâm thực hành, không phải bảo đảm mọi thao tác luôn trơn tru. Hàm có thể nhận sai kiểu dữ liệu, API có thể trả lỗi, và quyền ghi tệp có thể bị từ chối. Một agent đáng tin cần có thông báo lỗi dễ hiểu và cách dừng an toàn.

> [!NOTE] Phiên bản thay đổi
> Tên nút, loại luồng và vị trí cấu hình trong Flowise có thể đổi. Khi làm theo hướng dẫn cài đặt hoặc giao diện, đối chiếu với phiên bản bạn đang dùng và tên chức năng tương đương.

## 7. Ví dụ minh họa

Giả sử một nhóm nội dung muốn biến bài blog thành kịch bản video rồi lưu bản nháp để biên tập viên duyệt.

1. **Xác định đầu vào:** bài blog và yêu cầu độ dài, giọng văn. Lý do: mô hình cần biết nội dung gốc và tiêu chí đầu ra.
2. **Tạo luồng:** nhận văn bản, yêu cầu mô hình viết kịch bản, sau đó tạo tiêu đề. Lý do: tách nhiệm vụ giúp dễ kiểm tra từng đầu ra.
3. **Thêm công cụ lưu tệp:** ghi kịch bản và tiêu đề vào thư mục bản nháp. Lý do: việc lưu cần một công cụ được cấp quyền, không phải khả năng tự nhiên của mô hình.
4. **Chạy thử với nội dung mẫu:** kiểm tra kịch bản có bám bài gốc, tệp có đúng tên và vị trí. Lý do: phát hiện lỗi trước khi dùng nội dung thật.
5. **Giữ bước duyệt của người:** biên tập viên xem bản nháp trước khi đăng. Lý do: đăng lên mạng là hành động bên ngoài, cần kiểm soát nội dung và quyền.

Có thể dựng phần nối thành phần bằng giao diện Flowise, rồi bổ sung code nếu cần xử lý riêng. Chưa cần tự động đăng bài ở phiên bản đầu tiên; mục tiêu đầu tiên là tạo và lưu bản nháp đúng.

## 8. Thực hành

**Đề bài:** Lập kế hoạch cho một agent tạo truyện ngắn và tiêu đề, chưa cần cài phần mềm. Ghi mục tiêu, đầu vào, các bước, đầu ra, công cụ có thể cần và một điểm kiểm tra của con người.

- [ ] Nêu rõ người dùng đưa gì vào agent.
- [ ] Chia luồng thành ít nhất hai bước có đầu ra nhìn thấy được.
- [ ] Xác định phần nào chỉ cần mô hình, phần nào cần công cụ.
- [ ] Chọn một lỗi có thể xảy ra và cách phát hiện.
- [ ] Nêu hành động nào cần người duyệt trước khi thực hiện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ: người dùng nhập chủ đề, nhân vật và giọng kể. Bước đầu mô hình tạo truyện; bước sau đề xuất tiêu đề dựa trên truyện. Đầu ra gồm truyện và tiêu đề. Nếu chỉ hiển thị kết quả, chưa cần công cụ bên ngoài; nếu muốn lưu tệp, cần công cụ ghi tệp và quyền phù hợp. Có thể kiểm tra truyện có đúng chủ đề và tiêu đề có phản ánh nội dung trước khi lưu hoặc chia sẻ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Flowise với mô hình AI** — Flowise là công cụ dựng ứng dụng; mô hình được kết nối vào luồng để xử lý ngôn ngữ.
- **Nhầm kéo thả với tự động an toàn** — giao diện giúp cấu hình, còn quyền gọi API, gửi email hay ghi tệp vẫn cần thiết kế và kiểm tra.
- **Nhầm LangChain với LangGraph** — LangChain cung cấp thành phần kết nối ứng dụng; LangGraph tập trung biểu diễn luồng điều khiển và trạng thái.
- **Nhầm chạy local với không gửi dữ liệu ra ngoài** — ứng dụng có thể chạy trên máy cá nhân nhưng vẫn gọi mô hình hoặc API trực tuyến.

## 10. Giải thích bằng lời của bạn

1. LangChain, LangGraph và Flowise khác nhau ở vai trò nào?
2. Khi nào bạn chọn kéo thả, khi nào bạn cần viết code?
3. Trong một agent của bạn, công cụ cần quyền gì và vì sao?
4. Bạn sẽ kiểm tra phần nào trước khi để agent thực hiện hành động bên ngoài?

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào tập trung biểu diễn luồng điều khiển dưới dạng đồ thị, gồm các bước và nhánh?

A. LangGraph  
B. Flowise Credentials  
C. JavaScript  
D. Cơ sở dữ liệu vector  

**Đáp án:** A. **Giải thích:** LangGraph mô hình hóa luồng điều khiển; Flowise là công cụ giao diện, còn JavaScript là ngôn ngữ lập trình.

### Câu 2

Vai trò phù hợp nhất của Flowise là gì?

A. Tự cung cấp mọi mô hình và dữ liệu cho agent  
B. Dựng và cấu hình ứng dụng AI bằng giao diện kéo thả hoặc ít mã  
C. Thay thế mọi API mà agent có thể gọi  
D. Bảo đảm đầu ra của mô hình luôn đúng  

**Đáp án:** B. **Giải thích:** Flowise giúp cấu hình các thành phần bằng giao diện; nó không tự cung cấp mọi dịch vụ hay bảo đảm độ đúng.

### Câu 3

Phát biểu nào mô tả đúng LangChain?

A. Một mạng xã hội để đăng nội dung do agent tạo  
B. Một công cụ chỉ dùng để vẽ biểu đồ Python  
C. Một thư viện cung cấp thành phần để kết nối mô hình, prompt, dữ liệu và công cụ  
D. Một hệ điều hành dành riêng cho agent  

**Đáp án:** C. **Giải thích:** LangChain hỗ trợ xây ứng dụng dùng mô hình ngôn ngữ; các lựa chọn còn lại mô tả sai vai trò.

### Câu 4

Personal Finance Agent trong lộ trình có thể kết hợp những việc nào? (chọn nhiều)

A. Nhận thông tin danh mục đầu tư  
B. Tự bảo đảm lợi nhuận đầu tư  
C. Gọi hàm Python để trực quan hóa dữ liệu  
D. Lưu kết quả trên máy tính để dùng lại  

**Đáp án:** A, C, D. **Giải thích:** Agent có thể nhận danh mục, gọi hàm vẽ biểu đồ và lưu kết quả; không thể bảo đảm lợi nhuận.

### Câu 5

Đúng hay sai: Nếu Flowise chạy trên máy cá nhân thì mọi dữ liệu chắc chắn không rời khỏi máy đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ứng dụng local vẫn có thể gửi dữ liệu tới mô hình hoặc API trực tuyến nếu luồng được cấu hình như vậy.

### Câu 6

Vì sao nên thử từng bước và giữ người duyệt trước khi agent đăng bài hoặc gửi email?

**Đáp án:** Thử từng bước giúp phát hiện lỗi ở đầu vào, phản hồi mô hình hoặc kết quả công cụ. Người duyệt có thể kiểm tra nội dung và ngăn hành động bên ngoài sai hoặc ngoài dự kiến.

## 12. Tóm tắt kiến thức

- LangChain cung cấp thành phần kết nối ứng dụng với mô hình, dữ liệu và công cụ; LangGraph biểu diễn luồng điều khiển; Flowise hỗ trợ cấu hình ứng dụng bằng giao diện.
- Kéo thả giảm lượng code phải viết nhưng không xóa nhu cầu hiểu dữ liệu, quyền và xử lý lỗi.
- Lộ trình thực hành gồm agent viết truyện, tạo nội dung mạng xã hội, gọi công cụ và hỗ trợ trực quan hóa tài chính.
- Local không nhất thiết là ngoại tuyến; cần biết dữ liệu đi đâu khi mô hình hoặc API được gọi.
- Hãy thử từng đoạn và giữ bước kiểm tra của con người trước hành động có hậu quả.

## 13. Tài liệu tham khảo

- Khóa học: AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)
- LangChain, LangGraph, Flowise, function calling, quản lý credentials, nguyên tắc kiểm soát quyền agent

## 14. Bài học tiếp theo

[Cài Node.js, Flowise và xử lý lỗi cài đặt](./02-cai-node-js-flowise-va-xu-ly-loi-cai-dat.md) giúp bạn chuẩn bị môi trường để bắt đầu dựng và chạy các luồng agent.
