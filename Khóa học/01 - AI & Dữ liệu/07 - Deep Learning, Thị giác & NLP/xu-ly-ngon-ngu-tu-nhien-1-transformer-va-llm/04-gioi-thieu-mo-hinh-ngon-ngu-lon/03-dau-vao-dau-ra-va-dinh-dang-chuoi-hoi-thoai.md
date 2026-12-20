---
id: "nlp-1--21"
title: "Đầu vào và đầu ra của LLM: định dạng chuỗi hội thoại"
description: "Giải thích cách LLM biểu diễn lượt nói, dùng lịch sử hội thoại làm ngữ cảnh và tạo phản hồi đến điểm dừng."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "hoi-thoai"]
objectives:
  - "So sánh cách biểu diễn đầu vào và đầu ra của encoder–decoder và decoder-only."
  - "Giải thích vai trò của mẫu hội thoại và dấu phân cách lượt nói."
  - "Mô tả quá trình sinh phản hồi từng token và các điều kiện dừng."
  - "Biến một hội thoại nhiều lượt thành chuỗi văn bản và xác định điểm dừng."
prerequisites:
  - "RLHF: dạy mô hình giao tiếp từ phản hồi của con người"
assessment: true
---

# Đầu vào và đầu ra của LLM: định dạng chuỗi hội thoại

> [!SUMMARY] Tóm tắt nhanh
> LLM hội thoại nhận văn bản được sắp xếp theo vai trò và sinh phản hồi tiếp nối từ ngữ cảnh đó. Hiểu cấu trúc chuỗi giúp ta định dạng đúng hội thoại, theo dõi điểm dừng và nhận ra vì sao lịch sử dài tiêu tốn giới hạn ngữ cảnh.

## 1. Tổng quan

Khi dùng LLM, ta thường nghĩ mình gửi một câu hỏi rồi nhận một câu trả lời. Bên trong, mô hình cần một biểu diễn văn bản mà nó có thể xử lý và dự đoán tiếp. Bài này nối tiếp chủ đề tinh chỉnh bằng phản hồi con người, tập trung vào cách câu hỏi, câu trả lời và lịch sử được xếp thành một chuỗi. Nắm được cách biểu diễn ấy cũng giúp chuẩn bị cho bài tiếp theo về mẫu hội thoại cụ thể của một số mô hình.

## 2. Mục tiêu học tập

- [ ] So sánh đầu vào và đầu ra của encoder–decoder với decoder-only.
- [ ] Giải thích cách mẫu hội thoại phân biệt người nói và truy vấn với phản hồi.
- [ ] Mô tả sinh từng token và các nguyên nhân khiến quá trình sinh dừng.
- [ ] Viết một hội thoại nhiều lượt thành chuỗi duy nhất và chỉ ra điểm dừng.

## 3. Kiến thức cần chuẩn bị

Hãy xem lại [RLHF: dạy mô hình giao tiếp từ phản hồi của con người](./02-rlhf-day-llm-giao-tiep.md). Bài trước giúp phân biệt việc tinh chỉnh hành vi giao tiếp với việc huấn luyện mô hình nền. Ở đây, cần nhớ rằng **token** là đơn vị văn bản mà mô hình xử lý; token có thể là một từ, một phần của từ hoặc dấu câu. **Ngữ cảnh** là phần chuỗi trước đó mô hình được phép dùng khi dự đoán token kế tiếp.

## 4. Thử đoán trước

1. Nếu người dùng hỏi “Còn Ý thì sao?”, mô hình cần thấy phần nào trước đó để biết đang hỏi về thủ đô?
2. Một chuỗi hội thoại có nhất thiết phải tách câu hỏi và câu trả lời thành hai vùng độc lập không?
3. Vì sao hệ thống cần đánh dấu kết thúc lượt phản hồi?

## 5. Kiến thức cốt lõi

### 5.1. Hai cách tổ chức đầu vào và đầu ra

Ở mô hình **encoder–decoder** (mã hóa–giải mã), đầu vào và đầu ra được tổ chức thành hai phần: mô hình nhận một câu hỏi hoặc văn bản nguồn, rồi tạo câu trả lời hoặc văn bản đích. Cách nhìn này trực quan và phù hợp với kiến trúc như T5.

Ở mô hình **decoder-only** (chỉ giải mã), chẳng hạn GPT, văn bản được xử lý theo chuỗi đơn. Câu hỏi, phần trả lời đã có và nội dung phản hồi mới nối tiếp nhau. Không có ranh giới kiến trúc riêng tương đương “cổng input” và “cổng output” trong cùng một chuỗi; tuy vậy, mẫu vẫn có thể đánh dấu vai trò và nơi bắt đầu phần cần sinh.

| Khía cạnh | Encoder–decoder | Decoder-only |
|---|---|---|
| Biểu diễn thường gặp | Văn bản nguồn và văn bản đích là hai phần | Lịch sử, câu hỏi và câu trả lời nối thành chuỗi |
| Ví dụ kiến trúc | T5 | GPT |
| Cách hiểu trực giác | Đọc đầu vào rồi tạo đầu ra | Đọc tiền tố rồi dự đoán phần tiếp theo |
| Phân biệt lượt nói | Có thể quy định qua cấu trúc tác vụ | Thường được ghi bằng mẫu và dấu phân cách |

### 5.2. Mẫu hội thoại cho biết ai đang nói

**Mẫu định dạng lời nhắc** (prompt template) là quy ước dùng để đặt nội dung hội thoại vào một hình thức nhất quán. Mẫu có thể ghi tên người nói, chẳng hạn “Người dùng” và “Trợ lý”, hoặc dùng **token đặc biệt** (special token) làm dấu mốc. Nhờ đó, mô hình có tín hiệu để phân biệt truy vấn với phản hồi và nhận ra đoạn nào thuộc về ai.

Mẫu khiến cuộc hội thoại trông như một kịch bản: người dùng nói, mô hình phản hồi. Dù vậy, decoder-only vẫn xử lý toàn bộ chuỗi liên tục; nhãn vai trò là nội dung hoặc dấu mốc trong chuỗi, chứ không biến từng lượt thành các mô hình riêng.

Ví dụ minh họa sau dùng nhãn chung, không phải định dạng của một mô hình cụ thể:

```text
Người dùng: Thủ đô của Pháp là gì?
Trợ lý: Paris.
Người dùng: Còn Ý thì sao?
Trợ lý:
```

Dòng “Trợ lý:” cuối là tiền tố đang chờ mô hình tiếp tục. Hệ thống không nhất thiết gửi từng câu độc lập; nó có thể đưa cả chuỗi hội thoại đến lượt hiện tại làm ngữ cảnh.

### 5.3. Sinh phản hồi và dừng

Sau khi người dùng nhập truy vấn, hệ thống thêm truy vấn vào mẫu cùng lịch sử liên quan. Mô hình dự đoán token tiếp theo dựa trên toàn bộ ngữ cảnh trước đó, rồi lặp lại quá trình đó để tạo chuỗi phản hồi. Cách nói “sinh từng từ” thường dùng cho dễ hình dung, nhưng chính xác hơn là sinh từng token.

```mermaid
flowchart LR
A["Lịch sử và câu hỏi mới"] --> B["Mô hình sinh token"]
B --> C["Kiểm tra điều kiện dừng"]
C -->|"Chưa dừng"| B
C -->|"Đã dừng"| D["Kết thúc phản hồi"]
```

Quá trình có thể kết thúc khi gặp mã kết thúc, đạt độ dài sinh được cấu hình, hoặc hệ thống dừng vì quy tắc xác suất thấp. “Đủ độ dài dự kiến” và “ngưỡng xác suất thấp” phụ thuộc cách triển khai; trong thực tế, chúng không phải lúc nào cũng là điều kiện dừng giống nhau ở mọi hệ thống. Mã kết thúc thường là tín hiệu rõ ràng nhất để báo lượt trả lời đã hoàn tất.

### 5.4. Tinh chỉnh dạy cách tương tác

Tinh chỉnh hội thoại có thể dạy mô hình cách phản hồi sau một truy vấn: nhận ra tình huống cần trả lời, duy trì vai trò và tạo phần tiếp nối phù hợp. Cách diễn đạt “thấy câu hỏi → trả lời” tóm tắt quy tắc tương tác này. Không nên hiểu thành mọi hoạt động tinh chỉnh đều không thêm bất kỳ kiến thức nào; trọng tâm ở đây là học cấu trúc phản hồi, thay vì coi định dạng chuỗi là một kho kiến thức mới.

### 5.5. Lịch sử hội thoại làm ngữ cảnh

Mỗi lượt mới thường được thêm vào cuối chuỗi. Khi hệ thống gửi lại các lượt trước, mô hình có thể dùng chúng để diễn giải câu ngắn hoặc đại từ chỉ dựa vào ngữ cảnh. Ví dụ: lượt đầu hỏi thủ đô nước Pháp và nhận “Paris”; lượt tiếp theo hỏi “Còn Ý thì sao?” Mô hình hiểu câu sau đang hỏi tiếp về thủ đô vì cả chuỗi trước đó được đưa lại làm ngữ cảnh.

Đổi lại, hội thoại dài chứa nhiều token hơn. Nếu vượt giới hạn ngữ cảnh, hệ thống phải rút gọn, bỏ bớt hoặc xử lý lịch sử theo cách khác; khi phần liên quan bị mất, câu hỏi nối tiếp có thể trở nên khó hiểu.

## 6. Giải thích chi tiết

Cấu trúc chuỗi giải quyết hai vấn đề thực tế. Thứ nhất, mô hình cần biết đâu là lời người dùng, đâu là lời trợ lý. Thứ hai, mô hình cần biết phần nào là lịch sử đã có và phần nào là vị trí sẽ tiếp tục sinh. Mẫu hội thoại làm rõ các tín hiệu ấy bằng văn bản hoặc token đặc biệt.

Với decoder-only, “đầu vào” và “đầu ra” là cách mô tả theo mục đích sử dụng. Khi gọi mô hình, ta cung cấp một tiền tố; mô hình sinh phần tiếp theo. Sau khi sinh xong, phần trả lời có thể được nối vào lịch sử để tạo đầu vào cho lượt sau. Vì vậy, câu trả lời của lượt trước ở lượt hiện tại trở thành một phần ngữ cảnh.

> [!TIP] Đọc tiền tố
> Nếu chuỗi kết thúc bằng nhãn vai trò của trợ lý mà chưa có nội dung, đó thường là vị trí cần bắt đầu sinh. Dấu kết thúc lượt giúp hệ thống không nhầm nội dung do mô hình tạo với lượt tiếp theo của người dùng.

> [!WARNING] Đừng bỏ dấu mốc
> Nếu xóa nhãn người nói hoặc dấu kết thúc, mô hình và phần mềm gọi nó có thể khó xác định ranh giới lượt. Cùng một câu chữ nhưng cấu trúc khác có thể dẫn đến cách diễn giải khác.

> [!NOTE] Giới hạn ngữ cảnh
> Lịch sử hữu ích khi cần tham chiếu lượt trước, nhưng mỗi token lịch sử chiếm chỗ trong ngữ cảnh. Hệ thống chỉ có thể dùng phần văn bản thực sự được đưa vào lần gọi hiện tại.

Tính tay một ví dụ về độ dài: Giả sử mỗi lượt có câu hỏi 30 token và câu trả lời 70 token. Sau ba lượt, chuỗi lịch sử dài (3 × (30 + 70) = 300) token. Khi gửi lượt thứ tư, câu hỏi mới thêm 30 token, nên mô hình nhận 300 + 30 = 330 token trước khi sinh phản hồi. Đây là ví dụ tính toán với các số giả sử, không phải số đo của một mô hình.

## 7. Ví dụ minh họa

Giả sử một người dùng đang hỏi lần lượt về thủ đô các nước. Ta dùng mẫu nhãn chung trong mục 5.2.

1. Lượt đầu vào: “Thủ đô của Pháp là gì?” Mô hình trả lời “Paris.”
2. Lượt thứ hai: người dùng chỉ viết “Còn Ý thì sao?” Nếu chỉ gửi câu này, chủ đề “thủ đô” không hiện rõ.
3. Hệ thống gửi lại lịch sử và câu mới: câu hỏi về Pháp, câu trả lời Paris, rồi câu hỏi về Ý.
4. Mô hình dựa vào ngữ cảnh trước để hiểu đây là câu hỏi nối tiếp về thủ đô và sinh “Rome.”
5. Sau câu trả lời, dấu kết thúc báo quá trình sinh đã xong. Ở lần gọi tiếp theo, người dùng có thể thêm một lượt mới vào cuối chuỗi.

Mấu chốt không phải từ “Ý” tự chứa ý hỏi về thủ đô. Mô hình có thể diễn giải câu rút gọn vì phần trước được đưa lại trong cùng ngữ cảnh.

## 8. Thực hành

**Đề bài:** Giả sử có ba lượt sau: người dùng hỏi “Thủ đô của Pháp là gì?”, trợ lý đáp “Paris”; người dùng hỏi “Còn Ý thì sao?”, trợ lý đáp “Rome”; người dùng hỏi “Còn Nhật Bản?”, trợ lý đáp “Tokyo”. Hãy viết lại thành một chuỗi văn bản duy nhất theo mẫu tự đặt, rồi chỉ rõ dấu nào cho biết mỗi lượt trợ lý đã kết thúc. Mẫu được chọn cần có nhãn người nói và dấu kết thúc nhất quán.

- [ ] Ghi đủ sáu lượt theo đúng thứ tự.
- [ ] Dùng một nhãn riêng cho Người dùng và Trợ lý.
- [ ] Thêm dấu kết thúc sau mỗi phản hồi của Trợ lý.
- [ ] Nêu rằng đây là mẫu tự đặt, không phải định dạng của mô hình cụ thể.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ dùng dấu tự đặt `<KẾT>`:

```text
Người dùng: Thủ đô của Pháp là gì?
Trợ lý: Paris. <KẾT>
Người dùng: Còn Ý thì sao?
Trợ lý: Rome. <KẾT>
Người dùng: Còn Nhật Bản?
Trợ lý: Tokyo. <KẾT>
```

Chuỗi có ba lượt người dùng và ba phản hồi, được nối liên tục theo thứ tự. Mô hình nhận biết điểm dừng của từng phản hồi qua `<KẾT>` trong quy ước minh họa này; hệ thống thực tế có thể dùng token kết thúc khác.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chuỗi decoder-only với hai vùng input/output tách biệt** — đầu vào là tiền tố, còn đầu ra được sinh tiếp vào cùng chuỗi.
- **Nhầm nhãn người nói với nội dung câu trả lời** — nhãn cho biết vai trò; câu sau nhãn mới là nội dung phát ngôn.
- **Nhầm “sinh từng từ” với đơn vị token** — mô hình dự đoán token, có thể là một phần từ hoặc dấu câu.
- **Nhầm kết thúc độ dài với mã kết thúc** — một điều kiện giới hạn số lượng sinh; điều kiện kia là dấu mốc trong chuỗi, và tùy hệ thống có thể dùng các quy tắc dừng khác.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả khác biệt giữa cách tổ chức nguồn–đích của encoder–decoder và chuỗi đơn của decoder-only.
2. Vì sao mẫu hội thoại cần đánh dấu ai đang nói?
3. Hãy giải thích từng bước việc mô hình tạo phản hồi và một điều kiện khiến nó dừng.
4. Vì sao câu “Còn Ý thì sao?” cần lịch sử trước đó, và lịch sử dài gây đánh đổi gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong cách tổ chức thường gặp của encoder–decoder, đầu vào và đầu ra được biểu diễn thế nào?

A. Đầu vào là câu hỏi hoặc văn bản nguồn, đầu ra là câu trả lời hoặc văn bản đích.  
B. Cả hai luôn được trộn vào một chuỗi không có cấu trúc.  
C. Mô hình chỉ nhận đầu ra rồi suy ngược câu hỏi.  
D. Đầu vào chỉ gồm token kết thúc, còn đầu ra là lịch sử.  

**Đáp án:** A. **Giải thích:** Encoder–decoder nhận phần nguồn và tạo phần đích; các phương án khác đảo chiều hoặc mô tả chuỗi đơn.

### Câu 2

Với decoder-only như GPT, cách nào mô tả đúng việc xử lý hội thoại?

A. Mỗi lượt bắt buộc được xử lý bởi một mô hình riêng.  
B. Câu hỏi và câu trả lời được nối thành chuỗi, rồi mô hình dự đoán phần tiếp theo.  
C. Câu trả lời được cung cấp trước để mô hình mã hóa câu hỏi.  
D. Mô hình không thể dùng nội dung các lượt đã có.  

**Đáp án:** B. **Giải thích:** Decoder-only tiếp tục chuỗi từ tiền tố; lịch sử có thể nằm trong tiền tố đó.

### Câu 3

Một mẫu hội thoại phân biệt người nói thường bằng cách nào?

A. Bằng cách xóa toàn bộ ranh giới giữa các lượt.  
B. Chỉ bằng độ dài câu trả lời đã sinh.  
C. Bằng tên người nói hoặc token đặc biệt làm dấu mốc.  
D. Bằng cách biến mỗi người nói thành một bộ dữ liệu riêng.  

**Đáp án:** C. **Giải thích:** Nhãn vai trò và token đặc biệt giúp nhận diện ai đang nói và phân biệt truy vấn với phản hồi.

### Câu 4

Điều nào sau đây có thể khiến mô hình dừng sinh? (chọn nhiều)

A. Gặp mã kết thúc được dùng làm dấu dừng.  
B. Người dùng đã từng đặt câu hỏi về nước Pháp.  
C. Đạt giới hạn độ dài sinh được cấu hình.  
D. Hệ thống áp dụng quy tắc dừng dựa trên xác suất thấp.  

**Đáp án:** A, C, D. **Giải thích:** Đây là các điều kiện dừng được nêu; việc từng hỏi về Pháp tự nó không làm quá trình sinh kết thúc.

### Câu 5

Đúng hay sai: Khi người dùng hỏi “Còn Ý thì sao?”, mô hình có thể dùng câu hỏi về Pháp và câu trả lời “Paris” nếu toàn bộ lịch sử được gửi lại làm ngữ cảnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lịch sử cung cấp chủ đề đang tiếp diễn, giúp diễn giải câu hỏi rút gọn.

### Câu 6

Tinh chỉnh hội thoại có thể giúp mô hình học điều gì?

A. Quy tắc tương tác như nhận truy vấn rồi tạo phản hồi phù hợp.  
B. Cách xóa mọi token trong lịch sử để tiết kiệm chỗ.  
C. Một ranh giới kiến trúc input/output mới cho mọi decoder-only.  
D. Cách suy ra câu hỏi khi không có văn bản hay ngữ cảnh nào.  

**Đáp án:** A. **Giải thích:** Trọng tâm là cấu trúc tương tác “thấy câu hỏi → trả lời”; các phương án còn lại không mô tả mục tiêu ấy.

### Câu 7

Vì sao lịch sử hội thoại dài có thể làm lượt sau khó xử lý?

**Đáp án:** Lịch sử dài dùng nhiều token hơn và có thể chạm giới hạn ngữ cảnh; nếu phần liên quan bị cắt hoặc không được gửi lại, mô hình thiếu thông tin để hiểu câu nối tiếp.

## 12. Tóm tắt kiến thức

- Encoder–decoder thường nhận văn bản nguồn và tạo văn bản đích; T5 là ví dụ phù hợp với cách hình dung này.
- Decoder-only đọc chuỗi tiền tố gồm lịch sử và câu hỏi, rồi tiếp tục sinh vào chuỗi đó.
- Mẫu hội thoại dùng nhãn người nói hoặc token đặc biệt để phân biệt lượt và vai trò.
- Phản hồi được tạo từng token dựa trên ngữ cảnh trước đó và dừng theo dấu kết thúc hoặc quy tắc giới hạn.
- Gửi lại lịch sử giúp hiểu câu nối tiếp, nhưng lịch sử dài tiêu tốn giới hạn ngữ cảnh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Khái niệm nên tự tra cứu thêm: encoder–decoder, decoder-only, prompt template, special token, giới hạn ngữ cảnh.

## 14. Bài học tiếp theo

[Mẫu hội thoại (chat template) của Blenderbot, Mistral, Gemma và LLaMA 3](./04-mau-hoi-thoai-chat-template-cua-cac-mo-hinh.md) giúp bạn thấy các mô hình cụ thể mã hóa vai trò và điểm dừng bằng những quy ước khác nhau.
