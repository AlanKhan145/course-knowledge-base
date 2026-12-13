---
id: "gda-rprog--29"
title: "Thiên lệch (bias) trong dữ liệu và hàm sample()"
description: "Giải thích thiên lệch trong dữ liệu và mô hình, tính bias trong R, và dùng sample() để ngẫu nhiên hóa thứ tự lựa chọn."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "thien-lech-du-lieu"]
objectives:
  - "Giải thích thiên lệch và phân biệt thiên lệch mô hình với thiên lệch trong thiết kế dữ liệu."
  - "Tính và diễn giải bias có dấu bằng công thức trong R."
  - "Mô tả cách sample() tạo mẫu hoặc xáo trộn thứ tự để giảm một nguồn thiên lệch."
  - "Vận dụng quy trình đơn giản để nhận diện và quản lý thiên lệch."
prerequisites:
  - "Tóm tắt thống kê với summarize: trung bình, độ lệch chuẩn, tương quan"
assessment: true
---

# Thiên lệch (bias) trong dữ liệu và hàm sample()

> [!SUMMARY] Tóm tắt nhanh
> Thiên lệch có thể làm cho dữ liệu, phép đo hoặc kết luận lệch có hệ thống. Bài này chỉ cách đọc bias trung bình của dự báo và dùng sample() để ngẫu nhiên hóa thứ tự lựa chọn, đồng thời nêu giới hạn của hai cách đó.

## 1. Tổng quan

Một phân tích có thể dùng mã đúng nhưng vẫn đưa tới kết luận lệch nếu dữ liệu hoặc cách đặt câu hỏi ưu tiên một nhóm hay một lựa chọn. Trong bài này, ta xem xét hai vấn đề liên quan nhưng khác nhau: sai lệch giữa dự báo và giá trị thực tế, cùng thiên lệch phát sinh trong thiết kế khảo sát. Đây là phần tiếp nối việc tóm tắt dữ liệu bằng summarize, chuyển trọng tâm từ mô tả con số sang đánh giá mức độ đáng tin của phép đo và quy trình thu thập. Hàm sample() có thể giúp ngẫu nhiên hóa một bước cụ thể, nhưng không tự sửa mọi vấn đề về công bằng hoặc chất lượng dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích thiên lệch và phân biệt thiên lệch mô hình với thiên lệch trong thiết kế dữ liệu.
- [ ] Tính và diễn giải bias có dấu bằng công thức trong R.
- [ ] Mô tả cách sample() tạo mẫu hoặc xáo trộn thứ tự để giảm một nguồn thiên lệch.
- [ ] Vận dụng quy trình đơn giản để nhận diện và quản lý thiên lệch.

## 3. Kiến thức cần chuẩn bị

Nên nhớ bài [Tóm tắt thống kê với summarize: trung bình, độ lệch chuẩn, tương quan](./07-tom-tat-thong-ke-voi-summarize.md), đặc biệt là ý nghĩa của trung bình: nó tóm tắt một tập giá trị thành một con số. Trong bài này, ta lấy trung bình của các sai số dự báo. Bạn cũng cần biết trong R có thể gán giá trị bằng `<-` và gọi hàm với dữ liệu trong dấu ngoặc tròn.

## 4. Thử đoán trước

1. Nếu trung bình giá trị thực tế trừ giá trị dự báo là số dương, mô hình thường dự báo thấp hay cao?
2. Nếu quảng cáo hiện ở vị trí đầu được chọn nhiều hơn, xáo trộn vị trí có thể giúp điều gì?
3. sample() có thể đảm bảo toàn bộ dữ liệu khảo sát không thiên lệch không?

## 5. Kiến thức cốt lõi

### 5.1. Thiên lệch là gì?

**Bias** (thiên lệch) là xu hướng sai lệch có hệ thống trong dữ liệu, phép đo, quy trình hoặc kết quả phân tích. Với một mô hình dự báo, ta có thể dùng bias để đo trung bình chênh lệch giữa giá trị thực tế và giá trị dự đoán. Với một khảo sát, thiên lệch có thể nằm ở cách chọn người tham gia, cách đặt câu hỏi, hoặc thứ tự trình bày lựa chọn.

Vì vậy, “bias” có hai cách dùng cần phân biệt: một đại lượng sai số có dấu của mô hình, và một vấn đề rộng hơn về tính đại diện hay công bằng của quy trình dữ liệu. Bias trung bình gần 0 chỉ nói về trung bình sai số theo công thức đã chọn; nó không chứng minh dữ liệu không thiên lệch ở mọi khía cạnh.

### 5.2. Tính bias của dự báo

Để quy ước dấu rõ ràng, tính giá trị thực tế trừ giá trị dự đoán rồi lấy trung bình:

```r
bias_value <- mean(actual_values - predicted_values)
```

- Bias bằng 0: trung bình sai số bằng 0; dự báo không lệch theo hướng trung bình trong tập đang xét.
- Bias lớn hơn 0: giá trị thực tế trung bình cao hơn dự báo, nghĩa là mô hình có xu hướng dự báo thấp.
- Bias nhỏ hơn 0: giá trị thực tế trung bình thấp hơn dự báo, nghĩa là mô hình có xu hướng dự báo cao, hay bị thổi phồng.

Độ lớn của bias càng gần 0 thì độ lệch trung bình theo hướng càng nhỏ. Tuy vậy, các sai số dương và âm có thể triệt tiêu nhau. Vì thế bias bằng 0 không đồng nghĩa mọi dự báo đều chính xác.

### 5.3. Hai nguồn thiên lệch và vai trò của sample()

**Thiên lệch chọn mẫu** (sampling bias) xảy ra khi cách chọn người hoặc quan sát khiến một số nhóm được đại diện quá nhiều hoặc quá ít. **Thiên lệch thứ tự** (order bias) xảy ra khi thứ tự lựa chọn ảnh hưởng đến câu trả lời. Hàm **sample()** trong R lấy mẫu ngẫu nhiên từ một tập giá trị; khi áp dụng vào danh sách lựa chọn, nó có thể xáo trộn thứ tự hiển thị.

| Tình huống | Dấu hiệu | sample() giúp gì? | Giới hạn |
|---|---|---|---|
| Mẫu người tham gia thiếu nhóm | Một nhóm ít có cơ hội được đưa vào | Có thể chọn ngẫu nhiên từ khung mẫu đã có | Không thể đưa vào nhóm vốn vắng trong khung mẫu |
| Thứ tự quảng cáo ảnh hưởng lựa chọn | Quảng cáo đầu được chọn nhiều hơn | Xáo trộn vị trí giữa người tham gia | Không loại bỏ mọi yếu tố ảnh hưởng khác |
| Dự báo lệch trung bình | Giá trị thực tế và dự báo chênh có hướng | sample() không tính hay sửa bias dự báo | Cần kiểm tra dự báo, dữ liệu và mô hình riêng |

### 5.4. Quy trình suy nghĩ

```mermaid
flowchart LR
    A["Xác định câu hỏi"] --> B["Kiểm tra dữ liệu và quy trình"]
    B --> C["Tìm dấu hiệu thiên lệch"]
    C --> D["Chọn biện pháp phù hợp"]
    D --> E["Đánh giá lại kết quả"]
```

Thiên lệch có thể xuất hiện ở bất kỳ giai đoạn nào của phân tích dữ liệu, từ thu thập, xử lý đến diễn giải. Do đó, cần nhận diện và quản lý nó để kết quả có cơ sở hơn; một hàm đơn lẻ không thay thế được việc xem xét toàn bộ quy trình.

## 6. Giải thích chi tiết

### Vì sao cần xem cả dấu lẫn độ lớn?

Dấu cho biết hướng dự báo: thấp hơn thực tế hay cao hơn thực tế. Độ lớn cho biết chênh lệch trung bình xa 0 tới đâu. Nếu chỉ nhìn độ lớn mà bỏ dấu, ta mất thông tin về hướng điều chỉnh. Nếu chỉ nhìn bias, ta cũng có thể bỏ sót các sai số cá nhân rất lớn nhưng triệt tiêu nhau khi lấy trung bình.

**Mẹo đọc công thức:** Luôn viết rõ “thực tế trừ dự đoán” trước khi diễn giải dấu. Nếu đổi thứ tự phép trừ, dấu đảo ngược. Khi kiểm tra độ chính xác rộng hơn, nên xem thêm sai số từng trường hợp hoặc chỉ số khác phù hợp với mục tiêu, thay vì dựa vào một con số trung bình duy nhất.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức được viết thành `mean(actual_values - predicted_values)` để dấu khớp với quy ước diễn giải: bias dương nghĩa là thực tế cao hơn dự đoán; bias âm nghĩa là thực tế thấp hơn dự đoán. Đổi thứ tự phép trừ trong công thức ban đầu sẽ đảo dấu.

### sample() khắc phục được gì?

Giả sử một khảo sát cho người dùng xem hai quảng cáo song song và hỏi họ thích quảng cáo nào hơn. Nếu quảng cáo xuất hiện đầu tiên thường được chọn nhiều hơn, kể cả khi đổi quảng cáo ở vị trí đó, kết quả có thể phản ánh ảnh hưởng của vị trí thay vì sở thích thực sự. Xáo trộn thứ tự cho mỗi người tham gia giúp phân bổ ảnh hưởng vị trí ngẫu nhiên hơn.

> [!WARNING] Giới hạn lấy mẫu
> Ngẫu nhiên hóa thứ tự không bảo đảm mẫu người tham gia đại diện cho mọi người dùng. Nó cũng không tự sửa câu hỏi gây hiểu nhầm, dữ liệu thiếu, hay quy trình tuyển người chỉ tiếp cận một nhóm. Phải xác định vấn đề nằm ở đâu rồi mới chọn biện pháp.

R dùng sample() để chọn mẫu ngẫu nhiên từ một tập dữ liệu hoặc xáo trộn các lựa chọn. Kết quả có thể khác ở mỗi lần chạy do tính ngẫu nhiên. set.seed() giúp tái lập một chuỗi kết quả ngẫu nhiên khi chạy lại cùng mã trong cùng môi trường.

```r
set.seed(42)
ad_order <- sample(c("Quảng cáo A", "Quảng cáo B"))
ad_order
```

Mã trên lấy hai nhãn quảng cáo theo một thứ tự ngẫu nhiên. Nên phân bổ thứ tự này cho người tham gia theo thiết kế khảo sát, lưu lại thứ tự đã hiển thị và kiểm tra kết quả theo thứ tự. sample() chỉ là một trong nhiều công cụ R để xử lý một nguồn thiên lệch; quy trình nâng cao cần kiến thức và kiểm tra sâu hơn.

## 7. Ví dụ minh họa

**Ví dụ minh họa:** Một nhóm dự báo nhiệt độ cho ba thời điểm. Các con số dưới đây hoàn toàn giả định để minh họa phép tính, không phải số liệu thời tiết thực tế.

| Thời điểm | Thực tế (°C) | Dự báo (°C) | Thực tế − dự báo |
|---|---:|---:|---:|
| Sáng | 20 | 19 | 1 |
| Trưa | 25 | 26 | -1 |
| Chiều | 22 | 21 | 1 |

Bước 1: Tính sai số có dấu cho từng thời điểm: 1, -1, 1. Bước 2: Cộng các sai số được 1. Bước 3: Chia cho 3, được bias trung bình là 1/3 °C, xấp xỉ 0,33 °C. Giá trị dương cho thấy trong ba trường hợp này, dự báo thấp hơn thực tế trung bình khoảng 0,33 °C.

Có thể tính trong R như sau:

```r
actual_values <- c(20, 25, 22)
predicted_values <- c(19, 26, 21)
bias_value <- mean(actual_values - predicted_values)
bias_value
```

Kết quả của phép tính là `0.3333333` (hiển thị gần đúng theo cách R biểu diễn số thập phân). Con số này không cho biết sai số từng dự báo; bảng vẫn cần được xem để nhận ra dự báo trưa cao hơn thực tế.

Trong thực tế, bias của dự báo thời tiết có thể giúp nhóm phân tích nhận biết xu hướng dự báo thấp hoặc cao. Với doanh thu cửa hàng, nếu dự báo thường thấp hơn doanh thu thực tế, cửa hàng có thể xem lại quy trình đặt hàng để hạn chế thiếu hàng; nếu dự báo thường cao hơn, có thể rà soát nguy cơ đặt thừa. Bias là một tín hiệu để điều tra, không phải quyết định đặt hàng tự động.

## 8. Thực hành

Một khảo sát cho người dùng chọn quảng cáo ưa thích giữa A và B. Bạn nghi ngờ quảng cáo ở vị trí đầu được chọn nhiều hơn. Hãy viết vài dòng R để xáo trộn hai quảng cáo, đặt seed để có thể tái lập thứ tự trong lần chạy lại, và giải thích một giới hạn của cách làm này. Sau đó, với `actual_values <- c(12, 15, 18)` và `predicted_values <- c(10, 16, 17)`, tính bias theo quy ước thực tế trừ dự đoán và diễn giải dấu.

- [ ] Viết lệnh sample() cho hai quảng cáo.
- [ ] Dùng set.seed() trước khi gọi sample().
- [ ] Tính các sai số từng trường hợp và trung bình.
- [ ] Nêu điều sample() không giải quyết được.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```r
set.seed(42)
ad_order <- sample(c("Quảng cáo A", "Quảng cáo B"))

actual_values <- c(12, 15, 18)
predicted_values <- c(10, 16, 17)
errors <- actual_values - predicted_values
bias_value <- mean(errors)
errors
bias_value
```

Sai số lần lượt là 2, -1, 1; tổng bằng 2 và trung bình bằng 2/3, xấp xỉ 0,67. Bias dương nên các dự báo thấp hơn giá trị thực tế trung bình trong ba trường hợp. sample() xáo trộn vị trí lựa chọn, nhưng không bảo đảm nhóm người tham gia đại diện cho toàn bộ người dùng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bias dự báo với mọi loại thiên lệch** — bias dự báo là trung bình sai số có dấu; thiên lệch dữ liệu còn có thể nằm ở cách chọn mẫu, đo lường hay đặt câu hỏi.
- **Nhầm bias bằng 0 với mọi dự báo đều chính xác** — sai số dương và âm có thể triệt tiêu; hãy xem thêm từng sai số.
- **Nhầm dấu do đổi thứ tự phép trừ** — dùng nhất quán thực tế trừ dự đoán rồi mới diễn giải dấu.
- **Nhầm sample() với giải pháp toàn diện** — hàm có thể ngẫu nhiên hóa thứ tự hoặc chọn mẫu từ tập có sẵn, nhưng không tự làm mẫu đại diện hay xóa mọi thiên lệch.

## 10. Giải thích bằng lời của bạn

1. Thiên lệch trong quy trình dữ liệu là gì? Hãy đưa ra một tình huống có thể gặp.
2. Khi bias tính bằng thực tế trừ dự đoán là số âm, mô hình đang có xu hướng nào?
3. Vì sao bias trung bình bằng 0 chưa đủ để kết luận mô hình chính xác?
4. sample() có thể giảm ảnh hưởng nào trong khảo sát quảng cáo, và còn giới hạn gì?

## 11. Câu hỏi ôn tập

### Câu 1

Theo quy ước bias = trung bình của giá trị thực tế trừ giá trị dự đoán, bias dương biểu thị điều gì?

A. Dự báo thường thấp hơn thực tế  
B. Dự báo thường cao hơn thực tế  
C. Mọi dự báo đều bằng thực tế  
D. Tập dữ liệu không có giá trị thiếu  

**Đáp án:** A. **Giải thích:** Khi thực tế trừ dự đoán dương trung bình, thực tế cao hơn dự báo. B mô tả bias âm; C kết luận quá rộng; D không liên quan đến dấu bias.

### Câu 2

Hàm sample() thường được dùng để làm gì trong ví dụ khảo sát quảng cáo?

A. Tính trung bình của lượt chọn  
B. Xóa các câu trả lời không hợp lệ  
C. Xáo trộn ngẫu nhiên thứ tự quảng cáo  
D. Bảo đảm người tham gia đại diện toàn cầu  

**Đáp án:** C. **Giải thích:** sample() có thể xáo trộn danh sách quảng cáo. A là phép tính khác; B cần quy tắc làm sạch; D không được bảo đảm chỉ bằng xáo trộn thứ tự.

### Câu 3

Với `actual_values <- c(8, 10)` và `predicted_values <- c(9, 11)`, bias theo quy ước thực tế trừ dự đoán là bao nhiêu?

A. 1  
B. -1  
C. 0  
D. 2  

**Đáp án:** B. **Giải thích:** Sai số là 8 − 9 = -1 và 10 − 11 = -1; trung bình bằng -1. A đảo dấu; C không phải trung bình sai số; D là tổng độ lớn sai số.

### Câu 4

Phát biểu nào đúng về bias trung bình bằng 0?

A. Chứng minh dữ liệu đại diện cho mọi nhóm  
B. Chứng minh mô hình không có sai số  
C. Chứng minh quy trình khảo sát công bằng  
D. Cho biết sai số dương và âm có thể cân bằng nhau  

**Đáp án:** D. **Giải thích:** Trung bình bằng 0 có thể do sai số trái dấu triệt tiêu. A, B và C khẳng định điều không thể suy ra từ bias trung bình.

### Câu 5

Chọn tất cả phát biểu đúng về sample() (chọn nhiều).

A. Có thể chọn ngẫu nhiên phần tử từ một tập dữ liệu  
B. Tự bảo đảm mọi nhóm đều được đại diện đầy đủ  
C. Có thể xáo trộn thứ tự hai quảng cáo  
D. Có thể thay thế mọi bước kiểm tra thiên lệch  

**Đáp án:** A, C. **Giải thích:** sample() lấy mẫu ngẫu nhiên và có thể xáo trộn thứ tự. B và D nói quá về khả năng của hàm; tính ngẫu nhiên không tự sửa khung mẫu thiếu hoặc toàn bộ quy trình.

### Câu 6

Đúng hay sai: Nếu quảng cáo xuất hiện đầu được chọn nhiều hơn, xáo trộn vị trí quảng cáo có thể giúp giảm ảnh hưởng của thứ tự.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ngẫu nhiên hóa vị trí giúp phân bổ ảnh hưởng của thứ tự giữa người tham gia. Cách này không loại bỏ mọi nguồn thiên lệch khác.

### Câu 7

Nêu ngắn gọn ý nghĩa của bias dương và giải thích vì sao cần xem thêm sai số từng trường hợp.

**Đáp án:** Bias dương theo quy ước thực tế trừ dự đoán nghĩa là mô hình dự báo thấp hơn thực tế trung bình. Cần xem sai số từng trường hợp vì các sai số dương và âm có thể triệt tiêu nhau, khiến trung bình gần 0 dù một số dự báo lệch đáng kể.

## 12. Tóm tắt kiến thức

- Thiên lệch có thể nảy sinh ở bất kỳ giai đoạn nào của phân tích dữ liệu và cần được nhận diện, quản lý.
- Bias dự báo là trung bình chênh lệch có dấu; với quy ước thực tế trừ dự đoán, dấu dương biểu thị xu hướng dự báo thấp.
- Bias gần 0 cho biết độ lệch trung bình nhỏ, nhưng không chứng minh mọi dự báo chính xác hay dữ liệu công bằng.
- sample() chọn mẫu ngẫu nhiên hoặc xáo trộn lựa chọn, có thể giảm ảnh hưởng của thứ tự trong khảo sát.
- sample() là một công cụ trong nhiều công cụ R; nó không thay thế việc kiểm tra tính đại diện và thiết kế dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập Module 4: thuật ngữ và đề kiểm tra](./09-on-tap-module-4.md), giúp củng cố thao tác với khung dữ liệu, làm sạch dữ liệu và các khái niệm vừa học.
