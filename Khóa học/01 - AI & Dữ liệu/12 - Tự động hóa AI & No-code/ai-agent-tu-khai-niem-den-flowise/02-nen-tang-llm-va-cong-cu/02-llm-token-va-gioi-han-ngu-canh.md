---
id: "agent-fw--06"
title: "LLM, token và giới hạn ngữ cảnh"
description: "Giải thích cách LLM xử lý token, được huấn luyện và bị giới hạn bởi cửa sổ ngữ cảnh để bạn chọn mô hình phù hợp cho agent."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "llm", "token"]
objectives:
  - "Giải thích LLM, trọng số và chương trình chạy mô hình."
  - "Mô tả các giai đoạn huấn luyện LLM và phân biệt mô hình mở với mô hình đóng."
  - "Giải thích token, token ID và giới hạn cửa sổ ngữ cảnh."
  - "Vận dụng giới hạn ngữ cảnh để chọn cách đưa thông tin vào agent."
prerequisites:
  - "Tác nhân AI và mô hình điều phối với công nhân"
assessment: true
---

# LLM, token và giới hạn ngữ cảnh

> [!SUMMARY] Tóm tắt nhanh
> Mô hình ngôn ngữ lớn dự đoán và tạo văn bản bằng cách xử lý token trong một cửa sổ ngữ cảnh có giới hạn. Hiểu các giới hạn này giúp bạn chọn mô hình, chia thông tin và thiết kế agent đáng tin cậy hơn.

## 1. Tổng quan

Ở bài [Tác nhân AI và mô hình điều phối với công nhân](./01-tac-nhan-ai-va-mo-hinh-dieu-phoi-voi-cong-nhan.md), bạn đã thấy agent có thể giao việc cho mô hình và công cụ. Mô hình ngôn ngữ lớn (LLM) là thành phần tạo phản hồi, nhưng nó không đọc văn bản như con người và cũng không giữ mọi thông tin mãi mãi. Bài này giải thích cấu tạo khái quát của LLM, cách huấn luyện, token và cửa sổ ngữ cảnh. Đây là nền tảng để hiểu việc gọi công cụ và đưa tri thức vào agent ở các bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích LLM, trọng số và chương trình chạy mô hình.
- [ ] Mô tả các giai đoạn huấn luyện LLM và phân biệt mô hình mở với mô hình đóng.
- [ ] Giải thích token, token ID và giới hạn cửa sổ ngữ cảnh.
- [ ] Vận dụng giới hạn ngữ cảnh để chọn cách đưa thông tin vào agent.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước [Tác nhân AI và mô hình điều phối với công nhân](./01-tac-nhan-ai-va-mo-hinh-dieu-phoi-voi-cong-nhan.md), nơi giới thiệu vai trò của agent và các thành phần phối hợp. Hai khái niệm cần nhớ: mô hình nhận đầu vào rồi sinh đầu ra; prompt là phần chỉ dẫn và dữ liệu được đưa vào yêu cầu đó. Nếu chưa quen thuật ngữ, các mục dưới đây giải thích đủ để bạn tự học.

## 4. Thử đoán trước

1. Nếu gửi cho mô hình một tài liệu dài hơn cửa sổ ngữ cảnh, điều gì có thể xảy ra?
2. Mô hình nhìn thấy chữ viết trực tiếp hay một biểu diễn số?
3. Vì sao hai agent trong cùng một hệ thống có thể dùng hai mô hình khác nhau?

## 5. Kiến thức cốt lõi

### 5.1. LLM làm gì?

**Large Language Model** (mô hình ngôn ngữ lớn, viết tắt LLM) là hệ thống học máy được huấn luyện trên lượng lớn văn bản để dự đoán phần tiếp theo của chuỗi. Phần tiếp theo thường được mô tả là “từ kế tiếp”, nhưng đơn vị thực tế là token, có thể ngắn hơn hoặc dài hơn một từ. Qua việc dự đoán nhiều lần, mô hình có thể trả lời câu hỏi, viết văn bản, tạo mã và tương tác bằng ngôn ngữ tự nhiên.

Trong một hệ thống agent, LLM thường là bộ phận suy luận và tạo phản hồi trung tâm, gần giống “hệ điều hành” theo cách nói ví von. Tuy nhiên, bản thân LLM không phải toàn bộ agent: agent còn có thể cần chỉ dẫn, bộ nhớ, công cụ và quy trình điều phối.

Một cách nhìn triển khai đơn giản gồm hai phần:

- **Parameters** (tham số hay trọng số): các con số đã được học, thường lưu trong một hoặc nhiều tệp lớn.
- **Runtime** (môi trường/chương trình chạy): mã và thư viện nạp trọng số, thực hiện phép tính để tạo đầu ra. Có thể được viết bằng Python, C/C++ hoặc công nghệ khác; nó không nhất thiết chỉ gồm vài trăm dòng mã.

Theo tài liệu khóa học, LLaMA 2-70B có 70 tỷ tham số; tài liệu cũng minh họa dữ liệu huấn luyện 10 TB và tệp trọng số khoảng 140 GB. Đây là ví dụ cụ thể, không phải quy luật nén áp dụng cho mọi mô hình. Runtime đôi khi có thể được minh họa bằng chương trình Python/C ngắn, thậm chí khoảng 500 dòng trong một cách triển khai tối giản; các runtime thực tế thường gồm thư viện và nhiều thành phần hơn. Trọng số không phải tệp ZIP chứa nguyên văn toàn bộ tri thức huấn luyện. Chúng là những giá trị số mã hóa các mẫu mà mô hình đã học. Vì vậy, mô hình có thể tạo ra câu trả lời sai dù câu trả lời nghe trôi chảy.\n\n> [!NOTE] Đọc số liệu cẩn thận\n> Các con số 10 TB, 140 GB, 70 tỷ tham số và khoảng 500 dòng là ví dụ được nêu trong tài liệu khóa học. Kích thước tệp và độ phức tạp runtime phụ thuộc kiến trúc, định dạng, lượng tử hóa và cách triển khai; không nên hiểu trọng số là bản nén trực tiếp của toàn bộ dữ liệu huấn luyện.

### 5.2. Huấn luyện và các họ mô hình

**Pretraining** (huấn luyện trước) dạy mô hình dự đoán token tiếp theo trên lượng dữ liệu lớn, thường cần nhiều tài nguyên tính toán. Kết quả là mô hình có khả năng tiếp nối và tạo ngôn ngữ tổng quát.

**Fine-tuning** (tinh chỉnh) tiếp tục huấn luyện trên dữ liệu được chọn để điều chỉnh hành vi, định dạng hoặc năng lực cho mục đích cụ thể. Có thể dùng ví dụ hỏi–đáp, nhưng số lượng ví dụ không cố định ở khoảng 100.000; chi phí và quy trình tùy phương pháp, dữ liệu và mô hình.

Sau đó có thể dùng **reinforcement learning** (học tăng cường) hoặc phương pháp tối ưu hóa dựa trên phản hồi để khuyến khích đầu ra phù hợp hơn. Việc người dùng bấm thích hoặc không thích không tự động làm trọng số đổi ngay trong mọi dịch vụ; phản hồi có thể được thu thập và dùng trong quy trình huấn luyện riêng.

Tên mô hình thay đổi theo thời gian. Một số họ phổ biến được nhắc đến trong tài liệu khóa học gồm GPT-4 Omni, Claude 3.5 Sonnet, Gemini, LLaMA 2/3, Mistral, Gemma, NeuralSeek, DeepSeek và Command R. Phiên bản và khả năng cung cấp có thể đổi. Có thể chọn LLM khác nhau cho các agent khác nhau: tác vụ cần tốc độ, chi phí, quyền riêng tư, khả năng suy luận hoặc ngôn ngữ khác nhau có thể cần lựa chọn khác nhau.

### 5.3. Mô hình mở và mô hình đóng

**Open-weight model** (mô hình có trọng số công khai) cho phép tải trọng số trong những điều kiện giấy phép cụ thể. Một số mô hình có thể chạy trên máy riêng, kể cả ngoại tuyến nếu phần cứng và phần mềm đáp ứng. Người dùng có thể tùy biến hoặc tinh chỉnh khi giấy phép và tài nguyên cho phép. Điều này giúp dữ liệu có thể ở lại máy, nhưng không tự động bảo đảm an toàn: cách lưu, quyền truy cập và cấu hình vẫn quan trọng.

**Closed model** (mô hình đóng) thường được dùng qua trang web hoặc API của nhà cung cấp; người dùng không tải được trọng số gốc. Cách này giảm gánh nặng vận hành mô hình tại chỗ, nhưng cần kết nối dịch vụ và phải cân nhắc điều khoản, quyền riêng tư cũng như phụ thuộc nhà cung cấp. “Open-source” đôi khi được dùng rộng trong giao tiếp; hãy kiểm tra giấy phép và mức độ công khai thực tế thay vì mặc định mọi thành phần đều mở.

| Tiêu chí | Mô hình có trọng số công khai | Mô hình đóng qua dịch vụ |
|---|---|---|
| Truy cập | Có thể tải trọng số theo giấy phép | Thường dùng qua web hoặc API |
| Chạy ngoại tuyến | Có thể, nếu máy đủ khả năng | Thường không |
| Kiểm soát dữ liệu | Có thể xử lý tại máy riêng | Dữ liệu đi qua dịch vụ theo cấu hình |
| Trách nhiệm vận hành | Người dùng lo phần cứng, cập nhật | Nhà cung cấp vận hành hạ tầng |

### 5.4. Token và token ID

**Token** là đơn vị văn bản mà mô hình xử lý. Token có thể là một từ, một phần của từ, dấu câu hoặc cụm ký tự. **Tokenization** (tách văn bản thành token) phụ thuộc bộ mã hóa của mô hình, nên không có quy tắc “mỗi từ bằng một token”. Theo ước lượng trong tài liệu khóa học, một từ tiếng Anh trung bình khoảng 4 ký tự và xấp xỉ một token; đây chỉ là quy tắc gần đúng.

Ví dụ “What can I eat today?” được ghi là 5 token trong tài liệu khóa học, tương ứng cách tách mỗi từ thành một token. Từ “Invisible” có thể được tách thành 2 token, còn dấu chấm “.” cũng có thể là token riêng. Cách tách chính xác phụ thuộc tokenizer.

Mỗi token được ánh xạ thành **token ID** (mã số token). Mô hình xử lý chuỗi mã số đó, tính xác suất cho token tiếp theo rồi tạo tiếp chuỗi. Do đó, hai câu có độ dài ký tự tương tự có thể tiêu tốn số token khác nhau.

### 5.5. Cửa sổ ngữ cảnh

**Context window** (cửa sổ ngữ cảnh) là lượng token tối đa mô hình có thể tiếp nhận hoặc xử lý trong một lượt, thường bao gồm chỉ dẫn, lịch sử hội thoại, tài liệu đưa vào và phần đầu ra dự kiến. **Token limit** (giới hạn token) là giới hạn liên quan đến lượng token đó. Khi yêu cầu vượt giới hạn, hệ thống có thể từ chối, cắt bớt nội dung hoặc loại bỏ phần cũ; không nên hiểu rằng mô hình luôn tự “quên” theo một cách duy nhất.

Theo các con số được nêu trong tài liệu khóa học, ví dụ gồm GPT-4 Turbo/Omni khoảng 128.000 token, Claude 3.5 Sonnet khoảng 200.000, các mô hình LLaMA hoặc Mistral nhỏ khoảng 4.000–16.000, và một số mô hình khác khoảng 2 triệu. Đây là số tham khảo phụ thuộc phiên bản, cấu hình và cách nhà cung cấp tính đầu vào/đầu ra; không phải thông số hiện hành bảo đảm cho mọi biến thể.

```mermaid
flowchart LR
A["Prompt và tài liệu"] --> B["Tokenizer"]
B --> C["Chuỗi token ID"]
C --> D["Mô hình trong cửa sổ ngữ cảnh"]
D --> E["Token đầu ra"]
E --> F["Văn bản phản hồi"]
```

### 5.6. Transformer và attention

**Transformer** (kiến trúc Transformer) là kiến trúc mạng nơ-ron phổ biến làm nền cho nhiều LLM. Các lớp mạng sử dụng trọng số để xử lý chuỗi và dự đoán token tiếp theo. Cơ chế **attention** (chú ý) giúp mô hình cân nhắc quan hệ giữa các phần trong ngữ cảnh, chẳng hạn liên hệ đại từ “nó” với vật được nhắc trước đó. Attention không đồng nghĩa với trí nhớ vô hạn: mô hình vẫn chịu giới hạn cửa sổ và có thể bỏ sót chi tiết.

## 6. Giải thích chi tiết

Vì sao cửa sổ ngữ cảnh quan trọng? Mỗi lần agent gửi yêu cầu, nó phải chọn lượng thông tin nào sẽ đi cùng prompt. Nếu cuộc trò chuyện, chỉ dẫn và tài liệu cộng lại vượt giới hạn, hệ thống phải xử lý phần dư theo một cách nào đó. Ngay cả khi vừa đủ, đưa quá nhiều nội dung không liên quan cũng làm việc tìm đúng chi tiết khó hơn và tốn ngân sách token.

Vì thế, khi xử lý truyện dài, mô hình có thể không còn thấy những đoạn cũ nếu lịch sử bị cắt hoặc chỉ một phần được giữ lại. Kết quả có thể là mâu thuẫn với tên nhân vật hay sự kiện trước đó. Giải pháp thường là lưu các dữ kiện quan trọng thành bản tóm tắt hoặc truy xuất đúng đoạn cần thiết, thay vì gửi toàn bộ lịch sử mỗi lần.

> [!TIP] Ước lượng token
> Trước khi gửi tài liệu dài, hãy dùng tokenizer hoặc công cụ đếm token tương ứng với mô hình. Dự trù chỗ cho chỉ dẫn, lịch sử và câu trả lời; số ký tự không thay thế chính xác cho số token.

> [!WARNING] Đừng tin con số cũ
> Giới hạn thay đổi theo phiên bản mô hình và sản phẩm. Kiểm tra tài liệu của mô hình đang cấu hình; bảng trên chỉ là các ví dụ được ghi trong tài liệu khóa học.

> [!NOTE] Cửa sổ không phải bộ nhớ
> Cửa sổ ngữ cảnh là phần thông tin có mặt trong một lượt xử lý. Bộ nhớ của ứng dụng có thể lưu thông tin ngoài lượt đó rồi chọn đưa lại vào prompt sau.

## 7. Ví dụ minh họa

Giả sử một agent hỗ trợ biên tập truyện có cửa sổ tối đa 8.000 token. Người dùng gửi chỉ dẫn 500 token, lịch sử 2.000 token, bản thảo 6.000 token và muốn nhận câu trả lời 1.000 token.

1. Cộng nhu cầu: 500 + 2.000 + 6.000 + 1.000 = 9.500 token (tính tay).
2. So với giới hạn 8.000, yêu cầu vượt 1.500 token (tính tay).
3. Không nên gửi nguyên trạng. Có thể rút lịch sử xuống 800 token và chỉ lấy 4.000 token bản thảo quanh cảnh cần biên tập. Tổng dự kiến là 500 + 800 + 4.000 + 1.000 = 6.300 token (tính tay).
4. Giữ thêm khoảng trống để sai số đếm và hướng dẫn phụ không đẩy yêu cầu quá giới hạn. Hãy kiểm tra bằng tokenizer thực tế.

Lý do là mô hình chỉ có thể xử lý lượng token nằm trong giới hạn. Tóm tắt và chọn đoạn liên quan giúp giữ được thông tin cần thiết mà không giả định mô hình nhớ toàn bộ bản thảo.

## 8. Thực hành

**Đề bài:** Một agent cần đọc chỉ dẫn 700 token, lịch sử 1.400 token, tài liệu 5.200 token và dự kiến trả lời 900 token. Cửa sổ mô hình là 8.000 token. Hãy tính tổng, xác định có vượt giới hạn không, rồi đề xuất một cách giảm đầu vào mà vẫn giữ mục tiêu.

- [ ] Cộng bốn phần token.
- [ ] So sánh kết quả với giới hạn.
- [ ] Đề xuất giữ lại thông tin liên quan hoặc tóm tắt phần dư.
- [ ] Nêu vì sao cần chừa chỗ cho câu trả lời.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tổng là 700 + 1.400 + 5.200 + 900 = 8.200 token (tính tay), vượt giới hạn 200 token. Có thể rút gọn lịch sử hoặc chỉ đưa các đoạn tài liệu liên quan, rồi kiểm tra lại số token. Cần tính cả câu trả lời dự kiến vì đầu ra cũng sử dụng ngân sách của lượt xử lý.

</details>

## 9. Những lỗi thường gặp

- **Nhầm LLM với agent** — LLM tạo và xử lý ngôn ngữ; agent là hệ thống có thể kết hợp LLM với chỉ dẫn, bộ nhớ, công cụ và điều phối.
- **Nhầm token với từ** — một từ có thể thành nhiều token, và dấu câu cũng có thể là token; hãy dùng tokenizer phù hợp.
- **Nhầm trọng số với kho văn bản nguyên bản** — trọng số là các giá trị đã học, không phải bản sao có thể tra cứu đầy đủ mọi dữ liệu huấn luyện.
- **Nhầm cửa sổ ngữ cảnh với trí nhớ dài hạn** — cửa sổ áp dụng cho lượt xử lý; bộ nhớ ứng dụng cần lưu và đưa thông tin trở lại riêng.

## 10. Giải thích bằng lời của bạn

1. LLM dự đoán phần tiếp theo của đầu vào bằng cách nào?
2. Trọng số khác chương trình chạy mô hình ở điểm nào?
3. Token ID giúp giải thích vì sao độ dài văn bản không luôn cho biết chính xác số token ra sao?
4. Bạn sẽ làm gì khi agent cần xử lý tài liệu dài hơn cửa sổ ngữ cảnh?

## 11. Câu hỏi ôn tập

### Câu 1

LLM thường được huấn luyện trước để thực hiện nhiệm vụ nền tảng nào?

A. Dự đoán token tiếp theo trong chuỗi văn bản.  
B. Lưu nguyên văn mọi trang dữ liệu vào một kho tra cứu.  
C. Chạy mọi công cụ bên ngoài mà không cần chương trình điều phối.  
D. Bảo đảm mọi câu trả lời đều đúng sau một lượt sinh.  

**Đáp án:** A. **Giải thích:** Pretraining thường tối ưu khả năng dự đoán token tiếp theo; nó không biến trọng số thành kho văn bản nguyên bản, không tự cung cấp mọi công cụ và không bảo đảm câu trả lời đúng.

### Câu 2

Trong cách nhìn triển khai khái quát, thành phần nào chứa các giá trị đã học của mô hình?

A. Tokenizer, vốn chuyển văn bản thành đơn vị phù hợp.  
B. Trọng số mô hình, thường lưu trong các tệp tham số.  
C. Runtime, nơi thực hiện phép tính để sinh đầu ra.  
D. Cửa sổ ngữ cảnh, vốn giới hạn lượng đầu vào một lượt.  

**Đáp án:** B. **Giải thích:** Trọng số chứa các giá trị đã học. Runtime vận hành chúng, tokenizer xử lý biểu diễn văn bản, còn cửa sổ ngữ cảnh đặt giới hạn cho lượt xử lý.

### Câu 3

Phát biểu nào mô tả token chính xác nhất?

A. Mỗi token luôn tương ứng chính xác với một từ hoàn chỉnh.  
B. Token chỉ là ký tự dấu câu được mô hình xử lý riêng.  
C. Token có thể là từ, phần từ, dấu câu hoặc cụm ký tự.  
D. Token là một câu trả lời hoàn chỉnh do mô hình tạo ra.  

**Đáp án:** C. **Giải thích:** Token có nhiều độ dài và dạng khác nhau tùy tokenizer; nó không nhất thiết trùng với từ hay câu.

### Câu 4

Trong một lượt, chỉ dẫn dùng 600 token, lịch sử 1.200 token, tài liệu 3.000 token và đầu ra dự kiến 700 token. Cửa sổ có giới hạn 5.000 token. Kết luận nào đúng?

A. Tổng 4.800 token, nên vượt 200 token.  
B. Tổng 5.500 token, nên không thể xử lý.  
C. Tổng 4.800 token, còn thấp hơn giới hạn 200 token.  
D. Tổng 3.600 token vì không tính phần đầu ra.  

**Đáp án:** B. **Giải thích:** Tính tay, tổng là 600 + 1.200 + 3.000 + 700 = 5.500 token, vượt giới hạn 5.000 token.

### Câu 5

Phát biểu nào đúng về mô hình có trọng số công khai và mô hình đóng (chọn nhiều)?

A. Mô hình có trọng số công khai luôn được phép dùng cho mọi mục đích.  
B. Một số mô hình có trọng số công khai có thể chạy tại máy riêng nếu đủ tài nguyên.  
C. Mô hình đóng thường được dùng qua web hoặc API của nhà cung cấp.  
D. Chạy mô hình tại máy riêng tự động loại bỏ mọi rủi ro bảo mật.  

**Đáp án:** B, C. **Giải thích:** Khả năng chạy tại chỗ còn tùy tài nguyên và giấy phép; mô hình đóng thường được truy cập qua dịch vụ. Trọng số công khai không đồng nghĩa giấy phép không giới hạn, và chạy tại chỗ vẫn cần bảo vệ hệ thống.

### Câu 6

Đúng hay sai: Nếu người dùng bấm thích một câu trả lời, trọng số của mọi dịch vụ LLM lập tức được cập nhật.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phản hồi có thể được thu thập và dùng trong quy trình riêng; lượt đánh giá không tự động cập nhật trọng số ngay ở mọi dịch vụ.

### Câu 7

Một mô hình có cửa sổ ngữ cảnh giới hạn có thể xử lý cả cuộc trò chuyện vô hạn mà không cần bỏ bớt hoặc chọn lọc thông tin. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cửa sổ có giới hạn. Hệ thống cần chọn, rút gọn hoặc truy xuất thông tin phù hợp khi lịch sử dài.

### Câu 8

Vì sao một agent xử lý truyện dài có thể trả lời sai chi tiết đã xuất hiện từ lâu? Hãy nêu một cách giảm vấn đề.

**Đáp án:** Nếu phần truyện cũ không còn nằm trong cửa sổ ngữ cảnh, mô hình có thể không được cung cấp chi tiết đó trong lượt hiện tại. Có thể tóm tắt dữ kiện quan trọng hoặc truy xuất đoạn liên quan rồi đưa lại vào prompt.

## 12. Tóm tắt kiến thức

- LLM dự đoán token tiếp theo; nó là một thành phần có thể dùng trong agent, không phải toàn bộ agent.
- Trọng số chứa các giá trị đã học, còn runtime nạp và vận hành mô hình.
- Pretraining tạo năng lực tổng quát; fine-tuning và phương pháp dựa trên phản hồi có thể điều chỉnh hành vi.
- Token và token ID là biểu diễn mà mô hình xử lý; một từ không luôn bằng một token.
- Cửa sổ ngữ cảnh giới hạn lượng thông tin một lượt và thay đổi theo mô hình, phiên bản.
- Mô hình có trọng số công khai có thể hỗ trợ chạy tại chỗ; mô hình đóng thường dùng qua dịch vụ, với các đánh đổi khác nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”.
- Large Language Models
- Transformer Architecture
- Tokenization và Context Window

## 14. Bài học tiếp theo

Tiếp tục với [Function calling: để mô hình dùng công cụ](./03-function-calling-de-mo-hinh-dung-cong-cu.md) để tìm hiểu cách mô hình yêu cầu agent thực hiện hành động qua công cụ.
