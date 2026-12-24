---
id: "dl5--10"
title: "Mô hình sequence to sequence"
description: "Sau bài này bạn giải thích được kiến trúc encoder–decoder, xem dịch máy là mô hình ngôn ngữ có điều kiện và nêu được vì sao phải tìm câu có xác suất cao nhất."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "seq2seq", "encoder-decoder", "machine-translation"]
objectives:
  - "Giải thích vai trò của encoder và decoder trong mô hình sequence to sequence"
  - "So sánh mô hình dịch máy với mô hình ngôn ngữ bằng khái niệm xác suất có điều kiện"
  - "Liệt kê các ứng dụng của seq2seq và mô tả cách ghép CNN với RNN để tạo chú thích ảnh"
  - "Vận dụng quy tắc nhân xác suất để so sánh các câu đầu ra ứng viên"
prerequisites:
  - "Bài trước: Ôn tập: NLP và word embeddings"
assessment: true
---

# Mô hình sequence to sequence

> [!SUMMARY] Tóm tắt nhanh
> Mô hình sequence to sequence biến một chuỗi đầu vào thành một chuỗi đầu ra có độ dài có thể khác hẳn. Đây là nền tảng của dịch máy, nhận dạng tiếng nói, tạo chú thích ảnh, và là điểm xuất phát để hiểu cơ chế attention.

## 1. Tổng quan

Câu tiếng Pháp "Jane visite l'Afrique en septembre" có 5 từ nếu tách theo khoảng trắng. Bản tiếng Anh "Jane is visiting Africa in September" lại có 6 từ, và từ thứ mấy ứng với từ thứ mấy không hề cố định. Một RNN sinh đúng một đầu ra cho mỗi đầu vào không xử lý được tình huống này. Mô hình **sequence to sequence** (Seq2Seq, chuỗi sang chuỗi) giải quyết bằng cách đọc hết đầu vào trước, rồi mới viết đầu ra. Bài này mở đầu phần seq2seq, attention và tiếng nói của khóa.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của encoder và decoder trong mô hình sequence to sequence.
- [ ] So sánh được mô hình dịch máy với mô hình ngôn ngữ bằng khái niệm xác suất có điều kiện.
- [ ] Liệt kê được các ứng dụng của seq2seq và mô tả được cách ghép CNN với RNN để tạo chú thích ảnh.
- [ ] Vận dụng được quy tắc nhân xác suất để so sánh các câu đầu ra ứng viên.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: NLP và word embeddings](../02-word-embeddings/04-on-tap-nlp-va-word-embeddings.md). Bạn cần nhớ hai ý:

- **RNN** (mạng nơ-ron hồi quy) đọc chuỗi theo từng bước và mang theo một trạng thái ẩn tóm tắt những gì đã đọc. **LSTM** và **GRU** là hai biến thể giữ thông tin xa tốt hơn.
- **Mô hình ngôn ngữ** ước lượng xác suất của một câu bằng cách dự đoán lần lượt từng từ dựa trên các từ đứng trước. Mỗi từ thường được đưa vào mạng dưới dạng vector, chẳng hạn một **word embedding**.

## 4. Thử đoán trước

1. Muốn dịch một câu, mạng nên dịch ngay từng từ khi vừa đọc, hay đọc hết câu rồi mới dịch? Vì sao?
2. Mô hình sinh câu đầu ra từng từ một. Làm sao nó biết khi nào nên dừng?
3. Nếu ở mỗi bước đều chọn từ có xác suất cao nhất, câu thu được có chắc là câu có xác suất cao nhất không?

## 5. Kiến thức cốt lõi

### 5.1. Seq2seq là gì và dùng ở đâu

Seq2seq là một kiến trúc **deep learning** (học sâu) chuyển một chuỗi đầu vào thành một chuỗi đầu ra. Độ dài đầu vào $T_x$ và độ dài đầu ra $T_y$ không cần bằng nhau.

| Ứng dụng | Đầu vào | Đầu ra |
|---|---|---|
| **Machine translation** (dịch máy) | Câu ở ngôn ngữ nguồn | Câu ở ngôn ngữ đích |
| **Speech recognition** (nhận dạng tiếng nói) | Tín hiệu âm thanh | Văn bản |
| **Automatic subtitling** (tạo phụ đề tự động) | Tiếng nói của đoạn phim | Các dòng phụ đề |
| **Text summarization** (tóm tắt văn bản) | Văn bản dài | Bản tóm tắt ngắn |
| **Image captioning** (tạo chú thích ảnh) | Một bức ảnh | Câu mô tả ảnh |

Trường hợp cuối hơi đặc biệt: đầu vào là ảnh chứ không phải chuỗi. Nó vẫn thuộc cùng họ vì phần sinh đầu ra hoạt động y hệt.

### 5.2. Encoder và decoder

Mô hình gồm hai mạng nối tiếp nhau.

**Encoder network** (mạng mã hóa) nhận câu cần dịch, ví dụ câu tiếng Pháp. Nó thường là một RNN dùng ô LSTM hoặc GRU, đọc từng từ một. Đọc xong cả câu, nó xuất ra một vector biểu diễn toàn bộ câu, hay gọi là vector ngữ nghĩa.

**Decoder network** (mạng giải mã) nhận vector đó và sinh câu đầu ra, ví dụ câu tiếng Anh, từng từ một. Nó bắt đầu bằng từ đầu tiên. Từ vừa sinh được đưa lại làm đầu vào để sinh từ kế tiếp. Quá trình dừng khi decoder sinh ra **token** (ký hiệu đơn vị) đặc biệt `<end>`, báo hiệu hết câu.

```mermaid
flowchart LR
    A["Câu nguồn tiếng Pháp"] --> B["Encoder RNN"]
    B --> C["Vector biểu diễn câu"]
    C --> D["Decoder RNN"]
    D --> E["Sinh một từ tiếng Anh"]
    E -->|"đưa từ vừa sinh vào lại"| D
    E --> F["Gặp token end thì dừng"]
```

Đoạn mã NumPy dưới đây là bộ khung tối giản của hai phần, lược bỏ bias. `xs` là danh sách vector từ của câu nguồn, `E` là bảng embedding của từ đích. Các ma trận trọng số phải được huấn luyện thì kết quả mới có nghĩa.

```python
import numpy as np

def rnn_step(a, x, W_aa, W_ax):
    return np.tanh(W_aa @ a + W_ax @ x)

def encode(xs, W_aa, W_ax):
    a = np.zeros(W_aa.shape[0])
    for x in xs:
        a = rnn_step(a, x, W_aa, W_ax)
    return a  # vector biểu diễn cả câu

def greedy_decode(a, E, W_aa, W_ax, W_ya, start_id, end_id, max_len=20):
    y_id, output = start_id, []
    for _ in range(max_len):
        a = rnn_step(a, E[y_id], W_aa, W_ax)
        y_id = int(np.argmax(W_ya @ a))  # từ có điểm cao nhất
        if y_id == end_id:
            break
        output.append(y_id)
    return output
```

Encoder và decoder có bộ trọng số riêng. Hàm `greedy_decode` chọn ngay từ tốt nhất ở mỗi bước, gọi là **greedy search** (tìm kiếm tham lam). Bạn sẽ thấy ở phần ví dụ vì sao cách này chưa đủ tốt.

### 5.3. Huấn luyện mô hình dịch máy

Bạn cần một tập dữ liệu song ngữ gồm nhiều cặp câu, chẳng hạn Pháp – Anh. Trong mỗi cặp:

- **Input sequence** (chuỗi đầu vào) là câu gốc tiếng Pháp.
- **Output sequence** (chuỗi đầu ra) là câu dịch tiếng Anh.

Encoder đọc câu gốc và tạo vector. Decoder dùng vector này để dự đoán từng từ của câu dịch. Sai lệch giữa dự đoán và câu dịch thật tạo thành hàm mất mát cross-entropy. Gradient lan truyền ngược qua cả decoder lẫn encoder, nên hai mạng được học cùng nhau.

Khi huấn luyện, decoder thường nhận từ đúng của bước trước thay vì từ do chính nó đoán. Kỹ thuật này gọi là **teacher forcing** (dạy kèm bằng đáp án). Lúc sử dụng thật không có đáp án, nên decoder phải dùng lại từ nó vừa sinh.

Cách làm đơn giản này cho kết quả tốt khi có đủ dữ liệu song ngữ, dùng RNN đủ mạnh (LSTM hoặc GRU) và huấn luyện đủ lâu. Điểm yếu là câu quá dài: mô hình không nhớ hết, và bản dịch có thể mất thông tin quan trọng.

### 5.4. Tạo chú thích ảnh

Image captioning thay encoder RNN bằng một **CNN** (Convolutional Neural Network, mạng nơ-ron tích chập).

1. CNN trích xuất đặc trưng của ảnh. Có thể dùng AlexNet hoặc ResNet, bỏ lớp phân loại cuối và giữ lại vector đặc trưng.
2. Vector đặc trưng được đưa vào decoder RNN, và decoder sinh câu mô tả từng từ.

Ví dụ minh họa: với ảnh một con mèo ngồi trên ghế, đầu ra mong muốn là "A cat sitting on a chair".

Trong số các nhóm nghiên cứu tiên phong theo hướng này có nhóm của Junhua Mao, Wei Xu, Yi Yang, Jiang Wang, Zhiheng Huang và Alan L. Yuille, cùng nhóm của Andrej Karpathy và Fei-Fei Li.

### 5.5. Dịch máy là mô hình ngôn ngữ có điều kiện

Decoder trông rất giống một mô hình ngôn ngữ. Khác biệt nằm ở điểm khởi đầu. Mô hình ngôn ngữ thường khởi tạo trạng thái ẩn bằng vector toàn số 0. Decoder khởi tạo bằng vector mà encoder tạo ra từ câu nguồn.

Vì vậy mô hình dịch máy được gọi là **conditional language model** (mô hình ngôn ngữ có điều kiện). Thay vì hỏi "câu tiếng Anh này có hợp lý không", nó hỏi "câu tiếng Anh này có hợp lý không, **khi biết câu tiếng Pháp kia**":

$$P(y^{\langle 1 \rangle}, \dots, y^{\langle T_y \rangle} \mid x) = \prod_{t=1}^{T_y} P(y^{\langle t \rangle} \mid x, y^{\langle 1 \rangle}, \dots, y^{\langle t-1 \rangle})$$

Ở đây $x$ là cả câu nguồn, còn $y^{\langle t \rangle}$ là từ thứ $t$ của câu dịch.

| Tiêu chí | Mô hình ngôn ngữ | Mô hình seq2seq cho dịch máy |
|---|---|---|
| Đại lượng ước lượng | $P(y)$ | $P(y \mid x)$ |
| Đầu vào | Các từ đứng trước trong cùng câu | Một chuỗi nguồn, cộng các từ đích đã sinh |
| Đầu ra | Xác suất của từ tiếp theo, ghép lại thành xác suất cả câu | Một chuỗi khác, độ dài có thể khác đầu vào |
| Trạng thái khởi đầu | Vector 0 | Vector từ encoder |
| Cách dùng điển hình | Chấm điểm câu, lấy mẫu để sinh văn bản mới | Tìm câu đầu ra có xác suất cao nhất |

Điểm chung: cả hai đều dùng mạng nơ-ron để ước lượng xác suất của một câu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học có chỗ mô tả mô hình ngôn ngữ truyền thống là nhận một từ hoặc cụm từ và cho ra một từ tiếp theo. Đó chỉ là một bước tính. Nhiệm vụ đầy đủ của mô hình ngôn ngữ là ước lượng xác suất của cả câu, và có thể sinh câu mới bằng cách lặp lại bước đó.

## 6. Giải thích chi tiết

### Vì sao không lấy mẫu ngẫu nhiên

Với mô hình ngôn ngữ, bạn có thể **sampling** (lấy mẫu) từ phân phối xác suất để sinh ra nhiều câu khác nhau. Với dịch máy, làm vậy trên $P(y \mid x)$ cho chất lượng thất thường. Cùng câu "Jane visite l'Afrique en septembre", các lần lấy mẫu có thể ra:

- Bản tốt: "Jane is visiting Africa in September."
- Bản chấp nhận được nhưng dài dòng: "Jane is going to be visiting Africa in September."
- Bản sai nghĩa: "Her African friend welcomed Jane in September."

Người dùng cần bản dịch tốt nhất, không cần một bản ngẫu nhiên. Mục tiêu vì thế là:

$$\hat{y} = \arg\max_{y} P(y \mid x)$$

### Vì sao cần thuật toán tìm kiếm

Không thể thử mọi câu. Giả sử từ điển có 10.000 từ và câu đầu ra dài 10 từ, số câu có thể là $10000^{10} = 10^{40}$ (tính tay). Ta cần một cách tìm chỉ xét một phần rất nhỏ trong đó.

**Beam search** (tìm kiếm chùm) là cách phổ biến. Thay vì chốt ngay từ có xác suất cao nhất, nó giữ lại $n$ lựa chọn dở dang tốt nhất. Ở mỗi bước, nó mở rộng các lựa chọn đó thêm một từ, rồi lại giữ $n$ kết quả tốt nhất. Số $n$ gọi là **beam width** (độ rộng chùm). Cách này dùng được cho cả dịch máy lẫn tạo chú thích ảnh. Chi tiết nằm ở bài kế tiếp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Beam search không bảo đảm tìm ra câu có xác suất cao nhất. Nó là thuật toán tìm kiếm xấp xỉ: một nhánh bị loại sớm sẽ không được xét lại, dù về sau nhánh đó có thể cho câu tốt hơn.

### Giới hạn của một vector duy nhất

Trong kiến trúc cơ bản, mọi thông tin về câu nguồn phải đi qua một vector có kích thước cố định. Câu 5 từ và câu 50 từ đều bị nén vào cùng số chiều đó. Câu càng dài, nguy cơ rơi mất chi tiết càng lớn. Hãy hình dung bạn phải nghe hết một đoạn văn dài rồi mới được dịch, không được nhìn lại. Cơ chế **attention** (chú ý) cho phép decoder nhìn lại từng phần của câu nguồn, và sẽ được học trong phần này của khóa.

> [!WARNING] Cảnh báo
> Mô hình cho xác suất cao không có nghĩa là bản dịch đúng. $P(y \mid x)$ chỉ là ước lượng của mạng. Nếu dữ liệu huấn luyện ít hoặc lệch, câu được chấm điểm cao nhất vẫn có thể sai nghĩa.

> [!TIP] Mẹo nhận diện bài toán
> Hỏi hai câu: đầu ra có phải là một chuỗi không, và độ dài của nó có độc lập với đầu vào không. Nếu cả hai đều đúng, hãy nghĩ đến encoder–decoder. Nếu mỗi từ đầu vào cần đúng một nhãn, như nhận diện thực thể, RNN gán nhãn theo từng bước là đủ.

## 7. Ví dụ minh họa

**Tình huống.** Cần dịch "Jane visite l'Afrique en septembre". Ví dụ minh họa: các xác suất dưới đây là số giả định để tính tay, không phải kết quả của một mô hình thật. Sau hai từ "Jane is", decoder phải chọn giữa "visiting" và "going".

**Bước 1: xác suất phần chung.** $P(\text{Jane}) = 0{,}8$ và $P(\text{is}) = 0{,}9$, mỗi xác suất đều có điều kiện trên câu nguồn và các từ trước. Tích là $0{,}72$.

**Bước 2: nhìn riêng từ thứ ba.** $P(\text{going}) = 0{,}45$, còn $P(\text{visiting}) = 0{,}35$. Greedy search sẽ chọn "going".

**Bước 3: tính tiếp đến hết câu.** Nhân xác suất của tất cả các từ còn lại, kể cả `<end>`.

| Nhánh | Từ thứ ba | Tích các từ còn lại | Xác suất cả câu |
|---|---|---|---|
| "Jane is visiting Africa in September" | 0,35 | 0,583 | $0{,}72 \times 0{,}35 \times 0{,}583 \approx 0{,}147$ |
| "Jane is going to be visiting Africa in September" | 0,45 | 0,220 | $0{,}72 \times 0{,}45 \times 0{,}220 \approx 0{,}071$ |

**Bước 4: kết luận.** Câu gọn có xác suất cả câu cao hơn khoảng hai lần, dù thua ở từ thứ ba. Lý do: một lựa chọn tốt trước mắt có thể dẫn vào đoạn sau kém chắc chắn hơn. Mục tiêu là tối đa hóa tích của cả câu, không phải từng thừa số riêng lẻ.

**Bước 5: giữ nhiều nhánh.** Với beam width bằng 2, cả "Jane is going" và "Jane is visiting" đều được giữ lại, nên câu tốt chưa bị loại ở bước thứ ba.

Lưu ý thêm: câu càng dài thì càng nhân nhiều số nhỏ hơn 1. Khi cài đặt, người ta cộng logarit xác suất để tránh tràn số dưới, và có cách chuẩn hóa theo độ dài để câu ngắn không được lợi quá mức.

## 8. Thực hành

**Đề bài.** Giả sử bạn làm hệ thống tạo chú thích ảnh. Với một ảnh con mèo, decoder cho các xác suất có điều kiện sau (số giả định):

| Câu ứng viên | Từ 1 | Từ 2 | Từ 3 | `<end>` |
|---|---|---|---|---|
| "The cat sits" | 0,6 | 0,3 | 0,5 | 0,9 |
| "A cat sits" | 0,4 | 0,8 | 0,7 | 0,9 |

- [ ] Chỉ ra thành phần nào đóng vai trò encoder và thành phần nào là decoder.
- [ ] Tính xác suất cả câu của hai ứng viên.
- [ ] Xác định greedy search sẽ chọn từ đầu tiên nào, biết "The" và "A" là hai từ có xác suất cao nhất ở bước đó.
- [ ] Giải thích beam width bằng 2 giúp gì trong trường hợp này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. CNN đã huấn luyện sẵn (ví dụ ResNet) đóng vai trò encoder, biến ảnh thành vector đặc trưng. RNN sinh từng từ là decoder.
2. "The cat sits": $0{,}6 \times 0{,}3 \times 0{,}5 \times 0{,}9 = 0{,}081$. "A cat sits": $0{,}4 \times 0{,}8 \times 0{,}7 \times 0{,}9 = 0{,}2016$.
3. Greedy search chọn "The" vì $0{,}6 > 0{,}4$. Khi đã chọn, nó không quay lại được, nên không thể tạo ra câu "A cat sits".
4. Beam width bằng 2 giữ cả "The" và "A". Sau từ thứ hai, "A cat" đạt $0{,}32$, vượt xa "The cat" với $0{,}18$.

Kiểm tra lại bằng mã:

```python
import math

candidates = {
    "The cat sits": [0.6, 0.3, 0.5, 0.9],
    "A cat sits": [0.4, 0.8, 0.7, 0.9],
}
for sentence, probs in candidates.items():
    print(sentence, math.prod(probs))
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm encoder với decoder** — encoder chỉ đọc và nén đầu vào, không sinh từ nào của câu dịch. Decoder mới là phần sinh đầu ra.
- **Nhầm $P(y \mid x)$ với $P(y)$** — một câu tiếng Anh trôi chảy có thể có $P(y)$ cao nhưng $P(y \mid x)$ thấp vì không khớp nghĩa câu nguồn.
- **Nhầm từ tốt nhất ở mỗi bước với câu tốt nhất** — phải so tích xác suất của cả câu, không so riêng từng từ.
- **Nhầm lúc huấn luyện với lúc sử dụng** — khi huấn luyện có teacher forcing đưa từ đúng vào decoder. Khi dịch thật, decoder chỉ có từ do chính nó sinh.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, không nhìn lại bài:

1. Encoder và decoder chia việc với nhau như thế nào?
2. Vì sao gọi dịch máy là mô hình ngôn ngữ có điều kiện?
3. Vì sao dịch máy tìm câu xác suất cao nhất thay vì lấy mẫu ngẫu nhiên?
4. Vì sao câu dài là thử thách với kiến trúc dùng một vector duy nhất?

## 11. Câu hỏi ôn tập

### Câu 1

Điểm khác biệt cốt lõi giữa decoder trong mô hình dịch máy và một mô hình ngôn ngữ RNN thông thường là gì?

A. Decoder không dùng softmax mà chọn từ trực tiếp từ trạng thái ẩn  
B. Trạng thái khởi đầu của decoder lấy từ biểu diễn câu nguồn  
C. Decoder sinh toàn bộ các từ của câu đích cùng một lúc trong một bước  
D. Decoder bắt buộc sinh câu đích có số từ bằng đúng số từ câu nguồn  

**Đáp án:** B. **Giải thích:** Decoder là mô hình ngôn ngữ có điều kiện, khởi tạo bằng vector do encoder tạo ra thay cho vector 0. A sai vì decoder vẫn dùng softmax để có phân phối trên từ điển. C sai vì từ được sinh lần lượt. D sai vì hai độ dài có thể khác nhau.

### Câu 2

Trong mô hình seq2seq cơ bản, khi dịch một câu mới, decoder dừng sinh từ một cách bình thường khi nào?

A. Khi số từ đã sinh bằng đúng số từ mà encoder đã đọc ở câu nguồn  
B. Khi xác suất của từ vừa sinh thấp hơn xác suất của từ đứng ngay trước nó  
C. Khi nó sinh ra token kết thúc câu  
D. Khi mọi từ trong câu nguồn đều đã có một từ tương ứng ở câu đích  

**Đáp án:** C. **Giải thích:** Token `<end>` báo hiệu câu đã hoàn chỉnh. Thực tế có thể đặt thêm độ dài tối đa để phòng hờ. A sai vì độ dài đầu ra không gắn với đầu vào. B không phải quy tắc dừng. D sai vì mô hình không ghép từng cặp từ một đối một.

### Câu 3

Giả sử một nhóm muốn xây hệ thống viết câu mô tả cho ảnh sản phẩm. Thiết kế nào phù hợp?

A. Đưa thẳng tên tệp ảnh vào một RNN mã hóa, rồi dùng CNN để viết câu mô tả  
B. Dùng CNN phân loại ảnh và ghép các nhãn có điểm cao nhất thành câu theo thứ tự điểm  
C. Dùng mô hình ngôn ngữ khởi tạo bằng vector 0, huấn luyện chỉ trên các câu mô tả  
D. Dùng CNN trích đặc trưng ảnh, rồi đưa vào RNN giải mã  

**Đáp án:** D. **Giải thích:** CNN đóng vai trò encoder cho ảnh, RNN sinh câu từng từ. A sai vì tên tệp không chứa nội dung ảnh. B không tạo được câu tự nhiên có quan hệ giữa các vật. C sai vì mô hình không hề nhìn thấy ảnh.

### Câu 4

Vì sao trong dịch máy người ta thường không lấy mẫu ngẫu nhiên từ $P(y \mid x)$ để tạo bản dịch?

A. Lấy mẫu có thể trả về bản dịch dài dòng hoặc sai nghĩa  
B. Lấy mẫu chỉ áp dụng được khi decoder khởi tạo trạng thái ẩn bằng vector 0  
C. Lấy mẫu luôn cho ra đúng một câu giống nhau nên không thể so sánh nhiều phương án  
D. Lấy mẫu làm thay đổi trọng số của encoder mỗi lần sinh ra một bản dịch mới  

**Đáp án:** A. **Giải thích:** Mục tiêu là tìm câu có xác suất cao nhất, còn lấy mẫu cho chất lượng thất thường. B sai vì lấy mẫu dùng được với mọi phân phối. C ngược với bản chất ngẫu nhiên. D sai vì sinh câu không cập nhật trọng số.

### Câu 5

Những điều kiện nào giúp mô hình dịch máy encoder–decoder đạt kết quả tốt? (chọn nhiều)

A. Câu nguồn và câu đích trong mọi cặp huấn luyện phải có cùng số từ  
B. Có đủ dữ liệu gồm các cặp câu song ngữ  
C. Decoder được khởi tạo bằng vector 0 để không phụ thuộc vào câu nguồn  
D. Dùng ô LSTM hoặc GRU và huấn luyện đủ lâu  

**Đáp án:** B, D. **Giải thích:** Dữ liệu song ngữ đủ nhiều, mạng đủ mạnh và thời gian huấn luyện đủ dài là các điều kiện chính. A sai vì seq2seq cho phép độ dài khác nhau. C sai vì bản dịch phải dựa trên câu nguồn.

### Câu 6

Đúng hay sai: Beam search với độ rộng chùm lớn hơn 1 luôn bảo đảm tìm được câu đầu ra có xác suất cao nhất theo mô hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Beam search là tìm kiếm xấp xỉ. Nó chỉ giữ một số nhánh tốt nhất ở mỗi bước, nên nhánh bị loại sớm không được xét lại.

### Câu 7

Một decoder cho hai câu ứng viên, mỗi câu ba bước. Câu M có các xác suất có điều kiện 0,5; 0,4; 0,5. Câu N có các xác suất 0,3; 0,9; 0,8. Kết luận nào đúng?

A. Chọn câu M vì xác suất ở bước đầu tiên của nó cao hơn câu N  
B. Chọn câu M vì xác suất cả câu là 0,216, lớn hơn 0,1 của câu N  
C. Chọn câu N vì xác suất cả câu là 0,216  
D. Hai câu ngang nhau vì mỗi câu đều được sinh qua đúng ba bước  

**Đáp án:** C. **Giải thích:** Câu M có $0{,}5 \times 0{,}4 \times 0{,}5 = 0{,}1$, câu N có $0{,}3 \times 0{,}9 \times 0{,}8 = 0{,}216$. A chỉ xét một bước. B gán nhầm hai kết quả cho nhau. D sai vì số bước bằng nhau không làm tích bằng nhau.

### Câu 8

Vì sao mô hình encoder–decoder chỉ dùng một vector để biểu diễn câu nguồn thường dịch kém đi với câu rất dài?

**Đáp án:** Vector này có kích thước cố định trong khi lượng thông tin cần giữ tăng theo độ dài câu, nên nhiều chi tiết dễ bị mất trước khi decoder dùng đến; cơ chế attention khắc phục bằng cách cho decoder nhìn lại từng phần của câu nguồn.

## 12. Tóm tắt kiến thức

- Seq2seq biến một chuỗi thành một chuỗi khác, độ dài có thể khác nhau; dùng cho dịch máy, nhận dạng tiếng nói, phụ đề, tóm tắt và chú thích ảnh.
- Encoder nén đầu vào thành vector; decoder sinh đầu ra từng từ, đưa từ vừa sinh vào lại cho đến token `<end>`.
- Huấn luyện dịch máy cần dữ liệu song ngữ; encoder và decoder được học cùng nhau.
- Chú thích ảnh dùng CNN làm encoder và RNN làm decoder.
- Dịch máy là mô hình ngôn ngữ có điều kiện, ước lượng $P(y \mid x)$ thay vì $P(y)$.
- Mục tiêu là câu có xác suất cao nhất; beam search tìm xấp xỉ câu đó bằng cách giữ nhiều nhánh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi, phần seq2seq và attention.
- Nên tự đọc thêm: bài báo "Sequence to Sequence Learning with Neural Networks"; các khái niệm encoder–decoder, teacher forcing, conditional language model, image captioning.

## 14. Bài học tiếp theo

Học tiếp [Beam search và phân tích lỗi](./02-beam-search-va-phan-tich-loi.md) để biết cách tìm câu đầu ra tốt trong thực tế, và cách xác định một bản dịch sai là do mô hình hay do thuật toán tìm kiếm.
