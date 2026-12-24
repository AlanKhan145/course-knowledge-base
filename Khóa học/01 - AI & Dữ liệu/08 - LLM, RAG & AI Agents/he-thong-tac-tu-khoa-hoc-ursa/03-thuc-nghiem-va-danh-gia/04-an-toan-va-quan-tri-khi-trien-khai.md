---
id: "ursa--16"
title: "An toàn và quản trị khi triển khai"
description: "Thiết kế ranh giới quyền, kiểm soát thực thi và kiểm toán để triển khai tác tử nghiên cứu an toàn hơn."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "safety", "governance"]
objectives:
  - "Giải thích các rủi ro an toàn khi tác tử thực hiện workflow nghiên cứu nhiều bước."
  - "Phân biệt kiểm tra bằng LLM với kiểm soát thực thi đáng tin cậy."
  - "Thiết kế quyền công cụ, sandbox, phê duyệt, giới hạn tài nguyên và bảo vệ dữ liệu."
  - "Lập danh sách thông tin cần ghi trong nhật ký kiểm toán."
prerequisites:
  - "Thảo luận, giới hạn, tác động và kết luận của URSA"
assessment: true
---

# An toàn và quản trị khi triển khai
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách đặt ranh giới quyền, kiểm soát công cụ và lưu dấu vết cho tác tử nghiên cứu. Các biện pháp này giúp hạn chế hậu quả khi mô hình sai, dữ liệu độc hại hoặc workflow bị lạm dụng.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
URSA phối hợp các tác tử để lập kế hoạch, nghiên cứu, viết và chạy mã, có thể nối với công cụ mô phỏng hoặc workspace. Khả năng đó hữu ích cho khoa học nhưng cũng làm một sai lầm ban đầu lan sang nhiều bước tiếp theo. Tác tử có thể tạo mã sai, hiểu nhầm dữ liệu, hoặc được dùng cho mục đích gây hại. Bài này nối phần thảo luận về giới hạn của URSA với các quyết định triển khai cụ thể: ai được gọi công cụ nào, trong môi trường nào, với dữ liệu gì và dưới sự giám sát nào.

## 2. Mục tiêu học tập
- [ ] Giải thích các rủi ro an toàn khi tác tử thực hiện workflow nghiên cứu nhiều bước.
- [ ] Phân biệt kiểm tra bằng LLM với kiểm soát thực thi đáng tin cậy.
- [ ] Thiết kế quyền công cụ, sandbox, phê duyệt, giới hạn tài nguyên và bảo vệ dữ liệu.
- [ ] Lập danh sách thông tin cần ghi trong nhật ký kiểm toán.

## 3. Kiến thức cần chuẩn bị
Đọc [Thảo luận, giới hạn, tác động và kết luận của URSA](./03-thao-luan-gioi-han-tac-dong-va-ket-luan-cua-ursa.md). Cần nhớ rằng workflow có thể chia việc thành bước nhỏ và chuyển kết quả giữa các tác tử; lỗi ở bước sớm có thể làm hỏng kết quả phía sau. Cũng cần phân biệt đầu ra do mô hình đề xuất với hành động thật sự được môi trường thực thi.

## 4. Thử đoán trước
1. Nếu một LLM nói rằng lệnh an toàn, điều đó có đủ để cho phép lệnh chạy không?
2. Tại sao chỉ cấp quyền đọc dữ liệu cần thiết lại an toàn hơn cấp quyền đọc toàn bộ workspace?
3. Nhật ký nào giúp điều tra khi kết quả cuối cùng không thể tái tạo?

## 5. Kiến thức cốt lõi

### 5.1. Rủi ro của workflow nhiều bước
**Failure mode** (kiểu lỗi) không chỉ là câu trả lời sai. Lỗi có thể là tên cột bị hiểu nhầm, dữ liệu bị xử lý sai, mã không kiểm tra giả định, hoặc kết quả mô phỏng bị diễn giải quá mức. Trong workflow dài, một khẳng định bịa đặt có thể được tác tử sau xem như dữ kiện, khiến nhiều bước phía sau có vẻ hợp lý nhưng dựa trên nền sai. Vì thế, cần lưu dấu vết độc lập với lời kể tổng kết của LLM.

URSA minh họa workflow có thể chạy mã tối ưu hàm, xây dựng mô hình thay thế từ dữ liệu mô phỏng và đề xuất thiết kế ICF. Những ví dụ này cho thấy năng lực tăng khi tác tử được nối với công cụ, đồng thời tăng mức độ cần giám sát. Kết quả mô phỏng hoặc mã do tác tử tạo phải được con người tái kiểm tra, và hành động thực tế phải được ghi rõ.

### 5.2. Quyền công cụ và nguyên tắc tối thiểu
**Least privilege** (đặc quyền tối thiểu) nghĩa là mỗi tác tử chỉ có đúng quyền cần cho nhiệm vụ. Tác tử đọc tài liệu không cần quyền ghi; tác tử chạy phân tích không cần quyền gửi email hay truy cập dữ liệu ngoài phạm vi. Chia quyền theo vai trò và theo từng workflow làm giảm thiệt hại nếu một tác tử bị dẫn dụ.

**Tool policy** (chính sách công cụ) cần mô tả công cụ nào được gọi, với tham số nào, tới tài nguyên nào và trong điều kiện nào. Ví dụ, cho phép đọc một thư mục dữ liệu đã chọn, ghi vào thư mục kết quả riêng, nhưng chặn truy cập thông tin xác thực và các thư mục khác. Quyền nên được kiểm tra ở lớp thực thi, không chỉ ghi trong prompt.

### 5.3. Sandbox và phê duyệt lệnh
**Sandbox** (môi trường cách ly) giới hạn ảnh hưởng của mã và công cụ vào một phạm vi kiểm soát. Có thể hạn chế filesystem, mạng, tiến trình con và quyền hệ điều hành. Sandbox không làm mã đúng; nó giảm khả năng mã sai hoặc độc hại gây tác hại bên ngoài vùng được cấp.

**Human approval** (phê duyệt của con người) phù hợp với hành động có hậu quả lớn: xóa dữ liệu, ghi đè kết quả, cài gói, truy cập mạng, hoặc thay đổi thiết kế thí nghiệm. Người duyệt cần thấy lệnh cụ thể, tài nguyên bị tác động và lý do. Phê duyệt một mô tả chung như “chạy phân tích” không đủ để đánh giá một lệnh cụ thể.

### 5.4. Giới hạn tài nguyên và bảo vệ dữ liệu
**Resource limits** (giới hạn tài nguyên) gồm thời gian chạy, bộ nhớ, số tiến trình, dung lượng đầu ra, số lần gọi công cụ và ngân sách truy vấn. Giới hạn ngăn vòng lặp bất tận hoặc tác vụ tiêu tốn tài nguyên ngoài dự kiến. **Data protection** (bảo vệ dữ liệu) gồm giảm thiểu dữ liệu được cấp, phân loại dữ liệu nhạy cảm, che thông tin định danh khi phù hợp, kiểm soát lưu giữ và hạn chế gửi dữ liệu tới dịch vụ không được phê duyệt.

### 5.5. Nhật ký kiểm toán
**Audit log** (nhật ký kiểm toán) là dấu vết có cấu trúc về yêu cầu, quyết định và hành động. Nên ghi mã workflow, thời điểm, phiên bản tác tử/mô hình/công cụ, đầu vào hoặc tham chiếu đầu vào, lệnh đã chạy, quyền được cấp, kết quả, lỗi, phê duyệt và thay đổi dữ liệu. Nhật ký cần tách sự kiện quan sát được khỏi phần giải thích do LLM tạo. Tránh ghi bí mật nguyên dạng; có thể lưu tham chiếu hoặc dấu băm khi thích hợp.

| Cơ chế | Vai trò | Giới hạn |
|---|---|---|
| LLM kiểm tra lệnh | Phát hiện vấn đề ngữ nghĩa hoặc rủi ro dễ thấy | Có thể bỏ sót, bị đánh lừa hoặc tự mâu thuẫn |
| Bộ thực thi chính sách | Chặn hành động trái quyền, giới hạn đường dẫn/tham số | Chỉ bảo đảm các quy tắc đã được mô hình hóa |
| Sandbox | Cô lập tác động của mã | Không xác nhận tính đúng khoa học |
| Phê duyệt con người | Xem xét hành động rủi ro cao | Tốn thời gian, phụ thuộc thông tin người duyệt nhìn thấy |
| Nhật ký kiểm toán | Hỗ trợ truy vết và tái dựng | Không tự ngăn hành động sai nếu không có kiểm soát khác |

## 6. Giải thích chi tiết

### Kiểm tra bằng LLM không phải hàng rào thực thi
Một LLM có thể đọc lệnh và nhận xét rằng lệnh có vẻ an toàn. Đây là kiểm tra hữu ích để phát hiện lỗi hiển nhiên, nhưng vẫn là một dự đoán bằng mô hình. Nó có thể không nhận ra cách shell mở rộng ký tự, tác dụng phụ của thư viện, hoặc khác biệt giữa đường dẫn dự kiến và đường dẫn thực. Kiểm soát đáng tin cậy phải nằm ngoài mô hình: hệ điều hành, bộ lọc chính sách, quyền truy cập, sandbox hoặc cơ chế phê duyệt.

Ví dụ, LLM có thể khuyên không xóa dữ liệu, nhưng nếu tiến trình vẫn có quyền xóa toàn bộ thư mục, lời khuyên không tạo ra ranh giới kỹ thuật. Ngược lại, khi quyền ghi chỉ áp dụng cho thư mục kết quả, một lệnh vượt phạm vi có thể bị chặn dù mô hình đề xuất nhầm.

### Đặt kiểm soát theo mức hậu quả
Không phải mọi bước đều cần cùng mức phê duyệt. Đọc một tập dữ liệu công khai có thể tự động; ghi đè bản gốc hoặc gửi dữ liệu ra ngoài nên có rào chắn chặt hơn. Xem xét cả khả năng xảy ra và mức độ thiệt hại. Các thao tác không thể đảo ngược, liên quan dữ liệu nhạy cảm hoặc tác động tới thiết bị/thí nghiệm cần được kiểm soát mạnh.

> [!TIP] Chia quyền
> Tách quyền đọc, ghi và thực thi thành các quyền riêng. Cấp quyền theo bước, thu hồi khi bước kết thúc và chỉ mở rộng khi có lý do rõ ràng.

> [!WARNING] Lệnh nguy hiểm
> Không dựa vào việc LLM tự nhận diện lệnh nguy hiểm. Hãy chặn ở lớp thực thi những thao tác ngoài phạm vi, và yêu cầu duyệt cụ thể cho hành động có hậu quả lớn.

### Truy vết độc lập
Khi kết quả khác kỳ vọng, cần biết dữ liệu nào đã đọc, mã nào đã chạy, công cụ nào trả về gì và ai đã duyệt bước nhạy cảm. Một đoạn tóm tắt do tác tử viết không thay thế được sự kiện từ runtime. Bản ghi phải đủ để người khác phân biệt lỗi mô hình, lỗi dữ liệu, lỗi công cụ và lỗi quy trình. Đây là nền tảng để tái lập, chủ đề sẽ được phát triển trong Thiết kế đánh giá có thể tái lập.

Rủi ro còn có tính lưỡng dụng: năng lực tổng hợp nghiên cứu và lặp thử nghiệm có thể hỗ trợ khám phá, nhưng cũng có thể bị dùng để hỗ trợ hoạt động bất hợp pháp hoặc thiết kế công nghệ gây hại. Vì vậy, mục đích sử dụng, loại dữ liệu, công cụ được nối và quy trình giám sát đều thuộc phạm vi quản trị.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn dùng tác tử để phân tích CSV mô phỏng và vẽ đồ thị.

1. **Xác định nhiệm vụ:** tác tử chỉ cần đọc tệp đầu vào, tạo mã phân tích và ghi biểu đồ vào thư mục kết quả. Điều này tránh cấp quyền thừa.
2. **Cấp quyền:** môi trường chỉ cho đọc thư mục dữ liệu đã chọn và ghi vào thư mục đầu ra. Mạng bị tắt nếu không cần tải tài nguyên.
3. **Kiểm tra lệnh:** LLM rà soát mã để tìm thao tác đáng ngờ; bộ thực thi riêng kiểm tra đường dẫn, quyền và giới hạn lệnh. Hai lớp có vai trò khác nhau.
4. **Giới hạn:** đặt trần thời gian, bộ nhớ, kích thước đầu ra và số lần chạy. Nếu mã lặp hoặc sinh tệp quá lớn, tiến trình dừng.
5. **Duyệt hành động nhạy cảm:** nếu tác tử đề xuất cài thư viện hoặc gửi dữ liệu ra ngoài, workflow dừng để người phụ trách xem lệnh và lý do.
6. **Ghi nhật ký:** lưu phiên bản mã, tham chiếu dữ liệu, lệnh thực thi, thời điểm, kết quả, lỗi và quyết định phê duyệt. Không đưa bí mật vào nhật ký.

Nếu biểu đồ sai, nhóm có thể kiểm tra cột đầu vào, mã và đầu ra runtime thay vì chỉ dựa vào lời tổng kết. Nếu tác tử cố ghi vào nơi khác, quyền và sandbox ngăn hành động đó.

## 8. Thực hành
Thiết kế một chính sách triển khai cho tác tử đọc dữ liệu thí nghiệm và chạy phân tích trong workspace. Ghi câu trả lời ngắn cho từng mục:

- [ ] Nêu quyền đọc, ghi, mạng và thực thi cần cấp.
- [ ] Chỉ rõ thao tác nào cần phê duyệt của con người.
- [ ] Chọn ít nhất ba giới hạn tài nguyên phù hợp.
- [ ] Nêu dữ liệu nào không được đưa vào prompt hoặc nhật ký.
- [ ] Liệt kê các sự kiện cần lưu để truy vết một lần chạy.
- [ ] Giải thích vì sao LLM rà soát lệnh chưa đủ để bảo vệ workspace.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một thiết kế hợp lý chỉ cấp quyền đọc thư mục dữ liệu được chọn, ghi vào thư mục kết quả riêng và thực thi trong sandbox; mạng tắt nếu workflow không cần. Cài gói, truy cập mạng, xóa hoặc ghi đè dữ liệu cần duyệt. Giới hạn thời gian, bộ nhớ và kích thước đầu ra. Không ghi thông tin xác thực hay dữ liệu định danh nhạy cảm vào prompt/log. Nhật ký lưu phiên bản tác tử và công cụ, tham chiếu đầu vào, mã/lệnh, kết quả, lỗi và quyết định duyệt. LLM có thể bỏ sót rủi ro, nên chính sách và quyền hệ thống phải chặn hành động ngoài phạm vi.

</details>

## 9. Những lỗi thường gặp
- **Nhầm kiểm tra bằng LLM với kiểm soát thực thi** — LLM đưa nhận xét; quyền hệ thống và sandbox mới có thể chặn hành động.
- **Nhầm có sandbox với mã an toàn** — sandbox giới hạn tác động, không chứng minh phân tích đúng.
- **Nhầm nhật ký với bản tóm tắt** — tóm tắt diễn giải; nhật ký cần lưu sự kiện và lệnh thực tế.
- **Nhầm phê duyệt chung với phê duyệt cụ thể** — người duyệt cần thấy hành động, đích và hậu quả dự kiến.

## 10. Giải thích bằng lời của bạn
1. Vì sao workflow nhiều bước làm lỗi ban đầu khó phát hiện hơn?
2. Hãy mô tả nguyên tắc đặc quyền tối thiểu bằng một ví dụ quyền công cụ.
3. Lớp nào kiểm tra lệnh, lớp nào thực sự giới hạn tác động?
4. Nhật ký cần có gì để tái dựng một lần chạy mà không làm lộ bí mật?

## 11. Câu hỏi ôn tập

### Câu 1
Một tác tử chỉ cần phân tích tệp CSV trong thư mục đã chọn. Chính sách nào phù hợp nhất?

A. Cấp quyền đọc toàn bộ máy để tránh lỗi đường dẫn.  
B. Cấp quyền đọc thư mục dữ liệu và ghi vào thư mục kết quả riêng.  
C. Cấp quyền quản trị hệ thống để tác tử tự sửa môi trường.  
D. Cấp quyền mạng và ghi mọi nơi, sau đó nhờ LLM rà soát.  

**Đáp án:** B. **Giải thích:** B giới hạn quyền theo nhu cầu; A, C và D mở rộng phạm vi không cần thiết.

### Câu 2
Tại sao đánh giá lệnh bằng LLM không thể thay thế sandbox hoặc kiểm tra quyền ở runtime?

A. Vì LLM không thể đọc mã Python.  
B. Vì sandbox chỉ dùng được khi có mạng.  
C. Vì lời đánh giá của LLM có thể sai và không tự chặn hành động.  
D. Vì mọi lệnh do tác tử tạo đều vô hại.  

**Đáp án:** C. **Giải thích:** LLM là một lớp rà soát không bảo đảm; kiểm soát runtime mới có thể cưỡng chế ranh giới quyền.

### Câu 3
Nhật ký kiểm toán có ích nhất khi nào?

A. Khi cần truy vết dữ liệu, lệnh, công cụ và phê duyệt của một lần chạy.  
B. Khi muốn thay thế mọi kiểm tra đầu ra bằng một bản tóm tắt.  
C. Khi cần bảo đảm kết luận khoa học đúng mà không cần tái kiểm tra.  
D. Khi muốn lưu nguyên mọi bí mật để tiện điều tra.  

**Đáp án:** A. **Giải thích:** Nhật ký hỗ trợ điều tra và tái dựng; nó không chứng minh kết luận đúng và cần tránh lưu bí mật nguyên dạng.

### Câu 4
Trong workflow tác tử nghiên cứu, những biện pháp nào giúp giảm rủi ro vận hành? (chọn nhiều)

A. Cấp quyền tối thiểu theo vai trò và bước.  
B. Bỏ giới hạn tài nguyên để workflow hoàn tất bằng mọi giá.  
C. Dùng sandbox để hạn chế filesystem và tiến trình.  
D. Ghi nhận hành động thực tế độc lập với lời tổng kết của LLM.  

**Đáp án:** A, C, D. **Giải thích:** A, C và D tạo ranh giới và dấu vết; bỏ giới hạn như B làm tăng rủi ro.

### Câu 5
Đúng hay sai: Một sandbox có thể giới hạn tác động của mã nhưng tự nó không chứng minh kết quả khoa học là đúng. Đúng hay sai:

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cách ly giới hạn phạm vi tác động; tính đúng cần được đánh giá bằng kiểm tra khoa học và thực nghiệm phù hợp.

### Câu 6
Giả sử tác tử đề xuất ghi đè tệp dữ liệu gốc để chuẩn hóa cột. Cách xử lý an toàn là gì?

A. Cho phép vì mục tiêu chuẩn hóa có vẻ hợp lý.  
B. Yêu cầu LLM tự hứa rằng sẽ khôi phục nếu có lỗi.  
C. Chặn ghi đè mặc định, tạo bản sao/đầu ra riêng và yêu cầu duyệt nếu cần sửa nguồn.  
D. Tắt nhật ký để tránh ghi dữ liệu nhạy cảm.  

**Đáp án:** C. **Giải thích:** Dữ liệu gốc cần được bảo vệ bằng quyền và quy trình; lời hứa của LLM không phải cơ chế khôi phục.

### Câu 7
Nêu hai thành phần của một nhật ký kiểm toán hữu ích và giải thích vai trò của chúng.

**Đáp án:** Nhật ký nên lưu lệnh thực thi cùng phiên bản công cụ để biết chính xác thao tác nào đã xảy ra. Nó cũng nên lưu tham chiếu dữ liệu và quyết định phê duyệt để người khác truy vết đầu vào và trách nhiệm kiểm soát.

## 12. Tóm tắt kiến thức
- Workflow nhiều bước có thể khuếch đại lỗi và làm hallucination khó phát hiện.
- Cấp quyền tối thiểu theo tác tử, công cụ, dữ liệu và từng bước.
- Sandbox, chính sách runtime và phê duyệt xử lý các rủi ro khác nhau.
- Giới hạn tài nguyên và bảo vệ dữ liệu cần được thiết kế trước khi chạy.
- Nhật ký kiểm toán lưu sự kiện thực tế; lời LLM rà soát không thay được kiểm soát thực thi.

## 13. Tài liệu tham khảo
- Hệ tác tử nghiên cứu khoa học với URSA
- The Universal Research and Scientific Agent
- Nguyên tắc đặc quyền tối thiểu
- Threat Modeling và kiểm soát truy cập
- Audit Logging và Data Minimization

## 14. Bài học tiếp theo
[Thiết kế đánh giá có thể tái lập](./05-thiet-ke-danh-gia-co-the-tai-lap.md) giúp biến các ranh giới an toàn thành quy trình đánh giá có thể kiểm tra và tái tạo.
