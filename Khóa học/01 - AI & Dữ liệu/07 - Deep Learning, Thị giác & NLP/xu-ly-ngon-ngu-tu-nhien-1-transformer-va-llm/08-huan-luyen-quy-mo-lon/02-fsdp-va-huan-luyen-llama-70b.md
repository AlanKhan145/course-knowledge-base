---
id: "nlp-1--43"
title: "FSDP và huấn luyện LLaMA 70B trên GPU phổ thông"
description: "Giải thích cách FSDP phân mảnh trạng thái huấn luyện và đánh giá những đánh đổi khi chạy LLaMA 70B trên GPU 24 GB."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "fsdp", "huan-luyen-llm"]
objectives:
  - "Giải thích cách FSDP phân mảnh tham số, gradient và trạng thái optimizer."
  - "So sánh các chiến lược phân mảnh và liên hệ chúng với DeepSpeed ZeRO."
  - "Ước lượng phần bộ nhớ dành cho trọng số 4-bit khi chia mô hình cho nhiều GPU."
  - "Nêu các giới hạn và biện pháp hỗ trợ khi huấn luyện mô hình lớn."
prerequisites:
  - "Mở rộng quy mô huấn luyện và DeepSpeed ZeRO"
assessment: true
---

# FSDP và huấn luyện LLaMA 70B trên GPU phổ thông
> [!SUMMARY] Tóm tắt nhanh
> FSDP chia các trạng thái của mô hình giữa nhiều GPU để giảm bộ nhớ mỗi GPU phải giữ. Bài học phân biệt các chiến lược shard, rồi dùng trường hợp LLaMA 70B để thấy vì sao quantization và CPU offload hữu ích nhưng không xóa bỏ mọi giới hạn.

## 1. Tổng quan
Khi mô hình lớn hơn bộ nhớ của một GPU, nhân bản toàn bộ mô hình trên mỗi GPU sẽ không giải quyết được nút thắt bộ nhớ. **Fully Sharded Data Parallel (FSDP, song song dữ liệu phân mảnh hoàn toàn)** là cách của Meta, được phát triển trong PyTorch, để chia trạng thái huấn luyện giữa các GPU. Bài này nối tiếp bài [Mở rộng quy mô huấn luyện và DeepSpeed ZeRO](./01-mo-rong-quy-mo-huan-luyen-va-deepspeed-zero.md), tập trung vào các kiểu phân mảnh và tình huống huấn luyện LLaMA 70B. Mục tiêu là hiểu phép tính bộ nhớ và đánh đổi về giao tiếp, không phải xem một cấu hình là bảo đảm chạy được trên mọi máy.

## 2. Mục tiêu học tập
- [ ] Giải thích cách FSDP phân mảnh tham số, gradient và trạng thái optimizer.
- [ ] So sánh các chiến lược phân mảnh và liên hệ chúng với DeepSpeed ZeRO.
- [ ] Ước lượng phần bộ nhớ dành cho trọng số 4-bit khi chia mô hình cho nhiều GPU.
- [ ] Nêu các giới hạn và biện pháp hỗ trợ khi huấn luyện mô hình lớn.

## 3. Kiến thức cần chuẩn bị
Nên đọc [Mở rộng quy mô huấn luyện và DeepSpeed ZeRO](./01-mo-rong-quy-mo-huan-luyen-va-deepspeed-zero.md). Hai ý cần nhớ: huấn luyện cần chỗ cho tham số, gradient và trạng thái optimizer; và song song dữ liệu thường đồng bộ gradient giữa các GPU. FSDP thay đổi cách lưu trữ các trạng thái đó để giảm phần lặp lại.

## 4. Thử đoán trước
1. Nếu mỗi GPU giữ bản sao đầy đủ của tham số, điều gì xảy ra khi bản thân trọng số đã lớn hơn VRAM?
2. Chiến lược nào thường tiết kiệm bộ nhớ nhất, và đổi lại có thể phát sinh chi phí gì?
3. Nếu chia đều trọng số 4-bit của một mô hình cho hai GPU, phép tính đó đã bao gồm activation chưa?

## 5. Kiến thức cốt lõi

### 5.1. FSDP chia những gì?
FSDP chia các trạng thái huấn luyện thành mảnh trên các GPU. Mỗi GPU chỉ lưu một phần trạng thái thay vì giữ một bản đầy đủ. Khi một lớp cần tính toán, các mảnh tham số cần thiết được tập hợp để sử dụng; sau đó chúng có thể được giải phóng hoặc phân phối lại tùy cấu hình. Cách làm này giảm bộ nhớ thường trú trên từng GPU, nhưng tạo thêm trao đổi dữ liệu giữa các GPU.

### 5.2. Các chiến lược phân mảnh

| Chiến lược | Tương tự ZeRO | Trạng thái được chia | Đặc điểm |
|---|---|---|---|
| Không phân mảnh | — | Không chia | Mỗi GPU giữ toàn bộ mô hình và trạng thái liên quan; ít trao đổi nhất. |
| Phân mảnh gradient | ZeRO-2 | Gradient và trạng thái optimizer | Tham số vẫn được nhân bản; tiết kiệm hơn cách không phân mảnh. |
| Phân mảnh kết hợp | Không tương ứng một-một | Phân mảnh trong mỗi nút, nhân bản giữa các nút | Cân bằng giao tiếp trong nút và giữa các nút. |
| Phân mảnh đầy đủ | ZeRO-3 | Tham số, gradient và trạng thái optimizer | Tiết kiệm bộ nhớ nhất, cần tập hợp tham số khi tính toán. |

**Hybrid sharding** (phân mảnh kết hợp) thường chia trạng thái trong từng nút máy và nhân bản giữa các nút. Điều này có thể giảm giao tiếp liên nút so với việc phân mảnh xuyên mọi GPU, nhưng yêu cầu bố trí phần cứng phù hợp.

```mermaid
flowchart LR
A["Không phân mảnh"] --> B["Mỗi GPU giữ toàn bộ"]
C["Phân mảnh gradient"] --> D["Chia gradient và optimizer"]
E["Phân mảnh kết hợp"] --> F["Chia trong nút, nhân bản giữa nút"]
G["Phân mảnh đầy đủ"] --> H["Chia tham số, gradient, optimizer"]
```

### 5.3. FSDP và DeepSpeed ZeRO
**DeepSpeed ZeRO** là họ kỹ thuật tối ưu bộ nhớ huấn luyện, với các giai đoạn chia dần trạng thái. FSDP là cơ chế phân tán trong PyTorch. Có tương đồng về ý tưởng phân mảnh, nhưng chúng không phải cùng một thư viện hay cấu hình có thể thay thế trực tiếp trong mọi trường hợp.

| Góc nhìn | DeepSpeed ZeRO | FSDP |
|---|---|---|
| Nguồn gốc | Hệ sinh thái DeepSpeed | Được phát triển trong PyTorch, từ Meta |
| Cách liên hệ | ZeRO-2 chia gradient và optimizer; ZeRO-3 chia cả tham số | Có cấu hình phân mảnh từng phần hoặc đầy đủ, gần tương ứng các mức đó |
| Đặc điểm | Tổ chức các giai đoạn tối ưu trạng thái | Tích hợp cơ chế phân tán và tập hợp tham số trong PyTorch |

### 5.4. Tốc độ và bộ nhớ
Không phân mảnh thường nhanh nhất vì ít phải tập hợp tham số. Phân mảnh đầy đủ thường tiết kiệm bộ nhớ nhất, nhưng có thêm giao tiếp. Phân mảnh kết hợp linh hoạt ở cách chia trong và giữa các nút. Không có chiến lược tốt nhất cho mọi hệ thống: tốc độ thực tế còn phụ thuộc kết nối GPU, cách bọc lớp và cấu hình huấn luyện.

## 6. Giải thích chi tiết
Hãy tách bộ nhớ mô hình thành nhiều phần. Trọng số là dữ liệu biểu diễn tham số. Trong lúc huấn luyện, còn có gradient, trạng thái optimizer, activation lưu để lan truyền ngược, bộ đệm và dữ liệu tạm. Vì vậy, một phép tính chỉ dựa vào kích thước trọng số là ước lượng tối thiểu chứ không phải dự báo đầy đủ VRAM.

**Quantization** (lượng tử hóa) biểu diễn trọng số bằng ít bit hơn. Với quy ước tính đơn giản 4-bit tương đương nửa byte mỗi tham số, mô hình 70 tỷ tham số có khoảng 35 GB trọng số: 70 × 0,5 GB. Khi chia đều trên hai GPU bằng phân mảnh đầy đủ, phần trọng số lý tưởng là 17,5 GB mỗi GPU. Từ 24 GB còn 6,5 GB, nhưng phần còn lại phải gánh activation, adapter, optimizer và bộ đệm. Đây là khoảng trống chặt; chi phí phụ trợ của lượng tử hóa cũng có thể làm con số thực tế khác phép tính lý tưởng.

> [!NOTE] Hiệu chỉnh
> Ở 16-bit, phép tính 70 × 2 cho khoảng 140 GB trọng số. Con số “trên 150 GB” được nêu trong tài liệu khóa học là ước lượng làm tròn; điều cốt yếu là lớn hơn nhiều so với 24 GB của một GPU L4. Dung lượng thực tế còn tùy cách lưu và cấu hình.

**CPU offload** (chuyển tải sang CPU) đưa một phần tham số hoặc trạng thái sang RAM hệ thống. Cách này giảm áp lực VRAM nhưng cần chuyển dữ liệu giữa CPU và GPU, nên thường đổi tốc độ lấy bộ nhớ GPU. Nó không tạo thêm dung lượng RAM nếu máy chủ cũng thiếu RAM.

> [!WARNING] Giới hạn bộ nhớ
> Chia 35 GB trọng số thành 17,5 GB mỗi GPU không chứng minh rằng toàn bộ quá trình huấn luyện sẽ vừa VRAM. Activation tăng theo cách chạy; gradient, adapter, bộ đệm và dữ liệu tạm cũng chiếm chỗ. Gradient checkpointing có thể giảm activation lưu lại bằng cách tính lại một phần trong lan truyền ngược, đổi thêm thời gian tính toán.

Theo thí nghiệm trong khóa, cấu hình FSDP kết hợp QLoRA đã huấn luyện LLaMA 70B trên hai GPU L4 24 GB, bật phân mảnh đầy đủ, dùng định dạng 4-bit, CPU offload và đổi optimizer từ Adam 8-bit sang optimizer gốc của Torch. Thời gian tăng nhưng xử lý được. Đây là kết quả của cấu hình thí nghiệm; khả năng chạy và thời gian phụ thuộc mô hình, phiên bản thư viện và phần cứng. **QLoRA** kết hợp trọng số lượng tử hóa với tinh chỉnh adapter LoRA; nó giảm gánh nặng so với cập nhật toàn bộ trọng số, nhưng không làm mọi thành phần bộ nhớ biến mất.

Một cấu hình minh họa có thể mang dạng sau; tên khóa và cách viết phụ thuộc phiên bản công cụ, cần đối chiếu cấu hình thực tế đang dùng:

```yaml
adapter: qlora
load_in_4bit: true
fsdp: [full_shard, auto_wrap]
fsdp_config:
  fsdp_offload_params: true
optimizer: adamw_torch
```

## 7. Ví dụ minh họa
Giả sử một nhóm muốn ước lượng riêng dung lượng trọng số 4-bit của LLaMA 70B khi chia đều trên nhiều GPU.

1. Tính tổng trọng số: mỗi tham số 4-bit chiếm nửa byte theo phép tính lý tưởng; 70 tỷ × 0,5 byte xấp xỉ 35 GB.
2. Với hai GPU: 35 ÷ 2 = 17,5 GB trọng số mỗi GPU.
3. Với bốn GPU: 35 ÷ 4 = 8,75 GB mỗi GPU.
4. Với tám GPU: 35 ÷ 8 = 4,375 GB mỗi GPU.

Các con số này chỉ dành cho trọng số. Chúng chưa tính activation, adapter, trạng thái optimizer, bộ đệm hay chi phí vận hành FSDP. Do đó, nếu một cấu hình không chạy được, cần xem tổng bộ nhớ và giao tiếp thay vì chỉ tăng số GPU theo phép chia đơn giản.

## 8. Thực hành
Tự tính phần trọng số 4-bit mỗi GPU cho mô hình 70B khi dùng 2, 4 và 8 GPU. Sau đó nêu hai lý do khiến dung lượng cần thiết thực tế cao hơn kết quả này.

- [ ] Tính tổng trọng số theo quy ước 0,5 byte mỗi tham số.
- [ ] Chia tổng đó lần lượt cho 2, 4 và 8.
- [ ] Ghi rõ đây chỉ là phần trọng số.
- [ ] Kể tên hai thành phần bộ nhớ khác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tổng trọng số ước lượng là 70 × 0,5 = 35 GB. Chia cho 2 GPU được 17,5 GB mỗi GPU; chia cho 4 được 8,75 GB; chia cho 8 được 4,375 GB. Đây chỉ là trọng số. Activation và trạng thái optimizer là hai phần khác; adapter và bộ đệm cũng có thể dùng bộ nhớ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm phân mảnh với nén mô hình** — phân mảnh chia trạng thái giữa GPU; quantization giảm số bit dùng để biểu diễn trọng số.
- **Nhầm dung lượng trọng số với tổng VRAM** — huấn luyện còn cần activation, gradient, optimizer và bộ đệm.
- **Nhầm FSDP với ZeRO** — hai cách tiếp cận có ý tưởng phân mảnh tương đồng nhưng thuộc hệ sinh thái khác nhau.
- **Nhầm tiết kiệm bộ nhớ với tăng tốc** — phân mảnh đầy đủ giảm phần lưu trên mỗi GPU nhưng có thể chậm hơn do giao tiếp.

## 10. Giải thích bằng lời của bạn
1. Vì sao mỗi GPU giữ ít trạng thái hơn khi dùng FSDP?
2. Phân mảnh đầy đủ khác phân mảnh gradient ở điểm nào?
3. CPU offload giúp gì, và phải đánh đổi điều gì?
4. Vì sao phép chia trọng số theo số GPU không đủ để kết luận mô hình sẽ huấn luyện vừa bộ nhớ?

## 11. Câu hỏi ôn tập

### Câu 1
FSDP chủ yếu giúp giảm điều gì khi huấn luyện phân tán?

A. Số token trong dữ liệu huấn luyện  
B. Phần trạng thái mô hình mỗi GPU phải giữ  
C. Số lớp của kiến trúc  
D. Mức độ phức tạp của tokenizer  

**Đáp án:** B. **Giải thích:** FSDP chia trạng thái giữa GPU. Nó không tự rút ngắn dữ liệu, xóa lớp hay thay tokenizer.

### Câu 2
Chiến lược nào tương tự ZeRO-3 và chia cả tham số, gradient lẫn trạng thái optimizer?

A. Không phân mảnh, vì mọi GPU giữ bản sao hoàn chỉnh  
B. Phân mảnh gradient, trong đó tham số vẫn được nhân bản  
C. Phân mảnh kết hợp, chia trong nút và nhân bản giữa các nút  
D. Phân mảnh đầy đủ  

**Đáp án:** D. **Giải thích:** Phân mảnh đầy đủ chia cả ba nhóm trạng thái và gần với ZeRO-3.

### Câu 3
Lợi thế thường thấy của không phân mảnh là gì?

A. Tốc độ cao hơn nhờ ít giao tiếp tập hợp tham số  
B. Tiết kiệm bộ nhớ nhất vì không có bản sao  
C. Tự động đưa trạng thái sang RAM  
D. Đảm bảo chạy được mọi mô hình trên một GPU  

**Đáp án:** A. **Giải thích:** Không phân mảnh thường ít giao tiếp hơn. Nó giữ bản đầy đủ nên không tiết kiệm bộ nhớ nhất và không bảo đảm vừa GPU.

### Câu 4
Giả sử một nhóm dùng FSDP và QLoRA cho mô hình lớn. Những nhận định nào đúng? (chọn nhiều)

A. QLoRA làm mọi bộ nhớ activation biến mất.  
B. Phân mảnh đầy đủ có thể giảm phần trạng thái mỗi GPU lưu.  
C. CPU offload chuyển một phần trạng thái sang RAM hệ thống.  
D. Định dạng 4-bit khiến giao tiếp giữa GPU không còn cần thiết.  

**Đáp án:** B, C. **Giải thích:** Phân mảnh đầy đủ chia trạng thái; CPU offload chuyển một phần sang RAM. QLoRA không xóa activation, và lượng tử hóa không loại bỏ nhu cầu trao đổi khi FSDP tập hợp tham số.

### Câu 5
Đúng hay sai: phép tính trọng số 4-bit của mô hình 70B chia cho hai GPU đã bao gồm activation và optimizer.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kết quả 17,5 GB mỗi GPU chỉ là phần trọng số theo phép tính lý tưởng. Activation và optimizer là những phần riêng.

### Câu 6
Vì sao phân mảnh đầy đủ có thể chậm hơn không phân mảnh?

A. Vì nó luôn tăng số tham số cần huấn luyện  
B. Vì nó bắt buộc chuyển toàn bộ dữ liệu sang CPU  
C. Vì GPU phải trao đổi và tập hợp tham số cần cho phép tính  
D. Vì nó không thể dùng cùng lúc với quantization  

**Đáp án:** C. **Giải thích:** Tập hợp các mảnh cần giao tiếp, có thể tăng thời gian. Các lựa chọn khác không phải đặc tính tất yếu của phân mảnh đầy đủ.

### Câu 7
Nêu một lợi ích và một giới hạn của CPU offload trong huấn luyện mô hình lớn.

**Đáp án:** CPU offload có thể giảm VRAM cần dùng bằng cách chuyển một phần trạng thái sang RAM hệ thống. Đổi lại, việc truyền dữ liệu giữa CPU và GPU có thể làm huấn luyện chậm hơn.

## 12. Tóm tắt kiến thức
- FSDP của Meta, phát triển trong PyTorch, chia trạng thái huấn luyện giữa các GPU.
- Phân mảnh đầy đủ chia tham số, gradient và trạng thái optimizer; gần với ZeRO-3.
- Không phân mảnh thường nhanh nhất; phân mảnh đầy đủ thường tiết kiệm bộ nhớ nhất; phân mảnh kết hợp chia trong nút và nhân bản giữa nút.
- Trọng số 4-bit của mô hình 70B được ước lượng 35 GB; chia cho GPU chỉ cho biết phần trọng số lý tưởng.
- QLoRA, CPU offload và gradient checkpointing hỗ trợ giảm áp lực bộ nhớ nhưng có giới hạn và đánh đổi.
- Theo thí nghiệm trong khóa, LLaMA 70B được huấn luyện trên hai GPU L4 24 GB; thời gian tăng và kết quả phụ thuộc cấu hình.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- PyTorch, FSDP, DeepSpeed ZeRO, QLoRA, LoRA, quantization, gradient checkpointing.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 8 và tổng kết khóa](./03-on-tap-module-8-va-tong-ket-khoa.md) để củng cố các lựa chọn mở rộng huấn luyện và nhìn lại lộ trình toàn khóa.
