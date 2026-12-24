---
id: "dl5--03"
title: "Mô hình ngôn ngữ và sinh chuỗi"
description: "Sau bài này bạn huấn luyện được (về mặt ý tưởng) một mô hình ngôn ngữ bằng RNN, tính xác suất một câu và lấy mẫu để sinh chuỗi mới."
order: 3
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "language-model", "sampling", "tokenization"]
objectives:
  - "Giải thích mô hình ngôn ngữ ước tính xác suất của một câu như thế nào và dùng vào việc gì"
  - "Mô tả dữ liệu vào, đầu ra và hàm mất mát khi huấn luyện mô hình ngôn ngữ bằng RNN"
  - "Vận dụng quy trình lấy mẫu để sinh chuỗi, gồm cả điều kiện dừng và cách xử lý token UNK"
  - "So sánh mô hình ngôn ngữ cấp từ với mô hình cấp ký tự"
prerequisites:
  - "Bài trước: RNN và các kiểu kiến trúc vào ra"
assessment: true
---

# Mô hình ngôn ngữ và sinh chuỗi

> [!SUMMARY] Tóm tắt nhanh
> Mô hình ngôn ngữ cho biết một câu "có khả năng xuất hiện" đến mức nào, bằng cách dự đoán từng từ dựa trên các từ đứng trước. Huấn luyện xong, chính mô hình đó có thể sinh ra văn bản mới.

## 1. Tổng quan

**Language model** (mô hình ngôn ngữ) là một trong những bài toán quan trọng nhất của **NLP** (xử lý ngôn ngữ tự nhiên). Nó trả lời hai câu hỏi liên quan chặt với nhau: từ tiếp theo có thể là gì, và cả câu này có khả năng xuất hiện bao nhiêu. Nhận dạng giọng nói, dịch máy và tạo văn bản tự động đều cần câu trả lời đó. Bài này dùng **RNN** (Recurrent Neural Network, mạng nơ-ron hồi quy) để xây mô hình ngôn ngữ, sau đó dùng mô hình đã huấn luyện để sinh chuỗi.

## 2. Mục tiêu học tập

- [ ] Giải thích mô hình ngôn ngữ ước tính xác suất của một câu như thế nào và dùng vào việc gì.
- [ ] Mô tả dữ liệu vào, đầu ra và hàm mất mát khi huấn luyện mô hình ngôn ngữ bằng RNN.
- [ ] Vận dụng quy trình lấy mẫu để sinh chuỗi, gồm cả điều kiện dừng và cách xử lý token UNK.
- [ ] So sánh mô hình ngôn ngữ cấp từ với mô hình cấp ký tự.

## 3. Kiến thức cần chuẩn bị

Bài trước: [RNN và các kiểu kiến trúc vào ra](./02-rnn-va-cac-kieu-kien-truc-vao-ra.md).

Hai ý cần nhớ:

- RNN đọc chuỗi theo từng bước. Trạng thái ẩn $a^{\langle t\rangle}$ tóm tắt những gì đã thấy, được tính từ $a^{\langle t-1\rangle}$ và đầu vào $x^{\langle t\rangle}$, với cùng một bộ trọng số ở mọi bước.
- **Softmax** biến một vector điểm số thành phân phối xác suất: mọi phần tử không âm và tổng bằng 1.

## 4. Thử đoán trước

1. Máy nghe được một đoạn âm thanh có thể là "pear salad" hoặc "pair salad". Hai cách viết đọc giống nhau, vậy máy dựa vào đâu để chọn?
2. Một mô hình chỉ được dạy đoán từ tiếp theo. Làm sao dùng nó để viết ra cả một câu mới?
3. Nếu mô hình làm việc với từng chữ cái thay vì từng từ, bạn được gì và mất gì?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình ngôn ngữ là mô hình xác suất

Mô hình ngôn ngữ gán xác suất cho một chuỗi từ $P(y^{\langle 1\rangle}, y^{\langle 2\rangle}, \ldots, y^{\langle T_y\rangle})$. Câu nào tự nhiên, đúng ngữ cảnh hơn thì được xác suất cao hơn.

Ví dụ trong nhận dạng giọng nói: người nói đọc câu "The apple and pear salad was delicious." Hệ thống có hai cách hiểu nghe giống hệt nhau, và tính xác suất cho từng cách:

| Câu ứng viên | Xác suất |
|---|---|
| The apple and pair salad. | $3{,}2 \times 10^{-13}$ |
| The apple and pear salad. | $5{,}7 \times 10^{-10}$ |

Xác suất của câu thứ hai lớn gấp hơn một nghìn lần (tính tay: khoảng 1.800 lần), nên hệ thống chọn "pear" (quả lê) thay vì "pair" (cặp đôi). Cả hai con số đều rất nhỏ. Điều đó bình thường, vì có vô số câu khác nhau cùng chia nhau tổng xác suất. Cái cần quan tâm là so sánh giữa các ứng viên.

Ba ứng dụng tiêu biểu:

- **Nhận dạng giọng nói**: chọn câu hợp lý trong các câu nghe giống nhau.
- **Dịch máy**: ưu tiên bản dịch đọc tự nhiên trong ngôn ngữ đích.
- **Tạo văn bản tự động**: sinh từng từ theo xác suất.

### 5.2. Chuẩn bị dữ liệu: corpus và tokenization

Để huấn luyện, ta cần một **corpus** (kho văn bản lớn). Lấy một câu trong đó: "Cats average 15 hours of sleep a day."

**Tokenization** (tách token) là chia câu thành các đơn vị nhỏ gọi là **token**, ở đây mỗi từ là một token. Sau đó:

1. Lập **vocabulary** (từ điển), tức danh sách các token mà mô hình biết.
2. Ánh xạ mỗi token thành **chỉ số** trong từ điển.
3. Biểu diễn chỉ số đó bằng **vector one-hot**: vector dài bằng kích thước từ điển, toàn số 0 trừ một số 1 tại vị trí của token.

Ta thêm hai token đặc biệt:

- `<EOS>` (End of Sentence): đánh dấu hết câu, giúp mô hình học được khi nào nên dừng.
- `<UNK>` (Unknown Word): thay cho mọi từ không có trong từ điển.

Nếu bỏ dấu chấm cuối câu, ví dụ trên thành 9 token: `Cats`, `average`, `15`, `hours`, `of`, `sleep`, `a`, `day`, `<EOS>`. Có giữ dấu câu làm token riêng hay không là lựa chọn khi thiết kế.

### 5.3. RNN dự đoán từ tiếp theo

Ở mỗi bước $t$, mạng tính:

$$a^{\langle t\rangle} = \tanh\left(W_{aa}a^{\langle t-1\rangle} + W_{ax}x^{\langle t\rangle} + b_a\right)$$

$$\hat y^{\langle t\rangle} = \text{softmax}\left(W_{ya}a^{\langle t\rangle} + b_y\right)$$

Đầu ra $\hat y^{\langle t\rangle}$ là vector xác suất trên toàn bộ từ điển. Bước đầu tiên chưa có từ nào, nên $x^{\langle 1\rangle} = 0$ và $a^{\langle 0\rangle} = 0$. Từ bước thứ hai, đầu vào là **từ thật** đứng ngay trước: $x^{\langle t\rangle} = y^{\langle t-1\rangle}$.

| Bước | Đầu vào | Mô hình ước tính | Từ thật cần đoán |
|---|---|---|---|
| 1 | vector 0 | $P(\text{từ đầu tiên})$ | Cats |
| 2 | Cats | $P(\cdot \mid \text{Cats})$ | average |
| 3 | average | $P(\cdot \mid \text{Cats, average})$ | 15 |
| 9 | day | $P(\cdot \mid \text{8 từ trước đó})$ | `<EOS>` |

Ở bước 3, đầu vào trực tiếp chỉ là "average", nhưng thông tin về "Cats" vẫn được mang theo qua $a^{\langle 2\rangle}$.

### 5.4. Hàm mất mát và huấn luyện

Mỗi bước là một bài phân loại nhiều lớp, số lớp bằng kích thước từ điển. Ta dùng **softmax cross-entropy loss**:

$$L^{\langle t\rangle} = -\sum_{i} y_i^{\langle t\rangle} \log \hat y_i^{\langle t\rangle}, \qquad L = \sum_{t=1}^{T_y} L^{\langle t\rangle}$$

Chỉ số $i$ chạy trên các từ trong từ điển. Vì $y^{\langle t\rangle}$ là one-hot, tổng chỉ còn một số hạng: trừ log của xác suất mà mô hình gán cho từ đúng. Gán xác suất càng cao cho từ đúng thì mất mát càng nhỏ.

Gradient được tính bằng **BPTT** (Backpropagation Through Time, lan truyền ngược qua thời gian), rồi trọng số được cập nhật bằng gradient descent hoặc **Adam**.

### 5.5. Xác suất của cả một câu

Xác suất của câu được tách thành tích các xác suất có điều kiện, gọi là quy tắc chuỗi:

$$P(y^{\langle 1\rangle}, \ldots, y^{\langle T_y\rangle}) = \prod_{t=1}^{T_y} P\left(y^{\langle t\rangle} \mid y^{\langle 1\rangle}, \ldots, y^{\langle t-1\rangle}\right)$$

Theo tài liệu khóa học, giả sử $P(\text{Cats}) = 0{,}02$, $P(\text{average} \mid \text{Cats}) = 0{,}08$ và $P(\text{15} \mid \text{Cats, average}) = 0{,}15$. Xác suất của ba từ đầu là:

$$0{,}02 \times 0{,}08 \times 0{,}15 = 0{,}00024$$

Muốn có xác suất cả câu, ta nhân tiếp các thừa số còn lại, kể cả xác suất của `<EOS>`.

### 5.6. Lấy mẫu chuỗi mới

Mô hình chuỗi đã ước tính xác suất của mọi chuỗi từ. **Sampling** (lấy mẫu) là rút ra chuỗi mới theo phân phối đó, một cách trực tiếp để xem mô hình đã học được gì.

1. Đặt $x^{\langle 1\rangle} = 0$, $a^{\langle 0\rangle} = 0$.
2. Softmax cho xác suất của mọi từ trong từ điển.
3. Rút ngẫu nhiên một từ theo đúng các xác suất đó, chẳng hạn bằng `np.random.choice`.
4. Đưa từ vừa rút, ký hiệu $\hat y^{\langle 1\rangle}$, làm đầu vào $x^{\langle 2\rangle}$.
5. Lặp lại cho tới khi gặp điều kiện dừng.

```mermaid
flowchart TD
    A["Khởi tạo đầu vào 0 và trạng thái 0"] --> B["RNN tính xác suất softmax"]
    B --> C["Rút ngẫu nhiên một từ"]
    C --> D{"Là EOS hoặc đã đủ độ dài"}
    D -->|"Chưa"| E["Đưa từ vừa rút làm đầu vào kế tiếp"]
    E --> B
    D -->|"Rồi"| F["Trả về chuỗi"]
```

Có hai cách dừng:

- **Gặp `<EOS>`**: mô hình tự kết thúc câu.
- **Giới hạn độ dài**: đặt số từ tối đa, ví dụ 20 hoặc 100. Cách này cần khi mô hình không được huấn luyện với `<EOS>`, và cũng là chốt an toàn khi `<EOS>` mãi không được rút ra.

Nếu rút phải `<UNK>`, bạn có hai lựa chọn: bỏ đi và lấy mẫu lại cho tới khi được một từ hợp lệ, hoặc giữ nguyên nếu nó không ảnh hưởng đáng kể đến kết quả bạn cần.

### 5.7. Cấp từ hay cấp ký tự

**Word-level language model** (mô hình cấp từ) dùng từ làm token. **Character-level language model** (mô hình cấp ký tự) dùng chữ cái, dấu cách, dấu câu và chữ số làm token.

| Tiêu chí | Cấp từ | Cấp ký tự |
|---|---|---|
| Từ mới, từ hiếm | Phải thay bằng `<UNK>` | Ghép được từ chưa từng gặp, không cần `<UNK>` cho từ mới |
| Độ dài chuỗi của cùng một câu | Ngắn | Dài hơn nhiều |
| Quan hệ xa trong câu | Nắm tốt hơn, văn bản thường có nghĩa hơn | Khó nắm hơn |
| Chi phí huấn luyện và sinh | Ít bước hơn, thường nhanh hơn | Nhiều bước hơn, tốn tính toán hơn |

## 6. Giải thích chi tiết

### Vì sao đoán từ tiếp theo lại cho ra xác suất cả câu

Quy tắc chuỗi là một đẳng thức của xác suất, không phải phép xấp xỉ. Phần xấp xỉ nằm ở chỗ mạng ước tính từng thừa số. Một mạng đoán tốt từ kế tiếp ở mọi vị trí thì tự động chấm điểm được cả câu. Nhãn huấn luyện lại chính là văn bản, nên không cần người gán nhãn.

Khi tính bằng máy, nhân nhiều số nhỏ dễ gây **underflow** (kết quả bị làm tròn thành 0). Vì vậy người ta cộng các log xác suất. Tổng mất mát $L$ của một câu đúng bằng $-\log P(\text{câu})$, nên giảm mất mát cũng là tăng xác suất mô hình gán cho văn bản thật.

> [!TIP] Mẹo so sánh câu
> Câu dài có nhiều thừa số nhỏ hơn 1 nên xác suất thường thấp hơn câu ngắn. Khi so các câu dài ngắn khác nhau, hãy xét thêm log xác suất trung bình trên mỗi token.

### Huấn luyện khác lấy mẫu ở đâu

Khi huấn luyện, đầu vào ở bước $t$ luôn là từ thật $y^{\langle t-1\rangle}$, kể cả khi mô hình vừa đoán sai. Khi lấy mẫu không có từ thật, nên đầu vào là từ mô hình vừa rút. Lúc này trọng số được giữ cố định.

Vì sao phải rút ngẫu nhiên mà không luôn lấy từ có xác suất cao nhất? Vì từ cùng một điểm xuất phát, cách chọn cao nhất luôn cho đúng một chuỗi, và chuỗi đó dễ lặp đi lặp lại. Rút theo phân phối cho ra nhiều câu khác nhau: từ có xác suất 0,3 được chọn trong khoảng 30% số lần.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Khi lấy mẫu chuẩn, từ được rút từ toàn bộ phân phối softmax, không chỉ từ nhóm có xác suất cao nhất (giới hạn vào nhóm đó là một biến thể, gọi là top-k sampling).
> Hàm mất mát đúng là $-\sum_i y_i \log \hat y_i$, trong đó $y_i$ là nhãn one-hot.
> Tích $0{,}00024$ mới là xác suất của ba từ đầu, chưa phải cả câu.
> Tỉ số giữa hai câu "pear" và "pair" là khoảng 1.800 lần, không chỉ 1000 lần.

### Giới hạn của mỗi loại token

Mô hình cấp từ huấn luyện nhanh hơn chủ yếu vì mỗi câu chỉ có ít token, tức ít bước thời gian. Nhưng từ điển của nó lớn hơn nhiều, nên lớp softmax ở mỗi bước lại nặng hơn. Mô hình cấp ký tự thì ngược lại: từ điển nhỏ, chuỗi dài.

Mô hình cấp từ vẫn phổ biến hơn trong phạm vi các mô hình RNN của khóa học. Cấp ký tự có lợi khi văn bản chứa nhiều từ mới, như ngôn ngữ phi chuẩn hoặc ngôn ngữ hiếm, hay các lĩnh vực có từ vựng đặc biệt như y khoa, kỹ thuật, ngôn ngữ học tính toán. Phần cứng mạnh hơn cũng khiến việc thử cấp ký tự khả thi hơn.

> [!NOTE] Cách làm ở giữa
> Nhiều hệ thống hiện đại dùng **subword tokenization** (tách theo mảnh từ): từ phổ biến giữ nguyên, từ hiếm được ghép từ các mảnh nhỏ. Cách này giảm mạnh số token không xác định mà chuỗi không dài như cấp ký tự.

> [!WARNING] Văn bản sinh ra
> Xác suất cao nghĩa là giống văn bản đã học, không bảo đảm đúng sự thật. Mô hình cũng lặp lại phong cách và thiên lệch có trong corpus. Đừng dùng câu sinh ra như một nguồn thông tin.

Một giới hạn khác: RNN cơ bản khó giữ thông tin qua nhiều bước, ví dụ chủ ngữ số nhiều ở đầu câu quyết định dạng động từ ở tận cuối câu.

## 7. Ví dụ minh họa

Ví dụ minh họa: từ điển chỉ có 5 token là `mèo`, `chó`, `ngủ`, `<EOS>`, `<UNK>`. Các xác suất dưới đây do ta tự đặt để tính tay.

**Phần A: chấm điểm câu "mèo ngủ".** Mô hình gán xác suất cho từ đúng như sau: bước 1 cho `mèo` là 0,5; bước 2 cho `ngủ` là 0,4; bước 3 cho `<EOS>` là 0,8.

1. Nhân các thừa số, theo quy tắc chuỗi: $P = 0{,}5 \times 0{,}4 \times 0{,}8 = 0{,}16$.
2. Tính mất mát từng bước bằng log tự nhiên: $-\ln 0{,}5 \approx 0{,}693$; $-\ln 0{,}4 \approx 0{,}916$; $-\ln 0{,}8 \approx 0{,}223$.
3. Cộng lại: $L \approx 1{,}833$. Kiểm tra: $-\ln 0{,}16 \approx 1{,}833$, khớp.

Bước 2 đóng góp nhiều mất mát nhất vì mô hình kém chắc chắn nhất ở đó.

**Phần B: lấy mẫu.** Ở bước 1, phân phối là:

| Token | mèo | chó | ngủ | `<EOS>` | `<UNK>` |
|---|---|---|---|---|---|
| Xác suất | 0,50 | 0,30 | 0,10 | 0,05 | 0,05 |
| Khoảng tích lũy | 0 đến 0,50 | 0,50 đến 0,80 | 0,80 đến 0,90 | 0,90 đến 0,95 | 0,95 đến 1 |

1. Rút một số ngẫu nhiên trong khoảng từ 0 đến 1. Giả sử được 0,62. Số này rơi vào khoảng của `chó`, nên từ đầu tiên là `chó`, dù `mèo` có xác suất cao hơn.
2. Đưa one-hot của `chó` vào bước 2. Mô hình trả về một phân phối **mới**, phụ thuộc vào từ vừa chọn.
3. Giả sử bước 2 rút được `ngủ`, bước 3 rút được `<EOS>`. Quá trình dừng, câu sinh ra là "chó ngủ".

Nếu ở bước nào đó rút phải `<UNK>` và ta chọn cách lấy mẫu lại, ta rút số ngẫu nhiên khác trên cùng phân phối đó.

## 8. Thực hành

**Đề bài.** Từ điển gồm `tôi`, `ăn`, `cơm`, `<EOS>`. Một mô hình cho các xác suất sau:

- Câu "tôi ăn cơm": $P(\text{tôi}) = 0{,}6$; $P(\text{ăn} \mid \text{tôi}) = 0{,}5$; $P(\text{cơm} \mid \text{tôi ăn}) = 0{,}7$; $P(\text{EOS} \mid \text{tôi ăn cơm}) = 0{,}9$.
- Câu "tôi cơm ăn": $P(\text{tôi}) = 0{,}6$; $P(\text{cơm} \mid \text{tôi}) = 0{,}1$; $P(\text{ăn} \mid \text{tôi cơm}) = 0{,}2$; $P(\text{EOS} \mid \text{tôi cơm ăn}) = 0{,}5$.

Việc cần làm:

- [ ] Tính xác suất của từng câu và cho biết mô hình chọn câu nào.
- [ ] Tính tổng mất mát cross-entropy (log tự nhiên) của câu "tôi ăn cơm".
- [ ] Viết hàm NumPy lấy mẫu một câu từ một RNN có sẵn trọng số, dừng khi gặp `<EOS>` hoặc đủ độ dài, và không bao giờ sinh `<UNK>` (giả sử từ điển lúc này có thêm token đó).

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Câu "tôi ăn cơm": $0{,}6 \times 0{,}5 \times 0{,}7 \times 0{,}9 = 0{,}189$.

Câu "tôi cơm ăn": $0{,}6 \times 0{,}1 \times 0{,}2 \times 0{,}5 = 0{,}006$.

Mô hình chọn "tôi ăn cơm", xác suất cao hơn 31,5 lần (tính tay).

Mất mát của câu thứ nhất: $L = -\ln 0{,}189 \approx 1{,}666$.

Hàm lấy mẫu:

```python
import numpy as np

def softmax(z):
    e = np.exp(z - np.max(z))
    return e / e.sum()

def sample(Waa, Wax, Wya, ba, by, eos_id, unk_id, max_len=20):
    n_y = by.shape[0]
    x = np.zeros((n_y, 1))
    a = np.zeros((ba.shape[0], 1))
    ids = []
    for _ in range(max_len):
        a = np.tanh(Waa @ a + Wax @ x + ba)
        p = softmax(Wya @ a + by).ravel()
        p[unk_id] = 0.0
        p = p / p.sum()
        idx = int(np.random.choice(n_y, p=p))
        ids.append(idx)
        if idx == eos_id:
            break
        x = np.zeros((n_y, 1))
        x[idx] = 1.0
    return ids
```

Đặt xác suất của `<UNK>` bằng 0 rồi chuẩn hóa lại cho cùng phân phối kết quả với cách "rút phải thì lấy mẫu lại", nhưng không cần vòng lặp thử lại. Đầu vào và đầu ra cùng dùng một từ điển nên vector `x` có `n_y` phần tử.

</details>

## 9. Những lỗi thường gặp

- **Nhầm huấn luyện với lấy mẫu** — khi huấn luyện, đầu vào kế tiếp là từ thật; khi lấy mẫu, đó là từ mô hình vừa sinh.
- **Nhầm lấy mẫu với chọn xác suất lớn nhất** — `np.argmax` luôn trả cùng một kết quả cho cùng một phân phối, còn `np.random.choice` với tham số `p` rút ngẫu nhiên theo xác suất.
- **Nhầm xác suất của một từ với xác suất của câu** — $\hat y^{\langle t\rangle}$ chỉ nói về từ ở bước $t$; xác suất câu là tích qua mọi bước.
- **Nhầm `<EOS>` với `<UNK>`** — `<EOS>` báo hết câu; `<UNK>` thay cho từ nằm ngoài từ điển.

## 10. Giải thích bằng lời của bạn

1. Giải thích cho một người chưa học máy: vì sao đoán từ tiếp theo lại giúp chọn đúng giữa "pear" và "pair"?
2. Viết ra đầu vào và đầu ra ở ba bước đầu khi huấn luyện trên một câu tiếng Việt do bạn chọn.
3. Mô tả quá trình sinh một câu từ lúc khởi tạo đến lúc dừng.
4. Với một loại văn bản bạn quan tâm, bạn chọn cấp từ hay cấp ký tự, và chấp nhận đánh đổi điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một hệ thống nhận dạng giọng nói có hai câu ứng viên nghe giống nhau, với xác suất từ mô hình ngôn ngữ là $3{,}2 \times 10^{-13}$ cho câu chứa "pair" và $5{,}7 \times 10^{-10}$ cho câu chứa "pear". Kết luận nào đúng?

A. Bỏ cả hai câu, vì xác suất nhỏ như vậy cho thấy mô hình đã hỏng  
B. Chọn câu chứa "pear" vì xác suất của nó lớn hơn hẳn  
C. Chọn câu chứa "pair" vì số mũ 13 của nó lớn hơn số mũ 10  
D. Chọn câu nào cũng được, vì hai câu phát âm giống hệt nhau  

**Đáp án:** B. **Giải thích:** $10^{-10}$ lớn hơn $10^{-13}$, nên câu "pear" được chọn. Xác suất rất nhỏ là bình thường với cả câu, nên A sai. C nhầm dấu của số mũ. D bỏ qua vai trò của mô hình ngôn ngữ là phân biệt các câu đồng âm.

### Câu 2

Cho $P(\text{Cats}) = 0{,}02$, $P(\text{average} \mid \text{Cats}) = 0{,}08$ và $P(\text{15} \mid \text{Cats, average}) = 0{,}15$. Xác suất của chuỗi ba từ "Cats average 15" là bao nhiêu?

A. 0,25  
B. 0,0016  
C. 0,00024  
D. 0,0024  

**Đáp án:** C. **Giải thích:** theo quy tắc chuỗi, $0{,}02 \times 0{,}08 \times 0{,}15 = 0{,}00024$. A là tổng ba số, B mới nhân hai thừa số đầu, D sai vị trí dấu phẩy.

### Câu 3

Khi huấn luyện mô hình ngôn ngữ RNN, đầu vào $x^{\langle t\rangle}$ ở bước $t > 1$ là gì?

A. Từ thật ở vị trí $t-1$ của câu huấn luyện  
B. Từ thật ở vị trí $t$, tức chính từ đang cần đoán  
C. Vector 0, giống như đầu vào ở bước đầu tiên  
D. Từ được rút ngẫu nhiên từ phân phối đầu ra của bước trước  

**Đáp án:** A. **Giải thích:** $x^{\langle t\rangle} = y^{\langle t-1\rangle}$. B làm lộ đáp án cho mô hình. C chỉ đúng ở bước 1. D là cách làm khi lấy mẫu, sau khi đã huấn luyện.

### Câu 4

Những nhận định nào đúng về mô hình ngôn ngữ cấp ký tự so với cấp từ? (chọn nhiều)

A. Có thể tạo ra những từ chưa từng xuất hiện trong tập huấn luyện  
B. Nắm quan hệ giữa các phần xa nhau trong câu dễ dàng hơn  
C. Cùng một câu được biểu diễn thành chuỗi nhiều bước hơn  
D. Thường tốn nhiều tính toán hơn để xử lý cùng một lượng văn bản  

**Đáp án:** A, C, D. **Giải thích:** ghép từng ký tự nên tạo được từ mới, đồng thời chuỗi dài hơn và cần nhiều bước tính hơn. B sai vì chuỗi dài khiến thông tin phải truyền qua nhiều bước, quan hệ xa khó nắm hơn.

### Câu 5

Đúng hay sai: khi lấy mẫu chuỗi từ mô hình ngôn ngữ, ta luôn chọn từ có xác suất cao nhất ở mỗi bước.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** lấy mẫu là rút ngẫu nhiên theo phân phối softmax. Từ có xác suất cao được chọn thường xuyên hơn nhưng không phải lúc nào cũng được chọn. Nếu luôn lấy từ cao nhất, kết quả sẽ lặp lại y hệt giữa các lần chạy.

### Câu 6

Giả sử bạn huấn luyện mô hình sinh tiêu đề bằng dữ liệu không hề có token kết thúc câu. Cách nào giúp quá trình sinh chắc chắn dừng lại?

A. Chờ đến khi mô hình rút được token kết thúc câu thì dừng  
B. Chờ đến khi mô hình rút được token không xác định thì dừng  
C. Đặt trạng thái ẩn về 0 sau mỗi từ để chuỗi không kéo dài  
D. Đặt trước số từ tối đa cho mỗi tiêu đề được sinh ra  

**Đáp án:** D. **Giải thích:** giới hạn độ dài bảo đảm vòng lặp kết thúc. A không xảy ra vì dữ liệu không có token đó nên mô hình không học được cách sinh nó. B không bảo đảm sẽ xuất hiện và không mang nghĩa hết câu. C làm mất ngữ cảnh chứ không dừng vòng lặp.

### Câu 7

Ở một bước huấn luyện, mô hình gán xác suất 0,25 cho đúng từ cần đoán. Mất mát cross-entropy của bước đó (log tự nhiên) xấp xỉ bao nhiêu?

A. 0,250  
B. 0,750  
C. 0,602  
D. 1,386  

**Đáp án:** D. **Giải thích:** với nhãn one-hot, mất mát bằng $-\ln 0{,}25 \approx 1{,}386$. A là chính xác suất, B là phần bù của nó, C là giá trị khi dùng log cơ số 10.

### Câu 8

Vì sao trong lúc lấy mẫu, từ vừa được rút ra phải được đưa trở lại làm đầu vào của bước kế tiếp? Trả lời ngắn.

**Đáp án:** Mô hình ước tính xác suất của từ tiếp theo có điều kiện trên các từ đã đứng trước, nên bước sau phải biết từ nào vừa được chọn. Đưa từ đó vào giúp trạng thái ẩn cập nhật đúng ngữ cảnh và các từ sinh ra liên kết với nhau thành câu.

## 12. Tóm tắt kiến thức

- Mô hình ngôn ngữ ước tính xác suất của chuỗi từ, dùng trong nhận dạng giọng nói, dịch máy và tạo văn bản.
- Dữ liệu là corpus đã tokenize; mỗi token là một chỉ số hoặc vector one-hot, kèm `<EOS>` và `<UNK>`.
- RNN nhận từ trước đó và đưa ra phân phối softmax cho từ tiếp theo; huấn luyện bằng cross-entropy, BPTT và gradient descent hoặc Adam.
- Xác suất câu là tích các xác suất có điều kiện; khi tính bằng máy thì cộng log.
- Lấy mẫu rút từng từ theo phân phối, đưa lại làm đầu vào, dừng khi gặp `<EOS>` hoặc đạt độ dài tối đa.
- Cấp từ nắm ngữ cảnh xa tốt hơn; cấp ký tự xử lý được từ mới nhưng chuỗi dài và tốn tính toán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning Specialization (DeepLearning.AI, Andrew Ng) trên Coursera, phần mô hình chuỗi.
- Nên đọc thêm: quy tắc chuỗi trong xác suất, mô hình n-gram, perplexity, teacher forcing, temperature sampling và top-k sampling, subword tokenization.

## 14. Bài học tiếp theo

Học tiếp [Tiêu biến gradient, GRU, LSTM, RNN hai chiều và sâu](./04-tieu-bien-gradient-gru-lstm-rnn-hai-chieu-va-sau.md) để hiểu vì sao RNN cơ bản hay quên thông tin ở xa và các kiến trúc nào khắc phục điều đó.
