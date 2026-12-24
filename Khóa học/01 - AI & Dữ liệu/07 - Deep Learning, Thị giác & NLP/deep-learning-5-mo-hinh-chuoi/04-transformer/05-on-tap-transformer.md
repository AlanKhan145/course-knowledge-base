---
id: "dl5--19"
title: "Ôn tập: Transformer"
description: "Hệ thống lại self-attention, multi-head attention, kiến trúc encoder-decoder và các biến thể Transformer, rồi tự kiểm tra bằng bộ câu hỏi có giải thích."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "transformer", "self-attention", "on-tap"]
objectives:
  - "Giải thích vai trò của Query, Key, Value và tính được một phép scaled dot-product attention nhỏ"
  - "So sánh Transformer với RNN, GRU, LSTM về cách xử lý chuỗi"
  - "Liệt kê các thành phần của encoder, decoder và nêu nhiệm vụ của từng phần"
  - "Vận dụng kiến thức để chọn giữa BERT, DistilBERT và GPT cho một bài toán cụ thể"
prerequisites:
  - "Bài trước: Tổng kết chuỗi Deep Learning và lộ trình tiếp theo"
assessment: true
---

# Ôn tập: Transformer

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của module Transformer và giúp bạn kiểm tra mức độ hiểu. Đây là kiến trúc nền của nhiều mô hình xử lý ngôn ngữ hiện nay như BERT, GPT và T5.

## 1. Tổng quan

Module này đi từ một vấn đề cụ thể. RNN, GRU và LSTM đọc câu lần lượt từng từ. Bước sau phải chờ bước trước, nên khó tận dụng tính toán song song. RNN thuần còn gặp **vanishing gradient** (tiêu biến gradient) và khó nhớ quan hệ giữa hai từ ở xa nhau. GRU và LSTM dùng các cổng để giảm bớt vấn đề này, nhưng tốn tính toán hơn và vẫn chạy tuần tự.

**Transformer**, được công bố trong bài báo "Attention Is All You Need" (Vaswani và các cộng sự), giải quyết bằng cách cho các từ trong câu nhìn trực tiếp vào nhau. Nó kết hợp cơ chế attention với kiểu tính toán song song giống CNN.

Bài ôn này giúp bạn làm ba việc:

- Nối các khái niệm thành một bức tranh chung.
- Nhớ đúng thuật ngữ và phân biệt các cặp dễ nhầm.
- Tự kiểm tra bằng câu hỏi lý thuyết, tình huống và tính tay.

## 2. Mục tiêu học tập

- [ ] Giải thích được các bước tính self-attention từ embedding đến biểu diễn theo ngữ cảnh.
- [ ] So sánh được multi-head attention, masked attention và attention giữa encoder với decoder.
- [ ] Mô tả được đường đi của một câu qua encoder và decoder khi dịch máy.
- [ ] Chọn được biến thể Transformer phù hợp với một tình huống.

## 3. Kiến thức cần chuẩn bị

Nếu phần nào còn mơ hồ, hãy đọc lại trước khi làm đề:

- [Transformer và self-attention](./01-transformer-va-self-attention.md)
- [Multi-head attention và kiến trúc Transformer](./02-multi-head-attention-va-kien-truc-transformer.md)
- [Thực hành Hugging Face: nhận diện thực thể và hỏi đáp](./03-thuc-hanh-hugging-face-nhan-dien-thuc-the-va-hoi-dap.md)
- [Tổng kết chuỗi Deep Learning và lộ trình tiếp theo](./04-tong-ket-chuoi-deep-learning-va-lo-trinh-tiep-theo.md)

Về toán, bạn cần biết tích vô hướng, nhân ma trận và hàm softmax.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Embedding cộng mã hóa vị trí"] --> B["Self-attention với Q, K, V"]
    B --> C["Multi-head attention"]
    C --> D["Encoder"]
    D --> E["Attention giữa encoder và decoder"]
    F["Masked multi-head attention"] --> E
    E --> G["Decoder sinh từng token"]
    D --> H["BERT và DistilBERT"]
    G --> I["GPT chỉ dùng nhánh giải mã"]
```

Đầu vào là embedding của từng từ, được cộng thêm thông tin vị trí. Self-attention biến mỗi embedding thành biểu diễn có ngữ cảnh, và multi-head làm việc đó nhiều lần song song. Encoder đọc câu nguồn. Decoder vừa nhìn phần câu đích đã có, vừa hỏi thông tin từ encoder để sinh token kế tiếp. BERT xây trên phần encoder, còn GPT xây trên kiểu decoder có mặt nạ và không có attention sang encoder.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Transformer** (mạng biến đổi) | Kiến trúc mạng nơ-ron dựa trên attention, xử lý các vị trí trong chuỗi song song | Dịch máy, phân loại, tóm tắt văn bản |
| **Self-attention** (tự chú ý) | Mỗi từ tính mức liên quan với mọi từ trong cùng câu, kể cả chính nó, rồi tổng hợp thông tin | Từ "l'Afrique" nhìn sang "visite" để biết mình là nơi được ghé thăm |
| **Query** (truy vấn) | Vector thể hiện từ đang xét muốn hỏi điều gì | $q^{<3>}$ của "l'Afrique" |
| **Key** (khóa) | Vector của mỗi từ dùng để so khớp với query | Key của "visite" khớp mạnh với query trên |
| **Value** (giá trị) | Vector mang nội dung được lấy ra theo trọng số | Value của "visite" góp nhiều vào $A^{<3>}$ |
| **Scaled dot-product attention** (attention tích vô hướng có chia tỷ lệ) | Tích vô hướng của query và key, chia $\sqrt{d_k}$, qua softmax, rồi nhân với value | $d_k = 64$ thì chia cho 8 |
| **Softmax** (hàm chuẩn hóa mũ) | Đổi các điểm số thành trọng số dương có tổng bằng 1 | Điểm cao hơn nhận trọng số lớn hơn |
| **Multi-head attention** (chú ý đa đầu) | Chạy nhiều attention song song với bộ trọng số riêng, nối kết quả rồi nhân $W^O$ | Một đầu có thể thiên về "chuyện gì", đầu khác về "khi nào", "ai" |
| **Encoder** (bộ mã hóa) | Trích xuất thông tin ngữ nghĩa từ câu nguồn qua nhiều khối giống nhau | Thường dùng 6 khối |
| **Decoder** (bộ giải mã) | Sinh câu đích từng token dựa trên phần đã sinh và đầu ra encoder | Sinh câu tiếng Anh từ câu tiếng Pháp |
| **Masked multi-head attention** (chú ý đa đầu có mặt nạ) | Chặn mỗi vị trí nhìn vào các vị trí phía sau nó | Từ thứ 2 không thấy từ thứ 3 |
| **Cross-attention** (chú ý chéo) | Query lấy từ decoder, key và value lấy từ encoder | Decoder hỏi câu nguồn để chọn từ tiếp theo |
| **Feed-forward network, FFN** (mạng truyền thẳng) | Mạng nhỏ biến đổi biểu diễn tại từng vị trí, dùng chung trọng số giữa các vị trí | Đứng sau lớp attention trong mỗi khối |
| **Residual connection** (kết nối dư) | Cộng đầu vào của một lớp con vào đầu ra của nó | Giúp gradient và thông tin đi qua nhiều khối |
| **Layer normalization** (chuẩn hóa lớp) | Chuẩn hóa theo các đặc trưng của từng vị trí để huấn luyện ổn định hơn | Đi cùng kết nối dư thành bước "Add và Norm" |
| **Positional encoding** (mã hóa vị trí) | Vector tạo từ hàm sin và cos, cộng vào embedding để mang thông tin thứ tự | Phân biệt "chó cắn người" và "người cắn chó" |
| **SOS và EOS** (token bắt đầu và kết thúc) | Token báo decoder bắt đầu sinh và token báo dừng | Sinh đến khi gặp EOS |
| **BERT** | Mô hình dựa trên encoder, học ngữ cảnh hai chiều | Hiểu ngữ nghĩa, hỏi đáp |
| **DistilBERT** | Phiên bản nhỏ và nhanh hơn của BERT, vẫn giữ hiệu quả tốt | Chạy trên máy ít tài nguyên |
| **GPT** | Mô hình sinh văn bản được huấn luyện trước, chỉ học ngữ cảnh từ trái sang phải | Viết nội dung, hội thoại |

Ba công thức cần nhớ. Scaled dot-product attention:

$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$

Multi-head attention với $h$ đầu:

$$\text{MultiHead}(Q, K, V) = \text{Concat}(\text{head}_1, \dots, \text{head}_h)\,W^O$$

$$\text{head}_i = \text{Attention}(QW_i^Q,\; KW_i^K,\; VW_i^V)$$

Mã hóa vị trí, với $pos$ là vị trí, $i$ là chỉ số cặp chiều và $d$ là kích thước embedding:

$$PE_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d}}\right), \quad PE_{(pos, 2i+1)} = \cos\left(\frac{pos}{10000^{2i/d}}\right)$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Query, key, value không chia theo kiểu "từ đang xét" và "các từ còn lại": mỗi từ đều có đủ ba vector, và một từ so query của mình với key của mọi từ, gồm cả chính nó. Mặt nạ của decoder được dùng cả khi huấn luyện lẫn khi sinh câu, không chỉ lúc huấn luyện. Từ dự đoán được tạo bởi lớp tuyến tính và softmax sau khối decoder cuối, không phải bởi riêng FFN. Kết nối dư và chuẩn hóa lớp chủ yếu giúp huấn luyện ổn định; chúng không tự tạo ra thông tin vị trí.

## 6. Ví dụ minh họa

### Làm mẫu Câu 4: tính trọng số attention

Đề cho một query, ba key và $d_k = 4$.

1. Tính tích vô hướng của query với từng key: được 2, 4, 2.
2. Chia cho $\sqrt{4} = 2$: được 1, 2, 1.
3. Lấy mũ: $e^1 \approx 2{,}718$, $e^2 \approx 7{,}389$, $e^1 \approx 2{,}718$. Tổng xấp xỉ 12,825.
4. Chia từng số cho tổng: khoảng 0,21; 0,58; 0,21 (tính tay).

Cách loại phương án sai: bộ 0,25; 0,50; 0,25 là chia tỷ lệ thẳng, bỏ qua hàm mũ. Bộ 0,11; 0,78; 0,11 là softmax trên 2, 4, 2, tức quên chia $\sqrt{d_k}$. Bộ 0,33 đều nhau chỉ đúng khi ba điểm số bằng nhau.

Đoạn mã sau thực hiện đúng phép tính này và có thêm tùy chọn mặt nạ:

```python
import numpy as np

def attention(Q, K, V, mask=None):
    scores = Q @ K.T / np.sqrt(K.shape[-1])
    if mask is not None:
        scores = np.where(mask, scores, -1e9)
    exp = np.exp(scores - scores.max(axis=-1, keepdims=True))
    weights = exp / exp.sum(axis=-1, keepdims=True)
    return weights @ V, weights

Q = np.array([[1, 1, 0, 0]])
K = np.array([[1, 1, 0, 0], [2, 2, 0, 0], [0, 2, 1, 0]])
V = np.array([[1, 0], [0, 2], [1, 1]])
output, weights = attention(Q, K, V)
print(weights, output)
```

### Làm mẫu Câu 8: ai cung cấp Q, K, V

Hãy tự hỏi: ai đang cần thông tin, và thông tin nằm ở đâu. Decoder đang cần biết nên sinh từ gì, nên decoder đặt câu hỏi (Q). Nội dung câu nguồn nằm ở encoder, nên encoder cung cấp K và V. Phương án đảo ngược vai trò bị loại. Phương án lấy cả ba từ decoder là masked self-attention. Phương án lấy cả ba từ encoder là self-attention của encoder.

### Làm mẫu Câu 9: kích thước khi có nhiều đầu

Mỗi đầu làm việc trên một phần nhỏ: $d_k = 512 / 8 = 64$. Bảng trọng số so mỗi token với mọi token, nên có cỡ số token nhân số token, tức $5 \times 5$. Nó không phụ thuộc $d_k$. Sau khi nối 8 đầu, kích thước trở lại $8 \times 64 = 512$. Vì vậy phương án $5 \times 64$ cho bảng trọng số là nhầm bảng trọng số với ma trận query.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Phân biệt |
|---|---|
| Attention trong RNN và self-attention | Attention trong RNN dựa trên trạng thái ẩn tính tuần tự; self-attention không cần trạng thái tuần tự |
| Embedding cố định và biểu diễn theo ngữ cảnh | Embedding tra bảng giống nhau ở mọi câu; đầu ra attention thay đổi theo các từ xung quanh |
| Key và value | Key dùng để tính điểm khớp; value là nội dung được cộng lại |
| Self-attention và multi-head attention | Một bên dùng một bộ trọng số; bên kia dùng nhiều bộ song song rồi ghép |
| Masked attention và cross-attention | Masked nhìn phần câu đích phía trước; cross nhìn câu nguồn từ encoder |
| Huấn luyện và dự đoán ở decoder | Huấn luyện đã có câu đúng nên tính song song được nhờ mặt nạ; dự đoán phải sinh lần lượt |
| BERT và GPT | BERT nhìn hai chiều, hợp với hiểu văn bản; GPT nhìn trái sang phải, hợp với sinh văn bản |

> [!WARNING] Cảnh báo
> "Transformer xử lý song song" không có nghĩa là mọi việc đều song song. Các đầu attention và các vị trí trong một lớp được tính cùng lúc. Các khối xếp chồng vẫn chạy lần lượt, và khi sinh văn bản, mỗi token mới phải chờ token trước.

> [!TIP] Mẹo
> Đầu attention không được giao nhiệm vụ trước. Cách nói "đầu này hỏi khi nào, đầu kia hỏi ai" chỉ là hình ảnh để dễ hiểu; thực tế mỗi đầu tự học từ dữ liệu.

## 8. Câu hỏi ôn tập

### Câu 1

Hạn chế nào của RNN, GRU và LSTM được self-attention trong Transformer khắc phục trực tiếp?

A. Phải xử lý chuỗi lần lượt, bước sau chờ bước trước  
B. Không thể nhận đầu vào là các vector embedding của từ  
C. Không có tham số học được để biểu diễn quan hệ giữa từ  
D. Chỉ dùng được cho bài toán có đầu vào và đầu ra bằng nhau  

**Đáp án:** A. **Giải thích:** Mạng hồi quy tính trạng thái ẩn theo thứ tự thời gian nên khó song song hóa. B và C sai vì mạng hồi quy vẫn nhận embedding và có trọng số học được. D sai vì có nhiều kiểu kiến trúc RNN với độ dài vào ra khác nhau.

### Câu 2

Trong self-attention, biểu diễn mới của một từ được tạo ra bằng cách nào?

A. Cộng các key lại theo trọng số tính từ tích của value với value  
B. Lấy value của đúng một từ có điểm khớp với query cao nhất  
C. Cộng các value theo trọng số tính từ độ khớp giữa query và key  
D. Nối embedding của mọi từ rồi đưa qua một trạng thái ẩn hồi quy  

**Đáp án:** C. **Giải thích:** Query so với từng key để ra điểm, softmax đổi điểm thành trọng số, rồi cộng có trọng số các value. A đảo vai trò của key và value. B là chọn cứng một từ, trong khi attention lấy trung bình mềm trên mọi từ. D mô tả cách làm kiểu hồi quy.

### Câu 3

Vì sao công thức scaled dot-product attention chia tích $QK^T$ cho $\sqrt{d_k}$?

A. Để tổng các trọng số attention của mỗi từ bằng đúng 1  
B. Để điểm số không quá lớn khiến softmax bão hòa, gradient rất nhỏ  
C. Để số chiều của value khớp với số chiều của embedding đầu vào  
D. Để mô hình không nhìn thấy các từ đứng sau từ đang xét  

**Đáp án:** B. **Giải thích:** Khi $d_k$ lớn, tích vô hướng có xu hướng có độ lớn lớn, làm softmax dồn gần hết trọng số vào một vị trí và gradient rất nhỏ. A là việc của softmax. C là việc của các ma trận chiếu. D là việc của mặt nạ.

### Câu 4

Cho $d_k = 4$, query $q = (1, 1, 0, 0)$ và ba key $k_1 = (1, 1, 0, 0)$, $k_2 = (2, 2, 0, 0)$, $k_3 = (0, 2, 1, 0)$. Trọng số attention theo thứ tự ba key xấp xỉ bằng bao nhiêu?

A. 0,25; 0,50; 0,25  
B. 0,11; 0,78; 0,11  
C. 0,33; 0,33; 0,33  
D. 0,21; 0,58; 0,21  

**Đáp án:** D. **Giải thích:** Điểm thô là 2, 4, 2; chia $\sqrt{4}$ được 1, 2, 1; softmax cho khoảng 0,21; 0,58; 0,21 (tính tay). A chia tỷ lệ thẳng, B quên chia $\sqrt{d_k}$, C coi ba key có điểm bằng nhau.

### Câu 5

Phát biểu nào đúng về multi-head attention? (chọn nhiều)

A. Mỗi đầu có bộ ma trận trọng số riêng cho query, key và value  
B. Đầu thứ hai phải chờ đầu thứ nhất tính xong mới bắt đầu được  
C. Đầu ra các đầu được nối lại rồi nhân với ma trận $W^O$  
D. Người thiết kế phải gán sẵn cho mỗi đầu một loại quan hệ ngữ pháp  

**Đáp án:** A, C. **Giải thích:** Các đầu có trọng số riêng nên học được những quan hệ khác nhau, sau đó được ghép và trộn qua $W^O$. B sai vì các đầu độc lập và tính song song được. D sai vì vai trò của từng đầu được học từ dữ liệu.

### Câu 6

Đúng hay sai: Nếu bỏ mã hóa vị trí, self-attention trong encoder vẫn tự phân biệt được thứ tự các từ trong câu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Self-attention của encoder chỉ so khớp nội dung giữa các vector. Nếu đảo thứ tự đầu vào, các đầu ra chỉ bị đảo theo, không đổi giá trị. Thông tin thứ tự phải được đưa vào bằng mã hóa vị trí.

### Câu 7

Khi huấn luyện mô hình dịch, mặt nạ trong masked multi-head attention của decoder có tác dụng gì?

A. Ngăn mỗi vị trí nhìn vào các token đứng sau nó trong câu đích  
B. Ngăn decoder nhìn vào bất kỳ từ nào trong câu nguồn  
C. Che ngẫu nhiên một số từ của câu nguồn để mô hình đoán lại  
D. Loại các từ hiếm khỏi từ điển trước khi tính softmax đầu ra  

**Đáp án:** A. **Giải thích:** Mặt nạ mô phỏng lúc dự đoán thật, khi các token tương lai chưa tồn tại. B sai vì decoder được nhìn toàn bộ câu nguồn qua cross-attention. C gần với cách huấn luyện trước của BERT. D không liên quan đến mặt nạ attention.

### Câu 8

Trong lớp attention nối encoder với decoder, Q, K và V lấy từ đâu?

A. Q từ encoder, còn K và V từ decoder  
B. Q, K và V đều lấy từ các lớp trước của decoder  
C. Q từ decoder, còn K và V từ đầu ra encoder  
D. Q, K và V đều lấy từ đầu ra cuối của encoder  

**Đáp án:** C. **Giải thích:** Decoder đặt câu hỏi, còn thông tin về câu nguồn nằm ở encoder. A đảo vai trò. B là masked self-attention của decoder. D là kiểu self-attention trên phía encoder, không kết nối được hai bên.

### Câu 9

Một lớp multi-head self-attention có $d_{model} = 512$, 8 đầu, $d_k = d_v = d_{model}/8$, xử lý câu gồm 5 token. Ở mỗi đầu, $d_k$ và kích thước bảng trọng số attention là gì?

A. $d_k = 512$ và bảng trọng số cỡ $5 \times 5$  
B. $d_k = 64$ và bảng trọng số cỡ $5 \times 5$  
C. $d_k = 64$ và bảng trọng số cỡ $5 \times 64$  
D. $d_k = 8$ và bảng trọng số cỡ $8 \times 8$  

**Đáp án:** B. **Giải thích:** $d_k = 512 / 8 = 64$, và mỗi token so với cả 5 token nên bảng là $5 \times 5$. A quên chia cho số đầu. C nhầm với kích thước ma trận query của một đầu. D nhầm số đầu với số chiều và số token.

### Câu 10

Giả sử công ty Minh Phát cần phân loại phản hồi của khách hàng ngay trên máy chủ cấu hình thấp. Nhóm muốn giữ cách hiểu ngữ cảnh kiểu BERT nhưng cần mô hình gọn hơn. Lựa chọn khởi đầu nào hợp lý nhất?

A. Dùng GPT vì nó chỉ đọc một chiều nên luôn nhẹ hơn BERT  
B. Dùng RNN thuần vì xử lý tuần tự luôn nhanh hơn Transformer  
C. Dùng BERT và tăng thêm số khối encoder để suy luận nhanh  
D. Dùng DistilBERT rồi tinh chỉnh trên dữ liệu phản hồi  

**Đáp án:** D. **Giải thích:** DistilBERT là bản nhỏ và nhanh hơn của BERT, vẫn giữ hiệu quả tốt. A sai vì đọc một chiều không quyết định kích thước mô hình. B không giữ được cách hiểu ngữ cảnh kiểu BERT và câu khẳng định về tốc độ không đúng nói chung. C làm mô hình nặng và chậm hơn.

### Câu 11

Giả sử một nhóm làm công cụ gợi ý viết tiếp email: người dùng gõ nửa đầu câu, hệ thống sinh phần còn lại. Kiểu mô hình nào phù hợp trực tiếp nhất?

A. GPT, vì được huấn luyện để sinh token tiếp theo từ trái sang phải  
B. BERT, vì đọc hai chiều nên tự sinh được đoạn văn dài  
C. DistilBERT, vì bản rút gọn được thiết kế riêng cho sinh văn bản  
D. Chỉ encoder của Transformer, vì encoder sinh ra token EOS  

**Đáp án:** A. **Giải thích:** Bài toán viết tiếp khớp với cách GPT dự đoán token kế tiếp từ phần đã có. BERT và DistilBERT mạnh ở hiểu văn bản, không phải sinh tuần tự. D sai vì việc sinh từng token đến EOS là của decoder.

### Câu 12

Đúng hay sai: Khi dịch một câu mới, decoder của Transformer gốc sinh toàn bộ các từ đích cùng một lúc vì Transformer tính toán song song.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lúc dự đoán, decoder bắt đầu từ SOS, sinh một token, đưa token đó trở lại đầu vào rồi sinh tiếp đến EOS. Phần song song nằm ở phép tính trong mỗi bước, và ở lúc huấn luyện khi câu đích đã có sẵn.

### Câu 13

Thành phần nào có trong một khối encoder của Transformer gốc? (chọn nhiều)

A. Lớp multi-head self-attention trên câu nguồn  
B. Mạng truyền thẳng áp dụng cho từng vị trí  
C. Lớp masked attention che các từ nguồn phía sau  
D. Kết nối dư đi kèm chuẩn hóa lớp  

**Đáp án:** A, B, D. **Giải thích:** Mỗi khối encoder có self-attention và FFN, mỗi lớp con đi cùng kết nối dư và chuẩn hóa lớp. C sai vì encoder được nhìn toàn bộ câu nguồn; mặt nạ che tương lai thuộc về decoder.

### Câu 14

Giả sử bạn tinh chỉnh một mô hình Transformer cho bài toán nhận diện thực thể. Tokenizer tách một tên riêng thành ba mảnh subword, trong khi dữ liệu gán nhãn theo từng từ. Bạn cần làm gì trước khi huấn luyện?

A. Xóa hai mảnh sau khỏi đầu vào để số token bằng số từ  
B. Giữ nguyên danh sách nhãn theo từ và ghép lần lượt vào token  
C. Căn lại nhãn theo token, biết mỗi mảnh thuộc về từ nào  
D. Gộp cả câu thành một nhãn duy nhất cho dễ tính loss  

**Đáp án:** C. **Giải thích:** Số token thường khác số từ, nên nhãn phải được ánh xạ sang token; mảnh sau có thể nhận nhãn tương ứng hoặc được bỏ qua khi tính loss. A làm mất nội dung của từ. B khiến nhãn bị lệch vị trí. D biến bài toán gán nhãn chuỗi thành phân loại câu.

### Câu 15

Tự luận ngắn: Trong câu "Jane visite l'Afrique en septembre.", vì sao biểu diễn từ self-attention của "l'Afrique" hữu ích hơn một embedding cố định?

**Đáp án:** Embedding cố định giống nhau ở mọi câu, dù "l'Afrique" có thể được hiểu như điểm du lịch, địa danh lịch sử hay một lục địa. Self-attention trộn thêm thông tin từ các từ xung quanh như "visite", nên biểu diễn phản ánh đúng nghĩa đang dùng, ở đây là nơi được ghé thăm.

### Câu 16

Tự luận ngắn: Mô tả ngắn quá trình Transformer dịch một câu, từ lúc nhận câu nguồn đến lúc dừng.

**Đáp án:** Câu nguồn được nhúng, cộng mã hóa vị trí rồi đi qua các khối encoder để tạo ma trận biểu diễn. Decoder bắt đầu từ SOS, dùng masked self-attention và cross-attention để dự đoán từng token, đưa token mới trở lại đầu vào và lặp đến khi sinh ra EOS.

## 9. Tóm tắt kiến thức

- RNN, GRU và LSTM xử lý tuần tự; Transformer cho phép tính song song trên các vị trí.
- Self-attention tạo biểu diễn theo ngữ cảnh: so query với key, chuẩn hóa bằng softmax, rồi cộng các value.
- Chia cho $\sqrt{d_k}$ để softmax không bị bão hòa.
- Multi-head attention chạy nhiều đầu độc lập, nối lại và nhân với $W^O$.
- Mã hóa vị trí bổ sung thông tin thứ tự mà self-attention không tự có.
- Encoder đọc câu nguồn; decoder dùng mặt nạ, cross-attention và sinh từng token từ SOS đến EOS.
- BERT học ngữ cảnh hai chiều, DistilBERT gọn hơn BERT, GPT sinh văn bản từ trái sang phải.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là học về mô hình ngôn ngữ lớn và fine-tuning. Bạn có thể bắt đầu nhỏ: chọn một bài toán phân loại văn bản, tinh chỉnh một mô hình đã huấn luyện trước, rồi phân tích các mẫu bị dự đoán sai.
