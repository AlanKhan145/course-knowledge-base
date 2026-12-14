---
id: "gai-ess--18"
title: "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
description: "Giúp bạn hệ thống hóa kỹ thuật viết prompt và vận dụng chúng để chọn, cải thiện, kiểm chứng lời nhắc trong công việc."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "viet-prompt", "llm"]
objectives:
  - "Giải thích các thuật ngữ và kỹ thuật prompting trọng tâm của Module 3."
  - "So sánh zero-shot, one-shot, few-shot, chain-of-thought và prompt chaining."
  - "Chọn chức năng LLM phù hợp với một nhiệm vụ công việc."
  - "Vận dụng quy trình lặp để cải thiện và kiểm tra lời nhắc."
prerequisites:
  - "Chain-of-thought và prompt chaining"
assessment: true
---

# Ôn tập Module 3: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập này kết nối cách viết prompt rõ ràng với các kỹ thuật đưa ví dụ, chia nhỏ nhiệm vụ và lặp lại để cải thiện kết quả. Bạn sẽ dùng bản đồ thuật ngữ và câu hỏi tình huống để chọn cách làm phù hợp, đồng thời nhớ kiểm tra đầu ra của AI.

## 1. Tổng quan

Module 3 bắt đầu từ một ý đơn giản: AI cần được hướng dẫn bằng lời nhắc đủ rõ để hiểu nhiệm vụ, bối cảnh và dạng kết quả mong muốn. Sau đó, bạn học cách dùng bảy chức năng của mô hình ngôn ngữ lớn (LLM), đánh giá và chỉnh prompt qua nhiều vòng, đưa ví dụ mẫu, yêu cầu xử lý theo từng bước và nối nhiều prompt thành chuỗi.

Các kỹ thuật này không bảo đảm câu trả lời luôn đúng. Mô hình có thể tạo thông tin sai, thiên vị, thiếu hoặc không liên quan; cùng một prompt cũng có thể cho đầu ra khác nhau giữa các mô hình hoặc giữa các lần thử. Vì vậy, người dùng cần xem xét kết quả, xác minh thông tin quan trọng và tiếp tục điều chỉnh khi cần. Bài ôn tập giúp bạn nhận ra kỹ thuật nào phù hợp với nhiệm vụ, thay vì chỉ ghi nhớ tên gọi.

## 2. Mục tiêu học tập

- [ ] Giải thích prompt, ngữ cảnh, tham chiếu và quy trình lặp.
- [ ] Phân biệt zero-shot, one-shot và few-shot theo số ví dụ.
- [ ] Chọn chức năng LLM và kỹ thuật prompting cho một tình huống cụ thể.
- [ ] Nêu cách phát hiện thiếu sót và cải thiện kết quả do AI tạo ra.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Mô hình ngôn ngữ lớn và kỹ thuật tạo lời nhắc](./01-llm-va-ky-thuat-tao-loi-nhac.md) để nhớ LLM tạo phản hồi dựa trên mẫu ngôn ngữ đã học và cần được hướng dẫn. Xem [Nguyên tắc cốt lõi để viết prompt hiệu quả](./02-nguyen-tac-cot-loi-viet-prompt-hieu-qua.md) và [Bảy chức năng của LLM: tạo, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề](./03-bay-chuc-nang-cua-llm.md) để ôn cách cung cấp nhiệm vụ, bối cảnh, định dạng và chọn động từ phù hợp.

Bạn cũng có thể xem [Quy trình lặp trong prompt engineering](./04-quy-trinh-lap-trong-prompt-engineering.md), [Zero-shot, one-shot và few-shot prompting](./05-zero-shot-one-shot-few-shot.md), và bài trước [Chain-of-thought và prompt chaining](./06-chain-of-thought-va-prompt-chaining.md). Những bài này lần lượt giải thích cách đánh giá rồi tinh chỉnh prompt, cách dùng ví dụ, và cách chia nhỏ hoặc liên kết nhiệm vụ.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Xác định nhiệm vụ"] --> B["Thêm ngữ cảnh"]
B --> C["Chọn chức năng LLM"]
C --> D["Chọn kỹ thuật prompting"]
D --> E["Đánh giá đầu ra"]
E --> F["Lặp và cải thiện"]
D --> G["Prompt chaining"]
G --> E
```

Hãy bắt đầu bằng việc nói rõ bạn muốn AI làm gì và cung cấp thông tin nền cần thiết. Nếu cần một định dạng hay phong cách cụ thể, hãy đưa tham chiếu hoặc ví dụ. Chọn kỹ thuật theo độ phức tạp: yêu cầu trực tiếp có thể dùng zero-shot; mẫu đầu ra có thể cần one-shot hoặc few-shot; nhiệm vụ phức tạp có thể chia bước hoặc nối prompt. Cuối cùng, đánh giá kết quả và lặp lại nếu còn sai, thiếu hoặc lệch mục tiêu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **LLM** (mô hình ngôn ngữ lớn) | Mô hình AI được huấn luyện trên lượng lớn văn bản để nhận diện mẫu ngôn ngữ và tạo phản hồi dựa trên đầu vào. | Soạn bản nháp email từ yêu cầu của người dùng. |
| **prompt** (lời nhắc) | Văn bản đầu vào hướng dẫn AI thực hiện nhiệm vụ và tạo kết quả mong muốn. | Yêu cầu tóm tắt báo cáo thành ba ý chính. |
| **prompt engineering** (kỹ thuật thiết kế lời nhắc) | Quá trình viết, đánh giá và cải thiện prompt để đầu ra phù hợp hơn với mục tiêu. | Bổ sung đối tượng đọc và định dạng vào yêu cầu ban đầu. |
| **quy trình lặp** (iterative process) | Cách làm tạo phiên bản đầu, đánh giá, điều chỉnh rồi lặp lại đến khi đạt yêu cầu. | Xem bản nháp, nhận ra thiếu mục hành động, rồi sửa yêu cầu. |
| **ngữ cảnh** (context) | Thông tin nền giúp AI hiểu mục tiêu, đối tượng, điều kiện và tình huống của nhiệm vụ. | Nêu báo cáo dành cho nhân viên mới và chỉ dùng nội dung được cung cấp. |
| **tham chiếu** (reference) | Ví dụ hoặc mẫu được đưa vào prompt để chỉ cho AI định dạng, giọng điệu hay phong cách cần theo. | Cung cấp một mô tả sản phẩm mẫu trước khi yêu cầu viết mô tả mới. |
| **bảy chức năng của LLM** (seven LLM functions) | Các nhóm nhiệm vụ: tạo nội dung, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề. | Phân loại phản hồi khách hàng thành tích cực, tiêu cực hoặc trung lập. |
| **zero-shot prompting** (nhắc không ví dụ) | Yêu cầu nhiệm vụ mà không đưa ví dụ mẫu; mô hình dựa vào hướng dẫn và kiến thức đã học. | Yêu cầu phân loại một nhận xét theo nhãn cảm xúc. |
| **one-shot prompting** (nhắc một ví dụ) | Cung cấp đúng một ví dụ trong prompt để minh họa cách thực hiện hoặc dạng đầu ra. | Đưa một cặp nhận xét và nhãn mẫu rồi yêu cầu phân loại nhận xét khác. |
| **few-shot prompting** (nhắc một vài ví dụ) | Cung cấp từ hai ví dụ trở lên để mô hình nhận ra mẫu, định dạng hoặc phong cách. | Đưa hai mô tả sản phẩm mẫu để viết mô tả cùng phong cách. |
| **chain-of-thought prompting** (nhắc trình bày theo từng bước) | Yêu cầu xử lý hoặc trình bày các bước dễ theo dõi khi làm nhiệm vụ phức tạp. | Yêu cầu phân tích lựa chọn theo tiêu chí rồi nêu kết luận và lý do. |
| **prompt chaining** (chuỗi lời nhắc) | Liên kết nhiều prompt theo trình tự; đầu ra của bước trước được dùng làm đầu vào cho bước sau. | Lập dàn ý, dùng dàn ý viết bản nháp, rồi yêu cầu rà soát bản nháp. |
| **checkpoint** (điểm kiểm tra) | Điểm dừng trong chuỗi để tóm tắt mục tiêu, xác nhận hướng đi và giữ các bước tiếp theo tập trung. | Sau vài bước, yêu cầu tóm tắt mục tiêu và các quyết định đã thống nhất. |

## 6. Ví dụ minh họa

**Tình huống 1: Chọn prompt rõ hơn.** Đề bài yêu cầu sửa lời nhắc mơ hồ “Hãy đề xuất chủ đề sự kiện”. Trước tiên, xác định phần thiếu: loại sự kiện, đối tượng hoặc lĩnh vực, và tiêu chí đầu ra. Một lời nhắc tốt có thể yêu cầu danh sách năm chủ đề cho hội nghị chuyên nghiệp về trải nghiệm khách hàng trong ngành khách sạn. Phương án chỉ đổi “một số” thành “năm” vẫn thiếu ngữ cảnh; phương án về chủ đề giải trí đi chệch mục tiêu chuyên nghiệp. Chọn lời nhắc nêu rõ cả nhiệm vụ lẫn phạm vi.

**Tình huống 2: Chọn số ví dụ.** Nếu chỉ nêu nhiệm vụ mà không đưa mẫu, đó là zero-shot. Nếu có một mẫu, đó là one-shot; nếu có từ hai mẫu trở lên, đó là few-shot. Đừng nhầm chain-of-thought với số ví dụ: chain-of-thought nói về cách yêu cầu trình bày quá trình theo bước, còn shot nói về số mẫu được cung cấp.

**Tình huống 3: Nối các bước công việc.** Một nhân sự cần tìm chương trình đào tạo, sắp xếp thông tin thành bảng, rồi bổ sung loại trường. Có thể dùng prompt chaining: yêu cầu tìm thông tin trước, chuyển kết quả thành bảng sau, rồi yêu cầu thêm cột. Mỗi bước vẫn cần được rà soát; chuỗi quá dài có thể làm mất thông tin, giảm nhất quán hoặc lệch trọng tâm. Có thể đặt checkpoint để nhắc lại mục tiêu và kiểm tra dữ liệu trước khi tiếp tục.

## 7. Những lỗi thường gặp

- **Nhiệm vụ và ngữ cảnh:** Nêu việc cần làm nhưng không nói dành cho ai hoặc trong tình huống nào khiến câu trả lời chung chung. Hãy thêm dữ kiện liên quan, nhưng tránh đưa thông tin không cần thiết.
- **Tham chiếu và prompt chaining:** Tham chiếu là mẫu để bắt chước; prompt chaining là nhiều bước nhiệm vụ có đầu ra nối tiếp nhau. Một ví dụ không tự nó tạo thành một chuỗi.
- **Zero-shot, one-shot, few-shot:** Phân biệt bằng số ví dụ được đưa vào: không, một, từ hai trở lên. Từ “shot” ở đây có nghĩa là ví dụ.
- **Chain-of-thought và prompt chaining:** Một kỹ thuật hướng đến cách xử lý/trình bày theo bước; kỹ thuật kia liên kết nhiều lời nhắc. Có thể dùng chúng cùng nhau nhưng chúng không đồng nghĩa.
- **Đầu ra trôi chảy và đầu ra đúng:** Câu trả lời nghe hợp lý vẫn có thể sai, thiên vị hoặc thiếu. Cần kiểm tra tính chính xác, phù hợp, đầy đủ và nhất quán.
- **Lặp lại và gửi lại nguyên prompt:** Nếu kết quả chưa đạt, chẩn đoán điểm thiếu rồi sửa yêu cầu, ngữ cảnh, từ ngữ hoặc định dạng. Thay đổi có mục tiêu giúp biết điều gì cải thiện kết quả.

## 8. Câu hỏi ôn tập

### Câu 1

Một prompt là gì?

A. Văn bản đầu vào hướng dẫn AI tạo kết quả mong muốn  
B. Tập dữ liệu dùng để huấn luyện mọi mô hình AI  
C. Bản ghi lại toàn bộ câu trả lời của AI  
D. Một loại mô hình chỉ dùng để dịch thuật  

**Đáp án:** A. **Giải thích:** Prompt là hướng dẫn đầu vào cho AI. B mô tả dữ liệu huấn luyện, C không phải định nghĩa prompt, còn D thu hẹp sai prompt thành một chức năng.

### Câu 2

Giả sử một nhóm cần một lời nhắc tốt hơn cho yêu cầu “Đề xuất chủ đề sự kiện”. Phương án nào bổ sung nhiệm vụ và ngữ cảnh rõ nhất?

A. “Hãy nghĩ ra vài điều thú vị.”  
B. “Hãy đề xuất chủ đề.”  
C. “Hãy tạo năm chủ đề cho hội nghị chuyên nghiệp về trải nghiệm khách hàng trong ngành khách sạn.”  
D. “Hãy viết nội dung về khách hàng.”  

**Đáp án:** C. **Giải thích:** C nêu loại đầu ra, số lượng và phạm vi hội nghị. A và B vẫn mơ hồ; D không xác định yêu cầu là chủ đề sự kiện.

### Câu 3

Một nhân viên muốn AI tóm tắt báo cáo, đánh dấu cảm xúc trong phản hồi khách hàng, rồi lấy tên thành phố và doanh thu từ văn bản. Ghép từng nhiệm vụ với chức năng LLM phù hợp.

A. Tóm tắt — trích xuất; đánh dấu cảm xúc — dịch; lấy tên và doanh thu — tạo nội dung  
B. Tóm tắt — tóm tắt; đánh dấu cảm xúc — phân loại; lấy tên và doanh thu — trích xuất  
C. Tóm tắt — chỉnh sửa; đánh dấu cảm xúc — giải quyết vấn đề; lấy tên và doanh thu — dịch  
D. Tóm tắt — tạo nội dung; đánh dấu cảm xúc — trích xuất; lấy tên và doanh thu — phân loại  

**Đáp án:** B. **Giải thích:** Rút gọn báo cáo là tóm tắt, gán nhãn cảm xúc là phân loại, còn lấy trường thông tin cụ thể là trích xuất. Các phương án khác ghép sai chức năng với nhiệm vụ.

### Câu 4

Một prompt không chứa ví dụ mẫu. Kỹ thuật nào đang được dùng?

A. Few-shot prompting  
B. One-shot prompting  
C. Prompt chaining  
D. Zero-shot prompting  

**Đáp án:** D. **Giải thích:** Zero-shot không cung cấp ví dụ. One-shot có một ví dụ; few-shot có từ hai ví dụ; prompt chaining liên kết nhiều lời nhắc.

### Câu 5

Một người đưa đúng một cặp đầu vào và đầu ra mẫu, rồi yêu cầu AI xử lý trường hợp mới. Đây là kỹ thuật nào?

A. One-shot prompting  
B. Zero-shot prompting  
C. Few-shot prompting  
D. Chain-of-thought prompting  

**Đáp án:** A. **Giải thích:** One-shot dùng một ví dụ. B không có ví dụ, C có từ hai ví dụ, D yêu cầu thể hiện các bước xử lý chứ không mô tả số lượng mẫu.

### Câu 6

Một người muốn AI viết mô tả mới theo phong cách thể hiện trong ba mô tả sản phẩm đã cung cấp. Kỹ thuật nào phù hợp nhất?

A. Zero-shot prompting  
B. One-shot prompting  
C. Few-shot prompting  
D. Prompt chaining  

**Đáp án:** C. **Giải thích:** Ba mẫu là nhiều ví dụ nên phù hợp với few-shot. A không có mẫu, B chỉ có một mẫu, D nối các bước nhiệm vụ chứ không chỉ số lượng ví dụ.

### Câu 7

Giả sử nhóm tuyển dụng dùng prompt chaining để tìm chương trình đào tạo, chuyển thông tin thành bảng, rồi bổ sung loại trường. Hạn chế nào cần lưu ý? (chọn nhiều)

A. Chuỗi dài có thể khiến mô hình quên thông tin trước đó.  
B. Các bước có thể tạo phản hồi không nhất quán.  
C. Luồng thông tin có thể mất trọng tâm.  
D. Đầu ra ở bước đầu luôn được xác minh tự động.  

**Đáp án:** A, B, C. **Giải thích:** Chuỗi dài có thể mất thông tin, thiếu nhất quán hoặc lệch hướng. D sai vì nối prompt không tự bảo đảm xác minh; người dùng cần kiểm tra.

### Câu 8

Đúng hay sai: Cung cấp thêm ngữ cảnh phù hợp có thể giúp AI tạo phản hồi sát yêu cầu hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ngữ cảnh giúp mô hình hiểu mục tiêu và tình huống. Điều đó cải thiện mức độ phù hợp, nhưng không bảo đảm mọi thông tin đều chính xác.

### Câu 9

Giả sử một quản lý muốn AI giải thích từng bước để so sánh hai phương án theo các tiêu chí đã nêu. Kỹ thuật nào phù hợp nhất?

A. One-shot prompting  
B. Chain-of-thought prompting  
C. Few-shot prompting  
D. Zero-shot prompting  

**Đáp án:** B. **Giải thích:** Chain-of-thought hướng AI trình bày cách xử lý theo bước. Các kỹ thuật shot được phân biệt bằng số ví dụ, không phải yêu cầu giải thích từng bước.

### Câu 10

Một nhóm nối nhiều prompt thành chuỗi và muốn kiểm tra mục tiêu sau vài bước để tránh lệch hướng. Nên dùng gì?

A. Thêm thật nhiều ví dụ không liên quan  
B. Bỏ qua đầu ra trung gian  
C. Đổi nhiệm vụ sau mỗi bước  
D. Đặt checkpoint để tóm tắt mục tiêu và xác nhận hướng đi  

**Đáp án:** D. **Giải thích:** Checkpoint giúp nhắc lại mục tiêu và kiểm tra tiến độ. A làm nhiễu, B bỏ lỡ cơ hội rà soát, còn C khiến chuỗi mất trọng tâm.

### Câu 11

Đúng hay sai: Nếu một mô hình tạo câu trả lời trôi chảy thì thông tin trong câu trả lời chắc chắn chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** LLM có thể tạo thông tin sai lệch hoặc thiên vị dù câu trả lời nghe tự nhiên. Người dùng cần xác minh nội dung quan trọng.

### Câu 12

Giả sử lần đầu AI tìm được danh sách trường phù hợp nhưng trình bày khó tra cứu. Bước tiếp theo hợp lý nhất trong quy trình lặp là gì?

A. Đánh giá vấn đề rồi yêu cầu trình bày kết quả dưới dạng bảng  
B. Chấp nhận kết quả vì danh sách đã có đủ trường  
C. Bỏ mục tiêu ban đầu và hỏi một chủ đề khác  
D. Gửi nguyên prompt nhiều lần mà không xem kết quả  

**Đáp án:** A. **Giải thích:** Quy trình lặp gồm đánh giá đầu ra và điều chỉnh prompt dựa trên điểm chưa phù hợp. B bỏ qua vấn đề định dạng, C đổi mục tiêu, D không dùng đánh giá để cải thiện.

### Câu 13

Nêu hai việc người dùng nên kiểm tra khi đánh giá đầu ra của AI trước khi tiếp tục chỉnh prompt.

**Đáp án:** Kiểm tra độ chính xác và mức độ liên quan đến mục tiêu. Có thể kiểm tra thêm tính đầy đủ, khách quan và nhất quán.

### Câu 14

Giả sử bạn cần tạo email từ một dàn ý, rồi rà soát email theo giọng điệu thân thiện. Hãy mô tả ngắn cách dùng prompt chaining cho nhiệm vụ này.

**Đáp án:** Yêu cầu AI tạo email dựa trên dàn ý; sau đó dùng email đó làm đầu vào cho prompt tiếp theo, yêu cầu chỉnh giọng điệu thân thiện. Cần đọc lại bản cuối để kiểm tra nội dung và độ phù hợp.

## 9. Tóm tắt kiến thức

- Prompt rõ ràng cần nêu nhiệm vụ, ngữ cảnh liên quan và dạng đầu ra mong muốn.
- Bảy chức năng LLM gồm tạo nội dung, tóm tắt, phân loại, trích xuất, dịch, chỉnh sửa và giải quyết vấn đề.
- Zero-shot không có ví dụ; one-shot có một; few-shot có từ hai ví dụ trở lên.
- Tham chiếu minh họa mẫu; chain-of-thought yêu cầu cách xử lý theo bước; prompt chaining nối đầu ra giữa nhiều prompt.
- Quy trình lặp là viết, đánh giá, điều chỉnh và thử lại dựa trên điểm chưa đạt.
- Checkpoint giúp chuỗi prompt giữ đúng mục tiêu; chuỗi dài vẫn có thể quên thông tin hoặc thiếu nhất quán.
- Đầu ra LLM có thể sai, thiên vị, thiếu hoặc không liên quan; hãy kiểm tra trước khi sử dụng.

## 10. Bài học tiếp theo

Tiếp tục với [Nguyên tắc AI có trách nhiệm: AI làm được gì và không làm được gì](../04-dung-ai-co-trach-nhiem/01-nguyen-tac-ai-co-trach-nhiem-va-gioi-han-cua-ai.md) để hiểu rõ hơn vai trò và giới hạn của AI khi áp dụng vào công việc.
