---
id: "dl1--10"
title: "Hàm chi phí hồi quy logistic và lời khuyên từ Pieter Abbeel"
description: "Sau bài này bạn tự suy ra được hàm chi phí của hồi quy logistic từ xác suất, tính nó bằng NumPy và nêu được các thách thức của học tăng cường sâu."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "hoi-quy-logistic", "ham-chi-phi", "maximum-likelihood", "hoc-tang-cuong"]
objectives:
  - "Suy ra hàm mất mát của hồi quy logistic từ công thức xác suất của nhãn"
  - "Giải thích vì sao tối thiểu hóa hàm chi phí tương đương với ước lượng hợp lý cực đại"
  - "Vận dụng công thức để tính hàm chi phí bằng tay và bằng NumPy vector hóa"
  - "Liệt kê các thách thức và hướng triển khai của học tăng cường sâu qua trao đổi với Pieter Abbeel"
prerequisites:
  - "Bài trước: Broadcasting và cách dùng NumPy an toàn"
assessment: true
---

# Hàm chi phí hồi quy logistic và lời khuyên từ Pieter Abbeel

> [!SUMMARY] Tóm tắt nhanh
> Hàm chi phí của hồi quy logistic không phải công thức từ trên trời rơi xuống. Nó đến từ một yêu cầu đơn giản: chọn tham số sao cho các nhãn đã quan sát được có xác suất cao nhất.

## 1. Tổng quan

Bạn đã biết hồi quy logistic dùng hàm chi phí có hai số hạng logarit, và đã biết cách tính toán trên cả tập dữ liệu mà không cần vòng lặp. Câu hỏi còn lại là vì sao công thức ấy có hình dạng như vậy. Bài này suy ra nó từng bước từ xác suất, rồi viết thành vài dòng NumPy. Phần cuối tóm lại những ý chính trong cuộc trò chuyện với Pieter Abbeel về **deep reinforcement learning** (DRL, học tăng cường sâu).

## 2. Mục tiêu học tập

- [ ] Suy ra hàm mất mát của hồi quy logistic từ công thức xác suất của nhãn.
- [ ] Giải thích vì sao tối thiểu hóa hàm chi phí tương đương với ước lượng hợp lý cực đại.
- [ ] Vận dụng công thức để tính hàm chi phí bằng tay và bằng NumPy vector hóa.
- [ ] Liệt kê các thách thức và hướng triển khai của học tăng cường sâu.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Broadcasting và cách dùng NumPy an toàn](./02-broadcasting-va-cach-dung-numpy-an-toan.md).

Hai điều cần nhớ:

- **Hàm sigmoid** $\sigma(z) = \dfrac{1}{1 + e^{-z}}$ biến một số thực bất kỳ thành một số nằm giữa 0 và 1.
- **Logarit tự nhiên** biến tích thành tổng: $\log(ab) = \log a + \log b$. Ngoài ra $\log 1 = 0$, và $\log p$ âm khi $0 < p < 1$.

## 4. Thử đoán trước

1. Mô hình nói email này là thư rác với xác suất 0,9, nhưng thực tế nó là thư thường. Mô hình đã gán cho sự thật xác suất bao nhiêu?
2. Muốn chấm điểm mô hình trên 100 email cùng lúc, bạn sẽ cộng hay nhân các xác suất?
3. Vì sao một chiếc xe tự lái khó có thể học chỉ bằng cách thử và sai trên đường thật?

## 5. Kiến thức cốt lõi

### 5.1. Đầu ra của mô hình là một xác suất

Hồi quy logistic dự đoán bằng công thức:

$$\hat{y} = \sigma(w^T x + b), \qquad \sigma(z) = \frac{1}{1 + e^{-z}}$$

Ta hiểu $\hat{y}$ là **xác suất có điều kiện** để nhãn bằng 1 khi đã biết đầu vào: $\hat{y} = P(y = 1 \mid x)$.

Nhãn chỉ có hai giá trị, nên phần xác suất còn lại thuộc về nhãn 0:

- Nếu $y = 1$ thì $P(y \mid x) = \hat{y}$.
- Nếu $y = 0$ thì $P(y \mid x) = 1 - \hat{y}$.

### 5.2. Gộp hai trường hợp thành một công thức

Hai dòng trên có thể viết chung:

$$P(y \mid x) = \hat{y}^{\,y} \, (1 - \hat{y})^{(1 - y)}$$

Công thức đúng vì số mũ đóng vai trò công tắc. Một số khác 0 mũ 0 bằng 1, nên thừa số không cần đến sẽ tự biến mất.

| Nhãn thật | Thay vào công thức | Kết quả |
|---|---|---|
| $y = 1$ | $\hat{y}^{1} (1 - \hat{y})^{0}$ | $\hat{y}$ |
| $y = 0$ | $\hat{y}^{0} (1 - \hat{y})^{1}$ | $1 - \hat{y}$ |

### 5.3. Hàm mất mát cho một mẫu

Ta muốn xác suất của nhãn đúng càng lớn càng tốt. Lấy logarit để việc tối ưu đơn giản hơn:

$$\log P(y \mid x) = y \log \hat{y} + (1 - y) \log (1 - \hat{y})$$

Thuật toán gradient descent quen đi tìm giá trị nhỏ nhất, nên ta lấy số đối. Kết quả là **loss function** (hàm mất mát), còn gọi là **cross-entropy** nhị phân:

$$L(\hat{y}, y) = -\left[ y \log \hat{y} + (1 - y) \log (1 - \hat{y}) \right]$$

Cách hiểu gọn nhất: loss bằng âm logarit của xác suất mà mô hình gán cho đáp án đúng. Xác suất đó gần 1 thì loss gần 0. Xác suất đó gần 0 thì loss rất lớn.

| Nhãn thật | $\hat{y}$ | Xác suất gán cho đáp án đúng | Loss (tính tay) | Nhận xét |
|---|---|---|---|---|
| 1 | 0,9 | 0,9 | 0,105 | Đúng và tự tin |
| 1 | 0,1 | 0,1 | 2,303 | Sai và tự tin |
| 0 | 0,1 | 0,9 | 0,105 | Đúng và tự tin |
| 0 | 0,9 | 0,1 | 2,303 | Sai và tự tin |
| 1 | 0,5 | 0,5 | 0,693 | Lưỡng lự |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi rằng dự đoán đúng thì $\hat{y}$ lớn và loss nhỏ, dự đoán sai thì $\hat{y}$ nhỏ và loss lớn. Điều này chỉ đúng khi $y = 1$. Khi $y = 0$, dự đoán tốt là $\hat{y}$ nhỏ, còn $\hat{y}$ lớn mới bị loss lớn.

### 5.4. Hàm chi phí cho cả tập huấn luyện

Loss chỉ chấm một mẫu. Với $m$ mẫu, ta giả sử các mẫu độc lập và cùng phân phối. Khi đó xác suất đồng thời của toàn bộ nhãn là tích của từng xác suất:

$$P(y^{(1)}, \dots, y^{(m)} \mid x^{(1)}, \dots, x^{(m)}) = \prod_{i=1}^{m} P(y^{(i)} \mid x^{(i)})$$

Logarit của tích bằng tổng các logarit:

$$\log \prod_{i=1}^{m} P(y^{(i)} \mid x^{(i)}) = \sum_{i=1}^{m} \log P(y^{(i)} \mid x^{(i)}) = -\sum_{i=1}^{m} L(\hat{y}^{(i)}, y^{(i)})$$

Đổi dấu và chia cho $m$, ta được **cost function** (hàm chi phí):

$$J(w, b) = -\frac{1}{m} \sum_{i=1}^{m} \left[ y^{(i)} \log \hat{y}^{(i)} + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \right]$$

```mermaid
flowchart TD
    A["Xác suất nhãn của một mẫu"] --> B["Lấy logarit"]
    B --> C["Đổi dấu thành loss L"]
    C --> D["Cộng loss của m mẫu"]
    D --> E["Chia cho m thành chi phí J"]
    E --> F["Tìm w và b làm J nhỏ nhất"]
```

Cách chọn tham số làm dữ liệu đã quan sát có xác suất cao nhất gọi là **Maximum Likelihood Estimation** (MLE, ước lượng hợp lý cực đại). Logarit là hàm đơn điệu tăng, nên tối thiểu hóa $J$ tương đương với tối đa hóa xác suất mà mô hình gán cho các nhãn đúng.

### 5.5. Pieter Abbeel: học tăng cường sâu còn thiếu gì

Trong **reinforcement learning** (học tăng cường), hệ thống không được cho sẵn đáp án đúng. Nó tự hành động, nhận **phần thưởng**, rồi điều chỉnh cách hành động. DRL là học tăng cường dùng mạng nơ-ron sâu. Theo Pieter Abbeel, so với học có giám sát, DRL còn nhiều câu hỏi mở.

| Vấn đề | Câu hỏi cần trả lời |
|---|---|
| Thu thập dữ liệu | Làm sao để hệ thống khám phá môi trường hiệu quả? |
| **Credit assignment** (gán tín dụng) | Hành động nào trong quá khứ đã dẫn đến phần thưởng hiện tại? |
| An toàn | Làm sao thu thập dữ liệu an toàn ngoài đời thật? Xe tự lái không thể học chỉ bằng cách gây tai nạn. |
| Tầm xa | DRL chủ yếu làm tốt việc ngắn hạn, cần xử lý được tác vụ dài hơn. |
| Tiến bộ tiếp | Làm sao để hệ thống vẫn học thêm khi đã đạt hiệu suất cao? |

Những thành công được nêu ra:

- **Trò chơi Atari:** học đi từ điểm ảnh trên màn hình đến hành động cần thực hiện.
- **Robot đi bộ:** trong môi trường giả lập, phần thưởng chỉ khuyến khích tiến về phía trước và giảm chấn động khi tiếp đất. Hệ thống tự phát minh ra cách đi và chạy.
- **Robot lắp ráp:** học cách xếp các khối vào đúng vị trí.

Điểm đáng chú ý là cùng một thuật toán học tăng cường áp dụng được cho nhiều nhiệm vụ khác nhau mà không phải chỉnh nhiều.

### 5.6. Tự động hóa việc thiết kế thuật toán và đường ra thực tế

Thay vì con người thiết kế thuật toán học tăng cường bằng tay, có thể để một thuật toán khác học cách tối ưu nó. Ý tưởng này thường được gọi là **meta-learning** (học cách học). Nếu một thuật toán tự sửa đổi được và học nhanh hơn sau mỗi lần cập nhật, hệ thống sẽ ngày càng giỏi. Cái giá là cần nhiều tài nguyên tính toán hơn.

Về triển khai thực tế, hướng được gợi ý là làm **học có giám sát** trước, rồi mới dùng học tăng cường. Chẳng hạn một trợ lý chatbot bắt đầu bằng việc bắt chước con người, sau đó dùng học tăng cường để tối ưu câu trả lời. Học tăng cường thuần túy từ con số không có thể vừa lâu vừa không an toàn.

```mermaid
flowchart LR
    A["Dữ liệu từ con người"] --> B["Học có giám sát để bắt chước"]
    B --> C["Mô hình khởi đầu đủ dùng"]
    C --> D["Học tăng cường cải thiện dần"]
```

## 6. Giải thích chi tiết

### Vì sao lấy logarit

Có ba lý do. Thứ nhất, logarit không làm đổi vị trí của điểm cực đại, vì xác suất lớn hơn luôn cho logarit lớn hơn. Thứ hai, tích dài thành tổng, và đạo hàm của tổng dễ tính: tính riêng từng mẫu rồi cộng lại. Thứ ba, máy tính xử lý tổng ổn định hơn. Nhân hàng nghìn số nhỏ hơn 1 cho ra một số bé đến mức bị làm tròn thành 0.

### Chia cho m có làm đổi lời giải không

Không. Nhân hay chia $J$ với một hằng số dương không làm đổi cặp $(w, b)$ đạt giá trị nhỏ nhất. Phép chia cho $m$ giúp $J$ là loss trung bình. Nhờ vậy bạn so sánh được giữa các tập có kích thước khác nhau, và độ lớn của gradient không tăng theo số mẫu.

### Vì sao không dùng bình phương sai số

Bình phương sai số $(\hat{y} - y)^2$ nghe tự nhiên. Nhưng khi $\hat{y}$ đi qua sigmoid, hàm chi phí thu được không còn lồi theo $w$ và $b$. Gradient descent có thể bị kẹt ở vùng phẳng hoặc cực tiểu địa phương. Cross-entropy cho một hàm chi phí lồi với hồi quy logistic. Tính lồi này không còn được bảo đảm khi mạng có lớp ẩn.

> [!WARNING] Cẩn thận log của 0
> Khi $z$ có trị tuyệt đối lớn, sigmoid trên máy tính có thể làm tròn thành đúng 0 hoặc 1. Lúc đó `np.log` gặp số 0 và chi phí trở thành vô cực hoặc không xác định. Một cách tránh là tính trực tiếp từ $z$ bằng công thức $L = \log(1 + e^{z}) - yz$, với `np.logaddexp(0, z)` tính số hạng đầu.

### Viết hàm chi phí bằng NumPy

Với $X$ có hình $(n_x, m)$, $Y$ có hình $(1, m)$ và $w$ có hình $(n_x, 1)$, toàn bộ $m$ mẫu được tính một lượt:

```python
import numpy as np

def compute_cost(w, b, X, Y):
    m = X.shape[1]
    Z = np.dot(w.T, X) + b          # (1, m), b được broadcasting
    losses = np.logaddexp(0, Z) - Y * Z
    return float(np.sum(losses) / m)
```

Kiểm tra nhanh: khi $w$ và $b$ đều bằng 0 thì mọi $\hat{y}$ bằng 0,5, nên chi phí phải bằng $\log 2 \approx 0{,}693$ dù nhãn là gì.

> [!TIP] Mẹo gỡ lỗi
> Trước khi huấn luyện, hãy in chi phí với tham số bằng 0. Nếu kết quả khác xa 0,693, hãy kiểm tra lại dấu trừ, phép chia cho $m$ và hình dạng của $Y$.

### Giới hạn của cách nhìn xác suất

MLE chỉ tìm tham số khớp nhất với dữ liệu huấn luyện trong khuôn khổ mô hình đã chọn. Chi phí huấn luyện thấp không bảo đảm mô hình dự đoán tốt trên dữ liệu mới. Nếu nhãn bị gán sai, một mẫu mà mô hình tự tin ngược với nhãn có thể đóng góp loss rất lớn và kéo tham số lệch đi.

> [!NOTE] Phần thưởng khác nhãn
> Trong học có giám sát, mỗi đầu vào đi kèm đáp án đúng, nên loss chỉ ra ngay mô hình sai ở đâu. Trong học tăng cường, phần thưởng có thể đến muộn và không nói hành động nào tạo ra nó. Đó là lý do gán tín dụng là bài toán khó.

## 7. Ví dụ minh họa

Ví dụ minh họa: một bộ lọc thư rác được chấm trên 4 email. Nhãn 1 là thư rác.

| Email | Nhãn $y$ | Dự đoán $\hat{y}$ |
|---|---|---|
| 1 | 1 | 0,9 |
| 2 | 0 | 0,2 |
| 3 | 1 | 0,6 |
| 4 | 0 | 0,7 |

**Bước 1. Tìm xác suất gán cho đáp án đúng.** Với nhãn 1 lấy $\hat{y}$, với nhãn 0 lấy $1 - \hat{y}$. Ta được 0,9; 0,8; 0,6; 0,3. Làm bước này trước giúp tránh nhầm số hạng.

**Bước 2. Lấy âm logarit từng số.** Tính tay được loss lần lượt là 0,105; 0,223; 0,511; 1,204. Email 4 bị phạt nặng nhất vì mô hình nghiêng hẳn về phía sai.

**Bước 3. Lấy trung bình.** Tổng loss khoảng 2,043, nên $J \approx 2{,}043 / 4 \approx 0{,}511$.

**Bước 4. Đối chiếu với góc nhìn xác suất.** Tích bốn xác suất là $0{,}9 \times 0{,}8 \times 0{,}6 \times 0{,}3 = 0{,}1296$. Âm logarit của 0,1296 cũng xấp xỉ 2,043. Tổng loss và âm logarit của tích đúng là một.

**Bước 5. Rút ra hành động.** Muốn giảm $J$ nhanh, mô hình được lợi nhiều khi sửa email 4. Gradient descent tự làm việc này: mẫu có $\hat{y}$ càng xa nhãn thì sai số $\hat{y} - y$ trong công thức gradient càng lớn.

## 8. Thực hành

Cho 3 mẫu có nhãn $y = (1, 1, 0)$ và dự đoán $\hat{y} = (0{,}8;\ 0{,}4;\ 0{,}1)$. Dùng logarit tự nhiên.

- [ ] Viết xác suất mà mô hình gán cho đáp án đúng của từng mẫu.
- [ ] Tính loss từng mẫu và chi phí $J$.
- [ ] Đổi dự đoán của mẫu thứ hai thành 0,01 rồi tính lại $J$. Nhận xét.
- [ ] Viết đoạn NumPy tính $J$ trực tiếp từ hai mảng nhãn và dự đoán, không dùng vòng lặp.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Xác suất gán cho đáp án đúng là 0,8; 0,4 và 0,9.

Loss tính tay lần lượt khoảng 0,223; 0,916 và 0,105. Tổng khoảng 1,245, nên $J \approx 0{,}415$.

Khi mẫu thứ hai có $\hat{y} = 0{,}01$, loss của nó là khoảng 4,605 và $J \approx 1{,}645$. Chỉ một dự đoán sai mà rất tự tin đã làm chi phí trung bình tăng mạnh.

```python
import numpy as np

Y = np.array([[1, 1, 0]])
A = np.array([[0.8, 0.4, 0.1]])
m = Y.shape[1]
J = -np.sum(Y * np.log(A) + (1 - Y) * np.log(1 - A)) / m
print(J)
```

Cách viết này dùng được vì mọi giá trị trong `A` nằm hẳn giữa 0 và 1.

</details>

## 9. Những lỗi thường gặp

- **Nhầm loss với cost** — loss $L$ chấm một mẫu, cost $J$ là trung bình loss trên $m$ mẫu.
- **Nhầm "dự đoán đúng" với "$\hat{y}$ lớn"** — với nhãn 0, dự đoán tốt là $\hat{y}$ nhỏ. Hãy nhìn vào xác suất gán cho đáp án đúng.
- **Nhầm dấu của log-likelihood và chi phí** — log-likelihood cần làm lớn nhất và không dương. Chi phí $J$ là số đối đã chia $m$, cần làm nhỏ nhất và không âm.
- **Nhầm phép nhân từng phần tử với phép nhân ma trận** — trong công thức chi phí, `Y * np.log(A)` nhân từng cặp phần tử. Dùng `np.dot(Y, np.log(A))` với hai mảng cùng hình $(1, m)$ sẽ báo lỗi kích thước khi $m > 1$.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao công thức $\hat{y}^{\,y} (1 - \hat{y})^{(1 - y)}$ thay được cho hai trường hợp riêng?
2. Từ xác suất của cả tập huấn luyện, bạn đi đến hàm chi phí $J$ qua những bước nào?
3. Vì sao một dự đoán sai nhưng tự tin bị phạt nặng hơn nhiều so với một dự đoán lưỡng lự?
4. Bạn sẽ giải thích thế nào với một người bạn vì sao nên cho chatbot học bắt chước trước khi học tăng cường?

## 11. Câu hỏi ôn tập

### Câu 1

Cho $P(y \mid x) = \hat{y}^{\,y} (1 - \hat{y})^{(1 - y)}$. Với $\hat{y} = 0{,}7$ và $y = 0$, giá trị của $P(y \mid x)$ là bao nhiêu?

A. 0,7  
B. 0,3  
C. 1,0  
D. 0,21  

**Đáp án:** B. **Giải thích:** Khi $y = 0$ công thức còn $1 - \hat{y} = 0{,}3$. A là xác suất của nhãn 1. C xảy ra nếu bỏ mất thừa số còn lại. D là tích $0{,}7 \times 0{,}3$, tức đã bỏ qua các số mũ.

### Câu 2

Có hai mẫu với nhãn 1 và 0, mô hình dự đoán $\hat{y} = 0{,}5$ cho cả hai. Biết $\log 2 \approx 0{,}693$. Hàm chi phí $J$ bằng khoảng bao nhiêu?

A. 1,386, vì cộng loss của hai mẫu  
B. 0,500, vì trung bình hai dự đoán  
C. 0,693, vì trung bình hai loss  
D. 0,000, vì hai sai số bù trừ nhau  

**Đáp án:** C. **Giải thích:** Mỗi mẫu có loss $\log 2 \approx 0{,}693$, trung bình vẫn là 0,693. A quên chia cho $m = 2$. B nhầm chi phí với giá trị dự đoán. D sai vì loss không âm nên không bù trừ nhau.

### Câu 3

Vì sao có thể thay việc tối đa hóa xác suất của các nhãn bằng việc tối đa hóa logarit của xác suất đó?

A. Vì logarit đồng biến nên điểm cực đại giữ nguyên  
B. Vì logarit của một xác suất luôn bằng chính xác suất đó  
C. Vì logarit biến mọi hàm số thành một hàm tuyến tính theo tham số  
D. Vì logarit làm cho mọi xác suất trở thành số dương lớn hơn 1  

**Đáp án:** A. **Giải thích:** Hàm đồng biến giữ nguyên thứ tự lớn bé nên tham số tối ưu không đổi. B sai, ví dụ $\log 1 = 0$. C sai vì logarit không tuyến tính hóa mọi hàm. D sai vì logarit của số trong khoảng từ 0 đến 1 không dương.

### Câu 4

Những nhận định nào đúng về hàm mất mát $L = -[y \log \hat{y} + (1 - y) \log (1 - \hat{y})]$ với $y$ bằng 0 hoặc 1? (chọn nhiều)

A. Khi $y = 1$ và $\hat{y}$ tiến đến 1 thì loss tiến đến 0  
B. Khi $y = 0$ và $\hat{y}$ tiến đến 1 thì loss tiến đến 0  
C. Khi $y = 0$ và $\hat{y}$ tiến đến 0 thì loss tiến đến 0  
D. Với $\hat{y}$ nằm giữa 0 và 1 thì loss luôn dương  

**Đáp án:** A, C, D. **Giải thích:** A và C là hai trường hợp dự đoán đúng và tự tin. D đúng vì logarit của số giữa 0 và 1 là số âm, thêm dấu trừ thành dương. B sai vì đây là dự đoán sai hoàn toàn, loss tăng không giới hạn.

### Câu 5

Đúng hay sai: Việc viết xác suất của toàn bộ nhãn trong tập huấn luyện thành tích xác suất từng mẫu dựa trên giả định rằng các mẫu độc lập với nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chỉ khi các mẫu độc lập (thường giả sử thêm là cùng phân phối) thì xác suất đồng thời mới tách được thành tích. Từ tích đó, lấy logarit mới được tổng các loss.

### Câu 6

Giả sử công ty An Phát muốn làm trợ lý trò chuyện cho khách hàng và đã lưu nhiều hội thoại tốt của nhân viên. Theo hướng triển khai mà Pieter Abbeel gợi ý, công ty nên bắt đầu thế nào?

A. Cho trợ lý tự thử câu trả lời ngẫu nhiên trên khách hàng thật ngay từ đầu  
B. Chỉ học bắt chước nhân viên và không bao giờ cải thiện thêm sau đó  
C. Dùng học tăng cường trước, rồi mới cho trợ lý xem hội thoại của nhân viên  
D. Học bắt chước hội thoại trước, rồi dùng học tăng cường để tối ưu  

**Đáp án:** D. **Giải thích:** Học có giám sát tạo điểm khởi đầu đủ tốt, sau đó học tăng cường cải thiện lâu dài. A và C bắt đầu bằng thử và sai, vừa lâu vừa rủi ro. B bỏ mất bước cải thiện.

### Câu 7

Giả sử một robot thực hiện một chuỗi dài thao tác và chỉ nhận phần thưởng khi lắp xong sản phẩm. Khó khăn trong việc xác định thao tác nào đã góp phần tạo ra phần thưởng được gọi là gì?

A. Khám phá môi trường (exploration)  
B. Gán tín dụng (credit assignment)  
C. Vector hóa (vectorization)  
D. Ước lượng hợp lý cực đại (MLE)  

**Đáp án:** B. **Giải thích:** Gán tín dụng là xác định hành động nào trong quá khứ dẫn đến phần thưởng hiện tại. A là việc thử các hành động để thu thập dữ liệu. C là kỹ thuật bỏ vòng lặp khi tính toán. D là nguyên tắc chọn tham số làm dữ liệu quan sát có xác suất cao nhất.

### Câu 8

Câu tự luận ngắn: Vì sao nói tối thiểu hóa hàm chi phí của hồi quy logistic chính là ước lượng hợp lý cực đại?

**Đáp án:** Hàm chi phí $J$ bằng âm logarit của xác suất mà mô hình gán cho toàn bộ nhãn huấn luyện, chia cho $m$, với giả định các mẫu độc lập. Logarit đồng biến, còn dấu trừ đổi bài toán cực đại thành cực tiểu, nên tham số làm $J$ nhỏ nhất cũng làm xác suất đó lớn nhất.

## 12. Tóm tắt kiến thức

- $\hat{y} = \sigma(w^T x + b)$ là xác suất $P(y = 1 \mid x)$, và $P(y \mid x) = \hat{y}^{\,y} (1 - \hat{y})^{(1 - y)}$.
- Loss của một mẫu là âm logarit của xác suất gán cho đáp án đúng.
- Chi phí $J$ là loss trung bình trên $m$ mẫu; tối thiểu hóa $J$ chính là MLE.
- Trong NumPy, tính $J$ bằng phép toán trên cả mảng và chú ý trường hợp log của 0.
- DRL còn khó ở khám phá, gán tín dụng, an toàn, tác vụ dài hạn và việc tiếp tục tiến bộ.
- Hướng triển khai được gợi ý là học có giám sát trước, học tăng cường sau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: Maximum Likelihood Estimation; cross-entropy; phân phối Bernoulli; hàm lồi; sách "Deep Learning" của Goodfellow, Bengio và Courville; sách "Reinforcement Learning: An Introduction" của Sutton và Barto.

## 14. Bài học tiếp theo

[Ôn tập: Vector hóa với Python](./04-on-tap-vector-hoa-voi-python.md). Bài ôn giúp bạn ghép vector hóa, broadcasting và hàm chi phí thành một cách tính hoàn chỉnh trước khi chuyển sang mạng nơ-ron một lớp ẩn.
