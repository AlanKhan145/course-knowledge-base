---
id: "dl2--14"
title: "Thực hành: cải thiện một mạng nơ-ron từng bước"
description: "Sau bài này bạn tự cải thiện được một mạng Keras theo quy trình có chẩn đoán bias/variance, mỗi lần thử một thay đổi và ghi nhật ký thí nghiệm."
order: 6
duration: 40
difficulty: intermediate
language: vi
tags: ["deep-learning", "regularization", "keras", "batch-normalization", "hyperparameter-tuning"]
objectives:
  - "Vận dụng Keras để dựng một mô hình cơ sở và đo lỗi train, lỗi dev của mô hình đó"
  - "Phân loại vấn đề của mô hình là bias hay variance và chọn kỹ thuật phù hợp"
  - "Thực hiện lần lượt L2, dropout, chuẩn hóa đầu vào, đổi optimizer và Batch Norm, mỗi lần một thay đổi"
  - "Thiết kế một đợt tìm siêu tham số ngẫu nhiên có ghi nhật ký thí nghiệm"
prerequisites:
  - "Bài trước: Framework học sâu và TensorFlow"
assessment: true
---

# Thực hành: cải thiện một mạng nơ-ron từng bước

> [!SUMMARY] Tóm tắt nhanh
> Bài này ghép các kỹ thuật của khóa thành một quy trình: dựng mô hình cơ sở, chẩn đoán, sửa đúng chỗ, ghi lại kết quả. Nhờ đó bạn biết thay đổi nào thật sự giúp ích thay vì thử may rủi.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Bạn đã biết từng công cụ riêng lẻ: L2, dropout, chuẩn hóa, Adam, Batch Norm, tìm siêu tham số. Khó khăn thực tế là chọn công cụ nào trước, và làm sao biết nó có tác dụng. Nếu bật năm thứ cùng lúc rồi thấy kết quả tốt hơn, bạn không biết nhờ thứ nào. Bài này dùng Keras trên bộ ảnh quần áo **Fashion-MNIST** (ảnh xám 28 × 28, 10 lớp) để đi từng bước. Đây là bài thực hành nối kiến thức của cả ba module trước khi ôn tập.

## 2. Mục tiêu học tập

- [ ] Dựng được mô hình cơ sở bằng Keras và đo lỗi train, lỗi dev.
- [ ] Phân biệt được bias cao với variance cao và chọn kỹ thuật phù hợp.
- [ ] Thêm được L2, dropout, chuẩn hóa đầu vào, Adam và Batch Norm, mỗi lần một thay đổi.
- [ ] Thiết kế được một đợt tìm siêu tham số ngẫu nhiên và ghi nhật ký thí nghiệm.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Framework học sâu và TensorFlow](./05-framework-hoc-sau-va-tensorflow.md). Bạn cần biết TensorFlow tự tính gradient, còn Keras cho sẵn các lớp và thuật toán tối ưu.

Hai khái niệm cần nhớ:

- **Tập dev** dùng để so sánh các lựa chọn. **Tập test** chỉ dùng để đánh giá lần cuối.
- **Lỗi** trong bài này là tỷ lệ phân loại sai, bằng $1 - \text{accuracy}$.

## 4. Thử đoán trước

1. Lỗi trên tập train thấp nhưng lỗi trên tập dev cao hơn hẳn. Bạn sẽ thử gì trước?
2. Khi chuẩn hóa tập dev, bạn lấy trung bình của tập train hay của chính tập dev?
3. Với 25 lần huấn luyện để tìm hai siêu tham số, lưới 5 × 5 và chọn ngẫu nhiên khác nhau ở đâu?

## 5. Kiến thức cốt lõi

### 5.1. Vòng lặp cải thiện

Mỗi vòng gồm: chạy, đo, chẩn đoán, đổi **một** thứ, ghi lại, rồi quyết định giữ hay bỏ.

```mermaid
flowchart TD
    A["Dựng mô hình cơ sở"] --> B["Đo lỗi train và lỗi dev"]
    B --> C{"Vấn đề chính là gì"}
    C -->|"Bias cao"| D["Tăng năng lực hoặc tối ưu tốt hơn"]
    C -->|"Variance cao"| E["Thêm dữ liệu hoặc chính quy hóa"]
    D --> F["Đổi một thứ và ghi nhật ký"]
    E --> F
    F --> B
    C -->|"Đã đạt mục tiêu"| G["Đánh giá trên tập test"]
```

### 5.2. Chẩn đoán bias và variance

Cần một mốc để so, gọi là **mức lỗi mục tiêu**, thường lấy từ lỗi của con người trên cùng bài toán. Khi đó:

- **Bias** (độ lệch) lộ ra ở khoảng cách giữa lỗi train và mức lỗi mục tiêu.
- **Variance** (phương sai) lộ ra ở khoảng cách giữa lỗi dev và lỗi train.

| Dấu hiệu | Chẩn đoán | Nên thử |
|---|---|---|
| Lỗi train cao hơn mục tiêu nhiều | Bias cao | Mạng lớn hơn, train lâu hơn, Adam, chuẩn hóa đầu vào, Batch Norm |
| Lỗi dev cao hơn lỗi train nhiều | Variance cao | Thêm dữ liệu, L2, dropout |
| Cả hai khoảng cách đều lớn | Cả hai | Xử lý bias trước, sau đó variance |
| Cả hai khoảng cách đều nhỏ | Đạt yêu cầu | Dừng và đánh giá trên tập test |

### 5.3. Chuẩn bị dữ liệu

Giữ lại 10 000 ảnh từ phần train làm tập dev. Mốc cơ sở chỉ chia điểm ảnh cho 255. Bản **chuẩn hóa đầu vào** trừ trung bình và chia độ lệch chuẩn, cả hai đều tính trên tập train.

```python
import numpy as np
import tensorflow as tf

(x_all, y_all), (x_test, y_test) = tf.keras.datasets.fashion_mnist.load_data()
x_all = x_all.reshape(-1, 784).astype("float32") / 255.0
x_test = x_test.reshape(-1, 784).astype("float32") / 255.0

order = np.random.default_rng(0).permutation(len(x_all))
train_idx, dev_idx = order[:-10000], order[-10000:]
x_train, y_train = x_all[train_idx], y_all[train_idx]
x_dev, y_dev = x_all[dev_idx], y_all[dev_idx]

mu = x_train.mean(axis=0)
sigma = x_train.std(axis=0) + 1e-8
```

Keras xếp dữ liệu theo dạng (m, n_x), mỗi hàng là một mẫu. Ký hiệu toán của khóa dùng $X$ có hình $(n_x, m)$, tức là chuyển vị.

### 5.4. Một hàm dựng mô hình cho mọi thí nghiệm

Thay vì chép mã cho từng lần thử, viết một hàm có các công tắc bật tắt.

```python
def build_model(units, l2, dropout, batch_norm):
    reg = tf.keras.regularizers.l2(l2) if l2 > 0 else None
    model = tf.keras.Sequential([tf.keras.Input(shape=(784,))])
    for _ in range(2):  # hai lớp ẩn
        model.add(tf.keras.layers.Dense(
            units, use_bias=not batch_norm, kernel_regularizer=reg))
        if batch_norm:
            model.add(tf.keras.layers.BatchNormalization())
        model.add(tf.keras.layers.Activation("relu"))
        if dropout > 0:
            model.add(tf.keras.layers.Dropout(dropout))
    model.add(tf.keras.layers.Dense(10, activation="softmax",
                                    kernel_regularizer=reg))
    return model
```

Khi bật **Batch Norm**, lớp nằm giữa $Z^{[l]}$ và hàm kích hoạt. Hệ số chệch $b^{[l]}$ được bỏ vì tham số dịch chuyển $\beta$ của Batch Norm đã làm việc đó.

### 5.5. Chạy thí nghiệm và ghi nhật ký

**Nhật ký thí nghiệm** là bảng lưu cấu hình và kết quả của mọi lần chạy, kể cả lần thất bại.

```python
import csv, os

def run(name, cfg, epochs=10, path="experiments.csv"):
    tf.keras.utils.set_random_seed(cfg["seed"])
    xtr, xdv = x_train, x_dev
    if cfg["standardize"]:
        xtr, xdv = (x_train - mu) / sigma, (x_dev - mu) / sigma
    model = build_model(cfg["units"], cfg["l2"], cfg["dropout"], cfg["bn"])
    opt_class = {"sgd": tf.keras.optimizers.SGD,
                 "adam": tf.keras.optimizers.Adam}[cfg["opt"]]
    model.compile(optimizer=opt_class(learning_rate=cfg["lr"]),
                  loss="sparse_categorical_crossentropy",
                  metrics=["accuracy"])
    model.fit(xtr, y_train, batch_size=cfg["batch_size"],
              epochs=epochs, verbose=0)
    train_acc = model.evaluate(xtr, y_train, verbose=0)[1]
    dev_acc = model.evaluate(xdv, y_dev, verbose=0)[1]
    row = {"name": name, **cfg, "epochs": epochs,
           "train_error": 1 - train_acc, "dev_error": 1 - dev_acc}
    is_new = not os.path.exists(path)
    with open(path, "a", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(row))
        if is_new:
            writer.writeheader()
        writer.writerow(row)
    return row
```

### 5.6. Lộ trình từng bước

`BASE` là mô hình cơ sở: SGD, không chính quy hóa, không Batch Norm.

```python
BASE = {"units": 128, "l2": 0.0, "dropout": 0.0, "bn": False,
        "standardize": False, "opt": "sgd", "lr": 0.01,
        "batch_size": 128, "seed": 1}

steps = {
    "E0_co_so": {},
    "E1_l2": {"l2": 1e-4},
    "E2_dropout": {"dropout": 0.2},
    "E3_chuan_hoa": {"standardize": True},
    "E4_adam": {"standardize": True, "opt": "adam", "lr": 1e-3},
    "E5_batch_norm": {"standardize": True, "opt": "adam", "lr": 1e-3,
                      "bn": True},
}

for name, change in steps.items():
    result = run(name, {**BASE, **change})
    print(name, result["train_error"], result["dev_error"])
```

E1 và E2 mỗi cái chỉ khác E0 một điểm. E3 đến E5 xếp chồng, mỗi bước thêm đúng một ý vào bước liền trước. Riêng E4 đổi optimizer kèm learning rate, vì mỗi thuật toán cần thang learning rate riêng. Kết quả phụ thuộc phiên bản thư viện và phần cứng, nên hãy đọc số trên máy của bạn.

## 6. Giải thích chi tiết

### Vì sao thứ tự nên theo chẩn đoán

Lộ trình E0 đến E5 đi theo thứ tự để bạn làm quen từng công cụ. Trong dự án thật, chẩn đoán quyết định bước kế tiếp. Nếu E0 có bias cao, L2 và dropout ở E1, E2 khó giúp được, thậm chí làm lỗi train tăng. Riêng chuẩn hóa đầu vào rẻ và ít rủi ro, nên thường được làm ngay từ đầu.

Sau E5, hãy chẩn đoán lại. Nếu variance cao, bật lại L2 hoặc dropout trên cấu hình E5 và đo tiếp. Một kỹ thuật không có ích ở mô hình cơ sở vẫn có thể có ích khi mô hình đã khớp dữ liệu tốt hơn.

### Vì sao đo lỗi train bằng evaluate

Con số Keras in ra trong lúc `fit` là trung bình trên cả epoch, khi trọng số còn đang thay đổi và dropout đang bật. `evaluate` chạy ở chế độ suy luận: dropout tắt, Batch Norm dùng trung bình động của $\mu$ và $\sigma^2$. Vì vậy lỗi train và lỗi dev đo cùng một cách và so được với nhau. Khi có L2, giá trị loss còn cộng thêm phần phạt, nên so các thí nghiệm bằng lỗi phân loại sẽ công bằng hơn.

> [!WARNING] Hai tham số dễ hiểu nhầm
> `Dropout(0.2)` nghĩa là tắt 20% đơn vị, tương ứng keep_prob bằng 0.8. `l2(x)` của Keras cộng $x \sum w^2$ vào loss, không tự chia cho $2m$. Muốn khớp công thức $\frac{\lambda}{2m}\sum w^2$ thì đặt $x = \frac{\lambda}{2m}$.

### Chênh lệch nhỏ có thể chỉ là nhiễu

Khởi tạo trọng số, thứ tự mini-batch và dropout đều ngẫu nhiên. Hai seed khác nhau cho hai kết quả hơi khác nhau dù cấu hình giống hệt. Nếu mức cải thiện nhỏ hơn độ dao động giữa các seed, chưa nên kết luận là thay đổi đó có ích.

> [!TIP] Ghi giả thuyết trước khi chạy
> Viết một câu trước mỗi lần chạy, ví dụ "dropout sẽ thu hẹp khoảng cách giữa dev và train". Sau khi chạy, bạn biết mình đoán đúng hay sai, và hiểu mô hình hơn là chỉ nhìn con số.

Mẫu nhật ký đọc được bằng mắt, đi kèm file CSV:

| Mã | Thay đổi duy nhất | Giả thuyết | Lỗi train và dev | Quyết định |
|---|---|---|---|---|
| E0 | Mốc cơ sở | Chưa có | Ghi sau khi chạy | Làm mốc |
| E3 | Chuẩn hóa đầu vào | Lỗi train giảm nhanh hơn | Ghi sau khi chạy | Giữ hoặc bỏ |

### Tìm siêu tham số ngẫu nhiên

Khi cấu trúc đã ổn, tìm đồng thời nhiều siêu tham số. Chọn ngẫu nhiên tốt hơn lưới vì bạn không biết trước cái nào quan trọng. Learning rate và hệ số L2 trải qua nhiều bậc độ lớn, nên lấy mẫu theo **thang logarit**: chọn số mũ $r$ đều, rồi lấy $10^r$.

```python
rng = np.random.default_rng(42)

for trial in range(20):
    cfg = {**BASE, "standardize": True, "bn": True, "opt": "adam",
           "lr": float(10 ** rng.uniform(-4, -2)),
           "l2": float(10 ** rng.uniform(-6, -3)),
           "dropout": float(rng.uniform(0.0, 0.5)),
           "units": int(rng.integers(64, 257)),
           "batch_size": int(rng.choice([64, 128, 256]))}
    run(f"R{trial:02d}", cfg, epochs=5)
```

Đây là giai đoạn **thô**. Sau đó xem vài cấu hình có lỗi dev thấp nhất, thu hẹp khoảng quanh chúng và lấy mẫu dày hơn (giai đoạn **tinh**). Nếu máy yếu, giảm số lần thử, hoặc theo sát một mô hình và chỉnh dần (kiểu "panda"). Nếu đủ tài nguyên, huấn luyện nhiều mô hình song song (kiểu "caviar").

> [!WARNING] Đừng chỉnh theo tập test
> Mọi so sánh và lựa chọn đều dựa trên tập dev. Nếu chọn cấu hình theo lỗi test, con số test không còn phản ánh khả năng trên dữ liệu mới.

### Giới hạn của quy trình

Thử nhiều lần trên cùng một tập dev cũng làm bạn khớp dần vào tập đó. Đổi từng thứ một thì dễ hiểu, nhưng có thể bỏ sót tương tác giữa các siêu tham số, và tìm ngẫu nhiên giúp bù phần này. Mạng toàn kết nối cũng không tận dụng cấu trúc không gian của ảnh, nên chỉnh siêu tham số mãi vẫn có trần.

## 7. Ví dụ minh họa

Giả sử bạn làm mức lỗi mục tiêu là 5%. Các con số dưới đây là giả định để luyện đọc, không phải kết quả chạy của đoạn mã trên.

| Lần chạy | Lỗi train | Lỗi dev |
|---|---|---|
| Mô hình cơ sở | 15% | 16% |
| Sau khi chuẩn hóa và dùng Adam | 6% | 13% |
| Thêm dropout | 7% | 10% |

**Bước 1.** Mô hình cơ sở: khoảng cách bias là $15 - 5 = 10$ điểm phần trăm, khoảng cách variance là $16 - 15 = 1$ điểm (tính tay). Bias là vấn đề chính. Chưa thêm chính quy hóa, mà tăng khả năng khớp dữ liệu.

**Bước 2.** Sau chuẩn hóa và Adam: bias còn $6 - 5 = 1$ điểm, variance là $13 - 6 = 7$ điểm (tính tay). Vấn đề đã chuyển sang variance. Lúc này dropout là lựa chọn hợp lý.

**Bước 3.** Thêm dropout: lỗi train tăng từ 6% lên 7%, lỗi dev giảm từ 13% xuống 10%. Lỗi train tăng nhẹ là bình thường khi chính quy hóa. Giữ thay đổi vì lỗi dev giảm. Variance còn 3 điểm, lớn hơn bias 2 điểm (tính tay), nên bước sau có thể thử thêm dữ liệu, L2 hoặc tỷ lệ dropout khác.

## 8. Thực hành

**Đề bài.** Sau khi chạy E0 đến E5, chọn cấu hình tốt nhất. Thêm một thí nghiệm **learning rate decay** (giảm dần learning rate) lên cấu hình đó. Chạy cả bản có và không có decay với ba seed, rồi quyết định giữ hay bỏ. Cuối cùng đánh giá trên tập test đúng một lần.

- [ ] Viết giả thuyết vào nhật ký trước khi chạy.
- [ ] Chỉ thay đổi learning rate, giữ nguyên mọi thứ khác.
- [ ] So lỗi dev trung bình của ba seed và xem độ dao động.
- [ ] Ghi quyết định kèm lý do.
- [ ] Không dùng tập test để chọn cấu hình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đoạn mã giả sử cấu hình tốt nhất của bạn là E5. Nếu máy bạn cho kết quả khác, hãy sửa `BEST`.

```python
BEST = {**BASE, "standardize": True, "bn": True,
        "opt": "adam", "lr": 1e-3}
steps_per_epoch = int(np.ceil(len(x_train) / BEST["batch_size"]))

for seed in [1, 2, 3]:
    schedule = tf.keras.optimizers.schedules.ExponentialDecay(
        initial_learning_rate=1e-3,
        decay_steps=steps_per_epoch,
        decay_rate=0.9)
    run(f"co_dinh_s{seed}", {**BEST, "seed": seed},
        path="decay.csv")
    run(f"decay_s{seed}", {**BEST, "seed": seed, "lr": schedule},
        path="decay.csv")
```

Cách quyết định: tính trung bình lỗi dev của mỗi nhóm. Giữ decay nếu mức giảm rõ ràng lớn hơn độ chênh giữa các seed trong cùng một nhóm. Nếu không, chọn learning rate cố định vì đơn giản hơn. Trong file CSV, cột `lr` của bản decay chỉ hiện tên đối tượng lịch, nên hãy ghi thêm `decay_rate` vào nhật ký.

Khi đã chốt cấu hình, huấn luyện lại rồi gọi `evaluate` trên `(x_test - mu) / sigma` và `y_test` một lần. Nếu lỗi test cao hơn lỗi dev nhiều, có thể bạn đã khớp quá vào tập dev.

</details>

## 9. Những lỗi thường gặp

- **Nhầm variance cao với bias cao** — đừng chỉ nhìn lỗi dev. So lỗi train với mức mục tiêu trước, rồi mới so lỗi dev với lỗi train.
- **Nhầm thống kê của tập train với thống kê của từng tập** — `mu` và `sigma` chỉ tính trên train, sau đó dùng nguyên cho dev và test.
- **Nhầm tỷ lệ dropout với keep_prob** — tham số của `Dropout` là phần bị tắt, không phải phần được giữ.
- **Nhầm cải thiện thật với may mắn** — một lần chạy tốt hơn một chút chưa đủ. Chạy thêm vài seed rồi mới kết luận.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài:

1. Vì sao mỗi thí nghiệm nên chỉ đổi một thứ?
2. Làm sao từ lỗi train và lỗi dev suy ra bước tiếp theo?
3. Batch Norm và chuẩn hóa đầu vào giống và khác nhau ở đâu?
4. Nhật ký thí nghiệm của bạn cần những cột nào để người khác chạy lại được?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một mô hình có lỗi train 14%, lỗi dev 15%, trong khi mức lỗi mục tiêu là 3%. Bước nào nên thử trước?

A. Tăng tỷ lệ dropout để thu hẹp khoảng cách giữa lỗi dev và lỗi train  
B. Dùng mạng lớn hơn hoặc tối ưu tốt hơn để giảm lỗi train  
C. Thu thập thêm dữ liệu cùng loại để mô hình bớt học thuộc tập train  
D. Tăng hệ số L2 để các trọng số của mạng nhỏ lại đáng kể  

**Đáp án:** B. **Giải thích:** Lỗi train cách mục tiêu 11 điểm, còn dev chỉ cách train 1 điểm, nên đây là bias cao. A, C và D đều nhằm giảm variance, không giải quyết vấn đề chính.

### Câu 2

Khi chuẩn hóa đầu vào, tập dev nên được xử lý thế nào?

A. Trừ trung bình và chia độ lệch chuẩn tính riêng trên tập dev  
B. Tính trung bình và độ lệch chuẩn trên gộp cả ba tập train, dev, test  
C. Giữ nguyên, vì chỉ tập train mới cần chuẩn hóa để hội tụ nhanh  
D. Dùng trung bình và độ lệch chuẩn đã tính trên tập train  

**Đáp án:** D. **Giải thích:** Mọi tập phải qua cùng một phép biến đổi mà mô hình đã học. A tạo phép biến đổi khác nhau giữa các tập. B để thông tin từ dev và test lọt vào huấn luyện. C khiến đầu vào lúc đánh giá khác thang với lúc train.

### Câu 3

Trong Keras, lớp `Dropout(0.3)` làm gì khi huấn luyện?

A. Tắt ngẫu nhiên khoảng 30% đơn vị đầu vào của lớp  
B. Giữ lại ngẫu nhiên khoảng 30% đơn vị đầu vào và tắt phần còn lại  
C. Nhân mọi trọng số của lớp liền trước với 0.3 sau mỗi bước cập nhật  
D. Tắt đúng 30% số mẫu trong mini-batch khỏi phép tính gradient  

**Đáp án:** A. **Giải thích:** Tham số của `Dropout` là tỷ lệ bị tắt, tương ứng keep_prob bằng 0.7. B đảo ngược ý nghĩa. C mô tả việc co trọng số, không phải dropout. D sai vì dropout tắt đơn vị, không bỏ mẫu.

### Câu 4

Những việc nào giúp kết quả thí nghiệm đáng tin và chạy lại được? (chọn nhiều)

A. Ghi lại cấu hình, seed và số epoch của mỗi lần chạy  
B. Chỉ lưu lần chạy tốt nhất và xóa các lần thất bại cho gọn  
C. Chạy vài seed khi mức chênh lệch giữa hai cấu hình rất nhỏ  
D. Chọn cấu hình cuối cùng theo lần chạy có lỗi test thấp nhất  

**Đáp án:** A, C. **Giải thích:** A cho phép lặp lại thí nghiệm, C giúp tách cải thiện thật khỏi nhiễu ngẫu nhiên. B làm mất thông tin về những hướng đã thử. D biến tập test thành tập dev, khiến ước lượng cuối cùng lạc quan quá mức.

### Câu 5

Đúng hay sai: khi gọi `model.evaluate`, lớp Batch Norm của Keras tính trung bình và phương sai từ chính lô dữ liệu đang được đánh giá.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ở chế độ suy luận, Batch Norm dùng trung bình động của trung bình và phương sai đã tích lũy khi huấn luyện. Nhờ vậy dự đoán cho một mẫu không phụ thuộc các mẫu khác trong lô.

### Câu 6

Công thức chính quy hóa là $\frac{\lambda}{2m}\sum w^2$ với $\lambda = 10$ và $m = 50000$. Cần truyền giá trị nào vào `tf.keras.regularizers.l2`?

A. 10  
B. 0.0002  
C. 0.0001  
D. 0.00001  

**Đáp án:** C. **Giải thích:** Keras cộng $x \sum w^2$, nên $x = \frac{10}{2 \times 50000} = 0.0001$. A bỏ qua phép chia cho $2m$. B là kết quả khi chia cho $m$ thay vì $2m$. D nhỏ hơn giá trị đúng mười lần.

### Câu 7

Vì sao với cùng 25 lần huấn luyện, tìm ngẫu nhiên thường hiệu quả hơn lưới 5 × 5 khi chỉnh learning rate và epsilon của Adam?

**Đáp án:** Lưới chỉ thử 5 giá trị learning rate khác nhau, còn tìm ngẫu nhiên thử gần như 25 giá trị khác nhau. Vì learning rate ảnh hưởng mạnh hơn epsilon rất nhiều, thử được nhiều giá trị learning rate hơn sẽ tăng khả năng tìm ra vùng tốt.

## 12. Tóm tắt kiến thức

- Bắt đầu bằng mô hình cơ sở đơn giản, đo lỗi train và lỗi dev trước khi sửa gì.
- Bias cao thì tăng năng lực hoặc cải thiện tối ưu. Variance cao thì thêm dữ liệu hoặc chính quy hóa.
- Mỗi thí nghiệm đổi một ý, ghi giả thuyết, cấu hình, kết quả và quyết định.
- Thống kê chuẩn hóa lấy từ tập train. Lỗi được đo ở chế độ suy luận.
- Tìm siêu tham số bằng lấy mẫu ngẫu nhiên, dùng thang logarit cho learning rate và L2, đi từ thô đến tinh.
- Chọn cấu hình bằng tập dev, chỉ đụng tập test ở bước cuối.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 2: Cải thiện mạng nơ-ron sâu.
- Nên tự đọc thêm: tài liệu Keras về Sequential, BatchNormalization, Dropout, regularizers và learning rate schedules; khái niệm random search, ablation study (bỏ từng thành phần để đo đóng góp) và khả năng tái lập thí nghiệm.

## 14. Bài học tiếp theo

Học tiếp [Ôn tập: Siêu tham số, Batch Norm và framework](./07-on-tap-sieu-tham-so-batch-norm-va-framework.md) để kiểm tra lại các ý của module bằng câu hỏi tổng hợp trước khi áp dụng vào dự án của bạn.
