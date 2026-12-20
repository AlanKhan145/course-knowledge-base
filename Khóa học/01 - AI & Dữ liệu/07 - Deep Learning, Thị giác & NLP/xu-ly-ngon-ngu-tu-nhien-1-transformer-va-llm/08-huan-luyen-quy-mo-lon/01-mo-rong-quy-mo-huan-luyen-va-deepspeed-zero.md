---
id: "nlp-1--42"
title: "Mở rộng quy mô huấn luyện và DeepSpeed ZeRO"
description: "Giải thích cách phân phối huấn luyện trên nhiều GPU và chọn giai đoạn ZeRO phù hợp với giới hạn bộ nhớ, tốc độ."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "deepspeed", "huan-luyen-phan-tan"]
objectives:
  - "Giải thích vì sao và khi nào cần mở rộng huấn luyện qua nhiều GPU."
  - "So sánh data parallelism, model parallelism và ba giai đoạn DeepSpeed ZeRO."
  - "Ước tính hiệu suất mở rộng từ thời gian huấn luyện trên một và hai GPU."
  - "Chọn giai đoạn ZeRO phù hợp với tình huống bộ nhớ và tốc độ."
prerequisites:
  - "Ôn tập Module 7: thuật ngữ và đề kiểm tra"
assessment: true
---

# Mở rộng quy mô huấn luyện và DeepSpeed ZeRO
> [!SUMMARY] Tóm tắt nhanh
> Bài học chỉ ra cách vượt giới hạn của một GPU bằng cách chia công việc và trạng thái huấn luyện. DeepSpeed ZeRO giảm bản sao thừa trong bộ nhớ, nhưng mỗi mức tiết kiệm bộ nhớ đều có thể đi kèm chi phí giao tiếp.

## 1. Tổng quan

Các bài trước đã đề cập những cách làm một GPU hữu dụng hơn: độ chính xác thấp, tinh chỉnh hiệu quả, gradient checkpointing, Flash Attention và QLoRA. Tuy vậy, một mô hình hoặc cấu hình chuỗi vẫn có thể vượt khả năng của GPU đơn, hoặc thời gian chạy quá dài. Khi ấy ta có thể phân phối việc huấn luyện trên nhiều GPU, thậm chí nhiều máy. Bài này giới thiệu DeepSpeed ZeRO và cách cân nhắc giữa tốc độ, bộ nhớ và chi phí đồng bộ.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao và khi nào cần mở rộng huấn luyện qua nhiều GPU.
- [ ] So sánh data parallelism, model parallelism và ba giai đoạn DeepSpeed ZeRO.
- [ ] Ước tính hiệu suất mở rộng từ thời gian huấn luyện trên một và hai GPU.
- [ ] Chọn giai đoạn ZeRO phù hợp với tình huống bộ nhớ và tốc độ.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập Module 7: thuật ngữ và đề kiểm tra](../07-ky-thuat-huan-luyen-chuyen-biet/03-on-tap-module-7.md). Cần nhớ rằng huấn luyện cập nhật tham số qua gradient, còn optimizer lưu trạng thái phụ trợ để thực hiện cập nhật. Độ chính xác thấp, QLoRA và gradient checkpointing là các cách đã học để giảm áp lực lên một GPU; chúng không khiến mọi mô hình vừa được vào một GPU.

## 4. Thử đoán trước

1. Nếu hai GPU cùng giữ toàn bộ mô hình và mỗi GPU xử lý dữ liệu khác nhau, phần nào vẫn bị lặp lại?
2. Vì sao chia trạng thái qua GPU có thể tiết kiệm bộ nhớ nhưng làm tăng giao tiếp?
3. Khi mô hình vừa một GPU nhưng muốn rút ngắn thời gian, có nhất thiết chọn mức ZeRO tiết kiệm bộ nhớ nhất không?

## 5. Kiến thức cốt lõi

### 5.1. Từ giới hạn GPU đơn đến mở rộng phần cứng

Mục tiêu của phần này là xem một GPU có thể được đẩy đến giới hạn nào, nghiên cứu cách mở rộng phần cứng hiệu quả và hiểu lý do cần mở rộng huấn luyện. Nếu GPU đơn không đủ bộ nhớ, ta phân chia khối lượng công việc trên nhiều GPU hoặc nhiều máy. Nếu bộ nhớ đủ nhưng thời gian quá dài, nhiều GPU có thể xử lý song song để rút ngắn thời gian. Mục tiêu cũng có thể kết hợp: huấn luyện mô hình lớn hơn và hoàn thành nhanh hơn.

Những kỹ thuật tối ưu đã gặp gồm huấn luyện độ chính xác thấp, tinh chỉnh hiệu quả, gradient checkpointing, Flash Attention và QLoRA. Chúng giải quyết áp lực bộ nhớ hoặc tính toán theo những cách khác nhau. Mở rộng phần cứng bổ sung thêm tài nguyên, nhưng không làm cho chi phí giao tiếp biến mất. Nhờ đó có thể huấn luyện các mô hình lớn hiện đại như LLaMA và Gemma.

### 5.2. Hai cách chia công việc

**Data parallelism** (song song hóa dữ liệu) giữ một bản sao mô hình trên mỗi GPU. Mỗi GPU xử lý phần dữ liệu khác nhau, sau đó gradient được đồng bộ để các bản sao cập nhật nhất quán. Cách này tăng lượng dữ liệu xử lý đồng thời, nhưng bản sao mô hình và trạng thái huấn luyện bị lặp.

**Model parallelism** (song song hóa mô hình) chia các phần của mô hình lên nhiều GPU. Mỗi GPU chỉ chứa một phần mô hình; các phần phải trao đổi dữ liệu trung gian trong khi tính toán. Đây là bổ sung kiến thức chuẩn: hai cách chia có thể được kết hợp trong một cấu hình phân tán.

### 5.3. DeepSpeed và ZeRO

**DeepSpeed** là thư viện mã nguồn mở của Microsoft nhằm tối ưu tốc độ và khả năng huấn luyện mô hình lớn. Các kỹ thuật chính gồm song song hóa mô hình, phân vùng trạng thái mô hình và dùng CPU hoặc ổ đĩa để giảm tải cho GPU.

**ZeRO** (Zero Redundancy Optimizer, tối ưu hóa loại bỏ trạng thái dư thừa) xử lý điểm lặp bộ nhớ của data parallelism bằng cách chia nhỏ trạng thái huấn luyện. Ba giai đoạn lần lượt phân vùng thêm trạng thái tối ưu hóa, gradient rồi tham số mô hình.

```mermaid
flowchart LR
 A["Zero-1: trạng thái tối ưu hóa"] --> B["Zero-2: thêm gradient"] --> C["Zero-3: thêm tham số mô hình"]
```

### 5.4. So sánh ba giai đoạn

| Giai đoạn | Tốc độ tương đối | Tiết kiệm bộ nhớ tương đối | Dùng khi |
|---|---|---|---|
| Zero-1 | Nhanh nhất | Ít nhất | Ưu tiên tốc độ, mô hình vẫn vừa bộ nhớ |
| Zero-2 | Trung bình | Trung bình | Cần cân bằng tốc độ và bộ nhớ |
| Zero-3 | Chậm nhất | Tốt nhất | Mô hình cực lớn, cần chia cả tham số |

Đây là so sánh định tính. Kết quả thực tế phụ thuộc mô hình, cấu hình, phiên bản thư viện, kết nối và phần cứng. Zero-3 tiết kiệm bộ nhớ hơn vì GPU không phải giữ toàn bộ tham số thường trực, nhưng cần trao đổi tham số khi tính toán.

### 5.5. Minh họa bộ nhớ và hiệu suất mở rộng

Với mô hình 8B, một minh họa lý thuyết cho data parallelism là mỗi GPU giữ trọng số 16 GB, gradient 16 GB và trạng thái optimizer 32–64 GB. Khi dùng hai GPU, Zero-1 chia phần trạng thái optimizer, nên mỗi GPU giữ 16–32 GB của phần này. Đây chỉ là minh họa lý thuyết, chưa tính bộ đệm và phần bộ nhớ khác; không nên xem là dự báo chính xác dung lượng cần thiết.

Hiệu suất mở rộng có thể tính bằng thời gian một GPU chia thời gian nhiều GPU. Nếu thời gian giảm từ 100 phút xuống 60 phút, tốc độ tăng 100/60 ≈ 1,67 lần. Với hai GPU, mức lý tưởng là 2 lần; hiệu suất so với lý tưởng là 1,67/2 ≈ 0,83, tức khoảng 83%. Phần chênh thường phản ánh giao tiếp và đồng bộ, cùng những phần công việc không chia song song hoàn hảo.

## 6. Giải thích chi tiết

Trong data parallelism, mỗi GPU có bản sao mô hình để cùng tính gradient trên những mẫu khác nhau. Điều này thuận tiện khi mô hình đã vừa trong mỗi GPU, nhưng trạng thái optimizer, gradient và tham số có thể chiếm bộ nhớ lặp lại. ZeRO loại bỏ dần phần lặp bằng cách chia trạng thái giữa các GPU. Tăng số GPU vì thế không chỉ là “thêm bộ nhớ”: hệ thống còn phải trao đổi gradient hoặc tham số.

Zero-1 phân vùng trạng thái optimizer, Zero-2 thêm gradient, còn Zero-3 thêm tham số mô hình. Mức phân vùng càng sâu thì mức tiết kiệm bộ nhớ càng tốt, nhưng giao tiếp và điều phối có thể tăng. Khi mô hình vừa một GPU mà ưu tiên thông lượng, Zero-1 có thể hợp lý. Khi thiếu bộ nhớ ở mức vừa phải, cân nhắc Zero-2. Khi mô hình quá lớn, Zero-3 có thể là lựa chọn cần thiết dù chậm hơn.

> [!TIP] Chọn theo nút thắt
> Trước tiên xác định GPU đang thiếu bộ nhớ hay chỉ cần tăng tốc. Sau đó chọn mức phân vùng nhỏ nhất giải quyết được nút thắt, rồi đo thời gian trên chính cấu hình của mình.

> [!WARNING] Không nhân tốc độ
> Hai GPU không đảm bảo chạy nhanh gấp đôi. Trao đổi giữa GPU, tải dữ liệu và phần việc tuần tự làm giảm hiệu suất mở rộng.

Axolotl có cấu hình sẵn cho Zero-1, Zero-2 và Zero-3. Đường dẫn cấu hình DeepSpeed trong ví dụ có dạng `deepspeed_configs/zero1.json`; vị trí tệp có thể khác theo bản cài đặt Axolotl. Lệnh khởi chạy mẫu là `accelerate launch -m axolotl.cli.train config.yml`; cú pháp có thể thay đổi tùy phiên bản.

```yaml
deepspeed: deepspeed_configs/zero1.json
```

```bash
accelerate launch -m axolotl.cli.train config.yml
```

> [!NOTE] Hiệu chỉnh tốc độ
> Mô tả “tăng tốc đến 100%” không khớp với phép tính thời gian 100 phút xuống 60 phút. Tỉ lệ là 100/60 ≈ 1,67 lần, tương đương hiệu suất khoảng 83% so với mức lý tưởng hai GPU. Vì vậy bài học dùng các con số thời gian và phép tính này để diễn giải, không gọi đó là tăng tốc 100%.

## 7. Ví dụ minh họa

Giả sử một nhóm đang huấn luyện LLaMA 8B bằng Axolotl. Họ muốn so sánh một GPU với hai GPU và chọn cấu hình theo nút thắt.

1. Chạy trên một GPU mất khoảng 1 giờ 40 phút, tức 100 phút. Theo thí nghiệm trong khóa, cấu hình hai GPU với DeepSpeed mất khoảng 1 giờ, tức 60 phút. Kết quả phụ thuộc mô hình, phiên bản thư viện và phần cứng.
2. Tính tốc độ tăng: 100 ÷ 60 ≈ 1,67 lần. Với hai GPU, hiệu suất so với mức lý tưởng là 1,67 ÷ 2 ≈ 0,83, hay 83%.
3. Không kết luận rằng số GPU tăng gấp đôi thì thời gian luôn giảm một nửa. Giao tiếp giữa GPU làm giảm hiệu quả.
4. Nếu mô hình vừa một GPU nhưng muốn ưu tiên tốc độ, thử Zero-1. Nếu hơi quá lớn, thử Zero-2. Nếu cực lớn và cần chia tham số, cân nhắc Zero-3.

## 8. Thực hành

Cho ba tình huống sau, hãy chọn Zero-1, Zero-2 hoặc Zero-3 và giải thích bằng một câu: (a) mô hình vừa một GPU nhưng cần chạy nhanh hơn; (b) mô hình hơi quá lớn cho một GPU; (c) mô hình cực lớn. Sau đó tính tốc độ tăng và hiệu suất so với lý tưởng của lần chạy giả định giảm từ 120 phút trên một GPU xuống 70 phút trên hai GPU.

- [ ] Ghép (a), (b), (c) với giai đoạn ZeRO phù hợp.
- [ ] Tính 120/70 và làm tròn đến hai chữ số thập phân.
- [ ] Chia tốc độ tăng cho 2 để tìm hiệu suất so với lý tưởng.
- [ ] Nêu một lý do khiến hiệu suất thấp hơn 100%.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

(a) Zero-1 vì mô hình vừa bộ nhớ và ưu tiên tốc độ. (b) Zero-2 vì cần thêm tiết kiệm bộ nhớ nhưng vẫn cân bằng tốc độ. (c) Zero-3 vì chia cả tham số mô hình. Tốc độ tăng là 120/70 ≈ 1,71 lần; hiệu suất so với lý tưởng là 1,71/2 ≈ 0,86, tức khoảng 86%. Giao tiếp và đồng bộ giữa GPU giải thích một phần chênh lệch.
</details>

## 9. Những lỗi thường gặp

- **Nhầm data parallelism với model parallelism** — cách thứ nhất sao chép mô hình để chia dữ liệu; cách thứ hai chia mô hình giữa các GPU.
- **Nhầm ZeRO-1 với ZeRO-3** — ZeRO-1 chỉ phân vùng trạng thái optimizer; ZeRO-3 còn phân vùng tham số.
- **Nhầm tiết kiệm bộ nhớ với tăng tốc** — phân vùng sâu hơn tiết kiệm bộ nhớ hơn nhưng có thể tăng giao tiếp.
- **Nhầm hai GPU với tốc độ gấp đôi** — hiệu suất thực tế bị ảnh hưởng bởi đồng bộ và công việc không song song.

## 10. Giải thích bằng lời của bạn

1. Vì sao một GPU có thể trở thành giới hạn khi huấn luyện mô hình lớn?
2. Hãy giải thích data parallelism bằng cách mô tả việc hai GPU xử lý dữ liệu.
3. ZeRO-1, ZeRO-2 và ZeRO-3 lần lượt chia thêm thành phần nào?
4. Vì sao thời gian chạy trên hai GPU thường không bằng đúng một nửa thời gian trên một GPU?

## 11. Câu hỏi ôn tập

### Câu 1

Trong data parallelism, mỗi GPU thường làm gì?

A. Giữ một bản sao mô hình và xử lý phần dữ liệu khác nhau  
B. Chỉ giữ tokenizer, còn mô hình nằm trên CPU  
C. Chia mỗi lớp thành một tập dữ liệu riêng và không đồng bộ gradient  
D. Xử lý cùng một mẫu nhưng không cập nhật tham số  

**Đáp án:** A. **Giải thích:** Các GPU xử lý phần dữ liệu khác nhau rồi đồng bộ gradient; các lựa chọn khác mô tả sai cách phân chia.

### Câu 2

Thành phần nào được ZeRO-1 phân vùng?

A. Tham số mô hình  
B. Trạng thái optimizer  
C. Token của tập dữ liệu  
D. Trạng thái optimizer cùng gradient và tham số mô hình  

**Đáp án:** B. **Giải thích:** ZeRO-1 phân vùng trạng thái optimizer; ZeRO-2 thêm gradient, ZeRO-3 thêm tham số.

### Câu 3

Với mô hình cực lớn cần chia cả tham số mô hình, lựa chọn nào phù hợp nhất?

A. Chỉ dùng Zero-1 để tránh mọi trao đổi  
B. Dùng Zero-2 vì nó luôn nhanh nhất  
C. Dùng Zero-3 để phân vùng cả tham số  
D. Chỉ giảm độ chính xác mà không thay đổi cách phân vùng  

**Đáp án:** C. **Giải thích:** Zero-3 phân vùng tham số; các lựa chọn khác không đáp ứng yêu cầu cụ thể này.

### Câu 4

Giả sử một GPU chạy trong 100 phút và hai GPU chạy trong 60 phút. Tốc độ tăng gần bằng bao nhiêu?

A. 0,60 lần  
B. 2,00 lần  
C. 1,00 lần  
D. 1,67 lần  

**Đáp án:** D. **Giải thích:** 100 chia 60 xấp xỉ 1,67. Đây là tốc độ tăng, không phải hiệu suất so với mức lý tưởng hai GPU.

### Câu 5

Chọn nhiều: Những kỹ thuật nào đã được học để giảm áp lực khi huấn luyện trên GPU đơn?

A. Huấn luyện độ chính xác thấp  
B. Tinh chỉnh hiệu quả  
C. Gradient checkpointing  
D. Flash Attention và QLoRA  

**Đáp án:** A, B, C, D. **Giải thích:** Cả bốn lựa chọn đều là kỹ thuật đã học; chúng tối ưu các khía cạnh khác nhau của bộ nhớ hoặc tính toán.

### Câu 6

Đúng hay sai: Dùng hai GPU luôn làm thời gian huấn luyện giảm đúng một nửa vì mọi phần việc đều song song hoàn hảo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giao tiếp, đồng bộ và phần việc không song song hoàn hảo làm hiệu suất thấp hơn mức lý tưởng.

### Câu 7

Giải thích ngắn gọn vì sao ZeRO có thể giảm bộ nhớ so với data parallelism thông thường.

**Đáp án:** ZeRO chia trạng thái optimizer, gradient và ở mức sâu nhất là tham số giữa các GPU, nhờ đó giảm phần trạng thái bị lặp trên từng GPU. Việc phân vùng sâu hơn có thể đòi hỏi giao tiếp bổ sung.

## 12. Tóm tắt kiến thức

- Mở rộng phần cứng giúp vượt giới hạn GPU đơn để huấn luyện mô hình lớn hơn, nhanh hơn hoặc đạt cả hai mục tiêu.
- Data parallelism sao chép mô hình để chia dữ liệu; model parallelism chia mô hình giữa GPU.
- DeepSpeed cung cấp các kỹ thuật tối ưu huấn luyện lớn; ZeRO giảm trạng thái lặp bằng phân vùng.
- ZeRO-1 chia trạng thái optimizer, ZeRO-2 thêm gradient, ZeRO-3 thêm tham số.
- Hai GPU không đảm bảo nhanh gấp đôi; phải đo trên cấu hình thực tế và tính cả giao tiếp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- DeepSpeed, ZeRO, data parallelism, model parallelism, Axolotl.

## 14. Bài học tiếp theo

Tiếp tục với [FSDP và huấn luyện LLaMA 70B trên GPU phổ thông](./02-fsdp-va-huan-luyen-llama-70b.md) để tìm hiểu một cách phân vùng mô hình khác và áp dụng vào bài toán mô hình lớn.
