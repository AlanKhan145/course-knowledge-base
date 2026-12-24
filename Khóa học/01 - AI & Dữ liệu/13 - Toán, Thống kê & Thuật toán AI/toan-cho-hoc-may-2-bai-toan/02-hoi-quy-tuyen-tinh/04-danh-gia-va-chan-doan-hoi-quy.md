---
id: "toan-hoc-may-2--09"
title: "Đánh giá và chẩn đoán hồi quy"
description: "Chọn thước đo phù hợp, đọc phần dư và kiểm tra độ tin cậy của mô hình hồi quy trên dữ liệu mới."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "hoi-quy", "danh-gia-mo-hinh", "chan-doan"]
objectives:
  - "Giải thích và lựa chọn MAE, RMSE hoặc R bình phương theo mục đích đánh giá."
  - "Đọc đồ thị phần dư để nhận diện phi tuyến, phương sai thay đổi và điểm ảnh hưởng mạnh."
  - "Liệt kê các kiểm tra về giả định nhiễu, đa cộng tuyến, ngoại suy và chính quy hóa."
  - "Vận dụng đường cơ sở và xác thực chéo để so sánh mô hình hồi quy."
prerequisites:
  - "Hồi quy Bayes, dự báo hậu nghiệm và phép chiếu trực giao"
assessment: true
---

# Đánh giá và chẩn đoán hồi quy

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chọn thước đo lỗi và đọc dấu hiệu cho biết mô hình hồi quy đang bỏ sót cấu trúc nào. Chẩn đoán tốt giúp ta biết mô hình có đáng tin khi dự báo dữ liệu mới hay cần điều chỉnh.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một mô hình có thể dự đoán sát các điểm huấn luyện nhưng vẫn sai khi gặp dữ liệu mới. Vì vậy, ta cần đánh giá trên dữ liệu chưa dùng để khớp tham số, đồng thời chẩn đoán phần dư để tìm nguyên nhân lỗi. Bài này nối tiếp hồi quy Bayes và phép chiếu trực giao bằng một quy trình thực hành để kiểm tra mô hình. Ta sẽ chọn thước đo, đặt đường cơ sở, dùng xác thực chéo và kiểm tra các giới hạn trước khi tin vào kết quả.

## 2. Mục tiêu học tập

- [ ] Giải thích và lựa chọn MAE, RMSE hoặc R bình phương theo mục đích đánh giá.
- [ ] Đọc đồ thị phần dư để nhận diện phi tuyến, phương sai thay đổi và điểm ảnh hưởng mạnh.
- [ ] Liệt kê các kiểm tra về giả định nhiễu, đa cộng tuyến, ngoại suy và chính quy hóa.
- [ ] Vận dụng đường cơ sở và xác thực chéo để so sánh mô hình hồi quy.

## 3. Kiến thức cần chuẩn bị

Đọc [Hồi quy Bayes, dự báo hậu nghiệm và phép chiếu trực giao](./03-hoi-quy-bayes-du-bao-hau-nghiem-va-phep-chieu-truc.md). Cần nhớ rằng dự đoán hồi quy là giá trị liên tục, và phần dư tại điểm $i$ thường được định nghĩa là $e_i=y_i-\hat y_i$. Phần dư dương nghĩa là mô hình dự đoán thấp hơn quan sát.

## 4. Thử đoán trước

1. Nếu hai mô hình có RMSE tương tự nhưng một mô hình có MAE thấp hơn, điều đó gợi ý gì về các lỗi lớn?
2. Đồ thị phần dư tạo thành hình phễu có thể báo hiệu vấn đề nào?
3. Vì sao điểm số trên tập huấn luyện không đủ để chọn mô hình?

## 5. Kiến thức cốt lõi

### 5.1. Chọn thước đo theo câu hỏi

Với $N$ quan sát và phần dư $e_i$, **mean absolute error** (MAE, sai số tuyệt đối trung bình) là $\frac{1}{N}\sum_i |e_i|$. Nó dễ diễn giải theo đơn vị của biến đích và ít bị chi phối bởi một vài lỗi cực lớn hơn RMSE.

**Root mean squared error** (RMSE, căn sai số bình phương trung bình) là $\sqrt{\frac{1}{N}\sum_i e_i^2}$. RMSE cũng cùng đơn vị với biến đích, nhưng bình phương làm lỗi lớn bị phạt mạnh. Chọn RMSE khi sai số lớn đặc biệt tốn kém; chọn MAE khi muốn mô tả mức lệch điển hình mà không để vài điểm cực đoan chi phối quá nhiều.

**Coefficient of determination** ($R^2$, hệ số xác định) thường được tính là $1-\frac{\sum_i e_i^2}{\sum_i(y_i-\bar y)^2}$. Nó so sánh tổng bình phương lỗi với đường dự đoán hằng bằng trung bình trên cùng tập dữ liệu. $R^2$ không phải phần trăm dự đoán đúng; có thể âm trên dữ liệu đánh giá nếu mô hình tệ hơn đường trung bình. Với tập ngoài mẫu, $R^2$ cũng có thể âm.

| Thước đo | Nhấn mạnh | Cách đọc | Giới hạn |
|---|---|---|---|
| MAE | Lỗi tuyệt đối | Lỗi trung bình theo đơn vị đích | Không phạt mạnh lỗi cực lớn |
| RMSE | Lỗi bình phương | Cùng đơn vị đích, nhạy với lỗi lớn | Có thể bị vài điểm ngoại lệ chi phối |
| $R^2$ | So với dự đoán trung bình | Tỷ lệ biến thiên được cải thiện so với đường trung bình | Không cho biết độ lớn lỗi theo đơn vị gốc |

### 5.2. Đặt đường cơ sở và so sánh công bằng

**Baseline** (đường cơ sở) là dự đoán đơn giản để làm mốc. Với mục tiêu liên tục, có thể dùng trung bình hoặc trung vị của mục tiêu trong tập huấn luyện; chọn trung bình nếu tối ưu bình phương lỗi, trung vị nếu tối ưu tuyệt đối. Mô hình phức tạp chỉ có ích nếu cải thiện mốc này trên dữ liệu đánh giá.

**Cross-validation** (xác thực chéo) chia dữ liệu huấn luyện thành các phần. Mỗi lượt dùng một phần để đánh giá và các phần còn lại để huấn luyện; sau đó tổng hợp điểm qua các lượt. Nó giúp so sánh ổn định hơn một lần chia ngẫu nhiên, nhưng không cho phép dùng tập kiểm tra cuối để chọn tham số. Với dữ liệu theo thời gian, cần chia theo thứ tự thời gian để tránh dùng tương lai dự báo quá khứ.

### 5.3. Đọc đồ thị phần dư

Vẽ phần dư theo giá trị dự đoán hoặc theo từng biến đầu vào. Mẫu lý tưởng là đám mây quanh 0, không có hình dạng rõ và độ rộng tương đối ổn định. Đường cong gợi ý quan hệ phi tuyến chưa được mô hình hóa; hình phễu gợi ý phương sai thay đổi; một điểm xa có thể là ngoại lệ hoặc quan sát có ảnh hưởng mạnh.

```mermaid
flowchart TD
A["Sai số dự đoán"] --> B["Tính phần dư"]
B --> C["Vẽ theo dự đoán và đầu vào"]
C --> D["Tìm mẫu cong hoặc hình phễu"]
C --> E["Kiểm tra điểm xa và ảnh hưởng"]
D --> F["Điều chỉnh giả định hoặc đặc trưng"]
E --> F
```

### 5.4. Kiểm tra giới hạn của mô hình

Phần dư là ước lượng của nhiễu, nhưng không tự động chứng minh nhiễu độc lập, trung bình bằng 0 hay có phương sai không đổi. **Multicollinearity** (đa cộng tuyến) xảy ra khi các biến đầu vào liên hệ tuyến tính mạnh; khi đó hệ số có thể bất ổn dù dự đoán vẫn khá tốt. **Extrapolation** (ngoại suy) là dự đoán ngoài vùng đầu vào đã quan sát; một đường hồi quy tuyến tính có thể cho con số nhưng dữ liệu không bảo đảm xu hướng ấy tiếp tục.

**Regularization** (chính quy hóa) hạn chế độ lớn hệ số để giảm độ nhạy và quá khớp. Cần đánh giá độ nhạy với cường độ chính quy hóa: nếu dự đoán thay đổi mạnh khi tham số này đổi nhẹ, kết luận còn mong manh. Chuẩn hóa đặc trưng và chọn tham số chính quy hóa phải được thực hiện bên trong từng lượt huấn luyện của xác thực chéo để tránh rò rỉ thông tin.

## 6. Giải thích chi tiết

Đánh giá trả lời “mô hình sai bao nhiêu trên dữ liệu đại diện cho tình huống sử dụng?”, còn chẩn đoán trả lời “sai theo cách nào, và vì sao?”. Một con số tổng hợp không thay thế đồ thị. Ví dụ, hai mô hình có cùng RMSE có thể khác nhau: một mô hình sai đều, mô hình kia rất tốt ở hầu hết vùng nhưng sai lớn tại một nhóm điểm.

Đơn vị cũng quan trọng. MAE và RMSE giữ đơn vị của biến đích, nên nếu dự báo thời gian tính bằng phút, lỗi cũng tính bằng phút. $R^2$ không có đơn vị, hữu ích để so sánh với đường trung bình trong cùng dữ liệu, nhưng không nên dùng đơn độc giữa các tập có độ biến thiên mục tiêu rất khác nhau.

> [!TIP] Đọc theo mục đích
> Nếu lỗi lớn gây hậu quả lớn, xem RMSE và kiểm tra từng phần dư lớn. Nếu cần mức sai lệch điển hình dễ giao tiếp, xem MAE. Luôn kèm đơn vị và cách chia dữ liệu.

Khi phần dư có hình cong, có thể thêm đặc trưng phi tuyến hoặc đổi dạng mô hình, nhưng phải kiểm tra trên dữ liệu đánh giá. Khi độ rộng phần dư tăng theo mức dự đoán, sai số có thể phụ thuộc vào quy mô; biến đổi mục tiêu hoặc mô hình hóa phương sai có thể phù hợp, tùy bài toán. Điểm ảnh hưởng mạnh không nên bị xóa tự động: trước hết kiểm tra lỗi nhập liệu, tính hợp lệ và ý nghĩa thực tế.

> [!WARNING] Tránh rò rỉ
> Không chọn đặc trưng, chuẩn hóa dữ liệu hay tinh chỉnh chính quy hóa bằng tập kiểm tra cuối. Nếu đã xem điểm kiểm tra nhiều lần để sửa mô hình, tập đó không còn là đánh giá độc lập.

Đa cộng tuyến thường làm việc diễn giải hệ số khó hơn: nhiều bộ hệ số có thể tạo dự đoán gần giống nhau. Có thể xem tương quan giữa đầu vào hoặc độ ổn định của hệ số qua các lượt chia dữ liệu. Tập trung vào dự đoán thì vẫn cần kiểm tra hiệu năng; tập trung giải thích hệ số thì cần thận trọng hơn.

## 7. Ví dụ minh họa

Giả sử một nhóm dự báo thời gian giao hàng bằng quãng đường. Họ cân nhắc đường thẳng và mô hình có thêm đặc trưng bình phương quãng đường.

1. Nhóm lấy một phần dữ liệu làm tập đánh giá, còn lại để huấn luyện. Họ đặt đường cơ sở bằng trung vị thời gian giao hàng của tập huấn luyện.
2. Họ tính MAE, RMSE và $R^2$ trên cùng tập đánh giá. MAE cho biết sai lệch điển hình theo phút; RMSE cho biết liệu có một số chuyến bị dự báo lệch rất nhiều; $R^2$ cho biết mô hình cải thiện ra sao so với dự đoán trung bình.
3. Họ lặp xác thực chéo trên dữ liệu huấn luyện để so sánh hai dạng mô hình. Nếu mô hình bậc hai thường tốt hơn trong các lượt, đó là bằng chứng hỗ trợ, chưa phải bảo đảm.
4. Họ vẽ phần dư theo quãng đường. Nếu ở quãng đường dài phần dư phân tán rộng hơn, cần xem phương sai thay đổi; nếu có đường cong, dạng tuyến tính có thể bỏ sót cấu trúc.
5. Trước khi kết luận, họ kiểm tra các chuyến có ảnh hưởng lớn và xác nhận vùng quãng đường trong tập đánh giá nằm trong phạm vi đã quan sát. Không nên tin dự báo xa ngoài phạm vi đó chỉ vì đường cong cho ra số.

## 8. Thực hành

Một mô hình dự báo mức tiêu thụ điện có phần dư tạo thành hình phễu khi vẽ theo giá trị dự đoán. Có vài điểm phần dư rất lớn, còn MAE thấp hơn đường cơ sở nhưng RMSE gần bằng đường cơ sở.

- [ ] Nêu điều hình phễu gợi ý.
- [ ] Chọn thước đo cần xem kỹ để hiểu các lỗi rất lớn và giải thích vì sao.
- [ ] Nêu một bước kiểm tra trước khi loại bỏ các điểm phần dư lớn.
- [ ] Đề xuất cách so sánh lại mô hình mà không dùng tập kiểm tra để tinh chỉnh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Hình phễu gợi ý phương sai phần dư thay đổi theo mức dự đoán. RMSE cần được xem kỹ vì bình phương làm lỗi lớn đóng góp nhiều. Trước khi loại điểm, kiểm tra dữ liệu nhập và xác định các quan sát có hợp lệ trong bối cảnh hay không. So sánh mô hình bằng xác thực chéo trong tập huấn luyện, giữ riêng tập kiểm tra cuối cho đánh giá sau cùng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm RMSE với MAE** — cả hai cùng đơn vị, nhưng RMSE phạt lỗi lớn mạnh hơn.
- **Nhầm $R^2$ với độ chính xác** — $R^2$ so sánh mức phù hợp với đường trung bình, không phải tỷ lệ dự đoán đúng.
- **Nhầm phần dư ngẫu nhiên với bằng chứng mọi giả định đều đúng** — đồ thị không thể xác nhận đầy đủ độc lập hay phân phối nhiễu.
- **Nhầm điểm ngoại lệ với điểm cần xóa** — xác minh dữ liệu và bối cảnh trước khi quyết định xử lý.

## 10. Giải thích bằng lời của bạn

1. Khi nào RMSE hữu ích hơn MAE, và vì sao?
2. Bạn sẽ mô tả một đồ thị phần dư “không có mẫu rõ” như thế nào?
3. Vì sao đa cộng tuyến có thể làm hệ số bất ổn nhưng dự đoán vẫn tốt?
4. Bạn sẽ tổ chức đường cơ sở, xác thực chéo và tập kiểm tra cuối ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Một nhóm cần thước đo cùng đơn vị với mục tiêu và muốn phạt mạnh các dự đoán sai rất lớn. Nên ưu tiên thước đo nào?

A. RMSE, vì bình phương làm lỗi lớn có ảnh hưởng đáng kể hơn trước khi lấy căn.  
B. MAE, vì trị tuyệt đối làm mọi sai số cùng đơn vị và phạt lỗi lớn nhất.  
C. $R^2$, vì luôn biểu thị phần trăm dự đoán chính xác của từng điểm.  
D. Trung bình mục tiêu, vì đây là thước đo lỗi không cần dự đoán.  

**Đáp án:** A. **Giải thích:** RMSE cùng đơn vị mục tiêu và nhạy hơn với lỗi lớn; MAE ít nhạy hơn, còn $R^2$ không phải phần trăm đúng.

### Câu 2

Đồ thị phần dư theo giá trị dự đoán có dạng cong rõ rệt quanh đường 0. Diễn giải nào hợp lý nhất?

A. Các biến đầu vào chắc chắn độc lập với nhau.  
B. Có thể mô hình đang bỏ sót quan hệ phi tuyến.  
C. Mô hình chắc chắn ngoại suy chính xác.  
D. Phần dư có phương sai bằng 0 ở mọi điểm.  

**Đáp án:** B. **Giải thích:** Mẫu cong gợi ý cấu trúc phi tuyến chưa được mô hình nắm bắt; cần kiểm tra thêm bằng đặc trưng hoặc mô hình phù hợp.

### Câu 3

Đúng hay sai: Nếu $R^2$ cao trên tập huấn luyện thì mô hình chắc chắn tổng quát hóa tốt.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm huấn luyện có thể cao do quá khớp; cần đánh giá trên dữ liệu chưa dùng để khớp mô hình.

### Câu 4

Chọn nhiều: Những thực hành nào giúp so sánh mô hình hồi quy đáng tin hơn?

A. So sánh với đường cơ sở phù hợp trên cùng cách chia dữ liệu.  
B. Chọn mô hình dựa duy nhất vào lỗi huấn luyện nhỏ nhất.  
C. Dùng xác thực chéo trong tập huấn luyện để ước lượng hiệu năng.  
D. Tinh chỉnh tham số nhiều lần trên tập kiểm tra cuối.  

**Đáp án:** A, C. **Giải thích:** Đường cơ sở tạo mốc và xác thực chéo hỗ trợ so sánh; chọn bằng lỗi huấn luyện dễ quá khớp, còn tinh chỉnh trên tập kiểm tra làm rò rỉ thông tin.

### Câu 5

Một điểm có phần dư rất lớn. Việc nên làm đầu tiên là gì?

A. Xóa điểm ngay để giảm RMSE.  
B. Tăng bậc đa thức cho tới khi điểm được khớp.  
C. Kiểm tra độ chính xác dữ liệu và tính hợp lệ của điểm trong bối cảnh.  
D. Bỏ qua mọi đồ thị vì chỉ số tổng hợp đã đủ.  

**Đáp án:** C. **Giải thích:** Điểm lớn có thể do lỗi hoặc phản ánh tình huống thật; cần xác minh trước khi quyết định xử lý.

### Câu 6

Đồ thị phần dư có độ phân tán tăng dần khi giá trị dự đoán tăng. Dấu hiệu đó thường gợi ý điều gì?

A. Phương sai phần dư có thể thay đổi theo mức dự đoán.  
B. Tất cả hệ số hồi quy đều bằng không.  
C. Mô hình chắc chắn có đa cộng tuyến hoàn hảo.  
D. Tập kiểm tra đã được lấy mẫu ngẫu nhiên.  

**Đáp án:** A. **Giải thích:** Hình phễu thường gợi ý phương sai không ổn định; cần kiểm tra giả định và cân nhắc cách mô hình hóa phù hợp.

### Câu 7

Trả lời ngắn: Vì sao dự đoán ngoài vùng đầu vào đã quan sát cần được xem thận trọng?

**Đáp án:** Vì mô hình phải kéo dài xu hướng ra ngoài vùng có dữ liệu hỗ trợ. Quan hệ thực tế có thể đổi khác, nên kết quả ngoại suy thường có độ tin cậy thấp hơn.

## 12. Tóm tắt kiến thức

- MAE dễ diễn giải, RMSE nhạy với lỗi lớn, còn $R^2$ so sánh với dự đoán trung bình.
- Luôn dùng đường cơ sở và đánh giá mô hình trên dữ liệu không dùng để khớp.
- Phần dư có mẫu cong, hình phễu hoặc điểm xa là tín hiệu cần điều tra.
- Kiểm tra nhiễu, đa cộng tuyến, ngoại suy và độ nhạy với chính quy hóa trước khi diễn giải.
- Xác thực chéo hỗ trợ so sánh; tập kiểm tra cuối cần được giữ khỏi bước tinh chỉnh.

## 13. Tài liệu tham khảo

- Toán cho học máy II: bốn bài toán trung tâm
- Mathematics for Machine Learning
- Hồi quy tuyến tính và chẩn đoán phần dư
- Xác thực chéo và đánh giá mô hình dự đoán

## 14. Bài học tiếp theo

[Ôn tập: Hồi quy tuyến tính](./05-on-tap-hoi-quy-tuyen-tinh.md) giúp hệ thống hóa các ý chính về mô hình, ước lượng, dự báo và đánh giá trước khi chuyển sang giảm chiều bằng PCA.
