---
id: "nlp-1--30"
title: "Lần huấn luyện LLM đầu tiên với Axolotl"
description: "Thiết lập môi trường, cấu hình và chạy một lần tinh chỉnh TinyLLaMA bằng Axolotl, rồi kiểm tra đầu ra được sinh."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "axolotl", "huan-luyen-llm"]
objectives:
  - "Giải thích các bước từ chuẩn bị môi trường đến kiểm tra mô hình đã tinh chỉnh."
  - "Đọc và điều chỉnh các khóa chính trong cấu hình YAML minh họa của Axolotl."
  - "Tính số bước huấn luyện từ số mẫu, batch hiệu quả và số epoch."
  - "Vận dụng định dạng prompt–completion để huấn luyện và đánh giá mô hình sinh truyện."
prerequisites:
  - "Chọn GPU và nền tảng: Colab, RunPod, Vast.ai, Lambda và đám mây lớn"
assessment: true
---

# Lần huấn luyện LLM đầu tiên với Axolotl
> [!SUMMARY] Tóm tắt nhanh
> Bài này đi qua một quy trình tinh chỉnh nhỏ, từ môi trường CUDA đến kiểm tra truyện do mô hình sinh. Bạn sẽ học cách đọc cấu hình, hiểu những giới hạn của loss và tránh coi YAML minh họa là cấu hình dùng được cho mọi phiên bản Axolotl.

## 1. Tổng quan

Sau khi chọn GPU và nền tảng, bước tiếp theo là biến một tập dữ liệu thành lần huấn luyện có thể chạy và kiểm tra. Bài này dùng Axolotl để tinh chỉnh TinyLLaMA theo ví dụ tóm tắt đầu vào, truyện ngắn đầu ra. Mục tiêu không phải huấn luyện một mô hình lớn từ đầu, mà hiểu các thành phần của một quy trình LLM cơ bản. Cấu hình và tên khóa có thể thay đổi theo phiên bản công cụ, nên cần đối chiếu tài liệu của phiên bản đang cài.

## 2. Mục tiêu học tập

- [ ] Giải thích các bước từ chuẩn bị môi trường đến kiểm tra mô hình đã tinh chỉnh.
- [ ] Đọc và điều chỉnh các khóa chính trong cấu hình YAML minh họa của Axolotl.
- [ ] Tính số bước huấn luyện từ số mẫu, batch hiệu quả và số epoch.
- [ ] Vận dụng định dạng prompt–completion để huấn luyện và đánh giá mô hình sinh truyện.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Chọn GPU và nền tảng: Colab, RunPod, Vast.ai, Lambda và đám mây lớn](./04-chon-gpu-va-nen-tang-dam-may.md). Cần nhớ GPU hỗ trợ CUDA thực hiện phép tính huấn luyện song song; VRAM chứa trọng số, dữ liệu trung gian và trạng thái cần thiết trong quá trình cập nhật. Một epoch là một lượt mô hình đi qua toàn bộ tập huấn luyện. Loss là đại lượng mô hình tối ưu; nó giảm thường là tín hiệu học được mẫu trong dữ liệu, nhưng tự nó chưa chứng minh đầu ra tốt.

## 4. Thử đoán trước

1. Nếu muốn mô hình viết truyện từ tóm tắt, phần nào là đầu vào và phần nào là mục tiêu cần học?
2. Vì sao loss giảm chưa đủ để kết luận mô hình tạo truyện hữu ích?
3. Nếu dùng hai epoch thay vì bốn, cần sửa những cấu hình nào và số bước thay đổi ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Quy trình từ máy tính đến đầu ra

**Axolotl** là công cụ điều phối cấu hình và huấn luyện mô hình. Quy trình có thể nhìn như bốn chặng: cài môi trường, chuẩn bị cấu hình và dữ liệu, chạy huấn luyện, rồi nạp mô hình để thử sinh văn bản.

```mermaid
flowchart LR
A["Cài môi trường"] --> B["Cấu hình mô hình và dữ liệu"]
B --> C["Huấn luyện và theo dõi loss"]
C --> D["Nạp mô hình và thử prompt"]
```

Ví dụ phần cứng trong tài liệu khóa học là GPU hỗ trợ CUDA như RTX 4090 với 24 GB VRAM. Đây là ví dụ yêu cầu, không bảo đảm mọi cấu hình mô hình, độ dài chuỗi hay batch đều vừa bộ nhớ. Dữ liệu càng dài và batch càng lớn thường đòi hỏi nhiều tài nguyên hơn.

### 5.2. Chuẩn bị môi trường Python

Quy trình minh họa dùng Ubuntu Linux và Miniconda để tạo môi trường riêng tên `train`. Trước tiên cài Miniconda dành cho Linux x86_64 từ trang chính thức bằng bash. Cài PyTorch tương thích với nền tảng và CUDA trước, sau đó lấy mã nguồn Axolotl từ GitHub và cài ở chế độ editable bằng `pip install -e .`. Chế độ này cài gói từ thư mục mã nguồn hiện tại.

```bash
conda create -n train python=3.11
conda activate train
pip install torch
pip install -e .
```

### 5.3. Dữ liệu prompt–completion

**Prompt–completion** (lời nhắc–phần tiếp nối) ghép ngữ cảnh mà mô hình nhận với phần văn bản cần tạo. Trong ví dụ, cột tóm tắt là input, cột truyện ngắn là output. Dạng mẫu hội thoại dưới đây đánh dấu vai trò người dùng và trợ lý; `<|end|>` ngăn cách phần yêu cầu với phần trả lời.

```text
<|user|>
<summary_text>
<|end|>
<|assistant|>
<story_text>
```

Tập dữ liệu cần nhất quán với cách định dạng mà tokenizer và cấu hình mong đợi. Nếu văn bản đầu vào lúc huấn luyện khác xa prompt lúc suy luận, mô hình có thể phản hồi không như dự kiến.

### 5.4. Đọc cấu hình YAML

Mô hình nền trong ví dụ là TinyLLaMA 1,1 tỷ tham số, thuộc kiểu mô hình ngôn ngữ nhân quả (causal language model), dự đoán token tiếp theo. Tokenizer LLaMA biến văn bản thành token theo quy ước tương ứng. Cấu hình dưới đây minh họa các giá trị cần suy nghĩ; tên khóa và giá trị loại dữ liệu có thể khác giữa các bản Axolotl.

```yaml
base_model: TinyLlama/TinyLlama-1.1B-Chat-v1.0
model_type: LlamaForCausalLM
tokenizer_type: LlamaTokenizer
datasets:
  - path: data/stories.jsonl
    type: completion # Định dạng prompt–completion; giá trị type tùy phiên bản
sequence_len: 1024
bf16: true
micro_batch_size: 4
gradient_accumulation_steps: 1
num_epochs: 4
optimizer: adamw_bnb_8bit
learning_rate: 0.0002
logging_steps: 1
output_dir: ./models/output
```

| Khóa | Ý nghĩa trong cấu hình minh họa |
|---|---|
| `base_model` | Mô hình nền TinyLLaMA 1,1B được nạp trước khi tinh chỉnh. |
| `model_type`, `tokenizer_type` | Chỉ kiến trúc causal LLaMA và tokenizer tương ứng. |
| `datasets` | Trỏ tới dữ liệu; `completion` biểu thị định dạng prompt–completion trong ví dụ. |
| `sequence_len` | Giới hạn độ dài chuỗi ở 1024 token. Mẫu dài hơn cần xử lý theo quy tắc dữ liệu. |
| `bf16` | Bật độ chính xác bf16 nếu phần cứng và phần mềm hỗ trợ. |
| `micro_batch_size` | Số mẫu xử lý trong một lượt nhỏ trên thiết bị; ví dụ giữ ở 4. |
| `gradient_accumulation_steps` | Số lượt tích lũy gradient trước cập nhật; minh họa đặt 1. |
| `num_epochs` | Lặp qua toàn bộ tập dữ liệu 4 lần. |
| `optimizer`, `learning_rate` | Chọn Adam 8-bit dạng `adamw_bnb_8bit` và tốc độ học 0,0002. |
| `logging_steps` | Ghi log mỗi bước khi giá trị là 1. |
| `output_dir` | Nơi lưu đầu ra tại `./models/output`. |

**Batch hiệu quả** phụ thuộc batch nhỏ và số bước tích lũy gradient. Với cấu hình minh họa, batch nhỏ là 4 và tích lũy là 1, nên batch hiệu quả là 4. Theo thí nghiệm trong khóa, nếu có 1.000 mẫu thì một epoch có 1.000 / 4 = 250 bước; bốn epoch có 250 × 4 = 1.000 bước. Đây là phép tính theo cấu hình, không phải số đo thời gian. Kết quả vận hành phụ thuộc mô hình, phiên bản thư viện và phần cứng.

### 5.5. Chạy và đánh giá

Lệnh CLI theo dạng `axolotl train config.yml`, trong đó `config.yml` là tệp cấu hình. Tài liệu cũ có thể chỉ cách gọi qua `accelerate launch -m axolotl.cli.train config.yml`. Khi bắt đầu, công cụ nạp mô hình, chuẩn bị và mã hóa dữ liệu, rồi thực hiện các bước cập nhật. Theo dõi loss theo từng bước giúp phát hiện xu hướng học và một số lỗi rõ rệt.

Khi huấn luyện kết thúc, mô hình được lưu trong thư mục đầu ra đã cấu hình. Dùng hướng dẫn phù hợp với mô hình để nạp lại. Ví dụ dưới đây dùng `torch_dtype=torch.float16` và `device_map="auto"`; đây là lựa chọn thử suy luận, không phải khẳng định độ chính xác huấn luyện của YAML cũng là float16.

```python
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

model_dir = "./models/output"
tokenizer = AutoTokenizer.from_pretrained(model_dir)
model = AutoModelForCausalLM.from_pretrained(
    model_dir,
    torch_dtype=torch.float16,
    device_map="auto",
)
prompt = "<|user|>\nMột học sinh thông minh đang làm việc với nhà khoa học lập dị...\n<|end|>\n<|assistant|>"
inputs = tokenizer(prompt, return_tensors="pt").to(model.device)
outputs = model.generate(**inputs, max_new_tokens=512)
print(tokenizer.decode(outputs[0], skip_special_tokens=True))
```

Lần chạy đầu cần cài thư viện cần thiết và tải mô hình về. Prompt kiểm thử dùng cùng cấu trúc vai trò như dữ liệu. `max_new_tokens=512` đặt giới hạn tối đa phần văn bản mới được sinh; đây là mức đủ cho một truyện ngắn trong ví dụ, không bảo đảm mô hình sẽ dùng hết số token đó.

## 6. Giải thích chi tiết

### Vì sao cần cấu hình tường minh?

Cấu hình là bản mô tả có thể đọc lại về mô hình, dữ liệu, độ dài, độ chính xác, batch, số epoch, bộ tối ưu, tốc độ học, ghi log và nơi lưu. Khi lỗi xảy ra, các giá trị này giúp khoanh vùng: lỗi nạp dữ liệu khác với thiếu bộ nhớ hay cấu hình không được phiên bản Axolotl nhận diện. Thay đổi một yếu tố mỗi lần cũng giúp hiểu nguyên nhân kết quả đổi.

Độ dài tối đa 1024 token giới hạn lượng ngữ cảnh mô hình xử lý cho mỗi chuỗi. `bf16` giảm kích thước biểu diễn so với float32 và có thể giảm áp lực bộ nhớ, nhưng hỗ trợ phụ thuộc GPU. TinyLLaMA có 1,1B tham số; theo phép tính trong khóa, nếu mỗi tham số lưu bằng bf16 2 byte thì riêng trọng số xấp xỉ 2,2 GB. Đây không phải tổng VRAM cần thiết: còn bộ nhớ cho gradient, trạng thái bộ tối ưu, kích hoạt và dữ liệu trung gian.

Số epoch bằng 4 nghĩa là mỗi mẫu được đi qua bốn lần. Learning rate 0,0002 điều khiển độ lớn cập nhật tham số; quá cao có thể khiến học không ổn định, quá thấp có thể khiến tiến triển chậm. Optimizer 8-bit lưu trạng thái bộ tối ưu ở dạng lượng tử hóa để giảm bộ nhớ trong cấu hình hỗ trợ. Không nên suy ra chỉ một con số learning rate sẽ phù hợp mọi dữ liệu và mô hình.

> [!NOTE] Hiệu chỉnh Python
> Bản ghi ghi `Python 3.1` và `python=3.1`, thiếu chữ số phiên bản. Ví dụ trong bài dùng `python=3.11`; hãy đối chiếu phiên bản Python mà bản Axolotl đang cài hỗ trợ trước khi tạo môi trường.

> [!NOTE] Hiệu chỉnh lệnh
> Lệnh huấn luyện đầy đủ có dạng `axolotl train config.yml`; `axolotl train.yml` thiếu tên tiểu lệnh `train` theo cú pháp hiện hành được minh họa ở đây. Cách gọi cũ có thể dùng `accelerate launch -m axolotl.cli.train config.yml`.

> [!WARNING] Kiểm tra phiên bản
> YAML phía trên chỉ minh họa cấu trúc. Tên khóa, giá trị `type` của dữ liệu và tên optimizer thay đổi theo phiên bản Axolotl. Ví dụ dùng `completion` và `adamw_bnb_8bit`; hãy đối chiếu ví dụ trong kho mã đúng phiên bản trước khi chạy. Cài `torch` cũng cần chọn bản tương thích với môi trường CUDA.

Loss giảm là dấu hiệu hữu ích nhưng chưa đủ để kết luận mô hình tốt. Mô hình có thể học thuộc tập nhỏ hoặc tối ưu đúng mục tiêu token nhưng sinh truyện lặp, thiếu mạch lạc hay không bám tóm tắt. Vì vậy cần xem đầu ra trên prompt kiểm thử, đọc thủ công cấu trúc truyện và so sánh với yêu cầu đầu vào. Trong ví dụ khóa học, mô hình nhỏ và dữ liệu nhỏ vẫn có thể tạo truyện có cấu trúc hợp lý; đây là mô tả định tính, không phải bảo đảm cho mọi lần chạy.

## 7. Ví dụ minh họa

Giả sử tập huấn luyện có 1.000 cặp tóm tắt–truyện, batch hiệu quả là 4. Ta muốn chạy bốn epoch theo cấu hình minh họa.

1. Mỗi mẫu được biểu diễn thành prompt chứa tóm tắt và phần completion là truyện tương ứng. Lý do: mô hình cần thấy rõ ngữ cảnh và phần tiếp nối cần dự đoán.
2. Tính số batch mỗi epoch: 1.000 / 4 = 250 bước. Lý do: mỗi bước cập nhật dùng bốn mẫu trong giả định này.
3. Nhân với số epoch: 250 × 4 = 1.000 bước. Mỗi mẫu được dùng trong bốn lượt dữ liệu.
4. Sau khi chạy, xem log loss và nạp mô hình từ `./models/output`. Dùng một tóm tắt mới trong prompt cùng định dạng, rồi sinh tối đa 512 token mới.
5. Đọc đầu ra: kiểm tra truyện có tiếp nhận tình huống, có cấu trúc hợp lý và có bám ý tóm tắt không. Loss và phép tính bước không thay thế việc đánh giá văn bản.

Các số bước ở đây là tính tay từ giả định, không phải kết quả đo thời gian hay chất lượng.

## 8. Thực hành

Hãy sửa cấu hình minh họa để dùng 2 epoch và learning rate 0,0001. Giả sử dữ liệu có 1.000 mẫu, batch hiệu quả vẫn là 4. Tính số bước mỗi epoch và tổng số bước; giải thích vì sao cần kiểm tra đúng cấu hình trước khi chạy.

- [ ] Đổi `num_epochs` thành 2.
- [ ] Đổi `learning_rate` thành 0.0001.
- [ ] Tính số bước mỗi epoch từ 1.000 mẫu và batch 4.
- [ ] Nhân số bước mỗi epoch với 2.
- [ ] Nhắc rằng tên khóa và giá trị cần khớp phiên bản Axolotl đang dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đặt `num_epochs: 2` và `learning_rate: 0.0001`. Mỗi epoch cần 1.000 / 4 = 250 bước; hai epoch cần 250 × 2 = 500 bước. Đây là phép tính theo giả định batch hiệu quả 4, không tính các trường hợp bỏ phần dư hoặc cách chia batch khác. Đối chiếu cấu hình với phiên bản Axolotl vì khóa YAML có thể khác.

</details>

## 9. Những lỗi thường gặp

- **Python 3.1 với Python 3.11** — `3.1` trong ghi chép bị thiếu chữ số; dùng phiên bản Python được bản Axolotl cài đặt hỗ trợ.
- **Cài PyTorch với cài Axolotl** — PyTorch là nền tảng tính toán; Axolotl điều phối quy trình huấn luyện và được cài từ kho mã trong ví dụ.
- **Loss giảm với chất lượng tốt** — loss đo mục tiêu tối ưu; cần kiểm tra văn bản sinh để đánh giá mức bám prompt và tính mạch lạc.
- **Batch nhỏ với batch hiệu quả** — batch hiệu quả còn phụ thuộc tích lũy gradient; phải tính cả hai khi ước lượng số bước và cập nhật.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi từ dữ liệu tóm tắt–truyện đến mô hình đã lưu.
2. Giải thích vai trò của `sequence_len`, `bf16` và `output_dir` trong cấu hình.
3. Nêu cách tính số bước từ số mẫu, batch hiệu quả và epoch.
4. Giải thích vì sao cần thử prompt và đọc đầu ra sau khi loss giảm.

## 11. Câu hỏi ôn tập

### Câu 1

Trong ví dụ huấn luyện truyện, cột nào đóng vai trò input và cột nào là output?

A. Tóm tắt là input, truyện ngắn là output.  
B. Truyện ngắn là input, tóm tắt là output.  
C. Cả hai cột đều chỉ dùng làm nhãn phân loại.  
D. Tokenizer tạo ra truyện ngắn, không cần dữ liệu output.  

**Đáp án:** A. **Giải thích:** Mô hình nhận tóm tắt làm ngữ cảnh và học tiếp nối bằng truyện. Các phương án còn lại đảo vai trò hoặc mô tả sai bài toán.

### Câu 2

Khóa `sequence_len: 1024` trong YAML minh họa biểu thị điều gì?

A. Số epoch tối đa.  
B. Số token tối đa của chuỗi theo cấu hình.  
C. Số mẫu trong tập dữ liệu.  
D. Số bước ghi log của một epoch.  

**Đáp án:** B. **Giải thích:** `sequence_len` đặt giới hạn độ dài chuỗi ở 1024 token trong cấu hình minh họa. Các lựa chọn khác thuộc các khái niệm riêng.

### Câu 3

Giả sử có 1.000 mẫu, batch hiệu quả 4 và 2 epoch. Tổng số bước theo phép tính đơn giản là bao nhiêu?

A. 250 bước.  
B. 1.000 bước.  
C. 500 bước.  
D. 2.000 bước.  

**Đáp án:** C. **Giải thích:** Mỗi epoch có 1.000 / 4 = 250 bước; hai epoch có 250 × 2 = 500 bước.

### Câu 4

Để thử mô hình đã lưu, lựa chọn nào phù hợp với ví dụ?

A. Nạp tokenizer nền rồi bỏ qua trọng số đã tinh chỉnh.  
B. Chạy lại huấn luyện mà không có prompt.  
C. Đọc loss như thể đó là nội dung truyện được sinh.  
D. Nạp mô hình từ `./models/output`, đưa prompt đúng định dạng vào `generate`.  

**Đáp án:** D. **Giải thích:** Thử nghiệm cần nạp mô hình đã lưu, mã hóa prompt và sinh phần tiếp theo. Các lựa chọn khác không kiểm tra đầu ra của mô hình đã tinh chỉnh.

### Câu 5

Chọn tất cả phát biểu đúng về cấu hình minh họa (chọn nhiều).

A. `bf16: true` biểu thị dùng độ chính xác bf16 nếu môi trường hỗ trợ.  
B. `num_epochs: 4` nghĩa là toàn tập dữ liệu được lặp lại bốn lần.  
C. `output_dir` chỉ nơi lưu dữ liệu đầu vào, không lưu mô hình.  
D. `logging_steps: 1` minh họa ghi log sau mỗi bước.  

**Đáp án:** A, B, D. **Giải thích:** Ba phát biểu đúng với ý nghĩa các khóa đã mô tả. `output_dir` là thư mục đầu ra, không phải chỉ thư mục dữ liệu vào.

### Câu 6

Đúng hay sai: Loss giảm dần trong huấn luyện tự nó chứng minh truyện sinh ra luôn mạch lạc và bám sát tóm tắt.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Loss giảm là tín hiệu học, nhưng cần kiểm tra văn bản sinh. Mô hình vẫn có thể lặp hoặc không bám yêu cầu.

### Câu 7

Vì sao phải đối chiếu YAML với đúng phiên bản Axolotl trước khi chạy?

**Đáp án:** Tên khóa, giá trị loại dữ liệu và tên optimizer có thể thay đổi giữa các phiên bản. Đối chiếu ví dụ tương ứng giúp tránh cấu hình bị từ chối hoặc diễn giải sai.

## 12. Tóm tắt kiến thức

- Quy trình gồm chuẩn bị môi trường, cấu hình dữ liệu và mô hình, huấn luyện, rồi kiểm tra đầu ra.
- Dùng dữ liệu prompt–completion nhất quán: tóm tắt là input, truyện ngắn là phần cần sinh.
- Các giá trị trong YAML là minh họa; phải kiểm tra tương thích với phiên bản Axolotl và phần cứng.
- Số bước có thể ước tính bằng số mẫu chia batch hiệu quả rồi nhân số epoch.
- Loss giảm cần đi cùng đánh giá prompt và đọc thủ công văn bản sinh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên nên tự tra cứu thêm: Axolotl, PyTorch, TinyLLaMA, prompt–completion, bf16, Adam 8-bit.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập Module 5: thuật ngữ và đề kiểm tra](./06-on-tap-module-5.md), giúp hệ thống lại các khái niệm về chuẩn bị huấn luyện trước khi chuyển sang kỹ thuật LoRA.
