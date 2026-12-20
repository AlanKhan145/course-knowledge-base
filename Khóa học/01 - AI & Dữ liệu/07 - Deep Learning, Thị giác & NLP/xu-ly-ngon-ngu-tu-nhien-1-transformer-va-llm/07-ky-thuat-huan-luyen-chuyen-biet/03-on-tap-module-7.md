---
id: "nlp-1--41"
title: "Ôn tập Module 7: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa kỹ thuật lượng tử hóa, QLoRA, huấn luyện theo nhiệm vụ và Flash Attention 2 để giải thích và chọn cách xử lý phù hợp."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "qlora", "flash-attention"]
objectives:
  - "Giải thích vai trò của lượng tử hóa 8-bit, 4-bit và QLoRA."
  - "Phân biệt train_on_inputs với train on outputs only trong huấn luyện theo nhiệm vụ."
  - "Mô tả cách Flash Attention 2 giúp xử lý attention hiệu quả hơn."
  - "Vận dụng phép tính bộ nhớ và số ô attention để phân tích tình huống huấn luyện."
prerequisites:
  - "Huấn luyện theo nhiệm vụ và Flash Attention 2"
assessment: true
---

# Ôn tập Module 7: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này tập trung vào cách giảm áp lực bộ nhớ khi tinh chỉnh mô hình lớn và cách làm cho mục tiêu huấn luyện khớp với tác vụ. Bài ôn giúp bạn nối lượng tử hóa, QLoRA, train on outputs only và Flash Attention 2 với những tình huống cụ thể.

## 1. Tổng quan

Trong module này, bạn đã gặp các kỹ thuật giải quyết ba nút thắt thường thấy khi huấn luyện mô hình ngôn ngữ lớn: trọng số chiếm nhiều bộ nhớ, mục tiêu tính loss chưa đúng phần cần học, và chuỗi dài khiến attention tốn tài nguyên. Lượng tử hóa biểu diễn trọng số bằng ít bit hơn; QLoRA kết hợp trọng số lượng tử hóa với adapter LoRA; huấn luyện chỉ trên đầu ra giúp mô hình tập trung vào câu trả lời; Flash Attention 2 tối ưu cách tính attention và truyền dữ liệu.

Các con số dưới đây là phép quy đổi dung lượng thô theo số bit mỗi tham số hoặc kết quả thí nghiệm được nêu trong khóa. Bộ nhớ thực tế còn phụ thuộc cách lưu, metadata, phần đệm, trạng thái huấn luyện, mô hình, phiên bản thư viện và phần cứng. Vì vậy không nên xem phép tính thô như dự báo chính xác mức VRAM đủ dùng.

## 2. Mục tiêu học tập

- [ ] Giải thích lượng tử hóa 8-bit, 4-bit, double quantization và QLoRA.
- [ ] So sánh train_on_inputs với train on outputs only trong dữ liệu hỏi đáp.
- [ ] Mô tả độ phức tạp attention và lợi ích thực tế của Flash Attention 2.
- [ ] Tính tay dung lượng trọng số và tỷ lệ token được tính loss trong ví dụ.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Huấn luyện 8-bit và 4-bit với QLoRA](./01-huan-luyen-8-bit-va-4-bit-voi-qlora.md) để ôn lượng tử hóa và adapter. Sau đó xem [Huấn luyện theo nhiệm vụ và Flash Attention 2](./02-huan-luyen-theo-nhiem-vu-va-flash-attention-2.md) về dữ liệu hỏi đáp, mặt nạ loss và chuỗi dài. Đây cũng là bài ngay trước bài ôn này.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Trọng số lớn"] --> B["Lượng tử hóa 8-bit hoặc 4-bit"]
 B --> C["QLoRA và adapter LoRA"]
 D["Dữ liệu hỏi đáp"] --> E["Chỉ tính loss trên câu trả lời"]
 F["Chuỗi dài"] --> G["Attention O(n²)"]
 G --> H["Flash Attention 2"]
 C --> I["Huấn luyện tiết kiệm tài nguyên"]
 E --> I
 H --> I
```

Lượng tử hóa giảm số bit dùng để biểu diễn trọng số, còn LoRA giảm số tham số cần cập nhật. QLoRA kết hợp hai ý tưởng này để tinh chỉnh với bộ nhớ thấp hơn. Trong tác vụ hỏi đáp, câu hỏi và ngữ cảnh là điều kiện đầu vào; nếu muốn mô hình học trả lời, có thể chỉ tính loss trên phần câu trả lời. Khi chiều dài chuỗi tăng, số cặp vị trí mà attention xử lý tăng theo bình phương độ dài; Flash Attention 2 cải thiện cách thực thi phép tính đó.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **load_in_8bit** (nạp trọng số 8-bit) | Tùy chọn nạp trọng số ở biểu diễn 8-bit để giảm đáng kể dung lượng trọng số so với biểu diễn 16/32-bit. | Nạp mô hình 14B bằng 8-bit. |
| **load_in_4bit** (nạp trọng số 4-bit) | Tùy chọn nạp trọng số ở biểu diễn 4-bit, giảm dung lượng hơn nữa, thường dùng trong quy trình QLoRA. | Thử cấu hình 4-bit khi 8-bit vẫn vượt VRAM. |
| **quantization** (lượng tử hóa) | Ánh xạ giá trị trọng số sang biểu diễn có ít bit hơn; tiết kiệm bộ nhớ nhưng có thể tạo sai số xấp xỉ. | Chuyển trọng số 16-bit sang biểu diễn 4-bit. |
| **double quantization** (lượng tử hóa kép) | Lượng tử hóa thêm các hằng số/giá trị phụ trợ dùng trong lượng tử hóa, nhằm giảm phần bộ nhớ phụ. Không nên hiểu đơn giản rằng mọi trọng số luôn lần lượt qua hai kiểu bit cố định. | Một kỹ thuật đi cùng quy trình QLoRA 4-bit. |
| **QLoRA** (LoRA lượng tử hóa) | Cách tinh chỉnh giữ mô hình nền ở dạng lượng tử hóa và cập nhật các adapter LoRA, thay vì cập nhật toàn bộ trọng số nền. | Tinh chỉnh Gemma 27B với trọng số 4-bit và adapter. |
| **SQuAD** (bộ dữ liệu hỏi đáp Stanford) | Tập dữ liệu hỏi đáp đọc hiểu, trong đó có đoạn văn ngữ cảnh, câu hỏi và câu trả lời. | Đưa đoạn văn và câu hỏi vào để mô hình tạo câu trả lời. |
| **parquet** (định dạng lưu dữ liệu cột) | Định dạng tệp dữ liệu dạng cột có thể dùng để lưu bảng dữ liệu đã chuẩn bị. | Lưu các mẫu hỏi đáp sau khi xử lý bằng pandas. |
| **train on outputs only** (chỉ huấn luyện trên đầu ra) | Chỉ tính hàm mất mát trên phần văn bản mục tiêu mà mô hình cần sinh, chẳng hạn câu trả lời. | Không tính loss trên context và question. |
| **train_on_inputs** (huấn luyện trên đầu vào) | Cấu hình quyết định phần đầu vào có tham gia tính loss hay không; khi bật theo cách tính trên cả chuỗi, mô hình cũng bị phạt theo token prompt. | Tắt để bỏ loss trên prompt trong thiết lập chỉ học câu trả lời. |
| **overfitting** (quá khớp) | Mô hình bám quá sát các mẫu huấn luyện, kể cả chi tiết không cần thiết, nên có thể khái quát kém. | Học thuộc dạng câu hỏi thay vì học cách trả lời có căn cứ. |
| **Flash Attention 2** (attention nhanh phiên bản 2) | Cách triển khai attention tối ưu phép tính và luồng dữ liệu, giúp giảm truy cập bộ nhớ trung gian và thường tăng tốc. | Bật khi huấn luyện với chuỗi dài được hỗ trợ. |
| **attention O(n²)** (attention bậc hai) | Với attention đầy đủ, số tương tác giữa vị trí tăng xấp xỉ theo bình phương số token n. | Gấp đôi độ dài thì số ô ma trận tăng bốn lần. |
| **VRAM** (bộ nhớ GPU) | Bộ nhớ trên GPU chứa trọng số, kích hoạt, trạng thái và dữ liệu cần cho phép tính. | Trọng số vừa đủ không đảm bảo còn VRAM cho phần huấn luyện. |
| **cache miss** (trượt bộ nhớ đệm) | Tình huống dữ liệu cần dùng không có sẵn trong bộ nhớ đệm gần, khiến phải lấy từ cấp bộ nhớ khác chậm hơn. | Giảm luân chuyển dữ liệu có thể hạn chế thời gian chờ. |

## 6. Ví dụ minh họa

**Câu về dung lượng trọng số:** với mô hình 14B, giả sử mỗi tham số được lưu thô bằng 16 bit, phép tính là 14 tỷ × 16 ÷ 8 = 28 tỷ byte, tức xấp xỉ 28 GB theo cách quy ước thập phân trong ví dụ. Với 8 bit là 14 GB; với 4 bit là 7 GB. Trong đề, đây là phép tính dung lượng trọng số lý tưởng, chưa cộng chi phí khác. Vì vậy không thể kết luận chắc chắn rằng 7 GB VRAM đủ để huấn luyện.

**Câu về attention:** nếu độ dài tăng từ 8.000 lên 16.000 token, tỉ số số ô là (16.000 ÷ 8.000)² = 2² = 4. Đáp án là gấp bốn lần số ô, không phải gấp đôi: độ dài gấp đôi nhưng mỗi vị trí có thêm nhiều tương tác với các vị trí khác.

**Câu về loss:** nếu chuỗi có 310 token, trong đó 10 token thuộc câu trả lời, tỷ lệ token được tính loss là 10 ÷ 310 × 100% ≈ 3,23% (tính tay). Phần còn lại là prompt/ngữ cảnh trong ví dụ. Tắt tính loss trên đầu vào khiến mục tiêu tập trung vào câu trả lời; điều đó không có nghĩa mô hình không đọc đầu vào khi dự đoán.

## 7. Những lỗi thường gặp

- **8-bit và 4-bit:** cả hai đều là biểu diễn ít bit hơn, nhưng 4-bit có dung lượng trọng số thô thấp hơn nữa; đổi lại lựa chọn này có thể có đánh đổi về độ chính xác và yêu cầu hỗ trợ phù hợp.
- **Lượng tử hóa và LoRA:** lượng tử hóa nén cách lưu trọng số; LoRA thêm các ma trận hạng thấp được huấn luyện. QLoRA kết hợp chúng.
- **train_on_inputs và train on outputs only:** đầu vào vẫn cần thiết làm điều kiện để trả lời. Chỉ bỏ loss trên đầu vào không có nghĩa bỏ prompt khỏi chuỗi.
- **Dung lượng trọng số và VRAM cần thiết:** trọng số chỉ là một phần bộ nhớ huấn luyện. Kích hoạt, gradient và trạng thái tối ưu hóa cũng cần chỗ.
- **Độ dài và chi phí attention:** tăng gấp đôi token làm số ô attention đầy đủ tăng xấp xỉ bốn lần. Flash Attention 2 cải thiện thực thi, không biến độ phức tạp thành tuyến tính.
- **Kết quả thí nghiệm và bảo đảm chung:** mức tiết kiệm/tăng tốc được nêu trong khóa phụ thuộc mô hình, thư viện và phần cứng, không phải cam kết cho mọi cấu hình.

## 8. Câu hỏi ôn tập

### Câu 1

Với mô hình 14B, nếu chỉ tính dung lượng trọng số thô ở 16 bit theo phép quy đổi của ví dụ, ước lượng nào phù hợp?

A. 28 GB  
B. 14 GB  
C. 7 GB  
D. 56 GB  

**Đáp án:** A. **Giải thích:** 14 tỷ tham số × 16 bit ÷ 8 xấp xỉ 28 GB. 14 GB tương ứng 8 bit, 7 GB tương ứng 4 bit, còn 56 GB là gấp đôi ước lượng 16-bit.

### Câu 2

Đổi trọng số mô hình 14B từ 16-bit sang 8-bit cho dung lượng trọng số thô ước lượng nào?

A. 7 GB  
B. 14 GB  
C. 28 GB  
D. 42 GB  

**Đáp án:** B. **Giải thích:** 8 bit bằng một byte mỗi tham số, nên 14 tỷ tham số tương ứng khoảng 14 GB thập phân. 7 GB là mức 4-bit, 28 GB là mức 16-bit; 42 GB không khớp phép quy đổi.

### Câu 3

Theo phép quy đổi dung lượng thô của ví dụ, trọng số mô hình 27B ở 4-bit chiếm khoảng bao nhiêu?

A. 54 GB  
B. 27 GB  
C. 13,5 GB  
D. 6,75 GB  

**Đáp án:** C. **Giải thích:** 27 tỷ tham số × 4 bit ÷ 8 = 13,5 tỷ byte, xấp xỉ 13,5 GB. Các mức 54 GB và 27 GB lần lượt tương ứng 16-bit và 8-bit; 6,75 GB là một nửa mức 4-bit.

### Câu 4

Khi độ dài chuỗi tăng từ 8.000 lên 16.000 token, số ô của ma trận attention đầy đủ tăng xấp xỉ bao nhiêu lần?

A. 2 lần  
B. 8 lần  
C. Không đổi vì chỉ đổi cách lưu token  
D. 4 lần  

**Đáp án:** D. **Giải thích:** Số ô tỉ lệ với n². Độ dài gấp đôi nên số ô gấp 2² = 4 lần. Không phải 2 hay 8 lần.

### Câu 5

Một chuỗi có 310 token, trong đó 10 token là câu trả lời. Nếu chỉ tính loss trên câu trả lời, khoảng bao nhiêu phần trăm token của chuỗi được tính loss?

A. Khoảng 3,23%  
B. Khoảng 10%  
C. Khoảng 31%  
D. Khoảng 96,77%  

**Đáp án:** A. **Giải thích:** Tính tay: 10 ÷ 310 × 100% ≈ 3,23%. 10% không phải tỷ lệ của tổng 310; khoảng 31% và 96,77% cũng không đúng phép chia này.

### Câu 6

Giả sử một nhóm muốn tinh chỉnh Gemma 27B trên GPU 24GB và cấu hình 8-bit vẫn thiếu bộ nhớ. Hướng tiếp cận nào phù hợp nhất với kỹ thuật đã học?

A. Tăng sequence length để bù thiếu VRAM, vẫn giữ 8-bit  
B. Dùng load_in_4bit cùng QLoRA để giữ trọng số nền lượng tử hóa và huấn luyện adapter  
C. Tính loss trên mọi token để giảm dung lượng trọng số  
D. Chuyển dữ liệu sang parquet vì định dạng tệp sẽ nén trọng số mô hình  

**Đáp án:** B. **Giải thích:** QLoRA với trọng số 4-bit là hướng được dùng trong tình huống này; theo thí nghiệm trong khóa, Gemma 27B được huấn luyện trên GPU 24GB với cấu hình đó. Tăng độ dài thường làm áp lực bộ nhớ nặng hơn; loss không quyết định kích thước trọng số; parquet lưu dữ liệu, không lượng tử hóa mô hình. Kết quả thực tế phụ thuộc mô hình, phiên bản thư viện và phần cứng.

### Câu 7

Giả sử mô hình học cách lặp lại câu hỏi thay vì tạo câu trả lời ngắn. Điều chỉnh nào nhắm trực tiếp vào mục tiêu loss?

A. Bật load_in_8bit để mọi token prompt bị bỏ qua tự động  
B. Tăng số token của câu hỏi trong mỗi mẫu  
C. Tắt train_on_inputs để chỉ tính loss trên phần câu trả lời  
D. Lưu lại dữ liệu ở định dạng parquet mà không đổi mặt nạ loss  

**Đáp án:** C. **Giải thích:** Tắt train_on_inputs trong thiết lập phù hợp để chỉ học trên đầu ra sẽ tránh phạt mô hình vì token prompt. Lượng tử hóa và định dạng lưu không tự thay đổi vùng tính loss; kéo dài câu hỏi còn có thể khiến prompt chiếm tỷ trọng lớn hơn.

### Câu 8

Giả sử một chuỗi dài làm huấn luyện hết VRAM. Bạn cần tối ưu triển khai phép tính attention mà không giả định rằng độ phức tạp của attention biến mất. Nên xem xét gì?

A. Lưu dữ liệu hỏi đáp trong parquet, vì parquet làm ma trận attention nhỏ hơn  
B. Bật train_on_inputs, vì tính loss trên prompt giảm số tương tác attention  
C. Dùng 8-bit thay cho mọi biện pháp khác, vì nó làm số ô attention giảm theo n  
D. Dùng Flash Attention 2 nếu cấu hình hỗ trợ, đồng thời cân nhắc độ dài và các giới hạn bộ nhớ khác  

**Đáp án:** D. **Giải thích:** Flash Attention 2 tối ưu phép tính và luồng dữ liệu, có thể giảm bộ nhớ trung gian và tăng tốc. Nó không đổi quan hệ bậc hai của attention đầy đủ. Parquet và train_on_inputs không làm số ô attention nhỏ đi; lượng tử hóa trọng số cũng không thay đổi trực tiếp số cặp vị trí.

### Câu 9

Đúng hay sai: Với attention đầy đủ, tăng độ dài chuỗi gấp đôi làm số tương tác vị trí tăng xấp xỉ gấp bốn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Số tương tác tỉ lệ xấp xỉ n², nên (2n)² = 4n². Đây là quy luật về số ô, không phải khẳng định thời gian chạy thực tế luôn chính xác gấp bốn.

### Câu 10

Đúng hay sai: Khi chỉ tính loss trên câu trả lời, mô hình không cần nhận câu hỏi hoặc ngữ cảnh làm đầu vào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Câu hỏi và ngữ cảnh vẫn là điều kiện đầu vào để mô hình tạo câu trả lời. Cấu hình chỉ thay đổi token nào đóng góp vào hàm mất mát.

### Câu 11

Chọn tất cả phát biểu đúng về QLoRA và lượng tử hóa (chọn nhiều).

A. QLoRA giữ mô hình nền lượng tử hóa và cập nhật adapter LoRA  
B. QLoRA đòi hỏi cập nhật toàn bộ trọng số nền ở độ chính xác đầy đủ  
C. Biểu diễn 4-bit có dung lượng trọng số thô thấp hơn 8-bit cho cùng số tham số  
D. Lượng tử hóa bảo đảm không có sai số và kết quả không phụ thuộc phần cứng  

**Đáp án:** A, C. **Giải thích:** QLoRA kết hợp trọng số nền lượng tử hóa với adapter được huấn luyện; 4-bit dùng ít bit hơn 8-bit. Nó không cập nhật toàn bộ trọng số nền theo cách nêu ở B và lượng tử hóa có thể xấp xỉ, không bảo đảm hoàn toàn không sai số.

### Câu 12

Chọn tất cả mô tả phù hợp với Flash Attention 2 (chọn nhiều).

A. Tối ưu luồng dữ liệu giữa các cấp bộ nhớ  
B. Làm độ phức tạp attention đầy đủ từ O(n²) thành O(n) trong mọi trường hợp  
C. Có thể giảm truy cập dữ liệu trung gian và cache miss  
D. Theo thí nghiệm trong khóa, bật cấu hình tương ứng giảm khoảng 1GB VRAM và tăng tốc 10–12%; kết quả phụ thuộc mô hình, thư viện và phần cứng  

**Đáp án:** A, C, D. **Giải thích:** Các mô tả A và C nói về tối ưu thực thi. Mức giảm khoảng 1GB VRAM và tăng tốc 10–12% là kết quả được nêu theo thí nghiệm trong khóa, không phải bảo đảm phổ quát. Flash Attention 2 không làm độ phức tạp lý thuyết của attention đầy đủ thành O(n).

### Câu 13

Đúng hay sai: Dung lượng trọng số 4-bit tính thô là toàn bộ lượng VRAM cần thiết để huấn luyện mô hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Còn có thể cần bộ nhớ cho kích hoạt, gradient, trạng thái tối ưu hóa và vùng đệm. Phép tính thô chỉ ước lượng phần trọng số.

### Câu 14

Giả sử một nhóm chuẩn bị các mẫu SQuAD gồm context, question và answer bằng pandas, rồi lưu thành parquet. Mỗi thành phần có vai trò gì trong tác vụ hỏi đáp?

**Đáp án:** Context cung cấp thông tin, question nêu điều cần trả lời, còn answer là đầu ra mục tiêu. Parquet là định dạng lưu bảng dữ liệu đã chuẩn bị, không phải thuật toán huấn luyện.

### Câu 15

Nêu ngắn gọn điểm khác nhau giữa load_in_8bit và load_in_4bit, và vì sao không thể chỉ nhìn dung lượng trọng số để quyết định GPU có đủ hay không.

**Đáp án:** 4-bit biểu diễn mỗi trọng số bằng ít bit hơn 8-bit nên dung lượng trọng số thô thấp hơn. Tuy nhiên, huấn luyện còn cần chỗ cho kích hoạt và các trạng thái khác; hỗ trợ phần cứng, thư viện và cấu hình cũng ảnh hưởng kết quả.

### Câu 16

Trong một thiết lập SQuAD, prompt gồm context và question còn mục tiêu là answer. Vì sao chỉ tính loss trên answer có thể phù hợp hơn tính loss trên toàn chuỗi?

**Đáp án:** Mục tiêu tác vụ là tạo câu trả lời dựa trên context và question. Bỏ loss trên prompt tránh yêu cầu mô hình dự đoán lại phần điều kiện đầu vào, nhờ đó mục tiêu huấn luyện bám sát đầu ra cần sinh hơn.

## 9. Tóm tắt kiến thức

- Lượng tử hóa 8-bit và 4-bit giảm dung lượng trọng số thô; 4-bit dùng ít bit hơn, nhưng không xóa mọi chi phí bộ nhớ.
- QLoRA giữ trọng số nền lượng tử hóa và huấn luyện adapter LoRA để tinh chỉnh tiết kiệm bộ nhớ.
- SQuAD đặt mô hình vào tình huống đọc đoạn văn, nhận câu hỏi và sinh câu trả lời; dữ liệu có thể được chuẩn bị bằng pandas và lưu parquet.
- Chỉ tính loss trên đầu ra giúp mục tiêu huấn luyện tập trung vào câu trả lời, trong khi đầu vào vẫn cung cấp ngữ cảnh.
- Attention đầy đủ có số tương tác tăng xấp xỉ theo bình phương độ dài chuỗi.
- Flash Attention 2 tối ưu cách tính và di chuyển dữ liệu; mức tiết kiệm thực tế phụ thuộc cấu hình.

## 10. Bài học tiếp theo

Tiếp tục với [Mở rộng quy mô huấn luyện và DeepSpeed ZeRO](../08-huan-luyen-quy-mo-lon/01-mo-rong-quy-mo-huan-luyen-va-deepspeed-zero.md) để tìm hiểu cách phân chia trạng thái huấn luyện khi mở rộng sang nhiều GPU.
