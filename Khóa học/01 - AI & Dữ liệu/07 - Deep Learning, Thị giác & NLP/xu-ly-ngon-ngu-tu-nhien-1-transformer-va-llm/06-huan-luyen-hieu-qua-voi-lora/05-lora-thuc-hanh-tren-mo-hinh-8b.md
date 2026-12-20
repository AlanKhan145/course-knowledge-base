---
id: "nlp-1--36"
title: "LoRA thực hành: huấn luyện mô hình 8B trên GPU 24 GB"
description: "Thiết lập LoRA cho mô hình 8B, đọc các giới hạn bộ nhớ và vận dụng tích lũy gradient cùng checkpointing."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "lora", "huan-luyen-llm"]
objectives:
  - "Giải thích vai trò của các tham số cấu hình LoRA trong một lượt tinh chỉnh."
  - "So sánh micro-batch, batch hiệu quả và tác động của tích lũy gradient."
  - "Đọc bảng tham số LoRA theo rank và đối chiếu phép tính cho rank khác."
  - "Nhận biết checkpoint, adapter và giới hạn bộ nhớ khi huấn luyện."
prerequisites:
  - "Tích lũy gradient và gradient checkpointing"
assessment: true
---

# LoRA thực hành: huấn luyện mô hình 8B trên GPU 24 GB

> [!SUMMARY] Tóm tắt nhanh
> Bài này đi từ lỗi hết bộ nhớ khi tinh chỉnh LLaMA 8B đến cấu hình LoRA có thể huấn luyện trên GPU giới hạn. Bạn sẽ thấy cách phối hợp batch nhỏ, tích lũy gradient và checkpointing, đồng thời hiểu vì sao đầu ra thường chỉ chứa adapter.

## 1. Tổng quan

Một mô hình có 8 tỷ tham số vẫn có thể vượt bộ nhớ GPU ngay cả khi đầu vào ngắn và batch size bằng 1, vì huấn luyện cần thêm bộ nhớ cho gradient, trạng thái tối ưu hóa và các giá trị trung gian. Bài này biến các khái niệm ở [Tích lũy gradient và gradient checkpointing](./04-tich-luy-gradient-va-gradient-checkpointing.md) thành một quy trình thực hành với Axolotl. Trọng tâm là thay đổi từng yếu tố, quan sát bộ nhớ và loss, rồi chọn cấu hình phù hợp. Các con số thời gian và bộ nhớ phụ thuộc mô hình, phiên bản thư viện và phần cứng.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của các tham số cấu hình LoRA trong một lượt tinh chỉnh.
- [ ] So sánh micro-batch, batch hiệu quả và tác động của tích lũy gradient.
- [ ] Đọc bảng tham số LoRA theo rank và đối chiếu phép tính cho rank khác.
- [ ] Nhận biết checkpoint, adapter và giới hạn bộ nhớ khi huấn luyện.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Tích lũy gradient và gradient checkpointing](./04-tich-luy-gradient-va-gradient-checkpointing.md), giải thích cách gom gradient qua nhiều micro-batch và đánh đổi tính toán để giảm bộ nhớ kích hoạt. Cần nhớ rằng **micro-batch** là nhóm mẫu xử lý trong một lượt tiến/lùi; **batch hiệu quả** là tổng lượng mẫu tương đương sau khi cộng dồn gradient trước khi cập nhật trọng số.

## 4. Thử đoán trước

1. Vì sao batch size bằng 1 vẫn có thể gây lỗi hết bộ nhớ khi huấn luyện mô hình 8B?
2. Nếu micro-batch là 1 và tích lũy gradient qua 4 lượt, batch hiệu quả là bao nhiêu?
3. Khi lưu adapter LoRA, có nhất thiết phải lưu lại toàn bộ trọng số mô hình không?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ lỗi bộ nhớ

Trong thử nghiệm trước của khóa, LLaMA 8B không thể đưa vào bộ nhớ GPU 24 GB, kể cả với batch size bằng 1 và đầu vào ngắn. Đây là dấu hiệu cho thấy tinh chỉnh toàn bộ mô hình quá nặng với cấu hình đó. **LoRA** (Low-Rank Adaptation, thích nghi hạng thấp) giữ trọng số nền đóng băng và học các ma trận nhỏ bổ sung, nên số tham số cần huấn luyện giảm đáng kể.

### 5.2. Cấu hình adapter

Khi chuyển sang mô hình mới, cần đổi `output_dir` để tách kết quả khỏi lần chạy trước. Trong cấu hình Axolotl, bật adapter LoRA và khai báo `r` (rank, hạng), `alpha` (hệ số tỷ lệ), `dropout` (tỷ lệ bỏ ngẫu nhiên khi huấn luyện) cùng mục tiêu áp dụng. Chọn mọi lớp tuyến tính mở rộng phạm vi các phép chiếu được thích nghi.

```yaml
adapter: lora
lora_r: 8
lora_alpha: 16
lora_dropout: 0.05
lora_target_linear: true
micro_batch_size: 1
gradient_accumulation_steps: 4
gradient_checkpointing: true
sequence_len: 1024
output_dir: ./models/lora-out
```

> [!NOTE] Tên cấu hình
> Các khóa Axolotl có thể khác theo phiên bản. Yêu cầu “target_modules = all” thường được biểu diễn bằng `lora_target_linear: true`. Dropout `0.05` ở đây chỉ là giá trị minh họa, không phải số đo của thí nghiệm.

### 5.3. Tăng batch và tích lũy gradient

Thử batch bằng 4 với chuỗi dài 1024 token gây lỗi hết bộ nhớ ngay lập tức. Thay vào đó, đặt micro-batch bằng 1 và `gradient_accumulation_steps` bằng 4. Mỗi lượt chỉ cần chứa một mẫu, nhưng mô hình cộng dồn gradient bốn lượt rồi mới cập nhật.

| Cách xử lý | Micro-batch | Số lượt cộng dồn | Batch hiệu quả |
|---|---:|---:|---:|
| Cập nhật mỗi lượt | 1 | 1 | 1 |
| Tích lũy gradient | 1 | 4 | 4 |
| Batch lớn trực tiếp | 4 | 1 | 4 |

Theo thí nghiệm trong khóa, tích lũy gradient làm số bước huấn luyện giảm từ 352 xuống 88 và loss vẫn giảm. Phép kiểm tra là 352 / 88 = 4, đúng bằng hệ số batch hiệu quả tăng từ 1 lên 4. Loss giảm là dấu hiệu mô hình đang tối ưu mục tiêu huấn luyện, nhưng tự nó chưa chứng minh chất lượng đầu ra tốt.

### 5.4. Quy trình thử nghiệm

```mermaid
flowchart TD
A["Lỗi hết bộ nhớ"] --> B["Bật LoRA"]
B --> C["Tăng batch và độ dài chuỗi"]
C --> D["Lỗi hết bộ nhớ"]
D --> E["Tích lũy gradient"]
E --> F["Thêm checkpointing"]
```

### 5.5. Rank và số tham số

**Rank** điều khiển kích thước các ma trận hạng thấp trong adapter. Tăng rank làm adapter có thêm khả năng biểu diễn, đồng thời tăng số tham số có thể huấn luyện.

| Rank | Tham số huấn luyện | Tỷ lệ trên mô hình 8B |
|---:|---:|---:|
| 8 | khoảng 21 triệu | khoảng 0,26% |
| 16 | khoảng 42 triệu | khoảng 0,52% |
| 32 | khoảng 84 triệu | khoảng 1,05% |

Theo thí nghiệm trong khóa, đây là các con số xấp xỉ; kết quả phụ thuộc mô hình, phiên bản thư viện và phần cứng. Đối chiếu kiến trúc LLaMA 3 8B, với hidden 4096, chiều trung gian 14336, 32 lớp và 8 đầu khóa-giá trị (nên chiều k/v là 1024), LoRA trên 7 ma trận tuyến tính mỗi lớp cần `81.920 × r` tham số mỗi lớp. Qua 32 lớp là `2.621.440 × r`. Với r lần lượt 8, 16 và 32, ta nhận 20.971.520, 41.943.040 và 83.886.080 tham số, tương ứng khoảng 0,26%, 0,52% và 1,04–1,05% trên 8,03 tỷ tham số. Số đầu khóa-giá trị nêu ở đây là chi tiết kiến trúc LLaMA 3 8B.

### 5.6. Checkpointing và tệp đầu ra

**Gradient checkpointing** (lưu điểm kiểm tra gradient) giảm bộ nhớ cần giữ cho các giá trị trung gian bằng cách tính lại một phần trong lượt lan truyền ngược. Trong thí nghiệm, bật checkpointing giúp huấn luyện thành công với batch thực tế 4, nhưng thời gian huấn luyện chậm hơn 16%. Thư mục kết quả không có tệp `.bin` chứa trọng số đầy đủ; chỉ có tệp adapter chứa phần trọng số LoRA đã học.

## 6. Giải thích chi tiết

Mỗi lựa chọn xử lý một nút thắt khác nhau. LoRA giảm số tham số được cập nhật và lưu; tích lũy gradient giảm số mẫu phải nằm đồng thời trong bộ nhớ; checkpointing giảm lượng kích hoạt cần giữ bằng cách tính lại. Chúng có thể phối hợp, nhưng không làm cho mọi mô hình, độ dài chuỗi hay cấu hình chắc chắn vừa một GPU.

> [!TIP] Theo dõi từng lượt
> Quan sát bộ nhớ GPU và loss trong khi chạy. Nếu cấu hình vừa bộ nhớ nhưng loss không ổn định, cần kiểm tra dữ liệu và thiết lập huấn luyện; nếu hết bộ nhớ, giảm tải từng bước như micro-batch hoặc độ dài chuỗi.

> [!WARNING] Đừng suy luận quá mức
> Loss giảm đều trong thí nghiệm cho biết quá trình tối ưu đang tiến triển, không đủ để kết luận mô hình trả lời đúng. Cần kiểm tra đầu ra và so sánh với mô hình gốc ở bước tiếp theo.

Adapter là phần thay đổi bổ sung. Muốn dùng mô hình, hệ thống inference cần kết hợp adapter với mô hình nền, hoặc hợp nhất adapter vào trọng số nền. Việc hợp nhất, kiểm thử và xử lý lỗi sẽ được học ở [Hợp nhất adapter, kiểm thử và sửa lỗi huấn luyện LoRA](./06-hop-nhat-adapter-va-sua-loi-huan-luyen.md).

## 7. Ví dụ minh họa

Giả sử một nhóm muốn tinh chỉnh LLaMA 8B trên GPU 24 GB với chuỗi tối đa 1024 token.

1. Thử tinh chỉnh trực tiếp với batch 1 và đầu vào ngắn: theo thí nghiệm trong khóa, mô hình vẫn không vào bộ nhớ. Điều này cho thấy cần giảm phần trọng số huấn luyện.
2. Bật LoRA, đặt rank 8, alpha 16, dropout 0.05, áp dụng lên các lớp tuyến tính và đổi thư mục đầu ra. Rank 8 tương ứng khoảng 21 triệu tham số adapter, hay 0,26% theo bảng thí nghiệm.
3. Thử batch 4 và chuỗi 1024: hết bộ nhớ ngay. Giữ micro-batch 1, cộng dồn 4 lượt để đạt batch hiệu quả 4; số bước theo thí nghiệm giảm từ 352 xuống 88 trong khi loss vẫn giảm.
4. Bật checkpointing để chạy với cấu hình thực tế này. Huấn luyện thành công, đổi lại thời gian tăng 16% theo thí nghiệm trong khóa.
5. Xem thư mục đầu ra: chỉ có adapter. Đây là kết quả mong đợi vì LoRA chỉ lưu phần trọng số được điều chỉnh, không phải toàn bộ mô hình nền.

Các tỷ lệ và thời gian trên thuộc thí nghiệm của khóa; kết quả thực tế phụ thuộc mô hình, phiên bản thư viện và phần cứng.

## 8. Thực hành

Tính số tham số LoRA với rank 4 cho kiến trúc LLaMA 3 8B đã mô tả. Dùng công thức tổng cộng `2.621.440 × r` và tỷ lệ trên 8,03 tỷ tham số. Sau đó nêu một tình huống có lý do để tăng rank.

- [ ] Tính số tham số adapter với r = 4.
- [ ] Chia kết quả cho 8,03 tỷ và đổi sang phần trăm.
- [ ] Viết một lý do thực tế để cân nhắc rank cao hơn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với r = 4: `2.621.440 × 4 = 10.485.760` tham số. Tỷ lệ là `10.485.760 / 8,03 tỷ ≈ 0,00131`, tức khoảng 0,13%. Có thể cân nhắc tăng rank nếu adapter nhỏ chưa biểu diễn đủ các biến đổi cần cho tác vụ; cần cân bằng với bộ nhớ và thời gian huấn luyện.

</details>

## 9. Những lỗi thường gặp

- **Nhầm batch hiệu quả với số mẫu cùng lúc** — micro-batch 1 và tích lũy 4 cho batch hiệu quả 4, nhưng mỗi lượt vẫn chỉ xử lý một mẫu.
- **Nhầm loss giảm với đầu ra đã tốt** — loss phản ánh mục tiêu tối ưu; cần đánh giá đầu ra riêng.
- **Nhầm adapter với mô hình đầy đủ** — adapter chứa phần cập nhật LoRA; mô hình nền vẫn cần thiết để suy luận.
- **Nhầm rank cao luôn tốt hơn** — rank lớn tăng dung lượng biểu diễn và số tham số, nhưng không bảo đảm chất lượng tăng tương ứng.

## 10. Giải thích bằng lời của bạn

1. Vì sao tinh chỉnh mô hình 8B có thể hết bộ nhớ dù micro-batch bằng 1?
2. Tích lũy gradient tạo batch hiệu quả lớn hơn bằng cách nào?
3. Checkpointing tiết kiệm bộ nhớ ra sao và phải đánh đổi điều gì?
4. Vì sao thư mục LoRA có thể chỉ chứa adapter mà không có trọng số đầy đủ?

## 11. Câu hỏi ôn tập

### Câu 1

Trong thí nghiệm LLaMA 8B, điều gì xảy ra khi thử batch 4 với sequence length 1024?

A. Huấn luyện hoàn tất mà không cần adapter  
B. Hết bộ nhớ ngay lập tức  
C. Loss tăng nhưng tiến trình vẫn chạy  
D. Tệp trọng số đầy đủ được tạo trước khi huấn luyện  

**Đáp án:** B. **Giải thích:** Cấu hình này hết bộ nhớ ngay; các phương án khác không phải kết quả được ghi nhận.

### Câu 2

Micro-batch 1 với `gradient_accumulation_steps = 4` cho batch hiệu quả bằng bao nhiêu?

A. 1  
B. 2  
C. 8  
D. 4  

**Đáp án:** D. **Giải thích:** Batch hiệu quả bằng micro-batch nhân số lượt tích lũy, tức 1 × 4.

### Câu 3

Theo bảng thí nghiệm, rank 16 có xấp xỉ bao nhiêu tham số được huấn luyện?

A. 42 triệu  
B. 21 triệu  
C. 84 triệu  
D. 8 triệu  

**Đáp án:** A. **Giải thích:** Rank 16 tương ứng khoảng 42 triệu tham số, khoảng 0,52% trên 8B.

### Câu 4

Đặc điểm nào đúng về kết quả lưu LoRA trong thí nghiệm? (chọn nhiều)

A. Luôn lưu toàn bộ trọng số nền trong tệp adapter  
B. Adapter chứa các trọng số LoRA đã điều chỉnh  
C. Thư mục không có `.bin` trọng số đầy đủ  
D. Có thể bỏ mô hình nền khi suy luận với adapter chưa hợp nhất  

**Đáp án:** B, C. **Giải thích:** Adapter lưu phần LoRA và thư mục thí nghiệm không có trọng số đầy đủ; adapter chưa hợp nhất vẫn cần mô hình nền.

### Câu 5

Đúng hay sai: bật gradient checkpointing giúp giảm bộ nhớ cần giữ cho kích hoạt, nhưng có thể làm huấn luyện chậm hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Checkpointing tính lại một phần giá trị trung gian; thí nghiệm thành công nhưng chậm hơn 16%.

### Câu 6

Trong cấu hình Axolotl minh họa, mục nào biểu thị việc áp dụng LoRA lên các lớp tuyến tính?

A. `output_dir`  
B. `gradient_accumulation_steps`  
C. `lora_target_linear: true`  
D. `sequence_len`  

**Đáp án:** C. **Giải thích:** Khóa này thường thể hiện lựa chọn lớp tuyến tính; tên khóa có thể thay đổi theo phiên bản Axolotl.

### Câu 7

Nêu hai cách trong quy trình giúp xử lý giới hạn bộ nhớ, tác dụng của mỗi cách và một đánh đổi của checkpointing.

**Đáp án:** Tích lũy gradient cho phép dùng micro-batch nhỏ nhưng vẫn đạt batch hiệu quả lớn; LoRA giảm số tham số cần huấn luyện. Checkpointing giảm bộ nhớ kích hoạt bằng cách tính lại một phần, đổi lại thời gian chạy có thể tăng.

## 12. Tóm tắt kiến thức

- LoRA đóng băng trọng số nền và học adapter nhỏ; cấu hình gồm rank, alpha, dropout và các lớp mục tiêu.
- Batch 4 với chuỗi 1024 gây lỗi trong thí nghiệm; micro-batch 1 tích lũy 4 lượt đạt batch hiệu quả 4.
- Theo thí nghiệm trong khóa, số bước giảm 352 xuống 88 và loss vẫn giảm.
- Rank 8, 16, 32 lần lượt cần khoảng 21, 42, 84 triệu tham số; tỷ lệ xấp xỉ 0,26%, 0,52%, 1,05%.
- Checkpointing giúp huấn luyện thành công với batch thực tế 4 nhưng chậm hơn 16% trong thí nghiệm.
- Đầu ra chỉ có adapter; mô hình nền vẫn cần khi dùng adapter chưa hợp nhất.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Axolotl, LoRA, gradient accumulation, gradient checkpointing, LLaMA 3 8B.

## 14. Bài học tiếp theo

Học [Hợp nhất adapter, kiểm thử và sửa lỗi huấn luyện LoRA](./06-hop-nhat-adapter-va-sua-loi-huan-luyen.md) để kết hợp adapter với mô hình nền và kiểm tra chất lượng đầu ra.
