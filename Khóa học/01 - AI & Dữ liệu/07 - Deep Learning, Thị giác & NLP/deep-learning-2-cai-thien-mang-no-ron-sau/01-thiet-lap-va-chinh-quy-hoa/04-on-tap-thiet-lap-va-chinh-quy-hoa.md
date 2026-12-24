---
id: "dl2--04"
title: "Ôn tập: Thiết lập và chính quy hóa"
description: "Hệ thống lại cách chia dữ liệu, chẩn đoán bias và variance, chính quy hóa, chuẩn hóa, khởi tạo và kiểm tra gradient, rồi tự kiểm tra bằng bộ câu hỏi."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "regularization", "bias-variance", "initialization", "gradient-checking"]
objectives:
  - "Chẩn đoán bias và variance từ lỗi train, lỗi dev và Bayes error"
  - "So sánh L2, L1, dropout, data augmentation và early stopping"
  - "Vận dụng công thức weight decay, inverted dropout, khởi tạo He và sai phân hai phía vào bài tính nhỏ"
  - "Giải thích cách chuẩn hóa đầu vào và khởi tạo trọng số giúp huấn luyện nhanh và ổn định hơn"
prerequisites:
  - "Bài trước: Chuẩn hóa đầu vào, khởi tạo, gradient bùng nổ và kiểm tra gradient"
assessment: true
---

# Ôn tập: Thiết lập và chính quy hóa

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của module thành một quy trình: chia dữ liệu, chẩn đoán lỗi, chọn cách chữa và kiểm tra cài đặt. Nắm được quy trình này, bạn sẽ bớt phải thử ngẫu nhiên khi mạng nơ-ron chạy chưa tốt.

## 1. Tổng quan

Module này trả lời một câu hỏi thực tế: mạng đã chạy được nhưng kết quả chưa tốt, ta nên làm gì tiếp?

Phần đầu nói về cách chia dữ liệu thành train, dev, test và cách đọc hai con số lỗi để biết mô hình đang mắc **bias** hay **variance**. Phần thứ hai là các kỹ thuật **regularization** (chính quy hóa) để giảm overfitting. Phần cuối giúp quá trình tối ưu diễn ra thuận lợi và đúng: chuẩn hóa đầu vào, khởi tạo trọng số và kiểm tra gradient.

Bài ôn gồm bảng thuật ngữ, ba câu giải mẫu, các cặp khái niệm dễ nhầm và bộ câu hỏi tự kiểm tra. Hãy tự trả lời trước khi xem đáp án.

## 2. Mục tiêu học tập

- [ ] Chẩn đoán được bias và variance từ lỗi train, lỗi dev và Bayes error.
- [ ] Chọn được cách xử lý phù hợp với từng chẩn đoán.
- [ ] Tính tay được weight decay, inverted dropout, độ lệch chuẩn He và sai phân hai phía.
- [ ] Giải thích được vai trò của chuẩn hóa đầu vào, khởi tạo trọng số và kiểm tra gradient.

## 3. Kiến thức cần chuẩn bị

Nếu còn vướng ở phần nào, hãy xem lại bài tương ứng:

- [Tập train, dev, test và bias, variance](./01-tap-train-dev-test-va-bias-variance.md)
- [Chính quy hóa: L2, dropout và cách khác](./02-chinh-quy-hoa-l2-dropout-va-cach-khac.md)
- Bài trước: [Chuẩn hóa đầu vào, khởi tạo, gradient bùng nổ và kiểm tra gradient](./03-chuan-hoa-dau-vao-khoi-tao-gradient-bung-no-va-kiem.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Chia train, dev, test"] --> B["Đo lỗi train và lỗi dev"]
    B --> C["Bias cao"]
    B --> D["Variance cao"]
    C --> E["Mạng lớn hơn, huấn luyện lâu hơn"]
    D --> F["Thêm dữ liệu, chính quy hóa"]
    G["Chuẩn hóa đầu vào"] --> H["Tối ưu nhanh và ổn định"]
    I["Khởi tạo He hoặc Xavier"] --> H
    J["Kiểm tra gradient"] --> K["Backpropagation đúng"]
```

Nhánh trên là vòng lặp cải thiện mô hình: chia dữ liệu, đo lỗi, chẩn đoán rồi mới chọn cách chữa. Bias thường được xử lý trước, sau đó đến variance. Chuẩn hóa đầu vào và khởi tạo trọng số giúp việc huấn luyện diễn ra thuận lợi. Kiểm tra gradient đứng riêng vì nó dùng để tìm lỗi cài đặt, không làm mô hình tốt lên.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Train set** (tập huấn luyện) | Dữ liệu dùng để học các tham số $W$, $b$ | 98% của một triệu mẫu |
| **Dev set** (tập phát triển) | Dữ liệu để so sánh và chọn mô hình | Chọn giữa hai giá trị $\lambda$ |
| **Test set** (tập kiểm tra) | Dữ liệu để đánh giá khách quan sau cùng; có thể bỏ nếu không cần | Đo một lần khi đã chốt mô hình |
| **Bias** (độ chệch) | Sai lệch có hệ thống do mô hình không khớp được quy luật | Đường thẳng khớp dữ liệu cong |
| **Variance** (phương sai) | Mức mô hình thay đổi khi tập huấn luyện thay đổi | Lỗi train 1%, lỗi dev 11% |
| **Underfitting** (chưa khớp) | Mô hình học chưa đủ, thường đi với bias cao | Lỗi train 15% khi người làm gần như không sai |
| **Overfitting** (quá khớp) | Mô hình ghi nhớ dữ liệu train và nhiễu, kém trên dữ liệu mới | Train rất tốt, dev kém |
| **Bayes error** (lỗi Bayes) | Mức lỗi thấp nhất có thể đạt trên bài toán | Ảnh quá mờ, con người cũng nhầm |
| **Bias-variance tradeoff** (đánh đổi bias và variance) | Giảm lỗi này có thể làm tăng lỗi kia; với mạng lớn và nhiều dữ liệu, sự đánh đổi nhẹ đi nhiều | Thêm dữ liệu giảm variance, hầu như không tăng bias |
| **Regularization** (chính quy hóa) | Kỹ thuật hạn chế độ phức tạp để mô hình tổng quát hóa tốt hơn | L2, dropout |
| **L2 regularization** | Phạt tổng bình phương trọng số, $\frac{\lambda}{2m}\sum w^2$ | Trọng số nhỏ đi nhưng thường khác 0 |
| **L1 regularization** | Phạt tổng trị tuyệt đối trọng số, $\frac{\lambda}{m}\sum \vert w \vert$ | Nhiều trọng số bằng 0 |
| **Elastic Net** | Kết hợp phạt L1 và L2 | Vừa thu nhỏ vừa làm thưa |
| **Frobenius norm** (chuẩn Frobenius) | Căn của tổng bình phương mọi phần tử ma trận | Dùng bình phương của nó trong phạt L2 |
| **Weight decay** (suy giảm trọng số) | Tên khác của L2 vì trọng số bị co lại ở mỗi bước | Nhân $W$ với một số hơi nhỏ hơn 1 |
| **Dropout** | Tắt ngẫu nhiên một số nơ-ron khi huấn luyện | Mỗi lượt là một mạng nhỏ hơn |
| **keep_prob** (xác suất giữ) | Xác suất một nơ-ron được giữ lại | 0.8 nghĩa là giữ trung bình 80% |
| **Inverted dropout** (dropout đảo) | Chia kích hoạt còn lại cho keep_prob để giữ giá trị kỳ vọng | Chia cho 0.8 |
| **Data augmentation** (tăng cường dữ liệu) | Tạo mẫu mới bằng cách biến đổi mẫu cũ | Lật ngang ảnh mèo |
| **Early stopping** (dừng sớm) | Dừng huấn luyện tại điểm lỗi dev tốt nhất | Lỗi dev bắt đầu tăng thì dừng |
| **Input normalization** (chuẩn hóa đầu vào) | Đưa mỗi đặc trưng về trung bình 0, phương sai 1 | Đặc trưng cỡ 1000 và cỡ 1 về cùng thang |
| **Vanishing gradient** (gradient biến mất) | Gradient quá nhỏ, mạng học rất chậm | Nhân nhiều lần với 0.5 |
| **Exploding gradient** (gradient bùng nổ) | Gradient quá lớn, huấn luyện mất ổn định | Nhân nhiều lần với 1.5 |
| **Xavier/Glorot initialization** (khởi tạo Xavier) | Khởi tạo cho tanh hoặc sigmoid, phương sai thường dùng $1/n$ | $n$ là số đầu vào của nơ-ron |
| **He initialization** (khởi tạo He) | Khởi tạo cho ReLU, Leaky ReLU, phương sai $2/n$ | Lớp ẩn ReLU |
| **Batch Normalization** (chuẩn hóa theo lô) | Chuẩn hóa giá trị bên trong từng lớp, giúp giữ độ lớn hợp lý | Được học kỹ ở module sau |
| **Skip connection** (kết nối tắt) | Đường nối bỏ qua một số lớp, giúp gradient truyền tốt hơn | Mạng ResNet |
| **Gradient checking** (kiểm tra gradient) | So gradient của backpropagation với gradient xấp xỉ số | Dùng khi gỡ lỗi |
| **Two-sided difference** (sai phân hai phía) | Xấp xỉ $\frac{f(\theta+\varepsilon)-f(\theta-\varepsilon)}{2\varepsilon}$, sai số bậc $O(\varepsilon^2)$ | Chính xác hơn sai phân một phía |
| **Unsupervised learning** (học không giám sát) | Học từ dữ liệu không có nhãn; Yoshua Bengio coi đây là hướng rất quan trọng | Trẻ nhỏ hiểu trọng lực nhờ quan sát |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Variance đo độ nhạy của mô hình với việc đổi **tập huấn luyện**, không chỉ là đổi một đầu vào. Bias là sai lệch có hệ thống, không phải sai số của một dự đoán đơn lẻ. Khi chỉ có hai tập và dùng tập thứ hai để chọn mô hình, nên gọi nó là **dev set**; "train-dev set" là một khái niệm khác.

## 6. Ví dụ minh họa

### Mẫu 1: Đọc lỗi khi Bayes error cao

Giả sử con người phân loại một bộ ảnh mờ vẫn sai 14%, mô hình có lỗi train 15% và lỗi dev 16%.

1. Lấy 14% làm ước lượng cho Bayes error.
2. Khoảng cách từ Bayes error đến lỗi train là 1 điểm phần trăm: bias thấp.
3. Khoảng cách từ lỗi train đến lỗi dev là 1 điểm phần trăm: variance thấp.

Cái bẫy là nhìn con số 15% rồi kết luận bias cao. Kết luận đó chỉ đúng khi Bayes error gần 0. Variance cao cũng bị loại vì lỗi dev rất sát lỗi train.

### Mẫu 2: Inverted dropout

Cho $a = [2, 4, 6, 8]$, mặt nạ $d = [1, 0, 1, 1]$, keep_prob $= 0.8$.

1. Nhân từng phần tử với mặt nạ: $[2, 0, 6, 8]$.
2. Chia cho 0.8: $[2.5, 0, 7.5, 10]$.

Dừng ở bước 1 là quên phần "inverted". Nhân với 0.8 là làm ngược, khiến kích hoạt càng nhỏ đi. Phần tử đã bị tắt vẫn bằng 0.

### Mẫu 3: Sai phân hai phía

Cho $f(\theta) = \theta^3$, $\theta = 2$, $\varepsilon = 0.01$ (tính tay).

1. $f(2.01) = 8.120601$ và $f(1.99) = 7.880599$.
2. Hiệu hai giá trị là $0.240002$.
3. Chia cho $2\varepsilon = 0.02$ được $12.0001$.

Đạo hàm đúng là $3\theta^2 = 12$. Nếu chia cho $\varepsilon$ thay vì $2\varepsilon$, kết quả sẽ gấp đôi. Nếu dùng sai phân một phía $\frac{f(2.01)-f(2)}{0.01}$, ta được $12.0601$, lệch xa hơn nhiều.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Bias cao và variance cao | So lỗi train với Bayes error để xét bias; so lỗi dev với lỗi train để xét variance |
| Dev set và test set | Dev để chọn mô hình; test để đánh giá sau cùng |
| L1 và L2 | L1 đẩy nhiều trọng số về đúng 0; L2 co trọng số nhỏ dần |
| $\lambda$ và keep_prob | $\lambda$ càng lớn thì chính quy hóa càng mạnh; keep_prob càng lớn thì càng yếu |
| Dropout khi train và khi test | Chỉ tắt nơ-ron khi train; khi test dùng toàn bộ mạng |
| He và Xavier | He đi với ReLU ($2/n$); Xavier đi với tanh ($1/n$) |
| Phương sai và độ lệch chuẩn khi khởi tạo | Nhân `np.random.randn` với **căn bậc hai** của phương sai mong muốn |
| Chuẩn hóa tập test | Dùng $\mu$, $\sigma$ của train, không tính lại trên test |

Khi chuẩn hóa, hãy trừ trung bình trước, sau đó tính phương sai trên dữ liệu đã trừ rồi chia cho $\sigma$.

> [!WARNING] Theo dõi đúng hàm
> Khi dùng L2, đồ thị cần vẽ là $J$ đã gồm số hạng phạt. Khi dùng dropout, $J$ dao động vì mỗi lượt là một mạng khác; hãy tạm đặt keep_prob bằng 1 để kiểm tra $J$ có giảm đều không.

> [!TIP] Thứ tự xử lý
> Xử lý bias cao trước bằng mạng lớn hơn, huấn luyện lâu hơn, thuật toán tối ưu tốt hơn hoặc kiến trúc khác. Khi lỗi train đã ổn, mới xử lý variance bằng thêm dữ liệu hoặc chính quy hóa.

## 8. Câu hỏi ôn tập

### Câu 1

Giả sử một nhóm có 1.000.000 mẫu cùng phân phối và chỉ cần dev, test đủ lớn để so sánh và đánh giá mô hình. Cách chia train / dev / test nào hợp lý nhất?

A. 60% / 20% / 20%, giữ đúng tỷ lệ quen dùng cho dữ liệu nhỏ  
B. 70% / 0% / 30%, bỏ dev và chọn mô hình ngay trên test  
C. 98% / 1% / 1%, dành phần lớn dữ liệu cho huấn luyện  
D. 34% / 33% / 33%, chia gần đều để ba tập cân bằng nhau  

**Đáp án:** C. **Giải thích:** 1% của một triệu là 10.000 mẫu, thường đủ cho dev và test. A và D lấy đi quá nhiều dữ liệu huấn luyện. B chọn mô hình trên test nên kết quả test không còn khách quan.

### Câu 2

Đúng hay sai: Dev set và test set nên được lấy từ hai phân phối khác nhau để kiểm tra khả năng tổng quát hóa toàn diện hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dev set đặt ra mục tiêu để bạn tối ưu. Nếu test khác phân phối, bạn tối ưu theo một mục tiêu rồi bị chấm theo mục tiêu khác. Dev và test cần cùng phân phối; train có thể khác để tận dụng thêm dữ liệu.

### Câu 3

Trên một bài toán có Bayes error gần 0%, mô hình đạt lỗi train 15% và lỗi dev 30%. Chẩn đoán nào đúng?

A. Bias cao và variance cao cùng lúc  
B. Bias cao, còn variance ở mức thấp  
C. Variance cao, còn bias ở mức thấp  
D. Bias thấp và variance cũng ở mức thấp  

**Đáp án:** A. **Giải thích:** Lỗi train cách Bayes error 15 điểm phần trăm nên bias cao. Lỗi dev cách lỗi train thêm 15 điểm nên variance cũng cao. B, C bỏ sót một trong hai vấn đề; D trái với cả hai con số.

### Câu 4

Giả sử con người phân loại một bộ ảnh rất mờ vẫn sai khoảng 14%. Mô hình có lỗi train 15% và lỗi dev 16%. Nhận xét nào hợp lý nhất?

A. Bias cao, vì lỗi train 15% là lớn trong mọi bài toán  
B. Variance cao, vì lỗi dev lớn hơn lỗi train một chút  
C. Cả hai đều cao, vì hai mức lỗi đều vượt quá 10%  
D. Cả bias và variance đều thấp so với mức có thể đạt  

**Đáp án:** D. **Giải thích:** Lỗi train chỉ cao hơn ước lượng Bayes error 1 điểm, lỗi dev chỉ cao hơn lỗi train 1 điểm. A và C bỏ qua Bayes error. B coi một chênh lệch nhỏ là quá khớp.

### Câu 5

Mô hình có lỗi train rất thấp nhưng lỗi dev cao. Những cách nào thường giúp giảm variance? (chọn nhiều)

A. Thu thập thêm dữ liệu huấn luyện phù hợp  
B. Thêm nhiều lớp ẩn và đơn vị ẩn, giữ nguyên mọi thứ khác  
C. Tăng cường chính quy hóa bằng L2 hoặc dropout  
D. Giảm $\lambda$ về 0 để trọng số được tự do hơn  

**Đáp án:** A, C. **Giải thích:** Thêm dữ liệu khiến mô hình khó ghi nhớ từng mẫu, còn chính quy hóa hạn chế độ phức tạp. B chủ yếu dùng để giảm bias và có thể làm quá khớp nặng hơn. D bỏ hẳn hình phạt L2 nên variance thường tăng.

### Câu 6

Với L2, bước cập nhật là $W := W - \alpha\left(dW + \frac{\lambda}{m}W\right)$, trong đó $dW$ là gradient của phần mất mát. Cho $\alpha = 0.1$, $\lambda = 5$, $m = 1000$. Trước khi trừ $\alpha \, dW$, $W$ được nhân với hệ số nào?

A. 0.995  
B. 0.9995  
C. 0.5  
D. 1.0005  

**Đáp án:** B. **Giải thích:** Hệ số là $1 - \frac{\alpha\lambda}{m} = 1 - \frac{0.1 \times 5}{1000} = 0.9995$. A lệch một chữ số thập phân. C là $\alpha\lambda$ khi quên chia cho $m$ và quên lấy 1 trừ đi. D sai dấu, làm trọng số tăng.

### Câu 7

Một lớp có kích hoạt $a = [2, 4, 6, 8]$, mặt nạ dropout $d = [1, 0, 1, 1]$ và keep_prob $= 0.8$. Dùng inverted dropout, đầu ra của lớp là gì?

A. $[2, 0, 6, 8]$  
B. $[1.6, 0, 4.8, 6.4]$  
C. $[2.5, 5, 7.5, 10]$  
D. $[2.5, 0, 7.5, 10]$  

**Đáp án:** D. **Giải thích:** Nhân với mặt nạ được $[2, 0, 6, 8]$, rồi chia cho 0.8. A thiếu bước chia. B nhân với 0.8 thay vì chia. C quên tắt phần tử thứ hai.

### Câu 8

Đúng hay sai: Với inverted dropout, khi dự đoán ta dùng toàn bộ mạng và không cần tắt nơ-ron hay chỉnh thêm theo keep_prob.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Việc chia cho keep_prob khi huấn luyện đã giữ giá trị kỳ vọng của kích hoạt. Tắt ngẫu nhiên lúc dự đoán chỉ làm đầu ra thiếu ổn định.

### Câu 9

Giả sử bạn Minh huấn luyện mạng có dropout và thấy đồ thị $J$ lên xuống thất thường, không rõ cài đặt có đúng không. Bước kiểm tra nào hợp lý nhất?

A. Giảm keep_prob ở mọi lớp để mạng nhỏ và đơn giản hơn  
B. Bật dropout cả khi dự đoán để hai giai đoạn giống nhau  
C. Tạm đặt keep_prob bằng 1, kiểm tra $J$ giảm đều rồi bật lại  
D. Bỏ việc chia cho keep_prob để kích hoạt có giá trị nhỏ hơn  

**Đáp án:** C. **Giải thích:** Tắt dropout làm $J$ trở lại là một hàm xác định, nên dễ phát hiện lỗi. A làm dao động mạnh hơn. B làm dự đoán ngẫu nhiên. D phá giá trị kỳ vọng của kích hoạt.

### Câu 10

Bạn đã tính $\mu_{train}$ và $\sigma_{train}$ để chuẩn hóa tập train. Tập test nên được xử lý thế nào?

A. Tính $\mu$, $\sigma$ riêng trên test rồi chuẩn hóa theo hai giá trị đó  
B. Dùng đúng $\mu_{train}$ và $\sigma_{train}$ đã tính để biến đổi test  
C. Giữ nguyên test vì chỉ dữ liệu huấn luyện mới cần chuẩn hóa  
D. Gộp train với test, tính lại $\mu$, $\sigma$ chung rồi chuẩn hóa cả hai  

**Đáp án:** B. **Giải thích:** Train và test phải đi qua cùng một phép biến đổi $x := (x - \mu_{train}) / \sigma_{train}$. A tạo ra hai phép biến đổi khác nhau. C đưa vào mạng dữ liệu lệch thang đo. D để thông tin của test lọt vào quá trình huấn luyện.

### Câu 11

Một lớp dùng ReLU, mỗi nơ-ron có $n = 100$ đầu vào. Theo khởi tạo He, nên nhân `np.random.randn` với số nào (xấp xỉ)?

A. 0.02  
B. 0.1  
C. 0.141  
D. 0.01  

**Đáp án:** C. **Giải thích:** Phương sai He là $2/n = 0.02$, nên hệ số nhân là $\sqrt{0.02} \approx 0.141$. A là phương sai chứ chưa lấy căn. B là $\sqrt{1/n}$, ứng với công thức $1/n$ của Xavier. D là $1/n$ chưa lấy căn.

### Câu 12

Xét mạng kích hoạt tuyến tính, $b = 0$. Tín hiệu đi qua 10 lớp, mỗi ma trận trọng số bằng $0.5$ lần ma trận đơn vị. Độ lớn tín hiệu còn khoảng bao nhiêu so với ban đầu?

A. Bằng một nửa  
B. Bằng một phần hai mươi  
C. Gấp khoảng 58 lần  
D. Khoảng một phần nghìn  

**Đáp án:** D. **Giải thích:** $0.5^{10} = 1/1024$. A chỉ tính một lớp. B nhầm lũy thừa thành phép nhân $2 \times 10$. C xấp xỉ $1.5^{10}$, ứng với trường hợp bùng nổ.

### Câu 13

Cho $f(\theta) = \theta^3$, $\theta = 2$, $\varepsilon = 0.01$. Xấp xỉ đạo hàm bằng sai phân hai phía cho giá trị nào?

A. 12.0001  
B. 12.0601  
C. 24.0002  
D. 11.9401  

**Đáp án:** A. **Giải thích:** $(8.120601 - 7.880599) / 0.02 = 12.0001$. B là sai phân một phía về bên phải, D là sai phân một phía về bên trái. C chia cho $\varepsilon$ thay vì $2\varepsilon$.

### Câu 14

Khi kiểm tra gradient, những việc nào nên làm? (chọn nhiều)

A. Tắt dropout trong lúc kiểm tra  
B. Tính cả số hạng chính quy hóa trong $J$ và trong gradient  
C. Chạy kiểm tra ở mọi vòng lặp huấn luyện để không bỏ sót lỗi  
D. Xem từng thành phần để khoanh vùng lỗi khi sai khác lớn  

**Đáp án:** A, B, D. **Giải thích:** Dropout làm $J$ ngẫu nhiên nên không so sánh được. $J$ và gradient phải cùng mô tả một hàm. Xem từng thành phần giúp biết lớp nào, $W$ hay $b$, bị sai. C không nên làm vì phải tính $J$ hai lần cho mỗi tham số, rất chậm.

### Câu 15

Vì sao early stopping có tác dụng chính quy hóa, và nhược điểm chính của nó là gì?

**Đáp án:** Trọng số thường bắt đầu nhỏ và lớn dần khi huấn luyện, nên dừng sớm giữ chúng ở mức vừa phải, gần giống tác dụng của L2. Nhược điểm là nó trộn hai việc, giảm $J$ và chống quá khớp, nên khó chỉnh riêng từng việc; L2 tách được hai việc này nhưng phải thử nhiều giá trị $\lambda$.

### Câu 16

Giả sử bạn đang làm bộ phân loại ảnh mèo và bị thiếu dữ liệu. Hãy nêu hai phép tăng cường dữ liệu hợp lý và một phép nên tránh.

**Đáp án:** Có thể lật ngang ảnh, cắt hoặc phóng to ngẫu nhiên một phần, hoặc xoay nhẹ. Nên tránh lật dọc vì mèo bị úp ngược thường không giống ảnh gặp trong thực tế. Cắt cũng không được làm mất con mèo.

## 9. Tóm tắt kiến thức

- Dữ liệu càng lớn, tỷ lệ dành cho dev và test càng có thể nhỏ; hai tập này cần cùng phân phối.
- Xét bias bằng khoảng cách giữa lỗi train và Bayes error, xét variance bằng khoảng cách giữa lỗi dev và lỗi train.
- Bias cao: dùng mạng lớn hơn hoặc tối ưu tốt hơn. Variance cao: thêm dữ liệu hoặc chính quy hóa.
- L2 co trọng số, L1 tạo độ thưa, dropout tắt nơ-ron khi huấn luyện; data augmentation và early stopping là các lựa chọn khác.
- Chuẩn hóa đầu vào bằng $\mu$, $\sigma$ của train giúp gradient descent đi thuận hơn.
- Khởi tạo He cho ReLU, Xavier cho tanh, giúp giảm gradient biến mất hoặc bùng nổ.
- Kiểm tra gradient bằng sai phân hai phía chỉ dùng khi gỡ lỗi, với dropout đã tắt.

## 10. Bài học tiếp theo

Khi đã biết chẩn đoán mô hình và thiết lập huấn luyện đúng cách, bước tiếp theo là làm cho việc tối ưu chạy nhanh hơn: [Mini-batch gradient descent và trung bình trọng số mũ](../02-toi-uu-hoa/01-mini-batch-gradient-descent-va-trung-binh-trong-so.md).
