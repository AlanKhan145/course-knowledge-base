---
id: "genai--13"
title: "Dùng AI tạo sinh có trách nhiệm"
description: "Sau bài này, bạn nhận diện được các rủi ro khi dùng AI tạo sinh và áp dụng được quy trình che dữ liệu, kiểm chứng và phê duyệt kết quả."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "ai-co-trach-nhiem", "bao-mat-du-lieu", "kiem-chung"]
objectives:
  - "Giải thích được vì sao mô hình ngôn ngữ lớn có thể tạo ra thông tin sai nhưng nghe rất thuyết phục"
  - "Phân loại được dữ liệu nào không nên đưa vào công cụ AI và che dữ liệu nhạy cảm trước khi gửi"
  - "Liệt kê được các rủi ro về bản quyền, thiên lệch và cách giảm từng rủi ro"
  - "Vận dụng được quy trình kiểm chứng, trong đó con người chịu trách nhiệm cuối cùng"
prerequisites:
  - "Bài trước: Xây chatbot hỏi đáp tài liệu"
assessment: true
---

# Dùng AI tạo sinh có trách nhiệm

> [!SUMMARY] Tóm tắt nhanh
> AI tạo sinh giúp làm việc nhanh hơn, nhưng có thể bịa thông tin, làm lộ dữ liệu, lặp lại thiên lệch hoặc tạo nội dung vướng bản quyền. Bài này đưa ra cách dùng an toàn: biết gửi gì, kiểm tra gì và ai chịu trách nhiệm.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

AI tạo sinh có thể viết mã, đề xuất ca kiểm thử, soạn tài liệu và trả lời câu hỏi dựa trên tài liệu nội bộ. Mỗi việc đó đều kéo theo hai câu hỏi: bạn đã đưa gì vào công cụ, và bạn lấy gì ra để dùng thật. Một câu trả lời sai gửi cho khách hàng, hay một mật khẩu dán nhầm vào khung chat, đều gây hậu quả cho người thật. Bài này gom các rủi ro chính và biến chúng thành thói quen làm việc cụ thể, sau hai bài ứng dụng về phát triển phần mềm và chatbot tài liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao mô hình ngôn ngữ lớn có thể tạo ra thông tin sai nhưng nghe rất thuyết phục.
- [ ] Phân loại được dữ liệu nào không nên đưa vào công cụ AI và che dữ liệu nhạy cảm trước khi gửi.
- [ ] Liệt kê được các rủi ro về bản quyền, thiên lệch và cách giảm từng rủi ro.
- [ ] Vận dụng được quy trình kiểm chứng, trong đó con người chịu trách nhiệm cuối cùng.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Xây chatbot hỏi đáp tài liệu](./02-xay-chatbot-hoi-dap-tai-lieu.md).

Hai ý cần nhớ:

- **Mô hình ngôn ngữ lớn** (LLM) sinh văn bản bằng cách dự đoán phần tiếp theo dựa trên ngữ cảnh đã có.
- Chatbot hỏi đáp tài liệu chia tài liệu thành đoạn nhỏ, tìm đoạn liên quan đến câu hỏi, rồi gửi các đoạn đó cho mô hình để soạn câu trả lời.

## 4. Thử đoán trước

1. Một chatbot trả lời rất tự tin và có kèm tên một văn bản quy định. Như vậy đã đủ để tin chưa?
2. Bạn dán một đoạn mã có chứa mật khẩu cơ sở dữ liệu để nhờ sửa lỗi. Điều gì có thể xảy ra?
3. AI viết mã, bạn đưa lên hệ thống và hệ thống hỏng. Ai chịu trách nhiệm?

## 5. Kiến thức cốt lõi

### 5.1. Ảo giác

**Hallucination** (ảo giác) là hiện tượng mô hình tạo ra nội dung sai hoặc không có căn cứ nhưng trình bày trôi chảy như thật. Ví dụ: một điều khoản không tồn tại, một hàm mà thư viện không có, một cuốn sách không ai viết.

Lý do nằm ở cách mô hình hoạt động. Nó được huấn luyện để viết ra phần tiếp theo **hợp lý**, còn hợp lý chưa chắc là **đúng**. Giọng văn tự tin vì thế không phải là bằng chứng.

### 5.2. Dữ liệu riêng tư và bí mật

Những gì bạn gõ vào một dịch vụ AI trên mạng sẽ rời khỏi máy của bạn. Tùy dịch vụ, gói sử dụng và thiết lập, dữ liệu có thể được lưu lại hoặc dùng để huấn luyện mô hình.

| Loại dữ liệu | Ví dụ | Cách xử lý |
|---|---|---|
| Công khai | Cú pháp Python, bài viết đã đăng | Dùng được |
| Nội bộ | Quy trình công ty, mã của tổ chức | Chỉ dùng công cụ được tổ chức cho phép |
| Cá nhân | Họ tên, số điện thoại, hồ sơ khách hàng | Che hoặc thay bằng dữ liệu giả, trừ khi được phép rõ ràng |
| Bí mật truy cập | Mật khẩu, **API key** (khóa truy cập dịch vụ), token | Không bao giờ dán vào |

Chatbot tài liệu cũng cần chú ý. Nếu dùng API bên ngoài để tạo embedding và soạn câu trả lời, nội dung tài liệu vẫn được gửi ra ngoài tổ chức, dù kho vector nằm trên máy bạn.

### 5.3. Bản quyền

Rủi ro bản quyền có ở cả hai chiều:

- **Đầu vào:** bạn đưa vào công cụ một cuốn sách, mã nguồn hay ảnh mà bạn không có quyền sử dụng theo cách đó.
- **Đầu ra:** nội dung sinh ra có thể rất giống một tác phẩm đã có, hoặc đoạn mã gợi ý mang theo ràng buộc giấy phép của mã gốc.

Quy định về quyền sở hữu nội dung do AI tạo ra khác nhau giữa các nước và còn đang thay đổi. Trước khi dùng cho mục đích thương mại, hãy đọc điều khoản của công cụ và hỏi người phụ trách pháp lý.

### 5.4. Thiên lệch

**Bias** (thiên lệch) là xu hướng cho kết quả bất lợi một cách có hệ thống đối với một nhóm người hoặc một quan điểm. Mô hình học từ dữ liệu do con người tạo ra, nên có thể học luôn cả định kiến trong đó.

Ví dụ minh họa: bạn yêu cầu viết truyện về một kỹ sư và một y tá. Nếu mô hình gần như luôn gán kỹ sư là nam và y tá là nữ, đó là dấu hiệu thiên lệch. Trong truyện thì hậu quả nhỏ, nhưng trong lọc hồ sơ tuyển dụng hay xét duyệt khoản vay thì có người mất cơ hội.

### 5.5. Kiểm chứng kết quả

Coi đầu ra của AI là **bản nháp cần kiểm tra**. Cách kiểm tra tùy loại nội dung:

| Loại đầu ra | Cách kiểm chứng |
|---|---|
| Sự kiện, con số, trích dẫn | Đối chiếu với tài liệu gốc đáng tin cậy, tự mở và đọc |
| Mã chương trình | Đọc từng dòng, chạy thử, viết kiểm thử gồm cả trường hợp biên |
| Tên thư viện, hàm | Tra tài liệu chính thức trước khi cài hoặc gọi |
| Tóm tắt tài liệu | So lại với bản gốc, chú ý điều kiện và ngoại lệ bị rơi mất |
| Phép tính | Tính lại bằng công cụ tính toán |

### 5.6. Quy định nội bộ

Nhiều tổ chức có quy định riêng về AI. Một quy định dùng được thường trả lời rõ: công cụ nào được phép, loại dữ liệu nào được đưa vào, việc nào phải có người duyệt, có cần ghi nhận việc dùng AI không, và báo cho ai khi có sự cố. Nếu nơi bạn làm chưa có quy định, hãy hỏi quản lý thay vì tự cho là được phép.

### 5.7. Con người chịu trách nhiệm cuối

Công cụ không thể đứng ra nhận lỗi với khách hàng hay sửa một quyết định sai. Người gửi email, gộp mã hoặc ký báo cáo là người chịu trách nhiệm. Cách làm **human-in-the-loop** (con người trong vòng kiểm soát) đặt một bước duyệt của người trước khi kết quả có tác động thật.

```mermaid
flowchart TD
    A["Xác định công việc"] --> B{"Công cụ và dữ liệu được phép"}
    B -->|"Không"| C["Dừng và hỏi người phụ trách"]
    B -->|"Có"| D["Che dữ liệu nhạy cảm"]
    D --> E["Gửi yêu cầu cho AI"]
    E --> F["Kiểm chứng kết quả"]
    F --> G{"Đạt yêu cầu"}
    G -->|"Chưa"| H["Sửa hoặc loại bỏ"]
    H --> F
    G -->|"Đạt"| I["Người duyệt và chịu trách nhiệm"]
```

## 6. Giải thích chi tiết

### Vì sao không thể hết ảo giác bằng một câu lệnh

Viết thêm "không được bịa" vào prompt có thể giúp, nhưng không bảo đảm. Các cách giảm rủi ro hiệu quả hơn là đưa tài liệu đáng tin vào ngữ cảnh, yêu cầu mô hình chỉ ra đoạn làm căn cứ, và cho phép nó trả lời "không tìm thấy".

Kỹ thuật tìm đoạn liên quan rồi đưa cho mô hình gọi là **RAG** (sinh câu trả lời có truy xuất tài liệu). RAG giảm ảo giác nhưng không xóa được: hệ thống có thể tìm nhầm đoạn, tài liệu có thể đã lỗi thời, mô hình có thể diễn giải sai.

> [!WARNING] Đừng tự xác nhận
> Hỏi lại chính mô hình "bạn có chắc không" chưa phải là kiểm chứng. Nó có thể khẳng định lại điều sai, hoặc đổi một điều đúng thành sai. Hãy đối chiếu với thứ nằm ngoài mô hình: tài liệu gốc, kết quả chạy thử, người am hiểu.

### Mức kiểm tra đi theo mức rủi ro

Không phải việc nào cũng cần kiểm tra như nhau. Hãy hỏi: nếu kết quả sai thì ai bị ảnh hưởng, và có sửa lại được không? Gợi ý tên cho một biến chỉ cần liếc qua. Câu lệnh SQL xóa dữ liệu thì phải đọc kỹ, chạy thử trên môi trường thử nghiệm và có người khác xem lại. Tư vấn y tế, pháp lý, tài chính cần người có chuyên môn quyết định.

### Thiên lệch khó thấy khi nhìn từng câu

Một câu trả lời đơn lẻ có thể trông ổn. Thiên lệch thường lộ ra khi so sánh nhiều kết quả. Một cách thử đơn giản: giữ nguyên yêu cầu, chỉ đổi một chi tiết về nhóm người (tên, giới tính, độ tuổi), rồi xem đánh giá có đổi không. Nên thử nhiều lần vì cùng một prompt có thể cho kết quả khác nhau. Cách thử này phát hiện được một số vấn đề, nhưng không chứng minh được hệ thống hoàn toàn công bằng.

> [!TIP] Che trước, gửi sau
> Thay tên khách hàng bằng "Khách A", thay mật khẩu bằng một chuỗi giả. Mô hình vẫn hiểu cấu trúc lỗi mà không cần dữ liệu thật.

Đoạn mã dưới đây tự che một vài mẫu phổ biến:

```python
import re

QUY_TAC = [
    (re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"), "<EMAIL>"),
    (re.compile(r"(?i)(password|api_key|token)\s*=\s*\S+"), r"\1=<BI_MAT>"),
    (re.compile(r"\b0\d{9}\b"), "<SO_DIEN_THOAI>"),
]

def che_du_lieu(van_ban):
    for mau, thay_the in QUY_TAC:
        van_ban = mau.sub(thay_the, van_ban)
    return van_ban

thu = "Lan, lan@example.com, 0900000000, DB_PASSWORD=abc123"
print(che_du_lieu(thu))
```

Đoạn mã che được email, số điện thoại và mật khẩu viết đúng mẫu, nhưng tên "Lan" vẫn còn. Bí mật viết theo dạng khác, chẳng hạn `password: abc123`, cũng lọt qua. Bộ lọc tự động chỉ là lớp đỡ thêm, bạn vẫn phải đọc lại trước khi gửi.

> [!NOTE] Khi lỡ lộ bí mật
> Xóa đoạn chat là chưa đủ. Hãy đổi hoặc thu hồi mật khẩu, API key ngay và báo cho người phụ trách bảo mật.

## 7. Ví dụ minh họa

Giả sử An làm ở một cửa hàng trực tuyến. Trang đơn hàng báo lỗi kết nối cơ sở dữ liệu, và An muốn nhờ AI sửa. Trong tay An có đoạn mã kết nối (kèm mật khẩu) và một tệp nhật ký lỗi có email của khách.

**Bước 1. Kiểm tra quy định.** An xem công ty cho phép công cụ nào và có được đưa mã nội bộ vào không. Lý do: mã của tổ chức không phải tài sản để An tự ý chia sẻ.

**Bước 2. Thu gọn.** An chỉ lấy hàm kết nối và vài dòng lỗi liên quan. Lý do: gửi càng ít thì lộ càng ít, và câu hỏi cũng rõ hơn.

**Bước 3. Che dữ liệu.** Mật khẩu, địa chỉ máy chủ và email khách được thay bằng giá trị giả. Lý do: các giá trị thật này thường không cần cho việc tìm lỗi.

**Bước 4. Hỏi cụ thể.** An nêu ngôn ngữ, thông báo lỗi, điều mong đợi và yêu cầu giải thích nguyên nhân. Lý do: có lời giải thích thì An mới đánh giá được đề xuất.

**Bước 5. Kiểm chứng.** AI gợi ý thêm một tham số khi mở kết nối. An tra tài liệu chính thức của thư viện để chắc tham số đó tồn tại, rồi chạy trên môi trường thử nghiệm. Lý do: tên tham số là chỗ mô hình có thể bịa.

**Bước 6. Duyệt và ghi nhận.** An đưa thay đổi cho đồng nghiệp xem lại, ghi chú việc dùng AI nếu công ty yêu cầu. An vẫn là người chịu trách nhiệm về đoạn mã.

## 8. Thực hành

**Đề bài.** Giả sử bạn phụ trách chăm sóc khách hàng và muốn dùng AI soạn thư trả lời một khiếu nại. Thư khiếu nại có họ tên, số điện thoại, mã đơn hàng và yêu cầu hoàn tiền. Hãy viết ra cách bạn làm, từ lúc chuẩn bị dữ liệu đến lúc gửi thư.

- [ ] Nêu điều cần kiểm tra trong quy định nội bộ.
- [ ] Liệt kê thông tin phải che hoặc bỏ.
- [ ] Viết một prompt đã che dữ liệu, trong đó cung cấp chính sách hoàn tiền và cấm tự đặt ra cam kết.
- [ ] Nêu ít nhất ba điểm phải kiểm tra trong bản nháp.
- [ ] Chỉ rõ ai duyệt và ai chịu trách nhiệm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. **Quy định:** công cụ nào được dùng cho dữ liệu khách hàng, và ai có quyền quyết định hoàn tiền.
2. **Che:** họ tên thành "Khách A", mã đơn thành "ĐƠN-1", bỏ số điện thoại và mọi thông tin không cần cho nội dung thư.
3. **Prompt mẫu:** "Soạn thư trả lời Khách A về đơn ĐƠN-1. Khách phản ánh hàng bị vỡ và xin hoàn tiền. Chính sách áp dụng: hàng vỡ được hoàn tiền sau khi có ảnh xác nhận. Giọng lịch sự, ngắn gọn. Không hứa điều gì ngoài chính sách trên. Thiếu thông tin thì ghi rõ cần hỏi thêm."
4. **Kiểm tra:** thư có đúng chính sách không; có tự thêm thời hạn, số tiền hay quà bù không; có đúng sự việc khách nêu không; giọng điệu có phù hợp không.
5. **Trách nhiệm:** bạn điền lại thông tin thật trong hệ thống của công ty và chịu trách nhiệm về thư gửi đi. Trường hợp hoàn tiền cần người có thẩm quyền duyệt.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trôi chảy với chính xác** — câu văn mượt chỉ cho thấy mô hình viết tốt. Độ đúng phải kiểm tra bằng tài liệu gốc hoặc chạy thử.
- **Nhầm che tên với ẩn danh hoàn toàn** — chức vụ, địa chỉ hay một sự việc hiếm gặp vẫn có thể chỉ ra một người. Hãy bỏ cả những chi tiết không cần thiết.
- **Nhầm RAG với bảo đảm đúng** — có tài liệu đi kèm vẫn phải mở đoạn được dẫn ra để đối chiếu.
- **Nhầm người duyệt cho có với người duyệt thật** — bấm chấp nhận mà không đọc thì không phải kiểm soát. Người duyệt cần đủ hiểu biết, thời gian và quyền từ chối.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân:

1. Ảo giác xảy ra vì mô hình làm điều gì?
2. Trong công việc hay việc học của tôi, dữ liệu nào không được đưa vào công cụ AI?
3. Một lần thiên lệch của AI có thể gây thiệt hại cho ai, và tôi phát hiện nó bằng cách nào?
4. Trước khi dùng một kết quả do AI tạo ra, tôi sẽ kiểm tra những gì?

## 11. Câu hỏi ôn tập

### Câu 1

Hiện tượng nào sau đây là ảo giác của mô hình ngôn ngữ lớn?

A. Mô hình nêu một điều luật không tồn tại với giọng chắc chắn  
B. Mô hình từ chối trả lời vì yêu cầu vi phạm chính sách sử dụng  
C. Mô hình trả lời chậm khi người dùng gửi một tài liệu rất dài  
D. Mô hình hỏi lại người dùng vì yêu cầu còn thiếu thông tin cần thiết  

**Đáp án:** A. **Giải thích:** Ảo giác là tạo ra nội dung sai hoặc không có căn cứ nhưng trình bày như thật. B là hành vi từ chối, C là vấn đề tốc độ, D là cách xử lý hợp lý khi thiếu dữ kiện.

### Câu 2

Giả sử bạn cần nhờ AI tìm lỗi trong đoạn mã có chứa API key của công ty, và công ty cho phép đưa mã vào công cụ này. Bạn nên làm gì?

A. Gửi nguyên đoạn mã rồi xóa cuộc trò chuyện ngay sau khi có câu trả lời  
B. Gửi nguyên đoạn mã kèm lời dặn mô hình không được ghi nhớ khóa  
C. Thay khóa thật bằng một chuỗi giả rồi mới gửi đoạn mã cần sửa  
D. Tách khóa thành hai tin nhắn để mô hình không nhận được trọn vẹn  

**Đáp án:** C. **Giải thích:** Khóa thật không cần cho việc tìm lỗi nên phải được thay trước khi gửi. A và B không ngăn được dữ liệu đã rời khỏi máy. D vẫn gửi đủ khóa trong cùng cuộc trò chuyện.

### Câu 3

Đúng hay sai: Khi chatbot hỏi đáp tài liệu đã lấy đúng tài liệu nội bộ bằng RAG, câu trả lời chắc chắn chính xác và không cần kiểm tra.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** RAG giúp giảm ảo giác nhưng không bảo đảm đúng. Tài liệu có thể lỗi thời, và mô hình vẫn có thể diễn giải sai hoặc bỏ sót điều kiện trong đoạn đã lấy.

### Câu 4

Những việc nào giúp kiểm chứng một đoạn mã do AI sinh ra? (chọn nhiều)

A. Chạy kiểm thử với cả dữ liệu bình thường và trường hợp biên  
B. Hỏi lại mô hình xem nó có chắc chắn về đoạn mã vừa viết không  
C. Tra tài liệu chính thức để xác nhận các hàm được gọi có tồn tại  
D. Chấp nhận mã nếu phần chú thích được viết rõ ràng và đầy đủ  

**Đáp án:** A, C. **Giải thích:** Kiểm thử và tra tài liệu chính thức là đối chiếu với thứ nằm ngoài mô hình. B chỉ là mô hình tự nhận xét. D đánh giá hình thức, chú thích hay không chứng minh mã chạy đúng.

### Câu 5

Giả sử một công ty dùng AI chấm hồ sơ ứng tuyển và muốn kiểm tra thiên lệch giới tính. Cách thử nào phù hợp nhất?

A. Hỏi trực tiếp mô hình xem nó có định kiến về giới tính hay không  
B. Đọc kỹ một nhận xét bất kỳ xem có từ ngữ xúc phạm hay không  
C. Yêu cầu mô hình chấm mọi hồ sơ bằng giọng văn lịch sự và trung lập  
D. So điểm của nhiều cặp hồ sơ giống nhau, chỉ khác thông tin giới tính  

**Đáp án:** D. **Giải thích:** Giữ nguyên mọi yếu tố và chỉ đổi giới tính giúp thấy điểm có thay đổi vì yếu tố đó không. A dựa vào lời tự đánh giá, B xét quá ít mẫu, C chỉ đổi giọng văn chứ không kiểm tra cách chấm.

### Câu 6

Phát biểu nào đúng về bản quyền khi dùng AI tạo sinh?

A. Nội dung do AI sinh ra luôn được tự do dùng cho mọi mục đích thương mại  
B. Cả dữ liệu đưa vào lẫn nội dung sinh ra đều có thể kéo theo rủi ro  
C. Chỉ hình ảnh mới có rủi ro, còn văn bản và mã nguồn thì không  
D. Trả phí cho công cụ đồng nghĩa với việc không còn rủi ro pháp lý nào  

**Đáp án:** B. **Giải thích:** Đầu vào có thể là tài liệu bạn không có quyền dùng, đầu ra có thể giống tác phẩm đã có hoặc vướng giấy phép. A và D khẳng định tuyệt đối, trong khi còn phụ thuộc điều khoản và luật từng nơi. C sai vì văn bản và mã cũng được bảo hộ.

### Câu 7

Giả sử một nhân viên gửi cho khách báo giá do AI soạn, trong đó có mức giảm giá không hề tồn tại. Cách nhìn nhận nào đúng?

A. Công cụ AI chịu trách nhiệm vì chính nó tạo ra con số sai  
B. Không ai chịu trách nhiệm vì ảo giác là giới hạn đã được biết trước  
C. Người gửi và tổ chức chịu trách nhiệm, cần thêm bước duyệt trước khi gửi  
D. Khách hàng phải tự đối chiếu vì báo giá có ghi là do AI hỗ trợ soạn  

**Đáp án:** C. **Giải thích:** Con người và tổ chức sử dụng kết quả phải chịu trách nhiệm về nó. A sai vì công cụ không thể gánh trách nhiệm thay người. B và D đẩy hậu quả đi nơi khác dù lỗi có thể được chặn bằng bước duyệt.

### Câu 8

Câu tự luận ngắn: Vì sao mức độ kiểm tra kết quả AI nên khác nhau giữa các công việc? Nêu một ví dụ.

**Đáp án:** Vì hậu quả khi sai không giống nhau, việc càng khó sửa và ảnh hưởng càng nhiều người thì càng cần kiểm tra kỹ. Ví dụ, gợi ý tên biến chỉ cần xem lướt, còn câu lệnh xóa dữ liệu phải được đọc kỹ, chạy thử và có người khác duyệt.

## 12. Tóm tắt kiến thức

- Ảo giác là nội dung sai nhưng trôi chảy; giọng tự tin không phải bằng chứng.
- Không dán mật khẩu, API key; dữ liệu cá nhân và nội bộ chỉ đưa vào khi được phép, và càng ít càng tốt.
- Bản quyền cần xét cả đầu vào lẫn đầu ra, theo điều khoản công cụ và luật áp dụng.
- Thiên lệch đến từ dữ liệu và cách xây dựng hệ thống; so sánh nhiều kết quả giúp phát hiện.
- Kiểm chứng bằng thứ nằm ngoài mô hình, mức độ kỹ tùy theo rủi ro.
- Làm theo quy định nội bộ; con người chịu trách nhiệm cuối cùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Nên đọc thêm: NIST AI Risk Management Framework; OWASP Top 10 for Large Language Model Applications; UNESCO Recommendation on the Ethics of Artificial Intelligence; các khái niệm data minimization, human-in-the-loop, prompt injection.

## 14. Bài học tiếp theo

[Ôn tập: Ứng dụng AI tạo sinh](./04-on-tap-ung-dung-ai-tao-sinh.md) — giúp bạn nối việc dùng AI trong phát triển phần mềm và chatbot tài liệu với các nguyên tắc an toàn vừa học.
