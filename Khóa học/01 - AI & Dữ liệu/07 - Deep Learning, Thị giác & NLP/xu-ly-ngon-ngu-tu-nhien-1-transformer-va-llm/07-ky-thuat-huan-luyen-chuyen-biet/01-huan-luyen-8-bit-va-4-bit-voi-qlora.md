---
id: "nlp-1--39"
title: "Huấn luyện 8-bit và 4-bit với QLoRA"
description: "Giải thích cách giảm bộ nhớ khi tinh chỉnh mô hình lớn bằng lượng tử hóa 8-bit, 4-bit và QLoRA."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "qlora", "luong-tu-hoa"]
objectives:
  - "Giải thích lượng tử hóa 8-bit và 4-bit giúp giảm bộ nhớ trọng số như thế nào."
  - "So sánh tải trọng số 8-bit với QLoRA 4-bit trong giới hạn GPU 24 GB."
  - "Mô tả vai trò của adapter LoRA và double quantization trong QLoRA."
  - "Vận dụng phép tính bộ nhớ trọng số để chọn cấu hình khởi đầu phù hợp."
prerequisites:
  - "Ôn tập Module 6: thuật ngữ và đề kiểm tra"
assessment: true
---

# Huấn luyện 8-bit và 4-bit với QLoRA

> [!SUMMARY] Tóm tắt nhanh
> Lượng tử hóa giảm bộ nhớ cần để giữ trọng số, còn QLoRA kết hợp trọng số nền 4-bit với adapter LoRA có thể huấn luyện. Nhờ vậy, có thể thử tinh chỉnh mô hình lớn trong giới hạn GPU nhỏ hơn, nhưng bộ nhớ ngoài trọng số vẫn phải được tính.

## 1. Tổng quan

Ở Module 6, bạn đã học LoRA và cách chỉ cập nhật một phần nhỏ tham số. Bài này tập trung vào phần trọng số nền vốn vẫn chiếm nhiều bộ nhớ khi tải mô hình. Lượng tử hóa 8-bit hoặc 4-bit lưu trọng số bằng ít bit hơn; QLoRA dùng nền 4-bit đóng băng và huấn luyện adapter. Đây là cách mở rộng quy mô thử nghiệm, không phải cam kết rằng mọi mô hình đều vừa hoặc cho chất lượng giống hệt mô hình gốc.

## 2. Mục tiêu học tập

- [ ] Giải thích lượng tử hóa 8-bit và 4-bit giúp giảm bộ nhớ trọng số như thế nào.
- [ ] So sánh tải trọng số 8-bit với QLoRA 4-bit trong giới hạn GPU 24 GB.
- [ ] Mô tả vai trò của adapter LoRA và double quantization trong QLoRA.
- [ ] Vận dụng phép tính bộ nhớ trọng số để chọn cấu hình khởi đầu phù hợp.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập Module 6: thuật ngữ và đề kiểm tra](../06-huan-luyen-hieu-qua-voi-lora/07-on-tap-module-6.md). Hai ý cần nhớ: **trọng số** là các giá trị học được của mô hình; **adapter LoRA** là các ma trận hạng thấp nhỏ được huấn luyện để điều chỉnh hành vi mô hình trong khi trọng số nền thường được giữ nguyên.

## 4. Thử đoán trước

1. Nếu chỉ giảm số bit của trọng số, phần nào của bộ nhớ huấn luyện vẫn chưa được tính?
2. Vì sao mô hình 27B có thể hết bộ nhớ ở 8-bit trên GPU 24 GB nhưng thử được ở 4-bit?
3. Trong QLoRA, thành phần nào được cập nhật bằng gradient?

## 5. Kiến thức cốt lõi

### 5.1. Từ số tham số đến bộ nhớ trọng số

**Lượng tử hóa** (quantization) biểu diễn trọng số bằng định dạng số ít bit hơn. Ước tính thô với một tỷ tham số là khoảng 2 GB ở 16-bit, 1 GB ở 8-bit và 0,5 GB ở 4-bit, nếu chỉ tính dữ liệu trọng số. Tính tay, mô hình 14B ở 16-bit cần khoảng 14 × 2 = 28 GB; ở 8-bit là khoảng 14 GB; ở 4-bit là khoảng 7 GB.

Các phép tính này không bao gồm bộ nhớ cho activation, adapter, gradient, trạng thái tối ưu hóa, bộ đệm và sai khác định dạng. Vì vậy “trọng số vừa GPU” chưa đồng nghĩa “huấn luyện chạy được”.

| Mô hình | 16-bit | 8-bit | 4-bit | Vừa GPU 24 GB hay không (chỉ xét trọng số) |
|---|---:|---:|---:|---|
| 8B | 16 GB | 8 GB | 4 GB | Có ở cả ba mức |
| 14B | 28 GB | 14 GB | 7 GB | Không ở 16-bit; có ở 8-bit và 4-bit |
| 27B | 54 GB | 27 GB | 13,5 GB | Không ở 16-bit và 8-bit; có ở 4-bit |

Theo thí nghiệm trong khóa, một mô hình cỡ 14 tỷ tham số có trọng số khoảng 30 GB ở cấu hình ban đầu vượt giới hạn GPU. Sau khi tải 8-bit, huấn luyện thành công trên GPU phổ thông; có thể tăng batch size và sequence length trở lại so với cấu hình bị bó hẹp. Quá trình chậm hơn khi huấn luyện LLaMA 8B, nhưng cho phép làm việc với mô hình lớn hơn. Các kết quả phụ thuộc mô hình, phiên bản thư viện và phần cứng.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Phi-2 có khoảng 2,7 tỷ tham số; mô hình cỡ 14 tỷ thuộc dòng Phi là bản khác. Vì vậy bài chỉ gọi đây là “một mô hình cỡ 14 tỷ tham số”, không gán tên Phi-2.

### 5.2. Huấn luyện 8-bit

Cấu hình `load_in_8bit = true` yêu cầu tải trọng số 8-bit. Theo tài liệu khóa học, cách này giảm khoảng 50% bộ nhớ trọng số so với 16-bit, trong khi vẫn giữ hiệu quả tốt trong thí nghiệm. Đây là mức giảm gần một nửa vì mỗi trọng số dùng một nửa số bit; tổng chi phí thực tế còn phụ thuộc các vùng bộ nhớ khác.

Ý tưởng thực dụng là tổng số tham số có thể quan trọng hơn độ chính xác biểu diễn của từng trọng số: một mô hình lớn hơn nhưng trọng số được nén có thể hữu ích hơn một mô hình nhỏ hơn trong một số tác vụ. Tuy nhiên lượng tử hóa có tổn hao, nên cần kiểm tra chất lượng trên chính nhiệm vụ của mình.

```yaml
load_in_8bit: true
```

### 5.3. 4-bit, double quantization và QLoRA

**QLoRA** là cách tinh chỉnh kết hợp lượng tử hóa với **LoRA**. Trọng số nền được nén ở 4-bit và đóng băng; adapter LoRA hạng thấp được huấn luyện ở độ chính xác cao hơn, thường 16-bit. “Chỉ huấn luyện adapter” nghĩa là gradient không cập nhật trọng số nền, giúp giảm đáng kể bộ nhớ cho tham số có thể huấn luyện.

**Double quantization** (lượng tử hóa kép) trong QLoRA không phải quy trình nén trọng số lần lượt 16→8→4 bit. Trọng số được lượng tử hóa trực tiếp sang 4-bit, thường theo định dạng NF4; các hằng số dùng để lượng tử hóa cũng được nén lần thứ hai để tiết kiệm thêm bộ nhớ.

```yaml
adapter: qlora
load_in_4bit: true
lora_r: 16
lora_alpha: 32
```

Các khóa cấu hình có thể khác theo phiên bản công cụ. Ví dụ trên minh họa lựa chọn 4-bit và adapter; `lora_r` và `lora_alpha` là giá trị ví dụ, không phải cấu hình tối ưu phổ quát.

### 5.4. Chọn mức tải theo ngân sách

```mermaid
flowchart TD
 A["Ước tính bộ nhớ trọng số"] --> B["Thử 16-bit nếu còn đủ chỗ"]
 A --> C["Chọn 8-bit khi cần giảm gần một nửa"]
 A --> D["Chọn 4-bit và QLoRA khi giới hạn chặt"]
 B --> E["Chừa bộ nhớ cho huấn luyện"]
 C --> E
 D --> E
```

Sơ đồ là quy tắc khởi đầu. Nếu ước tính trọng số đã chiếm gần hết GPU, cấu hình vẫn có thể thất bại khi tạo activation hoặc adapter. Có thể giảm batch size hay sequence length để giải phóng chỗ, nhưng điều đó ảnh hưởng thông lượng và lượng ngữ cảnh mỗi mẫu.

## 6. Giải thích chi tiết

Mỗi trọng số 16-bit cần gấp đôi dung lượng lưu trữ của trọng số 8-bit và gấp bốn lần trọng số 4-bit, xét riêng số bit. Tuy nhiên huấn luyện cần thêm bộ nhớ tạm cho tính toán. Bởi thế, con số 13,5 GB trọng số 4-bit của mô hình 27B không có nghĩa toàn bộ quy trình chỉ tốn 13,5 GB.

Theo thí nghiệm trong khóa, Gemma 27B có trọng số khoảng 60 GB ở cấu hình ban đầu; tải 8-bit vẫn hết bộ nhớ trên GPU 24 GB. Kết hợp `load_in_4bit = true` với QLoRA đã huấn luyện thành công trên GPU 24 GB và thời gian không quá dài. Theo phần tổng kết thí nghiệm, quy mô mô hình được thử mở rộng từ 1B lên 27B mà không nâng cấp phần cứng. Đây là kết quả của cấu hình cụ thể, không bảo đảm mọi tập dữ liệu hay thiết lập đều chạy được.

> [!WARNING] Chừa bộ nhớ
> Bảng chỉ tính trọng số. Activation, adapter, gradient, trạng thái tối ưu hóa và bộ đệm đều cần thêm chỗ; kiểm tra mức sử dụng thực tế trước khi tăng batch hoặc sequence length.

> [!TIP] Chọn cấu hình
> Tính trọng số trước, sau đó chừa khoảng trống cho phần huấn luyện. Nếu 8-bit vẫn vượt ngân sách, QLoRA 4-bit là ứng viên hợp lý để thử; nếu chất lượng giảm, hãy so sánh đầu ra với mô hình gốc.

Lượng tử hóa thường làm mất một ít độ chính xác so với giữ trọng số ở độ chính xác cao hơn. Mức ảnh hưởng không thể kết luận chỉ từ số bit; cần đánh giá bằng ví dụ đại diện và tiêu chí của tác vụ. 4-bit tiết kiệm hơn nhưng cũng khiến việc cân bằng bộ nhớ, tốc độ và chất lượng quan trọng hơn.

## 7. Ví dụ minh họa

Giả sử bạn có GPU 24 GB và muốn tinh chỉnh mô hình 27B. Làm lần lượt:

1. Ước tính 16-bit: 27 × 2 = 54 GB trọng số, vượt 24 GB.
2. Ước tính 8-bit: 27 × 1 = 27 GB, vẫn vượt ngân sách chỉ riêng trọng số. Điều này phù hợp với thí nghiệm Gemma 27B trong khóa, nơi 8-bit vẫn lỗi bộ nhớ.
3. Ước tính 4-bit: 27 × 0,5 = 13,5 GB. Trọng số có thể nằm trong 24 GB, còn lại phải dành cho activation và phần huấn luyện.
4. Chọn QLoRA: giữ trọng số nền 4-bit đóng băng, huấn luyện adapter hạng thấp. Sau đó chạy thử với batch và sequence length thận trọng, rồi đánh giá chất lượng.

Lý do chọn bước cuối không chỉ là dung lượng trọng số: QLoRA cũng giảm phần tham số được cập nhật. Thành công vẫn phụ thuộc vào cấu hình cụ thể.

## 8. Thực hành

**Đề bài:** GPU có 24 GB. Chọn độ chính xác tải trọng số cho mô hình 7B, 14B và 27B theo các lựa chọn có trong bảng: 7B ở 16-bit; 14B ở 8-bit; 27B ở 4-bit. Giải thích vì sao các lựa chọn này vừa nếu chỉ xét trọng số, và nêu phần bộ nhớ còn phải tính.

- [ ] Tính dung lượng 7B ở 16-bit.
- [ ] Tính dung lượng 14B ở 8-bit.
- [ ] Tính dung lượng 27B ở 4-bit.
- [ ] Ghi rõ giới hạn của phép tính trọng số.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

7B ở 16-bit cần khoảng 7 × 2 = 14 GB. 14B ở 8-bit cần khoảng 14 GB. 27B ở 4-bit cần khoảng 13,5 GB. Cả ba đều thấp hơn 24 GB nếu chỉ xét trọng số. Khi huấn luyện vẫn cần chỗ cho activation, adapter, gradient, trạng thái tối ưu hóa và bộ đệm; vì vậy phải thử cấu hình thực tế, không thể kết luận chỉ từ phép tính này.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bộ nhớ trọng số với tổng bộ nhớ huấn luyện** — bảng chỉ tính phần lưu trọng số, còn nhiều vùng bộ nhớ khác.
- **Nhầm double quantization với hai bước nén trọng số** — trọng số sang 4-bit; lượng tử hóa kép nén thêm các hằng số lượng tử hóa.
- **Nhầm QLoRA là huấn luyện mọi trọng số 4-bit** — trọng số nền đóng băng; adapter được huấn luyện ở độ chính xác cao hơn.
- **Nhầm giảm bit luôn giữ nguyên chất lượng** — lượng tử hóa có thể làm giảm độ chính xác, nên cần đánh giá tác vụ.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng lời vì sao 8-bit thường giảm khoảng một nửa bộ nhớ trọng số so với 16-bit.
2. Mô tả phần nào được đóng băng và phần nào được huấn luyện trong QLoRA.
3. Vì sao 27B ở 4-bit vẫn cần kiểm tra bộ nhớ ngoài trọng số?
4. Khi nào bạn sẽ thử 8-bit trước, và khi nào chuyển sang 4-bit?

## 11. Câu hỏi ôn tập

### Câu 1

Một mô hình có 14 tỷ tham số cần khoảng bao nhiêu bộ nhớ chỉ cho trọng số ở 8-bit?

A. 7 GB, vì mỗi tham số cần nửa byte.  
B. 14 GB, vì mỗi tham số cần khoảng một byte.  
C. 28 GB, vì mỗi tham số cần khoảng hai byte.  
D. 56 GB, vì mỗi tham số cần khoảng bốn byte.  

**Đáp án:** B. **Giải thích:** 14B ở 8-bit xấp xỉ 14 GB trọng số; A tương ứng gần với 4-bit, C với 16-bit, D cao hơn mức đang xét.

### Câu 2

Trong QLoRA, thành phần nào được cập nhật trong quá trình tinh chỉnh?

A. Toàn bộ trọng số nền 4-bit và mọi activation.  
B. Các trọng số nền, còn adapter chỉ dùng lúc suy luận.  
C. Adapter LoRA, trong khi trọng số nền được giữ đóng băng.  
D. Không thành phần nào; chỉ thay đổi tokenizer.  

**Đáp án:** C. **Giải thích:** Adapter LoRA được huấn luyện; trọng số nền lượng tử hóa bị đóng băng. Các lựa chọn khác mô tả sai vai trò của adapter hoặc trọng số.

### Câu 3

Với GPU 24 GB, mô hình 27B ở 8-bit cần khoảng 27 GB chỉ cho trọng số. Kết luận nào phù hợp nhất?

A. Chắc chắn chạy được vì 8-bit luôn dùng ít hơn 24 GB.  
B. Chạy được nếu adapter LoRA có hạng thấp.  
C. Chỉ cần tăng sequence length để giảm bộ nhớ.  
D. Riêng trọng số đã vượt 24 GB, nên cấu hình này không vừa.  

**Đáp án:** D. **Giải thích:** 27 GB lớn hơn 24 GB trước khi tính bộ nhớ huấn luyện. Adapter nhỏ không làm trọng số nền biến mất.

### Câu 4

Double quantization trong QLoRA là gì? (chọn nhiều)

A. Nén các hằng số lượng tử hóa để tiết kiệm thêm bộ nhớ.  
B. Nén trọng số lần lượt 16-bit sang 8-bit rồi mới sang 4-bit.  
C. Giữ trọng số nền ở 4-bit và huấn luyện adapter ở độ chính xác cao hơn.  
D. Thay tokenizer hai lần trước khi bắt đầu huấn luyện.  

**Đáp án:** A, C. **Giải thích:** Trọng số được lượng tử hóa trực tiếp sang 4-bit, còn các hằng số lượng tử hóa được nén lần hai; adapter được huấn luyện ở độ chính xác cao hơn. B là mô tả không chính xác về double quantization.

### Câu 5

Đúng hay sai: Nếu trọng số mô hình 27B ở 4-bit chiếm khoảng 13,5 GB, toàn bộ quá trình huấn luyện chắc chắn chỉ dùng 13,5 GB.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Còn activation, adapter, gradient, trạng thái tối ưu hóa và bộ đệm.

### Câu 6

Một nhóm muốn thử tinh chỉnh mô hình lớn trên GPU 24 GB. Hãy nêu cách ước tính bộ nhớ và lý do có thể chọn QLoRA 4-bit.

**Đáp án:** Trước hết ước tính dung lượng trọng số theo số tham số và số bit, rồi so với ngân sách GPU. Nếu tải 8-bit vẫn vượt giới hạn, QLoRA 4-bit có thể giảm bộ nhớ trọng số và chỉ huấn luyện adapter; nhóm vẫn phải chừa chỗ cho các thành phần huấn luyện khác.

## 12. Tóm tắt kiến thức

- 8-bit giảm khoảng một nửa bộ nhớ trọng số so với 16-bit theo tài liệu khóa học.
- QLoRA giữ trọng số nền 4-bit đóng băng và cập nhật adapter LoRA.
- Double quantization nén thêm các hằng số lượng tử hóa, không phải nén trọng số qua hai nấc bit.
- Bảng dung lượng chỉ là ước tính trọng số; huấn luyện cần thêm bộ nhớ.
- Lượng tử hóa có thể làm giảm một ít độ chính xác, nên cần đánh giá trên tác vụ thật.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên thư viện hoặc khái niệm nên tự tra cứu thêm: Transformers, PyTorch, LoRA, QLoRA, NF4, double quantization.

## 14. Bài học tiếp theo

Tiếp tục với [Huấn luyện theo nhiệm vụ và Flash Attention 2](./02-huan-luyen-theo-nhiem-vu-va-flash-attention-2.md) để tìm hiểu cách lựa chọn cấu hình huấn luyện theo tác vụ và tối ưu phép tính attention.
