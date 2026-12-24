---
id: "dl5--08"
title: "Ứng dụng embeddings: cảm xúc và khử thiên lệch"
description: "Sau bài này bạn xây được bộ phân loại cảm xúc dựa trên word embeddings và giải thích được cách giảm thiên lệch giới tính trong các vector từ."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "word-embeddings", "sentiment-analysis", "debiasing"]
objectives:
  - "Giải thích bài toán phân loại cảm xúc và vai trò của embeddings khi dữ liệu có nhãn ít"
  - "So sánh cách lấy trung bình vector từ với cách dùng RNN"
  - "Vận dụng công thức trung hòa để khử thành phần thiên lệch của một vector từ"
  - "Liệt kê và phân biệt các bước khử thiên lệch trong word embeddings"
prerequisites:
  - "Bài trước: Word2vec, negative sampling và GloVe"
assessment: true
---

# Ứng dụng embeddings: cảm xúc và khử thiên lệch

> [!SUMMARY] Tóm tắt nhanh
> Word embeddings giúp phân loại cảm xúc tốt ngay cả khi có ít dữ liệu gán nhãn. Chúng cũng học theo định kiến trong văn bản, nên cần biết cách phát hiện và giảm thiên lệch đó.

## 1. Tổng quan

Bạn đã biết cách học một vector cho mỗi từ bằng word2vec, negative sampling hoặc GloVe. Bài này dùng các vector đó cho một việc rất thực tế: đọc một đoạn đánh giá và đoán người viết khen hay chê. Ta đi từ mô hình đơn giản đến mô hình dùng RNN để thấy trật tự từ quan trọng thế nào. Phần sau xét một mặt trái: embeddings có thể mang theo định kiến xã hội vào các hệ thống ra quyết định. Đây là bài nội dung cuối của phần NLP và word embeddings.

## 2. Mục tiêu học tập

- [ ] Giải thích bài toán phân loại cảm xúc và vai trò của embeddings khi dữ liệu có nhãn ít.
- [ ] So sánh cách lấy trung bình vector từ với cách dùng RNN.
- [ ] Vận dụng công thức trung hòa để khử thành phần thiên lệch của một vector từ.
- [ ] Liệt kê và phân biệt các bước khử thiên lệch trong word embeddings.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc trước bài [Word2vec, negative sampling và GloVe](./02-word2vec-negative-sampling-va-glove.md). Hai ý cần nhớ:

- **Embedding matrix** (ma trận nhúng) $E$ chứa mỗi từ một cột vector. Với từ $w$ có vector one-hot $o_w$, vector nhúng là $e_w = E o_w$.
- Hiệu hai vector từ có thể biểu diễn một quan hệ. Ví dụ, $e_{man} - e_{woman}$ gần giống $e_{king} - e_{queen}$.

## 4. Thử đoán trước

1. Câu "Hoàn toàn thiếu hương vị tốt, phục vụ tốt và không gian tốt" là khen hay chê? Một mô hình chỉ đếm từ sẽ đoán gì?
2. Nếu tập huấn luyện không có từ "tuyệt hảo", mô hình có cách nào vẫn hiểu từ này không?
3. Từ "bác sĩ" có nên nằm gần "đàn ông" hơn "phụ nữ" trong không gian vector không?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại cảm xúc là gì

**Sentiment classification** (phân loại cảm xúc) là phân tích một đoạn văn bản để xác định thái độ của người viết, chẳng hạn tích cực hay tiêu cực. Đầu vào $x$ là một chuỗi từ. Đầu ra $y$ là một nhãn, có thể là hai lớp hoặc thang từ 1 đến 5 sao.

Đây là một bài toán quan trọng trong **NLP** (xử lý ngôn ngữ tự nhiên), với các ứng dụng phổ biến:

- Đánh giá sản phẩm và dịch vụ.
- Phân tích dư luận trên mạng xã hội.
- Theo dõi phản hồi của khách hàng, kể cả qua chatbot.

### 5.2. Những khó khăn cần giải quyết

| Khó khăn | Biểu hiện | Hướng xử lý |
|---|---|---|
| Ít dữ liệu có nhãn | Theo tài liệu khóa học, tập huấn luyện có thể chỉ từ 10.000 đến 100.000 từ, đôi khi dưới 10.000 từ | Dùng embeddings đã học từ kho văn bản lớn |
| Từ hiếm | Một từ gần như không xuất hiện trong dữ liệu có nhãn nhưng vẫn cần được hiểu đúng | Biểu diễn từ bằng vector mang ngữ nghĩa |
| Độ dài câu khác nhau | Đánh giá có câu rất ngắn, có câu rất dài | Lấy trung bình vector hoặc dùng RNN |
| Trật tự từ | "Hoàn toàn thiếu hương vị tốt" có chữ "tốt" nhưng là lời chê | Dùng mô hình đọc theo thứ tự, như RNN |

Embeddings giúp ở đây vì đó là **transfer learning** (học chuyển giao). Vector từ được học từ một kho văn bản không nhãn rất lớn, rồi đem sang bài toán cảm xúc. Giả sử tập huấn luyện có "ngon" nhưng không có "tuyệt hảo". Nếu hai từ có vector gần nhau, bộ phân loại vẫn có cơ sở để coi "tuyệt hảo" là lời khen.

### 5.3. Cách đơn giản: trung bình vector từ

Các bước thực hiện:

1. Biểu diễn mỗi từ trong câu bằng vector one-hot $o_w$.
2. Nhân với ma trận nhúng: $e_w = E o_w$.
3. Cộng hoặc lấy trung bình các vector của câu.
4. Đưa kết quả vào bộ phân loại **softmax** để dự đoán nhãn.

Với câu có $T_x$ từ:

$$e_{avg} = \frac{1}{T_x}\sum_{t=1}^{T_x} e^{\langle t \rangle}, \qquad \hat{y} = \text{softmax}(W e_{avg} + b)$$

Giả sử embedding có 300 chiều và cần đoán 5 mức sao. Khi đó $e_{avg}$ có 300 phần tử dù câu dài hay ngắn, $W$ có hình $(5, 300)$ và $b$ có 5 phần tử.

```python
import numpy as np

def softmax(z):
    z = z - np.max(z)
    return np.exp(z) / np.sum(np.exp(z))

def predict(word_ids, E, W, b):
    # E: (n_e, vocab_size), W: (n_classes, n_e)
    e_avg = E[:, word_ids].mean(axis=1)
    return softmax(W @ e_avg + b)
```

Mã lấy thẳng các cột của $E$ theo chỉ số từ. Cách này cho cùng kết quả với phép nhân $E o_w$ nhưng không phải tạo vector one-hot rất dài.

Ưu điểm là dễ cài đặt và dùng được cho câu dài hay ngắn. Nhược điểm là bỏ hoàn toàn trật tự từ. Một câu chê có nhiều từ tích cực dễ bị đoán thành lời khen.

### 5.4. Cách nâng cao: đọc câu bằng RNN

Thay vì trộn các vector lại, ta đưa lần lượt từng vector vào **RNN** (mạng nơ-ron hồi quy). Trạng thái ẩn được cập nhật qua từng từ. Đầu ra ở bước cuối đi vào softmax. Đây là kiến trúc **many-to-one** (nhiều đầu vào, một đầu ra).

```mermaid
flowchart LR
    A["Các từ của câu"] --> B["Tra ma trận E"]
    B --> C["Vector từng từ theo thứ tự"]
    C --> D["RNN đọc lần lượt"]
    D --> E["Trạng thái ẩn cuối"]
    E --> F["Softmax"]
    F --> G["Nhãn cảm xúc"]
```

```python
import torch
from torch import nn

E = torch.randn(10000, 300)  # thay bằng embeddings đã huấn luyện trước

class SentimentRNN(nn.Module):
    def __init__(self, E, n_hidden=64, n_classes=5):
        super().__init__()
        self.emb = nn.Embedding.from_pretrained(E, freeze=True)
        self.rnn = nn.LSTM(E.shape[1], n_hidden, batch_first=True)
        self.out = nn.Linear(n_hidden, n_classes)

    def forward(self, word_ids):  # (batch, T_x)
        _, (h_n, _) = self.rnn(self.emb(word_ids))
        return self.out(h_n[-1])  # logits, chưa qua softmax
```

Trong PyTorch, hàm mất mát `nn.CrossEntropyLoss` nhận thẳng logits nên mô hình không tự gọi softmax. Lưu ý PyTorch xếp ma trận nhúng theo hình (số từ, số chiều), ngược với $E$ trong công thức. Khi các câu trong một lô được đệm cho bằng độ dài, cần lấy trạng thái ở từ thật cuối cùng, ví dụ bằng `pack_padded_sequence`.

| Tiêu chí | Trung bình vector | RNN |
|---|---|---|
| Trật tự từ | Không xét | Có xét |
| Phủ định như "không tốt chút nào" | Dễ đoán sai | Có khả năng học được |
| Nhu cầu dữ liệu có nhãn | Thấp hơn | Cao hơn |
| Tài nguyên tính toán | Ít | Nhiều hơn |
| Độ phức tạp cài đặt | Thấp | Cao hơn |

### 5.5. Thiên lệch trong word embeddings

Các thuật toán học máy ngày càng được tin dùng để hỗ trợ hoặc đưa ra quyết định quan trọng. Vì vậy cần bảo đảm chúng không mang **bias** (thiên lệch) ngoài ý muốn về giới tính, sắc tộc, xu hướng tính dục hay tình trạng kinh tế - xã hội. Ở đây "bias" nói về định kiến, không phải hệ số $b$ của mạng nơ-ron.

Embeddings học được quan hệ hữu ích, như "đàn ông" với "phụ nữ" giống "vua" với "nữ hoàng". Nhưng chúng cũng có thể trả lời "đàn ông" với "lập trình viên" giống "phụ nữ" với "nội trợ". Một ví dụ khác là gán cha với "bác sĩ" còn mẹ với "y tá". Đó là định kiến có sẵn trong văn bản huấn luyện.

Hậu quả xuất hiện khi các vector này nằm trong hệ thống tuyển sinh đại học, tìm việc làm, xét duyệt khoản vay hay tư pháp hình sự. Một nhóm người có thể bị bất lợi chỉ vì mô hình lặp lại định kiến cũ.

### 5.6. Ba bước giảm thiên lệch

**Bước 1: xác định hướng thiên lệch** (bias direction). Lấy hiệu các cặp từ chỉ khác nhau về giới, như $e_{he} - e_{she}$ và $e_{male} - e_{female}$, rồi lấy trung bình:

$$g = \frac{1}{2}\left[(e_{he} - e_{she}) + (e_{male} - e_{female})\right]$$

**Bước 2: neutralize** (trung hòa). Với từ không mang giới tính theo định nghĩa, như "bác sĩ" hay "bảo mẫu", ta bỏ thành phần nằm trên hướng $g$:

$$e^{bias} = \frac{e \cdot g}{\lVert g \rVert_2^2}\, g, \qquad e^{debiased} = e - e^{bias}$$

Nói cách khác, vector được chiếu lên không gian vuông góc với hướng thiên lệch. Các thông tin nghĩa ở những hướng khác được giữ lại.

**Bước 3: equalize** (cân bằng). Xét các cặp từ khác nhau về giới theo định nghĩa: "grandmother" và "grandfather", "girl" và "boy", "sister" và "brother", "daughter" và "son". Ta chỉnh sao cho hai từ trong mỗi cặp cách đều mọi từ đã trung hòa. Trước khi cân bằng, "babysitter" có thể gần "grandmother" hơn "grandfather". Sau khi cân bằng, hai khoảng cách đó bằng nhau.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Các cặp như "grandmother" và "grandfather" không phải từ trung tính. Chúng mang giới tính theo định nghĩa. Mục tiêu cân bằng là hai từ trong một cặp cách đều mỗi từ trung tính, không phải làm khoảng cách giữa các cặp bằng nhau.

## 6. Giải thích chi tiết

### Vì sao trung bình vector thua ở câu phủ định

Phép cộng có tính giao hoán: đổi chỗ các số hạng thì tổng không đổi. Vì vậy hai câu cùng tập từ nhưng khác thứ tự sẽ cho cùng một $e_{avg}$, và bộ phân loại buộc phải trả cùng một kết quả. Thêm dữ liệu không sửa được điều này, vì thông tin về thứ tự đã mất từ trước khi vào softmax.

RNN xử lý từ sau dựa trên trạng thái đã tích lũy từ các từ trước. Nhờ đó nó có thể học rằng "thiếu" đứng trước làm đổi nghĩa của cụm "hương vị tốt". Với câu dài, nên dùng GRU hoặc LSTM để giữ thông tin ở xa tốt hơn.

> [!TIP] Mẹo chọn mô hình
> Hãy chạy cách trung bình vector trước để làm mốc so sánh. Sau đó mới thử RNN và xem nó sửa được những câu sai nào, đặc biệt là câu phủ định.

Embeddings cải thiện kết quả khi nhãn ít, nhưng không giải quyết mọi thứ. Vector học từ ngữ cảnh chung có thể đặt "tốt" và "tệ" khá gần nhau, vì hai từ hay đứng ở vị trí giống nhau. Mỉa mai và từ đa nghĩa cũng vẫn khó.

### Vì sao phải phân biệt từ cần trung hòa

Không phải mọi liên hệ với giới tính đều là định kiến. "Bà" là phụ nữ theo định nghĩa, nên xóa thành phần giới sẽ làm mất nghĩa của từ. "Beard" (râu) gần "male" hơn do đặc điểm sinh học, nên cũng không nên trung hòa một cách máy móc. Ngược lại, nghề "bác sĩ" không gắn với giới nào theo định nghĩa.

Để chia hai nhóm trên cả từ điển, người ta huấn luyện một **classifier** (bộ phân loại) xác định từ nào mang giới tính theo định nghĩa. Các từ còn lại mới đem trung hòa. Số cặp cần cân bằng khá nhỏ nên có thể chọn bằng tay.

### Công thức cân bằng

Giả sử mọi vector có độ dài 1 và $w_1, w_2$ là một cặp cần cân bằng. Gọi $\mu = (e_{w1} + e_{w2})/2$. Tách $\mu$ thành phần $\mu_B$ nằm trên hướng $g$ và phần $\mu_\perp = \mu - \mu_B$ vuông góc với $g$. Gọi $e_{wB}$ là hình chiếu của $e_w$ lên $g$. Vector mới của mỗi từ $w$ trong cặp là:

$$e_w^{eq} = \mu_\perp + \sqrt{1 - \lVert \mu_\perp \rVert_2^2}\;\frac{e_{wB} - \mu_B}{\lVert e_{wB} - \mu_B \rVert_2}$$

Hai vector mới có phần vuông góc giống hệt nhau, còn phần trên trục giới bằng nhau về độ lớn và ngược dấu. Một từ đã trung hòa không có phần trên trục giới, nên nó cách đều cả hai.

> [!WARNING] Giới hạn của khử thiên lệch
> Ba bước trên chỉ giảm thành phần thiên lệch đo được theo hướng đã chọn. Định kiến vẫn có thể ẩn trong cách các từ tụ thành cụm. Cần kiểm tra lại hệ thống hoàn chỉnh trên từng nhóm người dùng, không chỉ kiểm tra vector.

> [!NOTE] Ghi chú về hướng thiên lệch
> Lấy trung bình vài hiệu vector là cách trình bày đơn giản. Phương pháp đầy đủ dùng SVD hoặc PCA trên nhiều cặp từ, và hướng thiên lệch có thể là một không gian con nhiều chiều. Với sắc tộc hay các loại thiên lệch khác, cần chọn các cặp hoặc nhóm từ phù hợp riêng.

## 7. Ví dụ minh họa

Ví dụ minh họa: dùng vector 2 chiều tự đặt để tính tay. Trục thứ nhất mang thông tin giới (dương là nam), trục thứ hai mang nghĩa khác.

| Từ | Vector |
|---|---|
| he | (0,8; 0,6) |
| she | (−0,8; 0,6) |
| male | (0,6; 0,8) |
| female | (−0,6; 0,8) |
| babysitter | (−0,28; 0,96) |
| grandfather | (0,8; 0,6) |
| grandmother | (−0,6; 0,8) |

**Bước 1: tìm hướng thiên lệch.** Hai hiệu là (1,6; 0) và (1,2; 0), trung bình được $g = (1{,}4;\ 0)$. Lấy nhiều cặp giúp giảm ảnh hưởng của nét riêng trong một cặp.

**Bước 2: đo tình trạng ban đầu.** Khoảng cách từ "babysitter" đến "grandmother" khoảng 0,36, còn đến "grandfather" khoảng 1,14. Từ chỉ nghề đang nghiêng rõ về phía nữ.

**Bước 3: trung hòa "babysitter".** Ta có $e \cdot g = -0{,}392$ và $\lVert g \rVert_2^2 = 1{,}96$, nên $e^{bias} = -0{,}2\,g = (-0{,}28;\ 0)$. Vector mới là (0; 0,96).

**Bước 4: kiểm tra lại.** Khoảng cách đến "grandmother" là khoảng 0,62, đến "grandfather" khoảng 0,88. Vẫn lệch, vì bản thân hai từ ông bà chưa đối xứng qua trục vuông góc với $g$. Do đó cần thêm bước cân bằng.

**Bước 5: cân bằng cặp ông bà.** $\mu = (0{,}1;\ 0{,}7)$, nên $\mu_B = (0{,}1;\ 0)$ và $\mu_\perp = (0;\ 0{,}7)$. Hệ số là $\sqrt{1 - 0{,}49} \approx 0{,}714$. Kết quả:

- "grandfather" mới: (0,714; 0,7).
- "grandmother" mới: (−0,714; 0,7).

Cả hai giờ cách "babysitter" khoảng 0,76. Mô hình không còn coi việc trông trẻ gần bà hơn gần ông.

## 8. Thực hành

**Đề bài.** Cho embedding 2 chiều tự đặt: "không" = (−0,2; 0,4), "dở" = (−0,8; 0,2), "mà" = (0; 0,2), "ngon" = (1,0; 0,2).

- [ ] Tính $e_{avg}$ của câu "không dở mà ngon".
- [ ] Tính $e_{avg}$ của câu "không ngon mà dở".
- [ ] Giải thích bộ phân loại trung bình vector sẽ xử lý hai câu này ra sao.
- [ ] Với hướng thiên lệch $g = (1;\ 1)$, trung hòa vector $e = (3;\ 1)$ rồi kiểm tra kết quả vuông góc với $g$.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

1. Tổng bốn vector là (0; 1,0), nên $e_{avg} = (0;\ 0{,}25)$.
2. Câu thứ hai dùng đúng bốn từ đó, nên cũng có $e_{avg} = (0;\ 0{,}25)$.
3. Hai câu có nghĩa trái ngược nhưng đầu vào của softmax giống hệt, nên xác suất dự đoán giống hệt. Ít nhất một câu sẽ không được đoán đúng. Cần mô hình xét thứ tự, như RNN.
4. $e \cdot g = 4$ và $\lVert g \rVert_2^2 = 2$, nên $e^{bias} = 2g = (2;\ 2)$. Suy ra $e^{debiased} = (1;\ -1)$. Kiểm tra: $1 \cdot 1 + (-1) \cdot 1 = 0$, đúng là vuông góc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm có từ khen với câu khen** — phải xét phủ định và thứ tự, ví dụ "thiếu hương vị tốt" là lời chê.
- **Nhầm trung hòa với cân bằng** — trung hòa sửa từ trung tính như "bác sĩ"; cân bằng sửa cặp từ có giới như "ông" và "bà".
- **Nhầm mọi liên hệ giới tính với định kiến** — nghĩa giới có trong định nghĩa của từ cần được giữ.
- **Nhầm embeddings đã khử thiên lệch với hệ thống công bằng** — dữ liệu nhãn, mô hình phía sau và cách dùng kết quả vẫn có thể gây thiên lệch.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao embeddings giúp ích khi chỉ có ít đánh giá được gán nhãn?
2. Khi nào cách trung bình vector là đủ, khi nào cần RNN?
3. Định kiến đi từ văn bản huấn luyện vào quyết định thực tế bằng con đường nào?
4. Trung hòa và cân bằng khác nhau ở loại từ được sửa và kết quả đạt được ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Một mô hình cảm xúc lấy trung bình vector từ rồi đưa vào softmax. Hạn chế nào xuất phát trực tiếp từ phép lấy trung bình?

A. Không nhận được những câu có độ dài khác với độ dài câu trong tập huấn luyện  
B. Không phân biệt được hai câu cùng tập từ nhưng khác thứ tự  
C. Không dùng được embeddings đã huấn luyện trước trên một kho văn bản lớn  
D. Không dự đoán được nhiều hơn hai mức cảm xúc cho cùng một đoạn đánh giá  

**Đáp án:** B. **Giải thích:** Phép cộng không phụ thuộc thứ tự nên hai câu đó có cùng vector trung bình. A sai vì trung bình luôn cho vector cùng kích thước. C sai vì cách này dùng được embeddings có sẵn. D sai vì softmax xử lý được nhiều lớp.

### Câu 2

Giả sử một quán ăn chỉ có vài nghìn câu đánh giá đã gán nhãn. Vì sao dùng embeddings huấn luyện trước vẫn có ích?

A. Vì embeddings tự gán thêm nhãn khen hoặc chê chính xác cho mọi câu chưa có nhãn  
B. Vì embeddings làm cho trật tự từ trong câu không còn ảnh hưởng đến ý nghĩa  
C. Vì từ hiếm hoặc chưa gặp có thể có vector gần những từ đã gặp khi huấn luyện  
D. Vì embeddings bảo đảm bộ phân loại không bao giờ bị quá khớp trên dữ liệu nhỏ  

**Đáp án:** C. **Giải thích:** Kiến thức ngữ nghĩa học từ kho văn bản lớn được chuyển sang bài toán nhỏ. A sai vì embeddings không tạo nhãn. B sai vì trật tự từ vẫn quan trọng. D sai vì quá khớp vẫn có thể xảy ra.

### Câu 3

Hướng thiên lệch là $g = (1; 0)$ và một từ trung tính có vector $e = (2; 3)$. Sau bước trung hòa, vector của từ này là gì?

A. (2; 0)  
B. (−2; 3)  
C. (1; 3)  
D. (0; 3)  

**Đáp án:** D. **Giải thích:** Thành phần thiên lệch là hình chiếu của $e$ lên $g$, bằng (2; 0), nên $e - (2; 0) = (0; 3)$. A là chính thành phần bị loại bỏ. B là phép lật dấu, không phải phép chiếu. C chỉ trừ đi $g$ mà không tính độ lớn hình chiếu.

### Câu 4

Khi khử thiên lệch giới tính, những từ nào dưới đây cần được trung hòa? (chọn nhiều)

A. doctor (bác sĩ)  
B. grandmother (bà)  
C. babysitter (bảo mẫu)  
D. grandfather (ông)  

**Đáp án:** A, C. **Giải thích:** "Doctor" và "babysitter" chỉ công việc, không gắn với giới nào theo định nghĩa. "Grandmother" và "grandfather" mang giới tính theo định nghĩa nên không trung hòa; chúng được xử lý ở bước cân bằng.

### Câu 5

Đúng hay sai: Chỉ cần trung hòa từ "bảo mẫu" là từ này chắc chắn cách đều hai vector "bà" và "ông".

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trung hòa chỉ sửa vector "bảo mẫu". Nếu "bà" và "ông" chưa đối xứng với nhau qua không gian vuông góc với hướng giới thì hai khoảng cách vẫn khác nhau, nên cần bước cân bằng.

### Câu 6

Bước cân bằng cho một cặp như "sister" và "brother" nhằm đạt điều gì?

A. Hai từ cách đều mỗi từ trung tính và chỉ khác nhau theo hướng giới tính  
B. Hai từ trở thành cùng một vector để mô hình không còn phân biệt được giới tính  
C. Khoảng cách giữa "sister" và "brother" bằng đúng khoảng cách giữa mọi cặp từ khác  
D. Cả hai từ bị xóa thành phần giới tính giống như cách xử lý từ chỉ nghề nghiệp  

**Đáp án:** A. **Giải thích:** Cân bằng giữ sự khác nhau về giới nhưng làm cặp từ đối xứng, nên từ trung tính không nghiêng về bên nào. B và D làm mất nghĩa giới vốn có trong định nghĩa. C không phải mục tiêu của bước này.

### Câu 7

Cách nào phù hợp để ước lượng hướng thiên lệch giới tính trong không gian embedding?

A. Lấy trung bình vector của mọi từ chỉ nghề nghiệp xuất hiện trong từ điển  
B. Lấy vector của một từ trung tính trừ đi vector trung bình của toàn bộ từ điển  
C. Lấy trung bình hiệu vector của các cặp như he và she, male và female  
D. Lấy tổng hai vector he và she rồi chuẩn hóa kết quả về độ dài bằng một  

**Đáp án:** C. **Giải thích:** Hiệu của các cặp chỉ khác nhau về giới làm nổi bật đúng thành phần giới tính. A và B trộn nhiều loại nghĩa nên không tách được giới. D giữ phần chung của hai từ và làm triệt tiêu phần khác nhau.

### Câu 8

Câu hỏi tự luận ngắn: Vì sao RNN thường xử lý câu "Không tốt chút nào" hợp lý hơn cách lấy trung bình vector từ?

**Đáp án:** RNN đọc lần lượt từng từ và mang theo trạng thái ẩn, nên có thể học được rằng từ "không" đứng trước làm đảo nghĩa của "tốt". Cách lấy trung bình bỏ mất thứ tự nên không biết từ phủ định tác động lên từ nào.

## 12. Tóm tắt kiến thức

- Phân loại cảm xúc xác định thái độ người viết, dùng cho đánh giá sản phẩm, mạng xã hội và phản hồi khách hàng.
- Embeddings huấn luyện trước bù đắp một phần cho việc thiếu dữ liệu có nhãn.
- Trung bình vector đơn giản và nhận câu dài ngắn tùy ý, nhưng bỏ trật tự từ.
- RNN kiểu nhiều vào, một ra xét được ngữ cảnh và phủ định, đổi lại cần nhiều dữ liệu và tính toán hơn.
- Embeddings có thể phản ánh định kiến trong văn bản và ảnh hưởng đến các quyết định quan trọng.
- Khử thiên lệch gồm xác định hướng, trung hòa từ trung tính và cân bằng cặp từ có giới; cách này giảm chứ không loại hết thiên lệch.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi, phần ứng dụng word embeddings.
- Nên tự đọc thêm: bài báo "Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings" của Bolukbasi và cộng sự; bài báo "Lipstick on a Pig" của Gonen và Goldberg; khái niệm transfer learning, many-to-one RNN và fairness in machine learning.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: NLP và word embeddings](./04-on-tap-nlp-va-word-embeddings.md). Bài này giúp bạn nối lại cách biểu diễn từ, cách học embeddings và hai ứng dụng vừa học trước khi sang mô hình sequence to sequence.
