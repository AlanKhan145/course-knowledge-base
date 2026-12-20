---
id: "nlp-1--04"
title: "Pre-training và fine-tuning: hai giai đoạn huấn luyện Transformer"
description: "Giải thích cách mô hình học kiến thức ngôn ngữ chung rồi thích nghi với nhiệm vụ cụ thể, và giúp chọn giữa tinh chỉnh hay đào tạo trước bổ sung."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "pre-training", "fine-tuning"]
objectives:
  - "Giải thích mục tiêu và dữ liệu thường dùng trong pre-training và fine-tuning."
  - "So sánh hai giai đoạn và mô tả vai trò của học chuyển giao."
  - "Liệt kê các nhiệm vụ NLP có thể giải quyết bằng fine-tuning."
  - "Vận dụng tiêu chí về ngôn ngữ và dữ liệu để chọn cách huấn luyện phù hợp."
prerequisites:
  - "Kiến trúc Transformer: encoder, decoder và cơ chế attention"
assessment: true
---

# Pre-training và fine-tuning: hai giai đoạn huấn luyện Transformer

> [!SUMMARY] Tóm tắt nhanh
> Mô hình Transformer thường học mẫu ngôn ngữ tổng quát trước, rồi được điều chỉnh cho một nhiệm vụ cụ thể. Hiểu hai giai đoạn giúp ta tận dụng mô hình có sẵn và biết khi nào dữ liệu đặc thù đòi hỏi đào tạo thêm.

## 1. Tổng quan

Sau khi tìm hiểu kiến trúc Transformer trong [Kiến trúc Transformer: encoder, decoder và cơ chế attention](./03-kien-truc-transformer-encoder-decoder-attention.md), ta chuyển sang cách huấn luyện mô hình. Một cách làm phổ biến gồm **pre-training** (đào tạo trước) trên lượng văn bản lớn và **fine-tuning** (tinh chỉnh) để mô hình làm tốt một nhiệm vụ cụ thể. Hai giai đoạn giải quyết hai nhu cầu khác nhau: học quy luật ngôn ngữ rộng và thích nghi với mục tiêu hẹp. Phần này cũng giúp phân biệt lúc nào có thể bắt đầu từ mô hình đã huấn luyện sẵn.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu và dữ liệu thường dùng trong pre-training và fine-tuning.
- [ ] So sánh hai giai đoạn và mô tả vai trò của học chuyển giao.
- [ ] Liệt kê các nhiệm vụ NLP có thể giải quyết bằng fine-tuning.
- [ ] Vận dụng tiêu chí về ngôn ngữ và dữ liệu để chọn cách huấn luyện phù hợp.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Kiến trúc Transformer: encoder, decoder và cơ chế attention](./03-kien-truc-transformer-encoder-decoder-attention.md). Cần nhớ rằng mô hình có các tham số được cập nhật trong quá trình huấn luyện và thường tối ưu một **loss** (hàm mất mát), tức thước đo sai lệch giữa dự đoán và mục tiêu huấn luyện. Bài này không yêu cầu biết công thức tối ưu hóa.

## 4. Thử đoán trước

1. Vì sao một mô hình được học từ văn bản rất rộng có thể cần ít dữ liệu hơn để làm một việc cụ thể?
2. “Không gán nhãn” có nghĩa là không có mục tiêu học nào không?
3. Khi nào việc tinh chỉnh một mô hình có sẵn có thể chưa đủ?

## 5. Kiến thức cốt lõi

### 5.1. Hai cách tổ chức huấn luyện

Trong cách huấn luyện máy học truyền thống, người ta có thể đào tạo mô hình trực tiếp cho một nhiệm vụ, từ đầu cho đến khi hoàn thành. Hình dung như học guitar bằng cách luyện đi luyện lại một bài cụ thể: kỹ năng hình thành quanh bài đó.

Transformer thường được huấn luyện theo hai giai đoạn. **Pre-training** xây nền tảng bằng dữ liệu lớn chưa gán nhãn thủ công. **Fine-tuning** lấy mô hình đã có nền tảng và điều chỉnh nó bằng dữ liệu thường nhỏ hơn, có nhãn cho nhiệm vụ. Đây là cách tiếp cận linh hoạt: không phải học lại mọi thứ từ đầu mỗi khi đổi mục tiêu.

### 5.2. Pre-training học điều gì?

Mô hình học các mẫu chung về cú pháp và ngữ pháp, ngữ nghĩa, thành ngữ và cụm từ thông dụng, quan hệ giữa từ như đồng nghĩa, trái nghĩa, đa nghĩa, cùng những phụ thuộc dài hạn giữa các từ. Ví dụ, một từ ở cuối câu có thể được hiểu nhờ thông tin xuất hiện từ đầu câu.

Dữ liệu pre-training thường được gọi là không nhãn vì không cần người gán sẵn câu trả lời cho từng ví dụ. Tuy vậy, quá trình học vẫn có mục tiêu: mục tiêu được tạo từ chính văn bản, nên gọi là **self-supervised learning** (học tự giám sát). Các bài sau sẽ gặp hai dạng quen thuộc: dự đoán từ bị che và dự đoán từ kế tiếp.

Ẩn dụ âm nhạc: học tên phím đàn, hợp âm cơ bản, âm giai, luyện ngón và lý thuyết âm nhạc. Người học chưa luyện một bản biểu diễn cụ thể, nhưng đã có nền để tiếp cận nhiều bản nhạc.

### 5.3. Fine-tuning và học chuyển giao

**Fine-tuning** điều chỉnh mô hình đã pre-train để xử lý nhiệm vụ NLP cụ thể, thường bằng dữ liệu nhỏ hơn có nhãn trong thiết lập **supervised learning** (học có giám sát). Nhiệm vụ có thể là dịch máy, tóm tắt văn bản, trả lời câu hỏi, phân loại văn bản hoặc nhận dạng thực thể có tên (**NER**, như tên người, ngày tháng, địa danh).

Đây là một ứng dụng của **transfer learning** (học chuyển giao): mô hình mang theo các mẫu ngôn ngữ đã học, nên không phải bắt đầu từ trạng thái chưa biết gì. Có thể hình dung người đã học piano cơ bản rồi luyện jazz, học thang âm và hợp âm jazz, cũng như kỹ thuật ứng tấu. Phần nền tảng được tận dụng, còn luyện tập hướng đến thể loại cụ thể.

### 5.4. Vòng đời khái quát

```mermaid
flowchart LR
 A["Dữ liệu lớn không nhãn"] --> B["Pre-training"]
 B --> C["Mô hình nền"]
 C --> D["Fine-tuning với dữ liệu nhỏ có nhãn"]
 D --> E["Mô hình chuyên biệt"]
```

| Giai đoạn | Dữ liệu và mục tiêu | Hình dung âm nhạc |
|---|---|---|
| Pre-training | Học mẫu ngôn ngữ chung từ văn bản lớn; mục tiêu tự tạo từ văn bản | Học hợp âm, luyện ngón và lý thuyết |
| Fine-tuning | Điều chỉnh cho nhiệm vụ cụ thể bằng dữ liệu có nhãn | Luyện jazz hoặc chuẩn bị một màn biểu diễn cụ thể |

### 5.5. Dùng mô hình có sẵn hay đào tạo trước?

Trong thực tế, nhiều người bắt đầu từ mô hình pre-trained như BERT, GPT hoặc T5 rồi fine-tune. Cách này có thể tiết kiệm chi phí và tài nguyên tính toán so với đào tạo từ đầu, đồng thời giảm lượng tính toán cần thiết và nhờ đó thân thiện hơn với môi trường.

Đào tạo trước mô hình mới hoặc tiếp tục pre-training có thể phù hợp khi nhiệm vụ dùng ngôn ngữ chuyên ngành như y tế, pháp lý; ngôn ngữ hiếm, ít tài nguyên; hoặc tập dữ liệu nội bộ đặc biệt. Việc cần thêm dữ liệu nền không tự động có nghĩa phải xây mọi thứ từ đầu: quyết định còn tùy mức độ khác biệt giữa dữ liệu sẵn có và miền mục tiêu.

## 6. Giải thích chi tiết

Pre-training có ích vì văn bản chứa nhiều quy luật lặp lại. Khi mô hình gặp cấu trúc tương tự trong nhiệm vụ mới, phần kiến thức đã học có thể làm điểm xuất phát tốt hơn. Fine-tuning sau đó đổi trọng số để phản ánh mục tiêu, định dạng nhãn và cách dùng từ trong dữ liệu chuyên biệt.

**Giả sử** ta muốn phân loại cảm xúc câu đánh giá thành tích cực hoặc tiêu cực. Một mô hình nền đã từng học cách câu tiếng Việt được cấu tạo và cách từ biểu đạt cảm xúc thường có lợi thế so với mô hình chưa thấy văn bản. Ta đưa các câu được gắn nhãn tích cực/tiêu cực vào fine-tuning để điều chỉnh mô hình cho đúng đầu ra cần thiết. Số câu có nhãn có thể ít hơn tập pre-training rất lớn; cụm “vài nghìn câu” trong ví dụ này chỉ mô tả tình huống giả định, không phải ngưỡng bắt buộc.

> [!TIP] Tách hai mục tiêu
> Hãy hỏi: mô hình đang học quy luật ngôn ngữ rộng, hay đang học ánh xạ từ đầu vào sang nhãn/đầu ra của một nhiệm vụ? Câu trả lời thường chỉ ra giai đoạn tương ứng.

Dùng mô hình sẵn có thường nhanh và tiết kiệm hơn vì phần học nền đã được thực hiện. Nhưng lợi ích không bảo đảm rằng mô hình hiểu đúng mọi miền, ngôn ngữ hay quy ước nội bộ. Fine-tuning cũng cần dữ liệu phù hợp, nhãn nhất quán và đánh giá cẩn thận; dữ liệu ít nhưng sai lệch có thể khiến mô hình học theo sai lệch đó.

> [!WARNING] Giới hạn miền
> Một mô hình ngôn ngữ phổ thông có thể không nắm thuật ngữ hoặc cách diễn đạt hiếm. Trước khi tinh chỉnh, hãy kiểm tra xem vấn đề là thiếu ví dụ cho nhiệm vụ hay thiếu kiến thức nền về miền/ngôn ngữ.

Khi cân nhắc pre-training bổ sung, cần phân biệt “mô hình chưa biết cách làm nhiệm vụ” với “mô hình hầu như chưa tiếp xúc ngôn ngữ hoặc miền dữ liệu cần thiết”. Trường hợp thứ nhất thường hướng đến fine-tuning có nhãn. Trường hợp thứ hai có thể cần thêm giai đoạn học ngôn ngữ/miền trên dữ liệu chưa gán nhãn, rồi mới tinh chỉnh nhiệm vụ.

## 7. Ví dụ minh họa

Giả sử một nhóm xây bộ phân loại cảm xúc cho đánh giá sản phẩm tiếng Việt.

1. **Xác định đầu ra:** mỗi câu cần nhãn tích cực hoặc tiêu cực. Đây là nhiệm vụ phân loại, không phải mục tiêu học ngôn ngữ tổng quát.
2. **Chọn điểm bắt đầu:** nhóm dùng mô hình pre-trained có sẵn. Mô hình đã học mẫu từ vựng, ngữ pháp, ngữ nghĩa và quan hệ giữa các từ từ văn bản rộng.
3. **Chuẩn bị dữ liệu nhiệm vụ:** nhóm tập hợp các câu đánh giá và gắn nhãn. Ví dụ minh họa: “Sản phẩm dùng rất tiện” được gắn tích cực; “Giao diện khó dùng” được gắn tiêu cực.
4. **Fine-tune:** điều chỉnh mô hình để dự đoán một trong hai nhãn. Mô hình chuyển kiến thức nền sang nhiệm vụ mới.
5. **Kiểm tra:** xem các dự đoán có phù hợp với câu chưa dùng lúc tinh chỉnh hay không. Nếu mô hình hiểu sai tiếng lóng hoặc ngữ cảnh đánh giá, cần xem lại độ bao phủ và chất lượng dữ liệu.

Ẩn dụ tương ứng là người đã học piano cơ bản, nay luyện jazz. Người đó không học lại cách tạo âm thanh từ đầu; phần luyện mới tập trung vào kỹ thuật và mục tiêu biểu diễn.

## 8. Thực hành

Với từng tình huống, quyết định có thể chỉ fine-tune mô hình đã có hay nên pre-train thêm trên dữ liệu miền/ngôn ngữ trước khi fine-tune. Nêu lý do cho lựa chọn.

- [ ] Phân loại email phổ thông thành các nhóm đã định nghĩa.
- [ ] Tạo mô hình cho một tiếng dân tộc ít tài liệu số.
- [ ] Làm mô hình đọc hồ sơ pháp lý với nhiều thuật ngữ và cách diễn đạt chuyên ngành.
- [ ] Tạo chatbot cho cửa hàng, trả lời theo dữ liệu hỏi đáp và chính sách của cửa hàng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- **Phân loại email:** thường bắt đầu bằng fine-tuning, nếu mô hình nền hiểu ngôn ngữ email và có đủ ví dụ gắn nhãn cho các nhóm.
- **Tiếng dân tộc ít tài liệu:** có thể cần pre-training bổ sung nếu mô hình nền ít tiếp xúc ngôn ngữ đó; cần dữ liệu văn bản phù hợp, rồi mới tinh chỉnh nhiệm vụ.
- **Hồ sơ pháp lý:** cân nhắc pre-training bổ sung trên văn bản pháp lý nếu khoảng cách thuật ngữ và phong cách quá lớn; tiếp đó fine-tune cho nhiệm vụ cụ thể như phân loại hoặc trả lời câu hỏi. Nếu mô hình đã nắm miền đủ tốt, có thể chỉ cần fine-tune.
- **Chatbot cửa hàng:** thường fine-tune mô hình có sẵn bằng ví dụ hỏi đáp phù hợp. Nếu cần kiến thức về chính sách thay đổi thường xuyên, chỉ fine-tuning có thể chưa đủ; trong phạm vi quyết định của bài, lựa chọn phụ thuộc việc mô hình đã có nền ngôn ngữ tốt chưa và dữ liệu đặc thù có đủ khác biệt để cần học thêm hay không.

</details>

## 9. Những lỗi thường gặp

- **Nhầm pre-training với fine-tuning** — pre-training học nền tảng rộng; fine-tuning điều chỉnh cho nhiệm vụ cụ thể.
- **Nhầm không nhãn với không có mục tiêu** — trong học tự giám sát, mục tiêu được tạo từ chính văn bản.
- **Nhầm fine-tuning là đào tạo từ đầu** — fine-tuning bắt đầu từ mô hình đã pre-train và chuyển giao kiến thức.
- **Nhầm mọi tác vụ đều cần pre-train mới** — mô hình BERT, GPT hoặc T5 có sẵn thường là điểm bắt đầu thực tế; chỉ cân nhắc đào tạo nền thêm khi ngôn ngữ hay miền có khoảng cách đáng kể.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả pre-training bằng ví dụ học nhạc của riêng bạn.
2. Vì sao dữ liệu pre-training có thể không cần nhãn do con người tạo?
3. Học chuyển giao giúp ích thế nào khi chuyển sang một nhiệm vụ NLP?
4. Nêu một dấu hiệu cho thấy mô hình có thể cần học thêm về miền hoặc ngôn ngữ.

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu chính của pre-training Transformer là gì?

A. Học các mẫu ngôn ngữ chung từ văn bản rộng  
B. Gán nhãn thủ công cho mọi câu trong tập văn bản  
C. Chỉ ghi nhớ tên các lớp của một bộ phân loại  
D. Tối ưu đầu ra cho một cửa hàng duy nhất  

**Đáp án:** A. **Giải thích:** Pre-training xây kiến thức ngôn ngữ nền; các lựa chọn còn lại mô tả gán nhãn hoặc chuyên biệt hóa.

### Câu 2

Fine-tuning thường dùng loại dữ liệu nào để điều chỉnh mô hình cho một nhiệm vụ NLP?

A. Chỉ văn bản không có bất kỳ mục tiêu học nào  
B. Dữ liệu có nhãn phù hợp với nhiệm vụ cụ thể  
C. Một danh sách tên kiến trúc không có ví dụ  
D. Văn bản ngẫu nhiên không liên quan, với mục tiêu thay đổi tùy ý  

**Đáp án:** B. **Giải thích:** Fine-tuning có giám sát thường dùng ví dụ và nhãn/đầu ra mong muốn của nhiệm vụ.

### Câu 3

NER thường nhận diện loại thông tin nào trong văn bản?

A. Hợp âm và âm giai trong bản nhạc  
B. Mức độ mất mát của mô hình qua từng bước  
C. Tên người, ngày tháng và địa danh  
D. Mọi từ đồng nghĩa mà không cần xét ngữ cảnh  

**Đáp án:** C. **Giải thích:** NER nhận diện thực thể có tên, chẳng hạn tên người, ngày tháng hoặc địa danh.

### Câu 4

Học chuyển giao có nghĩa gì trong quy trình pre-training rồi fine-tuning? (chọn nhiều)

A. Giữ lại và tận dụng mẫu ngôn ngữ đã học  
B. Luôn loại bỏ toàn bộ trọng số cũ trước nhiệm vụ mới  
C. Có thể giúp mô hình học nhiệm vụ mới nhanh và hiệu quả hơn  
D. Bắt buộc mọi mô hình phải được đào tạo lại từ đầu  

**Đáp án:** A, C. **Giải thích:** Mô hình chuyển kiến thức đã học sang nhiệm vụ mới; B và D phủ nhận chính ý tưởng chuyển giao.

### Câu 5

Đúng hay sai: Dữ liệu pre-training được gọi là không nhãn, nên mô hình không có mục tiêu dự đoán nào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mục tiêu có thể tự tạo từ văn bản, như dự đoán từ bị che hoặc từ kế tiếp.

### Câu 6

Giả sử mô hình nền ít tiếp xúc với một tiếng dân tộc có rất ít văn bản số. Hướng nào nên được cân nhắc trước khi tinh chỉnh cho một tác vụ cụ thể?

A. Chỉ đổi tên nhãn đầu ra mà không cung cấp dữ liệu  
B. Dùng tập nhãn của ngôn ngữ khác mà không kiểm tra  
C. Bỏ qua khác biệt ngôn ngữ vì mọi Transformer đều giống nhau  
D. Pre-training bổ sung trên văn bản ngôn ngữ đó nếu có dữ liệu phù hợp  

**Đáp án:** D. **Giải thích:** Khi mô hình thiếu nền tảng về ngôn ngữ hiếm, học thêm trên văn bản ngôn ngữ đó có thể hữu ích trước fine-tuning.

### Câu 7

Hãy giải thích ngắn gọn sự khác nhau giữa pre-training và fine-tuning, đồng thời nêu vai trò của học chuyển giao.

**Đáp án:** Pre-training học mẫu ngôn ngữ chung từ văn bản lớn với mục tiêu thường tự tạo từ văn bản, còn fine-tuning điều chỉnh mô hình đó bằng dữ liệu nhiệm vụ cụ thể. Học chuyển giao là tận dụng kiến thức đã học để bắt đầu nhiệm vụ mới từ một nền tảng hữu ích.

## 12. Tóm tắt kiến thức

- Pre-training học cú pháp, ngữ nghĩa, thành ngữ, quan hệ từ và phụ thuộc dài hạn.
- “Không nhãn” thường nghĩa là nhãn dự đoán tự sinh từ văn bản, không phải không có mục tiêu.
- Fine-tuning điều chỉnh mô hình có sẵn cho dịch, tóm tắt, trả lời câu hỏi, phân loại hoặc NER.
- Transfer learning giúp tái sử dụng mẫu ngôn ngữ đã học.
- Dùng BERT, GPT hoặc T5 pre-trained thường tiết kiệm tài nguyên; ngôn ngữ hiếm, chuyên ngành hoặc dữ liệu nội bộ đặc biệt có thể cần học nền thêm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tự tra cứu thêm: self-supervised learning, transfer learning, masked language modeling, next-token prediction, NER.

## 14. Bài học tiếp theo

Tiếp tục với [Tokenisation và embeddings: từ văn bản đến vector](./05-tokenisation-va-embeddings.md) để tìm hiểu cách văn bản được chuyển thành đơn vị mà mô hình xử lý.
