---
id: "agent-fw--16"
title: "Agent chiến lược mạng xã hội và prompt engineering"
description: "Thiết kế và kiểm thử một Agent Flowise gồm Supervisor và bốn Worker để biến một chủ đề thành nội dung blog, kịch bản YouTube, tiêu đề và bài đăng X."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "social-media", "prompt-engineering"]
objectives:
  - "Giải thích vai trò của Supervisor và bốn Worker trong quy trình tạo nội dung mạng xã hội."
  - "Mô tả cách dùng Prompt Engineering Team để tạo và tinh chỉnh system prompt."
  - "Cấu hình và kiểm thử luồng nội dung tuần tự trên Flowise."
  - "Đánh giá đầu ra theo đúng đối tượng, định dạng và yêu cầu của từng kênh."
prerequisites:
  - "Agent đầu tiên: giám đốc, người viết và bộ sinh tiêu đề"
assessment: true
---

# Agent chiến lược mạng xã hội và prompt engineering
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn tạo một Agent Flowise gồm Supervisor và bốn Worker để chuyển chủ đề thành blog, kịch bản YouTube, tiêu đề video và bài đăng X. Bạn cũng sẽ dùng Prompt Engineering Team để phác thảo prompt rồi kiểm tra, chỉnh sửa chúng theo yêu cầu thực tế.

## 1. Tổng quan

Một chủ đề có thể cần được diễn đạt thành nhiều định dạng khác nhau. Bài blog cần giải thích có cấu trúc, kịch bản video cần lời dẫn dễ nói, còn tiêu đề và bài đăng mạng xã hội cần ngắn gọn. Nếu giao tất cả vào một prompt chung, mô hình dễ trộn yêu cầu hoặc bỏ sót đầu ra. Trong bài trước, bạn đã làm quen với Supervisor và Worker qua một quy trình nội dung nhỏ; ở đây ta mở rộng cách chia việc thành bốn vai trò chuyên biệt và điều phối chúng theo thứ tự.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của Supervisor và bốn Worker trong quy trình tạo nội dung mạng xã hội.
- [ ] Mô tả cách dùng Prompt Engineering Team để tạo và tinh chỉnh system prompt.
- [ ] Cấu hình và kiểm thử luồng nội dung tuần tự trên Flowise.
- [ ] Đánh giá đầu ra theo đúng đối tượng, định dạng và yêu cầu của từng kênh.

## 3. Kiến thức cần chuẩn bị

Đọc [Agent đầu tiên: giám đốc, người viết và bộ sinh tiêu đề](./01-agent-dau-tien-giam-doc-nguoi-viet-va-bo-sinh-tieu.md) để nhớ cách Supervisor chuyển nhiệm vụ cho Worker. Hai khái niệm cần nắm là **Supervisor** (bộ điều phối giao việc và chuyển kết quả giữa các bước) và **Worker** (tác nhân chuyên trách một nhiệm vụ). Flowise có thể thay đổi tên nút hoặc vị trí tùy phiên bản; hãy đối chiếu giao diện đang dùng.

## 4. Thử đoán trước

1. Vì sao nên có Worker riêng cho kịch bản video thay vì yêu cầu Worker viết blog kiêm luôn kịch bản?
2. Nếu tiêu đề video không liên quan đến nội dung bài blog, bạn sẽ kiểm tra bước nào trước?
3. Prompt được sinh tự động có cần đọc và chỉnh sửa trước khi dùng không?

## 5. Kiến thức cốt lõi

### 5.1. Quy trình gồm bốn Worker

Agent nhận một chủ đề cùng đối tượng hướng đến, chẳng hạn phụ nữ từ 30 đến 60 tuổi quan tâm đến fitness. Supervisor lần lượt giao việc cho:

- **BlogPostWriter**: viết bài blog.
- **VideoScriptWriter**: viết kịch bản YouTube dựa trên bài blog.
- **YouTubeTitleGenerator**: tạo 7 tiêu đề video.
- **SocialPostCreator**: tạo 5 bài đăng cho X, trước đây thường gọi là Twitter.

Đầu ra đi theo chuỗi. Mỗi bước dùng kết quả trước đó làm ngữ cảnh, vì vậy chất lượng đầu vào ảnh hưởng đến các bước sau.

```mermaid
flowchart TD
    A["Chủ đề và đối tượng"] --> B["Supervisor"]
    B --> C["BlogPostWriter"]
    C --> D["VideoScriptWriter"]
    D --> E["YouTubeTitleGenerator"]
    E --> F["SocialPostCreator"]
    F --> G["Bộ nội dung hoàn chỉnh"]
```

### 5.2. Chia vai trò để giữ đúng định dạng

Mỗi Worker nên nhận một mục tiêu hẹp và một đầu ra cụ thể. BlogPostWriter cần biết chủ đề, đối tượng, giọng văn và cấu trúc bài. VideoScriptWriter cần biến ý chính thành lời thoại có trình tự. YouTubeTitleGenerator cần trả đúng 7 tiêu đề; SocialPostCreator cần tạo đúng 5 bài đăng phù hợp X. Tách vai trò giúp prompt dễ đọc và lỗi dễ truy dấu.

### 5.3. Prompt Engineering Team

**Prompt engineering** (thiết kế và tinh chỉnh chỉ dẫn cho mô hình) là cách diễn đạt nhiệm vụ sao cho mô hình hiểu vai trò, mục tiêu, ngữ cảnh, giới hạn và định dạng đầu ra. Prompt Engineering Team là template trong Marketplace được ghi chú hướng dẫn dùng để sinh các bộ prompt và tên tương ứng cho những Worker. Nó giúp tạo bản nháp nhanh, nhưng không bảo đảm nội dung đúng hoặc phù hợp thương hiệu. Người xây flow vẫn phải xem lại prompt, nhất là yêu cầu về sức khỏe, tuyên bố lợi ích và giọng điệu.

Một prompt có thể được kiểm tra theo bốn thành phần:

| Thành phần | Câu hỏi cần trả lời | Ví dụ |
|---|---|---|
| Vai trò | Worker đang làm nghề gì? | Biên tập viên blog fitness |
| Mục tiêu | Cần hoàn thành việc gì? | Giải thích bài tập biceps cho người mới |
| Đối tượng | Viết cho ai? | Phụ nữ 30–60 quan tâm fitness |
| Định dạng | Kết quả phải có hình thức nào? | Các mục rõ ràng, lời khuyên thận trọng |

### 5.4. Supervisor và luồng tuần tự

**Luồng tuần tự** nghĩa là bước sau bắt đầu dựa trên kết quả bước trước. Supervisor cần chỉ rõ thứ tự: gửi đầu vào đến BlogPostWriter; chuyển bài blog sang VideoScriptWriter; đưa nội dung liên quan sang YouTubeTitleGenerator; cuối cùng chuyển ngữ cảnh cần thiết cho SocialPostCreator. Trong giao diện, các Worker cũng phải được kết nối vào cổng Supervisor tương ứng. Kết nối đồ họa và chỉ dẫn điều phối là hai phần bổ trợ: có đường nối nhưng prompt mơ hồ thì thứ tự vẫn có thể sai.

### 5.5. Model và tham số sinh

Trong cấu hình được mô tả, dùng nút ToolCalling Chat Model với OpenAI Chat, ví dụ gpt-4o, rồi nối model vào Supervisor và cả bốn Worker. Chọn Credentials đã cấu hình cho khóa API và đặt Temperature = 0.4. Temperature ảnh hưởng mức độ biến thiên khi sinh; cùng một prompt có thể cho cách diễn đạt khác nhau. Giá trị này không thay thế yêu cầu đầu ra rõ ràng, và tên model hoặc cách cấu hình có thể khác giữa các phiên bản.

## 6. Giải thích chi tiết

Lý do có thể tái sử dụng bài blog ở các bước sau là để giữ chung thông tin cốt lõi. Nếu mỗi Worker tự diễn giải chủ đề từ đầu, tiêu đề có thể hứa điều mà kịch bản không nói, còn bài đăng có thể thêm một luận điểm mới. Chuyển nội dung trước đó giúp các định dạng nhất quán hơn. Tuy nhiên, truyền toàn bộ văn bản dài vào mọi bước có thể làm nhiễu trọng tâm; prompt nên nói rõ Worker cần dựa vào phần nào và không được tự thêm tuyên bố chưa có căn cứ.

> [!TIP] Kiểm tra prompt
> Sau khi sinh prompt, đọc từng prompt như một yêu cầu độc lập. Bổ sung độ dài, cấu trúc, giọng điệu hoặc giới hạn cụ thể nếu đầu ra cần điều đó, chẳng hạn yêu cầu kịch bản có thời lượng khoảng 5 phút.

Để kiểm thử, thay input có chủ đích. Ví dụ, chạy chủ đề “biceps training cho phụ nữ 30–60”, sau đó thử “beauty training” để xem các vai trò có xử lý chủ đề khác mà vẫn giữ đúng định dạng không. Đây là kiểm tra khả năng đáp ứng yêu cầu, không phải phép đo chất lượng tổng quát. Hãy xem từng đầu ra riêng, thay vì chỉ nhìn câu trả lời cuối.

> [!WARNING] Rà soát nội dung
> Với chủ đề fitness, mô hình có thể đưa lời khuyên sức khỏe quá chắc chắn hoặc không phù hợp với mọi người. Hãy kiểm tra tính an toàn và độ chính xác trước khi sử dụng; không coi văn bản do mô hình tạo là tư vấn y tế cá nhân.

Một giới hạn khác là chuỗi phụ thuộc. Nếu BlogPostWriter hiểu sai đối tượng, ba Worker sau có thể lặp lại sai lệch đó. Khi lỗi xuất hiện ở cuối, lần ngược từng bước: kiểm tra bài blog, rồi kịch bản, sau đó mới đánh giá tiêu đề và bài đăng. Cách này giúp phân biệt lỗi nội dung với lỗi điều phối.

## 7. Ví dụ minh họa

Giả sử một nhóm nội dung muốn giải thích bài tập biceps cho phụ nữ 30–60 tuổi mới tập. Họ cần một bài blog, một kịch bản YouTube, 7 tiêu đề và 5 bài đăng X. Có thể thiết kế và kiểm tra như sau:

1. Tạo Agent Flow mới, đặt tên “Social Media Agent”. Tạo Supervisor và một Worker tên BlogPostWriter, sau đó nhân bản Worker ba lần, đổi tên thành VideoScriptWriter, YouTubeTitleGenerator và SocialPostCreator. Lý do là bốn tác vụ có đầu ra khác nhau nhưng chia sẻ cùng chủ đề.
2. Nối từng Worker vào cổng Supervisor. Thêm ToolCalling Chat Model, chọn model phù hợp, nối vào Supervisor và từng Worker. Chọn Credentials thay vì ghi khóa API vào prompt hoặc nội dung chat.
3. Từ Marketplace, tìm “prompt engineering”, chọn “Prompt engineering team” và dùng template. Đặt tên template import, chẳng hạn “Prompting Team”. Trong node Prompting Team, mô tả bốn nhiệm vụ: viết blog cho phụ nữ 30–60 quan tâm fitness; viết kịch bản YouTube dựa trên blog; tạo 7 tiêu đề video thu hút; tạo 5 post X để tăng traffic. Nhấn Run để tạo prompt và tên.
4. Dán prompt sinh được vào đúng Worker tương ứng, rồi lưu từng Worker. Đọc lại để chắc rằng đối tượng, yêu cầu dựa trên nội dung trước và số lượng đầu ra đều rõ.
5. Trong Additional parameters của Supervisor, diễn đạt trình tự bốn bước. Lưu flow, mở biểu tượng Chat và nhập chủ đề thử nghiệm. Quan sát blog, kịch bản, tiêu đề rồi bài đăng; nếu bước cuối lạc đề, kiểm tra ngữ cảnh bước trước được chuyển sang thế nào.

Cách thiết kế này không tự xuất bản lên mạng xã hội. Nó chỉ tạo bản nháp nội dung trong flow; việc duyệt, chỉnh sửa và đăng vẫn cần một quy trình riêng.

## 8. Thực hành

Tự thiết kế flow cho chủ đề “bữa sáng cân bằng cho người bận rộn”, hướng đến người mới tìm hiểu dinh dưỡng. Viết phần mô tả cho Prompting Team và prompt điều phối Supervisor. Không cần chạy hoặc đăng nội dung thật.

- [ ] Nêu rõ đối tượng và chủ đề đầu vào.
- [ ] Giao đúng nhiệm vụ cho cả bốn Worker.
- [ ] Ghi rõ thứ tự blog, kịch bản, tiêu đề, bài đăng.
- [ ] Yêu cầu đúng 7 tiêu đề và 5 bài đăng X.
- [ ] Thêm tiêu chí để tránh khẳng định sức khỏe thiếu căn cứ.
- [ ] Nêu một điều sẽ kiểm tra ở mỗi đầu ra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mô tả Prompting Team có thể yêu cầu tạo bốn Worker: viết blog giải thích bữa sáng cân bằng cho người bận rộn mới tìm hiểu dinh dưỡng; chuyển ý chính trong blog thành kịch bản YouTube; tạo 7 tiêu đề video dựa trên kịch bản; tạo 5 bài đăng X dẫn người đọc đến nội dung. Supervisor điều phối theo đúng thứ tự này và chuyển nội dung liên quan từ bước trước sang bước sau. Khi rà soát, kiểm tra blog không đưa khuyến nghị tuyệt đối; kịch bản giữ đúng ý chính; tiêu đề phản ánh nội dung; bài đăng có định dạng ngắn, dễ đọc. Đây là ví dụ minh họa, cần điều chỉnh theo yêu cầu của nhóm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm prompt được sinh với prompt đã được kiểm chứng** — prompt từ template chỉ là bản nháp; đọc và chỉnh theo mục tiêu trước khi dùng.
- **Nhầm kết nối Worker với chỉ dẫn điều phối** — đường nối cho biết thành phần liên hệ, còn prompt Supervisor mô tả thứ tự và cách chuyển nhiệm vụ.
- **Nhầm số lượng mong muốn với số lượng được bảo đảm** — ghi “7 tiêu đề” và “5 bài đăng” trong prompt, sau đó đếm đầu ra để xác nhận.
- **Nhầm đầu ra hấp dẫn với đầu ra chính xác** — tiêu đề thu hút vẫn phải phản ánh nội dung thực tế, nhất là với thông tin fitness.

## 10. Giải thích bằng lời của bạn

1. Vì sao quy trình này dùng bốn Worker thay vì một Worker làm mọi việc?
2. Prompt Engineering Team giúp ích ở bước nào, và người dùng vẫn phải làm gì?
3. Supervisor cần chuyển những gì từ Worker trước sang Worker sau?
4. Bạn sẽ kiểm tra ra sao nếu bài đăng X không còn khớp với bài blog?

## 11. Câu hỏi ôn tập

### Câu 1

Worker nào chịu trách nhiệm viết bài blog trong quy trình này?

A. SocialPostCreator  
B. BlogPostWriter  
C. YouTubeTitleGenerator  
D. VideoScriptWriter  

**Đáp án:** B. **Giải thích:** BlogPostWriter viết bài blog; ba Worker còn lại lần lượt tạo bài đăng X, tiêu đề video và kịch bản YouTube.

### Câu 2

Prompt cho VideoScriptWriter nên dựa chủ yếu vào nội dung nào để các định dạng nhất quán?

A. Tên của Supervisor và phiên bản Flowise  
B. Bài đăng X được tạo ở bước cuối  
C. Bài blog do BlogPostWriter tạo  
D. Credential dùng để kết nối model  

**Đáp án:** C. **Giải thích:** VideoScriptWriter được giao viết kịch bản dựa trên bài blog, nhờ đó giữ chung thông tin cốt lõi.

### Câu 3

Lựa chọn nào mô tả đúng vai trò của Prompt Engineering Team?

A. Sinh bản nháp prompt và tên cho các Worker theo mô tả nhiệm vụ  
B. Tự xác minh mọi khẳng định trước khi xuất bản nội dung  
C. Tự đăng bài lên X và YouTube sau khi tạo nội dung  
D. Thay Supervisor quyết định thứ tự của mọi bước  

**Đáp án:** A. **Giải thích:** Template hỗ trợ sinh prompt; nó không thay bước kiểm tra của con người, không tự xuất bản và không thay thế Supervisor.

### Câu 4

Khi đầu ra cuối cùng bị lạc chủ đề, cách xử lý nào hợp lý nhất?

A. Tăng Temperature ngay mà không xem các bước trước  
B. Xóa Credentials rồi chạy lại toàn bộ flow  
C. Đổi tên Supervisor để Worker hiểu nhiệm vụ hơn  
D. Lần ngược blog, kịch bản và ngữ cảnh chuyển tiếp giữa các bước  

**Đáp án:** D. **Giải thích:** Các bước phụ thuộc nối tiếp nhau, nên cần tìm nơi bắt đầu lệch trước khi chỉnh prompt hoặc điều phối.

### Câu 5

Đâu là hai cách tinh chỉnh prompt phù hợp? (chọn nhiều)

A. Nêu rõ định dạng đầu ra và đối tượng đọc  
B. Bỏ toàn bộ yêu cầu để mô hình tự chọn việc  
C. Thêm yêu cầu cụ thể như kịch bản khoảng 5 phút  
D. Đưa khóa API vào system prompt để tăng độ chính xác  

**Đáp án:** A, C. **Giải thích:** Định dạng, đối tượng và yêu cầu cụ thể giúp prompt rõ hơn; khóa API phải nằm trong Credentials hoặc biến môi trường, không phải prompt.

### Câu 6

Đúng hay sai: Khi Prompt Engineering Team tạo được prompt, không cần xem lại trước khi dùng cho Worker.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Prompt tự sinh là bản nháp; cần rà soát độ rõ, tính phù hợp và các yêu cầu đầu ra trước khi dùng.

### Câu 7

Vì sao nên kiểm tra riêng kết quả của từng Worker thay vì chỉ đọc câu trả lời cuối?

**Đáp án:** Mỗi Worker nhận ngữ cảnh từ bước trước nên lỗi ở đầu chuỗi có thể lan sang các đầu ra sau. Kiểm tra từng kết quả giúp xác định lỗi nằm ở nội dung, prompt hay cách Supervisor chuyển nhiệm vụ.

## 12. Tóm tắt kiến thức

- Supervisor điều phối bốn Worker theo thứ tự từ bài blog đến bài đăng X.
- BlogPostWriter, VideoScriptWriter, YouTubeTitleGenerator và SocialPostCreator có nhiệm vụ và định dạng riêng.
- Prompt Engineering Team hỗ trợ tạo bản nháp prompt; cần đọc và tinh chỉnh trước khi áp dụng.
- Prompt rõ vai trò, mục tiêu, đối tượng và định dạng giúp đầu ra dễ kiểm tra.
- Kiểm thử từng bước giúp tìm lỗi lan truyền; nội dung sức khỏe cần được rà soát trước khi dùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- Mô hình Supervisor – Worker.
- Prompt engineering.
- Flowise Agent Flow và Credentials.

## 14. Bài học tiếp theo

Tiếp tục với [Agent tìm khách hàng tiềm năng và gửi email](./03-agent-tim-khach-hang-tiem-nang-va-gui-email.md) để tìm hiểu cách đưa dữ liệu khách hàng và hành động gửi email vào một quy trình agent.
