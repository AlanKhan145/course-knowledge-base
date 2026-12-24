---
id: "agent-fw--17"
title: "Agent tìm khách hàng tiềm năng và gửi email"
description: "Thiết kế agent Flowise tìm thông tin khách hàng tiềm năng, tạo profile và soạn email cá nhân hóa có bước rà soát trước khi dùng."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "lead-generation", "function-calling"]
objectives:
  - "Giải thích được vai trò của Function Calling và Supervisor trong luồng tìm lead."
  - "Thiết kế được ba worker InternetSearcher, ProfileWriter và EmailWriter cùng công cụ phù hợp."
  - "Viết prompt có đầu vào, đầu ra và giới hạn kiểm chứng thông tin cho từng worker."
  - "Kiểm thử luồng, xác định lỗi credentials hoặc ghi tệp, và rà soát email trước khi sử dụng."
prerequisites:
  - "Agent chiến lược mạng xã hội và prompt engineering"
assessment: true
---

# Agent tìm khách hàng tiềm năng và gửi email

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn dựng agent nhiều worker trong Flowise để tìm thông tin lead trên web, viết profile và soạn email. Luồng có thể lưu bản nháp vào tệp, còn người dùng cần kiểm chứng thông tin và duyệt nội dung trước khi gửi.

## 1. Tổng quan

Khi cần tiếp cận một khách hàng tiềm năng, người làm kinh doanh thường phải tìm hiểu người đó, chọn thông tin liên quan rồi viết email phù hợp. Một LLM có thể hỗ trợ cả chuỗi việc này nếu được kết nối với công cụ tìm kiếm và ghi tệp. Trong Flowise, ta chia việc cho Supervisor và ba worker chuyên trách thay vì giao một prompt dài cho một mô hình. Đây là bước tiếp theo sau khi đã thực hành thiết kế prompt cho agent; trọng tâm ở đây là phối hợp công cụ, dữ liệu và đầu ra.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của Function Calling và Supervisor trong luồng tìm lead.
- [ ] Thiết kế được ba worker InternetSearcher, ProfileWriter và EmailWriter cùng công cụ phù hợp.
- [ ] Viết prompt có đầu vào, đầu ra và giới hạn kiểm chứng thông tin cho từng worker.
- [ ] Kiểm thử luồng, xác định lỗi credentials hoặc ghi tệp, và rà soát email trước khi sử dụng.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Agent chiến lược mạng xã hội và prompt engineering](./02-agent-chien-luoc-mang-xa-hoi-va-prompt-engineering.md), nhất là cách nêu vai trò, nhiệm vụ và định dạng đầu ra trong prompt. Cần nhớ **API** (giao diện để phần mềm yêu cầu dịch vụ khác thực hiện việc) và **credential** (thông tin xác thực được lưu trong cấu hình an toàn). Flowise có thể thay đổi tên nút theo phiên bản; các bước dưới đây bám theo cách bố trí được mô tả và có thể cần đối chiếu giao diện đang dùng.

## 4. Thử đoán trước

1. Vì sao cần một worker tìm kiếm riêng thay vì yêu cầu EmailWriter tự tìm mọi thứ?
2. Nếu công cụ tìm kiếm trả về hai người trùng tên, agent nên làm gì trước khi viết profile?
3. Ghi email ra tệp có đồng nghĩa email đã được gửi cho người nhận không?

## 5. Kiến thức cốt lõi

### 5.1. Function Calling nối mô hình với công cụ

**Function Calling** (gọi hàm hoặc công cụ) là cách mô hình đề xuất một thao tác có cấu trúc để ứng dụng thực thi. Chẳng hạn, InternetSearcher có thể yêu cầu Search API tìm tên người. Mô hình không tự có quyền truy cập web chỉ vì prompt nói “hãy tìm”; Flowise cần nối worker với công cụ và credential tương ứng. Kết quả từ công cụ quay lại để mô hình tóm tắt hoặc chuyển tiếp.

**Lead** (khách hàng tiềm năng) trong bài là người được nghiên cứu để chuẩn bị một liên hệ phù hợp. Tên đơn lẻ chưa đủ định danh: “Andrew Karpathy” có thể dẫn đến hồ sơ khác nhau hoặc dữ liệu cũ. Agent cần giữ nguồn tham khảo, phân biệt điều đã thấy với điều suy đoán, và báo thiếu dữ liệu thay vì tự lấp chỗ trống.

### 5.2. Supervisor phân chia công việc

**Supervisor** (bộ điều phối) nhận yêu cầu và giao nhiệm vụ cho worker. Mỗi **worker** (tác nhân chuyên trách) có một vai trò hẹp: InternetSearcher tìm dữ kiện, ProfileWriter tổ chức dữ kiện thành profile, EmailWriter soạn bản nháp. Cách chia này giúp dễ kiểm tra từng bước và sửa prompt đúng chỗ.

~~~mermaid
flowchart TD
A["Tên lead"] --> B["Supervisor"]
B --> C["InternetSearcher"]
C --> D["Search API SerpAPI"]
C --> E["ProfileWriter"]
E --> F["EmailWriter"]
F --> G["Write File lưu bản nháp"]
~~~

Luồng mong muốn là tìm kiếm, tổng hợp, rồi soạn email. Supervisor cần nói rõ thứ tự và dữ liệu nào phải chuyển qua mỗi bước; nếu chỉ ghi “hãy xử lý lead”, worker có thể trả kết quả thiếu hoặc lặp việc.

### 5.3. Công cụ và cấu hình

**SerpAPI** là dịch vụ tìm kiếm web được dùng trong ví dụ để truy vấn các nguồn như Google, GitHub, Wikipedia hoặc blog cá nhân. Ghi chú cấu hình nêu hạn mức miễn phí 2.500 query; đây là con số theo tài liệu khóa học và có thể thay đổi theo chính sách dịch vụ. **Write File** là công cụ tích hợp của Flowise để ghi nội dung ra tệp cục bộ. Nó không phải công cụ gửi email.

Agent cũng cần một **Chat Model** (mô hình hội thoại) như OpenAI Chat, ví dụ gpt-4o hoặc gpt-4o-mini, cùng OpenAI API credential. Thiết lập mẫu dùng Temperature 0.4 để đầu ra tương đối ổn định nhưng vẫn linh hoạt. Tên model, node, vị trí credential và khả năng công cụ tùy phiên bản. Khóa API phải đặt trong Credentials hoặc biến môi trường, không đưa vào prompt hay tệp đầu ra.

| Thành phần | Nhiệm vụ | Đầu ra cần kiểm tra |
|---|---|---|
| InternetSearcher | Truy vấn web qua Search API | Dữ kiện, nguồn và mức độ chắc chắn |
| ProfileWriter | Tóm tắt dữ kiện thành profile | Đoạn mô tả có căn cứ, không bịa |
| EmailWriter | Soạn email cá nhân hóa | Bản nháp phù hợp mục đích, chưa tự gửi |
| Write File | Lưu nội dung trên máy | Đường dẫn và nội dung tệp |

### 5.4. Prompt cần ràng buộc đầu ra

Prompt cho InternetSearcher nên yêu cầu nơi từng làm việc, dự án hoặc mục tiêu hiện tại, và thông tin nổi bật trong hai năm gần đây. Gợi ý tìm trên GitHub, X (Twitter), Wikipedia và blog cá nhân; các nền tảng này là hướng tìm, không đảm bảo kết quả đúng. Có thể yêu cầu JSON hoặc danh sách gạch đầu dòng, kèm nguồn và ngày nếu công cụ trả về.

ProfileWriter có thể viết khoảng 200 từ theo ghi chú cấu hình, nhưng chỉ dựa trên kết quả InternetSearcher. EmailWriter có thể mở đầu bằng lời ghi nhận công việc gần đây, nêu mong muốn hợp tác hoặc xin việc, rồi cảm ơn và để thông tin liên hệ. Tránh khẳng định thân quen, thành tích hoặc sở thích nếu dữ liệu không chứng minh. Lời khen nên cụ thể và có thể kiểm tra, không tâng bốc chung chung.

## 6. Giải thích chi tiết

Tìm kiếm web và viết email là hai việc có rủi ro khác nhau. Kết quả tìm kiếm có thể cũ, trùng tên, hoặc do bên thứ ba đăng lại. ProfileWriter không biến dữ kiện yếu thành sự thật chỉ bằng cách viết trôi chảy. Nên giữ tham chiếu nguồn ở dạng tên trang hoặc tiêu đề để người dùng mở kiểm tra, đồng thời gắn nhãn “chưa xác minh” khi cần.

> [!WARNING] Rà soát trước
> Một email được cá nhân hóa có thể gây hiểu nhầm nếu dựa trên nhầm người hoặc thông tin riêng tư không phù hợp. Hãy kiểm tra danh tính, căn cứ của từng chi tiết và mục đích liên hệ trước khi dùng bản nháp; gửi thật cần một bước phê duyệt của con người.

Write File chỉ lưu nội dung vào đường dẫn đã cấu hình. Ví dụ C:\flowise\emails\lead_email.txt là đường dẫn mẫu, không bảo đảm thư mục tồn tại trên máy khác. Cần kiểm tra quyền ghi, thư mục cha và cách đặt tên để tránh ghi đè bản nháp cũ. Nếu muốn tích hợp dịch vụ gửi email thật, cần công cụ/API riêng, quyền phù hợp và cơ chế xác nhận; không suy ra việc gửi từ việc tệp đã được ghi.

> [!TIP] Kiểm tra từng chặng
> Chạy thử với một tên, quan sát kết quả Search API, profile, email và tệp. Khi đầu ra sai, xác định lỗi bắt đầu ở công cụ, prompt worker hay cách Supervisor chuyển dữ liệu; sửa một chỗ rồi thử lại.

Thứ tự worker cũng là một phần của chất lượng. Nếu EmailWriter chạy trước ProfileWriter, nó thiếu ngữ cảnh. Supervisor prompt nên diễn đạt rõ: giao tên lead cho InternetSearcher; chuyển kết quả tìm được cho ProfileWriter; chuyển profile cùng yêu cầu mục đích liên hệ cho EmailWriter. Từng worker cần nhận đúng đầu vào thay vì chỉ biết tên lead ban đầu.

## 7. Ví dụ minh họa

Giả sử một nhóm tuyển dụng muốn soạn email mời một người tên Andrew Karpathy trao đổi về cơ hội công việc. Tên này chỉ là đầu vào thử nghiệm, không phải xác nhận danh tính hay thông tin thực tế về một người cụ thể.

1. Tạo Agent Flow mới, đặt tên Search & Mail Agent. Thêm Supervisor và ba worker: InternetSearcher, ProfileWriter, EmailWriter. Kết nối Supervisor đến từng worker.
2. Thêm ToolCalling Chat Model, chọn OpenAI Chat như gpt-4o, đặt credential trong Credentials và Temperature 0.4. Kết nối model vào Supervisor và cả ba worker.
3. Nối Search API vào InternetSearcher, chọn SerpAPI credential. Prompt yêu cầu tìm nơi làm việc, dự án hiện tại và thông tin nổi bật gần đây; trả kết quả dạng bullet hoặc JSON có nguồn. Nếu tìm thấy nhiều hồ sơ, yêu cầu nêu dấu hiệu phân biệt và dừng để người dùng chọn.
4. Nối Write File vào EmailWriter và đặt đường dẫn phù hợp, chẳng hạn C:\flowise\emails\lead_email.txt. ProfileWriter nhận kết quả đã tìm và viết khoảng 200 từ; nếu thiếu dữ kiện thì nói rõ phần thiếu.
5. Trong Supervisor Additional parameters, mô tả tuần tự ba bước. EmailWriter soạn lời chào, ghi nhận một công việc đã kiểm chứng, nêu lời mời trao đổi, cảm ơn và để chỗ cho thông tin liên hệ của người gửi. Worker lưu bản nháp.
6. Lưu flow, mở biểu tượng Chat và nhập Andrew Karpathy. Quan sát log: InternetSearcher gọi SerpAPI, ProfileWriter tạo profile, EmailWriter tạo nội dung và Write File lưu tệp. Đọc lại profile và email, so từng chi tiết với kết quả tìm kiếm; không gửi nếu danh tính hoặc dữ kiện chưa rõ.

## 8. Thực hành

Tự thiết kế flow cho một lead giả định trong bối cảnh tuyển dụng hoặc hợp tác. Không cần dùng tên người thật. Viết prompt ngắn cho ba worker, khai báo đầu ra có nguồn, rồi mô tả cách kiểm tra bản nháp.

- [ ] Nêu tên flow, ba worker và hướng kết nối từ Supervisor.
- [ ] Gắn Search API với InternetSearcher và Write File với EmailWriter.
- [ ] Viết prompt yêu cầu ProfileWriter chỉ dùng dữ liệu đã tìm.
- [ ] Định nghĩa tiêu chí dừng khi trùng tên hoặc dữ liệu không đủ.
- [ ] Ghi rõ bước con người duyệt email trước khi dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý có Supervisor điều phối InternetSearcher → ProfileWriter → EmailWriter. InternetSearcher trả bullet có nguồn và đánh dấu điểm chưa chắc; ProfileWriter tạo profile khoảng 200 từ chỉ từ các bullet đó; EmailWriter viết bản nháp theo mục đích đã nêu rồi lưu vào tệp. Nếu chưa phân biệt được người cần tìm, worker trả câu hỏi làm rõ thay vì tiếp tục viết. Người dùng mở tệp, xác minh chi tiết và chỉnh sửa trước khi gửi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Function Calling với mô hình tự truy cập Internet** — Function Calling cần công cụ được nối và credential hợp lệ; prompt đơn thuần không cấp quyền web.
- **Nhầm Write File với gửi email** — Write File tạo hoặc cập nhật tệp cục bộ; gửi thư cần dịch vụ và công cụ gửi riêng.
- **Nhầm profile trôi chảy với profile chính xác** — văn phong tốt không chứng minh dữ kiện; đối chiếu từng khẳng định với nguồn.
- **Nhầm tên người với định danh duy nhất** — cần thêm dấu hiệu như tổ chức hoặc lĩnh vực, nếu không thì dừng và hỏi lại.

## 10. Giải thích bằng lời của bạn

1. Function Calling giúp worker thực hiện việc gì, và điều kiện nào phải có để công cụ chạy?
2. Ba worker trong luồng chia sẻ công việc ra sao?
3. Vì sao đầu ra InternetSearcher nên giữ nguồn và dấu hiệu chưa chắc chắn?
4. Trước khi dùng email được lưu ra tệp, bạn sẽ kiểm tra những gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong flow tìm lead, worker nào phù hợp nhất để gọi SerpAPI và thu thập dữ kiện web?

A. InternetSearcher  
B. ProfileWriter  
C. EmailWriter  
D. Supervisor chỉ viết lời chào  

**Đáp án:** A. **Giải thích:** InternetSearcher được giao tìm dữ kiện bằng Search API; ProfileWriter tổng hợp, EmailWriter viết email, còn Supervisor điều phối.

### Câu 2

Vai trò chính của Supervisor trong luồng ba worker là gì?

A. Tự thay thế mọi credential của các worker  
B. Điều phối thứ tự và chuyển kết quả giữa các worker  
C. Gửi thư trực tiếp dù chưa có công cụ gửi  
D. Bảo đảm kết quả tìm kiếm luôn chính xác  

**Đáp án:** B. **Giải thích:** Supervisor giao việc và truyền đầu ra theo luồng. Nó không tự cấp credential, không tạo công cụ gửi thư và không bảo đảm tính đúng của dữ liệu web.

### Câu 3

Trong cấu hình mẫu, công cụ nào được nối với EmailWriter để lưu email?

A. Search API  
B. Python Interpreter  
C. Write File  
D. Calculator  

**Đáp án:** C. **Giải thích:** Write File ghi email ra tệp cục bộ; Search API phục vụ tìm web, hai công cụ còn lại không thuộc luồng lưu email này.

### Câu 4

Chọn nhiều nhận định phù hợp khi thiết kế prompt cho InternetSearcher.

A. Nêu các loại dữ kiện cần tìm như nơi làm việc và dự án hiện tại  
B. Yêu cầu biến mọi kết quả tìm được thành sự thật chắc chắn  
C. Cho phép trả về JSON hoặc danh sách bullet  
D. Bỏ qua khả năng trùng tên để flow chạy nhanh hơn  

**Đáp án:** A, C. **Giải thích:** Nêu trường thông tin và định dạng giúp kết quả dễ chuyển tiếp. Không được nâng dữ liệu chưa xác minh thành sự thật hoặc bỏ qua rủi ro trùng danh tính.

### Câu 5

Đúng hay sai: Khi Write File lưu email thành công, email đó đã được gửi tới người nhận.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Write File lưu nội dung vào tệp. Gửi email cần công cụ hoặc dịch vụ gửi thư riêng và thông tin người nhận.

### Câu 6

Flowise báo không ghi được tệp. Những kiểm tra nào phù hợp? (chọn nhiều)

A. Xác nhận thư mục đích tồn tại  
B. Kiểm tra quyền ghi của tiến trình vào thư mục  
C. Đổi tên EmailWriter thành InternetSearcher  
D. Xác nhận đường dẫn cấu hình đúng với môi trường đang chạy  

**Đáp án:** A, B, D. **Giải thích:** Thư mục, quyền ghi và đường dẫn là các nguyên nhân trực tiếp thường cần kiểm tra. Đổi tên worker không sửa quyền truy cập tệp.

### Câu 7

Nêu hai biện pháp giúp hạn chế email cá nhân hóa dựa trên nhầm người hoặc dữ kiện sai. **Đáp án:** Yêu cầu InternetSearcher trả nguồn và dấu hiệu phân biệt danh tính, đồng thời dừng để người dùng làm rõ khi có nhiều hồ sơ trùng tên. Trước khi sử dụng, người dùng đối chiếu các chi tiết trong email với nguồn và duyệt bản nháp.

## 12. Tóm tắt kiến thức

- Function Calling cho phép mô hình yêu cầu công cụ thực hiện thao tác khi Flowise đã nối tool và credential.
- Supervisor điều phối InternetSearcher, ProfileWriter và EmailWriter theo thứ tự tìm, tổng hợp, soạn.
- SerpAPI hỗ trợ tìm kiếm web; Write File lưu email ra tệp cục bộ, không gửi thư.
- Prompt tốt nêu nhiệm vụ, dữ liệu đầu vào, định dạng và cách xử lý dữ liệu thiếu hoặc trùng tên.
- Kiểm chứng nguồn và duyệt bản nháp trước khi sử dụng giúp giảm lỗi và liên hệ không phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- Function calling
- Flowise Agent Flows và Tools
- SerpAPI Search API
- Nguyên tắc xác minh thông tin và bảo vệ dữ liệu cá nhân

## 14. Bài học tiếp theo

Tiếp tục với [Agent tính toán với Python interpreter và lưu tệp](./04-agent-tinh-toan-voi-python-interpreter-va-luu-tep.md) để tìm hiểu cách giao phép tính và xử lý tệp cho công cụ chuyên biệt.
