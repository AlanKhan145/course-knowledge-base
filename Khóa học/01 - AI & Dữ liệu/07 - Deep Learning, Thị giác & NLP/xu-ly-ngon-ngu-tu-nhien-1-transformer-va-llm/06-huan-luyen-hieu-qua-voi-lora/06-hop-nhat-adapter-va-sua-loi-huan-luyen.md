---
id: "nlp-1--37"
title: "Hợp nhất adapter, kiểm thử và sửa lỗi huấn luyện LoRA"
description: "Giải thích cách hợp nhất adapter LoRA, kiểm tra mô hình và chẩn đoán cấu hình huấn luyện để cải thiện kết quả một cách có căn cứ."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "lora", "peft"]
objectives:
  - "Giải thích adapter LoRA và phân biệt adapter riêng với mô hình đã hợp nhất."
  - "Mô tả quy trình hợp nhất adapter và kiểm thử đầu ra."
  - "Phân tích ảnh hưởng của system prompt, batch hiệu quả và số bước cập nhật."
  - "Lập quy trình huấn luyện lại và đánh giá mô hình LoRA."
prerequisites:
  - "LoRA thực hành: huấn luyện mô hình 8B trên GPU 24 GB"
assessment: true
---

# Hợp nhất adapter, kiểm thử và sửa lỗi huấn luyện LoRA
> [!SUMMARY] Tóm tắt nhanh
> Adapter LoRA lưu phần cập nhật nhỏ thay vì toàn bộ trọng số mô hình. Bài này hướng dẫn ghép adapter, kiểm tra kết quả và đọc lại cấu hình huấn luyện để biết cần sửa ở đâu.

## 1. Tổng quan
Sau khi huấn luyện LoRA, thư mục đầu ra thường chứa adapter chứ không phải một bản sao đầy đủ của mô hình. Muốn sử dụng thuận tiện như một mô hình tinh chỉnh độc lập, ta có thể hợp nhất adapter vào mô hình gốc. Việc hợp nhất không chứng minh mô hình đã học tốt: cần thử đầu ra bằng prompt phù hợp và rà soát dữ liệu, hướng dẫn cùng lịch huấn luyện. Bài này nối tiếp phần thực hành LoRA và khép lại Module 6 trước khi chuyển sang ôn tập.

## 2. Mục tiêu học tập
- [ ] Giải thích adapter LoRA và phân biệt adapter riêng với mô hình đã hợp nhất.
- [ ] Mô tả quy trình hợp nhất adapter và kiểm thử đầu ra.
- [ ] Phân tích ảnh hưởng của system prompt, batch hiệu quả và số bước cập nhật.
- [ ] Lập quy trình huấn luyện lại và đánh giá mô hình LoRA.

## 3. Kiến thức cần chuẩn bị
Nên xem lại [LoRA thực hành: huấn luyện mô hình 8B trên GPU 24 GB](./05-lora-thuc-hanh-tren-mo-hinh-8b.md). Hai ý cần nhớ: mô hình gốc giữ phần lớn trọng số đã học; LoRA học các ma trận cập nhật nhỏ ở một số lớp. Batch hiệu quả là số mẫu đóng góp vào một lần cập nhật tham số, xét cả tích lũy gradient.

## 4. Thử đoán trước
1. Vì sao tệp adapter thường nhỏ hơn trọng số đầy đủ của mô hình?
2. Nếu cùng số mẫu nhưng batch hiệu quả giảm, số bước cập nhật sẽ thay đổi thế nào?
3. Đầu ra nghe tự nhiên hơn trong vài ví dụ đã đủ chứng minh mô hình tốt hơn chưa?

## 5. Kiến thức cốt lõi

### 5.1. Adapter là phần cập nhật, không phải mô hình gốc
**Adapter** (bộ điều chỉnh) trong ngữ cảnh LoRA lưu phần chênh lệch cần thiết để điều chỉnh mô hình gốc. Theo ghi chú của tài liệu khóa học, LoRA chỉ điều chỉnh khoảng 1% tham số; con số và dung lượng thực tế tùy cấu hình. Vì vậy, sau huấn luyện ta có thể chỉ thấy tệp adapter, không có tệp trọng số đầy đủ như khi huấn luyện toàn phần.

Có adapter và đúng mô hình gốc thì có thể tái tạo hành vi của mô hình tinh chỉnh. Adapter không tự chứa toàn bộ tri thức của mô hình gốc, nên cần giữ đúng mô hình nền và cấu hình liên quan.

### 5.2. Hợp nhất là gộp cập nhật vào trọng số
Với một lớp tuyến tính có trọng số gốc \(W\), LoRA biểu diễn phần cập nhật bằng hai ma trận nhỏ \(A\), \(B\) và hệ số tỷ lệ. Bổ sung kiến thức chuẩn: trọng số hợp nhất có dạng \(W' = W + (\alpha/r)BA\), trong đó \(r\) là rank và \(\alpha\) là hệ số tỷ lệ. Đây là phép cộng phần cập nhật vào trọng số gốc, không phải huấn luyện lại toàn bộ mô hình.

| Cách lưu | Thành phần cần có | Điểm thuận tiện | Hạn chế |
|---|---|---|---|
| Adapter riêng | Mô hình gốc và adapter | Dễ chia sẻ, đổi adapter trên cùng mô hình gốc | Khi chạy phải nạp đúng mô hình nền và adapter |
| Mô hình đã hợp nhất | Trọng số sau khi gộp cập nhật | Dùng như một mô hình tinh chỉnh thống nhất; không cần tính nhánh adapter khi suy luận | Tạo bản đầy đủ tốn dung lượng; muốn đổi adapter cần quay lại cách lưu riêng hoặc tạo bản khác |

Sau hợp nhất, suy luận không cần phép tính bổ sung riêng cho nhánh adapter. Đổi lại, tệp đầu ra chứa trọng số đầy đủ và có thể lớn. Ví dụ tính toán: mô hình 8B lưu 16 bit cần xấp xỉ 16 GB chỉ cho trọng số (8 tỷ × 2 byte, làm tròn). Với ví dụ rank 8 trong ghi chú khóa, adapter khoảng 21 triệu tham số, tương đương khoảng 42 MB ở 16 bit (21 triệu × 2 byte). Đây là ước lượng, chưa tính phần phụ trợ và định dạng lưu.

### 5.3. Quy trình từ huấn luyện tới kiểm thử
Công cụ trong tài liệu khóa học là lệnh `axolotl merge-lora`, chạy trong cùng môi trường, với cấu hình mô hình gốc và đường dẫn adapter. Cú pháp cụ thể có thể thay đổi theo phiên bản Axolotl; luôn đối chiếu cách gọi phù hợp với môi trường đang dùng.

```bash
axolotl merge-lora config.yml --lora_model_dir=./models/lora-out
```

Cấu hình cần chỉ ra mô hình gốc và adapter. Khi lệnh hoàn tất, đầu ra là mô hình đầy đủ đã hợp nhất. Quy trình khái quát:

```mermaid
flowchart LR
A["Huấn luyện LoRA"] --> B["Tạo adapter"]
B --> C["Hợp nhất với mô hình gốc"]
C --> D["Chạy cùng prompt kiểm thử"]
D --> E["Đánh giá và sửa cấu hình"]
```

### 5.4. Kiểm tra kết quả và tìm nguyên nhân
Dùng cùng prompt trước và sau khi sửa để việc so sánh có ý nghĩa. Theo thí nghiệm trong khóa, mô hình sau lần đầu có thể tạo một câu chuyện hay, nhưng quá trình huấn luyện chưa tối ưu; sau khi điều chỉnh prompt, batch và huấn luyện kỹ hơn, câu chuyện được nhận xét là tự nhiên hơn. Các kết luận này phụ thuộc mô hình, phiên bản thư viện và phần cứng. Nhận xét “hay hơn” từ đọc thủ công một vài ví dụ chỉ là đánh giá định tính, chưa đủ kết luận tổng quát.

Hai điểm cần xem lại là hướng dẫn hệ thống và lịch cập nhật. **System prompt** (lời nhắc hệ thống) nêu vai trò, mục tiêu và cách phản hồi mong muốn. Batch hiệu quả kết hợp batch vật lý với số lần tích lũy gradient. Số bước cập nhật cho biết tham số được cập nhật bao nhiêu lần; số bước thấp có thể khiến mô hình chưa học đủ, nhưng batch lớn hơn cũng làm mỗi bước tiêu thụ nhiều mẫu hơn.

## 6. Giải thích chi tiết

### 6.1. System prompt phải khớp tác vụ
LoRA chỉ thêm phần cập nhật nhỏ. Hướng dẫn rõ ràng trong prompt giúp xác định nhiệm vụ khi suy luận, nhất là khi dữ liệu huấn luyện có khuôn dạng chỉ dẫn. Ví dụ: “Bạn là người kể chuyện sáng tạo. Hãy viết một câu chuyện ngắn, có mở đầu, diễn biến và kết thúc; dùng ngôn ngữ tự nhiên, phù hợp với yêu cầu người dùng.” Câu này định nghĩa vai trò và tiêu chí đầu ra, nhưng không thể bù cho dữ liệu sai hoặc huấn luyện thiếu.

> [!TIP] Giữ prompt ổn định
> Dùng cùng system prompt và cùng prompt người dùng khi so sánh hai phiên bản. Nếu đổi nhiều yếu tố cùng lúc, khó biết cải thiện đến từ đâu.

### 6.2. Batch hiệu quả và số bước là một đánh đổi
Trong cấu hình của thí nghiệm khóa, batch nhỏ là 4 và tích lũy gradient là 4, nên batch hiệu quả bằng 4 × 4 = 16 mẫu cho mỗi cập nhật (theo thí nghiệm trong khóa; mức dùng bộ nhớ và tốc độ phụ thuộc mô hình, phiên bản thư viện và phần cứng). Với 1.600 mẫu giả định, một epoch có 1.600 / 16 = 100 bước cập nhật. Nếu tích lũy giảm xuống 1, batch vẫn là 4 và sẽ có 1.600 / 4 = 400 bước mỗi epoch. Các phép tính này giả sử mọi mẫu được dùng một lần trong epoch và bỏ qua phần dư.

Vì vậy, khuyến nghị tăng batch tới mức phù hợp bộ nhớ và giảm tích lũy không phải quy tắc luôn đúng. Nếu giữ nguyên số epoch, giảm tích lũy làm số cập nhật tăng; nếu giữ số bước cố định, số mẫu mà mô hình thấy lại thay đổi. Cần quyết định rõ mục tiêu: số mẫu, số epoch hay số lần cập nhật. Theo dõi loss cùng đầu ra kiểm thử để tránh kéo dài huấn luyện chỉ vì muốn nhiều bước hơn.

> [!WARNING] Đừng đọc loss đơn lẻ
> Loss giảm cho thấy dự đoán trên dữ liệu tính loss cải thiện, nhưng không tự chứng minh câu chuyện tốt hơn, đầu ra an toàn hơn hay khả năng khái quát tốt hơn. Kiểm tra cả dữ liệu giữ lại và ví dụ đầu ra.

### 6.3. Đánh giá đầu ra có hệ thống
Tạo một nhóm prompt đại diện tác vụ, giữ nguyên prompt giữa các phiên bản, rồi đọc câu trả lời theo tiêu chí định trước như làm đúng yêu cầu, mạch lạc và không bỏ sót chi tiết. Có thể chấm thủ công theo cùng thang mô tả cho từng tiêu chí; ghi lại lỗi cụ thể thay vì chỉ ghi “hay” hoặc “dở”. So sánh với mô hình gốc giúp phát hiện khi tinh chỉnh làm giảm năng lực vốn có.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa
> Cụm “batch nhỏ và quá ít bước” cần hiểu theo số lần cập nhật tham số và lượng mẫu đã xử lý. Với cùng số mẫu, batch hiệu quả lớn thường tạo ít bước cập nhật hơn; do đó cần nêu rõ đang giữ cố định số epoch, số mẫu hay số bước, thay vì khẳng định giảm tích lũy luôn tốt.

## 7. Ví dụ minh họa
Giả sử một nhóm tinh chỉnh mô hình kể chuyện với 1.600 mẫu huấn luyện. Ban đầu batch là 4 và tích lũy gradient là 4. Họ thấy đầu ra đúng chủ đề nhưng chưa tự nhiên.

1. **Kiểm tra prompt:** họ xác nhận lời nhắc không nêu rõ vai trò hay cấu trúc câu chuyện. Họ thêm system prompt yêu cầu kể chuyện ngắn có mở đầu, diễn biến và kết thúc.
2. **Tính batch:** 4 × 4 = 16 mẫu cho mỗi cập nhật. Với 1.600 mẫu, mỗi epoch có 100 bước cập nhật (1.600 / 16).
3. **Xét lựa chọn cấu hình:** nếu tích lũy còn 1, mỗi bước dùng 4 mẫu, nên một epoch có 400 bước (1.600 / 4). Nhóm quyết định dựa trên bộ nhớ và số epoch dự kiến, không coi nhiều bước tự động là tốt hơn.
4. **Huấn luyện lại:** họ theo dõi loss và lưu adapter mới. Theo thí nghiệm trong khóa, loss giảm so với lần trước; kết quả phụ thuộc mô hình, phiên bản thư viện và phần cứng.
5. **Hợp nhất và kiểm tra:** họ chạy lệnh hợp nhất với đúng mô hình gốc, rồi dùng lại các prompt cũ. Trong thí nghiệm khóa, câu chuyện được đánh giá tự nhiên hơn qua đọc thủ công; cần nhiều prompt và tiêu chí nhất quán hơn để xác nhận cải thiện.

## 8. Thực hành
Giả sử bạn tinh chỉnh một mô hình cho ba tác vụ: kể chuyện ngắn, giải thích thuật ngữ cho người mới, và tóm tắt nội dung. Hãy lập checklist năm bước từ cấu hình hướng dẫn tới đánh giá sau hợp nhất. Viết một system prompt riêng cho mỗi tác vụ, rồi ghi rõ cách kiểm tra để so sánh mô hình gốc và mô hình LoRA.

- [ ] Kiểm tra mô hình gốc, adapter và cấu hình có khớp nhau.
- [ ] Viết system prompt rõ vai trò, yêu cầu và dạng đầu ra cho từng tác vụ.
- [ ] Tính batch hiệu quả và xác định rõ số epoch hoặc số bước cập nhật.
- [ ] Huấn luyện lại, theo dõi loss và lưu adapter.
- [ ] Hợp nhất, chạy cùng bộ prompt và đánh giá theo tiêu chí thống nhất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Checklist hợp lệ gồm đủ năm việc trên: xác nhận đúng mô hình nền và adapter; làm rõ hướng dẫn; chốt batch và mục tiêu huấn luyện; theo dõi loss; cuối cùng hợp nhất và so sánh đầu ra.

Ví dụ prompt kể chuyện: “Bạn là người kể chuyện. Hãy viết một câu chuyện ngắn có mở đầu, diễn biến và kết thúc theo đề bài.” Prompt giải thích: “Bạn là trợ giảng. Giải thích thuật ngữ bằng câu ngắn, định nghĩa trước rồi nêu một ví dụ dễ hiểu.” Prompt tóm tắt: “Bạn là trợ lý tóm tắt. Nêu luận điểm chính và các ý hỗ trợ, không thêm thông tin ngoài văn bản.” Kiểm tra bằng cùng các đầu vào trước và sau tinh chỉnh, đọc theo tiêu chí đúng yêu cầu, rõ ràng và đầy đủ; giữ lại ví dụ chưa dùng để huấn luyện nếu có.

</details>

## 9. Những lỗi thường gặp
- **Nhầm adapter với mô hình đầy đủ** — adapter chứa phần cập nhật, nên cần mô hình gốc tương thích; bản hợp nhất chứa trọng số đầy đủ.
- **Nhầm batch vật lý với batch hiệu quả** — nhân batch với số lần tích lũy để tính số mẫu mỗi lần cập nhật.
- **Nhầm loss giảm với chất lượng đã được chứng minh** — loss là một tín hiệu; cần kiểm tra đầu ra trên prompt đại diện.
- **Nhầm nhiều bước luôn tốt hơn** — số bước cần được diễn giải cùng số mẫu, batch và số epoch.

## 10. Giải thích bằng lời của bạn
1. Adapter LoRA khác tệp trọng số đầy đủ ở điểm nào?
2. Hợp nhất adapter làm thay đổi trọng số mô hình ra sao?
3. Vì sao cần dùng cùng prompt khi kiểm thử trước và sau huấn luyện lại?
4. Bạn sẽ cân nhắc điều gì khi chọn batch hiệu quả và số bước cập nhật?

## 11. Câu hỏi ôn tập

### Câu 1
Adapter LoRA thường lưu thành phần nào sau huấn luyện?

A. Phần cập nhật nhỏ so với mô hình gốc  
B. Toàn bộ dữ liệu huấn luyện đã được token hóa  
C. Một bản sao đầy đủ của mọi trọng số gốc  
D. Chỉ các prompt dùng để kiểm thử  

**Đáp án:** A. **Giải thích:** Adapter lưu cập nhật LoRA; B là dữ liệu, C là mô hình đầy đủ và D là prompt.

### Câu 2
Một lớp có trọng số gốc \(W\), LoRA có ma trận \(A\), \(B\), hệ số \(\alpha\) và rank \(r\). Công thức hợp nhất nào đúng?

A. \(W' = W - (\alpha/r)BA\)  
B. \(W' = W + (\alpha/r)BA\)  
C. \(W' = A + B\), bỏ trọng số gốc  
D. \(W' = W \times A \times B\), không dùng hệ số tỷ lệ  

**Đáp án:** B. **Giải thích:** Hợp nhất cộng phần cập nhật được tỷ lệ hóa vào trọng số gốc.

### Câu 3
Giả sử batch là 4 và tích lũy gradient là 4. Batch hiệu quả là bao nhiêu?

A. 8 mẫu  
B. 12 mẫu  
C. 16 mẫu  
D. 44 mẫu  

**Đáp án:** C. **Giải thích:** Tính tay: 4 × 4 = 16. Các phương án khác không phải tích của batch và số lần tích lũy.

### Câu 4
Giả sử có 1.600 mẫu trong một epoch, batch 4 và tích lũy 4; cách hiểu nào đúng? (chọn nhiều)

A. Batch hiệu quả là 16 mẫu mỗi lần cập nhật.  
B. Số bước là 400 vì lấy 1.600 chia cho 4.  
C. Số bước là 100 nếu mỗi batch hiệu quả xử lý 16 mẫu.  
D. Giảm tích lũy xuống 1 làm batch hiệu quả thành 16 mẫu.  

**Đáp án:** A, C. **Giải thích:** 4 × 4 = 16 và 1.600 / 16 = 100; B bỏ qua tích lũy, D sai vì batch hiệu quả khi tích lũy 1 là 4.

### Câu 5
Đúng hay sai: Nếu loss giảm thì có thể kết luận đầu ra tự nhiên hơn và mô hình khái quát tốt hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Loss giảm là tín hiệu trên dữ liệu tính loss, không đủ để kết luận chất lượng đầu ra hay khả năng khái quát.

### Câu 6
Giả sử mô hình kể chuyện tạo vài ví dụ tự nhiên hơn sau khi hợp nhất. Bước đánh giá nào đáng tin cậy hơn?

A. Chỉ chọn một ví dụ tốt nhất để báo cáo  
B. Đổi prompt ở mỗi phiên bản để tạo phản hồi đa dạng  
C. Bỏ qua mô hình gốc vì adapter đã được hợp nhất  
D. Dùng cùng bộ prompt, tiêu chí nhất quán và đọc cả kết quả của mô hình gốc  

**Đáp án:** D. **Giải thích:** D cho phép đối chiếu có kiểm soát; A thiên lệch chọn mẫu, B đổi điều kiện so sánh, C bỏ mất đường cơ sở. Phương án A cụ thể nhưng không đủ tin cậy.

### Câu 7
Vì sao một nhóm có thể giữ adapter riêng thay vì chỉ lưu mô hình đã hợp nhất?

**Đáp án:** Giữ adapter riêng giúp chia sẻ phần cập nhật nhỏ và thay adapter trên cùng mô hình gốc. Khi cần suy luận như một mô hình thống nhất, nhóm có thể tạo thêm bản đã hợp nhất.

## 12. Tóm tắt kiến thức
- Adapter LoRA lưu phần cập nhật nhỏ và cần mô hình gốc tương thích.
- Hợp nhất cộng phần cập nhật tỷ lệ hóa vào trọng số gốc, tạo mô hình đầy đủ.
- Lệnh hợp nhất cần cấu hình mô hình gốc và đường dẫn adapter; cú pháp có thể tùy phiên bản Axolotl.
- System prompt rõ ràng, batch hiệu quả và số bước cần được xem cùng nhau.
- Loss và nhận xét thủ công hữu ích nhưng cần đánh giá đầu ra có hệ thống.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Axolotl, LoRA, batch hiệu quả, tích lũy gradient, đánh giá mô hình ngôn ngữ.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 6: thuật ngữ và đề kiểm tra](./07-on-tap-module-6.md) để củng cố các khái niệm PEFT, LoRA, bộ nhớ và quy trình kiểm thử.
