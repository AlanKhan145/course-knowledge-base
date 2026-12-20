---
id: "nlp-1--27"
title: "Số lượng token thực tế và sự khác biệt giữa các tokenizer"
description: "Ước lượng số token của văn bản, so sánh tokenizer và vận dụng phép đo để chọn giới hạn ngữ cảnh phù hợp."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "tokenizer", "huan-luyen-llm"]
objectives:
  - "Giải thích vì sao cùng một văn bản có thể tạo ra số token khác nhau."
  - "So sánh đánh đổi giữa kích thước từ vựng và số token được tạo ra."
  - "Ước lượng sơ bộ số token và đối chiếu với giới hạn ngữ cảnh."
  - "Vận dụng tokenizer của mô hình đích để đo văn bản trước khi xử lý."
prerequisites:
  - "Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ"
assessment: true
---

# Số lượng token thực tế và sự khác biệt giữa các tokenizer

> [!SUMMARY] Tóm tắt nhanh
> Cùng một văn bản có thể được chia thành số token khác nhau tùy tokenizer, ảnh hưởng trực tiếp đến giới hạn ngữ cảnh và lượng dữ liệu xử lý. Bài này giúp bạn ước lượng ban đầu, hiểu các đánh đổi và đo chính xác bằng tokenizer của mô hình định dùng.

## 1. Tổng quan

Ở bài [Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ](./01-do-dai-chuoi-sequence-length.md), ta đã thấy độ dài chuỗi tác động đến bộ nhớ và phép tính. Nhưng số từ trong tài liệu không bằng số token mà mô hình nhận. Bài này thuộc Module 5, nơi ta chuẩn bị dữ liệu và tài nguyên cho huấn luyện LLM. Ta sẽ xem các phép đo trên văn bản thực, tìm hiểu vì sao LLaMA 3 và Mistral phân đoạn khác nhau, rồi dùng tokenizer để kiểm tra thay vì dựa vào phỏng đoán.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao cùng một văn bản có thể tạo ra số token khác nhau.
- [ ] So sánh đánh đổi giữa kích thước từ vựng và số token được tạo ra.
- [ ] Ước lượng sơ bộ số token và đối chiếu với giới hạn ngữ cảnh.
- [ ] Vận dụng tokenizer của mô hình đích để đo văn bản trước khi xử lý.

## 3. Kiến thức cần chuẩn bị

Đọc trước [Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ](./01-do-dai-chuoi-sequence-length.md). Cần nhớ **token** là đơn vị đầu vào sau khi văn bản được phân đoạn; token có thể là từ, một phần của từ, dấu câu hoặc ký hiệu. **Context window** (cửa sổ ngữ cảnh) là lượng token mô hình có thể tiếp nhận trong một lượt, bao gồm cả phần hướng dẫn và nội dung liên quan.

## 4. Thử đoán trước

1. Cụm “Nhà khoa học” có thể chiếm bao nhiêu token?
2. Vì sao hai mô hình nhận cùng một đoạn văn nhưng báo số token khác nhau?
3. Nếu tài liệu vượt quá cửa sổ ngữ cảnh, chỉ biết số từ có đủ để quyết định cắt đoạn không?

## 5. Kiến thức cốt lõi

### 5.1. Token được đo trên văn bản thật

Một câu ngắn vẫn có thể bị chia thành nhiều đơn vị. Theo thí nghiệm trong khóa, cụm “Nhà khoa học” chiếm khoảng 5 token. Đây là phép đo cụ thể của tokenizer được dùng trong thí nghiệm, không phải quy tắc rằng mọi cụm tiếng Việt tương tự luôn có 5 token.

Với một đoạn Wikipedia về cá voi dài khoảng 170 từ, LLaMA 3 tạo khoảng 300 token. Theo cùng thí nghiệm, BERT tạo nhiều hơn khoảng 20 token, còn Mistral nhiều hơn BERT khoảng 30 và nhiều hơn LLaMA 3 khoảng 50. Kết quả này cho thấy không thể chuyển thẳng số từ thành số token bằng một tỷ lệ cố định cho mọi mô hình.

### 5.2. Tokenizer và từ vựng

**Tokenizer** (bộ phân đoạn token) ánh xạ văn bản thành chuỗi mã token mà mô hình sử dụng. Mỗi tokenizer đi kèm **vocabulary** (bộ từ vựng) gồm các mục như từ, mảnh từ và ký hiệu. Cách xây dựng bộ từ vựng và quy tắc phân đoạn làm thay đổi số token được tạo ra.

Theo tài liệu khóa học, Mistral có từ vựng khoảng 32.000 mục từ và mảnh từ, còn LLaMA 3 khoảng 128.000. Trong thí nghiệm, từ vựng LLaMA 3 lớn gấp 4 lần (128.000 / 32.000 = 4). Bộ từ vựng lớn có thể chứa nhiều đơn vị thường gặp ở dạng dài hơn, nhờ đó biểu diễn một văn bản bằng ít token hơn. Đổi lại, mô hình có nhiều mục từ vựng hơn cần học cách biểu diễn.

| Khía cạnh | Mistral | LLaMA 3 |
|---|---|---|
| Kích thước từ vựng theo tài liệu khóa học | Khoảng 32.000 mục | Khoảng 128.000 mục |
| Số token trên cùng đoạn thử nghiệm | Nhiều hơn LLaMA 3 khoảng 50 token | Ít hơn Mistral trong đoạn thử nghiệm |
| Ưu điểm có thể thấy | Từ vựng nhỏ hơn, có thể dễ quản lý hơn khi học các mục | Biểu diễn đoạn thử nghiệm bằng ít token hơn |
| Đánh đổi | Cùng văn bản có thể chiếm nhiều vị trí ngữ cảnh | Có nhiều mục từ vựng cần học hơn |

Bảng mô tả xu hướng trong phép đo được nêu, không khẳng định mô hình nào tốt hơn trên mọi ngôn ngữ hay nhiệm vụ.

### 5.3. Độ dài tài liệu và giới hạn ngữ cảnh

Một phần Wikipedia được phân tích bằng LLaMA 3 có tổng số token hơn 1.000, tức gấp đôi giới hạn 512 token của BERT được nêu trong tài liệu khóa học. Tài liệu cũng nêu Mistral và các mô hình LLaMA mới có thể xử lý khoảng 8K–32K token, nên phù hợp hơn với văn bản dài trong phạm vi giới hạn tương ứng.

Trên toàn bộ trang Wikipedia về cá voi, thí nghiệm trong khóa ghi nhận LLaMA 3 khoảng 21.000 token và Mistral khoảng 26.000 token. Phép trừ hai số làm tròn này là khoảng 5.000 token; tài liệu khóa học mô tả mức chênh là khoảng 6.000. Có thể nói Mistral dùng nhiều token hơn trong phép đo đó, nhưng không nên coi chênh lệch chính xác là bất biến.

### 5.4. Chuỗi đo lường

```mermaid
flowchart LR
 A["Văn bản đầu vào"] --> B["Tokenizer của mô hình"]
 B --> C["Chuỗi mã token"]
 C --> D["Đếm token"]
 D --> E["Đối chiếu cửa sổ ngữ cảnh"]
```

Dùng tokenizer đích là điều quan trọng: một con số ước lượng giúp lập kế hoạch, còn số token sau phân đoạn mới cho biết tài liệu có vừa giới hạn hay không.

## 6. Giải thích chi tiết

Vì sao bộ từ vựng nhỏ hơn thường dẫn đến nhiều token hơn? Nếu một cụm từ không có trong từ vựng như một đơn vị hoàn chỉnh, tokenizer có thể tách thành nhiều mảnh. Bộ từ vựng lớn có cơ hội chứa nhiều mảnh dài hoặc từ phổ biến nguyên vẹn hơn. Tuy nhiên, kích thước từ vựng không phải yếu tố duy nhất: thuật toán phân đoạn và đặc điểm ngôn ngữ, văn bản cũng quan trọng. Vì thế, không thể suy ra số token chính xác chỉ từ kích thước từ vựng.

Đánh đổi cũng liên quan đến huấn luyện. Từ vựng lớn tạo khả năng mã hóa gọn hơn, nhưng mô hình phải học nhiều mục hơn. Từ vựng nhỏ giảm số mục cần học, nhưng một văn bản có thể bị tách vụn hơn và chiếm nhiều vị trí chuỗi. Token nhiều hơn có thể làm tăng phần ngữ cảnh bị chiếm và lượng phép tính xử lý, tùy kiến trúc và cách triển khai.

> [!NOTE] Hiệu chỉnh số liệu
> Tài liệu khóa học nêu Mistral nhiều hơn LLaMA 3 khoảng 6.000 token trên trang cá voi. Hai số được ghi là khoảng 26.000 và 21.000; hiệu số tính từ chúng là khoảng 5.000. Vì số ban đầu đã làm tròn, bài nêu cả hai cách diễn đạt.

> [!WARNING] Ước lượng sơ bộ
> Tỷ lệ token trên từ thay đổi theo ngôn ngữ, dấu câu, nội dung và tokenizer. Kết quả phụ thuộc mô hình, phiên bản thư viện và phần cứng; hãy đo bằng đúng tokenizer của mô hình đích trước khi chia dữ liệu hoặc lập kế hoạch ngữ cảnh.

Đo nhanh bằng Transformers:

```python
from transformers import AutoTokenizer

text = "Nhà khoa học"
model_name = "bert-base-uncased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
encoded = tokenizer(text)
token_count = len(encoded["input_ids"])
print(token_count)
```

Chạy lần đầu cần cài thư viện và tải mô hình về. Để so sánh nhiều mô hình, đặt tên mô hình trong danh sách rồi lặp qua danh sách đó, tải tokenizer tương ứng và đếm `input_ids`. Một số mô hình có thể yêu cầu quyền truy cập hoặc giấy phép. Mã trên minh họa cách đo; không dự đoán trước con số đầu ra cho văn bản này.

> [!TIP] Đo trước khi nạp
> Hãy tính token cho dữ liệu đã được chuẩn hóa theo đúng dạng đưa vào mô hình, gồm cả mẫu hội thoại nếu có. Khi nội dung vượt giới hạn, cần cân nhắc cắt đoạn hoặc xử lý theo cửa sổ; số từ đơn thuần không cho biết điểm cắt phù hợp.

## 7. Ví dụ minh họa

Giả sử bạn có 5.000 từ cần đưa vào một mô hình nhưng chưa thể chạy tokenizer. Có thể ước lượng ban đầu bằng tỷ lệ quan sát được trong thí nghiệm: khoảng 300 token / 170 từ.

1. Tính tỷ lệ: 300 / 170 ≈ 1,76 token mỗi từ.
2. Nhân với tài liệu: 5.000 × 1,76 ≈ 8.800 token.
3. So sánh: 8.800 lớn hơn giới hạn 8K và 512 token, nên tài liệu có khả năng không vừa nếu xử lý nguyên khối trong các giới hạn ấy.
4. Diễn giải: đây chỉ là ước lượng ngoại suy từ đoạn Wikipedia và tokenizer trong thí nghiệm. Hãy đo 5.000 từ bằng tokenizer của mô hình thực tế trước khi quyết định cắt.

Lý do làm phép tính này là để phát hiện sớm rủi ro về độ dài, không thay cho bước đo chính xác. 8K và 512 ở đây là các giới hạn được nêu trong tài liệu khóa học; khả năng thực tế phụ thuộc mô hình và cấu hình.

## 8. Thực hành

**Đề bài:** Ước lượng số token cho một tài liệu 5.000 từ bằng tỷ lệ 1,76 token mỗi từ, rồi đối chiếu với 8K và 512. Ghi rõ điều gì có thể và không thể kết luận từ phép tính.

- [ ] Nhân 5.000 với 1,76.
- [ ] So sánh kết quả với 8.000 và 512.
- [ ] Nêu vì sao đây chưa phải số đo chính xác cho tài liệu thật.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tính tay: 5.000 × 1,76 = khoảng 8.800 token. Con số này vượt 8K và 512, nên tài liệu có thể không vừa nguyên khối trong các giới hạn đó. Đây chỉ là ước lượng dùng tỷ lệ của thí nghiệm trong khóa; nội dung và tokenizer khác có thể tạo tỷ lệ khác. Cần dùng tokenizer của mô hình đích để đo lại.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số từ với số token** — số token phụ thuộc cách tokenizer chia từ và dấu câu.
- **Nhầm một phép đo với quy luật chung** — các số của đoạn Wikipedia chỉ mô tả thí nghiệm trong khóa, không đại diện cho mọi văn bản.
- **Nhầm cửa sổ ngữ cảnh với số từ tối đa** — giới hạn tính theo token; phần hướng dẫn và các thành phần đầu vào cũng chiếm chỗ.
- **Nhầm từ vựng lớn với ưu thế tuyệt đối** — từ vựng lớn có thể giảm số token, nhưng mô hình cần học nhiều mục hơn.

## 10. Giải thích bằng lời của bạn

1. Vì sao tokenizer khác nhau có thể đếm khác nhau trên cùng một câu?
2. Bộ từ vựng lớn và nhỏ tạo ra đánh đổi gì?
3. Vì sao ước lượng theo số từ chỉ nên dùng để lập kế hoạch sơ bộ?
4. Bạn sẽ làm gì trước khi đưa tài liệu dài vào mô hình?

## 11. Câu hỏi ôn tập

### Câu 1

Theo thí nghiệm trong khóa, cụm “Nhà khoa học” chiếm khoảng bao nhiêu token?

A. Khoảng 5 token  
B. Khoảng 50 token vì đó là một cụm danh từ  
C. Luôn đúng 2 token với mọi tokenizer tiếng Việt  
D. Không thể đo số token của một cụm ngắn  

**Đáp án:** A. **Giải thích:** thí nghiệm ghi khoảng 5 token; các phương án còn lại suy diễn thành con số khác hoặc phủ nhận khả năng đo.

### Câu 2

Với đoạn Wikipedia về cá voi khoảng 170 từ, kết quả nào được ghi nhận cho LLaMA 3?

A. Khoảng 512 token, bằng giới hạn BERT  
B. Khoảng 300 token, theo thí nghiệm trong khóa và có thể thay đổi theo cách đo  
C. Khoảng 21.000 token, như toàn bộ trang Wikipedia  
D. Khoảng 26.000 token, nhiều hơn toàn trang LLaMA 3  

**Đáp án:** B. **Giải thích:** khoảng 300 token là kết quả cho đoạn 170 từ; 21.000 và 26.000 thuộc phép đo toàn trang.

### Câu 3

Vì sao cùng văn bản có thể tạo số token khác nhau?

A. Văn bản tự đổi độ dài khi mô hình đọc  
B. Mọi mô hình đều có cùng cách tách từ, nhưng làm tròn khác nhau  
C. Bộ từ vựng và quy tắc phân đoạn của tokenizer khác nhau  
D. Cửa sổ ngữ cảnh thay đổi nội dung văn bản thành số từ khác  

**Đáp án:** C. **Giải thích:** cách mã hóa và bộ từ vựng của tokenizer quyết định chuỗi token; các lựa chọn khác nhầm cơ chế.

### Câu 4

Theo tài liệu khóa học, thông tin nào so sánh đúng bộ từ vựng Mistral và LLaMA 3? (chọn nhiều)

A. Mistral khoảng 32.000 mục từ và mảnh từ  
B. LLaMA 3 khoảng 128.000 mục từ và mảnh từ  
C. Kích thước từ vựng LLaMA 3 gấp 4 lần Mistral theo các số đã nêu  
D. Hai bộ từ vựng đều được ghi là khoảng 512 mục  

**Đáp án:** A, B, C. **Giải thích:** các số lần lượt là 32.000 và 128.000, tỷ lệ là 4; 512 là giới hạn BERT được nêu, không phải kích thước từ vựng.

### Câu 5

Đúng hay sai: dùng tỷ lệ token mỗi từ đo trên một đoạn văn để biết chính xác số token của mọi tài liệu khác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** tỷ lệ thay đổi theo tokenizer, ngôn ngữ và loại văn bản; cần đo trên tài liệu thực tế.

### Câu 6

Giả sử một phần văn bản có hơn 1.000 token. Kết luận nào phù hợp với các giới hạn được nêu trong tài liệu khóa học?

A. Nó chắc chắn vừa trong giới hạn BERT 512 vì chỉ có hơn 1.000 token một chút  
B. Nó luôn vượt mọi cửa sổ ngữ cảnh của mọi LLM  
C. Nó vừa trong mọi mô hình LLaMA và Mistral mà không cần đo  
D. Nó vượt 512; cần đối chiếu giới hạn mô hình cụ thể, vì khoảng 8K–32K được nêu cho Mistral và LLaMA mới  

**Đáp án:** D. **Giải thích:** hơn 1.000 lớn hơn 512; các giới hạn 8K–32K không đồng nghĩa mọi đầu vào đều tự động vừa hoặc mọi cấu hình giống nhau.

### Câu 7

Bạn sẽ làm gì để biết số token chính xác hơn trước khi nạp dữ liệu vào một mô hình cụ thể?

**Đáp án:** Tôi sẽ dùng đúng tokenizer đi kèm mô hình đích để mã hóa văn bản và đếm các mã token. Tôi chỉ dùng tỷ lệ theo số từ để ước lượng ban đầu vì cách phân đoạn thay đổi theo tokenizer và loại văn bản.

## 12. Tóm tắt kiến thức

- Token là đơn vị đầu vào ảnh hưởng độ dài chuỗi, tính toán và giới hạn ngữ cảnh.
- Cùng một văn bản có số token khác nhau vì tokenizer và bộ từ vựng khác nhau.
- Bộ từ vựng lớn có thể tạo chuỗi gọn hơn nhưng có nhiều mục cần học; bộ nhỏ có thể làm văn bản bị chia thành nhiều token hơn.
- Số liệu đoạn và trang cá voi là kết quả theo thí nghiệm trong khóa, không phải tỷ lệ phổ quát.
- Ước lượng giúp lập kế hoạch; đo bằng tokenizer của mô hình đích mới là bước cần thiết.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên nên tự tra cứu thêm: tokenizer, vocabulary, cửa sổ ngữ cảnh, Hugging Face Transformers, AutoTokenizer.

## 14. Bài học tiếp theo

Tiếp tục với [Độ chính xác số: float32, float16, bf16, int8 và int4](./03-do-chinh-xac-so-float32-float16-bf16-int8.md) để hiểu cách độ chính xác số ảnh hưởng bộ nhớ và lựa chọn cấu hình huấn luyện.
