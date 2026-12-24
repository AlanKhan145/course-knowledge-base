---
id: "dl5--16"
title: "Multi-head attention và kiến trúc Transformer"
description: "Sau bài này bạn giải thích được multi-head attention và lần theo được đường đi của dữ liệu qua encoder, decoder của Transformer."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "transformer", "multi-head-attention"]
objectives:
  - "Giải thích cách multi-head attention chạy nhiều self-attention song song rồi ghép kết quả"
  - "Mô tả các khối của encoder và decoder, và đường đi của Q, K, V giữa chúng"
  - "Vận dụng mặt nạ và mã hóa vị trí vào ví dụ nhỏ tính tay"
  - "So sánh BERT, DistilBERT và GPT theo hướng đọc ngữ cảnh và loại tác vụ"
prerequisites:
  - "Bài trước: Transformer và self-attention"
assessment: true
---

# Multi-head attention và kiến trúc Transformer

> [!SUMMARY] Tóm tắt nhanh
> Một phép self-attention chỉ cho một cách nhìn về quan hệ giữa các từ. Multi-head attention chạy nhiều cách nhìn song song, và Transformer xếp nó cùng vài khối đơn giản thành bộ mã hóa và bộ giải mã.

## 1. Tổng quan

Self-attention tạo cho mỗi từ một biểu diễn mới có tính đến các từ khác trong câu. Nhưng một từ thường liên hệ với câu theo nhiều kiểu cùng lúc: ai làm, làm gì, khi nào. **Multi-head attention** (chú ý đa đầu) giải quyết việc này bằng cách thực hiện self-attention nhiều lần với các bộ trọng số khác nhau. Bài này ghép cơ chế đó vào kiến trúc **Transformer** hoàn chỉnh, gồm cả mã hóa vị trí, mặt nạ và các mô hình nổi tiếng được xây từ nó.

## 2. Mục tiêu học tập

- [ ] Giải thích cách multi-head attention chạy nhiều self-attention song song rồi ghép kết quả.
- [ ] Mô tả các khối của encoder và decoder, và đường đi của Q, K, V giữa chúng.
- [ ] Vận dụng mặt nạ và mã hóa vị trí vào ví dụ nhỏ tính tay.
- [ ] So sánh BERT, DistilBERT và GPT theo hướng đọc ngữ cảnh và loại tác vụ.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [Transformer và self-attention](./01-transformer-va-self-attention.md). Hai điều cần nhớ:

- Mỗi từ có ba vector: **query** (điều từ này đang tìm), **key** (nhãn để từ khác dò tới) và **value** (nội dung sẽ được lấy đi).
- **Softmax** biến một dãy điểm số thành các trọng số không âm có tổng bằng 1.

## 4. Thử đoán trước

1. Nếu 8 phép self-attention dùng chung một bộ trọng số, chúng có cho kết quả khác nhau không?
2. Câu "chó cắn người" và "người cắn chó" gồm cùng các từ. Self-attention thuần túy lấy đâu ra thông tin thứ tự?
3. Khi huấn luyện mô hình dịch, ta đã có sẵn câu dịch đúng. Làm sao để mô hình không chép trước từ cần đoán?

## 5. Kiến thức cốt lõi

### 5.1. Từ một đầu chú ý đến nhiều đầu

Multi-head attention mở rộng self-attention bằng cách chạy nó $h$ lần song song. Mỗi lần gọi là một **head** (đầu chú ý) và có bộ trọng số riêng, nên có thể học một kiểu quan hệ riêng giữa các từ.

Có thể hình dung mỗi head đặt một câu hỏi về dữ liệu. Ví dụ với câu "Lan sẽ thăm Huế vào tháng sau":

| Head | Câu hỏi minh họa | Từ có thể được chú ý khi xét "thăm" |
|---|---|---|
| 1 | Điều gì đang xảy ra? | "Huế" |
| 2 | Khi nào chuyện này xảy ra? | "sẽ", "tháng sau" |
| 3 | Ai có liên quan? | "Lan" |

Đây chỉ là cách hình dung. Không ai gán câu hỏi cho từng head. Mô hình tự học trọng số, và nhiều head trong thực tế không có ý nghĩa dễ gọi tên.

### 5.2. Ba bước tính toán

Xếp biểu diễn của $T$ từ thành ma trận $X$, mỗi hàng là một từ, kích thước $(T, d_{model})$.

**Bước 1: biến đổi đầu vào.** Với head $i$, nhân $X$ với ba ma trận trọng số riêng:

$$Q_i = X W_i^Q,\quad K_i = X W_i^K,\quad V_i = X W_i^V$$

**Bước 2: attention trong từng head.**

$$\text{head}_i = \text{softmax}\left(\frac{Q_i K_i^T}{\sqrt{d_k}}\right) V_i$$

Tích $Q_i K_i^T$ chấm điểm mọi cặp từ. Chia cho $\sqrt{d_k}$ ($d_k$ là số chiều của key) giữ điểm số không quá lớn, tránh softmax bão hòa. Kết quả là một tập vector mới, mỗi từ một vector.

**Bước 3: hợp nhất.** **Concatenation** (nối) các head theo chiều đặc trưng, rồi nhân với ma trận đầu ra $W^O$:

$$\text{MultiHead} = \text{Concat}(\text{head}_1, \dots, \text{head}_h)\, W^O$$

Phép nối chỉ đặt các kết quả cạnh nhau. Chính $W^O$ mới trộn thông tin giữa các head.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Key không chỉ đại diện cho "các từ còn lại". Mọi từ trong câu, kể cả từ đang xét, đều có key và value. Vì vậy một từ có thể chú ý vào chính nó.

### 5.3. Toàn cảnh kiến trúc Transformer

Transformer là kiến trúc mạng nơ-ron dựa trên self-attention và multi-head attention, ban đầu nhắm tới dịch máy và xử lý ngôn ngữ tự nhiên. Nó gồm **encoder** (bộ mã hóa) đọc câu nguồn và **decoder** (bộ giải mã) sinh câu đích.

```mermaid
flowchart TD
    A["Câu nguồn: embedding cộng vị trí"] --> B["Encoder: multi-head attention"]
    B --> C["Encoder: mạng truyền thẳng"]
    D["Phần câu đích đã có: embedding cộng vị trí"] --> E["Decoder: masked multi-head attention"]
    E --> F["Decoder: attention với encoder"]
    C -->|"K và V"| F
    F --> G["Decoder: mạng truyền thẳng"]
    G --> H["Lớp tuyến tính và softmax"]
    H --> I["Từ tiếp theo"]
```

Sơ đồ lược bỏ kết nối dư và chuẩn hóa lớp bao quanh mỗi khối con.

### 5.4. Encoder

Encoder trích xuất thông tin ngữ nghĩa từ câu gốc. Mỗi khối mã hóa gồm:

- **Multi-head attention**: cho các từ trong câu trao đổi thông tin với nhau.
- **Feed-Forward Network** (FFN, mạng truyền thẳng): biến đổi biểu diễn của từng từ. Cùng một mạng được áp cho mọi vị trí.
- **Residual connection** (kết nối dư): cộng đầu vào của khối con vào đầu ra của nó.
- **Layer normalization** (chuẩn hóa lớp): chuẩn hóa các đặc trưng của từng từ, giúp huấn luyện ổn định.

Ở thiết kế gốc, mỗi khối con được bọc thành $\text{LayerNorm}(x + \text{Sublayer}(x))$. Đầu vào là embedding của câu cộng thông tin vị trí. Dữ liệu đi qua $N$ khối chồng lên nhau (thường $N = 6$), và đầu ra là ma trận biểu diễn của toàn bộ câu.

### 5.5. Decoder

Decoder sinh câu dịch dựa trên đầu ra của encoder. Mỗi khối giải mã có:

1. **Masked multi-head attention** (chú ý đa đầu có mặt nạ): mỗi vị trí chỉ được nhìn chính nó và các từ đã sinh trước đó.
2. **Attention với encoder**, thường gọi là **cross-attention** (chú ý chéo): $Q$ lấy từ decoder, còn $K$ và $V$ lấy từ đầu ra encoder.
3. **FFN**.

Cả ba đều kèm kết nối dư và chuẩn hóa lớp. Decoder cũng xếp nhiều khối.

Khi dịch, decoder bắt đầu với token **SOS** (bắt đầu câu). Nó sinh một từ, đưa từ đó trở lại làm đầu vào, rồi sinh từ tiếp theo. Vòng lặp dừng khi xuất hiện token **EOS** (kết thúc câu).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> FFN và chuẩn hóa lớp chưa tạo ra từ. Sau khối giải mã cuối cùng còn một lớp tuyến tính và softmax, cho xác suất trên toàn bộ từ vựng. Từ dự đoán được chọn từ phân phối đó.

### 5.6. Mã hóa vị trí

Self-attention không tự biết từ nào đứng trước. Nếu đảo thứ tự các từ, vector đầu ra của mỗi từ vẫn như cũ, chỉ đổi chỗ theo. **Positional encoding** (mã hóa vị trí) tạo một vector cho mỗi vị trí bằng hàm sin và cos, rồi **cộng** vào embedding của từ:

$$PE_{(pos,\,2j)} = \sin\left(\frac{pos}{10000^{2j/d_{model}}}\right),\quad PE_{(pos,\,2j+1)} = \cos\left(\frac{pos}{10000^{2j/d_{model}}}\right)$$

Ở đây $pos$ là vị trí của từ, còn $j$ đánh số cặp chiều. Ví dụ tính tay với $d_{model} = 4$:

| Vị trí | Chiều 0 | Chiều 1 | Chiều 2 | Chiều 3 |
|---|---|---|---|---|
| 0 | 0,000 | 1,000 | 0,000 | 1,000 |
| 1 | 0,841 | 0,540 | 0,010 | 1,000 |
| 2 | 0,909 | -0,416 | 0,020 | 1,000 |

Các chiều đầu dao động nhanh, các chiều sau dao động chậm. Nhờ vậy mỗi vị trí có một "chữ ký" riêng.

### 5.7. Mặt nạ khi huấn luyện

Khi huấn luyện, ta đã có câu dịch đúng và đưa cả câu vào decoder một lượt. Nếu không che, vị trí đang đoán sẽ nhìn thấy đáp án. Mặt nạ ẩn phần phía sau, buộc mô hình dự đoán từng từ chỉ dựa trên phần đã có, giống điều kiện khi dùng thật.

Cách làm: trước softmax, đặt điểm của các vị trí tương lai thành $-\infty$. Trọng số tương ứng sẽ bằng 0. Với câu đích "SOS I love tea", dấu "x" là vị trí được nhìn:

| Vị trí đang xử lý | SOS | I | love | tea | Cần đoán |
|---|---|---|---|---|---|
| SOS | x | | | | I |
| I | x | x | | | love |
| love | x | x | x | | tea |
| tea | x | x | x | x | EOS |

### 5.8. BERT, DistilBERT và GPT

| Mô hình | Phần Transformer dùng | Cách đọc ngữ cảnh | Phù hợp với |
|---|---|---|---|
| **BERT** (Bidirectional Encoder Representations from Transformers) | Encoder | Hai chiều | Hiểu ngữ nghĩa, trả lời câu hỏi |
| **DistilBERT** | Encoder, gọn hơn BERT | Hai chiều | Như BERT, khi cần nhanh và tiết kiệm tài nguyên |
| **GPT** (Generative Pre-trained Transformer) | Decoder, không có cross-attention | Một chiều, trái sang phải | Sinh văn bản, viết nội dung, hội thoại |

DistilBERT là phiên bản nhỏ và nhanh hơn của BERT nhưng vẫn giữ hiệu năng tốt. Nó được tạo bằng **knowledge distillation** (chưng cất tri thức): mô hình nhỏ học cách bắt chước mô hình lớn. Họ T5 cũng dùng multi-head attention, với cả encoder lẫn decoder.

## 6. Giải thích chi tiết

### Vì sao nhiều head giúp ích

Trong một head, trọng số của mỗi từ có tổng bằng 1. Chú ý nhiều vào chủ ngữ thì phải bớt chú ý vào trạng ngữ thời gian, rồi mọi thứ bị lấy trung bình vào một vector. Nhiều head tách các nhu cầu đó ra: mỗi head có phân bố trọng số riêng trong một không gian con riêng. Mô hình nhờ vậy có thông tin phong phú hơn và học được các quan hệ phức tạp hơn giữa các từ.

Điều kiện là các head phải có trọng số khác nhau. Trọng số được khởi tạo ngẫu nhiên khác nhau rồi học dần. Nếu mọi head giống hệt nhau, chúng cho cùng một kết quả.

### Vòng lặp và tính song song

Mô tả "với mỗi head $i$" dễ khiến ta nghĩ tới vòng lặp `for`. Thực tế các head không phụ thuộc nhau, nên được gộp vào phép nhân ma trận và tính song song, nhanh hơn đáng kể. Thường chọn $d_k = d_v = d_{model}/h$. Thiết kế gốc dùng $d_{model} = 512$, $h = 8$, nên mỗi head làm việc với 64 chiều. Tổng chi phí vì thế gần bằng một head dùng đủ số chiều.

> [!TIP] Kiểm tra bằng kích thước
> Đầu ra mỗi head có dạng $(T, d_v)$. Nối $h$ head được $(T, h \cdot d_v)$. Ma trận $W^O$ dạng $(h \cdot d_v, d_{model})$ đưa về $(T, d_{model})$. Nhờ đầu ra cùng kích thước đầu vào, ta cộng được kết nối dư và chồng được nhiều khối.

### Vai trò của kết nối dư và chuẩn hóa

Kết nối dư cho thông tin và gradient đi tắt qua khối con. Nhờ đó thông tin vị trí được cộng ở đầu vào vẫn truyền được lên các khối trên, và mạng sâu dễ huấn luyện hơn. Chuẩn hóa lớp giữ thang giá trị ổn định. Khác batch normalization, nó tính thống kê trên đặc trưng của từng từ, không phụ thuộc các mẫu khác trong batch.

> [!WARNING] Song song không phải lúc nào
> Khi huấn luyện, decoder xử lý mọi vị trí cùng lúc nhờ có sẵn câu đích và mặt nạ. Khi dịch thật, từ sau phụ thuộc từ trước vừa sinh, nên decoder vẫn phải sinh lần lượt.

### Giới hạn

> [!NOTE] Chi phí theo độ dài
> Mỗi head tính một bảng điểm $T \times T$. Câu dài gấp đôi thì bảng này lớn gấp bốn, nên văn bản rất dài tốn nhiều bộ nhớ và tính toán. Thêm head cũng không tự động làm mô hình tốt hơn, số head là siêu tham số cần thử.

Về mặt nạ: nó thường được giới thiệu như công cụ lúc huấn luyện, và đó là lúc nó quan trọng nhất. Lúc dự đoán, các từ tương lai chưa tồn tại, nhưng quy tắc "chỉ nhìn về trước" vẫn được giữ để mô hình hành xử đúng như khi học.

## 7. Ví dụ minh họa

Ví dụ minh họa: tính tay multi-head attention cho câu có 2 từ, với $d_{model} = 4$, $h = 2$, $d_k = d_v = 2$.

$$X = \begin{bmatrix} 2 & 0 & 0 & 1 \\ 0 & 2 & 0 & 1 \end{bmatrix}$$

Để dễ tính, giả sử head 1 có $W^Q = W^K = W^V$ chỉ lấy hai chiều đầu, head 2 chỉ lấy hai chiều sau, và $W^O$ là ma trận đơn vị. Mô hình thật sẽ học các ma trận này.

**Bước 1. Tạo Q, K, V.** Head 1 nhận các hàng $[2, 0]$ và $[0, 2]$. Head 2 nhận $[0, 1]$ và $[0, 1]$. Lý do: mỗi head nhìn dữ liệu qua một phép chiếu khác nhau.

**Bước 2. Head 1.** $QK^T$ có hàng đầu $[4, 0]$, hàng hai $[0, 4]$. Chia cho $\sqrt{2}$ được khoảng $2{,}83$ và $0$. Softmax hàng đầu cho $[0{,}944;\ 0{,}056]$. Nhân với $V$:

- Từ 1: $[1{,}888;\ 0{,}112]$
- Từ 2: $[0{,}112;\ 1{,}888]$

Head này khiến mỗi từ chủ yếu chú ý vào chính nó, vì hai từ khác hẳn nhau ở hai chiều này.

**Bước 3. Head 2.** Mọi điểm đều bằng $1/\sqrt{2}$, nên trọng số là $[0{,}5;\ 0{,}5]$. Cả hai từ nhận $[0, 1]$. Head này chia đều chú ý vì ở hai chiều sau, hai từ giống nhau.

**Bước 4. Nối và nhân $W^O$.**

$$\text{MultiHead} = \begin{bmatrix} 1{,}888 & 0{,}112 & 0 & 1 \\ 0{,}112 & 1{,}888 & 0 & 1 \end{bmatrix}$$

Đầu ra có dạng $(2, 4)$, bằng dạng của $X$. Cùng một câu, hai head cho hai kiểu phân bố chú ý khác nhau.

Đoạn mã sau thực hiện đúng phép tính này, kèm tùy chọn mặt nạ:

```python
import numpy as np

def softmax(z):
    z = z - z.max(axis=-1, keepdims=True)
    e = np.exp(z)
    return e / e.sum(axis=-1, keepdims=True)

def attention(Q, K, V, causal=False):
    scores = Q @ K.T / np.sqrt(K.shape[-1])
    if causal:
        future = np.triu(np.ones_like(scores), k=1).astype(bool)
        scores = np.where(future, -np.inf, scores)
    return softmax(scores) @ V

X = np.array([[2.0, 0, 0, 1], [0, 2.0, 0, 1]])
I = np.eye(4)
projections = [I[:, :2], I[:, 2:]]
heads = [attention(X @ W, X @ W, X @ W) for W in projections]
W_O = np.eye(4)
output = np.concatenate(heads, axis=-1) @ W_O
print(output.round(3))
```

Vòng lặp ở đây chỉ để dễ đọc. Các thư viện gộp mọi head vào một tensor để tính cùng lúc.

## 8. Thực hành

**Đề bài.**

1. Một lớp multi-head attention có $d_{model} = 512$, $h = 8$, $d_k = d_v = 64$, không dùng bias. Tính kích thước của mỗi $W_i^Q$ và tổng số tham số của lớp.
2. Trong decoder, vị trí thứ 2 của câu có 3 vị trí có điểm (đã chia $\sqrt{d_k}$) là $[1, 1, 3]$. Tính trọng số chú ý khi có mặt nạ.
3. Với cross-attention khi câu nguồn có 5 từ và decoder đang có 3 vị trí, bảng trọng số của một head có kích thước nào?

- [ ] Tôi đã tính số tham số của các head và của $W^O$.
- [ ] Tôi đã che đúng vị trí trước khi tính softmax.
- [ ] Tôi đã xác định $Q$ đến từ đâu, $K$ và $V$ đến từ đâu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Mỗi $W_i^Q$ có dạng $(512, 64)$, tức 32.768 tham số. Mỗi head có ba ma trận, tổng 98.304. Tám head là 786.432. $W^O$ dạng $(512, 512)$ có 262.144. Tổng cộng 1.048.576 tham số (tính tay).
2. Vị trí thứ 2 không được nhìn vị trí thứ 3, nên điểm thành $[1, 1, -\infty]$. Softmax cho $[0{,}5;\ 0{,}5;\ 0]$. Điểm 3 dù lớn nhất vẫn bị loại.
3. $Q$ đến từ 3 vị trí của decoder, $K$ và $V$ đến từ 5 từ của encoder. Bảng trọng số có dạng $(3, 5)$, mỗi hàng có tổng bằng 1.

</details>

## 9. Những lỗi thường gặp

- **Nhầm nhiều head với nhiều lớp.** Các head trong một lớp chạy song song trên cùng đầu vào. Các khối $N$ lớp chạy nối tiếp, khối sau nhận đầu ra khối trước.
- **Nhầm masked attention với cross-attention.** Masked attention là câu đích tự nhìn phần trước của nó. Cross-attention là câu đích nhìn sang câu nguồn, và được nhìn mọi từ nguồn.
- **Nhầm nối head với cộng head.** Nối làm số chiều thành $h \cdot d_v$ và giữ riêng kết quả từng head, sau đó $W^O$ mới trộn chúng.
- **Nhầm mã hóa vị trí với mặt nạ.** Mã hóa vị trí cho biết từ đứng ở đâu. Mặt nạ quy định vị trí nào được nhìn vị trí nào.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao một head là chưa đủ? Lấy một câu tiếng Việt làm ví dụ.
2. Kể đường đi của một câu cần dịch từ lúc vào encoder đến lúc decoder sinh EOS.
3. Nếu bỏ mặt nạ khi huấn luyện thì điều gì xảy ra, và vì sao kết quả lúc dùng thật sẽ kém?
4. Bạn sẽ chọn BERT, DistilBERT hay GPT cho một công việc cụ thể của mình? Vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong multi-head attention, điều gì cho phép các head học những quan hệ khác nhau?

A. Mỗi head chỉ được đọc một đoạn riêng gồm các từ liền nhau trong câu  
B. Mỗi head có bộ ma trận trọng số riêng để tạo Q, K, V  
C. Mỗi head được người thiết kế gán sẵn một loại câu hỏi ngữ pháp  
D. Mỗi head dùng một hàm kích hoạt khác nhau thay cho hàm softmax  

**Đáp án:** B. **Giải thích:** Trọng số riêng tạo ra các phép chiếu và phân bố chú ý khác nhau. A sai vì mọi head đều thấy cả câu. C sai vì vai trò của head được học từ dữ liệu. D sai vì các head dùng cùng công thức attention với softmax.

### Câu 2

Sau khi mỗi head tính xong, multi-head attention tạo đầu ra cuối cùng bằng cách nào?

A. Chọn kết quả của head có trọng số chú ý lớn nhất rồi bỏ các head còn lại  
B. Lấy tích từng phần tử của tất cả các head rồi áp dụng thêm một hàm softmax  
C. Nối kết quả các head lại rồi nhân với ma trận trọng số đầu ra  
D. Đưa kết quả head trước làm đầu vào cho head sau theo thứ tự từ 1 đến h  

**Đáp án:** C. **Giải thích:** Công thức là Concat các head rồi nhân $W^O$. A bỏ mất thông tin của các head khác. B không phải phép hợp nhất của multi-head attention. D sai vì các head độc lập và chạy song song.

### Câu 3

Trong lớp attention nối decoder với encoder của Transformer, Q, K, V lấy từ đâu?

A. Cả Q, K, V đều lấy từ đầu ra của khối mã hóa cuối cùng  
B. Q lấy từ encoder, còn K và V lấy từ phần câu đích đã sinh  
C. Q và K lấy từ decoder, còn V lấy từ embedding của câu nguồn  
D. Q lấy từ decoder, còn K và V lấy từ encoder  

**Đáp án:** D. **Giải thích:** Decoder đặt truy vấn để tìm thông tin trong câu nguồn đã được mã hóa. A làm mất vai trò của câu đích. B đảo ngược hai phía. C sai vì K và V đều đến từ đầu ra encoder, không phải từ embedding thô.

### Câu 4

Những phát biểu nào đúng về mã hóa vị trí và mặt nạ trong Transformer? (chọn nhiều)

A. Vector mã hóa vị trí tạo bằng hàm sin, cos được cộng vào embedding của từ  
B. Mặt nạ trong decoder che các từ đứng trước vị trí đang được xử lý  
C. Mặt nạ đặt điểm của vị trí bị che thành âm vô cùng trước khi tính softmax  
D. Self-attention tự biết thứ tự từ nên mã hóa vị trí chỉ dùng để tăng tốc  

**Đáp án:** A, C. **Giải thích:** A và C mô tả đúng hai cơ chế. B sai vì mặt nạ che các từ phía sau, không che phần đã có. D sai vì self-attention không chứa thông tin vị trí.

### Câu 5

Đúng hay sai: Khi dùng mô hình Transformer đã huấn luyện để dịch một câu mới, decoder sinh toàn bộ câu dịch trong một lượt vì các head tính song song.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các head song song trong một bước tính, nhưng mỗi từ mới phụ thuộc các từ đã sinh. Decoder bắt đầu từ SOS, sinh từng từ và dừng khi gặp EOS.

### Câu 6

Một lớp multi-head attention có 4 head, mỗi head cho đầu ra 32 chiều với mỗi từ. Câu có 10 từ. Ma trận sau khi nối các head, trước khi nhân ma trận đầu ra, có kích thước nào?

A. (10, 128)  
B. (40, 32)  
C. (10, 32)  
D. (4, 320)  

**Đáp án:** A. **Giải thích:** Phép nối theo chiều đặc trưng cho 4 × 32 = 128 chiều, vẫn giữ 10 hàng ứng với 10 từ. B nối nhầm theo chiều từ. C là đầu ra của một head. D trộn lẫn số head với số từ.

### Câu 7

Giả sử một nhóm cần một mô hình tự viết tiếp email từ vài từ đầu. Trong hai họ BERT và GPT, nên chọn họ nào và vì sao?

**Đáp án:** Nên chọn GPT, vì nó đọc ngữ cảnh một chiều từ trái sang phải và được huấn luyện để đoán từ tiếp theo, đúng với việc viết tiếp. BERT đọc ngữ cảnh hai chiều, hợp hơn với các tác vụ hiểu như trả lời câu hỏi.

## 12. Tóm tắt kiến thức

- Multi-head attention chạy $h$ phép self-attention song song, mỗi head có trọng số riêng, rồi nối lại và nhân $W^O$.
- Encoder gồm multi-head attention và FFN, mỗi khối con có kết nối dư và chuẩn hóa lớp, thường xếp 6 khối.
- Decoder có masked attention, attention với encoder và FFN, sinh từng từ từ SOS đến EOS.
- Mã hóa vị trí bằng sin, cos được cộng vào embedding để mô hình biết thứ tự từ.
- Mặt nạ ngăn decoder nhìn từ tương lai khi huấn luyện.
- BERT đọc hai chiều, DistilBERT là bản gọn của BERT, GPT đọc một chiều để sinh văn bản.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Deep Learning 5: Mô hình chuỗi.
- Nên tự đọc thêm: bài báo "Attention Is All You Need"; layer normalization; residual connection; teacher forcing; knowledge distillation; bài báo giới thiệu BERT.

## 14. Bài học tiếp theo

Tiếp tục với [Thực hành Hugging Face: nhận diện thực thể và hỏi đáp](./03-thuc-hanh-hugging-face-nhan-dien-thuc-the-va-hoi-dap.md) để dùng các mô hình Transformer đã huấn luyện sẵn vào hai tác vụ cụ thể.
