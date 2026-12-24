---
id: "dl2--05"
title: "Mini-batch gradient descent và trung bình trọng số mũ"
description: "Sau bài này bạn chia được dữ liệu thành mini-batch, chọn kích thước hợp lý, tính trung bình trọng số mũ và hiệu chỉnh độ lệch ban đầu."
order: 1
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "optimization", "mini-batch", "exponential-average"]
objectives:
  - "So sánh batch, mini-batch và stochastic gradient descent về tốc độ, độ nhiễu và khả năng vector hóa"
  - "Vận dụng quy tắc chọn kích thước mini-batch và tính số lần cập nhật trong một epoch"
  - "Tính trung bình trọng số mũ bằng tay và giải thích ảnh hưởng của hệ số beta"
  - "Giải thích và áp dụng công thức hiệu chỉnh độ lệch ban đầu"
prerequisites:
  - "Bài trước: Ôn tập: Thiết lập và chính quy hóa"
assessment: true
---

# Mini-batch gradient descent và trung bình trọng số mũ

> [!SUMMARY] Tóm tắt nhanh
> Khi dữ liệu có hàng triệu mẫu, việc đợi xử lý hết rồi mới cập nhật tham số một lần là quá chậm. Bài này giải quyết bằng mini-batch, rồi giới thiệu trung bình trọng số mũ, nền tảng của các thuật toán tối ưu nhanh hơn.

## 1. Tổng quan

Học máy là công việc thực nghiệm: bạn đưa ra ý tưởng, huấn luyện, xem kết quả, rồi sửa và thử lại nhiều lần. Huấn luyện càng nhanh, bạn và nhóm càng thử được nhiều ý tưởng. Học sâu phát huy tốt nhất trên dữ liệu lớn, nhưng chính dữ liệu lớn lại làm huấn luyện chậm đi. Đây là bài mở đầu phần thuật toán tối ưu, gồm hai mảnh ghép: cách chia dữ liệu để cập nhật thường xuyên hơn, và cách làm mượt một dãy số nhiễu.

## 2. Mục tiêu học tập

- [ ] So sánh batch, mini-batch và stochastic gradient descent về tốc độ, độ nhiễu và khả năng vector hóa.
- [ ] Chọn được kích thước mini-batch và tính số lần cập nhật trong một epoch.
- [ ] Tính trung bình trọng số mũ bằng tay và giải thích ảnh hưởng của $\beta$.
- [ ] Giải thích và áp dụng công thức hiệu chỉnh độ lệch ban đầu.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Thiết lập và chính quy hóa](../01-thiet-lap-va-chinh-quy-hoa/04-on-tap-thiet-lap-va-chinh-quy-hoa.md).

Hai điều cần nhớ:

- Một bước gradient descent gồm lan truyền xuôi, tính hàm chi phí, lan truyền ngược, rồi cập nhật tham số.
- **Vectorization** (vector hóa) là tính trên cả ma trận cùng lúc thay vì lặp từng mẫu, nhờ đó tận dụng được phần cứng như GPU.

## 4. Thử đoán trước

1. Tập huấn luyện có 5 triệu mẫu. Phải xử lý bao nhiêu mẫu trước khi tham số được cập nhật lần đầu, nếu bạn dùng gradient descent thông thường?
2. Nếu mỗi lần chỉ nhìn một mẫu rồi cập nhật ngay, điều gì tốt lên và điều gì xấu đi?
3. Bạn có nhiệt độ từng ngày trong một năm, lên xuống thất thường. Làm sao vẽ được đường xu hướng mà chỉ cần nhớ một con số?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao batch gradient descent chậm

**Batch gradient descent** (gradient descent toàn tập) dùng toàn bộ tập huấn luyện để tính một lần cập nhật. Với 5 triệu hay 50 triệu mẫu, mỗi bước phải xử lý hết chừng đó dữ liệu. Muốn đi bước tiếp theo, bạn lại duyệt toàn bộ từ đầu.

### 5.2. Ý tưởng mini-batch

**Mini-batch gradient descent** chia tập huấn luyện thành các tập con nhỏ gọi là **mini-batch**, rồi cập nhật tham số sau mỗi tập con. Mini-batch thứ $t$ ký hiệu là $X^{\{t\}}, Y^{\{t\}}$.

Giả sử $m = 5\,000\,000$ và mỗi mini-batch có 1.000 mẫu:

| Mini-batch | Các mẫu chứa trong đó |
|---|---|
| $X^{\{1\}}$ | mẫu 1 đến 1.000 |
| $X^{\{2\}}$ | mẫu 1.001 đến 2.000 |
| $X^{\{5000\}}$ | mẫu 4.999.001 đến 5.000.000 |

Tổng cộng có 5.000 mini-batch, vì $5\,000 \times 1\,000 = 5\,000\,000$. Nếu $X$ có hình $(n_x, m)$ thì mỗi $X^{\{t\}}$ có hình $(n_x, 1000)$.

### 5.3. Một lần cập nhật gồm những gì

Với mini-batch $(X^{\{t\}}, Y^{\{t\}})$:

**Lan truyền xuôi**, vector hóa trên 1.000 mẫu, với $A^{[0]} = X^{\{t\}}$ và $l = 1, \dots, L$:

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \qquad A^{[l]} = g^{[l]}(Z^{[l]})$$

Đầu ra $A^{[L]}$ là dự đoán $\hat{Y}$.

**Hàm chi phí** tính riêng trên mini-batch, kèm số hạng L2 nếu có chính quy hóa:

$$J^{\{t\}} = \frac{1}{1000} \sum_{i=1}^{1000} \mathcal{L}(\hat{y}^{(i)}, y^{(i)}) + \frac{\lambda}{2 \cdot 1000} \sum_{l=1}^{L} \lVert W^{[l]} \rVert_F^2$$

**Lan truyền ngược và cập nhật**, với $\alpha$ là **learning rate** (tốc độ học):

$$W^{[l]} := W^{[l]} - \alpha \, dW^{[l]}, \qquad b^{[l]} := b^{[l]} - \alpha \, db^{[l]}$$

Trong đó $dW^{[l]}$ và $db^{[l]}$ là đạo hàm của $J^{\{t\}}$ theo $W^{[l]}$ và $b^{[l]}$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Số hạng L2 được viết đầy đủ là $\frac{\lambda}{2 \cdot 1000} \sum_l \lVert W^{[l]} \rVert_F^2$, có chia cho 2 lần số mẫu của mini-batch, thay vì chỉ $\lambda \sum_l \lVert W^{[l]} \rVert^2$.

### 5.4. Epoch và số lần cập nhật

Một **epoch** là một lần duyệt qua toàn bộ tập huấn luyện. Một **iteration** (lần lặp) là một lần cập nhật tham số. Với ví dụ 5 triệu mẫu, một epoch cho batch gradient descent đúng 1 lần cập nhật, còn mini-batch cỡ 1.000 cho 5.000 lần cập nhật.

```mermaid
flowchart TD
    A["Bắt đầu một epoch"] --> B["Xáo trộn và chia thành T mini-batch"]
    B --> C["Lấy mini-batch tiếp theo"]
    C --> D["Lan truyền xuôi"]
    D --> E["Tính chi phí trên mini-batch"]
    E --> F["Lan truyền ngược"]
    F --> G["Cập nhật tham số"]
    G --> H{"Còn mini-batch không"}
    H -->|"Còn"| C
    H -->|"Hết"| I["Kết thúc epoch"]
```

Đoạn mã dưới đây áp dụng vòng lặp đó cho hồi quy logistic, với dữ liệu giả lập:

```python
import numpy as np

rng = np.random.default_rng(0)
X = rng.standard_normal((3, 5000))              # (n_x, m)
Y = (X.sum(axis=0, keepdims=True) > 0) * 1.0    # (1, m)
w, b = np.zeros((3, 1)), 0.0
alpha, batch_size, m = 0.1, 64, X.shape[1]

for epoch in range(5):
    perm = rng.permutation(m)                   # xáo trộn mỗi epoch
    for start in range(0, m, batch_size):
        idx = perm[start:start + batch_size]    # lô cuối có thể nhỏ hơn
        Xt, Yt = X[:, idx], Y[:, idx]
        A = 1 / (1 + np.exp(-(w.T @ Xt + b)))
        dZ = (A - Yt) / Xt.shape[1]
        w -= alpha * (Xt @ dZ.T)
        b -= alpha * dZ.sum()
```

Hãy chú ý hai chi tiết: các cột của `X` và `Y` được xáo trộn bằng cùng một hoán vị, và đạo hàm chia cho số mẫu thực tế của lô.

### 5.5. Ba phương pháp đặt cạnh nhau

**Stochastic gradient descent** (SGD, gradient descent ngẫu nhiên) là trường hợp mini-batch chỉ có 1 mẫu. Batch gradient descent là trường hợp mini-batch có $m$ mẫu.

| Tiêu chí | Batch | Mini-batch | SGD |
|---|---|---|---|
| Số mẫu cho một lần cập nhật | Toàn bộ $m$ | Một phần nhỏ | 1 |
| Đường đi tới cực tiểu | Ổn định, ít nhiễu | Dao động nhẹ | Dao động mạnh |
| Tốc độ ra một lần cập nhật | Chậm | Nhanh | Rất nhanh |
| Tận dụng vectorization | Tốt | Tốt | Kém |
| Nhược điểm chính | Rất chậm khi dữ liệu lớn | Phải chọn kích thước lô | Nhiễu, mất lợi thế tính song song |

### 5.6. Trung bình trọng số mũ

**Exponentially weighted average** (trung bình trọng số mũ), còn gọi là **EWMA** (exponentially weighted moving average), là cách tính trung bình trong đó giá trị càng gần hiện tại càng có trọng số lớn. Nó làm mượt dãy dữ liệu nhiễu và được dùng nhiều trong thống kê, phân tích dữ liệu và tối ưu mạng nơ-ron.

Với $v_0 = 0$, mỗi bước tính:

$$v_t = \beta \, v_{t-1} + (1 - \beta) \, \theta_t$$

- $v_t$: giá trị trung bình tại thời điểm $t$.
- $v_{t-1}$: giá trị trung bình ở bước trước.
- $\theta_t$: số đo mới tại thời điểm $t$.
- $\beta$: hệ số làm mượt, quyết định quá khứ bị quên nhanh hay chậm, thường từ 0,9 đến 0,99.

Ví dụ quen thuộc là nhiệt độ hằng ngày ở London. Ngày 1 tháng 1 là 40°F (khoảng 4°C), ngày 2 tháng 1 là 9°C, còn quanh ngày thứ 180 là 60°F (khoảng 15°C). Từng ngày lên xuống thất thường, nhưng xu hướng chung là ấm dần về mùa hè và lạnh vào tháng Giêng. Với $\beta = 0{,}9$, công thức là $v_t = 0{,}9 \, v_{t-1} + 0{,}1 \, \theta_t$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ngày thứ 180 trong năm rơi vào khoảng cuối tháng 6, không phải cuối tháng 5.

### 5.7. Hệ số beta quyết định độ mượt

Có thể hiểu gần đúng $v_t$ là trung bình của khoảng $\frac{1}{1-\beta}$ giá trị gần nhất.

| $\beta$ | Số ngày được tính trung bình, xấp xỉ | Đường thu được | Phản ứng với thay đổi |
|---|---|---|---|
| 0,5 | 2 | Nhiễu nhiều | Nhanh |
| 0,9 | 10 | Khá mượt | Trễ vừa phải |
| 0,98 | 50 | Rất mượt | Trễ lớn |

$\beta$ càng lớn thì lịch sử càng được giữ nhiều. Số đo mới chỉ góp một phần $1 - \beta$, nên đường trung bình phản ứng chậm và bị lệch về phía sau.

## 6. Giải thích chi tiết

### Vì sao mini-batch thường thắng

SGD cập nhật rất sớm, nhưng mỗi lần chỉ tính trên một mẫu nên bỏ phí khả năng tính song song. Batch gradient descent vector hóa tốt, nhưng phải đợi hết dữ liệu mới đi được một bước. Mini-batch cỡ vừa giữ được cả hai lợi ích: vẫn vector hóa được trong mỗi lô, và cập nhật tham số trước khi duyệt hết dữ liệu. So với SGD, gradient lấy trung bình trên nhiều mẫu cũng bớt nhiễu hơn.

### Đọc biểu đồ chi phí

Với batch gradient descent, $J$ phải giảm sau mỗi lần lặp. Nếu thấy $J$ tăng, hãy nghi learning rate quá lớn.

Với mini-batch, mỗi lần lặp đo trên một lô khác nhau. Có lô dễ, có lô khó hoặc chứa nhãn sai. Vì vậy $J^{\{t\}}$ có thể nhích lên ở một số bước, miễn là xu hướng chung đi xuống.

Với SGD, quỹ đạo rất nhiễu, có bước đi đúng hướng, có bước đi sai hướng. Nếu giữ learning rate cố định, nó thường không dừng hẳn mà lượn quanh cực tiểu. Giảm dần learning rate giúp thu hẹp dao động này.

### Chọn kích thước mini-batch

- Tập huấn luyện nhỏ, dưới 2.000 mẫu: dùng luôn batch gradient descent, vì duyệt hết dữ liệu vẫn nhanh.
- Tập lớn hơn: thường chọn từ 64 đến 512.
- Nên dùng lũy thừa của 2 như 64, 128, 256, 512, 1024 để khớp với cách tổ chức và truy xuất bộ nhớ.
- Một mini-batch $(X^{\{t\}}, Y^{\{t\}})$ cùng các giá trị trung gian phải vừa bộ nhớ CPU hoặc GPU.
- Đây là một siêu tham số. Hãy thử vài giá trị và chọn giá trị giúp $J$ giảm nhanh nhất theo thời gian thực.

Con số 1.000 trong ví dụ 5 triệu mẫu chỉ để dễ nhẩm. Khi làm thật, 1024 là lựa chọn gần nhất theo quy tắc trên.

> [!WARNING] Xáo trộn trước khi chia
> Nếu dữ liệu đang xếp theo lớp hoặc theo thời gian thu thập, mỗi lô sẽ lệch hẳn về một nhóm và chi phí dao động dữ dội. Hãy xáo trộn $X$ và $Y$ theo cùng một thứ tự trước khi chia. Khi $m$ không chia hết cho kích thước lô, lô cuối nhỏ hơn và phải chia cho đúng số mẫu của nó.

### Vì sao gọi là trọng số mũ

Thay $v_{t-1}$ vào công thức của $v_t$:

$$v_t = \beta^2 v_{t-2} + \beta(1-\beta)\theta_{t-1} + (1-\beta)\theta_t$$

Thay tiếp $v_{t-2}$:

$$v_t = \beta^3 v_{t-3} + \beta^2(1-\beta)\theta_{t-2} + \beta(1-\beta)\theta_{t-1} + (1-\beta)\theta_t$$

Lùi đến tận $v_0$:

$$v_t = \beta^t v_0 + (1-\beta)\left(\beta^{t-1}\theta_1 + \beta^{t-2}\theta_2 + \dots + \beta\theta_{t-1} + \theta_t\right)$$

Vì $v_0 = 0$ nên số hạng đầu biến mất. Mỗi số đo lùi thêm một bước thì trọng số bị nhân thêm $\beta$, tức giảm theo cấp số nhân. Sau khoảng $\frac{1}{1-\beta}$ bước, hệ số này còn chừng một phần ba: $0{,}9^{10} \approx 0{,}35$ và $0{,}98^{50} \approx 0{,}36$ (tính tay). Đó là lý do có quy tắc ước lượng số ngày ở trên.

### Cài đặt, ưu và nhược điểm

Cài đặt chỉ cần một biến, ghi đè liên tục:

```python
beta = 0.9
temps = [4.0, 9.0, 7.0, 8.0]   # dữ liệu minh họa
v = 0.0
for t, theta in enumerate(temps, start=1):
    v = beta * v + (1 - beta) * theta
    v_corrected = v / (1 - beta ** t)
    print(t, v, v_corrected)
```

Ưu điểm: tốn rất ít bộ nhớ, mỗi bước chỉ vài phép tính, không phải lưu các giá trị cũ để cộng lại. Nhược điểm: đây chỉ là xấp xỉ, không bằng đúng trung bình của một cửa sổ cố định (chẳng hạn đúng 10 ngày gần nhất). Nó cũng chịu ảnh hưởng của giá trị khởi tạo.

### Độ lệch ban đầu và cách hiệu chỉnh

Khởi tạo $v_0 = 0$ kéo các giá trị đầu tiên xuống thấp. Với $\beta = 0{,}98$ và $\theta_1 = 40$:

$$v_1 = 0{,}98 \cdot 0 + 0{,}02 \cdot 40 = 0{,}8$$

Con số 0,8 thấp hơn rất xa nhiệt độ thật là 40°F. **Bias correction** (hiệu chỉnh độ lệch) sửa bằng cách chia cho tổng các trọng số đã có:

$$v_t^{\text{corrected}} = \frac{v_t}{1 - \beta^t}$$

Tại $t = 1$: $0{,}8 / 0{,}02 = 40$, đúng bằng số đo. Tại $t = 2$: mẫu số là $1 - 0{,}98^2 = 0{,}0396$, và $v_2 = 0{,}0196\,\theta_1 + 0{,}02\,\theta_2$. Chia cho 0,0396 cho ra một trung bình có trọng số hợp lệ của hai ngày. Khi $t$ lớn, $\beta^t$ gần 0, mẫu số gần 1 và việc hiệu chỉnh gần như không còn tác dụng.

> [!TIP] Khi nào cần hiệu chỉnh
> Hãy dùng khi bạn cần ước lượng đúng ngay từ những bước đầu, hoặc khi quá trình chạy ngắn nên sai lệch ban đầu ảnh hưởng đến kết quả. Nhiều cài đặt bỏ qua bước này vì sau giai đoạn khởi động, giá trị trung bình tự ổn định. Một số thuật toán, tiêu biểu là Adam, vẫn đưa hiệu chỉnh vào công thức.

## 7. Ví dụ minh họa

**Tình huống.** Ví dụ minh họa: bạn theo dõi nhiệt độ hai ngày đầu năm, $\theta_1 = 4$ và $\theta_2 = 9$ (°C). Hãy tính đường trung bình với $\beta = 0{,}9$, có và không có hiệu chỉnh.

**Bước 1.** Đặt $v_0 = 0$ vì chưa có lịch sử nào.

**Bước 2.** Ngày 1: $v_1 = 0{,}9 \cdot 0 + 0{,}1 \cdot 4 = 0{,}4$. Giá trị này thấp bất thường vì 90% trọng số đang đặt vào số 0.

**Bước 3.** Ngày 2: $v_2 = 0{,}9 \cdot 0{,}4 + 0{,}1 \cdot 9 = 1{,}26$. Vẫn thấp hơn cả hai số đo.

**Bước 4.** Hiệu chỉnh ngày 1: $0{,}4 / (1 - 0{,}9) = 4$. Trung bình của một số đo phải bằng chính nó.

**Bước 5.** Hiệu chỉnh ngày 2: $1{,}26 / (1 - 0{,}81) = 1{,}26 / 0{,}19 \approx 6{,}63$. Kết quả nằm giữa 4 và 9, nghiêng nhẹ về ngày mới hơn.

**Nhận xét.** Nếu đổi sang $\beta = 0{,}98$ thì $v_2 = 0{,}2584$, còn thấp hơn nữa, nhưng sau hiệu chỉnh là $0{,}2584 / 0{,}0396 \approx 6{,}53$ (tính tay). $\beta$ càng lớn thì giai đoạn khởi động càng lệch và càng kéo dài.

## 8. Thực hành

**Đề bài.**

1. Giả sử tập huấn luyện có 100.000 mẫu và kích thước mini-batch là 256. Tính số lần cập nhật trong một epoch và số mẫu của lô cuối.
2. Cho $\theta_1 = 10$, $\theta_2 = 20$, $\theta_3 = 30$, $\beta = 0{,}9$, $v_0 = 0$. Tính $v_1, v_2, v_3$ và các giá trị đã hiệu chỉnh.

Tự kiểm tra trước khi mở lời giải:

- [ ] Tôi đã làm tròn lên số lô khi phép chia có dư.
- [ ] Tôi đã dùng $v_{t-1}$ chưa hiệu chỉnh để tính $v_t$.
- [ ] Tôi đã dùng đúng số mũ $t$ trong mẫu số $1 - \beta^t$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Câu 1.** $100\,000 / 256 = 390{,}625$, nên có 390 lô đầy và 1 lô lẻ, tổng cộng 391 lần cập nhật. Lô cuối có $100\,000 - 390 \cdot 256 = 160$ mẫu.

**Câu 2.**

| $t$ | $v_t$ | $1 - 0{,}9^t$ | Sau hiệu chỉnh |
|---|---|---|---|
| 1 | 1 | 0,1 | 10 |
| 2 | 2,9 | 0,19 | khoảng 15,26 |
| 3 | 5,61 | 0,271 | khoảng 20,70 |

Giá trị hiệu chỉnh bám sát vùng dữ liệu đã thấy, còn $v_t$ thô bị kéo mạnh về 0.

</details>

## 9. Những lỗi thường gặp

- **Nhầm epoch với iteration** — epoch là một lượt qua toàn bộ dữ liệu, iteration là một lần cập nhật tham số. Một epoch gồm nhiều iteration khi dùng mini-batch.
- **Nhầm chi phí dao động với huấn luyện hỏng** — với mini-batch, dao động là bình thường. Hãy nhìn xu hướng qua nhiều bước; chỉ lo khi xu hướng đi ngang hoặc đi lên.
- **Nhầm giá trị đã hiệu chỉnh với trạng thái cần lưu** — phép chia cho $1 - \beta^t$ chỉ dùng để đọc kết quả. Bước sau vẫn cập nhật từ $v$ chưa hiệu chỉnh.
- **Nhầm beta lớn với kết quả tốt hơn** — $\beta$ lớn cho đường mượt nhưng trễ. Nếu dữ liệu đổi nhanh, đường trung bình sẽ không theo kịp.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao mini-batch giúp mô hình học nhanh hơn batch gradient descent trên dữ liệu lớn?
2. SGD mất gì khi mỗi lần chỉ xử lý một mẫu?
3. Vì sao trọng số của một số đo cũ lại giảm theo cấp số nhân?
4. Hiệu chỉnh độ lệch sửa vấn đề gì, và khi nào bạn có thể bỏ qua nó?

## 11. Câu hỏi ôn tập

### Câu 1

Tập huấn luyện có 6.400 mẫu, kích thước mini-batch là 64. Sau 5 epoch, tham số được cập nhật bao nhiêu lần?

A. 5  
B. 100  
C. 500  
D. 320  

**Đáp án:** C. **Giải thích:** Mỗi epoch có $6400 / 64 = 100$ lần cập nhật, 5 epoch là 500 lần. A là số lần cập nhật của batch gradient descent, B chỉ tính một epoch, D lấy $64 \cdot 5$ nên không phải số lô.

### Câu 2

Khi huấn luyện bằng mini-batch, chi phí đo trên từng lô lúc tăng lúc giảm nhưng xu hướng chung đi xuống. Cách hiểu nào hợp lý nhất?

A. Bình thường, vì mỗi lô chứa các mẫu khác nhau  
B. Lan truyền ngược chắc chắn đã bị cài đặt sai ở một lớp nào đó  
C. Learning rate chắc chắn quá nhỏ nên chi phí không thể giảm đều  
D. Mô hình đã quá khớp và cần dừng huấn luyện ngay lập tức  

**Đáp án:** A. **Giải thích:** Độ khó của các lô khác nhau nên chi phí dao động. B không suy ra được khi xu hướng vẫn giảm. C sai vì learning rate nhỏ không phải nguyên nhân của dao động này. D sai vì quá khớp được đánh giá qua khoảng cách giữa lỗi train và lỗi dev.

### Câu 3

Khi tăng $\beta$ từ 0,9 lên 0,98 trong trung bình trọng số mũ, đường thu được thay đổi thế nào?

A. Nhiễu hơn và bám sát số đo mới nhanh hơn trước  
B. Mượt hơn và đồng thời phản ứng nhanh hơn với số đo mới  
C. Nhiễu hơn vì số đo mới được gán trọng số lớn hơn trước  
D. Mượt hơn nhưng trễ hơn so với dữ liệu  

**Đáp án:** D. **Giải thích:** $\beta = 0{,}98$ tương ứng trung bình khoảng 50 giá trị, nên mượt và trễ. A và C mô tả việc giảm $\beta$. B sai vì độ mượt cao đi kèm phản ứng chậm.

### Câu 4

Những nhận định nào đúng về ba biến thể gradient descent? (chọn nhiều)

A. SGD cập nhật tham số sau mỗi mẫu nên đường đi rất nhiễu  
B. Batch gradient descent cho nhiều lần cập nhật nhất trong một epoch  
C. Mini-batch vừa vector hóa được vừa cập nhật trước khi hết epoch  
D. SGD tận dụng vectorization tốt hơn mini-batch cỡ 256  

**Đáp án:** A, C. **Giải thích:** SGD dùng một mẫu cho mỗi bước, còn mini-batch tính song song trong từng lô. B sai vì batch gradient descent chỉ cập nhật 1 lần mỗi epoch. D sai vì xử lý một mẫu thì gần như không có gì để tính song song.

### Câu 5

Đúng hay sai: Khi $t$ rất lớn, việc chia $v_t$ cho $1 - \beta^t$ (với $0 < \beta < 1$) gần như không làm thay đổi giá trị của $v_t$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi $t$ lớn, $\beta^t$ tiến về 0 nên mẫu số tiến về 1. Hiệu chỉnh chỉ đáng kể ở giai đoạn đầu.

### Câu 6

Cho $v_0 = 0$, $\beta = 0{,}5$, $\theta_1 = 8$, $\theta_2 = 12$ và $v_t = \beta v_{t-1} + (1-\beta)\theta_t$. Giá trị $v_2$ sau hiệu chỉnh độ lệch gần bằng bao nhiêu?

A. 8,00  
B. 10,67  
C. 10,00  
D. 16,00  

**Đáp án:** B. **Giải thích:** $v_1 = 4$, $v_2 = 0{,}5 \cdot 4 + 0{,}5 \cdot 12 = 8$, mẫu số là $1 - 0{,}25 = 0{,}75$, nên kết quả là $8 / 0{,}75 \approx 10{,}67$. A là giá trị chưa hiệu chỉnh, C là trung bình cộng đơn giản, D là kết quả khi chia nhầm cho $0{,}5$.

### Câu 7

Vì sao trên tập dữ liệu rất lớn, người ta thường không chọn kích thước mini-batch bằng 1 và cũng không chọn bằng toàn bộ số mẫu?

**Đáp án:** Kích thước 1 làm mất lợi thế vector hóa và khiến đường đi rất nhiễu. Kích thước bằng toàn bộ dữ liệu thì mỗi lần cập nhật phải duyệt hết tập huấn luyện nên rất chậm, vì vậy một kích thước ở giữa cân bằng được hai phía.

### Câu 8

Giả sử một phòng khám có tập huấn luyện gồm 1.500 mẫu dạng bảng, vừa đủ trong bộ nhớ. Cách chọn khởi đầu hợp lý nhất là gì?

A. Dùng SGD để mỗi mẫu đều được cập nhật riêng một lần  
B. Dùng mini-batch cỡ 2 vì 2 là lũy thừa nhỏ nhất dùng được  
C. Chờ thu đủ vài triệu mẫu rồi mới bắt đầu huấn luyện  
D. Dùng batch gradient descent trên cả tập  

**Đáp án:** D. **Giải thích:** Tập dưới 2.000 mẫu có thể xử lý trọn trong mỗi bước rất nhanh, lại có đường đi ổn định. A và B bỏ phí vectorization và gây nhiễu. C không cần thiết vì vẫn huấn luyện được trên tập nhỏ.

## 12. Tóm tắt kiến thức

- Mini-batch gradient descent cập nhật tham số sau mỗi lô nhỏ, nên một epoch có nhiều lần cập nhật.
- Batch ổn định nhưng chậm trên dữ liệu lớn; SGD cập nhật nhanh nhưng nhiễu và kém vector hóa; mini-batch nằm giữa.
- Dưới 2.000 mẫu dùng batch; lớn hơn thì thử 64 đến 512, ưu tiên lũy thừa của 2 và phải vừa bộ nhớ.
- Trung bình trọng số mũ là $v_t = \beta v_{t-1} + (1-\beta)\theta_t$, xấp xỉ trung bình $\frac{1}{1-\beta}$ giá trị gần nhất.
- $\beta$ lớn cho đường mượt nhưng trễ; $\beta$ nhỏ phản ứng nhanh nhưng nhiễu.
- Chia cho $1 - \beta^t$ để sửa độ lệch ở giai đoạn đầu do khởi tạo $v_0 = 0$.

## 13. Tài liệu tham khảo

- Ghi chú học khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu, phần thuật toán tối ưu.
- Nên tự đọc thêm: stochastic gradient descent, mini-batch size, exponential smoothing, exponentially weighted moving average, bias correction.

## 14. Bài học tiếp theo

Học tiếp bài [Momentum và RMSprop](./02-momentum-va-rmsprop.md). Hai thuật toán này dùng chính trung bình trọng số mũ để làm dịu dao động của gradient trên mini-batch.
