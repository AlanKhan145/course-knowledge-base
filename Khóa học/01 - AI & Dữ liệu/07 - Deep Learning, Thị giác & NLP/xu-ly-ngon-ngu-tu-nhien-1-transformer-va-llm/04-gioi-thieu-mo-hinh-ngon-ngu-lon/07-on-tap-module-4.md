---
id: "nlp-1--25"
title: "Ôn tập Module 4: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa khái niệm LLM, định dạng hội thoại, cách chọn mô hình và các tham số sinh văn bản để tự đánh giá mức độ nắm vững module."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "rlhf"]
objectives:
  - "Giải thích các thuật ngữ cốt lõi về LLM, hội thoại và sinh văn bản."
  - "So sánh kiến trúc, chat template và các yếu tố chọn mô hình."
  - "Tính giới hạn tổng token và bộ nhớ trọng số từ dữ kiện cho trước."
  - "Vận dụng temperature, top_p và do_sample để phân tích tình huống sinh."
prerequisites:
  - "Sinh văn bản với LLM: max_new_tokens, temperature và top_p"
assessment: true
---

# Ôn tập Module 4: thuật ngữ và đề kiểm tra
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý về năng lực và giới hạn của LLM với huấn luyện hội thoại, chat template, lựa chọn mô hình và sinh văn bản. Nắm được các mối liên hệ giúp bạn dự đoán cách một thiết lập ảnh hưởng tới phản hồi và phát hiện lỗi thường gặp.

## 1. Tổng quan

Module này bắt đầu từ câu hỏi LLM là gì, vì sao mô hình có thể hữu ích nhưng vẫn có thể trả lời sai. Sau đó, module giải thích cách tinh chỉnh và phản hồi của con người định hình hành vi hội thoại; cách biểu diễn lượt nói trong chuỗi; cách chọn mô hình theo tác vụ, kích thước, phiên bản hướng dẫn và độ dài ngữ cảnh; cuối cùng là cách kiểm soát việc sinh văn bản.

Bài ôn này đưa các chủ đề đó vào một bản đồ chung. Không cần nhớ tên gọi rời rạc: hãy tập trung vào quan hệ nhân quả. Mô hình dự đoán token tiếp theo; định dạng chuỗi làm rõ vai trò và lượt nói; tinh chỉnh dạy hành vi phản hồi; còn cấu hình sinh quyết định độ dài và mức đa dạng của đầu ra.

## 2. Mục tiêu học tập

- [ ] Giải thích LLM, RLHF, chat template và các thuật ngữ liên quan.
- [ ] Phân biệt các kiến trúc, vai trò tin nhắn và dấu mốc kết thúc lượt.
- [ ] Chọn mô hình dựa trên tác vụ, tài nguyên, context length và điều kiện truy cập.
- [ ] Tính toán giới hạn token, bộ nhớ trọng số và phân tích tham số lấy mẫu.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Mô hình ngôn ngữ lớn là gì: lợi ích, thách thức và phân loại](./01-llm-la-gi-loi-ich-va-thach-thuc.md) để phân biệt quy mô mô hình với năng lực tổng quát. Bài [RLHF: dạy mô hình giao tiếp từ phản hồi của con người](./02-rlhf-day-llm-giao-tiep.md) giúp nối tinh chỉnh với hành vi hội thoại.

Đọc lại [Đầu vào và đầu ra của LLM: định dạng chuỗi hội thoại](./03-dau-vao-dau-ra-va-dinh-dang-chuoi-hoi-thoai.md), [Mẫu hội thoại (chat template) của Blenderbot, Mistral, Gemma và LLaMA 3](./04-mau-hoi-thoai-chat-template-cua-cac-mo-hinh.md), và [Khung ra quyết định để chọn LLM](./05-khung-ra-quyet-dinh-chon-llm.md). Bài gần nhất là [Sinh văn bản với LLM: max_new_tokens, temperature và top_p](./06-sinh-van-ban-voi-llm.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["LLM dự đoán token"] --> B["Pretraining và SFT"]
B --> C["RLHF và xếp hạng phản hồi"]
C --> D["Chat template và lượt nói"]
D --> E["Chọn mô hình"]
E --> F["Sinh văn bản"]
F --> G["Độ dài và lấy mẫu"]
```

Pretraining dạy mô hình tiếp tục chuỗi theo ngữ cảnh; tinh chỉnh có giám sát và RLHF hướng phản hồi tới yêu cầu của con người. Mẫu hội thoại đánh dấu ai nói và nội dung nào được đưa vào ngữ cảnh. Khi chọn mô hình, cân nhắc tác vụ, phần cứng, phiên bản Instruct và độ dài ngữ cảnh. Khi sinh, giới hạn số token mới và điều chỉnh cách lấy mẫu. Các mảnh này liên quan nhưng không thay thế nhau: chat template không tự làm mô hình hiểu đúng, và temperature không sửa kiến thức sai.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **LLM** (mô hình ngôn ngữ lớn) | Mô hình ngôn ngữ có quy mô dữ liệu và tham số lớn, thường dựa trên Transformer; có thể hiểu và sinh văn bản phức tạp. | GPT sinh câu trả lời từ ngữ cảnh. |
| **AGI** (trí tuệ nhân tạo tổng quát) | Khái niệm về trí tuệ máy có năng lực tổng quát rộng; LLM hiện nay không đồng nghĩa với AGI. | Một LLM hữu ích vẫn có thể thất bại ở tác vụ mới. |
| **decoder-only** (chỉ bộ giải mã) | Kiến trúc sinh tiếp chuỗi từ các token đứng trước. | GPT là ví dụ họ mô hình decoder-only. |
| **tham số** (parameter) | Giá trị học được trong mô hình; số lượng lớn thường kéo theo yêu cầu tài nguyên cao hơn. | Tên mô hình có thể ghi 7B. |
| **SFT** (tinh chỉnh có giám sát) | Huấn luyện thêm trên ví dụ đầu vào và phản hồi mong muốn để mô hình học cách làm theo tác vụ. | Ví dụ hỏi đáp giúp mô hình tập trả lời. |
| **RLHF** (học tăng cường từ phản hồi con người) | Dùng đánh giá của con người về các phản hồi để định hướng hành vi mô hình. | Người đánh giá xếp hạng nhiều câu trả lời. |
| **reward model** (mô hình phần thưởng) | Mô hình học dự đoán mức độ ưu tiên/chất lượng từ các đánh giá, hỗ trợ tối ưu phản hồi. | Ước lượng phản hồi nào được ưa thích hơn. |
| **hallucination** (ảo tưởng) | Đầu ra nghe mạch lạc nhưng chứa thông tin bịa hoặc sai. | Mô hình tự tin nêu dữ kiện không có căn cứ. |
| **prompt template** (mẫu lời nhắc) | Khuôn định dạng lời nhắc để ghép chỉ dẫn và dữ liệu đầu vào nhất quán. | Chèn câu hỏi vào vị trí dành sẵn. |
| **chat template** (mẫu hội thoại) | Quy tắc mã hóa chuỗi tin nhắn và lượt hội thoại theo định dạng mô hình đã học. | Phân tách tin nhắn user với assistant. |
| **role** (vai trò) | Nhãn cho biết ai đang nói trong một tin nhắn. | user hoặc assistant. |
| **content** (nội dung) | Phần văn bản hay dữ liệu của tin nhắn. | “Thủ đô của Pháp là gì?” |
| **generation prompt** (tiền tố sinh) | Phần mở đầu báo cho mô hình biết vị trí và vai trò cần tiếp tục sinh. | Tiêu đề assistant ở cuối chuỗi. |
| **token đặc biệt** (special token) | Token có chức năng cấu trúc như bắt đầu tin nhắn, kết thúc lượt hoặc đánh dấu vai trò. | Dấu kết thúc lượt assistant. |
| **Instruct** (phiên bản làm theo chỉ dẫn) | Phiên bản đã được tinh chỉnh để xử lý yêu cầu, hội thoại hoặc tác vụ theo hướng dẫn. | Chọn biến thể Instruct cho chatbot. |
| **context length** (độ dài ngữ cảnh) | Số token đầu vào và ngữ cảnh mà mô hình có thể xử lý trong một lần. | Ngữ cảnh dài hơn chứa được nhiều lịch sử hơn. |
| **max_position_embeddings** (số vị trí tối đa) | Trường cấu hình thường dùng để biểu thị giới hạn vị trí/token của kiến trúc. | Kiểm tra trong config.json. |
| **Access Token** (mã truy cập) | Thông tin xác thực tài khoản dùng để truy cập tài nguyên được cấp quyền. | Đọc từ biến môi trường, không ghi thẳng vào mã. |
| **max_new_tokens** (số token mới tối đa) | Giới hạn số token mô hình được phép sinh thêm sau đầu vào. | Đầu vào 75 token, giới hạn 10 thì tổng tối đa 85. |
| **do_sample** (bật lấy mẫu) | Tùy chọn bật chọn token theo phân phối xác suất thay vì luôn chọn theo cách xác định. | Bật để có thể nhận câu trả lời khác nhau. |
| **temperature** (nhiệt độ) | Điều chỉnh độ tập trung của phân phối xác suất khi lấy mẫu; thấp hơn làm phân phối nhọn hơn. | 0.5 thường làm lựa chọn tập trung hơn. |
| **top_p** (lấy mẫu hạt nhân) | Chọn token trong tập nhỏ nhất có tổng xác suất đạt ngưỡng p. | Với p=0.625, token xác suất 0.625 đủ ngưỡng một mình. |

## 6. Ví dụ minh họa

**Câu về độ dài hội thoại:** nếu các lượt đầu lần lượt có 300 token và lượt tiếp theo làm chuỗi thành 330 token, hãy so với giới hạn context length. Cộng token của toàn chuỗi được đưa vào, không chỉ đếm tin nhắn mới. Nếu giới hạn nhỏ hơn tổng đó, cần rút gọn lịch sử hoặc chọn thiết lập/mô hình có ngữ cảnh phù hợp; nếu không, yêu cầu vượt khả năng xử lý.

**Câu về top_p:** giả sử hai token có xác suất lần lượt là 0.625 và 0.375, với top_p=0.625. Xếp token theo xác suất giảm dần rồi cộng từ trên xuống: token đầu tiên đã đạt ngưỡng, nên tập ứng viên chỉ cần token đó. Không cộng ngưỡng với số phần trăm theo cách nhân; top_p là khối lượng xác suất tích lũy.

**Câu về temperature:** nhiệt độ 0.5 làm phân phối nhọn hơn so với mức cao hơn, vì vậy token vốn có xác suất lớn càng được ưu tiên. Điều này không bảo đảm câu trả lời đúng. Loại phương án nói “nhiệt độ thấp bổ sung kiến thức” vì nhiệt độ chỉ tác động lựa chọn token, không cập nhật trọng số hay kiểm chứng sự thật.

## 7. Những lỗi thường gặp

- **LLM và AGI:** LLM có thể thể hiện năng lực đáng kể nhưng không vì thế mà là trí tuệ tổng quát ở mọi lĩnh vực.
- **Pretraining và SFT:** pretraining học tiếp tục văn bản; SFT dạy phản hồi theo ví dụ và yêu cầu cụ thể.
- **SFT và RLHF:** SFT dùng phản hồi mẫu; trong RLHF, con người đánh giá/xếp hạng các phản hồi để mô hình được định hướng theo sở thích.
- **role và content:** role cho biết người nói; content là phần nội dung của tin nhắn.
- **prompt template và chat template:** mẫu lời nhắc tổ chức đầu vào tác vụ; chat template mã hóa cấu trúc vai trò và lượt hội thoại theo định dạng mô hình.
- **max_new_tokens và context length:** tham số đầu giới hạn phần sinh thêm; context length giới hạn tổng ngữ cảnh mô hình tiếp nhận.
- **temperature và top_p:** một tham số làm thay đổi độ tập trung phân phối; tham số kia giới hạn tập ứng viên theo xác suất tích lũy.
- **mạch lạc và đúng:** câu trôi chảy vẫn có thể hallucination; cần kiểm tra các khẳng định quan trọng.
- **độ lớn và phù hợp:** mô hình lớn hơn thường đòi hỏi nhiều tài nguyên và có thể chậm hơn; chọn theo nhu cầu, không theo kích thước đơn thuần.

> [!TIP] Mẹo
> Khi gặp một câu hỏi cấu hình, hãy hỏi lần lượt: mô hình có đúng định dạng hội thoại không, tổng token có nằm trong giới hạn không, và cơ chế lấy mẫu có phù hợp mục tiêu không?

## 8. Câu hỏi ôn tập

### Câu 1

Đặc điểm chính của mô hình decoder-only là gì?

A. Sinh token tiếp theo dựa trên các token đứng trước.  
B. Chỉ mã hóa câu đầu vào thành một vector cố định rồi dừng.  
C. Chia input và output thành hai mạng độc lập, không dùng chung ngữ cảnh.  
D. Chỉ hoạt động khi có người đánh giá từng token trong lúc sinh.  

**Đáp án:** A. **Giải thích:** decoder-only tiếp tục chuỗi theo ngữ cảnh trước đó. Các lựa chọn B và C mô tả sai hoặc giản lược kiến trúc; D nhầm RLHF với suy luận.

### Câu 2

LLM nào sau đây là AGI theo định nghĩa trong module?

A. Mọi LLM có hàng tỷ tham số đều là AGI.  
B. Chưa thể kết luận LLM hiện nay là AGI chỉ từ việc chúng có năng lực hữu ích.  
C. Chỉ mô hình chạy trên cụm GPU mới là AGI.  
D. Mô hình có thể trò chuyện mạch lạc chắc chắn là AGI.  

**Đáp án:** B. **Giải thích:** LLM hữu ích và mạnh không đồng nghĩa đã đạt AGI. Quy mô, phần cứng hay độ trôi chảy không đủ để xác lập kết luận đó.

### Câu 3

Trong SFT, mô hình được huấn luyện chủ yếu như thế nào?

A. Chỉ nhận danh sách token đặc biệt, không có phản hồi mẫu.  
B. Người dùng chọn mô hình theo số lượt tải, rồi mô hình tự đổi trọng số khi suy luận.  
C. Học từ các ví dụ đầu vào và phản hồi mong muốn để làm quen với tác vụ.  
D. Xóa toàn bộ kiến thức pretraining trước khi trả lời.  

**Đáp án:** C. **Giải thích:** SFT tiếp tục huấn luyện bằng ví dụ có giám sát. Các lựa chọn còn lại mô tả không đúng mục tiêu hoặc cơ chế của SFT.

### Câu 4

Trong RLHF, người đánh giá xếp hạng bốn phản hồi theo thứ tự C > B > A > D. Kết luận nào phù hợp?

A. Mô hình phải xuất đúng bốn câu trả lời trong mọi lần sử dụng.  
B. Bản xếp hạng là phản hồi giúp định hướng chất lượng tương đối giữa các câu trả lời.  
C. Dữ liệu pretraining bị thay thế hoàn toàn bằng câu trả lời C.  
D. Thứ tự xếp hạng cho biết xác suất token của C là 100%.  

**Đáp án:** B. **Giải thích:** Xếp hạng cho biết phản hồi nào được ưu tiên trong nhóm được đánh giá. Nó không ép đầu ra tương lai thành một câu cố định, cũng không cho biết xác suất tuyệt đối.

### Câu 5

Đâu là cách phân biệt đúng giữa role và content?

A. role là văn bản câu trả lời; content là tên mô hình.  
B. role và content đều luôn là token kết thúc.  
C. role cho biết ai nói; content chứa phần nội dung tin nhắn.  
D. role chỉ tồn tại trong kiến trúc encoder-decoder.  

**Đáp án:** C. **Giải thích:** role là nhãn người nói, còn content là nội dung. Chúng là thành phần khái niệm của tin nhắn, không bị giới hạn như các lựa chọn khác.

### Câu 6

Vì sao dùng chat template đúng với mô hình lại quan trọng?

A. Nó giúp biểu diễn vai trò và ranh giới lượt theo định dạng mô hình đã học.  
B. Nó bảo đảm mọi thông tin mô hình sinh ra đều chính xác.  
C. Nó làm context length tăng vô hạn mà không cần tài nguyên.  
D. Nó thay thế bước token hóa bằng cách gửi nguyên văn cho mô hình.  

**Đáp án:** A. **Giải thích:** chat template giúp mã hóa cấu trúc hội thoại quen thuộc với mô hình. Nó không bảo đảm đúng sự thật, không tăng giới hạn ngữ cảnh và đầu vào vẫn được token hóa.

### Câu 7

Giả sử một mô hình có 7B tham số, lưu trọng số ở 16 bit. Ước lượng dung lượng thập phân chỉ cho trọng số là bao nhiêu, nếu lấy 2 byte mỗi tham số?

A. 7 GB.  
B. 70 GB.  
C. 140 GB.  
D. 14 GB.  

**Đáp án:** D. **Giải thích:** Tính tay: 7 tỷ × 2 byte = 14 tỷ byte, xấp xỉ 14 GB theo cách tính thập phân. Đây chỉ là ước lượng bộ nhớ trọng số, chưa tính phần phục vụ suy luận/huấn luyện.

### Câu 8

Giả sử mô hình có 70B tham số và mỗi tham số chiếm 2 byte. Ước lượng dung lượng trọng số là bao nhiêu?

A. 140 GB.  
B. 70 GB.  
C. 14 GB.  
D. 280 GB.  

**Đáp án:** A. **Giải thích:** Tính tay: 70 tỷ × 2 byte = 140 tỷ byte, xấp xỉ 140 GB. Con số không bao gồm bộ nhớ phụ trợ và không phải yêu cầu GPU hoàn chỉnh.

### Câu 9

Giả sử sau ba lượt hội thoại, chuỗi đưa vào có tổng cộng 300 token. Lượt bốn làm tổng này thành 330 token. Nhận định nào đúng?

A. Lượt bốn chỉ có 30 token trong mọi trường hợp, vì tổng tăng 30.  
B. Tổng ngữ cảnh mới là 330 token; cần so với context length của mô hình.  
C. Context length chỉ tính token ở lượt assistant cuối cùng.  
D. max_new_tokens tự động bỏ qua toàn bộ lịch sử hội thoại.  

**Đáp án:** B. **Giải thích:** Dữ kiện cho tổng 330 token sau lượt bốn. Phải so tổng chuỗi thực tế với giới hạn; mức tăng không nhất thiết bằng độ dài riêng của tin nhắn nếu có phần định dạng bổ sung.

### Câu 10

Có hai token với xác suất 0.625 và 0.375. Nếu top_p=0.625, tập ứng viên tối thiểu theo quy tắc tích lũy gồm gì?

A. Cả hai token vì phải cộng thành 1.  
B. Chỉ token có xác suất 0.375.  
C. Token có xác suất 0.625.  
D. Không token nào vì tổng xác suất thấp hơn 1.  

**Đáp án:** C. **Giải thích:** Token xác suất cao nhất đã đạt ngưỡng tích lũy 0.625. Vì vậy token còn lại không cần được đưa vào tập tối thiểu.

### Câu 11

Đúng hay sai: giảm temperature xuống 0.5 làm phân phối xác suất nhọn hơn, nhưng không tự bổ sung kiến thức cho mô hình.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Temperature tác động độ tập trung của lựa chọn token; nó không huấn luyện thêm hay xác minh sự thật.

### Câu 12

Giả sử một nhóm cần chatbot trả lời chỉ dẫn và chạy trong giới hạn phần cứng vừa phải. Họ nên ưu tiên xem xét điều gì khi chọn mô hình?

A. Chọn mô hình lớn nhất bất kể tài nguyên, vì số tham số quyết định mọi mặt chất lượng.  
B. Chọn bản Instruct phù hợp, kiểm tra kích thước, context length và điều kiện truy cập.  
C. Chọn bản nền tảng bất kỳ vì mọi mô hình đều mặc định được tinh chỉnh hội thoại.  
D. Chỉ xét tên dòng mô hình, không cần xem yêu cầu phần cứng.  

**Đáp án:** B. **Giải thích:** Phiên bản Instruct phù hợp mục tiêu làm theo yêu cầu; kích thước và context length liên quan tài nguyên và ngữ cảnh, còn điều kiện truy cập có thể giới hạn tải mô hình. Kích thước đơn thuần không quyết định mọi tiêu chí.

### Câu 13

Giả sử ứng dụng dùng chat template không tương thích với mô hình và phản hồi có cấu trúc vai trò lẫn lộn. Cách xử lý hợp lý nhất là gì?

A. Kiểm tra và dùng định dạng hội thoại tương ứng với mô hình, rồi thử lại đầu vào.  
B. Tăng temperature lên mức cao để mô hình tự sửa mọi lỗi cấu trúc.  
C. Tăng max_new_tokens để bỏ qua phần đầu vào sai định dạng.  
D. Xóa role và content khỏi mọi tin nhắn.  

**Đáp án:** A. **Giải thích:** Sai mẫu có thể khiến ranh giới tin nhắn và vai trò không rõ; cần dùng đúng định dạng. Temperature và độ dài đầu ra không khắc phục lỗi cấu trúc đầu vào.

### Câu 14

Giả sử cùng một truy vấn cho đầu ra khác nhau ở mỗi lần chạy. Nguyên nhân nào cần kiểm tra trước?

A. Mô hình chắc chắn đã đổi kiến thức giữa các lần chạy.  
B. Context length luôn tự chọn token ngẫu nhiên.  
C. Có thể đã bật lấy mẫu bằng do_sample, cùng với cấu hình như temperature hoặc top_p.  
D. Chat template buộc đầu ra phải khác nhau.  

**Đáp án:** C. **Giải thích:** Khi bật lấy mẫu, mô hình có thể chọn token khác nhau từ phân phối. Khác biệt không tự chứng minh trọng số đổi; cần xem cấu hình sinh.

### Câu 15

Giả sử mã Python chứa trực tiếp Access Token. Người viết nên làm gì?

A. Đưa mã lên kho công khai để nhiều người kiểm tra token.  
B. Giữ nguyên token nhưng chỉ đổi tên biến cho khó nhận ra.  
C. Đặt token trong chat template để mô hình tự bảo vệ.  
D. Thu hồi token đã lộ và đọc thông tin xác thực từ biến môi trường.  

**Đáp án:** D. **Giải thích:** Token đã lộ cần được thu hồi/thay thế; mã nên lấy bí mật từ biến môi trường thay vì ghi cố định. Đổi tên biến không làm token an toàn.

### Câu 16

Nêu ngắn gọn hai khác biệt giữa max_new_tokens và context length.

**Đáp án:** max_new_tokens giới hạn số token mới được sinh; context length giới hạn lượng token mô hình xử lý trong ngữ cảnh. Tổng đầu vào và đầu ra cần nằm trong giới hạn mô hình.

### Câu 17

Nêu hai rủi ro khi dùng LLM và một cách giảm tác động của chúng.

**Đáp án:** LLM có thể tự tin nói sai hoặc bịa thông tin, và việc triển khai có thể tốn kém, khó vận hành. Có thể kiểm tra các khẳng định quan trọng, chọn mô hình theo yêu cầu thực tế và thử nghiệm quy trình trước khi triển khai rộng.

## 9. Tóm tắt kiến thức

- LLM thường dự đoán token tiếp theo; năng lực hữu ích không đồng nghĩa với AGI.
- SFT dùng ví dụ phản hồi; RLHF đưa đánh giá của con người vào quá trình định hướng phản hồi.
- role, content và token đặc biệt biểu diễn cấu trúc tin nhắn; chat template phải phù hợp mô hình.
- Chọn mô hình theo tác vụ, kích thước, phiên bản Instruct, context length và điều kiện truy cập.
- max_new_tokens giới hạn token sinh thêm; context length xét tổng ngữ cảnh.
- do_sample, temperature và top_p điều chỉnh cách chọn token, không bảo đảm đầu ra đúng.
- Câu trả lời mạch lạc vẫn có thể chứa hallucination; cần đánh giá nội dung theo ngữ cảnh sử dụng.

## 10. Bài học tiếp theo

Tiếp tục với [Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ](../05-chuan-bi-huan-luyen-llm/01-do-dai-chuoi-sequence-length.md). Bài tiếp theo nối giới hạn ngữ cảnh với chi phí bộ nhớ và lựa chọn thiết lập khi chuẩn bị huấn luyện.
