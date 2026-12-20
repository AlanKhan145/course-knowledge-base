---
id: "nlp-1--19"
title: "Mô hình ngôn ngữ lớn là gì: lợi ích, thách thức và phân loại"
description: "Giải thích LLM, phân biệt kiến trúc và nhóm kích thước, đồng thời đánh giá lợi ích cùng giới hạn khi triển khai."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "kien-truc-mo-hinh"]
objectives:
  - "Giải thích LLM là gì và vì sao quy mô dữ liệu, tham số cùng hạ tầng có liên quan."
  - "So sánh ba kiến trúc Transformer và nhận diện kiểu kiến trúc thường gặp ở LLM."
  - "Phân loại tương đối các nhóm kích thước theo số tham số và môi trường chạy."
  - "Đánh giá lợi ích, rủi ro và lựa chọn nhóm mô hình ban đầu cho tình huống triển khai."
prerequisites:
  - "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
assessment: true
---

# Mô hình ngôn ngữ lớn là gì: lợi ích, thách thức và phân loại

> [!SUMMARY] Tóm tắt nhanh
> LLM có thể xử lý và sinh văn bản hữu ích ở nhiều tác vụ, nhưng năng lực đó đi cùng chi phí, sai sót và yêu cầu triển khai. Bài này giúp bạn hiểu chữ “lớn”, phân biệt kiến trúc và chọn nhóm mô hình để bắt đầu đánh giá.

## 1. Tổng quan

Transformer đã tạo ra một họ mô hình có thể học từ lượng văn bản lớn và dùng kiến thức đã học để xử lý yêu cầu mới. Ta thường gọi những mô hình ngôn ngữ có quy mô và năng lực rộng như vậy là **large language models (LLMs)** (mô hình ngôn ngữ lớn). Chúng hữu ích cho nhiều công việc, nhưng câu trả lời trôi chảy không đảm bảo đúng. Đây là bài mở đầu Module 4; các bài tiếp theo sẽ bàn sâu hơn về cách mô hình được điều chỉnh để giao tiếp và cách biểu diễn hội thoại.

## 2. Mục tiêu học tập

- [ ] Giải thích LLM là gì và vì sao quy mô dữ liệu, tham số cùng hạ tầng có liên quan.
- [ ] So sánh ba kiến trúc Transformer và nhận diện kiểu kiến trúc thường gặp ở LLM.
- [ ] Phân loại tương đối các nhóm kích thước theo số tham số và môi trường chạy.
- [ ] Đánh giá lợi ích, rủi ro và lựa chọn nhóm mô hình ban đầu cho tình huống triển khai.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ lại [Ôn tập Module 3: thuật ngữ và đề kiểm tra](../03-ba-kich-ban-thuc-te/04-on-tap-module-3.md). Hai ý nền tảng cần thiết là: mô hình học các mẫu từ dữ liệu huấn luyện, và tham số là những giá trị được cập nhật để mô hình biểu diễn các mẫu đó. Bạn không cần nhớ công thức Transformer để theo dõi bài này.

## 4. Thử đoán trước

1. Một câu trả lời nghe rất thuyết phục có chắc là đúng không?
2. Vì sao cùng một mô hình có thể hữu ích trong ứng dụng này nhưng quá nặng cho ứng dụng khác?
3. Một mô hình có ít hơn một tỷ tham số có tự động là LLM không?

## 5. Kiến thức cốt lõi

### 5.1. LLM là gì?

LLM là mô hình NLP được thiết kế để hiểu và sinh văn bản phức tạp, có vẻ tự nhiên và thuyết phục. Khả năng này hình thành từ quá trình học trên dữ liệu quy mô lớn, cùng số lượng tham số lớn và cách tổ chức, huấn luyện, sử dụng mô hình. “Lớn” vì thế vừa nói đến quy mô tham số, vừa gợi ý nhu cầu tài nguyên tính toán và phần mềm phù hợp.

LLM là công cụ mạnh, có thể mở rộng cho nhiều nhiệm vụ. Có thể xem chúng là một ví dụ nổi bật về trí thông minh nhân tạo có thể mở rộng do con người tạo ra. Điều đó không có nghĩa chúng là **artificial general intelligence (AGI)** (trí tuệ nhân tạo tổng quát). LLM hiện không phải một trí tuệ tổng quát có thể làm mọi việc như con người; tuy vậy, trên một số câu hỏi và nhiệm vụ, chúng có kiến thức hoặc khả năng giải quyết vấn đề vượt mức trung bình của con người.

### 5.2. Ba kiến trúc Transformer

**Transformer** là kiến trúc nền tảng của nhiều mô hình ngôn ngữ hiện đại. Có ba kiểu tổ chức thường gặp:

- **Encoder-only** (chỉ bộ mã hóa) tạo biểu diễn văn bản để phân tích, phân loại hoặc tìm thông tin.
- **Decoder-only** (chỉ bộ giải mã) dự đoán phần tiếp theo của chuỗi, phù hợp với sinh văn bản.
- **Encoder–Decoder** (bộ mã hóa–giải mã) đọc một chuỗi đầu vào rồi tạo chuỗi đầu ra, thường dùng cho tác vụ chuyển đổi văn bản.

Sơ đồ khái quát:

```mermaid
flowchart TD
    A["Transformer"] --> B["Encoder-only"]
    A --> C["Decoder-only"]
    A --> D["Encoder–Decoder"]
    C --> E["Đa số LLM hiện nay"]
```

Đa số LLM hiện nay thuộc kiểu chỉ Decoder. GPT-4, LLaMA, Mistral và Gemma thường được xếp vào nhóm này. Riêng GPT-4, chi tiết kiến trúc không được công bố; cách xếp loại decoder-only là cách hiểu phổ biến, không phải xác nhận chính thức.

### 5.3. Kích thước là tương đối

Không có ranh giới cố định nào mà từ đó mọi mô hình đều được gọi là LLM. Một cách phân loại thực dụng là xem quy mô tham số cùng khả năng phần cứng: mô hình cực lớn thường cần cụm GPU chuyên dụng; mô hình vừa có thể chạy trên một máy hoặc GPU của người dùng; mô hình nhỏ có thể phù hợp với môi trường hạn chế hơn. Các mốc dưới đây là tương đối, không phải chuẩn cứng.

| Nhóm | Số tham số theo tài liệu khóa học | Nơi chạy điển hình | Ví dụ |
|---|---:|---|---|
| Lớn | 70B | Cụm GPU chuyên dụng | LLaMA, Mistral |
| Vừa | 7B | Một máy hoặc GPU người dùng | Mô hình 7B |
| Nhỏ | 2B–4B | Thiết bị hoặc máy có tài nguyên hạn chế hơn, tùy mô hình | Dòng Phi |
| Dưới ngưỡng thường gọi là LLM | <1B | Tùy bài toán và hạ tầng | Có thể gần nhóm mô hình NLP cũ như BERT |

Trong bảng, B nghĩa là tỷ tham số. Các con số là mốc minh họa trong tài liệu khóa học, không phải định nghĩa chính thức. Riêng BERT là họ mô hình encoder-only; việc một mô hình nhỏ có kiểu ứng dụng hoặc quy mô gợi nhớ mô hình cũ không khiến kiến trúc của nó giống LLM decoder-only.

> [!NOTE] Hiệu chỉnh
> Tài liệu khóa học ghi “dòng Fae”; tên đúng trong ví dụ mô hình nhỏ của Microsoft là dòng Phi. Ngưỡng “lớn” không cố định. Các nhóm trong bảng chỉ là cách phân loại tương đối theo quy mô và phần cứng.

### 5.4. Vì sao LLM quan trọng, và điều gì có thể sai?

LLM có thể cung cấp kiến thức thực tế rộng và hỗ trợ giải quyết vấn đề phức tạp hiệu quả. Chẳng hạn, người dùng có thể yêu cầu giải thích một đoạn văn, phác thảo các bước xử lý một vấn đề, hoặc tạo bản nháp để con người biên tập. Năng lực tổng quát giúp một mô hình được dùng cho nhiều nhiệm vụ, nhưng không loại bỏ nhu cầu kiểm tra.

Mô hình có thể tự tin nói sai, bịa chi tiết không có căn cứ hoặc tạo nội dung vô nghĩa. Khả năng diễn đạt tốt chỉ phản ánh hình thức ngôn ngữ, không phải bằng chứng rằng mọi phát biểu đã được xác minh. Triển khai cũng khó khăn và tốn kém; nếu chọn mô hình, dữ liệu, đánh giá hay cách tích hợp không phù hợp thì dự án dễ thất bại.

### 5.5. Quy mô trọng số và bộ nhớ

Một phép tính sơ bộ giúp hình dung riêng phần bộ nhớ lưu trọng số. Nếu mỗi tham số được lưu bằng 16 bit, tương đương 2 byte, thì số tham số nhân với 2 byte cho dung lượng trọng số. Ví dụ tính toán: mô hình 7B cần khoảng 14 GB cho trọng số; 70B cần khoảng 140 GB; 3B cần khoảng 6 GB. Đây là phép tính từ số tham số và độ chính xác lưu trữ, không phải kết quả đo toàn bộ bộ nhớ khi chạy.

> [!WARNING] Chưa đủ
> Bộ nhớ trọng số không bao gồm mọi khoản phát sinh khi suy luận hoặc huấn luyện, như bộ nhớ cho dữ liệu trung gian và trạng thái huấn luyện. Vì vậy không thể chỉ nhìn phép nhân trên rồi kết luận chắc chắn mô hình chạy được trên một GPU. Các yếu tố này sẽ được học ở module sau.

## 6. Giải thích chi tiết

### 6.1. “Lớn” không chỉ là một con số

Hai mô hình cùng số tham số vẫn có thể khác nhau về kiến trúc, cách huấn luyện, độ chính xác số, độ dài đầu vào, và cách tối ưu triển khai. Vì thế, con số tham số là một chỉ báo hữu ích nhưng không thể mô tả trọn vẹn tốc độ, chất lượng hay chi phí. Khi cần chọn mô hình, hãy bắt đầu từ tác vụ và giới hạn phần cứng, sau đó thử nghiệm trên dữ liệu gần với tình huống thật.

### 6.2. Lợi ích cần đi cùng kiểm chứng

Kiến thức rộng giúp mô hình trả lời nhiều dạng câu hỏi mà không cần xây riêng một mô hình cho từng nhiệm vụ. Nhưng một câu trả lời sai vẫn có thể trông hợp lý. Với thông tin quan trọng, cần đối chiếu tài liệu đáng tin cậy hoặc để người có chuyên môn duyệt. Với nội dung vô nghĩa, hãy kiểm tra xem yêu cầu có rõ không, đầu vào có đủ dữ kiện không, và đầu ra có được đánh giá bằng tiêu chí phù hợp không.

> [!TIP] Chọn điểm bắt đầu
> Viết rõ tác vụ, người dùng, môi trường chạy và cách nhận biết câu trả lời đạt yêu cầu. Sau đó mới so sánh các nhóm kích thước. Mô hình nhỏ hơn có thể đủ tốt cho tác vụ hẹp, còn mô hình lớn hơn không tự động phù hợp hơn.

### 6.3. Chiến lược triển khai

Một chiến lược tốt thường bắt đầu bằng phạm vi hẹp: xác định đầu vào và đầu ra mong muốn, thử mô hình trên ví dụ đại diện, ghi nhận lỗi, rồi cân nhắc chi phí vận hành và cách con người kiểm tra kết quả. Nếu chưa xác định được thế nào là thành công, tăng kích thước mô hình có thể chỉ làm hệ thống đắt hơn mà không sửa được nguyên nhân gốc, chẳng hạn dữ liệu thiếu hoặc yêu cầu mơ hồ.

> [!NOTE] Không đồng nhất
> “Có kiến thức” không đồng nghĩa “biết nguồn của từng câu trả lời”; “giải quyết được vấn đề” trong một số trường hợp cũng không có nghĩa mô hình hiểu và suy luận ổn định ở mọi tình huống.

## 7. Ví dụ minh họa

Giả sử một nhóm cần trợ lý nội bộ để trả lời câu hỏi về quy trình công việc. Họ có một máy chủ đơn, không có cụm GPU chuyên dụng và muốn nhân viên kiểm tra các câu trả lời quan trọng.

1. **Xác định tác vụ:** trợ lý cần đọc câu hỏi và tạo văn bản trả lời. Đây là tác vụ sinh ngôn ngữ, nên có thể bắt đầu khảo sát một mô hình decoder-only.
2. **Đặt giới hạn:** vì chỉ có một máy, nhóm nên thử một mô hình cỡ vừa như mốc 7B, hoặc nhỏ hơn nếu hạ tầng hạn chế. Đây chỉ là lựa chọn thử ban đầu; 7B không bảo đảm phù hợp.
3. **Tính riêng trọng số:** với giả định lưu 16 bit, tính tay 7 tỷ × 2 byte = 14 tỷ byte, xấp xỉ 14 GB theo cách quy đổi thập phân. Con số này chỉ là trọng số, chưa gồm phần bộ nhớ khác.
4. **Kiểm tra rủi ro:** nhóm thử trên các câu hỏi đại diện, xem câu trả lời có sai tự tin, bịa nội dung hay vô nghĩa không, rồi đối chiếu với quy trình đã được phê duyệt.
5. **Ra quyết định:** chỉ triển khai thử nghiệm khi chất lượng, tài nguyên và quy trình kiểm tra đáp ứng yêu cầu. Nếu không, có thể thu hẹp tác vụ hoặc đánh giá lựa chọn khác.

Lý do của từng bước là tách riêng ba câu hỏi: mô hình có làm được việc không, có chạy được trên hạ tầng không, và có cách phát hiện lỗi không.

## 8. Thực hành

Giả sử bốn nhóm có các nhu cầu sau. Với mỗi nhóm, chọn một nhóm kích thước ban đầu để thử và nêu lý do. Đây là giả thuyết lựa chọn; phải thử nghiệm để xác nhận trên dữ liệu và phần cứng thật.

- Chatbot nội bộ chạy trên một máy.
- Hệ thống cần chạy trên điện thoại.
- Nghiên cứu có thể dùng cụm GPU chuyên dụng.
- Phân loại email theo nhãn, không cần tạo câu trả lời dài.

Checklist:

- [ ] Ghép từng tình huống với nhóm lớn, vừa, nhỏ hoặc mô hình NLP chuyên biệt phù hợp.
- [ ] Nêu một giới hạn quan trọng của lựa chọn.
- [ ] Phân biệt năng lực cần thiết với số tham số lớn nhất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Chatbot trên một máy: bắt đầu thử nhóm vừa, chẳng hạn mốc 7B, nếu bộ nhớ và tốc độ đáp ứng. Có thể cần nhóm nhỏ hơn; phép tính trọng số không đủ để xác nhận khả năng chạy.
- Hệ thống trên điện thoại: bắt đầu thử nhóm nhỏ 2B–4B hoặc nhỏ hơn nếu cần. Cần kiểm tra chất lượng, bộ nhớ và tốc độ thực tế trên thiết bị.
- Nghiên cứu dùng cụm GPU: có thể thử nhóm lớn 70B nếu tác vụ cần năng lực đó và nhóm có tài nguyên, quy trình đánh giá phù hợp. Cụm GPU không tự bảo đảm kết quả tốt.
- Phân loại email: ưu tiên thử mô hình encoder hoặc mô hình phân loại phù hợp, thay vì mặc định dùng LLM lớn. BERT là ví dụ kiến trúc encoder-only đã học trước đó.

Cả bốn lựa chọn chỉ là điểm bắt đầu. Cần thử nghiệm để xác nhận trên tập dữ liệu đại diện, phần cứng đích và tiêu chí chất lượng cụ thể.

</details>

## 9. Những lỗi thường gặp

- **Nhầm LLM với AGI** — LLM có năng lực rộng nhưng không phải trí tuệ tổng quát có thể làm mọi việc.
- **Nhầm câu trả lời trôi chảy với câu trả lời đúng** — kiểm tra nội dung và căn cứ, vì mô hình có thể sai tự tin hoặc bịa thông tin.
- **Nhầm số tham số với toàn bộ chi phí bộ nhớ** — trọng số chỉ là một phần; huấn luyện còn cần tài nguyên khác.
- **Nhầm mốc kích thước với chuẩn phân loại cố định** — ranh giới LLM và mô hình nhỏ không có con số phổ quát.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích “mô hình ngôn ngữ lớn” bằng lời của bạn, nhắc đến dữ liệu và tham số.
2. Vì sao có thể nói LLM hữu ích mà vẫn chưa phải AGI?
3. Nêu một lợi ích và hai rủi ro cần kiểm tra khi dùng LLM.
4. Mô tả cách bạn chọn nhóm kích thước cho một ứng dụng có giới hạn phần cứng.

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả LLM phù hợp nhất?

A. Mô hình NLP có thể học trên quy mô dữ liệu và tham số lớn để xử lý, sinh văn bản phức tạp  
B. Bất kỳ chương trình nào trả về một câu bằng ngôn ngữ tự nhiên sau một yêu cầu  
C. Một hệ thống có trí tuệ tổng quát và năng lực ngang con người trong mọi nhiệm vụ  
D. Một mô hình luôn cần cụm GPU, bất kể kích thước hay cách triển khai  

**Đáp án:** A. **Giải thích:** LLM gắn với năng lực ngôn ngữ và quy mô đáng kể, nhưng không đồng nghĩa mọi chatbot đều là LLM, cũng không đồng nghĩa AGI.

### Câu 2

Kiến trúc nào dự đoán phần tiếp theo của chuỗi và thường được dùng cho sinh văn bản?

A. Encoder-only, vì chỉ tạo biểu diễn đầu vào  
B. Decoder-only, vì mô hình hóa phần tiếp theo của chuỗi  
C. Encoder–Decoder, vì chỉ phân loại văn bản đầu vào  
D. Mọi kiến trúc Transformer đều giống nhau về cách sinh  

**Đáp án:** B. **Giải thích:** Decoder-only dự đoán token tiếp theo theo chuỗi. Encoder-only thiên về biểu diễn đầu vào; encoder–decoder đọc đầu vào rồi tạo đầu ra theo cấu trúc khác.

### Câu 3

Một nhóm muốn bắt đầu thử mô hình trên một máy duy nhất. Nhóm kích thước nào là mốc vừa hợp lý để khảo sát theo cách phân loại trong bài?

A. 70B, vì mọi máy đơn đều đủ bộ nhớ cho mô hình lớn  
B. Dưới 1B, vì đây là định nghĩa bắt buộc cho mọi mô hình LLM  
C. 7B, vì nhóm vừa có thể chạy trên một máy tùy hạ tầng  
D. 2B–4B, vì mọi ứng dụng chỉ chạy được với nhóm nhỏ  

**Đáp án:** C. **Giải thích:** 7B là mốc nhóm vừa trong cách phân loại tương đối. Khả năng thực tế còn phụ thuộc phần cứng và nhu cầu; các phương án khác khẳng định quá mức.

### Câu 4

Giả sử cần chọn nhận định đúng về lợi ích và giới hạn của LLM (chọn nhiều).

A. LLM có thể hỗ trợ giải quyết vấn đề phức tạp hiệu quả.  
B. Câu trả lời trôi chảy luôn bảo đảm thông tin đã được kiểm chứng.  
C. LLM có thể tạo nội dung vô nghĩa hoặc bịa thông tin.  
D. Triển khai thường không cần chiến lược vì mô hình tự thích ứng với mọi hạ tầng.  

**Đáp án:** A, C. **Giải thích:** LLM có thể hỗ trợ vấn đề phức tạp nhưng cũng có thể sai hoặc bịa. Độ trôi chảy không phải kiểm chứng; triển khai thiếu chiến lược có thể thất bại.

### Câu 5

Đúng hay sai: LLM hiện nay đều là decoder-only và GPT-4 đã công bố đầy đủ chi tiết kiến trúc của mình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đa số LLM hiện nay là decoder-only, không phải tất cả. Chi tiết kiến trúc GPT-4 không được công bố; cách xếp loại phổ biến không phải xác nhận chính thức.

### Câu 6

Với giả định lưu trọng số ở 16 bit, mỗi tham số dùng 2 byte. Mô hình 3B cần khoảng bao nhiêu bộ nhớ cho riêng trọng số?

A. 3 GB  
B. 14 GB  
C. 70 GB  
D. 6 GB  

**Đáp án:** D. **Giải thích:** Tính tay: 3 tỷ tham số × 2 byte = 6 tỷ byte, xấp xỉ 6 GB theo quy ước thập phân. Đây chưa phải tổng bộ nhớ chạy hoặc huấn luyện.

### Câu 7

Vì sao số tham số không đủ để xác định một mô hình có phù hợp với ứng dụng hay không?

**Đáp án:** Cần xét thêm kiến trúc, tác vụ, chất lượng trên dữ liệu đại diện, phần cứng và cách vận hành. Số tham số không cho biết mô hình luôn đúng hay chắc chắn chạy được trên máy đích.

## 12. Tóm tắt kiến thức

- LLM là mô hình ngôn ngữ quy mô lớn về dữ liệu và tham số, cần tài nguyên cùng phần mềm phù hợp.
- LLM có thể hữu ích và mở rộng cho nhiều việc, nhưng không phải AGI.
- Ba kiểu kiến trúc Transformer là encoder-only, decoder-only và encoder–decoder; đa số LLM hiện nay thuộc kiểu decoder-only.
- Các mốc 70B, 7B, 2B–4B và dưới 1B là cách phân nhóm tương đối theo quy mô và phần cứng.
- LLM có thể sai tự tin, bịa thông tin hoặc sinh nội dung vô nghĩa; triển khai cần chiến lược và kiểm chứng.
- Dung lượng trọng số không phản ánh toàn bộ bộ nhớ và chi phí vận hành.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt)
- Transformer
- Encoder-only
- Decoder-only
- Encoder–Decoder
- Artificial General Intelligence

## 14. Bài học tiếp theo

Tiếp tục với [RLHF: dạy mô hình giao tiếp từ phản hồi của con người](./02-rlhf-day-llm-giao-tiep.md) để tìm hiểu cách phản hồi của con người được dùng nhằm điều chỉnh hành vi giao tiếp của mô hình.
