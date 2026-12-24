---
id: "dl5--07"
title: "Word2vec, negative sampling và GloVe"
description: "Giải thích và so sánh Skip-Gram, CBOW, negative sampling và GloVe, đồng thời tính tay được hàm mất mát và xác suất lấy mẫu của chúng."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "word2vec", "negative-sampling", "glove"]
objectives:
  - "Giải thích cách một mô hình ngôn ngữ nơ-ron và Skip-Gram học ra ma trận nhúng"
  - "So sánh softmax, softmax phân cấp và negative sampling về chi phí tính toán"
  - "Vận dụng quy tắc tạo cặp dương, cặp âm và phân phối lũy thừa 3/4 vào ví dụ nhỏ"
  - "Giải thích hàm mất mát của GloVe và vai trò của hàm trọng số"
prerequisites:
  - "Bài trước: Word embeddings"
assessment: true
---

# Word2vec, negative sampling và GloVe

> [!SUMMARY] Tóm tắt nhanh
> Word embedding biến mỗi từ thành một vector số mang ngữ nghĩa. Bài này trình bày cách học các vector đó bằng những thuật toán ngày càng đơn giản: mô hình ngôn ngữ nơ-ron, Word2vec, negative sampling và GloVe.

## 1. Tổng quan

Word embedding giúp mô hình nhận ra "cam" gần với "táo" hơn là gần với "vua". Câu hỏi còn lại là lấy các vector ấy ở đâu ra. Những thuật toán đầu tiên khá phức tạp, nhưng các nhà nghiên cứu dần nhận thấy thuật toán đơn giản hơn nhiều vẫn cho kết quả tốt. Bài này đi theo đúng con đường đó, từ mô hình ngôn ngữ đầy đủ đến những công thức chỉ vài dòng. Đây là phần nền trước khi dùng embedding vào bài toán thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích cách một mô hình ngôn ngữ nơ-ron và Skip-Gram học ra ma trận nhúng.
- [ ] So sánh softmax, softmax phân cấp và negative sampling về chi phí tính toán.
- [ ] Vận dụng quy tắc tạo cặp dương, cặp âm và phân phối lũy thừa 3/4 vào ví dụ nhỏ.
- [ ] Giải thích hàm mất mát của GloVe và vai trò của hàm trọng số.

## 3. Kiến thức cần chuẩn bị

Nên học trước [Word embeddings](./01-word-embeddings.md). Hai điều cần nhớ:

- **Vector nhúng** là vector đặc, ít chiều hơn nhiều so với kích thước từ vựng. Các từ dùng giống nhau có vector gần nhau.
- **Softmax** biến một dãy điểm số thành các xác suất có tổng bằng 1.

## 4. Thử đoán trước

1. Máy chỉ đọc văn bản thô, không có nhãn do người gán. Làm sao nó biết "cam" và "táo" giống nhau?
2. Từ vựng có một triệu từ. Mỗi bước huấn luyện có nhất thiết phải tính điểm cho cả triệu từ không?
3. Hai từ xuất hiện cạnh nhau càng nhiều lần thì vector của chúng nên quan hệ với nhau thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình ngôn ngữ nơ-ron

**Word embedding learning** (học biểu diễn từ) là quá trình tìm các vector số cho từ từ dữ liệu. Một cách làm là xây **neural language model** (mô hình ngôn ngữ nơ-ron): nhận vài từ đứng trước và dự đoán từ tiếp theo.

Ví dụ: "Tôi muốn một ly cam ___". Mô hình cần đoán từ còn thiếu, chẳng hạn "ép" (nước ép cam).

Mỗi từ có một chỉ số trong từ vựng và được viết thành **one-hot vector**: toàn số 0, chỉ có một số 1 tại vị trí của từ. Nếu "Tôi" có chỉ số 4343 thì vector $o_{4343}$ có số 1 ở vị trí 4343.

Một ma trận tham số $E$, gọi là **embedding matrix** (ma trận nhúng), biến one-hot thành vector nhúng:

$$e_i = E\,o_i$$

Với từ vựng 10.000 từ và vector $d$ chiều, $E$ có kích thước $d \times 10000$. Phép nhân này thực chất là lấy ra cột thứ $i$ của $E$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học có chỗ ghi $E$ kích thước $10000 \times d$ nhưng vẫn viết $e_i = E\,o_i$, khiến hai kích thước không khớp. Bài này dùng $E$ cỡ $d \times 10000$. Nếu thư viện lưu mỗi từ trên một hàng thì công thức là $e_i = E^T o_i$.

Các vector nhúng của những từ đứng trước được ghép lại, đưa qua một **hidden layer** (lớp ẩn), rồi qua lớp softmax cho ra xác suất của cả 10.000 từ. Tham số cần học gồm $E$, cùng trọng số và độ chệch $W^{[l]}$, $b^{[l]}$ của các lớp. Tất cả được tối ưu bằng **backpropagation** (lan truyền ngược) và **gradient descent** (hạ gradient).

Vì sao $E$ lại mang nghĩa? "Cam", "táo", "nho", "lê" thường xuất hiện trong những câu tương tự. Để đoán đúng từ tiếp theo, mô hình có lợi khi cho chúng những vector gần nhau. Không ai phải viết quy tắc "đây đều là trái cây".

### 5.2. Chọn ngữ cảnh đơn giản hơn

Nếu mục tiêu là mô hình ngôn ngữ, dùng các từ đứng trước là hợp lý. Nếu chỉ cần embedding, ta được tự do chọn **context** (ngữ cảnh):

| Ngữ cảnh | Cần dự đoán |
|---|---|
| Bốn từ đứng trước | Từ tiếp theo |
| Bốn từ trước và bốn từ sau | Từ ở giữa |
| Một từ đứng ngay trước | Từ tiếp theo |
| Một từ ngẫu nhiên ở gần | Từ lân cận đó |

Dòng cuối là ý tưởng **Skip-Gram**: chỉ cần một từ làm ngữ cảnh. Từ "cam" có thể được dùng để đoán một từ gần nó như "nước ép". Bài toán rất đơn giản nhưng vẫn cho vector tốt.

### 5.3. Word2vec và Skip-Gram

**Word2vec** là thuật toán học embedding hiệu quả do Tomas Mikolov, Kai Chen, Greg Corrado và Jeff Dean đề xuất. Nó có hai biến thể: **Skip-Gram** và **CBOW** (Continuous Bag of Words, túi từ liên tục).

Skip-Gram tạo dữ liệu huấn luyện như sau: chọn một từ ngữ cảnh $c$ trong câu, rồi chọn ngẫu nhiên một **target word** (từ mục tiêu) $t$ trong **window** (cửa sổ) quanh nó, thường là ±5 hoặc ±10 từ.

Với câu "I drank a glass of orange juice in the morning." và ngữ cảnh "orange", từ mục tiêu có thể là "juice" (sau 1 từ), "glass" (trước 2 từ) hoặc "morning" (sau 4 từ).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi "morning" đứng sau "orange" 5 từ. Đếm trong câu trên thì là 4 từ, vẫn nằm trong cửa sổ ±5.

Mô hình gồm ba bước:

1. Lấy one-hot của ngữ cảnh. Nếu "orange" có chỉ số 6257 trong từ vựng 10.000 từ, vector 10.000 chiều này có số 1 ở vị trí 6257.
2. Tính $e_c = E\,o_c$.
3. Đưa $e_c$ vào bộ phân loại softmax. Mỗi từ $t$ có một vector tham số riêng $\theta_t$:

$$P(t \mid c) = \frac{\exp(\theta_t^T e_c)}{\sum_{j=1}^{10000} \exp(\theta_j^T e_c)}$$

Hàm mất mát là **negative log-likelihood** (đối số của log xác suất), với $y$ là one-hot của từ mục tiêu đúng và $\hat{y}$ là đầu ra softmax:

$$L(\hat{y}, y) = -\sum_{j=1}^{10000} y_j \log \hat{y}_j$$

### 5.4. Negative sampling

**Negative sampling** (lấy mẫu âm) đổi bài toán "chọn 1 trong 10.000 từ" thành vài câu hỏi có/không: cặp từ này có đi cùng nhau không?

- **Cặp dương:** lấy ngữ cảnh "orange", lấy mục tiêu "juice" từ cửa sổ, gán nhãn 1.
- **Cặp âm:** giữ nguyên "orange", lấy $k$ từ ngẫu nhiên trong từ điển, ví dụ "king", "book", "the", "of", gán nhãn 0.

Đầu vào là cặp $(c, t)$, đầu ra là nhãn 1 hoặc 0. Mô hình là **logistic regression** (hồi quy logistic), với $\sigma$ là hàm sigmoid:

$$P(y=1 \mid c, t) = \sigma(\theta_t^T e_c)$$

```mermaid
flowchart LR
    A["Từ ngữ cảnh orange"] --> B["Vector nhúng e_c"]
    B --> C["juice, nhãn 1"]
    B --> D["king, nhãn 0"]
    B --> E["book, nhãn 0"]
    B --> F["the, nhãn 0"]
    B --> G["of, nhãn 0"]
```

Mỗi lần chỉ cập nhật $k+1$ bộ phân loại nhị phân thay vì toàn bộ 10.000.

### 5.5. GloVe

**GloVe** (Global Vectors for Word Representation, vector toàn cục cho biểu diễn từ) do Jeffrey Pennington, Richard Socher và Chris Manning phát triển. Nó ít phổ biến hơn Word2vec nhưng được một số người ưa thích vì đơn giản.

Word2vec học từ từng cặp từ gần nhau. GloVe đếm trước toàn bộ: $X_{ij}$ là số lần từ $i$ xuất hiện trong ngữ cảnh của từ $j$. Đây là **co-occurrence count** (số lần đồng xuất hiện).

- Nếu ngữ cảnh là ±10 từ thì quan hệ hai chiều, nên $X_{ij} = X_{ji}$.
- Nếu ngữ cảnh chỉ là từ đứng ngay trước thì nói chung $X_{ij} \neq X_{ji}$.

GloVe muốn tích vô hướng của hai vector xấp xỉ $\log X_{ij}$:

$$J = \sum_{i=1}^{10000} \sum_{j=1}^{10000} f(X_{ij})\left(\theta_i^T e_j + b_i + b'_j - \log X_{ij}\right)^2$$

Trong đó $\theta_i$ và $e_j$ là vector của hai từ, $b_i$ và $b'_j$ là hai độ chệch, $f$ là hàm trọng số.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức rút gọn trong tài liệu khóa học là $\theta_i e_j - \log X_{ij}$. Dạng chuẩn dùng tích vô hướng $\theta_i^T e_j$ và có thêm hai độ chệch $b_i$, $b'_j$.

## 6. Giải thích chi tiết

### Vì sao softmax chậm

Mẫu số của $P(t \mid c)$ cộng qua toàn bộ từ vựng, và phải tính lại ở mỗi bước. Với 10.000 từ đã tốn kém. Với 100.000 hay 1.000.000 từ, huấn luyện trở nên rất chậm.

**Hierarchical softmax** (softmax phân cấp) xếp các từ vào lá của một cây nhị phân. Mỗi nút trong là một bộ phân loại nhị phân trả lời "đi trái hay phải". Chi phí giảm từ $O(N)$ xuống khoảng $O(\log N)$, với $N$ là kích thước từ vựng. Cây không cần cân bằng: từ phổ biến như "the", "of" được đặt gần gốc nên đi ít bước hơn.

Negative sampling đi hướng khác: bỏ hẳn softmax. Hàm mất mát cho một cặp dương và $k$ cặp âm $n_1, \dots, n_k$ là:

$$L = -\log \sigma(\theta_t^T e_c) - \sum_{i=1}^{k} \log \sigma(-\theta_{n_i}^T e_c)$$

| Tiêu chí | Softmax | Negative sampling |
|---|---|---|
| Tính toán | Rất tốn tài nguyên | Nhẹ, nhanh hơn nhiều |
| Vector đầu ra được cập nhật | Toàn bộ từ vựng | Chỉ $k+1$ từ |
| Đặc điểm | Cho phân phối xác suất đầy đủ, chậm | Học nhanh, vector chất lượng tốt |

> [!TIP] Chọn k
> Công bố gốc về negative sampling gợi ý $k$ khoảng 5 đến 20 với dữ liệu nhỏ, 2 đến 5 với dữ liệu lớn. Dữ liệu càng ít thì mỗi cặp dương càng nên đi kèm nhiều cặp âm.

Nhãn 0 là quy ước khi tạo dữ liệu. Nếu từ lấy ngẫu nhiên, như "of", tình cờ cũng nằm trong cửa sổ của "orange", nó vẫn mang nhãn 0. Nhiễu này chấp nhận được.

### Chọn từ ngữ cảnh

Nếu bốc ngẫu nhiên đều trên mọi vị trí trong văn bản, "the", "of", "a" sẽ chiếm phần lớn số lần cập nhật. Vì vậy người ta lấy mẫu có trọng số, giảm tần suất của từ rất phổ biến để những từ ít gặp như "durian", "avocado" cũng được huấn luyện đủ. Kỹ thuật này gọi là **subsampling** (giảm mẫu).

### Chọn từ âm

Có hai cực đoan:

- Lấy đúng theo tần suất thực tế: các từ như "the", "of", "and" xuất hiện quá nhiều trong tập âm.
- Lấy đều trên từ điển: từ hiếm được chọn nhiều bằng từ phổ biến, không phản ánh ngôn ngữ thật.

Cách dung hòa là lấy theo tần suất $f(w)$ mũ 3/4:

$$P(w) = \frac{f(w)^{3/4}}{\sum_{w'} f(w')^{3/4}}$$

Đây là lựa chọn dựa trên thực nghiệm, hoạt động tốt trong thực tế, không phải kết quả suy ra từ lý thuyết.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nói chọn hoàn toàn ngẫu nhiên khiến từ phổ biến xuất hiện quá nhiều. Lấy đều trên từ điển thì ngược lại: từ phổ biến không được ưu tiên. Hiện tượng từ phổ biến lấn át xảy ra khi lấy theo tần suất thực tế.

### Skip-Gram hay CBOW

| Đặc điểm | Skip-Gram | CBOW |
|---|---|---|
| Cách hoạt động | Dự đoán một từ lân cận từ một từ | Dự đoán từ trung tâm từ các từ xung quanh |
| Ưu điểm | Tốt hơn với dữ liệu nhỏ và từ hiếm | Huấn luyện nhanh hơn |
| Nhược điểm | Huấn luyện chậm hơn CBOW | Kém Skip-Gram với từ hiếm |

### Hàm trọng số của GloVe

Khi $X_{ij} = 0$, $\log 0$ là âm vô cùng. GloVe đặt $f(0) = 0$ và quy ước $0 \cdot \log 0 = 0$, nên các cặp chưa từng đi cùng nhau bị bỏ khỏi tổng.

Với $X_{ij} > 0$, $f$ cân bằng hai phía. Từ rất phổ biến như "this", "is", "of", "a" không được chi phối toàn bộ. Từ ít gặp như "durian", "mitochondria", "nebula" không bị bỏ qua. Một lựa chọn trong công bố GloVe là $f(x) = (x/100)^{3/4}$ khi $x < 100$ và $f(x) = 1$ khi $x \ge 100$.

Trong GloVe, $\theta$ và $e$ đối xứng nhau, hoán đổi vai trò được (khi cách đếm là đối xứng). Vì thế vector cuối cùng của từ $w$ thường lấy trung bình:

$$e_w^{\text{final}} = \frac{\theta_w + e_w}{2}$$

Ở Skip-Gram, $\theta$ và $e$ đóng hai vai khác nhau.

### Đừng đọc nghĩa từng trục

Ta không thể bảo đảm trục 1 là giới tính, trục 2 là hoàng gia, trục 3 là tuổi tác. Lý do: với một ma trận khả nghịch $A$ bất kỳ,

$$(A\theta_i)^T (A^{-T} e_j) = \theta_i^T e_j$$

Hai bộ vector khác nhau cho cùng một giá trị hàm mất mát, nên thuật toán không có lý do gì để chọn hệ trục dễ đọc. Dù vậy, phép loại suy bằng đại số vector (analogy, kiểu "nam với nữ như vua với hoàng hậu") vẫn hoạt động tốt, vì biến đổi tuyến tính giữ nguyên quan hệ bằng nhau giữa các hiệu vector.

> [!WARNING] Không nhất thiết tự huấn luyện
> Học embedding tốt cần kho văn bản lớn và thời gian tính toán. Nếu muốn triển khai nhanh, hãy tải embedding đã huấn luyện sẵn, rồi kiểm tra xem ngôn ngữ và lĩnh vực của nó có hợp với bài toán của bạn không.

## 7. Ví dụ minh họa

Giả sử vector nhúng chỉ có 2 chiều, ngữ cảnh "orange" có $e_c = [1;\ 2]$. Ta có một cặp dương "juice" và hai cặp âm "king", "book" ($k = 2$), với $\theta_{juice} = [1;\ 0{,}5]$, $\theta_{king} = [-1;\ 0]$, $\theta_{book} = [0{,}5;\ -0{,}5]$. Các số dưới đây là tính tay.

**Bước 1: tính điểm và xác suất.** Tích vô hướng đo mức "hợp nhau", sigmoid đổi nó thành xác suất.

| Từ | Nhãn | $\theta^T e_c$ | $\sigma$ | Mất mát |
|---|---|---|---|---|
| juice | 1 | 2 | 0,881 | 0,127 |
| king | 0 | −1 | 0,269 | 0,313 |
| book | 0 | −0,5 | 0,378 | 0,474 |

**Bước 2: tính mất mát.** Cặp dương dùng $-\ln \sigma$, cặp âm dùng $-\ln(1-\sigma)$. Tổng là khoảng $0{,}914$.

**Bước 3: tính gradient theo $e_c$.** Mỗi từ đóng góp $(\sigma - y)\,\theta$. Cộng ba đóng góp được khoảng $[-0{,}199;\ -0{,}249]$.

**Bước 4: cập nhật.** Với tốc độ học $0{,}1$, $e_c$ mới xấp xỉ $[1{,}020;\ 2{,}025]$. Vector "orange" được kéo về phía "juice" và đẩy ra xa phần lớn hướng của các từ âm. Các $\theta$ của ba từ này cũng được cập nhật, còn mọi từ khác giữ nguyên.

Đoạn mã sau lặp lại phép tính trên:

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

e_c = np.array([1.0, 2.0])
theta = np.array([[1.0, 0.5],    # juice
                  [-1.0, 0.0],   # king
                  [0.5, -0.5]])  # book
y = np.array([1, 0, 0])

p = sigmoid(theta @ e_c)
loss = -np.sum(y * np.log(p) + (1 - y) * np.log(1 - p))
grad_e = (p - y) @ theta
grad_theta = np.outer(p - y, e_c)

lr = 0.1
e_c = e_c - lr * grad_e
theta = theta - lr * grad_theta
print(loss, e_c)
```

## 8. Thực hành

**Đề bài.**

1. Với câu "tôi uống một ly nước cam", coi mỗi tiếng là một từ, ngữ cảnh là "ly", cửa sổ ±2. Liệt kê mọi cặp dương.
2. Từ vựng chỉ có ba từ với số lần xuất hiện: A là 81, B là 16, C là 1. Tính xác suất chọn mỗi từ làm mẫu âm theo quy tắc mũ 3/4.
3. Một số hạng GloVe có $\theta_i^T e_j = 1{,}5$, $b_i = 0{,}2$, $b'_j = 0{,}3$, $\log X_{ij} = 3$, $f(X_{ij}) = 0{,}5$. Tính giá trị số hạng.

- [ ] Đã liệt kê đủ từ ở cả hai phía của ngữ cảnh
- [ ] Đã chuẩn hóa để ba xác suất có tổng bằng 1
- [ ] Đã so sánh kết quả với cách lấy đúng theo tần suất
- [ ] Đã cộng hai độ chệch trước khi bình phương

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Hai từ trước "ly" là "uống", "một". Hai từ sau là "nước", "cam". Bốn cặp dương: (ly, uống), (ly, một), (ly, nước), (ly, cam).
2. $81^{3/4} = 27$, $16^{3/4} = 8$, $1^{3/4} = 1$, tổng là 36. Xác suất: A là $27/36 = 0{,}75$, B là $8/36 \approx 0{,}222$, C là $1/36 \approx 0{,}028$. Theo tần suất thực, ba số là $81/98 \approx 0{,}827$, $16/98 \approx 0{,}163$, $1/98 \approx 0{,}010$. Lũy thừa 3/4 giảm phần của từ phổ biến và tăng phần của hai từ còn lại.
3. Giá trị dự đoán là $1{,}5 + 0{,}2 + 0{,}3 = 2$. Số hạng là $0{,}5 \times (2 - 3)^2 = 0{,}5$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm $\theta_t$ với $e_t$** — cùng một từ có hai vector: $e$ dùng khi từ làm ngữ cảnh, $\theta$ dùng khi từ làm mục tiêu trong Skip-Gram.
- **Nhầm negative sampling với softmax thu nhỏ** — negative sampling dùng $k+1$ sigmoid độc lập, không chuẩn hóa để tổng bằng 1.
- **Nhầm phân phối chọn từ âm với giảm mẫu từ ngữ cảnh** — mũ 3/4 quyết định từ nào làm mẫu âm; giảm mẫu quyết định từ phổ biến được dùng để huấn luyện thường xuyên đến đâu.
- **Nhầm $f(X_{ij})$ của GloVe với $f(w)$** — $f(X_{ij})$ là hàm trọng số của một cặp từ; $f(w)$ là tần suất của một từ.

## 10. Giải thích bằng lời của bạn

1. Vì sao một bài toán đoán từ lại tạo ra được vector mang ngữ nghĩa?
2. Negative sampling tiết kiệm phép tính ở chỗ nào?
3. Vì sao cần hạ bớt ảnh hưởng của từ quá phổ biến, và những chỗ nào trong bài làm việc đó?
4. GloVe nhìn dữ liệu khác Word2vec thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Skip-Gram với cửa sổ ±5, một cặp huấn luyện được tạo ra như thế nào?

A. Lấy năm từ đứng trước làm đầu vào để dự đoán từ kế tiếp  
B. Chọn một từ ngữ cảnh, rồi chọn một từ quanh nó làm mục tiêu  
C. Lấy mọi từ xung quanh làm đầu vào để dự đoán từ ở giữa  
D. Chọn hai từ bất kỳ trong toàn bộ kho văn bản rồi ghép cặp  

**Đáp án:** B. **Giải thích:** Skip-Gram dùng một từ làm ngữ cảnh và lấy một từ trong cửa sổ làm mục tiêu. A là mô hình ngôn ngữ theo từ đứng trước. C mô tả CBOW. D bỏ mất điều kiện hai từ phải ở gần nhau.

### Câu 2

Vì sao softmax đầy đủ làm Skip-Gram huấn luyện chậm khi từ vựng lớn?

A. Vì ma trận nhúng phải được nghịch đảo lại sau mỗi bước huấn luyện  
B. Vì mỗi từ ngữ cảnh cần một mạng nơ-ron riêng có nhiều lớp ẩn  
C. Vì one-hot vector buộc phải nhân đầy đủ, không thể tra cứu theo cột  
D. Vì mẫu số phải cộng điểm số của toàn bộ từ trong từ vựng  

**Đáp án:** D. **Giải thích:** Chi phí của mẫu số tăng tỉ lệ với số từ. A không có trong thuật toán. B sai vì mọi từ dùng chung một mô hình. C sai vì nhân với one-hot chính là tra một cột.

### Câu 3

(Chọn nhiều) Những phát biểu nào đúng về negative sampling?

A. Mỗi cặp dương đi kèm một số cặp âm có cùng từ ngữ cảnh  
B. Bài toán trở thành nhiều phép phân loại nhị phân bằng sigmoid  
C. Mỗi bước vẫn cập nhật vector đầu ra của mọi từ trong từ vựng  
D. Từ âm được lấy theo tần suất mũ 3/4 rồi chuẩn hóa  

**Đáp án:** A, B, D. **Giải thích:** Đây là ba thành phần của phương pháp. C sai vì chỉ $k+1$ vector đầu ra được cập nhật.

### Câu 4

Đúng hay sai: Trong GloVe, nếu ngữ cảnh được định nghĩa là chỉ từ đứng ngay trước, thì số đếm $X_{ij}$ luôn bằng $X_{ji}$ với mọi cặp từ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ngữ cảnh một phía phụ thuộc thứ tự từ, nên số lần $j$ đứng trước $i$ nói chung khác số lần $i$ đứng trước $j$. Tính đối xứng có được khi cửa sổ lấy cả hai phía như ±10.

### Câu 5

Hai từ có số lần xuất hiện là 16 và 1. Nếu chỉ xét hai từ này và lấy mẫu âm theo tần suất mũ 3/4, xác suất chọn từ xuất hiện 16 lần là bao nhiêu?

A. 8/9  
B. 16/17  
C. 4/5  
D. 1/2  

**Đáp án:** A. **Giải thích:** $16^{3/4} = 8$ và $1^{3/4} = 1$, nên xác suất là $8/9$. B lấy đúng theo tần suất. C dùng nhầm số mũ 1/2. D là lấy đều.

### Câu 6

Trong hàm mất mát của GloVe, hàm trọng số $f(X_{ij})$ có vai trò gì?

A. Chuẩn hóa tích vô hướng của hai vector thành xác suất từ 0 đến 1  
B. Chọn ngẫu nhiên các cặp âm cho từng cặp từ đã đồng xuất hiện  
C. Loại cặp chưa từng gặp và cân bằng cặp phổ biến với cặp hiếm  
D. Ép mỗi chiều của vector nhúng ứng với một đặc trưng dễ đọc  

**Đáp án:** C. **Giải thích:** $f(0) = 0$ loại các cặp không đồng xuất hiện, còn với cặp đã gặp, $f$ không để từ phổ biến chi phối và vẫn giữ tín hiệu của từ hiếm. A là việc của sigmoid hoặc softmax. B thuộc negative sampling. D không được GloVe bảo đảm.

### Câu 7

Câu hỏi tự luận: Vì sao không nên kỳ vọng mỗi chiều của vector embedding tương ứng với một đặc trưng như giới tính hay tuổi tác?

**Đáp án:** Thuật toán chỉ ràng buộc các tích vô hướng giữa vector, mà một phép biến đổi tuyến tính khả nghịch áp lên $\theta$ kèm phép biến đổi bù lên $e$ vẫn giữ nguyên các tích đó. Vì vậy các đặc trưng có thể bị trộn giữa nhiều trục, dù quan hệ loại suy giữa các vector vẫn có thể được giữ.

### Câu 8

Giả sử một nhóm cần học embedding từ kho dữ liệu nhỏ có nhiều thuật ngữ hiếm, và chấp nhận huấn luyện lâu hơn. Trong hai biến thể của Word2vec, lựa chọn nào hợp lý hơn?

A. CBOW, vì gộp các từ xung quanh giúp giữ riêng tín hiệu của từ hiếm  
B. CBOW, vì huấn luyện nhanh hơn luôn đồng nghĩa với vector tốt hơn  
C. Skip-Gram, vì thường làm tốt hơn với dữ liệu nhỏ và từ hiếm  
D. Skip-Gram, vì không cần cửa sổ ngữ cảnh khi tạo dữ liệu  

**Đáp án:** C. **Giải thích:** Skip-Gram thường phù hợp hơn với dữ liệu nhỏ và từ hiếm, đổi lại chậm hơn. A sai vì việc gộp ngữ cảnh làm mờ tín hiệu của từ hiếm. B đánh đồng tốc độ với chất lượng. D sai vì Skip-Gram vẫn dùng cửa sổ.

## 12. Tóm tắt kiến thức

- Embedding được học như tham số $E$ của một bài toán dự đoán từ; ngữ cảnh có thể chọn rất đơn giản.
- Word2vec gồm Skip-Gram (một từ đoán từ lân cận) và CBOW (các từ xung quanh đoán từ giữa).
- Softmax đầy đủ tốn kém; softmax phân cấp dùng cây nhị phân, negative sampling dùng $k+1$ phép phân loại nhị phân.
- Từ âm được lấy theo tần suất mũ 3/4; từ ngữ cảnh quá phổ biến được giảm mẫu.
- GloVe khớp tích vô hướng với log số lần đồng xuất hiện, có trọng số $f$, và thường lấy trung bình $\theta$ với $e$.
- Từng trục của embedding khó diễn giải, nhưng phép đại số vector vẫn hữu ích. Có thể dùng embedding huấn luyện sẵn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi.
- Đọc thêm: "Efficient Estimation of Word Representations in Vector Space"; "Distributed Representations of Words and Phrases and their Compositionality"; "GloVe: Global Vectors for Word Representation"; "A Neural Probabilistic Language Model".

## 14. Bài học tiếp theo

Tiếp theo là [Ứng dụng embeddings: cảm xúc và khử thiên lệch](./03-ung-dung-embeddings-cam-xuc-va-khu-thien-lech.md). Khi đã biết cách học vector từ, bạn nên xem chúng giúp phân loại cảm xúc ra sao và có thể mang theo định kiến nào từ dữ liệu.
