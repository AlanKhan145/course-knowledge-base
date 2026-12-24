---
id: "dl1--21"
title: "Dự án: tự xây mạng nơ-ron sâu bằng NumPy"
description: "Sau bài này, bạn tự viết được một mạng nơ-ron L lớp bằng NumPy, kiểm tra kích thước, gradient và huấn luyện nó trên bộ dữ liệu make_moons."
order: 4
duration: 40
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "numpy", "lan-truyen-nguoc", "du-an"]
objectives:
  - "Viết được các hàm khởi tạo tham số, lan truyền tiến, tính cost, lan truyền ngược và cập nhật cho mạng L lớp"
  - "Xác định được kích thước của mọi ma trận tham số, kích hoạt và gradient"
  - "Vận dụng kiểm tra gradient bằng sai phân để phát hiện lỗi trong lan truyền ngược"
  - "Huấn luyện và so sánh các kiến trúc khác nhau trên bộ dữ liệu make_moons"
prerequisites:
  - "Bài trước: Lan truyền ngược, siêu tham số và liên hệ với não bộ"
assessment: true
---

# Dự án: tự xây mạng nơ-ron sâu bằng NumPy

> [!SUMMARY] Tóm tắt nhanh
> Bài này ghép các công thức lan truyền tiến và lan truyền ngược thành một chương trình chạy được, viết hoàn toàn bằng NumPy. Tự viết một lần giúp bạn hiểu các thư viện học sâu đang làm gì bên trong và biết cách tìm lỗi khi mô hình không học.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Bạn đã có đủ các mảnh ghép: ký hiệu cho mạng $L$ lớp, công thức lan truyền tiến, lý do cần mạng sâu và công thức lan truyền ngược. Đọc công thức thấy hợp lý chưa có nghĩa là viết được mã đúng, vì chỉ một ma trận bị chuyển vị sai là chương trình hỏng. Trong dự án này, bạn xây từng hàm nhỏ, ghép thành vòng huấn luyện và thử trên một bài toán phân loại hai lớp có ranh giới cong. Đây là bài thực hành tổng hợp trước phần ôn tập của module mạng nơ-ron sâu.

## 2. Mục tiêu học tập

- [ ] Viết được các hàm khởi tạo tham số, lan truyền tiến, tính cost, lan truyền ngược và cập nhật cho mạng $L$ lớp.
- [ ] Xác định được kích thước của mọi ma trận tham số, kích hoạt và gradient.
- [ ] Vận dụng kiểm tra gradient bằng sai phân để phát hiện lỗi trong lan truyền ngược.
- [ ] Huấn luyện và so sánh các kiến trúc khác nhau trên bộ dữ liệu make_moons.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong bài [Lan truyền ngược, siêu tham số và liên hệ với não bộ](./03-lan-truyen-nguoc-sieu-tham-so-va-lien-he-voi-nao-bo.md). Cần cài sẵn NumPy và scikit-learn.

Hai điều cần nhớ:

- Mỗi **cột** của $X$ là một mẫu, nên $X$ có hình $(n_x, m)$.
- Khi đếm số lớp $L$, ta tính các lớp ẩn và lớp đầu ra, không tính lớp đầu vào.

## 4. Thử đoán trước

1. Nếu lớp trước có 4 nơ-ron và lớp hiện tại có 3 nơ-ron, ma trận trọng số của lớp hiện tại có hình gì?
2. Vì sao lan truyền tiến phải cất lại một số giá trị thay vì tính xong rồi bỏ?
3. Nếu công thức gradient bị sai, chương trình chắc chắn báo lỗi hay vẫn có thể chạy bình thường?

## 5. Kiến thức cốt lõi

### 5.1. Bản đồ của cả chương trình

Mạng trong dự án dùng **ReLU** cho mọi lớp ẩn và **sigmoid** cho lớp đầu ra, phù hợp với phân loại nhị phân. Một vòng huấn luyện đi theo sơ đồ sau.

```mermaid
flowchart LR
    A["Khởi tạo W và b"] --> B["Lan truyền tiến"]
    B --> C["Tính cost"]
    C --> D["Lan truyền ngược"]
    D --> E["Cập nhật tham số"]
    E --> B
```

Khởi tạo chỉ làm một lần. Bốn bước còn lại lặp nhiều lần.

Dữ liệu là **make_moons** của scikit-learn: các điểm trên mặt phẳng xếp thành hai hình bán nguyệt lồng vào nhau. Một đường thẳng không tách được trọn hai nhóm này.

```python
import numpy as np
from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split

X_raw, y_raw = make_moons(n_samples=400, noise=0.2, random_state=1)
X_tr, X_te, y_tr, y_te = train_test_split(
    X_raw, y_raw, test_size=0.25, random_state=1
)

X_train, X_test = X_tr.T, X_te.T          # (2, 300) và (2, 100)
Y_train = y_tr.reshape(1, -1)             # (1, 300)
Y_test = y_te.reshape(1, -1)              # (1, 100)
```

scikit-learn trả về mỗi mẫu trên một **hàng**, nên phải chuyển vị để khớp quy ước mỗi mẫu một cột. Nhãn được đổi thành mảng hai chiều để tránh broadcasting ngoài ý muốn.

### 5.2. Khởi tạo tham số cho L lớp

Danh sách `layer_dims` mô tả toàn bộ kiến trúc. Chẳng hạn `[2, 4, 3, 1]` là 2 đặc trưng đầu vào, hai lớp ẩn có 4 và 3 nơ-ron, một nơ-ron đầu ra.

```python
def initialize(layer_dims, seed=1):
    rng = np.random.default_rng(seed)
    params = {}
    for l in range(1, len(layer_dims)):
        n_prev, n_cur = layer_dims[l - 1], layer_dims[l]
        W = rng.standard_normal((n_cur, n_prev))
        params[f"W{l}"] = W * np.sqrt(2 / n_prev)
        params[f"b{l}"] = np.zeros((n_cur, 1))
    return params
```

$W^{[l]}$ được lấy ngẫu nhiên để các nơ-ron trong cùng một lớp không giống hệt nhau. $b^{[l]}$ có thể bằng 0. Hệ số $\sqrt{2 / n^{[l-1]}}$ là **He initialization** (khởi tạo He), một lựa chọn phổ biến cho lớp ReLU, giúp độ lớn của tín hiệu không co lại hay phình ra quá nhanh qua các lớp.

### 5.3. Lan truyền tiến: phần tuyến tính rồi kích hoạt

Mỗi lớp làm hai việc:

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \qquad A^{[l]} = g^{[l]}(Z^{[l]})$$

Trong đó $A^{[0]} = X$ và $A^{[L]} = \hat{Y}$. Ta tách thành các hàm nhỏ để dễ kiểm tra.

```python
def relu(Z):
    return np.maximum(0, Z)

def sigmoid(Z):
    return 1 / (1 + np.exp(-Z))

def linear_forward(A_prev, W, b):
    Z = W @ A_prev + b
    return Z, (A_prev, W, b)

def activation_forward(A_prev, W, b, activation):
    Z, linear_cache = linear_forward(A_prev, W, b)
    A = relu(Z) if activation == "relu" else sigmoid(Z)
    return A, (linear_cache, Z)

def model_forward(X, params):
    L = len(params) // 2
    A, caches = X, []
    for l in range(1, L + 1):
        act = "relu" if l < L else "sigmoid"
        A, cache = activation_forward(A, params[f"W{l}"], params[f"b{l}"], act)
        caches.append(cache)
    return A, caches
```

**Cache** (bộ nhớ đệm) giữ lại $A^{[l-1]}$, $W^{[l]}$, $b^{[l]}$ và $Z^{[l]}$ của từng lớp, vì lan truyền ngược cần đến chúng. Toán tử `@` là nhân ma trận. Vòng lặp qua các lớp là cần thiết vì lớp sau phải chờ kết quả của lớp trước.

### 5.4. Tính cost cross-entropy

**Cross-entropy cost** (hàm chi phí entropy chéo) là trung bình loss trên $m$ mẫu:

$$J = -\frac{1}{m}\sum_{i=1}^{m}\left[y^{(i)}\log a^{[L](i)} + (1-y^{(i)})\log\left(1-a^{[L](i)}\right)\right]$$

```python
def compute_cost(AL, Y):
    m = Y.shape[1]
    AL = np.clip(AL, 1e-12, 1 - 1e-12)
    total = np.sum(Y * np.log(AL) + (1 - Y) * np.log(1 - AL))
    return float(-total / m)
```

`np.clip` giữ xác suất cách 0 và 1 một khoảng rất nhỏ, tránh việc lấy $\log 0$.

### 5.5. Lan truyền ngược

Ta đi từ lớp $L$ về lớp 1. Với lớp đầu ra dùng sigmoid và loss cross-entropy, đạo hàm theo $Z^{[L]}$ rút gọn rất đẹp:

$$dZ^{[L]} = A^{[L]} - Y$$

Với lớp ẩn dùng ReLU, $dZ^{[l]} = dA^{[l]} \odot g'(Z^{[l]})$, trong đó $\odot$ là nhân từng phần tử, còn $g'$ bằng 1 khi $z > 0$ và bằng 0 khi $z < 0$. Tại $z = 0$, ta quy ước lấy 0. Có $dZ^{[l]}$ rồi thì mọi lớp dùng chung ba công thức:

$$dW^{[l]} = \frac{1}{m} dZ^{[l]} A^{[l-1]T}, \quad db^{[l]} = \frac{1}{m}\sum_{i=1}^{m} dZ^{[l](i)}, \quad dA^{[l-1]} = W^{[l]T} dZ^{[l]}$$

```python
def linear_backward(dZ, linear_cache):
    A_prev, W, b = linear_cache
    m = A_prev.shape[1]
    dW = dZ @ A_prev.T / m
    db = np.sum(dZ, axis=1, keepdims=True) / m
    dA_prev = W.T @ dZ
    assert dW.shape == W.shape and db.shape == b.shape
    return dA_prev, dW, db

def model_backward(AL, Y, caches):
    L = len(caches)
    grads = {}
    dZ = AL - Y
    for l in range(L, 0, -1):
        linear_cache, Z = caches[l - 1]
        if l < L:
            dZ = dA * (Z > 0)
        dA, grads[f"dW{l}"], grads[f"db{l}"] = linear_backward(dZ, linear_cache)
    return grads
```

Ở đây `dA` và `dZ` chứa đạo hàm loss của từng mẫu, chưa chia $m$. Phép chia $m$ chỉ xuất hiện ở `dW` và `db`.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Đạo hàm khởi đầu đúng là $da^{[L]} = -\frac{y}{a} + \frac{1-y}{1-a}$. Viết thành $\frac{y}{a} - \frac{1-y}{1-a}$ là bị ngược dấu, khiến tham số cập nhật theo hướng làm cost tăng. Mã ở trên dùng thẳng $A^{[L]} - Y$, là kết quả sau khi nhân đạo hàm đúng với đạo hàm sigmoid.

### 5.6. Cập nhật tham số và ghép vòng huấn luyện

**Gradient descent** cập nhật mỗi tham số ngược hướng gradient: $W^{[l]} := W^{[l]} - \alpha\, dW^{[l]}$, và tương tự với $b^{[l]}$.

```python
def update(params, grads, alpha):
    for l in range(1, len(params) // 2 + 1):
        params[f"W{l}"] -= alpha * grads[f"dW{l}"]
        params[f"b{l}"] -= alpha * grads[f"db{l}"]
    return params

def train(X, Y, layer_dims, alpha=0.1, num_iters=3000):
    params = initialize(layer_dims)
    costs = []
    for i in range(num_iters):
        AL, caches = model_forward(X, params)
        if i % 100 == 0:
            costs.append(compute_cost(AL, Y))
        grads = model_backward(AL, Y, caches)
        params = update(params, grads, alpha)
    return params, costs

def predict(X, params):
    AL, _ = model_forward(X, params)
    return (AL > 0.5).astype(int)
```

Chạy thử và đo tỷ lệ dự đoán đúng trên hai tập:

```python
params, costs = train(X_train, Y_train, [2, 4, 3, 1])
print(costs[0], costs[-1])
print(np.mean(predict(X_train, params) == Y_train))
print(np.mean(predict(X_test, params) == Y_test))
```

## 6. Giải thích chi tiết

### 6.1. Kiểm tra kích thước trước khi tin kết quả

Phần lớn lỗi khi tự viết mạng nơ-ron là lỗi kích thước. Bảng sau là chuẩn đối chiếu.

| Đại lượng | Kích thước | Gradient cùng kích thước |
|---|---|---|
| $W^{[l]}$ | $(n^{[l]}, n^{[l-1]})$ | $dW^{[l]}$ |
| $b^{[l]}$ | $(n^{[l]}, 1)$ | $db^{[l]}$ |
| $Z^{[l]}$ | $(n^{[l]}, m)$ | $dZ^{[l]}$ |
| $A^{[l]}$ | $(n^{[l]}, m)$ | $dA^{[l]}$ |

$b^{[l]}$ chỉ có một cột. Khi cộng với $W^{[l]}A^{[l-1]}$, NumPy tự broadcasting nó ra $m$ cột. Vì vậy khi tính `db`, phải cộng theo `axis=1` và giữ `keepdims=True`.

> [!WARNING] Cảnh báo
> Mã không báo lỗi vẫn có thể sai. Ví dụ, nếu `Y` có hình $(m,)$ còn `AL` có hình $(1, m)$, phép trừ vẫn chạy nhờ broadcasting. Nguy hiểm hơn là khi một trong hai có hình $(m, 1)$: kết quả thành ma trận $(m, m)$. Hãy đặt `assert AL.shape == Y.shape` khi gỡ lỗi.

### 6.2. Kiểm tra gradient

Gradient sai không làm chương trình dừng. Cost có thể vẫn giảm một chút rồi đứng lại, rất dễ bị nhầm là do dữ liệu khó. **Gradient checking** (kiểm tra gradient) so kết quả lan truyền ngược với đạo hàm xấp xỉ bằng sai phân hai phía:

$$\frac{\partial J}{\partial \theta} \approx \frac{J(\theta+\varepsilon) - J(\theta-\varepsilon)}{2\varepsilon}$$

Ở đây $\theta$ là một phần tử bất kỳ của $W$ hoặc $b$, còn $\varepsilon$ là một số nhỏ. Hai giá trị khớp nhau nhiều chữ số là dấu hiệu tốt.

> [!TIP] Mẹo
> Chỉ kiểm tra gradient lúc gỡ lỗi, trên vài phần tử và một phần nhỏ dữ liệu. Mỗi phần tử cần thêm hai lần lan truyền tiến, nên không đặt nó trong vòng huấn luyện. Vì ReLU gãy tại 0, thỉnh thoảng một phần tử nằm sát điểm gãy có thể lệch dù mã đúng.

### 6.3. Chọn siêu tham số

$W$ và $b$ là **tham số**, do mô hình học. Tốc độ học $\alpha$, số vòng lặp, số lớp và số nơ-ron mỗi lớp là **siêu tham số**, do bạn chọn. Một trình tự hợp lý:

1. Chạy `[2, 1]`, tức hồi quy logistic, làm mốc so sánh.
2. Thử một lớp ẩn, rồi tăng dần độ sâu.
3. Nếu cost giảm chậm, thử tăng $\alpha$. Nếu cost tăng hoặc dao động mạnh, giảm $\alpha$.
4. Chọn mô hình theo kết quả trên tập kiểm định (validation set), không chỉ nhìn cost trên tập huấn luyện.

Mã ở mục 5 mới chia hai tập: huấn luyện và kiểm tra. Khi so sánh nhiều kiến trúc, hãy tách thêm tập kiểm định từ tập huấn luyện và để tập kiểm tra đến cuối.

### 6.4. Giới hạn của bản tự viết

Chương trình này dùng toàn bộ tập huấn luyện cho mỗi lần cập nhật và chưa có biện pháp chống **overfitting** (quá khớp). Nó đủ cho dữ liệu nhỏ và cho việc học. Với dự án thực tế, người ta thường dùng thư viện học sâu có sẵn tính đạo hàm tự động và chạy trên GPU. Hiểu bản NumPy giúp bạn đọc được thông báo lỗi kích thước và nghi ngờ đúng chỗ khi mô hình không học.

## 7. Ví dụ minh họa

Ví dụ minh họa: chạy trọn một vòng huấn luyện bằng tính tay, với mạng 2 đầu vào, 2 nơ-ron ẩn ReLU, 1 đầu ra sigmoid và một mẫu duy nhất ($m = 1$).

$x = (1, 2)^T$, $y = 1$. Lớp 1 có $W^{[1]}$ gồm hàng $(1, -1)$ và hàng $(0{,}5;\ 0{,}5)$, $b^{[1]} = (0;\ -0{,}5)^T$. Lớp 2 có $W^{[2]} = (1, 2)$, $b^{[2]} = -2$. Các số này được chọn cho dễ tính.

**Bước 1: lan truyền tiến.** $z^{[1]} = (1 - 2 + 0;\ 0{,}5 + 1 - 0{,}5)^T = (-1;\ 1)^T$. Qua ReLU được $a^{[1]} = (0;\ 1)^T$. Tiếp theo $z^{[2]} = 1 \cdot 0 + 2 \cdot 1 - 2 = 0$, nên $a^{[2]} = 0{,}5$.

**Bước 2: tính cost.** Vì $y = 1$, $J = -\log 0{,}5 \approx 0{,}693$.

**Bước 3: lan truyền ngược lớp 2.** $dz^{[2]} = 0{,}5 - 1 = -0{,}5$. Suy ra $dW^{[2]} = dz^{[2]} a^{[1]T} = (0;\ -0{,}5)$, $db^{[2]} = -0{,}5$ và $da^{[1]} = W^{[2]T} dz^{[2]} = (-0{,}5;\ -1)^T$.

**Bước 4: lan truyền ngược lớp 1.** $g'(z^{[1]}) = (0;\ 1)^T$ nên $dz^{[1]} = (0;\ -1)^T$. Do đó $dW^{[1]}$ gồm hàng $(0, 0)$ và hàng $(-1, -2)$, còn $db^{[1]} = (0;\ -1)^T$. Nơ-ron ẩn thứ nhất đang tắt nên không nhận gradient từ mẫu này.

**Bước 5: cập nhật với** $\alpha = 0{,}1$. $W^{[2]} = (1;\ 2{,}05)$, $b^{[2]} = -1{,}95$. Hàng thứ hai của $W^{[1]}$ thành $(0{,}6;\ 0{,}7)$, $b^{[1]} = (0;\ -0{,}4)^T$.

**Bước 6: kiểm tra lại.** Lan truyền tiến lần nữa được $a^{[1]} = (0;\ 1{,}6)^T$, $z^{[2]} = 1{,}33$, $a^{[2]} \approx 0{,}79$ và $J \approx 0{,}23$ (tính tay). Dự đoán đã tiến gần nhãn 1 và cost giảm, đúng như mong đợi. Bạn có thể nhập các số này vào mã để đối chiếu từng gradient.

## 8. Thực hành

**Đề bài.** Làm việc với kiến trúc `[2, 4, 3, 1]` trên 300 mẫu huấn luyện.

1. Ghi ra giấy kích thước của mọi $W$, $b$, $Z$ và tổng số tham số.
2. Viết hàm `grad_check` so sánh một phần tử gradient với sai phân hai phía.
3. Huấn luyện `[2, 1]` và `[2, 4, 3, 1]`, so sánh cost cùng tỷ lệ đúng.

- [ ] Kích thước ghi tay khớp với `shape` trong mã.
- [ ] Hai giá trị trong `grad_check` xấp xỉ nhau ở cả $W$ và $b$.
- [ ] Đã vẽ hoặc in `costs` để xem cost có giảm không.
- [ ] Đã ghi nhận xét về khác biệt giữa hai kiến trúc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Kích thước.** $W^{[1]}$: (4, 2); $b^{[1]}$: (4, 1); $Z^{[1]}$: (4, 300). $W^{[2]}$: (3, 4); $b^{[2]}$: (3, 1); $Z^{[2]}$: (3, 300). $W^{[3]}$: (1, 3); $b^{[3]}$: (1, 1); $Z^{[3]}$: (1, 300). Tổng số tham số: $(8+4) + (12+3) + (3+1) = 31$.

**Kiểm tra gradient và so sánh.**

```python
def grad_check(X, Y, params, key, idx, eps=1e-6):
    AL, caches = model_forward(X, params)
    grads = model_backward(AL, Y, caches)
    old = params[key][idx]
    params[key][idx] = old + eps
    J_plus = compute_cost(model_forward(X, params)[0], Y)
    params[key][idx] = old - eps
    J_minus = compute_cost(model_forward(X, params)[0], Y)
    params[key][idx] = old
    numeric = (J_plus - J_minus) / (2 * eps)
    return numeric, grads["d" + key][idx]

p = initialize([2, 4, 3, 1])
print(grad_check(X_train, Y_train, p, "W1", (0, 0)))
print(grad_check(X_train, Y_train, p, "b2", (1, 0)))

for dims in ([2, 1], [2, 4, 3, 1]):
    params, costs = train(X_train, Y_train, dims)
    acc = np.mean(predict(X_test, params) == Y_test)
    print(dims, costs[-1], acc)
```

**Cách đọc kết quả.** `[2, 1]` chỉ tạo được ranh giới thẳng, còn hai hình bán nguyệt cần ranh giới cong. Vì vậy bạn có thể kỳ vọng mạng có lớp ẩn khớp dữ liệu tốt hơn, nhưng hãy xác nhận bằng số chạy trên máy mình. Phép so sánh ở đây chỉ để học; khi chọn mô hình thật, dùng tập kiểm định riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm nhân ma trận với nhân từng phần tử** — `W @ A` dùng cho phần tuyến tính, còn `dA * (Z > 0)` là nhân từng phần tử. Kiểm tra kích thước kết quả để phân biệt.
- **Nhầm $g'(Z)$ với $g'(A)$ hoặc $g(Z)$** — đạo hàm của ReLU trong lan truyền ngược được xét trên $Z^{[l]}$ đã lưu của đúng lớp đó, và chỉ nhận giá trị 0 hoặc 1.
- **Nhầm chia $m$ một lần với chia hai lần** — nếu đã chia $m$ ở `dZ` rồi lại chia ở `dW`, gradient nhỏ đi $m$ lần và cost giảm rất chậm.
- **Nhầm cost giảm với mã đúng** — cost có thể giảm dù một phần gradient sai. Dùng kiểm tra gradient để xác nhận.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Một mẫu dữ liệu đi qua mạng và tạo ra dự đoán như thế nào?
2. Cache giữ những gì, và mỗi thứ được dùng ở công thức nào khi đi ngược?
3. Vì sao chỉ cần đổi `layer_dims` là đổi được độ sâu của mạng?
4. Khi cost không giảm, bạn sẽ kiểm tra những gì, theo thứ tự nào?

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng có số nơ-ron các lớp, kể cả đầu vào, là 5, 4, 3, 1. Ma trận $W^{[2]}$ có kích thước nào?

A. (4, 3)  
B. (3, 4)  
C. (4, 5)  
D. (3, 5)  

**Đáp án:** B. **Giải thích:** $W^{[l]}$ có hình $(n^{[l]}, n^{[l-1]})$, với $n^{[2]} = 3$ và $n^{[1]} = 4$. A bị đảo hàng với cột. C là hình của $W^{[1]}$. D lấy nhầm số đặc trưng đầu vào làm số nơ-ron lớp trước.

### Câu 2

Với lớp đầu ra sigmoid và loss cross-entropy, biểu thức nào cho $dZ^{[L]}$ theo từng mẫu?

A. $Y - A^{[L]}$  
B. $A^{[L]} \odot (1 - A^{[L]})$  
C. $A^{[L]} - Y$  
D. $-Y / A^{[L]}$  

**Đáp án:** C. **Giải thích:** nhân đạo hàm của loss theo $a$ với đạo hàm sigmoid $a(1-a)$ được $a - y$. A bị ngược dấu. B chỉ là đạo hàm của sigmoid, chưa tính loss. D bỏ mất phần của nhãn 0 và chưa nhân đạo hàm sigmoid.

### Câu 3

Vì sao không nên khởi tạo toàn bộ $W^{[l]}$ của một mạng có lớp ẩn bằng 0?

A. Các nơ-ron cùng lớp không phá được thế đối xứng nên không học được đặc trưng khác nhau  
B. NumPy không thực hiện được phép nhân ma trận khi mọi phần tử của một ma trận bằng 0  
C. Hàm cross-entropy sẽ luôn phải lấy logarit của 0 ngay ở vòng lặp đầu tiên và báo lỗi  
D. Kích thước của gradient sẽ không còn khớp với kích thước của tham số tương ứng nữa  

**Đáp án:** A. **Giải thích:** khi trọng số giống nhau, các nơ-ron cùng lớp tính và cập nhật như nhau; riêng với ReLU và toàn số 0, gradient của $W$ còn bằng 0. B sai vì nhân với ma trận 0 vẫn hợp lệ. C sai vì sigmoid của 0 là 0,5. D sai vì giá trị không ảnh hưởng đến kích thước.

### Câu 4

Phát biểu nào đúng về cache trong lan truyền tiến? (chọn nhiều)

A. $Z^{[l]}$ được dùng để tính đạo hàm của hàm kích hoạt  
B. Cache thay thế hoàn toàn việc tính gradient ở lan truyền ngược  
C. $A^{[l-1]}$ được dùng để tính $dW^{[l]}$  
D. Cache của một lớp phải được giữ nguyên qua mọi vòng huấn luyện  

**Đáp án:** A, C. **Giải thích:** $g'(Z^{[l]})$ cần $Z^{[l]}$, còn $dW^{[l]}$ cần $A^{[l-1]}$. B sai vì cache chỉ lưu giá trị trung gian, gradient vẫn phải tính. D sai vì sau mỗi lần cập nhật, tham số đổi nên cache được tạo lại.

### Câu 5

Đúng hay sai: Với $dZ^{[l]}$ có hình $(n^{[l]}, m)$ chứa đạo hàm loss của từng mẫu, biểu thức `np.sum(dZ, axis=1, keepdims=True) / m` cho $db^{[l]}$ có hình $(n^{[l]}, 1)$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** phép cộng theo `axis=1` gộp $m$ cột mẫu lại cho từng nơ-ron, `keepdims=True` giữ kết quả ở dạng một cột, và chia $m$ để lấy trung bình.

### Câu 6

Mạng có 2 đầu vào, một lớp ẩn 3 nơ-ron và 1 nơ-ron đầu ra. Tính cả bias, mạng có bao nhiêu tham số?

A. 9  
B. 10  
C. 11  
D. 13  

**Đáp án:** D. **Giải thích:** lớp ẩn có $3 \times 2 + 3 = 9$ tham số, lớp đầu ra có $1 \times 3 + 1 = 4$, tổng là 13. A chỉ tính lớp ẩn hoặc chỉ tính trọng số. B và C bỏ sót một phần bias.

### Câu 7

Giả sử bạn huấn luyện mạng đã qua kiểm tra gradient, nhưng cost dao động mạnh và có xu hướng tăng. Việc nên thử đầu tiên là gì?

A. Thêm nhiều lớp ẩn để mạng đủ sức học dữ liệu  
B. Giảm tốc độ học rồi chạy lại và quan sát cost  
C. Tăng số vòng lặp và giữ nguyên mọi thiết lập khác  
D. Khởi tạo lại toàn bộ trọng số bằng 0 cho ổn định  

**Đáp án:** B. **Giải thích:** cost tăng hoặc dao động mạnh là dấu hiệu điển hình của bước cập nhật quá lớn. A làm mô hình phức tạp hơn mà không sửa bước nhảy. C chỉ kéo dài sự dao động. D làm mất khả năng phá đối xứng.

### Câu 8

Vì sao lan truyền tiến bỏ được vòng lặp qua các mẫu nhưng vẫn cần vòng lặp qua các lớp?

**Đáp án:** Các mẫu độc lập với nhau nên có thể xếp thành các cột của một ma trận và tính cùng lúc. Các lớp thì phụ thuộc tuần tự, vì muốn tính $A^{[l]}$ phải có $A^{[l-1]}$ trước.

## 12. Tóm tắt kiến thức

- Chương trình gồm khởi tạo, lan truyền tiến, tính cost, lan truyền ngược và cập nhật; bốn bước sau được lặp lại.
- Lớp ẩn dùng ReLU, lớp đầu ra dùng sigmoid; danh sách `layer_dims` quyết định kiến trúc.
- $W^{[l]}$ có hình $(n^{[l]}, n^{[l-1]})$, $b^{[l]}$ có hình $(n^{[l]}, 1)$, gradient cùng hình với đại lượng tương ứng.
- Lan truyền ngược bắt đầu từ $dZ^{[L]} = A^{[L]} - Y$ và dùng lại cache của từng lớp.
- Kiểm tra kích thước bắt lỗi hình dạng; kiểm tra gradient bắt lỗi công thức.
- Bắt đầu với mô hình đơn giản, rồi chọn siêu tham số bằng thử nghiệm và đánh giá trên tập kiểm định.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: sách Deep Learning của Goodfellow, Bengio và Courville; tài liệu NumPy về broadcasting; tài liệu scikit-learn về make_moons và train_test_split; khái niệm He initialization; khái niệm gradient checking.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Mạng nơ-ron sâu](./05-on-tap-mang-no-ron-sau.md). Bài ôn giúp bạn củng cố ký hiệu, công thức và cách kiểm tra kích thước mà bạn vừa dùng trong mã.
