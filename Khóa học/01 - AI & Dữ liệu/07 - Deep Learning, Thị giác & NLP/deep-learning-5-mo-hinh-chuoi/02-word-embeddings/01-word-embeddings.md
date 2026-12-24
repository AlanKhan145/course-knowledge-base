---
id: "dl5--06"
title: "Word embeddings"
description: "Giải thích được word embeddings khắc phục hạn chế của one-hot ra sao, lấy vector từ ma trận embedding và giải phép loại suy bằng cosine similarity."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "rnn", "nlp", "word-embeddings", "transfer-learning"]
objectives:
  - "So sánh biểu diễn one-hot với word embeddings và giải thích vì sao embeddings giúp mô hình tổng quát hóa tốt hơn"
  - "Vận dụng ma trận embedding để xác định kích thước và lấy vector của một từ"
  - "Tính cosine similarity và dùng nó để giải phép loại suy giữa các từ"
  - "Liệt kê các bước dùng embeddings huấn luyện sẵn và chỉ ra khi nào cách này có ích"
prerequisites:
  - "Bài trước: Ôn tập: Mạng nơ-ron hồi quy"
assessment: true
---

# Word embeddings

> [!SUMMARY] Tóm tắt nhanh
> Word embeddings biểu diễn mỗi từ bằng một vector số, sao cho các từ có nghĩa hoặc cách dùng gần nhau thì nằm gần nhau. Nhờ vậy, điều mô hình học được về từ này có thể áp dụng sang từ khác, kể cả khi dữ liệu của bài toán còn ít.

## 1. Tổng quan

Ở phần mạng nơ-ron hồi quy, mỗi từ đầu vào thường được mã hóa bằng một vector one-hot. Cách này đơn giản nhưng khiến mô hình coi mọi từ là những ký hiệu rời rạc, không liên quan gì đến nhau. Bài này giới thiệu **word embeddings** (vector nhúng từ), một kỹ thuật quan trọng trong **Natural Language Processing** (NLP, xử lý ngôn ngữ tự nhiên). Đây là bài mở đầu cho phần NLP, đặt nền cho cách học embeddings và các ứng dụng của chúng.

## 2. Mục tiêu học tập

- [ ] So sánh được one-hot với word embeddings và giải thích vì sao embeddings giúp tổng quát hóa tốt hơn.
- [ ] Xác định được kích thước ma trận embedding và lấy được vector của một từ.
- [ ] Tính được cosine similarity và dùng nó để giải phép loại suy.
- [ ] Liệt kê được các bước dùng embeddings huấn luyện sẵn và biết khi nào cách này có ích.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Mạng nơ-ron hồi quy](../01-rnn/05-on-tap-mang-no-ron-hoi-quy.md).

Hai điều cần nhớ:

- **Vector one-hot**: vector dài bằng kích thước từ vựng, toàn số 0, trừ một số 1 ở vị trí của từ.
- **Tích vô hướng**: $u \cdot v = \sum_i u_i v_i$, tức là nhân từng cặp phần tử cùng vị trí rồi cộng lại.

## 4. Thử đoán trước

1. Mô hình đã biết "orange juice" là cụm từ hợp lý. Với đầu vào one-hot, nó có tự suy ra "apple juice" cũng hợp lý không?
2. "Man" đi với "woman" thì "king" đi với từ nào? Làm sao để máy tính tự tìm ra từ đó chỉ bằng các con số?
3. Nếu từ vựng có 10.000 từ và mỗi từ được mô tả bằng 300 số, bạn cần một bảng kích thước bao nhiêu?

## 5. Kiến thức cốt lõi

### 5.1. Hạn chế của one-hot

Giả sử từ điển có 10.000 từ. Mỗi từ là một vector gồm 9.999 số 0 và một số 1. Nếu "man" là từ số 5391 thì số 1 nằm ở vị trí 5391. Nếu "woman" là từ số 9853 thì số 1 nằm ở vị trí 9853.

Vấn đề là hai vector one-hot của hai từ khác nhau luôn có tích vô hướng bằng 0, và khoảng cách Euclid giữa chúng luôn bằng $\sqrt{2}$. Với mô hình, "apple" cách "orange" đúng bằng cách "apple" cách "king".

Hệ quả rất cụ thể. Mô hình có thể đã học được rằng sau "I want a glass of orange" nên là "juice". Khi gặp "I want a glass of apple", nó không có lý do gì để chọn "juice", vì nó không biết "apple" và "orange" có liên quan. One-hot không thể hiện quan hệ giữa các từ, nên không giúp mô hình tổng quát hóa về ngữ nghĩa.

### 5.2. Mỗi từ là một vector đặc trưng

Word embeddings ánh xạ mỗi từ thành một vector số trong không gian nhiều chiều, thay vì chỉ đánh dấu vị trí của từ. Để hình dung, hãy coi mỗi chiều là một câu hỏi về từ đó. Giả sử ta dùng vector 300 chiều:

| Đặc trưng | Man | Woman | King | Queen | Apple, Orange |
|---|---|---|---|---|---|
| Giới tính | -1 | +1 | -0,95 | +0,97 | gần 0 |
| Vương giả (royalty) | gần 0 | gần 0 | cao | cao | gần 0 |
| Là thực phẩm | gần 0 | gần 0 | gần 0 | gần 0 | cao |

Còn rất nhiều đặc trưng khác có thể nghĩ tới: tuổi tác ("king" và "queen" chỉ người trưởng thành), màu sắc, giá cả, kích thước, là động từ hay danh từ, có phải động vật không.

Vì "apple" và "orange" giống nhau ở hầu hết đặc trưng, vector của chúng gần nhau hơn nhiều so với "orange" và "king". Đó là điều giúp mô hình hiểu quan hệ giữa các từ: nếu "orange juice" hợp lý thì "apple juice" cũng dễ được coi là hợp lý.

> [!NOTE] Đặc trưng chỉ để minh họa
> Khi thuật toán tự học embeddings, các chiều thường không mang tên rõ ràng như "giới tính" hay "vương giả". Một khái niệm có thể trải trên nhiều chiều, và một chiều có thể pha trộn nhiều khái niệm.

### 5.3. So sánh hai cách biểu diễn

| Tiêu chí | One-hot | Word embeddings |
|---|---|---|
| Dạng vector | Một số 1, còn lại là 0 | Nhiều số thực khác 0 |
| Số chiều | Bằng kích thước từ vựng, ví dụ 10.000 | Thấp hơn nhiều, ví dụ 300 |
| Quan hệ giữa các từ | Không biểu diễn được | Từ tương tự nằm gần nhau |
| Tổng quát hóa sang từ tương tự | Rất hạn chế | Tốt hơn rõ rệt |
| Cách có được | Gán theo chỉ số trong từ vựng | Học từ lượng lớn văn bản |

### 5.4. Trực quan hóa bằng t-SNE

Con người không hình dung được không gian 300 chiều. Thuật toán **t-SNE** giảm 300 chiều xuống 2 hoặc 3 chiều để vẽ đồ thị. Trên đồ thị đó thường thấy các nhóm: "man" gần "woman", "king" gần "queen", "apple" gần "orange", các con vật tụ lại một chỗ, các số đếm tụ lại một chỗ.

Chữ "embedding" (nhúng) xuất phát từ hình ảnh này: mỗi từ được đặt thành một điểm nằm trong không gian nhiều chiều.

### 5.5. Ma trận embedding

Toàn bộ vector của từ vựng được gom vào **embedding matrix** (ma trận embedding), ký hiệu $E$. Giả sử từ vựng có 10.000 từ ("a", "aaron", ..., "orange", ..., "zulu") và mỗi vector có 300 chiều:

- $E$ có kích thước $300 \times 10000$.
- Nếu thêm token `<UNK>` cho từ không xác định, $E$ có kích thước $300 \times 10001$.
- Mỗi **cột** của $E$ là embedding của một từ. Nếu "orange" có chỉ số 6257 thì cột 6257 là vector của "orange".

Gọi $o_{6257}$ là vector one-hot của "orange", kích thước $10000 \times 1$. Chữ $o$ là viết tắt của one-hot, không phải số 0. Khi đó:

$$e_{6257} = E \, o_{6257}$$

Kích thước khớp là $(300 \times 10000) \cdot (10000 \times 1) = 300 \times 1$. Mỗi phần tử kết quả là một hàng của $E$ nhân với $o_{6257}$. Mọi vị trí bị nhân với 0 đều biến mất, chỉ còn phần tử ở cột 6257. Kết quả chính là cột 6257 của $E$.

```mermaid
flowchart LR
    A["Từ orange"] --> B["Chỉ số 6257"]
    B --> C["Vector one-hot 10000 chiều"]
    C --> D["Nhân với ma trận E cỡ 300 x 10000"]
    D --> E["Embedding 300 chiều"]
```

Công thức nhân ma trận tiện cho việc viết toán, nhưng khi lập trình người ta lấy thẳng cột cần dùng để khỏi nhân hàng triệu cặp số mà phần lớn là nhân với 0.

```python
import numpy as np

E = np.array([[-1.0, 1.0, 0.01],      # E thu nhỏ: 2 chiều, 3 từ
              [0.09, 0.01, 0.97]])
j = 2                      # NumPy đánh chỉ số từ 0
o = np.zeros(E.shape[1])
o[j] = 1.0

by_product = E @ o         # nhân ma trận với one-hot
by_lookup = E[:, j]        # lấy thẳng cột j
print(np.allclose(by_product, by_lookup))
```

## 6. Giải thích chi tiết

### 6.1. Vì sao embeddings giúp tổng quát hóa

Xét bài toán **named entity recognition** (NER, nhận diện thực thể có tên). Giả sử trong dữ liệu huấn luyện có câu "Sally Johnson is an orange farmer", trong đó "Sally Johnson" được gán nhãn tên người. Khi gặp "Robert Lin is an apple farmer", mô hình thấy vector của "apple" gần vector của "orange", nên dễ nhận ra "Robert Lin" cũng là tên người.

Khó hơn là câu "Robert Lin is a durian cultivator". "Durian" (sầu riêng) và "cultivator" (người trồng trọt) có thể chưa từng xuất hiện trong tập huấn luyện NER. Nhưng nếu embeddings đã cho biết "durian" là trái cây giống "orange", "apple", còn "cultivator" là nghề nghiệp giống "farmer", mô hình vẫn suy ra được chủ thể của câu là một người.

Để làm được vậy, thông tin về tên người nằm ở đầu câu phải dựa vào các từ ở phía sau. Vì thế NER thường dùng kiến trúc hai chiều, ví dụ RNN hai chiều.

### 6.2. Kiến thức đó đến từ đâu

Một tập NER gán nhãn thường nhỏ và có thể không hề chứa "durian". Thuật toán học embeddings thì đọc được lượng văn bản rất lớn, ví dụ hàng tỷ từ tải miễn phí từ Internet, và không cần nhãn. Nhờ quan sát các từ thường xuất hiện trong ngữ cảnh nào, chúng nhận ra "orange" và "durian" cùng là trái cây, "farmer" và "cultivator" cùng chỉ nghề nghiệp.

Đây là **transfer learning** (học chuyển giao), gồm ba bước:

```mermaid
flowchart TD
    A["Kho văn bản rất lớn không nhãn"] --> B["Học embeddings hoặc tải bản huấn luyện sẵn"]
    B --> C["Chuyển sang bài toán NLP có ít dữ liệu nhãn"]
    C --> D{"Dữ liệu nhãn mới đủ lớn"}
    D -->|"Có"| E["Fine-tune embeddings"]
    D -->|"Không"| F["Giữ nguyên embeddings"]
```

**Fine-tuning** (tinh chỉnh) nghĩa là tiếp tục cập nhật $E$ bằng dữ liệu của bài toán mới. Chỉ nên làm khi dữ liệu nhãn đủ lớn. Ngoài khả năng tổng quát hóa, bạn còn được lợi vì đầu vào giảm từ 10.000 chiều thưa xuống 300 chiều đặc.

> [!WARNING] Từ ngoài từ vựng
> Embeddings giúp với những từ hiếm trong dữ liệu bài toán nhưng có trong từ vựng của embeddings. Một từ hoàn toàn không có trong từ vựng vẫn bị thay bằng `<UNK>` và mất nghĩa riêng, nếu chỉ dùng embedding theo từng từ như ở bài này.

### 6.3. Khi nào có ích, khi nào ít có ích

| Mức độ | Bài toán | Lý do |
|---|---|---|
| Thường hữu ích | NER, tóm tắt văn bản (text summarization), phân giải đại từ (co-reference resolution), phân tích cú pháp (parsing) | Dữ liệu nhãn thường hạn chế so với kho văn bản dùng để học embeddings |
| Thường ít hữu ích hơn | Mô hình ngôn ngữ (language modeling), dịch máy (machine translation) | Bài toán thường đã có rất nhiều dữ liệu, ít cần chuyển giao |

Đây là quy tắc kinh nghiệm, không phải luật cứng. Yếu tố quyết định là tương quan dữ liệu: nguồn chuyển giao lớn, bài toán đích nhỏ thì lợi ích rõ. Ví dụ, dịch một cặp ngôn ngữ có rất ít dữ liệu vẫn có thể hưởng lợi.

### 6.4. Đo độ gần giữa hai từ

**Cosine similarity** (độ tương đồng cosin) đo góc giữa hai vector:

$$\text{sim}(u, v) = \frac{u \cdot v}{\lVert u \rVert \, \lVert v \rVert}$$

- Gần 1: hai vector gần như cùng hướng.
- Gần 0: hai vector gần vuông góc.
- Gần -1: hai vector gần như ngược hướng.

Một lựa chọn khác là bình phương khoảng cách Euclid, $\lVert u - v \rVert^2$. Đây là thước đo độ **khác** nhau: càng lớn thì càng ít giống. Với word embeddings, cosine similarity được dùng phổ biến hơn, vì nó tập trung vào hướng của vector và không bị độ dài vector chi phối.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tích vô hướng bằng 0 chỉ đúng với hai vector one-hot của hai từ khác nhau, không phải "hai vector bất kỳ". Công thức $\lVert u - v \rVert^2$ là bình phương khoảng cách Euclid; khoảng cách Euclid là $\lVert u - v \rVert$.

### 6.5. Phép loại suy

Embeddings còn hỗ trợ **analogy reasoning** (suy luận loại suy): "man" với "woman" giống như "king" với từ nào? Đây không phải ứng dụng quan trọng nhất của NLP, nhưng nó cho thấy rõ vector từ hoạt động ra sao.

Ý tưởng là quan hệ giữa hai từ nằm ở hiệu hai vector. Ta cần tìm từ $w$ sao cho:

$$e_{man} - e_{woman} \approx e_{king} - e_w$$

Chuyển vế, ta tìm từ có vector giống $e_{king} - e_{man} + e_{woman}$ nhất:

$$w^* = \arg\max_w \; \text{sim}\left(e_w, \; e_{king} - e_{man} + e_{woman}\right)$$

Khi tìm, người ta thường loại ba từ đã cho khỏi danh sách ứng viên, vì chính chúng hay nằm rất gần vector đích. Một số quan hệ có thể học được từ tập văn bản lớn:

| Loại quan hệ | Ví dụ |
|---|---|
| Giới tính | man và woman, tương ứng boy và girl |
| Thủ đô và quốc gia | Ottawa và Canada, tương ứng Nairobi và Kenya |
| So sánh hơn | big và bigger, tương ứng tall và taller |
| Tiền tệ và quốc gia | yen và Japan, tương ứng ruble và Russia |

> [!TIP] Đừng giải loại suy trên t-SNE
> t-SNE là phép biến đổi phi tuyến, chủ yếu cố giữ các điểm lân cận ở gần nhau. Quan hệ song song giữa các hiệu vector trong không gian 300 chiều có thể biến mất trên hình 2D. Hãy tính toán trên vector gốc.

Phép loại suy cũng không phải lúc nào cũng đúng. Kết quả phụ thuộc vào văn bản dùng để học, và embeddings có thể học luôn cả những thiên lệch có trong văn bản đó.

## 7. Ví dụ minh họa

**Tình huống.** Máy cần giải "man : woman như king : ?". Trong thực tế vector thường có 50 đến 1.000 chiều. Ở đây ta dùng 4 chiều theo thứ tự: giới tính, vương giả, tuổi tác, thực phẩm. Các con số được chọn để minh họa.

| Từ | Vector |
|---|---|
| man | $(-1, 0, 0, 0)$ |
| woman | $(1, 0, 0, 0)$ |
| king | $(-0{,}95;\ 0{,}93;\ 0{,}70;\ 0)$ |
| queen | $(0{,}97;\ 0{,}95;\ 0{,}69;\ 0)$ |
| apple | $(0;\ 0;\ 0{,}03;\ 0{,}95)$ |

**Bước 1: xem các hiệu vector.** Việc này cho biết hai cặp từ khác nhau ở điểm nào.

- $e_{man} - e_{woman} = (-2, 0, 0, 0)$
- $e_{king} - e_{queen} = (-1{,}92;\ -0{,}02;\ 0{,}01;\ 0) \approx (-2, 0, 0, 0)$

Cả hai hiệu chủ yếu nằm ở chiều giới tính, nên hai cặp có cùng một kiểu quan hệ.

**Bước 2: tạo vector đích.** Lấy "king", bỏ phần "man" và thêm phần "woman":

$$t = e_{king} - e_{man} + e_{woman} = (1{,}05;\ 0{,}93;\ 0{,}70;\ 0)$$

**Bước 3: so vector đích với ứng viên.** Ta đã loại "man", "woman", "king", nên còn "queen" và "apple". Tính tay:

- Với "queen": $t \cdot e_{queen} = 2{,}385$; $\lVert t \rVert \approx 1{,}568$; $\lVert e_{queen} \rVert \approx 1{,}523$. Vậy $\text{sim} \approx 0{,}999$.
- Với "apple": $t \cdot e_{apple} = 0{,}021$; $\lVert e_{apple} \rVert \approx 0{,}950$. Vậy $\text{sim} \approx 0{,}014$.

**Bước 4: chọn từ có độ tương đồng lớn nhất.** Đáp án là "queen". Vector đích không trùng khít với "queen", và cũng không cần trùng. Ta chỉ cần từ gần nhất theo cosine similarity.

## 8. Thực hành

**Đề bài.** Vector 3 chiều theo thứ tự giới tính, vương giả, tuổi tác:

- boy $= (-1;\ 0;\ 0{,}1)$, girl $= (1;\ 0;\ 0{,}1)$, prince $= (-1;\ 0{,}8;\ 0{,}2)$
- Ứng viên: princess $= (1;\ 0{,}8;\ 0{,}2)$, queen $= (1;\ 0{,}9;\ 0{,}7)$, man $= (-1;\ 0;\ 0{,}7)$

Hãy giải "boy : girl như prince : ?", sau đó xác định kích thước ma trận embedding cho từ vựng 5.000 từ cộng thêm `<UNK>`, mỗi vector 100 chiều.

- [ ] Viết được công thức vector đích.
- [ ] Tính được cosine similarity với cả ba ứng viên.
- [ ] Chọn được đáp án và giải thích vì sao "queen" cũng có điểm cao.
- [ ] Ghi đúng kích thước của $E$, của vector one-hot và của embedding thu được.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Vector đích: $t = e_{prince} - e_{boy} + e_{girl} = (1;\ 0{,}8;\ 0{,}2)$.

Tính tay cosine similarity:

- princess trùng với $t$ nên bằng 1.
- queen: $1{,}86 / \sqrt{1{,}68 \times 2{,}30} \approx 0{,}946$.
- man: $-0{,}86 / \sqrt{1{,}68 \times 1{,}49} \approx -0{,}544$.

Đáp án là "princess". "Queen" cũng cao vì cùng giới tính và cùng thuộc hoàng gia, chỉ khác nhiều ở tuổi tác. "Man" âm chủ yếu vì ngược chiều giới tính.

Kích thước: $E$ là $100 \times 5001$, vector one-hot là $5001 \times 1$, embedding thu được là $100 \times 1$.

Kiểm tra lại bằng mã:

```python
import numpy as np

def cosine(u, v):
    return u @ v / (np.linalg.norm(u) * np.linalg.norm(v))

boy = np.array([-1.0, 0.0, 0.1])
girl = np.array([1.0, 0.0, 0.1])
prince = np.array([-1.0, 0.8, 0.2])
candidates = {
    "princess": np.array([1.0, 0.8, 0.2]),
    "queen": np.array([1.0, 0.9, 0.7]),
    "man": np.array([-1.0, 0.0, 0.7]),
}
target = prince - boy + girl
for word, vector in candidates.items():
    print(word, round(float(cosine(target, vector)), 3))
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm one-hot với embedding** — one-hot chỉ cho biết đó là từ nào; embedding là vector số thực học được, mang thông tin về nghĩa và cách dùng.
- **Nhầm hàng với cột của ma trận E** — với quy ước $E$ cỡ $300 \times 10000$, mỗi từ là một cột. Một số thư viện lưu theo chiều ngược lại, mỗi từ là một hàng, nên hãy kiểm tra kích thước trước khi lấy vector.
- **Nhầm độ tương đồng với khoảng cách** — cosine similarity càng lớn thì càng giống, còn khoảng cách Euclid càng lớn thì càng khác.
- **Nhầm hình t-SNE với không gian thật** — khoảng cách và hướng trên hình 2D đã bị biến dạng, chỉ nên dùng để quan sát các cụm.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời ngắn vào ghi chú cá nhân:

1. Vì sao với one-hot, mô hình không thể chuyển hiểu biết từ "orange" sang "apple"?
2. Ma trận embedding $E$ chứa gì, và lấy vector của một từ bằng cách nào?
3. Phép loại suy được biến thành bài toán tìm vector như thế nào?
4. Trong dự án nào bạn sẽ dùng embeddings huấn luyện sẵn, và khi nào bạn sẽ fine-tune chúng?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao biểu diễn one-hot khiến mô hình khó tổng quát hóa từ "orange juice" sang "apple juice"?

A. Vector one-hot có quá ít chiều nên hai từ "apple" và "orange" bị trùng nhau  
B. Vector one-hot thay đổi ngẫu nhiên mỗi lần từ đó xuất hiện trong câu mới  
C. Mọi cặp từ khác nhau đều cách đều nhau, không lộ ra từ nào tương tự  
D. Vector one-hot chỉ dùng được cho danh từ riêng, không dùng được cho trái cây  

**Đáp án:** C. **Giải thích:** Hai vector one-hot khác nhau luôn có tích vô hướng bằng 0 và cách nhau một khoảng như nhau. A sai vì one-hot có số chiều rất lớn và mỗi từ một vị trí riêng. B sai vì mỗi từ có một vector cố định. D sai vì one-hot dùng được cho mọi từ trong từ vựng.

### Câu 2

Một từ vựng có 10.000 từ và thêm một token từ không xác định. Mỗi embedding có 300 chiều, mỗi cột của ma trận $E$ ứng với một token. Phát biểu nào đúng về kích thước?

A. $E$ cỡ $10001 \times 300$, vector one-hot có 300 phần tử, kết quả có 10001 phần tử  
B. $E$ cỡ $300 \times 10001$, vector one-hot có 10001 phần tử, kết quả có 300 phần tử  
C. $E$ cỡ $300 \times 10000$, vector one-hot có 10001 phần tử, kết quả có 300 phần tử  
D. $E$ cỡ $300 \times 10001$, vector one-hot có 300 phần tử, kết quả có 10001 phần tử  

**Đáp án:** B. **Giải thích:** Có 10001 token nên $E$ có 10001 cột và one-hot dài 10001; tích $E o$ là vector 300 chiều. A đảo hàng và cột. C thiếu cột cho token không xác định nên không nhân được. D sai độ dài của one-hot và của kết quả.

### Câu 3

Những phát biểu nào đúng về việc dùng word embeddings huấn luyện sẵn? (chọn nhiều)

A. Embeddings có thể được học từ lượng lớn văn bản không gán nhãn  
B. Luôn phải fine-tune embeddings, dù dữ liệu nhãn của bài toán mới rất ít  
C. Chúng thường có ích cho bài toán NER khi dữ liệu nhãn còn nhỏ  
D. Chúng thường đem lại lợi ích lớn nhất khi bài toán đích đã có dữ liệu khổng lồ  

**Đáp án:** A, C. **Giải thích:** A đúng vì việc học embeddings không cần nhãn của bài toán đích. C đúng vì kiến thức từ kho văn bản lớn bù cho dữ liệu nhỏ. B sai vì fine-tune chỉ nên làm khi dữ liệu mới đủ lớn. D sai vì khi dữ liệu đích đã rất lớn thì chuyển giao thường ít có ích hơn.

### Câu 4

Đúng hay sai: t-SNE giảm embeddings 300 chiều xuống 2 chiều mà vẫn giữ nguyên chính xác mọi khoảng cách và quan hệ loại suy giữa các từ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** t-SNE là phép biến đổi phi tuyến, chủ yếu cố giữ quan hệ lân cận. Khoảng cách xa và các quan hệ song song giữa hiệu vector có thể bị biến dạng, nên chỉ dùng nó để trực quan hóa.

### Câu 5

Cho $u = (3, 4)$ và $v = (4, 3)$. Cosine similarity của hai vector này bằng bao nhiêu?

A. Bằng 24, là tổng các tích của từng cặp phần tử  
B. Bằng 0,48, là tích vô hướng chia cho tổng bình phương của cả hai  
C. Bằng 2, là tổng bình phương các hiệu của từng cặp phần tử  
D. Bằng 0,96  

**Đáp án:** D. **Giải thích:** $u \cdot v = 12 + 12 = 24$ và $\lVert u \rVert = \lVert v \rVert = 5$, nên $24 / 25 = 0{,}96$. A mới là tích vô hướng. B chia cho 50 thay vì tích hai độ dài. C là bình phương khoảng cách Euclid.

### Câu 6

Giả sử một công ty nhỏ cần nhận diện tên người trong đơn hàng tiếng Anh nhưng chỉ có ít câu đã gán nhãn. Cách khởi đầu nào hợp lý nhất?

A. Dùng embeddings huấn luyện sẵn và tạm giữ nguyên chúng khi huấn luyện  
B. Dùng vector one-hot để mỗi từ hiếm có một biểu diễn tách biệt hoàn toàn  
C. Khởi tạo ngẫu nhiên ma trận embedding rồi chỉ học từ số câu ít ỏi đó  
D. Giảm vector của mỗi từ xuống 2 chiều bằng t-SNE rồi đưa vào mô hình NER  

**Đáp án:** A. **Giải thích:** Embeddings huấn luyện sẵn mang theo quan hệ giữa nhiều từ mà dữ liệu nhỏ không có. B không chia sẻ được gì giữa các từ. C thiếu dữ liệu để học quan hệ nghĩa. D làm mất nhiều thông tin, vì t-SNE chủ yếu dùng để vẽ.

### Câu 7

Để giải "man : woman như king : ?" bằng embeddings, ta nên tìm từ có vector giống vector nào nhất?

A. $e_{king} + e_{man} - e_{woman}$, tức là cộng thêm hướng từ woman đến man  
B. $e_{man} + e_{woman} - e_{king}$, tức là gộp cặp đầu rồi trừ đi king  
C. $e_{king} - e_{man} + e_{woman}$  
D. $e_{king} + e_{man} + e_{woman}$, tức là gộp nghĩa của cả ba từ đã cho  

**Đáp án:** C. **Giải thích:** Từ điều kiện $e_{man} - e_{woman} \approx e_{king} - e_w$ suy ra $e_w \approx e_{king} - e_{man} + e_{woman}$. A đi ngược hướng giới tính. B và D không xuất phát từ điều kiện hai hiệu vector bằng nhau.

### Câu 8

Giải thích vì sao một mô hình NER dùng word embeddings có thể nhận ra "Robert Lin" là người trong câu "Robert Lin is a durian cultivator", dù dữ liệu NER không có từ "durian" và "cultivator".

**Đáp án:** Embeddings được học từ kho văn bản lớn đã đặt "durian" gần các loại trái cây và "cultivator" gần "farmer", miễn là hai từ này có trong từ vựng của embeddings. Nhờ đó câu mới trông giống những câu mô hình đã học như "Sally Johnson is an orange farmer", nên "Robert Lin" được nhận ra là tên người.

## 12. Tóm tắt kiến thức

- One-hot coi mọi từ khác nhau đều xa như nhau, nên không chia sẻ được hiểu biết giữa các từ.
- Word embeddings là các vector đặc trưng ít chiều hơn, thường từ 50 đến 1.000, trong đó từ tương tự nằm gần nhau.
- Ma trận $E$ lưu mỗi từ một cột; $E o_j$ cho ra cột $j$, còn khi lập trình thì tra thẳng cột đó.
- Quy trình chuyển giao: học hoặc tải embeddings, dùng cho bài toán đích, fine-tune nếu dữ liệu đủ lớn.
- Cosine similarity đo độ gần theo hướng và giúp giải phép loại suy.
- t-SNE dùng để trực quan hóa, không dùng để suy luận chính xác.

## 13. Tài liệu tham khảo

- Ghi chú học khóa Deep Learning Specialization của DeepLearning.AI, phần Sequence Models: chương Natural Language Processing và Word Embeddings.
- Nên tự đọc thêm về: distributed representations, t-SNE, cosine similarity, transfer learning trong NLP, linguistic regularities trong không gian vector từ.

## 14. Bài học tiếp theo

Tiếp theo: [Word2vec, negative sampling và GloVe](./02-word2vec-negative-sampling-va-glove.md). Bạn đã biết ma trận $E$ dùng để làm gì; bài sau cho biết cách học ra các con số trong ma trận đó từ văn bản.
