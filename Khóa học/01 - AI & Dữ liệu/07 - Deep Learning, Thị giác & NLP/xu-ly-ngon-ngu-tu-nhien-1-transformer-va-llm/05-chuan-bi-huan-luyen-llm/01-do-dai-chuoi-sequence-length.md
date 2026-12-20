---
id: "nlp-1--26"
title: "Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ"
description: "Giải thích cách chọn giới hạn ngữ cảnh phù hợp với tác vụ, phần cứng và ngân sách token."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "context-window", "huan-luyen-llm"]
objectives:
  - "Giải thích độ dài chuỗi và giới hạn của mô hình khi xử lý ngữ cảnh."
  - "So sánh ảnh hưởng của chuỗi ngắn và chuỗi dài tới bộ nhớ, tính toán và tác vụ."
  - "Vận dụng quy tắc tổng token đầu vào và đầu ra để ước lượng phần còn lại."
  - "Chọn độ dài chuỗi phù hợp và nêu rủi ro khi chọn quá ngắn hoặc quá dài."
prerequisites:
  - "Ôn tập Module 4: thuật ngữ và đề kiểm tra"
assessment: true
---

# Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ

> [!SUMMARY] Tóm tắt nhanh
> Độ dài chuỗi đặt giới hạn lượng ngữ cảnh mà mô hình xử lý trong một lần. Chọn giới hạn phù hợp giúp giữ đủ thông tin mà vẫn kiểm soát được bộ nhớ và chi phí tính toán.

## 1. Tổng quan

Khi chuẩn bị dữ liệu hoặc dùng LLM, ta cần quyết định văn bản được chia thành những đoạn dài bao nhiêu token. Giới hạn này ảnh hưởng đồng thời đến việc mô hình nhìn thấy bao nhiêu ngữ cảnh và lượng tài nguyên cần thiết. Độ dài ngắn có lợi cho tác vụ đơn giản, nhưng có thể cắt mất chi tiết cần thiết; độ dài lớn hỗ trợ ngữ cảnh rộng, nhưng đòi hỏi phần cứng nhiều hơn. Bài này thuộc Module 5, nơi ta chuẩn bị các lựa chọn thực tế trước khi huấn luyện LLM.

## 2. Mục tiêu học tập

- [ ] Giải thích độ dài chuỗi và giới hạn ngữ cảnh của mô hình.
- [ ] So sánh ảnh hưởng của chuỗi ngắn và dài tới phần cứng và tác vụ.
- [ ] Tính phần token đầu ra còn lại trong giới hạn chuỗi.
- [ ] Chọn độ dài hợp lý cho tác vụ và giải thích rủi ro của lựa chọn.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập Module 4: thuật ngữ và đề kiểm tra](../04-gioi-thieu-mo-hinh-ngon-ngu-lon/07-on-tap-module-4.md). Cần nhớ **token** là đơn vị văn bản mà tokenizer đưa vào mô hình; một token có thể là từ, phần của từ hoặc dấu câu. **Ngữ cảnh** là phần văn bản mô hình có thể tham khảo trong một lượt xử lý.

## 4. Thử đoán trước

1. Vì sao tăng giới hạn chuỗi thường làm tăng nhu cầu bộ nhớ?
2. Tác vụ nào có thể hoạt động tốt với đầu vào ngắn: phân tích cảm xúc hay tóm tắt một báo cáo dài?
3. Nếu giới hạn là 2.048 token và đầu vào đã chiếm 2.000 token, còn bao nhiêu token cho đầu ra?

## 5. Kiến thức cốt lõi

### 5.1. Độ dài chuỗi là giới hạn thiết kế

**Sequence length** (độ dài chuỗi) là số token tối đa mà mô hình được cấu hình để xử lý trong một chuỗi. Có thể hình dung nó như kích thước trang giấy: trang lớn chứa được nhiều nội dung hơn, nhưng cần nhiều chỗ để thao tác. Mô hình được huấn luyện với một giới hạn ngữ cảnh nhất định; trong phạm vi bài này, xem giới hạn đó như giới hạn cứng. Có thể đưa chuỗi ngắn hơn giới hạn, nhưng không thể mặc nhiên đưa chuỗi dài hơn và kỳ vọng mô hình xử lý đúng.

### 5.2. Giới hạn đầu vào và đầu ra

Trong sinh văn bản, tổng token của đầu vào và đầu ra phải nằm trong giới hạn chuỗi tối đa. Ví dụ tính toán: với giới hạn 2.048 token của TinyLLaMA, nếu phần nhắc lệnh và ngữ cảnh chiếm 2.000 token thì phần sinh thêm tối đa còn 48 token, vì 2.048 − 2.000 = 48. Đây là phép trừ trực tiếp, không phải kết quả đo hiệu năng. Nếu muốn dành chỗ cho câu trả lời dài hơn, cần rút gọn đầu vào hoặc dùng mô hình có giới hạn phù hợp.

### 5.3. Ngắn hơn có thể dùng; dài hơn cần xử lý riêng

Mô hình có giới hạn 8K token có thể nhận chuỗi 4K token; với giả định cùng cách chạy và không đệm lên một độ dài cố định, chuỗi ngắn hơn không cần thêm bộ nhớ chỉ vì mô hình có giới hạn lớn hơn. Tuy nhiên, hiệu năng thực tế phụ thuộc cách triển khai và phần cứng. Ngược lại, mô hình được huấn luyện với giới hạn 1K không tự động xử lý được 16K token. Muốn mở rộng ngữ cảnh có thể cần tinh chỉnh hoặc kỹ thuật chuyên biệt; trong phạm vi khóa, hãy coi việc tăng giới hạn là cần huấn luyện bổ sung, không phải thay một tham số là xong.

> [!NOTE] Hiệu chỉnh
> Giới hạn ngữ cảnh không phải lúc nào cũng bất biến suốt vòng đời mô hình: có kỹ thuật kéo dài ngữ cảnh bằng tinh chỉnh thêm. Tuy vậy, chúng nằm ngoài phạm vi bài này và cần huấn luyện bổ sung; không nên giả định mô hình 1K sẽ nhận 16K nguyên trạng.

### 5.4. Độ dài tác động tới tính toán

Trong cơ chế attention thông thường, số cặp vị trí cần so sánh tăng xấp xỉ theo bình phương độ dài chuỗi, ký hiệu O(n²). Tính tay: nếu tăng từ 1.000 lên 2.000 token, số ô ma trận điểm attention tăng từ 1.000 × 1.000 = 1.000.000 lên 2.000 × 2.000 = 4.000.000, tức gấp bốn. Đây là số ô trong phép tính minh họa, không phải phép đo thời gian hay VRAM. Các kỹ thuật tối ưu có thể giảm chi phí thực tế; Flash Attention 2 sẽ được học ở phần sau của khóa.

### 5.5. So sánh chuỗi ngắn và chuỗi dài

| Lựa chọn | Lợi ích | Rủi ro hoặc chi phí | Tác vụ phù hợp |
|---|---|---|---|
| Chuỗi ngắn | Tính toán hiệu quả; đủ cho nội dung đơn giản | Có thể cắt cụt và làm mất thông tin quan trọng | Phân tích cảm xúc, nhận dạng thực thể, phát hiện ngôn ngữ |
| Chuỗi dài | Bao quát ngữ cảnh qua nhiều câu hoặc đoạn | Tốn bộ nhớ, tính toán; huấn luyện và suy luận khó hơn | Chatbot nhiều lượt, viết nội dung dài, kể chuyện |

**Nhận dạng thực thể có tên (NER)** thường tìm tên người, địa điểm hoặc tổ chức trong một vài câu. Phát hiện ngôn ngữ cũng thường dựa được vào một đoạn ngắn. Trái lại, chatbot nâng cao cần theo dõi lượt trao đổi trước; bài viết, báo cáo tóm tắt hoặc câu chuyện cần giữ mạch, phong cách và cấu trúc xuyên suốt.

### 5.6. Cây chọn độ dài

```mermaid
flowchart TD
    A["Đầu vào cần nhiều đoạn ngữ cảnh?"] --> B["Không: chọn chuỗi ngắn"]
    A --> C["Có: chọn chuỗi dài phù hợp"]
    B --> D["Kiểm tra nguy cơ cắt cụt"]
    C --> E["Kiểm tra bộ nhớ và tổng token"]
    D --> F["Chạy thử với dữ liệu đại diện"]
    E --> F
```

## 6. Giải thích chi tiết

Độ dài chuỗi dài hơn làm tăng dung lượng cần giữ trong quá trình huấn luyện. Mô hình có cửa sổ ngữ cảnh lớn vì thế thường khó huấn luyện và chậm hơn nếu các điều kiện khác như nhau. Khi suy luận, yêu cầu VRAM phụ thuộc cả kích thước mô hình lẫn độ dài chuỗi; mô hình lớn với ngữ cảnh dài có thể khó “fit” (vừa) vào bộ nhớ GPU. Kỹ thuật tối ưu có thể giảm bớt giới hạn phần cứng, nhưng không làm chi phí biến mất hoàn toàn.

Khi nào nên dùng chuỗi ngắn? Khi ưu tiên hiệu suất và chi phí thấp, tác vụ không cần nhiều ngữ cảnh, hoặc đầu vào có thể chia nhỏ mà không làm mất ý nghĩa. Khi nào nên dùng chuỗi dài? Khi câu trả lời cần tổng hợp thông tin trải qua nhiều câu, cần duy trì logic dài hạn, hoặc phải giữ bối cảnh của hội thoại.

> [!TIP] Chọn theo tác vụ
> Bắt đầu bằng câu hỏi: thông tin cần thiết có trải rộng qua nhiều đoạn không? Nếu không, giới hạn ngắn hơn thường dễ quản lý; nếu có, xác định đủ chỗ cho cả đầu vào lẫn câu trả lời.

> [!WARNING] Cảnh báo
> Chuỗi dài không tự động làm câu trả lời tốt hơn. Nếu thông tin dư thừa hoặc không liên quan, nó vẫn chiếm bộ nhớ và ngân sách token mà không đảm bảo ích lợi cho tác vụ.

## 7. Ví dụ minh họa

Giả sử một nhóm xây dựng hệ thống xử lý bốn đầu việc: phân loại bài đăng ngắn, tóm tắt báo cáo dài, chatbot trao đổi nhiều lượt và nhận diện tên riêng trong câu.

1. **Phân loại bài đăng ngắn:** chọn chuỗi ngắn nếu toàn bộ nội dung vừa giới hạn. Lý do: sắc thái cảm xúc thường nằm trong vài câu. Rủi ro khi chọn quá ngắn là mất phần cuối có thể chứa phủ định hoặc đổi ý; quá dài gây lãng phí nếu văn bản vốn ngắn.
2. **Tóm tắt báo cáo dài:** chọn chuỗi đủ bao phủ các phần cần đối chiếu, hoặc chia báo cáo thành đoạn và tổng hợp từng bước. Quá ngắn có thể làm rơi kết luận hay bằng chứng; quá dài làm tăng nhu cầu VRAM và tính toán.
3. **Chatbot nhiều lượt:** dành chỗ cho lịch sử hội thoại liên quan và phần trả lời dự kiến. Quá ngắn có thể quên yêu cầu cũ; quá dài có thể đưa cả trao đổi không còn cần thiết vào ngữ cảnh.
4. **Nhận diện tên riêng:** thường chọn chuỗi ngắn vừa đủ cho câu hoặc đoạn. Quá ngắn có thể cắt thực thể nằm sát ranh giới; quá dài không cần thiết nếu các câu độc lập.

Cuối cùng kiểm tra tổng token. Ví dụ tính toán với giới hạn 2.048: nếu đầu vào 2.000 token, phần sinh còn 48 token. Nếu tác vụ cần câu trả lời dài hơn, hãy giảm phần đầu vào hoặc chọn cấu hình có giới hạn thích hợp; không thể tạo thêm chỗ bằng cách yêu cầu mô hình sinh vượt giới hạn.

## 8. Thực hành

Với bốn tác vụ trong ví dụ, hãy ghi lựa chọn chuỗi ngắn hay dài, điều kiện khiến bạn đổi lựa chọn, và rủi ro nếu giới hạn quá thấp hoặc quá cao.

- [ ] Phân loại một bài đăng ngắn.
- [ ] Tóm tắt báo cáo có thông tin ở nhiều phần.
- [ ] Trả lời trong chatbot có nhiều lượt trao đổi.
- [ ] Nhận diện tên riêng trong một vài câu.
- [ ] Tính số token sinh còn lại khi giới hạn là 2.048 và đầu vào là 2.000.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Bài đăng: chuỗi ngắn thường đủ; kiểm tra phủ định hoặc nội dung ở cuối để tránh cắt cụt. Chuỗi dài dư thừa làm tăng tài nguyên.
- Báo cáo: chuỗi dài nếu mô hình và phần cứng đáp ứng; nếu không, chia đoạn và tổng hợp. Chuỗi quá ngắn mất liên hệ giữa các phần; quá dài tăng bộ nhớ và tính toán.
- Chatbot: chuỗi dài hơn giúp giữ lịch sử liên quan; đầu vào quá dài có thể lấn chỗ câu trả lời và chứa trao đổi thừa.
- Nhận diện tên riêng: chuỗi ngắn cho vài câu thường phù hợp; tránh cắt giữa câu hoặc thực thể.
- Phép tính: 2.048 − 2.000 = 48 token đầu ra tối đa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm giới hạn ngữ cảnh với độ dài bắt buộc** — mô hình có giới hạn 8K vẫn có thể nhận chuỗi ngắn hơn, chẳng hạn 4K.
- **Nhầm chuỗi ngắn với luôn tiết kiệm mà không mất mát** — nếu cắt cụt phủ định, kết luận hoặc tên riêng, chất lượng tác vụ giảm.
- **Nhầm ngữ cảnh dài với câu trả lời hay hơn** — chuỗi dài giúp đưa thêm thông tin vào, nhưng mô hình vẫn cần thông tin liên quan và tài nguyên đủ.
- **Nhầm phần đầu vào và đầu ra có ngân sách riêng** — chúng cùng chiếm giới hạn chuỗi trong lượt sinh.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng ví dụ vì sao mô hình có giới hạn 8K vẫn có thể xử lý 4K.
2. Hãy mô tả điều gì xảy ra nếu tổng đầu vào và đầu ra vượt giới hạn.
3. Hãy nêu khác biệt về nhu cầu ngữ cảnh giữa phát hiện ngôn ngữ và chatbot nhiều lượt.
4. Hãy giải thích vì sao chuỗi dài gây áp lực lên bộ nhớ và tính toán.

## 11. Câu hỏi ôn tập

### Câu 1

Độ dài chuỗi mô tả điều gì trong xử lý văn bản bằng mô hình?

A. Số token tối đa mô hình có thể xử lý trong một chuỗi  
B. Số lớp Transformer được cập nhật trong một lượt huấn luyện  
C. Số từ mà tokenizer luôn ghép thành một token duy nhất  
D. Số mẫu dữ liệu phải có trong mỗi tập huấn luyện  

**Đáp án:** A. **Giải thích:** Độ dài chuỗi là giới hạn token cho ngữ cảnh; các lựa chọn còn lại nói về kiến trúc, tokenizer hoặc dữ liệu.

### Câu 2

Với giới hạn 2.048 token, đầu vào đã chiếm 2.000 token. Có thể sinh thêm tối đa bao nhiêu token trong phép tính ngân sách đơn giản?

A. 2.000 token  
B. 48 token  
C. 2.048 token  
D. 4.048 token  

**Đáp án:** B. **Giải thích:** 2.048 − 2.000 = 48. Đầu vào và đầu ra cùng dùng một giới hạn, không phải mỗi phần có 2.048 token.

### Câu 3

Vì sao mô hình có giới hạn 1K không mặc nhiên xử lý được đầu vào 16K?

A. Vì tokenizer chỉ tạo ra token khi văn bản dài dưới 1K ký tự  
B. Vì đầu vào dài luôn bị đổi thành dữ liệu hình ảnh trước khi xử lý  
C. Vì giới hạn ngữ cảnh được thiết lập trong huấn luyện và cần mở rộng bằng kỹ thuật phù hợp  
D. Vì mọi mô hình đều bắt buộc nhận đúng 16K token  

**Đáp án:** C. **Giải thích:** Không thể giả định vượt giới hạn đã thiết lập; việc kéo dài ngữ cảnh cần huấn luyện bổ sung hoặc kỹ thuật chuyên biệt. Các lựa chọn khác không mô tả giới hạn chuỗi.

### Câu 4

Đặc điểm nào thường đúng với chuỗi dài hơn trong cơ chế attention thông thường?

A. Nhu cầu bộ nhớ luôn giảm khi độ dài tăng  
B. Mô hình không cần giữ thông tin về token trước  
C. Chi phí attention không phụ thuộc độ dài chuỗi  
D. Số cặp vị trí cần xét tăng xấp xỉ theo bình phương độ dài  

**Đáp án:** D. **Giải thích:** Attention thông thường có chi phí xấp xỉ O(n²); vì vậy chuỗi dài tăng áp lực tính toán và bộ nhớ. Các lựa chọn còn lại trái với đặc tính này.

### Câu 5

Chọn các phát biểu đúng về chuỗi ngắn và chuỗi dài (chọn nhiều).

A. Chuỗi ngắn có thể phù hợp với phát hiện ngôn ngữ từ một đoạn nhỏ.  
B. Chuỗi dài luôn bảo đảm câu trả lời chính xác hơn, bất kể nội dung.  
C. Chuỗi dài có thể giúp chatbot giữ nhiều lượt hội thoại liên quan.  
D. Chuỗi ngắn không bao giờ làm mất thông tin vì mô hình tự khôi phục phần bị cắt.  

**Đáp án:** A, C. **Giải thích:** Phát hiện ngôn ngữ thường cần ít ngữ cảnh; chatbot nhiều lượt có thể cần lịch sử. Chuỗi dài không bảo đảm chính xác, và thông tin bị cắt không tự được khôi phục.

### Câu 6

Đúng hay sai: Nếu mô hình được huấn luyện với giới hạn 1K token thì có thể đưa 16K token trực tiếp vào mà không cần thay đổi gì.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giới hạn đã thiết lập không thể mặc nhiên bị vượt qua; muốn ngữ cảnh rộng hơn cần kỹ thuật và thường phải huấn luyện bổ sung.

### Câu 7

Giả sử một chatbot cần tham khảo các yêu cầu từ nhiều lượt trước. Hãy nêu một lý do chọn chuỗi dài hơn và một rủi ro khi tăng độ dài.

**Đáp án:** Chuỗi dài hơn có thể giữ lại các yêu cầu liên quan từ nhiều lượt để duy trì mạch hội thoại. Đổi lại, nó đòi hỏi thêm bộ nhớ và tính toán, đồng thời lịch sử thừa có thể chiếm ngân sách token.

## 12. Tóm tắt kiến thức

- Độ dài chuỗi giới hạn lượng token trong ngữ cảnh; chuỗi ngắn hơn giới hạn có thể dùng, còn chuỗi dài hơn cần kỹ thuật mở rộng phù hợp.
- Tổng token đầu vào và đầu ra phải nằm trong giới hạn của lượt xử lý.
- Chuỗi dài tăng nhu cầu bộ nhớ và tính toán; attention thông thường tăng xấp xỉ theo O(n²).
- Chuỗi ngắn phù hợp tác vụ đơn giản, nhưng có nguy cơ cắt cụt; chuỗi dài hữu ích khi cần ngữ cảnh rộng.
- Chọn độ dài theo thông tin tác vụ cần, ngân sách token và phần cứng sẵn có.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Khái niệm nên tự tra cứu thêm: context window, attention O(n²), Flash Attention 2, truncation.

## 14. Bài học tiếp theo

Tiếp theo là [Số lượng token thực tế và sự khác biệt giữa các tokenizer](./02-so-luong-token-va-su-khac-biet-giua-tokenizer.md), giúp bạn ước lượng văn bản thực tế chiếm bao nhiêu token trước khi chọn giới hạn chuỗi.
