---
id: "dl5--15"
title: "Transformer và self-attention"
description: "Sau bài này, bạn giải thích được vì sao Transformer ra đời và tự tính được biểu diễn self-attention của một từ từ Query, Key, Value."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "transformer", "self-attention", "nlp"]
objectives:
  - "So sánh cách RNN, GRU, LSTM và Transformer xử lý một chuỗi"
  - "Giải thích vai trò của ba vector Query, Key và Value trong self-attention"
  - "Vận dụng công thức scaled dot-product attention để tính tay biểu diễn của một từ"
  - "Phân biệt self-attention với attention trong mô hình RNN và với multi-head attention"
prerequisites:
  - "Bài trước: Ôn tập: Seq2seq, attention và tiếng nói"
assessment: true
---

# Transformer và self-attention

> [!SUMMARY] Tóm tắt nhanh
> Transformer bỏ cách đọc câu từng từ một của RNN và cho mọi từ nhìn nhau cùng lúc. Cơ chế làm được việc đó là self-attention, ý tưởng cốt lõi đứng sau các mô hình như BERT, GPT và T5.

## 1. Tổng quan

**Transformer** là một kiến trúc mạng nơ-ron đã thay đổi hẳn lĩnh vực **NLP** (Natural Language Processing, xử lý ngôn ngữ tự nhiên). Nhiều thuật toán NLP tiên tiến hiện nay được xây trên nó, và nó cho kết quả vượt trội so với các mô hình chuỗi truyền thống. Trước đó, bạn đã gặp RNN, GRU, LSTM và cơ chế attention gắn vào mô hình seq2seq. Bài này mở đầu phần Transformer: vì sao cần một kiến trúc mới, và self-attention tính toán ra sao. Multi-head attention và toàn bộ kiến trúc encoder, decoder được dành cho bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] So sánh cách RNN, GRU, LSTM và Transformer xử lý một chuỗi.
- [ ] Giải thích vai trò của ba vector Query, Key và Value trong self-attention.
- [ ] Vận dụng công thức scaled dot-product attention để tính tay biểu diễn của một từ.
- [ ] Phân biệt self-attention với attention trong mô hình RNN và với multi-head attention.

## 3. Kiến thức cần chuẩn bị

Nên học xong bài [Ôn tập: Seq2seq, attention và tiếng nói](../03-seq2seq-va-attention/05-on-tap-seq2seq-attention-va-tieng-noi.md). Hai điều cần nhớ:

- **Attention** là cách lấy trung bình có trọng số: phần nào liên quan hơn thì được trọng số lớn hơn.
- **Word embedding** là vector số biểu diễn một từ. Hàm **softmax** biến một dãy số bất kỳ thành các số dương có tổng bằng 1.

## 4. Thử đoán trước

Trả lời trong đầu trước khi đọc tiếp.

1. Một câu dài 50 từ đi qua RNN. Từ cuối cùng được xử lý khi nào, và thông tin của từ đầu tiên phải đi qua bao nhiêu bước để tới được đó?
2. Từ "đường" trong "đường rất ngọt" và "đường rất đông" có nên mang cùng một vector không?
3. Muốn biết từ nào trong câu giúp hiểu một từ khác, bạn sẽ đo sự liên quan giữa hai vector bằng phép tính gì?

## 5. Kiến thức cốt lõi

### 5.1. Từ RNN đến Transformer

**RNN** (Recurrent Neural Network, mạng nơ-ron hồi quy) đọc chuỗi theo thứ tự và truyền một trạng thái ẩn từ bước này sang bước sau. Nó gặp **vanishing gradient** (tiêu biến gradient) nên khó nắm quan hệ giữa các từ cách xa nhau.

**GRU** (Gated Recurrent Unit) và **LSTM** (Long Short-Term Memory) thêm các cổng kiểm soát thông tin. Vấn đề tiêu biến gradient giảm bớt, nhưng mỗi bước tính phức tạp hơn và tốn nhiều tài nguyên hơn.

Cả ba có chung một nhược điểm: **xử lý tuần tự**. Muốn tính bước thứ 10 phải xong bước thứ 9, và chỉ có đầu ra cuối cùng sau khi đi hết từng bước. Đây là nút thắt cổ chai, vì phần cứng có thể làm rất nhiều phép tính cùng lúc nhưng mô hình lại bắt chúng xếp hàng.

| Tiêu chí | RNN | GRU, LSTM | Transformer |
|---|---|---|---|
| Cách đọc câu | Từng từ, lần lượt | Từng từ, lần lượt | Cả câu cùng lúc |
| Quan hệ giữa hai từ xa nhau | Khó giữ | Giữ tốt hơn | Nối trực tiếp qua attention |
| Tính song song theo vị trí | Không | Không | Có |
| Thành phần đặc trưng | Trạng thái ẩn | Trạng thái và các cổng | Self-attention, multi-head attention |

### 5.2. Transformer đổi điều gì

Transformer được công bố trong bài báo "Attention Is All You Need" của Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan Gomez, Lukasz Kaiser và Illia Polosukhin.

Ý tưởng là kết hợp attention với kiểu tính toán song song giống **CNN** (Convolutional Neural Network, mạng nơ-ron tích chập). CNN áp cùng một phép tính lên nhiều vùng của ảnh cùng lúc. Transformer cũng xử lý mọi vị trí trong câu cùng lúc, không cần đi từ trái sang phải. Hai thành phần quan trọng là:

- **Self-attention** (cơ chế tự chú ý): mỗi từ xem xét các từ trong chính câu chứa nó để tạo ra biểu diễn mới.
- **Multi-head attention** (chú ý đa đầu): chạy self-attention nhiều lần, mỗi lần cho một biểu diễn khác, để nhìn câu từ nhiều góc độ.

Các thành phần này được dùng rộng rãi trong dịch máy, phân loại văn bản và tóm tắt văn bản.

### 5.3. Self-attention khác attention trong RNN ở đâu

Trong mô hình seq2seq dùng RNN, attention gán trọng số cho các từ quan trọng của câu đầu vào. Các trọng số đó phụ thuộc vào trạng thái ẩn của RNN, nên vẫn phải chờ RNN chạy tuần tự.

Self-attention không cần trạng thái tuần tự. Nó chỉ cần vector của các từ trong câu, nên tính được song song cho tất cả các từ.

Xét câu tiếng Pháp "Jane visite l'Afrique en septembre" (Jane đến thăm châu Phi vào tháng Chín). Câu có 5 từ, nên self-attention tạo ra 5 biểu diễn $A^{<1>}, A^{<2>}, A^{<3>}, A^{<4>}, A^{<5>}$, mỗi từ một biểu diễn. Ta sẽ theo dõi $A^{<3>}$, biểu diễn của "l'Afrique".

### 5.4. Vì sao embedding cố định là chưa đủ

Mỗi từ có một vector embedding cố định, ký hiệu $x^{<t>}$ cho từ ở vị trí $t$. Nhưng nghĩa của từ thay đổi theo ngữ cảnh. "l'Afrique" có thể được nhắc đến như một điểm du lịch, một địa danh lịch sử hoặc lục địa lớn thứ hai trên thế giới.

Self-attention tính một **biểu diễn động**: vector của "l'Afrique" được tạo lại dựa trên những từ xung quanh. Trong câu ví dụ, từ "visite" (đến thăm) gợi ý rằng châu Phi đang được nói đến như một nơi để đi tới.

### 5.5. Query, Key, Value

Mỗi từ được ánh xạ thành ba vector bằng ba ma trận trọng số học được $W^Q, W^K, W^V$:

$$q^{<t>} = W^Q x^{<t>}, \quad k^{<t>} = W^K x^{<t>}, \quad v^{<t>} = W^V x^{<t>}$$

| Vector | Vai trò | Cách hình dung với "l'Afrique" |
|---|---|---|
| **Query** (truy vấn) | Câu hỏi mà từ đang xét đặt ra | Chuyện gì đang xảy ra ở đây? |
| **Key** (khóa) | Thông tin để so khớp với Query | "visite" báo rằng nó mang thông tin về hành động |
| **Value** (giá trị) | Nội dung được đem tổng hợp | Phần ý nghĩa của "visite" được trộn vào kết quả |

Các câu hỏi bằng lời chỉ giúp hình dung. Mô hình không viết ra câu hỏi nào; nó chỉ học các con số trong ba ma trận. Ba ma trận này dùng chung cho mọi vị trí trong câu.

### 5.6. Bốn bước tính biểu diễn của một từ

Với từ thứ 3:

1. **Tạo Q, K, V** cho mọi từ bằng công thức ở trên.
2. **Tính điểm chú ý** bằng tích vô hướng giữa Query của từ 3 và Key của từng từ $i$: $\alpha_{3i} = q^{<3>} \cdot k^{<i>}$. Điểm càng lớn, từ $i$ càng liên quan đến từ 3.
3. **Chuẩn hóa bằng softmax** để được các trọng số dương, tổng bằng 1:

$$w_{3i} = \frac{e^{\alpha_{3i}}}{\sum_j e^{\alpha_{3j}}}$$

4. **Tổng hợp Value** theo trọng số:

$$A^{<3>} = \sum_i w_{3i} \, v^{<i>}$$

```mermaid
flowchart LR
    X["Embedding của các từ"] --> Q["Query của từ 3"]
    X --> K["Key của mọi từ"]
    X --> V["Value của mọi từ"]
    Q --> S["Tích vô hướng"]
    K --> S
    S --> M["Softmax ra trọng số"]
    M --> T["Tổng Value có trọng số"]
    V --> T
    T --> A["Biểu diễn A3"]
```

### 5.7. Công thức tổng quát

Gom Query, Key, Value của cả câu thành ba ma trận $Q, K, V$, mỗi hàng ứng với một từ. Khi đó toàn bộ các biểu diễn được tính trong một lần:

$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$

Trong đó $d_k$ là số chiều của vector Key, và softmax được áp theo từng hàng. Công thức này gọi là **scaled dot-product attention** (chú ý theo tích vô hướng có chia tỉ lệ), xuất hiện trong bài báo "Attention Is All You Need".

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Bốn bước tính cho một từ trong tài liệu khóa học đưa thẳng tích vô hướng vào softmax. Công thức chuẩn của Transformer chia tích vô hướng cho $\sqrt{d_k}$ trước khi lấy softmax. Bốn bước đó là bản rút gọn để nắm ý; khi cài đặt, hãy dùng công thức có $\sqrt{d_k}$.

## 6. Giải thích chi tiết

### Vì sao chia cho căn của số chiều

Tích vô hướng là tổng của $d_k$ số hạng. Vector càng dài thì tổng càng dễ có giá trị tuyệt đối lớn. Nếu các thành phần của $q$ và $k$ độc lập, trung bình 0 và phương sai 1, thì $q \cdot k$ có phương sai bằng $d_k$. Chia cho $\sqrt{d_k}$ đưa phương sai về 1.

Điều này quan trọng vì softmax rất nhạy với điểm số lớn. Khi các điểm chênh nhau nhiều, gần như toàn bộ trọng số dồn vào một từ. Ở trạng thái đó, gradient của softmax gần bằng 0 và mô hình học chậm.

### Vì sao tách ba vai Q, K, V

Giả sử chỉ dùng thẳng $x^{<i>} \cdot x^{<j>}$ để đo liên quan. Khi đó điểm giữa từ $i$ và từ $j$ luôn đối xứng, và không có tham số nào để học. Với ba ma trận, "từ này đang cần gì" (Query), "từ này khớp với nhu cầu nào" (Key) và "từ này đóng góp gì" (Value) được học riêng. Vì vậy, mức "visite" quan trọng với "l'Afrique" có thể khác mức "l'Afrique" quan trọng với "visite".

### Ba lợi ích của self-attention

- Từ không còn bị gắn với một embedding cố định, mô hình hiểu từ theo ngữ cảnh.
- Trọng số được tính tự động, cho biết từ nào đang ảnh hưởng nhiều đến từ đang xét, kể cả khi hai từ ở xa nhau.
- Mọi từ được tính song song, tận dụng tốt phần cứng.

### Multi-head attention ở mức ý tưởng

Một lần self-attention giống như đọc câu với một câu hỏi trong đầu. Multi-head attention lặp lại quá trình đó nhiều lần, mỗi **head** (đầu) có bộ ma trận trọng số riêng. Ví dụ minh họa: với "l'Afrique", một head có thể chú ý đến hành động, head khác đến thời điểm, head khác đến người thực hiện. Trên thực tế, mô hình tự học mỗi head nhìn vào đâu và không phải head nào cũng dễ diễn giải.

> [!WARNING] Thứ tự từ
> Phép tính self-attention tự nó không biết từ nào đứng trước. Nếu đảo thứ tự các từ, biểu diễn của mỗi từ vẫn y nguyên, chỉ đổi chỗ theo. Transformer phải bổ sung thông tin vị trí, gọi là **positional encoding** (mã hóa vị trí).

> [!NOTE] Giới hạn của song song
> Khi mô hình sinh văn bản, ví dụ dịch một câu, các từ đầu ra vẫn được tạo lần lượt vì từ sau phụ thuộc từ trước. Phần song song là việc tính attention trên những từ đã có, và khi huấn luyện khi cả câu đích đã biết.

> [!TIP] Cách nhớ công thức
> Đọc công thức theo ba chặng: so khớp bằng $QK^T$, biến điểm thành tỉ lệ bằng softmax, rồi trộn nội dung bằng cách nhân với $V$.

Self-attention cũng có chi phí. Với câu dài $T$ từ, ma trận điểm có kích thước $T \times T$. Câu dài gấp đôi thì số điểm phải tính và lưu tăng gấp bốn.

## 7. Ví dụ minh họa

Ví dụ minh họa: tính $A^{<3>}$ cho "l'Afrique" với $d_k = 4$. Các vector dưới đây được chọn nhỏ cho dễ tính tay, không lấy từ mô hình thật. Query của từ đang xét là $q^{<3>} = (2, 0, 2, 0)$.

| Từ | Key | Value | Điểm $q \cdot k$ | Điểm chia 2 | Trọng số |
|---|---|---|---|---|---|
| Jane | (1, 0, 0, 1) | (1, 0) | 2 | 1 | 0,164 |
| visite | (1, 1, 1, 0) | (0, 2) | 4 | 2 | 0,447 |
| l'Afrique | (1, 0, 0, 0) | (2, 1) | 2 | 1 | 0,164 |
| en | (0, 1, 0, 1) | (0, 0) | 0 | 0 | 0,060 |
| septembre | (0, 0, 1, 1) | (1, 1) | 2 | 1 | 0,164 |

**Bước 1. Tính điểm.** Lấy tích vô hướng của Query với từng Key. Với "visite": $2 \cdot 1 + 0 \cdot 1 + 2 \cdot 1 + 0 \cdot 0 = 4$. Lý do: tích vô hướng lớn khi hai vector cùng "bật" ở những chiều giống nhau.

**Bước 2. Chia tỉ lệ.** Vì $\sqrt{4} = 2$, các điểm thành $1, 2, 1, 0, 1$. Lý do: giữ cho softmax không quá gắt.

**Bước 3. Softmax.** Lũy thừa cơ số $e$ cho các giá trị xấp xỉ $2{,}718;\ 7{,}389;\ 2{,}718;\ 1;\ 2{,}718$, tổng khoảng $16{,}544$. Chia từng số cho tổng được cột trọng số. Tổng cột bằng 1, sai lệch nhỏ là do làm tròn.

**Bước 4. Trộn Value.** Nhân mỗi Value với trọng số rồi cộng lại:

$$A^{<3>} \approx 0{,}164(1,0) + 0{,}447(0,2) + 0{,}164(2,1) + 0{,}060(0,0) + 0{,}164(1,1)$$

Kết quả tính tay là $A^{<3>} \approx (0{,}657;\ 1{,}222)$. Biểu diễn mới của "l'Afrique" chịu ảnh hưởng mạnh nhất từ "visite".

**So sánh khi bỏ phép chia.** Đưa thẳng $2, 4, 2, 0, 2$ vào softmax thì trọng số của "visite" tăng từ khoảng $0{,}447$ lên khoảng $0{,}702$. Sự chú ý dồn mạnh vào một từ, đúng hiện tượng mà $\sqrt{d_k}$ giúp kiềm chế.

Đoạn mã sau tính cả 5 biểu diễn cùng lúc:

```python
import numpy as np

def softmax(z):
    z = z - z.max(axis=-1, keepdims=True)  # tránh tràn số
    e = np.exp(z)
    return e / e.sum(axis=-1, keepdims=True)

def attention(Q, K, V):
    d_k = K.shape[-1]
    scores = Q @ K.T / np.sqrt(d_k)  # (T, T)
    weights = softmax(scores)        # mỗi hàng có tổng bằng 1
    return weights @ V, weights

rng = np.random.default_rng(0)
T, d_x, d_k, d_v = 5, 8, 4, 2
X = rng.normal(size=(T, d_x))        # mỗi hàng là một từ
W_Q = rng.normal(size=(d_x, d_k))
W_K = rng.normal(size=(d_x, d_k))
W_V = rng.normal(size=(d_x, d_v))

A, weights = attention(X @ W_Q, X @ W_K, X @ W_V)
print(A.shape, weights.shape)
```

Trong mã, mỗi từ là một hàng nên phép chiếu viết là `X @ W_Q`. Đây là dạng chuyển vị của $q = W^Q x$. Trọng số ở đây là số ngẫu nhiên, chưa qua huấn luyện, nên chỉ dùng để kiểm tra kích thước.

## 8. Thực hành

Một câu có ba từ, $d_k = 4$. Cần tính biểu diễn của từ thứ nhất.

- Query: $q^{<1>} = (1, 1, 1, 1)$.
- Key: $k^{<1>} = (1, 1, 0, 0)$, $k^{<2>} = (1, -1, 0, 0)$, $k^{<3>} = (0, 0, 1, 1)$.
- Value: $v^{<1>} = (2, 0)$, $v^{<2>} = (0, 4)$, $v^{<3>} = (0, 2)$.

Tự làm trên giấy:

- [ ] Tính ba tích vô hướng.
- [ ] Chia cho $\sqrt{d_k}$.
- [ ] Tính ba trọng số bằng softmax và kiểm tra tổng bằng 1.
- [ ] Tính $A^{<1>}$.
- [ ] Nói bằng một câu từ nào đóng góp ít nhất và vì sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tích vô hướng lần lượt là $2, 0, 2$. Chia cho $\sqrt{4} = 2$ được $1, 0, 1$.

Lũy thừa: $2{,}718;\ 1;\ 2{,}718$, tổng khoảng $6{,}437$. Trọng số xấp xỉ $0{,}422;\ 0{,}155;\ 0{,}422$, tổng bằng 1 nếu bỏ qua sai số làm tròn.

$$A^{<1>} \approx 0{,}422(2,0) + 0{,}155(0,4) + 0{,}422(0,2) \approx (0{,}845;\ 1{,}466)$$

Từ thứ hai đóng góp trọng số ít nhất vì Key của nó có tích vô hướng với Query bằng 0. Trọng số vẫn lớn hơn 0 vì softmax luôn cho số dương.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Key với Value** — Key chỉ dùng để tính điểm so khớp với Query. Value mới là thứ được cộng theo trọng số để tạo đầu ra.
- **Nhầm điểm chú ý với trọng số chú ý** — điểm $q \cdot k$ có thể âm và có tổng bất kỳ. Trọng số là kết quả sau softmax, luôn dương và có tổng bằng 1 trên mỗi hàng.
- **Nhầm self-attention với attention trong seq2seq dùng RNN** — attention kiểu cũ dựa trên trạng thái ẩn tuần tự. Self-attention so các từ trong cùng một chuỗi qua Q, K, V và không cần hồi quy.
- **Nhầm multi-head với xử lý lần lượt từng từ** — mỗi head là một phép self-attention trên cả câu với bộ trọng số riêng. Các head có thể chạy song song.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài:

1. Vì sao xử lý tuần tự là một nút thắt, và Transformer tháo nó bằng cách nào?
2. Query, Key, Value đóng vai trò gì? Hãy dùng một câu tiếng Việt của riêng bạn làm ví dụ.
3. Chuyện gì xảy ra với softmax nếu bỏ $\sqrt{d_k}$ khi vector rất dài?
4. Cùng một từ ở hai câu khác nhau có thể nhận hai biểu diễn khác nhau nhờ bước nào?

## 11. Câu hỏi ôn tập

### Câu 1

Nhược điểm nào là chung cho cả RNN, GRU và LSTM, và được Transformer khắc phục?

A. Không nhận được đầu vào là các vector word embedding  
B. Phải tính lần lượt từng bước nên khó song song theo vị trí  
C. Không có tham số nào được học trong quá trình huấn luyện  
D. Chỉ xử lý được những chuỗi có độ dài cố định từ trước  

**Đáp án:** B. **Giải thích:** Trạng thái ở mỗi bước phụ thuộc bước trước nên phải tính tuần tự. A sai vì cả ba đều nhận embedding. C sai vì chúng có các ma trận trọng số được học. D sai vì mạng hồi quy xử lý được chuỗi có độ dài thay đổi.

### Câu 2

Trong self-attention, điểm chú ý giữa từ đang xét và một từ khác được tính từ cặp nào?

A. Value của từ đang xét và Key của từ khác  
B. Query của từ khác và Value của từ đang xét  
C. Query của từ đang xét và Key của từ khác  
D. Value của từ đang xét và Value của từ khác  

**Đáp án:** C. **Giải thích:** Query thể hiện điều từ đang xét cần tìm, Key là thông tin để so khớp với nó. A, B và D đều đưa Value vào bước tính điểm, trong khi Value chỉ dùng ở bước tổng hợp đầu ra.

### Câu 3

(chọn nhiều) Những phát biểu nào đúng về self-attention?

A. Cùng một từ có thể nhận biểu diễn khác nhau khi ngữ cảnh khác nhau  
B. Phải chạy xong một RNN để lấy trạng thái ẩn rồi mới tính được trọng số  
C. Biểu diễn của các từ trong câu có thể được tính song song  
D. Hai từ cách xa nhau vẫn có thể liên kết trực tiếp qua trọng số chú ý  

**Đáp án:** A, C, D. **Giải thích:** Đầu ra là tổng Value của các từ trong câu nên phụ thuộc ngữ cảnh, tính được song song, và mọi cặp từ đều được so trực tiếp. B sai vì self-attention không cần trạng thái ẩn tuần tự.

### Câu 4

Đúng hay sai: Trong công thức scaled dot-product attention, phép chia cho căn bậc hai của số chiều Key được thực hiện sau khi đã lấy softmax.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phép chia áp lên ma trận điểm trước softmax để điểm không quá lớn. Nếu chia sau softmax, tổng trọng số trên mỗi hàng không còn bằng 1.

### Câu 5

Một câu có hai từ. Sau khi đã chia cho căn số chiều, điểm chú ý của từ thứ nhất với hai từ lần lượt là 0 và $\ln 3$. Value của hai từ là (4, 0) và (0, 8). Biểu diễn attention của từ thứ nhất là gì?

A. (1, 6)  
B. (3, 2)  
C. (2, 4)  
D. (4, 8)  

**Đáp án:** A. **Giải thích:** Lũy thừa cho 1 và 3, nên trọng số là 0,25 và 0,75. Kết quả là 0,25 nhân (4, 0) cộng 0,75 nhân (0, 8), bằng (1, 6). B là kết quả khi đảo hai trọng số. C là trung bình đều, bỏ qua điểm số. D là cộng thẳng hai Value, không dùng trọng số.

### Câu 6

Giả sử An cài đặt self-attention cho vector Key nhiều chiều nhưng quên chia cho $\sqrt{d_k}$. Hệ quả nào dễ xảy ra nhất?

A. Các trọng số trên mỗi hàng không còn cộng lại bằng 1  
B. Ma trận điểm đổi kích thước nên không nhân được với Value  
C. Mọi từ nhận trọng số gần bằng nhau bất kể nội dung  
D. Softmax dồn gần hết trọng số vào ít từ, gradient rất nhỏ  

**Đáp án:** D. **Giải thích:** Tích vô hướng của vector dài dễ có độ lớn lớn, làm softmax bão hòa. A sai vì softmax luôn cho tổng bằng 1. B sai vì chia cho một số không ảnh hưởng kích thước. C mô tả hiện tượng ngược lại, xảy ra khi các điểm quá nhỏ.

### Câu 7

Tự luận ngắn: Vì sao một vector embedding cố định chưa đủ để biểu diễn từ trong câu, và self-attention giải quyết điều đó thế nào?

**Đáp án:** Nghĩa và khía cạnh cần chú ý của một từ thay đổi theo ngữ cảnh, trong khi embedding cố định giống nhau ở mọi câu. Self-attention so Query của từ với Key của các từ trong câu, rồi lấy tổng các Value theo trọng số để tạo ra biểu diễn mới gắn với ngữ cảnh đó.

### Câu 8

Multi-head attention khác với một lần self-attention ở điểm nào?

A. Đọc câu lần lượt từ trái sang phải bằng nhiều trạng thái ẩn  
B. Thay phép softmax bằng nhiều mạng hồi quy đặt nối tiếp nhau  
C. Chạy nhiều phép self-attention với các bộ trọng số khác nhau  
D. Chỉ cho mỗi từ chú ý đến đúng một từ đứng ngay trước nó  

**Đáp án:** C. **Giải thích:** Mỗi head có ma trận trọng số riêng nên tạo ra một biểu diễn khác, giúp nhìn câu từ nhiều góc độ. A và B đưa hồi quy trở lại, trái với ý tưởng Transformer. D mô tả một giới hạn không có trong multi-head attention.

## 12. Tóm tắt kiến thức

- RNN, GRU, LSTM xử lý tuần tự; GRU và LSTM giảm tiêu biến gradient nhưng tốn tính toán hơn.
- Transformer xử lý cả câu song song, dựa trên self-attention và multi-head attention, là nền tảng của BERT, GPT, T5.
- Mỗi từ sinh ra Query, Key, Value từ embedding qua ba ma trận học được.
- Biểu diễn của một từ là tổng các Value, với trọng số là softmax của tích Query và Key đã chia tỉ lệ.
- Công thức tổng quát: $\text{softmax}(QK^T / \sqrt{d_k})V$.
- Self-attention cho biểu diễn phụ thuộc ngữ cảnh, nhưng cần thêm thông tin vị trí để biết thứ tự từ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi, phần Transformer Network.
- Nên đọc thêm: bài báo "Attention Is All You Need"; các khái niệm scaled dot-product attention, multi-head attention, positional encoding.

## 14. Bài học tiếp theo

Học tiếp [Multi-head attention và kiến trúc Transformer](./02-multi-head-attention-va-kien-truc-transformer.md) để thấy nhiều head được ghép lại ra sao và self-attention nằm ở đâu trong encoder, decoder.
