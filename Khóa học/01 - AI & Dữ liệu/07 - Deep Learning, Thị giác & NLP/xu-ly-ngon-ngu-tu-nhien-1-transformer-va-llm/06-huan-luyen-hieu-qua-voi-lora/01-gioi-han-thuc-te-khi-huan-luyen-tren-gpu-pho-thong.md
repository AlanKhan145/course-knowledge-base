---
id: "nlp-1--32"
title: "Giới hạn thực tế khi huấn luyện trên GPU phổ thông"
description: "Phân tích lỗi cấu hình và bộ nhớ để chọn cách xử lý phù hợp khi huấn luyện LLM trên GPU phổ thông."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "gpu"]
objectives:
  - "Giải thích các thành phần làm tiêu thụ bộ nhớ khi huấn luyện."
  - "Chẩn đoán lỗi tokenizer và đề xuất cách sửa cấu hình."
  - "So sánh các bước giảm bộ nhớ với giới hạn của GPU phổ thông."
  - "Vận dụng quy trình xử lý lỗi hết bộ nhớ."
prerequisites:
  - "Ôn tập Module 5: thuật ngữ và đề kiểm tra"
assessment: true
---

# Giới hạn thực tế khi huấn luyện trên GPU phổ thông
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp nhận diện lỗi cấu hình và hiểu vì sao GPU phổ thông có thể không đủ sức huấn luyện toàn phần một mô hình lớn. Ta sẽ đi từ kiểm tra môi trường, sửa tokenizer, đến lựa chọn hướng tối ưu bộ nhớ.

## 1. Tổng quan
Sau khi đã chuẩn bị dữ liệu, độ dài chuỗi, độ chính xác số và thử một quy trình huấn luyện với Axolotl, bước tiếp theo là đối mặt với giới hạn phần cứng. Một lần chạy thất bại không phải lúc nào cũng cho thấy mô hình hoặc dữ liệu có vấn đề: có thể cấu hình tokenizer không khớp, hoặc bộ nhớ GPU không đủ. Bài này tập trung phân biệt hai tình huống đó và đặt nền cho Module 6. Các bài tiếp theo đi sâu vào kỹ thuật tiết kiệm bộ nhớ như PEFT và LoRA.

## 2. Mục tiêu học tập
- [ ] Giải thích các thành phần làm tiêu thụ bộ nhớ khi huấn luyện.
- [ ] Chẩn đoán lỗi tokenizer và đề xuất cách sửa cấu hình.
- [ ] So sánh các bước giảm bộ nhớ với giới hạn của GPU phổ thông.
- [ ] Vận dụng quy trình xử lý lỗi hết bộ nhớ.

## 3. Kiến thức cần chuẩn bị
Học viên nên hoàn thành [Ôn tập Module 5: thuật ngữ và đề kiểm tra](../05-chuan-bi-huan-luyen-llm/06-on-tap-module-5.md). Cần nhớ rằng **batch size** là số mẫu xử lý trong một lượt, còn **sequence length** (độ dài chuỗi) là số token tối đa trong mỗi mẫu. Hai tham số này ảnh hưởng đến lượng dữ liệu trung gian cần giữ trên GPU.

## 4. Thử đoán trước
1. Nếu mô hình tải được nhưng báo sai lớp tokenizer, bạn nên kiểm tra phần nào trước?
2. Vì sao giảm batch size chưa chắc giải quyết được lỗi hết bộ nhớ?
3. Khi một GPU phổ thông không đủ cho huấn luyện toàn phần, có thể chuyển hướng ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ cấu hình và môi trường
Trong thực hành, hãy bắt đầu từ cấu hình có sẵn ở phần trước, thay mô hình sang biến thể “sloth” của LLaMA 3.1 để thử nghiệm, rồi khởi động huấn luyện. Ghi chú khóa học dùng tên “sloth”, có thể là một bản sao của dự án Unsloth; điều quan trọng ở đây là mô hình mới được đưa vào một cấu hình đã có từ trước. Luôn xác nhận lệnh đang chạy trong đúng **môi trường Python** đã cài các thư viện cần thiết. Hai môi trường Python khác nhau có thể có cấu hình, gói phụ thuộc hoặc trạng thái tải mô hình khác nhau.

### 5.2. Tokenizer phải khớp với mô hình
**Tokenizer** (bộ phân tách và mã hóa văn bản thành token) chuyển văn bản thành đầu vào mà mô hình xử lý được. LLaMA là mô hình sinh ngôn ngữ nhân quả: mô hình dự đoán token tiếp theo dựa trên các token đứng trước. Nếu đổi mô hình nhưng vẫn giữ trường cấu hình tokenizer được thừa kế từ mô hình trước, lớp tokenizer có thể sai hoặc không tương thích.

Cách xử lý là kiểm tra cấu hình mô hình và tokenizer, xóa các trường tokenizer sai, để thư viện tự tải tokenizer phù hợp từ cấu hình gốc của mô hình mới, sau đó chạy lại huấn luyện. Không nên ép dùng lớp cũ chỉ vì nó có sẵn trong cấu hình trước.

### 5.3. Bộ nhớ không chỉ chứa trọng số
Khi huấn luyện, GPU cần chỗ cho **trọng số** của mô hình, **gradient** (đạo hàm dùng để cập nhật trọng số), trạng thái của **trình tối ưu hóa** (quy tắc cập nhật trọng số), cùng dữ liệu và các giá trị trung gian của lượt tính toán. Trong trường hợp bộ nhớ cạn ngay khi tải mô hình, có thể chưa tới bước xử lý mẫu nào mà phần bộ nhớ dành cho mô hình và trạng thái liên quan đã không còn đủ.

| Dấu hiệu | Nguyên nhân thường gặp | Cách xử lý ban đầu |
|---|---|---|
| Báo sai lớp tokenizer | Cấu hình còn trường của mô hình trước | Xóa trường sai, tải tokenizer phù hợp với mô hình mới |
| Hết bộ nhớ khi tải | Bộ nhớ GPU không đủ cho mô hình và trạng thái huấn luyện | Kiểm tra cấu hình, giảm batch size và độ dài chuỗi nếu có thể |
| Vẫn hết bộ nhớ ở cấu hình thấp | Nhu cầu huấn luyện vượt khả năng GPU | Dùng kỹ thuật tiết kiệm bộ nhớ hoặc phần cứng phù hợp hơn |

### 5.4. Quy trình xử lý lỗi hết bộ nhớ
**Hết bộ nhớ GPU** (out of memory, OOM) là tình trạng GPU không còn vùng nhớ cần thiết để tiếp tục thao tác. Có thể thử hạ batch size xuống mức thấp nhất và giảm sequence length. Cả hai cách đều làm giảm lượng ngữ cảnh hoặc số mẫu được xử lý mỗi lượt, nên có thể ảnh hưởng chất lượng hoặc hiệu quả học. Theo thí nghiệm trong khóa, các thay đổi này vẫn không ngăn được lỗi với cấu hình nhỏ nhất; kết quả phụ thuộc mô hình, phiên bản thư viện và phần cứng.

```mermaid
flowchart TD
A["Gặp lỗi hết bộ nhớ"] --> B["Giảm batch size"]
B --> C["Giảm độ dài chuỗi"]
C --> D["Kiểm tra lại bộ nhớ"]
D --> E["Vẫn lỗi: cần kỹ thuật tiết kiệm bộ nhớ"]
```

## 6. Giải thích chi tiết

GPU phổ thông có thể đủ cho suy luận hoặc tinh chỉnh một số mô hình nhỏ, nhưng điều đó không đồng nghĩa có thể huấn luyện toàn phần một mô hình lớn. Khi huấn luyện toàn phần, ngoài trọng số còn cần gradient và trạng thái tối ưu hóa. Ước tính cho mô hình 8B dùng Adam: trọng số 2N tương ứng 16 GB, gradient 2N là 16 GB, trạng thái tối ưu hóa 4N đến 8N là 32 đến 64 GB. Tổng phần này vào khoảng 64 đến 96 GB, chưa kể vùng nhớ cho dữ liệu và giá trị trung gian. So với GPU 24 GB, nhu cầu đã vượt xa dung lượng. Đây là ước tính theo công thức học trong khóa; cách lưu trữ và mức tiêu thụ thực tế thay đổi theo cấu hình.

> [!WARNING] Đừng ép chạy
> Nếu mô hình đã hết bộ nhớ ngay khi tải, tiếp tục giảm tham số mà không xem xét kiểu huấn luyện có thể chỉ làm mất thời gian. Kiểm tra log và xác định liệu tác vụ đang cố huấn luyện toàn phần hay có thể dùng cách tiết kiệm tham số.

Các giải pháp khả dĩ về phần cứng là dùng GPU lớn hơn như A100 hoặc H100, hoặc dùng huấn luyện đa GPU. Tuy nhiên, cả hai hướng đều có thể đắt đỏ và khó tiếp cận với người học phổ thông. Vì vậy hướng tiếp theo là tận dụng kỹ thuật tối ưu hiệu suất để đạt kết quả hữu ích với tài nguyên thấp hơn.

> [!TIP] Đọc lỗi theo thứ tự
> Xác minh môi trường và cấu hình trước, rồi mới thay đổi kích thước batch hoặc chuỗi. Lỗi tokenizer là lỗi tương thích cấu hình; OOM là giới hạn tài nguyên. Hai loại lỗi cần cách xử lý khác nhau.

## 7. Ví dụ minh họa
Giả sử bạn vừa chạy thử cấu hình huấn luyện có sẵn, đổi mô hình sang LLaMA 3.1 nhưng giữ lại `tokenizer_type` của mô hình trước. Chương trình báo lỗi về lớp tokenizer.

1. Xác nhận đúng môi trường Python đang chạy. Lý do: môi trường sai có thể khiến bạn kiểm tra nhầm cấu hình hoặc thư viện.
2. Mở cấu hình mô hình và tokenizer. Nhận ra `tokenizer_type` vẫn trỏ đến lớp cũ.
3. Xóa trường tokenizer lỗi và để hệ thống lấy tokenizer từ cấu hình gốc của LLaMA.
4. Chạy lại. Nếu lỗi đã chuyển thành OOM, đó là vấn đề khác: cần đánh giá bộ nhớ GPU, giảm batch size, rồi giảm sequence length.
5. Nếu vẫn hết bộ nhớ, ghi nhận rằng cấu hình nhỏ nhất chưa đủ. Không thể suy ra rằng tokenizer vẫn sai chỉ từ thông báo OOM; cần chuyển sang kỹ thuật tiết kiệm bộ nhớ hoặc phần cứng phù hợp.

## 8. Thực hành
Một tệp cấu hình giả định đổi mô hình sang LLaMA nhưng giữ `tokenizer_type: OldModelTokenizer`. Sau khi sửa, chương trình tải được tokenizer nhưng báo hết bộ nhớ ngay khi tải mô hình. Hãy nêu cách sửa cấu hình và thứ tự xử lý OOM.

- [ ] Xóa trường tokenizer thuộc mô hình cũ.
- [ ] Để tải tokenizer phù hợp từ cấu hình gốc của mô hình mới.
- [ ] Kiểm tra lại đúng môi trường Python.
- [ ] Thử giảm batch size, sau đó giảm sequence length.
- [ ] Nếu vẫn lỗi, cân nhắc kỹ thuật tiết kiệm bộ nhớ hoặc GPU lớn hơn/đa GPU.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Xóa `tokenizer_type` cũ để tokenizer được chọn theo cấu hình gốc LLaMA, kiểm tra môi trường Python rồi chạy lại. Với OOM, thử giảm batch size trước, tiếp đến giảm sequence length; nếu vẫn hết bộ nhớ ở cấu hình nhỏ nhất, dừng việc giảm vô hạn và chuyển sang kỹ thuật tiết kiệm bộ nhớ hoặc phần cứng lớn hơn/đa GPU. Hai cách giảm tham số có thể làm giảm chất lượng hoặc hiệu quả học.

</details>

## 9. Những lỗi thường gặp
- **Nhầm lỗi tokenizer với lỗi bộ nhớ** — tokenizer sai là vấn đề cấu hình tương thích; OOM là không đủ vùng nhớ cho phép tính.
- **Nhầm tải được mô hình với huấn luyện được mô hình** — huấn luyện còn cần gradient, trạng thái tối ưu hóa và dữ liệu trung gian.
- **Nhầm giảm batch size là giải pháp chắc chắn** — cách này giảm một phần nhu cầu bộ nhớ nhưng không loại bỏ chi phí cố định của mô hình.
- **Nhầm GPU lớn hơn hoặc nhiều GPU là lựa chọn dễ tiếp cận** — đây là hướng khả dĩ nhưng có chi phí và độ phức tạp cao.

## 10. Giải thích bằng lời của bạn
1. Vì sao tokenizer của mô hình trước có thể gây lỗi sau khi đổi mô hình?
2. Những thành phần nào ngoài trọng số cần bộ nhớ khi huấn luyện?
3. Khi nào giảm batch size và sequence length không còn đủ?
4. Vì sao các kỹ thuật tối ưu hiệu suất quan trọng với người học dùng GPU phổ thông?

## 11. Câu hỏi ôn tập

### Câu 1
Khi đổi cấu hình sang LLaMA nhưng gặp lỗi sai lớp tokenizer, bước nào phù hợp nhất?

A. Giữ lớp tokenizer cũ và tăng batch size  
B. Xóa trường tokenizer sai để tải tokenizer từ cấu hình gốc  
C. Giảm độ dài chuỗi cho đến khi tokenizer tự đổi  
D. Chuyển ngay sang nhiều GPU mà không kiểm tra cấu hình  

**Đáp án:** B. **Giải thích:** Tokenizer cần khớp mô hình; giảm batch hay đổi GPU không sửa trường cấu hình sai.

### Câu 2
Thành phần nào sau đây có thể chiếm bộ nhớ trong huấn luyện toàn phần? (chọn nhiều)

A. Trọng số mô hình  
B. Gradient  
C. Trạng thái trình tối ưu hóa  
D. Dữ liệu và giá trị trung gian  

**Đáp án:** A, B, C, D. **Giải thích:** Tất cả đều có thể cần vùng nhớ GPU trong quá trình huấn luyện.

### Câu 3
Đúng hay sai: Giảm batch size và sequence length luôn đủ để huấn luyện mô hình 8B toàn phần trên GPU tiêu dùng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các cách giảm này không loại bỏ nhu cầu bộ nhớ cho trọng số, gradient và trạng thái tối ưu hóa; theo thí nghiệm trong khóa, cấu hình thấp nhất vẫn hết bộ nhớ.

### Câu 4
LLaMA thuộc loại mô hình nào trong ngữ cảnh sinh văn bản?

A. Mô hình sinh ngôn ngữ nhân quả  
B. Mô hình chỉ phân loại văn bản  
C. Bộ tối ưu hóa không có tokenizer  
D. Mô hình chỉ lưu trữ embedding tĩnh  

**Đáp án:** A. **Giải thích:** LLaMA dự đoán token tiếp theo dựa trên ngữ cảnh đứng trước; các lựa chọn còn lại không mô tả đúng bản chất này.

### Câu 5
Vì sao GPU lớn hơn như A100/H100 hoặc huấn luyện đa GPU có thể được cân nhắc nhưng khó tiếp cận?

A. Chúng khiến tokenizer không cần cấu hình  
B. Chúng loại bỏ hoàn toàn nhu cầu dữ liệu huấn luyện  
C. Chúng là hướng khả thi nhưng đắt đỏ và khó tiếp cận với người học phổ thông  
D. Chúng luôn làm giảm chất lượng mô hình  

**Đáp án:** C. **Giải thích:** Đây là các hướng phần cứng khả dĩ, nhưng chi phí và khả năng tiếp cận là rào cản.

### Câu 6
Đúng hay sai: Nếu OOM xảy ra ngay khi tải mô hình, chỉ cần kiểm tra tokenizer là đủ để giải quyết.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tokenizer có thể gây lỗi cấu hình riêng; OOM cần kiểm tra khả năng chứa mô hình và trạng thái huấn luyện trên GPU.

### Câu 7
Nêu quy trình ngắn gọn khi cấu hình mô hình đã đúng nhưng GPU vẫn báo hết bộ nhớ.

**Đáp án:** Thử giảm batch size, sau đó giảm sequence length và chạy lại. Nếu vẫn hết bộ nhớ ở cấu hình nhỏ nhất, cân nhắc kỹ thuật tiết kiệm bộ nhớ hoặc chuyển sang GPU lớn hơn hay nhiều GPU.

## 12. Tóm tắt kiến thức
- Bắt đầu từ cấu hình trước, xác nhận đúng môi trường Python và mô hình mới.
- Xóa trường tokenizer thừa kế sai để tải tokenizer phù hợp với cấu hình gốc.
- Bộ nhớ huấn luyện cần cho trọng số, gradient, trạng thái tối ưu hóa, dữ liệu và giá trị trung gian.
- Giảm batch size và sequence length có thể giúp nhưng không bảo đảm giải quyết OOM.
- GPU lớn hơn hoặc đa GPU là khả năng thực tế, còn kỹ thuật tiết kiệm bộ nhớ giúp việc huấn luyện dễ tiếp cận hơn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn.
- Axolotl, PyTorch, LLaMA, tokenizer, Adam, PEFT, LoRA.

## 14. Bài học tiếp theo
Học [PEFT và LoRA: tinh chỉnh hiệu quả tham số](./02-peft-va-lora-tinh-chinh-hieu-qua-tham-so.md) để hiểu cách cập nhật một phần nhỏ tham số thay vì huấn luyện toàn bộ mô hình.
