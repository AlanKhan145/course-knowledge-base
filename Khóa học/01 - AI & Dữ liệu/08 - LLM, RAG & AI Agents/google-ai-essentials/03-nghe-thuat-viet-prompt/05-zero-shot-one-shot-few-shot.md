---
id: "gai-ess--16"
title: "Zero-shot, one-shot và few-shot prompting"
description: "Phân biệt ba cách prompting theo số ví dụ và chọn cách phù hợp để định hướng định dạng, giọng điệu, mức độ cụ thể của kết quả."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "prompt-engineering", "few-shot"]
objectives:
  - "Giải thích shot và phân biệt zero-shot, one-shot, few-shot theo số ví dụ."
  - "So sánh lợi ích, giới hạn và trường hợp dùng của ba kỹ thuật prompting."
  - "Vận dụng ví dụ để tạo prompt theo định dạng và phong cách mong muốn."
  - "Đánh giá kết quả qua mức độ phù hợp với yêu cầu và ví dụ mẫu."
prerequisites:
  - "Quy trình lặp trong prompt engineering"
assessment: true
---

# Zero-shot, one-shot và few-shot prompting
> [!SUMMARY] Tóm tắt nhanh
> Số ví dụ trong lời nhắc ảnh hưởng đến mức độ định hướng mà mô hình nhận được. Biết chọn zero-shot, one-shot hay few-shot giúp bạn cân bằng giữa sự đơn giản, tính nhất quán và độ linh hoạt.

## 1. Tổng quan
Khi giao việc cho một mô hình ngôn ngữ lớn, đôi khi chỉ cần mô tả nhiệm vụ; đôi khi cần cho xem một hoặc vài mẫu để minh họa kết quả mong muốn. Các cách làm này được gọi theo số ví dụ có trong prompt. Bài học này tiếp nối [Quy trình lặp trong prompt engineering](./04-quy-trinh-lap-trong-prompt-engineering.md), tập trung vào cách chọn và dùng ví dụ. Bạn sẽ thực hành với một yêu cầu viết nội dung, rồi so sánh kết quả theo những tiêu chí có thể quan sát được.

## 2. Mục tiêu học tập
- [ ] Giải thích shot và phân biệt zero-shot, one-shot, few-shot theo số ví dụ.
- [ ] So sánh lợi ích, giới hạn và trường hợp dùng của ba kỹ thuật prompting.
- [ ] Vận dụng ví dụ để tạo prompt theo định dạng và phong cách mong muốn.
- [ ] Đánh giá kết quả qua mức độ phù hợp với yêu cầu và ví dụ mẫu.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ các bước viết, xem xét và điều chỉnh lời nhắc trong [Quy trình lặp trong prompt engineering](./04-quy-trinh-lap-trong-prompt-engineering.md). **Prompt** (lời nhắc) là chỉ dẫn bạn gửi cho mô hình; **LLM** (mô hình ngôn ngữ lớn) tạo phản hồi dựa trên chỉ dẫn và những gì mô hình đã học. Bài này mở rộng cách viết prompt bằng ví dụ cụ thể.

## 4. Thử đoán trước
1. Nếu prompt không kèm ví dụ, mô hình dựa vào đâu để trả lời?
2. Một ví dụ mẫu có thể giúp ích gì ngoài việc nêu nhiệm vụ?
3. Vì sao đưa càng nhiều ví dụ chưa chắc luôn tốt hơn?

## 5. Kiến thức cốt lõi

### 5.1. “Shot” là số ví dụ
Trong prompt engineering, **shot** có nghĩa là **example** (ví dụ). Tên ba kỹ thuật cho biết số ví dụ được cung cấp ngay trong prompt:

- **Zero-shot prompting** (nhắc lệnh không ví dụ): không đưa ví dụ nào.
- **One-shot prompting** (nhắc lệnh một ví dụ): đưa đúng một ví dụ.
- **Few-shot prompting** (nhắc lệnh một vài ví dụ): đưa hai ví dụ trở lên.

Đây là cách phân loại theo số mẫu, không phải số lần bạn thử prompt. Bạn có thể dùng yêu cầu và dữ liệu cần xử lý trong cả ba cách; điểm khác là có thêm ví dụ mẫu hay không.

### 5.2. So sánh ba kỹ thuật

| Kỹ thuật | Số ví dụ | Khi nào dùng | Ưu điểm | Hạn chế |
|---|---:|---|---|---|
| Zero-shot | 0 | Việc đơn giản, câu trả lời trực tiếp | Prompt gọn, không cần chuẩn bị mẫu | Có thể thiếu định dạng hoặc sắc thái cụ thể |
| One-shot | 1 | Cần minh họa nhanh một cấu trúc hoặc giọng điệu | Cho mô hình điểm tham chiếu cụ thể | Một mẫu có thể chưa thể hiện hết những biến thể mong muốn |
| Few-shot | 2 trở lên | Cần định dạng, cách diễn đạt hoặc phong cách nhất quán | Nhiều mẫu làm rõ khuôn đầu ra | Quá nhiều mẫu có thể khiến mô hình bắt chước sát và kém linh hoạt |

### 5.3. Mô hình nhận được gì từ ví dụ?
Ở zero-shot, mô hình chỉ dựa vào dữ liệu huấn luyện và mô tả nhiệm vụ trong prompt. Cách này thường phù hợp khi cần câu trả lời đơn giản, trực tiếp. Nếu yêu cầu cần cụ thể hoặc tinh tế hơn, mô tả bằng lời có thể chưa đủ rõ.

One-shot bổ sung một ví dụ để người viết làm rõ định dạng hoặc kiểu diễn đạt. Few-shot dùng nhiều ví dụ nhằm cho thấy mẫu lặp lại: chẳng hạn câu dài ngắn ra sao, thông tin nào cần giữ, và giọng văn nên nhất quán thế nào. Vì vậy, few-shot thường hữu ích khi viết nội dung theo một phong cách cụ thể.

### 5.4. Sơ đồ chọn cách bắt đầu
```mermaid
flowchart TD
    A["Việc đơn giản và trực tiếp"] --> B["Thử zero-shot"]
    A --> C["Cần khuôn hoặc giọng điệu rõ"]
    C --> D["Thử one-shot với một mẫu"]
    C --> E["Cần mẫu nhất quán qua nhiều trường hợp"]
    E --> F["Thử few-shot với vài mẫu"]
    B --> G["Đánh giá và điều chỉnh"]
    D --> G
    F --> G
```
Sơ đồ gợi ý cách bắt đầu, không phải quy tắc cứng. Nếu kết quả chưa phù hợp, hãy làm rõ yêu cầu hoặc thay đổi số lượng và chất lượng ví dụ.

## 6. Giải thích chi tiết

### Từ nhiệm vụ đến mẫu đầu ra
Một prompt tốt cần giúp mô hình hiểu cả việc cần làm lẫn hình thức kết quả. Chỉ dẫn “viết mô tả sản phẩm” nêu nhiệm vụ nhưng để mở độ dài, số tính từ và phong cách. Nếu thêm ví dụ, bạn đang cho mô hình thấy một phần tiêu chuẩn bằng chính đầu ra mẫu.

Hãy xem ví dụ là công cụ định hướng, không phải bảo đảm. Mô hình có thể làm theo khuôn nhưng vẫn tạo chi tiết chưa hợp lý, lặp từ, hoặc không đúng sự thật về sản phẩm. Người dùng cần kiểm tra nội dung và chỉnh sửa trước khi sử dụng.

> [!TIP] Mẹo chọn mẫu
> Chọn ví dụ gần với loại đầu ra bạn cần. Nếu muốn giọng điệu nhất quán, hãy để các ví dụ thể hiện cùng giọng điệu và cùng quy tắc trình bày.

### Vì sao số lượng tối ưu thay đổi?
Không có một số lượng ví dụ cố định tối ưu cho mọi nhiệm vụ hay mọi LLM. Một mô hình có thể nhận ra khuôn chỉ từ vài ví dụ, còn mô hình khác có thể cần thêm. Thay vì đoán một con số phổ biến, hãy thử prompt với số lượng khác nhau và so sánh kết quả theo cùng tiêu chí: đúng nhiệm vụ, đúng định dạng và phù hợp giọng điệu.

Cũng cần lưu ý rằng thêm ví dụ có cái giá của nó. Khi có quá nhiều mẫu, phản hồi có thể bám sát cách diễn đạt có sẵn thay vì linh hoạt tạo nội dung mới. Mẫu không đại diện hoặc chứa lỗi cũng có thể định hướng đầu ra sai. Do đó, hãy dùng số ví dụ vừa đủ để làm rõ tiêu chuẩn.

> [!WARNING] Cảnh báo
> Đừng xem mẫu như nội dung để sao chép nguyên xi. Kiểm tra xem phản hồi có phù hợp với đối tượng, sản phẩm và yêu cầu thực tế hay không.

> [!NOTE] Ghi chú
> Zero-shot không có ví dụ mẫu, nhưng prompt vẫn có hướng dẫn và nội dung đầu vào. “Không ví dụ” không có nghĩa là để trống lời nhắc.

### Đánh giá bằng tiêu chí rõ ràng
Khi so sánh các cách prompting, đừng chỉ hỏi câu nào nghe hay hơn. Hãy kiểm tra các điều kiện cụ thể: có đủ một câu không, có đúng số tính từ không, có giữ được giọng văn mong muốn không, và thông tin có phù hợp dữ kiện bạn cung cấp không. Có thể bắt đầu bằng zero-shot, rồi bổ sung ví dụ nếu định dạng hoặc phong cách chưa ổn định. Đây là một vòng lặp thử nghiệm; mỗi lần chỉ thay đổi một yếu tố sẽ giúp bạn nhận ra yếu tố nào cải thiện kết quả.

## 7. Ví dụ minh họa
Giả sử bạn làm cho một nhà bán lẻ trực tuyến và cần viết mô tả cho ván trượt theo phong cách đã dùng ở các sản phẩm khác. Bạn có sẵn mô tả xe đạp và giày trượt patin. Yêu cầu chung là viết một câu, có hai tính từ mô tả sản phẩm.

**Bước 1: Xác định tiêu chí.** Đầu ra cần một câu, nói về ván trượt và chứa hai tính từ. Phong cách cần gần với các mô tả đã có.

**Bước 2: Cung cấp mẫu phù hợp.** Hai ví dụ là:
- Xe đạp: “Một chiếc xe đạp bóng bẩy và bền bỉ.”
- Giày trượt patin: “Một đôi giày trượt patin mượt mà và phong cách.”

**Bước 3: Để phần cần hoàn thành.** Đặt hai ví dụ trong prompt, rồi yêu cầu mô hình viết tiếp sau nhãn “Ván trượt:”. Hai ví dụ cho thấy cấu trúc câu và kiểu tính từ cần dùng.

**Lời nhắc mẫu:**
```text
Viết một mô tả sản phẩm gồm một câu. Mô tả phải chứa hai tính từ về sản phẩm.

Xe đạp: Một chiếc xe đạp bóng bẩy và bền bỉ.
Giày trượt patin: Một đôi giày trượt patin mượt mà và phong cách.
Ván trượt:
```

**Bước 4: Đánh giá.** Một kết quả minh họa có thể là: “Ván trượt: Một chiếc ván trượt nhẹ và linh hoạt.” Đây chỉ là minh họa cho cấu trúc tương tự, không phải lời bảo đảm về câu trả lời. Hãy xác minh các tính từ có mô tả đúng sản phẩm không; nếu thông tin sản phẩm không được cung cấp, đừng mặc định mọi thuộc tính đều đúng.

## 8. Thực hành
Giả sử bạn cần viết lời nhắc để tạo một câu giới thiệu cho bình giữ nhiệt của một cửa hàng trực tuyến. Mục tiêu là câu ngắn, có hai tính từ, theo cùng một phong cách. Hãy viết cùng một yêu cầu theo ba cách: zero-shot, one-shot và few-shot. Với hai cách sau, tự chọn ví dụ sản phẩm khác và giữ ví dụ nhất quán về cấu trúc.

- [ ] Zero-shot: nêu nhiệm vụ, độ dài và số tính từ, không đưa ví dụ.
- [ ] One-shot: giữ nguyên yêu cầu và thêm một mẫu.
- [ ] Few-shot: giữ nguyên yêu cầu và thêm ít nhất hai mẫu.
- [ ] So sánh ba kết quả theo độ dài, số tính từ và mức nhất quán phong cách.
- [ ] Kiểm tra tính từ có căn cứ vào thông tin sản phẩm hay chỉ là suy đoán.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể bắt đầu với zero-shot bằng cách nêu rõ cần một câu và hai tính từ, nhưng không đưa mẫu. Với one-shot, thêm một mô tả sản phẩm khác để thể hiện khuôn. Với few-shot, thêm ít nhất hai mô tả có cấu trúc và giọng điệu tương tự. Giữ nguyên yêu cầu chính ở cả ba phiên bản để so sánh công bằng. Chấm từng kết quả theo các tiêu chí trong checklist; nếu phong cách chưa đồng đều, hãy thử thêm một mẫu phù hợp hoặc điều chỉnh câu hướng dẫn. Không coi những tính từ như “bền” hay “nhẹ” là sự thật nếu bạn chưa xác minh thông tin sản phẩm.

</details>

## 9. Những lỗi thường gặp
- **Nhầm zero-shot với không có hướng dẫn** — zero-shot vẫn có mô tả nhiệm vụ; chỉ không có ví dụ mẫu.
- **Nhầm one-shot với few-shot** — one-shot có đúng một ví dụ, còn few-shot có từ hai ví dụ trở lên.
- **Cho rằng càng nhiều ví dụ càng tốt** — số mẫu quá nhiều có thể làm đầu ra bắt chước sát và kém linh hoạt; hãy thử và so sánh.
- **Nhầm ví dụ với bằng chứng về sự thật** — mẫu cho thấy định dạng hoặc phong cách, không xác nhận thông tin sản phẩm mới.

## 10. Giải thích bằng lời của bạn
Hãy tự viết vào ghi chú cá nhân câu trả lời cho bốn gợi ý:
1. “Shot” có nghĩa gì khi viết prompt?
2. Ba kỹ thuật zero-shot, one-shot và few-shot khác nhau thế nào?
3. Trong tình huống nào ví dụ mẫu có thể giúp mô hình tạo kết quả phù hợp hơn?
4. Bạn sẽ kiểm tra điều gì để quyết định có nên thêm, bớt hoặc thay ví dụ?

## 11. Câu hỏi ôn tập

### Câu 1
Trong prompt engineering, “shot” chỉ điều gì?

A. Số ví dụ được cung cấp trong lời nhắc  
B. Số lần mô hình được huấn luyện  
C. Số người tham gia viết prompt  
D. Số câu trong phản hồi  

**Đáp án:** A. **Giải thích:** “Shot” nghĩa là ví dụ trong prompt; các lựa chọn còn lại nói về những việc khác.

### Câu 2
Prompt nào là zero-shot?

A. Prompt có ba ví dụ rồi yêu cầu làm tương tự  
B. Prompt chỉ nêu nhiệm vụ, không đưa ví dụ mẫu  
C. Prompt có đúng một ví dụ đầu ra  
D. Prompt chỉ đưa dữ liệu mà không nêu nhiệm vụ  

**Đáp án:** B. **Giải thích:** Zero-shot không cung cấp ví dụ, nhưng vẫn cần mô tả việc cần làm. A là few-shot, C là one-shot, D thiếu hướng dẫn nhiệm vụ.

### Câu 3
Một người cần mô hình viết nhiều mô tả sản phẩm theo cùng cấu trúc và giọng văn. Cách nào phù hợp để thử trước?

A. Bỏ toàn bộ chỉ dẫn  
B. Chỉ yêu cầu viết nội dung thật dài  
C. Dùng few-shot với một số mẫu cùng phong cách  
D. Dùng zero-shot nhưng không nêu định dạng  

**Đáp án:** C. **Giải thích:** Nhiều mẫu cùng phong cách có thể giúp làm rõ khuôn đầu ra. Những lựa chọn khác không thể hiện cấu trúc mong muốn.

### Câu 4
Đúng hay sai: Few-shot prompting luôn cần cùng một số lượng ví dụ tối ưu cho mọi mô hình và nhiệm vụ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không có số lượng tối ưu cố định; nên thử số mẫu khác nhau theo nhiệm vụ và mô hình.

### Câu 5
Lợi ích nào có thể có khi dùng few-shot prompting? (chọn nhiều)

A. Làm rõ định dạng mong muốn  
B. Bảo đảm mọi thông tin mô hình tạo ra đều chính xác  
C. Gợi ý cách diễn đạt phù hợp  
D. Hỗ trợ duy trì phong cách nhất quán  

**Đáp án:** A, C, D. **Giải thích:** Ví dụ có thể định hướng định dạng, cách diễn đạt và phong cách. Chúng không bảo đảm tính chính xác của mọi thông tin.

### Câu 6
Điều gì có thể xảy ra nếu đưa quá nhiều ví dụ vào prompt?

A. Mô hình không còn nhận được nhiệm vụ  
B. Mô hình chắc chắn tạo câu trả lời chính xác hơn  
C. Prompt tự động trở thành one-shot  
D. Mô hình có thể bắt chước quá sát và giảm tính linh hoạt  

**Đáp án:** D. **Giải thích:** Quá nhiều ví dụ có thể khiến đầu ra bám sát mẫu và kém sáng tạo; A, B, C không phải hệ quả tất yếu.

### Câu 7
Vì sao mô tả nhiệm vụ đơn giản đôi khi phù hợp với zero-shot, còn yêu cầu tinh tế có thể cần thêm ví dụ?

**Đáp án:** Zero-shot cho mô hình biết nhiệm vụ qua chỉ dẫn và có thể đủ cho câu trả lời trực tiếp. Ví dụ mẫu bổ sung tín hiệu về định dạng, cách diễn đạt hoặc phong cách khi những yếu tố đó khó mô tả đầy đủ bằng lời.

## 12. Tóm tắt kiến thức
- “Shot” là ví dụ; zero-shot có không ví dụ, one-shot có một, few-shot có từ hai trở lên.
- Zero-shot phù hợp để thử nhiệm vụ đơn giản, trực tiếp và vẫn cần chỉ dẫn rõ.
- One-shot minh họa một khuôn; few-shot có thể làm rõ định dạng, cách diễn đạt và phong cách nhất quán.
- Không có số mẫu tối ưu áp dụng cho mọi mô hình và nhiệm vụ.
- Thử số lượng mẫu khác nhau, đánh giá theo tiêu chí rõ ràng và kiểm tra nội dung trước khi dùng.

## 13. Tài liệu tham khảo
- Google AI Essentials (ghi chú tiếng Việt)
- Zero-shot prompting
- One-shot prompting
- Few-shot prompting
- Prompt engineering

## 14. Bài học tiếp theo
Tiếp tục với [Chain-of-thought và prompt chaining](./06-chain-of-thought-va-prompt-chaining.md) để tìm hiểu cách hướng dẫn mô hình xử lý nhiệm vụ nhiều bước và nối các prompt với nhau.
