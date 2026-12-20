---
id: "nlp-1--38"
title: "Ôn tập Module 6: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa PEFT, LoRA và các kỹ thuật quản lý bộ nhớ, rồi vận dụng chúng để chẩn đoán cấu hình huấn luyện."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "lora", "peft"]
objectives:
  - "Giải thích vai trò của PEFT, LoRA và các siêu tham số chính."
  - "So sánh batch size, tích lũy gradient và gradient checkpointing."
  - "Tính bộ nhớ, số tham số LoRA và batch hiệu quả từ cấu hình cho trước."
  - "Vận dụng quy trình kiểm tra adapter, prompt và lỗi huấn luyện."
prerequisites:
  - "Hợp nhất adapter, kiểm thử và sửa lỗi huấn luyện LoRA"
assessment: true
---

# Ôn tập Module 6: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Module này chỉ ra vì sao tinh chỉnh toàn phần thường vượt quá bộ nhớ GPU phổ thông, rồi giới thiệu LoRA và các cách quản lý bộ nhớ.
> Bài ôn giúp bạn chọn kỹ thuật phù hợp, kiểm tra kết quả và giải thích các đánh đổi thay vì chỉ nhìn vào một con số loss.

## 1. Tổng quan

Module bắt đầu từ giới hạn thực tế: một mô hình lớn cần chỗ cho trọng số, gradient, trạng thái tối ưu hóa và dữ liệu đang xử lý. Giảm batch size và độ dài chuỗi có thể giúp, nhưng đôi khi vẫn không đủ và còn làm giảm lượng thông tin mỗi bước.

**PEFT** (tinh chỉnh hiệu quả tham số) chỉ cập nhật một phần nhỏ tham số. **LoRA** là một cách PEFT: thêm các ma trận hạng thấp vào một số lớp, giữ nguyên trọng số nền trong quá trình tinh chỉnh, rồi lưu phần adapter riêng. Batch size, tích lũy gradient và gradient checkpointing xử lý các khía cạnh bộ nhớ khác nhau; chúng có thể được kết hợp.

Cuối module chuyển từ cấu hình sang đánh giá: kiểm tra adapter, hợp nhất với mô hình gốc khi cần, dùng prompt rõ ràng và xem đầu ra. Loss giảm là tín hiệu hữu ích nhưng không thay cho việc đọc và đánh giá kết quả thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao huấn luyện toàn phần tiêu tốn nhiều bộ nhớ.
- [ ] So sánh LoRA, tích lũy gradient và gradient checkpointing.
- [ ] Tính các đại lượng cấu hình LoRA và batch hiệu quả.
- [ ] Chẩn đoán lỗi tokenizer, thiếu bộ nhớ và hướng dẫn đầu vào chưa rõ.

## 3. Kiến thức cần chuẩn bị

- [Giới hạn thực tế khi huấn luyện trên GPU phổ thông](./01-gioi-han-thuc-te-khi-huan-luyen-tren-gpu-pho-thong.md)
- [PEFT và LoRA: tinh chỉnh hiệu quả tham số](./02-peft-va-lora-tinh-chinh-hieu-qua-tham-so.md)
- [Quản lý bộ nhớ dữ liệu: batch size và sequence length](./03-quan-ly-bo-nho-batch-size-va-sequence-length.md)
- [Tích lũy gradient và gradient checkpointing](./04-tich-luy-gradient-va-gradient-checkpointing.md)
- [LoRA thực hành: huấn luyện mô hình 8B trên GPU 24 GB](./05-lora-thuc-hanh-tren-mo-hinh-8b.md)
- [Hợp nhất adapter, kiểm thử và sửa lỗi huấn luyện LoRA](./06-hop-nhat-adapter-va-sua-loi-huan-luyen.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Giới hạn bộ nhớ"] --> B["PEFT và LoRA"]
B --> C["Rank và target modules"]
A --> D["Batch size và chuỗi"]
D --> E["Tích lũy gradient"]
A --> F["Gradient checkpointing"]
B --> G["Adapter"]
G --> H["Hợp nhất và đánh giá"]
H --> I["Prompt và loss"]
```

Bộ nhớ là vấn đề dẫn đường: trọng số chỉ là một phần của chi phí huấn luyện. LoRA giảm số tham số cần cập nhật, còn tích lũy gradient cho phép xử lý các lô nhỏ trước khi cập nhật. Checkpointing đổi thêm phép tính lấy bớt bộ nhớ activation. Sau huấn luyện, adapter có thể dùng riêng cùng mô hình nền hoặc được hợp nhất; đầu ra cần được đánh giá trong đúng ngữ cảnh prompt.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **PEFT** (tinh chỉnh hiệu quả tham số) | Cách tinh chỉnh chỉ một phần tham số, nhằm giảm tài nguyên so với cập nhật toàn bộ mô hình. | LoRA là một phương pháp PEFT. |
| **LoRA** (thích nghi hạng thấp) | Thêm các ma trận nhỏ vào lớp của mô hình và huấn luyện các ma trận đó thay vì cập nhật toàn bộ trọng số nền. | Adapter chứa phần điều chỉnh LoRA. |
| **rank** (cấp bậc) | Kích thước hạng điều khiển độ linh hoạt và số tham số của ma trận LoRA; rank cao thường tốn thêm bộ nhớ. | Rank 8 tiết kiệm hơn rank 32. |
| **alpha** (hệ số alpha) | Hệ số điều chỉnh ảnh hưởng của nhánh LoRA. | Cấu hình có thể đặt alpha cùng rank. |
| **dropout** (tỷ lệ bỏ ngẫu nhiên) | Kỹ thuật bỏ ngẫu nhiên một phần hoạt động khi huấn luyện để hạn chế quá khớp. | Đặt dropout trong cấu hình LoRA. |
| **target modules** (mô-đun đích) | Các lớp được chọn để gắn các ma trận LoRA. | Chọn các lớp tuyến tính phù hợp. |
| **adapter** (bộ điều chỉnh) | Phần tham số được học thêm, có thể lưu riêng với mô hình nền. | Tệp adapter không phải toàn bộ trọng số mô hình. |
| **adapter merging** (hợp nhất adapter) | Kết hợp phần điều chỉnh với trọng số mô hình gốc để tạo mô hình đã tinh chỉnh đầy đủ. | Hợp nhất rồi kiểm tra bằng cùng prompt. |
| **gradient** (độ dốc) | Tín hiệu cho biết tham số nên thay đổi theo hướng nào để giảm hàm mất mát. | Gradient được tính trong bước lan truyền ngược. |
| **trạng thái tối ưu hóa** (optimizer states) | Các giá trị mà bộ tối ưu lưu để cập nhật tham số qua các bước. | Adam lưu trạng thái cho tham số. |
| **activation** (giá trị kích hoạt) | Giá trị trung gian do các lớp tạo ra trong lượt truyền xuôi; thường cần cho lan truyền ngược. | Checkpointing tính lại một số activation. |
| **batch size** (kích thước lô) | Số mẫu xử lý trước một lần cập nhật tham số. | Batch size 4 xử lý bốn mẫu mỗi bước cập nhật. |
| **micro-batch** (lô vi mô) | Một phần nhỏ của batch lớn, được xử lý riêng để giảm bộ nhớ đỉnh. | Micro-batch 1 có thể tích lũy nhiều lần. |
| **gradient accumulation** (tích lũy gradient) | Cộng dồn gradient của nhiều micro-batch rồi mới cập nhật tham số. | Bốn micro-batch tạo batch hiệu quả lớn hơn. |
| **batch hiệu quả** (effective batch) | Tổng số mẫu tương đương được dùng để tạo một lần cập nhật, tính từ batch mỗi thiết bị, số thiết bị và bước tích lũy. | 1 × 16 × 4 = 64. |
| **gradient checkpointing** (lưu điểm kiểm tra gradient) | Chỉ lưu có chọn lọc một số activation và tính lại phần còn lại khi cần trong lan truyền ngược. | Giảm bộ nhớ nhưng tăng tính toán. |
| **system prompt** (lời nhắc hệ thống) | Chỉ dẫn định vai trò hoặc cách phản hồi cho mô hình trong đầu vào. | Nêu rõ mô hình cần kể chuyện. |
| **loss** (hàm mất mát) | Đại lượng đo sai lệch mà quá trình huấn luyện cố gắng giảm. | Loss giảm chưa đủ chứng minh đầu ra hữu ích. |
| **out of memory** (hết bộ nhớ) | Lỗi xảy ra khi nhu cầu bộ nhớ vượt dung lượng khả dụng. | Batch lớn có thể gây lỗi ngay khi chạy. |

## 6. Ví dụ minh họa

**Câu tính bộ nhớ:** Với mô hình có N = 8 tỉ tham số, ước lượng trong module là khoảng 8N đến 12N byte. Thay N bằng 8, ta có 64 đến 96 GB theo cách tính đơn giản của tài liệu khóa học. Đây là ước lượng, không phải cam kết về bộ nhớ thực tế: kiểu số, thư viện, kiến trúc, activation và phần cứng đều ảnh hưởng.

**Câu đếm tham số LoRA:** Với ma trận 4096 × 4096 và rank 8, hai ma trận hạng thấp có tổng số phần tử 4096 × 8 + 8 × 4096 = 65.536. Tỷ lệ trên ma trận gốc là 65.536 / (4096 × 4096), xấp xỉ 0,39%. Phép tính này minh họa một ma trận; tổng số tham số thực tế phụ thuộc số lớp được gắn LoRA. Không nên nhầm tỷ lệ của ví dụ này với tỷ lệ của toàn bộ mô hình.

**Câu chọn kỹ thuật:** Nếu bộ nhớ activation là nút thắt nhưng thời gian có thể tăng, checkpointing phù hợp vì nó tính lại activation. Nếu muốn batch hiệu quả lớn hơn mà mỗi lượt vẫn vừa bộ nhớ, dùng tích lũy gradient. Nếu muốn giảm số tham số được huấn luyện, dùng LoRA. Các kỹ thuật giải quyết những phần khác nhau của vấn đề và có thể phối hợp.

> [!TIP] Cách tính nhanh
> Tính riêng từng yếu tố trước khi chọn cấu hình. Batch hiệu quả bằng batch mỗi thiết bị × số thiết bị × số bước tích lũy. Muốn giảm lỗi bộ nhớ, hãy xác định phần gây áp lực: tham số huấn luyện, dữ liệu/activation hay trạng thái tối ưu hóa.

## 7. Những lỗi thường gặp

- **LoRA và adapter:** LoRA là phương pháp; adapter là phần tham số được lưu hoặc phân phối. Tệp adapter thường cần mô hình nền tương thích.
- **Huấn luyện và hợp nhất:** Trong huấn luyện, adapter có thể ở riêng. Hợp nhất tạo trọng số mô hình đầy đủ đã kết hợp phần điều chỉnh.
- **Batch size và batch hiệu quả:** Batch size là số mẫu trong một lượt xử lý; batch hiệu quả tính cả tích lũy và số thiết bị.
- **Tích lũy gradient và checkpointing:** Tích lũy giữ gradient giữa các micro-batch; checkpointing giảm activation lưu bằng cách tính lại. Chúng không thay thế lẫn nhau.
- **Sequence length và batch size:** Chuỗi dài thường tăng bộ nhớ mỗi mẫu. Giảm chuỗi có thể bỏ mất ngữ cảnh; giảm batch có thể làm gradient nhiễu hơn.
- **Loss và chất lượng đầu ra:** Loss giảm cho thấy mục tiêu tối ưu đang cải thiện, nhưng cần thử prompt và đọc đầu ra để đánh giá nhiệm vụ.
- **Rank và alpha:** Rank quyết định kích thước ma trận LoRA; alpha điều chỉnh mức ảnh hưởng. Chúng không phải một tham số.
- **Tokenizer và mô hình:** Khi đổi mô hình, tokenizer phải phù hợp với cấu hình mô hình. Lỗi lớp tokenizer có thể do cấu hình thừa kế không tương thích.

## 8. Câu hỏi ôn tập

### Câu 1

Trong ước lượng đơn giản của module, tinh chỉnh toàn phần mô hình 8 tỉ tham số cần khoảng bao nhiêu bộ nhớ cho các thành phần huấn luyện?

A. 8–12 GB vì chỉ tính trọng số  
B. 64–96 GB theo ước lượng 8N–12N byte  
C. 16–32 GB vì gradient không cần lưu  
D. 8 GB nếu dùng một batch duy nhất  

**Đáp án:** B. **Giải thích:** Với N = 8 tỉ, 8N–12N byte tương đương khoảng 64–96 GB theo ước lượng trong khóa. A chỉ gần với cách tính trọng số ở độ chính xác thấp; C bỏ qua nhiều thành phần; D không tính gradient và trạng thái tối ưu hóa.

### Câu 2

Với ma trận 4096 × 4096 và LoRA rank 8, có bao nhiêu phần tử trong hai ma trận hạng thấp, và tỷ lệ gần đúng nào so với ma trận gốc?

A. 65.536 phần tử, xấp xỉ 0,39%  
B. 32.768 phần tử, xấp xỉ 0,20%  
C. 131.072 phần tử, xấp xỉ 0,78%  
D. 4096 phần tử, xấp xỉ 0,02%  

**Đáp án:** A. **Giải thích:** Tính tay: 4096 × 8 + 8 × 4096 = 65.536; chia cho 4096 × 4096 được xấp xỉ 0,39%. B thiếu một ma trận; C gấp đôi kết quả; D chỉ tính một chiều đơn lẻ.

### Câu 3

Giả sử một cấu hình dùng batch size 4 và tích lũy gradient 4 bước trên một thiết bị. Batch hiệu quả là bao nhiêu?

A. 4  
B. 8  
C. 16  
D. 32  

**Đáp án:** C. **Giải thích:** 4 × 4 = 16 mẫu tương đương cho một lần cập nhật. A bỏ qua tích lũy; B chỉ nhân một phần; D nhân thừa hệ số.

### Câu 4

Một cấu hình dùng batch mỗi thiết bị 1, 16 thiết bị và 4 bước tích lũy. Batch hiệu quả là bao nhiêu?

A. 16  
B. 21  
C. 32  
D. 64  

**Đáp án:** D. **Giải thích:** Tính tay: 1 × 16 × 4 = 64. A bỏ qua tích lũy; B cộng các hệ số; C chỉ nhân hai hệ số.

### Câu 5

Trong thử nghiệm của khóa, tích lũy gradient giúp giảm số bước huấn luyện từ 352 xuống 88. Tỷ số 352/88 bằng bao nhiêu?

A. 2  
B. 4  
C. 8  
D. 16  

**Đáp án:** B. **Giải thích:** 88 × 4 = 352, nên tỷ số là 4. Các lựa chọn còn lại không khớp phép chia. Đây là số bước theo thí nghiệm trong khóa; kết quả thực tế phụ thuộc cấu hình và phần cứng.

### Câu 6

Theo thí nghiệm trong khóa, số tham số được huấn luyện xấp xỉ theo rank 8, 16, 32 lần lượt là gì?

A. 8, 16, 32 triệu  
B. 42, 21, 84 triệu  
C. 21, 42, 84 triệu  
D. 21, 84, 42 triệu  

**Đáp án:** C. **Giải thích:** Các giá trị ghi nhận lần lượt là khoảng 21, 42 và 84 triệu. A nhầm rank với số triệu; B và D sắp xếp sai thứ tự. Đây là số theo thí nghiệm trong khóa, có thể thay đổi theo các lớp đích và cấu hình.

### Câu 7

Đúng hay sai: Gradient checkpointing giảm bộ nhớ activation bằng cách tính lại một số giá trị trong lan truyền ngược, thường đổi lại bằng thời gian tính toán tăng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Checkpointing lưu có chọn lọc activation và tính lại phần cần thiết. Vì vậy bộ nhớ giảm nhưng có thêm phép tính. B phủ nhận đúng cơ chế này.

### Câu 8

Giả sử một người học gặp lỗi hết bộ nhớ khi nạp mô hình, dù đã giảm batch size và sequence length. Hướng xử lý nào phù hợp nhất với nội dung module?

A. Tăng sequence length để GPU dùng hết bộ nhớ  
B. Lặp lại đúng cấu hình vì lỗi sẽ tự biến mất  
C. Xóa tokenizer để mô hình không cần tiền xử lý  
D. Dùng PEFT/LoRA để giảm tham số cần cập nhật, đồng thời xem xét checkpointing hoặc phần cứng phù hợp  

**Đáp án:** D. **Giải thích:** Nếu giảm batch và chuỗi vẫn không đủ, cần giảm gánh nặng huấn luyện hoặc dùng tài nguyên phù hợp. LoRA giảm tham số được cập nhật; checkpointing giảm activation lưu. A làm tăng áp lực; B không xử lý nguyên nhân; C khiến đầu vào không được mã hóa đúng.

### Câu 9

Giả sử người học cần giữ batch hiệu quả lớn nhưng mỗi lượt xử lý phải vừa bộ nhớ. Kỹ thuật nào trực tiếp chia batch thành các lô nhỏ, rồi mới cập nhật sau khi cộng gradient?

A. Tăng rank  
B. Tích lũy gradient  
C. Hợp nhất adapter  
D. Tăng alpha  

**Đáp án:** B. **Giải thích:** Tích lũy gradient xử lý micro-batch tuần tự và cộng gradient trước lần cập nhật. A và D là cấu hình LoRA; C là bước kết hợp adapter với mô hình nền.

### Câu 10

Giả sử sau khi đổi sang một biến thể LLaMA, quá trình huấn luyện báo sai lớp tokenizer vì cấu hình còn trường thừa kế không phù hợp. Cách khắc phục nào sát với quy trình trong module?

A. Kiểm tra cấu hình mô hình/tokenizer, xóa trường sai và để tải tokenizer phù hợp từ cấu hình gốc  
B. Giảm dropout đến 0 để tokenizer khớp  
C. Hợp nhất adapter trước khi tokenizer được tải  
D. Tăng gradient accumulation để bỏ qua lỗi cấu hình  

**Đáp án:** A. **Giải thích:** Lỗi thuộc về sự tương thích cấu hình tokenizer, nên cần kiểm tra và loại bỏ trường sai để dùng tokenizer phù hợp. Các lựa chọn còn lại điều chỉnh huấn luyện hoặc adapter, không sửa lỗi này.

### Câu 11

Giả sử mô hình đã được tinh chỉnh LoRA nhưng thường bỏ qua yêu cầu kể chuyện vì đầu vào thiếu chỉ dẫn rõ ràng. Cải thiện nào phù hợp?

A. Tăng sequence length dù prompt không đổi  
B. Hợp nhất adapter nhiều lần  
C. Thêm system prompt nêu rõ vai trò và yêu cầu đầu ra  
D. Xóa adapter để mô hình tự suy ra yêu cầu  

**Đáp án:** C. **Giải thích:** System prompt làm rõ nhiệm vụ cho mô hình, đặc biệt khi phần tham số được điều chỉnh nhỏ. A không bổ sung hướng dẫn; B không tạo nội dung chỉ dẫn; D bỏ phần tinh chỉnh.

### Câu 12

Đúng hay sai: Tệp adapter LoRA thường chứa toàn bộ trọng số của mô hình nền nên có thể dùng độc lập mà không cần mô hình gốc tương thích.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Adapter lưu phần điều chỉnh, không phải toàn bộ trọng số nền. Khi suy luận cần ghép với mô hình gốc phù hợp hoặc dùng mô hình đã hợp nhất. Vì thế nhận định là sai.

### Câu 13

Khi nào cần cân nhắc giảm sequence length?

A. Khi cần giữ mọi ngữ cảnh dù bộ nhớ không giới hạn  
B. Khi tokenizer sai lớp  
C. Khi muốn tăng số lớp được gắn LoRA  
D. Khi bộ nhớ cho mỗi mẫu quá cao và tác vụ vẫn có thể giải quyết với ngữ cảnh ngắn hơn  

**Đáp án:** D. **Giải thích:** Chuỗi ngắn giảm lượng dữ liệu và activation cần xử lý mỗi mẫu, nhưng có thể làm mất thông tin. A không có giới hạn bộ nhớ; B là lỗi cấu hình tokenizer; C liên quan target modules.

### Câu 14

Trả lời ngắn: Vì sao loss giảm chưa đủ để kết luận mô hình LoRA đã đáp ứng tốt nhiệm vụ?

**Đáp án:** Loss phản ánh mục tiêu tối ưu trên dữ liệu huấn luyện, không đảm bảo đầu ra phù hợp mọi prompt hay hữu ích với người dùng. Cần thử cùng prompt, đọc kết quả và so sánh với mô hình gốc.

### Câu 15

Trả lời ngắn: Nêu vai trò khác nhau của rank và target modules trong cấu hình LoRA.

**Đáp án:** Rank quyết định kích thước/độ linh hoạt của ma trận LoRA. Target modules xác định những lớp nào nhận các ma trận đó; mở rộng phạm vi đích thường cho phép thích nghi ở nhiều lớp hơn và tốn thêm tài nguyên.

## 9. Tóm tắt kiến thức

- Huấn luyện toàn phần cần bộ nhớ cho trọng số, gradient, trạng thái tối ưu hóa và dữ liệu/activation.
- PEFT giảm phần tham số cần cập nhật; LoRA dùng các ma trận hạng thấp và lưu adapter.
- Rank ảnh hưởng kích thước LoRA; alpha điều chỉnh ảnh hưởng; dropout và target modules có vai trò riêng.
- Batch size lớn tốn bộ nhớ hơn; sequence length dài đem thêm ngữ cảnh nhưng tăng chi phí.
- Tích lũy gradient tạo batch hiệu quả từ micro-batch; checkpointing tính lại activation để tiết kiệm bộ nhớ.
- Adapter có thể hợp nhất với mô hình nền; cần kiểm thử đầu ra bằng prompt phù hợp, không chỉ nhìn loss.
- Kết quả cấu hình và mức tiêu thụ bộ nhớ thay đổi theo mô hình, thư viện và phần cứng.

## 10. Bài học tiếp theo

Tiếp tục với [Huấn luyện 8-bit và 4-bit với QLoRA](../07-ky-thuat-huan-luyen-chuyen-biet/01-huan-luyen-8-bit-va-4-bit-voi-qlora.md) để tìm hiểu cách kết hợp lượng tử hóa với tinh chỉnh hiệu quả tham số.
