---
id: "nlp-1--44"
title: "Ôn tập Module 8 và tổng kết khóa"
description: "Hệ thống hóa huấn luyện LLM quy mô lớn và vận dụng kiến thức toàn khóa để chọn kỹ thuật phù hợp với ràng buộc thực tế."
order: 3
duration: 35
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "huan-luyen-llm", "on-tap"]
objectives:
  - "Giải thích vai trò của DeepSpeed, ZeRO và FSDP trong huấn luyện phân tán."
  - "So sánh các lựa chọn phân mảnh và kỹ thuật tiết kiệm bộ nhớ."
  - "Vận dụng kiến thức tám module để chọn quy trình huấn luyện phù hợp."
  - "Tự đánh giá các khái niệm cốt lõi qua câu hỏi trắc nghiệm và tự luận."
prerequisites:
  - "FSDP và huấn luyện LLaMA 70B trên GPU phổ thông"
assessment: true
---

# Ôn tập Module 8 và tổng kết khóa

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các kỹ thuật mở rộng huấn luyện với nền tảng Transformer, LLM và tối ưu tinh chỉnh đã học trong toàn khóa. Bạn sẽ ôn cách chọn kỹ thuật theo giới hạn bộ nhớ, tốc độ và quy mô mô hình.

## 1. Tổng quan

Module 8 tập trung vào việc vượt giới hạn của một GPU bằng cách phân chia công việc và trạng thái huấn luyện trên nhiều GPU hoặc máy. Ta đã gặp DeepSpeed với các mức ZeRO, và FSDP trong PyTorch; cả hai hướng tới giảm phần trạng thái phải lưu trên mỗi GPU, nhưng cách cấu hình và trao đổi dữ liệu có thể khác nhau.

Module này cũng đặt các kỹ thuật đó vào thực tế: Axolotl hỗ trợ cấu hình DeepSpeed; FSDP kết hợp QLoRA và CPU offload có thể giúp thử nghiệm mô hình rất lớn trên phần cứng hạn chế. Con số trong các thí nghiệm khóa chỉ là ví dụ phụ thuộc mô hình, phiên bản thư viện và phần cứng.

Bài cuối khóa nhìn lại hành trình từ kiến trúc Transformer, các mô hình và tác vụ NLP, đến chuẩn bị dữ liệu, LoRA, QLoRA, tối ưu bộ nhớ và huấn luyện phân tán. Mục tiêu không phải ghi nhớ tên công cụ riêng lẻ, mà biết xác định nút thắt rồi chọn cách xử lý có căn cứ.

## 2. Mục tiêu học tập

- [ ] Giải thích ZeRO-1, ZeRO-2, ZeRO-3 khác nhau ở trạng thái nào được phân vùng.
- [ ] So sánh DeepSpeed và FSDP với các kỹ thuật tối ưu trên một GPU.
- [ ] Chọn giải pháp phù hợp cho giới hạn bộ nhớ, chuỗi dài hoặc nhu cầu tăng tốc.
- [ ] Tóm tắt lộ trình kỹ năng từ Transformer đến huấn luyện phân tán.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Mở rộng quy mô huấn luyện và DeepSpeed ZeRO](./01-mo-rong-quy-mo-huan-luyen-va-deepspeed-zero.md) và [FSDP và huấn luyện LLaMA 70B trên GPU phổ thông](./02-fsdp-va-huan-luyen-llama-70b.md). Các khái niệm về LoRA, bộ nhớ và kỹ thuật chuyên biệt có trong [Ôn tập Module 6: thuật ngữ và đề kiểm tra](../06-huan-luyen-hieu-qua-voi-lora/07-on-tap-module-6.md) và [Ôn tập Module 7: thuật ngữ và đề kiểm tra](../07-ky-thuat-huan-luyen-chuyen-biet/03-on-tap-module-7.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nền tảng Transformer"] --> B["BERT GPT T5 và Hugging Face"]
B --> C["Ba kịch bản thực tế"]
C --> D["LLM và hội thoại"]
D --> E["Chuẩn bị huấn luyện"]
E --> F["LoRA và PEFT"]
F --> G["QLoRA và tối ưu chuyên biệt"]
G --> H["DeepSpeed và FSDP"]
```

Mạch học bắt đầu từ hiểu kiến trúc Transformer, rồi chuyển sang sử dụng mô hình cho tác vụ cụ thể. Sau đó người học chuẩn bị dữ liệu và phần cứng, tinh chỉnh hiệu quả, rồi mở rộng huấn luyện phân tán. Trong Module 8, data parallelism phân phối dữ liệu giữa các thiết bị; model parallelism chia phần tính toán hoặc mô hình. Phân vùng trạng thái là một cách giảm bộ nhớ mỗi thiết bị, thường đi kèm trao đổi dữ liệu nên có thể ảnh hưởng tốc độ.

| Vấn đề | Kỹ thuật liên quan | Module |
|---|---|---|
| Hết bộ nhớ khi tinh chỉnh | LoRA, QLoRA, gradient checkpointing, tích lũy gradient | 6–7 |
| Chuỗi dài làm attention tốn tài nguyên | Flash Attention 2 | 7 |
| Loss tính trên cả phần prompt không cần học | Train on outputs only | 6 |
| Một GPU không đủ chứa trạng thái | DeepSpeed hoặc FSDP | 8 |

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **data parallelism** (song song dữ liệu) | Nhân bản mô hình trên các thiết bị và chia dữ liệu thành phần để xử lý. | Mỗi GPU nhận một phần batch. |
| **model parallelism** (song song mô hình) | Chia các phần của mô hình hoặc phép tính qua nhiều thiết bị. | Các tầng mô hình nằm trên các GPU khác nhau. |
| **DeepSpeed** (thư viện huấn luyện quy mô lớn) | Thư viện mã nguồn mở từ Microsoft nhằm tối ưu huấn luyện mô hình lớn, gồm phân vùng trạng thái và hỗ trợ offload. | Dùng cấu hình ZeRO cùng Axolotl. |
| **ZeRO-1** (phân vùng trạng thái tối ưu hóa) | Chia trạng thái optimizer giữa các thiết bị; tham số và gradient chưa được chia theo các giai đoạn sau. | Chọn khi ưu tiên tốc độ, bộ nhớ còn đủ. |
| **ZeRO-2** (phân vùng gradient) | Phân vùng trạng thái optimizer và gradient. | Cân bằng hơn giữa bộ nhớ và tốc độ. |
| **ZeRO-3** (phân vùng tham số) | Phân vùng optimizer, gradient và tham số mô hình. | Dành cho mô hình rất lớn, tiết kiệm bộ nhớ tốt. |
| **FSDP** (Fully Sharded Data Parallel, song song dữ liệu phân mảnh đầy đủ) | Cách huấn luyện phân tán trong PyTorch, phân mảnh trạng thái mô hình giữa các tiến trình. | Mỗi GPU giữ một phần trạng thái và tập hợp khi cần tính toán. |
| **full shard** (phân mảnh đầy đủ) | Chia tham số, gradient và trạng thái optimizer thay vì giữ bản đầy đủ trên từng GPU. | Giảm bộ nhớ mỗi GPU, đổi lại cần trao đổi dữ liệu. |
| **CPU offload** (đẩy một phần trạng thái sang CPU) | Chuyển một phần công việc hoặc trạng thái khỏi VRAM để giảm tải GPU. | Dùng khi VRAM là nút thắt. |
| **QLoRA** (LoRA lượng tử hóa) | Kết hợp mô hình nền lượng tử hóa với adapter LoRA để giảm chi phí tinh chỉnh. | Tinh chỉnh adapter trên mô hình nền 4-bit. |
| **hiệu suất mở rộng** (scaling efficiency) | Mức độ lợi ích tốc độ khi thêm tài nguyên so với mức tăng lý tưởng. | Tốc độ không nhất thiết tăng tỷ lệ thuận với số GPU. |
| **Transformer** (kiến trúc biến áp) | Kiến trúc xử lý chuỗi dựa trên attention và các khối mạng. | GPT dùng dạng decoder. |
| **attention** (cơ chế chú ý) | Cơ chế tính mức liên quan giữa các vị trí trong chuỗi. | Self-attention tạo ngữ cảnh cho token. |
| **tokenizer** (bộ tách token) | Chuyển văn bản thành chuỗi đơn vị token và mã số. | Cùng câu có thể thành số token khác nhau tùy tokenizer. |
| **embedding** (vector biểu diễn) | Vector số biểu diễn token hoặc văn bản trong không gian học được. | Dùng cosine để so độ gần của embedding câu. |
| **LLM** (mô hình ngôn ngữ lớn) | Mô hình ngôn ngữ có quy mô lớn, thường được huấn luyện trên lượng văn bản lớn. | GPT sinh token kế tiếp. |
| **RLHF** (học tăng cường từ phản hồi con người) | Quy trình dùng phản hồi của con người để điều chỉnh hành vi mô hình. | Khác với SFT chỉ học từ cặp ví dụ mục tiêu. |
| **chat template** (mẫu hội thoại) | Quy tắc định dạng lượt nói và vai trò thành chuỗi đầu vào cho mô hình. | Đánh dấu riêng phần user và assistant. |
| **LoRA** (tinh chỉnh hạng thấp) | Học các adapter nhỏ thay vì cập nhật toàn bộ trọng số nền. | Lưu adapter riêng để tái sử dụng. |
| **batch hiệu quả** (effective batch size) | Số ví dụ tương đương được gom qua batch và các bước tích lũy gradient trước một lần cập nhật. | Batch nhỏ cộng tích lũy giúp giảm VRAM đỉnh. |

## 6. Ví dụ minh họa

**Câu về tốc độ:** Theo thí nghiệm trong khóa, thời gian giảm từ 100 phút xuống 60 phút. Tỷ số tốc độ là `100 / 60 = 1,666…`, làm tròn thành 1,67 lần. Hiệu suất so với mức tăng lý tưởng tương ứng là `1,666… / 2 = 0,833…`, tức khoảng 83% nếu so trường hợp hai GPU với một GPU. Không gọi đây là tăng tốc hoàn hảo: đồng bộ và trao đổi dữ liệu làm phát sinh chi phí.

**Câu về ZeRO:** Hãy lần lượt hỏi trạng thái nào được chia. ZeRO-1 chia optimizer; ZeRO-2 thêm gradient; ZeRO-3 thêm tham số. Vì vậy phương án nói ZeRO-2 đã chia tham số là nhầm với ZeRO-3. Mức tiết kiệm bộ nhớ tăng dần, nhưng không nên kết luận ZeRO-3 luôn nhanh nhất: bảng so sánh trong khóa ghi ZeRO-1 nhanh nhất và ZeRO-3 tiết kiệm bộ nhớ tốt nhất.

**Câu về 70B và 4-bit:** Phép tính lý tưởng hóa là `70 tỷ × 4 bit = 280 tỷ bit`; chia 8 được 35 tỷ byte, xấp xỉ 35 GB theo cách tính thập phân của bài tập. Chia đều cho hai GPU thành 17,5 GB mỗi GPU. Đây chỉ là phép tính bộ nhớ trọng số lý thuyết, không tính overhead, activation, optimizer hay bộ đệm; do đó không chứng minh cấu hình thực tế chắc chắn vừa VRAM.

## 7. Những lỗi thường gặp

- Nhầm phân vùng trạng thái với cắt mô hình thành các tầng: ZeRO tập trung vào phân vùng trạng thái huấn luyện; model parallelism là khái niệm chia mô hình hoặc phép tính.
- Nghĩ nhiều GPU luôn nhanh hơn theo tỷ lệ tuyến tính: giao tiếp, đồng bộ và tải công việc có thể làm giảm hiệu suất mở rộng.
- Coi tiết kiệm bộ nhớ đồng nghĩa giảm mọi loại bộ nhớ: lượng tử hóa trọng số không tự xóa nhu cầu activation hoặc các trạng thái khác.
- Đồng nhất LoRA với QLoRA: QLoRA thêm lượng tử hóa mô hình nền vào cách tinh chỉnh adapter.
- Cho rằng BERT, GPT và T5 có cùng mục tiêu: BERT thiên về encoder hai chiều, GPT về sinh tự hồi quy, T5 đặt tác vụ theo dạng text-to-text.
- Lẫn SFT với RLHF: SFT học từ ví dụ đầu vào–đầu ra; RLHF dùng tín hiệu phản hồi để điều chỉnh hành vi.

## 8. Câu hỏi ôn tập

### Câu 1

DeepSpeed ZeRO-1 phân vùng thành phần nào trong huấn luyện phân tán?

A. Trạng thái optimizer giữa các thiết bị  
B. Tham số và gradient, nhưng giữ optimizer đầy đủ  
C. Chỉ dữ liệu đầu vào của mỗi batch  
D. Toàn bộ mô hình theo tầng trên từng thiết bị  

**Đáp án:** A. **Giải thích:** ZeRO-1 phân vùng trạng thái optimizer. Phân vùng gradient được thêm ở ZeRO-2, tham số ở ZeRO-3; chia dữ liệu batch hay chia tầng là khái niệm khác.

### Câu 2

DeepSpeed ZeRO-2 khác ZeRO-1 ở điểm nào?

A. Chia tham số mô hình, gradient và optimizer  
B. Thêm phân vùng gradient bên cạnh trạng thái optimizer  
C. Chỉ chuyển trạng thái sang ổ đĩa  
D. Loại bỏ hoàn toàn nhu cầu đồng bộ giữa GPU  

**Đáp án:** B. **Giải thích:** ZeRO-2 thêm phân vùng gradient. Phân vùng tham số là đặc trưng của ZeRO-3; offload không phải định nghĩa riêng của ZeRO-2 và huấn luyện phân tán vẫn cần trao đổi dữ liệu.

### Câu 3

Một nhóm cần giảm mạnh bộ nhớ mỗi GPU để thử mô hình cực lớn và chấp nhận tốc độ chậm hơn. Chọn chiến lược ZeRO phù hợp nhất.

A. ZeRO-1 vì ít trạng thái bị phân vùng nhất  
B. Tắt phân vùng để tránh giao tiếp GPU  
C. ZeRO-3 vì phân vùng cả tham số, gradient và optimizer  
D. Chỉ tăng batch size để mô hình vừa bộ nhớ  

**Đáp án:** C. **Giải thích:** ZeRO-3 phân vùng cả ba nhóm trạng thái và tiết kiệm bộ nhớ tốt nhất trong so sánh khóa. ZeRO-1 ưu tiên tốc độ hơn; tắt phân vùng không giảm bộ nhớ mô hình mỗi GPU; tăng batch thường làm bộ nhớ tăng.

### Câu 4

Theo thí nghiệm trong khóa, chạy trên một GPU mất khoảng 100 phút, còn hai GPU mất khoảng 60 phút. Hệ số tăng tốc xấp xỉ bao nhiêu?

A. 0,6 lần  
B. 1,2 lần  
C. 2 lần  
D. 1,67 lần  

**Đáp án:** D. **Giải thích:** Hệ số là thời gian cũ chia thời gian mới: `100 / 60 ≈ 1,67`. Tỷ số 60/100 là phần thời gian còn lại, không phải hệ số tăng tốc.

### Câu 5

Cùng phép đo 100 phút xuống 60 phút, hiệu suất mở rộng so với mức lý tưởng khi tăng từ một lên hai GPU gần nhất là bao nhiêu?

A. Khoảng 83%  
B. Khoảng 60%  
C. Khoảng 120%  
D. 100%  

**Đáp án:** A. **Giải thích:** Tăng tốc thực tế `100/60 ≈ 1,67`; chia mức lý tưởng 2 được khoảng `0,83`, tức 83%. Kết quả trong khóa cho thấy tăng tốc đáng kể nhưng không song song hoàn hảo.

### Câu 6

Giả sử một người học tính gần đúng trọng số 70B ở 4-bit rồi chia đều cho hai GPU. Theo phép tính lý tưởng hóa, mỗi GPU cần bao nhiêu GB cho trọng số?

A. 35 GB  
B. 17,5 GB  
C. 70 GB  
D. 140 GB  

**Đáp án:** B. **Giải thích:** Ở 4-bit, phép tính cho 35 GB tổng; chia hai được 17,5 GB mỗi GPU. Đây chưa tính các khoản bộ nhớ huấn luyện khác nên không phải dự báo đầy đủ VRAM thực tế.

### Câu 7

Phát biểu nào mô tả đúng FSDP?

A. Kỹ thuật chỉ dùng để chia dữ liệu văn bản thành token  
B. Bộ tối ưu chỉ dành cho huấn luyện trên CPU  
C. Cách song song dữ liệu trong PyTorch có thể phân mảnh trạng thái mô hình giữa các tiến trình  
D. Một định dạng lượng tử hóa trọng số 4-bit  

**Đáp án:** C. **Giải thích:** FSDP là Fully Sharded Data Parallel trong PyTorch. Token hóa, optimizer CPU và lượng tử hóa là các khái niệm khác.

### Câu 8

Giả sử một nhóm có mô hình nền lớn, VRAM hạn chế và chỉ muốn học adapter. Kết hợp nào phù hợp nhất?

A. Dùng BERT encoder và tăng độ dài chuỗi  
B. Dùng batch lớn hơn, không đổi trọng số nào  
C. Dùng RLHF thay cho lượng tử hóa  
D. Dùng QLoRA để lượng tử hóa mô hình nền và tinh chỉnh adapter  

**Đáp án:** D. **Giải thích:** QLoRA kết hợp mô hình nền lượng tử hóa với adapter LoRA. Các lựa chọn còn lại không trực tiếp xử lý ràng buộc tinh chỉnh adapter trên VRAM thấp.

### Câu 9

Đặc điểm nào ghép đúng ba họ mô hình?

A. BERT: encoder; GPT: decoder sinh tự hồi quy; T5: text-to-text  
B. BERT: chỉ sinh token kế tiếp; GPT: encoder hai chiều; T5: chỉ phân loại  
C. BERT: lượng tử hóa; GPT: tokenizer; T5: optimizer  
D. Cả ba đều chỉ dùng cùng một kiến trúc decoder  

**Đáp án:** A. **Giải thích:** Đây là khác biệt khái quát về kiến trúc và cách đặt tác vụ. Các lựa chọn khác đánh tráo vai trò mô hình với kỹ thuật hay công cụ.

### Câu 10

Giả sử cần giữ VRAM thấp khi tinh chỉnh trên một GPU, đồng thời chấp nhận thời gian mỗi bước lâu hơn. Kỹ thuật nào lưu các giá trị kích hoạt một phần rồi tính lại khi lan truyền ngược?

A. Chat template  
B. Gradient checkpointing  
C. RLHF  
D. Data parallelism  

**Đáp án:** B. **Giải thích:** Gradient checkpointing đổi thêm tính toán lấy giảm bộ nhớ activation. Chat template định dạng hội thoại; RLHF là cách điều chỉnh hành vi; data parallelism phân phối dữ liệu qua thiết bị.

### Câu 11

Giả sử chuỗi đầu vào dài làm phép tính attention trở thành nút thắt. Kỹ thuật nào trong khóa được giới thiệu để tối ưu phép tính này?

A. CPU offload  
B. LoRA  
C. Flash Attention 2  
D. Tích lũy gradient  

**Đáp án:** C. **Giải thích:** Flash Attention 2 tối ưu tính toán attention. LoRA giảm số tham số được tinh chỉnh; tích lũy gradient hỗ trợ batch hiệu quả; CPU offload giảm tải VRAM bằng cách chuyển một phần trạng thái.

### Câu 12

Batch GPU nhỏ được chạy qua nhiều bước tích lũy gradient trước khi cập nhật trọng số. Tác dụng chính là gì?

A. Tăng batch hiệu quả mà không cần chứa toàn bộ batch đó trong VRAM cùng lúc  
B. Bảo đảm tốc độ tăng tuyến tính theo số bước tích lũy  
C. Chuyển mô hình encoder thành decoder  
D. Loại bỏ hoàn toàn nhu cầu chọn learning rate  

**Đáp án:** A. **Giải thích:** Tích lũy gradient gom ảnh hưởng của nhiều micro-batch trước lần cập nhật. Nó không bảo đảm tăng tốc tuyến tính, không đổi kiến trúc và không loại bỏ siêu tham số.

### Câu 13

RLHF khác supervised fine-tuning (SFT) ở điểm cốt lõi nào?

A. SFT chỉ dùng dữ liệu không có nhãn; RLHF chỉ dùng văn bản thô  
B. RLHF dùng tín hiệu phản hồi của con người để điều chỉnh hành vi, còn SFT học từ ví dụ mục tiêu  
C. Hai tên gọi chỉ cùng một tokenizer  
D. SFT chỉ chạy phân tán, RLHF chỉ chạy trên một GPU  

**Đáp án:** B. **Giải thích:** SFT học từ các cặp đầu vào–đầu ra được giám sát; RLHF đưa phản hồi của con người vào quá trình điều chỉnh. Các lựa chọn khác gán nhầm dữ liệu hoặc điều kiện phần cứng.

### Câu 14

Đúng hay sai: Thêm GPU luôn làm thời gian huấn luyện giảm đúng tỷ lệ thuận với số GPU.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đồng bộ, trao đổi dữ liệu và mức sử dụng thiết bị khiến tăng tốc thực tế thường không hoàn hảo; thí nghiệm trong khóa cũng nêu rõ điều này.

### Câu 15

Đúng hay sai: Trong FSDP phân mảnh đầy đủ, mỗi GPU vẫn luôn giữ toàn bộ tham số, gradient và optimizer suốt quá trình huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mục tiêu của phân mảnh đầy đủ là chia các trạng thái này giữa tiến trình. Có thể cần tập hợp tham số khi tính toán, nhưng điều đó không có nghĩa mọi trạng thái luôn nằm đầy đủ trên từng GPU.

### Câu 16

Nêu ngắn gọn lộ trình kỹ năng của khóa từ nền tảng đến huấn luyện quy mô lớn.

**Đáp án:** Hiểu kiến trúc Transformer, thực hành huấn luyện cơ bản, học các kỹ thuật tối ưu, rồi chuyển sang huấn luyện phân tán.

### Câu 17

Giả sử một nhóm muốn thử tinh chỉnh mô hình nhỏ của riêng mình trên GPU phổ thông. Hãy nêu một quy trình ngắn để tiết kiệm tài nguyên và kiểm tra kết quả.

**Đáp án:** Có thể dùng LoRA, chọn batch và độ dài chuỗi vừa bộ nhớ, theo dõi loss, hợp nhất adapter sau huấn luyện rồi đọc thủ công kết quả và so sánh với mô hình gốc.

## 9. Tóm tắt kiến thức

- Mở rộng huấn luyện giúp vượt giới hạn một GPU và có thể tăng tốc hoặc cho phép dùng mô hình lớn hơn.
- ZeRO-1 chia optimizer; ZeRO-2 thêm gradient; ZeRO-3 thêm tham số.
- FSDP phân mảnh trạng thái qua các tiến trình PyTorch; phân mảnh đầy đủ tiết kiệm bộ nhớ nhưng có chi phí trao đổi.
- QLoRA, LoRA, checkpointing, tích lũy gradient và Flash Attention giải quyết các nút thắt khác nhau.
- Tăng số GPU không đảm bảo tốc độ tăng tuyến tính; cần xem cả bộ nhớ, giao tiếp và thời gian chạy.
- Hành trình khóa đi từ Transformer, mô hình và tác vụ NLP đến tinh chỉnh tối ưu rồi huấn luyện phân tán.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo là áp dụng kiến thức vào một dự án thật, đồng thời tìm hiểu thêm cách sử dụng, triển khai và tiết kiệm chi phí cho LLM. Bạn có thể tự tinh chỉnh một mô hình nhỏ bằng LoRA trên tập dữ liệu của mình, theo dõi loss, hợp nhất adapter, rồi đọc thủ công kết quả và so sánh với mô hình gốc.
