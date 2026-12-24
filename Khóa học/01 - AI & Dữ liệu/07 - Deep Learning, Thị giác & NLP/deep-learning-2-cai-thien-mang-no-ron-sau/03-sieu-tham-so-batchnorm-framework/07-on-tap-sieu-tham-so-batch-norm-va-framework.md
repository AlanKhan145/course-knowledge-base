---
id: "dl2--15"
title: "Ôn tập: Siêu tham số, Batch Norm và framework"
description: "Hệ thống lại cách tìm siêu tham số, Batch Norm, Softmax và TensorFlow, rồi tự kiểm tra bằng bộ câu hỏi có giải thích."
order: 7
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "hyperparameter-tuning", "batch-normalization", "softmax", "tensorflow"]
objectives:
  - "Chọn đúng thang lấy mẫu cho từng siêu tham số và giải thích lý do"
  - "Tính tay các bước của Batch Norm lúc huấn luyện và nêu cách xử lý lúc suy luận"
  - "Tính xác suất Softmax và hàm mất mát cho một mẫu"
  - "Giải thích vai trò của tính đạo hàm tự động trong một vòng huấn luyện TensorFlow"
prerequisites:
  - "Bài trước: Thực hành: cải thiện một mạng nơ-ron từng bước"
assessment: true
---

# Ôn tập: Siêu tham số, Batch Norm và framework

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của module: tìm siêu tham số, Batch Norm, Softmax và framework. Bạn dùng bộ câu hỏi cuối bài để biết phần nào đã chắc và phần nào cần đọc lại.

## 1. Tổng quan

Module này trả lời bốn câu hỏi nối tiếp nhau.

- Mạng có nhiều siêu tham số, nên chỉnh cái nào trước và thử giá trị ra sao?
- Làm sao để mạng sâu huấn luyện ổn định hơn? Đây là việc của Batch Norm.
- Làm sao phân loại nhiều hơn hai lớp? Đây là việc của Softmax.
- Làm sao viết mô hình mà không phải tự tính đạo hàm? Đây là việc của framework.

Bài ôn gồm bảng thuật ngữ, ba câu giải mẫu, các cặp khái niệm dễ nhầm và đề kiểm tra. Bạn nên tự trả lời trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Chọn được thang lấy mẫu phù hợp cho learning rate, $\beta$, số lớp và số đơn vị ẩn.
- [ ] Tính được $z_{norm}$ và $\tilde{z}$, đồng thời nói được lúc suy luận lấy $\mu$, $\sigma^2$ ở đâu.
- [ ] Tính được xác suất Softmax và loss của một mẫu.
- [ ] Đọc hiểu được một vòng tối ưu viết bằng TensorFlow.

## 3. Kiến thức cần chuẩn bị

Nếu còn vướng phần nào, hãy mở lại bài tương ứng:

- [Tinh chỉnh siêu tham số](./01-tinh-chinh-sieu-tham-so.md)
- [Batch Normalization: cách hoạt động](./02-batch-normalization-cach-hoat-dong.md)
- [Vì sao Batch Norm hiệu quả và dùng khi suy luận](./03-vi-sao-batch-norm-hieu-qua-va-dung-khi-suy-luan.md)
- [Softmax và phân loại đa lớp](./04-softmax-va-phan-loai-da-lop.md)
- [Framework học sâu và TensorFlow](./05-framework-hoc-sau-va-tensorflow.md)
- Bài ngay trước: [Thực hành: cải thiện một mạng nơ-ron từng bước](./06-thuc-hanh-cai-thien-mot-mang-no-ron-tung-buoc.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Tìm siêu tham số"] --> B["Lấy mẫu ngẫu nhiên, thô đến tinh"]
    A --> C["Chọn thang tuyến tính hoặc logarit"]
    A --> D["Panda hoặc Caviar"]
    E["Batch Norm"] --> A
    E --> F["Trung bình động khi suy luận"]
    G["Softmax ở lớp đầu ra"] --> H["Loss cross-entropy"]
    I["Framework TensorFlow"] --> E
    I --> H
    I --> J["Tự động tính gradient"]
```

Việc tìm siêu tham số gồm ba quyết định: lấy mẫu thế nào, trên thang nào và chạy bao nhiêu mô hình cùng lúc. Batch Norm làm việc huấn luyện bớt nhạy với siêu tham số, nên việc tìm kiếm dễ hơn. Nó cần thêm một bước riêng khi suy luận. Softmax đi cùng loss cross-entropy ở đầu ra. Framework cung cấp sẵn các khối này và tự tính gradient.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Hyperparameter** (siêu tham số) | Giá trị do người huấn luyện chọn, không được học trực tiếp bằng gradient descent | Số lớp $L$ |
| **Learning rate** $\alpha$ (tốc độ học) | Độ lớn của mỗi bước cập nhật trọng số; thường là siêu tham số quan trọng nhất | $W = W - \alpha \, dW$ |
| **Momentum** $\beta$ (hệ số động lượng) | Hệ số lấy trung bình gradient để giảm dao động | Mặc định hay dùng là 0.9 |
| **Adam** $\beta_1, \beta_2, \varepsilon$ | Hệ số trung bình của gradient, của bình phương gradient, và số nhỏ tránh chia cho 0 | 0.9, 0.999 và $10^{-8}$, thường không cần chỉnh |
| **Mini-batch size** (kích thước lô nhỏ) | Số mẫu dùng cho một lần cập nhật | Lô 64 mẫu |
| **Learning rate decay** (giảm dần tốc độ học) | Cho $\alpha$ nhỏ dần trong khi huấn luyện để hội tụ tốt hơn | Giảm $\alpha$ sau mỗi epoch |
| **Grid search** (tìm theo lưới) | Thử mọi tổ hợp của các giá trị định sẵn; hợp khi ít siêu tham số | Lưới 5 x 5 |
| **Random search** (tìm ngẫu nhiên) | Chọn các tổ hợp ngẫu nhiên trong vùng tìm kiếm | 25 điểm ngẫu nhiên |
| **Coarse to fine** (từ thô đến tinh) | Tìm trên vùng rộng trước, rồi lấy mẫu dày hơn quanh vùng tốt | Thu hẹp khoảng của $\alpha$ |
| **Log scale** (thang logarit) | Lấy mẫu đều trên số mũ thay vì trên giá trị | $r \in [-4, 0]$, $\alpha = 10^r$ |
| **Panda approach** (chăm một mô hình) | Theo dõi và chỉnh dần một mô hình khi tài nguyên tính toán hạn chế | Mỗi ngày chỉnh $\alpha$ một chút |
| **Caviar approach** (huấn luyện nhiều mô hình) | Chạy song song nhiều cấu hình rồi chọn mô hình tốt nhất | Mỗi máy thử một $\alpha$ |
| **Batch Normalization** (chuẩn hóa theo lô) | Chuẩn hóa giá trị ẩn, thường là $Z^{[l]}$, theo thống kê của mini-batch | Đặt giữa phép tuyến tính và hàm kích hoạt |
| $\gamma, \beta$ của Batch Norm | Tham số học được để co giãn và dịch chuyển giá trị đã chuẩn hóa | $\tilde{z} = \gamma z_{norm} + \beta$ |
| **Internal covariate shift** (dịch chuyển phân phối bên trong) | Phân phối đầu vào của một lớp ẩn thay đổi khi các lớp trước cập nhật | Lớp 3 phải thích nghi liên tục |
| **Exponentially weighted average** (trung bình trọng số mũ) | Trung bình động dùng để ước lượng $\mu$, $\sigma^2$ cho lúc suy luận | $\hat\mu = 0.9\hat\mu + 0.1\mu$ |
| **Softmax** | Hàm đổi $C$ điểm số thành $C$ xác suất có tổng bằng 1 | Mèo, chó, gà con |
| **Hardmax** | Gán 1 cho phần tử lớn nhất và 0 cho các phần tử còn lại | $[5, 2, 3]$ thành $[1, 0, 0]$ |
| **Loss** và **cost** (mất mát và chi phí) | Loss tính trên một mẫu; cost là trung bình loss trên $m$ mẫu | $J = \frac{1}{m}\sum_{i=1}^{m} \mathcal{L}^{(i)}$ |
| **Framework** (bộ khung lập trình) | Thư viện cấp cao để xây, huấn luyện và triển khai mô hình | TensorFlow, PyTorch |
| **GradientTape** | Công cụ TensorFlow ghi lại phép tính để lấy đạo hàm tự động | `tape.gradient(cost, [w])` |

Khi chọn framework, ta xét ba tiêu chí: dễ lập trình và triển khai, tốc độ chạy, và tính mở thực sự (mã nguồn mở có quản trị minh bạch). Sở thích ngôn ngữ và lĩnh vực ứng dụng cũng ảnh hưởng đến lựa chọn.

Đoạn mã sau là khung tối thiểu của một vòng tối ưu. Hàm chi phí $w^2 - 10w + 25 = (w-5)^2$ nhỏ nhất tại $w = 5$.

```python
import tensorflow as tf

w = tf.Variable(0.0, dtype=tf.float32)
x = [1.0, -10.0, 25.0]
optimizer = tf.keras.optimizers.Adam(learning_rate=0.1)

for _ in range(1000):
    with tf.GradientTape() as tape:
        cost = x[0] * w**2 + x[1] * w + x[2]
    gradients = tape.gradient(cost, [w])
    optimizer.apply_gradients(zip(gradients, [w]))

print(w.numpy())  # gần 5
```

Một số phiên bản còn cho phép gọi `optimizer.minimize` để gộp hai bước lấy gradient và cập nhật. Việc hàm này có sẵn hay không tùy phiên bản thư viện.

## 6. Ví dụ minh họa

### Giải mẫu câu 4: lấy mẫu $\beta$

Đề cho $\beta$ trong khoảng 0.9 đến 0.999, với $r$ lấy đều trên $[-3, -1]$ và bốc được $r = -2$.

1. Đại lượng được lấy trên thang logarit là $1 - \beta$, không phải $\beta$. Vậy $1 - \beta = 10^r = 10^{-2} = 0.01$.
2. Suy ra $\beta = 1 - 0.01 = 0.99$.

Phương án 0.98 đến từ việc lấy $1 + r/100$, không đúng công thức. Phương án 0.9 và 0.999 là hai đầu khoảng, ứng với $r = -1$ và $r = -3$.

Lý do phải làm vậy: số mẫu mà trung bình trọng số mũ "nhớ" xấp xỉ $1/(1-\beta)$. Đổi $\beta$ từ 0.9 sang 0.9005 gần như không đổi gì. Đổi từ 0.999 sang 0.9995 lại tăng số mẫu từ khoảng 1000 lên khoảng 2000. Vùng gần 1 cần được dò kỹ hơn.

### Giải mẫu câu 6: một lượt Batch Norm

Đề cho $z = [1, 3, 5, 7]$, $\gamma = 2$, $\beta = 1$, bỏ qua $\varepsilon$, cần tìm $\tilde{z}$ ứng với $z = 7$.

1. Trung bình: $\mu = (1+3+5+7)/4 = 4$.
2. Phương sai: $\sigma^2 = (9+1+1+9)/4 = 5$.
3. Chuẩn hóa: $z_{norm} = (7-4)/\sqrt{5} \approx 1.342$ (tính tay).
4. Co giãn và dịch: $\tilde{z} = 2 \times 1.342 + 1 \approx 3.68$.

Các bẫy thường gặp: dừng ở bước 3 sẽ ra 1.34; chia cho phương sai thay vì độ lệch chuẩn sẽ ra 2.20; bỏ qua chuẩn hóa sẽ ra 15.

### Giải mẫu câu 12: Softmax

Đề cho $z = [2, 0, 0]$ và $e^2 \approx 7.4$.

1. Lấy lũy thừa: $t = [7.4, 1, 1]$, vì $e^0 = 1$ chứ không phải 0.
2. Tổng: $7.4 + 1 + 1 = 9.4$.
3. Xác suất lớp đầu: $7.4 / 9.4 \approx 0.79$.

Đáp số 1.00 là kết quả của hardmax, hoặc của việc coi $e^0 = 0$. Hai đáp số 0.50 và 0.67 không khớp với công thức. Để tránh sai, hãy viết đủ $C$ số hạng ở mẫu trước khi chia.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| $\beta$ của momentum và $\beta$ của Batch Norm | Cái đầu là siêu tham số; cái sau là tham số được học |
| Lấy mẫu đều và lấy mẫu trên thang logarit | Số lớp 2 đến 4 lấy đều được; $\alpha$ từ 0.0001 đến 1 cần thang logarit |
| $\sigma^2$ và $\sigma$ | Khi chuẩn hóa, chia cho $\sqrt{\sigma^2 + \varepsilon}$ |
| $z_{norm}$ và $\tilde{z}$ | $\tilde{z}$ mới là giá trị đưa vào hàm kích hoạt |
| Batch Norm lúc huấn luyện và lúc suy luận | Huấn luyện dùng thống kê của mini-batch; suy luận dùng trung bình động |
| Softmax và hardmax | Softmax giữ xác suất cho mọi lớp; hardmax chỉ giữ lớp lớn nhất |
| Loss và cost | Loss cho một mẫu; cost cho cả tập |

Về $\alpha$: nếu lấy đều trên $[0.0001, 1]$, khoảng 90% số lần thử rơi vào $[0.1, 1]$. Ba bậc độ lớn còn lại chỉ được chia khoảng 10%.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu mô tả covariate shift trong Batch Norm là phân phối đầu vào khác nhau giữa huấn luyện và suy luận. Với các lớp ẩn, ý đúng là phân phối đầu vào của lớp sau thay đổi trong lúc huấn luyện, do trọng số lớp trước được cập nhật. Mức độ mà hiện tượng này giải thích hiệu quả của Batch Norm vẫn còn được tranh luận.

> [!NOTE] Về kích thước mini-batch
> Tài liệu khóa học nói lô lớn có thể giúp học nhanh hơn nhưng kém chính xác. Nói chính xác hơn: lô lớn cho gradient ít nhiễu hơn nhưng mỗi bước tốn hơn. Ảnh hưởng lên tốc độ và chất lượng mô hình tùy bài toán và phần cứng, nên cần thử.

## 8. Câu hỏi ôn tập

### Câu 1

Khi huấn luyện một mạng nơ-ron sâu và chỉ đủ sức tinh chỉnh một siêu tham số, bạn thường nên chọn cái nào?

A. Hệ số $\varepsilon$ trong công thức cập nhật của Adam  
B. Learning rate $\alpha$  
C. Hệ số $\beta_2$ cho trung bình bình phương gradient  
D. Hệ số $\beta_1$ cho trung bình gradient của Adam  

**Đáp án:** B. **Giải thích:** $\alpha$ thường ảnh hưởng mạnh nhất đến tốc độ và kết quả huấn luyện. $\beta_1$, $\beta_2$, $\varepsilon$ thường giữ giá trị mặc định.

### Câu 2

Bạn thử đúng 25 cấu hình cho hai siêu tham số $\alpha$ và $\varepsilon$. So với lưới 5 x 5, lấy mẫu ngẫu nhiên trên khoảng liên tục cho bao nhiêu giá trị $\alpha$ khác nhau?

A. Cả hai cách đều cho 25 giá trị khác nhau  
B. Lưới cho 25 giá trị, ngẫu nhiên cho 5 giá trị  
C. Lưới cho 5 giá trị, ngẫu nhiên gần như chắc chắn cho 25 giá trị  
D. Cả hai cách đều chỉ cho 5 giá trị khác nhau  

**Đáp án:** C. **Giải thích:** Lưới lặp lại 5 giá trị $\alpha$ cho từng giá trị $\varepsilon$. Lấy ngẫu nhiên thì mỗi lần thử có một $\alpha$ mới, rất có lợi vì $\alpha$ quan trọng hơn $\varepsilon$ nhiều. A, B, D đếm sai số giá trị.

### Câu 3

Bạn muốn lấy mẫu $\alpha$ từ 0.001 đến 1 trên thang logarit. Cách nào đúng?

A. Lấy $r$ đều trên $[-3, 0]$, đặt $\alpha = 10^r$  
B. Lấy $\alpha$ đều trực tiếp trên $[0.001, 1]$  
C. Lấy $r$ đều trên $[0.001, 1]$, đặt $\alpha = 10^r$  
D. Lấy $r$ đều trên $[-4, -1]$, đặt $\alpha = 10^r$  

**Đáp án:** A. **Giải thích:** $\log_{10} 0.001 = -3$ và $\log_{10} 1 = 0$. B là thang tuyến tính. C cho $\alpha$ lớn hơn 1. D cho khoảng từ 0.0001 đến 0.1.

### Câu 4

Để lấy mẫu $\beta$ từ 0.9 đến 0.999, bạn lấy $r$ đều trên $[-3, -1]$ rồi đặt $\beta = 1 - 10^r$. Nếu $r = -2$ thì $\beta$ bằng bao nhiêu?

A. 0.98  
B. 0.9  
C. 0.999  
D. 0.99  

**Đáp án:** D. **Giải thích:** $\beta = 1 - 10^{-2} = 0.99$. Giá trị 0.9 ứng với $r = -1$, 0.999 ứng với $r = -3$, còn 0.98 không theo công thức.

### Câu 5

Phát biểu nào đúng về hai cách tìm siêu tham số Panda và Caviar? (chọn nhiều)

A. Panda phù hợp khi tài nguyên không đủ để huấn luyện nhiều mô hình cùng lúc  
B. Caviar là theo dõi một mô hình duy nhất và chỉnh nó dần qua từng ngày  
C. Caviar huấn luyện nhiều cấu hình rồi chọn mô hình cho kết quả tốt nhất  
D. Đã chọn được siêu tham số tốt thì không cần kiểm tra lại khi dữ liệu thay đổi  

**Đáp án:** A, C. **Giải thích:** B mô tả Panda chứ không phải Caviar. D sai vì siêu tham số có thể lỗi thời khi dữ liệu thay đổi dần hoặc máy chủ, môi trường được nâng cấp; nên đánh giá lại định kỳ, chẳng hạn vài tháng một lần.

### Câu 6

Một đơn vị ẩn có các giá trị $z = [1, 3, 5, 7]$ trên một mini-batch. Áp dụng Batch Norm với $\gamma = 2$, $\beta = 1$, bỏ qua $\varepsilon$. Giá trị $\tilde{z}$ ứng với $z = 7$ gần nhất với số nào?

A. 1.34  
B. 3.68  
C. 2.20  
D. 15.00  

**Đáp án:** B. **Giải thích:** $\mu = 4$, $\sigma^2 = 5$, $z_{norm} = 3/\sqrt{5} \approx 1.342$, nên $\tilde{z} \approx 2 \times 1.342 + 1 = 3.68$. A mới là $z_{norm}$, C chia nhầm cho phương sai, D bỏ bước chuẩn hóa.

### Câu 7

Đúng hay sai: Batch Norm buộc giá trị $\tilde{z}$ đưa vào hàm kích hoạt luôn có trung bình 0 và phương sai 1.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chỉ $z_{norm}$ có trung bình 0 và phương sai xấp xỉ 1. Sau phép $\gamma z_{norm} + \beta$, mạng có thể học trung bình và độ lệch chuẩn khác cho từng đơn vị.

### Câu 8

Khi dùng Batch Norm cho lớp $l$, vì sao có thể bỏ tham số $b^{[l]}$?

A. Vì $\gamma^{[l]}$ đã thay thế toàn bộ ma trận trọng số $W^{[l]}$  
B. Vì hàm kích hoạt tự cộng thêm một độ lệch phù hợp vào đầu ra  
C. Vì phép trừ trung bình triệt tiêu $b^{[l]}$, còn $\beta^{[l]}$ đảm nhận việc dịch chuyển  
D. Vì độ lệch chỉ cần thiết ở lớp đầu vào, các lớp ẩn không bao giờ dùng đến  

**Đáp án:** C. **Giải thích:** $b^{[l]}$ cộng cùng một hằng số cho mọi mẫu nên bị mất khi trừ $\mu$. A sai vì $W^{[l]}$ vẫn được giữ. B và D không đúng với cách mạng nơ-ron hoạt động.

### Câu 9

Phát biểu nào đúng về tác dụng chính quy hóa của Batch Norm? (chọn nhiều)

A. Nhiễu trong $\mu$ và $\sigma^2$ của từng mini-batch tạo ra tác dụng chính quy hóa nhẹ  
B. Tăng kích thước mini-batch thì nhiễu giảm, tác dụng này yếu đi  
C. Tác dụng này đủ mạnh để luôn thay thế hoàn toàn dropout  
D. Đây là mục đích chính khiến người ta đưa Batch Norm vào mạng  

**Đáp án:** A, B. **Giải thích:** Đây chỉ là tác dụng phụ khá nhỏ. C sai vì nó không thay được dropout trong mọi trường hợp. D sai vì mục đích chính là làm huấn luyện nhanh và ổn định hơn.

### Câu 10

Giả sử một công ty triển khai mô hình có Batch Norm và mỗi yêu cầu chỉ gửi đến một ảnh. Lúc suy luận nên lấy $\mu$ và $\sigma^2$ từ đâu?

A. Tính từ các đơn vị ẩn trong cùng một lớp của ảnh đang xử lý  
B. Đặt cố định $\mu = 0$ và $\sigma^2 = 1$ cho mọi lớp và mọi đơn vị  
C. Lấy thống kê của riêng mini-batch cuối cùng trong lúc huấn luyện  
D. Dùng trung bình động đã tích lũy khi huấn luyện  

**Đáp án:** D. **Giải thích:** Một mẫu không đủ để ước lượng thống kê của lô. A là kiểu chuẩn hóa khác, không phải Batch Norm. B không khớp với phân phối đã học. C dựa trên quá ít dữ liệu nên nhiễu.

### Câu 11

Trung bình động của một đơn vị đang là $\hat\mu = 2$. Mini-batch mới có $\mu = 4$. Với công thức $\hat\mu_{mới} = 0.9\,\hat\mu + 0.1\,\mu$, giá trị mới là bao nhiêu?

A. 2.2  
B. 3.8  
C. 3.0  
D. 6.0  

**Đáp án:** A. **Giải thích:** $0.9 \times 2 + 0.1 \times 4 = 2.2$. B đảo hai trọng số, C là trung bình cộng đơn giản, D cộng hai giá trị mà không nhân trọng số.

### Câu 12

Lớp đầu ra Softmax có $z = [2, 0, 0]$. Lấy $e^2 \approx 7.4$, xác suất của lớp đầu tiên gần nhất với số nào?

A. 1.00  
B. 0.50  
C. 0.79  
D. 0.67  

**Đáp án:** C. **Giải thích:** $7.4 / (7.4 + 1 + 1) \approx 0.79$. A là kết quả của hardmax. B và D không khớp với tổng ba số mũ ở mẫu.

### Câu 13

Bài toán ba lớp có nhãn đúng $y = [0, 0, 1]$ và dự đoán $\hat{y} = [0.2, 0.3, 0.5]$. Dùng logarit tự nhiên, loss của mẫu này gần nhất với số nào?

A. 1.61  
B. 0.69  
C. 0.50  
D. 1.20  

**Đáp án:** B. **Giải thích:** $\mathcal{L} = -\sum_j y_j \ln \hat{y}_j = -\ln 0.5 \approx 0.69$. A là $-\ln 0.2$ và D là $-\ln 0.3$, đều lấy nhầm lớp. C là xác suất, chưa lấy logarit.

### Câu 14

Đúng hay sai: Khi chỉ có hai lớp, mô hình Softmax tương đương với hồi quy logistic.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với $C = 2$, xác suất lớp thứ nhất bằng $\sigma(z_1 - z_2)$, tức là hàm sigmoid của hiệu hai điểm số. Xác suất lớp còn lại là phần bù.

### Câu 15

Trong một vòng huấn luyện TensorFlow, `tf.GradientTape` đảm nhận việc gì?

A. Cập nhật trực tiếp giá trị của biến theo learning rate đã đặt  
B. Lưu trọng số xuống đĩa sau mỗi bước để có thể khôi phục  
C. Chia tập huấn luyện thành các mini-batch trước khi lan truyền xuôi  
D. Ghi lại các phép tính xuôi để tính gradient  

**Đáp án:** D. **Giải thích:** Tape ghi phép tính, rồi `tape.gradient` trả về đạo hàm. Việc cập nhật biến (A) do `apply_gradients` của optimizer làm. B và C thuộc các công cụ khác.

### Câu 16

Tự luận ngắn: Chiến lược tìm siêu tham số từ thô đến tinh gồm những bước nào và có lợi gì?

**Đáp án:** Trước hết lấy mẫu ngẫu nhiên trên một vùng rộng để tìm khu vực cho kết quả tốt. Sau đó thu hẹp vào khu vực ấy và lấy mẫu dày hơn. Cách này dồn tài nguyên vào nơi có triển vọng.

### Câu 17

Tự luận ngắn: Vì sao Batch Norm giúp các lớp phía sau của mạng sâu học dễ hơn?

**Đáp án:** Khi các lớp trước cập nhật, đầu vào của lớp sau thay đổi liên tục. Batch Norm giữ trung bình và phương sai của các giá trị ẩn ổn định hơn theo $\beta$ và $\gamma$ đã học, nên lớp sau bớt phải thích nghi và ít phụ thuộc vào lớp trước hơn.

## 9. Tóm tắt kiến thức

- Ưu tiên chỉnh $\alpha$; các hệ số của Adam thường để mặc định.
- Ưu tiên lấy mẫu ngẫu nhiên, đi từ thô đến tinh; dùng thang logarit cho $\alpha$ và cho $1 - \beta$.
- Chọn Panda hay Caviar tùy tài nguyên tính toán, và kiểm tra lại siêu tham số khi dữ liệu hay hạ tầng đổi.
- Batch Norm chuẩn hóa $Z^{[l]}$ rồi co giãn, dịch chuyển bằng $\gamma$, $\beta$; khi suy luận dùng trung bình động.
- Batch Norm giúp huấn luyện ổn định, cho phép dùng $\alpha$ lớn hơn, và chỉ chính quy hóa nhẹ.
- Softmax cho xác suất của $C$ lớp; đi cùng loss cross-entropy, có $dZ^{[L]} = \hat{Y} - Y$ cho từng mẫu trước khi lấy trung bình.
- Framework như TensorFlow tự tính gradient; bạn tập trung vào lan truyền xuôi và hàm chi phí.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo được gợi ý là Deep Learning 3: tổ chức dự án học máy, nơi bạn học cách quyết định nên cải thiện điều gì trước trong một dự án.
