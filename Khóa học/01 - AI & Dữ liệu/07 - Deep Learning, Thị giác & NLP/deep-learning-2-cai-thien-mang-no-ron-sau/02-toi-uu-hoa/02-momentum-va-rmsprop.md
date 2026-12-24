---
id: "dl2--06"
title: "Momentum và RMSprop"
description: "Sau bài này, bạn giải thích và tự cài đặt được Momentum và RMSprop để giảm dao động, giúp gradient descent hội tụ nhanh hơn."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "optimization", "momentum", "rmsprop"]
objectives:
  - "Giải thích vì sao gradient descent tiêu chuẩn dao động và hội tụ chậm trên hàm mất mát hình ellipse kéo dài"
  - "Vận dụng công thức Momentum và RMSprop để tính tay vài bước cập nhật tham số"
  - "So sánh SGD, Momentum, Adagrad, RMSprop và Adam theo cách điều chỉnh bước cập nhật"
  - "Cài đặt Momentum và RMSprop bằng NumPy với khởi tạo và siêu tham số phù hợp"
prerequisites:
  - "Bài trước: Mini-batch gradient descent và trung bình trọng số mũ"
assessment: true
---

# Momentum và RMSprop

> [!SUMMARY] Tóm tắt nhanh
> Gradient descent thường đi zigzag khi độ dốc giữa các hướng chênh lệch lớn. Momentum làm mượt gradient, còn RMSprop chia bước đi theo độ lớn gradient của từng hướng, nhờ đó việc huấn luyện nhanh và ổn định hơn.

## 1. Tổng quan

Mini-batch gradient descent cho phép cập nhật tham số thường xuyên, nhưng đường đi tới cực tiểu lại nhiều nhiễu và dao động. Trung bình trọng số mũ là công cụ làm mượt một chuỗi số thay đổi liên tục. Bài này đem công cụ đó áp dụng vào gradient và tạo ra hai thuật toán: Momentum và RMSprop. Đây cũng là hai mảnh ghép tạo nên Adam, thuật toán được học ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao gradient descent tiêu chuẩn dao động và hội tụ chậm trên hàm mất mát hình ellipse kéo dài.
- [ ] Tính tay được vài bước cập nhật của Momentum và RMSprop.
- [ ] So sánh được SGD, Momentum, Adagrad, RMSprop và Adam.
- [ ] Cài đặt được Momentum và RMSprop bằng NumPy.

## 3. Kiến thức cần chuẩn bị

Bạn nên học trước bài [Mini-batch gradient descent và trung bình trọng số mũ](./01-mini-batch-gradient-descent-va-trung-binh-trong-so.md). Hai điều cần nhớ:

- **Gradient descent** cập nhật $W = W - \alpha \, dW$, trong đó $\alpha$ là **learning rate** (tốc độ học) và $dW$ là gradient của hàm mất mát theo $W$.
- **Exponentially weighted average** (trung bình trọng số mũ): $v_t = \beta v_{t-1} + (1-\beta)\theta_t$. Giá trị này xấp xỉ trung bình của khoảng $\frac{1}{1-\beta}$ giá trị gần nhất.

## 4. Thử đoán trước

1. Nếu gradient theo một hướng cứ đổi dấu liên tục (+10, -10, +10, -10), trung bình của nó sẽ lớn hay gần bằng 0?
2. Một hướng dốc đứng và một hướng dốc thoải dùng chung một learning rate. Hướng nào dễ bị bước quá đà?
3. Muốn tự động bước ngắn lại ở hướng có gradient lớn, bạn sẽ chia gradient cho đại lượng nào?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao gradient descent tiêu chuẩn đi chậm

Hãy hình dung các đường đồng mức của hàm mất mát là những hình ellipse dẹt. Trục ngang là tham số $W$, trục dọc là tham số $b$, cực tiểu nằm ở giữa.

- Theo phương dọc ($b$), độ dốc lớn. Thuật toán nhảy qua nhảy lại giữa hai thành của thung lũng.
- Theo phương ngang ($W$), độ dốc nhỏ. Thuật toán chỉ nhích từng chút về phía cực tiểu.

Chỉnh learning rate không giải quyết trọn vẹn được:

- $\alpha$ quá nhỏ thì hội tụ rất chậm.
- $\alpha$ quá lớn thì bước đi vượt quá cực tiểu theo phương dọc và có thể phân kỳ.

Điều ta cần là kìm dao động theo phương dọc mà vẫn giữ, hoặc tăng, tốc độ theo phương ngang.

### 5.2. Momentum

**Momentum** (quán tính) là cải tiến của gradient descent. Thay vì chỉ dùng gradient tại thời điểm hiện tại, nó tích lũy các gradient trước đó bằng trung bình trọng số mũ, rồi cập nhật tham số theo giá trị trung bình này.

Tại mỗi bước lặp $t$, trước hết tính $dW$, $db$ trên mini-batch hiện tại như bình thường. Sau đó tính:

$$v_{dW} = \beta \, v_{dW} + (1-\beta) \, dW, \qquad v_{db} = \beta \, v_{db} + (1-\beta) \, db$$

Cuối cùng cập nhật bằng $v$ thay cho gradient thô:

$$W = W - \alpha \, v_{dW}, \qquad b = b - \alpha \, v_{db}$$

Khởi tạo $v_{dW} = 0$, $v_{db} = 0$, với kích thước đúng bằng $dW$, $db$. Với mạng nhiều lớp, mỗi $W^{[l]}$ và $b^{[l]}$ có một biến $v$ riêng.

### 5.3. RMSprop

**RMSprop** (viết tắt của Root Mean Square propagation) được Geoffrey Hinton đề xuất trong một khóa học trực tuyến về mạng nơ-ron. Ý tưởng là theo dõi trung bình động của **bình phương** gradient, rồi dùng nó để điều chỉnh bước đi của từng tham số:

$$S_{dW} = \beta \, S_{dW} + (1-\beta) \, dW^2, \qquad S_{db} = \beta \, S_{db} + (1-\beta) \, db^2$$

$$W = W - \alpha \, \frac{dW}{\sqrt{S_{dW}} + \varepsilon}, \qquad b = b - \alpha \, \frac{db}{\sqrt{S_{db}} + \varepsilon}$$

Trong đó:

- $\beta$ là hệ số trung bình động, thường khoảng 0,9.
- $dW^2$, $db^2$ là bình phương **từng phần tử**, không phải phép nhân ma trận.
- $\varepsilon$ là số rất nhỏ, thường là $10^{-8}$, để tránh chia cho 0.
- $S_{dW}$, $S_{db}$ cũng khởi tạo bằng 0 và cùng kích thước với gradient.

Hướng $b$ dốc nên $S_{db}$ lớn, mẫu số lớn, bước đi bị thu nhỏ. Hướng $W$ thoải nên $S_{dW}$ nhỏ, bước đi được giữ nguyên hoặc phóng to tương đối.

### 5.4. Luồng tính toán của hai thuật toán

```mermaid
flowchart TD
    A["Lấy một mini-batch"] --> B["Tính gradient dW và db"]
    B --> C["Momentum: trung bình động của gradient"]
    B --> D["RMSprop: trung bình động của bình phương gradient"]
    C --> E["Cập nhật tham số theo v"]
    D --> F["Cập nhật bằng gradient chia cho căn của S"]
```

### 5.5. So sánh các thuật toán

| Thuật toán | Cách điều chỉnh bước cập nhật | Ưu điểm | Nhược điểm |
|---|---|---|---|
| SGD (Stochastic Gradient Descent) | Learning rate cố định | Đơn giản, dễ áp dụng | Phải chỉnh learning rate thủ công |
| Momentum | Thêm quán tính vào gradient | Giảm dao động, tăng tốc | Vẫn cần tinh chỉnh learning rate |
| Adagrad | Giảm learning rate theo từng tham số, dựa trên tổng bình phương gradient | Tốt cho dữ liệu hiếm gặp | Learning rate giảm quá nhanh |
| RMSprop | Trung bình động của bình phương gradient | Giảm dao động, tăng tốc hội tụ | Cần chọn $\beta$ và learning rate |
| Adam (Adaptive Moment Estimation) | Kết hợp Momentum và RMSprop | Hiệu quả cao, thích ứng theo từng tham số | Tính toán và lưu trữ nhiều hơn |

## 6. Giải thích chi tiết

### Vì sao Momentum giảm được dao động

Theo phương dọc, gradient lúc dương lúc âm. Khi lấy trung bình theo thời gian, các giá trị trái dấu triệt tiêu nhau, nên $v_{db}$ gần 0. Theo phương ngang, gradient luôn chỉ cùng một phía, nên chúng cộng dồn và $v_{dW}$ giữ được độ lớn. Kết quả là đường đi bớt zigzag và tiến thẳng hơn về cực tiểu.

Bạn có thể hình dung một quả bóng lăn xuống lòng chảo. Gradient đóng vai gia tốc, $v$ đóng vai vận tốc, còn $\beta$ (nhỏ hơn 1) giống ma sát, không cho vận tốc tăng mãi. Bóng không đổi hướng ngay chỉ vì một cú đẩy lẻ.

### Chọn β và hai cách viết công thức

Giá trị phổ biến là $\beta = 0{,}9$, tương đương lấy trung bình khoảng 10 gradient gần nhất. Nó cân bằng giữa tốc độ và độ ổn định. $\beta$ lớn hơn thì mượt hơn nhưng phản ứng chậm hơn với thay đổi. $\beta = 0$ đưa Momentum về đúng gradient descent thường.

Bạn sẽ gặp hai phiên bản:

| Phiên bản | Công thức | Ảnh hưởng đến learning rate |
|---|---|---|
| Có hệ số $(1-\beta)$, khuyến nghị dùng | $v = \beta v + (1-\beta) \, dW$ | Đổi $\beta$ thường không phải chỉnh lại $\alpha$ |
| Bỏ hệ số $(1-\beta)$ | $v = \beta v + dW$ | $v$ bị phóng đại khoảng $\frac{1}{1-\beta}$ lần, phải chỉnh lại $\alpha$ |

> [!WARNING] Kiểm tra công thức thư viện
> Một số thư viện dùng dạng không có $(1-\beta)$, chẳng hạn SGD có momentum của PyTorch ở cấu hình mặc định. Đừng chép nguyên learning rate từ đoạn mã dùng dạng này sang dạng kia. Với $\beta = 0{,}9$, hai giá trị $\alpha$ tương đương chênh nhau 10 lần.

### Có cần bias correction không

**Bias correction** (hiệu chỉnh độ chệch) là phép chia $v_t$ cho $1-\beta^t$ để bù việc khởi tạo bằng 0. Với Momentum, người ta thường bỏ qua bước này, vì giai đoạn đầu rất ngắn so với toàn bộ quá trình huấn luyện.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nói sau khoảng 10 bước lặp, trung bình gradient đã đủ chính xác. Thực ra với $\beta = 0{,}9$, tại bước 10 tổng trọng số mới là $1 - 0{,}9^{10} \approx 0{,}65$, còn tại bước 30 là khoảng 0,96 (tính tay). Bỏ bias correction vẫn ổn trong thực hành, nhưng không phải vì sai lệch đã hết ngay sau 10 bước.

### RMSprop làm được gì và không làm được gì

RMSprop giúp đường đi ổn định hơn, ít dao động hơn. Nhờ vậy bạn có thể dùng learning rate lớn hơn mà ít lo phân kỳ. Nó hữu ích khi bề mặt mất mát phi tuyến, không đối xứng, độ dốc rất khác nhau giữa các hướng. Nó được dùng rộng rãi trong học sâu, đặc biệt với **Recurrent Neural Networks** (RNN, mạng nơ-ron hồi quy). So với Adagrad, RMSprop dùng trung bình động thay cho tổng tích lũy, nên $S$ không tăng mãi và bước đi không tắt dần quá sớm.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi RMSprop giúp giảm vanishing gradient và exploding gradient. Nói chính xác hơn, RMSprop chỉ chuẩn hóa độ lớn **bước cập nhật**, nên làm nhẹ ảnh hưởng của gradient quá lớn hoặc quá nhỏ. Nó không sửa việc gradient suy giảm hay bùng nổ khi lan truyền ngược qua nhiều lớp. Vấn đề đó cần khởi tạo trọng số hợp lý, kiến trúc phù hợp hoặc gradient clipping.

### Kết hợp hai ý tưởng

Momentum giữ quán tính để hướng đi mượt. RMSprop điều chỉnh độ dài bước theo từng tham số. **Adam** ghép cả hai và thêm bias correction. Đây là một trong những thuật toán tối ưu được dùng nhiều nhất, nhưng vẫn cần chọn learning rate và không phải lúc nào cũng cho kết quả tốt nhất.

> [!TIP] Trục b chỉ minh họa
> Cách gọi "$b$ dốc, $W$ thoải" chỉ để dễ hình dung. Trong mạng thật, hướng dốc có thể là bất kỳ phần tử nào của $W^{[l]}$ hay $b^{[l]}$. RMSprop tính riêng cho từng phần tử nên bạn không cần biết trước hướng nào dốc.

## 7. Ví dụ minh họa

Ví dụ minh họa: trong 4 bước liên tiếp, gradient theo $W$ luôn là $dW = 1$, còn gradient theo $b$ lần lượt là $10, -10, 10, -10$. Lấy $\beta = 0{,}9$, khởi tạo bằng 0. Để tập trung vào cách xử lý gradient, ta coi chuỗi gradient này cho sẵn. Mọi số dưới đây là tính tay.

**Bước 1: Momentum.** Áp dụng $v = 0{,}9v + 0{,}1g$ cho từng hướng.

| Bước | $dW$ | $v_{dW}$ | $db$ | $v_{db}$ |
|---|---|---|---|---|
| 1 | 1 | 0,1 | 10 | 1 |
| 2 | 1 | 0,19 | -10 | -0,1 |
| 3 | 1 | 0,271 | 10 | 0,91 |
| 4 | 1 | 0,3439 | -10 | -0,181 |

**Bước 2: đọc kết quả.** Với gradient thô, bước theo $b$ lớn gấp 10 lần bước theo $W$. Ở bước 4 của Momentum, độ lớn $v_{db}$ chỉ còn khoảng một nửa $v_{dW}$. Lý do là các giá trị trái dấu theo $b$ triệt tiêu nhau, còn các giá trị cùng dấu theo $W$ cộng dồn.

**Bước 3: RMSprop trên cùng dữ liệu.**

- Bước 1: $S_{dW} = 0{,}1$ và $S_{db} = 10$. Hai đại lượng cập nhật là $1/\sqrt{0{,}1} \approx 3{,}16$ và $10/\sqrt{10} \approx 3{,}16$.
- Bước 2: $S_{dW} = 0{,}19$ và $S_{db} = 19$. Hai độ lớn là $1/\sqrt{0{,}19} \approx 2{,}29$ và $10/\sqrt{19} \approx 2{,}29$.

**Bước 4: kết luận.** RMSprop đưa hai hướng về cùng độ dài bước dù gradient chênh 10 lần. Tuy vậy bước theo $b$ vẫn đổi dấu. Momentum giảm dao động bằng cách **triệt tiêu dấu**, còn RMSprop bằng cách **chuẩn hóa độ lớn**. Hai cơ chế bổ sung cho nhau.

## 8. Thực hành

**Đề bài.** Một tham số có giá trị ban đầu $b = 1$. Gradient ở ba bước lần lượt được cho là $2, -2, 2$. Lấy $\alpha = 0{,}1$, $\beta = 0{,}9$, bỏ qua $\varepsilon$ khi tính tay. Hãy tính $b$ sau mỗi bước với gradient descent, Momentum và RMSprop.

- [ ] Khởi tạo $v$ và $S$ bằng 0.
- [ ] Tính $v$ hoặc $S$ trước, rồi mới cập nhật $b$.
- [ ] Bình phương gradient trong RMSprop.
- [ ] So sánh độ dài bước giữa ba cách và nêu nhận xét.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

| Bước | Gradient descent | $v$ | $b$ với Momentum | $S$ | $b$ với RMSprop |
|---|---|---|---|---|---|
| 1 | 0,8 | 0,2 | 0,98 | 0,4 | 0,684 |
| 2 | 1,0 | -0,02 | 0,982 | 0,76 | 0,913 |
| 3 | 0,8 | 0,182 | 0,9638 | 1,084 | 0,721 |

Nhận xét: gradient descent nhảy qua lại với biên độ 0,2. Momentum dao động nhỏ hơn hẳn. RMSprop ở đây bước còn dài hơn gradient descent, vì gradient được chia cho $\sqrt{S}$ khi $S$ còn nhỏ. Do đó cùng một giá trị $\alpha$ không có nghĩa như nhau giữa các thuật toán.

Đoạn mã sau cài đặt cả hai thuật toán trên hàm $J = \frac{1}{2}(W^2 + 25b^2)$, có độ dốc theo $b$ lớn hơn theo $W$:

```python
import numpy as np

def grad(p):
    return np.array([1.0, 25.0]) * p  # p = [W, b]

def momentum(p, alpha=0.05, beta=0.9, steps=100):
    v = np.zeros_like(p)
    for _ in range(steps):
        g = grad(p)
        v = beta * v + (1 - beta) * g
        p = p - alpha * v
    return p

def rmsprop(p, alpha=0.05, beta=0.9, eps=1e-8, steps=100):
    s = np.zeros_like(p)
    for _ in range(steps):
        g = grad(p)
        s = beta * s + (1 - beta) * g ** 2
        p = p - alpha * g / (np.sqrt(s) + eps)
    return p

p0 = np.array([5.0, 1.0])
print("Momentum:", momentum(p0))
print("RMSprop:", rmsprop(p0))
```

Hãy tự chạy, rồi thử đổi $\alpha$ và $\beta$ để quan sát khác biệt.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $v$ với $S$** — $v$ là trung bình của gradient, giữ nguyên dấu. $S$ là trung bình của bình phương gradient, không âm và chỉ phản ánh độ lớn.
- **Nhầm bình phương từng phần tử với tích ma trận** — trong NumPy phải viết `dW ** 2`, không dùng `np.dot(dW, dW)`.
- **Nhầm biến tích lũy với biến tạm** — $v$ và $S$ phải được khởi tạo một lần trước vòng lặp huấn luyện. Đặt lại về 0 ở mỗi mini-batch là mất hết quán tính và lịch sử.
- **Nhầm hai phiên bản Momentum** — trước khi dùng lại learning rate, kiểm tra công thức có hệ số $(1-\beta)$ hay không.

## 10. Giải thích bằng lời của bạn

Hãy viết câu trả lời vào ghi chú cá nhân, không nhìn lại bài:

1. Vì sao đường đi trên thung lũng ellipse dẹt lại zigzag?
2. Momentum dùng thông tin từ quá khứ như thế nào để bớt dao động và đi nhanh hơn?
3. Vì sao chia cho $\sqrt{S}$ lại làm bước đi ở hướng dốc ngắn lại?
4. Nếu phải giải thích cho bạn học sự khác nhau giữa Momentum và RMSprop bằng một ví dụ đời thường, bạn chọn ví dụ nào?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao Momentum làm giảm dao động theo hướng mà gradient liên tục đổi dấu?

A. Vì nó tự giảm learning rate của hướng đó về 0 sau một số bước lặp  
B. Vì các gradient trái dấu triệt tiêu bớt nhau khi được lấy trung bình  
C. Vì nó chia gradient của hướng đó cho căn của trung bình bình phương  
D. Vì nó bỏ qua mọi gradient có dấu ngược với gradient ở bước đầu tiên  

**Đáp án:** B. **Giải thích:** Momentum lấy trung bình trọng số mũ của gradient, nên giá trị dương và âm bù trừ nhau. A sai vì learning rate không đổi. C mô tả cơ chế của RMSprop. D sai vì không gradient nào bị loại bỏ.

### Câu 2

Dùng Momentum với $v_{dW} = \beta v_{dW} + (1-\beta) dW$ và $W = W - \alpha v_{dW}$. Cho $\beta = 0{,}9$, $\alpha = 0{,}1$, $W = 5$, $v_{dW}$ trước đó bằng 2 và $dW = -3$. Giá trị $W$ mới là bao nhiêu?

A. 5,30  
B. 4,80  
C. 4,85  
D. 5,15  

**Đáp án:** C. **Giải thích:** $v_{dW} = 0{,}9 \times 2 + 0{,}1 \times (-3) = 1{,}5$, nên $W = 5 - 0{,}1 \times 1{,}5 = 4{,}85$. A là kết quả khi dùng gradient thô, B là khi giữ nguyên $v$ cũ, D là khi sai dấu ở phép cập nhật.

### Câu 3

Trong RMSprop, một tham số có gradient liên tục lớn hơn nhiều so với các tham số khác. Điều gì xảy ra với tham số đó?

A. Giá trị $S$ của nó nhỏ, nên bước cập nhật được phóng to thêm  
B. Giá trị $S$ của nó lớn, nên bước cập nhật được nhân lên tương ứng  
C. Giá trị $S$ dùng chung cho mọi tham số, nên bước của nó không đổi  
D. Giá trị $S$ của nó lớn, nên gradient bị chia cho một số lớn hơn  

**Đáp án:** D. **Giải thích:** $S$ là trung bình động của bình phương gradient, gradient lớn làm $S$ lớn, và gradient được chia cho $\sqrt{S}$. A sai về độ lớn của $S$. B sai vì $S$ nằm ở mẫu số. C sai vì mỗi phần tử có $S$ riêng.

### Câu 4

Những nhận định nào về Momentum là đúng? (chọn nhiều)

A. Biến $v_{dW}$ được khởi tạo bằng 0 và có cùng kích thước với $dW$  
B. Với $\beta = 0{,}9$, mỗi bước chỉ dùng đúng 10 gradient cuối và xóa các gradient cũ hơn  
C. Nếu bỏ hệ số $(1-\beta)$ khỏi công thức, thường phải chỉnh lại learning rate  
D. Momentum bắt buộc phải có bias correction thì mới huấn luyện được mạng nơ-ron  

**Đáp án:** A, C. **Giải thích:** $v$ cần cùng kích thước với gradient, và bỏ $(1-\beta)$ làm $v$ bị phóng đại. B sai vì gradient cũ không bị xóa, trọng số của chúng chỉ giảm dần theo hàm mũ. D sai vì thực hành thường bỏ bias correction cho Momentum.

### Câu 5

Đúng hay sai: Dùng RMSprop thì loại bỏ được hoàn toàn hiện tượng vanishing gradient và exploding gradient trong mạng rất sâu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** RMSprop chỉ điều chỉnh độ lớn bước cập nhật từ gradient đã tính. Nó không thay đổi cách gradient suy giảm hay khuếch đại khi lan truyền ngược qua các lớp.

### Câu 6

Giả sử Lan huấn luyện mạng nơ-ron bằng Adagrad và thấy về sau bước cập nhật trở nên quá nhỏ, mô hình gần như ngừng học. Thay đổi nào nhắm đúng vào nguyên nhân này?

A. Chuyển sang RMSprop để dùng trung bình động của bình phương gradient  
B. Giữ Adagrad nhưng khởi tạo lại toàn bộ trọng số bằng 0 sau mỗi epoch  
C. Giữ Adagrad nhưng tăng $\varepsilon$ lên thật lớn để mẫu số lớn hơn  
D. Chuyển sang gradient descent và giảm learning rate xuống gần bằng 0  

**Đáp án:** A. **Giải thích:** Adagrad tích lũy tổng bình phương gradient nên mẫu số chỉ tăng. RMSprop cho ảnh hưởng của gradient cũ giảm dần. B phá hỏng những gì đã học. C và D đều làm bước đi nhỏ hơn nữa.

### Câu 7

Nêu sự khác nhau chính giữa đại lượng mà Momentum và RMSprop tích lũy, và tác dụng của từng đại lượng.

**Đáp án:** Momentum tích lũy trung bình trọng số mũ của gradient và đi theo giá trị đó, nên dao động trái dấu bị triệt tiêu còn hướng nhất quán được duy trì. RMSprop tích lũy trung bình của bình phương gradient rồi chia gradient cho căn của nó, nhờ đó bước đi được chuẩn hóa theo độ lớn gradient của từng tham số.

### Câu 8

Trong công thức RMSprop $W = W - \alpha \, dW / (\sqrt{S_{dW}} + \varepsilon)$, số hạng $\varepsilon$ có vai trò gì?

A. Quyết định số gradient gần nhất được đưa vào trung bình động  
B. Bù độ chệch của $S_{dW}$ do được khởi tạo bằng 0 ở bước đầu  
C. Tránh chia cho 0 hoặc cho một số quá gần 0 khi cập nhật  
D. Đóng vai trò ma sát, giảm dần vận tốc tích lũy qua các bước  

**Đáp án:** C. **Giải thích:** $\varepsilon$ thường là $10^{-8}$, giữ cho phép chia ổn định về mặt số học. A và D nói về $\beta$. B nói về bias correction.

## 12. Tóm tắt kiến thức

- Gradient descent tiêu chuẩn dao động ở hướng dốc và đi chậm ở hướng thoải. Chỉ chỉnh $\alpha$ là chưa đủ.
- Momentum cập nhật theo trung bình trọng số mũ của gradient, thường với $\beta = 0{,}9$, khởi tạo $v = 0$ và thường không cần bias correction.
- Dạng Momentum bỏ $(1-\beta)$ làm thang đo của $v$ thay đổi, nên phải chỉnh lại $\alpha$.
- RMSprop chia gradient cho $\sqrt{S} + \varepsilon$, với $S$ là trung bình động của bình phương gradient.
- Momentum làm mượt hướng đi, RMSprop cân chỉnh độ dài bước theo từng tham số. Adam kết hợp cả hai.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu, phần Gradient Descent với Momentum và RMSprop.
- Nên đọc thêm: khóa học Neural Networks for Machine Learning của Geoffrey Hinton (phần về RMSprop); sách Deep Learning của Goodfellow, Bengio và Courville (chương về tối ưu); các khái niệm Adagrad, Nesterov momentum, gradient clipping.

## 14. Bài học tiếp theo

Học tiếp bài [Adam, giảm learning rate và tối ưu địa phương](./03-adam-giam-learning-rate-va-toi-uu-dia-phuong.md) để thấy Momentum và RMSprop được ghép lại thành Adam như thế nào, và cách điều chỉnh learning rate theo thời gian.
