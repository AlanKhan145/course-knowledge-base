---
id: "nlp-1--40"
title: "Huấn luyện theo nhiệm vụ và Flash Attention 2"
description: "Giải thích cách chỉ huấn luyện trên phần câu trả lời và cách Flash Attention 2 giảm chi phí attention cho chuỗi dài."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "huan-luyen", "flash-attention"]
objectives:
  - "Giải thích cách định dạng bài toán hỏi đáp bằng dữ liệu SQuAD."
  - "Phân biệt loss trên toàn chuỗi với loss chỉ trên phần đầu ra."
  - "Giải thích chi phí attention theo bình phương độ dài chuỗi và lợi ích của Flash Attention 2."
  - "Vận dụng cấu hình train_on_inputs và flash_attention trong một tình huống huấn luyện."
prerequisites:
  - "Huấn luyện 8-bit và 4-bit với QLoRA"
assessment: true
---

# Huấn luyện theo nhiệm vụ và Flash Attention 2
> [!SUMMARY] Tóm tắt nhanh
> Bài học chỉ cách tập trung hàm mất mát vào câu trả lời trong huấn luyện hỏi đáp và cách Flash Attention 2 giúp xử lý chuỗi dài hiệu quả hơn. Hai kỹ thuật giải quyết hai vấn đề khác nhau: mục tiêu học chưa phù hợp và áp lực bộ nhớ, tốc độ.

## 1. Tổng quan
Sau khi đã tìm hiểu QLoRA, ta tiếp tục với hai kỹ thuật chuyên biệt trong quy trình tinh chỉnh mô hình. Với hỏi đáp trích xuất, dữ liệu gồm đoạn văn và câu hỏi, còn mô hình cần tạo ra câu trả lời ngắn. Nếu tính mất mát trên cả prompt, phần lớn tín hiệu học có thể rơi vào văn bản đầu vào thay vì câu trả lời. Khi tăng độ dài chuỗi, attention lại tạo ra một nút thắt tính toán và bộ nhớ. Bài này phân tích cách xử lý từng vấn đề và các giới hạn cần kiểm tra khi áp dụng.

## 2. Mục tiêu học tập
- [ ] Giải thích cách định dạng bài toán hỏi đáp bằng dữ liệu SQuAD.
- [ ] Phân biệt loss trên toàn chuỗi với loss chỉ trên phần đầu ra.
- [ ] Giải thích chi phí attention theo bình phương độ dài chuỗi và lợi ích của Flash Attention 2.
- [ ] Vận dụng cấu hình train_on_inputs và flash_attention trong một tình huống huấn luyện.

## 3. Kiến thức cần chuẩn bị
Nên nhớ nội dung [Huấn luyện 8-bit và 4-bit với QLoRA](./01-huan-luyen-8-bit-va-4-bit-voi-qlora.md): tinh chỉnh là cập nhật mô hình trên dữ liệu của nhiệm vụ, còn cấu hình huấn luyện ảnh hưởng đến bộ nhớ và hành vi học. Một **prompt** (lời nhắc đầu vào) cung cấp ngữ cảnh và yêu cầu; **loss** (hàm mất mát) đo sai khác giữa dự đoán và mục tiêu huấn luyện. Trong mô hình sinh, mục tiêu thường được biểu diễn thành chuỗi token, nhưng không nhất thiết mọi token đầu vào đều phải đóng góp vào loss.

## 4. Thử đoán trước
1. Nếu prompt dài hơn nhiều so với câu trả lời, tính loss trên toàn bộ chuỗi sẽ khiến phần nào chiếm nhiều vị trí mục tiêu hơn?
2. Nếu độ dài chuỗi tăng gấp đôi, số ô của ma trận attention tăng gấp mấy lần?
3. Flash Attention 2 thay đổi cách tính attention hay thay đổi mục tiêu của bài toán hỏi đáp?

## 5. Kiến thức cốt lõi

### 5.1. Hỏi đáp với SQuAD
**SQuAD** là tập dữ liệu hỏi đáp được dùng để tạo ví dụ gồm một đoạn văn (**context**, ngữ cảnh) và một câu hỏi (**question**). Trong cách tiếp cận sinh văn bản, ta ghép ngữ cảnh với câu hỏi rồi yêu cầu mô hình tạo câu trả lời ngắn gọn. Đây là dạng đầu vào → đầu ra, không chỉ là dự đoán nhãn. Có thể dùng **pandas** để làm sạch, biến đổi và sắp xếp các cột dữ liệu, sau đó lưu thành tệp `.parquet` để dùng trong các bước huấn luyện.

Ví dụ minh họa: Giả sử đoạn văn ghi “Thư viện mở cửa lúc tám giờ sáng.” Câu hỏi là “Thư viện mở cửa lúc mấy giờ?” Đầu vào chứa cả đoạn văn lẫn câu hỏi; đầu ra mục tiêu là “Tám giờ sáng.” Mô hình cần học cách dùng thông tin trong ngữ cảnh để trả lời, không cần học lại nguyên văn prompt.

### 5.2. Loss chỉ trên đầu ra
Trong huấn luyện sinh, chuỗi có thể gồm prompt nối tiếp với đáp án. Nếu hệ thống gán nhãn mục tiêu cho mọi token, mô hình được yêu cầu dự đoán cả phần prompt lẫn phần trả lời. Cách **train on outputs only** (chỉ huấn luyện trên đầu ra) dùng mặt nạ loss để bỏ qua prompt và tính loss ở các token đáp án. Cấu hình thường được gọi `train_on_inputs: false`; tên trường chính xác có thể tùy công cụ hoặc phiên bản.

| Khía cạnh | Loss toàn chuỗi | Chỉ loss đầu ra |
|---|---|---|
| Token đóng góp loss | Prompt và đáp án | Chỉ đáp án |
| Trọng tâm tín hiệu | Bao gồm việc tái tạo đầu vào | Học cách tạo câu trả lời |
| Khi hữu ích | Mục tiêu thực sự là dự đoán mọi token | Prompt là điều kiện, đáp án là mục tiêu |
| Lưu ý | Prompt dài có thể lấn át tín hiệu đáp án | Cần tạo mask đúng cho ranh giới prompt và đáp án |

Sơ đồ quy trình hỏi đáp và gán loss:
```mermaid
flowchart LR
A["Đoạn văn"] --> C["Prompt"]
B["Câu hỏi"] --> C
C --> D["Mô hình sinh đáp án"]
D --> E["Tính loss trên đáp án"]
```

### 5.3. Attention và chuỗi dài
**Sequence length** (độ dài chuỗi) là số token trong một mẫu sau tokenisation. Trong cấu hình được nêu ở khóa, sequence length là 8.000 token. Cơ chế **attention** (chú ý) so sánh các vị trí trong chuỗi với nhau; ma trận tương tác có kích thước xấp xỉ n × n với n là độ dài. Vì vậy chi phí phần này tăng theo bình phương n, không phải tăng theo hàm mũ.

Tính tay: 8.000 × 8.000 = 64.000.000 ô. Với 16.000 token, 16.000 × 16.000 = 256.000.000 ô. Chuỗi dài gấp đôi tạo số ô gấp bốn: 256.000.000 / 64.000.000 = 4. Đây là lý do mở rộng ngữ cảnh có thể nhanh chóng gây áp lực lên bộ nhớ và thời gian.

### 5.4. Flash Attention 2
**Flash Attention 2** là cách triển khai attention tối ưu việc di chuyển dữ liệu giữa các tầng bộ nhớ, giảm truy cập dư thừa và cache miss. Cách triển khai này tổ chức phép tính để không phải lưu toàn bộ ma trận n × n trong bộ nhớ nhanh. Nó vẫn tính attention chính xác, không thay bằng một phép xấp xỉ. Trong mô tả cấu hình của khóa, các tensor Q, K, V được tải một lần để thực hiện phép tính hiệu quả hơn.

Theo thí nghiệm trong khóa, khi tăng chuỗi lên 16K token và bật `flash_attention: true`, mức dùng VRAM giảm khoảng 1 GB, tương ứng khoảng 5%, và tốc độ huấn luyện tăng khoảng 10–12%. Đây là số đo của thí nghiệm trong khóa; kết quả thay đổi theo mô hình, phiên bản thư viện, phần cứng và driver. Con số 28K trong mô tả ban đầu không đủ rõ để diễn giải nên không dùng làm kết luận.

## 6. Giải thích chi tiết
Hai kỹ thuật can thiệp ở hai chỗ. Mặt nạ loss quyết định token nào được dùng làm mục tiêu học; Flash Attention 2 thay đổi cách tổ chức phép tính attention và luân chuyển dữ liệu. Dùng Flash Attention không tự động sửa mục tiêu loss, còn chỉ tính loss trên đáp án không làm ma trận attention nhỏ đi.

Với prompt 300 token và đáp án 10 token, loss toàn chuỗi bao phủ 310 token. Phần prompt chiếm 300/310 ≈ 96,8% số token. Khi chỉ tính loss trên 10 token đáp án, mô hình tập trung tín hiệu tối ưu vào hành vi trả lời. Cách này có thể giảm lượng phép tính loss trên nhãn và hạn chế việc học thuộc cách tái tạo đầu vào; độ ổn định hay tốc độ thực tế còn phụ thuộc triển khai và dữ liệu, không phải bảo đảm trong mọi thiết lập.

```yaml
train_on_inputs: false
flash_attention: true
sequence_len: 8000
```

> [!NOTE] Hiệu chỉnh
> Cụm “Tắt train_on_inputs = true” dễ gây hiểu nhầm. Để bỏ loss trên đầu vào, đặt `train_on_inputs: false`. Tên khóa cấu hình có thể khác theo công cụ hoặc phiên bản.

> [!NOTE] Độ phức tạp
> Bộ nhớ và phép tính attention cổ điển tăng theo bình phương độ dài chuỗi do tương tác n × n, không tăng theo cấp số nhân. Flash Attention 2 tiết kiệm bộ nhớ bằng cách tránh lưu toàn bộ ma trận này.

> [!WARNING] Tương thích phần cứng
> Flash Attention 2 cần GPU cùng phần cứng và driver hỗ trợ. Không phải mọi GPU đều chạy được. Trước khi bật, hãy kiểm tra khả năng tương thích của môi trường; nếu không được hỗ trợ, cấu hình có thể báo lỗi hoặc không dùng được kernel tối ưu.

## 7. Ví dụ minh họa
Giả sử một mẫu hỏi đáp có prompt dài 300 token và đáp án dài 10 token.

1. Ghép chuỗi: 300 + 10 = 310 token.
2. Nếu loss tính trên cả chuỗi, 310 token là mục tiêu; prompt chiếm 300/310, tức khoảng 96,8%.
3. Nếu đặt chế độ chỉ huấn luyện đầu ra, mặt nạ gán nhãn bỏ qua 300 token prompt và giữ 10 token đáp án.
4. Mô hình vẫn nhìn thấy prompt để hiểu ngữ cảnh, nhưng gradient từ loss hướng vào việc sinh đáp án.
5. Nếu đồng thời chuỗi dài gây tốn bộ nhớ, cân nhắc Flash Attention 2 sau khi kiểm tra GPU và driver. Đây là giải pháp hiệu quả tính toán, không thay đổi nội dung mẫu hay mặt nạ loss.

## 8. Thực hành
Một mẫu có prompt 120 token và câu trả lời 5 token. Hãy xác định số token được tính loss khi `train_on_inputs` bật và khi tắt. Sau đó nêu cấu hình nào phù hợp nếu mục tiêu là mô hình trả lời dựa trên prompt.

- [ ] Tính tổng độ dài mẫu.
- [ ] Tính số token loss khi đầu vào cũng được huấn luyện.
- [ ] Tính số token loss khi chỉ huấn luyện đầu ra.
- [ ] Chọn cách phù hợp với mục tiêu hỏi đáp và giải thích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tổng độ dài là 120 + 5 = 125 token. Khi `train_on_inputs` bật, loss tính trên cả prompt và câu trả lời, tức 125 token. Khi tắt, prompt bị bỏ qua và chỉ 5 token trả lời đóng góp loss. Với mục tiêu hỏi đáp, chọn `train_on_inputs: false` để tập trung tối ưu phần đầu ra.

</details>

## 9. Những lỗi thường gặp
- **Nhầm loss trên prompt với việc mô hình không nhìn thấy prompt** — bỏ loss chỉ có nghĩa prompt không là mục tiêu dự đoán; mô hình vẫn nhận prompt làm điều kiện.
- **Nhầm tăng theo bình phương với tăng theo cấp số nhân** — ma trận n × n có số ô tỉ lệ n²; gấp đôi n thì số ô gấp bốn.
- **Nhầm Flash Attention 2 với attention xấp xỉ** — kỹ thuật tối ưu cách tính chính xác và lưu trữ trung gian, không bỏ qua tùy tiện các cặp token.
- **Nhầm bật cờ là đủ để chạy** — cần phần cứng và driver tương thích, đồng thời cấu hình thực tế phụ thuộc công cụ.

## 10. Giải thích bằng lời của bạn
1. Vì sao trong bài toán hỏi đáp prompt nên được xem là điều kiện thay vì mục tiêu loss?
2. Hãy giải thích bằng lời vì sao chuỗi dài làm attention tốn bộ nhớ nhanh.
3. Flash Attention 2 tiết kiệm bộ nhớ bằng cách tổ chức phép tính ra sao?
4. Khi nào bạn sẽ dùng từng kỹ thuật, và điều gì cần kiểm tra trước khi bật chúng?

## 11. Câu hỏi ôn tập

### Câu 1
Trong bài toán hỏi đáp kiểu sinh, một mẫu SQuAD thường gồm thành phần nào?

A. Đoạn văn và câu hỏi làm đầu vào, câu trả lời làm đầu ra  
B. Một câu trả lời duy nhất làm đầu vào, không có ngữ cảnh  
C. Các nhãn phân loại cố định thay cho văn bản  
D. Hai câu hỏi nối nhau làm mục tiêu dự đoán  

**Đáp án:** A. **Giải thích:** Mô hình nhận đoạn văn và câu hỏi rồi sinh câu trả lời; các lựa chọn còn lại không mô tả cấu trúc này.

### Câu 2
Nếu mục tiêu là để mô hình trả lời ngắn dựa trên prompt, cấu hình nào phù hợp?

A. Tăng loss trên mọi token prompt  
B. Đặt `train_on_inputs: false` để chỉ tính loss trên đáp án  
C. Bỏ câu trả lời khỏi dữ liệu huấn luyện  
D. Tắt attention trong toàn bộ mô hình  

**Đáp án:** B. **Giải thích:** Cấu hình này bỏ qua prompt trong loss nhưng vẫn dùng prompt làm điều kiện; các lựa chọn khác không đạt mục tiêu.

### Câu 3
Số ô của ma trận n × n khi n tăng từ 8.000 lên 16.000 thay đổi thế nào?

A. Tăng gấp đôi  
B. Tăng gấp ba  
C. Tăng gấp bốn  
D. Không đổi  

**Đáp án:** C. **Giải thích:** 16.000² / 8.000² = 4; số ô lần lượt là 64.000.000 và 256.000.000.

### Câu 4
Flash Attention 2 có thể đem lại lợi ích nào? (chọn nhiều)

A. Tối ưu di chuyển dữ liệu giữa các tầng bộ nhớ  
B. Tự động sửa nhãn sai trong tập hỏi đáp  
C. Tránh lưu toàn bộ ma trận attention trung gian  
D. Thay đổi mọi bài toán thành phân loại  

**Đáp án:** A, C. **Giải thích:** Hai ý này mô tả cách tối ưu dữ liệu và bộ nhớ; kỹ thuật không tự sửa dữ liệu hay thay đổi loại nhiệm vụ.

### Câu 5
Đúng hay sai: attention với ma trận n × n có chi phí tăng theo bình phương độ dài chuỗi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Số tương tác trong ma trận tỉ lệ n², nên đây là tăng theo bình phương.

### Câu 6
Điều gì cần lưu ý trước khi bật Flash Attention 2 trong môi trường huấn luyện?

A. Chỉ cần lưu dữ liệu thành `.parquet`  
B. Phải đổi tất cả câu trả lời thành nhãn số  
C. Mọi GPU đều hỗ trợ như nhau  
D. Kiểm tra GPU và driver có hỗ trợ hay không  

**Đáp án:** D. **Giải thích:** Tính tương thích phần cứng và driver là điều kiện quan trọng; các lựa chọn kia không bảo đảm kỹ thuật hoạt động.

### Câu 7
Giải thích ngắn gọn sự khác nhau giữa chỉ tính loss trên đầu ra và dùng Flash Attention 2.

**Đáp án:** Chỉ tính loss trên đầu ra chọn token nào là mục tiêu học, thường bỏ qua prompt và giữ câu trả lời. Flash Attention 2 tối ưu cách tính attention và dùng bộ nhớ cho chuỗi dài, nên không thay thế việc thiết lập mặt nạ loss.

## 12. Tóm tắt kiến thức
- Dữ liệu SQuAD cho bài toán sinh hỏi đáp ghép đoạn văn và câu hỏi thành đầu vào, câu trả lời ngắn thành mục tiêu.
- Có thể xử lý dữ liệu bằng pandas và lưu `.parquet`; cấu hình trong khóa dùng sequence length 8.000 token.
- Đặt `train_on_inputs: false` để chỉ tính loss trên phần trả lời, tránh prompt dài lấn át tín hiệu mục tiêu.
- Attention n × n tăng theo bình phương độ dài; gấp đôi chuỗi làm số ô tăng gấp bốn.
- Flash Attention 2 tối ưu luân chuyển dữ liệu và tránh lưu toàn bộ ma trận, nhưng cần phần cứng tương thích.
- Các số đo tiết kiệm khoảng 1 GB VRAM, khoảng 5% và tăng tốc 10–12% là kết quả thí nghiệm trong khóa, phụ thuộc môi trường.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- SQuAD, pandas, Parquet, attention, Flash Attention 2, mặt nạ loss.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 7: thuật ngữ và đề kiểm tra](./03-on-tap-module-7.md) để củng cố thuật ngữ và tự kiểm tra cách lựa chọn kỹ thuật huấn luyện.
