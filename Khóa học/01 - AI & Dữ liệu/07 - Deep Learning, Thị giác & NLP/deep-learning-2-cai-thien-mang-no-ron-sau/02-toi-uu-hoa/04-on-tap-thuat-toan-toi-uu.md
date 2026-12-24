---
id: "dl2--08"
title: "Ôn tập: Thuật toán tối ưu"
description: "Sau bài này bạn hệ thống lại được mini-batch, momentum, RMSprop, Adam, giảm learning rate và tự kiểm tra bằng bộ câu hỏi có lời giải."
order: 4
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "optimization", "mini-batch", "adam"]
objectives:
  - "Phân biệt batch, mini-batch và stochastic gradient descent theo cách cập nhật tham số"
  - "Tính tay một bước trung bình trọng số mũ, momentum, RMSprop và Adam"
  - "Vận dụng công thức giảm learning rate và chọn kích thước mini-batch cho một tình huống cụ thể"
  - "Giải thích vì sao điểm yên ngựa và vùng bằng phẳng làm việc huấn luyện chậm lại"
prerequisites:
  - "Bài trước: Adam, giảm learning rate và tối ưu địa phương"
assessment: true
---

# Ôn tập: Thuật toán tối ưu

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các thuật toán tối ưu của module vào một bức tranh chung và giúp bạn tự kiểm tra. Nắm chắc chúng, bạn huấn luyện mạng nhanh hơn và thử được nhiều ý tưởng hơn.

## 1. Tổng quan

Học máy là công việc thử nghiệm lặp đi lặp lại: chọn cấu hình, huấn luyện, xem kết quả, rồi sửa. Học sâu mạnh khi có nhiều dữ liệu, nhưng dữ liệu càng nhiều thì mỗi vòng thử càng lâu. Module này tập trung vào việc rút ngắn thời gian đó.

Bạn đã đi qua bốn nhóm ý tưởng:

- Chia dữ liệu thành mini-batch để cập nhật tham số thường xuyên hơn.
- Dùng trung bình trọng số mũ để làm mượt gradient: momentum, RMSprop và Adam.
- Giảm learning rate theo thời gian.
- Hiểu đúng hình dạng của bài toán tối ưu: điểm yên ngựa và vùng bằng phẳng.

Bài ôn gồm bảng thuật ngữ, vài lời giải mẫu, các cặp khái niệm dễ nhầm và 16 câu hỏi. Bạn nên tự làm câu hỏi trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Phân biệt được batch, mini-batch và stochastic gradient descent.
- [ ] Tính tay được một bước trung bình trọng số mũ, momentum, RMSprop và Adam.
- [ ] Chọn được kích thước mini-batch và cách giảm learning rate cho một tình huống.
- [ ] Giải thích được điểm yên ngựa và vùng bằng phẳng ảnh hưởng thế nào đến huấn luyện.

## 3. Kiến thức cần chuẩn bị

Nếu phần nào còn mơ hồ, hãy đọc lại bài tương ứng:

- [Mini-batch gradient descent và trung bình trọng số mũ](./01-mini-batch-gradient-descent-va-trung-binh-trong-so.md)
- [Momentum và RMSprop](./02-momentum-va-rmsprop.md)
- [Adam, giảm learning rate và tối ưu địa phương](./03-adam-giam-learning-rate-va-toi-uu-dia-phuong.md) (bài ngay trước bài này)

Bạn cũng cần nhớ vòng huấn luyện cơ bản: forward propagation, tính hàm chi phí, backpropagation, cập nhật tham số.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Gradient descent"] --> B["Mini-batch"]
    B --> C["Gradient bị nhiễu"]
    D["Trung bình trọng số mũ"] --> E["Momentum"]
    D --> F["RMSprop"]
    C --> E
    C --> F
    E --> G["Adam"]
    F --> G
    G --> H["Giảm learning rate"]
```

Mini-batch giúp cập nhật nhanh, đổi lại hướng đi bị nhiễu. Trung bình trọng số mũ là công cụ chung để làm mượt. Momentum áp nó lên gradient, RMSprop áp nó lên bình phương gradient, còn Adam dùng cả hai. Giảm learning rate giúp bước đi nhỏ lại khi đã đến gần cực tiểu.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Batch gradient descent** (hạ gradient toàn tập) | Dùng toàn bộ tập huấn luyện cho mỗi lần cập nhật | 1 epoch có 1 lần cập nhật |
| **Mini-batch gradient descent** (hạ gradient theo lô nhỏ) | Chia tập huấn luyện thành các lô, mỗi lô cho một lần cập nhật | 5.000.000 mẫu, lô 1.000, có 5.000 lần cập nhật mỗi epoch |
| **Stochastic gradient descent**, SGD (hạ gradient ngẫu nhiên) | Cập nhật sau từng mẫu; rất nhiễu, mất lợi thế vectorization | Lô có kích thước 1 |
| **Iteration** (vòng lặp) | Một lần cập nhật tham số | Xử lý xong một mini-batch |
| **Epoch** (lượt duyệt dữ liệu) | Một lần đi qua toàn bộ tập huấn luyện | Dùng hết mọi mini-batch một lượt |
| **Vectorization** (vector hóa) | Tính trên cả khối dữ liệu cùng lúc thay vì lặp từng mẫu | GPU nhân ma trận cho 256 mẫu |
| **Exponentially weighted average** (trung bình trọng số mũ) | $v_t = \beta v_{t-1} + (1-\beta)\theta_t$; giá trị càng cũ, trọng số càng nhỏ | $\beta = 0{,}9$ xấp xỉ trung bình 10 giá trị gần nhất |
| **Bias correction** (hiệu chỉnh độ lệch) | Chia $v_t$ cho $1-\beta^t$ để bù việc khởi tạo $v_0 = 0$ | $\beta = 0{,}98$, $t = 2$: chia cho 0,0396 |
| **Momentum** (quán tính) | Cập nhật bằng trung bình trọng số mũ của gradient | $\beta$ thường là 0,9 |
| **RMSprop** (căn trung bình bình phương) | Chia gradient cho căn của trung bình bình phương gradient | Hướng dốc lớn bị hãm bước |
| **Adam**, Adaptive Moment Estimation (ước lượng moment thích nghi) | Kết hợp momentum và RMSprop, có hiệu chỉnh độ lệch | $\beta_1 = 0{,}9$, $\beta_2 = 0{,}999$ |
| **Learning rate decay** (giảm tốc độ học) | Giảm dần $\alpha$ trong quá trình huấn luyện | Giảm một nửa sau mỗi số bước định trước |
| **Local optimum** (tối ưu địa phương) | Điểm tốt nhất trong vùng lân cận nhưng chưa chắc tốt nhất toàn cục | Đáy của một chỗ trũng nhỏ |
| **Saddle point** (điểm yên ngựa) | Điểm có gradient bằng 0, cong lên theo hướng này và cong xuống theo hướng khác | Giữa yên ngựa |
| **Plateau** (vùng bằng phẳng) | Vùng rộng có gradient gần 0, khiến việc học rất chậm | Đoạn đường gần như nằm ngang |

Các công thức cập nhật cần nhớ, áp dụng cho $W$ (làm tương tự với $b$):

$$\text{Momentum: } v_{dW} = \beta v_{dW} + (1-\beta)\,dW,\quad W = W - \alpha v_{dW}$$

$$\text{RMSprop: } s_{dW} = \beta s_{dW} + (1-\beta)\,dW^2,\quad W = W - \alpha \frac{dW}{\sqrt{s_{dW}} + \varepsilon}$$

Adam tính $v_{dW}$ với $\beta_1$, tính $s_{dW}$ với $\beta_2$, hiệu chỉnh cả hai rồi mới cập nhật. Đoạn mã dưới đây là một bước Adam cho một tham số:

```python
import numpy as np

def adam_step(w, dw, v, s, t, alpha=0.001,
              beta1=0.9, beta2=0.999, eps=1e-8):
    v = beta1 * v + (1 - beta1) * dw
    s = beta2 * s + (1 - beta2) * dw ** 2
    v_hat = v / (1 - beta1 ** t)   # t bắt đầu từ 1
    s_hat = s / (1 - beta2 ** t)
    w = w - alpha * v_hat / (np.sqrt(s_hat) + eps)
    return w, v, s
```

Hàm trả về `v` và `s` chưa hiệu chỉnh, vì bước sau cần dùng đúng hai giá trị này.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với $\alpha_0 = 0{,}2$ và decay rate bằng 1, learning rate ở epoch 2 và 3 là khoảng 0,067 và 0,05, không phải 0,13 và 0,14. Trong Adam, $\varepsilon$ thường được cộng bên ngoài dấu căn. RMSprop giúp cân bằng độ dài bước, nhưng không phải cách giải quyết gốc cho gradient biến mất hay bùng nổ.

## 6. Ví dụ minh họa

### Giải mẫu câu 5: trung bình trọng số mũ có hiệu chỉnh

Cho $\beta = 0{,}9$, $v_0 = 0$, $\theta_1 = 10$, $\theta_2 = 20$.

1. $v_1 = 0{,}9 \cdot 0 + 0{,}1 \cdot 10 = 1$.
2. $v_2 = 0{,}9 \cdot 1 + 0{,}1 \cdot 20 = 2{,}9$.
3. Hệ số hiệu chỉnh: $1 - 0{,}9^2 = 0{,}19$.
4. $v_2 / 0{,}19 \approx 15{,}26$ (tính tay).

Loại phương án sai: 2,90 là giá trị chưa hiệu chỉnh. 15,00 là trung bình cộng thường, bỏ qua việc giá trị mới có trọng số lớn hơn. 14,50 là do chia cho 0,2, tức nhầm $1-\beta^2$ thành $2(1-\beta)$.

### Giải mẫu câu 12: bước đầu tiên của Adam

Cho gradient $g = 50$ ở $t = 1$, $\alpha = 0{,}001$.

1. $v_1 = 0{,}1 \cdot 50 = 5$. Hiệu chỉnh: $5 / 0{,}1 = 50$.
2. $s_1 = 0{,}001 \cdot 2500 = 2{,}5$. Hiệu chỉnh: $2{,}5 / 0{,}001 = 2500$.
3. Độ dài bước: $0{,}001 \cdot 50 / \sqrt{2500} = 0{,}001$.

Ở bước đầu, độ dài bước xấp xỉ $\alpha$, gần như không phụ thuộc gradient lớn hay nhỏ. Phương án 0,05 là bước của gradient descent thường. Phương án 0,00316 xuất hiện khi quên hiệu chỉnh.

### Giải mẫu câu 13: giảm learning rate

Công thức là $\alpha = \alpha_0 / (1 + \text{decay rate} \cdot \text{epoch})$. Tại epoch 3: $0{,}2 / (1 + 3) = 0{,}05$. Giá trị 0,10 ứng với epoch 1, còn 0,067 ứng với epoch 2. Một kiểm tra nhanh: learning rate phải giảm khi epoch tăng, nên mọi đáp án lớn hơn 0,10 đều sai.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Iteration và epoch | Iteration là một lần cập nhật; epoch là một lượt qua hết dữ liệu |
| Mini-batch và SGD | SGD đúng nghĩa dùng 1 mẫu; mini-batch dùng một nhóm mẫu |
| Momentum và RMSprop | Momentum trung bình gradient, giữ dấu; RMSprop trung bình bình phương, chỉ giữ độ lớn |
| $\beta$, $\beta_1$, $\beta_2$ | $\beta_1$ cho moment thứ nhất, $\beta_2$ cho trung bình bình phương gradient |
| $\alpha$ và decay rate | $\alpha$ là cỡ bước; decay rate quyết định cỡ bước giảm nhanh đến đâu |
| Điểm yên ngựa và cực tiểu địa phương | Cả hai có gradient bằng 0; điểm yên ngựa vẫn còn hướng đi xuống |

> [!WARNING] Cảnh báo
> Chi phí dao động khi dùng mini-batch là bình thường. Chỉ nên nghi ngờ khi xu hướng chung không giảm hoặc tăng dần. Lúc đó hãy kiểm tra learning rate trước.

## 8. Câu hỏi ôn tập

### Câu 1

Một tập huấn luyện có 2.000.000 mẫu, kích thước mini-batch là 512. Một epoch có bao nhiêu mini-batch và lô cuối chứa bao nhiêu mẫu?

A. 3.906 mini-batch, lô cuối có 512 mẫu  
B. 3.907 mini-batch, lô cuối có 128 mẫu  
C. 3.907 mini-batch, lô cuối có 512 mẫu  
D. 3.906 mini-batch, lô cuối có 128 mẫu  

**Đáp án:** B. **Giải thích:** có 3.906 lô đầy, chứa 1.999.872 mẫu. Còn 128 mẫu tạo thành lô thứ 3.907. A và D bỏ mất lô lẻ, C gán sai số mẫu cho lô cuối.

### Câu 2

Giả sử bạn huấn luyện bằng mini-batch gradient descent. Chi phí lên xuống giữa các vòng lặp nhưng xu hướng chung giảm dần. Nhận định nào hợp lý nhất?

A. Backpropagation chắc chắn bị cài sai, vì chi phí phải giảm ở mọi vòng lặp  
B. Learning rate quá nhỏ, nên cần tăng lên cho đến khi đường chi phí hết dao động  
C. Đây là hiện tượng bình thường, vì mỗi vòng lặp tính trên một lô dữ liệu khác nhau  
D. Mô hình đã đến cực tiểu toàn cục, nên có thể dừng huấn luyện ngay  

**Đáp án:** C. **Giải thích:** mỗi lô có độ khó khác nhau nên chi phí dao động. A áp kỳ vọng của batch gradient descent vào mini-batch. B sai vì tăng learning rate thường làm dao động mạnh hơn. D không suy ra được từ việc chi phí dao động.

### Câu 3

Giả sử bạn có 1.500 mẫu huấn luyện, toàn bộ vừa trong bộ nhớ. Lựa chọn khởi đầu hợp lý nhất là gì?

A. Dùng batch gradient descent trên cả 1.500 mẫu  
B. Dùng SGD với từng mẫu để tận dụng tối đa vectorization  
C. Chia thành 1.500 mini-batch, mỗi lô một mẫu, để đường chi phí mượt hơn  
D. Bắt buộc dùng mini-batch 2.048 vì đây là lũy thừa của 2  

**Đáp án:** A. **Giải thích:** với tập nhỏ (dưới khoảng 2.000 mẫu), xử lý cả tập vẫn nhanh và ổn định. B sai vì SGD mất lợi thế vectorization. C chính là SGD và rất nhiễu. D sai vì lô không thể lớn hơn số mẫu đang có một cách có ý nghĩa, và lũy thừa của 2 chỉ là gợi ý.

### Câu 4

Phát biểu nào đúng khi so sánh mini-batch gradient descent với SGD dùng từng mẫu? (chọn nhiều)

A. Mini-batch tận dụng được vectorization tốt hơn  
B. SGD cho đường đi mượt hơn vì cập nhật thường xuyên hơn  
C. Mini-batch thường cho hướng cập nhật ít nhiễu hơn  
D. Trong một epoch, mini-batch cập nhật tham số nhiều lần hơn SGD  

**Đáp án:** A, C. **Giải thích:** tính gradient trên nhiều mẫu cùng lúc vừa khai thác được phần cứng vừa làm giảm nhiễu. B sai vì SGD nhiễu hơn. D sai vì SGD cập nhật một lần cho mỗi mẫu, nhiều hơn mini-batch.

### Câu 5

Cho trung bình trọng số mũ với $\beta = 0{,}9$, $v_0 = 0$, $\theta_1 = 10$, $\theta_2 = 20$. Giá trị $v_2$ sau hiệu chỉnh độ lệch xấp xỉ bao nhiêu?

A. 2,90  
B. 15,00  
C. 14,50  
D. 15,26  

**Đáp án:** D. **Giải thích:** $v_1 = 1$, $v_2 = 2{,}9$, và $2{,}9 / (1 - 0{,}81) \approx 15{,}26$. A chưa hiệu chỉnh. B là trung bình cộng thường. C chia nhầm cho 0,2.

### Câu 6

Khi làm mượt chuỗi nhiệt độ hằng ngày, đổi $\beta$ từ 0,9 sang 0,98 sẽ gây ra điều gì?

A. Đường trung bình mượt hơn nhưng phản ứng trễ hơn trước thay đổi  
B. Đường trung bình nhiễu hơn nhưng bám sát nhiệt độ mới nhanh hơn  
C. Số ngày được tính trung bình giảm từ khoảng 50 xuống còn khoảng 10  
D. Giá trị cũ mất ảnh hưởng nhanh hơn, còn giá trị hôm nay được coi trọng hơn  

**Đáp án:** A. **Giải thích:** $\beta$ lớn giữ nhiều lịch sử, ứng với khoảng $1/(1-\beta) = 50$ ngày. B và D mô tả việc giảm $\beta$. C đảo ngược hai con số.

### Câu 7

Đúng hay sai: Hiệu chỉnh độ lệch làm thay đổi giá trị trung bình càng mạnh khi số bước $t$ càng lớn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** khi $t$ lớn, $\beta^t$ tiến về 0 nên mẫu số $1-\beta^t$ tiến về 1. Hiệu chỉnh chỉ đáng kể ở giai đoạn đầu.

### Câu 8

Với momentum, gradient theo phương dọc liên tục đổi dấu, còn gradient theo phương ngang luôn cùng một dấu. Điều gì xảy ra với trung bình gradient?

A. Cả hai phương đều bị triệt tiêu dần về 0  
B. Phương dọc được cộng dồn mạnh, phương ngang bị triệt tiêu  
C. Phương dọc bị triệt tiêu bớt, phương ngang giữ được đà tiến  
D. Cả hai phương đều được nhân lên, nên dao động dọc tăng nhanh  

**Đáp án:** C. **Giải thích:** các giá trị trái dấu bù trừ nhau khi lấy trung bình, còn các giá trị cùng dấu thì tích lũy. A bỏ qua sự nhất quán của phương ngang. B đảo ngược hai phương. D sai vì dao động được làm dịu.

### Câu 9

Trong RMSprop, gradient theo $b$ thường rất lớn còn theo $W$ thường rất nhỏ. Cơ chế nào giúp giảm dao động theo $b$?

A. $s_{db}$ nhỏ, nên bước theo $b$ được chia cho một số nhỏ và dài ra  
B. $s_{db}$ lớn, nên bước theo $b$ được chia cho một số lớn và ngắn lại  
C. $s_{db}$ được cộng thẳng vào $b$, triệt tiêu phần gradient đổi dấu  
D. $s_{dW}$ lớn, nên bước theo $W$ bị hãm để cân bằng với bước theo $b$  

**Đáp án:** B. **Giải thích:** $s_{db}$ là trung bình của $db^2$ nên lớn khi gradient lớn. A trái với dữ kiện. C sai vì $s$ chỉ nằm ở mẫu số. D sai vì gradient theo $W$ nhỏ nên $s_{dW}$ nhỏ.

### Câu 10

Một bước RMSprop có $\beta = 0{,}9$, $s_{db} = 0$ lúc đầu, $db = 4$, $\alpha = 0{,}01$, bỏ qua $\varepsilon$ và không hiệu chỉnh độ lệch. Lượng bị trừ khỏi $b$ xấp xỉ bao nhiêu?

A. 0,0316  
B. 0,0400  
C. 0,0100  
D. 0,0250  

**Đáp án:** A. **Giải thích:** $s_{db} = 0{,}1 \cdot 16 = 1{,}6$, nên lượng trừ là $0{,}01 \cdot 4 / \sqrt{1{,}6} \approx 0{,}0316$. B là bước gradient descent thường. C là kết quả khi chia cho $\vert db \vert$. D là do quên lấy căn.

### Câu 11

Khi dùng Adam, siêu tham số nào thường cần dò nhiều giá trị nhất?

A. $\beta_1$, vì giá trị mặc định 0,9 hiếm khi chạy được  
B. $\beta_2$, vì phải đổi theo số mẫu trong mỗi mini-batch  
C. $\varepsilon$, vì nó quyết định tốc độ hội tụ của mô hình  
D. $\alpha$, vì cỡ bước phù hợp thay đổi theo từng bài toán  

**Đáp án:** D. **Giải thích:** thực hành phổ biến là giữ $\beta_1 = 0{,}9$, $\beta_2 = 0{,}999$, $\varepsilon = 10^{-8}$ và dò $\alpha$. A và B sai vì giá trị mặc định thường hoạt động tốt. C sai vì $\varepsilon$ chủ yếu để tránh chia cho 0.

### Câu 12

Ở bước đầu tiên của Adam ($t = 1$), cho $v$ và $s$ khởi tạo bằng 0, gradient bằng 50, $\alpha = 0{,}001$, $\beta_1 = 0{,}9$, $\beta_2 = 0{,}999$. Có hiệu chỉnh độ lệch, bỏ qua $\varepsilon$. Độ dài bước cập nhật là bao nhiêu?

A. 0,05  
B. 0,001  
C. 0,00316  
D. 0,005  

**Đáp án:** B. **Giải thích:** sau hiệu chỉnh, $\hat v = 50$ và $\hat s = 2500$, nên bước là $0{,}001 \cdot 50 / 50 = 0{,}001$. A là $\alpha$ nhân gradient. C là kết quả khi quên hiệu chỉnh. D là $\alpha$ nhân giá trị $v$ chưa hiệu chỉnh.

### Câu 13

Learning rate giảm theo công thức $\alpha = \alpha_0 / (1 + \text{decay rate} \cdot \text{epoch})$. Với $\alpha_0 = 0{,}2$ và decay rate bằng 1, tại epoch 3 learning rate bằng bao nhiêu?

A. 0,14  
B. 0,10  
C. 0,05  
D. 0,067  

**Đáp án:** C. **Giải thích:** $0{,}2 / (1 + 3) = 0{,}05$. B là giá trị ở epoch 1, D ở epoch 2. A không khớp công thức và còn lớn hơn giá trị ở epoch 1.

### Câu 14

Phát biểu nào đúng về bề mặt chi phí của mạng nơ-ron có rất nhiều tham số? (chọn nhiều)

A. Mọi điểm có gradient bằng 0 đều là cực tiểu địa phương  
B. Điểm gradient bằng 0 thường dễ là điểm yên ngựa hơn là cực tiểu địa phương  
C. Trên vùng bằng phẳng, gradient rất lớn nên tham số nhảy liên tục  
D. Momentum, RMSprop hoặc Adam có thể giúp đi qua vùng bằng phẳng nhanh hơn  

**Đáp án:** B, D. **Giải thích:** trong không gian nhiều chiều, rất khó để mọi hướng cùng cong lên. Các thuật toán thích nghi hoặc có quán tính giúp tăng tốc ở nơi gradient nhỏ. A sai vì còn điểm yên ngựa. C sai vì vùng bằng phẳng có gradient gần 0.

### Câu 15

Đúng hay sai: Với batch gradient descent, một epoch chỉ gồm đúng một lần cập nhật tham số.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** batch gradient descent phải duyệt hết tập huấn luyện rồi mới cập nhật, nên mỗi epoch ứng với một iteration.

### Câu 16

Tự luận ngắn: Giả sử mô hình dùng mini-batch với learning rate cố định đã đến gần cực tiểu nhưng cứ quanh quẩn, không ổn định lại. Vì sao giảm dần learning rate có thể giúp?

**Đáp án:** Gradient của mỗi mini-batch có nhiễu, nên bước lớn làm tham số tiếp tục dao động trong một vùng rộng quanh cực tiểu. Giảm learning rate làm bước nhỏ lại, nhờ đó tham số dao động trong vùng hẹp hơn, trong khi giai đoạn đầu vẫn đi nhanh.

> [!TIP] Mẹo
> Với câu nào làm sai, hãy tự viết lại công thức liên quan ra giấy rồi thay số. Cách này nhớ lâu hơn đọc lại đáp án.

## 9. Tóm tắt kiến thức

- Mini-batch cho nhiều lần cập nhật trong một epoch và vẫn tận dụng vectorization; tập lớn thường dùng lô 64 đến 512, có thể thử thêm 1.024.
- Trung bình trọng số mũ xấp xỉ $1/(1-\beta)$ giá trị gần nhất; hiệu chỉnh độ lệch chủ yếu quan trọng ở đầu.
- Momentum làm mượt gradient, giảm dao động và giữ đà theo hướng nhất quán.
- RMSprop chia bước cho căn của trung bình bình phương gradient.
- Adam kết hợp hai ý trên; thường giữ các giá trị mặc định và dò $\alpha$.
- Giảm learning rate giúp ổn định ở giai đoạn cuối; có thể làm theo công thức, theo bậc hoặc chỉnh tay.
- Ở không gian nhiều chiều, điểm yên ngựa và vùng bằng phẳng đáng lo hơn cực tiểu địa phương xấu.

## 10. Bài học tiếp theo

Bạn đã có công cụ để huấn luyện nhanh hơn. Câu hỏi tiếp theo là chọn $\alpha$, kích thước mini-batch và các siêu tham số khác thế nào cho hiệu quả: [Tinh chỉnh siêu tham số](../03-sieu-tham-so-batchnorm-framework/01-tinh-chinh-sieu-tham-so.md).
