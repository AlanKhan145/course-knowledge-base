---
id: "dl5--01"
title: "Mô hình chuỗi và nhận diện thực thể"
description: "Nhận ra các bài toán dữ liệu chuỗi và biểu diễn bài toán nhận diện thực thể bằng ký hiệu, từ điển và vector one-hot."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "mo-hinh-chuoi", "named-entity-recognition", "one-hot"]
objectives:
  - "Phân loại các bài toán chuỗi theo việc đầu vào, đầu ra hay cả hai là chuỗi"
  - "Mô tả bài toán nhận diện thực thể dưới dạng chuỗi đầu vào và chuỗi nhãn"
  - "Vận dụng ký hiệu chuỗi để chỉ đúng một từ trong một câu của tập huấn luyện"
  - "Biểu diễn một câu bằng vector one-hot, kể cả khi có từ nằm ngoài từ điển"
prerequisites:
  - "Khuyến nghị biết Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông"
assessment: true
---

# Mô hình chuỗi và nhận diện thực thể

> [!SUMMARY] Tóm tắt nhanh
> Văn bản, âm thanh, video và DNA đều là dữ liệu có thứ tự. Bài này chỉ ra các dạng bài toán chuỗi, rồi dùng bài toán nhận diện thực thể để tập cách biến câu chữ thành con số cho mạng nơ-ron.

## 1. Tổng quan

Nhiều dữ liệu quanh ta là một dãy phần tử nối tiếp nhau: từ trong câu, mẫu âm thanh theo thời gian, khung hình của video. **Sequence models** (mô hình chuỗi) là một nhánh quan trọng của học sâu, chuyên xử lý loại dữ liệu này. Trước khi xây mô hình, bạn cần biết bài toán của mình có dạng gì và đầu vào được viết thành số ra sao. Đây là bài mở đầu khóa, đặt nền ký hiệu cho phần mạng nơ-ron hồi quy ở các bài sau.

## 2. Mục tiêu học tập

- [ ] Phân loại các bài toán chuỗi theo việc đầu vào, đầu ra hay cả hai là chuỗi.
- [ ] Mô tả bài toán nhận diện thực thể dưới dạng chuỗi đầu vào và chuỗi nhãn.
- [ ] Vận dụng ký hiệu chuỗi để chỉ đúng một từ trong một câu của tập huấn luyện.
- [ ] Biểu diễn một câu bằng vector one-hot, kể cả khi có từ nằm ngoài từ điển.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa nên không cần học bài nào trước. Bạn nên biết Python, NumPy cơ bản, đại số tuyến tính và đạo hàm phổ thông. Bài vẫn giải thích đủ để bạn học độc lập.

Hai khái niệm cần nhớ:

- **Học có giám sát**: mô hình học từ các cặp đầu vào $X$ và đầu ra đúng $Y$.
- **Vector**: một dãy số có thứ tự. Mạng nơ-ron chỉ tính toán trên số, không tính trực tiếp trên chữ.

## 4. Thử đoán trước

1. Câu "chó cắn người" và câu "người cắn chó" dùng cùng ba từ. Điều gì làm nghĩa khác nhau?
2. Một hệ thống dịch nhận câu 5 từ. Bản dịch có bắt buộc cũng dài 5 từ không?
3. Máy tính chỉ làm việc với số. Bạn sẽ đổi từ "Harry" thành số bằng cách nào?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu chuỗi và mô hình chuỗi

Dữ liệu chuỗi là dữ liệu mà **thứ tự mang thông tin**. Đảo thứ tự từ thì câu đổi nghĩa. Đảo các mẫu âm thanh thì lời nói thành tiếng ồn.

Các mô hình như **Recurrent Neural Networks** (RNN, mạng nơ-ron hồi quy) đã mang lại đột phá cho loại dữ liệu này. RNN đọc chuỗi lần lượt và giữ lại thông tin từ các bước trước. Hai biến thể quen thuộc là **LSTM** (Long Short-Term Memory) và **GRU** (Gated Recurrent Unit), được thiết kế để nhớ xa tốt hơn. Một họ mô hình khác cũng rất mạnh với chuỗi là **Transformer**.

Các mô hình này đã giúp cải thiện hiệu suất trong nhận dạng giọng nói, **Natural Language Processing** (NLP, xử lý ngôn ngữ tự nhiên), dịch máy, phân tích trình tự DNA, nhận diện hoạt động từ video và nhiều lĩnh vực khác.

### 5.2. Các bài toán chuỗi tiêu biểu

| Bài toán | Đầu vào $X$ | Đầu ra $Y$ | Phần là chuỗi |
|---|---|---|---|
| Nhận dạng giọng nói | Đoạn âm thanh | Văn bản, tức chuỗi từ | Cả $X$ và $Y$ |
| Tạo nhạc | Rỗng, một số nguyên hoặc vài nốt đầu | Chuỗi nốt nhạc | $Y$, đôi khi cả $X$ |
| Phân loại cảm xúc | Câu hoặc đoạn văn | Mức cảm xúc, ví dụ số sao | $X$ |
| Phân tích trình tự DNA | Chuỗi ký tự A, C, G, T | Đánh dấu đoạn ứng với một protein | Cả $X$ và $Y$ |
| Dịch máy | Câu ở ngôn ngữ nguồn | Câu ở ngôn ngữ đích | Cả $X$ và $Y$ |
| Nhận dạng hoạt động từ video | Chuỗi khung hình | Tên hoạt động | $X$ |
| Nhận diện thực thể có tên | Câu văn bản | Nhãn cho từng từ | Cả $X$ và $Y$ |

Vài điểm cụ thể cho từng bài toán:

- **Nhận dạng giọng nói** (speech recognition): $X$ là tín hiệu biến đổi theo thời gian, $Y$ là chuỗi từ. RNN, LSTM hoặc Transformer đều hữu ích ở đây.
- **Tạo nhạc** (music generation): đầu vào có thể là tập rỗng $\varnothing$, nghĩa là không cho gì cả. Nó cũng có thể là một số nguyên chỉ thể loại nhạc, hoặc vài nốt mở đầu.
- **Phân loại cảm xúc** (sentiment classification): với câu "Không có gì đáng thích trong bộ phim này.", hệ thống nên dự đoán 1 sao. Câu có chữ "đáng thích" nhưng ý chung lại là chê.
- **Phân tích trình tự DNA**: DNA được mã hóa bằng bốn ký tự A, C, G, T. Việc cần làm là xác định đoạn nào tương ứng với một loại protein cụ thể. Kết quả giúp nghiên cứu di truyền và phát triển thuốc trong sinh học, y học.
- **Dịch máy** (machine translation): "Voulez-vous chanter avec moi?" được dịch thành "Bạn có muốn hát cùng tôi không?". Hai câu đều là chuỗi nhưng độ dài có thể khác nhau.
- **Nhận dạng hoạt động từ video** (video activity recognition): từ chuỗi khung hình, đoán hoạt động đang diễn ra. Ứng dụng gồm giám sát an ninh, phát hiện hành vi đáng ngờ và nhận diện chuyển động trong thể thao.
- **Nhận diện thực thể có tên**: với câu "Elon Musk là CEO của Tesla.", kết quả là "Elon Musk" thuộc loại người, "Tesla" thuộc loại công ty.

Tóm lại, các bài toán này rất đa dạng. Có bài cả $X$ và $Y$ đều là chuỗi, với độ dài bằng hoặc khác nhau. Có bài chỉ một phía là chuỗi. Mô hình chuỗi xử lý được tất cả các tình huống đó.

### 5.3. Nhận diện thực thể có tên

**Named Entity Recognition** (NER, nhận diện thực thể có tên) là bài toán tìm và phân loại các tên riêng hoặc cụm thông tin cụ thể trong văn bản. Các loại thường gặp là tên người, công ty hay tổ chức, địa điểm, thời gian và tiền tệ.

Ví dụ với câu "Harry Potter and Hermione Granger invented a new spell.", hệ thống cần chỉ ra "Harry Potter" và "Hermione Granger" là tên người.

NER được dùng ở nhiều nơi:

- Công cụ tìm kiếm như Google, Bing dùng NER để lập chỉ mục tin tức.
- Công cụ phân tích văn bản dùng NER để trích xuất thông tin quan trọng.
- Chatbot và trợ lý ảo dùng NER để hiểu ngữ cảnh tốt hơn.

### 5.4. Đầu vào, đầu ra và ký hiệu

Đầu vào $X$ là một câu gồm nhiều từ. Đầu ra $Y$ là một chuỗi nhãn, **mỗi từ có một nhãn**. Cách đơn giản nhất: nhãn 1 nếu từ thuộc tên người, nhãn 0 nếu không.

| Từ | Harry | Potter | and | Hermione | Granger | invented | a | new | spell |
|---|---|---|---|---|---|---|---|---|---|
| Nhãn $Y$ | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |

Ký hiệu cho một câu:

- $x^{\langle t \rangle}$ là từ ở vị trí $t$, còn $y^{\langle t \rangle}$ là nhãn tương ứng. Ở bảng trên, $x^{\langle 4 \rangle}$ là "Hermione" và $y^{\langle 4 \rangle} = 1$.
- $T_x$ là độ dài chuỗi đầu vào, $T_y$ là độ dài chuỗi đầu ra. Ở đây $T_x = T_y = 9$, không tính dấu chấm.

Khi có cả tập huấn luyện, thêm chỉ số mẫu $(i)$:

- $X^{(i)}$ là câu thứ $i$.
- $x^{(i)\langle t \rangle}$ là từ thứ $t$ trong câu thứ $i$.
- $T_x^{(i)}$ là độ dài câu thứ $i$. Mỗi câu có thể dài ngắn khác nhau.

Dấu ngoặc tròn chỉ **câu nào**, dấu ngoặc nhọn chỉ **vị trí nào** trong câu.

### 5.5. Từ điển và vector one-hot

Để đổi từ thành số, ta lập một **vocabulary** (từ điển): danh sách các từ lấy từ tập huấn luyện, mỗi từ có một chỉ số cố định. Ví dụ với từ điển 10.000 từ xếp theo bảng chữ cái:

| Từ | Chỉ số trong từ điển |
|---|---|
| a | 1 |
| Aaron | 2 |
| and | 367 |
| Harry | 4075 |
| Potter | 6830 |
| Zulu | 10000 |

Sau đó mỗi từ được viết thành một **one-hot vector**: vector dài bằng kích thước từ điển, có đúng một số 1 tại vị trí của từ, còn lại là 0. Với bảng trên, vector của "Harry" dài 10.000, chỉ vị trí 4075 bằng 1.

Nếu gặp từ không có trong từ điển, ta thay nó bằng token đặc biệt **UNK** (unknown word, từ không biết). Nhờ vậy hệ thống vẫn xử lý được câu chứa từ mới.

```mermaid
flowchart LR
    A["Câu văn bản"] --> B["Tách thành từng từ"]
    B --> C{"Có trong từ điển?"}
    C -->|"Có"| D["Lấy chỉ số của từ"]
    C -->|"Không"| E["Lấy chỉ số của UNK"]
    D --> F["Vector one-hot"]
    E --> F
    F --> G["Mô hình chuỗi"]
    G --> H["Chuỗi nhãn"]
```

## 6. Giải thích chi tiết

### 6.1. Vì sao cần mô hình riêng cho chuỗi

Một từ thường chỉ hiểu được khi nhìn các từ quanh nó. Giả sử có hai câu: "Washington ký sắc lệnh" và "Họ bay đến Washington". Cùng một từ, câu đầu chỉ người, câu sau chỉ địa điểm. Mô hình xét từng từ tách rời sẽ cho hai trường hợp cùng một kết quả.

Ngoài ra, các câu dài ngắn khác nhau. Một mạng có số ô đầu vào cố định khó nhận cả câu 4 từ lẫn câu 40 từ một cách tự nhiên. RNN giải quyết bằng cách dùng lại cùng một bộ tham số ở mọi vị trí.

### 6.2. Chọn kích thước từ điển

Theo tài liệu khóa học, các mức thường gặp như sau:

| Kích thước | Bối cảnh |
|---|---|
| 10.000 từ | Nhỏ, dùng để minh họa |
| 30.000 đến 50.000 từ | Ứng dụng NLP thương mại |
| Hơn 1.000.000 từ | Một số công ty lớn |

Từ điển lớn thì ít từ bị đổi thành UNK. Đổi lại, vector dài hơn, tốn bộ nhớ và phép tính hơn.

> [!TIP] Cách lập từ điển
> Trong thực hành, người ta thường không giữ mọi từ của tập huấn luyện. Cách phổ biến là giữ N từ xuất hiện nhiều nhất, các từ còn lại đổi thành UNK. Nhớ dành cho UNK một chỉ số riêng trong từ điển.

### 6.3. Giới hạn của one-hot và UNK

One-hot dễ hiểu và không nhập nhằng, nhưng rất thưa: gần như toàn số 0. Nó cũng không nói gì về nghĩa. Hai vector one-hot khác nhau luôn có tích vô hướng bằng 0, nên "cam" và "quýt" cũng xa nhau như "cam" và "xe". Phần word embeddings của khóa sẽ xử lý hạn chế này.

> [!WARNING] UNK làm mất thông tin
> Mọi từ lạ đều có chung một vector. Mô hình không phân biệt được một họ tên hiếm với một thuật ngữ mới. Với NER, điều này đáng lo vì tên riêng thường là từ hiếm. Khi đó mô hình phải dựa nhiều vào các từ xung quanh.

### 6.4. Khi nhãn 0 và 1 không đủ

Nhãn 0 và 1 chỉ cho biết từ có thuộc tên người hay không. Nó không tách được hai tên đứng sát nhau, và không phân biệt người với công ty. Một cách gán nhãn phổ biến là **BIO**: B đánh dấu từ mở đầu thực thể, I đánh dấu từ nằm tiếp bên trong, O là từ ngoài mọi thực thể. Kèm thêm loại, ta có các nhãn như B-PER, I-PER cho người và B-ORG cho tổ chức.

> [!NOTE] Độ dài đầu ra
> Trong NER gán nhãn theo từ, $T_y$ bằng $T_x$. Đừng suy ra mọi bài toán chuỗi đều như vậy. Dịch máy và nhận dạng giọng nói thường có $T_x$ khác $T_y$.

## 7. Ví dụ minh họa

Ví dụ minh họa: chuẩn bị dữ liệu cho câu "Elon Musk là CEO của Tesla", cần đánh dấu mọi thực thể (người hoặc công ty). Giả sử từ điển tí hon gồm: CEO (1), của (2), Elon (3), là (4), Tesla (5), UNK (6).

**Bước 1. Tách từ.** Tách theo khoảng trắng được 6 từ, nên $T_x = 6$. Cần làm bước này trước vì mỗi từ sẽ nhận một vector và một nhãn.

**Bước 2. Tra chỉ số.** "Musk" không có trong từ điển nên nhận chỉ số của UNK. Dãy chỉ số là 3, 6, 4, 1, 2, 5.

**Bước 3. Tạo one-hot.** Ví dụ $x^{\langle 1 \rangle} = [0, 0, 1, 0, 0, 0]^T$ vì "Elon" ở vị trí 3. Cả câu thành ma trận $6 \times 6$: 6 hàng theo từ điển, 6 cột theo vị trí trong câu.

**Bước 4. Gán nhãn.** "Elon", "Musk" và "Tesla" thuộc thực thể, nên $y = [1, 1, 0, 0, 0, 1]$ và $T_y = 6$. Nhãn lấy từ câu gốc, nên "Musk" vẫn có nhãn 1 dù đầu vào của nó là UNK.

Đoạn mã sau làm lại bước 2 và 3. Chỉ số trong Python bắt đầu từ 0, nên lệch 1 so với phần tính tay.

```python
import numpy as np

vocab = ["CEO", "của", "Elon", "là", "Tesla", "UNK"]
word_to_index = {word: i for i, word in enumerate(vocab)}

tokens = "Elon Musk là CEO của Tesla".split()
unk = word_to_index["UNK"]
indices = [word_to_index.get(word, unk) for word in tokens]

X = np.zeros((len(vocab), len(tokens)))
X[indices, np.arange(len(tokens))] = 1

print(indices)
print(X.shape)
print(X)
```

## 8. Thực hành

**Đề bài.** Giả sử từ điển gồm: at (1), Hue (2), in (3), Lan (4), works (5), UNK (6). Câu huấn luyện thứ 3 là "Lan works at Sunrise in Hue", trong đó Sunrise là tên một công ty giả định. Hãy đánh dấu mọi thực thể bằng nhãn 1, từ còn lại bằng nhãn 0.

- [ ] Xác định $T_x^{(3)}$ và $T_y^{(3)}$.
- [ ] Viết $x^{(3)\langle 4 \rangle}$ dưới dạng từ và dưới dạng vector one-hot.
- [ ] Viết dãy chỉ số của cả câu.
- [ ] Viết chuỗi nhãn $y$.
- [ ] Tính số phần tử của ma trận one-hot nếu thay bằng từ điển 10.000 từ.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

- Câu có 6 từ, mỗi từ một nhãn, nên $T_x^{(3)} = T_y^{(3)} = 6$.
- $x^{(3)\langle 4 \rangle}$ là "Sunrise". Từ này không có trong từ điển nên thành UNK: $[0, 0, 0, 0, 0, 1]^T$.
- Dãy chỉ số: 4, 5, 1, 6, 3, 2.
- Chuỗi nhãn: 1, 0, 0, 1, 0, 1, ứng với Lan, Sunrise và Hue là thực thể.
- Tính tay: $10000 \times 6 = 60000$ phần tử, trong đó chỉ có 6 số 1.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chỉ số mẫu với chỉ số vị trí** — $(i)$ trong ngoặc tròn chọn câu, $\langle t \rangle$ trong ngoặc nhọn chọn từ trong câu đó.
- **Nhầm kích thước từ điển với độ dài câu** — độ dài mỗi vector one-hot bằng kích thước từ điển. Số vector bằng số từ trong câu.
- **Nhầm chỉ số trong từ điển với nhãn** — chỉ số như 4075 cho biết đó là từ nào, thuộc đầu vào. Nhãn cho biết từ đó có thuộc thực thể không, thuộc đầu ra.
- **Nhầm UNK với một từ cụ thể** — UNK đại diện chung cho mọi từ ngoài từ điển, không lưu lại từ gốc trong vector.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Vì sao thứ tự quan trọng với dữ liệu chuỗi? Cho một ví dụ của riêng bạn.
2. Chọn ba bài toán có dạng đầu vào và đầu ra khác nhau, rồi mô tả sự khác nhau đó.
3. Giải thích $x^{(2)\langle 5 \rangle}$ và $T_x^{(2)}$ cho một người mới học.
4. Vì sao cần token UNK, và cái giá phải trả là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Bài toán nào sau đây có đầu ra là chuỗi, còn đầu vào có thể để rỗng?

A. Phân loại cảm xúc của một đoạn đánh giá phim  
B. Nhận dạng hoạt động từ các khung hình video  
C. Tạo ra một đoạn nhạc mới  
D. Dịch một câu tiếng Pháp sang tiếng Việt  

**Đáp án:** C. **Giải thích:** Tạo nhạc sinh ra chuỗi nốt và có thể không cần đầu vào. A và B nhận chuỗi rồi trả về một nhãn. D bắt buộc phải có câu nguồn.

### Câu 2

Phát biểu nào đúng về độ dài chuỗi trong bài toán dịch máy?

A. Câu nguồn và câu dịch luôn phải có cùng số từ  
B. Câu nguồn và câu dịch có thể có số từ khác nhau  
C. Câu dịch luôn ngắn hơn câu nguồn vì đã lược ý thừa  
D. Chỉ câu nguồn là chuỗi, câu dịch là một nhãn duy nhất  

**Đáp án:** B. **Giải thích:** Mỗi ngôn ngữ diễn đạt cùng một ý bằng số từ khác nhau, nên $T_x$ và $T_y$ không bị buộc bằng nhau. A và C áp đặt quy luật không có thật. D sai vì câu dịch là một chuỗi từ.

### Câu 3

Một hệ thống gán nhãn 1 cho từ thuộc tên người và 0 cho các từ khác. Chuỗi nhãn đúng của câu "Marie Curie worked in Paris" là gì?

A. 1, 0, 0, 0, 1  
B. 1, 1, 0, 0, 1  
C. 0, 0, 0, 0, 1  
D. 1, 1, 0, 0, 0  

**Đáp án:** D. **Giải thích:** "Marie" và "Curie" thuộc tên người, ba từ còn lại nhận 0. "Paris" là địa điểm, không phải người, nên B và C sai. A còn bỏ sót "Curie".

### Câu 4

Khi một câu chứa từ không có trong từ điển, cách xử lý thông dụng là gì?

A. Thay từ đó bằng token UNK  
B. Xóa từ đó khỏi câu rồi dồn các từ phía sau lên  
C. Gán cho từ đó vector gồm toàn số 1 để đánh dấu  
D. Gán cho từ đó chỉ số của từ đứng ngay trước nó  

**Đáp án:** A. **Giải thích:** UNK giữ nguyên vị trí và báo cho mô hình rằng đây là từ lạ. B làm lệch vị trí giữa từ và nhãn. C không còn là one-hot. D khiến mô hình tưởng từ lạ là một từ khác.

### Câu 5

Trong các bài toán sau, những bài nào có cả đầu vào lẫn đầu ra là chuỗi? (chọn nhiều)

A. Chuyển một đoạn âm thanh thành văn bản  
B. Chấm số sao cho một câu nhận xét phim  
C. Dịch một câu sang ngôn ngữ khác  
D. Đoán tên môn thể thao từ một đoạn video  

**Đáp án:** A, C. **Giải thích:** Âm thanh và văn bản đều là chuỗi, câu nguồn và câu dịch cũng vậy. B trả về một số sao, D trả về một tên hoạt động, nên đầu ra của hai bài này không phải chuỗi.

### Câu 6

Đúng hay sai: Độ dài của một vector one-hot biểu diễn một từ bằng số từ của câu đang chứa từ đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Độ dài vector bằng kích thước từ điển. Số từ trong câu chỉ quyết định cần bao nhiêu vector.

### Câu 7

Từ điển có 5.000 mục. Một câu 8 từ được biểu diễn thành 8 vector one-hot. Tổng số phần tử và tổng số phần tử bằng 1 lần lượt là bao nhiêu?

A. 5.008 và 8  
B. 40.000 và 5.000  
C. 40.000 và 8  
D. 5.000 và 1  

**Đáp án:** C. **Giải thích:** Có $5000 \times 8 = 40000$ phần tử, mỗi vector có đúng một số 1 nên tổng là 8. A cộng thay vì nhân. B nhầm số lượng số 1. D chỉ tính cho một từ.

### Câu 8

Câu tự luận ngắn: vì sao cách gán nhãn chỉ gồm 0 và 1 có thể không đủ cho bài toán nhận diện thực thể?

**Đáp án:** Nhãn 0 và 1 không cho biết thực thể bắt đầu ở đâu khi hai tên đứng sát nhau, cũng không phân biệt được người, công ty hay địa điểm. Có thể dùng cách gán nhãn BIO kèm loại thực thể để giải quyết.

## 12. Tóm tắt kiến thức

- Dữ liệu chuỗi là dữ liệu mà thứ tự mang thông tin: văn bản, âm thanh, video, DNA.
- Bài toán chuỗi có thể có đầu vào, đầu ra hoặc cả hai là chuỗi, và $T_x$ có thể khác $T_y$.
- NER tìm và phân loại thực thể. Ở dạng gán nhãn theo từ, $T_y = T_x$.
- $x^{(i)\langle t \rangle}$ là từ thứ $t$ của câu thứ $i$, $T_x^{(i)}$ là độ dài câu đó.
- Mỗi từ được đổi thành vector one-hot dài bằng kích thước từ điển.
- Từ ngoài từ điển được thay bằng UNK.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi.
- Nên tự đọc thêm: recurrent neural network, named entity recognition, cách gán nhãn BIO, tokenization, one-hot encoding.

## 14. Bài học tiếp theo

Học tiếp [RNN và các kiểu kiến trúc vào ra](./02-rnn-va-cac-kieu-kien-truc-vao-ra.md) để biết mạng hồi quy xử lý chuỗi vector one-hot ra sao và chọn kiến trúc nào cho từng dạng bài toán.
