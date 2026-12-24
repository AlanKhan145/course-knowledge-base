---
id: "dl3--04"
title: "Ôn tập: Chiến lược và mục tiêu"
description: "Hệ thống lại tính trực giao, chỉ số đánh giá, tập dev/test và hiệu suất cấp độ con người, rồi vận dụng để chọn hướng cải thiện mô hình."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "chi-so-danh-gia", "dev-test-set", "bias-variance", "on-tap"]
objectives:
  - "Giải thích tính trực giao và chọn đúng công cụ cho từng loại vấn đề"
  - "Tính precision, recall, F1 và chọn mô hình theo chỉ số tối ưu và chỉ số thỏa mãn"
  - "Vận dụng nguyên tắc thiết lập và điều chỉnh tập dev, test cùng chỉ số đánh giá"
  - "So sánh độ chệch tránh được với phương sai để quyết định hướng cải thiện"
prerequisites:
  - "Bài trước: So với hiệu suất cấp độ con người"
assessment: true
---

# Ôn tập: Chiến lược và mục tiêu

> [!SUMMARY] Tóm tắt nhanh
> Một hệ thống học máy có rất nhiều thứ để thử, và chọn sai hướng có thể mất hàng tháng. Bài này gom lại các công cụ giúp chọn đúng: tách vấn đề, đặt một mục tiêu đo được, và so lỗi của mô hình với một mốc tham chiếu.

## 1. Tổng quan

Module này trả lời ba câu hỏi mà một nhóm làm học máy gặp liên tục.

- **Đang hỏng ở khâu nào?** Tính trực giao giúp tách vấn đề thành từng phần, mỗi phần có công cụ riêng.
- **Thế nào là tốt hơn?** Một chỉ số đánh giá rõ ràng cùng tập dev, test đúng phân phối cho cả nhóm một đích ngắm chung.
- **Còn cải thiện được bao nhiêu?** Hiệu suất của con người giúp ước lượng giới hạn, từ đó biết nên giảm độ chệch hay giảm phương sai.

Bài ôn gồm bảng thuật ngữ, vài câu giải mẫu, các cặp khái niệm dễ nhầm và một đề kiểm tra. Bạn nên tự làm đề trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Giải thích tính trực giao và chọn đúng công cụ cho từng loại vấn đề.
- [ ] Tính precision, recall, F1 và chọn mô hình theo chỉ số tối ưu và chỉ số thỏa mãn.
- [ ] Vận dụng nguyên tắc thiết lập, điều chỉnh tập dev, test và chỉ số đánh giá.
- [ ] So sánh độ chệch tránh được với phương sai để quyết định hướng cải thiện.

## 3. Kiến thức cần chuẩn bị

Nếu còn thấy mơ hồ ở phần nào, hãy đọc lại bài tương ứng:

- [Chiến lược học máy và tính trực giao](./01-chien-luoc-hoc-may-va-tinh-truc-giao.md)
- [Đặt mục tiêu: một chỉ số và tập dev, test](./02-dat-muc-tieu-mot-chi-so-va-tap-dev-test.md)
- Bài trước: [So với hiệu suất cấp độ con người](./03-so-voi-hieu-suat-cap-do-con-nguoi.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Chiến lược học máy"] --> B["Tính trực giao"]
    A --> C["Đặt mục tiêu"]
    C --> D["Chỉ số tối ưu và thỏa mãn"]
    C --> E["Tập dev và test cùng phân phối"]
    B --> F["Phân tích lỗi train và dev"]
    G["Hiệu suất con người"] --> H["Ước lượng lỗi Bayes"]
    H --> F
    F --> I["Giảm độ chệch tránh được"]
    F --> J["Giảm phương sai"]
```

Chiến lược học máy là cách quyết định việc gì đáng làm trước. Đặt mục tiêu cho biết nhóm đang ngắm vào đâu. Tính trực giao cho phép chỉnh từng khâu mà ít ảnh hưởng khâu khác. Lỗi Bayes ước lượng từ con người là mốc để đọc các con số lỗi trên train và dev. Từ đó bạn chọn giảm độ chệch hay giảm phương sai.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Machine learning strategy** (chiến lược học máy) | Cách phân tích để chọn hướng cải thiện hiệu quả, tránh tốn công vào việc ít lợi ích | Hệ thống nhận diện mèo đạt 90%: cân nhắc thêm dữ liệu, đổi thuật toán hay đổi mạng |
| **Orthogonalization** (tính trực giao) | Thiết kế sao cho mỗi "núm chỉnh" tác động chủ yếu lên một mục tiêu | Vô lăng lo hướng đi, chân ga và phanh lo tốc độ |
| **Training set** (tập huấn luyện) | Dữ liệu dùng để học tham số | Ảnh dùng để cập nhật trọng số mạng |
| **Dev set** (tập phát triển) | Dữ liệu dùng để so sánh ý tưởng và chọn mô hình | Chọn một trong ba kiến trúc |
| **Test set** (tập kiểm tra) | Dữ liệu dùng để ước lượng hiệu suất cuối cùng | Đo một lần sau khi đã chốt mô hình |
| **Distribution** (phân phối dữ liệu) | Nguồn và đặc điểm thống kê của dữ liệu; dev và test phải cùng phân phối | Ảnh web nét và ảnh điện thoại mờ là hai phân phối khác nhau |
| **Overfitting** (quá khớp) | Mô hình khớp dữ liệu đã thấy tốt hơn hẳn dữ liệu mới | Lỗi train thấp, lỗi dev cao |
| **Regularization** (điều chuẩn, chính quy hóa) | Kỹ thuật hạn chế quá khớp | L2, dropout, tăng cường dữ liệu |
| **Early stopping** (dừng sớm) | Dừng huấn luyện trước khi lỗi train giảm hết, để lỗi dev không tăng | Một núm tác động cả train lẫn dev, nên kém trực giao |
| **Evaluation metric** (chỉ số đánh giá) | Con số dùng để xếp hạng các mô hình | Tỷ lệ lỗi phân loại |
| **Precision** (độ chính xác của dự đoán dương) | Trong các mẫu được đoán là dương, tỷ lệ đúng | Trong ảnh bị gán "mèo", bao nhiêu ảnh là mèo thật |
| **Recall** (độ bao phủ) | Trong các mẫu dương thật, tỷ lệ được tìm ra | Trong 100 ảnh mèo, tìm được 90 ảnh |
| **F1-score** (điểm F1) | Trung bình điều hòa của precision và recall | Gộp hai số thành một để so sánh |
| **Optimizing metric** (chỉ số tối ưu) | Tiêu chí cần đạt càng tốt càng hay | Accuracy của bộ phân loại |
| **Satisficing metric** (chỉ số thỏa mãn) | Tiêu chí chỉ cần đạt ngưỡng | Thời gian chạy không quá 100 ms |
| **Wake word** (từ kích hoạt) | Từ đánh thức thiết bị điều khiển bằng giọng nói | "Alexa", "Hey Siri", "OK Google" |
| **False positive** (báo động sai) | Đoán là có trong khi thực tế không có | Loa tự bật khi không ai gọi |
| **Human-level performance** (hiệu suất cấp độ con người) | Mức con người làm được trên cùng nhiệm vụ | Bác sĩ đọc ảnh X-quang |
| **Human-level error** (lỗi cấp độ con người) | Tỷ lệ lỗi của con người, dùng làm mốc; cần nói rõ là người nào hay nhóm nào | Một người 1%, nhóm chuyên gia 0,5% |
| **Bayes optimal error** (lỗi tối ưu Bayes) | Lỗi thấp nhất mà một ánh xạ từ $x$ sang $y$ có thể đạt | Âm thanh quá nhiễu thì không ai nghe ra |
| **Avoidable bias** (độ chệch tránh được) | Lỗi train trừ lỗi Bayes (ước lượng) | Train 8%, Bayes 1% thì bằng 7% |
| **Variance** (phương sai) | Ở module này, đo bằng lỗi dev trừ lỗi train | Train 8%, dev 10% thì bằng 2% |
| **Structured data** (dữ liệu có cấu trúc) | Dữ liệu dạng bảng, trường rõ ràng | Lịch sử bấm quảng cáo, hồ sơ vay |

Công thức cần thuộc, với TP là dương thật, FP là dương giả, FN là âm giả:

$$\text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall} = \frac{TP}{TP + FN}, \qquad F_1 = \frac{2PR}{P + R}$$

Đoạn mã sau minh họa cách chọn mô hình khi có một chỉ số tối ưu và một chỉ số thỏa mãn. Số liệu là giả định.

```python
models = [("X", 0.91, 70), ("Y", 0.93, 90), ("Z", 0.96, 400)]  # (tên, accuracy, ms)

feasible = [m for m in models if m[2] <= 100]  # bước 1: lọc theo chỉ số thỏa mãn
best = max(feasible, key=lambda m: m[1])       # bước 2: lấy chỉ số tối ưu cao nhất
print(best[0])
```

Với $N$ tiêu chí, cách làm thường dùng là chọn 1 tiêu chí tối ưu và $N-1$ tiêu chí thỏa mãn. Gộp bằng công thức, ví dụ accuracy trừ 0,5 lần thời gian chạy, cũng được, nhưng hệ số dễ mang tính gượng ép.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Orthogonalization là tính trực giao, không phải chính quy hóa (regularization). Phương sai được đo giữa lỗi train và lỗi dev, không phải lỗi test. Thêm dữ liệu chủ yếu giúp giảm phương sai, thường không chữa được độ chệch cao. Khi lỗi train 0,3% và lỗi Bayes là 0,1%, phần chênh 0,2% là độ chệch tránh được, không phải quá khớp.

## 6. Ví dụ minh họa

### Giải mẫu: tính F1

Đề ở Câu 3 cho mô hình A có $P = 0{,}90$, $R = 0{,}60$ và mô hình B có $P = R = 0{,}75$.

1. Tính tay cho A: $F_1 = \frac{2 \times 0{,}90 \times 0{,}60}{0{,}90 + 0{,}60} = \frac{1{,}08}{1{,}50} = 0{,}72$.
2. Với B, precision bằng recall nên $F_1 = 0{,}75$.
3. Chọn B.

Trung bình cộng của cả hai đều là 0,75 nên không phân biệt được. Trung bình điều hòa phạt mô hình có một trong hai số thấp. Nhìn riêng precision thì A hơn, nhưng như vậy là bỏ qua việc A sót nhiều mẫu dương.

### Giải mẫu: cùng lỗi, khác kết luận

Câu 11 và Câu 12 có cùng lỗi train 8% và dev 10%, chỉ khác lỗi của con người.

| Lỗi cấp con người | Độ chệch tránh được | Phương sai | Ưu tiên |
|---|---|---|---|
| 1% | 7% | 2% | Giảm độ chệch |
| 7,5% | 0,5% | 2% | Giảm phương sai |

Cách làm: ước lượng lỗi Bayes, tính hai khoảng cách, rồi xử lý khoảng lớn hơn trước. Phương án "lỗi dev 10% cao nên phải thêm dữ liệu" là bẫy, vì nó chưa tách 10% đó thành các phần.

### Giải mẫu: khi mô hình vượt con người

Câu 14 có nhóm chuyên gia đạt 0,5%, mô hình đạt train 0,3% và dev 0,4%.

1. Phương sai vẫn tính được: $0{,}4\% - 0{,}3\% = 0{,}1\%$.
2. Lỗi Bayes không cao hơn mức con người đã đạt. Nhưng nó có thể là 0,3%, 0,1% hay thấp hơn nữa.
3. Do đó chưa biết độ chệch tránh được bằng bao nhiêu.

Mọi phương án khẳng định chắc chắn "đã quá khớp" hoặc lấy 0,5% làm lỗi Bayes đều bị loại. Con số 0,5% lúc này chỉ còn là chặn trên.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Trực giao và chính quy hóa | Trực giao là nguyên tắc tách các núm chỉnh. Chính quy hóa là một nhóm kỹ thuật giảm quá khớp |
| Precision và accuracy | Precision chỉ xét các mẫu bị đoán là dương. Accuracy xét mọi dự đoán |
| Precision và recall | Mẫu số của precision là số được đoán dương. Mẫu số của recall là số dương thật |
| Chỉ số tối ưu và thỏa mãn | Tối ưu thì càng tốt càng hay. Thỏa mãn thì qua ngưỡng là đủ |
| Dev và test | Dev để chọn mô hình. Đã chỉnh theo tập nào thì tập đó đang đóng vai dev |
| Lỗi con người và lỗi Bayes | Lỗi con người là số đo được, dùng để ước lượng. Lỗi Bayes là giới hạn lý thuyết |
| Độ chệch tránh được và phương sai | Độ chệch: từ Bayes đến train. Phương sai: từ train đến dev |

Lỗi theo từng tầng cũng hay bị chữa nhầm:

| Kém ở đâu | Công cụ nên nghĩ tới |
|---|---|
| Tập train | Mạng lớn hơn, huấn luyện lâu hơn, Adam hoặc thuật toán tối ưu khác |
| Tập dev | Regularization, thêm dữ liệu train |
| Tập test | Tập dev lớn hơn |
| Thực tế | Xem lại hàm mất mát, chỉ số và phân phối của dev, test |

> [!WARNING] Đừng cố giữ mục tiêu sai
> Nếu chỉ số xếp một mô hình kém hơn trong thực tế lên trên, hãy sửa chỉ số hoặc tập dev, test. Tiếp tục tối ưu theo mục tiêu cũ chỉ làm lãng phí công sức.

## 8. Câu hỏi ôn tập

### Câu 1

Một mô hình có lỗi train thấp, gần mức con người, nhưng lỗi dev cao hơn nhiều. Dev và train cùng phân phối. Theo tính trực giao, nên chỉnh "núm" nào trước?

A. Tăng số lớp và số đơn vị ẩn để mô hình khớp tập train chặt hơn nữa  
B. Tăng cường regularization hoặc thu thập thêm dữ liệu train  
C. Đổi thuật toán tối ưu để hàm mất mát trên tập train giảm nhanh hơn  
D. Mở rộng tập test để phép đo hiệu suất cuối cùng có độ tin cậy cao hơn  

**Đáp án:** B. **Giải thích:** Đây là dấu hiệu phương sai cao, và B nhắm đúng vào đó. A và C giúp khớp tập train, vốn đã ổn. D chỉ làm phép đo test chắc hơn, không làm mô hình tốt lên.

### Câu 2

(chọn nhiều) Lỗi train của một mô hình cao hơn nhiều so với lỗi Bayes ước lượng. Những việc nào nhắm trực tiếp vào vấn đề này?

A. Huấn luyện một mạng lớn hơn  
B. Tăng hệ số L2 để trọng số nhỏ lại và mô hình đơn giản hơn  
C. Dùng thuật toán tối ưu tốt hơn, chẳng hạn Adam  
D. Thu thập thêm dữ liệu dev để việc so sánh các mô hình ổn định hơn  

**Đáp án:** A, C. **Giải thích:** Độ chệch cao được xử lý bằng mô hình mạnh hơn hoặc tối ưu tốt hơn. B làm mô hình khó khớp tập train hơn. D chỉ cải thiện phép đo, không giảm lỗi train.

### Câu 3

Mô hình A có precision 90% và recall 60%. Mô hình B có precision 75% và recall 75%. Nếu dùng F1 làm chỉ số duy nhất, kết luận nào đúng?

A. Chọn A, vì F1 của A là 75% còn F1 của B là 72%  
B. Chọn A, vì precision 90% của A cao hơn hẳn precision 75% của B  
C. Chọn B, vì F1 là 75% so với 72%  
D. Hai mô hình ngang nhau, vì trung bình cộng của mỗi bên đều là 75%  

**Đáp án:** C. **Giải thích:** F1 của A là $\frac{2 \times 0{,}9 \times 0{,}6}{1{,}5} = 72\%$, của B là 75%. A gán ngược hai giá trị. B chỉ nhìn một chỉ số. D dùng trung bình cộng, không phải F1.

### Câu 4

Một bộ phân loại mèo cho kết quả: 80 dương thật, 20 dương giả, 40 âm giả. Precision và recall là bao nhiêu?

A. Precision 80%, recall khoảng 66,7%  
B. Precision khoảng 66,7%, còn recall là 80%  
C. Precision khoảng 57,1%, còn recall khoảng 66,7%  
D. Precision 80%, còn recall là 50% tính trên số âm giả  

**Đáp án:** A. **Giải thích:** Precision $= 80 / (80 + 20) = 80\%$. Recall $= 80 / (80 + 40) \approx 66{,}7\%$. B đảo hai chỉ số. C tính sai mẫu số của precision. D dùng sai công thức recall.

### Câu 5

Yêu cầu: tối ưu accuracy, với điều kiện thời gian chạy không quá 100 ms. Nên chọn mô hình nào?

| Mô hình | Accuracy | Thời gian chạy |
|---|---|---|
| M1 | 90% | 80 ms |
| M2 | 95% | 1500 ms |
| M3 | 91% | 60 ms |
| M4 | 92% | 95 ms |

A. M1, vì thời gian chạy 80 ms nằm an toàn dưới ngưỡng cho phép  
B. M2, vì có accuracy cao nhất trong cả bốn mô hình được xét  
C. M3, vì chạy nhanh nhất và vẫn có accuracy cao hơn M1  
D. M4, vì accuracy cao nhất trong nhóm đạt ngưỡng  

**Đáp án:** D. **Giải thích:** M2 bị loại do vượt 100 ms. Trong M1, M3, M4 thì M4 có accuracy cao nhất. A và C coi thời gian chạy như thứ cần tối ưu, trong khi nó chỉ cần đạt ngưỡng.

### Câu 6

Giả sử nhóm của bạn làm hệ thống nhận diện từ kích hoạt cho loa thông minh. Cách đặt mục tiêu nào hợp lý nhất?

A. Giảm báo động sai về mức thấp nhất, còn tỷ lệ phát hiện đúng chỉ cần khác không  
B. Tối đa tỷ lệ phát hiện đúng, giữ báo động sai không quá 1 lần mỗi 24 giờ  
C. Theo dõi riêng cả hai chỉ số và để từng thành viên tự chọn mô hình mình thích  
D. Chỉ tối đa tỷ lệ phát hiện đúng, bỏ qua số lần thiết bị tự bật khi không ai gọi  

**Đáp án:** B. **Giải thích:** Phát hiện đúng là chỉ số tối ưu, báo động sai là chỉ số thỏa mãn. A cho phép một thiết bị gần như không phản hồi. C không tạo ra cách xếp hạng chung. D chấp nhận thiết bị gây phiền.

### Câu 7

Giả sử một công ty cho vay có dữ liệu từ khu vực thu nhập trung bình và khu vực thu nhập thấp, và mô hình phải phục vụ cả hai. Nên lập tập dev và test thế nào?

A. Dev lấy từ khu vực trung bình, test lấy từ khu vực thấp để kiểm tra khả năng tổng quát  
B. Cả dev và test lấy từ khu vực có nhiều dữ liệu hơn để phép đo ổn định  
C. Trộn dữ liệu hai khu vực rồi chia ngẫu nhiên thành dev và test  
D. Dev lấy từ khu vực thấp, test lấy từ khu vực trung bình vì dev quan trọng hơn  

**Đáp án:** C. **Giải thích:** Dev và test cần cùng phân phối và phản ánh dữ liệu sẽ gặp. A và D khiến nhóm tối ưu vào một đích rồi bị chấm ở đích khác. B bỏ sót một nhóm khách hàng mà mô hình phải phục vụ.

### Câu 8

Đúng hay sai: Khi có 1.000.000 mẫu, cách chia 98% train, 1% dev và 1% test có thể là hợp lý, vì mỗi tập dev, test vẫn có khoảng 10.000 mẫu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dev và test cần đủ lớn để đo đáng tin, không nhất thiết chiếm 20% đến 30%. Phần dữ liệu còn lại nên dành cho huấn luyện. Nếu cần phân biệt những chênh lệch rất nhỏ thì phải dùng tập đánh giá lớn hơn.

### Câu 9

Đúng hay sai: Nhóm liên tục tinh chỉnh mô hình theo kết quả trên tập test, và điểm test cuối cùng vẫn là ước lượng không thiên lệch về hiệu suất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi đã chỉnh theo một tập, tập đó đang đóng vai dev. Điểm số trên nó thường lạc quan hơn thực tế. Muốn ước lượng khách quan cần một tập test chưa dùng để ra quyết định.

### Câu 10

Giả sử thuật toán A có lỗi phân loại mèo thấp hơn thuật toán B, nhưng A để lọt ảnh khiêu dâm đến người dùng còn B thì không. Nên làm gì?

A. Sửa chỉ số đánh giá, đặt trọng số lỗi cao hơn cho ảnh khiêu dâm  
B. Triển khai A, vì chỉ số đã chọn từ đầu cần được giữ nguyên trong suốt dự án  
C. Xóa mọi ảnh khiêu dâm khỏi tập dev để chỉ số của A phản ánh đúng khả năng nhận mèo  
D. Tăng kích thước tập train và giữ nguyên cách tính lỗi để A tự khắc phục  

**Đáp án:** A. **Giải thích:** Chỉ số đang xếp hạng sai so với mong muốn thật nên cần đổi. B bám vào mục tiêu sai. C che mất chính lỗi cần đo. D không cho nhóm biết lỗi đó đã giảm hay chưa.

### Câu 11

Lỗi cấp con người là 1% và được dùng để ước lượng lỗi Bayes. Mô hình có lỗi train 8%, lỗi dev 10%. Nên ưu tiên gì?

A. Giảm phương sai, vì lỗi dev là con số lớn nhất trong ba con số  
B. Giảm phương sai, vì khoảng cách 2% giữa dev và train lớn hơn lỗi con người  
C. Dừng cải thiện, vì mô hình đã đúng trên phần lớn các mẫu  
D. Giảm độ chệch tránh được  

**Đáp án:** D. **Giải thích:** Độ chệch tránh được là 7%, phương sai là 2%. A và B so sánh sai các đại lượng. C bỏ qua khoảng cách lớn so với mức con người.

### Câu 12

Với một bộ ảnh rất mờ, lỗi cấp con người là 7,5% và được dùng để ước lượng lỗi Bayes. Mô hình có lỗi train 8%, lỗi dev 10%. Việc nào phù hợp nhất?

A. Huấn luyện mạng lớn hơn nhiều để đưa lỗi train từ 8% về gần 0%  
B. Thêm dữ liệu train, tăng cường dữ liệu hoặc regularization  
C. Huấn luyện lâu hơn với thuật toán tối ưu khác để hạ tiếp lỗi train  
D. Đổi lỗi Bayes thành 0% để nhóm có mục tiêu tham vọng hơn  

**Đáp án:** B. **Giải thích:** Độ chệch tránh được chỉ 0,5%, phương sai 2%, nên giảm phương sai có lợi hơn. A và C nhắm vào phần nhỏ. D làm sai lệch phân tích.

### Câu 13

Trên một bài toán chẩn đoán ảnh y tế, người không chuyên có lỗi 3%, một bác sĩ có lỗi 1%, một nhóm chuyên gia hội chẩn có lỗi 0,5%. Để ước lượng lỗi Bayes, nên dùng con số nào?

A. 3%, vì đây là mức mà phần đông mọi người đạt được  
B. 1,5%, tức trung bình cộng của ba mức lỗi đã đo được  
C. 0,5%  
D. 1%, vì một bác sĩ là đại diện cho chuyên môn thông thường  

**Đáp án:** C. **Giải thích:** Lỗi Bayes không thể cao hơn mức tốt nhất con người đã đạt, nên 0,5% là ước lượng sát nhất. A và B nằm xa giới hạn hơn. Mức 1% có thể dùng làm mốc triển khai, ví dụ cần vượt một bác sĩ, nhưng không phải ước lượng tốt cho lỗi Bayes.

### Câu 14

(chọn nhiều) Nhóm chuyên gia có lỗi 0,5%. Mô hình có lỗi train 0,3% và lỗi dev 0,4%. Những nhận định nào đúng?

A. Nếu lỗi Bayes là 0,1% thì độ chệch tránh được là 0,2%  
B. Vì lỗi train thấp hơn lỗi nhóm chuyên gia nên chắc chắn mô hình đã quá khớp  
C. Khoảng cách giữa lỗi dev và lỗi train là 0,1%  
D. Lỗi Bayes chắc chắn bằng 0,5% vì đó là kết quả tốt nhất của con người  

**Đáp án:** A, C. **Giải thích:** A và C là phép trừ trực tiếp. B sai vì lỗi Bayes có thể thấp hơn mức con người nhiều. D sai vì mức con người chỉ là chặn trên, và mô hình đã làm tốt hơn mức đó trên tập train.

### Câu 15

(chọn nhiều) Những bài toán nào dựa nhiều trên dữ liệu có cấu trúc, nơi học máy thường vượt con người?

A. Dự đoán khả năng người dùng nhấp vào quảng cáo  
B. Nhận biết nội dung một bức ảnh đời thường chỉ bằng quan sát  
C. Gợi ý sản phẩm dựa trên lịch sử của rất nhiều người dùng  
D. Dự đoán thời gian di chuyển từ dữ liệu các chuyến đi  

**Đáp án:** A, C, D. **Giải thích:** Ba bài toán này khai thác lượng dữ liệu có cấu trúc lớn hơn nhiều so với khả năng một người xử lý. B là tác vụ nhận thức tự nhiên, loại việc con người vốn rất giỏi.

### Câu 16

Trả lời ngắn: Vì sao tiến bộ của một hệ thống thường chậm lại sau khi vượt hiệu suất con người?

**Đáp án:** Mức con người thường không xa lỗi Bayes nên dư địa còn ít. Đồng thời khó dùng nhãn do người gán, phân tích lỗi dựa trên trực giác con người và ước lượng độ chệch như trước.

### Câu 17

Trả lời ngắn: Giả sử một ứng dụng di động đạt kết quả tốt trên tập dev, test gồm ảnh chất lượng cao từ Internet, nhưng kém với ảnh người dùng chụp. Bạn sẽ làm gì?

**Đáp án:** Đổi tập dev, test để phản ánh ảnh người dùng thật, hai tập cùng phân phối. Sau đó đo lại và tối ưu theo mục tiêu mới.

## 9. Tóm tắt kiến thức

- Chiến lược học máy giúp loại sớm những hướng ít triển vọng trước khi tốn nhiều công.
- Tính trực giao: xác định khâu đang kém (train, dev, test hay thực tế) rồi dùng đúng công cụ cho khâu đó.
- Một chỉ số duy nhất giúp ra quyết định nhanh. Khi có nhiều tiêu chí, chọn một để tối ưu và đặt ngưỡng cho phần còn lại.
- Dev và test cùng phân phối, phản ánh dữ liệu cần làm tốt trong tương lai. Khi mục tiêu sai thì phải đổi.
- Với dữ liệu rất lớn, dev và test có thể chiếm tỷ lệ nhỏ, miễn đủ để đo đáng tin.
- So hai khoảng cách: Bayes đến train là độ chệch tránh được, train đến dev là phương sai.
- Khi đã vượt con người, việc ước lượng lỗi Bayes và chọn hướng cải thiện khó hơn, nhưng không có nghĩa là hết cải thiện được.

## 10. Bài học tiếp theo

Bạn đã biết nên nhắm vào đâu và đọc các con số lỗi ra sao. Bước tiếp theo là mở từng lỗi ra xem để quyết định sửa gì trước: [Phân tích lỗi và dữ liệu gán nhãn sai](../02-phan-tich-loi-va-mo-rong/01-phan-tich-loi-va-du-lieu-gan-nhan-sai.md).
