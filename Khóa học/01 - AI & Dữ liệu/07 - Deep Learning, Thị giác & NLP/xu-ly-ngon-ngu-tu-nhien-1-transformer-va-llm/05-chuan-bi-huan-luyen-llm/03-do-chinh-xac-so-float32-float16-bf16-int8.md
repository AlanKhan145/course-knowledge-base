---
id: "nlp-1--28"
title: "Độ chính xác số: float32, float16, bf16, int8 và int4"
description: "Giải thích cách chọn định dạng số để cân bằng bộ nhớ, độ ổn định và tốc độ khi chạy hoặc huấn luyện LLM."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "huan-luyen-mo-hinh"]
objectives:
  - "Giải thích cách số dấu phẩy động và số nguyên biểu diễn tham số bằng bit."
  - "So sánh float32, float16, bf16, int8 và int4 về bộ nhớ, dải giá trị và giới hạn."
  - "Ước lượng bộ nhớ trọng số và phân biệt với tổng bộ nhớ khi huấn luyện."
  - "Vận dụng yêu cầu bộ nhớ để chọn định dạng phù hợp với GPU."
prerequisites:
  - "Số lượng token thực tế và sự khác biệt giữa các tokenizer"
assessment: true
---

# Độ chính xác số: float32, float16, bf16, int8 và int4

> [!SUMMARY] Tóm tắt nhanh
> Kiểu số quyết định lượng bộ nhớ dành cho từng tham số và ảnh hưởng đến độ ổn định, tốc độ tính toán. Biết ước lượng trọng số giúp bạn đánh giá mô hình có thể chạy trên GPU hay không, đồng thời nhớ chừa chỗ cho phần còn lại.

## 1. Tổng quan

LLM lưu hàng tỷ tham số dưới dạng các con số nhị phân. Dùng nhiều bit thường giúp biểu diễn số chi tiết hơn nhưng chiếm nhiều bộ nhớ; dùng ít bit giúp chứa mô hình lớn hơn nhưng có thể làm thay đổi phép tính. Vì vậy, lựa chọn định dạng số tác động trực tiếp đến việc triển khai và huấn luyện. Sau khi xem độ dài chuỗi và lượng token trong hai bài trước, bài này nối tiếp bằng một yếu tố khác quyết định yêu cầu phần cứng: độ chính xác số.

## 2. Mục tiêu học tập

- [ ] Giải thích cách số dấu phẩy động và số nguyên biểu diễn tham số bằng bit.
- [ ] So sánh float32, float16, bf16, int8 và int4 về bộ nhớ, dải giá trị và giới hạn.
- [ ] Ước lượng bộ nhớ trọng số và phân biệt với tổng bộ nhớ khi huấn luyện.
- [ ] Vận dụng yêu cầu bộ nhớ để chọn định dạng phù hợp với GPU.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Số lượng token thực tế và sự khác biệt giữa các tokenizer](./02-so-luong-token-va-su-khac-biet-giua-tokenizer.md). Hãy nhớ rằng độ dài chuỗi ảnh hưởng đến lượng dữ liệu trung gian phải xử lý. Một **tham số** (parameter) là một giá trị được mô hình học; số tham số thường được viết gọn như 8B, tức tám tỷ tham số. Một byte gồm 8 bit.

## 4. Thử đoán trước

1. Nếu mỗi trọng số từ 2 byte giảm xuống 1 byte, bộ nhớ dành riêng cho trọng số thay đổi thế nào?
2. Một mô hình vừa với dung lượng VRAM có chắc huấn luyện được trên GPU đó không?
3. Dùng định dạng ít bit hơn có luôn làm mô hình chạy nhanh hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Bit và số dấu phẩy động

Trong máy tính, số được mã hóa bằng bit. **Độ chính xác số** (numerical precision) mô tả cách định dạng biểu diễn giá trị và mức chi tiết có thể giữ lại. **Float32** dùng 32 bit, tương đương 4 byte cho mỗi số. Định dạng này biểu diễn được các giá trị rất nhỏ và rất lớn với độ chính xác cao, nhưng tốn bộ nhớ và thường chậm hơn định dạng thấp hơn khi mô hình lớn.

**Float16** (half precision, độ chính xác nửa) dùng 16 bit, tức 2 byte. Nó giảm một nửa dung lượng trọng số so với float32 và có thể tăng tốc tới gấp đôi nếu phần cứng hỗ trợ phù hợp. Độ chính xác giảm thường ít ảnh hưởng đến chất lượng mô hình trong nhiều trường hợp, nhưng phạm vi biểu diễn hẹp hơn khiến huấn luyện có thể kém ổn định.

**BF16** (Brain Float 16) cũng dùng 16 bit. Đây là định dạng được thiết kế phù hợp cho học máy: dải giá trị rộng giúp huấn luyện ổn định hơn float16. Đổi lại, nó biểu diễn phần lẻ kém chi tiết hơn. BF16 không phải định dạng phổ biến cho các ứng dụng phi AI truyền thống.

Bổ sung: float32 chia bit thành 1 bit dấu, 8 bit mũ và 23 bit phần định trị; float16 gồm 1 bit dấu, 5 bit mũ và 10 bit phần định trị; bf16 gồm 1 bit dấu, 8 bit mũ và 7 bit phần định trị. Vì bf16 có số bit mũ như float32 nên dải giá trị gần với float32, nhưng phần định trị ngắn hơn nên độ chính xác ở phần lẻ thấp hơn.

### 5.2. Lượng tử hóa xuống số nguyên

**Lượng tử hóa** (quantization) ánh xạ trọng số sang biểu diễn ít bit hơn, thường là số nguyên. **Int8** dùng 8 bit, tương đương 1 byte cho mỗi trọng số khi tính ước lượng lý tưởng. **Int4** dùng 4 bit, tương đương nửa byte. Việc chuyển đổi thường cần hệ số tỉ lệ và cách giải mã để xấp xỉ giá trị ban đầu; do đó, các con số dưới đây là ước lượng bộ nhớ trọng số, chưa bao gồm mọi chi phí phụ.

### 5.3. Bảng bộ nhớ trọng số

Ước lượng dưới đây tính theo số tham số nhân số byte mỗi tham số. Dùng quy ước đơn giản 1 tỷ tham số × 1 byte ≈ 1 GB; bộ nhớ thực tế có thể nhỉnh hơn do cách lưu trữ, hệ số lượng tử hóa và phần mềm.

| Số tham số | Float32 | Float16 hoặc BF16 | Int8 | Int4 |
|---|---:|---:|---:|---:|
| 1B | 4 GB | 2 GB | 1 GB | 0,5 GB |
| 7B | 28 GB | 14 GB | 7 GB | 3,5 GB |
| 8B | 32 GB | 16 GB | 8 GB | 4 GB |
| 70B | 280 GB | 140 GB | 70 GB | 35 GB |

Theo tài liệu khóa học, mô hình 8B ở float16 cần khoảng 16 GB cho trọng số; 70B ở int8 khoảng 70 GB; 8B ở int4 khoảng 4 GB. Quy tắc nhẩm cho float16 là số tham số tính bằng tỷ nhân 2 để ra GB: 1B cần 2 GB, 70B cần 140 GB. Đây là số ước lượng; kết quả thực tế phụ thuộc mô hình, phiên bản thư viện và phần cứng.

### 5.4. Ba yếu tố cần cân bằng

```mermaid
flowchart LR
A["Định dạng ít bit hơn"] --> B["Giảm bộ nhớ trọng số"]
B --> C["Chứa mô hình lớn hơn"]
A --> D["Giảm độ chính xác biểu diễn"]
D --> E["Có thể ảnh hưởng ổn định"]
```

## 6. Giải thích chi tiết

Bảng chỉ tính **trọng số**, không phải tổng bộ nhớ của một tác vụ. Khi đưa văn bản vào mô hình, **input tokens** (token đầu vào) và độ dài chuỗi tạo ra dữ liệu trung gian. **Batch size** (kích thước lô) là số mẫu xử lý cùng lúc. Huấn luyện còn cần bộ nhớ cho **gradient** (đạo hàm dùng để cập nhật tham số) và **activation** (giá trị trung gian giữa các lớp). Vì thế, mô hình vừa khít VRAM theo phép nhân đơn giản chưa chắc chạy được, đặc biệt khi huấn luyện.

> [!WARNING] Chừa bộ nhớ
> Đừng xem con số trọng số là yêu cầu VRAM cuối cùng. Cần dành thêm dung lượng cho đầu vào, batch, gradient và activation; mức cần thêm tùy cấu hình.

Theo tài liệu khóa học, RTX 4090 có 24 GB VRAM và có thể chạy mô hình 8B với chuỗi nhỏ. Ở float16, trọng số 8B chiếm khoảng 16 GB, nên phép trừ đơn giản còn 8 GB cho phần khác. Khoảng dư đó không đảm bảo đủ cho mọi chuỗi, batch hay thiết lập. GPU này không đủ cho huấn luyện mô hình lớn nếu còn phải chứa gradient và batch.

A100 và H100 được nêu với mức 40/80 GB. Chúng có thể chạy và huấn luyện mô hình 7B–13B theo mô tả của tài liệu khóa học, nhưng không chứa nổi trọng số 70B ở float16 vốn cần khoảng 140 GB trên một GPU. Nếu đổi 70B sang int4, trọng số ước lượng khoảng 35 GB, nên có thể nằm trong 80 GB; vẫn phải tính phần bộ nhớ còn lại và điều kiện hỗ trợ.

> [!TIP] Ước lượng nhanh
> Tính riêng trọng số trước: số tỷ tham số × số byte mỗi tham số. Sau đó đối chiếu dung lượng GPU và dành chỗ cho phần còn lại. Với float16 hoặc bf16, mỗi tỷ tham số xấp xỉ 2 GB.

Không thể kết luận ít bit luôn nhanh hơn. GPU thường được tối ưu cho phép tính 32-bit và 16-bit. Với 8-bit hoặc 4-bit, hệ thống có thể phải chuyển đổi định dạng, giải lượng tử hóa hoặc thực hiện thao tác bổ sung. Những bước đó tốn thời gian và chi phí tính toán, nên tốc độ thực tế phụ thuộc phần cứng, phần mềm và cách chạy.

Giảm độ chính xác có thể làm sai lệch trọng số hoặc gây mất ổn định. Tuy vậy, các mô hình lớn thường chịu được mức giảm nhất định, nên người dùng có thể chấp nhận một ít suy giảm để tiết kiệm đáng kể bộ nhớ và chi phí. Cần chọn theo mục tiêu: chạy suy luận, huấn luyện, giới hạn VRAM và khả năng hỗ trợ định dạng.

> [!NOTE] Khác biệt định dạng
> Float16 và bf16 cùng chiếm 2 byte nhưng không giống nhau: float16 dành nhiều bit hơn cho phần định trị, còn bf16 dành nhiều bit cho số mũ. Vì vậy bf16 có dải giá trị rộng hơn và thường ổn định hơn khi huấn luyện; float16 có thể biểu diễn phần lẻ chi tiết hơn trong phạm vi của nó.

## 7. Ví dụ minh họa

Giả sử bạn muốn chạy mô hình 8B trên RTX 4090 24 GB. Tính tay lần lượt:

1. Float16 hoặc bf16 cần 8 × 2 = 16 GB cho trọng số. Còn khoảng 24 − 16 = 8 GB cho dữ liệu và phần vận hành khác; chạy với chuỗi nhỏ có thể khả thi, nhưng cần theo dõi VRAM.
2. Int8 cần 8 × 1 = 8 GB cho trọng số. Còn khoảng 16 GB trước khi tính chi phí phụ, nên có nhiều dư địa hơn.
3. Int4 cần 8 × 0,5 = 4 GB cho trọng số. Mức này tiết kiệm hơn nữa, song phép tính không tự đảm bảo tốc độ hoặc chất lượng giống hệt định dạng ban đầu.
4. Float32 cần 8 × 4 = 32 GB, vượt 24 GB chỉ tính riêng trọng số.

Kết luận: bắt đầu bằng việc xác định tác vụ và định dạng được phần cứng hỗ trợ, sau đó chừa bộ nhớ cho chuỗi và các phần khác. Con số phép tính là ước lượng, không phải cam kết rằng mô hình chắc chắn chạy được.

## 8. Thực hành

Một mô hình có 13B tham số. Tính bộ nhớ trọng số ở float32, float16 hoặc bf16, int8 và int4. Sau đó quyết định lựa chọn nào phù hợp với GPU 24 GB, có tính đến việc phải để dư bộ nhớ cho phần khác.

- [ ] Tính lần lượt số byte mỗi tham số theo từng định dạng.
- [ ] Nhân với 13 tỷ và đổi sang GB theo quy ước của bài.
- [ ] So sánh từng kết quả với 24 GB.
- [ ] Nêu lựa chọn có phần dư cho đầu vào và dữ liệu trung gian.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tính tay: float32 dùng 4 byte nên 13 × 4 = 52 GB; float16 hoặc bf16 dùng 2 byte nên 13 × 2 = 26 GB; int8 dùng 1 byte nên 13 GB; int4 dùng nửa byte nên 6,5 GB. Float32 và float16/bf16 vượt 24 GB chỉ với trọng số. Int8 và int4 có thể phù hợp hơn nếu chừa phần còn lại; int4 để dư nhiều hơn, nhưng tốc độ và mức độ bảo toàn chất lượng còn tùy hỗ trợ và cấu hình.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bộ nhớ trọng số với tổng bộ nhớ** — phép tính tham số × byte chỉ tính trọng số; huấn luyện còn cần gradient, activation, batch và dữ liệu đầu vào.
- **Nhầm float16 với bf16** — cùng 16 bit nhưng phân bổ bit khác nhau; bf16 có dải giá trị rộng hơn, float16 có phần định trị dài hơn.
- **Nhầm ít bit với nhanh hơn** — định dạng 8-bit/4-bit có thể cần chuyển đổi, nên tốc độ phải đo trên cấu hình thực tế.
- **Nhầm ước lượng vừa VRAM với chắc chắn chạy được** — còn phụ thuộc độ dài chuỗi, batch, cách lượng tử hóa và chi phí phụ.

## 10. Giải thích bằng lời của bạn

1. Vì sao mỗi tham số float32 cần bộ nhớ gấp đôi float16?
2. BF16 phân bổ bit khác float16 ra sao, và khác biệt đó hữu ích thế nào khi huấn luyện?
3. Vì sao cần tính bộ nhớ ngoài trọng số khi huấn luyện LLM?
4. Hãy giải thích vì sao int4 tiết kiệm bộ nhớ nhưng không bảo đảm chạy nhanh hơn.

## 11. Câu hỏi ôn tập

### Câu 1

Một tham số float32 chiếm bao nhiêu bộ nhớ theo cách tính trong bài?

A. 4 byte, vì định dạng dùng 32 bit  
B. 2 byte, vì mọi định dạng dấu phẩy động đều dùng hai byte  
C. 1 byte, vì một byte đủ chứa một tham số  
D. Nửa byte, vì mỗi bit tương ứng một byte  

**Đáp án:** A. **Giải thích:** 32 bit chia 8 bit mỗi byte bằng 4 byte; các lựa chọn khác nhầm số bit hoặc định dạng.

### Câu 2

Mô hình 70B ở float16 cần khoảng bao nhiêu GB cho trọng số?

A. 70 GB, vì mỗi tham số chiếm một byte  
B. 140 GB, vì mỗi tỷ tham số cần khoảng 2 GB ở float16  
C. 280 GB, vì float16 dùng bốn byte cho mỗi tham số  
D. 35 GB, vì float16 dùng nửa byte cho mỗi tham số  

**Đáp án:** B. **Giải thích:** Tính tay 70 × 2 = 140 GB; A ứng với int8, C với float32 và D với int4.

### Câu 3

Đặc điểm nào phân biệt bf16 với float16 trong huấn luyện?

A. BF16 dùng 32 bit nên cần gấp đôi bộ nhớ  
B. BF16 là định dạng số nguyên nên không có số mũ  
C. BF16 có dải giá trị rộng hơn, thường ổn định hơn; phần lẻ kém chi tiết hơn  
D. BF16 luôn nhanh hơn trên mọi GPU và mọi tác vụ  

**Đáp án:** C. **Giải thích:** BF16 có 8 bit mũ và 7 bit phần định trị; nó không dùng 32 bit và tốc độ vẫn tùy phần cứng.

### Câu 4

Giả sử nhóm nghiên cứu cần chứa trọng số 70B trên một GPU 80 GB. Nhận định nào phù hợp nhất?

A. Float16 chắc chắn vừa vì 80 GB lớn hơn 70B tham số  
B. Int8 vừa chắc chắn và không cần bộ nhớ nào khác  
C. Float32 vừa vì độ chính xác cao giúp giảm bộ nhớ  
D. Int4 cần khoảng 35 GB cho trọng số, nhưng vẫn phải chừa chỗ cho chi phí khác  

**Đáp án:** D. **Giải thích:** 70 × 0,5 = 35 GB ở int4; float16 cần 140 GB, float32 cần 280 GB. Int8 ước lượng 70 GB nên không thể coi là đủ cho mọi phần khác.

### Câu 5

Những phát biểu nào đúng về bộ nhớ và tốc độ khi giảm số bit? (chọn nhiều)

A. Int8 ước lượng khoảng 1 GB cho mỗi tỷ tham số  
B. Int4 ước lượng khoảng 0,5 GB cho mỗi tỷ tham số  
C. Ít bit hơn luôn khiến tốc độ tăng trên mọi GPU  
D. GPU thường được tối ưu cho 32-bit và 16-bit; định dạng thấp hơn có thể cần chuyển đổi  

**Đáp án:** A, B, D. **Giải thích:** Các mức bộ nhớ lần lượt là 1 và 0,5 GB theo quy ước. Giảm bit không bảo đảm tăng tốc vì có thể phát sinh chuyển đổi và chi phí phụ.

### Câu 6

Đúng hay sai: Nếu trọng số mô hình chiếm ít hơn VRAM, chắc chắn có thể huấn luyện mô hình đó trên GPU.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Huấn luyện còn cần bộ nhớ cho gradient, activation, batch và đầu vào; trọng số vừa VRAM chưa đủ để kết luận.

### Câu 7

Vì sao người huấn luyện LLM cần phân biệt bộ nhớ trọng số với tổng bộ nhớ? Hãy nêu ít nhất hai phần khác cần bộ nhớ.

**Đáp án:** Bộ nhớ trọng số chỉ tính các tham số đã lưu. Huấn luyện còn cần gradient và activation; ngoài ra còn có đầu vào, độ dài chuỗi và batch size.

## 12. Tóm tắt kiến thức

- Float32 dùng 4 byte mỗi tham số; float16 và bf16 dùng 2 byte; int8 xấp xỉ 1 byte; int4 xấp xỉ nửa byte.
- BF16 có dải giá trị rộng gần float32 và thường ổn định hơn float16 khi huấn luyện, đổi lại phần lẻ kém chi tiết.
- Ước lượng bộ nhớ trọng số bằng số tham số nhân số byte; với float16/bf16, số tỷ tham số nhân 2 ra GB.
- Tổng bộ nhớ còn phụ thuộc chuỗi, batch, gradient, activation và các chi phí của cách triển khai.
- Ít bit giúp giảm dung lượng nhưng không đảm bảo tốc độ cao hơn hay không suy giảm chất lượng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên khái niệm nên tự tra cứu thêm: IEEE 754, floating-point, bfloat16, quantization, gradient, activation.

## 14. Bài học tiếp theo

Tiếp tục với [Chọn GPU và nền tảng: Colab, RunPod, Vast.ai, Lambda và đám mây lớn](./04-chon-gpu-va-nen-tang-dam-may.md) để kết nối ước lượng bộ nhớ với lựa chọn phần cứng và nền tảng huấn luyện.
