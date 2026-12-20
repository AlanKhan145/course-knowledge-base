---
id: "nlp-1--20"
title: "RLHF: dạy mô hình giao tiếp từ phản hồi của con người"
description: "Giải thích cách tiền huấn luyện, tinh chỉnh có giám sát và phản hồi xếp hạng của con người phối hợp để giúp LLM tạo câu trả lời hữu ích hơn."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "rlhf"]
objectives:
  - "Giải thích vì sao mục tiêu dự đoán từ kế tiếp chưa đủ để tạo hành vi hội thoại đáng tin cậy."
  - "Phân biệt tiền huấn luyện, tinh chỉnh có giám sát và RLHF theo dữ liệu, mục tiêu, người tham gia."
  - "Mô tả quy trình RLHF điển hình từ xếp hạng phản hồi đến tối ưu mô hình."
  - "Vận dụng tiêu chí chất lượng để xếp hạng câu trả lời và nhận diện rủi ro của phản hồi con người."
prerequisites:
  - "Mô hình ngôn ngữ lớn là gì: lợi ích, thách thức và phân loại"
assessment: true
---

# RLHF: dạy mô hình giao tiếp từ phản hồi của con người

> [!SUMMARY] Tóm tắt nhanh
> LLM ban đầu học dự đoán phần tiếp theo của văn bản, nhưng chatbot cần biết trả lời theo mục tiêu và ngữ cảnh hội thoại. Bài học phân biệt tiền huấn luyện, tinh chỉnh có giám sát và RLHF, trong đó đánh giá của con người giúp định hướng chất lượng câu trả lời.

## 1. Tổng quan

Một mô hình ngôn ngữ lớn (LLM) có thể tạo văn bản trôi chảy nhờ học quy luật trong các chuỗi văn bản. Tuy nhiên, mục tiêu dự đoán phần tiếp theo không tự quy định mô hình phải nhận câu hỏi, trả lời ra sao hay xử lý lượt hội thoại tiếp theo. Để dùng mô hình trong chatbot và hỏi đáp, người ta thường tinh chỉnh mô hình bằng ví dụ hội thoại rồi tiếp tục căn chỉnh bằng phản hồi của con người. Bài này giải thích chuỗi bước đó, trọng tâm là **RLHF** (reinforcement learning from human feedback, học tăng cường từ phản hồi con người).

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao dự đoán token tiếp theo chưa đủ để bảo đảm phản hồi phù hợp.
- [ ] Phân biệt tiền huấn luyện, tinh chỉnh có giám sát và RLHF.
- [ ] Mô tả vai trò của ví dụ mẫu, xếp hạng con người và mô hình phần thưởng trong quy trình điển hình.
- [ ] Xếp hạng câu trả lời theo tiêu chí rõ ràng và nhận diện rủi ro khi tối ưu sai mục tiêu.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Mô hình ngôn ngữ lớn là gì: lợi ích, thách thức và phân loại](./01-llm-la-gi-loi-ich-va-thach-thuc.md). Hai ý cần nhớ: GPT thuộc nhóm mô hình chỉ bộ giải mã (**decoder-only**, chỉ có các khối giải mã), và mô hình ngôn ngữ có thể được huấn luyện để dự đoán token tiếp theo dựa trên ngữ cảnh trước đó. Token là đơn vị văn bản mà mô hình xử lý; token có thể là một từ, một phần từ hoặc dấu câu.

## 4. Thử đoán trước

1. Nếu mô hình giỏi nối tiếp văn bản, vì sao vẫn có thể trả lời câu hỏi một cách lạc đề?
2. Với cùng một câu hỏi, điều gì giúp chọn câu trả lời hữu ích hơn giữa nhiều câu trả lời có vẻ trôi chảy?
3. Có thể viết một hàm điểm cố định để đo mọi khía cạnh như lịch sự, đúng trọng tâm và an toàn không?

## 5. Kiến thức cốt lõi

### 5.1. Dự đoán tiếp nối không đồng nghĩa với hiểu định dạng hội thoại

LLM kiểu decoder-only thường được huấn luyện bằng **causal language modeling** (mô hình hóa ngôn ngữ nhân quả): nhìn phần văn bản trước và dự đoán token kế tiếp. Chẳng hạn, sau chuỗi “Thủ đô của Pháp là”, mô hình học cách tiếp nối bằng một từ hợp lý trong ngữ cảnh.

Mục tiêu này không tự tạo ra một khuôn cố định cho đầu vào và đầu ra. Một đoạn văn, câu hỏi, lời thoại hay hướng dẫn đều là chuỗi văn bản mà mô hình tiếp nối. Trong ứng dụng, chatbot và hệ thống hỏi đáp cần tương tác qua nhiều lượt, xử lý nhiều kiểu yêu cầu và tạo phản hồi phù hợp. Đây là khoảng cách giữa mục tiêu huấn luyện ban đầu và hành vi mà ứng dụng mong muốn.

### 5.2. Ba giai đoạn thường gặp

**Pre-training** (tiền huấn luyện) giúp mô hình học quy luật ngôn ngữ từ các chuỗi văn bản. Sau đó, **supervised fine-tuning**, viết tắt SFT (tinh chỉnh có giám sát), dùng ví dụ đầu vào và câu trả lời mẫu để dạy mô hình phản hồi theo nhiệm vụ, trò chuyện và trả lời câu hỏi. Cuối cùng, RLHF dùng đánh giá của con người về nhiều câu trả lời để định hướng mô hình về phản hồi được ưa thích.

Quy trình điển hình có thể khái quát như sau:

\`\`\`mermaid
flowchart TD
    A["Tiền huấn luyện dự đoán token tiếp theo"] --> B["SFT học từ hội thoại và câu trả lời mẫu"]
    B --> C["Người đánh giá xếp hạng nhiều phản hồi"]
    C --> D["Huấn luyện mô hình phần thưởng"]
    D --> E["Học tăng cường tối ưu mô hình hội thoại"]
\`\`\`

Ở bước SFT, câu hỏi có đáp án mẫu là dữ liệu giám sát. Trong RLHF thực sự, người đánh giá thường so sánh một số phản hồi do mô hình sinh ra thay vì chỉ đưa cho mô hình đáp án cố định.

| Giai đoạn | Dữ liệu chính | Mục tiêu | Người tham gia |
|---|---|---|---|
| Tiền huấn luyện | Chuỗi văn bản | Dự đoán token tiếp theo theo ngữ cảnh trước | Bộ dữ liệu và quy trình huấn luyện |
| SFT | Truy vấn cùng phản hồi mẫu, thường ở dạng hội thoại | Học cách phản hồi nhiều đầu vào và theo cấu trúc hội thoại | Người tạo hoặc tuyển chọn ví dụ |
| RLHF | Truy vấn cùng các phản hồi được con người so sánh, xếp hạng | Học xu hướng ưu tiên câu trả lời chất lượng hơn | Người đánh giá và quy trình tối ưu |

### 5.3. RLHF dùng phản hồi thay cho luật thưởng viết sẵn

Trong một số nhiệm vụ, việc viết hàm thưởng cố định rất khó. Chất lượng câu trả lời có thể phụ thuộc vào độ đúng, mức hữu ích, cách diễn đạt, sắc thái và sự phù hợp với tình huống. RLHF khai thác phản hồi của người đánh giá để biểu diễn những ưu tiên này.

Quy trình thường bắt đầu bằng việc mô hình tạo nhiều câu trả lời cho cùng một truy vấn. Con người xếp hạng chúng. Các xếp hạng được dùng để huấn luyện một **reward model** (mô hình phần thưởng), tức mô hình ước lượng phản hồi nào được ưu tiên. Sau đó, thuật toán học tăng cường dùng tín hiệu phần thưởng để tối ưu mô hình hội thoại. Đây là mô tả tổng quát; bài này không đi sâu vào thuật toán cụ thể.

### 5.4. Xếp hạng truyền đạt sắc thái

Giả sử người dùng hỏi: “Nơi đáng ghé thăm ở Tokyo?” Mô hình sinh bốn phản hồi, ký hiệu A, B, C, D. Người đánh giá xếp C > B > A > D, nghĩa là C được ưa thích hơn B, B hơn A, và A hơn D. Một xếp hạng như vậy truyền đạt thứ tự ưu tiên mà một nhãn đúng/sai đơn giản khó biểu diễn.

Với bốn phản hồi, thứ tự đầy đủ hàm ý sáu cặp so sánh: C>B, C>A, C>D, B>A, B>D và A>D. Tính tay: số cặp là 4 × 3 / 2 = 6. Mô hình không chỉ biết một câu “đúng”; dữ liệu phản ánh mức độ ưu tiên giữa các cách trả lời.

## 6. Giải thích chi tiết

### Từ đáp án mẫu đến sở thích

Tinh chỉnh trước RLHF đặt nền móng cho hội thoại. Mô hình được cung cấp truy vấn cùng phản hồi mẫu, qua đó học cách đáp ứng nhiều loại đầu vào và nhận ra cấu trúc trao đổi. Ví dụ, với câu “Thủ đô của Pháp là gì?”, phản hồi mẫu “Paris” dạy một ánh xạ câu hỏi–trả lời rõ ràng. Với câu “Làm sao tẩy vết cà phê trên áo?”, một phản hồi thực tế, giàu thông tin có thể trình bày các bước xử lý. Đây là ví dụ SFT: mô hình học từ câu trả lời đã được đưa ra.

RLHF chuyển trọng tâm sang sở thích giữa các ứng viên. Mô hình nhận một truy vấn rồi tạo nhiều phản hồi; con người đánh giá hoặc xếp hạng theo chất lượng. Qua nhiều vòng thu thập phản hồi và tối ưu, mô hình có thể cải thiện cách đưa ra câu trả lời hữu ích, phù hợp sắc thái hơn. Quy trình lặp lại không chỉ dùng cho lần huấn luyện ban đầu; phản hồi thực tế có thể giúp đội phát triển tinh chỉnh mô hình tiếp tục.

> [!NOTE] Hiệu chỉnh
> Đưa truy vấn kèm câu trả lời mẫu vào RLHF là cách phân loại chưa chính xác. Theo cách gọi chuẩn, đây là SFT và thường diễn ra trước RLHF; RLHF thực sự dùng xếp hạng hoặc so sánh của con người làm tín hiệu phản hồi.

> [!TIP] Đánh giá rõ
> Khi xếp hạng, hãy nêu tiêu chí trước: đúng yêu cầu, đủ thông tin cần thiết, dễ làm theo và có giọng điệu phù hợp. Tiêu chí rõ giúp giảm việc đánh giá chỉ theo sở thích cá nhân.

> [!WARNING] Tín hiệu lệch
> Phản hồi con người có thể mang thiên kiến hoặc bỏ sót khía cạnh quan trọng. Nếu người đánh giá ưu tiên câu nghe tự tin hơn câu chính xác, mô hình phần thưởng có thể học sai ưu tiên; tối ưu theo tín hiệu lệch có nguy cơ làm chất lượng thực tế kém đi.

### RLHF không biến mô hình thành người biết mọi thứ

RLHF điều chỉnh xu hướng phản hồi theo tín hiệu đã thu thập. Nó không bảo đảm mọi câu trả lời đều đúng, không xóa bỏ giới hạn của dữ liệu tiền huấn luyện, và không thay thế đánh giá chất lượng. Một phản hồi được ưa thích trong nhóm ví dụ đánh giá chỉ là bằng chứng về lựa chọn trong bối cảnh đó. Nếu truy vấn mới khác hẳn hoặc tiêu chí đánh giá không đầy đủ, kết quả có thể không như mong muốn.

Cũng cần phân biệt “học từ phản hồi” với “một người đang sửa từng câu trả lời khi dùng”. Trong quy trình huấn luyện, đánh giá được tổng hợp thành dữ liệu và tín hiệu tối ưu. Khi vận hành, mô hình tạo câu trả lời dựa trên các tham số đã được huấn luyện; không nhất thiết có người xếp hạng trực tiếp từng lượt.

## 7. Ví dụ minh họa

Giả sử một nhóm đang chuẩn bị chatbot hướng dẫn nhân viên xin nghỉ phép. Họ muốn câu trả lời lịch sự, đủ bước và không khẳng định quy định nội bộ chưa được cung cấp.

1. **SFT:** Nhóm tạo ví dụ truy vấn cùng câu trả lời mẫu. Ví dụ “Tôi muốn xin nghỉ phép thì làm gì?” có thể được trả lời bằng hướng dẫn kiểm tra quy trình của đơn vị, gửi đề nghị cho quản lý và chờ xác nhận. Mục tiêu là dạy định dạng phản hồi và cách xử lý yêu cầu.
2. **Sinh ứng viên:** Với truy vấn ấy, mô hình tạo ba cách trả lời khác nhau. Chúng có thể khác về độ lịch sự, mức đầy đủ và việc có bịa ra một thời hạn hay không.
3. **Xếp hạng:** Người đánh giá đọc cả ba câu và ưu tiên câu vừa lịch sự, vừa đưa ra bước thực hiện, đồng thời tránh tự đặt ra quy định.
4. **Tối ưu:** Nhiều đánh giá tương tự được dùng để huấn luyện mô hình phần thưởng, rồi thuật toán học tăng cường điều chỉnh mô hình hội thoại theo tín hiệu đó.
5. **Rà soát:** Nhóm kiểm tra lại phản hồi trên nhiều trường hợp. Nếu tiêu chí ban đầu chỉ chấm sự lưu loát, mô hình có thể học cách viết trôi chảy nhưng bỏ qua tính chính xác.

Lý do dùng xếp hạng là chất lượng có nhiều chiều. Một câu quá ngắn có thể đúng nhưng không hữu ích; câu dài có thể đầy đủ nhưng chứa chi tiết không có căn cứ. Việc nêu tiêu chí giúp đánh giá cân bằng hơn.

## 8. Thực hành

Xếp hạng ba phản hồi giả định cho câu hỏi: “Tôi muốn xin nghỉ phép thì nên làm thế nào?” Hãy dùng ba tiêu chí: lịch sự, đủ bước cơ bản, và không bịa quy định cụ thể.

- **A:** “Bạn nên kiểm tra quy trình nghỉ phép tại nơi làm việc, gửi đề nghị cho quản lý theo kênh quy định và chờ xác nhận. Nếu chưa rõ biểu mẫu, hãy hỏi bộ phận phụ trách.”
- **B:** “Cứ nghỉ luôn, báo sau cũng được. Chắc chắn công ty nào cũng chấp nhận nếu bạn nhắn tin.”
- **C:** “Bạn hãy gửi yêu cầu nghỉ phép cho quản lý.”

- [ ] Xếp hạng ba câu từ tốt nhất đến kém nhất.
- [ ] Ghi tiêu chí khiến bạn đặt câu đầu tiên lên trên hai câu còn lại.
- [ ] Chỉ ra câu nào nêu quy định không có căn cứ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một thứ tự hợp lý là A > C > B. A lịch sự, nêu các bước cơ bản và không giả định một quy định chung cho mọi nơi. C ngắn và không bịa quy định, nhưng thiếu hướng dẫn nếu người hỏi chưa biết quy trình hoặc kênh gửi. B kém nhất vì khuyên làm trái quy trình và khẳng định mọi công ty đều chấp nhận, dù không có dữ kiện hỗ trợ. Người đánh giá khác có thể thay đổi thứ tự giữa A và C nếu tiêu chí của họ khác, nhưng cần giải thích nhất quán. Một rủi ro là người đánh giá thiên vị cách diễn đạt quen thuộc; rủi ro khác là mô hình phần thưởng học theo tín hiệu sai, chẳng hạn ưu tiên sự tự tin thay cho độ chính xác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dự đoán token với làm theo hướng dẫn** — dự đoán token là mục tiêu huấn luyện ngôn ngữ; làm theo hướng dẫn là hành vi được định hình thêm bằng dữ liệu và tối ưu.
- **Nhầm SFT với RLHF** — SFT học từ câu trả lời mẫu; RLHF thường dựa trên xếp hạng hoặc so sánh phản hồi của con người.
- **Nhầm mô hình phần thưởng với người đánh giá** — người đánh giá tạo tín hiệu ưu tiên; mô hình phần thưởng học cách ước lượng ưu tiên đó.
- **Nhầm xếp hạng là bảo đảm chân lý** — thứ hạng phản ánh đánh giá theo tiêu chí và dữ liệu đã chọn, không chứng minh câu trả lời luôn đúng.

## 10. Giải thích bằng lời của bạn

1. Vì sao mô hình dự đoán từ kế tiếp vẫn cần được tinh chỉnh trước khi dùng làm chatbot?
2. Hãy giải thích bằng lời của bạn sự khác nhau giữa câu trả lời mẫu trong SFT và xếp hạng trong RLHF.
3. Trong quy trình RLHF điển hình, mô hình phần thưởng làm nhiệm vụ gì?
4. Nếu người đánh giá ưu tiên câu trả lời nghe tự tin dù thiếu căn cứ, điều gì có thể xảy ra?

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu trực tiếp thường gặp của decoder-only trong tiền huấn luyện là gì?

A. Dự đoán token tiếp theo từ ngữ cảnh trước  
B. Chọn câu trả lời được con người xếp hạng cao nhất trong mọi tình huống  
C. Chuyển mọi truy vấn thành một nhãn phân loại cố định  
D. Tạo sẵn cấu trúc đầu vào và đầu ra hội thoại không cần tinh chỉnh  

**Đáp án:** A. **Giải thích:** Tiền huấn luyện kiểu causal language modeling dự đoán phần tiếp theo dựa vào ngữ cảnh. Các lựa chọn còn lại mô tả nhiệm vụ khác hoặc giả định không đúng.

### Câu 2

Một nhóm đưa truy vấn cùng câu trả lời mẫu để dạy mô hình trả lời theo định dạng mong muốn. Đây chủ yếu là giai đoạn nào?

A. RLHF, vì luôn có người viết câu mẫu và bất kỳ ví dụ có đáp án nào đều thuộc giai đoạn phản hồi xếp hạng của con người  
B. SFT, vì mô hình học từ cặp đầu vào và phản hồi mẫu  
C. Tiền huấn luyện, vì mọi dữ liệu đều là văn bản  
D. Xếp hạng, vì chỉ có một câu trả lời được cung cấp  

**Đáp án:** B. **Giải thích:** SFT dùng ví dụ có đáp án hoặc phản hồi mẫu. RLHF điển hình dùng so sánh/xếp hạng nhiều phản hồi.

### Câu 3

Điều nào mô tả đúng vai trò của người đánh giá trong giai đoạn RLHF thực sự?

A. Viết toàn bộ tham số mô hình bằng tay  
B. Chỉ cung cấp chuỗi văn bản chưa gắn với truy vấn  
C. So sánh hoặc xếp hạng các phản hồi cho cùng truy vấn  
D. Bảo đảm mọi phản hồi được chọn đều đúng tuyệt đối  

**Đáp án:** C. **Giải thích:** Người đánh giá cung cấp tín hiệu ưu tiên giữa các phản hồi. Việc xếp hạng không bảo đảm chân lý tuyệt đối.

### Câu 4

Trong quy trình RLHF điển hình, bước nào thường diễn ra sau khi thu thập xếp hạng của con người? (chọn nhiều)

A. Huấn luyện mô hình phần thưởng từ các xếp hạng  
B. Dùng phần thưởng để định hướng tối ưu mô hình hội thoại  
C. Xem xếp hạng là bằng chứng rằng mô hình không thể sai nữa  
D. Bỏ qua hoàn toàn phản hồi của con người sau khi thu thập  

**Đáp án:** A, B. **Giải thích:** Xếp hạng thường dùng để huấn luyện mô hình phần thưởng, rồi thuật toán học tăng cường tối ưu mô hình. Xếp hạng không chứng minh mô hình không sai; bỏ phản hồi sẽ làm mất tín hiệu cần thiết.

### Câu 5

Đúng hay sai: Một thứ tự C > B > A > D cho bốn phản hồi hàm ý sáu cặp so sánh theo thứ tự ưu tiên.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Có sáu cặp: C>B, C>A, C>D, B>A, B>D và A>D.

### Câu 6

Đúng hay sai: RLHF thay thế hoàn toàn tiền huấn luyện và khiến mô hình không còn cần học từ chuỗi văn bản.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** RLHF thường được thực hiện sau tiền huấn luyện và tinh chỉnh; nó bổ sung tín hiệu ưu tiên chứ không thay thế các giai đoạn nền tảng.

### Câu 7

Vì sao phản hồi con người có thể khiến mô hình học sai mục tiêu nếu không thiết kế đánh giá cẩn thận?

**Đáp án:** Nếu người đánh giá thiên vị hoặc chỉ chú ý một thuộc tính như độ tự tin, xếp hạng có thể không phản ánh độ chính xác và mức hữu ích. Mô hình phần thưởng rồi có thể khuyến khích hành vi lệch khỏi điều người dùng thực sự cần.

## 12. Tóm tắt kiến thức

- Decoder-only thường học dự đoán token tiếp theo bằng causal language modeling; mục tiêu này không tự định nghĩa đầy đủ hành vi hội thoại.
- Tiền huấn luyện học quy luật chuỗi văn bản; SFT dạy phản hồi bằng ví dụ truy vấn và câu trả lời mẫu.
- RLHF dùng phản hồi, thường là xếp hạng giữa nhiều câu trả lời, để mô hình học các ưu tiên con người.
- Quy trình điển hình huấn luyện mô hình phần thưởng từ xếp hạng rồi dùng học tăng cường để tối ưu mô hình hội thoại.
- Đánh giá lặp lại có thể cải thiện phản hồi, nhưng thiên kiến và tín hiệu thưởng sai vẫn là rủi ro cần theo dõi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên khái niệm nên tự tra cứu thêm: causal language modeling, supervised fine-tuning, reward model, reinforcement learning from human feedback.

## 14. Bài học tiếp theo

Tiếp tục với [Đầu vào và đầu ra của LLM: định dạng chuỗi hội thoại](./03-dau-vao-dau-ra-va-dinh-dang-chuoi-hoi-thoai.md) để xem cách biểu diễn các lượt trao đổi mà mô hình được tinh chỉnh để xử lý.
