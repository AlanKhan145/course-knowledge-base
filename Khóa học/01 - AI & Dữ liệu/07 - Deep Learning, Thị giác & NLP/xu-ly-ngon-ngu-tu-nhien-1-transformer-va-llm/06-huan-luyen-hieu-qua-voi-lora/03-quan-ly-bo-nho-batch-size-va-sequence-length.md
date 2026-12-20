---
id: "nlp-1--34"
title: "Quản lý bộ nhớ dữ liệu: batch size và sequence length"
description: "Giải thích cách chọn batch size và sequence length để cân bằng bộ nhớ, lượng thông tin và chi phí huấn luyện."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "bo-nho", "lora"]
objectives:
  - "Giải thích batch size, sequence length và số bước trong một epoch."
  - "So sánh tác động của batch size lớn, nhỏ và chuỗi dài, ngắn."
  - "Tính ngân sách token mỗi bước và số bước mỗi epoch."
  - "Vận dụng giới hạn bộ nhớ để chọn cấu hình phù hợp cho tác vụ."
prerequisites:
  - "PEFT và LoRA: tinh chỉnh hiệu quả tham số"
assessment: true
---

# Quản lý bộ nhớ dữ liệu: batch size và sequence length

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu trong một bước huấn luyện chiếm bộ nhớ qua số mẫu và độ dài chuỗi. Bài này giúp cân bằng hai đại lượng đó để vừa xử lý đủ ngữ cảnh, vừa tránh vượt bộ nhớ GPU.

## 1. Tổng quan

Khi huấn luyện Transformer, bộ nhớ không chỉ dành cho trọng số mô hình. GPU còn phải giữ các giá trị trung gian phát sinh khi mô hình xử lý dữ liệu. Số mẫu xử lý cùng lúc và số token trong mỗi mẫu đều ảnh hưởng đến phần bộ nhớ này. Bài học nối kiến thức về PEFT và LoRA với các kỹ thuật tích lũy gradient, checkpointing và cấu hình huấn luyện thực hành ở các bài tiếp theo. Trọng tâm là biết đọc sự đánh đổi, không tìm một cấu hình duy nhất đúng cho mọi tác vụ.

## 2. Mục tiêu học tập

- [ ] Giải thích batch size, sequence length và số bước trong một epoch.
- [ ] So sánh tác động của batch size lớn, nhỏ và chuỗi dài, ngắn.
- [ ] Tính ngân sách token mỗi bước và số bước mỗi epoch.
- [ ] Vận dụng giới hạn bộ nhớ để chọn cấu hình phù hợp cho tác vụ.

## 3. Kiến thức cần chuẩn bị

Bài trước là [PEFT và LoRA: tinh chỉnh hiệu quả tham số](./02-peft-va-lora-tinh-chinh-hieu-qua-tham-so.md). Hãy nhớ rằng **activation** (giá trị trung gian) được tạo ra khi mô hình chạy dữ liệu và một phần cần được giữ lại để tính gradient khi huấn luyện. **Gradient** (đạo hàm cho biết tham số nên đổi theo hướng nào) được dùng trong bước cập nhật tham số.

## 4. Thử đoán trước

1. Nếu giữ nguyên độ dài chuỗi nhưng tăng số mẫu mỗi bước, điều gì xảy ra với lượng activation cần lưu?
2. Vì sao cắt tài liệu dài thành chuỗi ngắn có thể làm mất thông tin hữu ích?
3. Hai cấu hình có cùng số token mỗi bước có nhất thiết có cùng hành vi bộ nhớ không?

## 5. Kiến thức cốt lõi

### 5.1. Nhìn huấn luyện như đọc sách

Có thể hình dung **dataset** (tập dữ liệu) là một cuốn sách, một **training example** (mẫu huấn luyện) là một trang, và **epoch** là một lần mô hình đọc hết cuốn sách. **Batch size** (kích thước lô) là số trang được xử lý trước mỗi lần kiểm tra và cập nhật tham số. **Sequence length** (độ dài chuỗi) gần giống số từ trên mỗi trang, nhưng với mô hình thực tế ta thường đếm token chứ không đếm từ.

Chia dữ liệu thành các lô tạo cơ hội cập nhật thường xuyên hơn, nhận phản hồi từ hàm mất mát qua nhiều vòng, và chỉ cần xử lý một phần dữ liệu tại một thời điểm. Đây là lợi ích về cách tổ chức tính toán; chia lô không tự động bảo đảm mô hình học tốt hơn.

### 5.2. Batch size và số bước

Một batch gồm số mẫu mà mô hình xử lý trước khi cập nhật tham số. Nếu có 1.000 mẫu và batch size là 4, một epoch có 1.000 / 4 = 250 bước cập nhật. Với batch size 8, số bước là 1.000 / 8 = 125. Tính này giả định chia hết; nếu không chia hết, bộ dữ liệu thường có một lô cuối nhỏ hơn hoặc bị bỏ tùy cấu hình.

Batch lớn thường tạo ước lượng gradient ít nhiễu hơn vì tổng hợp tín hiệu từ nhiều mẫu. Nó cũng đòi hỏi bộ nhớ lớn hơn để giữ activation của nhiều mẫu. Batch nhỏ giảm bộ nhớ cần cho mỗi bước và có thể tạo nhiễu hữu ích giúp tránh một số vùng cực tiểu kém; nhưng độ nhiễu cao cũng có thể làm quá trình tối ưu dao động, nên không thể kết luận luôn hội tụ nhanh hay chậm chỉ từ batch size.

### 5.3. Sequence length và ngân sách token

Độ dài chuỗi là số token trong mỗi đầu vào. Chuỗi dài có thể giữ thêm ngữ cảnh, chẳng hạn phần đầu của một tài liệu và câu hỏi nằm ở cuối. Đổi lại, mỗi mẫu tốn nhiều tính toán và bộ nhớ hơn; để vừa giới hạn GPU, ta có thể phải giảm batch size. Chuỗi ngắn giảm chi phí mỗi mẫu và có thể cho phép tăng batch, nhưng nếu cắt bỏ nội dung liên quan thì mô hình không còn thấy đủ thông tin.

Một phép ước lượng ban đầu là số token xử lý mỗi bước bằng batch size nhân sequence length. Ví dụ tính tay:

- 4 × 1.024 = 4.096 token mỗi bước.
- 1 × 1.024 = 1.024 token mỗi bước.
- 8 × 512 = 4.096 token mỗi bước.

Cấu hình 4 × 1.024 và 8 × 512 có cùng tổng token, nhưng tính chất khác nhau: cấu hình thứ nhất có ít mẫu dài hơn, cấu hình thứ hai nhiều mẫu ngắn hơn. Mẫu dài giữ được ngữ cảnh rộng hơn; batch nhiều mẫu có thể cho ước lượng gradient tổng hợp từ nhiều ví dụ hơn.

### 5.4. Bảng so sánh và đánh đổi

| Đại lượng | Lựa chọn lớn/dài | Lựa chọn nhỏ/ngắn |
|---|---|---|
| Batch size | Nhiều mẫu mỗi bước; gradient thường ít nhiễu hơn; tốn activation hơn | Ít mẫu mỗi bước; tiết kiệm bộ nhớ; gradient có thể nhiễu hơn |
| Sequence length | Nhiều ngữ cảnh hơn; tốn bộ nhớ và tính toán hơn | Ít bộ nhớ mỗi mẫu; có thể bỏ mất ngữ cảnh cần thiết |
| Hệ quả thực tế | Có thể phải giảm đại lượng còn lại để vừa GPU | Có thể dành chỗ tăng batch hoặc giữ thêm mẫu |

Sơ đồ dưới đây nhấn mạnh rằng bộ nhớ là giới hạn khiến batch và độ dài chuỗi phải được cân đối. Đây là quan hệ định hướng, không phải công thức chính xác tuyệt đối cho mọi mô hình.

```mermaid
flowchart LR
    M["Ngân sách bộ nhớ GPU"] --> B["Batch size"]
    M --> S["Sequence length"]
    B --> T["Token và activation mỗi bước"]
    S --> T
    T --> M
```

## 6. Giải thích chi tiết

Với Transformer, phần activation thường tăng gần tỷ lệ với tích batch size × sequence length khi các yếu tố khác giữ nguyên. Bổ sung kiến thức chuẩn: attention cũng có chi phí phụ thuộc mạnh vào độ dài chuỗi, với một phần phép tính và lưu trữ tăng theo bình phương sequence length trong cách triển khai thông thường. Vì vậy, tăng gấp đôi chuỗi không nhất thiết chỉ tốn gấp đôi bộ nhớ tổng thể. Các tối ưu như attention hiệu quả có thể làm thay đổi mức tiêu thụ, nhưng không xóa bỏ nhu cầu cân nhắc độ dài.

> [!NOTE] Ước lượng
> Tích batch size × sequence length là thước đo trực giác hữu ích để so sánh cấu hình. Nó không dự đoán chính xác số GB vì còn phụ thuộc kiến trúc, độ chính xác số, cách lưu activation, padding và thư viện.

Một batch lớn không đồng nghĩa epoch ít bước hơn là mô hình chắc chắn học nhanh hơn theo thời gian thực. Nó giảm số lần cập nhật trong mỗi epoch, nhưng mỗi bước có thể tốn nhiều bộ nhớ và tính toán hơn. Ngược lại, batch nhỏ thường gặp trong huấn luyện trên GPU phổ thông vì giới hạn bộ nhớ khiến batch quá lớn khó dùng. Batch nhỏ có thể hữu ích, nhưng gradient nhiễu hơn không phải lúc nào cũng giúp tối ưu.

> [!WARNING] Cắt chuỗi
> Không rút ngắn chuỗi chỉ để tăng batch mà chưa kiểm tra tác vụ. Nếu câu trả lời phụ thuộc vào thông tin ở phần trước tài liệu, cắt ngữ cảnh có thể làm mất chính bằng chứng cần học.

Số bước mỗi epoch cũng không cho biết tổng số token mô hình nhìn thấy nếu độ dài mẫu khác nhau hoặc có padding. Trong thực hành, nên theo dõi cả số mẫu, chiều dài chuỗi thực tế, lượng token được xử lý và mức sử dụng bộ nhớ. Khi không đủ chỗ, bài kế tiếp sẽ giới thiệu tích lũy gradient và gradient checkpointing như các cách tiếp cận khác.

## 7. Ví dụ minh họa

Giả sử một GPU cho phép xử lý tối đa 4.096 token mỗi bước trong một cấu hình giả định. Đây là giới hạn minh họa, không phải thông số phổ quát của GPU.

1. Với hội thoại ngắn, chọn batch 8 và sequence length 512: 8 × 512 = 4.096 token. Nhiều hội thoại ngắn được đưa vào mỗi bước, phù hợp khi mỗi ví dụ tự chứa đủ ngữ cảnh.
2. Với tài liệu dài, chọn batch 4 và sequence length 1.024: 4 × 1.024 = 4.096 token. Batch nhỏ hơn để mỗi ví dụ giữ được phần ngữ cảnh dài hơn.
3. So sánh: tổng token danh nghĩa bằng nhau, nhưng tài liệu dài cần chuỗi dài để không cắt mất quan hệ giữa các đoạn. Dùng batch nhỏ là cách dành ngân sách cho từng mẫu dài.
4. Nếu tập có 1.000 mẫu, batch 4 cho 250 bước mỗi epoch; batch 8 cho 125 bước. Đây là phép tính số bước, không khẳng định cấu hình nào đạt chất lượng tốt hơn.

## 8. Thực hành

Giới hạn giả định cho phép tối đa 4.096 token mỗi bước. Hãy chọn một cặp batch và sequence length cho hội thoại ngắn, một cặp cho tài liệu dài, rồi giải thích vì sao tài liệu dài nên dùng batch nhỏ hơn. Có thể dùng các cặp đã tính trong ví dụ hoặc đề xuất cặp khác miễn tích không vượt giới hạn.

- [ ] Tính batch × sequence length cho từng lựa chọn.
- [ ] Nêu tác vụ nào cần giữ chuỗi dài hơn và vì sao.
- [ ] Tính số bước mỗi epoch cho 1.000 mẫu với batch 4 và batch 8.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hội thoại ngắn có thể dùng batch 8, chuỗi 512: 8 × 512 = 4.096 token. Tài liệu dài có thể dùng batch 4, chuỗi 1.024: 4 × 1.024 = 4.096 token. Tài liệu dài dùng batch nhỏ hơn để dành chỗ cho mỗi mẫu có nhiều token và giữ thêm ngữ cảnh. Với 1.000 mẫu, batch 4 cần 250 bước mỗi epoch; batch 8 cần 125 bước.

</details>

## 9. Những lỗi thường gặp

- **Nhầm batch size với sequence length** — batch đếm số mẫu trong một bước; sequence length đếm token trong mỗi mẫu.
- **Nhầm token với từ** — tokenizer có thể chia một từ thành nhiều token, nên sequence length thường tính bằng token.
- **Nhầm cùng tổng token với cùng cấu hình** — 4 × 1.024 và 8 × 512 cùng 4.096 token nhưng khác số mẫu và ngữ cảnh mỗi mẫu.
- **Nhầm batch nhỏ luôn tốt hơn** — nó tiết kiệm bộ nhớ nhưng gradient có thể nhiễu hơn và tối ưu dao động.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích batch size bằng hình ảnh đọc sách.
2. Vì sao sequence length dài làm tăng áp lực bộ nhớ và thời gian tính toán?
3. Hai cấu hình có cùng ngân sách token nhưng có thể khác nhau ở điểm nào?
4. Khi xử lý tài liệu dài, bạn sẽ cân nhắc batch và độ dài chuỗi ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Batch size được hiểu đúng nhất là gì?

A. Số mẫu được xử lý trước một lần cập nhật tham số  
B. Số token tối đa của toàn bộ tập dữ liệu  
C. Số epoch cần để mô hình hội tụ  
D. Số lớp attention trong Transformer  

**Đáp án:** A. **Giải thích:** Batch size đếm mẫu xử lý trong một lô; các lựa chọn còn lại nói về đại lượng khác hoặc không phải định nghĩa của batch size.

### Câu 2

Nếu có 1.000 mẫu và batch size 8, giả sử chia hết, một epoch có bao nhiêu bước?

A. 8  
B. 125  
C. 1.000  
D. 8.000  

**Đáp án:** B. **Giải thích:** 1.000 / 8 = 125 bước; 8 là kích thước lô, còn 1.000 là số mẫu.

### Câu 3

Điều gì thường xảy ra khi tăng sequence length trong khi giữ nguyên các yếu tố khác?

A. Mỗi mẫu chứa ít ngữ cảnh hơn và cần ít tính toán hơn  
B. Số mẫu trong tập huấn luyện tự giảm theo cùng tỷ lệ  
C. Mỗi mẫu có thể giữ nhiều ngữ cảnh hơn nhưng tốn bộ nhớ và tính toán hơn  
D. Gradient luôn trở nên chính xác tuyệt đối  

**Đáp án:** C. **Giải thích:** Chuỗi dài giữ được nhiều token hơn nhưng tăng chi phí; nó không tự thay đổi số mẫu hay làm gradient chính xác tuyệt đối.

### Câu 4

Cấu hình nào đạt 4.096 token mỗi bước theo phép tính batch × sequence length?

A. 4 × 512  
B. 1 × 1.024  
C. 8 × 1.024  
D. 8 × 512  

**Đáp án:** D. **Giải thích:** 8 × 512 = 4.096. Các tích còn lại lần lượt là 2.048, 1.024 và 8.192.

### Câu 5

(chọn nhiều) Hai cấu hình 4 × 1.024 và 8 × 512 cùng có 4.096 token danh nghĩa. Nhận định nào đúng?

A. Cấu hình 8 × 512 có nhiều mẫu hơn trong mỗi bước  
B. Cấu hình 4 × 1.024 cho mỗi mẫu chuỗi ngắn hơn  
C. Hai cấu hình nhất thiết có cùng mức dùng bộ nhớ trên mọi mô hình  
D. Cấu hình 4 × 1.024 có thể giữ ngữ cảnh dài hơn cho từng mẫu  

**Đáp án:** A, D. **Giải thích:** Batch 8 có nhiều mẫu hơn, còn sequence 1.024 dài hơn sequence 512. Cùng tích token không bảo đảm mức dùng bộ nhớ giống hệt vì attention và cách triển khai cũng ảnh hưởng.

### Câu 6

Đúng hay sai: batch lớn thường tốn nhiều bộ nhớ activation hơn batch nhỏ khi các yếu tố khác giữ nguyên.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nhiều mẫu cùng bước thường đòi hỏi giữ activation cho nhiều mẫu hơn; mức thực tế còn tùy cấu hình và triển khai.

### Câu 7

Giả sử nhóm huấn luyện xử lý tài liệu dài bị hết bộ nhớ. Hãy giải thích ngắn gọn vì sao giảm batch size có thể giúp mà vẫn giữ sequence length dài.

**Đáp án:** Giảm batch size làm giảm số mẫu phải giữ activation cùng lúc, nhờ đó có thể dành ngân sách bộ nhớ cho chuỗi dài của từng tài liệu. Cách này giữ thêm ngữ cảnh nhưng số bước trong epoch sẽ tăng.

## 12. Tóm tắt kiến thức

- Batch size là số mẫu xử lý trước mỗi lần cập nhật; sequence length là số token trong mỗi mẫu.
- Batch lớn thường cần nhiều activation hơn và cho gradient ít nhiễu hơn; batch nhỏ tiết kiệm bộ nhớ nhưng gradient có thể dao động.
- Chuỗi dài giữ nhiều ngữ cảnh hơn nhưng tăng bộ nhớ và chi phí tính toán; chuỗi ngắn có thể bỏ mất thông tin.
- Tích batch size × sequence length giúp ước lượng token mỗi bước, nhưng hai cấu hình cùng tích vẫn có tính chất khác nhau.
- Trong thực tế, batch quá nhỏ phổ biến hơn batch quá lớn do giới hạn bộ nhớ GPU.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên để tự tra cứu thêm: Activation, Batch size, Sequence length, Transformer attention, Gradient descent.

## 14. Bài học tiếp theo

Tiếp theo là [Tích lũy gradient và gradient checkpointing](./04-tich-luy-gradient-va-gradient-checkpointing.md), nơi bạn sẽ xem cách huấn luyện khi một batch hữu ích không vừa cùng lúc trong bộ nhớ GPU.
