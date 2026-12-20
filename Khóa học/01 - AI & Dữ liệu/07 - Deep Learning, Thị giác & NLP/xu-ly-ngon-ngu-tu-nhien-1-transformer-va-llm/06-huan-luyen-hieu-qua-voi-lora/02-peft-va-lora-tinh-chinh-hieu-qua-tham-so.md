---
id: "nlp-1--33"
title: "PEFT và LoRA: tinh chỉnh hiệu quả tham số"
description: "Giải thích PEFT, LoRA, chi phí bộ nhớ và cách chọn các siêu tham số để tinh chỉnh mô hình hiệu quả."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "peft", "lora"]
objectives:
  - "Giải thích bốn thành phần chính làm tăng bộ nhớ khi tinh chỉnh toàn bộ mô hình."
  - "So sánh tinh chỉnh toàn phần với PEFT và mô tả cách LoRA cập nhật trọng số."
  - "Tính số tham số LoRA và tỷ lệ so với ma trận gốc."
  - "Phân biệt rank, alpha, dropout và target modules khi cấu hình LoRA."
prerequisites:
  - "Giới hạn thực tế khi huấn luyện trên GPU phổ thông"
assessment: true
---

# PEFT và LoRA: tinh chỉnh hiệu quả tham số
> [!SUMMARY] Tóm tắt nhanh
> PEFT giảm lượng tham số cần cập nhật khi thích nghi mô hình đã huấn luyện. LoRA thực hiện điều đó bằng hai ma trận nhỏ, giúp giảm nhu cầu bộ nhớ cho gradient và trạng thái tối ưu hóa mà vẫn giữ nguyên trọng số gốc.

## 1. Tổng quan
Tinh chỉnh toàn bộ mô hình ngôn ngữ lớn có thể cần nhiều bộ nhớ hơn khả năng của GPU phổ thông. Bài trước, [Giới hạn thực tế khi huấn luyện trên GPU phổ thông](./01-gioi-han-thuc-te-khi-huan-luyen-tren-gpu-pho-thong.md), đã đặt ra vấn đề về tài nguyên. Bài này giới thiệu **parameter-efficient fine-tuning (PEFT, tinh chỉnh hiệu quả tham số)** và tập trung vào **Low-Rank Adaptation (LoRA, thích nghi hạng thấp)**. Mục tiêu là giảm rào cản phần cứng và bộ nhớ, đồng thời duy trì chất lượng đầu ra phù hợp với tác vụ.

## 2. Mục tiêu học tập
- [ ] Giải thích bốn thành phần chính làm tăng bộ nhớ khi tinh chỉnh toàn bộ mô hình.
- [ ] So sánh tinh chỉnh toàn phần với PEFT và mô tả cách LoRA cập nhật trọng số.
- [ ] Tính số tham số LoRA và tỷ lệ so với ma trận gốc.
- [ ] Phân biệt rank, alpha, dropout và target modules khi cấu hình LoRA.

## 3. Kiến thức cần chuẩn bị
Đọc [Giới hạn thực tế khi huấn luyện trên GPU phổ thông](./01-gioi-han-thuc-te-khi-huan-luyen-tren-gpu-pho-thong.md). Hai ý cần nhớ: mô hình gồm nhiều trọng số đã học; trong huấn luyện, bộ nhớ còn dành cho gradient, trạng thái bộ tối ưu và dữ liệu đầu vào. Batch size là số ví dụ xử lý cùng lượt, còn sequence length là số token trong mỗi chuỗi.

## 4. Thử đoán trước
1. Vì sao trọng số gốc không phải là khoản bộ nhớ duy nhất khi huấn luyện?
2. Nếu chỉ cập nhật một phần nhỏ tham số, thành phần nào có thể giảm mạnh?
3. Rank LoRA cao hơn có luôn là lựa chọn tốt hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Bốn nguồn tiêu thụ bộ nhớ
Gọi N là số tỷ tham số. Theo cách ước lượng của tài liệu khóa học, với trọng số và gradient ở độ chính xác 16 bit, mỗi phần chiếm xấp xỉ 2N GB. Bộ tối ưu như Adam cần lưu thêm các trạng thái cho tham số. Dữ liệu huấn luyện cũng cần chỗ cho ít nhất một batch; nhu cầu thay đổi theo batch size, sequence length và embedding size.

| Thành phần | Ước lượng hoặc nguyên nhân | Ghi chú |
|---|---|---|
| Trọng số mô hình | 2N GB | Trọng số đã có vẫn cần nằm trong bộ nhớ để tính toán. |
| Gradient | 2N GB | Tinh chỉnh toàn phần cần gradient cho từng tham số được cập nhật. |
| Trạng thái tối ưu hóa | 4N đến 8N byte | Adam lưu các giá trị trạng thái cho tham số; kiểu số và cách triển khai ảnh hưởng mức dùng. |
| Dữ liệu huấn luyện | Phụ thuộc batch size, sequence length, embedding size | Ít nhất một batch phải được lưu để tính toán. |

Tài liệu khóa học tóm tắt tổng bộ nhớ là khoảng 8N đến 12N GB, tức khoảng 4 lần phần lưu tham số theo đầu thấp. Hiệu chỉnh phép so sánh: 8N/2N bằng 4, còn 12N/2N bằng 6; vì vậy khoảng tổng tương ứng 4 đến 6 lần phần trọng số, không phải luôn đúng 4 lần. Đây là ước lượng khái quát; bộ nhớ thực tế còn tùy kiểu số, kiến trúc, trình tối ưu và cách triển khai.

### 5.2. PEFT và LoRA
PEFT không cập nhật mọi trọng số của mô hình đã huấn luyện. Nó chỉ điều chỉnh một phần tham số nhỏ được chọn để mô hình thích nghi với tác vụ. LoRA là một cách PEFT: thay vì học cập nhật đầy đủ cho ma trận trọng số lớn, ta biểu diễn phần cập nhật bằng hai ma trận có hạng thấp. Trọng số gốc được giữ cố định trong lúc huấn luyện; adapter LoRA mang phần thay đổi mới.

Bổ sung theo kiến thức chuẩn, với trọng số gốc W kích thước d × k, LoRA tạo W' = W + (alpha / r) × B × A. A có kích thước r × k, B có kích thước d × r, còn r là rank. Vì vậy BA có cùng kích thước d × k như W. Số tham số adapter là r × (d + k), thay vì d × k tham số cho một cập nhật tự do đầy đủ.

```mermaid
flowchart LR
  X["Đầu vào"] --> F["Mô hình gốc W đóng băng"]
  X --> A["Ma trận nhỏ A"]
  A --> B["Ma trận nhỏ B"]
  F --> S["Cộng cập nhật LoRA vào đầu ra"]
  B --> S
  S --> Y["Đầu ra đã thích nghi"]
```

### 5.3. Tính nhanh số tham số
Giả sử một ma trận có kích thước 4096 × 4096. Ma trận gốc có 16.777.216 tham số. Với rank 8, LoRA thêm 8 × (4096 + 4096) = 65.536 tham số, tương đương khoảng 0,39% ma trận gốc. Rank 16 thêm 131.072 tham số, khoảng 0,78%. Tỷ lệ nhỏ này giải thích vì sao gradient và trạng thái tối ưu hóa chỉ cần cho adapter có thể nhẹ hơn đáng kể. Tuy nhiên, trọng số mô hình gốc vẫn cần được giữ trong bộ nhớ để thực hiện lan truyền tính toán.

### 5.4. Bốn siêu tham số
| Siêu tham số | Ý nghĩa | Nếu tăng hoặc thay đổi | Gợi ý theo tài liệu khóa học |
|---|---|---|---|
| Rank (cấp bậc) | Kích thước trung gian của hai ma trận LoRA | Rank cao tăng khả năng biểu diễn và số tham số adapter, do đó tốn thêm bộ nhớ | Tác vụ đơn giản: 8; tác vụ khác biệt nhiều: 16 hoặc 32 |
| Alpha | Hệ số điều chỉnh độ lớn cập nhật | Tỷ lệ alpha/r thay đổi độ mạnh phần cập nhật; alpha không nên hiểu là số tham số | Thường đặt 16 theo bài báo gốc được nêu trong tài liệu khóa học |
| Dropout | Tỷ lệ hoạt động adapter bị bỏ ngẫu nhiên trong huấn luyện | Mức bỏ cao hơn regularize mạnh hơn, nhưng quá cao có thể cản trở học | Chọn theo nguy cơ overfitting và kiểm tra trên dữ liệu phù hợp |
| Target modules (mô-đun đích) | Các lớp hoặc phép chiếu được gắn LoRA | Mở rộng phạm vi có thể tăng khả năng thích nghi và số adapter cần huấn luyện | Xác định theo kiến trúc và mục tiêu tác vụ |

Ví dụ tính tay về tỷ lệ: rank 8 và alpha 16 cho alpha/r = 2; rank 16 và alpha 16 cho alpha/r = 1. Rank và alpha có vai trò khác nhau: rank quyết định kích thước adapter, alpha điều chỉnh hệ số cập nhật.

## 6. Giải thích chi tiết
LoRA giải quyết phần chi phí gắn với việc học cập nhật. Với tinh chỉnh toàn phần, hệ thống cần gradient và trạng thái tối ưu cho rất nhiều tham số. Với LoRA, phần này chỉ áp dụng cho các ma trận adapter được huấn luyện. Trọng số gốc vẫn phải được tải và dùng trong tính toán, nên LoRA không làm biến mất toàn bộ nhu cầu bộ nhớ.

Theo ước lượng của tài liệu khóa học, nếu N = 8, trọng số chiếm 16 GB, gradient 16 GB, trạng thái tối ưu hóa 32 đến 64 GB; tổng sơ bộ là 64 đến 96 GB, chưa tính đầy đủ mọi phần phụ thuộc dữ liệu và triển khai. Với N = 1, ước lượng tổng là 8 đến 12 GB; với N = 7 là 56 đến 84 GB. Đây là các con số minh họa theo quy tắc ước lượng 16 bit trong tài liệu khóa học; kết quả thực tế phụ thuộc mô hình, phiên bản thư viện và phần cứng. Khi dùng LoRA, ví dụ trọng số gốc 16 GB ở 16 bit vẫn nằm trong bộ nhớ, nhưng gradient và trạng thái tối ưu hóa chỉ cần cho adapter nhỏ.

> [!TIP] Chọn rank
> Bắt đầu từ rank thấp nếu tác vụ đơn giản hoặc tài nguyên hạn chế. Tăng rank khi tác vụ cần biểu diễn khác biệt lớn hơn, rồi đánh giá chất lượng và mức dùng bộ nhớ thay vì mặc định chọn cao nhất.

> [!WARNING] Không bỏ qua dữ liệu
> LoRA giảm chi phí tham số được huấn luyện, nhưng batch lớn hoặc chuỗi dài vẫn làm phần bộ nhớ cho dữ liệu và kích hoạt tăng. Bài tiếp theo sẽ tập trung quản lý batch size và sequence length.

> [!NOTE] Hiệu chỉnh số
> Khoảng 8N đến 12N GB so với 2N GB là khoảng 4 đến 6 lần. Mức “gấp khoảng 4 lần” chỉ mô tả đầu thấp của ước lượng, không phải toàn khoảng.

LoRA thường thuận tiện khi muốn giữ mô hình gốc dùng lại được và lưu riêng phần thích nghi. Nó làm tinh chỉnh dễ tiếp cận hơn, giảm mạnh chi phí tính toán liên quan đến cập nhật tham số, và có thể ứng dụng cho nhiều tác vụ. Không có bảo đảm rằng chất lượng luôn bằng tinh chỉnh toàn phần: kết quả phụ thuộc dữ liệu, rank, target modules, cách huấn luyện và đánh giá. Ẩn dụ dễ nhớ là tinh chỉnh một vài bộ phận trong động cơ lớn thay vì thay mới toàn bộ động cơ. Adapter là phần điều chỉnh; mô hình gốc vẫn là nền tảng tạo đầu ra.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn thích nghi một mô hình cho cách phân loại yêu cầu hỗ trợ khách hàng, nhưng GPU của họ hạn chế.

1. Họ nhận ra tinh chỉnh toàn phần đòi hỏi trọng số, gradient và trạng thái tối ưu hóa cho nhiều tham số, ngoài bộ nhớ cho batch.
2. Họ chọn PEFT để chỉ huấn luyện một phần nhỏ thay vì cập nhật tất cả trọng số.
3. Họ gắn LoRA vào các mô-đun phù hợp. Trọng số gốc bị đóng băng; hai ma trận nhỏ A và B học phần cập nhật.
4. Nếu bắt đầu với tác vụ đơn giản, họ có thể thử rank 8 theo gợi ý khóa học. Nếu tác vụ khác biệt nhiều, cân nhắc 16 hoặc 32.
5. Họ đặt alpha, dropout và target modules có chủ đích: alpha điều chỉnh độ lớn cập nhật qua alpha/r; dropout hỗ trợ hạn chế overfitting; target modules xác định nơi adapter can thiệp.
6. Họ theo dõi chất lượng trên ví dụ phù hợp và tài nguyên thực tế. Nếu adapter chưa đủ linh hoạt, có thể điều chỉnh rank hoặc phạm vi mô-đun; nếu bộ nhớ dữ liệu vẫn cao, cần tối ưu batch và độ dài chuỗi riêng.

Lý do chọn LoRA không phải vì mọi chi phí biến mất, mà vì phần tham số cần tối ưu nhỏ hơn nhiều trong khi mô hình nền tiếp tục cung cấp kiến thức đã học.

## 8. Thực hành
**Đề bài:** Một ma trận trọng số có kích thước 2048 × 2048. Tính số tham số ma trận gốc; tính số tham số LoRA ở rank 16 và rank 8; tính tỷ lệ adapter so với ma trận gốc. Sau đó nêu nhận xét ngắn.

- [ ] Viết công thức r × (d + k).
- [ ] Tính số tham số ma trận gốc d × k.
- [ ] Tính riêng adapter rank 16 và rank 8.
- [ ] Chia mỗi số adapter cho số tham số gốc để có tỷ lệ phần trăm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với d = k = 2048, ma trận gốc có 2048 × 2048 = 4.194.304 tham số.

- Rank 16: 16 × (2048 + 2048) = 16 × 4096 = 65.536 tham số. Tỷ lệ là 65.536 / 4.194.304 = 0,015625, tức 1,5625% (xấp xỉ 1,56%).
- Rank 8: 8 × 4096 = 32.768 tham số. Tỷ lệ là 32.768 / 4.194.304 = 0,0078125, tức 0,78125% (xấp xỉ 0,78%).

Rank 16 dùng gấp đôi tham số adapter so với rank 8 trong trường hợp này, nhưng cả hai đều nhỏ hơn nhiều so với ma trận gốc.
</details>

## 9. Những lỗi thường gặp
- **Nhầm LoRA với nén trọng số** — LoRA thêm phần cập nhật nhỏ để thích nghi; nó không đồng nghĩa trọng số gốc đã bị nén hoặc biến mất.
- **Nhầm rank với alpha** — rank quyết định kích thước ma trận trung gian; alpha điều chỉnh hệ số cập nhật thông qua alpha/r.
- **Nhầm dropout với target modules** — dropout ngẫu nhiên bỏ hoạt động trong huấn luyện; target modules chọn vị trí gắn adapter.
- **Nhầm giảm tham số huấn luyện với hết nhu cầu bộ nhớ** — trọng số nền và bộ nhớ cho dữ liệu vẫn cần thiết.

## 10. Giải thích bằng lời của bạn
1. Vì sao tinh chỉnh toàn phần cần nhiều bộ nhớ hơn chỉ lưu trọng số?
2. Hãy mô tả bằng lời công thức W' = W + (alpha/r) × B × A.
3. Rank ảnh hưởng thế nào đến số tham số và tính linh hoạt của LoRA?
4. Vì sao dùng LoRA vẫn phải quan tâm batch size và sequence length?

## 11. Câu hỏi ôn tập

### Câu 1
Với N là số tỷ tham số và trọng số ở 16 bit, ước lượng bộ nhớ cho phần trọng số theo tài liệu khóa học là bao nhiêu?

A. 2N GB  
B. 4N GB vì cần lưu cả hai ma trận LoRA  
C. 8N đến 12N GB tính riêng cho trọng số  
D. 2N byte bất kể N  

**Đáp án:** A. **Giải thích:** Ước lượng là 2N GB; 8N đến 12N GB là tổng khái quát nhiều thành phần, còn các lựa chọn khác nhầm đơn vị hoặc nhầm adapter.

### Câu 2
LoRA giảm chủ yếu phần nào khi so với tinh chỉnh toàn bộ tham số?

A. Loại bỏ hoàn toàn trọng số gốc khỏi bộ nhớ và không cần chạy mô hình  
B. Giảm gradient và trạng thái tối ưu hóa cần lưu bằng cách chỉ huấn luyện adapter nhỏ  
C. Loại bỏ mọi bộ nhớ dành cho batch và chuỗi đầu vào  
D. Tự động làm tăng độ chính xác mà không cần dữ liệu  

**Đáp án:** B. **Giải thích:** Chỉ adapter được cập nhật; trọng số gốc và dữ liệu vẫn cần cho tính toán.

### Câu 3
Một adapter LoRA áp dụng cho ma trận d × k có rank r. Công thức nào cho số tham số adapter?

A. d × k × r  
B. d + k + r  
C. r × (d + k)  
D. d × k + r  

**Đáp án:** C. **Giải thích:** A có r × k phần tử và B có d × r, tổng cộng r(k + d).

### Câu 4
Giả sử tác vụ đơn giản và người học bắt đầu theo gợi ý trong khóa. Cấu hình rank nào phù hợp nhất để thử trước?

A. 32 vì rank thấp không thể học được  
B. 16 vì mọi tác vụ đều cần cùng một rank  
C. 1 vì rank 8 không có trong gợi ý  
D. 8 theo gợi ý cho tác vụ đơn giản  

**Đáp án:** D. **Giải thích:** Gợi ý là rank 8 cho tác vụ đơn giản; 16 hoặc 32 dành cho tác vụ khác biệt nhiều.

### Câu 5
Với ma trận 2048 × 2048 và rank 16, chọn tất cả phát biểu đúng (chọn nhiều).

A. Ma trận gốc có 4.194.304 tham số.  
B. Adapter có 65.536 tham số.  
C. Tỷ lệ adapter xấp xỉ 1,56%.  
D. Adapter có 4.194.304 tham số vì bằng ma trận gốc.  

**Đáp án:** A, B, C. **Giải thích:** Tính d × k được 4.194.304; adapter là 16 × 4096 = 65.536, bằng khoảng 1,56% ma trận gốc.

### Câu 6
Đúng hay sai: Nếu rank tăng thì số tham số adapter LoRA cho cùng ma trận cũng tăng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Số tham số là r × (d + k), nên tăng r làm số tham số tăng khi d và k cố định.

### Câu 7
Giải thích ngắn vì sao LoRA có thể giảm bộ nhớ huấn luyện nhưng không xóa nhu cầu lưu mô hình nền.

**Đáp án:** LoRA chỉ huấn luyện các ma trận adapter nhỏ nên gradient và trạng thái tối ưu hóa chỉ cần cho phần đó. Trọng số mô hình gốc vẫn phải được dùng trong phép tính để tạo đầu ra và tính cập nhật.

## 12. Tóm tắt kiến thức
- Tinh chỉnh toàn phần cần bộ nhớ cho trọng số, gradient, trạng thái tối ưu hóa và batch dữ liệu.
- PEFT chỉ điều chỉnh một phần nhỏ tham số; LoRA là một phương pháp PEFT phổ biến.
- LoRA biểu diễn cập nhật bằng hai ma trận A và B, trong khi giữ trọng số gốc cố định khi huấn luyện adapter.
- Số tham số adapter cho ma trận d × k là r × (d + k); rank tăng thì adapter lớn hơn.
- Alpha, dropout và target modules lần lượt điều chỉnh độ lớn cập nhật, regularization và vị trí áp dụng LoRA.
- LoRA giảm gánh nặng cập nhật nhưng bộ nhớ trọng số nền và dữ liệu vẫn còn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- PEFT, LoRA, Adam, rank, dropout, target modules.

## 14. Bài học tiếp theo
Tiếp tục với [Quản lý bộ nhớ dữ liệu: batch size và sequence length](./03-quan-ly-bo-nho-batch-size-va-sequence-length.md) để hiểu cách giảm phần bộ nhớ phụ thuộc vào dữ liệu đầu vào.
