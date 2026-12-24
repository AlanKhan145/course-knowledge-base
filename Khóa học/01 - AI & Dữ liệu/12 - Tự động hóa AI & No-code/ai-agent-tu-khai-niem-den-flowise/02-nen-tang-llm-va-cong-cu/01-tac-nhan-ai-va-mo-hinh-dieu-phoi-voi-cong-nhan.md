---
id: "agent-fw--05"
title: "Tác nhân AI và mô hình điều phối với công nhân"
description: "Giải thích cấu trúc tác nhân AI kiểu CEO–workers và vận dụng để chia một nhiệm vụ thành các vai trò có thể phối hợp."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["ai-agent", "flowise", "dieu-phoi", "llm"]
objectives:
  - "Giải thích được mô hình CEO–workers và vai trò của LLM trong một hệ tác nhân."
  - "Phân biệt được tác nhân, mô hình ngôn ngữ và thành phần điều phối."
  - "Liệt kê được cách các tác nhân trao đổi thông tin và những giới hạn cần kiểm tra."
  - "Vận dụng mô hình để chia một nhiệm vụ cụ thể thành các vai trò phù hợp."
prerequisites:
  - "Ôn tập: Agentic AI và bộ nhớ"
assessment: true
---

# Tác nhân AI và mô hình điều phối với công nhân
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn nhìn một hệ AI nhiều tác nhân như một nhóm có người điều phối và các vai trò chuyên trách. Cách nhìn đó hữu ích khi một yêu cầu lớn cần chia việc, nhưng không có nghĩa là cứ thêm tác nhân thì kết quả sẽ tốt hơn.

## 1. Tổng quan
Một mô hình ngôn ngữ lớn có thể trả lời câu hỏi, nhưng công việc phức tạp thường cần nhiều bước như tra cứu, tóm tắt và phân tích. Ta có thể tổ chức các bước đó thành những tác nhân có nhiệm vụ rõ ràng, rồi dùng một thành phần điều phối để kết hợp kết quả. Bài này nối tiếp kiến thức về Agentic AI và bộ nhớ bằng cách tập trung vào cách nhiều vai trò phối hợp. Đây là nền tảng khái niệm trước khi học sâu về LLM, token, gọi công cụ và cách dựng agent trên Flowise.

## 2. Mục tiêu học tập
- [ ] Giải thích được mô hình CEO–workers và vai trò của LLM trong một hệ tác nhân.
- [ ] Phân biệt được tác nhân, mô hình ngôn ngữ và thành phần điều phối.
- [ ] Liệt kê được cách các tác nhân trao đổi thông tin và những giới hạn cần kiểm tra.
- [ ] Vận dụng mô hình để chia một nhiệm vụ cụ thể thành các vai trò phù hợp.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Ôn tập: Agentic AI và bộ nhớ](../01-agentic-ai/04-on-tap-agentic-ai-va-bo-nho.md). Bạn nên nhớ rằng một tác nhân có thể nhận mục tiêu, suy luận qua các bước, dùng thông tin được cung cấp và tạo đầu ra; bộ nhớ giúp lưu ngữ cảnh phù hợp qua các lượt tương tác.

Hai khái niệm cần nhớ:
- **LLM (Large Language Model, mô hình ngôn ngữ lớn)** là mô hình được huấn luyện để xử lý và tạo ngôn ngữ. LLM có thể là phần quan trọng trong một tác nhân, nhưng bản thân LLM không tự động bao gồm mục tiêu, quyền dùng công cụ, bộ nhớ hay quy trình điều phối.
- **API (Application Programming Interface, giao diện lập trình ứng dụng)** là cách các phần mềm trao đổi yêu cầu và dữ liệu theo quy ước. Một API có thể là kênh để các thành phần gửi kết quả cho nhau.

## 4. Thử đoán trước
1. Nếu hai tác nhân cùng nhận một việc nhưng không có quy tắc bàn giao, điều gì có thể xảy ra?
2. “CEO” trong mô hình CEO–workers là một LLM hay là vai trò điều phối?
3. Có nên tạo thật nhiều tác nhân cho mọi yêu cầu không? Vì sao?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình CEO–workers
Hãy tưởng tượng một nhóm làm việc. Một người điều phối nhận mục tiêu, chia thành phần việc, giao cho người phù hợp và ghép kết quả. Các “workers” phụ trách từng nhiệm vụ cụ thể. Trong hệ AI, mô hình hình dung này thường được gọi là **CEO–Workers** (mô hình người điều phối và các tác nhân chuyên trách).

“CEO” không nhất thiết là một mô hình AI riêng hoặc một người thật. Đây là tên gọi ẩn dụ cho vai trò điều hành: hiểu yêu cầu tổng thể, quyết định việc nào cần làm, chuyển nhiệm vụ, kiểm tra đầu ra và tổng hợp câu trả lời. Mỗi worker là một tác nhân được cấu hình để làm một phần việc như tra cứu, tóm tắt hoặc phân tích dữ liệu.

Có thể tạo thêm workers tùy quy mô và độ phức tạp, nhưng số lượng không phải mục tiêu. Một yêu cầu đơn giản thường chỉ cần một tác nhân. Chia việc có ích khi các phần có đầu vào, đầu ra và tiêu chí hoàn thành tương đối rõ.

### 5.2. LLM là nền tảng ngôn ngữ, không phải toàn bộ hệ thống
Các workers có thể dựa trên một hoặc nhiều LLM. LLM cung cấp năng lực hiểu yêu cầu bằng ngôn ngữ, tạo nội dung và xử lý thông tin được đưa vào. Vì thế có thể ví LLM như “hệ điều hành” của tác nhân theo nghĩa nó cung cấp một năng lực nền tảng để tác nhân hoạt động.

Tuy nhiên, phép ví von này có giới hạn. Hệ điều hành máy tính quản lý tài nguyên và tiến trình ở mức hệ thống; LLM không tự làm tất cả việc đó. Cấu hình tác nhân còn cần chỉ dẫn, dữ liệu, công cụ, bộ nhớ nếu cần, và quy tắc điều phối. Một hệ nhiều tác nhân cũng có thể dùng cùng một LLM cho nhiều vai trò hoặc dùng các LLM khác nhau.

### 5.3. Trao đổi và bàn giao công việc
Workers có thể trao đổi thông tin trực tiếp qua API hoặc giao thức do người xây dựng quy định. Ví dụ, tác nhân tra cứu gửi các dữ kiện đã chọn cho tác nhân tóm tắt; tác nhân tóm tắt chuyển phần cô đọng cho tác nhân phân tích. Giao tiếp cần có cấu trúc rõ: nhiệm vụ là gì, dữ liệu nào được gửi, đầu ra cần ở dạng nào và khi nào phải báo không đủ thông tin.

```mermaid
flowchart LR
A["Yêu cầu người dùng"] --> B["CEO điều phối"]
B --> C["Worker tra cứu"]
B --> D["Worker phân tích"]
C --> E["Worker tổng hợp"]
D --> E
E --> F["Câu trả lời"]
```

Sơ đồ cho thấy cách chia việc khả thi, không phải quy trình duy nhất. Trong một hệ thống thực tế, thành phần điều phối có thể chuyển tiếp dữ liệu trực tiếp, gọi công cụ hoặc chờ một tác nhân hoàn tất.

### 5.4. Chọn mô hình theo tình huống
Không chỉ có ChatGPT. Những lựa chọn được nêu trong tài liệu khóa học gồm Claude 3.5 Sonnet, Gemini của Google, LLaMA của Meta chạy tại chỗ, GPT-4o (tên chuẩn thường được viết cho GPT4 Omni), cùng các tên “Core Commander” được ghi trong tài liệu. Tên sản phẩm và khả năng cung cấp có thể thay đổi theo thời điểm; hãy kiểm tra phiên bản và nhà cung cấp trước khi cấu hình.

Chọn mô hình tùy use case (trường hợp sử dụng). Với dữ liệu nhạy cảm, có thể cân nhắc LLaMA chạy offline để dữ liệu không cần gửi tới dịch vụ bên ngoài, đồng thời phải tự quản lý hạ tầng và bảo mật. Với yêu cầu về năng lực hoặc truy cập đa dạng, có thể cân nhắc GPT-4o qua API. Đây là định hướng lựa chọn, không phải bảo đảm rằng một mô hình luôn phù hợp hoặc vượt trội. Cần xem xét quyền riêng tư, chất lượng đầu ra, khả năng tích hợp và chi phí theo điều kiện triển khai thực tế.

| Thành phần | Vai trò chính | Ví dụ |
|---|---|---|
| LLM | Hiểu và tạo ngôn ngữ | Tóm tắt văn bản được cung cấp |
| Worker | Thực hiện một nhiệm vụ được giao | Tác nhân trích ý chính |
| CEO điều phối | Chia việc, chuyển kết quả, tổng hợp | Chọn worker phù hợp với yêu cầu |
| API hoặc giao thức | Quy định cách gửi nhận dữ liệu | Chuyển kết quả tra cứu sang bước tóm tắt |

### 5.5. Từ nhiệm vụ lớn thành các phần việc
Một yêu cầu như “chuẩn bị bản tin về phản hồi khách hàng” có thể gồm việc gom phản hồi, nhóm chủ đề, xác định điểm cần chú ý và viết bản tóm tắt. Người điều phối có thể giao từng phần cho worker chuyên trách. Nhưng nếu các phần phụ thuộc chặt vào nhau, điều phối cần truyền đúng ngữ cảnh và giữ một tiêu chí chung, nếu không kết quả riêng lẻ có thể mâu thuẫn.

## 6. Giải thích chi tiết
Mô hình CEO–workers giúp ta suy nghĩ về kiến trúc trước khi chọn công cụ. Bắt đầu từ mục tiêu tổng thể, xác định đầu ra cần có, rồi hỏi phần nào có thể giao độc lập. Worker “tra cứu” không nên tự ý viết kết luận cuối nếu nhiệm vụ chỉ là cung cấp dữ kiện. Worker “tóm tắt” cần biết đối tượng đọc và độ dài mong muốn. Người điều phối cần quyết định cách xử lý khi đầu ra thiếu hoặc bất đồng.

Một tác nhân có thể yêu cầu tác nhân khác làm việc phụ trợ như tra cứu, summarization (tóm tắt) hoặc phân tích dữ liệu. Giao tiếp có thể là trực tiếp qua API hay qua một giao thức do nhóm thiết kế. Dù dùng cách nào, việc bàn giao không tự đảm bảo thông tin chính xác: worker có thể hiểu sai chỉ dẫn, bỏ sót dữ kiện hoặc tạo nội dung không có căn cứ. Vì vậy, cần đặt định dạng đầu ra và bước kiểm tra.

> [!TIP] Chia việc rõ
> Viết mỗi nhiệm vụ thành một động từ và một đầu ra quan sát được, chẳng hạn “trích ba chủ đề từ danh sách phản hồi” hoặc “tóm tắt các dữ kiện đã được cung cấp”. Cách này giúp phát hiện sớm việc giao nhiệm vụ mơ hồ.

> [!WARNING] Đừng nhân bản tùy tiện
> Tạo thêm workers làm tăng số lần bàn giao và số đầu ra cần kiểm tra. Nếu nhiều worker làm trùng việc, hệ thống có thể tốn tài nguyên mà không cải thiện kết quả. Hãy bắt đầu bằng cấu trúc nhỏ nhất đáp ứng mục tiêu.

> [!NOTE] Quyền dữ liệu
> Chạy mô hình tại chỗ có thể giảm việc gửi dữ liệu ra dịch vụ bên ngoài, nhưng không tự động bảo đảm bảo mật. Cần xem ai có quyền truy cập máy, nơi lưu dữ liệu và cách các worker trao đổi thông tin.

Phân biệt ba lớp để tránh nhầm lẫn: LLM là mô hình tạo năng lực ngôn ngữ; tác nhân là cách đóng gói mục tiêu, chỉ dẫn và khả năng hành động quanh mô hình; hệ điều phối sắp xếp nhiều tác nhân và xử lý kết quả. Trong thực tế, ranh giới giữa các lớp có thể nằm trong cùng một ứng dụng, nhưng việc phân biệt giúp tìm lỗi đúng chỗ. Nếu câu trả lời thiếu dữ kiện, vấn đề có thể ở đầu vào hoặc worker tra cứu; nếu các bước chạy sai thứ tự, có thể ở điều phối.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn biến các nhận xét khách hàng thành bản tóm tắt nội bộ. Yêu cầu là nêu các chủ đề thường gặp, điểm cần ưu tiên xem xét và một đoạn tóm tắt ngắn. Ta thiết kế theo các bước sau:

1. **Xác định đầu ra.** Người điều phối cần trả về ba phần: chủ đề, vấn đề cần chú ý và đoạn tóm tắt. Lý do: đầu ra cụ thể giúp đánh giá xem nhiệm vụ hoàn tất chưa.
2. **Chia phần việc.** Worker phân loại nhóm nhận xét theo chủ đề; worker phân tích chỉ ra vấn đề có thể cần chú ý dựa trên dữ liệu được cung cấp. Lý do: hai đầu việc khác nhau, có thể kiểm tra riêng.
3. **Bàn giao có cấu trúc.** Người điều phối gửi cho mỗi worker cùng tập nhận xét, kèm chỉ dẫn về phạm vi. Worker phân loại trả danh sách chủ đề và ví dụ liên quan; worker phân tích nêu nhận định kèm dữ kiện hỗ trợ. Lý do: tránh nhận xét chung chung không truy về dữ liệu.
4. **Tổng hợp và rà soát.** Người điều phối ghép các phần, loại nội dung trùng, kiểm tra xem nhận định có được dữ liệu hỗ trợ không và nêu giới hạn nếu tập nhận xét chưa đủ. Lý do: câu trả lời cuối phải nhất quán và không trình bày suy đoán như sự thật.

Trong ví dụ này, chỉ cần hai workers chuyên trách và một vai trò điều phối. Nếu người điều phối cũng có thể phân loại và tổng hợp đáng tin cậy, có thể bỏ worker trùng nhiệm vụ. Số vai trò nên xuất phát từ công việc, không phải từ mong muốn làm hệ thống trông phức tạp.

## 8. Thực hành
Thiết kế một nhóm tác nhân để xử lý yêu cầu: “Đọc danh sách câu hỏi thường gặp, tìm những câu hỏi về đổi trả, tóm tắt chính sách liên quan và soạn câu trả lời nháp cho khách hàng.” Ghi vai trò điều phối, các workers, dữ liệu được chuyển giữa họ và một bước kiểm tra.

- [ ] Viết rõ đầu ra cuối cần có.
- [ ] Chọn số workers tối thiểu và đặt tên theo nhiệm vụ.
- [ ] Nêu dữ liệu đầu vào, đầu ra của từng worker.
- [ ] Nêu cách người điều phối kiểm tra câu trả lời nháp trước khi dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Người điều phối nhận yêu cầu và xác định phạm vi câu hỏi về đổi trả. Worker lọc câu hỏi liên quan, chuyển các mục phù hợp cho worker tóm tắt chính sách. Worker soạn nháp dùng phần tóm tắt và chính sách được cung cấp. Người điều phối kiểm tra xem câu trả lời có khớp chính sách, có tự thêm điều kiện không có trong dữ liệu hay không, rồi mới trả bản nháp. Nếu tài liệu không nêu rõ điều kiện, câu trả lời cần ghi nhận chưa đủ thông tin thay vì tự suy diễn.

</details>

## 9. Những lỗi thường gặp
- **Nhầm LLM với tác nhân** — LLM xử lý ngôn ngữ; tác nhân còn có mục tiêu, chỉ dẫn và có thể được gắn công cụ hoặc bộ nhớ.
- **Nhầm worker với một LLM riêng** — worker là vai trò tác nhân; nhiều worker có thể dùng cùng một LLM.
- **Nhầm “CEO” với một mô hình cụ thể** — đây là vai trò điều phối, có thể được triển khai bằng nhiều cách.
- **Nhầm chạy offline với bảo mật tuyệt đối** — dữ liệu vẫn có thể bị lộ qua thiết bị, quyền truy cập hoặc cách lưu trữ.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả mô hình CEO–workers bằng một ví dụ đời thường.
2. LLM cung cấp năng lực gì cho worker, và phần nào không nên mặc định rằng LLM tự làm?
3. Một API hoặc giao thức giúp các tác nhân phối hợp ra sao?
4. Khi nào bạn sẽ cân nhắc mô hình chạy tại chỗ, và cần kiểm tra thêm điều gì?

## 11. Câu hỏi ôn tập

### Câu 1
Trong mô hình CEO–workers, “CEO” chủ yếu làm gì?

A. Điều phối nhiệm vụ và tổng hợp kết quả  
B. Lưu trữ toàn bộ dữ liệu của tổ chức  
C. Thay thế mọi worker bằng một giao diện  
D. Huấn luyện lại tất cả mô hình ngôn ngữ  

**Đáp án:** A. **Giải thích:** Vai trò CEO là điều phối, phân việc và kết hợp đầu ra; các lựa chọn còn lại không phải chức năng cốt lõi của vai trò này.

### Câu 2
Nhận định nào mô tả đúng nhất vai trò của LLM trong hệ nhiều tác nhân?

A. LLM luôn là thành phần điều phối duy nhất  
B. LLM cung cấp năng lực xử lý ngôn ngữ cho tác nhân  
C. LLM tự đảm bảo dữ liệu đầu ra luôn chính xác  
D. LLM là tên gọi khác của API  

**Đáp án:** B. **Giải thích:** LLM hỗ trợ hiểu và tạo ngôn ngữ; nó không tự bảo đảm độ chính xác, cũng không đồng nghĩa với API hay luôn là bộ điều phối.

### Câu 3
Vì sao workers cần quy ước đầu vào và đầu ra khi bàn giao qua API hoặc giao thức?

A. Để mọi worker bắt buộc dùng cùng một mô hình  
B. Để không cần kiểm tra kết quả cuối  
C. Để bên nhận hiểu dữ liệu và nhiệm vụ cần thực hiện  
D. Để loại bỏ hoàn toàn khả năng hiểu sai  

**Đáp án:** C. **Giải thích:** Quy ước làm rõ dữ liệu và yêu cầu bàn giao; nó không ép dùng chung mô hình, không thay thế kiểm tra và không loại bỏ mọi lỗi.

### Câu 4
Khi cân nhắc LLaMA chạy tại chỗ cho dữ liệu nhạy cảm, những điểm nào cần xem xét? (chọn nhiều)

A. Quyền truy cập máy và nơi lưu dữ liệu  
B. Khả năng tích hợp với quy trình cần dùng  
C. Giả định rằng chạy offline tự động bảo đảm an toàn tuyệt đối  
D. Năng lực tự quản lý hạ tầng triển khai  

**Đáp án:** A, B, D. **Giải thích:** Kiểm soát truy cập, tích hợp và quản lý hạ tầng đều quan trọng; chạy offline không tự động bảo đảm an toàn tuyệt đối.

### Câu 5
Đúng hay sai: Mỗi worker trong một hệ tác nhân bắt buộc phải chạy trên một LLM khác nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhiều worker có thể dùng chung một LLM, hoặc dùng các LLM khác nhau tùy nhiệm vụ và cách triển khai.

### Câu 6
Giả sử một yêu cầu đơn giản chỉ cần tóm tắt một đoạn văn. Kết luận thiết kế nào hợp lý nhất?

A. Tạo nhiều worker để mọi phần đều có người phụ trách  
B. Dùng một worker nếu đáp ứng yêu cầu, rồi kiểm tra đầu ra  
C. Bắt buộc tạo CEO và bốn worker  
D. Chọn mô hình theo tên gọi phổ biến nhất  

**Đáp án:** B. **Giải thích:** Cấu trúc nhỏ nhất đáp ứng mục tiêu thường dễ quản lý; số tác nhân không nên tăng nếu không có lợi ích rõ.

### Câu 7
Nêu ba điểm cần làm rõ khi giao một nhiệm vụ từ worker này sang worker khác.

**Đáp án:** Cần nêu nhiệm vụ, dữ liệu được chuyển và định dạng hoặc tiêu chí đầu ra. Cũng nên quy định cách báo khi dữ liệu thiếu để người điều phối biết cần xử lý tiếp.

## 12. Tóm tắt kiến thức
- Mô hình CEO–workers giúp hình dung cách chia một nhiệm vụ lớn thành các phần việc chuyên trách.
- LLM cung cấp năng lực ngôn ngữ, còn tác nhân và thành phần điều phối cần cấu hình nhiệm vụ, dữ liệu và quy tắc phối hợp.
- Workers có thể trao đổi trực tiếp qua API hoặc giao thức được định nghĩa rõ.
- Có thể dùng một hoặc nhiều LLM; lựa chọn phụ thuộc use case, dữ liệu và khả năng triển khai.
- Tăng số workers làm tăng khối lượng bàn giao và kiểm tra, nên chỉ chia việc khi có lý do cụ thể.

## 13. Tài liệu tham khảo
- Khóa học “AI Agent từ khái niệm đến Flowise (không cần lập trình nặng)”
- Large Language Models
- Application Programming Interface
- Multi-agent systems

## 14. Bài học tiếp theo
Tiếp tục với [LLM, token và giới hạn ngữ cảnh](./02-llm-token-va-gioi-han-ngu-canh.md) để hiểu rõ hơn mô hình ngôn ngữ xử lý văn bản và những giới hạn ảnh hưởng đến đầu vào của tác nhân.
