---
id: "nlp-1--35"
title: "Tích lũy gradient và gradient checkpointing"
description: "Giải thích cách tích lũy gradient và gradient checkpointing giúp tiết kiệm bộ nhớ khi tinh chỉnh mô hình, đồng thời biết cách tính batch hiệu quả."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "gradient-accumulation", "gradient-checkpointing"]
objectives:
  - "Giải thích cách tích lũy gradient tạo batch hiệu quả lớn từ các micro-batch nhỏ."
  - "Tính batch hiệu quả theo kích thước micro-batch, số bước tích lũy và số GPU."
  - "Mô tả cách gradient checkpointing tiết kiệm bộ nhớ và nêu đánh đổi về thời gian."
  - "So sánh năm kỹ thuật tối ưu bộ nhớ và chọn cách phối hợp phù hợp."
prerequisites:
  - "Quản lý bộ nhớ dữ liệu: batch size và sequence length"
assessment: true
---

# Tích lũy gradient và gradient checkpointing
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày hai cách giảm áp lực bộ nhớ khi huấn luyện: gom gradient từ nhiều lô nhỏ trước khi cập nhật và tính lại một phần giá trị trung gian trong lượt lan truyền ngược. Cả hai giúp dùng batch hiệu quả lớn hơn hoặc vừa mô hình vào GPU hạn chế, đổi lại có thể huấn luyện chậm hơn.

## 1. Tổng quan
Khi huấn luyện mô hình ngôn ngữ, batch lớn thường giúp mỗi lần cập nhật đại diện cho nhiều mẫu, nhưng cần nhiều bộ nhớ cho dữ liệu và các giá trị trung gian. GPU phổ thông có thể không chứa trọn batch hoặc toàn bộ activation cần thiết. Module này nối tiếp việc quản lý batch size và sequence length, rồi chuẩn bị cho phần thực hành LoRA. Tích lũy gradient và gradient checkpointing xử lý hai phần khác nhau của bài toán bộ nhớ, nên có thể phối hợp với các kỹ thuật khác.

## 2. Mục tiêu học tập
- [ ] Giải thích cách tích lũy gradient tạo batch hiệu quả lớn từ các micro-batch nhỏ.
- [ ] Tính batch hiệu quả theo kích thước micro-batch, số bước tích lũy và số GPU.
- [ ] Mô tả cách gradient checkpointing tiết kiệm bộ nhớ và nêu đánh đổi về thời gian.
- [ ] So sánh năm kỹ thuật tối ưu bộ nhớ và chọn cách phối hợp phù hợp.

## 3. Kiến thức cần chuẩn bị
Đọc trước [Quản lý bộ nhớ dữ liệu: batch size và sequence length](./03-quan-ly-bo-nho-batch-size-va-sequence-length.md). Cần nhớ batch là tập mẫu dùng trong một lần cập nhật; sequence length là số token trong mỗi chuỗi và có ảnh hưởng tới lượng bộ nhớ. Trong huấn luyện, mô hình tính hàm mất mát, lan truyền ngược để tạo gradient, rồi bộ tối ưu dùng gradient để cập nhật tham số.

## 4. Thử đoán trước
1. Nếu một GPU chỉ chứa được vài mẫu mỗi lượt, làm sao vẫn gom thông tin từ nhiều mẫu trước một lần cập nhật?
2. Vì sao chỉ lưu một số activation rồi tính lại phần còn thiếu có thể tiết kiệm bộ nhớ?
3. Theo bạn, kỹ thuật nào có thể khiến huấn luyện lâu hơn dù giảm nhu cầu bộ nhớ?

## 5. Kiến thức cốt lõi

### 5.1. Từ batch lớn đến micro-batch
**Gradient accumulation** (tích lũy gradient) chia một batch lớn thành nhiều **micro-batch** (lô nhỏ). Mô hình xử lý từng micro-batch, tính gradient nhưng chưa cập nhật tham số. Gradient được cộng dồn hoặc lấy trung bình; khi đủ số lượt, mô hình mới cập nhật một lần.

Công thức tổng quát là:

`Batch hiệu quả = micro-batch × số bước tích lũy × số GPU`

Ở đây, micro-batch là số mẫu mỗi GPU xử lý trong một lượt; số bước tích lũy cho biết có bao nhiêu lượt nhỏ trước cập nhật; số GPU là lượng thiết bị cùng tham gia. Ví dụ tính tay: batch nhỏ 4, tích lũy 2 bước và 1 GPU cho batch hiệu quả 4 × 2 × 1 = 8. Với 4 GPU, mỗi GPU xử lý 1 mẫu và tích lũy 16 bước, batch hiệu quả là 1 × 16 × 4 = 64.

### 5.2. Vì sao gradient tích lũy gần giống batch lớn
Gradient của một batch đại diện cho hướng thay đổi tham số dựa trên các mẫu trong batch. Nếu các micro-batch đều đóng góp gradient, trung bình của chúng cho một ước lượng tương đương với gradient trung bình trên tập mẫu gộp, với điều kiện phép tính hàm mất mát được chuẩn hóa nhất quán. Thay vì cập nhật sau mỗi lô nhỏ, ta chia phần đóng góp cho số bước tích lũy rồi mới cập nhật.

Ví dụ tính tay với một tham số: ba micro-batch tạo gradient lần lượt là 0,2; 0,4; 0,3. Trung bình là (0,2 + 0,4 + 0,3) / 3 = 0,3. Mô hình thực hiện một lần cập nhật với gradient trung bình 0,3. Đây là cách nhìn trực giác; khác biệt vẫn có thể xuất hiện nếu cách chuẩn hóa loss, cách lấy mẫu hoặc các phép toán phụ thuộc batch không giống nhau.

### 5.3. Lưu chọn lọc activation
Trong lượt **forward pass** (lan truyền xuôi), mỗi lớp tạo ra các activation (giá trị kích hoạt trung gian). Lượt **backward pass** (lan truyền ngược) cần chúng để tính gradient. Lưu tất cả activation tiêu tốn bộ nhớ, nhất là khi mô hình sâu hoặc chuỗi dài.

**Gradient checkpointing** (lưu điểm kiểm tra gradient) chỉ giữ lại một số checkpoint (mốc tính toán) trong lượt xuôi. Khi lan truyền ngược cần activation nằm giữa hai mốc, hệ thống tính lại đoạn đó thay vì giữ sẵn mọi giá trị. Có thể hình dung như ghi vài mốc trên đường đi; khi cần biết vị trí giữa hai mốc, ta đi lại đoạn đường ấy.

```mermaid
flowchart LR
    A["Forward: tính các lớp"] --> B["Lưu một số mốc"]
    B --> C["Backward: cần activation"]
    C --> D["Tính lại đoạn giữa"]
    D --> E["Tính gradient"]
```

### 5.4. So sánh các cách tối ưu bộ nhớ
Bảng dưới đây giữ các đánh giá định tính của tài liệu khóa học. Tốc độ và mức tác động thực tế còn phụ thuộc mô hình, phiên bản thư viện và phần cứng.

| Phương pháp | Giảm bộ nhớ | Tốc độ huấn luyện | Độ chính xác mô hình | Khả năng tiếp cận |
|---|---|---|---|---|
| LoRA | Rất tốt | Trung bình | Không ảnh hưởng đáng kể theo mô tả khóa học | Rất cao |
| Giảm batch size | Có | Có thể giảm tốc độ | Batch quá nhỏ có thể ảnh hưởng | Tùy thuộc |
| Tích lũy gradient | Tốt | Giảm nhẹ tốc độ | Có thể cải thiện | Cao |
| Gradient checkpointing | Rất tốt | Giảm tốc độ rõ rệt | Không ảnh hưởng đáng kể | Tùy phần cứng |
| Giảm độ chính xác FP16/8 | Tốt | Có thể tăng tốc | Có thể ảnh hưởng nhẹ | Phụ thuộc phần cứng |

### 5.5. Phối hợp kỹ thuật
Không có một nút điều chỉnh duy nhất phù hợp mọi cấu hình. LoRA giảm số tham số cần huấn luyện; giảm batch size làm nhỏ lô tại từng lượt; tích lũy gradient gom nhiều lượt nhỏ thành batch hiệu quả lớn; checkpointing đổi thêm tính toán để giảm activation lưu trong bộ nhớ; giảm độ chính xác có thể giảm dung lượng biểu diễn số. Kết hợp các cách là chiến lược thực tế, nhưng cần cân nhắc bộ nhớ, tốc độ và độ ổn định huấn luyện.

## 6. Giải thích chi tiết
Tích lũy gradient không làm mỗi lượt forward/backward biến mất. Nó vẫn chạy nhiều lượt nhỏ, nên tổng thời gian có thể tăng so với xử lý batch lớn gọn trong một lượt. Điểm lợi là mỗi lượt chỉ cần chứa micro-batch, nhờ đó tránh vượt giới hạn bộ nhớ tức thời. Sau khi đủ lượt tích lũy, mới gọi bước cập nhật của bộ tối ưu. Khi huấn luyện trên nhiều GPU, mỗi GPU đóng góp gradient; công thức batch hiệu quả nhân thêm số GPU.

Để mô phỏng batch lớn đúng ý, loss cần được chuẩn hóa sao cho gradient cuối cùng phản ánh trung bình trên tổng số mẫu. Nếu cộng nguyên gradient ở mỗi micro-batch mà không chia theo số bước tích lũy, độ lớn gradient có thể tăng theo số lượt, làm thay đổi mức cập nhật. Trong thực tiễn cần kiểm tra cách khung huấn luyện chuẩn hóa loss và đồng bộ gradient. Batch hiệu quả chỉ mô tả số mẫu đóng góp cho lần cập nhật; nó không bảo đảm kết quả giống hệt mọi cấu hình batch lớn, bởi thứ tự mẫu và một số phép tính có thể khác.

Checkpointing giải quyết một nút thắt khác: activation được giữ để dùng lại trong backward. Giữ ít mốc đồng nghĩa cần tính lại nhiều đoạn; do vậy bộ nhớ giảm nhưng thời gian tăng. Nó hữu ích khi activation là phần khiến GPU hết bộ nhớ và việc chậm thêm chấp nhận được. Nếu nguyên nhân chính nằm ở phần khác, hiệu quả của checkpointing có thể không như mong muốn. Theo tài liệu khóa học, thời gian chạy phụ thuộc mô hình, phiên bản thư viện và phần cứng; mức chậm cụ thể sẽ được quan sát ở bài thực hành tiếp theo, không nên mặc định thành con số chung.

> [!TIP] Mẹo tính nhanh
> Nhân ba thành phần theo đúng thứ tự: số mẫu mỗi GPU trong một micro-batch, số lượt tích lũy, rồi số GPU. Muốn tìm số lượt tích lũy, lấy batch hiệu quả mục tiêu chia cho micro-batch và số GPU.

> [!WARNING] Đánh đổi thời gian
> Tích lũy gradient vẫn phải chạy forward và backward cho từng micro-batch. Checkpointing còn phải tính lại một phần forward khi backward cần activation. Cả hai tiết kiệm bộ nhớ bằng cách chấp nhận thêm công việc tính toán.

> [!NOTE] Độ tương đương
> Batch hiệu quả cho biết quy mô mẫu dùng để tạo một lần cập nhật. Nó giúp so sánh cấu hình, nhưng không đảm bảo mọi chi tiết huấn luyện trùng khít với một batch duy nhất chạy đồng thời.

## 7. Ví dụ minh họa
Giả sử một người học muốn tinh chỉnh mô hình nhưng GPU chỉ chứa được micro-batch 2. Mục tiêu là batch hiệu quả 32. Ta xét hai cấu hình:

1. Dùng 1 GPU: số lượt cần tích lũy là 32 / (2 × 1) = 16. Kiểm tra: 2 × 16 × 1 = 32.
2. Dùng 2 GPU: mỗi GPU vẫn xử lý 2 mẫu mỗi lượt, nên cần 32 / (2 × 2) = 8 lượt tích lũy. Kiểm tra: 2 × 8 × 2 = 32.

Cả hai cấu hình có cùng batch hiệu quả theo công thức. Cấu hình nhiều GPU cần ít lượt tích lũy hơn, nhưng điều đó không tự động có nghĩa tổng thời gian sẽ giảm theo một tỷ lệ cố định. Khả năng phần cứng và cách huấn luyện phối hợp giữa GPU vẫn có ảnh hưởng. Nếu activation làm cạn bộ nhớ, có thể bật checkpointing; khi đó cần dự trù thời gian chạy lâu hơn do tính lại đoạn giữa.

## 8. Thực hành
Một cấu hình chỉ chứa được micro-batch 2. Hãy tìm số bước tích lũy để đạt batch hiệu quả 32 khi chạy lần lượt trên 1 GPU và 2 GPU. Sau đó viết một câu nêu đánh đổi checkpointing.

- [ ] Dùng công thức batch hiệu quả để tìm số bước cho 1 GPU.
- [ ] Tính lại kết quả bằng phép nhân để kiểm tra.
- [ ] Tìm số bước cho 2 GPU và kiểm tra phép nhân.
- [ ] Nêu lợi ích bộ nhớ và chi phí thời gian của checkpointing.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với 1 GPU, số bước tích lũy là 32 / (2 × 1) = 16; kiểm tra 2 × 16 × 1 = 32. Với 2 GPU, số bước là 32 / (2 × 2) = 8; kiểm tra 2 × 8 × 2 = 32. Checkpointing lưu một số activation làm mốc, tính lại phần chưa lưu khi backward cần; cách này giảm bộ nhớ nhưng tăng thời gian tính toán.

</details>

## 9. Những lỗi thường gặp
- **Nhầm micro-batch với batch hiệu quả** — micro-batch là số mẫu trong một lượt trên mỗi GPU; batch hiệu quả tính cả số lượt tích lũy và số GPU.
- **Nhầm tích lũy gradient với cập nhật sau mỗi micro-batch** — trong tích lũy, gradient được gom trước, còn tham số chỉ cập nhật sau khi đủ số lượt.
- **Nhầm checkpointing với lưu thêm activation** — checkpointing giảm lượng activation giữ lại rồi tính lại phần cần dùng trong backward.
- **Nhầm tiết kiệm bộ nhớ với tăng tốc** — cả tích lũy lẫn checkpointing có thể làm thời gian tăng, dù giảm áp lực bộ nhớ.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích tích lũy gradient bằng một ví dụ có micro-batch và nhiều lượt xử lý.
2. Vì sao phải chuẩn hóa gradient theo số bước tích lũy khi muốn mô phỏng trung bình trên batch lớn?
3. Hãy mô tả checkpointing bằng ẩn dụ các mốc đường đi và nói phần nào được tính lại.
4. Nếu bộ nhớ GPU là giới hạn chính, bạn sẽ phối hợp các kỹ thuật nào và chấp nhận đánh đổi gì?

## 11. Câu hỏi ôn tập

### Câu 1
Công thức batch hiệu quả khi có nhiều GPU là gì?

A. Micro-batch × số bước tích lũy × số GPU  
B. Micro-batch cộng số bước tích lũy rồi chia số GPU  
C. Số GPU chia cho micro-batch và nhân số bước  
D. Sequence length nhân số tham số mô hình rồi chia batch  

**Đáp án:** A. **Giải thích:** Ba yếu tố được nhân với nhau. Các phương án còn lại trộn phép cộng, phép chia hoặc đại lượng không thuộc công thức.

### Câu 2
Một GPU xử lý micro-batch 4 và tích lũy 2 bước. Batch hiệu quả bằng bao nhiêu?

A. 2  
B. 6  
C. 8  
D. 16  

**Đáp án:** C. **Giải thích:** Tính 4 × 2 × 1 = 8. Sáu là tổng hai số, 2 là số bước, còn 16 là kết quả nếu nhầm nhân thêm một hệ số.

### Câu 3
Gradient checkpointing tiết kiệm bộ nhớ theo cách nào?

A. Bỏ qua toàn bộ lượt backward để không cần gradient  
B. Lưu có chọn lọc một số mốc rồi tính lại activation chưa lưu khi cần  
C. Chuyển mọi tham số thành văn bản để giảm bộ nhớ  
D. Tăng batch size để dùng bộ nhớ hiệu quả hơn  

**Đáp án:** B. **Giải thích:** Checkpointing giữ một số mốc và tính lại phần giữa trong backward. Các cách khác không mô tả cơ chế này hoặc không tạo gradient đúng.

### Câu 4
Giả sử có micro-batch 2, 2 GPU và 8 bước tích lũy. Batch hiệu quả là bao nhiêu? (chọn nhiều)

A. 16  
B. 32  
C. 2 × 8 × 2  
D. 8 × 2  

**Đáp án:** B, C. **Giải thích:** Phép nhân 2 × 8 × 2 bằng 32. A bỏ qua một GPU; D không tính đủ các yếu tố.

### Câu 5
Đúng hay sai: tích lũy gradient cho phép gom gradient qua nhiều micro-batch trước khi cập nhật tham số, nhưng vẫn phải thực hiện forward và backward cho từng micro-batch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi lô nhỏ vẫn được tính riêng; chỉ bước cập nhật được trì hoãn tới khi đã tích lũy đủ gradient.

### Câu 6
Giả sử activation là nguyên nhân chính khiến GPU hết bộ nhớ. Lựa chọn nào mô tả đúng đánh đổi khi bật checkpointing?

A. Giữ toàn bộ activation để chạy backward nhanh hơn và dùng nhiều bộ nhớ hơn  
B. Tính loss một lần rồi cập nhật mà không cần lan truyền ngược  
C. Lưu một số mốc, tính lại đoạn giữa để giảm bộ nhớ và có thể chậm hơn  
D. Chỉ giảm batch hiệu quả mà không thay đổi activation  

**Đáp án:** C. **Giải thích:** Checkpointing giảm activation được giữ lại bằng cách tái tính đoạn trung gian; đổi lại là thêm thời gian tính toán. Các phương án khác nêu sai cơ chế hoặc không giải quyết activation.

### Câu 7
Vì sao trung bình gradient của nhiều micro-batch có thể gần với gradient trung bình của batch gộp?

**Đáp án:** Khi mỗi micro-batch đóng góp gradient được chuẩn hóa nhất quán, trung bình các đóng góp đại diện cho hướng cập nhật dựa trên toàn bộ các mẫu. Mô hình chờ đủ các lượt, chia theo số bước tích lũy rồi cập nhật một lần; khác biệt vẫn có thể phát sinh do cách lấy mẫu hoặc phép tính phụ thuộc batch.

## 12. Tóm tắt kiến thức
- Tích lũy gradient chia batch lớn thành nhiều micro-batch và trì hoãn cập nhật tới khi gom đủ gradient.
- Batch hiệu quả bằng micro-batch nhân số bước tích lũy nhân số GPU.
- Chuẩn hóa gradient theo số bước giúp mô phỏng trung bình trên batch gộp.
- Checkpointing chỉ giữ một số activation làm mốc và tính lại phần thiếu trong backward.
- Hai cách tiết kiệm bộ nhớ bằng việc chấp nhận thêm tính toán; phối hợp chúng với các kỹ thuật khác là lựa chọn thực tế.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên khái niệm nên tự tra cứu thêm: gradient accumulation, gradient checkpointing, activation, micro-batch, batch hiệu quả, LoRA, FP16.

## 14. Bài học tiếp theo
Tiếp tục với [LoRA thực hành: huấn luyện mô hình 8B trên GPU 24 GB](./05-lora-thuc-hanh-tren-mo-hinh-8b.md) để áp dụng cách phối hợp các thiết lập tiết kiệm bộ nhớ trong một cấu hình huấn luyện cụ thể.
