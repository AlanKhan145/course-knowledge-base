---
id: "genai--14"
title: "Ôn tập: Ứng dụng AI tạo sinh"
description: "Sau bài này, bạn hệ thống lại được cách dùng AI tạo sinh trong phát triển phần mềm, chatbot hỏi đáp tài liệu và các nguyên tắc sử dụng có trách nhiệm."
order: 4
duration: 35
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "phat-trien-phan-mem", "chatbot", "rag", "on-tap"]
objectives:
  - "Liệt kê được vai trò, lợi ích và rủi ro của AI tạo sinh ở từng hoạt động phát triển phần mềm"
  - "Giải thích được các bước xử lý của một chatbot hỏi đáp tài liệu"
  - "So sánh được cách truy xuất tài liệu với cách tinh chỉnh mô hình"
  - "Vận dụng được các nguyên tắc bảo vệ dữ liệu và kiểm chứng kết quả vào tình huống cụ thể"
prerequisites:
  - "Bài trước: Dùng AI tạo sinh có trách nhiệm"
assessment: true
---

# Ôn tập: Ứng dụng AI tạo sinh

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại ba mảng của module: AI tạo sinh trong phát triển phần mềm, chatbot hỏi đáp tài liệu và cách dùng có trách nhiệm. Bạn ôn thuật ngữ, xem lời giải mẫu rồi tự kiểm tra bằng 16 câu hỏi.

## 1. Tổng quan

Module này trả lời câu hỏi: đã hiểu mô hình ngôn ngữ lớn rồi thì dùng nó vào việc gì, và dùng thế nào cho an toàn.

- **Phát triển phần mềm:** AI hỗ trợ thu thập yêu cầu, viết mã, kiểm thử và viết tài liệu.
- **Chatbot hỏi đáp tài liệu:** hệ thống tìm đoạn tài liệu liên quan, rồi nhờ mô hình ngôn ngữ soạn câu trả lời.
- **Trách nhiệm:** bảo vệ dữ liệu, kiểm chứng kết quả và để con người chịu trách nhiệm về quyết định cuối cùng.

Hãy thử tự làm đề trước khi đọc đáp án. Câu nào sai thì quay lại đúng bài tương ứng để đọc lại.

## 2. Mục tiêu học tập

- [ ] Liệt kê được vai trò và lợi ích của AI tạo sinh ở từng hoạt động phát triển phần mềm.
- [ ] Giải thích được đường đi của một câu hỏi trong chatbot tài liệu, từ lúc người dùng gõ đến lúc nhận câu trả lời.
- [ ] So sánh được việc truy xuất tài liệu với việc tinh chỉnh mô hình.
- [ ] Vận dụng được quy tắc bảo vệ dữ liệu và kiểm chứng kết quả vào tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc xong các bài sau của module:

- [AI tạo sinh trong phát triển phần mềm](./01-ai-tao-sinh-trong-phat-trien-phan-mem.md)
- [Xây chatbot hỏi đáp tài liệu](./02-xay-chatbot-hoi-dap-tai-lieu.md)
- [Dùng AI tạo sinh có trách nhiệm](./03-dung-ai-tao-sinh-co-trach-nhiem.md) (bài ngay trước bài ôn này)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Ứng dụng AI tạo sinh"] --> B["Phát triển phần mềm"]
    A --> C["Chatbot hỏi đáp tài liệu"]
    B --> D["Yêu cầu, mã, kiểm thử, tài liệu"]
    C --> E["Chia đoạn và tạo embedding"]
    E --> F["Lưu vào Vector Store"]
    F --> G["Tìm kiếm ngữ nghĩa"]
    G --> H["LLM soạn câu trả lời"]
    D --> I["Dùng có trách nhiệm"]
    H --> I
```

Module có hai nhánh ứng dụng chính. Nhánh thứ nhất đưa AI vào các hoạt động làm phần mềm. Nhánh thứ hai dựng một sản phẩm cụ thể: chatbot trả lời dựa trên tài liệu riêng. Cả hai nhánh đều đi qua cùng một yêu cầu là dùng có trách nhiệm, vì đầu ra của mô hình có thể sai và đầu vào có thể chứa dữ liệu nhạy cảm.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Build phase** (giai đoạn xây dựng) | Giai đoạn viết mã và triển khai logic, dễ phát sinh lỗi, cần gỡ lỗi và tối ưu. Theo tài liệu khóa học, đây là giai đoạn dài nhất | Viết hàm kết nối cơ sở dữ liệu |
| **Testing phase** (giai đoạn thử nghiệm) | Giai đoạn kiểm tra chất lượng, tìm lỗi và cải thiện sản phẩm, thường chịu áp lực thời gian | Kiểm thử màn hình đăng nhập |
| **Requirement gathering** (thu thập yêu cầu) | Thu thập và xác định chi tiết điều người dùng cần | Chuyên viên phân tích nghiệp vụ hỏi khách hàng |
| **Epic** (nhóm yêu cầu lớn) | Một mảng chức năng lớn trong Agile, được chia thành nhiều User Story | "Quản lý tài khoản" |
| **User Story** (câu chuyện người dùng) | Một nhu cầu nhỏ viết từ góc nhìn người dùng | "Là khách hàng, tôi muốn đặt lại mật khẩu" |
| **Acceptance Criteria** (tiêu chí chấp nhận) | Điều kiện cụ thể để coi một User Story là hoàn thành | "Liên kết đặt lại chỉ dùng được một lần" |
| **Test case** (trường hợp kiểm thử) | Bộ gồm điều kiện, dữ liệu vào, thao tác và kết quả mong đợi | Nhập sai mật khẩu thì phải báo lỗi |
| **Test automation script** (kịch bản kiểm thử tự động) | Đoạn mã tự chạy các bước kiểm thử, ví dụ viết bằng Selenium | Tự mở trình duyệt, điền biểu mẫu, bấm nút |
| **AI coding assistant** (trợ lý lập trình AI) | Công cụ gợi ý và sinh mã ngay khi lập trình | GitHub Copilot, AWS CodeWhisperer |
| **Chunking** (chia đoạn) | Cắt tài liệu dài thành các phần nhỏ để xử lý và tìm kiếm | Tách sổ tay nhân viên theo từng mục |
| **Embedding** (vector nhúng) | Biểu diễn văn bản bằng một dãy số sao cho nội dung gần nghĩa thì nằm gần nhau | "nghỉ phép" gần "xin nghỉ" |
| **Vector Store** (kho lưu vector) | Nơi lưu embedding để tìm kiếm về sau | Chỉ mục FAISS |
| **Semantic search** (tìm kiếm ngữ nghĩa) | Tìm theo ý nghĩa, không chỉ theo từ trùng khớp | Hỏi "nghỉ sinh con" tìm được mục "chế độ thai sản" |
| **RAG** (sinh câu trả lời có truy xuất bổ trợ) | Truy xuất đoạn tài liệu liên quan rồi đưa vào prompt để mô hình trả lời | Chatbot nội quy công ty |
| **Fine-tuning** (tinh chỉnh) | Huấn luyện thêm để thay đổi tham số của mô hình đã có | Dạy mô hình giữ một văn phong trả lời |
| **Streamlit** | Thư viện Python để làm giao diện web đơn giản | Ô nhập câu hỏi và khung trả lời |
| **PyPDF2** | Thư viện Python đọc tệp PDF | Lấy chữ từ quy trình bản PDF |
| **LangChain** | Khung lập trình giúp nối mô hình ngôn ngữ, dịch vụ AI và nguồn dữ liệu | Ghép bước truy xuất với bước sinh câu trả lời |
| **FAISS** | Thư viện tìm kiếm vector tương tự | Tìm các đoạn gần câu hỏi nhất |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Chatbot lấy đoạn tài liệu liên quan đưa vào prompt là RAG, không phải tinh chỉnh mô hình: tham số của mô hình không đổi. Thứ được gửi cho mô hình sinh câu trả lời là câu hỏi và văn bản của các đoạn được chọn, không phải các vector. Ngoài ra, AWS CodeWhisperer đã được gộp vào Amazon Q Developer, còn PyPDF2 đã ngừng phát triển và thư viện kế tiếp là pypdf.

## 6. Ví dụ minh họa

Ba câu dưới đây thuộc đề ở phần câu hỏi ôn tập. Bạn nên tự làm trước rồi mới đọc lời giải.

### Giải mẫu Câu 8: chọn truy xuất hay tinh chỉnh

1. **Đọc yêu cầu:** trả lời theo quy định nội bộ, quy định thay đổi thường xuyên, cần chỉ ra đoạn làm căn cứ.
2. **Loại phương án huấn luyện lại từ đầu:** quá tốn kém và không cần thiết.
3. **Loại phương án tinh chỉnh mỗi lần đổi quy định:** phải lặp lại việc huấn luyện, và mô hình không tự chỉ ra được đoạn văn bản gốc.
4. **Loại phương án dán toàn bộ tài liệu vào mọi câu hỏi:** dễ vượt giới hạn ngữ cảnh, tốn chi phí và nhiễu.
5. **Còn lại RAG:** đổi tài liệu thì chỉ cập nhật chỉ mục, và biết rõ đoạn nào đã được dùng.

### Giải mẫu Câu 9: tính độ tương đồng cosine

Công thức:

$$\cos(q, d) = \frac{q \cdot d}{\lVert q \rVert \, \lVert d \rVert}$$

1. Câu hỏi $q = (1, 0)$ có độ dài bằng 1.
2. Ba đoạn $(3, 4)$, $(4, 3)$ và $(0, 5)$ đều có độ dài bằng 5.
3. Tích vô hướng với $q$ lần lượt là 3, 4 và 0.
4. Độ tương đồng (tính tay) là 0,6; 0,8 và 0.

Đoạn $(4, 3)$ có giá trị lớn nhất nên đứng đầu bảng xếp hạng. Đoạn $(0, 5)$ dài bằng hai đoạn kia nhưng vuông góc với câu hỏi, nên bị xếp cuối.

### Giải mẫu Câu 10: đếm số đoạn khi có phần chồng lặp

1. Mỗi đoạn dài 1000 ký tự và lặp lại 200 ký tự của đoạn trước.
2. Vậy điểm bắt đầu mỗi lần chỉ tiến thêm $1000 - 200 = 800$ ký tự.
3. Các đoạn (tính tay) là 0–1000, 800–1800 và 1600–2600.
4. Đoạn thứ ba đã chạm cuối văn bản, nên có 3 đoạn.

Lỗi hay gặp là lấy 2600 chia 1000 mà quên phần chồng lặp làm bước tiến ngắn lại.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| RAG và fine-tuning | RAG đưa thêm thông tin vào prompt. Fine-tuning thay đổi tham số mô hình |
| Embedding và câu trả lời | Embedding là dãy số dùng để so sánh. Câu trả lời do mô hình ngôn ngữ sinh ra |
| Tìm từ khóa và tìm ngữ nghĩa | Tìm từ khóa cần trùng chữ. Tìm ngữ nghĩa dựa trên độ gần về ý |
| User Story và Acceptance Criteria | User Story nói ai cần gì. Acceptance Criteria nói khi nào được coi là đạt |
| Test case và script tự động | Test case mô tả cần kiểm gì. Script là mã thực hiện việc kiểm đó |
| Mã chạy được và mã đúng | Chạy không báo lỗi vẫn có thể sai nghiệp vụ hoặc hở bảo mật |

> [!WARNING] Cảnh báo
> Không dán mật khẩu, API key, dữ liệu khách hàng hay mã nguồn nội bộ vào công cụ AI chưa được tổ chức cho phép. Tùy điều khoản dịch vụ, nội dung bạn gửi có thể được lưu lại hoặc dùng để huấn luyện mô hình.

## 8. Câu hỏi ôn tập

### Câu 1

Trong quy trình phát triển phần mềm, hoạt động nào tiêu biểu cho giai đoạn xây dựng?

A. Phỏng vấn người dùng để ghi lại nhu cầu nghiệp vụ  
B. Chạy bộ kiểm thử để xác nhận chất lượng trước khi phát hành  
C. Viết mã triển khai logic xử lý đơn hàng  
D. Soạn hướng dẫn sử dụng cho người dùng cuối  

**Đáp án:** C. **Giải thích:** Giai đoạn xây dựng là lúc tạo mã và triển khai logic. A thuộc thu thập yêu cầu, B thuộc thử nghiệm, D là công việc tài liệu.

### Câu 2

Giả sử một lập trình viên gặp lỗi kết nối cơ sở dữ liệu và muốn nhờ công cụ AI công cộng sửa giúp. Đoạn mã có chứa mật khẩu thật. Cách làm nào phù hợp nhất?

A. Thay thông tin bí mật bằng giá trị giả và tuân theo quy định của tổ chức  
B. Dán nguyên đoạn mã để công cụ có đủ ngữ cảnh, sau đó xóa cuộc trò chuyện  
C. Dán nguyên đoạn mã kèm lời dặn công cụ không được ghi nhớ mật khẩu  
D. Chụp màn hình đoạn mã rồi gửi ảnh thay vì gửi văn bản  

**Đáp án:** A. **Giải thích:** Mật khẩu không cần thiết để phân tích lỗi nên phải được che, và việc chia sẻ mã còn phải đúng quy định. Xóa cuộc trò chuyện (B) hay dặn dò trong prompt (C) không bảo đảm dữ liệu không bị lưu. Ảnh chụp (D) vẫn chứa nguyên thông tin bí mật.

### Câu 3

Trong giai đoạn thử nghiệm, AI tạo sinh có thể hỗ trợ những việc nào? (chọn nhiều)

A. Đề xuất các trường hợp kiểm thử, gồm cả tình huống biên  
B. Bảo đảm sản phẩm không còn lỗi nào sau khi chạy kiểm thử  
C. Soạn nháp kịch bản kiểm thử tự động, ví dụ với Selenium  
D. Thay đội dự án chịu trách nhiệm về quyết định phát hành  

**Đáp án:** A, C. **Giải thích:** AI giúp mở rộng danh sách kiểm thử và viết nháp script, nhờ đó giảm bỏ sót và rút ngắn chu kỳ. B sai vì kiểm thử không chứng minh được phần mềm hết lỗi. D sai vì trách nhiệm phát hành thuộc về con người.

### Câu 4

Đúng hay sai: Trường hợp kiểm thử do AI đề xuất có thể đưa thẳng vào bộ kiểm thử chính thức mà không cần người rà soát.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** AI có thể hiểu sai nghiệp vụ, đặt sai kết quả mong đợi hoặc bỏ sót tình huống quan trọng. Người kiểm thử cần đối chiếu với yêu cầu trước khi sử dụng.

### Câu 5

Trong một dự án Agile, câu "Sau 5 lần nhập sai mật khẩu, tài khoản bị khóa tạm thời" được viết kèm yêu cầu đăng nhập. Câu này phù hợp nhất với loại nào?

A. Epic  
B. User Story  
C. Báo cáo kiểm thử  
D. Acceptance Criteria  

**Đáp án:** D. **Giải thích:** Đây là điều kiện cụ thể, kiểm tra được, để coi chức năng đăng nhập là đạt. Epic (A) là mảng chức năng lớn. User Story (B) nêu nhu cầu từ góc nhìn người dùng. Báo cáo kiểm thử (C) ghi kết quả sau khi kiểm.

### Câu 6

Phát biểu nào đúng về việc dùng AI tạo sinh để làm tài liệu phần mềm? (chọn nhiều)

A. Chỉ áp dụng được cho hướng dẫn sử dụng, không áp dụng cho tài liệu kỹ thuật  
B. Có thể soạn nháp tài liệu yêu cầu, báo cáo kiểm thử và tài liệu vận hành  
C. Tài liệu sinh ra từ mã nguồn luôn chính xác nên không cần đọc lại  
D. Giúp lập trình viên và kiểm thử viên có thêm thời gian cho việc cốt lõi  

**Đáp án:** B, D. **Giải thích:** AI giúp tạo nhanh nhiều loại tài liệu, giảm công việc lặp lại. A sai vì phạm vi không chỉ gồm hướng dẫn sử dụng. C sai vì mô hình có thể mô tả sai hành vi của mã.

### Câu 7

Khi người dùng gửi câu hỏi cho chatbot hỏi đáp tài liệu đã được lập chỉ mục, thứ tự xử lý nào đúng?

A. Sinh câu trả lời, tạo embedding câu hỏi, tìm đoạn liên quan  
B. Tạo embedding câu hỏi, tìm đoạn liên quan, sinh câu trả lời  
C. Tìm đoạn liên quan, sinh câu trả lời, tạo embedding câu hỏi  
D. Tạo embedding câu hỏi, sinh câu trả lời, tìm đoạn liên quan  

**Đáp án:** B. **Giải thích:** Câu hỏi phải được đổi thành vector để tìm trong Vector Store. Các đoạn tìm được mới làm ngữ cảnh cho mô hình trả lời. A, C, D đặt ít nhất một bước trước khi đầu vào của bước đó có sẵn.

### Câu 8

Giả sử một công ty muốn chatbot trả lời theo quy định nội bộ. Quy định thay đổi thường xuyên và nhân viên cần biết đoạn nào là căn cứ. Hướng nào phù hợp nhất?

A. Huấn luyện một mô hình ngôn ngữ mới từ đầu bằng toàn bộ quy định  
B. Tinh chỉnh lại mô hình mỗi khi có một quy định được sửa đổi  
C. Truy xuất đoạn liên quan từ kho tài liệu rồi đưa vào prompt  
D. Dán toàn bộ kho tài liệu vào prompt của mọi câu hỏi nhân viên gửi  

**Đáp án:** C. **Giải thích:** RAG cho phép cập nhật bằng cách lập lại chỉ mục và hiển thị được đoạn đã dùng. A và B tốn công huấn luyện mà không tự cung cấp căn cứ. D tốn chi phí, có thể vượt giới hạn ngữ cảnh và gây nhiễu.

### Câu 9

Câu hỏi có vector $(1, 0)$. Ba đoạn tài liệu có vector X = $(3, 4)$, Y = $(0, 5)$ và Z = $(4, 3)$. Xếp theo độ tương đồng cosine từ cao xuống thấp, thứ tự nào đúng?

A. X, Z, Y  
B. Y, X, Z  
C. Z, Y, X  
D. Z, X, Y  

**Đáp án:** D. **Giải thích:** Độ tương đồng cosine của Z là 0,8, của X là 0,6 và của Y là 0 (tính tay). Vì vậy thứ tự là Z, X, Y. Các phương án còn lại đảo sai ít nhất một cặp.

### Câu 10

Một văn bản dài 2600 ký tự được chia thành các đoạn tối đa 1000 ký tự, hai đoạn liền nhau chồng lặp 200 ký tự. Cần bao nhiêu đoạn để phủ hết văn bản, nếu cắt đúng theo số ký tự?

A. 3 đoạn  
B. 2 đoạn  
C. 4 đoạn  
D. 5 đoạn  

**Đáp án:** A. **Giải thích:** Mỗi đoạn mới bắt đầu sau đoạn trước 800 ký tự. Ba đoạn là 0–1000, 800–1800 và 1600–2600, vừa phủ hết. Hai đoạn chỉ tới ký tự 1800, còn bốn hay năm đoạn là thừa.

### Câu 11

Trong một chatbot tài liệu viết bằng Python, cách phân công thư viện nào đúng?

A. FAISS đọc PDF, PyPDF2 lưu vector, Streamlit làm giao diện  
B. PyPDF2 đọc PDF, FAISS tìm kiếm vector, Streamlit làm giao diện  
C. Streamlit đọc PDF, FAISS làm giao diện, PyPDF2 tìm kiếm vector  
D. PyPDF2 đọc PDF, Streamlit tìm kiếm vector, FAISS làm giao diện  

**Đáp án:** B. **Giải thích:** PyPDF2 trích chữ từ PDF, FAISS tìm vector gần nhất, Streamlit dựng giao diện. A, C, D gán sai chức năng cho ít nhất hai thư viện. LangChain, nếu dùng, đóng vai trò nối các bước với dịch vụ AI.

### Câu 12

Đúng hay sai: Một chatbot dùng RAG sẽ không bao giờ trả lời sai, vì câu trả lời được lấy từ tài liệu của tổ chức.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hệ thống có thể truy xuất nhầm đoạn, tài liệu có thể đã cũ, hoặc mô hình diễn giải sai và thêm thông tin không có căn cứ. RAG giảm rủi ro nhưng không loại bỏ nó.

### Câu 13

Giả sử chatbot tài liệu của một trường học trả lời sai về hạn nộp học phí, dù tài liệu trong kho ghi đúng. Bước kiểm tra nào nên làm đầu tiên?

A. Đổi màu và bố cục của giao diện để người dùng dễ đọc câu trả lời  
B. Tinh chỉnh mô hình ngôn ngữ bằng toàn bộ tài liệu của trường  
C. Tăng độ ngẫu nhiên khi sinh để mô hình thử nhiều cách trả lời hơn  
D. Xem các đoạn được truy xuất có chứa thông tin hạn nộp hay không  

**Đáp án:** D. **Giải thích:** Cần xác định lỗi nằm ở bước truy xuất hay bước sinh. Nếu đoạn đúng không được lấy ra, hãy xem lại việc chia đoạn và tìm kiếm. A không liên quan đến nội dung, B tốn kém khi chưa biết nguyên nhân, C thường làm câu trả lời kém ổn định hơn.

### Câu 14

Đúng hay sai: Khi tìm kiếm ngữ nghĩa, câu hỏi và các đoạn tài liệu cần được tạo embedding bằng cùng một mô hình.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi mô hình embedding tạo ra một không gian vector riêng. Vector từ hai mô hình khác nhau nói chung không so sánh được với nhau, kể cả khi cùng số chiều. Đổi mô hình thì phải lập lại chỉ mục.

### Câu 15

Trả lời ngắn: Vì sao chatbot tài liệu cần chia tài liệu thành các đoạn nhỏ trước khi tạo embedding?

**Đáp án:** Đoạn nhỏ giúp mỗi vector đại diện cho một ý rõ ràng, nên tìm kiếm chính xác hơn. Nó cũng giúp chỉ đưa phần liên quan vào prompt, tránh vượt giới hạn độ dài và giảm chi phí.

### Câu 16

Trả lời ngắn: Giả sử bạn dùng AI tạo sinh để viết một hàm tính tiền cho cửa hàng. Trước khi đưa hàm vào sử dụng, bạn cần làm gì?

**Đáp án:** Đọc và hiểu mã, kiểm thử với cả trường hợp thường lẫn trường hợp biên, rà soát bảo mật và nhờ người khác xem lại theo quy trình của nhóm. Người đưa mã vào sử dụng vẫn chịu trách nhiệm về kết quả.

> [!TIP] Mẹo tự chấm
> Với mỗi câu sai, hãy ghi ra bạn nhầm ở khái niệm nào rồi đọc lại đúng dòng đó trong bảng thuật ngữ. Vài ngày sau làm lại đề mà không nhìn đáp án.

## 9. Tóm tắt kiến thức

- AI tạo sinh hỗ trợ thu thập yêu cầu, viết và sửa mã, tối ưu hiệu suất, kiểm thử và soạn tài liệu.
- Lợi ích chính là tăng năng suất, tiết kiệm chi phí, giảm bỏ sót và rút ngắn chu kỳ phát triển.
- Trong Agile, AI có thể soạn nháp Epic, User Story và Acceptance Criteria.
- Chatbot tài liệu chuẩn bị dữ liệu theo chuỗi: đọc tệp, chia đoạn, tạo embedding, lưu vào Vector Store.
- Khi có câu hỏi, hệ thống tạo embedding, tìm và xếp hạng đoạn phù hợp, rồi để mô hình soạn câu trả lời.
- RAG bổ sung kiến thức qua ngữ cảnh, còn fine-tuning thay đổi tham số mô hình.
- Luôn che thông tin nhạy cảm, kiểm chứng đầu ra và giữ trách nhiệm ở phía con người.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo bạn có thể học sâu hơn về **RAG** và **AI agent** (tác tử AI) để đưa mô hình ngôn ngữ lớn vào sản phẩm thật. Một bài tập khởi đầu vừa sức là dựng chatbot trên vài tài liệu không nhạy cảm của riêng bạn, soạn sẵn một bộ câu hỏi có đáp án, rồi kiểm tra xem hệ thống lấy đúng đoạn và trả lời đúng đến đâu.
