---
id: "nlp-1--23"
title: "Khung ra quyết định để chọn LLM"
description: "Sau bài này, bạn có thể lọc và so sánh LLM theo tác vụ, tài nguyên, khả năng làm theo hướng dẫn, ngữ cảnh và điều kiện truy cập."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "chon-mo-hinh"]
objectives:
  - "Giải thích cách dùng tác vụ và lượt tải để khám phá mô hình trên Hugging Face Model Hub."
  - "So sánh dòng mô hình, kích thước, phiên bản Instruct và độ dài ngữ cảnh theo nhu cầu."
  - "Ước lượng bộ nhớ dành cho trọng số và nhận biết các giới hạn tài nguyên khi chọn mô hình."
  - "Mô tả cách kiểm tra điều kiện truy cập và tải mô hình được cấp phép an toàn."
prerequisites:
  - "Mẫu hội thoại (chat template) của Blenderbot, Mistral, Gemma và LLaMA 3"
assessment: true
---

# Khung ra quyết định để chọn LLM
> [!SUMMARY] Tóm tắt nhanh
> Chọn LLM bằng cách bắt đầu từ tác vụ, rồi đối chiếu khả năng làm theo chỉ dẫn, kích thước, ngữ cảnh, phần cứng và điều kiện truy cập. Quyết định có căn cứ giúp giảm thời gian, chi phí và công sức triển khai.

## 1. Tổng quan
Có rất nhiều mô hình sinh văn bản, nhưng một mô hình nổi tiếng chưa chắc phù hợp với ứng dụng của bạn. Chọn sai có thể khiến mô hình chạy quá chậm, vượt bộ nhớ hoặc không làm theo yêu cầu. Bài này nằm sau phần định dạng hội thoại và mẫu chat; ta chuyển từ cách gửi đầu vào sang câu hỏi nên dùng mô hình nào. Khung dưới đây biến việc chọn mô hình thành một chuỗi câu hỏi có thể kiểm tra.

## 2. Mục tiêu học tập
- [ ] Giải thích cách lọc và sắp xếp mô hình trên Hugging Face Model Hub.
- [ ] So sánh bốn yếu tố chính ảnh hưởng đến lựa chọn LLM.
- [ ] Ước lượng bộ nhớ trọng số và nêu rõ các khoản bộ nhớ còn thiếu.
- [ ] Trình bày quy trình truy cập và tải mô hình có điều khoản.

## 3. Kiến thức cần chuẩn bị
Đọc [Mẫu hội thoại (chat template) của Blenderbot, Mistral, Gemma và LLaMA 3](./04-mau-hoi-thoai-chat-template-cua-cac-mo-hinh.md) để nhớ rằng mỗi mô hình có thể dùng cấu trúc hội thoại riêng. Hai điều cần nhớ: tác vụ sinh văn bản cần mô hình có khả năng sinh; và văn bản đầu vào được tokenizer biến thành token trước khi mô hình xử lý.

## 4. Thử đoán trước
1. Nếu hai mô hình cùng sinh văn bản, yếu tố nào quyết định mô hình có làm theo yêu cầu trò chuyện tốt hơn?
2. Lượt tải cao có chứng minh một mô hình phù hợp với dữ liệu của bạn không?
3. Mô hình có ngữ cảnh đủ dài có chắc chạy vừa trên GPU của bạn không?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ mục tiêu và Model Hub
**Hugging Face Model Hub** là nơi duyệt các mô hình. Có thể lọc theo tác vụ **Text Generation** (sinh văn bản) để tập trung vào mô hình được huấn luyện cho việc tạo văn bản. Sau đó có thể sắp xếp theo **Most downloaded** (lượt tải nhiều nhất) để xem mô hình được cộng đồng sử dụng phổ biến.

GPT-2 vẫn phổ biến dù đã cũ; LLaMA 3, Mistral và Phi là các ví dụ về dòng mô hình hiện đại. Lượt tải là một tín hiệu khám phá, không phải phép đo chất lượng cho trường hợp của bạn. Hãy đưa ứng viên vào thử nghiệm với dữ liệu và yêu cầu thực tế.

### 5.2. Bốn yếu tố trong khung quyết định

| Yếu tố | Câu hỏi cần trả lời | Tác động |
|---|---|---|
| Dòng mô hình | Cộng đồng, hệ sinh thái và mô hình nào phù hợp để thử? | Ảnh hưởng tài liệu tham khảo, hỗ trợ và lựa chọn biến thể. |
| Kích thước | Có bao nhiêu tham số, phần cứng có đủ RAM/VRAM không? | Mô hình lớn thường nặng hơn và phản hồi chậm hơn. |
| Phiên bản Instruct | Mô hình có được tinh chỉnh để làm theo chỉ dẫn không? | Quan trọng với trợ lý, trò chuyện và tác vụ theo yêu cầu. |
| Độ dài ngữ cảnh | Có thể đưa vào bao nhiêu token trong một lượt? | Chi phối lượng văn bản mô hình có thể xử lý cùng lúc và bộ nhớ cần dùng. |
| Điều kiện truy cập | Có cần chấp thuận điều khoản hay xác thực tài khoản không? | Quyết định khả năng tải và phạm vi sử dụng được phép. |

**Dòng mô hình** như LLaMA, Phi, Gemma gần giống chọn một họ sản phẩm: danh tiếng và cộng đồng có thể ảnh hưởng đến việc bạn tìm tài liệu, nhưng không thay thế kiểm thử. **Kích thước mô hình** thường được biểu thị bằng số tham số, với B nghĩa là tỷ tham số. Ví dụ, LLaMA 3 có biến thể 8B hoặc 70B; Phi-3 Mini thực tế có 3,8B tham số.

**Phiên bản Instruct** là biến thể được tinh chỉnh để xử lý tác vụ, trò chuyện và tuân thủ yêu cầu người dùng. Tên có thể chứa `instruct`, `-IT` hoặc `chat`. Mô hình nền ban đầu chủ yếu học quy luật ngôn ngữ; không nên mặc định rằng nó sẽ hiểu và làm theo yêu cầu như một trợ lý.

**Độ dài ngữ cảnh** (**context length**, số token tối đa có thể xử lý trong một lượt) cần đủ cho cả hướng dẫn, lịch sử hội thoại và tài liệu. Một số tên mô hình có ký hiệu như 4K hoặc 8K; cần xác nhận bằng cấu hình. Trong `config.json`, trường thường được kiểm tra là `max_position_embeddings`.

### 5.3. Nhìn nhanh bộ nhớ trọng số
Với trọng số 16 bit, cách ước lượng đơn giản là khoảng hai byte cho mỗi tham số. Tính tay theo các ví dụ trong khóa: 8B × 2 byte xấp xỉ 16 GB; 3,8B × 2 byte xấp xỉ 7,6 GB; 70B × 2 byte xấp xỉ 140 GB. Đây chỉ là bộ nhớ của trọng số, không phải tổng VRAM cần thiết khi chạy.

### 5.4. Cây chọn ứng viên

```mermaid
flowchart TD
    A["Bắt đầu từ tác vụ"] --> B["Có GPU nhỏ?"]
    B -->|"Có"| C["Ưu tiên kích thước vừa tài nguyên"]
    B -->|"Không"| D["So sánh thêm các kích thước"]
    C --> E["Cần làm theo hướng dẫn?"]
    D --> E
    E -->|"Có"| F["Chọn biến thể Instruct"]
    E -->|"Không"| G["Thử mô hình phù hợp tác vụ"]
    F --> H["Cần ngữ cảnh dài?"]
    G --> H
    H -->|"Có"| I["Xác minh giới hạn ngữ cảnh"]
    H -->|"Không"| J["Kiểm tra điều khoản và thử nghiệm"]
    I --> J
```

Sơ đồ tạo thứ tự kiểm tra, không tự chọn ra một tên mô hình thắng cuộc. Hãy loại ứng viên không đáp ứng ràng buộc cứng trước, rồi đánh giá chất lượng trên ví dụ đại diện.

## 6. Giải thích chi tiết
### 6.1. Kích thước, tốc độ và giới hạn ước lượng
Tham số càng nhiều thường đồng nghĩa trọng số chiếm nhiều bộ nhớ hơn. Khi phải nạp một mô hình vượt khả năng phần cứng, việc triển khai khó khăn hoặc không thể thực hiện theo cấu hình dự kiến. Mô hình lớn cũng thường nặng và chậm hơn, dù tốc độ thực tế còn tùy phần cứng, kiểu số, độ dài đầu vào và cách phục vụ.

Ước lượng 16 bit ở trên giúp sàng lọc, không phải cam kết mức VRAM tối thiểu. Khi sinh văn bản, bộ nhớ còn dành cho trạng thái trung gian và bộ nhớ đệm của token; khi xử lý nhiều yêu cầu, nhu cầu còn tăng. Ngược lại, kỹ thuật nén hoặc lượng tử hóa có thể thay đổi mức sử dụng bộ nhớ nhưng không nằm trong phép tính đơn giản này.

> [!WARNING] Chừa bộ nhớ
> Đừng chọn mô hình chỉ vì phép tính trọng số vừa khít VRAM. Hãy chừa chỗ cho đầu vào, sinh token, bộ nhớ đệm và phần chi phí của thư viện; kiểm tra bằng chính cấu hình triển khai.

### 6.2. Ngữ cảnh không đồng nghĩa chất lượng
Giới hạn ngữ cảnh cho biết lượng token có thể đưa vào cùng lúc, không bảo đảm mô hình hiểu đúng mọi chi tiết trong văn bản dài. Tài liệu càng dài cũng làm tăng lượng dữ liệu phải xử lý và có thể tăng bộ nhớ lẫn thời gian. Với yêu cầu dài, cần xem cấu hình thật thay vì suy ra chắc chắn từ tên biến thể.

Có thể đọc cấu hình qua Transformers. Lần chạy đầu cần cài thư viện cần thiết và tải cấu hình/mô hình về; không dán khóa truy cập vào mã.

```python
import os
from huggingface_hub import login
from transformers import AutoConfig

login(token=os.environ["HF_TOKEN"])
config = AutoConfig.from_pretrained("ten-mo-hinh")
print(config.max_position_embeddings)
```

Tên `ten-mo-hinh` là chỗ thay bằng định danh mô hình bạn được phép truy cập. Trường cấu hình giúp xác minh giới hạn vị trí, nhưng cần đọc tài liệu của mô hình để hiểu đúng cách họ công bố giới hạn ngữ cảnh.

### 6.3. Điều khoản và xác thực
Một số mô hình, chẳng hạn LLaMA 3, yêu cầu người dùng đồng ý điều khoản trước khi tải. Sau khi được cấp quyền, người dùng có thể tạo **Access Token** (mã truy cập) trong Account Settings và dùng thông tin xác thực đó khi tải. Token phải có loại quyền phù hợp; cất token trong biến môi trường như `HF_TOKEN`, không ghi trực tiếp vào mã hay chia sẻ công khai.

Trong Python, `huggingface_hub.login(token=...)` đăng nhập phiên làm việc. Sau đó các lệnh `from_pretrained()` mới có thể tải những mô hình mà tài khoản được cấp phép. Việc tải được không tự động đồng nghĩa với quyền sử dụng cho mọi mục đích: giấy phép/điều khoản xác định phạm vi sử dụng, vì vậy cần đọc kỹ trước khi triển khai, nhất là trong sản phẩm thương mại.

> [!TIP] Thử trên dữ liệu
> Lượt tải giúp tìm ứng viên nhanh. Hãy soạn vài đầu vào đại diện cho công việc thật, kiểm tra câu trả lời, độ trễ và mức dùng tài nguyên trước khi quyết định.

### 6.4. Phổ biến không phải phù hợp
Sắp xếp theo Most downloaded là cách mở đầu thuận tiện. GPT-2 vẫn có nhiều lượt tải dù đã cũ, còn LLaMA 3, Mistral và Phi là các ví dụ hiện đại. Tuy nhiên, lượt tải phản ánh mức độ phổ biến chứ không chứng minh mô hình phù hợp với ngôn ngữ, định dạng đầu vào, yêu cầu riêng tư hay giới hạn máy của bạn.

## 7. Ví dụ minh họa
Giả sử bạn xây trợ lý nội bộ chạy trên máy có 24 GB VRAM. Bạn muốn mô hình trả lời theo hướng dẫn và đôi lúc đọc tài liệu dài. Chọn theo từng bước:

1. **Lọc tác vụ:** bắt đầu với Text Generation vì ứng dụng cần tạo câu trả lời.
2. **Xác định hành vi:** vì cần trợ lý làm theo yêu cầu, ưu tiên tìm biến thể Instruct, chat hoặc IT.
3. **Sàng lọc kích thước:** theo ước lượng trọng số 16 bit, 8B cần khoảng 16 GB chỉ cho trọng số, còn 70B khoảng 140 GB. Như vậy 70B không phù hợp với giới hạn VRAM đã nêu; 8B là ứng viên để thử nhưng vẫn cần chừa bộ nhớ chạy.
4. **Kiểm tra ngữ cảnh:** so độ dài đầu vào dự kiến với cấu hình, bao gồm cả nội dung tài liệu và hội thoại.
5. **Kiểm tra quyền:** xem điều khoản, hoàn tất chấp thuận nếu cần, tạo token thích hợp và tải mô hình được cấp phép.
6. **Thử nghiệm:** đưa các câu hỏi nội bộ đại diện vào, so câu trả lời và tài nguyên sử dụng. Không kết luận chỉ từ tên dòng mô hình hay lượt tải.

Các con số 8B, 70B và mức bộ nhớ nêu trên là ví dụ tính tay từ kích thước và trọng số 16 bit. Dung lượng chạy thực tế phụ thuộc phiên bản mô hình, thư viện, phần cứng và cấu hình.

## 8. Thực hành
Giả sử bạn đang chọn mô hình cho ba yêu cầu độc lập: (1) trợ lý nội bộ trên máy có 24 GB VRAM; (2) xử lý tài liệu dài khoảng 20.000 token; (3) ứng dụng cần chạy nhanh trên máy yếu. Điền bảng dưới đây cho từng trường hợp. Không cần kết luận tên một mô hình cụ thể; hãy ghi tiêu chí cần ưu tiên và điều phải xác minh.

| Yêu cầu | Dòng/tác vụ cần khảo sát | Kích thước và phần cứng | Instruct | Ngữ cảnh | Truy cập và bước thử |
|---|---|---|---|---|---|
| Trợ lý nội bộ, 24 GB VRAM | Text Generation | Ưu tiên ứng viên vừa bộ nhớ; nhớ phần trọng số không phải toàn bộ VRAM | Cần | Kiểm tra độ dài hội thoại và tài liệu | Đọc điều khoản, thử câu hỏi nội bộ |
| Tài liệu khoảng 20.000 token | Text Generation hoặc tác vụ phù hợp đầu ra | Cân nhắc bộ nhớ khi đầu vào dài | Tùy mục tiêu có cần làm theo yêu cầu | Phải xác minh cấu hình đủ dài | Thử tài liệu đại diện và kiểm tra chất lượng |
| Chạy nhanh trên máy yếu | Text Generation | Ưu tiên mô hình nhỏ hơn, đo trên máy đích | Chọn nếu ứng dụng cần làm theo chỉ dẫn | Chỉ cần đủ độ dài đầu vào thực tế | Kiểm tra quyền và tốc độ trên máy đích |

- [ ] Với yêu cầu trợ lý, nêu vì sao biến thể Instruct hữu ích.
- [ ] Với tài liệu dài, xác minh giới hạn ngữ cảnh thay vì nhìn tên mô hình.
- [ ] Với máy yếu, cân bằng kích thước, tốc độ và chất lượng bằng phép thử thực tế.
- [ ] Với cả ba trường hợp, kiểm tra điều khoản sử dụng trước khi triển khai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- **Trợ lý nội bộ:** lọc Text Generation, chọn ứng viên Instruct và loại kích thước vượt giới hạn. Ước lượng trọng số cho thấy 8B ở 16 bit vào khoảng 16 GB, nhưng cần phần VRAM còn lại cho chạy; chỉ thử nghiệm mới xác định có vừa và đủ nhanh không.
- **Tài liệu dài:** yêu cầu khoảng 20.000 token khiến kiểm tra ngữ cảnh thành điều kiện bắt buộc. Tìm `max_position_embeddings` trong cấu hình, sau đó thử với tài liệu đại diện; ngữ cảnh đủ dài không đảm bảo chất lượng hiểu tài liệu.
- **Máy yếu:** ưu tiên ứng viên nhỏ và đo tốc độ trên chính máy triển khai. Nếu cần trợ lý, vẫn chọn biến thể làm theo hướng dẫn; không nên đánh đổi đến mức mô hình không đáp ứng tác vụ.
- **Cả ba:** xác nhận điều khoản và quyền truy cập; lượt tải chỉ dùng để khám phá chứ không thay phép thử của riêng ứng dụng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm lượt tải với mức phù hợp** — lượt tải phản ánh độ phổ biến; cần thử trên dữ liệu và tiêu chí của ứng dụng.
- **Nhầm mô hình nền với phiên bản Instruct** — mô hình nền học ngôn ngữ, còn Instruct được tinh chỉnh để làm theo yêu cầu.
- **Nhầm bộ nhớ trọng số với tổng VRAM** — VRAM còn phải chứa dữ liệu và bộ nhớ vận hành khi suy luận.
- **Nhầm độ dài ngữ cảnh với khả năng hiểu** — giới hạn token cho biết lượng đầu vào có thể nhận, không đảm bảo xử lý đúng mọi nội dung.

## 10. Giải thích bằng lời của bạn
1. Vì sao nên lọc theo tác vụ trước khi xem tên mô hình?
2. Hãy giải thích bằng lời mối liên hệ giữa số tham số, bộ nhớ và tốc độ.
3. Trong tình huống nào bạn cần ưu tiên phiên bản Instruct?
4. Bạn sẽ xác minh ngữ cảnh và điều kiện truy cập trước khi triển khai ra sao?

## 11. Câu hỏi ôn tập
### Câu 1
Muốn tìm các mô hình được huấn luyện cho sinh văn bản, nên lọc theo tác vụ nào?

A. Text Generation  
B. Text Classification  
C. Image Generation  
D. Speech Recognition  

**Đáp án:** A. **Giải thích:** Text Generation nhắm tới sinh văn bản. Các lựa chọn còn lại là tác vụ khác.

### Câu 2
Một người sắp xếp mô hình theo Most downloaded. Cách hiểu nào đúng?

A. Mô hình đứng đầu luôn trả lời chính xác nhất cho mọi ứng dụng.  
B. Mô hình có lượt tải cao là ứng viên phổ biến, nhưng vẫn cần thử trên dữ liệu của ứng dụng.  
C. Lượt tải cho biết chính xác lượng VRAM cần để chạy mô hình.  
D. Mô hình cũ không thể còn phổ biến; GPT-2 vì thế không thể xuất hiện cao trong danh sách.  

**Đáp án:** B. **Giải thích:** Lượt tải cho thấy mức độ phổ biến, không chứng minh độ phù hợp hay chất lượng cho mọi tác vụ. GPT-2 vẫn có thể phổ biến dù đã cũ.

### Câu 3
Vì sao trợ lý thường cần biến thể Instruct, chat hoặc IT?

A. Các tên này bảo đảm mô hình có ngữ cảnh vô hạn và không cần kiểm thử.  
B. Chúng làm mọi mô hình có kích thước và mức tiêu thụ bộ nhớ giống nhau.  
C. Chúng được tinh chỉnh để xử lý tác vụ, trò chuyện và làm theo yêu cầu người dùng.  
D. Chúng loại bỏ nhu cầu xem điều khoản truy cập của mô hình.  

**Đáp án:** C. **Giải thích:** Phiên bản Instruct phù hợp hơn khi cần làm theo chỉ dẫn. Nó không thay đổi quy tắc cấp phép, không xóa giới hạn ngữ cảnh hay làm mọi mô hình giống nhau.

### Câu 4
Đúng hay sai: Nếu tên mô hình gợi ý ngữ cảnh dài, có thể bỏ qua việc kiểm tra cấu hình và không cần thử trên đầu vào thực tế.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần xác minh cấu hình, chẳng hạn trường `max_position_embeddings`, và thử đầu vào thực tế. Tên gợi ý không chứng minh chất lượng xử lý.

### Câu 5
Bạn muốn tải một mô hình yêu cầu chấp thuận điều khoản. Quy trình nào phù hợp? (chọn một)

A. Tìm token có sẵn của người khác rồi dán vào mã Python để tải nhanh.  
B. Tạo token trước, bỏ qua điều khoản, rồi dùng token để mở mọi mô hình.  
C. Chạy `from_pretrained()` trước; xác thực và điều khoản không liên quan đến quyền tải.  
D. Chấp thuận điều khoản, tạo Access Token có quyền phù hợp, đăng nhập an toàn rồi tải mô hình được cấp phép.  

**Đáp án:** D. **Giải thích:** Cần quyền truy cập phù hợp; token nên được giữ an toàn, chẳng hạn qua biến môi trường. Token không thay thế việc chấp thuận hay đọc điều khoản.

### Câu 6
Chọn tất cả nhận định đúng về kích thước mô hình (chọn nhiều).

A. Kích thước thường biểu thị số tham số; B có nghĩa là tỷ tham số.  
B. Mô hình càng lớn thì luôn phản hồi nhanh hơn vì có nhiều tham số hơn.  
C. LLaMA 3 có ví dụ biến thể 8B và 70B; Phi-3 Mini thực tế có 3,8B tham số.  
D. RAM/VRAM không liên quan tới lựa chọn kích thước.  

**Đáp án:** A, C. **Giải thích:** Số tham số là một chỉ báo về kích thước, liên quan tới bộ nhớ và thường ảnh hưởng tốc độ. B và D trái với các giới hạn tài nguyên cần cân nhắc.

### Câu 7
Tính tay lượng bộ nhớ chỉ dành cho trọng số 16 bit của mô hình 8B, với giả định mỗi tham số dùng 2 byte.

**Đáp án:** Khoảng 16 GB. Tính tay: 8 tỷ tham số nhân 2 byte bằng 16 tỷ byte, xấp xỉ 16 GB theo cách ước lượng thập phân; đây chưa phải tổng VRAM cần dùng.

### Câu 8
Giải thích ngắn gọn vì sao chọn LLM phù hợp có thể tiết kiệm thời gian, tiền bạc và công sức triển khai.

**Đáp án:** Mô hình phù hợp với tác vụ và phần cứng có thể giảm thời gian thử sai, tránh chi phí cho cấu hình vượt nhu cầu và làm quy trình triển khai đơn giản hơn. Cần xác nhận lựa chọn bằng thử nghiệm trên dữ liệu thực tế.

## 12. Tóm tắt kiến thức
- Bắt đầu bằng Text Generation nếu mục tiêu là sinh văn bản; dùng Most downloaded để khám phá chứ không kết luận phù hợp.
- So sánh dòng mô hình, số tham số, biến thể Instruct và độ dài ngữ cảnh.
- Kích thước ảnh hưởng RAM/VRAM và tốc độ; ước lượng trọng số 16 bit chưa phải toàn bộ bộ nhớ chạy.
- Xác minh ngữ cảnh trong cấu hình và thử trên đầu vào đại diện.
- Đọc điều khoản, hoàn tất chấp thuận và dùng Access Token an toàn trước khi tải mô hình được cấp phép.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Hugging Face Model Hub, Transformers, `max_position_embeddings`, Access Token, Text Generation, Instruct.

## 14. Bài học tiếp theo
Tiếp tục với [Sinh văn bản với LLM: max_new_tokens, temperature và top_p](./06-sinh-van-ban-voi-llm.md) để tìm hiểu cách điều khiển quá trình mô hình tạo câu trả lời.
