---
id: "nlp-1--31"
title: "Ôn tập Module 5: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa cách chọn độ dài chuỗi, tokenizer, độ chính xác số, GPU và quy trình huấn luyện LLM cơ bản."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "huan-luyen-llm", "phan-cung"]
objectives:
  - "Giải thích ảnh hưởng của độ dài chuỗi và tokenizer đến ngữ cảnh, bộ nhớ và tác vụ."
  - "So sánh float32, float16, bf16, int8 và int4 theo dung lượng và giới hạn."
  - "Ước lượng bộ nhớ trọng số và số bước huấn luyện từ dữ kiện cho trước."
  - "Liệt kê các bước chuẩn bị và vận dụng quy trình huấn luyện cơ bản với Axolotl."
prerequisites:
  - "Lần huấn luyện LLM đầu tiên với Axolotl"
assessment: true
---

# Ôn tập Module 5: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối độ dài chuỗi, cách đếm token, độ chính xác số, lựa chọn GPU và quy trình huấn luyện thành một khung ra quyết định. Nắm được các quan hệ này giúp bạn dự đoán giới hạn tài nguyên và kiểm tra cấu hình trước khi chạy.

## 1. Tổng quan

Module này chuẩn bị các quyết định thực tế trước khi huấn luyện LLM: cần giữ bao nhiêu ngữ cảnh, dữ liệu trở thành bao nhiêu token, mô hình chiếm bao nhiêu bộ nhớ, nên dùng nền tảng nào và cấu hình một lượt huấn luyện ra sao. Bài ôn tập giúp nối các quyết định đó thay vì xem chúng như những lựa chọn rời rạc.

Một nguyên tắc xuyên suốt là phải tính cả giới hạn của mô hình lẫn giới hạn của phần cứng. Cửa sổ ngữ cảnh dài có thể giữ được nhiều thông tin hơn nhưng làm tăng nhu cầu bộ nhớ. Định dạng số thấp hơn có thể giảm bộ nhớ trọng số, nhưng không bảo đảm mọi phép tính đều nhanh hơn hoặc việc huấn luyện luôn ổn định.

## 2. Mục tiêu học tập

- [ ] Giải thích khi nào tác vụ phù hợp với chuỗi ngắn hoặc chuỗi dài.
- [ ] So sánh số token giữa các tokenizer và tính gần đúng từ số liệu cho trước.
- [ ] Tính dung lượng trọng số và số bước mỗi epoch bằng phép tính đơn giản.
- [ ] Chọn hướng xử lý phù hợp trong các tình huống về GPU, ngữ cảnh và cấu hình huấn luyện.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Độ dài chuỗi (sequence length): ảnh hưởng tới phần cứng và tác vụ](./01-do-dai-chuoi-sequence-length.md), [Số lượng token thực tế và sự khác biệt giữa các tokenizer](./02-so-luong-token-va-su-khac-biet-giua-tokenizer.md), Độ chính xác số: float32, float16, bf16, int8 và int4, [Chọn GPU và nền tảng: Colab, RunPod, Vast.ai, Lambda và đám mây lớn](./04-chon-gpu-va-nen-tang-dam-may.md), và [Lần huấn luyện LLM đầu tiên với Axolotl](./05-huan-luyen-llm-dau-tien-voi-axolotl.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Tác vụ và ngữ cảnh"] --> B["Độ dài chuỗi"]
B --> C["Tokenizer và số token"]
C --> D["Bộ nhớ và độ chính xác số"]
D --> E["GPU và nền tảng"]
E --> F["Cấu hình Axolotl"]
F --> G["Huấn luyện và kiểm tra"]
```

Bắt đầu từ tác vụ: phân tích cảm xúc thường cần ít ngữ cảnh hơn đối thoại dài hoặc viết truyện. Độ dài chuỗi đặt giới hạn cho tổng token đầu vào và phần sinh ra. Tokenizer khác nhau có thể biến cùng một văn bản thành lượng token khác nhau. Định dạng số ảnh hưởng dung lượng trọng số, còn huấn luyện cần thêm bộ nhớ cho batch, activation và gradient. Cuối cùng, chọn nền tảng và cấu hình theo giới hạn thực tế, rồi theo dõi loss và kiểm tra đầu ra.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **sequence length** (độ dài chuỗi) | Số token tối đa được xử lý trong một chuỗi theo cấu hình. | Giới hạn 1024 token bao gồm phần đầu vào và đầu ra được tính trong chuỗi. |
| **context window** (cửa sổ ngữ cảnh) | Lượng token mô hình có thể tiếp nhận làm ngữ cảnh trong một lần. | Cửa sổ nhỏ có thể khiến hội thoại dài bị cắt mất phần đầu. |
| **VRAM** (bộ nhớ video) | Bộ nhớ trên GPU dùng cho trọng số và các dữ liệu tính toán. | Trọng số vừa khít VRAM chưa chắc đủ chỗ cho huấn luyện. |
| **token** (đơn vị token) | Đơn vị mà tokenizer dùng để mã hóa văn bản; có thể là từ hoặc mảnh từ. | Một cụm tiếng Việt ngắn có thể thành nhiều token. |
| **vocabulary size** (kích thước từ vựng) | Số token/mảnh token có trong bộ từ vựng của tokenizer. | Từ vựng lớn hơn có thể giúp biểu diễn văn bản bằng ít token hơn, nhưng không phải quy luật tuyệt đối cho mọi văn bản. |
| **float32** (số dấu phẩy động 32-bit) | Định dạng số dùng 32 bit, thường cần 4 byte mỗi tham số. | Chính xác cao nhưng tốn bộ nhớ hơn định dạng 16-bit. |
| **float16** (số dấu phẩy động 16-bit) | Định dạng 16 bit, thường cần 2 byte mỗi tham số. | 8B tham số cần khoảng 16 GB chỉ cho trọng số. |
| **bf16** (Brain Float 16) | Định dạng 16 bit có phạm vi biểu diễn phù hợp cho huấn luyện học máy. | Có thể ổn định hơn float16 trong một số trường hợp huấn luyện. |
| **int8** (số nguyên 8-bit) | Cách biểu diễn lượng tử hóa dùng 8 bit; ước lượng thô khoảng 1 byte mỗi tham số. | 70B tham số tương ứng khoảng 70 GB trọng số theo phép tính thô. |
| **int4** (số nguyên 4-bit) | Cách biểu diễn lượng tử hóa dùng 4 bit; ước lượng thô khoảng nửa byte mỗi tham số. | 8B tham số tương ứng khoảng 4 GB trọng số theo phép tính thô. |
| **byte** (byte) | Đơn vị dữ liệu gồm 8 bit. | 2 byte cho mỗi tham số 16-bit. |
| **activation** (giá trị kích hoạt) | Giá trị trung gian được tạo ra khi mô hình xử lý dữ liệu. | Huấn luyện cần bộ nhớ cho activation ngoài trọng số. |
| **gradient** (đạo hàm gradient) | Tín hiệu dùng để cập nhật tham số nhằm giảm hàm mất mát. | Gradient làm tăng nhu cầu bộ nhớ khi huấn luyện. |
| **batch size** (kích thước lô) | Số mẫu được xử lý trong một batch. | 1000 mẫu chia batch 4 tạo 250 batch mỗi epoch nếu chia hết. |
| **epoch** (vòng lặp dữ liệu) | Một lượt mô hình đi qua toàn bộ tập huấn luyện. | 4 epoch nghĩa là dữ liệu được lặp qua bốn lượt. |
| **learning rate** (tốc độ học) | Mức độ điều chỉnh tham số trong mỗi cập nhật. | Cấu hình thực hành nêu 0.0002. |
| **Axolotl** | Công cụ được dùng trong quy trình thực hành để chạy cấu hình huấn luyện LLM. | Cấu hình YAML được đưa cho lệnh huấn luyện. |
| **YAML** | Định dạng văn bản có cấu trúc thường dùng để lưu cấu hình. | Có thể khai báo mô hình, dữ liệu và tham số huấn luyện. |
| **Miniconda** | Công cụ quản lý môi trường Python được nêu trong quy trình cài đặt. | Tạo môi trường riêng cho công việc huấn luyện. |
| **CUDA** | Nền tảng tính toán GPU của NVIDIA được phần mềm tương thích sử dụng. | GPU cần hỗ trợ CUDA trong ví dụ phần cứng. |

## 6. Ví dụ minh họa

**Tính bộ nhớ trọng số.** Với float16, mỗi tham số chiếm 2 byte. Tính tay: 8 tỷ × 2 byte = 16 tỷ byte, thường ước lượng khoảng 16 GB. Đây chỉ là bộ nhớ trọng số; huấn luyện còn cần chỗ cho batch, activation và gradient, nên không thể kết luận GPU 24 GB chắc chắn huấn luyện được mọi cấu hình 8B.

**Tính tỷ lệ token trên từ.** Theo thí nghiệm trong khóa, đoạn khoảng 170 từ có khoảng 300 token với LLaMA 3: 300 ÷ 170 ≈ 1,76 token mỗi từ. Với toàn trang cá voi, LLaMA 3 khoảng 21.000 token và Mistral khoảng 26.000 token: 26.000 ÷ 21.000 ≈ 1,24. Đây là phép so sánh các kết quả cụ thể; số token phụ thuộc văn bản và tokenizer, cũng như phiên bản mô hình, thư viện và phần cứng khi đo.

**Chọn ngữ cảnh cho đầu vào và đầu ra.** Nếu chuỗi được giới hạn 1024 token, cần tính tổng token đầu vào và token dự kiến sinh ra trong giới hạn này. Không thể dùng toàn bộ giới hạn cho prompt rồi kỳ vọng mô hình vẫn sinh phần trả lời nằm trong cùng giới hạn. Nếu văn bản dài hơn khả năng mô hình đã được cấu hình, cần chia nhỏ hoặc dùng mô hình/cấu hình có ngữ cảnh phù hợp; không thể mặc định tăng giới hạn sau huấn luyện mà không có điều chỉnh thích hợp.

## 7. Những lỗi thường gặp

- **Độ dài chuỗi và số từ** không giống nhau. Độ dài chuỗi đếm token, và tokenizer quyết định cách chia văn bản.
- **Cửa sổ ngữ cảnh và độ dài đầu vào** thường bị nhầm. Tổng phần đầu vào cùng phần đầu ra cần nằm trong giới hạn của lần xử lý.
- **Bộ nhớ trọng số và tổng VRAM** khác nhau. Huấn luyện còn giữ activation, gradient và dữ liệu batch.
- **Giảm số bit và tăng tốc** không đồng nghĩa. GPU và thư viện có thể tối ưu tốt cho 16-bit hơn 4-bit hoặc 8-bit; chuyển đổi định dạng cũng có chi phí.
- **Token ít hơn và tokenizer tốt hơn cho mọi trường hợp** không phải kết luận chắc chắn. Bộ từ vựng và cách mã hóa ảnh hưởng kết quả, nhưng cần đo trên dữ liệu thực tế.
- **Loss giảm và chất lượng hoàn hảo** không đồng nghĩa. Loss giảm là tín hiệu theo dõi hữu ích; vẫn cần kiểm tra mẫu đầu ra.
- **Batch size và số epoch** trả lời hai câu hỏi khác nhau: batch là số mẫu mỗi lượt cập nhật, epoch là số lượt đi qua tập dữ liệu.

## 8. Câu hỏi ôn tập

### Câu 1

Giả sử một tác vụ chỉ phân loại cảm xúc từ một câu ngắn. Lựa chọn nào hợp lý nhất khi ưu tiên hiệu suất và đầu vào không mất thông tin?

A. Dùng chuỗi ngắn vừa đủ cho câu, vì tác vụ thường không cần ngữ cảnh rộng.  
B. Dùng chuỗi dài nhất có thể, dù phần lớn vị trí không chứa dữ liệu hữu ích.  
C. Chọn chuỗi dài vì mọi tác vụ NLP đều cần theo dõi toàn bộ hội thoại.  
D. Bỏ tokenizer để văn bản được xử lý trực tiếp mà không cần giới hạn độ dài.  

**Đáp án:** A. **Giải thích:** Chuỗi ngắn phù hợp tác vụ đơn giản nếu không cắt mất thông tin cần thiết. B và C bỏ qua chi phí ngữ cảnh không cần dùng; D sai vì mô hình cần văn bản được mã hóa thành token.

### Câu 2

Giả sử một chatbot phải giữ mạch của cuộc hội thoại dài và một hệ thống khác phát hiện ngôn ngữ từ vài từ. Chọn nhiều nhận định phù hợp.

A. Chatbot có thể cần ngữ cảnh dài hơn để giữ thông tin từ các lượt trước.  
B. Phát hiện ngôn ngữ luôn cần toàn bộ lịch sử hội thoại để chính xác.  
C. Chuỗi ngắn có thể phù hợp với phát hiện ngôn ngữ nếu mẫu đủ thông tin.  
D. Chọn chuỗi dài hơn không làm tăng nhu cầu bộ nhớ khi huấn luyện.  

**Đáp án:** A, C. **Giải thích:** Đối thoại nâng cao thường cần giữ ngữ cảnh rộng; phát hiện ngôn ngữ có thể dựa trên đoạn ngắn. B khẳng định quá mức, còn D trái với quan hệ giữa độ dài chuỗi và bộ nhớ.

### Câu 3

Đúng hay sai: Cùng một đoạn văn luôn tạo ra cùng số token với mọi tokenizer.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tokenizer của từng mô hình có bộ từ vựng và cách mã hóa khác nhau, nên số token có thể khác.

### Câu 4

Theo thí nghiệm trong khóa, khoảng 170 từ thành khoảng 300 token với LLaMA 3. Tỷ lệ gần đúng là bao nhiêu token mỗi từ?

A. Khoảng 0,57 token mỗi từ.  
B. Khoảng 1 token mỗi từ, vì một từ luôn bằng một token.  
C. Khoảng 1,76 token mỗi từ, tính bằng 300 chia cho 170.  
D. Khoảng 170 token mỗi từ, vì số từ là mẫu số.  

**Đáp án:** C. **Giải thích:** Tính tay 300 ÷ 170 ≈ 1,76. A đảo phép chia; B giả định sai rằng từ và token luôn tương ứng một-một; D dùng sai tỷ lệ.

### Câu 5

Theo các phép ước lượng dung lượng trọng số, mô hình 8B tham số ở float16 cần khoảng bao nhiêu bộ nhớ?

A. Khoảng 8 GB, vì mỗi tham số cần một byte ở float16.  
B. Khoảng 16 GB, chưa tính phần bộ nhớ phụ trợ khi huấn luyện.  
C. Khoảng 32 GB, vì mỗi tham số cần bốn byte ở mọi định dạng.  
D. Khoảng 4 GB, vì float16 biểu diễn hai tham số trong một byte.  

**Đáp án:** B. **Giải thích:** Float16 dùng 2 byte mỗi tham số, nên 8B × 2 byte ≈ 16 GB. Đây là ước lượng trọng số, không phải tổng VRAM huấn luyện.

### Câu 6

Một mô hình có 70B tham số được lưu ở int8. Theo phép tính dung lượng thô, cần khoảng bao nhiêu bộ nhớ cho trọng số?

A. 140 GB.  
B. 35 GB.  
C. 16 GB.  
D. 70 GB.  

**Đáp án:** D. **Giải thích:** Int8 được ước lượng khoảng 1 byte mỗi tham số, do đó 70B tham số tương ứng khoảng 70 GB. Đây không phải tổng bộ nhớ của một phiên huấn luyện.

### Câu 7

Giả sử một lượt xử lý có giới hạn 1024 token. Prompt đã chiếm 700 token và mô hình cần sinh thêm 400 token. Nhận định nào đúng?

A. Tổng là 1100 token nên vượt giới hạn; cần rút prompt, giảm phần sinh hoặc đổi cách xử lý.  
B. Vẫn vừa vì giới hạn chỉ áp dụng cho prompt đầu vào, không tính phần sinh.  
C. Vẫn vừa vì phần sinh văn bản không được tokenizer đếm thành token.  
D. Chỉ cần chọn batch size nhỏ hơn là tổng token sẽ giảm xuống giới hạn.  

**Đáp án:** A. **Giải thích:** Tính tay 700 + 400 = 1100, lớn hơn 1024. Batch size không làm ngắn chuỗi của từng ví dụ.

### Câu 8

Giả sử một tập có 1000 mẫu và batch size bằng 4. Nếu chia hết, có bao nhiêu bước trong một epoch?

A. 4 bước.  
B. 1000 bước.  
C. 250 bước.  
D. 4000 bước.  

**Đáp án:** C. **Giải thích:** Tính tay 1000 ÷ 4 = 250 batch, tương ứng 250 bước nếu mỗi batch tạo một bước cập nhật.

### Câu 9

Đúng hay sai: Mô hình được huấn luyện với chuỗi 1K mặc nhiên có thể xử lý chuỗi 16K chỉ bằng cách gửi đầu vào dài hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khả năng ngữ cảnh phụ thuộc kiến trúc và cách huấn luyện/cấu hình. Không thể mặc định tăng giới hạn tùy ý bằng cách đưa đầu vào dài hơn.

### Câu 10

Giả sử một người mới muốn thực hành huấn luyện nhỏ, cần thiết lập đơn giản và chưa muốn thuê GPU theo giờ. Lựa chọn nào phù hợp với gợi ý học tập trong module?

A. AWS, vì đây là lựa chọn luôn rẻ nhất và dễ dùng nhất cho người mới.  
B. Google Colab, bắt đầu bằng tài nguyên miễn phí hoặc gói phù hợp nhu cầu.  
C. Vast.ai, vì không cần tự thiết lập hay kiểm tra môi trường.  
D. Lambda Labs, vì mọi người mới đều cần GPU cao cấp cho bài nhỏ.  

**Đáp án:** B. **Giải thích:** Module gợi ý Google Colab cho người mới và thực hành nhỏ. Các lựa chọn còn lại nêu các khẳng định tuyệt đối không được đảm bảo; Vast.ai còn đòi hỏi kỹ thuật thiết lập hơn.

### Câu 11

Giả sử nhóm cần GPU linh hoạt theo giờ, không muốn cam kết dài hạn và muốn có môi trường mẫu. Nền tảng nào được mô tả phù hợp nhất?

A. Google Cloud Platform, vì mọi cấu hình đều không phát sinh chi phí.  
B. Vast.ai, vì hiệu suất luôn ổn định bất kể chủ GPU hay mạng.  
C. Lambda Labs, vì nền tảng này luôn có giá thấp hơn mọi lựa chọn.  
D. RunPod, được nêu là có lựa chọn thuê GPU linh hoạt theo giờ.  

**Đáp án:** D. **Giải thích:** RunPod được mô tả là thuê GPU theo giờ, không ràng buộc lâu dài và có Docker mẫu. Những nhận định tuyệt đối về chi phí hoặc hiệu suất ở các lựa chọn khác không có căn cứ.

### Câu 12

Giả sử một nhóm chọn định dạng số để giảm bộ nhớ trọng số cho suy luận, nhưng vẫn cần lưu ý chất lượng. Nhận định nào đúng?

A. Int4 giảm lượng bộ nhớ ước lượng so với float16, nhưng lượng tử hóa có thể làm giảm độ chính xác.  
B. Float32 luôn chiếm ít bộ nhớ nhất vì biểu diễn chính xác hơn.  
C. Int8 và int4 luôn nhanh hơn float16 trên mọi GPU.  
D. Đổi sang int4 loại bỏ nhu cầu bộ nhớ cho dữ liệu đầu vào.  

**Đáp án:** A. **Giải thích:** Int4 dùng ít bit hơn nên giảm dung lượng trọng số theo ước lượng, nhưng có đánh đổi. Tốc độ tùy phần cứng và phần mềm; đầu vào vẫn cần bộ nhớ.

### Câu 13

Đúng hay sai: Với 8B tham số ở int4, ước lượng thô khoảng 4 GB chỉ mô tả trọng số, không bảo đảm tổng VRAM cần thiết cũng chỉ là 4 GB.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** 4 bit tương đương nửa byte mỗi tham số, nên 8B tham số xấp xỉ 4 GB trọng số. Bộ nhớ thực tế còn phụ thuộc dữ liệu đầu vào, cách triển khai và các phần phụ trợ.

### Câu 14

Giả sử cấu hình Axolotl dùng tập prompt–completion, mô hình TinyLLaMA, bf16, 4 epoch và learning rate 0.0002. Mô tả nào diễn giải đúng cấu hình này?

A. Mỗi epoch chỉ xử lý một mẫu; learning rate là số token đầu vào.  
B. bf16 là tên tập dữ liệu, còn 4 epoch là số GPU cần dùng.  
C. Dữ liệu ghép prompt với completion; epoch là lượt đi qua tập, còn learning rate điều khiển mức cập nhật.  
D. Axolotl tự đảm bảo loss giảm và truyện sinh ra luôn đúng cấu trúc.  

**Đáp án:** C. **Giải thích:** Prompt–completion xác định dạng cặp đầu vào/đầu ra; epoch và learning rate là hai khái niệm huấn luyện riêng. Cấu hình không bảo đảm kết quả hoàn hảo.

### Câu 15

Giả sử một cấu hình cài Python không tương thích với thư viện cần dùng, sau đó GPU báo hết bộ nhớ khi huấn luyện. Nên xử lý theo hướng nào?

A. Bỏ qua môi trường Python vì lỗi hết bộ nhớ chỉ do dữ liệu.  
B. Kiểm tra môi trường và tính tương thích trước; sau đó xem lại độ dài chuỗi, batch, trọng số và bộ nhớ phụ trợ.  
C. Tăng learning rate để mô hình giải phóng VRAM nhanh hơn.  
D. Giảm tokenizer vocabulary size bằng cách sửa trực tiếp trọng số mô hình.  

**Đáp án:** B. **Giải thích:** Môi trường phần mềm cần được cài tương thích, còn hết bộ nhớ có thể liên quan mô hình, chuỗi, batch và trạng thái huấn luyện. Learning rate không phải cách xử lý VRAM.

### Câu 16

Nêu hai thành phần ngoài trọng số có thể làm tăng nhu cầu bộ nhớ khi huấn luyện LLM.

**Đáp án:** Có thể kể activation và gradient. Dữ liệu batch và độ dài chuỗi cũng ảnh hưởng lượng bộ nhớ cần dùng.

### Câu 17

Nêu hai bước kiểm tra mô hình sau khi huấn luyện bằng cấu hình Axolotl.

**Đáp án:** Nạp mô hình đã fine-tune từ thư mục đầu ra và thử với prompt phù hợp. Sau đó đọc thủ công kết quả, kiểm tra mô hình có tiếp nhận prompt và sinh nội dung có cấu trúc hợp lý hay không.

## 9. Tóm tắt kiến thức

- Chọn độ dài chuỗi theo ngữ cảnh cần giữ; chuỗi dài tăng nhu cầu bộ nhớ và có thể làm huấn luyện chậm hơn.
- Tokenizer khác nhau có thể mã hóa cùng văn bản thành số token khác nhau; phải đo trên dữ liệu thật.
- Dung lượng trọng số chỉ là một phần tổng VRAM; huấn luyện cần chỗ cho batch, activation và gradient.
- Float16 và bf16 dùng 2 byte mỗi tham số; int8 và int4 giảm dung lượng ước lượng nhưng có đánh đổi.
- GPU và nền tảng cần được chọn theo mục tiêu, ngân sách và khả năng thiết lập môi trường.
- Quy trình cơ bản gồm cấu hình dữ liệu/mô hình, chạy huấn luyện, theo dõi loss và kiểm tra đầu ra thủ công.

## 10. Bài học tiếp theo

Tiếp tục với [Giới hạn thực tế khi huấn luyện trên GPU phổ thông](../06-huan-luyen-hieu-qua-voi-lora/01-gioi-han-thuc-te-khi-huan-luyen-tren-gpu-pho-thong.md) để xem xét kỹ hơn các giới hạn bộ nhớ và tính toán trước khi chuyển sang PEFT và LoRA.
