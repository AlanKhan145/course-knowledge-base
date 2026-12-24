---
id: "dl2--11"
title: "Vì sao Batch Norm hiệu quả và dùng khi suy luận"
description: "Sau bài này bạn giải thích được vì sao Batch Norm giúp huấn luyện tốt hơn và tính được đầu ra của nó khi suy luận bằng thống kê trung bình động."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "regularization", "batch-normalization", "inference"]
objectives:
  - "Giải thích ba lý do Batch Norm giúp huấn luyện nhanh và ổn định hơn"
  - "So sánh hiệu ứng chính quy hóa của Batch Norm với dropout và nêu vai trò của kích thước mini-batch"
  - "Tính trung bình động của trung bình, phương sai và đầu ra Batch Norm cho một mẫu khi suy luận"
  - "Phân biệt cách Batch Norm hoạt động ở chế độ huấn luyện và chế độ suy luận"
prerequisites:
  - "Bài trước: Batch Normalization: cách hoạt động"
assessment: true
---

# Vì sao Batch Norm hiệu quả và dùng khi suy luận

> [!SUMMARY] Tóm tắt nhanh
> Batch Norm giữ phân phối giá trị ở các lớp ẩn ổn định hơn, nhờ đó mạng học nhanh và đỡ nhạy cảm hơn. Khi đưa mô hình vào sử dụng, bạn phải thay thống kê của mini-batch bằng thống kê đã tích lũy lúc huấn luyện.

## 1. Tổng quan

**Batch Normalization** (Batch Norm, chuẩn hóa theo mini-batch) chuẩn hóa các giá trị $Z$ ở lớp ẩn, rồi co giãn và dịch chuyển chúng bằng hai tham số học được $\gamma$ và $\beta$. Biết công thức là chưa đủ. Bạn cần hiểu vì sao phép biến đổi này giúp huấn luyện, để biết khi nào nên trông đợi vào nó. Bạn cũng cần xử lý một tình huống rất thực tế: mô hình đã huấn luyện xong và chỉ nhận một mẫu mỗi lần. Bài này trả lời cả hai câu hỏi, sau phần cơ chế của Batch Norm và trước phần phân loại đa lớp.

## 2. Mục tiêu học tập

- [ ] Giải thích ba lý do Batch Norm giúp huấn luyện nhanh và ổn định hơn.
- [ ] So sánh hiệu ứng chính quy hóa của Batch Norm với dropout và nêu vai trò của kích thước mini-batch.
- [ ] Tính trung bình động của trung bình, phương sai và đầu ra Batch Norm cho một mẫu khi suy luận.
- [ ] Phân biệt cách Batch Norm hoạt động ở chế độ huấn luyện và chế độ suy luận.

## 3. Kiến thức cần chuẩn bị

Nên học trước bài [Batch Normalization: cách hoạt động](./02-batch-normalization-cach-hoat-dong.md). Hai điều cần nhớ:

- Batch Norm thường được đặt giữa $Z^{[l]}$ và hàm kích hoạt: $Z^{[l]} \to \tilde{Z}^{[l]} \to A^{[l]}$.
- **Trung bình động theo trọng số mũ** (exponentially weighted average) là cách cập nhật một giá trị trung bình dần dần, trong đó quan sát càng cũ thì ảnh hưởng càng nhỏ.

## 4. Thử đoán trước

1. Nếu các lớp đầu của mạng liên tục đổi trọng số, lớp thứ năm gặp khó khăn gì?
2. Khi mô hình chỉ nhận đúng một mẫu, trung bình và phương sai của "mini-batch" đó bằng bao nhiêu?
3. Tăng kích thước mini-batch thì nhiễu trong trung bình của mini-batch tăng hay giảm?

## 5. Kiến thức cốt lõi

### 5.1. Nhắc lại phép biến đổi

Với một mini-batch gồm $m$ mẫu, tại lớp $l$ và cho từng đơn vị ẩn:

$$\mu = \frac{1}{m}\sum_{i=1}^{m} Z^{(i)}, \qquad \sigma^2 = \frac{1}{m}\sum_{i=1}^{m}\left(Z^{(i)} - \mu\right)^2$$

$$Z^{(i)}_{norm} = \frac{Z^{(i)} - \mu}{\sqrt{\sigma^2 + \varepsilon}}, \qquad \tilde{Z}^{(i)} = \gamma Z^{(i)}_{norm} + \beta$$

Số $\varepsilon$ rất nhỏ, dùng để tránh chia cho 0. Hai tham số $\gamma$ và $\beta$ được học cùng với trọng số.

### 5.2. Chuẩn hóa không chỉ cho đầu vào

Khi các đặc trưng của $X$ có phạm vi rất khác nhau, mạng học chậm. Đưa chúng về trung bình 0 và phương sai 1 giúp gradient descent đi nhanh hơn. Ví dụ minh họa: một đặc trưng nằm trong khoảng 0 đến 1, đặc trưng khác trong khoảng 0 đến 10.000, thì bề mặt hàm mất mát bị kéo dài và thuật toán phải đi zigzag.

Batch Norm áp dụng cùng ý tưởng cho các đơn vị ẩn. Đầu ra của lớp $l-1$ chính là "đầu vào" của lớp $l$, nên chuẩn hóa chúng cũng giúp lớp sau học dễ hơn. Khác biệt là giá trị ở lớp ẩn không bị ép phải có trung bình 0 và phương sai 1. Trung bình và độ phân tán của chúng do $\beta$ và $\gamma$ quyết định.

### 5.3. Giảm covariate shift ở lớp ẩn

**Covariate shift** là hiện tượng phân phối của đầu vào thay đổi, ví dụ giữa dữ liệu lúc huấn luyện và dữ liệu lúc suy luận, trong khi quan hệ giữa đầu vào và nhãn vẫn như cũ. Ví dụ minh họa: mô hình nhận diện mèo chỉ được học từ ảnh chụp ban ngày, rồi phải xử lý ảnh chụp ban đêm.

Một hiện tượng tương tự xảy ra bên trong mạng, thường gọi là **internal covariate shift** (dịch chuyển phân phối nội bộ). Mỗi lần trọng số của các lớp trước được cập nhật, đầu vào của các lớp sau cũng đổi theo. Lớp sau phải đuổi theo một mục tiêu đang di chuyển. Batch Norm giữ trung bình và phương sai của các đơn vị ẩn ổn định hơn. Từng giá trị vẫn thay đổi, nhưng phân phối của chúng được kiểm soát bởi $\beta$ và $\gamma$.

### 5.4. Các lớp học độc lập hơn

Vì đầu vào của lớp sau ít biến động hơn, sự ràng buộc giữa các lớp yếu đi. Mỗi lớp bớt phải điều chỉnh lại chỉ vì lớp trước vừa thay đổi. Các lớp sâu có nền ổn định hơn để học, và cả mạng huấn luyện nhanh hơn.

### 5.5. Những lợi ích quan sát được

| Lợi ích | Cách hiểu |
|---|---|
| Huấn luyện nhanh hơn | Đầu vào của mỗi lớp ổn định, thường cần ít bước hơn để hội tụ |
| Ổn định hơn | Giá trị ít bị trôi quá lớn, giảm nguy cơ gradient biến mất hoặc bùng nổ |
| Ít phụ thuộc khởi tạo | Khởi tạo chưa tốt được bù một phần nhờ chuẩn hóa |
| Dùng được learning rate lớn hơn | Một bước cập nhật lớn ít làm phân phối ở lớp sau mất kiểm soát |
| Tổng quát hóa tốt hơn | Thường hoạt động tốt hơn trên dữ liệu chưa thấy, một phần nhờ nhiễu từ mini-batch |

Đây là xu hướng thường gặp, không phải bảo đảm cho mọi bài toán.

### 5.6. Hiệu ứng chính quy hóa nhẹ

Trong huấn luyện, $\mu$ và $\sigma^2$ được tính trên từng mini-batch, không phải trên toàn bộ dữ liệu. Vì vậy chúng có nhiễu, và nhiễu đó đi vào $\tilde{Z}$. Giống **dropout**, nhiễu này khiến các lớp sau không nên dựa quá nhiều vào một đơn vị ẩn cụ thể.

Tính tay với $z = 4$ (bỏ qua $\varepsilon$):

- Trong mini-batch $[2, 4, 6]$ có $\mu = 4$, nên $z_{norm} = 0$.
- Trong mini-batch $[4, 6, 8]$ có $\mu = 6$ và $\sigma^2 = 8/3$, nên $z_{norm} \approx -1{,}22$.

Cùng một giá trị cho kết quả khác nhau, tùy các mẫu đi cùng. Mini-batch càng lớn thì $\mu$ và $\sigma^2$ càng ít dao động, nên hiệu ứng chính quy hóa càng yếu.

| Tiêu chí | Batch Norm | Dropout |
|---|---|---|
| Mục đích chính | Giúp tối ưu nhanh và ổn định | Chống overfitting |
| Nguồn nhiễu | Thống kê của mini-batch | Tắt ngẫu nhiên các đơn vị |
| Mức chính quy hóa | Nhẹ, là tác dụng phụ | Chỉnh được qua tỷ lệ giữ lại |
| Lúc suy luận | Dùng thống kê trung bình động | Không tắt đơn vị nào |

Batch Norm không thay thế hoàn toàn dropout. Nếu mô hình overfitting rõ rệt, hãy dùng các kỹ thuật chính quy hóa đúng nghĩa.

### 5.7. Suy luận với trung bình động

Khi **inference** (suy luận, dùng mô hình đã huấn luyện để dự đoán), có thể chỉ có một mẫu mỗi lần. Trung bình của một mẫu là chính nó, phương sai bằng 0, nên thống kê tính tại chỗ không có ý nghĩa.

Giải pháp là ước lượng sẵn $\mu$ và $\sigma^2$ trong lúc huấn luyện. Với mỗi lớp $l$, sau mini-batch thứ $t$:

$$\hat{\mu}^{[l]} \leftarrow \alpha\,\hat{\mu}^{[l]} + (1-\alpha)\,\mu^{[l]}_{(t)}$$

$$\hat{\sigma}^{2[l]} \leftarrow \alpha\,\hat{\sigma}^{2[l]} + (1-\alpha)\,\sigma^{2[l]}_{(t)}$$

Hệ số $\alpha$ thường nằm khoảng 0,9 đến 0,99. Lúc suy luận, dùng hai giá trị đã lưu:

$$Z_{norm} = \frac{Z - \hat{\mu}}{\sqrt{\hat{\sigma}^2 + \varepsilon}}, \qquad \tilde{Z} = \gamma Z_{norm} + \beta$$

```mermaid
flowchart TD
    A["Giá trị Z của lớp ẩn"] --> B{"Đang huấn luyện?"}
    B -->|"Có"| C["Tính trung bình và phương sai của mini-batch"]
    C --> D["Cập nhật trung bình động"]
    C --> E["Chuẩn hóa Z"]
    B -->|"Không"| F["Lấy trung bình động đã lưu"]
    F --> E
    E --> G["Nhân gamma rồi cộng beta"]
```

## 6. Giải thích chi tiết

### 6.1. Vì sao ổn định phân phối giúp ích

Hãy nhìn từ phía một lớp ở giữa mạng. Nó chỉ thấy các giá trị do lớp trước gửi sang. Giả sử hôm nay các giá trị đó nằm quanh 0, vài bước cập nhật sau lại nằm quanh 50. Trọng số mà lớp này vừa học không còn phù hợp, và với sigmoid hay tanh, đầu vào lớn còn đẩy đơn vị vào vùng bão hòa có gradient gần 0. Batch Norm đặt một "cái neo": dù các lớp trước đổi thế nào, trung bình của $\tilde{Z}$ trong mini-batch là $\beta$ và độ lệch chuẩn xấp xỉ $\lvert\gamma\rvert$. Hai số này chỉ thay đổi từ từ qua gradient descent.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học giải thích hiệu quả của Batch Norm chủ yếu bằng việc giảm covariate shift. Đây là cách giải thích trực giác ban đầu, nhưng các nghiên cứu về sau cho rằng nó chưa đầy đủ. Một giải thích quan trọng khác là Batch Norm làm bề mặt tối ưu trơn hơn, nên gradient dễ dự đoán hơn.

> [!WARNING] Không phải thuốc vạn năng
> Batch Norm làm nhẹ vấn đề gradient biến mất hoặc bùng nổ nhưng không loại bỏ hẳn. Khởi tạo hợp lý, chuẩn hóa đầu vào và chọn learning rate vẫn cần thiết. Batch Norm cũng không sửa được việc dữ liệu thực tế khác xa dữ liệu huấn luyện.

### 6.2. Khi nào Batch Norm gặp khó

Mini-batch rất nhỏ làm $\mu$ và $\sigma^2$ dao động mạnh. Huấn luyện kém ổn định, và trung bình động có thể không đại diện tốt cho dữ liệu lúc dùng thật. Vấn đề tương tự xảy ra khi phân phối dữ liệu triển khai khác phân phối huấn luyện, vì thống kê đã lưu được lấy từ dữ liệu cũ.

### 6.3. Trong framework

Các framework như TensorFlow và PyTorch có sẵn lớp Batch Norm, tự cập nhật trung bình động khi huấn luyện. Việc của bạn là bật đúng chế độ. Trong PyTorch, gọi `model.train()` khi huấn luyện và `model.eval()` khi suy luận. Trong Keras, chế độ được điều khiển bằng đối số `training`, và các hàm như `fit` hay `predict` tự đặt giá trị phù hợp.

> [!TIP] Chú ý hệ số momentum
> Các thư viện có thể định nghĩa hệ số khác nhau. Trong Keras, `momentum` đóng vai trò của $\alpha$ ở trên. Trong PyTorch, `momentum` là trọng số của mini-batch mới, tức tương ứng với $1-\alpha$. Hãy đọc tài liệu của thư viện trước khi chỉnh.

Nhờ lưu thống kê, mô hình không cần mini-batch khi suy luận. Kết quả cho một mẫu cũng không phụ thuộc các mẫu được gửi cùng lúc.

## 7. Ví dụ minh họa

Giả sử bạn triển khai một mô hình chấm chất lượng ảnh sản phẩm, mỗi lần người dùng chỉ gửi một ảnh. Xét một đơn vị ẩn có $\gamma = 3$, $\beta = 1$, $\alpha = 0{,}9$. Trước mini-batch cuối cùng, $\hat{\mu} = 2$ và $\hat{\sigma}^2 = 4$. Mini-batch cuối cho đơn vị này các giá trị $Z$ là $[1, 5, 1, 5]$. Các số đều được tính tay, bỏ qua $\varepsilon$.

**Bước 1: thống kê của mini-batch.** $\mu = 3$ và $\sigma^2 = 4$. Đây là số dùng để chuẩn hóa chính mini-batch đó khi huấn luyện.

**Bước 2: cập nhật trung bình động.** $\hat{\mu} = 0{,}9 \cdot 2 + 0{,}1 \cdot 3 = 2{,}1$ và $\hat{\sigma}^2 = 0{,}9 \cdot 4 + 0{,}1 \cdot 4 = 4$. Mini-batch mới chỉ kéo ước lượng đi một chút, nên ước lượng không bị một lô dữ liệu lạ chi phối.

**Bước 3: suy luận cho một ảnh có $z = 6{,}1$.** $z_{norm} = (6{,}1 - 2{,}1)/2 = 2$, nên $\tilde{z} = 3 \cdot 2 + 1 = 7$. Ảnh này cao hơn mức trung bình đã học hai độ lệch chuẩn.

**Bước 4: thử làm sai.** Nếu vẫn tính thống kê trên đúng một ảnh, $\mu = 6{,}1$ và $z_{norm} = 0$, nên $\tilde{z} = \beta = 1$. Mọi ảnh đều cho cùng kết quả, và đơn vị này mất hết thông tin về đầu vào.

Đoạn mã sau gói cả hai chế độ cho dữ liệu có hình (số đơn vị, $m$):

```python
import numpy as np

def batch_norm(Z, gamma, beta, mu_hat, var_hat,
               training, alpha=0.9, eps=1e-8):
    if training:
        mu = Z.mean(axis=1, keepdims=True)
        var = Z.var(axis=1, keepdims=True)
        mu_hat = alpha * mu_hat + (1 - alpha) * mu
        var_hat = alpha * var_hat + (1 - alpha) * var
    else:
        mu, var = mu_hat, var_hat
    Z_norm = (Z - mu) / np.sqrt(var + eps)
    Z_tilde = gamma * Z_norm + beta
    return Z_tilde, mu_hat, var_hat

gamma, beta = np.array([[3.0]]), np.array([[1.0]])
mu_hat, var_hat = np.array([[2.0]]), np.array([[4.0]])

Z_batch = np.array([[1.0, 5.0, 1.0, 5.0]])
_, mu_hat, var_hat = batch_norm(
    Z_batch, gamma, beta, mu_hat, var_hat, training=True)

z_new = np.array([[6.1]])
out, _, _ = batch_norm(
    z_new, gamma, beta, mu_hat, var_hat, training=False)
print(out)
```

## 8. Thực hành

Một đơn vị ẩn có $\alpha = 0{,}9$, $\gamma = 0{,}5$, $\beta = 4$. Trung bình động hiện tại là $\hat{\mu} = 10$, $\hat{\sigma}^2 = 9$. Mini-batch huấn luyện cuối có các giá trị $Z$ là $[9, 15, 9, 15]$. Bỏ qua $\varepsilon$.

- [ ] Tính $\mu$ và $\sigma^2$ của mini-batch.
- [ ] Cập nhật $\hat{\mu}$ và $\hat{\sigma}^2$.
- [ ] Tính $\tilde{z}$ khi suy luận cho một mẫu có $z = 16{,}2$.
- [ ] Tính $\tilde{z}$ nếu lấy nhầm thống kê của chính mẫu đó, rồi giải thích vì sao kết quả vô nghĩa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. $\mu = (9+15+9+15)/4 = 12$. Mỗi giá trị lệch 3 so với trung bình nên $\sigma^2 = 9$.
2. $\hat{\mu} = 0{,}9 \cdot 10 + 0{,}1 \cdot 12 = 10{,}2$ và $\hat{\sigma}^2 = 0{,}9 \cdot 9 + 0{,}1 \cdot 9 = 9$.
3. $z_{norm} = (16{,}2 - 10{,}2)/3 = 2$, nên $\tilde{z} = 0{,}5 \cdot 2 + 4 = 5$.
4. Với một mẫu, $\mu = z$ nên tử số bằng 0 và $\tilde{z} = \beta = 4$. Giá trị này không đổi dù $z$ là bao nhiêu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thống kê mini-batch với trung bình động** — khi huấn luyện, chuẩn hóa bằng $\mu$, $\sigma^2$ của mini-batch hiện tại; khi suy luận, dùng $\hat{\mu}$, $\hat{\sigma}^2$.
- **Nhầm $\gamma$, $\beta$ với $\mu$, $\sigma^2$** — $\gamma$, $\beta$ được học bằng gradient; $\mu$, $\sigma^2$ được tính từ dữ liệu. Cả $\gamma$ và $\beta$ vẫn được dùng khi suy luận.
- **Nhầm Batch Norm với phương pháp chính quy hóa chính** — tác dụng chính quy hóa của nó chỉ nhẹ và giảm khi mini-batch lớn lên.
- **Nhầm hệ số $\alpha$ với momentum của mọi thư viện** — có thư viện dùng trọng số cho giá trị cũ, có thư viện dùng trọng số cho giá trị mới.

## 10. Giải thích bằng lời của bạn

Tự viết vài câu vào ghi chú cá nhân theo các gợi ý sau:

1. Chuẩn hóa ở lớp ẩn giống và khác chuẩn hóa đầu vào ở chỗ nào?
2. Vì sao lớp sau học dễ hơn khi phân phối đầu vào của nó ổn định?
3. Nhiễu trong Batch Norm đến từ đâu và thay đổi ra sao theo kích thước mini-batch?
4. Hãy mô tả cho một người bạn cách mô hình dự đoán khi chỉ có một mẫu.

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao Batch Norm giúp các lớp sâu trong mạng học ổn định hơn?

A. Nó đóng băng trọng số các lớp trước nên đầu vào của lớp sau không còn thay đổi  
B. Nó giữ phân phối đầu vào của lớp sau ổn định hơn khi trọng số lớp trước thay đổi  
C. Nó ép mọi đơn vị ẩn luôn có trung bình 0 và phương sai 1 trong suốt huấn luyện  
D. Nó thay hàm kích hoạt bằng một phép biến đổi tuyến tính có đạo hàm không đổi  

**Đáp án:** B. **Giải thích:** Batch Norm kiểm soát trung bình và phương sai của các đơn vị ẩn, nên lớp sau ít phải thích nghi lại. A sai vì trọng số vẫn được cập nhật. C sai vì $\beta$ và $\gamma$ cho phép trung bình và phương sai khác 0 và 1. D sai vì hàm kích hoạt vẫn giữ nguyên.

### Câu 2

Giữ nguyên các thiết lập khác, việc tăng kích thước mini-batch ảnh hưởng thế nào đến hiệu ứng chính quy hóa của Batch Norm?

A. Mạnh lên, vì mỗi lần cập nhật dùng nhiều mẫu nên thống kê chứa nhiều nhiễu hơn  
B. Không đổi, vì nhiễu chỉ phụ thuộc vào giá trị của hai tham số gamma và beta  
C. Yếu đi, vì trung bình và phương sai của mini-batch ít dao động hơn  
D. Mạnh lên, vì các lớp sau phải phụ thuộc nhiều hơn vào từng đơn vị ẩn riêng lẻ  

**Đáp án:** C. **Giải thích:** nhiều mẫu hơn cho ước lượng trung bình và phương sai chính xác hơn, tức ít nhiễu hơn. A và D sai chiều ảnh hưởng. B sai vì nhiễu đến từ việc tính thống kê trên từng mini-batch.

### Câu 3

Một mô hình có Batch Norm đã huấn luyện xong và cần dự đoán cho từng mẫu đơn lẻ. Nên dùng trung bình và phương sai nào?

A. Trung bình động của các thống kê mini-batch, được tích lũy trong lúc huấn luyện  
B. Trung bình và phương sai tính trực tiếp trên mẫu đơn lẻ đang cần được dự đoán  
C. Trung bình và phương sai của mini-batch cuối cùng đã dùng trong lúc huấn luyện  
D. Trung bình cố định bằng 0 và phương sai cố định bằng 1 cho tất cả các lớp ẩn  

**Đáp án:** A. **Giải thích:** trung bình động là ước lượng ổn định, đại diện cho dữ liệu huấn luyện. B cho phương sai bằng 0 và làm mất thông tin. C chỉ dựa trên một lô nên nhiều nhiễu. D không khớp với phân phối mà mạng đã học.

### Câu 4

Cho $\alpha = 0{,}9$, trung bình động hiện tại bằng 5, trung bình của mini-batch mới bằng 15. Trung bình động sau khi cập nhật theo công thức $\hat{\mu} \leftarrow \alpha\hat{\mu} + (1-\alpha)\mu$ là bao nhiêu?

A. 14  
B. 10  
C. 15  
D. 6  

**Đáp án:** D. **Giải thích:** $0{,}9 \cdot 5 + 0{,}1 \cdot 15 = 4{,}5 + 1{,}5 = 6$. A là kết quả khi đảo hai trọng số. B là trung bình cộng đơn giản. C bỏ qua giá trị đã tích lũy.

### Câu 5

Những phát biểu nào đúng về Batch Norm? (chọn nhiều)

A. Nó thường cho phép dùng learning rate lớn hơn mà quá trình huấn luyện vẫn ổn định  
B. Nó làm mạng bớt nhạy cảm với giá trị khởi tạo của các tham số  
C. Nó loại bỏ hoàn toàn nhu cầu dùng dropout hay các cách chính quy hóa khác  
D. Nó có hiệu ứng chính quy hóa nhẹ do thống kê mini-batch có nhiễu  

**Đáp án:** A, B, D. **Giải thích:** ba ý này là các tác dụng thường gặp của Batch Norm. C sai vì hiệu ứng chính quy hóa của nó nhỏ, không thay thế được dropout trong mọi trường hợp.

### Câu 6

Đúng hay sai: Khi suy luận, lớp Batch Norm không còn dùng hai tham số gamma và beta đã học.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** nhận định này sai. Khi suy luận chỉ nguồn của trung bình và phương sai thay đổi. Sau khi chuẩn hóa, giá trị vẫn được nhân với $\gamma$ và cộng $\beta$.

### Câu 7

Giả sử một kỹ sư dùng PyTorch thấy dự đoán cho cùng một ảnh thay đổi theo các ảnh khác được gửi cùng lô, dù mô hình đã huấn luyện xong. Nguyên nhân nào liên quan đến Batch Norm và cách sửa là gì?

**Đáp án:** Nhiều khả năng mô hình vẫn ở chế độ huấn luyện nên Batch Norm chuẩn hóa bằng thống kê của lô hiện tại. Cần gọi `model.eval()` trước khi dự đoán để lớp này dùng trung bình động đã lưu. **Giải thích:** ở chế độ suy luận, thống kê không phụ thuộc các ảnh đi cùng.

## 12. Tóm tắt kiến thức

- Batch Norm mở rộng ý tưởng chuẩn hóa đầu vào sang các đơn vị ẩn, với trung bình và độ phân tán do $\beta$, $\gamma$ quyết định.
- Phân phối ở lớp ẩn ổn định hơn giúp các lớp bớt phụ thuộc nhau, huấn luyện nhanh và đỡ nhạy cảm với khởi tạo, learning rate.
- Giảm internal covariate shift là trực giác hữu ích, nhưng không phải lời giải thích đầy đủ.
- Nhiễu từ mini-batch tạo hiệu ứng chính quy hóa nhẹ, yếu đi khi mini-batch lớn và không thay thế dropout.
- Khi huấn luyện dùng thống kê mini-batch và cập nhật trung bình động; khi suy luận dùng trung bình động đã lưu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên tự đọc thêm: bài báo "Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift"; bài báo "How Does Batch Normalization Help Optimization?"; khái niệm Layer Normalization và Group Normalization; tài liệu lớp Batch Norm của PyTorch và Keras.

## 14. Bài học tiếp theo

Học tiếp [Softmax và phân loại đa lớp](./04-softmax-va-phan-loai-da-lop.md) để mở rộng mạng từ phân loại hai lớp sang bài toán có nhiều lớp.
